<h1 align="center">🕹️ ArcadeVerse</h1>
<p align="center">A free, login-free hub of browser games — action, arcade, puzzle, and reflex titles, playable instantly with no downloads.</p>

<p align="center">
  <a href="https://shoaibul0926.github.io/ArcadeVerse/"><img src="https://img.shields.io/badge/Play-ArcadeVerse-FF5252?style=flat-square&logo=itchdotio&logoColor=white" alt="ArcadeVerse live"></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/No%20Login-Required-2ea44f?style=flat-square">
  <img src="https://img.shields.io/badge/GitHub%20Pages-Hosted-222222?style=flat-square&logo=github&logoColor=white">
</p>

---

### 🎮 What this is

A login-free hub of browser games spanning action, arcade, puzzle, and reflex titles, playable instantly with no downloads.

- 🧩 Each game is its own independently-deployed project; ArcadeVerse just links to them and plays them in-page via `play.html?g=<slug>`
- 🗂️ A single-source game registry (`js/games.js`) drives both the hub (`index.html`) and the in-page player (`play.html`)

### ➕ Adding a new game

Append one entry to `js/games.js` with the game's slug, title, description, icon, category, live URL, and accent color. Nothing else needs to change — `index.html` and `play.html` both read from that file.

### 🌐 Live site

**[shoaibul0926.github.io/ArcadeVerse](https://shoaibul0926.github.io/ArcadeVerse/)**

---

```
HTML5 · CSS3 · Vanilla JS · GitHub Pages
```
