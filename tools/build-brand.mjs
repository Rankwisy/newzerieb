import fs from 'fs'; import path from 'path';
import opentype from 'opentype.js'; import sharp from 'sharp'; import pngToIco from 'png-to-ico';
// Usage: node tools/build-brand.mjs <out-dir>   (run 'npm i' in tools/ first)
const OUT=process.argv[2]||'.'; fs.mkdirSync(OUT+'/brand',{recursive:true});
const GOLD='#B08D46', INK='#0B0B0C', IVORY='#F7F2E4', CREAM='#F5F2EC';
// English ZERIEB outlines (from the original stacked logo) live in zerieb-en-path.txt
const enD=fs.readFileSync(new URL('./zerieb-en-path.txt',import.meta.url),'utf8').trim();
// Arabic wordmark, outlined from Reem Kufi (geometric Kufi, echoes the lattice)
const b=fs.readFileSync('node_modules/@fontsource/noto-kufi-arabic/files/noto-kufi-arabic-arabic-500-normal.woff');const font=opentype.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));
import * as hb from 'harfbuzzjs';
const sfnt=font.toArrayBuffer();
const hbFont=new hb.Font(new hb.Face(new hb.Blob(sfnt)));
const buf=new hb.Buffer();buf.addText('زرياب');buf.guessSegmentProperties();hb.shape(hbFont,buf);
const infos=buf.getGlyphInfos(),pos=buf.getGlyphPositions();
let x=0,parts=[],x1=1e9,x2=-1e9,y1=1e9,y2=-1e9;
infos.forEach((g,i)=>{const gx=x+pos[i].xOffset,gy=pos[i].yOffset;const bb=font.glyphs.get(g.codepoint).getBoundingBox();
 x1=Math.min(x1,gx+bb.x1);x2=Math.max(x2,gx+bb.x2);y1=Math.min(y1,gy+bb.y1);y2=Math.max(y2,gy+bb.y2);
 parts.push('<path transform="translate('+gx+','+gy+')" d="'+hbFont.glyphToPath(g.codepoint)+'"/>');x+=pos[i].xAdvance;});
const s=480/(x2-x1);
const arTf='translate('+(600-((x1+x2)/2)*s)+',330) scale('+s+','+(-s)+')';
const arBody=parts.join('');
const diamond=(c,cx=600,cy=165)=>`<g transform="translate(${cx},${cy}) rotate(45)"><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="${c}" stroke-width="3"/><rect x="-11" y="-11" width="22" height="22" fill="${c}"/></g>`;
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const lockEn=ink=>svg(1200,520,`${diamond(GOLD,600,90)}<g transform="translate(226.13,341.25)"><path d="${enD}" fill="${ink}"/></g><rect x="226.4" y="357" width="747.3" height="2" fill="${ink}"/>`);
const lockAr=ink=>svg(1200,520,`${diamond(GOLD,600,90)}<g transform="${arTf}" fill="${ink}">${arBody}</g><rect x="226.4" y="400" width="747.3" height="2" fill="${ink}"/>`);
const W=(f,c)=>fs.writeFileSync(path.join(OUT,'brand',f),c);
W('lockup-en.svg',lockEn(INK)); W('lockup-en-light.svg',lockEn(IVORY));
W('lockup-ar.svg',lockAr(INK)); W('lockup-ar-light.svg',lockAr(IVORY));
W('mark.svg',svg(120,120,diamond(GOLD,60,60)));
const icon=svg(1024,1024,`<rect width="1024" height="1024" rx="228" fill="${CREAM}"/><rect x="44" y="44" width="936" height="936" rx="184" fill="none" stroke="${GOLD}" stroke-width="3"/><g transform="translate(512,512) scale(5.2) rotate(45)"><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="${GOLD}" stroke-width="3"/><rect x="-11" y="-11" width="22" height="22" fill="${GOLD}"/></g>`);
W('app-icon.svg',icon);
// favicon: simpler, bolder diamond so it reads at 16px
const fav=svg(64,64,`<rect width="64" height="64" rx="14" fill="#0B1F17"/><g transform="translate(32,32) rotate(45)"><rect x="-15" y="-15" width="30" height="30" fill="none" stroke="#C6A862" stroke-width="3"/><rect x="-6" y="-6" width="12" height="12" fill="#C6A862"/></g>`);
fs.writeFileSync(OUT+'/favicon.svg',fav);
const png=async(sv,n,f)=>{await sharp(Buffer.from(sv),{density:300}).resize(n,n).png().toFile(path.join(OUT,f))};
await png(fav,16,'f16.png');await png(fav,32,'favicon-32.png');await png(fav,48,'f48.png');
await png(icon,180,'apple-touch-icon.png');await png(icon,192,'icon-192.png');await png(icon,512,'icon-512.png');
fs.writeFileSync(OUT+'/favicon.ico',await pngToIco([OUT+'/f16.png',OUT+'/favicon-32.png',OUT+'/f48.png']));
fs.unlinkSync(OUT+'/f16.png');fs.unlinkSync(OUT+'/f48.png');
console.log('ok');
