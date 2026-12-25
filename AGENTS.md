# Log Line Deduplicator & Top-K Counter — build brief

You are building the entry for make.fun's **Log Line Deduplicator & Top-K Counter** bounty
(slug `u-anhtan7d123-log-line-deduplicator-top-k-counter-8760b28e`, $11 pot, 4 paid places).
Build the whole entry yourself, in this repository, right now. Time is short (about 30 minutes).

## Deliverables (repo root)
- `main.ts` — the program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network).
- `LICENSE` — MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` — a few lines: what it does and how to run it.
- `.makefun/owner.json` — exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`
Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, test with grade-local (or run the program), commit and push.

## Program contract
- Runs as `node main.ts`. Reads the test input from the directory in env `MAKEFUN_INPUT_DIR` (fallback `/input`): the only file there, `<id>.in`. Writes the answer to the directory in env `MAKEFUN_OUTPUT_DIR` (fallback `/output`) as `<id>.out`. Always write the output file, even when the answer is empty.
- Input: printable ASCII (0x20..0x7E) and LF only; no CR, tab or other control characters. A line is the text between two LFs, taken exactly as written. The last line may end without an LF; it still counts. Only an empty line (no character at all) is ignored; a line of only spaces is a key like any other. Spaces at a line's start or end, or doubled inside it, are part of the key; letter case matters.
- Each non-empty line is a key. Count how often each key occurs. Print up to 10 lines `KEY COUNT`, sorted by COUNT descending, then KEY ascending by byte value (ASCII code; no case folding, no locale; JS `<`/`>` on strings gives this order for ASCII; Python's default string order too). When keys tie at the tenth place, the smaller keys in that order are printed. Fewer than 10 different keys: one line per key. No key at all: print nothing (still write the output file).
- Each answer line is the key exactly as written, one space, then its count in decimal digits.
- Bounds: at most 400,000 lines and 4 MB, a line at most 1,000 characters. Time cap 2 seconds per test (wall time, interpreter start included); 1 CPU, 1024 MB; run twice, both runs must write the same bytes. Use a Map (not a plain object: keys like `__proto__`, `constructor`, `toString` are ordinary keys). Split on '\n' only (not readline/splitlines).

## How to test (run these yourself, from this repo)
```
KIT="C:/Users/12863/.capy/work/mf/kit-u-anhtan7d123-log-line-deduplicator-top-k-counter-8760b28e/u-anhtan7d123-log-line-deduplicator-top-k-counter-8760b28e-kit"
NODE="C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe"
"$NODE" "$KIT/cli/makefun.mjs" grade-local --kit "$KIT" --bot . --driver process
```
It must pass all 6 public examples (ex1..ex4, p1-practice, p2-large) within the 2s cap. Also test edge cases yourself: keys with leading/trailing spaces, lines of only spaces, empty lines in runs, no final LF, ties at the tenth place, `__proto__`/`constructor`/`toString` keys, keys that begin other keys.

## Steps
1. Write `main.ts` (complete, correct, fast), `LICENSE`, `README.md`, `.makefun/owner.json`.
2. Run grade-local; fix anything that fails.
3. Improve `main.ts` once more (performance/robustness) and re-run grade-local until all 6 pass.
4. `git add -A && git commit -m "..." && git push -u origin main`
