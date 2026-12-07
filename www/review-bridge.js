/* Gece Avcıları · App Store / Google Play puanlama penceresi köprüsü */
(function () {
  var C = window.Capacitor;
  window.GAReview = function () {
    try {
      if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
      var P = C.Plugins && C.Plugins.InAppReview;
      if (P && P.requestReview) P.requestReview().catch(function () {});
    } catch (e) {}
  };
})();
