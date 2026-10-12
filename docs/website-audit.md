# spaciousyoga.com: audit and redesign plan

Audit date: 12 October 2026. Source: the live WordPress site (Avada theme / Fusion Builder) at https://spaciousyoga.com, inspected in a real browser at 375 px and 1440 px and through the WordPress REST API (15 pages, 22 posts, 250 media items).

## 1. What the site is

Spacious Yoga is Iain Grysak's Mysore style Ashtanga practice in Ubud, Bali. Since 1 April 2025, classes run at Gayatri, 41 Jl. Monkey Forest, Ubud. Allen Enrique also teaches. The site has to:

1. Get a visitor to their **first morning practice**: they email Iain 12–48 hours ahead with their start date, length of stay and usual practice.
2. Sell two **special courses** (Breath, Bandha & Pranayama; Ashtanga Immersion). Registration is by email.
3. Publish Iain's **writing** (22 essays, 2014–2022) and **videos**.
4. Collect **newsletter** signups (Mailmunch).

There is no booking or payment system: payment is in cash at the first class.

### Integrations found

| Integration | How it worked | What the redesign does |
| --- | --- | --- |
| Mailmunch newsletter (site 654674, widget 896965) | Vendor script + shortcode placeholder | Same widget, script loaded only when the form nears the viewport; email fallback if blocked |
| Contact Form 7 (+ Akismet, reCAPTCHA) | WordPress form on `/contact-2/` | Server Action with validation, honeypot and Resend delivery (needs env vars, see README) |
| YouTube embeds | Plain iframes (one per tab) | Click-to-load facade on `youtube-nocookie.com` |
| Burst Statistics | WordPress analytics plugin | **Not migrated.** Choose a replacement if analytics are needed |
| Instagram Feed plugin | Loaded on every page, no feed visible | Dropped; Instagram is linked in the footer |
| Avada cookie bar | "By using our services, you agree…" | Dropped: the new site sets no cookies of its own (see §6) |

## 2. Prioritised findings

### P0: broken functionality and content errors

| # | Observed | Impact | Resolution |
| --- | --- | --- | --- |
| P0-1 | Home "Videos" section embeds the Stu Girling interview (`uREwx6Y9kzY`), which renders blank. Thumbnails for this and **all 40 instructional videos** return 404 from YouTube: they've been removed or made private. | Empty boxes on the home page; the whole Instructional Videos page is broken | Home now features a working practice video. `/instructional-videos` keeps its text and posture index with a clear "currently unavailable" note. Data kept in `src/content/videos.ts` behind `INSTRUCTIONAL_VIDEOS_AVAILABLE`, so restoring them is a one-line change |
| P0-2 | Internal links in the essays point to `/ashtanga-vinyasa-full-immersion/`, `/blog/` and `/contact-iain-grysak/`, which all 404 | Dead ends from 20+ essays | 308 redirects to the current pages; links in the migrated essays rewritten |
| P0-3 | Contradictory venue information: home/schedule say Gayatri (since April 2025), but the Immersion course page, Allen's page and the Site Notice still say "The Seeds of Life, Jalan Goutama" | Visitors may go to the wrong place at 6:30 am | Immersion page labels Seeds of Life as the *previous* venue and asks visitors to confirm the next one. Allen's page leads with the verified current statement. **Owner action:** update the Site Notice address (legal text, left unchanged) |
| P0-4 | Mobile tables (schedule, moon days, tuition) are cut off: right-hand columns are unreachable at 375 px | Prices and rest days invisible on phones | Semantic tables designed to fit at 320 px; verified no horizontal overflow at 320–1920 px |
| P0-5 | Cookie banner covers the first screen of content on mobile | Content hidden until dismissed | Removed (no first-party cookies); YouTube only loads on click |
| P0-6 | 9 Resources links are dead; two (`warungsopa.com`, `ashtanga-yoga-canada.com`) now redirect to parked/spam domains. `ashtangayogayukon.com` (Iain's page) doesn't resolve | Sends visitors to spam pages | Dead links unlinked (text kept); KPJAYI updated to its current domain (sharathyogacentre.com) |
| P0-7 | One essay image (`R.-Sharath-Jois-Guru-to-Go-2.png`) is 404 on the live server | Broken image | Skipped during migration |
| P0-8 | Many post titles contain U+FFFD "�" characters where smart quotes and dashes were lost | Visible garbage characters in titles and text | Repaired during import (`fix_mojibake` in `scripts/import-wordpress.py`); 0 remain |

### P1: visual, responsive, navigation and conversion

| # | Observed | Impact | Resolution |
| --- | --- | --- | --- |
| P1-1 | The first-practice instructions (the main conversion step) are a footnote under the schedule table | The key action is easy to miss | Dedicated "Arranging your first practice" band with the three questions and a **prefilled email** button |
| P1-2 | Navigation: three top items (`MYSORE PRACTICE`, `SPECIAL COURSES`, `MEDIA`) link to `#`; "IAIN" duplicates "About Iain" in a dropdown; all-caps labels | Dead clicks, redundant items | Disclosure buttons with descriptions; Teachers grouped; Contact as the single header action |
| P1-3 | Hero is a centred all-caps "SPACIOUS YOGA" over a cloud photo; the real value proposition sits in small type below it | Weak hierarchy | Editorial split hero: the real tagline as the H1, Iain's authorization as the supporting line, then the panorama full bleed |
| P1-4 | 80 px fixed side padding on mobile; 5-word lines in the intro paragraph | Hard to read on phones | Fluid gutter `clamp(1.25rem, 4.5vw, 3.5rem)` and fluid type scale |
| P1-5 | Long pages hidden in tabs (Mysore page, Resources, video pages) | Content hard to find and not scannable; tabs hide content from search | Content rendered in full with an "On this page" anchor bar |
| P1-6 | Large empty band above the footer on the home page; newsletter block repeated twice on Instructional Videos | Unfinished feel | Removed |
| P1-7 | Single `h1` reads "SPACIOUS YOGA" on the home page; meta description is a truncated paragraph | Weak SEO | Unique titles, descriptions and canonicals per page; Article JSON-LD for essays; Organization JSON-LD |
| P1-8 | 6 of 10 home images have no alt text | Fails WCAG 1.1.1 | Purposeful alt text written for every informative image; decorative images use `alt=""` |
| P1-9 | Upcoming course dates are static text that goes stale | Past dates shown as "next" | Course dates stored with ISO end dates; they switch to "To be announced" automatically once past (Bali time) |
| P1-10 | Moon-day table lists past months with no indication | Visitors read the wrong row | Past moon days are struck through; the next rest day is flagged |

### P2: refinements

- Inconsistent display type (Fira Sans at many weights, all caps). Replaced with a two-family system (§3).
- No hover or focus feedback on most links. Added a consistent underline and arrow behaviour and a visible focus ring.
- Photos are small originals (often 560–1000 px wide). The layout keeps them at sizes they can support, rather than stretching them full-bleed.
- Gallery images open the raw JPEG. Replaced with an accessible lightbox (keyboard arrows, Escape, focus return).
- Typos in content fixed: "Gaytri", "Jakarata", "Sharatji", "practiitoners", "prerequiste", "khumbaka".

## 3. Creative direction

**"The quiet room at 6:30 am."** The Mysore room is silent apart from breath, everyone moves at their own pace, and the method is long-term and lineage-based. The site should feel like that: unhurried, literate and specific. It shouldn't look like a wellness template.

- **Typography leads.** Newsreader (a book serif) carries headlines and Iain's long-form writing; Hanken Grotesk handles interface and practical information. Large, left-aligned headlines with generous measure.
- **Palette from the brand, not the genre.** Deep forest green and ochre from the existing lotus logo, on a warm limestone paper. Forest is used for the few "focal" bands (the Mysore room quote, first-practice instructions, newsletter, footer).
- **Asymmetry with a strict grid.** 12 columns; content blocks are offset (5/7, 4/8, 7/5) and vary between sections, so there's no repeated three-card rhythm.
- **Real photography only**, all migrated from the existing site. The 1800 px cloud panorama gives the hero its sense of space.
- **Motion is quiet**: a short fade-and-rise for blocks entering the viewport, and a clip reveal for a few photographs. Nothing above the fold animates. Reduced-motion users get no animation.

Details of tokens, scale and components: [design-system.md](./design-system.md).

## 4. Information architecture

| Old URL | New URL | Notes |
| --- | --- | --- |
| `/` | `/` | Redesigned |
| `/morning-mysore-practice/` | same | Tabs → sections + anchor bar |
| `/morning-class-schedule/` | same | First-practice band, moon days, tuition, location |
| `/iain-grysak/` | same | Timeline; `#teachingstyle` anchor preserved |
| `/allen-enrique/` | same | |
| `/ashtanga-immersion-course/` | same | |
| `/ashtanga-pranayama-course/` | same | |
| `/practice-videos/`, `/instructional-videos/`, `/asanas-and-more/` | same | |
| `/writing/` | same | Lead essay + year index |
| `/<post-slug>/` (22) | same | All post URLs preserved |
| `/resources/` | same | |
| `/contact-2/` | `/contact` | 308 redirect |
| `/privacy-policy/`, `/site-notice/` | same | Text migrated unchanged |
| `/feed/` | `/feed` | RSS 2.0 of essays |
| `/category/*`, `/tag/*`, `/author/*` | `/writing`, `/iain-grysak` | 308 redirects |
| `/wp-content/uploads/*` | `/images/wp/*` | 308 redirect so shared image links keep working |

Trailing slashes are normalised by Next.js with a 308 to the slash-less URL.

## 5. Architecture

- **Next.js 16 App Router** (Turbopack, Cache Components, Partial Prefetching), React 19, TypeScript strict, Tailwind CSS v4 (tokens in `@theme`).
- **Content is in the repository**, not a CMS: `scripts/import-wordpress.py` migrated posts, legal pages and 151 images into `src/content/*.json` and `public/images/wp/`. Page copy lives in the page components or in typed modules under `src/content/`.
- **Server Components by default.** Client components: header navigation, mobile menu, gallery/lightbox, YouTube facade, Mailmunch embed, contact form, scroll reveal.
- **Every route is prerendered.** Dates that depend on "today" (copyright year, moon days, course dates) come from `getBaliToday()`, a `"use cache"` function with `cacheLife("days")`, so pages stay static and refresh daily.

## 6. Risks and dependencies

- **Contact form delivery** requires `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Without them the form still validates, then honestly tells the visitor it can't send and offers a prefilled email. It never shows a fake success.
- **Mailmunch** is a third-party script. It sets its own cookies and shows the account's configured pop-over (exit intent, 60 s delay). Its form colours (sage panel, tan button) and its placeholder-only fields are controlled in the Mailmunch dashboard, not in this code.
- **Privacy policy**: the migrated text describes the WordPress setup. It should be reviewed for the new stack (Vercel/hosting logs, Resend, Mailmunch, YouTube on click). That's a legal decision for the owner.
- **Analytics**: Burst Statistics was WordPress-only. No analytics are installed.
