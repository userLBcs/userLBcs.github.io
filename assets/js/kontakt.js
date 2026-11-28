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
      '<h2 id="bestaetigung-titel">Danke für deine Nachricht! (Demo)</h2>' +
      '<p>Im echten Betrieb würden wir dir innerhalb von 2 Werktagen antworten. ' +
      'Im Studienprojekt wurde nichts gesendet oder gespeichert.</p>'
    );
  });
})(window.Takterl);
