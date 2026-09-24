(function () {
  var games = window.ARCADEVERSE_GAMES || [];
  var params = new URLSearchParams(window.location.search);
  var slug = params.get("g");
  var game = games.find(function (g) { return g.slug === slug; });
  var titleEl = document.getElementById("play-title");
  var wrap = document.getElementById("frame-wrap");

  if (!game) {
    titleEl.textContent = "Game not found";
    wrap.innerHTML = '<div class="play-missing">Couldn\'t find that game. Go back to the hub and pick another one.</div>';
    return;
  }

  document.title = game.title + " — ArcadeVerse";
  titleEl.textContent = game.title;

  var iframe = document.createElement("iframe");
  iframe.src = game.url;
  iframe.title = game.title;
  iframe.allow = "gamepad; fullscreen; autoplay";
  wrap.appendChild(iframe);
})();
