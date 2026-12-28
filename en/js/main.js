(function () {
  var cfg = window.STNA || {};
  var en = document.documentElement.lang === "en";

  // Liens externes définis dans config.js, ouverts dans un nouvel onglet
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = cfg[a.dataset.link];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.setAttribute("aria-disabled", "true");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        toast(en ? "This link is coming soon!" : "Ce lien arrive bientôt !");
      });
    }
  });

  // Vidéo YouTube
  var video = document.querySelector(".youtube_player");
  if (video) {
    if (cfg.youtubeVideoId) video.setAttribute("videoID", cfg.youtubeVideoId);
    else video.outerHTML = '<p class="vide">' + (en ? "Video coming soon." : "Vidéo à venir.") + '</p>';
  }
  var discord = document.querySelector(".discord-widget");
  if (discord && !cfg.discordServerId) discord.innerHTML = '<p class="vide">' + (en ? "Discord widget coming soon." : "Widget Discord à venir.") + '</p>';

  // Boutons « Gérer les cookies »
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-cookies]") && window.tarteaucitron) tarteaucitron.userInterface.openPanel();
  });

  // Menu mobile
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");
  if (burger) burger.addEventListener("click", function () {
    burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
  });

  // Bloc surprise de l'accueil
  var bloc = document.querySelector(".bloc");
  var total = 0;
  if (bloc) bloc.addEventListener("click", function () {
    total++;
    document.getElementById("score").textContent = total;
    bloc.classList.remove("saute");
    void bloc.offsetWidth; // relance l'animation
    bloc.classList.add("saute");
  });

  var an = document.getElementById("annee");
  if (an) an.textContent = new Date().getFullYear();

  var minuteur;
  function toast(msg) {
    var t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    clearTimeout(minuteur);
    minuteur = setTimeout(function () { t.remove(); }, 2500);
  }
})();
