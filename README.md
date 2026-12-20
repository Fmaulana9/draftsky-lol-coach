# DraftSky — LoL Macro Scouting & Draft Manager

Entry for **Cloud9 x JetBrains "Sky's The Limit" Hackathon — Category 2:
League of Legends Macro Scouting & Draft Management**
(deadline 12 Jan 2027, 11:00 am Pacific Time = 13 Jan 2027, 02:00 WIB).

- **Live demo:** https://fmaulana9.github.io/draftsky-lol-coach/
- **Repository:** https://github.com/Fmaulana9/draftsky-lol-coach
- **Methodology:** [METHODOLOGY.md](METHODOLOGY.md) ·
  **Screenshots:** [screenshots/](screenshots/) ·
  **License:** [LICENSE](LICENSE) (MIT)

DraftSky is a coach's board for series play. In one offline page a coach can:

1. **Run the full draft** — standard 20-step pick/ban order (Ban ×6 → Pick ×6 →
   Ban ×4 → Pick ×4) for Blue and Red, with the current step highlighted.
2. **Fearless Draft mode** — toggle on and every champion *picked* in earlier
   games of the series is locked for both teams in later games. Series tracker
   handles Best-of-1/3/5, game score, and per-game pick history.
3. **Champion pool** — 44 champions with roles, tags (engage, poke, scaling,
   split, pick, peel, …), damage type and early/late power ratings. Search by
   name or tag, filter by role (Top / Jungle / Mid / ADC / Support).
4. **Opponent scouting panel** — three seeded sample opponent profiles with
   champion-pool tendencies (pick rate, ban rate against them, win rate),
   side preference, early/late tempo profile, objective first-take rates,
   composition-profile charts, and written coach notes.
5. **Recommendation engine** — top suggested bans (from the scouted opponent's
   comfort picks, discounted if our comp already answers them) and top
   suggested picks (open-role fit, tag synergy with our picks, tag counters to
   their picks, damage-profile balance, deny value, tempo match vs the scouted
   opponent, flex value). **Every suggestion lists plain-English reasons** —
   no black-box score.
6. **Macro plan generator** — from both drafted comps it derives the win
   condition (snowball / scale-and-stall / split / poke-siege / pick /
   teamfight), per-lane priorities from early-power matchups, an objective
   timer checklist you can tick during the game (scuttle, dragon/grubs,
   Herald, Baron, soul/Elder windows, adjusted for the scouted opponent's
   first-dragon tendency), and an "if we fall behind" fallback plan.
7. **Live draft insights** — Fearless pool shrinkage (locked count, % of pool
   remaining, remaining role depth, projected pool by the final game) and a
   transparent draft-strength heuristic (early/late power + AD/AP balance +
   tag diversity; labelled *not a prediction*).
8. **Coach brief export** — one-click `.txt` brief with picks, bans, Fearless
   locks, top suggested bans/picks, win condition and coach notes.
9. **Save / export / import** — state auto-saves to `localStorage` on every
   change; export the whole series as JSON (file download or copy-paste) and
   import it back to share drafts with staff or archive a series.

## How to run

No build step, no server, no dependencies, no network requests.

- **Simplest:** open `index.html` in any modern browser (double-click it).
- **Or serve it:** `python3 -m http.server 8000` in this folder, then visit
  `http://localhost:8000`.

Everything (CSS + JS) is inline in the single `index.html`, so it also works
fully offline — handy on a venue laptop with no internet.

### 60-second demo script

1. Leave Fearless ON, pick *Sample Opponent A* in the scouting panel.
2. Follow the highlighted slot: click champions in the pool (or use the
   recommendation **Ban/Pick** buttons and read the reasons).
3. Finish the draft → press **Generate macro plan** → read the win condition,
   lane priorities, and tick the objective checklist.
4. Press **Record game: Blue wins → next game** → Game 2 opens with all
   Game 1 picks Fearless-locked in the pool.
5. **Export JSON**, reset the series, **Import** it back — state restored.

## Sample-data disclosure (important)

- **All scouting numbers are synthetic**, invented for this demo and labelled
  "sample data" in the UI. They do not come from real matches, the Riot API,
  or any team's data. In a production version, a team would feed in its own
  VOD/stat tracking; the profile shape (tendencies, side/tempo/objective
  rates, comp profile) is designed for exactly that.
- Champion early/late ratings and tags are original editorial estimates for
  the recommendation engine, not official game data.
- Objective timer reference points are generic; verify against the current
  patch before a real match (noted in the UI).
- **No Riot artwork, logos, or game assets are used.** Champion names appear
  as plain text for identification only. Original styling throughout.
  DraftSky is unofficial and not affiliated with or endorsed by Riot Games,
  Cloud9, or JetBrains.

## Tech notes

- Single static `index.html` (~53 KB), vanilla HTML/CSS/JS, zero external
  requests (no CDN, no fonts, no images) — auditable and offline-safe.
- State is one serializable object; export format is versioned
  (`{app:"DraftSky", version:1, state:{…}}`) and import validates shape.
- Recommendation scoring is transparent rule-based logic over tags +
  tendencies, chosen deliberately over ML so a coach can argue with it.

## Submission description draft (Devpost)

**Title:** DraftSky — Macro Scouting & Draft Manager

**Tagline:** Run the draft, scout the opponent, get explained pick/ban
suggestions, and turn the comp into a macro plan — in one offline page.

**What it does:** DraftSky is built for the coach's chair during a League of
Legends series. It runs the full 20-step pick/ban phase with a Fearless Draft
mode that locks champions picked in earlier games, tracks the series score and
history, and keeps a searchable 44-champion pool (roles, tags, damage type,
early/late power). The scouting panel shows an opponent's champion-pool
tendencies, side preference, tempo and composition profiles. On top of that,
the recommendation engine suggests bans and picks with plain-English reasons —
comfort-pick denial, synergy and counter tags, damage balance, tempo match —
so staff can debate the logic instead of trusting a number. Once picks are in,
the macro plan generator derives the win condition, lane priorities, an
objective-timer checklist adjusted to the opponent's habits, and a fallback
plan if the game goes wrong. Everything auto-saves locally and exports/imports
as JSON for sharing with staff. It runs fully offline from a single HTML file:
no accounts, no server, no network.

**How we built it:** Vanilla HTML/CSS/JS in one self-contained file — zero
dependencies, zero external requests. The champion dataset (44 champions with
role/tag/power metadata) and three synthetic opponent profiles are seeded in
code; scoring is transparent rule-based logic over synergy/counter tag graphs
plus scouting tendencies. State is a single versioned JSON object persisted to
localStorage.

**Challenges:** Making recommendations *explainable* rather than merely
numerical; modelling Fearless Draft correctly across a series (picks lock,
bans don't); and keeping the whole tool in one offline file without losing the
polish a coach would expect on match day.

**What's next:** Import real scouting data (CSV/JSON from a team's own
tracking), patch-aware objective timers, draft simulation vs an AI opponent,
and per-player comfort pools.

**Sample-data note for judges:** All scouting figures are synthetic and
labelled as such in the UI; no Riot assets are used, champion names are text
only.

### JetBrains tool usage

**WebStorm 2026.3.2** (All Products Pack code from this hackathon, redeemed
19 Dec 2026) was used for the final build pass on 20 Dec 2026: headless code
inspections (`inspect.sh`, Project Default profile) over the app, capture
script and docs; fixes for the real findings (fractional-pixel CSS, a missing
form label, a simplifiable filter, a grammar error); and WebStorm's formatter
(`format.sh`) over `index.html` and `scripts/capture.cjs`, after which the app
was re-verified end-to-end in a browser and re-inspected (the four fixed
inspection types report zero). Full record: [AI_SHOWCASE.md](AI_SHOWCASE.md).
The `.idea/` folder was generated by WebStorm opening this project.