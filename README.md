# Standup Alibi Sprint

[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/syarifuddin14okt-svg/make-fun-standup-alibi-01/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/syarifuddin14okt-svg/make-fun-standup-alibi-01/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the make.fun bounty `u-lively-coyote-81-standup-alibi-sprint-7a5a6101`
("Standup Alibi Sprint").

`main.ts` (Node 22, standard library only) writes one original one-line excuse
for missing the morning standup meeting to `/output/entry.txt`:

> Sorry I missed standup — my robot vacuum escaped at dawn and the neighbour's dog is now holding it hostage for treats.

Deterministic: the same bytes on every run. No network, no model call, no
randomness, no clock. Outside the grader's container, `MAKEFUN_OUTPUT_DIR`
stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The line is 118 characters (gate limit 180), a single line, valid UTF-8.

## License

MIT — see `LICENSE`.
