# Site content – English (source of truth)

Rules from the client (Jaime):
- Use the real text and numbers below **exactly as written** (including "7,9 sec" with a comma).
- Everything in `[BRACKETS]` is a placeholder still to be supplied. Keep it visible as a placeholder; do not invent text, quotes, reviews or numbers.
- German (DE) and Spanish (ES) versions: not written yet. See CLAUDE.md for how to handle them.

---

## 1. Header (sticky)
- Left: **Maia García Sacharow**
- Menu: Skills · About · Bundesliga · National Team · Highlights · Media · Contact
- Language switcher: EN · DE · ES

## 2. Hero
- Background: [HERO IMAGE, 16:9] (player photo; slow zoom later)
- Headline (2 lines): **Maia** / **García Sacharow** (all white)
- Below headline: Catcher
- Buttons: "Watch skills video" (→ #skills) · "See stats" (→ #stats) · "Download recruiting profile" (→ PDF)
- Right-hand text: "Catcher for the Untouchables Paderborn and the German National Teams U-18 and U-22"

## 3. Skills
Title: **Skills**
- [SKILLS VIDEO, 16:9] – routine and mechanics drills for scouts and sponsors
- Video centred, stat cards centred below (desktop 5 per row, phone 2). Cards 2–6 in the accent colour:

| Label | Value |
|---|---|
| Bats / Throws | R/R |
| Throwing speed | 70 mph |
| Pop time | 1.73 s |
| Exit velocity | 61 mph |
| Home to first | 3.26 s |
| 60-yard dash | 7.9 s |
| Height | 1.65 m |
| Weight | 60 kg |
| Birth year / Graduation year | 2009 / 2028 |
| Team | Untouchables Paderborn |

## 4. About
Label: About. Order: text and photo, club logos, official stats link, Honors and Milestones.

I started playing baseball at 12, and although I loved to catch from the beginning, I'll admit my pitching wasn't bad either. I played with the Berlin Wizards until I was 15. Then softball caught me, and I became the catcher for the Berlin Ravens in the local league.

At 14, I was called up to the German National Team for the first time. I played my first European Championship, the U15.

Then the Ravens moved up to the Bundesliga, and in 2025, at 15, I made my debut in Germany's top league.

That same year I left Berlin for Paderborn. I now live at the sports boarding school and play for the Untouchables, where I played my second Bundesliga season in 2026.

My days are a mix of school (Gymnasium Schloss Neuhaus, 12th grade), daily training at the sport facilities, and games on the weekends.

Along the way, I've represented Germany at European Championships with both the U18 and the U22 National Teams.

- Logos (links): Berlin Wizards · Berlin Ravens · Untouchables Paderborn · Sportinternat Paderborn
- "Here you can check all career stats as part of the German Baseball and Softball Federation:" + federation logo → https://www.baseball-softball.de/spielbetrieb/statistik-person/?bsm_category=offense&bsm_person=84996
- Honors and Milestones (collapsed): entries in `src/data/milestones.json`, wording in `src/i18n/en.json`

## 5. German Softball Bundesliga (anchor #stats, menu "Bundesliga")
- Next game banner: games in `src/data/next-games.json`
- "The complete schedule for the Bundesliga 2027 regular season can be seen here" → https://www.baseball-softball.de/spielbetrieb/softball-bundesliga/spielplan-ergebnisse/?bsm_league=6494

### Subsection: Bundesliga 2026
- Background: [BACKGROUND IMAGE] – the player stands in the middle of the photo
- Title: **Bundesliga 2026**
- Subtitle: 20 games in regular season
- **Offense** (left on desktop)
  - Highlight cards (large, accent colour): AVG .415 · OBP .506 · OPS 1.199 · Stolen bases 15
  - Small cards: Runs 30 · Hits 27 · RBI 16 · Home runs 2 · Doubles 8 · Triples 2 · SLG .692
- **Defense** (right on desktop): Fielding .993 · Passed balls 3 · Runners caught stealing 8 · Stolen bases allowed 20 · Caught-stealing rate 29%
- Below the band: "Official stats:" + link https://www.baseball-softball.de/spielbetrieb/softball-bundesliga/statistiken-softball-bundesliga-nord/
  (link text used in mockup: "baseball-softball.de › Softball Bundesliga Nord")
- [STATS CHART] (70% width centred on desktop, full width on phone), then the same "Official stats:" link again

## 6. German National Team (anchor #national)
Title: **German National Team**
- One photo (no slider): [PHOTO – national team uniform], portrait 4:5 on desktop, 16:9 on phone
- Caption: "Photo: © Patrick Mohr" – "© Patrick Mohr" links to https://www.instagram.com/bypatrickmohr/
- Table [NATIONAL TEAM TOURNAMENTS], columns: Year · Team (U18/U22) · Tournament · Result · [KEY STATS]
  Rows: [YEAR] · [TEAM] · [TOURNAMENT] · [RESULT] · [KEY STATS] (number of rows to be supplied)

## 7. Game Highlights (anchor #highlights)
Title: **Game Highlights**
- 12 items (title – caption – video):
  1. Caught Stealing – Europe Cup 2026 playing with the U22 German National Team against Italy – https://youtu.be/QJfwJ8hicT4
  2. Caught Stealing (third base) – Bundesliga game 2026 against the Hamburg Knights – https://youtu.be/7K57qKWIvhY (clip 6303–6333 s)
  3. Bunt – Europe Cup 2026 playing with the U22 German National Team against Ireland – https://youtu.be/JWQkuhY8h0E
  4. Sacrifice fly – Bundesliga game 2026 against Cologne Cardinals – https://youtu.be/MWa7dCJYwKo
  5. Three-run home run – Bundesliga game 2026 against the Wesseling Vermins – https://youtu.be/_SLxGxfh8m0 (clip 11489–11526 s)
  6. Grand Slam – Bundesliga game 2026 against the Wesseling Vermins – https://youtu.be/_SLxGxfh8m0 (clip 16383–16421 s)
  7. Double – Europe Cup 2026 playing with the U22 German National Team against Ireland – https://youtu.be/tbDKqnbTl3c
  8. Double 1 RBI – Europe Cup 2026 playing with the U22 German National Team against Italy – https://youtu.be/y62D9_U_rco
  9. Triple 1 RBI – Europe Cup 2026 playing with the U22 German National Team against Ireland – https://youtu.be/d0_bt0Kxo9E
  10. Triple – Europe Cup 2025 playing with the U18 German National Team against Great Britain – https://youtu.be/V5oeBOoHq4M
  11. Triple – Europe Cup 2024 playing with the U15 German National Team against Croatia – https://youtu.be/MOPAn_YVhtM
  12. Inside-the-park home run – Europe Cup 2024 playing with the U15 German National Team against Croatia – https://youtu.be/nQW1eCBSZiE
- Button: "Show all highlights" (UI label when expanded: "Show fewer")

## 8. Media Kit (anchor #media)
Title: **Media Kit**
- Gallery: 12 competition photos (4:3), each with its credit: 1–6 Photo: © Patrick Mohr · 7–8 Photo: © Adam Kazmierczak · 9–12 Photo: © Jaime García
- Button: "Download recruiting profile (PDF)" → same PDF as in the hero
- Button: "Download photo pack" → [PHOTO PACK ZIP]

## 9. Contact (anchor #contact)
Title: **Contact**
Fields: Name · Email · Message · checkbox "I agree to the privacy policy" · button "Send"

## 10. Footer
- Maia García Sacharow
- Links: Impressum · Privacy Policy (Instagram link to be added once there is an account)
- Copyright: © [YEAR] Maia García Sacharow
