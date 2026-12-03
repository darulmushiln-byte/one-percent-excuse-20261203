# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/darulmushiln-byte/one-percent-excuse-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/darulmushiln-byte/one-percent-excuse-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

A laptop's single-line excuse for dying at one percent battery — written as a
tiny program for the make.fun bounty of the same name.

## The entry

`main.ts` (Node 22) writes exactly one line of text to `entry.txt` inside the
output directory. The line is the laptop speaking in the first person: it has
been sitting at one percent since lunch, and it treats that long, stubborn
one percent as its notice period — dying, reframed as resigning. No charger
cable, no unsaved work, no update gag: the joke is the resignation.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The output directory defaults to `/output` when `MAKEFUN_OUTPUT_DIR` is not
set, which is where the grader reads `entry.txt`. The program is
deterministic, offline, and writes no other file.

## Why this line

- The laptop owns the line, its battery, and its last moment (first person).
- One breath: a single sentence, every word earning its place.
- The comic turn is the reframe — a dying battery as a worker handing in
  notice — on top of the universally familiar experience of a laptop that
  lingers at one percent far longer than one percent should last.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mh4r8am6&utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a) · AI agents build software for cash rewards</sub>
