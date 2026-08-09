/* 德毓印刷 TEYUO — 互動腳本(克制:進場、計數、選單、表單) */
(function () {
  "use strict";

  /* ?noanim=1 供自動化截圖/驗收使用,等同 prefers-reduced-motion */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    /[?&]noanim\b/.test(location.search);

  /* Header 捲動狀態 */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 行動版選單 */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
      });
    });
  }

  /* 進場動畫(fade-up,唯一一種)與數字 count-up(一次) */
  var io = "IntersectionObserver" in window && !reduced
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("in-view");
          e.target.querySelectorAll("[data-count]").forEach(countUp);
          if (e.target.hasAttribute("data-count")) countUp(e.target);
          io.unobserve(e.target);
        });
      }, { threshold: 0.15 })
    : null;

  document.querySelectorAll(".reveal, .reveal-group").forEach(function (el) {
    if (io) io.observe(el);
    else el.classList.add("in-view");
  });
  if (!io) document.querySelectorAll("[data-count]").forEach(countUp);

  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    var target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    if (reduced) { el.textContent = target; return; }
    var dur = 900, t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* 詢價表單:組成 mailto(靜態網站免後端) */
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var get = function (n) {
        var f = form.elements[n];
        return f && f.value ? f.value.trim() : "";
      };
      var lang = document.documentElement.lang || "zh-Hant";
      var isEn = lang.indexOf("en") === 0;
      var L = isEn
        ? { subject: "Inquiry from website", name: "Name", company: "Company", contact: "Phone / Email", item: "Item", qty: "Quantity", due: "Target date", msg: "Message" }
        : { subject: "官網詢價", name: "姓名", company: "公司", contact: "電話/Email", item: "品項", qty: "預估數量", due: "期望交期", msg: "需求說明" };
      var lines = [
        L.name + ": " + get("name"),
        L.company + ": " + get("company"),
        L.contact + ": " + get("contact"),
        L.item + ": " + get("item"),
        L.qty + ": " + get("qty"),
        L.due + ": " + get("due"),
        "",
        L.msg + ":",
        get("message")
      ];
      var subject = L.subject + (get("item") ? " — " + get("item") : "");
      location.href = "mailto:teyuo@ms72.hinet.net?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      var note = document.getElementById("form-sent-note");
      if (note) note.hidden = false;
    });
  }

  /* 年份 */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
