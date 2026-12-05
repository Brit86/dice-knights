# Dice Knights — Family Quest Log

A single-file web app for tracking the family's Louisiana Renaissance Festival
(LARF) quests. One big list of all 124 quests from the three quest boards
photographed at the faire on 29 Nov 2026, with a tick column for each player
in the party: Edd, Heather and Charlie. Works offline — no accounts, no
server, no internet needed.

## Files

- `index.html` — the whole app. Open it in any browser (or publish it to
  GitHub Pages; it is one self-contained file).
- `quests.json` — the 124 transcribed quests (source data).
- `logo.webp` — the DiceKnights South logo.
- `build.py` — regenerates `index.html` from `quests.json` + `logo.webp`
  (embeds the logo as base64 and the quests as JSON). Run `python3 build.py`
  after editing the source data.

## The one list

All 124 quests in a single scrollable list, in board order, with a heading
where each board's quests start:

| Board | Quests |
| --- | --- |
| Board 1 — Guild of Calamitous Intent | 34 |
| Board 2 — "Quests!" (outdoor) | 31 |
| Board 3 — "Quests!" (second outdoor) | 59 |
| **Total** | **124** |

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
is highlighted when someone has done it, and struck through when all three
have.

## Rewards

- ▲ = XP. ◆ = Zenni (currency, called Zenni/Zinni on the boards).
- A bare ▲ or ◆ means the reward was marked on the board with no amount
  written — the guild awards it when the quest is handed in. Only written
  numbers count toward the XP / Zenni totals at the top.
- Reward wording is kept exactly as written on the boards, including the odd
  ones (e.g. "2 (attempt) / 3 (succeed)").

## How it works

- Tap a quest's box under your name to tick it off; tap again to untick.
  Ticking a quest for one player never affects the others. Progress is saved
  in the browser (localStorage key `dice-knights-progress-v2`) and survives
  reloads. The v2 key replaced the v1 key from the first tabbed version —
  no v1 ticks were migrated (the app had only just gone live, showing 0/124).
- **Add a new quest**: fill in the form at the bottom — quest text, which
  board it goes under, optional XP and Zenni amounts. It lands under that
  board's heading in the big list. Quests you add are marked "yours" and can
  be removed with the ✕ button (tap once to arm, again to confirm). The
  original 124 board quests can only be ticked, never deleted.
- **Clear saved progress** (grown-ups, at the bottom): two-tap confirm, wipes
  all ticks and all added quests. The 124 board quests stay in the log.

## Notes

- Mobile-first: big tap targets, readable outdoors on iPhone/iPad.
- No audio, no accounts, no external requests — the logo is embedded, and the
  only font is the device's system font.
