# skmdev — portfolio

Personal portfolio of Kalimuthu S, Java backend developer.

Design directions live on separate branches:

| Branch | Direction |
| --- | --- |
| `main` | Original editorial layout (baseline) |
| `feature/uixninja-portfolio-layout` | Editorial layout with uixNinja-style structure |
| `3d` | Three.js portfolio — 3D workstation hero, floating tech balls, planet contact |
| `v2_portfolio` | Baseline editorial layout with a floating nav and dark / light themes |

## Running

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production build
```

## Themes

The site ships dark and light themes. Light uses warm paper `#ebe9e1` with
`#e43d12`, `#d6536d`, `#ffa2b6` and `#efb11d` accents. The choice is stored in
`localStorage` under `skmdev-theme`; with nothing saved it follows
`prefers-color-scheme`. The switch morphs between themes — blur + scale
through the View Transitions API, a blur cross-fade as fallback. Sections and
cards reveal on scroll (rise + blur clear), with a progress bar at the top.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS 4, Framer Motion, lucide-react.
