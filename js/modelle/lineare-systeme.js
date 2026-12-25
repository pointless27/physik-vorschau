/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/dgl/lineare-systeme.html
   =========================================================================
   Modelle: matrixfluss.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/lineare-systeme.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: MATRIXFLUSS  (dgl/lineare-systeme)
     Vier 2×2-Systeme y′ = Ay mit y = (x, v). Ein Kreis von Startpunkten
     (Radius 1) wird mit e^{tA} abgebildet; e^{tA} exakt nach der Formel
     der Seite: σ = Sp A/2, B = A − σE, δ = σ² − det A,
       e^{tA} = e^{σt}(c(t) E + g(t) B) mit
       c = cosh(√δ t), g = sinh(√δ t)/√δ   (δ > 0)
       c = cos(√−δ t), g = sin(√−δ t)/√−δ  (δ < 0)
       c = 1, g = t                         (δ = 0).
     Acht markierte Punkte mit ihren Bahnen (blau), das Bild des Kreises
     rot gefüllt, bei reellen Eigenwerten die Eigenrichtungen gestrichelt.
     Werte: Fläche/Anfangsfläche = det e^{tA} = e^{t Sp A}.
     ======================================================================= */
  var SYSTEME = [
    { name: "Pendel", A: [[0, 1], [-1, 0]],
      text: "Ungedämpfte Schwingung x″ = −x: Das Matrixexponential ist eine Drehung. Jeder Punkt läuft auf einem Kreis, die Fläche bleibt (Spur 0). Nach t = 2π ist alles wieder am Start." },
    { name: "mit Reibung", A: [[0, 1], [-1, -0.3]],
      text: "Gedämpfte Schwingung x″ = −x − 0,3 x′: Die Punkte laufen auf Spiralen zur Ruhelage, die Fläche schrumpft wie e^(−0,3 t), genau mit der Spur von A." },
    { name: "umgedrehtes Pendel", A: [[0, 1], [1, 0]],
      text: "Pendel oben, x″ = x: Eigenwerte ±1. Längs der Eigenrichtung (1, 1) wächst alles wie eᵗ, längs (1, −1) schrumpft es wie e^(−t). Der Kreis wird zur langen, dünnen Ellipse, ihre Fläche bleibt gleich." },
    { name: "freies Teilchen", A: [[0, 1], [0, 0]],
      text: "Ohne Kraft, x″ = 0: Das Matrixexponential ist E + tA (Jordan-Block, nur eine Eigenrichtung, die x-Achse). Punkte mit v > 0 laufen nach rechts, mit v < 0 nach links: Der Kreis wird geschert, die Fläche bleibt." }
  ];

  function expTA(A, t) {
    var sp = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    var sh = sp / 2, d = sh * sh - det, c, g;
    if (d > 1e-12) { var r = Math.sqrt(d); c = Math.cosh(r * t); g = Math.sinh(r * t) / r; }
    else if (d < -1e-12) { var q = Math.sqrt(-d); c = Math.cos(q * t); g = Math.sin(q * t) / q; }
    else { c = 1; g = t; }
    var f = Math.exp(sh * t);
    return [[f * (c + g * (A[0][0] - sh)), f * g * A[0][1]],
            [f * g * A[1][0], f * (c + g * (A[1][1] - sh))]];
  }
  function mal(M, p) { return [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]; }

  function matrixfluss(fig) {
    var z = { g: 0, t: 1.2 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Ein Kreis von Anfangszuständen in der Ebene aus Ort und Geschwindigkeit und sein Bild unter der Zeitentwicklung.",
      function (b) { return Math.round(Math.min(b, 560) * 0.78); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "System", "System wählen",
      SYSTEME.map(function (q) { return q.name; }), function (i) {
        z.g = i; markiere(knoepfe, i); zeichnen();
      });
    markiere(knoepfe, 0);
    regler(teil.bedienung, { name: "Zeit t", min: 0, max: 6.3, schritt: 0.05, wert: z.t,
      anzeige: function (w) { return zahl(w, 2); } }, function (w) { z.t = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["spur", "Spur von A"],
      ["flaeche", "Fläche / Anfangsfläche"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h, q = SYSTEME[z.g];
      Fl.leeren();
      var R0 = 3.2;   /* sichtbarer Bereich −R0 … R0 in beiden Achsen, gleicher Maßstab */
      var mx = B / 2, my = H / 2, sk = Math.min(B, H) / 2 / R0 * 0.96;
      function X(x) { return mx + x * sk; }
      function Y(v) { return my - v * sk; }
      var xr = (B / 2) / sk, k;
      for (k = Math.ceil(-xr); k <= xr; k++) {
        s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, Fl.svg);
      }
      for (k = -3; k <= 3; k++) {
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      }
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);
      txt(Fl.svg, B - 6, Y(0) - 6, "x", "klein", "end");
      txt(Fl.svg, X(0) + 6, 14, "v", "klein");
      txt(Fl.svg, X(1) + 3, Y(0) + 14, "1", "klein");

      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var cp = s("clipPath", { id: "mf-clip-" + nr }, defs);
      s("rect", { x: 0, y: 0, width: B, height: H }, cp);
      var g = s("g", { "clip-path": "url(#mf-clip-" + nr + ")" }, Fl.svg);

      /* Eigenrichtungen bei reellen Eigenwerten */
      var A = q.A, sp = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
      var d = sp * sp / 4 - det;
      if (d >= -1e-12) {
        var lam = d > 1e-12 ? [sp / 2 + Math.sqrt(d), sp / 2 - Math.sqrt(d)] : [sp / 2];
        lam.forEach(function (l) {
          /* (A − lE) v = 0 → v = (A01, l − A00) oder (l − A11, A10) */
          var v = Math.abs(A[0][1]) > 1e-12 ? [A[0][1], l - A[0][0]] : [l - A[1][1], A[1][0]];
          if (Math.abs(v[0]) + Math.abs(v[1]) < 1e-12) v = [1, 0];
          var n = Math.sqrt(v[0] * v[0] + v[1] * v[1]), L = 10;
          s("line", { "class": "hilfslinie", x1: X(-L * v[0] / n), y1: Y(-L * v[1] / n),
            x2: X(L * v[0] / n), y2: Y(L * v[1] / n) }, g);
        });
      }

      /* Anfangskreis und Bild */
      var M = expTA(A, z.t), kreis = [], bild = [], i;
      for (i = 0; i <= 96; i++) {
        var w = 2 * Math.PI * i / 96, p = [Math.cos(w), Math.sin(w)], b = mal(M, p);
        kreis.push([X(p[0]), Y(p[1])]); bild.push([X(b[0]), Y(b[1])]);
      }
      s("polyline", { "class": "kurve schwach", points: I.linienzug(kreis) }, g);
      s("polygon", { "class": "flaeche kupfer", points: I.linienzug(bild) }, g);
      s("polyline", { "class": "kurve kupfer", points: I.linienzug(bild) }, g);

      /* acht Punkte mit Bahnen */
      for (i = 0; i < 8; i++) {
        var w0 = 2 * Math.PI * i / 8 + 0.2, p0 = [Math.cos(w0), Math.sin(w0)], bahn = [];
        var n = Math.max(2, Math.round(z.t / 0.03));
        for (var j = 0; j <= n; j++) {
          var pj = mal(expTA(A, z.t * j / n), p0);
          bahn.push([X(pj[0]), Y(pj[1])]);
        }
        s("polyline", { "class": "kurve blau duenn", points: I.linienzug(bahn) }, g);
        var e = mal(M, p0);
        s("circle", { "class": "punkt weg", cx: X(p0[0]), cy: Y(p0[1]), r: 3 }, g);
        s("circle", { "class": "punkt blau", cx: X(e[0]), cy: Y(e[1]), r: 3.5 }, g);
      }

      var detM = M[0][0] * M[1][1] - M[0][1] * M[1][0];
      werte.spur.textContent = zahl(sp, 1);
      werte.flaeche.textContent = zahl(detM, 3) + " = e^(" + zahl(sp, 1) + " · " + zahl(z.t, 2) + ")";
      teil.status.textContent = q.text;
    }

    zeichnen();
  }

  I.modell("matrixfluss", matrixfluss);
})(window.Interaktiv);
