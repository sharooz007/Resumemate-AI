/** Storage keys used across the application. Keep these stable. */
export const STORAGE_KEYS = {
  DRAFTS: "resumemate_drafts",
  AI_SETTINGS: "resumemate_ai_settings",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/** Result of a storage operation */
export interface StorageResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Shape used when importing a draft from JSON (before normalization) */
export interface ImportedDraftShape {
  id?: string;
  title?: string;
  content?: unknown;
  [key: string]: unknown;
}
