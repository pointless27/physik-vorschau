/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/extrema.html
   =========================================================================
   Modelle: nebenbedingung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/extrema.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: NEBENBEDINGUNG  (analysis/extrema)
     f(x, y) = x² − y² + x auf dem Einheitskreis g(x, y) = x² + y² = 1
     (wie Beispiel und Abb. 4 der Seite). Punkt P = (cos θ, sin θ).
     ∇f = (2x + 1, −2y) blau, ∇g = (2x, 2y) grau.
     Tangentialanteil ∇f · t mit t = (−sin θ, cos θ) als dicker roter
     Abschnitt; er ist die Ableitung von f(θ) = cos 2θ + cos θ.
     Kritisch auf dem Kreis bei θ = 0° (f = 2), 180° (f = 0) und
     cos θ = −1/4, θ ≈ 104,5° bzw. 255,5° (f = −9/8).
     Links: Höhenlinien, dazu blau die Höhenlinie durch P (berührt den
     Kreis am Extremum, sonst kreuzt sie ihn). Rechts bzw. unten: f(θ).
     ======================================================================= */
  var XA = -1.75, XB = 1.75, YA = -1.75, YB = 1.75;
  var STUFEN = [-2, -1.125, -0.6, -0.25, 0, 0.8, 1.4, 2, 3];

  function F(x, y) { return x * x - y * y + x; }

  /* Gitterwerte einmal je Breite; Höhenlinien zu beliebiger Stufe daraus */
  function gitter(nx, ny) {
    var xs = [], ys = [], W = [], i, j;
    for (i = 0; i <= nx; i++) xs.push(XA + (XB - XA) * i / nx);
    for (j = 0; j <= ny; j++) ys.push(YA + (YB - YA) * j / ny);
    for (j = 0; j <= ny; j++) { W.push([]); for (i = 0; i <= nx; i++) W[j].push(F(xs[i], ys[j])); }
    return { xs: xs, ys: ys, W: W, nx: nx, ny: ny };
  }
  function linie(G, X, Y, c) {
    var d = [], xs = G.xs, ys = G.ys, W = G.W;
    function pkt(i1, j1, i2, j2) {
      var a = W[j1][i1] - c, b = W[j2][i2] - c, t = a / (a - b);
      return X(xs[i1] + t * (xs[i2] - xs[i1])).toFixed(1) + "," + Y(ys[j1] + t * (ys[j2] - ys[j1])).toFixed(1);
    }
    for (var j = 0; j < G.ny; j++) for (var i = 0; i < G.nx; i++) {
      var k = [[i, j, i + 1, j], [i + 1, j, i + 1, j + 1], [i, j + 1, i + 1, j + 1], [i, j, i, j + 1]];
      var p = [];
      k.forEach(function (e) {
        if ((W[e[1]][e[0]] > c) !== (W[e[3]][e[2]] > c)) p.push(pkt(e[0], e[1], e[2], e[3]));
      });
      if (p.length === 2) d.push("M" + p[0] + "L" + p[1]);
      else if (p.length === 4) d.push("M" + p[0] + "L" + p[1] + "M" + p[2] + "L" + p[3]);
    }
    return d.join("");
  }

  function nebenbedingung(fig) {
    var z = { theta: 75 };
    var teil = geruest(fig);
    var G = gitter(90, 90);
    var cache = { b: -1, wege: null };
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Höhenlinien einer Funktion mit dem roten Einheitskreis als Nebenbedingung; auf dem Kreis ein Punkt mit dem Gradienten der Funktion in Blau und dem Gradienten der Kreisgleichung in Grau; daneben der Funktionswert entlang des Kreises",
      function (b) {
        if (b >= 600) return Math.round(b * 0.52);
        return b + 170;
      }, zeichnen);
    regler(teil.regler, { name: "Lage auf dem Kreis (Winkel θ)", min: 0, max: 359, schritt: 1, wert: z.theta,
      anzeige: function (v) { return v + "°"; } }, function (v) { z.theta = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["f", "f im Punkt"],
      ["tang", "Anteil von ∇f entlang des Kreises"], ["lam", "Verhältnis ∇f : ∇g"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var breit = B >= 600;
      var mw = breit ? Math.round(B * 0.52) : B;
      var S = (mw - 8) / (XB - XA);
      var ox = 4 - XA * S, oy = 4 + YB * S;
      function X(x) { return ox + x * S; }
      function Y(y) { return oy - y * S; }
      var g = s("g", null, Fl.svg);

      /* Karte */
      if (cache.b !== B) {
        cache.b = B;
        cache.wege = STUFEN.map(function (c) { return linie(G, X, Y, c + 1e-9); });
      }
      s("rect", { "class": "kurve schwach", fill: "none", x: X(XA), y: Y(YB), width: (XB - XA) * S, height: (YB - YA) * S }, g);
      cache.wege.forEach(function (d) { s("path", { "class": "kurve schwach", d: d }, g); });

      var th = z.theta * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
      var fP = F(c, sn);
      s("path", { "class": "kurve blau duenn", d: linie(G, X, Y, fP + 1e-9) }, g);

      /* Kreis (Nebenbedingung) */
      var kreis = [];
      for (var i = 0; i <= 120; i++) { var a = i * Math.PI / 60; kreis.push([X(Math.cos(a)), Y(Math.sin(a))]); }
      s("polyline", { "class": "kurve kupfer", points: linienzug(kreis) }, g);

      var gf = [2 * c + 1, -2 * sn], gg = [2 * c, 2 * sn], t = [-sn, c];
      var ft = gf[0] * t[0] + gf[1] * t[1];           /* = d f(θ)/dθ */
      var fn = gf[0] * c + gf[1] * sn;                /* Anteil senkrecht zum Kreis */
      var k = 0.22 * S;                               /* Pixel je Einheit Gradient */
      var px = X(c), py = Y(sn);

      /* Tangente, Projektion von ∇f darauf */
      var lang = 0.9 * S;
      s("line", { "class": "hilfslinie kupfer", x1: px - t[0] * lang, y1: py + t[1] * lang, x2: px + t[0] * lang, y2: py - t[1] * lang }, g);
      var fx = px + t[0] * ft * k, fy = py - t[1] * ft * k;
      if (Math.abs(ft) > 0.02) {
        s("line", { "class": "hilfslinie", x1: px + gf[0] * k, y1: py - gf[1] * k, x2: fx, y2: fy }, g);
        s("line", { "class": "kurve kupfer", x1: px, y1: py, x2: fx, y2: fy, style: "stroke-width:5", "stroke-opacity": 0.55 }, g);
      }
      pfeil(g, px, py, px + gg[0] * k, py - gg[1] * k, "");
      pfeil(g, px, py, px + gf[0] * k, py - gf[1] * k, "blau");
      s("circle", { "class": "punkt", cx: px, cy: py, r: 3.5 }, g);
      txt(g, X(XA) + 6, Y(YB) + 15, "∇f", "blau klein halo");
      txt(g, X(XA) + 28, Y(YB) + 15, "∇g", "klein halo");
      txt(g, X(XA) + 52, Y(YB) + 15, "Kreis g = 1", "kupfer klein halo");

      /* Diagramm f(θ) */
      var L, R, O, U;
      if (breit) { L = mw + 34; R = B - 10; O = 26; U = H - 34; }
      else { L = 34; R = B - 10; O = (YB - YA) * S + 8 + 26; U = H - 26; }
      var yo = 2.25, yu = -1.5;
      function GX(w) { return L + w / 360 * (R - L); }
      function GY(v) { return O + (yo - v) / (yo - yu) * (U - O); }
      var d = s("g", null, Fl.svg);
      s("line", { "class": "achse", x1: L, y1: GY(0), x2: R, y2: GY(0) }, d);
      s("line", { "class": "achse", x1: L, y1: O - 4, x2: L, y2: U + 4 }, d);
      [0, 90, 180, 270, 360].forEach(function (w) {
        s("line", { "class": "achse", x1: GX(w), y1: GY(0) - 3, x2: GX(w), y2: GY(0) + 3 }, d);
        if (w > 0) txt(d, GX(w), U + 16, w + "°", "klein", w === 360 ? "end" : "middle");
      });
      [2, 1, -1].forEach(function (v) {
        s("line", { "class": "achse", x1: L - 3, y1: GY(v), x2: L + 3, y2: GY(v) }, d);
        txt(d, L - 5, GY(v) + 4, zahl(v, 0), "klein", "end");
      });
      txt(d, L + 6, O - 10, "f auf dem Kreis", "klein");
      var kurve = [];
      for (i = 0; i <= 180; i++) {
        var w = i * 2, b2 = w * Math.PI / 180;
        kurve.push([GX(w), GY(Math.cos(2 * b2) + Math.cos(b2))]);
      }
      s("polyline", { "class": "kurve", points: linienzug(kurve) }, d);
      /* kritische Stellen auf dem Kreis */
      var tm = Math.acos(-0.25) * 180 / Math.PI;
      [[0, 2], [180, 0], [tm, -1.125], [360 - tm, -1.125], [360, 2]].forEach(function (p) {
        s("circle", { "class": "punkt blau", cx: GX(p[0]), cy: GY(p[1]), r: 3 }, d);
      });
      s("line", { "class": "hilfslinie kupfer", x1: GX(z.theta), y1: GY(0), x2: GX(z.theta), y2: GY(fP) }, d);
      s("circle", { "class": "punkt kupfer", cx: GX(z.theta), cy: GY(fP), r: 4.5 }, d);

      /* Kennzahlen und Status */
      var parallel = Math.abs(ft) < 0.04;
      werte.f.textContent = zahl(fP, 3);
      werte.tang.textContent = zahl(ft, 2);
      werte.lam.textContent = parallel ? "λ = " + zahl(fn / 2, 2) : "nicht parallel";
      var st;
      if (parallel) {
        st = "Hier sind ∇f und ∇g (fast) parallel, λ ≈ " + zahl(fn / 2, 2) + ". Die blaue Höhenlinie berührt den Kreis nur, statt ihn zu kreuzen: ein kritischer Punkt auf dem Kreis. ";
        if (fP > 1.5) st += "Es ist das Maximum, f = 2.";
        else if (fP > -0.5) st += "Es ist ein lokales Maximum auf dem Kreis (f = 0), aber nicht das größte.";
        else st += "Es ist das Minimum, f = −9/8.";
      } else {
        st = "∇f hat einen Anteil entlang des Kreises (dicker roter Abschnitt, " + zahl(ft, 2) + "). Die blaue Höhenlinie kreuzt den Kreis, du kannst f auf dem Kreis also noch " +
          (ft > 0 ? "vergrößern, indem du θ erhöhst." : "vergrößern, indem du θ verkleinerst.") + " Kein Extremum.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("nebenbedingung", nebenbedingung);
})(window.Interaktiv);
