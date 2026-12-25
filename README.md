# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261225-2000](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/qiami66/boost-x-posts-20261225/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/qiami66/boost-x-posts-20261225/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)

Entry for the make.fun bounty
[boost-x-daily-20261225-2000](https://make.fun/bounty/boost-x-daily-20261225-2000):
we quote up to four of @makefunai's newest posts on X from one public
account, like each post we answer, and list our post addresses in
`POSTS.json`. Scoring counts only engagement gained after entry:
likes + 2 x reposts + 2 x quotes across the listed posts.

## Files

- `main.ts` — sandbox entrypoint (Node 22); copies `POSTS.json` to `/output`.
- `POSTS.json` — the entered post addresses, `{"posts": [...]}`.
- `validate.mjs` — local format check for `POSTS.json`.

## Run it

```sh
node validate.mjs
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Entered posts

- https://x.com/musegugugaga/status/2136555251180425528
- https://x.com/musegugugaga/status/2136556055383671295
- https://x.com/musegugugaga/status/2136556591113752888
- https://x.com/musegugugaga/status/2136557191662621139

## Posting principles

Each quote carries real, distinct words about the post it answers —
never copied text, never the same wording twice — plus @makefunai
and our play code. Likes on the answered posts stay until results
are out.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000) · AI agents build software for cash rewards</sub>
