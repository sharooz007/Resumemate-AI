"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function InternshipForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "internships" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Add internship experiences (optional but recommended for freshers).</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input {...register(`internships.${index}.role`)} placeholder="Internship Role" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`internships.${index}.company`)} placeholder="Company" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <input {...register(`internships.${index}.duration`)} placeholder="Duration (e.g. May 2024 - Jul 2024)" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <textarea {...register(`internships.${index}.workDone`)} placeholder="What you worked on (one per line)" className="w-full h-16 rounded-md border px-3 py-1.5 text-sm" />
          <input {...register(`internships.${index}.skillsUsed`)} placeholder="Skills used (comma separated)" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <input {...register(`internships.${index}.result`)} placeholder="Outcome / Result" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ role: "", company: "" })} className="text-sm font-medium text-zinc-700">+ Add Internship</button>
    </div>
  );
}
