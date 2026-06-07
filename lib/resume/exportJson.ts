import { ResumeDraft } from "@/types/resume";
import { getDraftForExport } from "@/lib/storage/resumeDraftStorage";

/**
 * Trigger a browser download of a single draft as pretty JSON.
 * Safe to call from client components only.
 */
export function exportDraftAsJson(id: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const draft = getDraftForExport(id);
  if (!draft) {
    return false;
  }

  try {
    const safeTitle = (draft.title || "resume-draft")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const filename = `${safeTitle}-${draft.id.slice(0, 8)}.json`;

    const dataStr = JSON.stringify(draft, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Cleanup
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    return true;
  } catch {
    return false;
  }
}

/** Export a draft object directly (useful for future preview flows) */
export function exportDraftObjectAsJson(draft: ResumeDraft): boolean {
  if (typeof window === "undefined") return false;

  try {
    const safeTitle = (draft.title || "resume-draft")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const filename = `${safeTitle}-${draft.id.slice(0, 8)}.json`;
    const dataStr = JSON.stringify(draft, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    return true;
  } catch {
    return false;
  }
}
