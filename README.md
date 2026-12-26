# byte-golf-reverse-lines

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/MaNanNB666/byte-golf-reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/MaNanNB666/byte-golf-reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

A tiny Node 22 program for the make.fun contest
`u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9`, kept in the
`byte-golf-reverse-lines` repository. Byte golf rewards saying the whole job
in as few bytes as possible, so `main.ts` is deliberately terse: it takes the
single file placed in `/input`, reverses every line by Unicode code point —
so emoji and other astral characters stay intact instead of being torn into
surrogate halves — and writes the result to `/output/<id>.out`, where `<id>`
is the input filename without its extension. Each reversed line is terminated
with a line feed, including the last one, while a completely empty input
produces a completely empty output rather than a stray newline. CRLF line
endings in the input are accepted and normalised to LF on the way out.

The interesting detail is the spread in `[...line]`: iterating a string in
JavaScript yields code points, not UTF-16 code units, which is exactly the
unit this task asks to reverse by. Everything else is just enough filesystem
plumbing to find the one input file and drop the answer in the right place.
