# Fovea for Windows 10 / 11

Native Windows `.theme` files for both flavors with matching anti-halation wallpapers (plus solid fallback backgrounds), Fovea amber accent colors, and matching System/App appearance modes (zero registry hacks, zero third-party patchers):

- **Fovea Dusk** (`fovea-dusk.theme`) — Dark mode, warm charcoal background (`#211f1c`), warm amber accent (`#d8a05e`), matching twilight wallpaper.
- **Fovea Paper** (`fovea-paper.theme`) — Light mode, warm paper background (`#f2ede4`), warm amber accent (`#9e5d18`), matching daylight wallpaper.

## Installation & Activation

### Install Themes + Wallpapers (Recommended)

Copy both `.theme` files and matching wallpapers from `wallpapers/` into your Windows Themes folder so switching between **Fovea Dusk** and **Fovea Paper** in **Settings → Personalization → Themes** updates the wallpaper, accent color, and Dark/Light mode together:

```powershell
Copy-Item .\ports\windows\*.theme, .\wallpapers\*.jpg "$env:LOCALAPPDATA\Microsoft\Windows\Themes\"
```

Then open **Settings → Personalization → Themes** and select **Fovea Dusk** or **Fovea Paper** (or double-click either `.theme` file directly).

## Notes

- Switching between **Fovea Dusk** and **Fovea Paper** in Windows automatically updates adaptive **Fovea** themes in Firefox, VS Code, Obsidian, and Antigravity.
- To show the amber accent on title bars and window borders as well, enable **Show accent color on title bars and window borders** under **Settings → Personalization → Colors**.
