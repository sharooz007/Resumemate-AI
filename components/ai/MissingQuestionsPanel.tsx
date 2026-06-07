"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface MissingQuestionsPanelProps {
  questions: string[];
  onAnswersSubmit: (answers: Record<string, string>) => void;
  isLoading?: boolean;
  onCancel?: () => void;
}

export function MissingQuestionsPanel({
  questions,
  onAnswersSubmit,
  isLoading = false,
  onCancel,
}: MissingQuestionsPanelProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswerChange = (question: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
  };

  const handleSubmit = () => {
    onAnswersSubmit(answers);
  };

  if (!questions || questions.length === 0) return null;

  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <h3 className="text-lg font-semibold tracking-tight text-blue-900">
        AI has a few questions to improve your resume
      </h3>
      <p className="mt-1 text-sm text-blue-800">
        Answering these will help produce a better result. You can skip some if you prefer.
      </p>

      <div className="mt-4 space-y-4">
        {questions.map((question, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-blue-900 mb-1">
              {question}
            </label>
            <textarea
              value={answers[question] || ""}
              onChange={(e) => handleAnswerChange(question, e.target.value)}
              className="w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
              rows={2}
              placeholder="Your answer (optional)..."
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isLoading ? "Generating final..." : "Generate Final Resume"}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={isLoading}>
            Skip and keep current
          </Button>
        )}
      </div>

      <p className="mt-2 text-xs text-blue-700">
        Your answers are used only for this generation request and are not stored.
      </p>
    </div>
  );
}
