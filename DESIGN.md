# Design

<!-- impeccable:design-schema 1 -->

## Visual World

Dark editorial portfolio with a terminal accent. The layout language is adapted
from the uixNinja product-design-engineer portfolio pattern (floating pill nav,
eyebrow labels, oversized left-aligned display type, soft lifted cards,
alternating case-study rows, label/value rows, centered closing CTA), rebuilt
around Kalimuthu's backend-engineering content and the existing terminal palette.

## Tokens

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#07090d` | page ground |
| `--color-panel` | `#0b0e14` | cards |
| `--color-panel2` | `#0f131b` | raised surface |
| `--color-text` | `#e9edf7` | primary text |
| `--color-muted` | `#8b93a7` | secondary text |
| `--color-line` | `#1d2330` | hairlines |
| `--color-blue` | `#4d7cff` | primary action / accent |
| `--color-violet` | `#8a5cf6` | frontend / AI chips |
| `--color-green` | `#55d49a` | status / infra chips |

Type: Space Grotesk (display), Inter (body), DM Mono (labels, meta, code).

## Layout

- Container: `min(1200px, 100% - 56px)`; 32px gutters below 760px.
- Sections: `padding-block: clamp(56px, 6.5vw, 92px)`; no rules between
  sections — rhythm comes from spacing and eyebrow labels.
- Section header: flex row, eyebrow + display heading on the left, a 40ch
  supporting line bottom-aligned right; stacks at 760px.
- Work: 6 alternating two-column rows (visual 52% / copy 48%), flipping sides
  with `.work-row.flip`; collapses to visual-then-copy at 900px.
- Stack / about: 190–240px label column + flexible value column on hairlines.
- Experience: fixed 110px year column + flexible entry.
- Focus: 2×2 soft cards; contact: centered CTA.

## Components

- `.nav-shell` sticky with a `fit-content` pill nav, blur only on the nav.
- `.eyebrow`: mono uppercase 0.63rem, 0.14em tracking, 16px rule before text.
- `.pill`: 999px radius, 24px circular icon well; primary is flat blue.
- `.soft` / `.soft-card`: 18–22px radius, 1px white 6% border, faint top
  radial highlight, offset blur shadow.
- `.work-visual` + `.mock`: a small coded UI mock per project (no raster
  assets), marked `aria-hidden` as illustration.
- `.chip`: 999px radius, mono 0.62rem, hue-tinted by area.

## Craft Rules

- Tracking floor `-0.04em` on display text; eyebrow labels use positive
  tracking because they are uppercase micro-type.
- No gradient text, no section numbers, no glass decoration beyond the nav.
- Body copy 40–72ch measure; secondary text ≥4.5:1 contrast.
- Motion: 0.16–0.18s state transitions and a 2px card lift only; disabled under
  `prefers-reduced-motion`.
- Browser surfaces themed: selection, scrollbar, focus ring.

## Responsive

- ≤1024px: nav links tighten.
- ≤900px: hero and work rows stack; section sub-lines left-align.
- ≤760px: pill nav collapses to brand + toggle sheet; label/value rows stack.
- 390px: no horizontal overflow; display type floors at 2.35rem.

## Reference

Dribbble shot 27861007 (`uixNinja — Product Design Engineer Portfolio`) is
WAF-blocked to automated fetch; the pattern was derived from the live site it
showcases (`uixninja.com`). No assets were copied.
