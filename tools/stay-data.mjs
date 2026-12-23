// Hotels page: live Stay22 links only (affiliate). Stay22's rules forbid storing hotels or prices.
const AID = 'mypagesllc'; // public: it appears in every link
const PLACES = [
  // [address Stay22 searches, EN name, EN line, AR name, AR line]
  ['Córdoba, Spain', 'Córdoba', 'The city where Ziryab made his name. Look near the Mezquita-Cathedral.', 'قرطبة', 'المدينة التي ذاع فيها صيت زرياب. ابحث قرب جامع قرطبة الكبير.'],
  ['Granada, Spain', 'Granada', 'The Alhambra above, the old Albaicín quarter facing it.', 'غرناطة', 'قصر الحمراء، وقبالته حي البيازين العتيق.'],
  ['Marrakech, Morocco', 'Marrakech', 'Riads with inner courtyards, inside the walls of the medina.', 'مراكش', 'رياضات بأفنية داخلية خلف أسوار المدينة العتيقة.'],
  ['Istanbul, Turkey', 'Istanbul', 'From the old city of Sultanahmet to the shores of the Bosphorus.', 'إسطنبول', 'من السلطان أحمد في المدينة القديمة إلى ضفاف البوسفور.'],
  ['Paris, France', 'Paris', 'The historic home of haute couture.', 'باريس', 'الموطن التاريخي للخياطة الراقية.'],
  ['Dubai, United Arab Emirates', 'Dubai', 'From the old trading creek to the newer coast.', 'دبي', 'من الخور التجاري القديم إلى الساحل الحديث.'],
];
const T = {
  en: { intro: 'Six cities we write about. Each link opens live rooms and prices from booking providers.', see: n => `See hotels in ${n} →`, map: 'Where to stay in Córdoba', title: 'Hotels in Córdoba', note: 'Affiliate links: if you book through them, Zerieb may earn a commission at no extra cost to you. You book and pay on the provider’s website.' },
  ar: { intro: 'ست مدن نكتب عنها. يفتح كل رابط الغرف والأسعار المتاحة لدى مزوّدي الحجز.', see: n => `فنادق ${n} ←`, map: 'أين تقيم في قرطبة', title: 'فنادق قرطبة', note: 'روابط تسويق بالعمولة: إذا حجزت من خلالها فقد تحصل زرياب على عمولة دون تكلفة إضافية عليك. يتم الحجز والدفع على موقع المزوّد.' },
};
const q = o => new URLSearchParams(o).toString().replace(/&/g, '&amp;');
const fields = lang => ({ aid: AID, campaign: `zerieb_hotels_${lang}`, currency: 'EUR' });

export function staySection(lang) {
  const t = T[lang], ar = lang === 'ar';
  const cards = PLACES.map(([address, en, enLine, arName, arLine]) =>
    `<a class="post" href="https://www.stay22.com/allez/roam?${q({ ...fields(lang), lang, address })}" target="_blank" rel="sponsored noopener"><h3>${ar ? arName : en}</h3><p>${ar ? arLine : enLine}</p><p class="stay-go">${t.see(ar ? arName : en)}</p></a>`).join('');
  const map = q({ ...fields(lang), ljs: lang, viewmode: 'listview', lat: '37.8789', lng: '-4.7794', zoom: '15', maincolor: '0B1F17', hidemainmarker: 'true' });
  return `<p class="stay-intro">${t.intro}</p><p class="stay-note">${t.note}</p>
<div class="posts stay">${cards}</div>
<h2 class="stay-h">${t.map}</h2><iframe class="stay-map" src="https://www.stay22.com/embed/gm?${map}" title="${t.title}" loading="lazy"></iframe>`;
}

export const STAY_CSS = `
.stay-intro{max-width:40rem;margin-bottom:.8rem}.stay-note{max-width:40rem;font-size:.85rem;opacity:.75;margin-bottom:2.5rem}
.posts.stay{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.stay .post{border-top:1px solid currentColor;padding-top:1.2rem}.stay-go{margin-top:1rem;color:inherit;font-weight:500}
.stay-h{margin:4rem 0 1.5rem}.stay-map{display:block;width:100%;height:640px;border:0}`;
