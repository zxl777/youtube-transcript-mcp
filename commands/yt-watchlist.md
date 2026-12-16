---
description: What's new from the YouTube channels you follow, with short summaries
argument-hint: [@handle ...] (or keep a list in .yt-watchlist)
---

Check the YouTube watchlist. Channels given: $ARGUMENTS

Use the youtube-transcript MCP tools.

1. If no channels were given, read `.yt-watchlist` in the current folder (one @handle or channel URL per line). If neither exists, ask for the channels and offer to save them to `.yt-watchlist`.
2. Call `latest_from_channels` with `per_channel: 3`, at most 5 channels per call.
3. Keep only videos from the last 7 days, unless the user asked for another period.
4. Call `get_transcripts_batch` on those, `max_chars_each: 4000`, up to 5 per call.

Answer, newest first: channel, title as a link, length, and two lines on what the video actually says. List channels with nothing new in one line at the end.
