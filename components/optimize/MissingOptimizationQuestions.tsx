"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface MissingOptimizationQuestionsProps {
  questions: string[];
  onAnswersSubmit: (answers: Record<string, string>) => void;
  isLoading?: boolean;
}

export function MissingOptimizationQuestions({ questions, onAnswersSubmit, isLoading = false }: MissingOptimizationQuestionsProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleChange = (q: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [q]: value }));
  };

  const handleSubmit = () => {
    onAnswersSubmit(answers);
  };

  if (!questions || questions.length === 0) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
      <h3 className="text-lg font-semibold tracking-tight text-amber-900">AI has questions to improve the optimization</h3>
      <p className="mt-1 text-sm text-amber-800">Providing answers will help produce a better tailored result.</p>

      <div className="mt-4 space-y-4">
        {questions.map((q, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-amber-900 mb-1">{q}</label>
            <textarea
              value={answers[q] || ""}
              onChange={(e) => handleChange(q, e.target.value)}
              className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              rows={2}
              placeholder="Your answer..."
            />
          </div>
        ))}
      </div>

      <Button
        onClick={handleSubmit}
        disabled={isLoading}
        className="mt-4 bg-amber-600 hover:bg-amber-700"
      >
        {isLoading ? "Optimizing..." : "Generate Optimized Resume"}
      </Button>
    </div>
  );
}
