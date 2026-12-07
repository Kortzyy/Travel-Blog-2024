# Far Afield — Design system

Direction: **an editorial travel magazine**. Warm paper and ink, a high-contrast display serif, generous
whitespace, large confident photography and restrained motion. Every value lives as a token at the top of
`styles.css`.

## Colour

| Token | Hex | Use | Contrast on `--paper` |
|---|---|---|---|
| `--paper` | `#F7F3EC` | Page background | — |
| `--paper-sunk` | `#EFE8DC` | Alternate sections | — |
| `--card` | `#FFFDF9` | Cards, tips, fact bar | — |
| `--ink` | `#1A1916` | Headings, primary text | 15.9 : 1 |
| `--ink-soft` | `#46423B` | Body copy | 9.0 : 1 |
| `--muted` | `#655F55` | Captions, meta | 5.7 : 1 |
| `--accent` | `#A3431C` | Terracotta: eyebrows, links | 5.6 : 1 |
| `--night` | `#14201E` | Footer, mobile menu | `--on-night` 14.4 : 1 |
| `--gold` | `#D4B27A` | Accent on dark only | 8.3 : 1 on night |

**Destination themes** (`[data-dest]`) set `--dest-ink`, the accent text colour (≥ 6 : 1 on paper),
and `--ph-a` / `--ph-b`, the placeholder duotone (white text ≥ 12 : 1 on the darker tone).

| Slug | `--dest-ink` | Duotone |
|---|---|---|
| new-zealand | `#2C5A4C` fern | `#1F3A34` → `#4E7768` |
| kyoto | `#963224` lacquer | `#4A1E19` → `#A2412F` |
| amalfi-coast | `#1B5A82` sea | `#0E3350` → `#2F7DA6` |
| sacred-valley | `#86491B` adobe | `#3A291D` → `#8C5A2E` |
| marrakech | `#9E3C2A` rose city | `#57241F` → `#B5583F` |
| oaxaca | `#8A2D59` bougainvillea | `#3A1C3E` → `#A9476A` |

## Typography

- **Display:** Fraunces (variable, optical sizing), weights 300–450, with italics used for emphasis in headlines.
- **Text and UI:** Inter 400–600. Body text is 16–17 px with a line height of 1.65 and a line length of about 66 characters.
- **Fluid scale:** `--step--1` … `--step-5`, from 13 px up to 100 px, set with `clamp()`. Headings use `text-wrap: balance`.
- **Eyebrows:** 12 px uppercase with 0.16em tracking and a 28 px rule before them.

## Layout

- **Container:** `min(100% − 2 × gutter, 1320px)`. The gutter is fluid, from 20 to 40 px.
- **Grid:** 12 columns (`.grid`). Children span the full width by default, and components assign their own spans.
- **Breakpoints (mobile-first):** 640 px (two columns), 860 px (desktop nav), 900 px (split layouts), 1024 px (three columns).
- **Section rhythm:** `--space-section` is fluid from 72 to 136 px. Two consecutive plain sections share one gap.

## Components

`site-header` / `site-nav` (transparent over a hero, solid on scroll, hidden while scrolling down, full-screen on mobile) ·
`hero` · `facts` · `toc` · `media` (photo frame with placeholder fallback) · `dest-card` · `story-card` ·
`chip` filters · `gallery` + lightbox · `highlight` (alternating rows) · `day` (itinerary) · `tip` ·
`pager` · `season-table` · `band` (photo band) · `site-footer`.

## Motion

- Reveal on scroll: 28 px rise and fade over 700 ms with `cubic-bezier(.16,1,.3,1)`, staggered 90 ms within grids.
- Hover: images scale 1.045 over 900 ms, and link underlines draw left to right.
- The hero image eases in from a 1.08 scale, and hero text rises in sequence.
- `prefers-reduced-motion` turns all of this off, and everything stays visible without JavaScript.

## Accessibility checklist

- Skip link, landmarks, one `h1` per page, labelled sections and a breadcrumb `nav`.
- All text pairs meet WCAG AA, and hero text sits on a gradient scrim.
- Visible `:focus-visible` rings, and touch targets of at least 44 px for nav, chips, buttons and tags.
- Mobile menu: `aria-expanded`, focus moves into the menu, and Esc closes it and returns focus.
- Filters: `aria-pressed` chips, a live status message and deep links (`?from=kyoto`).
- Lightbox: native `<dialog>`, arrow-key navigation, Esc to close and focus returned to the thumbnail.
- The season table is a real `<table>` with header scopes and text labels behind the dots.
