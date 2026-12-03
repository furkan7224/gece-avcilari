/* Gece Avcıları · RevenueCat (yalnızca iOS)
   Satın almayı @capgo/native-purchases tamamlar (StoreKit 2); RevenueCat sadece
   işlemleri görür ve panele/bildirimlere yansıtır. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform() || C.getPlatform() !== "ios") return;
  var RC = C.Plugins && C.Plugins.Purchases;
  if (!RC) return;
  var ready = RC.configure({
    apiKey: "appl_VmeVuvPElZxISwEyjDxFAiPnnin",
    purchasesAreCompletedBy: { type: "MY_APP", storeKitVersion: "STOREKIT_2" }
  }).catch(function () {});
  window.GA_rcSync = function () {
    return ready.then(function () { return RC.syncPurchases(); }).catch(function () {});
  };
  /* daha önce yapılmış satın almalar da RevenueCat'e düşsün */
  setTimeout(window.GA_rcSync, 4000);
})();
