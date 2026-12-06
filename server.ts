import "dotenv/config";
import express from "express";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, HarmBlockThreshold, HarmCategory } from "@google/genai";
import {
  classifyGeminiError,
  sanitizeSensitiveText,
} from "./src/utils/quotaHelpers";
import { evaluateTakeVerification } from "./src/utils/transcriptVerification";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AUDIO_CACHE_DIR = path.resolve(__dirname, ".generated-audio");

const DEFAULT_TTS_MODEL = "gemini-3.8-flash-tts";

const ALLOWED_MODELS = new Set([
  "gemini-3.8-flash-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-3.8-flash-lite-tts",
]);

function resolveServerTtsModel(requestedModel: unknown):
  | { ok: true; model: string }
  | { ok: false; error: string } {
  if (
    requestedModel === undefined ||
    requestedModel === null ||
    requestedModel === ""
  ) {
    return { ok: true, model: DEFAULT_TTS_MODEL };
  }
  if (
    typeof requestedModel !== "string" ||
    !ALLOWED_MODELS.has(requestedModel)
  ) {
    return {
      ok: false,
      error: `Unsupported TTS model "${String(
        requestedModel
      )}". Allowed models: ${Array.from(ALLOWED_MODELS).join(", ")}.`,
    };
  }
  return { ok: true, model: requestedModel };
}

const ALLOWED_VOICES = new Set([
  "Achird",
  "Algenib",
  "Kore",
  "Zephyr",
  "Puck",
  "Charon",
  "Fenrir",
]);

function safeCacheFilename(cacheKey: string): string {
  return Buffer.from(cacheKey, "utf8").toString("base64url");
}

interface StoredAudioMeta {
  cacheKey: string;
  takeId: string;
  number?: number;
  filename?: string;
  sourceText?: string;
  firstWords?: string;
  lastWords?: string;
  voiceName: string;
  model: string;
  status?: "ready" | "incomplete";
  durationSeconds: number;
  peaks: number[];
  verification?: unknown;
  generatedAt: number;
}

async function saveAudioToDisk(meta: StoredAudioMeta, wavBytes: Buffer) {
  await fsp.mkdir(AUDIO_CACHE_DIR, { recursive: true });
  const stem = safeCacheFilename(meta.cacheKey);
  await fsp.writeFile(path.join(AUDIO_CACHE_DIR, `${stem}.wav`), wavBytes);
  await fsp.writeFile(
    path.join(AUDIO_CACHE_DIR, `${stem}.json`),
    JSON.stringify(meta, null, 2),
    "utf8"
  );
}

async function listAudioFromDisk(): Promise<StoredAudioMeta[]> {
  if (!fs.existsSync(AUDIO_CACHE_DIR)) return [];
  const entries = await fsp.readdir(AUDIO_CACHE_DIR);
  const results: StoredAudioMeta[] = [];
  for (const name of entries) {
    if (!name.endsWith(".json")) continue;
    try {
      const raw = await fsp.readFile(path.join(AUDIO_CACHE_DIR, name), "utf8");
      const meta = JSON.parse(raw) as StoredAudioMeta;
      const wavPath = path.join(
        AUDIO_CACHE_DIR,
        `${name.slice(0, -5)}.wav`
      );
      if (meta?.cacheKey && fs.existsSync(wavPath)) {
        results.push(meta);
      }
    } catch {
      // Skip malformed entry
    }
  }
  return results;
}

function getGeminiClient(
  apiVersion: "v1beta" | "v1alpha" = "v1beta"
): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw Object.assign(
      new Error(
        "Серверный API-ключ не настроен. Укажите GEMINI_API_KEY в Settings > Secrets."
      ),
      { status: 500 }
    );
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      apiVersion,
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validateWavBuffer(wavBytes: Buffer): {
  validWav: boolean;
  sampleRate: number;
  numChannels: number;
  bitsPerSample: number;
  durationSeconds: number;
  hasSpeechEnergy: boolean;
} {
  if (wavBytes.byteLength < 44) {
    return {
      validWav: false,
      sampleRate: 24000,
      numChannels: 1,
      bitsPerSample: 16,
      durationSeconds: 0,
      hasSpeechEnergy: false,
    };
  }

  const riff = wavBytes.toString("ascii", 0, 4);
  const wave = wavBytes.toString("ascii", 8, 12);
  if (riff !== "RIFF" || wave !== "WAVE") {
    return {
      validWav: false,
      sampleRate: 24000,
      numChannels: 1,
      bitsPerSample: 16,
      durationSeconds: 0,
      hasSpeechEnergy: false,
    };
  }

  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;
  let dataOffset = 44;
  let dataSize = Math.max(0, wavBytes.byteLength - 44);
  let foundData = false;

  let offset = 12;
  while (offset + 8 <= wavBytes.byteLength) {
    const chunkId = wavBytes.toString("ascii", offset, offset + 4);
    const chunkSize = wavBytes.readUInt32LE(offset + 4);
    if (chunkId === "fmt " && offset + 24 <= wavBytes.byteLength) {
      numChannels = wavBytes.readUInt16LE(offset + 10);
      sampleRate = wavBytes.readUInt32LE(offset + 12);
      bitsPerSample = wavBytes.readUInt16LE(offset + 22);
    } else if (chunkId === "data") {
      dataOffset = offset + 8;
      dataSize = Math.min(chunkSize, wavBytes.byteLength - dataOffset);
      foundData = true;
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }

  if (!foundData || dataSize <= 0) {
    return {
      validWav: false,
      sampleRate,
      numChannels,
      bitsPerSample,
      durationSeconds: 0,
      hasSpeechEnergy: false,
    };
  }

  const byteRate = sampleRate * numChannels * Math.max(1, bitsPerSample / 8);
  const durationSeconds = byteRate > 0 ? dataSize / byteRate : 0;

  const totalSamples = Math.floor(dataSize / 2);
  const stride = Math.max(1, Math.floor(totalSamples / 4000));
  let peak = 0;
  let sumSq = 0;
  let counted = 0;

  for (let s = 0; s < totalSamples; s += stride) {
    const pos = dataOffset + s * 2;
    if (pos + 2 <= wavBytes.byteLength) {
      const amp = wavBytes.readInt16LE(pos) / 32768;
      const absAmp = Math.abs(amp);
      if (absAmp > peak) peak = absAmp;
      sumSq += amp * amp;
      counted++;
    }
  }
  const rms = counted > 0 ? Math.sqrt(sumSq / counted) : 0;
  const hasSpeechEnergy = peak > 0.01 && rms > 0.0015 && durationSeconds > 0.1;

  return {
    validWav: true,
    sampleRate,
    numChannels,
    bitsPerSample,
    durationSeconds,
    hasSpeechEnergy,
  };
}

function parsePcmSampleRate(mimeType?: string): number {
  if (!mimeType) return 24000;
  const match = mimeType.match(/rate=(\d+)/i);
  if (match) {
    const rate = Number(match[1]);
    if (Number.isFinite(rate) && rate >= 8000 && rate <= 96000) {
      return rate;
    }
  }
  return 24000;
}

function wrapPcm16AsWav(
  pcmBytes: Buffer,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): Buffer {
  const header = Buffer.alloc(44);
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);

  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(36 + pcmBytes.byteLength, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36, "ascii");
  header.writeUInt32LE(pcmBytes.byteLength, 40);

  return Buffer.concat([header, pcmBytes]);
}

interface MultiSpeakerVoiceEntry {
  speaker: string;
  voiceName: string;
}

interface MultiSpeakerTurnEntry {
  speaker: string;
  text: string;
  style?: string;
}

interface MultiSpeakerRequest {
  speakers: MultiSpeakerVoiceEntry[];
  turns: MultiSpeakerTurnEntry[];
}

async function generateSpeechWithRetry(params: {
  text: string;
  directions?: string;
  voiceName: string;
  model: string;
  temperature?: number;
  multiSpeaker?: MultiSpeakerRequest;
}) {
  const maxAttempts = 4;
  let lastError: unknown;
  let activeApiVersion: "v1beta" | "v1alpha" = "v1beta";
  const isMultiSpeaker = Boolean(
    params.multiSpeaker &&
      params.multiSpeaker.speakers.length === 2 &&
      params.multiSpeaker.turns.length > 0
  );
  let useSpeechMetadata = params.model !== "gemini-3.1-flash-tts-preview";
  let useSafetySettings = true;
  let simplifyStyle = false;
  let emptyAudioAttempts = 0;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const ai = getGeminiClient(activeApiVersion);
      const rawDirections =
        typeof params.directions === "string" ? params.directions.trim() : "";
      const effectiveDirections = simplifyStyle
        ? isMultiSpeaker
          ? "Clean dry studio dialogue between two distinct male speakers with natural pacing and brief ~0.35s pauses between turns. Speak only the dialogue lines."
          : "Художественная аудиокнига. Читай выразительно, естественно, с разведением реплик персонажей по темпу и интонации, в едином ровном тембре. Сухая студийная запись."
        : rawDirections;
      const hasDirections = effectiveDirections.length > 0;

      const mergedMultiSpeakerTurns: Array<{
        speaker: string;
        text: string;
        style: string;
      }> = [];
      if (isMultiSpeaker) {
        for (const turn of params.multiSpeaker!.turns) {
          const cleanText = turn.text.trim();
          const cleanStyle = !simplifyStyle && turn.style ? turn.style.trim() : "";
          const prev = mergedMultiSpeakerTurns[mergedMultiSpeakerTurns.length - 1];
          if (prev && prev.speaker === turn.speaker) {
            prev.text = `${prev.text}\n\n${cleanText}`;
            if (cleanStyle) {
              prev.style = prev.style
                ? `${prev.style} Next line: ${cleanStyle}`
                : cleanStyle;
            }
          } else {
            mergedMultiSpeakerTurns.push({
              speaker: turn.speaker,
              text: cleanText,
              style: cleanStyle,
            });
          }
        }
      }

      const parts: Array<{
        text: string;
        speechMetadata?: { speaker?: string; style?: string };
      }> = isMultiSpeaker
        ? mergedMultiSpeakerTurns.map((block, idx) => {
            const turnStyle = [
              idx === 0 && hasDirections ? effectiveDirections : "",
              block.style,
            ]
              .filter(Boolean)
              .join(" ");
            return useSpeechMetadata
              ? {
                  text: block.text,
                  speechMetadata: {
                    speaker: block.speaker,
                    ...(turnStyle ? { style: turnStyle } : {}),
                  },
                }
              : {
                  text: `${block.speaker}: ${block.text}`,
                };
          })
        : [
            useSpeechMetadata
              ? {
                  text: params.text,
                  ...(hasDirections
                    ? { speechMetadata: { style: effectiveDirections } }
                    : {}),
                }
              : {
                  text: hasDirections
                    ? `[Director's notes — apply to tone/pacing only, NEVER speak these notes aloud]\n${effectiveDirections}\n\n[Speak ONLY the verbatim transcript below]\n${params.text}`
                    : params.text,
                },
          ];

      const speechConfig = isMultiSpeaker
        ? {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: params.multiSpeaker!.speakers.map((s) => ({
                speaker: s.speaker,
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: s.voiceName,
                  },
                },
              })),
            },
          }
        : {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: params.voiceName,
              },
            },
          };

      const response = await ai.models.generateContent({
        model: params.model,
        contents: [
          {
            role: "user",
            parts,
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          ...(typeof params.temperature === "number" &&
          Number.isFinite(params.temperature) &&
          params.temperature >= 0 &&
          params.temperature <= 2
            ? { temperature: params.temperature }
            : {}),
          ...(useSafetySettings
            ? {
                safetySettings: [
                  {
                    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
                    threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
                  },
                  {
                    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
                    threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
                  },
                  {
                    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
                    threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
                  },
                  {
                    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
                    threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
                  },
                ],
              }
            : {}),
          speechConfig,
        },
      });

      const candidate = response.candidates?.[0];
      const inlineData = candidate?.content?.parts?.find((p) =>
        Boolean(p?.inlineData?.data)
      )?.inlineData;

      if (!inlineData?.data) {
        emptyAudioAttempts++;
        const finishReason = candidate?.finishReason
          ? String(candidate.finishReason)
          : undefined;
        const blockReason = response.promptFeedback?.blockReason
          ? String(response.promptFeedback.blockReason)
          : undefined;
        const reasonTag = [
          blockReason ? `blockReason=${blockReason}` : "",
          finishReason ? `finishReason=${finishReason}` : "",
        ]
          .filter(Boolean)
          .join(", ");

        const isHardSafetyBlock = Boolean(
          blockReason ||
            (finishReason &&
              /SAFETY|PROHIBITED|BLOCKLIST|SPII|RECITATION/i.test(finishReason))
        );

        // Allow at most 1 smart retry (with simplified style metadata) so we don't burn quota
        if (!isHardSafetyBlock && emptyAudioAttempts === 1 && hasDirections && !simplifyStyle) {
          simplifyStyle = true;
          throw Object.assign(
            new Error(
              `Модель синтеза речи вернула пустой аудиофайл (${reasonTag || "empty inlineData"}).`
            ),
            { retryableEmptyAudio: true }
          );
        }

        throw new Error(
          isHardSafetyBlock
            ? `Модель синтеза речи заблокировала фрагмент фильтром безопасности (${reasonTag}). Попробуйте смягчить формулировку или разделить главу.`
            : `Модель синтеза речи вернула пустой аудиофайл для этого фрагмента${reasonTag ? ` (${reasonTag})` : ""}.`
        );
      }

      let wavBytes: Buffer = Buffer.from(inlineData.data, "base64");
      let resolvedMimeType = inlineData.mimeType || "audio/wav";
      const hasRiffHeader =
        wavBytes.byteLength >= 12 &&
        wavBytes.toString("ascii", 0, 4) === "RIFF" &&
        wavBytes.toString("ascii", 8, 12) === "WAVE";

      if (
        !hasRiffHeader &&
        wavBytes.byteLength > 0 &&
        /audio\/(l16|pcm)/i.test(resolvedMimeType)
      ) {
        const rate = parsePcmSampleRate(resolvedMimeType);
        wavBytes = wrapPcm16AsWav(wavBytes, rate, 1, 16);
        resolvedMimeType = "audio/wav";
      }

      const wavCheck = validateWavBuffer(wavBytes);
      if (!wavCheck.validWav) {
        throw new Error("Полученный аудиофайл не прошёл проверку заголовка WAV.");
      }

      return {
        actualModel: params.model,
        audioBase64: wavBytes.toString("base64"),
        mimeType: resolvedMimeType,
        wavCheck,
      };
    } catch (err: unknown) {
      lastError = err;
      const errMsg = sanitizeSensitiveText(
        err instanceof Error ? err.message : String(err)
      );

      if (
        useSafetySettings &&
        /safety.?settings|harm.?category/i.test(errMsg)
      ) {
        useSafetySettings = false;
        continue;
      }

      if (useSpeechMetadata) {
        if (/speech\s*metadata\s+is\s+not\s+supported/i.test(errMsg)) {
          useSpeechMetadata = false;
          activeApiVersion = "v1beta";
          continue;
        }
        if (errMsg.includes('Unknown name "speechMetadata"')) {
          if (activeApiVersion === "v1beta") {
            activeApiVersion = "v1alpha";
            continue;
          }
          useSpeechMetadata = false;
          activeApiVersion = "v1beta";
          continue;
        }
      }

      const isEmptyRetry = Boolean(
        err && typeof err === "object" && "retryableEmptyAudio" in err
      );
      const classified = classifyGeminiError(err);

      if ((!classified.isTransient && !isEmptyRetry) || attempt === maxAttempts) {
        throw err;
      }

      const baseDelayMs =
        classified.retryAfterSeconds && classified.retryAfterSeconds <= 15
          ? classified.retryAfterSeconds * 1000
          : 900 * Math.pow(2, attempt - 1);
      const jitterMs = Math.round(Math.random() * 250);
      await sleep(Math.min(16000, baseDelayMs + jitterMs));
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: "64mb" }));
  app.use(express.urlencoded({ extended: false, limit: "64mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/tts/capabilities", async (_req, res) => {
    const serverConfigured = Boolean(process.env.GEMINI_API_KEY);
    const modelEntries: Array<{
      id: string;
      label: string;
      listedInProject: boolean | null;
      supportsKore: boolean;
      note: string;
    }> = [
      {
        id: "gemini-3.8-flash-tts",
        label: "Gemini 3.8 Flash TTS",
        listedInProject: null,
        supportsKore: true,
        note: "Основная модель озвучки с поддержкой голосов Zephyr/Kore/Puck и speechMetadata.style.",
      },
      {
        id: "gemini-3.1-flash-tts-preview",
        label: "Gemini 3.1 Flash TTS Preview",
        listedInProject: null,
        supportsKore: true,
        note: "Резервная preview-модель с поддержкой Zephyr и режиссёрских инструкций.",
      },
      {
        id: "gemini-3.8-flash-lite-tts",
        label: "Gemini 3.8 Flash Lite TTS",
        listedInProject: null,
        supportsKore: true,
        note: "Облегчённая потоковая модель (Zephyr/Kore/Puck, 24 кГц WAV).",
      },
    ];

    if (!serverConfigured) {
      res.json({
        serverConfigured: false,
        models: modelEntries,
        message:
          "Серверный ключ GEMINI_API_KEY не найден. Добавьте ключ в Settings > Secrets.",
      });
      return;
    }

    try {
      const ai = getGeminiClient("v1beta");
      const listedNames = new Set<string>();
      const pager = await ai.models.list();
      for await (const m of pager) {
        if (m?.name) {
          listedNames.add(m.name.replace(/^models\//, ""));
        }
      }
      for (const entry of modelEntries) {
        entry.listedInProject = listedNames.has(entry.id);
      }
    } catch {
      // Leave listedInProject as null if models.list is restricted
    }

    res.json({
      serverConfigured: true,
      models: modelEntries,
    });
  });

  app.post("/api/tts", async (req, res) => {
    const resolvedModel = resolveServerTtsModel(req.body?.model);
    try {
      const { text, directions, voiceName, temperature, multiSpeaker } =
        req.body ?? {};

      let validatedMultiSpeaker: MultiSpeakerRequest | undefined;
      if (multiSpeaker !== undefined) {
        const rawSpeakers = Array.isArray(multiSpeaker?.speakers)
          ? multiSpeaker.speakers
          : [];
        const rawTurns = Array.isArray(multiSpeaker?.turns)
          ? multiSpeaker.turns
          : [];

        if (rawSpeakers.length !== 2) {
          res.status(400).json({
            error:
              "Multi-speaker TTS requires exactly 2 configured speakers (multiSpeaker.speakers).",
          });
          return;
        }

        const speakers: MultiSpeakerVoiceEntry[] = [];
        const speakerNames = new Set<string>();
        for (const item of rawSpeakers) {
          const spk =
            typeof item?.speaker === "string" ? item.speaker.trim() : "";
          const vName =
            typeof item?.voiceName === "string" ? item.voiceName.trim() : "";
          if (!spk || speakerNames.has(spk)) {
            res.status(400).json({
              error: "Multi-speaker entries must have 2 unique speaker names.",
            });
            return;
          }
          if (!ALLOWED_VOICES.has(vName)) {
            res.status(400).json({
              error: `Unsupported voice "${vName}" for speaker "${spk}". Allowed: ${Array.from(ALLOWED_VOICES).join(", ")}.`,
            });
            return;
          }
          speakerNames.add(spk);
          speakers.push({ speaker: spk, voiceName: vName });
        }

        if (rawTurns.length === 0) {
          res.status(400).json({
            error: "Multi-speaker TTS requires at least one dialogue turn.",
          });
          return;
        }

        const turns: MultiSpeakerTurnEntry[] = [];
        for (const t of rawTurns) {
          const spk = typeof t?.speaker === "string" ? t.speaker.trim() : "";
          const lineText = typeof t?.text === "string" ? t.text.trim() : "";
          const style =
            typeof t?.style === "string" && t.style.trim()
              ? t.style.trim()
              : undefined;
          if (!speakerNames.has(spk) || !lineText) {
            res.status(400).json({
              error: `Invalid dialogue turn for speaker "${spk}". Each turn must match one of the 2 configured speakers and include non-empty text.`,
            });
            return;
          }
          turns.push({ speaker: spk, text: lineText, style });
        }

        validatedMultiSpeaker = { speakers, turns };
      }

      const effectiveText =
        typeof text === "string" && text.trim().length > 0
          ? text.trim()
          : validatedMultiSpeaker
            ? validatedMultiSpeaker.turns.map((t) => t.text).join("\n\n")
            : "";

      if (!effectiveText) {
        res.status(400).json({ error: "Transcript text is required." });
        return;
      }

      if (!resolvedModel.ok) {
        res.status(400).json({ error: resolvedModel.error });
        return;
      }

      // Native multi-speaker synthesis requires gemini-3.8-flash-tts
      const selectedModel = validatedMultiSpeaker
        ? "gemini-3.8-flash-tts"
        : resolvedModel.model;

      const selectedVoice = validatedMultiSpeaker
        ? validatedMultiSpeaker.speakers.map((s) => s.voiceName).join("+")
        : typeof voiceName === "string" && ALLOWED_VOICES.has(voiceName)
          ? voiceName
          : "Kore";

      const parsedTemperature =
        typeof temperature === "number" &&
        Number.isFinite(temperature) &&
        temperature >= 0 &&
        temperature <= 2
          ? temperature
          : undefined;

      const result = await generateSpeechWithRetry({
        text: effectiveText,
        directions: typeof directions === "string" ? directions : undefined,
        voiceName: selectedVoice,
        model: selectedModel,
        temperature: parsedTemperature,
        multiSpeaker: validatedMultiSpeaker,
      });

      res.json({
        audioBase64: result.audioBase64,
        mimeType: result.mimeType,
        model: result.actualModel,
        actualModel: result.actualModel,
        voiceName: selectedVoice,
        multiSpeaker: Boolean(validatedMultiSpeaker),
        speakers: validatedMultiSpeaker?.speakers,
        wavCheck: result.wavCheck,
      });
    } catch (err: unknown) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: sanitizeSensitiveText(classified.message),
        code: classified.code,
        quotaKind: classified.quotaKind,
        retryAfterSeconds: classified.retryAfterSeconds,
        retryAt: classified.retryAt,
        model: resolvedModel.ok
          ? resolvedModel.model
          : String(req.body?.model || DEFAULT_TTS_MODEL),
      });
    }
  });

  app.post("/api/tts/probe", async (req, res) => {
    const resolvedModel = resolveServerTtsModel(req.body?.model);
    try {
      const { voiceName, directions, text } = req.body ?? {};
      if (!resolvedModel.ok) {
        res.status(400).json({ error: resolvedModel.error });
        return;
      }

      const selectedModel = resolvedModel.model;
      const selectedVoice =
        typeof voiceName === "string" && ALLOWED_VOICES.has(voiceName)
          ? voiceName
          : "Kore";
      const sampleText =
        typeof text === "string" && text.trim().length > 0
          ? text.trim().slice(0, 420)
          : "За стеклом голуби уже разлетелись, и двор был пуст.";

      const result = await generateSpeechWithRetry({
        text: sampleText,
        directions: typeof directions === "string" ? directions : undefined,
        voiceName: selectedVoice,
        model: selectedModel,
      });

      res.json({
        audioBase64: result.audioBase64,
        mimeType: result.mimeType,
        model: result.actualModel,
        actualModel: result.actualModel,
        voiceName: selectedVoice,
        sampleText,
        durationSeconds: result.wavCheck.durationSeconds,
      });
    } catch (err: unknown) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: sanitizeSensitiveText(classified.message),
        code: classified.code,
        quotaKind: classified.quotaKind,
        retryAfterSeconds: classified.retryAfterSeconds,
        retryAt: classified.retryAt,
        model: resolvedModel.ok
          ? resolvedModel.model
          : String(req.body?.model || DEFAULT_TTS_MODEL),
      });
    }
  });

  app.post("/api/tts/verify", async (req, res) => {
    try {
      const { audioBase64, expectedText, wordsPerMinute, language } =
        req.body ?? {};
      if (
        typeof audioBase64 !== "string" ||
        typeof expectedText !== "string" ||
        expectedText.trim().length === 0
      ) {
        res.status(400).json({
          error: "audioBase64 and expectedText are required for verification.",
        });
        return;
      }

      const wavBytes = Buffer.from(audioBase64, "base64");
      const wavCheck = validateWavBuffer(wavBytes);

      let recognizedText: string | undefined;
      let transcribeError: string | undefined;

      if (wavCheck.validWav && wavCheck.hasSpeechEnergy) {
        try {
          const isRussian =
            typeof language === "string"
              ? language.toLowerCase().startsWith("ru")
              : /[а-яё]/i.test(expectedText);
          const promptText = isRussian
            ? "Transcribe this Russian audiobook recording verbatim without commentary."
            : "Transcribe this English audiobook recording verbatim without commentary.";
          const ai = getGeminiClient("v1beta");
          const response = await ai.models.generateContent({
            model: "gemini-3.5-transcribe",
            contents: {
              parts: [
                {
                  inlineData: {
                    mimeType: "audio/wav",
                    data: audioBase64,
                  },
                },
                {
                  text: promptText,
                },
              ],
            },
          });
          recognizedText = response.text?.trim();
        } catch (err: unknown) {
          const classified = classifyGeminiError(err);
          transcribeError = sanitizeSensitiveText(classified.message);
        }
      }

      const verification = evaluateTakeVerification({
        expectedText,
        durationSeconds: wavCheck.durationSeconds,
        validWav: wavCheck.validWav,
        hasSpeechEnergy: wavCheck.hasSpeechEnergy,
        wordsPerMinute:
          typeof wordsPerMinute === "number" && wordsPerMinute > 0
            ? wordsPerMinute
            : 138,
        recognizedText,
      });

      res.json({
        verification,
        transcribeError,
      });
    } catch (err: unknown) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: sanitizeSensitiveText(classified.message),
      });
    }
  });

  app.get("/api/audio/list", async (_req, res) => {
    try {
      const items = await listAudioFromDisk();
      res.json({ items });
    } catch {
      res.json({ items: [] });
    }
  });

  app.get("/api/audio/file/:encodedKey", async (req, res) => {
    try {
      const cacheKey = decodeURIComponent(req.params.encodedKey || "");
      const stem = safeCacheFilename(cacheKey);
      const wavPath = path.join(AUDIO_CACHE_DIR, `${stem}.wav`);
      const metaPath = path.join(AUDIO_CACHE_DIR, `${stem}.json`);

      if (!fs.existsSync(wavPath)) {
        res.status(404).send("Audio file not found.");
        return;
      }

      const wavBuffer = await fsp.readFile(wavPath);
      let filename = "voiceover.wav";
      if (fs.existsSync(metaPath)) {
        try {
          const meta = JSON.parse(
            await fsp.readFile(metaPath, "utf8")
          ) as StoredAudioMeta;
          if (meta.filename) filename = meta.filename;
        } catch {
          // Ignore invalid metadata
        }
      }

      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Content-Length", String(wavBuffer.byteLength));
      if (req.query.download === "1") {
        const safeAscii =
          filename
            .replace(/[^a-zA-Z0-9._-]+/g, "_")
            .replace(/^_+|_+$/g, "") || "voiceover.wav";
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${safeAscii}"; filename*=UTF-8''${encodeURIComponent(
            filename
          )}`
        );
      }
      res.send(wavBuffer);
    } catch {
      res.status(500).send("Failed to read cached WAV.");
    }
  });

  app.post("/api/audio/save", async (req, res) => {
    try {
      const {
        cacheKey,
        takeId,
        number,
        filename,
        sourceText,
        firstWords,
        lastWords,
        voiceName,
        model,
        status,
        peaks,
        verification,
        generatedAt,
        audioBase64,
      } = req.body ?? {};

      if (
        typeof cacheKey !== "string" ||
        !cacheKey ||
        typeof audioBase64 !== "string" ||
        !audioBase64
      ) {
        res.status(400).json({ error: "cacheKey and audioBase64 are required." });
        return;
      }

      const wavBytes = Buffer.from(audioBase64, "base64");
      const wavCheck = validateWavBuffer(wavBytes);
      if (!wavCheck.validWav || wavCheck.durationSeconds <= 0) {
        res
          .status(400)
          .json({ error: "WAV file header or duration validation failed." });
        return;
      }

      await saveAudioToDisk(
        {
          cacheKey,
          takeId: String(takeId || ""),
          number: typeof number === "number" ? number : undefined,
          filename: typeof filename === "string" ? filename : undefined,
          sourceText: typeof sourceText === "string" ? sourceText : undefined,
          firstWords: typeof firstWords === "string" ? firstWords : undefined,
          lastWords: typeof lastWords === "string" ? lastWords : undefined,
          voiceName: String(voiceName || "Zephyr"),
          model: String(model || DEFAULT_TTS_MODEL),
          status: status === "incomplete" ? "incomplete" : "ready",
          durationSeconds: wavCheck.durationSeconds,
          peaks: Array.isArray(peaks) ? peaks : [],
          verification,
          generatedAt:
            typeof generatedAt === "number" ? generatedAt : Date.now(),
        },
        wavBytes
      );

      res.json({ ok: true, durationSeconds: wavCheck.durationSeconds });
    } catch (err: unknown) {
      res.status(500).json({
        error: sanitizeSensitiveText(
          err instanceof Error ? err.message : "Failed to persist WAV."
        ),
      });
    }
  });

  app.post("/api/download", (req, res) => {
    try {
      const { filename, mimeType, dataBase64 } = req.body ?? {};
      if (typeof dataBase64 !== "string" || dataBase64.length === 0) {
        res.status(400).send("Missing file payload.");
        return;
      }

      const rawName =
        typeof filename === "string" && filename.trim().length > 0
          ? filename.trim()
          : "voiceover.wav";
      const safeAsciiName =
        rawName.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "") ||
        "voiceover.wav";

      const allowedMime =
        mimeType === "application/zip" ? "application/zip" : "audio/wav";
      const buffer = Buffer.from(dataBase64, "base64");

      res.setHeader("Content-Type", allowedMime);
      res.setHeader("Content-Length", String(buffer.byteLength));
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${safeAsciiName}"; filename*=UTF-8''${encodeURIComponent(
          rawName
        )}`
      );
      res.send(buffer);
    } catch {
      res.status(400).send("Invalid download payload.");
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Suitcase Voiceover Studio listening on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error(
    "Failed to start server:",
    sanitizeSensitiveText(err instanceof Error ? err.message : String(err))
  );
  process.exit(1);
});
