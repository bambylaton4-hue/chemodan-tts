export type TtsVoiceName = "Achird" | "Algenib" | "Kore" | "Zephyr" | "Puck" | "Charon" | "Fenrir";

export type TtsModelId =
  | "gemini-3.8-flash-tts"
  | "gemini-3.1-flash-tts-preview"
  | "gemini-3.8-flash-lite-tts"
  | (string & {});

export type TakeStatus =
  | "pending"
  | "generating"
  | "ready"
  | "incomplete"
  | "paused_quota"
  | "error";

export type QuotaKind = "daily" | "transient";

export interface VoiceOption {
  id: TtsVoiceName;
  label: string;
  roleFit: string;
  gender: "Female" | "Male";
}

export interface ModelOption {
  id: TtsModelId;
  label: string;
  summary: string;
}

export interface DialogueTurn {
  line: number;
  speaker: string;
  roleKind: "primary" | "secondary";
  timecode?: string;
  text: string;
  translationRu?: string;
  direction?: string;
}

export interface TakeItem {
  id: string;
  number: number;
  label: string;
  scene: string;
  roleLabel?: string;
  roleKind?: "primary" | "secondary";
  multiSpeaker?: boolean;
  dialogueTurns?: DialogueTurn[];
  exportStem?: string;
  globalDirectionsOverride?: string;
  takeDirection: string;
  transcript: string;
}

export interface ProjectScript {
  id?: string;
  title: string;
  subtitle: string;
  language: string;
  wordsPerMinute?: number;
  fileSlug?: string;
  defaultVoice?: TtsVoiceName;
  temperature?: number;
  secondaryVoiceDefault?: TtsVoiceName;
  primaryRoleLabel?: string;
  secondaryRoleLabel?: string;
  primarySpeakerName?: string;
  secondarySpeakerName?: string;
  multiSpeakerMode?: boolean;
  setupInstructions: string;
  editingNotes: string;
  globalDirections: string;
  takes: TakeItem[];
}

export interface TakeVerification {
  validWav: boolean;
  hasSpeechEnergy: boolean;
  durationSeconds: number;
  expectedMinSeconds: number;
  expectedMaxSeconds: number;
  durationOk: boolean;
  transcriptChecked: boolean;
  recognizedText?: string;
  recognizedStart?: string;
  recognizedEnd?: string;
  startMatched?: boolean;
  endMatched?: boolean;
  wordCoverage?: number;
  issues: string[];
  checkedAt: number;
}

export interface GeneratedAudioRecord {
  cacheKey: string;
  takeId: string;
  number?: number;
  sourceText?: string;
  firstWords?: string;
  lastWords?: string;
  voiceName: TtsVoiceName | (string & {});
  model: TtsModelId;
  status?: "ready" | "incomplete";
  wavBytes: ArrayBuffer;
  durationSeconds: number;
  peaks: number[];
  verification?: TakeVerification;
  generatedAt: number;
}

export interface TakeQueueMetadata {
  takeId: string;
  number: number;
  sourceText: string;
  firstWords: string;
  lastWords: string;
  model: TtsModelId;
  voiceName: TtsVoiceName | (string & {});
  status: TakeStatus;
  error?: string;
  verification?: TakeVerification;
  updatedAt: number;
}

export interface QuotaPauseState {
  model: TtsModelId;
  quotaKind: QuotaKind;
  message: string;
  retryAfterSeconds?: number;
  retryAt?: string;
  pausedAt: number;
}

export interface ModelCapabilityInfo {
  id: TtsModelId;
  label: string;
  listedInProject: boolean | null;
  supportsKore: boolean;
  note: string;
}

export interface ProbeAudioState {
  model: TtsModelId;
  voiceName: TtsVoiceName;
  sampleText: string;
  wavBytes: ArrayBuffer;
  durationSeconds: number;
  createdAt: number;
}
