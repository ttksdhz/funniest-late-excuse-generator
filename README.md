# Funniest Late Excuse Generator

[![make.fun · u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/ttksdhz/funniest-late-excuse-generator/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/ttksdhz/funniest-late-excuse-generator/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

A deterministic generator of one-line excuses for being late, built for the
[make.fun bounty "One Line: The Funniest Excuse for Being Late"](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64).

## How it works

`generator.js` is a seeded generator (mulberry32 PRNG) over word banks of
concrete devices, absurd culprits, and deadpan demands, combined through a
handful of one-line templates. The same seed always produces the same line,
so any line can be reproduced exactly by naming its seed.

`main.ts` runs the generator with the chosen seed, checks the result against
the submitted text byte for byte, and writes it to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Every generated line is a single line
of 1–200 characters, matching the competition gate.

```sh
node main.ts                 # write the submitted line to /output/entry.txt
node generator.js            # print the submitted line
node generator.js 36861      # print the line for seed 36861
node generator.js --batch 10 # print 10 candidate lines
```

## The submitted line

Seed `36861`, 117 characters:

> Sorry I'm late, my smartwatch alarm was commandeered by a raccoon demanding a tutorial on how to set daylight saving.

## More lines the generator can produce

- Seed 0: `Sorry I'm late, my front door refused to open until I solved its riddle, and my neighbour can confirm it.`
- Seed 1: `Sorry I'm late, a raccoon reprogrammed my thermostat and now it only speaks in riddles.`
- Seed 4: `Sorry I'm late, my shoelaces unionised and went on strike.`
- Seed 7: `Sorry I'm late, my smartwatch alarm was confiscated by a delivery drone demanding directions to the nearest pond.`

## License

MIT — see [LICENSE](LICENSE).
