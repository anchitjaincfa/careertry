export type StorageArea = "local" | "session";

const memory: Record<StorageArea, Map<string, string>> = {
  local: new Map(),
  session: new Map(),
};

const cache: Partial<Record<StorageArea, Storage | null>> = {};
const denied = new Set<StorageArea>();

function resolveStorage(area: StorageArea): Storage | null {
  if (typeof window === "undefined") return null;
  if (area in cache) return cache[area] ?? null;
  try {
    const storage = area === "local" ? window.localStorage : window.sessionStorage;
    const probe = `careertry:storage-probe:${area}`;
    storage.setItem(probe, "1");
    storage.removeItem(probe);
    cache[area] = storage;
    return storage;
  } catch {
    cache[area] = null;
    denied.add(area);
    return null;
  }
}

export function safeGetItem(area: StorageArea, key: string): string | null {
  const storage = resolveStorage(area);
  if (storage) {
    try {
      return storage.getItem(key);
    } catch {
      cache[area] = null;
      denied.add(area);
    }
  }
  return memory[area].get(key) ?? null;
}

export function safeSetItem(area: StorageArea, key: string, value: string): boolean {
  const storage = resolveStorage(area);
  if (storage) {
    try {
      storage.setItem(key, value);
      return true;
    } catch {
      cache[area] = null;
      denied.add(area);
    }
  }
  memory[area].set(key, value);
  return false;
}

export function safeRemoveItem(area: StorageArea, key: string): boolean {
  memory[area].delete(key);
  const storage = resolveStorage(area);
  if (storage) {
    try {
      storage.removeItem(key);
      return true;
    } catch {
      cache[area] = null;
      denied.add(area);
    }
  }
  return false;
}

export function safeKeys(area: StorageArea): string[] {
  const keys = new Set(memory[area].keys());
  const storage = resolveStorage(area);
  if (storage) {
    try {
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (key) keys.add(key);
      }
    } catch {
      cache[area] = null;
      denied.add(area);
    }
  }
  return [...keys];
}

export function isStoragePersistent(area: StorageArea): boolean {
  return resolveStorage(area) !== null && !denied.has(area);
}

export function storageFallbackMessage(): string {
  return "Your browser blocked storage. Progress will stay in memory until this page is refreshed or the tab closes.";
}
