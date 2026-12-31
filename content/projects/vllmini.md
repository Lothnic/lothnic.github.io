---
slug: vllmini
title: "vLLMini"
order: 9
featured: false
summary: "A small LLM inference engine written from scratch in PyTorch, for Llama, Qwen and Mistral models."
date: Apr 2026
status: "Learning project"
stack: "Python / PyTorch / CUDA"
image: 
links:
  - "Read the post": /blog/vllmini_architecture
  - "Code": https://github.com/Lothnic/vllmini
---

vLLMini is my own take on vLLM, built to understand what happens inside a modern LLM serving stack. It has KV caching, FlashAttention, streaming output and optional 4-bit quantization, so a 7B model fits on an 8 GB card.

I wrote about how it works in [Building a Minimal LLM Inference Engine in PyTorch](/blog/vllmini_architecture).

## What I learned

- How KV cache layout affects generation speed and memory pressure.
- Why quantization is a systems tradeoff, not just a model-quality setting.
- How much complexity hides behind a clean sampling API.
