"use client";

import Link from "next/link";
import { FileText, Settings, BookOpen, FolderOpen } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container flex h-16 items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight sm:text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
              <FileText className="h-4 w-4" />
            </div>
            <span className="hidden sm:inline">ResumeMate</span>
            <span className="sm:hidden">RM</span>
          </Link>
          <span className="hidden sm:inline rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium tracking-widest text-zinc-500">
            AI
          </span>
        </div>

        <nav className="flex items-center gap-0.5 sm:gap-1 text-sm font-medium">
          <Link
            href="/ai-setup"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:px-3 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            aria-label="AI Setup"
          >
            <Settings className="h-4 w-4" />
            <span className="hidden md:inline">AI Setup</span>
          </Link>
          <Link
            href="/tutorials"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:px-3 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            aria-label="Tutorials"
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden md:inline">Tutorials</span>
          </Link>
          <Link
            href="/drafts"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:px-3 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            aria-label="Drafts"
          >
            <FolderOpen className="h-4 w-4" />
            <span className="hidden md:inline">Drafts</span>
          </Link>

          <div className="mx-1 h-5 w-px bg-zinc-200" aria-hidden="true" />

          <Link
            href="/start-fresh"
            className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 active:bg-black sm:px-4"
          >
            <span className="hidden sm:inline">Start from Fresh</span>
            <span className="sm:hidden">New resume</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
