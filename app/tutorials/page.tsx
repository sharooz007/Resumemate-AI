import { PageHeader } from "@/components/layout/PageHeader";
import Link from "next/link";
import { ArrowRight, AlertTriangle, Shield, Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function TutorialsPage() {
  return (
    <div className="container py-10">
      <PageHeader
        title="Tutorials"
        description="Learn how to get a free-tier Gemini API key and connect it to ResumeMate AI. Everything stays on your device."
        backHref="/"
        backLabel="Back to home"
      />

      <div className="mx-auto max-w-3xl space-y-8">
        {/* Before you start */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
            <div>
              <h3 className="font-semibold text-amber-900">Before you start</h3>
              <p className="mt-1 text-sm text-amber-800">
                A regular Google account (or ChatGPT/Claude account) is <strong>not</strong> the same as a Gemini API key. 
                You need a free developer API key from Google AI Studio. The process takes about 2 minutes.
              </p>
            </div>
          </div>
        </div>

        {/* How to get a Gemini API key */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h2 className="text-xl font-semibold tracking-tight">How to get a Gemini API key</h2>
          <p className="mt-2 text-zinc-600">
            Follow these steps to create a free API key. No credit card is required.
          </p>

          <ol className="mt-6 space-y-4 pl-5 text-[15px] text-zinc-700">
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">01</span>
              <span>
                Go to <a 
                  href="https://aistudio.google.com/app/apikey" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-medium text-zinc-900 underline underline-offset-2 hover:text-zinc-700"
                >
                  Google AI Studio
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">02</span>
              <span>Sign in with your Google account (the same one you use for Gmail, etc.).</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">03</span>
              <span>Find the <strong>Create API key</strong> button (usually near the top or in the sidebar).</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">04</span>
              <span>Click <strong>Create API key</strong>. You can choose a new or existing Google Cloud project.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">05</span>
              <span>Copy the generated API key immediately (it will look like a long string starting with AIza...).</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">06</span>
              <span>Return to ResumeMate AI (keep this tab open if you want to come back).</span>
            </li>
          </ol>

          <div className="mt-6 rounded-lg bg-white p-4 text-sm ring-1 ring-inset ring-amber-200">
            <strong className="text-amber-900">Important:</strong> Treat your API key like a password. Do not share it publicly.
          </div>
        </div>

        {/* How to connect the key in ResumeMate AI */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h2 className="text-xl font-semibold tracking-tight">How to connect the key in ResumeMate AI</h2>
          <p className="mt-2 text-zinc-600">Once you have your key, connect it in a few clicks.</p>

          <ol className="mt-6 space-y-4 pl-5 text-[15px] text-zinc-700">
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">07</span>
              <span>Open the <Link href="/ai-setup" className="font-medium underline underline-offset-2">AI Setup</Link> page.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">08</span>
              <span>Paste the key into the <strong>API Key</strong> field.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">09</span>
              <span>Choose a Gemini model (Gemini 1.5 Flash is a good default for most people).</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">10</span>
              <span>Click <strong>Test Connection</strong>. You should see a success message.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">11</span>
              <span>
                (Optional but recommended) Check <strong>Save key on this device</strong> so you don&apos;t have to paste it again.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-medium text-zinc-500 mt-1">12</span>
              <span>Click <strong>Save Settings</strong>.</span>
            </li>
          </ol>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link 
              href="/ai-setup" 
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
            >
              Go to AI Setup <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h2 className="text-xl font-semibold tracking-tight">What if the test connection fails?</h2>
          <p className="mt-2 text-zinc-600">Here are the most common issues and quick fixes:</p>

          <ul className="mt-6 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Invalid API key</strong> — Double-check that you copied the entire key without extra spaces or line breaks. Try creating a new key.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Free limit reached</strong> — You may have hit Google&apos;s daily or per-minute quota. Wait a while or create another free key.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Wrong model selected</strong> — Some models may not be available in all regions or may require different quotas. Try switching to <em>Gemini 1.5 Flash</em>.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Network or browser issue</strong> — Try a different browser, disable extensions, or check your internet connection.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Provider temporarily unavailable</strong> — Google services sometimes have brief outages. Wait a few minutes and try again.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
              <div>
                <strong>Key was cleared</strong> — If you cleared your browser data or used a different device/browser, you&apos;ll need to paste the key again.
              </div>
            </li>
          </ul>
        </div>

        {/* Understanding free-tier limits */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-zinc-600" />
            <h2 className="text-xl font-semibold tracking-tight">Understanding free-tier limits</h2>
          </div>
          <div className="mt-4 space-y-3 text-[15px] text-zinc-700">
            <p>
              Google provides a generous free tier for Gemini API, but it is <strong>not unlimited</strong> and not controlled by ResumeMate AI.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Rate limits (requests per minute) and daily quotas apply.</li>
              <li>Limits can change without notice.</li>
              <li>Heavy usage may require waiting or creating additional free keys.</li>
              <li>Response speed depends on Google&apos;s current load and your chosen model.</li>
            </ul>
            <div className="mt-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
              Free API access, rate limits, speed, and availability are controlled by the AI provider. 
              This app does not guarantee unlimited free AI usage.
            </div>
          </div>
        </div>

        {/* Privacy explanation */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-zinc-600" />
            <h2 className="text-xl font-semibold tracking-tight">Privacy &amp; your data</h2>
          </div>
          <div className="mt-4 space-y-3 text-[15px] text-zinc-700">
            <p>
              Your API key and resume drafts are stored only on this device if you choose to save them.
            </p>
            <p>
              When you use AI features, your resume content is sent to the selected AI provider using your API key.
            </p>
            <p className="text-sm text-zinc-600">
              ResumeMate AI itself never stores your key or your resume content on any server.
            </p>
          </div>
        </div>

        {/* Future providers */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <h2 className="text-xl font-semibold tracking-tight">More providers coming later</h2>
          <p className="mt-2 text-zinc-600">
            We plan to add support for additional free or low-cost options in future updates.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-dashed border-zinc-200 p-4">
              <div className="font-medium">OpenRouter</div>
              <div className="mt-1 text-sm text-zinc-600">Access to many free and low-cost models through one API.</div>
              <div className="mt-2 text-xs font-medium text-zinc-500">Planned</div>
            </div>
            <div className="rounded-xl border border-dashed border-zinc-200 p-4">
              <div className="font-medium">Groq</div>
              <div className="mt-1 text-sm text-zinc-600">Very fast inference for supported open models (free tier available).</div>
              <div className="mt-2 text-xs font-medium text-zinc-500">Planned</div>
            </div>
            <div className="rounded-xl border border-dashed border-zinc-200 p-4">
              <div className="font-medium">Ollama (Local)</div>
              <div className="mt-1 text-sm text-zinc-600">Run models locally on your own machine (advanced users).</div>
              <div className="mt-2 text-xs font-medium text-zinc-500">Planned</div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h3 className="text-lg font-semibold tracking-tight">Ready to try it?</h3>
          <p className="mt-2 text-sm text-zinc-600">
            Once your key is connected you can create or improve resumes with AI assistance.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link 
              href="/ai-setup" 
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-black sm:w-auto"
            >
              Go to AI Setup
            </Link>
            <Link 
              href="/start-fresh" 
              className={buttonVariants({ variant: "outline", className: "w-full sm:w-auto" })}
            >
              Start from Fresh
            </Link>
            <Link 
              href="/optimize" 
              className={buttonVariants({ variant: "outline", className: "w-full sm:w-auto" })}
            >
              Optimize Resume
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
