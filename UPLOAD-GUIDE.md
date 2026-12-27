# UPLOAD GUIDE — SHADOWSCROLL

Folder and file names are case-sensitive and must match exactly, or images
will not load on the website.

## Folder structure

| What | Where |
|---|---|
| Logo + favicon | `assets/logo/` |
| Main cover (one per series) | `assets/covers/<slug>.webp` |
| Artwork sheets | `assets/artwork/<slug>/` |
| Episode pages | `series/<slug>/season-XX/episode-YY/00.webp` … `15.webp` |
| Episode titles | `js/data/<slug>-data.js` |
| Series registry + artwork list | `js/app.js` |

## Episode pages

- `00.webp` is the episode cover; `01.webp`–`15.webp` are the pages —
  16 images per episode.
- Season and episode folders are two digits minimum:
  `season-01/episode-05/`, `season-04/episode-124/`.
- Pages are WebP, roughly 120–300 KB each.

## Rules

- Push one series/season at a time; do not put thousands of images in a
  single commit.
- Do not upload PDFs, ZIPs, contact sheets, `raw/` folders, duplicates, or
  full scripts to this repo. Scripts stay private — only covers, artwork,
  episode pages, and website code/data belong here.
- Netlify publishes from the repo root (`publish = "."`, no build command);
  every push to `main` redeploys automatically.

## Series in this repo

| Slug | Episodes |
|---|---|
| `arcane-ascension` | 85 |
| `dont-report-that-bug` | 120 |
| `oriba` | 120 |
| `ash-of-the-fallen-sovereign` | 120 |
| `the-last-sanctuary` | 132 |
| `last-breath-reaper` | 150 |
| `cursed-monarch` | 126 |
| `the-last-monster-god` | 121 |
| `level-up-on-credit` | 117 |
| `golden-flash` | 118 |
| `throw-the-spell-straight` | 124 |

## Adding a new series

1. Add the cover to `assets/covers/<slug>.webp` and artwork to
   `assets/artwork/<slug>/`.
2. Upload episode pages under `series/<slug>/season-XX/episode-YY/`.
3. Add `js/data/<slug>-data.js` with the episode titles and load it in
   `index.html` before `js/app.js`.
4. Add the series entry (and artwork list) to `js/app.js`, and a cover row
   to `README.md`.
