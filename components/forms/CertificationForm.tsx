"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function CertificationForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "certifications" });

  return (
    <div className="space-y-4">
      {fields.length === 0 && <p className="text-sm text-zinc-500">Add relevant certifications (optional).</p>}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4 space-y-3">
          <input {...register(`certifications.${index}.name`)} placeholder="Certificate Name" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input {...register(`certifications.${index}.issuer`)} placeholder="Platform / Issuer" className="rounded-md border px-3 py-1.5 text-sm" />
            <input {...register(`certifications.${index}.completionDate`)} placeholder="Completion Date" className="rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <input {...register(`certifications.${index}.url`)} placeholder="Certificate URL (optional)" className="w-full rounded-md border px-3 py-1.5 text-sm" />
          <button type="button" onClick={() => remove(index)} className="text-xs text-red-600">Remove</button>
        </div>
      ))}

      <button type="button" onClick={() => append({ name: "" })} className="text-sm font-medium text-zinc-700">+ Add Certification</button>
    </div>
  );
}
