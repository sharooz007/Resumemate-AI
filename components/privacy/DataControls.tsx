"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, KeyRound, FileText, Trash2, AlertTriangle } from "lucide-react";
import { getSavedApiKey, clearSavedApiKey } from "@/lib/storage/aiSettingsStorage";
import { getDrafts, clearAllDrafts } from "@/lib/storage/resumeDraftStorage";
import { clearAll } from "@/lib/storage/localStorage";

type ClearType = "key" | "drafts" | "all";

type Message = {
  type: "success" | "error";
  text: string;
};

interface DataControlsProps {
  /** Optional callback after a successful clear */
  onCleared?: (type: ClearType) => void;
  /** If true, show a more compact layout (useful when embedded in data-heavy pages) */
  compact?: boolean;
}

export function DataControls({ onCleared, compact = false }: DataControlsProps) {
  const [hasSavedKey, setHasSavedKey] = useState(false);
  const [draftCount, setDraftCount] = useState(0);
  const [message, setMessage] = useState<Message | null>(null);
  const [pendingAction, setPendingAction] = useState<ClearType | null>(null);

  const refreshStatus = () => {
    try {
      const key = getSavedApiKey();
      setHasSavedKey(!!key);
      const drafts = getDrafts();
      setDraftCount(drafts.length);
    } catch {
      setHasSavedKey(false);
      setDraftCount(0);
    }
  };

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    // Client only — safe localStorage reads
    try {
      const key = getSavedApiKey();
      setHasSavedKey(!!key);
      const drafts = getDrafts();
      setDraftCount(drafts.length);
    } catch {
      setHasSavedKey(false);
      setDraftCount(0);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const clearLocalMessage = () => setMessage(null);

  const startClear = (type: ClearType) => {
    clearLocalMessage();
    setPendingAction(type);
  };

  const cancelClear = () => {
    setPendingAction(null);
  };

  const executeClear = (type: ClearType) => {
    let success = false;
    let successText = "";

    try {
      if (type === "key") {
        const result = clearSavedApiKey();
        success = !!result;
        successText = "Saved API key has been removed from this device.";
      } else if (type === "drafts") {
        success = clearAllDrafts();
        successText = "All resume drafts have been cleared from this device.";
      } else if (type === "all") {
        success = clearAll();
        successText = "All local data (API key + drafts + settings) has been cleared from this device.";
      }
    } catch {
      success = false;
    }

    setPendingAction(null);

    if (success) {
      setMessage({ type: "success", text: successText });
      // Refresh counts
      refreshStatus();
      onCleared?.(type);
    } else {
      setMessage({ type: "error", text: "Failed to clear data. Please try again or clear your browser storage manually." });
    }
  };

  const getConfirmText = (type: ClearType): string => {
    if (type === "key") {
      return "Remove your saved Gemini API key from this browser only? You will need to re-enter it to use AI features.";
    }
    if (type === "drafts") {
      return `Permanently delete all ${draftCount} saved resume draft(s) from this browser? This cannot be undone.`;
    }
    return "Permanently delete ALL local data (your saved API key, all drafts, and AI settings) from this browser? This cannot be undone and the app will reset to first-time state on this device.";
  };

  const getActionIcon = (type: ClearType) => {
    if (type === "key") return <KeyRound className="h-4 w-4" />;
    if (type === "drafts") return <FileText className="h-4 w-4" />;
    return <Trash2 className="h-4 w-4" />;
  };

  return (
    <div className={compact ? "space-y-4" : "space-y-6"}>
      {/* Header / Privacy section */}
      <div>
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-zinc-600" />
          <h3 className="text-lg font-semibold tracking-tight text-zinc-950">Privacy &amp; Data Controls</h3>
        </div>
        <p className="mt-2 text-sm text-zinc-600">
          Everything you create in ResumeMate AI stays on <strong>this device only</strong>. Your drafts and API key (if saved) live in your browser&apos;s localStorage. No accounts, no cloud, no server-side storage.
        </p>
      </div>

      {/* Current status */}
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <span>
            Saved API key: <strong>{hasSavedKey ? "Yes (on this device)" : "No"}</strong>
          </span>
          <span>
            Saved drafts: <strong>{draftCount}</strong>
          </span>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          These numbers reflect data in your current browser. Other browsers or devices are unaffected.
        </p>
      </div>

      {/* Clear actions */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-zinc-700">Clear options</p>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button
            variant="outline"
            onClick={() => startClear("key")}
            className="gap-2 text-red-700 hover:bg-red-50 hover:text-red-800 border-red-200"
            disabled={!hasSavedKey}
          >
            <KeyRound className="h-4 w-4" />
            Clear saved API key only
          </Button>

          <Button
            variant="outline"
            onClick={() => startClear("drafts")}
            className="gap-2 text-red-700 hover:bg-red-50 hover:text-red-800 border-red-200"
            disabled={draftCount === 0}
          >
            <FileText className="h-4 w-4" />
            Clear all resume drafts only
          </Button>

          <Button
            variant="outline"
            onClick={() => startClear("all")}
            className="gap-2 text-red-700 hover:bg-red-50 hover:text-red-800 border-red-200"
          >
            <Trash2 className="h-4 w-4" />
            Clear all local data
          </Button>
        </div>

        <p className="text-xs text-zinc-500">
          Clearing only affects this browser on this device. Exported JSON backups are not deleted.
        </p>
      </div>

      {/* Inline confirmation dialog */}
      {pendingAction && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="h-4.5 w-4.5 text-red-600" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="font-semibold text-red-900">Confirm permanent deletion</p>
                <p className="mt-1 text-[15px] text-red-800">{getConfirmText(pendingAction)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => executeClear(pendingAction)}
                  className="gap-1.5 bg-red-600 hover:bg-red-700"
                >
                  {getActionIcon(pendingAction)}
                  Yes, clear it
                </Button>
                <Button variant="outline" size="sm" onClick={cancelClear} className="border-red-200 hover:bg-white">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Feedback message */}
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

      {/* Local storage explanation */}
      <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-4 text-xs text-zinc-600">
        <p className="font-medium text-zinc-700">How local storage works here</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Data never leaves your browser unless you explicitly call an AI feature (then only the relevant content is sent to Google using <em>your</em> key).</li>
          <li>Closing the tab or browser does not delete your drafts or saved key.</li>
          <li>Clearing your browser&apos;s cache/site data for this site, or using private/incognito mode across sessions, will remove the data.</li>
          <li>Use the JSON export feature on the Drafts page to create backups you control.</li>
          <li>Clearing data here is immediate and irreversible from within the app.</li>
        </ul>
        <p className="mt-3 text-[11px] text-zinc-500">
          This is by design: ResumeMate AI is a no-login, browser-only tool. You are always in full control of your data.
        </p>
      </div>
    </div>
  );
}
