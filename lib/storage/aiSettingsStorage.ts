import { AISettings, AIProviderId } from "@/types/ai";
import { STORAGE_KEYS } from "@/types/storage";
import { getItem, setItem, removeItem } from "./localStorage";

const SETTINGS_KEY = STORAGE_KEYS.AI_SETTINGS;

const DEFAULT_SETTINGS: AISettings = {
  provider: "gemini",
  model: "gemini-1.5-flash",
  saveApiKey: false,
};

/** Get current AI settings (or defaults) */
export function getAISettings(): AISettings {
  const saved = getItem<AISettings>(SETTINGS_KEY, DEFAULT_SETTINGS);

  // Migration / safety: ensure required fields exist
  return {
    ...DEFAULT_SETTINGS,
    ...saved,
    provider: (saved?.provider as AIProviderId) || "gemini",
    saveApiKey: typeof saved?.saveApiKey === "boolean" ? saved.saveApiKey : false,
  };
}

/** Save the full settings object */
export function saveAISettings(settings: Partial<AISettings>): AISettings | null {
  const current = getAISettings();
  const next: AISettings = {
    ...current,
    ...settings,
    // Never accidentally persist a key unless user explicitly wants it
    apiKey: settings.saveApiKey === true ? settings.apiKey : undefined,
    saveApiKey: settings.saveApiKey ?? current.saveApiKey,
  };

  const success = setItem(SETTINGS_KEY, next);
  return success ? next : null;
}

/** Completely remove AI settings */
export function clearAISettings(): boolean {
  return removeItem(SETTINGS_KEY);
}

/** Convenience: return the currently saved API key (only if user opted in) */
export function getSavedApiKey(): string | undefined {
  const settings = getAISettings();
  if (settings.saveApiKey && settings.apiKey) {
    return settings.apiKey;
  }
  return undefined;
}

/** Convenience: clear only the API key (keep other settings) */
export function clearSavedApiKey(): AISettings | null {
  const current = getAISettings();
  const next: AISettings = {
    ...current,
    apiKey: undefined,
    saveApiKey: false,
  };
  const success = setItem(SETTINGS_KEY, next);
  return success ? next : null;
}
