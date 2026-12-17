/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/greensche-funktion.html
   =========================================================================
   Modelle: seillast.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/greensche-funktion.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere,
      linienzug = I.linienzug;

  /* =======================================================================
     MODELL: SEILLAST  (pdgl/greensche-funktion)
     Wäscheleine −F u'' = f auf [0, ℓ], u(0) = u(ℓ) = 0, ℓ = 4 m, F = 200 N.
     Greensche Funktion G(x, ξ) = x_<(ℓ − x_>)/(F ℓ) (Durchhang nach unten).
     Fall „Eine Last“: Lampe P = 19,62 N bei ξ (Regler), Messpunkt M = 1 m;
       blau P·G(x, ξ), gestrichelt P·G(x, M); Punkte zeigen P·G(M, ξ) und
       P·G(ξ, M) (gleich: Reziprozität).
     Fall „Viele Lasten“: dasselbe Gewicht auf N gleiche Punktlasten bei
       (i − ½)ℓ/N verteilt (Regler N); grau die einzelnen Zelte, blau ihre
       Summe, gestrichelt die gleichmäßige Last P x(ℓ − x)/(2 F ℓ).
     Der Durchhang ist überhöht: 10 cm entsprechen der Höhe H − 88 px.
     ======================================================================= */
  function seillast(fig) {
    var LL = 4, F = 200, P = 19.62, M = 1;
    var z = { fall: 0, xi: 2.6, n: 4 };
    var teil = geruest(fig);

    function G(x, xi) { var a = Math.min(x, xi), b = Math.max(x, xi); return a * (LL - b) / (F * LL); }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Gespannte Leine zwischen zwei Pfosten, die sich unter Punktlasten zu Zelten biegt",
      function (b) { return Math.round(begrenze(b * 0.42, 220, 280)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Last", "Art der Last",
      ["Eine Last", "Viele Lasten"], function (i) { z.fall = i; zeichne(); });
    var rXi = regler(teil.regler, {
      name: "Ort der Lampe ξ", min: 0.2, max: 3.8, schritt: 0.1, wert: z.xi,
      anzeige: function (v) { return zahl(v, 1) + " m"; }
    }, function (v) { z.xi = v; zeichne(); });
    var rN = regler(teil.regler, {
      name: "Zahl der Teillasten N", min: 1, max: 40, schritt: 1, wert: z.n,
      anzeige: function (v) { return String(v); }
    }, function (v) { z.n = v; zeichne(); });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.fall);
      rXi.input.parentElement.style.display = z.fall === 0 ? "" : "none";
      rN.input.parentElement.style.display = z.fall === 1 ? "" : "none";
      f.leeren();
      var g = s("g", null, f.svg);
      var links = 30, rechts = B - 30, oben = 40;
      var X = function (x) { return links + x / LL * (rechts - links); };
      var Y = function (u) { return oben + u / 0.10 * (H - oben - 48); };
      // Pfosten und Ruhelage
      s("line", { "class": "achse", x1: X(0), y1: oben - 22, x2: X(0), y2: H - 10 }, g);
      s("line", { "class": "achse", x1: X(LL), y1: oben - 22, x2: X(LL), y2: H - 10 }, g);
      s("line", { "class": "hilfslinie", x1: X(0), y1: Y(0), x2: X(LL), y2: Y(0) }, g);
      var i, x, satz;

      if (z.fall === 0) {
        var zelt = [[X(0), Y(0)], [X(z.xi), Y(P * G(z.xi, z.xi))], [X(LL), Y(0)]];
        var zeltM = [[X(0), Y(0)], [X(M), Y(P * G(M, M))], [X(LL), Y(0)]];
        s("polyline", { "class": "figur vorher", points: linienzug(zeltM) }, g);
        s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(zelt) }, g);
        // Lampe
        var yl = Y(P * G(z.xi, z.xi));
        s("line", { "class": "achse", x1: X(z.xi), y1: yl, x2: X(z.xi), y2: yl + 12 }, g);
        s("circle", { "class": "punkt blau", cx: X(z.xi), cy: yl + 17, r: 6 }, g);
        // Messpunkte
        var uM = P * G(M, z.xi);
        s("line", { "class": "hilfslinie", x1: X(M), y1: oben - 14, x2: X(M), y2: H - 18 }, g);
        txt(g, X(M), oben - 18, "Messpunkt", "klein", "middle");
        s("circle", { "class": "punkt kupfer", cx: X(M), cy: Y(uM), r: 4.5 }, g);
        s("circle", { "class": "punkt kupfer", cx: X(z.xi), cy: Y(uM), r: 4.5 }, g);
        txt(g, X(z.xi), H - 6, "ξ = " + zahl(z.xi, 1) + " m", "klein blau", "middle");
        satz = "Lampe bei ξ = " + zahl(z.xi, 1) + " m: Durchhang dort " + zahl(100 * P * G(z.xi, z.xi), 1) +
          " cm, am Messpunkt (1 m) " + zahl(100 * uM, 2) + " cm. Hinge die Lampe am Messpunkt (gestrichelt), wäre der Durchhang bei " +
          zahl(z.xi, 1) + " m ebenfalls " + zahl(100 * P * G(z.xi, M), 2) + " cm: G(x, ξ) = G(ξ, x).";
      } else {
        var n = z.n, teilP = P / n, summe = [], k, pkt = [];
        for (k = 0; k < n; k++) pkt.push((k + 0.5) * LL / n);
        pkt.forEach(function (xi) {
          if (n <= 20) s("polyline", { "class": "kurve schwach", fill: "none",
            points: linienzug([[X(0), Y(0)], [X(xi), Y(teilP * G(xi, xi))], [X(LL), Y(0)]]) }, g);
        });
        var knoten = [0].concat(pkt, [LL]), maxAbw = 0;
        knoten.forEach(function (xx) {
          var u = 0;
          pkt.forEach(function (xi) { u += teilP * G(xx, xi); });
          summe.push([X(xx), Y(u)]);
        });
        var glatt = [];
        for (i = 0; i <= 100; i++) {
          x = LL * i / 100;
          var ug = P * x * (LL - x) / (2 * F * LL);
          glatt.push([X(x), Y(ug)]);
          var us = 0;
          pkt.forEach(function (xi) { us += teilP * G(x, xi); });
          maxAbw = Math.max(maxAbw, Math.abs(us - ug));
        }
        s("polyline", { "class": "figur vorher", points: linienzug(glatt) }, g);
        s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(summe) }, g);
        pkt.forEach(function (xi) {
          var u = 0;
          pkt.forEach(function (xj) { u += teilP * G(xi, xj); });
          s("circle", { "class": "punkt blau", cx: X(xi), cy: Y(u) + 4, r: begrenze(7 / Math.sqrt(n), 1.6, 6) }, g);
        });
        satz = "N = " + n + " Teillasten zu je " + zahl(teilP, n < 10 ? 2 : 3) + " N: Die Summe der Zelte ist ein Vieleck mit Ecken an den Lasten. " +
          "Größter Unterschied zur gleichmäßig verteilten Last (gestrichelt, Durchhang in der Mitte " + zahl(100 * P * LL / (8 * F), 2) + " cm): " +
          zahl(10 * 100 * maxAbw, 2) + " mm.";
      }
      txt(g, X(0) + 4, H - 6, "0", "klein", "start");
      txt(g, X(LL) - 4, H - 6, "4 m", "klein", "end");
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("seillast", seillast);
})(window.Interaktiv);
