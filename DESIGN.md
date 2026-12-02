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

The switch animates the change:

- Where the View Transitions API exists, the new theme wipes in as a circle
  from the switch centre (720ms, `cubic-bezier(0.65, 0, 0.35, 1)`), using
  `::view-transition-new(root)` and CSS custom properties for the origin and
  radius.
- Elsewhere, a `theme-transition` class on `<html>` cross-fades every surface
  (620ms backgrounds/shadows, 420ms text) and is removed again, so normal
  hover transitions stay fast.
- The knob slides over 600ms with a soft spring curve and the icon rotates
  180°; both fall back to an instant switch under `prefers-reduced-motion`.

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
- Motion: single short reveal/transition vocabulary (0.18s state changes),
  disabled under `prefers-reduced-motion`.
- Browser surfaces themed: selection, scrollbar, focus ring; both colour
  schemes transition together (0.25s body background/colour).
- No `content-visibility` on cards (it rendered blank cards off-screen).

## Responsive

- ≤1024px: stack and project grids 2-up, mindset 2-up.
- ≤900px: hero and contact collapse to one column.
- ≤720px: container gutters shrink, section headers stack.
- ≤620px: all card grids single column, stats 2×2, mindset 1-up.
