import { TakeItem, TakeVerification } from "../types/voiceover";

export function extractBoundaryWords(
  text: string,
  count = 5
): { firstWords: string; lastWords: string } {
  const words = text
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  if (words.length === 0) {
    return { firstWords: "", lastWords: "" };
  }

  const firstWords = words.slice(0, count).join(" ");
  const lastWords = words.slice(Math.max(0, words.length - count)).join(" ");
  return { firstWords, lastWords };
}

export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function computeExpectedDurationBounds(
  expectedText: string,
  wordsPerMinute = 138
): { estimatedSeconds: number; minSeconds: number; maxSeconds: number } {
  const wordCount = normalizeWords(expectedText).length;
  const estimatedSeconds = Math.max(1, Math.round((wordCount / wordsPerMinute) * 60));

  if (wordCount <= 12) {
    return {
      estimatedSeconds,
      minSeconds: 0.7,
      maxSeconds: Math.max(12, estimatedSeconds * 3.2),
    };
  }

  return {
    estimatedSeconds,
    minSeconds: Math.max(2.5, Math.round(estimatedSeconds * 0.45)),
    maxSeconds: Math.max(18, Math.round(estimatedSeconds * 2.15)),
  };
}

function matchBoundaryRatio(expectedSlice: string[], recognizedSlice: string[]): boolean {
  if (expectedSlice.length === 0) return true;
  if (recognizedSlice.length === 0) return false;

  const recSet = new Set(recognizedSlice);
  let matched = 0;
  for (const token of expectedSlice) {
    if (recSet.has(token)) {
      matched++;
    }
  }
  const threshold = expectedSlice.length <= 2 ? expectedSlice.length : Math.ceil(expectedSlice.length * 0.6);
  return matched >= threshold;
}

function computeSequentialCoverage(expected: string[], recognized: string[]): number {
  if (expected.length === 0) return 1;
  if (recognized.length === 0) return 0;

  let recIdx = 0;
  let matchedInOrder = 0;
  for (const token of expected) {
    let found = -1;
    const lookaheadLimit = Math.min(recognized.length, recIdx + 18);
    for (let j = recIdx; j < lookaheadLimit; j++) {
      if (recognized[j] === token) {
        found = j;
        break;
      }
    }
    if (found !== -1) {
      matchedInOrder++;
      recIdx = found + 1;
    }
  }

  return matchedInOrder / expected.length;
}

export function evaluateTakeVerification(params: {
  expectedText: string;
  durationSeconds: number;
  validWav: boolean;
  hasSpeechEnergy: boolean;
  wordsPerMinute?: number;
  recognizedText?: string;
}): TakeVerification {
  const { expectedText, durationSeconds, validWav, hasSpeechEnergy, wordsPerMinute = 138, recognizedText } = params;
  const bounds = computeExpectedDurationBounds(expectedText, wordsPerMinute);
  const durationOk =
    durationSeconds >= bounds.minSeconds && durationSeconds <= bounds.maxSeconds;

  const issues: string[] = [];
  if (!validWav) {
    issues.push("Отсутствует корректный WAV-файл или повреждён заголовок.");
  }
  if (validWav && !hasSpeechEnergy) {
    issues.push("В аудиозаписи не обнаружен речевой сигнал (тишина).");
  }
  if (!durationOk) {
    issues.push(
      `Длительность (${durationSeconds.toFixed(1)}с) выходит за ожидаемый диапазон ${bounds.minSeconds}–${bounds.maxSeconds}с.`
    );
  }

  let transcriptChecked = false;
  let startMatched: boolean | undefined;
  let endMatched: boolean | undefined;
  let wordCoverage: number | undefined;
  let recognizedStart: string | undefined;
  let recognizedEnd: string | undefined;

  if (typeof recognizedText === "string" && recognizedText.trim().length > 0) {
    transcriptChecked = true;
    const expWords = normalizeWords(expectedText);
    const recWords = normalizeWords(recognizedText);

    const recBoundaries = extractBoundaryWords(recognizedText, 6);
    recognizedStart = recBoundaries.firstWords;
    recognizedEnd = recBoundaries.lastWords;

    const headCount = Math.min(5, expWords.length);
    const tailCount = Math.min(5, expWords.length);

    startMatched = matchBoundaryRatio(
      expWords.slice(0, headCount),
      recWords.slice(0, Math.min(recWords.length, 14))
    );
    endMatched = matchBoundaryRatio(
      expWords.slice(Math.max(0, expWords.length - tailCount)),
      recWords.slice(Math.max(0, recWords.length - 14))
    );
    wordCoverage = computeSequentialCoverage(expWords, recWords);

    if (!startMatched) {
      issues.push("Начало аудио не совпадает с исходным текстом (возможен срез или лишнее вступление).");
    }
    if (!endMatched) {
      issues.push("Концовка аудио не совпадает с финальной фразой (возможен обрыв фрагмента).");
    }
    if (wordCoverage < 0.68) {
      issues.push(
        `Неполное совпадение текста (${Math.round(wordCoverage * 100)}% слов по порядку).`
      );
    }
  }

  return {
    validWav,
    hasSpeechEnergy,
    durationSeconds,
    expectedMinSeconds: bounds.minSeconds,
    expectedMaxSeconds: bounds.maxSeconds,
    durationOk,
    transcriptChecked,
    recognizedText: recognizedText?.trim() || undefined,
    recognizedStart,
    recognizedEnd,
    startMatched,
    endMatched,
    wordCoverage,
    issues,
    checkedAt: Date.now(),
  };
}

export interface ContinuityCheckResult {
  totalTakes: number;
  boundaries: Array<{
    takeId: string;
    number: number;
    label: string;
    firstWords: string;
    lastWords: string;
  }>;
  mestoBridge13To14Ok?: boolean;
  mestoEnding15Ok?: boolean;
}

export function checkScriptContinuity(
  scriptId: string | undefined,
  takes: TakeItem[]
): ContinuityCheckResult {
  const boundaries = takes.map((t) => {
    const { firstWords, lastWords } = extractBoundaryWords(t.transcript, 7);
    return {
      takeId: t.id,
      number: t.number,
      label: t.label,
      firstWords,
      lastWords,
    };
  });

  if (scriptId === "mesto-u-okna") {
    const take13 = takes.find((t) => t.number === 13);
    const take14 = takes.find((t) => t.number === 14);
    const take15 = takes.find((t) => t.number === 15);

    const norm = (s: string) => normalizeWords(s).join(" ");
    const t13EndsOk = Boolean(
      take13 && norm(take13.transcript).endsWith(norm("Подождите, сейчас выйдет моя сестра, — ответила Лида"))
    );
    const t14StartsOk = Boolean(
      take14 && norm(take14.transcript).startsWith(norm("В тот же день, ровно в одиннадцать, приехал Давид"))
    );
    const t15EndsOk = Boolean(
      take15 &&
        norm(take15.transcript).endsWith(
          norm("Они ещё немного посидели, пока на лестнице не послышались шаги мастера")
        )
    );

    return {
      totalTakes: takes.length,
      boundaries,
      mestoBridge13To14Ok: t13EndsOk && t14StartsOk,
      mestoEnding15Ok: t15EndsOk,
    };
  }

  return {
    totalTakes: takes.length,
    boundaries,
  };
}
