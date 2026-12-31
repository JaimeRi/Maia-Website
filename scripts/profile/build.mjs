// Builds the one-page recruiting profile PDF (A4) from the website's own data. Run: npm run profile
// Needs a Chromium browser (Brave, Chrome, Chromium). Set PROFILE_BROWSER to its command if it isn't found.
import { readFileSync, writeFileSync, mkdirSync, rmSync, statSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const b64 = (p) => readFileSync(resolve(root, p)).toString('base64');
const p = JSON.parse(read('src/data/profile.json'));
const stats = JSON.parse(read('src/data/stats.json'));
const media = JSON.parse(read('src/data/media.json'));
const out = resolve(root, 'public' + media.downloads.profile);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/** Text with every [PLACEHOLDER] shown as a grey box. */
const tx = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);
const find = (list, key) => list.find((s) => s.key === key).value;
const sk = (key) => find(stats.skills, key);
const bl = stats.bundesliga;

const csv = read('src/data/national-team.csv').trim().split(/\r?\n/).map((l) => l.split(','));
const national = csv.slice(1).map((r) => Object.fromEntries(csv[0].map((h, i) => [h, r[i]])));
const rate = (v) => (v ? v.replace(/^0\./, '.') : '–');
const cols = ['G', 'H', '2B', '3B', 'HR', 'RBI', 'AVG', 'SLG', 'OPS', 'SB'];

const font = (family, pkg, w) => `@font-face{font-family:"${family}";font-weight:${w};src:url(data:font/woff2;base64,${b64(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2`)}) format("woff2")}`;
const fonts = [400, 500, 600].map((w) => font('Inter', 'inter', w)).join('') + [600, 700].map((w) => font('Inter Tight', 'inter-tight', w)).join('');

const metric = (label, value) => `<div class="metric"><b>${tx(value)}</b><span>${esc(label)}</span></div>`;
const row = (label, value, href) => `<div class="row"><dt>${esc(label)}</dt><dd>${href ? link(href, value) : tx(value)}</dd></div>`;
const small = (label, value) => `<div><b>${tx(value)}</b><span>${esc(label)}</span></div>`;
const link = (url, text) => `<a href="${esc(url)}">${esc(text)}</a>`;

// Softball field, seen from above: the positions Maia plays are filled.
const field = `<svg viewBox="0 0 200 172" class="field" role="img" aria-label="Positions: catcher, third base, outfield">
  <path d="M100 150 L18 68 A116 116 0 0 1 182 68 Z" fill="#f5f5f7" stroke="#c7c7cc"/>
  <path d="M100 150 L62 112 L100 74 L138 112 Z" fill="#fff" stroke="#c7c7cc"/>
  <g fill="#fff" stroke="#86868b"><path d="M100 70l4 4-4 4-4-4zM138 108l4 4-4 4-4-4z"/></g>
  <g fill="#1d1d1f"><circle cx="48" cy="62" r="5"/><circle cx="100" cy="46" r="5"/><circle cx="152" cy="62" r="5"/><circle cx="62" cy="106" r="6"/></g>
  <circle cx="100" cy="152" r="9" fill="#f92b40"/>
  <g font-family="Inter" font-size="10.5" font-weight="600" fill="#1d1d1f"><text x="114" y="164">Catcher</text><text x="0" y="128">Third base</text><text x="100" y="26" text-anchor="middle">Outfield</text></g>
</svg>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Maia García Sacharow – Recruiting Profile</title><style>
${fonts}
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{width:210mm;height:297mm;display:grid;grid-template-columns:62mm 1fr;font:400 8.4pt/1.4 Inter,sans-serif;color:#1d1d1f;background:#fff;overflow:hidden}
a{color:#00707f;text-decoration:none}
.ph{display:inline-block;padding:.2mm 1.4mm;border-radius:1mm;background:#e3e3e8;color:#55555a;font:600 6.6pt/1.4 Inter,sans-serif;letter-spacing:0}
/* Rail */
.rail{background:#000;color:#f5f5f7;padding:11mm 8mm 9mm;display:flex;flex-direction:column}
.rail a{color:#5fcbda}
.rail .ph{background:#3a3a3d;color:#d2d2d7}
.face{width:46mm;height:46mm;border-radius:50%;display:block;object-fit:cover}
.credit{margin-top:2mm;font-size:6pt;color:#a1a1a6;text-align:center}
.metrics{margin-top:6mm}
.metric{padding:2.3mm 0;border-top:.25mm solid #333336}
.metric b{display:block;font:700 25pt/1 "Inter Tight";letter-spacing:-.02em;color:#f92b40}
.metric>span{display:block;margin-top:.8mm;color:#d2d2d7;font-size:7.6pt}
.pair{display:grid;grid-template-columns:1fr 1fr;border-top:.25mm solid #333336}
.pair .metric{border:0}.pair .metric b{font-size:11pt;line-height:1.35}
.rail dl{margin-top:1mm}
.rail .row{display:flex;justify-content:space-between;align-items:center;gap:2mm;padding:1.35mm 0;border-top:.25mm solid #333336}
.rail dt{color:#a1a1a6;font-size:7.6pt}.rail dd{font-weight:600;font-size:8.2pt;text-align:right}
.video{margin-top:auto;display:flex;gap:4mm;align-items:center;color:#f5f5f7!important}
.video svg{width:21mm;height:21mm;flex:none;background:#fff;border-radius:1.5mm}
.video b{display:block;font:600 11pt/1.2 "Inter Tight"}.video span{color:#a1a1a6;font-size:7pt}
.contact{margin-top:6mm!important}.contact .row{display:block;padding:1.2mm 0}.contact dd{text-align:left;font-size:8.6pt}
/* Sheet */
.sheet{padding:11mm 11mm 8mm 11mm;display:flex;flex-direction:column;justify-content:space-between}
h1{font:700 32pt/.98 "Inter Tight";letter-spacing:-.03em;color:#000}
.roles{margin-top:3mm;font-size:11pt;font-weight:500}
.lead{margin-top:2.2mm;padding-left:3mm;border-left:.6mm solid #f92b40;color:#424245;font-size:8.8pt}
.class{margin-top:3.4mm;display:flex;gap:2mm;align-items:center}
.class strong{background:#000;color:#fff;border-radius:9mm;padding:1.1mm 3.6mm;font-size:8.4pt;font-weight:600}
h2{font:700 13.5pt/1.1 "Inter Tight";letter-spacing:-.015em;color:#000}
.head{display:flex;justify-content:space-between;align-items:baseline;border-top:.5mm solid #000;padding-top:2mm}
.head span{font-size:7.4pt;color:#5a5a5f}
.big{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;margin-top:2.6mm}
.big b{display:block;font:700 28pt/1 "Inter Tight";letter-spacing:-.03em;color:#f92b40}
.big span,.line span{font-size:7.2pt;color:#5a5a5f}
.line{display:flex;justify-content:space-between;margin-top:2.6mm;padding-top:2mm;border-top:.25mm solid #d2d2d7}
.line b{display:block;font:600 12.5pt/1.15 "Inter Tight"}
.def{display:grid;grid-template-columns:repeat(5,auto);justify-content:space-between;align-items:end}
.def .ph{margin-bottom:.8mm}
.note{margin-top:2.2mm;font-size:7.6pt;color:#424245}
table{width:100%;border-collapse:collapse;margin-top:1.6mm;font-variant-numeric:tabular-nums}
th{font-size:7pt;font-weight:500;color:#5a5a5f;text-align:right;padding:.6mm 0}
td{text-align:right;padding:.9mm 0;border-top:.25mm solid #d2d2d7;font-size:8pt}
th:first-child,td:first-child{text-align:left}td:first-child{font-weight:600}
td.k{font-weight:600}
.path{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:3mm;position:relative;list-style:none}
.path:before{content:"";position:absolute;left:1mm;right:0;top:1mm;border-top:.3mm solid #86868b}
.path li{position:relative;padding-top:4mm;font-size:7.6pt;line-height:1.35}
.path li:before{content:"";position:absolute;left:0;top:0;width:2.1mm;height:2.1mm;background:#000;transform:rotate(45deg)}
.path li:last-child:before{background:#f92b40}
.path b{display:block;font:600 10pt/1.2 "Inter Tight"}
.two{display:grid;grid-template-columns:1fr 37mm;gap:6mm}
.facts .row{display:grid;grid-template-columns:24mm 1fr;padding:.75mm 0;font-size:8pt}
.facts dt{color:#5a5a5f}.facts dd{font-weight:500}.facts dl{margin-top:1.6mm}
.field{width:100%;margin-top:1mm;display:block}
.refs{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:1.8mm;font-size:7.6pt}
.refs .ph{margin-bottom:.6mm}
footer{border-top:.25mm solid #d2d2d7;padding-top:2mm;font-size:6.8pt;color:#5a5a5f;display:flex;justify-content:space-between;gap:4mm}
</style></head><body>
<aside class="rail">
  <img class="face" src="data:image/jpeg;base64,${b64('scripts/profile/face.jpg')}" alt="Maia García Sacharow, smiling">
  <p class="credit">${esc(p.photoCredit)}</p>
  <div class="metrics">
    ${metric('Pop time', sk('popTime'))}${metric('Throwing speed', sk('throwingSpeed'))}${metric('60-yard dash', sk('dash60'))}
    <div class="pair">${metric('Exit velocity', sk('exitVelocity'))}${metric('Home to first', sk('homeToFirst'))}</div>
    <p style="margin:0 0 2.4mm">${tx(p.metricsNote)}</p>
  </div>
  <dl>
    ${row('Bats / Throws', sk('batsThrows'))}${row('Height', sk('height'))}${row('Weight', sk('weight'))}${row('Birth year', sk('birthGraduation').split(' / ')[0])}
    ${p.rail.map((r) => row(r.label, r.value)).join('')}
  </dl>
  <dl class="contact">${p.contact.map((r) => row(r.label, r.value, r.href)).join('')}</dl>
  <a class="video" href="${esc(p.skillsVideo)}">${read('scripts/profile/skills-video-qr.svg')}<div><b>Skills video</b><span>Scan or click to watch</span></div></a>
</aside>
<main class="sheet">
  <header>
    <h1>Maia<br>García Sacharow</h1>
    <p class="roles">${esc(p.roles)}</p>
    <p class="lead">${esc(p.lead)}</p>
    <p class="class"><strong>Graduation year ${esc(sk('birthGraduation').split(' / ')[1])}</strong>${tx(p.status)}</p>
  </header>
  <section>
    <div class="head"><h2>Bundesliga 2026</h2><span>20 games in regular season</span></div>
    <div class="big">${[['AVG', 'avg'], ['OBP', 'obp'], ['OPS', 'ops'], ['Stolen bases', 'stolenBases']].map(([l, k]) => small(l, find(bl.offenseHighlights, k))).join('')}</div>
    <div class="line">${[['Runs', 'runs'], ['Hits', 'hits'], ['RBI', 'rbi'], ['Home runs', 'homeRuns'], ['Doubles', 'doubles'], ['Triples', 'triples'], ['SLG', 'slg']].map(([l, k]) => small(l, find(bl.offense, k))).join('')}</div>
    <div class="line def">${small('Fielding', find(bl.defense, 'fielding'))}${small('Passed balls', find(bl.defense, 'passedBalls'))}${small('Runners caught stealing', find(bl.defense, 'runnersCaught'))}${small('Stolen bases allowed', find(bl.defense, 'stolenBasesAllowed'))}${small('Caught-stealing rate', find(bl.defense, 'caughtStealingRate'))}</div>
    <p class="note"><b>2025, Berlin Ravens:</b> ${tx(p.season2025)}</p>
  </section>
  <section>
    <div class="head"><h2>German National Team</h2><span>European Championships</span></div>
    <table><thead><tr><th>Tournament</th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>
    ${national.map((n) => `<tr><td>${esc(n.Year)} ${esc(n.Tournament.replace(/ Women’s Softball European Championship| European Championship/, ''))}</td>${cols.map((c) => `<td${c === 'AVG' || c === 'OPS' ? ' class="k"' : ''}>${['AVG', 'SLG', 'OPS'].includes(c) ? rate(n[c]) : n[c] || '–'}</td>`).join('')}</tr>`).join('')}
    </tbody></table>
  </section>
  <section>
    <div class="head"><h2>Career</h2></div>
    <ol class="path">${p.path.map((s) => `<li><b>${esc(s.when)}</b>${esc(s.what)}</li>`).join('')}</ol>
    <p class="note">${esc(p.alsoPlayed)} ${tx(p.honours)}</p>
  </section>
  <div class="two">
    <section class="facts"><div class="head"><h2>School</h2></div><dl>${p.academics.map((r) => row(r.label, r.value)).join('')}</dl></section>
    <section><div class="head"><h2>Positions</h2></div>${field}</section>
  </div>
  <section>
    <div class="head"><h2>References</h2></div>
    <div class="refs">${p.references.map((r) => `<div><b>${esc(r.name)}</b><br>${esc(r.role)}<br>${link('mailto:' + r.email, r.email)}</div>`).join('')}</div>
  </section>
  <footer><span>Official stats: ${link(media.officialStatsUrl, 'Bundesliga Nord')} · ${link(media.careerStatsUrl, 'Career')} · ${link(media.nationalStatsUrl, 'WBSC Europe')}</span><span>${esc(p.asOf)}</span></footer>
</main></body></html>`;

const work = resolve(root, 'node_modules/.profile');
mkdirSync(work, { recursive: true });
const page = resolve(work, 'profile.html');
const tmpPdf = resolve(work, 'profile.pdf');
rmSync(tmpPdf, { force: true });
writeFileSync(page, html);

// Drives the browser over its debugging port: load the page, wait for the fonts, print, close.
async function print(browser) {
  const child = spawn(browser, ['--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${resolve(work, 'browser')}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((ok) => {
    let log = '';
    child.on('error', () => ok(null));
    child.on('exit', () => ok(null));
    child.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
    setTimeout(() => ok(null), 20000).unref();
  });
  if (!wsUrl) { child.kill(); return false; }
  const ws = new WebSocket(wsUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0;
  const waiting = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); const w = waiting.get(m.id); if (w) { waiting.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
    waiting.set(++id, [ok, no]);
    setTimeout(() => no(new Error(`${method} took too long`)), 20000).unref();
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html }, sessionId);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode()))).then(() => 1)', awaitPromise: true }, sessionId);
    // Text that runs past the page would be cut off without a word, so check it.
    const { result } = await send('Runtime.evaluate', { expression: '[...document.querySelectorAll(".rail,.sheet")].map((e) => e.scrollHeight - e.clientHeight + "/" + (e.scrollWidth - e.clientWidth)).join(" ")', returnByValue: true }, sessionId);
    console.log('Overflow (height/width px, 0 = fits):', result.value);
    const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, generateTaggedPDF: true }, sessionId);
    writeFileSync(tmpPdf, Buffer.from(data, 'base64'));
  } finally {
    await send('Browser.close').catch(() => child.kill());
    ws.close();
  }
  return true;
}
const browsers = [process.env.PROFILE_BROWSER, 'google-chrome', 'chromium', 'chromium-browser', 'brave', 'brave-browser'].filter(Boolean);
for (const browser of browsers) if (await print(browser)) break;
if (!existsSync(tmpPdf)) throw new Error('No PDF was made. Install Chrome, Chromium or Brave, or set PROFILE_BROWSER.');
writeFileSync(out, readFileSync(tmpPdf));
const open = (html.replace(/<style>[\s\S]*?<\/style>/, '').match(/<span class="ph">/g) || []).length;
console.log(`${out} (${Math.round(statSync(out).size / 1024)} KB), ${open} placeholders left`);
