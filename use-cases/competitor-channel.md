# Break down a competitor's channel

What has a channel been publishing lately, what is working, and how do its best videos open? List the recent uploads with views, then read only the first minute of the top performers.

**Tools:** `list_channel_videos` → `get_transcripts_batch`
**Quota:** 1 + 1 per video read (4 in this example)

## Prompt

```
Look at @aliabdaal's last 20 videos. Which topics get the most views?
Then read the opening of the top 3 and tell me what the hooks have in common.
```

## What happens

1. `list_channel_videos` with `limit: 20` returns titles, views, length and dates.
2. `get_transcripts_batch` with the 3 most-viewed IDs and `max_chars_each: 1000` returns only the first minute of each, so three videos cost almost no context.

## Example answer (real run, 2026-12-16)

> **What gets views.** AI and productivity lead. The top three of the last 20:
>
> | Video | Views |
> |---|---|
> | I Tried Fully Automating My Video Editing With AI (RAW RESULTS) | 737K |
> | How to Learn So Fast People Assume You're Naturally Gifted (with AI) | 471K |
> | Brutally Honest Advice About Productivity in 26 Minutes | 440K |
>
> Money and business titles ("How I'd Make Money in 2027", "The 9-5 Trap") sit lower, at 100–215K.
>
> **How the hooks work.**
> - The AI editing video opens on the result, mid-reaction, before saying what the test is.
> - The learning video states the payoff and the format in one line: 13 tips, let's go.
> - The productivity video opens with a confession: influencers like him are paid to make productivity look complicated.
>
> Common thread: the promise comes in the first 15 seconds, and two of three put the strongest moment before any setup.

## Variations

- Read page 2 and 3 of the channel (`offset: 20`, `offset: 40`) to see a longer trend.
- "Which of their videos mention Notion, and what do they say about it?" (`find_in_videos` over the list).
