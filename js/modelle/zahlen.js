/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/zahlen.html
   =========================================================================
   Modelle: drehstreckung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/zahlen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      pfeil = I.pfeil, zeichenflaeche = I.zeichenflaeche, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: DREHSTRECKUNG  (analysis/zahlen)
     Eine kleine Fahne (Fahnenmast steht auf der Zahl 1) wird punktweise mit
     w^k multipliziert. Komplexe Multiplikation exakt:
     (a + ib)(c + id) = (ac − bd) + i(ad + bc).
     ======================================================================= */
  function mal(p, q) { return [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]]; }
  function betrag(p) { return Math.sqrt(p[0] * p[0] + p[1] * p[1]); }
  function winkel(p) { return Math.atan2(p[1], p[0]) * 180 / Math.PI; }

  var FAKTOREN = [
    { name: "· 2", w: [2, 0],
      text: "Mal 2 streckt jeden Pfeil auf die doppelte Länge, die Richtung bleibt." },
    { name: "· i", w: [0, 1],
      text: "Mal i dreht um 90° gegen den Uhrzeigersinn, die Länge bleibt." },
    { name: "· (−1)", w: [-1, 0],
      text: "Mal (−1) ist eine halbe Drehung um 180°: Aus rechts wird links, aus oben unten." },
    { name: "· (1 + i)", w: [1, 1],
      text: "1 + i hat den Betrag √2 ≈ 1,41 und den Winkel 45°: Drehung um 45° und Streckung um 1,41." },
    { name: "· 0,9 e^(i·30°)", w: [0.9 * Math.cos(Math.PI / 6), 0.9 * Math.sin(Math.PI / 6)],
      text: "Drehung um 30° und Stauchung auf 90 %: Wiederholt entsteht eine Spirale nach innen." }
  ];
  /* Fahne: Mast von 1 bis 1 + 1,2i, dreieckiges Tuch */
  var MAST = [[1, 0], [1, 1.2]];
  var TUCH = [[1, 1.2], [1.8, 0.95], [1, 0.7]];
  var GRENZE = 3.2;                                    // halbe Bildhöhe in Einheiten

  function drehstreckung(fig) {
    var z = { wahl: 1, k: 1 };
    var teil = geruest(fig);
    var w = null;
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Komplexe Zahlenebene mit einer blauen Fahne, deren Mast auf der Zahl 1 steht, und ihrem roten Bild nach der Multiplikation mit der gewählten Zahl",
      function (b) { return begrenze(b * 0.72, 280, 400); }, zeichnen);

    var knoepfe = auswahl(teil.bedienung, "Faktor w", "Mit welcher komplexen Zahl soll multipliziert werden?",
      FAKTOREN.map(function (f) { return f.name; }),
      function (i) { z.wahl = i; z.k = 1; zeichnen(); });
    var nochmal = knopf(teil.knoepfe, "Noch einmal mal w", null, function () { z.k += 1; zeichnen(); });
    knopf(teil.knoepfe, "Zurück auf Anfang", null, function () { z.k = 1; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["schritte", "Faktor insgesamt"], ["kart", "als x + iy"],
      ["polar", "Betrag und Winkel"]]);

    function X(x) { return w.ox + x * w.S; }
    function Y(y) { return w.oy - y * w.S; }
    function punkte(liste, faktor) {
      return linienzug(liste.map(function (p) { var q = mal(p, faktor); return [X(q[0]), Y(q[1])]; }));
    }
    function potenz(k) {
      var p = [1, 0];
      for (var j = 0; j < k; j++) p = mal(p, FAKTOREN[z.wahl].w);
      return p;
    }
    function passt(faktor) {
      var r = betrag(faktor) * 2.0;                    // größter Abstand eines Fahnenpunkts ≈ 2,04
      return r <= GRENZE - 0.1 && betrag(faktor) >= 0.12;
    }

    function zeichnen() {
      var f = flaeche, B = f.b, H = f.h;
      f.leeren();
      var S = (H / 2 - 14) / GRENZE;
      w = { S: S, ox: Math.round(B / 2), oy: Math.round(H / 2) };
      var g = s("g", null, f.svg);
      var xmax = Math.floor((B / 2 - 8) / S);
      for (var i = -xmax; i <= xmax; i++) {
        s("line", { "class": "gitter", x1: X(i), y1: 6, x2: X(i), y2: H - 6 }, g);
      }
      for (var j = -3; j <= 3; j++) {
        s("line", { "class": "gitter", x1: 6, y1: Y(j), x2: B - 6, y2: Y(j) }, g);
      }
      s("line", { "class": "achse", x1: 6, y1: w.oy, x2: B - 6, y2: w.oy }, g);
      s("line", { "class": "achse", x1: w.ox, y1: 6, x2: w.ox, y2: H - 6 }, g);
      txt(g, B - 10, w.oy - 6, "Re", "klein", "end");
      txt(g, w.ox + 6, 16, "Im", "klein");
      txt(g, X(1), w.oy + 15, "1", "klein", "middle");
      txt(g, w.ox - 5, Y(1) - 6, "i", "klein", "end");

      /* Zwischenschritte blass */
      for (var k = 1; k < z.k; k++) {
        var zw = potenz(k);
        s("polygon", { "class": "figur vorher", points: punkte(TUCH, zw) }, g);
      }
      /* Ausgangsfahne */
      s("polyline", { "class": "kurve blau", points: punkte(MAST, [1, 0]) }, g);
      s("polygon", { "class": "flaeche", points: punkte(TUCH, [1, 0]) }, g);
      s("polygon", { "class": "kurve blau duenn", points: punkte(TUCH, [1, 0]) }, g);
      /* Bild */
      var fak = potenz(z.k);
      s("polyline", { "class": "kurve kupfer", points: punkte(MAST, fak) }, g);
      s("polygon", { "class": "figur", points: punkte(TUCH, fak) }, g);
      pfeil(g, w.ox, w.oy, X(fak[0]), Y(fak[1]), "kupfer duenn");
      s("circle", { "class": "punkt blau", cx: X(1), cy: w.oy, r: 3.5 }, g);
      s("circle", { "class": "punkt kupfer", cx: X(fak[0]), cy: Y(fak[1]), r: 3.5 }, g);

      markiere(knoepfe, z.wahl);
      var weiter = passt(potenz(z.k + 1));
      nochmal.disabled = !weiter;

      var hoch = z.k === 1 ? "" : String(z.k).replace(/\d/g, function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; });
      werte.schritte.textContent = "w" + hoch;
      werte.kart.textContent = zahl(fak[0], 2) + (fak[1] < -0.005 ? " − " : " + ") + zahl(Math.abs(fak[1]), 2) + "i";
      var wi = winkel(fak);
      werte.polar.textContent = zahl(betrag(fak), 2) + " · e^(i·" + zahl(wi, 0) + "°)";

      var status = FAKTOREN[z.wahl].text;
      if (z.k > 1) status += " Nach " + z.k + " Schritten: Die Längen wurden " + z.k +
        "-mal malgenommen, die Winkel " + z.k + "-mal addiert.";
      if (z.wahl === 1 && z.k === 2) status += " Zwei Vierteldrehungen ergeben −1, also i² = −1.";
      if (z.wahl === 1 && z.k === 4) status += " Vier Vierteldrehungen: wieder bei 1, also i⁴ = 1.";
      if (!weiter) status += betrag(fak) < 1 ? " Noch kleiner wäre die Fahne kaum zu erkennen." : " Ein weiterer Schritt passt nicht mehr ins Bild.";
      teil.status.textContent = status;
    }
    zeichnen();
  }

  I.modell("drehstreckung", drehstreckung);
})(window.Interaktiv);
