/* =========================================================================
   Modell der Themenseite „Wenn Galaxien kollidieren“ (galaxien-kollision)
   andromedaKurs: Milchstraße und Andromeda von heute bis in 10 Mrd. Jahren,
   Querbewegung einstellbar, dazu hundert ausgewürfelte Zukünfte.

   PHYSIK (Einheiten: kpc, km/s, Milliarden Jahre, Sonnenmassen)
   - Start heute: Abstand 784 kpc, Annäherung 110 km/s, Querbewegung am Regler.
   - Bahn der beiden Zentren als Zweikörperproblem mit ausgedehnten Halos
     (Milchstraße 1,0 · 10^12, Andromeda 1,3 · 10^12 Sonnenmassen):
     Beschleunigung g = G (M1 + M2) / (r + a)^2.
   - Dynamische Reibung nach Chandrasekhar (hängt an Dichte des Halos und
     Tempo). Ihre Stärke REIBUNG ist so gewählt, dass die Verschmelzungs-
     zeiten zu den veröffentlichten Rechnungen passen (rund 5 bis 6 Mrd. Jahre
     bei 19 km/s, 7 bis 10 bei 76 km/s; Sawala u. a. 2025, Wu u. a. 2026).
     Große Magellansche Wolke und Dreiecksgalaxie fehlen.
   - Sterne sind Testteilchen im Schwerefeld beider Galaxien (Idee von
     Toomre & Toomre 1972). Lage der Scheiben zur Bahn: frei gewählt.
   - Alle Größen und Abstände im selben Maßstab.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  var G = 4.30091e-6;          // kpc (km/s)^2 pro Sonnenmasse
  var KMS = 1.02271;           // 1 km/s in kpc pro Milliarde Jahre
  var LJ = 3261.56;            // Lichtjahre pro kpc
  var T_ENDE = 10, DT = 0.005; // Milliarden Jahre
  var D0 = 784, V_RADIAL = 110;
  var M1 = 1.0e12, M2 = 1.3e12, A_BAHN = 37.5;
  var REIBUNG = 1.8, SIGMA = 150, R_HALO = 250, R_KERN = 40;
  var R_SONNE = 8.2;           // Abstand der Sonne vom Zentrum in kpc

  /* Innere Massen für die Sternbahnen: Halo (Masse, Radius) + Sterne */
  var GAL = [
    { mh: 0.93e12, ah: 30, ms: 0.7e11, as: 3.0, rd: 2.8, rmax: 16, n: 2600, kipp: 0.55, dreh: 0.4 },
    { mh: 1.19e12, ah: 34, ms: 1.1e11, as: 4.5, rd: 5.3, rmax: 24, n: 3600, kipp: -0.95, dreh: 2.0 }
  ];

  /* ---------------------------------------------------------------- Bahn -- */

  /* Bruchteil der Halo-Teilchen, die langsamer sind (Maxwell-Verteilung) */
  function anteil(x) {
    if (x < 0.15) return 4 / (3 * Math.sqrt(Math.PI)) * x * x * x;
    var t = 1 / (1 + 0.3275911 * x), e = Math.exp(-x * x);
    var erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * e;
    return erf - 2 * x / Math.sqrt(Math.PI) * e;
  }
  function halodichte(m, r) {
    return m / (4 * Math.PI * R_HALO * (r * r + R_KERN * R_KERN));
  }

  /* Relative Bahn Andromeda minus Milchstraße. Ergebnis: Listen x, y, r, v
     im Zeitabstand dt, dazu erster kleinster Abstand und Verschmelzung. */
  function bahn(vQuer, m1, m2, dt) {
    var n = Math.round(T_ENDE / dt) + 1, m = m1 + m2;
    var b = { x: new Float32Array(n), y: new Float32Array(n), r: new Float32Array(n), v: new Float32Array(n),
      dt: dt, nah: null, tNah: null, tEins: null };
    var x = D0, y = 0, vx = -V_RADIAL, vy = vQuer, ax = 0, ay = 0, vorher = Infinity;
    function kraft() {
      var r = Math.sqrt(x * x + y * y) + 1e-6, v = Math.sqrt(vx * vx + vy * vy) + 1e-6;
      var g = -G * m / ((r + A_BAHN) * (r + A_BAHN));
      var d = -4 * Math.PI * G * G * REIBUNG * (m1 * halodichte(m2, r) + m2 * halodichte(m1, r)) / 2 *
        anteil(v / (1.41421 * SIGMA)) / (v * v);
      if (b.tEins !== null) d *= 5;              // nach dem Verschmelzen zur Ruhe kommen
      ax = g * x / r + d * vx / v;
      ay = g * y / r + d * vy / v;
    }
    kraft();
    for (var i = 0; i < n; i++) {
      var r = Math.sqrt(x * x + y * y), v = Math.sqrt(vx * vx + vy * vy);
      b.x[i] = x; b.y[i] = y; b.r[i] = r; b.v[i] = v;
      if (b.nah === null && r > vorher) { b.nah = vorher; b.tNah = (i - 1) * dt; }
      if (b.nah !== null && b.tEins === null && r < 20 && v < 280) b.tEins = i * dt;
      vorher = r;
      vx += ax * dt * KMS / 2; vy += ay * dt * KMS / 2;
      x += vx * dt * KMS; y += vy * dt * KMS;
      kraft();
      vx += ax * dt * KMS / 2; vy += ay * dt * KMS / 2;
    }
    return b;
  }

  /* Hundert Zukünfte: Querbewegung und Massen innerhalb der Messfehler gewürfelt */
  function zukuenfte(mitte, fehler, saat) {
    var w = zufall(saat), liste = [], ja = 0;
    function normal() { return Math.sqrt(-2 * Math.log(1 - w())) * Math.cos(2 * Math.PI * w()); }
    for (var i = 0; i < 100; i++) {
      var a = mitte + fehler * normal(), c = fehler * normal();
      var b = bahn(Math.sqrt(a * a + c * c),
        M1 * begrenze(1 + 0.2 * normal(), 0.5, 1.6), M2 * begrenze(1 + 0.3 * normal(), 0.4, 1.8), 0.02);
      if (b.tEins !== null) ja++;
      liste.push(b);
    }
    return { liste: liste, ja: ja };
  }

  /* -------------------------------------------------------------- Sterne -- */

  function umlauftempo(g, r) {
    return Math.sqrt(G * r * (g.mh / ((r + g.ah) * (r + g.ah)) + g.ms / ((r + g.as) * (r + g.as))));
  }

  function sterneBauen() {
    var w = zufall(20261222), n = GAL[0].n + GAL[1].n;
    var s = { n: n, p: new Float32Array(3 * n), v: new Float32Array(3 * n), art: new Uint8Array(n), r0: new Float32Array(n) };
    var k = 0;
    GAL.forEach(function (g, gi) {
      var ck = Math.cos(g.kipp), sk = Math.sin(g.kipp), cd = Math.cos(g.dreh), sd = Math.sin(g.dreh);
      for (var i = 0; i < g.n; i++, k++) {
        var r, sonne = gi === 0 && i < 160;
        if (sonne) r = R_SONNE + (w() - 0.5) * 0.6;
        else do { r = -g.rd * Math.log((1 - w()) * (1 - w())); } while (r > g.rmax || r < 0.4);
        var phi = 2 * Math.PI * w(), z = (w() - 0.5) * 0.12 * (g.rd + 1), v = umlauftempo(g, r);
        var x = r * Math.cos(phi), y = r * Math.sin(phi);
        var vx = -v * Math.sin(phi) + 12 * (w() - 0.5), vy = v * Math.cos(phi) + 12 * (w() - 0.5), vz = 12 * (w() - 0.5);
        /* Scheibe kippen (um x) und drehen (um z) */
        var y2 = y * ck - z * sk, z2 = y * sk + z * ck, vy2 = vy * ck - vz * sk, vz2 = vy * sk + vz * ck;
        s.p[3 * k] = x * cd - y2 * sd; s.p[3 * k + 1] = x * sd + y2 * cd; s.p[3 * k + 2] = z2;
        s.v[3 * k] = vx * cd - vy2 * sd; s.v[3 * k + 1] = vx * sd + vy2 * cd; s.v[3 * k + 2] = vz2;
        s.art[k] = sonne ? 2 : gi; s.r0[k] = r;
      }
    });
    return s;
  }

  /* Orte der Zentren im Schwerpunktsystem zum Zeitschritt i */
  function zentren(b, i, z) {
    var u = M2 / (M1 + M2);
    z[0] = -b.x[i] * u; z[1] = -b.y[i] * u;
    z[2] = b.x[i] * (1 - u); z[3] = b.y[i] * (1 - u);
  }

  function modellNeu(vQuer) {
    var b = bahn(vQuer, M1, M2, DT), s = sterneBauen(), z = [0, 0, 0, 0], z1 = [0, 0, 0, 0];
    zentren(b, 0, z); zentren(b, 1, z1);
    for (var k = 0; k < s.n; k++) {
      var o = s.art[k] === 1 ? 2 : 0;
      s.p[3 * k] += z[o]; s.p[3 * k + 1] += z[o + 1];
      s.v[3 * k] += (z1[o] - z[o]) / DT / KMS; s.v[3 * k + 1] += (z1[o + 1] - z[o + 1]) / DT / KMS;
    }
    return { bahn: b, s: s, i: 0, z: z };
  }

  /* Ein Zeitschritt für alle Sterne (Drift, Kraft, Drift) */
  function schritt(m) {
    var b = m.bahn, s = m.s, p = s.p, v = s.v, z = m.z, h = DT * KMS / 2, q = DT * KMS;
    if (m.i >= b.r.length - 1) return false;
    var alt = z.slice();
    m.i++;
    zentren(b, m.i, z);
    var x1 = (alt[0] + z[0]) / 2, y1 = (alt[1] + z[1]) / 2, x2 = (alt[2] + z[2]) / 2, y2 = (alt[3] + z[3]) / 2;
    var g1 = GAL[0], g2 = GAL[1];
    for (var k = 0, j = 0; k < s.n; k++, j += 3) {
      var x = p[j] + v[j] * h, y = p[j + 1] + v[j + 1] * h, w = p[j + 2] + v[j + 2] * h;
      var dx = x - x1, dy = y - y1, ex = x - x2, ey = y - y2;
      var r = Math.sqrt(dx * dx + dy * dy + w * w) + 0.3, t = Math.sqrt(ex * ex + ey * ey + w * w) + 0.3;
      var f = -G * (g1.mh / ((r + g1.ah) * (r + g1.ah)) + g1.ms / ((r + g1.as) * (r + g1.as))) / r;
      var e = -G * (g2.mh / ((t + g2.ah) * (t + g2.ah)) + g2.ms / ((t + g2.as) * (t + g2.as))) / t;
      v[j] += (f * dx + e * ex) * q; v[j + 1] += (f * dy + e * ey) * q; v[j + 2] += (f + e) * w * q;
      p[j] = x + v[j] * h; p[j + 1] = y + v[j + 1] * h; p[j + 2] = w + v[j + 2] * h;
    }
    return true;
  }

  /* Sonnen-Kandidaten: mittlerer Abstand vom Zentrum und Anteil weiter außen */
  function sonnen(m) {
    var l = [], s = m.s, z = m.z, weiter = 0;
    for (var k = 0; k < s.n; k++) {
      if (s.art[k] !== 2) continue;
      var dx = s.p[3 * k] - z[0], dy = s.p[3 * k + 1] - z[1], w = s.p[3 * k + 2];
      var r = Math.sqrt(dx * dx + dy * dy + w * w);
      l.push(r); if (r > R_SONNE + 0.6) weiter++;
    }
    l.sort(function (a, b) { return a - b; });
    return { mitte: l[l.length >> 1], weiter: weiter / l.length };
  }

  /* -------------------------------------------------------------- Modell -- */

  var MESSUNGEN = [
    { name: "Dezember 2026", v: 19, fehler: 7.8, saat: 11 },
    { name: "Stand 2025", v: 76, fehler: 35, saat: 7 }
  ];

  function andromedaKurs(fig) {
    var z = { spielt: false, messung: 0, vQuer: MESSUNGEN[0].v, breite: 0 };
    var teil = geruest(fig), m = modellNeu(z.vQuer), faecher = [], faecherBild = document.createElement("canvas");

    var bild = leinwand(teil.buehne, "ak-buehne",
      "Milchstraße und Andromeda als zwei Scheiben aus Sternen auf ihrer Bahn, darunter der Abstand der beiden über zehn Milliarden Jahre",
      function (b) { return b < 560 ? Math.round(b * 1.35) : begrenze(b * 0.72, 430, 620); },
      function () { malen(); });

    var wahl = auswahl(teil.bedienung, "Messung:", "Messung der Querbewegung wählen",
      MESSUNGEN.map(function (e) { return e.name; }), function (i) {
        z.messung = i; markiere(wahl, i); quer.setze(MESSUNGEN[i].v); neu(MESSUNGEN[i].v);
      });
    markiere(wahl, 0);

    var quer = regler(teil.regler, {
      name: "Querbewegung der Andromeda", min: 0, max: 150, schritt: 1, wert: z.vQuer,
      anzeige: function (x) { return zahl(x, 0) + " km/s"; }
    }, function (x) { neu(x); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (m.i >= m.bahn.r.length - 1) m = modellNeu(z.vQuer);
      if (wenigBewegung) { while (schritt(m)) { /* bis zum Ende */ } z.breite = 0; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { neu(z.vQuer); });

    var werte = werteLeiste(teil.bedienung, [["t", "Zeit ab heute"], ["r", "Abstand"], ["v", "Tempo zueinander"],
      ["w", "Andromeda am Himmel"], ["s", "Sonne: Abstand zum Zentrum"]]);

    function neu(v) {
      z.vQuer = v; z.spielt = false; z.breite = 0;
      m = modellNeu(v);
      anzeigen(); malen();
    }

    /* Zeitraffer: schnell im leeren Raum, langsam bei den Begegnungen */
    var letzte = null, rest = 0;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      var r = m.bahn.r[m.i], eins = m.bahn.tEins !== null && m.i * DT > m.bahn.tEins + 0.6;
      var tempo = eins ? 0.6 : r > 350 ? 0.8 : 0.15 + 0.65 * begrenze((r - 120) / 230, 0, 1) + (m.i * DT > (m.bahn.tNah || 99) + 0.7 ? 0.12 : 0);
      rest += dt * tempo / DT;
      while (rest >= 1) { rest -= 1; if (!schritt(m)) { z.spielt = false; rest = 0; break; } }
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function lichtjahre(kpc) {
      var l = kpc * LJ;
      return l >= 1e6 ? zahl(l / 1e6, 2) + " Mio. Lj" : tausender(Math.round(l / 1000) * 1000) + " Lj";
    }

    function satz() {
      var b = m.bahn, t = m.i * DT, r = b.r[m.i];
      if (t === 0) return "Heute: Drück auf „Abspielen“. Jede Sekunde vergehen einige hundert Millionen Jahre.";
      if (b.tEins !== null && t >= b.tEins) {
        var so = sonnen(m);
        return "Verschmolzen nach " + zahl(b.tEins, 1) + " Milliarden Jahren. " + Math.round(so.weiter * 100) +
          " von 100 Sternen aus der Sonnenumgebung (gelb) sind jetzt weiter vom Zentrum entfernt als heute.";
      }
      if (b.tNah !== null && t >= b.tNah) {
        if (b.tEins === null) {
          var weg = t >= T_ENDE - DT || b.r[m.i] >= b.r[Math.max(0, m.i - 1)];
          return "Vorbeigeflogen in " + lichtjahre(b.nah) + " Abstand. " +
            (weg ? "Bis in 10 Milliarden Jahren verschmelzen die beiden nicht." : "Sie kommen noch einmal zurück.");
        }
        return r > 60 ? "Der erste Vorbeiflug hat Schweife aus Sternen herausgerissen. Die Halos haben gebremst, deshalb fallen die Galaxien wieder zusammen."
          : "Die Zentren pendeln umeinander, jeder Durchgang kostet Schwung.";
      }
      return r > 300 ? "Anflug: Die Anziehung macht Andromeda immer schneller."
        : "Gleich ist sie da. Achte auf die Ränder der Scheiben.";
    }

    var satzZeit = 0, satzAlt = "";
    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      var b = m.bahn, r = b.r[m.i], eins = b.tEins !== null && m.i * DT >= b.tEins;
      werte.t.textContent = zahl(m.i * DT, 1) + " Mrd. Jahre";
      werte.r.textContent = eins ? "verschmolzen" : lichtjahre(r);
      werte.v.textContent = eins ? "0 km/s" : zahl(b.v[m.i], 0) + " km/s";
      /* Winkelbreite der Andromeda-Scheibe (43 kpc Durchmesser) */
      var grad = 2 * Math.atan(21.7 / Math.max(r, 1)) * 180 / Math.PI;
      werte.w.textContent = eins || r < 25 ? "rundherum" : zahl(grad, grad < 10 ? 1 : 0) + "° = " + zahl(grad / 0.52, 0) + " Vollmonde";
      werte.s.textContent = tausender(Math.round(sonnen(m).mitte * LJ / 1000) * 1000) + " Lj";
      /* Der Satz wechselt nur bei neuem Inhalt (Zahlen darin höchstens jede Sekunde) */
      var neuer = satz(), jetzt = Date.now();
      if (neuer.slice(0, 12) !== satzAlt.slice(0, 12) || !z.spielt || jetzt - satzZeit > 1500) {
        if (teil.status.textContent !== neuer) teil.status.textContent = neuer;
        satzAlt = neuer; satzZeit = jetzt;
      }
    }

    /* ---------------------------------------------------------- Zeichnen -- */

    var himmel = [], wh = zufall(5);
    for (var i = 0; i < 90; i++) himmel.push([wh(), wh(), 0.15 + 0.35 * wh()]);

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      var hu = schmal ? 118 : 132, ho = h - hu;           // Höhe Diagramm, Höhe Bühne
      c.globalCompositeOperation = "source-over";
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, 0, b, h);
      buehne(c, b, ho, schmal);
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, ho, b, hu);
      diagramm(c, b, ho, hu, schmal);
    }

    function buehne(c, b, ho, schmal) {
      var r = m.bahn.r[m.i], s = m.s, p = s.p;
      himmel.forEach(function (e) {
        c.fillStyle = rgba(farbe("hr-text"), e[2]); c.fillRect(e[0] * b, e[1] * ho, 1, 1);
      });
      /* Ausschnitt folgt dem Abstand, aber träge */
      var ck = Math.cos(0.75), sk = Math.sin(0.75);        // Blick schräg auf die Bahnebene
      var qx = Math.abs(m.z[2] - m.z[0]), qy = Math.abs(m.z[3] - m.z[1]) * ck;
      var ziel = Math.max(170, qx * 1.1 + 90, (qy * 1.1 + 85) * b / ho);
      z.breite = z.breite ? z.breite + (ziel - z.breite) * (z.spielt ? 0.07 : 1) : ziel;
      var k = b / z.breite, mx = b / 2, my = ho / 2;
      mx += -(m.z[0] + m.z[2]) / 2 * k;                    // Mitte zwischen den Zentren
      my += (m.z[1] + m.z[3]) / 2 * ck * k;

      c.globalCompositeOperation = "lighter";
      [["hr-b", 0, 17], ["hr-k", 2, 24]].forEach(function (e) {
        var x = mx + m.z[e[1]] * k, y = my - m.z[e[1] + 1] * ck * k, rad = Math.max(e[2] * k, 7);
        var g = c.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, rgba(farbe("stern-glut"), 0.75));
        g.addColorStop(0.18, rgba(farbe(e[0]), 0.35));
        g.addColorStop(1, rgba(farbe(e[0]), 0));
        c.fillStyle = g; c.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
      });
      var gr = begrenze(k * 0.42, 0.9, 1.7), al = begrenze(0.25 + k * 0.12, 0.3, 0.75);
      ["hr-b", "hr-k"].forEach(function (f, art) {
        c.fillStyle = rgba(farbe(f), al);
        for (var j = 0; j < s.n; j++) {
          if (s.art[j] !== art) continue;
          c.fillRect(mx + p[3 * j] * k, my - (p[3 * j + 1] * ck + p[3 * j + 2] * sk) * k, gr, gr);
        }
      });
      c.globalCompositeOperation = "source-over";
      c.fillStyle = rgba(farbe("hr-g"), 0.95);
      var gs = begrenze(k * 0.6, 1.1, 2.4);
      for (var j = 0; j < s.n; j++) {
        if (s.art[j] !== 2) continue;
        c.fillRect(mx + p[3 * j] * k - gs / 2, my - (p[3 * j + 1] * ck + p[3 * j + 2] * sk) * k - gs / 2, gs, gs);
      }

      /* Namen, solange die Galaxien getrennt zu sehen sind */
      c.font = "12px Inter, sans-serif"; c.textAlign = "center";
      if (Math.max(qx, qy * 1.3) * k > 130) {
        [["Milchstraße", 0, "hr-b", 17], ["Andromeda", 2, "hr-k", 24]].forEach(function (e) {
          c.fillStyle = rgba(farbe(e[2]));
          c.fillText(e[0], begrenze(mx + m.z[e[1]] * k, 40, b - 40), begrenze(my - m.z[e[1] + 1] * ck * k + e[3] * k + 18, 14, ho - 24));
        });
      }
      /* Maßstab */
      var lj = z.breite > 500 ? 5e5 : z.breite > 260 ? 2e5 : 1e5, lang = lj / LJ * k;
      c.strokeStyle = rgba(farbe("hr-text-schwach")); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(12, ho - 10); c.lineTo(12 + lang, ho - 10); c.stroke();
      c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "left";
      c.fillText(tausender(lj) + " Lichtjahre", 12, ho - 17);
      c.textAlign = "right"; c.fillStyle = rgba(farbe("hr-g"));
      c.fillText(schmal ? "gelb: Nachbarn der Sonne" : "gelb: Sterne aus der Umgebung der Sonne", b - 12, 20);
    }

    function diagramm(c, b, ho, hu, schmal) {
      var x0 = 34, x1 = b - 14, y0 = ho + 26, y1 = ho + hu - 24, rMax = 1000;
      var X = function (t) { return x0 + t / T_ENDE * (x1 - x0); };
      var Y = function (r) { return y1 - Math.min(r, rMax) / rMax * (y1 - y0); };
      if (!faecher[z.messung]) {
        var e = MESSUNGEN[z.messung]; faecher[z.messung] = zukuenfte(e.v, e.fehler, e.saat);
      }
      var f = faecher[z.messung];
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, ho + 0.5); c.lineTo(b, ho + 0.5); c.moveTo(x0, y0); c.lineTo(x0, y1); c.lineTo(x1, y1); c.stroke();
      c.save(); c.beginPath(); c.rect(x0, y0 - 1, x1 - x0, y1 - y0 + 2); c.clip();
      function kurve(bh, bis) {
        c.beginPath();
        var n = Math.min(bh.r.length - 1, Math.round(bis / bh.dt)), st = Math.max(1, Math.round(0.04 / bh.dt));
        for (var i = 0; i <= n; i += st) { if (i) c.lineTo(X(i * bh.dt), Y(bh.r[i])); else c.moveTo(X(0), Y(bh.r[0])); }
        c.stroke();
      }
      /* Der Fächer ändert sich beim Abspielen nicht: einmal auf ein eigenes
         Canvas zeichnen, danach nur noch das fertige Bild einsetzen */
      var schluessel = [z.messung, b, bild.h, bild.canvas.width].join();
      if (faecherBild.schluessel !== schluessel) {
        var haupt = c, dpr = bild.canvas.width / b;
        faecherBild.width = bild.canvas.width; faecherBild.height = Math.round(hu * dpr);
        c = faecherBild.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, -ho * dpr);
        f.liste.forEach(function (bh) {
          c.strokeStyle = rgba(farbe(bh.tEins !== null ? "stern-nebel-2" : "stern-elektron"), 0.28);
          kurve(bh, bh.tEins !== null ? bh.tEins : T_ENDE);
        });
        c = haupt; faecherBild.schluessel = schluessel;
      }
      c.drawImage(faecherBild, 0, ho, b, hu);
      c.strokeStyle = rgba(farbe("hr-text")); c.lineWidth = 2.2;
      kurve(m.bahn, m.i * DT);
      c.restore();
      c.fillStyle = rgba(farbe("hr-text"));
      c.beginPath(); c.arc(X(m.i * DT), Y(m.bahn.r[m.i]), 4, 0, 2 * Math.PI); c.fill();

      c.font = "11px Inter, sans-serif"; c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "center";
      (schmal ? [0, 2, 4, 6] : [0, 2, 4, 6, 8]).forEach(function (t) { c.fillText(t === 0 ? "heute" : String(t), X(t) + (t ? 0 : 4), y1 + 15); });
      c.textAlign = "right"; c.fillText(schmal ? "Mrd. Jahre" : "Milliarden Jahre", x1, y1 + 15);
      [1, 2, 3].forEach(function (mio) { c.fillText(String(mio), x0 - 6, Y(mio * 1e6 / LJ) + 4); });
      c.textAlign = "left"; c.fillText(schmal ? "Abstand (Mio. Lj)" : "Abstand in Mio. Lichtjahren", 10, ho + 17);
      c.textAlign = "right"; c.fillStyle = rgba(farbe("stern-nebel-2"));
      c.fillText(f.ja + " von 100 " + (schmal ? "verschmelzen" : "gewürfelten Zukünften enden mit Verschmelzung"), x1, ho + 17);
    }

    anzeigen(); malen();
  }

  I.modell("andromedaKurs", andromedaKurs);
})(window.Interaktiv);
