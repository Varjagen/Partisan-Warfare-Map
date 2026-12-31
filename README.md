# Partisan Warfare Map

Interactive map of reported resistance incidents in Russian-occupied Ukraine, February 2014 to December 2026. It shows what was reported and could be found, not how much resistance took place. Each incident has an evidence level, and many are unverified claims.

The website is the `docs/` folder: plain HTML, CSS and JavaScript, with no build step, no tracking and no outside services.

- To host it: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`.
- To view it on your computer: `python3 -m http.server -d docs`, then open http://localhost:8000.

## Data and safety

`docs/incidents.json` is generated from version 38 of a private incident database. Change the database, not this file.

Armed, sabotage and information incidents since 24 February 2022 are placed at the center of their district, and their descriptions name the district instead of the town. Links that name a private person are left out.

## Sources and licenses

- Occupied area: drawn from [DeepState](https://deepstatemap.live), 27 December 2026, and included only as a picture.
- Liberated area: derived from [VIINA](https://github.com/zhukovyuri/VIINA) by Yuri Zhukov, [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). The outline in `docs/boundaries.json` is available under the same license.
- Boundaries: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Overture Maps Foundation, Open Database License.
- Coastlines, rivers, roads and neighboring borders: Natural Earth, public domain.
- Code library: D3 (ISC, `docs/d3-LICENSE.txt`). Typeface: Arimo (SIL Open Font License, `docs/fonts/LICENSE.txt`).

The styling follows maps by the Institute for the Study of War. This is not an ISW product, and ISW did not supply or review the data.
