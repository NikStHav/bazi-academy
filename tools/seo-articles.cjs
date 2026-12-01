// Article texts for the website (EN/DE/ES) – used by tools/build-seo.cjs.
// Each article: { title, short, lead, desc (meta description), html }.
module.exports = (DATA) => {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const lichun = new Date(DATA.en.lichun2027);
  const fmt = (lang, tz) => lichun.toLocaleString({ en: 'en-GB', de: 'de-DE', es: 'es-ES' }[lang], { timeZone: tz, day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const table2027 = (lang, head) => `<div class="tbl-wrap"><table class="tbl"><tr><th>${head[0]}</th><th>${head[1]}</th><th>${head[2]}</th></tr>${DATA[lang].y2027.map((r) => `<tr><td><b>${r.dm}</b> ${esc(r.py)}<br><small>${r.yang ? 'Yang' : 'Yin'} ${esc(r.el)}</small></td><td>${esc(r.god)}</td><td>${esc(r.godDesc.split(/(?<=\.)\s/)[0])}</td></tr>`).join('')}</table></div>`;
  const ny = (lang) => DATA[lang].pillars[43].nayin; // 丁未
  const elList = (lang, cols) => `<table class="tbl"><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr>${DATA[lang].elements.map((e) => `<tr><td><b>${e.zh}</b> ${esc(e.name)}</td><td>${esc(e.season)}</td><td>${esc(e.direction)}</td><td>${esc(e.traits)}</td></tr>`).join('')}</table>`;

  return {
    what: {
      en: { title: 'What is BaZi? The Four Pillars of Destiny explained simply', short: 'What is BaZi?',
        lead: 'BaZi (八字, “eight characters”) is a classical Chinese system that describes a person through the moment of their birth.',
        desc: 'What is BaZi (八字)? The Chinese Four Pillars of Destiny explained in plain words: pillars, stems and branches, the Day Master and the Five Elements.',
        html: `<h2>Four pillars, eight characters</h2>
<p>Your year, month, day and hour of birth are each written as a pair of Chinese characters: a <b>Heavenly Stem</b> (天干) on top and an <b>Earthly Branch</b> (地支) below. Each pair is a <b>pillar</b>. Four pillars × two characters = eight characters – that is what “BaZi” means. In English it is often called the <i>Four Pillars of Destiny</i>.</p>
<h2>Stems, branches and the Five Elements</h2>
<p>There are 10 Heavenly Stems and 12 Earthly Branches – the branches are the twelve animals of the Chinese zodiac. Every character belongs to one of the <b>Five Elements</b> (Wood, Fire, Earth, Metal, Water) and is either Yin or Yang. Reading a chart means looking at how these energies support, control and balance each other.</p>
<h2>The Day Master: you</h2>
<p>The most important character is the stem of the day pillar, the <b>Day Master</b> (日主). It stands for you. Everything else in the chart is read in relation to it: what supports you, what you produce, what challenges you. These relationships are called the <b>Ten Gods</b> – not gods in a religious sense, just names for roles.</p>
<h2>What each pillar stands for</h2>
<ul><li><b>Year</b> – family background and early childhood</li><li><b>Month</b> – parents, career environment, youth</li><li><b>Day</b> – yourself and your partner</li><li><b>Hour</b> – children, ideas, later life</li></ul>
<h2>How to use BaZi sensibly</h2>
<p>BaZi describes tendencies, not fixed fate. Used well, it is a language for self-reflection: Which element is strong in me, which one is missing, what helps me find balance? It is no substitute for medical, legal or financial advice.</p>
<h2>How to start</h2>
<p>You need your date, time and place of birth. BaZi uses the <b>solar calendar</b> – the year begins at Li Chun around 4 February, not at Chinese New Year – so it is best to let an accurate calculator do the work and then learn step by step what your chart means.</p>` },
      de: { title: 'Was ist BaZi? Die Vier Säulen des Schicksals einfach erklärt', short: 'Was ist BaZi?',
        lead: 'BaZi (八字, „acht Zeichen“) ist ein klassisches chinesisches System, das einen Menschen über den Moment seiner Geburt beschreibt.',
        desc: 'Was ist BaZi (八字)? Die chinesischen Vier Säulen des Schicksals in einfachen Worten: Säulen, Stämme und Zweige, der Tagesmeister und die Fünf Elemente.',
        html: `<h2>Vier Säulen, acht Zeichen</h2>
<p>Jahr, Monat, Tag und Stunde deiner Geburt werden je als Paar chinesischer Zeichen geschrieben: oben ein <b>Himmelsstamm</b> (天干), unten ein <b>Erdzweig</b> (地支). Jedes Paar ist eine <b>Säule</b>. Vier Säulen × zwei Zeichen = acht Zeichen – genau das bedeutet „BaZi“. Auf Deutsch spricht man oft von den <i>Vier Säulen des Schicksals</i>.</p>
<h2>Stämme, Zweige und die Fünf Elemente</h2>
<p>Es gibt 10 Himmelsstämme und 12 Erdzweige – die Zweige sind die zwölf Tiere des chinesischen Tierkreises. Jedes Zeichen gehört zu einem der <b>Fünf Elemente</b> (Holz, Feuer, Erde, Metall, Wasser) und ist Yin oder Yang. Ein Horoskop lesen heißt zu sehen, wie sich diese Energien gegenseitig stützen, kontrollieren und ausgleichen.</p>
<h2>Der Tagesmeister: du</h2>
<p>Das wichtigste Zeichen ist der Stamm der Tagessäule, der <b>Tagesmeister</b> (日主). Er steht für dich. Alles andere im Horoskop wird im Verhältnis zu ihm gelesen: was dich stützt, was du hervorbringst, was dich fordert. Diese Beziehungen heißen <b>Zehn Götter</b> – keine Götter im religiösen Sinn, sondern Namen für Rollen.</p>
<h2>Wofür jede Säule steht</h2>
<ul><li><b>Jahr</b> – Herkunft und frühe Kindheit</li><li><b>Monat</b> – Eltern, berufliches Umfeld, Jugend</li><li><b>Tag</b> – du selbst und dein Partner</li><li><b>Stunde</b> – Kinder, Ideen, späteres Leben</li></ul>
<h2>BaZi sinnvoll nutzen</h2>
<p>BaZi beschreibt Tendenzen, kein festes Schicksal. Gut genutzt ist es eine Sprache für Selbstreflexion: Welches Element ist in mir stark, welches fehlt, was hilft mir, ins Gleichgewicht zu kommen? Es ersetzt keine medizinische, rechtliche oder finanzielle Beratung.</p>
<h2>So fängst du an</h2>
<p>Du brauchst Datum, Uhrzeit und Ort deiner Geburt. BaZi nutzt den <b>Sonnenkalender</b> – das Jahr beginnt mit Li Chun um den 4. Februar, nicht mit dem chinesischen Neujahr. Am besten lässt du einen genauen Rechner die Arbeit machen und lernst dann Schritt für Schritt, was dein Horoskop bedeutet.</p>` },
      es: { title: '¿Qué es el BaZi? Los Cuatro Pilares del Destino explicados de forma sencilla', short: '¿Qué es el BaZi?',
        lead: 'El BaZi (八字, «ocho caracteres») es un sistema chino clásico que describe a una persona a partir del momento de su nacimiento.',
        desc: '¿Qué es el BaZi (八字)? Los Cuatro Pilares del Destino chinos en palabras sencillas: pilares, tallos y ramas, el Maestro del Día y los Cinco Elementos.',
        html: `<h2>Cuatro pilares, ocho caracteres</h2>
<p>El año, el mes, el día y la hora de tu nacimiento se escriben cada uno con un par de caracteres chinos: arriba un <b>Tallo Celestial</b> (天干) y abajo una <b>Rama Terrestre</b> (地支). Cada par es un <b>pilar</b>. Cuatro pilares × dos caracteres = ocho caracteres: eso significa «BaZi». En español se habla de los <i>Cuatro Pilares del Destino</i>.</p>
<h2>Tallos, ramas y los Cinco Elementos</h2>
<p>Hay 10 Tallos Celestiales y 12 Ramas Terrestres; las ramas son los doce animales del zodiaco chino. Cada carácter pertenece a uno de los <b>Cinco Elementos</b> (Madera, Fuego, Tierra, Metal, Agua) y es Yin o Yang. Leer una carta significa ver cómo estas energías se apoyan, se controlan y se equilibran.</p>
<h2>El Maestro del Día: tú</h2>
<p>El carácter más importante es el tallo del pilar del día, el <b>Maestro del Día</b> (日主). Te representa a ti. Todo lo demás se lee en relación con él: lo que te apoya, lo que produces, lo que te desafía. Estas relaciones se llaman <b>Diez Dioses</b>: no son dioses en sentido religioso, solo nombres para papeles.</p>
<h2>Qué representa cada pilar</h2>
<ul><li><b>Año</b> – origen familiar e infancia</li><li><b>Mes</b> – padres, entorno profesional, juventud</li><li><b>Día</b> – tú y tu pareja</li><li><b>Hora</b> – hijos, ideas, madurez</li></ul>
<h2>Usar el BaZi con sentido</h2>
<p>El BaZi describe tendencias, no un destino fijo. Bien usado, es un lenguaje para la reflexión: ¿qué elemento es fuerte en mí, cuál falta, qué me ayuda a encontrar el equilibrio? No sustituye el asesoramiento médico, jurídico ni financiero.</p>
<h2>Cómo empezar</h2>
<p>Necesitas la fecha, la hora y el lugar de tu nacimiento. El BaZi usa el <b>calendario solar</b>: el año empieza en Li Chun, hacia el 4 de febrero, no en el Año Nuevo chino. Lo mejor es dejar el cálculo a una calculadora precisa y aprender después, paso a paso, qué significa tu carta.</p>` },
    },
    zodiac: {
      en: { title: 'Why your BaZi year can differ from your Chinese zodiac sign', short: 'BaZi year and zodiac sign',
        lead: 'Many people are surprised: their year pillar in BaZi shows a different animal than the zodiac sign they know. The reason is the calendar.',
        desc: 'Born in January or early February? Your BaZi year animal may differ from your Chinese zodiac sign. Why BaZi starts the year at Li Chun, not at Chinese New Year.',
        html: `<h2>Two calendars, two new years</h2>
<p>The popular Chinese zodiac usually changes at <b>Chinese New Year</b>, which follows the moon and falls between 21 January and 20 February. BaZi uses the <b>solar calendar</b> instead: the year begins at <b>Li Chun</b> (立春, “Start of Spring”), when the sun reaches 315° ecliptic longitude – every year around <b>4 February</b>.</p>
<h2>Who is affected?</h2>
<p>Only people born between 1 January and early February. Two examples:</p>
<ul><li>Born on <b>20 January 2024</b>: Chinese New Year 2024 was on 10 February, and Li Chun on 4 February – both had not happened yet. Zodiac sign and BaZi year agree: 癸卯, the <b>Rabbit</b> of 2023.</li>
<li>Born on <b>7 February 2024</b>: Li Chun had already passed, Chinese New Year had not. The zodiac calendar still says Rabbit, but in BaZi you belong to 甲辰, the <b>Dragon</b> year.</li></ul>
<h2>The months follow the sun, too</h2>
<p>BaZi months do not start on the 1st, and not at the new moon either, but at the twelve <b>Jie solar terms</b> – around the 4th to 8th of every Western month. A child born on 3 March may still be in the Tiger month, one born on 7 March already in the Rabbit month.</p>
<h2>And the hour</h2>
<p>The hour pillar uses the <b>double hours</b> (时辰) of two hours each, starting with the Rat hour at 23:00. Accurate calculators also correct for daylight saving time and the birthplace's longitude (true solar time).</p>
<p class="tip">In short: for a BaZi chart, enter your exact date, time and place of birth and let the calculator work out the year – don't take the animal from a zodiac table.</p>` },
      de: { title: 'Warum dein BaZi-Jahr von deinem chinesischen Tierzeichen abweichen kann', short: 'BaZi-Jahr und Tierzeichen',
        lead: 'Viele sind überrascht: Ihre Jahressäule im BaZi zeigt ein anderes Tier als das Tierzeichen, das sie kennen. Der Grund ist der Kalender.',
        desc: 'Im Januar oder Anfang Februar geboren? Dein BaZi-Jahrestier kann von deinem chinesischen Tierzeichen abweichen. Warum BaZi das Jahr mit Li Chun beginnt, nicht mit Neujahr.',
        html: `<h2>Zwei Kalender, zwei Neujahre</h2>
<p>Das bekannte chinesische Tierzeichen wechselt meist zum <b>chinesischen Neujahr</b>, das sich nach dem Mond richtet und zwischen dem 21. Januar und dem 20. Februar liegt. BaZi nutzt dagegen den <b>Sonnenkalender</b>: Das Jahr beginnt mit <b>Li Chun</b> (立春, „Frühlingsanfang“), wenn die Sonne 315° ekliptikaler Länge erreicht – jedes Jahr um den <b>4. Februar</b>.</p>
<h2>Wen betrifft das?</h2>
<p>Nur Menschen, die zwischen dem 1. Januar und Anfang Februar geboren sind. Zwei Beispiele:</p>
<ul><li>Geboren am <b>20. Januar 2024</b>: Das chinesische Neujahr 2024 war am 10. Februar, Li Chun am 4. Februar – beides war noch nicht erreicht. Tierzeichen und BaZi-Jahr stimmen überein: 癸卯, der <b>Hase</b> von 2023.</li>
<li>Geboren am <b>7. Februar 2024</b>: Li Chun war schon vorbei, das Neujahr noch nicht. Der Tierkreis-Kalender sagt noch Hase, im BaZi gehörst du aber zu 甲辰, dem <b>Drachen</b>-Jahr.</li></ul>
<h2>Auch die Monate folgen der Sonne</h2>
<p>BaZi-Monate beginnen nicht am 1. und auch nicht bei Neumond, sondern an den zwölf <b>Jie-Solartermen</b> – etwa am 4. bis 8. jedes westlichen Monats. Ein Kind, das am 3. März geboren ist, kann noch im Tiger-Monat liegen, eines vom 7. März schon im Hasen-Monat.</p>
<h2>Und die Stunde</h2>
<p>Die Stundensäule nutzt die <b>Doppelstunden</b> (时辰) von je zwei Stunden, beginnend mit der Ratten-Stunde um 23 Uhr. Genaue Rechner berücksichtigen außerdem Sommerzeit und den Längengrad des Geburtsorts (wahre Sonnenzeit).</p>
<p class="tip">Kurz gesagt: Gib für ein BaZi-Horoskop Datum, Uhrzeit und Ort deiner Geburt genau ein und lass den Rechner das Jahr bestimmen – nimm das Tier nicht aus einer Tierkreis-Tabelle.</p>` },
      es: { title: 'Por qué tu año BaZi puede no coincidir con tu signo del zodiaco chino', short: 'Año BaZi y signo del zodiaco',
        lead: 'A muchos les sorprende: su pilar del año en el BaZi muestra otro animal que el signo del zodiaco que conocen. La razón es el calendario.',
        desc: '¿Naciste en enero o a principios de febrero? Tu animal del año BaZi puede ser distinto de tu signo chino. Por qué el BaZi empieza el año en Li Chun y no en el Año Nuevo.',
        html: `<h2>Dos calendarios, dos años nuevos</h2>
<p>El zodiaco chino popular suele cambiar en el <b>Año Nuevo chino</b>, que sigue a la luna y cae entre el 21 de enero y el 20 de febrero. El BaZi usa en cambio el <b>calendario solar</b>: el año empieza en <b>Li Chun</b> (立春, «Inicio de la primavera»), cuando el sol alcanza los 315° de longitud eclíptica, cada año hacia el <b>4 de febrero</b>.</p>
<h2>¿A quién afecta?</h2>
<p>Solo a quienes nacieron entre el 1 de enero y principios de febrero. Dos ejemplos:</p>
<ul><li>Nacido el <b>20 de enero de 2024</b>: el Año Nuevo chino de 2024 fue el 10 de febrero y Li Chun el 4 de febrero; aún no había llegado ninguno. Signo y año BaZi coinciden: 癸卯, el <b>Conejo</b> de 2023.</li>
<li>Nacido el <b>7 de febrero de 2024</b>: Li Chun ya había pasado, el Año Nuevo todavía no. El calendario del zodiaco aún dice Conejo, pero en el BaZi perteneces a 甲辰, el año del <b>Dragón</b>.</li></ul>
<h2>También los meses siguen al sol</h2>
<p>Los meses BaZi no empiezan el día 1 ni con la luna nueva, sino en los doce <b>términos solares Jie</b>, hacia el 4 al 8 de cada mes occidental. Un niño nacido el 3 de marzo puede estar aún en el mes del Tigre; uno nacido el 7 de marzo, ya en el del Conejo.</p>
<h2>Y la hora</h2>
<p>El pilar de la hora usa las <b>horas dobles</b> (时辰) de dos horas cada una, empezando por la hora de la Rata a las 23:00. Las calculadoras precisas corrigen además el horario de verano y la longitud del lugar de nacimiento (hora solar verdadera).</p>
<p class="tip">En resumen: para una carta BaZi, introduce la fecha, la hora y el lugar exactos de tu nacimiento y deja que la calculadora determine el año; no tomes el animal de una tabla del zodiaco.</p>` },
    },
    elements: {
      en: { title: 'The Five Elements in BaZi – Wood, Fire, Earth, Metal and Water', short: 'The Five Elements',
        lead: 'Everything in a BaZi chart comes back to five elements and two cycles. Learn them once, and the rest becomes much easier.',
        desc: 'The Five Elements (五行) in BaZi: Wood, Fire, Earth, Metal and Water, the producing and controlling cycles, seasons, directions and what balance means in a chart.',
        html: `<h2>Five phases, not five substances</h2>
<p>The Five Elements (五行, Wǔ Xíng) are better understood as five <b>phases</b> of change than as materials. Each has its season, direction and qualities:</p>
${elList('en', ['Element', 'Season', 'Direction', 'Qualities'])}
<h2>The producing cycle</h2>
<p>Each element feeds the next: <b>Wood feeds Fire</b> (wood burns), <b>Fire creates Earth</b> (ash), <b>Earth bears Metal</b> (ores grow inside the earth), <b>Metal carries Water</b> (water condenses on cold metal) and <b>Water nourishes Wood</b> (plants need water).</p>
<h2>The controlling cycle</h2>
<p>Each element also keeps another in check: <b>Wood controls Earth</b> (roots break up the soil), <b>Earth controls Water</b> (a dam), <b>Water controls Fire</b>, <b>Fire controls Metal</b> (it melts) and <b>Metal controls Wood</b> (the axe).</p>
<h2>What it means in your chart</h2>
<p>Every stem and branch in your chart belongs to an element. Counting them – including the hidden stems inside the branches and with extra weight for the month of birth – shows which elements are strong and which are weak. Your <b>Day Master</b> is then strong or weak depending on how much support it gets from its own element and from the element that produces it.</p>
<p>The aim of BaZi is <b>balance</b>: a weaker Day Master is helped by the elements that support it; a stronger one by those that use its energy. These “helpful elements” are then linked to colours, directions and activities.</p>` },
      de: { title: 'Die Fünf Elemente im BaZi – Holz, Feuer, Erde, Metall und Wasser', short: 'Die Fünf Elemente',
        lead: 'Alles in einem BaZi-Horoskop führt auf fünf Elemente und zwei Zyklen zurück. Einmal verstanden, wird der Rest viel leichter.',
        desc: 'Die Fünf Elemente (五行) im BaZi: Holz, Feuer, Erde, Metall und Wasser, der hervorbringende und der kontrollierende Zyklus, Jahreszeiten, Richtungen und Gleichgewicht im Horoskop.',
        html: `<h2>Fünf Phasen, nicht fünf Stoffe</h2>
<p>Die Fünf Elemente (五行, Wǔ Xíng) versteht man besser als fünf <b>Wandlungsphasen</b> denn als Materialien. Jede hat ihre Jahreszeit, Richtung und Qualitäten:</p>
${elList('de', ['Element', 'Jahreszeit', 'Richtung', 'Qualitäten'])}
<h2>Der hervorbringende Zyklus</h2>
<p>Jedes Element nährt das nächste: <b>Holz nährt Feuer</b> (Holz brennt), <b>Feuer erzeugt Erde</b> (Asche), <b>Erde trägt Metall</b> (Erze wachsen in der Erde), <b>Metall trägt Wasser</b> (Wasser kondensiert an kaltem Metall) und <b>Wasser nährt Holz</b> (Pflanzen brauchen Wasser).</p>
<h2>Der kontrollierende Zyklus</h2>
<p>Jedes Element hält außerdem ein anderes in Schach: <b>Holz kontrolliert Erde</b> (Wurzeln lockern den Boden), <b>Erde kontrolliert Wasser</b> (ein Damm), <b>Wasser kontrolliert Feuer</b>, <b>Feuer kontrolliert Metall</b> (es schmilzt) und <b>Metall kontrolliert Holz</b> (die Axt).</p>
<h2>Was das in deinem Horoskop bedeutet</h2>
<p>Jeder Stamm und jeder Zweig deines Horoskops gehört zu einem Element. Zählt man sie – mit den verborgenen Stämmen in den Zweigen und mit mehr Gewicht für den Geburtsmonat –, sieht man, welche Elemente stark und welche schwach sind. Dein <b>Tagesmeister</b> ist dann stark oder schwach, je nachdem, wie viel Unterstützung er von seinem eigenen Element und dem Element bekommt, das ihn hervorbringt.</p>
<p>Das Ziel im BaZi ist <b>Gleichgewicht</b>: Einem schwächeren Tagesmeister helfen die Elemente, die ihn stützen; einem stärkeren die, die seine Energie nutzen. Diese „hilfreichen Elemente“ werden dann mit Farben, Richtungen und Tätigkeiten verbunden.</p>` },
      es: { title: 'Los Cinco Elementos en el BaZi – Madera, Fuego, Tierra, Metal y Agua', short: 'Los Cinco Elementos',
        lead: 'Todo en una carta BaZi se remonta a cinco elementos y dos ciclos. Apréndelos una vez y lo demás será mucho más fácil.',
        desc: 'Los Cinco Elementos (五行) en el BaZi: Madera, Fuego, Tierra, Metal y Agua, el ciclo de producción y el de control, estaciones, direcciones y equilibrio en la carta.',
        html: `<h2>Cinco fases, no cinco sustancias</h2>
<p>Los Cinco Elementos (五行, Wǔ Xíng) se entienden mejor como cinco <b>fases</b> de cambio que como materiales. Cada uno tiene su estación, su dirección y sus cualidades:</p>
${elList('es', ['Elemento', 'Estación', 'Dirección', 'Cualidades'])}
<h2>El ciclo de producción</h2>
<p>Cada elemento alimenta al siguiente: <b>la Madera alimenta el Fuego</b> (la madera arde), <b>el Fuego crea Tierra</b> (ceniza), <b>la Tierra lleva Metal</b> (los minerales crecen en la tierra), <b>el Metal lleva Agua</b> (el agua se condensa en el metal frío) y <b>el Agua nutre la Madera</b> (las plantas necesitan agua).</p>
<h2>El ciclo de control</h2>
<p>Cada elemento también mantiene a otro bajo control: <b>la Madera controla la Tierra</b> (las raíces rompen el suelo), <b>la Tierra controla el Agua</b> (una presa), <b>el Agua controla el Fuego</b>, <b>el Fuego controla el Metal</b> (lo funde) y <b>el Metal controla la Madera</b> (el hacha).</p>
<h2>Qué significa en tu carta</h2>
<p>Cada tallo y cada rama de tu carta pertenece a un elemento. Al contarlos – con los tallos ocultos de las ramas y con más peso para el mes de nacimiento – se ve qué elementos son fuertes y cuáles débiles. Tu <b>Maestro del Día</b> es fuerte o débil según el apoyo que recibe de su propio elemento y del que lo produce.</p>
<p>El objetivo del BaZi es el <b>equilibrio</b>: a un Maestro del Día más débil le ayudan los elementos que lo apoyan; a uno más fuerte, los que usan su energía. Estos «elementos favorables» se relacionan después con colores, direcciones y actividades.</p>` },
    },
    y2027: {
      en: { title: '2027 – the year of the Fire Goat (丁未) in BaZi', short: '2027: Fire Goat',
        lead: `The BaZi year 2027 is 丁未: Yin Fire on top of the Goat. It begins at Li Chun on ${fmt('en', 'Europe/Berlin')} (Central European Time).`,
        desc: 'The BaZi year 2027 丁未 – Yin Fire Goat: when it starts (Li Chun), its elements, Na Yin, clashes and harmonies, and what 丁 means for each Day Master.',
        html: `<h2>When does the year start?</h2>
<p>In BaZi the year 2027 begins at <b>Li Chun</b> (立春) – ${fmt('en', 'Europe/Berlin')} in Central Europe, ${fmt('en', 'Asia/Shanghai')} in China. Chinese New Year follows two days later, on 6 February 2027. Anyone born between 1 January and Li Chun 2027 still belongs to the 2026 year 丙午 (Fire Horse).</p>
<h2>The year pillar 丁未</h2>
<ul><li><b>丁 Dīng</b> – Yin Fire: the candle, warmth, insight, culture</li><li><b>未 Wèi</b> – the Goat: Earth of late summer, which hides 己 Earth, 丁 Fire and 乙 Wood</li><li><b>Na Yin:</b> ${ny('en').zh} – ${esc(ny('en').name)}</li></ul>
<p>Fire and Earth dominate: a warm, “dry” year in which Fire feeds Earth. Classically this stands for culture, education, care and steady building rather than sudden breakthroughs.</p>
<h2>Clashes and harmonies</h2>
<ul><li>未 clashes with <b>丑 Ox</b>: people born in Ox years traditionally meet the year’s “Tai Sui” head-on – read it as a year of movement and change, not as bad luck.</li>
<li>未 forms a <b>Six Harmony</b> with 午 Horse and a <b>Three Harmony</b> (Wood) with 亥 Pig and 卯 Rabbit.</li></ul>
<h2>What 丁 means for your Day Master</h2>
<p>How a year feels depends on your Day Master. The year stem 丁 takes a different role (Ten God) for each:</p>
${table2027('en', ['Day Master', 'Role of 丁', 'Theme'])}
<p>This is only the first layer – the branch 未, your luck pillar and the balance of your whole chart matter just as much. The app shows your personal year ahead month by month.</p>` },
      de: { title: '2027 – das Jahr der Feuer-Ziege (丁未) im BaZi', short: '2027: Feuer-Ziege',
        lead: `Das BaZi-Jahr 2027 ist 丁未: Yin-Feuer über der Ziege. Es beginnt mit Li Chun am ${fmt('de', 'Europe/Berlin')} Uhr (MEZ).`,
        desc: 'Das BaZi-Jahr 2027 丁未 – Yin-Feuer-Ziege: Beginn (Li Chun), Elemente, Na Yin, Zusammenstöße und Harmonien und was 丁 für jeden Tagesmeister bedeutet.',
        html: `<h2>Wann beginnt das Jahr?</h2>
<p>Im BaZi beginnt das Jahr 2027 mit <b>Li Chun</b> (立春) – am ${fmt('de', 'Europe/Berlin')} Uhr in Mitteleuropa, am ${fmt('de', 'Asia/Shanghai')} Uhr in China. Das chinesische Neujahr folgt zwei Tage später, am 6. Februar 2027. Wer zwischen dem 1. Januar und Li Chun 2027 geboren ist, gehört noch zum Jahr 2026 丙午 (Feuer-Pferd).</p>
<h2>Die Jahressäule 丁未</h2>
<ul><li><b>丁 Dīng</b> – Yin-Feuer: die Kerze, Wärme, Einsicht, Kultur</li><li><b>未 Wèi</b> – die Ziege: Erde des Spätsommers, die 己 Erde, 丁 Feuer und 乙 Holz verbirgt</li><li><b>Na Yin:</b> ${ny('de').zh} – ${esc(ny('de').name)}</li></ul>
<p>Feuer und Erde dominieren: ein warmes, „trockenes“ Jahr, in dem Feuer die Erde nährt. Klassisch steht das für Kultur, Bildung, Fürsorge und stetigen Aufbau statt plötzlicher Durchbrüche.</p>
<h2>Zusammenstöße und Harmonien</h2>
<ul><li>未 stößt mit <b>丑 Büffel</b> zusammen: Wer in einem Büffel-Jahr geboren ist, begegnet traditionell dem „Tai Sui“ des Jahres direkt – lies das als Jahr der Bewegung und Veränderung, nicht als Unglück.</li>
<li>未 bildet eine <b>Sechs-Harmonie</b> mit 午 Pferd und eine <b>Drei-Harmonie</b> (Holz) mit 亥 Schwein und 卯 Hase.</li></ul>
<h2>Was 丁 für deinen Tagesmeister bedeutet</h2>
<p>Wie sich ein Jahr anfühlt, hängt von deinem Tagesmeister ab. Der Jahresstamm 丁 spielt für jeden eine andere Rolle (Zehn-Gott):</p>
${table2027('de', ['Tagesmeister', 'Rolle von 丁', 'Thema'])}
<p>Das ist nur die erste Ebene – der Zweig 未, deine Glückssäule und das Gleichgewicht deines ganzen Horoskops zählen genauso. Die App zeigt dir deine persönliche Jahresvorschau Monat für Monat.</p>` },
      es: { title: '2027 – el año de la Cabra de Fuego (丁未) en el BaZi', short: '2027: Cabra de Fuego',
        lead: `El año BaZi 2027 es 丁未: Fuego Yin sobre la Cabra. Empieza en Li Chun, el ${fmt('es', 'Europe/Madrid')} (hora de España peninsular).`,
        desc: 'El año BaZi 2027 丁未 – Cabra de Fuego Yin: cuándo empieza (Li Chun), sus elementos, Na Yin, choques y armonías y qué significa 丁 para cada Maestro del Día.',
        html: `<h2>¿Cuándo empieza el año?</h2>
<p>En el BaZi, el año 2027 empieza en <b>Li Chun</b> (立春): el ${fmt('es', 'Europe/Madrid')} en España peninsular, el ${fmt('es', 'Asia/Shanghai')} en China. El Año Nuevo chino llega dos días después, el 6 de febrero de 2027. Quien nazca entre el 1 de enero y Li Chun de 2027 pertenece aún al año 2026 丙午 (Caballo de Fuego).</p>
<h2>El pilar del año 丁未</h2>
<ul><li><b>丁 Dīng</b> – Fuego Yin: la vela, calidez, comprensión, cultura</li><li><b>未 Wèi</b> – la Cabra: Tierra del final del verano, que esconde 己 Tierra, 丁 Fuego y 乙 Madera</li><li><b>Na Yin:</b> ${ny('es').zh} – ${esc(ny('es').name)}</li></ul>
<p>Dominan el Fuego y la Tierra: un año cálido y «seco» en el que el Fuego alimenta la Tierra. Clásicamente representa cultura, educación, cuidado y construcción constante más que avances repentinos.</p>
<h2>Choques y armonías</h2>
<ul><li>未 choca con <b>丑 Buey</b>: quienes nacieron en años del Buey se encuentran tradicionalmente de frente con el «Tai Sui» del año; léelo como un año de movimiento y cambio, no de mala suerte.</li>
<li>未 forma una <b>Seis Armonías</b> con 午 Caballo y una <b>Triple Armonía</b> (Madera) con 亥 Cerdo y 卯 Conejo.</li></ul>
<h2>Qué significa 丁 para tu Maestro del Día</h2>
<p>Cómo se vive un año depende de tu Maestro del Día. El tallo del año 丁 cumple un papel distinto (Dios) para cada uno:</p>
${table2027('es', ['Maestro del Día', 'Papel de 丁', 'Tema'])}
<p>Esta es solo la primera capa: la rama 未, tu pilar de la suerte y el equilibrio de toda tu carta cuentan igual. La app te muestra tu previsión personal del año mes a mes.</p>` },
    },
  };
};
