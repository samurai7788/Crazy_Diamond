# Gemtrail — Затерянное святилище

A Russian-language, mobile-first HTML5 dungeon game for Telegram Mini Apps. Ten original puzzle levels, animated player and enemies, purple crystals, keys, treasure chests, hazards, and pushable falling boulders.

## Project structure

- `dist/` — complete static game (HTML, CSS, JavaScript and PNG assets).
- `dist/engine.js` — level maps, collisions, physics and enemy AI.
- `bot/telegram-bot.mjs` — optional Node.js Telegram bot starter.
- `tests/` — gameplay solver, timing tests and UI smoke checks.

All sprite/texture crops are from the supplied images, for which the project owner confirmed reuse permission. Level layouts are original. Keep any necessary asset permissions/credits with your release.

## Run locally

Serve the static game via HTTP (do not open the HTML file directly because the game uses JavaScript modules):

```bash
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. No frontend packages, build step or external database are required. The game uses local browser storage for unlocked levels and best move counts.

## Host the game

Use any static HTTPS web host. Upload the contents of `dist/`, or configure your host's publish/output directory as `dist`. No build command is needed. The web root must contain `index.html`, `app.js`, `engine.js`, `style.css`, and the `assets/` directory.

Keep the bot token out of the web files. Public hosting is controlled by you, and is not enabled by this repository export.

## Telegram Mini App

1. Create or choose your bot in @BotFather.
2. Configure its Main Mini App or menu button to open the deployed HTTPS game URL. The game uses Telegram's WebApp SDK for initialization and haptic feedback.
3. Optionally run the included Node.js bot (Node 18+). Set the environment variables `TELEGRAM_BOT_TOKEN` and `MINI_APP_URL` securely on your server and run:

```bash
npm run start:bot
```

The optional bot registers a menu button and answers /start and /help with a launch button in Russian. Do not run a second competing long-polling process or reuse a bot already configured with an incompatible webhook. The bot has not been tested against live Telegram credentials. The frontend works without it, including as a standalone web game.

Telegram Mini App documentation: https://core.telegram.org/bots/webapps

## Gameplay and verification

Move with touch buttons, swipes, arrows or WASD (works with Russian keyboard layout). Face a cracked wall and press the УДАР button or Space. Enemies move every 400 ms even while the player stands still. Boulders wait 500 ms after losing support, then continue descending every 100 ms while unsupported. Both stop when paused.

```bash
npm test
```

All ten stages were checked by an automated solver and replayed without losing a life. The tests also check falling-rock timing, idle enemy behavior, Russian interface behavior and level-progress migration. Real mobile-browser and Telegram end-to-end testing are still recommended before public launch.

Progress is local to the current browser and device; cloud saves, authentication and online leaderboards are not implemented.
