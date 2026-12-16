---
description: Break down a YouTube channel: what it publishes, what gets views, how the hooks open
argument-hint: <@handle or channel URL>
---

Break down this YouTube channel: $ARGUMENTS

Use the youtube-transcript MCP tools.

1. Call `list_channel_videos` with `limit: 30`.
2. Group the videos by topic or format. For each group give the count and the median views. Leave videos with no view count out of the medians (they are often members-only or premieres).
3. Take the 3 to 5 most viewed and call `get_transcripts_batch` with `max_chars_each: 1200` to read only their openings.

Answer:
- What the channel publishes and how often.
- What gets views and what doesn't, with numbers.
- How the top videos open: what happens in the first 15 to 30 seconds, and what they have in common.
- Two or three ideas someone in the same niche could take from this.
