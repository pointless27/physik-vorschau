/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/sturm-liouville.html
   =========================================================================
   Modelle: trommelmoden.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/sturm-liouville.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: TROMMELMODEN  (pdgl/sturm-liouville)
     Eigenschwingung (m, n) der Kreismembran mit festem Rand:
       u(r, φ) = J_m(x_mn · r/R) · cos(m φ),  Frequenz f_mn ∝ x_mn.
     J_m aus der Integraldarstellung (1/π) ∫_0^π cos(mτ − x sin τ) dτ
     (Simpson, 64 Teile; für x ≤ 12 genauer als 1e-6).
     Oben: Draufsicht in Polarzellen (blau = Auslenkung nach oben, rot =
     nach unten, Deckkraft ∝ |u|), Knotenkreise bei r = x_mk/x_mn · R (k < n)
     und m Knotendurchmesser. Unten: Frequenzleiter f/f_01 von 0 bis 4,
     oben die Saite (1, 2, 3, 4), darunter die neun Trommelmoden.
     ======================================================================= */
  function trommelmoden(fig) {
    // Nullstellen x_mn von J_m (m = 0 … 4, n = 1 … 3)
    var NULL = [
      [2.404826, 5.520078, 8.653728],
      [3.831706, 7.015587, 10.173468],
      [5.135622, 8.417244, 11.619841],
      [6.380162, 9.761023, 13.015201],
      [7.588342, 11.064709, 14.372537]
    ];
    var MODEN = [[0, 1], [1, 1], [2, 1], [0, 2], [3, 1], [1, 2], [4, 1], [2, 2], [0, 3]];
    var NR = 20, NS = 72;
    var z = { wahl: 0 };
    var teil = geruest(fig);

    function besselJ(m, x) {
      var n = 64, h = Math.PI / n, summe = 0;
      for (var i = 0; i <= n; i++) {
        var t = i * h, w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
        summe += w * Math.cos(m * t - x * Math.sin(t));
      }
      return summe * h / 3 / Math.PI;
    }
    function xmn(mode) { return NULL[mode[0]][mode[1] - 1]; }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Draufsicht auf eine Eigenschwingung einer runden Trommel mit Knotenlinien, darunter die Frequenzen der Trommel im Vergleich zu den Obertönen einer Saite",
      function (b) { return Math.round(Math.min(b - 40, 300) + 128); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Eigenschwingung (m, n)", "Eigenschwingung der Trommel wählen",
      MODEN.map(function (md) { return md[0] + ", " + md[1]; }),
      function (i) { z.wahl = i; zeichne(); });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.wahl);
      f.leeren();
      var g = s("g", null, f.svg);
      var mode = MODEN[z.wahl], m = mode[0], n = mode[1], x = xmn(mode);

      // ---- Draufsicht ----
      var D = Math.min(B - 40, 300), Rp = D / 2 - 6, cx = B / 2, cy = D / 2 + 4;
      var max = 0, prof = [], i, j;
      for (i = 0; i < NR; i++) {
        var v = besselJ(m, x * (i + 0.5) / NR);
        prof.push(v);
        if (Math.abs(v) > max) max = Math.abs(v);
      }
      for (i = 0; i < NR; i++) {
        var r1 = Rp * i / NR, r2 = Rp * (i + 1) / NR;
        var anz = m === 0 ? 1 : NS;
        for (j = 0; j < anz; j++) {
          var p1 = 2 * Math.PI * j / anz, p2 = 2 * Math.PI * (j + 1) / anz;
          var u = prof[i] / max * (m === 0 ? 1 : Math.cos(m * (p1 + p2) / 2));
          var deck = Math.min(0.85, 0.04 + 0.8 * Math.abs(u));
          var kl = u >= 0 ? "flaeche" : "flaeche kupfer";
          var el;
          if (m === 0) {
            // ganzer Ring als Pfad mit zwei Kreisen (evenodd)
            el = s("path", { "class": kl, "fill-rule": "evenodd",
              d: ring(cx, cy, r2) + " " + (r1 > 0 ? ring(cx, cy, r1) : "") }, g);
          } else {
            el = s("polygon", { "class": kl, points: [
              [cx + r1 * Math.cos(p1), cy - r1 * Math.sin(p1)],
              [cx + r2 * Math.cos(p1), cy - r2 * Math.sin(p1)],
              [cx + r2 * Math.cos(p2), cy - r2 * Math.sin(p2)],
              [cx + r1 * Math.cos(p2), cy - r1 * Math.sin(p2)]
            ].map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") }, g);
          }
          el.setAttribute("style", "fill-opacity:" + deck.toFixed(2));
        }
      }
      // Rand und Knotenlinien
      s("circle", { "class": "achse", cx: cx, cy: cy, r: Rp }, g);
      for (var k = 1; k < n; k++) {
        s("circle", { "class": "kurve", fill: "none", cx: cx, cy: cy, r: (Rp * NULL[m][k - 1] / x).toFixed(1) }, g);
      }
      for (k = 0; k < m; k++) {
        var phi = (2 * k + 1) * Math.PI / (2 * m);
        s("line", { "class": "kurve", x1: (cx + Rp * Math.cos(phi)).toFixed(1), y1: (cy - Rp * Math.sin(phi)).toFixed(1),
          x2: (cx - Rp * Math.cos(phi)).toFixed(1), y2: (cy + Rp * Math.sin(phi)).toFixed(1) }, g);
      }

      // ---- Frequenzleiter ----
      var links = 70, rechts = B - 16, yS = D + 38, yT = D + 82;
      var X = function (v) { return links + v / 4 * (rechts - links); };
      s("line", { "class": "achse", x1: links, y1: yS, x2: rechts, y2: yS }, g);
      s("line", { "class": "achse", x1: links, y1: yT, x2: rechts, y2: yT }, g);
      txt(g, links - 8, yS + 4, "Saite", "klein", "end");
      txt(g, links - 8, yT + 4, "Trommel", "klein", "end");
      for (k = 1; k <= 4; k++) {
        s("line", { "class": "kurve schwach", x1: X(k), y1: yS - 9, x2: X(k), y2: yS + 9 }, g);
        txt(g, X(k), yS - 13, String(k), "klein", "middle");
      }
      MODEN.forEach(function (md, idx) {
        var v = xmn(md) / NULL[0][0], aktiv = idx === z.wahl;
        s("line", { "class": aktiv ? "kurve kupfer" : "kurve blau duenn",
          x1: X(v), y1: yT - (aktiv ? 13 : 9), x2: X(v), y2: yT + (aktiv ? 13 : 9) }, g);
        if (aktiv) txt(g, X(v), yT + 28, zahl(v, 2), "klein kupfer", "middle");
      });
      txt(g, rechts, yT + 28, "f / f₀₁", "klein", "end");

      var kreise = n - 1, verh = x / NULL[0][0];
      var satz = "(" + m + ", " + n + "): " + m + " Knotendurchmesser, " + kreise +
        (kreise === 1 ? " Knotenkreis" : " Knotenkreise") + " im Inneren. x = " + zahl(x, 3) +
        ", Frequenz " + zahl(verh, 3) + " · f₀₁.";
      if (z.wahl === 0) satz += " Grundschwingung: das ganze Fell schwingt gleichphasig.";
      else satz += Math.abs(verh - Math.round(verh)) < 0.06
        ? " Liegt zufällig nahe an einem ganzzahligen Vielfachen."
        : " Kein ganzzahliges Vielfaches des Grundtons.";
      teil.status.textContent = satz;
    }

    function ring(cx, cy, r) {
      return "M" + (cx + r).toFixed(1) + "," + cy.toFixed(1) +
        " A" + r.toFixed(1) + "," + r.toFixed(1) + " 0 1 0 " + (cx - r).toFixed(1) + "," + cy.toFixed(1) +
        " A" + r.toFixed(1) + "," + r.toFixed(1) + " 0 1 0 " + (cx + r).toFixed(1) + "," + cy.toFixed(1) + " Z";
    }

    zeichne();
  }

  I.modell("trommelmoden", trommelmoden);
})(window.Interaktiv);
