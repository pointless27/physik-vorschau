/* =========================================================================
   Modell der Themenseite „mondfinsternis“
     erdschatten: der Mond läuft durch den Schatten der Erde. Links der Blick
     von der Erde zum Mond, rechts (am Handy darunter) der Blick vom Mond zur
     Erde. Wählbar: Weg des Mondes und Zustand der Lufthülle der Erde.
   Bausteine aus js/interaktiv.js, Farben nur aus CSS-Variablen (--hr-…).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      regler = I.regler, farbe = I.farbe, rgba = I.rgba, mische = I.mische,
      zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  /* PHYSIK (alle Längen in km, in Mondentfernung gemessen; in Python nachgerechnet)
     Kernschatten: R_E (1 - d/L) = 4 599 km mit L = 1,382 Mio. km
     Halbschatten: R_E (1 + d/L') = 8 176 km mit L' = 1,357 Mio. km
     Geschwindigkeit des Mondes gegen den Schatten: 2 pi d / 29,53 d = 3 408 km/h
     Blick vom Mond: Erde 0,95° Radius, Sonne 0,267° Radius; die Sonne steht
     um rho/d (im Bogenmaß) neben der Erdmitte, wenn der Mond rho km neben
     der Schattenachse steht. */
  var R_KERN = 4599, R_HALB = 8176, R_MOND = 1737, V = 3408, D_MOND = 384400;
  var R_ERDE_GRAD = 0.95, R_SONNE_GRAD = 0.267;
  var T_ENDE = 190;                       // Minuten vor und nach der Mitte
  var WEGE = [0, 2500, 5200];             // Abstand des Mondwegs von der Schattenmitte
  
  var LUFT = [{ a: 2e-5, zeige: 1 }, { a: 7e-7, zeige: 0.2 }, { a: 0, zeige: 0 }];
  /* Mondboden: Abkühlung durch Abstrahlung, dT/dt = -K (T^4 - T_gl^4) mit
     T_gl = 390 K * (Anteil Sonne)^(1/4). K so gewählt, dass eine zentrale
     Finsternis rund 200 K Abkühlung bringt (EPSC-DPS 2025, Abstract 1060).
     Geprüft 2026-12-30 (nachgerechnet in Python): stark vereinfacht, nur die Größenordnung stimmt. */
  var T_TAG = 390, K_KALT = 3.2e-10;      // K_KALT in 1/(min K^3)

  function sonnenAnteil(rho) {            // sichtbarer Teil der Sonnenscheibe
    if (rho >= R_HALB) return 1;
    if (rho <= R_KERN) return 0;
    var u = 1 - 2 * (rho - R_KERN) / (R_HALB - R_KERN);
    return (Math.acos(u) - u * Math.sqrt(1 - u * u)) / Math.PI;
  }

  function erdschatten(fig) {
    var z = { t: -T_ENDE, weg: 0, luft: 0, spielt: false };
    var teil = geruest(fig);
    var temperatur = [];                  // je Minute, für den gewählten Weg

    var wahlWeg = auswahl(teil.bedienung, "Weg des Mondes:", "Weg des Mondes wählen",
      ["Mitten durch", "Knapp hinein", "Nur gestreift"], function (i) {
        z.weg = i; markiere(wahlWeg, i); rechneTemperatur(); anzeigen(); malen();
      });
    markiere(wahlWeg, 0);
    var wahlLuft = auswahl(teil.bedienung, "Lufthülle der Erde:", "Zustand der Lufthülle wählen",
      ["Klar", "Nach Vulkanausbruch", "Keine Luft"], function (i) {
        z.luft = i; markiere(wahlLuft, i); anzeigen(); malen();
      });
    markiere(wahlLuft, 0);

    var bild = leinwand(teil.buehne, "mf-buehne",
      "Links läuft der Mond durch den Schatten der Erde und färbt sich rot. Rechts der Blick vom Mond: Die Erde schiebt sich vor die Sonne und bekommt einen leuchtenden Ring.",
      function (b) { return b < 560 ? Math.round(b * 0.92) + 180 : begrenze(b * 0.6, 360, 500); },
      function () { malen(); });

    var zeit = regler(teil.regler, {
      name: "Zeit", min: -T_ENDE, max: T_ENDE, schritt: 1, wert: -T_ENDE,
      anzeige: function (w) { return uhr(w); }
    }, function (w) { z.t = w; z.spielt = false; anzeigen(); malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.t >= T_ENDE) z.t = -T_ENDE;
      if (wenigBewegung) { z.t = 0; zeit.setze(0); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Zur Mitte", null, function () {
      z.t = 0; z.spielt = false; zeit.setze(0); anzeigen(); malen();
    });

    var werte = werteLeiste(teil.bedienung,
      [["phase", "Phase"], ["hell", "Helligkeit des Mondes"], ["temp", "Mondboden"]]);

    function uhr(t) {
      var m = Math.round(t + T_ENDE);
      return Math.floor(m / 60) + " h " + (m % 60 < 10 ? "0" : "") + (m % 60) + " min";
    }
    function ort(t) {                     // Mondmitte neben der Schattenachse; läuft nach links (Osten)
      return { x: -V * t / 60, y: -WEGE[z.weg] };
    }
    function rechneTemperatur() {
      var T = T_TAG, i, o, f, gl;
      temperatur = [];
      for (i = 0; i <= 2 * T_ENDE; i++) {
        o = ort(i - T_ENDE);
        f = sonnenAnteil(Math.sqrt(o.x * o.x + o.y * o.y));
        gl = T_TAG * Math.pow(f, 0.25);
        T -= K_KALT * (Math.pow(T, 4) - Math.pow(gl, 4));
        temperatur.push(T);
      }
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.t = Math.min(T_ENDE, z.t + dt * 22);          // 22 Minuten pro Sekunde
      if (z.t >= T_ENDE) z.spielt = false;
      zeit.setze(Math.round(z.t));
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    /* Mondscheibe als kleines Pixelbild: je Punkt Sonnenanteil und rotes Restlicht */
    var klein = document.createElement("canvas"), N = 120;
    klein.width = klein.height = N;
    var kctx = klein.getContext("2d"), daten = kctx.createImageData(N, N);
    var MEERE = [[-0.3, -0.35, 0.3], [0.15, -0.4, 0.22], [0.35, -0.05, 0.2], [-0.4, 0.1, 0.25], [0.05, 0.25, 0.16], [-0.1, -0.1, 0.18]];
    var mittel = 1;                       // mittlere Helligkeit, Vollmond = 1

    function mondBild() {
      var o = ort(z.t), luft = LUFT[z.luft];
      var hell = farbe("hr-f"), tief = mische(farbe("hr-m"), farbe("hr-himmel"), 0.3),
          kupfer = mische(farbe("hr-k"), farbe("hr-m"), 0.35), blau = farbe("hr-a");
      var mitteRho = Math.sqrt(o.x * o.x + o.y * o.y);
      /* Solange ein Teil des Mondes noch in der Sonne liegt, überstrahlt er das
         schwache Rot (wie für Auge und Kamera). Erst in der totalen Phase ist es voll zu sehen. */
      var rest = sonnenAnteil(mitteRho + R_MOND);
      var blende = 0.22 + 0.78 * (1 - begrenze(rest * 30, 0, 1));
      var summe = 0, zahlPunkte = 0, p = 0, i, j, k;
      for (j = 0; j < N; j++) {
        for (i = 0; i < N; i++, p += 4) {
          var u = (i + 0.5) / N * 2 - 1, v = (j + 0.5) / N * 2 - 1, r2 = u * u + v * v;
          if (r2 > 1) { daten.data[p + 3] = 0; continue; }
          var rho = Math.sqrt(Math.pow(o.x + u * R_MOND, 2) + Math.pow(o.y + v * R_MOND, 2));
          var f = sonnenAnteil(rho);
          var q = Math.min(1, rho / R_KERN);
          var rot = rho < R_HALB ? luft.a * (1 + 9 * q * q) : 0;
          var grau = 1;
          for (k = 0; k < MEERE.length; k++) {
            var du = u - MEERE[k][0], dv = v - MEERE[k][1];
            grau -= 0.2 * Math.exp(-(du * du + dv * dv) / (MEERE[k][2] * MEERE[k][2]));
          }
          grau *= 0.82 + 0.18 * Math.sqrt(1 - r2);    // leichte Randabdunklung
          summe += f + rot; zahlPunkte++;
          /* Anzeige: Sonnenlicht mit Wurzel (Halbschatten bleibt hell), Rot nach der Wahl der Luft */
          var s = Math.pow(f, 0.6) * grau;
          var rf = mische(tief, kupfer, q * q);
          if (q > 0.9 && rho < R_KERN * 1.04) rf = mische(rf, blau, 0.35 * begrenze((q - 0.9) / 0.1, 0, 1));
          var g = rho < R_KERN * 1.04 ? luft.zeige * blende * grau * (0.8 + 0.35 * q * q) : 0;
          daten.data[p] = Math.min(255, hell[0] * s + rf[0] * g * (1 - s));
          daten.data[p + 1] = Math.min(255, hell[1] * s + rf[1] * g * (1 - s));
          daten.data[p + 2] = Math.min(255, hell[2] * s + rf[2] * g * (1 - s));
          daten.data[p + 3] = 255;
        }
      }
      kctx.putImageData(daten, 0, 0);
      mittel = summe / zahlPunkte;
    }

    function phase() {
      var o = ort(z.t), rho = Math.sqrt(o.x * o.x + o.y * o.y);
      if (rho >= R_HALB + R_MOND) return 0;           // Vollmond
      if (rho >= R_KERN + R_MOND) return 1;           // Halbschatten
      if (rho > R_KERN - R_MOND) return 2;            // teilweise
      return 3;                                       // total
    }

    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      mondBild();
      var ph = phase();
      werte.phase.textContent = ["Vollmond", "im Halbschatten", "teilweise im Kernschatten", "total verfinstert"][ph];
      werte.hell.textContent = mittel > 0.095 ? zahl(mittel * 100, 0) + " % des Vollmonds"
        : mittel > 0.0015 ? zahl(mittel * 100, 1) + " % des Vollmonds"
        : mittel > 0 ? "1/" + tausender(+(1 / mittel).toPrecision(1)) + " des Vollmonds"
        : "nichts";
      var T = temperatur[Math.round(z.t + T_ENDE)] - 273;
      werte.temp.textContent = "etwa " + (T < 0 ? "−" : "+") + zahl(Math.abs(Math.round(T / 5) * 5), 0) + " °C";
      var satz;
      if (ph === 0) satz = z.t < 0 ? "Vollmond: Drück auf „Abspielen“ und schick den Mond in den Schatten der Erde."
        : "Vorbei: Der Mond steht wieder im vollen Sonnenlicht.";
      else if (ph === 1) satz = "Halbschatten: Vom Mond aus verdeckt die Erde einen Teil der Sonne. Von der Erde aus sieht man davon fast nichts.";
      else if (ph === 2) satz = z.weg === 2 && Math.abs(z.t) < 20
        ? "Näher kommt der Mond auf diesem Weg nicht heran. Die Finsternis bleibt teilweise."
        : "Der runde Kernschatten liegt auf dem Mond. Der helle Rest überstrahlt das schwache Rot noch.";
      else satz = z.luft === 0 ? "Total: Den Mond trifft nur noch rotes Licht, das die Lufthülle der Erde in den Schatten knickt."
        : z.luft === 1 ? "Total: Staub vom Vulkan schluckt fast alles Licht in der Lufthülle. Der Mond ist kaum noch zu finden."
        : "Total: Ohne Lufthülle käme kein Licht in den Schatten. Der Mond wäre verschwunden.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    var sterne = [], wuerfel = zufall(11), si;
    for (si = 0; si < 90; si++) sterne.push([wuerfel(), wuerfel(), 0.5 + wuerfel()]);

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie");
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      /* Felder: links (oben) der Himmel, rechts (unten) der Blick vom Mond */
      var lb = schmal ? b : Math.round(b * 0.64), lh = schmal ? h - 180 : h;
      var rx = schmal ? 0 : lb, ry = schmal ? lh : 0, rb = schmal ? b : b - lb, rh = schmal ? 180 : h;
      var ph = phase(), dunkel = ph === 3 ? 1 : ph === 2 ? 0.55 : 0.3, i;
      for (i = 0; i < sterne.length; i++) {
        c.fillStyle = rgba(text, 0.15 + 0.5 * dunkel * sterne[i][2] / 1.5);
        c.fillRect(sterne[i][0] * b, sterne[i][1] * h, sterne[i][2], sterne[i][2]);
      }
      c.font = "12px Inter, sans-serif";

      /* ---- Blick von der Erde ---- */
      var m = Math.min(lb / 21500, (lh - 34) / (2 * R_HALB + 800));
      var mx = lb / 2, my = lh / 2 + 8;
      c.save(); c.beginPath(); c.rect(0, 0, lb, lh); c.clip();
      c.fillStyle = rgba(farbe("hr-loch"), 0.22);
      c.beginPath(); c.arc(mx, my, R_HALB * m, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-loch"), 0.5);
      c.beginPath(); c.arc(mx, my, R_KERN * m, 0, 2 * Math.PI); c.fill();
      c.setLineDash([3, 4]); c.strokeStyle = rgba(schwach, 0.7);
      c.beginPath(); c.arc(mx, my, R_KERN * m, 0, 2 * Math.PI); c.stroke();
      c.strokeStyle = rgba(schwach, 0.35);
      c.beginPath(); c.arc(mx, my, R_HALB * m, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([]);
      var o = ort(z.t), px = mx + o.x * m, py = my + o.y * m, pr = R_MOND * m;
      c.strokeStyle = rgba(linie);
      c.beginPath(); c.moveTo(0, py); c.lineTo(lb, py); c.stroke();
      c.imageSmoothingEnabled = true;
      c.drawImage(klein, px - pr, py - pr, 2 * pr, 2 * pr);
      if (mittel < 2e-5) {                             // unsichtbarer Mond: zarter Umriss, damit man ihn findet
        c.setLineDash([2, 4]); c.strokeStyle = rgba(schwach, 0.5);
        c.beginPath(); c.arc(px, py, pr, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]);
      }
      c.fillStyle = rgba(schwach); c.textAlign = "center";
      c.fillText("Kernschatten", mx, my + R_KERN * m - 8);
      c.fillText("Halbschatten", mx, my + R_HALB * m - 8);
      c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-titel"));
      c.fillText("Blick von der Erde zum Mond", 12, 20);
      c.restore();

      /* ---- Blick vom Mond ---- */
      c.save(); c.beginPath(); c.rect(rx, ry, rb, rh); c.clip();
      c.fillStyle = rgba(farbe("hr-loch"), 0.35); c.fillRect(rx, ry, rb, rh);
      c.strokeStyle = rgba(linie);
      c.beginPath();
      if (schmal) { c.moveTo(0, ry + 0.5); c.lineTo(b, ry + 0.5); } else { c.moveTo(rx + 0.5, 0); c.lineTo(rx + 0.5, h); }
      c.stroke();
      var g = Math.min(rb / 4.4, (rh - 50) / 2.5);     // Pixel je Grad
      var ex = rx + rb / 2, ey = ry + rh / 2 + 10, er = R_ERDE_GRAD * g, sr = R_SONNE_GRAD * g;
      var grad = 180 / Math.PI / D_MOND;
      var sx = ex - o.x * grad * g, sy = ey - o.y * grad * g;   // gespiegelt: man schaut zurück
      var sonne = farbe("hr-g"), abstand = Math.sqrt(o.x * o.x + o.y * o.y) * grad;
      var frei = sonnenAnteil(abstand / grad);                  // sichtbarer Teil der Sonne
      var schein = c.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 5);
      schein.addColorStop(0, rgba(sonne, 0.5 * frei)); schein.addColorStop(1, rgba(sonne, 0));
      c.fillStyle = schein; c.beginPath(); c.arc(sx, sy, sr * 5, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-f")); c.beginPath(); c.arc(sx, sy, sr, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(mische(farbe("hr-himmel"), farbe("hr-loch"), 0.6));
      c.beginPath(); c.arc(ex, ey, er, 0, 2 * Math.PI); c.fill();
      /* Lichtring der Lufthülle: am hellsten dort, wo die Sonne dicht dahinter steht */
      if (z.luft < 2 && abstand < R_ERDE_GRAD + R_SONNE_GRAD + 0.5) {
        var ringRot = mische(farbe("hr-k"), farbe("hr-m"), 0.5), staerke = z.luft === 0 ? 1 : 0.3, w;
        var richtung = Math.atan2(sy - ey, sx - ex);
        c.lineCap = "round";
        for (w = 0; w < 72; w++) {
          var wi = w / 72 * 2 * Math.PI;
          var lx = ex + er * Math.cos(wi), ly = ey + er * Math.sin(wi);
          var ab = Math.max(0, Math.sqrt((lx - sx) * (lx - sx) + (ly - sy) * (ly - sy)) / g - R_SONNE_GRAD);
          var st = staerke * (0.28 + 0.72 * Math.exp(-ab / 0.35)) * (1 - 0.6 * frei);
          c.strokeStyle = rgba(mische(ringRot, farbe("hr-g"), 0.5 * Math.exp(-ab / 0.15)), st);
          c.lineWidth = 1.5 + 3 * st;
          c.beginPath(); c.arc(ex, ey, er + 0.8, wi - 0.05, wi + 0.05); c.stroke();
        }
        c.lineWidth = 1; c.lineCap = "butt";
        void richtung;
      }
      c.fillStyle = rgba(schwach); c.textAlign = "center";
      c.fillText("Erde", ex, ey + 4);
      c.fillText(frei >= 1 ? "Sonne frei" : frei > 0 ? "Sonne zu " + zahl((1 - frei) * 100, 0) + " % verdeckt" : "Sonne ganz verdeckt", ex, ry + rh - 12);
      c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-titel"));
      c.fillText("Blick vom Mond zur Erde", rx + 12, ry + 20);
      c.restore();
    }

    rechneTemperatur(); anzeigen(); malen();
  }

  I.modell("erdschatten", erdschatten);
})(window.Interaktiv);
