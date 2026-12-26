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
- Still to come, in order: the *Pteropus* and *Saccolaimus* ranges for the Australian species, which have to arrive together with a surveillance sweep rather than after it; Europe's bat lyssaviruses (six virus species, bat detections in 15 countries, four human cases) with *Eptesicus serotinus* and *Myotis daubentonii*; and the Americas.

### Two things the Australian records changed in the machinery

**Hendra's 68 incidents in horses are one `context` event, not 68 human ones.** `seasonality()` skips every non-human event, so the equine record cannot reach a spillover window. The published mid-year clustering of those incidents is real, but it is a pattern in horses, and every other window on this map is computed from human outbreaks.

**A group is not a virus, and the pooled fallback now knows it.** The `niv` group holds Nipah, whose outbreaks run December to May in the northern tropics, and Hendra, whose incidents cluster in the southern winter. Australia has 5 dated Hendra outbreaks, below the minimum of 8, so the page would have fallen back to the pooled group row and printed Bangladesh's Nipah window on an Australian Hendra case. Each season row now carries the viruses it is made of, each pooled row carries the viruses supplying its signal, and a pooled window is offered only where the reader's own virus is one of them. Otherwise the block says the pattern belongs to a different virus on a different continent. `tests/seasontest.js` holds it as a regression guard. The surveillance layer learned the same lesson in December, which is why it is keyed by virus and never by group.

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
