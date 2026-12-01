// Builds the website's content pages for search engines, in English, German and Spanish:
//   • 60 day-pillar pages + an overview (from the app's day-pillar profiles)
//   • explanatory articles + an overview
//   • a press page
//   • sitemap.xml (all pages, including the landing pages)
// Run after changing app content or texts:  node tools/build-seo.cjs   (build-landing.cjs runs it too)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
const docs = path.join(root, 'docs');
const SITE = 'https://baziacademy.app/';
const LANGS = ['en', 'de', 'es'];
const DATA = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(execFileSync('node', [path.join(__dirname, 'dump-content.mjs')], { env: { ...process.env, BAZI_LANG: l }, encoding: 'utf8', maxBuffer: 1e8 }))]));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const plain = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const slugOf = (p) => plain(p.py).toLowerCase().replace(/\s+/g, '-');
const titleCase = (s) => plain(s).split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

// ---------- paths ----------
const DIR = { en: { dp: 'day-pillars', learn: 'learn', press: 'press.html', home: 'index.html' },
  de: { dp: 'de/tagessaeulen', learn: 'de/lernen', press: 'de/presse.html', home: 'de.html' },
  es: { dp: 'es/pilares-del-dia', learn: 'es/aprender', press: 'es/prensa.html', home: 'es.html' } };
const ARTICLES = [
  { key: 'what', slug: { en: 'what-is-bazi', de: 'was-ist-bazi', es: 'que-es-bazi' } },
  { key: 'zodiac', slug: { en: 'bazi-year-vs-zodiac-sign', de: 'bazi-jahr-und-tierzeichen', es: 'ano-bazi-y-signo-del-zodiaco' } },
  { key: 'elements', slug: { en: 'five-elements', de: 'fuenf-elemente', es: 'cinco-elementos' } },
  { key: 'y2027', slug: { en: 'year-2027-fire-goat', de: 'jahr-2027-feuer-ziege', es: 'ano-2027-cabra-de-fuego' } },
];
const pagePath = {
  dp: (l, p) => `${DIR[l].dp}/${slugOf(p)}.html`, dpIndex: (l) => `${DIR[l].dp}/index.html`,
  art: (l, a) => `${DIR[l].learn}/${a.slug[l]}.html`, learnIndex: (l) => `${DIR[l].learn}/index.html`,
  press: (l) => DIR[l].press, home: (l) => DIR[l].home,
};
const url = (p) => SITE + p.replace(/(^|\/)index\.html$/, '$1');
const rel = (from, to) => { const up = from.split('/').length - 1; return '../'.repeat(up) + to; };

// ---------- UI texts ----------
const UI = {
  en: { lang: 'English', dayPillar: 'Day Pillar', dayPillars: 'The 60 day pillars', learn: 'Learn BaZi', press: 'Press', home: 'BaZi Academy',
    char: 'Character', dm: 'The Day Master', sits: 'What it sits on', spouse: 'In the spouse palace (the day branch) sits the {god}.', hidden: 'Hidden stems of the {animal}',
    nayin: 'Na Yin', stage: 'Growth stage', special: 'Special day', yang: 'Yang', yin: 'Yin',
    intro: 'The day pillar {zh} ({py}) combines {pol} {el} – {img} – on top with the {animal} ({bel}) below. In BaZi the day pillar describes you yourself: the stem is your Day Master, the branch is your seat and spouse palace.',
    ctaH: 'Is {zh} your day pillar?', ctaP: 'Your day pillar depends on your exact date and time of birth – the calendar day alone is not enough near midnight. Calculate your chart in seconds and learn BaZi step by step.',
    ctaBtn: 'Calculate my chart', prev: 'Previous', next: 'Next', all: 'All 60 day pillars',
    dpIndexT: 'The 60 day pillars of BaZi – meaning and character', dpIndexD: 'All 60 day pillars (日柱) of the Chinese Four Pillars of Destiny with image, character, Na Yin and growth stage.',
    dpIndexIntro: 'In BaZi, the day pillar (日柱) is the heart of a chart: its stem is your Day Master, its branch your spouse palace. Heavenly Stems and Earthly Branches combine into 60 pairs. Choose a pillar:',
    dpTitle: '{zh} {plain} Day Pillar – {img}', learnT: 'Learn BaZi – articles', learnD: 'Clear articles about BaZi, the Chinese Four Pillars of Destiny: basics, the Five Elements, your BaZi year and the year 2027.',
    learnIntro: 'Short, clear articles about BaZi. For the full course with interactive lessons and quizzes, use the app.', more: 'Read more', disclaimer: 'BaZi is a traditional cultural system. These texts are for learning and self-reflection, not predictions.',
    by: 'Published by NSH Holding GmbH', imprint: 'Impressum / legal notice', privacy: 'Privacy policy', privacyFile: 'privacy.html', appIntro: 'Try BaZi Academy in your browser',
    elementOf: '{el} element' },
  de: { lang: 'Deutsch', dayPillar: 'Tagessäule', dayPillars: 'Die 60 Tagessäulen', learn: 'BaZi lernen', press: 'Presse', home: 'BaZi Academy',
    char: 'Charakter', dm: 'Der Tagesmeister', sits: 'Worauf er sitzt', spouse: 'Im Partnerpalast (dem Tageszweig) sitzt der {god}.', hidden: 'Verborgene Stämme des Tiers {animal}',
    nayin: 'Na Yin', stage: 'Wachstumsphase', special: 'Besonderer Tag', yang: 'Yang', yin: 'Yin',
    intro: 'Die Tagessäule {zh} ({py}) verbindet oben {pol}-{el} – {img} – mit dem Tier {animal} ({bel}) darunter. Im BaZi beschreibt die Tagessäule dich selbst: Der Stamm ist dein Tagesmeister, der Zweig dein Sitz und Partnerpalast.',
    ctaH: 'Ist {zh} deine Tagessäule?', ctaP: 'Deine Tagessäule hängt von genauem Datum und Uhrzeit deiner Geburt ab – nahe Mitternacht reicht der Kalendertag allein nicht. Berechne dein Horoskop in Sekunden und lerne BaZi Schritt für Schritt.',
    ctaBtn: 'Mein Horoskop berechnen', prev: 'Zurück', next: 'Weiter', all: 'Alle 60 Tagessäulen',
    dpIndexT: 'Die 60 Tagessäulen im BaZi – Bedeutung und Charakter', dpIndexD: 'Alle 60 Tagessäulen (日柱) der chinesischen Vier Säulen des Schicksals mit Bild, Charakter, Na Yin und Wachstumsphase.',
    dpIndexIntro: 'Im BaZi ist die Tagessäule (日柱) das Herz des Horoskops: Ihr Stamm ist dein Tagesmeister, ihr Zweig dein Partnerpalast. Himmelsstämme und Erdzweige ergeben 60 Paare. Wähle eine Säule:',
    dpTitle: 'Tagessäule {zh} {plain} – {img}', learnT: 'BaZi lernen – Artikel', learnD: 'Verständliche Artikel über BaZi, die chinesischen Vier Säulen des Schicksals: Grundlagen, die Fünf Elemente, dein BaZi-Jahr und das Jahr 2027.',
    learnIntro: 'Kurze, verständliche Artikel über BaZi. Den ganzen Kurs mit interaktiven Lektionen und Quiz gibt es in der App.', more: 'Weiterlesen', disclaimer: 'BaZi ist ein traditionelles kulturelles System. Diese Texte dienen dem Lernen und der Selbstreflexion, nicht der Vorhersage.',
    by: 'Herausgegeben von der NSH Holding GmbH', imprint: 'Impressum', privacy: 'Datenschutzerklärung', privacyFile: 'datenschutz.html', appIntro: 'BaZi Academy im Browser ausprobieren',
    elementOf: 'Element {el}' },
  es: { lang: 'Español', dayPillar: 'Pilar del día', dayPillars: 'Los 60 pilares del día', learn: 'Aprender BaZi', press: 'Prensa', home: 'BaZi Academy',
    char: 'Carácter', dm: 'El Maestro del Día', sits: 'Sobre qué se sienta', spouse: 'En el palacio de la pareja (la rama del día) se sienta el {god}.', hidden: 'Tallos ocultos del {animal}',
    nayin: 'Na Yin', stage: 'Fase de crecimiento', special: 'Día especial', yang: 'Yang', yin: 'Yin',
    intro: 'El pilar del día {zh} ({py}) une arriba {el} {pol} – {img} – con el {animal} ({bel}) debajo. En el BaZi, el pilar del día te describe a ti: el tallo es tu Maestro del Día; la rama, tu asiento y palacio de la pareja.',
    ctaH: '¿Es {zh} tu pilar del día?', ctaP: 'Tu pilar del día depende de la fecha y la hora exactas de tu nacimiento; cerca de la medianoche no basta con el día del calendario. Calcula tu carta en segundos y aprende BaZi paso a paso.',
    ctaBtn: 'Calcular mi carta', prev: 'Anterior', next: 'Siguiente', all: 'Los 60 pilares del día',
    dpIndexT: 'Los 60 pilares del día en el BaZi – significado y carácter', dpIndexD: 'Los 60 pilares del día (日柱) de los Cuatro Pilares del Destino chinos con imagen, carácter, Na Yin y fase de crecimiento.',
    dpIndexIntro: 'En el BaZi, el pilar del día (日柱) es el corazón de la carta: su tallo es tu Maestro del Día; su rama, tu palacio de la pareja. Los Tallos Celestiales y las Ramas Terrestres forman 60 parejas. Elige un pilar:',
    dpTitle: 'Pilar del día {zh} {plain} – {img}', learnT: 'Aprender BaZi – artículos', learnD: 'Artículos claros sobre el BaZi, los Cuatro Pilares del Destino chinos: fundamentos, los Cinco Elementos, tu año BaZi y el año 2027.',
    learnIntro: 'Artículos breves y claros sobre el BaZi. El curso completo con lecciones interactivas y cuestionarios está en la app.', more: 'Leer más', disclaimer: 'El BaZi es un sistema cultural tradicional. Estos textos sirven para aprender y reflexionar, no para predecir.',
    by: 'Publicado por NSH Holding GmbH', imprint: 'Impressum / aviso legal', privacy: 'Privacidad', privacyFile: 'privacidad.html', appIntro: 'Prueba BaZi Academy en el navegador',
    elementOf: 'elemento {el}' },
};
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? `{${k}}`));

// ---------- page frame ----------
function frame({ lang, file, title, desc, body, alt, ld = [], type = 'article' }) {
  const u = UI[lang];
  const hre = alt.map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${url(p)}">`).join('\n');
  const langNav = alt.map(([l, p]) => (l === lang ? `<b>${UI[l].lang}</b>` : `<a href="${rel(file, p)}" hreflang="${l}" lang="${l}">${UI[l].lang}</a>`)).join(' · ');
  return `<!doctype html>
<!-- Generated by tools/build-seo.cjs – edit the texts there, not here. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(file)}">
${hre}
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(file)}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7a2e2e">
<link rel="icon" href="${rel(file, 'img/favicon-32.png')}" sizes="32x32">
<link rel="apple-touch-icon" href="${rel(file, 'img/apple-touch-icon.png')}">
<link rel="stylesheet" href="${rel(file, 'site.css')}">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body>
<header class="top"><a class="brand" href="${rel(file, pagePath.home(lang) === 'index.html' ? './' : pagePath.home(lang))}"><img src="${rel(file, 'img/icon-192.png')}" alt="" width="32" height="32"> BaZi Academy</a>
  <nav class="langs" aria-label="Language">${langNav}</nav></header>
<nav class="subnav"><a href="${rel(file, pagePath.learnIndex(lang).replace('index.html', ''))}">${u.learn}</a> · <a href="${rel(file, pagePath.dpIndex(lang).replace('index.html', ''))}">${u.dayPillars}</a> · <a href="${rel(file, pagePath.press(lang))}">${u.press}</a></nav>
<main class="art">
${body}
</main>
<footer>${esc(u.by)} · <a href="${rel(file, 'impressum.html')}">${esc(u.imprint)}</a> · <a href="${rel(file, u.privacyFile)}">${esc(u.privacy)}</a></footer>
</body>
</html>
`;
}
const crumbs = (lang, file, items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })) });
const appLink = (lang, file) => `${rel(file, 'app/index.html')}?lang=${lang}#/welcome/form`;
const cta = (lang, file, h, p) => `<aside class="cta-box"><h2>${esc(h)}</h2><p>${esc(p)}</p><a class="btn primary" href="${appLink(lang, file)}">${esc(UI[lang].ctaBtn)} ›</a></aside>`;

const written = [];
const write = (p, html) => { const f = path.join(docs, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); written.push(p); };

// ---------- day pillars ----------
for (const lang of LANGS) {
  const u = UI[lang], P = DATA[lang].pillars;
  for (const p of P) {
    const file = pagePath.dp(lang, p);
    const plainPy = titleCase(p.py);
    const title = `${fill(u.dpTitle, { zh: p.zh, plain: plainPy, img: p.image })} | BaZi Academy`;
    const desc = `${p.zh} (${plainPy}): ${p.character}`.slice(0, 158);
    const pol = p.stemYang ? u.yang : u.yin;
    const prev = P[(p.index + 59) % 60], next = P[(p.index + 1) % 60];
    const body = `<p class="crumbs"><a href="${rel(file, pagePath.dpIndex(lang).replace('index.html', ''))}">${esc(u.dayPillars)}</a> › ${p.zh}</p>
<h1><span class="zh-big">${p.zh}</span> ${esc(p.py)} – ${esc(u.dayPillar)}</h1>
<p class="lead">“${esc(p.image)}”</p>
<p>${esc(fill(u.intro, { zh: p.zh, py: p.py, pol, el: p.stemEl, img: lang === 'de' ? p.stemImage : p.stemImage[0].toLowerCase() + p.stemImage.slice(1), animal: p.animal, bel: p.branchEl }))}</p>
<h2>${esc(u.char)}</h2><p>${esc(p.character)}</p>
<h2>${esc(u.dm)} ${p.zh[0]}</h2><p>${esc(p.stemDesc)}</p>
<h2>${esc(u.sits)}</h2><p>${esc(p.seat)} ${esc(fill(u.spouse, { god: p.seatGod }))}</p>
<h3>${esc(fill(u.hidden, { animal: p.animal }))} ${p.zh[1]}</h3><ul>${p.branchHidden.map((h) => `<li><b>${h.zh}</b> ${esc(h.py)} – ${esc(h.el)}</li>`).join('')}</ul>
<div class="facts"><div><span>${esc(u.nayin)}</span><b>${p.nayin.zh}</b> ${esc(p.nayin.name)}</div><div><span>${esc(u.stage)}</span><b>${p.stage.zh}</b> ${esc(p.stage.name)}<br><small>${esc(p.stage.desc)}</small></div></div>
${p.special.map((s) => `<p class="tip"><b>${s.zh} ${esc(s.name)}</b> – ${esc(s.desc)}</p>`).join('')}
${cta(lang, file, fill(u.ctaH, { zh: p.zh }), u.ctaP)}
<nav class="pnav"><a href="${slugOf(prev)}.html">‹ ${prev.zh} ${esc(prev.py)}</a><a href="./">${esc(u.all)}</a><a href="${slugOf(next)}.html">${next.zh} ${esc(next.py)} ›</a></nav>
<p class="small">${esc(u.disclaimer)}</p>`;
    write(file, frame({ lang, file, title, desc, body, alt: LANGS.map((l) => [l, pagePath.dp(l, p)]),
      ld: [crumbs(lang, file, [[u.dayPillars, pagePath.dpIndex(lang)], [`${p.zh} ${plainPy}`, file]]),
        { '@context': 'https://schema.org', '@type': 'Article', headline: title.replace(' | BaZi Academy', ''), inLanguage: lang, description: desc, publisher: { '@type': 'Organization', name: 'NSH Holding GmbH' } }] }));
  }
  const file = pagePath.dpIndex(lang);
  const body = `<h1>${esc(u.dayPillars)} <span class="zh-big">日柱</span></h1><p class="lead">${esc(u.dpIndexIntro)}</p>
<div class="dp-grid">${P.map((p) => `<a class="dp-card" href="${slugOf(p)}.html"><span class="dp-zh">${p.zh}</span><b>${esc(p.py)}</b><small>${esc(p.image)}</small></a>`).join('')}</div>
${cta(lang, file, fill(u.ctaH, { zh: '?' }).replace(' ?', '?'), u.ctaP)}`;
  write(file, frame({ lang, file, title: `${u.dpIndexT} | BaZi Academy`, desc: u.dpIndexD, body, alt: LANGS.map((l) => [l, pagePath.dpIndex(l)]), type: 'website',
    ld: [crumbs(lang, file, [[u.dayPillars, file]])] }));
}

// ---------- articles ----------
const A = require('./seo-articles.cjs')(DATA);
for (const lang of LANGS) {
  const u = UI[lang];
  for (const a of ARTICLES) {
    const file = pagePath.art(lang, a), t = A[a.key][lang];
    const body = `<p class="crumbs"><a href="./">${esc(u.learn)}</a> › ${esc(t.short || t.title)}</p>
<h1>${esc(t.title)}</h1><p class="lead">${esc(t.lead)}</p>
${t.html}
${cta(lang, file, t.ctaH || u.appIntro, t.ctaP || u.ctaP)}
<h2>${esc(u.more)}</h2><ul class="more">${ARTICLES.filter((x) => x !== a).map((x) => `<li><a href="${x.slug[lang]}.html">${esc(A[x.key][lang].title)}</a></li>`).join('')}<li><a href="${rel(file, pagePath.dpIndex(lang).replace('index.html', ''))}">${esc(u.dayPillars)}</a></li></ul>
<p class="small">${esc(u.disclaimer)}</p>`;
    write(file, frame({ lang, file, title: `${t.title} | BaZi Academy`, desc: t.desc, body, alt: LANGS.map((l) => [l, pagePath.art(l, a)]),
      ld: [crumbs(lang, file, [[u.learn, pagePath.learnIndex(lang)], [t.title, file]]),
        { '@context': 'https://schema.org', '@type': 'Article', headline: t.title, description: t.desc, inLanguage: lang, publisher: { '@type': 'Organization', name: 'NSH Holding GmbH' } }] }));
  }
  const file = pagePath.learnIndex(lang);
  const body = `<h1>${esc(u.learn)}</h1><p class="lead">${esc(u.learnIntro)}</p>
<div class="art-list">${ARTICLES.map((a) => `<a class="art-card" href="${a.slug[lang]}.html"><b>${esc(A[a.key][lang].title)}</b><span>${esc(A[a.key][lang].desc)}</span></a>`).join('')}
<a class="art-card" href="${rel(file, pagePath.dpIndex(lang).replace('index.html', ''))}"><b>${esc(u.dayPillars)} 日柱</b><span>${esc(u.dpIndexD)}</span></a></div>
${cta(lang, file, u.appIntro, u.ctaP)}`;
  write(file, frame({ lang, file, title: `${u.learnT} | BaZi Academy`, desc: u.learnD, body, alt: LANGS.map((l) => [l, pagePath.learnIndex(l)]), type: 'website',
    ld: [crumbs(lang, file, [[u.learn, file]])] }));
}

// ---------- press ----------
const PRESS = require('./seo-press.cjs');
for (const lang of LANGS) {
  const file = pagePath.press(lang), t = PRESS[lang];
  write(file, frame({ lang, file, title: `${t.title} | BaZi Academy`, desc: t.desc, body: t.html(rel.bind(null, file)), alt: LANGS.map((l) => [l, pagePath.press(l)]), type: 'website' }));
}

// ---------- sitemap ----------
const today = new Date().toISOString().slice(0, 10);
const urls = ['index.html', 'de.html', 'es.html', 'app/index.html', 'impressum.html', 'privacy.html', 'datenschutz.html', 'privacidad.html', ...written];
fs.writeFileSync(path.join(docs, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${url(u)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`SEO pages written: ${written.length} (day pillars, articles, press) + sitemap.xml with ${urls.length} URLs`);
