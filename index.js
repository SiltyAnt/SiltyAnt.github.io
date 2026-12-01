function openBlank(fileName) {
  const win = window.open('about:blank', '_blank');

  if (!win) {
    alert('Please allow popups for this site to open the tab.');
    return;
  }

  const fileUrl = new URL(fileName, window.location.href).href;

  const doc = win.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Loading...</title>
        <style>
          body, html { margin: 0; padding: 0; height: 100%; overflow: hidden; }
          iframe { border: none; width: 100%; height: 100%; }
        </style>
      </head>
      <body>
        <iframe src="${fileUrl}"></iframe>
      </body>
    </html>
  `);
  doc.close();
}
