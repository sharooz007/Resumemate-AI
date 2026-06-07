"use client";

import { Check, X, Lightbulb, AlertTriangle } from "lucide-react";

interface AnalysisListProps {
  title: string;
  items?: string[];
  variant?: "strength" | "weakness" | "suggestion" | "warning" | "default";
  emptyMessage?: string;
}

export function AnalysisList({ title, items, variant = "default", emptyMessage }: AnalysisListProps) {
  if (!items || items.length === 0) {
    if (emptyMessage) {
      return (
        <div className="text-sm text-zinc-500 italic">{emptyMessage}</div>
      );
    }
    return null;
  }

  let icon = <Lightbulb className="h-4 w-4" />;
  let textColor = "text-zinc-700";
  let bgColor = "bg-zinc-50";

  if (variant === "strength") {
    icon = <Check className="h-4 w-4 text-emerald-600" />;
    textColor = "text-emerald-800";
    bgColor = "bg-emerald-50";
  } else if (variant === "weakness") {
    icon = <X className="h-4 w-4 text-red-600" />;
    textColor = "text-red-800";
    bgColor = "bg-red-50";
  } else if (variant === "suggestion") {
    icon = <Lightbulb className="h-4 w-4 text-blue-600" />;
    textColor = "text-blue-800";
    bgColor = "bg-blue-50";
  } else if (variant === "warning") {
    icon = <AlertTriangle className="h-4 w-4 text-amber-600" />;
    textColor = "text-amber-800";
    bgColor = "bg-amber-50";
  }

  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-900">
        {icon}
        {title}
      </div>
      <ul className={`space-y-1 rounded-lg border p-3 text-sm ${bgColor} ${textColor}`}>
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
