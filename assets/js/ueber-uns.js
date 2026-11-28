/* ueber-uns.js: Animation erneut abspielen (Klasse entfernen und wieder setzen). */
document.getElementById("nochmal").addEventListener("click", function () {
  const logo = document.getElementById("bewegungsmarke");
  logo.classList.remove("animiert");
  void logo.getBoundingClientRect(); // Browser zwingen, den Zustand ohne Klasse kurz zu "sehen"
  logo.classList.add("animiert");
});
