/* Test 23 - the surveillance layer ("Who has looked").
 *
 * This layer's whole job is to stop a blank space reading as an empty space, so the things worth
 * proving are the ones that would turn it back into a false claim:
 *   - the counts in the rail are the cells, not a number typed beside them;
 *   - "no survey found" is never rendered as "no virus here";
 *   - a live database detection moves a cell INTO detected and out of unknown, with no republish;
 *   - a reservoir record named "<virus> (antibodies only)" - a form this dataset already uses in
 *     the lyssavirus group - does NOT make the watchlist say "never recorded in a person anywhere"
 *     about a virus that has killed hundreds. That one is a regression guard: it was a live bug
 *     until virusOf() was taught to strip both suffixes.
 *
 * Drives the real page with an intercepted data.json. No fixture files, no second server. */
const { chromium } = require('playwright');
const fs = require('fs');
const D3 = fs.readFileSync(require('path').join(__dirname,'..','node_modules','d3','dist','d3.min.js'),'utf8');
const BASE = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data.json'),'utf8'));

/* Every state the layer can produce. `related` joined on 1 Jan 2027 with the henipavirus
   block. The assertion below checks this list against the build's own counts, so a state added
   to the builder without being added here fails rather than slipping past the arithmetic. */
const STATES = ['detected', 'related', 'serologic', 'surveyed', 'pooled', 'unknown'];

function launch(doctored) {
  return (async () => {
    const b = await chromium.launch();
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errs = [];
    p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.route('**/d3.min.js', r => r.fulfill({ contentType: 'application/javascript', body: D3 }));
    if (doctored)
      await p.route('**/data.json', r => r.fulfill({ contentType: 'application/json',
        body: JSON.stringify(doctored) }));
    await p.goto((process.env.SITE_URL || 'http://localhost:8977/') + 'index.html', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1600);
    return { b, p, errs };
  })();
}

(async () => {
  let bad = 0;
  const S = BASE.surveillance;
  const say = (ok, msg) => { if (!ok) bad++; console.log((ok ? 'ok  ' : 'FAIL') + '  ' + msg); };

  /* ---------- 1. the build's own arithmetic ---------- */
  say(!!S && Array.isArray(S.blocks) && S.blocks.length > 0, 'data.json carries a surveillance layer');

  /* the builder's counts object must name exactly the states this test knows about */
  const countKeys = S.blocks.length
    ? Object.keys(S.blocks[0].counts).filter(k => k !== 'total').sort() : [];
  say(countKeys.join(',') === STATES.slice().sort().join(','),
      'the test knows every state the builder counts (' + countKeys.join(', ') + ')');
  let arith = true, detail = [];
  S.blocks.forEach(b => {
    const n = {};
    STATES.forEach(st => { n[st] = b.cells.filter(c => c.state === st).length; });
    const sum = STATES.reduce((a, st) => a + n[st], 0);
    if (sum !== b.cells.length || b.counts.total !== b.cells.length) arith = false;
    STATES.forEach(st => { if (b.counts[st] !== n[st]) arith = false; });
    /* every curated cell must name its source - an uncited survey is an assertion */
    b.cells.forEach(c => {
      if (c.state !== 'detected' && c.state !== 'unknown' && !c.src) arith = false;
    });
    detail.push(b.virus + ' ' + b.counts.detected + '/' + b.counts.total);
  });
  say(arith, 'counts match the cells and every curated cell cites a source | ' + detail.join(', '));

  /* ---------- 2. the rail ---------- */
  let { b, p, errs } = await launch(null);
  const head = await p.evaluate(() =>
    document.getElementById('surv-head').textContent.replace(/\s+/g, ' ').trim());
  const tot = S.blocks.reduce((a, x) => a + x.counts.unknown, 0);
  const totAll = S.blocks.reduce((a, x) => a + x.counts.total, 0);
  say(head.indexOf(String(tot)) >= 0 && head.indexOf(String(totAll)) >= 0,
      'header states both totals (' + tot + ' of ' + totAll + ')');

  const rows = await p.evaluate(() => Array.from(document.querySelectorAll('#surv-sum .sv-row'))
    .map(r => ({
      txt: r.textContent.replace(/\s+/g, ' ').trim(),
      segs: Array.from(r.querySelectorAll('.sv-bar i')).map(i => i.getAttribute('title')),
      aria: r.querySelector('.sv-bar').getAttribute('aria-label')
    })));
  say(rows.length === S.blocks.length, 'one rail row per virus (' + rows.length + ')');

  /* every segment must also be readable without colour: a title, and an aria-label on the bar */
  const labelled = rows.every(r => r.segs.every(t => t && /^\d+ /.test(t)) && r.aria && r.aria.length > 10);
  say(labelled, 'every bar segment is labelled in text and the bar carries an aria-label');

  /* every curated country is NAMED, not just counted - most have no event to click */
  const named = S.blocks.every((bk, i) => bk.cells
    .filter(c => c.state !== 'detected' && c.state !== 'unknown')
    .every(c => rows[i].txt.indexOf(c.country) >= 0));
  say(named, 'every surveyed / antibody-only / pooled country is named in its row');

  /* ---------- 3. the Ebola virus row, which is the layer's point ---------- */
  const ebo = S.blocks.filter(x => x.virus.indexOf('Ebola') === 0)[0];
  const eboRow = rows[S.blocks.indexOf(ebo)];
  say(ebo && ebo.counts.detected === 0 && /never been isolated from a bat/.test(ebo.note || ''),
      'Ebola virus: 0 of ' + (ebo ? ebo.counts.total : '?') + ' detected, and the virus-level note says why');
  say(eboRow && eboRow.txt.indexOf('never been isolated') >= 0,
      'that note is rendered, not just stored');

  /* ---------- 3b. the Hendra row, which is the layer's point from the other end ----------
     Ebola is "looked everywhere, found nothing". Hendra is the opposite and the only one of its
     kind here: every country in its range has been looked at, so it has no blank cell at all.
     It is also the first virus detected in exactly one country, which used to render as
     "One of the 1 countries of 3". */
  const hev = S.blocks.filter(x => x.virus === 'Hendra virus')[0];
  say(hev && hev.counts.unknown === 0 && hev.counts.total === 3 && hev.counts.detected === 1,
      'Hendra virus: every country in range looked at, none blank (' +
      (hev ? hev.counts.detected + ' found, ' + hev.counts.serologic + ' antibody-only' : '?') + ')');
  const hevRow = hev ? rows[S.blocks.indexOf(hev)] : null;
  say(hevRow && hevRow.txt.indexOf('Papua New Guinea') >= 0 && hevRow.txt.indexOf('Indonesia') >= 0,
      'both antibody-only countries are named in the Hendra row');
  const auSub = await p.evaluate(() => {
    document.getElementById('btn-table').click();
    const tr = document.querySelector('tr.t-row[data-id="niv-au-2009"]');
    if (!tr) return null;
    tr.click();
    const el = Array.from(document.querySelectorAll('#detail .d-season'))
      .filter(x => x.querySelector('.lab').textContent === 'Who has looked')[0];
    return el ? el.querySelector('.sub').textContent.replace(/\s+/g, ' ') : null;
  });
  say(auSub && /The only country of 3/.test(auSub) && !/1 countries/.test(auSub),
      'a single detected country reads as "the only country of 3", not "1 countries"');

  /* ---------- 4. the detail block ---------- */
  /* a country in range that nobody has sampled */
  const unkCell = (() => {
    for (const bk of S.blocks) for (const c of bk.cells)
      if (c.state === 'unknown') {
        const ev = BASE.outbreaks.filter(e => e.country === c.country && e.type !== 'context' &&
          String(e.p).replace(/\s*\((?:in bats|in horses|antibodies only)\)\s*$/, '').trim() === bk.virus)[0];
        if (ev) return { virus: bk.virus, country: c.country, id: ev.id };
      }
    return null;
  })();
  if (!unkCell) { say(false, 'no event found in an unsurveyed country to test with'); }
  else {
    const got = await p.evaluate((id) => {
      document.getElementById('btn-table').click();
      const tr = document.querySelector('tr.t-row[data-id="' + id + '"]');
      if (!tr) return { missing: true };
      tr.click();
      const blocks = Array.from(document.querySelectorAll('#detail .d-season'));
      const mine = blocks.filter(x => x.querySelector('.lab').textContent === 'Who has looked')[0];
      return mine ? { head: mine.querySelector('.head').textContent,
                      sub: mine.querySelector('.sub').textContent } : { none: true };
    }, unkCell.id);
    const ok = !got.missing && !got.none &&
      /Nobody has looked in/.test(got.head) &&
      /absence of a search/i.test(got.sub) &&
      !/no .*virus|free of/i.test(got.head);
    say(ok, unkCell.country + ' / ' + unkCell.virus + ' says nobody looked, not that nothing is there: ' +
        JSON.stringify(got).slice(0, 170));
  }

  /* a detection shows the denominator rather than repeating what the map already shouts */
  const detEv = BASE.outbreaks.filter(e => e.id === 'mbg-ug-res')[0];
  if (detEv) {
    const got = await p.evaluate(() => {
      document.getElementById('btn-table').click();
      const tr = document.querySelector('tr.t-row[data-id="mbg-ug-res"]');
      if (!tr) return { missing: true };
      tr.click();
      const mine = Array.from(document.querySelectorAll('#detail .d-season'))
        .filter(x => x.querySelector('.lab').textContent === 'Who has looked')[0];
      return mine ? { head: mine.querySelector('.head').textContent,
                      sub: mine.querySelector('.sub').textContent } : { none: true };
    });
    say(!got.missing && !got.none && /found/.test(got.head) && /countries/.test(got.sub),
        'a detection names how many of the range has been searched: ' + JSON.stringify(got).slice(0, 150));
  }
  say(errs.length === 0, 'no console errors on the undoctored page' + (errs.length ? ': ' + errs[0] : ''));
  await b.close();

  /* ---------- 5. live guard: a database detection moves a cell with no republish ---------- */
  const target = (() => {
    for (const bk of S.blocks) for (const c of bk.cells)
      if (c.state === 'unknown') return { virus: bk.virus, country: c.country, i: S.blocks.indexOf(bk) };
    return null;
  })();
  {
    const d = JSON.parse(JSON.stringify(BASE));
    const tmpl = d.outbreaks.filter(e => e.id === 'mbg-ug-res')[0];
    d.outbreaks.push(Object.assign({}, tmpl, {
      id: 'zz-surv-live', p: target.virus + ' (in bats)', country: target.country,
      place: 'Test locality', lat: 1, lon: 1, type: 'reservoir', cases: null, deaths: null,
      note: 'Synthetic row used only by the surveillance test.', src: 'test fixture' }));
    const r = await launch(d);
    const after = await r.p.evaluate((i) => {
      const row = document.querySelectorAll('#surv-sum .sv-row')[i];
      return { txt: row.textContent.replace(/\s+/g, ' ').trim(),
               segs: Array.from(row.querySelectorAll('.sv-bar i')).map(x => x.getAttribute('title')) };
    }, target.i);
    const was = S.blocks[target.i].counts;
    const wantDet = was.detected + 1, wantUnk = was.unknown - 1;
    const ok = after.segs.some(t => t === wantDet + ' found in bats here') &&
               (wantUnk === 0 || after.segs.some(t => t === wantUnk + ' no survey found'));
    say(ok, 'a live detection in ' + target.country + ' moves it out of "no survey found" ' +
        '(' + was.detected + '→' + wantDet + ' found, ' + was.unknown + '→' + wantUnk +
        ' unsearched): ' + after.segs.join(' | '));
    say(r.errs.length === 0, 'no console errors with a live row' + (r.errs.length ? ': ' + r.errs[0] : ''));
    await r.b.close();
  }

  /* ---------- 6. regression: "(antibodies only)" must not read as "never seen in a person" ----- */
  {
    const d = JSON.parse(JSON.stringify(BASE));
    const tmpl = d.outbreaks.filter(e => e.id === 'mbg-ug-res')[0];
    /* Pakistan is in the mapped Nipah reservoir range, has no human Nipah case on this map, and
     * no detection - exactly the shape that would trip the bug. */
    d.outbreaks.push(Object.assign({}, tmpl, {
      id: 'zz-surv-sero', g: 'niv', p: 'Nipah virus (antibodies only)', country: 'Pakistan',
      place: 'Test locality', lat: 30, lon: 70, type: 'reservoir', cases: null, deaths: null,
      note: 'Synthetic row used only by the surveillance test.', src: 'test fixture' }));
    /* the watchlist is built at build time, so give it the row it would have had */
    d.watch.rows.push({ g: 'niv', country: 'Pakistan', virus: 'Nipah virus', neverHuman: true,
      dets: ['zz-surv-sero'], host: 'test', since: '2020', forest: null, nearest: null });
    const r = await launch(d);
    const got = await r.p.evaluate(() => {
      const rows = Array.from(document.querySelectorAll('#watch-sum .wl-row'))
        .map(x => x.textContent.replace(/\s+/g, ' ').trim());
      return { rows: rows.filter(t => t.indexOf('Pakistan') === 0) };
    });
    /* The row may legitimately appear (Pakistan has no human Nipah case on this map), but it must
     * NOT claim the virus has never been seen in a person: Nipah has killed hundreds. */
    const lies = got.rows.some(t => /never recorded in a person anywhere/.test(t));
    say(!lies, 'an "(antibodies only)" record does not make the watchlist say Nipah was never seen ' +
        'in a person: ' + JSON.stringify(got.rows).slice(0, 150));
    await r.b.close();
  }

  /* ---------- 7. regression: an antibody-only record must not render as a DETECTION ----------
   * The build has skipped these since 29 Dec 2026, but the page derives detections again from
   * whatever it is holding, and that copy of the guard was missing. It was invisible until the
   * henipavirus block put two antibody-only records inside the layer's universe, whereupon
   * Cameroon and Eq. Guinea printed "found in bats here" off records whose own titles say
   * "antibodies only". This asserts the page agrees with the build, and fails if the fixture
   * it depends on stops existing. */
  {
    const universe = {};
    BASE.surveillance.blocks.forEach(bk => { universe[bk.virus] = 1; });
    const strip = v => String(v).replace(/\s*\((?:in bats|in horses|antibodies only)\)\s*$/, '').trim();
    const abOnly = BASE.outbreaks.filter(e => e.type === 'reservoir' &&
      /\(antibodies only\)\s*$/.test(String(e.p)) && universe[strip(e.p)]);
    say(abOnly.length > 0, 'there is an antibody-only record inside the layer\'s universe to test ' +
        'with (' + abOnly.map(e => e.id).join(', ') + ')');

    if (abOnly.length) {
      /* The invariant, stated exactly: with no live rows injected, the page must render the same
       * state for every cell as the build computed. The missing guard broke it by UPGRADING two
       * curated `serologic` cells to `detected`. Madagascar shows why the check cannot simply
       * demand that every antibody-only country reads "antibody only": that country also holds a
       * sequenced genome, so its cell is a detection on other evidence and the build says so. */
      const r = await launch(null);
      /* read off the rendered bar: each segment's title is "<n> <label>" */
      const LABEL = { detected:'found in bats here', related:'a relative, not this virus',
                      serologic:'antibody only', surveyed:'looked, found none',
                      pooled:'looked, result pooled', unknown:'no survey found' };
      say(STATES.every(st => LABEL[st]), 'the test has a rendered label for every state');
      const pageRows = await r.p.evaluate(() =>
        Array.from(document.querySelectorAll('#surv-sum .sv-row')).map(x => ({
          virus: (x.querySelector('.who') || {}).textContent,
          segs: Array.from(x.querySelectorAll('.sv-bar i')).map(i => i.getAttribute('title'))
        })));
      const mismatch = BASE.surveillance.blocks.map(b => {
        const got = pageRows.filter(x => x.virus === b.virus)[0];
        if (!got) return b.virus + ': missing from the page';
        const diff = STATES.filter(st => {
          /* a zero-count state draws no segment, which is the same statement as "0" */
          const seg = got.segs.filter(t => t === b.counts[st] + ' ' + LABEL[st]);
          return b.counts[st] === 0 ? got.segs.some(t => new RegExp(' ' + LABEL[st] + '$').test(t))
                                    : seg.length !== 1;
        });
        return diff.length ? b.virus + ': ' + diff.map(st =>
          st + ' should be ' + b.counts[st]).join(', ') + ' | drawn: ' + got.segs.join(' / ') : '';
      }).filter(Boolean);
      say(mismatch.length === 0, 'with no live rows the page renders the build\'s own states, so ' +
          'an antibody-only record cannot upgrade a cell to a detection' +
          (mismatch.length ? ' | ' + mismatch.join(' ; ') : ''));
      say(r.errs.length === 0, 'no console errors on the henipavirus block' +
          (r.errs.length ? ': ' + r.errs[0] : ''));
      await r.b.close();
    }
  }

  console.log(bad ? 'SURVTEST: ' + bad + ' FAILURES' : 'SURVTEST: PASS');
  process.exit(bad ? 1 : 0);
})();
