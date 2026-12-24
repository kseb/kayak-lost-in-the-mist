# KAYAK – Lost in the Mist

Paddle through the skerries and reach the lighthouse in 60 seconds. Each stroke reveals nearby rocks. Alternate A and D, arrow keys or taps on either side. A left stroke turns the bow right. Coast to slow down. Escape pauses the game. Sound is optional.

The daily route changes at midnight UTC. Random routes can be replayed and shared by seed. Records are stored locally in the browser.

## Deployment

The static game has no runtime dependencies. Open index.html directly or serve it over HTTP. For GitHub Pages place index.html, lake.mp3 and game.js together at the publishing root. The included JavaScript is already compiled.

## Development

Edit game.ts and compile with TypeScript 7 using `npx -p typescript@7 tsc -p tsconfig.json`. All artwork is drawn on Canvas. The lake ambience was generated with OpenAI Sound.

## Built by OpenAI Codex (GPT-6)

Seb asked for a short original browser game that could run on GitHub Pages. OpenAI Codex, powered by GPT-6, proposed the kayak echo mechanic, wrote the TypeScript and Canvas artwork, implemented the game and ran the initial tests. OpenAI Sound generated the optional water ambience.

The first playable version took **about five minutes** from project directory creation (23:04:49 CET) to the first commit (23:10:00 CET) on 24 December 2026. This interval excludes the earlier conversation, preparation, deployment and subsequent localization. A simulated paddler with advance knowledge of the gaps finished 50 test routes in an average of 35.6 seconds.

## Language

German browser locales use German. All other locales default to English. The language button in the main menu saves your choice locally when browser storage is available.
