(function () {
  var games = window.ARCADEVERSE_GAMES || [];
  var grid = document.getElementById("grid");
  var filtersEl = document.getElementById("filters");
  var categories = ["All"].concat(
    games.reduce(function (list, g) {
      if (list.indexOf(g.category) === -1) list.push(g.category);
      return list;
    }, [])
  );
  var active = "All";

  function renderFilters() {
    filtersEl.innerHTML = "";
    categories.forEach(function (cat) {
      var chip = document.createElement("button");
      chip.className = "chip" + (cat === active ? " active" : "");
      chip.textContent = cat;
      chip.addEventListener("click", function () {
        active = cat;
        renderFilters();
        renderGrid();
      });
      filtersEl.appendChild(chip);
    });
  }

  function renderGrid() {
    grid.innerHTML = "";
    var list = active === "All" ? games : games.filter(function (g) { return g.category === active; });

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">No games in this category yet.</div>';
      return;
    }

    list.forEach(function (game) {
      var card = document.createElement("a");
      card.className = "card";
      card.href = "play.html?g=" + encodeURIComponent(game.slug);
      card.style.setProperty("--accent", game.accent || "#ff6b6b");

      var icon = document.createElement("div");
      icon.className = "card-icon";
      icon.textContent = game.icon || "🎮";
      card.appendChild(icon);

      var title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = game.title;
      card.appendChild(title);

      var desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = game.desc || "";
      card.appendChild(desc);

      var tag = document.createElement("span");
      tag.className = "card-tag";
      tag.textContent = game.category || "";
      card.appendChild(tag);

      grid.appendChild(card);
    });
  }

  renderFilters();
  renderGrid();
})();
