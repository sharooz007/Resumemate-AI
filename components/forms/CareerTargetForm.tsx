"use client";

import { useFormContext } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

const experienceLevels = [
  "Fresher",
  "Internship seeker",
  "0–1 years",
  "1–3 years",
  "3+ years",
];

const resumePurposes = [
  "Job application",
  "Internship",
  "Campus placement",
  "Career switch",
  "Freelance profile",
  "Abroad/Gulf job",
];

export function CareerTargetForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<StartFreshFormValues>();

  const fieldError = (path: string) => {
    const parts = path.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = errors as any;
    for (const p of parts) current = current?.[p];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (current as any)?.message as string | undefined;
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-zinc-700">Target Role *</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
          placeholder="Frontend Developer"
          {...register("careerTarget.targetRole")}
        />
        {fieldError("careerTarget.targetRole") && (
          <p className="mt-1 text-xs text-red-600">{fieldError("careerTarget.targetRole")}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-700">Experience Level *</label>
          <select
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            {...register("careerTarget.experienceLevel")}
          >
            {experienceLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-700">Resume Purpose *</label>
          <select
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            {...register("careerTarget.resumePurpose")}
          >
            {resumePurposes.map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700">Industry (optional)</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
          placeholder="SaaS, Fintech, E-commerce"
          {...register("careerTarget.industry")}
        />
      </div>
    </div>
  );
}
