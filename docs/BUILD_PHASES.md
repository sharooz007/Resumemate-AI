# ResumeMate AI — Build Phases

## Project Summary

ResumeMate AI is a no-login, browser-only AI resume builder and optimizer.

Users can:

- Create a resume from scratch using guided questions.
- Upload an existing resume and optimize it.
- Optionally tailor a resume for a target role or job description.
- Use their own AI API key.
- Save drafts locally on their device.
- Download the final resume as a PDF.

This project is not a commercial SaaS. It is a personal/portfolio project intended for the owner and friends.

## Absolute Product Rules

These rules must be followed throughout the project.

### Do Not Add
- No login
- No signup
- No Google authentication
- No database
- No payments
- No subscription plans
- No admin panel
- No server-side resume storage
- No server-side API key storage
- No public resume sharing
- No mass-user SaaS features

### Must Follow
- User data must stay browser-only.
- Resume drafts must be saved locally.
- API keys must be saved only on the user’s device if the user chooses to save them.
- Backend API routes may receive API keys temporarily for a request but must never store or log them.
- AI generation must use the user’s own API key.
- AI must not invent fake experience, companies, degrees, certifications, achievements, or numbers.
- If important information is missing, AI should ask follow-up questions instead of inventing details.
- The app must remain simple, clean, and modular.

## Tech Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Zod
- localStorage for MVP settings and small data
- IndexedDB later if needed for larger resume drafts
- Gemini API for MVP AI provider
- Browser print-to-PDF for MVP PDF export

**Optional later:**
- OpenRouter
- Groq
- Ollama local AI
- React PDF or Puppeteer for improved PDF export

## Main Routes

Create these routes:

- `/`
- `/ai-setup`
- `/tutorials`
- `/start-fresh`
- `/optimize`
- `/drafts`
- `/editor/[draftId]`
- `/preview/[draftId]`

## Recommended Folder Structure

```
app/
  page.tsx
  layout.tsx
  ai-setup/
    page.tsx
  tutorials/
    page.tsx
  start-fresh/
    page.tsx
  optimize/
    page.tsx
  drafts/
    page.tsx
  editor/
    [draftId]/
      page.tsx
  preview/
    [draftId]/
      page.tsx
  api/
    ai/
      gemini/
        test/
          route.ts
        generate/
          route.ts
        optimize/
          route.ts

components/
  layout/
    AppHeader.tsx
    AppShell.tsx
    PageHeader.tsx
  ui/
  home/
    HomeActionCard.tsx
  ai/
    AIProviderForm.tsx
    TestConnectionButton.tsx
  forms/
    PersonalInfoForm.tsx
    CareerTargetForm.tsx
    EducationForm.tsx
    ExperienceForm.tsx
    InternshipForm.tsx
    ProjectForm.tsx
    SkillsForm.tsx
    CertificationForm.tsx
    AchievementForm.tsx
    LanguagesForm.tsx
  resume/
    ResumeEditor.tsx
    ResumePreview.tsx
    ResumeTemplateATSSimple.tsx
    ResumeTemplateFresher.tsx
    ResumeTemplateProfessional.tsx
    TemplateSelector.tsx
    PdfToolbar.tsx
  drafts/
    DraftCard.tsx
    DraftList.tsx
    EmptyDraftState.tsx

lib/
  ai/
    providers/
      gemini.ts
    prompts/
      generateResume.ts
      optimizeResume.ts
      missingQuestions.ts
      improveSection.ts
    aiTypes.ts
  storage/
    localStorage.ts
    aiSettingsStorage.ts
    resumeDraftStorage.ts
  resume/
    resumeSchema.ts
    resumeDefaults.ts
    resumeUtils.ts
    exportJson.ts
    importJson.ts
    parseResume.ts
    pdfUtils.ts
  utils.ts

types/
  resume.ts
  ai.ts
  storage.ts
```

## Phase 1 — Project Foundation

### Goal
Set up the Next.js project foundation with clean structure, styling, and core pages.

### Tasks
- Create a Next.js App Router project.
- Enable TypeScript.
- Enable Tailwind CSS.
- Set up shadcn/ui.
- Create base folder structure.
- Create shared app layout.
- Create navigation.
- Create placeholder pages.
- Add clean global styles.
- Add basic responsive layout.

### Required Pages
Create placeholder pages for:
- `/`
- `/ai-setup`
- `/tutorials`
- `/start-fresh`
- `/optimize`
- `/drafts`
- `/editor/[draftId]`
- `/preview/[draftId]`

### Home Page Requirements
The home page should have four main action cards:
- Start from Fresh
- Optimize Resume
- AI Setup
- Resume Drafts

Each card should have:
- Title
- Short description
- CTA button
- Link to corresponding page

### Required Notices
Add these notices on the home page:
- This app does not use accounts. Your resume data and API key are stored only on this device.
- AI features use your own API key. Free limits, speed, quality, and availability depend on your selected AI provider.

### Completion Criteria
- Project runs successfully.
- All routes exist.
- Navigation works.
- No login/database/payment code exists.
- Lint/build passes.

## Phase 2 — Core Types and Local Storage

### Goal
Create the local data model and storage utilities.

### Tasks
- Define TypeScript resume types.
- Define AI settings types.
- Define resume draft type.
- Create localStorage helpers.
- Create draft CRUD functions.
- Create AI settings storage functions.
- Create export/import JSON utilities.

### Required Resume Types
Create types for:
- `ResumeDraft`
- `ResumeContent`
- `PersonalInfo`
- `CareerTarget`
- `EducationItem`
- `ExperienceItem`
- `InternshipItem`
- `ProjectItem`
- `SkillGroup`
- `CertificationItem`
- `AchievementItem`
- `LanguageItem`
- `ResumeAnalysis`
- `AISettings`

### Required Draft Functions
Create:
- `getDrafts()`
- `getDraftById(id)`
- `saveDraft(draft)`
- `updateDraft(id, updates)`
- `deleteDraft(id)`
- `duplicateDraft(id)`
- `clearAllDrafts()`
- `exportDraftAsJson(id)`
- `importDraftFromJson(file)`

### Required AI Settings Functions
Create:
- `getAISettings()`
- `saveAISettings(settings)`
- `clearAISettings()`
- `getSavedApiKey()`
- `clearSavedApiKey()`

### Storage Rules
- Use localStorage for MVP.
- Do not use a database.
- Do not store anything server-side.
- Do not send local data anywhere unless the user clicks an AI action.

### Completion Criteria
- Types are centralized.
- Storage utilities are reusable.
- Drafts can be created, updated, deleted, exported, and imported.
- No backend storage is created.

## Phase 3 — Drafts Page

### Goal
Build the local resume drafts page.

### Tasks
- Load drafts from localStorage.
- Show list of saved drafts.
- Add empty state.
- Add draft card component.
- Add edit/open button.
- Add preview button.
- Add duplicate button.
- Add delete button with confirmation.
- Add export JSON button.
- Add import JSON button.
- Add clear all drafts button with confirmation.

### Draft Card Fields
Each draft card should show:
- Resume title
- Target role
- Template name
- Last updated date
- Creation source: Start Fresh or Optimize Resume
- Actions

### Empty State
If there are no drafts, show:
> No resume drafts yet. Start from fresh or optimize an existing resume to create your first draft.

### Completion Criteria
- Drafts page works without login.
- Draft actions work locally.
- Export/import JSON works.
- No data is stored server-side.

## Phase 4 — Start from Fresh Flow

### Goal
Build the guided resume creation form.

### Tasks
- Create multi-section form using React Hook Form.
- Add Zod validation.
- Create separate form components for each section.
- Allow adding multiple education items.
- Allow adding multiple experience items.
- Allow adding multiple internship items.
- Allow adding multiple project items.
- Allow adding multiple certifications.
- Allow adding multiple achievements.
- Save progress locally.
- On submit, create a `ResumeDraft`.
- Redirect to editor page.

### Form Sections

**1. Personal Details**
Fields:
- Full name
- Email
- Phone
- Location
- LinkedIn URL
- GitHub URL
- Portfolio URL
- Website URL

**2. Career Target**
Fields:
- Target role
- Experience level
- Resume purpose
- Industry

Experience level options:
- Fresher
- Internship seeker
- 0–1 years
- 1–3 years
- 3+ years

Resume purpose options:
- Job application
- Internship
- Campus placement
- Career switch
- Freelance profile
- Abroad/Gulf job

**3. Education**
Fields:
- Degree/course
- Institution
- Location
- Start year
- End year
- CGPA/percentage
- Relevant coursework

**4. Work Experience**
Fields:
- Job title
- Company
- Location
- Start date
- End date
- Currently working
- Responsibilities
- Achievements
- Tools/technologies used

**5. Internships**
Fields:
- Role
- Company
- Duration
- Work done
- Skills used
- Result/output

**6. Projects**
Fields:
- Project name
- Description
- Problem solved
- User’s role
- Technologies/tools used
- Features built
- Result/output
- GitHub link
- Live link

**7. Skills**
Fields:
- Technical skills
- Tools/software
- Soft skills
- Languages
- Industry-specific skills

**8. Certifications**
Fields:
- Certificate name
- Platform/institute
- Completion date
- Certificate URL

**9. Achievements**
Fields:
- Achievement title
- Description
- Date/year

**10. Languages**
Fields:
- Language
- Proficiency level

### MVP Behavior
For this phase, do not use AI yet.

On submit:
- Convert form data into `ResumeContent`.
- Create a local draft.
- Save draft to localStorage.
- Redirect to `/editor/[draftId]`.

### Completion Criteria
- User can create a resume draft without AI.
- Draft saves locally.
- Refresh does not lose saved draft.
- User is redirected to editor.

## Phase 5 — Resume Editor

### Goal
Build a manual resume editor.

### Tasks
- Load draft by draftId.
- Display editable sections.
- Allow editing personal details.
- Allow editing summary.
- Allow editing education.
- Allow editing experience.
- Allow editing internships.
- Allow editing projects.
- Allow editing skills.
- Allow editing certifications.
- Allow editing achievements.
- Allow editing languages.
- Allow adding/removing items.
- Allow adding/removing bullet points.
- Save changes locally.
- Add unsaved changes indicator.
- Add save confirmation.

### Editor Requirements
The editor should include:
- Resume title field
- Target role field
- Template selector
- Section editing areas
- Save button
- Preview button
- Back to drafts button

### No AI Yet
Do not add AI buttons in this phase unless as disabled placeholders.

### Completion Criteria
- User can edit full resume manually.
- Changes persist locally.
- User can navigate to preview.
- No AI is required for the editor to work.

## Phase 6 — Resume Templates and Preview

### Goal
Create resume preview and templates.

### Tasks
- Create `ResumePreview` component.
- Create A4 preview layout.
- Create ATS Simple template.
- Create Fresher template.
- Create Professional template.
- Add template selector.
- Add font size control.
- Add spacing control.
- Add print styles.
- Add browser print-to-PDF button.

### MVP Templates

**ATS Simple**
- Simple structure
- Clear headings
- ATS-friendly
- No heavy graphics
- Best for general use

**Fresher**
- Education and projects emphasized
- Good for students and freshers
- Skills visible
- Certifications included

**Professional**
- Summary and experience emphasized
- Suitable for experienced users
- Clean and formal

### PDF Export
For MVP:
- Use browser print-to-PDF.
- Add print-specific CSS.
- Hide app navigation while printing.
- Resume should fit A4 width.

### Completion Criteria
- Preview page loads draft.
- Template switching works.
- Font/spacing controls work.
- Browser print export works.
- Resume looks professional.

## Phase 7 — AI Setup Page

### Goal
Allow users to configure their own AI API key.

### Tasks
- Build AI Setup page.
- Add provider selector.
- Support Gemini only for MVP.
- Add API key input.
- Add model selector.
- Add “Save key on this device” checkbox.
- Add save settings button.
- Add test connection button.
- Add remove saved key button.
- Add provider status messages.
- Add privacy notice.

### MVP Provider
Support:
- Gemini API

### Suggested Gemini Models
Use recommended model options:
- Gemini Flash model
- Gemini Pro model if available

Do not hard-code unavailable model names without checking the provider integration.

### Privacy Notice
Show:
> Your API key is saved only on this device. It is not saved to any server or database.

Show also:
> When you use AI features, your resume content is sent to the AI provider you selected using your API key.

### Backend Route
Create:
`/api/ai/gemini/test`

This route should:
- Receive API key from request body.
- Call Gemini API with a small test prompt.
- Return success or failure.
- Never store the API key.
- Never log the API key.
- Never log full request body.

### Completion Criteria
- User can save AI settings locally.
- User can test Gemini connection.
- Invalid keys show errors.
- API key is not stored server-side.

## Phase 8 — Tutorials Page

### Goal
Teach users how to get free-tier API keys.

### Tasks
- Create tutorials page.
- Add Gemini API key tutorial.
- Add section explaining free-tier limits.
- Add troubleshooting section.
- Add privacy explanation.
- Add future placeholder sections for OpenRouter, Groq, and Ollama.

### Gemini Tutorial Content
Include steps:
1. Go to Google AI Studio.
2. Sign in with Google.
3. Create an API key.
4. Copy the API key.
5. Return to ResumeMate AI.
6. Open AI Setup.
7. Paste the key.
8. Click Test Connection.
9. Save key on this device if desired.

### Disclaimer
Add:
> Free API access, rate limits, speed, and availability are controlled by the AI provider. This app does not guarantee unlimited free AI usage.

### Completion Criteria
- Tutorial is clear for non-technical users.
- User understands free limits.
- User understands that the app does not provide AI credits.

## Phase 9 — Gemini Provider Layer

### Goal
Create a clean AI provider abstraction.

### Tasks
- Create AI provider types.
- Create Gemini provider file.
- Create reusable Gemini request helper.
- Add safe error handling.
- Add JSON response parsing helper.
- Add prompt files.
- Add validation for AI output.

### Provider Interface
Create interface similar to:

```ts
interface AIProvider {
  testConnection(apiKey: string): Promise<boolean>;
  generateResume(input: GenerateResumeInput): Promise<GenerateResumeOutput>;
  optimizeResume(input: OptimizeResumeInput): Promise<OptimizeResumeOutput>;
  improveSection(input: ImproveSectionInput): Promise<ImproveSectionOutput>;
}
```

### Security Rules
- Never log API keys.
- Never store API keys.
- Never expose API keys in errors.
- API key only lives during the request.

### Completion Criteria
- Gemini provider is modular.
- AI routes can reuse provider functions.
- Future providers can be added without rewriting app logic.

## Phase 10 — AI Resume Generation from Fresh Draft

### Goal
Use AI to improve a fresh resume draft.

### Tasks
- Add “Generate with AI” button in editor.
- Check if AI settings exist.
- If no API key, redirect user to AI Setup.
- Send draft content to Gemini generate route.
- AI should analyze missing details.
- If missing questions exist, show them to user.
- User answers missing questions.
- Send answers back for final generation.
- Update draft with improved resume content.
- Save improved draft locally.

### Backend Route
Create:
`/api/ai/gemini/generate`

### AI Prompt Rules
The AI must:
- Improve resume wording.
- Make content professional.
- Keep resume truthful.
- Not invent fake details.
- Not add fake companies.
- Not add fake degrees.
- Not add fake certifications.
- Not add fake metrics.
- Ask questions if details are missing.
- Return structured JSON.

### Required AI Output
Return:

```json
{
  "resumeContent": {},
  "missingQuestions": [],
  "suggestions": [],
  "warnings": []
}
```

### Completion Criteria
- AI can improve fresh draft.
- Missing questions are shown before final generation.
- User can answer missing questions.
- Draft updates locally.
- User can still manually edit afterward.

## Phase 11 — Section-Level AI Improvements

### Goal
Allow users to improve individual resume sections.

### Tasks
- Add "Improve with AI" button to summary section.
- Add "Improve with AI" button to experience bullets.
- Add "Improve with AI" button to project descriptions.
- Add "Improve with AI" button to skills section.
- Send only selected section to AI.
- Update only selected section.
- Save changes locally.

### Important
Do not call AI on every edit.

Only call AI when the user clicks:
- Improve section
- Rewrite bullet
- Make more professional
- Tailor this section

### Completion Criteria
- User can improve selected sections.
- AI cost/usage is minimized.
- Draft updates locally.
- No full resume regeneration required for small edits.

## Phase 12 — Optimize Resume Upload

### Goal
Allow users to upload an existing resume.

### Tasks
- Build Optimize Resume page.
- Add PDF upload.
- Add DOCX upload.
- Add manual text paste fallback.
- Add optional target role field.
- Add optional job description field.
- Validate file type.
- Validate file size.
- Extract resume text.
- Show extracted text preview.
- Allow user to edit extracted text before AI analysis.

### Upload Limits
Use:
- Max file size: 5 MB
- Supported files: PDF, DOCX
- Manual paste always available

### Text Extraction
If extraction fails, show:
> We could not read this resume file properly. Please paste the resume text manually.

### Completion Criteria
- User can upload PDF/DOCX.
- Text extraction works.
- Manual paste fallback works.
- User can proceed to AI analysis.

## Phase 13 — AI Resume Optimization

### Goal
Use Gemini to analyze and optimize an uploaded resume.

### Tasks
- Create optimize API route.
- Send extracted resume text to Gemini.
- Include optional target role.
- Include optional job description.
- AI returns structured resume content.
- AI returns score.
- AI returns strengths.
- AI returns weaknesses.
- AI returns missing questions.
- User answers missing questions.
- AI generates optimized resume.
- Save as local draft.
- Redirect to editor.

### Backend Route
Create:
`/api/ai/gemini/optimize`

### Required AI Output
Return:

```json
{
  "resumeContent": {},
  "analysis": {
    "overallScore": 0,
    "strengths": [],
    "weaknesses": [],
    "suggestions": [],
    "missingQuestions": []
  },
  "roleMatch": {
    "targetRole": "",
    "score": 0,
    "matchingSkills": [],
    "missingSkills": [],
    "keywords": []
  }
}
```

### AI Optimization Rules
The AI must:
- Preserve truth.
- Improve wording.
- Improve structure.
- Improve clarity.
- Improve ATS readability.
- Tailor to role if provided.
- Tailor to job description if provided.
- Ask questions instead of inventing missing details.

### Completion Criteria
- Uploaded resume can be optimized.
- AI analysis is displayed.
- Missing questions flow works.
- Optimized resume saves as local draft.
- User can edit and preview after optimization.

## Phase 14 — Resume Scoring and Analysis UI

### Goal
Show useful resume feedback to the user.

### Tasks
- Create `ResumeAnalysis` component.
- Show overall score.
- Show strengths.
- Show weaknesses.
- Show suggestions.
- Show missing details.
- Show role match if available.
- Show keyword match if job description is provided.

### Score Categories
Show:
- Overall score
- Clarity score
- ATS score
- Role relevance score
- Achievement quality score

### Completion Criteria
- User understands what improved.
- User sees what is still missing.
- Feedback is readable and actionable.

## Phase 15 — Clear Data and Privacy Controls

### Goal
Give users control over local data.

### Tasks
- Add clear API key button.
- Add clear drafts button.
- Add clear all local data button.
- Add confirmation dialogs.
- Add privacy section.
- Add local storage explanation.

### Required Clear Options
- Clear API key only
- Clear resume drafts only
- Clear all local data

### Completion Criteria
- User can remove saved data.
- No data remains in localStorage after clear all.
- User understands data is local.

## Phase 16 — Polish and UX Improvements

### Goal
Improve the overall app experience.

### Tasks
- Improve landing page design.
- Improve spacing and responsiveness.
- Add loading states.
- Add error states.
- Add success toasts.
- Add empty states.
- Add skeleton loaders where useful.
- Improve mobile/tablet layout.
- Improve form UX.
- Improve editor layout.
- Improve preview layout.
- Improve print styles.

### Completion Criteria
- App feels polished.
- No confusing flows.
- Errors are clear.
- UX is good enough for friends to use.

## Phase 17 — Testing and Validation

### Goal
Test the full application.

### Manual Tests
Test:
- Home navigation
- AI Setup save
- Gemini test connection
- Start from Fresh draft creation
- Draft editing
- Draft preview
- PDF print
- Draft export
- Draft import
- Draft delete
- Clear local data
- Resume upload
- Text extraction
- Manual paste fallback
- AI optimization
- Missing question flow
- Role tailoring
- Job description tailoring
- Invalid API key handling
- Free limit error handling

### Technical Checks
Run:
- `npm run lint`
- `npm run build`

Fix all errors.

### Completion Criteria
- App builds successfully.
- App works without login.
- App works without database.
- User data stays local.
- AI works only with user key.
- No API keys are logged or stored server-side.

## Phase 18 — Deployment

### Goal
Deploy the project for personal/friends usage.

### Recommended Deployment
Use:
- Vercel free tier

### Environment Variables
Only add environment variables if needed for app configuration.

**Do not add a default paid AI API key.**

### Deployment Rules
- No database required.
- No auth required.
- No payment required.
- No AI owner key required.
- User must provide their own API key.

### Completion Criteria
- App is deployed.
- User can open it publicly.
- User can use it without login.
- User can add their own API key.
- User can create/optimize/download resume.

---

## Final Build Instruction for AI Agent

When implementing any phase:

1. Read `PRD.md`.
2. Read this `BUILD_PHASES.md`.
3. Implement **only** the requested phase.
4. Do not implement future phases unless asked.
5. Keep the code modular.
6. Use strict TypeScript.
7. Do not add login, database, payments, subscriptions, admin panel, or server-side resume storage.
8. Run `lint`/`build` after each phase.
9. Fix all errors before stopping.
10. Summarize what was implemented and what files changed.
