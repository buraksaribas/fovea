import { buildAnsiPalette } from '../lib/color.mjs';

export function buildWindowsTerminalScheme(flavor) {
  const c = flavor.colors;
  const ansi = buildAnsiPalette(flavor);

  return {
    name: flavor.name,
    background: c.bg,
    foreground: c.fg,
    cursorColor: c.amber,
    selectionBackground: c.border,
    ...ansi,
  };
}

export function buildWindowsTerminalTheme(flavor) {
  const c = flavor.colors;

  return {
    name: flavor.name,
    window: {
      applicationTheme: flavor.appearance,
    },
    tab: {
      background: c.bg,
      unfocusedBackground: c.surface,
      showCloseButton: 'hover',
    },
    tabRow: {
      background: c.surface,
      unfocusedBackground: c.overlay,
    },
  };
}

export function buildWindowsTerminalFragment(flavors) {
  return {
    schemes: Object.values(flavors).map(buildWindowsTerminalScheme),
  };
}

export function buildWindowsTerminalThemes(flavors) {
  return {
    themes: Object.values(flavors).map(buildWindowsTerminalTheme),
  };
}
