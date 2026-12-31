/* The live database is the whole point of this map: the page renders the bundled data.json, then
 * merges database rows over it by id and appends ids the bundle does not have. Nothing tested it.
 * The other suites intercept data.json, which exercises the bundle path only, so a defect in
 * applyLive could not fail any check — and one did sit there: the two counters beside the layer
 * checkboxes were written once at init, so an event arriving only as a live row was drawn on the
 * map and missing from the counts. This drives the real page with window.claude stubbed.
 *
 * The stub is faithful to runtime contract 0.2.110: claude.use(name) returns a PROMISE resolving
 * to the namespace, or to null for a capability the page does not have. A stub that returns a
 * bare null makes the page die at .then of null and render "Could not load map data", which looks
 * exactly like a severe bug and is not one. If this test starts failing that way, check the
 * contract before believing it. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const D3 = fs.readFileSync(path.join(ROOT, 'node_modules', 'd3', 'dist', 'd3.min.js'), 'utf8');
const BASE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data.json'), 'utf8'));

(async () => {
  /* An id the bundle really has, so the override half is not vacuous, and one it really has not. */
  const known = BASE.outbreaks.find(e => e.type === 'human' && e.cases != null);
  if (!known) { console.log('FAIL  no bundled human event with a case count to override'); process.exit(1); }
  const APPEND_ID = 'zz-live-append';
  if (BASE.outbreaks.some(e => e.id === APPEND_ID)) {
    console.log('FAIL  the append fixture id is in the bundle, so the append check proves nothing');
    process.exit(1);
  }

  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.route('**/d3.min.js', r => r.fulfill({ contentType: 'application/javascript', body: D3 }));

  await p.addInitScript(({ tmpl, appendId }) => {
    const events = [
      Object.assign({}, tmpl, { cases: 999999, deaths: 1 }),
      { id: appendId, g: 'niv', p: 'Test virus', place: 'Nowhere', country: 'India',
        lat: 20.0, lon: 78.0, cases: 7, deaths: 1, start: '2026-12', end: null, type: 'human',
        active: true, route: 'Unconfirmed', rt: 'unk', host: 'test',
        note: 'Synthetic row used only by the live-merge test.', src: 'test fixture' }
    ];
    const snap = docs => ({ docs: docs.map(d => ({ data: () => d })) });
    window.claude = {
      use: function (cap) {
        if (cap !== 'db') return Promise.resolve(null);
        return Promise.resolve({
          collection: function (name) {
            return { onSnapshot: function (cb) {
              setTimeout(function () { cb(snap(name === 'events' ? events : [])); }, 0);
            } };
          },
          doc: function (pathname) {
            return { onSnapshot: function (cb) {
              setTimeout(function () {
                cb(pathname === 'meta/status'
                  ? { exists: true, data: () => ({ updated: '2026-12-26', asof: '2026-12-18', note: 'test fixture' }) }
                  : { exists: false, data: () => null });
              }, 0);
            } };
          }
        });
      }
    };
  }, { tmpl: known, appendId: APPEND_ID });

  await p.goto((process.env.SITE_URL || 'http://localhost:8977/') + 'index.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1800);

  let bad = 0;
  const r = await p.evaluate(id => ({
    human: (document.getElementById('c-human') || {}).textContent,
    res: (document.getElementById('c-res') || {}).textContent,
    markers: document.querySelectorAll('g.evt').length,
    /* markers carry no id attribute: the event is d3-bound to the node */
    appended: Array.prototype.some.call(document.querySelectorAll('g.evt'),
      function(n){ return n.__data__ && n.__data__.id === id; }),
    chip: (document.getElementById('asof-txt') || {}).textContent || '',
    liveClass: !!(document.getElementById('asof-txt') || {}).parentNode &&
               document.getElementById('asof-txt').parentNode.classList.contains('live')
  }), APPEND_ID);

  const bundledHuman = BASE.outbreaks.filter(e => e.type === 'human').length;
  const bundledRes = BASE.outbreaks.filter(e => e.type !== 'human').length;

  /* Read the override back off the page rather than out of the stub. */
  const shown = await p.evaluate(async id => {
    document.getElementById('btn-table').click();
    await new Promise(r => setTimeout(r, 400));
    const row = document.querySelector('tr.t-row[data-id="' + id + '"]');
    if (!row) return null;
    row.click();
    await new Promise(r => setTimeout(r, 400));
    const d = document.getElementById('detail');
    return d ? d.textContent.replace(/\s+/g, ' ') : null;
  }, known.id);

  const checks = [
    ['an unknown id is appended and drawn', r.appended === true],
    ['the human counter counts the appended row: bundle + 1', Number(r.human) === bundledHuman + 1],
    ['the non-human counter is unchanged', Number(r.res) === bundledRes],
    ['a marker is drawn for every event', r.markers >= bundledHuman + bundledRes + 1],
    ['an override on a known id reaches the panel', !!shown && /999,?999/.test(shown)],
    ['the chip switches to live', r.liveClass === true],
    ['the chip shows the as-of date from meta/status', /2026-12-18/.test(r.chip)],
    ['the chip shows the checked date from meta/status', /2026-12-26/.test(r.chip)]
  ];
  for (const [name, ok] of checks) { if (!ok) bad++; console.log((ok ? 'ok    ' : 'FAIL  ') + name); }
  console.log('      chip: ' + JSON.stringify(r.chip) + ' | markers: ' + r.markers +
              ' | counters: ' + r.human + ' human, ' + r.res + ' other');

  if (errs.length) { bad++; console.log('FAIL  console or page errors:'); errs.forEach(e => console.log('      ' + e)); }
  else console.log('ok    no console or page errors');

  await b.close();
  console.log('LIVETEST: ' + (bad ? 'FAIL' : 'PASS'));
  process.exit(bad ? 1 : 0);
})();
