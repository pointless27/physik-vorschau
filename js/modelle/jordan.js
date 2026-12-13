/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/jordan.html
   =========================================================================
   Modelle: verschmelzen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/jordan.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, werteLeiste = I.werteLeiste,
      geruest = I.geruest, regler = I.regler;

  /* =======================================================================
     MODELL: VERSCHMELZEN  (lineare-algebra/jordan)
     Matrix A(ε) = (1 1 | 0 1+ε). Eigenwerte 1 und 1+ε, Eigenvektoren
     v₁ = (1, 0) (blau) und v₂ = (1, ε) (rot). Der feste Startvektor
     x₀ = (0, 1) wird zerlegt: x₀ = c₁v₁ + c₂v₂ mit c₂ = 1/ε, c₁ = −1/ε.
     Je kleiner ε, desto enger liegen die Eigenrichtungen und desto
     größer und gegenläufiger die Anteile (Pfeile laufen aus dem Bild,
     Werte stehen in der Leiste). Bei ε = 0 bleibt nur v₁; x₀ ist dann
     Hauptvektor: (A − E)x₀ = v₁.
     ======================================================================= */
  var XG = 3.1, YO = 1.95, YU = 1.25;   /* Weltausschnitt */

  function verschmelzen(fig) {
    var z = { eps: 0.5 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Ebene mit zwei Eigenrichtungen (blau und rot) und der Zerlegung des Startvektors x0 in Anteile längs dieser Richtungen",
      function (b) { return Math.min(b, 560) * (YO + YU) / (2 * XG); }, zeichnen);
    regler(teil.bedienung, { name: "Abstand der Eigenwerte", min: 0, max: 1, schritt: 0.05, wert: z.eps,
      anzeige: function (w) { return "ε = " + zahl(w, 2); } },
      function (w) { z.eps = Math.round(w * 100) / 100; zeichnen(); });
    var werte = werteLeiste(teil.bedienung,
      [["lam", "Eigenwerte"], ["winkel", "Winkel zwischen v₁ und v₂"], ["anteile", "Anteile c₁, c₂"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var S = H / (YO + YU);
      var ox = B / 2, oy = YO * S;
      var xg = (B / 2) / S;   /* halbe Breite in Welteinheiten */
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }

      var k;
      for (k = -Math.floor(xg); k <= Math.floor(xg); k++) {
        s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, Fl.svg);
      }
      for (k = -1; k <= 1; k++) {
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      }
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);

      /* Pfeil vom Punkt p nach q; ragt q aus dem Bild, endet die Linie am
         Rand ohne Spitze. */
      function innen(p) { return Math.abs(p[0]) <= xg - 0.05 && p[1] <= YO - 0.05 && p[1] >= -YU + 0.05; }
      function zeigePfeil(p, q, klasse) {
        if (innen(q)) { pfeil(Fl.svg, X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), klasse); return; }
        var lo = 0, hi = 1, m, r;
        for (var i = 0; i < 30; i++) {
          m = (lo + hi) / 2;
          r = [p[0] + m * (q[0] - p[0]), p[1] + m * (q[1] - p[1])];
          if (innen(r)) lo = m; else hi = m;
        }
        r = [p[0] + lo * (q[0] - p[0]), p[1] + lo * (q[1] - p[1])];
        s("line", { "class": "kurve duenn " + klasse.replace(" duenn", ""), x1: X(p[0]), y1: Y(p[1]), x2: X(r[0]), y2: Y(r[1]) }, Fl.svg);
      }

      var e = z.eps;
      var x0 = [0, 1];
      /* Eigengeraden */
      s("line", { "class": "hilfslinie blau", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      var st, l2 = Math.sqrt(1 + e * e);
      if (e > 0) {
        var r = xg * 1.1;
        s("line", { "class": "hilfslinie kupfer", x1: X(-r), y1: Y(-r * e), x2: X(r), y2: Y(r * e) }, Fl.svg);
        var c2 = 1 / e, c1 = -1 / e;
        var b = [c2, c2 * e];
        /* Parallelogramm: x₀ = c₁v₁ + c₂v₂ */
        zeigePfeil([0, 0], b, "kupfer duenn");
        zeigePfeil(b, x0, "blau duenn");
        pfeil(Fl.svg, X(0), Y(0), X(x0[0]), Y(x0[1]), "text");
        /* Einheitsvektoren der Eigenrichtungen */
        pfeil(Fl.svg, X(0), Y(0), X(1), Y(0), "blau");
        pfeil(Fl.svg, X(0), Y(0), X(1 / l2), Y(e / l2), "kupfer");
        txt(Fl.svg, X(1) + 4, Y(0) + 16, "v₁", "blau halo", "middle");
        txt(Fl.svg, X(1 / l2) + 10, Y(e / l2) - 6, "v₂", "kupfer halo", "start");
        werte.lam.textContent = "1 und " + zahl(1 + e, 2);
        werte.winkel.textContent = zahl(Math.atan(e) * 180 / Math.PI, 1) + "°";
        werte.anteile.textContent = zahl(c1, 1) + " und +" + zahl(c2, 1);
        st = e >= 0.5 ?
          "Der Startvektor x₀ (schwarz) ist die Summe eines Stücks längs v₂ (rot) und eines Stücks längs v₁ (blau). Verkleinere ε." :
          "Die Eigenrichtungen liegen nur noch " + zahl(Math.atan(e) * 180 / Math.PI, 1) +
          "° auseinander. Um x₀ zu bilden, braucht man zwei riesige, fast entgegengesetzte Anteile (±" + zahl(c2, 0) + "), die sich fast aufheben.";
      } else {
        pfeil(Fl.svg, X(0), Y(0), X(1), Y(0), "blau");
        pfeil(Fl.svg, X(0), Y(0), X(x0[0]), Y(x0[1]), "kupfer");
        txt(Fl.svg, X(1) + 4, Y(0) + 16, "v₁", "blau halo", "middle");
        txt(Fl.svg, X(0) + 10, Y(1) + 4, "w = x₀", "kupfer halo", "start");
        werte.lam.textContent = "1 (doppelt)";
        werte.winkel.textContent = "verschmolzen";
        werte.anteile.textContent = "keine Zerlegung möglich";
        st = "ε = 0: Es gibt nur noch eine Eigenrichtung, A ist ein Jordan-Block. An die Stelle von v₂ tritt der Hauptvektor w = x₀ mit (A − E)w = v₁. In der Lösung von ẋ = Ax steht dafür ein Faktor t.";
      }
      if (e > 0) txt(Fl.svg, X(0) - 8, Y(1) - 4, "x₀", "halo", "end");
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, Fl.svg);
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("verschmelzen", verschmelzen);
})(window.Interaktiv);
