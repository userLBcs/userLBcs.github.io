/* widerruf.js: Online-Widerruf mit Eingangsbestätigung (§ 13a FAGG). Braucht forms.js. */

(function (T) {
  "use strict";
  const form = document.getElementById("widerruf");
  if (!form) return;

  T.initForm(form, function (data) {
    const now = new Date().toLocaleString("de-AT", { dateStyle: "long", timeStyle: "short" });
    const teil = data.get("umfang") === "teil";

    // Eingaben der Nutzer:innen werden über textContent eingefügt (nicht innerHTML) -> kein Einschleusen von HTML möglich
    T.showConfirmation(form,
      '<h2 id="bestaetigung-titel">Widerruf eingegangen (Demo)</h2>' +
      '<p>Eingang: <strong>' + now + '</strong></p>' +
      '<dl class="summary__list">' +
        '<dt>Name</dt><dd data-field="name"></dd>' +
        '<dt>Bestellnummer</dt><dd data-field="bestellnr"></dd>' +
        '<dt>Umfang</dt><dd>' + (teil ? "Teilwiderruf" : "gesamter Vertrag") + '</dd>' +
      '</dl>' +
      '<p>Diese Bestätigung wird zusätzlich per E-Mail versendet. ' +
      'Hinweis: Studienprojekt, es wurden keine Daten übertragen.</p>'
    );
    document.querySelector('[data-field="name"]').textContent = data.get("name");
    document.querySelector('[data-field="bestellnr"]').textContent = data.get("bestellnr").toUpperCase();
  });
})(window.Takterl);
