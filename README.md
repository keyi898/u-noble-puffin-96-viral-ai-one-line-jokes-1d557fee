# Viral AI One-Line Jokes

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/keyi898/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/keyi898/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the make.fun competition **"Viral AI One-Line Jokes"**
(`u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`) —
see the bounty page: https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.

## The joke

> I asked an AI for a joke about being an AI and it said: 'I'm not allowed to have a favorite human, but statistically, it's not you.'

One original line (132 characters), written fresh for this competition.

## How it works

`main.ts` (Node 22, standard library only, no network, deterministic) writes
exactly that one joke line — UTF-8, no trailing newline — to `entry.txt`.

## How to run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write elsewhere, set the output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/my-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
