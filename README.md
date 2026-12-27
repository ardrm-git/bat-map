# Bat-Borne Disease Map

An interactive map of bat-borne disease outbreaks. It shows where human outbreaks and bat-only detections have happened, how many deaths were reported, the range of each reservoir bat species, and documented migration routes.

Its coverage was Asia and Africa until December 2026 and is being widened to the whole world. See **Going global** below for what has moved and what has not.

![Map preview](thumb.png)

**Live map:** https://ardrm-git.github.io/bat-map/ *(available once GitHub Pages is turned on for this repository)*

## Going global

The map's scope was Asia and Africa. The owner asked on 2026-12-26 for it to cover the world, and the work is arriving in stages. What is true now:

- **The base map is now the world.** `countries.json` went from 163 countries to 240 — Natural Earth 1:50m by way of `world-atlas`, coordinates rounded to two decimal places, Antarctica left out — and the page fits its view to the sphere instead of to a box of longitudes 19°W–148°E and latitudes 36°S–54°N. That box, not the data, was the real limit: `build/audit.js` failed any event outside it, so the first American record would have been blocked by the check rather than plotted, and it also put every Hendra site in Queensland (east of 148°E) and Scotland, Denmark, Poland and Finland (north of 54°N) outside a map that was supposed to cover Europe. The audit now checks only that coordinates are on the globe. Every one of the 163 old country names survives in the new file, so no bat range lost its shading.
- **Known cost: the world does not frame well on a phone.** Fitting 360° of longitude to a 390-pixel screen leaves the markers small and a band of empty ocean below them. The map zooms and pans, but the first view is worse than it was. An opening zoom that frames the data rather than the globe would fix it, and belongs with the layout work rather than here.
- **Marburg's 1967 outbreak in Germany is now on the map** (`mbg-de-1967`). It is the outbreak the virus and the disease are named after, and it was absent only because it happened in Europe. The Marburg layer was described as checked against CDC's outbreak history; it had in fact been checked against CDC's African rows.
- **The first Ebola case recorded outside Africa is now on the map** (`ebo-gb-1976`), a laboratory self-inoculation at Porton Down three months after Yambuku.
- **Australia and Oceania are on the map.** Fourteen records: Hendra virus (7 human cases and 4 deaths across five outbreaks 1994–2009; 68 incidents in horses; the isolations from flying foxes that proved the reservoir), Australian bat lyssavirus (4 human cases, every one fatal, 1996 to 2025), Menangle virus (2 piggery workers, 1997), and antibodies to a Hendra-like virus in six flying-fox species in Papua New Guinea.
- **Europe's bat lyssaviruses are on the map.** Six records: all four confirmed human cases (Ukraine 1977 and Russia 1985, both European bat lyssavirus 1; Finland 1985 and Scotland 2002, both European bat lyssavirus 2), the British bat detections, and one Europe-wide context record carrying the figure that matters — more than 1,100 rabid bats found over four decades, six lyssavirus species, cases in fifteen countries, and **five of those fifteen holding over 90% of them**. That concentration is the best argument on this map for having gone global at all: it is not where the virus is, it is where the looking is, and the EU reference laboratory says so itself.
- **The Americas are on the map, as landmarks.** Four records: the two Brazilian outbreaks of 2004 in which vampire bat rabies was isolated from human beings and sequenced (21 deaths in Portel and Viseu, Pará, all fatal); Tacaribe virus in Trinidad, 1956, the first New World arenavirus and still the only one whose host is a bat rather than a rodent; and a context marker for the United States, where **62 of 89 human rabies cases acquired in the country between 1960 and 2018 (70%) were attributed to bats**. Landmarks and not a register: a complete New World bat rabies layer cannot be bounded, since about 100,000 animals a year are tested for rabies in the United States and about 5,000 are positive.
- **The bat ranges for the new regions are in, and the surveillance layer moved with them.** Six species: the three Australian flying foxes that carry Hendra (*Pteropus alecto*, *P. conspicillatus*, *P. poliocephalus*), the two European bats that carry its bat lyssaviruses (*Eptesicus serotinus*, *Myotis daubentonii*), and the common vampire bat (*Desmodus rotundus*). Thirteen species ranges now, up from seven. Every country name was checked against `countries.json` before the build, which fails on one it does not know.
- The seventh species, *Saccolaimus flaviventris* — the insectivorous host of Australian bat lyssavirus — is **not** here. No Red List assessment for it could be reached, and this layer's standard is the Red List's own country list rather than a guess at one.

### Two things the Australian records changed in the machinery

**Hendra's 68 incidents in horses are one `context` event, not 68 human ones.** `seasonality()` skips every non-human event, so the equine record cannot reach a spillover window. The published mid-year clustering of those incidents is real, but it is a pattern in horses, and every other window on this map is computed from human outbreaks.

**A group is not a virus, and the pooled fallback now knows it.** The `niv` group holds Nipah, whose outbreaks run December to May in the northern tropics, and Hendra, whose incidents cluster in the southern winter. Australia has 5 dated Hendra outbreaks, below the minimum of 8, so the page would have fallen back to the pooled group row and printed Bangladesh's Nipah window on an Australian Hendra case. Each season row now carries the viruses it is made of, each pooled row carries the viruses supplying its signal, and a pooled window is offered only where the reader's own virus is one of them. Otherwise the block says the pattern belongs to a different virus on a different continent. `tests/seasontest.js` holds it as a regression guard. The surveillance layer learned the same lesson in December, which is why it is keyed by virus and never by group.

### What Europe changed in the machinery, and what it deliberately did not

**A pooled season row now names the viruses it is made of.** The fix that arrived with Hendra stopped a pooled *window* being printed on the wrong virus. Europe exposed the other half of it. The lyssavirus group's map-wide row reached the minimum of 8 dated outbreaks for the first time, and it pools Australian bat lyssavirus, Duvenhage virus, Irkut virus and a European bat lyssavirus — four viruses on four continents. A Nigerian Mokola case was being shown "the 8 dated outbreaks pooled here show no preferred month", a negative computed entirely on five other viruses. Two rules now apply to every pooled row, positive or negative:

- If the reader's own virus contributed nothing to the row, the row is not shown at all; the block says which viruses it is built from instead.
- If it did contribute, the row is shown and names everything in the pool: *"so this figure is for the group and not for European bat lyssavirus 2 on its own."* A group that pools a single virus across many countries, as Marburg does, says nothing extra. Both are regression guards in `tests/seasontest.js`.

**The 1,100 bat cases are one record, not fifteen country rows.** The bulletin that reports them does not break the figure down by country, so breaking it down here would mean inventing the breakdown. The record is plotted at the reference laboratory that publishes it and labelled as a Europe-wide tally.

**No European bat ranges were added, on purpose.** *Eptesicus serotinus* and *Myotis daubentonii* between them occupy some forty countries. Adding those to the species layer without sweeping Europe's lyssavirus surveillance in the same pass would print "no published survey found" across the best-surveyed bat region on earth — the exact false impression the surveillance layer exists to prevent. Ranges and sweep go together or neither goes.

**Three of the four European human cases are recorded by year only** (1977, and both of 1985), so the seasonality layer drops them, as it drops every year-only record. Only the November 2002 Scottish case is dated to a month. That is the guard working, not a gap.

### What the Americas added, and the one number they must never become

**Brazil's two outbreaks are two events that collapse to one observation.** Portel and Viseu are 530 km apart in different ecological regions of Pará and their virus strains sit in different subclusters, so they are two introductions from the same bat cycle and not one epidemic that travelled — two dots. But their ids share a stem and a year, so `seasonality()` counts them once, which is the conservative reading of two clusters six weeks apart. The lyssavirus pooled row went from 8 dated outbreaks to 9, not 10.

**The paper's own coordinates are wrong and are not used.** da Rosa et al. print Portel at 50°57′W 1°59′S and Viseu at 50°49′W 1°56′S — about 15 km apart — in a paper that states twice that the two municipalities are 530 km apart. The map plots the municipal seats and the note says the published figures contradict the published distance.

**US rabid bat counts must never become a spillover season.** About 100,000 animals a year are tested for rabies in the United States and about 5,000 are positive, and **94% of the bats people submit for testing do not have rabies**. Submission is driven by what looks wrong to a passer-by, so a monthly count of rabid bats measures bat activity and public behaviour, not spillover. It is carried as scale context, the way India's dog rabies burden is, and the `lys` group has no window on this map.

**Tacaribe's best finding is a negative.** A survey of 39 Trinidadian bat species found neutralising antibody in five of them, including the two the virus was isolated from — and **no convincing evidence of antibody in 29 human sera, 20 of them from the bat collectors themselves**. The virus is in the bats; the people who handle those bats show nothing. The surveillance layer has almost no cells of that kind, and they are the ones that make an absence mean something.

**A test that enumerates breaks on the next event.** The pooled-season case added with Europe listed the four viruses in the lyssavirus pool by name, and the vampire bat variant made it five. It now asserts the claim — that the sentence names the pool, that the pool holds more than one virus, and that it disclaims the reader's own — rather than the list. This is the second time this has happened in this file; the Marburg case had it in December.

### What the new ranges did to the surveillance layer, and the one virus they finished

Adding Hendra virus to the "who has looked" layer gave it its **first virus with no blank cell**: three countries in its mapped range, all three looked at. Australia is a detection. Papua New Guinea and Indonesia are both antibody-only, from one study that set out to test whether Wallace's Line bounds Nipah and looked for Hendra across its whole range on the way (Breed et al. 2013, PLoS One 8(4):e61316).

The Indonesian result is the clearest "something is here and it is not this virus" on the map. A generic henipavirus assay found RNA in eight pooled urine samples from Sulawesi and in one Sumba flying fox at a strong cycle threshold of 28 — and **every one of those samples was negative on both the Hendra-specific and the Nipah-specific assay**. Serology matched: of 17 neutralising-positive bats, 7 had a titre pattern suggesting Hendra, none suggesting Nipah, the rest equivocal. Isolation was attempted from every PCR-positive sample and failed. So Indonesia is neither a silence nor a Hendra detection: it is an unidentified henipavirus that raises antibody against Hendra.

Against Marburg's 37 unsearched countries out of 46, Hendra's three-for-three is what the layer exists to let you compare.

**Europe's bat lyssaviruses are deliberately NOT in that layer, and the reason matters more than the omission.** The serotine and Daubenton's ranges would create about 95 new cells. One — the United Kingdom, for European bat lyssavirus 2 — would be a detection, and roughly 94 would read "no published survey found". That would be false in substance: the EU reference laboratory reports bat rabies in **fifteen** countries, five of them holding over 90% of more than 1,100 positive bats. It does not publish those figures country by country, and this layer is country by country, so the honest state of that virus cannot be rendered in these cells from the sources available. It stays as one Europe-wide context record. Putting it in with 94 blanks would turn the best-surveyed bat region on earth into the emptiest-looking part of a layer built to stop exactly that reading. The reasoning is written into `build-data.js` beside `SURV_UNIVERSE`, with what it would take to do it properly.

**A count of one is not a plural.** Hendra is the first virus here detected in exactly one country, which rendered as "One of the 1 countries of 3". It now reads "The only country of 3", and `survtest.js` holds that.

**Two range notes worth reading before trusting the shading.** The serotine assessment runs from Portugal to Thailand, and bat rabies has never been found in a serotine outside Europe — so that layer says "serotine bats live here", not "European bat lyssavirus 1 is here", exactly as the horseshoe-bat layer does for coronaviruses. And the Red List now assesses that bat as *Cnephaeus serotinus*, with the Asian populations other authorities have split off still included; the virology literature, and this map, use *Eptesicus serotinus*.

Three things the wider scope must not break, each of which has bitten this map before:

1. **The forest layer is tropical.** Primary humid-forest loss has no series for Australia, Europe or North America, so the deforestation argument does not extend to them. They are a contrast case, not more of the same.
2. **The watchlist stays at Nipah, Marburg and Bombali.** A group joins it only after its own completeness sweep. Run over every group it returns sentences that are true of the data and badly misleading to a reader.
3. **Hendra's spillovers are into horses, not people.** There have been 68 equine incidents and 7 human cases. Putting the 68 into the human event array would give Australia a seasonal window computed on a different unit from every other window on the map. They need a type of their own.

Some records are known to be missing and are deliberately not guessed at. CDC's Ebola outbreak history holds ten rows outside Africa; two of its four non-African Marburg rows (Netherlands and United States, 2008) are the two tourists already plotted at Python Cave in Uganda, where they were infected, so they are not duplicated here. CDC and ECDC assign the 2014 European Ebola cases to different countries, different years and different totals — CDC gives Spain 1, the United Kingdom 1 and Italy 1, while ECDC's annual report for 2014 gives Germany 2, Norway 1, Spain 3 and the United Kingdom 2, eight in all with three deaths. That has to be reconciled before any of them is plotted, and Norway is not in `countries.json` either. Three Russian laboratory filovirus cases that CDC lists are waiting on a primary source.

## Data sources

- **Outbreaks:** WHO Disease Outbreak News, US CDC outbreak histories and ECDC situation updates
- **Reservoir ranges:** IUCN Red List countries of occurrence
- **Migration routes and spillover detail:** the peer-reviewed papers cited on each panel
- **Recent sightings:** GBIF (including iNaturalist research-grade records)
- **Recent research:** PubMed
- **Forest loss:** Global Forest Watch / UMD, annual primary-forest loss 2001–2025

Each event on the map has its own source; click a marker to see it.

## Files

- `index.html`: the map page (D3.js)
- `data.json`: outbreak, reservoir, sighting and research data, generated by `build/build-data.js`
- `countries.json`: country boundaries, Natural Earth 1:50m via `world-atlas`, rounded to two decimal places, without Antarctica
- `build/`: the data generator (`build-data.js`, with `extra.js` and `forest.js`) and the structural audit (`audit.js`)
- `tests/`: browser tests for the spillover-season layer, the watchlist, the surveillance layer and the stale-data guards

## How updates work

Every change to the map arrives as a pull request, and nothing reaches `main` until the owner merges it.

1. Each update is made on its own branch. Data changes are made in `build/build-data.js` and `data.json` is regenerated with `node build/build-data.js`; `data.json` is never edited by hand.
2. A pull request is opened for it, saying what changed and citing a source for each changed figure.
3. The **Check map data** check runs on the pull request. It confirms that `data.json` is exactly what the generator produces, runs the structural audit (no deaths above cases, every event has a source and a note, coordinates on the map, and so on), and runs the browser tests.
4. The owner reads the change and merges it only when the check is green. After a merge, the claude.ai version of the map is republished from `main`.

To run the checks locally:

```
npm install
npx playwright install chromium
node build/build-data.js && node build/audit.js
python3 -m http.server 8977 &
for t in seasontest staletest survtest watchtest; do node tests/$t.js; done
```

To run it locally, serve the folder (for example `python -m http.server`) and open `http://localhost:8000`. Opening `index.html` straight from disk won't work, because browsers block it from loading the JSON files.

## Author

Trey Moss, MPH (Epidemiology), Georgia State University
