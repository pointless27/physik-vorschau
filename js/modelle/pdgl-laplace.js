/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/pdgl-laplace.html
   =========================================================================
   Modelle: relaxation.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/pdgl-laplace.js"></script>
   Bausteine (zeichenflaeche, auswahl, knopf, abspieler …) kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I); Liste in
   _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, knopf = I.knopf,
      abspieler = I.abspieler, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere;

  
  function relaxation(fig) {
    var FAELLE = ["heiße Kante", "Kondensator", "Ladung im Kasten"];
    var VERFAHREN = ["Jacobi", "Überrelaxation"];
    var N = 40, M = N + 1;
    var OMEGA = 2 / (1 + Math.sin(Math.PI / N));
    var SMAX = 3000, START = 25;      // Startbild nach 25 Schritten
    var z = { fall: 0, verf: 0, schritt: 0 };
    var u, fest, quelle, ende, stufen;
    var teil = geruest(fig);

    function ix(i, j) { return j * M + i; }

    function aufbau() {
      u = new Float64Array(M * M);
      fest = new Uint8Array(M * M);
      quelle = new Float64Array(M * M);
      var i, j;
      for (i = 0; i < M; i++) {
        fest[ix(i, 0)] = fest[ix(i, N)] = fest[ix(0, i)] = fest[ix(N, i)] = 1;
      }
      if (z.fall === 0) {
        for (i = 1; i < N; i++) u[ix(i, N)] = 1;
      } else if (z.fall === 1) {
        for (i = 12; i <= 28; i++) {
          u[ix(i, 26)] = 1; fest[ix(i, 26)] = 1;
          u[ix(i, 14)] = -1; fest[ix(i, 14)] = 1;
        }
      } else {
        quelle[ix(N / 2, N / 2)] = 1;
      }
      z.schritt = 0;
    }

    function schrittJacobi(feld) {
      var neu = new Float64Array(feld), i, j, k, max = 0;
      for (j = 1; j < N; j++) for (i = 1; i < N; i++) {
        k = ix(i, j);
        if (fest[k]) continue;
        neu[k] = 0.25 * (feld[k - 1] + feld[k + 1] + feld[k - M] + feld[k + M] + quelle[k]);
        max = Math.max(max, Math.abs(neu[k] - feld[k]));
      }
      feld.set(neu);
      return max;
    }
    function schrittSOR(feld) {
      var i, j, k, gs, d, max = 0;
      for (j = 1; j < N; j++) for (i = 1; i < N; i++) {
        k = ix(i, j);
        if (fest[k]) continue;
        gs = 0.25 * (feld[k - 1] + feld[k + 1] + feld[k - M] + feld[k + M] + quelle[k]);
        d = OMEGA * (gs - feld[k]);
        feld[k] += d;
        max = Math.max(max, Math.abs(d));
      }
      return max;
    }

    function endzustand() {
      var e = new Float64Array(u), n = 0;
      while (schrittSOR(e) > 1e-12 && n < 5000) n++;
      ende = e;
      // Höhenlinien
      if (z.fall === 0) stufen = [0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
      else if (z.fall === 1) stufen = [-0.8, -0.6, -0.4, -0.2, -0.05, 0.05, 0.2, 0.4, 0.6, 0.8];
      else {
        var m = ende[ix(N / 2, N / 2)];
        stufen = [0.04, 0.08, 0.15, 0.25, 0.4, 0.6].map(function (q) { return q * m; });
      }
    }

    function neuStart() { ab.stopp(); aufbau(); endzustand(); rechneBis(START); zeichne(); }

    function rechneBis(ziel) {
      ziel = Math.floor(ziel);
      if (ziel < z.schritt) aufbau();
      while (z.schritt < ziel) {
        if (z.verf === 0) schrittJacobi(u); else schrittSOR(u);
        z.schritt++;
      }
    }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Linien gleichen Werts einer Lösung der Laplace- bzw. Poisson-Gleichung auf einem quadratischen Gitter während der Relaxation",
      function (b) { return Math.round(begrenze(b * 0.62, 240, 380)); }, zeichne);

    var kFall = auswahl(teil.bedienung, "Anordnung", "Randwerte bzw. Quelle im Kasten",
      FAELLE, function (i) { z.fall = i; neuStart(); });
    var kVerf = auswahl(teil.bedienung, "Verfahren", "Iterationsverfahren",
      VERFAHREN, function (i) { z.verf = i; neuStart(); });
    knopf(teil.knoepfe, "+1 Schritt", null, function () {
      ab.stopp(); rechneBis(z.schritt + 1); zeichne();
    });
    knopf(teil.knoepfe, "+10 Schritte", null, function () {
      ab.stopp(); rechneBis(z.schritt + 10); zeichne();
    });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    knopf(teil.knoepfe, "Zurück auf null", null, function () {
      ab.stopp(); aufbau(); zeichne();
    });
    var ab = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 120,
      hole: function () { return z.schritt >= SMAX ? 0 : z.schritt; },
      setze: function (t) { rechneBis(t); zeichne(); },
      ende: function () { return SMAX; }
    });

    /* Marching Squares für eine Stufe c: Liste von Strecken */
    function hoehenlinie(c) {
      var seg = [], i, j;
      function p(k1, k2, x1, y1, x2, y2) {
        var a = u[k1], b = u[k2], t = (c - a) / (b - a);
        return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
      }
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var k00 = ix(i, j), k10 = ix(i + 1, j), k11 = ix(i + 1, j + 1), k01 = ix(i, j + 1);
        var pts = [];
        if ((u[k00] - c) * (u[k10] - c) < 0) pts.push(p(k00, k10, i, j, i + 1, j));
        if ((u[k10] - c) * (u[k11] - c) < 0) pts.push(p(k10, k11, i + 1, j, i + 1, j + 1));
        if ((u[k11] - c) * (u[k01] - c) < 0) pts.push(p(k11, k01, i + 1, j + 1, i, j + 1));
        if ((u[k01] - c) * (u[k00] - c) < 0) pts.push(p(k01, k00, i, j + 1, i, j));
        if (pts.length === 2) seg.push(pts);
        else if (pts.length === 4) { seg.push([pts[0], pts[1]]); seg.push([pts[2], pts[3]]); }
      }
      return seg;
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(kFall, z.fall);
      markiere(kVerf, z.verf);
      f.leeren();
      var gr = s("g", null, f.svg);
      var seite = Math.min(B - 24, H - 24), x0 = (B - seite) / 2, y0 = (H - seite) / 2;
      var X = function (i) { return x0 + i / N * seite; };
      var Y = function (j) { return y0 + seite - j / N * seite; };

      s("rect", { "class": "hilfslinie", x: x0, y: y0, width: seite, height: seite, fill: "none" }, gr);
      if (z.fall === 0) {
        s("line", { "class": "kurve kupfer", x1: X(0), y1: Y(N), x2: X(N), y2: Y(N) }, gr);
      }

      stufen.forEach(function (c) {
        var d = "";
        hoehenlinie(c).forEach(function (sg) {
          d += "M" + X(sg[0][0]).toFixed(1) + " " + Y(sg[0][1]).toFixed(1) +
               "L" + X(sg[1][0]).toFixed(1) + " " + Y(sg[1][1]).toFixed(1);
        });
        if (d) s("path", { "class": "kurve " + (c > 0 ? "blau" : "kupfer"), fill: "none", d: d }, gr);
      });

      if (z.fall === 1) {
        s("rect", { "class": "punkt", x: X(12), y: Y(26) - 2, width: X(28) - X(12), height: 4 }, gr);
        s("rect", { "class": "punkt", x: X(12), y: Y(14) - 2, width: X(28) - X(12), height: 4 }, gr);
        txt(gr, X(29), Y(26) + 4, "+1", "klein halo");
        txt(gr, X(29), Y(14) + 4, "−1", "klein halo");
      }
      if (z.fall === 2) {
        s("circle", { "class": "punkt kupfer", cx: X(N / 2), cy: Y(N / 2), r: 4 }, gr);
      }

      var fehler = 0, k;
      for (k = 0; k < M * M; k++) fehler = Math.max(fehler, Math.abs(u[k] - ende[k]));
      var mitte = u[ix(N / 2, N / 2)];
      var satz = "Schritt " + z.schritt + " (" + VERFAHREN[z.verf] + "). Größter Abstand zum Endzustand: " +
        (fehler < 1e-4 ? "unter 0,0001" : zahl(fehler, 4)) + ".";
      if (z.fall === 0) satz += " Wert in der Mitte " + zahl(mitte, 4) + " (Endzustand " + zahl(ende[ix(N / 2, N / 2)], 4) + ", genau ¼ nach der Symmetrie der vier Kanten).";
      if (z.fall === 2) satz += " Die Linien sind Bruchteile des Endwerts in der Mitte; anfangs wächst nur die Umgebung der Ladung.";
      if (z.fall === 1) satz += " Im Endzustand ist das Feld zwischen den Platten fast homogen, außen greift es in den Kasten.";
      teil.status.textContent = satz;
    }

    aufbau();
    endzustand();
    rechneBis(START);
    zeichne();
  }

  I.modell("relaxation", relaxation);
})(window.Interaktiv);
