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
  let bad=0; const W = DJ.watch;

  // ---- the build-time block must obey its own stated criterion ----
  // The criterion is a published DETECTION with no human case. Antibody-only records are
  // cross-reactive serology, not detections, and the page states the criterion in those words,
  // so they are excluded - see the comment on that filter in build-data.js.
  const abOnly = e => /\(antibodies only\)\s*$/.test(String(e.p));
  const human = new Set(), res = {};
  DJ.outbreaks.forEach(e=>{ if(e.type==='human') human.add(e.g+'|'+e.country);
    if(e.type==='reservoir' && !abOnly(e)) (res[e.g+'|'+e.country]=res[e.g+'|'+e.country]||[]).push(e); });
  const expect = Object.keys(res).filter(k=>W.groups.includes(k.split('|')[0]) && !human.has(k));
  if(expect.length !== W.rows.length){ bad++; console.log('FAIL  row count', expect.length, W.rows.length); }
  else console.log('ok    '+W.rows.length+' rows, exactly the detection-without-human pairs in '+W.groups.join('/'));

  // and the exclusion is real, not vacuous: every antibody-only record in a watch group whose
  // country has no human case of that group must be absent from the rows. If this list ever
  // comes back empty the guard has stopped testing anything, which is itself a failure.
  const abWatch = DJ.outbreaks.filter(e=>e.type==='reservoir' && abOnly(e)
    && W.groups.includes(e.g) && !human.has(e.g+'|'+e.country));
  if(!abWatch.length){ bad++; console.log('FAIL  no antibody-only record in a watch group: this guard tests nothing'); }
  abWatch.forEach(e=>{
    if(W.rows.some(r=>r.dets.includes(e.id) || (r.g===e.g && r.country===e.country))){
      bad++; console.log('FAIL  antibody-only record is on the watchlist', e.id); }
  });
  if(abWatch.length) console.log('ok    '+abWatch.length+' antibody-only record(s) in a watch group, none of them listed: '+abWatch.map(e=>e.id).join(', '));

  W.rows.forEach(r=>{
    if(human.has(r.g+'|'+r.country)){ bad++; console.log('FAIL  country has a human case', r.country, r.g); }
    r.dets.forEach(id=>{ const e=DJ.outbreaks.find(x=>x.id===id);
      if(!e || e.type!=='reservoir' || e.country!==r.country){ bad++; console.log('FAIL  bad det id', id); } });
    // neverHuman must mean exactly: no human event of that virus anywhere on the map
    const anyHuman = DJ.outbreaks.some(e=>e.type==='human' && String(e.p).replace(/\s*\(in bats\)\s*$/,'').trim()===r.virus);
    if(r.neverHuman === anyHuman){ bad++; console.log('FAIL  neverHuman wrong for', r.virus); }
    if(r.neverHuman && r.nearest){ bad++; console.log('FAIL  neverHuman row has a nearest case', r.virus); }
    if(!r.neverHuman && !r.nearest){ bad++; console.log('FAIL  known human pathogen with no nearest', r.virus); }
    if(r.forest){
      const ser = DJ.forest.series[r.country];
      if(!ser){ bad++; console.log('FAIL  forest without a series', r.country); }
      else {
        const m = a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
        if(m(ser.slice(-5)) !== r.forest.recent){ bad++; console.log('FAIL  recent loss wrong', r.country); }
        if(m(ser.slice(0,10)) !== r.forest.early){ bad++; console.log('FAIL  early loss wrong', r.country); }
      }
    }
  });
  // ordering is by recent loss, descending
  for(let i=1;i<W.rows.length;i++){
    const a=W.rows[i-1].forest?W.rows[i-1].forest.recent:-1, c=W.rows[i].forest?W.rows[i].forest.recent:-1;
    if(c>a){ bad++; console.log('FAIL  not sorted by recent loss at', i); }
  }
  console.log('ok    every row checked against the events and the forest series');

  // ---- the rail ----
  const rail = await p.evaluate(()=>({
    n: document.querySelectorAll('#watch-sum .wl-row').length,
    never: document.querySelectorAll('#watch-sum .never').length,
    text: Array.from(document.querySelectorAll('#watch-sum .wl-row')).map(r=>r.textContent.replace(/\s+/g,' ').trim()),
    note: (document.getElementById('watch-note')||{}).textContent
  }));
  const railOk = rail.n===W.rows.length && rail.never===W.rows.filter(r=>r.neverHuman).length;
  if(!railOk) bad++;
  console.log((railOk?'ok  ':'FAIL')+'  rail lists '+rail.n+' ('+rail.never+' never-human)');
  rail.text.forEach(t=>console.log('        '+t));

  // clicking a row selects that detection and opens its detail with a Watchlist block
  const clicked = await p.evaluate(()=>{
    document.querySelector('#watch-sum .wl-row').click();
    var el=document.getElementById('detail');
    var blocks=Array.from(el.querySelectorAll('.d-season .lab')).map(x=>x.textContent);
    return { open: el.classList.contains('open'),
             title: (el.querySelector('h3')||{}).textContent,
             where: (el.querySelector('.where')||{}).textContent,
             blocks: blocks,
             head: (Array.from(el.querySelectorAll('.d-season')).filter(d=>/Watchlist/.test(d.querySelector('.lab').textContent))[0]||{querySelector:()=>({})}).querySelector('.win').textContent,
             sub:  (Array.from(el.querySelectorAll('.d-season')).filter(d=>/Watchlist/.test(d.querySelector('.lab').textContent))[0]||{querySelector:()=>({})}).querySelector('.sub').textContent };
  });
  const top = W.rows[0];
  const clickOk = clicked.open && new RegExp(top.country).test(clicked.where)
    && clicked.blocks.includes('Watchlist') && !clicked.blocks.includes('Spillover season');
  if(!clickOk) bad++;
  console.log((clickOk?'ok  ':'FAIL')+'  clicking the first row opens '+top.country+': '+JSON.stringify(clicked).slice(0,300));

  // a never-human row must say so and carry no nearest case
  const nh = W.rows.findIndex(r=>r.neverHuman);
  const nhv = await p.evaluate((i)=>{
    document.querySelectorAll('#watch-sum .wl-row')[i].click();
    var d=Array.from(document.querySelectorAll('#detail .d-season')).filter(x=>/Watchlist/.test(x.querySelector('.lab').textContent))[0];
    return { head:d.querySelector('.win').textContent, sub:d.querySelector('.sub').textContent };
  }, nh);
  const nhOk = /No human case of this virus anywhere/.test(nhv.head)
    && /never been recorded in a person/.test(nhv.sub) && !/nearest/i.test(nhv.sub);
  if(!nhOk) bad++;
  console.log((nhOk?'ok  ':'FAIL')+'  never-human row: '+JSON.stringify(nhv).slice(0,230));

  // a reservoir event NOT on the watchlist gets no block at all
  const off = await p.evaluate(()=>{
    document.getElementById('btn-table').click();
    var tr=document.querySelector('tr.t-row[data-id="mbg-ug-res"]');  // Uganda: has human Marburg
    if(!tr) return {missing:true};
    tr.click();
    return { labs: Array.from(document.querySelectorAll('#detail .d-season .lab')).map(x=>x.textContent) };
  });
  // It may carry a "Who has looked" block - that layer covers every country in range, on or
  // off the watchlist - but it must carry no Watchlist block, because Uganda has human Marburg.
  const offOk = !off.missing && off.labs.indexOf('Watchlist') < 0;
  if(!offOk) bad++;
  console.log((offOk?'ok  ':'FAIL')+'  Uganda Marburg detection carries no watchlist block '+JSON.stringify(off));

  // a nearest case plotted where it was found, not where it came from, must say so
  const zi = W.rows.findIndex(r=>r.nearest && r.nearest.diagnosedElsewhere);
  if(zi < 0){ bad++; console.log('FAIL  no row flags a diagnosed-elsewhere nearest case (expected Zambia)'); }
  else {
    const z = await p.evaluate((i)=>{
      document.querySelectorAll('#watch-sum .wl-row')[i].click();
      var d=Array.from(document.querySelectorAll('#detail .d-season')).filter(x=>/Watchlist/.test(x.querySelector('.lab').textContent))[0];
      return { rail: document.querySelectorAll('#watch-sum .wl-row')[i].textContent.replace(/\s+/g,' '),
               sub: d.querySelector('.sub').textContent };
    }, zi);
    const zOk = /plotted where it was found/.test(z.rail)
      && /not to where it came from/.test(z.sub) && /really closer/.test(z.sub);
    if(!zOk) bad++;
    console.log((zOk?'ok  ':'FAIL')+'  '+W.rows[zi].country+' flags its plotted-at-diagnosis distance');
  }

  // lyssavirus and coronavirus detections must never appear
  const banned = W.rows.filter(r=>['lys','cov','oth'].includes(r.g)).length;
  if(banned){ bad++; console.log('FAIL  a lyssavirus/coronavirus row reached the watchlist'); }
  else console.log('ok    no lyssavirus or coronavirus row (their layers cannot support the claim)');

  if(errs.length){ bad++; console.log('CONSOLE ERRORS:', errs.slice(0,4)); }
  console.log(bad===0 ? 'WATCHTEST: PASS' : 'WATCHTEST: '+bad+' FAILURES');
  await b.close(); process.exit(bad===0?0:1);
})();
