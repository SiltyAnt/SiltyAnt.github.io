// startup

function loadGames(games, containerId) {
    const container = document.getElementById(containerId);

    games.forEach(game => {
        const item = document.createElement("a");
        item.className = "game";
        item.href = "#";
        item.addEventListener("click", (event) => {
            event.preventDefault();
            openBlank(game.link);
        });

        if (game.icon) {
            const icon = document.createElement("img");
            icon.src = game.icon;
            icon.alt = "";
            icon.className = "game-icon";
            item.appendChild(icon);
        }

        const info = document.createElement("div");
        info.className = "game-info";

        const name = document.createElement("b");
        name.textContent = game.name;
        info.appendChild(name);

        if (game.category) {
            const category = document.createElement("small");
            category.textContent = game.category;
            info.appendChild(category);
        }

        item.appendChild(info);
        container.appendChild(item);
    });
}

loadGames(window.gamesList.other, "other-games");
loadGames(window.gamesList.made, "my-games");


// button clicking
function openBlank(fileName) {
  const win = window.open('about:blank', '_blank');

  if (!win) {
    alert('Please allow popups for this site to open the tab.');
    return;
  }

  const resolvedPath = fileName.replace(/\$\{d\}/g, 'https://assets.shuttlemath.com');
  const fileUrl = new URL(resolvedPath, window.location.href).href;

  const doc = win.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Loading...</title>
        <style>
          body, html { margin: 0; padding: 0; height: 100%; overflow: hidden; display: flex; flex-direction: column; }
          #refresh-btn { flex: 0 0 auto; font-size: 0.75rem; padding: 0.5em 1.5em; }
          iframe { border: none; width: 100%; flex: 1; }
        </style>
      </head>
      <body>
        <button id="refresh-btn">Refresh</button>
        <iframe src="${fileUrl}" id="src"></iframe>
        <script>
          const iframe = document.getElementById("src");
          document.getElementById("refresh-btn").addEventListener("click", () => {
            iframe.src = iframe.src;
          });
        <\/script>
      </body>
    </html>
  `);
  doc.close();
}