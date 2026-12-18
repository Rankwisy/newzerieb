// Regenerates the menu, the magazine-style home sections and their CSS inside index.html and ar/index.html.
// Imported first by build-pages.mjs (so site.css picks up the new CSS). Marker pairs: <!--MENU-->, <!--HOME-->, /*GEN-CSS*/.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SECTIONS, menuBlock, MENU_CSS, HOME_CSS } from './menu-data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MEDIA = 'https://media.zerieb.com';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const articles = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'articles.json'), 'utf8')).sort((a, b) => b.date.localeCompare(a.date));
const secOf = a => SECTIONS.find(s => s.slug === a.section);

const homeBody = L => {
  const list = L ? articles.filter(a => a.ar) : articles;
  const lead = list.find(a => a.lead) || list[0];
  const rest = list.filter(a => a !== lead);
  const P = L ? '/ar' : '';
  const T = a => (L ? a.ar.title : a.title), D = a => (L ? a.ar.dek : a.dek), ALT = a => (L ? a.ar.imageAlt : a.imageAlt);
  const SN = a => (L ? secOf(a).arName : secOf(a).name);
  const href = a => `${P}/magazine/${a.slug}/`;
  const card = a => `<a class="post" href="${href(a)}"><div class="ph ${secOf(a).g}" style="background:url(${MEDIA}/${a.image}) center/cover" role="img" aria-label="${esc(ALT(a))}"></div><small>${SN(a)}</small><h3>${esc(T(a))}</h3><p>${esc(D(a))}</p></a>`;
  const arch = list.filter(a => a.archive);
  const archCard = a => `<a class="post" href="${href(a)}"><small>${L ? 'من الأرشيف' : 'From the archive'}</small><h3>${esc(T(a))}</h3><p>${esc(D(a))}</p></a>`;
  const tiles = SECTIONS.map(s => `<a class="house" href="${P}/${s.slug}/"><div class="ph ${s.g}" style="background-image:linear-gradient(transparent 55%,rgba(11,31,23,.8)),url(${MEDIA}/${s.img}.webp);background-size:cover;background-position:center"><span>${L ? s.arHouse : s.house}</span></div><small>${L ? s.arName : s.name}</small><p>${L ? s.arIntro : s.intro}</p></a>`).join('');
  return `<section class="lead-story"><div class="wrap lead-grid"><a class="lead-img" href="${href(lead)}" style="background-image:url(${MEDIA}/${lead.image})" role="img" aria-label="${esc(ALT(lead))}"></a><div class="lead-copy"><span class="eyebrow">— ${SN(lead)}</span><h1><a href="${href(lead)}">${esc(T(lead))}</a></h1><p class="lead-dek">${esc(D(lead))}</p><a class="btn" href="${href(lead)}">${L ? 'اقرأ القصة ←' : 'Read the story →'}</a></div></div></section>

${rest.length ? `<section class="light" id="latest"><div class="wrap"><span class="eyebrow">— ${L ? 'الأحدث' : 'Latest'}</span><h2>${L ? 'جديد <em>المجلة</em>' : 'New in the <em>magazine</em>'}</h2><div class="posts latest">${rest.map(card).join('')}</div></div></section>` : ''}

<section class="archive-home" id="archive"><div class="wrap archive-grid"><div class="archive-img" role="img" aria-label="${L ? 'عارضة بمعطف صوفي زمردي مهيكل أمام قوس مغربي مزخرف' : 'A model in a structured emerald wool coat before an ornate Moorish arch'}" style="background-image:url(${MEDIA}/journal-seasons.webp)"></div><div class="archive-copy"><span class="eyebrow">— ${L ? 'أرشيف زرياب' : 'The Zerieb Archive'}</span><h2>${L ? 'تاريخ الموضة <em>والأناقة</em>' : 'Fashion History <em>&amp; Style</em>'}</h2><p class="archive-tag">${L ? 'تطوّر الأناقة' : 'The Evolution of Elegance'}</p><p class="lead">${L ? 'من عالم قرطبة الوسيطة الرفيع إلى عواصم الموضة ووجهات الفخامة اليوم، نتتبّع الأشخاص والأماكن والحركات التي صاغت طريقة لباس العالم وعيشه ومعنى الأناقة فيه.' : 'From the refined cultural world of medieval Córdoba to the fashion capitals and luxury destinations of today, discover the people, places and movements that shaped the way the world dresses, lives and defines elegance.'}</p><div class="archive-posts">${arch.map(archCard).join('')}</div><a href="/fashion-history/" class="btn"${L ? ' hreflang="en" lang="en"' : ''}>Explore Fashion History &amp; Style →</a>${L ? '<p style="margin-top:.8rem;font-size:.8rem;opacity:.65">صفحة الأرشيف الكاملة متوفرة حاليًا بالإنجليزية.</p>' : ''}</div></div></section>

<section class="light" id="houses"><div class="wrap"><span class="eyebrow">— ${L ? 'الدُّور' : 'The Houses'}</span><h2>${L ? 'خمس طرقٍ لـ<em>قراءة</em> الذوق' : 'Five ways to <em>read</em> taste'}</h2><div class="houses">${tiles}</div></div></section>

<section class="about-name" id="name"><div class="wrap intro"><div><span class="eyebrow">— ${L ? 'عن الاسم' : 'About the name'}</span><p class="lead">${L ? 'يستمدّ «زرياب» اسمه من زرياب، الموسيقي البغدادي الذي تنسب إليه الروايات التقليدية تغيير طريقة لباس قرطبة وعنايتها بهيئتها ومائدتها.' : 'Zerieb takes its name from Ziryab, the Baghdad-born musician traditionally credited with changing how Córdoba dressed, groomed and dined.'}</p></div><div><p>${L ? 'نستعير اسمه لا سيرته. زرياب مجلةٌ عن الذوق، والتاريخ الذي وراءها نرويه بحذر في سلسلة «إرث زرياب».' : 'We borrow his name, not his biography. Zerieb is a magazine about taste, and the history behind the name is told, carefully, in The Ziryab Legacy.'}</p><p class="links2"><a href="/ziryab-legacy/" class="btn"${L ? ' hreflang="en" lang="en"' : ''}>${L ? 'The Ziryab Legacy →' : 'The Ziryab Legacy →'}</a></p></div></div></section>`;
};

const inject = (file, L) => {
  const p = path.join(ROOT, file);
  let h = fs.readFileSync(p, 'utf8');
  const swap = (a, b, body) => { const i = h.indexOf(a), j = h.indexOf(b); if (i < 0 || j < 0) throw new Error(`marker ${a} missing in ${file}`); h = h.slice(0, i + a.length) + body + h.slice(j); };
  swap('<!--MENU-->', '<!--/MENU-->', menuBlock(L ? 'ar' : 'en', '/'));
  swap('<!--HOME-->', '<!--/HOME-->', '\n' + homeBody(L) + '\n');
  swap('/*GEN-CSS*/', '/*/GEN-CSS*/', MENU_CSS + HOME_CSS);
  fs.writeFileSync(p, h);
};
inject('index.html', false);
inject('ar/index.html', true);
