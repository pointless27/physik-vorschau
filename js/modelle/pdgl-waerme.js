/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/pdgl-waerme.html
   =========================================================================
   Modelle: waermeglaettung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/pdgl-waerme.js"></script>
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
     MODELL: WAERMEGLAETTUNG  (pdgl/pdgl-waerme)
     u_t = u_xx auf 0 < x < 1 (Länge L = 1, Zeit in Einheiten L²/D),
     exakte Lösung als Fourierreihe mit NMAX Moden.
     Fall 0, Buckel mit Zacken (kalte Enden, Dirichlet):
             u0 = 0,7 sin(πx) + 0,18 sin(9πx) + 0,12 sin(23πx) + 0,08 sin(41πx)
             jede Mode klingt mit e^(−n²π²t) ab.
     Fall 1, heißes Ende: u(0) = 1, u(1) = 0, u0 = 0.
             u = (1 − x) − Σ 2/(nπ) sin(nπx) e^(−n²π²t)
     Fall 2, isolierte Enden (Neumann), links warm: u0 = 1 für x < ½.
             u = ½ + Σ 2 sin(nπ/2)/(nπ) cos(nπx) e^(−n²π²t)
     Für t < 10⁻⁴ in Fall 1 und 2 stattdessen die Lösung des unendlich
     langen Stabs mit erfc.
     Zeitregler p ∈ [0, 100], t = 0,3 (p/100)³ (fein am Anfang).
     ======================================================================= */
  function waermeglaettung(fig) {
    var FAELLE = ["Buckel mit Zacken", "heißes Ende", "isolierte Enden"];
    var NMAX = 400, TMAX = 0.3;
    var ZACKEN = [[1, 0.7], [9, 0.18], [23, 0.12], [41, 0.08]];
    var START = [12, 40, 35];          // Regler-Startwert je Fall
    var z = { fall: 0, p: START[0] };
    var teil = geruest(fig);

    function zeit(p) { return TMAX * Math.pow(p / 100, 3); }

    /* komplementäre Fehlerfunktion (Näherung, Fehler unter 2 · 10⁻⁷) */
    function erfc(x) {
      var a = Math.abs(x), q = 1 / (1 + 0.5 * a);
      var p = q * Math.exp(-a * a - 1.26551223 + q * (1.00002368 + q * (0.37409196 + q * (0.09678418 +
        q * (-0.18628806 + q * (0.27886807 + q * (-1.13520398 + q * (1.48851587 +
        q * (-0.82215223 + q * 0.17087277)))))))));
      return x >= 0 ? p : 2 - p;
    }

    function anfang(x) {
      if (z.fall === 0) {
        var u = 0;
        ZACKEN.forEach(function (m) { u += m[1] * Math.sin(m[0] * Math.PI * x); });
        return u;
      }
      if (z.fall === 1) return x === 0 ? 1 : 0;
      return x < 0.5 ? 1 : 0;
    }

    function loesung(x, t) {
      if (t <= 0) return anfang(x);
      var u = 0, n, d;
      /* sehr kleine Zeiten: Die Reihe bräuchte mehr als NMAX Glieder. Die
         Wärme hat das andere Ende noch nicht erreicht, deshalb gilt dort die
         Lösung für den unendlich langen Stab. */
      if (t < 1e-4 && z.fall === 1) return erfc(x / (2 * Math.sqrt(t)));
      if (t < 1e-4 && z.fall === 2) return 0.5 * erfc((x - 0.5) / (2 * Math.sqrt(t)));
      if (z.fall === 0) {
        ZACKEN.forEach(function (m) {
          u += m[1] * Math.sin(m[0] * Math.PI * x) * Math.exp(-m[0] * m[0] * Math.PI * Math.PI * t);
        });
        return u;
      }
      if (z.fall === 1) {
        u = 1 - x;
        for (n = 1; n <= NMAX; n++) {
          d = Math.exp(-n * n * Math.PI * Math.PI * t);
          if (d < 1e-9) break;
          u -= 2 / (n * Math.PI) * Math.sin(n * Math.PI * x) * d;
        }
        return u;
      }
      u = 0.5;
      for (n = 1; n <= NMAX; n++) {
        d = Math.exp(-n * n * Math.PI * Math.PI * t);
        if (d < 1e-9) break;
        u += 2 * Math.sin(n * Math.PI / 2) / (n * Math.PI) * Math.cos(n * Math.PI * x) * d;
      }
      return u;
    }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Temperaturprofil eines Stabs zur gewählten Zeit (blau) und zu Beginn (gestrichelt), berechnet als Fourierreihe",
      function (b) { return Math.round(begrenze(b * 0.42, 200, 270)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Anfangszustand", "Anfangsprofil und Randbedingung des Stabs",
      FAELLE, function (i) {
        z.fall = i; ab.stopp(); z.p = START[i]; rt.setze(z.p); zeichne();
      });
    var rt = regler(teil.regler, {
      name: "Zeit t (Einheiten: L²/D)", min: 0, max: 100, schritt: 0.5, wert: z.p,
      anzeige: function (p) { return zahl(zeit(p), zeit(p) < 0.01 ? 4 : 3); }
    }, function (p) { ab.stopp(); z.p = p; zeichne(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    var ab = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 12,
      hole: function () { return z.p >= 100 - 1e-6 ? 0 : z.p; },
      setze: function (p) { z.p = p; rt.setze(p); zeichne(); },
      ende: function () { return 100; }
    });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.fall);
      f.leeren();
      var gr = s("g", null, f.svg);
      var links = 40, rechts = B - 24;
      var X = function (x) { return links + x * (rechts - links); };
      var umin = z.fall === 0 ? -0.15 : 0, umax = z.fall === 0 ? 1.0 : 1.05;
      var oben = 16, unten = H - 26;
      var Y = function (u) { return unten - (u - umin) / (umax - umin) * (unten - oben); };
      var t = zeit(z.p), n = 400, i, x;

      s("line", { "class": "achse", x1: links, y1: Y(0), x2: rechts, y2: Y(0) }, gr);
      s("line", { "class": "achse", x1: links, y1: oben, x2: links, y2: unten }, gr);
      s("line", { "class": "achse", x1: rechts, y1: oben, x2: rechts, y2: unten }, gr);
      txt(gr, links, H - 8, "0", "klein", "middle");
      txt(gr, rechts, H - 8, "L", "klein", "middle");
      txt(gr, (links + rechts) / 2, H - 8, "x", "klein", "middle");

      var p0 = [], p1 = [], umaxJ = -1e9, xmax = 0;
      for (i = 0; i <= n; i++) {
        x = i / n;
        var a = anfang(x);
        if (z.fall === 1 && i === 0) a = 1;
        p0.push([X(x), Y(a)]);
        var u = loesung(x, t);
        if (z.fall === 1 && i === 0) u = 1;
        p1.push([X(x), Y(u)]);
        if (u > umaxJ) { umaxJ = u; xmax = x; }
      }
      if (z.fall === 1) {     // Anfang: Sprung am linken Rand
        p0 = [[X(0), Y(1)], [X(0), Y(0)], [X(1), Y(0)]];
      }
      if (z.fall === 2) {
        p0 = [[X(0), Y(1)], [X(0.5), Y(1)], [X(0.5), Y(0)], [X(1), Y(0)]];
        s("line", { "class": "hilfslinie", x1: links, y1: Y(0.5), x2: rechts, y2: Y(0.5) }, gr);
        txt(gr, rechts - 4, Y(0.5) - 6, "Mittelwert", "klein halo", "end");
      }
      if (z.fall === 1) {
        s("line", { "class": "hilfslinie", x1: X(0), y1: Y(1), x2: X(1), y2: Y(0) }, gr);
        txt(gr, X(0.62), Y(0.38) - 8, "Endzustand", "klein halo");
      }
      s("polyline", { "class": "figur vorher", points: linienzug(p0) }, gr);
      s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(p1) }, gr);
      if (z.fall !== 1) {
        s("circle", { "class": "punkt kupfer", cx: X(xmax).toFixed(1), cy: Y(umaxJ).toFixed(1), r: 4 }, gr);
      }

      var satz;
      if (z.fall === 0) {
        var reste = ZACKEN.map(function (m) { return Math.exp(-m[0] * m[0] * Math.PI * Math.PI * t); });
        satz = t === 0 ? "Ein breiter Buckel mit drei feinen Welligkeiten." :
          "Von den Zacken (Moden 9, 23, 41) sind noch " + zahl(100 * reste[1], 1) + " %, " +
          zahl(100 * reste[2], 1) + " % und " + zahl(100 * reste[3], 1) + " % übrig, vom Buckel " +
          zahl(100 * reste[0], 1) + " %.";
      } else if (z.fall === 1) {
        satz = t === 0 ? "Das linke Ende wird ab jetzt heiß gehalten, der Stab ist noch kalt." :
          "Die Wärme kriecht von links herein. Abweichung vom geraden Endzustand in der Mitte: " +
          zahl(Math.abs(loesung(0.5, t) - 0.5), 3) + ".";
      } else {
        satz = t === 0 ? "Links warm, rechts kalt, die Enden sind isoliert." :
          "Keine Wärme geht verloren: Die Fläche unter der Kurve bleibt gleich, das Profil strebt zum Mittelwert ½.";
      }
      if (z.fall !== 1) satz += " Höchster Wert (roter Punkt): " + zahl(umaxJ, 3) + ".";
      teil.status.textContent = "t = " + zahl(t, t < 0.01 ? 4 : 3) + ". " + satz;
    }

    zeichne();
  }

  I.modell("waermeglaettung", waermeglaettung);
})(window.Interaktiv);
