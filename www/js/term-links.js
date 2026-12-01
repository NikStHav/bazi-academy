// Tappable terms: the first mention of a BaZi term in each card gets a dotted underline and opens its explanation
// (glossary entry via data-term, Ten God via data-god – both handled by app.js).
import { lang } from './i18n.js';
import { TEN_GODS } from './data.js';

// Word forms per language: glossary id → forms (longest are matched first; matching is case-sensitive,
// the first letter may also be upper case).
const FORMS = {
  en: {
    bazi: ['Four Pillars of Destiny'], pillar: ['pillars', 'pillar'], stem: ['Heavenly Stems', 'Heavenly Stem'], branch: ['Earthly Branches', 'Earthly Branch'],
    yinyang: ['Yin and Yang'], elements: ['Five Elements'], producing: ['producing cycle'], controlling: ['controlling cycle'],
    hidden: ['hidden stems', 'hidden stem'], daymaster: ['Day Master'], daypillar: ['day pillar'], spouse: ['spouse palace', 'partner palace'],
    tengods: ['Ten Gods', 'Ten God'], strength: ['Day Master strength'], solarterm: ['solar terms', 'solar term'], lichun: ['Li Chun'],
    jiazi: ['Jiazi'], luck: ['luck pillars', 'luck pillar'], annual: ['annual pillar'], useful: ['Useful God', 'favourable elements', 'helpful elements'],
    clash: ['clashes', 'clash'], harmony: ['Three Harmonies', 'Three Harmony', 'Six Harmonies', 'Six Harmony'], punish: ['punishments', 'punishment'],
    stars: ['symbolic stars', 'symbolic star'], nayin: ['Na Yin'], stages: ['growth stages', 'growth stage'], void: ['Void'],
    zihour: ['Zi hour'], solartime: ['true solar time'], officer: ['Day Officers', 'Day Officer'], taisui: ['Tai Sui'],
  },
  de: {
    bazi: ['Vier Säulen des Schicksals'], pillar: ['Säulen', 'Säule'], stem: ['Himmelsstämmen', 'Himmelsstämme', 'Himmelsstamms', 'Himmelsstamm'], branch: ['Erdzweigen', 'Erdzweige', 'Erdzweigs', 'Erdzweig'],
    yinyang: ['Yin und Yang'], elements: ['Fünf Elementen', 'Fünf Elemente'], producing: ['hervorbringenden Zyklus', 'hervorbringende Zyklus', 'Hervorbringender Zyklus'],
    controlling: ['kontrollierenden Zyklus', 'kontrollierende Zyklus', 'Kontrollierender Zyklus'],
    hidden: ['verborgenen Stämme', 'verborgene Stämme', 'verborgenen Stamm', 'verborgener Stamm'], daymaster: ['Tagesmeisters', 'Tagesmeister'],
    daypillar: ['Tagessäule'], spouse: ['Partnerpalast'], tengods: ['Zehn Göttern', 'Zehn Götter', 'Zehn-Gott'], strength: ['Stärke des Tagesmeisters'],
    solarterm: ['Solartermen', 'Solarterme', 'Solarterm'], lichun: ['Li Chun'], jiazi: ['Jiazi'], luck: ['Glückssäulen', 'Glückssäule'],
    useful: ['Nützlichen Gott', 'Nützliche Gott', 'Nützlicher Gott', 'günstigen Elemente', 'günstige Elemente'],
    clash: ['Zusammenstöße', 'Zusammenstoß'], harmony: ['Drei-Harmonien', 'Drei-Harmonie', 'Sechs-Harmonien', 'Sechs-Harmonie'],
    punish: ['Strafen', 'Strafe'], stars: ['Symbolsternen', 'Symbolsterne', 'Symbolstern'], nayin: ['Na Yin'], stages: ['Wachstumsphasen', 'Wachstumsphase'],
    zihour: ['Zi-Stunde'], solartime: ['wahren Sonnenzeit', 'wahre Sonnenzeit'], officer: ['Tagesbeamten', 'Tagesbeamte'], taisui: ['Tai Sui'],
  },
  es: {
    bazi: ['Cuatro Pilares del Destino'], pillar: ['pilares', 'pilar'], stem: ['Tallos Celestiales', 'Tallo Celestial'], branch: ['Ramas Terrestres', 'Rama Terrestre'],
    yinyang: ['Yin y Yang'], elements: ['Cinco Elementos'], producing: ['ciclo de producción'], controlling: ['ciclo de control'],
    hidden: ['tallos ocultos', 'tallo oculto'], daymaster: ['Maestro del Día'], daypillar: ['pilar del día'], spouse: ['palacio de la pareja'],
    tengods: ['Diez Dioses'], strength: ['fuerza del Maestro del Día'], solarterm: ['términos solares', 'término solar'], lichun: ['Li Chun'],
    jiazi: ['Jiazi'], luck: ['pilares de la suerte', 'pilar de la suerte'], useful: ['Dios Útil', 'elementos favorables'],
    clash: ['choques', 'choque'], harmony: ['Triples Armonías', 'Triple Armonía', 'Seis Armonías'], punish: ['castigos', 'castigo'],
    stars: ['estrellas simbólicas', 'estrella simbólica'], nayin: ['Na Yin'], stages: ['fases de crecimiento', 'fase de crecimiento'],
    zihour: ['hora Zi'], solartime: ['hora solar verdadera'], officer: ['Oficiales del Día'], taisui: ['Tai Sui'],
  },
};

// Never inside these: quizzes (they would give the answer away), headings, controls, tiles and existing links.
const SKIP = 'h1,h2,h3,h4,a,button,label,select,option,textarea,input,svg,th,.term-dot,[data-term],[data-god],[data-stem],[data-branch],'
  + '.benefits,#lq-body,#qz,.q-opts,.q-explain,.seg,.ctabs,.chips,.chip,.pillars,.hidden-row,.luck,.cal-grid,.cal-acts,.lvl,.gl-list,.no-terms,.score-big,.pb-go,.dg-svg,.tabs';

const PAGE_MAX = 3; // the same term is underlined at most this often per page
let matcher = null;
function build() {
  const f = FORMS[lang] || FORMS.en;
  const list = [];
  for (const [id, forms] of Object.entries(f)) for (const w of forms) list.push({ w, attr: `data-term="${id}"`, key: 'g:' + id });
  for (const [k, g] of Object.entries(TEN_GODS)) if (k !== 'F') list.push({ w: g.name, attr: `data-god="${k}"`, key: 'tg:' + k });
  const variants = [];
  for (const x of list) {
    variants.push(x);
    const up = x.w[0].toUpperCase() + x.w.slice(1);
    if (up !== x.w) variants.push({ ...x, w: up });
  }
  variants.sort((a, b) => b.w.length - a.w.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const byWord = new Map(variants.map((v) => [v.w, v]));
  const re = new RegExp(`(?<![\\p{L}\\p{N}-])(${variants.map((v) => esc(v.w)).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
  return { re, byWord };
}

/** Adds the tappable terms inside `root`. Terms for which `isKnown(key)` is true stay tappable but get no line.
 *  Returns how many underlined terms were added. */
export function linkTerms(root, isKnown = () => false) {
  if (!root) return 0;
  matcher ??= build();
  const used = new WeakMap(); // scope element → Set of keys already linked there
  const perPage = new Map();  // key → how often it is linked on this page (at most PAGE_MAX)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue.trim().length > 2 && n.parentElement && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  let added = 0;
  for (const node of nodes) {
    const scope = node.parentElement.closest('.card, details, article, section') || root;
    if (!used.has(scope)) used.set(scope, new Set());
    const seen = used.get(scope);
    const text = node.nodeValue;
    matcher.re.lastIndex = 0;
    let m, last = 0, frag = null;
    while ((m = matcher.re.exec(text))) {
      const v = matcher.byWord.get(m[1]);
      if (!v || seen.has(v.key) || (perPage.get(v.key) || 0) >= PAGE_MAX) continue;
      seen.add(v.key); perPage.set(v.key, (perPage.get(v.key) || 0) + 1);
      frag ??= document.createDocumentFragment();
      frag.append(text.slice(last, m.index));
      const span = document.createElement('span');
      const known = isKnown(v.key);
      span.className = known ? 'term-dot known' : 'term-dot';
      span.dataset.tk = v.key;
      const [name, val] = v.attr.split('=');
      span.setAttribute(name, val.replace(/"/g, ''));
      span.setAttribute('role', 'button'); span.tabIndex = 0;
      span.textContent = m[1];
      frag.append(span); last = m.index + m[1].length; if (!known) added++;
    }
    if (frag) { frag.append(text.slice(last)); node.replaceWith(frag); }
  }
  return added;
}
