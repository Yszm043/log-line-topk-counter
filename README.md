# Log Line Deduplicator and Top-K Counter

Counts exact non-empty lines in the input file and writes the ten most frequent keys.
Ties are ordered by ASCII byte value. Empty input still creates an empty output file.

Run with Node.js 22:

```sh
node main.ts
```
