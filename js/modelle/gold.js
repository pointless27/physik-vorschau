

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var HC = 1239.84;                      // h·c in eV·nm
  var KANTE_ECHT = 2.4, KANTE_OHNE = 3.5; // eV

  /* Photonenenergie in eV und Reflexionsgrad in Promille */
  var ENERGIE = [1.39, 1.51, 1.64, 1.76, 1.88, 2.01, 2.13, 2.26, 2.38, 2.5, 2.63, 2.75, 2.88, 3.0, 3.12, 3.25, 3.37, 3.5, 3.62, 3.74, 3.87, 3.99, 4.12, 4.24, 4.36, 4.49];
  var MESSUNG = {
    gold:   [980, 976, 974, 971, 963, 931, 882, 787, 643, 447, 401, 408, 408, 409, 407, 403, 392, 383, 387, 389, 387, 387, 386, 387, 387, 386],
    silber: [996, 995, 996, 993, 991, 987, 987, 983, 984, 981, 979, 980, 978, 968, 963, 956, 928, 876, 785, 669, 55, 81, 163, 212, 238, 256],
    kupfer: [966, 963, 959, 956, 943, 900, 726, 619, 591, 576, 555, 539, 518, 492, 464, 446, 426, 410, 399, 390, 376, 362, 347, 334, 331, 333]
  };
  var METALLE = ["gold", "silber", "kupfer"];

  /* Messkurve bei der Energie e (zwischen den Messpunkten geradlinig) */
  function messwert(metall, e) {
    var r = MESSUNG[metall], n = ENERGIE.length;
    if (e <= ENERGIE[0]) return r[0] / 1000;
    for (var i = 1; i < n; i++) {
      if (e <= ENERGIE[i]) {
        var u = (e - ENERGIE[i - 1]) / (ENERGIE[i] - ENERGIE[i - 1]);
        return (r[i - 1] + u * (r[i] - r[i - 1])) / 1000;
      }
    }
    return r[n - 1] / 1000;
  }

  /* --- Auge: Normalbetrachter und Umrechnung nach sRGB --------------------- */
  function glocke(x, mitte, links, rechts) {
    var q = (x - mitte) * (x < mitte ? links : rechts);
    return Math.exp(-0.5 * q * q);
  }
  var AUGE = [], WEISS = [0, 0, 0];
  for (var l = 390; l <= 730; l += 5) {
    var a = [l,
      0.362 * glocke(l, 442, 0.0624, 0.0374) + 1.056 * glocke(l, 599.8, 0.0264, 0.0323) - 0.065 * glocke(l, 501.1, 0.049, 0.0382),
      0.821 * glocke(l, 568.8, 0.0213, 0.0247) + 0.286 * glocke(l, 530.9, 0.0613, 0.0322),
      1.217 * glocke(l, 437, 0.0845, 0.0278) + 0.681 * glocke(l, 459, 0.0385, 0.0725)];
    AUGE.push(a);
    WEISS[0] += a[1]; WEISS[1] += a[2]; WEISS[2] += a[3];
  }
  /* Lineare RGB-Farbe eines Spektrums R(λ). potenz 2 = Licht, das zweimal
     am Metall gespiegelt wurde (in Ecken und dunklen Flächen satter). */
  function linearFarbe(spiegelt, potenz) {
    var x = 0, y = 0, z = 0;
    AUGE.forEach(function (a) {
      var r = Math.pow(spiegelt(a[0]), potenz);
      x += a[1] * r; y += a[2] * r; z += a[3] * r;
    });
    x *= 0.9505 / WEISS[0]; y /= WEISS[1]; z *= 1.089 / WEISS[2];
    return [3.2406 * x - 1.5372 * y - 0.4986 * z,
            -0.9689 * x + 1.8758 * y + 0.0415 * z,
            0.0557 * x - 0.204 * y + 1.057 * z];
  }
  function alsCss(linear) {
    return rgba(linear.map(function (w) {
      w = begrenze(w, 0, 1);
      return 255 * (w <= 0.0031308 ? 12.92 * w : 1.055 * Math.pow(w, 1 / 2.4) - 0.055);
    }).concat(1));
  }

  /* --- Barren: Quader, oben schmaler, mit einfacher Kamera ----------------- */
  var DREH = -0.52, KIPP = 0.44;
  function projiziere(p) {
    var cx = p[0] * Math.cos(DREH) - p[2] * Math.sin(DREH),
        cz = p[0] * Math.sin(DREH) + p[2] * Math.cos(DREH);
    var y = p[1] * Math.cos(KIPP) - cz * Math.sin(KIPP),
        tiefe = p[1] * Math.sin(KIPP) + cz * Math.cos(KIPP);
    var k = 9 / (9 - tiefe);             // näher = größer
    return [cx * k, -y * k];
  }
  /* Ecken eines Barrens mit Mittelpunkt (x, z), Unterkante y */
  function ecken(x, y, z) {
    var L = 1.25, B = 0.5, H = 0.52, s = 0.16;
    return [[-L, 0, -B], [L, 0, -B], [L, 0, B], [-L, 0, B],
            [-L + s, H, -B + s], [L - s, H, -B + s], [L - s, H, B - s], [-L + s, H, B - s]]
      .map(function (e) { return projiziere([x + e[0], y + e[1], z + e[2]]); });
  }
  var STAPEL = [ecken(0, 0, -0.56), ecken(0, 0, 0.56), ecken(0, 0.52, 0)];
  /* Flächen: Eckennummern (von außen gesehen gegen den Uhrzeigersinn), Verlauf von Ecke zu Ecke, Helligkeiten
     (Anteil einfach gespiegeltes Licht, Anteil doppelt gespiegeltes) */
  var FLAECHEN = [
    { e: [3, 2, 6, 7], von: 7, bis: 2, h: [[0, 0.5, 0.14], [0.3, 0.2, 0.16], [0.55, 0.42, 0.2], [0.8, 0.13, 0.12], [1, 0.05, 0.1]] },
    { e: [0, 3, 7, 4], von: 4, bis: 3, h: [[0, 0.24, 0.1], [0.5, 0.09, 0.12], [1, 0.02, 0.07]] },
    { e: [2, 1, 5, 6], von: 5, bis: 2, h: [[0, 0.24, 0.1], [0.5, 0.09, 0.12], [1, 0.02, 0.07]] },
    { e: [7, 6, 5, 4], von: 4, bis: 6, h: [[0, 0.62, 0.1], [0.32, 0.95, 0.05], [0.46, 0.5, 0.2], [0.7, 0.72, 0.12], [1, 0.4, 0.2]] }
  ];

  function einsteinSchalter(fig) {
    var z = { metall: 0, s: 1, ziel: 1, laeuft: false };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Metall:", "Metall wählen", ["Gold", "Silber", "Kupfer"], function (i) {
      z.metall = i; z.laeuft = false;
      z.s = 1; schieber.setze(100);
      anzeigen(); malen();
    });

    var bild = leinwand(teil.buehne, "gold-buehne",
      "Drei Metallbarren in der berechneten Farbe und die Kurve, wie viel Licht das Metall bei jeder Wellenlänge zurückwirft",
      function (b) { return b < 600 ? Math.round(b * 1.22) : begrenze(b * 0.46, 300, 400); },
      function () { malen(); });

    var schieber = regler(teil.regler, { name: "Relativität", min: 0, max: 100, schritt: 1, wert: 100,
      anzeige: function (w) { return w === 0 ? "aus" : w + " %"; } }, function (w) {
      z.laeuft = false; z.metall = 0; z.s = w / 100; anzeigen(); malen();
    });

    var schalter = knopf(teil.knoepfe, "Einstein ausschalten", "haupt", function () {
      z.metall = 0;
      z.ziel = z.laeuft ? 1 - z.ziel : (z.s > 0.5 ? 0 : 1);
      if (wenigBewegung) { z.s = z.ziel; schieber.setze(z.s * 100); anzeigen(); malen(); return; }
      letzte = null;
      if (!z.laeuft) { z.laeuft = true; requestAnimationFrame(takt); }
    });

    var werte = werteLeiste(teil.bedienung, [["kante", "Sprung ab"], ["blau", "Blau zurück"], ["gruen", "Grün zurück"], ["rot", "Rot zurück"]]);

    var letzte = null;
    function takt(j) {
      if (!z.laeuft) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      var schritt = dt / 1.8;            // ganzer Weg in 1,8 s
      z.s = z.ziel > z.s ? Math.min(z.ziel, z.s + schritt) : Math.max(z.ziel, z.s - schritt);
      if (z.s === z.ziel) z.laeuft = false;
      schieber.setze(z.s * 100);
      anzeigen(); malen();
      if (z.laeuft) requestAnimationFrame(takt);
    }

    function kante() {
      return z.metall === 1 ? 3.9 : z.metall === 2 ? 2.1 : KANTE_ECHT + (1 - z.s) * (KANTE_OHNE - KANTE_ECHT);
    }
    function spiegelt(nm) {
      var schub = z.metall === 0 ? (1 - z.s) * (KANTE_OHNE - KANTE_ECHT) : 0;
      return messwert(METALLE[z.metall], HC / nm - schub);
    }

    function anzeigen() {
      markiere(wahl, z.metall);
      schalter.textContent = (z.laeuft ? z.ziel === 1 : z.metall === 0 && z.s > 0.5) || z.metall !== 0
        ? "Einstein ausschalten" : "Einstein einschalten";
      var e = kante();
      werte.kante.textContent = zahl(e, 1) + " eV";
      werte.blau.textContent = Math.round(100 * spiegelt(450)) + " %";
      werte.gruen.textContent = Math.round(100 * spiegelt(530)) + " %";
      werte.rot.textContent = Math.round(100 * spiegelt(650)) + " %";
      var satz = z.metall === 1 ? "Echtes Silber: Der Sprung liegt weit im Ultravioletten, alle sichtbaren Farben kommen zurück."
        : z.metall === 2 ? "Echtes Kupfer: Schon grünes und gelbes Licht wird zum Teil verschluckt. Das liegt am Aufbau des Kupferatoms, kaum an Einstein."
        : z.s > 0.97 ? "Echtes Gold: Blau und Violett werden zum großen Teil verschluckt, übrig bleibt Gelb."
        : z.s > 0.6 ? "Der Sprung braucht mehr Energie. Erst kommt mehr Grün zurück, dann auch mehr Blau, das Gold wird blasser."
        : z.s > 0.25 ? "Der Sprung rutscht an den violetten Rand. Die Barren haben nur noch einen Stich ins Gelbe."
        : "Der Sprung liegt im Ultravioletten. Alle sichtbaren Farben kommen zurück: Dieses Gold sieht aus wie Silber.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 600;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      if (schmal) {
        barren(c, 0, 0, b, h * 0.47);
        kurve(c, 46, h * 0.53, b - 60, h * 0.47 - 44);
      } else {
        barren(c, 0, 0, b * 0.5, h);
        kurve(c, b * 0.5 + 48, 40, b * 0.5 - 68, h - 88);
      }
    }

    function barren(c, x0, y0, b, h) {
      var eins = linearFarbe(spiegelt, 1), zwei = linearFarbe(spiegelt, 2);
      var k = Math.min(b / 3.5, h / 2.65), mx = x0 + b / 2, my = y0 + h * 0.66;
      function pkt(p) { return [mx + p[0] * k, my + p[1] * k]; }
      /* Widerschein auf dem Tisch */
      c.save();
      c.translate(mx, my + 0.32 * k); c.scale(1, 0.36);
      var g = c.createRadialGradient(0, 0, 0, 0, 0, 1.75 * k);
      g.addColorStop(0, alsCss(eins.map(function (w) { return 0.16 * w; })));
      g.addColorStop(1, rgba(farbe("hr-himmel")));
      c.fillStyle = g;
      c.beginPath(); c.arc(0, 0, 1.75 * k, 0, 2 * Math.PI); c.fill();
      c.restore();
      STAPEL.forEach(function (ecke) {
        FLAECHEN.forEach(function (f) {
          var p = f.e.map(function (i) { return pkt(ecke[i]); });
          /* nur Flächen, die zur Kamera zeigen (Umlaufsinn) */
          var kreuz = (p[1][0] - p[0][0]) * (p[2][1] - p[1][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[1][0]);
          if (kreuz >= 0) return;
          var v = pkt(ecke[f.von]), n = pkt(ecke[f.bis]);
          var farbverlauf = c.createLinearGradient(v[0], v[1], n[0], n[1]);
          f.h.forEach(function (s) {
            farbverlauf.addColorStop(s[0], alsCss(eins.map(function (w, i) { return s[1] * w + s[2] * zwei[i]; })));
          });
          c.fillStyle = farbverlauf;
          c.beginPath();
          p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); });
          c.closePath(); c.fill();
          c.strokeStyle = alsCss(eins); c.globalAlpha = 0.55; c.lineWidth = 1; c.lineJoin = "round";
          c.stroke(); c.globalAlpha = 1;
        });
      });
      c.fillStyle = rgba(farbe("hr-text"));
      c.font = "600 14px Inter, sans-serif"; c.textAlign = "left";
      c.fillText(z.metall === 1 ? "Silber" : z.metall === 2 ? "Kupfer"
        : z.s > 0.97 ? "Gold" : z.s < 0.03 ? "Gold ohne Einstein" : "Gold mit " + Math.round(z.s * 100) + " % Einstein", x0 + 14, y0 + 26);
    }

    var SPEKTRUM = [[400, 1], [450, 2], [490, 3], [520, 4], [575, 5], [600, 6], [650, 7], [700, 8]];
    function kurve(c, x, y, b, h) {
      var L0 = 300, L1 = 720;
      function px(nm) { return x + (nm - L0) / (L1 - L0) * b; }
      function py(r) { return y + h * (1 - r); }
      /* Fläche unter der Kurve = zurückgeworfenes Licht, in seinen Farben */
      var g = c.createLinearGradient(px(L0), 0, px(L1), 0);
      function stelle(nm) { return (nm - L0) / (L1 - L0); }
      g.addColorStop(0, rgba(farbe("hr-linie")));
      g.addColorStop(stelle(385), rgba(farbe("hr-linie")));
      SPEKTRUM.forEach(function (s) { g.addColorStop(stelle(s[0]), rgba(farbe("spektrum-" + s[1]), 0.75)); });
      c.beginPath(); c.moveTo(px(L0), py(0));
      for (var nm = L0; nm <= L1; nm += 3) c.lineTo(px(nm), py(spiegelt(nm)));
      c.lineTo(px(L1), py(0)); c.closePath();
      c.fillStyle = g; c.fill();
      c.beginPath();
      for (nm = L0; nm <= L1; nm += 3) c.lineTo(px(nm), py(spiegelt(nm)));
      c.strokeStyle = rgba(farbe("hr-text")); c.lineWidth = 2; c.stroke();
      /* Achsen */
      c.lineWidth = 1; c.strokeStyle = rgba(farbe("hr-linie")); c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.font = "12px Inter, sans-serif"; c.textAlign = "right";
      [0, 0.5, 1].forEach(function (r) {
        c.beginPath(); c.moveTo(x, py(r)); c.lineTo(x + b, py(r)); c.stroke();
        c.fillText(Math.round(100 * r) + " %", x - 7, py(r) + 4);
      });
      c.textAlign = "center";
      [300, 400, 500, 600, 700].forEach(function (w) { c.fillText(w, px(w), y + h + 17); });
      c.fillText("Wellenlänge in nm", x + b / 2, y + h + 34);
      c.fillText("ultraviolett", px(346), py(0) - 8);
      c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-text"));
      c.fillText("Zurückgeworfenes Licht", x, y - 12);
      /* Energie, ab der Elektronen springen */
      var k = px(HC / kante());
      c.strokeStyle = rgba(farbe("hr-titel")); c.setLineDash([5, 4]); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(k, py(1)); c.lineTo(k, py(0)); c.stroke(); c.setLineDash([]);
    }

    anzeigen(); malen();
  }

  I.modell("einsteinSchalter", einsteinSchalter);
})(window.Interaktiv);
