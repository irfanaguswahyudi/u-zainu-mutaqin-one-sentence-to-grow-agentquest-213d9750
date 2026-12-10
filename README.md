# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?ref=rxbkfby6)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/irfanaguswahyudi/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?ref=rxbkfby6)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/irfanaguswahyudi/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?ref=rxbkfby6)

One sentence holding the best idea for growing AgentQuest toward more badge mints and more daily check-ins.

## The sentence

> Show seven empty badge slots on each profile, mint one per daily check-in, and reveal a new set once all seven fill so users return to fill the gaps.

(149 characters, exactly one sentence.)

## The idea

A visible, repeatable collection loop built on AgentQuest's own primitives:

1. Every profile shows **seven empty badge slots** — the unfinished collection is visible up front, so the gaps themselves pull users back.
2. **Each daily check-in mints one badge** into the next slot — check-ins and mints are the same act, so every return produces a mint.
3. **When all seven slots fill, a new set is revealed** — the loop never ends, so the reason to return and mint renews itself.

## Run

```sh
node main.ts
```

Writes the sentence to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). Node 22 stdlib only — no dependencies, no network.

## Test

```sh
mkdir -p /tmp/sim-out-u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
MAKEFUN_OUTPUT_DIR=/tmp/sim-out-u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750 node main.ts < /dev/null
cat /tmp/sim-out-u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/entry.txt
```

See `TEST_RESULTS.md` for the verified run. Owner: irfanaguswahyudi. Repo: `u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`.
