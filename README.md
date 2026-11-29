[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) [![rank](https://make.fun/badge/news-image-20261128/Renga154/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) [![reward](https://make.fun/badge/news-image-20261128/Renga154/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

# THE WORLD TODAY

Saturday 28 November 2026 · 40 stories · 9 regions · 18 fields

The front page pairs 12 illustrated lead panels with a numbered also-list of 28 briefs, a dot-grid map of lead locations, date-check exclusions, and a follow-ups line.

## Run locally

From the repository root, run with Node 22.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The renderer uses only the Node standard library and runs offline. It decompresses the story data from `build/svg-data.json.gz` and glyphs from `build/glyphs.json.gz` at runtime and deterministically regenerates the gitignored `out/entry.png`. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.png`.
