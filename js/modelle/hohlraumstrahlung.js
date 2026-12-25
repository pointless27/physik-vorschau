/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/quantenphysik/hohlraumstrahlung.html
   =========================================================================
   Modelle: planckkurve.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/hohlraumstrahlung.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: PLANCKKURVE  (quantenphysik/hohlraumstrahlung)
     Spektrale Energiedichte pro Wellenlänge
       u_λ = 8πhc/λ⁵ · 1/(e^(hc/λkT) − 1)
     Vergleich: Rayleigh-Jeans u_λ = 8πkT/λ⁴, Wien u_λ = 8πhc/λ⁵ · e^(−hc/λkT).
     Ansicht „angepasst“: lineare Achsen, λ von 0 bis 6 λ_max, Höhe auf das
     Maximum normiert. Ansicht „alle“: doppelt logarithmisch, alle
     Temperaturen gemeinsam, Wien-Gerade λ_max = b/T durch die Maxima.
     Anteil sichtbar (380–750 nm): (15/π⁴) ∫ x³/(eˣ − 1) dx, Simpson.
     ======================================================================= */
  var H = 6.62607015e-34, C = 299792458, K = 1.380649e-23, SIGMA = 5.670374419e-8;
  var B_WIEN = 2.897771955e-3;

  function uL(l, T) { return 8 * Math.PI * H * C / Math.pow(l, 5) / Math.expm1(H * C / (l * K * T)); }
  function uRJ(l, T) { return 8 * Math.PI * K * T / Math.pow(l, 4); }
  function uW(l, T) { return 8 * Math.PI * H * C / Math.pow(l, 5) * Math.exp(-H * C / (l * K * T)); }

  /* Anteil der Strahlung zwischen l1 und l2 (Simpson in x = hc/λkT) */
  function anteil(l1, l2, T) {
    var xa = H * C / (l2 * K * T), xb = H * C / (l1 * K * T);
    if (xa > 700) return 0;
    xb = Math.min(xb, 700);
    var n = 600, d = (xb - xa) / n, sum = 0;
    function g(x) { return x * x * x / Math.expm1(x); }
    for (var i = 0; i <= n; i++) {
      var w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
      sum += w * g(xa + i * d);
    }
    return sum * d / 3 * 15 / Math.pow(Math.PI, 4);
  }

  /* Zahl mit Zehnerpotenz als Text, z. B. „6,4 · 10⁷“ */
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function wiss(x, stellen) {
    if (x >= 0.1 && x < 1e4) return zahl(x, x < 10 ? stellen : 0);
    var ex = Math.floor(Math.log10(x)), m = x / Math.pow(10, ex);
    if (Number(m.toFixed(stellen)) >= 10) { m /= 10; ex += 1; }
    return zahl(m, stellen) + " · 10" + String(ex).split("").map(function (z) { return HOCH[z]; }).join("");
  }

  /* Länge mit passender Einheit */
  function laengeText(l) {
    if (l < 1e-6) return zahl(l * 1e9, 0) + " nm";
    if (l >= 1e-6 && l < 1e-3 && Math.abs(l * 1e6 - Math.round(l * 1e6)) < 1e-6) return zahl(l * 1e6, 0) + " µm";
    if (l < 1e-3) return zahl(l * 1e6, l < 1e-5 ? 2 : 1) + " µm";
    return zahl(l * 1e3, 2) + " mm";
  }

  function planckkurve(fig) {
    var einfach = fig.hasAttribute("data-einfach");   // Fassung für „Verstehen“: Alltagsnamen, weniger Knöpfe
    var STRAHLER = [
      { T: 2.725, name: "2,7 K", wer: "Kosmischer Hintergrund (2,7 K)" },
      { T: 300, name: "300 K", wer: "Zimmer, Mensch (300 K)" },
      { T: 800, name: "800 K", wer: "Herdplatte, dunkelrot (800 K)" },
      { T: 2800, name: "2800 K", wer: "Glühlampe (2800 K)" },
      { T: 5800, name: "5800 K", wer: "Sonnenoberfläche (5800 K)" },
      { T: 10000, name: "10 000 K", wer: "Heißer Stern wie Sirius (10 000 K)" }
    ];
    var VERGLEICH = ["nur Planck", "mit Rayleigh-Jeans", "mit Wien"];
    var ANSICHT = ["angepasst", "alle (logarithmisch)"];
    var z = { t: 4, v: 0, a: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Spektrum eines schwarzen Strahlers über der Wellenlänge für die gewählte Temperatur",
      function (b) { return Math.round(begrenze(b * 0.55, 230, 340)); }, zeichne);

    var knT = auswahl(teil.bedienung, "Strahler", "Temperatur des Strahlers",
      STRAHLER.map(function (q, i) {
        return einfach ? ["Weltall", "Mensch", "Herdplatte", "Glühlampe", "Sonne", "Sirius"][i] : q.name;
      }), function (i) { z.t = i; zeichne(); });
    var knV = einfach ? [] : auswahl(teil.bedienung, "Vergleich", "klassische Näherung einblenden",
      VERGLEICH, function (i) { z.v = i; zeichne(); });
    var knA = einfach ? [] : auswahl(teil.bedienung, "Ansicht", "Achsen",
      ANSICHT, function (i) { z.a = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["lmax", "Maximum bei λ"], ["aus", einfach ? "Abstrahlung" : "Abstrahlung σT⁴"], ["sicht", "davon sichtbar"]
    ]);

    function zeichne() {
      var f = flaeche, B = f.b, Hh = f.h;
      if (!B) return;
      markiere(knT, z.t); markiere(knV, z.v); markiere(knA, z.a);
      f.leeren();
      var g = s("g", null, f.svg);
      var q = STRAHLER[z.t], T = q.T, lm = B_WIEN / T;
      var schmal = B < 420;
      var li = 20, re = B - 16, ob = 16, un = Hh - 34;

      if (z.a === 0) zeichneLinear(g, T, lm, li, re, ob, un, schmal);
      else zeichneLog(g, T, li, re, ob, un, schmal);

      var M = SIGMA * Math.pow(T, 4), sicht = anteil(380e-9, 750e-9, T);
      werte.lmax.textContent = laengeText(lm);
      werte.aus.textContent = wiss(M, 1) + " W/m²";
      werte.sicht.textContent = sicht < 1e-4 ? "praktisch nichts" : zahl(100 * sicht, sicht < 0.01 ? 2 : 0) + " %";

      var satz = q.wer + ", Maximum bei " + laengeText(lm) + ". ";
      if (lm > 750e-9 && sicht < 1e-12) satz += "Sichtbares Licht gibt es praktisch keines, der Körper glüht nicht. ";
      else if (lm > 750e-9 && sicht < 1e-4) satz += "Sichtbar ist nur ein winziger Bruchteil, gerade genug für ein schwaches dunkelrotes Glimmen im Dunkeln. ";
      else if (lm > 750e-9) satz += "Das Maximum liegt im Infraroten, nur der kurzwellige Ausläufer ist sichtbar. ";
      else if (lm < 380e-9) satz += "Das Maximum liegt im Ultravioletten, der Stern wirkt bläulich weiß. ";
      else satz += "Das Maximum liegt mitten im Sichtbaren. ";
      if (z.v === 1) satz += "Rayleigh-Jeans stimmt nur bei großen Wellenlängen und wächst zu kleinen Wellenlängen ohne Grenze: die Ultraviolettkatastrophe.";
      else if (z.v === 2) satz += "Das Wiensche Gesetz trifft links vom Maximum fast genau und liegt bei großen Wellenlängen zu tief.";
      else if (z.a === 1) satz += "Doppelt logarithmisch haben alle Kurven dieselbe Form. Die gestrichelte Gerade durch die Maxima ist das Wiensche Verschiebungsgesetz.";
      teil.status.textContent = satz;
    }

    /* klassische Näherung, nur der Teil innerhalb der Achsen */
    function vergleich(g, T, X, Y, xs) {
      if (z.v === 0) return;
      var fn = z.v === 1 ? uRJ : uW, pk = [];
      for (var i = 1; i <= 500; i++) {
        var l = xs(i / 500), u = fn(l, T);
        if (!(u > 0)) continue;
        var y = Y(u);
        if (!isFinite(y) || y < ob0 || y > un0) continue;
        pk.push(X(l).toFixed(1) + "," + y.toFixed(1));
      }
      if (pk.length > 1) s("polyline", { "class": "kurve kupfer", points: pk.join(" "), fill: "none", style: "stroke-dasharray:6 4;stroke-width:1.8" }, g);
    }
    var ob0 = 16, un0 = 200;

    function zeichneLinear(g, T, lm, li, re, ob, un, schmal) {
      var lmax = 6 * lm, umax = uL(lm, T) * 1.12;
      var X = function (l) { return li + l / lmax * (re - li); };
      var Y = function (u) { return un - u / umax * (un - ob); };
      ob0 = ob; un0 = un;
      // sichtbarer Bereich
      var va = X(380e-9), vb = X(750e-9);
      if (vb > li && va < re) {
        var xa = Math.max(va, li), xb = Math.min(vb, re);
        s("rect", { "class": "flaeche", x: xa, y: ob, width: Math.max(xb - xa, 1.5), height: un - ob }, g);
        if (xb - xa > 40) txt(g, (xa + xb) / 2, un - 6, "sichtbar", "klein", "middle");
        else txt(g, xb + 4, un - 6, "sichtbar", "klein");
      }
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: un, x2: li, y2: ob }, g);
      // Achsenteilung in runden Schritten (1, 2 oder 5 mal Zehnerpotenz)
      var roh = lmax / 5, p10 = Math.pow(10, Math.floor(Math.log10(roh)));
      var schritt = [1, 2, 5, 10].map(function (q) { return q * p10; }).filter(function (w) { return w >= roh * 0.8; })[0];
      for (var m = 1; m * schritt < lmax * 0.98; m++) {
        var x = X(m * schritt);
        s("line", { "class": "achse", x1: x, y1: un, x2: x, y2: un + 4 }, g);
        if (!schmal || m % 2 === 1) txt(g, x, un + 16, laengeText(m * schritt), "klein", "middle");
      }
      txt(g, re, un + 30, "Wellenlänge λ", "klein", "end");
      txt(g, li + 6, ob + 4, "Strahlung je Wellenlänge (Höhe angepasst)", "klein");
      var xs = function (t) { return 1e-12 + t * lmax; };
      vergleich(g, T, X, Y, xs);
      var pk = [];
      for (var i = 1; i <= 500; i++) {
        var l = lmax * i / 500;
        pk.push(X(l).toFixed(1) + "," + Y(uL(l, T)).toFixed(1));
      }
      s("polyline", { "class": "kurve blau", points: pk.join(" "), fill: "none" }, g);
      s("line", { "class": "hilfslinie", x1: X(lm), y1: un, x2: X(lm), y2: Y(uL(lm, T)) }, g);
      s("circle", { "class": "punkt blau", cx: X(lm), cy: Y(uL(lm, T)), r: 3.5 }, g);
      txt(g, X(lm) + 7, Y(uL(lm, T)) - 4, "λmax", "klein blau halo");
    }

    function zeichneLog(g, T, li, re, ob, un, schmal) {
      var lg0 = -7.3, lg1 = -1.6, ug0 = -14, ug1 = 8.5;
      var X = function (l) { return li + 30 + (Math.log10(l) - lg0) / (lg1 - lg0) * (re - li - 30); };
      var Y = function (u) { return un - (Math.log10(u) - ug0) / (ug1 - ug0) * (un - ob); };
      var x0 = li + 30;
      ob0 = ob; un0 = un;
      s("rect", { "class": "flaeche", x: X(380e-9), y: ob, width: X(750e-9) - X(380e-9), height: un - ob }, g);
      s("line", { "class": "achse", x1: x0, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: x0, y1: un, x2: x0, y2: ob }, g);
      [[1e-7, "100 nm"], [1e-6, "1 µm"], [1e-5, "10 µm"], [1e-4, "100 µm"], [1e-3, "1 mm"], [1e-2, "1 cm"]].forEach(function (p, i) {
        var x = X(p[0]);
        if (x > re) return;
        s("line", { "class": "achse", x1: x, y1: un, x2: x, y2: un + 4 }, g);
        if (!schmal || i % 2 === 0) txt(g, x, un + 16, p[1], "klein", "middle");
      });
      for (var ex = -12; ex <= 8; ex += 4) {
        var y = Y(Math.pow(10, ex));
        s("line", { "class": "achse", x1: x0 - 4, y1: y, x2: x0, y2: y }, g);
        I.hoch10(g, x0 - 6, y + 4, ex, "klein", "end");
      }
      txt(g, re, un + 30, "Wellenlänge λ (logarithmisch)", "klein", "end");
      txt(g, x0 + 6, ob + 4, "Strahlung je Wellenlänge in J/m⁴", "klein");
      // Wien-Gerade durch die Maxima
      var wp = [];
      [1.2, 20000].forEach(function (TT) {
        var l = B_WIEN / TT; wp.push(X(l).toFixed(1) + "," + Y(uL(l, TT)).toFixed(1));
      });
      s("polyline", { "class": "hilfslinie", points: wp.join(" "), fill: "none" }, g);
      var xs = function (t) { return Math.pow(10, lg0 + t * (lg1 - lg0)); };
      STRAHLER.forEach(function (q, j) {
        var pk = [];
        for (var i = 0; i <= 400; i++) {
          var l = xs(i / 400), u = uL(l, q.T);
          if (!(u > 0)) continue;
          var y = Y(u);
          if (y > un) continue;
          pk.push(X(l).toFixed(1) + "," + y.toFixed(1));
        }
        var aktiv = j === z.t;
        if (pk.length > 1) s("polyline", { "class": aktiv ? "kurve blau" : "kurve schwach", points: pk.join(" "), fill: "none", style: aktiv ? "" : "stroke-width:1.2" }, g);
      });
      vergleich(g, T, X, Y, xs);
      var lm = B_WIEN / T;
      s("circle", { "class": "punkt blau", cx: X(lm), cy: Y(uL(lm, T)), r: 3.5 }, g);
      txt(g, X(lm) + 7, Y(uL(lm, T)) - 5, STRAHLER[z.t].name, "klein blau halo");
    }

    zeichne();
  }

  I.modell("planckkurve", planckkurve);
})(window.Interaktiv);
