# Bat-Borne Disease Map — Asia and Africa

An interactive map of bat-borne disease outbreaks across Asia and Africa. It shows where human outbreaks and bat-only detections have happened, how many deaths were reported, the range of each reservoir bat species, and documented migration routes.

![Map preview](thumb.png)

**Live map:** https://artfuldodgeram.github.io/bat-map/ *(available once GitHub Pages is turned on for this repository)*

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
- `data.json`: outbreak, reservoir, sighting and research data
- `countries.json`: country boundaries

To run it locally, serve the folder (for example `python -m http.server`) and open `http://localhost:8000`. Opening `index.html` straight from disk won't work, because browsers block it from loading the JSON files.

## Author

Trey Moss, MPH (Epidemiology), Georgia State University
