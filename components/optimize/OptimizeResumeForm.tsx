"use client";

import React from 'react';

interface OptimizeResumeFormProps {
  targetRole: string;
  onTargetRoleChange: (value: string) => void;
  jobDescription: string;
  onJobDescriptionChange: (value: string) => void;
  disabled?: boolean;
}

export function OptimizeResumeForm({
  targetRole,
  onTargetRoleChange,
  jobDescription,
  onJobDescriptionChange,
  disabled = false,
}: OptimizeResumeFormProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700">
          Target Role (optional)
        </label>
        <input
          type="text"
          value={targetRole}
          onChange={(e) => onTargetRoleChange(e.target.value)}
          disabled={disabled}
          placeholder="e.g. Software Engineer, Marketing Manager"
          className="block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 disabled:bg-zinc-100"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700">
          Job Description / Keywords (optional)
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          disabled={disabled}
          rows={4}
          placeholder="Paste the target job description here to help tailor the optimization..."
          className="block w-full resize-y rounded-lg border border-zinc-200 bg-white p-3 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 disabled:bg-zinc-100"
        />
      </div>
    </div>
  );
}
