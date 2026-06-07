# ResumeMate AI — Deployment Guide

## Recommended Deployment

**Vercel free tier** (recommended and fully supported).

ResumeMate AI is designed as a pure client-side + serverless API route application. It requires:

- **No database**
- **No authentication service**
- **No payment setup**
- **No Gemini owner API key** (users bring their own free-tier Gemini key)
- **No environment variables for AI features**

User data (drafts and optional saved API keys) lives **only in the browser's localStorage**. The backend API routes receive the user's API key temporarily in the request body for a single AI call and never store or log it.

## How to Deploy

1. Push your code to a GitHub (or GitLab/Bitbucket) repository.

2. Go to [Vercel](https://vercel.com) and sign in (free account is sufficient).

3. Click **"Add New Project"** → Import your repository.

4. **Environment Variables**: Leave this section empty.  
   Do **not** add any `GEMINI_API_KEY` or similar. The app does not use (and must never use) an owner-provided AI key.

5. Click **Deploy**.

6. Once deployed, open the production URL and test the core flows (see Production Testing Checklist below).

## Production Testing Checklist (After Deploy)

- Home page loads with all four action cards and local-only notices.
- AI Setup: Save settings, test connection (with your own key), remove key.
- Start from Fresh: Complete the form, submit, confirm draft is created locally.
- Drafts page: View, edit, preview, duplicate, export, import.
- Editor: Make changes, save, refresh — changes persist.
- AI features (with your own valid Gemini key):
  - Full-draft generation (including missing questions flow).
  - Section-level "Improve with AI".
- Optimize Resume:
  - Upload DOCX (text extraction).
  - Upload PDF (graceful fallback to manual paste).
  - Run AI optimization and confirm analysis + redirect to editor.
- Preview: Switch templates, adjust font/spacing, use browser print → "Save as PDF".
- Privacy: Use DataControls to clear key only, drafts only, and "Clear all local data". Confirm UI updates and data is gone.
- Mobile/tablet: Header, forms, editor, and preview remain usable.
- Refresh the page after any action — local data should survive.

## Common Issues & Explanations

- **"My saved API key disappeared"**  
  This happens when you clear browser data, use private/incognito mode across sessions, or switch devices/browsers. This is expected behavior — the app stores everything locally.

- **Gemini free limit / rate limit errors**  
  The app uses *your* free Gemini API key. Limits are controlled by Google. The app shows clear messages when limits are hit.

- **Test connection fails**  
  Usually caused by an invalid key, wrong model selection, or network issues. Use the Tutorials page for guidance on creating a key.

- **PDF export**  
  Uses the browser's native print dialog ("Save as PDF"). Output quality depends on your browser and print settings. The app hides all UI elements during print.

- **PDF file upload**  
  Pure browser-side PDF text extraction is unreliable without heavy dependencies. The app gracefully falls back and asks the user to paste text manually (DOCX extraction works reliably via mammoth).

- **DOCX extraction**  
  Works fully client-side in the browser.

## Privacy Reminder

> Resume drafts and saved API keys are stored **only in the user's browser**. AI requests send resume content to Gemini **only when the user explicitly clicks an AI action** using the user's own API key. The app owner never sees, stores, or pays for any AI usage.

## Notes for Self-Hosting / Other Platforms

Any platform that supports Next.js (Vercel, Netlify, Cloudflare Pages with appropriate adapter, self-hosted Node, etc.) should work. The app has no server-side persistence requirements.

Do not add any secrets or environment variables for AI functionality. The product architecture deliberately keeps all user data and credentials client-side.