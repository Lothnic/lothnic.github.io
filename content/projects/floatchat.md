---
slug: floatchat
title: "FloatChat"
order: 14
featured: false
summary: "Ask questions about ocean data in plain language instead of writing SQL."
date: Sep 2025
status: "Prototype"
stack: "LangChain / FastAPI / RAG"
image: 
links: []
---

FloatChat lets you explore oceanographic data by asking for it. It turns a question into SQL and runs it over more than 580 NetCDF profiles.

## What I learned

- Why scientific datasets need careful schema grounding before an LLM writes queries.
- How retrieval context can reduce invalid SQL in domain-specific tools.
- Why trust depends on showing people the generated query and where the data came from.
