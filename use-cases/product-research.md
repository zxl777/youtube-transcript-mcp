# Research a purchase across several reviews

Before buying something, find what several independent reviewers say about the one thing you care about, then check the comments for what owners report.

**Tools:** `search_youtube_videos` → `find_in_videos` → `get_video_comments`
**Quota:** 1 + 5 + 1 = 7 requests

## Prompt

```
I'm buying a standing desk. Find 5 popular reviews and tell me what each one
says about wobble and stability. Then check the comments of the most viewed one
for what owners say after using one for a while.
```

## What happens

1. `search_youtube_videos` with `min_views: 100000` returns well-watched reviews from 2017 to 2026.
2. `find_in_videos` searches all 5 for `wobble`, `wobbly`, `stability` in one call and returns only those passages, grouped by video.
3. `get_video_comments` returns the top comments with like counts.

## Example answer (real run, 2026-12-16)

> **On wobble, the 5 reviews agree on one thing: height and leg count matter more than price.**
>
> - Ahnestly ([1:02](https://www.youtube.com/watch?v=Ei_Wq7cdBwg&t=62s)): every two-legged desk wobbles at standing height, including a $1,700 one they tested. Adding weight on top makes it worse, not better.
> - Reid Wilking ([2:33](https://www.youtube.com/watch?v=W_sbV_phAa4&t=153s)): mid-range desks are fine for light setups, but with dual monitors on arms at full height you will still see some movement. Heavier frames (he names the FlexiSpot E7) are a noticeable step up.
> - Switch and Click ([0:32](https://www.youtube.com/watch?v=4F8VAo6Fe4w&t=32s)): a $100 desk was usable but felt wobbly at the top of its range, with thin legs and a 176 lb limit.
> - David Zhang ([2:38](https://www.youtube.com/watch?v=wZi903mkis0&t=158s)): most electric desks sway if you shake them, but he never noticed it while typing. A crossbar or four legs fixes it, at a cost.
> - Bob & Brad never mention stability. Their video is about the health side.
>
> **From the comments** (top video, 3.0M views): the most-liked owner reports are about switching between sitting and standing rather than standing all day. One owner says six months of use ended years of lower back trouble (567 likes). Several say the real win is setting the exact sitting height.
>
> **So:** if you stand tall or run heavy monitors, look at four-legged or heavy-frame desks. Otherwise a mid-range two-legged desk is fine.

## Variations

- "Which of these reviews were sponsored?" (`find_in_videos` with `sponsor`, `affiliate`, `discount code`).
- Compare two products: one `find_in_videos` per product, same keywords.
