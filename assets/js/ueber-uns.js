/* ueber-uns.js: Animation der Bewegungsmarke erneut abspielen (Klasse entfernen und wieder setzen). */
(function () {
  var knopf = document.getElementById("nochmal");
  if (!knopf) return;
  knopf.addEventListener("click", function () {
    var logo = document.getElementById("bewegungsmarke");
    logo.classList.remove("animiert");
    void logo.getBoundingClientRect();
    logo.classList.add("animiert");
  });
})();
