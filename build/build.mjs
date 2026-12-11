// Static build: node build/build.mjs -> dist/
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { T, NAP } from './content.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Footer profile icons: Phosphor (MIT) brand glyphs, inlined so they take the footer colour.
const icon = n => fs.readFileSync(path.join(ROOT,'build/icons',n+'.svg'),'utf8').replace('<svg ','<svg aria-hidden="true" focusable="false" width="22" height="22" ');
const bbbMark = '<span class="soc__txt" aria-hidden="true">BBB</span>';
const socials = L => [
  ['facebook', NAP.facebook, 'Facebook', icon('facebook-logo')],
  ['instagram', NAP.instagram, 'Instagram', icon('instagram-logo')],
  ['google', NAP.gbp, L==='es' ? 'Google (reseñas)' : 'Google reviews', icon('google-logo')],
  ['bbb', NAP.bbb, L==='es' ? 'Better Business Bureau (BBB)' : 'Better Business Bureau (BBB)', bbbMark],
  ['chamber', NAP.chamber, L==='es' ? 'Cámara de Comercio de Carson City' : 'Carson City Chamber of Commerce', icon('handshake')],
].map(([k,href,label,svg]) => `<li><a class="soc soc--${k}" href="${href}" rel="noopener" target="_blank" aria-label="${label}" title="${label}">${svg}</a></li>`).join('');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://www.lnpartyrentals.com'; // canonical host; the bare domain redirects here
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const floorplan = fs.readFileSync(path.join(ROOT,'assets/map/ln-floorplan-approx.svg'),'utf8');

const ICONS = {
  tables:'<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="26" rx="20" ry="7"/><path d="M32 33v20M24 53h16"/><path d="M8 30v20M8 40h7l2 10M56 30v20M56 40h-7l-2 10"/></svg>',
  glass:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 8h14l-1 14a6 6 0 0 1-12 0z"/><path d="M25 28v18M19 46h12"/><ellipse cx="44" cy="44" rx="14" ry="5"/><ellipse cx="44" cy="44" rx="8" ry="2.6"/></svg>',
  decor:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 12q26 14 52 0"/><path d="M14 16l3 8 3-6M28 19l4 9 4-9M44 18l3 6 3-8"/><path d="M32 38l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>',
  tent:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8L6 30h52z"/><path d="M10 30v24M54 30v24M32 8v46"/><path d="M6 30q6 6 13 0q6 6 13 0q6 6 13 0q6 6 13 0"/></svg>',
};
const STEPICON = [
 '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="10" width="32" height="30" rx="3"/><path d="M8 18h32M16 6v8M32 6v8M18 28l5 5 8-9"/></svg>',
 '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 42V20a14 14 0 0 1 28 0v22z"/><path d="M24 30v12M17 42h14"/><path d="M24 11l1.5 3 3 .5-2.2 2 .6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.2-2 3-.5z"/></svg>',
 '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 40l6-22 10 10z"/><path d="M26 14c2-4 6-5 9-3M32 22c4-1 7 1 8 4M24 8l1 3M38 16l3-1M36 32l3 2"/></svg>',
];


const PLAN_ES = [
  ['<text x="112" y="440" class="lbl" text-anchor="middle">Head table</text>','<text x="46" y="508" class="lbl" text-anchor="start">Mesa principal</text>'],
  ['<text x="112" y="462" class="sub" text-anchor="middle">+ backdrop</text>','<text x="46" y="530" class="sub" text-anchor="start">+ fondo con luces</text>'],
  ['<text x="925" y="292" class="sub" text-anchor="middle">fully licensed</text>','<text x="925" y="292" class="sub" text-anchor="middle">licencia completa</text>'],
  ['<text x="905" y="548" class="lbl" text-anchor="middle">Main entrance</text>','<text x="990" y="548" class="lbl" text-anchor="end">Entrada principal</text>'],
  ['<text x="905" y="570" class="sub" text-anchor="middle">glass doors, step-free</text>','<text x="990" y="570" class="sub" text-anchor="end">puertas de vidrio, sin escalones</text>'],
  ['aria-label="Guest seating"','aria-label="Mesas de invitados"'],
  ['aria-label="Head table and backdrop"','aria-label="Mesa principal y fondo"'],
  ['aria-label="Full bar"','aria-label="Bar completo"'],
  ['aria-label="Three doors on the west wall"','aria-label="Tres puertas en la pared oeste"'],
  ['aria-label="DJ and speakers"','aria-label="Área de DJ y bocinas"'],
  ['aria-label="Roll-up load-in door"','aria-label="Puerta enrollable de carga"'],
  ['L&amp;N event hall, approximate floor plan','Salón de eventos L&amp;N, plano aproximado'],
  ['Illustrative top-down sketch, not to scale. A long open hall: the bar and three doors on the west wall, the head table and lighted backdrop on the east wall, a wood dance floor in the center, round guest tables around it, and on the south wall facing the parking lot the DJ area, a roll-up load-in door and the glass main entrance.','Croquis ilustrativo visto desde arriba, no está a escala. Un salón largo y abierto: el bar y tres puertas en la pared oeste, la mesa principal y el fondo con luces en la pared este, una pista de baile de madera al centro, mesas redondas alrededor, y en la pared sur, frente al estacionamiento, el área de DJ, una puerta enrollable de carga y la entrada principal de vidrio.'],
  ['Illustrative layout, not to scale. Table count shows one possible setup.','Plano ilustrativo, no está a escala. Las mesas muestran un acomodo posible.'],
  ['>3 doors<','>3 puertas<'],
  ['>restrooms / back<','>baños / servicio<'],
  ['wood, center of the room','de madera, al centro'],
  ['glass doors, step-free','puertas de vidrio, sin escalones'],
  ['roll-up door · load-in','puerta enrollable · carga'],
  ['PARKING LOT · DORI WAY','ESTACIONAMIENTO · DORI WAY'],
  ['DJ / band area','Área de DJ / banda'],
  ['<text x="105" y="484" class="sub" text-anchor="middle">fully licensed</text>','<text x="105" y="484" class="sub" text-anchor="middle">con licencia</text><text x="105" y="504" class="sub" text-anchor="middle">completa</text>'],
  ['fully licensed','con licencia completa'],
  ['Main entrance','Entrada principal'],
  ['Head table','Mesa principal'],
  ['Dance floor','Pista de baile'],
  ['+ backdrop','+ fondo'],
  ['>exit<','>salida<'],
];
const planFor = L => { let s = floorplan; if (L === 'es') for (const [en, es] of PLAN_ES) s = s.split(en).join(es); return s; };

function page(L) {
  // phones get the 600px copy of each photo (assets/img/<name>-600.webp)
  const rs = (n, sizes, w = 1200, tiny = false) => `src="${a(`assets/img/${n}.webp`)}" srcset="${tiny ? a(`assets/img/${n}-400.webp`) + ' 400w, ' : ''}${a(`assets/img/${n}-600.webp`)} 600w, ${a(`assets/img/${n}.webp`)} ${w}w" sizes="${sizes}"`;
  const t = T[L]; const base = L==='en' ? '' : '../'; const a = p => base + p;
  const self = L==='en' ? '/' : '/es/'; const url = SITE + self;
  const faqLd = { '@type':'FAQPage','@id':url+'#faq','mainEntity': t.faq.map(([q,ans])=>({'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':ans}})) };
  const ld = { '@context':'https://schema.org', '@graph':[
    { '@type':['EventVenue','LocalBusiness'], '@id':SITE+'/#business', name:NAP.name,
      alternateName:['L&N Party Rentals & Banquet Hall','L&N Banquet Hall – Salón de Fiestas'],
      description: T.en.desc, url:SITE+'/', telephone:NAP.phoneE164, email:NAP.email,
      image:[SITE+'/assets/img/og-ceremony-sage-green.jpg',SITE+'/assets/img/gbp-02.webp'], logo:SITE+'/assets/brand/ln-icon.svg',
      address:{'@type':'PostalAddress',streetAddress:NAP.street,addressLocality:NAP.city,addressRegion:NAP.region,postalCode:NAP.zip,addressCountry:'US'},
      geo:{'@type':'GeoCoordinates',latitude:NAP.lat,longitude:NAP.lng},
      maximumAttendeeCapacity:300, areaServed:[{'@type':'City',name:'Carson City, NV'},{'@type':'AdministrativeArea',name:'Carson Valley, NV'}],
      amenityFeature:[['Fully licensed bar',true],['Dance floor',true],['Wheelchair-accessible entrance',true],['Parking lot',true],['Outside food and caterers allowed',true]].map(([n,v])=>({'@type':'LocationFeatureSpecification',name:n,value:v})),
      knowsLanguage:['en','es'],
      makesOffer:['Event hall rental','Table and chair rentals','Glassware and plate rentals','Décor rentals','Tent rentals'].map(n=>({'@type':'Offer',itemOffered:{'@type':'Service',name:n}})),
      founder:[{'@type':'Person',name:'Norma Reddick'},{'@type':'Person',name:'Les Reddick'}],
      hasMap:NAP.gbp, sameAs:[NAP.gbp,NAP.facebook,NAP.instagram,NAP.bbb,NAP.chamber] },
    { '@type':'WebSite','@id':SITE+'/#website', url:SITE+'/', name:NAP.name, inLanguage:['en','es'], publisher:{'@id':SITE+'/#business'} },
    { '@type':'WebPage','@id':url+'#webpage', url, name:t.title, description:t.desc, inLanguage:L, isPartOf:{'@id':SITE+'/#website'}, about:{'@id':SITE+'/#business'} },
    faqLd ]};

  const zoneData = JSON.stringify(Object.fromEntries(Object.entries(t.zones).map(([k,v])=>[k,{...v,src:a(`assets/img/${v.img}-600.webp`)}])));
  const z0 = t.zones.dance;
  const gal = L === 'es'
    ? [['head-table-burgundy-gold','Mesa principal en vino y dorado con letrero Mr & Mrs y un LOVE iluminado'],['ceremony-sage-green','Ceremonia en verde salvia con sillas chiavari, candelabro y fondo de luces'],['quince-pink-gold-tables','Mesas de quinceañera en rosa y dorado con un trono y fondo de luces'],['baby-shower-pink-tables','Mesas rosas de baby shower alrededor de la pista de baile blanca'],['sweet16-head-table','Mesa principal de 16 años en rosa y dorado detrás de la pista de baile'],['lavender-floral-arch','Arco floral lavanda frente a sillas y un fondo para ceremonia']]
    : [['head-table-burgundy-gold','Burgundy and gold head table with a Mr & Mrs sign and a lighted LOVE marquee'],['ceremony-sage-green','Sage green ceremony setup with chiavari chairs, a chandelier and a string-light backdrop'],['quince-pink-gold-tables','Pink and gold quinceañera tables with a throne and lighted backdrop'],['baby-shower-pink-tables','Pink baby shower tables around the white dance floor'],['sweet16-head-table','Pink and gold sweet 16 head table behind the dance floor'],['lavender-floral-arch','Lavender floral arch framing chairs and a ceremony backdrop']];
  const zoneKeys = ['dance','seating','head','bar','dj','doors','loadin','entry'];
  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="alternate" hreflang="en" href="${SITE}/"><link rel="alternate" hreflang="es" href="${SITE}/es/"><link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:site_name" content="${esc(NAP.name)}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${SITE}/assets/img/og-ceremony-sage-green.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${L==='en'?'en_US':'es_US'}"><meta property="og:locale:alternate" content="${L==='en'?'es_US':'en_US'}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#24122B">
<link rel="icon" href="${a('assets/brand/favicon.svg')}" type="image/svg+xml"><link rel="apple-touch-icon" href="${a('assets/brand/apple-touch-icon-180.png')}">
<link rel="preload" href="${a('assets/fonts/playfair-display-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a('assets/fonts/playfair-display-latin-wght-italic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a('assets/fonts/jost-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a('styles.css')}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="nav" id="top">
  <div class="nav__in">
    <a class="nav__logo" href="${self}" aria-label="${esc(NAP.name)}"><img src="${a('assets/brand/ln-logo-primary-dark.svg')}" alt="${L === 'es' ? 'L&amp;N Party Rentals, renta para fiestas y salón de eventos' : 'L&amp;N Party Rentals and Event Hall'}" width="214" height="56"></a>
    <nav aria-label="${L === 'es' ? 'Principal' : 'Main'}"><ul class="nav__links">${t.nav.map(([h,l])=>`<li><a href="${h}">${l}</a></li>`).join('')}</ul></nav>
    <div class="nav__end">
      <a class="nav__lang" href="${t.otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
      <a class="btn btn--gold btn--sm" href="#book">${t.navCta}</a>
    </div>
  </div>
</header>
<main id="main">
<section class="hero" aria-labelledby="h1">
  <div class="hero__lights" aria-hidden="true"><svg preserveAspectRatio="xMidYMin slice" focusable="false" xmlns='http://www.w3.org/2000/svg' width='1440' height='260' viewBox='0 0 1440 260'><g fill='none' stroke='#DDBE7E' stroke-opacity='.35' stroke-width='1.2'><path d='M-20 30 Q360 170 740 40'/><path d='M700 50 Q1080 190 1460 30'/></g><g fill='#F3D9A2'><circle cx='60' cy='62' r='3'/><circle cx='160' cy='92' r='3'/><circle cx='260' cy='111' r='3'/><circle cx='360' cy='118' r='3'/><circle cx='460' cy='112' r='3'/><circle cx='560' cy='94' r='3'/><circle cx='660' cy='64' r='3'/><circle cx='800' cy='77' r='3'/><circle cx='900' cy='107' r='3'/><circle cx='1000' cy='124' r='3'/><circle cx='1100' cy='127' r='3'/><circle cx='1200' cy='116' r='3'/><circle cx='1300' cy='91' r='3'/><circle cx='1400' cy='54' r='3'/></g></svg></div>
  <div class="hero__in">
    <div class="hero__copy">
      <h1 id="h1" class="hero__h"><span class="kicker kicker--light hero__kw">${t.heroKicker}</span> <span class="line">${t.heroH1a}</span> <em class="line">${t.heroH1b}</em> <span class="line">${t.heroH1c}</span></h1>
      <p class="hero__sub">${t.heroSub}</p>
      <div class="hero__ctas"><a class="btn btn--marigold" href="#book">${t.ctaPrimary}</a><a class="btn btn--ghost" href="tel:${NAP.phoneE164}">${t.ctaCall}</a></div>
    </div>
    <div class="hero__arches">
      <figure class="arch arch--a"><img ${rs('ceremony-sage-green','(max-width: 900px) 55vw, 520px',1200,true)} alt="${esc(t.heroAlt[0])}" width="1200" height="1200"></figure>
      <figure class="arch arch--b"><img ${rs('xv-red-white-backdrop','(max-width: 900px) 34vw, 280px',1200,true)} fetchpriority="low" alt="${esc(t.heroAlt[1])}" width="1200" height="1600"></figure>
      <figure class="arch arch--c"><img ${rs('ceremony-lavender','(max-width: 900px) 34vw, 280px',1200,true)} fetchpriority="low" alt="${esc(t.heroAlt[2])}" width="1200" height="1600"></figure>
      <span class="spark spark--1" aria-hidden="true"></span><span class="spark spark--2" aria-hidden="true"></span>
    </div>
  </div>
  <ul class="cred" aria-label="${L === 'es' ? 'Lo destacado' : 'Highlights'}">${t.cred.map(([n,l])=>`<li><strong>${n}</strong><span>${l}</span></li>`).join('')}</ul>
  <div class="ribbon" aria-label="${L==='en'?'Events we host':'Eventos que recibimos'}"><div class="ribbon__track">${[...t.events,...t.events].map((e,i)=>`<span${i>=t.events.length?' aria-hidden="true"':''}>${e}</span>`).join('')}</div></div>
</section>

<section class="two band band--mist" id="hall" aria-labelledby="two-h">
  <div class="wrap">
    <header class="sec-head"><p class="kicker">${t.twoKicker}</p><h2 id="two-h">${t.twoH}</h2></header>
    <div class="two__grid">
      <article class="offer">
        <div class="offer__img"><img ${rs('quince-pink-gold-tables','(max-width: 900px) 80vw, 560px')} alt="${esc(t.hallImgAlt)}" width="1200" height="1600" loading="lazy"></div>
        <div class="offer__body"><h3>${t.hallCardH}</h3><p>${t.hallCardP}</p><ul class="ticks">${t.hallCardList.map(x=>`<li>${x}</li>`).join('')}</ul><a class="link-arrow" href="#book">${t.hallCardCta}</a></div>
      </article>
      <article class="offer">
        <div class="offer__img"><img ${rs('lavender-floral-arch','(max-width: 900px) 80vw, 560px')} alt="${esc(t.rentImgAlt)}" width="1200" height="1600" loading="lazy"></div>
        <div class="offer__body"><h3>${t.rentCardH}</h3><p>${t.rentCardP}</p><ul class="ticks">${t.rentCardList.map(x=>`<li>${x}</li>`).join('')}</ul><a class="link-arrow" href="#rentals">${t.rentCardCta}</a></div>
      </article>
    </div>
  </div>
</section>

<section class="plan band band--night" id="map" aria-labelledby="map-h">
  <div class="wrap">
    <header class="sec-head sec-head--light"><p class="kicker kicker--light">${t.mapKicker}</p><h2 id="map-h">${t.mapH}</h2><p>${t.mapP}</p></header>
    <div class="plan__grid">
      <div class="plan__map"><div class="plan__scroll" id="planScroll">${planFor(L).replace('<svg ','<svg id="floorplan" ').replace('role="img"','role="group"')}</div><p class="plan__hint" aria-hidden="true">${t.mapSwipe}</p></div>
      <div class="plan__chips" role="group" aria-label="${t.mapKicker}">${zoneKeys.map(k=>`<button type="button" class="chip${k==='dance'?' is-active':''}" data-zone="${k}" aria-pressed="${k==='dance'}">${t.zones[k].t}</button>`).join('')}</div>
      <aside class="plan__panel" aria-live="polite">
        <div class="plan__photo"><img id="zoneImg" src="${a('assets/img/'+z0.img+'-600.webp')}" alt="${esc(z0.alt)}" width="1200" height="1600" loading="lazy"></div>
        <h3 id="zoneT">${z0.t}</h3><p id="zoneP">${z0.p}</p>
        <p class="plan__note">${t.mapNote}</p>
      </aside>
    </div>
  </div>
  <script id="zoneData" type="application/json">${zoneData}</script>
</section>

<section class="rent band band--ivory" id="rentals" aria-labelledby="rent-h">
  <div class="wrap">
    <header class="sec-head sec-head--split"><div><p class="kicker">${t.rentKicker}</p><h2 id="rent-h">${t.rentH}</h2></div><p>${t.rentP}</p></header>
    <ul class="rent__grid">${t.rentItems.map(([ic,h,p])=>`<li class="rcard"><span class="rcard__ic">${ICONS[ic]}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
    <p class="rent__foot">${t.rentFoot} <a href="tel:${NAP.phoneE164}">${NAP.phoneDisplay}</a></p>
  </div>
</section>

<section class="steps band band--mist" aria-labelledby="steps-h">
  <div class="wrap">
    <header class="sec-head"><p class="kicker">${t.stepsKicker}</p><h2 id="steps-h">${t.stepsH}</h2></header>
    <ol class="steps__list">${t.steps.map(([h,p],i)=>`<li class="step"><span class="step__ic">${STEPICON[i]}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="gal band band--night" aria-labelledby="gal-h">
  <div class="wrap">
    <header class="sec-head sec-head--light"><p class="kicker kicker--light">${t.galKicker}</p><h2 id="gal-h">${t.galH}</h2></header>
    <div class="gal__grid">${gal.map(([n,alt],i)=>`<figure class="gal__item gal__item--${i+1}"><img ${rs(n,'(max-width: 760px) 50vw, 390px')} alt="${esc(alt)}" loading="lazy" width="1200" height="1600"></figure>`).join('')}</div>
    <p class="gal__credit">${t.galCredit}</p>
  </div>
</section>

<section class="rev band band--mist" aria-labelledby="rev-h">
  <div class="wrap">
    <header class="sec-head"><p class="kicker">${t.revKicker}</p><h2 id="rev-h"><span class="stars" aria-hidden="true">★★★★★</span> ${t.revH}</h2>${t.revNote?`<p>${t.revNote}</p>`:''}</header>
    <div class="rev__grid" id="revGrid" role="region" aria-label="${t.revKicker}">${t.reviews.map(([q,n,c])=>`<figure class="quote"><blockquote lang="en"><p>“${esc(q)}”</p></blockquote><figcaption><strong>${esc(n)}</strong><span>${esc(c)}</span></figcaption></figure>`).join('')}</div>
    <p class="rev__hint" aria-hidden="true">${t.revSwipe}</p>
    <p class="rev__more"><a class="link-arrow" href="${NAP.gbp}" rel="noopener" target="_blank">${t.revLink}</a></p>
  </div>
</section>

<section class="fam band band--ivory" aria-labelledby="fam-h">
  <div class="wrap fam__grid">
    <figure class="fam__photo"><img ${rs('gbp-02','(max-width: 900px) 132vw, 740px',1054)} alt="${esc(t.zones.loadin.alt)}" width="1054" height="836" loading="lazy"><figcaption>${t.famAddr}</figcaption></figure>
    <div class="fam__copy"><p class="kicker">${t.famKicker}</p><h2 id="fam-h">${t.famH}</h2><p>${t.famP1}</p>
      <blockquote class="fam__quote" lang="en"><p>“${t.famQuote}”</p><footer>${t.famQuoteBy}</footer></blockquote></div>
  </div>
</section>

<section class="faq band band--mist" id="faq" aria-labelledby="faq-h">
  <div class="wrap faq__grid">
    <header class="sec-head"><p class="kicker">${t.faqKicker}</p><h2 id="faq-h">${t.faqH}</h2></header>
    <div class="faq__list">${t.faq.map(([q,ans])=>`<details class="qa"><summary>${q}</summary><p>${ans}</p></details>`).join('')}</div>
  </div>
</section>

<section class="book band band--night" id="book" aria-labelledby="book-h">
  <div class="hero__lights hero__lights--dim" aria-hidden="true"></div>
  <div class="wrap book__grid">
    <div class="book__intro">
      <p class="kicker kicker--light">${t.formKicker}</p><h2 id="book-h">${t.formH}</h2><p>${t.formP}</p>
      <dl class="contact">
        <div><dt>${L==='en'?'Call or text':'Llama o escribe'}</dt><dd><a href="tel:${NAP.phoneE164}">${NAP.phoneDisplay}</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${NAP.email}">${NAP.email}</a></dd></div>
        <div><dt>${L==='en'?'Address':'Dirección'}</dt><dd><a href="${NAP.maps}" rel="noopener" target="_blank">${NAP.street}, ${NAP.city}, ${NAP.region} ${NAP.zip}</a></dd></div>
        <div><dt>${t.hoursLabel}</dt><dd>${t.hours}</dd></div>
      </dl>
    </div>
    <form class="form" id="inquiry" novalidate data-phone="${NAP.phoneE164}" data-email="${NAP.email}" data-intro="${esc(t.f.smsIntro)}" data-lbl='${esc(JSON.stringify(t.f.lbl))}' data-err="${esc(t.f.err)}">
      <div class="form__row"><label for="f-name">${t.f.name}</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="form__row form__row--half"><label for="f-phone">${t.f.phone}</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel"></div>
      <div class="form__row form__row--half"><label for="f-date">${t.f.date}</label><input id="f-date" name="date" type="date"></div>
      <div class="form__row form__row--half"><label for="f-guests">${t.f.guests}</label><input id="f-guests" name="guests" type="number" min="1" max="300" inputmode="numeric"></div>
      <div class="form__row form__row--half"><label for="f-type">${t.f.type}</label><select id="f-type" name="type"><option value="">${t.f.choose}</option>${t.f.typeOpts.map(o=>`<option>${o}</option>`).join('')}</select></div>
      <fieldset class="form__row form__need"><legend>${t.f.need}</legend><label class="check"><input type="checkbox" name="need" value="${esc(t.f.needHall)}" checked> ${t.f.needHall}</label><label class="check"><input type="checkbox" name="need" value="${esc(t.f.needRent)}"> ${t.f.needRent}</label></fieldset>
      <div class="form__row"><label for="f-msg">${t.f.msg}</label><textarea id="f-msg" name="msg" rows="3"></textarea></div>
      <p class="form__err" id="formErr" role="alert" hidden></p>
      <div class="form__actions"><button class="btn btn--marigold" type="submit" data-via="sms">${t.f.sendSms}</button><button class="btn btn--ghost" type="submit" data-via="mail">${t.f.sendMail}</button></div>
      <p class="form__privacy">${t.f.privacy}</p>
    </form>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap foot__grid">
    <div class="foot__brand"><img src="${a('assets/brand/ln-logo-primary-dark.svg')}" alt="${L === 'es' ? 'L&amp;N Party Rentals, renta para fiestas y salón de eventos' : 'L&amp;N Party Rentals and Event Hall'}" width="240" height="63" loading="lazy"><p>Banquet Hall · Salón de Fiestas</p></div>
    <address class="foot__nap"><strong>${esc(NAP.name)}</strong><br>${NAP.street}<br>${NAP.city}, ${NAP.region} ${NAP.zip}<br><a href="tel:${NAP.phoneE164}">${NAP.phoneDisplay}</a></address>
    <div class="foot__links"><p>${t.footSocial}</p><ul class="socs">${socials(L)}</ul><a href="${NAP.maps}" rel="noopener" target="_blank">${t.footMaps}</a><a href="${t.otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a></div>
  </div>
  <div class="foot__legal wrap"><p>© <span id="yr">2026</span> ${esc(NAP.name)}. ${t.rights}</p><p class="foot__credit">${t.powered} <a href="https://digitalhorizon.dev/" rel="noopener" target="_blank">Digital Horizon</a></p></div>
</footer>
<nav class="mbar" aria-label="${L==='en'?'Quick actions':'Acciones rápidas'}"><a href="tel:${NAP.phoneE164}">${t.bar[0]}</a><a href="sms:${NAP.phoneE164}">${t.bar[1]}</a><a href="#book" class="mbar__main">${t.bar[2]}</a></nav>
<div class="egg" id="egg" aria-hidden="true"><div class="egg__flags"></div><p class="egg__msg">${t.egg}</p></div>
<script src="${a('assets/js/gsap.min.js')}" defer></script>
<script src="${a('assets/js/ScrollTrigger.min.js')}" defer></script>
<script src="${a('app.js')}" defer></script>
</body>
</html>`;
}

fs.rmSync(DIST,{recursive:true,force:true}); fs.mkdirSync(path.join(DIST,'es'),{recursive:true});
fs.cpSync(path.join(ROOT,'assets'), path.join(DIST,'assets'), {recursive:true});
fs.copyFileSync(path.join(ROOT,'src/styles.css'), path.join(DIST,'styles.css'));
fs.copyFileSync(path.join(ROOT,'src/app.js'), path.join(DIST,'app.js'));
fs.writeFileSync(path.join(DIST,'index.html'), page('en'));
fs.writeFileSync(path.join(DIST,'es/index.html'), page('es'));
fs.writeFileSync(path.join(DIST,'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// sitemap.xml: both language versions, each pointing at the other
const PAGES = [['en','/'],['es','/es/']];
const alts = PAGES.map(([l,p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
fs.writeFileSync(path.join(DIST,'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(([,p]) => `  <url><loc>${SITE}${p}</loc>${alts}</url>`).join('\n')}
</urlset>
`);

// llms.txt: plain-language summary for AI assistants, written from the same copy as the pages
const E = T.en;
fs.writeFileSync(path.join(DIST,'llms.txt'), `# ${NAP.name}

> ${E.desc}

${NAP.name} is a family-run event hall (banquet hall, salón de fiestas) and party rental company at ${NAP.street}, ${NAP.city}, ${NAP.region} ${NAP.zip}, off Hwy 50 at Lompa Lane. ${E.famP1} The website is in English and Spanish.

## Key facts

- Address: ${NAP.street}, ${NAP.city}, ${NAP.region} ${NAP.zip}
- Phone (call or text): ${NAP.phoneDisplay}
- Email: ${NAP.email}
- Tours: by appointment
- Capacity: up to 300 guests
- Hall: ${E.hallCardList.slice(1).join(', ').toLowerCase()}, large parking lot
- Food: family cooks and outside caterers are welcome
- Events hosted: ${E.events.join(', ')}
- Rentals, for the hall or your own location: ${E.rentItems.map(r => r[1].toLowerCase()).join(', ')}
- Pricing: by quote, based on the date, guest count and rentals
- Languages: English and Spanish

## Pages

- [Home (English)](${SITE}/): the hall, an interactive floor plan, rentals, photos, reviews, FAQ and the date inquiry form
- [Inicio (Español)](${SITE}/es/): the same page in Spanish

## How booking works

${E.steps.map(([h,p], i) => `${i+1}. ${h}. ${p}`).join('\n')}

## Frequently asked questions

${E.faq.map(([q,ans]) => `- ${q} ${ans}`).join('\n')}

## Elsewhere

- [Facebook](${NAP.facebook})
- [Instagram](${NAP.instagram})
- [Directions on Google Maps](${NAP.maps})
`);
// 404 page (Vercel serves dist/404.html for unknown paths)
fs.writeFileSync(path.join(DIST,'404.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found | ${esc(NAP.name)}</title>
<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<main class="band band--night nf">
  <div class="wrap">
    <h1>That page isn't here.</h1>
    <p>Visit the <a href="/">L&amp;N event hall and party rentals home page</a>, or call <a href="tel:${NAP.phoneE164}">${NAP.phoneDisplay}</a>.</p>
    <p lang="es">Esta página no existe. Visita la <a href="/es/">página en español</a>.</p>
  </div>
</main>
</body>
</html>`);
// vercel.json lives at the repo root
console.log('built', fs.readdirSync(DIST));
