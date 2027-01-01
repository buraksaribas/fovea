# Fovea Theme

Optically calibrated, anti-halation color themes designed for myopia, astigmatism, and long coding sessions.

Fovea avoids harsh pure black (`#000000`) and pure white (`#ffffff`) extremes, pairing warm low-blue-light surfaces with restrained, high-readability syntax accents to reduce eye strain and halation glow.

## Included Themes

- **Fovea Dusk** (`vs-dark`) — Soft warm charcoal (`#211f1c`) with warm parchment ink (`#dfd7cb`) for night and low-light environments.
- **Fovea Paper** (`vs`) — Warm paper (`#f2ede4`) with deep warm ink (`#332f2a`) for daylight and bright rooms.

## Highlights

- **Warm luminance ceiling** — No stark pure black/white glare or neon saturation.
- **Full workbench parity** — Cohesive styling across editor, sidebar, tabs, menus, command center, notifications, diff editor, and git decorations with zero default blue bleed.
- **Integrated terminal** — Matched 16-color ANSI palette including a muted slate-blue designed to minimize chromatic aberration.
- **Semantic highlighting** — Tuned TextMate and semantic token rules for JS/TS, Python, Rust, Go, C/C++, HTML/JSX, CSS, JSON, YAML, TOML, Markdown, Bash, and Diff.
- **Bracket pair colorization** — Harmonized 6-level bracket colors using the warm Fovea accent ramp.
- **Contrast-checked palette** — Primary tokens and UI controls are verified against WCAG luminance contrast ratios.

## Palette

| Token | Fovea Dusk | Fovea Paper |
| --- | --- | --- |
| `bg` | `#211f1c` | `#f2ede4` |
| `surface` | `#2a2723` | `#e7e0d3` |
| `overlay` | `#332f2a` | `#ddd4c4` |
| `border` | `#3d3832` | `#cfc6b6` |
| `fg` | `#dfd7cb` | `#332f2a` |
| `muted` | `#968d80` | `#736b5e` |
| `amber` | `#d8a05e` | `#9e5d18` |
| `sage` | `#8eb08e` | `#3f6b47` |
| `teal` | `#85aba5` | `#2f6a66` |
| `sand` | `#c9b078` | `#85641b` |
| `clay` | `#cf8b72` | `#a64d32` |
| `rose` | `#cf7470` | `#a63a3a` |
| `mauve` | `#b594a8` | `#7a4c6b` |

## Usage

1. Install **[Fovea Theme](https://marketplace.visualstudio.com/items?itemName=burksribs.fovea-theme)** (`burksribs.fovea-theme`) from the Visual Studio Code Marketplace.
2. Open the Color Theme picker with `Ctrl+K Ctrl+T` (`Cmd+K Cmd+T` on macOS).
3. Select **Fovea Dusk** or **Fovea Paper**.

### Auto-switching with OS appearance

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Fovea Dusk",
  "workbench.preferredLightColorTheme": "Fovea Paper"
}
```

## Building from Source

This extension is generated from the single-source palette in the [Fovea repository](https://github.com/buraksaribas/fovea). To package a `.vsix` locally, run inside `ports/vscode`:

```bash
npx @vscode/vsce package
```

## License

MIT — Copyright (c) 2026-2027 Burak Sarıbaş
