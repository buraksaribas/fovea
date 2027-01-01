import { alpha, mix } from '../lib/color.mjs';

export function buildAntigravityPluginJson(spec) {
  return {
    $schema: 'https://antigravity.google/schemas/v1/plugin.json',
    name: 'fovea',
    displayName: 'Fovea',
    version: spec.version,
    description: spec.description,
    author: {
      name: 'Burak Sarıbaş',
      url: 'https://github.com/buraksaribas',
    },
    homepage: 'https://github.com/buraksaribas/fovea',
    repository: 'https://github.com/buraksaribas/fovea',
    license: 'MIT',
    keywords: ['theme', 'colorscheme', 'fovea', 'dark', 'light', 'anti-halation', 'eye-care'],
    logo: 'assets/icon.png',
  };
}

export function buildAntigravityTheme(key, flavor) {
  const c = flavor.colors;
  const isDark = flavor.appearance === 'dark';
  const accentFg = isDark ? c.bg : mix(c.bg, '#ffffff', 0.6);
  const punct = mix(c.fg, c.muted, 0.45);

  return {
    id: `fovea-${key}`,
    label: 'Fovea',
    mode: flavor.appearance,
    seeds: {
      // Core seeds (opaque #rrggbb only)
      background: c.bg,
      foreground: c.fg,
      primary: c.amber,
      primaryForeground: accentFg,
      codeForeground: c.sand,

      // Extra surface & status seeds
      sidebar: c.surface,
      card: c.surface,
      homeGlow: alpha(c.amber, isDark ? 0.14 : 0.12),
      border: alpha(c.border, 0.85),
      cardBorder: alpha(c.border, 0.9),
      link: c.teal,
      success: c.sage,
      warning: c.amber,
      error: c.rose,

      // Strong contrast overrides
      sidebarStrong: c.overlay,
      cardStrong: c.overlay,
      borderStrong: alpha(c.muted, 0.45),
      cardBorderStrong: alpha(c.muted, 0.5),
    },
    syntax: {
      comment: c.muted,
      punctuation: punct,
      property: c.sand,
      deleted: c.rose,
      inserted: c.sage,
      tag: c.rose,
      constant: c.clay,
      number: c.clay,
      string: c.sage,
      attrName: c.sand,
      builtin: c.teal,
      operator: c.clay,
      variable: c.fg,
      attrValue: c.sage,
      keyword: c.mauve,
      function: c.amber,
      className: c.teal,
      regex: c.clay,
    },
  };
}
