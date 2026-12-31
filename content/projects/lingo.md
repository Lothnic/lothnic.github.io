---
slug: lingo
title: "LINGO"
order: 12
featured: false
summary: "A Kangri-Hindi translation model you can install in Argos Translate, trained from scratch on 26,779 sentence pairs."
date: Nov 2025
status: "Finished"
stack: "PyTorch / OpenNMT / Modal"
image: 
links:
  - "Code": https://github.com/Lothnic/LINGO
---

LINGO translates between Kangri and Hindi. It's a 6-layer Transformer trained from scratch on 26,779 sentence pairs, converted with CTranslate2 and packaged for Argos Translate.

## What I learned

- How data cleaning matters more than architecture changes for small parallel corpora.
- Why the deployment format decides whether a translation model is actually usable.
- Where evaluation gets difficult for regional and low-resource languages.
