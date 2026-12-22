# alharun-junior-portfolio

Official personal portfolio website of **Mamman Haruna Alharun (Alharun Junior)** — Digital Technology & Innovation Enthusiast, Software Development Learner, Community Development Advocate, and Founder & Executive Director, ACIF.

---

## Tech Stack

- **React 19** — Component-based user interface library
- **Vite 8** — Fast development server and production bundler
- **TypeScript** — Type-safe JavaScript to catch bugs early
- **Tailwind CSS v4** — Utility-first CSS configured via `@tailwindcss/vite` and custom deep navy, white, and teal editorial design tokens
- **Lucide React** — Clean, lightweight icon library
- **Vercel** — Planned hosting platform (not deployed yet)

---

## Phase 2 Architecture & Project Structure

All copy and personal identity details live separately inside `src/data/site.ts`, while layout, sections, reusable UI primitives, and scroll behavior hooks stay modular and easy to maintain.

```text
alharun-junior-portfolio/
├── public/
│   ├── favicon.svg                    # Minimalist navy & teal "AJ" monogram icon
│   └── images/
│       └── alharun-portrait.jpg       # Original unmodified portrait (936×1024 JPEG)
├── src/
│   ├── assets/                        # Static assets imported inside components (reserved)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             # Sticky responsive navbar, scroll-spy highlight & overlay mobile drawer
│   │   │   └── Footer.tsx             # Deep navy footer with navigation & back-to-top link
│   │   ├── sections/
│   │   │   ├── Hero.tsx               # Editorial hero framing the portrait at its natural ratio
│   │   │   ├── Introduction.tsx       # Deep navy professional introduction & 3 focus pillars
│   │   │   └── AboutPreview.tsx       # About Me preview & verified profile facts ledger
│   │   └── ui/
│   │       ├── Reveal.tsx             # Accessible scroll-triggered fade-up wrapper
│   │       └── SectionLabel.tsx       # Editorial eyebrow label with index & teal rule
│   ├── data/
│   │   └── site.ts                    # Single source of truth for verified content & nav items
│   ├── hooks/
│   │   ├── useActiveSection.ts        # Tracks active in-view section for aria-current="location"
│   │   ├── useReveal.ts               # IntersectionObserver + scroll fallback respecting reduced motion
│   │   └── useScrolled.ts             # Tracks scroll depth for frosted sticky header styling
│   ├── types/
│   │   └── portfolio.ts               # Shared TypeScript interfaces for site content
│   ├── utils/                         # Shared helper functions (reserved for upcoming phases)
│   ├── App.tsx                        # Assembles Navbar, Hero, Introduction, AboutPreview & Footer
│   ├── index.css                      # Tailwind CSS v4 import, editorial theme tokens & reveal styles
│   └── main.tsx                       # Mounts React into index.html
├── eslint.config.js                   # ESLint rules for React & TypeScript
├── index.html                         # HTML shell, Google Fonts, SEO, Open Graph & Twitter/X metadata
├── package.json                       # Dependencies and npm scripts
├── tsconfig.json                      # Root TypeScript configuration
├── tsconfig.app.json                  # TypeScript settings for src/
├── tsconfig.node.json                 # TypeScript settings for build configs
└── vite.config.ts                     # Vite plugins (React + Tailwind CSS v4)
```

---

## Portrait Asset & Social Sharing Notes

- **Original portrait:** `public/images/alharun-portrait.jpg` (`936×1024` baseline JPEG) is preserved **unchanged** and rendered using `aspect-[936/1024]` with `object-cover object-top` to prevent distortion or cropping.
- **Social sharing metadata:** `index.html` includes Open Graph (`og:*`) and Twitter/X (`twitter:*`) tags referencing `/images/alharun-portrait.jpg`. Once deployed to a live domain (e.g., on Vercel), update `og:image`, `twitter:image`, and add `og:url` using the full `https://` URL so link previews display reliably across WhatsApp, LinkedIn, and X.

---

## Key UX & Accessibility Details

- **Sticky navigation without jump overshoot:** The mobile drawer uses `absolute inset-x-0 top-full` so opening or closing it overlays the page instead of shifting document flow.
- **Scroll-margin offsets:** `#hero`, `#introduction`, and `#about` include `scroll-mt-[76px]` to align cleanly beneath the sticky `76px` header.
- **Active-section highlighting:** Navigation links track the visible section via `useActiveSection` and apply `aria-current="location"` for screen readers and visual clarity.
- **Reduced motion:** Scroll-reveal transitions automatically respect `prefers-reduced-motion: reduce`.

---

## Getting Started (Local Development)

### 1. Prerequisites
Make sure you have **Node.js (v20 or newer recommended)** and **npm** installed:

```bash
node -v
npm -v
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open the local URL printed by Vite in your browser (usually `http://localhost:5173`). Changes saved in `src/` reload automatically.

### 4. Test the production build locally
```bash
npm run build
npm run preview
```

---

## Available Scripts

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts the local development server with instant reload. |
| `npm run lint` | Runs ESLint to catch code issues and enforce best practices. |
| `npm run build` | Type-checks with TypeScript (`tsc -b`) and builds `dist/`. |
| `npm run preview` | Serves the production `dist/` build locally for final testing. |

---

## Roadmap

- **Phase 1 (Pushed to GitHub):** React + Vite + TypeScript foundation, Tailwind CSS v4 editorial theme, and folder structure.
- **Phase 2 (Under Review):** Responsive navbar with overlay mobile drawer & active-section tracking, editorial hero with original portrait, professional introduction, About Me preview, responsive footer, and Open Graph / Twitter/X metadata.
- **Phase 3 (Planned):** Verified biography expansion, projects/learning showcase, contact section, social links, and absolute-URL social preview tags upon deployment.
