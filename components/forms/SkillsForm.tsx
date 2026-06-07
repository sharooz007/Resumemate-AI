"use client";

import { useFormContext } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

export function SkillsForm() {
  const { register } = useFormContext<StartFreshFormValues>();

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-zinc-700">Technical Skills</label>
        <input
          {...register("skills.technicalSkills")}
          placeholder="JavaScript, React, Node.js, Python (comma separated)"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">Tools / Software</label>
        <input
          {...register("skills.tools")}
          placeholder="Git, Docker, Figma, VS Code"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">Soft Skills</label>
        <input
          {...register("skills.softSkills")}
          placeholder="Communication, Teamwork, Problem Solving"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">Languages</label>
        <input
          {...register("skills.languages")}
          placeholder="English, Hindi, Spanish"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">Industry-specific Skills</label>
        <input
          {...register("skills.industrySkills")}
          placeholder="Agile, SEO, Data Analysis"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
    </div>
  );
}
