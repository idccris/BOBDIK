'use strict';
// The window's own frame: its buttons, and the tab that marks which section
// you're reading. Nothing here knows about captions; renderer.js does that.

(() => {
  const win = window.__TAURI__.window.getCurrentWindow();
  document.getElementById('win-min').addEventListener('click', () => win.minimize());
  document.getElementById('win-max').addEventListener('click', () => win.toggleMaximize());
  // Close asks the app, which parks in the tray or quits as the setting says.
  document.getElementById('win-close').addEventListener('click', () => win.close());

  const scroller = document.getElementById('scroller');
  const tabs = [...document.querySelectorAll('.tabs a')];
  const cells = tabs.map((a) => document.querySelector(a.getAttribute('href')));

  function show(index) {
    cells.forEach((cell, i) => { if (cell) { cell.hidden = i !== index; cell.classList.toggle('is-current', i === index); } });
    tabs.forEach((a, i) => a.setAttribute('aria-current', String(i === index)));
    scroller.scrollTop = 0;
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', (event) => { event.preventDefault(); show(i); }));
  show(0);
  document.getElementById('welcome-start').addEventListener('click', () => {
    document.getElementById('welcome').hidden = true;
    document.getElementById('source-card').focus({ preventScroll: true });
  });
})();
