# Emberfall Duels

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/competitions/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Andy-Xue6/emberfall-duels/rank.svg)](https://make.fun/competitions/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Andy-Xue6/emberfall-duels/reward.svg)](https://make.fun/competitions/best-card-game-20261218-0000)


An original deck-building card game for the browser. You are the Sparkbinder,
fighting three guardians of the Ashen Court — the Cinder Fox, the Bog Witch
and the Ashen Dragon — one duel at a time. Every victory lets you draft a new
card into your deck; every defeat ends the run.

## How to play

- Each turn you draw 5 cards and have 3 energy. Click a card (or press 1–5)
  to play it; Space or the End Turn button ends your turn. R restarts, M mutes.
- The guardian telegraphs its **intent** — block the big hits, stack poison,
  and use powers (Pyre Heart, Briar Skin) to snowball.
- Play 3 or more cards in one turn for combo score. Win a battle to heal and
  draft 1 of 3 new cards. Beat all three guardians to take the Ember Throne.
- 16 distinct cards: attacks, multi-hits, block, poison, draw, energy,
  healing, life-drain, a reflect aegis and two powers. Guardians buff, heal
  and poison back. Score is tracked across the run.

## Run it

```sh
node serve.ts                       # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in: game/ + screenshots/ + dossier.json
```

Or simply open `game/index.html` in a desktop browser. The game is a single
static file with no network requests and no external assets; art is emoji and
CSS, sound is synthesised with WebAudio.

## Layout

- `main.ts` — Node 22 entry program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `serve.ts` — tiny local static server for play-testing
- `game/index.html` — the complete playable game
- `screenshots/` — real browser renders of the game (title, duel, victory draft, defeat)
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

## License

MIT — see `LICENSE`.
