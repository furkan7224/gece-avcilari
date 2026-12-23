/* Gece Avcıları · RevenueCat (iOS + Android)
   Satın almayı @capgo/native-purchases tamamlar (iOS'ta StoreKit 2, Android'de
   Google Play Billing); RevenueCat sadece işlemleri görür ve panele/bildirimlere yansıtır. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var platform = C.getPlatform();
  var KEYS = {
    ios: "appl_VmeVuvPElZxISwEyjDxFAiPnnin",
    android: "goog_EOVfgTlHhLuDRMTLWIYqXMJIYOr"
  };
  if (!KEYS[platform]) return;
  var RC = C.Plugins && C.Plugins.Purchases;
  if (!RC) return;
  var completedBy = platform === "ios"
    ? { type: "MY_APP", storeKitVersion: "STOREKIT_2" }
    : { type: "MY_APP" };
  var ready = RC.configure({
    apiKey: KEYS[platform],
    purchasesAreCompletedBy: completedBy
  }).catch(function () {});
  window.GA_rcSync = function () {
    return ready.then(function () { return RC.syncPurchases(); }).catch(function () {});
  };
  /* daha önce yapılmış satın almalar da RevenueCat'e düşsün */
  setTimeout(window.GA_rcSync, 4000);
})();
