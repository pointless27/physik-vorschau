/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/linsen.html
   =========================================================================
   Modelle: linsenbild.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/linsen.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, pfeil = I.pfeil,
      werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: LINSENBILD  (optik/linsen)
     Dünne Linse (Brennweite f = +10 cm oder −10 cm), Gegenstand der Höhe
     G = 5 cm im Abstand a links der Linse. Vorzeichen wie auf der Seite:
     Licht von links, b > 0 = reelles Bild rechts, b < 0 = virtuell links,
     Höhen nach oben positiv.
       Abbildungsgleichung  1/a + 1/b = 1/f   →  b = a f / (a − f)
       Maßstab              M = B/G = −b/a
     Drei ausgezeichnete Strahlen ab der Gegenstandsspitze (−a, G):
       1 Parallelstrahl:    an der Linse Höhe G,           danach Steigung −G/f
       2 Mittelpunktstrahl: an der Linse Höhe 0,           danach Steigung −G/a
       3 Brennpunktstrahl:  an der Linse Höhe −G f/(a − f), danach parallel
     Alle drei gehen (bzw. ihre Verlängerungen gehen) durch (b, B).
     Gleicher Maßstab in x und y; Bildausschnitt −55 cm … +65 cm.
     ======================================================================= */
  function linsenbild(fig) {
    var LINSEN = [
      { name: "Sammellinse", f: 10 },
      { name: "Zerstreuungslinse", f: -10 }
    ];
    var G = 6, LINKS = 45, BREITE = 100;
    var z = { linse: 0, a: 25 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Gegenstand vor einer dünnen Linse mit drei ausgezeichneten Strahlen und dem entstehenden Bild",
      function (b) { return Math.round(begrenze(b * 0.5, 230, 330)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Linse", "Art der Linse",
      LINSEN.map(function (l) { return l.name; }), function (i) { z.linse = i; zeichne(); });
    regler(teil.regler, {
      name: "Gegenstandsweite a", min: 3, max: 42, schritt: 0.5, wert: z.a,
      anzeige: function (v) { return zahl(v, 1) + " cm"; }
    }, function (v) { z.a = v; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["b", "Bildweite b"], ["M", "Maßstab M"], ["art", "Bild"]
    ]);

    function zeichne() {
      var fl = flaeche, B = fl.b, H = fl.h;
      if (!B) return;
      var f = LINSEN[z.linse].f, a = z.a;
      var k = B / BREITE;                     /* Pixel pro cm */
      var x0 = LINKS * k, y0 = H / 2;         /* Linsenmitte */
      function X(x) { return x0 + x * k; }
      function Y(y) { return y0 - y * k; }

      markiere(knoepfe, z.linse);
      fl.leeren();
      var g = s("g", null, fl.svg);

      var unendlich = Math.abs(a - f) < 0.26;
      var b = unendlich ? Infinity : a * f / (a - f);
      var M = unendlich ? Infinity : -b / a;
      var Bh = M * G;

      /* Achse, Linse, Brennpunkte */
      s("line", { "class": "achse", x1: 0, y1: y0, x2: B, y2: y0 }, g);
      var hh = H / 2 - 12, w = 7;
      var d = f > 0
        ? "M" + x0 + " " + (y0 - hh) + "Q" + (x0 + 2 * w) + " " + y0 + " " + x0 + " " + (y0 + hh) +
          "Q" + (x0 - 2 * w) + " " + y0 + " " + x0 + " " + (y0 - hh) + "Z"
        : "M" + (x0 - w) + " " + (y0 - hh) + "L" + (x0 + w) + " " + (y0 - hh) +
          "Q" + (x0 - w * 0.6) + " " + y0 + " " + (x0 + w) + " " + (y0 + hh) +
          "L" + (x0 - w) + " " + (y0 + hh) + "Q" + (x0 + w * 0.6) + " " + y0 + " " + (x0 - w) + " " + (y0 - hh) + "Z";
      s("path", { "class": "flaeche", d: d }, g);
      s("path", { "class": "kurve duenn", d: d, fill: "none" }, g);
      [[-Math.abs(f), f > 0 ? "F" : "F′"], [Math.abs(f), f > 0 ? "F′" : "F"],
       [-2 * Math.abs(f), "2f"], [2 * Math.abs(f), "2f"]].forEach(function (p) {
        var x = X(p[0]);
        if (p[1] === "2f") {
          s("line", { "class": "achse", x1: x, y1: y0 - 4, x2: x, y2: y0 + 4 }, g);
          if (B >= 480) txt(g, x, y0 + 16, "2|f|", "klein halo", "middle");  /* Handy: nur Strich */
        } else {
          s("circle", { "class": "punkt", cx: x, cy: y0, r: 3 }, g);
          txt(g, x, y0 + 16, p[1], "klein halo", "middle");
        }
      });

      /* Gegenstand */
      var xg = X(-a), yg = Y(G);
      pfeil(g, xg, y0, xg, yg, "");

      /* Die drei Strahlen: Höhe an der Linse y_L und Steigung danach m */
      var strahlen = [
        { yL: G, m: -G / f, kl: "kurve blau" },
        { yL: 0, m: -G / a, kl: "kurve kupfer" },
        { yL: unendlich ? null : -G * f / (a - f), m: 0, kl: "kurve" }
      ];
      var xRand = BREITE - LINKS;  /* rechter Rand in cm */
      strahlen.forEach(function (st, i) {
        if (st.yL === null) return;
        /* vor der Linse */
        s("line", { "class": st.kl, x1: xg, y1: yg, x2: x0, y2: Y(st.yL) }, g);
        /* hinter der Linse bis zum Rand */
        s("line", { "class": st.kl, x1: x0, y1: Y(st.yL), x2: X(xRand), y2: Y(st.yL + st.m * xRand) }, g);
        /* virtuelles Bild: Verlängerung nach links bis zum Bildpunkt */
        if (!unendlich && b < 0) {
          s("line", { "class": "hilfslinie", x1: x0, y1: Y(st.yL), x2: X(b), y2: Y(st.yL + st.m * b) }, g);
        }
        /* Brennpunktstrahl: Hilfslinie zum gegenstandsseitigen Brennpunkt */
        if (i === 2) {
          var xF = -f;   /* F liegt bei −f (Sammellinse links, Zerstreuungslinse rechts) */
          if (f < 0) s("line", { "class": "hilfslinie", x1: x0, y1: Y(st.yL), x2: X(xF), y2: y0 }, g);
          else if (a < f) s("line", { "class": "hilfslinie", x1: X(xF), y1: y0, x2: xg, y2: yg }, g);
        }
        /* Zerstreuungslinse: Parallelstrahl scheint von F′ (links) zu kommen */
        if (i === 0 && f < 0) {
          s("line", { "class": "hilfslinie", x1: X(f), y1: y0, x2: x0, y2: Y(st.yL) }, g);
        }
      });

      /* Bild */
      var imBild = !unendlich && X(b) > 4 && X(b) < B - 4 && Math.abs(Bh) * k < H / 2 - 6;
      if (!unendlich) {
        var pb = pfeil(g, X(b), y0, X(b), Y(Bh), "blau");
        if (pb && b < 0) pb.setAttribute("style", "opacity:0.6");
      }
      txt(g, xg, Y(G) - 8, "G", "klein halo", "middle");
      if (imBild) {
        /* bei der Zerstreuungslinse ist über der Achse kein Platz: Schild unter die Achse */
        var ySchild = f < 0 ? y0 + 34 : Bh > 0 ? Y(Bh) - 8 : Y(Bh) + 16;
        txt(g, X(b), ySchild, b < 0 ? "virtuelles Bild" : "Bild", "klein blau halo", "middle");
      }

      /* Werte und Satz */
      if (unendlich) {
        werte.b.textContent = "unendlich";
        werte.M.textContent = "–";
        werte.art.textContent = "kein Bild";
      } else {
        werte.b.textContent = zahl(b, 1) + " cm";
        werte.M.textContent = zahl(M, 2);
        werte.art.textContent = b > 0 ? "reell" : "virtuell";
      }

      var satz = "a = " + zahl(a, 1) + " cm. ";
      if (unendlich) {
        satz += "Der Gegenstand steht im Brennpunkt. Hinter der Linse laufen die Strahlen parallel, " +
          "es entsteht kein Bild in endlicher Entfernung.";
      } else {
        var groesse = Math.abs(M) > 1.005 ? "vergrößert" : Math.abs(M) < 0.995 ? "verkleinert" : "gleich groß";
        satz += (b > 0 ? "Reelles, umgekehrtes" : "Virtuelles, aufrechtes") + " Bild, " + groesse +
          ", bei b = " + zahl(b, 1) + " cm" + (b < 0 ? " (vor der Linse, auf der Seite des Gegenstands)" : "") +
          ". ";
        if (f > 0 && b > 0 && Math.abs(a - 2 * f) < 0.26) satz += "Bei a = 2f wird 1 : 1 abgebildet. ";
        if (!imBild) satz += "Das Bild liegt außerhalb der Grafik. ";
        if (f < 0) satz += "Eine Zerstreuungslinse liefert immer ein verkleinertes virtuelles Bild.";
        else if (b < 0) satz += "So arbeitet eine Lupe: Durch die Linse sieht man das Bild vergrößert.";
        else if (M < -1.005) satz += "So arbeitet ein Projektor.";
        else if (M > -0.995) satz += "So arbeiten Kamera und Auge.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("linsenbild", linsenbild);
})(window.Interaktiv);
