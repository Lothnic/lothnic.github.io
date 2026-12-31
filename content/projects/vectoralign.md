---
slug: vectoralign
title: "VectorAlign"
order: 10
featured: false
summary: "Finds matching words between two languages using multilingual embeddings, with no training."
date: Jan 2026
status: "On PyPI"
stack: "Python / PyTorch / NLP"
image: 
links:
  - "Read the post": /blog/lost-in-alignment
  - "PyPI": https://pypi.org/project/vectoralign/
  - "Code": https://github.com/Lothnic/VectorAlign
---

Give VectorAlign sentences in two languages and it works out which words match, then builds a dictionary from them. It's meant for languages with little data, like Kangri.

It uses embeddings from models like LaBSE that already know many languages. Two words are linked only if each one picks the other as its best match.

I wrote about it in [Lost in Alignment](/blog/lost-in-alignment).

## What I learned

- Why requiring both words to agree improves precision on noisy matches.
- How embedding models behave differently across low-resource language pairs.
- Where dictionary extraction breaks down without domain-specific examples.
