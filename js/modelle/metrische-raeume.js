/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/metrische-raeume.html
   =========================================================================
   Modelle: abstandsmass.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/metrische-raeume.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: ABSTANDSMASS  (analysis/metrische-raeume)
     Rechteckschwingung f(x) = sign(sin x) auf (−π, π) und ihre
     Fourier-Teilsumme S_N(x) = (4/π) Σ_{k ungerade ≤ N} sin(kx)/k mit K
     Gliedern (N = 2K − 1).
     Mittlere quadratische Abweichung (normierte 2-Norm, Parseval):
       ‖f − S_N‖ = sqrt(1 − (8/π²) Σ_{k ungerade ≤ N} 1/k²).
     Größte Abweichung (Supremumsnorm): numerisch auf einem Gitter, das bis
     dicht an die Sprünge reicht; direkt neben x = 0 ist f = 1 und S_N ≈ 0,
     das Supremum ist also für jedes N gleich 1.
     Abseits der Sprünge: Maximum von |f − S_N| auf 0,3 ≤ |x| ≤ π − 0,3.
     ======================================================================= */
  function S(K, x) {
    var w = 0;
    for (var j = 1; j <= K; j++) { var k = 2 * j - 1; w += Math.sin(k * x) / k; }
    return 4 / Math.PI * w;
  }
  function f(x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); }

  function abstandsmass(fig) {
    var z = { K: 3 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Rechteckschwingung in Blau und ihre Näherung aus Sinusschwingungen in Rot; rot getönt die Abweichung zwischen beiden",
      function (b) { return begrenze(b * 0.48, 220, 320); }, zeichnen);
    regler(teil.regler, { name: "Zahl der Sinusglieder", min: 1, max: 40, schritt: 1, wert: z.K,
      anzeige: function (v) { return String(v); } }, function (v) { z.K = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["mittel", "Mittlere quadratische Abweichung"],
      ["sup", "Größte Abweichung"], ["abseits", "Größte Abweichung mit Abstand 0,3 zu den Sprüngen"]]);

    function zeichnen() {
      var F = flaeche, B = F.b, H = F.h, K = z.K, PI = Math.PI;
      F.leeren();
      var L = 14, R = B - 14, O = 14, U = H - 22;
      var xa = -PI, xb = PI, ya = -1.45, yb = 1.45;
      function X(x) { return L + (x - xa) / (xb - xa) * (R - L); }
      function Y(y) { return U - (y - ya) / (yb - ya) * (U - O); }
      var g = s("g", null, F.svg);

      /* Abtasten: gleichmäßig plus dichter an den Sprüngen */
      var n = 4 * K * Math.ceil(225 / K), xs = [];   /* trifft alle Extremstellen jπ/(2K) */
      for (var i = 0; i <= n; i++) xs.push(xa + (xb - xa) * i / n);
      var feine = [1e-6, 1e-4, 1e-3, 3e-3, 0.01, 0.3];
      feine.forEach(function (d) { xs.push(d, -d, PI - d, -PI + d); });
      xs.sort(function (a, b) { return a - b; });
      var sN = xs.map(function (x) { return S(K, x); });

      /* Abweichung als getönte Fläche: je Halbperiode ein Polygon */
      [[xa, 0], [0, xb]].forEach(function (hb) {
        var oben = [], unten = [];
        xs.forEach(function (x, j) {
          if (x <= hb[0] || x >= hb[1]) return;
          oben.push([X(x), Y(f(x))]);
          unten.push([X(x), Y(sN[j])]);
        });
        unten.reverse();
        s("polygon", { "class": "flaeche kupfer", points: linienzug(oben.concat(unten)) }, g);
      });

      /* Achsen */
      s("line", { "class": "achse", x1: L, y1: Y(0), x2: R, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: U + 4, x2: X(0), y2: O }, g);
      [[-PI, "−π"], [-PI / 2, "−π/2"], [PI / 2, "π/2"], [PI, "π"]].forEach(function (t) {
        s("line", { "class": "achse", x1: X(t[0]), y1: Y(0) - 3, x2: X(t[0]), y2: Y(0) + 3 }, g);
        txt(g, X(t[0]) + (t[0] === PI ? -2 : t[0] === -PI ? 2 : 0), Y(0) + (t[0] === -PI ? -7 : 15), t[1], "klein",
          t[0] === PI ? "end" : t[0] === -PI ? "start" : "middle");
      });
      [1, -1].forEach(function (v) {
        s("line", { "class": "achse", x1: X(0) - 3, y1: Y(v), x2: X(0) + 3, y2: Y(v) }, g);
        txt(g, X(0) + (v > 0 ? -6 : 6), Y(v) + 4, v > 0 ? "1" : "−1", "klein", v > 0 ? "end" : "start");
      });

      /* Rechteck (blau, mit senkrechten Sprüngen gezeichnet) und Teilsumme (rot) */
      s("polyline", { "class": "kurve blau", points: linienzug([[X(xa), Y(-1)], [X(0), Y(-1)], [X(0), Y(1)], [X(xb), Y(1)]]) }, g);
      s("polyline", { "class": "kurve kupfer", points: linienzug(xs.map(function (x, j) { return [X(x), Y(sN[j])]; })) }, g);
      txt(g, L + 4, O + 12, "Rechteck", "blau klein halo");
      txt(g, L + 4, O + 28, "Summe aus " + K + (K === 1 ? " Sinus" : " Sinusgliedern"), "kupfer klein halo");

      /* Kennzahlen */
      var summe = 0;
      for (var j = 1; j <= K; j++) summe += 1 / ((2 * j - 1) * (2 * j - 1));
      var mittel = Math.sqrt(Math.max(0, 1 - 8 / (PI * PI) * summe));
      var sup = 0, abseits = 0, maxS = 0;
      xs.forEach(function (x, j) {
        if (x === 0 || Math.abs(x) >= PI) return;
        var d = Math.abs(f(x) - sN[j]);
        if (d > sup) sup = d;
        if (Math.abs(x) >= 0.3 && Math.abs(x) <= PI - 0.3 && d > abseits) abseits = d;
        if (sN[j] > maxS) maxS = sN[j];
      });
      werte.mittel.textContent = zahl(mittel, 3);
      werte.sup.textContent = zahl(sup, 2);
      werte.abseits.textContent = zahl(abseits, 3);

      var st = "Im Mittel wird die Abweichung mit jedem Glied kleiner: Im Sinne der mittleren quadratischen Abweichung konvergiert die Summe gegen das Rechteck. " +
        "Die größte Abweichung bleibt dagegen bei 1, denn direkt neben jedem Sprung steht die Summe noch bei null.";
      if (K >= 3) st += " Außerdem schießt die Summe neben dem Sprung bis " + zahl(maxS, 2) +
        " hinaus, und dieser Überschwinger (rund 9 % der Sprunghöhe) verschwindet nie, er rückt nur näher an den Sprung.";
      else st += " Erhöhe die Zahl der Glieder.";
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("abstandsmass", abstandsmass);
})(window.Interaktiv);
