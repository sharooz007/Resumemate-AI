import { ResumeDraft, ResumeContent, TemplateId, DraftSource } from "@/types/resume";
import { STORAGE_KEYS } from "@/types/storage";
import {
  getItem,
  setItem,
  generateId,
  nowIso,
} from "./localStorage";

const DRAFTS_KEY = STORAGE_KEYS.DRAFTS;

/** Default template when not specified */
const DEFAULT_TEMPLATE: TemplateId = "ats-simple";

/** Load all drafts (safe) */
export function getDrafts(): ResumeDraft[] {
  return getItem<ResumeDraft[]>(DRAFTS_KEY, []);
}

/** Load a single draft by id */
export function getDraftById(id: string): ResumeDraft | undefined {
  const drafts = getDrafts();
  return drafts.find((d) => d.id === id);
}

/** Persist the full list of drafts */
function persistDrafts(drafts: ResumeDraft[]): boolean {
  return setItem(DRAFTS_KEY, drafts);
}

/** Save (create or overwrite) a draft */
export function saveDraft(draft: ResumeDraft): ResumeDraft | null {
  try {
    const drafts = getDrafts();
    const existingIndex = drafts.findIndex((d) => d.id === draft.id);

    const normalized: ResumeDraft = {
      ...draft,
      updatedAt: nowIso(),
      // Ensure required fields have sane defaults
      templateId: draft.templateId ?? DEFAULT_TEMPLATE,
      source: draft.source ?? "start-fresh",
    };

    if (existingIndex >= 0) {
      drafts[existingIndex] = normalized;
    } else {
      drafts.push(normalized);
    }

    const success = persistDrafts(drafts);
    return success ? normalized : null;
  } catch {
    return null;
  }
}

/** Update specific fields on a draft */
export function updateDraft(
  id: string,
  updates: Partial<Omit<ResumeDraft, "id" | "createdAt">>
): ResumeDraft | null {
  const drafts = getDrafts();
  const index = drafts.findIndex((d) => d.id === id);
  if (index === -1) return null;

  const updated: ResumeDraft = {
    ...drafts[index],
    ...updates,
    updatedAt: nowIso(),
  };

  drafts[index] = updated;
  const success = persistDrafts(drafts);
  return success ? updated : null;
}

/** Delete a draft */
export function deleteDraft(id: string): boolean {
  const drafts = getDrafts();
  const filtered = drafts.filter((d) => d.id !== id);
  if (filtered.length === drafts.length) {
    return false; // nothing deleted
  }
  return persistDrafts(filtered);
}

/** Duplicate a draft with a new id and "Copy of" title */
export function duplicateDraft(id: string): ResumeDraft | null {
  const original = getDraftById(id);
  if (!original) return null;

  const copy: ResumeDraft = {
    ...original,
    id: generateId(),
    title: `Copy of ${original.title}`,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    // Keep the same content and analysis snapshot at time of copy
  };

  const drafts = getDrafts();
  drafts.push(copy);
  const success = persistDrafts(drafts);
  return success ? copy : null;
}

/** Delete every draft */
export function clearAllDrafts(): boolean {
  return persistDrafts([]);
}

/** Create a new draft from content + options and persist it */
export function createDraftFromContent(
  content: ResumeContent,
  options?: {
    title?: string;
    targetRole?: string;
    purpose?: string;
    templateId?: TemplateId;
    source?: DraftSource;
  }
): ResumeDraft | null {
  const now = nowIso();

  const draft: ResumeDraft = {
    id: generateId(),
    title: options?.title?.trim() || "Untitled Resume",
    targetRole: options?.targetRole,
    purpose: options?.purpose,
    templateId: options?.templateId ?? DEFAULT_TEMPLATE,
    source: options?.source ?? "start-fresh",
    createdAt: now,
    updatedAt: now,
    content,
  };

  return saveDraft(draft);
}

/** Export helper — returns the draft (storage layer) */
export function getDraftForExport(id: string): ResumeDraft | null {
  return getDraftById(id) ?? null;
}
