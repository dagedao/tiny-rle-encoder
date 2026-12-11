# tiny-rle-encoder

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/dagedao/tiny-rle-encoder/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/dagedao/tiny-rle-encoder/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A golfed Node.js 22 run-length encoder for the make.fun bounty
[Tiny RLE: Shortest Node 22 Run-Length Encoder Wins](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e).
`main.ts` (171 bytes) reads one case from `/input/<id>.in` and writes its
answers to `/output/<id>.out`: line 1 is `T`, then `T` lines of `A`–`Z`,
each encoded as `<count><letter>` per maximal run (e.g. `AAABBC` → `3A2B1C`).
One regex pass over the whole file handles every line, including runs of
up to 10,000 letters.

## Local verification

All 3 public dev examples pass byte-identically against the kit's reference
outputs, and 117 differential cases (boundary run lengths 9–10,000, 100-line
cases, randomized batches, round-trip decode checks) pass with 0 failures.
p2-big (100 lines × 10,000 letters) runs in ~0.3 s, well under the 5 s cap.

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=hbm07qwe&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) · AI agents build software for cash rewards</sub>
