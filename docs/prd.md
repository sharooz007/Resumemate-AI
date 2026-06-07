# ResumeMate AI

## SUMMARY

ResumeMate AI is a no-login, browser-only AI resume builder and optimizer. It allows users to create resumes from scratch or improve existing resumes using their own free-tier AI API key. The app stores data locally, avoids server-side resume storage, requires no payment system, and keeps the owner's AI cost at ₹0.

## PRODUCT OVERVIEW

**Working name:** ResumeMate AI.

**Alternative names:** ResumeMate, ResumeCraft AI, FreshResume AI, RoleReady Resume, ResumePilot.

**Core product statement:** ResumeMate AI helps users create, improve, and tailor resumes using their own AI API key, while keeping their data local to their device.

## PROBLEM STATEMENT

Many students, freshers, and early-career job seekers struggle to create strong resumes. Existing resume builder tools often require subscriptions, logins, or paid AI credits. This project aims to provide a simple, free-to-use resume builder for personal use and friends, where users bring their own free-tier AI API key.

## GOALS

### Primary Goals
- Guided resume creation
- Resume upload optimization
- Optional role tailoring
- Missing-detail follow-up questions
- Manual editing
- Preview and PDF download
- Free operation using user-provided API keys
- No login/subscription/server-side storage

### Secondary Goals
- API key tutorials
- Support for multiple providers over time
- Local-only save
- JSON export/import
- Portfolio-worthy UX

## NON-GOALS

MVP excludes:
- Login/signup
- Google auth
- Cloud storage
- Payments/subscriptions
- Admin dashboard
- Public sharing
- Recruiter dashboard
- Job tracking
- Guarantees on free AI
- Guarantees on speed
- Mass-user scaling
- Enterprise security
- Mobile app
- Commercial SaaS features

## TARGET USERS

**Primary users:**
- Students
- Freshers
- Internship seekers
- Early-career job seekers
- Friends/classmates needing resume help
- Technical users comfortable creating API keys

## KEY PRODUCT DECISIONS

- No login
- Browser-only storage
- Bring your own key
- No AI cost for app owner
- No database for MVP
- No payment system

## MAIN FEATURES

- Home page
- AI setup
- Tutorials
- Start from fresh flow
- Optimize resume flow
- Resume editor
- Preview
- PDF export
- Local drafts
- Clear data options

## TEMPLATES

**MVP templates:**
- ATS Simple
- Fresher Template
- Professional Template

## AI REQUIREMENTS

**MVP provider:** Gemini API.

AI must:
- Not invent fake experience, companies, degrees, certifications, or metrics
- Ask missing-detail questions
- Keep content truthful, concise, ATS-friendly
- Return structured JSON where possible

## TECHNICAL REQUIREMENTS

**Recommended stack:**
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Zod

**Other requirements:**
- localStorage/IndexedDB
- PDF and DOCX parsing
- Gemini API
- Browser print-to-PDF
- Deploy on Vercel free tier

## PRIVACY REQUIREMENTS

- No login
- No server-side resume/API key storage
- User-controlled local data
- Clear local data option
- User review of AI output
- Includes notices about provider-side processing policies

## FUNCTIONAL REQUIREMENTS

FR-001 through FR-019 cover:
- No-login access
- AI setup/testing
- Start fresh
- Upload and extract resume text
- Manual paste fallback
- AI analysis/questions/generation/tailoring
- Manual editing
- Preview
- PDF export
- Local drafts
- Clear local data
- JSON export/import

## MVP SCOPE

### Included
- No-login app
- Browser-only storage
- AI setup
- Gemini support/tutorial
- Start fresh and optimize flows
- PDF/DOCX upload
- Paste fallback
- Missing-detail questions
- AI generation/optimization
- Optional target role tailoring
- Editor
- Preview
- PDF download
- Local drafts
- Clear local data
- JSON export/import

### Excluded
- Login
- Database
- Payments
- Admin panel
- Public links
- Cover letters
- LinkedIn optimizer
- Interview prep
- Job tracker
- Multi-provider support
- Advanced analytics

## FUTURE ENHANCEMENTS

**Version 2:**
- OpenRouter
- Groq
- More templates
- Better scoring
- Cover letter
- LinkedIn summary
- Interview questions

**Version 3:**
- Ollama local support
- Offline editing
- Portfolio generation
- Resume comparison
- One-click role variants
- Advanced ATS report

**Version 4:**
- Optional login
- Cloud backup
- Encrypted sync
- Sharing links

## SUCCESS METRICS

Success measured by usability and quality:
- Users can create/improve resumes
- Users can connect API keys
- Users can download professional PDFs
- Users keep data local
- Owner pays ₹0 for AI usage
- Friends can use without confusion
- Project is portfolio-strong

## RISKS AND MITIGATIONS

| Risk | Mitigation |
|------|------------|
| API key setup difficulty | Tutorials |
| Free-limit issues | Clear limits messaging |
| Fake AI output | Strict prompts |
| Local data loss | Local draft backup/export-import |
| Extraction failures | Paste fallback |
| API key privacy concerns | Local-only key storage guidance |

## BUILD PHASES

1. **Phase 1:** Foundation
2. **Phase 2:** AI Setup
3. **Phase 3:** Start Fresh
4. **Phase 4:** Editor and Preview
5. **Phase 5:** Optimize Resume
6. **Phase 6:** Polish

## SUGGESTED FOLDER STRUCTURE

```
app/
├── (routes)/
│   ├── page.tsx                 # Home
│   ├── ai-setup/
│   ├── tutorials/
│   ├── start-fresh/
│   ├── optimize/
│   ├── drafts/
│   ├── editor/[draftId]/
│   └── preview/[draftId]/
├── api/
│   └── ai/
│       └── gemini/
├── components/
├── lib/
│   ├── ai/
│   ├── storage/
│   └── resume/
└── types/
```

## RESUME DATA MODEL

Defines the following TypeScript types for local draft and analysis structure:

- `ResumeDraft`
- `ResumeContent`
- `ResumeAnalysis`
