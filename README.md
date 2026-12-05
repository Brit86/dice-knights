# Dice Knights — Family Quest Log

A single-file web app for tracking the family's Louisiana Renaissance Festival
(LARF) quests. Three quest logs, one per quest board photographed at the faire
on 29 Nov 2026. Works offline — no accounts, no server, no internet needed.

## Files

- `index.html` — the whole app. Open it in any browser (or publish it to
  GitHub Pages; it is one self-contained file).
- `quests.json` — the 124 transcribed quests (source data).
- `logo.webp` — the DiceKnights South logo.
- `build.py` — regenerates `index.html` from `quests.json` + `logo.webp`
  (embeds the logo as base64 and the quests as JSON). Run `python3 build.py`
  after editing the source data.

## The three logs

| Log | Quests |
| --- | --- |
| Board 1 — Guild of Calamitous Intent | 34 |
| Board 2 — "Quests!" (outdoor) | 31 |
| Board 3 — "Quests!" (second outdoor) | 59 |
| **Total** | **124** |

## Rewards

- ▲ = XP. ◆ = Zenni (currency, called Zenni/Zinni on the boards).
- A bare ▲ or ◆ means the reward was marked on the board with no amount
  written — the guild awards it when the quest is handed in. Only written
  numbers count toward the XP / Zenni totals at the top.
- Reward wording is kept exactly as written on the boards, including the odd
  ones (e.g. "2 (attempt) / 3 (succeed)").

## How it works

- Tap a quest to tick it off; tap again to untick. Progress is saved in the
  browser (localStorage key `dice-knights-progress-v1`) and survives reloads.
- Per-board progress ("12 / 34 done") and overall totals are shown at the top.
- **Add a new quest**: fill in the form at the bottom of any log — quest text,
  which log, optional XP and Zenni amounts. Quests you add are marked
  "yours" and can be removed with the ✕ button (tap once to arm, again to
  confirm). The original 124 board quests can only be ticked, never deleted.
- **Clear saved progress** (grown-ups, at the bottom): two-tap confirm, wipes
  all ticks and all added quests. The 124 board quests stay in the log.

## Notes

- Mobile-first: big tap targets, readable outdoors on iPhone/iPad.
- No audio, no accounts, no external requests — the logo is embedded, and the
  only font is the device's system font.
