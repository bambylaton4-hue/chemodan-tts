import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRightLeft,
  Clock,
  Download,
  Loader2,
  Play,
  Pause,
  RefreshCw,
  Volume2,
} from "lucide-react";
import {
  ModelCapabilityInfo,
  ProbeAudioState,
  QuotaPauseState,
  TtsModelId,
  TtsVoiceName,
} from "../types/voiceover";
import { formatDuration } from "../utils/wavTools";
import { triggerServerAttachmentDownload } from "../utils/downloadHelpers";

interface QuotaProbeBannerProps {
  activeModel: TtsModelId;
  activeVoice: TtsVoiceName | (string & {});
  nextPendingLabel?: string;
  quotaPauses: Partial<Record<TtsModelId, QuotaPauseState>>;
  missingCount: number;
  readyCount: number;
  totalCount: number;
  capabilities: ModelCapabilityInfo[] | null;
  serverConfigured: boolean | null;
  checkingCapabilities: boolean;
  probeState: ProbeAudioState | null;
  isProbing: boolean;
  probeError: string | null;
  onCheckCapabilities: () => void;
  onRunProbe: (targetModel: TtsModelId) => void;
  onSwitchModel: (targetModel: TtsModelId) => void;
  onSwitchAndGenerateSingleNext?: (targetModel: TtsModelId) => void;
  onResumeQueue: () => void;
}

function formatCountdown(msRemaining: number): string {
  if (msRemaining <= 0) return "00:00:00";
  const totalSec = Math.floor(msRemaining / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(
    2,
    "0"
  )}:${String(secs).padStart(2, "0")}`;
}

export const QuotaProbeBanner: React.FC<QuotaProbeBannerProps> = ({
  activeModel,
  activeVoice,
  nextPendingLabel,
  quotaPauses,
  missingCount,
  readyCount,
  totalCount,
  capabilities,
  serverConfigured,
  checkingCapabilities,
  probeState,
  isProbing,
  probeError,
  onCheckCapabilities,
  onRunProbe,
  onSwitchModel,
  onSwitchAndGenerateSingleNext,
  onResumeQueue,
}) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [isPlayingProbe, setIsPlayingProbe] = useState(false);
  const [probeUrl, setProbeUrl] = useState<string | null>(null);
  const probeAudioRef = useRef<HTMLAudioElement | null>(null);
  const probeUrlRef = useRef<string | null>(null);

  const activePause = quotaPauses[activeModel];
  const candidateOrder: TtsModelId[] = [
    "gemini-3.8-flash-tts",
    "gemini-3.1-flash-tts-preview",
    "gemini-3.8-flash-lite-tts",
  ];
  const isModelBlocked = (m: TtsModelId) => {
    const pause = quotaPauses[m];
    if (!pause) return false;
    return !pause.retryAt || Date.parse(pause.retryAt) > nowMs;
  };
  const alternateModel: TtsModelId =
    candidateOrder.find(
      (m) =>
        m !== activeModel &&
        !isModelBlocked(m) &&
        capabilities?.find((c) => c.id === m)?.listedInProject !== false
    ) ??
    candidateOrder.find((m) => m !== activeModel) ??
    "gemini-3.1-flash-tts-preview";

  useEffect(() => {
    const hasActiveCountdown = Boolean(
      activePause?.retryAt ||
        Object.values(quotaPauses).some((p) => Boolean(p?.retryAt))
    );
    if (!hasActiveCountdown) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activePause?.retryAt, quotaPauses]);

  useEffect(() => {
    setIsPlayingProbe(false);
    if (probeUrlRef.current) {
      URL.revokeObjectURL(probeUrlRef.current);
      probeUrlRef.current = null;
    }
    if (!probeState) {
      setProbeUrl(null);
      return;
    }
    const blob = new Blob([probeState.wavBytes], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    probeUrlRef.current = url;
    setProbeUrl(url);
    if (probeAudioRef.current) {
      probeAudioRef.current.src = url;
      probeAudioRef.current.load();
    }
    return () => {
      if (probeUrlRef.current) {
        URL.revokeObjectURL(probeUrlRef.current);
        probeUrlRef.current = null;
      }
    };
  }, [probeState]);

  if (!activePause && !probeState && !probeError) {
    return null;
  }

  const retryAtMs = activePause?.retryAt
    ? Date.parse(activePause.retryAt)
    : undefined;
  const remainingMs =
    retryAtMs && Number.isFinite(retryAtMs) ? retryAtMs - nowMs : undefined;
  const cooldownExpired = remainingMs !== undefined && remainingMs <= 0;

  const altCapability = capabilities?.find((c) => c.id === alternateModel);
  const alternateBlocked = isModelBlocked(alternateModel);
  const allCandidatesBlocked = candidateOrder.every(
    (m) =>
      isModelBlocked(m) ||
      capabilities?.find((c) => c.id === m)?.listedInProject === false
  );

  const toggleProbePlay = async () => {
    const el = probeAudioRef.current;
    if (!el || !probeState) return;
    if (isPlayingProbe) {
      el.pause();
      setIsPlayingProbe(false);
    } else {
      try {
        await el.play();
        setIsPlayingProbe(true);
      } catch {
        setIsPlayingProbe(false);
      }
    }
  };

  return (
    <section
      aria-label="Quota status and alternate model check"
      className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4"
    >
      <audio
        ref={probeAudioRef}
        onEnded={() => setIsPlayingProbe(false)}
      />

      {activePause && (
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
              {activePause.quotaKind === "daily" ? (
                <Clock className="w-4 h-4 text-amber-700 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
              )}
              <span>
                {activePause.quotaKind === "daily"
                  ? `Очередь приостановлена: суточная квота модели ${activePause.model} исчерпана`
                  : `Временное ограничение запросов для ${activePause.model}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 tabular-nums">
              <span>
                Сохранено {readyCount} из {totalCount} фрагментов
              </span>
              <span aria-hidden="true">·</span>
              <span>Осталось: {missingCount}</span>
              {nextPendingLabel && missingCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Следующий блок:{" "}
                    <strong className="text-zinc-900">{nextPendingLabel}</strong>
                  </span>
                </>
              )}
              {retryAtMs && Number.isFinite(retryAtMs) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Повтор по API:{" "}
                    <strong className="text-zinc-900">
                      {new Date(retryAtMs).toLocaleString("ru-RU", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </strong>
                    {!cooldownExpired && remainingMs !== undefined
                      ? ` (через ${formatCountdown(remainingMs)})`
                      : " (время истекло — можно возобновить)"}
                  </span>
                </>
              )}
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed max-w-3xl">
              {activePause.message}
            </p>
            <p className="text-xs text-zinc-500">
              Платный режим не включается автоматически — переход на проект с биллингом выполняется только с вашего подтверждения.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onCheckCapabilities}
              disabled={checkingCapabilities}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {checkingCapabilities ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              Проверить модели проекта
            </button>

            {!alternateBlocked && (
              <button
                type="button"
                onClick={() => onRunProbe(alternateModel)}
                disabled={isProbing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-900 bg-zinc-100 rounded-lg hover:bg-zinc-200 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isProbing ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                Проба {activeVoice} на {alternateModel}
              </button>
            )}

            {!alternateBlocked &&
              nextPendingLabel &&
              onSwitchAndGenerateSingleNext && (
                <button
                  type="button"
                  onClick={() => onSwitchAndGenerateSingleNext(alternateModel)}
                  disabled={isProbing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#172d4a] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  Сгенерировать {nextPendingLabel.split(" · ")[0]} на{" "}
                  {alternateModel}
                </button>
              )}

            {cooldownExpired && (
              <button
                type="button"
                onClick={onResumeQueue}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Возобновить генерацию ({missingCount})
              </button>
            )}
          </div>
        </div>
      )}

      {capabilities && (
        <div className="border-t border-zinc-100 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600">
          <div className="space-y-0.5">
            <span>
              Серверный ключ:{" "}
              <strong className="text-zinc-900">
                {serverConfigured
                  ? "подключён на сервере (Settings > Secrets)"
                  : "не найден в Settings > Secrets"}
              </strong>
            </span>
            {altCapability && (
              <p className="text-zinc-500">
                Альтернативная модель <code>{altCapability.id}</code>:{" "}
                {altCapability.supportsKore
                  ? `поддерживает голос ${activeVoice} и режиссёрские инструкции`
                  : `не поддерживает ${activeVoice}`}
                {altCapability.listedInProject === true
                  ? " · доступна в списке моделей проекта"
                  : altCapability.listedInProject === false
                  ? " · не найдена в списке моделей проекта"
                  : ""}
                .
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] text-zinc-500">
              {capabilities.map((cap) => {
                const blocked = isModelBlocked(cap.id);
                return (
                  <span key={cap.id}>
                    <code>{cap.id}</code>:{" "}
                    {blocked
                      ? "дневная квота исчерпана"
                      : cap.listedInProject === true
                      ? "доступна"
                      : cap.listedInProject === false
                      ? "не найдена в проекте"
                      : "не проверена"}
                  </span>
                );
              })}
            </div>
          </div>

          {allCandidatesBlocked && (
            <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              Все доступные TTS-модели исчерпали суточную квоту. Платный режим не включается — дождитесь времени сброса квоты из ответа API либо подключите проект с биллингом в{" "}
              <strong>Settings &gt; Secrets</strong> (переменная{" "}
              <code>GEMINI_API_KEY</code>) после вашего подтверждения.
            </div>
          )}
        </div>
      )}

      {probeError && (
        <div className="border-t border-zinc-100 pt-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 space-y-1">
          <p className="font-medium">
            Не удалось создать пробу на {alternateModel}:
          </p>
          <p>{probeError}</p>
          <p className="text-red-700">
            Чтобы продолжить сейчас без ожидания сброса квоты, подключите
            оплачиваемый проект/API-ключ в <strong>Settings &gt; Secrets</strong>{" "}
            на серверной стороне.
          </p>
        </div>
      )}

      {probeState && (
        <div className="border-t border-zinc-100 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={toggleProbePlay}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 shrink-0 cursor-pointer"
              aria-label={isPlayingProbe ? "Пауза пробы" : "Прослушать пробу"}
            >
              {isPlayingProbe ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-900">
                Короткая проба {probeState.voiceName} · {probeState.model} ·{" "}
                <span className="font-mono tabular-nums">
                  {formatDuration(probeState.durationSeconds)}
                </span>
              </p>
              <p className="text-xs text-zinc-500 truncate">
                «{probeState.sampleText}»
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {probeUrl && (
              <a
                href={probeUrl}
                download={`Probe_${probeState.voiceName}_${probeState.model}.wav`}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-900 bg-zinc-100 rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Скачать пробу WAV
              </a>
            )}
            <button
              type="button"
              onClick={() =>
                triggerServerAttachmentDownload(
                  probeState.wavBytes,
                  `Probe_${probeState.voiceName}_${probeState.model}.wav`,
                  "audio/wav"
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-zinc-600 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Via Server
            </button>

            {activeModel !== probeState.model && (
              <button
                type="button"
                onClick={() => onSwitchModel(probeState.model)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                Переключиться на {probeState.model}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
