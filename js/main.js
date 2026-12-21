(function () {
  "use strict";

  /* 頂部導覽：捲動後加上陰影 */
  var header = document.querySelector("[data-header]");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 手機選單 */
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav]");
  function setOpen(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* 進場動畫 */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 實機展示分頁 */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  function activateTab(id, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.setAttribute("tabindex", on ? "0" : "-1");
      if (on && focus) t.focus();
    });
    panels.forEach(function (p) {
      var on = p.getAttribute("data-panel") === id;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { activateTab(t.getAttribute("data-tab")); });
    t.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      if (next !== null) { e.preventDefault(); activateTab(tabs[next].getAttribute("data-tab"), true); }
    });
  });

  /* 行業色系預覽 */
  var THEMES = {
    emerald: { name: "深林墨綠", industry: "商務顧問・專業服務", brand: "森序顧問工作室" },
    rose: { name: "柔霧玫瑰", industry: "美甲・美睫・沙龍", brand: "沐光沙龍" },
    cream: { name: "暖杏奶油", industry: "韓系美容・肌膚管理", brand: "杏日肌膚管理" },
    apricot: { name: "焦糖烘焙", industry: "烘焙・甜點・咖啡", brand: "焦糖手作烘焙" },
    roast: { name: "溫潤陶土", industry: "餐飲・理髮・選物", brand: "陶作食堂" }
  };
  var preview = document.querySelector("[data-theme-preview]");
  var themeLink = document.querySelector("[data-theme-link]");
  var nameEl = document.querySelector("[data-theme-name]");
  var industryEl = document.querySelector("[data-theme-industry]");
  var brandEl = document.querySelector("[data-tp-brand]");
  document.querySelectorAll(".swatch[data-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-theme");
      var info = THEMES[key];
      if (!info) return;
      document.querySelectorAll(".swatch[data-theme]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (preview) preview.setAttribute("data-theme", key);
      if (nameEl) nameEl.textContent = info.name;
      if (industryEl) industryEl.textContent = info.industry;
      if (brandEl) brandEl.textContent = info.brand;
      if (themeLink) themeLink.href = "https://erenrush.github.io/dianxiaoer-booking-demo/?theme=" + key;
    });
  });

  /* 常見問題手風琴 */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = q.getAttribute("aria-expanded") === "true";
      q.setAttribute("aria-expanded", open ? "false" : "true");
      if (item) item.classList.toggle("is-open", !open);
    });
  });

  /* 條款彈窗 */
  var sources = {
    "dlg-refund": document.querySelector("#refund .refund-list"),
    "dlg-terms": document.querySelector('[data-legal="terms"]'),
    "dlg-privacy": document.querySelector('[data-legal="privacy"]')
  };
  var lastFocus = null;
  document.querySelectorAll("[data-open-dialog]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-open-dialog");
      var dlg = document.getElementById(id);
      if (!dlg) return;
      var body = dlg.querySelector("[data-dialog-body]");
      if (body && sources[id]) body.innerHTML = sources[id].outerHTML;
      lastFocus = btn;
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
    });
  });
  document.querySelectorAll(".legal-dialog").forEach(function (dlg) {
    dlg.querySelectorAll("[data-close-dialog]").forEach(function (c) {
      c.addEventListener("click", function () { dlg.close(); });
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener("close", function () {
      if (lastFocus) lastFocus.focus();
    });
  });
})();
