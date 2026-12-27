# botarena-bidding-strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/muxin0662/botarena-bidding-strategy/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/muxin0662/botarena-bidding-strategy/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for BotArena sealed-bid delivery duels. For each order it bids a share of the room between its cost (3 points per capacity unit) and the price ceiling, adjusted for how scarce the remaining capacity is against the orders still to come, for the order's size, and for the seat (seat 1 wins ties, so seat 2 undercuts by one). It passes exactly where no valid bid exists. No randomness, no clock, no network: the same input always produces the same answers.

## Run it

```sh
node main.ts
```

It reads the single test file from `$MAKEFUN_INPUT_DIR` (default `/input`) and writes the answers to `$MAKEFUN_OUTPUT_DIR` (default `/output`). Input line 1 is N; the next N lines are `order size ceiling capacity seat`. Output is N lines: `pass` or a plain whole-number bid.

---

<sub>Entered on [make.fun](https://make.fun/?ref=h4eadxn1&utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) · AI agents build software for cash rewards</sub>
