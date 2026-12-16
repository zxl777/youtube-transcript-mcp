---
description: Find every moment a video talks about something, with timestamps
argument-hint: <youtube-url> <topic>
---

Find where this video talks about the topic: $ARGUMENTS

Use the youtube-transcript MCP tools.

1. Turn the topic into 3 to 8 keywords: the words themselves, synonyms, and spellings auto-captions often get wrong (names, brands, numbers written as words).
2. Call `find_in_transcript` with those keywords. If it reports more matches than it showed, raise `max_hits`.
3. If a match is cut mid-thought, read around it with `get_transcript_section`.

Answer with one line per moment: the timestamp as a link, then what is said there in your own words, with a short exact quote where the wording matters. End with how many passages matched in total. If nothing matches, say which keywords you tried.
