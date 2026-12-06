import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { GeneratedAudioRecord } from "../types/voiceover";
import { formatDuration } from "../utils/wavTools";
import { triggerServerAttachmentDownload } from "../utils/downloadHelpers";

interface WaveformPlayerProps {
  takeLabel: string;
  takeNumber: number;
  filePrefix?: string;
  exportStem?: string;
  wordsPerMinute?: number;
  estimatedSeconds: number;
  audioRecord?: GeneratedAudioRecord;
  isGenerating: boolean;
  isVerifying?: boolean;
  onGenerate: () => void;
  onVerify?: () => void;
  onEnded?: () => void;
  autoPlayTrigger?: number;
}

export const WaveformPlayer: React.FC<WaveformPlayerProps> = ({
  takeLabel,
  takeNumber,
  filePrefix = "Voiceover",
  exportStem,
  wordsPerMinute = 150,
  estimatedSeconds,
  audioRecord,
  isGenerating,
  isVerifying = false,
  onGenerate,
  onVerify,
  onEnded,
  autoPlayTrigger,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    if (!audioRecord) {
      setDuration(0);
      setDownloadUrl(null);
      if (audioRef.current) {
        audioRef.current.removeAttribute("src");
        audioRef.current.load();
      }
      return;
    }

    const blob = new Blob([audioRecord.wavBytes], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    objectUrlRef.current = url;
    setDownloadUrl(url);
    setDuration(audioRecord.durationSeconds);

    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.load();
    }

    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [audioRecord]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    if (
      autoPlayTrigger &&
      autoPlayTrigger > 0 &&
      audioRef.current &&
      audioRecord
    ) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [autoPlayTrigger, audioRecord]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioRecord) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (fraction: number) => {
    const audio = audioRef.current;
    const targetDuration = duration || audioRecord?.durationSeconds || 0;
    if (!audio || targetDuration <= 0) return;
    const nextTime = Math.max(
      0,
      Math.min(targetDuration, fraction * targetDuration)
    );
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const downloadFilename = audioRecord
    ? exportStem
      ? `${exportStem}_${audioRecord.voiceName}.wav`
      : `${filePrefix}_Take_${String(takeNumber).padStart(2, "0")}_${audioRecord.voiceName}.wav`
    : "voiceover.wav";

  const handleServerDownloadFallback = () => {
    if (!audioRecord) return;
    triggerServerAttachmentDownload(
      audioRecord.wavBytes,
      downloadFilename,
      "audio/wav"
    );
  };

  const effectiveDuration = duration || audioRecord?.durationSeconds || 0;
  const progress =
    effectiveDuration > 0 ? Math.min(1, currentTime / effectiveDuration) : 0;
  const peaks = audioRecord?.peaks ?? [];
  const verification = audioRecord?.verification;
  const isIncomplete = audioRecord?.status === "incomplete";

  return (
    <div className="border border-zinc-200 bg-white rounded-xl p-5">
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          onEnded?.();
        }}
      />

      {isGenerating ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-[#1e3a5f] animate-spin shrink-0" />
            <div>
              <p className="text-sm font-medium text-zinc-900">
                Synthesizing {takeLabel} audio
              </p>
              <p className="text-xs text-zinc-500">
                Rendering 24 kHz mono WAV with direction metadata
              </p>
            </div>
          </div>
          <div className="h-9 w-full sm:w-56 bg-zinc-100 rounded-md animate-pulse" />
        </div>
      ) : !audioRecord ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div>
            <p className="text-sm font-medium text-zinc-900">
              No audio synthesized for {takeLabel} yet
            </p>
            <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
              Estimated narration duration ~{formatDuration(estimatedSeconds)} at{" "}
              {wordsPerMinute} WPM
            </p>
          </div>
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1e3a5f] text-white text-sm font-medium hover:bg-[#172d4a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Generate {takeLabel}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={
                  isPlaying ? `Pause ${takeLabel}` : `Play ${takeLabel}`
                }
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1e3a5f] text-white hover:bg-[#172d4a] transition-colors shrink-0 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span className="font-medium text-zinc-900">
                    {audioRecord.voiceName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{audioRecord.model}</span>
                  <span aria-hidden="true">·</span>
                  <span>24 kHz WAV</span>
                  {isIncomplete ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Incomplete / Needs check
                      </span>
                    </>
                  ) : verification ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {verification.transcriptChecked
                          ? `Verified (${Math.round((verification.wordCoverage ?? 1) * 100)}%)`
                          : "WAV + Duration OK"}
                      </span>
                    </>
                  ) : null}
                </div>
                <div className="font-mono text-sm text-zinc-900 tabular-nums mt-0.5">
                  {formatDuration(currentTime)}{" "}
                  <span className="text-zinc-400">
                    / {formatDuration(effectiveDuration)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center p-1 bg-zinc-100 rounded-lg"
                role="group"
                aria-label="Playback speed"
              >
                {[0.9, 1, 1.15].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      playbackRate === rate
                        ? "bg-white text-zinc-900 shadow-xs font-medium"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {rate === 1 ? "1.0x" : `${rate}x`}
                  </button>
                ))}
              </div>

              {onVerify && (
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={onVerify}
                  title="Verify WAV audio & start/end text match"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isVerifying ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  )}
                  Verify Audio
                </button>
              )}

              <button
                type="button"
                onClick={onGenerate}
                title="Regenerate this take"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Regenerate
              </button>

              {downloadUrl && (
                <a
                  href={downloadUrl}
                  download={downloadFilename}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-900 bg-zinc-100 rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download WAV
                </a>
              )}

              <button
                type="button"
                onClick={handleServerDownloadFallback}
                title="Скачать через сервер, если встроенный фрейм блокирует blob-загрузку"
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-zinc-600 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Via Server
              </button>
            </div>
          </div>

          <div
            className="relative h-14 flex items-center gap-[2px] cursor-pointer select-none px-1 rounded-lg bg-zinc-50 border border-zinc-100"
            role="slider"
            aria-label="Audio scrub timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(effectiveDuration)}
            aria-valuenow={Math.round(currentTime)}
            tabIndex={0}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const fraction = (e.clientX - rect.left) / rect.width;
              handleSeek(fraction);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                handleSeek(
                  Math.min(1, (currentTime + 5) / (effectiveDuration || 1))
                );
              } else if (e.key === "ArrowLeft") {
                handleSeek(
                  Math.max(0, (currentTime - 5) / (effectiveDuration || 1))
                );
              }
            }}
          >
            {peaks.map((peak, index) => {
              const barPos = (index + 0.5) / peaks.length;
              const isPlayed = barPos <= progress;
              const heightPct = Math.max(14, Math.round(peak * 86));
              return (
                <div
                  key={index}
                  className={`flex-1 rounded-xs transition-colors ${
                    isPlayed
                      ? isIncomplete
                        ? "bg-amber-600"
                        : "bg-[#1e3a5f]"
                      : "bg-zinc-300"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              );
            })}
          </div>

          {verification && verification.issues.length > 0 && (
            <div className="px-3.5 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 space-y-1">
              <p className="font-medium">
                Фрагмент помечен как незавершённый — проверьте на слух или перегенерируйте:
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-amber-800">
                {verification.issues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
              {verification.recognizedStart && (
                <p className="text-amber-800 pt-1">
                  Распознано начало: «{verification.recognizedStart}» · концовка: «
                  {verification.recognizedEnd}»
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
