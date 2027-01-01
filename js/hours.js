"use strict";
/* Open-now badge and today row in the hours table (Africa/Cairo). */
(function () {
  var cfg = window.CLINIC_CONFIG;
  /* open-now badge + today row (Africa/Cairo) */
  try {
    var parts = new Intl.DateTimeFormat("en-US", {timeZone:"Africa/Cairo", weekday:"short", hour:"numeric", hour12:false}).formatToParts(new Date());
    var wd = "", hr = 0;
    parts.forEach(function(p){ if (p.type === "weekday") wd = p.value; if (p.type === "hour") hr = Number(p.value) % 24; });
    var dayMap = {Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6};
    var todayIdx = dayMap[wd];
    var row = document.querySelector('#hoursTable tr[data-day="' + todayIdx + '"]');
    if (row) row.classList.add("today");
    var isOpen = todayIdx !== cfg.closedWeekday && hr >= cfg.openHour && hr < cfg.closeHour;
    var dot = document.getElementById("openDot"), txt = document.getElementById("openText");
    if (isOpen){ dot.classList.add("on"); txt.textContent = "العيادة فاتحة دلوقتي — لحد 9 مساءً · الدخول بأسبقية الحضور"; }
    else if (todayIdx === cfg.closedWeekday){ txt.textContent = "النهاردة الجمعة إجازة — نفتح بكرة السبت 3 عصراً"; }
    else if (hr < cfg.openHour){ txt.textContent = "بنفتح النهاردة 3 عصراً — الدخول بأسبقية الحضور"; }
    else { txt.textContent = "قفلنا النهاردة — تعالي بكرة من 3 عصراً، الدخول بأسبقية الحضور"; }
  } catch(err){}
})();
