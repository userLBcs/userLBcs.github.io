/* shop.js: Bestellübersicht und Demo-Bestellung im Shop. Braucht forms.js. */

(function (T) {
  "use strict";

  // Produktdaten an EINER Stelle - Preise brutto inkl. 20 % USt
  const PLANS = {
    monat: { name: "Takterl Plus, Monatsabo", price: 3.99,  period: "monatlich, kündbar zum Monatsende" },
    jahr:  { name: "Takterl Plus, Jahresabo", price: 34.99, period: "jährlich, kündbar zum Ende der Laufzeit" }
  };
  const VAT = 0.20;

  // 1. Free-Download (Demo)
  const dlButton = document.getElementById("free-download");
  const dlStatus = document.getElementById("free-status");
  if (dlButton) {
    dlButton.addEventListener("click", function () {
      // role="status" am Ziel-Element -> Screenreader liest den Text automatisch vor
      dlStatus.textContent = "Demo: Im Rahmen des Studienprojekts wird keine Datei bereitgestellt.";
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
      '<h2 id="bestaetigung-titel">Bestellung eingegangen (Demo)</h2>' +
      '<p>Bestellnummer: <strong>' + orderNo + '</strong>, ' + plan.name + ', ' + T.euro(plan.price) + '.</p>' +
      '<p>' + (sofort
        ? "Der Lizenzschlüssel wird per E-Mail versendet."
        : "Die Freischaltung erfolgt nach Ablauf der 14-tägigen Rücktrittsfrist.") + '</p>' +
      '<p>Hinweis: Studienprojekt. Es wurden keine Daten übertragen und keine Zahlung durchgeführt.</p>' +
      '<p>Die Bestellnummer wird für einen <a href="widerruf.html">Widerruf</a> benötigt.</p>'
    );
  });
})(window.Takterl);
