# Fovea for tmux

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Includes both flavors with clean, distraction-free styling (no Nerd Fonts required) and exposed `#{@fovea_*}` options:
- **Fovea Dusk** (`fovea-dusk.conf`) — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`).
- **Fovea Paper** (`fovea-paper.conf`) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`).
- **Dynamic loader** (`fovea.tmux`) — Selects flavor from `@fovea_flavor` or `$FOVEA_FLAVOR` (default: `dusk`).

## Installation

First, clone the repository:

```bash
git clone https://github.com/buraksaribas/fovea.git ~/.config/fovea
```

### Option A: Direct `source-file` (Recommended)

Add to `~/.tmux.conf`:

```tmux
source-file ~/.config/fovea/ports/tmux/fovea-dusk.conf
# or:
# source-file ~/.config/fovea/ports/tmux/fovea-paper.conf
```

### Option B: Dynamic Loader

Reads `@fovea_flavor`, falling back to `$FOVEA_FLAVOR` (exported by `ports/bash/fovea-*.sh`) and then `dusk`:

```tmux
set -g @fovea_flavor "dusk" # or "paper" (omit to follow $FOVEA_FLAVOR)
run-shell ~/.config/fovea/ports/tmux/fovea.tmux
```

## Truecolor Setup

Make sure truecolor is enabled in `~/.tmux.conf`:

```tmux
set -g default-terminal "tmux-256color"
set -as terminal-features ",*:RGB"
```

## Custom Formats

All 13 palette tokens plus `@fovea_flavor` and `@fovea_accent_fg` are exposed as global user options (e.g. `#{@fovea_bg}`, `#{@fovea_surface}`, `#{@fovea_amber}`, `#{@fovea_teal}`, `#{@fovea_muted}`).
