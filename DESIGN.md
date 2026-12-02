# Design

<!-- impeccable:design-schema 1 -->

## Visual World

A dark, space-flavoured 3D portfolio. The hero is a lit workstation floating
over a wireframe planet field; the tech stack orbits as faceted 3D balls; the
contact section ends on the same planet from a distance, wrapped in stars.
Structure and 3D scenes are adapted from the ladunjexa reactjs18-3d-portfolio
template; the palette, type and all copy are Kalimuthu's.

The page reads as one continuous scene: every section sits on the same near-black
ground and the canvases bleed into it, so there are no hard section boundaries.

## Tokens

| Token | Value | Role |
|---|---|---|
| `primary` | `#07090d` | page ground |
| `black-100` | `#0b0e14` | cards, nav menu |
| `black-200` | `#07090d` | deeper ground |
| `tertiary` | `#10141f` | raised panels, inputs |
| `secondary` | `#8b93a7` | secondary text |
| `white-100` | `#f3f3f3` | body text |
| accent violet | `#8a5cf6` | hero name, dot/line, active states |
| accent green | `#55d49a` | status, running-state terminal text |
| accent blue | `#69a7ff` | data / port references |

Gradients used only as 1px card borders (`green-pink-gradient`) and the hero's
violet line. No gradient text.

Type: Space Grotesk (headings), Inter (body), DM Mono (terminal + mono meta).
Loaded from Google Fonts in `src/globals.css`.

## Layout

- Content column: `max-w-7xl` with `px-6 / sm:px-16`.
- Section rhythm: `py-10 / sm:py-16` inside a `motion.section`, revealed as a
  group once 10% is in view.
- Every section carries `scroll-mt-24` so anchor jumps clear the fixed nav.
- Hero: `h-screen`, text pinned at `top-[120px]`, 3D workstation below; the
  scroll pill sits at the bottom edge.
- About: intro paragraph + four tilt cards in a wrap row.
- Experience: vertical timeline, alternating card sides on desktop, single
  column on mobile.
- Tech: section header, supporting line, then the stack. Default is "lanes" —
  four labelled rows (Backend, Data & cache, Messaging & infra, Frontend &
  tooling) with logo chips; "tiles" is a card grid and "marquee" two
  counter-scrolling chip rows. Switch with `?tech=tiles|marquee|lanes` or by
  changing `DEFAULT_PATTERN` in `Tech.tsx`.
- Works (Projects): three-column card grid on desktop, one column on mobile,
  each card a coded mock image with tags and a GitHub source button.
- Contact: card + planet canvas, side by side on desktop, canvas-first on
  mobile.
- Footer: name/role left, copyright right.

## Components

- `SectionWrapper` HOC: in-view reveal, section id, scroll offset.
- `Header`: eyebrow + display heading + optional supporting copy.
- `Navbar`: fixed, transparent over the hero, solid after 100px; 5 anchors
  (About, Tech, Experience, Work, Contact) with scroll-position highlighting;
  icon-toggled dropdown under `sm`.
- Tech marks: brand-coloured SVGs for Java, Spring, PostgreSQL, jOOQ, Redis
  and RabbitMQ; template PNGs for React, JS, Tailwind, Docker and git.
- `ComputersCanvas`: the workstation scene. Desktop only; below 640px it is
  replaced by a static terminal card in the hero so phones still get a visual
  and don't download the 14 MB model.
- `EarthCanvas`: striped planet for contact.
- `StarsCanvas`: fixed star field behind contact/footer.
- Project mocks: hand-written SVG illustrations in `src/assets/projects`
  (window chrome, rows/columns/flow diagrams) — no stock screenshots.
- Tech + company marks: small SVGs rendered to PNG for the 3D ball icons.

## Craft Rules

- The 3D scenes are the loud element; everything else stays quiet (flat cards,
  1px borders, no glows beyond the template's existing shadows).
- Headings use tight tracking; body copy keeps a 65ch measure.
- Motion: framer-motion slide/fade per section, 0.2s delay, 1s tween. The
  terminal card and scroll pill animate subtly; nothing loops in the background
  except the star field.
- Canvas scenes are `aria-hidden` decoration; all information exists in text.
- Reduced-motion: entrance animations still respect framer-motion's defaults;
  the 3D canvases render static frames (`frameloop="demand"` where possible).
