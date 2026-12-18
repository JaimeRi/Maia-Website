# Build brief: Maia García Sacharow – one-page website

You are building a production one-page website from an approved design mockup.
Read this file first, then `content/content.en.md` (all copy) and `design/tokens.css` (all colours, type and spacing).
Look at `mockup/screenshots/` for the visual target and open `mockup/static-html/*.html` in a browser for exact measurements (they are the mockup boards as plain HTML with inline styles).

## 1. Goal and audience
- Present Maia García Sacharow (catcher, Untouchables Paderborn, Softball Bundesliga; German national teams U18 & U22) to **scouts and sponsors**, and keep track of her games and stats.
- Audience: scouts, coaches, sponsors, family. **Most visitors are on phones**, so build mobile-first.
- Most important action: **watch the skills video and see the stats**. Both are reachable from the hero buttons.

## 2. Non-negotiable content rules
- Use the text and numbers in `content/content.en.md` **exactly** as written. Do not reword them, fix them or translate them yourself.
- Anything in `[BRACKETS]` is a placeholder. Render it as a visible, styled placeholder: grey box plus label for images and videos, bracketed text for copy. Make placeholders trivial to replace later (see §6).
- **Invent nothing**: no extra marketing text, quotes, testimonials, numbers or icons from stock sets.
- Club logos are grey placeholder boxes labelled with the club name until real files arrive.

## 3. Recommended stack (adjust if the owner prefers something else)
- **Astro** (static output) + plain CSS (custom properties from `design/tokens.css`), no CSS framework, minimal JS (vanilla, a few small scripts).
- Content in data files (e.g. `src/content/en.json` or Markdown/YAML) so stats and copy can be updated without touching components. Stats change every season, so keep them in one data file.
- Fonts: **Inter** and **Inter Tight**, **self-hosted** (e.g. `@fontsource/inter`, `@fontsource/inter-tight`). Don't load Google Fonts from Google's CDN: the site is German and that is a GDPR issue.
- Output must be a static site that can be hosted anywhere. The hosting provider is not decided yet.

## 4. Languages
- Routes: `/` (EN, default), `/de/`, `/es/`. The language switcher (EN · DE · ES) sits in the header and links to the same section in the other language. Set `lang` and `hreflang` correctly.
- Only English copy exists. Create `de.json` / `es.json` with the same keys, filled with the English text marked `[DE TRANSLATION]` / `[ES TRANSLATION]`, and do **not** machine-translate. The owner will supply translations.
- Proper names, numbers and stat abbreviations (AVG, OBP, OPS, SLG, RBI) stay the same in all languages.

## 5. Page structure – section order (final)
Follow the **desktop** mockup order:
1. Header (sticky) → 2. Hero → 3. **Skills** → 4. **About** → 5. Bundesliga 2026 (`#stats`) → 6. Career → 7. German National Team → 8. Game Highlights → 9. Coaches → 10. Media Kit → 11. Contact → 12. Footer

Note: the phone mockup boards still show About *before* Skills. The owner moved About below Skills on desktop afterwards. Use the desktop order on all screen sizes, and flag it to the owner in your summary in case they want About first on phones.
Menu order stays: About · Skills · Stats · Career · National Team · Highlights · Coaches · Media · Contact (anchor links, smooth scroll, offset for the sticky header).

### Section-by-section notes
**Header** – 64px (56px phone), `rgba(14,14,14,.84)` + `backdrop-filter: blur(20px)`, 1px bottom keyline. Name left (Inter Tight 600), menu centre (13px), language pill right (active language filled light). Below ~1024px the menu collapses into a **hamburger** (2-line icon, ≥44px target) that opens a full-width panel with large links (28px Inter Tight) and the language switcher. Close it on link click and on Esc, trap focus while open, and set `aria-expanded`.

**Hero** – Full-width, 780px tall on desktop (≈ 100svh, min 640px on phone). Image fills it (`object-fit: cover`, 16:9 source). Overlay: horizontal dark gradient (left 88% → middle 45% → right 70% black) **plus** a bottom fade to the page black (phone: vertical gradient, darker at the bottom). **Slow zoom** on the image (CSS `transform: scale(1)→scale(1.08)` over ~20s, ease-out, once, no loop), disabled under `prefers-reduced-motion`. Text block bottom-left: name in 2 lines (96px / 52px phone, **all white**), roles line, two pill buttons. Right: short text with a 2px accent-coloured left rule (moves under the name on phone). Bottom: 2 logo links.

**Skills** – Title, then 60/40 grid: video (16:9, rounded 28px, big round play button) | 2-column grid of 8 stat cards (label 12px muted, value 28px Inter Tight). Phone: video on top, 2-column grid below.

**About** – Desktop: text left (27px Inter Tight 500, small "About" label above) + portrait photo (4:5, 460px column) right, vertically centred. Phone: text, then photo below.

**Bundesliga 2026** – Full-width band, background photo + overlay. **The player stands in the middle of the photo**, so on desktop the overlay is a horizontal gradient that is dark at both edges and light in the centre, and the layout is a 3-column grid `400px | 1fr (empty) | 400px`. Keep the middle column empty so she stays visible.
- Top centre: "Bundesliga 2026" (80px) + "20 games in regular season".
- Left, Offense: 2×2 large cards (values 52px, accent colour) + 3-column grid of 7 small cards.
- Right, Defense: 3 stacked wide cards (label left, value 52px right), heading right-aligned.
- Cards: `rgba(14,14,14,.8)` + blur, 1px steel outline, 28px radius (small cards 18px).
- Phone: title, then about 340px of clear space showing the player, then Offense (2×2 + 3-col) and Defense stacked.
- Under the band: small centred "Official stats:" link. Then [STATS CHART] (70% width centred, 2:1, phone full width 4:3) and the same link again. The chart itself is a placeholder for now. Build a slot that can later take an SVG or `<img>`.

**Career** – Desktop: title left column (280px), text right (19px, line-height 1.58), "All career stats:" link below. Then 6 logo links in one row (phone: 3×2 grid).

**German National Team** – Desktop grid `320px | 1fr`: one portrait photo (4:5) with caption "Photo: © Patrick Mohr" + a **real `<table>`** in a rounded panel taking the wider column. Phone: photo (16:9) on top, table below inside an `overflow-x: auto` wrapper with a small → hint. **No slider.**

**Game Highlights** – 3-column grid (phone 1 column) of video cards: 16:9 thumbnail with a play button, [GAME TITLE] (17px semibold), [DATE] (14px muted). **Collapsed by default**: desktop shows the first row (3), phone shows the first 3. The "Show all highlights" button reveals all 12 (`aria-expanded`, the label changes to "Show fewer"). No auto-play anywhere.

**Coaches** – 3 cards in a row (phone stacked): round photo (96px / 80px), accent-coloured opening quote mark, quote placeholder (21px Inter Tight), divider, [NAME] + role. Use `<figure>` / `<blockquote>` / `<figcaption>`.

**Media Kit** – Title with the two buttons on the same row (desktop) or under the gallery (phone, full-width). Gallery 4×2 (phone 2×4), 4:3, 20px radius. Clicking a photo can open a simple accessible lightbox (optional, no auto-advance). Download buttons link to files in `public/downloads/` (placeholders for now).

**Contact** – Centred box (max 520px, panel colour, 28px radius). Pill inputs, textarea, required privacy checkbox (label links to the Privacy Policy), Send button. **No backend is defined.** Build the form with client-side validation and post to a configurable endpoint (`PUBLIC_CONTACT_ENDPOINT` env var, e.g. Formspree / a serverless function). Show success and error states. Add a honeypot field against spam. Don't add tracking.

**Footer** – Name, © [YEAR] Maia García Sacharow, links Impressum · Privacy Policy · [INSTAGRAM]. Create `/impressum` and `/privacy` (and language variants) as placeholder pages with `[IMPRESSUM TEXT]` / `[PRIVACY POLICY TEXT]`. These are legally required in Germany, and the owner supplies the text.

## 6. Media handling
- Images: use Astro `<Image>` / `<picture>` with AVIF/WebP, `width`/`height` set, `loading="lazy"` except the hero (`fetchpriority="high"`).
- Videos: host is not decided (YouTube / Vimeo / self-hosted). Build one `VideoEmbed` component that shows a poster + play button and **only loads the player on click** (privacy and speed). Support `youtube-nocookie.com` ids, Vimeo ids and MP4 URLs through props.
- Placeholders: one `Placeholder` component (grey `#2a2a2d` box + centred label, the correct aspect ratio and radius). Every image or video slot takes `src?`: if empty, render the placeholder with its `[LABEL]`.
- See `assets/ASSETS.md` for the full list of assets needed, with ratios and suggested filenames.

## 7. Visual rules (from the style reference, as adapted)
- Dark, calm "exhibition" look: black stage, charcoal bands (`--gradient-band`) alternating with plain black sections. Strong typography, large numbers, lots of space.
- **Accent `#f92b40`** only for stat numbers, quote marks and the hero text rule. Keep it for display sizes (≥24px), because it is too low-contrast for small text on black.
- **Action `#0191a5`** for filled buttons only, with white button text. Check contrast. If it fails WCAG AA for the 15px label, raise the label to 17px semibold, or ask the owner about dark text.
- Links: `#2fb6c9`.
- No drop shadows, only 1px outlines. Radii 28px (media and cards), 18–20px (small cards and thumbnails), pills for buttons and inputs.
- Icons: only the few simple inline SVGs from the mockup (play, arrow, download, hamburger). No icon libraries.
- Must not look like a generic template. The reference site of another player (jana-sistig.com) was deliberately **not** copied. Avoid trading-card, flag or flip-card motifs.

## 8. Quality bar
- Mobile-first, fluid between 360px and 1440px+; container max 1200px.
- Accessibility: semantic landmarks, one `<h1>` (the name), headings in order, visible focus, ≥44px tap targets, alt text props on every image (placeholder alt "[ALT TEXT]"), WCAG AA contrast, `prefers-reduced-motion` respected.
- Performance: Lighthouse ≥ 95 on mobile for Performance, Accessibility, Best Practices and SEO; no layout shift from images or fonts (`font-display: swap` plus size-adjusted fallbacks).
- SEO: title "Maia García Sacharow – Catcher, Softball Bundesliga", meta description `[META DESCRIPTION]`, Open Graph image `[OG IMAGE]`, `Person` JSON-LD using only facts from the content file.
- No cookies, analytics or third-party requests on page load.

## 9. Deliverables
1. Astro project with README (install, dev, build, how to edit stats and copy, how to replace placeholders, how to add a translation).
2. All sections above, working on phone and desktop, matching the screenshots.
3. A short list of every remaining `[PLACEHOLDER]` and open question for the owner, including the About/Skills order on phones, the contact endpoint, the video host, the career logo URLs, and the DE/ES copy.

## 10. Reference files in this package
- `content/content.en.md` – all copy, numbers and links (source of truth).
- `design/tokens.css` – drop-in CSS variables.
- `mockup/screenshots/` – rendered boards: desktop part 1 (Header→Career), desktop part 2 (National Team→Footer), phone part 1, phone part 2. Screenshots use fallback fonts; the real site uses Inter and Inter Tight.
- `mockup/static-html/` – the same boards as standalone HTML with inline styles: exact sizes, colours and spacing to copy from.
- `mockup/source/` – original design-tool files (`.dc.html`), for reference only.
- `design/style-reference-DESIGN_iphone18.md` – the owner's original style reference (Apple-like dark theme). The colours in tokens.css override its blue.
- `design/layout-sketch-maiaMockup.png` – the owner's first hand sketch (an early version, so the section list in this file wins).
