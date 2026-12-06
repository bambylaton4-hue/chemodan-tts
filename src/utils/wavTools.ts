export interface WavInfo {
  sampleRate: number;
  numChannels: number;
  bitsPerSample: number;
  dataOffset: number;
  dataSize: number;
  durationSeconds: number;
}

export interface WavAudioAnalysis {
  validWav: boolean;
  info: WavInfo | null;
  hasSpeechEnergy: boolean;
  peakAmplitude: number;
  rmsAmplitude: number;
  error?: string;
}

export function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export function parseWavInfo(buffer: ArrayBuffer): WavInfo {
  const view = new DataView(buffer);
  if (buffer.byteLength < 44) {
    throw new Error("Invalid WAV buffer: file is too small.");
  }

  const riff = String.fromCharCode(
    view.getUint8(0),
    view.getUint8(1),
    view.getUint8(2),
    view.getUint8(3)
  );
  const wave = String.fromCharCode(
    view.getUint8(8),
    view.getUint8(9),
    view.getUint8(10),
    view.getUint8(11)
  );
  if (riff !== "RIFF" || wave !== "WAVE") {
    throw new Error("Invalid WAV header: missing RIFF/WAVE signature.");
  }

  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;
  let dataOffset = 44;
  let dataSize = Math.max(0, buffer.byteLength - 44);
  let foundDataChunk = false;

  let offset = 12; // Skip RIFF (4) + size (4) + WAVE (4)
  while (offset + 8 <= buffer.byteLength) {
    const chunkId = String.fromCharCode(
      view.getUint8(offset),
      view.getUint8(offset + 1),
      view.getUint8(offset + 2),
      view.getUint8(offset + 3)
    );
    const chunkSize = view.getUint32(offset + 4, true);

    if (chunkId === "fmt ") {
      if (offset + 8 + 16 <= buffer.byteLength) {
        numChannels = view.getUint16(offset + 10, true);
        sampleRate = view.getUint32(offset + 12, true);
        bitsPerSample = view.getUint16(offset + 22, true);
      }
    } else if (chunkId === "data") {
      dataOffset = offset + 8;
      dataSize = Math.min(chunkSize, buffer.byteLength - dataOffset);
      foundDataChunk = true;
      break;
    }

    offset += 8 + chunkSize + (chunkSize % 2);
  }

  if (!foundDataChunk || dataSize <= 0) {
    throw new Error("Invalid WAV buffer: audio data chunk is empty.");
  }

  const bytesPerSample = Math.max(1, bitsPerSample / 8);
  const byteRate = sampleRate * numChannels * bytesPerSample;
  const durationSeconds = byteRate > 0 ? dataSize / byteRate : 0;

  return {
    sampleRate,
    numChannels,
    bitsPerSample,
    dataOffset,
    dataSize,
    durationSeconds,
  };
}

export function analyzeWavAudio(buffer: ArrayBuffer): WavAudioAnalysis {
  try {
    const info = parseWavInfo(buffer);
    const view = new DataView(buffer);
    const totalSamples = Math.floor(info.dataSize / 2);
    if (totalSamples <= 0 || info.durationSeconds <= 0.1) {
      return {
        validWav: false,
        info,
        hasSpeechEnergy: false,
        peakAmplitude: 0,
        rmsAmplitude: 0,
        error: "Аудиоданные пусты или короче 0.1 сек.",
      };
    }

    const stride = Math.max(1, Math.floor(totalSamples / 4000));
    let peak = 0;
    let sumSq = 0;
    let counted = 0;

    for (let s = 0; s < totalSamples; s += stride) {
      const bytePos = info.dataOffset + s * 2;
      if (bytePos + 2 <= buffer.byteLength) {
        const amp = view.getInt16(bytePos, true) / 32768;
        const absAmp = Math.abs(amp);
        if (absAmp > peak) peak = absAmp;
        sumSq += amp * amp;
        counted++;
      }
    }

    const rms = counted > 0 ? Math.sqrt(sumSq / counted) : 0;
    const hasSpeechEnergy = peak > 0.01 && rms > 0.0015;

    return {
      validWav: true,
      info,
      hasSpeechEnergy,
      peakAmplitude: peak,
      rmsAmplitude: rms,
      error: hasSpeechEnergy ? undefined : "В WAV-файле не обнаружен речевой сигнал (тишина).",
    };
  } catch (err: unknown) {
    return {
      validWav: false,
      info: null,
      hasSpeechEnergy: false,
      peakAmplitude: 0,
      rmsAmplitude: 0,
      error: err instanceof Error ? err.message : "Повреждённый WAV-файл.",
    };
  }
}

export function extractWaveformPeaks(
  buffer: ArrayBuffer,
  bucketCount = 88
): number[] {
  const info = parseWavInfo(buffer);
  const view = new DataView(buffer);
  const totalSamples = Math.floor(info.dataSize / 2);

  if (totalSamples <= 0) {
    return new Array(bucketCount).fill(0.08);
  }

  const samplesPerBucket = Math.max(1, Math.floor(totalSamples / bucketCount));
  const peaks: number[] = [];

  for (let b = 0; b < bucketCount; b++) {
    const startSample = b * samplesPerBucket;
    const endSample = Math.min(totalSamples, startSample + samplesPerBucket);
    const step = Math.max(1, Math.floor((endSample - startSample) / 32));
    let maxVal = 0;

    for (let s = startSample; s < endSample; s += step) {
      const bytePos = info.dataOffset + s * 2;
      if (bytePos + 2 <= buffer.byteLength) {
        const sample = Math.abs(view.getInt16(bytePos, true)) / 32768;
        if (sample > maxVal) maxVal = sample;
      }
    }

    peaks.push(Math.max(0.06, Math.min(1, maxVal)));
  }

  return peaks;
}

export function concatenateWavBuffers(
  buffers: ArrayBuffer[],
  gapSeconds = 0.85
): ArrayBuffer {
  if (buffers.length === 0) {
    throw new Error("No generated takes available to merge.");
  }

  const firstInfo = parseWavInfo(buffers[0]);
  const sampleRate = firstInfo.sampleRate;
  const numChannels = firstInfo.numChannels;
  const bitsPerSample = firstInfo.bitsPerSample;
  const blockAlign = numChannels * (bitsPerSample / 8);
  const byteRate = sampleRate * blockAlign;

  const gapFrameCount = Math.max(0, Math.round(gapSeconds * sampleRate));
  const gapByteLength = gapFrameCount * blockAlign;

  const pcmSegments: Uint8Array[] = [];
  let totalDataSize = 0;

  buffers.forEach((buf, index) => {
    const info = parseWavInfo(buf);
    const slice = new Uint8Array(buf, info.dataOffset, info.dataSize);
    pcmSegments.push(slice);
    totalDataSize += slice.byteLength;

    if (index < buffers.length - 1 && gapByteLength > 0) {
      pcmSegments.push(new Uint8Array(gapByteLength));
      totalDataSize += gapByteLength;
    }
  });

  const outBuffer = new ArrayBuffer(44 + totalDataSize);
  const view = new DataView(outBuffer);

  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + totalDataSize, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, "data");
  view.setUint32(40, totalDataSize, true);

  const outBytes = new Uint8Array(outBuffer);
  let writeOffset = 44;
  for (const segment of pcmSegments) {
    outBytes.set(segment, writeOffset);
    writeOffset += segment.byteLength;
  }

  return outBuffer;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const rounded = Math.round(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function estimateReadSeconds(text: string, wpm = 150): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((words / wpm) * 60);
}
