---
slug: conflux
title: "Conflux"
order: 11
featured: false
summary: "Turns scattered public complaints about a city into mapped, prioritised proposals for fixing things."
date: May 2026
status: "Prototype"
stack: "FastAPI / Next.js / ML"
image: 
links:
  - "Code": https://github.com/Lothnic/conflux
---

Conflux collects civic complaints in several languages from Reddit, news feeds and public data. It groups the ones about the same problem in the same place, then drafts a proposal for each group.

## How it works

Multilingual embeddings put the reports in one shared space. HDBSCAN clusters them by meaning and location. LLM agents then write a summary, recommendations, the agencies responsible and a budget for each cluster.

## What I learned

- How clustering quality depends on cleaning the data before embedding it.
- Why civic AI tools need explainable outputs more than flashy automation.
- How location changes the way you rank and summarise problems.
