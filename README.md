<p align="center">
  <img src="assets/logo/shadowscroll-lockup.webp" alt="SHADOWSCROLL" width="420">
</p>

# SHADOWSCROLL — Manhwa

> **Every Shadow Has a Story.**

A dark manhwa library by **Md Hridoy Nur**: a clean library, an artwork
gallery grouped by story, a vertical-scroll reader, and continue-reading
that resumes exactly where you stopped — per series, down to the page.

## Series

<table>
  <tr>
    <td align="center" width="12%">
      <img src="assets/covers/arcane-ascension.webp" alt="ARCANE ASCENSION cover" width="180"><br>
      <strong>ARCANE ASCENSION</strong><br>
      <em>Heir of the Fallen God</em><br>
      85 episodes · 5 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/dont-report-that-bug.webp" alt="DON'T REPORT THAT BUG! cover" width="180"><br>
      <strong>DON'T REPORT THAT BUG!</strong><br>
      <em>STR 1 forever. Hotfix the world.</em><br>
      120 episodes · 5 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/oriba.webp" alt="ORIBA cover" width="180"><br>
      <strong>ORIBA</strong><br>
      <em>Severed Edge, Iron Fist</em><br>
      120 episodes · 5 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/ash-of-the-fallen-sovereign.webp" alt="ASH OF THE FALLEN SOVEREIGN cover" width="180"><br>
      <strong>ASH OF THE FALLEN SOVEREIGN</strong><br>
      <em>Baron to Emperor, no System.</em><br>
      120 episodes · 5 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/the-last-sanctuary.webp" alt="THE LAST SANCTUARY cover" width="180"><br>
      <strong>THE LAST SANCTUARY</strong><br>
      <em>Every door opened is a home.</em><br>
      132 episodes · 4 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/last-breath-reaper.webp" alt="LAST BREATH REAPER cover" width="180"><br>
      <strong>LAST BREATH REAPER</strong><br>
      <em>Nobody owns another person's breath.</em><br>
      150 episodes · 5 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/cursed-monarch.webp" alt="CURSED MONARCH cover" width="180"><br>
      <strong>CURSED MONARCH</strong><br>
      <em>The Hero Who Came Back Wrong.</em><br>
      126 episodes · 4 seasons
    </td>
    <td align="center" width="12%">
      <img src="assets/covers/the-last-monster-god.webp" alt="THE LAST MONSTER GOD cover" width="180"><br>
      <strong>THE LAST MONSTER GOD</strong><br>
      <em>He didn't inherit the throne. He buried it.</em><br>
      121 episodes · 4 seasons
    </td>
  </tr>
</table>

> Cover images live in `assets/covers/` — once uploaded there, they appear
> above automatically, and the same files power the website library.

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
