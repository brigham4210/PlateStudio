// Renders the source art for app icons and splash screens into assets/.
// Then `npx capacitor-assets generate --android` builds every Android size.
// The lettering is converted to SVG paths (opentype.js) so it renders the same everywhere.
const sharp = require('sharp'), opentype = require('opentype.js'), path = require('path');
const root = path.join(__dirname, '..');
const out = (f) => path.join(root, 'assets', f);
const fontBuf = require('fs').readFileSync(path.join(root, 'node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff'));
const font = opentype.parse(fontBuf.buffer.slice(fontBuf.byteOffset, fontBuf.byteOffset + fontBuf.byteLength));

const BG_TOP = '#1F262D', BG_BOT = '#0B0E11';
const ACCENT = '#F2B01E', PLATE = '#F6F3EA', INK = '#13171B', RIM = '#C9CED4';

// Text centred on (cx, baseline), scaled to fit maxW.
function text(str, cx, baseline, size, maxW, fill) {
  let p = font.getPath(str, 0, 0, size);
  let bb = p.getBoundingBox(), w = bb.x2 - bb.x1;
  if (w > maxW) { size *= maxW / w; p = font.getPath(str, 0, 0, size); bb = p.getBoundingBox(); w = bb.x2 - bb.x1; }
  const x = cx - w / 2 - bb.x1;
  return `<path transform="translate(${x.toFixed(1)} ${baseline})" d="${p.toPathData(2)}" fill="${fill}"/>`;
}

// A 2:1 plate, 680 wide, centred at (512,512) before scaling.
const plate = (s) => {
  const W = 680, H = 340;
  return `
  <g transform="translate(${512 - (W / 2) * s} ${512 - (H / 2) * s}) scale(${s})">
    <rect x="6" y="18" width="${W - 12}" height="${H - 6}" rx="40" fill="#000" opacity=".35"/>
    <rect x="0" y="0" width="${W}" height="${H}" rx="40" fill="${RIM}"/>
    <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="32" fill="${PLATE}"/>
    <path d="M10 42 a32 32 0 0 1 32 -32 h${W - 84} a32 32 0 0 1 32 32 v38 h-${W - 20} z" fill="${ACCENT}"/>
    <circle cx="118" cy="46" r="13" fill="${INK}" opacity=".85"/>
    <circle cx="${W - 118}" cy="46" r="13" fill="${INK}" opacity=".85"/>
    ${text('PL8', W / 2, 296, 250, 470, INK)}
  </g>`;
};

const bg = `<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BG_TOP}"/><stop offset="1" stop-color="${BG_BOT}"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#bg)"/>`;
const svg = (body, withBg = true) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">${withBg ? bg : ''}${body}</svg>`);

(async () => {
  await sharp(svg(plate(1.2))).png().toFile(out('icon-only.png'));
  await sharp(svg(plate(0.88), false)).png().toFile(out('icon-foreground.png')); // inside the adaptive-icon safe zone
  await sharp(svg('')).png().toFile(out('icon-background.png'));
  const splash = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732"><rect width="2732" height="2732" fill="${INK}"/><g transform="translate(854 854)">${plate(0.9)}</g></svg>`;
  await sharp(Buffer.from(splash)).png().toFile(out('splash.png'));
  await sharp(Buffer.from(splash)).png().toFile(out('splash-dark.png'));
  // 512px Play Store icon (no transparency, full bleed — Play applies its own mask).
  await sharp(svg(plate(1.2))).resize(512, 512).png().toFile(out('play-store-icon-512.png'));
  console.log('icons written');
})();
