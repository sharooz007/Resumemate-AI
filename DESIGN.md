# Design

> Captured from current implementation (Phases 1–15) + Phase 16 polish targets. Zinc-neutral professional tool aesthetic. Design *serves* the resume-building task.

## Visual Foundation

**Palette (restrained zinc + minimal accent)**
- Background: zinc-50 / #fafafa (very light warm gray)
- Surface / Cards: white (#ffffff) with zinc-200 borders
- Ink: zinc-900 / zinc-950 for primary text, zinc-600 / zinc-700 for secondary
- Muted: zinc-100 / zinc-200 backgrounds, zinc-500 for subtle labels
- Accent / Primary actions: zinc-900 (near-black) for buttons, blue-600 (#3b82f6) for links/highlights where needed
- Destructive: red-600 / red-700 with red-50 hover bg
- Focus: zinc-400 ring with good offset
- Local-only / success hints: emerald-100 / emerald-700, blue-100 for "optimized" badges

Tokens live mostly as Tailwind classes + a small set of CSS variables in globals.css for print and a few custom effects. No heavy OKLCH ramp yet; identity is "clean professional zinc tool".

**Typography**
- Font: Geist Sans (variable) for UI + body, Geist Mono for occasional code/key fields.
- Scale: Standard Tailwind + tracking-tighter on hero/display. Headings use font-semibold / tracking-tight.
- Body: ~15–16px, relaxed leading on descriptions. Line length capped reasonably on prose notices.
- No display fonts or decorative type.

**Spacing & Layout**
- Container: max-w-5xl / ~1120px, 1.5rem side padding.
- Vertical rhythm: py-10 / py-12 on pages, space-y-6 / gap-5 on cards and sections.
- Cards: rounded-2xl, border zinc-200, white bg, subtle hover lift on home action cards.
- Consistent 8–12px padding increments inside cards; 16–24px between major sections.

**Iconography**
- lucide-react, 4–5.5 size in most places. Optically centered in rounded badges or buttons.
- Consistent stroke weight.

## Components & Patterns

**Buttons (via base-ui + cva)**
- default: zinc-900 bg, white text, hover zinc-800
- outline / ghost: for secondary and dangerous actions
- Sizes: sm used heavily in cards and toolbars; default for primary CTAs
- All interactive elements expose hover / focus / active / disabled

**Cards & Surfaces**
- Home action cards: icon circle (zinc-100 → group-hover zinc-900), title, description, full-width CTA footer.
- Draft cards, editor sections, optimize panels: white rounded-2xl or xl with zinc-200 border.
- Notice / callout blocks: zinc-50 or amber-50 with matching text, subtle border or dashed for "local storage" explanations.

**Forms**
- React Hook Form + Zod.
- Labels above inputs, clear helper text below.
- Validation errors shown inline (red text).
- Add / remove item buttons are ghost or outline with clear + / – icons or "Add another...".

**Navigation & Header**
- Sticky top bar, white/95 backdrop-blur, zinc-900 logo lockup + "AI" badge.
- Right: AI Setup / Tutorials / Drafts (text hidden below sm), prominent "Start from Fresh" primary button.
- PageHeader: back link + large title + optional description. Used consistently.

**States (current baseline, improved in Phase 16)**
- Loading: simple text ("Loading draft...") or disabled buttons with label change (e.g. "Improving...").
- Empty: friendly centered messaging (e.g. EmptyDraftState).
- Error: red-tinted message boxes with clear recovery ("Go to AI Setup").
- Success / feedback: ephemeral green/red banners that auto-dismiss (used in drafts, forms).
- Privacy / local data: explicit repeated notices + dedicated DataControls panel with status + destructive clear options.

**Print / PDF**
- Dedicated @media print rules that strip header/footer/nav, force A4 resume-container sizing, 12mm padding, no shadows.

## Motion & Interaction

- Very restrained: 100–150ms ease on card hovers and button active.
- No page-load choreography or heavy stagger.
- Reduced motion respected via system (no custom heavy animations yet).
- Confirmations for destructive actions use either native window.confirm (legacy) or inline red confirmation panel (DataControls).

## Polish Targets for Phase 16 (this pass)

- Consistent spacing scale and optical alignment across all pages and components.
- Header: comfortable on mobile (no text overflow, adequate tap targets, not cramped).
- Loading states: real indicators (spinners or skeletons) for AI generation, section improve, optimization, file parse, import, save.
- Empty / error / success states: more consistent, helpful, with icons and clear next actions where possible.
- Forms & editor: tighter section hierarchy, better mobile stacking, clearer add/remove affordances, visible autosave / unsaved state.
- Drafts & cards: action clustering (primary edit/preview vs secondary), better wrapping, friendlier empty state.
- Privacy controls: destructive actions more visually distinct, status even clearer.
- Preview toolbar & print: easy controls, guaranteed clean output (analysis hidden).
- General: better contrast on secondary text where needed, 44px+ touch targets on repeated actions, focus states everywhere, no horizontal scroll.
- Copy micro-improvements for scannability without changing meaning.
- Keep the exact zinc + Geist personality; no new color strategy or brand shift.

## Known Constraints (do not change)

- No new dependencies for polish unless already in package.json.
- All data localStorage only.
- Gemini only.
- Browser print-to-PDF only.
- Must remain usable without any AI key (manual paths always work).

## References in Code

- globals.css (CSS vars, print, .action-card, .container, focus-visible)
- components/ui/button.tsx + card.tsx (base-ui + cva)
- Repeated patterns in app/* pages and components/* (PageHeader, action cards, message banners, etc.)
- Lucide icons for all affordances.