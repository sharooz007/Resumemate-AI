"use client";

import Link from "next/link";
import { ResumeDraft } from "@/types/resume";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Edit,
  Eye,
  Copy,
  Download,
  Trash2,
} from "lucide-react";

interface DraftCardProps {
  draft: ResumeDraft;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onExport: (id: string) => void;
}

const templateLabels: Record<ResumeDraft["templateId"], string> = {
  "ats-simple": "ATS Simple",
  fresher: "Fresher",
  professional: "Professional",
};

const sourceLabels: Record<ResumeDraft["source"], string> = {
  "start-fresh": "Start Fresh",
  optimized: "Optimized",
};

function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Unknown date";
  }
}

function formatRelative(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(isoString);
  } catch {
    return formatDate(isoString);
  }
}

export function DraftCard({ draft, onDuplicate, onDelete, onExport }: DraftCardProps) {
  const templateName = templateLabels[draft.templateId] ?? "Custom";
  const sourceName = sourceLabels[draft.source] ?? "Local";
  const updated = formatRelative(draft.updatedAt);
  const created = formatDate(draft.createdAt);

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-sm">
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-zinc-950">
            {draft.title || "Untitled Resume"}
          </h3>
          <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-emerald-700">
            Local only
          </span>
        </div>

        {draft.targetRole && (
          <p className="mt-1 text-sm text-zinc-600">
            Target: <span className="font-medium text-zinc-800">{draft.targetRole}</span>
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
            {templateName}
          </span>
          <span className="rounded-md bg-blue-100 px-2 py-0.5 font-medium text-blue-700">
            {sourceName}
          </span>
        </div>

        <div className="mt-4 space-y-0.5 text-xs text-zinc-500">
          <div>Updated {updated}</div>
          <div>Created {created}</div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-100 pt-4">
        <Link
          href={`/editor/${draft.id}`}
          className={buttonVariants({
            variant: "default",
            size: "sm",
            className: "h-8 gap-1.5 px-3 text-xs",
          })}
        >
          <Edit className="h-3.5 w-3.5" />
          Edit
        </Link>

        <Link
          href={`/preview/${draft.id}`}
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "h-8 gap-1.5 px-3 text-xs",
          })}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </Link>

        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1 px-2 text-xs"
          onClick={() => onDuplicate(draft.id)}
          title="Duplicate draft"
        >
          <Copy className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Duplicate</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1 px-2 text-xs"
          onClick={() => onExport(draft.id)}
          title="Export as JSON"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Export</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="ml-auto h-8 gap-1 px-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={() => onDelete(draft.id)}
          title="Delete draft"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Delete</span>
        </Button>
      </div>
    </div>
  );
}
