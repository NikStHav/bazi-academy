// Prints the app content the website pages are built from, in one language (BAZI_LANG=en|de|es), as JSON.
// Used by tools/build-seo.cjs – not part of the app.
import { STEMS, BRANCHES, ELEMENTS, TEN_GODS } from '../www/js/data.js';
import { dayPillarProfile } from '../www/js/daypillars.js';
import { nayinOf } from '../www/js/nayin.js';
import { pillarFromIndex, tenGod, jieTermsOfYear } from '../www/js/bazi.js';

const pillars = Array.from({ length: 60 }, (_, i) => {
  const p = pillarFromIndex(i);
  const pr = dayPillarProfile(p.stem, p.branch);
  const st = STEMS[p.stem], br = BRANCHES[p.branch];
  return {
    index: i, stem: p.stem, branch: p.branch, zh: pr.name, py: `${st.py} ${br.py}`,
    image: pr.image, character: pr.character, seat: pr.seat, seatGod: pr.seatGodName, seatGodKey: pr.seatGod,
    stage: pr.stage, special: pr.special, nayin: nayinOf(i),
    stemEl: pr.stemEl.name, stemElZh: pr.stemEl.zh, stemYang: st.yang, stemImage: st.image, stemDesc: st.desc,
    branchEl: pr.branchEl.name, animal: br.animal, branchHidden: br.hidden.map((h) => ({ zh: STEMS[h].zh, py: STEMS[h].py, el: ELEMENTS[STEMS[h].el].name })),
  };
});
// The 2027 year pillar 丁未 seen from every Day Master (for the 2027 article)
const y2027 = STEMS.map((s, dm) => ({ dm: s.zh, py: s.py, el: ELEMENTS[s.el].name, yang: s.yang, god: TEN_GODS[tenGod(dm, 3)].name, godKey: tenGod(dm, 3), godDesc: TEN_GODS[tenGod(dm, 3)].desc }));
const lichun2027 = jieTermsOfYear(2027).find((x) => x.zh === '立春').ms;
console.log(JSON.stringify({ pillars, y2027, lichun2027, elements: ELEMENTS.map((e) => ({ name: e.name, zh: e.zh, season: e.season, direction: e.direction, traits: e.traits })) }));
