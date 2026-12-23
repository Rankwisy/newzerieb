// Hotels page: live Stay22 links only (affiliate). Stay22's rules forbid storing hotels or prices.
const AID = 'mypagesllc'; // public: it appears in every link
const PLACES = [
  // [address Stay22 searches, EN name, EN line, AR name, AR line]
  ['Tangier, Morocco', 'Tangier', 'Where the Mediterranean meets the Atlantic, with the old medina above the port.', 'طنجة', 'حيث يلتقي المتوسط بالأطلسي، ومدينتها العتيقة تطل على الميناء.'],
  ['Marbella, Spain', 'Marbella', 'White streets in the old town, and the Golden Mile towards Puerto Banús.', 'ماربيا', 'أزقة بيضاء في المدينة القديمة، والميل الذهبي نحو بويرتو بانوس.'],
  ['Marrakech, Morocco', 'Marrakech', 'Riads with inner courtyards, inside the walls of the medina.', 'مراكش', 'رياضات بأفنية داخلية خلف أسوار المدينة العتيقة.'],
  ['Istanbul, Turkey', 'Istanbul', 'From the old city of Sultanahmet to the shores of the Bosphorus.', 'إسطنبول', 'من السلطان أحمد في المدينة القديمة إلى ضفاف البوسفور.'],
  ['Paris, France', 'Paris', 'The historic home of haute couture.', 'باريس', 'الموطن التاريخي للخياطة الراقية.'],
  ['Dubai, United Arab Emirates', 'Dubai', 'From the old trading creek to the newer coast.', 'دبي', 'من الخور التجاري القديم إلى الساحل الحديث.'],
];
const T = {
  en: { intro: 'Six cities to stay in. Each link opens live rooms and prices from booking providers.', see: n => `See hotels in ${n} →`, map: 'Where to stay in Tangier', title: 'Hotels in Tangier', note: 'Affiliate links: if you book through them, Zerieb may earn a commission at no extra cost to you. You book and pay on the provider’s website.',
    ask: 'The hotel map uses third-party cookies and shares data such as your IP address. Do you allow them?', yes: 'Accept', no: 'Reject', off: 'The map is off until you allow third-party cookies.', allow: 'Allow and show the map', withdraw: 'Turn off the map', policy: 'Privacy policy' },
  ar: { intro: 'ست مدن للإقامة. يفتح كل رابط الغرف والأسعار المتاحة لدى مزوّدي الحجز.', see: n => `فنادق ${n} ←`, map: 'أين تقيم في طنجة', title: 'فنادق طنجة', note: 'روابط تسويق بالعمولة: إذا حجزت من خلالها فقد تحصل زرياب على عمولة دون تكلفة إضافية عليك. يتم الحجز والدفع على موقع المزوّد.',
    ask: 'تستخدم خريطة الفنادق ملفات تعريف ارتباط تابعة لأطراف ثالثة وتشارك بيانات مثل عنوان IP. هل تسمح بذلك؟', yes: 'أوافق', no: 'أرفض', off: 'الخريطة متوقفة إلى أن تسمح بملفات تعريف الارتباط التابعة لأطراف ثالثة.', allow: 'اسمح واعرض الخريطة', withdraw: 'إيقاف الخريطة', policy: 'سياسة الخصوصية (بالإنجليزية)' },
};
const q = o => new URLSearchParams(o).toString().replace(/&/g, '&amp;');
const fields = lang => ({ aid: AID, campaign: `zerieb_hotels_${lang}`, currency: 'EUR' });

export function staySection(lang) {
  const t = T[lang], ar = lang === 'ar';
  const cards = PLACES.map(([address, en, enLine, arName, arLine]) =>
    `<a class="post" href="https://www.stay22.com/allez/roam?${q({ ...fields(lang), lang, address })}" target="_blank" rel="sponsored noopener"><h3>${ar ? arName : en}</h3><p>${ar ? arLine : enLine}</p><p class="stay-go">${t.see(ar ? arName : en)}</p></a>`).join('');
  const map = q({ ...fields(lang), ljs: lang, viewmode: 'listview', lat: '35.7806', lng: '-5.8137', zoom: '15', maincolor: '0B1F17', hidemainmarker: 'true' });
  return `<p class="stay-intro">${t.intro}</p><p class="stay-note">${t.note}</p>
<div class="posts stay">${cards}</div>
<h2 class="stay-h">${t.map}</h2>
<div class="stay-off"><p>${t.off}</p><button type="button" class="btn" data-consent="yes">${t.allow}</button></div>
<iframe class="stay-map" data-src="https://www.stay22.com/embed/gm?${map}" title="${t.title}" hidden></iframe>
<p class="stay-withdraw" hidden><button type="button" class="btn" data-consent="no">${t.withdraw}</button></p>
<div class="consent" role="dialog" aria-label="Cookies" hidden><p>${t.ask} <a href="/privacy/#cookies">${t.policy}</a></p><div><button type="button" data-consent="yes">${t.yes}</button><button type="button" data-consent="no">${t.no}</button></div></div>
<script>${CONSENT_JS}</script>`;
}

// Nothing from Stay22 loads until the visitor accepts. The choice is kept in localStorage.
const CONSENT_JS = `(()=>{const K='zerieb-consent',$=s=>document.querySelector(s);
const read=()=>{try{return localStorage.getItem(K)}catch{return null}};
const show=c=>{const f=$('.stay-map'),on=c==='yes';if(on&&!f.src)f.src=f.dataset.src;if(!on)f.removeAttribute('src');f.hidden=$('.stay-withdraw').hidden=!on;$('.stay-off').hidden=on;$('.consent').hidden=c==='yes'||c==='no'};
document.querySelectorAll('[data-consent]').forEach(b=>b.addEventListener('click',()=>{try{localStorage.setItem(K,b.dataset.consent)}catch{}show(b.dataset.consent)}));
show(read())})()`;

export const STAY_CSS = `
.stay-intro{max-width:40rem;margin-bottom:.8rem}.stay-note{max-width:40rem;font-size:.85rem;opacity:.75;margin-bottom:2.5rem}
.posts.stay{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.stay .post{border-top:1px solid currentColor;padding-top:1.2rem}.stay-go{margin-top:1rem;color:inherit;font-weight:500}
.stay-h{margin:4rem 0 1.5rem}.stay-map{display:block;width:100%;height:640px;border:0}.stay-map[hidden],.consent[hidden],.stay-off[hidden]{display:none}
.stay-off{border:1px solid currentColor;padding:2.5rem 1.5rem;text-align:center}.stay-off p{margin-bottom:1.2rem}.stay-withdraw{margin-top:1rem}
.consent{position:fixed;z-index:60;left:1rem;right:1rem;bottom:1rem;max-width:44rem;margin:0 auto;background:var(--bg);color:var(--ivory);border:1px solid var(--accent);padding:1.2rem 1.4rem;font-size:.9rem}.consent a{color:var(--accent);text-decoration:underline}.consent div{display:flex;gap:.8rem;margin-top:1rem}.consent button{flex:1;padding:.8rem;border:1px solid var(--accent);background:var(--accent);color:var(--bg);font:inherit;cursor:pointer}`;
