/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/ableitung.html
   =========================================================================
   Modelle: sekante.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/ableitung.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: SEKANTE  (analysis/ableitung)
     Sekante durch (x0, f(x0)) und (x0 + h, f(x0 + h)) mit Steigung
     (f(x0 + h) − f(x0)) / h; Tangente mit Steigung f'(x0), falls sie
     existiert. Fallweg s(t) = ½ g t² mit g = 9,81 m/s².
     ======================================================================= */
  var G = 9.81;
  var FUNKTIONEN = [
    { name: "Fallweg", f: function (x) { return 0.5 * G * x * x; },
      ab: function (x) { return G * x; }, dmin: 0,
      xa: -0.15, xb: 3.1, ya: -2.6, yb: 46, xn: "t", yn: "s", einheit: " m/s", x0: 1 },
    { name: "Knick", f: function (x) { return Math.abs(x - 1); },
      ab: function (x) { return x === 1 ? null : (x > 1 ? 1 : -1); }, dmin: -Infinity,
      xa: -0.15, xb: 3.1, ya: -0.4, yb: 2.2, xn: "x", yn: "f", einheit: "", x0: 1 },
    { name: "Wurzel", f: function (x) { return Math.sqrt(x); },
      ab: function (x) { return x === 0 ? null : 0.5 / Math.sqrt(x); }, dmin: 0,
      xa: -0.15, xb: 3.1, ya: -0.3, yb: 1.9, xn: "x", yn: "f", einheit: "", x0: 0 }
  ];

  function sekante(fig) {
    var z = { wahl: 0, x0: 1, h: 0.5 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Graph einer Funktion mit einer grauen Sekante durch zwei Punkte und, falls vorhanden, der roten gestrichelten Tangente im ersten Punkt",
      function (b) { return begrenze(b * 0.58, 250, 360); }, zeichnen);

    var knoepfe = auswahl(teil.bedienung, "Funktion", "Welche Funktion soll abgeleitet werden?",
      FUNKTIONEN.map(function (f) { return f.name; }),
      function (i) { z.wahl = i; z.x0 = FUNKTIONEN[i].x0; rx.setze(z.x0); zeichnen(); });
    var rx = regler(teil.regler, { name: "Stelle x₀", min: 0, max: 2, schritt: 0.05, wert: z.x0,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.x0 = v; zeichnen(); });
    regler(teil.regler, { name: "Schrittweite h", min: -1, max: 1, schritt: 0.01, wert: z.h,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.h = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["sek", "Sekantensteigung"], ["tan", "Ableitung f′(x₀)"],
      ["diff", "Unterschied"]]);

    function zeichnen() {
      var f = flaeche, B = f.b, H = f.h, fu = FUNKTIONEN[z.wahl];
      f.leeren();
      var L = 34, R = B - 14, O = 12, U = H - 26;
      function X(x) { return L + (x - fu.xa) / (fu.xb - fu.xa) * (R - L); }
      function Y(y) { return U - (y - fu.ya) / (fu.yb - fu.ya) * (U - O); }
      var g = s("g", null, f.svg);
      var x0 = Math.round(z.x0 * 100) / 100, h = Math.round(z.h * 100) / 100;
      var y0 = fu.f(x0), x1 = x0 + h, ok = h !== 0 && x1 >= fu.dmin;
      var m = ok ? (fu.f(x1) - y0) / h : null, ab = fu.ab(x0);

      /* Achsen */
      s("line", { "class": "achse", x1: L - 4, y1: Y(0), x2: R, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: U + 4, x2: X(0), y2: O }, g);
      txt(g, R - 2, Y(0) + 15, fu.xn, "klein", "end");
      txt(g, X(0) + 6, O + 10, fu.yn, "klein");
      for (var k = 1; k <= 2; k++) {
        s("line", { "class": "achse", x1: X(k), y1: Y(0) - 3, x2: X(k), y2: Y(0) + 3 }, g);
        txt(g, X(k), Y(0) + 15, String(k), "klein", "middle");
      }

      /* Gerade mit Steigung st durch (x0, y0), auf das Bild beschnitten */
      function gerade(st, klasse) {
        var p = [];
        [fu.xa, fu.xb].forEach(function (xr) { p.push([xr, y0 + st * (xr - x0)]); });
        /* senkrecht beschneiden */
        var a = p[0], b = p[1], t0 = 0, t1 = 1;
        [[fu.ya, 1], [fu.yb, -1]].forEach(function (gr) {
          var dy = b[1] - a[1];
          if (Math.abs(dy) < 1e-12) return;
          var t = (gr[0] - a[1]) / dy;
          if (gr[1] * dy > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
        });
        if (t1 <= t0) return;
        var q = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0,
                 a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1];
        s("line", { "class": klasse, x1: X(q[0]), y1: Y(q[1]), x2: X(q[2]), y2: Y(q[3]) }, g);
      }
      if (ab !== null) gerade(ab, "hilfslinie kupfer");
      if (ok) gerade(m, "kurve schwach");

      /* Graph */
      var p = [];
      for (var i = 0; i <= 400; i++) {
        var x = fu.xa + (fu.xb - fu.xa) * i / 400;
        if (x < fu.dmin) continue;
        var y = fu.f(x);
        if (y > fu.yb) break;
        p.push([X(x), Y(y)]);
      }
      s("polyline", { "class": "kurve blau", points: linienzug(p) }, g);

      if (ok) {
        s("line", { "class": "hilfslinie", x1: X(x1), y1: Y(0), x2: X(x1), y2: Y(fu.f(x1)) }, g);
        s("circle", { "class": "punkt", cx: X(x1), cy: Y(fu.f(x1)), r: 3.6 }, g);
        txt(g, X(x1), U + 18, "x₀ + h", "klein", "middle");
      }
      s("circle", { "class": "punkt kupfer", cx: X(x0), cy: Y(y0), r: 4 }, g);
      if (!ok || Math.abs(X(x1) - X(x0)) > 34) txt(g, X(x0), U + 18, "x₀", "kupfer klein", "middle");

      /* Anzeige */
      markiere(knoepfe, z.wahl);
      werte.sek.textContent = ok ? zahl(m, 3) + fu.einheit : "–";
      werte.tan.textContent = ab === null ? "existiert nicht" : zahl(ab, 3) + fu.einheit;
      werte.diff.textContent = ok && ab !== null ? zahl(Math.abs(m - ab), 3) + fu.einheit : "–";

      var st;
      if (h === 0) {
        st = "Bei h = 0 gibt es keine Sekante, denn durch einen einzigen Punkt geht keine eindeutige Gerade. Die Ableitung ist der Grenzwert für h → 0, nicht der Wert bei h = 0.";
      } else if (!ok) {
        st = z.wahl === 0 ? "Vor t = 0 fällt der Stein noch nicht. Wähle h > 0 oder ein größeres x₀."
                          : "x₀ + h liegt links von der Null, wo die Wurzel nicht definiert ist. Wähle h > 0.";
      } else if (z.wahl === 0) {
        st = "Die Sekantensteigung ist die Durchschnittsgeschwindigkeit zwischen t = " + zahl(Math.min(x0, x1), 2) +
             " s und t = " + zahl(Math.max(x0, x1), 2) + " s. Sie weicht um genau ½·g·|h| von der Momentangeschwindigkeit ab.";
      } else if (z.wahl === 1 && x0 === 1) {
        st = "Am Knick ist die Sekantensteigung " + (h > 0 ? "+1" : "−1") + ", egal wie klein h ist. Von rechts und von links ergeben sich verschiedene Grenzwerte: keine Ableitung.";
      } else if (z.wahl === 2 && x0 === 0) {
        st = "An der Null ist die Sekantensteigung 1/√h = " + zahl(m, 2) + " und wächst für h → 0 über alle Grenzen. Die Tangente steht senkrecht.";
      } else {
        st = "Je kleiner |h|, desto näher kommt die Sekante der Tangente.";
        if (z.wahl === 1) st += " Abseits des Knicks ist der Graph eine Gerade, und Sekante und Tangente stimmen überein, sobald beide Punkte auf derselben Seite liegen.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("sekante", sekante);
})(window.Interaktiv);
