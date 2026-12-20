# Methodology — DraftSky

**Category 2 (LoL): Macro Scouting & Draft Management System**
Cloud9 x JetBrains "Sky's The Limit" Hackathon 2026

## The coaching problem

On match day a League of Legends coach juggles three artefacts that do not
talk to each other: a draft sheet (who banned/picked what, in which order),
a scouting document (what the opponent likes to pick and how they play), and
a macro plan (how the drafted composition actually wins). Fearless Draft
makes the spreadsheet approach actively dangerous: champions *picked* in
earlier games are locked for both teams for the rest of the series, so one
stale cell can produce an illegal pick or waste a comfort champion the team
needed in Game 3. DraftSky puts all three artefacts on one page that works
offline on a venue laptop.

## Approach

1. **Model the draft as data, not cells.** The standard 20-step order
   (Ban x6, Pick x6, Ban x4, Pick x4) is an explicit sequence; the board
   always highlights the current slot, and illegal assignments (already
   picked, banned, or Fearless-locked) are refused with the reason shown.
   Series state — score, per-game pick/ban history, Fearless lock list —
   is one serializable object, auto-saved to `localStorage` and
   exportable/importable as versioned JSON.

2. **Make Fearless pool shrinkage visible.** The insight bar shows how many
   champions are locked, what percentage of the pool remains, the remaining
   role depth (e.g. "ADC 6"), and a projection of pool size by the final
   game. That answers the Category 2 question "how does the draft strategy
   shift in a Game 3/4/5 scenario?" with a number the coach can plan around:
   do not spend every comfort pick in Game 1.

3. **Scouting as structured tendencies.** Each opponent profile carries
   champion-pool tendencies (pick rate, ban rate against them, win rate),
   side preference, early/late tempo, first-objective rates, composition
   profile and written coach notes. **The three seeded profiles are
   synthetic sample data, labelled as such in the UI** — they demonstrate
   the shape a team's own VOD/stat tracking (or GRID data) would fill.
   No Riot artwork or assets are used; champion names are plain text.

4. **Recommendations that explain themselves.** Ban suggestions score
   opponent comfort (pick rate x win rate, discounted when our current comp
   already answers the champion's pattern). Pick suggestions score open-role
   fit, synergy tags with our picks, counter tags against theirs, AD/AP
   balance, deny value against the scouted pool, tempo match and flex value.
   Every suggestion lists plain-English reasons, so staff can argue with the
   logic instead of trusting a black-box number. The live draft-strength bar
   is labelled a heuristic, not a win prediction, for the same reason.

5. **Close the loop with a macro plan.** From both drafted compositions the
   generator derives the win condition (snowball / scale-and-stall / split /
   poke-siege / pick / teamfight), per-lane priorities from early-power
   matchups, an objective-timer checklist adjusted for the scouted
   opponent's first-dragon tendency, and a fallback plan. A one-click coach
   brief (.txt) exports picks, bans, Fearless locks, top suggestions and the
   win condition for staff.

## Why one offline HTML file

Coaches work in venues with unreliable Wi-Fi and locked-down laptops.
DraftSky is a single static `index.html` (vanilla HTML/CSS/JS, zero
dependencies, zero network requests): double-click it, or open the hosted
demo. State never leaves the browser unless the coach exports it.

## Limitations (stated plainly)

- Scouting numbers are synthetic samples, not real match or GRID data; the
  profile schema is designed to ingest a team's own tracking export.
- Champion tags and early/late ratings are original editorial estimates.
- Objective timers are generic reference points; verify against the current
  patch before a real match (noted in the UI).
- Draft strength is a transparent heuristic, not a trained win-rate model.

## What's next

Import real scouting data (CSV/JSON, including GRID exports), patch-aware
objective timers, per-player comfort pools, and draft simulation against an
AI opponent that drafts from the scouted tendencies.
