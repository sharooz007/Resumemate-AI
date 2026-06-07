"use client";

import { useState } from "react";
import { AISettings, AIProviderId } from "@/types/ai";
import { Button } from "@/components/ui/button";
import { TestConnectionButton } from "./TestConnectionButton";
import { saveAISettings, clearSavedApiKey, clearAISettings, getSavedApiKey } from "@/lib/storage/aiSettingsStorage";

interface AIProviderFormProps {
  initialSettings?: AISettings;
  onSettingsSaved?: (settings: AISettings) => void;
}

const GEMINI_MODELS = [
  { id: "gemini-1.5-flash", label: "Gemini 1.5 Flash (fast, recommended for most users)" },
  { id: "gemini-1.5-pro", label: "Gemini 1.5 Pro" },
  { id: "gemini-2.0-flash", label: "Gemini 2.0 Flash" },
];

export function AIProviderForm({ initialSettings, onSettingsSaved }: AIProviderFormProps) {
  const [provider] = useState<AIProviderId>("gemini"); // MVP: only Gemini
  const [model, setModel] = useState(initialSettings?.model || "gemini-1.5-flash");
  const [apiKeyInput, setApiKeyInput] = useState(""); // Never prefill with real saved key for security
  const [saveApiKey, setSaveApiKey] = useState(initialSettings?.saveApiKey ?? false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const hasSavedKey = !!getSavedApiKey();

  const clearMessages = () => setMessage(null);

  const handleSaveSettings = () => {
    clearMessages();
    setIsSaving(true);

    try {
      const settingsToSave: Partial<AISettings> = {
        provider,
        model,
        saveApiKey,
      };

      // Only include the key if user wants to save it and has typed something
      if (saveApiKey && apiKeyInput.trim()) {
        settingsToSave.apiKey = apiKeyInput.trim();
      }

      const result = saveAISettings(settingsToSave);

      if (result) {
        setMessage({
          type: "success",
          text: saveApiKey && apiKeyInput.trim()
            ? "Settings saved. Your API key is stored only on this device."
            : "Settings saved (API key not persisted because 'Save key on this device' was unchecked or no key was entered).",
        });

        // Clear the input after successful save for security
        if (saveApiKey) {
          setApiKeyInput("");
        }

        onSettingsSaved?.(result);
      } else {
        setMessage({ type: "error", text: "Failed to save settings. Please try again." });
      }
    } catch {
      setMessage({ type: "error", text: "An unexpected error occurred while saving." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveSavedKey = () => {
    clearMessages();
    const result = clearSavedApiKey();
    if (result) {
      setMessage({ type: "success", text: "Saved API key has been removed from this device." });
      onSettingsSaved?.(result);
    } else {
      setMessage({ type: "error", text: "Failed to remove saved key." });
    }
  };

  const handleClearAllSettings = () => {
    clearMessages();
    const success = clearAISettings();
    if (success) {
      // Reset form to defaults
      setModel("gemini-1.5-flash");
      setApiKeyInput("");
      setSaveApiKey(false);
      setMessage({ type: "success", text: "All AI settings have been cleared from this device." });
      onSettingsSaved?.({
        provider: "gemini",
        model: "gemini-1.5-flash",
        saveApiKey: false,
      });
    } else {
      setMessage({ type: "error", text: "Failed to clear settings." });
    }
  };

  return (
    <div className="space-y-6">
      {/* Provider */}
      <div>
        <label className="text-sm font-medium text-zinc-700">AI Provider</label>
        <div className="mt-1.5">
          <div className="inline-flex items-center rounded-lg border border-zinc-900 bg-zinc-900 px-4 py-2 text-sm font-medium text-white">
            Gemini (Google)
          </div>
          <p className="mt-1 text-xs text-zinc-500">Only Gemini is supported in the current MVP.</p>
        </div>
      </div>

      {/* Model */}
      <div>
        <label htmlFor="model" className="text-sm font-medium text-zinc-700">
          Model
        </label>
        <select
          id="model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        >
          {GEMINI_MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-zinc-500">
          Choose the model that best matches your needs and quota.
        </p>
      </div>

      {/* API Key */}
      <div>
        <label htmlFor="apiKey" className="text-sm font-medium text-zinc-700">
          API Key
        </label>
        <input
          id="apiKey"
          type="password"
          value={apiKeyInput}
          onChange={(e) => {
            setApiKeyInput(e.target.value);
            clearMessages();
          }}
          placeholder={hasSavedKey ? "•••••••••••••••• (key saved on device)" : "Paste your Gemini API key here"}
          className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
          autoComplete="off"
        />
        <p className="mt-1 text-xs text-zinc-500">
          Your key is never sent to our servers except temporarily for the Test Connection request.
        </p>
      </div>

      {/* Save checkbox */}
      <div className="flex items-start gap-3">
        <input
          id="saveApiKey"
          type="checkbox"
          checked={saveApiKey}
          onChange={(e) => setSaveApiKey(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-500"
        />
        <div className="-mt-0.5">
          <label htmlFor="saveApiKey" className="text-sm font-medium text-zinc-700">
            Save key on this device
          </label>
          <p className="text-xs text-zinc-500">
            If checked, the key will be stored in your browser&apos;s localStorage so you don&apos;t have to paste it every time.
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button onClick={handleSaveSettings} disabled={isSaving} className="min-w-[140px]">
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>

        <TestConnectionButton
          apiKey={apiKeyInput.trim() || (hasSavedKey ? getSavedApiKey() : undefined)}
          model={model}
          onResult={(result) => {
            if (result.success) {
              setMessage({ type: "success", text: result.message || "Connection successful." });
            } else {
              setMessage({ type: "error", text: result.message || "Connection failed." });
            }
          }}
        />

        {hasSavedKey && (
          <Button variant="outline" onClick={handleRemoveSavedKey}>
            Remove Saved Key
          </Button>
        )}

        <Button variant="outline" onClick={handleClearAllSettings}>
          Clear All AI Settings
        </Button>
      </div>

      {/* Messages */}
      {message && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            message.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Privacy notices */}
      <div className="mt-6 space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700">
        <p>
          <strong>Your API key is saved only on this device.</strong> It is not saved to any server or database.
        </p>
        <p>
          When you use AI features, your resume content is sent to the AI provider you selected using your API key.
        </p>
        <p>
          Free limits, speed, quality, and availability depend on your selected AI provider (Google Gemini).
        </p>
      </div>

      <div className="pt-2">
        <a
          href="/tutorials"
          className="text-sm font-medium text-zinc-700 underline underline-offset-2 hover:text-zinc-900"
        >
          Need help getting a free Gemini API key? → Go to Tutorials
        </a>
      </div>
    </div>
  );
}
