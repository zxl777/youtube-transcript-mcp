# Track how much YouTube is talking about something, week by week

Is a launch still being talked about, or has the buzz faded? Count mentions in what people actually say on camera, not in titles.

**Tools:** `spoken_mentions_over_time`
**Quota:** 1 request

This uses the spoken-word library: about 100 million sentences from about 425,000 English videos, growing by millions of sentences a day. It is a sample of YouTube (the videos people looked up on youtube-transcript.ai), so compare the rate per million sentences, not raw counts.

## Prompt

```
How often is "Opus 5.5" mentioned on YouTube each week since October?
Is the launch buzz over?
```

## What happens

`spoken_mentions_over_time` with `bucket: "week"` returns mentions and the rate per million sentences for each week. Auto-captions write numbers and names in different ways, so pass the variants in `also_match` (`"opus five point five"`, `"opus 55"`).

## Example answer (real run, 2026-12-16)

> The buzz peaked in mid-October and has faded since:
>
> | Week | Mentions per million sentences |
> |---|---|
> | Oct 5–11 | 28.8 |
> | **Oct 12–18** | **44.2** (peak) |
> | Oct 19–25 | 17.9 |
> | Nov 2–8 | 10.3 |
> | Nov 16–22 | 9.9 |
> | Dec 7–13 | 5.9 |
>
> By December it is mentioned at about an eighth of the peak rate. It is still being talked about, mostly in passing.

## Variations

- Compare two products: run it once for each and put the rates side by side.
- One creator only: add `channel` to see how often a channel brings something up.
- Find the source of a spike: `search_spoken_words` with `since`/`until` set to the peak week.
