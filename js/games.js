// ArcadeVerse game registry.
// To add a new game: append one object here. index.html and play.html both
// read this file, nothing else needs to change.
//
// fields:
//   slug     - unique id, used in the URL as play.html?g=<slug>
//   title    - card title / page title
//   desc     - one-line description shown on the card
//   icon     - emoji glyph used as the card thumbnail
//   category - used for the filter chips on the hub
//   url      - the game's live, independently-deployed GitHub Pages URL
//   accent   - hex color used for the card's border/glow

window.ARCADEVERSE_GAMES = [
  {
    slug: "basketball",
    title: "Basketball Shooter",
    desc: "Aim, shoot, and rack up baskets against the clock.",
    icon: "🏀",
    category: "Arcade",
    url: "https://shoaibul0926.github.io/My-first-game/",
    accent: "#ff7a45"
  },
  {
    slug: "space-shooter",
    title: "Space Shooter",
    desc: "Blast waves of enemy ships and dodge incoming fire.",
    icon: "🚀",
    category: "Action",
    url: "https://shoaibul0926.github.io/space-shooter-game/",
    accent: "#3ee6ff"
  },
  {
    slug: "mario",
    title: "Mario-Style Platformer",
    desc: "Run, jump, and stomp your way through side-scrolling levels.",
    icon: "🍄",
    category: "Arcade",
    url: "https://shoaibul0926.github.io/new-mario-game/",
    accent: "#ff4d6d"
  },
  {
    slug: "car-racing",
    title: "Car Racing",
    desc: "Weave through traffic and set your best lap time.",
    icon: "🏎️",
    category: "Action",
    url: "https://shoaibul0926.github.io/car-racing-game/",
    accent: "#ffd23f"
  },
  {
    slug: "flappy-bird",
    title: "Flappy Bird Clone",
    desc: "Tap to flap and squeeze through the pipes.",
    icon: "🐦",
    category: "Reflex",
    url: "https://shoaibul0926.github.io/flappybird-game/",
    accent: "#7be495"
  },
  {
    slug: "snake",
    title: "Snake",
    desc: "Classic grid-crawling snake — eat, grow, don't crash.",
    icon: "🐍",
    category: "Arcade",
    url: "https://shoaibul0926.github.io/snake-game/",
    accent: "#4ade80"
  },
  {
    slug: "sudoku",
    title: "Sudoku",
    desc: "Fill the grid, one logical deduction at a time.",
    icon: "🔢",
    category: "Puzzle",
    url: "https://shoaibul0926.github.io/Sudoku-game/",
    accent: "#c084fc"
  },
  {
    slug: "brick-breaker",
    title: "Brick Breaker",
    desc: "Bounce, break, and chain combos through neon brick walls.",
    icon: "🧱",
    category: "Arcade",
    url: "https://shoaibul0926.github.io/brick-breaker-game/",
    accent: "#a855f7"
  },
  {
    slug: "fruit-slice",
    title: "Fruit Slice",
    desc: "Swipe to slice fruit, chain combos, and dodge the bombs.",
    icon: "🍉",
    category: "Reflex",
    url: "https://shoaibul0926.github.io/fruit-slice-game/",
    accent: "#ff8c42"
  },
  {
    slug: "bubble-pop",
    title: "Bubble Pop",
    desc: "Aim and shoot to match 3+ bubbles before they reach the line.",
    icon: "🫧",
    category: "Puzzle",
    url: "https://shoaibul0926.github.io/bubble-pop-game/",
    accent: "#38bdf8"
  },
  {
    slug: "bird-hunt",
    title: "Bird Hunt",
    desc: "Aim, reload, and shoot waves of birds — just don't hit the decoy.",
    icon: "🦅",
    category: "Reflex",
    url: "https://shoaibul0926.github.io/bird-hunt-game/",
    accent: "#f59e0b"
  },
  {
    slug: "whack-a-mole",
    title: "Whack-A-Mole",
    desc: "Whack moles before they retreat — watch out for the bombs.",
    icon: "🔨",
    category: "Reflex",
    url: "https://shoaibul0926.github.io/whack-a-mole-game/",
    accent: "#84cc16"
  },
  {
    slug: "block-stacker",
    title: "Block Stacker",
    desc: "Rotate and stack falling blocks to clear lines before they pile up.",
    icon: "🧊",
    category: "Puzzle",
    url: "https://shoaibul0926.github.io/block-stacker-game/",
    accent: "#6366f1"
  },
  {
    slug: "number-merge",
    title: "Number Merge",
    desc: "Slide and merge matching tiles to reach the target number.",
    icon: "🎯",
    category: "Puzzle",
    url: "https://shoaibul0926.github.io/number-merge-game/",
    accent: "#fbbf24"
  },
  {
    slug: "simon-sequence",
    title: "Simon Sequence",
    desc: "Watch the pattern, repeat it back — one slip ends the streak.",
    icon: "🔵",
    category: "Puzzle",
    url: "https://shoaibul0926.github.io/simon-sequence-game/",
    accent: "#e879f9"
  },
  {
    slug: "road-crosser",
    title: "Road Crosser",
    desc: "Dodge traffic and ride logs across the river to reach home.",
    icon: "🐸",
    category: "Action",
    url: "https://shoaibul0926.github.io/road-crosser-game/",
    accent: "#34d399"
  }
];
