"use client";

import { ResumeDraft } from "@/types/resume";
import { DraftCard } from "./DraftCard";

interface DraftListProps {
  drafts: ResumeDraft[];
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onExport: (id: string) => void;
}

export function DraftList({ drafts, onDuplicate, onDelete, onExport }: DraftListProps) {
  if (drafts.length === 0) {
    return null; // Empty state is handled by parent
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {drafts
        .slice()
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .map((draft) => (
          <DraftCard
            key={draft.id}
            draft={draft}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
            onExport={onExport}
          />
        ))}
    </div>
  );
}
