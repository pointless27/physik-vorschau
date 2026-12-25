/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/separation.html
   =========================================================================
   Modelle: fouriersynthese.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/separation.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere,
      linienzug = I.linienzug;

  /* =======================================================================
     MODELL: FOURIERSYNTHESE  (pdgl/separation)
     Teilsummen S_N = Σ_{n ≤ N} b_n sin(n·k·x) einer Sinusreihe.
     Fall 0, Saite Mitte:  Dreieck auf [0, 1], Spitze 1 bei ½,
                           b_n = 8 sin(nπ/2)/(n²π²), Basis sin(nπx).
     Fall 1, Saite L/5:    Dreieck mit Spitze 1 bei p = 0,2,
                           b_n = 2 sin(nπp)/(n²π² p(1 − p)).
     Fall 2, Rechteck:     −1 auf (−π, 0), +1 auf (0, π),
                           b_n = 4/(nπ) für ungerade n, Basis sin(nx).
     Fall 3, Sägezahn:     x/π auf (−π, π), b_n = 2(−1)^(n+1)/(nπ).
     N ist die Zahl der Glieder (n = 1 … N, auch die mit b_n = 0).
     Unten Balken |b_n|/|b_1| für n = 1 … 30, n ≤ N blau, sonst grau.
     ======================================================================= */
  function fouriersynthese(fig) {
    var FAELLE = ["Saite, Mitte", "Saite, L/5", "Rechteck", "Sägezahn"];
    var NMAX = 40, NBALKEN = 30, P = 0.2;
    var z = { fall: 0, N: 3 };
    var teil = geruest(fig);

    function koeff(n) {
      var PI = Math.PI;
      if (z.fall === 0) return 8 * Math.sin(n * PI / 2) / (n * n * PI * PI);
      if (z.fall === 1) return 2 * Math.sin(n * PI * P) / (n * n * PI * PI * P * (1 - P));
      if (z.fall === 2) return n % 2 ? 4 / (n * PI) : 0;
      return 2 * (n % 2 ? 1 : -1) / (n * PI);
    }
    function saite() { return z.fall <= 1; }
    function bereich() { return saite() ? [0, 1] : [-Math.PI, Math.PI]; }
    function welle(n, x) { return Math.sin(n * (saite() ? Math.PI : 1) * x); }
    function funktion(x) {
      if (z.fall === 0) return x < 0.5 ? 2 * x : 2 * (1 - x);
      if (z.fall === 1) return x < P ? x / P : (1 - x) / (1 - P);
      if (z.fall === 2) return x < 0 ? -1 : 1;
      return x / Math.PI;
    }
    function summe(x) {
      var u = 0;
      for (var n = 1; n <= z.N; n++) u += koeff(n) * welle(n, x);
      return u;
    }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Eine Funktion und die Summe der ersten Glieder ihrer Fourierreihe, darunter die Größe der Fourierkoeffizienten als Balken",
      function (b) { return Math.round(begrenze(b * 0.6, 280, 360)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Form", "Funktion, die zerlegt wird",
      FAELLE, function (i) { z.fall = i; zeichne(); });
    var rN = regler(teil.regler, {
      name: "Zahl der Glieder N", min: 1, max: NMAX, schritt: 1, wert: z.N,
      anzeige: function (v) { return String(v); }
    }, function (v) { z.N = v; zeichne(); });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.fall);
      f.leeren();
      var gr = s("g", null, f.svg);
      var br = bereich(), lo = br[0], hi = br[1];
      var links = 30, rechts = B - 14;
      var X = function (x) { return links + (x - lo) / (hi - lo) * (rechts - links); };
      // oberer Teil: Kurven
      var hO = H * 0.62, umin = saite() ? -0.25 : -1.3, umax = saite() ? 1.2 : 1.3;
      var Y = function (u) { return 10 + (umax - u) / (umax - umin) * (hO - 20); };
      s("line", { "class": "achse", x1: links, y1: Y(0), x2: rechts, y2: Y(0) }, gr);
      if (!saite()) s("line", { "class": "hilfslinie", x1: X(0), y1: Y(umax), x2: X(0), y2: Y(umin) }, gr);
      txt(gr, links - 6, Y(1) + 4, "1", "klein", "end");
      s("line", { "class": "hilfslinie", x1: links, y1: Y(1), x2: rechts, y2: Y(1) }, gr);
      if (saite()) {
        txt(gr, X(0), Y(0) + 16, "0", "klein", "middle");
        txt(gr, X(1), Y(0) + 16, "L", "klein", "middle");
      } else {
        txt(gr, X(-Math.PI), Y(umin) + 4, "−π", "klein", "start");
        txt(gr, X(Math.PI), Y(umin) + 4, "π", "klein", "end");
      }

      var pf = [], ps = [], n = 500, i, x, smax = -1e9;
      if (z.fall === 2) pf = [[X(lo), Y(-1)], [X(0), Y(-1)], [X(0), Y(1)], [X(hi), Y(1)]];
      else if (z.fall === 3) pf = [[X(lo), Y(-1)], [X(hi), Y(1)]];
      for (i = 0; i <= n; i++) {
        x = lo + (hi - lo) * i / n;
        if (z.fall <= 1) pf.push([X(x), Y(funktion(x))]);
        var w = summe(x);
        ps.push([X(x), Y(w)]);
        if (w > smax) smax = w;
      }
      // Rechteck: erstes Maximum genau bei x = π/(2m), m = Zahl der ungeraden Glieder
      // (das Raster verfehlt die schmale Spitze sonst)
      if (z.fall === 2) smax = summe(Math.PI / (2 * Math.ceil(z.N / 2)));
      s("polyline", { "class": "figur vorher", points: linienzug(pf) }, gr);
      s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(ps) }, gr);

      // unterer Teil: Balken |b_n| / |b_1|
      var y0 = H - 18, hU = H - hO - 34, b1 = Math.abs(koeff(1));
      var spalte = (rechts - links) / NBALKEN;
      s("line", { "class": "achse", x1: links, y1: y0, x2: rechts, y2: y0 }, gr);
      for (var k = 1; k <= NBALKEN; k++) {
        var hoch = Math.abs(koeff(k)) / b1 * hU;
        if (hoch > 0.4) {
          s("rect", { "class": "balken" + (k <= z.N ? "" : " grau"),
            x: (links + (k - 1) * spalte + spalte * 0.18).toFixed(1), y: (y0 - hoch).toFixed(1),
            width: (spalte * 0.64).toFixed(1), height: hoch.toFixed(1) }, gr);
        }
        if (k === 1 || k % 5 === 0) txt(gr, links + (k - 0.5) * spalte, y0 + 13, String(k), "klein", "middle");
      }
      txt(gr, links, y0 - hU - 4, "Anteile, relativ zur Grundschwingung", "klein");

      var satz = "N = " + z.N + ". ";
      if (z.fall === 0) satz += "Knick, aber kein Sprung: Die Anteile fallen wie 1/n², nur ungerade n. Größte Abweichung vom Dreieck: " + zahl(abw(), 3) + ".";
      else if (z.fall === 1) satz += "Nahe am Ende gezupft: mehr hohe Anteile, n = 5, 10, 15 … fehlen ganz. Größte Abweichung: " + zahl(abw(), 3) + ".";
      else if (z.fall === 2) satz += "Sprünge: Die Anteile fallen nur wie 1/n. Höchster Wert der Teilsumme " + zahl(smax, 3) + " statt 1 (Gibbs-Überschwingen).";
      else satz += "Ein Sprung bei ±π: Die Anteile fallen wie 1/n. Bei ±π trifft die Reihe die Mitte des Sprungs, null.";
      teil.status.textContent = satz;
    }

    function abw() {
      var m = 0, br = bereich();
      for (var i = 0; i <= 400; i++) {
        var x = br[0] + (br[1] - br[0]) * i / 400;
        m = Math.max(m, Math.abs(summe(x) - funktion(x)));
      }
      return m;
    }

    zeichne();
  }

  I.modell("fouriersynthese", fouriersynthese);
})(window.Interaktiv);
