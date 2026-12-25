/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/dgl/picard-lindeloef.html
   =========================================================================
   Modelle: picard.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/picard-lindeloef.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere, begrenze = I.begrenze;

  /* =======================================================================
     MODELL: PICARD  (dgl/picard-lindeloef)
     Picard-Iteration u_{n+1}(t) = y0 + ∫_0^t f(s, u_n(s)) ds für drei
     skalare Gleichungen mit Start u_0 ≡ y0 bei t0 = 0. Die Integrale
     werden auf einem Gitter mit 860 Teilstücken mit der Trapezregel
     berechnet (vom Startpunkt nach rechts und nach links), die Lösung
     zum Vergleich exakt (e^t, tan t) bzw. mit Runge-Kutta auf demselben
     Gitter (t − y²). Regler n = 0 … 10; frühere Näherungen dünn, die
     aktuelle rot, die Lösung blau gestrichelt.
     ======================================================================= */
  var N = 860, NMAX = 10;   /* mit 860 liegt t = 0 bei allen drei Gleichungen auf dem Gitter */

  var GLEICHUNGEN = [
    { name: "y′ = y", f: function (t, y) { return y; }, y0: 1,
      t0: -2, t1: 2.3, ymin: -2, ymax: 10, ytick: 2,
      exakt: function (t) { return Math.exp(t); },
      fenster: null,
      text: "Die Näherungen sind die Taylorpolynome von eᵗ. Jeder Schritt fügt ein Glied hinzu, und die Näherung wird erst nahe am Start, dann immer weiter außen gut." },
    { name: "y′ = 1 + y²", f: function (t, y) { return 1 + y * y; }, y0: 0,
      t0: -2, t1: 2, ymin: -4, ymax: 4, ytick: 1,
      exakt: function (t) { return Math.abs(t) < Math.PI / 2 ? Math.tan(t) : NaN; },
      fenster: 1.4,
      text: "Die Lösung tan t lebt nur für |t| < π/2 (senkrechte Linien). Innerhalb davon nähern sich die Polynome langsam an, außerhalb laufen sie immer schneller weg: Dort gibt es nichts, wogegen sie konvergieren könnten. Die Abweichung wird für |t| ≤ 1,4 gemessen." },
    { name: "y′ = t − y²", f: function (t, y) { return t - y * y; }, y0: 0,
      t0: 0, t1: 2.5, ymin: -2, ymax: 2.5, ytick: 1,
      exakt: null,
      fenster: null,
      text: "Für diese Riccati-Gleichung gibt es keine Formel aus elementaren Funktionen. Die Iteration findet die Lösung trotzdem; die Näherungen schwingen zuerst weit über und unter die Lösung und legen sich dann von links her an sie an." }
  ];

  /* alle Näherungen und die Vergleichslösung einer Gleichung berechnen */
  function rechne(q) {
    var t = [], i, k, h = (q.t1 - q.t0) / N;
    for (i = 0; i <= N; i++) t.push(q.t0 + i * h);
    var i0 = Math.round((0 - q.t0) / h);
    var u = t.map(function () { return q.y0; }), alle = [u];
    for (k = 0; k < NMAX; k++) {
      var g = t.map(function (tt, j) { return q.f(tt, u[j]); }), v = new Array(N + 1);
      v[i0] = q.y0;
      for (i = i0 + 1; i <= N; i++) v[i] = v[i - 1] + (g[i] + g[i - 1]) * h / 2;
      for (i = i0 - 1; i >= 0; i--) v[i] = v[i + 1] - (g[i] + g[i + 1]) * h / 2;
      u = v; alle.push(u);
    }
    var ex;
    if (q.exakt) ex = t.map(q.exakt);
    else {
      /* Runge-Kutta vom Start nach rechts (hier ist t0 = 0 linker Rand) */
      ex = new Array(N + 1); ex[i0] = q.y0;
      var y = q.y0;
      for (i = i0; i < N; i++) {
        var tt = t[i], k1 = q.f(tt, y), k2 = q.f(tt + h / 2, y + h * k1 / 2),
            k3 = q.f(tt + h / 2, y + h * k2 / 2), k4 = q.f(tt + h, y + h * k3);
        y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; ex[i + 1] = y;
      }
    }
    return { t: t, alle: alle, ex: ex };
  }

  function picard(fig) {
    var z = { g: 0, n: 3 };
    var cache = GLEICHUNGEN.map(function () { return null; });
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Picard-Näherungen einer Differentialgleichung im Vergleich mit der Lösung.",
      function (b) { return Math.round(Math.min(b, 620) * 0.6); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Gleichung", "Gleichung wählen",
      GLEICHUNGEN.map(function (q) { return q.name; }), function (i) {
        z.g = i; markiere(knoepfe, i); zeichnen();
      });
    markiere(knoepfe, 0);
    regler(teil.bedienung, { name: "Schritt n", min: 0, max: NMAX, schritt: 1, wert: z.n,
      anzeige: function (w) { return zahl(w, 0); } }, function (w) { z.n = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["fehler", "größte Abweichung von der Lösung"],
      ["aenderung", "Änderung zum Schritt davor"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h, q = GLEICHUNGEN[z.g];
      if (!cache[z.g]) cache[z.g] = rechne(q);
      var d = cache[z.g];
      Fl.leeren();
      var L = 34, R = B - 10, O = 10, U = H - 26;
      function X(t) { return L + (t - q.t0) / (q.t1 - q.t0) * (R - L); }
      function Y(y) { return U - (y - q.ymin) / (q.ymax - q.ymin) * (U - O); }

      var k;
      for (k = Math.ceil(q.t0); k <= q.t1; k++) {
        s("line", { "class": "gitter", x1: X(k), y1: O, x2: X(k), y2: U }, Fl.svg);
        txt(Fl.svg, X(k), U + 16, zahl(k, 0), "klein", "middle");
      }
      for (k = Math.ceil(q.ymin / q.ytick) * q.ytick; k <= q.ymax; k += q.ytick) {
        s("line", { "class": "gitter", x1: L, y1: Y(k), x2: R, y2: Y(k) }, Fl.svg);
        txt(Fl.svg, L - 6, Y(k) + 4, zahl(k, 0), "klein", "end");
      }
      if (q.t0 < 0) s("line", { "class": "achse", x1: X(0), y1: O, x2: X(0), y2: U }, Fl.svg);
      s("line", { "class": "achse", x1: L, y1: Y(0), x2: R, y2: Y(0) }, Fl.svg);
      txt(Fl.svg, R - 2, Y(0) - 6, "t", "klein", "end");
      txt(Fl.svg, (q.t0 < 0 ? X(0) : L) + 6, O + 12, "y", "klein");
      if (q.fenster) {
        [-Math.PI / 2, Math.PI / 2].forEach(function (a) {
          s("line", { "class": "hilfslinie", x1: X(a), y1: O, x2: X(a), y2: U }, Fl.svg);
        });
      }

      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var cp = s("clipPath", { id: "pi-clip-" + nr }, defs);
      s("rect", { x: L, y: O, width: R - L, height: U - O }, cp);
      var g = s("g", { "clip-path": "url(#pi-clip-" + nr + ")" }, Fl.svg);

      function linie(werteY, klasse) {
        var teile = [], akt = [];
        d.t.forEach(function (t, i) {
          var y = werteY[i];
          if (!isFinite(y)) { if (akt.length) teile.push(akt); akt = []; return; }
          akt.push([X(t), begrenze(Y(y), O - 300, U + 300)]);
        });
        if (akt.length) teile.push(akt);
        teile.forEach(function (p) {
          if (p.length > 1) s("polyline", { "class": klasse, points: I.linienzug(p) }, g);
        });
      }

      for (k = 0; k < z.n; k++) linie(d.alle[k], "kurve schwach");
      linie(d.ex, "hilfslinie blau");
      linie(d.alle[z.n], "kurve kupfer");
      s("circle", { "class": "punkt", cx: X(0), cy: Y(q.y0), r: 3.5 }, Fl.svg);

      /* Abweichungen auf dem Bildbereich (bei tan nur im Fenster) */
      function maxAbst(a, b) {
        var m = 0;
        d.t.forEach(function (t, i) {
          if (q.fenster && Math.abs(t) > q.fenster) return;
          if (!isFinite(b[i])) return;
          m = Math.max(m, Math.abs(a[i] - b[i]));
        });
        return m;
      }
      function schreib(w) {
        if (w > 1e4) return "über 10 000";
        return zahl(w, w < 0.01 ? 4 : (w < 10 ? 3 : 1));
      }
      werte.fehler.textContent = schreib(maxAbst(d.alle[z.n], d.ex));
      werte.aenderung.textContent = z.n === 0 ? "–" : schreib(maxAbst(d.alle[z.n], d.alle[z.n - 1]));
      teil.status.textContent = "Näherung u" + ["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉","₁₀"][z.n] +
        " (rot), Lösung blau gestrichelt. " + q.text;
    }

    zeichnen();
  }

  I.modell("picard", picard);
})(window.Interaktiv);
