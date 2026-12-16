// Crops the lockups to their ink (for the header) and renders the newsletter PNG.
// Run after build-brand.mjs:  node make-tight-logos.mjs ../brand   (from tools/)
import sharp from 'sharp';
import fs from 'fs';
const R = (process.argv[2] || '../brand') + '/';
for (const [src, dst, bg] of [['lockup-en-light', 'lockup-en-light-tight', '#0B1F17'], ['lockup-ar-light', 'lockup-ar-light-tight', '#0B1F17'], ['lockup-en', 'lockup-en-tight', '#FFFFFF']]) {
  const png = await sharp(R + src + '.svg', { density: 72 }).flatten({ background: bg }).png().toBuffer();
  const { info } = await sharp(png).trim({ threshold: 12 }).toBuffer({ resolveWithObject: true });
  const x = -info.trimOffsetLeft, y = -info.trimOffsetTop, pad = 6, w = info.width + 2 * pad, h = info.height + 2 * pad;
  fs.writeFileSync(R + dst + '.svg', fs.readFileSync(R + src + '.svg', 'utf8')
    .replace('width="1200" height="520" viewBox="0 0 1200 520"', `width="${w}" height="${h}" viewBox="${x - pad} ${y - pad} ${w} ${h}"`));
}
await sharp(Buffer.from(fs.readFileSync(R + 'lockup-en-tight.svg')), { density: 158 }).resize({ width: 800 }).flatten({ background: '#FFFFFF' }).png().toFile(R + 'logo-email.png');
// Newsletter header: the logo centred on a wide white canvas, so it stays centred and small in any column width.
const logo = await sharp(Buffer.from(fs.readFileSync(R + 'lockup-en-tight.svg')), { density: 100 }).resize({ width: 360 }).png().toBuffer();
const m = await sharp(logo).metadata();
await sharp({ create: { width: 1200, height: m.height + 160, channels: 3, background: '#FFFFFF' } }).composite([{ input: logo, left: 420, top: 80 }]).png({ compressionLevel: 9 }).toFile(R + 'logo-email-centered.png');
