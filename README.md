# skmdev — portfolio

Personal portfolio of Kalimuthu S, Java backend developer.

Two design directions live on separate branches:

| Branch | Direction |
| --- | --- |
| `main` | Original editorial layout (baseline) |
| `feature/uixninja-portfolio-layout` | Editorial layout with uixNinja-style structure |
| `3d` | Three.js portfolio — 3D workstation hero, floating tech balls, planet contact |

## Running

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production build
```

## Stack

React 18, Vite 5, TypeScript, Tailwind CSS 3, Framer Motion,
Three.js with @react-three/fiber and @react-three/drei.

## Credits

3D scenes and section structure adapted from
[ladunjexa/reactjs18-3d-portfolio](https://github.com/ladunjexa/reactjs18-3d-portfolio) (MIT).
Content, palette, typography and custom assets are original to this site.
