/**
 * NUOVA_UX W4 — mostra la classe che Vent ha già messo in display.kite_aware.
 * Non calcola il lato. Non è W1.KA (chip da display.kite_decision). Non è un tubo.
 */
(function initNuovaUxW4(global) {
  "use strict";

  var CLASS_KEYS = {
    ONSHORE: "nuova_ux_w4_onshore",
    SIDE_ON: "nuova_ux_w4_side_on",
    SIDESHORE: "nuova_ux_w4_sideshore",
    SIDE_OFF: "nuova_ux_w4_side_off",
    OFFSHORE: "nuova_ux_w4_offshore",
    NOT_COAST: "nuova_ux_w4_not_coast"
  };
  var CLASS_FACE = {
    ONSHORE: "onshore",
    SIDE_ON: "side-on",
    SIDESHORE: "sideshore",
    SIDE_OFF: "side-off",
    OFFSHORE: "offshore",
    NOT_COAST: "not-coast"
  };
  var lastToken = "";

  function tt(key) {
    const apply = global.NuovaUxI18nApplyV1;
    if (apply && typeof apply.t === "function") return apply.t(key);
    return key;
  }

  function paint(root) {
    if (!root) return;
    const el = root.querySelector("[data-w4-hold]");
    if (!el) return;
    const key = CLASS_KEYS[lastToken];
    if (key) {
      el.removeAttribute("data-i18n");
      el.textContent = tt(key);
      root.setAttribute("data-w4-ready", "1");
      root.setAttribute("data-w4-class", CLASS_FACE[lastToken] || "");
      return;
    }
    el.removeAttribute("data-i18n");
    el.textContent = "";
    root.setAttribute("data-w4-ready", "0");
    root.removeAttribute("data-w4-class");
  }

  function boot(root) {
    if (!root) return;
    root.setAttribute("data-w4-ready", "0");
    paint(root);
    document.addEventListener("nuova-ux-kite-aware", function (ev) {
      const detail = ev && ev.detail;
      lastToken = String((detail && detail.text) || "").trim().toUpperCase();
      paint(root);
    });
    document.addEventListener("nuova-ux-lang", function () {
      paint(root);
    });
  }

  global.NuovaUxW4 = Object.freeze({ boot, paint });

  if (global.document && global.document.readyState !== "loading") {
    boot(global.document.querySelector("[data-slot=w4]"));
  } else if (global.document) {
    global.document.addEventListener("DOMContentLoaded", function () {
      boot(global.document.querySelector("[data-slot=w4]"));
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
