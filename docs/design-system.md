# Spacious Yoga design system

Tokens are defined once in `src/app/globals.css` (`@theme`) and used through Tailwind utilities (`bg-forest`, `text-ink-soft`, `text-h2`, `ease-out-soft`, …).

## Colour

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `paper` | `#f4efe6` | Page background (warm limestone) | — |
| `paper-deep` | `#e8dfcf` | Alternate section surface (used at 60% opacity) | — |
| `paper-raised` | `#fbf8f2` | Inputs, dropdowns, callouts | — |
| `ink` | `#17201b` | Primary text | 14.6:1 on paper |
| `ink-soft` | `#4d564f` | Secondary text | 6.6:1 on paper |
| `forest` | `#0f3a28` | Brand colour, primary buttons, focal bands (from logo `#004024`) | 11.1:1 on paper |
| `forest-deep` | `#0a2a1d` | Footer, menu, lightbox | — |
| `on-forest` / `on-forest-soft` | `#eee7d9` / `#b9c3b7` | Text on forest | 10.3:1 / 7.0:1 |
| `ochre` | `#8f5a2b` | Accent: kickers, numerals, italic emphasis (from logo `#bf8c60`) | 5.0:1 on paper. **Not for small text on `paper-deep`** (4.3:1) |
| `ochre-bright` | `#c99464` | Accent on forest | 4.8:1 on forest |
| `line`, `line-strong`, `line-forest` | translucent ink / paper | Rules and borders | — |
| `error` / `success` | `#9b2f1b` / `#23613a` | Form states (always paired with text) | 6.5:1 / 6.5:1 |

Focus ring: 2 px `ochre` outline, 3 px offset (`ochre-bright` inside `.on-forest`).

## Typography

- **Newsreader** (variable, normal + italic): headlines, pull quotes, numerals, long-form essays.
- **Hanken Grotesk** (variable): interface, body copy on practical pages, labels.
- Self-hosted through `next/font` (Latin subset, `display: swap`).

| Token | Size | Line height | Use |
| --- | --- | --- | --- |
| `text-display` | `clamp(2.75rem → 6.25rem)` | 0.98 | Home / teacher page hero |
| `text-h1` | `clamp(2.375rem → 4.5rem)` | 1.02 | Interior page titles |
| `text-h2` | `clamp(1.875rem → 3.125rem)` | 1.08 | Section headings |
| `text-h3` | `clamp(1.375rem → 1.875rem)` | 1.18 | Sub-sections |
| `text-lede` | `clamp(1.1875rem → 1.4375rem)` | 1.5 | Intros |
| `text-body` | `1.0625rem` | 1.7 | Body |
| `text-small` | `0.9375rem` | 1.55 | Meta, captions |
| `.label` | `0.8125rem`, 600, +0.08em, uppercase | 1.3 | Section kickers only, at most one per section |

Reading widths: body 56–64ch; essays 66–68ch (`.prose-essay`, Newsreader at `clamp(1.125rem → 1.25rem)`, line height 1.72).

## Space and layout

- Container: `.container-site`, max 88rem, side gutter `--gutter: clamp(1.25rem, 4.5vw, 3.5rem)`.
- Section rhythm: `.section` (`clamp(4.5rem … 10rem)`), `.section-tight` (`clamp(3rem … 6rem)`).
- 12-column grid at `lg`; compositions are deliberately offset (e.g. text 5 / image 6, sticky 4 / content 7). Layouts stack on small screens with a content-first order.
- Header height `--header-h: 4.5rem`; sticky, with `scroll-padding-top` so anchors don't land under it.
- Touch targets ≥ 44 px (`min-h-11` / `min-h-12`).

## Components

| Component | File | Notes |
| --- | --- | --- |
| Header, desktop dropdowns, mobile menu | `components/layout/*` | Disclosure buttons (Enter/Space, Escape returns focus, click-outside, hover intent for mouse only). Mobile menu is a native `<dialog>` (focus containment, Escape) and closes on navigation |
| Footer | `components/layout/SiteFooter.tsx` | Address, grouped links, email, socials, legal |
| `ButtonLink` / `ArrowLink` / `AnyLink` | `components/ui/links.tsx` | One primary button style per context; external links get `rel="noopener noreferrer"` and a screen-reader "(opens in a new tab)" |
| `SectionHeading`, `PageHeader` | `components/ui/headings.tsx` | Optional kicker + heading + intro |
| `InPageNav`, `CtaBand`, `NumberedList` | `components/ui/blocks.tsx` | Anchor bar for long pages; closing call to action; labelled numbered guidelines |
| `Photo` | `components/ui/Photo.tsx` | `next/image` wrapper using migrated dimensions; `ratio` + `position` for intentional crops |
| `Gallery` | `components/media/Gallery.tsx` | Masonry or row grid + `<dialog>` lightbox |
| `YouTube`, `VideoGrid` | `components/media/*` | Click-to-load, privacy-enhanced embeds |
| `Newsletter` | `components/newsletter/*` | Mailmunch, lazy-loaded with fallback |
| `CourseHero`, `SessionPair`, `WeeklyTimetable`, `FeeTable` | `components/courses/CourseParts.tsx` | Shared course page parts |
| `ContactForm` | `app/contact/ContactForm.tsx` | `useActionState`; field-level errors with `aria-invalid` / `aria-describedby`; focus management |

## Motion

| Interaction | Duration | Easing |
| --- | --- | --- |
| Hover/focus colour, underline, arrow nudge | 150–220 ms | `--ease-out-soft` `cubic-bezier(0.22, 1, 0.36, 1)` |
| Dropdown chevron | 200 ms | ease |
| Block reveal (fade + 22 px rise) | 700 ms, 80 ms stagger | `power2.out` |
| Photo clip reveal | 1.1 s frame / 1.4 s image settle | `power3.out` / `power2.out` |

Rules: nothing above the fold animates; elements already on screen at load are never hidden; `prefers-reduced-motion: reduce` disables all of it (and CSS transitions are shortened globally). GSAP and ScrollTrigger are dynamically imported, scoped with `gsap.context()` and reverted on unmount. No pinning, parallax or scroll hijacking.
