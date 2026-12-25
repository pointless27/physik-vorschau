/* Modell der Seite themen/alltag/ohr.html: hoerskala.
   Zeigt, wie weit die Luft bei einem Ton von 1000 Hz schwingt, im selben
   Maßstab wie Atom, DNA, Virus, Bakterium und Haar. Der Ausschnitt zoomt
   mit dem Schallpegel mit (sechs Zehnerpotenzen von 0 bis 120 dB). */
(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba,
      wenigBewegung = I.wenigBewegung;

  /* PHYSIK
     Schalldruck (Effektivwert)  p = 20 µPa · 10^(L/20)
     Ausschlag der Luft          s = √2 · p / (ρ·c · 2πf), ρ·c = 413 kg/(m²s)
                                 0 dB → 10,9 pm, 120 dB → 10,9 µm
     Trommelfell                 rund 1 nm bei 60 dB unter 1 kHz (Dalhoff u. a.,
                                 PNAS 2007), linear umgerechnet: s / 11
     Leistung am Trommelfell     p²/(ρ·c) · 55 mm² */
  var F = 1000, RHO_C = 413, P0 = 2e-5, FLAECHE = 55e-6, PM = 1e-12;
  var AUSSCHNITT = 16;                 // Breite der Bühne in Ausschlägen
  var ZEITLUPE = 1000;                 // 1000 Hz → eine Schwingung pro Sekunde

  function druck(L) { return P0 * Math.pow(10, L / 20); }
  function ausschlag(L) { return Math.SQRT2 * druck(L) / (RHO_C * 2 * Math.PI * F); }

  var GERAEUSCHE = [
    ["Hörschwelle", 0], ["Flüstern", 30], ["Gespräch", 60],
    ["Straße", 85], ["Club", 100], ["Schmerzgrenze", 120]
  ];

  /* Vergleichsgrößen: Durchmesser in Metern */
  var DINGE = [
    { g: 106e-12, name: "Wasserstoffatom", mass: "106 pm" },
    { g: 2e-9,    name: "DNA-Strang",      mass: "2 nm" },
    { g: 25e-9,   name: "Ribosom",         mass: "25 nm" },
    { g: 100e-9,  name: "Grippevirus",     mass: "100 nm" },
    { g: 1e-6,    name: "Bakterium",       mass: "1 µm" },
    { g: 7.5e-6,  name: "rotes Blutkörperchen", mass: "7,5 µm" },
    { g: 70e-6,   name: "Haar",            mass: "70 µm" }
  ];

  /* Länge mit passender Einheit, zwei geltende Ziffern */
  function laenge(m) {
    var e = [[1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"]];
    for (var i = 0; i < e.length; i++) {
      var w = m / e[i][0];
      if (w >= 0.95 || i === e.length - 1) return zahl(w, w < 9.95 ? 1 : 0) + " " + e[i][1];
    }
  }

  /* Leistung in Watt als Zehnerpotenz mit hochgestellten Ziffern */
  function leistung(w) {
    var n = Math.floor(Math.log10(w)), m = w / Math.pow(10, n);
    if (m >= 9.95) { m = 1; n += 1; }
    var hoch = String(n).split("").map(function (c) {
      return c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+c);
    }).join("");
    return zahl(m, 1) + " · 10" + hoch + " W";
  }

  function hoerskala(fig) {
    var z = { L: 0, phase: 0, spielt: false };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Geräusch:", "Geräusch wählen",
      GERAEUSCHE.map(function (g) { return g[0]; }),
      function (i) { stelle(GERAEUSCHE[i][1]); schieber.setze(z.L); });

    var bild = leinwand(teil.buehne, "ok-buehne",
      "Schwingung der Luft im selben Maßstab wie Atom, Virus, Bakterium oder Haar",
      function (b) { return b < 560 ? Math.round(b * 0.95) : begrenze(b * 0.52, 320, 430); },
      function () { malen(); });

    var schieber = regler(teil.regler, {
      name: "Schallpegel", min: 0, max: 120, schritt: 1, wert: 0,
      anzeige: function (w) { return w + " dB"; }
    }, stelle);

    var los = knopf(teil.knoepfe, "▶ Schwingen lassen", "haupt", function () {
      z.spielt = !z.spielt;
      if (wenigBewegung) { z.spielt = false; z.phase = z.phase ? 0 : Math.PI / 2; malen(); return; }
      letzte = null; anzeigen();
      if (z.spielt) requestAnimationFrame(takt);
    });

    var werte = werteLeiste(teil.bedienung, [
      ["luft", "Luft schwingt um"], ["fell", "Trommelfell etwa"], ["watt", "Leistung am Trommelfell"]
    ]);

    function stelle(L) { z.L = L; anzeigen(); malen(); }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.phase = (z.phase + 2 * Math.PI * F / ZEITLUPE * dt) % (2 * Math.PI);
      malen();
      requestAnimationFrame(takt);
    }

    function satz(s) {
      var i, r;
      for (i = DINGE.length - 1; i >= 0; i--) if (DINGE[i].g <= s) break;
      if (i < 0) {
        r = DINGE[0].g / s;
        return "Die Luft schlägt " + (r >= 1.95 ? zahl(r, r < 9.5 ? 1 : 0) + "-mal weniger aus, als ein Atom groß ist."
          : "ungefähr so weit aus, wie ein Atom groß ist.");
      }
      r = s / DINGE[i].g;
      return "Der Ausschlag ist " + (r < 1.3 ? "ungefähr so groß wie: " : zahl(r, r < 9.5 ? 1 : 0) + "-mal so groß wie: ")
        + DINGE[i].name + " (" + DINGE[i].mass + ").";
    }

    function anzeigen() {
      var s = ausschlag(z.L), p = druck(z.L), aktiv = -1;
      GERAEUSCHE.forEach(function (g, i) { if (g[1] === z.L) aktiv = i; });
      markiere(wahl, aktiv);
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Schwingen lassen";
      werte.luft.textContent = "± " + laenge(s);
      werte.fell.textContent = "± " + laenge(s / 11);
      werte.watt.textContent = leistung(1e-12 * Math.pow(10, z.L / 10) * FLAECHE);
      var t = satz(s);
      if (teil.status.textContent !== t) teil.status.textContent = t;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, s = ausschlag(z.L);
      var breite = AUSSCHNITT * s, m = b / breite;      // Pixel pro Meter
      var hell = farbe("hr-text"), matt = farbe("hr-text-schwach"),
          rot = farbe("hr-m"), blau = farbe("hr-b"), gold = farbe("hr-titel");
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      c.font = "12px Inter, sans-serif";
      c.textAlign = "left";

      /* oben: Luftschicht, die um s nach links und rechts schwingt */
      var ho = h * 0.4, mitte = b * 0.5, a = s * m;
      c.fillStyle = rgba(rot, 0.13);
      c.fillRect(mitte - a, 34, 2 * a, ho - 40);
      c.strokeStyle = rgba(rot, 0.5); c.lineWidth = 1; c.setLineDash([3, 4]);
      [mitte - a, mitte + a].forEach(function (x) {
        c.beginPath(); c.moveTo(x, 34); c.lineTo(x, ho - 6); c.stroke();
      });
      c.setLineDash([]);
      var x0 = mitte + a * Math.sin(z.phase);
      c.strokeStyle = rgba(rot); c.lineWidth = 3;
      c.beginPath(); c.moveTo(x0, 30); c.lineTo(x0, ho - 2); c.stroke();
      c.fillStyle = rgba(hell);
      c.fillText("Luftschicht", 12, 22);
      c.fillStyle = rgba(matt);
      c.fillText(b < 460 ? "in Zeitlupe" : "schwingt 1000-mal pro Sekunde, hier verlangsamt", 12, 38);
      c.fillStyle = rgba(rot); c.textAlign = "center";
      c.fillText("± " + laenge(s), mitte, 22);

      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, ho + 8); c.lineTo(b, ho + 8); c.stroke();

      /* unten: Vergleichsgrößen. Jedes Ding beginnt bei 0,35 · Größe, dadurch
         sieht die Reihe in jedem Maßstab gleich aus (selbstähnlich). */
      var boden = h - 44, hoehe = boden - ho - 18, schilder = [];
      c.save();
      c.beginPath(); c.rect(0, ho + 9, b, h - ho - 9); c.clip();
      DINGE.forEach(function (d) {
        var g = d.g * m;
        if (g < 3 || g > 3.2 * b) return;
        var links = 14 + 0.35 * g, r = g / 2, cx = links + r;
        var cy = g > hoehe ? boden - hoehe / 2 : boden - r;
        var deck = begrenze((g - 3) / 12, 0, 1) * begrenze((3.2 * b - g) / (1.2 * b), 0, 1);
        c.fillStyle = rgba(blau, 0.2 * deck);
        c.strokeStyle = rgba(blau, 0.9 * deck); c.lineWidth = 1.5;
        c.beginPath(); c.arc(cx, cy, r, 0, 2 * Math.PI); c.fill(); c.stroke();
        if (g < 26) return;
        var name = d.name + ", " + d.mass, w = c.measureText(name).width;
        var gross = r > hoehe / 2 || cy - r - 7 < ho + 22;      // Name passt nicht darüber
        schilder.push({
          text: name, deck: deck,
          x: begrenze(cx - w / 2, 8, Math.max(8, b - w - 8)),
          y: gross ? ho + 9 + (boden - ho) / 2 : cy - r - 7
        });
      });
      /* Namen zuletzt, mit dunklem Rand, damit keine Linie hindurchläuft */
      c.textAlign = "left"; c.lineWidth = 4; c.lineJoin = "round";
      schilder.forEach(function (t) {
        c.strokeStyle = rgba(farbe("hr-himmel"), 0.85 * t.deck);
        c.strokeText(t.text, t.x, t.y);
        c.fillStyle = rgba(hell, t.deck);
        c.fillText(t.text, t.x, t.y);
      });
      c.restore();

      /* Maßstab */
      var stufe = Math.pow(10, Math.floor(Math.log10(breite * 0.35)));
      var k = breite * 0.35 / stufe, st = (k >= 5 ? 5 : k >= 2 ? 2 : 1) * stufe, lp = st * m;
      c.strokeStyle = rgba(gold); c.lineWidth = 2;
      c.beginPath(); c.moveTo(b - 14 - lp, h - 14); c.lineTo(b - 14, h - 14); c.stroke();
      c.fillStyle = rgba(gold); c.textAlign = "right";
      c.fillText("Maßstab: " + laenge(st).replace(",0", ""), b - 14, h - 21);
      c.textAlign = "left";
    }

    anzeigen(); malen();
  }

  I.modell("hoerskala", hoerskala);
})(window.Interaktiv);
