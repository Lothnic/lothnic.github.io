---
slug: deltavision
title: "DeltaVision"
order: 13
featured: false
summary: "Compares two images of the same thing and shows what changed."
date: Oct 2025
status: "Hackathon project"
stack: "Python / OpenCV / Streamlit"
image: 
links:
  - "Code": https://github.com/Lothnic/DeltaVision
---

DeltaVision takes two images, lines them up and highlights the differences as a heatmap. I built it at the TrackShift hackathon. It works from the command line, as a web app and as an API.

## How it works

SIFT feature matching aligns the two images. The difference between them is then turned into a heatmap and a report.

## What I learned

- Why inspection systems need human feedback for ambiguous cases.
- How preprocessing choices affect both speed and false positives.
