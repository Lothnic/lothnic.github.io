---
slug: callisto
title: "Callisto"
order: 5
featured: true
short: "A browser for your agent"
summary: "Gives the AI agent you already use a real browser it can read and act in, through a local MCP server."
date: Jul 2026
status: "v0.4.5, experimental"
stack: "TypeScript / Rust / MCP"
image: /images/projects/callisto-runtime.webp
alt: "Callisto’s website: “A browser runtime for your agent”"
links:
  - "Website": https://callisto.lothnic.dev
  - "Firefox add-on": https://addons.mozilla.org/en-US/firefox/addon/callisto/
  - "Code": https://github.com/Lothnic/Callisto
---

Callisto gives a coding agent browser tools. It works with agents that support MCP, such as Claude Code, Codex and OpenCode, and it doesn't need its own model API key.

## How it works

Raw page markup is long and hard for a model to use. Callisto sends a short snapshot of the page's accessibility tree instead, capped at 12,000 characters, where each link, button and field has a reference. The agent says "click ax-12" and Callisto does it.

There are two ways to run it. One starts a fresh, separate Chromium for each session. The other is a Rust bridge and add-on that shares tabs from the Firefox or Zen you already have open, logins included. You can stop access at any time.

## Where it stands

It's experimental. The add-on is published on Mozilla's site, but setup still takes a few steps, and speed and reliability are still being tested.
