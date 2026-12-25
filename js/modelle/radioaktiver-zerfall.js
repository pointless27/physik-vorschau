/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/radioaktiver-zerfall.html
   =========================================================================
   Modelle: zerfallswuerfel, alphatunnel.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/radioaktiver-zerfall.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, tausender = I.tausender,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest, regler = I.regler, knopf = I.knopf,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste, abspieler = I.abspieler,
      linienzug = I.linienzug, hoch10 = I.hoch10;

  var JAHR = 3.15576e7;
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };

  /* Zahl als „2,1·10³⁸“ (zwei gültige Stellen) */
  function potenz(x) {
    if (x === 0) return "0";
    var e = Math.floor(Math.log(x) / Math.LN10);
    var m = x / Math.pow(10, e);
    if (m >= 9.95) { m /= 10; e += 1; }
    if (e >= -2 && e <= 3) return zahl(x, e >= 2 ? 0 : 2 - e);
    return zahl(m, 1) + "·10" + String(e).split("").map(function (c) { return HOCH[c]; }).join("");
  }

  /* Zeitspanne in Sekunden lesbar ausgeben */
  function dauer(t) {
    if (t < 1e-6) return zahl(t * 1e9, t < 1e-8 ? 1 : 0) + " ns";
    if (t < 1e-3) return zahl(t * 1e6, t < 1e-5 ? 1 : 0) + " µs";
    if (t < 1) return zahl(t * 1e3, t < 1e-2 ? 1 : 0) + " ms";
    if (t < 60) return zahl(t, t < 10 ? 1 : 0) + " s";
    if (t < 3600) return zahl(t / 60, t < 600 ? 1 : 0) + " min";
    if (t < 86400) return zahl(t / 3600, t < 36000 ? 1 : 0) + " h";
    if (t < JAHR) return zahl(t / 86400, t < 864000 ? 1 : 0) + " Tage";
    var a = t / JAHR;
    if (a < 1e4) return zahl(a, a < 10 ? 1 : 0) + " Jahre";
    if (a < 1e6) return zahl(a / 1e3, 0) + " Tsd. Jahre";
    if (a < 1e9) return zahl(a / 1e6, a < 1e7 ? 1 : 0) + " Mio. Jahre";
    if (a < 1e12) return zahl(a / 1e9, a < 1e10 ? 1 : 0) + " Mrd. Jahre";
    return potenz(a) + " Jahre";
  }

  /* =======================================================================
     MODELL: ZERFALLSWÜRFEL  (kernphysik/radioaktiver-zerfall)
     N0 Kerne, jeder mit eigener exponentialverteilter Lebensdauer
     t_i = −log2(u) (in Halbwertszeiten, u gleichverteilt in (0, 1]).
     Links das Feld der Kerne, rechts die Zahl der übrigen Kerne über der
     Zeit (Treppe) mit dem Zerfallsgesetz N0·2^(−t) und der Streuung
     σ = √(N0 q (1 − q)), q = 2^(−t) (Binomialverteilung).
     Die Kreise werden nur bei neuem Wurf oder neuer Größe neu angelegt,
     sonst nur umgefärbt (2500 Elemente).
     ======================================================================= */
  function zerfallswuerfel(fig) {
    var ANZ = [20, 400, 2500], TMAX = 5;
    var z = { k: 1, t: 0, leben: [], sortiert: [] };
    var teil = geruest(fig);
    var L = null, kreise = [], treppe = null, jetztLinie = null, jetztPunkt = null;

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Feld aus zufällig zerfallenden Kernen und Diagramm der Zahl der übrigen Kerne über der Zeit mit dem Zerfallsgesetz",
      function (b) { return b >= 560 ? Math.round(b * 0.46) : Math.round(b * 1.25); },
      function () { aufbau(); aktualisiere(); });

    var knA = auswahl(teil.bedienung, "Kerne", "Zahl der Kerne zu Beginn",
      ANZ.map(function (n) { return tausender(n); }), function (i) { spieler.stopp(); z.k = i; wuerfeln(); });
    var rT = regler(teil.regler, {
      name: "Zeit", min: 0, max: TMAX, schritt: 0.01, wert: 0,
      anzeige: function (w) { return zahl(w, 2) + " Halbwertszeiten"; }
    }, function (w) { spieler.stopp(); z.t = w; aktualisiere(); });
    var spieler = abspieler({
      knopf: knopf(teil.knoepfe, "", "haupt", function () {}), text: "▶ Abspielen", faktor: 0.5,
      hole: function () { return z.t; },
      setze: function (t) { z.t = t; rT.setze(t); aktualisiere(); },
      ende: function () { return TMAX; }
    });
    knopf(teil.knoepfe, "Neu würfeln", null, function () { spieler.stopp(); wuerfeln(); });
    var werte = werteLeiste(teil.bedienung, [["uebrig", "übrig"], ["erwartet", "erwartet (Gesetz)"], ["streu", "typische Abweichung"]]);

    function wuerfeln() {
      var n = ANZ[z.k];
      z.leben = [];
      for (var i = 0; i < n; i++) z.leben.push(-Math.log(1 - Math.random()) / Math.LN2);
      z.sortiert = z.leben.slice().sort(function (a, b) { return a - b; });
      z.t = 0; rT.setze(0);
      aufbau(); aktualisiere();
    }

    function aufbau() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knA, z.k);
      f.leeren();
      var breit = B >= 560;
      var g, gx, gy, px0, px1, py0, py1;
      if (breit) {
        g = H - 20; gx = 10; gy = 10;
        px0 = g + 70; px1 = B - 14; py0 = 16; py1 = H - 36;
      } else {
        g = Math.min(B - 20, 320); gx = (B - g) / 2; gy = 10;
        px0 = 56; px1 = B - 14; py0 = g + 40; py1 = H - 36;
      }
      var n = ANZ[z.k], spalten = Math.ceil(Math.sqrt(n)), zelle = g / spalten;
      var gKerne = s("g", null, f.svg);
      kreise = [];
      for (var i = 0; i < n; i++) {
        var cx = gx + (i % spalten + 0.5) * zelle, cy = gy + (Math.floor(i / spalten) + 0.5) * zelle;
        kreise.push(s("circle", { cx: cx, cy: cy, r: Math.max(1.2, zelle * 0.38), "class": "punkt blau" }, gKerne));
      }
      /* Diagramm */
      var gd = s("g", null, f.svg);
      function X(t) { return px0 + t / TMAX * (px1 - px0); }
      function Y(N) { return py1 - N / n * (py1 - py0); }
      L = { X: X, Y: Y, n: n };
      s("line", { "class": "achse", x1: px0, y1: py1, x2: px1, y2: py1 }, gd);
      s("line", { "class": "achse", x1: px0, y1: py1, x2: px0, y2: py0 - 4 }, gd);
      for (var k = 0; k <= TMAX; k++) {
        s("line", { "class": "achse", x1: X(k), y1: py1, x2: X(k), y2: py1 + 4 }, gd);
        txt(gd, X(k), py1 + 16, String(k), "klein", "middle");
      }
      txt(gd, (px0 + px1) / 2, py1 + 31, "Zeit in Halbwertszeiten", "klein", "middle");
      [1, 0.5, 0.25, 0.125].forEach(function (q, j) {
        s("line", { "class": "achse", x1: px0 - 4, y1: Y(n * q), x2: px0, y2: Y(n * q) }, gd);
        txt(gd, px0 - 7, Y(n * q) + 4, j === 0 ? tausender(n) : "1/" + Math.pow(2, j), "klein", "end");
        if (j > 0) s("polyline", { "class": "hilfslinie", points: linienzug([[px0, Y(n * q)], [X(j), Y(n * q)], [X(j), py1]]), fill: "none" }, gd);
      });
      var gesetz = [];
      for (var m = 0; m <= 100; m++) { var t = m / 100 * TMAX; gesetz.push([X(t), Y(n * Math.pow(2, -t))]); }
      s("polyline", { "class": "hilfslinie kupfer", points: linienzug(gesetz), fill: "none" }, gd);
      treppe = s("polyline", { "class": "kurve blau", points: "", fill: "none" }, gd);
      jetztLinie = s("line", { "class": "hilfslinie blau", x1: X(0), y1: py0, x2: X(0), y2: py1 }, gd);
      jetztPunkt = s("circle", { "class": "punkt blau", cx: X(0), cy: Y(n), r: 4 }, gd);
    }

    function aktualisiere() {
      if (!L) return;
      var n = L.n, t = z.t, X = L.X, Y = L.Y;
      var uebrig = 0;
      for (var i = 0; i < n; i++) {
        var tz = z.leben[i];
        var k = tz > t ? "punkt blau" : (t - tz < 0.06 ? "punkt kupfer" : "punkt weg");
        if (tz > t) uebrig++;
        if (kreise[i].getAttribute("class") !== k) kreise[i].setAttribute("class", k);
      }
      /* Treppe bis t */
      var pts = [[X(0), Y(n)]], rest = n;
      for (var j = 0; j < n && z.sortiert[j] <= t; j++) {
        var x = X(z.sortiert[j]);
        pts.push([x, Y(rest)]); rest--; pts.push([x, Y(rest)]);
      }
      pts.push([X(t), Y(rest)]);
      treppe.setAttribute("points", linienzug(pts));
      jetztLinie.setAttribute("x1", X(t).toFixed(1)); jetztLinie.setAttribute("x2", X(t).toFixed(1));
      jetztPunkt.setAttribute("cx", X(t).toFixed(1)); jetztPunkt.setAttribute("cy", Y(uebrig).toFixed(1));

      var q = Math.pow(2, -t), erw = n * q, sig = Math.sqrt(n * q * (1 - q));
      werte.uebrig.textContent = tausender(uebrig);
      werte.erwartet.textContent = zahl(erw, erw < 10 ? 1 : 0);
      werte.streu.textContent = "± " + zahl(sig, sig < 10 ? 1 : 0);
      var satz = "Nach " + zahl(t, 2) + " Halbwertszeiten sind " + tausender(uebrig) + " von " + tausender(n) +
        " Kernen übrig, das Gesetz erwartet " + zahl(erw, erw < 10 ? 1 : 0) + ". ";
      if (t === 0) satz = "Alle " + tausender(n) + " Kerne sind noch da. Jeder hat schon „gewürfelt“, wann er zerfällt; starte die Zeit. ";
      else if (n === 20) satz += "Bei so wenigen Kernen ist die relative Abweichung groß: Wann genau die Hälfte zerfallen ist, schwankt von Wurf zu Wurf stark.";
      else if (n === 400) satz += "Die typische Abweichung wächst nur mit der Wurzel der Anzahl, relativ wird sie kleiner.";
      else satz += "Bei 2500 Kernen ist die Treppe kaum noch von der Kurve zu unterscheiden. Eine echte Probe kann 10²⁰ Kerne und mehr enthalten.";
      teil.status.textContent = satz;
    }

    wuerfeln();
  }

  /* =======================================================================
     MODELL: ALPHATUNNEL  (kernphysik/radioaktiver-zerfall)
     Gamow-Modell wie auf der Seite:
       R = r0 (A_Y^(1/3) + 4^(1/3)), r0 = 1,2 fm; V_C = 2 Z_Y · 1,44 MeV fm / r;
       b = 2 Z_Y · 1,44/Q; G = 2√(2mQ)/(ħc) · b [arccos√x − √(x(1−x))], x = R/b;
       m = reduzierte Masse; f = v/(2R) mit v aus Q + V0, V0 = 35 MeV;
       t½ = ln 2 / (P f e^(−G)), P = 0,2.
     Oben: Potential mit Q-Linie und getöntem verbotenen Bereich.
     Unten: log10 |ψ|² nach WKB, −(2/ln10) ∫ κ dr.
     ======================================================================= */
  function alphatunnel(fig) {
    var HC = 197.327, MA = 3727.379, E2 = 1.43996, V0 = 35, P = 0.2, R0 = 1.2, RMAX = 80;
    var KERNE = [
      { name: "²¹²Po", Z: 84, A: 212, Q: 8.954, t: 0.2943e-6 },
      { name: "²¹⁴Po", Z: 84, A: 214, Q: 7.833, t: 164.3e-6 },
      { name: "²²²Rn", Z: 86, A: 222, Q: 5.590, t: 3.8235 * 86400 },
      { name: "²²⁶Ra", Z: 88, A: 226, Q: 4.871, t: 1600 * JAHR },
      { name: "²³⁸U", Z: 92, A: 238, Q: 4.270, t: 4.468e9 * JAHR },
      { name: "²³²Th", Z: 90, A: 232, Q: 4.082, t: 1.40e10 * JAHR }
    ];
    var z = { k: 4, Q: KERNE[4].Q };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Potential des Alphateilchens mit Coulomb-Wall und Abnahme der Aufenthaltswahrscheinlichkeit im Wall",
      function (b) { return Math.round(Math.max(330, b * 0.62)); }, zeichne);
    var knK = auswahl(teil.bedienung, "Kern", "Alphastrahler wählen",
      KERNE.map(function (k) { return k.name; }), function (i) { z.k = i; z.Q = KERNE[i].Q; rQ.setze(z.Q); zeichne(); });
    var rQ = regler(teil.regler, {
      name: "Q-Wert", min: 3.5, max: 10, schritt: 0.01, wert: z.Q,
      anzeige: function (w) { return zahl(w, 2) + " MeV"; }
    }, function (w) { z.Q = w; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["wall", "Höhe des Walls"], ["tun", "Tunnelwahrsch. pro Anlauf"],
      ["tm", "Halbwertszeit (Modell)"], ["te", "Halbwertszeit (gemessen)"]]);

    function rechne(k, Q) {
      var Zy = k.Z - 2, Ay = k.A - 4, my = Ay * 931.494;
      var m = MA * my / (MA + my);
      var R = R0 * (Math.pow(Ay, 1 / 3) + Math.pow(4, 1 / 3));
      var b = 2 * Zy * E2 / Q, x = R / b;
      var G = 2 * Math.sqrt(2 * m) / HC * Math.sqrt(Q) * b * (Math.acos(Math.sqrt(x)) - Math.sqrt(x * (1 - x)));
      var v = Math.sqrt(2 * (Q + V0) / MA) * 2.99792e23;           // fm/s
      var f = v / (2 * R);
      return { m: m, R: R, b: b, G: G, f: f, Vmax: 2 * Zy * E2 / R, Zy: Zy, t: Math.LN2 / (P * f * Math.exp(-G)) };
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knK, z.k);
      f.leeren();
      var k = KERNE[z.k], r = rechne(k, z.Q), Q = z.Q;
      var li = 46, re = B - 12;
      var o1 = 14, u1 = Math.round(H * 0.56), o2 = u1 + 30, u2 = H - 30;
      var EMIN = -10, EMAX = 32, DMIN = -45;
      function X(rr) { return li + rr / RMAX * (re - li); }
      function Y(E) { return u1 - (E - EMIN) / (EMAX - EMIN) * (u1 - o1); }
      function Yd(d) { return o2 + d / DMIN * (u2 - o2); }
      var g = s("g", null, f.svg);

      /* oberes Feld: Achsen */
      s("line", { "class": "achse", x1: li, y1: Y(0), x2: re, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: li, y1: u1, x2: li, y2: o1 }, g);
      [-10, 0, 10, 20, 30].forEach(function (E) {
        s("line", { "class": "achse", x1: li - 4, y1: Y(E), x2: li, y2: Y(E) }, g);
        txt(g, li - 7, Y(E) + 4, String(E).replace("-", "−"), "klein", "end");
      });
      txt(g, li + 4, o1 + 8, "E in MeV", "klein", "start");
      for (var d = 20; d <= RMAX; d += 20) {
        s("line", { "class": "achse", x1: X(d), y1: Y(0), x2: X(d), y2: Y(0) + 4 }, g);
        txt(g, X(d), Y(0) + 15, String(d), "klein", "middle");
      }
      txt(g, re, Y(0) + 28, "Abstand r in fm", "klein", "end");

      /* verbotener Bereich */
      var poly = [[X(r.R), Y(Q)]], n = 80, i, rr;
      for (i = 0; i <= n; i++) {
        rr = r.R + (r.b - r.R) * i / n;
        poly.push([X(Math.min(rr, RMAX)), Y(Math.min(2 * r.Zy * E2 / rr, EMAX))]);
      }
      poly.push([X(Math.min(r.b, RMAX)), Y(Q)]);
      s("polygon", { "class": "flaeche kupfer", points: linienzug(poly) }, g);

      /* Potential */
      var pot = [[X(0.3), u1], [X(0.3), Y(EMIN)], [X(r.R), Y(EMIN)], [X(r.R), Y(Math.min(r.Vmax, EMAX))]];
      for (i = 1; i <= 160; i++) {
        rr = r.R + (RMAX - r.R) * i / 160;
        pot.push([X(rr), Y(Math.min(2 * r.Zy * E2 / rr, EMAX))]);
      }
      s("polyline", { "class": "kurve", points: linienzug(pot), fill: "none" }, g);
      txt(g, X(r.R) + 6, Y(-6), "← Topf (reicht bis −35 MeV)", "klein", "start");
      txt(g, X(r.R) + 6, Y(Math.min(r.Vmax, EMAX)) + 4, "Coulomb-Wall " + zahl(r.Vmax, 1) + " MeV", "klein halo", "start");

      /* Q-Linie: innen und außen durchgezogen, im Wall gepunktet */
      s("line", { "class": "kurve blau duenn", x1: X(0.3), y1: Y(Q), x2: X(r.R), y2: Y(Q) }, g);
      s("line", { "class": "hilfslinie blau", x1: X(r.R), y1: Y(Q), x2: X(Math.min(r.b, RMAX)), y2: Y(Q) }, g);
      if (r.b < RMAX) s("line", { "class": "kurve blau duenn", x1: X(r.b), y1: Y(Q), x2: X(RMAX), y2: Y(Q) }, g);
      s("circle", { "class": "ball blau", cx: X(r.R * 0.5), cy: Y(Q), r: 6 }, g);
      txt(g, X(r.R * 0.5), Y(Q) - 10, "α", "klein blau", "middle");
      txt(g, X(Math.min(r.R + 0.3 * (r.b - r.R), RMAX - 5)), Y(Q) - 6, "Q = " + zahl(Q, 2) + " MeV", "klein blau halo", "middle");
      if (r.b < RMAX) txt(g, X(r.b), Y(Q) + 14, "b = " + zahl(r.b, 0) + " fm", "klein halo", "middle");

      /* unteres Feld: log10 |ψ|² */
      s("line", { "class": "achse", x1: li, y1: o2, x2: re, y2: o2 }, g);
      s("line", { "class": "achse", x1: li, y1: o2, x2: li, y2: u2 + 4 }, g);
      [0, -15, -30, -45].forEach(function (dd) {
        s("line", { "class": "achse", x1: li - 4, y1: Yd(dd), x2: li, y2: Yd(dd) }, g);
        hoch10(g, li - 7, Yd(dd) + 4, dd, "klein", "end");
        if (dd < 0) s("line", { "class": "gitter", x1: li, y1: Yd(dd), x2: re, y2: Yd(dd) }, g);
      });
      txt(g, li + 6, u2 + 18, "Aufenthaltswahrscheinlichkeit relativ zum Kerninneren", "klein", "start");
      var kurve = [[X(0.3), Yd(0)], [X(r.R), Yd(0)]], summe = 0, schritte = 300, dr = (r.b - r.R) / schritte;
      for (i = 1; i <= schritte; i++) {
        rr = r.R + (i - 0.5) * dr;
        summe += Math.sqrt(Math.max(0, 2 * r.m * (2 * r.Zy * E2 / rr - Q))) / HC * dr;
        var dlog = -2 * summe / Math.LN10;
        var xr = r.R + i * dr;
        if (xr > RMAX) break;
        kurve.push([X(xr), Yd(Math.max(dlog, DMIN))]);
      }
      if (r.b < RMAX) kurve.push([X(RMAX), Yd(Math.max(-r.G / Math.LN10, DMIN))]);
      s("polyline", { "class": "kurve blau", points: linienzug(kurve), fill: "none" }, g);
      var dEnde = -r.G / Math.LN10;
      if (r.b < RMAX - 8) txt(g, X((r.b + RMAX) / 2), Yd(Math.max(dEnde, DMIN)) - 6, "außen: " + potenz(Math.exp(-r.G)), "klein blau halo", "middle");

      /* Werte und Text */
      var gemessen = Math.abs(Q - k.Q) < 0.005;
      werte.wall.textContent = zahl(r.Vmax, 1) + " MeV";
      werte.tun.textContent = potenz(Math.exp(-r.G));
      werte.tm.textContent = dauer(r.t);
      werte.te.textContent = gemessen ? dauer(k.t) : "–";
      var satz = k.name + ": Das Alphateilchen läuft " + potenz(r.f) + "-mal pro Sekunde gegen den Wall und kommt im Mittel bei einem von " +
        potenz(Math.exp(r.G)) + " Anläufen durch. ";
      if (gemessen) {
        var fak = r.t / k.t;
        satz += "Das Modell trifft die gemessene Halbwertszeit " + (fak > 0.5 && fak < 2 ? "auf weniger als einen Faktor 2." :
          "bis auf einen Faktor " + zahl(fak > 1 ? fak : 1 / fak, 1) + ".");
      } else {
        satz += "Mit " + zahl(Q, 2) + " statt " + zahl(k.Q, 2) + " MeV ändert sich die Halbwertszeit um den Faktor " +
          potenz(Math.max(r.t / rechne(k, k.Q).t, rechne(k, k.Q).t / r.t)) + ".";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("zerfallswuerfel", zerfallswuerfel);
  I.modell("alphatunnel", alphatunnel);
})(window.Interaktiv);
