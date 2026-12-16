---
description: Summarise a YouTube video, with a link to each key moment
argument-hint: <youtube-url> [what to focus on]
---

Summarise this YouTube video: $ARGUMENTS

Use the youtube-transcript MCP tools.

1. Call `get_video_details` for the title, length and chapter list.
2. Read the content:
   - Under about 90 minutes: `get_youtube_transcript`. If the result says there is more, continue with the `offset` it gives.
   - Longer, with chapters: read the chapters that matter with `get_transcript_section` (from one chapter's start to the next one's).
   - If a focus was given after the URL, use `find_in_transcript` for it first and read only around the matches.
3. Write:
   - One line on what the video is and who it is for.
   - 5 to 8 key points, each with a timestamp link (`https://www.youtube.com/watch?v=ID&t=SECONDSs`).
   - Anything the speaker recommends doing, as a short list.

Quote only short phrases. Say so if the captions are auto-generated and a name or number looks mis-heard.
