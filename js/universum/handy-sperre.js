/* =========================================================================
   HANDY-SPERRE FÜR DIE GROSSEN MODELLE (Interaktives Universum)
   =========================================================================
   Problem: Auf dem Handy füllt ein Modell fast den ganzen Bildschirm. Weil
   Wischen dort das Modell dreht, kam man an ihm nicht mehr vorbei.

   Lösung: Über der Leinwand liegt am Anfang ein unsichtbarer Knopf
   (.uni-sperre) mit dem Schild „Antippen zum Steuern“.
     - gesperrt:   Wischen rollt die Seite, das Modell läuft weiter.
     - angetippt:  Der Knopf verschwindet, Wischen steuert das Modell. Unten
                   im Bild steht „Fertig, weiter scrollen“ (.uni-fertig).
     - Rollt das Modell aus dem Bild, sperrt es sich von selbst wieder.
   Im Vollbild gibt es keine Sperre (dort kann man nichts verscrollen), am
   Computer mit Maus ebenfalls nicht. Die Tafeln und Knöpfe im Bild liegen
   über der Sperre und gehen immer.

   Zweite Aufgabe: der Knopf „Tafeln zeigen“ im Vollbild. Auf schmalen
   Bildschirmen nahmen die Tafeln unter dem Bild so viel Platz weg, dass es
   im Vollbild kleiner war als auf der Seite. Dort sind sie deshalb
   eingeklappt, bis man sie holt (CSS: .uni-tafeln in universum.css).

   Einbinden im <head> jeder Seite in themen/universum/, nach effekte.js.
   Aussehen: css/teile/universum.css, Abschnitt „Handy-Sperre“.
   ========================================================================= */
(function () {
  "use strict";

  /* ----- Gestenhilfe (Nr. 34, 2026-12-24) -----
     Beim ersten Antippen eines Modells steht kurz im Bild, was die Finger
     bewirken. Einmal je Modell und Gerät (localStorage „gesten“). Sie fängt
     keine Berührung ab und geht nach der ersten Geste, sonst nach DAUER.
     Schlüssel = data-universum der Bühne, Zeichen: "eins", "zwei", "tipp".
     Neues Modell mit Handy-Sperre: hier eine Zeile ergänzen. */
  var DAUER = 9000;
  var GESTEN = {
    "groessen": [["eins", "Wischen: drehen"], ["zwei", "Zwei Finger: zoomen"]],
    "spielplatz": [["eins", "Ziehen: Körper werfen"], ["tipp", "Tippen: auf eine Kreisbahn setzen"], ["zwei", "Zwei Finger: zoomen und verschieben"]],
    "schwarzes-loch": [["eins", "Wischen: drehen"], ["zwei", "Zwei Finger: näher und weiter weg"]],
    "karte": [["eins", "Wischen: drehen"], ["zwei", "Zwei Finger: zoomen und verschieben"], ["tipp", "Tippen: Steckbrief zeigen"]],
    "satelliten-tracker": [["eins", "Wischen: Erde drehen"], ["zwei", "Zwei Finger: zoomen"], ["tipp", "Tippen: Satellit wählen"]],
    "sonnenfinsternis": [["eins", "Wischen: umsehen"], ["zwei", "Zwei Finger: zoomen"]],
    "quanten-labor": [["eins", "Wischen: drehen"], ["zwei", "Zwei Finger: zoomen"]],
    "optik-labor": [["eins", "Wischen: Ansicht drehen"], ["zwei", "Zwei Finger: zoomen und verschieben"], ["tipp", "Tippen: Bauteil auswählen"]],
    "lichtflug": [["eins", "Wischen: Schiff drehen"], ["zwei", "Zwei Finger: zoomen"], ["tipp", "GAS gedrückt halten: beschleunigen"]],
    "feld-labor": [["eins", "Ziehen: Ladung oder Magnet bewegen, Dynamo andrehen"], ["tipp", "Schnell hin und her: Welle losschicken"]],
    "windkanal": [["eins", "Ziehen: Form verschieben"], ["tipp", "Mit dem Stift: selbst eine Form malen"]],
    "sonnensystem": [["tipp", "Tippen: Planet wählen"], ["eins", "Wischen: drehen"], ["zwei", "Zwei Finger: zoomen"]]
  };
  var ZEICHEN = {
    eins: '<circle cx="16" cy="16" r="5"/><path d="M8 16H2m3-3-3 3 3 3M24 16h6m-3-3 3 3-3 3"/>',
    zwei: '<circle cx="11" cy="21" r="4"/><circle cx="21" cy="11" r="4"/><path d="M7 25l-4 4m0-4v4h4M25 7l4-4m-4 0h4v4"/>',
    tipp: '<circle cx="16" cy="16" r="5"/><circle cx="16" cy="16" r="11" stroke-dasharray="4 4"/>'
  };
  function gesehen() {
    try { return JSON.parse(localStorage.getItem("gesten")) || []; } catch (e) { return []; }
  }
  function zeigeGesten(buehne, leinwand) {
    var id = buehne.getAttribute("data-universum"), liste = GESTEN[id], alt = gesehen();
    if (!liste || alt.indexOf(id) >= 0 || buehne.querySelector(".uni-gesten")) return;
    try { localStorage.setItem("gesten", JSON.stringify(alt.concat(id))); } catch (e) {}
    var hilfe = document.createElement("ul");
    hilfe.className = "uni-gesten";
    hilfe.setAttribute("role", "status");
    liste.forEach(function (g) {
      var li = document.createElement("li"), text = document.createElement("span");
      li.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true">' + ZEICHEN[g[0]] + "</svg>";
      text.textContent = g[1];
      li.append(text);
      hilfe.append(li);
    });
    buehne.append(hilfe);
    function weg() {
      leinwand.removeEventListener("pointerup", weg, true);
      hilfe.classList.add("uni-gesten-weg");
      setTimeout(function () { hilfe.remove(); }, 400);
    }
    leinwand.addEventListener("pointerup", weg, true);
    setTimeout(weg, DAUER);
  }

  /* Knopf zwischen Bild und Tafeln. Er ist immer da, das CSS zeigt ihn nur
     im Vollbild auf schmalen Bühnen. */
  function baueTafelKnopf() {
    var rahmen = document.querySelector(".flug-rahmen, .spiel-rahmen");
    var tafeln = rahmen && rahmen.querySelector(".flug-seite, .spiel-leiste");
    if (!tafeln) return;
    var knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "uni-tafeln";
    function setze(offen) {
      rahmen.classList.toggle("uni-tafeln-offen", offen);
      knopf.textContent = offen ? "Tafeln ausblenden" : "Tafeln zeigen";
      knopf.setAttribute("aria-expanded", offen ? "true" : "false");
    }
    knopf.addEventListener("click", function () { setze(!rahmen.classList.contains("uni-tafeln-offen")); });
    setze(false);
    tafeln.before(knopf);
  }

  /* erst bei "load": Den Rahmen mit den Tafeln bauen die Modelle selbst */
  window.addEventListener("load", baueTafelKnopf);

  document.addEventListener("DOMContentLoaded", function () {
    /* Nur Geräte, deren Hauptbedienung der Finger ist */
    if (!window.matchMedia || !matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    var buehne = document.querySelector(".uni-buehne");
    var leinwand = buehne && buehne.querySelector(".uni-leinwand");
    if (!leinwand) return;

    var sperre = document.createElement("button");
    sperre.type = "button";
    sperre.className = "uni-sperre";
    var schild = document.createElement("span");
    schild.textContent = "Antippen zum Steuern";
    sperre.append(schild);
    leinwand.append(sperre);

    var fertig = document.createElement("button");
    fertig.type = "button";
    fertig.className = "uni-fertig";
    fertig.textContent = "Fertig, weiter scrollen";
    document.body.append(fertig);

    function setze(gesperrt) {
      buehne.classList.toggle("uni-gesperrt", gesperrt);
      sperre.hidden = !gesperrt;
      fertig.hidden = gesperrt;
    }
    sperre.addEventListener("click", function () { setze(false); zeigeGesten(buehne, leinwand); });
    /* Im Vollbild entfällt das Antippen, die Hilfe kommt dann sofort */
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (t) {
      document.addEventListener(t, function () {
        if (document.fullscreenElement || document.webkitFullscreenElement) zeigeGesten(buehne, leinwand);
      });
    });
    fertig.addEventListener("click", function () { setze(true); });

    /* Modell nicht mehr zu sehen: wieder sperren */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        if (!e[e.length - 1].isIntersecting) setze(true);
      }).observe(buehne);
    }
    setze(true);
  });
})();
