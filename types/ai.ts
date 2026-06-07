export type AIProviderId = "gemini"; // MVP: only Gemini for now

export interface AIModelOption {
  id: string;
  label: string;
  provider: AIProviderId;
}

export interface AISettings {
  provider: AIProviderId;
  model: string;
  /** The API key. Only persisted if the user explicitly chooses to save it. */
  apiKey?: string;
  /** Whether the user opted to save the API key on this device. */
  saveApiKey: boolean;
}

export interface AIConnectionTestResult {
  success: boolean;
  message?: string;
  model?: string;
  error?: string;
}
