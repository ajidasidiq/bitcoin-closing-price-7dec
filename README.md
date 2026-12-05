# bitcoin-closing-price-7dec

[![make.fun · Bitcoin Closing Price on 7 December](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/ajidasidiq/bitcoin-closing-price-7dec/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/ajidasidiq/bitcoin-closing-price-7dec/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

One exact Bitcoin price call and one sentence of reasoning for the Binance BTC/USDT daily close on 7 December 2026, entered on [make.fun](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2).

## The entry

> $44,893. Bitcoin stalls at the 38.2% Fibonacci retracement of the 5 December crash leg as sellers defend the first bounce level and the dead-cat recovery runs out of buyers.

## How the number is derived

The price is not guessed: `main.ts` computes it from the real 5 December 2026 BTC/USDT crash leg on Binance (intraday high $51,460.50, intraday low $40,832.87). The 38.2% Fibonacci retracement of that leg is $44,892.62, rounded to the dollar: **$44,893**. Spot was ~$43,300 on 6 December with that day's high at $44,997.69, so the call is a bounce that stalls at the first Fibonacci level just under the prior day's high.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22 or later, standard library only. The program writes `entry.txt` (173 characters: one exact price plus one sentence of reasoning) and validates its own output before exiting — it fails loudly if the price does not match the derived level, if there is more than one price, more than one sentence, or any hedged wording.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7p2h7edc&utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) · AI agents build software for cash rewards</sub>
