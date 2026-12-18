// Single source for the site menu (English + Arabic): sections, sub-sections, menu markup, menu/home CSS.
export const SECTIONS = [
  { slug: 'fashion', name: 'Fashion', house: 'The Wardrobe', img: 'wardrobe', g: 'g1',
    intro: 'Seasonal dressing, tailoring and the quiet rules of getting dressed well.',
    desc: 'Fashion stories from Zerieb: seasonal dressing, tailoring and quiet luxury, in the spirit of Ziryab.',
    arName: 'أزياء', arHouse: 'الخزانة', arIntro: 'أناقةٌ تتبدّل مع الفصول، وخياطةٌ راقية، وقواعدُ هادئة لحسن الهندام.' },
  { slug: 'jewellery', name: 'Jewellery', house: 'The Treasury', img: 'treasury', g: 'g2',
    intro: 'Gold, stones and heirloom craft, from the souk to the maison.',
    desc: 'Jewellery stories from Zerieb: Andalusian gold, filigree and heirloom craft.',
    arName: 'مجوهرات', arHouse: 'الخزينة', arIntro: 'ذهبٌ وأحجارٌ وحِرَفٌ تُورَّث، من السوق إلى بيوت الأزياء.' },
  { slug: 'beauty', name: 'Beauty', house: 'The Atelier', img: 'atelier', g: 'g3',
    intro: 'Scent, skin and hair: rituals worth keeping.',
    desc: 'Beauty stories from Zerieb: fragrance, grooming and the rituals worth keeping.',
    arName: 'جمال', arHouse: 'المشغل', arIntro: 'عطرٌ وبشرةٌ وشعر: طقوسٌ تستحق أن تدوم.' },
  { slug: 'lifestyle', name: 'Lifestyle', house: 'The Salon', img: 'salon', g: 'g4',
    intro: 'Table, music, travel and the home, composed with restraint.',
    desc: 'Lifestyle stories from Zerieb: food, music, travel, design and the home.',
    arName: 'أسلوب حياة', arHouse: 'الصالون', arIntro: 'مائدةٌ وموسيقى وسفرٌ وبيت، تُنسَّق بتأنٍّ واتزان.' },
  { slug: 'culture', name: 'Culture', house: 'The Gallery', img: 'journal-gold', g: 'g2',
    intro: 'Art, design, books and music, read through the lens of taste.',
    desc: 'Culture stories from Zerieb: art, design, books and music.',
    arName: 'ثقافة', arHouse: 'المعرض', arIntro: 'فنٌّ وتصميمٌ وكتبٌ وموسيقى، تُقرأ بعين الذوق.' },
];

// [slug, English, Arabic]
export const SUBS = {
  fashion: [['designers', 'Designers', 'المصممون'], ['trends', 'Trends', 'الاتجاهات'], ['style-icons', 'Style Icons', 'أيقونات الأناقة'], ['fashion-capitals', 'Fashion Capitals', 'عواصم الموضة'], ['sustainability', 'Sustainability', 'الاستدامة']],
  jewellery: [['high-jewellery', 'High Jewellery', 'المجوهرات الراقية'], ['watches', 'Watches', 'الساعات'], ['gemstones', 'Gemstones', 'الأحجار الكريمة'], ['heritage-houses', 'Heritage Houses', 'دور التراث'], ['collecting', 'Collecting', 'الاقتناء']],
  beauty: [['skin', 'Skin', 'البشرة'], ['fragrance', 'Fragrance', 'العطور'], ['hair', 'Hair', 'الشعر'], ['makeup', 'Makeup', 'المكياج'], ['wellness', 'Wellness', 'العافية']],
  lifestyle: [['homes-interiors', 'Homes & Interiors', 'المنازل والديكور'], ['travel', 'Travel', 'السفر'], ['food-table', 'Food & Table', 'الطعام والمائدة'], ['hotels', 'Hotels', 'الفنادق'], ['entertaining', 'Entertaining', 'الضيافة']],
  culture: [['arts', 'Arts', 'الفنون'], ['design', 'Design', 'التصميم'], ['books', 'Books', 'الكتب'], ['music', 'Music', 'الموسيقى'], ['opinion', 'Opinion', 'الرأي']],
};
export const subLabel = (sec, key, ar) => { const x = SUBS[sec].find(s => s[0] === key); return x ? x[ar ? 2 : 1] : key; };

const HIST = [['origins', 'Origins', 'الأصول'], ['capitals', 'Capitals', 'العواصم'], ['luxury', 'Luxury', 'الفخامة'], ['icons', 'Icons', 'الأيقونات'], ['ages', 'Through the Ages', 'عبر العصور'], ['timeline', 'Timeline', 'الخط الزمني']];

const items = L => {
  const P = L ? '/ar' : '';
  const secs = SECTIONS.map(s => ({
    href: `${P}/${s.slug}/`, label: L ? s.arName : s.name,
    subs: SUBS[s.slug].map(([k, en, ar]) => [`${P}/${s.slug}/${k}/`, L ? ar : en]),
    all: [`${P}/${s.slug}/`, L ? 'عرض الكل' : `All ${s.name}`],
  }));
  secs.push({ href: '/fashion-history/', label: L ? 'تاريخ الموضة' : 'History & Style',
    subs: HIST.map(([k, en, ar]) => [`/fashion-history/#${k}`, L ? ar : en]), all: ['/fashion-history/', L ? 'عرض الكل' : 'All History & Style'] });
  secs.push({ href: `${P}/magazine/`, label: L ? 'المجلة' : 'Magazine',
    subs: L ? [[`${P}/magazine/`, 'كل القصص'], ['/ar/#letter', 'النشرة'], ['/fashion-history/', 'الأرشيف']]
      : [['/magazine/', 'All stories'], ['/#letter', 'Newsletter'], ['/fashion-history/', 'Archive'], ['/about/', 'About'], ['/contact/', 'Contact']], all: null });
  return secs;
};

const SCRIPT = `<script>(()=>{const m=document.getElementById('mast'),b=document.querySelector('.burger'),de=document.documentElement,lis=[...m.querySelectorAll('.mast-nav li[data-p]')],ps=[...m.querySelectorAll('.panel')];
const close=()=>{lis.forEach(l=>l.classList.remove('open'));ps.forEach(p=>p.classList.remove('open'))},open=i=>{close();lis[i].classList.add('open');ps[i].classList.add('open')},
f=()=>{const y=scrollY>(m.classList.contains('scrolled')?10:80);m.classList.toggle('scrolled',y);if(y)close()},
s=o=>{de.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);close()};
addEventListener('scroll',f,{passive:true});f();b.onclick=()=>s(!de.classList.contains('menu-open'));
document.querySelectorAll('#mobile-menu a').forEach(a=>a.onclick=()=>s(false));
lis.forEach((l,i)=>{l.addEventListener('mouseenter',()=>open(i));l.addEventListener('focusin',()=>open(i))});
m.addEventListener('mouseleave',close);m.querySelector('.mast-row').addEventListener('mouseenter',close);
addEventListener('keydown',e=>{if(e.key==='Escape'){close();s(false)}})})()</script>`;

// header + panels + full-screen menu + script. lang: 'en' | 'ar'; enUrl: the English twin of the current Arabic page.
export const menuBlock = (lang, enUrl = '/') => {
  const L = lang === 'ar', P = L ? '/ar' : '', it = items(L);
  const logo = L ? '<img src="/brand/logo-new-light.png" alt="زرياب" width="212" height="64">' : '<img src="/brand/lockup-en-light-tight.svg" alt="Zerieb" width="104" height="64">';
  const a = ([h, t]) => `<a href="${h}">${t}</a>`;
  return `<header class="mast" id="mast"><div class="mast-row"><a class="mast-sub" href="${P}/#letter">${L ? 'اشترك' : 'Subscribe'}</a><a href="${L ? '/ar/' : '/'}" class="logo" aria-label="${L ? 'زرياب' : 'Zerieb home'}">${logo}</a><button class="burger" aria-label="${L ? 'القائمة' : 'Menu'}" aria-expanded="false"><span>${L ? 'القائمة' : 'Menu'}</span><u><i></i><i></i></u></button></div>`
    + `<nav class="mast-nav" aria-label="${L ? 'القائمة الرئيسية' : 'Main'}"><ul>${it.map((m, i) => `<li data-p="${i}"><a href="${m.href}">${m.label}</a></li>`).join('')}${L ? `<li><a href="${enUrl}" hreflang="en" lang="en">English</a></li>` : ''}</ul></nav>`
    + `<div class="mast-panels">${it.map((m, i) => `<div class="panel" id="panel-${i}"><ul>${m.subs.map(s => `<li>${a(s)}</li>`).join('')}${m.all ? `<li class="all">${a(m.all)}</li>` : ''}</ul></div>`).join('')}</div></header>`
    + `<div class="mobile-menu" id="mobile-menu">${it.map(m => `<div class="mm-sec"><a class="mm-top" href="${m.href}">${m.label}</a><div class="mm-subs">${m.subs.map(a).join('')}</div></div>`).join('')}<div class="mm-util">${L ? `<a href="/ar/#letter">النشرة</a><a href="${enUrl}" hreflang="en" lang="en">English</a>` : '<a href="/#letter">Newsletter</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/ziryab-legacy/">The name Zerieb</a><a href="/ar/" hreflang="ar" lang="ar">العربية</a>'}</div></div>`
    + SCRIPT;
};

export const MENU_CSS = `
/* ===== menu (generated, tools/menu-data.mjs) ===== */
.mast-nav ul{gap:clamp(1rem,2.2vw,2.4rem);flex-wrap:wrap}
.mast-nav li>a{display:inline-block}
.mast-nav li.open>a{color:var(--accent)}
.mast-panels{position:absolute;left:0;right:0;top:100%}
.panel{display:none;background:var(--bg);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:1.5rem 3rem 1.8rem}
.panel.open{display:block}
.panel ul{display:flex;flex-wrap:wrap;justify-content:center;gap:.8rem 2.4rem;list-style:none}
.panel a{font-size:.95rem;opacity:.85;transition:color .2s,opacity .2s}
.panel a:hover{color:var(--accent);opacity:1}
.panel .all a{color:var(--accent);font-family:var(--font-head);font-size:.68rem;letter-spacing:.22em;text-transform:uppercase}
@media(max-width:1100px){.mast-nav a{letter-spacing:.14em;font-size:.66rem}}
@media(max-width:767px){.mast-panels{display:none}}
.mobile-menu{justify-content:flex-start;overflow-y:auto;padding:7rem 1.5rem 3rem}
.mm-sec{border-bottom:1px solid var(--line);padding:1rem 0}
.mobile-menu .mm-top{display:block;font-size:1.45rem;border:0;padding:0 0 .5rem}
.mm-subs,.mm-util{display:flex;flex-wrap:wrap;gap:.35rem 1.1rem}
.mobile-menu .mm-subs a,.mobile-menu .mm-util a{font-family:var(--font-body);font-weight:400;font-size:.88rem;text-transform:none;letter-spacing:0;padding:0;border:0;opacity:.75}
.mm-util{padding-top:1.4rem}
.subnav{display:flex;flex-wrap:wrap;gap:.6rem 1.6rem;margin:2rem 0 0;font-family:var(--font-head);font-size:.68rem;letter-spacing:.2em;text-transform:uppercase}
.subnav a{opacity:.7;border-bottom:1px solid transparent}.subnav a:hover,.subnav a.on{opacity:1;border-bottom-color:currentColor}
[dir=rtl] .mast-nav a,[dir=rtl] .panel a,[dir=rtl] .mm-top,[dir=rtl] .subnav,[dir=rtl] .panel .all a{letter-spacing:0!important;text-transform:none!important}
`;

export const HOME_CSS = `
/* ===== magazine home (generated) ===== */
.lead-story{padding:9.5rem 0 4.5rem}@media(max-width:767px){.lead-story{padding:5.8rem 0 3rem}}
.lead-grid{display:grid;gap:2.5rem;align-items:center}
@media(min-width:900px){.lead-grid{grid-template-columns:1.15fr 1fr;gap:5rem}}
.lead-img{display:block;aspect-ratio:4/5;max-height:80vh;width:100%;background-size:cover;background-position:center}
.lead-copy h1{font-size:clamp(2.1rem,4.4vw,3.8rem);line-height:1.12;margin:.8rem 0 1.4rem}
.lead-dek{font-family:var(--font-serif);font-style:italic;font-size:1.25rem;line-height:1.5;opacity:.85;margin-bottom:2rem;max-width:520px}
.posts.latest{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
@media(min-width:1100px){.houses{grid-template-columns:repeat(5,1fr)}}
.about-name .lead{font-family:var(--font-serif);font-style:italic;font-size:clamp(1.4rem,2.6vw,2rem);line-height:1.35}
.about-name .links2{display:flex;flex-wrap:wrap;gap:1rem 2rem;margin-top:1.6rem}
[dir=rtl] .lead-dek,[dir=rtl] .about-name .lead{font-style:normal}
[dir=rtl] .lead-copy h1{line-height:1.4}
`;
