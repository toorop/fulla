---
title: Changelog
description: What changed in each version of Fulla.
---

Every version is listed here, newest first, with the [releases on GitHub](https://github.com/toorop/fulla/releases).

## 0.1.4

- **FLUX 3.1** from Black Forest Labs, with OpenRouter: about $0.03 for a 2K image, up to 4K. See [Models](/docs/models/).
- **Nano Banana 3 with OpenRouter**, up to 4K. OpenRouter has no way to send a mask, so the selection goes as a guide there, as with Nano Banana 2.1; with a Google key, Nano Banana 3 keeps the real mask and goes up to 8K. See [Nano Banana 3 in Adobe Photoshop](/nano-banana-3-in-photoshop/#with-openrouter).
- **GPT Image 2.6 Sunburst only**, OpenAI's newest, through OpenRouter and with an OpenAI key; it is now the default with an OpenAI key. GPT Image 2.5 Sunburst, 2.5 Flare and 2 are gone. If you had picked one of them, Fulla goes back to the default model.

## 0.1.3

- **Nano Banana 3**, Google's newest image model, with a Google (Gemini API) key. It is the first Nano Banana that takes the selection as a real mask, and costs the same as Nano Banana 2.1. It is now the default model for Google. It goes up to 8K when you choose it: Google takes the real mask at 1K and 2K only, so at 4K and 8K the selection goes as a guide, as with other models, and Auto stays at 2K. See [Nano Banana 3 in Adobe Photoshop](/nano-banana-3-in-photoshop/).

## 0.1.2

- **Add a key** now works for OpenRouter too: paste a key you created on openrouter.ai, for example one with a credit limit. Connect with OpenRouter stays the easy way.

## 0.1.1

Two more [models](/docs/models/) with OpenRouter:

- **Seedream 5.5**, which gave very good results in our tests.
- **MiniMax H3 Image**, good results for less: about $0.04 for a 2K image.

## 0.1.0

Fulla's first release: generative fill in Photoshop 2026 (27.11 or later), through your own account with [OpenRouter](/docs/providers/), OpenAI or Google. Select an area, describe what you want, and click Generate.

- [Models](/docs/models/): Nano Banana 2.1 (recommended) and Nano Banana Pro, Qwen Image 3 and 2.1 Pro, GPT Image 2.6, 2.5 Sunburst, 2.5 Flare and 2.
- [Automatic resolution](/docs/generative-fill/resolution/), up to 4K.
- Up to 8 [reference images](/docs/generative-fill/reference-images/) per document, and the whole photo sent along as a scene reference when the selection is small.
- Automatic [colour](/docs/colours/) and tone matching, so a fill blends with the photo around it.
- The cost of every run shown in dollars, no subscription.
- [Install](/docs/install/) with the Creative Cloud app on Windows and macOS, or a Windows-only installer that needs no administrator rights.
