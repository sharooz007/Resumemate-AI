import { HomeActionCard } from "@/components/home/HomeActionCard";
import { FilePlus, Upload, KeyRound, FolderOpen } from "lucide-react";

export default function HomePage() {
  return (
    <div className="container py-12 md:py-16">
      {/* Hero / Intro */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium tracking-widest text-zinc-600">
          BROWSER ONLY • NO LOGIN • YOUR KEY
        </div>
        <h1 className="mt-6 text-balance text-5xl font-semibold tracking-tighter text-zinc-950 md:text-6xl">
          Build better resumes.<br />Keep your data private.
        </h1>
        <p className="mt-4 text-balance text-xl text-zinc-600">
          Create or improve your resume using your own free-tier AI API key. 
          Everything stays on your device.
        </p>
      </div>

      {/* Action Cards */}
      <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:mt-14 md:grid-cols-2">
        <HomeActionCard
          icon={FilePlus}
          title="Start from Fresh"
          description="Answer a few guided questions and let the app help you build a clean, professional resume from scratch."
          href="/start-fresh"
          ctaLabel="Create new resume"
        />
        <HomeActionCard
          icon={Upload}
          title="Optimize Resume"
          description="Upload an existing resume (PDF or DOCX) or paste the text. Get AI-powered suggestions and improvements."
          href="/optimize"
          ctaLabel="Upload or paste resume"
        />
        <HomeActionCard
          icon={KeyRound}
          title="AI Setup"
          description="Connect your own Gemini (or future) API key. Your key never leaves your browser and is only used when you request AI help."
          href="/ai-setup"
          ctaLabel="Configure AI"
        />
        <HomeActionCard
          icon={FolderOpen}
          title="Resume Drafts"
          description="View, edit, duplicate, or export your previously saved local drafts. All data lives only on this device."
          href="/drafts"
          ctaLabel="View my drafts"
        />
      </div>

      {/* Important Notices */}
      <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 md:p-7">
        <h2 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase">Important</h2>
        <ul className="mt-3 space-y-2.5 text-[15px] text-zinc-600">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
            <span>
              <strong className="font-medium text-zinc-800">No accounts.</strong> Your resume data and API key (if saved) live only in this browser.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
            <span>
              <strong className="font-medium text-zinc-800">Your key, your cost.</strong> AI uses the free Gemini quota from the key you provide. Limits depend on Google.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-sm text-zinc-500">
          ResumeMate AI is a personal/portfolio project. Nothing is stored on servers except what you explicitly send to Gemini for a single request.
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          Full control: clear your key, drafts, or everything from <strong>AI Setup</strong> or <strong>Drafts</strong> at any time.
        </p>
      </div>
    </div>
  );
}
