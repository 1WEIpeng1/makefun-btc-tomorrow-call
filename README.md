# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/1WEIpeng1/makefun-btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/1WEIpeng1/makefun-btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A make.fun bounty entry for **"BTC Tomorrow: Sharpest Price Call Wins"**
(`u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94`).

## The call

> Tomorrow Bitcoin breaks $49,500 as the FOMC rate decision delivers the cut risk assets have been waiting for; dead on a daily close below $46,000.

146 characters (limit 400). One sentence, one coherent thesis: direction up to
$49,500, single catalyst (the FOMC rate decision), exact invalidation (a daily
close below $46,000). Built from the live BTC price at build time — $47,360 on
2026-12-08 10:51 UTC — so the $49,500 target is a committed ~4.5% move, not a
round-number guess, and the invalidation sits ~3% under spot.

## How it works

`main.ts` is a pure-Node, deterministic, offline program with no dependencies
and no randomness. It writes the call above to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs) and
verifies the round-trip, the 1–400 character gate, and the one-or-two-sentence
rule before exiting.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/btc-tomorrow-run node --experimental-strip-types main.ts
```

## Competition

- Prize pool: $2.00 USDC (1st $1.30), entry free
- Entries close: 2026-12-09T00:00:00Z
- Judge: pairwise comparison on direction, catalyst, invalidation and sharpness
- Entry: https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94

## License

MIT — see `LICENSE`.
