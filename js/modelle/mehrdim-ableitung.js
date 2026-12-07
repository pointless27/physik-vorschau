/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/mehrdim-ableitung.html
   =========================================================================
   Modelle: richtungsableitung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/mehrdim-ableitung.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: RICHTUNGSABLEITUNG  (analysis/mehrdim-ableitung)
     Gelände wie Abb. 1 der Seite (Abbildungsskript, gleiche Formel):
       f(x, y) = 1,0·exp(−((x − 0,9)² + (y + 0,15)²)/0,9)
               + 0,8·exp(−((x + 1,05)² + (y − 0,3)²)/0,6)
     auf −2,5 ≤ x ≤ 2,5, −1,6 ≤ y ≤ 1,6. Gradient exakt.
     Richtungsableitung ∂_v f = ∇f · v = |∇f| cos θ für v = (cos φ, sin φ).
     Links: Höhenlinien (Marching Squares), Standort P (verschiebbar),
     Gradient blau, Laufrichtung als rote Gerade, Projektion des
     Gradienten auf die Laufrichtung als dicker roter Abschnitt.
     Rechts bzw. unten: ∂_v f über dem Richtungswinkel φ (Kosinuskurve).
     ======================================================================= */
  var HUEGEL = [[1.0, 0.9, -0.15, 0.9], [0.8, -1.05, 0.3, 0.6]];
  var XA = -2.5, XB = 2.5, YA = -1.6, YB = 1.6;

  function F(x, y) {
    var w = 0;
    HUEGEL.forEach(function (g) {
      w += g[0] * Math.exp(-((x - g[1]) * (x - g[1]) + (y - g[2]) * (y - g[2])) / g[3]);
    });
    return w;
  }
  function grad(x, y) {
    var gx = 0, gy = 0;
    HUEGEL.forEach(function (g) {
      var e = g[0] * Math.exp(-((x - g[1]) * (x - g[1]) + (y - g[2]) * (y - g[2])) / g[3]);
      gx += -2 * (x - g[1]) / g[3] * e;
      gy += -2 * (y - g[2]) / g[3] * e;
    });
    return [gx, gy];
  }

  /* größte Gradientenlänge im Gebiet (für eine feste Skala im Diagramm) */
  var GMAX = (function () {
    var m = 0;
    for (var i = 0; i <= 200; i++) for (var j = 0; j <= 128; j++) {
      var g = grad(XA + (XB - XA) * i / 200, YA + (YB - YA) * j / 128);
      m = Math.max(m, Math.sqrt(g[0] * g[0] + g[1] * g[1]));
    }
    return m;
  })();

  /* Höhenlinien als Pfad-Strings (Marching Squares, Segmente einzeln) */
  function hoehenlinien(X, Y, nx, ny, stufen) {
    var xs = [], ys = [], W = [], i, j;
    for (i = 0; i <= nx; i++) xs.push(XA + (XB - XA) * i / nx);
    for (j = 0; j <= ny; j++) ys.push(YA + (YB - YA) * j / ny);
    for (j = 0; j <= ny; j++) { W.push([]); for (i = 0; i <= nx; i++) W[j].push(F(xs[i], ys[j])); }
    return stufen.map(function (c) {
      var d = [];
      function pkt(i1, j1, i2, j2) {
        var a = W[j1][i1] - c, b = W[j2][i2] - c, t = a / (a - b);
        var x = xs[i1] + t * (xs[i2] - xs[i1]), y = ys[j1] + t * (ys[j2] - ys[j1]);
        return X(x).toFixed(1) + "," + Y(y).toFixed(1);
      }
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var k = [[i, j, i + 1, j], [i + 1, j, i + 1, j + 1], [i, j + 1, i + 1, j + 1], [i, j, i, j + 1]];
        var p = [];
        k.forEach(function (e) {
          if ((W[e[1]][e[0]] > c) !== (W[e[3]][e[2]] > c)) p.push(pkt(e[0], e[1], e[2], e[3]));
        });
        if (p.length === 2) d.push("M" + p[0] + "L" + p[1]);
        else if (p.length === 4) d.push("M" + p[0] + "L" + p[1] + "M" + p[2] + "L" + p[3]);
      }
      return d.join("");
    });
  }

  function richtungsableitung(fig) {
    var z = { x: 1.55, y: 0.55, phi: 120 };
    var teil = geruest(fig);
    var cache = { b: -1, wege: null };
    var lage = null;
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Höhenlinienkarte mit einem verschiebbaren Standort, dem Gradienten in Blau und einer roten Laufrichtung; daneben die Steigung in Abhängigkeit von der Laufrichtung als Kosinuskurve",
      function (b) {
        if (b >= 600) { var mw = Math.round(b * 0.6); return (mw - 8) / (XB - XA) * (YB - YA) + 8; }
        return (b - 8) / (XB - XA) * (YB - YA) + 8 + 150;
      }, zeichnen);
    regler(teil.regler, { name: "Laufrichtung (Winkel zur Ostrichtung)", min: 0, max: 355, schritt: 5, wert: z.phi,
      anzeige: function (v) { return v + "°"; } }, function (v) { z.phi = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["steig", "Steigung in Laufrichtung"],
      ["gl", "Länge des Gradienten"], ["winkel", "Winkel zum Gradienten"]]);

    /* Standort per Tippen/Ziehen auf der Karte */
    var zieht = false;
    function ausEreignis(e) {
      if (!lage) return;
      var q = flaeche.svg.getBoundingClientRect();
      var px = (e.clientX - q.left) * flaeche.b / q.width, py = (e.clientY - q.top) * flaeche.h / q.height;
      var x = (px - lage.ox) / lage.S, y = (lage.oy - py) / lage.S;
      if (x < XA || x > XB || y < YA || y > YB) return false;
      z.x = Math.round(x * 20) / 20; z.y = Math.round(y * 20) / 20;
      zeichnen();
      return true;
    }
    flaeche.svg.addEventListener("pointerdown", function (e) {
      if (ausEreignis(e) === true) {
        zieht = true;
        if (flaeche.svg.setPointerCapture) flaeche.svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      }
    });
    flaeche.svg.addEventListener("pointermove", function (e) { if (zieht) ausEreignis(e); });
    function los() { zieht = false; }
    flaeche.svg.addEventListener("pointerup", los);
    flaeche.svg.addEventListener("pointercancel", los);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var breit = B >= 600;
      var mw = breit ? Math.round(B * 0.6) : B;
      var S = (mw - 8) / (XB - XA);
      var ox = 4 - XA * S, oy = 4 + YB * S;
      lage = { S: S, ox: ox, oy: oy };
      function X(x) { return ox + x * S; }
      function Y(y) { return oy - y * S; }
      var g = s("g", null, Fl.svg);

      /* Karte */
      if (cache.b !== B) {
        cache.b = B;
        cache.wege = hoehenlinien(X, Y, 100, 64, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
      }
      s("rect", { "class": "kurve schwach", fill: "none", x: X(XA), y: Y(YB), width: (XB - XA) * S, height: (YB - YA) * S }, g);
      cache.wege.forEach(function (d, k) {
        s("path", { "class": k % 2 ? "kurve duenn" : "kurve schwach", d: d }, g);
      });

      var gr = grad(z.x, z.y), gl = Math.sqrt(gr[0] * gr[0] + gr[1] * gr[1]);
      var phi = z.phi * Math.PI / 180, vx = Math.cos(phi), vy = Math.sin(phi);
      var dv = gr[0] * vx + gr[1] * vy;
      var k = 0.55 * S;                     /* Pixel je Einheit Steigung */
      var px = X(z.x), py = Y(z.y);

      /* Laufrichtung als Gerade, Projektion des Gradienten darauf */
      var lang = 2.2 * S;
      s("line", { "class": "hilfslinie kupfer", x1: px - vx * lang * 0.35, y1: py + vy * lang * 0.35, x2: px + vx * lang, y2: py - vy * lang }, g);
      var fx = px + vx * dv * k, fy = py - vy * dv * k;
      if (gl > 1e-3) s("line", { "class": "hilfslinie", x1: px + gr[0] * k, y1: py - gr[1] * k, x2: fx, y2: fy }, g);
      s("line", { "class": "kurve kupfer", x1: px, y1: py, x2: fx, y2: fy, "stroke-width": 5, "stroke-opacity": 0.55 }, g);
      pfeil(g, px, py, px + vx * 0.5 * S, py - vy * 0.5 * S, "kupfer");
      pfeil(g, px, py, px + gr[0] * k, py - gr[1] * k, "blau");
      s("circle", { "class": "punkt", cx: px, cy: py, r: 3.5 }, g);
      var griff = s("circle", { "class": "griff kupfer", cx: px, cy: py, r: 13, tabindex: 0, role: "slider",
        "aria-label": "Standort auf der Karte, mit den Pfeiltasten verschieben" }, g);
      griff.addEventListener("keydown", function (e) {
        var d = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
        if (!d) return;
        e.preventDefault();
        z.x = begrenze(Math.round((z.x + d[0]) * 20) / 20, XA, XB);
        z.y = begrenze(Math.round((z.y + d[1]) * 20) / 20, YA, YB);
        zeichnen();
        var neu = Fl.svg.querySelector(".griff");
        if (neu) neu.focus();
      });
      txt(g, X(XA) + 6, Y(YB) + 15, "∇f", "blau klein halo");
      txt(g, X(XA) + 30, Y(YB) + 15, "Laufrichtung v", "kupfer klein halo");

      /* Diagramm ∂_v f über φ */
      var L, R, O, U;
      if (breit) { L = mw + 34; R = B - 10; O = 22; U = H - 34; }
      else { L = 34; R = B - 10; O = (YB - YA) * S + 8 + 22; U = H - 26; }
      var ym = Math.ceil(GMAX * 10) / 10;
      function GX(w) { return L + w / 360 * (R - L); }
      function GY(v) { return (O + U) / 2 - v / ym * (U - O) / 2; }
      var d = s("g", null, Fl.svg);
      s("line", { "class": "achse", x1: L, y1: GY(0), x2: R, y2: GY(0) }, d);
      s("line", { "class": "achse", x1: L, y1: O - 4, x2: L, y2: U + 4 }, d);
      [0, 90, 180, 270, 360].forEach(function (w) {
        s("line", { "class": "achse", x1: GX(w), y1: GY(0) - 3, x2: GX(w), y2: GY(0) + 3 }, d);
        if (w > 0) txt(d, GX(w), U + 16, w + "°", "klein", w === 360 ? "end" : "middle");
      });
      [ym, -ym].forEach(function (v) {
        s("line", { "class": "achse", x1: L - 3, y1: GY(v), x2: L + 3, y2: GY(v) }, d);
        txt(d, L - 5, GY(v) + 4, zahl(v, 1), "klein", "end");
      });
      txt(d, L + 4, O - 8, "Steigung ∂ᵥf", "klein");
      if (gl > 1e-3) {
        s("line", { "class": "hilfslinie blau", x1: L, y1: GY(gl), x2: R, y2: GY(gl) }, d);
        s("line", { "class": "hilfslinie", x1: L, y1: GY(-gl), x2: R, y2: GY(-gl) }, d);
      }
      var kurve = [];
      for (var i = 0; i <= 180; i++) {
        var w = i * 2, a = w * Math.PI / 180;
        kurve.push([GX(w), GY(gr[0] * Math.cos(a) + gr[1] * Math.sin(a))]);
      }
      s("polyline", { "class": "kurve", points: linienzug(kurve) }, d);
      var phiG = (Math.atan2(gr[1], gr[0]) * 180 / Math.PI + 360) % 360;
      if (gl > 1e-3) {
        s("circle", { "class": "punkt blau", cx: GX(phiG), cy: GY(gl), r: 4 }, d);
        txt(d, begrenze(GX(phiG), L + 30, R - 30), GY(gl) - 7, "Gradientenrichtung", "blau klein halo", "middle");
      }
      s("line", { "class": "hilfslinie kupfer", x1: GX(z.phi), y1: GY(0), x2: GX(z.phi), y2: GY(dv) }, d);
      s("circle", { "class": "punkt kupfer", cx: GX(z.phi), cy: GY(dv), r: 4.5 }, d);

      /* Kennzahlen und Status */
      var theta = gl > 1e-3 ? Math.acos(begrenze(dv / gl, -1, 1)) * 180 / Math.PI : NaN;
      werte.steig.textContent = zahl(dv, 2);
      werte.gl.textContent = zahl(gl, 2);
      werte.winkel.textContent = isNaN(theta) ? "–" : zahl(theta, 0) + "°";
      var st;
      if (gl < 0.04) {
        st = "Hier ist der Gradient fast null: Du stehst auf einem Gipfel oder im Pass. In keiner Richtung geht es merklich bergauf oder bergab.";
      } else {
        st = "Die Laufrichtung weicht um " + zahl(theta, 0) + "° vom Gradienten ab. Die Steigung ist die Projektion des Gradienten auf die Laufrichtung (dicker roter Abschnitt): " +
          zahl(gl, 2) + " · cos " + zahl(theta, 0) + "° = " + zahl(dv, 2) + ". ";
        if (theta < 10) st += "Fast genau die Richtung des steilsten Anstiegs.";
        else if (theta > 170) st += "Fast genau die Richtung des steilsten Abstiegs, hierhin fließt Wasser.";
        else if (Math.abs(theta - 90) < 6) st += "Du läufst nahezu auf der Höhenlinie, die Steigung ist fast null.";
        else st += dv > 0 ? "Es geht bergauf." : "Es geht bergab.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("richtungsableitung", richtungsableitung);
})(window.Interaktiv);
