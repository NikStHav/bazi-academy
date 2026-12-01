// Share a chart as a PNG image via the native share sheet (or Web Share / download in a browser).
import { STEMS, BRANCHES, ELEMENTS, TEN_GODS } from './data.js';
import { tenGod, PILLAR_KEYS, PILLAR_LABEL } from './bazi.js';
import { plugin } from './cap.js';
import { t } from './i18n.js';

const COLORS = ['#3f9d5a', '#e0503c', '#c08a3e', '#8f9aa8', '#3b78c4'];
const SERIF = '"Noto Serif CJK SC","Noto Serif SC","Songti SC","Source Han Serif SC","WenQuanYi Zen Hei",serif';
const SANS = 'system-ui,-apple-system,Roboto,"Segoe UI",sans-serif';

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }

export function renderChartImage(chart, name) {
  const W = 1080, H = 1350;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#faf6ef'; ctx.fillRect(0, 0, W, H);
  // header
  const g = ctx.createLinearGradient(0, 0, W, 260); g.addColorStop(0, '#7a2e2e'); g.addColorStop(1, '#4a1c1c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 260);
  ctx.fillStyle = '#e9c46a'; ctx.font = `600 34px ${SANS}`; ctx.textAlign = 'left'; ctx.fillText(t('MY BAZI CHART · 八字'), 70, 90);
  ctx.fillStyle = '#fff'; ctx.font = `700 72px ${SANS}`; ctx.fillText((name || t('My chart')).slice(0, 22), 70, 180);
  const i = chart.input;
  ctx.fillStyle = '#f6e6dc'; ctx.font = `400 30px ${SANS}`;
  ctx.fillText(`${i.year}-${String(i.month).padStart(2, '0')}-${String(i.day).padStart(2, '0')}`, 70, 230);
  // pillars
  const colW = 220, gap = 26, x0 = (W - (4 * colW + 3 * gap)) / 2, dm = chart.dayMaster;
  PILLAR_KEYS.forEach((k, n) => {
    const p = chart.pillars[k]; const x = x0 + n * (colW + gap);
    ctx.textAlign = 'center'; ctx.fillStyle = '#6f655c'; ctx.font = `600 28px ${SANS}`; ctx.fillText(PILLAR_LABEL[k].toUpperCase(), x + colW / 2, 340);
    ctx.fillStyle = '#7a2e2e'; ctx.font = `600 26px ${SANS}`;
    ctx.fillText(!p ? '' : k === 'day' ? t('Day Master') : TEN_GODS[tenGod(dm, p.stem)].name, x + colW / 2, 382);
    if (!p) { ctx.fillStyle = '#e4d9c8'; rr(ctx, x, 410, colW, 500, 28); ctx.fillStyle = '#6f655c'; ctx.font = `400 30px ${SANS}`; ctx.fillText(t('unknown'), x + colW / 2, 670); return; }
    [[p.stem, STEMS[p.stem], STEMS[p.stem].py, 410], [p.branch, BRANCHES[p.branch], BRANCHES[p.branch].animal, 670]].forEach(([, c, sub, y]) => {
      ctx.fillStyle = COLORS[c.el]; rr(ctx, x, y, colW, 240, 28);
      ctx.fillStyle = '#fff'; ctx.font = `700 140px ${SERIF}`; ctx.fillText(c.zh, x + colW / 2, y + 160);
      ctx.font = `500 30px ${SANS}`; ctx.fillText(sub, x + colW / 2, y + 212);
    });
    if (k === 'day') { ctx.strokeStyle = '#c9962b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(x - 8, 402, colW + 16, 256, 32); ctx.stroke(); }
  });
  // day master + elements
  const s = STEMS[dm];
  ctx.textAlign = 'left'; ctx.fillStyle = '#2b2420'; ctx.font = `700 40px ${SANS}`;
  ctx.fillText(`${t('Day Master:')} ${s.zh} ${s.py} – ${t(s.yang ? 'Yang {el}' : 'Yin {el}', { el: ELEMENTS[s.el].name })}`, 70, 1000);
  ctx.fillStyle = '#6f655c'; ctx.font = `400 30px ${SANS}`; ctx.fillText(s.image, 70, 1046);
  let bx = 70; const bw = W - 140;
  chart.elements.forEach((e) => { const w = (bw * e.pct) / 100; ctx.fillStyle = COLORS[e.el]; ctx.fillRect(bx, 1090, w, 34); bx += w; });
  ctx.font = `600 26px ${SANS}`;
  chart.elements.forEach((e, n) => { ctx.fillStyle = COLORS[e.el]; ctx.fillText(`${ELEMENTS[e.el].zh} ${ELEMENTS[e.el].name} ${e.pct}%`, 70 + n * 194, 1166); });
  // footer
  footer(ctx, W, H);
  return cv;
}
export const SITE_URL = 'baziacademy.app';
function footer(ctx, W, H) {
  ctx.fillStyle = '#7a2e2e'; ctx.fillRect(0, H - 130, W, 130);
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `600 32px ${SANS}`; ctx.fillText(t('Made with BaZi Academy – learn the Four Pillars'), W / 2, H - 76);
  ctx.fillStyle = '#e9c46a'; ctx.font = `700 34px ${SANS}`; ctx.fillText(SITE_URL, W / 2, H - 30);
}
/** Wraps `text` into lines of at most `maxW` pixels; draws them from (x, y) and returns the y after the last line. */
function wrap(ctx, text, x, y, maxW, lh, maxLines = 99) {
  const words = String(text).split(/\s+/); let line = '', n = 0;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { if (++n > maxLines) return y; ctx.fillText(line, x, y); y += lh; line = w; } else line = test;
  }
  if (line && n < maxLines) { ctx.fillText(line, x, y); y += lh; }
  return y;
}

/** The day card as an image: date, day pillar, stars, theme, good for / better avoid, lucky hours. */
export function renderDayImage(d) {
  const W = 1080, H = 1350;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#faf6ef'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, W, 300); g.addColorStop(0, '#7a2e2e'); g.addColorStop(1, '#4a1c1c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 300);
  ctx.textAlign = 'left'; ctx.fillStyle = '#e9c46a'; ctx.font = `600 34px ${SANS}`; ctx.fillText(t('MY DAY CARD · 今日'), 70, 90);
  ctx.fillStyle = '#fff'; ctx.font = `700 54px ${SANS}`; ctx.fillText(d.date, 70, 165);
  ctx.font = `400 34px ${SANS}`; ctx.fillStyle = '#f3e6d8'; ctx.fillText(d.sub, 70, 222);
  ctx.textAlign = 'right'; ctx.fillStyle = COLORS[d.el]; ctx.font = `700 150px ${SERIF}`; ctx.fillText(d.zh, W - 70, 230);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#c9962b'; ctx.font = `400 64px ${SANS}`; ctx.fillText(d.stars, 70, 400);
  const starsW = ctx.measureText(d.stars).width;
  ctx.fillStyle = '#2b2420'; ctx.font = `700 40px ${SANS}`; ctx.fillText(d.label, 70 + starsW + 30, 395);
  ctx.font = `700 50px ${SANS}`; let y = wrap(ctx, d.title, 70, 500, W - 140, 60, 2);
  ctx.fillStyle = '#4a403a'; ctx.font = `400 34px ${SANS}`; y = wrap(ctx, d.text, 70, y + 10, W - 140, 46, 4);
  y += 30; const colW = (W - 160) / 2;
  const list = (title, items, x) => { let yy = y; ctx.fillStyle = '#2b2420'; ctx.font = `700 34px ${SANS}`; ctx.fillText(title, x, yy); yy += 52;
    ctx.font = `400 31px ${SANS}`; ctx.fillStyle = '#4a403a'; for (const it of items.slice(0, 3)) yy = wrap(ctx, '• ' + it, x, yy, colW, 42, 2); return yy; };
  y = Math.max(list('✅ ' + d.goodH, d.good, 70), list('⚠️ ' + d.avoidH, d.avoid, 90 + colW)) + 20;
  if (d.extra) { ctx.fillStyle = '#7a2e2e'; ctx.font = `600 32px ${SANS}`; wrap(ctx, d.extra, 70, Math.min(y + 20, H - 200), W - 140, 44, 2); }
  footer(ctx, W, H);
  return cv;
}
async function shareCanvas(cv, filename, title, text) {
  const dataUrl = cv.toDataURL('image/png');
  const FS = plugin('Filesystem'), Share = plugin('Share');
  if (FS && Share) {
    const { uri } = await FS.writeFile({ path: filename, data: dataUrl.split(',')[1], directory: 'CACHE' });
    await Share.share({ title, text, files: [uri], dialogTitle: title }).catch(() => {});
    return 'shared';
  }
  const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
  const file = new File([blob], filename, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title, text }).catch(() => {}); return 'shared'; }
  const a = document.createElement('a'); a.href = dataUrl; a.download = filename; a.click();
  return 'downloaded';
}
export const shareDay = (d) => shareCanvas(renderDayImage(d), 'bazi-day-card.png', t('My BaZi day card'), `${t('My day card – made with BaZi Academy')} https://${SITE_URL}`);

export const shareChart = (chart, name) => shareCanvas(renderChartImage(chart, name), 'bazi-chart.png', t('My BaZi chart'), `${t('My BaZi chart – made with BaZi Academy')} https://${SITE_URL}`);

/** Save/share a text file (backup). Native: share sheet; browser: download. */
export async function shareTextFile(filename, text, mime = 'application/json') {
  const FS = plugin('Filesystem'), Share = plugin('Share');
  if (FS && Share) {
    const { uri } = await FS.writeFile({ path: filename, data: text, directory: 'CACHE', encoding: 'utf8' });
    await Share.share({ title: filename, files: [uri], dialogTitle: t('Save your backup') }).catch(() => {});
    return 'shared';
  }
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
