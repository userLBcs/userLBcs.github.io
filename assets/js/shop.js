/* shop.js: Bestellübersicht und Demo-Bestellung im Shop. Braucht forms.js. */

(function (T) {
  "use strict";

  // Produktdaten an EINER Stelle - Preise brutto inkl. 20 % USt
  const PLANS = {
    monat: { name: "Takterl Plus, Monatsabo", price: 3.99,  period: "monatlich, jederzeit zum Monatsende kündbar" },
    jahr:  { name: "Takterl Plus, Jahresabo", price: 34.99, period: "jährlich, kündbar zum Ende der Laufzeit" }
  };
  const VAT = 0.20;

  // 1. Free-Download (Demo)
  const dlButton = document.getElementById("free-download");
  const dlStatus = document.getElementById("free-status");
  if (dlButton) {
    dlButton.addEventListener("click", function () {
      // role="status" am Ziel-Element -> Screenreader liest den Text automatisch vor
      dlStatus.textContent = "Demo: Hier würde jetzt der Download von Takterl Free starten. Im Studienprojekt wird keine Datei ausgeliefert.";
    });
  }

  // 2. Bestellübersicht
  const form = document.getElementById("bestellung");
  if (!form) return;

  function selectedPlan() {
    const checked = form.querySelector('input[name="plan"]:checked');
    return PLANS[checked ? checked.value : "monat"];
  }

  function updateSummary() {
    const plan = selectedPlan();
    const net = Math.round((plan.price / (1 + VAT)) * 100) / 100;
    const vat = Math.round((plan.price - net) * 100) / 100;
    document.getElementById("sum-produkt").textContent = plan.name;
    document.getElementById("sum-abrechnung").textContent = plan.period;
    document.getElementById("sum-netto").textContent = T.euro(net);
    document.getElementById("sum-ust").textContent = T.euro(vat);
    document.getElementById("sum-gesamt").textContent = T.euro(plan.price);
  }

  // Bewusst KEIN automatisches Absenden o. Ä. beim Ändern (WCAG 3.2.2 "Bei Eingabe")
  form.addEventListener("change", function (event) {
    if (event.target.name === "plan") updateSummary();
  });
  updateSummary();

  // 3. Absenden (Demo)
  T.initForm(form, function (data) {
    const plan = selectedPlan();
    const orderNo = T.demoNumber("TK");
    const sofort = data.get("sofortstart") === "ja";

    // Nutzereingaben werden NICHT ins HTML geschrieben (kein innerHTML mit Fremddaten -> kein XSS)
    T.showConfirmation(form,
      '<h2 id="bestaetigung-titel">Danke für deine Bestellung! (Demo)</h2>' +
      '<p>Bestellnummer: <strong>' + orderNo + '</strong>, ' + plan.name + ', ' + T.euro(plan.price) + '.</p>' +
      '<p>' + (sofort
        ? "Du hast den sofortigen Start gewählt: Dein Lizenzschlüssel würde jetzt per E-Mail verschickt."
        : "Dein Lizenzschlüssel würde nach Ablauf der 14-tägigen Rücktrittsfrist freigeschaltet.") + '</p>' +
      '<p><strong>Studienprojekt:</strong> Es wurde nichts bezahlt, und deine Eingaben wurden weder übertragen noch gespeichert.</p>' +
      '<p>Mit der Bestellnummer kannst du den Vertrag jederzeit hier widerrufen: <a href="widerruf.html">Vertrag widerrufen</a>.</p>'
    );
  });
})(window.Takterl);
