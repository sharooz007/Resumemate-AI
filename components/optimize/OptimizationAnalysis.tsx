"use client";

import { OptimizeResumeOutput } from "@/lib/ai/aiTypes";

interface OptimizationAnalysisProps {
  analysis: OptimizeResumeOutput["analysis"];
  roleMatch?: OptimizeResumeOutput["roleMatch"];
  suggestions: string[];
  warnings: string[];
}

export function OptimizationAnalysis({ analysis, roleMatch, suggestions, warnings }: OptimizationAnalysisProps) {
  const hasAnalysis = analysis && (analysis.overallScore !== undefined || (analysis.strengths && analysis.strengths.length > 0) || (analysis.weaknesses && analysis.weaknesses.length > 0));

  if (!hasAnalysis && suggestions.length === 0 && warnings.length === 0 && !roleMatch) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 space-y-4">
      <h3 className="text-lg font-semibold tracking-tight text-blue-900">AI Optimization Analysis</h3>

      {analysis?.overallScore !== undefined && (
        <div>
          <div className="text-sm font-medium text-blue-800">Overall Score</div>
          <div className="text-3xl font-bold text-blue-900">{analysis.overallScore}<span className="text-base font-normal">/100</span></div>
        </div>
      )}

      {analysis?.strengths && analysis.strengths.length > 0 && (
        <div>
          <div className="text-sm font-medium text-emerald-700">Strengths</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-emerald-800 space-y-0.5">
            {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {analysis?.weaknesses && analysis.weaknesses.length > 0 && (
        <div>
          <div className="text-sm font-medium text-red-700">Weaknesses</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-red-800 space-y-0.5">
            {analysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
          </ul>
        </div>
      )}

      {roleMatch && (roleMatch.score !== undefined || (roleMatch.matchingSkills && roleMatch.matchingSkills.length > 0) || (roleMatch.missingSkills && roleMatch.missingSkills.length > 0)) && (
        <div>
          <div className="text-sm font-medium text-blue-800">Role Match {roleMatch.targetRole && `(${roleMatch.targetRole})`}</div>
          {roleMatch.score !== undefined && <div className="text-xl font-semibold text-blue-900">{roleMatch.score}<span className="text-sm font-normal">/100</span></div>}
          {roleMatch.matchingSkills && roleMatch.matchingSkills.length > 0 && (
            <div className="mt-1 text-xs">Matching: {roleMatch.matchingSkills.join(", ")}</div>
          )}
          {roleMatch.missingSkills && roleMatch.missingSkills.length > 0 && (
            <div className="text-xs text-amber-700">Missing skills: {roleMatch.missingSkills.join(", ")}</div>
          )}
        </div>
      )}

      {suggestions.length > 0 && (
        <div>
          <div className="text-sm font-medium text-blue-800">Suggestions</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-blue-700 space-y-0.5">
            {suggestions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {warnings.length > 0 && (
        <div>
          <div className="text-sm font-medium text-amber-800">Warnings</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-amber-700 space-y-0.5">
            {warnings.map((w, i) => <li key={i}>{w}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
