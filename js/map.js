"use strict";
/* Interactive map with a static-image fallback, so the box is
   never blank if the map tiles are blocked or slow. */
(function(){
  "use strict";
  var el = document.getElementById("clinicMap");
  var fallback = document.getElementById("mapFallback");
  var box = el.parentElement;
  var settled = false;
  function showFallback(){
    if (settled) return; settled = true;
    el.style.display = "none";
    fallback.style.display = "block";
  }
  function showLive(){
    if (settled) return; settled = true;
    box.classList.add("map-live");
  }
  if (!window.MapHelpers || !window.HatchMaps){ showFallback(); return; }
  /* The static map (with pin) is visible underneath from the start, so the
     box is never blank. Reveal the interactive map only once it has really
     loaded (canvas + attribution + marker); if it errors or takes too long
     (blocked frame/worker/tiles), keep the static map instead. */
  var started = Date.now();
  var poll = setInterval(function(){
    if (settled){ clearInterval(poll); return; }
    var text = el.textContent || "";
    if (/couldn.t load|WebGL|hardware acceleration/i.test(text)){ clearInterval(poll); showFallback(); return; }
    var canvas = el.querySelector(".maplibregl-canvas");
    var attrib = el.querySelector(".maplibregl-ctrl-attrib-inner");
    var marker = el.querySelector(".maplibregl-marker");
    if (canvas && marker && attrib && attrib.textContent.trim().length > 0){
      clearInterval(poll); showLive(); return;
    }
    if (Date.now() - started > 3500){ clearInterval(poll); showFallback(); }
  }, 250);
  try {
    MapHelpers.mountMap(el, {
      places: [{
        label: "عيادات د. إيناس دسوقي",
        venue: "عيادات د. إيناس دسوقي",
        address: "49ب شارع عباس العقاد، ناصية إيجي بنك، الدور الحداشر",
        locality: "مدينة نصر",
        region: "القاهرة",
        country: "مصر",
        lat: 30.05785,
        lng: 31.3375
      }],
      baseStyle: "light",
      marker: function(){ return '<div class="pin"><span aria-hidden="true">✿</span></div>'; }
    }, showFallback);
  } catch(err){ showFallback(); }
})();
