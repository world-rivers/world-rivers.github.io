# Design

World Rivers' site is one river read downstream: a column of real Sentinel-2 imagery runs down the left of the page, from the source (top) to the sea (bottom), and each river is a reach of it.

## Grounds (taken from the water)

| Token | Value | Use |
|---|---|---|
| `--highland` | `#1d3328` | Source: header and first viewport |
| `--highland-2` | `#26402f` | Ribbon behind images while they load |
| `--silt` | `#c08a3e` | The rivers list (committed field, ~40% of the page); primary button on dark grounds |
| `--sea` / `--sea-2` | `#0d4560` / `#0a3a52` | Mouth: "Cómo se hace", channels, footer |
| `--ink` / `--ink-soft` | `#1b130b` / `#3a2a17` | Text on silt (soft = 4.56:1, the minimum; do not lighten) |
| `--foam` / `--foam-soft` / `--sea-soft` | `#eef2ea` / `#c9d6cc` / `#bcd3dd` | Text on green and blue |

There are no other colours. Imagery is the only material: no cards, no shadows, no gradients except the dark veil behind the readout.

## Type

Archivo (self-hosted, variable weight 300–900, roman and italic).
- H1: 800, `clamp(2.5rem, …, 5.6rem)`, tracking −0.025em, max 14ch.
- River names: **italic** 750, like hydrography lettered on maps. Wherever a river name appears (readout, headings, facts terms) it is italic.
- Body 1.0625rem / 1.55; numbers tabular in readouts, metadata and reels lists.

## Components

- **Reach** (`.reach`): grid of ribbon (40%) + body. Under 860px the ribbon becomes a 42vh band (34vh in the hero) above the body.
- **Ribbon** (`.ribbon`): `object-fit: cover` image at 112% height drifting downstream with a view timeline (off with reduced motion). 1px light hairline on its right edge.
- **Readout** (`.readout`): the videos' on-screen label: italic river name, place, coordinates (N/S, E/O or W by language, decimal comma in Spanish) and a true-scale km bar computed from `imagen.ancho_km`. Sticky to the viewport bottom on desktop; fades from 55% to full opacity when its reach arrives.
- **Buttons**: pill, 2.9rem tall. Primary = silt on dark grounds, ink on silt. Secondary = 1.5px outline.
- **Reels list**: hairline rows, two-digit order number, title, three round icon links (Shorts, Facebook, TikTok) with full aria-labels.
- **Facts / channels**: hairline-ruled rows on the sea ground; no cards.
- Icons: Simple Icons paths (CC0) as an inline SVG sprite.

## Structure (since 2 Dec)

- Home: hero, then one reach per region with published rivers (`.reach--region`: region image in the ribbon, italic region name, river names, "Ver los ríos"), then "Más regiones" (`.soon`: ink plate + hairline list with "Próximamente"), then the mouth.
- Region page (hash `#region-<id>`, `#rio-<id>`): ink plate with "← Todas las regiones" and the region title; one reach per river with description; videos inside a `<details>` opened by a primary pill.
- Plates (`--ink` ground, silt italic) mark chapter starts in the ribbon column.

## Rules

- A published river needs its image strip; the blank-ribbon fallback is for emergencies.
- Imagery: Sentinel-2 L2A median, gamma 1/1.7, saturation ×1.10, rotated so downstream points down. Record each raster in `img/PROVENANCE.json`.
- Focus ring 3px silt (ink on the silt ground); selection silt/ink; scrollbar silt on green.
- One motion idea only (downstream drift + readout fade). Nothing slides in.
