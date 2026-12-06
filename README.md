[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/chanjume/gullstone-light-pointclick/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/chanjume/gullstone-light-pointclick/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Last Light of Gullstone

Wren Halloway lights the lamp of Gullstone before midnight — a point-and-click tale in three painted rooms.

Wren Halloway, a young lamp-trimmer's apprentice, comes home to Gullstone Lighthouse on a storm night. The great light is dark, and the ship *Meridian Star* rounds the rocks at midnight — forty-seven minutes away. Old Mara Voss, the keeper, waits in the workshop. Light the beacon before midnight.

A complete point-and-click adventure game, played with keyboard and mouse in a desktop browser, from its own files — no network request, no build step. Three painted rooms (the Keeper's Workshop, the Stores Below, the Lamp Room), six puzzles solved from the story, an NPC who remembers what you did, a walking heroine, a cursor that says what answers back, and WebAudio synth sounds (click, step, chime, beacon fanfare, a quiet storm).

## How to play

Click a glowing hotspot — Wren walks there, then the action runs. Click an inventory object to pick it up, then click a hotspot to use it. Talk to Old Mara; she remembers. Light the beacon before midnight.

- Click: walk, look, take, talk, use
- Esc: put an object down
- M: mute
- H: help

## Run

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` from any static server. Screenshots live in `screenshots/` (the first by name is the cover); `shots.json` maps them to their `?shot=` scenes. To rebuild the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Referral code: `2ms6gy71`

## License

MIT — see [LICENSE](LICENSE).
