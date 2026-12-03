# Content review – how BaZi Academy's content is checked

There is no external proofreader. The calculations and the texts are checked in four ways instead, none of which depends on outside opinions. The same approach
is used in [I Ching Academy](https://github.com/NikStHav/iching-academy) and
[Feng Shui Academy](https://github.com/NikStHav/feng-shui-academy).

## 1. The engine is checked by tests

The pillars, solar terms, hidden stems, Ten Gods, luck pillars and the lunar calendar follow fixed rules. They are
already tested: `test/engine-crosscheck.test.mjs` compares the pillars with the independent library
`lunar-javascript`, and `test/lunar.test.mjs` checks the solar terms and moon phases. If these tests pass, the charts
are right. To do:

- [ ] Add cross-checks for the symbolic stars (`shensha.js`) and the twelve life stages (`stages.js`) against a
      published table, the parts the library doesn't cover.

## 2. Two sources for every claim

`SOURCES.md` (to be written) lists, per lesson and per reading text, the sources for each rule and each meaning, at
least two each. Nothing goes into a lesson that only one source says, unless the lesson says so. Candidates to
confirm while writing the list:

- the classics: *Yuanhai ziping* (淵海子平), *Sanming tonghui* (三命通會), *Ziping zhenquan* (子平真詮), *Ditian sui* (滴天髓)
- two or three widely used modern textbooks in English or German for cross-checking

Order of work: lessons 1–7 (free, read most), then the reading texts (`reading.js`, `de-reading.js`), then lessons
8–16, then the day-pillar texts.

## 3. Disagreements are shown, not hidden

Where schools differ, the app gives the main views and says which one it uses. A reader can't catch a "mistake" that
is really a difference between schools. Already handled as options: the late Zi hour, true solar time. To check that
the lessons say it clearly:

- [ ] how Day Master strength is judged (season only, or season plus roots and support)
- [ ] the useful god: strength method vs. seasonal adjustment (調候)
- [ ] which symbolic stars are counted and from which pillar
- [ ] how the starting age of the luck pillars is rounded
- [ ] year start at Li Chun (vs. Chinese New Year)

## 4. Say which school, up front – and keep emails to a minimum

Other practitioners will often disagree because they follow another lineage, not because the app is wrong. So the
app answers that question before anyone writes:

- [ ] An **"About the sources"** page (Learn → About this course, and on the website): which school the app follows, the sources from `SOURCES.md`, and one
      sentence: "Other lineages teach some points differently; the lessons name the main differences."
- [ ] Each disputed point (§3) says in the lesson itself which view the app uses and that others exist.
- There is **no "Report an error" link** and no call for corrections. The support address stays where it is (the
  stores require one).
- An email is acted on only if it shows a **factual error**: a typo, a wrong character or pinyin, a wrong number, a
  calculation that differs from a published table. Those are fixed in the next version, collected in batches.
- Everything else (another lineage, a personal view) gets the standard reply below, or none.

Standard reply (EN): *Thank you for writing. The app follows the classical Ziping method; its sources are listed under "About the
sources". Other lineages teach some points differently, and the app names the main differences. We correct factual
errors, but we don't change the school the app follows.*

Standard reply (DE): *Danke für Ihre Nachricht. Die App folgt der klassischen Ziping-Methode; ihre Quellen stehen unter „Über die
Quellen". Andere Linien lehren manche Punkte anders, die App nennt die wichtigsten Unterschiede. Sachliche Fehler
korrigieren wir, die Schule, der die App folgt, ändern wir nicht.*

## Wording check list

Every lesson and reading text is checked against this list before a release:

- No promises and no predictions as facts: "the tradition says…", "this pillar is associated with…", not "you will…".
- No health, money, legal or relationship advice; nothing that tells someone to act or not to act.
- No fear: difficult stars, clashes and years are described with what the tradition advises, not as threats.
- Modern additions are marked as modern.
- The note in the app and store text stays: traditional knowledge for learning and reflection, not a guarantee and
  not a replacement for a doctor or an adviser.
- German and Spanish are checked against the same list, not only the English.

## Optional, later

If a BaZi practitioner turns up, a paid one-off check of lessons 8–16 and the reading texts. It is not a requirement
for any release.
