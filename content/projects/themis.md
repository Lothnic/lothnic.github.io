---
slug: themis
title: "Themis"
order: 1
featured: true
short: "Small models that decide"
summary: "Small open-weight models that answer typed questions about text and images, with a probability for every option."
date: Oct 2026
status: "v1.0.0"
stack: "PyTorch / Qwen3.5 / LoRA"
image: /images/projects/themis-headline-night.webp
imageLight: /images/projects/themis-headline-day.webp
alt: "Themis’s website: “Small models. Clear decisions.”"
links:
  - "Try it live": https://themis.lothnic.dev/#playground
  - "Website": https://themis.lothnic.dev
  - "2B weights": https://huggingface.co/lothnic/themis-vl-2b
  - "0.8B weights": https://huggingface.co/lothnic/themis-0.8b
---

Themis makes decisions instead of writing text. You give it a case, some questions and the answers you allow. It returns a probability for every option in one forward pass, so there is no generated text to parse.

It handles three kinds of question: pick one option, yes or no, and a score on an ordered scale. The 0.8B model reads text. The 2B model also reads up to two images.

## How it works

Both models start from Qwen3.5 and add LoRA layers trained for decisions. Each question gets its own answer position in the prompt, and the hidden state there is scored only against the valid answers. A softmax over those scores gives the probabilities.

The 2B model keeps Qwen's vision tower frozen. Only the decoder's LoRA layers learn the task.

## Results

| Decision Bench | 0.8B | 2B |
|---|---|---|
| Text cases (949) | 72.50% | 81.66% |
| Cases with images (122) | text only | 93.44% |
| All cases (1,071) | text only | 83.01% |

These are my own runs, not official leaderboard entries. Nine long cases used an 8K context. With the strict 4K limit, the 2B model scores 82.54% overall. The [full results and method](https://themis.lothnic.dev/#benchmarks) are on the site.

[Drishya](/projects/drishya) can use Themis to decide which lecture frames need describing.
