<p align="center">
  <img src="assets/logo/shadowscroll-lockup.webp" alt="SHADOWSCROLL" width="420">
</p>

# SHADOWSCROLL — Manhwa

> **Every Shadow Has a Story.**

A dark manhwa library by **Md Hridoy Nur**: a clean library, an artwork
gallery grouped by story, a vertical-scroll reader, and continue-reading
that resumes exactly where you stopped — per series, down to the page.


<table>
  <tr>
    <td align="center" width="25%"><img src="assets/covers/arcane-ascension.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/dont-report-that-bug.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/oriba.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/ash-of-the-fallen-sovereign.webp" height="480"></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="assets/covers/the-last-sanctuary.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/last-breath-reaper.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/cursed-monarch.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/the-last-monster-god.webp" height="480"></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="assets/covers/level-up-on-credit.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/golden-flash.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/throw-the-spell-straight.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/please-fight-me-fairly-god.webp" height="480"></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="assets/covers/the-sky-is-an-ocean.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/the-map-that-bleeds.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/chant-or-die-mage.webp" height="480"></td>
    <td align="center" width="25%"><img src="assets/covers/wrong-door-sorry.webp" height="480"></td>
  </tr>
</table>


## How this repo is organised

Code lives in this repo; page images are uploaded into the folders the code
already points at (see `UPLOAD-GUIDE.md`).

```
index.html                  entry point (hash routing, no build step)
css/style.css               dark theme + per-series themes
js/app.js                   router, library, artwork, continue, about, reader
js/data/*-data.js           episode titles per series
js/data/arcane-heights.js   page aspect ratios (Arcane)
assets/logo/                SHADOWSCROLL icon, lockup, favicons   (uploaded)
assets/covers/              one main cover per series              (uploaded)
assets/artwork/<slug>/      character/world art sheets per series  (uploaded)
series/<slug>/season-XX/episode-YY/00.webp … 15.webp   page images (uploaded)
netlify.toml                Netlify publish + cache headers
UPLOAD-GUIDE.md             step-by-step image upload guide (Banglish)
```

Image path pattern (case-sensitive):
`series/<slug>/season-XX/episode-YY/ZZ.webp` — `00.webp` is the episode
cover, `01.webp`–`15.webp` are the pages.

## Run locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly also works, but a local server matches
production paths exactly.)

## Deploy on Netlify (from GitHub)

1. Push this repo to GitHub and upload the image folders
   (`UPLOAD-GUIDE.md`).
2. Netlify → **Add new site → Import an existing project → GitHub** →
   pick this repo.
3. Build command: *(leave empty)* · Publish directory: `.`
   (`netlify.toml` already sets this.)
4. Deploy. Every later push to the main branch redeploys automatically.

## Reading progress

Progress is saved in the reader's browser (`localStorage`), separately per
series, including episode, page and scroll position. No account needed.

## Creator

Created by **Md Hridoy Nur** —
[GitHub](https://github.com/Md-HridoyNur) ·
[LinkedIn](https://www.linkedin.com/in/hridoynur) ·
[Facebook](https://www.facebook.com/md.hridoy.nur.2026) ·
[Instagram](https://www.instagram.com/hridoy__nur/) ·
[Portfolio](https://hridoynur-portfolio.netlify.app/) ·
[Email](mailto:mdhridoynur5300@gmail.com)
