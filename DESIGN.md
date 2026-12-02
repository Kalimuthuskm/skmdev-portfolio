# Design

<!-- impeccable:design-schema 1 -->

## Visual World

Dark terminal workspace. Near-black ground, hairline borders, mono labels, one
blue signal colour per surface. The interface behaves like a well-kept code
editor: dense, quiet, no decoration that does not carry information.

A light theme keeps the same structure but swaps the mood: warm off-white paper,
ink text and a red-orange / raspberry / yellow accent set. The two themes share
every layout and component; only the token values move.

The navbar is a floating pill: logo left, plain-text links centred, `let's
talk` + theme switch right, collapsing to a menu card below 768px.

## Tokens

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#07090d` | page ground |
| `--color-panel` | `#0b0e14` | cards, terminals |
| `--color-panel2` | `#0f131b` | raised surface |
| `--color-text` | `#e9edf7` | primary text |
| `--color-muted` | `#8b93a7` | secondary text |
| `--color-line` | `#1d2330` | hairlines and borders |
| `--color-blue` | `#4d7cff` | primary action / link |
| `--color-blue2` | `#69a7ff` | link hover |
| `--color-violet` | `#8a5cf6` | frontend / AI chips |
| `--color-green` | `#55d49a` | prompt / infra chips |

Type: Space Grotesk (display), Inter (body), DM Mono (code, labels, metadata).

### Light theme

`<html data-theme="light">` remaps the same tokens:

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#ebe9e1` | warm paper ground |
| `--color-panel` | `#f6f4ee` | cards, terminals |
| `--color-text` | `#1d1a15` | warm ink |
| `--color-line` | `#d8d3c5` | hairlines |
| `--color-blue` | `#e43d12` | red-orange primary action / link |
| `--color-violet` | `#d6536d` | raspberry chips / accents |
| `--color-green` | `#a85b00` | burnt amber prompt / success |
| `--color-amber` | `#efb11d` | yellow highlight, sun icon |
| pink tint | `#ffa2b6` | soft raspberry chip ground |

The theme is set before first paint by a small inline script in `index.html`
(saved value, else `prefers-color-scheme`), and toggled by `ThemeToggle`,
which persists the choice under `skmdev-theme`.

The switch animates the change as a morph:

- Where the View Transitions API exists, the outgoing page blurs and scales up
  (800ms) while the incoming page settles from a blurred, slightly smaller
  frame (1200ms, 120ms delay), on `cubic-bezier(0.4, 0, 0.2, 1)`.
- Elsewhere, a `theme-transition` class on `<html>` cross-fades every surface
  (1100ms backgrounds/shadows, 800ms text) and plays a blur lift on `#root`,
  then is removed so normal hover transitions stay fast.
- The knob slides over 800ms with a soft spring curve and the icon rotates
  180°; all of it falls back to an instant switch under
  `prefers-reduced-motion`.

## Layout

- Container: `min(1240px, 100% - 64px)`; `32px` gutters below 720px.
- Sections: `padding-block: clamp(48px, 5vw, 72px)`, separated by a 1px rule.
- Section header: 1fr / 0.85fr split, heading left, supporting line right and
  bottom-aligned, `26px` to content.
- Gap rhythm: 14px between cards, 22–24px inside cards. No 96px+ section gaps.
- Hairline grids (stack, mindset) use a 1px gap over the line colour so cells
  share borders instead of adding space.

## Components

- `.term` terminal surface: 36px chrome bar, 9px dots, mono path label.
- `.card`: 14px radius, 1px border, hover shifts border and ground only.
- `.chip`: 6px radius, mono 0.64rem, hue-tinted border/text/ground per variant.
- `.btn`: 8px radius, mono 0.76rem; `.primary` is flat blue, never gradient.

## Craft Rules

- Tracking floor `-0.04em`; display sizes capped at 5rem.
- No kickers above headings, no section numbers, no gradient text, no glass
  decoration. The fixed navbar is the only translucent surface.
- Body copy 46–74ch measure; secondary text ≥4.5:1 contrast.
- Motion: one scroll-reveal vocabulary (`[data-reveal]` — 24px rise, 8px blur
  clearing, 850ms, staggered with `revealDelay()`), 0.18s hover changes, and
  the theme morph. All of it disabled under `prefers-reduced-motion`.
- A 2px scroll-progress bar in the accent gradient runs along the top edge,
  driven by rAF; the fixed nav drops in once on load.
- Browser surfaces themed: selection, scrollbar, focus ring; both colour
  schemes transition together (0.25s body background/colour).
- No `content-visibility` on cards (it rendered blank cards off-screen).

## Responsive

- ≤1024px: stack and project grids 2-up, mindset 2-up.
- ≤900px: hero and contact collapse to one column.
- ≤720px: container gutters shrink, section headers stack.
- ≤620px: all card grids single column, stats 2×2, mindset 1-up.
