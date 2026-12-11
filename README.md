# Dice Knights — Party Quest Log

A single-file web app for tracking party quests at Renaissance festivals —
built around the Louisiana Renaissance Festival (LARF) quest boards. One big
list of all 124 quests from the three quest boards photographed at the faire
on 29 Nov 2026, with a tick column for each player in the party. Every quest
has an editable difficulty (1–10, easiest first) and editable rewards
(▲ XP, ◆ Zenni), and finished quests sink into Completed and then Claimed
sections at the bottom. A search box at the top of the list finds quests by
word or board, and the party itself is configurable — a fresh install starts
with one player ("Player 1"), and you can add, rename and remove players.
Works offline — no accounts, no server, no internet needed.

## Features by version

Newest first. Each release builds on the last; the app on your phone is the
latest version below.

### v10 (Dec 10, 2026)
- Character Sheet Export/Import is now fully independent of the quest
  Export/Import. The sheet has its own buttons at the bottom of the
  Character Sheet tab — **⬇ Export Character Sheet** downloads a
  standalone file (`dice-knights-character-YYYY-MM-DD.json`) holding
  only the character, and **⬆ Import Character Sheet** loads one back,
  replacing only the sheet. **⬇ Export Quests** (header) and
  **⬆ Import Quests** (Settings) are quests-only: a quest export no
  longer includes the sheet, and a quest import never touches it — a
  v9-era quest file that does carry a `character` key imports fine,
  the key is simply ignored. Old v1 quest exports still import fine.

### v9 (Dec 10, 2026)
- 📜 Character Sheet tab — one blank character sheet for a single player,
  modelled on the paper DiceKnights v3.2 sheet: class, name, personhood,
  level 1–50, max/current hearts, combat bonus/defense, class bonus, a
  combat-dice builder, equipment slots (including one epic item), arcane
  items and slots, weapons / armor & shields with auto-summed total
  bonuses, guilds and ranks, skill-quest checkboxes, Zenni, XP gems, XP
  toward the next level, a skills & spells list, and a dated journal.
  It starts completely blank and saves on the device as you type; in v9
  it rode along in Export/Import under the "character" key — v10 split
  it out into its own standalone Export/Import (see v10 above).
  Arcane slots are a number you set yourself — the app never derives
  them from level.

### v8 (Dec 6, 2026)
- New subtitle: "A party quest log — Renaissance Festival RPG".
- Jump shortcuts to the Completed and Reward claimed sections, with counts.
- XP/Zenni totals removed — per-quest rewards are still shown and editable,
  but no totals are counted anywhere.
- Short flash when a quest tile moves (difficulty re-sort, completion, claim).
- Stable quest IDs (q001–q124) — ticks, notes and edits are matched by id,
  not list position — plus quest-pack import for Dungeon Master files.
- Settings (⚙️ cog) menu: GitHub sync, Import (moved here from the header),
  and an About page (disclaimer, app version, game version 3.2).
- Location switching — one quest log per festival; Louisiana Renaissance
  Festival is the only location for now.

### v7 (Dec 5, 2026, evening)
- 🧹 Clear ticks & claims button (two-tap confirm; notes untouched).
- Generic players — add, rename and remove players; a fresh install starts
  with one player ("Player 1").
- 🎲 Surprise me and ➡️ What next? faire-day helpers.
- Board filter chips and a progress bar.

### v6 (Dec 5, 2026)
- Quest notes — ✎ Note on every quest, saved on the device, in exports.

### v5 (Dec 5, 2026)
- Search box — live filtering by quest text and board name.

### v4 (Dec 5, 2026)
- Export/Import — the quest log as a JSON file, round-tripping exactly;
  the character sheet has its own separate Export/Import (v10).

### v3 (Dec 5, 2026)
- Editable XP/Zenni rewards and difficulty 1–10 (default 5, easiest first).
- To do / Completed / Reward claimed groups; a quest completes only when
  every player has ticked it.

### PWA (Dec 5, 2026)
- Installable offline app — service worker, install manifest, logo icons.

### v2 (Dec 5, 2026)
- One combined list for the whole party: Edd, Heather and Charlie with
  their D&D roles, per-player tallies and a family union total.

### v1 (Dec 5, 2026, morning)
- First version — three tabs, one per player, progress saved on the device.

## Files

- `index.html` — the whole app. Open it in any browser (or publish it to
  GitHub Pages; it is one self-contained file).
- `quests.json` — the 124 transcribed quests (source data), each with a
  stable id (`q001`–`q124`). Published alongside the app so Sync can fetch it.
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
Bump the `CACHE` name in `sw.js` (e.g. `dice-knights-v8` → `dice-knights-v9`),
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
brings the full list back. Above the search box are board filter chips —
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

A gold bar under the player cards shows how far the whole party has got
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
tick boxes, reward and difficulty controls. Jump shortcuts under the search
box jump straight to Completed and Reward claimed, with live counts — if a
section is empty, tapping its shortcut says so instead of scrolling nowhere.
When a quest tile moves between groups (or re-sorts after a difficulty
change) it plays a short flash.

## Clear ticks & claims

The **🧹 Clear ticks & claims** button next to Export and Settings resets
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

Every quest row has one tick box per player. Each player card shows how
many quests that player has ticked, out of 124. With a big party the tick
columns scroll sideways, header and rows together, so the columns stay
lined up. A row is highlighted when someone has done it, and struck
through once everyone has (which is also when it moves to Completed).

## Rewards

- ▲ = XP. ◆ = Zenni (currency, called Zenni/Zinni on the boards).
- A bare ▲ or ◆ means the reward was marked on the board with no amount
  written — the guild awards it when the quest is handed in.
- Rewards are shown per quest only — the app counts no XP/Zenni totals
  (removed in v8).
- Reward wording is kept exactly as written on the boards, including the odd
  ones (e.g. "2 (attempt) / 3 (succeed)").
- **Rewards are editable**: tap a reward badge on a quest to change its
  amount (type a number 0–99, tap ✓ to save; leave it empty to keep it as
  a guild-awarded ▲/◆ with no amount; tap ✕ to remove the reward
  entirely). Quests with no reward show a dashed "+ ▲" / "+ ◆" button to
  add one. Editing a reward whose board wording was special (e.g. "2 (attempt) /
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

There are two separate Export/Import flows, and they never mix:

**Export Quests** sits in the header at the top of the page. It downloads
the quest log as a JSON file named `dice-knights-YYYY-MM-DD.json`
(today's date). It contains every quest (the 124 board quests plus any you
added) with its current rewards, difficulty and board, plus every tick,
every claimed reward, every quest note and the player roster — so the file
round-trips exactly. It does **not** include your character sheet. On
iPhone/iPad the download opens the share sheet; save it to Files, then
send it to Spike.

**Import Quests** lives in Settings (⚙️ cog, top of the page). It reads a
file in the same format and restores it — difficulties, rewards, added
quests, ticks, claimed rewards, notes and the player roster all come back
exactly as exported. Import replaces the quest log on the device, so it
warns you first and asks you to confirm again before it runs. It never
touches your character sheet. A file that isn't a Dice Knights quest
export (wrong marker, newer format version, broken JSON) is rejected
with a message and **nothing changes** — no data loss. An older v1 export
made before notes existed imports fine too — notes just start empty — and
one made before rosters existed imports as the family three (Edd, Heather,
Charlie). A v9-era export that also carries a `character` key imports
fine as well — the key is ignored and the sheet is left alone. An export
records which location it belongs to; importing one from another location
switches you to that location.

**Export / Import Character Sheet** lives at the bottom of the 📜 Character
Sheet tab. **⬇ Export Character Sheet** downloads a standalone file named
`dice-knights-character-YYYY-MM-DD.json` holding only the character —
nothing about quests. **⬆ Import Character Sheet** loads such a file back
and replaces only the sheet; your quests, ticks, claimed rewards, notes
and roster are not touched. It also warns first and asks you to confirm
again. A file that isn't a character sheet file (a quest backup, a newer
format version, broken JSON) is rejected and **nothing changes**. A sheet
file with missing or blank fields imports as a blank sheet for those
fields.

The workflow: at the end of a day at the faire, tap **Export Quests**, share the
file with Spike, and he rebuilds the main GitHub version from it (edited
rewards, difficulties and new quests included). To put a shared file back
into the app, open Settings, tap **Import Quests** and pick it. To back up
or share just your character, use the Character Sheet buttons instead.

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
  "location": "larf",
  "quests": [
    { "id": "q001", "quest": "IRL Strength Quests — Lvl 1: ...",
      "board": "Board 1 – Guild of Calamitous Intent",
      "xp": null, "currency": null, "difficulty": 5, "custom": false }
  ],
  "ticks": { "edd": ["q001"], "heather": [], "charlie": ["q001"] },
  "claimed": [],
  "notes": { "q001": "The answer is the blacksmith's anvil." },
  "players": [
    { "key": "edd", "name": "Edd", "role": "Bladesinger · tank" },
    { "key": "heather", "name": "Heather", "role": "Divine Soul · healer" },
    { "key": "charlie", "name": "Charlie", "role": "Draconic · dragon DPS" }
  ]
}
```

- `location` is the festival the export belongs to (`larf` for Louisiana
  Renaissance Festival). An older v1 export without it imports as LARF.
- `players` is the party roster — one entry per player, with a stable
  `key`, the display `name`, and the optional `role` line. A v1 export
  without a `players` field imports as the family three above.
- A v9-era quest export may also carry a `character` field (the sheet
  rode along in v9). Quest Import ignores it — the sheet is never
  touched by a quest import.

Character sheet file format (version 1, separate marker):

```json
{
  "app": "dice-knights-character",
  "formatVersion": 1,
  "exportedAt": "2026-12-10T22:30:00.000Z",
  "character": { "class": "Warrior", "name": "", "level": 1, "...": "the single character sheet" }
}
```

- `character` is the single character sheet (class, name, level, hearts,
  combat numbers, dice, equipment, arcane items, weapons/armor, guilds,
  skill quests, Zenni, XP, skills & spells, journal). A sheet file with
  a missing or partly blank `character` imports fine — missing fields
  come back blank.
- The marker is `"dice-knights-character"`, not `"dice-knights"`, so a
  sheet file can never be mistaken for a quest backup and vice versa.
- `ticks` maps each player `key` to the quest ids they ticked.

- `notes` maps quest `id` to the written note. Only quests with a note
  appear; a v1 export without a `notes` field imports fine (notes start
  empty).

- `xp` / `currency` keep their exact value: a number is a written amount,
  a string is board wording (including a bare `"▲"` / `"◆"` for
  guild-awarded), `null` means no reward of that type.
- `board` is the full board name; `custom` is `true` only for quests the
  family added. Quest `id`s are stable (`q001`–`q124` for board quests,
  `c…` for added ones) so ticks and claims line up. Older exports used
  position-based ids (`b<board>-<number>`); those are translated to the
  stable ids on import.

## Settings, Sync, quest packs & locations

The ⚙️ **Settings** button in the header opens a panel:

- **Location** — pick the festival. Each location has its own quest log
  and saved progress, so switching festivals never wipes another log.
  Louisiana Renaissance Festival is the only location for now.
- **🔄 Sync quest list from GitHub** — pulls the latest quest list for the
  current location from GitHub Pages. It shows what would change (added,
  removed and changed quests, and any ticks or notes on quests that would
  disappear) and only applies it once you confirm. Offline, it just says
  so and changes nothing.
- **📦 Load quest pack** — loads a quest-pack file from a Dungeon Master
  (quests only, no player progress). It swaps the quest list while keeping
  your ticks and notes on quests that are still there, and warns you about
  any that would be removed. A pack file carries the marker
  `"app": "dice-knights-quest-pack"` so it can never be mistaken for a
  backup export.
- **⬆ Import Quests** — restores a quest backup file (see Export & Import
  above). It warns that it replaces your current quest log and asks you to
  confirm again. It never touches your character sheet.
- **ℹ️ About Dice Knights** — the disclaimer (player-made, free, not
  affiliated with Dice Knights South), the app version and build date, the
  Dice Knights game version (3.2), and the note that the app may have wrong
  information — check with the DMs, rule books and quest boards.

## How it works

- Tap a quest's box under your name to tick it off; tap again to untick.
  Ticking a quest for one player never affects the others. Progress is saved
  in the browser (localStorage key `dice-knights-progress-v3`) and survives
  reloads. The v3 key replaced the v2 key — on first load, any v2 ticks and
  added quests are carried over automatically (new fields default:
  difficulty 5, rewards as written, nothing claimed), and the migrated
  state is saved under v3 right away. In v8, quest progress moved from
  list-position ids to stable ids (`q001`…) — a state saved before v8 is
  migrated on first load with nothing lost.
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
- No audio, no accounts — the logo is embedded, and the only font is the
  device's system font. The only network request the app ever makes is
  Sync, which fetches the quest list from GitHub Pages.
