"use strict";
/* Applies the saved theme before first paint to avoid a flash.
   Loaded (blocking) in <head>; the toggle logic lives in js/theme.js. */
(function () {
  try {
    var saved = localStorage.getItem("clinic-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  } catch (err) { /* storage unavailable: fall back to system scheme */ }
})();
