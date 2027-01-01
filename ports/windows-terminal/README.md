# Fovea for Windows Terminal

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Includes both flavors:
- **Fovea Dusk** (`dark`)
- **Fovea Paper** (`light`)

## Installation

### Option A (Recommended): JSON Fragment Extension

1. Copy `fovea.json` to:
   ```text
   %LOCALAPPDATA%\Microsoft\Windows Terminal\Fragments\Fovea\fovea.json
   ```
   (Create the `Fragments\Fovea` directory if it does not exist.)
2. Restart Windows Terminal.
3. Open **Settings → Profiles → Appearance → Color scheme** and select **Fovea Dusk** or **Fovea Paper**.

### Option B: Manual `settings.json`

1. Open Windows Terminal **Settings** and click **Open JSON file**.
2. Paste the contents of `fovea-dusk.json` and/or `fovea-paper.json` into the `"schemes"` array.
3. *(Optional — tab bar & window chrome)* Paste the entries from `themes.json` into the `"themes"` array, then set:
   ```json
   "theme": "Fovea Dusk"
   ```
   (or `"theme": { "dark": "Fovea Dusk", "light": "Fovea Paper" }` to follow system appearance).
