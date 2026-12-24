# KAYAK – Lost in the Mist

### [🎮 Play the game](https://kseb.github.io/kayak-lost-in-the-mist/)

![An orange kayak sends out echo waves that reveal rocks on the way to the lighthouse](./kayak-gameplay.jpg)

A little experiment in AI-assisted game development.

On Christmas Eve 2026, I asked ChatGPT (6.3 Astra) to come up with an original idea for a small browser game that could be hosted entirely on GitHub Pages.

The requirements were simple. It should be playable in under a minute, require no backend and ideally feature a game mechanic that hadn't been explored before.

ChatGPT suggested navigating a kayak through a foggy Scandinavian archipelago, using the echoes of paddle strokes to reveal nearby rocks.

I liked the idea, so I simply told it to build it.

**About five minutes later, I had a playable game.**

The concept, implementation, procedural artwork and game physics were created by OpenAI Codex (GPT-6). Even the ambient water sounds were AI-generated using OpenAI Sound.

I didn't write a single line of code.

## Gameplay

You're lost in the mist somewhere in the Swedish archipelago. A distant lighthouse is your only point of reference.

You have 60 seconds to reach it.

Every paddle stroke sends out a wave that briefly reveals nearby rocks. Paddle too slowly and you'll run out of time. Paddle too quickly and you might find yourself crashing into an island.

## Controls

| Input | Action |
|---|---|
| A / Left arrow | Paddle on the left |
| D / Right arrow | Paddle on the right |
| Esc | Pause |
| Touch | Tap either side of the screen |

## Features

- Procedurally generated maps
- Daily challenge with identical maps for everyone
- Momentum, water currents and collision physics
- Echo-based navigation
- Personal best times and shareable results
- Route visualization after each run
- English and German localization
- Desktop and mobile support
- Optional ambient water sounds

## Technology

- TypeScript
- HTML5 Canvas
- LocalStorage
- No frameworks
- No runtime dependencies
- No backend

## Running locally

Simply open `index.html` in your browser.

## Why this repository exists

I wanted to see how far AI could get with nothing more than a short conversation and a fairly open-ended request.

This is the result.
