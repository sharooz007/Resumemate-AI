"use client";

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from "@/components/layout/PageHeader";
import Link from "next/link";
import { ResumeUploadBox } from "@/components/optimize/ResumeUploadBox";
import { OptimizeResumeForm } from "@/components/optimize/OptimizeResumeForm";
import { parseResume, ParseResult } from "@/lib/resume/parseResume";
import { Button, buttonVariants } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { ResumeAnalysisPanel } from "@/components/resume/ResumeAnalysisPanel";
import { MissingOptimizationQuestions } from "@/components/optimize/MissingOptimizationQuestions";
import { getAISettings, getSavedApiKey } from "@/lib/storage/aiSettingsStorage";
import { createDraftFromContent, updateDraft } from "@/lib/storage/resumeDraftStorage";
import { ResumeContent } from "@/types/resume";
import { OptimizeResumeOutput } from "@/lib/ai/aiTypes";

export default function OptimizePage() {
  const [extractedText, setExtractedText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [parseWarning, setParseWarning] = useState<string | undefined>(undefined);
  const [parseError, setParseError] = useState<string | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState(false);

  // Phase 13 AI Optimization state
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizeResumeOutput | null>(null);
  const [aiMissingQuestions, setAiMissingQuestions] = useState<string[]>([]);
  const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [aiWarnings, setAiWarnings] = useState<string[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<OptimizeResumeOutput["analysis"] | null>(null);
  const [aiRoleMatch, setAiRoleMatch] = useState<OptimizeResumeOutput["roleMatch"] | null>(null);

  const router = useRouter();

  const handleFileSelected = useCallback(async (file: File) => {
    setParseError(undefined);
    setParseWarning(undefined);
    setIsProcessing(true);

    try {
      const result: ParseResult = await parseResume(file);

      if (result.error) {
        setParseError(result.error);
        setExtractedText("");
      } else {
        setExtractedText(result.text || "");
        if (result.warning) {
          setParseWarning(result.warning);
        }
      }
    } catch {
      setParseError("We could not read this resume file properly. Please paste the resume text manually.");
      setExtractedText("");
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handlePasteChange = (value: string) => {
    setExtractedText(value);
    // Clear previous parse messages when user manually edits/pastes
    if (parseWarning || parseError) {
      setParseWarning(undefined);
      setParseError(undefined);
    }
  };

  const handleClear = () => {
    setExtractedText("");
    setTargetRole("");
    setJobDescription("");
    setParseWarning(undefined);
    setParseError(undefined);
    setOptimizationResult(null);
    setAiMissingQuestions([]);
    setAiAnswers({});
    setAiSuggestions([]);
    setAiWarnings([]);
    setAiAnalysis(null);
    setAiRoleMatch(null);
  };

  const hasContent = extractedText.trim().length > 0;

  const handleOptimizeWithAI = async (useAnswers = false) => {
    const rawText = extractedText.trim();
    if (!rawText || rawText.length < 50) {
      setParseError("Please provide more resume text (at least 50 characters) before optimizing.");
      return;
    }

    const savedKey = getSavedApiKey();
    if (!savedKey) {
      setParseError("No API key found. Please go to AI Setup to connect your Gemini key.");
      return;
    }

    setIsOptimizing(true);
    setParseError(undefined);
    setParseWarning(undefined);

    try {
      const settings = getAISettings();
      const model = settings.model || "gemini-1.5-flash";

      const payload = {
        apiKey: savedKey,
        model,
        rawResumeText: rawText,
        targetRole: targetRole.trim() || undefined,
        jobDescription: jobDescription.trim() || undefined,
        missingQuestionAnswers: useAnswers ? aiAnswers : undefined,
      };

      const res = await fetch("/api/ai/gemini/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "AI optimization failed.");
      }

      const { resumeContent, analysis, roleMatch, missingQuestions = [], suggestions = [], warnings = [] } = data;

      setOptimizationResult(data);
      setAiMissingQuestions(missingQuestions);
      setAiSuggestions(suggestions);
      setAiWarnings(warnings);
      setAiAnalysis(analysis);
      setAiRoleMatch(roleMatch);

      if (missingQuestions.length > 0 && !useAnswers) {
        setAiAnswers({});
        // Show questions, user will re-submit
      } else {
        // Proceed to create draft
        if (resumeContent && Object.keys(resumeContent).length > 0) {
          const title = targetRole.trim() 
            ? `${targetRole.trim()} Optimized Resume` 
            : "Optimized Resume";

          const draft = createDraftFromContent(resumeContent as ResumeContent, {
            title,
            targetRole: targetRole.trim() || undefined,
            purpose: "Resume optimization",
            templateId: "ats-simple",
            source: "optimized",
          });

          if (draft) {
            // Attach analysis if the type supports it (ResumeDraft has aiAnalysis?)
            if (analysis) {
              updateDraft(draft.id, { aiAnalysis: analysis });
            }

            // Redirect to editor
            router.push(`/editor/${draft.id}`);
          } else {
            throw new Error("Failed to create local draft from optimized content.");
          }
        } else {
          throw new Error("AI did not return usable resume content.");
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Optimization failed. Check your API key and try again.";
      setParseError(msg);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleMissingAnswersSubmit = (answers: Record<string, string>) => {
    setAiAnswers(answers);
    handleOptimizeWithAI(true);
  };

  return (
    <div className="container py-10">
      <PageHeader
        title="Optimize Resume"
        description="Upload a PDF or DOCX resume, or paste your existing text. Review and edit the extracted content, then add optional targeting details."
        backHref="/"
        backLabel="Back to home"
      />

      <div className="mx-auto max-w-3xl space-y-6">
        {/* Upload Section */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h3 className="mb-4 text-lg font-semibold tracking-tight">Upload your resume</h3>

          <ResumeUploadBox
            onFileSelected={handleFileSelected}
            disabled={isProcessing}
            maxSizeMB={5}
          />

          <div className="my-6">
            <div className="mb-2 text-sm font-medium text-zinc-700">Or paste resume text manually</div>
            <textarea
              value={extractedText}
              onChange={(e) => handlePasteChange(e.target.value)}
              disabled={isProcessing}
              rows={8}
              className="block w-full resize-y rounded-lg border border-zinc-200 bg-white p-4 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
              placeholder="Paste your current resume content here..."
            />
          </div>

          {(parseError || parseWarning) && (
            <div className={`mb-4 rounded-lg border p-4 text-sm ${parseError ? 'border-red-200 bg-red-50 text-red-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
              {parseError || parseWarning}
            </div>
          )}

          {isProcessing && (
            <div className="mb-3 flex items-center gap-2 text-sm text-blue-700">
              <Loader2 className="h-4 w-4 animate-spin" />
              Reading file…
            </div>
          )}

          <div className="flex justify-end">
            <Button variant="outline" onClick={handleClear} disabled={isProcessing || !hasContent}>
              Clear
            </Button>
          </div>
        </div>

        {/* Target & Job Info */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h3 className="mb-4 text-lg font-semibold tracking-tight">Target details (optional)</h3>
          <OptimizeResumeForm
            targetRole={targetRole}
            onTargetRoleChange={setTargetRole}
            jobDescription={jobDescription}
            onJobDescriptionChange={setJobDescription}
            disabled={isProcessing}
          />
        </div>

        {/* AI Analysis (Phase 13) */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h3 className="mb-3 text-lg font-semibold tracking-tight">AI Optimization</h3>

          <div className="mb-4 text-sm text-zinc-600">
            Review your extracted text and targeting details above, then optimize with AI using your own Gemini key.
          </div>

          <Button
            onClick={() => handleOptimizeWithAI(false)}
            disabled={isOptimizing || !hasContent || isProcessing}
            className="w-full sm:w-auto mb-4 gap-2"
          >
            {isOptimizing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Optimizing with AI...
              </>
            ) : (
              "Analyze with AI / Optimize Resume"
            )}
          </Button>

          {parseError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              {parseError}
            </div>
          )}

          {/* Analysis Display */}
          {optimizationResult && aiAnalysis && (
            <div className="mt-6">
              <ResumeAnalysisPanel
                analysis={aiAnalysis}
                roleMatch={aiRoleMatch || undefined}
                suggestions={aiSuggestions}
                warnings={aiWarnings}
              />
            </div>
          )}

          {/* Missing Questions Flow */}
          {aiMissingQuestions.length > 0 && (
            <div className="mt-6">
              <MissingOptimizationQuestions
                questions={aiMissingQuestions}
                onAnswersSubmit={handleMissingAnswersSubmit}
                isLoading={isOptimizing}
              />
            </div>
          )}

          <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
            <strong>Privacy note:</strong> Files are processed in your browser for this step. They are not uploaded or stored.
            AI analysis will use your own API key in the next step.
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            AI will optimize this resume using your own Gemini API key. Your resume text is sent to Gemini only for this request.
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <Link href="/ai-setup" className={buttonVariants({ variant: "outline" })}>
            Go to AI Setup
          </Link>
          <Link href="/drafts" className={buttonVariants({ variant: "outline" })}>
            View Drafts
          </Link>
        </div>
      </div>
    </div>
  );
}
