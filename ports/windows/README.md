# Fovea for Windows 10 / 11

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Provides native Windows `.theme` files for both flavors with solid anti-halation desktop backgrounds, Fovea amber accent colors, and matching System/App appearance modes (zero registry hacks, zero third-party patchers):

- **Fovea Dusk** (`fovea-dusk.theme`) — Dark mode (`SystemMode=Dark`, `AppMode=Dark`), solid warm charcoal background (`#211f1c`), warm amber accent (`#d8a05e`).
- **Fovea Paper** (`fovea-paper.theme`) — Light mode (`SystemMode=Light`, `AppMode=Light`), solid warm paper background (`#f2ede4`), warm amber accent (`#9e5d18`).

## Installation & Activation

### Option A: Double-Click (Easiest)

1. Double-click `fovea-dusk.theme` or `fovea-paper.theme`.
2. Windows automatically applies the theme and saves it under **Settings → Personalization → Themes**.

### Option B: Install Both Themes + Wallpapers into Windows Themes Folder

Copy both `.theme` files and matching wallpapers from `wallpapers/` into your user Themes directory so switching between **Fovea Dusk** and **Fovea Paper** in **Settings → Personalization → Themes** updates the wallpaper, accent color, and Dark/Light mode together:

```powershell
Copy-Item .\ports\windows\*.theme, .\wallpapers\*.jpg "$env:LOCALAPPDATA\Microsoft\Windows\Themes\"
```

## Notes

- Pairing `fovea-dusk.theme` / `fovea-paper.theme` with the adaptive **Fovea** Firefox theme and **Fovea** Antigravity theme automatically switches their Dark/Light flavors whenever you switch between Fovea Dusk and Fovea Paper in Windows Settings.
- To show the amber accent on title bars and window borders as well, enable **Show accent color on title bars and window borders** under **Settings → Personalization → Colors**.
