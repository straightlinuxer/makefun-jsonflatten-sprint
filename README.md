# jsonflatten-sprint (make.fun bounty)

Fastest nested JSON flattener in Node 22: one native `JSON.parse`, dotted
field names, columns sorted in JS default order, exact CSV quoting.

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/straightlinuxer/makefun-jsonflatten-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/straightlinuxer/makefun-jsonflatten-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

## Run

```
node main.ts
```

Reads `/input/<id>.in` (or `$MAKEFUN_INPUT_DIR`) and writes `/output/<id>.out`
(or `$MAKEFUN_OUTPUT_DIR`): a header line and one CSV line per row.
