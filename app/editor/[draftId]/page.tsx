"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { getDraftById } from "@/lib/storage/resumeDraftStorage";
import { ResumeDraft } from "@/types/resume";
import { ResumeEditor } from "@/components/resume/ResumeEditor";

export default function EditorPage() {
  const params = useParams<{ draftId: string }>();
  const draftId = params?.draftId ?? "";

  const [draft, setDraft] = useState<ResumeDraft | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!draftId) {
      /* eslint-disable-next-line react-hooks/set-state-in-effect */
      setLoading(false);
      return;
    }
    // Load only on client after mount
    const loaded = getDraftById(draftId);
    setDraft(loaded ?? null);
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setLoading(false);
  }, [draftId]);

  if (loading) {
    return (
      <div className="container py-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white py-12 text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100">
              <svg className="h-5 w-5 animate-spin text-zinc-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
            <p className="text-sm text-zinc-500">Loading draft...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="container py-10">
        <PageHeader
          title="Resume Editor"
          backHref="/drafts"
          backLabel="Back to drafts"
        />
        <div className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 01-9 9 9 9 0 01-9-9 9 9 0 019-9 9 9 0 019 9z" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-zinc-900">Resume draft not found</p>
          <p className="mt-2 text-[15px] text-zinc-600">
            The draft may have been deleted, or it exists only in another browser or device.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/drafts" className={buttonVariants({ variant: "outline" })}>
              Back to Drafts
            </Link>
            <Link href="/start-fresh" className={buttonVariants({ variant: "default" })}>
              Start from Fresh
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <PageHeader
        title="Resume Editor"
        description="Manually edit every section of your resume. Changes are saved locally."
        backHref="/drafts"
        backLabel="Back to drafts"
      />

      <div className="mx-auto max-w-4xl">
        <ResumeEditor
          draft={draft}
          onSaved={(updated) => {
            // Keep the page in sync if needed
            setDraft(updated);
          }}
        />
      </div>
    </div>
  );
}
