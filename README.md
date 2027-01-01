# Fovea

Optically calibrated, anti-halation colorscheme ecosystem designed for myopia, astigmatism, and long coding sessions.

Fovea avoids harsh pure black (`#000000`) and pure white (`#ffffff`) extremes, pairing warm low-blue-light surfaces with restrained, contrast-checked accents to reduce visual fatigue and halation glow across editors, terminals, and shells.

## Design Principles

- **Anti-halation luminance envelope** — Soft warm charcoal (`#211f1c`) and warm parchment (`#dfd7cb`) instead of stark black/white glare.
- **Low blue light** — Organic warm accents and a muted slate-blue ANSI channel to minimize chromatic aberration.
- **WCAG-checked contrast** — Every build prints relative luminance contrast ratios across all flavors.
- **Single source of truth** — All ports are generated from [`palette/fovea.json`](palette/fovea.json) by a zero-dependency Node.js build script.

## Flavors & Palette

- **Fovea Dusk** (`dark`) — Low blue light, reduced halation for night and low-light sessions.
- **Fovea Paper** (`light`) — Warm paper surfaces with deep ink contrast for daylight and bright rooms.

| Token | Fovea Dusk | Fovea Paper | Role |
| --- | --- | --- | --- |
| `bg` | `#211f1c` | `#f2ede4` | Primary background |
| `surface` | `#2a2723` | `#e7e0d3` | Elevated surfaces, sidebars, status bars |
| `overlay` | `#332f2a` | `#ddd4c4` | Active selections, popups, hover states |
| `border` | `#3d3832` | `#cfc6b6` | Subtle dividers and borders |
| `fg` | `#dfd7cb` | `#332f2a` | Primary text |
| `muted` | `#968d80` | `#736b5e` | Comments, line numbers, secondary text |
| `amber` | `#d8a05e` | `#9e5d18` | Primary accent, functions, cursors, warnings |
| `sage` | `#8eb08e` | `#3f6b47` | Strings, additions, success states |
| `teal` | `#85aba5` | `#2f6a66` | Types, classes, paths, info states |
| `sand` | `#c9b078` | `#85641b` | Properties, attributes, parameters |
| `clay` | `#cf8b72` | `#a64d32` | Numbers, constants, operators, escapes |
| `rose` | `#cf7470` | `#a63a3a` | Errors, deletions, tags, language builtins |
| `mauve` | `#b594a8` | `#7a4c6b` | Keywords, control flow, storage modifiers |

## Ports

| Tool | Location | Highlights |
| --- | --- | --- |
| **Antigravity** | [`ports/antigravity/`](ports/antigravity/README.md) | Paired Dark/Light UI theme plugin with Strong Contrast overrides and Prism syntax tokens |
| **Obsidian** | [`ports/obsidian/`](ports/obsidian/README.md) | Dual-mode CSS theme — [Obsidian Community Themes](https://community.obsidian.md/themes/fovea) |
| **Firefox** | [`ports/firefox/`](ports/firefox/README.md) | Adaptive & standalone themes — [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/fovea/), Firefox Color, optional `userContent.css` |
| **VS Code** | [`ports/vscode/`](ports/vscode/README.md) | Full workbench, TextMate, semantic highlighting, integrated terminal — [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=burksribs.fovea-theme) |
| **Neovim** | [`ports/neovim/`](ports/neovim/README.md) | Pure Lua colorscheme plugin, Treesitter, LSP, diagnostics, popular plugins, lualine themes |
| **Windows Terminal** | [`ports/windows-terminal/`](ports/windows-terminal/README.md) | Drop-in JSON Fragment Extension, standalone schemes, optional tab bar UI themes |
| **tmux** | [`ports/tmux/`](ports/tmux/README.md) | Status bar, tabs, pane borders, copy mode, popups, menus, dynamic loader (no Nerd Fonts required) |
| **Bash & fzf** | [`ports/bash/`](ports/bash/README.md) | Truecolor prompt with Git branch indicator and matching `FZF_DEFAULT_OPTS` |

## Building from Source

Requires Node.js 18+ with zero external dependencies:

```bash
git clone https://github.com/buraksaribas/fovea.git
cd fovea
node scripts/build.mjs
```

Running `node scripts/build.mjs` prints the WCAG contrast report for both flavors and regenerates all ports under `ports/`.

## Contributing & Adding a New Port

1. Add a generator module under `scripts/ports/<tool>.mjs` using tokens from `palette/fovea.json` and helpers from `scripts/lib/color.mjs`.
2. Register the new port in `scripts/build.mjs` and run `node scripts/build.mjs`.
3. Add installation instructions in `ports/<tool>/README.md` and link it in the table above.
4. Open a pull request.

## Roadmap

- Community-contributed terminal, editor, and app ports (e.g. Ghostty, Alacritty, WezTerm, Zsh/Starship, Zed)

## License

MIT — see [LICENSE](LICENSE).
