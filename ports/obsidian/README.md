# Fovea for Obsidian

![Fovea Dusk in Obsidian](screenshot.png)

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Single dual-mode Obsidian theme supporting both appearances automatically:
- **Fovea Dusk** (`.theme-dark`) — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`) for low-light reading and writing.
- **Fovea Paper** (`.theme-light`) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`) for daylight sessions.

Built purely on Obsidian's native CSS custom properties (no remote assets, no `!important`), covering surfaces, typography, headings (`h1`–`h6`), blockquotes, tags, tables, code blocks, callouts, graph view, and Canvas.

## Installation

### Obsidian Community Themes (Recommended)

Install directly from **[Obsidian Community Themes](https://community.obsidian.md/themes/fovea)** (or inside Obsidian via **Settings → Appearance → Themes → Manage → Fovea**).

The standalone Obsidian distribution repository (with root-level `manifest.json`, `theme.css`, `screenshot.png`, and GitHub Releases) is maintained at **[buraksaribas/fovea-obsidian](https://github.com/buraksaribas/fovea-obsidian)**.

### Manual Installation from Monorepo

Copy `ports/obsidian` into your vault's `.obsidian/themes/Fovea` directory (the folder name **must** be `Fovea` to match `manifest.json`):

- **macOS / Linux:**
  ```bash
  git clone https://github.com/buraksaribas/fovea.git ~/.config/fovea
  mkdir -p /path/to/your/vault/.obsidian/themes
  ln -s ~/.config/fovea/ports/obsidian /path/to/your/vault/.obsidian/themes/Fovea
  ```
- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/buraksaribas/fovea.git "$env:USERPROFILE\.config\fovea"
  Copy-Item -Recurse "$env:USERPROFILE\.config\fovea\ports\obsidian" "C:\path\to\your\vault\.obsidian\themes\Fovea"
  ```

## Activation

1. Open **Settings → Appearance → Themes** in Obsidian.
2. Select **Fovea**.
3. Switch **Base color scheme** between **Dark** (**Fovea Dusk**) and **Light** (**Fovea Paper**) or **Adapt to system**.

## Custom CSS Snippets

All 13 Fovea tokens are exposed as `--fovea-*` variables (`--fovea-bg`, `--fovea-surface`, `--fovea-overlay`, `--fovea-border`, `--fovea-fg`, `--fovea-muted`, `--fovea-amber`, `--fovea-sage`, `--fovea-teal`, `--fovea-sand`, `--fovea-clay`, `--fovea-rose`, `--fovea-mauve`) for easy customization in Obsidian CSS snippets.
