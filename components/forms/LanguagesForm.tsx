"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

const proficiencies = ["Native", "Fluent", "Professional", "Intermediate", "Basic"];

export function LanguagesForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "languages" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Add languages you speak (optional).</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-3 items-end rounded-lg border border-zinc-200 p-4">
          <div className="flex-1">
            <input {...register(`languages.${index}.language`)} placeholder="Language" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <div className="w-40">
            <select {...register(`languages.${index}.proficiency`)} className="w-full rounded-md border px-3 py-1.5 text-sm">
              {proficiencies.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600 pb-1">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ language: "", proficiency: "Basic" })} className="text-sm font-medium text-zinc-700">+ Add Language</button>
    </div>
  );
}
