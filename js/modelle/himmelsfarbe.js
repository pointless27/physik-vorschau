

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba;

  var GRAD = Math.PI / 180;
  var SCHRITTE = 18;                      // Stützstellen auf dem Sehstrahl
  var LICHTSCHRITTE = 8;                  // Stützstellen auf dem Weg zur Sonne
  var BREITE = 84;                        // sichtbarer Ausschnitt in Grad
  var UNTEN = -5;                         // unterer Bildrand in Grad

  /* Streuung am Staub: Winkel in Grad und Phasenfunktion für Rot, Grün, Blau
     (Mittelwert über alle Richtungen ist 1) */
  var STAUB = {
    winkel: [0, 0.5, 1, 1.5, 2, 3, 4, 5, 7, 10, 15, 20, 30, 45, 60, 90, 120, 150, 180],
    phase: [
      [158, 156, 151, 142, 131, 105, 81.1, 60.8, 33.9, 15.9, 6.78, 4.1, 2.22, 1.1, 0.573, 0.185, 0.0886, 0.221, 0.83],
      [232, 228, 217, 199, 179, 134, 96.1, 67.5, 34.1, 14.9, 6.19, 3.77, 2.07, 1.03, 0.535, 0.167, 0.0762, 0.182, 0.682],
      [382, 373, 345, 306, 261, 177, 115, 74.1, 33.6, 13.6, 5.46, 3.29, 1.8, 0.903, 0.469, 0.142, 0.0638, 0.134, 0.488]
    ],
    schwaechung: [1.000, 0.977, 0.954],                   // relativ zu Rot
    albedo: [0.946, 0.888, 0.795]                         // gestreuter Anteil, Rest wird verschluckt
  };

  var WELTEN = [
    { name: "Erde", R: 6371, H: 8, oben: 80, tau: [0.0493, 0.0973, 0.2213],
      ozon: [0.0200, 0.0270, 0.0016], sonne: 0.53, boden: "erde" },
    { name: "Mars", R: 3390, H: 11, oben: 90, tau: STAUB.schwaechung.map(function (s) { return 0.5 * s; }),
      ozon: null, sonne: 0.35, boden: "mars" },
    { name: "Mond", R: 1737, H: 0, oben: 0, tau: [0, 0, 0], ozon: null, sonne: 0.53, boden: "mond" }
  ];

  /* Phasenfunktion P(cos θ) für die drei Farben */
  function phase(welt, cosT, aus) {
    if (welt.name === "Erde") {
      aus[0] = aus[1] = aus[2] = 0.75 * (1 + cosT * cosT);
      return;
    }
    var t = Math.acos(begrenze(cosT, -1, 1)) / GRAD, w = STAUB.winkel, i = 0;
    while (i < w.length - 2 && t > w[i + 1]) i++;
    var u = (t - w[i]) / (w[i + 1] - w[i]);
    for (var f = 0; f < 3; f++) {
      var p = STAUB.phase[f];
      aus[f] = Math.exp(Math.log(p[i]) * (1 - u) + Math.log(p[i + 1]) * u) * STAUB.albedo[f];
    }
  }

  /* Luftmenge in Richtung der Sonne ab Höhe z: [Luft, Ozon] in Einheiten des
     senkrechten Wegs. sinE = Sinus der Sonnenhöhe an diesem Ort.
     Unendlich, wenn der Planet im Weg ist (Schatten). */
  function luftBisSonne(welt, z, sinE, aus) {
    var r = welt.R + z, cos2 = 1 - sinE * sinE;
    if (sinE < 0 && r * Math.sqrt(cos2) < welt.R) { aus[0] = Infinity; aus[1] = 0; return; }
    var rO = welt.R + welt.oben;
    var L = -r * sinE + Math.sqrt(Math.max(0, r * r * sinE * sinE + rO * rO - r * r));
    var luft = 0, ozon = 0, vorher = 0;
    for (var i = 0; i < LICHTSCHRITTE; i++) {
      var bis = L * Math.pow((i + 1) / LICHTSCHRITTE, 1.6), s = (vorher + bis) / 2, ds = bis - vorher;
      var h = Math.sqrt(r * r + s * s + 2 * r * s * sinE) - welt.R;
      luft += Math.exp(-h / welt.H) * ds / welt.H;
      if (welt.ozon) ozon += Math.max(0, 1 - Math.abs(h - 25) / 15) * ds / 15;
      vorher = bis;
    }
    aus[0] = luft; aus[1] = ozon;
  }

  /* Licht aus einer Richtung (Höhe, Azimut zur Sonne in Grad) → [R, G, B] */
  var hin = [0, 0], ph = [0, 0, 0];
  function himmel(welt, hoehe, azimut, sonnenhoehe, aus) {
    aus[0] = aus[1] = aus[2] = 0;
    if (!welt.oben) return;
    var e = Math.max(hoehe, 0) * GRAD, s = sonnenhoehe * GRAD, a = azimut * GRAD;
    var sinE = Math.sin(e), cosE = Math.cos(e), sinS = Math.sin(s), cosS = Math.cos(s);
    var cosT = sinE * sinS + cosE * cosS * Math.cos(a);
    phase(welt, cosT, ph);
    var R = welt.R, rO = R + welt.oben;
    var L = -R * sinE + Math.sqrt(R * R * sinE * sinE + rO * rO - R * R);
    var luft = 0, ozon = 0, vorher = 0;
    for (var i = 0; i < SCHRITTE; i++) {
      var bis = L * Math.pow((i + 1) / SCHRITTE, 2), x = (vorher + bis) / 2, ds = bis - vorher;
      var r = Math.sqrt(R * R + x * x + 2 * R * x * sinE), h = r - R;
      var dichte = Math.exp(-h / welt.H) * ds / welt.H;
      var oz = welt.ozon ? Math.max(0, 1 - Math.abs(h - 25) / 15) * ds / 15 : 0;
      luft += dichte / 2; ozon += oz / 2;
      /* Sonnenhöhe an dieser Stelle: der Boden ist dort gekrümmt */
      luftBisSonne(welt, h, (R * sinS + x * cosT) / r, hin);
      if (hin[0] !== Infinity) {
        for (var f = 0; f < 3; f++) {
          var t = welt.tau[f] * (luft + hin[0]) + (welt.ozon ? welt.ozon[f] * (ozon + hin[1]) : 0);
          aus[f] += welt.tau[f] * dichte * Math.exp(-t) * ph[f];
        }
      }
      luft += dichte / 2; ozon += oz / 2;
      vorher = bis;
    }
  }

  function kurve(x) { return Math.round(255 * Math.pow(begrenze(x, 0, 1), 1 / 2.2)); }

  function himmelsFarben(fig) {
    var z = { welt: 0, hoehe: 30 };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Himmel über:", "Himmelskörper wählen",
      WELTEN.map(function (w) { return w.name; }),
      function (i) { z.welt = i; markiere(wahl, i); neu(); });
    markiere(wahl, 0);

    var bild = leinwand(teil.buehne, "hf-buehne",
      "Himmel über dem Horizont mit der Sonne, Farben aus der Lichtstreuung berechnet",
      function (b) { return b < 560 ? Math.round(b * 0.8) : begrenze(b * 0.52, 320, 480); },
      function () { neu(); });

    regler(teil.regler, { name: "Höhe der Sonne", min: -3, max: 35, schritt: 0.5, wert: z.hoehe,
      anzeige: function (w) { return zahl(w, 1) + "°"; } },
      function (w) { z.hoehe = w; neu(); });

    var werte = werteLeiste(teil.bedienung, [["weg", "Weg durch die Luft"],
      ["blau", "Blau kommt gerade durch"], ["rot", "Rot kommt gerade durch"]]);

    var klein = document.createElement("canvas");      // grob berechnetes Bild
    var geplant = false;
    function neu() {
      if (geplant) return;
      geplant = true;
      requestAnimationFrame(function () { geplant = false; anzeigen(); malen(); });
    }

    function sonnenlicht(welt) {
      if (!welt.oben) return z.hoehe > -0.3 ? [1, 1, 1] : [0, 0, 0];
      var w = [0, 0];
      luftBisSonne(welt, 0.001, Math.sin(z.hoehe * GRAD), w);
      if (w[0] === Infinity) return [0, 0, 0];
      return welt.tau.map(function (t, f) {
        return Math.exp(-t * w[0] - (welt.ozon ? welt.ozon[f] * w[1] : 0));
      });
    }

    function prozent(x) {
      return x === 0 ? "nichts" : x < 0.0001 ? "unter 0,01 %" : zahl(x * 100, x < 0.01 ? 2 : x < 0.1 ? 1 : 0) + " %";
    }

    function anzeigen() {
      var welt = WELTEN[z.welt], licht = sonnenlicht(welt), w = [0, 0];
      if (welt.oben) luftBisSonne(welt, 0.001, Math.sin(z.hoehe * GRAD), w);
      werte.weg.textContent = !welt.oben ? "keine Luft"
        : w[0] === Infinity ? "Sonne unter dem Horizont" : zahl(w[0], w[0] < 10 ? 1 : 0) + "-mal senkrecht";
      werte.blau.textContent = prozent(licht[2]);
      werte.rot.textContent = prozent(licht[0]);
      var h = z.hoehe, satz;
      if (z.welt === 2) satz = "Ohne Luft wird nichts gestreut. Der Himmel ist auch am Tag schwarz.";
      else if (z.welt === 0) satz = h > 12 ? "Der Himmel ist blau. Über dem Horizont wird er weißlich, weil du dort durch viel mehr Luft schaust."
        : h > 3 ? "Die Sonne steht tief. Ihr Licht verliert auf dem langen Weg immer mehr Blau."
        : h >= 0 ? "Sonnenuntergang: Fast nur noch Rot kommt durch. Der Himmel leuchtet um die Sonne orange."
        : "Die Sonne ist weg. Hoch oben wird die Luft noch beleuchtet, das ist die Dämmerung.";
      else satz = h > 12 ? "Am Tag färbt der rosthaltige Staub den Himmel gelblich braun. Nur dicht an der Sonne überwiegt Blau."
        : h >= 0 ? "Je tiefer die Sonne steht, desto deutlicher wird der blaue Schein um sie herum."
        : "Die Sonne ist weg, der Staub hoch oben leuchtet noch nach.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, welt = WELTEN[z.welt];
      var proGrad = b / BREITE, horizont = h + UNTEN * proGrad;       // y des Horizonts
      var kb = 112, kh = Math.round(kb * horizont / b);
      klein.width = kb; klein.height = kh;
      var kc = klein.getContext("2d"), daten = kc.createImageData(kb, kh);
      var roh = new Float32Array(kb * kh * 3), aus = [0, 0, 0], summe = 0, x, y, f, i;
      for (y = 0; y < kh; y++) {
        var hoehe = (kh - y - 0.5) / kh * horizont / proGrad;
        for (x = 0; x < kb; x++) {
          himmel(welt, hoehe, ((x + 0.5) / kb - 0.5) * BREITE, z.hoehe, aus);
          i = (y * kb + x) * 3;
          for (f = 0; f < 3; f++) roh[i + f] = aus[f];
          summe += Math.log(aus[1] + 1e-7);
        }
      }
      /* Belichtung wie beim Auge: Die Helligkeit wird gestaucht (dunkle Szenen
         werden aufgehellt, helle nicht weiß), das Verhältnis der drei Farben
         bleibt dabei erhalten. */
      var mittel = Math.exp(summe / (kb * kh)), k = 0.75 * Math.pow(mittel / 0.08, 0.12) / mittel;
      for (i = 0; i < kb * kh; i++) {
        var r = roh[i * 3], g = roh[i * 3 + 1], bl = roh[i * 3 + 2];
        var hellig = 0.2126 * r + 0.7152 * g + 0.0722 * bl, u = Math.pow(k * hellig, 0.75);
        var faktor = hellig > 0 ? u / (1 + u) / hellig : 0, spitze = Math.max(r, g, bl) * faktor;
        if (spitze > 1) faktor /= spitze;
        daten.data[i * 4] = kurve(r * faktor);
        daten.data[i * 4 + 1] = kurve(g * faktor);
        daten.data[i * 4 + 2] = kurve(bl * faktor);
        daten.data[i * 4 + 3] = 255;
      }
      kc.putImageData(daten, 0, 0);
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
      c.drawImage(klein, 0, 0, b, horizont);

      /* Sonne (doppelt so groß gezeichnet, damit man sie am Handy sieht) */
      var licht = sonnenlicht(welt), hell = Math.max(licht[0], licht[1], licht[2]);
      var sx = b / 2, sy = horizont - z.hoehe * proGrad, sr = welt.sonne * proGrad;
      if (z.hoehe > -1.2) {
        c.save();
        c.beginPath(); c.rect(0, 0, b, horizont); c.clip();
        var ton = hell > 0 ? licht.map(function (l) { return kurve(0.12 + 0.88 * l / hell); }) : [200, 70, 40];
        var farbton = ton.join(",");
        var schein = c.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 5);
        schein.addColorStop(0, "rgba(" + farbton + ",0.55)");
        schein.addColorStop(1, "rgba(" + farbton + ",0)");
        c.fillStyle = schein;
        c.beginPath(); c.arc(sx, sy, sr * 5, 0, 2 * Math.PI); c.fill();
        /* Mitte fast weiß: Die Sonne ist viel heller als der Himmel daneben */
        var scheibe = c.createRadialGradient(sx, sy, 0, sx, sy, sr * 1.15);
        scheibe.addColorStop(0, "rgb(" + ton.map(function (w) { return Math.round((w + 255) / 2); }).join(",") + ")");
        scheibe.addColorStop(1, "rgb(" + farbton + ")");
        c.fillStyle = scheibe;
        c.beginPath(); c.arc(sx, sy, sr * 1.15, 0, 2 * Math.PI); c.fill();
        c.restore();
      }

      /* Boden: flache Hügel, je dunkler, desto tiefer die Sonne */
      var tag = begrenze(0.25 + z.hoehe / 40, 0.12, 1);
      var grund = farbe("hf-boden-" + welt.boden);
      c.fillStyle = "rgb(" + [0, 1, 2].map(function (n) { return Math.round(grund[n] * tag); }).join(",") + ")";
      c.beginPath(); c.moveTo(0, h);
      for (x = 0; x <= b + 6; x += 6) {
        var grad = x / b * BREITE;
        c.lineTo(x, horizont - proGrad * (0.7 + 0.5 * Math.sin(grad / 7 + 1) + 0.3 * Math.sin(grad / 2.9)));
      }
      c.lineTo(b, h); c.closePath(); c.fill();

      c.fillStyle = rgba(farbe("hr-text"));
      c.font = "12px Inter, sans-serif";
      if (b >= 560) c.fillText(welt.name + ", Sonne " + zahl(z.hoehe, 1) + "° hoch", 12, h - 10);
    }

    anzeigen(); malen();
  }

  I.modell("himmelsFarben", himmelsFarben);
})(window.Interaktiv);
