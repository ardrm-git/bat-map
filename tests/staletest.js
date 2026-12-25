/* The season windows and the watchlist are computed at build time, but live database rows can add
 * outbreaks afterwards. The watchlist's whole claim is "no human case has been recorded here", so
 * a stale row would print a false statement. This drives the real page with a doctored data.json
 * to prove both guards fire. No fixture files and no second server: data.json is intercepted. */
const { chromium } = require('playwright');
const fs = require('fs');
const D3 = fs.readFileSync(require('path').join(__dirname,'..','node_modules','d3','dist','d3.min.js'),'utf8');
const BASE = JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','data.json'),'utf8'));
(async () => {
  const d = JSON.parse(JSON.stringify(BASE));
  const tmpl = d.outbreaks.find(e=>e.id==='niv-bd-2003');
  if(!tmpl){ console.log('FAIL  fixture template event missing'); process.exit(1); }
  const watchCountry = d.watch.rows[0].country, watchGroup = d.watch.rows[0].g;
  d.outbreaks.push(Object.assign({}, tmpl, {id:'zz-test-human-1', g:watchGroup, country:watchCountry,
    place:'Test locality', lat:11.48, lon:104.95, cases:3, deaths:2,
    start:'2027-01', end:'2027-02', type:'human', active:false,
    note:'Synthetic row used only by the stale-guard test.', src:'test fixture'}));
  d.outbreaks.push(Object.assign({}, tmpl, {id:'zz-test-human-2', start:'2027-07', end:'2027-07',
    cases:1, deaths:1, note:'Synthetic row used only by the stale-guard test.', src:'test fixture'}));

  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1440,height:900} });
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));
  p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.route('**/d3.min.js', r=>r.fulfill({contentType:'application/javascript', body:D3}));
  await p.route('**/data.json', r=>r.fulfill({contentType:'application/json', body:JSON.stringify(d)}));
  await p.goto((process.env.SITE_URL || 'http://localhost:8977/') + 'index.html',{waitUntil:'networkidle'});
  await p.waitForTimeout(1600);
  let bad=0;

  const rail = await p.evaluate(()=>Array.from(document.querySelectorAll('#watch-sum .wl-row'))
      .map(r=>r.textContent.replace(/\s+/g,' ').trim()));
  const stillThere = rail.some(t=>t.indexOf(watchCountry)===0);
  if(stillThere || rail.length !== BASE.watch.rows.length - 1) bad++;
  console.log(((stillThere||rail.length!==BASE.watch.rows.length-1)?'FAIL':'ok  ')+
    '  '+watchCountry+' dropped from the rail once it has a human case ('+rail.length+
    ' of '+BASE.watch.rows.length+' rows left)');

  const detId = BASE.watch.rows[0].dets[0];
  const det = await p.evaluate((id)=>{
    document.getElementById('btn-table').click();
    const tr=document.querySelector('tr.t-row[data-id="'+id+'"]');
    if(!tr) return {missing:true};
    tr.click();
    return { labs: Array.from(document.querySelectorAll('#detail .d-season .lab')).map(x=>x.textContent) };
  }, detId);
  const detOk = !det.missing && !det.labs.includes('Watchlist');
  if(!detOk) bad++;
  console.log((detOk?'ok  ':'FAIL')+'  its detection ('+detId+') carries no watchlist block '+JSON.stringify(det));

  const seas = await p.evaluate(()=>{
    document.getElementById('btn-table').click();
    document.querySelector('tr.t-row[data-id="niv-bd-2003"]').click();
    const el=document.querySelector('#detail .d-season');
    return { head:el.querySelector('.win').textContent, sub:el.querySelector('.sub').textContent };
  });
  const seasOk = /1 outbreak has arrived since this was last computed/.test(seas.sub)
              && /January to February/.test(seas.head);
  if(!seasOk) bad++;
  console.log((seasOk?'ok  ':'FAIL')+'  season block flags the newer outbreak: '+JSON.stringify(seas.sub).slice(0,200));

  // and with no extra events the notices must NOT appear
  await p.unroute('**/data.json');
  await p.goto((process.env.SITE_URL || 'http://localhost:8977/') + 'index.html',{waitUntil:'networkidle'});
  await p.waitForTimeout(1500);
  const clean = await p.evaluate(()=>{
    const n = document.querySelectorAll('#watch-sum .wl-row').length;
    document.getElementById('btn-table').click();
    document.querySelector('tr.t-row[data-id="niv-bd-2003"]').click();
    return { n: n, sub: document.querySelector('#detail .d-season .sub').textContent };
  });
  const cleanOk = clean.n === BASE.watch.rows.length && !/arrived since/.test(clean.sub);
  if(!cleanOk) bad++;
  console.log((cleanOk?'ok  ':'FAIL')+'  unmodified data raises neither notice ('+clean.n+' rows)');

  if(errs.length){ bad++; console.log('CONSOLE ERRORS:', errs.slice(0,3)); }
  console.log(bad===0 ? 'STALETEST: PASS' : 'STALETEST: '+bad+' FAILURES');
  await b.close(); process.exit(bad===0?0:1);
})();
