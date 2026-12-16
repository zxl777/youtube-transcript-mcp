# Turn a how-to video into a checklist

You want the steps, not a video you have to pause every 20 seconds. Read the transcript and rewrite it as a checklist with a link to each step.

**Tools:** `get_youtube_transcript`
**Quota:** 1 request

## Prompt

```
Turn https://www.youtube.com/watch?v=T0F_hibWHlU into a checklist I can follow
in the garage. Tools first, then steps. Link each step to the moment in the video.
```

## What happens

`get_youtube_transcript` returns the full text with a timestamp on every paragraph (this one is 6 minutes, about 950 words), which is enough to write steps that link back to the video.

## Example answer (real run, 2026-12-16)

> **You need:** tire levers, a pump, a marker, a patch kit (pre-glued or the glue-and-patch kind).
>
> 1. [ ] Take the tire and tube off the rim.
> 2. [ ] Pump the tube to about twice its normal width. Listen and feel for escaping air, or dip it in water. Mark every hole. ([1:06](https://www.youtube.com/watch?v=T0F_hibWHlU&t=66s))
> 3. [ ] Find the cause before patching ([1:36](https://www.youtube.com/watch?v=T0F_hibWHlU&t=96s)):
>    - pin hole: feel inside the tire for a thorn, wire or glass and remove it;
>    - two short side cuts ("snake bite"): you hit something, or pressure was too low;
>    - no hole at all: test the valve with soapy water ([3:15](https://www.youtube.com/watch?v=T0F_hibWHlU&t=195s));
>    - also check the rim strip and for spokes poking through.
> 4. [ ] Roughen the area with the sandpaper, wipe with alcohol, let it dry. ([3:45](https://www.youtube.com/watch?v=T0F_hibWHlU&t=225s))
> 5. [ ] Patch it ([4:18](https://www.youtube.com/watch?v=T0F_hibWHlU&t=258s)):
>    - pre-glued: peel, press on squarely;
>    - glue kit: thin coat, **wait until it is dry** (several minutes), then press the patch on hard, especially the edges. Leave the clear film on.
> 6. [ ] Don't inflate the tube outside the tire to test it. That stretches it and weakens the patch.
> 7. [ ] Reinstall, or roll it up with the air out as a spare.
>
> If the tire itself is torn, use a tire boot to get home and replace the tire soon. ([2:44](https://www.youtube.com/watch?v=T0F_hibWHlU&t=164s))

## Variations

- Recipes: "ingredients with amounts, then steps".
- Software tutorials: "list every command he types, in order".
- Another language: add `lang` to read a different caption track, or ask for the checklist in your language.
