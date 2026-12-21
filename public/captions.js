'use strict';
const port = Number(window.BOBDIK_PORT);
if (Number.isInteger(port) && port > 0 && port <= 65535) {
  document.getElementById('captions').src = `http://127.0.0.1:${port}/overlay`;
}
const win = window.__TAURI__.window.getCurrentWindow();
document.getElementById('drag').addEventListener('mousedown', event => {
  if (event.button === 0) win.startDragging();
});
document.getElementById('close').addEventListener('click', () => win.close());
