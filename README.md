# Intellent — ACE Landing Page

The first professional landing page for **Intellent** and its product **ACE — the Agent Control Environment**.

Built with **Vite + React + TypeScript + Tailwind CSS**, animated with **Framer Motion**, iconography by **lucide-react**. No backend, no auth, no database — pure static marketing site.

---

## Local development

Requires Node.js 18+ (Node 20 recommended) and npm.

```bash
# install dependencies
npm install

# start the dev server (default: http://localhost:5173)
npm run dev

# typecheck + production build into ./dist
npm run build

# preview the production build locally
npm run preview
```

---

## Project layout

```
.
├── index.html             # Vite HTML entrypoint
├── public/
│   └── favicon.svg        # Brand mark
├── src/
│   ├── main.tsx           # React 18 root
│   ├── App.tsx            # ALL page content lives here for now
│   ├── index.css          # Tailwind directives + global styling
│   └── vite-env.d.ts
├── tailwind.config.js     # Brand palette + design tokens
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── tsconfig.node.json
```

### Editing content

All marketing copy and section structure lives in `src/App.tsx`. The page is composed of small, named React components (`Hero`, `Problem`, `Solution`, `HowItWorks`, `Architecture`, `OpenCore`, `Roadmap`, `FinalCTA`, `Footer`) so you can find and edit the exact section you want.

The data driving the cards (problems, solutions, steps, architecture bullets, roadmap phases) is declared as plain arrays at the top of `src/App.tsx`. Most copy edits should be array tweaks, not JSX surgery.

### Editing design tokens

Brand colors and typography live in `tailwind.config.js` (`theme.extend.colors`, `theme.extend.fontFamily`). Global styles (gradients, card surface, button variants, grids, pill labels) live in `src/index.css`.

### Icons

Add or swap icons via [`lucide-react`](https://lucide.dev/). Imports are at the top of `src/App.tsx`.

---

## Deploy to Vercel (recommended)

The simplest path:

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel will auto-detect **Vite** and use:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Click **Deploy**. The site will be live at a `*.vercel.app` URL within ~1 minute.
5. Add a custom domain (e.g. `intellent.ai`) under **Project → Settings → Domains**.

There is no environment configuration required — the site is fully static.

### Alternative: Netlify, Cloudflare Pages, GitHub Pages

Any static host works. Build with `npm run build` and serve `./dist`.

For GitHub Pages, you can use [`gh-pages`](https://www.npmjs.com/package/gh-pages) or a GitHub Action that uploads `dist` to the `gh-pages` branch. Be sure to set `base: '/<repo-name>/'` in `vite.config.ts` if you deploy under a subpath.

---

## Brand notes

- Visual tone: serious, technical, security-forward, enterprise, regulated-finance ready
- Palette: dark navy / slate / electric blue / white, with a cyan accent
- Typography: Inter for UI, JetBrains Mono for technical labels
- Avoid: cartoon AI visuals, hype language, overclaims

ACE makes agent actions **attributable, policy-bound, and auditable** — that is the line. It does not "prove what the agent was thinking", does not "fully solve prompt injection", and does not "make probabilistic agents deterministic". Keep copy honest.

---

## Links

- **ACOT (open-source primitives):** https://github.com/adamlittleusa/ACOT
- **This repo:** https://github.com/adamlittleusa/IntellentACE_LandingPage
