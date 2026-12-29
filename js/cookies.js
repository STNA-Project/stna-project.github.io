/* Services soumis au consentement, puis démarrage de tarteaucitron */
(function () {
  var cfg = window.STNA || {};
  var en = document.documentElement.lang === "en";
  window.tarteaucitronForceLanguage = en ? "en" : "fr";

  // Service personnalisé : widget Discord (iframe)
  tarteaucitron.services.discordwidget = {
    key: "discordwidget",
    type: "social",
    name: en ? "Discord widget" : "Widget Discord",
    uri: "https://discord.com/privacy",
    needConsent: true,
    cookies: [],
    js: function () {
      if (!cfg.discordServerId) return;
      document.querySelectorAll(".discord-widget").forEach(function (box) {
        var f = document.createElement("iframe");
        f.src = "https://discord.com/widget?id=" + encodeURIComponent(cfg.discordServerId) + "&theme=dark";
        f.title = en ? "STNA Discord widget" : "Widget Discord de STNA";
        f.width = "350";
        f.height = "500";
        f.setAttribute("sandbox", "allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts");
        box.replaceChildren(f);
      });
    },
    fallback: function () {
      if (!cfg.discordServerId) return;
      document.querySelectorAll(".discord-widget").forEach(function (box) {
        box.innerHTML = '<p>' + (en ? "The Discord widget is blocked until you give your consent." : "Le widget Discord est bloqué tant que tu n'as pas donné ton accord.") + '</p>' +
          '<button type="button" class="btn" data-cookies>' + (en ? "Manage cookies" : "Gérer les cookies") + '</button>';
      });
    }
  };

  tarteaucitron.init({
    privacyUrl: en ? "legal-notice.html#data" : "mentions-legales.html#donnees",
    bodyPosition: "top",
    hashtag: "#tarteaucitron",
    cookieName: "tarteaucitron",
    orientation: "bottom",
    showIcon: true,
    iconPosition: "BottomRight",
    DenyAllCta: true,
    AcceptAllCta: true,
    highPrivacy: true,
    mandatory: true,
    useExternalCss: false,
    removeCredit: false,
    googleConsentMode: false,
    bingConsentMode: false,
    pianoConsentMode: false,
    piwikConsentMode: false
  });

  // Déclarés sur toutes les pages pour que le bandeau s'affiche dès la première visite
  tarteaucitron.job = tarteaucitron.job || [];
  tarteaucitron.job.push("youtube", "discordwidget");
})();
