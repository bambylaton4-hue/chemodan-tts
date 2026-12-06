import { QuotaKind } from "../types/voiceover";

export interface ClassifiedApiError {
  status: number;
  code:
    | "QUOTA_DAILY_EXHAUSTED"
    | "RATE_LIMIT_TRANSIENT"
    | "AUTH_ERROR"
    | "MODEL_NOT_FOUND"
    | "SERVER_ERROR";
  quotaKind?: QuotaKind;
  message: string;
  retryAfterSeconds?: number;
  retryAt?: string;
  isTransient: boolean;
  isDailyQuotaExhausted: boolean;
}

export function sanitizeSensitiveText(input: string): string {
  return input
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, "[REDACTED_API_KEY]")
    .replace(/(key=)[^&\s"']+/gi, "$1[REDACTED]")
    .replace(/(Bearer\s+)[A-Za-z0-9._-]+/gi, "$1[REDACTED]")
    .replace(/(x-goog-api-key["']?\s*[:=]\s*["']?)[^"'\s,}]+/gi, "$1[REDACTED]");
}

export function extractReadableErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  const cleaned = sanitizeSensitiveText(raw);
  try {
    const parsed = JSON.parse(cleaned);
    if (parsed?.error?.message) {
      return sanitizeSensitiveText(String(parsed.error.message));
    }
  } catch {
    // Not raw JSON
  }
  return cleaned;
}

export function parseRetryAfterSeconds(text: string): number | undefined {
  // Format 1: "Please retry in 21h3m44.20290874s" or "1h 2m 3s" or "4m12s"
  const hmsMatch = text.match(
    /retry\s+in\s+(?:(\d+)\s*h\s*)?(?:(\d+)\s*m\s*)?([\d.]+)\s*s/i
  );
  if (hmsMatch) {
    const hours = hmsMatch[1] ? Number(hmsMatch[1]) : 0;
    const mins = hmsMatch[2] ? Number(hmsMatch[2]) : 0;
    const secs = hmsMatch[3] ? Number(hmsMatch[3]) : 0;
    const total = Math.ceil(hours * 3600 + mins * 60 + secs);
    if (Number.isFinite(total) && total > 0) return total;
  }

  // Format 2: "retryDelay": "75824s" or "12.5s"
  const delayMatch = text.match(/"retryDelay"\s*:\s*"([\d.]+)s"/i);
  if (delayMatch) {
    const total = Math.ceil(Number(delayMatch[1]));
    if (Number.isFinite(total) && total > 0) return total;
  }

  // Format 3: "retry in 5 minutes"
  const minOnlyMatch = text.match(/retry\s+in\s+(\d+)\s*m(?:in(?:utes?)?)?\b/i);
  if (minOnlyMatch) {
    const total = Number(minOnlyMatch[1]) * 60;
    if (Number.isFinite(total) && total > 0) return total;
  }

  return undefined;
}

export function classifyGeminiError(
  err: unknown,
  nowMs = Date.now()
): ClassifiedApiError {
  const rawString = sanitizeSensitiveText(
    err instanceof Error ? err.message : String(err)
  );
  const message = extractReadableErrorMessage(err);
  const rawStatus = (err as { status?: unknown })?.status;

  const retryAfterSeconds =
    parseRetryAfterSeconds(rawString) ?? parseRetryAfterSeconds(message);
  const retryAt =
    retryAfterSeconds && retryAfterSeconds > 0
      ? new Date(nowMs + retryAfterSeconds * 1000).toISOString()
      : undefined;

  const isDailyQuotaExhausted =
    /per[_\s-]?day|FreeTier|free_tier|limit:\s*0|GenerateRequestsPerDay/i.test(
      rawString
    ) ||
    (retryAfterSeconds !== undefined && retryAfterSeconds >= 300);

  const is429Like =
    rawStatus === 429 ||
    /\b429\b|RESOURCE_EXHAUSTED|quota|rate.?limit/i.test(rawString);

  if (isDailyQuotaExhausted || (is429Like && /exceeded/i.test(rawString) && isDailyQuotaExhausted)) {
    return {
      status: 429,
      code: "QUOTA_DAILY_EXHAUSTED",
      quotaKind: "daily",
      message,
      retryAfterSeconds,
      retryAt,
      isTransient: false,
      isDailyQuotaExhausted: true,
    };
  }

  const isAuth =
    rawStatus === 401 ||
    rawStatus === 403 ||
    /PERMISSION_DENIED|API_KEY_INVALID|403/.test(rawString);
  if (isAuth) {
    return {
      status: rawStatus === 401 ? 401 : 403,
      code: "AUTH_ERROR",
      message,
      isTransient: false,
      isDailyQuotaExhausted: false,
    };
  }

  const isNotFound = rawStatus === 404 || /NOT_FOUND|404/.test(rawString);
  if (isNotFound) {
    return {
      status: 404,
      code: "MODEL_NOT_FOUND",
      message,
      isTransient: false,
      isDailyQuotaExhausted: false,
    };
  }

  const isTransient =
    !isDailyQuotaExhausted &&
    (is429Like ||
      rawStatus === 503 ||
      rawStatus === 502 ||
      rawStatus === 504 ||
      /UNAVAILABLE|503|502|fetch failed|ECONNRESET|ETIMEDOUT/i.test(rawString));

  if (isTransient) {
    return {
      status: typeof rawStatus === "number" && rawStatus >= 400 ? rawStatus : 429,
      code: "RATE_LIMIT_TRANSIENT",
      quotaKind: "transient",
      message,
      retryAfterSeconds,
      retryAt,
      isTransient: true,
      isDailyQuotaExhausted: false,
    };
  }

  return {
    status:
      typeof rawStatus === "number" && rawStatus >= 400 && rawStatus < 600
        ? rawStatus
        : 500,
    code: "SERVER_ERROR",
    message,
    isTransient: false,
    isDailyQuotaExhausted: false,
  };
}
