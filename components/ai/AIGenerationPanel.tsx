"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";

interface AIGenerationPanelProps {
  onGenerate: () => void;
  isGenerating: boolean;
  hasUnsavedChanges?: boolean;
  hasApiKey?: boolean;
  onGoToAISetup?: () => void;
}

export function AIGenerationPanel({
  onGenerate,
  isGenerating,
  hasUnsavedChanges = false,
  hasApiKey = true,
  onGoToAISetup,
}: AIGenerationPanelProps) {
  if (!hasApiKey) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 text-amber-600" />
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900">AI Improvement Available</h3>
            <p className="mt-1 text-sm text-amber-800">
              To use AI to improve your draft, you need to connect your own Gemini API key first.
            </p>
            <p className="mt-2 text-xs text-amber-700">
              Your key and resume data stay on your device.
            </p>
            <Button
              onClick={onGoToAISetup}
              variant="outline"
              className="mt-4 border-amber-300 text-amber-800 hover:bg-amber-100"
            >
              Go to AI Setup
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <div className="flex items-start gap-3">
        <Sparkles className="mt-0.5 h-5 w-5 text-blue-600" />
        <div className="flex-1">
          <h3 className="font-semibold text-blue-900">Improve with AI</h3>
          <p className="mt-1 text-sm text-blue-800">
            Use your connected Gemini API key to professionally rewrite and enhance this draft.
          </p>
          <p className="mt-2 text-xs text-blue-700">
            AI will analyze your content and return improved sections, suggestions, and any missing questions.
          </p>

          {hasUnsavedChanges && (
            <p className="mt-2 text-xs font-medium text-amber-700">
              You have unsaved changes. They will be included in the AI request.
            </p>
          )}

          <Button
            onClick={onGenerate}
            disabled={isGenerating}
            className="mt-4 bg-blue-600 hover:bg-blue-700 gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating with AI...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate with AI
              </>
            )}
          </Button>

          <p className="mt-3 text-[10px] text-blue-600">
            Your resume content is sent to Gemini using your API key for this request only. Nothing is stored on our servers.
          </p>
        </div>
      </div>
    </div>
  );
}
