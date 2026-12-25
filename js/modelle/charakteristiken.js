/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/charakteristiken.html
   =========================================================================
   Modelle: charakteristiken.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/charakteristiken.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      abspieler = I.abspieler, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: CHARAKTERISTIKEN  (pdgl/charakteristiken)
     Dimensionslose Einheiten. Anfangsprofil u0(x) = 0,3 + exp(−x²).
     Fall 0, Transport:      u_t + c u_x = 0,       c = 1,
                             u(x,t) = u0(x − t).
     Fall 1, mit Abbau:      u_t + c u_x = −λ u,    c = 1, λ = 0,4,
                             u(x,t) = u0(x − t) · exp(−λ t).
     Fall 2, Burgers:        u_t + u u_x = 0.
       Charakteristiken x = x0 + u0(x0) t (Geraden), Brechzeit
       t* = −1/min u0' = e^{1/2}/√2 ≈ 1,166.
       Die tatsächliche (schwache) Lösung mit Stoß wird beim Laden einmal
       mit dem Godunov-Verfahren auf einem feinen Gitter berechnet und in
       Schritten von 0,02 gespeichert (exakter Riemann-Löser für den
       konvexen Fluss F(u) = u²/2). Die mehrdeutige Kurve aus den
       Charakteristiken allein (x0 + u0 t, u0) wird grau dazugezeichnet.
     ======================================================================= */
  function charakteristiken(fig) {
    var FAELLE = ["Transport", "mit Abbau", "Burgers"];
    var XMIN = -3, XMAX = 7, TMAX = 4, LAMBDA = 0.4;
    var TSTERN = Math.exp(0.5) / Math.SQRT2;
    var z = { fall: 2, t: 2 };
    var teil = geruest(fig);

    function u0(x) { return 0.3 + Math.exp(-x * x); }

    /* ---------- Godunov-Lösung der Burgers-Gleichung, einmal berechnen */
    var NX = 1000, DX = (XMAX + 2 - (XMIN - 2)) / NX, X0 = XMIN - 2;
    var DTS = 0.02, schnapp = [];
    (function rechne() {
      var u = new Float64Array(NX), neu = new Float64Array(NX), i;
      for (i = 0; i < NX; i++) u[i] = u0(X0 + (i + 0.5) * DX);
      function fluss(ul, ur) {                       // Godunov-Fluss für u²/2
        if (ul <= ur) {                              // Verdünnung
          if (ul > 0) return 0.5 * ul * ul;
          if (ur < 0) return 0.5 * ur * ur;
          return 0;
        }
        var sp = 0.5 * (ul + ur);                    // Stoß
        return sp > 0 ? 0.5 * ul * ul : 0.5 * ur * ur;
      }
      var t = 0, ziel = 0, dt = 0.4 * DX / 1.3;
      schnapp.push(Float64Array.from(u));
      while (ziel < TMAX - 1e-9) {
        ziel += DTS;
        while (t < ziel - 1e-12) {
          var h = Math.min(dt, ziel - t);
          for (i = 1; i < NX - 1; i++) {
            neu[i] = u[i] - h / DX * (fluss(u[i], u[i + 1]) - fluss(u[i - 1], u[i]));
          }
          neu[0] = u[0]; neu[NX - 1] = u[NX - 1];
          var tmp = u; u = neu; neu = tmp;
          t += h;
        }
        schnapp.push(Float64Array.from(u));
      }
    })();

    function burgersWert(x, t) {
      var k = Math.round(t / DTS), a = schnapp[Math.min(k, schnapp.length - 1)];
      var p = (x - X0) / DX - 0.5, i = Math.floor(p), w = p - i;
      i = begrenze(i, 0, NX - 2);
      return a[i] * (1 - w) + a[i + 1] * w;
    }

    function wert(x, t) {
      if (z.fall === 0) return u0(x - t);
      if (z.fall === 1) return u0(x - t) * Math.exp(-LAMBDA * t);
      return burgersWert(x, t);
    }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Profil einer transportierten Größe oben und ihre Charakteristiken im Orts-Zeit-Diagramm unten",
      function (b) { return Math.round(begrenze(b * 0.72, 330, 440)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Gleichung", "Welche Gleichung",
      FAELLE, function (i) { z.fall = i; ab.stopp(); zeichne(); });
    var rt = regler(teil.regler, {
      name: "Zeit t", min: 0, max: TMAX, schritt: 0.02, wert: z.t,
      anzeige: function (v) { return zahl(v, 2); }
    }, function (v) { ab.stopp(); z.t = v; zeichne(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    var ab = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 0.8,
      hole: function () { return z.t >= TMAX - 1e-6 ? 0 : z.t; },
      setze: function (t) { z.t = t; rt.setze(t); zeichne(); },
      ende: function () { return TMAX; }
    });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.fall);
      f.leeren();
      var g = s("g", null, f.svg);
      var links = 34, rechts = B - 12;
      var X = function (x) { return links + (x - XMIN) / (XMAX - XMIN) * (rechts - links); };
      /* obere Tafel: Profil */
      var oTop = 14, oBot = Math.round(H * 0.38);
      var UY = function (u) { return oBot - u / 1.45 * (oBot - oTop); };
      /* untere Tafel: x-t-Diagramm */
      var uTop = oBot + 30, uBot = H - 26;
      var TY = function (t) { return uBot - t / TMAX * (uBot - uTop); };

      // Achsen
      s("line", { "class": "achse", x1: links, y1: oBot, x2: rechts, y2: oBot }, g);
      s("line", { "class": "achse", x1: links, y1: oBot, x2: links, y2: oTop }, g);
      txt(g, links - 6, oTop + 8, "u", "klein", "end");
      txt(g, links - 6, UY(1) + 4, "1", "klein", "end");
      s("line", { "class": "hilfslinie", x1: links, y1: UY(1), x2: rechts, y2: UY(1) }, g);
      s("line", { "class": "achse", x1: links, y1: uBot, x2: rechts, y2: uBot }, g);
      s("line", { "class": "achse", x1: links, y1: uBot, x2: links, y2: uTop }, g);
      txt(g, links - 6, uTop + 8, "t", "klein", "end");
      txt(g, rechts, uBot + 16, "x", "klein", "end");
      for (var xm = -2; xm <= 6; xm += 2) {
        txt(g, X(xm), uBot + 16, zahl(xm, 0), "klein", "middle");
        s("line", { "class": "hilfslinie", x1: X(xm), y1: uBot, x2: X(xm), y2: uBot + 4 }, g);
      }
      for (var tm = 1; tm < TMAX; tm++) txt(g, links - 6, TY(tm) + 4, zahl(tm, 0), "klein", "end");

      // Charakteristiken
      for (var x0 = -3; x0 <= 4.01; x0 += 0.25) {
        var v = z.fall === 2 ? u0(x0) : 1;
        var tEnde = Math.min(TMAX, (XMAX - x0) / v);
        var vorn = z.fall === 2 && x0 > 0.15 && x0 < 2.2;
        s("line", { "class": vorn ? "kurve blau duenn" : "kurve schwach",
          x1: X(x0).toFixed(1), y1: TY(0), x2: X(x0 + v * tEnde).toFixed(1), y2: TY(tEnde).toFixed(1) }, g);
      }
      if (z.fall === 2) {
        var gs = s("g", { "class": "pfeil kupfer duenn" }, g);           // Farbe über currentColor
        s("line", { "class": "hilfslinie", x1: links, y1: TY(TSTERN), x2: rechts, y2: TY(TSTERN) }, gs);
        txt(g, rechts - 4, TY(TSTERN) - 5, "t* = " + zahl(TSTERN, 2), "klein kupfer halo", "end");
      }
      s("line", { "class": "kurve kupfer", x1: links, y1: TY(z.t).toFixed(1), x2: rechts, y2: TY(z.t).toFixed(1) }, g);

      // Profil: Anfang grau gestrichelt, jetzt blau
      var p0 = [], p1 = [], n = 300, i;
      for (i = 0; i <= n; i++) {
        var x = XMIN + (XMAX - XMIN) * i / n;
        p0.push([X(x), UY(u0(x))]);
        p1.push([X(x), UY(wert(x, z.t))]);
      }
      s("polyline", { "class": "figur vorher", points: linienzug(p0) }, g);
      if (z.fall === 2 && z.t > TSTERN) {
        var pm = [];
        for (i = 0; i <= 400; i++) {
          var a = -3 + 7 * i / 400, xx = a + u0(a) * z.t;
          if (xx <= XMAX) pm.push([X(xx), UY(u0(a))]);
        }
        s("polyline", { "class": "kurve schwach", fill: "none", points: linienzug(pm) }, g);
      }
      s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(p1) }, g);

      var satz;
      if (z.fall === 0) {
        satz = "Transport mit c = 1: Alle Charakteristiken sind parallel, das Profil rückt starr um " + zahl(z.t, 2) + " nach rechts.";
      } else if (z.fall === 1) {
        satz = "Transport mit Abbau (λ = 0,4): Dieselben Charakteristiken, aber längs jeder fällt u wie e^(−λt). Das Profil hat jetzt noch " +
          zahl(100 * Math.exp(-LAMBDA * z.t), 0) + " % seiner Anfangshöhe.";
      } else if (z.t < TSTERN) {
        satz = "Burgers: Hohe Werte laufen schneller. Die Vorderseite des Buckels wird steiler; bei t* = " + zahl(TSTERN, 2) +
          " kreuzen sich die ersten Charakteristiken (blau).";
      } else {
        satz = "Burgers nach der Brechzeit: Die Charakteristiken allein ergäben die überhängende graue Kurve. Die wirkliche Lösung springt (Stoß) und behält dabei die Fläche unter dem Profil.";
      }
      teil.status.textContent = "t = " + zahl(z.t, 2) + ". " + satz;
    }

    zeichne();
  }

  I.modell("charakteristiken", charakteristiken);
})(window.Interaktiv);
