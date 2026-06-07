"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function AchievementForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "achievements" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Highlight notable achievements (optional).</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4 space-y-3">
          <input {...register(`achievements.${index}.title`)} placeholder="Achievement Title" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <textarea {...register(`achievements.${index}.description`)} placeholder="Brief description" className="w-full h-14 rounded-md border px-3 py-1.5 text-sm" />
          <input {...register(`achievements.${index}.date`)} placeholder="Date or Year" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ title: "" })} className="text-sm font-medium text-zinc-700">+ Add Achievement</button>
    </div>
  );
}
