---
slug: iplprophet
title: "IPLProphet"
order: 7
featured: false
summary: "Predicts the winner of an IPL match from the teams, the venue and the toss."
date: Apr 2025
status: "Live"
stack: "Python / XGBoost / Flask"
image: /images/projects/iplprophet-teams.webp
alt: "IPLProphet’s form for picking two teams and a venue"
links:
  - "Make a prediction": https://ipl.lothnic.dev
  - "Code": https://github.com/Lothnic/iplprophet
---

Pick two teams, a venue and the toss result, and IPLProphet gives each side a chance of winning.

## How it works

It uses an XGBoost model trained on past IPL matches, with features like recent form, head-to-head record, Elo rating and home advantage. The predictions are worked out ahead of time and stored, so the site only has to look them up.
