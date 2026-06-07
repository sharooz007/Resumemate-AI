"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function EducationForm() {
  const { register, control } = useFormContext<StartFreshFormValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  return (
    <div className="space-y-4">
      {fields.length === 0 && (
        <p className="text-sm text-zinc-500">No education entries yet. Add your degrees below.</p>
      )}

      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-zinc-200 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-zinc-600">Degree / Course *</label>
              <input
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
                placeholder="B.Tech in Computer Science"
                {...register(`education.${index}.degree`)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600">Institution *</label>
              <input
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
                placeholder="Indian Institute of Technology"
                {...register(`education.${index}.institution`)}
              />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
              placeholder="Location (optional)"
              {...register(`education.${index}.location`)}
            />
            <input
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
              placeholder="Start Year"
              {...register(`education.${index}.startYear`)}
            />
            <input
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
              placeholder="End Year or Expected"
              {...register(`education.${index}.endYear`)}
            />
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
              placeholder="CGPA / Percentage (optional)"
              {...register(`education.${index}.score`)}
            />
            <input
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm"
              placeholder="Relevant Coursework (comma separated)"
              {...register(`education.${index}.relevantCoursework`)}
            />
          </div>

          <button
            type="button"
            onClick={() => remove(index)}
            className="mt-3 text-xs text-red-600 hover:underline"
          >
            Remove entry
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          append({
            degree: "",
            institution: "",
            location: "",
            startYear: "",
            endYear: "",
            score: "",
            relevantCoursework: "",
          })
        }
        className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
      >
        + Add Education
      </button>
    </div>
  );
}
