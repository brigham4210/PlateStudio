// Renders the source art for app icons and splash screens into assets/.
// Then `npx capacitor-assets generate --android` builds every Android size.
const sharp = require('sharp'), path = require('path');
const out = (f) => path.join(__dirname, '..', 'assets', f);
const BG = '#13171B', ACCENT = '#F2B01E';
// A licence plate: yellow body, dark rim, bolt holes, and three bars standing in for characters.
const plate = (s) => `
  <g transform="translate(${512 - 340 * s} ${512 - 170 * s}) scale(${s})">
    <rect x="0" y="0" width="680" height="340" rx="44" fill="${ACCENT}"/>
    <rect x="22" y="22" width="636" height="296" rx="30" fill="none" stroke="${BG}" stroke-width="14"/>
    <circle cx="120" cy="66" r="14" fill="${BG}"/><circle cx="560" cy="66" r="14" fill="${BG}"/>
    <rect x="130" y="118" width="110" height="150" rx="16" fill="${BG}"/>
    <rect x="285" y="118" width="110" height="150" rx="16" fill="${BG}"/>
    <rect x="440" y="118" width="110" height="150" rx="16" fill="${BG}"/>
  </g>`;
const svg = (body, bg = true) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">${bg ? `<rect width="1024" height="1024" fill="${BG}"/>` : ''}${body}</svg>`);
(async () => {
  await sharp(svg(plate(1.2))).png().toFile(out('icon-only.png'));
  await sharp(svg(plate(0.85), false)).png().toFile(out('icon-foreground.png')); // inside adaptive-icon safe zone
  await sharp(svg('')).png().toFile(out('icon-background.png'));
  const splash = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732"><rect width="2732" height="2732" fill="${BG}"/><g transform="translate(854 854)">${plate(0.9)}</g></svg>`;
  await sharp(Buffer.from(splash)).png().toFile(out('splash.png'));
  await sharp(Buffer.from(splash)).png().toFile(out('splash-dark.png'));
  // 512px Play Store icon (no transparency, full bleed — Play applies its own mask).
  await sharp(svg(plate(1.2))).resize(512, 512).png().toFile(out('play-store-icon-512.png'));
  console.log('icons written');
})();
