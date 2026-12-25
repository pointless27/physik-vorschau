/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/strahlung-materie.html
   =========================================================================
   Modelle: bragg.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/strahlung-materie.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest, regler = I.regler, knopf = I.knopf,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: BRAGG  (kernphysik/strahlung-materie)
     Tiefendosis in Wasser (ρ = 1 g/cm³), Tumor in 12 … 17 cm.
     Protonen: Bethe-Bloch (I = 75 eV, Sternheimer-Dichtekorrektur, wie auf
       der Seite) → Tabelle Restreichweite r(T) (stetiges Abbremsen).
       Dosis(z) = Φ(z) · S(R − z), gemittelt über eine Gauß-Verteilung der
       Reichweite (σ = 1,2 % von R); Φ = 1 − 0,012·z (Kernreaktionen, grob).
     Kohlenstoff-12 (Energie pro Nukleon E_u): gleiche Geschwindigkeit wie ein
       Proton mit E_u, also S_C(r) = 36 · S_p(3r), R_C = R_p(E_u)/3,
       σ = 0,35 % von R, Φ = exp(−z/30 cm), Fragmentschwanz hinter dem Peak
       0,12 · D(0) · exp(−(z − R)/8 cm) (grob).
     Röntgen 6 MV (vereinfacht): D = (1 − e^(−z/0,45 cm)) · e^(−0,047 z/cm).
     „Tumor ausfüllen“: 21 Teilstrahlen mit Reichweiten 12 … 17 cm,
       Gewichte iterativ so, dass die Dosis im Tumor flach ist.
     ======================================================================= */
  function bragg(fig) {
    var ME = 0.51099895, MP = 938.272, KK = 0.307075, ZA = 0.5551, IEX = 75e-6;
    var ZMAX = 35, T0 = 12, T1 = 17;
    var ARTEN = ["Protonen", "Kohlenstoff-Ionen", "Röntgen (6 MV)"];
    var BEREICH = [[60, 230], [100, 430]];
    var z = { art: 0, v: 0.5, sobp: false };

    /* ---- Bethe-Bloch für Protonen in Wasser (MeV/cm) ---- */
    function bethe(T) {
      var g = 1 + T / MP, b2 = 1 - 1 / (g * g), bg2 = b2 * g * g, bg = Math.sqrt(bg2);
      var tmax = 2 * ME * bg2 / (1 + 2 * g * ME / MP + (ME / MP) * (ME / MP));
      var x = Math.log(bg) / Math.LN10, d = 0;
      if (x >= 2.8004) d = 2 * Math.LN10 * x - 3.5017;
      else if (x >= 0.24) d = 2 * Math.LN10 * x - 3.5017 + 0.09116 * Math.pow(2.8004 - x, 3.4773);
      return KK * ZA / b2 * (0.5 * Math.log(2 * ME * bg2 * tmax / (IEX * IEX)) - b2 - d / 2);
    }
    /* Tabelle: Energie T_i, Restreichweite r_i, Bremsvermögen S_i */
    var TAB = (function () {
      var Ts = [], rs = [], Ss = [], n = 700, r = 0.0009;
      var lo = Math.log(0.5), hi = Math.log(500);
      for (var i = 0; i <= n; i++) {
        var T = Math.exp(lo + (hi - lo) * i / n);
        if (i > 0) {
          var Tm = Math.sqrt(T * Ts[i - 1]);
          r += (T - Ts[i - 1]) / bethe(Tm);
        }
        Ts.push(T); rs.push(r); Ss.push(bethe(T));
      }
      return { T: Ts, r: rs, S: Ss };
    })();
    function such(liste, w) {                      // Index j mit liste[j] ≤ w < liste[j+1]
      var a = 0, b = liste.length - 1;
      while (b - a > 1) { var m = (a + b) >> 1; if (liste[m] <= w) a = m; else b = m; }
      return a;
    }
    function lin(xs, ys, w) {
      if (w <= xs[0]) return ys[0];
      if (w >= xs[xs.length - 1]) return ys[ys.length - 1];
      var j = such(xs, w), t = (w - xs[j]) / (xs[j + 1] - xs[j]);
      return ys[j] + t * (ys[j + 1] - ys[j]);
    }
    function Rp(T) { return lin(TAB.T, TAB.r, T); }
    function Sp(r) { return lin(TAB.r, TAB.S, r); }
    function TausR(R) { return lin(TAB.r, TAB.T, R); }

    /* Energie (pro Ion) als Funktion der Restreichweite r; T(0) = 0 */
    function Tion(art, r) {
      if (r <= 0) return 0;
      if (art === 0) return r < TAB.r[0] ? TAB.T[0] * r / TAB.r[0] : TausR(r);
      var r3 = 3 * r;
      return 12 * (r3 < TAB.r[0] ? TAB.T[0] * r3 / TAB.r[0] : TausR(r3));
    }
    /* Tiefendosis eines Strahls mit Reichweite R: Energieabgabe je Tiefenschritt h
       (endlich auch am Bahnende), dann Faltung mit der Reichweitenstreuung */
    var HF = 0.02;
    function strahlKurve(art, R) {
      var nf = Math.ceil((ZMAX + 2) / HF), d0 = [], i;
      for (i = 0; i <= nf; i++) {
        var zz = i * HF;
        d0.push((Tion(art, R - zz) - Tion(art, R - zz - HF)) / HF);
      }
      var sig = (art === 0 ? 0.012 : 0.0035) * R, kmax = Math.ceil(4 * sig / HF), gw = [], sum = 0, k;
      for (k = -kmax; k <= kmax; k++) { var w = Math.exp(-0.5 * Math.pow(k * HF / sig, 2)); gw.push(w); sum += w; }
      var eintritt = d0[0];
      return ZS.map(function (zz) {
        var j0 = Math.round(zz / HF), d = 0;
        for (var m = -kmax; m <= kmax; m++) {
          var j = j0 - m;
          d += gw[m + kmax] / sum * d0[Math.max(0, Math.min(nf, j))];
        }
        if (art === 0) return d * Math.max(0, 1 - 0.012 * zz);
        d *= Math.exp(-zz / 30);
        if (zz > R) d += 0.12 * eintritt * Math.exp(-(zz - R) / 8);
        return d;
      });
    }
    function roentgen(zz) { return (1 - Math.exp(-zz / 0.45)) * Math.exp(-0.047 * zz); }

    var NZ = 350, ZS = [];
    for (var q = 0; q <= NZ; q++) ZS.push(q / NZ * ZMAX);

    function energie() { var b = BEREICH[z.art]; return b[0] + z.v * (b[1] - b[0]); }
    function reichweite(art, E) { return art === 0 ? Rp(E) : Rp(E) / 3; }
    function energieAusR(art, R) { return art === 0 ? TausR(R) : TausR(3 * R); }

    function kurveEinzel(art, E) {
      if (art === 2) return ZS.map(roentgen);
      return strahlKurve(art, reichweite(art, E));
    }
    function kurveSobp(art) {
      var K = 21, Rs = [], teil = [], w = [], k, j, it;
      for (k = 0; k < K; k++) Rs.push(T0 + (T1 - T0) * k / (K - 1));
      for (k = 0; k < K; k++) {
        teil.push(strahlKurve(art, Rs[k]));
        w.push(0);
      }
      function idx(zz) { return Math.round(zz / ZMAX * NZ); }
      var pos = Rs.map(function (R) { return idx(R - 0.15); });
      for (k = K - 1; k >= 0; k--) {
        var schon = 0;
        for (j = k + 1; j < K; j++) schon += w[j] * teil[j][pos[k]];
        w[k] = Math.max(0, (1 - schon) / teil[k][pos[k]]);
      }
      for (it = 0; it < 40; it++) {
        for (k = 0; k < K; k++) {
          var summe = 0;
          for (j = 0; j < K; j++) summe += w[j] * teil[j][pos[k]];
          w[k] *= Math.pow(1 / summe, 0.7);
        }
      }
      return ZS.map(function (zz, i) { var d = 0; for (var m = 0; m < K; m++) d += w[m] * teil[m][i]; return d; });
    }
    function mittelImTumor(d) {
      var sum = 0, n = 0;
      ZS.forEach(function (zz, i) { if (zz >= T0 + 0.5 && zz <= T1 - 0.5) { sum += d[i]; n++; } });
      return sum / n;
    }

    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Tiefendosiskurve in Wasser mit eingezeichnetem Tumor zwischen 12 und 17 Zentimetern Tiefe",
      function (b) { return Math.round(Math.max(280, b * 0.5)); }, zeichne);
    var knArt = auswahl(teil.bedienung, "Strahlung", "Art der Strahlung wählen", ARTEN, function (i) {
      z.art = i; rE.input.disabled = i === 2; rE.auffrischen(); zeichne();
    });
    var rE = regler(teil.regler, {
      name: "Energie", min: 0, max: 1, schritt: 0.002, wert: z.v,
      anzeige: function (v) {
        if (z.art === 2) return "6 MV (fest)";
        var b = BEREICH[z.art], E = b[0] + v * (b[1] - b[0]);
        return zahl(E, 0) + (z.art === 0 ? " MeV" : " MeV pro Nukleon");
      }
    }, function (v) { z.v = v; z.sobp = false; zeichne(); });
    var knSobp = knopf(teil.knoepfe, "Tumor ausfüllen", null, function () { z.sobp = !z.sobp; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["r", "Reichweite"], ["ein", "Dosis am Eintritt (0,5 cm tief)"], ["hinter", "Dosis 2 cm hinter dem Tumor"]]);

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knArt, z.art);
      knSobp.setAttribute("aria-pressed", z.sobp ? "true" : "false");
      f.leeren();
      var g = s("g", null, f.svg);
      var li = 44, re = B - 12, ob = 30, un = H - 38;

      var E = z.art === 2 ? 0 : energie(), d, vergleich = null, R = null;
      if (z.sobp) {
        d = z.art === 2 ? ZS.map(roentgen) : kurveSobp(z.art);
        if (z.art !== 2) vergleich = ZS.map(roentgen);
      } else {
        d = kurveEinzel(z.art, E);
        if (z.art !== 2) R = reichweite(z.art, E);
      }
      var norm;
      if (z.sobp) norm = mittelImTumor(d);
      else norm = Math.max.apply(null, d);
      d = d.map(function (v) { return v / norm; });
      if (vergleich) { var nv = mittelImTumor(vergleich); vergleich = vergleich.map(function (v) { return v / nv; }); }
      var ymax = Math.max(1.2, 1.08 * Math.max.apply(null, d.concat(vergleich || [])));

      function X(zz) { return li + zz / ZMAX * (re - li); }
      function Y(v) { return un - v / ymax * (un - ob); }

      /* Tumor */
      s("rect", { "class": "flaeche kupfer", x: X(T0), y: ob, width: X(T1) - X(T0), height: un - ob }, g);
      txt(g, (X(T0) + X(T1)) / 2, ob - 8, "Tumor", "klein kupfer", "middle");
      I.pfeil(g, li + 4, ob - 12, li + 58, ob - 12, "duenn");
      txt(g, li + 64, ob - 8, "Strahl", "klein", "start");

      /* Achsen */
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: un, x2: li, y2: ob }, g);
      for (var t = 0; t <= ZMAX; t += 5) {
        s("line", { "class": "achse", x1: X(t), y1: un, x2: X(t), y2: un + 4 }, g);
        txt(g, X(t), un + 16, String(t), "klein", "middle");
      }
      txt(g, re, un + 31, "Tiefe in Wasser in cm", "klein", "end");
      var schritt = ymax > 2.5 ? 1 : 0.5;
      for (var v = 0; v <= ymax + 1e-9; v += schritt) {
        s("line", { "class": "achse", x1: li - 4, y1: Y(v), x2: li, y2: Y(v) }, g);
        txt(g, li - 7, Y(v) + 4, zahl(v, schritt < 1 ? 1 : 0), "klein", "end");
      }
      txt(g, li + 4, ob + 10, z.sobp ? "Dosis (Tumor = 1)" : "Dosis (Maximum = 1)", "klein", "start");
      if (z.sobp) s("line", { "class": "hilfslinie", x1: li, y1: Y(1), x2: re, y2: Y(1) }, g);

      if (vergleich) {
        s("polyline", { "class": "kurve schwach", points: linienzug(ZS.map(function (zz, i) { return [X(zz), Y(vergleich[i])]; })), fill: "none" }, g);
        txt(g, X(6), Y(vergleich[Math.round(6 / ZMAX * NZ)]) - 8, "Röntgen", "klein halo", "start");
      }
      s("polyline", { "class": "kurve blau", points: linienzug(ZS.map(function (zz, i) { return [X(zz), Y(d[i])]; })), fill: "none" }, g);

      /* Kennzahlen */
      function bei(zz) { return d[Math.round(zz / ZMAX * NZ)]; }
      var imTumor = mittelImTumor(d), ein = bei(0.5), hinter = bei(T1 + 2);
      werte.r.textContent = z.art === 2 ? "keine" : (z.sobp ? "12 bis 17 cm" : zahl(R, 1) + " cm");
      var bezug = z.sobp ? imTumor : 1, wort = z.sobp ? " % der Tumordosis" : " % des Maximums";
      werte.ein.textContent = zahl(100 * ein / bezug, 0) + wort;
      werte.hinter.textContent = zahl(100 * hinter / bezug, 0) + wort;

      var satz;
      if (z.art === 2) {
        satz = "Röntgenstrahlung erreicht ihr Maximum schon " + zahl(ZS[d.indexOf(Math.max.apply(null, d))], 1) +
          " cm unter der Haut und durchdringt den ganzen Körper. Im Tumor kommt nur gut die Hälfte des Maximums an. Deshalb bestrahlt man aus " +
          "vielen Richtungen, die sich im Tumor kreuzen.";
      } else if (z.sobp) {
        satz = "Ausgebreiteter Bragg-Peak aus 21 Energien: Am Eintritt erhält das gesunde Gewebe " + zahl(100 * ein, 0) +
          " % der Tumordosis, hinter dem Tumor fällt die Dosis innerhalb weniger Millimeter ab. Röntgenstrahlung (grau) gäbe kurz unter der Haut bis zu " +
          zahl(100 * vergleich[Math.round(1.7 / ZMAX * NZ)], 0) + " % und auch hinter dem Tumor noch " +
          zahl(100 * vergleich[Math.round((T1 + 2) / ZMAX * NZ)], 0) + " %.";
      } else {
        var lage = R < T0 ? "vor dem Tumor; erhöhe die Energie." : R > T1 + 0.3 ? "hinter dem Tumor; senke die Energie." :
          "im Tumor. Er ist aber nur wenige Millimeter breit; für den ganzen Tumor braucht man mehrere Energien („Tumor ausfüllen“).";
        satz = (z.art === 0 ? "Protonen" : "Kohlenstoff-Ionen") + " mit " + zahl(E, 0) + (z.art === 0 ? " MeV" : " MeV pro Nukleon") +
          " kommen " + zahl(R, 1) + " cm weit. Der Bragg-Peak liegt " + lage;
        if (z.art === 1) satz += " Hinter dem Peak bleibt ein flacher Schwanz von leichteren Bruchstücken der Ionen.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("bragg", bragg);
})(window.Interaktiv);
