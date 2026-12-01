// Generates the store screenshots: serve www/ on localhost:8097, then run:
//   node tools/store-screenshots.cjs store-screenshots [langs, e.g. en,de,es]
const { chromium } = require('playwright');
const fs = require('fs');
const out = process.argv[2];
if (!out) { console.error('Usage: node tools/store-screenshots.cjs <output folder> [langs]'); process.exit(1); }
const SETS = [['ios-6.9in', 440, 956], ['ios-6.5in', 414, 896], ['android-phone', 360, 640]];
// [file, route, element to scroll to, optional action before the shot]
// Google Play (8 phone screenshots).
const SHOTS_PLAY = [
  ['1-day-card', '#/today', (d) => d.querySelector('#daycard')],
  ['2-chart', '#/chart', null],
  ['3-elements', '#/chart', (d) => d.querySelector('.ctabs'), async (p) => { await p.click('.ctabs [data-ctab-btn="elements"]'); }],
  ['4-pillars-plain-words', '#/chart', (d) => [...d.querySelectorAll('h3')].find((h) => h.closest('.card')?.querySelector('.pl-lines'))?.closest('.card'), async (p) => { await p.click('.ctabs [data-ctab-btn="chart"]'); }],
  ['5-lesson-three-harmony', '#/lesson/interactions', (d) => d.querySelector('.dg-life')],
  ['6-lesson-growth-stages', '#/lesson/lifestages', (d) => d.querySelector('.dg-stages .dg-pic')],
  ['7-date-finder', '#/calendar', null, async (p) => { await p.click('[data-calact="moving"]'); }],
  ['8-compatibility', '#/match/a', (d) => d.querySelector('.ring')?.closest('.card')],
  ['9-day-journal', '#/journal', null],
];
// Answers the first question of a lesson quiz correctly (reloads until the first tap is right) – shows the explanation.
const answerRight = async (p) => {
  for (let k = 0; k < 15; k++) {
    await p.click('#lq-body .q-opt'); await p.waitForTimeout(150);
    if (await p.$('#lq-body .q-opt.right:not(.wrong)') && !(await p.$('#lq-body .q-opt.wrong'))) return;
    await p.reload(); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('#lq-body')?.scrollIntoView({ block: 'start' }));
  }
};
// App Store (10 screenshots): learning first – Apple reviews astrology apps for their own substance (guideline 4.3).
const SHOTS_IOS = [
  ['01-learn', '#/learn', null],
  ['02-lesson-three-harmony', '#/lesson/interactions', (d) => d.querySelector('.dg-life')],
  ['03-lesson-quiz', '#/lesson/elements', (d) => d.querySelector('#lq-body')?.closest('.card'), answerRight],
  ['04-quiz', '#/quiz', null],
  ['05-glossary', '#/chart', null, async (p) => { await p.click('[data-term="tengods"]'); }],
  ['06-lesson-growth-stages', '#/lesson/lifestages', (d) => d.querySelector('.dg-stages .dg-pic')],
  ['07-chart', '#/chart', null],
  ['08-pillars-plain-words', '#/chart', (d) => d.querySelector('.pl-lines')?.closest('.card'), async (p) => { await p.click('.ctabs [data-ctab-btn="chart"]'); }],
  ['09-day-card', '#/today', (d) => d.querySelector('#daycard')],
  ['10-day-journal', '#/journal', null],
];
(async () => {
  const b = await chromium.launch();
  const LANG_LIST = (process.argv[3] || 'en,de,es').split(',');
  for (const lang of LANG_LIST) for (const [dir, w, h] of SETS) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: 'light', timezoneId: 'Europe/Berlin' });
    await ctx.addInitScript((l) => { localStorage.setItem('bazi.lang', l); localStorage.setItem('bazi.onboarded', 'true'); localStorage.setItem('bazi.premium', 'true');
      const n = new Date(); localStorage.setItem('bazi.settings', JSON.stringify({ ziHourNextDay: true, detailed: true, termHint: true, dayCard: `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}` }));
      const j = {}; const notes = { en: ['Great team meeting', 'Tired, but finished the project', 'Lovely walk with friends'], de: ['Tolles Teammeeting', 'Müde, aber Projekt fertig', 'Schöner Spaziergang mit Freunden'], es: ['Gran reunión de equipo', 'Cansada, pero terminé el proyecto', 'Paseo precioso con amigos'] }[l];
      for (let i = 1; i <= 12; i++) { const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() - i); const s = 1 + ((i * 3) % 5);
        j[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = { r: Math.min(5, Math.max(1, s + (i % 3 === 0 ? -1 : i % 2))), s, p: '', n: i <= 3 ? notes[i - 1] : '' }; }
      localStorage.setItem('bazi.journal', JSON.stringify(j));
      localStorage.setItem('bazi.done', JSON.stringify({ intro: true, yinyang: true, elements: true }));
      localStorage.setItem('bazi.charts', JSON.stringify([
        { id: 'a', name: l === 'es' ? 'Lucía' : 'Mei', mine: true, group: 'family', input: { year: 1992, month: 3, day: 18, hour: 9, minute: 40, tzOffset: 1, gender: 'f', longitude: l === 'es' ? -3.7 : 8.68, place: l === 'es' ? { name: 'Madrid', cc: 'ES', lat: 40.42, lon: -3.70, tz: 'Europe/Madrid' } : { name: 'Frankfurt am Main', cc: 'DE', lat: 50.12, lon: 8.68, tz: 'Europe/Berlin' } } },
        { id: 'b', name: l === 'es' ? 'Mateo' : 'Jonas', mine: false, group: 'partner', input: { year: 1989, month: 11, day: 2, hour: 22, minute: 15, tzOffset: 1, gender: 'm' } }])); }, lang);
    const p = await ctx.newPage();
    const dirPath = `${out}/${lang}/${dir}`; fs.mkdirSync(dirPath, { recursive: true });
    for (const [n, r, sel, act] of dir.startsWith('ios') ? SHOTS_IOS : SHOTS_PLAY) {
      await p.goto('http://localhost:8097/index.html' + r); await p.waitForTimeout(400);
      if (sel) await p.evaluate(`(${sel.toString()})(document)?.scrollIntoView({ block: 'start' })`);
      if (act) { await act(p); await p.waitForTimeout(300); }
      if (sel) await p.evaluate(`(${sel.toString()})(document)?.scrollIntoView({ block: 'start' })`);
      if (/pillars-plain/.test(n)) await p.evaluate(() => { const v = document.getElementById('view'); (v.scrollHeight > v.clientHeight ? v : document.scrollingElement).scrollBy(0, -64); });
      if (n === '1-day-card' || n === '09-day-card') await p.evaluate(() => { // keep the wheel and the start of the result in view
        const r = document.querySelector('.dc-title').getBoundingClientRect(), need = r.bottom + 90 - innerHeight;
        if (need > 0) scrollBy(0, need);
      });
      await p.waitForTimeout(150);
      await p.screenshot({ path: `${dirPath}/${n}.png` });
    }
    await ctx.close();
  }
  await b.close();
})();
