# A Birthday Made for You

## Preview on your computer
Double-clicking `index.html` will not run the JavaScript. In this folder run:

    python -m http.server 8000

- Website: http://localhost:8000
- Design system: http://localhost:8000/styleguide.html

## Add her name and welcome message
Edit `js/content.js`.

## Add the music
Save your song as `assets/audio/A_Thousand_Years_Compressed.mp3` (MP3, ideally under 4 MB). It starts when she taps
"Open Your Surprise", loops, and has a stop button. Use a song you have permission to publish.

## Add the main portrait
Save it as `assets/images/her/hero-portrait.jpg` (4:5, portrait).

## Add photos
See `IMAGE-MANIFEST.md`. Save each photo at the listed path; the placeholder is replaced automatically.

## Publish on GitHub Pages
1. Upload everything in this folder to the root of a repository.
2. Settings > Pages > Deploy from a branch > `main` / root.

On GitHub Free the repository must be public, so her photos and your words will be visible to anyone who finds it.

## Where things are
| Folder | Contents |
| --- | --- |
| `css/` | tokens, base, body, typography, main, header, footer, buttons, images, icons, motion |
| `js/` | `main.js`, `content.js`, `manifest.js`, and one module per feature |
| `assets/icons/` | SVG icons made for this site |
| `assets/images/her/` | Photos of her |
| `assets/images/memories/` | Story and timeline photos |
| `assets/images/decorations/` | Ornaments |
| `assets/images/backgrounds/` | Background textures |
| `assets/fonts/` | Crimson Text and Inter, with licences |

## Before you publish
1. Add photos and the song (file names are case-sensitive: `.jpg`, not `.JPG`).
2. Run `pip install pillow`, then `python tools/optimize_photos.py`.
3. Fill in `js/letter-data.js`, `js/confession-data.js`, `js/timeline-data.js` and `js/reasons-data.js`.
4. `ask.html` is the girlfriend question; the last screen of the site links to it. Edit its words in `js/ask.js`.
5. On the live site, empty photo slots and unwritten sections are hidden. Add `?preview` to the address to see them.
6. The "Your personal world" and "Memories timeline" sections are hidden in `index.html`; remove `hidden` to show them.
# oge-s-birthday
# oge-s-birthday
