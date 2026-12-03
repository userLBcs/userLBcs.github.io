/* forms.js: Formularprüfung für alle Formulare (Shop, Widerruf, Kontakt).
   Die Regeln stehen im HTML (required, type, pattern), hier werden nur die Fehler angezeigt. */

window.Takterl = window.Takterl || {};

(function (T) {
  "use strict";

  // Standardtexte je nach Fehlerart; ein Feld kann mit data-error="…" einen eigenen Text setzen
  function messageFor(el) {
    if (el.dataset.error) return el.dataset.error;
    const v = el.validity;
    if (v.valueMissing)    return "Bitte füllen Sie dieses Feld aus.";
    if (v.typeMismatch && el.type === "email") return "Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@beispiel.at).";
    if (v.patternMismatch) return "Das Format ist ungültig.";
    if (v.tooShort)        return "Bitte geben Sie mindestens " + el.minLength + " Zeichen ein.";
    return "Bitte überprüfen Sie diese Eingabe.";
  }

  // Name, der in der Fehlerliste steht (Text des Labels bzw. der Legend)
  function labelFor(el) {
    const fieldset = el.closest("fieldset[data-group]");
    const source = fieldset ? fieldset.querySelector("legend") : el.form.querySelector('label[for="' + el.id + '"]');
    if (!source) return el.name;
    // Kopie ohne versteckte Teile (z. B. das Sternchen mit aria-hidden)
    const copy = source.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach(function (n) { n.remove(); });
    return copy.textContent.replace(/\s+/g, " ").trim().replace(/[.:]$/, "");
  }

  function clearErrors(form) {
    form.querySelectorAll(".field-error").forEach(function (e) { e.remove(); });
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) {
      el.removeAttribute("aria-invalid");
      // nur unsere Fehler-ID wieder aus aria-describedby entfernen, Hinweistexte bleiben
      const ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(function (id) { return !id.endsWith("-error"); });
      ids.length ? el.setAttribute("aria-describedby", ids.join(" ")) : el.removeAttribute("aria-describedby");
    });
    const summary = form.querySelector(".error-summary");
    if (summary) summary.remove();
  }

  function showError(el, text) {
    // Radiobuttons: Fehler gehört zur ganzen Gruppe (fieldset), nicht zu jedem einzelnen Button
    const group = el.closest("fieldset[data-group]");
    const anchor = group ? group.querySelector("legend") : el;
    const errorId = (group ? group.id : el.id) + "-error";

    const p = document.createElement("p");
    p.className = "field-error";
    p.id = errorId;
    p.innerHTML = '<span aria-hidden="true">⚠ </span>' + text; // Symbol zusätzlich zur Farbe (WCAG 1.4.1)
    if (group) {
      anchor.after(p);
    } else {
      // Fehlermeldung vor das Feld setzen, damit sie beim Zoomen sichtbar bleibt
      el.before(p);
    }

    const targets = group ? group.querySelectorAll("input") : [el];
    targets.forEach(function (t) {
      t.setAttribute("aria-invalid", "true");
      const ids = (t.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
      ids.unshift(errorId);
      t.setAttribute("aria-describedby", ids.join(" "));
    });
    return group ? group.querySelector("input").id : el.id;
  }

  /**
   * Formular "barrierefrei prüfbar" machen.
   * @param {HTMLFormElement} form
   * @param {function(FormData)} onSuccess - wird nur bei fehlerfreiem Formular aufgerufen
   */
  T.initForm = function (form, onSuccess) {
    // Browser-eigene Sprechblasen abschalten - wir zeigen eigene, dauerhafte Meldungen
    form.setAttribute("novalidate", "");

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Demo: es wird nie etwas an einen Server geschickt
      clearErrors(form);

      const errors = [];
      const seenGroups = new Set();

      Array.from(form.elements).forEach(function (el) {
        if (!el.willValidate || el.checkValidity()) return;
        if (el.type === "radio") {
          if (seenGroups.has(el.name)) return; // pro Gruppe nur eine Meldung
          seenGroups.add(el.name);
        }
        const text = messageFor(el);
        const focusId = showError(el, text);
        errors.push({ id: focusId, label: labelFor(el), text: text });
      });

      if (errors.length === 0) {
        onSuccess(new FormData(form));
        return;
      }

      // Fehlerzusammenfassung mit Sprunglinks zu jedem Feld
      const summary = document.createElement("div");
      summary.className = "error-summary";
      summary.setAttribute("tabindex", "-1");
      summary.innerHTML =
        "<h2>Das Formular enthält " + (errors.length === 1 ? "einen Fehler" : errors.length + " Fehler") + "</h2><ul>" +
        errors.map(function (e) {
          return '<li><a href="#' + e.id + '">' + e.label + ": " + e.text + "</a></li>";
        }).join("") +
        "</ul>";
      form.prepend(summary);
      summary.focus(); // Screenreader liest die Liste sofort vor
    });

    // Klick auf einen Link in der Fehlerliste -> Fokus direkt ins Feld
    form.addEventListener("click", function (event) {
      const link = event.target.closest(".error-summary a");
      if (!link) return;
      event.preventDefault();
      const field = document.getElementById(link.getAttribute("href").slice(1));
      if (field) field.focus();
    });
  };

  /** Erfolgsmeldung anzeigen: ersetzt das Formular und setzt den Fokus darauf */
  T.showConfirmation = function (form, html) {
    const box = document.createElement("section");
    box.className = "confirmation";
    box.setAttribute("tabindex", "-1");
    box.innerHTML = html;
    var titel = box.querySelector("h2");
    titel.id = form.id + "-bestaetigung";
    box.setAttribute("aria-labelledby", titel.id);
    form.replaceWith(box);
    box.focus();
  };

  /** Fortlaufende Demo-Nummer, z. B. TK-2026-48213 */
  T.demoNumber = function (prefix) {
    return prefix + "-" + new Date().getFullYear() + "-" + Math.floor(10000 + Math.random() * 90000);
  };

  /** Betrag im österreichischen Format: 3,99 € */
  T.euro = function (value) {
    // bewusst manuell: Intl setzt bei "de-AT" das €-Zeichen voran, auf der Seite steht es überall hinten
    return value.toFixed(2).replace(".", ",") + " €";
  };
})(window.Takterl);
