/* cookies.js: einfacher Cookie-Hinweis (Demo). Wird auf jeder Seite geladen. */
(function () {
  var KEY = "takterl-cookies";

  function lesen() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function speichern(wert) {
    try { localStorage.setItem(KEY, wert); } catch (e) {}
  }

  // Demo: hier würde das Statistik-Tool geladen werden
  function statistikLaden() {
    console.log("Demo: Matomo würde jetzt geladen werden.");
  }

  function bannerZeigen() {
    if (document.getElementById("cookie-banner")) return;

    var banner = document.createElement("section");
    banner.id = "cookie-banner";
    banner.className = "cookie-banner";
    banner.setAttribute("aria-labelledby", "cookie-titel");
    banner.setAttribute("tabindex", "-1");
    banner.innerHTML =
      '<div class="container">' +
      '<h2 id="cookie-titel">Cookies und Statistik</h2>' +
      '<p>Wir speichern nur, was technisch nötig ist. Mit deiner Erlaubnis zählen wir außerdem anonym, welche Seiten besucht werden. ' +
      '<a href="datenschutz.html#cookies">Mehr dazu</a></p>' +
      '<button type="button" class="btn" data-wahl="statistik">Statistik erlauben</button> ' +
      '<button type="button" class="btn" data-wahl="notwendig">Nur notwendige</button>' +
      '</div>';

    // ganz oben einfügen (nach dem Skip-Link), damit der Hinweis nichts verdeckt
    document.body.insertBefore(banner, document.body.children[1]);

    banner.addEventListener("click", function (e) {
      var wahl = e.target.getAttribute("data-wahl");
      if (!wahl) return;
      speichern(wahl);
      banner.remove();
      if (wahl === "statistik") statistikLaden();
      document.getElementById("inhalt").focus();
    });
    return banner;
  }

  var wahl = lesen();
  if (wahl === "statistik") statistikLaden();
  if (!wahl) bannerZeigen();

  // Link "Cookie-Einstellungen" im Footer öffnet den Hinweis wieder
  var knopf = document.getElementById("cookie-einstellungen");
  if (knopf) {
    knopf.addEventListener("click", function () {
      var banner = bannerZeigen() || document.getElementById("cookie-banner");
      banner.focus();
    });
  }
})();
