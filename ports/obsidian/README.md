# Fovea for Obsidian

![Fovea Dusk in Obsidian](screenshot.png)

Single dual-mode Obsidian theme supporting both appearances automatically:
- **Fovea Dusk** (Dark) — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`) for low-light reading and writing.
- **Fovea Paper** (Light) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`) for daylight sessions.

Built purely on Obsidian's native CSS custom properties (no remote assets, no `!important`), covering surfaces, typography, headings (`h1`–`h6`), blockquotes, tags, tables, code blocks, callouts, graph view, and Canvas.

## Installation

### Obsidian Community Themes (Recommended)

Install directly from **[Obsidian Community Themes](https://community.obsidian.md/themes/fovea)**, or inside Obsidian via **Settings → Appearance → Themes → Manage → Fovea**.

### Manual Installation

Copy `manifest.json` and `theme.css` into your vault's `.obsidian/themes/Fovea/` folder (the folder name must be `Fovea`), then select **Fovea** under **Settings → Appearance → Themes**.

## Activation

1. Open **Settings → Appearance → Themes** in Obsidian.
2. Select **Fovea**.
3. Switch **Base color scheme** between **Dark** (**Fovea Dusk**), **Light** (**Fovea Paper**), or **Adapt to system**.

## Custom CSS Snippets

All 13 Fovea tokens are exposed as `--fovea-*` variables (`--fovea-bg`, `--fovea-surface`, `--fovea-overlay`, `--fovea-border`, `--fovea-fg`, `--fovea-muted`, `--fovea-amber`, `--fovea-sage`, `--fovea-teal`, `--fovea-sand`, `--fovea-clay`, `--fovea-rose`, `--fovea-mauve`) for customization in Obsidian CSS snippets.
