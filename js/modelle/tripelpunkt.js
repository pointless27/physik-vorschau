

(function (I) {
  "use strict";

  var h = I.h, zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand, zufall = I.zufall,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, wenigBewegung = I.wenigBewegung;

  var ln = Math.log, exp = Math.exp, pot = Math.pow;
  var R = 8.314462, P_MAX = 1e8, ATM = 101325, EVEREST = 33700;   // 253 mmHg, gemessen 1981
  var U = [0, 0.1, 0.2, 0.3, 0.45, 0.6, 0.8, 1], V = [0, 0.02, 0.06, 0.15, 0.3, 0.5, 0.75, 1],
      X = [0.0001, 0.25, 0.5, 0.7, 0.85, 0.95, 1], W = [0, 0.05, 0.15, 0.3, 0.5, 0.75, 1],
      Q = [-6, -3, -2, -1.2, -0.7, -0.4, -0.2, -0.1, -0.05, 0, 0.05, 0.1, 0.2, 0.4, 0.7, 1.1];

  var WASSER = {
    name: "Wasser", eis: "Eis", fl: "Wasser", gas: "Dampf",
    Tt: 273.16, pt: 611.657, Tc: 647.096, pc: 22.064e6, rc: 322, M: 0.018015268, Tm: 800,
    rhoEis: 917, eisSchwimmt: true,
    T0: 195, T1: 800, p0: 100, striche: [0, 100, 200, 300, 400, 500],
    ps: function (T) {
      var t = Math.max(0, 1 - T / 647.096);
      return 22.064e6 * exp(647.096 / T * (-7.85951783 * t + 1.84408259 * pot(t, 1.5) - 11.7866497 * pot(t, 3) +
        22.6807411 * pot(t, 3.5) - 15.9618719 * pot(t, 4) + 1.80122502 * pot(t, 7.5)));
    },
    rl: function (T) {
      var t = Math.max(0, 1 - T / 647.096);
      return 322 * (1 + 1.99274064 * pot(t, 1 / 3) + 1.09965342 * pot(t, 2 / 3) - 0.510839303 * pot(t, 5 / 3) -
        1.75493479 * pot(t, 16 / 3) - 45.5170352 * pot(t, 43 / 3) - 6.7469445e5 * pot(t, 110 / 3));
    },
    rv: function (T) {
      var t = Math.max(0, 1 - T / 647.096);
      return 322 * exp(-2.0315024 * pot(t, 1 / 3) - 2.6830294 * pot(t, 2 / 3) - 5.38626492 * pot(t, 4 / 3) -
        17.2991605 * pot(t, 3) - 44.7586581 * pot(t, 37 / 6) - 63.9201063 * pot(t, 71 / 6));
    },
    sub: function (T) {
      var x = T / 273.16;
      return 611.657 * exp((-21.2144006 * pot(x, 1 / 300) + 27.3203819 * pot(x, 1.20666667) - 6.1059813 * pot(x, 1.70333333)) / x);
    },
    schmelz: function (T) {
      var x = T / 273.16;
      return 611.657 * (1 + 1195393.37 * (1 - pot(x, 3)) + 80818.3159 * (1 - pot(x, 25.75)) + 3338.2686 * (1 - pot(x, 103.75)));
    },
    schmelzEnde: 264.45,
      liq: [[335.1, 459.7, 499.6, 544.5, 590.0, 635.2, 683.9, 730.2],
        [449.0, 483.2, 514.9, 554.7, 597.4, 641.1, 689.1, 735.4],
        [533.2, 543.2, 559.1, 585.8, 620.1, 659.0, 704.6, 750.5],
        [609.7, 613.2, 619.9, 634.4, 657.7, 688.8, 729.8, 774.8],
        [715.8, 716.7, 718.7, 723.7, 734.0, 752.2, 783.3, 825.2],
        [814.3, 814.6, 815.1, 816.6, 820.3, 828.9, 849.4, 887.2],
        [930.9, 930.9, 930.9, 931.1, 931.6, 933.6, 942.7, 976.3],
        [999.8, 999.8, 999.8, 999.8, 999.8, 999.9, 1002.3, 1045.3]],
      dGas: [[1.0, 1.1, 1.256, 1.469, 1.773, 2.248, 4.258],
        [1.0, 1.098, 1.248, 1.45, 1.732, 2.146, 2.87],
        [1.0, 1.09, 1.225, 1.4, 1.627, 1.916, 2.217],
        [1.0, 1.079, 1.193, 1.331, 1.493, 1.668, 1.802],
        [1.0, 1.057, 1.133, 1.215, 1.297, 1.368, 1.412],
        [1.0, 1.033, 1.073, 1.111, 1.144, 1.17, 1.183],
        [1.0, 1.008, 1.016, 1.023, 1.028, 1.032, 1.034],
        [1.0, 1.0, 1.0, 1.0, 1.0, 1.001, 1.001]],
      sup: [[1.001, 1.017, 1.049, 1.126, 1.253, 1.428, 1.689, 1.974, 2.258, 4.026, 6.135, 6.171, 5.957, 5.269, 4.218, 3.063, 2.181],
        [1.001, 1.017, 1.049, 1.126, 1.252, 1.426, 1.684, 1.962, 2.234, 3.128, 6.07, 6.133, 5.936, 5.259, 4.214, 3.061, 2.181],
        [1.001, 1.017, 1.048, 1.123, 1.245, 1.409, 1.643, 1.878, 2.081, 2.462, 5.08, 5.752, 5.751, 5.177, 4.18, 3.05, 2.178],
        [1.001, 1.016, 1.045, 1.114, 1.222, 1.36, 1.538, 1.692, 1.802, 1.952, 2.177, 2.58, 4.611, 4.828, 4.051, 3.009, 2.168],
        [1.001, 1.014, 1.039, 1.095, 1.18, 1.278, 1.389, 1.47, 1.521, 1.582, 1.654, 1.743, 2.0, 3.163, 3.606, 2.88, 2.134],
        [1.001, 1.01, 1.029, 1.07, 1.126, 1.185, 1.245, 1.284, 1.306, 1.332, 1.359, 1.391, 1.465, 1.685, 2.269, 2.482, 2.021],
        [1.0, 1.007, 1.02, 1.048, 1.083, 1.118, 1.15, 1.17, 1.181, 1.193, 1.206, 1.22, 1.252, 1.333, 1.516, 1.82, 1.78]]
  };

  var KOHLENDIOXID = {
    name: "CO₂", eis: "Trockeneis", fl: "flüssiges CO₂", gas: "Gas",
    Tt: 216.592, pt: 517950, Tc: 304.1282, pc: 7.3773e6, rc: 467.6, M: 0.0440098, Tm: 370,
    rhoEis: 1550, eisSchwimmt: false,
    T0: 172, T1: 350, p0: 1e4, striche: [-100, -75, -50, -25, 0, 25, 50, 75],
    ps: function (T) {
      var t = Math.max(0, 1 - T / 304.1282);
      return 7.3773e6 * exp(304.1282 / T * (-7.0602087 * t + 1.9391218 * pot(t, 1.5) - 1.6463597 * t * t - 3.2995634 * pot(t, 4)));
    },
    rl: function (T) {
      var t = Math.max(0, 1 - T / 304.1282);
      return 467.6 * exp(1.9245108 * pot(t, 0.34) - 0.62385555 * pot(t, 0.5) - 0.32731127 * pot(t, 10 / 6) + 0.39245142 * pot(t, 11 / 6));
    },
    rv: function (T) {
      var t = Math.max(0, 1 - T / 304.1282);
      return 467.6 * exp(-1.7074879 * pot(t, 0.34) - 0.8227467 * pot(t, 0.5) - 4.6008549 * t - 10.111178 * pot(t, 7 / 3) - 29.742252 * pot(t, 14 / 3));
    },
    sub: function (T) {
      var t = Math.max(0, 1 - T / 216.592);
      return 517950 * exp(216.592 / T * (-14.740846 * t + 2.4327015 * pot(t, 1.9) - 5.3061778 * pot(t, 2.9)));
    },
    schmelz: function (T) {
      var x = T / 216.592 - 1;
      return 517950 * (1 + 1955.539 * x + 2055.4593 * x * x);
    },
    schmelzEnde: 235.96,
      liq: [[488.4, 659.6, 716.2, 781.6, 852.7, 930.2, 1023.2, 1120.9],
        [588.5, 670.9, 723.1, 785.9, 855.6, 932.2, 1024.9, 1122.7],
        [666.8, 704.3, 744.4, 799.5, 864.5, 938.6, 1030.1, 1128.1],
        [737.1, 754.0, 779.9, 823.2, 880.3, 949.7, 1039.1, 1137.3],
        [835.9, 841.6, 852.9, 877.3, 918.1, 976.5, 1059.9, 1157.9],
        [930.6, 932.8, 937.4, 949.1, 973.5, 1016.9, 1090.4, 1187.1],
        [1054.4, 1054.9, 1056.2, 1060.0, 1069.7, 1092.9, 1147.5, 1239.6],
        [1178.4, 1178.5, 1179.2, 1181.5, 1187, 1203, 1240, 1320]],
      dGas: [[1.0, 1.101, 1.247, 1.438, 1.695, 2.08, 3.536],
        [1.0, 1.099, 1.244, 1.43, 1.679, 2.039, 2.771],
        [1.0, 1.096, 1.234, 1.408, 1.632, 1.933, 2.329],
        [1.0, 1.09, 1.218, 1.374, 1.565, 1.794, 2.014],
        [1.0, 1.079, 1.185, 1.308, 1.443, 1.579, 1.676],
        [1.0, 1.064, 1.146, 1.233, 1.319, 1.394, 1.439],
        [1.0, 1.041, 1.089, 1.135, 1.175, 1.206, 1.222],
        [1.0, 1.019, 1.04, 1.058, 1.072, 1.082, 1.087]],
      sup: [[1.001, 1.018, 1.05, 1.126, 1.245, 1.402, 1.626, 1.86, 2.088, 3.369, 4.873, 4.87, 4.665, 4.09, 3.246, 2.335, 0.644],
        [1.001, 1.018, 1.05, 1.125, 1.244, 1.401, 1.622, 1.852, 2.072, 2.799, 4.834, 4.847, 4.653, 4.085, 3.244, 2.335, 0.644],
        [1.001, 1.017, 1.049, 1.123, 1.239, 1.389, 1.595, 1.796, 1.97, 2.31, 4.355, 4.633, 4.547, 4.038, 3.225, 2.329, 0.645],
        [1.001, 1.016, 1.047, 1.116, 1.222, 1.353, 1.52, 1.662, 1.766, 1.912, 2.143, 2.63, 3.994, 3.848, 3.155, 2.308, 0.649],
        [1.001, 1.015, 1.042, 1.101, 1.188, 1.288, 1.401, 1.485, 1.538, 1.601, 1.678, 1.775, 2.071, 3.059, 2.93, 2.245, 0.658],
        [1.001, 1.012, 1.033, 1.079, 1.141, 1.207, 1.273, 1.317, 1.342, 1.371, 1.402, 1.438, 1.523, 1.778, 2.246, 2.062, 0.674],
        [1.0, 1.009, 1.025, 1.057, 1.099, 1.141, 1.179, 1.203, 1.216, 1.231, 1.246, 1.263, 1.301, 1.397, 1.594, 1.729, 0.691]]
  };

  /* Tabelle bilinear lesen */
  function stelle(a, x) {
    var i = 0;
    while (i < a.length - 2 && x > a[i + 1]) i++;
    return [i, begrenze((x - a[i]) / (a[i + 1] - a[i]), 0, 1)];
  }
  function lies(tab, zeilen, spalten, y, x) {
    var a = stelle(zeilen, y), b = stelle(spalten, x), i = a[0], j = b[0];
    function l(m, n) { return ln(tab[m][n]); }
    return exp((l(i, j) * (1 - b[1]) + l(i, j + 1) * b[1]) * (1 - a[1]) + (l(i + 1, j) * (1 - b[1]) + l(i + 1, j + 1) * b[1]) * a[1]);
  }
  function dichteFl(s, T, p) {
    var u = Math.sqrt(begrenze((s.Tc - T) / (s.Tc - s.Tt), 0, 1)), p0 = s.ps(Math.max(s.Tt, T));
    /* Sättigungsdichte exakt, aus der Tabelle nur die Verdichtung durch den Druck */
    return s.rl(Math.max(s.Tt, T)) * lies(s.liq, U, V, u, begrenze(ln(p / p0) / ln(P_MAX / p0), 0, 1)) / lies(s.liq, U, V, u, 0);
  }
  function dichteGas(s, T, p) {
    var ideal = p * s.M / (R * T);
    if (T <= s.Tt) return ideal;
    if (T < s.Tc) return ideal * lies(s.dGas, U, X, Math.sqrt((s.Tc - T) / (s.Tc - s.Tt)), Math.min(1, p / s.ps(T)));
    return ideal * lies(s.sup, W, Q.concat(ln(P_MAX / s.pc)), Math.sqrt((T - s.Tc) / (s.Tm - s.Tc)), ln(p / s.pc));
  }

  /* In welchem Gebiet liegt der Punkt? */
  function gebiet(s, T, p) {
    if (T < s.Tt) {
      if (p < s.sub(T)) return "gas";
      return s.eisSchwimmt && p > s.schmelz(T) ? "fl" : "eis";
    }
    if (T >= s.Tc) return p >= s.pc ? "ueber" : "gas";
    if (p < s.ps(T)) return "gas";
    return !s.eisSchwimmt && p > s.schmelz(T) ? "eis" : "fl";
  }

  function grad(T) { return zahl(T - 273.15, Math.abs(T - 273.15) < 1 ? 2 : Math.abs(T - 273.15) < 100 ? 1 : 0) + " °C"; }
  function druck(p) {
    if (p < 95000) return zahl(p / 100, p < 2000 ? 1 : 0) + " hPa";
    return zahl(p / 1e5, p < 2e6 ? 1 : 0) + " bar";
  }
  function dichte(r) {
    if (r >= 100) return tausender(Math.round(r / 10) * 10) + " kg/m³";
    if (r >= 1) return zahl(r, r < 10 ? 1 : 0) + " kg/m³";
    return zahl(r, r < 0.01 ? 4 : r < 0.1 ? 3 : 2) + " kg/m³";
  }

  function druckkammer(fig) {
    var s = WASSER, teil = geruest(fig);
    var z = { T: 293.15, p: ATM, zone: "fl", h: { e: 0, f: 1, g: 0 }, fahrt: null, t: 0, rest: 0, zeit: 0, spur: [], text: "", siedet: 0 };
    var linien = {};

    var stoffWahl = auswahl(teil.bedienung, "Stoff:", "Stoff wählen", ["Wasser", "CO₂ (Kohlendioxid)"], function (i) {
      s = i ? KOHLENDIOXID : WASSER; markiere(stoffWahl, i);
      z.fahrt = null; z.spur = []; z.T = 293.15; z.p = i ? 7e6 : ATM;
      z.h = { e: 0, f: 1, g: 0 };
      knAlltag.textContent = i ? "Trockeneis an der Luft" : "Kochen auf dem Everest";
      linienBauen(); reglerNeu(); setze(z.T, z.p, 0); z.h = ziel();
      anzeigen(); malen();
    });
    markiere(stoffWahl, 0);

    var huelle = h("div", "tp-buehne");
    teil.buehne.append(huelle);
    var karte = leinwand(huelle, "tp-karte", "Landkarte aus Temperatur und Druck mit den Gebieten fest, flüssig, gasförmig und überkritisch. Der Punkt lässt sich mit den Reglern darunter verschieben.",
      function () { return huelle.clientWidth < 640 ? 300 : 400; }, function () { linienBauen(); malen(); });
    var kammer = leinwand(huelle, "tp-kammer", "Fenster einer Druckkammer, das den Stoff bei der gewählten Temperatur und dem gewählten Druck zeigt.",
      function (b) { return huelle.clientWidth < 640 ? 230 : 400; }, function () { malen(); });
    var griff = h("div", "tp-griff");
    karte.huelle.append(griff);

    /* Stellt das Programm die Regler, zeigen sie den genauen Wert aus z
       (die Regler selbst rasten in Stufen ein, bei Wasser 0,06 Grad). */
    var genau = false;
    var rT = regler(teil.regler, { name: "Temperatur", min: 0, max: 1000, schritt: 0.1, wert: 0, anzeige: function (w) { return grad(genau ? z.T : s.T0 + (s.T1 - s.T0) * w / 1000); } },
      function (w) { selbst(s.T0 + (s.T1 - s.T0) * w / 1000, z.p); });
    var rP = regler(teil.regler, { name: "Druck", min: 0, max: 1000, schritt: 0.1, wert: 0, anzeige: function (w) { return druck(genau ? z.p : s.p0 * pot(P_MAX / s.p0, w / 1000)); } },
      function (w) { selbst(z.T, s.p0 * pot(P_MAX / s.p0, w / 1000)); });
    function reglerNeu() {
      genau = true;
      rT.setze(Math.round((z.T - s.T0) / (s.T1 - s.T0) * 1e4) / 10);
      rP.setze(Math.round(ln(z.p / s.p0) / ln(P_MAX / s.p0) * 1e4) / 10);
      genau = false;
    }

    knopf(teil.knoepfe, "Tripelpunkt", null, function () { starte("tripel"); });
    knopf(teil.knoepfe, "Kritischer Punkt", null, function () { starte("kritisch"); });
    var knAlltag = knopf(teil.knoepfe, "Kochen auf dem Everest", null, function () { starte("alltag"); });
    knopf(teil.knoepfe, "Um den kritischen Punkt herum", null, function () { starte("umweg"); });

    var werte = werteLeiste(teil.bedienung, [["T", "Temperatur"], ["p", "Druck"], ["z", "Zustand"], ["r", "Dichte"]]);

    /* ---------------- Landkarte: Umrechnung und Linien ---------------- */
    function rand() { return { l: 46, r: 12, o: 14, u: 40 }; }
    function px(T) { var r = rand(); return r.l + (T - s.T0) / (s.T1 - s.T0) * (karte.b - r.l - r.r); }
    function py(p) { var r = rand(); return karte.h - r.u - ln(p / s.p0) / ln(P_MAX / s.p0) * (karte.h - r.o - r.u); }
    function vonPixel(x, y) {
      var r = rand();
      return [s.T0 + begrenze((x - r.l) / (karte.b - r.l - r.r), 0, 1) * (s.T1 - s.T0),
        s.p0 * pot(P_MAX / s.p0, begrenze((karte.h - r.u - y) / (karte.h - r.o - r.u), 0, 1))];
    }
    function linienBauen() {
      function reihe(f, a, b, n) {
        var l = [];
        for (var i = 0; i <= n; i++) {
          var T = a + (b - a) * i / n, p = f(T);
          if (p >= s.p0 * 0.999) l.push([T, Math.min(p, P_MAX)]);
        }
        return l;
      }
      /* Schmelzkurve steil: Stützstellen gleichmäßig in ln p */
      var schm = [];
      for (var i = 0; i <= 60; i++) {
        var p = s.pt * pot(P_MAX / s.pt, i / 60), a = s.Tt, b = s.schmelzEnde;
        for (var k = 0; k < 40; k++) { var m = (a + b) / 2; if (s.schmelz(m) < p) a = m; else b = m; }
        schm.push([(a + b) / 2, p]);
      }
      linien = { sieden: reihe(s.ps, s.Tt, s.Tc, 160), sub: reihe(s.sub, s.T0, s.Tt, 60), schmelzen: schm };
    }

    /* Punkt setzen; nahe an einer Linie rastet er ein (radius in Pixeln) */
    function setze(T, p, radius) {
      var x = px(T), y = py(p), best = radius, treffer = null, zone;
      if (Math.hypot(x - px(s.Tt), y - py(s.pt)) < radius * 1.5) { T = s.Tt; p = s.pt; zone = "tripel"; }
      else if (Math.hypot(x - px(s.Tc), y - py(s.pc)) < (radius > 4 ? radius * 1.2 : 0.3)) { T = s.Tc; p = s.pc; zone = "kritisch"; }
      else {
        Object.keys(linien).forEach(function (name) {
          var l = linien[name];
          for (var i = 0; i < l.length - 1; i++) {
            var x1 = px(l[i][0]), y1 = py(l[i][1]), dx = px(l[i + 1][0]) - x1, dy = py(l[i + 1][1]) - y1;
            var u = begrenze(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1), 0, 1);
            var d = Math.hypot(x - x1 - u * dx, y - y1 - u * dy);
            if (d < best) { best = d; treffer = [name, l[i][0] + u * (l[i + 1][0] - l[i][0]), exp(ln(l[i][1]) + u * ln(l[i + 1][1] / l[i][1]))]; }
          }
        });
        if (treffer) { zone = treffer[0]; T = treffer[1]; p = treffer[2]; } else zone = gebiet(s, T, p);
      }
      var alt = z.zone;
      z.T = T; z.p = p; z.zone = zone;
      /* Überkritisch gibt es keine Oberfläche: Bezeichnung wechselt, zu sehen ist nichts */
      var ohne = function (n) { return n === "ueber" || n === "kritisch"; };
      if (z.h.e < 0.02 && (ohne(alt) || ohne(zone))) z.h = ziel();
    }
    function ziel() {
      switch (z.zone) {
        case "eis": return { e: 1, f: 0, g: 0 };
        case "gas": return { e: 0, f: 0, g: 1 };
        case "schmelzen": return { e: 0.4, f: 0.6, g: 0 };
        case "sub": return { e: 0.35, f: 0, g: 0.65 };
        case "tripel": return { e: 0.2, f: 0.34, g: 0.46 };
        case "sieden":
          var a = s.rl(z.T), b = s.rv(z.T), f = a - b < 1 ? 0.5 : begrenze((s.rc - b) / (a - b), 0.2, 0.6);
          return { e: 0, f: f, g: 1 - f };
        default: return { e: 0, f: 1, g: 0 };
      }
    }

    /* ---------------- Bedienung ---------------- */
    function selbst(T, p) {
      z.fahrt = null; z.spur = []; z.text = "";
      setze(T, p, 7);
      anstossen(4);
    }
    function anstossen(sek) {
      if (wenigBewegung) { z.h = ziel(); z.siedet = kocht() ? 1 : 0; anzeigen(); malen(); return; }
      z.rest = sek; anzeigen();
      if (!laeuft) { laeuft = true; letzte = null; requestAnimationFrame(takt); }
    }
    function ausEreignis(e) {
      var k = karte.canvas.getBoundingClientRect(), v = vonPixel(e.clientX - k.left, e.clientY - k.top);
      selbst(v[0], v[1]); reglerNeu();
    }
    var zieht = false;
    [griff, karte.canvas].forEach(function (el) {
      el.addEventListener("pointerdown", function (e) {
        if (el === karte.canvas && e.pointerType !== "mouse") return;   // Finger auf der Karte: Seite scrollt
        zieht = true; el.setPointerCapture(e.pointerId);
        if (el === karte.canvas) ausEreignis(e);
        e.preventDefault();
      });
      el.addEventListener("pointermove", function (e) { if (zieht) ausEreignis(e); });
      ["pointerup", "pointercancel"].forEach(function (n) { el.addEventListener(n, function () { zieht = false; }); });
    });
    karte.canvas.addEventListener("click", ausEreignis);

    /* ---------------- Fahrten ----------------
       Abschnitt: [T, p, Dauer in s, Text, "sieden" = auf der Siedekurve bleiben] */
    function fahrten(name) {
      var w = s === WASSER, K = 273.15;
      if (name === "tripel") return w ? [
        [20 + K, ATM, 0, ""],
        [20 + K, s.ps(20 + K), 3.5, "Eine Pumpe saugt die Luft über lauwarmem Wasser ab. Noch bleibt es ruhig."],
        [20 + K, s.ps(20 + K), 2, "Bei 23 hPa kocht das Wasser, und zwar bei 20 °C."],
        [s.Tt, s.pt, 5, "Der Dampf nimmt Wärme mit. Das kochende Wasser wird immer kälter.", "sieden"],
        [s.Tt, s.pt, 5, "Tripelpunkt: Das Wasser kocht und gefriert zugleich. Eis, Wasser und Dampf bestehen nebeneinander."]
      ] : [
        [20 + K, 7e6, 0, ""],
        [20 + K, s.ps(20 + K), 2, "In der Kammer steht flüssiges CO₂ unter hohem Druck. Jetzt öffnet sich ein Ventil."],
        [s.Tt, s.pt, 6, "Das CO₂ kocht und kühlt sich dabei selbst ab.", "sieden"],
        [s.Tt, s.pt, 5, "Tripelpunkt bei −56,6 °C und 5,2 bar: Trockeneis, flüssiges CO₂ und Gas zugleich."]
      ];
      if (name === "kritisch") return [
        [20 + K, s.ps(20 + K), 0, ""],
        [s.Tc * 0.93, s.ps(s.Tc * 0.93), w ? 3.5 : 0.8, "Flüssigkeit und Gas teilen sich die Kammer. Beim Erwärmen wird die Flüssigkeit dünner und das Gas dichter.", "sieden"],
        [s.Tc, s.pc, 7, "Beide Dichten laufen aufeinander zu. Die Oberfläche wird flacher und blasser.", "sieden"],
        [s.Tc, s.pc, 4.5, "Kritischer Punkt: Die Oberfläche ist weg. Der Stoff flackert milchig, weil seine Dichte überall schwankt."],
        [s.Tc * 1.05, s.pc * 1.42, 3.5, "Darüber ist es wieder klar. Die Kammer enthält einen einzigen Stoff, weder Flüssigkeit noch Gas."]
      ];
      if (name === "alltag") return w ? [
        [15 + K, EVEREST, 0, ""],
        [s_siede(EVEREST), EVEREST, 4, "Auf dem Gipfel drückt die Luft nur mit einem Drittel des Normaldrucks. Der Kocher läuft."],
        [s_siede(EVEREST), EVEREST, 5, "Bei 72 °C kocht das Wasser schon. Heißer wird es im offenen Topf nicht, und die Nudeln bleiben hart."],
        [130 + K, EVEREST, 2.5, "Erst wenn alles verdampft ist, steigt die Temperatur weiter."]
      ] : [
        [182, ATM, 0, ""],
        [194.69, ATM, 3, "Trockeneis aus dem Kühllager erwärmt sich an der Luft."],
        [194.69, ATM, 4.5, "Bei −78,5 °C wird es direkt zu Gas. Zum Schmelzen reicht der Luftdruck nicht, dafür wären 5,2 bar nötig."],
        [20 + K, ATM, 3, "Übrig bleibt unsichtbares Gas, keine Pfütze."]
      ];
      var a = w ? [300 + K, 14e6, 6e7, 465 + K, 3.5e6] : [5 + K, 5.5e6, 3e7, 62 + K, 1.7e6];
      return [
        [a[0], a[1], 0, ""],
        [a[0], a[2], 2.5, "Start mit reiner Flüssigkeit. Zuerst steigt nur der Druck."],
        [a[3], a[2], 4.5, "Jetzt wird geheizt, weit über dem kritischen Druck. Nichts kocht, der Stoff wird nur allmählich dünner."],
        [a[3], a[4], 4.5, "Der Druck sinkt wieder. Noch immer keine Blase und keine Oberfläche."],
        [a[0], a[4], 3.5, "Zurück zur Anfangstemperatur: Die Kammer enthält jetzt Gas. Gekocht hat es unterwegs nie."]
      ];
    }
    /* Siedetemperatur zum Druck p */
    function s_siede(p) {
      var a = s.Tt, b = s.Tc;
      for (var i = 0; i < 50; i++) { var m = (a + b) / 2; if (s.ps(m) < p) a = m; else b = m; }
      return a;
    }
    function starte(name) {
      var f = fahrten(name);
      z.fahrt = { teile: f, nr: 1, u: 0 }; z.spur = [];
      setze(f[0][0], f[0][1], 3); z.h = ziel(); z.siedet = 0; z.text = f[1][3];
      if (wenigBewegung) {
        for (var i = 1; i < f.length; i++) for (var k = 1; k <= 30; k++) stand(f, i, k / 30);
        /* bei „Kritischer Punkt“ am Punkt selbst stehen bleiben */
        if (name === "kritisch") { stand(f, 3, 1); z.text = f[3][3]; } else z.text = f[f.length - 1][3];
        z.fahrt = null; reglerNeu(); anstossen(0);
        return;
      }
      reglerNeu(); anstossen(5);
    }
    function stand(f, nr, u) {
      var a = f[nr - 1], b = f[nr], T, p;
      if (b[4]) {
        /* in der dritten Wurzel des Abstands zu Tc: Dichteunterschied schrumpft gleichmäßig */
        var c = function (x) { return Math.cbrt(Math.max(0, s.Tc - x)); }, q = c(a[0]) + (c(b[0]) - c(a[0])) * u;
        T = s.Tc - q * q * q; p = s.ps(T);
      } else { T = a[0] + (b[0] - a[0]) * u; p = exp(ln(a[1]) + ln(b[1] / a[1]) * u); }
      setze(T, p, 2.5);
      if (b[4] && z.zone !== "tripel") { z.zone = T < s.Tc ? "sieden" : "kritisch"; z.T = T; z.p = p; }
      z.spur.push([z.T, z.p]);
    }

    /* ---------------- Zeitschritt ---------------- */
    var laeuft = false, letzte = null, blasen = [], wuerfel = zufall(7), flecken = [];
    for (var i = 0; i < 46; i++) blasen.push({ x: wuerfel(), y: wuerfel(), r: 1.5 + 5 * wuerfel() * wuerfel(), v: 0.25 + 0.35 * wuerfel(), f: 6 * wuerfel() });
    for (i = 0; i < 60; i++) flecken.push({ x: wuerfel(), y: wuerfel(), r: 0.05 + 0.16 * wuerfel(), f: 6.3 * wuerfel(), w: 1.2 + 2 * wuerfel() });
    var risse = [];
    for (i = 0; i < 11; i++) {
      var rx = wuerfel(), ry = wuerfel(), w0 = 6.3 * wuerfel(), l = [[rx, ry]];
      for (var j = 0; j < 4; j++) { w0 += (wuerfel() - 0.5) * 1.3; rx += 0.09 * Math.cos(w0); ry += 0.09 * Math.sin(w0); l.push([rx, ry]); }
      risse.push(l);
    }

    function kocht() { return (z.zone === "sieden" && z.T < s.Tc * 0.985) || z.zone === "tripel"; }

    function takt(j) {
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j; z.zeit += dt;
      if (z.fahrt) {
        var f = z.fahrt, teilStrecke = f.teile[f.nr];
        f.u = Math.min(1, f.u + dt / teilStrecke[2]);
        stand(f.teile, f.nr, f.u);
        z.text = teilStrecke[3];
        if (f.u >= 1) { if (f.nr < f.teile.length - 1) { f.nr++; f.u = 0; } else { z.fahrt = null; z.rest = 3; } }
        reglerNeu();
      } else z.rest -= dt;
      /* Anteile laufen auf das Ziel zu: Schmelzen, Kochen, Gefrieren brauchen Zeit */
      var h0 = z.h, h1 = ziel(), d = 0, sum = 0, n = {};
      ["e", "f", "g"].forEach(function (k) { d = Math.max(d, Math.abs(h1[k] - h0[k])); });
      var u = d < 1e-3 ? 1 : Math.min(1, dt * 0.62 / d);
      ["e", "f", "g"].forEach(function (k) { n[k] = h0[k] + (h1[k] - h0[k]) * u; sum += n[k]; });
      ["e", "f", "g"].forEach(function (k) { n[k] /= sum; });
      var verdampft = z.zone === "gas" && n.f > 0.005 && z.T < s.Tc;
      z.h = n;
      z.siedet += ((kocht() || verdampft ? 1 : 0) - z.siedet) * Math.min(1, dt * 4);
      blasen.forEach(function (b) { b.y -= b.v * dt; if (b.y < 0) { b.y = 1; b.x = wuerfel(); } });
      if (d > 0.01) z.rest = Math.max(z.rest, 0.3);
      anzeigen(); malen();
      if (z.fahrt || z.rest > 0) requestAnimationFrame(takt); else laeuft = false;
    }

    /* ---------------- Anzeige ---------------- */
    var NAMEN = { eis: "fest", fl: "flüssig", gas: "gasförmig", ueber: "überkritisch", kritisch: "kritischer Punkt", tripel: "alle drei zugleich", sieden: "flüssig + Gas", sub: "fest + Gas", schmelzen: "fest + flüssig" };
    function satz() {
      if (z.text) return z.text;
      var w = s === WASSER;
      switch (z.zone) {
        case "eis": return w ? "Eis. Die Moleküle sitzen fest im Gitter." : "Trockeneis: festes Kohlendioxid.";
        case "fl": return z.p > s.pc ? "Flüssigkeit unter so hohem Druck, dass sie beim Erwärmen nie kochen wird." : "Flüssigkeit. Erwärme sie oder senke den Druck, dann erreichst du die Siedekurve.";
        case "gas": return "Gas. Die Moleküle fliegen weit voneinander entfernt umher.";
        case "ueber": return "Überkritisch: ein einziger Stoff ohne Oberfläche, je nach Druck dünn wie ein Gas oder dicht wie eine Flüssigkeit.";
        case "sieden": return "Auf der Siedekurve: Flüssigkeit und Gas bestehen nebeneinander. Fließt Wärme zu, kocht es bei " + grad(z.T) + ".";
        case "sub": return "Auf der Sublimationskurve: Der feste Stoff wird direkt zu Gas, ohne zu schmelzen.";
        case "schmelzen": return "Auf der Schmelzkurve: Fest und flüssig nebeneinander" + (w ? ", wie Eiswürfel im Glas." : ". Das Trockeneis sinkt, denn es ist dichter als die Flüssigkeit.");
        case "tripel": return "Tripelpunkt: Nur hier bestehen fest, flüssig und gasförmig nebeneinander.";
        default: return "Kritischer Punkt: Flüssigkeit und Gas haben dieselbe Dichte. Der Stoff ist milchig trüb.";
      }
    }
    function anzeigen() {
      werte.T.textContent = grad(z.T);
      werte.p.textContent = druck(z.p);
      werte.z.textContent = NAMEN[z.zone];
      var rf = dichteF(), rg = dichteG();
      werte.r.textContent = z.zone === "eis" ? dichte(s.rhoEis) : z.zone === "gas" ? dichte(rg)
        : z.zone === "sieden" || z.zone === "tripel" ? "siehe Bild" : z.zone === "sub" || z.zone === "schmelzen" ? "siehe Bild" : dichte(rf);
      var t = satz();
      if (teil.status.textContent !== t) teil.status.textContent = t;
    }
    function dichteF() {
      if (z.zone === "kritisch") return s.rc;
      if (z.zone === "ueber") return dichteGas(s, z.T, z.p);
      if (z.zone === "fl" || z.zone === "schmelzen") return dichteFl(s, z.T, z.p);
      return s.rl(begrenze(z.T, s.Tt, s.Tc));
    }
    function dichteG() {
      if (z.zone === "gas") return dichteGas(s, z.T, z.p);
      if (z.zone === "sub") return z.p * s.M / (R * z.T);
      return s.rv(begrenze(z.T, s.Tt, s.Tc));
    }

    function schrift(c, px_, fett) { c.font = (fett ? "600 " : "") + px_ + "px Inter, sans-serif"; }

    function malen() { malKarte(); malKammer(); }

    function malKarte() {
      var c = karte.ctx, b = karte.b, H = karte.h, r = rand(), rechts = b - r.r, unten = H - r.u, schmal = b < 480;
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, 0, b, H);
      c.save(); c.beginPath(); c.rect(r.l, r.o, rechts - r.l, unten - r.o); c.clip();
      function weg(l, neu) { l.forEach(function (q, i) { if (i || !neu) c.lineTo(px(q[0]), py(q[1])); else c.moveTo(px(q[0]), py(q[1])); }); }
      c.fillStyle = rgba(farbe("hr-k"), 0.1); c.fillRect(r.l, r.o, rechts, unten);
      c.fillStyle = rgba(farbe("hr-himmel"));
      function flaeche(name, a, bauen) {
        c.beginPath(); bauen(); c.closePath();
        c.fillStyle = rgba(farbe("hr-himmel")); c.fill();
        c.fillStyle = name; c.fill();
      }
      flaeche(rgba(farbe("hr-a"), 0.34), 0, function () { weg(linien.sub, true); weg(linien.schmelzen); c.lineTo(r.l, r.o); c.lineTo(r.l, unten); });
      flaeche(rgba(farbe("hr-b"), 0.34), 0, function () { weg(linien.schmelzen.slice().reverse(), true); weg(linien.sieden); c.lineTo(px(s.Tc), r.o); });
      /* überkritisch: fließender Übergang ohne Grenze */
      var v = c.createLinearGradient(px(s.Tc), 0, rechts, 0);
      v.addColorStop(0, rgba(farbe("hr-b"), 0.34)); v.addColorStop(0.35, rgba(farbe("hr-masse"), 0.3)); v.addColorStop(1, rgba(farbe("hr-masse"), 0.26));
      c.fillStyle = v; c.fillRect(px(s.Tc), r.o, rechts, py(s.pc) - r.o);
      c.strokeStyle = rgba(farbe("hr-text"), 0.4); c.lineWidth = 1; c.setLineDash([3, 4]);
      c.beginPath(); c.moveTo(px(s.Tc), r.o); c.lineTo(px(s.Tc), py(s.pc)); c.lineTo(rechts, py(s.pc)); c.stroke();
      /* Luftdruck */
      c.strokeStyle = rgba(farbe("hr-titel"), 0.55); c.setLineDash([6, 5]);
      c.beginPath(); c.moveTo(r.l, py(ATM)); c.lineTo(rechts, py(ATM));
      if (s === WASSER) { c.moveTo(r.l, py(EVEREST)); c.lineTo(rechts, py(EVEREST)); }
      c.stroke(); c.setLineDash([]);
      /* Grenzlinien */
      c.lineWidth = 2.4; c.lineJoin = "round";
      [["sub", "hr-a"], ["schmelzen", "hr-a"], ["sieden", "hr-m"]].forEach(function (q) {
        c.strokeStyle = rgba(farbe(q[1])); c.beginPath(); weg(linien[q[0]], true); c.stroke();
      });
      if (z.spur.length > 1) {
        c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 2; c.setLineDash([2, 4]);
        c.beginPath(); weg(z.spur, true); c.stroke(); c.setLineDash([]);
      }
      c.restore();
      /* Achsen */
      schrift(c, 11); c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "center";
      s.striche.forEach(function (t) {
        var x = px(t + 273.15); if (x < r.l || x > rechts - 6) return;
        c.fillText(String(t).replace("-", "−"), x, unten + 15);
        c.fillRect(x - 0.5, unten, 1, 4);
      });
      c.textAlign = "right";
      for (var e = Math.round(ln(s.p0) / Math.LN10); e <= 8; e++) {
        c.fillText(e < 5 ? zahl(pot(10, e - 5), 5 - e) : tausender(pot(10, e - 5)), r.l - 6, py(pot(10, e)) + 4);
        c.fillRect(r.l - 4, py(pot(10, e)) - 0.5, 4, 1);
      }
      c.fillStyle = rgba(farbe("hr-text")); c.textAlign = "right"; schrift(c, 12);
      c.fillText("Temperatur in °C", rechts, H - 8);
      c.textAlign = "left"; c.fillText("Druck in bar", 6, H - 8);
      c.strokeStyle = rgba(farbe("hr-text"), 0.5); c.lineWidth = 1; c.strokeRect(r.l, r.o, rechts - r.l, unten - r.o);
      /* Namen */
      function name(t, T, p, f, anker, fett, g) {
        schrift(c, g || (schmal ? 12 : 14), fett); c.textAlign = anker || "center";
        c.lineWidth = 3; c.strokeStyle = rgba(farbe("hr-himmel"), 0.75); c.strokeText(t, T, p);
        c.fillStyle = rgba(farbe(f)); c.fillText(t, T, p);
      }
      var w = s === WASSER;
      name("fest", (r.l + px(s.Tt)) / 2 - (w ? 0 : 8), py(w ? 3e6 : 1.2e7), "hr-text", "center", true);
      name("flüssig", px(w ? 440 : 258), py(w ? 1.2e7 : 1.6e7), "hr-text", "center", true);
      name("gasförmig", px(w ? 570 : 312), py(w ? 6000 : 3.5e5), "hr-text", "center", true);
      name("überkritisch", (px(s.Tc) + rechts) / 2, py(w ? 5.2e7 : 3e7) + 4, "hr-text", "center", true, schmal ? 11 : 13);
      name("Luftdruck am Meer", rechts - 6, py(ATM) - 6, "hr-titel", "right", false, 11);
      if (w) name("Luftdruck auf dem Everest", rechts - 6, py(EVEREST) + 13, "hr-titel", "right", false, 11);
      punkt(s.Tt, s.pt, "Tripelpunkt", 9, w ? 15 : 16, "left");
      punkt(s.Tc, s.pc, "kritischer Punkt", w ? -10 : rechts - 6 - px(s.Tc), w ? -7 : 17, "right");
      function punkt(T, p, t, dx, dy, anker) {
        c.fillStyle = rgba(farbe("hr-text")); c.beginPath(); c.arc(px(T), py(p), 4, 0, 7); c.fill();
        name(t, px(T) + dx, py(p) + dy, "hr-text", anker, false, schmal ? 11 : 12);
      }
      /* beweglicher Punkt */
      var x = px(z.T), y = py(z.p);
      c.strokeStyle = rgba(farbe("hr-himmel")); c.lineWidth = 6; c.beginPath(); c.arc(x, y, 9, 0, 7); c.stroke();
      c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 3; c.stroke();
      c.fillStyle = rgba(farbe("hr-titel")); c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill();
      griff.style.transform = "translate(" + (x - 22) + "px," + (y - 22) + "px)";
    }

    function malKammer() {
      var c = kammer.ctx, b = kammer.b, H = kammer.h;
      var himmel = farbe("hr-himmel"), grau = farbe("stern-fe"), blau = farbe("hr-b"), eisF = farbe("hr-a"), hell = farbe("hr-text");
      c.fillStyle = rgba(himmel); c.fillRect(0, 0, b, H);
      var dick = 20, x0 = 8 + dick, y0 = 8 + dick, bb = b - 2 * x0, hh = H - 2 * y0;
      /* Stahlrahmen mit Schrauben */
      c.fillStyle = rgba(mische(himmel, grau, 0.38)); rund(8, 8, b - 16, H - 16, 14); c.fill();
      c.strokeStyle = rgba(grau, 0.7); c.lineWidth = 1.5; c.stroke();
      c.fillStyle = rgba(mische(himmel, grau, 0.75));
      [0, 1, 2].forEach(function (i) {
        [18, H - 18].forEach(function (y) { c.beginPath(); c.arc(20 + i * (b - 40) / 2, y, 4.5, 0, 7); c.fill(); });
      });
      function rund(x, y, w, h_, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h_, r); c.arcTo(x + w, y + h_, x, y + h_, r); c.arcTo(x, y + h_, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
      c.save(); rund(x0, y0, bb, hh, 8); c.clip();

      var rf = dichteF(), rg = dichteG(), bezug = s.rl(s.Tt);
      function ton(r) { return mische(himmel, blau, 0.06 + 0.72 * pot(begrenze(r / bezug, 0, 1), 0.8)); }
      var m = z.h, unten = y0 + hh;
      c.fillStyle = rgba(ton(rg)); c.fillRect(x0, y0, bb, hh);
      /* Schichten von unten: Wasser unter Eis, CO₂ über Trockeneis */
      var hf = m.f * hh, he = m.e * hh, schwimmt = s.eisSchwimmt && m.f > 0.02 && m.e > 0.004,
          flUnten = s.eisSchwimmt ? unten : unten - he, flOben = flUnten - hf;
      /* Eis taucht zu 92 % ein; ohne Dampf ist das Wasser überall um die Schollen */
      if (schwimmt) flOben = m.g > 0.02 ? unten - hf - 0.92 * he : y0 - 12;
      var eisUnten = s.eisSchwimmt ? unten - hf : unten;
      var kontrast = begrenze((rf - rg) / bezug, 0, 1), hatSpiegel = m.f > 0.01 && m.g > 0.01;
      var menis = hatSpiegel ? 9 * Math.sqrt(kontrast) : 0;
      if (m.f > 0.003) {
        c.fillStyle = rgba(ton(rf));
        c.beginPath(); spiegel(true); c.lineTo(x0 + bb, flUnten + 1); c.lineTo(x0, flUnten + 1); c.closePath(); c.fill();
      }
      function spiegel(anfang) {
        for (var i = 0; i <= 40; i++) {
          var x = i / 40, y = flOben - menis * (exp(-x * bb / 11) + exp(-(1 - x) * bb / 11)) + (z.siedet > 0.05 ? 1.6 * z.siedet * Math.sin(i * 0.9 + z.zeit * 7) * Math.sin(i * 0.37 - z.zeit * 4) : 0);
          if (i || !anfang) c.lineTo(x0 + x * bb, y); else c.moveTo(x0, y);
        }
      }
      if (hatSpiegel) {
        c.strokeStyle = rgba(hell, 0.95 * pot(kontrast, 0.7)); c.lineWidth = 2; c.beginPath(); spiegel(true); c.stroke();
      }
      /* Blasen */
      if (z.siedet > 0.03 && m.f > 0.02) {
        c.lineWidth = 1.2;
        blasen.forEach(function (q) {
          var y = flOben + q.y * (flUnten - flOben), x = x0 + bb * (0.04 + 0.92 * q.x) + 3 * Math.sin(z.zeit * 5 + q.f);
          var r = q.r * (1.25 - 0.5 * q.y);
          if (y - r < flOben + 1) return;
          c.strokeStyle = rgba(hell, 0.75 * z.siedet); c.fillStyle = rgba(himmel, 0.4 * z.siedet);
          c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
        });
      }
      /* Eis */
      if (m.e > 0.004) {
        var schollen = s.eisSchwimmt && m.f > 0.05 && m.e < 0.7 ? 5 : 1, bSch = bb / schollen;
        c.save(); c.beginPath();
        for (var i = 0; i < schollen; i++) {
          var luft = schollen > 1 ? 5 : 0, l = x0 + i * bSch + luft, r2 = x0 + (i + 1) * bSch - luft;
          var o = eisUnten - he + (schollen > 1 ? 3 * Math.sin(i * 2.1) : 0), u = eisUnten - (schollen > 1 ? he * 0.25 * (0.5 + 0.5 * Math.sin(i * 3.7)) : 0);
          c.moveTo(l + luft, o); c.lineTo(r2 - luft, o + (schollen > 1 ? 2 : 0)); c.lineTo(r2, (o + u) / 2);
          c.lineTo(r2 - 2 * luft, u); c.lineTo(l + luft, u - (schollen > 1 ? 2 : 0)); c.lineTo(l, (o + u) / 2); c.closePath();
        }
        c.fillStyle = rgba(mische(himmel, s.eisSchwimmt ? eisF : hell, 0.8)); c.fill();
        c.strokeStyle = rgba(hell); c.lineWidth = 1.5; if (m.e < 0.98) c.stroke();
        c.clip(); c.strokeStyle = rgba(himmel, 0.28); c.lineWidth = 1.2;
        risse.forEach(function (q) { c.beginPath(); q.forEach(function (k, i) { c[i ? "lineTo" : "moveTo"](x0 + k[0] * bb, y0 + k[1] * hh); }); c.stroke(); });
        c.restore();
      }
      /* kritische Opaleszenz (Breite und Stärke schematisch) */
      var dT = (z.T / s.Tc - 1) / 0.005, dP = (ln(z.p / s.pc) - 7.4 * ln(z.T / s.Tc)) / 0.09;
      var milch = z.zone === "kritisch" ? 1 : 1 / (1 + dT * dT + dP * dP);
      if (milch > 0.03) {
        c.fillStyle = rgba(hell, 0.42 * milch); c.fillRect(x0, y0, bb, hh);
        flecken.forEach(function (q) {
          var a = 0.5 + 0.5 * Math.sin(z.zeit * q.w + q.f), x = x0 + q.x * bb, y = y0 + q.y * hh, r = q.r * hh * 1.2;
          var v = c.createRadialGradient(x, y, 0, x, y, r), f = q.f > 3.1 ? hell : blau;
          v.addColorStop(0, rgba(f, 0.34 * a * milch)); v.addColorStop(1, rgba(f, 0));
          c.fillStyle = v; c.fillRect(x - r, y - r, 2 * r, 2 * r);
        });
      }
      /* Schilder in den Schichten */
      function schild(name, r, yOben, yUnten, dunkel) {
        var hoeh = yUnten - yOben; if (hoeh < 34) return;
        var y = (yOben + yUnten) / 2, zeile2 = dichte(r);
        schrift(c, 12); var br = c.measureText(zeile2).width; schrift(c, 13, true); br = Math.max(br, c.measureText(name).width) + 18;
        c.fillStyle = rgba(himmel, 0.72); rund(x0 + bb / 2 - br / 2, y - 18, br, 37, 6); c.fill();
        c.textAlign = "center"; c.fillStyle = rgba(hell); c.fillText(name, x0 + bb / 2, y - 3);
        schrift(c, 12); c.fillStyle = rgba(farbe("hr-titel")); c.fillText(zeile2, x0 + bb / 2, y + 13);
      }
      if (m.e > 0.12) schild(s.eis, s.rhoEis, eisUnten - he, eisUnten);
      if (m.f > 0.12) schild(z.zone === "ueber" ? "überkritisch" : z.zone === "kritisch" ? "kritisch" : s.fl, rf, flUnten - hf, flUnten);
      if (m.g > 0.12) schild(s.gas, rg, y0, unten - hf - he);
      c.restore();
      c.strokeStyle = rgba(grau, 0.9); c.lineWidth = 2; rund(x0, y0, bb, hh, 8); c.stroke();
    }

    linienBauen(); setze(z.T, z.p, 0); reglerNeu(); anzeigen(); malen();
  }

  I.modell("druckkammer", druckkammer);
})(window.Interaktiv);
