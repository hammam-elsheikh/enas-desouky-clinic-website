"use strict";
/* Renders the service cards + booking options and wires the
   category filters. Data lives in js/data/services.js. */
(function () {
  var grid = document.getElementById("svcGrid");
  var select = document.getElementById("fService");

  window.CLINIC_SERVICES.forEach(function(s, i){
    var card = document.createElement("article");
    card.className = "svc"; card.dataset.cat = s.cat;
    var priceHtml = s.price === null
      ? '<span class="price" style="font-size:18px">اسألي عن السعر</span>'
      : '<span class="price">' + s.price + ' <small>جنيه</small></span>';
    card.innerHTML = "<h3></h3><p></p><div class='svc-foot'>" + priceHtml +
      "<button type='button' class='book-svc'>احجزي</button></div>";
    card.querySelector("h3").textContent = s.name;
    card.querySelector("p").textContent = s.desc;
    card.querySelector(".book-svc").addEventListener("click", function(){
      select.value = String(i);
      select.dispatchEvent(new Event("change"));
      document.getElementById("booking").scrollIntoView({behavior:"smooth"});
      setTimeout(function(){ document.getElementById("fName").focus({preventScroll:true}); }, 650);
    });
    grid.appendChild(card);

    var opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = s.name + (s.price === null ? "" : " — " + s.price + " جنيه");
    select.appendChild(opt);
  });

  document.querySelectorAll(".filter").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.querySelectorAll(".filter").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.dataset.filter;
      grid.querySelectorAll(".svc").forEach(function(card){
        card.style.display = (f === "all" || card.dataset.cat === f) ? "" : "none";
      });
    });
  });

})();
