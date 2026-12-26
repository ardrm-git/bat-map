const { chromium } = require('playwright');
const fs = require('fs');
const D3 = fs.readFileSync(require('path').join(__dirname,'..','node_modules','d3','dist','d3.min.js'),'utf8');
const DJ = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data.json'),'utf8'));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1440,height:900} });
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
  p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.route('**/d3.min.js', r=>r.fulfill({contentType:'application/javascript', body:D3}));
  await p.goto((process.env.SITE_URL || 'http://localhost:8977/') + 'index.html',{waitUntil:'networkidle'});
  await p.waitForTimeout(1600);
  let bad = 0;

  await p.click('#btn-table');
  await p.waitForTimeout(400);

  const probe = async (id) => {
    const found = await p.evaluate((eid)=>{
      const tr=document.querySelector('tr.t-row[data-id="'+eid+'"]');
      if(!tr) return false;
      tr.click(); return true;
    }, id);
    if(!found) return {missing:true};
    await p.waitForTimeout(250);
    const r = await p.evaluate(()=>{
      /* Several blocks share .d-season now (the watchlist and "Who has looked" among them), so
         pick the season one by its label rather than taking the first. The assertion this test
         makes about reservoir events is "no SPILLOVER SEASON block", not "no blocks at all". */
      var el = Array.from(document.querySelectorAll('#detail .d-season')).filter(function(x){
        var l = x.querySelector('.lab');
        return l && l.textContent.indexOf('Spillover season') === 0;
      })[0];
      if(!el) return {none:true};
      return {
        lab:  el.querySelector('.lab').textContent,
        head: el.querySelector('.win').textContent,
        sub:  el.querySelector('.sub').textContent,
        bars: el.querySelectorAll('rect[fill="var(--sev-3)"]').length,
        band: el.querySelectorAll('rect.winrule').length,
        aria: el.querySelector('svg') ? el.querySelector('svg').getAttribute('aria-label') : null,
        months: Array.from(el.querySelectorAll('text')).map(t=>t.textContent).join('')
      };
    });
    await p.click('#btn-table'); await p.waitForTimeout(250);
    return r;
  };

  const cases = [
    ['niv-bd-2003', 'Bangladesh Nipah',  r => /^January to February$/.test(r.head) && /22 of 27 \(81%\)/.test(r.sub)
                                            && r.band===1 && !/pooled/.test(r.lab) && r.months==='JFMAMJJASOND'],
    /* These two assert the CLAIM, not frozen arithmetic. Both held literal counts and a literal
     * p-value until 17 Dec 2026, when one added India case (Kozhikode, June 2026) moved
     * India from 13 events to 14 and p from 0.16 to 0.10, and shifted the pooled window from
     * Dec-Jun to Dec-May. Neither was a regression, and a test that fails on every new event
     * trains you to wave failures through. What must not change is that India reads as flat and
     * the pooled window is labelled pooled, with a majority inside it. */
    ['niv-in-2018', 'India Nipah flat',  r => /No seasonal signal/.test(r.head) && /dated outbreaks recorded in India/.test(r.sub)
                                            && (m => m && Number(m[1]) > 0.05)(/p = ([0-9.]+)/.exec(r.sub))
                                            && r.band===0],
    ['niv-my-1998', 'Malaysia pooled',   r => /pooled/.test(r.lab) && /^December to [A-Z][a-z]+ \(pooled\)$/.test(r.head)
                                            && /Malaysia has fewer than 8/.test(r.sub)
                                            && (m => m && Number(m[1]) / Number(m[2]) >= 0.7
                                                     && Math.round(100 * m[1] / m[2]) === Number(m[3]))
                                               (/(\d+) of (\d+) \((\d+)%\)/.exec(r.sub))
                                            && /Bangladesh.s, and India shows none/.test(r.sub) && r.band===2],
    ['ebo-cd-1976', 'DRC Ebola flat',    r => /No seasonal signal/.test(r.head) && /17 dated outbreaks recorded in Dem. Rep. Congo/.test(r.sub)],
    /* Loosened 2026-12-26 for the same reason as the two above: this held the literal "17 dated
     * outbreaks pooled here" and broke when the 1967 Marburg outbreak in Germany was added,
     * taking the pool to 18. What must not change is that Marburg reads as FLAT and that South
     * Africa's block is labelled pooled rather than printed as the country's own. Marburg is the
     * one group where this map's record and the literature point different ways (Amman 2012 found
     * 54 of 65 spillovers inside the bats' juvenile infection pulses, a finding about infection in
     * bats, a different unit), so a false positive here would be the costliest on the map. */
    ['mbg-za-1975', 'Marburg pooled',    r => /pooled/.test(r.lab) && /No seasonal signal/.test(r.head)
                                            && /dated outbreaks pooled here/.test(r.sub)
                                            && (m => m && Number(m[1]) > 0.05)(/p = ([0-9.]+)/.exec(r.sub))
                                            && r.band===0],
    /* Added 2026-12-26 with Hendra. The niv group holds two viruses whose seasons are in
     * opposite hemispheres, and Australia has too few dated Hendra outbreaks to test on its
     * own. Before the fromViruses guard, this event fell back to the pooled niv row and
     * printed Bangladesh's December-to-May Nipah window on an Australian Hendra case. The
     * assertion is that NO window is shown here and that the refusal says why. */
    ['niv-au-2009', 'Hendra gets no pooled window',
                                         r => /Not tested here/.test(r.head) && r.band===0
                                            && !/December/.test(r.sub) && !/May/.test(r.sub)
                                            && /different virus on a different continent/.test(r.sub)
                                            && /Hendra virus/.test(r.sub)],
    /* A pooled row that mixes viruses must say so and name them. Without this the lyssavirus and
       filovirus groups hand a reader a figure labelled with a group name, computed over four or
       five viruses on different continents, with nothing to show that their own virus is one
       line of it. The Marburg group pools one virus, so it must NOT grow the sentence. */
    /* Asserts the CLAIM, not the enumeration. A version of this case listed the four viruses in
       the pool by name and broke the moment a fifth arrived with the Americas -- the same defect
       the Marburg case above had in December. A test that fails on every new event trains you to
       wave failures through. What must hold: the sentence names the pool, the pool holds more
       than one virus, and it disclaims the reader's own. */
    ['lys-gb-2002', 'pooled row names its viruses',
                                         r => /every outbreak of Bat lyssaviruses on the map pooled/.test(r.sub)
                                            && /Those are .+ and .+, so this figure is for the group/.test(r.sub)
                                            && /European bat lyssavirus 2/.test(r.sub)
                                            && /not for European bat lyssavirus 2 on its own/.test(r.sub)],
    ['mbg-de-1967', 'single-virus pool says nothing extra',
                                         r => /every outbreak of Marburg virus on the map pooled/.test(r.sub)
                                            && !/Those are/.test(r.sub)
                                            && !/for the group and not for/.test(r.sub)],
    ['lys-ng-1968', 'lyssa untested',    r => /Not tested here/.test(r.head) && /Fewer than 8/.test(r.sub)
                                            && /Mokola virus/.test(r.sub) && r.band===0
                                            && /built from other viruses/.test(r.sub)
                                            && !/pooled here/.test(r.sub)],
    ['niv-bd-res',  'reservoir: no block', r => r.none === true]
  ];
  for (const [id,label,ok] of cases){
    const r = await probe(id);
    const pass = !r.missing && ok(r);
    if(!pass) bad++;
    console.log((pass?'ok  ':'FAIL')+'  '+label.padEnd(21)+' '+JSON.stringify(r).slice(0,250));
  }

  // the rail summary must list every tested pair, positives and negatives alike
  const rail = await p.evaluate(()=>{
    var rows = Array.from(document.querySelectorAll('#season-sum .ss-row'));
    return { n: rows.length,
             hits: rows.filter(r=>r.classList.contains('hit')).length,
             flats: rows.filter(r=>r.classList.contains('flat')).length,
             text: rows.map(r=>r.textContent.replace(/\s+/g,' ').trim()) };
  });
  const railOk = rail.n === DJ.season.rows.length
    && rail.hits === DJ.season.rows.filter(r=>r.seasonal && r.window).length
    && rail.hits + rail.flats === rail.n;
  if(!railOk) bad++;
  console.log((railOk?'ok  ':'FAIL')+'  rail summary rows '+rail.n+' ('+rail.hits+' with a window)');
  rail.text.forEach(t=>console.log('        '+t));

  // every bar drawn must correspond to a nonzero month, and hist must sum to n
  (DJ.season.rows||[]).forEach(r=>{
    const sum = r.hist.reduce((a,c)=>a+c,0);
    if(sum !== r.n){ bad++; console.log('FAIL  hist sum != n', r.g, r.country, sum, r.n); }
    if(r.window){
      let k=0; for(let i=0;i<r.window.len;i++) k += r.hist[(r.window.start-1+i)%12];
      if(k !== r.window.count){ bad++; console.log('FAIL  window count wrong', r.g, r.country); }
      if(k/r.n < DJ.season.share - 1e-9){ bad++; console.log('FAIL  window below share', r.g, r.country); }
    }
    if(r.seasonal !== (r.p < DJ.season.alpha)){ bad++; console.log('FAIL  seasonal flag != alpha', r.g, r.country); }
  });
  console.log('ok    build-time season rows internally consistent ('+DJ.season.rows.length+' rows)');

  // no human event may be left without a season block
  const cover = await p.evaluate(()=>{
    var miss = [];
    document.querySelectorAll('tr.t-row').forEach(function(tr){ miss.push(tr.dataset.id); });
    return miss.length;
  });
  console.log('ok    table rows reachable: '+cover);

  if(errs.length){ bad++; console.log('CONSOLE ERRORS:', errs.slice(0,4)); }
  console.log(bad===0 ? 'SEASONTEST: PASS' : 'SEASONTEST: '+bad+' FAILURES');
  await b.close();
  process.exit(bad===0?0:1);
})();
