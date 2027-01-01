import { mix } from '../lib/color.mjs';

function buildFirefoxColors(flavor) {
  const c = flavor.colors;
  const isDark = flavor.appearance === 'dark';
  const accentFg = isDark ? c.bg : mix(c.bg, '#ffffff', 0.6);

  return {
    // Window frame & tabs
    frame: c.bg,
    frame_inactive: c.surface,
    tab_background_text: c.muted,
    tab_selected: c.surface,
    tab_text: c.fg,
    tab_line: c.amber,
    tab_loading: c.amber,

    // Toolbar & URL bar
    toolbar: c.surface,
    toolbar_text: c.fg,
    toolbar_top_separator: c.border,
    toolbar_bottom_separator: c.border,
    toolbar_vertical_separator: c.border,
    toolbar_field: c.bg,
    toolbar_field_text: c.fg,
    toolbar_field_border: c.border,
    toolbar_field_focus: c.bg,
    toolbar_field_text_focus: c.fg,
    toolbar_field_border_focus: c.amber,
    toolbar_field_highlight: c.amber,
    toolbar_field_highlight_text: accentFg,

    // Icons & toolbar buttons
    icons: c.muted,
    icons_attention: c.amber,
    button_background_hover: c.overlay,
    button_background_active: c.border,

    // Popups & menus
    popup: c.surface,
    popup_text: c.fg,
    popup_border: c.border,
    popup_highlight: c.overlay,
    popup_highlight_text: c.fg,

    // Sidebars
    sidebar: c.surface,
    sidebar_text: c.fg,
    sidebar_border: c.border,
    sidebar_highlight: c.overlay,
    sidebar_highlight_text: c.fg,

    // New Tab Page
    ntp_background: c.bg,
    ntp_card_background: c.surface,
    ntp_text: c.fg,
  };
}

function baseManifest(spec, { id, name, description }) {
  return {
    manifest_version: 2,
    name,
    version: spec.version,
    description,
    author: 'Burak Sarıbaş',
    homepage_url: 'https://github.com/buraksaribas/fovea',
    icons: {
      256: 'icon.png',
    },
    browser_specific_settings: {
      gecko: {
        id,
        strict_min_version: '109.0',
      },
    },
  };
}

export function buildFirefoxFlavorManifest(spec, key, flavor) {
  const mode = flavor.appearance;
  return {
    ...baseManifest(spec, {
      id: `fovea-${key}@fovea.theme`,
      name: flavor.name,
      description: `${flavor.name} — ${spec.description}`,
    }),
    theme: {
      properties: {
        color_scheme: mode,
        content_color_scheme: mode,
      },
      colors: buildFirefoxColors(flavor),
    },
  };
}

export function buildFirefoxAdaptiveManifest(spec) {
  return {
    ...baseManifest(spec, {
      id: 'fovea@fovea.theme',
      name: spec.name,
      description: `${spec.description} Adapts automatically between Fovea Paper (light) and Fovea Dusk (dark).`,
    }),
    theme: {
      properties: {
        color_scheme: 'system',
        content_color_scheme: 'system',
      },
      colors: buildFirefoxColors(spec.flavors.paper),
    },
    dark_theme: {
      colors: buildFirefoxColors(spec.flavors.dusk),
    },
  };
}
