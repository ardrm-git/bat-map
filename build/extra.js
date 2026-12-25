/* Recent sightings and recent publications for the bat-borne disease map.
 *
 * SIGHTINGS — GBIF occurrence API, queried 2026-12-25.
 *
 * TWO TRAPS, BOTH FOUND THE HARD WAY:
 *
 * 1. GBIF returns occurrences in index order, NOT by date, and it SILENTLY
 *    IGNORES sortBy=EVENT_DATE. Taking the first page of a year-filtered query
 *    therefore yields an arbitrary slice, not recent records. Every query below
 *    pins recency with an explicit eventDate window instead.
 *
 * 2. REPEATING THE continent PARAMETER NOW RETURNS ZERO. The recipe used until
 *    25 Dec 2026 ended &continent=ASIA&continent=AFRICA, and on that date the
 *    identical query returned count 0 for every species, while a single
 *    &continent=AFRICA returned 25. Two values are no longer OR-ed. A zero from
 *    that query is silent: nothing errors, and every species would simply read
 *    "no records in this window". So query ONE CONTINENT AT A TIME and add the
 *    counts, which is what the numbers below are.
 *
 *   https://api.gbif.org/v1/occurrence/search?scientificName=<Name>
 *     &hasCoordinate=true&eventDate=<from>,<to>&continent=AFRICA&limit=20
 *   (and the same again with &continent=ASIA; for rhin use taxonKey=2432611)
 *
 * Points are deduped on coordinates rounded to 4dp. `inWindow` is the sum of the
 * GBIF counts for that species' two queries, so the denominator shown in the UI
 * is reproducible. Do not substitute an all-time count. Each species' per-
 * continent split is in the comment beside it.
 */

var WINDOW = { from: '2026-09-26', to: '2026-12-25', days: 90 };

var raw = {
  /* AFRICA 25 + ASIA 0 */
  ehel: { inWindow: 25, pts: [
    [9.060484, 7.475287, '2026-09-27', 'NG'],
    [-4.997234, 11.923012, '2026-10-02', 'CG'],
    [7.035098, 0.694987, '2026-10-17', 'TG'],
    [-1.355189, 36.946144, '2026-10-09', 'KE'],
    [5.210614, -3.920911, '2026-10-21', 'CI'],
    [-0.157224, 10.788097, '2026-10-01', 'GA'],
    [0.402805, 9.462038, '2026-10-26', 'GA'],
    [14.625196, -15.669021, '2026-10-26', 'SN'],
    [5.35993, -2.781139, '2026-10-30', 'GH'],
    [-1.903136, 30.053016, '2026-10-27', 'RW'],
    [-25.852956, 32.588318, '2026-11-06', 'MZ'],
    [8.504458, -13.284352, '2026-11-01', 'SL'],
    [-25.865528, 32.48037, '2026-11-06', 'MZ']
  ]},
  /* ASIA 25 + AFRICA 2 */
  raeg: { inWindow: 27, pts: [
    [32.065747, 34.777047, '2026-10-03', 'IL'],
    [36.487687, 32.095358, '2026-10-04', 'TR'],
    [32.095738, 34.818236, '2026-10-22', 'IL'],
    [32.670239, 34.966091, '2026-10-12', 'IL'],
    [32.499415, 34.891124, '2026-10-29', 'IL'],
    [32.114053, 34.924116, '2026-11-13', 'IL'],
    [32.213199, 34.902598, '2026-11-15', 'IL'],
    [32.12307, 34.924088, '2026-11-16', 'IL'],
    [32.739666, 35.340989, '2026-11-04', 'IL'],
    [37.00295, 30.820117, '2026-11-03', 'TR'],
    [31.987888, 34.966825, '2026-11-28', 'IL'],
    [32.500239, 34.891103, '2026-11-19', 'IL'],
    [30.057116, 31.218815, '2026-09-27', 'EG'],
    [-33.926135, 18.417255, '2026-11-30', 'ZA']
  ]},
  /* ASIA 215 + AFRICA 0 */
  pmed: { inWindow: 215, pts: [
    [13.018601, 77.571138, '2026-09-27', 'IN'],
    [7.944335, 80.762141, '2026-09-28', 'LK'],
    [4.052508, 72.726569, '2026-09-29', 'MV'],
    [25.766916, 76.169659, '2026-09-29', 'IN'],
    [25.702188, 76.063392, '2026-09-29', 'IN'],
    [10.993341, 76.012402, '2026-09-29', 'IN'],
    [13.021231, 77.5701, '2026-09-27', 'IN'],
    [6.287746, 81.277896, '2026-09-26', 'LK'],
    [25.756787, 76.163048, '2026-09-29', 'IN'],
    [17.431327, 78.489965, '2026-09-26', 'IN'],
    [6.228237, 81.304838, '2026-09-26', 'LK'],
    [25.61991, 76.044993, '2026-09-29', 'IN'],
    [7.28953, 80.643517, '2026-09-30', 'LK'],
    [7.288878, 80.644128, '2026-09-30', 'LK']
  ]},
  /* ASIA 12 + AFRICA 0 */
  pvam: { inWindow: 12, pts: [
    [5.871773, 117.950763, '2026-10-07', 'MY'],
    [12.371402, 99.966131, '2026-10-25', 'TH'],
    [5.380521, 117.564329, '2026-10-02', 'MY'],
    [-8.450252, 115.078396, '2026-10-08', 'ID'],
    [-7.653148, 107.812137, '2026-10-02', 'ID'],
    [1.339556, 103.845771, '2026-10-19', 'SG'],
    [5.341837, 117.536577, '2026-10-18', 'MY'],
    [5.525963, 118.312164, '2026-10-09', 'MY'],
    [4.703984, 116.827008, '2026-10-12', 'MY'],
    [5.326829, 117.4776, '2026-10-26', 'MY'],
    [5.253522, 117.298364, '2026-10-18', 'MY'],
    [5.389478, 117.442719, '2026-10-25', 'MY']
  ]},
  /* genus Rhinolophus, taxonKey=2432611: ASIA 58 + AFRICA 0 */
  rhin: { inWindow: 58, pts: [
    [12.590888, 99.72748, '2026-09-29', 'TH'],
    [23.844679, 120.866201, '2026-09-30', 'TW'],
    [39.912486, 116.058059, '2026-09-28', 'CN'],
    [23.976622, 121.134863, '2026-09-29', 'TW'],
    [11.647088, 76.172063, '2026-10-04', 'IN'],
    [31.834761, 35.305258, '2026-10-03', 'IL'],
    [33.249559, 35.693156, '2026-10-03', 'IL'],
    [25.144161, 121.780692, '2026-10-19', 'TW'],
    [11.398161, 107.332841, '2026-10-16', 'VN'],
    [39.692406, 115.922721, '2026-10-12', 'CN']
  ]},
  /* ASIA 2 + AFRICA 0 */
  ramp: { inWindow: 2, pts: [
    [8.184981, 124.192132, '2026-10-24', 'PH'],
    [7.164839, 125.692218, '2026-11-22', 'PH']
  ]},
  /* Zero georeferenced records in the window on either continent (AFRICA 0,
   * ASIA 0). Kept here deliberately so the page can say so rather than go
   * silent, which would read as an omission. */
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
  updated: '2026-12-25',
  window: WINDOW,
  inWindow: inWindow,
  totalInWindow: totalInWindow,
  src: 'GBIF occurrence API (includes iNaturalist research-grade observations), ' +
       'eventDate ' + WINDOW.from + ' to ' + WINDOW.to + ', Asia and Africa queried separately and summed, queried 2026-12-25',
  note: 'Every point is a georeferenced record from the last ' + WINDOW.days + ' days. ' +
        'These are mostly citizen-science observations, so they cluster where people use ' +
        'iNaturalist (Israel, India, Malaysia, urban areas) rather than where spillover risk ' +
        'is highest, and occasional misidentifications occur. ' +
        'Mops condylurus has no georeferenced record anywhere in this window — house-roosting ' +
        'bats are barely photographed — so it is absent rather than rare.',
  emptySpecies: empty
};

/* PAPERS — PubMed. The ten entries dated 2026-12-25 were returned by a
 * search of entry dates from 1 Dec 2026 and their PMID, DOI, first author and
 * journal come from get_article_metadata, not from memory. Five entries from the
 * 16 Dec 2026 pull are kept so the six pathogen groups stay represented; they
 * were verified the same way on that date.
 * Scope: the map covers Asia and Africa, so New World bat studies are excluded
 * (a bovine rabies study from Argentina and a Brazilian urban-bat metagenomics
 * paper were dropped for this reason). Keep that filter on future pulls.
 *
 * CORRECTION CHECKED 25 Dec 2026. PubMed carries a correction (PMID 43191726,
 * doi 10.1371/journal.pntd.0014927, 15 Dec 2026) to Kim et al., "Transmission
 * dynamics of Nipah virus in Bangladesh and India, 2001-2026", which is the
 * single systematic review every India and Bangladesh human record on this map
 * comes from. The notice adds three joint senior authors and changes no figure,
 * table or value, so no event moves. Do not treat it as a data correction.
 */
var papers = [
  { pmid:'43141405', g:'niv', title:'Nipah virus: building a more resilient global public health defense system', author:'Wang et al.', journal:'One Health', date:'2026-12', doi:'10.1016/j.onehlt.2026.101634' },
  { pmid:'43230087', g:'niv', title:'Cas13d-mediated viral RNA degradation gives potent antiviral control of Nipah and coronaviruses', author:'Sujariyakul et al.', journal:'Mol Ther Nucleic Acids', date:'2026-12', doi:'10.1016/j.omtn.2026.103122' },
  { pmid:'43192392', g:'niv', title:'Population-specific HLA profiling and structural vaccinology guided design of a multi-epitope Nipah vaccine', author:'Rao et al.', journal:'Hum Immunol', date:'2026-12', doi:'10.1016/j.humimm.2026.112149' },
  { pmid:'43117486', g:'niv', title:'Efficient recombinant production of Nipah virus glycoprotein, its purification, biophysical and functional characterization', author:'Saroj et al.', journal:'Appl Biochem Biotechnol', date:'2026-12', doi:'10.1007/s12010-026-05961-x' },
  { pmid:'43150794', g:'niv', title:'Computational design and molecular simulation of a multiepitope vaccine against Nipah virus', author:'Kaur et al.', journal:'Microbiologyopen', date:'2026-12', doi:'10.1002/mbo3.70477' },
  { pmid:'43200893', g:'oth', title:'Diversity and dynamics of henipaviruses in Malagasy fruit bats (preprint, not peer reviewed)', author:'Kettenburg et al.', journal:'Res Sq', date:'2026-12', doi:'10.21203/rs.3.rs-11778094/v1' },
  { pmid:'43202891', g:'ebo', title:'Triton X-100 for inactivation of haemorrhagic fever viruses in thick smears for malaria diagnosis', author:'Scholte et al.', journal:'J Clin Microbiol', date:'2026-12', doi:'10.1128/jcm.01193-26' },
  { pmid:'43193835', g:'oth', title:'Host-pathogen interactions and One Health strategies for controlling zoonotic diseases', author:'Tariq et al.', journal:'Vector Borne Zoonotic Dis', date:'2026-12', doi:'10.1177/15303667261514565' },
  { pmid:'43115475', g:'mbg', title:'Understanding Marburg virus disease from ecological spillover to public health threat: a narrative review', author:'Ababungul et al.', journal:'Health Sci Rep', date:'2026-12', doi:'10.1002/hsr2.73574' },
  { pmid:'42727023', g:'mbg', title:'Re-emerging Marburg virus disease in Africa: spillover ecology, geographic expansion, and surveillance vulnerabilities', author:'Tibbo et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2728744' },
  { pmid:'42659624', g:'ebo', title:'Surveillance for Asiatic filoviruses and zoonotic paramyxoviruses at a perceived wildlife-human interface (Thailand)', author:'Sterling et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2713324' },
  { pmid:'42906814', g:'cov', title:'Structural basis for HKU5-CoV main protease inhibition by nirmatrelvir and ensitrelvir', author:'Kim et al.', journal:'J Mol Biol', date:'2027-01', doi:'10.1016/j.jmb.2026.170073' },
  { pmid:'42758862', g:'lys', title:'Peripheral human mAb therapy modulates neuroinflammation and aids recovery from lyssavirus infection', author:'Huaman et al.', journal:'Emerg Microbes Infect', date:'2026-12', doi:'10.1080/22221751.2026.2736987' }
];

var paperMeta = {
  updated: '2026-12-25',
  src: 'PubMed, bat-borne pathogen spillover queries, Asia/Africa scope; citations verified against the PubMed record on 2026-12-25 (eight entries) and 2026-12-16 (five carried forward)'
};

module.exports = { sightings: sightings, sightingMeta: sightingMeta, papers: papers, paperMeta: paperMeta };
