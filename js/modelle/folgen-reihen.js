/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/folgen-reihen.html
   =========================================================================
   Modelle: partialsummen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/folgen-reihen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere;

  /* =======================================================================
     MODELL: TEILSUMMEN-LABOR  (analysis/folgen-reihen)
     Zeigt die Partialsummen s_1 … s_N verschiedener Reihen als Punkte.
     Glieder exakt; Grenzwerte: 1, ln 2, π²/6, (ln 2)/2; harmonische Reihe
     ohne Grenzwert (s_N ≈ ln N + 0,5772).
     ======================================================================= */
  var NMAX = 200;

  function umgeordnet(n) {
    /* Blöcke 1/(2k−1), −1/(4k−2), −1/(4k) */
    var k = Math.floor((n - 1) / 3) + 1, r = (n - 1) % 3;
    return r === 0 ? 1 / (2 * k - 1) : r === 1 ? -1 / (4 * k - 2) : -1 / (4 * k);
  }

  var REIHEN = [
    { name: "½ + ¼ + ⅛ + …", glied: function (n) { return Math.pow(0.5, n); },
      grenz: 1, grenzText: "1", ymin: 0, ymax: 1.2,
      text: "Geometrische Reihe mit q = ½: Der Abstand zur 1 halbiert sich mit jedem Glied. Schon nach 10 Gliedern fehlt weniger als ein Tausendstel." },
    { name: "1 + ½ + ⅓ + …", glied: function (n) { return 1 / n; },
      grenz: null, grenzText: "keiner", ymin: 0, ymax: 6.4,
      text: "Harmonische Reihe: Die Glieder werden immer kleiner, die Teilsummen wachsen trotzdem ohne Grenze, ungefähr wie ln n + 0,58. Für die Summe 10 bräuchte man 12 367 Glieder." },
    { name: "1 + ¼ + ⅑ + …", glied: function (n) { return 1 / (n * n); },
      grenz: Math.PI * Math.PI / 6, grenzText: "π²/6", ymin: 0, ymax: 1.9,
      text: "Die Kehrwerte der Quadratzahlen: Diese Glieder fallen schnell genug, die Reihe konvergiert gegen π²/6 ≈ 1,645 (Euler)." },
    { name: "1 − ½ + ⅓ − …", glied: function (n) { return (n % 2 ? 1 : -1) / n; },
      grenz: Math.LN2, grenzText: "ln 2", ymin: 0, ymax: 1.1,
      text: "Alternierende harmonische Reihe: Die Teilsummen springen abwechselnd über und unter den Grenzwert ln 2 ≈ 0,693, die Sprünge werden immer kleiner (Leibniz)." },
    { name: "1 − ½ − ¼ + ⅓ − …", glied: umgeordnet,
      grenz: Math.LN2 / 2, grenzText: "½ ln 2", ymin: 0, ymax: 1.1,
      text: "Dieselben Glieder wie bei 1 − ½ + ⅓ − …, nur umgeordnet: auf jedes positive Glied folgen zwei negative. Der Grenzwert halbiert sich auf ½ ln 2 ≈ 0,347." }
  ];

  function partialsummen(fig) {
    var z = { wahl: 0, N: 12 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Diagramm der Teilsummen einer Reihe: waagerecht die Anzahl n der addierten Glieder, senkrecht die Teilsumme; eine gestrichelte Linie markiert den Grenzwert",
      function (b) { return begrenze(b * 0.55, 240, 340); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Reihe", "Welche Reihe soll aufsummiert werden?",
      REIHEN.map(function (r) { return r.name; }),
      function (i) { z.wahl = i; zeichnen(); });
    var nRegler = regler(teil.regler, { name: "Anzahl der Glieder n", min: 1, max: NMAX, schritt: 1, wert: z.N,
      anzeige: function (w) { return String(w); } }, function (w) { z.N = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["s", "Teilsumme"], ["g", "Grenzwert"], ["d", "Abstand"]]);
    void nRegler;

    function zeichnen() {
      var f = flaeche, B = f.b, H = f.h, R = REIHEN[z.wahl];
      f.leeren();
      var li = 44, re = 14, ob = 14, un = 30;
      /* Waagerechte Achse wächst mit n mit, damit kleine n nicht gequetscht werden */
      var nAchse = z.N <= 20 ? 20 : z.N <= 50 ? 50 : z.N <= 100 ? 100 : NMAX;
      var X = function (n) { return li + (n - 0.5) / nAchse * (B - li - re); };
      var Y = function (y) { return H - un - (y - R.ymin) / (R.ymax - R.ymin) * (H - un - ob); };
      var g = s("g", null, f.svg);
      /* Achsen und Teilung */
      s("line", { "class": "achse", x1: li, y1: H - un, x2: B - re, y2: H - un }, g);
      s("line", { "class": "achse", x1: li, y1: H - un, x2: li, y2: ob }, g);
      var teilung = { 20: [1, 5, 10, 15, 20], 50: [1, 10, 20, 30, 40, 50],
        100: [1, 25, 50, 75, 100], 200: [1, 50, 100, 150, 200] }[nAchse];
      teilung.forEach(function (n) {
        s("line", { "class": "achse", x1: X(n), y1: H - un - 3, x2: X(n), y2: H - un + 3 }, g);
        txt(g, X(n), H - un + 15, String(n), "klein", "middle");
      });
      txt(g, B - re, H - 4, "n", "klein", "end");
      var schritt = R.ymax > 3 ? 1 : 0.5;
      for (var y = 0; y <= R.ymax + 1e-9; y += schritt) {
        s("line", { "class": "gitter", x1: li, y1: Y(y), x2: B - re, y2: Y(y) }, g);
        txt(g, li - 6, Y(y) + 4, zahl(y, schritt < 1 ? 1 : 0), "klein", "end");
      }
      if (R.grenz !== null) {
        s("line", { "class": "hilfslinie kupfer", x1: li, y1: Y(R.grenz), x2: B - re, y2: Y(R.grenz) }, g);
        txt(g, B - re - 4, Y(R.grenz) - 6, R.grenzText, "kupfer klein halo", "end");
      }
      /* Teilsummen */
      var sum = 0, sN = 0;
      for (var n = 1; n <= NMAX; n++) {
        sum += R.glied(n);
        var aktiv = n <= z.N;
        if (n === z.N) sN = sum;
        if (!aktiv) continue;
        s("circle", { "class": n === z.N ? "punkt kupfer" : "punkt blau", cx: X(n), cy: Y(sum),
          r: n === z.N ? 4.5 : (nAchse > 100 ? 1.8 : nAchse > 20 ? 2.4 : 3.2) }, g);
      }
      markiere(knoepfe, z.wahl);
      werte.s.textContent = "s" + tief(z.N) + " = " + zahl(sN, 4);
      werte.g.textContent = R.grenz === null ? "keiner (wächst ohne Grenze)" :
        R.grenz === Math.round(R.grenz) ? R.grenzText : R.grenzText + " ≈ " + zahl(R.grenz, 4);
      var abstand = R.grenz === null ? null : Math.abs(sN - R.grenz);
      werte.d.textContent = abstand === null ? "nicht definiert" :
        abstand < 0.00005 ? "unter 0,0001" : zahl(abstand, 4);
      teil.status.textContent = R.text;
    }
    function tief(n) {
      return String(n).replace(/\d/g, function (c) { return "₀₁₂₃₄₅₆₇₈₉"[+c]; });
    }
    zeichnen();
  }

  I.modell("partialsummen", partialsummen);
})(window.Interaktiv);
