# Product

## Register

product

## Users

Primary: Students, freshers, internship seekers, and early-career job seekers (often classmates or friends of the builder). They need a professional-looking resume for applications or campus placements but do not want (or cannot afford) subscription resume builders or tools that require accounts and store data in the cloud.

Context when using: On a personal laptop, phone, or library computer. They may be technical enough to create a free Gemini API key but are not power users of complex SaaS. Sessions are short and goal-oriented: get a good PDF quickly, keep everything private.

## Product Purpose

ResumeMate AI is a no-login, browser-only tool that lets people create or optimize resumes using *their own* free-tier Gemini API key. 

Core jobs:
- Guided "Start from Fresh" flow to build a complete, truthful resume.
- Upload/paste existing resume + AI optimization + role tailoring.
- Manual editing in a full editor.
- Multiple clean templates + browser print-to-PDF.
- Local drafts management (edit, preview, duplicate, export/import JSON, delete).
- Clear, explicit privacy and data controls.

Success looks like: A user who has never used a paid resume tool can produce a clean, ATS-friendly PDF they feel confident sending, with full understanding that no data ever left their device except the exact content they chose to send to Google for one AI request.

## Brand Personality

Clear, private, professional, calm, approachable.

Voice: Direct, reassuring, slightly friendly but never cute or salesy. "Your data stays on your device." "Use your own key." "No accounts, no cloud."

It should feel like a trustworthy, well-crafted personal project or internal tool that the user is happy to recommend to a friend.

## Anti-references

- Any SaaS resume builder that requires login, stores resumes server-side, or pushes subscriptions / "pro" features.
- Heavy marketing landing pages with big claims, testimonials carousels, or "AI magic" hype.
- Tools that invent experience/metrics or hide where data goes.
- Overly complex dashboards or "workspace" metaphors for a single-user, single-task flow.
- Generic "modern" AI UIs that feel interchangeable (glassmorphism, heavy gradients, floating action everything).

## Design Principles

1. Local-first transparency — Every major screen and notice must make it obvious that drafts and keys live only in the browser. Privacy is a feature, not a footnote.
2. Clarity and low cognitive load — Forms, editors, and flows are scannable. Primary actions are obvious. Destructive actions are confirmed but not scary. AI features are opt-in and clearly bounded.
3. Consistent, calm product UI — Use the same visual vocabulary (zinc neutrals, Geist, restrained cards, clear buttons) everywhere. States (loading, empty, error, success, disabled) are always present and helpful. No decoration for its own sake.
4. Respect the user's device and attention — Works well on real laptops and common viewports without requiring a perfect desktop. No layout shift on load, no janky motion, respects reduced motion. Touch targets are adequate.
5. Truthful AI assistance — The UI around AI (missing questions, analysis, "improve with AI") must reinforce that the model only suggests; the user is always in control and must review everything.

## Accessibility & Inclusion

- Target WCAG AA.
- All form controls have visible, associated labels.
- Keyboard navigation and focus indicators work everywhere.
- Color is never the only way to convey meaning (icons + text, patterns, etc.).
- Destructive actions use both color and clear labeling + confirmation.
- Loading and async states are announced appropriately (aria-busy, live regions where helpful).
- Reduced motion respected.
- Text remains readable at normal zoom; line lengths reasonable for prose.