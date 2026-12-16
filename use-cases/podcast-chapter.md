# Read one chapter of a 3-hour podcast

You want the part of a long episode that matters to you, not all 25,000 words of it. Look up the chapter list, then read only the stretch between two timestamps.

**Tools:** `get_video_details` → `get_transcript_section`
**Quota:** 2 requests

## Prompt

```
In the Lex Fridman episode with Jensen Huang (https://www.youtube.com/watch?v=vif8NQcjVf0),
find the chapter about NVIDIA's moat and tell me what he says the moat is.
Link the moments you quote.
```

## What happens

1. `get_video_details` returns 21 chapters. "NVIDIA's moat" runs from 1:15:04 to 1:20:41.
2. `get_transcript_section` with `from: "1:15:04"`, `to: "1:20:41"` returns about 5 minutes of text instead of the full 2.5 hours.

## Example answer (real run, 2026-12-16)

> Jensen names two advantages, in this order:
>
> 1. **The CUDA install base** ([1:15:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4520s)). He says a rival platform with the same technology "wouldn't make any difference at all", because the moat is the millions of developers who ported their software to CUDA and trust NVIDIA to keep it going. He adds speed: a new generation every year, so code on CUDA gets faster just by waiting.
> 2. **The ecosystem** ([1:17:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4677s)). One architecture runs in every major cloud, in supercomputers, cars, robots and base stations.
>
> He also says the unit he thinks in has moved from the chip to the whole AI factory ([1:19:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4743s)).

## Variations

- "Give me a one-paragraph summary of every chapter" (one `get_transcript_section` per chapter).
- "What does he say between 1:55:00 and 2:11:00?" when the video has no chapters.
