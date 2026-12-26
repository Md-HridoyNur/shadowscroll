# UPLOAD GUIDE — konta kothay upload korba (Banglish)

Bhai, simple hisab: **code ami push kore dibo, tumi sudhu chhobi gula thik folder-e
upload korba.** Code age thekei thik kora ache kon chhobi kothay khujbe. Folder-er
naam ekta letter-o edik-odik hoile chhobi load hobe na (GitHub case-sensitive —
boro haater/chhoto haater letter alada jinish). Tai niche jemon lekha ache,
**hubuhu** temon naam rakho.

---

## 0. Age ja lagbe

1. PC-te **GitHub Desktop** install koro (desktop.github.com) — browser diye
   hajar hajar chhobi upload kora jabe na, Desktop diye folder tene dilei hobe.
2. GitHub Desktop-e login kore repo-ta **Clone** koro (ami code push korar por
   repo-r link diye dibo).
3. Clone kora folder-tai tomar kajer folder. Niche bola folder gula oi folder-er
   bhitorei ache (`.gitkeep` file shoho — ogula rekhe dio, khoti nai).

---

## 1. Logo + favicon → `assets/logo/`

Purano website folder (`arcane-ascension-website/`) theke ei file gula copy kore
`assets/logo/`-te rakho, naam bodlaba na:

| File | Kothay |
|---|---|
| `shadowscroll-icon.webp` | `assets/logo/shadowscroll-icon.webp` |
| `shadowscroll-lockup.webp` | `assets/logo/shadowscroll-lockup.webp` |
| `favicon-32.png` | `assets/logo/favicon-32.png` |
| `favicon-64.png` | `assets/logo/favicon-64.png` |
| `favicon-192.png` | `assets/logo/favicon-192.png` |

## 2. Main cover → `assets/covers/`

Prottek series-er ekta kore cover, **naam bodle** niche jemon ache temon rakho:

| Purano file | Notun naam (hubuhu) |
|---|---|
| `main-cover.webp` | `assets/covers/arcane-ascension.webp` |
| `bug-cover-v2.webp` | `assets/covers/dont-report-that-bug.webp` |
| `oriba-cover-v2.webp` | `assets/covers/oriba.webp` |
| `ash-cover-v2.webp` | `assets/covers/ash-of-the-fallen-sovereign.webp` |
| `the-last-sanctuary/artwork-v3/02-main-cover-v3-skinny-followers.webp` | `assets/covers/the-last-sanctuary.webp` |

## 3. Artwork → `assets/artwork/<series>/`

Purano `artwork/` folder-er bhitore `arcane/`, `bug/`, `oriba/`, `ash/` ache.
File-er naam **bodlaba na**, sudhu folder-er naam bodle dao:

| Purano folder | Notun folder |
|---|---|
| `artwork/arcane/*` | `assets/artwork/arcane-ascension/` |
| `artwork/bug/*` | `assets/artwork/dont-report-that-bug/` |
| `artwork/oriba/*` | `assets/artwork/oriba/` |
| `artwork/ash/*` | `assets/artwork/ash-of-the-fallen-sovereign/` |

**Sanctuary artwork** alada jayga theke asbe, naam bodle rakho:

| Purano file | Notun naam (hubuhu) |
|---|---|
| `the-last-sanctuary/artwork-v3/02-main-cover-v3-skinny-followers.webp` | `assets/artwork/the-last-sanctuary/00-main-cover.webp` |
| `the-last-sanctuary/artwork-v3/04-main-cast-v3.webp` | `assets/artwork/the-last-sanctuary/01-main-cast.webp` |
| `the-last-sanctuary/artwork-v3/01-adult-female-cast-v3-big.webp` | `assets/artwork/the-last-sanctuary/02-adult-female.webp` |
| `the-last-sanctuary/artwork-v3/03-convoy-followers-human-skinny.webp` | `assets/artwork/the-last-sanctuary/03-convoy-followers.webp` |
| `the-last-sanctuary/anime-final-v2/04-environment-anime.webp` | `assets/artwork/the-last-sanctuary/04-environment.webp` |
| `the-last-sanctuary/anime-final-v2/10-seol-ah-ice-sequence-joins.webp` | `assets/artwork/the-last-sanctuary/05-seol-ah-ice.webp` |
| `the-last-sanctuary/anime-final-v2/11-serin-s1-no-power-s2-verdant.webp` | `assets/artwork/the-last-sanctuary/06-serin-verdant.webp` |
| `the-last-sanctuary/artwork-v3/05-demo-panel-chapter1.webp` | `assets/artwork/the-last-sanctuary/07-demo-chapter1.webp` |
| `the-last-sanctuary/artwork-v3/06-demo-panel-fight.webp` | `assets/artwork/the-last-sanctuary/08-demo-fight.webp` |

## 4. Page chhobi → `series/<series>/season-XX/episode-YY/`

Prottek episode folder-e **16ta chhobi**: `00.webp` (cover) theke `15.webp` porjonto.
Episode folder-er naam: `episode-01` … `episode-09`, `episode-10` … `episode-132`
(2 digit, 100+ hoile 3 digit emnitei).

### Kon series kothay jabe

| Series | Repo folder | Purano source folder |
|---|---|---|
| ARCANE ASCENSION (85 ep) | `series/arcane-ascension/` | `arcane-ascension-website/images/ep-01…ep-85` |
| DON'T REPORT THAT BUG! (120 ep) | `series/dont-report-that-bug/` | `arcane-ascension-website/images-bug/ep-001…ep-120` |
| ORIBA (120 ep) | `series/oriba/` | `arcane-ascension-website/images-oriba/ep-001…ep-120` |
| ASH OF THE FALLEN SOVEREIGN (120 ep) | `series/ash-of-the-fallen-sovereign/` | `arcane-ascension-website/images-ash/ep-001…ep-120` |
| THE LAST SANCTUARY (132 ep) | `series/the-last-sanctuary/` | `manhwa-main/THE-LAST-SANCTUARY/Season-01…04/pages/episode-01…` |

### Naam bodlanor niyom

- Arcane: `ep-01` → `episode-01` (sudhu `ep-` bodle `episode-`)
- Bug / ORIBA / Ash: `ep-001` → `episode-01`, `ep-010` → `episode-10`,
  `ep-100` → `episode-100` (age ekta `0` kombe)
- Sanctuary: naam age thekei `episode-01` ache, bodlano lagbe na. Kintu prottek
  episode folder-er bhitore `contact.jpg` ar `raw/` folder thakle **ogula delete
  kore dio** — ogula website-e lagbe na.

### Kon episode kon season folder-e

**ARCANE ASCENSION** — `series/arcane-ascension/`
| season-01 | season-02 | season-03 | season-04 | season-05 |
|---|---|---|---|---|
| ep 01–12 | ep 13–28 | ep 29–45 | ep 46–65 | ep 66–85 |

**DON'T REPORT THAT BUG!** — `series/dont-report-that-bug/`
| season-01 | season-02 | season-03 | season-04 | season-05 |
|---|---|---|---|---|
| ep 01–18 | ep 19–38 | ep 39–62 | ep 63–90 | ep 91–120 |

**ORIBA** — `series/oriba/` · **ASH** — `series/ash-of-the-fallen-sovereign/`
| season-01 | season-02 | season-03 | season-04 | season-05 |
|---|---|---|---|---|
| ep 01–24 | ep 25–48 | ep 49–72 | ep 73–96 | ep 97–120 |

**THE LAST SANCTUARY** — `series/the-last-sanctuary/`
| season-01 | season-02 | season-03 | season-04 |
|---|---|---|---|
| ep 01–30 | ep 31–63 | ep 64–97 | ep 98–132 |

> Example: Sanctuary Episode 44-er chhobi jabe
> `series/the-last-sanctuary/season-02/episode-44/00.webp` … `15.webp`

---

## 5. Commit + Push (GitHub Desktop)

1. Ekta series (ba ekta season) copy kora shesh hoile GitHub Desktop-e jao —
   niche baam dike change gula dekhabe.
2. Summary-te lekho jemon: `Add Sanctuary season 1 pages`
3. **Commit to main** → tarpor upore **Push origin**.
4. Ekbare sob series na kore **ekta kore series/season push koro** — majhe net
   katle ba atkale bujhte parba koto dur hoise.
5. Push shesh hoile amake bolo, ami check kore dibo chhobi thik jaygay geche kina.

## 6. Ja upload korba NA

- ❌ PDF file (episode PDF website-e lage na, sudhu page chhobi lage)
- ❌ Zip file
- ❌ `contact.jpg`, `raw/` folder
- ❌ Ek-i chhobi duibar (duplicate)
- ❌ Code file bodlano — `index.html`, `css/`, `js/` egula ami handle korbo.
  Tumi sudhu `assets/` ar `series/` folder-e chhobi rakho.

## 7. Netlify connect (ekbar-i)

1. netlify.com → **Add new site → Import an existing project → GitHub** →
   SHADOWSCROLL repo select koro.
2. Build command: **khali rakho** · Publish directory: **`.`** (dot)
   — `netlify.toml` file-e age thekei set kora ache, Netlify nijei bujhbe.
3. **Deploy** chap dao. Site live.
4. Erpor theke: tumi chhobi push korlei ba ami code push korlei **website nije
   nije update** hoye jabe. Alada kore deploy kora lagbe na.

## 8. Pore notun series ashle

1. Amake bolo — ami code-e notun series jog kore push kore dibo, ar bolbo kon
   folder-e chhobi rakhba (jemon `series/last-breath-reaper/season-01/...`).
2. Tumi oi folder-e chhobi copy kore commit + push.
3. Bas, website-e notun series chole ashbe.

## 9. Somossa hoile

- **Chhobi load hocche na / kalo box:** folder-er naam ba file-er naam mile nai.
  Uporer table-er sathe miliye dekho — boro/chhoto letter, `episode-01` vs
  `ep-01`, season number thik ache kina.
- **Push atkay / onek slow:** ekbare kom file push koro (ek season kore).
  Repo boro hoile GitHub majhe majhe slow hoy — tokhon amake bolo, chhobi
  CDN-e soranor bebostha korbo.
- **Bujhte parteso na:** screenshot diye amake bolo, ami bole dibo.
