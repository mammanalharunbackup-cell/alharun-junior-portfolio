# alharun-junior-portfolio

Official personal portfolio website of **Mamman Haruna Alharun (Alharun Junior)** — Digital Technology & Innovation Enthusiast, Software Development Learner, Community Development Advocate, and Founder & Executive Director, ACIF.

---

## Tech Stack

- **React** — Component-based user interface library
- **Vite** — Fast development server and production bundler
- **TypeScript** — Type-safe JavaScript to catch bugs early
- **Tailwind CSS (v4)** — Utility-first CSS framework with custom editorial design tokens
- **Lucide React** — Clean, lightweight icon library
- **Vercel** — Planned hosting platform (not deployed yet)

---

## Project Structure

```text
alharun-junior-portfolio/
├── public/
│   ├── favicon.svg           # Minimalist navy & teal "AJ" monogram icon
│   └── images/               # Place your portrait & future project images here
├── src/
│   ├── assets/               # Assets imported directly inside components
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, mobile menu (upcoming phases)
│   │   ├── sections/         # Page sections: Hero, About, etc. (upcoming phases)
│   │   └── ui/               # Reusable buttons, cards, badges (upcoming phases)
│   ├── data/
│   │   └── site.ts           # Verified personal identity & brand details
│   ├── hooks/                # Custom React hooks (upcoming phases)
│   ├── types/
│   │   └── portfolio.ts      # Shared TypeScript interfaces
│   ├── utils/                # Helper functions (upcoming phases)
│   ├── App.tsx               # Main application entry view
│   ├── index.css             # Tailwind CSS v4 import & color/font design tokens
│   └── main.tsx              # Mounts React into index.html
├── eslint.config.js          # Linting rules for clean code
├── index.html                # HTML shell, SEO metadata & Google Fonts
├── package.json              # Dependencies and npm scripts
├── tsconfig.json             # Root TypeScript configuration
├── tsconfig.app.json         # TypeScript settings for src/
├── tsconfig.node.json        # TypeScript settings for build configs
└── vite.config.ts            # Vite plugins (React + Tailwind CSS v4)
```

---

## Getting Started (Local Setup)

### 1. Prerequisites
Make sure you have **Node.js (v20 or newer recommended)** and **npm** installed:

```bash
node -v
npm -v
```

### 2. Install dependencies
From inside the project folder:

```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Vite will print a local URL in your terminal (usually `http://localhost:5173`). Open it in your browser to view the site. Edits you save update automatically without refreshing.

---

## Available Scripts

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts the local development server with instant reload. |
| `npm run build` | Checks TypeScript types (`tsc -b`) and builds the production app into `dist/`. |
| `npm run preview` | Serves the production `dist/` build locally so you can test it before deploying. |
| `npm run lint` | Runs ESLint to catch code issues and enforce good practices. |

---

## Roadmap

- **Phase 1 (Complete):** Project setup, React + Vite + TypeScript, Tailwind CSS v4 editorial theme, folder structure, and entry point.
- **Upcoming Phases:** Add your professional portrait, navigation bar, full editorial sections, verified content, interactive features, SEO polish, and Vercel deployment.
