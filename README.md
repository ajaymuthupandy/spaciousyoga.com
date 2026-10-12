# spaciousyoga.com

The website for Spacious Yoga: Mysore style Ashtanga with Iain Grysak and Allen Enrique in Ubud, Bali. It replaces the previous WordPress (Avada) site and keeps all of its URLs, content and integrations.

- Audit, findings and redesign plan: [docs/website-audit.md](docs/website-audit.md)
- Design tokens, type scale, components and motion: [docs/design-system.md](docs/design-system.md)

## Stack

Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript (strict), Tailwind CSS v4, GSAP + ScrollTrigger (loaded on demand). Requires Node.js 20.9 or later.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (all pages are prerendered) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## Environment variables

See `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap and RSS. Defaults to `https://spaciousyoga.com` |
| `RESEND_API_KEY` | For the contact form | [Resend](https://resend.com) API key (server-side only) |
| `CONTACT_TO_EMAIL` | For the contact form | Where messages are delivered |
| `CONTACT_FROM_EMAIL` | For the contact form | A sender on a domain verified in Resend |

Without the three contact variables, the form still validates, then tells the visitor it can't send and offers to open their email app with the message prefilled. It never reports a message as sent when it wasn't.

## Editing content

| What | Where |
| --- | --- |
| Class schedule, moon days, tuition | `src/content/schedule.ts` |
| Course dates and summaries | `src/content/courses.ts`: dates are ISO strings and automatically switch to "To be announced" after they pass (Bali time) |
| Navigation, contact details, social links | `src/lib/site.ts` |
| Videos | `src/content/videos.ts`. Set `INSTRUCTIONAL_VIDEOS_AVAILABLE = true` if those YouTube videos are restored |
| Ubud guide and resources | `src/content/resources.ts` |
| Essays and legal pages | `src/content/posts.json`, `src/content/legal.json` (migrated from WordPress) |
| Page copy | The page component under `src/app/<route>/page.tsx` |

New essays: add an entry to `posts.json` (`slug`, `title`, `date`, `blocks`) and put any images in `public/images/wp/…`, recording their dimensions in `src/content/images.json`. The essay is routed at `/<slug>` and added to the sitemap and RSS feed automatically.

### Re-running the WordPress import

`scripts/import-wordpress.py` pulls posts, the legal pages and every referenced image from the live site's REST API, cleans the page-builder HTML down to a small tag whitelist and repairs broken characters. It only works while the old WordPress site is still online.

```bash
python -I scripts/import-wordpress.py   # needs Python 3.11+ and Pillow
```

## Deployment

Any host that runs Next.js 16 with the Node.js runtime works (Vercel, or `npm run build && npm start` behind a proxy).

1. Set the environment variables above.
2. Point the domain at the new deployment. Old WordPress URLs are handled in `next.config.ts` (`/contact-2` → `/contact`, `/wp-content/uploads/*` → `/images/wp/*`, categories/tags → `/writing`, and so on).
3. Submit `https://spaciousyoga.com/sitemap.xml` in Google Search Console.
4. Keep the WordPress database export as an archive. Comments, Burst Statistics data and Contact Form 7 submissions were not migrated.

## Known limitations

- 40 instructional videos and the Stu Girling interview are no longer available on YouTube; the page says so.
- The Mailmunch form's colours and placeholder-only fields are set in the Mailmunch dashboard (the form is an iframe).
- The privacy policy and site notice are migrated verbatim. They still describe the WordPress setup and the old Seeds of Life address, and need the owner's review.
- No analytics are installed.
