# Maia García Sacharow – website

One-page site for Maia García Sacharow (catcher, Untouchables Paderborn, Softball Bundesliga).
Built with [Astro](https://astro.build) (static output), plain CSS and a few small vanilla scripts.
No cookies, no analytics, no third-party requests on page load. Fonts (Inter, Inter Tight) are self-hosted.

The original design handoff (brief, mockups, tokens) is described in `HANDOFF.md` and `CLAUDE.md`.
Open items for the owner are listed in **`OPEN-QUESTIONS.md`**.

## Install, run, build

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321 – live reload while editing
npm run build      # static site in dist/
npm run preview    # serve dist/ at http://localhost:4321 to check the build
```

Upload the contents of `dist/` to any static host. Before building for production, set:

| Variable | What it does |
|---|---|
| `SITE_URL` | Public address, e.g. `https://www.example.de`. Used for canonical, hreflang and Open Graph links. |
| `PUBLIC_CONTACT_ENDPOINT` | URL the contact form posts to (Formspree form URL, your own serverless function…). Empty = the form shows its error message and sends nothing. |

Copy `.env.example` to `.env` and fill them in, or set them in your host's build settings.

> Astro is pinned to 7.3.x because 7.4.2+ needs Node ≥ 22.23.4. After upgrading Node, run `npm install astro@latest`.

## Where things live

```
src/
  i18n/en.json, de.json, es.json   all text, one file per language (same keys)
  data/stats.json                  stats: skills cards, Bundesliga offense/defense
  data/highlights.json             the 12 game highlight videos (video id/URL, clip start/end, poster); titles + captions in i18n → highlights.items
  data/media.json                  images, logos + their links, skills video, downloads, Instagram, external links
  assets/                          put image files here (jpg/png/webp/avif/svg)
  sections/                        one component per page section (Hero, Skills, About, Stats, …)
  components/                      Header, Footer, Media (image or placeholder), Placeholder, VideoEmbed, Logo, Icon
  styles/tokens.css                design tokens from the mockup; global.css for shared styles
public/downloads/                  player profile PDF + photo pack ZIP (placeholders now)
```

## Editing stats and text

- **Stats** (every season): edit the `value` fields in `src/data/stats.json`. Keep values as text, exactly as they should appear (e.g. `"7,9 sec"`, `".415"`).
  The Bundesliga section title and subtitle (`"Bundesliga 2026"`, `"20 games in regular season"`) are text, in `src/i18n/*.json` → `bundesliga`.
- **National team table**: edit `src/data/national-team.csv` (one row per tournament; header `Tournament,Year,G,H,2B,3B,HR,RBI,AVG,SLG,OPS,SB,FLDP,SBA,CS,Host`; `Host` is the host country code, CZ / ES / FR, shown as a small flag; a new country needs its flag added in `src/sections/NationalTeam.astro` and its name in `national.countries` in `src/i18n/*.json`). Leave a cell empty for "no data" and it shows as a dash. Values like `0.368` are shown as `.368`. FLDP, SBA and CS appear under "Defense", the rest under "Offense". The source link below the table is `nationalStatsUrl` in `media.json`.
- **Copy**: edit `src/i18n/en.json` (and the same key in `de.json` / `es.json`).
  In `contact.consent`, the words in `{braces}` become the link to the privacy policy.

## Replacing placeholders

Anything still in `[BRACKETS]` is a placeholder and shows as a grey box or bracketed text.

- **Images**: copy the file into `src/assets/` and write its file name into the matching `src` in `src/data/media.json`, e.g.
  `"hero": { "src": "hero.jpg" }`. Astro makes AVIF/WebP versions and sizes automatically. A wrong file name stops the build with a clear error.
  Suggested names and sizes are in `assets/ASSETS.md`.
- **Alt text**: write a short description in the `alt` next to each `src` in `media.json` (currently `[ALT TEXT]`).
- **Logos**: club logos in the About section are `media.json` → `clubLogos` (`"tile": "dark"` gives a black tile).
- **Next game banner**: `src/data/next-games.json` (date and times in Europe/Berlin). The next game shows until the end of its day; with none left the banner is hidden.
- **Honors and Milestones**: `src/data/milestones.json`, wording in `src/i18n/*.json` → `about.milestones`.
- **Videos** (skills video in `media.json` → `skillsVideo`, highlights in `highlights.json`): fill **one** of
  `youtube` (video id or full YouTube link, played via youtube-nocookie.com), `vimeo` (video id, played with Do-Not-Track) or `mp4` (URL, e.g. `/videos/skills.mp4` placed in `public/videos/`).
  For one clip of a long YouTube video, add `start` and `end` in seconds (highlights).
  Set `poster` to an image in `src/assets/` (16:9; 9:16 for the skills video, which is a vertical YouTube Short). Nothing loads from YouTube/Vimeo until the visitor presses play.
- **Stats chart** (Bundesliga section): interactive chart drawn by `src/components/StatsChart.astro`, no library. Data in `src/data/stats-chart.json`: one entry per game in `games` and one value per game in each stat's `values` (`null` = not played). Season totals are added up by the chart. To add a game, append it to `games` and its value to every stat. Wording (stat names, "per game", "Replay" …) is in `src/i18n/*.json` under `bundesliga.chart`.
- **Downloads**: replace the two files in `public/downloads/` (keep the names, or change the paths in `media.json` → `downloads`).
- **Recruiting profile PDF**: texts and open details are in `src/data/profile.json`; the numbers come from `stats.json` and `national-team.csv`. Run `npm run profile` after any change (needs Chrome, Chromium or Brave) to rewrite the PDF in `public/downloads/`. Layout: `scripts/profile/build.mjs`.
- **Instagram**: set `media.json` → `instagram` to the profile URL; the footer then shows the link (hidden while empty).
- **Open Graph image**: put a 1200×630 `og.jpg` in `public/`; it is picked up automatically.
- **Favicon**: none yet. Add `public/favicon.svg` and change the `<link rel="icon">` line in `src/layouts/Layout.astro`.
- **Legal pages**: `src/i18n/*.json` → `legal.impressumText` / `legal.privacyText`. Blank lines start new paragraphs.
- **Footer year**: `footer.copyright` (currently `© [YEAR] …`).

## Adding or finishing a translation

Image descriptions are translated in `src/i18n/alt-texts.json`, keyed by the English `alt` in `media.json`; if you change an English one, change its key there too.

`/` is English, `/de/` German, `/es/` Spanish. `de.json` and `es.json` currently contain the English text marked
`[DE TRANSLATION]` / `[ES TRANSLATION]`. To translate, replace each marked string (and remove the marker).
Placeholders, names, numbers and AVG/OBP/OPS/SLG/RBI stay as they are.

To add a new language (e.g. French):
1. Copy `src/i18n/en.json` to `src/i18n/fr.json` and translate it.
2. Register it in `src/lib/i18n.ts` (`languages`) and in `astro.config.mjs` (`i18n.locales`).
3. Create `src/pages/fr/index.astro`, `src/pages/fr/impressum/index.astro` and `src/pages/fr/privacy/index.astro` (copy the `de` ones and change `lang`).

`npm run i18n:scaffold` regenerates *missing* `de.json` / `es.json` from `en.json` (`-- --force` overwrites them and loses translations).

## Behaviour notes

- Section order is the desktop mockup order on every screen size (Skills before About).
- Header: menu collapses into a hamburger below 1024px (Esc closes, focus is trapped, `aria-expanded` set). The language switcher keeps the section in view (e.g. `/de/#stats`).
- Hero image zooms slowly once (20 s); disabled with `prefers-reduced-motion`.
- Game highlights show 3 items; "Show all highlights" reveals all 12.
- Media Kit photos: `gallery` in `src/data/media.json` (order = page order; `credit` is a key of `photographers` in the same file), files in `src/assets/gallery/`. Clicking one opens the large view (arrow keys, swipe, Esc).
- Contact form: client-side validation, honeypot field `_gotcha` (Formspree's name), posts `FormData` with `Accept: application/json`, shows success/error messages.
