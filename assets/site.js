/* سنتر مِداد — demo interactions: mobile menu, registration form to WhatsApp text. */
(function () {
  "use strict";

  /* ---- mobile menu ---- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* ---- registration form -> WhatsApp message ---- */
  var form = document.getElementById("regForm");
  var out = document.getElementById("out");
  var msgEl = document.getElementById("msg");
  var copyBtn = document.getElementById("copyBtn");
  var waBtn = document.getElementById("waBtn");
  if (!form || !out || !msgEl) return;

  function setErr(name, text) {
    var box = form.querySelector('[data-err="' + name + '"]');
    var field = box ? box.closest(".field") : null;
    if (box) box.textContent = text || "";
    if (field) field.classList.toggle("bad", !!text);
  }

  function value(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = value("sname");
    var phone = value("phone").replace(/[\s-]/g, "");
    var grade = value("grade");
    var course = value("course");
    var group = value("group");
    var notes = value("notes");
    var ok = true;

    setErr("sname", "");
    setErr("phone", "");
    setErr("grade", "");
    setErr("course", "");

    if (name.length < 3) {
      setErr("sname", "اكتب اسم الطالب كامل.");
      ok = false;
    }
    if (!/^01[0125][0-9]{8}$/.test(phone)) {
      setErr("phone", "رقم الموبايل لازم يكون ١١ رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.");
      ok = false;
    }
    if (!grade) {
      setErr("grade", "اختار الصف الدراسي.");
      ok = false;
    }
    if (!course) {
      setErr("course", "اختار المادة.");
      ok = false;
    }
    if (!ok) {
      var firstBad = form.querySelector(".field.bad input, .field.bad select");
      if (firstBad) firstBad.focus();
      out.hidden = true;
      return;
    }

    var lines = [
      "السلام عليكم، أنا بخصوص التسجيل في سنتر مِداد.",
      "اسم الطالب: " + name,
      "الصف الدراسي: " + grade,
      "المادة: " + course,
      "المجموعة المفضلة: " + (group || "أي مجموعة متاحة"),
      "رقم الموبايل: " + phone
    ];
    if (notes) lines.push("ملاحظات: " + notes);
    lines.push("ياريت تبعتولي موعد امتحان تحديد المستوى.");

    var text = lines.join("\n");
    msgEl.textContent = text;
    if (waBtn) waBtn.href = "https://wa.me/?text=" + encodeURIComponent(text);
    out.hidden = false;
    out.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = msgEl.textContent || "";
      var done = function () {
        copyBtn.textContent = "اتنسخت ✓";
        setTimeout(function () { copyBtn.textContent = "انسخ الرسالة"; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(text); });
      } else {
        fallback(text);
      }
      function fallback(t) {
        var ta = document.createElement("textarea");
        ta.value = t;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { /* nothing */ }
        document.body.removeChild(ta);
      }
    });
  }
})();
