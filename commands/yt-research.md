---
description: Research a question across many YouTube videos and their comments
argument-hint: <question or topic>
---

Research this on YouTube: $ARGUMENTS

Use the youtube-transcript MCP tools, one call at a time.

1. Call `get_account_status` and plan within the requests left today. A full run takes about 10 to 15.
2. Search with 2 or 3 different wordings using `search_youtube_videos`. Keep videos with real views and a sensible length, from different channels. Use `uploaded_within` if the question is about something recent.
3. Pick up to 5 videos and call `find_in_videos` with keywords for the question (synonyms and likely caption mis-hearings included). Note which videos never mention it.
4. For the 1 or 2 most useful videos, call `get_video_comments` to see what viewers report from their own experience.
5. If the question is about a trend or how widely something is discussed, add `spoken_mentions_over_time` or `rank_videos_by_topic`.

Answer:
- The answer first, in two or three sentences.
- Each supporting point with the number of independent videos that back it and a timestamp link for each.
- Where sources disagree, say so.
- What the comments add.
- Which videos you checked, so the reader can judge the sample.
