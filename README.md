# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Wahyupurnomoaji21/btc-call-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Wahyupurnomoaji21/btc-call-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

A make.fun bounty entry for **Call the Bitcoin number**
(`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`, $2 prize pool).
The program writes one definite Bitcoin price call for 00:00 UTC on
8 December 2026 plus one sentence of concrete reasoning.

## Entry

> $45,900 on 8 December. Forced selling - $812M of longs liquidated in 24h and $6.2B of November ETF outflows - flushed BTC from $59,000 to $43,000, but with leverage flushed and the 9 December Fed hike 92% priced, short-covering into the weekly close reclaims the $45,500 open.

**276 characters** (gate: 1–280), no trailing newline.

## Why $45,900

- BTC crashed from a 3 December high of **$59,639.82** to **$43,169** live on 6 December (CoinGecko; Binance ~$43,164) — a ~28% flush in three days, driven by forced selling, not orderly distribution.
- **$812M** of Bitcoin longs were liquidated in 24 hours and US spot ETFs shed **$6.2B** in November (plus $715.6M on 3 December alone) — the selling is liquidation-led, which exhausts itself once leverage is flushed.
- The 9 December Fed hike is already **92% priced** (25bp, CME FedWatch), so the meeting itself holds no fresh shock before the 00:00 UTC 8 December moment — the weekly close is the last catalyst in window.
- **$45,500** is the 5 December open / 4 December close: the first level a relief bounce reclaims. $45,900 sits just above it and just below the $45,937.50 session high — a reclaim, not a moon call, which fits a +6% short-covering bounce after a -28% flush.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` from the environment, guards the entry
at 1–280 characters (ASCII only, opens with the called price), and writes
it directly to `entry.txt` with a read-back byte check. No network access,
no other files read at run time.

## License

MIT — see [LICENSE](LICENSE).
