/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/stetigkeit.html
   =========================================================================
   Modelle: epsdelta.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/stetigkeit.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: EPSDELTA  (analysis/stetigkeit)
     ε-Band um f(x0) und das größte δ, für das |f(x) − f(x0)| < ε auf
     ganz (x0 − δ, x0 + δ) ∩ D gilt. δ wird numerisch bestimmt: Von x0 aus
     wird nach beiden Seiten in feinen Schritten gesucht, bis die Bedingung
     zum ersten Mal verletzt ist.
     ======================================================================= */
  var FUNKTIONEN = [
    { name: "Parabel x²", f: function (x) { return x * x; }, dmin: -Infinity,
      xa: -0.6, xb: 2.4, ya: -0.6, yb: 5.2, x0: 1 },
    { name: "Wurzel √x", f: function (x) { return Math.sqrt(x); }, dmin: 0,
      xa: -0.25, xb: 2.4, ya: -0.3, yb: 1.9, x0: 1 },
    { name: "Sprung bei 1", f: function (x) { return x < 1 ? 0.5 : 1.5; }, dmin: -Infinity,
      sprung: 1, xa: -0.25, xb: 2.4, ya: -0.3, yb: 2.3, x0: 1 }
  ];

  /* größtes δ (bis zur Suchgrenze); null = größer als die Suchgrenze */
  function groesstesDelta(fu, x0, eps) {
    var y0 = fu.f(x0), weit = fu.xb - fu.xa, h = weit / 6000, best = Infinity;
    [1, -1].forEach(function (r) {
      for (var k = 1; k * h <= weit; k++) {
        var x = x0 + r * k * h;
        if (x < fu.dmin) {
          if (Math.abs(fu.f(fu.dmin) - y0) >= eps) best = Math.min(best, x0 - fu.dmin);
          break;
        }
        if (Math.abs(fu.f(x) - y0) >= eps) { best = Math.min(best, (k - 0.5) * h); break; }
      }
    });
    return best === Infinity ? null : (best < 1.5 * h ? 0 : best);
  }

  function epsdelta(fig) {
    var z = { wahl: 0, x0: 1, eps: 0.5 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Graph einer Funktion mit einem blauen waagerechten Toleranzband der Breite zwei epsilon um den Funktionswert und einem roten senkrechten Band der Breite zwei delta um die Stelle x null",
      function (b) { return begrenze(b * 0.58, 250, 360); }, zeichnen);

    var knoepfe = auswahl(teil.bedienung, "Funktion", "Welche Funktion soll geprüft werden?",
      FUNKTIONEN.map(function (f) { return f.name; }),
      function (i) { z.wahl = i; z.x0 = FUNKTIONEN[i].x0; rx.setze(z.x0); zeichnen(); });
    var rx = regler(teil.regler, { name: "Stelle x₀", min: 0, max: 2, schritt: 0.05, wert: z.x0,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.x0 = v; zeichnen(); });
    regler(teil.regler, { name: "Toleranz ε", min: 0.05, max: 1, schritt: 0.05, wert: z.eps,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.eps = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["fx", "f(x₀)"], ["band", "erlaubt für f(x)"],
      ["delta", "größtes δ"]]);

    function zeichnen() {
      var f = flaeche, B = f.b, H = f.h, fu = FUNKTIONEN[z.wahl];
      f.leeren();
      var L = 34, R = B - 14, O = 12, U = H - 26;
      function X(x) { return L + (x - fu.xa) / (fu.xb - fu.xa) * (R - L); }
      function Y(y) { return U - (y - fu.ya) / (fu.yb - fu.ya) * (U - O); }
      var g = s("g", null, f.svg);
      var y0 = fu.f(z.x0), dl = groesstesDelta(fu, z.x0, z.eps);

      /* Bänder */
      var yo = Math.min(Y(y0 + z.eps), U);
      s("rect", { "class": "flaeche", x: L, y: Math.max(yo, O), width: R - L,
        height: Math.max(0, Math.min(Y(y0 - z.eps), U) - Math.max(yo, O)) }, g);
      var da = dl === null ? fu.xb - fu.xa : dl;
      var xl = Math.max(X(z.x0 - da), L), xr = Math.min(X(z.x0 + da), R);
      if (dl !== 0) s("rect", { "class": "flaeche kupfer", x: xl, y: O, width: Math.max(0, xr - xl), height: U - O }, g);

      /* Achsen */
      s("line", { "class": "achse", x1: L - 4, y1: Y(0), x2: R, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: U + 4, x2: X(0), y2: O }, g);
      txt(g, R - 2, Y(0) + 15, "x", "klein", "end");
      for (var k = 1; k <= 2; k++) {
        s("line", { "class": "achse", x1: X(k), y1: Y(0) - 3, x2: X(k), y2: Y(0) + 3 }, g);
        txt(g, X(k), Y(0) + 15, String(k), "klein", "middle");
      }

      /* Graph */
      var stuecke = [], aktuell = [];
      var n = 500;
      for (var i = 0; i <= n; i++) {
        var x = fu.xa + (fu.xb - fu.xa) * i / n;
        if (x < fu.dmin) continue;
        if (fu.sprung !== undefined && aktuell.length && x >= fu.sprung &&
            fu.xa + (fu.xb - fu.xa) * (i - 1) / n < fu.sprung) {
          aktuell.push([X(fu.sprung), Y(fu.f(fu.sprung - 1e-9))]);
          stuecke.push(aktuell); aktuell = [[X(fu.sprung), Y(fu.f(fu.sprung))]];
        }
        var y = fu.f(x);
        if (y > fu.yb + 0.3) { if (aktuell.length) { stuecke.push(aktuell); aktuell = []; } continue; }
        aktuell.push([X(x), Y(y)]);
      }
      if (aktuell.length) stuecke.push(aktuell);
      stuecke.forEach(function (p) { s("polyline", { "class": "kurve blau", points: linienzug(p) }, g); });
      if (fu.sprung !== undefined) {
        s("circle", { cx: X(fu.sprung), cy: Y(0.5), r: 3.6, fill: "var(--flaeche)",
          stroke: "var(--akzent)", "stroke-width": 1.6 }, g);
        s("circle", { "class": "punkt blau", cx: X(fu.sprung), cy: Y(1.5), r: 3.6 }, g);
      }

      /* Hilfslinien und Punkt */
      s("line", { "class": "hilfslinie", x1: X(z.x0), y1: Y(0), x2: X(z.x0), y2: Y(y0) }, g);
      s("line", { "class": "hilfslinie", x1: X(0), y1: Y(y0), x2: X(z.x0), y2: Y(y0) }, g);
      s("circle", { "class": "punkt kupfer", cx: X(z.x0), cy: Y(y0), r: 4 }, g);
      txt(g, X(z.x0), U + 18, "x₀", "kupfer klein", "middle");
      if (yo > O + 4) txt(g, R - 4, Math.max(yo, O) - 4, "f(x₀) + ε", "blau klein halo", "end");
      if (Y(y0 - z.eps) < U - 4) txt(g, R - 4, Math.min(Y(y0 - z.eps), U) + 13, "f(x₀) − ε", "blau klein halo", "end");

      /* Anzeige */
      markiere(knoepfe, z.wahl);
      werte.fx.textContent = zahl(y0, 3);
      werte.band.textContent = zahl(y0 - z.eps, 2) + " bis " + zahl(y0 + z.eps, 2);
      werte.delta.textContent = dl === null ? "größer als das Bild" : (dl === 0 ? "keins" : zahl(dl, 3));

      var st;
      if (dl === 0) {
        st = "Kein δ hilft: Dicht links neben der Sprungstelle ist f(x) = 0,5, also um 1 vom Funktionswert 1,5 entfernt und damit außerhalb des blauen Bandes. Die Funktion ist bei 1 unstetig.";
      } else if (dl === null) {
        st = "Im ganzen Bild bleibt der Graph im blauen Band. Jedes δ bis zum Bildrand passt; verkleinere ε.";
      } else {
        st = "Wer x auf " + zahl(dl, 3) + " genau an " + zahl(z.x0, 2) +
             " heranbringt, trifft f(x₀) auf " + zahl(z.eps, 2) + " genau.";
        if (z.wahl === 0) st += " Je weiter rechts, desto steiler die Parabel und desto kleiner δ.";
        if (z.wahl === 1 && z.x0 === 0) st += " An der Null ist δ = ε²: für kleine ε sehr klein, aber immer positiv. Die Wurzel ist auch hier stetig.";
        if (z.wahl === 2) st += " Abseits der Sprungstelle passt δ bis zum Abstand von der 1.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("epsdelta", epsdelta);
})(window.Interaktiv);
