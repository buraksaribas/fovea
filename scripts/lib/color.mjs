export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function rgbToHex([r, g, b]) {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

export function mix(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex([
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]);
}

export function alpha(hex, opacity) {
  const clean = hex.replace('#', '').slice(0, 6).toLowerCase();
  const byte = Math.max(0, Math.min(255, Math.round(opacity * 255)))
    .toString(16)
    .padStart(2, '0');
  return `#${clean}${byte}`;
}

export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function buildAnsiPalette(flavor) {
  const c = flavor.colors;
  const isDark = flavor.appearance === 'dark';
  const lift = (hex, amt = 0.18) => mix(hex, isDark ? c.fg : '#000000', amt);
  const slate = mix(c.teal, c.mauve, 0.35);

  return {
    black: isDark ? c.overlay : c.fg,
    red: c.rose,
    green: c.sage,
    yellow: c.amber,
    blue: slate,
    purple: c.mauve,
    cyan: c.teal,
    white: isDark ? mix(c.fg, c.muted, 0.25) : c.border,
    brightBlack: c.muted,
    brightRed: c.clay,
    brightGreen: lift(c.sage),
    brightYellow: c.sand,
    brightBlue: lift(slate),
    brightPurple: lift(c.mauve),
    brightCyan: lift(c.teal),
    brightWhite: isDark ? c.fg : c.bg,
  };
}
