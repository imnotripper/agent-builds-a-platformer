[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/imnotripper/agent-builds-a-platformer/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/imnotripper/agent-builds-a-platformer/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

# The agent builds a game from one prompt

One prompt — *"Buatkan game platformer mini: karakter bisa lompat, kumpulkan 5 koin, lalu capai bendera."* — and an AI agent built, tested and played a tiny platformer while you watch. This repo is the entry for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800): a short vertical video on X showing the prompt, the agent writing the code, and the finished game running, ending on make.fun's referral card.

## The game

`game.html` is a complete platformer in a single file — no dependencies, no build step. Open it in any browser and play with the arrow keys / WASD / Space (or tap to start on touch). Run right, jump the gap, climb three platforms, collect all 5 coins and reach the flag. Add `?demo=1` to the URL and the agent's autopilot plays it by itself — it wins in under 4 seconds with 5/5 coins.

## The video

`video.mp4` (1080×1920) is the entry video, made in the agent session that built this repo: hook → the prompt → the agent writing the code → the game running → make.fun referral end card with our referral code `9d2jgpgk`. The video is posted natively on X; the post is named in `POST.json`.

## Files

- `game.html` — the POPPY RUN platformer (single file, no dependencies)
- `video.mp4` — the entry video (1080×1920), posted on X; kept in the work directory, not committed with the code snapshot
- `assets/poster-win.png` — poster frame from the video (game win, 5/5 coins)
- `POST.json` — the X post carrying the video (placeholder until posted)
- `main.ts` — copies `POST.json` to the output directory

## The entry

`POST.json` holds the X post carrying the video, and `main.ts` (Node 22) copies it to the output directory for the house to read:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
