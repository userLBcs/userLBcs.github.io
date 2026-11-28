/* kontakt.js: Kontaktformular (Demo). Braucht forms.js. */
(function (T) {
  "use strict";
  var form = document.getElementById("kontakt");
  if (!form) return;

  // Link aus dem Shop (kontakt.html?thema=musikschule) wählt das Thema schon vor
  var thema = new URLSearchParams(location.search).get("thema");
  if (thema) form.elements.thema.value = thema;

  T.initForm(form, function () {
    T.showConfirmation(form,
      '<h2 id="bestaetigung-titel">Nachricht gesendet (Demo)</h2>' +
      '<p>Anfragen werden in der Regel innerhalb von zwei Werktagen beantwortet. Hinweis: Studienprojekt, es wurde keine Nachricht versendet.</p>'
    );
  });
})(window.Takterl);
