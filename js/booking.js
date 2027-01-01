"use strict";
/* Booking form: date defaults, live summary, validation,
   and the WhatsApp message hand-off. */
(function () {
  var select = document.getElementById("fService");
  var dateInput = document.getElementById("fDate");
  var today = new Date();
  function iso(d){ return d.toISOString().slice(0,10); }
  dateInput.min = iso(today);
  var def = new Date(today); if (def.getDay() === window.CLINIC_CONFIG.closedWeekday) def.setDate(def.getDate() + 1);
  dateInput.value = iso(def);

  var nameI = document.getElementById("fName"),
      phoneI = document.getElementById("fPhone"),
      notesI = document.getElementById("fNotes"),
      summary = document.getElementById("summary");

  function fmtDate(v){
    if (!v) return "";
    var d = new Date(v + "T12:00:00");
    return d.toLocaleDateString("ar-EG", {weekday:"long", day:"numeric", month:"long", year:"numeric"});
  }
  function updateSummary(){
    var s = window.CLINIC_SERVICES[Number(select.value)];
    if (!s || !dateInput.value){ summary.style.display = "none"; return; }
    summary.style.display = "block";
    summary.innerHTML = "حجزك: <b></b> — يوم <b></b>" +
      (s.price === null ? "" : " · السعر المعلن <b>" + s.price + " جنيه</b>");
    var bs = summary.querySelectorAll("b");
    bs[0].textContent = s.name; bs[1].textContent = fmtDate(dateInput.value);
  }
  [select, dateInput].forEach(function(el){ el.addEventListener("change", updateSummary); });
  updateSummary();

  document.getElementById("bookForm").addEventListener("submit", function(e){
    e.preventDefault();
    var ok = true;
    var name = nameI.value.trim();
    var phone = phoneI.value.replace(/[\s-]/g, "");
    if (phone.indexOf("+20") === 0) phone = "0" + phone.slice(3);
    var eName = document.getElementById("eName"),
        ePhone = document.getElementById("ePhone"),
        eDate = document.getElementById("eDate");
    eName.style.display = name ? "none" : "block"; if (!name) ok = false;
    var phoneOk = /^01[0-9]{9}$/.test(phone);
    ePhone.style.display = phoneOk ? "none" : "block"; if (!phoneOk) ok = false;
    var d = dateInput.value ? new Date(dateInput.value + "T12:00:00") : null;
    var dateOk = !!d && d.getDay() !== window.CLINIC_CONFIG.closedWeekday;
    eDate.style.display = dateOk ? "none" : "block"; if (!dateOk) ok = false;
    if (!ok){
      var firstBad = !name ? nameI : (!phoneOk ? phoneI : dateInput);
      firstBad.focus(); firstBad.scrollIntoView({behavior:"smooth", block:"center"});
      return;
    }
    var s = window.CLINIC_SERVICES[Number(select.value)];
    var lines = [
      "السلام عليكم، عايزة احجز جلسة 🌸",
      "الاسم: " + name,
      "رقم الموبايل: " + phone,
      "الخدمة: " + s.name + (s.price === null ? "" : " (" + s.price + " جنيه)"),
      "يوم الجلسة: " + fmtDate(dateInput.value),
      "عارفة إن الدخول بأسبقية الحضور 🌸"
    ];
    if (notesI.value.trim()) lines.push("ملاحظات: " + notesI.value.trim());
    window.open("https://wa.me/" + window.CLINIC_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

})();
