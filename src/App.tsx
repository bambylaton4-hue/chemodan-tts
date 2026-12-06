import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileAudio,
  Loader2,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import { MODEL_OPTIONS, SUITCASE_SCRIPT, VOICE_OPTIONS } from "./data/suitcaseScript";
import { CHETVERG_SCRIPT } from "./data/chetvergScript";
import { MESTO_SCRIPT } from "./data/mestoScript";
import { CAUGHT_ME_SCRIPT } from "./data/caughtMeScript";
import { BATTLESHIP_EP2_SCRIPT } from "./data/battleshipEp2Script";
import { WOMAN_GOT_AWAY_EP3_SCRIPT } from "./data/womanGotAwayEp3Script";
import { EXORCIST_MOM_SCRIPT } from "./data/exorcistMomScript";
import { DELO_EP01_V11_SCRIPT } from "./data/deloNaDvoihEp1v11Script";
import { RECHENSK_EP01_SCRIPT } from "./data/rechenskEp1Script";
import { RECHENSK_EP02_SCRIPT } from "./data/rechenskEp2Script";
import { PYAT_DOBROVOLTSEV_SCRIPT } from "./data/pyatDobrovoltsevScript";
import { NETHERLANDS_SHARP_SCRIPT } from "./data/netherlandsSharpScript";
import { NETHERLANDS_SHARP_EN_SCRIPT } from "./data/netherlandsSharpEnScript";
import { KINDERDIJK_GAME2_EN_SCRIPT } from "./data/kinderdijkGame2EnScript";
import { CROSSING_GAME3_EN_SCRIPT } from "./data/crossingGame3EnScript";
import { AQUEDUCT_PART4_EN_SCRIPT } from "./data/aqueductPart4EnScript";
import { TIKHIY_SVIDETEL_SCRIPT } from "./data/tikhiySvidetelScript";
import { JAPAN_ARRIVAL_V1_EN_SCRIPT } from "./data/japanArrivalV1EnScript";
import { JAPAN_GAME1_V5_EN_SCRIPT } from "./data/japanGame1V5EnScript";
import { JAPAN_GAME2_V4_EN_SCRIPT } from "./data/japanGame2V4EnScript";
import { JAPAN_GAME3_V6_EN_SCRIPT } from "./data/japanGame3V6EnScript";
import { JAPAN_GAME4_R1_V3_EN_SCRIPT } from "./data/japanGame4Round1EnScript";
import { JAPAN_GAME4_R1_ANSWER_V2_EN_SCRIPT } from "./data/japanGame4Round1AnswerV2EnScript";
import { JAPAN_GAME4_R2_3_V2_EN_SCRIPT } from "./data/japanGame4Rounds23V2EnScript";
import { JAPAN_GAME4_R4_5_V2_EN_SCRIPT } from "./data/japanGame4Rounds45V2EnScript";
import { JAPAN_GAME4_R6_7_V2_EN_SCRIPT } from "./data/japanGame4Rounds67V2EnScript";
import { JAPAN_GAME4_FINALE_V2_EN_SCRIPT } from "./data/japanGame4FinaleV2EnScript";
import { SILENT_WITNESS_EN_SCRIPT } from "./data/silentWitnessEnScript";
import { CAPTAIN_DUCK_SUBSCRIBE_SCRIPT } from "./data/captainDuckSubscribeScript";
import {
  DialogueTurn,
  GeneratedAudioRecord,
  ModelCapabilityInfo,
  ProbeAudioState,
  ProjectScript,
  QuotaPauseState,
  TakeItem,
  TakeQueueMetadata,
  TakeStatus,
  TtsModelId,
  TtsVoiceName,
} from "./types/voiceover";
import {
  loadAllCachedAudio,
  loadPersistedStudioState,
  makeAudioCacheKey,
  saveCachedAudio,
  savePersistedStudioState,
} from "./utils/audioStorage";
import {
  analyzeWavAudio,
  arrayBufferToBase64,
  base64ToArrayBuffer,
  concatenateWavBuffers,
  estimateReadSeconds,
  extractWaveformPeaks,
  formatDuration,
  parseWavInfo,
} from "./utils/wavTools";
import {
  checkScriptContinuity,
  evaluateTakeVerification,
  extractBoundaryWords,
} from "./utils/transcriptVerification";
import { buildZipBlob } from "./utils/zipBuilder";
import {
  triggerBlobDownload,
  triggerServerAttachmentDownload,
} from "./utils/downloadHelpers";
import { WaveformPlayer } from "./components/WaveformPlayer";
import { ImportScriptModal } from "./components/ImportScriptModal";
import { QuotaProbeBanner } from "./components/QuotaProbeBanner";

type StatusFilter = "all" | "ready" | "pending";
type WorkspaceTab = "transcript" | "directions";

const BUILT_IN_PROJECTS: ProjectScript[] = [
  CAPTAIN_DUCK_SUBSCRIBE_SCRIPT,
  SILENT_WITNESS_EN_SCRIPT,
  JAPAN_GAME4_FINALE_V2_EN_SCRIPT,
  JAPAN_GAME4_R6_7_V2_EN_SCRIPT,
  JAPAN_GAME4_R4_5_V2_EN_SCRIPT,
  JAPAN_GAME4_R2_3_V2_EN_SCRIPT,
  JAPAN_GAME4_R1_ANSWER_V2_EN_SCRIPT,
  JAPAN_GAME4_R1_V3_EN_SCRIPT,
  JAPAN_GAME3_V6_EN_SCRIPT,
  JAPAN_GAME2_V4_EN_SCRIPT,
  JAPAN_GAME1_V5_EN_SCRIPT,
  JAPAN_ARRIVAL_V1_EN_SCRIPT,
  TIKHIY_SVIDETEL_SCRIPT,
  AQUEDUCT_PART4_EN_SCRIPT,
  CROSSING_GAME3_EN_SCRIPT,
  KINDERDIJK_GAME2_EN_SCRIPT,
  NETHERLANDS_SHARP_EN_SCRIPT,
  NETHERLANDS_SHARP_SCRIPT,
  PYAT_DOBROVOLTSEV_SCRIPT,
  RECHENSK_EP02_SCRIPT,
  DELO_EP01_V11_SCRIPT,
  RECHENSK_EP01_SCRIPT,
  EXORCIST_MOM_SCRIPT,
  WOMAN_GOT_AWAY_EP3_SCRIPT,
  BATTLESHIP_EP2_SCRIPT,
  CAUGHT_ME_SCRIPT,
  MESTO_SCRIPT,
  CHETVERG_SCRIPT,
  SUITCASE_SCRIPT,
];

const CURRENT_CATALOG_VERSION = 29;

type ProjectScriptEdits = {
  globalDirections?: string;
  takes?: Record<
    string,
    {
      transcript?: string;
      takeDirection?: string;
      globalDirectionsOverride?: string;
      dialogueTurns?: DialogueTurn[];
    }
  >;
};

function applyScriptEdits(
  base: ProjectScript,
  edits?: ProjectScriptEdits
): ProjectScript {
  if (!edits) return base;
  return {
    ...base,
    globalDirections: edits.globalDirections ?? base.globalDirections,
    takes: base.takes.map((t) => {
      const te = edits.takes?.[t.id];
      if (!te) return t;
      return {
        ...t,
        transcript: te.transcript ?? t.transcript,
        takeDirection: te.takeDirection ?? t.takeDirection,
        globalDirectionsOverride:
          te.globalDirectionsOverride ?? t.globalDirectionsOverride,
        dialogueTurns: te.dialogueTurns ?? t.dialogueTurns,
      };
    }),
  };
}

export default function App() {
  const initialPersisted = useMemo(() => loadPersistedStudioState(), []);
  const isCatalogOutdated =
    (initialPersisted.catalogVersion ?? 0) < CURRENT_CATALOG_VERSION;

  const [scriptEditsByProject, setScriptEditsByProject] = useState<
    Record<string, ProjectScriptEdits>
  >(() => initialPersisted.scriptEdits ?? {});

  const [script, setScript] = useState<ProjectScript>(() => {
    const savedProject = isCatalogOutdated
      ? CAPTAIN_DUCK_SUBSCRIBE_SCRIPT
      : BUILT_IN_PROJECTS.find(
          (p) => p.id === initialPersisted.activeProjectId
        ) ?? CAPTAIN_DUCK_SUBSCRIBE_SCRIPT;
    const pid = savedProject.id || "suitcase-captain-duck-subscribe-en";
    return applyScriptEdits(savedProject, initialPersisted.scriptEdits?.[pid]);
  });

  const [activeTakeId, setActiveTakeId] = useState<string>(() => {
    if (isCatalogOutdated) {
      return CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.takes[0].id;
    }
    const savedProject =
      BUILT_IN_PROJECTS.find(
        (p) => p.id === initialPersisted.activeProjectId
      ) ?? CAPTAIN_DUCK_SUBSCRIBE_SCRIPT;
    const hasSavedTake = savedProject.takes.some(
      (t) => t.id === initialPersisted.activeTakeId
    );
    return hasSavedTake
      ? initialPersisted.activeTakeId!
      : savedProject.takes[0].id;
  });

  const [voiceName, setVoiceName] = useState<TtsVoiceName>(() => {
    if (isCatalogOutdated) {
      return CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.defaultVoice ?? "Achird";
    }
    return (
      initialPersisted.voiceName ??
      CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.defaultVoice ??
      "Achird"
    );
  });
  const [secondaryVoiceName, setSecondaryVoiceName] = useState<TtsVoiceName>(
    () => {
      if (isCatalogOutdated) {
        return CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.secondaryVoiceDefault ?? "Puck";
      }
      return (
        initialPersisted.secondaryVoiceName ??
        CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.secondaryVoiceDefault ??
        "Puck"
      );
    }
  );
  const [model, setModel] = useState<TtsModelId>(() => {
    if (
      isCatalogOutdated &&
      (!initialPersisted.model ||
        initialPersisted.model === "gemini-3.8-flash-lite-tts")
    ) {
      return "gemini-3.8-flash-tts";
    }
    return initialPersisted.model ?? "gemini-3.8-flash-tts";
  });
  const [includeDirections, setIncludeDirections] = useState<boolean>(
    initialPersisted.includeDirections ?? true
  );
  const [gapSeconds, setGapSeconds] = useState<number>(
    initialPersisted.gapSeconds ?? 1.0
  );
  const [autoAdvance, setAutoAdvance] = useState<boolean>(
    initialPersisted.autoAdvance ?? true
  );

  const [quotaPauses, setQuotaPauses] = useState<
    Partial<Record<TtsModelId, QuotaPauseState>>
  >(() => initialPersisted.quotaPauses ?? {});

  const [takeQueuesByProject, setTakeQueuesByProject] = useState<
    Record<string, Record<string, TakeQueueMetadata>>
  >(() => {
    const raw = initialPersisted.takeQueues ?? {};
    const sanitized: Record<string, Record<string, TakeQueueMetadata>> = {};
    for (const [pid, entries] of Object.entries(raw)) {
      sanitized[pid] = {};
      for (const [tid, meta] of Object.entries(entries)) {
        sanitized[pid][tid] = {
          ...meta,
          // Recover interrupted in-progress tasks after page reload
          status: meta.status === "generating" ? "pending" : meta.status,
        };
      }
    }
    return sanitized;
  });

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("transcript");
  const [isImportOpen, setIsImportOpen] = useState<boolean>(false);

  const [audioMap, setAudioMap] = useState<Record<string, GeneratedAudioRecord>>(
    {}
  );
  const [generatingIds, setGeneratingIds] = useState<Record<string, boolean>>({});
  const [verifyingIds, setVerifyingIds] = useState<Record<string, boolean>>({});
  const [takeErrors, setTakeErrors] = useState<Record<string, string>>({});

  const [batchRunning, setBatchRunning] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{
    completed: number;
    total: number;
    currentLabel: string;
  } | null>(null);
  const batchCancelRef = useRef<boolean>(false);
  const batchLockRef = useRef<boolean>(false);
  const inFlightTakesRef = useRef<Set<string>>(new Set());

  const [capabilities, setCapabilities] = useState<ModelCapabilityInfo[] | null>(
    null
  );
  const [serverConfigured, setServerConfigured] = useState<boolean | null>(null);
  const [checkingCapabilities, setCheckingCapabilities] = useState<boolean>(false);
  const [probeState, setProbeState] = useState<ProbeAudioState | null>(null);
  const [isProbing, setIsProbing] = useState<boolean>(false);
  const [probeError, setProbeError] = useState<string | null>(null);

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [autoPlayTrigger, setAutoPlayTrigger] = useState<number>(0);
  const [exportError, setExportError] = useState<string | null>(null);
  const [isPlayingTransition, setIsPlayingTransition] = useState<boolean>(false);
  const [transitionReviewModel, setTransitionReviewModel] =
    useState<TtsModelId | null>(null);
  const transitionAbortRef = useRef<(() => void) | null>(null);

  const takesSectionRef = useRef<HTMLElement | null>(null);
  const setupSectionRef = useRef<HTMLElement | null>(null);
  const notesSectionRef = useRef<HTMLElement | null>(null);

  const activeProjectId = script.id || "custom-project";

  const pushRecordToServer = useCallback(
    async (record: GeneratedAudioRecord, filename?: string) => {
      try {
        await fetch("/api/audio/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cacheKey: record.cacheKey,
            takeId: record.takeId,
            number: record.number,
            filename,
            sourceText: record.sourceText,
            firstWords: record.firstWords,
            lastWords: record.lastWords,
            voiceName: record.voiceName,
            model: record.model,
            status: record.status ?? "ready",
            peaks: record.peaks,
            verification: record.verification,
            generatedAt: record.generatedAt,
            audioBase64: arrayBufferToBase64(record.wavBytes),
          }),
        });
      } catch {
        // Non-blocking mirror to server cache
      }
    },
    []
  );

  // Load cached WAVs from IndexedDB and reconcile with server-side WAV cache on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      const localCached = await loadAllCachedAudio();
      if (!mounted) return;

      let merged = { ...localCached };
      setAudioMap(merged);

      try {
        const res = await fetch("/api/audio/list");
        if (!res.ok || !mounted) return;
        const data = await res.json();
        const serverItems = Array.isArray(data?.items) ? data.items : [];
        const serverKeys = new Set<string>();

        for (const meta of serverItems) {
          if (!meta?.cacheKey) continue;
          serverKeys.add(meta.cacheKey);
          if (!merged[meta.cacheKey]) {
            try {
              const fileRes = await fetch(
                `/api/audio/file/${encodeURIComponent(meta.cacheKey)}`
              );
              if (!fileRes.ok) continue;
              const wavBytes = await fileRes.arrayBuffer();
              if (wavBytes.byteLength <= 44) continue;
              const analysis = analyzeWavAudio(wavBytes);
              const peaks =
                Array.isArray(meta.peaks) && meta.peaks.length > 0
                  ? meta.peaks
                  : extractWaveformPeaks(wavBytes, 88);
              const hydratedRecord: GeneratedAudioRecord = {
                cacheKey: meta.cacheKey,
                takeId: meta.takeId,
                number: meta.number,
                sourceText: meta.sourceText,
                firstWords: meta.firstWords,
                lastWords: meta.lastWords,
                voiceName: meta.voiceName as TtsVoiceName,
                model: meta.model as TtsModelId,
                status:
                  meta.status === "incomplete"
                    ? "incomplete"
                    : analysis.validWav && analysis.hasSpeechEnergy
                      ? "ready"
                      : "incomplete",
                wavBytes,
                durationSeconds:
                  analysis.info?.durationSeconds ?? meta.durationSeconds ?? 0,
                peaks,
                verification: meta.verification,
                generatedAt: meta.generatedAt ?? Date.now(),
              };
              merged = { ...merged, [hydratedRecord.cacheKey]: hydratedRecord };
              await saveCachedAudio(hydratedRecord);
            } catch {
              // Skip unreadable server audio entry
            }
          }
        }

        if (mounted) {
          setAudioMap(merged);
        }

        // Mirror any local IndexedDB WAVs that aren't on the server yet
        for (const rec of Object.values(localCached)) {
          if (!serverKeys.has(rec.cacheKey) && rec.wavBytes?.byteLength > 44) {
            void pushRecordToServer(rec);
          }
        }
      } catch {
        // Offline or server list unavailable; keep local IndexedDB records
      }
    })();

    return () => {
      mounted = false;
      transitionAbortRef.current?.();
    };
  }, [pushRecordToServer]);

  // Persist queue & workspace settings cleanly to localStorage
  useEffect(() => {
    savePersistedStudioState({
      catalogVersion: CURRENT_CATALOG_VERSION,
      activeProjectId: script.id,
      activeTakeId,
      voiceName,
      secondaryVoiceName,
      model,
      includeDirections,
      gapSeconds,
      autoAdvance,
      quotaPauses,
      takeQueues: takeQueuesByProject,
      scriptEdits: scriptEditsByProject,
    });
  }, [
    script.id,
    activeTakeId,
    voiceName,
    secondaryVoiceName,
    model,
    includeDirections,
    gapSeconds,
    autoAdvance,
    quotaPauses,
    takeQueuesByProject,
    scriptEditsByProject,
  ]);

  const activeTake = useMemo(
    () => script.takes.find((t) => t.id === activeTakeId) || script.takes[0],
    [script.takes, activeTakeId]
  );

  const activeTakeIndex = useMemo(
    () => script.takes.findIndex((t) => t.id === activeTake.id),
    [script.takes, activeTake.id]
  );

  const getVoiceForTake = useCallback(
    (take: TakeItem): string => {
      if (take.multiSpeaker && script.secondaryVoiceDefault) {
        return `${voiceName}+${secondaryVoiceName}`;
      }
      return take.roleKind === "secondary" && script.secondaryVoiceDefault
        ? secondaryVoiceName
        : voiceName;
    },
    [script.secondaryVoiceDefault, secondaryVoiceName, voiceName]
  );

  const resolveRequestModel = useCallback(
    (overrideModel?: TtsModelId): TtsModelId =>
      overrideModel || model || "gemini-3.8-flash-tts",
    [model]
  );

  const getTakeAudio = useCallback(
    (take: TakeItem) => {
      const targetVoice = getVoiceForTake(take);
      const modelSearchOrder: TtsModelId[] = [
        model,
        ...MODEL_OPTIONS.map((m) => m.id).filter((id) => id !== model),
      ];
      const candidates: GeneratedAudioRecord[] = [];
      for (const candidateModel of modelSearchOrder) {
        const rec = audioMap[makeAudioCacheKey(take.id, targetVoice, candidateModel)];
        if (rec) candidates.push(rec);
      }
      for (const rec of Object.values(audioMap)) {
        if (
          rec.takeId === take.id &&
          rec.voiceName === targetVoice &&
          !candidates.some((c) => c.cacheKey === rec.cacheKey)
        ) {
          candidates.push(rec);
        }
      }
      if (candidates.length === 0) return undefined;
      return (
        candidates.find(
          (c) => c.status !== "incomplete" && c.wavBytes?.byteLength > 44
        ) ?? candidates[0]
      );
    },
    [audioMap, getVoiceForTake, model]
  );

  const isTakeCompleted = useCallback(
    (take: TakeItem): boolean => {
      const rec = getTakeAudio(take);
      if (!rec) return false;
      if (rec.status === "incomplete") return false;
      if (!rec.wavBytes || rec.wavBytes.byteLength <= 44) return false;
      if (rec.sourceText && rec.sourceText.trim() !== take.transcript.trim()) {
        return false;
      }
      return true;
    },
    [getTakeAudio]
  );

  const getTakeEffectiveStatus = useCallback(
    (take: TakeItem): TakeStatus => {
      if (generatingIds[take.id]) return "generating";
      const rec = getTakeAudio(take);
      if (rec) {
        return rec.status === "incomplete" ? "incomplete" : "ready";
      }
      if (takeErrors[take.id]) return "error";
      const queueEntry = takeQueuesByProject[activeProjectId]?.[take.id];
      if (queueEntry?.status === "paused_quota") return "paused_quota";
      return "pending";
    },
    [generatingIds, getTakeAudio, takeErrors, takeQueuesByProject, activeProjectId]
  );

  const upsertTakeQueueMeta = useCallback(
    (
      projectId: string,
      take: TakeItem,
      patch: Partial<TakeQueueMetadata>
    ) => {
      const { firstWords, lastWords } = extractBoundaryWords(take.transcript, 5);
      const defaultVoice = getVoiceForTake(take);
      setTakeQueuesByProject((prev) => {
        const projectMap = prev[projectId] ?? {};
        const existing = projectMap[take.id];
        return {
          ...prev,
          [projectId]: {
            ...projectMap,
            [take.id]: {
              takeId: take.id,
              number: take.number,
              sourceText: take.transcript,
              firstWords,
              lastWords,
              model: patch.model ?? existing?.model ?? model,
              voiceName: patch.voiceName ?? existing?.voiceName ?? defaultVoice,
              status: patch.status ?? existing?.status ?? "pending",
              error: patch.error,
              verification: patch.verification ?? existing?.verification,
              updatedAt: Date.now(),
            },
          },
        };
      });
    },
    [model, getVoiceForTake]
  );

  const readyTakesCount = useMemo(
    () => script.takes.filter((t) => isTakeCompleted(t)).length,
    [script.takes, isTakeCompleted]
  );

  const totalRecordedSeconds = useMemo(
    () =>
      script.takes.reduce((sum, take) => {
        const rec = getTakeAudio(take);
        return sum + (rec ? rec.durationSeconds : 0);
      }, 0),
    [script.takes, getTakeAudio]
  );

  const filteredTakes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return script.takes.filter((take) => {
      const completed = isTakeCompleted(take);
      if (statusFilter === "ready" && !completed) return false;
      if (statusFilter === "pending" && completed) return false;
      if (!q) return true;
      return (
        take.label.toLowerCase().includes(q) ||
        take.scene.toLowerCase().includes(q) ||
        (take.roleLabel?.toLowerCase().includes(q) ?? false) ||
        take.transcript.toLowerCase().includes(q)
      );
    });
  }, [script.takes, isTakeCompleted, statusFilter, searchQuery]);

  const buildCombinedDirections = useCallback(
    (take: TakeItem) => {
      const roleGlobal = (
        take.globalDirectionsOverride ?? script.globalDirections
      ).trim();
      const parts = [roleGlobal];
      if (take.takeDirection.trim()) {
        parts.push(`THIS TAKE\n${take.takeDirection.trim()}`);
      }
      return parts.filter(Boolean).join("\n\n");
    },
    [script.globalDirections]
  );

  const buildFullPromptText = useCallback(
    (take: TakeItem) => {
      const dir = buildCombinedDirections(take);
      return `${dir}\n\nTRANSCRIPT\n${take.transcript}`;
    },
    [buildCombinedDirections]
  );

  const activeProjectWpm = script.wordsPerMinute ?? 138;

  const verifyAudioRecord = useCallback(
    async (
      take: TakeItem,
      record: GeneratedAudioRecord
    ): Promise<GeneratedAudioRecord> => {
      setVerifyingIds((prev) => ({ ...prev, [take.id]: true }));
      try {
        const analysis = analyzeWavAudio(record.wavBytes);
        let verification = evaluateTakeVerification({
          expectedText: take.transcript,
          durationSeconds:
            analysis.info?.durationSeconds ?? record.durationSeconds,
          validWav: analysis.validWav,
          hasSpeechEnergy: analysis.hasSpeechEnergy,
          wordsPerMinute: activeProjectWpm,
        });

        try {
          const audioBase64 = arrayBufferToBase64(record.wavBytes);
          const verifyRes = await fetch("/api/tts/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64,
              expectedText: take.transcript,
              wordsPerMinute: activeProjectWpm,
              language: script.language,
            }),
          });
          if (verifyRes.ok) {
            const verifyData = await verifyRes.json();
            if (verifyData?.verification) {
              verification = verifyData.verification;
            }
          }
        } catch {
          // Keep local structural + duration verification if ASR network call fails
        }

        const nextStatus: "ready" | "incomplete" =
          verification.issues.length === 0 ? "ready" : "incomplete";

        const { firstWords, lastWords } = extractBoundaryWords(
          take.transcript,
          5
        );

        const updated: GeneratedAudioRecord = {
          ...record,
          number: take.number,
          sourceText: take.transcript,
          firstWords,
          lastWords,
          status: nextStatus,
          verification,
        };

        setAudioMap((prev) => ({ ...prev, [updated.cacheKey]: updated }));
        await saveCachedAudio(updated);
        const prefix = script.fileSlug || "Voiceover";
        const exportFname = take.exportStem
          ? `${take.exportStem}_${updated.voiceName}.wav`
          : `${prefix}_Take_${String(take.number).padStart(2, "0")}_${updated.voiceName}.wav`;
        void pushRecordToServer(updated, exportFname);
        upsertTakeQueueMeta(activeProjectId, take, {
          model: updated.model,
          voiceName: updated.voiceName,
          status: nextStatus,
          verification,
          error:
            nextStatus === "incomplete"
              ? verification.issues.join(" ")
              : undefined,
        });

        return updated;
      } finally {
        setVerifyingIds((prev) => {
          const next = { ...prev };
          delete next[take.id];
          return next;
        });
      }
    },
    [
      activeProjectWpm,
      activeProjectId,
      script.language,
      script.fileSlug,
      pushRecordToServer,
      upsertTakeQueueMeta,
    ]
  );

  const handleCheckCapabilities = useCallback(async (): Promise<
    ModelCapabilityInfo[] | null
  > => {
    setCheckingCapabilities(true);
    try {
      const res = await fetch("/api/tts/capabilities");
      const data = await res.json();
      if (res.ok) {
        const models: ModelCapabilityInfo[] | null = data.models ?? null;
        setCapabilities(models);
        setServerConfigured(Boolean(data.serverConfigured));
        return models;
      }
      return null;
    } catch {
      return null;
    } finally {
      setCheckingCapabilities(false);
    }
  }, []);

  const handleRunProbe = useCallback(
    async (targetModel?: TtsModelId) => {
      setIsProbing(true);
      setProbeError(null);
      const resolvedModel = resolveRequestModel(targetModel);
      const probeVoice: TtsVoiceName = activeTake.multiSpeaker
        ? voiceName
        : (getVoiceForTake(activeTake) as TtsVoiceName);
      const probeDirections =
        activeTake.globalDirectionsOverride ?? script.globalDirections;
      try {
        const sampleText =
          script.language.startsWith("ru")
            ? "За стеклом голуби уже разлетелись, и двор был пуст."
            : activeTake.roleKind === "secondary"
              ? "Three owners on file."
              : "At nine o’clock the port auctioned off my impounded tug.";

        const res = await fetch("/api/tts/probe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: resolvedModel,
            voiceName: probeVoice,
            directions: includeDirections ? probeDirections : undefined,
            text: sampleText,
          }),
        });

        const data = await res.json();
        const usedModel = (data?.actualModel || data?.model || resolvedModel) as TtsModelId;
        if (!res.ok) {
          const errMsg =
            data?.error || `Probe failed (${res.status}).`;
          setProbeError(errMsg);
          if (
            res.status === 429 &&
            data?.code === "QUOTA_DAILY_EXHAUSTED"
          ) {
            setQuotaPauses((prev) => ({
              ...prev,
              [usedModel]: {
                model: usedModel,
                quotaKind: "daily",
                message: errMsg,
                retryAfterSeconds: data.retryAfterSeconds,
                retryAt: data.retryAt,
                pausedAt: Date.now(),
              },
            }));
          }
          return;
        }

        const wavBytes = base64ToArrayBuffer(data.audioBase64);
        const info = parseWavInfo(wavBytes);
        setProbeState({
          model: usedModel,
          voiceName: probeVoice,
          sampleText: data.sampleText || sampleText,
          wavBytes,
          durationSeconds: info.durationSeconds,
          createdAt: Date.now(),
        });
      } catch (err: unknown) {
        setProbeError(
          err instanceof Error ? err.message : "Не удалось создать пробу."
        );
      } finally {
        setIsProbing(false);
      }
    },
    [
      script.language,
      script.globalDirections,
      activeTake,
      voiceName,
      getVoiceForTake,
      includeDirections,
      resolveRequestModel,
    ]
  );

  const synthesizeTake = useCallback(
    async (
      take: TakeItem,
      overrideModel?: TtsModelId
    ): Promise<{
      ok: boolean;
      modelUsed?: TtsModelId;
      quotaExceeded?: boolean;
      dailyQuota?: boolean;
      skippedDuplicate?: boolean;
    }> => {
      // Prevent concurrent synthesis of the same fragment
      if (inFlightTakesRef.current.has(take.id)) {
        return { ok: false, skippedDuplicate: true };
      }

      const isMultiSpeakerTake = Boolean(
        take.multiSpeaker &&
          take.dialogueTurns &&
          take.dialogueTurns.length > 0 &&
          script.secondaryVoiceDefault
      );
      const targetModel: TtsModelId = isMultiSpeakerTake
        ? "gemini-3.8-flash-tts"
        : resolveRequestModel(overrideModel);
      const effectiveVoice = getVoiceForTake(take);

      inFlightTakesRef.current.add(take.id);
      setGeneratingIds((prev) => ({ ...prev, [take.id]: true }));
      setTakeErrors((prev) => {
        const next = { ...prev };
        delete next[take.id];
        return next;
      });
      upsertTakeQueueMeta(activeProjectId, take, {
        model: targetModel,
        voiceName: effectiveVoice,
        status: "generating",
      });

      try {
        const directions = includeDirections
          ? buildCombinedDirections(take)
          : undefined;

        const multiSpeakerPayload = isMultiSpeakerTake
          ? {
              speakers: [
                {
                  speaker: script.primarySpeakerName || "Sharp",
                  voiceName,
                },
                {
                  speaker: script.secondarySpeakerName || "Host",
                  voiceName: secondaryVoiceName,
                },
              ],
              turns: take.dialogueTurns!.map((turn) => ({
                speaker: turn.speaker,
                text: turn.text,
                style: includeDirections ? turn.direction : undefined,
              })),
            }
          : undefined;

        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: take.transcript,
            directions,
            voiceName: effectiveVoice,
            model: targetModel,
            ...(multiSpeakerPayload
              ? { multiSpeaker: multiSpeakerPayload }
              : {}),
            ...(typeof script.temperature === "number"
              ? { temperature: script.temperature }
              : {}),
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          const errMsg =
            data?.error || `Speech synthesis failed (${response.status}).`;
          const isDailyQuota =
            data?.code === "QUOTA_DAILY_EXHAUSTED" ||
            data?.quotaKind === "daily";
          const isQuota =
            response.status === 429 ||
            isDailyQuota ||
            data?.code === "RATE_LIMIT_TRANSIENT" ||
            /quota|rate.?limit|exceeded/i.test(errMsg);

          setTakeErrors((prev) => ({ ...prev, [take.id]: errMsg }));

          if (isQuota) {
            const pauseState: QuotaPauseState = {
              model: targetModel,
              quotaKind: isDailyQuota ? "daily" : "transient",
              message: errMsg,
              retryAfterSeconds: data?.retryAfterSeconds,
              retryAt: data?.retryAt,
              pausedAt: Date.now(),
            };
            setQuotaPauses((prev) => ({ ...prev, [targetModel]: pauseState }));
            upsertTakeQueueMeta(activeProjectId, take, {
              model: targetModel,
              voiceName: effectiveVoice,
              status: "paused_quota",
              error: errMsg,
            });
            if (isDailyQuota) {
              void handleCheckCapabilities();
            }
          } else {
            upsertTakeQueueMeta(activeProjectId, take, {
              model: targetModel,
              voiceName: effectiveVoice,
              status: "error",
              error: errMsg,
            });
          }

          return {
            ok: false,
            modelUsed: targetModel,
            quotaExceeded: isQuota,
            dailyQuota: isDailyQuota,
          };
        }

        const confirmedModel = (data?.actualModel ||
          data?.model ||
          targetModel) as TtsModelId;

        // Clear any stale quota pause on this model if synthesis succeeded
        setQuotaPauses((prev) => {
          if (!prev[confirmedModel]) return prev;
          const next = { ...prev };
          delete next[confirmedModel];
          return next;
        });

        const wavBytes = base64ToArrayBuffer(data.audioBase64);
        const analysis = analyzeWavAudio(wavBytes);
        const durationSeconds = analysis.info?.durationSeconds ?? 0;
        const localVerification = evaluateTakeVerification({
          expectedText: take.transcript,
          durationSeconds,
          validWav: analysis.validWav,
          hasSpeechEnergy: analysis.hasSpeechEnergy,
          wordsPerMinute: activeProjectWpm,
        });
        const isReady =
          analysis.validWav && analysis.hasSpeechEnergy && durationSeconds > 0;
        const peaks = extractWaveformPeaks(wavBytes, 88);
        const cacheKey = makeAudioCacheKey(
          take.id,
          effectiveVoice,
          confirmedModel
        );
        const { firstWords, lastWords } = extractBoundaryWords(
          take.transcript,
          5
        );

        const completedRecord: GeneratedAudioRecord = {
          cacheKey,
          takeId: take.id,
          number: take.number,
          sourceText: take.transcript,
          firstWords,
          lastWords,
          voiceName: effectiveVoice,
          model: confirmedModel,
          status: isReady ? "ready" : "incomplete",
          wavBytes,
          durationSeconds,
          peaks,
          verification: localVerification,
          generatedAt: Date.now(),
        };

        setAudioMap((prev) => ({ ...prev, [cacheKey]: completedRecord }));
        await saveCachedAudio(completedRecord);

        const prefix = script.fileSlug || "Voiceover";
        const exportFname = take.exportStem
          ? `${take.exportStem}_${effectiveVoice}.wav`
          : `${prefix}_Take_${String(take.number).padStart(2, "0")}_${effectiveVoice}.wav`;
        void pushRecordToServer(completedRecord, exportFname);

        upsertTakeQueueMeta(activeProjectId, take, {
          model: confirmedModel,
          voiceName: effectiveVoice,
          status: isReady ? "ready" : "incomplete",
          verification: localVerification,
          error: isReady ? undefined : localVerification.issues.join(" "),
        });

        return { ok: true, modelUsed: confirmedModel };
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to synthesize take.";
        setTakeErrors((prev) => ({ ...prev, [take.id]: message }));
        upsertTakeQueueMeta(activeProjectId, take, {
          model: targetModel,
          voiceName: effectiveVoice,
          status: "error",
          error: message,
        });
        return { ok: false, modelUsed: targetModel };
      } finally {
        inFlightTakesRef.current.delete(take.id);
        setGeneratingIds((prev) => {
          const next = { ...prev };
          delete next[take.id];
          return next;
        });
      }
    },
    [
      includeDirections,
      buildCombinedDirections,
      getVoiceForTake,
      resolveRequestModel,
      activeProjectId,
      activeProjectWpm,
      script.fileSlug,
      pushRecordToServer,
      upsertTakeQueueMeta,
      handleCheckCapabilities,
    ]
  );

  const handleBatchSynthesize = async (onlyMissing: boolean) => {
    if (batchRunning || batchLockRef.current) {
      batchCancelRef.current = true;
      return;
    }

    const queue = onlyMissing
      ? script.takes.filter((t) => !isTakeCompleted(t))
      : script.takes;

    if (queue.length === 0) return;

    batchLockRef.current = true;
    batchCancelRef.current = false;
    setBatchRunning(true);
    setBatchProgress({
      completed: 0,
      total: queue.length,
      currentLabel: queue[0].label,
    });

    const isBlockedByDailyTimer = (cand: TtsModelId): boolean => {
      const pause = quotaPauses[cand];
      if (!pause || pause.quotaKind !== "daily") return false;
      return !pause.retryAt || Date.parse(pause.retryAt) > Date.now();
    };

    const candidateModels: TtsModelId[] = [
      "gemini-3.8-flash-tts",
      "gemini-3.1-flash-tts-preview",
      "gemini-3.8-flash-lite-tts",
    ];
    let batchModel = resolveRequestModel();
    const exhaustedInBatch = new Set<TtsModelId>();

    if (isBlockedByDailyTimer(batchModel)) {
      const freshCaps = await handleCheckCapabilities();
      const unblocked = candidateModels.find((cand) => {
        if (cand === batchModel || isBlockedByDailyTimer(cand)) return false;
        const cap = freshCaps?.find((c) => c.id === cand);
        return cap?.listedInProject !== false;
      });
      if (!unblocked) {
        batchLockRef.current = false;
        setBatchRunning(false);
        setBatchProgress(null);
        return;
      }
      batchModel = unblocked;
      setModel(unblocked);
    }

    try {
      for (let i = 0; i < queue.length; i++) {
        if (batchCancelRef.current) break;
        const take = queue[i];

        // Double-check completion right before dispatching in case state updated
        if (onlyMissing && isTakeCompleted(take)) {
          continue;
        }

        setActiveTakeId(take.id);
        setBatchProgress({
          completed: i,
          total: queue.length,
          currentLabel: take.label,
        });

        const outcome = await synthesizeTake(take, batchModel);
        if (!outcome.ok && (outcome.dailyQuota || !outcome.quotaExceeded)) {
          exhaustedInBatch.add(batchModel);
          const freshCaps = await handleCheckCapabilities();
          const nextCandidate = candidateModels.find((cand) => {
            if (cand === batchModel || exhaustedInBatch.has(cand)) return false;
            const cap = freshCaps?.find((c) => c.id === cand);
            if (cap?.listedInProject === false) return false;
            return !isBlockedByDailyTimer(cand);
          });

          if (
            nextCandidate &&
            (outcome.dailyQuota || batchModel === "gemini-3.1-flash-tts-preview")
          ) {
            batchModel = nextCandidate;
            setModel(batchModel);
            // Retry the exact same unfinished take on the fallback model
            i -= 1;
            continue;
          }
          if (outcome.dailyQuota) {
            break;
          }
        }

        if (!outcome.ok && outcome.quotaExceeded) {
          break;
        }

        setBatchProgress({
          completed: i + 1,
          total: queue.length,
          currentLabel: take.label,
        });
      }
    } finally {
      batchLockRef.current = false;
      setBatchRunning(false);
      setBatchProgress(null);
      batchCancelRef.current = false;
    }
  };

  const availableTakesForExport = useMemo(
    () =>
      script.takes
        .map((t) => ({ take: t, rec: getTakeAudio(t) }))
        .filter(
          (item): item is { take: TakeItem; rec: GeneratedAudioRecord } =>
            Boolean(item.rec && item.rec.wavBytes && item.rec.wavBytes.byteLength > 44)
        ),
    [script.takes, getTakeAudio]
  );

  const getTakeDownloadFilename = useCallback(
    (take: TakeItem, rec: GeneratedAudioRecord) => {
      const prefix = script.fileSlug || "Voiceover";
      return take.exportStem
        ? `${take.exportStem}_${rec.voiceName}.wav`
        : `${prefix}_Take_${String(take.number).padStart(2, "0")}_${rec.voiceName}.wav`;
    },
    [script.fileSlug]
  );

  const getMasterFilename = () => {
    const safeTitle = (
      script.fileSlug ||
      script.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "")
        .slice(0, 40) ||
      "audiobook"
    ).trim();
    const voiceSlug = script.secondaryVoiceDefault
      ? `${voiceName}_${secondaryVoiceName}`
      : voiceName;
    return `${safeTitle}_${voiceSlug}_master_${availableTakesForExport.length}takes.wav`;
  };

  const handleExportMaster = (viaServer = false) => {
    setExportError(null);
    try {
      const readyBuffers = availableTakesForExport.map((item) => item.rec.wavBytes);
      if (readyBuffers.length === 0) return;

      const merged = concatenateWavBuffers(readyBuffers, gapSeconds);
      const filename = getMasterFilename();

      if (viaServer) {
        triggerServerAttachmentDownload(merged, filename, "audio/wav");
      } else {
        const blob = new Blob([merged], { type: "audio/wav" });
        triggerBlobDownload(blob, filename);
      }
    } catch (err: unknown) {
      setExportError(
        err instanceof Error
          ? err.message
          : "Не удалось собрать Master WAV."
      );
    }
  };

  const handleDownloadAllZip = async (viaServer = false) => {
    setExportError(null);
    try {
      if (availableTakesForExport.length === 0) return;
      const prefix = script.fileSlug || "Voiceover";
      const entries = availableTakesForExport.map(({ take, rec }) => ({
        filename: getTakeDownloadFilename(take, rec),
        data: rec.wavBytes,
      }));
      const zipBlob = buildZipBlob(entries);
      const voiceSlug = script.secondaryVoiceDefault
        ? `${voiceName}_${secondaryVoiceName}`
        : voiceName;
      const zipFilename = `${prefix}_${voiceSlug}_${entries.length}takes.zip`;

      if (viaServer) {
        const buf = await zipBlob.arrayBuffer();
        triggerServerAttachmentDownload(buf, zipFilename, "application/zip");
      } else {
        triggerBlobDownload(zipBlob, zipFilename);
      }
    } catch (err: unknown) {
      setExportError(
        err instanceof Error
          ? err.message
          : "Не удалось упаковать WAV-файлы в ZIP."
      );
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const updateTakeField = (
    takeId: string,
    field: "transcript" | "takeDirection" | "globalDirectionsOverride",
    value: string
  ) => {
    setScript((prev) => ({
      ...prev,
      takes: prev.takes.map((t) =>
        t.id === takeId ? { ...t, [field]: value } : t
      ),
    }));
    setScriptEditsByProject((prev) => ({
      ...prev,
      [activeProjectId]: {
        ...prev[activeProjectId],
        takes: {
          ...prev[activeProjectId]?.takes,
          [takeId]: {
            ...prev[activeProjectId]?.takes?.[takeId],
            [field]: value,
          },
        },
      },
    }));
  };

  const updateDialogueTurn = (
    takeId: string,
    turnIndex: number,
    field: "text" | "direction",
    value: string
  ) => {
    const targetTake = script.takes.find((t) => t.id === takeId);
    if (!targetTake?.dialogueTurns) return;
    const nextTurns = targetTake.dialogueTurns.map((turn, idx) =>
      idx === turnIndex ? { ...turn, [field]: value } : turn
    );
    const nextTranscript = nextTurns.map((t) => t.text).join("\n\n");

    setScript((prev) => ({
      ...prev,
      takes: prev.takes.map((t) =>
        t.id === takeId
          ? { ...t, dialogueTurns: nextTurns, transcript: nextTranscript }
          : t
      ),
    }));
    setScriptEditsByProject((prev) => ({
      ...prev,
      [activeProjectId]: {
        ...prev[activeProjectId],
        takes: {
          ...prev[activeProjectId]?.takes,
          [takeId]: {
            ...prev[activeProjectId]?.takes?.[takeId],
            dialogueTurns: nextTurns,
            transcript: nextTranscript,
          },
        },
      },
    }));
  };

  const originalBuiltInScript = useMemo(
    () => BUILT_IN_PROJECTS.find((p) => p.id === script.id) ?? null,
    [script.id]
  );

  const handleResetActiveTake = () => {
    const original = originalBuiltInScript?.takes.find(
      (t) => t.id === activeTake.id
    );
    if (!original) return;
    updateTakeField(activeTake.id, "transcript", original.transcript);
    updateTakeField(activeTake.id, "takeDirection", original.takeDirection);
    if (original.dialogueTurns) {
      setScript((prev) => ({
        ...prev,
        takes: prev.takes.map((t) =>
          t.id === activeTake.id
            ? { ...t, dialogueTurns: original.dialogueTurns }
            : t
        ),
      }));
      setScriptEditsByProject((prev) => ({
        ...prev,
        [activeProjectId]: {
          ...prev[activeProjectId],
          takes: {
            ...prev[activeProjectId]?.takes,
            [activeTake.id]: {
              ...prev[activeProjectId]?.takes?.[activeTake.id],
              dialogueTurns: original.dialogueTurns,
            },
          },
        },
      }));
    }
    if (original.globalDirectionsOverride !== undefined) {
      updateTakeField(
        activeTake.id,
        "globalDirectionsOverride",
        original.globalDirectionsOverride
      );
    }
  };

  const handleSelectBuiltInProject = (project: ProjectScript) => {
    if (batchRunning) return;
    const pid = project.id || "custom-project";
    const hydrated = applyScriptEdits(project, scriptEditsByProject[pid]);
    setScript(hydrated);
    setActiveTakeId(hydrated.takes[0].id);
    setVoiceName(project.defaultVoice ?? "Kore");
    if (project.secondaryVoiceDefault) {
      setSecondaryVoiceName(project.secondaryVoiceDefault);
    }
    setStatusFilter("all");
    setSearchQuery("");
  };

  const handleTakeEnded = () => {
    if (!autoAdvance) return;
    for (let i = activeTakeIndex + 1; i < script.takes.length; i++) {
      const candidate = script.takes[i];
      if (getTakeAudio(candidate)) {
        setActiveTakeId(candidate.id);
        setAutoPlayTrigger((n) => n + 1);
        break;
      }
    }
  };

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeAudio = getTakeAudio(activeTake);
  const activeTakeVoice = getVoiceForTake(activeTake);
  const isGeneratingActive = Boolean(generatingIds[activeTake.id]);
  const isVerifyingActive = Boolean(verifyingIds[activeTake.id]);
  const activeError = takeErrors[activeTake.id];
  const activeWordCount = activeTake.transcript
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const activeEstimatedSec = estimateReadSeconds(
    activeTake.transcript,
    activeProjectWpm
  );
  const activeBoundaries = useMemo(
    () => extractBoundaryWords(activeTake.transcript, 6),
    [activeTake.transcript]
  );

  const continuityCheck = useMemo(
    () => checkScriptContinuity(script.id, script.takes),
    [script.id, script.takes]
  );

  const originalTake = originalBuiltInScript?.takes.find(
    (t) => t.id === activeTake.id
  );
  const isTakeModified = Boolean(
    originalTake &&
      (originalTake.transcript !== activeTake.transcript ||
        originalTake.takeDirection !== activeTake.takeDirection)
  );

  const missingCount = script.takes.length - readyTakesCount;
  const alternateModel: TtsModelId =
    model === "gemini-3.8-flash-tts"
      ? "gemini-3.1-flash-tts-preview"
      : "gemini-3.8-flash-tts";

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f6] text-[#161a20]">
      {/* Top Bar Contract: 1-row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white border-b border-zinc-200 px-6 py-3.5">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            Suitcase Studio
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
            aria-label="Workspace navigation"
          >
            <button
              type="button"
              onClick={() => scrollToSection(takesSectionRef)}
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Script Takes
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(setupSectionRef)}
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Voice &amp; Model
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(notesSectionRef)}
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Editing Notes
            </button>
            <button
              type="button"
              onClick={() => setIsImportOpen(true)}
              className="hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Import Script
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              disabled={missingCount === 0 && !batchRunning}
              onClick={() => handleBatchSynthesize(true)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                batchRunning
                  ? "bg-red-700 text-white hover:bg-red-800"
                  : "bg-[#1e3a5f] text-white hover:bg-[#172d4a]"
              }`}
            >
              {batchRunning ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop Batch
                </>
              ) : missingCount === 0 ? (
                `Generate Remaining (0)`
              ) : missingCount < script.takes.length ? (
                `Generate Remaining (${missingCount})`
              ) : (
                `Generate All ${script.takes.length} Takes`
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-8 space-y-8"
      >
        {/* Story Hero & Voice/Model Configuration Strip */}
        <section
          ref={setupSectionRef}
          className="border-b border-zinc-200 pb-6 space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-zinc-900 text-balance">
                {script.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 tabular-nums">
                <span>{script.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {readyTakesCount} of {script.takes.length} takes synthesized
                </span>
                {totalRecordedSeconds > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {formatDuration(totalRecordedSeconds)} mastered audio
                    </span>
                  </>
                )}
              </div>
            </div>

            {batchRunning && batchProgress ? (
              <div className="flex items-center gap-3 px-4 py-2.5 bg-white border border-zinc-200 rounded-lg text-xs text-zinc-700 tabular-nums shrink-0">
                <Loader2 className="w-4 h-4 text-[#1e3a5f] animate-spin shrink-0" />
                <span>
                  Synthesizing {batchProgress.currentLabel} (
                  {batchProgress.completed}/{batchProgress.total})
                </span>
              </div>
            ) : (
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg shrink-0"
                role="group"
                aria-label="Active audiobook project"
              >
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(CAPTAIN_DUCK_SUBSCRIBE_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === CAPTAIN_DUCK_SUBSCRIBE_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Sharp & Duck · Subscribe
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(SILENT_WITNESS_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === SILENT_WITNESS_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  The Silent Witness (EN · 5)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_FINALE_V2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_FINALE_V2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · Finale V2
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_R6_7_V2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_R6_7_V2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · R6–7 (2 Voices)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_R4_5_V2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_R4_5_V2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · R4–5 (2 Voices)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_R2_3_V2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_R2_3_V2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · R2–3 (2 Voices)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_R1_ANSWER_V2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_R1_ANSWER_V2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · R1 Answer V2
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME4_R1_V3_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME4_R1_V3_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 4 · R1 (2 Voices)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME3_V6_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME3_V6_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 3 V6 (EN · 1)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME2_V4_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME2_V4_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 2 V4 (EN · 1)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_GAME1_V5_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_GAME1_V5_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Game 1 V5 (EN · 1)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(JAPAN_ARRIVAL_V1_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === JAPAN_ARRIVAL_V1_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Japan Arrival V1 (EN · 1)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(TIKHIY_SVIDETEL_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === TIKHIY_SVIDETEL_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Тихий свидетель (RU · 5)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(AQUEDUCT_PART4_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === AQUEDUCT_PART4_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Part 4 · Aqueduct (EN · 5)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(CROSSING_GAME3_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === CROSSING_GAME3_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Game 3 · Crossing (EN · 3)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(KINDERDIJK_GAME2_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === KINDERDIJK_GAME2_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Game 2 · Kinderdijk (EN · 8)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(NETHERLANDS_SHARP_EN_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === NETHERLANDS_SHARP_EN_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Netherlands · Pt.1 Sharp (EN · 7)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(NETHERLANDS_SHARP_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === NETHERLANDS_SHARP_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Нидерланды · Ч.1 Шарп (RU · 7)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(PYAT_DOBROVOLTSEV_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === PYAT_DOBROVOLTSEV_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Пять добровольцев (RU · 10)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(RECHENSK_EP02_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === RECHENSK_EP02_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Дело на двоих · Серия 2 (RU · 7)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(DELO_EP01_V11_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === DELO_EP01_V11_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Дело на двоих EP01 v1.1 (RU · 8)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(RECHENSK_EP01_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === RECHENSK_EP01_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Дело на двоих · Реченск (RU · 7)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(EXORCIST_MOM_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === EXORCIST_MOM_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  My Exorcist Brought His Mom (EN · 9)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(WOMAN_GOT_AWAY_EP3_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === WOMAN_GOT_AWAY_EP3_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  The Woman Who Got Away Ep. 3 (EN · 9)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(BATTLESHIP_EP2_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === BATTLESHIP_EP2_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Missing Battleship Ep. 2 (EN · 8)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(CAUGHT_ME_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === CAUGHT_ME_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  The Man Who Caught Me (EN · 15)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(MESTO_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === MESTO_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Место у окна (RU · 15)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(CHETVERG_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === CHETVERG_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Четверг без меня (RU · 5)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectBuiltInProject(SUITCASE_SCRIPT)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    script.id === SUITCASE_SCRIPT.id
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Suitcase (EN · 12)
                </button>
              </div>
            )}
          </div>

          {/* Voice, Model & Export Controls */}
          <div
            className={`grid grid-cols-1 ${
              script.secondaryVoiceDefault
                ? "md:grid-cols-2 xl:grid-cols-4"
                : "md:grid-cols-3"
            } gap-4 bg-white border border-zinc-200 rounded-xl p-4`}
          >
            <div>
              <label
                htmlFor="voice-select"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                {script.primaryRoleLabel || "Narrator Voice"}
              </label>
              <select
                id="voice-select"
                value={voiceName}
                onChange={(e) => setVoiceName(e.target.value as TtsVoiceName)}
                disabled={batchRunning}
                className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                {VOICE_OPTIONS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} ({v.gender}) — {v.roleFit}
                  </option>
                ))}
              </select>
            </div>

            {script.secondaryVoiceDefault && (
              <div>
                <label
                  htmlFor="secondary-voice-select"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  {script.secondaryRoleLabel || "Secondary Voice"}
                </label>
                <select
                  id="secondary-voice-select"
                  value={secondaryVoiceName}
                  onChange={(e) =>
                    setSecondaryVoiceName(e.target.value as TtsVoiceName)
                  }
                  disabled={batchRunning}
                  className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                >
                  {VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.gender}) — {v.roleFit}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="model-select"
                className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-700 mb-1.5"
              >
                <span>Speech Model</span>
                {script.multiSpeakerMode && (
                  <span className="text-[11px] font-medium text-[#1e3a5f]">
                    Multi-Speaker · 3.8 Flash TTS
                  </span>
                )}
              </label>
              <select
                id="model-select"
                value={script.multiSpeakerMode ? "gemini-3.8-flash-tts" : model}
                onChange={(e) => setModel(e.target.value as TtsModelId)}
                disabled={batchRunning || Boolean(script.multiSpeakerMode)}
                className="w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] disabled:opacity-75"
              >
                {MODEL_OPTIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} — {m.summary}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-between gap-2">
              <span className="block text-xs font-medium text-zinc-700">
                Performance &amp; Model Probe
              </span>
              <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-700">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeDirections}
                    onChange={(e) => setIncludeDirections(e.target.checked)}
                    className="rounded border-zinc-300 text-[#1e3a5f] focus:ring-[#1e3a5f]"
                  />
                  <span className="text-xs font-medium">
                    Apply acting directions
                  </span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                    className="rounded border-zinc-300 text-[#1e3a5f] focus:ring-[#1e3a5f]"
                  />
                  <span className="text-xs font-medium">
                    Auto-play next
                  </span>
                </label>

                <button
                  type="button"
                  disabled={isProbing || batchRunning}
                  onClick={() => handleRunProbe(alternateModel)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#1e3a5f] bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isProbing ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Volume2 className="w-3 h-3" />
                  )}
                  Probe{" "}
                  {alternateModel === "gemini-3.1-flash-tts-preview"
                    ? "3.1 Flash Preview"
                    : "Flash TTS"}
                </button>
              </div>
            </div>
          </div>

          <QuotaProbeBanner
            activeModel={model}
            activeVoice={activeTakeVoice}
            nextPendingLabel={
              script.takes.find((t) => !isTakeCompleted(t))?.label
            }
            quotaPauses={quotaPauses}
            missingCount={missingCount}
            readyCount={readyTakesCount}
            totalCount={script.takes.length}
            capabilities={capabilities}
            serverConfigured={serverConfigured}
            checkingCapabilities={checkingCapabilities}
            probeState={probeState}
            isProbing={isProbing}
            probeError={probeError}
            onCheckCapabilities={handleCheckCapabilities}
            onRunProbe={handleRunProbe}
            onSwitchModel={(target) => {
              setModel(target);
              setProbeError(null);
            }}
            onSwitchAndGenerateSingleNext={async (target) => {
              const nextPending = script.takes.find((t) => !isTakeCompleted(t));
              if (!nextPending) return;
              setModel(target);
              setProbeError(null);
              setActiveTakeId(nextPending.id);
              const res = await synthesizeTake(nextPending, target);
              if (res.ok && nextPending.number > 1) {
                setTransitionReviewModel(target);
              }
            }}
            onResumeQueue={() => handleBatchSynthesize(true)}
          />
        </section>

        {/* Main Studio Workspace: Sidebar Queue + Active Take Console */}
        <section
          ref={takesSectionRef}
          className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-6 items-start"
        >
          {/* Left Sidebar: Takes Queue */}
          <aside className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-zinc-200 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-zinc-900">
                  Takes Queue
                </h2>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {readyTakesCount}/{script.takes.length} ready
                </span>
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter takes or text..."
                aria-label="Filter takes"
                className="w-full px-3 py-1.5 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              />

              <div className="grid grid-cols-3 gap-1 p-1 bg-zinc-100 rounded-lg">
                {(["all", "ready", "pending"] as StatusFilter[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`py-1 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === tab
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-zinc-100 max-h-[560px] overflow-y-auto">
              {filteredTakes.length === 0 ? (
                <div className="p-6 text-center text-xs text-zinc-500">
                  No takes match this filter.
                </div>
              ) : (
                filteredTakes.map((take) => {
                  const rec = getTakeAudio(take);
                  const status = getTakeEffectiveStatus(take);
                  const takeVoice = getVoiceForTake(take);
                  const isActive = take.id === activeTake.id;

                  return (
                    <button
                      key={take.id}
                      type="button"
                      onClick={() => setActiveTakeId(take.id)}
                      className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1e3a5f]/8 text-zinc-900"
                          : "hover:bg-zinc-50 text-zinc-800"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                            {String(take.number).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-sm truncate ${
                              isActive ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {take.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 mt-0.5 tabular-nums">
                          {take.roleLabel && (
                            <>
                              <span className="font-medium text-zinc-700">
                                {take.roleLabel} · {takeVoice}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{take.scene}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {rec
                              ? formatDuration(rec.durationSeconds)
                              : `~${formatDuration(
                                  estimateReadSeconds(
                                    take.transcript,
                                    activeProjectWpm
                                  )
                                )}`}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5 text-xs">
                        {status === "generating" ? (
                          <span className="inline-flex items-center gap-1 text-[#1e3a5f] font-medium">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Working</span>
                          </span>
                        ) : status === "incomplete" ? (
                          <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Incomplete</span>
                          </span>
                        ) : status === "paused_quota" ? (
                          <span className="text-amber-700 font-medium">Paused</span>
                        ) : status === "error" ? (
                          <span className="text-red-700 font-medium">Error</span>
                        ) : status === "ready" ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                            <Check className="w-3.5 h-3.5" />
                            <span>Ready</span>
                          </span>
                        ) : (
                          <span className="text-zinc-400">Pending</span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Sidebar Footer Export */}
            <div className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-zinc-600">
                <span>Gap between takes</span>
                <select
                  aria-label="Gap between takes"
                  value={gapSeconds}
                  onChange={(e) => setGapSeconds(Number(e.target.value))}
                  className="px-2 py-1 bg-white border border-zinc-200 rounded-md font-mono text-xs tabular-nums"
                >
                  <option value={0.5}>0.50s</option>
                  <option value={1.0}>1.00s</option>
                  <option value={1.5}>1.50s (Room tone)</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={availableTakesForExport.length === 0}
                  onClick={() => handleExportMaster(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileAudio className="w-3.5 h-3.5" />
                  Export Master WAV ({availableTakesForExport.length})
                </button>
                {availableTakesForExport.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleExportMaster(true)}
                    title="Скачать Master WAV через сервер"
                    className="px-2.5 py-2 rounded-lg text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Server
                  </button>
                )}
              </div>

              {availableTakesForExport.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleDownloadAllZip(false)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download All ZIP ({availableTakesForExport.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownloadAllZip(true)}
                      title="Скачать ZIP-архив через сервер"
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Server
                    </button>
                  </div>

                  <details className="text-xs text-zinc-600">
                    <summary className="cursor-pointer hover:text-zinc-900 py-1">
                      Individual WAV downloads ({availableTakesForExport.length})
                    </summary>
                    <div className="mt-1.5 max-h-40 overflow-y-auto divide-y divide-zinc-200 border border-zinc-200 rounded-lg bg-white">
                      {availableTakesForExport.map(({ take, rec }) => {
                        const fname = getTakeDownloadFilename(take, rec);
                        return (
                          <div
                            key={take.id}
                            className="flex items-center justify-between px-2.5 py-1.5 gap-2"
                          >
                            <span className="font-mono text-[11px] truncate text-zinc-700">
                              {fname}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  triggerBlobDownload(
                                    new Blob([rec.wavBytes], {
                                      type: "audio/wav",
                                    }),
                                    fname
                                  )
                                }
                                className="text-[11px] font-medium text-[#1e3a5f] hover:underline cursor-pointer"
                              >
                                WAV
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  triggerServerAttachmentDownload(
                                    rec.wavBytes,
                                    fname,
                                    "audio/wav"
                                  )
                                }
                                className="text-[11px] text-zinc-500 hover:text-zinc-900 cursor-pointer"
                              >
                                Server
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                </div>
              )}

              {exportError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-2.5 py-1.5">
                  {exportError}
                </p>
              )}
            </div>
          </aside>

          {/* Right Main Console: Active Take */}
          <div className="space-y-5 min-w-0">
            {/* Active Take Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-2xl font-medium text-zinc-900">
                    {activeTake.label}
                  </h2>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={activeTakeIndex <= 0}
                      onClick={() =>
                        setActiveTakeId(script.takes[activeTakeIndex - 1].id)
                      }
                      aria-label="Previous take"
                      className="p-1.5 rounded-md border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={activeTakeIndex >= script.takes.length - 1}
                      onClick={() =>
                        setActiveTakeId(script.takes[activeTakeIndex + 1].id)
                      }
                      aria-label="Next take"
                      className="p-1.5 rounded-md border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mt-1 tabular-nums">
                  <span>ID: {activeTake.id}</span>
                  {activeTake.roleLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-zinc-700">
                        {activeTake.roleLabel} · {activeTakeVoice}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{activeTake.scene}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeTake.transcript.length.toLocaleString()} characters
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWordCount} words</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeAudio
                      ? `${formatDuration(activeAudio.durationSeconds)} recorded`
                      : `~${formatDuration(activeEstimatedSec)} est.`}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("prompt", buildFullPromptText(activeTake))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === "prompt" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      Copied Prompt
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Full Prompt
                    </>
                  )}
                </button>

                {activeTakeIndex > 0 &&
                  activeAudio &&
                  getTakeAudio(script.takes[activeTakeIndex - 1]) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isPlayingTransition) {
                          transitionAbortRef.current?.();
                          return;
                        }
                        const prevTake = script.takes[activeTakeIndex - 1];
                        const prevRec = getTakeAudio(prevTake);
                        if (!prevRec || !activeAudio) return;

                        const prevBlob = new Blob([prevRec.wavBytes], {
                          type: "audio/wav",
                        });
                        const nextBlob = new Blob([activeAudio.wavBytes], {
                          type: "audio/wav",
                        });
                        const prevUrl = URL.createObjectURL(prevBlob);
                        const nextUrl = URL.createObjectURL(nextBlob);
                        const prevEl = new Audio(prevUrl);
                        const nextEl = new Audio(nextUrl);
                        let gapTimer: number | undefined;
                        let cancelled = false;

                        const cleanup = () => {
                          cancelled = true;
                          if (gapTimer !== undefined) {
                            window.clearTimeout(gapTimer);
                          }
                          prevEl.pause();
                          nextEl.pause();
                          URL.revokeObjectURL(prevUrl);
                          URL.revokeObjectURL(nextUrl);
                          setIsPlayingTransition(false);
                          transitionAbortRef.current = null;
                        };
                        transitionAbortRef.current = cleanup;
                        setIsPlayingTransition(true);

                        prevEl.onloadedmetadata = () => {
                          if (cancelled) return;
                          const dur = Number.isFinite(prevEl.duration)
                            ? prevEl.duration
                            : prevRec.durationSeconds;
                          if (dur > 7) {
                            prevEl.currentTime = Math.max(0, dur - 6);
                          }
                          void prevEl.play().catch(cleanup);
                        };
                        prevEl.onended = () => {
                          if (cancelled) return;
                          gapTimer = window.setTimeout(() => {
                            if (cancelled) return;
                            void nextEl.play().catch(cleanup);
                          }, Math.round(gapSeconds * 1000));
                        };
                        nextEl.onended = cleanup;
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlayingTransition ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          Стоп стык
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Стык {String(script.takes[activeTakeIndex - 1].number).padStart(2, "0")} →{" "}
                          {String(activeTake.number).padStart(2, "0")}
                        </>
                      )}
                    </button>
                  )}

                <button
                  type="button"
                  disabled={isGeneratingActive || batchRunning}
                  onClick={() => synthesizeTake(activeTake)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#172d4a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isGeneratingActive ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Generating...
                    </>
                  ) : activeAudio ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      Regenerate Audio
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      Generate Audio
                    </>
                  )}
                </button>
              </div>
            </div>

            {transitionReviewModel &&
              missingCount > 0 &&
              activeAudio &&
              activeAudio.model === transitionReviewModel && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950">
                  <div className="space-y-0.5">
                    <p className="font-semibold">
                      Блок {String(activeTake.number).padStart(2, "0")} готов на модели{" "}
                      <code>{transitionReviewModel}</code> ({activeAudio.voiceName}).
                    </p>
                    <p className="text-emerald-800">
                      Прослушайте стык{" "}
                      {activeTakeIndex > 0
                        ? `${String(script.takes[activeTakeIndex - 1].number).padStart(2, "0")} → ${String(activeTake.number).padStart(2, "0")}`
                        : activeTake.label}{" "}
                      и подтвердите продолжение оставшихся {missingCount} фрагментов.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={batchRunning}
                      onClick={() => {
                        setTransitionReviewModel(null);
                        void handleBatchSynthesize(true);
                      }}
                      className="px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Подтвердить стык и продолжить ({missingCount})
                    </button>
                  </div>
                </div>
              )}

            {/* Waveform & Playback Bar */}
            <WaveformPlayer
              takeLabel={activeTake.label}
              takeNumber={activeTake.number}
              filePrefix={script.fileSlug || "Voiceover"}
              exportStem={activeTake.exportStem}
              wordsPerMinute={activeProjectWpm}
              estimatedSeconds={activeEstimatedSec}
              audioRecord={activeAudio}
              isGenerating={isGeneratingActive}
              isVerifying={isVerifyingActive}
              onGenerate={() => synthesizeTake(activeTake)}
              onVerify={
                activeAudio
                  ? () => verifyAudioRecord(activeTake, activeAudio)
                  : undefined
              }
              onEnded={handleTakeEnded}
              autoPlayTrigger={autoPlayTrigger}
            />

            {/* Error / Incomplete / Quota Retry Alert */}
            {(activeError ||
              getTakeEffectiveStatus(activeTake) === "paused_quota" ||
              getTakeEffectiveStatus(activeTake) === "incomplete") && (
              <div
                role="alert"
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 px-4 py-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-900"
              >
                <div className="space-y-1">
                  <p className="font-medium">
                    {activeError && /quota|rate.?limit|exceeded/i.test(activeError)
                      ? "Квота модели исчерпана — прогресс сохранён."
                      : getTakeEffectiveStatus(activeTake) === "paused_quota"
                        ? "Ожидание повтора по квоте — сохранённое состояние восстановлено."
                        : getTakeEffectiveStatus(activeTake) === "incomplete"
                          ? "Дубль помечен как незавершённый."
                          : "Ошибка синтеза"}
                  </p>
                  <p className="text-xs text-red-800 leading-relaxed">
                    {activeError ||
                      takeQueuesByProject[activeProjectId]?.[activeTake.id]
                        ?.error ||
                      "Нажмите Retry Take, чтобы повторить только этот выбранный дубль."}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isGeneratingActive || batchRunning}
                    onClick={() => synthesizeTake(activeTake)}
                    className="px-3 py-1.5 text-xs font-medium bg-white border border-red-200 text-red-800 rounded-md hover:bg-red-100 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Retry Take
                  </button>
                </div>
              </div>
            )}

            {/* Take-Specific Direction & Boundary Anchor Callout */}
            <div className="bg-white border border-zinc-200 rounded-xl px-5 py-3.5 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-zinc-500">
                    Take Direction
                  </span>
                  <p className="text-sm text-zinc-800">
                    {activeTake.takeDirection || "Standard global narration style."}
                  </p>
                </div>
                {isTakeModified && (
                  <button
                    type="button"
                    onClick={handleResetActiveTake}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Original
                  </button>
                )}
              </div>

              <div className="border-t border-zinc-100 pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                <span>
                  Начало: <strong className="text-zinc-800">«{activeBoundaries.firstWords}…»</strong>
                </span>
                <span>
                  Конец: <strong className="text-zinc-800">«…{activeBoundaries.lastWords}»</strong>
                </span>
              </div>
            </div>

            {/* Transcript & Directions Workspace */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-200">
                <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setActiveTab("transcript")}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "transcript"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    Spoken Transcript
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("directions")}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "directions"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    Acting Directions
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      activeTab,
                      activeTab === "transcript"
                        ? activeTake.transcript
                        : buildCombinedDirections(activeTake)
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 rounded-md hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === activeTab ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy{" "}
                      {activeTab === "transcript" ? "Transcript" : "Directions"}
                    </>
                  )}
                </button>
              </div>

              {activeTab === "transcript" ? (
                activeTake.multiSpeaker && activeTake.dialogueTurns?.length ? (
                  <div className="p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-100 text-xs text-zinc-600">
                      <span>
                        Нативный двухголосый диалог ({" "}
                        <strong className="text-zinc-900">
                          {script.secondarySpeakerName || "Host"}: {secondaryVoiceName}
                        </strong>{" "}
                        ·{" "}
                        <strong className="text-zinc-900">
                          {script.primarySpeakerName || "Sharp"}: {voiceName}
                        </strong>
                        ) — имена ролей и ремарки не произносятся.
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {activeTake.dialogueTurns.length} реплики
                      </span>
                    </div>

                    {activeTake.dialogueTurns.map((turn, idx) => {
                      const assignedVoice =
                        turn.roleKind === "primary"
                          ? voiceName
                          : secondaryVoiceName;
                      const isPrimary = turn.roleKind === "primary";
                      return (
                        <div
                          key={`${activeTake.id}-turn-${turn.line}`}
                          className={`rounded-lg border p-3.5 space-y-2 ${
                            isPrimary
                              ? "bg-amber-50/40 border-amber-200/80"
                              : "bg-slate-50/70 border-zinc-200"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] font-semibold text-zinc-500">
                                #{turn.line}
                              </span>
                              <span
                                className={`text-xs font-semibold ${
                                  isPrimary ? "text-amber-900" : "text-[#1e3a5f]"
                                }`}
                              >
                                {turn.speaker}
                              </span>
                              <span className="text-[11px] text-zinc-500">
                                ({assignedVoice})
                              </span>
                            </div>
                            {turn.timecode && (
                              <span className="font-mono text-[11px] text-zinc-500">
                                {turn.timecode}
                              </span>
                            )}
                          </div>

                          <textarea
                            aria-label={`Line ${turn.line} (${turn.speaker})`}
                            value={turn.text}
                            onChange={(e) =>
                              updateDialogueTurn(
                                activeTake.id,
                                idx,
                                "text",
                                e.target.value
                              )
                            }
                            rows={2}
                            className="w-full font-serif text-[16px] leading-[1.55] text-zinc-900 bg-white/80 border border-zinc-200/80 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] resize-y"
                          />

                          {turn.translationRu && (
                            <p className="text-xs text-zinc-600">
                              {turn.translationRu}
                            </p>
                          )}

                          {turn.direction && (
                            <p className="text-[11px] text-zinc-500">
                              Режиссура: {turn.direction}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-5">
                    <label htmlFor="take-transcript" className="sr-only">
                      Spoken transcript for {activeTake.label}
                    </label>
                    <textarea
                      id="take-transcript"
                      value={activeTake.transcript}
                      onChange={(e) =>
                        updateTakeField(
                          activeTake.id,
                          "transcript",
                          e.target.value
                        )
                      }
                      rows={16}
                      className="w-full font-serif text-[16px] leading-[1.7] text-zinc-900 bg-transparent border-0 focus:outline-none resize-y"
                    />
                  </div>
                )
              ) : (
                <div className="p-5 space-y-5">
                  <div>
                    <label
                      htmlFor="take-specific-direction"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      This Take Direction (sent in speechMetadata.style)
                    </label>
                    <textarea
                      id="take-specific-direction"
                      value={activeTake.takeDirection}
                      onChange={(e) =>
                        updateTakeField(
                          activeTake.id,
                          "takeDirection",
                          e.target.value
                        )
                      }
                      rows={3}
                      className="w-full px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="global-direction"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      {activeTake.globalDirectionsOverride !== undefined
                        ? `Role Global Voice Direction (${activeTake.roleLabel || "Role"} · ${activeTakeVoice})`
                        : `Global Audiobook Voice Direction (shared across narrator takes)`}
                    </label>
                    <textarea
                      id="global-direction"
                      value={
                        activeTake.globalDirectionsOverride ??
                        script.globalDirections
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (activeTake.globalDirectionsOverride !== undefined) {
                          updateTakeField(
                            activeTake.id,
                            "globalDirectionsOverride",
                            val
                          );
                        } else {
                          setScript((prev) => ({
                            ...prev,
                            globalDirections: val,
                          }));
                          setScriptEditsByProject((prev) => ({
                            ...prev,
                            [activeProjectId]: {
                              ...prev[activeProjectId],
                              globalDirections: val,
                            },
                          }));
                        }
                      }}
                      rows={9}
                      className="w-full px-3.5 py-2.5 text-sm leading-relaxed text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Recording Setup, Continuity Verification & Post-Production Mix Notes */}
        <section
          ref={notesSectionRef}
          className="border-t border-zinc-200 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2">
            <h2 className="font-serif text-lg font-medium text-zinc-900">
              Recording Setup
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              {script.setupInstructions}
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2">
            <h2 className="font-serif text-lg font-medium text-zinc-900">
              Post-Production &amp; Mix Cues
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              {script.editingNotes}
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2">
            <h2 className="font-serif text-lg font-medium text-zinc-900">
              Script Continuity Check
            </h2>
            {script.id === "mesto-u-okna" ? (
              <div className="text-xs leading-relaxed text-zinc-600 space-y-1.5">
                <p>
                  Стык 13 → 14:{" "}
                  <strong
                    className={
                      continuityCheck.mestoBridge13To14Ok
                        ? "text-emerald-700"
                        : "text-red-700"
                    }
                  >
                    {continuityCheck.mestoBridge13To14Ok
                      ? "подтверждён"
                      : "обнаружено расхождение"}
                  </strong>{" "}
                  («…выйдет моя сестра, — ответила Лида» → «В тот же день, ровно в
                  одиннадцать, приехал Давид»).
                </p>
                <p>
                  Финал Take 15:{" "}
                  <strong
                    className={
                      continuityCheck.mestoEnding15Ok
                        ? "text-emerald-700"
                        : "text-red-700"
                    }
                  >
                    {continuityCheck.mestoEnding15Ok
                      ? "подтверждён"
                      : "обнаружено расхождение"}
                  </strong>{" "}
                  («…пока на лестнице не послышались шаги мастера»).
                </p>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-zinc-600">
                Проверено фрагментов: {continuityCheck.totalTakes}. Границы
                первого и последнего предложений привязаны к каждому дублю.
              </p>
            )}
          </div>
        </section>
      </main>

      <ImportScriptModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={(imported) => {
          setScript(imported);
          if (imported.takes.length > 0) {
            setActiveTakeId(imported.takes[0].id);
          }
        }}
        onResetDefault={() => {
          handleSelectBuiltInProject(CAPTAIN_DUCK_SUBSCRIBE_SCRIPT);
        }}
      />
    </div>
  );
}
