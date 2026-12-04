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