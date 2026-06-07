"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AIProviderForm } from "@/components/ai/AIProviderForm";
import { DataControls } from "@/components/privacy/DataControls";
import { getAISettings } from "@/lib/storage/aiSettingsStorage";
import { AISettings } from "@/types/ai";

export default function AISetupPage() {
  const [initialSettings, setInitialSettings] = useState<AISettings | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load only on client
    const settings = getAISettings();
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setInitialSettings(settings);
    setLoaded(true);
  }, []);

  return (
    <div className="container py-10">
      <PageHeader
        title="AI Setup"
        description="Connect your own Gemini API key so you can generate and improve resumes using your free-tier quota."
        backHref="/"
        backLabel="Back to home"
      />

      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v-2H5v-2l2.257-2.257A6 6 0 0121 9z" />
            </svg>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight">Connect your Gemini API key</h2>
          <p className="mt-2 text-zinc-600">
            ResumeMate uses your own API key. Your key is saved only in your browser and is sent directly to Google when you choose to use AI features.
          </p>

          {loaded && (
            <div className="mt-8">
              <AIProviderForm
                initialSettings={initialSettings}
                onSettingsSaved={(newSettings) => {
                  // Refresh the initial settings so the form reflects the latest saved state
                  setInitialSettings(newSettings);
                }}
              />
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-zinc-500">
          No key is ever stored on any server. You can remove it from this device at any time.
        </p>

        {/* Phase 15: Clear Data and Privacy Controls */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
          <DataControls
            onCleared={(type) => {
              if (type === "key" || type === "all") {
                // Re-read settings so the form above reflects that the key was cleared
                const refreshed = getAISettings();
                setInitialSettings(refreshed);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
