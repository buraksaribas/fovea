# Fovea for Firefox

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Provides four WebExtension theme variants:
- **`fovea-adaptive/` (Recommended for true adaptive switching)** — Dynamic theme extension using `browser.theme.update()` + `prefers-color-scheme` listener (with a toolbar popup for `Auto` / `Fovea Dusk` / `Fovea Paper`). Unlike Firefox's static `dark_theme` key, this updates `browser.theme.getCurrent()` properly so theme-aware add-ons (Sidebery, Tree Style Tab, Bitwarden, etc.) always receive the active Dark or Light palette.
- **`fovea/`** — Static adaptive theme (`theme` = **Fovea Paper**, `dark_theme` = **Fovea Dusk**).
- **`fovea-dusk/`** — Dedicated static dark theme (`#211f1c` soft warm charcoal + `#dfd7cb` warm parchment).
- **`fovea-paper/`** — Dedicated static light theme (`#f2ede4` warm paper + `#332f2a` deep warm ink).

Covers window frame, tabs, toolbar, URL bar focus & selection, icons, popups/menus, sidebars, and the New Tab Page (`about:newtab`).

## Install from Firefox Add-ons (Recommended)

Install directly from **[Mozilla Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/fovea/)**.

## One-Click Install via Firefox Color (No Custom `.xpi` Needed)

If you use the official [Firefox Color](https://color.firefox.com/) add-on (or want to preview and customize Fovea live in your browser), click a link below to load all 36 palette colors directly:

- **[Open Fovea Dusk in Firefox Color](https://color.firefox.com/?theme=XQAAAAIkBAAAAAAAAABBqUqGk9nLKu3inBO148li1rzEU4WDTIbcBSz6BoWsIzhSHaIn9y_9DnBlaVZWCPCvaB58hqHIjJmVnvoqHf4bHE5GUb4BjHbyxlOpaKhxXfP8wnWtQx-gf-pWUWnIFfmFKWkIQ61XfhRYZbFittykN4pp39z4YnY1x5OSZw3hGSztLlPej2gtBHxxNmWYx3m_q229K2bzdvfBrvZ0-Uluv-pIFQcsHg4Ku3W1-VRnuE5I1_E_8ipasqGP4UauFJocIA3HLMQY1R3aRACnfKc2H3Jmj4JYKLZnG_lXBYM7OIZ-4dQV8d-CHBz16p6T9zAeOt9zsYxDJmvAA0DD1obZvIPPL6lycifFxOv59JOYqE-dnhl_Cp0_2joUA5iBEL4WkLx40F0OAKRB-Q57RHqmNWQXBu8qUpHyWvhhs8HVYcLGoHEazR7K_hxFDu3o52GbQxvDTnyFtiIGg2sdog1ABrc-mFS_yf3H1Jnj9YKvf3qyw7E0aDzKDfWsTfpIlxUvwNBf_-5gdYM)**
- **[Open Fovea Paper in Firefox Color](https://color.firefox.com/?theme=XQAAAAI7BAAAAAAAAABBqUqGk9nLKu94oTvca-Y_mxUZGL4eWWoJ1haheAQpcs6iS0wSv9tzfWd0DwikDOwfNmQ9jiBibRKPWlSDobiTgKt5Lahmt7gZ9sWG4OV3zC0ZpKBl_nYKxxZgk1PGZeOCpRQYVwtpu_hdGk2M0atWbjYag-yPKGvHcPMsOwHybIJFYUCtmBQb5NMM_8_JdEE56HsRLyhaVPNqTBnNMGBshEVz62Fyy1xMM1BGmhlinJIVxRBQkOLGqtCbQJXzd1Gbms1uKDF8G8a6ZTzQxETvG8vyyvY7bju0oBKhNDtO7dDvytFYHGq6i_nPJJAncjkXQCOss3jwG-jnD1P0tq8GiwsZcBg7gRUIyczsGBAIPTLb93a_rXCNsbDXmwBmdAE7pxtA7Q0WOLvRrnwExXQKbwqNjvCAnsZp-jRpD_Pco9k1DSTbFP6HRklqUpiaGY3CcQo5fxUfNodKD_E2k3UxO7jT3dTmGA6k7zI9NdlgLOjR7C9PBWzprqRZaOiJRvq7RYy3MuGRKB_-Lhpe)**

## Quick Preview (Temporary Add-on)

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on...**.
3. Select `manifest.json` inside `ports/firefox/fovea/`, `ports/firefox/fovea-dusk/`, or `ports/firefox/fovea-paper/`.

## Packaging as `.xpi` (For AMO or Permanent Install)

Zip the contents of your chosen variant directory (with `manifest.json` at the root of the archive):

```bash
cd ports/firefox/fovea-dusk
zip -r ../fovea-dusk.xpi manifest.json icon.png
```

- **Standard Firefox:** Upload the `.xpi` to [addons.mozilla.org (AMO)](https://addons.mozilla.org/developers/) (Listed or Unlisted self-distribution) to receive a Mozilla-signed `.xpi`, then install it permanently.
- **Firefox Developer Edition / Nightly / LibreWolf / Zen:** You can install the `.xpi` directly after setting `xpinstall.signatures.required` to `false` in `about:config`.

## Optional: Styling `about:preferences`, `about:addons`, and New Tab Buttons (`userContent.css`)

Firefox's WebExtension Theme API intentionally does not allow extensions to override internal `about:*` page accent buttons or links (such as the purple buttons on `about:newtab` or `about:preferences`).

To apply Fovea Dusk and Fovea Paper to all internal Firefox `about:*` pages as well:

1. Open `about:config` and set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`.
2. Open `about:support`, find **Profile Folder**, and click **Open Folder**.
3. Create a `chrome` folder inside your profile folder and copy `ports/firefox/userContent.css` into `chrome/userContent.css`.
4. Restart Firefox.
