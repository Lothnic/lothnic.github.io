---
slug: falco
title: "Falco"
order: 4
featured: true
short: "Voice typing for Linux"
summary: "Local voice dictation for Linux. Hold a key, speak, and the text is typed where your cursor is."
date: Nov 2026
status: "v0.3.0, in development"
stack: "Python / Rust"
image: /images/projects/falco-key.webp
imageLight: /images/projects/falco-key-light.webp
alt: "A technical drawing of Falco’s dictation key, marked “hold to talk”"
links:
  - "Website": https://falco.lothnic.dev
  - "Download": https://github.com/Lothnic/falco/releases/tag/v0.3.0
  - "Code": https://github.com/Lothnic/falco
---

Falco types what you say into whatever app you're using. Hold a key, talk, let go. In English, the words appear as you speak. Your audio and text stay on your machine, and there is no account.

## How it works

Speech recognition runs locally with Parakeet, on the CPU or through Vulkan. Whisper models cover more languages.

An optional local model tidies up afterwards. It removes fillers and follows corrections, so "Monday, no, Tuesday" becomes "Tuesday".

You can also select some text and say how to change it.

## Where it stands

It works on Wayland and X11. It's still in development, so expect rough edges until 1.0.

## Built on

Falco builds on [TuxTalk](https://github.com/ronb1964/TuxTalk) and lives in a fork of [Phonon](https://github.com/Infatoshi/phonon), whose refiner model does the optional cleanup. The dashboard and recording overlay are Falco's own. It isn't an official release of either project.
