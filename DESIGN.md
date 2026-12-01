# Design

<!-- impeccable:design-schema 1 -->

## Visual World

Dark terminal workspace. Near-black ground, hairline borders, mono labels, one
blue signal colour per surface. The interface behaves like a well-kept code
editor: dense, quiet, no decoration that does not carry information.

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
  decoration. The sticky navbar is the only translucent surface.
- Body copy 46–74ch measure; secondary text ≥4.5:1 contrast.
- Motion: single short reveal/transition vocabulary (0.18s state changes),
  disabled under `prefers-reduced-motion`.
- Browser surfaces themed: selection, scrollbar, focus ring.
- No `content-visibility` on cards (it rendered blank cards off-screen).

## Responsive

- ≤1024px: stack and project grids 2-up, mindset 2-up.
- ≤900px: hero and contact collapse to one column.
- ≤720px: container gutters shrink, section headers stack.
- ≤620px: all card grids single column, stats 2×2, mindset 1-up.
