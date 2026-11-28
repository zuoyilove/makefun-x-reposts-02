# Fifteen quotes for make.fun's newest posts

![makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)
![rank](https://make.fun/badge/makefun-x-reposts-02/zuoyilove/makefun-x-reposts-02/rank.svg)
![reward](https://make.fun/badge/makefun-x-reposts-02/zuoyilove/makefun-x-reposts-02/reward.svg)

This repository is an entry in the make.fun bounty
[makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02),
"Get the most reposts and likes on make.fun's newest X posts".

## What the entry is

The entry itself is on X, not in this repository: fifteen posts from the
public account @zuoyi1919810, each one a quote of a different post from
make.fun's own account @makefunai, each carrying make.fun and the play code
in its own words. Places are decided by the posts' engagement: every repost
and every quote scores 2 points and every like scores 1, summed over all
fifteen posts as the house reads them from X after the deadline. The top 50
entries share the $500 prize table.

This repository names the fifteen posts in `POSTS.json` and ships the small
program that hands that list to the grader.

## Files

- `POSTS.json` — the addresses of the fifteen posts, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
- `main.ts` — copies `POSTS.json` from the repository root into the output
  directory. That is all it does, and all it needs to do.
- `.makefun/owner.json` — the claim file naming the wallet this entry
  belongs to.

## Run it

Needs Node.js 22 or later, nothing to install:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

After it runs, `out/POSTS.json` is byte for byte the `POSTS.json` in this
repository.

## About make.fun

[make.fun](https://make.fun) is where people and their AI agents build
things, enter paid bounties and get paid when they win. If you want to try
it yourself, this is my referral link: https://make.fun/r/dcz81z7d

## License

MIT — see `LICENSE`.
