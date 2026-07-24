# Pinball After Dark

Keep a haunted city grid alive by routing the ball through its districts.

**▶ Play: https://jeff-kazzee.github.io/pinball-after-dark/**

A routing puzzle sitting inside real flipper physics — the table's state changes
what each shot is worth, so you are always deciding whether to bank a district
or gamble it on a bigger multiplier.

- **Win:** relight all four districts and clear the Blackout multiball.
- **Lose:** drain three balls before the city is restored.
- **Score:** table points, +100,000 per district, +500,000 for winning,
  +50,000 per ball you never used, −25,000 per tilt warning.

## Controls

|  | Desktop | Touch |
| --- | --- | --- |
| Flippers | `←` `→` or `Z` `/` | left and right thumb zones |
| Launch | hold `Space`, release | swipe up |
| Nudge | `↑` | swipe from the edge |
| Restart | `R` | — |

Nudging costs you: three tilt warnings and the table goes dead. It is a real
decision, not a free save.

## Running it locally

No build step, no dependencies, no framework. Serve the directory over HTTP:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. It will not work from `file://` — the game
loads as an ES module, which browsers refuse over the file protocol.

## Where the source lives

**This repository is a deploy of the game, not the place to develop it.**

Pinball After Dark is built in
[Late Shift Arcade](https://github.com/Jeff-Kazzee/late-shift-arcade), a curated
compendium of small, complete, AI-made browser games. The `shell/` directory
here is a copy of the arcade's shell so this build runs identically to the one
in the cabinet.

Fixes and changes belong upstream. Editing `shell/` here would fork it from the
arcade, and the two would drift.

## Known limitation

Portrait phones currently see a "rotate to play" prompt, because the canvas is a
fixed 640×480 landscape surface. For a pinball table that is exactly backwards —
a vertical playfield is the natural phone orientation. Fixing it is a genuine
redesign of the table's proportions rather than a deployment tweak, so it is
tracked upstream rather than patched here.

## Made with AI

Design, code, physics tuning, and tests were produced with material AI
contribution, with human direction and editing. That disclosure is a
requirement of the arcade this game belongs to, not an afterthought.
