# JSON Cleanup — first record per id, sorted by numeric id

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/iqbalrebel27/json-cleanup-first-wins-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/iqbalrebel27/json-cleanup-first-wins-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

An entry for the make.fun **JSON Cleanup Sprint: One Program, Perfect Output**
bounty. `main.ts` writes the entry text to `/output/entry.txt`: a Node.js 22
program (standard library only) that reads a JSON array of objects from stdin,
keeps the first record for each `id`, sorts the survivors by ascending numeric
id (negatives and large safe integers handled exactly), and writes the resulting
JSON array to stdout with every field preserved.

## Run

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

The written program itself is a stdin→stdout filter:

```sh
echo '[{"id":2,"v":"b"},{"id":-1},{"id":2,"v":"dupe"}]' | node solution.mjs
# [{"id":-1},{"id":2,"v":"b"}]
```

One pass into a `Map` guarded by `has()` (first record wins, later duplicates
with different data dropped), then a `<`-comparator sort — no quadratic scans,
no subtraction overflow, no stdout noise. Empty array in, empty array out.
Deterministic; the entry text is guarded to the 1–1000 character gate.

## License

MIT — see [LICENSE](LICENSE).
