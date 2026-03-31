# Eshetu Lukas — Portfolio

Modern, high-performance personal portfolio built with Next.js 14, Framer Motion, Three.js, and Tailwind CSS.

## Features

- **3D Interactive Hero** — React Three Fiber particle field reacting to cursor
- **Cursor Glow** — Custom radial gradient blob following mouse (lerped, 60fps)
- **Smooth Animations** — Framer Motion scroll-triggered reveals on every section
- **Loading Screen** — Character-by-character name reveal on first load
- **Dark Mode** — Carefully tuned dark palette (#050508 base)
- **Responsive** — Mobile, tablet, and desktop layouts
- **Performance** — DPR cap, lazy-loaded Three.js canvas, passive event listeners
- **SEO** — Open Graph, Twitter cards, JSON-LD structured data, sitemap-ready
- **Accessible** — Semantic HTML, focus rings, screen reader labels

## Stack

| Tool | Role |
|---|---|
| Next.js 14 (App Router) | Framework + SSR |
| TypeScript | Type safety |
| Tailwind CSS | Utility styling |
| Framer Motion | Scroll animations |
| React Three Fiber | Three.js canvas |
| @react-three/drei | 3D helpers |
| Lenis | Smooth scroll (optional) |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   ├── page.tsx            # Page assembly
│   └── globals.css         # Design tokens, base styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with scroll progress
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx        # 3D particles + hero content
│   │   ├── About.tsx       # Bio + animated stats
│   │   ├── Experience.tsx  # Interactive timeline
│   │   ├── Projects.tsx    # Card grid with hover effects
│   │   ├── Skills.tsx      # Categorized skill pills
│   │   └── Contact.tsx     # CTA + links
│   ├── three/
│   │   └── ParticleField.tsx  # Three.js canvas (lazy loaded)
│   └── ui/
│       ├── LoadingScreen.tsx  # Intro animation
│       └── CursorGlow.tsx     # Mouse-following glow
├── hooks/
│   ├── useMousePosition.ts
│   └── useScrollProgress.ts
└── lib/
    ├── data.ts             # All portfolio content
    └── utils.ts            # cn() helper
```

## Quick Start

### Prerequisites

Install Node.js (v18 or later): https://nodejs.org

### Run locally

```bash
cd eshetu-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js.

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo — Vercel deploys automatically

## Customization

All content lives in [`src/lib/data.ts`](src/lib/data.ts):

- **Personal info** — name, email, LinkedIn, tagline
- **Experience** — add/remove jobs, highlights, tags
- **Projects** — add/remove cards
- **Skills** — add categories or individual skills

Colors and design tokens are in [`tailwind.config.ts`](tailwind.config.ts).

## Performance Notes

- Three.js canvas is **lazy loaded** — doesn't block first paint
- Particle count: **1000** (safe for mid-range devices; reduce to 600 if needed)
- DPR capped at **1.5** — prevents GPU overload on retina screens
- All scroll listeners use `{ passive: true }`
- `useInView` with `once: true` — animations fire only once

## License

MIT — free to use and modify.
