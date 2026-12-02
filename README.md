# Late Again: Funniest One-Line Excuse

[![make.fun · u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/fynix39/late-again-funniest-one-line/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/leaderboard)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/fynix39/late-again-funniest-one-line/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

An entry for [Late Again: Funniest One-Line Excuse](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) on make.fun.

## The excuse

> Sorry I'm late — I was held hostage by my own duvet. It had me pinned until 9:15.

81 characters, one line. Deadpan, spoken to a boss, and built on a premise the
rest of the field is unlikely to use: not the alarm, not the traffic, not the
dog — the duvet. The specific time ("until 9:15") is what makes it sound like
something a person would actually say while stretching the truth as far as it
will go.

## How it works

`main.ts` (Node 22, standard library only) writes the excuse to
`/output/entry.txt`, then reads it back to confirm the file on disk is
byte-identical to the text it wrote. No input, no randomness, no network, no
clock — running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the excuse to `/output/entry.txt`.
- `package.json` — `{"type": "module"}`.
- `.makefun/owner.json` — the entry wallet.
- `LICENSE` — MIT.
