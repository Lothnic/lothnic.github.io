---
slug: drishya
title: "Drishya"
order: 3
featured: true
short: "Reads textbooks aloud"
summary: "Reads textbook pages and lectures aloud in Indian languages, pictures and formulas included, for blind and low-vision students."
date: Dec 2026
status: "Live, free, no account"
stack: "Python / Sarvam AI / Themis"
image: /images/projects/drishya-water-cycle-night.webp
imageLight: /images/projects/drishya-water-cycle-day.webp
alt: "Drishya’s website, with a Hindi diagram of the water cycle ready to be read aloud"
links:
  - "Open Drishya": https://drishya.lothnic.dev
  - "Watch the demo": https://drishya.lothnic.dev/demos.html
  - "Code": https://github.com/ysinghc/sarvam-hackathon
---

A screen reader reads the text of a textbook, then goes silent at the diagram. Drishya reads the whole page. Send it a photo or a PDF, and it reads the text in order, tables row by row and formulas sign by sign, and describes each picture.

It does the same for lectures. Pick one of 20 MIT lectures or paste a link, and it pauses at each graph or diagram to explain it aloud. You can ask questions by voice.

It speaks ten Indian languages and English.

## How it works

Sarvam's models read the page, translate and speak. [Themis](/projects/themis) or a similar decision model picks the lecture frames that need describing. Each sentence of a description is then checked against the picture, and anything the picture doesn't support is dropped.

## Where it stands

In our own small tests, it picked the right lecture frames 113 times out of 113 and answered 40 of 40 spoken Hindi questions about two graphs. Blind and low-vision students haven't tried it yet, and native speakers haven't checked the translations. The [full results and known failures](https://github.com/ysinghc/sarvam-hackathon/blob/main/docs/results.md) are in the repo.

## Team

Built for the Sarvam Year-End Hackathon 2026 with [Yuvraj Singh Chauhan](https://github.com/ysinghc) and [Ashmeet Singh Sandhu](https://github.com/ASHMEET555). The idea of pausing a lecture to describe its graphs comes from [Visual Narrator](https://github.com/samarth6/visual-narrator).
