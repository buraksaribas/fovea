# Fovea for Google Antigravity

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Registers a paired **Fovea** theme preset across both Dark and Light modes (pure anti-halation color palette, no wallpapers):
- **Fovea Dusk** (`mode: "dark"`) — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`).
- **Fovea Paper** (`mode: "light"`) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`).

Includes full core seeds, elevated surfaces, Strong Contrast overrides, status colors, and all 18 Prism syntax tokens.

## Installation

Copy (or symlink) `ports/antigravity` into your global Antigravity plugins directory as `fovea`:

- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/buraksaribas/fovea.git "$env:USERPROFILE\.config\fovea"
  Copy-Item -Recurse "$env:USERPROFILE\.config\fovea\ports\antigravity" "$env:USERPROFILE\.gemini\config\plugins\fovea"
  ```
- **macOS / Linux:**
  ```bash
  git clone https://github.com/buraksaribas/fovea.git ~/.config/fovea
  mkdir -p ~/.gemini/config/plugins
  ln -s ~/.config/fovea/ports/antigravity ~/.gemini/config/plugins/fovea
  ```

## Activation

1. Open **Plugins / Customizations → Fovea** and click **Apply** under **Themes** (if newly added, reload/restart Antigravity if it does not appear immediately).
2. Switch between Dark (**Fovea Dusk**) and Light (**Fovea Paper**) or revert to **Default** anytime under **Settings → Appearance → Preset**.
