/* Generates site/data.json — the curated bat-borne disease dataset.
   Every event carries its own source string. Keep this script as the source of truth. */
const fs = require('fs');

const E = [];
function ev(o){ E.push(o); }

/* ============================ NIPAH & HENIPAVIRUSES ============================ */
const BD = {
  Meherpur:[23.76,88.63], Naogaon:[24.80,88.94], Rajbari:[23.76,89.64], Faridpur:[23.60,89.84],
  Tangail:[24.25,89.92], Thakurgaon:[26.03,88.47], Kushtia:[23.90,89.12], Manikganj:[23.86,90.00],
  Lalmonirhat:[25.92,89.45], Rangpur:[25.75,89.24], Dinajpur:[25.63,88.64], Rajshahi:[24.37,88.60],
  Narsingdi:[23.92,90.72], Shariatpur:[23.20,90.35], Pabna:[24.00,89.24], Bhola:[22.69,90.65],
  Comilla:[23.46,91.18]
};
const SAP = 'Raw date palm sap contaminated by Pteropus medius';
const NIVSRC = 'Kim et al. 2026, PLoS Negl Trop Dis (PMID 43008051), systematic review of NiV in Bangladesh & India 2001–2026';

/* Bangladesh, district-level, from the 2026 systematic review */
[
  ['2001','Meherpur',13,9,'2001-04','2001-05','First Bangladesh outbreak; start of the annual Nipah-belt pattern.'],
  ['2003','Naogaon',12,8,'2003-01','2003-02',''],
  ['2004a','Rajbari',12,10,'2004-01','2004-02',''],
  ['2004b','Faridpur',36,27,'2004-02','2004-04','The Faridpur cluster showed sustained person-to-person chains through caregivers and a traditional healer — the first clear evidence NiV could transmit human to human over several generations.'],
  ['2005','Tangail',12,11,'2004-12','2005-02','Raw date palm sap directly implicated for the first time.'],
  ['2007a','Thakurgaon',7,3,'2007-01','2007-03',''],
  ['2007b','Kushtia',8,5,'2007-03','2007-04',''],
  ['2008a','Manikganj',4,4,'2008-02','2008-03',''],
  ['2008b','Rajbari',6,5,'2008-04','2008-04',''],
  ['2010','Faridpur',17,14,'2010-01','2010-03',''],
  ['2011a','Lalmonirhat',22,21,'2011-01','2011-02','Largest single Bangladesh cluster; schoolboys drinking raw sap straight from the tree.'],
  ['2011b','Rangpur',8,5,'2011-01','2011-02',''],
  ['2011c','Dinajpur',5,4,'2011-01','2011-02',''],
  ['2011d','Rajbari',2,2,'2011-02','2011-02',''],
  ['2011e','Comilla',6,6,'2011-02','2011-03','Outside the usual Nipah belt.'],
  ['2012','Rajshahi',3,2,'2012-01','2012-02',''],
  ['2014a','Faridpur',16,13,'2013-12','2014-02','Multi-district season across Faridpur, Rajshahi and Rangpur.'],
  ['2014b','Rangpur',4,2,'2014-01','2014-02',''],
  ['2023a','Rajbari',4,3,'2023-01','2023-02','Highest Bangladesh season since 2015.'],
  ['2023b','Narsingdi',7,5,'2023-01','2023-03','Spread across Narsingdi, Shariatpur, Naogaon, Natore, Pabna and Rajshahi.'],
  ['2024a','Manikganj',1,1,'2024-01','2024-01',''],
  ['2024b','Shariatpur',1,1,'2024-02','2024-02',''],
  ['2025a','Pabna',1,1,'2025-01','2025-01',''],
  ['2025b','Bhola',1,1,'2025-01','2025-02',''],
  ['2025c','Faridpur',1,1,'2025-02','2025-02',''],
  ['2025d','Naogaon',1,1,'2025-02','2025-03',''],
  ['2026','Naogaon',1,1,'2026-01','2026-02','Most recent confirmed Bangladesh case.']
].forEach(function(r){
  const c = BD[r[1]];
  ev({id:'niv-bd-'+r[0], g:'niv', p:'Nipah virus', place:r[1]+' District', country:'Bangladesh',
      lat:c[0], lon:c[1], start:r[4], end:r[5], cases:r[2], deaths:r[3], type:'human',
      route:'Date palm sap', host:'Pteropus medius',
      note:(r[6]?r[6]+' ':'')+SAP+'. Bangladesh has recorded roughly 211 cases and 166 deaths since 2001, almost all in the December-to-March sap harvest season.',
      src:NIVSRC});
});

/* India */
[
  ['2001','Siliguri, West Bengal',26.73,88.42,66,45,'2001-01','2001-02','Nosocomial',
   'First Indian outbreak, and almost entirely hospital amplification — 75% of cases were staff, patients or visitors in Siliguri hospitals.'],
  ['2007','Nadia, West Bengal',23.47,88.56,5,5,'2007-04','2007-05','Date palm sap',
   'Cross-border with the Bangladesh Nipah belt; all five died.'],
  ['2018','Kozhikode, Kerala',11.25,75.78,23,21,'2018-05','2018-06','Unconfirmed, bat contact suspected',
   'First Kerala outbreak and the first in southern India. Began as a family cluster in Kozhikode and amplified in hospitals. 91% case fatality. The source review counts one further Indian case from 2018 whose district it could not establish; like the review\'s own maps, this map leaves that case off, so India shows 111 of the review\'s 112 national cases. Everything later comes from WHO and the state health departments instead, because the review\'s record stops at the start of 2026: Kozhikode in June and the Telangana cluster in December are not in it. The map\'s India total is therefore larger than the review\'s by design, and the two should not be reconciled.'],
  ['2019','Ernakulam, Kerala',9.98,76.28,1,0,'2019-06','2019-06','Unconfirmed',
   'Single case, survived. Rapid contact tracing of over 300 people contained it.'],
  ['2021','Kozhikode, Kerala',11.25,75.78,1,1,'2021-09','2021-09','Unconfirmed',
   '12-year-old boy; no onward transmission.'],
  ['2023','Kozhikode, Kerala',11.25,75.78,6,2,'2023-09','2023-09','Unconfirmed',
   'Fourth Kerala event. Schools closed and containment zones declared across nine panchayats.'],
  ['2024a','Malappuram, Kerala (July)',11.07,76.07,1,1,'2024-07','2024-07','Unconfirmed','14-year-old boy, Pandikkad.'],
  ['2024b','Malappuram, Kerala (September)',11.07,76.07,1,1,'2024-09','2024-09','Unconfirmed','Separate single-case event.'],
  ['2025a','Malappuram, Kerala (April)',11.07,76.07,1,0,'2025-04','2025-05','Unconfirmed','Survived.'],
  ['2025b','Malappuram, Kerala (June)',11.07,76.07,1,1,'2025-06','2025-07','Unconfirmed',''],
  ['2025c','Palakkad, Kerala (June)',10.78,76.65,1,0,'2025-06','2025-07','Unconfirmed','First ever Nipah case in Palakkad district.'],
  ['2025d','Palakkad, Kerala (July)',10.78,76.65,1,1,'2025-07','2025-07','Unconfirmed','']
].forEach(function(r){
  ev({id:'niv-in-'+r[0], g:'niv', p:'Nipah virus', place:r[1], country:'India',
      lat:r[2], lon:r[3], cases:r[4], deaths:r[5], start:r[6], end:r[7], type:'human',
      route:r[8], host:'Pteropus medius', note:r[9], src:NIVSRC});
});

ev({id:'niv-in-2026', g:'niv', p:'Nipah virus', place:'North 24 Parganas, West Bengal', country:'India',
    lat:22.75, lon:88.80, cases:3, deaths:2, start:'2025-12', end:'2026-02', type:'human',
    route:'Unconfirmed; nosocomial spread', host:'Pteropus medius',
    note:'Re-emergence in eastern India after 19 years. Two hospital workers were infected in late December 2025 and reported on 26 January 2026; 196 contacts were traced and all tested negative. The systematic review records three cases and two deaths for this cluster.',
    src:'ECDC, 29 Jan 2026; ' + NIVSRC});

/* Found in the 17 Dec 2026 refresh. The India Nipah layer was built from the Kim 2026 systematic
 * review, whose record stops at the West Bengal cluster above; this case post-dates it and so was
 * missing. Sourced to WHO's own Disease Outbreak News, not to the review. */
ev({id:'niv-in-2026b', g:'niv', p:'Nipah virus', place:'Ramanattukara, Kozhikode district, Kerala', country:'India',
    lat:11.17, lon:75.83, cases:1, deaths:0, start:'2026-05', end:'2026-07', type:'human',
    route:'Unconfirmed', host:'Pteropus medius',
    note:'Kerala\u2019s only Nipah case of 2026, and the patient survived it. A 43-year-old man from Ward 5 of Ramanattukara Municipality: symptoms from 30 May, admitted 10 June, confirmed by RT-PCR at the National Institute of Virology, Pune on 11 June. He was given ribavirin and a first dose of monoclonal antibody on 12 June, spent about 45 days on a ventilator and was discharged on 7 August. WHO counted 104 contacts by 18 June, 45 of them health and care workers, and no secondary case followed; surveillance was lifted on 22 July after 42 days with none. WHO states the source of infection was not identified, so nothing here ties the case to a particular exposure.',
    src:'WHO Disease Outbreak News 2026-DON609, 25 Jun 2026 (case, dates, contacts, source not identified); Kerala Health Department, reported 22 Jul and 7 Aug 2026 (end of surveillance, recovery)'});

/* ACTIVE as of the 17 Dec 06:29 refresh. Telangana's first documented Nipah outbreak, and the
 * second India case the Kim 2026 review cannot cover. Figures are ECDC's as of 13 Dec; the state's
 * own daily bulletin had reported no new confirmed case since. Route stays `unk` on purpose: the
 * state links the cluster epidemiologically to raw palm toddy, but ECDC records the source as
 * unconfirmed and says not all cases appear linked to one exposure. Filing it under "Date palm sap"
 * would turn a stated suspicion into a finding. */
ev({id:'niv-in-2026c', g:'niv', p:'Nipah virus', place:'Jagtial and Karimnagar districts, Telangana', country:'India',
    lat:18.79, lon:78.91, cases:7, deaths:5, start:'2026-12', end:null, type:'human', active:true,
    route:'Unconfirmed; raw palm toddy suspected, then suspected hospital spread', host:'Pteropus medius',
    note:'Telangana\u2019s first documented Nipah outbreak, and the biggest Indian cluster on this map since Kozhikode in 2018. Seven laboratory-confirmed cases and five deaths as of 13 December 2026, two still under treatment: four cases and three deaths in Jagtial, three cases and two deaths in Karimnagar. Initial cases were confirmed on 2 December and India confirmed the outbreak on 7 December. Two further deaths with compatible symptoms were never tested for Nipah, so the toll here is a floor. The state health department links the cluster epidemiologically to raw palm toddy drunk at a gathering in Jagtial in November, but ECDC records the source as unconfirmed, investigations continue, and officials say not all cases appear linked to a single exposure \u2014 so how this started is not established. The seventh case is a hospital attendant in Karimnagar whom the district medical and health officer suspects was infected at the private hospital where Jagtial suspects were treated; that too is suspected, not confirmed. 280 contacts were in hospital isolation and 299 in home quarantine on 13 December. No new confirmed case or death was reported in the three days to 16 December: the state bulletin for that day records 36 samples tested and all negative, and 515 tested since the outbreak began, of which 508 were negative and seven positive. The bulletin for 19 December, as reported, again records no new case, with 586 samples tested since the outbreak began, and the bulletins reported for 23, 24 and 28 December record no new case either: 675 samples tested in all by 28 December, 668 of them negative and the same seven positive. The last confirmed case was reported on 12 December, so the outbreak had gone fourteen days without one by 28 December. Home quarantine was down to five and hospital isolation to thirteen by then, with 108 contacts having completed quarantine, but contacts must still finish a 21-day quarantine and the outbreak has not been declared over. A separate scare has been ruled out — three people who had travelled from Kagaznagar in Telangana to Sirsa district in Haryana died in December, two of them after falling ill on the train and in hospital in Madhya Pradesh, and Haryana issued a statewide alert on 12 December; all 19 samples from Sirsa then tested negative for Nipah at ICMR-NIV Pune, and post-mortems attributed two of those deaths to a severe lung infection and to cardiac arrest. Haryana is not a second focus of this outbreak.',
    src:'ECDC public health event 2026-EIP-00042, 14 Dec 2026 (7 confirmed, 5 deaths and 2 in treatment as of 13 Dec; confirmation dates; contacts; source unconfirmed); Telangana Directorate of Public Health and Family Welfare daily Nipah bulletin, 11, 13, 16, 19, 23, 24 and 28 Dec 2026, as reported (districts, per-district split, suspected toddy link, hospital attendant, cumulative testing; 19 Dec via Siasat); ICMR-NIV Pune results for Sirsa, Haryana, reported 12 Dec 2026 (19 samples negative)'});

ev({id:'niv-my-1998', g:'niv', p:'Nipah virus', place:'Bukit Pelandok, Negeri Sembilan', country:'Malaysia',
    lat:2.72, lon:101.94, cases:265, deaths:105, start:'1998-09', end:'1999-05', type:'human',
    route:'Bats → intensive pig farms → humans', host:'Pteropus vampyrus, P. hypomelanus',
    note:'The first recognised Nipah outbreak. Orchards planted beside intensive piggeries let fruit bats drop part-eaten fruit into pig pens; pigs amplified the virus and infected farm and abattoir workers. Over a million pigs were culled and the Malaysian pig industry never fully recovered.',
    src:'CDC Nipah; Chua et al. 2000'});
ev({id:'niv-sg-1999', g:'niv', p:'Nipah virus', place:'Singapore abattoirs', country:'Singapore',
    lat:1.29, lon:103.85, cases:11, deaths:1, start:'1999-03', end:'1999-03', type:'human',
    route:'Pigs imported from Malaysia', host:'Pteropus vampyrus',
    note:'Abattoir workers handling pigs imported from the Malaysian outbreak zone. Singapore halted pig imports and the cluster stopped.',
    src:'CDC Nipah'});
ev({id:'niv-ph-2014', g:'niv', p:'Henipavirus (Nipah-like)', place:'Sultan Kudarat, Mindanao', country:'Philippines',
    lat:6.50, lon:124.42, cases:17, deaths:9, start:'2014-03', end:'2014-05', type:'human',
    route:'Horses — slaughter and eating horse meat', host:'Presumed fruit bats',
    note:'Acute encephalitis and meningitis linked to slaughtering sick horses and eating their meat, plus person-to-person spread. Serology indicated a Nipah-like henipavirus. The only henipavirus outbreak recorded in the Philippines.',
    src:'Ching et al. 2015, Emerg Infect Dis'});
ev({id:'niv-cn-langya', g:'niv', p:'Langya henipavirus', place:'Shandong and Henan provinces', country:'China',
    lat:35.00, lon:116.50, cases:35, deaths:0, start:'2018-12', end:'2021-08', type:'human',
    route:'Probable shrew contact, farming', host:'Shrews (bats not implicated)',
    note:'A new henipavirus found in 35 febrile farmers during surveillance. Included for completeness of the henipavirus picture — unlike Nipah and Hendra the reservoir appears to be shrews, not bats. No deaths and no confirmed human-to-human transmission.',
    src:'Zhang et al. 2022, N Engl J Med'});
ev({id:'niv-cn-mengla', g:'niv', p:'Mòjiāng / Mengla henipavirus', place:'Mengla County, Yunnan', country:'China',
    lat:21.48, lon:101.57, cases:null, deaths:null, start:'2012-01', end:'2019-12', type:'reservoir',
    route:null, host:'Rousettus bats',
    note:'Mengla virus (MojV-related) was found in Rousettus bats in southern Yunnan. It uses a different cell receptor from Nipah and Hendra, which widens the henipavirus threat picture beyond the Pteropus-borne viruses.',
    src:'Wu et al. 2014; Wang et al. 2019, Nat Microbiol'});
ev({id:'niv-bd-res', g:'niv', p:'Nipah virus (in bats)', place:'Faridpur and the Nipah belt', country:'Bangladesh',
    lat:23.60, lon:89.84, cases:null, deaths:null, start:'2011-01', end:'2017-12', type:'reservoir',
    route:null, host:'Pteropus medius',
    note:'Six years of catching and re-catching the same roosts showed Nipah circulating in waves rather than continuously: epizootics are multiannual, following several years in which the colony’s immunity declines, and they are local to a roost rather than national. Spillover risk peaks when a bat infection wave meets the December-to-March sap harvest, which is why the human outbreaks are so strongly seasonal. The same work found a Malaysia-clade strain in eastern Bangladesh, so more than one lineage is present.',
    src:'Epstein et al. 2020, PNAS 117(46):29190–201 (project file)'});
ev({id:'niv-in-res', g:'niv', p:'Nipah virus (in bats)', place:'Kerala roosts', country:'India',
    lat:11.40, lon:75.95, cases:null, deaths:null, start:'2018-06', end:'2023-10', type:'reservoir',
    route:null, host:'Pteropus medius',
    note:'A resident reservoir, established outbreak by outbreak. In 2018 the virus sequenced from four patients was 99.7–100% identical to virus from three bats caught nearby — and only 96.15% like the Bangladesh strain, so the bats were the source rather than an import. In 2019 near-complete genomes came out of three more bats at Ernakulam, forming a distinct Indian genotype, and in 2023 four of 44 bats at Kozhikode were positive in liver or spleen while all 321 throat and rectal swabs were negative, which is a warning about how easily swab-only surveys miss this. Antibody prevalence runs about 20% wherever it has been measured, and a 2019 survey found antibody in Karnataka, Tamil Nadu and Puducherry as well, with no virus anywhere.',
    src:'Yadav et al. 2019, Emerg Infect Dis 25(5):1003–6 (PMID 31002049); Sudeep et al. 2021, BMC Infect Dis 21:162 (PMID 33563231); Gokhale et al. 2022, Comp Immunol Microbiol Infect Dis 85:101800 (PMID 35390635); Balasubramanian et al. 2024, Front Microbiol 15:1342170 (PMID 38511004)'});

/* Nipah has been found in bats in six countries, not three. The map carried Bangladesh, India and
 * the Mengla detection in China only until 16 Dec 2026 — missing Malaysia, where the virus was
 * first isolated from a bat at all, and Cambodia and Thailand, which have bat Nipah and no human
 * case on record. Ordered by when the bats were sampled. */
ev({id:'niv-my-res', g:'niv', p:'Nipah virus (in bats)', place:'Island flying-fox roosts, Tioman Island',
    country:'Malaysia', lat:2.79, lon:104.17, cases:null, deaths:null,
    start:'1999-01', end:'1999-12', type:'reservoir', route:null,
    host:'Pteropus hypomelanus (isolates); antibodies also in Pteropus vampyrus',
    note:'The record the whole Nipah reservoir story rests on, and the map had no bat detection for Malaysia at all until December 2026. Surveillance during the 1998–99 epidemic found neutralising antibodies mainly in island and Malayan flying foxes but could isolate nothing from the bats themselves. The team switched to collecting urine from beneath the roosts and swabbing half-eaten fruit, and got three isolates — two from urine, one from a fruit swab. Sequencing 11,200 nucleotides put them five to six bases from the virus taken out of the patients. The same 1999 urine collection also turned up Tioman virus, which is how the island is on the record.',
    src:'Chua et al. 2002, Microbes Infect 4(2):145–51 (PMID 11880045); Chua et al. 2002, Arch Virol 147(7):1323–48 (PMID 12111411, names the island and the 1999 collection)'});
ev({id:'niv-kh-res', g:'niv', p:'Nipah virus (in bats)', place:'Lyle\u2019s flying-fox roosts', country:'Cambodia',
    lat:11.90, lon:104.90, cases:null, deaths:null, start:'2000-01', end:'2000-12', type:'reservoir',
    route:null, host:'Pteropus lylei',
    note:'Virus in the bats, never yet in a person. Of 1,072 bat sera tested in a 2000 survey, only Lyle’s flying foxes carried antibodies reactive to Nipah; six other species were negative, and seroneutralisation on a subset confirmed it. One virus closely related to Nipah was grown from 769 urine samples collected under the roosts. All eight exposed people tested were negative, and Cambodia has still never recorded a human case. An earlier survey of bats sold at restaurants had found antibodies in 11 of 96.',
    src:'Reynes et al. 2005, Emerg Infect Dis 11(7):1042–7 (PMID 16022778); Olson et al. 2002, Emerg Infect Dis 8(9):987–8 (PMID 12194780, the restaurant survey)'});
ev({id:'niv-th-res', g:'niv', p:'Nipah virus (in bats)', place:'Seven provinces of central Thailand',
    country:'Thailand', lat:14.20, lon:100.60, cases:null, deaths:null,
    start:'2002-01', end:'2007-06', type:'reservoir', route:null, host:'Pteropus lylei',
    note:'Both Nipah lineages circulate here and no human case has ever been recorded. Antibodies turned up in 82 of 1,304 bats and RNA in their saliva and urine; a monthly survey across seven central provinces from 2005 to 2007 then found both the Malaysian and the Bangladesh strain in the urine of Lyle’s flying foxes, the Bangladesh strain dominant. Virus recovery peaked in May. At the two sites watched month by month the Bangladesh strain appeared almost only from April to June, while the Malaysian strain was spread across December to June — which the authors read as evidence that something other than contact during breeding drives the shedding.',
    src:'Wacharapluesadee et al. 2005, Emerg Infect Dis 11(12):1949–51 (PMID 16485487); Wacharapluesadee et al. 2010, Vector Borne Zoonotic Dis 10(2):183–90 (PMID 19402762)'});

/* Three more Nipah bat detections, found in the 17 Dec 2026 surveillance sweep. The 16 Dec
 * reservoir sweep had declared this layer complete against PubMed; it was not. Indonesia and
 * Timor-Leste both carry published Nipah genome and have never recorded a human case, so both
 * become watchlist rows. Ordered by when the bats were sampled. */
ev({id:'niv-id-res', g:'niv', p:'Nipah virus (in bats)', place:'Deli Serdang, North Sumatra',
    country:'Indonesia', lat:3.42, lon:98.80, cases:null, deaths:null,
    start:'2009-01', end:'2009-12', type:'reservoir', route:null, host:'Pteropus vampyrus',
    note:'Published in 2013 and still missing from this map until 17 December 2026 — the record that showed the reservoir sweep of the day before was not complete. Seventy-one Malayan flying foxes were sampled at two sites near Medan in 2009, and four samples from Deli Serdang carried Nipah genome by both real-time and conventional PCR, all traceable to a single adult female. That gives an excretion prevalence of 1.4% (95% CI 0.04–7.6%) — a point-in-time figure the authors warn against over-reading. The matrix-gene sequence aligned 100% with the 1999 Malaysian human isolate and 99.6% with Malaysian bat virus, so this is the Malaysia genotype rather than the Bangladesh one. Serology was far broader than the virus: 29 of 69 sera reacted and nine reacted strongly. Indonesia has never recorded a human Nipah case.',
    src:'Sendow et al. 2013, PLoS One 8(7):e69544 (PMID 23894501)'});
ev({id:'niv-tl-res', g:'niv', p:'Nipah virus (in bats)', place:'Cova Lima District, around Suai',
    country:'Timor-Leste', lat:-9.31, lon:125.26, cases:null, deaths:null,
    start:'2013-01', end:'2013-12', type:'reservoir', route:null,
    host:'Pteropus vampyrus and Rousettus amplexicaudatus',
    note:'The eastern edge of Nipah’s known range, found by a study asking whether Wallace’s Line bounds the virus; it extends the PCR-detected range 2,500 km southwest of peninsular Malaysia. The date shown is the publication year because the paper does not say when the Timor bats were caught — its Australian sampling was 2004–05 and its ethics permit dates from 2003. Of 82 fruit bats from Cova Lima, Nipah genome appeared in the blood of one Malayan flying fox and the saliva of four Geoffroy’s rousettes, and a 357-nucleotide nucleocapsid fragment from one rousette urine sample matched Malaysian isolates exactly. Twenty-two of 51 flying foxes had neutralising antibody, 19 at titres pointing to Nipah rather than Hendra. Read the PCR carefully: cycle thresholds ran 38.5 to 43, at the edge of detection, and nothing could be grown from any positive sample, so it is the sequence rather than the PCR alone that carries this record. The same study found no Nipah in Sulawesi, Sumba or Papua New Guinea. Timor-Leste has never recorded a human case.',
    src:'Breed et al. 2013, PLoS One 8(4):e61316 (PMID 23637812)'});
ev({id:'niv-id-res-java', g:'niv', p:'Nipah virus (in bats)', place:'Magelang market, Central Java',
    country:'Indonesia', lat:-7.47, lon:110.22, cases:null, deaths:null,
    start:'2021-09', end:'2021-09', type:'reservoir', route:null, host:'Pteropus hypomelanus',
    note:'Twelve years after the Sumatra detection and 1,700 km east of it, two of 64 island flying foxes carried Nipah genome in rectal swabs, confirmed by Sanger sequencing of the nucleocapsid gene (GenBank PQ684035 and PQ684036). Malaysia genotype again, 99.25% identical to virus from Lyle’s flying foxes in Cambodia, and the two Indonesian sequences resemble each other, which the authors read as local circulation rather than a single import. One caveat decides how this dot should be read: the bats were bought from traders at animal markets in Magelang Regency, so the coordinate marks the market, not the roost — where these bats were caught is unknown. That is also the point of the finding, since caged bats for sale on the most densely populated island in the country put people and virus in the same room.',
    src:'Putro et al. 2025, Emerg Infect Dis 31(4):867–70 (PMID 40133049)'});


/* ===================== AUSTRALIA AND OCEANIA (added 2026-12-26) =====================
 * The first pathogens on this map that are endemic to neither Asia nor Africa. Until the base
 * map was replaced, none of this could even be drawn: every site below is east of 148E, the
 * old projection's right edge, and the old audit failed any event outside it.
 *
 * Hendra belongs in the henipavirus group on the virology -- it is the type species -- and it
 * raises the one trap this map has fallen into before, in a new costume. There have been 68
 * Hendra incidents in horses and 7 human cases. Putting the 68 into the human events array
 * would give Australia a seasonal window computed on horses while every other window on this
 * map is computed on people. The equine record is therefore ONE context event, which
 * seasonality() skips along with every other non-human event, and the seven human cases are
 * seven human events. Do not "promote" the context event. */
ev({id:'niv-au-1994a', g:'niv', p:'Hendra virus', place:'Hendra, Brisbane', country:'Australia',
    lat:-27.42, lon:153.07, cases:2, deaths:1, start:'1994-09', end:'1994-10', type:'human',
    route:'Infected horses; close contact with their secretions', host:'Pteropus alecto and P. poliocephalus',
    note:'The outbreak that gave the virus its name, in a racing stable in the Brisbane suburb of Hendra. Thirteen horses and the trainer died; a stable hand fell ill and recovered. The virus was called equine morbillivirus before it was renamed after the suburb. This is a bat virus that reaches people only through a horse: no human case anywhere has been traced directly to a bat.',
    src:'NSW Health, summary of human cases of Hendra virus infection'});
ev({id:'niv-au-1995', g:'niv', p:'Hendra virus', place:'Mackay, north Queensland', country:'Australia',
    lat:-21.14, lon:149.19, cases:1, deaths:1, start:'1995-10', end:'1995-10', type:'human',
    route:'Infected horses; close contact with their secretions', host:'Pteropus alecto and P. poliocephalus',
    note:'A horse trainer died of encephalitis thirteen months after helping a vet perform post-mortems on two horses, having had a brief illness at the time of the exposure and then recovered from it. Plotted at the month of his fatal illness, not of the exposure in August 1994, which is earlier than the Brisbane outbreak and makes this the first Hendra infection to have happened. A latent infection that re-emerged more than a year later is the kind of thing a map of onset dates cannot show.',
    src:'NSW Health, summary of human cases of Hendra virus infection'});
ev({id:'niv-au-2004', g:'niv', p:'Hendra virus', place:'Cairns, north Queensland', country:'Australia',
    lat:-16.92, lon:145.77, cases:1, deaths:0, start:'2004-10', end:'2004-12', type:'human',
    route:'Infected horses; close contact with their secretions', host:'Pteropus alecto and P. poliocephalus',
    note:'A veterinary practitioner in her twenties had a mild influenza-like illness after performing a post-mortem on an infected horse with heavy exposure to its blood and respiratory secretions. She recovered. Four of the seven human cases on record are veterinary or stable workers exposed during or just after a post-mortem.',
    src:'NSW Health, summary of human cases of Hendra virus infection'});
ev({id:'niv-au-2008', g:'niv', p:'Hendra virus', place:'Redlands, Brisbane', country:'Australia',
    lat:-27.53, lon:153.26, cases:2, deaths:1, start:'2008-07', end:'2008-08', type:'human',
    route:'Infected horses; close contact with their secretions', host:'Pteropus alecto and P. poliocephalus',
    note:'Two veterinary hospital staff developed encephalitis after a post-mortem on an infected horse and a nasal lavage on a horse that fell ill afterwards. One died. This outbreak, and the one the following year, are why Australian veterinary practice around horses with unexplained fever changed.',
    src:'NSW Health, summary of human cases of Hendra virus infection'});
ev({id:'niv-au-2009', g:'niv', p:'Hendra virus', place:'Cawarral, near Rockhampton', country:'Australia',
    lat:-23.25, lon:150.78, cases:1, deaths:1, start:'2009-08', end:'2009-09', type:'human',
    route:'Infected horses; close contact with their secretions', host:'Pteropus alecto and P. poliocephalus',
    note:'A 55-year-old veterinarian died of encephalitis after performing nasal endoscopy on a febrile horse, without gloves or respiratory protection. The horse was confirmed to have Hendra virus afterwards. Of the seven human cases on record, four have died.',
    src:'NSW Health, summary of human cases of Hendra virus infection'});
/* NOT a human event, on purpose. See the note at the head of this section. */
ev({id:'niv-au-horses', g:'niv', p:'Hendra virus (in horses)', place:'Queensland and New South Wales',
    country:'Australia', lat:-26.50, lon:152.20, cases:null, deaths:null,
    start:'1994-08', end:'2025-07', type:'context', route:null, host:'Pteropus spp.',
    note:'Sixty-eight separate Hendra incidents in horses between August 1994 and July 2025, 43 in Queensland and 25 in New South Wales: 90 confirmed horses dead and 20 more untested but dead. Set that against seven human cases in the same 31 years. This is where the spillover actually happens, and the horse is the only route by which the virus has ever reached a person. 2011 was the worst year by a wide margin, with 18 incidents. The published mid-year clustering of these incidents is real, but it is a pattern in HORSES, so this map does not compute a spillover season from it -- every other season on this map is computed from human outbreaks, and mixing the two units is how a map says something confident and wrong.',
    src:'Queensland Department of Agriculture and Fisheries, summary of Hendra virus incidents in horses, as at 31 July 2025'});
ev({id:'niv-au-res', g:'niv', p:'Hendra virus (in bats)', place:'Flying-fox camps, Queensland and New South Wales',
    country:'Australia', lat:-27.47, lon:153.03, cases:null, deaths:null,
    start:'1996-01', end:'2000-08', type:'reservoir', route:null,
    host:'Pteropus poliocephalus and P. alecto',
    note:'The isolations that proved the reservoir, and they came from the reproductive tract: three isolates from the uterine fluid and from pooled foetal lung and liver of one grey-headed flying fox, and one from the foetal lung of a black flying fox. The hypothesis the team tested was that the virus is shed around birth, and they targeted the reproductive tract because of it. Over 20% of flying foxes in eastern Australia carry neutralising antibody. Note what the virus has never done here: in more than thirty years it has not once passed from a bat to a person without a horse in between.',
    src:'Halpin et al. 2000, J Gen Virol 81(Pt 8):1927\u201332 (PMID 10900029); seroprevalence from Halpin et al. 1999, Vet Microbiol 68(1\u20132):83\u20137 (PMID 10501164)'});

/* ================================= MARBURG ================================= */
const MB = 'CDC Marburg outbreak history';
[
  ['za-1975','Johannesburg (exposure in Zimbabwe)','South Africa',-26.20,28.05,3,1,'1975-02','1975-03','Unknown; recent travel in Zimbabwe',
   'The first Marburg event in Africa after the 1967 laboratory outbreak in Europe, and the first anywhere traced to a natural exposure rather than imported monkeys. A man admitted to hospital in Johannesburg after travelling in Zimbabwe died; his travelling companion and a nurse who cared for him both fell ill and both recovered. CDC gives a 33% case fatality for this event without printing case counts, so the three cases and one death here are read off its narrative rather than a table.',
   MB + ' (figures derived from its narrative, which prints no table for 1975)'],
  ['ke-1980','Mount Elgon National Park','Kenya',1.13,34.55,2,1,'1980-01','1980-01','Cave exposure',
   'Index case had visited Kitum Cave, which holds large Rousettus aegyptiacus colonies.',MB],
  ['ke-1987','Kitum Cave, Mount Elgon','Kenya',1.14,34.55,1,1,'1987-08','1987-08','Cave exposure',
   'The classic cave-exposure case, and a key clue that the reservoir lives in caves.',MB],
  ['cd-1998','Durba and Watsa','Dem. Rep. Congo',3.17,29.50,154,128,'1998-10','2000-09','Mining',
   'Gold miners working the flooded Goroumbwa mine. Genetic analysis showed repeated independent introductions from bats over two years rather than one transmission chain — the first strong evidence of a cave-dwelling reservoir.',MB],
  ['ao-2004','Uíge Province','Angola',-7.61,15.06,252,227,'2004-10','2005-07','Unknown; hospital amplification',
   'The deadliest Marburg outbreak recorded, with 90% case fatality and heavy paediatric involvement through contaminated injection equipment. Direct bat spillover was never demonstrated. The Angola lineage was later found in bats 4,000 km away in Sierra Leone.',MB],
  ['ug-2007','Kitaka mine, Kamwenge District','Uganda',0.19,30.48,4,1,'2007-06','2007-09','Mining',
   'Miners working a cave occupied by roughly 100,000 Egyptian rousettes. Kitaka became the field site that proved ERBs are the reservoir.',MB],
  ['ug-2008','Maramagambo Forest (tourist cave)','Uganda',-0.35,30.00,2,1,'2008-01','2008-07','Tourist cave visit',
   'Two tourists, Dutch and American, infected in the Python Cave; both were diagnosed after returning home. The first clear case of tourism-driven Marburg exposure.',MB],
  ['ug-2012','Ibanda, Kabale, Mbarara and Kampala','Uganda',-0.13,30.49,15,4,'2012-10','2012-12','Unknown',null,MB],
  ['ug-2014','Kampala','Uganda',0.31,32.58,1,1,'2014-09','2014-10','Unknown','A health worker; no onward transmission.',MB],
  ['ug-2017','Kween District, Mount Elgon','Uganda',1.33,34.53,4,3,'2017-10','2017-12','Bat hunting',
   'Family cluster; the index case hunted bats in a cave on Mount Elgon.',MB],
  ['gn-2021','Guéckédou Prefecture','Guinea',8.56,-10.13,1,1,'2021-08','2021-09','Unknown',
   'First Marburg case in West Africa, in the same forest region where the 2014 Ebola epidemic began.',MB],
  ['gh-2022','Ashanti Region','Ghana',6.70,-1.62,3,2,'2022-06','2022-09','Unknown','First Marburg outbreak in Ghana.',MB],
  ['gq-2023','Kie-Ntem, Littoral and Centro Sur','Eq. Guinea',1.90,11.00,39,35,'2023-01','2023-06','Unknown',
   '16 confirmed and 23 probable cases across several provinces; every probable case died.',MB],
  ['tz-2023','Kagera Region','Tanzania',-1.33,31.81,9,6,'2023-03','2023-06','Unknown','First Marburg outbreak in Tanzania.',MB],
  ['rw-2024','Kigali and six other districts','Rwanda',-1.94,30.06,66,15,'2024-09','2024-12','Probable mine exposure; hospital amplification',
   'The largest Marburg outbreak outside Angola and DRC, and by far the lowest case fatality on record at 23%. Over 80% of cases were health workers in intensive care units. A candidate vaccine and remdesivir were deployed under trial protocols within days — the fastest filovirus countermeasure rollout to date.',
   'Nsanzimana 2025, NEJM (project file)'],
  ['tz-2025','Kagera Region','Tanzania',-1.33,31.81,10,10,'2025-01','2025-03','Unknown',
   'Second Kagera outbreak in two years. All patients died. Declared over on 13 March 2025.',MB],
  ['et-2025','Jinka town, South Ethiopia Regional State','Ethiopia',5.78,36.57,14,9,'2025-11','2025-12','Unknown',
   "Ethiopia's first ever Marburg outbreak, confirmed on 14 November 2025. A One Health investigation found fruit bats in the area but the source of infection was not identified. 206 contacts were followed.",
   'WHO DON585, 21 Nov 2025; CDC']
].forEach(function(r){
  ev({id:'mbg-'+r[0], g:'mbg', p:'Marburg virus', place:r[1], country:r[2], lat:r[3], lon:r[4],
      cases:r[5], deaths:r[6], start:r[7], end:r[8], type:'human', route:r[9],
      host:'Rousettus aegyptiacus', note:r[10], src:r[11]});
});

/* Marburg has been found in bats in seven countries, not three. The map carried Uganda, South
 * Africa and Sierra Leone only until 16 Dec 2026. The Democratic Republic of the Congo (1999),
 * Gabon (2005), Kenya (2007) and Zambia (2018) were each published and each missed — including
 * the earliest filovirus detection in any bat, and the only one that was not an Egyptian rousette.
 * Ordered by when the bats were caught, not by when the paper appeared. */
ev({id:'mbg-cd-res', g:'mbg', p:'Marburg virus (in bats)', place:'Goroumbwa Mine, Durba',
    country:'Dem. Rep. Congo', lat:3.18, lon:29.54, cases:null, deaths:null,
    start:'1999-05', end:'1999-10', type:'reservoir', route:null,
    host:'Rousettus aegyptiacus, Rhinolophus eloquens and Miniopterus inflatus',
    note:'The earliest filovirus detection in any bat, by the date the bats were caught — though the paper did not appear for another eight years. Marburg RNA turned up in 12 bats netted at the mine whose flooding ended the Durba epidemic: 7 of 197 eloquent horseshoe bats (3.6%), 4 of 127 Egyptian rousettes (3.1%) and 1 of 33 greater long-fingered bats (3.0%). Antibodies were in 20.5% of the rousettes and 9.7% of the horseshoe bats, and no live virus could be grown from any of them. This is the only place Marburg has ever been found in bats that are not rousettes, and one of the bat sequences matched a human isolate taken in Zimbabwe in 1975. At least 10,000 rousettes roosted in the upper galleries.',
    src:'Swanepoel et al. 2007, Emerg Infect Dis 13(12):1847–51 (PMID 18258034)'});
ev({id:'mbg-ga-res', g:'mbg', p:'Marburg virus (in bats)', place:'Caves in midwestern and southeastern Gabon',
    country:'Gabon', lat:-1.30, lon:12.30, cases:null, deaths:null,
    start:'2005-01', end:'2010-06', type:'reservoir', route:null, host:'Rousettus aegyptiacus',
    note:'The detection that put the name Egyptian rousette on this virus. Of 1,138 bats of ten species netted across Gabon and northwest Republic of the Congo, four were positive and all four were rousettes, trapped near caves in 2005 and early 2006 at two sites 250 km apart; antibodies showed up in 29 rousettes and in none of the other nine species. The Gabonese viruses form a lineage of their own, about 5% from the Angola strain. A second team found Marburg again in a rousette from a cave in northern Gabon in 2009, which is why the virus is now called enzootic there. No human Marburg case has ever been recorded in Gabon.',
    src:'Towner et al. 2007, PLoS ONE 2(8):e764 (PMID 17712412); Maganga et al. 2011, J Infect Dis 204 Suppl 3:S800–3 (PMID 21987754, northern Gabon)'});
ev({id:'mbg-ke-res', g:'mbg', p:'Marburg virus (in bats)', place:'Kitum Cave, Mount Elgon', country:'Kenya',
    lat:1.07, lon:34.75, cases:null, deaths:null, start:'2007-06', end:'2007-07', type:'reservoir',
    route:null, host:'Rousettus aegyptiacus',
    note:'Marburg RNA in a single apparently healthy pregnant female rousette caught at Kitum Cave in July 2007 — the same cave both of Kenya’s human cases are traced to, in 1980 and 1987, and both of those people died. 272 bats from across Kenya were screened and this was the only positive; 75 further rousettes from Kitum and neighbouring Makingeni Cave were negative, and the band was faint enough that the viral load must have been very low. The sequence sits closest to the two viruses from the original 1967 European laboratory outbreak rather than to Kenya’s own earlier human isolates.',
    src:'Kuzmin et al. 2010, Emerg Infect Dis 16(2):352–4 (PMID 20113584)'});
ev({id:'mbg-ug-res', g:'mbg', p:'Marburg virus (in bats)', place:'Kitaka Cave and Python Cave', country:'Uganda',
    lat:0.19, lon:30.48, cases:null, deaths:null, start:'2007-01', end:'2012-12', type:'reservoir',
    route:null, host:'Rousettus aegyptiacus',
    note:'Years of catching, marking and recatching the same colonies showed infection peaking twice a year among juvenile bats, roughly when the females give birth — and 83% of all Marburg and Ravn spillovers on record, 54 of 65 cases, fall inside those two windows. That makes this the one reservoir on the map with a predictable seasonal risk window. About 2.5% of the 1,622 bats tested at Python Cave were actively infected.',
    src:'Amman et al. 2012, PLoS Pathog 8(10):e1002877 (PMID 23055920)'});
ev({id:'mbg-za-res', g:'mbg', p:'Marburg virus (in bats)', place:'Matlapitsi Cave, Limpopo', country:'South Africa',
    lat:-24.20, lon:30.10, cases:null, deaths:null, start:'2013-01', end:'2017-12', type:'reservoir',
    route:null, host:'Rousettus aegyptiacus',
    note:'Marburg at the southern edge of the Egyptian rousette range. Among bats recaptured at this cave, 19.1% had seroconverted between captures, and the RNA recovered in 2013–14 was closest to the 1975 Ozolin strain — the virus from South Africa’s only human cases. In 2017 the same colony was shedding virus in its faeces, and those sequences were closest to Ravn virus instead, so both members of the genus circulate here.',
    src:'Paweęska et al. 2018, Emerg Infect Dis 24(6):1134–7 (PMID 29774854); Paweęska et al. 2020, Emerg Infect Dis 26(12):3051–5 (PMID 33219802, shedding in 2017)'});
ev({id:'mbg-sl-res', g:'mbg', p:'Marburg virus (in bats)', place:'Moyamba, Koinadugu and Kono districts',
    country:'Sierra Leone', lat:8.65, lon:-11.40, cases:null, deaths:null,
    start:'2017-11', end:'2018-12', type:'reservoir', route:null, host:'Rousettus aegyptiacus',
    note:'First evidence of Marburg virus in West Africa. Active infection in about 2.5% of Egyptian rousettes, from 1,755 bats of 42 species sampled; the isolates were Angola-like. No human case had ever been recorded in Sierra Leone — the virus was found before anyone got sick.',
    src:'Amman et al. 2020, Nat Commun 11:510 (PMID 31980636; project file)'});
ev({id:'mbg-zm-res', g:'mbg', p:'Marburg virus (in bats)', place:'Cave in Lusaka Province', country:'Zambia',
    lat:-15.40, lon:28.30, cases:null, deaths:null, start:'2018-09', end:'2018-09', type:'reservoir',
    route:null, host:'Rousettus aegyptiacus',
    note:'Two of 25 cave-dwelling rousettes caught in September 2018 carried Marburg virus, 99.1% identical in the nucleoprotein gene to the virus behind the Durba epidemic some 2,000 km north and in the Marburg rather than the Ravn lineage. Zambia has never recorded a human case. Sampling that began in 2014 had found antibodies in 43.8% of the colony, peaking every November and December, but never the virus itself. One caution against carrying the Ugandan seasonal model south: these bats give birth once a year, not twice, so the twice-yearly juvenile pulse that predicts Ugandan spillovers need not apply here.',
    src:'Kajihara et al. 2019, Emerg Infect Dis 25(8):1577–80 (PMID 31146800)'});

/* The outbreak the virus is NAMED AFTER was missing from this map until 2026-12-26, because it
 * happened in Europe and this map was Asia and Africa. CDC's Marburg outbreak history has four
 * rows outside those two continents; two of them (Netherlands and United States, 2008) are the
 * two tourists already plotted at Python Cave as mbg-ug-2008, where they were infected, and the
 * remaining two are this one and a 1990 Russian laboratory case still waiting on a primary
 * source. A layer checked against CDC was checked against CDC's African rows. */
ev({id:'mbg-de-1967', g:'mbg', p:'Marburg virus', place:'Marburg an der Lahn and Frankfurt am Main (then West Germany)',
    country:'Germany', lat:50.81, lon:8.77, cases:31, deaths:7, start:'1967-08', end:'1967-11',
    type:'human', route:'Monkeys imported from Uganda', host:'Chlorocebus aethiops (imported grivets); reservoir not identified until 2007',
    note:'The first filovirus outbreak ever recognised, and the one that gave the virus and the disease their names. Workers preparing poliomyelitis vaccine fell ill after necropsying grivets imported from Uganda for their kidney cells, at three sites at once: Marburg an der Lahn and Frankfurt am Main in West Germany, and, about four weeks later, Belgrade in Yugoslavia. Thirty-one patients — 25 primary infections from the monkeys and six secondary ones from the patients — of whom seven died; a thirty-second case was diagnosed retrospectively. The agent was isolated and identified within three months. Two of the 31 were in Belgrade, which is why this marker stands for cases in what is now Serbia as well as Germany: no source consulted breaks the seven deaths down by city, so splitting the event would mean inventing that split. Marburg got the name because it had the most cases. The reservoir was not found for another forty years, and when it was, it was a bat.',
    src:'Brauburger et al. 2012, Viruses 4(10):1878–1927 (PMID 23202446) for the 31 cases and 7 deaths; Ristanovi\u0107 et al. 2020, Microbiol Mol Biol Rev 84(2):e00095-19 (PMID 32404328) for the two Belgrade infections; CDC Marburg outbreak history, which gives the same 31 and 7 for Germany and Yugoslavia together. ECDC\u2019s factsheet gives 37 and 9 for 1967 and names only Marburg and Belgrade; the figures here follow the two peer-reviewed reviews and CDC, which agree.'});

/* ================================== EBOLA ================================== */
const EB = 'CDC Ebola outbreak history';
[
  ['cd-1976','Yambuku, Équateur','Dem. Rep. Congo',2.85,22.25,'Ebola virus (Zaire)',318,280,'1976-08','1976-11',
   'The first recognised Ebola outbreak, at a mission hospital near the Ebola River. Reused needles drove much of the spread.'],
  ['sd-1976','Nzara and Maridi','S. Sudan',4.64,28.25,'Sudan virus',284,151,'1976-06','1976-11',
   'Index cases worked in a cotton factory whose roof space held large colonies of insectivorous bats.'],
  ['cd-1977','Tandala village','Dem. Rep. Congo',2.75,19.60,'Ebola virus (Zaire)',1,1,'1977-06','1977-06',null],
  ['sd-1979','Nzara and Yambio','S. Sudan',4.64,28.25,'Sudan virus',34,22,'1979-07','1979-10',
   'Recurrence at the same cotton factory as 1976.'],
  ['ga-1994','Makokou area','Gabon',0.57,12.86,'Ebola virus (Zaire)',51,31,'1994-12','1995-02',null],
  ['ci-1994','Taï Forest','Côte d\'Ivoire',5.75,-7.35,'Taï Forest virus',1,0,'1994-11','1994-11',
   'A scientist who performed a necropsy on a chimpanzee. The only recorded human case of this species, and she survived.'],
  ['cd-1995','Kikwit','Dem. Rep. Congo',-5.04,18.82,'Ebola virus (Zaire)',315,254,'1995-01','1995-07',
   'The outbreak that put Ebola into public consciousness; heavy transmission in hospitals before precautions were introduced.'],
  ['ga-1996a','Mayibout 2','Gabon',1.28,13.20,'Ebola virus (Zaire)',31,21,'1996-01','1996-03',
   'Villagers butchered a chimpanzee found dead in the forest. Nineteen of those who handled it fell ill.'],
  ['ga-1996b','Booué','Gabon',-0.09,11.94,'Ebola virus (Zaire)',60,45,'1996-07','1997-01',null],
  ['za-1996','Johannesburg (imported from Gabon)','South Africa',-26.20,28.04,'Ebola virus (Zaire)',2,1,'1996-11','1996-11',
   'A nurse who treated an infected doctor evacuated from Gabon.'],
  /* Gulu was missing from this map entirely until 2026-12-16 — the Sudan virus series jumped
   * from 1979 straight to 2004, leaving out the largest Sudan virus outbreak ever recorded. */
  ['ug-2000','Gulu, Masindi and Mbarara Districts','Uganda',2.77,32.30,'Sudan virus',425,224,'2000-10','2001-02',
   'The largest Sudan virus outbreak ever recorded, and still the second-largest filovirus outbreak in Uganda\'s history. CDC recorded 393 presumptive cases in Gulu, 27 in Masindi and 5 in Mbarara; 218 of the 425 were laboratory confirmed. Deaths are not broken down by district, so this stays one point. Spread was driven by funeral contact with the dead, within families, and inside hospitals. Dr Matthew Lukwiya, who recognised the outbreak at Lacor Hospital, died of it in December 2000. The original introduction was never traced.'],
  ['ga-2001','La Zadié, Ivindo and Mpassa','Gabon',1.00,13.50,'Ebola virus (Zaire)',65,53,'2001-10','2002-03',
   'Part of a cross-border outbreak with the Republic of Congo, alongside a severe great-ape die-off.'],
  ['cg-2001','Mbomo and Kéllé, Cuvette-Ouest','Congo',0.47,14.70,'Ebola virus (Zaire)',59,44,'2001-10','2002-03',null],
  ['cg-2003a','Mbomo and Kéllé, Cuvette-Ouest','Congo',0.47,14.70,'Ebola virus (Zaire)',143,128,'2003-01','2003-04',
   'One of several outbreaks tied to gorilla and chimpanzee die-offs in the same forest block.'],
  ['cg-2003b','Mbomo district, Cuvette-Ouest','Congo',0.47,14.70,'Ebola virus (Zaire)',35,29,'2003-11','2003-12',null],
  ['sd-2004','Yambio County','S. Sudan',4.57,28.40,'Sudan virus',17,7,'2004-05','2004-07',null],
  ['cg-2005','Etoumbi','Congo',0.02,14.92,'Ebola virus (Zaire)',12,10,'2005-04','2005-05',null],
  ['cd-2007','Luebo and Mweka, Kasai Occidental','Dem. Rep. Congo',-5.34,21.42,'Ebola virus (Zaire)',264,187,'2007-05','2007-11',
   'Linked to a large seasonal fruit-bat migration through the area and to bat hunting — one of the clearest ecological links between bat movement and a human outbreak.'],
  ['ug-2007','Bundibugyo District','Uganda',0.71,30.06,'Bundibugyo virus',131,42,'2007-08','2008-02',
   'Discovery of Bundibugyo virus, a fifth ebolavirus species, with notably lower lethality than Zaire or Sudan virus.'],
  ['cd-2008','Mweka and Luebo, Kasai Occidental','Dem. Rep. Congo',-5.34,21.42,'Ebola virus (Zaire)',32,15,'2008-12','2009-02',null],
  ['ug-2011','Luwero District','Uganda',0.84,32.47,'Sudan virus',1,1,'2011-05','2011-05',null],
  ['ug-2012a','Kibaale District','Uganda',0.80,31.07,'Sudan virus',11,4,'2012-06','2012-10',null],
  ['cd-2012','Isiro, Orientale','Dem. Rep. Congo',2.77,27.62,'Bundibugyo virus',62,34,'2012-06','2012-11',null],
  ['ug-2012b','Luwero, Jinja and Nakasongola','Uganda',0.84,32.47,'Sudan virus',6,3,'2012-11','2013-01',null],
  /* The 2013-16 West Africa epidemic is THREE country events, not one. It used to be a single
   * dot at Meliandou carrying all 28,610 cases — 46% of every case on this map, on one village.
   * Worse, Nigeria, Mali and Senegal already existed as their own events, so their 29 cases were
   * counted twice. CDC's case-count table gives totals per country; the six African countries sum
   * to 28,645 cases and 11,324 deaths, and with the 7 cases exported to Europe and North America
   * (1 death) that reaches CDC's published overall total of 28,652 and 11,325. Do not re-merge. */
  ['gn-2013','Meliandou, Guéckédou and nationwide','Guinea',8.63,-10.06,'Ebola virus (Zaire)',3814,2544,'2013-12','2016-06',
   'Where the largest filovirus epidemic in history began. The index case was a toddler in Meliandou; a hollow tree colonised by Mops condylurus free-tailed bats, which the village children played around, is the leading hypothesis for the spillover. These are Guinea\'s national totals (suspected, probable and confirmed) — Liberia and Sierra Leone are plotted separately. The epidemic drove the first licensed Ebola vaccine.'],
  ['lr-2014','Monrovia and nationwide','Liberia',6.31,-10.80,'Ebola virus (Zaire)',10678,4810,'2014-03','2016-06',
   'The highest death toll of the epidemic. Transmission reached Monrovia\'s dense West Point and New Kru Town neighbourhoods, and the health system collapsed under it — more than 180 health workers died. Declared free in May 2015, with flare-ups until the final declaration in June 2016.'],
  ['sl-2014','Freetown and nationwide','Sierra Leone',8.48,-13.23,'Ebola virus (Zaire)',14124,3956,'2014-05','2016-03',
   'The largest case count of the epidemic. Seeded across the border from Guéckédou into Kailahun, then through Kenema and on to Freetown. Declared free in November 2015 with a flare-up in January 2016; the final declaration came in March 2016.'],
  ['cd-2014','Boende area, Équateur','Dem. Rep. Congo',-0.28,20.88,'Ebola virus (Zaire)',69,49,'2014-07','2014-11',
   'Unconnected to the West Africa epidemic running at the same time.'],
  ['ng-2014','Lagos and Port Harcourt','Nigeria',6.52,3.38,'Ebola virus (Zaire)',20,8,'2014-07','2014-10',
   'Seeded by one air traveller from Liberia. Aggressive contact tracing stopped it within three months — the textbook containment case.'],
  ['ml-2014','Bamako and Kayes','Mali',12.64,-8.00,'Ebola virus (Zaire)',8,6,'2014-10','2014-12',null],
  ['sn-2014','Dakar','Senegal',14.72,-17.47,'Ebola virus (Zaire)',1,0,'2014-08','2014-09',null],
  ['cd-2017','Likati, Bas-Uélé','Dem. Rep. Congo',3.20,24.00,'Ebola virus (Zaire)',8,4,'2017-04','2017-07',null],
  ['cd-2018a','Bikoro, Équateur','Dem. Rep. Congo',-0.75,18.12,'Ebola virus (Zaire)',54,33,'2018-04','2018-07',
   'First outbreak in which the rVSV-ZEBOV vaccine was used at scale under a ring-vaccination protocol.'],
  ['cd-2018b','North Kivu, Ituri and South Kivu','Dem. Rep. Congo',0.56,29.47,'Ebola virus (Zaire)',3470,2287,'2018-08','2020-06',
   'The second-largest Ebola epidemic, fought in an active conflict zone with repeated attacks on treatment centres. First large-scale use of monoclonal antibody therapies, which cut mortality sharply for early-presenting patients. These are WHO\'s closing figures from the declaration of 25 June 2020: 3,317 confirmed and 153 probable cases across 29 health zones in three provinces. CDC\'s history table gives 3,481 and 2,299, which includes four cases confirmed in Uganda in 2019; the two agencies have never reconciled, and the WHO figure is used here because it is the one the outbreak was closed on. Unlike the 2026 epidemic no per-province breakdown was published, so this stays one point — the three-province span is real aggregation, not precision.'],
  ['gn-2021','N\'Zérékoré Prefecture','Guinea',7.76,-8.82,'Ebola virus (Zaire)',23,12,'2021-02','2021-06',
   'Genomes showed the virus had persisted in a survivor from the 2013-16 epidemic for five years before re-emerging — the longest documented latency for Ebola.'],
  ['cd-2021a','Biena, North Kivu','Dem. Rep. Congo',0.56,29.47,'Ebola virus (Zaire)',12,6,'2021-02','2021-05',null],
  ['cd-2021b','Beni, North Kivu','Dem. Rep. Congo',0.49,29.47,'Ebola virus (Zaire)',11,9,'2021-10','2021-12',null],
  ['cd-2020','Mbandaka, Équateur','Dem. Rep. Congo',0.05,18.26,'Ebola virus (Zaire)',130,55,'2020-06','2020-11',null],
  ['cd-2022a','Mbandaka, Équateur','Dem. Rep. Congo',0.05,18.26,'Ebola virus (Zaire)',5,5,'2022-04','2022-07',null],
  ['cd-2022b','Beni, North Kivu','Dem. Rep. Congo',0.49,29.47,'Ebola virus (Zaire)',1,1,'2022-08','2022-09',null],
  ['ug-2022','Mubende District','Uganda',0.56,31.39,'Sudan virus',164,55,'2022-09','2023-01',
   'No licensed vaccine exists for Sudan virus. Candidate vaccines were shipped within weeks but the outbreak ended before efficacy could be assessed.'],
  ['ug-2025','Kampala','Uganda',0.31,32.58,'Sudan virus',14,4,'2025-01','2025-04',
   '12 confirmed and 2 probable cases; the index case was a nurse in Kampala.'],
  ['cd-2025','Bulape, Kasai Province','Dem. Rep. Congo',-4.60,21.80,'Ebola virus (Zaire)',64,45,'2025-08','2025-12',
   "DRC's 16th Ebola outbreak."]
].forEach(function(r){
  ev({id:'ebo-'+r[0], g:'ebo', p:r[5], place:r[1], country:r[2], lat:r[3], lon:r[4],
      cases:r[6], deaths:r[7], start:r[8], end:r[9], type:'human',
      route:'Bushmeat / wildlife contact, then person-to-person',
      host:'Suspected fruit bats and free-tailed bats; great apes as amplifiers',
      note:r[10], src:(r[0]==='cd-2018b' ? 'WHO DON284, 25 June 2020 (CDC history differs; see note)' : EB)});
});

/* Only Guinea had the spillover in the 2013-16 epidemic; every other country in it was onward
 * human spread. The table above gives every Ebola row the generic bushmeat route, which read as
 * five independent spillovers into five countries. Correct them here. */
[['ebo-ug-2000','Unknown index exposure, then sustained person-to-person'],
 ['ebo-lr-2014','Spread across the border from Guinea, then sustained person-to-person'],
 ['ebo-sl-2014','Spread across the border from Guinea, then sustained person-to-person'],
 ['ebo-ng-2014','Imported by air traveller, then local transmission'],
 ['ebo-ml-2014','Imported by road from Guinea, then local transmission'],
/* Routes the generic table got wrong. CDC's own outbreak history documents hunting or
 * butchering for only a handful of African filovirus outbreaks; for most of them the index
 * exposure was never established, and three of the 2021 outbreaks were not spillovers at all
 * but resurgences from the persistent infection of a survivor. Saying "bushmeat" for all of
 * them made the busiest category on the route filter an assumption. */
 ['ebo-sn-2014','Imported by road from Guinea; no onward transmission'],
 ['ebo-za-1996','Single imported case, then hospital transmission'],
 ['ebo-ga-1994','Mining'],
 ['ebo-gn-2013','Probable bat contact at a hollow tree, then person-to-person'],
 ['ebo-sd-1976','Unknown; the first cases worked in a cotton factory'],
 ['ebo-sd-1979','Unknown; the first cases worked in a cotton factory'],
 ['ebo-cd-1976','Unknown index exposure; amplified by contaminated needles in a mission hospital'],
 ['ebo-cd-2020','Confirmed animal spillover; the specific exposure was never established'],
 ['ebo-cd-2022a','Confirmed animal spillover; the specific exposure was never established'],
 ['ebo-gn-2021',"Resurgence from a survivor's persistent infection"],
 ['ebo-cd-2021a',"Resurgence from a survivor's persistent infection"],
 ['ebo-cd-2021b',"Resurgence from a survivor's persistent infection"],
 ['ebo-cd-1977','Presumed animal spillover; index exposure never established'],
 ['ebo-cg-2003b','Presumed animal spillover; index exposure never established'],
 ['ebo-sd-2004','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2007','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2007','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2008','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2011','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2012a','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2012','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2012b','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2014','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2017','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2018a','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2018b','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2022b','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2022','Presumed animal spillover; index exposure never established'],
 ['ebo-ug-2025','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-2025','Presumed animal spillover; index exposure never established'],
 ['ebo-cd-1995','Presumed animal spillover; index exposure never established']
].forEach(function(o){
  var e = E.filter(function(x){ return x.id === o[0]; })[0];
  if(!e) throw new Error('route override targets a missing event: ' + o[0]);
  e.route = o[1];
});

/* the ongoing epidemic */
/* The DRC epidemic is split by province. It was a single point at 1.56,29.70 carrying all
 * 12,956 cases — about a fifth of every case on this map collapsed into one dot spanning
 * eight provinces. ECDC's 10 Dec update gives per-province figures whose case and death
 * columns both sum exactly to the national totals, so the split adds detail without
 * inventing anything. Do not re-merge these into one event. */
ev({id:'ebo-cd-2026-ituri', label:'Ituri', g:'ebo', p:'Bundibugyo virus', place:'Ituri province', country:'Dem. Rep. Congo',
    lat:1.5581, lon:30.2458, cases:8932, deaths:4292,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'The origin and by far the worst-hit province. Thought to have begun in Mongbwalu. Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Bunia); 28 of 36 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-nkivu', label:'Nord-Kivu', g:'ebo', p:'Bundibugyo virus', place:'Nord-Kivu province', country:'Dem. Rep. Congo',
    lat:-1.6794, lon:29.2228, cases:4687, deaths:2683,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Beni, in the north of the province near the Ituri border, is one of the two health zones driving recent transmission. Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Goma); 18 of 34 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-hauele', label:'Haut-Uélé', g:'ebo', p:'Bundibugyo virus', place:'Haut-Uélé province', country:'Dem. Rep. Congo',
    lat:2.7739, lon:27.616, cases:621, deaths:260,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Isiro); 8 of 13 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-tshopo', label:'Tshopo', g:'ebo', p:'Bundibugyo virus', place:'Tshopo province', country:'Dem. Rep. Congo',
    lat:0.5153, lon:25.1911, cases:128, deaths:62,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Kisangani); 7 of 23 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-basuele', label:'Bas-Uélé', g:'ebo', p:'Bundibugyo virus', place:'Bas-Uélé province', country:'Dem. Rep. Congo',
    lat:2.7889, lon:24.7374, cases:13, deaths:4,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Buta); 4 of 11 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-nubangi', label:'Nord-Ubangi', g:'ebo', p:'Bundibugyo virus', place:'Nord-Ubangi province', country:'Dem. Rep. Congo',
    lat:4.2833, lon:21.0167, cases:11, deaths:2,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Gbadolite); 2 of 11 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-skivu', label:'Sud-Kivu', g:'ebo', p:'Bundibugyo virus', place:'Sud-Kivu province', country:'Dem. Rep. Congo',
    lat:-2.5083, lon:28.8475, cases:3, deaths:1,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Bukavu); 1 of 34 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-cd-2026-subangi', label:'Sud-Ubangi', g:'ebo', p:'Bundibugyo virus', place:'Sud-Ubangi province', country:'Dem. Rep. Congo',
    lat:3.2534, lon:19.772, cases:2, deaths:1,
    start:'2026-05', end:null, type:'human', active:true,
    route:'Unknown index exposure, then sustained person-to-person',
    host:'Suspected bat reservoir, not confirmed',
    note:'Part of the Bundibugyo virus epidemic declared on 15 May 2026 and made a public health emergency of international concern by WHO on 17 May 2026 — already the largest Bundibugyo outbreak ever recorded, by two orders of magnitude. This is the province-wide total as of 31 December 2026, plotted at the provincial capital (Gemena); 1 of 16 health zones had reported cases as of ECDC’s 17 December update. ECDC notes DRC\'s figures are under continuous review and that true numbers are likely higher given gaps in surveillance and contact tracing.',
    src:'Institut National de Sant\u00e9 Publique de la RDC, SitRep N\u00b0231/MVE-BDBV, data to 31 Dec 2026, published 2 Jan 2027 (insp.cd). Its Tableau 1 gives the eight provinces, and both columns sum exactly to the table\u2019s own national totals, 14,397 confirmed cases and 7,305 confirmed deaths, which is the check this split depends on; the report puts the case fatality rate at 50.7%, records 73 new confirmed cases in the 24 hours to 31 Dec (Nord-Kivu 53, Ituri 20), 4,029 cumulative recoveries and 71 of 178 health zones affected, up one. This report is internally consistent in a way its predecessors were not: its summary prose and its table give the same totals, and the 73 new cases it reports in 24 hours are exactly the rise in its own cumulative figures, province by province. Two provinces moved and six did not. Three are past 42 days since their last confirmed case \u2014 Sud-Ubangi 100 days (last case 22 Sep), Bas-U\u00e9l\u00e9 83 days (9 Oct) and Nord-Ubangi on its 50th day since its last case cleared \u2014 and NONE is declared over, so all eight stay active. Tshopo stands at 128 cases and 62 deaths: those deaths jumped from 41 between the reports for 28 and 29 December on three more cases and no new case reported there, which no report explains, and the only statement bearing on it is N\u00b0229\u2019s \u201cL\u2019harmonisation des donn\u00e9es des zones de sant\u00e9 est en cours (Tshopo)\u201d. That points to a reconciliation of records already held rather than to new deaths, but the report does not say so in those words and this map does not assert it. Figures from the Congolese health ministry quoted in the press on 26 Dec are LOWER at the earlier date, 13,946 cases and 7,021 deaths, and neither source explains the difference. ECDC, whose 23 Dec update was the source before the SitReps were found, says DRC\u2019s data are under continuous review and harmonisation and that the true numbers are likely higher given gaps in surveillance and contact tracing. Previous figures were 14,324 cases and 7,270 deaths to 30 Dec (SitRep N\u00b0230), 14,259 and 7,239 to 29 Dec (N\u00b0229), 14,195 and 7,184 to 28 Dec (N\u00b0228), 14,141 and 7,139 to 27 Dec (N\u00b0227), 14,001 and 7,066 to 25 Dec (N\u00b0225), 13,759 and 6,917 to 21 Dec (ECDC 23 Dec) and 13,392 to 15 Dec (ECDC 17 Dec, WHO DON636)'});
ev({id:'ebo-ug-2026', g:'ebo', p:'Bundibugyo virus', place:'Kampala and Ntoroko District', country:'Uganda',
    lat:0.31, lon:32.58, cases:20, deaths:2, start:'2026-05', end:'2026-08', type:'human', active:false,
    route:'Imported from DRC, then local transmission', host:'Suspected bat reservoir',
    note:'Declared on 15 May 2026 and declared over on 27 August, after 42 days with no new case. Twenty confirmed cases: eighteen people recovered and two died. The cases followed importations from the DRC epidemic rather than a separate spillover, and four cross-border exposure clusters were investigated in Ntoroko District.',
    src:'WHO AFRO, 27 Aug 2026 (end of outbreak, case and death counts); ECDC, 10 Dec 2026'});
ev({id:'ebo-ke-2026', g:'ebo', p:'Bundibugyo virus', place:'Nairobi cluster (imported via Uganda)', country:'Kenya',
    lat:-1.29, lon:36.82, cases:9, deaths:2, start:'2026-11', end:'2026-12', type:'human', active:false,
    route:'Imported case from DRC via Uganda, then local transmission', host:'Suspected bat reservoir',
    note:'An imported cluster traced to the DRC epidemic through Uganda, with onward transmission in Nairobi: nine cases and two deaths. The remaining seven cases recovered and were discharged between 3 and 11 November, and every identified contact had completed 21-day quarantine by 11 November, so no transmission has been recorded since. Declared over on 23 December 2026, after 42 days with no new infection, which is the interval WHO’s guidelines set — confirmed by ECDC, whose 23 December update states that Kenya was declared Ebola-free that day. Health Cabinet Secretary Aden Duale made the announcement. The countdown ran from the discharge of the last patient on 11 November; WHO’s 18 December Disease Outbreak News dates it from 12 November and had already named 23 December as the expected date, and ECDC dates the last detected case to 19 October. 135 contacts were traced and no case was found outside the Nairobi cluster.',
    src:'ECDC public health event updates, 10, 17 and 23 Dec 2026 (cases, deaths, discharges, and the 23 Dec declaration); WHO Disease Outbreak News 2026-DON636, 18 Dec 2026 (countdown, expected end date); Kenya Ministry of Health announcement of 23 Dec 2026 as reported by Anadolu Agency and Daily Monitor (the declaring official, 135 contacts)'});
/* Start month corrected 17 Dec 2026: this said 2026-11, but ECDC's 27 October update reports the
 * case confirmed on 20 October, nine days after the patient first sought care in Abuja. The 10 Dec
 * page, which was this record's only source, carries the end of the outbreak and not its beginning. */
ev({id:'ebo-ng-2026', g:'ebo', p:'Bundibugyo virus', place:'Single imported case, medevacked', country:'Nigeria',
    lat:9.06, lon:7.49, cases:1, deaths:0, start:'2026-10', end:'2026-12', type:'human',
    route:'Imported', host:'Suspected bat reservoir',
    note:'One case, confirmed in Abuja on 20 October 2026, nine days after the patient first sought care there, and medically evacuated to Switzerland on 26 October for treatment in Geneva. The patient had flown from Uganda to Nigeria, transiting Addis Ababa according to media reports ECDC cites. ECDC records that investigations to establish the likely source of exposure were still ongoing, so where the infection happened is not established. Nigeria was declared Ebola-free again on 7 December 2026, after 42 consecutive days with no further case.',
    src:'ECDC, 27 Oct 2026 (confirmation and travel history); ECDC, 10 Dec 2026 (end of outbreak)'});

/* ebolaviruses found in animals */
ev({id:'ebo-sl-res', g:'ebo', p:'Bombali virus (in bats)', place:'Bombali District', country:'Sierra Leone',
    lat:9.13, lon:-12.19, cases:null, deaths:null, start:'2016-01', end:'2018-01', type:'reservoir',
    route:null, host:'Mops condylurus, Chaerephon pumilus',
    note:'Discovery of Bombali virus, the sixth ebolavirus species and the first identified from bats before any human case. The bats were roosting inside people\'s houses. Its glycoprotein can enter human cells, so the spillover potential is real, but no human infection has been documented.',
    src:'Goldstein 2018, Nat Microbiol (project file)'});
ev({id:'ebo-ke-res', g:'ebo', p:'Bombali virus (in bats)', place:'Taita-Taveta County', country:'Kenya',
    lat:-3.40, lon:38.35, cases:null, deaths:null, start:'2018-01', end:'2019-12', type:'reservoir',
    route:null, host:'Mops condylurus',
    note:'Bombali virus found in free-tailed bats in Kenya, several thousand kilometres from Sierra Leone, and the first sign that this was not a West African virus. Four more countries have followed. A return visit a year later found it still present at the same site.',
    src:'Forbes et al. 2019, Emerg Infect Dis'});
/* Bombali has been found in five countries, not two. The map carried Sierra Leone and Kenya only
 * until 16 Dec 2026; Guinea (2019), Mozambique (2022) and Tanzania (2024) were each published and
 * each missed. Every detection is Mops condylurus, every positive bat anywhere has been caught in
 * May, and no human infection has ever been documented. */
ev({id:'ebo-gn-res', g:'ebo', p:'Bombali virus (in bats)', place:'N\u2019Z\u00e9r\u00e9kor\u00e9 Prefecture', country:'Guinea',
    lat:7.76, lon:-8.82, cases:null, deaths:null, start:'2018-05', end:'2019-03', type:'reservoir',
    route:null, host:'Mops condylurus',
    note:'Three of 109 Angolan free-tailed bats carried Bombali virus: two trapped at Yalenzou village in May 2018, one in a school in N\u2019Z\u00e9r\u00e9kor\u00e9 city in March 2019, with very high viral loads in the internal organs. The sequence is 99.3% identical to the Sierra Leone virus and 98.3% to the Kenyan one. Note where this is: N\u2019Z\u00e9r\u00e9kor\u00e9 Prefecture is the Gu\u00e9n\u00e9e foresti\u00e8re, the same forest region as Meliandou, where the 2013\u201316 West Africa epidemic began, and the same prefecture as the 2021 resurgence. Bombali itself has never been found in a human.',
    src:'Karan et al. 2019, Emerg Infect Dis 25(9):1774\u20135 (PMID 31310231)'});
ev({id:'ebo-mz-res', g:'ebo', p:'Bombali virus (in bats)', place:'Inhassoro District', country:'Mozambique',
    lat:-21.52, lon:35.21, cases:null, deaths:null, start:'2015-05', end:'2015-05', type:'reservoir',
    route:null, host:'Mops condylurus',
    note:'Three of 54 Angolan free-tailed bats roosting in buildings carried Bombali virus, all of them female. This is the southernmost detection, and the earliest: the bats were sampled in May 2015, a year before Bombali virus was described at all, and the positives were only found when the stored samples were screened retrospectively. The sequence is 98% identical to the viruses from Sierra Leone, Kenya and Guinea.',
    src:'Lebarbenchon et al. 2022, Emerg Infect Dis 28(12):2583\u20135 (PMID 36418002)'});
ev({id:'ebo-tz-res', g:'ebo', p:'Bombali virus (in bats)', place:'Kyela District', country:'Tanzania',
    lat:-9.58, lon:33.85, cases:null, deaths:null, start:'2017-05', end:'2017-05', type:'reservoir',
    route:null, host:'Mops condylurus',
    note:'The first ebolavirus of any kind reported in Tanzania, found when a collection of 349 free-tailed bats from Tanzania and C\u00f4te d\u2019Ivoire was screened retrospectively: one positive out of 70 Angolan free-tailed bats, 850\u202fkm southwest of the Kenyan site and 1,260\u202fkm north of the Mozambican one, and it groups with the Kenyan strains. The bat came from a palm tree holding several hundred of its own species, next to a neighbourhood where people collect the guano from under it as fertiliser. None of the 228 bats tested for antibodies had any.',
    src:'D\u00fcx et al. 2024, Viruses 16(8):1227 (PMID 39205201)'});
/* MADAGASCAR, added 2026-12-29. The island's only filovirus record, and it is antibody, not virus.
 * It goes in `ebo` rather than `oth` because the antigen is Zaire ebolavirus glycoprotein, named,
 * and because the watchlist can now hold it safely: as of this change an `(antibodies only)` record
 * is excluded from the watchlist and cannot mark a surveillance cell `detected`, so the group no
 * longer decides whether a serological record is read as a detection. Two of the three bats that got
 * range layers yesterday are the hosts. */
ev({id:'ebo-mg-res', g:'ebo', p:'Ebola-related filoviruses (antibodies only)',
    place:'Moramanga District, one of four study sites', country:'Madagascar',
    lat:-18.95, lon:48.23, cases:null, deaths:null, start:'2013-11', end:'2016-01', type:'reservoir',
    route:null, host:'Pteropus rufus and Rousettus madagascariensis; Eidolon dupreanum seronegative',
    note:'The first serological evidence of filovirus exposure in any Malagasy wildlife, and it is exposure: no filovirus has ever been found in a Malagasy bat, by sequence or by isolate. 740 fruit bats were caught at four sites in 18 sampling events from November 2013 to January 2016 and screened on a Luminex assay against Ebola and Marburg glycoproteins alongside Hendra, Nipah and Cedar antigens. Antibody binding Zaire ebolavirus glycoprotein came up in 21 of 201 Madagascan flying foxes (10.4%) and 19 of 225 Madagascan rousettes (8.4%) at the mean cut-off, 26 and 27 at the lenient one and 9 and 15 at the strict one; all three thresholds are published and the map quotes the middle. Nothing reacted to Marburg, in any species. The authors themselves flag the weaker half: the Ebola assay for the flying fox met only one of their three criteria for analysis, on specificity and validation, so they reported those model fits in the supplement rather than the main text. The rousette’s titres were the high ones. And the detail that undercuts the risk maps: all 314 Madagascan fruit bats, the species whose distribution put Madagascar inside the published “zoonotic niche” of both Ebola and Marburg in the first place, were seronegative to both. Its African sister species carries a receptor substitution that makes it refractory to Ebola. The dot sits at the one site the paper names; the other three are only in the earlier field papers, so this is not the whole study area.',
    src:'Brook et al. 2019, J Anim Ecol 88(7):1001-1016 (PMID 30908623, doi 10.1111/1365-2656.12985), read in full at PMC7122791; seroprevalences are Table 1, 2013-2016 field data only. The paper disagrees with itself by two-tenths of a point on one of them: its discussion gives the flying fox\u2019s anti-EBOV-Gp seroprevalence as 10.2% where Table 1 gives 10.4% (21 of 201). This map follows the table. Its 2022 corrigendum (J Anim Ecol 91(10):2149, PMID 36104944, doi 10.1111/1365-2656.13805) was read first and changes nothing here: a delta-AIC axis in Figure 4 and three supplementary figures was mis-scaled by a typo in the plotting code, the underlying data and the Table S7 values are unchanged. Madagascar’s place in the filovirus niche maps: Pigott et al. 2014 and 2015, cited by this paper'});
/* Reston used to be ONE event spanning 1989-2009 with 6 cases, which conflated two separate
 * episodes twenty years apart and in different animals, and undercounted both: CDC records 3
 * seroconversions at the monkey facilities in 1989 and 6 among pig workers in 2008. */
ev({id:'ebo-ph-1989', g:'ebo', p:'Reston virus', place:'Monkey export facilities, Luzon', country:'Philippines',
    lat:14.60, lon:121.00, cases:3, deaths:0, start:'1989-01', end:'1990-02', type:'human',
    route:'Infected macaques and, later, pigs', host:'Reservoir unestablished: antibodies in Rousettus amplexicaudatus, RNA in Miniopterus schreibersii',
    note:'The only ebolavirus found in Asia, and the discovery that gave it its name — it was identified in crab-eating macaques shipped from these facilities to Reston, Virginia. Three animal handlers here seroconverted; four more did in the United States. None became ill, and Reston virus has never caused disease in a human.',
    src:'CDC Ebola outbreak history'});
ev({id:'ebo-ph-2008', g:'ebo', p:'Reston virus', place:'Pig farms, Bulacan and Pangasinan', country:'Philippines',
    lat:14.79, lon:120.88, cases:6, deaths:0, start:'2008-07', end:'2009-12', type:'human',
    route:'Infected macaques and, later, pigs', host:'Reservoir unestablished: antibodies in Rousettus amplexicaudatus, RNA in Miniopterus schreibersii',
    note:'Reston virus turning up in domestic pigs, not monkeys — the first filovirus found in livestock, and a far shorter path to people than a monkey export facility. Six farm and abattoir workers seroconverted without becoming ill. This is why the Philippines matters to filovirus surveillance despite never having had a case of Ebola disease.',
    src:'CDC; Barrette et al. 2009, Science'});

/* The only Ebola event on this map outside Africa, so far. CDC's Ebola outbreak history holds
 * ten more non-African rows (United States 1989 and 1996, Italy 1992, Russia 1996 and 2004, and
 * the four 2014 importations into Europe and the United States) — none are here yet: the United
 * States is not in countries.json at all, and CDC and ECDC assign the 2014 European cases to
 * different countries and different years, which has to be reconciled before any of them is
 * plotted. See the README. */
ev({id:'ebo-gb-1976', g:'ebo', p:'Ebola virus (Zaire)', place:'Microbiological Research Establishment, Porton Down',
    country:'United Kingdom', lat:51.13, lon:-1.70, cases:1, deaths:0, start:'1976-11', end:'1976-12',
    type:'human', route:'Laboratory accident', host:null,
    note:'Three months after Ebola was first recognised in Yambuku, an investigator in England inoculated himself through the skin while processing material from the African patients. He developed a Marburg-like illness, excreted virus for some weeks and recovered completely; barrier nursing in a negative-pressure isolator stopped it going further. The virus isolated from his blood looked like Marburg virus but was serologically distinct \u2014 which is part of how the two were told apart at all. It belongs on a map of where this virus has reached people, and it is the clearest case on the map of a filovirus infection with no bat and no forest anywhere near it.',
    src:'Emond et al. 1977, Br Med J 2(6086):541\u20134 (PMID 890413); CDC Ebola outbreak history'});

/* ============================== CORONAVIRUSES ============================== */
/* This event used to carry 8,096 / 774 — the GLOBAL SARS total — while Hong Kong's 1,755 cases
 * sat on their own marker beside it, so 1,755 cases were counted twice. WHO's final country
 * table gives mainland China 5,327 / 349. The Asian countries with meaningful counts are now
 * plotted separately; see the note below for what is left unplotted. */
ev({id:'cov-cn-2002', g:'cov', p:'SARS-CoV', place:'Guangdong and nationwide', country:'China',
    lat:23.02, lon:113.12, cases:5327, deaths:349, start:'2002-11', end:'2003-07', type:'human',
    route:'Bats → masked palm civets in live-animal markets → humans',
    host:'Rhinolophus horseshoe bats',
    note:'Where SARS began, in the live-animal markets of Guangdong. Civets were the proximate source; horseshoe bats the ultimate reservoir. These are mainland China\'s totals; the epidemic reached 29 countries and 8,096 cases worldwide, of which Hong Kong, Taiwan, Singapore and Viet Nam are plotted separately here. The 367 remaining cases were mostly outside this map — Canada alone had 251.',
    src:'WHO SARS summary'});
ev({id:'cov-tw-2003', g:'cov', p:'SARS-CoV', place:'Taipei', country:'Taiwan',
    lat:25.03, lon:121.57, cases:346, deaths:37, start:'2003-03', end:'2003-07', type:'human',
    route:'Single imported case, then hospital transmission', host:'Rhinolophus horseshoe bats',
    note:'The third-largest SARS outbreak. Most transmission happened inside hospitals; the closure and quarantine of Taipei Municipal Hoping Hospital in April 2003 was the turning point of the response.',
    src:'WHO SARS summary'});
ev({id:'cov-sg-2003', g:'cov', p:'SARS-CoV', place:'Singapore', country:'Singapore',
    lat:1.35, lon:103.82, cases:238, deaths:33, start:'2003-03', end:'2003-05', type:'human',
    route:'Single imported case, then hospital transmission', host:'Rhinolophus horseshoe bats',
    note:'Seeded by three women who had stayed at the Metropole Hotel in Hong Kong. Transmission was concentrated in Tan Tock Seng Hospital, which was turned over entirely to SARS patients.',
    src:'WHO SARS summary'});
ev({id:'cov-vn-2003', g:'cov', p:'SARS-CoV', place:'Hanoi', country:'Vietnam',
    lat:21.03, lon:105.85, cases:63, deaths:5, start:'2003-02', end:'2003-04', type:'human',
    route:'Single imported case, then hospital transmission', host:'Rhinolophus horseshoe bats',
    note:'Also traced to the Metropole. Carlo Urbani, the WHO officer who examined the index patient at the Hanoi French Hospital, recognised SARS as a new disease and raised the alarm that began the global response. He died of it in March 2003.',
    src:'WHO SARS summary'});
ev({id:'cov-hk-2003', g:'cov', p:'SARS-CoV', place:'Metropole Hotel, Kowloon', country:'Hong Kong',
    lat:22.30, lon:114.17, cases:1755, deaths:299, start:'2003-02', end:'2003-06', type:'human',
    route:'Single superspreading event', host:'Rhinolophus horseshoe bats',
    note:'One infected doctor staying on the ninth floor of the Metropole seeded chains that reached Vietnam, Singapore, Canada and Taiwan within days. The clearest demonstration of how a bat-origin virus becomes a global event through a single hub.',
    src:'WHO SARS summary'});
ev({id:'cov-cn-2019', g:'cov', p:'SARS-CoV-2', place:'Wuhan, Hubei', country:'China',
    lat:30.59, lon:114.31, cases:null, deaths:null, start:'2019-12', end:null, type:'human',
    route:'Disputed; bat sarbecovirus ancestry with possible intermediate host',
    host:'Rhinolophus horseshoe bats (ancestral reservoir)',
    note:'The COVID-19 pandemic. The closest known relatives are bat sarbecoviruses — RaTG13 from Yunnan at 96.2% genome identity, and the BANAL viruses from Laos, which are closer still in the receptor-binding domain and bind human ACE2 directly. Case and death counts are left blank here because the pandemic totals are of a different order from every other event on this map and would flatten the scale.',
    src:'Zhou 2020, Nature (project file)'});
ev({id:'cov-sa-2012', g:'cov', p:'MERS-CoV', place:'Jeddah and Riyadh', country:'Saudi Arabia',
    lat:21.49, lon:39.19, cases:2204, deaths:860, start:'2012-04', end:null, type:'human',
    route:'Dromedary camels; bat ancestry',
    host:'Camels as the direct source; Vespertilionid bats carry the ancestral lineage',
    note:'MERS has an ultimate bat origin — its closest relatives are bat coronaviruses HKU4 and HKU5 — but humans get it from dromedary camels, not bats. These are Saudi Arabia\'s own totals, which are about 84% of the global count of 2,613 cases and 941 deaths across 27 countries since 2012; the South Korean outbreak is plotted separately. This event previously carried the global total, which double-counted it. Sporadic cases continue in the Arabian Peninsula.',
    src:'WHO MERS situation updates'});
ev({id:'cov-kr-2015', g:'cov', p:'MERS-CoV', place:'Seoul and Pyeongtaek', country:'South Korea',
    lat:37.57, lon:126.98, cases:186, deaths:38, start:'2015-05', end:'2015-12', type:'human',
    route:'Single imported case, then hospital transmission',
    host:'Camels (ancestral bat origin)',
    note:'One traveller returning from the Middle East seeded the largest MERS outbreak outside Arabia, almost entirely inside hospitals and emergency departments.',
    src:'WHO MERS'});
/* Added 25 Dec 2026 from WHO DON638. Urumqi is inside the map's bbox (lon < 148, lat < 54). */
ev({id:'cov-cn-2026', g:'cov', p:'MERS-CoV', place:'Urumqi, Xinjiang', country:'China',
    lat:43.83, lon:87.62, cases:3, deaths:1, start:'2026-11', end:null, type:'human', active:true,
    route:'Unconfirmed',
    host:'Camels (ancestral bat origin); no camel contact reported for these cases',
    note:'Three laboratory-confirmed MERS cases and one death in Urumqi, notified to WHO by China on 18 December 2026. All three, aged from their fifties to over 80, had chronic conditions and were admitted to hospital between 17 and 21 November; two were in the same hospital on different floors. One case was confirmed by antibody testing and two by RT-qPCR; the woman in her seventies died on 2 December. None had travelled outside Urumqi in the 14 days before onset or reported contact with camels, camel products or a known MERS case, and no link between the three has been found, so how they were infected is not established. One virus sequence is 99.87% similar to camel-derived sequences from Kazakhstan, which WHO says does not establish the source. China\'s only earlier MERS case was imported in 2015 from the South Korean outbreak. Of 367 contacts, 331 had completed observation by 22 December with no secondary case. WHO\u2019s 31 December update adds one finding that does not change the count: a serum sample from an adult relative living with the first case tested positive for MERS-CoV neutralising antibodies, with no symptoms, no animal exposure and no travel outside the area. A second sample at least 14 days after the first is needed to say what that means, so WHO does not count this person as a case and neither does this map. Camel screening and testing are still in progress, and WHO says additional cases or undetected transmission cannot be excluded.',
    src:'WHO Disease Outbreak News 2026-DON639, 31 Dec 2026 (exposure and travel information to 23 Dec, contact follow-up to 22 Dec, the antibody-positive household contact), updating 2026-DON638, 20 Dec 2026 (the three cases, their confirmation dates and the sequence comparison)'});
ev({id:'cov-cn-2016', g:'cov', p:'SADS-CoV', place:'Qingyuan, Guangdong', country:'China',
    lat:23.68, lon:113.05, cases:null, deaths:null, start:'2016-10', end:'2017-05', type:'context',
    route:null, host:'Rhinolophus bats',
    note:'Swine acute diarrhoea syndrome killed 24,693 piglets on four farms within 150 km of the SARS origin. Caused by an HKU2-related alphacoronavirus from horseshoe bats. No human cases, but a clean demonstration of bat-to-livestock spillover happening again in the same region, in the same way, fifteen years later.',
    src:'Zhou 2018, Nature (project file)'});
ev({id:'cov-cn-shitou', g:'cov', p:'SARS-related coronaviruses', place:'Shitou Cave, Xiyang, Jinning District, Yunnan',
    country:'China', lat:24.65, lon:102.60, cases:null, deaths:null, start:'2011-01', end:'2015-10',
    type:'reservoir', route:null, host:'Rhinolophus sinicus and others',
    note:'Five years of sampling one cave colony recovered all the genetic building blocks of epidemic SARS-CoV, with frequent recombination between co-circulating strains. The finding that a single cave can hold the entire gene pool reframed how spillover risk is assessed.',
    src:'Hu 2017, PLoS Pathogens (project file)'});
ev({id:'cov-cn-mojiang', g:'cov', p:'RaTG13', place:'Tongguan mineshaft, Mojiang, Yunnan', country:'China',
    lat:23.43, lon:101.69, cases:null, deaths:null, start:'2013-07', end:'2013-07', type:'reservoir',
    route:null, host:'Rhinolophus affinis',
    note:'Source of RaTG13, which was the closest full-genome relative of SARS-CoV-2 known when the pandemic began.',
    src:'Zhou 2020, Nature (project file)'});
ev({id:'cov-la-2020', g:'cov', p:'BANAL-52 and BANAL-236', place:'Limestone karst caves, Feuang District, Vientiane Province',
    country:'Laos', lat:18.65, lon:102.20, cases:null, deaths:null, start:'2020-07', end:'2021-01',
    type:'reservoir', route:null, host:'Rhinolophus malayanus, R. marshalli, R. pusillus',
    note:'Sarbecoviruses whose receptor-binding domains are closer to SARS-CoV-2 than anything else known, and which bind human ACE2 directly without adaptation. The strongest evidence that viruses with pandemic potential are circulating in Southeast Asian karst caves right now.',
    src:'Temmam 2022, Nature (project file)'});
ev({id:'cov-kh-2010', g:'cov', p:'SARS-related coronavirus', place:'Steung Treng Province', country:'Cambodia',
    lat:13.53, lon:106.02, cases:null, deaths:null, start:'2010-12', end:'2010-12', type:'reservoir',
    route:null, host:'Rhinolophus shameli',
    note:'Two near-identical sarbecoviruses sharing 92.6% of the SARS-CoV-2 genome, recovered from bat samples archived in 2010 and only sequenced after the pandemic began. Unlike the Laotian BANAL viruses, their spike is not compatible with human ACE2 entry. Extends the known range of SARS-CoV-2-like viruses well beyond China.',
    src:'Delaune et al. 2021, Nat Commun'});
ev({id:'cov-th-2020', g:'cov', p:'RacCS203 sarbecovirus', place:'Chachoengsao Province', country:'Thailand',
    lat:13.69, lon:101.07, cases:null, deaths:null, start:'2020-06', end:'2020-06', type:'reservoir',
    route:null, host:'Rhinolophus acuminatus',
    note:'A SARS-CoV-2-related virus in a Thai bat colony, with neutralising antibodies also found in other bats of the same colony and in a pangolin at a wildlife checkpoint in southern Thailand, some 600 km away. Its receptor-binding domain does not bind human ACE2. Shows the sarbecovirus belt runs the length of mainland Southeast Asia.',
    src:'Wacharapluesadee et al. 2021, Nat Commun'});
ev({id:'cov-za-neocov', g:'cov', p:'NeoCoV (MERS-related)', place:'Mabibi colony, KwaZulu-Natal', country:'South Africa',
    lat:-27.33, lon:32.73, cases:null, deaths:null, start:'2011-01', end:'2013-12', type:'reservoir',
    route:null, host:'Neoromicia capensis',
    note:'The closest known relative of MERS-CoV, found in South African bats. Places the MERS lineage in Africa as well as Arabia and underlines that the bat coronavirus problem is not confined to Asia.',
    src:'Corman et al. 2014, J Virol'});

/* Three coronavirus detections the map was missing, found in the 16 Dec 2026 reservoir sweep.
 * The first matters most: the map carried MERS human outbreaks and no MERS bat detection at all.
 * The other two put sarbecoviruses outside East and Southeast Asia, which the rhin layer's
 * framing had quietly assumed they were not. */
ev({id:'cov-sa-res', g:'cov', p:'MERS-CoV (in a bat)', place:'Ruins near Bisha, Asir Province',
    country:'Saudi Arabia', lat:19.98, lon:42.60, cases:null, deaths:null,
    start:'2012-10', end:'2013-04', type:'reservoir', route:null, host:'Taphozous perforatus',
    note:'The only time MERS-CoV itself has been found in a bat. One fecal pellet from an Egyptian tomb bat, caught in October 2012 within 12 km of the index patient’s home and a kilometre of his workplace, matched the virus cloned from that patient at 100% across the 190 nucleotides recovered. Read the limits with it: 190 nucleotides of a conserved gene was all they could get, the October samples thawed for 48 hours in customs, and of 1,003 samples from seven species only this one was MERS-positive, against 227 that carried some other coronavirus. The authors say plainly that there are probably other hosts — and almost every human case traces to a camel, not a bat.',
    src:'Memish et al. 2013, Emerg Infect Dis 19(11):1819–23 (PMID 24206838)'});
ev({id:'cov-ke-2006', g:'cov', p:'SARS-related and other bat coronaviruses', place:'Seventeen roosts across southern Kenya',
    country:'Kenya', lat:-1.50, lon:37.50, cases:null, deaths:null,
    start:'2006-07', end:'2006-08', type:'reservoir', route:null,
    host:'Chaerephon spp. (the SARS-related sequences); nine other genera carried other coronaviruses',
    note:'The survey that showed coronavirus diversity in African bats matches or exceeds Asia’s: 41 of 221 bats positive, 42 distinct virus sequences, across ten genera. Two of those sequences, from free-tailed bats at one site, fell in the SARS-related cluster. Note what did not: every horseshoe bat sampled here was negative, so Africa’s SARS-related sequences came from a different family of bats than Asia’s. This is only a 121-nucleotide fragment, so it is weak evidence of a virus and strong evidence of a gap in sampling.',
    src:'Tong et al. 2009, Emerg Infect Dis 15(3):482–5 (PMID 19239771)'});
ev({id:'cov-ru-khosta', g:'cov', p:'Khosta-1 and Khosta-2 sarbecoviruses', place:'Caves near Sochi, Krasnodar Krai',
    country:'Russia', lat:43.52, lon:39.86, cases:null, deaths:null,
    start:'2020-03', end:'2020-10', type:'reservoir', route:null,
    host:'Rhinolophus ferrumequinum (Khosta-1), R. hipposideros (Khosta-2)',
    note:'Sarbecoviruses roughly 7,000 km west of the Yunnan caves, in the Russian Caucasus. Khosta-1 was in 62.5% of greater horseshoe bats in one cave and 14% overall; Khosta-2 in 1.75%. The reason they matter to this map is where their genes come from: Khosta-1 picked up its spike, envelope and membrane genes from a virus related to BtKY72, a Kenyan isolate, and the whole lineage groups with viruses from Bulgaria and Kenya rather than with the Asian ones. The horseshoe-bat shading over Africa is not decoration.',
    src:'Alkhovsky et al. 2022, Viruses 14(1):113 (PMID 35062318)'});

/* =============================== LYSSAVIRUSES =============================== */
ev({id:'lys-ng-1956', g:'lys', p:'Lagos bat virus', place:'Lagos Island', country:'Nigeria',
    lat:6.45, lon:3.40, cases:null, deaths:null, start:'1956-01', end:'1956-12', type:'reservoir',
    route:null, host:'Eidolon helvum',
    note:'The first lyssavirus found in bats, from a straw-coloured fruit bat on Lagos Island — though it took until 1970 for anyone to recognise it as a relative of rabies. No confirmed human case anywhere in seventy years, but it kills experimentally infected animals and standard rabies vaccine gives little protection against this phylogroup. Bat isolates have since come from the Central African Republic, Senegal, South Africa and Kenya, and Ghanaian bats carry antibodies to it — all now on this map. It has also been isolated from two cats and a dog, in South Africa, Zimbabwe and Ethiopia; those are spillovers into terrestrial animals, not reservoir records, so they are not plotted.',
    src:'Boulger & Porterfield 1958, Trans R Soc Trop Med Hyg 52(5):421–4 (PMID 13592882); Markotter et al. 2006, Emerg Infect Dis 12(3):504–6 (PMID 16704795), Table 1'});

/* Lagos bat virus has been isolated from bats in five countries, not one. Until 16 Dec 2026 the
 * map carried the 1956 Nigerian type isolate alone — while that event's own note already said the
 * virus had since turned up in six more countries. The note knew; the layer did not. Three of the
 * records below rest on Table 1 of Markotter et al. 2006, which compiles every isolation to that
 * date. One country in that table is deliberately NOT mapped; the reason is under lys-ke-lbv. */
ev({id:'lys-cf-lbv', g:'lys', p:'Lagos bat virus', place:'Bozo (plotted at a country-level point)',
    country:'Central African Rep.', lat:6.60, lon:20.50, cases:null, deaths:null,
    start:'1974-01', end:'1974-12', type:'reservoir', route:null, host:'Micropteropus pusillus',
    note:'The second Lagos bat virus isolate ever made, eighteen years after the first, and the only one from a dwarf epauletted fruit bat. The published locality is Bozo, which this map cannot georeference, so the dot is a country-level placement rather than a site — read it as “somewhere in the Central African Republic”. The source table spells the host Micropterus pusillus, a fish genus; the bat is Micropteropus pusillus.',
    src:'Markotter et al. 2006, Emerg Infect Dis 12(3):504–6 (PMID 16704795), Table 1'});
ev({id:'lys-sn-lbv', g:'lys', p:'Lagos bat virus', place:'Dakar', country:'Senegal',
    lat:14.72, lon:-17.47, cases:null, deaths:null, start:'1985-01', end:'1985-12',
    type:'reservoir', route:null, host:'Eidolon helvum',
    note:'A straw-coloured fruit bat in Dakar, 1985. This is the isolate the Kenyan one turned out to be identical to twenty-one years later and five thousand kilometres away — see lys-ke-lbv, which is the reason this dot is worth more than its own date. A second 1985 isolate, from a slit-faced bat, is tabulated under Senegal at Kindia, but Kindia is in Guinea; that record is left off the map rather than placed in the wrong country.',
    src:'Markotter et al. 2006, Emerg Infect Dis 12(3):504–6 (PMID 16704795), Table 1; Kuzmin et al. 2008, J Clin Microbiol 46(4):1451–61 (PMID 18305130, the phylogeny)'});
ev({id:'lys-za-lbv', g:'lys', p:'Lagos bat virus', place:'Pinetown and Durban, KwaZulu-Natal',
    country:'South Africa', lat:-29.86, lon:31.02, cases:null, deaths:null,
    start:'1980-01', end:'2005-12', type:'reservoir', route:null, host:'Epomophorus wahlbergi',
    note:'Eight isolates from Wahlberg’s epauletted fruit bats around Durban across twenty-five years: three at Pinetown in 1980, one in Durban in 1990, then nothing for thirteen years until a small passive surveillance scheme — collect bats that look sick, test their brains — produced one a year in 2003, 2004 and 2005. The authors are explicit that the thirteen-year silence was an artefact of nobody looking, not of the virus leaving. Two of the three new cases involved a domestic cat handling the bat, and the 2005 bat was carrying a pup; a caretaker picked both up by hand. No human Lagos bat virus case has ever been recorded anywhere, but rabies vaccine is not expected to cover it.',
    src:'Markotter et al. 2006, Emerg Infect Dis 12(3):504–6 (PMID 16704795)'});
ev({id:'lys-ke-lbv', g:'lys', p:'Lagos bat virus', place:'Twenty-five roosts nationwide',
    country:'Kenya', lat:0.80, lon:37.60, cases:null, deaths:null, start:'2006-01', end:'2007-12',
    type:'reservoir', route:null, host:'Eidolon helvum (isolate); antibodies also in Rousettus aegyptiacus',
    note:'One isolate, from one dead straw-coloured fruit bat, out of 1,221 bats of at least thirty species caught at twenty-five Kenyan locations in 2006–07. Its nucleoprotein gene was 100% identical to the 1985 Dakar isolate — same virus, opposite side of the continent, twenty-one years apart. The authors read that as evidence that East and West African fruit-bat populations mix enough to share pathogens, which is the claim the straw-coloured fruit bat migration layer on this map exists to show. Antibodies were far commoner than virus: 40–67% of straw-coloured fruit bats and 29–46% of Egyptian rousettes by colony. Virus was also in the salivary glands, tongue, an oral swab, the reproductive tract and a vaginal swab. One country is missing from this map’s Lagos layer on purpose: a 1999 isolate is tabulated as Egyptian, but this paper describes the same virus as recovered in France from a bat imported from Togo or Egypt, so its country of origin is not established and a dot would be a guess.',
    src:'Kuzmin et al. 2008, J Clin Microbiol 46(4):1451–61 (PMID 18305130)'});
ev({id:'lys-gh-lbv', g:'lys', p:'Lagos bat virus (antibodies only)',
    place:'Two straw-coloured fruit bat roosts', country:'Ghana', lat:6.70, lon:-1.20,
    cases:null, deaths:null, start:'2012-01', end:'2014-12', type:'reservoir', route:null,
    host:'Eidolon helvum',
    note:'This dot is exposure, not virus. Quarterly sampling at two Ghanaian roosts from 2012 to 2014 found Lagos bat virus antibodies in 44.7% of 304 bats, and all 55 brains from dead or dying bats were negative for antigen and RNA. Earlier work on the same colonies put neutralisation at 56% and followed 98 marked bats for eighteen months: seropositive bats were no likelier to die than seronegative ones, so these are survivors of infection, not cases. Lyssavirus prevalence in bats usually runs under 1% even where 40–70% have been exposed, which is why a layer built only from isolates will always understate where these viruses are.',
    src:'Suu-Ire et al. 2017, Trop Med Infect Dis 2(3):25 (PMID 30270883); Hayman et al. 2012, Epidemiol Infect 140(12):2163–71 (PMID 22370126); Wright et al. 2010, Virology 408(2):183–9 (PMID 20951400)'});
ev({id:'lys-ng-1968', g:'lys', p:'Mokola virus', place:'Ibadan', country:'Nigeria',
    lat:7.38, lon:3.90, cases:1, deaths:0, start:'1968-01', end:'1968-12', type:'human',
    route:'Unknown; cats and shrews implicated', host:'Unknown; bat origin suspected but unproven',
    note:'The virus was first isolated from shrews near Ibadan in 1968, and in the same year from the spinal fluid of a child treated for aseptic meningitis, who recovered. Mokola and Duvenhage are the only phylogroup II lyssaviruses with confirmed human cases, and standard rabies vaccines give little protection against that phylogroup. The reservoir has never been established — despite sitting among the bat lyssaviruses, Mokola has never been isolated from a bat. Plotted at the same point as the 1971 case; use the table view or the timeline to separate them.',
    src:'CDC; Nel & Markotter 2007, Crit Rev Microbiol'});
ev({id:'lys-ng-1971', g:'lys', p:'Mokola virus', place:'Ibadan', country:'Nigeria',
    lat:7.38, lon:3.90, cases:1, deaths:1, start:'1971-01', end:'1971-12', type:'human',
    route:'Unknown; cats and shrews implicated', host:'Unknown; bat origin suspected but unproven',
    note:'The only confirmed fatal Mokola infection, in a Nigerian child three years after the first human case in the same city. Kept as a separate event so the timeline does not credit the death to 1968. The virus was later found in domestic cats and dogs in Zimbabwe, Ethiopia, Cameroon and South Africa, which is how most of what is known about it was collected.',
    src:'Familusi et al. 1972, Am J Trop Med Hyg (PMID 4635777); CDC'});
ev({id:'lys-za-1970', g:'lys', p:'Duvenhage virus', place:'Near Pretoria, former Transvaal', country:'South Africa',
    lat:-25.70, lon:28.20, cases:1, deaths:1, start:'1970-01', end:'1970-12', type:'human',
    route:'Insectivorous bat bite or scratch', host:'Insectivorous bat, species not identified',
    note:'The index case of the virus, and the man it is named after: bitten on the lip by a bat and dead of encephalitis weeks later. Rabies immunoglobulin and vaccine give incomplete protection against phylogroup II lyssaviruses like this one, so a bite from one of these bats is not reliably covered by standard post-exposure prophylaxis.',
    src:'CDC; NICD South Africa'});
ev({id:'lys-za-2006', g:'lys', p:'Duvenhage virus', place:'Northern South Africa', country:'South Africa',
    lat:-25.70, lon:28.20, cases:1, deaths:1, start:'2006-01', end:'2006-12', type:'human',
    route:'Insectivorous bat bite or scratch', host:'Insectivorous bat, species not identified',
    note:'The second South African case, 36 years after the first. Plotted at the same point as the 1970 case because the exact district was not published. Kept as a separate event so the timeline does not credit both deaths to either year.',
    src:'CDC; NICD South Africa'});
ev({id:'lys-ke-2007', g:'lys', p:'Duvenhage virus', place:'Tsavo West National Park', country:'Kenya',
    lat:-2.98, lon:38.17, cases:1, deaths:1, start:'2007-10', end:'2007-12', type:'human',
    route:'Bat struck her face at a campsite', host:'Insectivorous bat, species not identified',
    note:'A 34-year-old Dutch doctor was struck in the face by a bat at a campsite in Tsavo West and left with two small wounds beside her nose. She was told rabies there came only from dogs and cats, so she had no post-exposure prophylaxis. Symptoms began 23 days after the incident and she died 45 days after it, in the Netherlands, in December 2007. Coma induction, ketamine and antivirals all failed. The case that showed bat lyssavirus risk travels home with the traveller.',
    src:'van Thiel et al. 2009, PLoS Negl Trop Dis (PMID 19636367); Euro Surveill 2008;13(2)'});
ev({id:'lys-ke-2009', g:'lys', p:'Shimoni bat virus', place:'Shimoni, coastal Kenya', country:'Kenya',
    lat:-4.65, lon:39.38, cases:null, deaths:null, start:'2009-01', end:'2009-12', type:'reservoir',
    route:null, host:"Hipposideros commersoni (now usually H. vittatus in East Africa)",
    note:'Isolated from the brain of a dead Commerson’s leaf-nosed bat found in a cave on the Kenyan coast, during a survey of 616 bats from 22 species at ten sites. It sits in phylogroup II next to Lagos bat virus, the group standard rabies vaccines do not reliably cover.',
    src:'Kuzmin et al. 2010, Virus Res (PMID 20138934)'});
ev({id:'lys-tz-2009', g:'lys', p:'Ikoma lyssavirus', place:'Serengeti National Park', country:'Tanzania',
    lat:-2.33, lon:34.83, cases:null, deaths:null, start:'2009-01', end:'2009-12', type:'reservoir',
    route:null, host:'Unknown; isolated from an African civet',
    note:'A highly divergent lyssavirus from a rabid civet in the Serengeti. Bats are the presumed reservoir but it has never been isolated from one.',
    src:'Marston et al. 2012, Emerg Infect Dis (PMID 22469151)'});

/* The most divergent lyssavirus known was found once, in a cave in the Russian Caucasus, and the
 * map treated it as a European curiosity. Two African records put that in a different light. */
ev({id:'lys-ke-wcbv', g:'lys', p:'West Caucasian bat virus (antibodies only)',
    place:'Miniopterus colonies at four of five sites', country:'Kenya', lat:-0.20, lon:36.80,
    cases:null, deaths:null, start:'2006-01', end:'2007-12', type:'reservoir', route:null,
    host:'Miniopterus spp.',
    note:'Antibodies to West Caucasian bat virus in long-fingered bats at four of the five Kenyan sites where that genus was caught, 17–26% by roost, in the same 2006–07 survey that produced the Lagos isolate. No virus was isolated and none has been outside Russia. The control that makes it convincing: of 76 WCBV-neutralising sera only one also neutralised anything else. The control that makes it interesting: Egyptian rousettes sharing the same caves neutralised Lagos bat virus and not WCBV, while the long-fingered bats did the reverse — two lyssaviruses in one cave, each staying in its own host. Colonies here run to thousands of bats in caves that residents and tourists walk into, and no rabies vaccine is expected to cover this virus.',
    src:'Kuzmin et al. 2008, Emerg Infect Dis 14(12):1887–9 (PMID 19046512)'});
ev({id:'lys-za-mblv', g:'lys', p:'Matlo and Phala bat lyssaviruses', place:'Limpopo Province',
    country:'South Africa', lat:-23.90, lon:29.47, cases:null, deaths:null,
    start:'2015-01', end:'2021-12', type:'reservoir', route:null,
    host:'Miniopterus natalensis (Matlo, 2015 and 2016); Nycticeinops schlieffeni (Phala, 2021)',
    note:'Two lyssaviruses new to science from one South African province, and both of them point abroad. Matlo bat lyssavirus came from Natal long-fingered bats in 2015 and 2016 and is genetically and antigenically closest to West Caucasian bat virus — the Russian virus, in the same genus of bat, 8,000 km away, with Kenyan antibodies in between (lys-ke-wcbv). Phala bat lyssavirus came from a Schlieffen’s bat in 2021 and is closest to the two Taiwan bat lyssaviruses (lys-tw-2016). Phala is likely a new species; Matlo probably belongs with West Caucasian bat virus in a phylogroup of its own, outside the two that rabies vaccine covers.',
    src:'Viljoen et al. 2023, Viruses 15(10):2047 (PMID 37896824); Grobler et al. 2021, Microbiol Resour Announc 10(20):e00241-21 (PMID 34016675, the Matlo genome)'});
ev({id:'lys-kg-1991', g:'lys', p:'Aravan virus', place:'Osh Province', country:'Kyrgyzstan',
    lat:40.53, lon:72.80, cases:null, deaths:null, start:'1991-01', end:'1991-12', type:'reservoir',
    route:null, host:'Myotis blythi',
    note:'One of the Central Asian lyssaviruses outside the classical rabies serogroup. It sits in phylogroup I with rabies virus, so vaccine protection is expected, but it has never been tested in a human exposure.',
    src:'ICTV'});
ev({id:'lys-tj-2001', g:'lys', p:'Khujand virus', place:'Khujand', country:'Tajikistan',
    lat:40.28, lon:69.62, cases:null, deaths:null, start:'2001-01', end:'2001-12', type:'reservoir',
    route:null, host:'Myotis mystacinus',
    note:'Isolated from a whiskered bat in northern Tajikistan, the sister find to Aravan virus across the border in Kyrgyzstan. The pair are the only lyssaviruses known from Central Asian bats, and both come from single isolates — the region has had almost no bat lyssavirus surveillance since.',
    src:'ICTV'});
ev({id:'lys-ru-2002', g:'lys', p:'West Caucasian bat virus', place:'Krasnodar Krai', country:'Russia',
    lat:44.00, lon:39.50, cases:null, deaths:null, start:'2002-01', end:'2002-12', type:'reservoir',
    route:null, host:'Miniopterus schreibersii',
    note:'One of the two most divergent lyssaviruses known, alongside Ikoma. It falls outside both vaccine-covered phylogroups, and no current rabies vaccine is expected to protect against it.',
    src:'Botvinkin et al. 2003, Emerg Infect Dis (PMID 14720408)'});
ev({id:'lys-ru-2007', g:'lys', p:'Irkut virus', place:'Primorye Territory', country:'Russia',
    lat:43.10, lon:131.90, cases:1, deaths:1, start:'2007-08', end:'2007-09', type:'human',
    route:'Bat bite', host:'Unknown bat species; the Irkut reservoir is Murina leucogaster',
    note:'A girl bitten on the lip by a bat of unknown species on 10 August 2007. Illness began on 10 September and killed her on the eleventh day. The first human death attributed to Irkut virus.',
    src:'Leonova et al. 2009, Rabies Bulletin Europe 33(4):5–7'});
ev({id:'lys-ru-2021', g:'lys', p:'Irkut virus', place:'Sikhote-Alin, Primorsky Krai', country:'Russia',
    lat:44.00, lon:134.00, cases:1, deaths:1, start:'2021-06', end:'2021-06', type:'human',
    route:'Bat bite', host:'Unknown bat species; the Irkut reservoir is Murina leucogaster',
    note:'A second fatal Irkut case, in the Ussuri taiga of the southwestern Sikhote-Alin range, confirmed by whole-genome sequencing of brain tissue. The patient had neither vaccine nor immunoglobulin. The sequence differs from the regionally used rabies vaccine strain at antigenic sites. Both known Irkut deaths fall in the same corner of the Russian Far East, which the authors read as an active natural focus.',
    src:'Klyuchnikova et al. 2025, Viruses (PMID 40573360)'});
ev({id:'lys-cn-2012', g:'lys', p:'Irkut virus', place:'Jilin Province', country:'China',
    lat:43.85, lon:125.32, cases:null, deaths:null, start:'2012-01', end:'2012-12', type:'reservoir',
    route:null, host:'Murina leucogaster',
    note:'The first bat lyssavirus isolated in China, from the brain of a greater tube-nosed bat in Jilin. The survey was prompted by at least two bat-associated human rabies-like deaths in northeast China, but neither was confirmed as Irkut virus, so this map records only the bat isolate. A separate 2018 report found Irkut virus in a Chinese dog that had bitten a person, raising a possible second spillover route; that transmission was never confirmed either.',
    src:'Liu et al. 2013, PLoS Negl Trop Dis (PMID 23505588); Chen et al. 2018, Biomed Environ Sci'});
ev({id:'lys-lk-2015', g:'lys', p:'Gannoruwa bat lyssavirus', place:'Gannoruwa, Kandy District', country:'Sri Lanka',
    lat:7.29, lon:80.60, cases:null, deaths:null, start:'2015-01', end:'2016-12', type:'reservoir',
    route:null, host:'Pteropus medius',
    note:'The first lyssavirus found in an Asian flying fox — the same species that carries Nipah across South Asia.',
    src:'Gunawardena et al. 2016, Emerg Infect Dis (PMID 27434858)'});
ev({id:'lys-tw-2016', g:'lys', p:'Taiwan bat lyssavirus', place:'Taiwan', country:'Taiwan',
    lat:23.70, lon:120.96, cases:null, deaths:null, start:'2016-01', end:'2021-12', type:'reservoir',
    route:null, host:'Pipistrellus abramus, Nyctalus plancyi velutinus',
    note:'Found during enhanced surveillance after rabies re-emerged in Taiwanese ferret-badgers. Two Japanese pipistrelles in 2016–17 carried what is now Taiwan bat lyssavirus 1; continued passive surveillance through 2018–21 found it again and turned up a second species, Taiwan bat lyssavirus 2, in a Chinese noctule.',
    src:'Hu et al. 2018, Emerg Infect Dis (PMID 29553328); Hu et al. 2022, Viruses (PMID 35891542)'});
ev({id:'lys-in-rab', g:'lys', p:'Rabies virus (scale context)', place:'Nationwide', country:'India',
    lat:21.00, lon:78.50, cases:null, deaths:null, start:'2024-01', end:'2024-12', type:'context',
    route:'Overwhelmingly dog bites, not bats', host:'Domestic dogs',
    note:'WHO puts India at 35% of the world’s estimated 59,000 annual rabies deaths, almost all dog-mediated. A 2025 nationwide ICMR survey across 60 districts put India’s own figure far lower, at about 5,726 deaths and 9.1 million animal bites a year, so the true burden is contested by a factor of three or four. Either way the point stands: bat lyssaviruses have killed a handful of people worldwide while dog rabies kills thousands every year — but the bat viruses are the ones standard vaccines may not cover.',
    src:'WHO rabies fact sheet; ICMR-NIE national survey, 2025'});


/* Australian bat lyssavirus: four human cases, every one of them fatal. Unlike Hendra, this one
 * goes straight from a bat to a person, and unlike every other lyssavirus on this map it is in a
 * country with no classical rabies at all. */
ev({id:'lys-au-1996', g:'lys', p:'Australian bat lyssavirus', place:'Rockhampton, Queensland',
    country:'Australia', lat:-23.38, lon:150.51, cases:1, deaths:1, start:'1996-11', end:'1996-11',
    type:'human', route:'Bat scratch', host:'Insectivorous and pteropid bats; two variants',
    note:'The first human case of this virus anywhere. A 39-year-old woman died of encephalitis a few weeks after being scratched while handling bats. The autopsy found neuronal inclusions resembling the Negri bodies of rabies, and the laboratory identified a lyssavirus until then known only from bats. The virus had been described for the first time only months earlier, in a juvenile flying fox with neurological signs.',
    src:'Samaratunga et al. 1998, Neuropathol Appl Neurobiol 24(4):331\u20135 (PMID 9775399)'});
ev({id:'lys-au-1998', g:'lys', p:'Australian bat lyssavirus', place:'Queensland (the source names no town)',
    country:'Australia', lat:-22.50, lon:146.00, cases:1, deaths:1, start:'1998-12', end:'1998-12',
    type:'human', route:'Bat bite', host:'Pteropid variant',
    note:'A 37-year-old Queensland woman died of a rabies-like illness 27 months after being bitten by a flying fox. The incubation period is the thing worth carrying: more than two years between the bite and the illness, which is why a bite that seemed to come to nothing is not evidence that it did. This was the first human case acquired from a flying fox rather than an insectivorous bat. The published report names the state and not the town, so this marker is placed in inland Queensland and should be read as "somewhere in Queensland".',
    src:'Hanna et al. 2000, Med J Aust 172(12):597\u20139 (PMID 10914106)'});
ev({id:'lys-au-2013', g:'lys', p:'Australian bat lyssavirus', place:'Queensland (the source names no town)',
    country:'Australia', lat:-20.00, lon:146.50, cases:1, deaths:1, start:'2013-02', end:'2013-02',
    type:'human', route:'Bat bite', host:'Insectivorous and pteropid bats; two variants',
    note:'The third human case, a child, fifteen years after the second. Three months later the same virus killed two horses in paddocks in south-east Queensland, the first infections confirmed in any domestic animal and the insectivorous-bat strain rather than the flying-fox one. The sources consulted name the state and not the town.',
    src:'Australian CDC, Australian bat lyssavirus; equine cases from Annand & Reid 2014, Aust Vet J 92(9):324\u201332 (PMID 25156050)'});
ev({id:'lys-au-2025', g:'lys', p:'Australian bat lyssavirus', place:'New South Wales (the source names no town)',
    country:'Australia', lat:-31.50, lon:150.00, cases:1, deaths:1, start:'2025-07', end:'2025-07',
    type:'human', route:'Bat bite', host:'Insectivorous and pteropid bats; two variants',
    note:'The fourth human case and the first outside Queensland: a man in his fifties died after being bitten by a bat, twelve years after the third case. Four cases in thirty years is a rare disease by any measure, and four deaths from four cases is the reason it is treated the way it is. The sources consulted name the state and not the town.',
    src:'Australian CDC, Australian bat lyssavirus'});
ev({id:'lys-au-res', g:'lys', p:'Australian bat lyssavirus (in bats)', place:'Eastern and northern Australia',
    country:'Australia', lat:-25.00, lon:148.00, cases:null, deaths:null, start:'1996-01', end:'1999-08',
    type:'reservoir', route:null, host:'Four Pteropus species and the yellow-bellied sheathtail bat, Saccolaimus flaviventris',
    note:'The virus was found in 1996 in a juvenile flying fox with neurological signs, during the fieldwork that was chasing Hendra. Four flying-fox species and one insectivorous species have since tested positive, and the two variants they carry are different enough that a case can usually be traced to one group or the other. Prevalence is estimated at under 1% in healthy bats and higher in bats that are sick, injured or orphaned, which is the opposite of reassuring: the bats a person is most likely to pick up are the ones most likely to be infected. Australian health advice is to treat any bat in the country as potentially infected.',
    src:'Halpin et al. 1999, Vet Microbiol 68(1\u20132):83\u20137 (PMID 10501164); Australian CDC, Australian bat lyssavirus'});

/* =========================== EUROPE'S BAT LYSSAVIRUSES ===========================
 * Europe is the one region on this map where the bats have been watched properly for decades,
 * and it is the strongest case for the map being global at all: more than 1,100 rabid bats found
 * over forty years, and five countries holding over 90% of them. That is not where the virus is.
 * It is where the looking is. The Europe-wide tally is carried by one context record rather than
 * split into fifteen invented country rows, because the bulletin that reports it does not break
 * the figure down and this map does not manufacture detail its sources do not have.
 * The two bat species that carry these viruses -- Eptesicus serotinus and Myotis daubentonii --
 * are deliberately NOT added to the species layer here. Adding their forty-odd range countries
 * without sweeping Europe's lyssavirus surveillance in the same pass would print "no published
 * survey found" across the best-surveyed bat region on earth. Ranges and sweep go together. */
ev({id:'lys-ua-1977', g:'lys', p:'European bat lyssavirus 1', place:'Ukraine (the source names no town)',
    country:'Ukraine', lat:49.00, lon:32.00, cases:1, deaths:1, start:'1977-01', end:'1977-12',
    type:'human', route:'Bat bite', host:'Eptesicus serotinus and other insectivorous bats',
    note:'The first human case of a European bat lyssavirus known anywhere, and for eight years the only one. The reference-laboratory bulletin that records it names the year and the country and nothing else, so this marker is a country-level placement and should be read as "somewhere in Ukraine". A fifth European case, also Ukrainian, has been reported but was never laboratory-confirmed and is not plotted. Four confirmed human cases in fifty years, against more than 1,100 infected bats found in the same period, is the shape of this risk: the virus is widespread in the bats and almost never reaches a person.',
    src:'Friedrich-Loeffler-Institut, Rabies Bulletin Europe, bat rabies in Europe (https://rbe.fli.de/node/82)'});
ev({id:'lys-ru-1985', g:'lys', p:'European bat lyssavirus 1', place:'European Russia (the source names no town)',
    country:'Russia', lat:51.50, lon:39.00, cases:1, deaths:1, start:'1985-01', end:'1985-12',
    type:'human', route:'Bat bite', host:'Eptesicus serotinus and other insectivorous bats',
    note:'The second human case, fatal, in the same year as the Finnish one. The source gives the country and the year only; the dot is placed in European Russia because this is a European bat lyssavirus and the bulletin reporting it covers Europe, and it should be read as a regional placement rather than a site. Russia also holds two unrelated bat lyssaviruses on this map, West Caucasian bat virus and Irkut virus, which are Caucasian and Siberian respectively and are not among the six species circulating in European bats.',
    src:'Friedrich-Loeffler-Institut, Rabies Bulletin Europe, bat rabies in Europe (https://rbe.fli.de/node/82)'});
ev({id:'lys-fi-1985', g:'lys', p:'European bat lyssavirus 2', place:'Finland (the source names no town)',
    country:'Finland', lat:62.00, lon:26.00, cases:1, deaths:1, start:'1985-01', end:'1985-12',
    type:'human', route:'Bat bite', host:'Myotis daubentonii and M. dasycneme',
    note:'A Swiss bat biologist with a history of multiple bat bites died in Finland, and the virus recovered from him was the first isolation of European bat lyssavirus 2 anywhere -- the human case came before the virus was known. The country of exposure is not stated by the source, which lists the case under Finland; a biologist who had been bitten repeatedly could have been infected elsewhere, and this map does not guess which bite it was. Only about twenty bat cases of this virus have ever been found in Europe, against several hundred of European bat lyssavirus 1, and yet it accounts for two of the four human cases.',
    src:'Friedrich-Loeffler-Institut, Rabies Bulletin Europe (https://rbe.fli.de/node/82); case count by virus from Smith et al. 2011, Epidemiol Infect 139(10):1463\u20139 (PMID 21205436)'});
ev({id:'lys-gb-2002', g:'lys', p:'European bat lyssavirus 2', place:'Angus, Scotland; admitted at Ninewells Hospital, Dundee',
    country:'United Kingdom', lat:56.46, lon:-2.97, cases:1, deaths:1, start:'2002-11', end:'2002-11',
    type:'human', route:'Bat bite', host:'Myotis daubentonii',
    note:'A 55-year-old bat conservationist was admitted on 11 November 2002 with five days of pain and pins and needles in his left arm, which became weakness and then an encephalitis with cerebellar signs, and he died. He had never been vaccinated against rabies and had no post-exposure treatment. European bat lyssavirus 2a was found in his saliva while he was alive and confirmed after death in cerebellum, medulla and hippocampus. It was only the second confirmed human infection with this virus anywhere, seventeen years after the Finnish one, and the first indigenous rabies death in the United Kingdom for a century. Britain has never found European bat lyssavirus 1 in its bats at all -- only this one, at about one case a year.',
    src:'Fooks et al. 2003, J Med Virol 71(2):281\u20139 (PMID 12938204); Smith et al. 2011, Epidemiol Infect 139(10):1463\u20139 (PMID 21205436)'});
ev({id:'lys-gb-eblv2', g:'lys', p:'European bat lyssavirus 2 (in bats)',
    place:'Great Britain, through passive surveillance', country:'United Kingdom',
    lat:53.50, lon:-2.20, cases:null, deaths:null, start:'1996-01', end:'2010-12',
    type:'reservoir', route:null, host:'Myotis daubentonii; also M. dasycneme elsewhere in Europe',
    note:'Britain finds about one rabid bat a year, and it is always this virus: Daubenton\u2019s bats carry European bat lyssavirus 2, and no British bat has ever been found with European bat lyssavirus 1, the virus responsible for most of Europe\u2019s cases. The explanation offered for that is genetic. British Daubenton\u2019s bats show little population structure, consistent with regular movement and immigration from the Continent, while British serotine bats -- the hosts of European bat lyssavirus 1 -- are much more structured, as though the Channel were a real barrier for them. These records come from passive surveillance, which means bats that were found dead or behaving oddly and then tested, so the rate reflects both the virus and how many bats get submitted.',
    src:'Smith et al. 2011, Epidemiol Infect 139(10):1463\u20139 (PMID 21205436)'});
ev({id:'lys-eu-bats', g:'lys', p:'European bat lyssaviruses (surveillance context)',
    place:'Europe-wide tally, plotted at the EU reference laboratory on the Isle of Riems',
    country:'Germany', lat:54.18, lon:13.42, cases:null, deaths:null,
    start:'1985-01', end:'2025-12', type:'context', route:null,
    host:'Eptesicus serotinus, Myotis daubentonii, M. dasycneme, M. nattereri, Miniopterus schreibersii',
    note:'More than 1,100 rabid bats have been found in Europe over four decades, and six lyssavirus species circulate in them: European bat lyssavirus 1, which causes most of the cases and lives in serotine bats; European bat lyssavirus 2, in Daubenton\u2019s and pond bats; Bokeloh bat lyssavirus; West Caucasian bat virus; Lleida bat lyssavirus; and the tentative Kotalahti bat lyssavirus. Cases are recorded in fifteen countries, but five of them -- Denmark, the Netherlands, Germany, France and Poland -- account for over 90%, with sporadic cases in Spain, Switzerland, Great Britain, Czechia, Slovakia, Hungary, Ukraine, Russia, Norway and Finland. That concentration is the thing to read carefully, and the reference laboratory says so itself: surveillance across Europe is uneven, so bat rabies probably occurs right across the continent and the five countries at the top of the table are the five that look hardest. This map carries the figure as one record because the bulletin reports it as one figure and does not break the 1,100 down by country; inventing that breakdown would be inventing data.',
    src:'Friedrich-Loeffler-Institut, Rabies Bulletin Europe, bat rabies in Europe (https://rbe.fli.de/node/82); host species and the EBLV-1/EBLV-2 split from Smith et al. 2011, Epidemiol Infect 139(10):1463\u20139 (PMID 21205436)'});

/* ========================= OTHER BAT-BORNE VIRUSES ========================= */
/* Menangle is a rubulavirus, not a henipavirus, so it sits in the other-viruses group beside the
 * African henipaviruses and Issyk-Kul rather than with Nipah and Hendra. */
ev({id:'oth-au-1997', g:'oth', p:'Menangle virus', place:'Menangle piggery, New South Wales',
    country:'Australia', lat:-34.13, lon:150.74, cases:2, deaths:0, start:'1997-06', end:'1997-08',
    type:'human', route:'Bats \u2192 intensive pig farms \u2192 humans', host:'Pteropus spp.',
    note:'A large commercial piggery had an outbreak of reproductive failure \u2014 stillbirths and deformed piglets \u2014 and the new virus was isolated from the dead piglets in August 1997. More than 250 people with exposure to the pigs were tested; two workers with intense occupational exposure had high convalescent antibody titres, and both had had an influenza-like illness with a rash that June. Both recovered. How the virus got from pigs to people was never established. A colony of flying foxes roosted beside the piggery, and the pattern \u2014 bats over an intensive piggery, then people \u2014 is the Malaysian Nipah outbreak in miniature, two years before it happened.',
    src:'Chant et al. 1998, Emerg Infect Dis 4(2):273\u20135 (PMID 9621198); virus characterisation, Bowden et al. 2001, Virology 283(2):358\u201373 (PMID 11336561)'});
/* Antibody only, never isolated, no human case -- so this goes in `oth` and NOT in `niv`, exactly
 * as the African henipaviruses do. Putting it in `niv` would make Papua New Guinea a watchlist
 * row claiming a virus is present there, on serology that cross-reacts across the genus. */
ev({id:'oth-pg-henipa', g:'oth', p:'Hendra-like henipavirus (antibodies only)',
    place:'Flying-fox colonies', country:'Papua New Guinea', lat:-6.30, lon:143.95,
    cases:null, deaths:null, start:'1996-01', end:'1999-08', type:'reservoir', route:null,
    host:'Six Pteropus species',
    note:'Six flying-fox species in Papua New Guinea carry antibodies that neutralise Hendra virus. That is the whole of the evidence: no virus has ever been isolated here, no genome sequenced, and no human or equine case has ever been recorded in the country. Henipavirus serology cross-reacts within the genus, so antibodies establish that something in that family circulates and not which virus it is. This record sits in the other-viruses group for the same reason the African henipaviruses do, and it is deliberately kept out of the watchlist, which would otherwise read it as "Hendra is in Papua New Guinea and nobody there has caught it".',
    src:'Halpin et al. 1999, Vet Microbiol 68(1\u20132):83\u20137 (PMID 10501164)'});


ev({id:'oth-ug-2012', g:'oth', p:'Sosuga virus', place:'Exposure in South Sudan and Uganda', country:'Uganda',
    lat:0.60, lon:31.50, cases:1, deaths:0, start:'2012-08', end:'2012-09', type:'human',
    route:'Occupational bat and rodent contact', host:'Rousettus aegyptiacus',
    note:'A wildlife biologist fell ill days after a six-week bat-and-rodent field expedition in South Sudan and Uganda, with fever, a confluent rash and mouth ulcers. Known suspects were ruled out one by one; deep sequencing then found a new rubula-like paramyxovirus related to fruit-bat viruses. She was discharged on day 14 and recovered. Sosuga virus was later found in Egyptian rousettes in Uganda.',
    src:'Albariño et al. 2014, Emerg Infect Dis (PMID 24447466)'});
ev({id:'oth-ug-kasokero', g:'oth', p:'Kasokero virus', place:'Kasokero Cave, Masaka District', country:'Uganda',
    lat:-0.33, lon:31.73, cases:4, deaths:0, start:'1977-01', end:'1977-12', type:'human',
    route:'Laboratory exposure after bat sampling', host:'Rousettus aegyptiacus',
    note:'An orthonairovirus isolated in 1977 from Egyptian rousettes caught at Kasokero Cave. Four workers characterising it at the Uganda Virus Research Institute were infected, with illness ranging from mild to severe; none died. No vector was known for forty years until 2020, when the virus was recovered from Ornithodoros faini soft ticks collected in a large rousette roost — which gives it a route into anyone who uses the same caves, not just a laboratory.',
    src:'Kalunda et al. 1986; Schuh et al. 2020, Emerg Infect Dis (PMID 33219649)'});
ev({id:'oth-kg-issyk', g:'oth', p:'Issyk-Kul virus', place:'Issyk-Kul region', country:'Kyrgyzstan',
    lat:42.45, lon:77.00, cases:null, deaths:0, start:'1970-01', end:'1982-12', type:'human',
    route:'Bat-associated arthropods', host:'Nyctalus noctula, Myotis blythi',
    note:'An orthonairovirus from Central Asian bats that has caused outbreaks of febrile illness with headache and myalgia in Tajikistan and Kyrgyzstan. Rarely surveyed since the Soviet era.',
    src:'Lvov et al. 1973; L\'vov et al. 1984'});
ev({id:'oth-my-2006', g:'oth', p:'Melaka and Kampar orthoreoviruses', place:'Melaka and Kampar', country:'Malaysia',
    lat:2.19, lon:102.25, cases:5, deaths:0, start:'2006-01', end:'2007-12', type:'human',
    route:'Probable bat contact or contaminated environment', host:'Pteropus fruit bats',
    note:'Two separate family clusters of acute respiratory illness. Melaka virus came from a 39-year-old man whose household had had a bat in the house a week before he fell ill; two relatives were infected after him. Kampar virus, closely related, came from a 54-year-old man whose house was ringed by fruit trees that fruit bats visited, and infected at least one contact. Nobody died. The five cases here are only what those two papers document; more Pteropine orthoreovirus infections have been reported in the region since. A reminder that bat spillover is not only haemorrhagic fever and encephalitis — some of it looks like an ordinary respiratory infection and is almost certainly under-detected.',
    src:'Chua et al. 2007, PNAS (PMID 17592121); Chua et al. 2008, PLoS ONE (PMID 19030226)'});
ev({id:'oth-cn-2018', g:'oth', p:'Swine acute diarrhoea syndrome (livestock impact)', place:'Guangdong pig belt',
    country:'China', lat:23.40, lon:113.40, cases:null, deaths:null, start:'2016-10', end:'2019-12',
    type:'context', route:'Bats → pigs', host:'Rhinolophus bats',
    note:'Beyond the four farms in the original outbreak, SADS-CoV continued to circulate in the Guangdong pig belt. Livestock losses are a channel through which bat viruses cause major harm without infecting a single person — and intensive pig farming beside bat roosts is the same configuration that produced Nipah in Malaysia.',
    src:'Zhou 2018, Nature (project file); follow-up surveillance'});

/* ---- African henipaviruses: the `oth` group's first reservoir records (added 17 Dec 2026) ----
 * Filed under `oth` and not `niv` on purpose. The African henipaviruses are a separate clade:
 * no isolate of any of them exists, only one near-complete genome has been published, and no
 * human henipavirus encephalitis case has ever been documented anywhere in Africa. The `niv`
 * group's one non-Nipah entry, the 2014 Philippine cluster, is a human outbreak of a Nipah-like
 * virus, which these are not. Keeping them out of `niv` also keeps them out of the watchlist,
 * which covers niv/mbg/ebo: a row reading "Ghana holds this virus in its bats and has never
 * recorded a human case" would be true of the dataset and would invite a reader to put these
 * beside Nipah, which has killed more than a thousand people, and Ghana virus, which has never
 * been shown to make anything ill.
 * Antibody findings carry the `(antibodies only)` suffix the dataset already uses in the
 * lyssavirus group. Cross-reacting antibody against a recombinant Nipah protein is exposure to
 * something in the genus, not a detection of virus, and most of the African record is that. */
ev({id:'oth-gh-res', g:'oth', p:'Henipaviruses (in bats)',
    place:'Kumasi zoological gardens', country:'Ghana', lat:6.70, lon:-1.62,
    cases:null, deaths:null, start:'2008-02', end:'2008-02', type:'reservoir', route:null,
    host:'Eidolon helvum',
    note:'The first henipavirus RNA found in an African bat, and still the only African record of the genus backed by sequence rather than antibody. Three of 215 faecal samples, collected over five days in February 2008 on plastic film under trees holding an estimated 400,000 straw-coloured fruit bats in the middle of Kumasi, carried three different novel viruses (BatPV/Eid.hel/GH10, GH45 and GH48; GenBank FJ609191, GQ168929 and FJ609194). A 496-base-pair polymerase fragment placed all three in close or basal association with the genus: the one nearest Nipah widened the genus\u2019s internal amino-acid distance from 6.8% to 32.9%, and all three together to 36.3%. Most of what matters is not known. No virus could be grown, in Vero, CaCo2 or primary bat cells; longer genomic fragments could not be sequenced; and formal classification needs genes this fragment does not cover, so the authors call them putative henipaviruses and not a named species. RNA was scarce \u2014 1,030 copies per milligram of faeces in one sample and under 50 in the other two \u2014 and they read that as a limited risk from droppings, warning in print against culling flying foxes on the strength of it. Ghana virus (Gh-M74a, GenBank HQ660129.1), the one near-complete African henipavirus genome, came later from the same programme and is not one of these three. This dot sits on Ghana\u2019s 2022 Marburg outbreak; use the table or the timeline to separate them.',
    src:'Drexler et al. 2009, PLoS One 4(7):e6367 (PMID 19636378)'});
ev({id:'oth-cg-2009', g:'oth', p:'Eidolon paramyxovirus (henipavirus-related)',
    place:'Bat bushmeat sold near Brazzaville', country:'Congo', lat:-4.3778, lon:15.1075,
    cases:null, deaths:null, start:'2009-10', end:'2009-10', type:'reservoir', route:null,
    host:'Eidolon helvum',
    note:'Bats caught with nets near Brazzaville in October 2009, bought from the hunters who caught them and sold alive at a market in the city. Of 42 straw-coloured fruit bats, 11 carried paramyxovirus RNA: 15 of 339 samples gave the expected 494-base-pair polymerase product, and one bat appeared to carry two strains. The authors name the viruses Eidolon paramyxovirus and place them in at least three distinct groups, with the henipaviruses clustering in between them \u2014 so these are henipavirus-RELATED, interleaved with the genus rather than inside it. Loads ran from 110 to 34,000 copies per piece of tissue and reached 1,800,000 copies per millilitre in urine. No virus was isolated. This is the one record on the map where the detection and the exposure route coincide: the Cameroon serosurvey found butchering bats the strongest measured risk factor for henipavirus antibodies in people, and this is virus in the bushmeat itself. The authors state plainly that no human infection associated with bat paramyxoviruses has been reported in Africa. A later sentence in the same letter says \u201c4 of the 14 positive samples\u201d against the 15 stated earlier and the paper does not reconcile the two, so 11 bats is quoted here, which both figures support. GenBank HE647821\u2013HE647839 and HE801055\u2013HE801056.',
    src:'Weiss et al. 2012, Emerg Infect Dis 18(9):1536-7 (PMID 22935105, doi 10.3201/eid1809.111607), read in full at PMC3437727'});
ev({id:'oth-cm-res', g:'oth', p:'Henipaviruses (antibodies only)',
    place:'Yaound\u00e9, and the Centre and North regions', country:'Cameroon', lat:3.87, lon:11.52,
    cases:null, deaths:null, start:'2004-05', end:'2020-06', type:'reservoir', route:null,
    host:'Eidolon helvum',
    note:'Two independent surveys sixteen years apart, both finding antibody and no virus. Nipah cross-neutralising antibody turned up in 21 of 44 straw-coloured fruit bats, about 48%, hunted for bushmeat in Yaound\u00e9 between May 2004 and June 2007 \u2014 measured with a pseudotype neutralisation assay rather than a binding assay, because the African viruses\u2019 attachment glycoprotein shares only about a quarter of its sequence with Nipah\u2019s overall, although 45% at the receptor-binding site, and the authors argue the binding assays most African surveys rely on understate exposure. A later survey of 600 fruit bats and 600 rodents in the Centre and North regions, March 2018 to June 2020, found antibody in 19 of 531 bat transudates (3.6%; 4.1% in Centre, 2.9% in North) against Hendra, Nipah and Ghana virus glycoproteins, every rodent and shrew negative, and no henipavirus RNA in any animal. So Cameroon has repeated serological evidence and not one sequence. The span shown on the timeline covers both surveys and not continuous sampling.',
    src:'Pernet et al. 2014, Nat Commun 5:5342 (PMID 25405640); Mbu\'u et al. 2025, BMC Vet Res (PMID 39994638)'});
ev({id:'oth-cm-2003', g:'oth', p:'Henipavirus seropositivity in people (no disease recorded)',
    place:'13 rural areas across southern Cameroon', country:'Cameroon', lat:3.87, lon:11.52,
    cases:null, deaths:null, start:'2001-02', end:'2003-01', type:'context',
    route:'Butchering bats for bushmeat', host:'Eidolon helvum',
    note:'The only published evidence that an African henipavirus has ever infected people, and the only quantitative link anywhere on this map between forest loss and a bat-virus spillover. Of 487 adult sera collected across 13 rural areas of southern Cameroon between February 2001 and January 2003, seven neutralised Nipah pseudoparticles and then live recombinant Nipah virus under BSL-4. All seven were among the 227 people who reported contact with bats and none among the 260 who did not \u2014 3.1% against zero, p = 0.0045. Butchering bats carried an odds ratio of 28.86 (7 of 171 against 0 of 316, p = 0.0002) while hunting them alone carried no significant risk, which the authors read as transmission needing contact with blood or other fluids. Living in an area undergoing deforestation carried an odds ratio of 10.09 (6 of 185 against 1 of 302, p = 0.0088), and not one of the more than 200 samples from deep forest locations was positive even though about half of those came from bat-exposed people. Three of the seven were in a single village where only twelve people with bat contact took part. What this is not: nobody in the study was ill, and no human henipavirus encephalitis case has ever been documented anywhere in Africa. The authors argue that absence of diagnosis is not absence of disease \u2014 Nipah itself was first called Japanese encephalitis, and the Siliguri outbreak was reported as aberrant measles \u2014 but also allow that some African henipaviruses may simply be harmless, as Cedar virus is in Australia. The collection areas are published only as two-letter codes on an anonymised grid, so no dot can show where the seropositive villages were; this one is placed at Yaound\u00e9, where the same study sampled its bats.',
    src:'Pernet et al. 2014, Nat Commun 5:5342 (PMID 25405640)'});
ev({id:'oth-gq-res', g:'oth', p:'Henipaviruses (antibodies only)',
    place:'Annob\u00f3n island, Gulf of Guinea', country:'Eq. Guinea', lat:-1.46, lon:5.65,
    cases:null, deaths:null, start:'2010-05', end:'2010-05', type:'reservoir', route:null,
    host:'Eidolon helvum annobonensis',
    note:'A bat population far too small to keep an acute immunising virus going, carrying antibody to one anyway. Annob\u00f3n is 17.5 km\u00b2 and lies 183 km from the nearest island and 340 km from the continent; its straw-coloured fruit bats are a separate subspecies, and the whole island holds an estimated 1,600 to 2,500 of them, against a critical community size for other paramyxoviruses in the order of hundreds of thousands. Of 73 bats sampled over four days in May 2010, about half carried binding signal above the threshold an earlier Ghanaian study used, 7 of the 11 strongest were confirmed against recombinant Nipah nucleocapsid protein by western blot, and one \u2014 a primiparous female \u2014 neutralised Hendra at 1:40 and Nipah at 1:80. The youngest cohort was almost all negative, which rules out maternal antibody and puts circulation inside the preceding 20 months. No virus was found, because transport and working conditions on the island stopped the authors collecting molecular data at all. The two explanations they offer are a rare infected immigrant \u2014 the one neutralising bat had a forearm longer than every other adult on the island, in the range of continental bats \u2014 or infection persisting inside individual bats and recrudescing, which would be the first evidence from wild bats for a mechanism inferred from how Hendra behaves in horses and people. Lagos bat virus was a different story in the same samples: one bat of 72 neutralised it, against 40\u201370% in continental colonies.',
    src:'Peel et al. 2012, PLoS One 7(1):e30346 (PMID 22253928)'});
ev({id:'oth-gh-2007', g:'oth', p:'Henipavirus antibodies in pigs (no disease recorded)',
    place:'Two villages, Eastern Region', country:'Ghana', lat:6.55, lon:-0.55,
    cases:null, deaths:null, start:'2011-09', end:'2011-09', type:'context',
    route:'Bats \u2192 pigs (suspected; contact history unknown)', host:'Eidolon helvum',
    note:'Pigs were the amplifying host that turned Nipah from a bat virus into a human epidemic in Malaysia, and Ghanaian pigs carry antibody to something in the same genus. Of 97 pig sera from two villages in Eastern Region, about 70 km north of Accra, five \u2014 5.2% of the whole set \u2014 blocked the ephrin-B2 receptor by more than 20%, one of them by 74% against 90% for a Nipah-positive pig control, and one was confirmed against Nipah nucleocapsid protein by western blot. The confirmatory step is what is missing: no pig, goat or sheep serum neutralised Nipah or Hendra virus, and the authors read that as the African viruses being divergent enough to raise binding and receptor-blocking antibody without raising cross-neutralising antibody. Two cats, two dogs, ten sheep and fifteen goats sampled in June 2007 under a roost of up to a million bats at the 37 Military Hospital in Accra produced one goat and one sheep with high binding and nothing on the inhibition assay. The bat-to-pig contact history is unknown; the villages hold fruit trees and the pigs were in open pens, some running free by day. The pig sera came from a trypanosomiasis study and their collection date is not published, so this record is dated to publication \u2014 its position on the timeline is not the month of sampling.',
    src:'Hayman et al. 2011, PLoS One 6(9):e25256 (PMID 21966471)'});

/* ---- MADAGASCAR, added 2026-12-27. The island's three fruit bats are all endemic to it and all
 * three have carried henipavirus antibody since 2003; the virus behind that antibody took another
 * fifteen years to sequence. The two records are kept separate because they say different things:
 * one is exposure to something in the genus, the other is a genome. Neither is an isolate.
 * The map has NO range layer for Pteropus rufus, Eidolon dupreanum or Rousettus madagascariensis,
 * so Madagascar is unshaded under both dots -- the Red List assessments for the three could not be
 * reached from this environment on 27 December and this layer's standard is the assessment's own
 * country list, not a guess at one. Same rule as Saccolaimus flaviventris above. ---- */
ev({id:'oth-mg-2005', g:'oth', p:'Henipaviruses (antibodies only)',
    place:'Moramanga District, and six other survey sites', country:'Madagascar',
    label:'Madagascar', lat:-18.95, lon:48.23,
    cases:null, deaths:null, start:'2003-05', end:'2005-07', type:'reservoir', route:null,
    host:'Eidolon dupreanum, Pteropus rufus and Rousettus madagascariensis',
    note:'The first evidence that Madagascar\u2019s three endemic fruit bats had met anything in this genus. Of 427 sera collected at seven locations between May 2003 and July 2005, 23 (5.4%) reacted by ELISA: 14 of 73 Madagascan fruit bats (19.2%), 8 of 349 Madagascan flying foxes (2.3%), and 1 of just 5 Madagascan rousettes \u2014 that last one against Tioman virus, which is a rubulavirus and not a henipavirus at all. Every serum positive for Hendra was also positive for Nipah. Then the part that mattered most: of the 21 that could be retested by neutralisation, only about 16% were confirmed, against 95% in the same team\u2019s Cambodian work using the same Malaysian Nipah strain. From that gap the authors inferred that Madagascar holds henipaviruses too divergent for the assays to see properly \u2014 an inference confirmed fifteen years later by Angavokely virus, the next record on this map. The confirmed sera neutralised at low titre: two Madagascan fruit bats against both Nipah (1:40 and 1:80) and Hendra (1:20 and 1:10), a third against Nipah alone (1:40), and one flying fox against Hendra (1:160) and Tioman (1:80). The letter\u2019s abstract says three sera were confirmed while its own text describes four bats, and it does not reconcile the two. Every neutralisation-confirmed serum came from Moramanga District, which is where this dot sits rather than at the capital. Virus isolation was attempted on 118 urine and 285 pharyngeal samples and every one was negative, 22 of them inconclusive through contamination. Malagasy fruit bats are hunted and sold in markets and restaurants, and the paper notes that people also eat fruit from the trees the bats feed in.',
    src:'Iehl\u00e9 et al. 2007, Emerg Infect Dis 13(1):159-61 (PMID 17370536, doi 10.3201/eid1301.060791), read in full at PMC2725826'});

ev({id:'oth-mg-res', g:'oth', p:'Henipaviruses (antibodies only)',
    place:'Moramanga District, one of four study sites', country:'Madagascar',
    lat:-18.95, lon:48.23,
    cases:null, deaths:null, start:'2013-11', end:'2016-01', type:'reservoir', route:null,
    host:'Eidolon dupreanum, Pteropus rufus and Rousettus madagascariensis',
    note:'The henipavirus half of the study whose filovirus half is already on this map, and the larger half. 740 fruit bats caught at four sites in 18 sampling events from November 2013 to January 2016, screened on a Luminex assay against Hendra, Nipah and Cedar glycoproteins. Antibody binding the Hendra or Nipah antigens turned up in all three species at the mean cut-off: 76 of 314 Madagascan fruit bats (24.2%), by far the highest henipavirus seroprevalence on this map; 11 of 201 Madagascan flying foxes (5.5%); and 17 of 225 Madagascan rousettes (7.6%). It also records the first antibody cross-reactive with CEDAR virus in any Malagasy wildlife \u2014 2 of 314 Madagascan fruit bats (0.6%) and 19 of 225 rousettes (8.4%) \u2014 with nothing in the flying fox. Cedar is the henipavirus that makes nothing ill: it infects ferrets and guinea pigs and causes no disease, which is why a third henipavirus lineage in these bats is a finding about diversity rather than about danger. Read the species names rather than the virus names. Every antigen\u2019s signal correlated with every other\u2019s, so the authors took the highest-responding antigen per species and called the result Hendra- or Nipah-RELATED; the island\u2019s bats have been separated from their mainland relatives for millions of years, and the paper says plainly that its seropositives probably reflect cross-reactivity with antigens distinct from those assayed. Seroprevalence is also seasonal: it rose significantly across gestation in the Madagascan fruit bat, with biannual peaks at the height of the wet season and the end of gestation, clearest in a 2005-2007 Institut Pasteur series of 440 bats that the authors folded in for the seasonal analysis and kept out of the table. That is seasonality in the bats, not in spillover, and this map\u2019s spillover-season layer is built only from human outbreaks. One line in the paper has since expired: it states that no henipavirus or filovirus had been identified in Madagascar by live virus or RNA, which was true in 2019 and was undone three years later by Angavokely virus, the next record here. The filovirus half of the sentence still stands. The dot sits at the one site the paper names.',
    src:'Brook et al. 2019, J Anim Ecol 88(7):1001-1016 (PMID 30908623, doi 10.1111/1365-2656.12985), read in full at PMC7122791. Seroprevalences are Table 1 at the MEAN cut-off, 2013-2016 field data only; the lenient and strict thresholds are published too and give 101/314, 14/201 and 19/225 for Hendra-Nipah and 4/314 and 21/225 for Cedar at the lenient one. The paper disagrees with itself on the Cedar figures: its discussion quotes 1.27% and 9.33%, which are the LENIENT cut-off, while Table 1\u2019s mean cut-off gives 0.64% and 8.44%. This map quotes the mean throughout, as the filovirus record does, and prints the disagreement rather than resolving it. Only two species-antigen pairs met the authors\u2019 stricter criteria for the age-seroprevalence modelling, and the Nipah antigen in the Madagascan fruit bat is one of them. Its 2022 corrigendum (PMID 36104944, doi 10.1111/1365-2656.13805) was read and changes nothing here. Cedar virus causing no disease in ferrets or guinea pigs: Marsh et al. 2012, PLoS Pathog 8(8):e1002836 (PMID 22879820, doi 10.1371/journal.ppat.1002836)'});

ev({id:'oth-mg-2022', g:'oth', p:'Angavokely virus (henipavirus)',
    place:'Angavokely bat roost; plotted at Antananarivo', country:'Madagascar',
    lat:-18.8792, lon:47.5079,
    cases:null, deaths:null, start:'2022-08', end:'2022-08', type:'reservoir', route:null,
    host:'Eidolon dupreanum',
    note:'A nearly complete 16,740-nucleotide henipavirus genome, recovered from bat urine by metagenomic sequencing: the first molecular confirmation that henipaviruses circulate in Madagascar, fifteen years after the antibodies. Urine from 206 fruit bats was sequenced and 10 were henipavirus-positive, all of them Madagascan fruit bats at the Angavokely roost \u2014 10 of the 106 bats of that species \u2014 and a single sample yielded enough reads for a complete coding sequence. The genome carries all six henipavirus structural proteins plus a C protein and a putative mRNA editing site encoding V and W, the accessory proteins related viruses use to blunt a host\u2019s immune response, which is the basis for the authors\u2019 statement that the virus could be pathogenic if it ever reached people. Phylogenetically it sits ancestral to Hendra, Nipah, Cedar and Ghana virus. Its predicted glycoprotein structure does not conserve the ephrin-binding sites that every other known bat henipavirus uses to enter cells, so until its receptor is identified its host range cannot be inferred from theirs. It was sequenced and not isolated, so the statement that no African henipavirus has ever been isolated still stands. Two limits on this dot: the paper names the roost but publishes no coordinates, so it is plotted at the capital, and it does not say when the positive sample was taken within a six-year collection period, so the record is dated to publication. A preprint from the same group in December 2026, not yet peer reviewed and so not plotted here, reports Ghana virus itself in Malagasy fruit bats, a second novel henipavirus named Andrafiabe virus after the cave it came from, and the first evidence of a fitness cost of henipavirus infection in wild fruit bats.',
    src:'Madera et al. 2022, J Virol 96(18):e0092122 (PMID 36040175, doi 10.1128/jvi.00921-22); sampling detail from the publisher\u2019s full text. The December 2026 preprint is Kettenburg et al., Res Sq, doi 10.21203/rs.3.rs-11778094/v1 (PMID 43200893)'});

/* ============================== THE AMERICAS ==============================
 * Landmarks, explicitly, and not a register. The United States alone confirms roughly 5,000 rabid
 * animals a year out of about 100,000 tested, and a complete New World bat rabies layer cannot be
 * bounded -- which is why it was offered as a path that cannot be bounded and not as an option.
 * What is here instead: the two Brazilian outbreaks where vampire bat rabies was isolated from
 * human beings and sequenced, the only arenavirus that is a bat virus, and one context marker
 * carrying the scale of bat rabies in the United States, the way lys-in-rab carries India's. */

/* Two outbreaks, 530 km apart in different ecological regions of Para, in the same few weeks of
 * 2004. The ids share a stem and a year on purpose: seasonality() collapses them to a single
 * observation, which is the conservative reading of two clusters that close together in time. */
ev({id:'lys-br-2004-portel', g:'lys', p:'Rabies virus (vampire bat variant AgV3)',
    place:'Ajar\u00e1, Laranjal and Tauh\u00e7u, on the Acuty-Perera River, Portel, Par\u00e1',
    country:'Brazil', lat:-1.93, lon:-50.82, cases:15, deaths:15, start:'2004-03', end:'2004-04',
    type:'human', route:'Vampire bat bites', host:'Desmodus rotundus, the common vampire bat',
    note:'Fifteen people died of ascending paralytic rabies in three riverside communities, ages 2 to 58. Every one of them had been bitten by vampire bats weeks or months earlier, almost all on the feet, and none had treated the bite as a rabies risk. The figure that makes this outbreak worth a dot of its own is what the investigation found around it: 1,558 people in these communities reported having been bitten at least once, and 838 had been bitten repeatedly for more than a year. All were given post- or pre-exposure treatment, and after that no further cases were reported. The published photographs show houses with no walls. This is the clearest case on this map of a spillover route that is a housing condition rather than an occupation. The five sequenced strains from Portel were 100% identical to each other, which the authors read as one homogeneously infected bat population; one rabid vampire bat was found among 132 caught at Breves, the neighbouring municipality, and typed as the same variant. Two further details the paper reports as the authors\u2019 own unpublished data, and this map therefore does not plot: that bat isolate, and nine more human cases in Augusto Correa in June 2005. The coordinates here are the municipal seat, not the figures printed in the paper, which place Portel and Viseu about 15 km apart and contradict its own statement that they are 530 km apart.',
    src:'da Rosa et al. 2006, Emerg Infect Dis 12(8):1197\u2013202 (PMID 16965697)'});
ev({id:'lys-br-2004-viseu', g:'lys', p:'Rabies virus (vampire bat variant AgV3)',
    place:'Curupati, Viseu, Par\u00e1', country:'Brazil', lat:-1.20, lon:-46.13,
    cases:6, deaths:6, start:'2004-04', end:'2004-05', type:'human',
    route:'Vampire bat bites', host:'Desmodus rotundus, the common vampire bat',
    note:'Six deaths in a community of about 77 families, six weeks after the Portel outbreak began and 530 km away. Kept as its own event because the virus says so: the Viseu strain sits in a different subcluster from the five identical Portel strains, among vampire bat and Artibeus strains from elsewhere in Brazil, so these are two separate introductions from the same bat cycle rather than one epidemic that travelled. All isolates from both outbreaks typed as antigenic variant 3, whose reservoir is the common vampire bat: 97% identical to vampire bat strains and 82.8% to Brazilian dog strains, which is how the bat cycle is told apart from the urban dog cycle this country has spent decades pushing down. Coordinates are the municipal seat; see the note on the Portel event for why the paper\u2019s own figures are not used.',
    src:'da Rosa et al. 2006, Emerg Infect Dis 12(8):1197\u2013202 (PMID 16965697)'});
ev({id:'lys-us-rab', g:'lys', p:'Rabies virus (scale context)', place:'Nationwide',
    country:'United States of America', lat:39.00, lon:-98.00, cases:null, deaths:null,
    start:'1960-01', end:'2018-12', type:'context',
    route:'Overwhelmingly bats, unlike most of the world', host:'Insectivorous bats, many species',
    note:'The United States is the place where the bat share of human rabies is highest and the absolute number lowest. Of 89 human rabies cases acquired inside the country between 1960 and 2018, 62 (70%) were attributed to bats, while 36 more Americans died of rabies acquired from dog bites abroad. That is one or two deaths a year in a country where about 55,000 people a year are treated for a possible exposure, at an estimated $209 million. India, the other context marker on this map, has thousands of dog-mediated deaths a year and almost no bat ones. Two figures from the same source belong beside every absence on this map: about 100,000 animals are tested for rabies in the United States each year and about 5,000 are positive, and 94% of the bats people submit for testing do not have rabies. Submission is driven by what looks wrong to a person, not by what is sampled, which is why a monthly count of rabid bats measures bat activity and public behaviour and is deliberately not a spillover season on this map.',
    src:'CDC, Vital Signs: Trends in Human Rabies Deaths and Exposures \u2014 United States, 1938\u20132018, MMWR 2019;68(23):524\u20138'});

/* Tacaribe sits in `oth` and not with the lyssaviruses or the filoviruses: it is an arenavirus,
 * and it is the only one of them that belongs to bats rather than rodents. */
ev({id:'oth-tt-1956', g:'oth', p:'Tacaribe virus', place:'Trinidad', country:'Trinidad and Tobago',
    lat:10.45, lon:-61.25, cases:null, deaths:null, start:'1956-01', end:'1956-12',
    type:'reservoir', route:null, host:'Artibeus jamaicensis and A. lituratus',
    note:'The first New World arenavirus ever found, isolated from fruit bats and from mosquitoes in Trinidad during a yellow fever survey, and still the only arenavirus whose host is a bat: every human-pathogenic relative \u2014 Jun\u00edn, Machupo, Guanarito, Sabi\u00e1 \u2014 is carried by rodents. A survey of 39 bat species in Trinidad twenty years later found neutralising antibody in the two Artibeus species the virus came from and in three more, the fruit bats Sturnira lilium and Vampyrops helleri and the vampire bat Desmodus rotundus. The finding worth reading twice is in the same paper and is a negative: no convincing evidence of Tacaribe antibody in 29 human sera, 20 of them from the bat collectors themselves. The virus is in the bats; the people who handle those bats show nothing. A laboratory infection in one person has been reported, and is not plotted here for want of a primary source.',
    src:'Downs et al. 1963, Am J Trop Med Hyg 12:640\u20136 (PMID 22324073); serology from Price 1978, Am J Trop Med Hyg 27(1 Pt 1):162\u20137 (PMID 204207)'});

/* ================================= SPECIES ================================= */
/* Reservoir ranges are country-level shading, and every list below is now the IUCN Red List's
 * own "countries of occurrence (native, extant)" for that species, with the assessment year
 * recorded in `src`. Before this pass the lists were unsourced and several were wrong in a way
 * that mattered: Rousettus aegyptiacus — the Marburg reservoir, so the most consequential range
 * on the map — carried eleven countries IUCN does not list, including Madagascar, which has a
 * different Rousettus species entirely, and Mops condylurus, a savanna bat, was shaded across
 * seven Congo Basin and Upper Guinea forest countries IUCN excludes.
 *
 * The one documented deviation: where IUCN lists a country on the strength of a marginal or
 * offshore population whose national polygon would shade an enormous area the species does not
 * occupy, that country is left out and named in `omits`. Shading the whole of China for a
 * Sunda-shelf flying fox misleads far more than leaving it off. Nothing is ever added this way,
 * only withheld, and the page prints the omissions.
 *
 * COUNTRY NAMES MUST MATCH countries.json EXACTLY. An unmatched name shades nothing and fails
 * silently; the assertion at the end of this block is what catches it. */
const species = [
 {id:'pmed', name:'Pteropus medius', common:'Indian flying fox', g:'niv', iucn:'Least Concern',
  countries:['India','Bangladesh','Sri Lanka','Nepal','Pakistan','Bhutan','Myanmar','Maldives'],
  src:'IUCN Red List, assessed 2019 (Least Concern): countries of occurrence, native and extant',
  note:'The reservoir behind every Nipah outbreak in Bangladesh and India. Large, conspicuous colonies roost in village trees and temple groves, often within metres of people, and feed on the same date palms that are tapped for sap. Movement is nomadic between roosts rather than a fixed migration, and individual ranges are smaller than in other Pteropus species \u2014 local epizootics are what propagate through the metapopulation, not long-distance flights. Also the host of Gannoruwa bat lyssavirus in Sri Lanka.'},
 {id:'pvam', name:'Pteropus vampyrus', common:'Large flying fox', g:'niv', iucn:'Near Threatened',
  countries:['Malaysia','Indonesia','Thailand','Philippines','Brunei','Myanmar','Vietnam','Timor-Leste','Singapore'],
  src:'IUCN Red List, assessed 2008 (Near Threatened): countries of occurrence, native and extant',
  omits:['China'],
  note:'Carried antibodies to Nipah during the 1998–99 Malaysia outbreak — but the three isolates that proved bats were the source came from a smaller relative, the island flying fox, and the bat Nipah found in Cambodia and Thailand is in a third species, Lyle’s flying fox. This map has no layer for either, so read the Southeast Asian reservoir dots against this range loosely. Seven satellite-tracked adult males crossed from Peninsular Malaysia into Thailand and Sumatra, so the Nipah reservoir behaves as one connected regional population rather than separate national ones \u2014 a control measure in one country cannot contain it. No tracked bat crossed to Borneo, though the species lives there. Declining through hunting and roost loss.'},
 {id:'raeg', name:'Rousettus aegyptiacus', common:'Egyptian rousette', g:'mbg', iucn:'Least Concern',
  countries:['Angola','Burundi','Cameroon','Congo','Dem. Rep. Congo','Cyprus','C\u00f4te d\'Ivoire','Egypt','Eq. Guinea','Eritrea','eSwatini','Ethiopia','Gabon','Gambia','Ghana','Guinea','Iran','Israel','Jordan','Kenya','Lebanon','Lesotho','Liberia','Libya','Malawi','Mozambique','Nigeria','Oman','Pakistan','Palestine','Rwanda','S\u00e3o Tom\u00e9 and Principe','Saudi Arabia','Senegal','Sierra Leone','South Africa','Sudan','Syria','Tanzania','Togo','Turkey','Uganda','United Arab Emirates','Yemen','Zambia','Zimbabwe'],
  src:'IUCN Red List, assessed 2016 (Least Concern): countries of occurrence, native and extant',
  omits:['Spain (Canary Is.)'],
  note:'The confirmed Marburg reservoir, and a cave-dweller \u2014 which is why Marburg outbreaks cluster around mines and tourist caves rather than farms. Colonies can exceed 100,000. Infection peaks twice a year among juveniles, giving two predictable spillover windows. Marburg has now been found in these bats in seven countries — the Democratic Republic of the Congo, Gabon, Kenya, Uganda, South Africa, Sierra Leone and Zambia — spanning the full length and width of the range, and in three of those seven no human case has ever been recorded. Also carries Sosuga and Kasokero viruses. Note what this range does not include: Madagascar, which this map wrongly shaded until December 2026, has its own species, Rousettus madagascariensis, which now has a layer of its own here \u2014 and GBIF holds no record of this one there at all. GBIF does hold a few records under this name from four countries the assessment leaves out (South Sudan 25, Benin 9, Burkina Faso 2, Central African Republic 2, against 3,511 in Kenya). The map follows the curated assessment rather than raw occurrence data, which mixes vetted and unvetted records.'},
 {id:'ehel', name:'Eidolon helvum', common:'Straw-coloured fruit bat', g:'lys', iucn:'Near Threatened',
  countries:['Angola','Benin','Botswana','Burkina Faso','Burundi','Cameroon','Central African Rep.','Chad','Congo','Dem. Rep. Congo','C\u00f4te d\'Ivoire','Eq. Guinea','eSwatini','Ethiopia','Gabon','Gambia','Ghana','Guinea','Guinea-Bissau','Kenya','Lesotho','Liberia','Malawi','Mali','Mauritania','Mozambique','Namibia','Niger','Nigeria','Rwanda','S\u00e3o Tom\u00e9 and Principe','Saudi Arabia','Senegal','Sierra Leone','South Africa','Sudan','Tanzania','Togo','Uganda','Yemen','Zambia','Zimbabwe'],
  src:'IUCN Red List, assessed 2019 (Near Threatened): countries of occurrence, native and extant',
  note:'Africa\'s great migratory bat and the host of Lagos bat virus. Makes the largest mammal migration on Earth by sheer numbers: up to ten million converge on a few hectares of swamp forest in Kasanka National Park, Zambia, between October and December. How far they come is less settled than the spectacle suggests. The best estimate is from hydrogen isotopes in museum fur (Ossa et al. 2012, PLoS ONE 7:e45729): only about 22% of individuals had moved more than 250\u202fkm before capture, those that had came from a median of roughly 860\u202fkm, and four had come at least 2,000\u202fkm. So most of these bats are not long-distance migrants at all, and a minority crosses the continent. Colonies move with the "green wave", the leading edge of the growing season, which means their timing shifts as climate and land use change. The Red List lists the species as Near Threatened under criterion A2d \u2014 decline driven by exploitation. IUCN records Djibouti and Eritrea as presence uncertain, so neither is shaded; South Sudan and Somalia, which this map shaded until December 2026, are not on the list at all.'},
 {id:'rhin', name:'Rhinolophus spp.', common:'Horseshoe bats', g:'cov', iucn:'Varies by species',
  countries:['China','Laos','Vietnam','Thailand','Cambodia','Myanmar','India','Nepal','Bhutan','Bangladesh','Malaysia','Indonesia','Philippines','Japan','South Korea','North Korea','Sri Lanka','Pakistan','Afghanistan','Iran','Turkey','Taiwan','Brunei','Timor-Leste','Georgia','Armenia','Azerbaijan','Uzbekistan','Tajikistan','Kyrgyzstan','Kenya','South Africa','Ethiopia','Uganda','Tanzania','Rwanda','Dem. Rep. Congo','Ghana','Nigeria','Cameroon','Gabon','Mozambique','Zimbabwe','Zambia','Madagascar','Algeria','Morocco','Tunisia','Israel','Saudi Arabia','Yemen','Oman'],
  src:'No single Red List assessment: Rhinolophus is a genus of roughly a hundred species, so this layer is the genus’s distribution across Asia and Africa, not one species’ verified range — and since this map went worldwide on 26 Dec 2026 that scope is a gap, not a boundary',
  note:'The genus, and the loosest layer on this map. The shading means "horseshoe bats of some species live here", not "a SARS-related coronavirus host lives here" — for that, use the sarbecovirus-host layer beside it, which is seven species and fifteen countries. Read two limits with this one. It is the genus’s Asian and African distribution, drawn while this map stopped at those two continents, so it under-shades a worldwide genus: horseshoe bats reach Britain, Iberia and Japan, and this map’s own Khosta-1 and Khosta-2 record sits in Russia, which this layer does not colour. And it is a genus of roughly a hundred species, so no single assessment backs it. The highest-diversity zone runs through Yunnan, northern Laos, Thailand, Cambodia and Vietnam — the limestone karst belt of mainland Southeast Asia, where cave colonies mix species and coronaviruses recombine freely. Both SARS-CoV and the closest known relatives of SARS-CoV-2 came out of that band, as did SADS-CoV in pigs. The African shading is the genus and not a known sarbecovirus host — every horseshoe bat sampled in the 2006 Kenyan survey was negative and that survey’s own SARS-related sequences came from free-tailed bats — though it is not inert either: at the Goroumbwa mine in the Democratic Republic of the Congo, eloquent horseshoe bats carried Marburg RNA at a slightly higher rate than the rousettes roosting in the galleries above them.'},
 /* ---- Added 2026-12-27. Trey left the approach to me; this is option 3 of the 16 Dec review:
  * a sarbecovirus-host layer beside the genus, rather than narrowing the genus layer and losing
  * the non-Asian half of the family tree. The seven are every Rhinolophus named as a host in this
  * dataset's own cov detections EXCEPT the two Khosta hosts, which are named in the note instead.
  * The genus note used to say 'every sarbecovirus host named in this map's own detection records is
  * one of seven' — false since cov-ru-khosta was added the same night, which names two more. ---- */
 {id:'rhinsea', name:'Rhinolophus (7 species)', common:'Sarbecovirus host species', g:'cov',
  iucn:'Least Concern (all seven)',
  countries:['Bangladesh','Bhutan','Cambodia','China','Hong Kong','India','Indonesia','Laos','Malaysia','Myanmar','Nepal','Philippines','Singapore','Thailand','Vietnam'],
  src:'IUCN Red List, countries of occurrence (native, extant), from the current global assessment of each of the seven species: R. sinicus 2019, R. affinis 2020, R. malayanus 2019, R. marshalli 2019, R. pusillus 2019, R. shameli 2020 and R. acuminatus 2019 — every one of them Least Concern. This layer is a union of seven country lists, not one species’ range',
  note:'The horseshoe bats a sarbecovirus has actually been found in, and the layer to read for the virus rather than for the bat. Seven species, every one of them of mainland Southeast Asia or southern China, each named in this map’s own detection records: R. sinicus (the SARS-related viruses at Shitou cave, Yunnan), R. affinis (RaTG13 at the Mojiang mineshaft), R. malayanus, R. marshalli and R. pusillus (BANAL-52 and BANAL-236 in the Vientiane karst), R. shameli (Steung Treng, Cambodia) and R. acuminatus (RacCS203, Chachoengsao, Thailand). Their combined range is fifteen countries against the genus layer’s fifty-two, and that is what the layer is for: narrowing the claim from "horseshoe bats live here" to "a species these viruses have been found in lives here" pulls it back from half of Asia and Africa to the karst belt and its margins. Two things it leaves out on purpose. Sarbecoviruses are not only Asian — Khosta-1 and Khosta-2 were found in greater and lesser horseshoe bats in caves near Sochi, and those two species are assessed between them over sixty-nine countries from Portugal to Japan, so they are named here rather than shaded: a layer covering most of the Old World would say less than this one does, and the Russian detection is on the map as a dot either way. And a host species is not a virus: most of these fifteen countries have never had a bat sarbecovirus survey published, which is the same gap the "Who has looked" layer counts for the other six viruses.'},
 {id:'mcon', name:'Mops condylurus', common:'Angolan free-tailed bat', g:'ebo', iucn:'Least Concern',
  countries:['Angola','Benin','Botswana','Burkina Faso','Burundi','Cameroon','Dem. Rep. Congo','C\u00f4te d\'Ivoire','eSwatini','Ethiopia','Gambia','Ghana','Guinea','Kenya','Malawi','Mali','Mozambique','Namibia','Niger','Nigeria','Rwanda','S. Sudan','Senegal','Sierra Leone','Somalia','South Africa','Sudan','Tanzania','Togo','Uganda','Zambia','Zimbabwe'],
  src:'IUCN Red List, assessed 2016 (Least Concern): countries of occurrence, native and extant',
  note:'A synanthropic free-tailed bat that roosts in the roofs and walls of houses, so contact with people is constant rather than occasional. Host of Bombali virus in all five countries where that virus has been found \u2014 Sierra Leone, Guinea, Kenya, Mozambique and Tanzania, more than 5,000\u202fkm apart \u2014 and the leading suspect for the Ebola spillover that started the West Africa epidemic, via a hollow tree at Meliandou where children played. Every Bombali-positive bat found anywhere has been caught in May, which may be seasonality or may be when people go looking. This is a savanna species: the Congo Basin and Upper Guinea forest countries this map shaded until December 2026 \u2014 Gabon, Congo, Liberia, Guinea-Bissau, Equatorial Guinea, Chad and the Central African Republic \u2014 are not on the Red List\u2019s range, and the contrast with the Ebola outbreak sites inside the forest block is part of what the layer is for. This is the range where curated assessment and raw occurrence data disagree most: GBIF holds 343 records under this name in the Central African Republic and 179 in Madagascar, where the bat is now recognised as a separate species. Much of that is older material collected under broader species limits, which is why the map follows the assessment.'},
 {id:'ramp', name:'Rousettus amplexicaudatus', common:'Geoffroy\'s rousette', g:'ebo', iucn:'Least Concern',
  countries:['Brunei','Cambodia','Indonesia','Laos','Malaysia','Myanmar','Papua New Guinea','Philippines','Singapore','Thailand','Timor-Leste','Vietnam'],
  src:'IUCN Red List, assessed 2019 (Least Concern): countries of occurrence, native and extant',
  omits:['China','Solomon Islands (outside the map)'],
  note:'Often called the reservoir of Reston virus, the only ebolavirus found in Asia, but no reservoir has actually been established. A survey of 141 Philippine bats found Reston antibodies in one species only \u2014 this one, 5 of 16 individuals, two of them at high titre \u2014 and no viral RNA in any of them (Taniguchi et al. 2011, Emerg Infect Dis 17:1559\u20131560). A larger survey of 464 bats across 21 species then found Reston RNA in a different bat entirely, the bent-winged Miniopterus schreibersii, and antibodies in the golden-crowned flying fox Acerodon jubatus (Jayme et al. 2015, Virol J 12:107). So ebolavirus infection in Philippine bats looks taxonomically widespread and thin, and this species is simply the one with the strongest antibody signal. It roosts in large cave colonies across Southeast Asia, many of them harvested for guano or visited by tourists.'}
 ,
 /* ---- Added 2026-12-26 with the global expansion. The three Australian flying foxes are the
    Hendra reservoir; the serotine and Daubenton's bat carry Europe's two main bat lyssaviruses;
    the common vampire bat carries the rabies variant that killed 21 people in Para in 2004.
    The yellow-bellied sheathtail bat, the insectivorous host of Australian bat lyssavirus, is
    NOT here: no Red List assessment for Saccolaimus flaviventris could be reached, and this
    layer's standard is the Red List's own country list rather than a guess at one. ---- */
 {id:'palc', name:'Pteropus alecto', common:'Black flying fox', g:'niv', iucn:'Least Concern',
  countries:['Australia','Indonesia','Papua New Guinea'],
  src:'IUCN Red List, assessed 2016, published 2017 (Least Concern): countries of occurrence, native and extant',
  note:'The flying fox Hendra virus was first isolated from, and the one most often implicated in the spillovers into horses. Its range has moved south and into cities over the last thirty years \u2014 Melbourne, Adelaide and the Sydney basin all have colonies that did not exist in the 1980s \u2014 which puts more bats over more paddocks and more back gardens than when Hendra was first recognised. Hendra has been found in flying foxes in Australia and nowhere else, so read the Indonesian and Papuan shading as the bat\u2019s range and not the virus\u2019s: the only henipavirus evidence from Papua New Guinea is antibody that neutralises Hendra in six flying-fox species, which this map carries as a separate record in the other-viruses group precisely because serology cannot say which virus it is.'},
 {id:'pcon', name:'Pteropus conspicillatus', common:'Spectacled flying fox', g:'niv', iucn:'Endangered',
  countries:['Australia','Indonesia','Papua New Guinea'],
  src:'IUCN Red List, assessed 2019, published 2020 (Endangered): countries of occurrence, native and extant',
  note:'One of the four Australian flying foxes that carry Hendra virus, confined in Australia to the Wet Tropics of north Queensland \u2014 which is where the 2004 Cairns case sits on this map. Listed as Endangered on an estimated decline of more than 50%: a single heat event in November 2018 killed roughly a third of the Australian population in two days, and the species also loses large numbers to tick paralysis and to barbed wire and fruit netting. It is the only bat on this map listed as Endangered, and the only one whose decline is documented as a sequence of single catastrophic days.'},
 {id:'ppol', name:'Pteropus poliocephalus', common:'Grey-headed flying fox', g:'niv', iucn:'Vulnerable',
  countries:['Australia'],
  src:'IUCN Red List, assessed 2021 (Vulnerable): countries of occurrence, native and extant',
  note:'Australia\u2019s only endemic flying fox and the one whose range covers the south-eastern seaboard, from south-east Queensland through New South Wales to Victoria and Adelaide \u2014 the band holding most of the human population and most of the horse paddocks. The 1994 Brisbane and 2008 Redlands Hendra outbreaks are inside it. Nomadic rather than migratory, following flowering eucalypts along the coast, so the same individuals may be over Sydney one month and Rockhampton the next; colony counts at any one roost say little about the population. Listed Vulnerable on roost loss and heat mortality.'},
 {id:'eser', name:'Eptesicus serotinus', common:'Serotine bat', g:'lys', iucn:'Least Concern',
  countries:['Afghanistan','Albania','Andorra','Armenia','Austria','Azerbaijan','Belarus','Belgium','Bosnia and Herz.','Bulgaria','China','Cyprus','Czechia','Denmark','France','Georgia','Germany','Greece','Vatican','Hungary','India','Iran','Italy','North Korea','Laos','Latvia','Liechtenstein','Lithuania','Luxembourg','Moldova','Monaco','Mongolia','Macedonia','Montenegro','Netherlands','Poland','Romania','Russia','San Marino','Serbia','Slovakia','Slovenia','Spain','Sweden','Switzerland','Syria','Taiwan','Thailand','Turkmenistan','Turkey','Ukraine','United Kingdom','Uzbekistan'],
  src:'IUCN Red List, assessed 2019, amended 2021 (Least Concern), as Cnephaeus serotinus: countries of occurrence, native and extant',
  note:'The host of European bat lyssavirus 1, which causes the great majority of Europe\u2019s bat rabies \u2014 and this range is where that layer most needs reading carefully. The assessment runs from Portugal to Thailand, and bat rabies has never been found in a serotine outside Europe, so the shading says "serotine bats live here" and not "European bat lyssavirus 1 is here", exactly as the horseshoe-bat layer does for coronaviruses. The Red List now assesses this bat as Cnephaeus serotinus, and the Asian populations it still lists are the ones other authorities split off as a separate species; the virology literature, and this map, use the older name. On the Iberian peninsula the host is a close relative, Eptesicus isabellinus. Serotines are the bat most likely to be in a British or German roof, which is a large part of why the detections cluster where they do. The assessment names only island units for Spain, Italy and Greece; a country-level layer cannot show that, and those three are shaded whole.'},
 {id:'myda', name:'Myotis daubentonii', common:"Daubenton's bat", g:'lys', iucn:'Least Concern',
  countries:['Albania','Andorra','Austria','Belarus','Belgium','Bosnia and Herz.','Bulgaria','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Kazakhstan','Latvia','Liechtenstein','Lithuania','Luxembourg','Moldova','Monaco','Montenegro','Netherlands','Macedonia','Norway','Poland','Portugal','Romania','Russia','Serbia','Slovakia','Slovenia','Spain','Sweden','Switzerland','Turkey','Ukraine','United Kingdom'],
  src:'IUCN Red List, assessed 2019, published 2020 (Least Concern): countries of occurrence, native and extant, including five listed as seasonality uncertain',
  note:'The host of European bat lyssavirus 2, the rarer of Europe\u2019s two main bat lyssaviruses \u2014 about twenty bat cases ever against several hundred of the other one \u2014 and yet the one behind two of the four human deaths, in Finland in 1985 and Scotland in 2002. A water bat: it feeds by trawling insects off the surface of rivers and lakes, roosts in bridges and tree holes, and is the bat a British bat worker is most likely to handle. Britain finds about one rabid Daubenton\u2019s bat a year and has never found the serotine virus at all, and the explanation offered is that British Daubenton\u2019s bats show little population structure, consistent with regular immigration across the Channel, while British serotines are much more structured. Five countries \u2014 Albania, Andorra, Liechtenstein, Monaco and Montenegro \u2014 are listed as extant with seasonality uncertain rather than resident, and are shaded: the bat is there, what is unclear is whether it breeds there.'},
 {id:'drot', name:'Desmodus rotundus', common:'Common vampire bat', g:'lys', iucn:'Least Concern',
  countries:['Argentina','Belize','Bolivia','Brazil','Chile','Colombia','Costa Rica','Ecuador','El Salvador','Guatemala','Honduras','Mexico','Nicaragua','Panama','Paraguay','Peru','Trinidad and Tobago','Uruguay','Venezuela'],
  src:'IUCN Red List, assessed 2015 (Least Concern): countries of occurrence, native and extant',
  note:'The only bat on this map that bites people as a matter of course, and the reservoir of the rabies variant behind the 21 deaths in Par\u00e1 in 2004. Published surveys put rabies in 0 to 3% of vampire bats, which is why the dangerous number is not the prevalence but the exposure: 1,558 people in three Brazilian river communities reported having been bitten at least once, and 838 repeatedly for over a year. The species expanded with cattle ranching, since a herd is a standing food supply, and the countries shaded here are also where vampire bat rabies costs most in livestock. Carries Tacaribe-neutralising antibody in Trinidad too, where the virus was first found in fruit bats. This range is nineteen countries and the map has human records in one of them, which is the clearest statement on it of how little of the New World has been looked at.'} ,
 /* ---- MADAGASCAR, added 2026-12-28. The island's three endemic fruit bats: the hosts behind
    `oth-mg-2005` (henipavirus antibody in all three) and `oth-mg-2022` (the Angavokely virus
    genome, from E. dupreanum). Until now the map carried two Madagascar dots and no shading under
    them. Each assessment lists exactly one country, so these are the plainest ranges on the map and
    also the ones where "country shading cannot show where inside a country the bats are" bites
    hardest: one polygon for a 587,000 square kilometre island. Each note says so. ---- */
 {id:'edup', name:'Eidolon dupreanum', common:'Madagascan fruit bat', g:'oth', iucn:'Vulnerable',
  countries:['Madagascar'],
  src:'IUCN Red List, assessed 31 August 2018, published 2020 (Vulnerable, A2ad): countries of occurrence, native and extant, Madagascar only. Virus records in the note: Madera et al. 2022, J Virol 96(18):e0092122 (PMID 36040175); Iehl\u00e9 et al. 2007, Emerg Infect Dis 13(1):159-61 (PMID 17370536); Gonzalez et al. 2025, PLoS One 20(9):e0331736 (PMID 40929115)',
  note:'The bat that carries this map\u2019s only sequenced Malagasy henipavirus. Angavokely virus came out of the urine of this species at the Angavokely roost, 10 of the 106 sampled there, and this was also the species with the strongest antibody signal in the 2003\u201305 survey: 14 of 73, against 8 of 349 flying foxes. A henipavirus is not all it carries \u2014 a kobuvirus, in the clade that holds human Aichivirus A, was sequenced from its faeces and published in 2025. It roosts in caves and on cliffs rather than in trees, which is how it comes to share roosts with the Madagascan rousette and to feed at night in the same fruit trees as the flying fox: three endemic species, one of them with a sequenced virus, in contact with each other. Hunted and sold in markets and restaurants. Vulnerable on an inferred decline of more than 30% from exploitation. The shading is the whole island because the assessment lists one country; the bat is on the coastal plain and the high plateau, and the blanks in its record may be blanks in the looking.'},
 {id:'pruf', name:'Pteropus rufus', common:'Madagascan flying fox', g:'oth', iucn:'Vulnerable',
  countries:['Madagascar'],
  src:'IUCN Red List, assessed 5 January 2026, published 2026 (Vulnerable, A2acd and B2ab(iii,iv,v)): countries of occurrence, native and extant, Madagascar only. Virus records in the note: Iehl\u00e9 et al. 2007, Emerg Infect Dis 13(1):159-61 (PMID 17370536), read in full at PMC2725826; Brook et al. 2019, J Anim Ecol 88(7):1001-1016 (PMID 30908623), which carries a 2022 corrigendum',
  note:'Madagascar\u2019s only flying fox, and the species the 2003\u201305 survey sampled hardest and found least in: 8 of 349 sera reacted, 2.3%, against 19.2% in the highland fruit bat. One of those eight did neutralise Hendra virus, at a titre of 1:160, and Tioman virus with it. A later longitudinal study adds antibody to Ebola-related filoviruses in this species, which is exposure and not virus: no filovirus has ever been found in a Malagasy bat, and antibody assays for filoviruses cross-react. It roosts in tall trees in colonies conspicuous enough to be easy to hunt, and the Red List reassessed it in January 2026 as Vulnerable on a decline above 30% from hunting and roost loss, adding the criterion that its occupied area is itself contracting. It is absent from the central highlands, which a one-country layer cannot show.'},
 {id:'rmad', name:'Rousettus madagascariensis', common:'Madagascan rousette', g:'oth', iucn:'Vulnerable',
  countries:['Madagascar'],
  src:'IUCN Red List, assessed 31 August 2018, published 2019 (Vulnerable, A2d): countries of occurrence, native and extant, Madagascar only. Virus records in the note: Iehl\u00e9 et al. 2007, Emerg Infect Dis 13(1):159-61 (PMID 17370536); Brook et al. 2019, J Anim Ecol 88(7):1001-1016 (PMID 30908623)',
  note:'The species this map shaded by mistake for months. The Egyptian rousette layer used to include Madagascar, and the rousette on Madagascar is this bat instead \u2014 a different species, which the Marburg work has never touched. Its own virus record is thin, and is worth reading as thin: the 2003\u201305 survey tested five of them and one reacted, to Tioman virus rather than to a henipavirus, and a later longitudinal study reports Hendra-related, Cedar-related and Ebola-related antibody in the species. All of it is serology. A cave bat that shares roosts with the Madagascan fruit bat, which is one route by which a virus in one could reach the other, and which is also why it is hunted the way it is: a colony in a cave can be taken at once. Vulnerable on exploitation. Shaded as the whole island on one country\u2019s worth of assessment.'}
];

/* An unmatched country name shades nothing and says nothing about it, which is how a range can
 * look plausible on screen and be missing a third of its countries. Fail the build instead. */
(function(){
  /* ../ in the GitHub repo (page at the root, this file in build/), ../site/ in the old build
   * tree, ./ in the flat mirror under /mnt/project-files/batmap/ */
  var geo = null, tried = ['../countries.json','../site/countries.json','./countries.json'];
  for(var i=0;i<tried.length && !geo;i++){ try { geo = require(tried[i]); } catch(e){} }
  if(!geo) throw new Error('countries.json not found; looked in '+tried.join(' and '));
  var known = {};
  geo.features.forEach(function(f){ known[f.properties.name] = true; });
  var bad = [];
  species.forEach(function(sp){
    sp.countries.forEach(function(c){ if(!known[c]) bad.push(sp.id + ': ' + c); });
  });
  if(bad.length) throw new Error('species range names not in countries.json:\n  ' + bad.join('\n  '));
})();

/* =============================== MIGRATION =============================== */
const migration = [
 {id:'mig-kasanka', name:'Eidolon helvum — Kasanka convergence', g:'lys', flow:'in',
  note:'Up to ten million straw-coloured fruit bats converge on Kasanka National Park, Zambia, each October to December, drawn from colonies across central and West Africa. These arrows are directional sketches, not tracked routes. The study behind them matched monthly colony counts from across the species\u2019 African range against satellite measurements of vegetation green-up and found that peak colony size falls closest to the peak rate of green-up — the bats follow the flush of new fruit rather than a fixed corridor, so no single line is the route. Individuals of this species have been GPS-tagged, twenty of them at Kasanka itself, but the loggers weighed about 21 g on a 280 g bat, which is over the recommended limit for females, and they resolved nightly foraging and the start of migration rather than the long legs between countries. The paths drawn here pass through the Congo Basin forests where Ebola and Marburg spillovers cluster. Arrows point one way because the mapped movement is the October-to-December convergence; the bats disperse again afterwards.',
  src:'Hurme et al. 2022, Functional Ecology 36(8):2043–2055 (green-wave timing, colony counts); Calderón-Capote et al. 2020, R Soc Open Sci 7:200274 (GPS tracking at four colonies including Kasanka)',
  paths:[[[-1.0,6.0],[12.0,0.0],[22.0,-6.0],[30.24,-12.58]],
         [[15.3,-4.3],[23.0,-8.0],[30.24,-12.58]],
         [[30.0,2.0],[31.0,-5.0],[30.24,-12.58]],
         [[9.0,4.0],[18.0,-4.0],[30.24,-12.58]],
         [[-13.0,10.0],[0.0,5.0],[15.0,-3.0],[30.24,-12.58]]]},
 {id:'mig-pvam', name:'Pteropus vampyrus — regional movements', g:'niv', flow:'both',
  note:'Seven adult male large flying foxes, satellite-tagged in Peninsular Malaysia, moved hundreds of kilometres between roosts within a year and crossed into Thailand and Sumatra, flying as much as 60 km in a night. Arrows point both ways: these are repeated back-and-forth movements between roosts, not a one-way migration. Because the reservoir is one connected population, Nipah control measures taken in a single country cannot contain it. The species also lives in Borneo and the Philippines, which the range shading shows, but no bat in this study was tracked across the South China Sea, so no arrow is drawn there. Seven males is a small sample: treat the three paths as the shape of the movement, not its full extent.',
  src:'Epstein et al. 2009, J Appl Ecol 46(5):991–1002',
  paths:[[[100.3,13.7],[101.7,6.5],[101.9,2.7],[101.4,0.5],[100.4,-0.9]],
         [[101.4,0.5],[104.0,-2.0],[105.5,-5.4]]]},
 {id:'mig-pmed', name:'Pteropus medius — Nipah belt roost network', g:'niv', flow:'both',
  note:'Indian flying foxes shuttle between village roosts across Bangladesh, though their individual ranges are smaller than those of other Pteropus species. Nipah transmission runs throughout the country and throughout the year; what makes human outbreaks sporadic is that the epizootics in bats are local and multiannual, rising after multi-year declines in colony immunity as bats are replaced and individual antibodies wane. Spillover risk therefore spikes when one of those waves coincides with the December-to-March date palm sap harvest. A Malaysia-clade Nipah strain found in eastern Bangladesh, together with the movement data, points to connectivity with bats further east. Arrows point both ways — bats shuttle between these roosts rather than migrating along a route.',
  src:'Epstein et al. 2020, PNAS 117(46):29190–29201 (project file)',
  paths:[[[88.6,23.8],[89.6,23.8],[89.8,23.6],[90.4,23.8],[89.9,24.3],[88.9,24.8]],
         [[89.8,23.6],[88.4,26.7]],
         [[88.9,24.8],[88.6,25.6],[89.2,25.7]]]},
 {id:'mig-raeg', name:'Rousettus aegyptiacus — cave network, Rift Valley', g:'mbg', flow:'both',
  note:'Egyptian rousettes are not long-distance migrants, but they do move between cave roosts, and that movement links the Marburg outbreak sites along the East African and Albertine Rifts: Kitum Cave in Kenya, Kitaka mine and Python Cave in Uganda, and the Kagera and Kigali areas. The direct evidence is two marked bats. A numbered collar put on an adult female at Kitaka turned up at Python Cave, 50 linear kilometres away, three months later; a bat marked as a juvenile male at Kitaka was recaught there as an adult 15 months on. Marked bats in South Africa have moved 32 km between roosts, and one female relocated 500 km. Viruses from the two Ugandan sites are closely related to sequences from Gabon and from the 1975 Zimbabwe case, which argues for one continent-spanning population rather than isolated colonies. The arrows beyond the Kitaka–Python pair are inference from that argument and from where outbreaks have happened, not tracked routes. The same study found Marburg surging in six-month-old juveniles twice a year, and 83% of spillovers traced directly to nature (54 of 65) fell inside those windows.',
  src:'Amman et al. 2012, PLoS Pathog 8(10):e1002877',
  paths:[[[34.55,1.14],[32.0,0.6],[30.48,0.19],[30.06,-1.94],[31.81,-1.33]],
         [[30.48,0.19],[29.5,3.17]]]}
];

/* ============================== FOREST / CONTEXT ============================== */
/* Forest loss is now a real per-year series pulled from the Global Forest Watch data API
 * (see forest.js). The hand-written per-country entries below survive as ANNOTATION only —
 * they carry the 2025 narrative that the numbers alone do not. The shading comes from the
 * series, not from `dir`. */
const FOREST = require('./forest.js');
const forest = {
  metric:FOREST.metric, from:FOREST.from, to:FOREST.to, series:FOREST.series,
  note:FOREST.note,
  src:FOREST.src,
  global:'Tropical primary forest loss fell 36% in 2025 to 4.3 million hectares, but remains 46% higher than a decade ago.',
  countries:{
    'Dem. Rep. Congo':{dir:'down',pct:-5,label:'Down 5% on 2024, but still the third-highest tropical primary forest loss in the world (0.5% of what remains). Non-fire loss was the highest on record. This is also the centre of the ongoing Bundibugyo epidemic.'},
    'Indonesia':{dir:'up',pct:14,label:'Up 14% on 2024; UMD primary forest loss up 17%, with 410,000 ha of natural forest lost. Still below the mid-2010s peaks. Core Pteropus vampyrus range.'},
    'Cameroon':{dir:'up',pct:null,label:'Highest primary forest loss on record in 2025.'},
    'Laos':{dir:'down',pct:-31,label:'Down 31% on 2024, but still in the global top ten. The karst caves sampled for BANAL-52 sit in this landscape.'},
    'Malaysia':{dir:'flat',pct:null,label:'Loss remained low in 2025, though the country has lost nearly a fifth of its primary rainforest since 2001 — much of it the orchard-and-piggery mosaic that produced Nipah.'},
    'Congo':{dir:'down',pct:null,label:'Low loss in 2025 after a fire-driven surge in 2024.'}
  }
};

/* ======================= SPILLOVER ROUTE CLASSIFICATION =======================
 * `route` is free prose written per event — 36 distinct strings, most of them
 * singletons — so it reads well in a tooltip but cannot be filtered on directly.
 * This maps each one, explicitly and by exact string, onto a small set of classes
 * describing the human activity that produced the contact. The map is explicit
 * rather than pattern-matched so that a new route string from the refresh task
 * FAILS THE BUILD instead of quietly landing in "unknown" — see the throw below.
 * Only human events are classified; reservoir detections have no route, and the
 * two context markers are not spillover events. */
const ROUTES = [
  {id:'sap',   label:'Date palm sap'},
  {id:'meat',  label:'Hunting &amp; butchering'},
  {id:'farm',  label:'Farmed or traded animals'},
  {id:'cave',  label:'Caves &amp; mines'},
  {id:'direct',label:'Direct bat contact'},
  {id:'lab',   label:'Laboratory accident'},
  {id:'onward',label:'Imported or hospital spread'},
  {id:'relapse',label:'Resurgence from a survivor'},
  {id:'unk',   label:'Unknown or unconfirmed'}
];
const ROUTE_CLASS = {
  'Date palm sap': 'sap',

  'Bushmeat / wildlife contact, then person-to-person': 'meat',
  'Bat hunting': 'meat',

  'Bats → intensive pig farms → humans': 'farm',
  'Bats roosting near pig farms → pigs': 'farm',
  'Bats → masked palm civets in live-animal markets → humans': 'farm',
  'Pigs imported from Malaysia': 'farm',
  'Horses — slaughter and eating horse meat': 'farm',
  'Infected horses; close contact with their secretions': 'farm',
  'Infected macaques and, later, pigs': 'farm',
  'Dromedary camels; bat ancestry': 'farm',
  'Monkeys imported from Uganda': 'farm',

  'Cave exposure': 'cave',
  'Tourist cave visit': 'cave',
  'Mining': 'cave',
  'Probable mine exposure; hospital amplification': 'cave',
  'Bat scratch on the face while caving': 'cave',

  'Bat bite': 'direct',
  'Bat scratch': 'direct',
  'Vampire bat bites': 'direct',
  'Probable bat contact at a hollow tree, then person-to-person': 'direct',
  'Bat struck her face at a campsite': 'direct',
  'Insectivorous bat bite or scratch': 'direct',
  'Occupational bat and rodent contact': 'direct',
  'Laboratory exposure after bat sampling': 'lab',   /* was 'direct' until 2026-12-26: a lab
                                                      * accident is not direct bat contact */
  'Laboratory accident': 'lab',
  'Bat-associated arthropods': 'direct',
  'Probable bat contact or contaminated environment': 'direct',

  'Imported': 'onward',
  'Imported from DRC, then local transmission': 'onward',
  'Imported case from DRC via Uganda, then local transmission': 'onward',
  'Single imported case, then hospital transmission': 'onward',
  'Nosocomial': 'onward',
  'Unconfirmed; nosocomial spread': 'onward',
  'Unknown; hospital amplification': 'onward',
  'Unknown index exposure, then sustained person-to-person': 'onward',
  'Single superspreading event': 'onward',
  'Spread across the border from Guinea, then sustained person-to-person': 'onward',
  'Imported by air traveller, then local transmission': 'onward',
  'Imported by road from Guinea, then local transmission': 'onward',
  'Imported by road from Guinea; no onward transmission': 'onward',
  "Resurgence from a survivor's persistent infection": 'relapse',

  'Unknown': 'unk',
  'Unknown; recent travel in Zimbabwe': 'unk',
  'Presumed animal spillover; index exposure never established': 'unk',
  'Confirmed animal spillover; the specific exposure was never established': 'unk',
  'Unknown; the first cases worked in a cotton factory': 'unk',
  'Unknown index exposure; amplified by contaminated needles in a mission hospital': 'unk',
  'Unconfirmed': 'unk',
  'Unconfirmed, bat contact suspected': 'unk',
  'Unconfirmed; raw palm toddy suspected, then suspected hospital spread': 'unk',
  'Disputed; bat sarbecovirus ancestry with possible intermediate host': 'unk',
  'Probable shrew contact, farming': 'unk',
  'Unknown; cats and shrews implicated': 'unk'
};
const unmapped = [];
E.forEach(function(e){
  if(e.type !== 'human') return;
  var c = ROUTE_CLASS[e.route];
  if(!c){ unmapped.push(e.id + ': ' + JSON.stringify(e.route)); return; }
  e.rt = c;
});
if(unmapped.length){
  throw new Error('Unclassified spillover route(s) — add them to ROUTE_CLASS:\n  ' +
                  unmapped.join('\n  '));
}


/* Events the generated tables left without an explanation. Everything here comes from CDC's
 * own outbreak histories or from figures already in the record; where CDC states no index
 * exposure, the note says so rather than filling the gap. */
[
 [
  "niv-in-2025b",
  "A single fatal case with no onward transmission. Kerala's pattern has shifted: the 2018 and 2023 outbreaks were hospital-amplified clusters, while 2024 and 2025 produced six separate one-case events across Malappuram and Palakkad, each contained by contact tracing."
 ],
 [
  "niv-in-2025d",
  "One of two single Nipah cases in Palakkad district within a month of each other, with no established link between them and no onward transmission from either."
 ],
 [
  "mbg-ug-2012",
  "Cases across four districts of south-western Uganda, picked up when a cluster in Ibanda was investigated and traced out to Kabale, Mbarara and Kampala. CDC's history records no established index exposure."
 ],
 [
  "ebo-cd-1977",
  "A single fatal case at Tandala, found only in retrospect. CDC records no link to the Yambuku outbreak of the year before."
 ],
 [
  "ebo-ga-1994",
  "Began in the gold-mining camps of the upper Ivindo basin, where men lived and worked in cleared forest — the first of three Gabonese outbreaks in three years, and the reason mining sits alongside caves as a spillover setting on this map."
 ],
 [
  "ebo-ga-1996b",
  "The first case was a hunter living in a logging camp, and dead chimpanzees were found in the surrounding forest. This outbreak also exported a case to Johannesburg, where a doctor who had treated patients in Gabon infected the nurse who cared for him."
 ],
 [
  "ebo-cg-2001",
  "The first outbreak reported in the Republic of the Congo, on the Gabon border and continuous in time and place with the Gabonese outbreak plotted beside it. CDC links it to hunting and wildlife contact."
 ],
 [
  "ebo-cg-2003b",
  "A second outbreak in Mbomo district in the same year, months after the January–April one had been declared over. 83% of those infected died."
 ],
 [
  "ebo-sd-2004",
  "A small outbreak in Yambio County. CDC notes that some cases first counted here turned out to be measles — a recurring problem for filovirus counts in the region, and a reason to read small historical figures as approximate."
 ],
 [
  "ebo-cg-2005",
  "Two hunters were the index patients. Ten of the twelve people infected died, among the highest case fatality recorded for any Ebola outbreak."
 ],
 [
  "ebo-cd-2008",
  "A second outbreak in the same two Kasai Occidental towns a year after the 264-case outbreak of 2007, with no link established between them."
 ],
 [
  "ebo-ug-2011",
  "A single fatal case, diagnosed fast enough that no further cases followed. The same district reported another Sudan virus cluster eighteen months later."
 ],
 [
  "ebo-ug-2012a",
  "Eleven confirmed cases in Kibaale District, one of two separate Sudan virus events in Uganda that year."
 ],
 [
  "ebo-cd-2012",
  "Only the second Bundibugyo virus outbreak ever recorded, five years after the first and the first outside Uganda. CDC records no link to the Sudan virus outbreaks running in Uganda at the same time. Until 2026 this remained the largest Bundibugyo outbreak on record."
 ],
 [
  "ebo-ug-2012b",
  "Six confirmed cases across three districts, the second Sudan virus event in Uganda that year and the second in Luwero District within eighteen months."
 ],
 [
  "ebo-ml-2014",
  "Imported from Guinea by road and contained, but not before six of the eight people infected died. One of five countries outside the three worst-hit that recorded cases in the 2013–16 epidemic."
 ],
 [
  "ebo-sn-2014",
  "One imported case in a traveller arriving from Guinea, with no onward transmission and no deaths — the cleanest containment of any importation in the 2013–16 epidemic."
 ],
 [
  "ebo-cd-2017",
  "A small outbreak in a remote part of Bas-Uélé, declared over in July. Unconnected to the West African epidemic, and the last DRC outbreak before the Équateur and North Kivu outbreaks of 2018."
 ],
 [
  "ebo-cd-2021a",
  "CDC attributes this outbreak to virus persisting in a survivor of the 2018–20 North Kivu epidemic rather than to a new spillover from wildlife, which is why it carries the resurgence route rather than a spillover one. Three of the 2021 outbreaks — this one, Beni later that year, and N'Zérékoré in Guinea — were traced the same way."
 ],
 [
  "ebo-cd-2021b",
  "The second North Kivu resurgence of 2021, also attributed to persistent infection in a survivor rather than a fresh spillover. Nine of the eleven people infected died."
 ],
 [
  "ebo-cd-2020",
  "DRC's eleventh outbreak, running in Équateur while the far larger North Kivu epidemic 1,000 km to the east was being brought to an end. CDC describes it as mostly a new spillover followed by person-to-person spread, but does not record the specific exposure."
 ],
 [
  "ebo-cd-2022a",
  "Sequencing showed a fresh animal-to-human spillover rather than a continuation of the 2020 outbreak in the same city. All five people infected died."
 ],
 [
  "ebo-cd-2022b",
  "A single fatal case in Beni. CDC's history records no source for it. Beni sits inside the footprint of the 2018–20 epidemic and of the Biena and Beni resurgences of 2021, so a fresh spillover and a survivor resurgence are both plausible and neither was established."
 ]
].forEach(function(o){
  var e = E.filter(function(x){ return x.id === o[0]; })[0];
  if(!e) throw new Error('note override targets a missing event: ' + o[0]);
  if(e.note) throw new Error('note override would overwrite an existing note: ' + o[0]);
  e.note = o[1];
});

/* ============================ SEASONALITY (computed) ============================
 * Predictive content has to be earned. This block derives, from the map's own dated human
 * outbreaks, whether a virus in a country has any month-of-onset pattern at all — and says
 * so plainly where it does not. It is recomputed on every build, so it can never drift from
 * the events it describes, and nothing here is asserted by hand.
 *
 * Two exclusions, each for a stated reason:
 *   - A record whose start is January and end December of the same year carries no real
 *     month; it is a year padded out to look like one. Seven of those.
 *   - One epidemic split across provinces is ONE spillover, not eight. Counting the 2026
 *     DR Congo provinces separately put nine Ebola onsets in May and made DR Congo read as
 *     seasonal at p = 0.0007. Collapsed to one, p = 0.10. That near-miss is why this exists:
 *     it is the same defect as the route defaults, one step further downstream.
 *
 * Test: Rayleigh, for a single preferred direction on the month circle; p by Zar's
 * approximation. A window is reported only at n >= 8 AND p < 0.01, and is the shortest run
 * of consecutive months holding at least 80% of that country's outbreaks.
 */
function seasonality(events){
  var monthOf = function(e){
    var s = e.start || '';
    if (s.length >= 7 && s[4] === '-') { var m = +s.slice(5,7); if (m >= 1 && m <= 12) return m; }
    return null;
  };
  var yearOnly = function(e){
    return /-01$/.test(e.start || '') && /-12$/.test(e.end || '') &&
           (e.start || '').slice(0,4) === (e.end || '').slice(0,4);
  };
  /* ids like ebo-cd-2026-ituri share the stem ebo-cd-2026: one epidemic, many provinces */
  var stemOf = function(id){ var m = /^(.*-\d{4})-[a-z]+$/.exec(id); return m ? m[1] : null; };
  var seenStem = {};
  var rows = [];
  events.forEach(function(e){
    if (e.type !== 'human') return;
    var m = monthOf(e); if (m === null) return;
    if (yearOnly(e)) return;
    var stem = stemOf(e.id);
    if (stem) { if (seenStem[stem]) return; seenStem[stem] = 1; }
    rows.push({ g: e.g, country: e.country, m: m,
                v: String(e.p).replace(/\s*\((?:in bats|in horses|antibodies only)\)\s*$/, '').trim() });
  });

  var rayleigh = function(months){
    var n = months.length, C = 0, S = 0;
    months.forEach(function(m){
      var th = 2 * Math.PI * (m - 0.5) / 12;
      C += Math.cos(th); S += Math.sin(th);
    });
    var R = Math.sqrt(C*C + S*S) / n, Z = n * R * R;
    var p = Math.exp(-Z) * (1 + (2*Z - Z*Z) / (4*n)
          - (24*Z - 132*Z*Z + 76*Z*Z*Z - 9*Z*Z*Z*Z) / (288*n*n));
    return { n: n, R: R, p: Math.max(0, Math.min(1, p)) };
  };
  /* shortest run of consecutive months holding >= 80% of the outbreaks */
  var tightestWindow = function(hist, n){
    var need = 0.8 * n, best = null;
    for (var L = 1; L <= 12 && !best; L++) {
      for (var s = 0; s < 12; s++) {
        var k = 0; for (var j = 0; j < L; j++) k += hist[(s + j) % 12];
        if (k >= need && (!best || k > best.count)) best = { start: s + 1, len: L, count: k };
      }
    }
    return best;
  };

  var buckets = {}, bucketViruses = {};
  rows.forEach(function(r){
    [r.g + '\u0000' + r.country, r.g + '\u0000*'].forEach(function(key){
      (buckets[key] = buckets[key] || []).push(r.m);
      (bucketViruses[key] = bucketViruses[key] || {})[r.v] =
        (bucketViruses[key][r.v] || 0) + 1;
    });
  });

  var out = [];
  Object.keys(buckets).sort().forEach(function(key){
    var months = buckets[key], n = months.length;
    if (n < 8) return;
    var parts = key.split('\u0000');
    var hist = []; for (var i = 1; i <= 12; i++) hist.push(months.filter(function(m){ return m === i; }).length);
    var st = rayleigh(months);
    var sig = st.p < 0.01;
    var w = sig ? tightestWindow(hist, n) : null;
    out.push({
      g: parts[0],
      country: parts[1] === '*' ? null : parts[1],
      n: n,
      /* every human event in this scope at build time, exclusions included. The page compares it
       * with the live event set so it can say when a refresh has moved past these figures. */
      seen: events.filter(function(e){
        return e.type === 'human' && e.g === parts[0] &&
               (parts[1] === '*' || e.country === parts[1]); }).length,
      hist: hist,
      R: Math.round(st.R * 1000) / 1000,
      p: st.p,
      seasonal: sig,
      /* Which viruses this row is made of. A group is not a virus: `niv` holds Nipah and
       * Hendra, whose spillover seasons are in opposite hemispheres. */
      viruses: Object.keys(bucketViruses[key]).sort(),
      window: w ? { start: w.start, len: w.len, count: w.count } : null
    });
  });
  /* A group-level row pools countries that may not behave alike. Name which tested
   * countries under it carry the signal and which were tested and did not, so the page
   * can never present a pooled window as if it held everywhere. */
  out.forEach(function(r){
    if (r.country !== null) return;
    var kids = out.filter(function(k){ return k.g === r.g && k.country !== null; });
    r.from    = kids.filter(function(k){ return  k.seasonal; }).map(function(k){ return k.country; });
    r.notFrom = kids.filter(function(k){ return !k.seasonal; }).map(function(k){ return k.country; });
    /* And which VIRUSES carry it. Added 2026-12-26 with Hendra. The pooled `niv` row is
     * Bangladesh's Nipah pattern, December to May; Hendra's incidents cluster in the southern
     * winter, the opposite half of the year. Australia has 5 dated Hendra outbreaks, under the
     * minimum of 8, so without this the page would have fallen back to the pooled row and told
     * an Australian reader that the season here runs December to May. A pooled window may only
     * be offered to a country whose own virus is one that supplies the signal. */
    r.fromViruses = kids.filter(function(k){ return k.seasonal; })
                        .reduce(function(acc, k){
                          (k.viruses || []).forEach(function(v){
                            if (acc.indexOf(v) < 0) acc.push(v); });
                          return acc; }, []).sort();
  });
  return {
    rows: out,
    minN: 8,
    alpha: 0.01,
    share: 0.8,
    method: 'Rayleigh test for a single preferred month, on this map’s own dated human outbreaks. ' +
            'Year-only records are excluded, and one epidemic split across provinces counts once. ' +
            'A window is the shortest run of consecutive months holding at least 80% of that ' +
            'country’s outbreaks, shown only where n ≥ 8 and p < 0.01.'
  };
}
/* ============================ WATCHLIST (computed) ============================
 * Tier two of reading this map forward: the countries that carry a virus in their bats and
 * have never recorded a human case of it. That gap is only meaningful where BOTH layers are
 * known to be complete, so this is restricted to the three groups where they are.
 *
 * Nipah, Marburg and Ebola/Bombali: human records complete against CDC's outbreak histories,
 * reservoir detections swept against PubMed on 16 Dec 2026.
 * NOT lyssaviruses or coronaviruses, for two separate reasons. The coronavirus detections are
 * landmarks and cannot be made complete, so an unmarked country there means nobody published,
 * not that the virus is absent. And for both groups "no human case on this map" would be read
 * as "no human case", which for rabies and for coronaviruses is wildly false — the map carries
 * only the handful of human cases traced to a bat virus of that group.
 *
 * Ranked on recent primary-forest loss because that is the one encroachment series the map has
 * at country level. It is a sort key, not a risk score, and nothing here combines columns.
 */
var WATCH_GROUPS = ['niv', 'mbg', 'ebo'];
/* Events plotted where the case was FOUND, not where the person was exposed. The nearest-case
 * distance is a straight line between two plotted points, so when one of these is the nearest the
 * distance overstates how far the virus really was, and the page has to say so. Curated rather
 * than pattern-matched out of the `place` prose, which would misfire silently. */
var PLOTTED_AT_DIAGNOSIS = {
  'mbg-za-1975': 'the person was exposed in Zimbabwe and diagnosed in Johannesburg',
  'ebo-za-1996': 'the person was exposed in Gabon and diagnosed in Johannesburg',
  'ebo-ke-2026': 'the cluster was imported from Uganda',
  'ebo-ng-2026': 'a single case flown in for treatment',
  'ebo-sn-2014': 'a single case who travelled from Guinea',
  'ebo-ml-2014': 'both introductions travelled from Guinea',
  'oth-ug-2012': 'exposure was in South Sudan as well as Uganda'
};
function watchlist(events, forest){
  var R = 6371, rad = function(x){ return x * Math.PI / 180; };
  function km(a, b){
    var dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
    var h = Math.pow(Math.sin(dLat/2), 2) +
            Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.pow(Math.sin(dLon/2), 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  /* reservoir rows are named "<virus> (in bats)"; strip it to compare with the human layer */
  /* Strip BOTH suffixes the dataset uses. `(antibodies only)` is a real value in the
   * lyssavirus group; left unstripped, an antibody-only record in a watch group would be
   * matched under a virus name no human event carries, and `neverHuman` would come out true
   * for a virus that has killed hundreds. Latent until something adds such a record. */
  var virusOf = function(e){
    return String(e.p).replace(/\s*\((?:in bats|in horses|antibodies only)\)\s*$/, '').trim();
  };
  var humanCountry = {}, humanOfVirus = {};
  events.forEach(function(e){
    if (e.type !== 'human') return;
    humanCountry[e.g + '\u0000' + e.country] = 1;
    (humanOfVirus[virusOf(e)] = humanOfVirus[virusOf(e)] || []).push(e);
  });
  var byKey = {};
  events.forEach(function(e){
    if (e.type !== 'reservoir') return;
    if (WATCH_GROUPS.indexOf(e.g) < 0) return;
    /* ANTIBODY IS NOT A DETECTION, and this list says "a published detection of this virus in
     * bats" in so many words. An `(antibodies only)` record is cross-reactive serology: exposure
     * to something in the family, with no sequence and no isolate. Letting one through would put
     * a row on the page claiming a virus is in a country's bats when what is published is that
     * its bats have met something related. Latent until 29 Dec 2026, when `ebo-mg-res` became the
     * first antibody-only record in a watch group; the suffix strip below handles the virus NAME,
     * which is a different bug and still needed. */
    if (/\(antibodies only\)\s*$/.test(String(e.p))) return;
    if (humanCountry[e.g + '\u0000' + e.country]) return;
    (byKey[e.g + '\u0000' + e.country] = byKey[e.g + '\u0000' + e.country] || []).push(e);
  });
  var mean = function(a){ return a.reduce(function(x,y){ return x+y; }, 0) / a.length; };
  var rows = Object.keys(byKey).map(function(key){
    var dets = byKey[key], g = key.split('\u0000')[0], country = key.split('\u0000')[1];
    var virus = virusOf(dets[0]);
    var ser = forest.series[country] || null, fl = null;
    if (ser && ser.length >= 15){
      var recent = mean(ser.slice(-5)), early = mean(ser.slice(0, 10));
      fl = { recent: Math.round(recent), early: Math.round(early),
             ratio: early > 0 ? Math.round(100 * recent / early) / 100 : null,
             total: ser.reduce(function(x,y){ return x+y; }, 0),
             from: forest.from, to: forest.to };
    }
    /* nearest recorded human case of this same virus, measured from the detection itself */
    var near = null, peers = humanOfVirus[virus] || [];
    dets.forEach(function(dt){
      peers.forEach(function(e){
        var dd = km(dt, e);
        if (!near || dd < near.km)
          near = { km: Math.round(dd), country: e.country, place: e.place,
                   year: String(e.start || '').slice(0, 4), id: e.id,
                   diagnosedElsewhere: PLOTTED_AT_DIAGNOSIS[e.id] || null };
      });
    });
    return {
      g: g, country: country, virus: virus,
      /* a virus never recorded in a person anywhere is a different kind of entry, and the page
       * must not let it read as a near miss */
      neverHuman: peers.length === 0,
      dets: dets.map(function(e){ return e.id; }),
      host: dets[0].host || null,
      since: String(dets[0].start || '').slice(0, 4),
      forest: fl, nearest: near
    };
  });
  rows.sort(function(a, b){
    var ar = a.forest ? a.forest.recent : -1, br = b.forest ? b.forest.recent : -1;
    return br - ar || a.country.localeCompare(b.country);
  });
  return { rows: rows, groups: WATCH_GROUPS,
    note: 'Countries with a published detection of this virus in bats and no human case of it on '+
          'record. Limited to the three groups whose human and reservoir layers have both been '+
          'checked for completeness. Ordered by mean annual primary-forest loss over the last five '+
          'years, which is a sort key and not a risk score.' };
}
var watch = watchlist(E, forest);
console.log('watchlist   :', watch.rows.length, 'rows |',
  watch.rows.map(function(r){ return r.country+' '+r.g+(r.neverHuman?'*':''); }).join(', '));

/* ===================== SURVEILLANCE: where anyone has LOOKED =====================
 * The watchlist says where a virus IS. This says where anyone has looked for it. Without it a
 * country with no detection reads as a country with no virus, and most of them are countries
 * nobody has ever sampled. Added 17 Dec 2026 at Trey's request.
 *
 * Keyed by (country, VIRUS) and never by group: the `ebo` group holds Ebola virus (many human
 * outbreaks, never once isolated from a bat) beside Bombali virus (bat detections, never seen
 * in a person), so a group-level cell would mean nothing.
 *
 * Five states. Four were not enough once the Philippines and Congo turned up:
 *   detected   virus RNA or an isolate from a bat there   -- DERIVED from the events array
 *   serologic  antibody only, no RNA and no isolate       -- curated
 *   surveyed   a published survey looked for that virus in that country's bats and found none
 *   pooled     bats were sampled, but the paper reports the result for two countries together,
 *              so nothing can be said about this one alone
 *   unknown    no published survey found
 *
 * ONLY `detected` is derived. The rest are curated, because "somebody looked and found nothing"
 * exists one paper at a time and no agency tabulates it. So `unknown` means "no survey found by
 * the sweep of 17 December 2026", NOT "no survey exists". The page must say it in those words. */

/* Which of the map's range layers bound each virus's universe. These are the map's own IUCN
 * country lists, so this inherits their gaps -- above all, the map has NO range layer for
 * Pteropus lylei or P. hypomelanus, which is why Cambodia, China and Thailand carry Nipah
 * detections from outside this universe. Named on the page. Do not quietly widen it instead. */
var SURV_UNIVERSE = {
  'Nipah virus':      ['pmed', 'pvam'],
  'Hendra virus':     ['palc', 'pcon', 'ppol'],
  /* THE AFRICAN AND MALAGASY HENIPAVIRUSES, added 1 Jan 2027, and the one row in this table
   * that is keyed to a genus rather than a named virus. The reason is a property of the
   * literature, not a convenience: these surveys test for the GENUS, with cross-reactive Nipah,
   * Hendra and Ghana virus glycoprotein panels, because almost nothing here has been isolated.
   * Asking "has anyone looked for a henipavirus in this country's fruit bats?" is therefore the
   * question the papers actually answer, and it is the same question in every one of them. That
   * is what makes this different from the `ebo` group, where a group-level cell would average
   * Ebola virus (31 human outbreaks, never found in a bat) against Bombali virus (bat detections
   * in five countries, never seen in a person) into nonsense.
   * All three Malagasy ranges are here, INCLUDING `edup`, which is deliberately absent from the
   * Ebola universe: for filoviruses all 314 E. dupreanum assayed were seronegative, whereas for
   * henipaviruses that species carries both the highest antibody rate Iehle found (14 of 73) and
   * the Angavokely virus genome. The evidence decides the universe, species by species and virus
   * by virus; membership of one is never inherited from another. */
  'Henipaviruses':    ['ehel', 'edup', 'pruf', 'rmad'],
  'Marburg virus':    ['raeg'],
  'Bombali virus':    ['mcon'],
  /* `pruf` and `rmad` joined the Ebola universe on 30 Dec 2026, and the reason is a symmetry
   * already in this table: `ehel` is here on ANTIBODY ALONE -- Ebola virus has never been
   * isolated or sequenced from any bat, as this virus's own note says -- so the two Malagasy
   * species with published anti-EBOV-Gp antibody qualify by exactly the standard that put
   * E. helvum here. All three Malagasy ranges list Madagascar and nothing else, so this adds ONE
   * cell, and that cell is filled rather than blank: the Europe problem (95 cells, 94 of them
   * false blanks) cannot arise from a one-country range.
   * `edup` is deliberately NOT here. All 314 of them assayed seronegative to both filovirus
   * antigens, so it has no antibody basis, and adding it would change no cell while asserting
   * something the data contradict. Marburg is NOT given these ranges either, though the same
   * survey tested MARV-Gp on the same bats and found nothing: `raeg` is in the Marburg universe
   * because Marburg has been ISOLATED from it, and no Malagasy bat meets that standard. The
   * Marburg zero is carried in the Madagascar Ebola cell's result instead, where it is evidence
   * about one survey rather than a claim about a reservoir. Sudan virus was not tested. */
  'Ebola virus (Zaire)': ['mcon', 'ehel', 'pruf', 'rmad'],
  'Sudan virus':      ['mcon', 'ehel']
};
/* EUROPE'S BAT LYSSAVIRUSES ARE DELIBERATELY NOT IN THIS UNIVERSE, and the reason matters more
 * than the omission. The serotine and Daubenton's bat ranges arrived on this map with the global
 * expansion, so adding European bat lyssavirus 1 and 2 here would create about 95 new cells. One
 * of them -- the United Kingdom, for EBLV-2 -- would be `detected`, and roughly 94 would come
 * back `no published survey found`. That would be false in substance: Europe's reference
 * laboratory reports bat rabies in FIFTEEN countries, with five of them holding over 90% of more
 * than 1,100 positive bats. It does not publish those figures country by country, and this layer
 * is country by country, so the honest state of this virus cannot be rendered in these cells
 * from the sources available. It is carried instead as one Europe-wide context record,
 * `lys-eu-bats`. Adding it here with 94 blanks would turn the best-surveyed bat region on earth
 * into the emptiest-looking part of a layer whose entire purpose is to stop exactly that reading.
 * To add it properly, find per-country bat rabies counts -- national veterinary reports, or the
 * bulletin's own query interface if it can be reached -- and write a row for each. */

/* A virus whose global state is "looked everywhere, found nothing" needs saying once, at the
 * virus level, or every country cell reads as a local gap when the gap is universal. */
var SURV_VIRUS_NOTE = {
  'Ebola virus (Zaire)':
    'Ebola virus has never been isolated from a bat, anywhere, and no bat has ever yielded its '+
    'genome. Every bat record of it is an antibody, and antibody assays for filoviruses '+
    'cross-react. So no country in this layer can be "detected" for this virus, and that is a '+
    'fact '+
    'about the virus rather than about any country’s surveillance. Madagascar’s cell was added on '+
    '30 December 2026, after the sweep date below, and brought with it the only published zero for '+
    'MARBURG in Malagasy bats — read it there, because Marburg’s own cells cannot carry it.',
  'Sudan virus':
    'Like Ebola virus, Sudan virus has never been isolated from a bat or sequenced from one. '+
    'It has killed people in Uganda, Sudan and South Sudan for fifty years and its reservoir is '+
    'still unidentified. The two surveys below looked for it alongside Ebola virus and found '+
    'antibody at about the same rate — which is to say, barely any, in bats that may simply '+
    'be cross-reacting.',
  'Bombali virus':
    'Bombali virus has never been recorded in a person, in any country, so its country cells say '+
    'where the virus has been found in bats and nothing about human risk.',
  'Henipaviruses':
    'Keyed to the genus, because the surveys are: almost every African and Malagasy henipavirus '+
    'record is antibody raised against a cross-reactive Nipah, Hendra or Ghana virus glycoprotein, '+
    'and only two of these viruses have ever been sequenced in full — Ghana virus and Angavokely '+
    'virus. Neither has been isolated, and no human case of henipavirus encephalitis has ever been '+
    'documented in Africa, so these cells say where a henipavirus is in the bats and nothing about '+
    'human disease. Ten of the thirteen answered cells rest wholly or partly on one continent-wide '+
    'study of 2,013 straw-coloured fruit bats, which found antibody binding in every population it '+
    'sampled — so the shape of this block is as much a map of where that team went as of where the '+
    'virus is. The whole block was added on 1 January 2027, after the sweep date below.',
  'Hendra virus':
    'The only virus in this layer with no blank cell: every country in its mapped range has had '+
    'its bats looked at for it. That is what three countries buys you, against forty-six for '+
    'Marburg — and the contrast is the point of the layer. Note also what the answer is. Hendra '+
    'has been isolated from Australian flying foxes and from nowhere else; the Papuan and '+
    'Indonesian bats carry antibody that neutralises it but yielded no Hendra genome under '+
    'Hendra-specific PCR, and in Indonesia a generic henipavirus assay was positive where the '+
    'Hendra-specific one was not. Henipavirus serology cross-reacts across the genus, so the '+
    'honest reading of both is "a henipavirus is here and it is probably not this one". These '+
    'three cells were added on 26 December 2026, after the sweep date below.'
};

/* Curated. Each row is one published result, named so it can be checked. `n` counts bats or
 * samples as the paper counts them; read `result` for which. */
var SURVEYS = [
  /* ---- Marburg ---- */
  { country:'Nigeria', virus:'Marburg virus', state:'surveyed', n:279, years:'2017–19',
    taxa:'Eidolon helvum', assay:'pseudotype neutralisation (PVNA)',
    result:'0 of 279 sera neutralised Marburg glycoprotein. The same bats gave 1 of 278 against '+
      'Ebola and 0 of 304 against SARS-CoV-1, while 26 of 304 neutralised bat influenza H17N10 '+
      'and 36 of 54 a Ghanaian henipavirus — so the assay was working and the filovirus '+
      'result is a real zero rather than a failed test.',
    src:'Cantoni et al. 2023, Front Public Health 11:1283113 (PMID 38106901)' },
  { country:'Congo', virus:'Marburg virus', state:'pooled', n:null, years:'2003–08',
    taxa:'Rousettus aegyptiacus and eight other species',
    assay:'ELISA and RT-PCR',
    result:'Bats were sampled across Gabon and the Republic of the Congo together and both '+
      'published surveys report the two countries as one figure, so the positives cannot be '+
      'assigned to either. Gabon is on this map as detected on the strength of a separate '+
      'Gabon-only study; Congo cannot be, and neither can it be called a zero.',
    src:'Pourrut et al. 2009, BMC Infect Dis 9:159 (PMID 19785757); Pourrut et al. 2007, '+
      'J Infect Dis 196 Suppl 2:S176–83 (PMID 17940947); both as tabulated by Kyeremeh et al. '+
      '2026, Front Vet Sci (PMID 41716319)' },

  { country:'Madagascar', virus:'Ebola virus (Zaire)', state:'serologic', n:426, years:'2013–16',
    taxa:'Pteropus rufus (201) and Rousettus madagascariensis (225), four sites, 18 sampling events; '+
      'Eidolon dupreanum (314) assayed alongside them',
    assay:'Luminex Bio-Plex against Ebola and Marburg soluble glycoproteins, with Hendra, Nipah '+
      'and Cedar antigens on the same panel',
    result:'Antibody binding Zaire ebolavirus glycoprotein in 21 of 201 P. rufus (10.4%) and 19 of '+
      '225 R. madagascariensis (8.4%) at the mean cut-off; 26 and 27 at the lenient threshold, 9 '+
      'and 15 at the strict one. Nothing reacted to MARBURG glycoprotein in any species, which '+
      'makes this a published zero for Marburg in Malagasy bats even though Marburg’s own cells '+
      'cannot carry it. All 314 E. dupreanum were seronegative to both filovirus antigens — and '+
      'that is the species whose distribution put Madagascar inside the published zoonotic niche '+
      'of both viruses in the first place. The authors flag that their Ebola assay for P. rufus '+
      'met only one of their three criteria on specificity and validation, so they reported those '+
      'model fits in the supplement only; the rousette’s titres were the high ones. No filovirus '+
      'has ever been sequenced or isolated from a Malagasy bat.',
    src:'Brook et al. 2019, J Anim Ecol 88(7):1001–1016 (PMID 30908623), Table 1; its 2022 '+
      'corrigendum (PMID 36104944) corrects a mis-scaled figure axis and no data' },

  /* ---- Hendra ---- */
  /* Both rows come from one paper that set out to test whether Wallace's Line bounds Nipah, and
   * in doing so looked for Hendra across the whole of its mapped range outside Australia. */
  { country:'Papua New Guinea', virus:'Hendra virus', state:'serologic', n:109, years:'2000s',
    taxa:'Pteropus alecto, P. conspicillatus, P. neohibernicus, P. macrotis, Dobsonia magna, Macroglossus minimus; Western and Madang Provinces',
    assay:'virus neutralisation against both Hendra and Nipah, with comparative titres; generic henipavirus RT-qPCR then Hendra- and Nipah-specific RT-qPCR on blood, urine and saliva',
    result:'No Hendra or Nipah RNA in any bat, despite deliberate effort to find it \u2014 samples into '+
      'RNA preservative, held at \u2212150\u00b0C, screened on a generic assay before the specific ones. '+
      'Antibody was common: 5 of 15 P. alecto, 34 of 53 P. conspicillatus and 7 of 9 '+
      'P. neohibernicus neutralised a henipavirus. But of the 46 positives only 4 (8.7%) gave a '+
      'titre pattern suggesting Hendra and 39 (84.8%) were equivocal between Hendra and Nipah, '+
      'so the authors will say only that henipaviruses are present and not which. None of 21 '+
      'Macroglossus minimus reacted at all, which they read as 95% confidence that this species '+
      'does not carry one.',
    src:'Breed et al. 2013, PLoS One 8(4):e61316 (PMID 23637812)' },
  { country:'Indonesia', virus:'Hendra virus', state:'serologic', n:62, years:'2000s',
    taxa:'Pteropus alecto and Acerodon celebensis, north Sulawesi and Sumba',
    assay:'virus neutralisation against both Hendra and Nipah; generic henipavirus RT-qPCR then Hendra- and Nipah-specific RT-qPCR',
    result:'The clearest "something is here and it is not this virus" result on the map. '+
      'Henipavirus RNA was found by the generic assay in eight pooled urine samples from '+
      'Sulawesi and in one Sumba P. alecto at a strong cycle threshold of 28 \u2014 and every one of '+
      'those samples was negative on both the Hendra-specific and the Nipah-specific assay. '+
      'Serology matched: 15 of 45 P. alecto and 2 of 15 A. celebensis neutralised a '+
      'henipavirus, 7 of the 17 with a titre pattern suggesting Hendra, none suggesting Nipah, '+
      'and the rest equivocal. Virus isolation was attempted from every PCR-positive sample and '+
      'failed. So Indonesia is not a silence and not a Hendra detection: it is an unidentified '+
      'henipavirus that raises antibody against Hendra.',
    src:'Breed et al. 2013, PLoS One 8(4):e61316 (PMID 23637812)' },

  /* ---- Nipah ---- */
  { country:'Philippines', virus:'Nipah virus', state:'serologic', n:326, years:'2013–22',
    taxa:'13 species at 6 sites',
    assay:'pseudotyped VSV neutralisation; pan-paramyxovirus RT-PCR',
    result:'Neutralising antibody in 4 of 23 Hipposideros diadema on Siargao Island, at titres '+
      '16, 41, 47 and 141. Nothing at the other five sites, Mindanao included — where the '+
      '2014 human outbreak happened — and no viral RNA in 252 samples. The team could not '+
      'catch a single Pteropus, the primary reservoir, and says so: this is a negative about '+
      'the bats they could reach, not about the island.',
    src:'Kaku et al. 2025, Emerg Infect Dis 31(8):1670–3 (PMID 40705484)' },

  /* ---- Ebola virus ---- */
  { country:'Cameroon', virus:'Ebola virus (Zaire)', state:'serologic', n:820, years:'2018–19',
    taxa:'Eidolon helvum, one colony sampled monthly',
    assay:'glycoprotein ELISA on dried blood spots; RT-PCR',
    result:'Antibody reactive to Zaire, Sudan and Bundibugyo glycoproteins, rising sharply with '+
      'age — 0 to 4.1% of juveniles against 11.6 to 70.2% of immature adults — which '+
      'points to bats seroconverting as they mature. No viral RNA in 456 swabs from 366 bats. '+
      'An earlier survey of the same species here found 107 of 817 reactive.',
    src:'Djomsi et al. 2022, Viruses 14(3):560 (PMID 35336967)' },
  { country:'Ghana', virus:'Ebola virus (Zaire)', state:'serologic', n:262, years:'2007–09',
    taxa:'Eidolon helvum, urban colony in Accra',
    assay:'indirect immunofluorescence, confirmed by western blot',
    result:'One bat of 262 reactive to Zaire ebolavirus, and the same animal neutralised Lagos '+
      'bat virus. It was radio-tagged and still alive 13 months later, which is the point of the '+
      'paper: a bat can carry antibody to both and survive.',
    src:'Hayman et al. 2010, PLoS One 5(8):e11978 (PMID 20694141)' },
  { country:'Zambia', virus:'Ebola virus (Zaire)', state:'serologic', n:748, years:'2006–13',
    taxa:'Eidolon helvum, migratory colony',
    assay:'glycoprotein ELISA (IgG)',
    result:'71 of 748 sera carried filovirus IgG. Most reacted to African filoviruses, but some '+
      'were specific for Reston virus, which has otherwise only been found in Asia. Over 2005 to '+
      '2014 the serologically dominant species in these bats shifted roughly in step with the '+
      'species causing African outbreaks — an association the authors report without '+
      'claiming a mechanism.',
    src:'Ogawa et al. 2015, J Infect Dis 212 Suppl 2:S101–8 (PMID 25786916)' },
  { country:'Guinea', virus:'Ebola virus (Zaire)', state:'serologic', n:4022, years:'2015–17',
    taxa:'over 12 frugivorous and 27 insectivorous species, in Guinea, Cameroon and DR Congo',
    assay:'Luminex glycoprotein serology; RT-PCR on a subset',
    result:'The largest survey of its kind: 4,022 bats across three countries. Depending on the '+
      'cutoff, 2 to 37 bats (0.05–0.92%) were seropositive for Zaire and 0 to 30 (0–0.75%) '+
      'for Sudan — antibody in one insectivorous genus and six frugivorous species. No viral '+
      'RNA in the 665 samples tested. Four thousand bats, no virus.',
    src:'De Nys et al. 2018, Emerg Infect Dis 24(12):2228–40 (PMID 30307845)' },
  { country:'Dem. Rep. Congo', virus:'Ebola virus (Zaire)', state:'serologic', n:4022,
    years:'2015–17', taxa:'over 12 frugivorous and 27 insectivorous species',
    assay:'Luminex glycoprotein serology; RT-PCR on a subset',
    result:'Part of the same three-country survey as Guinea above. Separately, after the 2017 '+
      'Likati outbreak a team sampled small mammals at the very place the first patient is '+
      'thought to have been infected and found no Ebola RNA and no antibody in any of them.',
    src:'De Nys et al. 2018, Emerg Infect Dis 24(12):2228–40 (PMID 30307845); Gryseels et al. '+
      '2020, Emerg Infect Dis 26(9):2205–9 (PMID 32818404, the Likati site)' },
  /* ---- Sudan virus: the same two surveys, which tested Sudan glycoprotein alongside Zaire ---- */
  { country:'Cameroon', virus:'Sudan virus', state:'serologic', n:820, years:'2018\u201319',
    taxa:'Eidolon helvum, one colony sampled monthly',
    assay:'glycoprotein ELISA on dried blood spots; RT-PCR',
    result:'The same colony that reacted to Zaire glycoprotein also reacted to Sudan and '+
      'Bundibugyo, rising with age in the same way. No viral RNA in 456 swabs. Reacting to all '+
      'three is as consistent with one cross-reacting filovirus as with three separate ones, '+
      'and the paper does not claim to tell them apart.',
    src:'Djomsi et al. 2022, Viruses 14(3):560 (PMID 35336967)' },
  { country:'Guinea', virus:'Sudan virus', state:'serologic', n:4022, years:'2015\u201317',
    taxa:'over 12 frugivorous and 27 insectivorous species, in Guinea, Cameroon and DR Congo',
    assay:'Luminex glycoprotein serology; RT-PCR on a subset',
    result:'Of 4,022 bats, between 0 and 30 (0\u20130.75%, depending on the cutoff) were '+
      'seropositive for Sudan virus \u2014 a range whose low end is zero. No viral RNA in the '+
      '665 samples tested. Sudan virus has caused repeated lethal outbreaks in Uganda and its '+
      'reservoir is still unknown.',
    src:'De Nys et al. 2018, Emerg Infect Dis 24(12):2228\u201340 (PMID 30307845)' },
  { country:'Dem. Rep. Congo', virus:'Sudan virus', state:'serologic', n:4022,
    years:'2015\u201317', taxa:'over 12 frugivorous and 27 insectivorous species',
    assay:'Luminex glycoprotein serology; RT-PCR on a subset',
    result:'Part of the same three-country survey as Guinea above: 0 to 30 bats of 4,022 '+
      'seropositive for Sudan virus across all three countries, and no viral RNA in the 665 '+
      'samples tested.',
    src:'De Nys et al. 2018, Emerg Infect Dis 24(12):2228\u201340 (PMID 30307845)' },
  /* ---- African and Malagasy henipaviruses ----
   * Ten of these twelve rows lean on one study, Peel 2013, which sampled 2,013 Eidolon helvum at
   * twelve sites and found Nipah-glycoprotein binding antibody in EVERY population. Where it
   * says a sample was too small for a reliable rate, this layer says so too rather than quoting
   * a percentage the authors refused to quote. Ghana's cell is not here as a survey row: it is
   * DERIVED from the map's own detection record, and this row only lends it a source. */
  { country:'Ghana', virus:'Henipaviruses', state:'detected', n:215, years:'2008',
    taxa:'Eidolon helvum, Kumasi zoo colony',
    assay:'semi-nested RT-PCR on droppings; Luminex serology in companion studies',
    result:'RNA of three different novel henipaviruses in 3 of 215 droppings, one of them Ghana '+
      'virus, whose near-complete genome is one of only two in Africa. None has been isolated in '+
      'any cell line.',
    src:'Drexler et al. 2009, PLoS One 4(7):e6367 (PMID 19636378); Hayman et al. 2008, PLoS One '+
      '3(7):e2739 (PMID 18648649) for the serology' },
  /* Madagascar is a detection whose record sits on this map under the virus's OWN name,
   * "Angavokely virus (henipavirus)", which exact-name derivation cannot match against a cell
   * keyed to the genus. Renaming the event to fit the layer would be the wrong way round, so the
   * row names the map event instead and the builder checks that the id exists. */
  { country:'Madagascar', virus:'Henipaviruses', state:'detected', dets:['oth-mg-2022'],
    n:206, years:'2018–19',
    taxa:'Eidolon dupreanum, Pteropus rufus, Rousettus madagascariensis',
    assay:'metagenomic sequencing of urine; ELISA and neutralisation in the earlier survey',
    result:'Angavokely virus, a nearly complete 16,740-nucleotide genome from urine, in 10 of 206 '+
      'sequenced bats — all of them Eidolon dupreanum at one roost. Thirteen years earlier the '+
      'same island gave antibody in all three fruit bats and a confirmation rate so low that the '+
      'authors inferred a henipavirus too divergent for a Malaysian Nipah assay to see properly.',
    src:'Madera et al. 2022, J Virol 96(18):e0092122 (PMID 36040175); Iehlé et al. 2007, Emerg '+
      'Infect Dis 13(1):159–61 (PMID 17370536)' },
  { country:'Cameroon', virus:'Henipaviruses', state:'serologic', n:531, years:'2004–07 and 2018–20',
    taxa:'Eidolon helvum',
    assay:'pseudotype neutralisation (2014); bead-based multiplex binding confirmed by ELISA (2025)',
    result:'Two surveys, a decade apart, both antibody and no virus: 21 of 44 bats around Yaoundé '+
      'neutralised a henipavirus pseudotype, and 19 of 531 transudates from the Centre and North '+
      'regions bound Hendra, Nipah or Ghana virus glycoprotein (Centre 12 of 291, North 7 of 240). '+
      'The second study found no henipavirus RNA in any sample, and every rodent and shrew it '+
      'tested was negative.',
    src:'Pernet et al. 2014, Nat Commun 5:5342 (PMID 25405640); Mbu\u2019u et al. 2025, BMC Vet Res '+
      '21(1):93 (PMID 39994638)' },
  { country:'Eq. Guinea', virus:'Henipaviruses', state:'serologic', n:73, years:'2010–11',
    taxa:'Eidolon helvum annobonensis on Annobón, and E. helvum on Bioko and Rio Muni',
    assay:'Luminex binding and inhibition, virus neutralisation, western blot',
    result:'Antibody in a population of 1,600–2,500 bats on Annobón, far below any plausible '+
      'critical community size for an acute immunising infection — which is why the island was '+
      'sampled at all. Binding was confirmed by neutralisation and western blot, and 2 of 118 '+
      'Annobón bats neutralised Nipah glycoprotein outright; on Bioko, 32% of the 49 strongest '+
      'binders neutralised.',
    src:'Peel et al. 2012, PLoS One 7(1):e30346 (PMID 22253928); Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Tanzania', virus:'Henipaviruses', state:'serologic', n:222, years:'to 2011',
    taxa:'Eidolon helvum',
    assay:'Luminex binding assay and Nipah virus neutralisation; Paramyxovirinae RT-PCR on urine',
    result:'11 of 222 bats neutralised Nipah glycoprotein, the highest neutralising rate of any '+
      'site in the continent-wide study, on top of the binding antibody found everywhere. Urine '+
      'pools from Tanzanian and Ugandan sites also yielded paramyxovirus polymerase sequences '+
      'close to those from Ghanaian bats — but those are paramyxoviruses, not shown to be '+
      'henipaviruses, so they do not make this a detection. One positive Tanzanian pool came from '+
      'six bats that were all seronegative.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Kenya', virus:'Henipaviruses', state:'serologic', n:null, years:'to 2011',
    taxa:'Eidolon helvum',
    assay:'Luminex binding assay',
    result:'One of the twelve populations in the continent-wide study, all of which carried '+
      'antibody binding Nipah glycoprotein; the mean across the study was 42% of bats, with adult '+
      'rates from 29% to 60%.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Dem. Rep. Congo', virus:'Henipaviruses', state:'serologic', n:null, years:'to 2011',
    taxa:'Eidolon helvum',
    assay:'Luminex binding assay',
    result:'One of the twelve populations in the continent-wide study, all of which carried '+
      'antibody binding Nipah glycoprotein. No henipavirus has been sequenced from a Congolese '+
      'bat; the virus RNA found near Brazzaville, across the river, is a relative rather than a '+
      'member of the genus — see the Congo cell.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'São Tomé and Principe', virus:'Henipaviruses', state:'serologic', n:59, years:'to 2011',
    taxa:'Eidolon helvum on São Tomé and on Príncipe',
    assay:'Luminex binding assay with Nipah virus neutralisation on the strongest binders',
    result:'Both islands carried antibody at rates no different from the mainland, and of the '+
      'strongest binders tested further, 50% of 20 on São Tomé and 51% of 39 on Príncipe '+
      'neutralised Nipah glycoprotein. Island populations this small were expected to lose an '+
      'acute immunising virus, and did not.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Nigeria', virus:'Henipaviruses', state:'serologic', n:54, years:'2017–19',
    taxa:'Eidolon helvum taken for bushmeat, Makurdi',
    assay:'pseudotype neutralisation (PVNA)',
    result:'36 of 54 sera neutralised a Ghanaian henipavirus — two thirds of the bats, in the same '+
      'survey whose filovirus result was a clean zero. That contrast is the strongest single '+
      'argument on this map that the filovirus zeroes are real rather than a failed assay.',
    src:'Cantoni et al. 2023, Front Public Health 11:1283113 (PMID 38106901)' },
  { country:'Zambia', virus:'Henipaviruses', state:'serologic', n:312, years:'2008–11',
    taxa:'Eidolon helvum',
    assay:'semi-nested RT-PCR on spleen; Luminex binding assay on a small serum sample',
    result:'25 of 312 spleens, 8%, held paramyxovirus RNA, and of the seven novel viruses among '+
      'them FIVE were closely related to the genus Henipavirus — related to, not in, which is why '+
      'this is not a detection. The nine bats bled in the continent-wide study also bound Nipah '+
      'glycoprotein, too few for a rate the authors would quote.',
    src:'Muleya et al. 2014, J Vet Med Sci 76(4):611–4 (PMID 24389743); Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Uganda', virus:'Henipaviruses', state:'serologic', n:4, years:'to 2011',
    taxa:'Eidolon helvum',
    assay:'Luminex binding assay; Paramyxovirinae RT-PCR on urine',
    result:'Antibody binding was found here as in every other population, but only four bats were '+
      'bled, too few for a seroprevalence the authors would quote, and this cell should be read as '+
      '"somebody looked, barely". Urine pools from Ugandan sites did yield paramyxovirus '+
      'polymerase sequences, which are not shown to be henipaviruses.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Malawi', virus:'Henipaviruses', state:'serologic', n:12, years:'to 2011',
    taxa:'Eidolon helvum',
    assay:'Luminex binding assay',
    result:'Antibody binding was found here as in every other population, but twelve bats were too '+
      'few for a seroprevalence the authors would quote. Urine pools from Malawian sites were '+
      'tested by PCR and nothing was found.',
    src:'Peel et al. 2013, Nat Commun 4:2770 (PMID 24253424)' },
  { country:'Congo', virus:'Henipaviruses', state:'related', n:42, years:'2009',
    taxa:'Eidolon helvum bought from hunters at a Brazzaville market',
    assay:'semi-nested RT-PCR on 339 samples',
    result:'Eleven of 42 bats carried RNA of Eidolon paramyxovirus, in at least three distinct '+
      'groups, one bat carrying two strains. In both published trees the henipaviruses cluster '+
      'BETWEEN the EPMV sequences: interleaved with the genus, not inside it. So somebody looked '+
      'here and found a relative, which is neither a detection of a henipavirus nor a zero.',
    src:'Weiss et al. 2012, Emerg Infect Dis 18(9):1536–7 (PMID 22935105)' },
  { country:'Nigeria', virus:'Ebola virus (Zaire)', state:'serologic', n:278, years:'2017–19',
    taxa:'Eidolon helvum taken for bushmeat, Makurdi',
    assay:'pseudotype neutralisation (PVNA)',
    result:'One bat of 278 neutralised Ebola glycoprotein; the association with antibody status '+
      'was not significant (odds ratio 0.56, p = 0.375). The same bats were a clean zero for '+
      'Marburg and for all three coronaviruses tested.',
    src:'Cantoni et al. 2023, Front Public Health 11:1283113 (PMID 38106901)' }
];

function surveillance(events, species){
  var range = {};
  species.forEach(function(sp){ range[sp.id] = sp.countries || []; });

  /* detections come from the events array, so this half can never drift from the map */
  var det = {};
  events.forEach(function(e){
    if (e.type !== 'reservoir') return;
    /* The same rule as the watchlist, for the same reason: a cell marked `detected` says the virus
     * itself was found, and a detection WINS over a curated survey row below, so an antibody-only
     * record reaching this map would overwrite an honest `serologic` cell with a false `detected`.
     * The right state for cross-reactive serology is `serologic`, which the curated SURVEYS rows
     * carry (Papua New Guinea and Indonesia for Hendra are exactly that). It changed no cell until
     * 1 Jan 2027, when the henipavirus block put two antibody-only records inside the universe at
     * once: without this line Cameroon and Eq. Guinea would read as detections. */
    if (/\(antibodies only\)\s*$/.test(String(e.p))) return;
    var v = String(e.p).replace(/\s*\((?:in bats|in horses|antibodies only)\)\s*$/, '').trim();
    (det[v + '\u0000' + e.country] = det[v + '\u0000' + e.country] || []).push(e.id);
  });

  var haveId = {};
  events.forEach(function(e){ haveId[e.id] = 1; });

  var curated = {};
  SURVEYS.forEach(function(r){
    var k = r.virus + '\u0000' + r.country;
    if (curated[k]) throw new Error('duplicate survey row: ' + k);
    if (r.dets) r.dets.forEach(function(id){
      if (!haveId[id]) throw new Error('survey row ' + k + ' names event ' + id +
        ', which is not on the map');
    });
    curated[k] = r;
  });

  var blocks = Object.keys(SURV_UNIVERSE).map(function(virus){
    var seen = {}, universe = [];
    SURV_UNIVERSE[virus].forEach(function(spid){
      if (!range[spid]) throw new Error('surveillance: no range layer ' + spid);
      range[spid].forEach(function(c){ if (!seen[c]){ seen[c] = 1; universe.push(c); } });
    });
    universe.sort();
    var cells = universe.map(function(country){
      var k = virus + '\u0000' + country, cur = curated[k], ids = det[k];
      /* a detection always wins: it is the only state derived from the map's own records */
      if (ids) return { country:country, state:'detected', dets:ids,
                        src:cur ? cur.src : null };
      /* A curated row may NAME the map events behind a detection, for the one case exact-name
       * derivation cannot reach: a cell keyed to a genus whose detection is on the map under the
       * virus's own specific name (Madagascar, Angavokely virus). The ids are checked against the
       * events array below, so this still points at the map's own records and cannot drift. */
      if (cur && cur.dets) return { country:country, state:'detected', dets:cur.dets,
                                    src:cur.src };
      if (cur) return { country:country, state:cur.state, n:cur.n, years:cur.years,
                        taxa:cur.taxa, assay:cur.assay, result:cur.result, src:cur.src };
      return { country:country, state:'unknown' };
    });
    var count = function(st){ return cells.filter(function(c){ return c.state === st; }).length; };
    /* detections of this virus that sit OUTSIDE the mapped range, named rather than hidden */
    var outside = Object.keys(det).filter(function(k){
      return k.split('\u0000')[0] === virus && universe.indexOf(k.split('\u0000')[1]) < 0;
    }).map(function(k){ return k.split('\u0000')[1]; }).sort();
    return { virus:virus, ranges:SURV_UNIVERSE[virus], note:SURV_VIRUS_NOTE[virus] || null,
             cells:cells,
             counts:{ total:cells.length, detected:count('detected'),
                      related:count('related'), serologic:count('serologic'),
                      surveyed:count('surveyed'), pooled:count('pooled'),
                      unknown:count('unknown') },
             outsideRange:outside };
  });

  var tot = { total:0, detected:0, related:0, serologic:0, surveyed:0, pooled:0, unknown:0 };
  blocks.forEach(function(b){ Object.keys(tot).forEach(function(k){ tot[k] += b.counts[k]; }); });

  return { swept:'2026-12-17', blocks:blocks, counts:tot,
    note:'Where anyone has looked for this virus in bats, country by country, inside the range '+
      'this map shades for its reservoir species. "No published survey found" means none was '+
      'found by a PubMed sweep on 17 December 2026 — not that none exists. Only the '+
      'detections are derived from the map’s own records; every other cell is a paper read '+
      'by hand, so this layer is a floor on how much looking has been done, never a ceiling.' };
}

var surv = surveillance(E, species);
console.log('surveillance:', surv.counts.total, 'cells |',
  'detected ' + surv.counts.detected + ', related ' + surv.counts.related +
  ', serologic ' + surv.counts.serologic +
  ', surveyed ' + surv.counts.surveyed + ', pooled ' + surv.counts.pooled +
  ', no survey found ' + surv.counts.unknown);
surv.blocks.forEach(function(b){
  console.log('   ', b.virus + ':', JSON.stringify(b.counts),
              b.outsideRange.length ? '| detections outside range: ' + b.outsideRange.join(', ') : '');
});

var season = seasonality(E);
console.log('seasonality  :', season.rows.length, 'tested |',
  season.rows.filter(function(r){ return r.seasonal; })
    .map(function(r){ return (r.country || 'all') + ' ' + r.g + ' p=' + r.p.toExponential(1); }).join(', ') || 'none significant');

var EXTRA = require('./extra.js');

/* ================================== WRITE ================================== */
const out = {
  /* `updated` = when this file was generated / last checked.
     `asof`    = how current the outbreak counts actually are: the OLDEST
     figures among the outbreaks still open, so the chip under-claims rather
     than over-claims. DR Congo's province figures run to 15 Dec (ECDC 17 Dec,
     WHO DON636 18 Dec) and Telangana's to 19 Dec, so 15 Dec is the honest one.
     Move this whenever the oldest open outbreak's figures move. 26 Dec: DR Congo
     moved to 21 Dec (ECDC 23 Dec), so the oldest open figures are now the Urumqi
     MERS cluster's, to 18 Dec (WHO DON638). 31 Dec: WHO DON639 brings the MERS
     cluster's information to 23 Dec and the Telangana bulletins run to 28 Dec,
     so the oldest open figures are now 23 Dec, shared by the MERS cluster and
     Telangana (whose last confirmed case was 12 Dec and whose counts have not
     moved since).
     Keep these two apart; conflating them is what made the chip overstate. */
  updated: new Date().toISOString().slice(0,10),
  asof: '2026-12-23',
  source: 'bundled',
  outbreaks: E,
  species: species,
  migration: migration,
  forest: forest,
  routes: ROUTES,
  season: season,
  watch: watch,
  surveillance: surv,
  sightings: EXTRA.sightings,
  sightingMeta: EXTRA.sightingMeta,
  papers: EXTRA.papers,
  paperMeta: EXTRA.paperMeta
};
/* ../site/ in the build tree, next to this file in the flat mirror. The README promises the
 * mirror copy runs; make that true rather than leave a generator that only works in one tree. */
var OUT = process.env.BATMAP_OUT ? process.env.BATMAP_OUT   /* CI builds to a scratch file */
        : fs.existsSync(__dirname + '/../index.html') ? __dirname + '/../data.json'   /* GitHub repo */
        : fs.existsSync(__dirname + '/../site') ? __dirname + '/../site/data.json'
                                                : __dirname + '/data.json';
fs.writeFileSync(OUT, JSON.stringify(out));
const ids = E.map(e=>e.id);
const dupes = ids.filter((v,i)=>ids.indexOf(v)!==i);
console.log('events:', E.length, '| species:', species.length, '| migration:', migration.length);
console.log('duplicate ids:', dupes.length ? dupes : 'none');
console.log('missing src:', E.filter(e=>!e.src).map(e=>e.id));
console.log('bytes:', fs.statSync(OUT).size, '->', OUT);
