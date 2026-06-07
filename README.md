# ResumeMate AI

**Browser-only AI resume builder and optimizer.** Create or improve professional resumes using *your own* free-tier Gemini API key. No login, no database, no subscriptions, and no data ever stored on servers.

Everything stays in your browser. Your API key and drafts live only in localStorage. AI features send content to Gemini **only** when you explicitly request it, using the key you provide.

## Key Features

- **Start from Fresh**: Guided multi-section form (personal info, education, experience, projects, skills, etc.)
- **Optimize Resume**: Upload PDF/DOCX or paste text → AI analysis, role tailoring, and rewritten content
- **Full Editor**: Manually edit every section with add/remove support
- **AI Assistance** (your key):
  - Full-draft generation with missing-question follow-ups
  - Section-level "Improve with AI" (summary, experience, projects, skills, etc.)
- **Templates**: ATS Simple, Fresher, and Professional
- **Preview & PDF**: Live preview with font/spacing controls + clean browser print-to-PDF
- **Local Drafts**: Edit, duplicate, export/import JSON, delete — all client-side
- **Privacy Controls**: Clear API key only, drafts only, or everything

## Architecture Principles

- **No login / No accounts**
- **No database**
- **Browser-only user data** (drafts + optional saved API key)
- **Bring your own Gemini API key** — the app owner pays nothing
- All AI calls are explicit, one-shot, and use the key you supply in the browser

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui primitives
- React Hook Form + Zod
- Client-side DOCX parsing (mammoth)
- Browser print-to-PDF
- Gemini API (via user-provided key)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other useful commands:

- `npm run lint`
- `npm run build`

## Deployment

Deploy to **Vercel free tier** (recommended).

**No environment variables are required** for AI functionality. Users provide their own Gemini API key inside the app.

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for complete instructions, including:

- Step-by-step Vercel deployment
- Post-deploy testing checklist
- Common issues and explanations
- Privacy reminder

## Privacy

Your resume drafts and any saved API key exist **only in your browser**. When you use AI features, the relevant content is sent to Google Gemini using *your* key for that single request. The app never stores your data or key on any server.

## Known Limitations

- AI quality, speed, and quotas depend entirely on your Gemini free-tier key and Google's current limits.
- PDF text extraction is unreliable in pure browser environments — the app falls back to manual paste for PDFs.
- Data is lost if you clear browser storage for this site or switch devices/browsers (export as JSON for backup).
- Print-to-PDF quality depends on your browser's print dialog and settings.

## Project Status

This is a personal/portfolio project intended for the owner and friends. It follows strict "no server storage" and "user pays for their own AI" principles.

Contributions that preserve these principles are welcome.

---

Built with care for privacy and simplicity.