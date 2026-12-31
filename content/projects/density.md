---
slug: density
title: "Density"
order: 2
featured: true
short: "A darkroom for photos"
summary: "A desktop darkroom that develops your photos on simulated film, one silver crystal at a time."
date: Dec 2026
status: "v0.3.0, early release"
stack: "C++ / Vulkan / Godot"
image: /images/projects/density-room.webp
alt: "Density’s darkroom: a print of a red umbrella on the line, next to a strip of film that is still developing"
links:
  - "Try it in the browser": https://density.lothnic.dev
  - "Download": https://density.lothnic.dev/#download
  - "Code": https://github.com/Lothnic/Density
---

Density is a darkroom for your computer. You hang up a photo, choose a film, watch the negative develop, then make as many prints from it as you like. You can try one film in the browser. The app has five, and it opens RAW files.

## How it works

Most film looks lay grain over a finished photo. Density works out the grain itself. It simulates every silver crystal in a 35 mm frame, about 7 to 12 billion of them: which ones the light reaches, how they develop, and how colour forms around each one.

That takes 2 to 11 seconds a photo on an RTX 4060 laptop, depending on the film and the light in the picture.

Printing is a separate step. You develop once, then change brightness, contrast, warmth and crop on each print without touching the negative. Prints save as JPEG or 16-bit TIFF.

## Your files stay yours

Density copies a photo before developing it and never changes the original. There is no account and no upload. Everything sits in one folder that you can back up.

## Where it stands

It runs on Linux, with a first version for Windows that has only been tested under Wine. It needs a graphics card with Vulkan 1.2. Two of the films are built from curves Kodak publishes, but they haven't been compared with a real roll yet.
