/* The page sits one level up in the GitHub repo and beside this file in the flat mirror. */
var fs = require('fs'), path = require('path');
var ROOT = fs.existsSync(path.join(__dirname, '..', 'index.html')) ? path.join(__dirname, '..') : __dirname;
var d = require(path.join(ROOT, 'data.json'));
var ev = d.outbreaks, bad = [];
function F(id,msg){ bad.push(id+': '+msg); }
var ids = {};
ev.forEach(function(e){
  if(ids[e.id]) F(e.id,'duplicate id'); ids[e.id]=1;
  if(e.cases!=null && e.deaths!=null && e.deaths>e.cases) F(e.id,'deaths > cases');
  if(e.lat==null||e.lon==null) F(e.id,'missing coords');
  if(e.lat<-90||e.lat>90||e.lon<-180||e.lon>180) F(e.id,'coordinates off the globe');
  if(e.active && e.end) F(e.id,'active but has an end date');
  if(e.end && e.start && e.end < e.start) F(e.id,'end before start');
  if(!e.src) F(e.id,'no source');
  if(!e.note) F(e.id,'no note');
  if(e.type==='human' && !e.rt) F(e.id,'human event with no route class');
  if(e.type!=='human' && e.cases===0) F(e.id,'non-human event with cases 0 (use null)');
  if(e.type!=='human' && e.rt) F(e.id,'non-human event carries a route class');
  if(!/^\d{4}-\d{2}$/.test(e.start)) F(e.id,'bad start format: '+e.start);
  if(e.end && !/^\d{4}-\d{2}$/.test(e.end)) F(e.id,'bad end format: '+e.end);
  if(['niv','mbg','ebo','cov','lys','oth'].indexOf(e.g)<0) F(e.id,'unknown group '+e.g);
  if(['human','reservoir','context'].indexOf(e.type)<0) F(e.id,'unknown type '+e.type);
});
// geo names must resolve
var geo = require(path.join(ROOT, 'countries.json'));
var names = {};
(geo.features||geo.objects&&[]).forEach(function(f){ names[f.properties&&(f.properties.name||f.properties.NAME)]=1; });
var missing = {};
ev.forEach(function(e){ if(Object.keys(names).length && !names[e.country]) missing[e.country]=1; });

var yrs = ev.map(function(e){ return +e.start.slice(0,4); });
console.log('events          :', ev.length);
console.log('year range      :', Math.min.apply(null,yrs)+'–'+Math.max.apply(null,yrs));
var t={}; ev.forEach(function(e){ t[e.type]=(t[e.type]||0)+1; });
console.log('types           :', JSON.stringify(t));
var g={}; ev.forEach(function(e){ g[e.g]=(g[e.g]||0)+1; });
console.log('groups          :', JSON.stringify(g));
var hum = ev.filter(function(e){return e.type==='human';});
console.log('human events    :', hum.length,
            '| cases', hum.reduce(function(a,e){return a+(e.cases||0);},0),
            '| deaths', hum.reduce(function(a,e){return a+(e.deaths||0);},0));
console.log('unknown deaths  :', hum.filter(function(e){return e.deaths==null;}).map(function(e){return e.id;}).join(', ')||'none');
if(Object.keys(missing).length) console.log('geo names missing:', Object.keys(missing).join(', '));
/* ---------------------------------------------------------------------------
 * The bat layers. Added 16 Dec 2026, after a source check found that a species
 * range and a migration note can carry an unsourced or fabricated claim and
 * nothing in the build notices. The Kasanka route asserted that tracking
 * devices light enough for Eidolon helvum "are still in development"; 45 of
 * them had been GPS-tagged, twenty at Kasanka itself. A range list with a
 * country name countries.json does not know shades nothing and says nothing.
 * ------------------------------------------------------------------------- */
var sps = d.species || [];
var migs = d.migration || [];

sps.forEach(function(sp){
  if(!sp.src) F(sp.id, 'species range with no source');
  if(!sp.note) F(sp.id, 'species with no note');
  if(!sp.countries || !sp.countries.length) F(sp.id, 'species with no countries');
  (sp.countries||[]).forEach(function(c){
    if(Object.keys(names).length && !names[c]) F(sp.id, 'range country not in countries.json: '+c);
  });
  /* An omission is a judgement call, so it has to be visible to the reader. */
  (sp.omits||[]).forEach(function(c){
    if((sp.countries||[]).indexOf(c)>=0) F(sp.id, 'country both shaded and listed as omitted: '+c);
  });
});

/* Was {w:-19, e:148, s:-36, n:54} while the map covered Asia and Africa. That box, not the data,
 * was the real limit on going global: it failed the audit for any event in the Americas, and it
 * also put every Hendra site in Queensland (east of 148E) and Scotland, Denmark, Poland and
 * Finland (north of 54N) outside a map that was supposed to include Europe. */
var BB = {w:-180, e:180, s:-90, n:90};
migs.forEach(function(m){
  if(!m.src)  F(m.id, 'migration route with no source');
  if(!m.note) F(m.id, 'migration route with no note');
  if(['in','out','both'].indexOf(m.flow)<0) F(m.id, 'unknown flow '+m.flow);
  if(!m.paths || !m.paths.length) F(m.id, 'migration route with no paths');
  (m.paths||[]).forEach(function(path, i){
    if(path.length < 2) F(m.id, 'path '+i+' has fewer than two points');
    path.forEach(function(pt){
      if(pt.length!==2 || typeof pt[0]!=='number' || typeof pt[1]!=='number')
        F(m.id, 'path '+i+' has a malformed point '+JSON.stringify(pt));
      else if(pt[0]<BB.w || pt[0]>BB.e || pt[1]<BB.s || pt[1]>BB.n)
        F(m.id, 'path '+i+' leaves the map at '+pt.join(','));
    });
  });
  /* A route that claims tracking must say whose. This is a blunt check and it
   * is meant to be: it fires on the word, and the fix is to name the study. */
  if(/\btrack(ed|ing)?\b/i.test(m.note) && !/\d/.test(m.src))
    F(m.id, 'note mentions tracking but src carries no volume, year or page to check');
});

console.log('species         :', sps.length,
            '| ranges', sps.map(function(s){return s.id+' '+s.countries.length;}).join(', '));
console.log('migration       :', migs.length,
            '| paths', migs.reduce(function(a,m){return a+m.paths.length;},0));
console.log();
console.log(bad.length ? 'FAILURES ('+bad.length+'):\n  '+bad.join('\n  ') : 'STRUCTURAL AUDIT: all clean');
