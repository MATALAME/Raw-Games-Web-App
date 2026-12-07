const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');

async function imageData(file, width) {
  const image = await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer();
  return `data:image/webp;base64,${image.toString('base64')}`;
}

async function buildOffline() {
const result = spawnSync(process.execPath, [require.resolve('react-scripts/bin/react-scripts'), 'build'], {
  cwd: root,
  env: { ...process.env, REACT_APP_OFFLINE: 'true', PUBLIC_URL: '', GENERATE_SOURCEMAP: 'false' },
  stdio: 'inherit',
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status || 1);

const manifest = JSON.parse(fs.readFileSync(path.join(buildDir, 'asset-manifest.json'), 'utf8'));
const entrypoints = manifest.entrypoints;
const jsFiles = entrypoints.filter(file => file.endsWith('.js'));
const cssFiles = entrypoints.filter(file => file.endsWith('.css'));
if (jsFiles.length !== 1 || cssFiles.length !== 1 || Object.keys(manifest.files).some(file => file.endsWith('.chunk.js'))) {
  throw new Error('Offline build expected a single JavaScript and CSS entrypoint with no additional chunks.');
}

let js = fs.readFileSync(path.join(buildDir, jsFiles[0]), 'utf8');
let css = fs.readFileSync(path.join(buildDir, cssFiles[0]), 'utf8');
const heroName = 'battlefield-4-special-forces-us-army-soldiers-equipment-soldiers.jpg';
const heroUrl = `/${heroName}`;
if (!js.includes(heroUrl)) throw new Error('Offline hero image reference was not found in the JavaScript.');
const heroData = await imageData(path.join(root, 'public', heroName), 1600);
js = js.split(heroUrl).join(heroData);
const types = { '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const media = Object.values(manifest.files).filter(file => file.includes('/static/media/'));
for (const url of media) {
  const relative = url.replace(/^\//, '');
  const mime = types[path.extname(relative)];
  if (!mime) throw new Error(`Unsupported offline asset: ${relative}`);
  const file = path.join(buildDir, relative);
  const data = mime === 'image/jpeg' || mime === 'image/png'
    ? await imageData(file, 960)
    : `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
  const quotedPath = JSON.stringify(relative);
  const expression = new RegExp(`[\\w$]+\\.p\\s*\\+\\s*${quotedPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'g');
  js = js.replace(expression, JSON.stringify(data));
  css = css.split(`../media/${path.basename(relative)}`).join(data);
  css = css.split(`/${relative}`).join(data);
}
if (/static\/media\//.test(js) || /(?:static\/media\/|\.\.\/media\/|@import|https?:\/\/)/.test(css)) {
  throw new Error('Offline build still contains external asset references.');
}
if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw new Error('Unexpected closing tag in inline assets.');

const licenses = [
  ...['orbitron-OFL.txt', 'rajdhani-OFL.txt', 'dm-sans-OFL.txt'].map(file => fs.readFileSync(path.join(root, 'src/fonts', file), 'utf8')),
  fs.readFileSync(path.join(buildDir, `${jsFiles[0]}.LICENSE.txt`), 'utf8'),
].join('\n\n').replace(/--/g, '- -');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#101113"><meta name="description" content="Discover games offline with Raw Games.">
<title>Raw Games | Offline Edition</title>
<!-- Third-party licenses:\n${licenses}\n-->
<style>${css}</style></head><body><noscript>JavaScript is required to use Raw Games.</noscript>
<div id="root"></div><script>${js}</script></body></html>`;
const outputDir = path.join(root, 'dist');
fs.mkdirSync(outputDir, { recursive: true });
const output = path.join(outputDir, 'RawGames-offline.html');
fs.writeFileSync(output, html);
console.log(`Offline edition created: ${output}`);
}

buildOffline().catch(error => {
  console.error('Offline build failed:', error);
  process.exitCode = 1;
});
