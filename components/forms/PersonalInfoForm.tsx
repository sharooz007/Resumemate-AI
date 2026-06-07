"use client";

import { useFormContext } from "react-hook-form";
import type { StartFreshFormValues } from "./StartFreshForm";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface PersonalInfoFormProps {
  // Intentionally empty for now - props can be added later
}

export function PersonalInfoForm({}: PersonalInfoFormProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<StartFreshFormValues>();

  const fieldError = (path: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const err: any = errors;
    const parts = path.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = err;
    for (const p of parts) {
      current = current?.[p];
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (current as any)?.message as string | undefined;
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-700">Full Name *</label>
          <input
            type="text"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="John Doe"
            {...register("personalInfo.fullName")}
          />
          {fieldError("personalInfo.fullName") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("personalInfo.fullName")}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-700">Email *</label>
          <input
            type="email"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="john@example.com"
            {...register("personalInfo.email")}
          />
          {fieldError("personalInfo.email") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("personalInfo.email")}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-700">Phone *</label>
          <input
            type="tel"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="+91 98765 43210"
            {...register("personalInfo.phone")}
          />
          {fieldError("personalInfo.phone") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("personalInfo.phone")}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-700">Location *</label>
          <input
            type="text"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="Bangalore, India"
            {...register("personalInfo.location")}
          />
          {fieldError("personalInfo.location") && (
            <p className="mt-1 text-xs text-red-600">{fieldError("personalInfo.location")}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-700">LinkedIn URL</label>
          <input
            type="url"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="https://linkedin.com/in/johndoe"
            {...register("personalInfo.linkedin")}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700">GitHub URL</label>
          <input
            type="url"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="https://github.com/johndoe"
            {...register("personalInfo.github")}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-700">Portfolio URL</label>
          <input
            type="url"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="https://johndoe.dev"
            {...register("personalInfo.portfolio")}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700">Website URL</label>
          <input
            type="url"
            className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            placeholder="https://johndoe.com"
            {...register("personalInfo.website")}
          />
        </div>
      </div>
    </div>
  );
}
