# Fovea for Bash & fzf

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Provides a clean truecolor `PS1` prompt (with active Git branch display), exports `FOVEA_FLAVOR`, and configures matching `FZF_DEFAULT_OPTS` for both flavors:
- **Fovea Dusk** (`fovea-dusk.sh`) — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`).
- **Fovea Paper** (`fovea-paper.sh`) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`).

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/buraksaribas/fovea.git ~/.config/fovea
   ```
2. Source your preferred flavor in `~/.bashrc`:
   ```bash
   source ~/.config/fovea/ports/bash/fovea-dusk.sh
   # or:
   # source ~/.config/fovea/ports/bash/fovea-paper.sh
   ```
3. Reload your shell (`source ~/.bashrc`).

## Integration with tmux

Sourcing `fovea-dusk.sh` or `fovea-paper.sh` exports `FOVEA_FLAVOR` (`dusk` or `paper`), which `ports/tmux/fovea.tmux` automatically detects when `@fovea_flavor` is not explicitly set.
