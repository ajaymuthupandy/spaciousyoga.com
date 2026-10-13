# Spacious Yoga design system (2026 redesign)

Tokens live in `src/app/globals.css` (`@theme`) and are used through Tailwind utilities (`bg-night`, `text-sindoor`, `text-t2`, `ease-glide`, …).

## Colour

Jungle green, rice-paper white and temple bronze: Bali's rice terraces and gilded shrines. (Token names `night` and `sindoor` are kept from the original black-and-red palette.)

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#fafaf7` | Page background |
| `ink` / `ink-muted` | `#1b241f` / `#56605a` | Text / secondary text (6.7:1 on canvas) |
| `night` / `on-night` / `on-night-muted` | `#1f2e25` / `#f2efe6` / `#aab4a6` | Dark sections (`.tone-night`), footer, menu, lightbox |
| `sindoor` / `sindoor-light` | `#8f5b22` / `#dcaa64` | The only accent: eyebrows, years, emphasis. Never a background. Light variant on night |
| `rule`, `rule-strong`, `rule-night` | translucent | Hairlines |

The site uses exactly two surfaces: light `canvas` and dark `night` (`.tone-night`). Consecutive light sections are separated by a hairline (`hairline border-t`), not by a tinted band. Image placeholders use a faint `bg-ink/5`.

`.muted` and `.hairline` adapt automatically to the tone they sit in.

## Typography

Two typefaces only, self-hosted with `next/font`:

- **Bodoni Moda** (variable, optical size axis): every heading, statements, years. Regular weight, never italic.
- **Jost**: body copy, interface, essays.

Data rule: times, dates, prices and fees are set in Jost with `tabular-nums`; Bodoni's hairline dashes and numerals are not legible at data sizes.

Scale: `text-hero`, `text-t1`, `text-t2`, `text-t3`, `text-statement`, `text-intro`, `text-copy`, `text-fine` (all fluid, 360 → 1440px). `.eyebrow` is a short sentence-case marker with a rule, used at most once per section; there are no all-caps labels.

## Layout

- `.wrap`: max 90rem with `--edge` side gutter. Every block aligns to these two edges.
- `.block-y` / `.block-y-sm`: section rhythm (`--space-block` 64 → 120px, `--space-block-sm` 48 → 80px). Heading-to-content gap is `mt-stack` (40 → 56px). Sections are content-height; never give a text section a `min-height`.
- Paired cards (teachers, courses) use CSS subgrid rows so titles, dates, copy and actions line up across columns.
- `.split` (`Split`, `PageIntro` with an image, `CourseIntro`): a photograph runs full-bleed to one screen edge; the text column's outer edge lines up exactly with `.wrap` content at every width. Photos fill their half with `object-cover`. On large screens the panel is as tall as its text (floor `clamp(28rem, 62svh, 42rem)`) and the photo fills it; if the text runs longer than a screen, the photo pins at one screen tall (`lg:sticky lg:max-h-svh`) so it is never stretched (page intros use a fixed height instead). On phones, intros show the title first, then a 4:5 photo.
- Landscape-only photos (Allen) use `PageIntro` `mode: "inset"`: shown at their own ratio inside the grid, never over-cropped.
- Video grids: an odd final video spans both columns.
- The "On this page" bar is sticky and fades at the right edge when it scrolls sideways.
- Galleries are flush grids with no gutters. Mosaics are built from one 4:3 cell (tall = 1×2, feature = 2×2) and ordered so rows always close.
- Header: fixed three-column bar (menu, centred wordmark, schedule/contact); transparent over the home hero; hides on scroll down, returns on scroll up. Navigation is a full-screen `<dialog>` menu at all sizes.

## Components

| Component | File |
| --- | --- |
| `SiteHeader`, `SiteMenu`, `SiteFooter` | `components/layout/*` |
| `PageIntro`, `Split`, `SectionTitle`, `Jump`, `Closing`, `RuledRows` | `components/ui/sections.tsx` |
| `Button` (`solid`, `outline`, `light`, `outline-light`), `CtaLink`, `AnyLink` | `components/ui/links.tsx` |
| `Photo` (`ratio`: CSS ratio, `"fill"` or natural; `motion`: reveal / parallax / none) | `components/ui/Photo.tsx` |
| `Gallery` (grid or mosaic + lightbox), `YouTube`, `VideoGrid` | `components/media/*` |
| `CourseIntro`, `CourseAbout`, `SessionPair`, `WeeklyTimetable`, `FeeTable` | `components/courses/CourseParts.tsx` |

## Motion (GSAP ScrollTrigger)

All in `components/motion/Motion.tsx`; GSAP loads on demand, is scoped with `gsap.context()` and reverted on unmount. `prefers-reduced-motion: reduce` disables everything.

| Effect | Where | Detail |
| --- | --- | --- |
| `Reveal` | Text blocks, staggered lists | Fade + 48px rise, 1.2s `expo.out`, once at 86% |
| `Frame` reveal | Photos | Clip opens from the bottom while the image settles from 1.2× |
| `Frame` parallax | Split photos, quote band | Image drifts ±8% inside a frame it overscans by 12%, scrubbed |
| `WordReveal` | Home statement, pull quote | Words brighten in turn, scrubbed |
| `HeroDrift` | Home hero | Image sinks and enlarges slightly as the page scrolls |
| `.rise` (CSS) | Page titles | Load-in before hydration |

Elements already on screen at load are never hidden by scroll reveals.
