/* Gece Avcıları · Uygulama içi satın alma köprüsü (@capgo/native-purchases)
   Oyun window.GAStore.buy(id) / restore() çağırır; satın alma onaylanınca
   window.GA_unlockStory(id) ile hikâye açılır. Kimlikler iki mağazada aynıdır. */
/* yakınlaştırmayı kapat (çift dokunma / iki parmak) */
(function () {
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
  var last = 0;
  document.addEventListener("touchend", function (e) { var n = Date.now(); if (n - last < 320 && e.target && !e.target.closest("input,textarea")) e.preventDefault(); last = n; }, { passive: false });
})();
(function () {
  var BASE = "com.gulergamestudios.geceavcilari.";
  var MAP = { olum: BASE + "story_olum", anlasma: BASE + "story_anlasma", kayip: BASE + "story_kayip", muhur: BASE + "story_muhur", turk: BASE + "story_turk", all: BASE + "story_all", all_intro: BASE + "story_all_intro", all_back: BASE + "story_all_back",
    olum_deal: BASE + "story_olum_deal", anlasma_deal: BASE + "story_anlasma_deal", kayip_deal: BASE + "story_kayip_deal", muhur_deal: BASE + "story_muhur_deal", turk_deal: BASE + "story_turk_deal",
    muska_3: BASE + "muska_3", muska_10: BASE + "muska_10" };
  var SUBS = { sub: BASE + "hunter_pass_month" };
  var CONS = { muska_3: 1, muska_10: 1 };
  function baseId(id) { if (id === "all_intro" || id === "all_back") return "all"; return String(id).replace(/_deal$/, ""); }
  var REV = {};
  Object.keys(MAP).forEach(function (k) { REV[MAP[k]] = k; }); REV[SUBS.sub] = "sub";
  window.GA_PRICES = window.GA_PRICES || {};
  window.GA_PRICEN = window.GA_PRICEN || {};

  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins && C.Plugins.NativePurchases;
  if (!P) return;
  var android = C.getPlatform() === "android";
  if (android) { SUBS.sub = "hunter_pass_month"; REV[SUBS.sub] = "sub"; }
  var en = window.GA_L === "en";

  function msg(t, c) { var m = document.getElementById("pmsg"); if (m) { m.textContent = t; m.style.color = c || ""; } }
  function okState(t) { return !android || !t || t.purchaseState === undefined || String(t.purchaseState) === "1" || String(t.purchaseState).toUpperCase() === "PURCHASED"; }
  function unlockFrom(list, quiet) {
    var n = 0;
    (list || []).forEach(function (t) {
      var id = t && REV[t.productIdentifier];
      if (!id || CONS[id] || id === "sub" || !okState(t)) return;
      id = baseId(id);
      if (window.GA_unlockStory) { window.GA_unlockStory(id, quiet); n++; }
    });
    return n;
  }
  async function loadPrices() {
    try {
      var r = await P.getProducts({ productIdentifiers: Object.keys(MAP).map(function (k) { return MAP[k]; }), productType: "inapp" });
      var rs = { products: [] };
      try { rs = await P.getProducts({ productIdentifiers: [SUBS.sub], productType: "subs" }); } catch (e) {}
      (r.products || []).concat(rs.products || []).forEach(function (p) {
        var id = REV[p.identifier];
        if (!id) return;
        window.GA_PRICES[id] = p.priceString;
        window.GA_PRICEN[id] = p.price;
        window.GA_CUR = p.currencyCode;
      });
      if (window.GA_onPrices) window.GA_onPrices();
      try { window.dispatchEvent(new Event("ga-prices")); } catch (e) {}
    } catch (e) {}
  }
  function setSub(exp) {
    try {
      var had = window.GA_subOn && window.GA_subOn();
      if (exp) localStorage.setItem("geceavcilari_sub", JSON.stringify({ exp: exp })); else localStorage.removeItem("geceavcilari_sub");
      var now = window.GA_subOn && window.GA_subOn();
      if (had !== now && window.GA_refresh) window.GA_refresh();
    } catch (e) {}
  }
  async function syncSub() {
    try {
      var r = await P.getPurchases({ productType: "subs", onlyCurrentEntitlements: true });
      var best = 0;
      (r.purchases || []).forEach(function (t) {
        if (!t || t.productIdentifier !== SUBS.sub) return;
        var exp = t.expirationDate ? Date.parse(t.expirationDate) : 0;
        if (t.isActive === true && !exp) exp = Date.now() + 86400000;
        if (t.subscriptionState === "expired" || t.subscriptionState === "revoked") exp = 0;
        if (exp > Date.now() && exp > best) best = exp;
      });
      setSub(best);
      return best > 0;
    } catch (e) { return false; }
  }
  window.GA_syncSub = syncSub;
  async function sync(quiet) {
    try {
      var r = await P.getPurchases({ productType: "inapp", onlyCurrentEntitlements: true });
      return unlockFrom(r.purchases, quiet);
    } catch (e) { return 0; }
  }
  var busy = false;
  window.GAStore = {
    buy: async function (id) {
      var isSub = id === "sub", pid = isSub ? SUBS.sub : MAP[id];
      if (!pid || busy) return false;
      busy = true; var ok = false;
      msg(en ? "Opening the store…" : "Mağaza açılıyor…");
      try {
        var req = { productIdentifier: pid, productType: isSub ? "subs" : "inapp", quantity: 1, isConsumable: !!CONS[id], autoAcknowledgePurchases: true };
        if (isSub && android) req.planIdentifier = "aylik";
        var t = await P.purchaseProduct(req);
        if (!okState(t)) { msg(en ? "Payment pending. It unlocks as soon as it completes." : "Ödeme beklemede. Tamamlanır tamamlanmaz açılacak."); }
        else if (isSub) { var exp = t && t.expirationDate ? Date.parse(t.expirationDate) : 0; setSub(exp > Date.now() ? exp : Date.now() + 31 * 86400000); ok = true; msg(""); if (window.GA_subWelcome) window.GA_subWelcome(); setTimeout(syncSub, 4000); }
        else if (CONS[id]) { ok = true; msg(""); if (window.GA_grant) window.GA_grant(id); }
        else { ok = true; if (window.GA_unlockStory) window.GA_unlockStory(baseId(id)); }
        if (window.GA_rcSync) window.GA_rcSync();
      } catch (e) {
        var s = String((e && (e.message || e.code)) || e || "");
        if (/cancel|iptal|USER_CANCELED|userCancelled/i.test(s)) msg("");
        else if (/already|owned|ITEM_ALREADY_OWNED/i.test(s)) { await sync(); msg(en ? "You already own this. Restored." : "Bu ürün zaten sende. Geri yüklendi.", "#9fe0a8"); }
        else msg((en ? "Purchase couldn't be completed: " : "Satın alma tamamlanamadı: ") + s, "#ff8b80");
      }
      busy = false;
      return ok;
    },
    restore: async function () {
      msg(en ? "Restoring purchases…" : "Satın alımlar geri yükleniyor…");
      try { await P.restorePurchases(); } catch (e) {}
      var n = await sync(true);
      if (await syncSub()) n++;
      msg(n ? (en ? "Purchases restored." : "Satın alımlar geri yüklendi.") : (en ? "No previous purchases found for this account." : "Bu hesapta önceki satın alım bulunamadı."), n ? "#9fe0a8" : "");
      if (n && window.GA_refresh) window.GA_refresh();
    }
  };
  try { P.addListener("transactionUpdated", function (t) { if (t && t.productIdentifier === SUBS.sub) syncSub(); else unlockFrom([t]); }); } catch (e) {}
  setTimeout(function () { loadPrices(); sync(true); syncSub(); }, 700);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) syncSub(); });
})();
