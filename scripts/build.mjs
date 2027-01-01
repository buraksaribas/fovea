import { chmodSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAnsiPalette, contrast } from './lib/color.mjs';
import { buildBashPort } from './ports/bash.mjs';
import {
  buildWindowsTerminalFragment,
  buildWindowsTerminalScheme,
  buildWindowsTerminalThemes,
} from './ports/windows-terminal.mjs';
import { buildVscodePackageJson, buildVscodeTheme } from './ports/vscode.mjs';
import { buildVscodeIconPng } from './ports/vscode-icon.mjs';
import { buildNeovimPort } from './ports/neovim.mjs';
import { buildTmuxConf, buildTmuxPlugin } from './ports/tmux.mjs';
import {
  buildAntigravityPluginJson,
  buildAntigravityTheme,
} from './ports/antigravity.mjs';
import {
  buildObsidianManifest,
  buildObsidianThemeCss,
} from './ports/obsidian.mjs';
import {
  buildFirefoxAdaptiveManifest,
  buildFirefoxDynamicExtension,
  buildFirefoxFlavorManifest,
  buildFirefoxUserContentCss,
} from './ports/firefox.mjs';
import {
  buildAllSwatches,
  buildPaletteShowcaseSvg,
} from './ports/palette-preview.mjs';
import { buildWindowsTheme } from './ports/windows.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const spec = JSON.parse(readFileSync(resolve(root, 'palette/fovea.json'), 'utf8'));

function writeJson(relPath, data) {
  const fullPath = resolve(root, relPath);
  writeFileSync(fullPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`  -> wrote ${relPath}`);
}

mkdirSync(resolve(root, 'ports/bash'), { recursive: true });
mkdirSync(resolve(root, 'ports/windows-terminal'), { recursive: true });
mkdirSync(resolve(root, 'ports/vscode/themes'), { recursive: true });
mkdirSync(resolve(root, 'ports/tmux'), { recursive: true });
mkdirSync(resolve(root, 'ports/antigravity/themes'), { recursive: true });
mkdirSync(resolve(root, 'ports/antigravity/assets'), { recursive: true });
mkdirSync(resolve(root, 'ports/obsidian'), { recursive: true });
mkdirSync(resolve(root, 'ports/firefox/fovea'), { recursive: true });
mkdirSync(resolve(root, 'ports/firefox/fovea-adaptive'), { recursive: true });
mkdirSync(resolve(root, 'assets/swatches'), { recursive: true });
mkdirSync(resolve(root, 'ports/windows'), { recursive: true });

for (const [key, flavor] of Object.entries(spec.flavors)) {
  const c = flavor.colors;
  const ansi = buildAnsiPalette(flavor);
  console.log(`\n=== ${flavor.name} (${flavor.appearance}) ===`);
  for (const token of ['fg', 'muted', 'amber', 'sage', 'teal', 'sand', 'clay', 'rose', 'mauve']) {
    const ratio = contrast(c[token], c.bg);
    const badge = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA ' : 'LOW';
    console.log(`  ${token.padEnd(6)} ${c[token]}  ${ratio.toFixed(2)}:1  [${badge}]`);
  }
  const blueRatio = contrast(ansi.blue, c.bg);
  const blueBadge = blueRatio >= 7 ? 'AAA' : blueRatio >= 4.5 ? 'AA ' : 'LOW';
  console.log(`  ${'blue*'.padEnd(6)} ${ansi.blue}  ${blueRatio.toFixed(2)}:1  [${blueBadge}]`);

  const bashPath = `ports/bash/fovea-${key}.sh`;
  writeFileSync(resolve(root, bashPath), buildBashPort(key, flavor), 'utf8');
  console.log(`  -> wrote ${bashPath}`);

  writeJson(`ports/windows-terminal/fovea-${key}.json`, buildWindowsTerminalScheme(flavor));
  writeJson(`ports/vscode/themes/fovea-${key}-color-theme.json`, buildVscodeTheme(key, flavor));

  const tmuxPath = `ports/tmux/fovea-${key}.conf`;
  writeFileSync(resolve(root, tmuxPath), buildTmuxConf(key, flavor), 'utf8');
  console.log(`  -> wrote ${tmuxPath}`);

  writeJson(`ports/antigravity/themes/fovea-${key}.json`, buildAntigravityTheme(key, flavor));

  mkdirSync(resolve(root, `ports/firefox/fovea-${key}`), { recursive: true });
  writeJson(
    `ports/firefox/fovea-${key}/manifest.json`,
    buildFirefoxFlavorManifest(spec, key, flavor),
  );

  const winThemePath = `ports/windows/fovea-${key}.theme`;
  writeFileSync(resolve(root, winThemePath), buildWindowsTheme(key, flavor), 'utf8');
  console.log(`  -> wrote ${winThemePath}`);
}

console.log('\n=== Shared Port Manifests ===');
writeJson('ports/windows-terminal/fovea.json', buildWindowsTerminalFragment(spec.flavors));
writeJson('ports/windows-terminal/themes.json', buildWindowsTerminalThemes(spec.flavors));
writeJson('ports/vscode/package.json', buildVscodePackageJson(spec));
const iconPng = buildVscodeIconPng(spec, 256);
writeFileSync(resolve(root, 'assets/icon.png'), iconPng);
console.log('  -> wrote assets/icon.png');
writeFileSync(resolve(root, 'assets/icon-128.png'), buildVscodeIconPng(spec, 128));
console.log('  -> wrote assets/icon-128.png');
writeFileSync(resolve(root, 'ports/vscode/icon.png'), iconPng);
console.log('  -> wrote ports/vscode/icon.png');

writeJson('ports/antigravity/plugin.json', buildAntigravityPluginJson(spec));
writeFileSync(resolve(root, 'ports/antigravity/assets/icon.png'), iconPng);
console.log('  -> wrote ports/antigravity/assets/icon.png');

writeJson('ports/obsidian/manifest.json', buildObsidianManifest(spec));
writeFileSync(resolve(root, 'ports/obsidian/theme.css'), buildObsidianThemeCss(spec), 'utf8');
console.log('  -> wrote ports/obsidian/theme.css');

writeJson('ports/firefox/fovea/manifest.json', buildFirefoxAdaptiveManifest(spec));
writeFileSync(resolve(root, 'ports/firefox/fovea/icon.png'), iconPng);
console.log('  -> wrote ports/firefox/fovea/icon.png');
for (const key of Object.keys(spec.flavors)) {
  const iconPath = `ports/firefox/fovea-${key}/icon.png`;
  writeFileSync(resolve(root, iconPath), iconPng);
  console.log(`  -> wrote ${iconPath}`);
}
writeFileSync(resolve(root, 'ports/firefox/userContent.css'), buildFirefoxUserContentCss(spec), 'utf8');
console.log('  -> wrote ports/firefox/userContent.css');

for (const [fileName, content] of Object.entries(buildFirefoxDynamicExtension(spec))) {
  const outPath = `ports/firefox/fovea-adaptive/${fileName}`;
  writeFileSync(resolve(root, outPath), content, 'utf8');
  console.log(`  -> wrote ${outPath}`);
}
writeFileSync(resolve(root, 'ports/firefox/fovea-adaptive/icon.png'), iconPng);
console.log('  -> wrote ports/firefox/fovea-adaptive/icon.png');

writeFileSync(resolve(root, 'assets/palette.svg'), buildPaletteShowcaseSvg(spec), 'utf8');
console.log('  -> wrote assets/palette.svg');
const swatches = buildAllSwatches(spec);
for (const [relPath, svg] of Object.entries(swatches)) {
  writeFileSync(resolve(root, relPath), svg, 'utf8');
}
console.log(`  -> wrote ${Object.keys(swatches).length} swatch SVGs under assets/swatches/`);

const tmuxPluginPath = resolve(root, 'ports/tmux/fovea.tmux');
writeFileSync(tmuxPluginPath, buildTmuxPlugin(), 'utf8');
chmodSync(tmuxPluginPath, 0o755);
console.log('  -> wrote ports/tmux/fovea.tmux');

console.log('\n=== Neovim Port ===');
for (const [relPath, content] of Object.entries(buildNeovimPort(spec))) {
  const fullPath = resolve(root, 'ports/neovim', relPath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content, 'utf8');
  console.log(`  -> wrote ports/neovim/${relPath}`);
}
