# Dice Knights — Family Quest Log

A single-file web app for tracking the family's Louisiana Renaissance Festival
(LARF) quests. One big list of all 124 quests from the three quest boards
photographed at the faire on 29 Nov 2026, with a tick column for each player
in the party: Edd, Heather and Charlie. Every quest has an editable
difficulty (1–10, easiest first) and editable rewards (▲ XP, ◆ Zenni), and
finished quests sink into Completed and then Claimed sections at the bottom.
A search box at the top of the list finds quests by word or board.
Works offline — no accounts, no server, no internet needed.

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
Bump the `CACHE` name in `sw.js` (e.g. `dice-knights-v6` → `dice-knights-v7`),
rebuild with `python3 build.py`, and publish all the files together. Phones
pick up the new version the next time they open the app online; the old
cache is deleted automatically.

## The one list

All 124 quests in a single scrollable list, sorted by difficulty — 1
(easiest) at the top, 10 (hardest) at the bottom — in three groups:

| Group | Meaning |
| --- | --- |
| To do | Not yet ticked by all three players |
| Completed — claim your reward | All three players ticked it, reward not yet claimed |
| Reward claimed | All three ticked it and the reward has been claimed |

Each quest row carries a small "Board 1/2/3" tag instead of the old board
section headings:

| Board | Quests |
| --- | --- |
| Board 1 — Guild of Calamitous Intent | 34 |
| Board 2 — "Quests!" (outdoor) | 31 |
| Board 3 — "Quests!" (second outdoor) | 59 |
| **Total** | **124** |

## Search

A search box sits at the top of the quest list — type any word and the
list narrows live as you type, showing only matching quests in each group
(a group with no matches hides itself). Matching is case-insensitive and
looks at the quest text and the board name, so "guild" finds Board 1
quests and "tree" finds the tree-hugging ones. The count under the box
says how many of the 124 are matching; clearing the box (or the ✕ button)
brings the full list back. Searching only changes what you see — ticks,
difficulties, rewards and claims are untouched, and exports always contain
everything, whether or not a search is active. Search text is never saved.

## Difficulty

Every quest has a difficulty from 1 to 10, default 5. Change it with the
− / + stepper on the quest row — the list re-sorts at once, easiest first.
Ties keep board order (Board 1, then 2, then 3; original order within a
board). New quests you add also start at 5.

## Completed & claimed

A quest moves down to **Completed** once all three players have ticked it
(unticking any one of them moves it back up to To do). Each Completed quest
has a **Claim reward** button — tap it once the reward has been picked up
from the guild and the quest drops into **Reward claimed**, the lowest
group. Tapping the button again in Claimed un-claims it back to Completed,
so a mistaken tap is reversible. Rows in Completed and Claimed keep their
tick boxes, reward and difficulty controls.

## The party

| Player | Role |
| --- | --- |
| Edd | Bladesinger · tank |
| Heather | Divine Soul · healer |
| Charlie | Draconic · dragon DPS |

Every quest row has three tick boxes, one per player. Each player has their
own tally at the top (quests done out of 124, XP earned, Zenni earned), plus
a family total — a quest counts for the family once anyone in the party has
done it, and the family XP / Zenni is the sum of everyone's earnings. A row
is highlighted when someone has done it, and struck through once all three
have (which is also when it moves to Completed).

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
  difficulty and board, plus every tick, every claimed reward and every
  quest note — so the file round-trips exactly. On iPhone/iPad the
  download opens the share sheet; save it to Files, then send it to Spike.
- **Import** reads a file in the same format and restores it — difficulties,
  rewards, added quests, ticks, claimed rewards and notes all come back
  exactly as exported. Import replaces the state on the device. A file that
  isn't a Dice Knights export (wrong marker, newer format version, broken
  JSON) is rejected with a message and **nothing changes** — no data loss.
  An older v1 export made before notes existed imports fine too — notes
  just start empty.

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
  "notes": { "b0-0": "The answer is the blacksmith's anvil." }
}
```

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
  their original rewards and difficulty 5.

## Notes

- Mobile-first: big tap targets, readable outdoors on iPhone/iPad.
- No audio, no accounts, no external requests — the logo is embedded, and the
  only font is the device's system font.
