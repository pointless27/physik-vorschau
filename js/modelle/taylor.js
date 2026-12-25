/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/taylor.html
   =========================================================================
   Modelle: taylorpolynom.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/taylor.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: TAYLORPOLYNOM  (analysis/taylor)
     T_n(x) = Σ_{k=0}^{n} c_k (x − x0)^k mit den exakten Koeffizienten
     c_k = f^(k)(x0)/k!:
       sin:        c_k = sin(x0 + kπ/2)/k!
       exp:        c_k = e^x0/k!
       ln(1 + x):  c_0 = ln(1 + x0), c_k = (−1)^(k−1)/(k (1 + x0)^k)
       1/(1 + x²): c_k = (−1)^k Im[(x0 − i)^(−(k+1))]
                   (Partialbruch 1/(1+x²) = Im 1/(x − i), geometrische Reihe)
     Konvergenzradius: ∞, ∞, 1 + x0, √(1 + x0²).
     ======================================================================= */
  function fak(k) { var p = 1; for (var j = 2; j <= k; j++) p *= j; return p; }

  var FUNKTIONEN = [
    { name: "sin x", f: Math.sin, dmin: -Infinity,
      xa: -7.5, xb: 7.5, ya: -2.4, yb: 2.4, xt: 2, yt: 1, radius: function () { return Infinity; },
      koeff: function (x0, n) {
        var c = [];
        for (var k = 0; k <= n; k++) c.push(Math.sin(x0 + k * Math.PI / 2) / fak(k));
        return c;
      } },
    { name: "eˣ", f: Math.exp, dmin: -Infinity,
      xa: -4.5, xb: 3, ya: -1.5, yb: 8, xt: 1, yt: 2, radius: function () { return Infinity; },
      koeff: function (x0, n) {
        var c = [];
        for (var k = 0; k <= n; k++) c.push(Math.exp(x0) / fak(k));
        return c;
      } },
    { name: "ln(1 + x)", f: function (x) { return Math.log(1 + x); }, dmin: -1,
      xa: -1.5, xb: 3.5, ya: -2.6, yb: 2, xt: 1, yt: 1, radius: function (x0) { return 1 + x0; },
      koeff: function (x0, n) {
        var c = [Math.log(1 + x0)];
        for (var k = 1; k <= n; k++) c.push((k % 2 ? 1 : -1) / (k * Math.pow(1 + x0, k)));
        return c;
      } },
    { name: "1/(1 + x²)", f: function (x) { return 1 / (1 + x * x); }, dmin: -Infinity,
      xa: -3.2, xb: 3.2, ya: -0.7, yb: 1.6, xt: 1, yt: 1, radius: function (x0) { return Math.sqrt(1 + x0 * x0); },
      koeff: function (x0, n) {
        /* w = 1/(x0 − i) = (x0 + i)/(x0² + 1); c_k = (−1)^k Im(w^(k+1)) */
        var q = x0 * x0 + 1, wr = x0 / q, wi = 1 / q, pr = wr, pi = wi, c = [];
        for (var k = 0; k <= n; k++) {
          c.push((k % 2 ? -1 : 1) * pi);
          var nr = pr * wr - pi * wi, ni = pr * wi + pi * wr;
          pr = nr; pi = ni;
        }
        return c;
      } }
  ];

  function taylorpolynom(fig) {
    var z = { wahl: 0, n: 3, x0: 0 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Graph einer Funktion in Blau und ihr Taylorpolynom in Rot; getönt der Bereich, in dem beide um weniger als 0,01 voneinander abweichen",
      function (b) { return begrenze(b * 0.6, 260, 380); }, zeichnen);

    var knoepfe = auswahl(teil.bedienung, "Funktion", "Welche Funktion soll genähert werden?",
      FUNKTIONEN.map(function (f) { return f.name; }),
      function (i) { z.wahl = i; zeichnen(); });
    regler(teil.regler, { name: "Ordnung n", min: 0, max: 20, schritt: 1, wert: z.n,
      anzeige: function (v) { return String(v); } }, function (v) { z.n = v; zeichnen(); });
    regler(teil.regler, { name: "Entwicklungsstelle x₀", min: -0.5, max: 1.5, schritt: 0.1, wert: z.x0,
      anzeige: function (v) { return zahl(v, 1); } }, function (v) { z.x0 = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["radius", "Konvergenzradius"],
      ["bereich", "Fehler unter 0,01 für x von … bis …"]]);

    function zeichnen() {
      var f = flaeche, B = f.b, H = f.h, fu = FUNKTIONEN[z.wahl];
      f.leeren();
      var L = 14, R = B - 14, O = 12, U = H - 24;
      function X(x) { return L + (x - fu.xa) / (fu.xb - fu.xa) * (R - L); }
      function Y(y) { return U - (y - fu.ya) / (fu.yb - fu.ya) * (U - O); }
      var x0 = Math.round(z.x0 * 10) / 10, n = z.n;
      var c = fu.koeff(x0, n);
      function T(x) {
        var h = x - x0, w = 0;
        for (var k = n; k >= 0; k--) w = w * h + c[k];
        return w;
      }
      var g = s("g", null, f.svg);

      /* Bereich mit Fehler < 0,01: von x0 aus nach beiden Seiten abtasten */
      var dx = (fu.xb - fu.xa) / 1500;
      function rand(richtung) {
        var x = x0, letzt = x0;
        while (true) {
          x += richtung * dx;
          if (x <= fu.dmin + 1e-9 || x < fu.xa || x > fu.xb) return { x: letzt, bild: true };
          if (!(Math.abs(fu.f(x) - T(x)) < 0.01)) return { x: letzt, bild: false };
          letzt = x;
        }
      }
      var li = rand(-1), re = rand(1);
      if (re.x - li.x > 1e-6) {
        s("rect", { "class": "flaeche", x: X(li.x), y: O, width: X(re.x) - X(li.x), height: U - O }, g);
      }

      /* Achsen mit Strichen */
      s("line", { "class": "achse", x1: L, y1: Y(0), x2: R, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: U + 4, x2: X(0), y2: O }, g);
      txt(g, R - 2, Y(0) - 6, "x", "klein", "end");
      for (var k = Math.ceil(fu.xa / fu.xt) * fu.xt; k <= fu.xb - 0.3; k += fu.xt) {
        if (k === 0) continue;
        s("line", { "class": "achse", x1: X(k), y1: Y(0) - 3, x2: X(k), y2: Y(0) + 3 }, g);
        txt(g, X(k), Y(0) + 15, zahl(k, 0), "klein", "middle");
      }
      for (var j = Math.ceil(fu.ya / fu.yt) * fu.yt; j <= fu.yb - 0.3; j += fu.yt) {
        if (j === 0) continue;
        s("line", { "class": "achse", x1: X(0) - 3, y1: Y(j), x2: X(0) + 3, y2: Y(j) }, g);
        txt(g, X(0) - 6, Y(j) + 4, zahl(j, 0), "klein", "end");
      }

      /* Kurven: Werte weit außerhalb begrenzen, Rest schneidet die Ausschnittsmaske ab */
      var id = "taylor-ausschnitt";
      var defs = s("defs", null, g), cp = s("clipPath", { id: id }, defs);
      s("rect", { x: L, y: O, width: R - L, height: U - O }, cp);
      var spanne = fu.yb - fu.ya;
      function zug(fn, vonX, klasse) {
        var p = [];
        for (var i = 0; i <= 600; i++) {
          var x = fu.xa + (fu.xb - fu.xa) * i / 600;
          if (x <= vonX) continue;
          var y = fn(x);
          y = Math.max(fu.ya - 3 * spanne, Math.min(fu.yb + 3 * spanne, y));
          p.push([X(x), Y(y)]);
        }
        s("polyline", { "class": klasse, points: linienzug(p), "clip-path": "url(#" + id + ")" }, g);
      }
      zug(fu.f, fu.dmin + 1e-4, "kurve blau");
      zug(T, -Infinity, "kurve kupfer");
      s("circle", { "class": "punkt kupfer", cx: X(x0), cy: Y(fu.f(x0)), r: 4 }, g);

      txt(g, L + 6, O + 14, "f(x) = " + fu.name, "blau klein halo");
      txt(g, L + 6, O + 30, "Taylorpolynom Grad " + n, "kupfer klein halo");

      /* Anzeige */
      markiere(knoepfe, z.wahl);
      var r = fu.radius(x0);
      werte.radius.textContent = r === Infinity ? "unendlich" : zahl(r, 2);
      werte.bereich.textContent = (li.bild ? "Bildrand" : zahl(li.x, 2)) + " bis " +
        (re.bild ? "Bildrand" : zahl(re.x, 2));

      var st;
      if (n === 0) st = "Grad 0: nur der Funktionswert bei x₀, eine waagerechte Gerade. ";
      else if (n === 1) st = "Grad 1: die Tangente bei x₀. ";
      else if (z.wahl === 0 && x0 === 0 && n % 2 === 0) st = "Grad " + n + ": dasselbe Polynom wie bei Grad " + (n - 1) + ", denn beim Sinus fallen um x₀ = 0 alle geraden Potenzen weg. ";
      else if (n === 2) st = "Grad 2: die Parabel, die zusätzlich die Krümmung bei x₀ trifft. ";
      else st = "Grad " + n + ": Wert und die ersten " + n + " Ableitungen bei x₀ stimmen überein. ";
      if (z.wahl <= 1) {
        st += "Die Taylorreihe konvergiert überall: Mit wachsender Ordnung wird der getönte Bereich immer größer, und bei Ordnung 20 reicht er fast über das ganze Bild.";
      } else if (z.wahl === 2) {
        st += "Konvergenzradius 1 + x₀ = " + zahl(r, 1) + ": Links endet die Funktion bei x = −1, und rechts von x = " +
          zahl(x0 + r, 1) + " laufen die Polynome bei hoher Ordnung immer heftiger davon.";
      } else {
        st += "Die Funktion ist überall glatt, und trotzdem endet die Konvergenz im Abstand √(1 + x₀²) = " + zahl(r, 2) +
          " von x₀. Der Grund liegt in den komplexen Zahlen: Bei x = ± i wird der Nenner null.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("taylorpolynom", taylorpolynom);
})(window.Interaktiv);
