import { ResumeDraft } from "@/types/resume";
import { createDraftFromContent, saveDraft } from "@/lib/storage/resumeDraftStorage";
import { getDefaultResumeContent } from "./resumeDefaults";
import type { ImportedDraftShape } from "@/types/storage";

/**
 * Read a File (from <input type="file">), validate it looks like a ResumeDraft,
 * normalize it (new id, fresh timestamps), and persist it.
 *
 * Returns the saved draft on success, or null on any failure.
 */
export async function importDraftFromJson(file: File): Promise<ResumeDraft | null> {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    if (!file || !file.name.toLowerCase().endsWith(".json")) {
      throw new Error("Please select a .json file");
    }

    const text = await file.text();
    const parsed = JSON.parse(text) as ImportedDraftShape;

    // Basic structural validation
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid file: not a valid JSON object");
    }

    const hasContent =
      parsed.content &&
      typeof parsed.content === "object" &&
      parsed.content !== null;

    if (!hasContent) {
      throw new Error("Invalid resume file: missing or malformed content");
    }

    // Build a safe content object (merge with defaults so we don't break later)
    const defaultContent = getDefaultResumeContent();
    const importedContent = {
      ...defaultContent,
      ...(parsed.content as Partial<typeof defaultContent>),
      personalInfo: {
        ...defaultContent.personalInfo,
        ...(((parsed.content as Record<string, unknown>)?.personalInfo as Record<string, unknown>) || {}),
      },
    };

    // Prefer title from file, fallback to original title or generic
    const title =
      typeof parsed.title === "string" && parsed.title.trim()
        ? parsed.title.trim()
        : "Imported Resume";

    // Use createDraftFromContent so we get proper id + timestamps + persistence
    const newDraft = createDraftFromContent(importedContent, {
      title,
      targetRole:
        typeof parsed.targetRole === "string" ? parsed.targetRole : undefined,
      purpose: typeof parsed.purpose === "string" ? parsed.purpose : undefined,
      source: parsed.source === "optimized" ? "optimized" : "start-fresh",
      templateId:
        parsed.templateId === "fresher" || parsed.templateId === "professional"
          ? parsed.templateId
          : "ats-simple",
    });

    if (!newDraft) {
      throw new Error("Failed to save imported draft");
    }

    // Optionally attach aiAnalysis if it was present and looks reasonable
    if (parsed.aiAnalysis && typeof parsed.aiAnalysis === "object") {
      saveDraft({
        ...newDraft,
        aiAnalysis: parsed.aiAnalysis as ResumeDraft["aiAnalysis"],
      });
    }

    return newDraft;
  } catch {
    // Fail gracefully; caller (drafts page) shows user-friendly error
    return null;
  }
}

/**
 * Validate-only version (does not save). Useful for future UI validation step.
 */
export async function validateDraftJsonFile(
  file: File
): Promise<{ valid: boolean; error?: string; draft?: Partial<ResumeDraft> }> {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text) as ImportedDraftShape;

    if (!parsed || typeof parsed !== "object") {
      return { valid: false, error: "Not a valid JSON object" };
    }

    const hasContent =
      parsed.content && typeof parsed.content === "object" && parsed.content !== null;

    if (!hasContent) {
      return { valid: false, error: "Missing resume content" };
    }

    return { valid: true, draft: parsed as Partial<ResumeDraft> };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to read file";
    return { valid: false, error: message };
  }
}
