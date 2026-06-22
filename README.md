# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Iswarya S — Developer Portfolio

A React + Vite + Tailwind CSS portfolio with a terminal-style splash screen, glassmorphism cards, and Framer Motion animations.

### Run locally

```bash
npm install
npm run dev
```

Then open the printed `localhost` URL.

### Build for production

```bash
npm run build
```

Output goes to `dist/` — deploy that folder to Vercel, Netlify, or any static host.

### Structure

- `src/data.js` — all content: profile info, languages, skills, and project list (live links vs. GitHub links)
- `src/components/Splash.jsx` — terminal boot-sequence intro animation
- `src/components/Hero.jsx` — Home section, includes the "View Resume" button (serves `public/Iswarya_S_Resume.pdf`)
- `src/components/About.jsx` — About section (education intentionally omitted)
- `src/components/Skills.jsx` + `TechOrbit.jsx` — Skills section: language pills above an animated tech-icon graphic
- `src/components/Projects.jsx` — project cards; "View Project" opens the live Vercel demo for deployed projects, or the GitHub profile for the rest
- `src/components/Contact.jsx` — contact form (opens a pre-filled email on submit)

### Updating projects

Edit the `projects` array in `src/data.js`. Each entry has a `type` of `"live"` (opens `url` in a new tab) or `"github"` (routes to your GitHub profile). Swap in real repo URLs any time by changing `url` and keeping `type: "github"`.
