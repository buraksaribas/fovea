# Fovea

Optically calibrated, anti-halation colorscheme ecosystem designed for myopia, astigmatism, and long coding sessions.

## Flavors

- **Fovea Dusk** (`#211f1c` soft warm charcoal + `#dfd7cb` warm parchment) — Low blue light, reduced halation for night and low-light sessions.
- **Fovea Paper** (`#f2ede4` warm paper + `#332f2a` deep warm ink) — High clarity for daylight and bright rooms.

## Structure

- `palette/fovea.json` — Single source of truth for all flavors and color tokens.
- `scripts/build.mjs` — Zero-dependency generator with WCAG contrast reporting.
- `ports/bash/` — Bash prompt (truecolor, no hostname) and `fzf` color config.

## Roadmap (Next Ports)

- `ports/windows-terminal`
- `ports/vscode`
- `ports/antigravity`
- `ports/obsidian`

## Build

```bash
node scripts/build.mjs
