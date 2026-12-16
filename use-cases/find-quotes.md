# Find every moment a video talks about something

You remember a guest said something about security, but the episode is 3 hours long. Search inside the transcript and get back only the matching passages, each with a link that opens the video at that second.

**Tools:** `find_in_transcript`
**Quota:** 1 request

## Prompt

```
In https://www.youtube.com/watch?v=YFjfBk8HI5o, where do they talk about security
or prompt injection? Give me timestamps and one line on each.
```

## What happens

`find_in_transcript` with `keywords: ["security", "prompt injection"]` reports 17 matching paragraphs and returns the first few, each with a timestamp link. Matching ignores case, so add spelling variants and likely caption mistakes to the keywords.

## Example answer (real run, 2026-12-16)

> 17 passages mention it. The main ones:
>
> - [3:36](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=216s): Lex frames the trade-off. An agent with access to your data is useful because of that access, so you are responsible for protecting it.
> - [4:09](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=249s): he calls an agent with system-level access "a security minefield" that is also the future.
> - [18:24](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1104s): Peter recalls running his bot on Discord before he had built sandboxing, with only a prompt telling it to listen to him, and people trying to hack it.
> - [39:43](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2383s): after the launch, security researchers flooded his inbox.
>
> Want the other 13?

## Variations

- "Quote exactly what she says about pricing" (raise `context` to get the surrounding paragraphs).
- Fact-check a clip: "Did he really say X? Show me the full passage."
