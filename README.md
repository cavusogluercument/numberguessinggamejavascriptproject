# GuessLab — Number Challenge

![GuessLab logo](assets/logo.svg)

[![CI](https://github.com/cavusogluercument/numberguessinggamejavascriptproject/actions/workflows/ci.yml/badge.svg)](https://github.com/cavusogluercument/numberguessinggamejavascriptproject/actions/workflows/ci.yml)

A responsive number guessing game built with HTML, CSS and vanilla JavaScript.

[Play the game](https://cavusogluercument.github.io/numberguessinggamejavascriptproject/)

## Features

- English and Turkish interface with persistent language preference
- Optional synthesized audio feedback, off by default
- Win rate, current winning streak and best winning streak
- Deterministic daily challenge (UTC), one attempt per browser storage per day
- Four achievement badges based on wins, streak and games played
- Four difficulty levels, adaptive hints and guess history
- Attempt tracking, elapsed time and per-level high scores
- Persistent game statistics and theme preferences via localStorage
- Responsive layout, keyboard-friendly form and live status announcements
- No external runtime dependencies

## Difficulty

| Level | Range | Attempts |
|---|---|---|
| Easy | 1–50 | 10 |
| Medium | 1–100 | 7 |
| Hard | 1–500 | 9 |
| Expert | 1–1000 | 10 |

## Run locally

Clone the repository and open index.html in a browser, or run `python -m http.server 8000` from the repository root.

## Structure

- index.html — semantic interface
- app.css — responsive styling and themes
- app.js — game logic, rendering and persistence

- engine.js — reusable game rules
- tests/ — Node.js unit tests

## Quality checks

With Node.js 20 or newer, run `npm run check` and `npm test`. GitHub Actions runs both on pushes and pull requests.

## Scoring

Winning score = remaining attempts × 100 + 100. Invalid and repeated guesses do not consume attempts. Best scores are tracked separately for each difficulty.

## Author

[Ercüment Çavuşoğlu](https://github.com/cavusogluercument)

## Daily challenge and limitations

The daily target is derived from the UTC date. Starting a daily challenge consumes the local daily attempt. Data is stored in the browser; clearing storage or using another browser resets local restrictions. There is no server, account system, or global leaderboard.

## Game modes

- Classic: limited attempts by difficulty.
- Time Attack: limited attempts plus a 60-second countdown.
- Endless: unlimited attempts in a single round, with score based on guesses used.
- Daily: a seeded classic challenge, without hints.

Normal rounds include one optional parity hint (odd/even).

## Player experience

Local nickname and avatar, 100 XP per win and 25 per loss for recorded rounds, a new level every 500 XP, recent round history (30 entries), per-mode win charts, eight achievements, four accent colors, and native share or clipboard fallback. Successful reverse rounds also award XP. Profiles and results are local to the browser.

Additional modes: Custom (configurable range and attempts), Reverse (binary search), Two Players (local secret number), and Survival (increasing range).

## Progressive Web App

Serve over HTTPS (GitHub Pages) or localhost. Supported browsers may offer installation via the Install button or browser menu. The service worker caches the app shell after a successful online visit, enabling offline play. Installation and offline behavior depend on browser support and have not yet been verified across devices.

## Quality assurance

Run `npm run check` and `npm test` for syntax and engine tests. For browser smoke tests, install `@playwright/test@1.51.1` with `npm install --no-save @playwright/test@1.51.1`, then run `npx playwright install chromium` and `npx playwright test` (Python 3 required for the local server). GitHub Actions runs both suites automatically.

## Verified checks

[![GuessLab CI](https://github.com/cavusogluercument/numberguessinggamejavascriptproject/actions/workflows/ci.yml/badge.svg)](https://github.com/cavusogluercument/numberguessinggamejavascriptproject/actions/workflows/ci.yml)

CI run [#48](https://github.com/cavusogluercument/numberguessinggamejavascriptproject/actions/runs/50520370937) passed syntax, engine unit tests and Chromium smoke tests. This does not certify every game mode or device.

## Application screenshots

Actual Chromium captures, stored permanently in this repository:

### Desktop

![GuessLab desktop](screenshots/desktop.png)

### Mobile

![GuessLab mobile](screenshots/mobile.png)

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Ercüment Çavuşoğlu.

## Lighthouse quality audit

Measured locally on December 19, 2026: Performance **86/100**, Accessibility **96/100**, Best Practices **100/100**, SEO **100/100**. See [measured scores](docs/lighthouse-summary.json). Results may vary by device and deployment.
