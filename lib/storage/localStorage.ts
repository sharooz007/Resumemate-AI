import { STORAGE_KEYS, type StorageKey } from "@/types/storage";

const isBrowser = typeof window !== "undefined" && typeof window.localStorage !== "undefined";

/**
 * Safe wrapper around localStorage.
 * Never throws. Returns defaults on any failure or during SSR.
 */
export function getItem<T>(key: StorageKey, defaultValue: T): T {
  if (!isBrowser) {
    return defaultValue;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return defaultValue;
    }
    return JSON.parse(raw) as T;
  } catch {
    // Corrupted data or parse error — return safe default
    return defaultValue;
  }
}

export function setItem<T>(key: StorageKey, value: T): boolean {
  if (!isBrowser) {
    return false;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Quota exceeded, private mode, or serialization error
    return false;
  }
}

export function removeItem(key: StorageKey): boolean {
  if (!isBrowser) {
    return false;
  }

  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function clearAll(): boolean {
  if (!isBrowser) {
    return false;
  }

  try {
    // Only clear keys we own
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // ignore individual failures
      }
    });
    return true;
  } catch {
    return false;
  }
}

/** Generate a stable unique ID. Prefers crypto.randomUUID with fallback. */
export function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Fallback for older environments
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

/** Current ISO timestamp */
export function nowIso(): string {
  return new Date().toISOString();
}
