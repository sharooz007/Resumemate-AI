"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X, Sparkles } from "lucide-react";

interface ImproveSectionPanelProps {
  sectionName: string;
  originalContent: unknown;
  onApply: (improvedContent: unknown) => void;
  onCancel: () => void;
  isLoading?: boolean;
  result?: {
    improvedContent: unknown;
    suggestions?: string[];
    warnings?: string[];
  } | null;
  onGenerate: (instruction?: string) => void;
}

export function ImproveSectionPanel({
  sectionName,
  onApply,
  onCancel,
  isLoading = false,
  result,
  onGenerate,
}: ImproveSectionPanelProps) {
  const [customInstruction, setCustomInstruction] = useState("");

  const handleGenerate = () => {
    onGenerate(customInstruction.trim() || undefined);
  };

  const handleApply = () => {
    if (result?.improvedContent != null) {
      onApply(result.improvedContent);
    }
  };

  return (
    <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="font-medium text-blue-900 flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          Improve &quot;{sectionName}&quot; with AI
        </div>
        <button onClick={onCancel} className="text-blue-600 hover:text-blue-800">
          <X className="h-4 w-4" />
        </button>
      </div>

      {!result && (
        <>
          <div className="mb-3">
            <label className="block text-xs text-blue-700 mb-1">Optional instruction (default will be used if empty)</label>
            <input
              type="text"
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              placeholder="e.g. Make more concise, Tailor for target role, Improve ATS keywords..."
              className="w-full rounded border border-blue-200 bg-white px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-300"
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white gap-1.5"
          >
            {isLoading ? "Improving..." : "Improve Section"}
          </Button>
        </>
      )}

      {result && (
        <div className="space-y-3">
          <div>
            <div className="text-xs font-medium text-blue-800 mb-1">AI Improved Version:</div>
            <pre className="bg-white border border-blue-100 rounded p-2 text-xs overflow-auto max-h-40 whitespace-pre-wrap">
              {typeof result.improvedContent === "string"
                ? result.improvedContent
                : JSON.stringify(result.improvedContent, null, 2)}
            </pre>
          </div>

          {result.suggestions && result.suggestions.length > 0 && (
            <div>
              <div className="text-xs font-medium text-blue-800">Suggestions:</div>
              <ul className="list-disc pl-4 text-xs text-blue-700 mt-0.5">
                {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}

          {result.warnings && result.warnings.length > 0 && (
            <div>
              <div className="text-xs font-medium text-amber-800">Warnings (review before applying):</div>
              <ul className="list-disc pl-4 text-xs text-amber-700 mt-0.5">
                {result.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <Button onClick={handleApply} size="sm" className="gap-1 bg-emerald-600 hover:bg-emerald-700">
              <Check className="h-3.5 w-3.5" /> Apply Improvement
            </Button>
            <Button onClick={onCancel} variant="outline" size="sm">
              Cancel
            </Button>
            <Button
              onClick={() => onGenerate(customInstruction.trim() || undefined)}
              variant="ghost"
              size="sm"
              disabled={isLoading}
              className="text-blue-600"
            >
              Regenerate
            </Button>
          </div>
        </div>
      )}

      <p className="mt-2 text-[10px] text-blue-600">
        Section AI uses your own Gemini key and sends only the selected section plus limited context for this request.
      </p>
    </div>
  );
}
