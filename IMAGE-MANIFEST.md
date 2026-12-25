# Image manifest

Save each photo at the path below. The list the site reads is `js/manifest.js`.
Save any JPG, PNG or WebP under the name below, then run `python tools/optimize_photos.py`: it converts to `.jpg`, resizes to 1600 px and removes location data.

## Photographs (you provide)

| File | Folder | Ratio | Source | Shown as | Section |
| --- | --- | --- | --- | --- | --- |
| `hero-portrait.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed portrait | welcome |
| `featured-portrait.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed photo | intro |
| `photo-01.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed photo | intro |
| `photo-02.jpg` | `assets/images/her/` | 1:1 | Your photo | Framed photo | intro |
| `photo-03.jpg` | `assets/images/her/` | 3:4 | Your photo | Framed photo | intro |
| `photo-04.jpg` | `assets/images/her/` | 3:2 | Your photo | Framed photo | intro |
| `photo-05.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed photo | intro |
| `birthday-portrait.jpg` | `assets/images/her/` | 4:5 | Your photo (optional) | Framed portrait | celebration |
| `world-01.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed portrait | world |
| `world-02.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed portrait | world |
| `world-03.jpg` | `assets/images/her/` | 4:5 | Your photo | Framed portrait | world |
| `story-01.jpg` | `assets/images/memories/` | 4:3 | Your photo (optional) | Story timeline (edit `js/timeline-data.js`) | story |
| `story-02.jpg` | `assets/images/memories/` | 4:3 | Your photo (optional) | Story timeline (edit `js/timeline-data.js`) | story |
| `story-03.jpg` | `assets/images/memories/` | 4:3 | Your photo (optional) | Story timeline (edit `js/timeline-data.js`) | story |
| `story-04.jpg` | `assets/images/memories/` | 4:3 | Your photo (optional) | Story timeline (edit `js/timeline-data.js`) | story |
| `memory-01.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |
| `memory-02.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |
| `memory-03.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |
| `memory-04.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |
| `memory-05.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |
| `memory-06.jpg` | `assets/images/memories/` | 3:2 | Your photo | Framed memory photo | timeline |

## Decorations and backgrounds (made for the site)

| File | Folder | Ratio | Source | Shown as |
| --- | --- | --- | --- | --- |
| `birthday-cake.svg` | `assets/images/decorations/` | 16:11 | Generated | Cake under the heading |
| `flowers.svg` | `assets/images/decorations/` | 1:2 | Generated | Section edges |
| `divider.svg` | `assets/images/decorations/` | 10:1 | Generated | Ornament between blocks |
| `floral-corner.svg` | `assets/images/decorations/` | 1:1 | Generated | Corner ornament |
| `wax-seal.svg` | `assets/images/decorations/` | 1:1 | Generated | Invitation seal |
| `soft-glow.svg` | `assets/images/backgrounds/` | 4:3 | Generated | Background wash |
| `paper-grain.svg` | `assets/images/backgrounds/` | 1:1 tile | Generated | Paper texture |


Gallery: `her/gallery-01.jpg` to `06.jpg` and `memories/memory-01.jpg` to `03.jpg`. Edit `js/gallery-data.js`, then run `python tools/optimize_photos.py`.

Reason cards (optional): `her/reason-01.jpg` to `03.jpg`. Edit `js/reasons-data.js`.

Wishes background (optional): `backgrounds/prayers-background.jpg`, ideally under 250 KB.

Letter (optional): `her/letter-portrait.jpg`. The words are in `js/letter-data.js`.
Surprise gift (optional): `her/surprise-photo.jpg`. Settings are in `js/gift-data.js`.
Confession: `her/confession-photo.jpg`, optional `memories/together.jpg`. Words are in `js/confession-data.js`.
Proposal: `her/final-portrait.jpg`. The intro line is in `js/proposal-data.js`; the question is in `js/ask.js`.