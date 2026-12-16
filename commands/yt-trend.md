---
description: How much YouTube talks about something over time, and who talks about it most
argument-hint: <word or phrase>
---

Show how YouTube talks about: $ARGUMENTS

Use the youtube-transcript MCP spoken-word tools. They search about 100 million sentences said in English videos.

1. Think of how auto-captions might mis-hear the phrase (names, brands, numbers) and pass up to 5 variants in `also_match` on every call.
2. `spoken_mentions_over_time` with `bucket: "week"`, or `"month"` for a range over 3 months.
3. `rank_channels_by_topic` with `limit: 10`.
4. `search_spoken_words` with `limit: 10`, restricted with `since` to the busiest period, to see what was being said.

Answer:
- Rising, steady or fading, using the rate per million sentences, not raw counts. The first period (2026-09-13) holds a one-off backfill, so compare its rate only.
- The channels that cover it most.
- A few representative things people said, each with a timestamp link.

Say that the library is a sample of YouTube (the videos people looked up on youtube-transcript.ai), not all of it.
