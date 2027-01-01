import { alpha, buildAnsiPalette, hexToRgb, mix } from '../lib/color.mjs';

function rgbTriplet(hex) {
  const [r, g, b] = hexToRgb(hex);
  return `${r}, ${g}, ${b}`;
}

function hexToHsl(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function buildObsidianManifest(spec) {
  return {
    name: spec.name,
    version: spec.version,
    minAppVersion: '1.0.0',
    author: 'Burak Sarıbaş',
    authorUrl: 'https://github.com/buraksaribas/fovea',
  };
}

function buildFlavorBlock(selector, flavor) {
  const c = flavor.colors;
  const isDark = flavor.appearance === 'dark';
  const ansi = buildAnsiPalette(flavor);
  const accentFg = isDark ? c.bg : mix(c.bg, '#ffffff', 0.6);
  const amberHover = mix(c.amber, isDark ? c.fg : '#000000', 0.14);
  const roseHover = mix(c.rose, isDark ? c.fg : '#000000', 0.12);
  const punct = mix(c.fg, c.muted, 0.45);
  const pink = mix(c.mauve, c.rose, 0.45);
  const faint = mix(c.muted, c.bg, 0.32);
  const [ah, as, al] = hexToHsl(c.amber);

  const vars = [
    ['--fovea-bg', c.bg],
    ['--fovea-surface', c.surface],
    ['--fovea-overlay', c.overlay],
    ['--fovea-border', c.border],
    ['--fovea-fg', c.fg],
    ['--fovea-muted', c.muted],
    ['--fovea-amber', c.amber],
    ['--fovea-sage', c.sage],
    ['--fovea-teal', c.teal],
    ['--fovea-sand', c.sand],
    ['--fovea-clay', c.clay],
    ['--fovea-rose', c.rose],
    ['--fovea-mauve', c.mauve],

    // Base neutral ramp (zero cool-gray bleed)
    ['--mono-rgb-0', rgbTriplet(c.bg)],
    ['--mono-rgb-100', rgbTriplet(c.fg)],
    ['--color-base-00', c.bg],
    ['--color-base-05', mix(c.bg, c.surface, 0.5)],
    ['--color-base-10', c.surface],
    ['--color-base-20', c.surface],
    ['--color-base-25', c.overlay],
    ['--color-base-30', c.border],
    ['--color-base-35', mix(c.border, c.muted, 0.25)],
    ['--color-base-40', mix(c.border, c.muted, 0.5)],
    ['--color-base-50', mix(c.border, c.muted, 0.75)],
    ['--color-base-60', c.muted],
    ['--color-base-70', mix(c.muted, c.fg, 0.35)],
    ['--color-base-100', c.fg],

    // Extended palette
    ['--color-red', c.rose],
    ['--color-red-rgb', rgbTriplet(c.rose)],
    ['--color-orange', c.clay],
    ['--color-orange-rgb', rgbTriplet(c.clay)],
    ['--color-yellow', c.sand],
    ['--color-yellow-rgb', rgbTriplet(c.sand)],
    ['--color-green', c.sage],
    ['--color-green-rgb', rgbTriplet(c.sage)],
    ['--color-cyan', c.teal],
    ['--color-cyan-rgb', rgbTriplet(c.teal)],
    ['--color-blue', ansi.blue],
    ['--color-blue-rgb', rgbTriplet(ansi.blue)],
    ['--color-purple', c.mauve],
    ['--color-purple-rgb', rgbTriplet(c.mauve)],
    ['--color-pink', pink],
    ['--color-pink-rgb', rgbTriplet(pink)],

    // Accent & interactive controls
    ['--accent-h', `${ah}`],
    ['--accent-s', `${as}%`],
    ['--accent-l', `${al}%`],
    ['--interactive-normal', c.surface],
    ['--interactive-hover', c.overlay],
    ['--interactive-accent', c.amber],
    ['--interactive-accent-hsl', 'var(--accent-h), var(--accent-s), var(--accent-l)'],
    ['--interactive-accent-hover', amberHover],
    ['--text-on-accent', accentFg],
    ['--text-on-accent-inverted', c.fg],

    // Surfaces & borders
    ['--background-primary', c.bg],
    ['--background-primary-alt', c.surface],
    ['--background-secondary', c.surface],
    ['--background-secondary-alt', c.overlay],
    ['--background-modifier-hover', alpha(c.overlay, 0.75)],
    ['--background-modifier-active-hover', alpha(c.amber, 0.18)],
    ['--background-modifier-border', c.border],
    ['--background-modifier-border-hover', mix(c.border, c.muted, 0.35)],
    ['--background-modifier-border-focus', c.amber],
    ['--background-modifier-error', c.rose],
    ['--background-modifier-error-rgb', rgbTriplet(c.rose)],
    ['--background-modifier-error-hover', roseHover],
    ['--background-modifier-success', c.sage],
    ['--background-modifier-success-rgb', rgbTriplet(c.sage)],
    ['--background-modifier-message', c.overlay],
    ['--background-modifier-form-field', c.surface],
    ['--divider-color', c.border],
    ['--divider-color-hover', c.amber],
    ['--titlebar-background', c.surface],
    ['--titlebar-background-focused', c.surface],
    ['--ribbon-background', c.surface],
    ['--ribbon-background-collapsed', c.bg],
    ['--status-bar-background', c.surface],
    ['--status-bar-border-color', c.border],
    ['--status-bar-text-color', c.muted],
    ['--modal-background', c.bg],
    ['--modal-border-color', c.border],
    ['--prompt-border-color', c.border],

    // Text, links, selections, highlights
    ['--text-normal', c.fg],
    ['--text-muted', c.muted],
    ['--text-faint', faint],
    ['--text-accent', c.amber],
    ['--text-accent-hover', amberHover],
    ['--text-error', c.rose],
    ['--text-warning', c.amber],
    ['--text-success', c.sage],
    ['--text-selection', alpha(c.amber, isDark ? 0.24 : 0.26)],
    ['--text-highlight-bg', alpha(c.sand, isDark ? 0.28 : 0.34)],
    ['--text-highlight-bg-rgb', rgbTriplet(c.sand)],
    ['--caret-color', c.amber],
    ['--bold-color', c.clay],
    ['--italic-color', c.mauve],
    ['--link-color', c.teal],
    ['--link-color-hover', c.amber],
    ['--link-external-color', c.teal],
    ['--link-external-color-hover', c.amber],
    ['--link-unresolved-color', c.muted],
    ['--link-unresolved-opacity', '0.8'],

    // Headings, quotes, lists, checkboxes, tags, tables
    ['--inline-title-color', c.amber],
    ['--h1-color', c.amber],
    ['--h2-color', c.sand],
    ['--h3-color', c.teal],
    ['--h4-color', c.sage],
    ['--h5-color', c.mauve],
    ['--h6-color', c.clay],
    ['--blockquote-border-color', c.amber],
    ['--blockquote-background-color', c.surface],
    ['--blockquote-color', c.muted],
    ['--list-marker-color', c.sand],
    ['--list-marker-color-hover', c.amber],
    ['--list-marker-color-collapsed', c.amber],
    ['--checkbox-color', c.amber],
    ['--checkbox-color-hover', amberHover],
    ['--checkbox-border-color', c.muted],
    ['--checkbox-border-color-hover', c.amber],
    ['--checkbox-marker-color', accentFg],
    ['--checklist-done-color', c.muted],
    ['--tag-color', c.teal],
    ['--tag-color-hover', c.amber],
    ['--tag-background', alpha(c.teal, 0.14)],
    ['--tag-background-hover', alpha(c.amber, 0.18)],
    ['--tag-border-color', alpha(c.teal, 0.3)],
    ['--table-header-background', c.surface],
    ['--table-header-background-hover', c.overlay],
    ['--table-border-color', c.border],
    ['--table-row-alt-background', alpha(c.surface, 0.55)],
    ['--hr-color', c.border],
    ['--indentation-guide-color', alpha(c.border, 0.8)],
    ['--indentation-guide-color-active', c.muted],

    // Code & syntax highlighting
    ['--code-background', c.surface],
    ['--code-normal', c.fg],
    ['--code-comment', c.muted],
    ['--code-function', c.amber],
    ['--code-important', c.clay],
    ['--code-keyword', c.mauve],
    ['--code-operator', c.clay],
    ['--code-property', c.sand],
    ['--code-punctuation', punct],
    ['--code-string', c.sage],
    ['--code-tag', c.rose],
    ['--code-value', c.clay],

    // Callouts (RGB triplets)
    ['--callout-default', rgbTriplet(c.teal)],
    ['--callout-info', rgbTriplet(c.teal)],
    ['--callout-summary', rgbTriplet(c.teal)],
    ['--callout-tip', rgbTriplet(c.sage)],
    ['--callout-success', rgbTriplet(c.sage)],
    ['--callout-question', rgbTriplet(c.sand)],
    ['--callout-warning', rgbTriplet(c.amber)],
    ['--callout-fail', rgbTriplet(c.rose)],
    ['--callout-error', rgbTriplet(c.rose)],
    ['--callout-bug', rgbTriplet(c.clay)],
    ['--callout-example', rgbTriplet(c.mauve)],
    ['--callout-quote', rgbTriplet(c.muted)],

    // Navigation, tabs, scrollbars, graph, canvas
    ['--nav-item-color', c.muted],
    ['--nav-item-color-hover', c.fg],
    ['--nav-item-color-active', c.fg],
    ['--nav-item-background-hover', alpha(c.overlay, 0.65)],
    ['--nav-item-background-active', c.overlay],
    ['--nav-item-background-selected', alpha(c.amber, 0.2)],
    ['--nav-indentation-guide-color', c.border],
    ['--tab-background-active', c.bg],
    ['--tab-text-color', c.muted],
    ['--tab-text-color-active', c.fg],
    ['--tab-text-color-focused', c.fg],
    ['--tab-text-color-focused-active', c.fg],
    ['--tab-text-color-focused-active-current', c.amber],
    ['--tab-outline-color', c.border],
    ['--tab-divider-color', c.border],
    ['--scrollbar-bg', 'transparent'],
    ['--scrollbar-thumb-bg', alpha(c.muted, 0.28)],
    ['--scrollbar-active-thumb-bg', alpha(c.amber, 0.5)],
    ['--graph-line', c.border],
    ['--graph-node', c.muted],
    ['--graph-node-unresolved', mix(c.muted, c.bg, 0.4)],
    ['--graph-node-focused', c.amber],
    ['--graph-node-tag', c.teal],
    ['--graph-node-attachment', c.sage],
    ['--canvas-background', c.bg],
    ['--canvas-dot-pattern', c.border],
    ['--canvas-card-label-color', c.muted],
  ];

  const lines = [`/* ${flavor.name} (${flavor.appearance}) */`, `${selector} {`];
  for (const [prop, val] of vars) {
    lines.push(`  ${prop}: ${val};`);
  }
  lines.push('}');
  return lines.join('\n');
}

export function buildObsidianThemeCss(spec) {
  const darkBlock = buildFlavorBlock('.theme-dark', spec.flavors.dusk);
  const lightBlock = buildFlavorBlock('.theme-light', spec.flavors.paper);

  return `/* Fovea — Obsidian Theme (${spec.version})
 * Optically calibrated, anti-halation colorscheme ecosystem for long reading and writing sessions.
 * Generated by scripts/build.mjs from palette/fovea.json — do not edit manually.
 */

body {
  --blockquote-border-thickness: 3px;
  --tag-border-width: 1px;
  --hr-thickness: 1px;
}

${darkBlock}

${lightBlock}

.markdown-rendered blockquote {
  border-radius: 0 4px 4px 0;
  padding: 0.5em 1em;
}

.markdown-rendered code:not(pre code),
.cm-s-obsidian span.cm-inline-code {
  color: var(--fovea-sand);
}
`;
}
