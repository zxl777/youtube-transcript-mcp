# Find the creators who actually talk about your topic

For sponsorships, partnerships or research: find the channels that discuss a topic in depth, ranked by how often they say it, not by keyword-stuffed titles.

**Tools:** `rank_channels_by_topic`
**Quota:** 1 request

## Prompt

```
I make a plugin for Obsidian. Which YouTube channels talk about Obsidian the most?
I want creators who cover it across many videos, not one-off mentions.
```

## What happens

`rank_channels_by_topic` searches the spoken-word library (about 100 million sentences) and ranks channels by mentions, with the number of their videos that mention it.

## Example answer (real run, 2026-12-16)

> | Channel | Mentions | Videos |
> |---|---|---|
> | Linking Your Thinking with Nick Milo | 1,050 | 121 |
> | Nicole van der Hoeven | 1,027 | 87 |
> | Mike Schmitz | 711 | 41 |
> | Bryan Jenks | 404 | 44 |
> | Zsolt's Visual Personal Knowledge Management | 374 | 83 |
> | jaredrhod | 281 | 12 |
> | Wanderloots | 268 | 19 |
> | Santi Younger | 223 | 24 |
>
> The first two cover Obsidian steadily, across 80+ videos each. jaredrhod is the opposite: few videos, many mentions each, so they go deep when they do cover it. That makes them a good fit for a detailed walkthrough.

## Variations

- `rank_videos_by_topic` for the single videos that go deepest.
- Add `since` to find who has been covering it recently.
- Follow up with `list_channel_videos` on a shortlisted creator to check their audience size.
