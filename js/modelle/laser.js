/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/laser.html
   =========================================================================
   Modelle: moden.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/laser.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: MODEN  (optik/laser)
     HeNe-ähnliches Medium: dopplerverbreitertes Verstärkungsprofil,
       G(ν) = G0 · exp(−4 ln2 (ν − ν0)² / D²),  D = 1,5 GHz,
     Schwelle G = 1 (Verluste). Resonatormoden ν_m = ν0 + δ + m·c/(2L),
     δ = 30 MHz (Kamm nicht genau auf ν0). Etalon im Resonator:
       T(ν) = 1 / (1 + F sin²(π (ν − ν_E)/FSR)),  FSR = 5 GHz, F = 400,
     Durchlass ν_E auf die Mode nächst ν0 gestellt (Kippen des Etalons).
     Eine Mode schwingt, wenn G·T > 1. Frequenzen in GHz relativ zu ν0.
     ======================================================================= */
  function moden(fig) {
    var LAENGE = [0.15, 0.30, 1.0];
    var L_TEXT = ["15 cm", "30 cm", "1 m"];
    var PUMPE = [1.25, 2.0];
    var P_TEXT = ["knapp über der Schwelle", "kräftig"];
    var C = 0.299792458;                     // c in m·GHz
    var D = 1.5, FSR = 5, F = 400, DELTA = 0.03, NMAX = 2.0;
    var z = { l: 1, p: 1, e: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Verstärkungsprofil, Schwelle und Resonatormoden über der Frequenz",
      function (b) { return b < 420 ? 250 : 240; }, zeichne);

    var knL = auswahl(teil.bedienung, "Resonatorlänge", "Abstand der Spiegel", L_TEXT,
      function (i) { z.l = i; zeichne(); });
    var knP = auswahl(teil.bedienung, "Pumpe", "Stärke der Pumpe", P_TEXT,
      function (i) { z.p = i; zeichne(); });
    var knE = auswahl(teil.bedienung, "Etalon", "Etalon im Resonator", ["ohne", "mit"],
      function (i) { z.e = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["abst", "Modenabstand c/(2L)"], ["zahl", "Moden über der Schwelle"], ["lc", "Kohärenzlänge, grob"]
    ]);

    function gewinn(v, g0) { return g0 * Math.exp(-4 * Math.LN2 * v * v / (D * D)); }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knL, z.l); markiere(knP, z.p); markiere(knE, z.e);
      f.leeren();
      var g = s("g", null, f.svg);
      var L = LAENGE[z.l], g0 = PUMPE[z.p], mitE = z.e === 1;
      var dnu = C / (2 * L);                    // GHz

      var li = 30, re = B - 12, ob = 34, un = H - 44;
      var gmax = 2.15;
      function X(v) { return li + (v + NMAX) / (2 * NMAX) * (re - li); }
      function Y(v) { return un - Math.min(v, gmax) / gmax * (un - ob); }

      s("line", { "class": "achse", x1: li, y1: ob - 8, x2: li, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      [-2, -1, 0, 1, 2].forEach(function (v) {
        s("line", { "class": "achse", x1: X(v), y1: un, x2: X(v), y2: un + 4 }, g);
        txt(g, X(v), un + 17, v === 0 ? "ν₀" : (v > 0 ? "+" : "−") + Math.abs(v) + " GHz", "klein", v === -2 ? "start" : (v === 2 ? "end" : "middle"));
      });
      s("line", { "class": "kurve", x1: li, y1: Y(1), x2: re, y2: Y(1), style: "stroke-dasharray:6 4;stroke-width:1.2" }, g);
      txt(g, re, Y(1) - 6, "Schwelle", "klein halo", "end");

      /* Moden bestimmen; Etalon auf die Mode nächst ν0 */
      var mMin = Math.ceil((-NMAX - DELTA) / dnu), mMax = Math.floor((NMAX - DELTA) / dnu);
      var nahe = Math.round(-DELTA / dnu), vE = DELTA + nahe * dnu;
      function etalon(v) {
        if (!mitE) return 1;
        var sn = Math.sin(Math.PI * (v - vE) / FSR);
        return 1 / (1 + F * sn * sn);
      }

      /* Kurven: Verstärkung (ohne Etalon schwach im Hintergrund, falls Etalon) */
      var pg = [], pn = [], n = Math.max(300, B);
      for (var i = 0; i <= n; i++) {
        var v = -NMAX + 2 * NMAX * i / n;
        pg.push(X(v).toFixed(1) + "," + Y(gewinn(v, g0)).toFixed(1));
        pn.push(X(v).toFixed(1) + "," + Y(gewinn(v, g0) * etalon(v)).toFixed(1));
      }
      if (mitE) {
        s("polyline", { "class": "kurve schwach", points: pg.join(" "), fill: "none" }, g);
        s("polyline", { "class": "kurve kupfer", points: pn.join(" "), fill: "none", style: "stroke-width:1.6" }, g);
      } else {
        s("polyline", { "class": "kurve kupfer", points: pg.join(" "), fill: "none", style: "stroke-width:1.8" }, g);
      }

      var an = 0;
      for (var m = mMin; m <= mMax; m++) {
        var vm = DELTA + m * dnu, gm = gewinn(vm, g0) * etalon(vm), ueber = gm > 1;
        if (ueber) an++;
        s("line", { "class": ueber ? "kurve blau" : "kurve schwach", x1: X(vm), y1: un, x2: X(vm), y2: Y(Math.max(gm, 0.02)),
          style: "stroke-width:" + (ueber ? 3 : 2.4) }, g);
      }
      txt(g, li + 6, ob - 14, mitE ? "Verstärkung mal Durchlass des Etalons" : "Verstärkung des Mediums", "klein kupfer", "start");
      txt(g, li + 6, ob, "Moden: blau schwingen, grau nicht", "klein", "start");

      werte.abst.textContent = zahl(dnu * 1000, 0) + " MHz";
      werte.zahl.textContent = String(an);
      werte.lc.textContent = an === 0 ? "kein Laserlicht" : (an === 1 ? "über 100 m" : I.laenge(0.3 / (an * dnu)));

      var satz;
      if (an === 0) satz = "Keine Mode erreicht die Schwelle, der Laser bleibt aus.";
      else if (an === 1) satz = mitE ? "Das Etalon lässt nur eine schmale Frequenz ohne Verlust durch. Nur die Mode in seinem Durchlass liegt über der Schwelle: Der Laser schwingt einmodig, seine Linie ist sehr schmal und die Kohärenzlänge lang."
        : "Nur eine Mode liegt über der Schwelle. Der Laser läuft einmodig, aber knapp: Schon eine kleine Längenänderung durch Wärme schiebt den Kamm, und die Mode kann springen.";
      else satz = an + " Moden liegen über der Schwelle und schwingen gleichzeitig. Ihr Abstand ist c/(2L) = " + zahl(dnu * 1000, 0) +
        " MHz. Ein längerer Resonator hat einen dichteren Kamm und darum mehr Moden; kräftigeres Pumpen hebt mehr Moden über die Schwelle.";
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("moden", moden);
})(window.Interaktiv);
