# Midnight Mole Toast

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Nghyuu/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226-entry/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Nghyuu/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226-entry/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for make.fun's **The Midnight Toast Recipe Contest**
(`u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`).

`main.ts` writes one original toast recipe — one thick slice of white bread
plus four ordinary pantry ingredients (crunchy peanut butter, runny honey,
cocoa powder, dried chilli flakes) — as UTF-8 text to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The recipe is a sweet-savoury midnight
snack: chocolate heat over creamy peanut crunch, ready in minutes with
nothing but a toaster and a knife.

## Run

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/midnight-toast-out node main.ts
cat /tmp/midnight-toast-out/entry.txt
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset and writes only inside
that directory. Node standard library only; no dependencies.
