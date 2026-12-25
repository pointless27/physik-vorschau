/* =========================================================================
   UHREN IN DER UMLAUFBAHN (themen/alltag/gps.html)
   =========================================================================
   Links die Erde mit einer Kreisbahn in einstellbarer Höhe (maßstäblich),
   rechts zwei Balken: was Höhe und Tempo an einem Tag mit der Uhr machen.
   PHYSIK (dieselben Formeln wie im Rechenkasten der Seite, Kreisbahn,
   ohne Drehung und Abplattung der Erde):
     Höhe:   +GM/c² · (1/R − 1/r) · Tag      (Uhr oben geht schneller)
     Tempo:  −v²/(2c²) · Tag, mit v² = GM/r  (bewegte Uhr geht langsamer)
   Nachgerechnet (Python): GPS 20 200 km → +45,7 − 7,2 = +38,5 µs;
   ISS 420 km → +3,7 − 28,2 = −24,5 µs; Null bei r = 1,5 R, also 3186 km;
   Galileo 23 222 km → +47,2 − 6,5 = +40,7 µs; geostationär 35 786 km →
   +51,1 − 4,5 = +46,5 µs.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, regler = I.regler, tausender = I.tausender,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, zeichenflaeche = I.zeichenflaeche;

  var GM = 3.986e14, C = 2.998e8, R = 6.371e6, TAG = 86400;
  var BAHNEN = [["Raumstation ISS", 420], ["GPS", 20200], ["Galileo", 23222], ["Fernsehsatellit", 35786]];
  /* Regler läuft logarithmisch von 200 bis 40 000 km Höhe (Stellung 0 … 1000) */
  var H_MIN = 200, H_MAX = 40000;
  function hoeheAus(stellung) { return H_MIN * Math.pow(H_MAX / H_MIN, stellung / 1000); }
  function stellungAus(km) { return 1000 * Math.log(km / H_MIN) / Math.log(H_MAX / H_MIN); }

  /* Mikrosekunden pro Tag gegenüber einer Uhr am Boden */
  function gangHoehe(km) { var r = R + km * 1000; return GM / (C * C) * (1 / R - 1 / r) * TAG * 1e6; }
  function gangTempo(km) { var r = R + km * 1000; return -GM / (2 * r * C * C) * TAG * 1e6; }

  function uhrenHoehe(fig) {
    var z = { km: 20200 };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Bahn:", "Eine Umlaufbahn wählen",
      BAHNEN.map(function (x) { return x[0]; }), function (i) { setze(BAHNEN[i][1]); });

    var flaeche = zeichenflaeche(teil.buehne, "uh-buehne",
      "Links die Erde mit einer Kreisbahn, rechts zwei Balken für den Einfluss von Höhe und Tempo auf die Uhr",
      function (b) { return b < 560 ? Math.round(b * 1.15) : Math.min(380, Math.round(b * 0.5)); },
      function () { zeichne(); });

    var schieber = regler(teil.regler, { name: "Flughöhe", min: 0, max: 1000, schritt: 1, wert: stellungAus(z.km),
      anzeige: function () { return tausender(runde(z.km)) + " km"; } },
      function (w) { z.km = hoeheAus(w); zeigeWahl(); zeichne(); anzeigen(); });

    var werte = werteLeiste(teil.bedienung, [["v", "Tempo"], ["u", "Eine Runde dauert"], ["d", "Uhr gegenüber dem Boden"]]);

    function runde(km) { return km < 1000 ? Math.round(km / 10) * 10 : Math.round(km / 100) * 100; }
    function zeigeWahl() {
      var treffer = -1;
      BAHNEN.forEach(function (x, i) { if (Math.abs(x[1] - z.km) < 1) treffer = i; });
      markiere(wahl, treffer);
    }
    function setze(km) {
      z.km = km;
      schieber.setze(stellungAus(km));
      zeigeWahl(); zeichne(); anzeigen();
    }

    function zeichne() {
      flaeche.leeren();
      var svg = flaeche.svg, b = flaeche.b, hoch = flaeche.h, schmal = b < 560;
      /* --- Erde und Bahn, maßstäblich: der Ausschnitt fasst immer die höchste Bahn --- */
      var feld = schmal ? { x: 0, y: 0, b: b, h: hoch * 0.46 } : { x: 0, y: 0, b: b * 0.46, h: hoch };
      var mx = feld.x + feld.b / 2, my = feld.y + feld.h / 2;
      var m = (Math.min(feld.b, feld.h) / 2 - 14) / (R + H_MAX * 1000);    // Pixel pro Meter
      var rBahn = (R + z.km * 1000) * m;
      s("circle", { "class": "hilfslinie blau", cx: mx, cy: my, r: rBahn }, svg);
      s("circle", { "class": "uh-erde", cx: mx, cy: my, r: R * m }, svg);
      s("circle", { "class": "punkt kupfer", cx: mx + rBahn * 0.7071, cy: my - rBahn * 0.7071, r: 4.5 }, svg);
      txt(svg, mx, my + R * m + 15, "Erde", "klein", "middle");

      /* --- Balken: Höhe (blau, nach oben) und Tempo (rot, nach unten), darunter die Summe --- */
      var bx = schmal ? 14 : b * 0.52, bb = (schmal ? b - 28 : b * 0.46), by = schmal ? hoch * 0.48 : 16;
      var bh = (schmal ? hoch * 0.5 : hoch) - 44;
      var null_ = by + bh * 0.62, skala = (bh * 0.62 - 26) / 55;          // Pixel pro µs, +55 µs passt nach oben
      var hoeheWert = gangHoehe(z.km), tempoWert = gangTempo(z.km), summe = hoeheWert + tempoWert;
      var breite = Math.min(70, bb / 5), x1 = bx + bb * 0.2, x2 = bx + bb * 0.5, x3 = bx + bb * 0.8;
      s("line", { "class": "achse", x1: bx, y1: null_, x2: bx + bb, y2: null_ }, svg);
      txt(svg, bx, by + 2, "Abweichung der Uhr pro Tag", "klein", "start");
      function balken(x, wert, klasse, name) {
        var l = Math.abs(wert) * skala, oben = wert >= 0 ? null_ - l : null_;
        s("rect", { "class": klasse, x: x - breite / 2, y: oben, width: breite, height: Math.max(l, 0.5) }, svg);
        var vz = wert >= 0 ? "+" : "−";
        txt(svg, x, wert >= 0 ? oben - 6 : oben + l + 15, vz + zahl(Math.abs(wert), 1) + " µs", "klein", "middle");
        txt(svg, x, by + bh + 18, name, "klein", "middle");
      }
      balken(x1, hoeheWert, "balken", "Höhe");
      balken(x2, tempoWert, "balken kupfer", "Tempo");
      balken(x3, summe, "balken grau", "zusammen");
    }

    function anzeigen() {
      var r = R + z.km * 1000, v = Math.sqrt(GM / r), umlauf = 2 * Math.PI * r / v;
      var summe = gangHoehe(z.km) + gangTempo(z.km);
      werte.v.textContent = zahl(v / 1000, 1) + " km/s";
      werte.u.textContent = umlauf < 7200 ? zahl(umlauf / 60, 0) + " min" : zahl(umlauf / 3600, 1) + " h";
      werte.d.textContent = Math.abs(summe) < 0.05 ? "geht gleich"
        : zahl(Math.abs(summe), 1) + " µs am Tag " + (summe > 0 ? "vor" : "nach");
      schieber.auffrischen();
      var satz = Math.abs(summe) < 1.5 ? "In dieser Höhe heben sich beide Effekte fast auf. Die Uhr geht wie am Boden."
        : summe < 0 ? "So tief unten muss der Satellit sehr schnell sein. Das Tempo bremst die Uhr stärker, als die Höhe sie beschleunigt."
        : "Hier oben ist die Schwerkraft schwach und der Satellit langsam. Die Höhe gewinnt, die Uhr geht vor.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    setze(20200);
  }

  I.modell("uhrenHoehe", uhrenHoehe);
})(window.Interaktiv);
