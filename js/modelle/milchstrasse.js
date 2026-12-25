/* =========================================================================
   MODELL ZUR SEITE „Die Milchstraße von innen“
   milchstrassenFlug: Blick aus dem Fenster von jedem Ort der Milchstraße.

   PHYSIK (Längen in kpc, 1 kpc = 3261,6 Lichtjahre):
   Für jeden Bildpunkt läuft ein Sehstrahl durch die Galaxie. Unterwegs
   sammelt er das Licht der Sterne ein, und der Staub davor schwächt es:
       I = Summe über alle Schritte  j · ds · exp(−tau)
   j   = Leuchtkraft der Sterne pro Volumen (Scheibe + Spiralarme + Balken)
   tau = optische Tiefe des Staubs zwischen Auge und Schritt
   Scheibe: j ∝ exp(−R/2,6) · exp(−|z|/0,3), dazu 10 % dicke Scheibe (0,9)
   Staub:   ∝ exp(−R/3) · exp(−|z|/0,1), geeicht auf 30 Größenklassen
            Abschwächung zwischen Sonne und Zentrum (sichtbares Licht),
            im Infraroten (2 µm) ein Zehntel davon.
   Spiralarme: vier logarithmische Spiralen, Steigung 13 Grad, dazu das
   kurze Stück des lokalen Arms, in dem die Sonne steht. Sonne bei
   R0 = 8,277 kpc, Umlaufgeschwindigkeit überall 236 km/s.
   Vereinfacht: Lage und Stärke der Arme sind gemittelte Literaturwerte,
   die Klumpen im Staub sind Zufall (immer derselbe).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var LJ = 3261.6;                         // Lichtjahre pro kpc
  var R0 = 8.277, V0 = 236;                // kpc, km/s
  var TAN_P = Math.tan(13 * Math.PI / 180), SIN_P = Math.sin(13 * Math.PI / 180);
  var BALKEN = -118 * Math.PI / 180;       // Richtung des nahen Balkenendes
  var CB = Math.cos(BALKEN), SB = Math.sin(BALKEN);

  /* ---------- Karten der Scheibe (einmal berechnet) ---------- */
  var N = 512, HALB = 18, ZELLE = 2 * HALB / N;
  var sterne = null, staub = null, klumpen = null, K = 64, K_ZELLE = 0.03;

  /* Wie stark liegt der Ort (R, phi) in einem Spiralarm? 0 … 1.
     versatz schiebt den Arm nach außen (Staub sitzt am Innenrand). */
  function arm(R, phi, versatz, nurSterne) {
    if (R < 2.8) return 0;
    var a = Math.log(R / (6.9 + versatz)) / TAN_P - (phi + Math.PI / 2);
    var viertel = Math.PI / 2, k = Math.round(a / viertel);
    var d = R * (a - k * viertel) * SIN_P;
    var stark = nurSterne && ((k % 2) + 2) % 2 === 0 ? 0.55 : 1;
    var w = stark * Math.exp(-d * d / (2 * 0.38 * 0.38)) * begrenze((R - 2.8) / 1.2, 0, 1);
    // lokaler Arm: kurzes Stück durch die Umgebung der Sonne
    var p = phi + Math.PI / 2;
    if (p > Math.PI) p -= 2 * Math.PI;
    if (Math.abs(p) < 0.75) {
      var dl = R - (8.5 + versatz) * Math.exp(p * TAN_P);
      w = Math.max(w, (nurSterne ? 0.6 : 0.25) * Math.exp(-dl * dl / (2 * 0.25 * 0.25)) * (1 - Math.abs(p) / 0.75));
    }
    return w;
  }

  function bereiteVor() {
    if (sterne) return;
    var i, j, k, r = I.zufall(7);
    // glattes 3D-Rauschen aus drei Gittern, periodisch
    klumpen = new Float32Array(K * K * K);
    [[8, 1], [16, 0.7], [32, 0.45]].forEach(function (stufe) {
      var n = stufe[0], g = new Float32Array(n * n * n), f = n / K;
      for (var q = 0; q < g.length; q++) g[q] = r() * 2 - 1;
      for (var z = 0; z < K; z++) for (var y = 0; y < K; y++) for (var x = 0; x < K; x++) {
        var fx = x * f, fy = y * f, fz = z * f;
        var x0 = fx | 0, y0 = fy | 0, z0 = fz | 0, s = 0;
        fx -= x0; fy -= y0; fz -= z0;
        for (var e = 0; e < 8; e++) {
          var a = e & 1, b = (e >> 1) & 1, c = e >> 2;
          s += (a ? fx : 1 - fx) * (b ? fy : 1 - fy) * (c ? fz : 1 - fz) *
            g[(x0 + a) % n + n * ((y0 + b) % n + n * ((z0 + c) % n))];
        }
        klumpen[x + K * (y + K * z)] += stufe[1] * s;
      }
    });
    for (i = 0; i < klumpen.length; i++) klumpen[i] = Math.exp(2.2 * klumpen[i] - 0.45);

    sterne = new Float32Array(N * N);
    staub = new Float32Array(N * N);
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var X = (i + 0.5) * ZELLE - HALB, Y = (j + 0.5) * ZELLE - HALB;
      var R = Math.hypot(X, Y), phi = Math.atan2(Y, X);
      var rand = 1 / (1 + Math.exp((R - 15) / 0.5));
      var innen = 1 - Math.exp(-Math.pow(R / 2.8, 3));
      k = i + N * j;
      sterne[k] = 0.06 * Math.exp((R0 - R) / 2.6) * rand * innen * (0.65 + 1.3 * arm(R, phi, 0, true));
      staub[k] = Math.exp((R0 - R) / 3) * rand * (0.25 + 0.75 * innen) * (0.5 + 1.7 * arm(R, phi, -0.25, false));
    }
    // Staub eichen: 30 Größenklassen bis zum Zentrum = tau 27,6
    var t = tauBisMitte(0, -R0, 0.025);
    for (i = 0; i < staub.length; i++) staub[i] *= 27.63 / t;
  }

  function wert(karte, x, y) {
    var i = ((x + HALB) / ZELLE) | 0, j = ((y + HALB) / ZELLE) | 0;
    return i < 0 || j < 0 || i >= N || j >= N ? 0 : karte[i + N * j];
  }
  function wertGlatt(karte, x, y) {
    var u = (x + HALB) / ZELLE - 0.5, v = (y + HALB) / ZELLE - 0.5;
    var i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= N - 1 || j >= N - 1) return 0;
    u -= i; v -= j;
    var k = i + N * j;
    return (karte[k] * (1 - u) + karte[k + 1] * u) * (1 - v) + (karte[k + N] * (1 - u) + karte[k + N + 1] * u) * v;
  }
  function klumpenGlatt(x, y, z) {
    var u = x / K_ZELLE, v = y / K_ZELLE, w = z / K_ZELLE;
    var i = Math.floor(u), j = Math.floor(v), k = Math.floor(w), M = K - 1;
    u -= i; v -= j; w -= k;
    var i0 = i & M, i1 = (i + 1) & M, j0 = K * (j & M), j1 = K * ((j + 1) & M),
        k0 = K * K * (k & M), k1 = K * K * ((k + 1) & M), g = klumpen;
    return ((g[i0 + j0 + k0] * (1 - u) + g[i1 + j0 + k0] * u) * (1 - v) +
            (g[i0 + j1 + k0] * (1 - u) + g[i1 + j1 + k0] * u) * v) * (1 - w) +
           ((g[i0 + j0 + k1] * (1 - u) + g[i1 + j0 + k1] * u) * (1 - v) +
            (g[i0 + j1 + k1] * (1 - u) + g[i1 + j1 + k1] * u) * v) * w;
  }
  function balken(x, y, z) {
    if (x * x + y * y > 49) return 0;
    var a = (x * CB + y * SB) / 1.35, b = (y * CB - x * SB) / 0.55, c = z / 0.42;
    return 1.1 * Math.exp(-Math.sqrt(a * a + b * b + c * c));
  }
  /* optische Tiefe (sichtbar) von einem Ort bis zum Zentrum, ohne Klumpen */
  function tauBisMitte(x, y, z) {
    var n = 600, s = Math.sqrt(x * x + y * y + z * z), t = 0;
    for (var i = 0; i < n; i++) {
      var f = (i + 0.5) / n;
      t += wert(staub, x * f, y * f) * Math.exp(-Math.abs(z * f) / 0.1) * s / n;
    }
    return t;
  }

  /* EIN SEHSTRAHL vom Ort (x,y,z) in Richtung (dx,dy,dz).
     e = Extinktion relativ zum sichtbaren Licht; Ergebnis in ERG (rot, grün, blau).
     Kurzwelliges Licht wird stärker geschwächt, deshalb rötet Staub. */
  var ERG = [0, 0, 0];
  function strahl(x, y, z, dx, dy, dz, e, ruck, warm, kuehl) {
    var s = 0, t = 0, r = 0, g = 0, b = 0, steil = Math.abs(dz) + 1e-6;
    for (var n = 0; n < 90; n++) {
      var pz = z + dz * s, az = Math.abs(pz);
      // Schrittweite: nah fein, fern grob, in der dünnen Scheibe wieder fein
      var ds = Math.min(0.2 * s + 0.03, (0.45 * az + 0.07) / steil);
      if (n === 0) ds *= ruck;
      var m = s + ds / 2;
      s += ds;
      var px = x + dx * m, py = y + dy * m;
      pz = z + dz * m; az = Math.abs(pz);
      if (az > 4 && pz * dz > 0) break;
      var R2 = px * px + py * py;
      if (R2 > 300 && px * dx + py * dy > 0) break;
      if (az > 4 || R2 > 324) continue;
      var nah = m < 2;
      var js = (nah ? wertGlatt(sterne, px, py) : wert(sterne, px, py)) *
        (0.9 * Math.exp(-az / 0.3) + 0.1 * Math.exp(-az / 0.9));
      var jb = balken(px, py, pz);
      if (az < 0.8) {
        var kl = nah ? klumpenGlatt(px, py, pz)
          : klumpenGlatt((0.8 * px + 0.6 * py) / 5, (0.8 * py - 0.6 * px) / 5, pz / 5 + 0.7);  // fern: grobe Wolken, gedreht
        if (!nah) kl = 0.45 + 0.55 * kl;
        t += e * (nah ? wertGlatt(staub, px, py) : wert(staub, px, py)) * Math.exp(-az / 0.1) * kl * ds;
      }
      if (t > 14) break;
      var tr = Math.exp(-0.78 * t), tg = Math.exp(-t), tb = Math.exp(-1.3 * t);
      js *= ds; jb *= ds;
      r += tr * (js * kuehl[0] + jb * warm[0]);
      g += tg * (js * kuehl[1] + jb * warm[1]);
      b += tb * (js * kuehl[2] + jb * warm[2]);
    }
    ERG[0] = r; ERG[1] = g; ERG[2] = b;
  }

  /* Licht des ganzen Himmels (Mittel über alle Richtungen) */
  var EINS = [1, 1, 1];
  function himmelslicht(x, y, z, e) {
    var su = 0, sw = 0;
    for (var j = 0; j < 40; j++) {
      // Breiten in der Nähe der Scheibe dichter abtasten
      var u = (j + 0.5) / 20 - 1, b = u * Math.abs(u) * Math.PI / 2;
      var w = Math.cos(b) * Math.abs(u);
      for (var i = 0; i < 48; i++) {
        var l = i / 48 * 2 * Math.PI;
        strahl(x, y, z, Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b), e, 1, EINS, EINS);
        su += w * ERG[1]; sw += w;
      }
    }
    return su / sw;
  }

  function milchstrassenFlug(fig) {
    bereiteVor();
    var ORTE = [                            // Sonne: rund 25 pc über der Scheibenmitte
      { R: R0, z: 0.025 },
      { R: 3000 / LJ, z: 0.025 },
      { R: 48000 / LJ, z: 0.025 },
      { R: R0, z: 30000 / LJ }
    ];
    var z = { R: R0, phi: -Math.PI / 2, z: 0.025, licht: 0, blick: 0, flug: null };
    var teil = geruest(fig);

    var orte = auswahl(teil.bedienung, "Ort:", "Ort in der Milchstraße wählen",
      ["Bei uns", "Nahe der Mitte", "Am Rand", "Über der Scheibe"], function (i) {
        z.flug = null; z.phi = -Math.PI / 2; z.R = ORTE[i].R; z.z = ORTE[i].z; neu(true);
      });
    var licht = auswahl(teil.bedienung, "Licht:", "Art des Lichts wählen",
      ["Sichtbar", "Infrarot"], function (i) { z.licht = i; markiere(licht, i); neu(true); });
    var blick = auswahl(teil.bedienung, "Blick:", "Blickrichtung wählen",
      ["Zur Mitte", "Nach außen"], function (i) { z.blick = i; markiere(blick, i); neu(true); });
    markiere(licht, 0); markiere(blick, 0);

    var bild = leinwand(teil.buehne, "mf-buehne",
      "Links der Blick aus dem Fenster auf die Milchstraße, rechts eine Karte von oben und von der Seite mit deinem Ort",
      function (b) { return b < 560 ? Math.round(b * 1.16) : begrenze(b * 0.5, 320, 480); },
      function () { karte = null; malen(true); });

    var rR = regler(teil.regler, { name: "Abstand von der Mitte", min: 1000, max: 55000, schritt: 500,
      wert: R0 * LJ, anzeige: function (v) { return tausender(Math.round(v / 100) * 100) + " Lj"; } },
      function (v) { z.flug = null; z.R = v / LJ; neu(false); });
    var rZ = regler(teil.regler, { name: "Höhe über der Scheibe", min: 0, max: 55000, schritt: 500,
      wert: 0, anzeige: function (v) { return tausender(Math.round(v / 100) * 100) + " Lj"; } },
      function (v) { z.flug = null; z.z = Math.max(0.025, v / LJ); neu(false); });

    var los = knopf(teil.knoepfe, "▶ Aus der Scheibe auftauchen", "haupt", function () {
      if (z.flug) { z.flug = null; neu(true); return; }
      z.blick = 0; markiere(blick, 0);
      if (z.z > 15) z.z = 0.025;
      if (wenigBewegung) { z.z = 16; neu(true); return; }
      z.flug = { letzte: null }; requestAnimationFrame(takt); anzeigen();
    });
    knopf(teil.knoepfe, "Zurück zu uns", null, function () {
      z.flug = null; z.phi = -Math.PI / 2; z.R = R0; z.z = 0.025; z.blick = 0; markiere(blick, 0); neu(true);
    });

    var werte = werteLeiste(teil.bedienung, [["um", "Ein Umlauf"], ["an", "Sternlicht aus der Mitte"], ["hell", "Licht der Milchstraße am Himmel"]]);

    // Steigflug: Höhe wächst jede Sekunde um einen festen Faktor
    function takt(j) {
      if (!z.flug) return;
      var dt = z.flug.letzte === null ? 0.016 : Math.min((j - z.flug.letzte) / 1000, 0.12);
      z.flug.letzte = j;
      z.z = Math.min(16, z.z + dt * (0.02 + 0.55 * z.z));
      if (z.z >= 16) { z.flug = null; neu(true); return; }
      anzeigen(); malen(false);
      requestAnimationFrame(takt);
    }

    var warte = null;
    function neu(sofortFein) {
      anzeigen(); malen(sofortFein);
      clearTimeout(warte);
      if (!sofortFein) warte = setTimeout(function () { if (!z.flug) malen(true); }, 160);
    }

    /* ---------- Kennzahlen ---------- */
    var bezug = [himmelslicht(0, -R0, 0.025, 1), himmelslicht(0, -R0, 0.025, 0.1)];
    function anzeigen() {
      var x = z.R * Math.cos(z.phi), y = z.R * Math.sin(z.phi);
      rR.setze(z.R * LJ);
      rZ.setze(z.z < 0.05 ? 0 : z.z * LJ);
      var jahre = 2 * Math.PI * z.R * 3.0857e16 / V0 / 3.15576e7 / 1e6;      // Mio. Jahre
      werte.um.textContent = z.z < 0.6 ? tausender(jahre < 100 ? Math.round(jahre) : Math.round(jahre / 5) * 5) + " Mio. Jahre" : "keine Kreisbahn";
      var tau = tauBisMitte(x, y, z.z) * (z.licht ? 0.1 : 1), teilN = Math.exp(tau);
      werte.an.textContent = teilN < 1.05 ? "kommt ungeschwächt an"
        : teilN < 10 ? "1 Teil von " + zahl(teilN, 1)
        : teilN < 1e6 ? "1 Teil von " + tausender(+teilN.toPrecision(2))
        : teilN < 0.95e9 ? "1 Teil von " + zahl(teilN / 1e6, 0) + " Mio."
        : teilN < 0.95e12 ? "1 Teil von " + zahl(teilN / 1e9, 0) + " Mrd."
        : "1 Teil von " + zahl(teilN / 1e12, 0) + " Billionen";
      if (teilN >= 0.95e12 && teilN < 1.5e12) werte.an.textContent = "1 Teil von 1 Billion";
      // Himmelslicht ist teuer (1920 Strahlen): im Flug nur bei jedem achten Bild
      if (!z.flug || (z.flug.bilder = (z.flug.bilder || 0) + 1) % 8 === 1) {
        var h = himmelslicht(x, y, z.z, z.licht ? 0.1 : 1) / bezug[z.licht];
        werte.hell.textContent = Math.abs(h - 1) < 0.02 ? "wie bei uns" : zahl(h, h < 10 ? 1 : 0) + "-mal so viel wie bei uns";
      }
      los.textContent = z.flug ? "❚❚ Anhalten" : "▶ Aus der Scheibe auftauchen";
      var i = -1;
      ORTE.forEach(function (o, k) {
        if (Math.abs(o.R - z.R) < 0.01 && Math.abs(o.z - z.z) < 0.01 && Math.abs(z.phi + Math.PI / 2) < 0.01) i = k;
      });
      markiere(orte, i);
      var satz = z.blick === 1 && z.z < 1 && z.R < 3 ? "Blick nach außen: Von hier schaust du durch fast die ganze Scheibe, das Band ist noch hell."
        : z.blick === 1 && z.z < 1 ? "Blick nach außen: Hier stehen weniger Sterne hintereinander, das Band ist blass."
        : z.blick === 1 ? "Blick nach außen: Die Scheibe liegt unter dir und hinter dir, hier draußen ist es fast leer."
        : z.z > 6 ? "Du siehst die Scheibe von außen: Balken, Spiralarme und die dunklen Staubfahnen an ihrem Innenrand."
        : z.z > 0.6 ? "Du bist über dem Staub. Die Mitte liegt frei, und das Band wird zur Scheibe unter dir."
        : z.z > 0.12 ? "Du tauchst aus der Staubschicht auf."
        : z.licht === 1 ? "Infrarot: Der Staub ist fast durchsichtig, die dicke Mitte kommt zum Vorschein."
        : z.R < 1.6 ? "Nahe der Mitte: Der Himmel ist voll mit alten, gelblichen Sternen des Balkens."
        : z.R > 13 ? "Am Rand: Fast die ganze Milchstraße liegt auf einer Seite des Himmels."
        : "Mitten in der Scheibe: Du siehst ein Band, und Staub verdeckt die Mitte.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* ---------- Zeichnen ---------- */
    var fenster = document.createElement("canvas"), karte = null, seite = null, lage = null;
    var W = 0.95;                          // halbe Fensterbreite im Abstand 1 (87 Grad)

    function plan() {
      var b = bild.b, h = bild.h, r = 10;
      if (b < 560) {
        var fh = Math.round(b * 0.68), k = h - fh - 3 * r;
        k = Math.min(k, (b - 3 * r) / 2);
        lage = { f: [0, 0, b, fh], k: [r, fh + r + 6, k, k], s: [k + 2 * r, fh + r + 6, b - k - 3 * r, k] };
      } else {
        var kb = Math.min(Math.round(b * 0.3), h * 0.62);
        lage = { f: [0, 0, b - kb - 2 * r, h], k: [b - kb - r, r + 8, kb, kb],
          s: [b - kb - r, kb + r + 14, kb, h - kb - 2 * r - 14] };
      }
    }

    function maleFenster(fein) {
      var f = lage.f, px = fein ? 2 : (f[2] > 480 ? 5 : 4);
      var nb = Math.ceil(f[2] / px), nh = Math.ceil(f[3] / px);
      if (fenster.width !== nb || fenster.height !== nh) { fenster.width = nb; fenster.height = nh; }
      var c = fenster.getContext("2d"), d = c.createImageData(nb, nh), D = d.data;
      var x = z.R * Math.cos(z.phi), y = z.R * Math.sin(z.phi), s = Math.hypot(z.R, z.z);
      // Blickachse v zur Mitte (oder waagerecht weg davon), rechts r, oben o
      var v = z.blick ? [x / z.R, y / z.R, 0] : [-x / s, -y / s, -z.z / s];
      var q = Math.hypot(v[0], v[1]), r = [v[1] / q, -v[0] / q, 0];
      var o = [r[1] * v[2], -r[0] * v[2], r[0] * v[1] - r[1] * v[0]];
      var e = z.licht ? 0.1 : 1, himmel = farbe("hr-himmel");
      var ton = function (n) { var w = farbe(n); return [Math.pow(w[0] / 255, 2), Math.pow(w[1] / 255, 2), Math.pow(w[2] / 255, 2)]; };
      var warm = z.licht ? ton("hr-k") : ton("hr-g"), kuehl = z.licht ? ton("hr-g") : ton("hr-a");
      var staerke = z.licht ? 9 : 22, wuerfel = I.zufall(11);
      // Belichtung: Probe aus 160 Strahlen; das Auge passt sich halb an
      var probe = [];
      for (var pj = 0; pj < 10; pj++) for (var pi = 0; pi < 16; pi++) {
        richte((pi + 0.5) / 8 - 1, 1 - (pj + 0.5) / 5);
        probe.push(ERG[0] + ERG[1] + ERG[2]);
      }
      probe.sort(function (a, b) { return b - a; });
      var mittel = 0;
      for (pi = 0; pi < 40; pi++) mittel += probe[pi] / 40;
      staerke *= Math.sqrt((z.licht ? 6 : 1) * 0.5 / Math.max(mittel, 0.004));
      function richte(a, b, ruck) {
        a *= W; b *= W * nh / nb;
        var n = 1 / Math.sqrt(1 + a * a + b * b);
        strahl(x, y, z.z,
          (v[0] + a * r[0] + b * o[0]) * n, (v[1] + a * r[1] + b * o[1]) * n, (v[2] + b * o[2]) * n,
          e, ruck || 1, warm, kuehl);
      }
      for (var j = 0; j < nh; j++) for (var i = 0; i < nb; i++) {
        var zf = wuerfel();
        richte(2 * (i + 0.5) / nb - 1, 1 - 2 * (j + 0.5) / nh, 0.5 + zf);
        // logarithmische Helligkeit wie beim Auge
        var k = 4 * (i + j * nb), L = (ERG[0] + ERG[1] + ERG[2]) / 3 * staerke * (0.88 + 0.24 * zf) + 1e-9;
        var hell = Math.min(1.2, 1.1 * Math.pow(Math.log(1 + L) / Math.LN10 / 1.5, 1.9)), fak = 1 / L * staerke;
        for (var m = 0; m < 3; m++) {
          var w = Math.pow(ERG[m] * fak, 0.75) * hell;
          D[k + m] = himmel[m] * 0.35 * (1 - Math.min(1, w)) + 255 * Math.min(1, w);
        }
        D[k + 3] = 255;
      }
      c.putImageData(d, 0, 0);
    }

    // helle Einzelsterne der Umgebung: Anzahl folgt der Sterndichte am Ort
    var PUNKTE = [], wu = I.zufall(3);
    for (var i = 0; i < 1800; i++) {
      PUNKTE.push([2 * wu() - 1, 2 * wu() - 1, Math.pow(wu(), 5), ["hr-b", "hr-a", "hr-f", "hr-g", "hr-k"][(wu() * 5) | 0]]);
    }
    function maleSterne(c, f) {
      var x = z.R * Math.cos(z.phi), y = z.R * Math.sin(z.phi);
      var dichte = wert(sterne, x, y) * (0.9 * Math.exp(-z.z / 0.3) + 0.1 * Math.exp(-z.z / 0.9)) + balken(x, y, z.z);
      var n = Math.min(PUNKTE.length, Math.round(170 * dichte / 0.05));
      for (var i = 0; i < n; i++) {
        var p = PUNKTE[i];
        c.fillStyle = rgba(farbe(p[3]), 0.35 + 0.65 * p[2]);
        c.beginPath();
        c.arc(f[0] + (p[0] + 1) / 2 * f[2], f[1] + (p[1] + 1) / 2 * f[3], 0.45 + 1.1 * p[2], 0, 7);
        c.fill();
      }
    }

    // Karten von oben und von der Seite (einmal gerechnet, danach nur kopiert)
    function baueKarten() {
      var n = 220, c, d, i, j, k, w, h2 = 110;
      var warm = farbe("hr-g"), kuehl = farbe("hr-a"), grund = farbe("hr-himmel");
      function faerbe(D, k, s, b, t) {
        var L = s + b, w = L > 0 ? Math.min(1, 0.36 * Math.log(1 + 60 * L * t)) : 0;
        for (var m = 0; m < 3; m++) D[k + m] = grund[m] * (1 - w) + w * (L > 0 ? (s * kuehl[m] + b * warm[m]) / L : 0);
        D[k + 3] = 255;
      }
      karte = document.createElement("canvas"); karte.width = karte.height = n;
      c = karte.getContext("2d"); d = c.createImageData(n, n);
      for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
        var x = (2 * (i + 0.5) / n - 1) * HALB, y = (1 - 2 * (j + 0.5) / n) * HALB;
        faerbe(d.data, 4 * (i + n * j), wertGlatt(sterne, x, y), 0.8 * balken(x, y, 0), Math.exp(-0.12 * wertGlatt(staub, x, y)));
      }
      c.putImageData(d, 0, 0);
      seite = document.createElement("canvas"); seite.width = n; seite.height = h2;
      c = seite.getContext("2d"); d = c.createImageData(n, h2);
      for (j = 0; j < h2; j++) for (i = 0; i < n; i++) {
        var R = (2 * (i + 0.5) / n - 1) * HALB, zz = (0.75 - (j + 0.5) / h2) * HALB, A = Math.abs(R), Z = Math.abs(zz);
        w = 0.06 * Math.exp((R0 - A) / 2.6) / (1 + Math.exp((A - 15) / 0.5)) * (0.9 * Math.exp(-Z / 0.3) + 0.1 * Math.exp(-Z / 0.9));
        faerbe(d.data, 4 * (i + n * j), w * (1 - Math.exp(-Math.pow(A / 2.8, 3))), 0.8 * balken(R, 0, zz), Z < 0.12 && A < 13 ? 0.25 : 1);
      }
      c.putImageData(d, 0, 0);
    }

    function malen(fein) {
      if (!bild) return;
      var c = bild.ctx, b = bild.b, h = bild.h;
      plan();
      if (!karte) baueKarten();
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, 0, b, h);
      maleFenster(fein);
      var f = lage.f, k = lage.k, s = lage.s;
      c.save(); c.beginPath(); c.rect(f[0], f[1], f[2], f[3]); c.clip();
      c.imageSmoothingEnabled = true;
      c.drawImage(fenster, f[0], f[1], f[2], f[3]);
      maleSterne(c, f);
      c.restore();
      var klein = b < 560;
      c.font = (klein ? "11px" : "12px") + " Inter, sans-serif"; c.textAlign = "left";
      c.fillStyle = rgba(farbe("hr-text"));
      c.fillText(z.blick ? "Blick nach außen" : "Blick zur Mitte", f[0] + 10, f[1] + 18);
      c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.fillText(z.licht ? "Infrarot (2 µm)" : "sichtbares Licht", f[0] + 10, f[1] + 34);

      // von oben
      c.save(); c.beginPath(); c.rect(k[0], k[1], k[2], k[3]); c.clip();
      c.drawImage(karte, k[0], k[1], k[2], k[3]);
      var x = z.R * Math.cos(z.phi), y = z.R * Math.sin(z.phi);
      var mx = k[0] + (x / HALB + 1) / 2 * k[2], my = k[1] + (1 - y / HALB) / 2 * k[3];
      var w = Math.atan2(-y, -x) + (z.blick ? Math.PI : 0), auf = Math.atan(W);
      c.fillStyle = rgba(farbe("hr-text"), 0.16);
      c.beginPath(); c.moveTo(mx, my);
      c.lineTo(mx + 2000 * Math.cos(w - auf), my - 2000 * Math.sin(w - auf));
      c.lineTo(mx + 2000 * Math.cos(w + auf), my - 2000 * Math.sin(w + auf)); c.fill();
      if (z.R !== R0 || z.phi !== -Math.PI / 2) {
        c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 1.2;
        c.beginPath(); c.arc(k[0] + k[2] / 2, k[1] + (1 + R0 / HALB) / 2 * k[3], 3.5, 0, 7); c.stroke();
      }
      punkt(mx, my);
      c.restore();
      c.fillStyle = rgba(farbe("hr-text"));
      c.fillText("von oben", k[0] + 4, k[1] + 12);

      // von der Seite: Höhe z im selben Maßstab
      var mass = Math.min(s[2] / (2 * HALB), s[3] / HALB), sb = mass * 2 * HALB, sh = mass * HALB;
      var sx = s[0] + (s[2] - sb) / 2, sy = klein ? s[1] : s[1] + (s[3] - sh) / 2;
      c.drawImage(seite, sx, sy, sb, sh);
      punkt(sx + sb / 2 - z.R * mass, begrenze(sy + sh * 0.75 - z.z * mass, sy + 5, sy + sh));
      c.fillStyle = rgba(farbe("hr-text"));
      c.fillText("von der Seite", sx + 4, sy + 12);
      function punkt(px, py) {
        c.fillStyle = rgba(farbe("hr-titel")); c.strokeStyle = rgba(farbe("hr-himmel")); c.lineWidth = 1.5;
        c.beginPath(); c.arc(px, py, 4.5, 0, 7); c.fill(); c.stroke();
      }
    }

    /* Ort durch Ziehen auf der Karte setzen */
    function ort(ev) {
      var r = bild.canvas.getBoundingClientRect(), k = lage.k;
      var u = (ev.clientX - r.left - k[0]) / k[2], v = (ev.clientY - r.top - k[1]) / k[3];
      if (u < 0 || v < 0 || u > 1 || v > 1) return false;
      var x = (2 * u - 1) * HALB, y = (1 - 2 * v) * HALB;
      z.flug = null; z.phi = Math.atan2(y, x);
      z.R = begrenze(Math.hypot(x, y), 1000 / LJ, 55000 / LJ);
      neu(false);
      return true;
    }
    var zieht = false;
    bild.canvas.addEventListener("pointerdown", function (ev) {
      if (ort(ev)) { zieht = true; bild.canvas.setPointerCapture(ev.pointerId); ev.preventDefault(); }
    });
    bild.canvas.addEventListener("pointermove", function (ev) { if (zieht) ort(ev); });
    bild.canvas.addEventListener("pointerup", function () { zieht = false; });
    bild.canvas.addEventListener("pointercancel", function () { zieht = false; });

    anzeigen(); malen(true);
  }

  I.modell("milchstrassenFlug", milchstrassenFlug);
})(window.Interaktiv);
