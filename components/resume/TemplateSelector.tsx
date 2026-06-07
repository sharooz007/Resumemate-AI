"use client";

import { TemplateId } from "@/types/resume";

interface TemplateSelectorProps {
  value: TemplateId;
  onChange: (value: TemplateId) => void;
  disabled?: boolean;
}

const templates: { id: TemplateId; label: string; description: string }[] = [
  { id: "ats-simple", label: "ATS Simple", description: "Clean, ATS-friendly" },
  { id: "fresher", label: "Fresher", description: "Education & projects focused" },
  { id: "professional", label: "Professional", description: "Experience & summary focused" },
];

export function TemplateSelector({ value, onChange, disabled }: TemplateSelectorProps) {
  return (
    <div>
      <label className="text-sm font-medium text-zinc-700">Template</label>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {templates.map((tpl) => {
          const isActive = value === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(tpl.id)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                isActive
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
              } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
              title={tpl.description}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>
      <p className="mt-1 text-xs text-zinc-500">
        {templates.find((t) => t.id === value)?.description}
      </p>
    </div>
  );
}
