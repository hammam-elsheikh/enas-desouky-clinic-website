"use strict";
/* Theme toggle: light/dark icon button in the header.
   Default follows the system scheme; the visitor's choice is
   remembered in localStorage and applied by js/theme-init.js. */
(function () {
  var STORAGE_KEY = "clinic-theme";
  var root = document.documentElement;
  var button = document.getElementById("themeToggle");
  if (!button) return;

  var SUN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function render() {
    var dark = currentTheme() === "dark";
    button.innerHTML = dark ? SUN : MOON;
    button.setAttribute("aria-label", dark ? "التبديل للوضع الفاتح" : "التبديل للوضع الداكن");
    button.setAttribute("aria-pressed", String(dark));
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (err) {}
    render();
  });

  render();
})();
