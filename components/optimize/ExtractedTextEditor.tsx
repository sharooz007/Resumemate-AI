"use client";

import React from 'react';

interface ExtractedTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  warning?: string;
  disabled?: boolean;
}

export function ExtractedTextEditor({ value, onChange, warning, disabled = false }: ExtractedTextEditorProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-700">
        Extracted / Pasted Resume Text
        <span className="ml-1 text-xs text-zinc-500">(edit as needed)</span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        rows={12}
        className="block w-full resize-y rounded-lg border border-zinc-200 bg-white p-4 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 disabled:bg-zinc-100"
        placeholder="Your resume text will appear here after upload or you can paste it directly..."
      />

      {warning && (
        <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {warning}
        </div>
      )}
    </div>
  );
}
