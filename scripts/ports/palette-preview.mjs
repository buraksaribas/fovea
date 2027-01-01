import { mix } from '../lib/color.mjs';

const SURFACE_TOKENS = ['bg', 'surface', 'overlay', 'border', 'fg', 'muted'];
const ACCENT_TOKENS = ['amber', 'sage', 'teal', 'sand', 'clay', 'rose', 'mauve'];

export function buildSwatchSvg(hex, borderHex) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">
  <rect x="0.75" y="0.75" width="12.5" height="12.5" rx="3" fill="${hex}" stroke="${borderHex}" stroke-width="1"/>
</svg>
`;
}

function renderSwatchRow(tokens, colors, { y, width, gap, hexFontSize, strokeBorder }) {
  const startX = 24;
  return tokens
    .map((tok, i) => {
      const x = +(startX + i * (width + gap)).toFixed(2);
      const cx = +(x + width / 2).toFixed(2);
      const hex = colors[tok];
      const strokeAttr = strokeBorder ? ` stroke="${colors.border}" stroke-width="1"` : '';
      return [
        `    <rect x="${x}" y="${y}" width="${width}" height="36" rx="7" fill="${hex}"${strokeAttr}/>`,
        `    <text x="${cx}" y="${y + 50}" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="10.5" font-weight="600" fill="${colors.fg}">${tok}</text>`,
        `    <text x="${cx}" y="${y + 64}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${hexFontSize}" fill="${colors.muted}">${hex}</text>`,
      ].join('\n');
    })
    .join('\n');
}

function renderFlavorCard(flavor, offsetX) {
  const c = flavor.colors;
  const punct = mix(c.fg, c.muted, 0.45);
  const subtitle = flavor.appearance === 'dark' ? 'dark · low-light' : 'light · daylight';
  const contrastLabel = flavor.appearance === 'dark' ? '11.5' : '11.4';

  const surfaceRow = renderSwatchRow(SURFACE_TOKENS, c, {
    y: 74,
    width: 60,
    gap: 8.4,
    hexFontSize: 9.5,
    strokeBorder: true,
  });

  const accentRow = renderSwatchRow(ACCENT_TOKENS, c, {
    y: 174,
    width: 50.5,
    gap: 8.08,
    hexFontSize: 9,
    strokeBorder: false,
  });

  return `  <g transform="translate(${offsetX}, 0)">
    <rect x="0.75" y="0.75" width="448.5" height="418.5" rx="14" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>

    <text x="24" y="36" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="18" font-weight="700" fill="${c.fg}">${flavor.name}</text>
    <text x="426" y="35" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" fill="${c.muted}">${subtitle}</text>

    <text x="24" y="64" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="10" font-weight="600" letter-spacing="1.2" fill="${c.muted}">SURFACES &amp; TEXT</text>
${surfaceRow}

    <text x="24" y="164" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="10" font-weight="600" letter-spacing="1.2" fill="${c.muted}">ACCENTS</text>
${accentRow}

    <rect x="24" y="260" width="402" height="136" rx="10" fill="${c.surface}" stroke="${c.border}" stroke-width="1"/>
    <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5">
      <text x="40" y="285" fill="${c.muted}" font-style="italic">// Anti-halation optical palette</text>
      <text x="40" y="305"><tspan fill="${c.mauve}">const</tspan><tspan fill="${c.fg}"> theme</tspan><tspan fill="${punct}">:</tspan><tspan fill="${c.teal}"> Palette</tspan><tspan fill="${c.clay}"> =</tspan><tspan fill="${punct}"> {</tspan></text>
      <text x="40" y="325"><tspan fill="${c.sand}">  name</tspan><tspan fill="${punct}">:</tspan><tspan fill="${c.sage}"> "${flavor.name}"</tspan><tspan fill="${punct}">,</tspan></text>
      <text x="40" y="345"><tspan fill="${c.sand}">  contrast</tspan><tspan fill="${punct}">:</tspan><tspan fill="${c.clay}"> ${contrastLabel}</tspan><tspan fill="${punct}">,</tspan><tspan fill="${c.muted}" font-style="italic"> // AAA</tspan></text>
      <text x="40" y="365"><tspan fill="${c.amber}">  apply</tspan><tspan fill="${punct}">(</tspan><tspan fill="${c.sand}" font-style="italic">mode</tspan><tspan fill="${punct}">)</tspan><tspan fill="${c.clay}"> =&gt;</tspan><tspan fill="${c.amber}"> render</tspan><tspan fill="${punct}">(</tspan><tspan fill="${c.fg}">mode</tspan><tspan fill="${punct}">)</tspan></text>
      <text x="40" y="385"><tspan fill="${punct}">};</tspan></text>
    </g>
  </g>`;
}

export function buildPaletteShowcaseSvg(spec) {
  const duskCard = renderFlavorCard(spec.flavors.dusk, 0);
  const paperCard = renderFlavorCard(spec.flavors.paper, 470);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="420" viewBox="0 0 920 420" role="img" aria-label="Fovea Dusk and Fovea Paper color palettes">
${duskCard}
${paperCard}
</svg>
`;
}

export function buildAllSwatches(spec) {
  const files = {};
  for (const [key, flavor] of Object.entries(spec.flavors)) {
    const c = flavor.colors;
    for (const [tok, hex] of Object.entries(c)) {
      files[`assets/swatches/${key}-${tok}.svg`] = buildSwatchSvg(hex, c.border);
    }
  }
  return files;
}
