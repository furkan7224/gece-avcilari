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
  var MAP = { olum: BASE + "story_olum", anlasma: BASE + "story_anlasma", kayip: BASE + "story_kayip", muhur: BASE + "story_muhur", all: BASE + "story_all", all_intro: BASE + "story_all_intro" };
  var REV = {};
  Object.keys(MAP).forEach(function (k) { REV[MAP[k]] = k; });
  window.GA_PRICES = window.GA_PRICES || {};
  window.GA_PRICEN = window.GA_PRICEN || {};

  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins && C.Plugins.NativePurchases;
  if (!P) return;
  var android = C.getPlatform() === "android";
  var en = window.GA_L === "en";

  function msg(t, c) { var m = document.getElementById("pmsg"); if (m) { m.textContent = t; m.style.color = c || ""; } }
  function okState(t) { return !android || !t || t.purchaseState === undefined || String(t.purchaseState) === "1" || String(t.purchaseState).toUpperCase() === "PURCHASED"; }
  function unlockFrom(list, quiet) {
    var n = 0;
    (list || []).forEach(function (t) {
      var id = t && REV[t.productIdentifier]; if (id === "all_intro") id = "all";
      if (!id || !okState(t)) return;
      if (window.GA_unlockStory) { window.GA_unlockStory(id, quiet); n++; }
    });
    return n;
  }
  async function loadPrices() {
    try {
      var r = await P.getProducts({ productIdentifiers: Object.keys(REV), productType: "inapp" });
      (r.products || []).forEach(function (p) {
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
  async function sync(quiet) {
    try {
      var r = await P.getPurchases({ productType: "inapp", onlyCurrentEntitlements: true });
      return unlockFrom(r.purchases, quiet);
    } catch (e) { return 0; }
  }
  var busy = false;
  window.GAStore = {
    buy: async function (id) {
      var pid = MAP[id];
      if (!pid || busy) return;
      busy = true;
      msg(en ? "Opening the store…" : "Mağaza açılıyor…");
      try {
        var t = await P.purchaseProduct({ productIdentifier: pid, productType: "inapp", quantity: 1, isConsumable: false, autoAcknowledgePurchases: true });
        if (!okState(t)) { msg(en ? "Payment pending. The story unlocks as soon as it completes." : "Ödeme beklemede. Tamamlanır tamamlanmaz hikâye açılacak."); }
        else if (window.GA_unlockStory) window.GA_unlockStory(id === "all_intro" ? "all" : id);
        if (window.GA_rcSync) window.GA_rcSync();
      } catch (e) {
        var s = String((e && (e.message || e.code)) || e || "");
        if (/cancel|iptal|USER_CANCELED|userCancelled/i.test(s)) msg("");
        else if (/already|owned|ITEM_ALREADY_OWNED/i.test(s)) { await sync(); msg(en ? "You already own this. Restored." : "Bu ürün zaten sende. Geri yüklendi.", "#9fe0a8"); }
        else msg((en ? "Purchase couldn't be completed: " : "Satın alma tamamlanamadı: ") + s, "#ff8b80");
      }
      busy = false;
    },
    restore: async function () {
      msg(en ? "Restoring purchases…" : "Satın alımlar geri yükleniyor…");
      try { await P.restorePurchases(); } catch (e) {}
      var n = await sync(true);
      msg(n ? (en ? "Purchases restored." : "Satın alımlar geri yüklendi.") : (en ? "No previous purchases found for this account." : "Bu hesapta önceki satın alım bulunamadı."), n ? "#9fe0a8" : "");
      if (n && window.GA_refresh) window.GA_refresh();
    }
  };
  try { P.addListener("transactionUpdated", function (t) { unlockFrom([t]); }); } catch (e) {}
  setTimeout(function () { loadPrices(); sync(true); }, 700);
})();
