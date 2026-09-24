# ArcadeVerse

A free, login-free hub of browser games — action, arcade, puzzle, and reflex titles, playable instantly with no downloads.

Each game is its own independently-deployed project; ArcadeVerse links to them and plays them in-page via `play.html?g=<slug>`.

## Adding a new game

Append one entry to `js/games.js` with the game's slug, title, description, icon, category, live URL, and accent color. Nothing else needs to change — `index.html` and `play.html` both read from that file.

## Live site

https://shoaibul0926.github.io/ArcadeVerse/
