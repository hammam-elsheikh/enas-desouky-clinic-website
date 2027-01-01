"use strict";
/* Renders the service cards + booking options, wires the category
   filters, and pages the grid (arrows + dots) so the full list does
   not force a long scroll. Data lives in js/data/services.js. */
(function () {
  var PAGE_SIZE = 8;
  var grid = document.getElementById("svcGrid");
  var pager = document.getElementById("svcPager");
  var select = document.getElementById("fService");
  var cards = [];
  var activeFilter = "all";
  var page = 0;

  window.CLINIC_SERVICES.forEach(function (s, i) {
    var card = document.createElement("article");
    card.className = "svc";
    card.dataset.cat = s.cat;
    var priceHtml = s.price === null
      ? '<span class="price" style="font-size:18px">اسألي عن السعر</span>'
      : '<span class="price">' + s.price + ' <small>جنيه</small></span>';
    card.innerHTML = "<h3></h3><p></p><div class='svc-foot'>" + priceHtml +
      "<button type='button' class='book-svc'>احجزي</button></div>";
    card.querySelector("h3").textContent = s.name;
    card.querySelector("p").textContent = s.desc;
    card.querySelector(".book-svc").addEventListener("click", function () {
      select.value = String(i);
      select.dispatchEvent(new Event("change"));
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        document.getElementById("fName").focus({ preventScroll: true });
      }, 650);
    });
    grid.appendChild(card);
    cards.push(card);

    var opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = s.name + (s.price === null ? "" : " — " + s.price + " جنيه");
    select.appendChild(opt);
  });

  function visibleCards() {
    return cards.filter(function (card) {
      return activeFilter === "all" || card.dataset.cat === activeFilter;
    });
  }

  function render() {
    var visible = visibleCards();
    var pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
    page = Math.min(page, pageCount - 1);

    cards.forEach(function (card) { card.style.display = "none"; });
    visible
      .slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
      .forEach(function (card) { card.style.display = ""; });

    pager.innerHTML = "";
    if (pageCount < 2) return;

    function arrow(label, target, disabled) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pager-arrow";
      btn.textContent = label;
      btn.disabled = disabled;
      btn.setAttribute("aria-label", target > page ? "الصفحة التالية" : "الصفحة السابقة");
      btn.addEventListener("click", function () { page = target; render(); });
      return btn;
    }

    /* RTL: "next" points left, "previous" points right. */
    pager.appendChild(arrow("›", page - 1, page === 0));
    for (var p = 0; p < pageCount; p++) {
      (function (target) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pager-dot" + (target === page ? " active" : "");
        dot.setAttribute("aria-label", "صفحة " + (target + 1));
        dot.addEventListener("click", function () { page = target; render(); });
        pager.appendChild(dot);
      })(p);
    }
    pager.appendChild(arrow("‹", page + 1, page === pageCount - 1));
  }

  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      page = 0;
      render();
    });
  });

  render();
})();
