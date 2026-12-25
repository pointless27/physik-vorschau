/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/mehrfachintegrale.html
   =========================================================================
   Modelle: kacheln.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/mehrfachintegrale.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, auswahl = I.auswahl,
      markiere = I.markiere, werteLeiste = I.werteLeiste, geruest = I.geruest;

  /* =======================================================================
     MODELL: KACHELN  (analysis/mehrfachintegrale)
     Integral von f(x, y) = exp(−(x² + y²)) über die Kreisscheibe mit
     Radius R = 2, exakt π(1 − e⁻⁴) = 3,0841 (Verstehen und Vertiefung).
     Drei Zerlegungen, je Mittelpunktsregel:
       kartesisch:  Quadrate der Seite h = R/n im Quadrat [−R, R]²; eine
                    Kachel zählt, wenn ihr Mittelpunkt in der Scheibe liegt.
       polar mit r: n Ringe der Breite Δr = R/n, je 4n Sektoren
                    (Δφ = 2π/4n); Kachelfläche r·Δr·Δφ (r in der Mitte).
       polar ohne r: dieselben Kacheln, aber jede mit Δr·Δφ gezählt
                    (der vergessene Faktor r); Summe → 2π·∫₀² e^(−r²) dr
                    = 5,5423.
     Füllung ∝ f (fill-opacity). Rot umrandet: eine innere und eine äußere
     Polarkachel desselben Winkels, damit man die Flächen vergleicht.
     ======================================================================= */
  var R = 2;
  var EXAKT = Math.PI * (1 - Math.exp(-4));
  var NAMEN = ["kartesisch", "polar mit r", "polar ohne r"];

  function kacheln(fig) {
    var z = { art: 1, n: 6 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Kreisscheibe mit Radius 2, zerlegt in kleine Kacheln, entweder Quadrate oder Ringstücke der Polarkoordinaten; jede Kachel ist umso kräftiger gefärbt, je größer die Funktion e hoch minus r Quadrat dort ist",
      function (b) { return Math.min(b, 380); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Kacheln", "Art der Zerlegung wählen", NAMEN, function (i) {
      z.art = i; markiere(knoepfe, i); zeichnen();
    });
    markiere(knoepfe, z.art);
    regler(teil.regler, { name: "Feinheit n", min: 2, max: 24, schritt: 1, wert: z.n,
      anzeige: function (v) { return zahl(v, 0); } }, function (v) { z.n = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["zahl", "Zahl der Kacheln"],
      ["summe", "Summe f · Fläche"], ["exakt", "exakter Wert"], ["fehler", "Abweichung"]]);

    function sektor(g, X, Y, r1, r2, p1, p2, klasse, deckung) {
      var c1 = Math.cos(p1), s1 = Math.sin(p1), c2 = Math.cos(p2), s2 = Math.sin(p2);
      var d = "M" + X(r1 * c1) + " " + Y(r1 * s1) +
        "L" + X(r2 * c1) + " " + Y(r2 * s1) +
        "A" + (X(r2) - X(0)) + " " + (X(r2) - X(0)) + " 0 0 0 " + X(r2 * c2) + " " + Y(r2 * s2) +
        "L" + X(r1 * c2) + " " + Y(r1 * s2);
      if (r1 > 0) d += "A" + (X(r1) - X(0)) + " " + (X(r1) - X(0)) + " 0 0 1 " + X(r1 * c1) + " " + Y(r1 * s1);
      d += "Z";
      var a = { "class": klasse, d: d };
      if (deckung !== undefined) a.style = "fill-opacity:" + deckung;
      return s("path", a, g);
    }

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var S = (H - 24) / (2 * R);
      var ox = B / 2, oy = H / 2;
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }
      var g = s("g", null, Fl.svg);
      var n = z.n, summe = 0, anzahl = 0, i, j;

      if (z.art === 0) {
        var hk = R / n;
        for (i = 0; i < 2 * n; i++) {
          for (j = 0; j < 2 * n; j++) {
            var mx = -R + (i + 0.5) * hk, my = -R + (j + 0.5) * hk;
            var rr = mx * mx + my * my;
            if (rr > R * R) continue;
            var f = Math.exp(-rr);
            summe += f * hk * hk; anzahl++;
            s("rect", { "class": "flaeche", x: X(mx - hk / 2), y: Y(my + hk / 2),
              width: Math.round(hk * S * 10) / 10, height: Math.round(hk * S * 10) / 10,
              style: "fill-opacity:" + (0.06 + 0.8 * f).toFixed(2) }, g);
            s("rect", { "class": "gitter bild", fill: "none", x: X(mx - hk / 2), y: Y(my + hk / 2),
              width: Math.round(hk * S * 10) / 10, height: Math.round(hk * S * 10) / 10 }, g);
          }
        }
      } else {
        var dr = R / n, m = 4 * n, dp = 2 * Math.PI / m;
        for (i = 0; i < n; i++) {
          var r = (i + 0.5) * dr, fr = Math.exp(-r * r);
          for (j = 0; j < m; j++) {
            summe += fr * (z.art === 1 ? r : 1) * dr * dp; anzahl++;
            sektor(g, X, Y, i * dr, (i + 1) * dr, j * dp, (j + 1) * dp, "flaeche", (0.06 + 0.8 * fr).toFixed(2));
          }
        }
        for (i = 1; i <= n; i++) {
          s("circle", { "class": "gitter bild", fill: "none", cx: X(0), cy: Y(0), r: Math.round(i * dr * S * 10) / 10 }, g);
        }
        for (j = 0; j < m; j++) {
          s("line", { "class": "gitter bild", x1: X(0), y1: Y(0),
            x2: X(R * Math.cos(j * dp)), y2: Y(R * Math.sin(j * dp)) }, g);
        }
        /* innere und äußere Kachel desselben Winkels */
        var j0 = Math.round(m / 8);
        sektor(g, X, Y, 0, dr, j0 * dp, (j0 + 1) * dp, "kurve kupfer duenn");
        sektor(g, X, Y, (n - 1) * dr, R, j0 * dp, (j0 + 1) * dp, "kurve kupfer duenn");
      }
      /* Rand der Scheibe */
      s("circle", { "class": "kurve duenn", fill: "none", cx: X(0), cy: Y(0), r: Math.round(R * S * 10) / 10 }, g);
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 2 }, g);
      txt(g, X(R) + 6, Y(0) + 4, "R = 2", "klein");

      var fehler = (summe - EXAKT) / EXAKT * 100;
      werte.zahl.textContent = zahl(anzahl, 0);
      werte.summe.textContent = zahl(summe, 4);
      werte.exakt.textContent = zahl(EXAKT, 4);
      werte.fehler.textContent = (fehler >= 0 ? "+" : "−") + zahl(Math.abs(fehler), Math.abs(fehler) < 1 ? 2 : 1) + " %";

      var st;
      if (z.art === 0) {
        st = "Quadrate passen nicht an den runden Rand: Am Rand zählen ganze Kacheln mit oder fehlen. Der Fehler schwankt deshalb unregelmäßig mit n. Er bleibt hier trotzdem unter 1 %, weil die Funktion am Rand fast null ist.";
      } else if (z.art === 1) {
        st = "Die Ringstücke füllen die Scheibe genau aus. Die rot umrandete äußere Kachel ist " +
          zahl((n - 0.5) / 0.5, 0) + "-mal so groß wie die innere, denn ihre Fläche ist r · Δr · Δφ. Mit diesem Faktor r kommt die Summe dem exakten Wert rasch nahe.";
      } else {
        st = "Hier zählt jede Kachel mit Δr · Δφ, als wären alle gleich groß. Dann wiegt die Mitte zu viel, und auch bei feinster Zerlegung kommt " +
          "2π · ∫ e^(−r²) dr ≈ 5,54 heraus statt 3,08. Der Faktor r ist keine Feinheit, ohne ihn ist das Ergebnis falsch.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("kacheln", kacheln);
})(window.Interaktiv);
