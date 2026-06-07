import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function EmptyDraftState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100">
        <FolderOpen className="h-7 w-7 text-zinc-500" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
        No resume drafts yet
      </h3>
      <p className="mt-2 max-w-md text-[15px] text-zinc-600">
        Start from fresh or optimize an existing resume to create your first draft. All drafts are saved only on this device.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/start-fresh" className={buttonVariants({ variant: "default" })}>
          Start from Fresh
        </Link>
        <Link href="/optimize" className={buttonVariants({ variant: "outline" })}>
          Optimize Resume
        </Link>
      </div>
    </div>
  );
}
