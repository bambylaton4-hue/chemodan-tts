import {
  DialogueTurn,
  GeneratedAudioRecord,
  QuotaPauseState,
  TakeQueueMetadata,
  TtsModelId,
  TtsVoiceName,
} from "../types/voiceover";

const DB_NAME = "suitcase_voiceover_studio_v1";
const STORE_NAME = "takes_audio";
const QUEUE_STORAGE_KEY = "suitcase_voiceover_queue_state_v1";

export interface PersistedStudioState {
  catalogVersion?: number;
  activeProjectId?: string;
  activeTakeId?: string;
  voiceName?: TtsVoiceName;
  secondaryVoiceName?: TtsVoiceName;
  model?: TtsModelId;
  modelMigrationV2?: boolean;
  paidConfirmationRequired?: boolean;
  includeDirections?: boolean;
  gapSeconds?: number;
  autoAdvance?: boolean;
  quotaPauses?: Partial<Record<TtsModelId, QuotaPauseState>>;
  takeQueues?: Record<string, Record<string, TakeQueueMetadata>>;
  scriptEdits?: Record<
    string,
    {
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
    }
  >;
  updatedAt?: number;
}

export function makeAudioCacheKey(
  takeId: string,
  voiceName: string,
  model: TtsModelId
): string {
  return `${takeId}::${voiceName}::${model}`;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "cacheKey" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadAllCachedAudio(): Promise<
  Record<string, GeneratedAudioRecord>
> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = (req.result || []) as GeneratedAudioRecord[];
        const map: Record<string, GeneratedAudioRecord> = {};
        for (const item of items) {
          const hasValidBytes =
            item.wavBytes && item.wavBytes.byteLength > 44;
          map[item.cacheKey] = {
            ...item,
            status: item.status ?? (hasValidBytes ? "ready" : "incomplete"),
          };
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

export async function saveCachedAudio(
  record: GeneratedAudioRecord
): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Storage quota or private browsing fallback: keep in-memory state working
  }
}

export async function deleteCachedAudio(cacheKey: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(cacheKey);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore storage errors
  }
}

export function loadPersistedStudioState(): PersistedStudioState {
  try {
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PersistedStudioState;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function savePersistedStudioState(state: PersistedStudioState): void {
  try {
    localStorage.setItem(
      QUEUE_STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: Date.now() })
    );
  } catch {
    // Ignore localStorage quota/privacy errors
  }
}
