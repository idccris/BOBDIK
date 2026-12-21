'use strict';
const port = Number(window.BOBDIK_PORT);
if (Number.isInteger(port) && port > 0 && port <= 65535) {
  document.getElementById('captions').src = `http://127.0.0.1:${port}/overlay`;
}
