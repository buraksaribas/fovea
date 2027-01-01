# Fovea for Firefox

Optically calibrated, anti-halation color themes for Firefox covering the window frame, tabs, toolbar, URL bar focus & selection, icons, popups, sidebars, and the New Tab Page (`about:newtab`).

- **Fovea Dusk** — Soft warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`) for low-light browsing.
- **Fovea Paper** — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`) for daylight browsing.
- **Fovea Adaptive** — Automatically switches between **Fovea Dusk** and **Fovea Paper** based on your system or browser theme, with a toolbar switcher (`Auto` / `Dusk` / `Paper`) and full palette sync for theme-aware add-ons (Sidebery, Tree Style Tab, Bitwarden, etc.).

## Install from Firefox Add-ons (Recommended)

Install directly from **[Mozilla Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/fovea/)**.

## One-Click Install via Firefox Color

If you use [Firefox Color](https://color.firefox.com/) (or want to preview and customize Fovea live in your browser), click a link below to load the full palette in one click:

- **[Open Fovea Dusk in Firefox Color](https://color.firefox.com/?theme=XQAAAAIkBAAAAAAAAABBqUqGk9nLKu3inBO148li1rzEU4WDTIbcBSz6BoWsIzhSHaIn9y_9DnBlaVZWCPCvaB58hqHIjJmVnvoqHf4bHE5GUb4BjHbyxlOpaKhxXfP8wnWtQx-gf-pWUWnIFfmFKWkIQ61XfhRYZbFittykN4pp39z4YnY1x5OSZw3hGSztLlPej2gtBHxxNmWYx3m_q229K2bzdvfBrvZ0-Uluv-pIFQcsHg4Ku3W1-VRnuE5I1_E_8ipasqGP4UauFJocIA3HLMQY1R3aRACnfKc2H3Jmj4JYKLZnG_lXBYM7OIZ-4dQV8d-CHBz16p6T9zAeOt9zsYxDJmvAA0DD1obZvIPPL6lycifFxOv59JOYqE-dnhl_Cp0_2joUA5iBEL4WkLx40F0OAKRB-Q57RHqmNWQXBu8qUpHyWvhhs8HVYcLGoHEazR7K_hxFDu3o52GbQxvDTnyFtiIGg2sdog1ABrc-mFS_yf3H1Jnj9YKvf3qyw7E0aDzKDfWsTfpIlxUvwNBf_-5gdYM)**
- **[Open Fovea Paper in Firefox Color](https://color.firefox.com/?theme=XQAAAAI7BAAAAAAAAABBqUqGk9nLKu94oTvca-Y_mxUZGL4eWWoJ1haheAQpcs6iS0wSv9tzfWd0DwikDOwfNmQ9jiBibRKPWlSDobiTgKt5Lahmt7gZ9sWG4OV3zC0ZpKBl_nYKxxZgk1PGZeOCpRQYVwtpu_hdGk2M0atWbjYag-yPKGvHcPMsOwHybIJFYUCtmBQb5NMM_8_JdEE56HsRLyhaVPNqTBnNMGBshEVz62Fyy1xMM1BGmhlinJIVxRBQkOLGqtCbQJXzd1Gbms1uKDF8G8a6ZTzQxETvG8vyyvY7bju0oBKhNDtO7dDvytFYHGq6i_nPJJAncjkXQCOss3jwG-jnD1P0tq8GiwsZcBg7gRUIyczsGBAIPTLb93a_rXCNsbDXmwBmdAE7pxtA7Q0WOLvRrnwExXQKbwqNjvCAnsZp-jRpD_Pco9k1DSTbFP6HRklqUpiaGY3CcQo5fxUfNodKD_E2k3UxO7jT3dTmGA6k7zI9NdlgLOjR7C9PBWzprqRZaOiJRvq7RYy3MuGRKB_-Lhpe)**

## Optional: Styling Internal `about:*` Pages (`userContent.css`)

Firefox does not allow browser themes to style internal `about:*` pages (such as `about:preferences`, `about:addons`, or New Tab accent buttons). To apply Fovea Dusk and Fovea Paper to those pages as well:

1. Open `about:config` and set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`.
2. Open `about:support`, locate **Profile Folder**, and click **Open Folder**.
3. Create a `chrome` folder inside your profile folder and copy `userContent.css` there as `chrome/userContent.css`.
4. Restart Firefox.
