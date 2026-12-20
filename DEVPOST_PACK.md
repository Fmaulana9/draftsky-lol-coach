# Devpost submit pack — DraftSky (copy-paste ready)

Hackathon: Cloud9 x JetBrains "Sky's The Limit" 2026 — https://cloud9.devpost.com/
Deadline: **12 Jan 2027, 11:00 am Pacific Time = 13 Jan 2027, 02:00 WIB**
(verified on the official rules page, 20 Dec 2026). Drafts can be saved and
edited on Devpost any time before the deadline; no changes after it ends.
Judging 27 Jan–3 Feb 2027; winners on/around 8 Feb 2027.
Category 2 prize: Best $6,000 / Runner-up $2,000 (+ gift card, JetBrains
All Products Pack, GDC trip for Best).

## Fields

- **Project title:** DraftSky — Macro Scouting & Draft Manager
- **Tagline:** Run the draft, scout the opponent, get explained pick/ban
  suggestions, and turn the comp into a macro plan — in one offline page.
- **Category:** Category 2 (LoL): Macro Scouting & Draft Management System
- **Try it out / working demo:** https://fmaulana9.github.io/draftsky-lol-coach/
- **Code repository (public, MIT):** https://github.com/Fmaulana9/draftsky-lol-coach
- **Demo video (public YouTube, < 3:00):** _TO FILL after upload — local file
  `draftsky-demo.mp4`, 81 seconds, captioned live interaction_
- **Methodology write-up:** paste METHODOLOGY.md (also linked from the repo:
  https://github.com/Fmaulana9/draftsky-lol-coach/blob/main/METHODOLOGY.md)
- **Bonus prize (Best AI-Powered Workflow Story) URL:**
  https://github.com/Fmaulana9/draftsky-lol-coach/blob/main/AI_SHOWCASE.md
- **Built with:** HTML, CSS, JavaScript, WebStorm
- **Images:** screenshots/1-draft-board.jpg … 5-fearless-game2.jpg (in that order)
- **Team:** solo

## Description (paste)

### Inspiration

On match day a League of Legends coach juggles a draft sheet, a scouting
document and a macro plan that never talk to each other. Fearless Draft makes
spreadsheets actively dangerous: champions picked in earlier games are locked
for both teams for the rest of the series, so one stale cell can produce an
illegal pick — or waste a comfort champion the team needed in Game 3.

### What it does

DraftSky is built for the coach's chair during a League of Legends series. It
runs the full 20-step pick/ban phase with a Fearless Draft mode that locks
champions picked in earlier games, tracks the series score and history, and
keeps a searchable 44-champion pool (roles, tags, damage type, early/late
power). An insight bar shows Fearless pool shrinkage — locked count, percentage
of the pool remaining, remaining role depth, and a projected pool size by the
final game — plus a transparent draft-strength heuristic. The scouting panel
shows an opponent's champion-pool tendencies, side preference, tempo and
composition profiles. On top of that, the recommendation engine suggests bans
and picks with plain-English reasons — comfort-pick denial, synergy and
counter tags, damage balance, tempo match — so staff can debate the logic
instead of trusting a number. Once picks are in, the macro plan generator
derives the win condition, lane priorities, an objective-timer checklist
adjusted to the opponent's habits, and a fallback plan if the game goes wrong.
A one-click coach brief (.txt) exports the whole picture for staff. Everything
auto-saves locally and exports/imports as JSON. It runs fully offline from a
single HTML file: no accounts, no server, no network.

### How we built it

Vanilla HTML/CSS/JS in one self-contained file — zero dependencies, zero
external requests. The champion dataset (44 champions with role/tag/power
metadata) and three synthetic opponent profiles are seeded in code; scoring is
transparent rule-based logic over synergy/counter tag graphs plus scouting
tendencies. State is a single versioned JSON object persisted to localStorage.
JetBrains tooling: see the tooling explanation below.

### Challenges

Making recommendations *explainable* rather than merely numerical; modelling
Fearless Draft correctly across a series (picks lock, bans don't); showing
pool shrinkage so Game 3/5 planning is a number, not a feeling; and keeping
the whole tool in one offline file without losing the polish a coach would
expect on match day.

### What's next

Import real scouting data (CSV/JSON from a team's own tracking, including GRID
exports), patch-aware objective timers, draft simulation vs an AI opponent,
and per-player comfort pools.

### Sample-data note for judges

All scouting figures are synthetic and labelled as such in the UI; they do not
come from real matches, the Riot API, or any team's data. No Riot artwork,
logos or game assets are used; champion names appear as plain text for
identification only. DraftSky is unofficial and not affiliated with or endorsed
by Riot Games, Cloud9, or JetBrains.

## JetBrains tooling explanation (paste — verify wording vs AI_SHOWCASE.md)

We used **JetBrains WebStorm 2026.3.2** (All Products Pack code from this
hackathon, redeemed 19 Dec 2026) for the final build pass. Headless code
inspections (`inspect.sh`, Project Default profile) ran over the app, the
capture script and the docs; we fixed the real findings — fractional-pixel CSS
that renders inconsistently across browsers, a missing form label on the JSON
import/export box, a simplifiable search filter, and a grammar error caught by
Grazie. WebStorm's formatter (`format.sh`) then reformatted `index.html` and
`scripts/capture.cjs` to a consistent code style, after which we re-verified
the app end-to-end in a browser (full 20-step draft, macro plan, Fearless
Game 2) and re-ran inspections: the four fixed inspection types report zero,
and the remaining reports are documented false positives (dynamically-added
CSS classes, our `$()` DOM helper read as jQuery, Node globals in the capture
script). The `.idea/` folder in the repo was generated by WebStorm. Full
record: AI_SHOWCASE.md in the repository.

## Video upload metadata

- **Title:** DraftSky — LoL Macro Scouting & Draft Manager (Cloud9 x JetBrains Hackathon)
- **Visibility:** Public (rules require publicly visible on YouTube)
- **Description:**

```
DraftSky runs the full League of Legends pick/ban phase (including Fearless
Draft), scouts opponent tendencies, explains every suggested ban/pick, and
turns the finished draft into a macro plan — in one offline page.

Live demo: https://fmaulana9.github.io/draftsky-lol-coach/
Code (MIT): https://github.com/Fmaulana9/draftsky-lol-coach

Built for the Cloud9 x JetBrains "Sky's The Limit" Hackathon 2026,
Category 2 (LoL): Macro Scouting & Draft Management System.
Scouting data shown is synthetic sample data, labelled in the UI.
Unofficial tool; not affiliated with Riot Games, Cloud9, or JetBrains.
```

## Submit-day checklist (browser steps)

1. Upload `draftsky-demo.mp4` to YouTube **public** with the metadata above;
   copy the URL into this pack and the Devpost form.
2. Open https://cloud9.devpost.com/ signed in; confirm registration; create /
   open the project draft.
3. Fill every field from this pack; upload the 5 screenshots in order.
4. Select Category 2; add demo, repo, video, methodology and bonus-prize URLs.
5. Open the hosted demo in a fresh profile and run the 60-second script
   (README) end-to-end.
6. Submit **before 13 Jan 2027 02:00 WIB** (aim 11–12 Jan); screenshot the
   confirmation; note that edits close at the deadline.
