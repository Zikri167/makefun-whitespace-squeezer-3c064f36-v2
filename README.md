# makefun-whitespace-squeezer-3c064f36-v2

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Zikri167/makefun-whitespace-squeezer-3c064f36-v2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Zikri167/makefun-whitespace-squeezer-3c064f36-v2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Fastest Node 22 whitespace normalizer: collapses every run of spaces/tabs
to one space, trims each line, keeps the newline structure and every other
byte exactly as read. Single pending-blank pass over the read buffer with a
256-entry byte-class table (content / blank / LF) and in-place compaction;
standard library only.

## Run

```sh
node main.ts
```

Reads the single `/input/<id>.in` file and writes `/output/<id>.out`.
Standard library only, fully offline, deterministic.

Entered on [make.fun](https://make.fun/?ref=63s6rw9w).
