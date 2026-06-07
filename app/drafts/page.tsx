"use client";

import { useState, useEffect, useRef } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Upload, Plus, Trash2 } from "lucide-react";

import { ResumeDraft } from "@/types/resume";
import {
  getDrafts,
  deleteDraft,
  duplicateDraft,
  clearAllDrafts,
} from "@/lib/storage/resumeDraftStorage";
import { exportDraftAsJson } from "@/lib/resume/exportJson";
import { importDraftFromJson } from "@/lib/resume/importJson";
import { DraftList } from "@/components/drafts/DraftList";
import { EmptyDraftState } from "@/components/drafts/EmptyDraftState";
import { DataControls } from "@/components/privacy/DataControls";

type Message = {
  type: "success" | "error";
  text: string;
};

export default function DraftsPage() {
  const [drafts, setDrafts] = useState<ResumeDraft[]>([]);
  const [message, setMessage] = useState<Message | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load drafts safely on the client only (after hydration to avoid localStorage SSR issues)
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const loaded = getDrafts();
      setDrafts(loaded);
    } catch {
      setDrafts([]);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const refreshDrafts = () => {
    try {
      const loaded = getDrafts();
      setDrafts(loaded);
    } catch {
      setDrafts([]);
    }
  };

  const showMessage = (msg: Message) => {
    setMessage(msg);
    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setMessage(null);
    }, 3500);
  };

  const clearMessage = () => setMessage(null);

  // === Actions ===

  const handleDuplicate = (id: string) => {
    const result = duplicateDraft(id);
    if (result) {
      refreshDrafts();
      showMessage({
        type: "success",
        text: `Draft duplicated: "${result.title}"`,
      });
    } else {
      showMessage({ type: "error", text: "Failed to duplicate draft." });
    }
  };

  const handleDelete = (id: string) => {
    const draft = drafts.find((d) => d.id === id);
    const title = draft?.title || "this draft";

    if (!window.confirm(`Delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    const success = deleteDraft(id);
    if (success) {
      refreshDrafts();
      showMessage({ type: "success", text: "Draft deleted." });
    } else {
      showMessage({ type: "error", text: "Failed to delete draft." });
    }
  };

  const handleExport = (id: string) => {
    const success = exportDraftAsJson(id);
    if (success) {
      showMessage({ type: "success", text: "Draft exported as JSON." });
    } else {
      showMessage({ type: "error", text: "Failed to export draft." });
    }
  };

  const handleImportClick = () => {
    clearMessage();
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset input so same file can be selected again
    e.target.value = "";

    const imported = await importDraftFromJson(file);

    if (imported) {
      refreshDrafts();
      showMessage({
        type: "success",
        text: `Imported "${imported.title}".`,
      });
    } else {
      showMessage({
        type: "error",
        text: "Failed to import. Make sure the file is a valid ResumeMate JSON export.",
      });
    }
  };

  const handleClearAll = () => {
    if (drafts.length === 0) return;

    if (
      !window.confirm(
        `Delete all ${drafts.length} drafts? This cannot be undone.`
      )
    ) {
      return;
    }

    const success = clearAllDrafts();
    if (success) {
      refreshDrafts();
      showMessage({ type: "success", text: "All drafts cleared." });
    } else {
      showMessage({ type: "error", text: "Failed to clear drafts." });
    }
  };

  return (
    <div className="container py-10">
      <PageHeader
        title="My Resume Drafts"
        description="All your resume drafts are saved locally in your browser. No cloud. No accounts."
        backHref="/"
        backLabel="Back to home"
      />

      {/* Top action bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/start-fresh"
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Start from Fresh
          </Link>

          <Link
            href="/optimize"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Optimize Resume
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={handleImportClick}
            className="gap-1.5"
          >
            <Upload className="h-4 w-4" />
            Import JSON
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {drafts.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            className="gap-1.5 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Clear All Drafts
          </Button>
        )}
      </div>

      {/* Feedback message */}
      {message && (
        <div
          className={`mb-4 rounded-lg border px-4 py-2.5 text-sm ${
            message.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {drafts.length === 0 ? (
        <EmptyDraftState />
      ) : (
        <>
          <DraftList
            drafts={drafts}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            onExport={handleExport}
          />

          {/* Local storage notice */}
          <div className="mt-8 rounded-xl border border-dashed border-zinc-200 bg-white p-4 text-xs text-zinc-600">
            <strong className="font-medium text-zinc-700">All data is local.</strong> Drafts are saved only in this browser and will be lost if you clear site data or use a different device/browser. Export as JSON for backups you control.
          </div>
        </>
      )}

      {/* Phase 15: Full privacy & clear data controls (includes clear key + clear drafts + clear all) */}
      <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
        <DataControls
          compact
          onCleared={(type) => {
            if (type === "drafts" || type === "all") {
              refreshDrafts();
            }
          }}
        />
      </div>
    </div>
  );
}
