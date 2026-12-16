# Keep up with a list of channels

"Anything new from the channels I follow?" Get the newest uploads of several channels in one call, then skim only the new ones.

**Tools:** `latest_from_channels` → `get_transcripts_batch` (optional)
**Quota:** 1 per channel, plus 1 per video you skim

## Prompt

```
What did @mkbhd, @veritasium and @fireship post recently?
For anything from the last 3 days, give me a two-line summary.
```

## What happens

1. `latest_from_channels` with `per_channel: 3` returns the newest uploads of each channel, with views, length and date.
2. For the recent ones, `get_transcripts_batch` with a small `max_chars_each` reads just enough to summarise.

## Example result (real run, 2026-12-16)

The first call returns:

```
## Marques Brownlee - Videos
1. Is Motorola... Back? · 8.9M views · 15:17 · 2026-12-07
2. Welcome to MKBHQ! The Ultimate Video Studio Tour · 30:22 · 2026-12-03
3. I've Been Keeping This A Secret · 4.6M views · 17:31 · 2026-11-26

## Veritasium - Videos
1. Stealth is so much weirder than I thought... · 9.5M views · 37:28 · 2026-12-08
2. Are Rogue Waves Real? · 14M views · 28:04 · 2026-11-26
3. Randomness is a lie. Let me explain · 6.1M views · 38:48 · 2026-11-19

## Fireship - Videos
1. Jensen's worst month just got even worse... · 80K views · 5:36 · 2026-12-16
2. OpenAI just crashed Anthropic's trillion-dollar party... · 1.9M views · 5:41 · 2026-12-15
3. The company that guards your secrets just lost its own... · 1.6M views · 5:00 · 2026-12-12
```

Only the Fireship videos fall in the last 3 days, so only those get read.

## Make it a routine

In Claude Code, put the channel list in a file and run it on a schedule, or use the `/yt-watchlist` command from the [plugin](../README.md#claude-code-plugin).
