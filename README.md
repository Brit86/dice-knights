# Dice Knights — Family Quest Log

A single-file web app for tracking the family's Louisiana Renaissance Festival
(LARF) quests. One big list of all 124 quests from the three quest boards
photographed at the faire on 29 Nov 2026, with a tick column for each player
in the party. Every quest has an editable difficulty (1–10, easiest first)
and editable rewards (▲ XP, ◆ Zenni), and finished quests sink into
Completed and then Claimed sections at the bottom. A search box at the top
of the list finds quests by word or board, and the party itself is
configurable — a fresh install starts with one player ("Player 1"), and
you can add, rename and remove players. Works offline — no accounts, no
server, no internet needed.

## Files

- `index.html` — the whole app. Open it in any browser (or publish it to
  GitHub Pages; it is one self-contained file).
- `quests.json` — the 124 transcribed quests (source data).
- `logo.webp` — the DiceKnights South logo.
- `build.py` — regenerates `index.html` from `quests.json` + `logo.webp`
  (embeds the logo as base64 and the quests as JSON). Run `python3 build.py`
  after editing the source data.
- `sw.js` — service worker. Caches the app shell on first load so the app
  opens with no signal at all (see "Install & offline" below).
- `manifest.webmanifest` — install manifest (name, colours, icons) so the
  app installs as a standalone app on phones.
- `icon-192.png`, `icon-512.png`, `icon-180.png` — app icons generated
  from `logo.webp` (180×180 is the iOS home-screen icon).

## Install & offline

The app is fully offline-capable once it has loaded once online:

- **iPhone / iPad (Safari):** open the site, tap Share → **Add to Home
  Screen**. It installs with the Dice Knights icon and opens full-screen,
  with no address bar.
- **Android / Chrome:** open the site and use **Install app** (or
  Add to Home screen) from the browser menu.
- After that first online load, the service worker has cached the whole app
  (page, manifest, icons). It opens and works with no signal at all — ticks,
  tallies and added quests all save on the device (localStorage), as before.
- Opening the app from the home screen while online picks up nothing new
  unless the app itself was updated (see below).

**When the app changes:** the service worker serves the cached copy first,
so a new `index.html` only reaches phones after the cache version is bumped.
Bump the `CACHE` name in `sw.js` (e.g. `dice-knights-v7` → `dice-knights-v8`),
rebuild with `python3 build.py`, and publish all the files together. Phones
pick up the new version the next time they open the app online; the old
cache is deleted automatically.

## The one list

All 124 quests in a single scrollable list, sorted by difficulty — 1
(easiest) at the top, 10 (hardest) at the bottom — in three groups:

| Group | Meaning |
| --- | --- |
| To do | Not yet ticked by every player in the party |
| Completed — claim your reward | Every player ticked it, reward not yet claimed |
| Reward claimed | Every player ticked it and the reward has been claimed |

Each quest row carries a small "Board 1/2/3" tag instead of the old board
section headings:

| Board | Quests |
| --- | --- |
| Board 1 — Guild of Calamitous Intent | 34 |
| Board 2 — "Quests!" (outdoor) | 31 |
| Board 3 — "Quests!" (second outdoor) | 59 |
| **Total** | **124** |

## Search & board filter

A search box sits at the top of the quest list — type any word and the
list narrows live as you type, showing only matching quests in each group
(a group with no matches hides itself). Matching is case-insensitive and
looks at the quest text and the board name, so "guild" finds Board 1
quests and "tree" finds the tree-hugging ones. The count under the box
says how many of the 124 are matching; clearing the box (or the ✕ button)
brings the full list back. Under the search box are board filter chips —
**All boards**, **Board 1**, **Board 2**, **Board 3** — so you only see the
quests on the board you're standing at. Search and board filter combine:
with Board 2 picked, a search only looks through Board 2's quests.
Searching and filtering only change what you see — ticks, difficulties,
rewards and claims are untouched, and exports always contain everything,
whether or not a search or filter is active. Search text and the board
filter are never saved.

## Dice roll & What next?

Two buttons sit above the search box, for the standing-around moments at
the faire:

- **🎲 Surprise me** picks a random quest you haven't finished yet and
  shows it in a spotlight card — quest, board, difficulty and rewards —
  with a **Show in list** button that scrolls to the quest and highlights
  it, and a **🎲 Roll again** button. If a board filter is on, it only
  picks from that board; if a search is running, only from the matches.
  When every quest is done it says so instead of picking one.
- **➡️ What next?** shows the easiest unfinished quest (lowest
  difficulty; ties keep board order) in the same spotlight card.

## Progress bar

A gold bar under the tally cards shows how far the whole party has got
through the 124 quests — a quest counts once **every player in the party**
has ticked it — as a bar, a percentage and a count ("12 of 124 quests
complete"). It updates live as quests are ticked, unticked, claimed or
cleared. Each player card also shows that player's own count (quests they
personally ticked, out of 124).

## Difficulty

Every quest has a difficulty from 1 to 10, default 5. Change it with the
− / + stepper on the quest row — the list re-sorts at once, easiest first.
Ties keep board order (Board 1, then 2, then 3; original order within a
board). New quests you add also start at 5.

## Completed & claimed

A quest moves down to **Completed** once every player in the party has
ticked it (unticking any one of them moves it back up to To do). Each Completed quest
has a **Claim reward** button — tap it once the reward has been picked up
from the guild and the quest drops into **Reward claimed**, the lowest
group. Tapping the button again in Claimed un-claims it back to Completed,
so a mistaken tap is reversible. Rows in Completed and Claimed keep their
tick boxes, reward and difficulty controls.

## Clear ticks & claims

The **🧹 Clear ticks & claims** button next to Export and Import resets
every tick and every claimed reward in one go — useful at the start of a
new faire day, or to hand the log to another group. It is a two-tap
confirm: the first tap arms it and reminds you to export first if you
want a backup; the second tap clears. **Notes are never touched** by this
button, and neither are difficulty and reward edits, added quests or the
player roster — only the tick and claim markings reset. (The separate
**Clear saved progress** button at the bottom is the full wipe — see
"How it works" below.)

## The party

The party roster is data, not hard-coded. A fresh install starts with one
player, **Player 1**. Tap a player's name on their card to rename them
in place; use the dashed **+ Add player** card to grow the party (up to
8 players); tap the ✕ on a card to remove a player (two-tap confirm —
their ticks go with them, and a quest they were the only one missing
becomes complete). A role line under the name is optional — other groups
can leave it blank.

The Burch family is the default roster for states saved before rosters
existed, and for exports without a players array:

| Player | Role |
| --- | --- |
| Edd | Bladesinger · tank |
| Heather | Divine Soul · healer |
| Charlie | Draconic · dragon DPS |

Every quest row has one tick box per player. Each player has their
own tally at the top (quests done out of 124, XP earned, Zenni earned), plus
a family total — a quest counts for the family once anyone in the party has
done it, and the family XP / Zenni is the sum of everyone's earnings. With
a big party the tick columns scroll sideways, header and rows together, so
the columns stay lined up. A row is highlighted when someone has done it,
and struck through once everyone has (which is also when it moves to
Completed).

## Rewards

- ▲ = XP. ◆ = Zenni (currency, called Zenni/Zinni on the boards).
- A bare ▲ or ◆ means the reward was marked on the board with no amount
  written — the guild awards it when the quest is handed in. Only written
  numbers count toward the XP / Zenni totals at the top.
- Reward wording is kept exactly as written on the boards, including the odd
  ones (e.g. "2 (attempt) / 3 (succeed)").
- **Rewards are editable**: tap a reward badge on a quest to change its
  amount (type a number 0–99, tap ✓ to save; leave it empty to keep it as
  a guild-awarded ▲/◆ with no amount; tap ✕ to remove the reward
  entirely). Quests with no reward show a dashed "+ ▲" / "+ ◆" button to
  add one. The player and family totals always use the edited values.
  Editing a reward whose board wording was special (e.g. "2 (attempt) /
  3 (succeed)") replaces it with a plain number — the original wording
  stays in `quests.json`.

## Quest notes

Every quest row has a small **✎ Note** button. Tap it to write down the
answer — for example the answer to a riddle quest — or how the quest was
completed. The note saves when you tap **✓ Save note**, and also saves
itself if you tap away (dismissing the keyboard saves it too), so a
half-typed note is never lost. A saved note shows under the quest in a
small gold box; tap **✎ Edit note** to change it, or **✕ Clear** while
editing to remove it (saving an empty note removes it as well). Notes are
up to 500 characters, save on the device with everything else, and travel
in exports — see Export & Import below.

## Export & Import

Two buttons sit under the tally cards at the top of the page:

- **Export** downloads the whole app state as a JSON file named
  `dice-knights-YYYY-MM-DD.json` (today's date). It contains every quest
  (the 124 board quests plus any you added) with its current rewards,
  difficulty and board, plus every tick, every claimed reward, every
  quest note and the player roster — so the file round-trips exactly. On
  iPhone/iPad the download opens the share sheet; save it to Files, then
  send it to Spike.
- **Import** reads a file in the same format and restores it — difficulties,
  rewards, added quests, ticks, claimed rewards, notes and the player
  roster all come back exactly as exported. Import replaces the state on
  the device. A file that isn't a Dice Knights export (wrong marker,
  newer format version, broken JSON) is rejected with a message and
  **nothing changes** — no data loss. An older v1 export made before
  notes existed imports fine too — notes just start empty — and one made
  before rosters existed imports as the family three (Edd, Heather,
  Charlie).

The workflow: at the end of a day at the faire, tap **Export**, share the
file with Spike, and he rebuilds the main GitHub version from it (edited
rewards, difficulties and new quests included). To put a shared file back
into the app, tap **Import** and pick it.

**Compatibility promise:** export format v1 is stable and will keep being
accepted forever. If the format ever changes, the version number goes up
and the importer gains a migration branch that converts older files (see
`migrateExport` in the app's script) — a format change never orphans an
old export. The same rule holds for the saved progress on the device: any
future save-key change must migrate existing ticks and progress (as the
v2 → v3 move did), never drop them.

File format (version 1):

```json
{
  "app": "dice-knights",
  "formatVersion": 1,
  "exportedAt": "2026-12-05T16:30:00.000Z",
  "quests": [
    { "id": "b0-0", "quest": "IRL Strength Quests — Lvl 1: ...",
      "board": "Board 1 – Guild of Calamitous Intent",
      "xp": null, "currency": null, "difficulty": 5, "custom": false }
  ],
  "ticks": { "edd": ["b0-0"], "heather": [], "charlie": ["b0-0"] },
  "claimed": [],
  "notes": { "b0-0": "The answer is the blacksmith's anvil." },
  "players": [
    { "key": "edd", "name": "Edd", "role": "Bladesinger · tank" },
    { "key": "heather", "name": "Heather", "role": "Divine Soul · healer" },
    { "key": "charlie", "name": "Charlie", "role": "Draconic · dragon DPS" }
  ]
}
```

- `players` is the party roster — one entry per player, with a stable
  `key`, the display `name`, and the optional `role` line. A v1 export
  without a `players` field imports as the family three above.
- `ticks` maps each player `key` to the quest ids they ticked.

- `notes` maps quest `id` to the written note. Only quests with a note
  appear; a v1 export without a `notes` field imports fine (notes start
  empty).

- `xp` / `currency` keep their exact value: a number is a written amount,
  a string is board wording (including a bare `"▲"` / `"◆"` for
  guild-awarded), `null` means no reward of that type.
- `board` is the full board name; `custom` is `true` only for quests the
  family added. Quest `id`s are stable (`b<board>-<number>` for board
  quests, `c…` for added ones) so ticks and claims line up.

## How it works

- Tap a quest's box under your name to tick it off; tap again to untick.
  Ticking a quest for one player never affects the others. Progress is saved
  in the browser (localStorage key `dice-knights-progress-v3`) and survives
  reloads. The v3 key replaced the v2 key — on first load, any v2 ticks and
  added quests are carried over automatically (new fields default:
  difficulty 5, rewards as written, nothing claimed), and the migrated
  state is saved under v3 right away.
- **Add a new quest**: fill in the form at the bottom — quest text, which
  board it goes under, optional XP and Zenni amounts. It starts at
  difficulty 5 and joins the To do group in difficulty order. Quests you
  add are marked "yours" and can be removed with the ✕ button (tap once to
  arm, again to confirm). The original 124 board quests can only be ticked,
  never deleted.
- **Clear saved progress** (grown-ups, at the bottom): two-tap confirm, wipes
  all ticks, reward and difficulty edits, claims, notes and all added quests, and
  removes both the v3 and v2 saved keys. The 124 board quests return to
  their original rewards and difficulty 5. The player roster is kept — use
  the ✕ on a player card to remove players instead.

## Notes

- Mobile-first: big tap targets, readable outdoors on iPhone/iPad.
- No audio, no accounts, no external requests — the logo is embedded, and the
  only font is the device's system font.
