/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/interferenz.html
   =========================================================================
   Modelle: airy.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/interferenz.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: AIRY  (optik/interferenz)
     Fabry-Pérot ohne Absorption, Reflexionsgrad R je Spiegelfläche.
       Finesse-Koeffizient  F = 4R/(1 − R)²
       Airy                 I_t/I_e = 1/(1 + F sin²(δ/2)),  I_r/I_e = 1 − I_t/I_e
       Finesse (exakt)      𝓕 = π / (2 arcsin((1 − R)/(2√R)))
     Aufgetragen über die Umlaufphase δ von −π bis 5π (drei Maxima).
     ======================================================================= */
  function airy(fig) {
    var STUFEN = [
      { name: "4 % (Glas)", R: 0.04 },
      { name: "30 %", R: 0.30 },
      { name: "70 %", R: 0.70 },
      { name: "90 %", R: 0.90 },
      { name: "99 %", R: 0.99 }
    ];
    var z = { stufe: 2 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Durchgelassene und reflektierte Intensität eines Fabry-Pérot-Etalons über der Umlaufphase",
      function (b) { return Math.round(begrenze(b * 0.5, 220, 300)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Reflexionsgrad R", "Reflexionsgrad der beiden Flächen",
      STUFEN.map(function (st) { return st.name; }), function (i) { z.stufe = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["fin", "Finesse"], ["min", "Durchlass im Minimum"], ["breite", "Breite der Maxima"]
    ]);

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var R = STUFEN[z.stufe].R;
      var F = 4 * R / ((1 - R) * (1 - R));
      /* Für (1 − R)/(2√R) ≥ 1 sinkt der Durchlass nie auf die Hälfte: keine Halbwertsbreite */
      var arg = (1 - R) / (2 * Math.sqrt(R));
      var fin = arg < 1 ? Math.PI / (2 * Math.asin(arg)) : null;
      var tmin = 1 / (1 + F);

      markiere(knoepfe, z.stufe);
      f.leeren();
      var g = s("g", null, f.svg);
      var li = 34, re = B - 12, ob = 14, un = H - 30;
      var d0 = -Math.PI, d1 = 5 * Math.PI;
      function X(d) { return li + (d - d0) / (d1 - d0) * (re - li); }
      function Y(v) { return un - v * (un - ob); }

      /* Achsen und Teilung */
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: ob, x2: li, y2: un }, g);
      [0, 0.5, 1].forEach(function (v) {
        s("line", { "class": "hilfslinie", x1: li, y1: Y(v), x2: re, y2: Y(v) }, g);
        txt(g, li - 5, Y(v) + 4, zahl(v, v === 0.5 ? 1 : 0), "klein", "end");
      });
      ["0", "2π", "4π"].forEach(function (nm, i) {
        var x = X(2 * Math.PI * i);
        s("line", { "class": "achse", x1: x, y1: un, x2: x, y2: un + 4 }, g);
        txt(g, x, un + 17, "δ = " + nm, "klein", "middle");
      });

      /* Kurven */
      /* n durch 6 teilbar: Dann liegt bei δ = 0, 2π und 4π je ein Punkt genau auf der Spitze */
      var n = 6 * Math.ceil(Math.max(400, (re - li) * 2) / 6);
      var pt = [], pr = [];
      for (var i = 0; i <= n; i++) {
        var d = d0 + (d1 - d0) * i / n;
        var sn = Math.sin(d / 2);
        var It = 1 / (1 + F * sn * sn);
        pt.push(X(d).toFixed(1) + "," + Y(It).toFixed(1));
        pr.push(X(d).toFixed(1) + "," + Y(1 - It).toFixed(1));
      }
      s("polyline", { "class": "kurve kupfer", points: pr.join(" "), fill: "none" }, g);
      s("polyline", { "class": "kurve blau", points: pt.join(" "), fill: "none" }, g);
      /* bei schwacher Spiegelung bleibt die rote Kurve unten: Wort dort statt oben */
      txt(g, X(Math.PI), tmin > 0.5 ? Y(1 - tmin) - 8 : Y(1) + 14, "reflektiert", "klein kupfer halo", "middle");
      if (tmin > 0.5) txt(g, X(Math.PI), Y(tmin) + 18, "durchgelassen", "klein blau halo", "middle");
      else txt(g, X(2 * Math.PI) + 8, Y(1) + 14, "durchgelassen", "klein blau halo", "start");

      var p = 100 * tmin;
      werte.min.textContent = zahl(p, p < 0.01 ? 3 : p < 1 ? 2 : 0) + " %";
      if (fin === null) {
        werte.fin.textContent = "–";
        werte.breite.textContent = "nie unter 50 %";
      } else {
        var breite = 100 / fin;   /* Halbwertsbreite in Prozent des Abstands 2π */
        werte.fin.textContent = zahl(fin, fin < 10 ? 1 : 0);
        werte.breite.textContent = zahl(breite, breite < 10 ? 1 : 0) + " % des Abstands";
      }

      var satz = "R = " + zahl(100 * R, 0) + " %. ";
      if (R < 0.1) {
        satz += "Bei so schwacher Spiegelung interferieren praktisch nur zwei Teilstrahlen: Die Kurve ist eine flache Kosinuswelle, der Durchlass schwankt nur zwischen " +
          zahl(100 * tmin, 0) + " und 100 %.";
      } else if (R < 0.8) {
        satz += "Die Maxima werden schmaler; zwischen ihnen lässt das Etalon nur noch " + zahl(100 * tmin, 0) + " % durch.";
      } else {
        satz += "Nur in schmalen Spitzen (Finesse " + zahl(fin, 0) + ") geht alles Licht hindurch, dazwischen wird fast alles reflektiert. So arbeitet ein Etalon als Frequenzfilter.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("airy", airy);
})(window.Interaktiv);
