# Open questions and remaining placeholders

## Decisions for the owner

1. ~~**Button text colour.**~~ Decided 18 Dec: black text on the teal buttons (5.6 : 1, passes WCAG AA). Set in `src/styles/global.css` → `--color-action-text`.
2. **About before Skills on phones?** The site uses the desktop order everywhere (Skills, then About). The phone mockup boards showed About first. Say if you want About first on phones only.
3. **Hero layout with the real photo.** Because the player is in the middle of the photo, the hero no longer has text over her: on desktop the name block sits left of her and the short text right of her (the name is about 62px at 1440px wide instead of 96px, so it doesn't cover her); on phones and tablets the photo is shown on top and the text below it. The hero alt text was written as "Maia in catcher's gear kneeling behind home plate, smiling and giving a thumbs-up" (`media.json` → `hero.alt`), please check it.
3b. **Hero name size on phones.** With the real Inter Tight font, "García Sacharow" at 52px does not fit on one line on phones narrower than ~420px (the mockup used a fallback font). The name scales down slightly (about 44–49px on common phones) so it stays on 2 lines, as specified.
4. **Contact form backend.** No endpoint yet. Choose a service (e.g. Formspree) or a serverless function and set `PUBLIC_CONTACT_ENDPOINT`. Until then the form validates but shows its error message and sends nothing.
5. **Contact form messages.** The brief has no wording for validation, sending, success and error messages, so plain functional English messages were added in `src/i18n/en.json` → `contact` (`errorName`, `errorEmail`, `errorMessage`, `errorConsent`, `sending`, `success`, `error`). Please approve or reword. The same applies to a few screen-reader / UI labels in `ui` (Skip to content, Open menu, Close menu, Close, Play video, Enlarge photo).
6. ~~**Video host.**~~ Decided 18 Dec: YouTube. The skills video (Short `K7AVGoI8BEA`) is in, as a tall 9:16 frame left of the stat cards, loading only on click via youtube-nocookie.com. "Watch skills video" in the hero scrolls to it and starts it. Its cover picture is the screenshot Jaime sent (`src/assets/skills-poster.jpg`, 408×726 px: sharp on phones, slightly soft on high-resolution desktop screens; a larger still can replace it). The 12 highlights are in too (21 Dec). **Still open: streaming rights** for the highlight videos and their cover pictures, which Jaime is clarifying; settle this before the site goes public. The **Privacy Policy** text should mention the YouTube embed.
7. **Domain / hosting.** Set `SITE_URL` once the domain is known (needed for correct canonical, hreflang and Open Graph URLs).
8. **Legal page URLs.** `/impressum/` and `/privacy/` are used in every language (`/de/privacy/`, …). Say if you want e.g. `/de/datenschutz/` instead.
9. **Footer year.** `© [YEAR]` is kept as a placeholder. It can show the current year automatically if you prefer.
10. **Favicon.** None supplied; the site currently has none.
11. **National team table rows.** Done: the table now shows the 4 tournaments from `GermanTeamStats.csv` (`src/data/national-team.csv`).
12. **Photographer credit and permission for the Bundesliga photo.** The band's background (`src/assets/stats-bg.jpg`, from `Druk-09976.jpg`) carries the watermark "Adam Kazmierczak Photography" in its bottom-left corner. It was left in as asked. A written credit "Photo: © Adam Kazmierczak" now sits on the photo, linking to his Instagram (@kazmierczak1983); change it in `statsBackground.credit` in `src/data/media.json`. Still open: please confirm the photographer allows its use on the site. The same question applies to the hero and About photos, whose photographers aren't named yet.

## Content and assets still missing

| Where | Placeholder |
|---|---|
| SEO | `[META DESCRIPTION]`, `[OG IMAGE]` (1200×630, save as `public/og.jpg`) |
| Hero | ~~2 logos~~ added 21 Dec (hero photo added 18 Dec: `src/assets/hero.jpg`) |
| Skills | `[HEIGHT]`, `[WEIGHT]` |
| Bundesliga 2026 | ~~`[STATS CHART]`~~ done: interactive chart from Jaime's file |
| Career | ~~6 logos + links~~ added 21 Dec (`src/assets/logos/`). **Ravens**: their site is under construction (Jaime, 21 Dec 2026); the logo in use comes from bsvbb.de, check logo and link again once their site is up |
| National Team | ~~photo and table~~ done.  Photo credit © Patrick Mohr confirmed. |
| Game Highlights | ~~videos, titles~~ done (captions replace `[DATE]`). Spelling and the sacrifice fly opponent (Cologne Cardinals) confirmed 21 Dec. |
| Coaches | `[COACH PHOTO 1–3]`, 3 quotes, 3 × `[NAME]` |
| Media Kit | ~~photos~~ done (12 with credits; descriptions for screen readers in `media.json` → `gallery` were written by Claude, please check). `[PHOTO PACK ZIP]` (placeholder file in `public/downloads/`). **Recruiting profile PDF** (first draft 22 Dec, linked from the hero and here): fill in every `[…]` in `src/data/profile.json`, plus height and weight in `stats.json`, before the site goes public. The parent phone number is left out for now (Jaime, 28 Dec 2026) |
| Footer | `[INSTAGRAM]` URL, `[YEAR]` |
| Legal | `[IMPRESSUM TEXT]`, `[PRIVACY POLICY TEXT]` |
| All images | `[ALT TEXT]` descriptions |
| Languages | German and Spanish copy: every string marked `[DE TRANSLATION]` / `[ES TRANSLATION]` in `src/i18n/de.json` / `es.json` |

## Technical notes

- Lighthouse could not be run on this machine (no Chrome binary). Checked instead in the browser: no third-party requests on load, all text passes AA contrast, one `<h1>`, working menu, highlights toggle and form validation on phone and desktop.
- `npm audit` reports moderate advisories in Astro's own build tooling (svgo/css-what) that do not affect the generated static site; they go away with `npm install astro@latest` after upgrading Node to ≥ 22.23.4.
