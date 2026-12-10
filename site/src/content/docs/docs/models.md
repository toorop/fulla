---
title: Models
description: The models Fulla offers with each provider, and which one to choose. Nano Banana 2.1 is the recommended one.
# Tab and share title, richer than the page heading for search results.
head:
  - tag: title
    content: "Nano Banana, Seedream, GPT Image and more: the models in Fulla"
  - tag: meta
    attrs: { property: og:title, content: "Nano Banana, Seedream, GPT Image and more: the models in Fulla" }
---

A model is what makes the image. The same model can come from more than one provider. **Nano Banana 2.1** is the recommended one and the default.

| Provider | Models |
| --- | --- |
| OpenRouter | Nano Banana 2.1 (default), Nano Banana 3 (new), Nano Banana Pro, FLUX 3.1 (new), Qwen Image 3, Qwen Image 2.1 Pro, MiniMax H3 Image, Seedream 5.5, GPT Image 2.6 Sunburst |
| Google (Gemini API) | Nano Banana 3 (default, new), Nano Banana 2.1, Nano Banana Pro, Nano Banana 2 Lite |
| OpenAI | GPT Image 2.6 Sunburst |

**Nano Banana 3**, Google's newest image model (8 December 2026), is in Fulla with a Google key. It is the first Nano Banana that takes the selection as a real mask, so it knows exactly which area to change. It costs the same as Nano Banana 2.1. OpenRouter offers it too, up to 4K and without the real mask: the selection goes as a guide there, as with Nano Banana 2.1. See [Nano Banana 3 in Adobe Photoshop](/nano-banana-3-in-photoshop/).

Of these, only Nano Banana Pro is also in Photoshop's own generative fill, which offers Nano Banana 2, not 2.1, and older FLUX models (FLUX.1 Kontext and FLUX.2), not FLUX 3.1. Seedream, MiniMax, Qwen Image and GPT Image are not there (checked on 16 November 2026).

## Which one to choose

What we found in our own tests, a handful per model so far, not a benchmark. Prices are for one 2K image through OpenRouter.

- **Nano Banana 2.1**, about $0.06: the one we tested most, on faces, objects added from a reference image and extended canvases, and the most reliable. Start with it, and if you'd rather not test models, stay with it.
- **Seedream 5.5**, about $0.06: very good on a black and white photo where we removed a boat, and it kept the photo's contrast better than MiniMax H3 Image. Worth a try when contrast matters.
- **MiniMax H3 Image**, about $0.04: good on the same photo, for less. Worth it for a simple removal.
- **Qwen Image 3**: it erased a boat behind thin posts well, but it has no room for the whole photo, takes a single reference image, and did clearly worse than Nano Banana 2.1 when adding an object from a reference. Asked to fill the rounded corners of a scanned print “using the reference image”, with no reference image added, it took the photo itself and pasted all of it into the small corner, where Nano Banana 2.1 did well with exactly the same prompt.
- **FLUX 3.1**, about $0.03 ($0.015 at 1K), from Black Forest Labs: very good at adding a glass mug of tea to a kitchen table, with the light through the glass and the tea, for about a third of what Nano Banana 3 cost on the same photo; only the tea bag's label got made-up letters. A scratch it added to the table looked right but stayed sharp where the table was slightly out of focus. Two tries on 10 December 2026, at 1K. Worth a try for adding objects at a low price.
- **GPT Image**: kept faces less close to the original than Nano Banana 2.1 in our tests. It is there when you prefer its look.

These tests ran from 6 to 14 November 2026. The panel shows what each run cost, so you can compare on your own photos.

## Pick a model

Pick a model with the button under the prompt. The [settings](/docs/generative-fill/resolution/) only show what the current model lets you choose.

Fulla offers a tested list of models. To ask for another one, use **Request a model or provider** in the panel's menu (≡, top right).
