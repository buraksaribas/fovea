# Fovea for Firefox

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Provides three WebExtension static theme variants:
- **`fovea/`** — Adaptive theme that follows your OS color scheme automatically (`theme` = **Fovea Paper**, `dark_theme` = **Fovea Dusk**).
- **`fovea-dusk/`** — Dedicated dark theme (`#211f1c` soft warm charcoal + `#dfd7cb` warm parchment).
- **`fovea-paper/`** — Dedicated light theme (`#f2ede4` warm paper + `#332f2a` deep warm ink).

Covers window frame, tabs, toolbar, URL bar focus & selection, icons, popups/menus, sidebars, and the New Tab Page (`about:newtab`).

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
