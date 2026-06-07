"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function ExperienceForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "experience" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Add your work experience entries.</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input {...register(`experience.${index}.jobTitle`)} placeholder="Job Title" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`experience.${index}.company`)} placeholder="Company" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input {...register(`experience.${index}.location`)} placeholder="Location" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`experience.${index}.startDate`)} placeholder="Start Date" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`experience.${index}.endDate`)} placeholder="End Date" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" {...register(`experience.${index}.currentlyWorking`)} /> Currently working here
            </label>
          </div>
          <textarea {...register(`experience.${index}.responsibilities`)} placeholder="Key responsibilities (one per line)" className="w-full rounded-md border px-3 py-1.5 text-sm h-16" />
          <textarea {...register(`experience.${index}.achievements`)} placeholder="Achievements (one per line)" className="w-full rounded-md border px-3 py-1.5 text-sm h-16" />
          <input {...register(`experience.${index}.tools`)} placeholder="Tools / Technologies (comma separated)" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ jobTitle: "", company: "" })} className="text-sm font-medium text-zinc-700">+ Add Experience</button>
    </div>
  );
}
