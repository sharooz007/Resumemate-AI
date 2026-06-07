"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StartFreshForm } from "@/components/forms/StartFreshForm";

export default function StartFromFreshPage() {
  return (
    <div className="container py-10">
      <PageHeader
        title="Start from Fresh"
        description="Fill out the sections below to create your first resume draft. Your progress is saved locally as you type. No AI is used yet."
        backHref="/"
        backLabel="Back to home"
      />

      <div className="mx-auto max-w-4xl">
        <StartFreshForm />
      </div>
    </div>
  );
}
