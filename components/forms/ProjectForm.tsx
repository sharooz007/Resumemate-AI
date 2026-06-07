"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function ProjectForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "projects" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Add personal or academic projects. Strongly recommended.</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4 space-y-3">
          <input {...register(`projects.${index}.name`)} placeholder="Project Name *" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <textarea {...register(`projects.${index}.description`)} placeholder="Short description" className="w-full h-14 rounded-md border px-3 py-1.5 text-sm" />
          <input {...register(`projects.${index}.problemSolved`)} placeholder="Problem solved" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input {...register(`projects.${index}.userRole`)} placeholder="Your role" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`projects.${index}.technologies`)} placeholder="Technologies (comma separated)" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <textarea {...register(`projects.${index}.features`)} placeholder="Key features (one per line)" className="w-full h-14 rounded-md border px-3 py-1.5 text-sm" />
          <input {...register(`projects.${index}.result`)} placeholder="Result / Impact" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input {...register(`projects.${index}.githubLink`)} placeholder="GitHub link" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`projects.${index}.liveLink`)} placeholder="Live link" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ name: "" })} className="text-sm font-medium text-zinc-700">+ Add Project</button>
    </div>
  );
}
