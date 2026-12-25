/* Recent sightings and recent publications for the bat-borne disease map.
 *
 * SIGHTINGS — GBIF occurrence API, queried 2026-12-16.
 *
 * IMPORTANT: GBIF returns occurrences in index order, NOT by date, and it
 * SILENTLY IGNORES sortBy=EVENT_DATE. Taking the first page of a year-filtered
 * query therefore yields an arbitrary slice, not recent records. Every query
 * below pins recency with an explicit eventDate window instead:
 *
 *   &hasCoordinate=true&eventDate=2026-09-17,2026-12-16
 *   &continent=ASIA&continent=AFRICA      (keeps the map's region scope)
 *
 * Points are deduped on coordinates rounded to 4dp. `inWindow` is the GBIF
 * count for that exact query, so the denominator shown in the UI is
 * reproducible. Do not substitute an all-time count.
 */

var WINDOW = { from: '2026-09-17', to: '2026-12-16', days: 90 };

var raw = {
  ehel: { inWindow: 25, pts: [
    [0.012475, 32.472244, '2026-09-18', 'UG'],
    [-26.948184, 32.813836, '2026-09-19', 'ZA'],
    [1.605231, 7.518545, '2026-09-19', 'ST'],
    [10.973912, 1.043379, '2026-09-21', 'BJ'],
    [0.029849, 6.662342, '2026-09-20', 'ST'],
    [9.060484, 7.475287, '2026-09-27', 'NG'],
    [-4.899578, 11.849678, '2026-09-22', 'CG'],
    [-8.137588, 36.632332, '2026-09-24', 'TZ'],
    [-4.997234, 11.923012, '2026-10-02', 'CG'],
    [7.035098, 0.694987, '2026-10-17', 'TG'],
    [-1.355189, 36.946144, '2026-10-09', 'KE'],
    [5.210614, -3.920911, '2026-10-21', 'CI'],
    [-0.157224, 10.788097, '2026-10-01', 'GA']
  ]},
  raeg: { inWindow: 23, pts: [
    [27.660937, 30.896805, '2026-09-22', 'EG'],
    [30.057116, 31.218815, '2026-09-27', 'EG'],
    [32.065747, 34.777047, '2026-10-03', 'IL'],
    [36.487687, 32.095358, '2026-10-04', 'TR'],
    [32.095738, 34.818236, '2026-10-22', 'IL'],
    [32.670239, 34.966091, '2026-10-12', 'IL'],
    [32.499415, 34.891124, '2026-10-29', 'IL'],
    [32.114053, 34.924116, '2026-11-13', 'IL'],
    [32.213199, 34.902598, '2026-11-15', 'IL'],
    [32.123070, 34.924088, '2026-11-16', 'IL'],
    [32.739666, 35.340989, '2026-11-04', 'IL'],
    [37.002950, 30.820117, '2026-11-03', 'TR']
  ]},
  pmed: { inWindow: 208, pts: [
    [12.876733, 79.132033, '2026-09-19', 'IN'],
    [27.222408, 76.459019, '2026-09-18', 'IN'],
    [17.432347, 78.477295, '2026-09-20', 'IN'],
    [21.510063, 70.458929, '2026-09-19', 'IN'],
    [8.018419, 80.741111, '2026-09-17', 'LK'],
    [20.018982, 73.758324, '2026-09-18', 'IN'],
    [22.536604, 88.333799, '2026-09-22', 'IN'],
    [13.018601, 77.571138, '2026-09-27', 'IN'],
    [7.944335, 80.762141, '2026-09-28', 'LK'],
    [19.953703, 73.773438, '2026-09-22', 'IN']
  ]},
  pvam: { inWindow: 14, pts: [
    [3.363602, 98.584305, '2026-09-17', 'ID'],
    [5.523470, 118.231201, '2026-09-21', 'MY'],
    [5.871773, 117.950763, '2026-10-07', 'MY'],
    [12.371402, 99.966131, '2026-10-25', 'TH'],
    [5.380521, 117.564329, '2026-10-02', 'MY'],
    [-8.450252, 115.078396, '2026-10-08', 'ID'],
    [-7.653148, 107.812137, '2026-10-02', 'ID'],
    [1.339556, 103.845771, '2026-10-19', 'SG'],
    [5.341837, 117.536577, '2026-10-18', 'MY'],
    [5.525963, 118.312164, '2026-10-09', 'MY'],
    [4.703984, 116.827008, '2026-10-12', 'MY'],
    [5.326829, 117.477600, '2026-10-26', 'MY']
  ]},
  /* genus Rhinolophus (taxonKey 2432611), continent-scoped so the points match
     the map's "Rhinolophus spp." label instead of one species. */
  rhin: { inWindow: 53, pts: [
    [31.786674, 35.001569, '2026-09-20', 'IL'],
    [22.331189, 113.801184, '2026-09-19', 'HK'],
    [22.277454, 113.840243, '2026-09-19', 'HK'],
    [22.247012, 113.912462, '2026-09-19', 'HK'],
    [5.348875, 118.950542, '2026-09-18', 'MY'],
    [12.590888, 99.727480, '2026-09-29', 'TH'],
    [23.844679, 120.866201, '2026-09-30', 'TW'],
    [39.912486, 116.058059, '2026-09-28', 'CN'],
    [23.976622, 121.134863, '2026-09-29', 'TW'],
    [11.647088, 76.172063, '2026-10-04', 'IN']
  ]},
  ramp: { inWindow: 2, pts: [
    [8.184981, 124.192132, '2026-10-24', 'PH'],
    [7.164839, 125.692218, '2026-11-22', 'PH']
  ]},
  /* Zero georeferenced records in the window. Kept here deliberately so the
     absence is visible rather than looking like an omission. */
  mcon: { inWindow: 0, pts: [] }
};

var sightings = [];
var inWindow = {};
var totalInWindow = 0;
Object.keys(raw).forEach(function(sp){
  inWindow[sp] = raw[sp].inWindow;
  totalInWindow += raw[sp].inWindow;
  var seen = {};
  raw[sp].pts.forEach(function(p){
    var key = p[0].toFixed(4) + ',' + p[1].toFixed(4);
    if(seen[key]) return;
    seen[key] = 1;
    sightings.push({ sp: sp, lat: p[0], lon: p[1], date: p[2], cc: p[3] });
  });
});

var empty = Object.keys(raw).filter(function(sp){ return raw[sp].inWindow === 0; });

var sightingMeta = {
  updated: '2026-12-16',
  window: WINDOW,
  inWindow: inWindow,
  totalInWindow: totalInWindow,
  src: 'GBIF occurrence API (includes iNaturalist research-grade observations), ' +
       'eventDate ' + WINDOW.from + ' to ' + WINDOW.to + ', Asia and Africa only, queried 2026-12-16',
  note: 'Every point is a georeferenced record from the last ' + WINDOW.days + ' days. ' +
        'These are mostly citizen-science observations, so they cluster where people use ' +
        'iNaturalist (Israel, India, Malaysia, urban areas) rather than where spillover risk ' +
        'is highest, and occasional misidentifications occur. ' +
        'Mops condylurus has no georeferenced record anywhere in this window — house-roosting ' +
        'bats are barely photographed — so it is absent rather than rare.',
  emptySpecies: empty
};

/* PAPERS — PubMed, verified 2026-12-16: every PMID, DOI and first author checked
 * against the PubMed record. Dates are the issue date PubMed reports.
 * Scope: the map covers Asia and Africa, so New World bat studies are excluded
 * (a bovine rabies study from Argentina and a Brazilian urban-bat metagenomics
 * paper were dropped for this reason). Keep that filter on future pulls.
 */
var papers = [
  { pmid:'42869683', g:'niv', title:'rVSV-ΔG-EBOV-GP-Nipah-G (PHV02) replication-competent recombinant VSV vaccine for Nipah', author:'Monath et al.', journal:'Vaccine', date:'2026-12', doi:'10.1016/j.vaccine.2026.129113' },
  { pmid:'43110732', g:'niv', title:'Viral tolerance and immune escape in Nipah virus infection: lessons from recent years', author:'Zama et al.', journal:'Curr Opin Immunol', date:'2026-12', doi:'10.1016/j.coi.2026.102865' },
  { pmid:'42732490', g:'niv', title:'Nipah virus in the era of global connectivity: molecular evolution, transmission risk, and preparedness', author:'Shahin', journal:'Virus Genes', date:'2026-12', doi:'10.1007/s11262-026-02273-4' },
  { pmid:'43115475', g:'mbg', title:'Understanding Marburg virus disease from ecological spillover to public health threat: a narrative review', author:'Ababungul et al.', journal:'Health Sci Rep', date:'2026-12', doi:'10.1002/hsr2.73574' },
  { pmid:'42727023', g:'mbg', title:'Re-emerging Marburg virus disease in Africa: spillover ecology, geographic expansion, and surveillance vulnerabilities', author:'Tibbo et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2728744' },
  { pmid:'42659624', g:'ebo', title:'Surveillance for Asiatic filoviruses and zoonotic paramyxoviruses at a perceived wildlife-human interface (Thailand)', author:'Sterling et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2713324' },
  { pmid:'42906814', g:'cov', title:'Structural basis for HKU5-CoV main protease inhibition by nirmatrelvir and ensitrelvir', author:'Kim et al.', journal:'J Mol Biol', date:'2027-01', doi:'10.1016/j.jmb.2026.170073' },
  { pmid:'43124304', g:'cov', title:'Diverse coronavirus main protease homologues recognize human galectin-8', author:'Chen et al.', journal:'ACS Infect Dis', date:'2026-12', doi:'10.1021/acsinfecdis.6c00952' },
  { pmid:'42758862', g:'lys', title:'Peripheral human mAb therapy modulates neuroinflammation and aids recovery from lyssavirus infection', author:'Huaman et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2736987' },
  { pmid:'43041772', g:'oth', title:'Why emerging infectious diseases are becoming more complex in the twenty-first century', author:'Li et al.', journal:'One Health', date:'2026-12', doi:'10.1016/j.onehlt.2026.101650' }
];

var paperMeta = {
  updated: '2026-12-16',
  src: 'PubMed, bat-borne pathogen spillover query, Asia/Africa scope, all citations verified 2026-12-16'
};

module.exports = { sightings: sightings, sightingMeta: sightingMeta, papers: papers, paperMeta: paperMeta };
