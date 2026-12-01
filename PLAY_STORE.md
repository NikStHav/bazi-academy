# Publishing BaZi Academy on Google Play

> **Current plan: free download with a one-time Premium unlock, published by NSH Holding GmbH.** `FREE_APP = false` in
> `www/js/premium.js`, billing plugin `@capgo/native-purchases` installed. Premium (`bazi_premium`): **launch price €3.99**, later
> **€6.99** (after about 20 reviews – just change the price in Play Console, no new app version needed; don't advertise it as a
> discount). Free: lessons 1–7 with their quizzes, your own chart (+5 more calculations), day card, Today, calendar, journal,
> endless quiz, glossary. Ads: none · Subscription: none.

## 1. One-time setup

1. **Create a Google Play developer account** at <https://play.google.com/console> (one-time fee of US$25) as an **Organization** for NSH Holding GmbH.
   You need the GmbH's **D-U-N-S number**, the company website and a contact email/phone; Google verifies the company.
   (Organization accounts don't need the 12-testers/14-days closed test that new personal accounts require.)
   Under **Settings → Payments profile**, set up the GmbH's merchant account (bank account, VAT ID DE345104874). Without it you can't sell in-app products.
   Declare **trader status** (EU Digital Services Act): the company's address, phone and email are then shown on the store page.
2. **Create an upload key** (keep the file and passwords safe; you need them for every update):
   ```bash
   keytool -genkeypair -v -keystore bazi-upload.jks -alias bazi-upload \
     -keyalg RSA -keysize 2048 -validity 10000
   ```
   Google Play App Signing manages the actual app signing key. This file is only the *upload* key.
3. **Add the GitHub secrets** (repository → Settings → Secrets and variables → Actions):
   | Secret | Value |
   |---|---|
   | `ANDROID_KEYSTORE_BASE64` | output of `base64 -w0 bazi-upload.jks` |
   | `ANDROID_KEYSTORE_PASSWORD` | keystore password |
   | `ANDROID_KEY_ALIAS` | `bazi-upload` |
   | `ANDROID_KEY_PASSWORD` | key password |

   To build locally instead, create `android/keystore.properties` (it is gitignored):
   ```properties
   storeFile=/absolute/path/bazi-upload.jks
   storePassword=...
   keyAlias=bazi-upload
   keyPassword=...
   ```

## 2. Build the bundle

Run the workflow **BaZi Academy (Android)** (Actions tab → *Run workflow*) or push a tag such as `v1.0.0`.
Download the artifact `bazi-academy-release-aab`. Each run uses the run number as `versionCode`, so every upload has a higher version.
Bump `versionName` in `android/app/build.gradle` (and in the About screen in `www/js/app.js`) for user-visible versions.

## 3. Create the app in Play Console

### Premium in-app product

Play only lets you create in-app products after you have uploaded a build that contains the billing library, so first upload the `.aab` to the *Internal testing* track. Then go to **Monetize with Play → Products → In-app products → Create product**:
- Product ID: **`bazi_premium`** (must match `www/js/premium.js`)
- Name `BaZi Academy Premium`, description `All 16 lessons, unlimited charts, the detailed reading, compatibility, year ahead and the date planner.`
- Price **€3.99** (launch price; later €6.99), then **Activate**. Google suggests prices for other countries – accept them.

To test without being charged, add your Google account under *Settings → License testing*.

- App name: **BaZi Academy – Four Pillars**
- Default language: English (United States)
- App or game: App · Free (contains in-app purchases)
- Category: **Education** (alternative: Lifestyle)
- Package name: `app.baziacademy` (the reverse of the domain baziacademy.app). It is permanent after the first upload.

### Store listing

**Short description** (max. 80 characters):
> Learn Chinese astrology: Four Pillars, Five Elements, Ten Gods & chart calculator

**Full description:**
> Discover BaZi (八字), the Four Pillars of Destiny, one of the great classical systems of Chinese astrology – step by step, in plain words.
>
> LEARN STEP BY STEP
> 16 short lessons take you from zero to real chart analysis:
> • Yin & Yang, the Five Elements and their cycles
> • The 10 Heavenly Stems and 12 Earthly Branches – as pictures and on an interactive zodiac wheel
> • The 60 Jiazi cycle, Na Yin and the solar calendar
> • Hidden stems, the Day Master and the Ten Gods
> • Seasonal strength, clashes and harmonies – including how the Three Harmonies really work
> • Symbolic stars, luck pillars, the useful god
> • Advanced: the twelve growth stages (十二长生) on an interactive wheel for every stem
> Every lesson ends with a 5-question quiz drawn from a pool of 20+ questions – “Try again” swaps in new ones.
>
> NEVER LOST IN JARGON
> Tap any dotted word for a plain explanation; the lines disappear once you know a word. A glossary explains every term, and lessons end with “See it in your own chart”.
>
> YOUR CHART
> An accurate Four Pillars calculator based on the real solar terms:
> • Birthplace search – time zone, historical daylight saving and true solar time set automatically
> • Simple view for beginners, Detailed view with the Ten Gods, Na Yin and growth stages
> • Chart · Elements · Luck tabs, with an “In a nutshell” summary
> • Your four pillars in plain words: each area of life and what its Ten God means
> • Five Elements balance, Day Master strength – borderline charts honestly show both readings
> • Your elements in daily life: colours, directions and numbers, with the reason why
> • Clashes, harmonies, symbolic stars and 10-year luck pillars
> Cross-checked against an established reference library.
>
> YOUR DAY
> Turn the wheel of the 60 days: your day card shows the theme of the day, what to do and avoid, lucky hours, colour and direction – and “Why?” explains the BaZi behind it. Rate your day with one tap in the day journal: after a few days you see how your days compare with the day card – the best way to test BaZi for yourself.
>
> PLAN GOOD DAYS
> Choose moving house, a wedding, a contract, a launch, a journey or a renovation, and the calendar colours every day: good, neutral, less suited or clashing with your chart.
>
> PRACTISE
> A quiz for every lesson, plus endless rounds on elements, stems, branches, hidden stems, Ten Gods and the meaning of all terms.
>
> MORE
> • Love & compatibility: compare two charts or check someone new by date of birth, and see your ideal match
> • Year ahead: your annual pillar and all 12 months
> • Life timeline and influences of any date on your chart
> • Chinese clock with the 12 double hours
> • Lunar calendar with solar terms, moon phases and festivals – also as a subscription for your phone calendar
> • 60 day-pillar profiles
>
> FREE TO TRY – ONE PURCHASE, NO SUBSCRIPTION
> Lessons 1–7 with their quizzes, your own chart, the day card, the Chinese clock, the lunar calendar, the day journal and the glossary are free. One single purchase unlocks everything else forever: lessons 8–16, unlimited charts, the detailed chart reading, compatibility, the year ahead, the life timeline and the date planner.
>
> PRIVATE BY DESIGN
> Works completely offline. No account, no ads, no tracking. Your birth data never leaves your phone. English, German and Spanish, dark mode and adjustable text size.
>
> BaZi is a traditional cultural system. This app is for learning and self-reflection and does not replace professional advice.

**Graphics** (in `resources/`):
- App icon 512×512: `play-icon-512.png`
- Feature graphic 1024×500: `feature-graphic.png`
- Phone screenshots: ready in `store-screenshots/en/android-phone/` (1080×1920). Google Play allows 8 phone screenshots: upload `1-day-card` to `8-compatibility` in order (leave out `9-day-journal`).

### App content (Policy section)

| Item | Answer |
|---|---|
| Privacy policy URL | `https://baziacademy.app/privacy.html` (German: `https://baziacademy.app/datenschutz.html`). Enable GitHub Pages (Settings → Pages → Source **GitHub Actions**, then run the workflow *BaZi Academy (Website)*). Put your contact email into `docs/privacy.html` first. The repository must be **public** for free GitHub Pages; otherwise host the file anywhere else. |
| Ads | No ads |
| In-app purchases | Yes – one non-consumable product (`bazi_premium`) |
| App access | All functionality available without login |
| Content rating (IARC questionnaire) | Category "Reference, News, or Educational"; answer *No* to violence, sexuality, gambling and similar questions. Expected rating: Everyone / PEGI 3 / USK 0 |
| Target audience | 13+ (or 18+); not designed for children |
| Data safety | **No data collected, no data shared.** All data stays on the device and the app has no internet permission. The app contains no purchases |
| Government / financial / health app | No |

## 4. Release

1. *Testing → Closed testing*: create a track, upload the `.aab`, add testers (an email list or Google Group), and roll it out.
2. After the test period: *Production → Create new release*, upload the bundle or promote the tested release, then send it for review.
3. Review usually takes from a few days up to about a week for new apps.

## Updates

Change the code, run the workflow again, and upload the new `.aab` to a track. The `versionCode` increases automatically.

## German store listing (Deutsch)

In Play Console → *Grow users → Store presence → Main store listing* → **Manage translations → Add your own translations → German (de-DE)**, then paste:

**App name:** BaZi Academy – Vier Säulen

**Short description** (max. 80 characters):
> Chinesische Astrologie lernen: Vier Säulen, Fünf Elemente, Zehn Götter, Rechner

**Full description:**
> Entdecke BaZi (八字), die Vier Säulen des Schicksals, eines der großen klassischen Systeme der chinesischen Astrologie – Schritt für Schritt und in einfachen Worten.
>
> SCHRITT FÜR SCHRITT LERNEN
> 16 kurze Lektionen führen dich von null bis zur echten Horoskop-Analyse:
> • Yin & Yang, die Fünf Elemente und ihre Zyklen
> • Die 10 Himmelsstämme und 12 Erdzweige – als Bilder und auf einem interaktiven Tierkreis-Rad
> • Der 60er-Zyklus, Na Yin und der Sonnenkalender
> • Verborgene Stämme, der Tagesmeister und die Zehn Götter
> • Stärke nach Jahreszeit, Zusammenstöße und Harmonien – auch, wie die Drei-Harmonien wirklich funktionieren
> • Symbolsterne, Glückssäulen, der Nützliche Gott
> • Für Fortgeschrittene: die zwölf Wachstumsphasen (十二长生) auf einem interaktiven Rad für jeden Stamm
> Jede Lektion endet mit einem Quiz aus 5 Fragen aus einem Pool von 20+ Fragen – „Noch einmal“ bringt neue.
>
> NIE VERLOREN IM FACHJARGON
> Tippe auf ein gepunktetes Wort, und es wird einfach erklärt; die Linien verschwinden, sobald du ein Wort kennst. Ein Glossar erklärt jeden Begriff, und jede Lektion endet mit „In deinem eigenen Horoskop ansehen“.
>
> DEIN HOROSKOP
> Ein genauer Vier-Säulen-Rechner auf Basis der echten Solarterme:
> • Geburtsort-Suche – Zeitzone, historische Sommerzeit und wahre Sonnenzeit werden automatisch gesetzt
> • Ansicht „Einfach“ für Einsteiger, „Ausführlich“ mit Zehn Göttern, Na Yin und Wachstumsphasen
> • Tabs Horoskop · Elemente · Glück, mit einer Zusammenfassung „Auf einen Blick“
> • Deine vier Säulen in einfachen Worten: jeder Lebensbereich und was sein Zehn-Gott bedeutet
> • Verteilung der Fünf Elemente, Stärke des Tagesmeisters – Grenzfälle zeigen ehrlich beide Lesarten
> • Deine Elemente im Alltag: Farben, Richtungen und Zahlen, mit Begründung
> • Zusammenstöße, Harmonien, Symbolsterne und 10-jährige Glückssäulen
> Gegen eine bewährte Referenz-Bibliothek geprüft.
>
> DEIN TAG
> Dreh das Rad der 60 Tage: Deine Tageskarte zeigt das Thema des Tages, was du tun und lassen solltest, Glücksstunden, Farbe und Richtung – und „Warum?“ erklärt das BaZi dahinter. Bewerte deinen Tag mit einem Tipp im Tagebuch: Nach einigen Tagen siehst du, wie deine Tage zur Tageskarte passen – der beste Weg, BaZi selbst zu prüfen.
>
> GUTE TAGE PLANEN
> Wähle Umzug, Hochzeit, Vertrag, Eröffnung, Reise oder Renovierung, und der Kalender färbt jeden Tag ein: gut, neutral, weniger geeignet oder im Zusammenstoß mit deinem Horoskop.
>
> ÜBEN
> Ein Quiz zu jeder Lektion, dazu endlose Runden zu Elementen, Stämmen, Zweigen, verborgenen Stämmen, Zehn Göttern und der Bedeutung aller Begriffe.
>
> UND MEHR
> • Liebe & Kompatibilität: zwei Horoskope vergleichen oder jemanden Neuen per Geburtsdatum prüfen, dazu dein idealer Partner
> • Jahresvorschau: deine Jahressäule und alle 12 Monate
> • Lebenszeitleiste und Einflüsse jedes Datums auf dein Horoskop
> • Chinesische Uhr mit den 12 Doppelstunden
> • Mondkalender mit Solartermen, Mondphasen und Festen – auch als Abo für deinen Handykalender
> • 60 Tagessäulen-Profile
>
> KOSTENLOS TESTEN – EIN KAUF, KEIN ABO
> Die Lektionen 1–7 mit ihren Quiz, dein eigenes Horoskop, die Tageskarte, die Chinesische Uhr, der Mondkalender, das Tagebuch und das Glossar sind kostenlos. Ein einziger Kauf schaltet alles Weitere für immer frei: die Lektionen 8–16, unbegrenzte Horoskope, die ausführliche Deutung, Kompatibilität, Jahresvorschau, Lebenszeitleiste und den Terminplaner.
>
> PRIVAT VON GRUND AUF
> Funktioniert komplett offline. Kein Konto, keine Werbung, kein Tracking. Deine Geburtsdaten verlassen nie dein Handy. Deutsch, Englisch und Spanisch, Dunkelmodus und einstellbare Schriftgröße.
>
> BaZi ist ein traditionelles kulturelles System. Diese App dient dem Lernen und der Selbstreflexion und ersetzt keine professionelle Beratung.

**Screenshots:** ready in `store-screenshots/de/android-phone/` (1080×1920). Upload `1-day-card` to `8-compatibility` under the German translation.

## Spanish store listing (Español)

In Play Console → *Main store listing* → **Manage translations → Add your own translations**, add **Spanish (Latin America) es-419**, **Spanish (Spain) es-ES** and **Spanish (United States) es-US**, and paste the same texts into all three. The texts use neutral Spanish that works in all three markets.

**App name:** BaZi Academy: Cuatro Pilares

**Short description** (max. 80 characters):
> Aprende astrología china: Cuatro Pilares, Cinco Elementos y Diez Dioses

**Full description:**
> Descubre el BaZi (八字), los Cuatro Pilares del Destino, uno de los grandes sistemas clásicos de la astrología china – paso a paso y en palabras sencillas.
>
> APRENDE PASO A PASO
> 16 lecciones breves te llevan desde cero hasta el análisis real de una carta:
> • El Yin y el Yang, los Cinco Elementos y sus ciclos
> • Los 10 Tallos Celestiales y las 12 Ramas Terrestres – en imágenes y en una rueda interactiva del zodiaco
> • El ciclo de los 60 Jiazi, el Na Yin y el calendario solar
> • Los tallos ocultos, el Maestro del Día y los Diez Dioses
> • La fuerza según la estación, choques y armonías – incluido cómo funcionan de verdad las Triples Armonías
> • Estrellas simbólicas, pilares de la suerte, el Dios Útil
> • Avanzado: las doce fases de crecimiento (十二长生) en una rueda interactiva para cada tallo
> Cada lección termina con un cuestionario de 5 preguntas de un banco de más de 20 – «Intentar de nuevo» trae otras nuevas.
>
> SIN PERDERTE EN TECNICISMOS
> Toca cualquier palabra subrayada con puntos y verás una explicación sencilla; las líneas desaparecen cuando ya conoces la palabra. Un glosario explica cada término, y cada lección termina con «Verlo en tu propia carta».
>
> TU CARTA
> Una calculadora precisa de los Cuatro Pilares basada en los términos solares reales:
> • Búsqueda del lugar de nacimiento – zona horaria, horario de verano histórico y hora solar verdadera, automáticos
> • Vista «Sencilla» para principiantes y «Detallada» con los Diez Dioses, el Na Yin y las fases de crecimiento
> • Pestañas Carta · Elementos · Suerte, con un resumen «En pocas palabras»
> • Tus cuatro pilares en palabras sencillas: cada área de la vida y qué significa su Dios
> • Equilibrio de los Cinco Elementos y fuerza del Maestro del Día – los casos límite muestran con honestidad ambas lecturas
> • Tus elementos en el día a día: colores, direcciones y números, con el porqué
> • Choques, armonías, estrellas simbólicas y pilares de la suerte de 10 años
> Contrastada con una biblioteca de referencia consolidada.
>
> TU DÍA
> Gira la rueda de los 60 días: tu tarjeta del día muestra el tema del día, qué hacer y qué evitar, horas favorables, color y dirección – y «¿Por qué?» explica el BaZi que hay detrás. Valora tu día con un toque en el diario: tras unos días verás cómo encajan tus días con la tarjeta del día, la mejor forma de comprobar el BaZi por ti mismo.
>
> PLANIFICA BUENOS DÍAS
> Elige mudanza, boda, contrato, inauguración, viaje o reforma, y el calendario colorea cada día: bueno, neutral, menos indicado o en choque con tu carta.
>
> PRACTICA
> Un cuestionario para cada lección y rondas sin fin sobre elementos, tallos, ramas, tallos ocultos, Diez Dioses y el significado de todos los términos.
>
> Y MÁS
> • Amor y compatibilidad: compara dos cartas o comprueba a alguien nuevo por su fecha de nacimiento, y descubre tu pareja ideal
> • Previsión del año: tu pilar anual y los 12 meses
> • Línea de la vida e influencias de cualquier fecha en tu carta
> • Reloj chino con las 12 horas dobles
> • Calendario lunar con términos solares, fases de la luna y fiestas – también como suscripción para el calendario de tu móvil
> • 60 perfiles de pilares del día
>
> PRUÉBALA GRATIS – UNA SOLA COMPRA, SIN SUSCRIPCIÓN
> Las lecciones 1–7 con sus cuestionarios, tu propia carta, la tarjeta del día, el reloj chino, el calendario lunar, el diario y el glosario son gratis. Una única compra desbloquea todo lo demás para siempre: las lecciones 8–16, cartas ilimitadas, la lectura detallada, la compatibilidad, la previsión del año, la línea de la vida y el planificador de fechas.
>
> PRIVADA POR DISEÑO
> Funciona totalmente sin conexión. Sin cuenta, sin anuncios, sin rastreo. Tus datos de nacimiento nunca salen de tu móvil. Español, inglés y alemán, modo oscuro y tamaño de letra ajustable.
>
> El BaZi es un sistema cultural tradicional. Esta app sirve para aprender y reflexionar y no sustituye el asesoramiento profesional.

**Screenshots:** ready in `store-screenshots/es/android-phone/` (1080×1920). Upload `1-day-card` to `8-compatibility`.
