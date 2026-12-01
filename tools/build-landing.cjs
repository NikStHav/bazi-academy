// Builds the website landing pages from one template: docs/index.html (English), docs/de.html, docs/es.html,
// plus docs/sitemap.xml and docs/robots.txt. Run after changing texts or screenshots:
//   node tools/build-landing.cjs
// Screenshots: docs/img/<lang>-<name>.webp (made from store-screenshots/<lang>/ios-6.5in/).
const fs = require('fs');
const path = require('path');
const docs = path.join(__dirname, '..', 'docs');
const SITE = 'https://baziacademy.app/';
const FILE = { en: 'index.html', de: 'de.html', es: 'es.html' };
const LANG_NAME = { en: 'English', de: 'Deutsch', es: 'Español' };
const SHOTS = ['learn', 'lesson-three-harmony', 'chart', 'day-card'];

const T = {
  en: {
    title: 'BaZi Academy – learn the Four Pillars of Destiny step by step',
    desc: 'Learn BaZi (八字), Chinese astrology of the Four Pillars, step by step: 16 illustrated lessons, quizzes, a glossary, an accurate chart calculator and a daily day card. Free to try, private, no ads.',
    tagline: 'Learn BaZi – the Four Pillars of Destiny – step by step.',
    sub: 'A friendly course in Chinese astrology: from Yin and Yang to your own chart. Free to try, private and without ads.',
    tryBtn: 'Try it in your browser', soon: 'Coming soon to the App Store and Google Play',
    launch: '🚀 The apps for iPhone and Android launch in the coming weeks. Until then, try BaZi Academy free in your browser – your progress stays on your device.',
    shotAlt: { learn: 'The course: 16 lessons grouped by level', 'lesson-three-harmony': 'An interactive lesson picture', chart: 'Your calculated BaZi chart', 'day-card': 'The daily day card' },
    features: [
      ['📘', 'Learn step by step', '16 short lessons with interactive pictures – from Yin and Yang, the Five Elements and the twelve animals to Ten Gods, luck pillars and the growth stages. Every lesson ends with a quiz.'],
      ['📖', 'Never lost in jargon', 'Tap any dotted word for a plain explanation. A glossary explains every term, and a Simple view keeps the chart easy to read.'],
      ['🧮', 'An accurate chart', 'Calculated from the real solar calendar, with your birthplace, historical time zones and true solar time. Cross-checked against an established reference library.'],
      ['🌞', 'Every day', 'A day card with lucky hours, a coloured date finder for moves or contracts, and a day journal to test BaZi against your real life.'],
      ['🔒', 'Private, no ads', 'Works offline. Your birth data stays on your phone – no account, no tracking, no ads. Free to try; one purchase unlocks everything, no subscription.'],
      ['🌍', 'Three languages', 'English, German and Spanish – switch any time.'],
    ],
    shotsH: 'A look inside',
    faqH: 'Questions',
    faq: [
      ['What is BaZi?', 'BaZi (八字, “eight characters”) is a classical Chinese system that describes a person through the moment of their birth: year, month, day and hour each become a pair of characters – four pillars. BaZi Academy teaches it as a cultural system for learning and self-reflection, not as fixed fate.'],
      ['Do I need to know anything beforehand?', 'No. The course starts at zero, and every term can be tapped for an explanation.'],
      ['Why is my year pillar different from my Chinese zodiac sign?', 'BaZi starts the year at Li Chun (around 4 February), not at Chinese New Year. If you were born in January or early February, your BaZi year is the previous one.'],
      ['Which time zone should I enter?', 'Just choose your birthplace – the app sets the time zone of that date automatically, including daylight saving time.'],
      ['Where is my data stored?', 'Only on your device. Nothing is sent to a server. See the <a href="privacy.html">privacy policy</a>.'],
      ['What does it cost?', 'The download is free: lessons 1–7 with their quizzes, your own chart, the day card, the calendar and the journal cost nothing. A single in-app purchase unlocks everything else – no subscription, no ads. The browser version contains the free part.'],
    ],
    readH: 'Learn more about BaZi',
    read: [['learn/what-is-bazi.html', 'What is BaZi?', 'The Four Pillars of Destiny explained simply'], ['learn/year-2027-fire-goat.html', '2027 – the year of the Fire Goat 丁未', 'When it starts and what it means for your Day Master'], ['day-pillars/', 'The 60 day pillars', 'Meaning and character of every day pillar'], ['learn/', 'All articles', 'Five Elements, BaZi year vs zodiac sign and more']],
    supportH: 'Support', support: 'Questions, bug reports or ideas? Write to us – we read every message:',
    disclaimer: 'BaZi is a traditional cultural system. This app is for learning, entertainment and self-reflection and is no substitute for professional medical, legal, financial or psychological advice.',
    privacy: 'Privacy policy', privacyFile: 'privacy.html', imprint: 'Impressum / legal notice', by: 'Published by NSH Holding GmbH',
  },
  de: {
    title: 'BaZi Academy – die Vier Säulen des Schicksals Schritt für Schritt lernen',
    desc: 'BaZi (八字), die chinesische Astrologie der Vier Säulen, Schritt für Schritt lernen: 16 bebilderte Lektionen, Quiz, Glossar, ein genauer Horoskop-Rechner und eine tägliche Tageskarte. Kostenlos testen, privat, ohne Werbung.',
    tagline: 'BaZi lernen – die Vier Säulen des Schicksals – Schritt für Schritt.',
    sub: 'Ein freundlicher Kurs in chinesischer Astrologie: von Yin und Yang bis zu deinem eigenen Horoskop. Kostenlos testen, privat und ohne Werbung.',
    tryBtn: 'Im Browser ausprobieren', soon: 'Bald im App Store und bei Google Play',
    launch: '🚀 Die Apps für iPhone und Android erscheinen in den nächsten Wochen. Bis dahin kannst du BaZi Academy kostenlos im Browser ausprobieren – dein Fortschritt bleibt auf deinem Gerät.',
    shotAlt: { learn: 'Der Kurs: 16 Lektionen nach Stufen geordnet', 'lesson-three-harmony': 'Ein interaktives Lektionsbild', chart: 'Dein berechnetes BaZi-Horoskop', 'day-card': 'Die tägliche Tageskarte' },
    features: [
      ['📘', 'Schritt für Schritt lernen', '16 kurze Lektionen mit interaktiven Bildern – von Yin und Yang, den Fünf Elementen und den zwölf Tieren bis zu den Zehn Göttern, Glückssäulen und Wachstumsphasen. Jede Lektion endet mit einem Quiz.'],
      ['📖', 'Nie verloren im Fachjargon', 'Tippe auf ein gepunktet unterstrichenes Wort, und es wird in einfachen Worten erklärt. Ein Glossar erklärt jeden Begriff, und die Ansicht „Einfach“ hält das Horoskop übersichtlich.'],
      ['🧮', 'Ein genaues Horoskop', 'Berechnet aus dem echten Sonnenkalender, mit Geburtsort, historischen Zeitzonen und wahrer Sonnenzeit. Gegen eine bewährte Referenz-Bibliothek geprüft.'],
      ['🌞', 'Jeden Tag', 'Eine Tageskarte mit Glücksstunden, ein farbiger Terminfinder für Umzug oder Vertrag und ein Tagebuch, mit dem du BaZi an deinem echten Leben prüfst.'],
      ['🔒', 'Privat, ohne Werbung', 'Funktioniert offline. Deine Geburtsdaten bleiben auf deinem Handy – kein Konto, kein Tracking, keine Werbung. Kostenlos testen; ein einziger Kauf schaltet alles frei, kein Abo.'],
      ['🌍', 'Drei Sprachen', 'Deutsch, Englisch und Spanisch – jederzeit umschaltbar.'],
    ],
    shotsH: 'Ein Blick hinein',
    faqH: 'Fragen',
    faq: [
      ['Was ist BaZi?', 'BaZi (八字, „acht Zeichen“) ist ein klassisches chinesisches System, das einen Menschen über den Moment seiner Geburt beschreibt: Jahr, Monat, Tag und Stunde werden zu je einem Zeichenpaar – vier Säulen. BaZi Academy lehrt es als kulturelles System zum Lernen und zur Selbstreflexion, nicht als festes Schicksal.'],
      ['Muss ich vorher etwas wissen?', 'Nein. Der Kurs beginnt bei null, und jeder Begriff lässt sich antippen und erklären.'],
      ['Warum ist meine Jahressäule anders als mein chinesisches Tierzeichen?', 'BaZi beginnt das Jahr mit Li Chun (um den 4. Februar), nicht mit dem chinesischen Neujahr. Bist du im Januar oder Anfang Februar geboren, ist dein BaZi-Jahr das vorherige.'],
      ['Welche Zeitzone muss ich eingeben?', 'Wähle einfach deinen Geburtsort – die App setzt die Zeitzone für dieses Datum automatisch, einschließlich Sommerzeit.'],
      ['Wo werden meine Daten gespeichert?', 'Nur auf deinem Gerät. Nichts wird an einen Server gesendet. Siehe <a href="datenschutz.html">Datenschutzerklärung</a>.'],
      ['Was kostet die App?', 'Der Download ist kostenlos: Die Lektionen 1–7 mit ihren Quiz, dein eigenes Horoskop, die Tageskarte, der Kalender und das Tagebuch kosten nichts. Ein einziger In-App-Kauf schaltet alles Weitere frei – kein Abo, keine Werbung. Die Browser-Version enthält den kostenlosen Teil.'],
    ],
    readH: 'Mehr über BaZi',
    read: [['de/lernen/was-ist-bazi.html', 'Was ist BaZi?', 'Die Vier Säulen des Schicksals einfach erklärt'], ['de/lernen/jahr-2027-feuer-ziege.html', '2027 – das Jahr der Feuer-Ziege 丁未', 'Wann es beginnt und was es für deinen Tagesmeister bedeutet'], ['de/tagessaeulen/', 'Die 60 Tagessäulen', 'Bedeutung und Charakter jeder Tagessäule'], ['de/lernen/', 'Alle Artikel', 'Fünf Elemente, BaZi-Jahr und Tierzeichen und mehr']],
    supportH: 'Support', support: 'Fragen, Fehler oder Ideen? Schreib uns – wir lesen jede Nachricht:',
    disclaimer: 'BaZi ist ein traditionelles kulturelles System. Diese App dient dem Lernen, der Unterhaltung und der Selbstreflexion und ersetzt keine professionelle medizinische, rechtliche, finanzielle oder psychologische Beratung.',
    privacy: 'Datenschutzerklärung', privacyFile: 'datenschutz.html', imprint: 'Impressum', by: 'Herausgegeben von der NSH Holding GmbH',
  },
  es: {
    title: 'BaZi Academy – aprende paso a paso los Cuatro Pilares del Destino',
    desc: 'Aprende BaZi (八字), la astrología china de los Cuatro Pilares, paso a paso: 16 lecciones ilustradas, cuestionarios, glosario, una calculadora precisa de cartas y una tarjeta del día. Pruébala gratis, privada y sin anuncios.',
    tagline: 'Aprende BaZi – los Cuatro Pilares del Destino – paso a paso.',
    sub: 'Un curso amable de astrología china: del Yin y el Yang a tu propia carta. Pruébalo gratis, privado y sin anuncios.',
    tryBtn: 'Pruébala en el navegador', soon: 'Muy pronto en App Store y Google Play',
    launch: '🚀 Las apps para iPhone y Android llegan en las próximas semanas. Mientras tanto, prueba BaZi Academy gratis en tu navegador; tu progreso se queda en tu dispositivo.',
    shotAlt: { learn: 'El curso: 16 lecciones ordenadas por nivel', 'lesson-three-harmony': 'Una imagen interactiva de una lección', chart: 'Tu carta BaZi calculada', 'day-card': 'La tarjeta del día' },
    features: [
      ['📘', 'Aprende paso a paso', '16 lecciones breves con imágenes interactivas – del Yin y el Yang, los Cinco Elementos y los doce animales a los Diez Dioses, los pilares de la suerte y las fases de crecimiento. Cada lección termina con un cuestionario.'],
      ['📖', 'Sin perderte en tecnicismos', 'Toca cualquier palabra subrayada con puntos y verás una explicación sencilla. Un glosario explica cada término, y la vista «Sencilla» mantiene la carta clara.'],
      ['🧮', 'Una carta precisa', 'Calculada con el calendario solar real, tu lugar de nacimiento, las zonas horarias históricas y la hora solar verdadera. Contrastada con una biblioteca de referencia consolidada.'],
      ['🌞', 'Cada día', 'Una tarjeta del día con horas favorables, un buscador de fechas en colores para mudanzas o contratos y un diario para comprobar el BaZi en tu vida real.'],
      ['🔒', 'Privada, sin anuncios', 'Funciona sin conexión. Tus datos de nacimiento se quedan en tu móvil – sin cuenta, sin rastreo, sin anuncios. Pruébala gratis; una sola compra lo desbloquea todo, sin suscripción.'],
      ['🌍', 'Tres idiomas', 'Español, inglés y alemán – cámbialo cuando quieras.'],
    ],
    shotsH: 'Un vistazo por dentro',
    faqH: 'Preguntas',
    faq: [
      ['¿Qué es el BaZi?', 'El BaZi (八字, «ocho caracteres») es un sistema chino clásico que describe a una persona a partir del momento de su nacimiento: año, mes, día y hora se convierten cada uno en un par de caracteres – cuatro pilares. BaZi Academy lo enseña como sistema cultural para aprender y reflexionar, no como un destino fijo.'],
      ['¿Necesito saber algo antes?', 'No. El curso empieza desde cero, y cada término se puede tocar para ver su explicación.'],
      ['¿Por qué mi pilar del año no coincide con mi signo del zodiaco chino?', 'El BaZi empieza el año en Li Chun (hacia el 4 de febrero), no en el Año Nuevo chino. Si naciste en enero o a principios de febrero, tu año BaZi es el anterior.'],
      ['¿Qué zona horaria debo introducir?', 'Elige simplemente tu lugar de nacimiento: la app ajusta la zona horaria de esa fecha automáticamente, incluido el horario de verano.'],
      ['¿Dónde se guardan mis datos?', 'Solo en tu dispositivo. No se envía nada a ningún servidor. Consulta la <a href="privacidad.html">política de privacidad</a>.'],
      ['¿Cuánto cuesta?', 'La descarga es gratuita: las lecciones 1–7 con sus cuestionarios, tu propia carta, la tarjeta del día, el calendario y el diario no cuestan nada. Una única compra dentro de la app desbloquea todo lo demás – sin suscripción ni anuncios. La versión del navegador incluye la parte gratuita.'],
    ],
    readH: 'Más sobre el BaZi',
    read: [['es/aprender/que-es-bazi.html', '¿Qué es el BaZi?', 'Los Cuatro Pilares del Destino explicados de forma sencilla'], ['es/aprender/ano-2027-cabra-de-fuego.html', '2027 – el año de la Cabra de Fuego 丁未', 'Cuándo empieza y qué significa para tu Maestro del Día'], ['es/pilares-del-dia/', 'Los 60 pilares del día', 'Significado y carácter de cada pilar del día'], ['es/aprender/', 'Todos los artículos', 'Cinco Elementos, año BaZi y signo del zodiaco y más']],
    supportH: 'Soporte', support: '¿Preguntas, errores o ideas? Escríbenos – leemos todos los mensajes:',
    disclaimer: 'El BaZi es un sistema cultural tradicional. Esta app sirve para aprender, entretenerse y reflexionar, y no sustituye el asesoramiento profesional médico, jurídico, financiero ni psicológico.',
    privacy: 'Privacidad', privacyFile: 'privacidad.html', imprint: 'Impressum / aviso legal', by: 'Publicado por NSH Holding GmbH',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function page(lang) {
  const x = T[lang];
  const alt = Object.keys(FILE).map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${l === 'en' ? '' : FILE[l]}">`).join('\n');
  const ld = { '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'BaZi Academy', operatingSystem: 'iOS, Android, Web',
    applicationCategory: 'EducationalApplication', inLanguage: ['en', 'de', 'es'], description: x.desc, url: SITE + (lang === 'en' ? '' : FILE[lang]),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@type': 'Organization', name: 'NSH Holding GmbH' } };
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) };
  return `<!doctype html>
<!-- Generated by tools/build-landing.cjs – edit the texts there, not here. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(x.title)}</title>
<meta name="description" content="${esc(x.desc)}">
<link rel="canonical" href="${SITE}${lang === 'en' ? '' : FILE[lang]}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(x.title)}">
<meta property="og:description" content="${esc(x.desc)}">
<meta property="og:url" content="${SITE}${lang === 'en' ? '' : FILE[lang]}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta property="og:locale" content="${{ en: 'en_GB', de: 'de_DE', es: 'es_ES' }[lang]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7a2e2e">
<link rel="icon" href="img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="stylesheet" href="site.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head>
<body>
<header class="top"><a class="brand" href="${FILE[lang] === 'index.html' ? './' : FILE[lang]}"><img src="img/icon-192.png" alt="" width="32" height="32"> BaZi Academy</a>
  <nav class="langs" aria-label="Language">${Object.keys(FILE).map((l) => (l === lang ? `<b>${LANG_NAME[l]}</b>` : `<a href="${l === 'en' ? './' : FILE[l]}" hreflang="${l}" lang="${l}">${LANG_NAME[l]}</a>`)).join(' · ')}</nav></header>
<main>
<section class="hero">
  <div class="hero-zh">八字</div>
  <h1>${esc(x.tagline)}</h1>
  <p class="sub">${esc(x.sub)}</p>
  <p class="launch" id="launch">${esc(x.launch)}</p>
  <div class="cta">
    <a class="btn primary" href="app/index.html?lang=${lang}">${esc(x.tryBtn)} ›</a>
    <span id="stores" class="stores"></span>
  </div>
</section>
<section class="shots" aria-label="${esc(x.shotsH)}">
  <h2>${esc(x.shotsH)}</h2>
  <div class="shot-row">${SHOTS.map((s) => `<figure><img src="img/${lang}-${s}.webp" alt="${esc(x.shotAlt[s])}" width="414" height="896" loading="lazy"><figcaption>${esc(x.shotAlt[s])}</figcaption></figure>`).join('')}</div>
</section>
<section class="features">${x.features.map(([i, h, p]) => `<div class="feat"><div class="fi">${i}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</section>
<section class="faq"><h2>${esc(x.faqH)}</h2>${x.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</section>
<section class="readmore"><h2>${esc(x.readH)}</h2><div class="art-list">${x.read.map(([href, h, p]) => `<a class="art-card" href="${href}"><b>${esc(h)}</b><span>${esc(p)}</span></a>`).join('')}</div></section>
<section class="support"><h2>${esc(x.supportH)}</h2><p>${esc(x.support)} <a href="mailto:support@baziacademy.app">support@baziacademy.app</a></p>
  <p class="small">${esc(x.disclaimer)}</p></section>
</main>
<footer>${esc(x.by)} · <a href="${{ en: 'press.html', de: 'de/presse.html', es: 'es/prensa.html' }[lang]}">${{ en: 'Press', de: 'Presse', es: 'Prensa' }[lang]}</a> · <a href="impressum.html">${esc(x.imprint)}</a> · <a href="${x.privacyFile}">${esc(x.privacy)}</a></footer>
<script type="module">
  // Store buttons appear as soon as the links are filled in (www/js/store-links.js → app/js/store-links.js).
  import('./app/js/store-links.js').then(({ STORE_LINKS: L }) => {
    const b = [['ios', ' App Store'], ['android', '▶ Google Play']].filter(([k]) => L[k]);
    if (b.length) document.getElementById('launch')?.remove();
    if (b.length) document.getElementById('stores').innerHTML = b.map(([k, n]) => '<a class="btn" href="' + L[k] + '" rel="noopener">' + n + '</a>').join('');
  }).catch(() => {});
</script>
</body>
</html>
`;
}

for (const lang of Object.keys(FILE)) fs.writeFileSync(path.join(docs, FILE[lang]), page(lang));
const today = new Date().toISOString().slice(0, 10);
const urls = ['', 'de.html', 'es.html', 'app/', 'impressum.html', 'privacy.html', 'datenschutz.html', 'privacidad.html'];
// sitemap.xml (with all content pages) is written by build-seo.cjs, which runs right after this script.
require('child_process').execFileSync('node', [path.join(__dirname, 'build-seo.cjs')], { stdio: 'inherit' });
fs.writeFileSync(path.join(docs, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log('Landing pages written: docs/index.html, docs/de.html, docs/es.html, robots.txt');
