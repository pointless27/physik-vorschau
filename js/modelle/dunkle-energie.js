

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  var T_H = 977.8 / 67.4;            // 1/H0 in Mrd. Jahren
  var T_VOR = 20;                    // so weit in die Zukunft (Mrd. Jahre)
  var T_ZURUECK = 20;                // linker Rand des Zeitdiagramms
  var A_START = 0.02;                // ab hier wird gezeichnet („Urknall“)
  var A_MAX = 3.6;                   // oberer Rand des Zeitdiagramms
  var DAUER = 13;                    // Sekunden für einen ganzen Durchlauf
  var STERN_ALTER = 13;              // älteste Sterne, Mrd. Jahre (gerundet)

  var SN_Z = [0.010, 0.012, 0.014, 0.016, 0.019, 0.023, 0.026, 0.031, 0.037, 0.043,
    0.051, 0.060, 0.070, 0.082, 0.097, 0.114, 0.134, 0.158, 0.186, 0.218, 0.257,
    0.302, 0.355, 0.418, 0.491, 0.578, 0.679, 0.799, 0.940, 1.105, 1.300];
  var SN_MU = [32.9539, 33.8790, 33.8421, 34.1186, 34.5934, 34.9390, 35.2521, 35.7485,
    36.0698, 36.4346, 36.6511, 37.1580, 37.4302, 37.9566, 38.2533, 38.6129, 39.0679,
    39.3414, 39.7921, 40.1565, 40.5650, 40.9053, 41.4214, 41.7909, 42.2315, 42.6170,
    43.0527, 43.5042, 43.9726, 44.5141, 44.8219];
  var SIGMA2 = [21282, 28155, 6162, 5235, 7303, 3150, 3729, 3222, 3225, 5646, 8630,
    3855, 4340, 2986, 3592, 1401, 1491, 1203, 1032, 1086, 1006, 1541, 1127, 1723,
    1550, 1292, 3941, 2980, 4465, 23902, 19169];          // in 10⁻⁶ mag²

  var MISCHUNGEN = [
    ["Nur Materie", 1.0, 0],
    ["Wenig Materie", 0.3, 0],
    ["Fast nur Dunkle Energie", 0.05, 0.95],
    ["Unser Universum", 0.3, 0.7]
  ];

  /* Leuchtkraft-Entfernung in Einheiten c/H0 */
  function entfernung(z, om, ol) {
    var ok = 1 - om - ol, n = 60, dz = z / n, summe = 0, i, x, e;
    for (i = 0; i <= n; i++) {                       // Simpson-Regel
      x = 1 + i * dz;
      e = Math.sqrt(om * x * x * x + ok * x * x + ol);
      summe += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) / e;
    }
    var weg = summe * dz / 3, w = Math.sqrt(Math.abs(ok));
    if (ok > 1e-6) weg = Math.sinh(w * weg) / w;     // offener Raum
    else if (ok < -1e-6) weg = Math.sin(w * weg) / w; // geschlossener Raum
    return (1 + z) * weg;
  }
  /* Vergleich: Universum, das sich immer gleich schnell ausdehnt */
  function gleichmaessig(z) { return (1 + z) * Math.sinh(Math.log(1 + z)); }
  /* Helligkeitsunterschied in Größenklassen, positiv = schwächer */
  function abweichung(z, om, ol) {
    return z <= 0 ? 0 : 5 * Math.log10(entfernung(z, om, ol) / gleichmaessig(z));
  }

  var SN = SN_Z.map(function (z, i) {
    var modul70 = 5 * Math.log10(gleichmaessig(z) * 299792.458 / 70) + 25;
    return { z: z, d: SN_MU[i] - modul70, s: Math.sqrt(SIGMA2[i] * 1e-6) };
  });

  /* Chi² gegen die Messpunkte; die gemeinsame absolute Helligkeit der
     Supernovae ist frei und wird jeweils bestmöglich gewählt. */
  function guete(om, ol) {
    var sw = 0, swr = 0, r = SN.map(function (p) {
      var x = p.d - abweichung(p.z, om, ol), w = 1 / (p.s * p.s);
      sw += w; swr += w * x;
      return [x, w];
    });
    var mittel = swr / sw;
    return r.reduce(function (s, x) { return s + x[1] * (x[0] - mittel) * (x[0] - mittel); }, 0);
  }

  /* Geschichte a(t): von heute (a = 1) rückwärts und vorwärts rechnen */
  function geschichte(om, ol) {
    function beschl(a) { return -om / (2 * a * a) + ol * a; }
    function lauf(richtung, ende) {
      var a = 1, v = 1, t = 0, liste = [], dt, b;
      while (Math.abs(t) * T_H < ende && a > 0.004 && a < 12) {
        dt = richtung * 0.002 * Math.min(1, Math.pow(a, 1.5) * 2);
        b = beschl(a);
        a += v * dt + 0.5 * b * dt * dt;
        if (a <= 0.004) break;
        v += 0.5 * (b + beschl(a)) * dt;
        t += dt;
        liste.push([t * T_H, a]);
      }
      return liste;
    }
    var zurueck = lauf(-1, 80), vor = lauf(1, T_VOR);
    return zurueck.reverse().concat([[0, 1]], vor);
  }

  function universumMischer(fig) {
    var teil = geruest(fig);
    var z = { om: 1, ol: 0, t: 0, spielt: false };
    var g = {};                                     // berechnete Größen

    /* Galaxien einer Kachel (Seitenlänge 1), die sich im Raum wiederholt */
    var wuerfel = zufall(8), galaxien = [];
    for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
      galaxien.push({
        x: (i + 0.15 + 0.7 * wuerfel()) / 5, y: (j + 0.15 + 0.7 * wuerfel()) / 5,
        r: 0.7 + 0.7 * wuerfel(), w: Math.PI * wuerfel(), flach: 0.35 + 0.6 * wuerfel(),
        f: ["hr-a", "hr-f", "hr-g", "hr-k"][Math.floor(4 * wuerfel())]
      });
    }

    var wahl = auswahl(teil.bedienung, "Mischung:", "Mischung wählen",
      MISCHUNGEN.map(function (m) { return m[0]; }), function (n) {
        z.om = MISCHUNGEN[n][1]; z.ol = MISCHUNGEN[n][2];
        rM.setze(z.om * 100); rL.setze(z.ol * 100);
        neu();
      });
    teil.bedienung.insertBefore(wahl[0].parentNode, teil.bedienung.firstChild);

    function prozent(x) { return zahl(x, 0) + " %"; }
    var rM = regler(teil.regler, { name: "Materie", min: 5, max: 150, schritt: 5, wert: 100, anzeige: prozent },
      function (x) { z.om = x / 100; neu(); });
    var rL = regler(teil.regler, { name: "Dunkle Energie", min: 0, max: 120, schritt: 5, wert: 0, anzeige: prozent },
      function (x) { z.ol = x / 100; neu(); });

    var bild = leinwand(teil.buehne, "um-buehne",
      "Links ein Ausschnitt des Universums mit Galaxien, rechts die Ausdehnung über der Zeit und die Helligkeit der Supernovae im Vergleich mit der gewählten Mischung",
      function (b) { return b < 560 ? Math.round(b * 1.0 + 400) : begrenze(b * 0.68, 420, 560); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Ab dem Urknall", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (wenigBewegung) { z.t = z.t >= T_VOR ? 0 : T_VOR; anzeigen(); malen(); return; }
      if (z.t === 0 || z.t >= g.ende) z.t = g.start;
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Heute", null, function () { z.t = 0; z.spielt = false; anzeigen(); malen(); });

    var werte = werteLeiste(teil.bedienung, [["zeit", "Zeitpunkt"], ["a", "Abstände der Galaxien"],
      ["alter", "Alter heute"], ["seit", "Wird schneller seit"], ["passt", "Passt zu den Supernovae?"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.t = Math.min(g.ende, z.t + dt * (g.ende - g.start) / DAUER);
      if (z.t >= g.ende) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function neu() {                                // nach jeder Änderung der Mischung
      g.kurve = geschichte(z.om, z.ol);
      g.alter = -g.kurve[0][0];
      g.start = g.kurve[0][0];
      for (var n = 0; n < g.kurve.length; n++) if (g.kurve[n][1] >= A_START) { g.start = g.kurve[n][0]; break; }
      g.start = Math.max(g.start, -45);
      g.ende = g.kurve[g.kurve.length - 1][0];
      g.aWende = z.ol > 0 ? Math.pow(z.om / (2 * z.ol), 1 / 3) : Infinity;
      g.tWende = g.aWende < 1 ? zeitBei(g.aWende) : null;
      g.chi = guete(z.om, z.ol);
      g.sn = [];
      for (var x = 0; x <= 1.4001; x += 0.02) g.sn.push([x, abweichung(x, z.om, z.ol)]);
      z.t = 0; z.spielt = false;
      var treffer = -1;
      MISCHUNGEN.forEach(function (m, k) {
        if (Math.abs(m[1] - z.om) < 0.001 && Math.abs(m[2] - z.ol) < 0.001) treffer = k;
      });
      markiere(wahl, treffer);
      anzeigen(); malen();
    }

    function suche(spalte, wert) {                  // lineare Interpolation in der Kurve
      var k = g.kurve, u = 0, o = k.length - 1, m;
      if (wert <= k[0][spalte]) return k[0][1 - spalte];
      if (wert >= k[o][spalte]) return k[o][1 - spalte];
      while (o - u > 1) { m = (u + o) >> 1; if (k[m][spalte] <= wert) u = m; else o = m; }
      var f = (wert - k[u][spalte]) / (k[o][spalte] - k[u][spalte]);
      return k[u][1 - spalte] + f * (k[o][1 - spalte] - k[u][1 - spalte]);
    }
    function aBei(t) { return suche(0, t); }
    function zeitBei(a) { return suche(1, a); }

    function urteil() {
      var mehr = g.chi - 29.4;                      // 29,4 = beste Mischung im Regler-Raster
      return mehr < 6 ? 2 : mehr < 20 ? 1 : 0;
    }

    function anzeigen() {
      var a = aBei(z.t), u = urteil();
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Ab dem Urknall";
      werte.zeit.textContent = Math.abs(z.t) < 0.05 ? "heute"
        : (z.t < 0 ? "vor " : "in ") + zahl(Math.abs(z.t), 1) + " Mrd. Jahren";
      werte.a.textContent = zahl(a, 2) + " × heute";
      werte.alter.textContent = zahl(g.alter, 1) + " Mrd. Jahre";
      werte.seit.textContent = g.tWende === null ? (g.aWende < g.kurve[g.kurve.length - 1][1] ? "noch nicht, erst in Zukunft" : "bisher nicht, wird gebremst")
        : zahl(-g.tWende, 1) + " Mrd. Jahren";
      werte.passt.textContent = ["nein", "nur grob", "ja"][u];
      var satz;
      if (z.spielt && z.t < 0) {
        satz = a < g.aWende ? "Die Anziehung der Materie bremst die Ausdehnung."
          : "Die Dunkle Energie hat die Oberhand: Die Ausdehnung wird schneller.";
      } else if (z.t > 0) {
        satz = g.tWende === null && a < g.aWende ? "Zukunft: Die Galaxien entfernen sich weiter, aber immer langsamer."
          : "Zukunft: Die Galaxien laufen immer schneller auseinander.";
      } else if (g.alter < STERN_ALTER - 0.05) {
        satz = "Dieses Universum wäre erst " + zahl(g.alter, 1) + " Mrd. Jahre alt. Die ältesten Sterne sind aber rund 13 Mrd. Jahre alt" +
          (u === 2 ? "." : u === 1 ? ", und die Supernovae passen nur grob." : ", und die Supernovae passen auch nicht.");
      } else if (u === 2) {
        satz = "Treffer: Die Kurve läuft durch die Messpunkte." +
          (Math.abs(z.om + z.ol - 1) < 0.001 ? " Zusammen sind es genau 100 %, der Raum ist flach."
            : " Zusammen sind es aber " + zahl((z.om + z.ol) * 100, 0) + " %. Suche eine passende Mischung mit genau 100 %.");
      } else {
        var tief = abweichung(0.6, z.om, z.ol) < 0.1;
        satz = z.om >= 0.5 && z.ol >= 0.9 ? "Die Kurve hat die falsche Form. Versuche es mit weniger Materie und weniger Dunkler Energie."
          : tief ? "Die fernen Supernovae sind schwächer als in diesem Universum. Es fehlt Dunkle Energie (oder es ist zu viel Materie da)."
          : "Die fernen Supernovae sind heller als in diesem Universum. Es ist zu viel Dunkle Energie da (oder zu wenig Materie).";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* ---------- Zeichnen ---------- */

    function schrift(c, text, x, y, f, anker, gross) {
      c.font = (gross || 12) + "px Inter, sans-serif";
      c.textAlign = anker || "left";
      c.fillStyle = rgba(farbe(f || "hr-text-schwach"));
      c.fillText(text, x, y);
    }

    function malen() {
      if (!g.kurve) return;
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      if (schmal) {
        malRaum(c, 0, 0, b, h - 440);
        malZeit(c, 38, h - 440 + 34, b - 50, 145);
        malSupernovae(c, 38, h - 206, b - 50, 160);
      } else {
        var links = Math.round(b * 0.46), halb = (h - 40) / 2;
        malRaum(c, 0, 0, links, h);
        malZeit(c, links + 44, 34, b - links - 58, halb - 48);
        malSupernovae(c, links + 44, halb + 50, b - links - 58, halb - 48);
      }
    }

    function malRaum(c, x0, y0, b, h) {
      var a = aBei(z.t), mx = x0 + b / 2, my = y0 + h / 2;
      var kachel = Math.max(b, h) * 1.05 * a;       // Kachelgröße wächst mit a
      var sicht = begrenze((a - 0.09) / 0.14, 0, 1);
      c.save();
      c.beginPath(); c.rect(x0, y0, b, h); c.clip();
      if (sicht > 0) {
        var nx = Math.ceil(b / 2 / kachel + 0.5), ny = Math.ceil(h / 2 / kachel + 0.5), kx, ky;
        c.strokeStyle = rgba(farbe("hr-text-schwach"), 0.18 * sicht);
        c.lineWidth = 1;
        c.beginPath();                              // mitwachsendes Gitter
        for (kx = -3 * nx; kx <= 3 * nx; kx++) { c.moveTo(mx + (kx + 0.5) * kachel / 3, y0); c.lineTo(mx + (kx + 0.5) * kachel / 3, y0 + h); }
        for (ky = -3 * ny; ky <= 3 * ny; ky++) { c.moveTo(x0, my + (ky + 0.5) * kachel / 3); c.lineTo(x0 + b, my + (ky + 0.5) * kachel / 3); }
        c.stroke();
        var gr = Math.min(b, h) * 0.017 * Math.min(1, 0.25 + 0.95 * a);   // Galaxien selbst wachsen später nicht mit
        for (kx = -nx; kx <= nx; kx++) for (ky = -ny; ky <= ny; ky++) {
          galaxien.forEach(function (q) {
            var x = mx + (kx - 0.5 + q.x) * kachel, y = my + (ky - 0.5 + q.y) * kachel, r = gr * q.r;
            if (x < x0 - r || x > x0 + b + r || y < y0 - r || y > y0 + h + r) return;
            if (!kx && !ky && Math.abs(q.x - 0.5) < 0.13 && Math.abs(q.y - 0.5) < 0.13) return;  // Platz für die Milchstraße
            galaxie(c, x, y, r, q.w, q.flach, q.f, sicht);
          });
        }
        galaxie(c, mx, my, gr * 1.6, 0.5, 0.5, "hr-spur-glanz", sicht);
        if (a > 0.45) schrift(c, "Milchstraße", mx, my + gr * 1.6 + 15, "hr-text", "center");
      }
      if (a < 0.4) {                                // Glut des jungen Universums
        var glut = Math.pow(1 - a / 0.4, 2.2);
        var v = c.createRadialGradient(mx, my, 0, mx, my, Math.max(b, h) * 0.75);
        v.addColorStop(0, rgba(farbe("stern-sn-1"), 0.95 * glut));
        v.addColorStop(1, rgba(farbe("hr-k"), 0.8 * glut));
        c.fillStyle = v;
        c.fillRect(x0, y0, b, h);
      }
      c.restore();
      if (a >= 0.25) schrift(c, "Ausschnitt des Universums", x0 + 12, y0 + 20, "hr-text");
    }

    function galaxie(c, x, y, r, w, flach, f, sicht) {
      c.save();
      c.translate(x, y); c.rotate(w); c.scale(1, flach);
      var v = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.7);
      v.addColorStop(0, rgba(farbe("hr-spur"), 0.95 * sicht));
      v.addColorStop(0.25, rgba(farbe(f), 0.75 * sicht));
      v.addColorStop(1, rgba(farbe(f), 0));
      c.fillStyle = v;
      c.beginPath(); c.arc(0, 0, r * 1.7, 0, 2 * Math.PI); c.fill();
      c.restore();
    }

    function malZeit(c, x0, y0, b, h) {
      function X(t) { return x0 + (t + T_ZURUECK) / (T_ZURUECK + T_VOR) * b; }
      function Y(a) { return y0 + h - a / A_MAX * h; }
      schrift(c, "Abstände der Galaxien (heute = 1)", x0 - 26, y0 - 14, "hr-text");
      c.lineWidth = 1; c.strokeStyle = rgba(farbe("hr-linie"));
      c.beginPath();
      [0, 1, 2, 3].forEach(function (a) { c.moveTo(x0, Y(a)); c.lineTo(x0 + b, Y(a)); });
      c.moveTo(X(0), y0); c.lineTo(X(0), y0 + h);
      c.stroke();
      [0, 1, 2, 3].forEach(function (a) { schrift(c, String(a), x0 - 8, Y(a) + 4, null, "right"); });
      schrift(c, "vor 10", X(-10), y0 + h + 16, null, "center");
      schrift(c, "heute", X(0), y0 + h + 16, null, "center");
      schrift(c, "in 10 Mrd. J.", X(10), y0 + h + 16, null, "center");
      c.save();
      c.beginPath(); c.rect(x0, y0, b, h); c.clip();
      c.setLineDash([4, 4]);                        // Vergleich: gleichmäßig
      c.strokeStyle = rgba(farbe("hr-text-schwach"));
      c.beginPath(); c.moveTo(X(-T_H), Y(0)); c.lineTo(X(T_VOR), Y(1 + T_VOR / T_H)); c.stroke();
      c.setLineDash([]);
      zug(c, function (p) { return p[1] <= g.aWende; }, "hr-m");
      zug(c, function (p) { return p[1] >= g.aWende; }, "hr-spur-glanz");
      c.restore();
      function zug(c, dabei, f) {
        c.strokeStyle = rgba(farbe(f)); c.lineWidth = 2.5;
        c.beginPath();
        var an = false, alt = -1e9;
        g.kurve.forEach(function (p) {
          if (!dabei(p)) { an = false; return; }
          var x = X(p[0]);
          if (an && Math.abs(x - alt) < 0.7 && p[1] > 0.1) return;
          if (an) c.lineTo(x, Y(p[1])); else c.moveTo(x, Y(p[1]));
          an = true; alt = x;
        });
        c.stroke();
      }
      schrift(c, "wird gebremst", x0 + 8, y0 + 14, "hr-m");
      schrift(c, "wird schneller", x0 + 8, y0 + 30, "hr-spur-glanz");
      var a = aBei(z.t);
      if (a <= A_MAX && z.t >= -T_ZURUECK) {
        c.fillStyle = rgba(farbe("hr-titel"));
        c.beginPath(); c.arc(X(z.t), Y(a), 5, 0, 2 * Math.PI); c.fill();
      }
    }

    function malSupernovae(c, x0, y0, b, h) {
      var OBEN = 0.5, UNTEN = -0.7, a = aBei(z.t);
      function X(q) { return x0 + q / 1.4 * b; }
      function Y(d) { return y0 + (OBEN - d) / (OBEN - UNTEN) * h; }
      schrift(c, "Helligkeit der Supernovae", x0 - 26, y0 - 14, "hr-text");
      c.lineWidth = 1; c.strokeStyle = rgba(farbe("hr-linie"));
      c.strokeRect(x0, y0, b, h);
      c.save();
      c.beginPath(); c.rect(x0, y0, b, h); c.clip();
      c.setLineDash([4, 4]); c.strokeStyle = rgba(farbe("hr-text-schwach"));
      c.beginPath(); c.moveTo(x0, Y(0)); c.lineTo(x0 + b, Y(0)); c.stroke();
      c.setLineDash([]);
      c.strokeStyle = rgba(farbe("hr-spur")); c.lineWidth = 2.5;
      c.beginPath();
      g.sn.forEach(function (p, k) { if (k) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); });
      c.stroke();
      SN.forEach(function (p) {                     // leuchten auf, sobald ihr Licht losläuft
        if (z.t < 0 && a < 1 / (1 + p.z)) return;
        c.strokeStyle = rgba(farbe("hr-titel"), 0.6); c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(X(p.z), Y(p.d - p.s)); c.lineTo(X(p.z), Y(p.d + p.s)); c.stroke();
        var frisch = z.t < 0 ? begrenze(1 - (a - 1 / (1 + p.z)) / 0.05, 0, 1) : 0;
        c.fillStyle = rgba(farbe("hr-titel"));
        c.beginPath(); c.arc(X(p.z), Y(p.d), 3 + 6 * frisch, 0, 2 * Math.PI); c.fill();
      });
      c.restore();
      schrift(c, "schwächer ↑", x0 + b - 8, y0 + 15, null, "right");
      schrift(c, "heller ↓", x0 + 8, y0 + h - 8, null, "left");
      [0, 0.5, 1].forEach(function (q) { schrift(c, zahl(q, 1), X(q), y0 + h + 16, null, "center"); });
      schrift(c, "Rotverschiebung", x0 + b, y0 + h + 31, null, "right");
    }

    neu();
  }

  I.modell("universumMischer", universumMischer);
})(window.Interaktiv);
