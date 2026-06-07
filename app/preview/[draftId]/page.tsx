"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { getDraftById, updateDraft } from "@/lib/storage/resumeDraftStorage";
import { ResumeDraft, TemplateId } from "@/types/resume";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { TemplateSelector } from "@/components/resume/TemplateSelector";
import { PdfToolbar } from "@/components/resume/PdfToolbar";
import { ResumeAnalysisPanel } from "@/components/resume/ResumeAnalysisPanel";

type FontSize = "small" | "normal" | "large";
type Spacing = "compact" | "comfortable" | "spacious";

export default function PreviewPage() {
  const params = useParams<{ draftId: string }>();
  const draftId = params?.draftId ?? "";

  const [draft, setDraft] = useState<ResumeDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTemplate, setCurrentTemplate] = useState<TemplateId>("ats-simple");
  const [fontSize, setFontSize] = useState<FontSize>("normal");
  const [spacing, setSpacing] = useState<Spacing>("comfortable");

  useEffect(() => {
    if (!draftId) {
      /* eslint-disable-next-line react-hooks/set-state-in-effect */
      setLoading(false);
      return;
    }
    const loaded = getDraftById(draftId);
    if (loaded) {
      setDraft(loaded);
      setCurrentTemplate(loaded.templateId);
    }
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setLoading(false);
  }, [draftId]);

  const handleTemplateChange = (newTemplate: TemplateId) => {
    setCurrentTemplate(newTemplate);
    if (draft) {
      const updated = updateDraft(draftId, { templateId: newTemplate });
      if (updated) {
        setDraft(updated);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="container py-10">
        <div className="mx-auto max-w-4xl text-center text-sm text-zinc-500">Loading preview...</div>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="container py-10">
        <PageHeader title="Resume Preview" backHref="/drafts" backLabel="Back to drafts" />
        <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <p className="text-lg font-medium text-zinc-800">Resume draft not found.</p>
          <p className="mt-2 text-sm text-zinc-600">
            It may have been deleted or this browser does not have access to it.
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
    <div className="container py-8">
      {/* Screen-only controls and header */}
      <div className="print:hidden">
        <PageHeader
          title="Resume Preview"
          description="Preview your resume, switch templates, adjust sizing, and export as PDF using your browser."
          backHref="/drafts"
          backLabel="Back to drafts"
        />

        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <TemplateSelector
              value={currentTemplate}
              onChange={handleTemplateChange}
            />

            {/* Font Size */}
            <div>
              <label className="text-sm font-medium text-zinc-700">Font Size</label>
              <div className="mt-1.5 flex gap-1.5">
                {(["small", "normal", "large"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                      fontSize === size
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Spacing */}
            <div>
              <label className="text-sm font-medium text-zinc-700">Spacing</label>
              <div className="mt-1.5 flex gap-1.5">
                {(["compact", "comfortable", "spacious"] as const).map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setSpacing(sp)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                      spacing === sp
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    {sp.charAt(0).toUpperCase() + sp.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/editor/${draftId}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Edit Resume
            </Link>
            <PdfToolbar onPrint={handlePrint} />
          </div>
        </div>
      </div>

      {/* The actual preview (prints cleanly) */}
      <ResumePreview
        draft={draft}
        templateId={currentTemplate}
        fontSize={fontSize}
        spacing={spacing}
      />

      {/* Analysis - only on screen, hidden from print */}
      {draft.aiAnalysis && (
        <div className="mt-8 print:hidden">
          <ResumeAnalysisPanel
            analysis={draft.aiAnalysis}
            roleMatch={draft.aiAnalysis.roleMatch}
            suggestions={draft.aiAnalysis.suggestions}
            warnings={[]}
          />
        </div>
      )}

      {/* Bottom navigation - hidden on print */}
      <div className="mt-6 flex justify-center gap-4 print:hidden">
        <Link href={`/editor/${draftId}`} className="text-sm text-zinc-600 hover:text-zinc-900 hover:underline">
          ← Back to Editor
        </Link>
        <Link href="/drafts" className="text-sm text-zinc-600 hover:text-zinc-900 hover:underline">
          Back to all drafts
        </Link>
      </div>

      <div className="mt-4 text-center text-[10px] text-zinc-500 print:hidden">
        Tip: In the print dialog, choose “Save as PDF”.
      </div>
    </div>
  );
}
