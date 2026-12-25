/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/dispersion.html
   =========================================================================
   Modelle: lorentz.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/dispersion.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: LORENTZ  (optik/dispersion)
     Gebundenes Elektron als gedämpfter Oszillator, alles in Einheiten von ω0:
       x(ω) ∝ 1 / (1 − w² − i g w),   w = ω/ω0, g = γ/ω0
       ñ² = 1 + P / (1 − w² − i g w), P = ωp²/ω0² = 0,09 (verdünntes Medium)
     Phasenverzug des Dipolmoments p = q x gegen das Feld: φ = atan2(g w, 1 − w²)
     (beim Elektron ist q negativ: seine Auslenkung selbst ist um π verschoben).
     Oben n(ω) und κ(ω) mit Markierung, unten E(t) und p(t) über zwei
     Perioden (beide auf gleiche Höhe normiert, es zählt die Phase).
     ======================================================================= */
  function lorentz(fig) {
    var W = [0.3, 0.9, 1.0, 1.1, 2.0];
    var W_TEXT = ["0,3 ω₀", "0,9 ω₀", "ω₀", "1,1 ω₀", "2 ω₀"];
    var G = [0.05, 0.25];
    var G_TEXT = ["schwach", "stark"];
    var P = 0.09, WMAX = 2.4;
    var z = { w: 1, g: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Brechzahl und Absorption über der Frequenz und darunter das Feld und das Dipolmoment des Atoms über der Zeit",
      function (b) { return b < 420 ? 330 : 310; }, zeichne);

    var knW = auswahl(teil.bedienung, "Frequenz ω", "Frequenz des Lichts im Vergleich zur Resonanzfrequenz",
      W_TEXT, function (i) { z.w = i; zeichne(); });
    var knG = auswahl(teil.bedienung, "Dämpfung", "Stärke der Dämpfung des Oszillators",
      G_TEXT, function (i) { z.g = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["n", "Brechzahl n"], ["k", "Absorption κ"], ["phi", "Dipol hinkt nach um"]
    ]);

    /* komplexe Wurzel aus (a + i b), Hauptzweig */
    function wurzel(a, b) {
      var r = Math.sqrt(a * a + b * b);
      var re = Math.sqrt((r + a) / 2), im = Math.sqrt(Math.max(0, (r - a) / 2));
      return [re, b < 0 ? -im : im];
    }
    function brechzahl(w, g) {
      var re = 1 - w * w, im = g * w, nn = re * re + im * im;
      /* P/(re − i im) = P (re + i im)/(re² + im²) */
      return wurzel(1 + P * re / nn, P * im / nn);
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knW, z.w); markiere(knG, z.g);
      f.leeren();
      var g = s("g", null, f.svg);
      var w = W[z.w], ga = G[z.g];

      /* ---------- oberes Diagramm: n und κ über ω ---------- */
      var li = 36, re = B - 12;
      var ob = 22, un = 158;
      function X(v) { return li + v / WMAX * (re - li); }
      var nMin = 0.4, nMax = 1.8;              // gemeinsame Skala für n und κ
      function Y(v) { return un - (Math.min(Math.max(v, nMin - 0.4), nMax) - (nMin - 0.4)) / (nMax - nMin + 0.4) * (un - ob); }
      s("line", { "class": "achse", x1: li, y1: ob - 6, x2: li, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: Y(0), x2: re, y2: Y(0) }, g);
      s("line", { "class": "hilfslinie", x1: li, y1: Y(1), x2: re, y2: Y(1) }, g);
      s("line", { "class": "hilfslinie", x1: X(1), y1: ob, x2: X(1), y2: Y(0) }, g);
      txt(g, li - 6, Y(1) + 4, "1", "klein", "end");
      txt(g, li - 6, Y(0) + 4, "0", "klein", "end");
      txt(g, X(1), Y(0) + 15, "ω₀", "klein", "middle");
      txt(g, re, Y(0) + 15, "ω", "klein", "end");
      var pn = [], pk = [], n = Math.max(300, B);
      for (var i = 0; i <= n; i++) {
        var v = 0.02 + (WMAX - 0.02) * i / n, q = brechzahl(v, ga);
        pn.push(X(v).toFixed(1) + "," + Y(q[0]).toFixed(1));
        pk.push(X(v).toFixed(1) + "," + Y(q[1]).toFixed(1));
      }
      s("polyline", { "class": "kurve kupfer", points: pk.join(" "), fill: "none", style: "stroke-width:1.6" }, g);
      s("polyline", { "class": "kurve blau", points: pn.join(" "), fill: "none", style: "stroke-width:1.8" }, g);
      var q0 = brechzahl(w, ga);
      s("line", { "class": "hilfslinie", x1: X(w), y1: ob, x2: X(w), y2: Y(0) }, g);
      s("circle", { "class": "punkt blau", cx: X(w), cy: Y(q0[0]), r: 4.5 }, g);
      s("circle", { "class": "punkt kupfer", cx: X(w), cy: Y(q0[1]), r: 4.5 }, g);
      txt(g, li + 6, ob + 2, "Brechzahl n", "klein blau", "start");
      txt(g, li + 6, ob + 16, "Absorption κ", "klein kupfer", "start");

      /* ---------- unteres Diagramm: E(t) und x(t) ---------- */
      var ob2 = un + 40, un2 = H - 16, mi2 = (ob2 + un2) / 2, amp = (un2 - ob2) / 2 - 4;
      s("line", { "class": "achse", x1: li, y1: mi2, x2: re, y2: mi2 }, g);
      txt(g, re, mi2 + 15, "t", "klein", "end");
      var phi = Math.atan2(ga * w, 1 - w * w);           // 0 … π
      var pe = [], px = [], m = Math.max(240, B);
      for (i = 0; i <= m; i++) {
        var t = 4 * Math.PI * i / m, xx = li + (re - li) * i / m;
        pe.push(xx.toFixed(1) + "," + (mi2 - amp * Math.cos(t)).toFixed(1));
        px.push(xx.toFixed(1) + "," + (mi2 - amp * 0.8 * Math.cos(t - phi)).toFixed(1));
      }
      s("polyline", { "class": "kurve", points: pe.join(" "), fill: "none", style: "stroke-width:1.3;stroke-dasharray:5 4" }, g);
      s("polyline", { "class": "kurve blau", points: px.join(" "), fill: "none", style: "stroke-width:1.8" }, g);
      txt(g, li, ob2 - 12, "Feld E (gestrichelt) und Dipolmoment p des Atoms (blau)", "klein", "start");

      /* ---------- Werte und Satz ---------- */
      werte.n.textContent = zahl(q0[0], 3);
      werte.k.textContent = zahl(q0[1], 3);
      var grad = phi * 180 / Math.PI;
      werte.phi.textContent = zahl(grad, 0) + "°";
      var A = 1 / Math.sqrt((1 - w * w) * (1 - w * w) + ga * ga * w * w);
      var satz;
      if (w < 0.5) satz = "Weit unter der Resonanz folgt der atomare Dipol dem Feld fast im Takt. Die schwingenden Dipole strahlen eine Welle ab, die der einfallenden etwas nachhinkt: Das Licht wird gebremst, n ist größer als 1, und es wird kaum etwas absorbiert. So ist es bei Glas im Sichtbaren.";
      else if (w < 0.99) satz = "Knapp unter der Resonanz schwingt der Dipol " + zahl(A, 0) + "-mal so stark wie bei ganz tiefen Frequenzen und hinkt um " + zahl(grad, 0) + "° nach. " + (z.g === 0 ? "n ist schon deutlich größer als 1 und steigt zur Resonanz hin weiter" : "n ist deutlich größer als 1 und hat sein Maximum gerade schon überschritten") + ", die Absorption setzt ein.";
      else if (w < 1.01) satz = "Genau auf der Resonanz hinkt der Dipol um 90° nach. Das Feld schiebt die Elektronen dann immer in Bewegungsrichtung und steckt ständig Energie hinein: Die Absorption ist maximal, und der Realteil von χ ist null. n liegt hier zwischen seinem Maximum knapp unter und seinem Minimum knapp über der Resonanz.";
      else if (w < 1.5) satz = (z.g === 0 ? "Knapp über der Resonanz schwingt der Dipol schon fast gegen das Feld (" + zahl(grad, 0) + "° Verzug)." :
        "Knapp über der Resonanz hinkt der Dipol schon um " + zahl(grad, 0) + "° nach, also deutlich mehr als eine Viertelperiode.") + " n liegt unter 1, und die Absorption ist noch deutlich.";
      else satz = "Weit über der Resonanz kommen die trägen Elektronen nicht mehr mit, der Dipol schwingt gegenphasig. Die abgestrahlte Welle schiebt die Phase vor: n ist etwas kleiner als 1. So verhalten sich Gläser für Röntgenlicht.";
      if (z.g === 1 && w > 0.8 && w < 1.2) satz += " Mit starker Dämpfung sind die Ausschläge von n und κ kleiner, aber breiter.";
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("lorentz", lorentz);
})(window.Interaktiv);
