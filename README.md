# Partisan Warfare Map

Interactive map of reported resistance incidents in Russian-occupied Ukraine, February 2014 to December 2026. It shows what was reported and could be found, not how much resistance took place. Each incident has an evidence level, and many are unverified claims.

The website is the `docs/` folder: plain HTML, CSS and JavaScript, with no build step, no tracking and no outside services.

- To host it: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`.
- To view it on your computer: `python3 -m http.server -d docs`, then open http://localhost:8000.

## Data and safety

`incidents.json`, `geo.json`, `meta.json` and the `front` pictures in `docs/` are generated from version 41 of a private incident database. Change the database, not these files.

Armed, sabotage and information incidents since 24 February 2022 that happened in a smaller town or village are placed at the center of their district, and their descriptions name only the district. If the description names a main town such as Melitopol, the dot is at that town. Links that name a private person are left out.

## Sources and licenses

- Occupied area: drawn from [DeepState](https://deepstatemap.live), 27 December 2026, and included only as a picture.
- Liberated area: derived from [VIINA](https://github.com/zhukovyuri/VIINA) by Yuri Zhukov, [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). The outline in `docs/geo.json` is available under the same license.
- Boundaries: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Overture Maps Foundation, Open Database License.
- Coastlines, rivers, roads, relief and neighboring borders: Natural Earth, public domain.
- Map library: MapLibre GL JS (BSD-3-Clause, `docs/maplibre-LICENSE.txt`). Typeface: Geist (SIL Open Font License, `docs/fonts/LICENSE.txt`).

The design follows the [Russia-linked incident map](https://github.com/Varjagen/hybrid-warfare-map). Modelled on Institute for the Study of War maps. Not made by, reviewed by or affiliated with ISW.
