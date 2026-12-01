# KTW Crest — Consulting Website

Marketing site for **KTW Crest** ("Strategy-led technology. Built to perform."),
a Johannesburg technology consultancy founded in 2016.

The 2026 redesign replaced the earlier glassmorphism / WebGL look with a
restrained corporate design: warm-white and white grounds, deep navy for
headings and selected sections, muted teal for interaction, a fine bronze
accent, editorial typography and candid photography of real teams.

## Stack

| Concern   | Choice                                         |
| --------- | ---------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19  |
| Language  | TypeScript                                     |
| Styling   | Tailwind CSS v4 (+ `clsx` / `tailwind-merge`)  |
| Fonts     | Manrope (headings), Source Sans 3 (body), Poppins 600 (logo wordmark only) via `next/font` |
| Images    | Local JPEGs in `assets/photos`, served through `next/image` (AVIF/WebP, responsive sizes, blur placeholders) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-check + static generation)
npx eslint .     # lint
```

## Project structure

```
app/
  layout.tsx        Fonts, metadata, organisation JSON-LD, header/footer, chat widget
  globals.css       Design tokens (@theme), type scale, shared component classes
  page.tsx          Home page composition
  services/ work/ insights/ process/ careers/ faqs/ contact/ credits/
components/
  layout/           SiteHeader (utility bar, primary nav, mobile menu), SiteFooter
  home/             Home page sections (hero, service lines, challenges, approach, why us, industries)
  contact/          ContactSection (shared by home and /contact) and ContactForm
  motion/           InteractiveTechnologyCanvas, MotionObserver, RevealWords
  ui/               Button, ArrowLink, PageHero, SectionIntro, Photo, CtaBand, Logo,
                    LineIcon, ThemeToggle, ChatWidget
lib/
  tech-canvas/      Hero canvas engine and its scene definitions (nodes, flows, code)
  content.ts        All site copy and data, typed
  photos.ts         Photo library: imports, alt text, crop focal points, credits
  chatbot.ts        On-page FAQ assistant knowledge base and matcher
  utils.ts          cn() class merger
assets/photos/      Optimised photography (see PHOTO_CREDITS.md)
```

## Design system

- Colour tokens live in `app/globals.css` under `@theme` (`navy-*`, `teal-*`,
  `charcoal`, `ink-soft`, `paper`, `line`, `bronze*`). Bronze is decorative;
  use `bronze-700` when bronze must carry small text on a light ground.
- Type scale classes: `.t-display` (home hero), `.t-page` (interior page
  titles), `.t-section`, `.t-sub`, `.lede`, `.eyebrow`.
- `.on-dark` adapts text, headings, eyebrows and focus rings for navy sections.
- **Dark mode.** The header toggle sets `data-theme` on `<html>` and saves the
  choice in `localStorage` (`ktw-theme`); without a saved choice the site
  follows the operating system. A script in `<head>` (`lib/theme.ts`) applies
  it before first paint. The dark theme redefines the colour tokens in
  `globals.css`: each token keeps its role (`white` is the surface, `navy-900`
  is strong text), so components need no dark-specific classes. Navy sections
  marked `.on-dark` restore the light values and look the same in both themes.
  Use the `dark:` variant only for genuine exceptions.
- Corners are kept tight (3–6px); dividers and hairlines do the structural work
  rather than cards and shadows.

## Motion

No animation library: CSS, IntersectionObserver and one 2D canvas. Everything
respects `prefers-reduced-motion`, and nothing depends on JavaScript to be
visible.

- **Hero technology canvas** (`components/motion/InteractiveTechnologyCanvas`,
  engine and scenes in `lib/tech-canvas/`). A hairline blueprint of the systems
  KTW Crest delivers: a request path (apps, API gateway, Node.js services,
  customer data), a data path (pipeline, warehouse, BI dashboard, forecast
  model) and a delivery path (build, test, deploy, cloud). Technology names are
  plain text taken from the services' `tech` lists in `lib/content.ts`; there
  are no logos. The cursor drives spring-smoothed parallax in three depth
  layers, reveals labels and code nearby, lights nodes with a short afterglow
  and highlights whole flows with travelling data packets. Touch devices and
  idle desktops get a slow "autopilot" tour instead. The hero text is a clear
  zone (`data-tech-clear`) the blueprint fades out behind. Colours come from the
  theme tokens, so light and dark mode need no extra work. The loop pauses
  off-screen and in hidden tabs, runs at 30fps on touch devices, and draws a
  single static frame under reduced motion. Edit `lib/tech-canvas/scene.ts` to
  move, add or relabel elements.
- **Entrances** are CSS keyframes that play on first paint: `.enter` with
  `--enter` for stagger, and `RevealWords` for headings that rise word by word.
- **Scroll reveals** (`MotionObserver`, mounted in the layout): add
  `data-reveal` (`""`, `"fade"`, `"image"` or `"flow"`) to a wrapper. Only
  elements that start below the fold are hidden; things entering together are
  staggered. Lazy `Photo`s reveal by default; `parallax` makes a photo band
  drift. `data-progress` exposes scroll progress as `--progress` (the process
  page's drawn line).
- **Theme switch** cross-fades through the View Transitions API where supported.

## Contact form — important

There is **no server-side form endpoint**. `components/contact/ContactForm.tsx`
validates the enquiry and then opens the visitor's own email app with a
pre-addressed message to `info@ktwcrest.com` (a `mailto:` hand-off). Nothing
is stored or transmitted by the website itself, and the page says so. The
confirmation view offers copy, WhatsApp and phone fallbacks.

To capture enquiries server-side, add a route handler (e.g.
`app/api/enquiry/route.ts`) that sends mail through a transactional email
provider, store its API key as a Vercel environment variable, and point the
form's submit handler at it.

## Photography

All photographs are from Unsplash under the Unsplash License. Credits are
listed in `PHOTO_CREDITS.md`, rendered on `/credits` and linked from the
footer. To change a crop, edit the `position` focal point in `lib/photos.ts`.
