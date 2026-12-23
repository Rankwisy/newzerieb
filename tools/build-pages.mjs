// Builds the inner pages (magazine, categories, legacy, policy pages, articles), site.css, sitemap.xml and robots.txt.
// Usage (from the repo root): node tools/build-pages.mjs
// Add stories by editing tools/articles.json, then re-run. No dependencies.
import './build-home.mjs';
import { staySection, STAY_CSS } from './stay-data.mjs';
import { SECTIONS, SUBS, menuBlock } from './menu-data.mjs';
import { INTRO, CATEGORIES, PERIODS, TIMELINE, SOURCES } from './archive-data.mjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://zerieb.com';
const EMAIL = 'hello@zerieb.com'; // the mailbox must exist (e.g. Cloudflare Email Routing)
const MEDIA = 'https://media.zerieb.com'; // swap for media.zerieb.com later
const OG = `${MEDIA}/hero.webp`;
const BUTTONDOWN = 'zerieb'; // your Buttondown username
const ADDRESS = 'MYPAGES L.L.C., 30 N Gould St Ste N, Sheridan, WY 82801, USA';
const TODAY = '2026-12-16';


const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const write = (rel, content) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};

// ---------- shared stylesheet: the home page's own CSS + a few inner-page rules ----------
const homeCss = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
const extraCss = `
/* ===== archive ===== */
.arch-hero{padding:6rem 0 5rem;background-size:cover;background-position:center}
.arch-hero h1{font-size:clamp(2.8rem,8vw,6rem);line-height:1.05;margin:1rem 0}
.arch-sub{font-family:var(--font-head);letter-spacing:.35em;text-transform:uppercase;font-size:.8rem;color:var(--accent);margin-bottom:2.5rem}
.arch-intro{max-width:680px}.arch-intro p{margin-bottom:1.1rem;font-size:1.1rem;opacity:.9}
.arch-head{display:flex;gap:1.5rem;align-items:flex-start;margin-bottom:2.5rem}
.arch-letter{font-family:var(--font-serif);font-size:3rem;line-height:1;color:var(--accent)}.light .arch-letter{color:var(--gold-dark)}
.arch-head h2{margin-bottom:.6rem}
.arch-themes-label{font-family:var(--font-head);font-size:.68rem;letter-spacing:.25em;text-transform:uppercase;opacity:.6;margin:2.5rem 0 1rem}
.arch-themes{list-style:none;columns:2;column-gap:3rem;max-width:900px}.arch-themes li{padding:.55rem 0;border-bottom:1px solid rgba(128,128,128,.25);break-inside:avoid;opacity:.9}
@media(max-width:700px){.arch-themes{columns:1}}
.arch-periods{list-style:none;display:grid;gap:0;max-width:900px}.arch-periods li{display:grid;grid-template-columns:3.5rem 1fr;gap:1rem;padding:1.6rem 0;border-top:1px solid rgba(22,26,23,.15)}
.arch-periods .n{font-family:var(--font-serif);font-size:1.6rem;color:var(--gold-dark)}.arch-periods h3{margin-bottom:.4rem}.arch-periods p{opacity:.8}
.arch-timeline{list-style:none;margin:3.5rem 0 0;padding-left:2rem;border-left:1px solid var(--accent);max-width:760px}
.arch-timeline li{position:relative;padding:0 0 2.4rem 1.5rem}.arch-timeline li::before{content:'';position:absolute;left:calc(-2rem - 5px);top:.45rem;width:9px;height:9px;background:var(--accent);transform:rotate(45deg)}
.arch-timeline h3{margin-bottom:.3rem}.arch-timeline p{opacity:.8}

/* ===== inner pages ===== */
body{padding-top:9.5rem}@media(max-width:767px){body{padding-top:4.6rem}}
.pagehead{padding:5rem 1.5rem 3.5rem}
@media(min-width:768px){.pagehead{padding:7rem 3rem 4.5rem}}
.pagehead .dek{max-width:680px;margin-top:1.5rem;opacity:.8;font-size:1.1rem}
.crumbs{font-family:var(--font-head);font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;opacity:.6;margin-bottom:1.5rem}
.crumbs a:hover{opacity:.7}
.prose{max-width:720px;margin:0 auto}
.prose h2{font-size:1.25rem;letter-spacing:.04em;margin:2.6rem 0 1rem}
.prose p,.prose li{margin-bottom:1.1rem;font-size:1.05rem;line-height:1.85}
.prose ul,.prose ol{padding-left:1.4rem;margin-bottom:1.1rem}
.prose a{border-bottom:1px solid currentColor}
.prose blockquote{font-family:var(--font-serif);font-style:italic;font-size:1.7rem;line-height:1.35;margin:2.5rem 0;padding-left:1.5rem;border-left:2px solid var(--accent)}
.prose figure{margin:2rem 0}
.prose figure img{width:100%;height:auto}
.prose figcaption{font-size:.8rem;opacity:.6;margin-top:.6rem}
.byline{font-family:var(--font-head);font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;opacity:.75;margin-top:1.5rem}
.notice{background:var(--accent);color:var(--ink);padding:.8rem 1.5rem;text-align:center;font-family:var(--font-head);font-size:.72rem;letter-spacing:.15em;text-transform:uppercase}
.empty{border:1px dashed rgba(22,26,23,.35);padding:2.5rem 1.5rem;text-align:center;margin-top:3rem}
.empty p{opacity:.75;max-width:520px;margin:0 auto}
.authorbox{border-top:1px solid rgba(22,26,23,.2);margin-top:3rem;padding-top:1.5rem;font-size:.95rem}
.sources li{font-size:.95rem;margin-bottom:.5rem}
.legacy-list{list-style:none;padding:0;counter-reset:l;margin-top:2.5rem}
.legacy-list li{counter-increment:l;border-top:1px solid var(--line);padding:1.5rem 0;display:grid;gap:.4rem}
.legacy-list li::before{content:"0" counter(l);font-family:var(--font-head);font-size:.75rem;letter-spacing:.2em;color:var(--accent)}
.legacy-list small{font-family:var(--font-head);font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;opacity:.55}
.cta{margin-top:2.5rem}
.houselinks{display:flex;flex-wrap:wrap;gap:1rem 2rem;margin-top:3.5rem}
`;
write('site.css', homeCss.trim() + '\n' + extraCss + STAY_CSS);

// ---------- page shell ----------
const NAV = [['Magazine', '/magazine/'], ['Ziryab Legacy', '/ziryab-legacy/'], ['About', '/about/'], ['Contact', '/contact/']];
const header = () => menuBlock('en');
const footer = () => `<footer>
  <img src="/brand/lockup-en-light.svg" alt="Zerieb" width="220" height="95" style="margin:0 auto 1rem">
  <p class="links">${SECTIONS.map(s => `<a href="/${s.slug}/">${s.name}</a>`).join('')}</p>
  <p class="links"><a href="/magazine/">Magazine</a><a href="/ziryab-legacy/">Ziryab Legacy</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/editorial-policy/">Editorial policy</a><a href="/privacy/">Privacy</a></p>
  <small>© 2026 Zerieb. All rights reserved.<br>Published by ${ADDRESS}</small>
</footer>`;

const crumbs = items => ({
  html: `<p class="crumbs">${items.map((c, i) => i < items.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a>` : esc(c[0])).join(' / ')}</p>`,
  ld: ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE + c[1] })) }),
});

const shell = ({ url, title, desc, body, extraLd = [], noindex = false, image = OG, ogType = 'website', banner = '', alt = '' }) => `<!doctype html>
<html lang="en" style="scroll-behavior:smooth">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0B1F17">
${noindex ? '<meta name="robots" content="noindex, follow">\n' : ''}<link rel="canonical" href="${SITE}${url}">
${alt}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="Zerieb">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400;1,500&family=DM+Sans:wght@300;400;500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css">
${extraLd.join('\n')}
</head>
<body>
${banner}${header()}
${body}
${footer()}
</body>
</html>
`;

const pageHead = (crumb, h1, dek) => `<section class="pagehead"><div class="wrap">${crumb.html}<h1>${h1}</h1>${dek ? `<p class="dek">${dek}</p>` : ''}</div></section>`;
const newsletterBox = () => `<section class="light" id="letter" style="border-top:1px solid rgba(22,26,23,.1)"><div class="wrap news"><div><h2>The <em>seasonal</em><br>letter</h2><p style="margin-top:1.5rem;opacity:.8">One considered email each season: the edit, the story and what to wear next. Nothing in between.</p></div>
<!-- Wire action to the chosen newsletter service -->
<form action="${BUTTONDOWN.startsWith('YOUR_') ? '#' : 'https://buttondown.com/api/emails/embed-subscribe/' + BUTTONDOWN}" method="post"><div><label for="e">Email *</label><input id="e" name="email" type="email" required></div><button class="btn solid" type="submit">Subscribe</button></form></div></section>`;

const card = a => {
  const s = SECTIONS.find(x => x.slug === a.section);
  return `<a class="post" href="/magazine/${a.slug}/"><div class="ph ${s.g}" style="background:url(${MEDIA}/${a.image}) center/cover" role="img" aria-label="${esc(a.imageAlt)}"></div><small>${s.name}</small><h3>${esc(a.title)}</h3><p>${esc(a.dek)}</p></a>`;
};
const storyList = list => list.length
  ? `<div class="posts" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${list.map(card).join('')}</div>`
  : `<div class="empty"><p>The first stories arrive soon. Subscribe to the seasonal letter to read them first.</p><p class="cta"><a href="#letter" class="btn">Subscribe →</a></p></div>`;

// ---------- articles ----------
const articlesFile = path.join(ROOT, 'tools', 'articles.json');
const articles = (fs.existsSync(articlesFile) ? JSON.parse(fs.readFileSync(articlesFile, 'utf8')) : [])
  .sort((a, b) => b.date.localeCompare(a.date));

const articlePage = (a, preview = false) => {
  const s = SECTIONS.find(x => x.slug === a.section);
  const url = `/magazine/${a.slug}/`;
  const c = crumbs([['Home', '/'], ['Magazine', '/magazine/'], [s.name, `/${s.slug}/`], [a.title, url]]);
  const related = articles.filter(x => x.slug !== a.slug && x.section === a.section).slice(0, 3);
  const body = `<section class="pagehead" style="padding-bottom:3rem"><div class="wrap" style="max-width:720px">${c.html}
<span class="eyebrow">— ${s.name}</span><h1 style="font-size:clamp(2.2rem,5.5vw,3.6rem)">${esc(a.title)}</h1><p class="dek">${esc(a.dek)}</p>
<p class="byline">By ${esc(a.author)} · <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${a.readingTime} min read${a.ar ? ` · <a href="/ar/magazine/${a.slug}/" hreflang="ar" lang="ar">اقرأ بالعربية</a>` : ''}</p></div></section>
<section class="light"><div class="wrap"><article class="prose">
<figure><img src="${MEDIA}/${a.image}" alt="${esc(a.imageAlt)}" width="1000" height="1333" loading="eager"><figcaption>${esc(a.imageCredit)}</figcaption></figure>
${a.body}
${a.sources && a.sources.length ? `<h2>Sources</h2><ol class="sources">${a.sources.map(x => `<li>${x.url ? `<a href="${esc(x.url)}" rel="noopener">${esc(x.label)}</a>` : esc(x.label)}</li>`).join('')}</ol>` : ''}
<div class="authorbox"><strong>${esc(a.author)}</strong><br>${esc(a.authorBio || 'Writes for Zerieb.')}</div>
${a.disclosure ? `<p class="note" style="margin-top:1.5rem">${esc(a.disclosure)}</p>` : ''}
</article>
${related.length ? `<h2 style="margin-top:4rem">Read next</h2>${storyList(related)}` : ''}</div></section>
${newsletterBox()}`;
  const article = ld({
    '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.dek,
    image: `${MEDIA}/${a.image}`, datePublished: a.date, dateModified: a.updated || a.date,
    author: { '@type': 'Person', name: a.author },
    publisher: { '@type': 'Organization', name: 'Zerieb', logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } },
    mainEntityOfPage: SITE + url,
  });
  write(`magazine/${a.slug}/index.html`, shell({
    url, title: `${a.title} | Zerieb`, desc: a.dek, body, extraLd: [c.ld, article], noindex: preview,
    image: `${MEDIA}/${a.image}`, ogType: 'article', alt: a.ar ? `<link rel="alternate" hreflang="en" href="${SITE}${url}">
<link rel="alternate" hreflang="ar" href="${SITE}/ar${url}">
<link rel="alternate" hreflang="x-default" href="${SITE}${url}">` : '',
    banner: preview ? '<div class="notice">Template preview: placeholder text, not a real story</div>' : '',
  }));
};

const preview = {
  slug: 'template-preview', section: 'fashion', title: 'Article template preview', date: TODAY, readingTime: 4,
  dek: 'A placeholder story that shows every part of the Zerieb article page: headline, standfirst, byline, image credit, sources and author box.',
  author: 'Zerieb Editorial', authorBio: 'Placeholder author biography. Replace with a short, honest bio for each contributor.',
  image: 'journal-seasons.webp', imageAlt: 'Placeholder: a model in a structured emerald wool coat before an arched doorway',
  imageCredit: 'Image: generated for Zerieb. Always record the credit and rights for real images.',
  body: `<p>This is placeholder text. Open with the reader's question or the story's central idea in two or three sentences, then earn the rest of the page.</p>
<h2>A subheading that moves the story on</h2>
<p>Keep paragraphs short and concrete. Name people, places and dates, and link the source beside the claim it supports.</p>
<blockquote>A pull quote, when it earns its place.</blockquote>
<p>For history, write "traditionally credited" where evidence is uncertain, and separate what the sources show from what later retellings added.</p>`,
  sources: [{ label: 'Placeholder source: author, title, publisher, access date', url: '' }],
  disclosure: 'Affiliate or sponsored? Say so here, near the top of the story.',
};

// ---------- magazine, categories, legacy ----------
const magC = crumbs([['Home', '/'], ['Magazine', '/magazine/']]);
const houseTiles = `<div class="houses">${SECTIONS.map(s => `<a class="house" href="/${s.slug}/"><div class="ph ${s.g}" style="background-image:linear-gradient(transparent 55%,rgba(11,31,23,.8)),url(${MEDIA}/${s.img}.webp);background-size:cover;background-position:center"><span>${s.house}</span></div><small>${s.name}</small><p>${s.intro}</p></a>`).join('')}</div>`;
write('magazine/index.html', shell({
  url: '/magazine/', title: 'The Magazine | Zerieb',
  desc: 'All Zerieb stories: fashion, jewellery, beauty and lifestyle, edited with restraint and inspired by Ziryab.',
  extraLd: [magC.ld, ld({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'The Magazine', url: `${SITE}/magazine/`, isPartOf: { '@type': 'WebSite', name: 'Zerieb', url: SITE + '/' } })],
  body: `${pageHead(magC, 'The <em>Magazine</em>', 'Stories on fashion, jewellery, beauty and lifestyle, written slowly and sourced carefully.')}
<section class="light"><div class="wrap"><span class="eyebrow">— The Houses</span><h2>Choose a <em>house</em></h2>${houseTiles}
<h2 style="margin-top:5rem">Latest <em>stories</em></h2>${storyList(articles)}</div></section>
<section><div class="wrap intro"><div><span class="eyebrow">— The Ziryab Legacy</span><p class="lead">A recurring series on Ziryab, cultural exchange and al-Andalus.</p></div><div><p>Five stories connect Zerieb's inspiration to well-researched history, separating what the evidence shows from what later retellings added.</p><p class="cta"><a href="/ziryab-legacy/" class="btn">Read about the series →</a></p></div></div></section>
${newsletterBox()}`,
}));

SECTIONS.forEach(s => {
  const list = articles.filter(a => a.section === s.slug);
  const chips = `<p class="subnav">${SUBS[s.slug].map(([k, en]) => `<a href="/${s.slug}/${k}/">${en}</a>`).join('')}</p>`;
  const c = crumbs([['Home', '/'], [s.name, `/${s.slug}/`]]);
  write(`${s.slug}/index.html`, shell({
    url: `/${s.slug}/`, title: `${s.name}: ${s.house} | Zerieb`, desc: s.desc, noindex: !list.length,
    extraLd: [c.ld, ld({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: s.name, description: s.desc, url: `${SITE}/${s.slug}/`, isPartOf: { '@type': 'WebSite', name: 'Zerieb', url: SITE + '/' } })],
    body: `${pageHead(c, `${s.name}:<br><em>${s.house}</em>`, s.intro)}
<section class="light"><div class="wrap">${chips}${storyList(list)}
<p class="houselinks">${SECTIONS.filter(x => x !== s).map(x => `<a href="/${x.slug}/" class="btn">${x.name} →</a>`).join('')}</p></div></section>
${newsletterBox()}`,
  }));
  SUBS[s.slug].forEach(([k, en]) => {
    const l = list.filter(a => a.sub === k), stay = k === 'hotels', sc = crumbs([['Home', '/'], [s.name, `/${s.slug}/`], [en, `/${s.slug}/${k}/`]]);
    write(`${s.slug}/${k}/index.html`, shell({
      url: `/${s.slug}/${k}/`, title: `${en}: ${s.name} | Zerieb`, desc: stay ? 'Hotels in Tangier, Marbella, Marrakech, Istanbul, Paris and Dubai, chosen by city, with live rooms and prices.' : `${en} stories in Zerieb's ${s.name} section. ${s.intro}`, noindex: !l.length && !stay,
      extraLd: [sc.ld],
      body: `${pageHead(sc, `${en}`, s.intro)}
<section class="light"><div class="wrap">${chips.replace(`href="/${s.slug}/${k}/"`, `href="/${s.slug}/${k}/" class="on"`)}${stay ? staySection('en') : ''}${!stay || l.length ? storyList(l) : ''}
<p class="houselinks"><a href="/${s.slug}/" class="btn">All ${s.name} →</a></p></div></section>
${newsletterBox()}`,
    }));
  });
});

const legC = crumbs([['Home', '/'], ['The Ziryab Legacy', '/ziryab-legacy/']]);
const legacy = [
  ['Ziryab and the stories told about him', 'History · Planned'],
  ['Baghdad to Córdoba: how musical ideas travelled', 'Music · Planned'],
  ['The oud: an instrument across civilizations', 'Music · Planned'],
  ['Clothing, food and daily life in medieval al-Andalus', 'Style and living · Planned'],
  ['Andalusian art and its continuing influence', 'Art and design · Planned'],
];
write('ziryab-legacy/index.html', shell({
  url: '/ziryab-legacy/', title: 'The Ziryab Legacy | Zerieb',
  desc: 'A Zerieb series on Ziryab, cultural exchange and al-Andalus, with claims sourced and qualified.',
  extraLd: [legC.ld],
  body: `${pageHead(legC, 'The Ziryab <em>Legacy</em>', 'A recurring series on the ninth-century figure who inspired our name, and on the movement of ideas between Baghdad and Córdoba.')}
<section class="light"><div class="wrap"><div class="prose">
<p>Ziryab is traditionally credited with changes in music, dress, grooming and the table at the court of Córdoba. Many of these attributions come from later accounts, and historians debate them. This series treats them with care.</p>
<h2>How we write it</h2>
<ul><li>We separate modern scholarship, primary evidence, later historical accounts and popular retellings.</li><li>We say "traditionally credited" when the evidence is uncertain, and never present a contested anecdote as settled fact.</li><li>We link the sources next to the claims they support.</li></ul>
<h2>The five stories</h2></div>
<ol class="legacy-list" style="max-width:720px;margin-left:auto;margin-right:auto">${legacy.map(([t, k]) => `<li><span>${t}</span><small>${k}</small></li>`).join('')}</ol></div></section>
${newsletterBox()}`,
}));

// ---------- policy and information pages ----------
const textPage = (url, title, desc, h1, dek, inner, type = 'WebPage') => {
  const c = crumbs([['Home', '/'], [title.split(' | ')[0], url]]);
  write(`${url.slice(1)}index.html`, shell({
    url, title, desc, extraLd: [c.ld, ld({ '@context': 'https://schema.org', '@type': type, name: title.split(' | ')[0], url: SITE + url, description: desc })],
    body: `${pageHead(c, h1, dek)}<section class="light"><div class="wrap"><div class="prose">${inner}</div></div></section>`,
  }));
};

textPage('/about/', 'About Zerieb | Zerieb',
  'Zerieb is an independent magazine on fashion, jewellery, beauty and lifestyle, inspired by the ninth-century arbiter of style Ziryab.',
  'About <em>Zerieb</em>', 'An independent magazine on the art of living.', `
<p>Zerieb is an independent, English-first magazine about how we dress, adorn ourselves, care for ourselves and live. It is organised into four houses: <a href="/fashion/">Fashion</a>, <a href="/jewellery/">Jewellery</a>, <a href="/beauty/">Beauty</a> and <a href="/lifestyle/">Lifestyle</a>.</p>
<h2>Why the name</h2>
<p>The name comes from Ziryab, the ninth-century musician from Baghdad who settled in Córdoba and is traditionally credited with shaping court taste in music, dress, grooming and dining. We take him as a founding story and a symbol of cultural exchange. We do not claim that every modern trend began with him, and we qualify historical claims. See <a href="/ziryab-legacy/">The Ziryab Legacy</a>.</p>
<h2>What we believe</h2>
<ul><li><strong>Independence.</strong> Editorial decisions are not for sale.</li><li><strong>Accuracy.</strong> We source claims and correct mistakes openly.</li><li><strong>Originality.</strong> We publish our own writing and research, not rewrites of other publishers.</li><li><strong>Respect.</strong> We treat cultures and histories with care.</li><li><strong>Quality.</strong> We would rather publish two excellent stories a week than five rushed ones.</li></ul>
<p>Read how we work in the <a href="/editorial-policy/">editorial policy</a>, or <a href="/contact/">get in touch</a>.</p>`, 'AboutPage');

textPage('/contact/', 'Contact | Zerieb',
  'Contact Zerieb about editorial pitches, partnerships, corrections and general questions.',
  '<em>Contact</em>', 'We read every message.', `
<p>Write to <a href="mailto:${EMAIL}">${EMAIL}</a>. Please say in the subject line what the message is about.</p>
<h2>What to write to us about</h2>
<ul><li><strong>Story ideas and pitches.</strong> Send a short outline, why it matters now and your relevant experience. We commission original work only.</li><li><strong>Corrections.</strong> Tell us the page, what is wrong and the source that shows it. See our <a href="/editorial-policy/#corrections">corrections policy</a>.</li><li><strong>Partnerships.</strong> We label sponsored work clearly. See the <a href="/editorial-policy/#commercial">commercial rules</a>.</li><li><strong>Image rights.</strong> If you own an image on this site and believe it is used wrongly, tell us and we will check promptly.</li></ul>
<p>We try to reply within a few working days.</p>`, 'ContactPage');

textPage('/editorial-policy/', 'Editorial Policy | Zerieb',
  'How Zerieb works: independence, sourcing, image rights, corrections, the use of AI and how we label sponsored and affiliate content.',
  'Editorial <em>policy</em>', 'How we decide what to publish, and how we keep it honest.', `
<h2>Independence</h2>
<p>Zerieb decides what to cover. Brands, advertisers and partners do not approve or influence our editorial judgement, and we do not sell positive coverage.</p>
<h2>Original work and sources</h2>
<p>We publish our own reporting, research, interviews, guides and clearly attributed curation. We use other publishers to discover stories, not to copy them. When we summarise another publisher's work we link to it and add something useful. We do not republish full articles, paywalled text or images without permission.</p>
<ul><li>Every substantial story keeps a source log: the source URL, the date we accessed it, the claim it supports, the author and the image rights.</li><li>We link sources near the claims they support.</li><li>Each story has a named author and a date.</li></ul>
<h2>History and contested claims</h2>
<p>We separate modern scholarship, primary evidence, later historical accounts and popular retellings. We write "traditionally credited" where evidence is uncertain and we do not present contested anecdotes as established fact.</p>
<h2>Images</h2>
<p>We use images that are original, commissioned, licensed or clearly reusable under their stated terms, and we credit them. We keep a rights register. Images created with AI tools are labelled as such.</p>
<h2>Use of AI</h2>
<p>We may use AI tools to help with research questions, outlines and drafts. A human editor is responsible for every published word, checks the facts and the sources, and approves each story. We do not publish AI-generated text unreviewed.</p>
<h2 id="corrections">Corrections</h2>
<p>If we get something wrong, we fix it quickly and say so. Significant corrections are noted at the end of the story with the date. To report an error, <a href="/contact/">contact us</a> with the page and the source that shows the problem.</p>
<h2 id="commercial">Sponsored and affiliate content</h2>
<ul><li>Sponsored content and paid partnerships are labelled clearly at the top of the story.</li><li>Some links may earn Zerieb a commission at no cost to you. We label them, and we do not recommend a product only because it pays more.</li><li>Commercial partners do not control editorial content.</li></ul>
<p>Last updated: 16 December 2026.</p>`);

textPage('/privacy/', 'Privacy Policy | Zerieb',
  'How Zerieb handles personal data: newsletter email addresses, messages, hosting and cookies.',
  'Privacy <em>policy</em>', 'What we collect, why, and your rights.', `
<p>This policy explains how Zerieb ("we", "us") handles personal data on zerieb.com. Zerieb is published by ${ADDRESS}, which is the data controller. Contact us at <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
<h2>What we collect</h2>
<ul><li><strong>Newsletter.</strong> If you subscribe to the seasonal letter, we collect your email address so we can send it. You can unsubscribe at any time using the link in each email.</li><li><strong>Messages.</strong> If you write to us, we keep your message and email address to reply and to keep a record.</li><li><strong>Technical data.</strong> The site is delivered by Cloudflare, which processes technical data such as your IP address and browser details to serve and protect the site. Fonts are loaded from Google Fonts, so Google also receives your IP address when a page loads.</li></ul>
<h2 id="cookies">Analytics and cookies</h2>
<p>We do not use analytics, and Zerieb sets no cookies of its own.</p>
<p>Our <a href="/lifestyle/hotels/">Hotels page</a> can show a live map and hotel list from a third-party travel affiliate service. It is switched off until you accept. If you accept, that service and the booking providers it shows may set third-party cookies and receive data such as your IP address, browser details and the page you came from, under their own privacy policies. We remember your choice in your browser's local storage.</p>
<p>You can change your mind at any time with "Turn off the map" under the map. This stops the map from loading again; cookies already set can be deleted in your browser settings.</p>
<p>The hotel links on that page are affiliate links. Following one takes you through that service to the booking provider, which may set cookies to record that the visit came from us.</p>
<h2>Why we use your data</h2>
<p>To send the newsletter you asked for (your consent), to answer your messages (our legitimate interest in running the magazine), and to keep the site secure and working.</p>
<h2>Who we share it with</h2>
<p>We share data only with the service providers that run the site, the newsletter and our email, under their own privacy terms. We do not sell your personal data.</p>
<h2>Third-party links</h2>
<p>Our stories link to other sites, including affiliate links, which have their own privacy policies.</p>
<h2>How long we keep it</h2>
<p>Newsletter addresses are kept until you unsubscribe. Messages are kept as long as needed to deal with them and for a reasonable period afterwards.</p>
<h2>Your rights</h2>
<p>You can ask us to access, correct or delete your data, to restrict or object to its use, and to withdraw consent at any time. Contact us to do so. You can also complain to your local data protection authority.</p>
<h2>Changes</h2>
<p>We will update this page when our practices change. Last updated: 23 December 2026.</p>`);


// ---------- /fashion-history/ (The Zerieb Archive) ----------
const archC = crumbs([['Home', '/'], ['Fashion History & Style', '/fashion-history/']]);
const archStories = articles.filter(a => a.archive);
const archHeroImg = MEDIA + '/hero.webp';
const archCats = CATEGORIES.map(c => {
  const st = archStories.filter(a => a.archive === c.id);
  return `<section class="${c.id === 'capitals' || c.id === 'icons' ? '' : 'light'} arch-cat" id="${c.id}"><div class="wrap"><div class="arch-head"><span class="arch-letter">${c.label}</span><div><h2>${c.title}</h2><p class="lead">${c.text}</p></div></div>
${st.length ? storyList(st) : ''}<p class="arch-themes-label">Themes we explore</p><ul class="arch-themes">${c.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></section>`;
}).join('\n');
const archLd = ld({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Fashion History & Style: The Evolution of Elegance', description: 'The history of fashion, fashion capitals, luxury traditions and the evolution of elegance.', url: SITE + '/fashion-history/', inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'Zerieb', url: SITE } });
write('fashion-history/index.html', shell({
  url: '/fashion-history/', title: 'Fashion History & Style: The Evolution of Elegance | ZERIEB',
  desc: 'Discover the history of fashion, iconic fashion capitals, luxury traditions and the evolution of elegance across civilizations, cultures and centuries.',
  image: archHeroImg, extraLd: [archC.ld, archLd],
  body: `<section class="arch-hero" style="background-image:linear-gradient(180deg,rgba(11,31,23,.55),rgba(11,31,23,.92)),url(${archHeroImg})" role="img" aria-label="A woman in a pale robe walking through an arched, tiled courtyard with a fountain"><div class="wrap">${archC.html}<span class="eyebrow">— The Zerieb Archive</span><h1>Fashion History <em>&amp; Style</em></h1><p class="arch-sub">The Evolution of Elegance</p><div class="arch-intro">${INTRO.map(t => `<p>${esc(t)}</p>`).join('')}</div></div></section>
${archStories.length ? `<section class="light"><div class="wrap"><h2>From the <em>archive</em></h2>${storyList(archStories)}</div></section>` : ''}
${archCats}
<section class="light arch-ages" id="ages"><div class="wrap"><div class="arch-head"><span class="arch-letter">E</span><div><h2>Fashion Through the Ages</h2><p class="lead">A chronological exploration of fashion, from the ancient world to today. Each period will link to its stories as they are published.</p></div></div>
<ol class="arch-periods">${PERIODS.map(([t, d], i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol></div></section>
<section id="timeline"><div class="wrap"><span class="eyebrow">— Timeline</span><h2>Milestones in style <em>and luxury</em></h2>
<p class="lead" style="max-width:640px">These are starting points for stories, not a straight line from one city to the next. Ideas, textiles and techniques moved along trade routes and between courts in many directions, and different civilizations developed their own traditions of dress in parallel.</p>
<ol class="arch-timeline">${TIMELINE.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div></section>
<section class="light"><div class="wrap"><div class="prose"><h2>How we write history</h2><p>We separate documented history from later accounts and legend, and we say so when a claim is traditional or disputed. We use museum and scholarly references, and we never copy other publications. See our <a href="/editorial-policy/">editorial policy</a> and <a href="/ziryab-legacy/">The Ziryab Legacy</a>.</p>
<h2>Starting references</h2><ol class="sources">${SOURCES.filter(s => s.url).map(s => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ol></div></div></section>
${newsletterBox()}`,
}));

// ---------- articles, sitemap, robots ----------

// ---------- Arabic article pages (/ar/magazine/<slug>/) ----------
const AR_SEC = { fashion: 'أزياء', jewellery: 'مجوهرات', beauty: 'جمال', lifestyle: 'أسلوب حياة', culture: 'ثقافة' };
const arDate = d => new Date(d).toLocaleDateString('ar-u-ca-gregory', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const arNav = [['الأزياء', '/ar/#houses'], ['المجوهرات', '/ar/#houses'], ['الجمال', '/ar/#houses'], ['أسلوب الحياة', '/ar/#houses'], ['المجلة', '/ar/#journal'], ['زرياب', '/ar/#legend']];
const arHeader = enUrl => menuBlock('ar', enUrl);
const arFooter = () => '<footer><img src="/brand/logo-new-light.png" alt="زرياب" width="260" height="78" style="margin:0 auto 1rem"><p class="links"><a href="/ar/">الرئيسية</a><a href="/">English</a></p><small>© ٢٠٢٦ زرياب. جميع الحقوق محفوظة.<br>تصدر عن <span dir="ltr">' + ADDRESS + '</span></small></footer>';
const arNews = () => '<section class="light" id="letter" style="border-top:1px solid rgba(22,26,23,.1)"><div class="wrap news"><div><h2>الرسالة <em>الموسمية</em></h2><p style="margin-top:1.5rem;opacity:.8">رسالةٌ واحدةٌ مدروسة في كل فصل: الاختيارات والحكاية وما نرتديه تاليًا. لا شيء بينها.</p></div><form action="https://buttondown.com/api/emails/embed-subscribe/' + BUTTONDOWN + '" method="post"><div><label for="e">البريد الإلكتروني *</label><input id="e" name="email" type="email" required></div><button class="btn solid" type="submit">اشترك</button></form></div></section>';
const arCss = homeCssAr => homeCssAr;
const articlePageAr = a => {
  const t = a.ar, s = SECTIONS.find(x => x.slug === a.section), url = '/ar/magazine/' + a.slug + '/', enUrl = '/magazine/' + a.slug + '/';
  const body = '<section class="pagehead" style="padding-bottom:3rem"><div class="wrap" style="max-width:720px"><p class="crumbs"><a href="/ar/">الرئيسية</a> / ' + esc(AR_SEC[a.section]) + '</p><span class="eyebrow">— ' + esc(AR_SEC[a.section]) + '</span><h1 style="font-size:clamp(2rem,5vw,3.2rem)">' + esc(t.title) + '</h1><p class="dek">' + esc(t.dek) + '</p><p class="byline">بقلم ' + esc(t.author) + ' · <time datetime="' + a.date + '">' + arDate(a.date) + '</time> · ' + t.readingTime + ' دقائق للقراءة · <a href="' + enUrl + '" hreflang="en" lang="en">Read in English</a></p></div></section>'
    + '<section class="light"><div class="wrap"><article class="prose"><figure><img src="' + MEDIA + '/' + a.image + '" alt="' + esc(t.imageAlt) + '" width="1000" height="1333" loading="eager"><figcaption>' + esc(t.imageCredit) + '</figcaption></figure>' + t.body
    + (a.sources && a.sources.length ? '<h2>المصادر</h2><ol class="sources" dir="ltr" style="text-align:left">' + a.sources.map(x => '<li>' + (x.url ? '<a href="' + esc(x.url) + '" rel="noopener">' + esc(x.label) + '</a>' : esc(x.label)) + '</li>').join('') + '</ol>' : '')
    + '<div class="authorbox"><strong>' + esc(t.author) + '</strong><br>' + esc(t.authorBio) + '</div></article></div></section>' + arNews();
  const ldA = ld({ '@context': 'https://schema.org', '@type': 'Article', headline: t.title, description: t.dek, inLanguage: 'ar', image: MEDIA + '/' + a.image, datePublished: a.date, dateModified: a.updated || a.date, author: { '@type': 'Organization', name: t.author }, publisher: { '@type': 'Organization', name: 'Zerieb', logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png' } }, mainEntityOfPage: SITE + url });
  const html = shell({ url, title: t.title + ' | زرياب', desc: t.dek, body, extraLd: [ldA], image: MEDIA + '/' + a.image, ogType: 'article',
    alt: '<link rel="alternate" hreflang="en" href="' + SITE + enUrl + '">\n<link rel="alternate" hreflang="ar" href="' + SITE + url + '">\n<link rel="alternate" hreflang="x-default" href="' + SITE + enUrl + '">' })
    .replace('<html lang="en"', '<html lang="ar" dir="rtl"')
    .replace(/<header class="mast"[\s\S]*?<\/script>/, arHeader(enUrl))
    .replace(/<footer>[\s\S]*?<\/footer>/, arFooter())
    .replace('<link rel="stylesheet" href="/site.css">', '<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;500&family=Noto+Naskh+Arabic:wght@400;500&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="/site.css">\n<link rel="stylesheet" href="/site-ar.css">');
  write('ar/magazine/' + a.slug + '/index.html', html);
};

articles.forEach(a => { articlePage(a); if (a.ar) articlePageAr(a); });
// ---------- Arabic section, sub-section and magazine pages ----------
const arPage = ({ url, enUrl, title, desc, body, noindex = false }) => write(url.slice(1) + 'index.html', shell({ url, title, desc, body, noindex })
  .replace('<html lang="en"', '<html lang="ar" dir="rtl"')
  .replace(/<header class="mast"[\s\S]*?<\/script>/, arHeader(enUrl))
  .replace(/<footer>[\s\S]*?<\/footer>/, arFooter())
  .replace('<link rel="stylesheet" href="/site.css">', '<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;500&family=Noto+Naskh+Arabic:wght@400;500&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="/site.css">\n<link rel="stylesheet" href="/site-ar.css">'));
const arPH = (crumb, h1, dek) => '<section class="pagehead"><div class="wrap"><p class="crumbs">' + crumb + '</p><h1>' + h1 + '</h1>' + (dek ? '<p class="dek">' + dek + '</p>' : '') + '</div></section>';
const arStories = articles.filter(a => a.ar);
const arList = list => list.length
  ? '<div class="posts" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">' + list.map(a => '<a class="post" href="/ar/magazine/' + a.slug + '/"><div class="ph ' + SECTIONS.find(x => x.slug === a.section).g + '" style="background:url(' + MEDIA + '/' + a.image + ') center/cover" role="img" aria-label="' + esc(a.ar.imageAlt) + '"></div><small>' + AR_SEC[a.section] + '</small><h3>' + esc(a.ar.title) + '</h3><p>' + esc(a.ar.dek) + '</p></a>').join('') + '</div>'
  : '<div class="empty"><p>القصص الأولى في هذا القسم قادمة قريبًا. اشترك في الرسالة الموسمية لتكون أول من يقرؤها.</p><p class="cta"><a href="#letter" class="btn">اشترك ←</a></p></div>';
SECTIONS.forEach(s => {
  const list = arStories.filter(a => a.section === s.slug);
  const chips = k0 => '<p class="subnav">' + SUBS[s.slug].map(([k, , ar]) => '<a href="/ar/' + s.slug + '/' + k + '/"' + (k === k0 ? ' class="on"' : '') + '>' + ar + '</a>').join('') + '</p>';
  arPage({ url: '/ar/' + s.slug + '/', enUrl: '/' + s.slug + '/', title: s.arName + ': ' + s.arHouse + ' | زرياب', desc: s.arIntro, noindex: !list.length,
    body: arPH('<a href="/ar/">الرئيسية</a> / ' + s.arName, s.arName + ':<br><em>' + s.arHouse + '</em>', s.arIntro) + '<section class="light"><div class="wrap">' + chips('') + arList(list) + '</div></section>' + arNews() });
  SUBS[s.slug].forEach(([k, , ar]) => {
    const l = list.filter(a => a.sub === k);
    arPage({ url: '/ar/' + s.slug + '/' + k + '/', enUrl: '/' + s.slug + '/' + k + '/', title: ar + ': ' + s.arName + ' | زرياب', desc: ar + '. ' + s.arIntro, noindex: !l.length && k !== 'hotels',
      body: arPH('<a href="/ar/">الرئيسية</a> / <a href="/ar/' + s.slug + '/">' + s.arName + '</a> / ' + ar, ar, s.arIntro) + '<section class="light"><div class="wrap">' + chips(k) + (k === 'hotels' ? staySection('ar') : '') + (k !== 'hotels' || l.length ? arList(l) : '') + '<p class="houselinks"><a href="/ar/' + s.slug + '/" class="btn">كل ' + s.arName + ' ←</a></p></div></section>' + arNews() });
  });
});
arPage({ url: '/ar/magazine/', enUrl: '/magazine/', title: 'المجلة | زرياب', desc: 'كل قصص زرياب: أزياء ومجوهرات وجمال وأسلوب حياة وثقافة.',
  body: arPH('<a href="/ar/">الرئيسية</a> / المجلة', 'المجلة', 'قصصٌ عن الأزياء والمجوهرات والجمال وأسلوب الحياة والثقافة، تُكتب على مهل وتُوثَّق بعناية.') + '<section class="light"><div class="wrap"><p class="subnav">' + SECTIONS.map(s => '<a href="/ar/' + s.slug + '/">' + s.arName + '</a>').join('') + '</p>' + arList(arStories) + '</div></section>' + arNews() });

write('site-ar.css', `/* Arabic article overrides */
:root{--font-head:'Noto Kufi Arabic',sans-serif;--font-body:'Noto Naskh Arabic',serif;--font-serif:'Noto Naskh Arabic',serif}
body{font-size:1.08rem;line-height:1.95}
h1,h2,h3,.eyebrow,.mast-nav a,.mast-sub,.burger span,.btn,label,.post small,.crumbs,.byline,.mobile-menu a,footer .links{letter-spacing:0!important;text-transform:none!important;font-weight:400}
h1,h2{line-height:1.4}
em{font-style:normal;color:var(--accent)}.light em{color:var(--gold-dark)}
.prose h2{letter-spacing:0}
.prose ul,.prose ol{padding-left:0;padding-right:1.4rem}
.prose blockquote{font-style:normal;font-size:1.4rem;padding-left:0;padding-right:1.5rem;border-left:0;border-right:2px solid var(--accent)}
.news form{text-align:right}
`);
articlePage(preview, true);

const has = (s, k, ar) => articles.some(a => a.section === s.slug && (!k || a.sub === k) && (!ar || a.ar));
const urls = [
  ['/', '1.0', true], ['/magazine/', '0.9'], ...SECTIONS.filter(s => has(s)).map(s => [`/${s.slug}/`, '0.8']),
  ...SECTIONS.flatMap(s => SUBS[s.slug].filter(([k]) => k === 'hotels' || has(s, k)).map(([k]) => [`/${s.slug}/${k}/`, '0.6'])),
  ['/ziryab-legacy/', '0.8'], ['/fashion-history/', '0.9'],
  ['/about/', '0.5'], ['/contact/', '0.4'], ['/editorial-policy/', '0.4'], ['/privacy/', '0.3'],
  ...articles.map(a => [`/magazine/${a.slug}/`, '0.7', false, a.updated || a.date]),
  ['/ar/magazine/', '0.6'],
  ...SECTIONS.filter(s => has(s, '', true)).map(s => [`/ar/${s.slug}/`, '0.6']),
  ...SECTIONS.flatMap(s => SUBS[s.slug].filter(([k]) => k === 'hotels' || has(s, k, true)).map(([k]) => [`/ar/${s.slug}/${k}/`, '0.5'])),
  ...articles.filter(a => a.ar).map(a => [`/ar/magazine/${a.slug}/`, '0.6', false, a.updated || a.date]),
];
const entry = ([u, p, alt, mod]) => `  <url><loc>${SITE}${u}</loc><lastmod>${mod || TODAY}</lastmod><priority>${p}</priority>${alt
  ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}/ar/"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>\n  ` : ''}</url>`;
const arEntry = `  <url><loc>${SITE}/ar/</loc><lastmod>${TODAY}</lastmod><priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}/ar/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>
  </url>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(entry).join('\n')}\n${arEntry}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`built: ${articles.length} stories + preview, ${SECTIONS.length} categories, ${urls.length + 1} sitemap URLs`);
