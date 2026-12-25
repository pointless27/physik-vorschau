/* =========================================================================
   Physik-Website – Sonnenfinsternis: Baupläne der Orte für die 3D-Welt
   (js/universum/finsternis-welt.js). Aus der Beschreibung eines Orts
   (kul: { art, motiv, stil, … }, dieselbe wie für die gemalten Kulissen)
   wird ein Plan: Höhe und Farbe des Geländes, Wasserstand, Bodenkarte und
   eine Funktion baue(h), die Häuser, Türme, Brücken, Bäume und Lichter
   in Metern aufstellt.

   Koordinaten: r nach rechts, f nach vorn (zur Sonne in der Mitte der
   Finsternis), z nach oben; der Betrachter steht im Ursprung. Ein Streifen
   von einigen Grad um f bleibt niedrig, damit die Sonne frei steht.

   Alles ist erfunden und gezeichnet: Die Städte sind nach ihren bekannten
   Umrissen gebaut (ein hoher spitzer Turm, eine Hängebrücke, Zwiebeltürme),
   aber kein Haus ist vermessen. So steht es auch im Text der Seite.
   ========================================================================= */
(function () {
  "use strict";
  var W = window.FinsternisWelt;
  if (!W) return;
  var GRAD = W.GRAD, glatt = W.glatt, fbm = W.fbmJS, grat = W.gratJS, rau = W.rauJS, hashJS = W.hashJS;

  function f255(a) { return [a[0] / 255, a[1] / 255, a[2] / 255]; }
  function hell(f, k) { return [f[0] * k, f[1] * k, f[2] * k]; }
  function misch(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var GLAS = [[112, 132, 152], [96, 118, 140], [138, 152, 165], [84, 100, 120], [150, 160, 168], [70, 86, 104], [124, 140, 150], [104, 128, 122], [140, 126, 108]].map(f255);
  var STEIN = [[178, 166, 148], [162, 152, 138], [192, 182, 166], [142, 130, 117]].map(f255);
  var ZIEGEL = [[150, 98, 78], [132, 88, 72], [165, 112, 88], [120, 74, 60]].map(f255);
  var WEISS = [[232, 226, 214], [222, 212, 196], [240, 236, 228], [214, 200, 180]].map(f255);
  var BUNT = [[196, 70, 58], [232, 226, 214], [70, 110, 150], [214, 180, 90], [90, 130, 110], [240, 236, 228]].map(f255);
  var PASTELL = [[226, 190, 150], [236, 214, 170], [222, 200, 180], [214, 178, 150], [236, 226, 200]].map(f255);
  var DACH = f255([168, 86, 62]), SCHIEFER = f255([92, 98, 108]), KUPFER = f255([104, 132, 120]), BETON = f255([150, 148, 142]);
  var LAUB = f255([62, 84, 42]), NADEL = f255([30, 58, 36]), WARM = [1, 0.80, 0.52], KALT = [0.82, 0.92, 1], ROT = [1, 0.16, 0.1];
  var ASPHALT = [0.16, 0.16, 0.17], GEHWEG = [0.50, 0.49, 0.46], PLATTEN = [0.60, 0.58, 0.54], RASEN = [0.24, 0.36, 0.14];

  function wahl(z, liste) { return liste[Math.floor(z() * liste.length) % liste.length]; }
  function azVon(r, f) { return Math.atan2(r, f) / GRAD; }
  function ortBei(az, d) { return [d * Math.sin(az * GRAD), d * Math.cos(az * GRAD)]; }
  function buckel(x, x0, w) { var d = Math.abs(((x - x0 + 540) % 360) - 180) / w; return d >= 1 ? 0 : Math.pow(Math.cos(d * Math.PI / 2), 2); }

  /* ---------------------------------------------------------------------
     Bausteine
     --------------------------------------------------------------------- */
  /* Höchste erlaubte Höhe an einer Stelle, damit die Sonne (Höhe sonne in Grad, Richtung f) frei bleibt */
  function deckel(r, f, halb, sonne, auge) {
    var d = Math.sqrt(r * r + f * f), az = Math.abs(azVon(r, f)), breit = Math.atan2(halb, d) / GRAD;
    if (f < 0 || az > 5.5 + breit) return 1e9;
    return Math.max(0, auge + d * Math.tan(Math.max(0.1, sonne - 1.6) * GRAD));
  }

  /* Wasserturm auf dem Dach (New York) */
  function tank(h, r, f, z, g, saat) {
    var b = h.bau, holz = b.mat("holz", [0.36, 0.26, 0.19]), stahl = b.mat("metall", [0.2, 0.2, 0.21]);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) { b.rohr([r + e[0] * g * 0.7, f + e[1] * g * 0.7, z], [r + e[0] * g * 0.7, f + e[1] * g * 0.7, z + g * 1.6], 0.14 * g, stahl, saat); });
    b.zylinder(r, f, g, g * 0.94, z + g * 1.6, z + g * 4.0, 10, holz, saat);
    b.zylinder(r, f, g * 1.05, 0.05, z + g * 4.0, z + g * 4.8, 10, b.mat("glatt", [0.26, 0.24, 0.22]), saat);
  }
  /* Aufbauten auf einem Flachdach: Technik, Aufzug, Lüfter */
  function dachkram(h, r, f, b, t, z, w, saat, mitTank) {
    var bau = h.bau, zz = W.zufall(Math.round(saat * 977) + 3), grau = bau.mat("glatt", [0.42, 0.42, 0.43]), n = 1 + Math.floor(zz() * 3), i;
    for (i = 0; i < n; i++) {
      var q = [(zz() - 0.5) * b * 0.6, (zz() - 0.5) * t * 0.6], c = Math.cos(w), s = Math.sin(w);
      bau.kasten(r + q[0] * c - q[1] * s, f + q[0] * s + q[1] * c, 2 + zz() * b * 0.22, 2 + zz() * t * 0.22, z, z + 1.6 + zz() * 2.6, w, grau, grau, saat + i);
    }
    if (mitTank) tank(h, r + (zz() - 0.5) * b * 0.5, f + (zz() - 0.5) * t * 0.5, z, 1.5 + zz() * 0.5, saat);
  }

  /* Ein Gebäude. o: { r, f, b, t, hoch, w, typ, farbe, saat, dach, stufen, spitze, nah, tank, laden, licht }
     typ: "glas" | "stein" (Pfeilerfassade, gestuft) | "loch" (Fenster in der Wand) | "band" | "platte" */
  function gebaeude(h, o) {
    var bau = h.bau, z = h.z, saat = o.saat === undefined ? z() * 97 : o.saat, r = o.r, f = o.f, b = o.b, t = o.t, hoch = o.hoch, w = o.w || 0, z0 = o.z0 || 0;
    var typ = o.typ || "loch", farbe = o.farbe, geschoss = typ === "glas" ? 3.9 : (typ === "loch" ? 3.1 + 0.4 * (saat % 1) : 3.6);
    var achse = typ === "glas" ? 1.5 + ((saat * 7) % 1) * 1.5 : (typ === "loch" ? 2.6 + ((saat * 3) % 1) * 1.2 : (typ === "stein" ? 2.2 : 3.2));
    var mW = bau.mat(typ === "glas" ? "glas" : typ === "stein" ? "pfeiler" : typ === "band" ? "band" : "loch", farbe, { p1: achse, p2: geschoss, wand: o.wand === undefined ? "putz" : o.wand, flag: o.laden ? 1 : 0, tint: (saat * 13) % 1, licht: o.licht === undefined ? (typ === "glas" ? 0.22 : 0.32) : o.licht });
    var mD = bau.mat("flachdach", typ === "glas" ? [0.34, 0.35, 0.37] : [0.40, 0.39, 0.37]);
    var stufen = o.stufen || 1, i, zz = z0, bb = b, tt = t, H = hoch;
    for (i = 0; i < stufen; i++) {
      var anteil = stufen === 1 ? 1 : [0.55, 0.25, 0.14, 0.06][i] / [0.55, 0.80, 0.94, 1][stufen - 1], z1 = i === stufen - 1 ? z0 + hoch : zz + hoch * anteil;
      bau.kasten(r, f, bb, tt, zz, z1, w, mW, mD, saat, { v0: zz - z0, H: hoch });
      zz = z1; bb *= 0.74; tt *= 0.74;
    }
    bb /= 0.74; tt /= 0.74;
    if (o.dach === "sattel" || o.dach === "walm") {
      var dh = Math.min(t, b) * (0.22 + 0.14 * ((saat * 5) % 1)), laengs = b >= t;
      bau.satteldach(r, f, laengs ? b : t, laengs ? t : b, z0 + hoch, dh, w + (laengs ? 0 : Math.PI / 2), bau.mat("ziegeldach", o.dachFarbe || DACH), bau.mat("glatt", farbe), saat, { walm: o.dach === "walm" });
      if (o.nah) bau.kasten(r + (z() - 0.5) * b * 0.5, f + (z() - 0.5) * t * 0.3, 0.7, 0.7, z0 + hoch, z0 + hoch + dh + 0.8, w, bau.mat("glatt", [0.45, 0.36, 0.32]), null, saat);
    } else if (o.dach === "pyramide") {
      bau.stumpf(r, f, bb, tt, 0.1, 0.1, zz, zz + Math.max(bb, tt) * 0.9, w, bau.mat("metall", o.dachFarbe || KUPFER), null, saat);
      H = hoch + Math.max(bb, tt) * 0.9;
    } else if (o.dach === "schraeg") {
      bau.stumpf(r, f, bb, tt, bb, 0.3, zz, zz + tt * 0.5, w, mW, mD, saat, { vf: tt / 2 - 0.15, v0: hoch, H: hoch + tt });
    } else if (o.dach === "krone") {
      bau.kasten(r, f, bb * 0.7, tt * 0.7, zz, zz + 7, w, bau.mat("metall", [0.2, 0.22, 0.25]), mD, saat);
      bau.kasten(r, f, bb * 0.71, tt * 0.71, zz + 5.6, zz + 6.5, w, bau.mat("leucht", [0.42, 0.47, 0.55], { flag: 0 }), null, saat);
    } else if (o.nah || hoch > 60) dachkram(h, r, f, bb, tt, zz, w, saat, o.tank);
    if (o.spitze) {
      var sh = o.spitze;
      bau.zylinder(r, f, Math.min(bb, tt) * 0.09 + 0.4, 0.12, zz, zz + sh, 6, bau.mat("metall", [0.62, 0.63, 0.65]), saat);
      h.licht(r, f, zz + sh, ROT, 5, true, 1.1); H = hoch + sh;
    } else if (hoch > 110) h.licht(r + (z() - 0.5) * 2, f, zz + 3, ROT, 3.5, true, 0.9);
    return H;
  }

  /* Kugel mit buckeliger Oberfläche (Baumkronen) im Laub-Netz */
  function krone(h, r, f, z, rx, rz, farbe, blatt, saat, n) {
    var L = h.laub, nb = n || 7, na = nb * 2, i, j, basis = L.nv, m = L.mat(0, farbe, { p1: blatt, p2: 1 });
    for (j = 0; j <= nb; j++) for (i = 0; i <= na; i++) {
      var th = Math.PI * (j / nb - 0.5), a = 2 * Math.PI * i / na, c = Math.cos(th), s = Math.sin(th);
      var st = 0.78 + 0.44 * rau(Math.cos(a) * c * 2.3 + saat, Math.sin(a) * c * 2.3 + s * 3.1 + saat * 1.7);
      var x = Math.cos(a) * c * rx * st, y = Math.sin(a) * c * rx * st, zz = s * rz * st;
      m.p2 = 0.35 + 0.65 * glatt(-0.8, 0.6, s);
      L._v(r + x, f + y, z + zz, Math.cos(a) * c, Math.sin(a) * c, s * rx / rz, 0, 0, 1, 1, m, saat);
    }
    for (j = 0; j < nb; j++) for (i = 0; i < na; i++) { var q = basis + j * (na + 1) + i; L.ix.push(q, q + 1, q + na + 2, q, q + na + 2, q + na + 1); }
    L._profil([[r - rx, f, z + rz * 0.8], [r + rx, f, z + rz * 0.8]]);
  }
  /* Baum. art: "laub" | "nadel" | "palme" | "eukalyptus" | "flasche" */
  function baum(h, r, f, z0, hoch, art, farbe, saat) {
    var bau = h.bau, z = W.zufall(Math.round((saat || (r * 13 + f * 7)) * 131) + 5), rinde = bau.mat("holz", art === "eukalyptus" ? [0.74, 0.70, 0.64] : art === "palme" ? [0.42, 0.36, 0.28] : [0.24, 0.19, 0.15]);
    var sa = z() * 50, i, d = Math.sqrt(r * r + f * f), grob = d > 400;
    farbe = farbe || (art === "nadel" ? NADEL : LAUB);
    farbe = hell(farbe, 0.8 + 0.4 * z());
    if (art === "nadel") {
      bau.zylinder(r, f, hoch * 0.022, hoch * 0.012, z0, z0 + hoch * 0.3, 5, rinde, sa);
      var m = h.laub.mat(0, farbe, { p1: 0.5, p2: 0.6 }), n = grob ? 2 : 5;
      for (i = 0; i < n; i++) { var t = i / n, za = z0 + hoch * (0.14 + 0.78 * t), rad = hoch * 0.2 * (1 - t * 0.78); m.p2 = 0.35 + 0.65 * t; h.laub.zylinder(r, f, rad, 0.03, za, za + hoch * (0.86 / n) * 1.9, grob ? 6 : 9, m, sa + i); }
      return;
    }
    if (art === "palme") {
      var bx = (z() - 0.5) * hoch * 0.25, by = (z() - 0.5) * hoch * 0.25, kopf = [r + bx, f + by, z0 + hoch];
      bau.kurve(function (t) { return [r + bx * t * t, f + by * t * t, z0 + hoch * t]; }, grob ? 2 : 5, hoch * 0.035, rinde, sa);
      var mw = h.laub.mat(0, hell(f255([70, 104, 48]), 0.8 + 0.4 * z()), { p1: 0.22, p2: 0.9 }), nw = grob ? 6 : 11;
      for (i = 0; i < nw; i++) {
        var a = 2 * Math.PI * (i + z() * 0.5) / nw, lang = hoch * (0.26 + 0.1 * z()), c = Math.cos(a), s = Math.sin(a), k, vor = null, br = lang * 0.16, steig = 0.5 + 0.5 * z();
        for (k = 0; k <= 4; k++) {
          var u = k / 4, x = lang * u, zz = lang * (steig * 0.5 * u - 0.75 * u * u), P = [kopf[0] + c * x, kopf[1] + s * x, kopf[2] + zz], bq = br * Math.sin(Math.PI * (0.15 + 0.85 * u)) + 0.02;
          var A = [P[0] - s * bq, P[1] + c * bq, P[2] - bq * 0.35], Bq = [P[0] + s * bq, P[1] - c * bq, P[2] - bq * 0.35];
          if (vor) h.laub.viereck(vor[0], vor[1], Bq, A, mw, sa + i, { ohneProfil: true });
          vor = [A, Bq];
        }
      }
      return;
    }
    if (art === "flasche") {
      bau.kurve(function (t) { return [r, f, z0 + hoch * 0.62 * t]; }, 4, hoch * 0.3, bau.mat("holz", [0.50, 0.43, 0.37]), sa);
      for (i = 0; i < 7; i++) { var wa = 2 * Math.PI * i / 7 + z(), l2 = hoch * (0.25 + 0.2 * z()); bau.rohr([r, f, z0 + hoch * 0.6], [r + Math.cos(wa) * l2, f + Math.sin(wa) * l2, z0 + hoch * (0.75 + 0.25 * z())], hoch * 0.05, rinde, sa, hoch * 0.012); krone(h, r + Math.cos(wa) * l2, f + Math.sin(wa) * l2, z0 + hoch * 0.9, hoch * 0.13, hoch * 0.08, hell(f255([96, 116, 70]), 0.9), 0.3, sa + i, 4); }
      return;
    }
    var stamm = hoch * (art === "eukalyptus" ? 0.5 : 0.36), dick = hoch * (art === "eukalyptus" ? 0.028 : 0.04);
    bau.zylinder(r, f, dick, dick * 0.6, z0, z0 + stamm + hoch * 0.1, grob ? 5 : 8, rinde, sa);
    var blobs = grob ? 1 : (art === "eukalyptus" ? 5 : 4 + Math.floor(z() * 3)), kr = hoch * (art === "eukalyptus" ? 0.2 : 0.3);
    if (grob) { krone(h, r, f, z0 + hoch * 0.66, kr * 1.15, hoch * 0.36, farbe, 0.6, sa, 5); return; }
    for (i = 0; i < blobs; i++) {
      var wb = 2 * Math.PI * i / blobs + z(), ab = i === 0 ? 0 : kr * (0.45 + 0.4 * z());
      if (art !== "eukalyptus" && i > 0 && d < 150) bau.rohr([r, f, z0 + stamm * 0.9], [r + Math.cos(wb) * ab * 0.8, f + Math.sin(wb) * ab * 0.8, z0 + stamm + hoch * 0.2], dick * 0.5, rinde, sa, dick * 0.2);
      krone(h, r + Math.cos(wb) * ab, f + Math.sin(wb) * ab, z0 + stamm + hoch * (0.22 + 0.2 * z()) + (i === 0 ? hoch * 0.12 : 0), kr * (0.6 + 0.35 * z()) * (art === "eukalyptus" ? 0.7 : 1), hoch * (0.2 + 0.1 * z()) * (art === "eukalyptus" ? 0.6 : 1), hell(farbe, 0.85 + 0.3 * z()), art === "eukalyptus" ? 0.22 : 0.34, sa + i * 3.3, d < 60 ? 9 : 6);
    }
  }
  /* Straßenlaterne mit Lichtpunkt und Schein auf dem Boden */
  function laterne(h, r, f, z0, hoch, farbe) {
    var bau = h.bau, m = bau.mat("metall", [0.12, 0.13, 0.14]), d = Math.sqrt(r * r + f * f);
    if (d < 500) {
      bau.rohr([r, f, z0], [r, f, z0 + hoch], 0.16, m, 1, 0.1);
      bau.kasten(r, f, 0.34, 0.34, z0 + hoch, z0 + hoch + 0.2, 0, bau.mat("leucht", [0.9, 0.86, 0.74]), m, 2);
    }
    h.licht(r, f, z0 + hoch + 0.1, farbe || WARM, 2.6, false, 1.2);
    h.licht(r, f, z0 + hoch + 0.1, farbe || WARM, 0.6, false, 1.6);
    if (h.karte) h.karte.schein(r, f, hoch * 2.6, farbe || WARM, 0.75);
  }
  /* Geländer: Pfosten und drei Holme */
  function gelaender(h, r0, f0, r1, f1, z0, hoch) {
    var bau = h.bau, m = bau.mat("metall", [0.10, 0.11, 0.12]), l = Math.sqrt((r1 - r0) * (r1 - r0) + (f1 - f0) * (f1 - f0)), n = Math.max(1, Math.round(l / 2.2)), i;
    for (i = 0; i <= n; i++) { var t = i / n, r = r0 + (r1 - r0) * t, f = f0 + (f1 - f0) * t; bau.rohr([r, f, z0], [r, f, z0 + hoch], 0.06, m, i); }
    [1, 0.66, 0.33].forEach(function (k, j) { for (i = 0; i < n; i += 4) { var a = i / n, b = Math.min(1, (i + 4) / n); bau.rohr([r0 + (r1 - r0) * a, f0 + (f1 - f0) * a, z0 + hoch * k], [r0 + (r1 - r0) * b, f0 + (f1 - f0) * b, z0 + hoch * k], j === 0 ? 0.07 : 0.035, m, j); } });
  }
  /* Mensch aus runden Querschnitten (Beine, Rumpf, Arme, Kopf), von hinten gesehen: Er schaut zur Sonne */
  function person(h, r, f, z0, gross, blick, saat) {
    var bau = h.bau, z = W.zufall(Math.round(saat * 733) + 11), g = gross;
    var jacke = bau.mat("tuch", hell(wahl(z, [[0.62, 0.22, 0.18], [0.20, 0.30, 0.46], [0.74, 0.66, 0.30], [0.25, 0.40, 0.32], [0.80, 0.80, 0.77], [0.15, 0.16, 0.20], [0.50, 0.29, 0.42], [0.36, 0.38, 0.42]]), 0.9));
    var hose = bau.mat("tuch", wahl(z, [[0.17, 0.19, 0.25], [0.26, 0.24, 0.22], [0.12, 0.13, 0.15], [0.30, 0.34, 0.42]]));
    var haut = bau.mat("glatt", wahl(z, [[0.80, 0.62, 0.52], [0.70, 0.52, 0.40], [0.48, 0.34, 0.26]])), haar = bau.mat("glatt", wahl(z, [[0.16, 0.11, 0.08], [0.08, 0.07, 0.06], [0.45, 0.33, 0.18], [0.55, 0.55, 0.53]]));
    var schuh = bau.mat("glatt", [0.08, 0.08, 0.09]);
    var w = blick, c = Math.cos(w), s = Math.sin(w), dick = 0.9 + 0.3 * z();
    function q(x, y, zz) { return [r + x * c - y * s, f + x * s + y * c, z0 + zz * g]; }
    function ring(x, y, zz, a, b) { return { p: q(x * g, y * g, zz), a: a * g, b: b * g }; }
    [-1, 1].forEach(function (k) {
      bau.schlauch([ring(k * 0.085, 0, 0.035, 0.036, 0.042), ring(k * 0.088, 0, 0.27, 0.05 * dick, 0.054 * dick), ring(k * 0.086, 0, 0.5, 0.078 * dick, 0.085 * dick)], w, 8, hose, saat + k);
      bau.schlauch([ring(k * 0.085, 0.035, 0.0, 0.045, 0.085), ring(k * 0.085, 0.03, 0.04, 0.04, 0.075), ring(k * 0.085, 0.02, 0.05, 0.01, 0.02)], w, 8, schuh, saat);
    });
    bau.schlauch([ring(0, 0, 0.47, 0.165 * dick, 0.10 * dick), ring(0, 0, 0.56, 0.16 * dick, 0.105 * dick), ring(0, 0, 0.68, 0.175 * dick, 0.11 * dick), ring(0, 0, 0.78, 0.195 * dick, 0.10 * dick), ring(0, 0, 0.815, 0.15, 0.085), ring(0, 0, 0.835, 0.06, 0.055)], w, 12, jacke, saat);
    bau.schlauch([ring(0, 0, 0.83, 0.042, 0.045), ring(0, 0.005, 0.865, 0.04, 0.045)], w, 8, haut, saat);
    bau.schlauch([ring(0, 0.01, 0.86, 0.045, 0.05), ring(0, 0.012, 0.89, 0.064, 0.073)], w, 10, haut, saat);
    bau.schlauch([ring(0, 0.012, 0.89, 0.066, 0.075), ring(0, 0.01, 0.93, 0.07, 0.08), ring(0, 0.008, 0.965, 0.058, 0.066), ring(0, 0.005, 0.985, 0.025, 0.03), ring(0, 0.005, 0.988, 0.003, 0.003)], w, 10, haar, saat);
    /* Arme: einer hängt, einer hält die Brille vor die Augen */
    var hebt = z() < 0.65;
    [-1, 1].forEach(function (k) {
      var sch = q(k * 0.2 * g, 0, 0.79), el, hd;
      if (k === 1 && hebt) { el = q(k * 0.27 * g, 0.15 * g, 0.70); hd = q(k * 0.09 * g, 0.13 * g, 0.9); }
      else { el = q(k * 0.235 * g, -0.01 * g, 0.62); hd = q(k * 0.24 * g, 0.03 * g, 0.45); }
      bau.rohr(sch, el, 0.085 * g * dick, jacke, saat, 0.07 * g * dick); bau.rohr(el, hd, 0.07 * g * dick, jacke, saat, 0.055 * g);
      bau.schlauch([{ p: [hd[0], hd[1], hd[2] - 0.03 * g], a: 0.012 * g, b: 0.012 * g }, { p: hd, a: 0.03 * g, b: 0.035 * g }, { p: [hd[0], hd[1], hd[2] + 0.03 * g], a: 0.012 * g, b: 0.012 * g }], w, 6, haut, saat);
    });
    var b2 = q(0, 0, 1); h.bau._profil([[b2[0] - 0.2, b2[1], b2[2]], [b2[0] + 0.2, b2[1], b2[2]]]);
  }
  /* Fernrohr auf Dreibein */
  function fernrohr(h, r, f, z0, blick, sonne) {
    var bau = h.bau, m = bau.mat("metall", [0.08, 0.08, 0.09]), ws = bau.mat("glatt", [0.86, 0.86, 0.84]), c = Math.cos(blick), s = Math.sin(blick), i;
    for (i = 0; i < 3; i++) { var a = blick + i * 2.094; bau.rohr([r, f, z0 + 1.25], [r + Math.sin(a) * 0.55, f + Math.cos(a) * 0.55, z0], 0.04, m, i); }
    var e = Math.max(8, sonne) * GRAD, vx = -s * Math.cos(e), vy = c * Math.cos(e), vz = Math.sin(e);
    bau.rohr([r - vx * 0.45, f - vy * 0.45, z0 + 1.3 - vz * 0.45], [r + vx * 0.5, f + vy * 0.5, z0 + 1.3 + vz * 0.5], 0.13, ws, 5);
    bau.rohr([r + vx * 0.5, f + vy * 0.5, z0 + 1.3 + vz * 0.5], [r + vx * 0.62, f + vy * 0.62, z0 + 1.3 + vz * 0.62], 0.16, m, 6);
  }
  /* Zuschauer und Fernrohr auf dem eigenen Platz; bei tiefer Sonne weiter außen */
  function zuschauer(h, sonne, zBei, vorMax) {
    var z = h.z, innen = sonne < 14 ? 27 : 20, zb = zBei || function () { return 0; };
    [[-1, innen + 8 + 6 * z(), 3], [1, innen + 3 + 5 * z(), 2]].forEach(function (g, gi) {
      var D = Math.min((vorMax || 99) - 1.4, 10 + 2.5 * z()), i;
      for (i = 0; i < g[2]; i++) {
        var az = (g[0] * g[1] + i * (4 + 1.4 * z())) * GRAD, d = D + 0.5 * (z() - 0.5), r = d * Math.sin(az), f = d * Math.cos(az), kind = i === 1 && gi === 0;
        person(h, r, f, zb(r, f), kind ? 1.22 + 0.16 * z() : 1.62 + 0.24 * z(), -az * 0.5 + (z() - 0.5) * 0.3, z() * 50);
      }
      if (gi === 1) { var a2 = (g[1] - 7) * GRAD, d2 = D - 0.3; fernrohr(h, d2 * Math.sin(a2), d2 * Math.cos(a2), zb(d2 * Math.sin(a2), d2 * Math.cos(a2)), -a2 * 0.6, sonne); }
    });
  }

  /* Kirche mit Turm. o: { r, f, w, hoch, breit, farbe, helm, helmFarbe, zwiebel, schiff } */
  function kirche(h, o) {
    var bau = h.bau, st = bau.mat("stein", o.farbe || STEIN[1]), hf = o.helmFarbe || SCHIEFER, b = o.breit || 7, hoch = o.hoch || 40, sa = o.saat || 3;
    bau.kasten(o.r, o.f, b, b, 0, hoch, o.w || 0, bau.mat("loch", o.farbe || STEIN[1], { p1: b, p2: hoch / 5, wand: "quader", licht: 0 }), null, sa);
    if (o.zwiebel) {
      bau.kuppel(o.r, o.f, b * 0.62, hoch, b * 1.1, 14, bau.mat("metall", hf), sa, { spitz: 1.7, bauch: 0.5 });
      bau.rohr([o.r, o.f, hoch + b * 1.0], [o.r, o.f, hoch + b * 1.7], 0.25, bau.mat("metall", [0.8, 0.7, 0.3]), sa);
    } else bau.stumpf(o.r, o.f, b * 1.04, b * 1.04, 0.1, 0.1, hoch, hoch + (o.helm === undefined ? b * 2.2 : o.helm), o.w || 0, bau.mat(o.helmZiegel ? "ziegeldach" : "metall", hf), null, sa);
    if (o.schiff !== 0) {
      var l = o.schiff || b * 3.2, c = Math.cos(o.w || 0), s = Math.sin(o.w || 0), mr = o.r - (l / 2 + b / 2) * c, mf = o.f - (l / 2 + b / 2) * s;
      bau.kasten(mr, mf, l, b * 1.5, 0, hoch * 0.36, o.w || 0, bau.mat("loch", o.farbe || STEIN[1], { p1: 4.2, p2: hoch * 0.36, wand: "quader", licht: 0.6 }), null, sa + 1);
      bau.satteldach(mr, mf, l, b * 1.5, hoch * 0.36, b * 0.9, o.w || 0, bau.mat("ziegeldach", o.dachFarbe || hf), bau.mat("stein", o.farbe || STEIN[1]), sa + 2);
    }
  }
  /* Moschee: Kuppelbau mit Minaretten */
  function moschee(h, r, f, g, n, farbe, w) {
    var bau = h.bau, st = bau.mat("stein", farbe || WEISS[0]), blei = bau.mat("metall", [0.5, 0.54, 0.58]), i;
    bau.kasten(r, f, g * 2.2, g * 2.2, 0, g * 1.1, w || 0, bau.mat("loch", farbe || WEISS[0], { p1: g * 0.44, p2: g * 0.55, wand: "quader", licht: 0.5 }), st, 4);
    bau.zylinder(r, f, g * 0.95, g * 0.95, g * 1.1, g * 1.45, 16, st, 5);
    bau.kuppel(r, f, g * 0.95, g * 1.45, g * 0.8, 18, blei, 6);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e, k) { bau.kuppel(r + e[0] * g * 0.8, f + e[1] * g * 0.8, g * 0.36, g * 1.1, g * 0.3, 10, blei, 7 + k); });
    for (i = 0; i < n; i++) {
      var e = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4], mr = r + e[0] * g * 1.3, mf = f + e[1] * g * 1.3, mh = g * 3.4;
      bau.zylinder(mr, mf, g * 0.13, g * 0.11, 0, mh, 8, st, 9 + i);
      [0.55, 0.8].forEach(function (k) { bau.zylinder(mr, mf, g * 0.2, g * 0.2, mh * k, mh * k + g * 0.08, 8, st, 12); });
      bau.zylinder(mr, mf, g * 0.14, 0.02, mh, mh + g * 0.7, 8, blei, 13);
      h.licht(mr, mf, mh * 0.82, WARM, 2, false, 0.8);
    }
  }
  /* Fernsehturm: Schaft, Korb, Antenne */
  function fernsehturm(h, r, f, z0, hoch, o) {
    o = o || {};
    var bau = h.bau, bt = bau.mat("glatt", [0.72, 0.72, 0.70]), korb = hoch * (o.korb || 0.66);
    bau.zylinder(r, f, hoch * 0.035, hoch * 0.014, z0, z0 + korb, 12, bt, 1);
    if (o.kugel) { bau.kuppel(r, f, hoch * 0.07, z0 + korb, hoch * 0.07, 16, bau.mat("metall", [0.7, 0.72, 0.75]), 2); bau.zylinder(r, f, hoch * 0.02, hoch * 0.07, z0 + korb - hoch * 0.06, z0 + korb, 16, bau.mat("metall", [0.7, 0.72, 0.75]), 3); }
    else {
      bau.zylinder(r, f, hoch * 0.03, hoch * 0.058, z0 + korb - hoch * 0.03, z0 + korb, 16, bt, 2);
      bau.zylinder(r, f, hoch * 0.058, hoch * 0.05, z0 + korb, z0 + korb + hoch * 0.045, 16, bau.mat("band", [0.6, 0.62, 0.64], { p1: 1.2, p2: hoch * 0.022, licht: 0.8 }), 3, { deckel: bt });
    }
    bau.zylinder(r, f, hoch * 0.012, 0.15, z0 + korb + hoch * 0.045, z0 + hoch, 6, bau.mat("glatt", [0.86, 0.3, 0.26]), 4);
    h.licht(r, f, z0 + hoch, ROT, 5, true, 1.2); h.licht(r, f, z0 + korb + hoch * 0.02, WARM, 6, false, 0.9);
  }
  /* Leuchtturm */
  function leuchtturm(h, r, f, z0, hoch) {
    var bau = h.bau;
    bau.zylinder(r, f, hoch * 0.11, hoch * 0.075, z0, z0 + hoch * 0.4, 14, bau.mat("glatt", [0.92, 0.91, 0.88]), 1);
    bau.zylinder(r, f, hoch * 0.096, hoch * 0.086, z0 + hoch * 0.4, z0 + hoch * 0.6, 14, bau.mat("glatt", [0.62, 0.2, 0.16]), 2);
    bau.zylinder(r, f, hoch * 0.086, hoch * 0.075, z0 + hoch * 0.6, z0 + hoch * 0.8, 14, bau.mat("glatt", [0.92, 0.91, 0.88]), 3);
    bau.zylinder(r, f, hoch * 0.1, hoch * 0.1, z0 + hoch * 0.8, z0 + hoch * 0.82, 14, bau.mat("metall", [0.15, 0.15, 0.16]), 4);
    bau.zylinder(r, f, hoch * 0.055, hoch * 0.055, z0 + hoch * 0.82, z0 + hoch * 0.92, 10, bau.mat("leucht", [1, 0.95, 0.75], { flag: 1 }), 5);
    bau.zylinder(r, f, hoch * 0.075, 0.02, z0 + hoch * 0.92, z0 + hoch, 10, bau.mat("metall", [0.15, 0.15, 0.16]), 6);
    h.licht(r, f, z0 + hoch * 0.87, [1, 0.95, 0.75], 9, true, 1.3);
    bau.kasten(r + hoch * 0.3, f, hoch * 0.3, hoch * 0.2, z0, z0 + hoch * 0.13, 0.3, bau.mat("loch", WEISS[0], { p1: 2.4, p2: 2.8 }), null, 7);
    bau.satteldach(r + hoch * 0.3, f, hoch * 0.3, hoch * 0.2, z0 + hoch * 0.13, hoch * 0.07, 0.3, bau.mat("ziegeldach", [0.45, 0.22, 0.18]), bau.mat("glatt", WEISS[0]), 8);
  }
  /* Hängebrücke von A nach B (Punkte [r, f]), Türme bei den Anteilen t1, t2 der Strecke */
  function haengebruecke(h, A, Bq, o) {
    var bau = h.bau, stein = bau.mat("stein", o.farbe || f255([150, 132, 112])), stahl = bau.mat("metall", o.stahl || [0.30, 0.30, 0.32]);
    var dx = Bq[0] - A[0], dy = Bq[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), w = Math.atan2(dy, dx), nx = -dy / L, ny = dx / L, zd = o.deck || 40, zt = o.turm || 84, br = o.breit || 26, i, k;
    function pkt(t, q, z) { return [A[0] + dx * t + nx * q, A[1] + dy * t + ny * q, z]; }
    var teile = 28;
    for (i = 0; i < teile; i++) { var m = pkt((i + 0.5) / teile, 0, 0); bau.kasten(m[0], m[1], L / teile + 0.05, br, zd - 2.6, zd, w, stahl, bau.mat("glatt", ASPHALT), 1, { boden: true }); }
    [o.t1, o.t2].forEach(function (t, ti) {
      var m = pkt(t, 0, 0);
      if (o.stahlturm) {
        [-1, 1].forEach(function (s) { var q = pkt(t, s * br * 0.46, 0); bau.kasten(q[0], q[1], 5, 4, -4, zt, w, stahl, stahl, 2 + ti); });
        [0.55, 0.78, 0.97].forEach(function (g) { bau.kasten(m[0], m[1], 3, br * 0.92, zt * g - 2, zt * g + 2, w, stahl, stahl, 5); });
      } else {
        bau.kasten(m[0], m[1], 11, br * 1.45, -6, zd - 2.6, w, stein, stein, 2 + ti);
        [-1, 0, 1].forEach(function (s) { var q = pkt(t, s * br * 0.56, 0); bau.kasten(q[0], q[1], 9, br * 0.2, zd - 2.6, zt - 9, w, stein, stein, 3 + s); });
        /* Spitzbögen: je Durchfahrt zwei schräge Stücke unter dem Sturz */
        [-1, 1].forEach(function (s) { [-1, 1].forEach(function (e) {
          var q0 = pkt(t, s * br * 0.28 + e * br * 0.18, zt - 20), q1 = pkt(t, s * br * 0.28, zt - 9); bau.rohr(q0, q1, 8.6, stein, 7, 8.6);
        }); });
        bau.kasten(m[0], m[1], 9.6, br * 1.34, zt - 9, zt, w, stein, stein, 9);
        bau.kasten(m[0], m[1], 10.4, br * 1.4, zt, zt + 1.2, w, stein, stein, 10);
      }
      h.licht(m[0], m[1], zt + 2, ROT, 4, true, 1);
    });
    /* Tragseile: außen gerade zu den Ankern, dazwischen durchhängend; Hänger; Schrägseile wie ein Fächer */
    [-1, 1].forEach(function (s) {
      var q = s * br * 0.42;
      bau.kurve(function (u) { return pkt(o.t1 * u, q, zd + (zt - zd) * u * u); }, 10, 0.75, stahl, 11);
      bau.kurve(function (u) { return pkt(o.t2 + (1 - o.t2) * u, q, zt - (zt - zd) * (1 - (1 - u) * (1 - u))); }, 10, 0.75, stahl, 12);
      bau.kurve(function (u) { var t = o.t1 + (o.t2 - o.t1) * u; return pkt(t, q, zd + 3 + (zt - zd - 3) * Math.pow(2 * u - 1, 2)); }, 28, 0.75, stahl, 13);
      var n = Math.round((o.t2 - o.t1) * L / 9);
      for (k = 1; k < n; k++) { var u = k / n, t = o.t1 + (o.t2 - o.t1) * u; bau.rohr(pkt(t, q, zd), pkt(t, q, zd + 3 + (zt - zd - 3) * Math.pow(2 * u - 1, 2)), 0.22, stahl, 14); }
      if (o.faecher) [o.t1, o.t2].forEach(function (tt) { for (k = 1; k <= 9; k++) [-1, 1].forEach(function (e) { var t = tt + e * k * 0.022; if (t > 0 && t < 1) bau.rohr(pkt(tt, q, zt - 2), pkt(t, q, zd), 0.18, stahl, 15); }); });
      for (k = 0; k <= 36; k++) { var pl = pkt(k / 36, q, zd + 1.6); h.licht(pl[0], pl[1], pl[2], WARM, 2.2, false, 0.9); }
    });
    for (k = 0; k <= 16; k++) { var pb = pkt(o.t1 + (o.t2 - o.t1) * k / 16, br * 0.42, 0), uu = k / 16; h.licht(pb[0], pb[1], zd + 3 + (zt - zd - 3) * Math.pow(2 * uu - 1, 2), KALT, 2.0, false, 0.8); }
  }
  /* Bogenbrücke aus Stahl (Sydney) */
  function bogenbruecke(h, A, Bq, o) {
    var bau = h.bau, stahl = bau.mat("metall", [0.34, 0.36, 0.38]), stein = bau.mat("stein", f255([168, 156, 140]));
    var dx = Bq[0] - A[0], dy = Bq[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), w = Math.atan2(dy, dx), nx = -dy / L, ny = dx / L, zd = o.deck || 50, hb = o.bogen || 134, br = o.breit || 40, i;
    function pkt(t, q, z) { return [A[0] + dx * t + nx * q, A[1] + dy * t + ny * q, z]; }
    for (i = 0; i < 20; i++) { var m = pkt((i + 0.5) / 20, 0, 0); bau.kasten(m[0], m[1], L / 20 + 0.05, br, zd - 3, zd, w, stahl, bau.mat("glatt", ASPHALT), 1, { boden: true }); }
    [0.1, 0.9].forEach(function (t) { [-1, 1].forEach(function (s) { var q = pkt(t, s * br * 0.42, 0); bau.kasten(q[0], q[1], 14, 10, -4, zd + 38, w, stein, stein, 2); }); });
    [-1, 1].forEach(function (s) {
      var q = s * br * 0.45;
      function unten(u) { return pkt(0.1 + 0.8 * u, q, 4 + (hb - 22) * 4 * u * (1 - u)); }
      function oben(u) { return pkt(0.1 + 0.8 * u, q, zd + 10 + (hb - zd - 10) * 4 * u * (1 - u)); }
      bau.kurve(unten, 24, 2.4, stahl, 3); bau.kurve(oben, 24, 2.0, stahl, 4);
      for (i = 0; i <= 24; i++) { var u = i / 24, a = unten(u), b = oben(u); bau.rohr(a, b, 0.8, stahl, 5); if (i < 24) bau.rohr(a, oben((i + 1) / 24), 0.6, stahl, 6); if (a[2] > zd + 1) bau.rohr(pkt(0.1 + 0.8 * u, q, zd), a, 0.5, stahl, 7); h.licht(b[0], b[1], b[2] + 1, WARM, 2.4, false, 0.8); }
    });
    var top = pkt(0.5, 0, hb + 2); h.licht(top[0], top[1], top[2], ROT, 5, true, 1.1);
  }
  /* Gitterturm (Paris): vier gebogene Beine, drei Plattformen, Streben */
  function gitterturm(h, r, f, hoch, w) {
    var bau = h.bau, eisen = bau.mat("metall", f255([104, 86, 66])), fuss = hoch * 0.19;
    function halb(t) { return fuss * Math.pow(1 - t, 2.4) + hoch * 0.006; }
    var ecken = [[-1, -1], [1, -1], [1, 1], [-1, 1]], n = 22, i, k;
    function ecke(e, t) { var d = halb(t), c = Math.cos(w), s = Math.sin(w), x = e[0] * d, y = e[1] * d; return [r + x * c - y * s, f + x * s + y * c, hoch * t]; }
    ecken.forEach(function (e, ei) {
      bau.kurve(function (t) { return ecke(e, t * 0.97); }, n, hoch * 0.016, eisen, ei);
      var e2 = ecken[(ei + 1) % 4];
      for (i = 0; i < n; i++) {
        var t0 = i / n * 0.97, t1 = (i + 1) / n * 0.97;
        if (t0 < 0.17 && Math.abs(halb(t0)) > fuss * 0.45) { continue; }        // unten offen (Bogen)
        bau.rohr(ecke(e, t0), ecke(e2, t1), hoch * 0.006, eisen, 5); bau.rohr(ecke(e2, t0), ecke(e, t1), hoch * 0.006, eisen, 6); bau.rohr(ecke(e, t1), ecke(e2, t1), hoch * 0.006, eisen, 7);
      }
      /* Bogen zwischen den Beinen */
      bau.kurve(function (u) { var a = ecke(e, 0.02), b = ecke(e2, 0.02); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, hoch * (0.02 + 0.13 * Math.sin(Math.PI * u))]; }, 12, hoch * 0.008, eisen, 8);
      for (k = 0; k < 8; k++) { var le = ecke(e, k / 8 * 0.9); h.licht(le[0], le[1], le[2], [1, 0.78, 0.4], 5, false, 1.0); }
    });
    [0.185, 0.37, 0.9].forEach(function (t, ti) { var d = halb(t) * 2.3 + hoch * 0.012; bau.kasten(r, f, d, d, hoch * t, hoch * t + hoch * 0.014, w, eisen, eisen, 9 + ti, { boden: true }); });
    bau.zylinder(r, f, hoch * 0.006, 0.1, hoch * 0.97, hoch * 1.06, 5, eisen, 12);
    h.licht(r, f, hoch * 1.06, ROT, 5, true, 1.2); h.licht(r, f, hoch * 0.93, [1, 0.9, 0.6], 12, false, 1.2);
  }

  /* ---------------------------------------------------------------------
     Stadt. Der Betrachter steht entweder am Ufer (c.wasser = Breite des
     Wassers in m: vorn die Promenade, gegenüber die Stadt) oder auf einem
     Platz mitten in der Stadt.
     c: { stil, wasser, hoch (höchste Häuser, m), kern (Richtung der
     Hochhäuser, Grad), kernBreite, kernAb (Entfernung), palmen, berge,
     tanks, extra(h, c) }
     --------------------------------------------------------------------- */
  function stilVon(c) {
    var s = c.stil || "us";
    if (s === "us") return { block: [84, 64], strasse: 18, traufe: [12, 44], farben: ZIEGEL.concat(STEIN), wand: ["ziegel", "quader", "beton"], dach: null, tank: c.tanks || 0.15, lose: 2 };
    if (s === "orient") return { block: [56, 48], strasse: 11, traufe: [8, 22], farben: WEISS.concat(PASTELL.slice(0, 2)), wand: ["putz"], dach: null, tank: 0, lose: 3 };
    if (s === "mittelmeer") return { block: [60, 50], strasse: 11, traufe: [10, 22], farben: WEISS.concat(PASTELL), wand: ["putz"], dach: "sattel", dachFarbe: f255([182, 104, 72]), tank: 0, lose: 3 };
    return { block: [70, 56], strasse: 14, traufe: [13, 24], farben: STEIN.concat(WEISS, PASTELL.slice(0, 2)), wand: ["putz", "putz", "quader"], dach: "sattel", dachFarbe: c.dachFarbe || DACH, tank: 0, lose: 3 };
  }
  function planeStadt(c, saat, sonne) {
    var S = stilVon(c), D = c.wasser || 0, kante = 8.2, wz = -1.5, drehung = c.drehung === undefined ? 0 : c.drehung, tiefe = c.tiefe || 1700;
    var landAb = D ? D : -1e9;
    function land(r, f) { return !D || f > D + (c.uferForm ? c.uferForm(r) : 0); }
    function hoehe(r, f) {
      var z = 0;
      if (D) {
        var d2 = D + (c.uferForm ? c.uferForm(r) : 0);
        if (f < kante + 0.3) z = 0; else if (f < kante + 1.2) z = -3.2 * (f - kante - 0.3) / 0.9; else if (f < d2 - 3) z = -3.2; else if (f < d2) z = -3.2 + 3.8 * (f - d2 + 3) / 3; else z = 0.6;
      }
      if (c.gelaende) z += c.gelaende(r, f, z);
      return z;
    }
    function farbe(r, f, z) {
      var d = Math.sqrt(r * r + f * f);
      if (D && f > kante && !land(r, f)) return { f: [0.20, 0.22, 0.20] };
      if (c.gelaendeFarbe) { var g = c.gelaendeFarbe(r, f, z); if (g) return g; }
      return { f: d > 2200 ? misch([0.26, 0.27, 0.26], [0.26, 0.34, 0.22], glatt(2200, 6000, d)) : [0.24, 0.24, 0.25], wald: d > 5000 ? 0.5 : 0, acker: d > 7000 ? 0.6 : 0 };
    }
    function baue(h) {
      var bau = h.bau, z = h.z, K = h.karte, i, j;
      var kern = c.kern === undefined ? 28 : c.kern, kb = c.kernBreite || 26, hmax = c.hoch || 150;
      K.rechteck(0, 0, 4000, 4000, 0, ASPHALT);
      /* Höhe der Häuser an einer Stelle: Traufhöhe des Viertels, dazu der Hochhauskern */
      function hausHoch(r, f) {
        var az = azVon(r, f - (D ? D * 0.2 : 0)), d = Math.sqrt(r * r + f * f), t = S.traufe[0] + (S.traufe[1] - S.traufe[0]) * Math.pow(z(), 1.6);
        var k = buckel(az, kern, kb) * glatt(c.kernAb || (D ? D : 260), (c.kernAb || (D ? D : 260)) + 250, d) * (1 - glatt((c.kernBis || 1500), (c.kernBis || 1500) + 500, d));
        if (c.kern2) k = Math.max(k, 0.7 * buckel(az, c.kern2, c.kern2Breite || 16) * glatt(D || 260, (D || 260) + 250, d));
        if (k > 0.05 && z() < 0.25 + 0.6 * k) t = Math.max(t, hmax * k * (0.22 + 0.78 * Math.pow(z(), 1.3)));
        return t;
      }
      function setzeHaus(r, f, b, t, w, nah, hochVor) {
        var hoch = hochVor || hausHoch(r, f), d = Math.sqrt(r * r + f * f), dk = deckel(r, f, Math.max(b, t) * 0.7, sonne, h.auge);
        if (hoch > dk) { if (dk < 7) return; hoch = dk * (0.8 + 0.2 * z()); }
        var o = { r: r, f: f, b: b, t: t, hoch: hoch, w: w, nah: nah || d < 420, saat: z() * 97 };
        if (hoch > 62) {
          var glas = z() < (c.glas === undefined ? 0.62 : c.glas);
          o.typ = glas ? "glas" : (z() < 0.5 ? "stein" : "band"); o.farbe = glas ? wahl(z, GLAS) : wahl(z, STEIN.concat([BETON]));
          o.wand = glas ? 0 : (z() < 0.6 ? "quader" : "beton");
          o.b = Math.min(b, 26 + hoch * 0.16 + z() * 14); o.t = Math.min(t, 24 + hoch * 0.12 + z() * 12);
          o.stufen = o.typ === "stein" ? 3 : (z() < 0.3 ? 2 : 1);
          var wurf = z();
          if (wurf < 0.14) o.dach = "pyramide"; else if (wurf < 0.26) o.dach = "schraeg"; else if (wurf < 0.36 && glas) o.dach = "krone";
          if (z() < 0.3 || (o.typ === "stein" && hoch > 120)) o.spitze = hoch * (0.1 + 0.14 * z());
        } else {
          o.typ = hoch > 30 && z() < 0.3 ? "band" : "loch"; o.farbe = hell(wahl(z, S.farben), 0.86 + 0.24 * z()); o.wand = wahl(z, S.wand);
          if (o.typ === "band") { o.farbe = wahl(z, [BETON, STEIN[2], WEISS[1]]); o.wand = "beton"; }
          o.dach = hoch < 26 ? S.dach : null; o.dachFarbe = S.dachFarbe ? hell(S.dachFarbe, 0.85 + 0.3 * z()) : null;
          o.tank = z() < S.tank; o.laden = o.nah && z() < 0.6;
        }
        gebaeude(h, o);
      }
      /* Raster der Blöcke. Nahe Blöcke in mehrere Häuser geteilt, ferne ein Haus je Block */
      var bx = S.block[0], by = S.block[1], st = S.strasse, cw = Math.cos(drehung), sw = Math.sin(drehung);
      var platz = D ? 0 : (c.platz || 95), rMax = c.breite || 1900;
      var f0 = D ? D + 14 : -tiefe * 0.6, f1 = D ? D + tiefe : tiefe;
      for (i = Math.floor(-rMax / bx); i < rMax / bx; i++) for (j = Math.floor((f0 - 400) / by); j < (f1 + 400) / by; j++) {
        var mr0 = (i + 0.5) * bx, mf0 = (j + 0.5) * by, mr = mr0 * cw - mf0 * sw, mf = mr0 * sw + mf0 * cw + (D ? 0 : 0);
        if (mf < f0 + by * 0.5 || mf > f1 || Math.abs(mr) > rMax) continue;
        if (!land(mr, mf - by * 0.6)) continue;
        var d = Math.sqrt(mr * mr + mf * mf);
        if (d < platz + bx * 0.6) continue;
        if (c.frei && c.frei(mr, mf)) continue;
        var bb = bx - st, tt = by - st;
        K.rechteck(mr, mf, bb + 5, tt + 5, drehung, GEHWEG);
        if (d < 700 && !h.klein || d < 420) {
          var n = d < 420 ? S.lose : 2, m2 = 2, a, b2;
          for (a = 0; a < n; a++) for (b2 = 0; b2 < m2; b2++) {
            var lr = (a + 0.5) / n - 0.5, lf = (b2 + 0.5) / m2 - 0.5, qr = mr + (lr * bb) * cw - (lf * tt) * sw, qf = mf + (lr * bb) * sw + (lf * tt) * cw;
            setzeHaus(qr, qf, bb / n - (S.dach ? 0.2 : 1.5 * z()), tt / m2 - 0.3, drehung, d < 420);
          }
        } else if (z() < (d > 1500 ? 0.75 : 0.95)) setzeHaus(mr, mf, bb * (0.75 + 0.25 * z()), tt * (0.75 + 0.25 * z()), drehung, false);
        /* Laternen an den Ecken naher Blöcke, weiter weg nur noch Lichtpunkte */
        if (d < 380) { [[-1, -1], [1, 1]].forEach(function (e) { var lx = mr + e[0] * (bb / 2 + 3.4) * cw - e[1] * (tt / 2 + 3.4) * sw, lf2 = mf + e[0] * (bb / 2 + 3.4) * sw + e[1] * (tt / 2 + 3.4) * cw; laterne(h, lx, lf2, hoehe(lx, lf2), 8.5); }); }
        else if (d < 2600 && z() < 0.7) h.licht(mr + bb / 2 + 4, mf + tt / 2 + 4, 9 + hoehe(mr, mf), WARM, 3.0, false, 0.8);
        if (d < 520 && z() < 0.75) { var tr = mr + (bb / 2 + 3.2) * cw, tf = mf + (bb / 2 + 3.2) * sw; if (deckel(tr, tf, 4, sonne, h.auge) > 12) baum(h, tr, tf, hoehe(tr, tf), 7 + 5 * z(), c.palmen ? "palme" : "laub", null, z() * 99); }
      }
      /* Lichterband der fernen Stadt */
      for (i = 0; i < 260; i++) { var la = (z() * 2 - 1) * 88, ld = (D ? D + 5 : 500) + z() * 30; if (D) { var lp = ortBei(la, ld / Math.max(0.2, Math.cos(la * GRAD))); if (land(lp[0], lp[1] + 6) && Math.abs(lp[0]) < rMax) h.licht(lp[0], lp[1], 5, z() < 0.8 ? WARM : KALT, 2.6, false, 0.9); } }

      if (D) {
        /* eigenes Ufer: Promenade mit Kaimauer, Geländer, Laternen; dahinter Rasen, Straße und eine Häuserzeile */
        var kai = bau.mat("stein", f255([150, 146, 138]));
        K.rechteck(0, -1, 900, 18.4, 0, PLATTEN); K.rechteck(0, -17, 900, 14, 0, RASEN); K.rechteck(0, -31, 900, 3.2, 0, GEHWEG);
        K.rechteck(0, -40, 900, 15, 0, ASPHALT); K.linie(-450, -40, 450, -40, 0.25, [0.8, 0.78, 0.7], [4, 6]); K.rechteck(0, -51, 900, 7, 0, GEHWEG);
        for (i = -9; i < 9; i++) bau.kasten(i * 50 + 25, kante + 0.7, 50.05, 1.6, -3.4, 0.06, 0, kai, bau.mat("stein", f255([176, 172, 164])), 3 + i);
        if (c.gelaender !== false) gelaender(h, -300, kante - 0.5, 300, kante - 0.5, 0.05, 1.08);
        for (i = -7; i <= 7; i++) { if (i !== 0) laterne(h, i * 24 + 6, kante - 1.6, 0, 5.2); laterne(h, i * 30 + 15, -33, 0, 8.5); }
        for (i = -9; i <= 9; i++) if (Math.abs(i) > 0) baum(h, i * 17 + (z() - 0.5) * 5, -13 - 9 * z(), 0, 8 + 5 * z(), c.palmen ? "palme" : "laub", null, i + 40);
        [-1, 1].forEach(function (s) { [0, 1].forEach(function (k) { var br0 = s * (11 + k * 9), bf = 3.5; bau.kasten(br0, bf, 2.0, 0.5, 0.42, 0.5, 0, bau.mat("holz", [0.45, 0.32, 0.22]), bau.mat("holz", [0.45, 0.32, 0.22]), 1); bau.kasten(br0, bf - 0.28, 2.0, 0.07, 0.5, 0.95, 0, bau.mat("holz", [0.45, 0.32, 0.22]), null, 2); [-0.8, 0.8].forEach(function (q) { bau.kasten(br0 + q, bf, 0.07, 0.45, 0, 0.42, 0, bau.mat("metall", [0.1, 0.1, 0.1]), null, 3); }); }); });
        var rz = W.zufall(saat + 77), x = -330;
        while (x < 330) {
          var hb = 15 + rz() * 14, hh = (c.rueckenHoch || [20, 34])[0] + rz() * ((c.rueckenHoch || [20, 34])[1] - (c.rueckenHoch || [20, 34])[0]);
          gebaeude(h, { r: x + hb / 2, f: -66, b: hb - 0.3, t: 22, hoch: hh, typ: "loch", farbe: hell(wahl(rz, c.rueckenFarben || S.farben), 0.85 + 0.25 * rz()), wand: wahl(rz, c.rueckenWand || S.wand), dach: c.rueckenDach === undefined ? S.dach : c.rueckenDach, dachFarbe: S.dachFarbe, nah: true, tank: rz() < S.tank * 3, laden: rz() < 0.7, saat: rz() * 97, licht: 0.42 });
          x += hb;
        }
        K.rechteck(0, -66, 900, 23, 0, GEHWEG);
        for (x = -330; x < 330; x += 34 + rz() * 20) gebaeude(h, { r: x, f: -104 - rz() * 14, b: 24 + rz() * 14, t: 22, hoch: (c.rueckenHoch || [20, 34])[1] * (0.9 + 0.7 * rz()), typ: rz() < 0.3 ? "band" : "loch", farbe: hell(wahl(rz, c.rueckenFarben || S.farben), 0.9), wand: wahl(rz, c.rueckenWand || S.wand), saat: rz() * 97, tank: rz() < S.tank * 3, licht: 0.4 });
        /* Kaimauer gegenüber */
        for (i = -30; i < 30; i++) { var ur = i * 80 + 40, uf = D + (c.uferForm ? c.uferForm(ur) : 0); if (Math.abs(ur) < rMax + 200 && land(ur, uf + 2)) bau.kasten(ur, uf + 1, 80.2, 5, -3.4, 1.0, 0, kai, bau.mat("stein", f255([96, 94, 90])), 9); }
        zuschauer(h, sonne, null, kante);
      } else {
        /* Platz: Pflaster, Rasenstücke, Bäume ringsum, Laternen */
        K.kreis(0, 0, platz + 6, PLATTEN); K.kreis(0, -platz * 0.45, platz * 0.3, RASEN); K.kreis(-platz * 0.5, platz * 0.2, platz * 0.2, RASEN); K.kreis(platz * 0.5, platz * 0.2, platz * 0.2, RASEN);
        for (i = 0; i < 26; i++) { var ba = 360 * i / 26 + 4 * z(), bp = ortBei(ba, platz * (0.8 + 0.14 * z())); if (Math.abs(((ba + 180) % 360) - 180) > (sonne < 25 ? 22 : 9)) baum(h, bp[0], bp[1], 0, 9 + 6 * z(), c.palmen ? "palme" : (c.nadel ? "nadel" : "laub"), null, i + 3); }
        for (i = 0; i < 10; i++) { var lq = ortBei(360 * i / 10 + 18, platz * 0.55); laterne(h, lq[0], lq[1], 0, 6); }
        zuschauer(h, sonne);
      }
      if (c.extra) c.extra(h, c, { hoehe: hoehe, land: land, setzeHaus: setzeHaus, D: D });
    }
    return { auge: 1.7, hoehe: hoehe, farbe: farbe, baue: baue, karte: { groesse: 1000, mitte: [0, D ? 120 : 0] }, wasser: D ? wz : (c.wasserZ === undefined ? null : c.wasserZ), boden: "stein", stadt: true, sicht: c.sicht || 16000,
      schattenNah: 70, schattenFern: 1500, rMax: 70000, welle: c.welle || 1, schnee: c.schnee };
  }

  /* Fernes Gebirge für Städte und Seen: add. Höhe über dem Flachland */
  function fernBerge(o) {
    return function (r, f) {
      var d = Math.sqrt(r * r + f * f), az = azVon(r, f);
      if (d < o.ab) return 0;
      var huelle = (o.huelle ? o.huelle(az) : 1) * glatt(o.ab, o.ab + o.rampe, d);
      return huelle * o.hoch * ((o.zackig ? grat(r / o.gr + o.saat, f / o.gr, 7) : fbm(r / o.gr + o.saat, f / o.gr, 6)) * 1.15 - 0.1);
    };
  }

  var STADT = {
    /* New York von Brooklyn: links Lower Manhattan, vorn der East River, rechts die Hängebrücke, dahinter Midtown */
    newyork: function () {
      return { stil: "us", wasser: 560, hoch: 300, kern: -26, kernBreite: 30, kernAb: 560, kernBis: 1500, kern2: 34, kern2Breite: 22, tanks: 0.3, glas: 0.6, tiefe: 2600, breite: 2600,
        rueckenFarben: ZIEGEL.concat([STEIN[3]]), rueckenWand: ["ziegel"], rueckenDach: null, rueckenHoch: [22, 36],
        uferForm: function (r) { return r < -1500 ? 1e6 : (r > 500 ? 0 : 0); },
        frei: function (r, f) { return r > 80 && r < 260 && f < 900; },
        extra: function (h, c, q) {
          var bau = h.bau;
          /* schlanker Glasturm, nach oben verjüngt, mit Nadel (höchstes Haus) */
          var p = ortBei(-22, 1150), gl = bau.mat("glas", f255([120, 150, 178]), { p1: 1.5, p2: 4.2, tint: 0.9, licht: 0.2 });
          bau.kasten(p[0], p[1], 62, 62, 0, 56, 0.5, gl, null, 3); bau.stumpf(p[0], p[1], 62, 62, 44, 44, 56, 415, 0.5, gl, bau.mat("flachdach", [0.3, 0.3, 0.32]), 4, { v0: 56, H: 415 });
          bau.zylinder(p[0], p[1], 3, 0.3, 415, 540, 8, bau.mat("metall", [0.75, 0.76, 0.78]), 5); h.licht(p[0], p[1], 540, ROT, 6, true, 1.2); h.licht(p[0], p[1], 430, KALT, 9, false, 1);
          /* Steinturm mit grüner Pyramide, runder Glasturm, Scheibe mit Schrägdach */
          p = ortBei(-15, 900); gebaeude(h, { r: p[0], f: p[1], b: 46, t: 40, hoch: 205, w: 0.5, typ: "stein", farbe: STEIN[0], wand: "quader", stufen: 3, dach: "pyramide", dachFarbe: KUPFER, saat: 11, spitze: 18 });
          p = ortBei(-31, 980); gebaeude(h, { r: p[0], f: p[1], b: 56, t: 48, hoch: 262, w: 0.5, typ: "glas", farbe: GLAS[5], dach: "schraeg", saat: 12 });
          p = ortBei(-9.5, 820); bau.zylinder(p[0], p[1], 21, 21, 0, 190, 28, bau.mat("glas", GLAS[6], { p1: 1.6, p2: 3.9, tint: 0.7 }), 13, { deckel: bau.mat("flachdach", [0.34, 0.35, 0.37]) });
          p = ortBei(-41, 1180); gebaeude(h, { r: p[0], f: p[1], b: 50, t: 50, hoch: 240, w: 0.5, typ: "glas", farbe: GLAS[1], dach: "krone", saat: 14 });
          /* Midtown weit hinten: Stufenturm mit Nadel, Turm mit silberner Bogenspitze, sehr schlanker Turm */
          p = ortBei(31, 5200); gebaeude(h, { r: p[0], f: p[1], b: 110, t: 70, hoch: 320, typ: "stein", farbe: STEIN[1], wand: "quader", stufen: 4, spitze: 62, saat: 21 });
          p = ortBei(38, 5600); gebaeude(h, { r: p[0], f: p[1], b: 60, t: 60, hoch: 250, typ: "stein", farbe: f255([170, 174, 178]), wand: "quader", stufen: 2, saat: 22 });
          [0, 1, 2, 3, 4].forEach(function (k) { bau.kuppel(p[0], p[1], 21 - k * 3.6, 250 + k * 11, 15, 12, bau.mat("metall", [0.74, 0.76, 0.78]), 23 + k); }); bau.zylinder(p[0], p[1], 2.4, 0.2, 300, 348, 6, bau.mat("metall", [0.74, 0.76, 0.78]), 29); h.licht(p[0], p[1], 300, KALT, 14, false, 1);
          p = ortBei(25, 6000); gebaeude(h, { r: p[0], f: p[1], b: 30, t: 30, hoch: 426, typ: "loch", farbe: f255([200, 204, 206]), wand: "beton", saat: 24 });
          for (var i = 0; i < 90; i++) { var a = 12 + 54 * h.z(), d = 3800 + 3000 * h.z(), pp = ortBei(a, d), hh = 60 + 220 * Math.pow(h.z(), 2) * buckel(a, 33, 30); gebaeude(h, { r: pp[0], f: pp[1], b: 50 + 40 * h.z(), t: 50, hoch: hh, typ: hh > 120 && h.z() < 0.6 ? "glas" : "band", farbe: h.z() < 0.5 ? wahl(h.z, GLAS) : wahl(h.z, STEIN), wand: "beton", saat: h.z() * 97 }); }
          /* die Brücke */
          haengebruecke(h, [215, -330], [150, 1020], { t1: 0.33, t2: 0.66, deck: 41, turm: 84, breit: 26, faecher: true });
          /* Frachter auf dem Fluss */
          schiff(h, -150, 330, 70, 0.15);
        } };
    }
  };

  /* Schiff: Rumpf, Aufbau, Lichter */
  function schiff(h, r, f, lang, w) {
    var bau = h.bau, c = Math.cos(w), s = Math.sin(w), rumpf = bau.mat("glatt", [0.16, 0.18, 0.22]);
    bau.stumpf(r, f, lang * 0.94, lang * 0.13, lang, lang * 0.15, -2.5, 3.2, w, rumpf, bau.mat("glatt", [0.42, 0.25, 0.2]), 1);
    bau.kasten(r - c * lang * 0.36, f - s * lang * 0.36, lang * 0.14, lang * 0.12, 3.2, 3.2 + lang * 0.15, w, bau.mat("band", [0.9, 0.9, 0.88], { p1: 2, p2: 2.6, licht: 0.8 }), bau.mat("glatt", [0.8, 0.8, 0.8]), 2);
    bau.zylinder(r - c * lang * 0.4, f - s * lang * 0.4, lang * 0.02, lang * 0.018, 3.2 + lang * 0.15, 3.2 + lang * 0.22, 8, bau.mat("glatt", [0.7, 0.2, 0.16]), 3);
    var zz = W.zufall(Math.round(lang * 7)), i, j;
    for (i = 0; i < 7; i++) for (j = 0; j < 2 + Math.floor(zz() * 2); j++) bau.kasten(r + c * lang * (-0.22 + i * 0.09), f + s * lang * (-0.22 + i * 0.09), lang * 0.085, lang * 0.11, 3.2 + j * 2.6, 3.2 + j * 2.6 + 2.5, w, bau.mat("glatt", wahl(zz, [[0.55, 0.2, 0.16], [0.16, 0.3, 0.45], [0.2, 0.4, 0.3], [0.6, 0.5, 0.2], [0.5, 0.5, 0.52]])), null, i * 3 + j);
    h.licht(r - c * lang * 0.36, f - s * lang * 0.36, 3.2 + lang * 0.17, KALT, 3, false, 1); h.licht(r + c * lang * 0.48, f + s * lang * 0.48, 5, [0.3, 1, 0.4], 2, false, 0.8);
  }

  /* ---------------------------------------------------------------------
     Weitere Bausteine für Wahrzeichen
     --------------------------------------------------------------------- */
  /* Turm aus dem Baukasten an der Stelle (Richtung az in Grad, Entfernung d) */
  function turmBei(h, az, d, o) { var p = ortBei(az, d); o.r = p[0]; o.f = p[1]; if (o.w === undefined) o.w = -az * GRAD; return gebaeude(h, o); }
  /* Steinbrücke mit Pfeilern über das Wasser, von A nach B */
  function steinbruecke(h, A, Bq, o) {
    o = o || {};
    var bau = h.bau, st = bau.mat("stein", o.farbe || STEIN[0]), dx = Bq[0] - A[0], dy = Bq[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), w = Math.atan2(dy, dx), n = o.boegen || 5, i, zd = o.deck || 8, br = o.breit || 14;
    for (i = 0; i < n; i++) { var t = (i + 0.5) / n; bau.kasten(A[0] + dx * t, A[1] + dy * t, L / n + 0.05, br, zd - 1.6, zd, w, st, bau.mat("glatt", GEHWEG), i, { boden: true }); }
    for (i = 0; i <= n; i++) {
      var tp = i / n, pr = A[0] + dx * tp, pf = A[1] + dy * tp; bau.kasten(pr, pf, 3.2, br + 1.5, -4, zd - 1.6, w, st, st, 10 + i);
      if (i < n) bau.kurve(function (u) { var tt = (i + u) / n; return [A[0] + dx * tt, A[1] + dy * tt, zd - 2.4 - (zd - 2.0) * Math.pow(2 * u - 1, 4) * 0.8]; }, 10, 1.6, st, 20 + i);
      [-1, 1].forEach(function (k) { h.licht(pr - dy / L * k * br * 0.5, pf + dx / L * k * br * 0.5, zd + 3.5, WARM, 2.4, false, 1); });
    }
    if (o.stahl) [-1, 1].forEach(function (k) {                                   // Fachwerk mit Bögen (Fußgängersteg)
      var m = bau.mat("metall", [0.30, 0.36, 0.34]), q = k * br * 0.5, nx = -dy / L, ny = dx / L, j;
      for (i = 0; i < n; i++) for (j = 0; j < 10; j++) {
        var u0 = j / 10, u1 = (j + 1) / 10, t0 = (i + u0) / n, t1 = (i + u1) / n, h0 = zd + 7 * Math.sin(Math.PI * u0) + 0.8, h1 = zd + 7 * Math.sin(Math.PI * u1) + 0.8;
        var P0 = [A[0] + dx * t0 + nx * q, A[1] + dy * t0 + ny * q], P1 = [A[0] + dx * t1 + nx * q, A[1] + dy * t1 + ny * q];
        bau.rohr([P0[0], P0[1], h0], [P1[0], P1[1], h1], 0.3, m, 1); bau.rohr([P0[0], P0[1], zd], [P0[0], P0[1], h0], 0.14, m, 2); bau.rohr([P0[0], P0[1], zd], [P1[0], P1[1], h1], 0.12, m, 3);
      }
    });
  }
  /* Segelschalen (Sydney): Kugelausschnitte auf einem Sockel */
  function schalenbau(h, r, f, w, g) {
    var bau = h.bau, ws = bau.mat("metall", [0.93, 0.92, 0.88]), sockel = bau.mat("stein", f255([170, 150, 132])), c = Math.cos(w), s = Math.sin(w);
    bau.kasten(r, f, g * 5.2, g * 3.0, -2, g * 0.28, w, sockel, sockel, 1);
    function schale(mx, my, rad, hoch, sinn) {
      var n = 9, i, j, basis = bau.nv, cx = r + mx * c - my * s, cy = f + mx * s + my * c;
      for (j = 0; j <= n; j++) for (i = 0; i <= n; i++) {
        var th = (j / n) * 1.45, ph = (i / n - 0.5) * 1.5 * (1 - 0.92 * j / n), x = -sinn * Math.cos(th) * Math.cos(ph) * rad * 0.9 + sinn * rad * 0.55, y = Math.sin(ph) * Math.cos(th) * rad * 0.55, zz = Math.sin(th) * hoch;
        var nx = -sinn * Math.cos(th) * Math.cos(ph), ny = Math.sin(ph) * Math.cos(th), nz = Math.sin(th) * 0.8;
        bau._v(cx + x * c - y * s, cy + x * s + y * c, g * 0.28 + zz, nx * c - ny * s, nx * s + ny * c, nz, i, j, 1, 1, ws, 3);
      }
      for (j = 0; j < n; j++) for (i = 0; i < n; i++) { var q = basis + j * (n + 1) + i; bau.ix.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1); }
      bau._profil([[cx - rad * 0.5, cy, g * 0.28 + hoch], [cx + rad * 0.5, cy, g * 0.28 + hoch]]);
    }
    [[-1.5, 0.75, 1.0], [-1.5, -0.75, 0.86]].forEach(function (reihe) {
      [[0, 1.35, 1.9], [1.0, 1.15, 1.55], [1.9, 0.9, 1.15], [-1.1, 1.0, 1.25]].forEach(function (q, i) { schale((reihe[0] + q[0]) * g, reihe[1] * g, q[1] * g * reihe[2], q[2] * g * reihe[2], i === 3 ? -1 : 1); });
    });
    h.licht(r, f, g * 1.2, [1, 0.95, 0.85], g * 0.6, false, 0.9);
  }
  /* Segelboot */
  function segelboot(h, r, f, g, w) {
    var bau = h.bau, c = Math.cos(w), s = Math.sin(w), ws = bau.mat("tuch", [0.93, 0.92, 0.88]);
    bau.stumpf(r, f, g * 0.8, g * 0.2, g, g * 0.28, -0.3, g * 0.09, w, bau.mat("glatt", [0.9, 0.9, 0.88]), bau.mat("holz", [0.5, 0.36, 0.24]), 1);
    bau.rohr([r, f, 0], [r, f, g * 1.35], g * 0.012, bau.mat("metall", [0.7, 0.7, 0.7]), 2);
    bau.viereck([r - c * g * 0.02, f - s * g * 0.02, g * 0.16], [r - c * g * 0.5, f - s * g * 0.5, g * 0.18], [r, f, g * 1.3], [r, f, g * 1.3], ws, 3);
    bau.viereck([r + c * g * 0.03, f + s * g * 0.03, g * 0.14], [r + c * g * 0.46, f + s * g * 0.46, g * 0.1], [r, f, g * 1.15], [r, f, g * 1.15], ws, 4);
  }
  /* Häuser über das Gelände gestreut (Dorf, Vorort). o: { az0, az1, d0, d1, n, farben, dach, dachFarbe, hoch: [a, b], wasserZ, licht } */
  function dorf(h, hoehe, sonne, o) {
    var z = h.z, i;
    for (i = 0; i < o.n; i++) {
      var az = o.az0 + (o.az1 - o.az0) * z(), d = o.d0 + (o.d1 - o.d0) * Math.pow(z(), o.dicht || 1), p = ortBei(az, d), z0 = hoehe(p[0], p[1]);
      if (o.wasserZ !== undefined && z0 < o.wasserZ + 0.6) continue;
      if (o.steilMax && Math.abs(hoehe(p[0] + 8, p[1]) - z0) + Math.abs(hoehe(p[0], p[1] + 8) - z0) > o.steilMax) continue;
      var hh = o.hoch ? o.hoch[0] + (o.hoch[1] - o.hoch[0]) * z() : 4.5 + 4.5 * z(), dk = deckel(p[0], p[1], 8, sonne, h.auge) - z0;
      if (hh > dk) continue;
      gebaeude(h, { r: p[0], f: p[1], b: (o.gross || 1) * (8 + 7 * z()), t: (o.gross || 1) * (6.5 + 4 * z()), hoch: hh + 1.5, z0: z0 - 1.5, w: o.w === undefined ? z() * Math.PI : o.w + (z() - 0.5) * 0.4, typ: "loch", farbe: hell(wahl(z, o.farben || WEISS), 0.86 + 0.22 * z()), wand: o.wand || "putz",
        dach: o.dach === undefined ? "sattel" : o.dach, dachFarbe: o.dachFarbe ? hell(o.dachFarbe, 0.82 + 0.34 * z()) : null, nah: d < 300, saat: z() * 97, licht: 0.45 });
      if (z() < (o.licht === undefined ? 0.5 : o.licht)) h.licht(p[0], p[1], z0 + 4, WARM, 2.6, false, 0.85);
    }
  }
  /* Bäume über das Gelände gestreut */
  function hain(h, hoehe, sonne, o) {
    var z = h.z, i;
    for (i = 0; i < o.n; i++) {
      var az = o.az0 + (o.az1 - o.az0) * z(), d = o.d0 + (o.d1 - o.d0) * Math.pow(z(), o.dicht || 1.4), p = ortBei(az, d), z0 = hoehe(p[0], p[1]);
      if (o.wasserZ !== undefined && z0 < o.wasserZ + 0.5) continue;
      var hh = o.hoch[0] + (o.hoch[1] - o.hoch[0]) * z();
      if (hh > deckel(p[0], p[1], 4, sonne, h.auge) - z0) continue;
      baum(h, p[0], p[1], z0 - 0.3, hh, typeof o.art === "function" ? o.art(z) : o.art, o.farbe, z() * 999);
    }
  }
  /* Auto am Straßenrand */
  function auto(h, r, f, z0, w, saat) {
    var bau = h.bau, z = W.zufall(Math.round(saat * 517) + 3), lack = bau.mat("metall", wahl(z, [[0.75, 0.75, 0.76], [0.12, 0.12, 0.13], [0.9, 0.9, 0.9], [0.5, 0.1, 0.08], [0.14, 0.22, 0.36], [0.35, 0.36, 0.38], [0.20, 0.26, 0.22]]));
    var glas = bau.mat("metall", [0.10, 0.13, 0.16]), reifen = bau.mat("glatt", [0.05, 0.05, 0.055]), c = Math.cos(w), s = Math.sin(w), lang = 4.3 + 0.6 * z();
    bau.stumpf(r, f, lang, 1.8, lang * 0.97, 1.74, z0 + 0.28, z0 + 0.82, w, lack, lack, saat, { boden: true });
    bau.stumpf(r - c * 0.15, f - s * 0.15, lang * 0.58, 1.7, lang * 0.4, 1.5, z0 + 0.82, z0 + 1.42, w, glas, lack, saat + 1);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) { var x = e[0] * lang * 0.31, y = e[1] * 0.86; bau.zylinder(r + x * c - y * s, f + x * s + y * c, 0.33, 0.33, z0, z0 + 0.66, 8, reifen, 3); });
  }

  /* ---------------------------------------------------------------------
     Städte mit eigenem Gesicht
     --------------------------------------------------------------------- */
  var GLASM = function (bau, f, o) { return bau.mat("glas", f, { p1: (o && o.p1) || 1.5, p2: 3.9, tint: (o && o.tint) || 0.7, licht: 0.22 }); };
  STADT.frankfurt = function () {
    return { stil: "eu", wasser: 250, hoch: 190, kern: 30, kernBreite: 30, kernAb: 420, kernBis: 1700, glas: 0.75, tiefe: 2400, breite: 2600,
      gelaende: fernBerge({ ab: 7000, rampe: 6000, hoch: 520, gr: 5200, saat: 3, huelle: function (az) { return 0.3 + 0.7 * buckel(az, 30, 80); } }),
      gelaendeFarbe: function (r, f, z) { return z > 40 ? { f: [0.22, 0.30, 0.18], wald: 1 } : null; },
      extra: function (h, c, q) {
        var bau = h.bau, p;
        /* heller Stufenturm mit seitlichem Mast */
        p = ortBei(21, 880); gebaeude(h, { r: p[0], f: p[1], b: 60, t: 56, hoch: 258, w: 0.4, typ: "band", farbe: f255([206, 204, 196]), wand: "beton", stufen: 2, saat: 31 });
        bau.zylinder(p[0] + 14, p[1], 1.6, 0.3, 258, 300, 6, bau.mat("glatt", [0.86, 0.86, 0.84]), 1); h.licht(p[0] + 14, p[1], 300, ROT, 5, true, 1.2);
        /* Bleistift mit Pyramide */
        p = ortBei(46, 1900); gebaeude(h, { r: p[0], f: p[1], b: 41, t: 41, hoch: 222, w: 0.2, typ: "stein", farbe: f255([156, 108, 92]), wand: "quader", stufen: 1, dach: "pyramide", dachFarbe: f255([134, 94, 82]), saat: 32 }); h.licht(p[0], p[1], 262, ROT, 5, true, 1.1);
        /* runder Glasturm mit rot-weißem Mast, daneben Glasscheibe */
        p = ortBei(26.2, 800); bau.zylinder(p[0], p[1], 19, 19, 0, 200, 30, GLASM(bau, f255([88, 112, 138])), 33, { deckel: bau.mat("flachdach", [0.34, 0.35, 0.37]) });
        bau.zylinder(p[0], p[1], 1.2, 0.3, 200, 240, 6, bau.mat("glatt", [0.86, 0.3, 0.26]), 2); h.licht(p[0], p[1], 240, ROT, 5, true, 1.2);
        gebaeude(h, { r: p[0] - 26, f: p[1] + 8, b: 24, t: 30, hoch: 170, w: 0.2, typ: "glas", farbe: f255([116, 134, 152]), saat: 34 });
        /* Zwillingstürme mit Schrägdach */
        [[31.6, 1], [33.4, -1]].forEach(function (e, i) { var t = ortBei(e[0], 1000); gebaeude(h, { r: t[0], f: t[1], b: 30, t: 30, hoch: 150, w: 0.5 + (i ? Math.PI : 0), typ: "glas", farbe: f255([96 + i * 8, 118 + i * 8, 140 + i * 8]), dach: "schraeg", saat: 35 + i }); });
        /* runder Turm mit Kranz */
        p = ortBei(38.5, 1300); bau.zylinder(p[0], p[1], 22, 22, 0, 200, 30, bau.mat("band", f255([182, 184, 186]), { p1: 1.8, p2: 3.7, wand: "beton", licht: 0.25 }), 37);
        bau.zylinder(p[0], p[1], 22, 31, 200, 208, 30, bau.mat("metall", [0.74, 0.75, 0.76]), 38, { deckel: bau.mat("flachdach", [0.4, 0.4, 0.4]) });
        turmBei(h, 15.2, 700, { b: 36, t: 36, hoch: 115, typ: "stein", farbe: f255([172, 120, 96]), wand: "quader", saat: 39 });
        turmBei(h, 8.0, 760, { b: 40, t: 34, hoch: 148, typ: "glas", farbe: f255([112, 132, 152]), saat: 40 });
        /* Dom aus rotem Sandstein, Kuppel der Paulskirche */
        p = ortBei(-13, 430); kirche(h, { r: p[0], f: p[1], w: -0.3, hoch: 66, breit: 14, farbe: f255([150, 86, 70]), helm: 30, helmFarbe: f255([120, 70, 60]), dachFarbe: SCHIEFER, schiff: 44, saat: 41 });
        p = ortBei(-23, 520); bau.zylinder(p[0], p[1], 18, 18, 0, 22, 24, bau.mat("loch", f255([186, 110, 90]), { p1: 4.7, p2: 11, wand: "quader", licht: 0.4 }), 42); bau.kuppel(p[0], p[1], 18, 22, 8, 24, bau.mat("metall", KUPFER), 43);
        /* zwei verdrehte Scheiben weit links, Fernsehturm weit hinten */
        p = ortBei(-57, 1700); bau.stumpf(p[0], p[1], 60, 22, 54, 20, 0, 185, 0.3, GLASM(bau, f255([108, 132, 150])), bau.mat("flachdach", [0.3, 0.3, 0.3]), 44, { vr: 10 }); bau.stumpf(p[0] + 8, p[1] + 26, 54, 20, 60, 22, 0, 165, 0.42, GLASM(bau, f255([84, 104, 126])), bau.mat("flachdach", [0.3, 0.3, 0.3]), 45, { vr: -10 });
        p = ortBei(-64, 5200); fernsehturm(h, p[0], p[1], q.hoehe(p[0], p[1]), 337, { korb: 0.66 });
        steinbruecke(h, [-235, 4], [-205, 254], { boegen: 3, deck: 8.5, breit: 6, stahl: true, farbe: f255([150, 142, 130]) });
        steinbruecke(h, [420, 4], [440, 254], { boegen: 5, deck: 9, breit: 18, farbe: f255([170, 110, 92]) });
        schiff(h, -90, 150, 60, 0.03);
      } };
  };
  STADT.stuttgart = function () {
    var kessel = function (r, f) { var d = Math.sqrt(r * r + f * f), az = azVon(r, f); return glatt(650, 2600, d) * (190 + 90 * fbm(r / 900 + 5, f / 900, 4)) * (1 - 0.5 * buckel(az, 0, 12)) + glatt(2600, 5000, d) * 60 * fbm(r / 1500, f / 1500, 4); };
    return { stil: "eu", hoch: 66, kern: -40, kernBreite: 40, tiefe: 1500, breite: 1500, platz: 80,
      gelaende: kessel,
      gelaendeFarbe: function (r, f, z) { if (z < 25) return null; var t = fbm(r / 260 + 9, f / 260, 3); return t > 0.52 ? { f: [0.20, 0.30, 0.16], wald: 1 } : { f: [0.42, 0.50, 0.24], acker: 0.5 }; },
      extra: function (h, c, q) {
        var bau = h.bau, p;
        p = ortBei(36, 2500); fernsehturm(h, p[0], p[1], q.hoehe(p[0], p[1]), 217, { korb: 0.68 });
        p = ortBei(-22, 380); kirche(h, { r: p[0], f: p[1], w: 0.4, hoch: 52, breit: 10, farbe: f255([176, 150, 120]), helm: 9, helmFarbe: SCHIEFER, schiff: 40, saat: 51 }); bau.kasten(p[0] - 54, p[1] - 22, 9, 9, 0, 40, 0.4, bau.mat("stein", f255([176, 150, 120])), null, 52); bau.stumpf(p[0] - 54, p[1] - 22, 9.4, 9.4, 0.1, 0.1, 40, 50, 0.4, bau.mat("metall", SCHIEFER), null, 53);
        p = ortBei(18, 620); bau.kasten(p[0], p[1], 16, 16, 0, 54, 0.2, bau.mat("stein", f255([186, 172, 150])), bau.mat("flachdach", [0.4, 0.4, 0.4]), 54); bau.kasten(p[0], p[1], 9, 9, 54, 58, 0.2, bau.mat("stein", f255([186, 172, 150])), null, 55); h.licht(p[0], p[1], 62, KALT, 6, false, 1.2);
        bau.kasten(p[0] - 80, p[1] + 10, 150, 26, 0, 17, 0.2, bau.mat("pfeiler", f255([186, 172, 150]), { p1: 6, p2: 17, wand: "quader", licht: 0.5 }), bau.mat("flachdach", [0.4, 0.4, 0.4]), 56);
        turmBei(h, -44, 520, { b: 18, t: 18, hoch: 61, typ: "band", farbe: f255([214, 208, 196]), wand: "beton", saat: 57 });
        p = ortBei(-8, 330); gebaeude(h, { r: p[0], f: p[1], b: 60, t: 34, hoch: Math.min(22, deckel(p[0], p[1], 30, 40, 1.7)), typ: "loch", farbe: STEIN[2], wand: "quader", saat: 58, laden: true });
        dorf(h, q.hoehe, 90, { az0: -180, az1: 180, d0: 1150, d1: 2500, n: h.klein ? 180 : 420, farben: WEISS.concat(STEIN), dachFarbe: DACH, hoch: [6, 11], licht: 0.6 });
        hain(h, q.hoehe, 90, { az0: -180, az1: 180, d0: 900, d1: 2300, n: 160, art: "laub", hoch: [9, 16], dicht: 1 });
      } };
  };
  STADT.muenchen = function () {
    return { stil: "eu", hoch: 40, kern: 60, kernBreite: 20, kernAb: 1200, tiefe: 1700, breite: 1700, platz: 85,
      gelaende: fernBerge({ ab: 30000, rampe: 25000, hoch: 2900, gr: 9000, saat: 8, zackig: true, huelle: function (az) { return buckel(az, -20, 110); } }), schnee: 1400,
      gelaendeFarbe: function (r, f, z) { return z > 200 ? { f: [0.45, 0.46, 0.48], fels: 1 } : null; },
      extra: function (h) {
        var bau = h.bau, p = ortBei(-18, 430), zg = bau.mat("loch", f255([158, 92, 74]), { p1: 6, p2: 16, wand: "ziegel", licht: 0 });
        [-1, 1].forEach(function (k) { var r = p[0] + k * 11, f = p[1]; bau.kasten(r, f, 13, 13, 0, 82, 0.3, zg, null, 61 + k); bau.zylinder(r, f, 6.8, 6.8, 82, 88, 8, bau.mat("stein", f255([158, 92, 74])), 62); bau.kuppel(r, f, 7.4, 88, 11, 14, bau.mat("metall", KUPFER), 63, { spitz: 1.25, bauch: 0.22 }); });
        bau.kasten(p[0] - 6, p[1] - 58, 100, 34, 0, 36, 0.3 + Math.PI / 2, zg, null, 64); bau.satteldach(p[0] - 6, p[1] - 58, 100, 34, 36, 22, 0.3 + Math.PI / 2, bau.mat("ziegeldach", f255([150, 84, 62])), bau.mat("stein", f255([158, 92, 74])), 65);
        p = ortBei(10, 300); kirche(h, { r: p[0], f: p[1], w: 1.2, hoch: Math.min(56, deckel(p[0], p[1], 6, 40, 1.7)), breit: 9, farbe: WEISS[1], helm: 16, helmFarbe: KUPFER, schiff: 46, saat: 66 });
        p = ortBei(-36, 360); kirche(h, { r: p[0], f: p[1], w: 0.2, hoch: 62, breit: 8, farbe: STEIN[0], helm: 22, helmFarbe: SCHIEFER, schiff: 0, saat: 67 }); bau.kasten(p[0] - 40, p[1], 80, 30, 0, 26, 0.2, bau.mat("pfeiler", STEIN[0], { p1: 3, p2: 5.2, wand: "quader", licht: 0.4 }), null, 68); bau.satteldach(p[0] - 40, p[1], 80, 30, 26, 10, 0.2, bau.mat("ziegeldach", SCHIEFER), bau.mat("stein", STEIN[0]), 69);
        p = ortBei(52, 4200); fernsehturm(h, p[0], p[1], 0, 291, { korb: 0.62 });
        turmBei(h, 62, 2600, { b: 40, t: 30, hoch: 146, typ: "glas", farbe: GLAS[1], saat: 70 }); turmBei(h, 66, 2900, { b: 40, t: 30, hoch: 126, typ: "glas", farbe: GLAS[3], saat: 71 });
      } };
  };
  STADT.dallas = function () {
    return { stil: "us", hoch: 270, kern: 22, kernBreite: 34, kernAb: 500, kernBis: 1500, glas: 0.9, tiefe: 2200, breite: 2200, platz: 100,
      extra: function (h) {
        var bau = h.bau, p = ortBei(-34, 760);
        fernsehturm(h, p[0], p[1], 0, 171, { korb: 0.9, kugel: true });
        p = ortBei(18, 900); gebaeude(h, { r: p[0], f: p[1], b: 60, t: 60, hoch: 281, w: 0.3, typ: "glas", farbe: f255([70, 100, 104]), dach: "schraeg", saat: 81 });
        for (var k = 0; k < 26; k++) [-30, 30].forEach(function (q) { h.licht(p[0] + q, p[1], 10 + k * 10.6, [0.3, 1, 0.5], 4, false, 1.1); });
        p = ortBei(31, 1050); gebaeude(h, { r: p[0], f: p[1], b: 54, t: 54, hoch: 240, w: 0.9, typ: "glas", farbe: f255([96, 120, 150]), stufen: 2, dach: "pyramide", dachFarbe: f255([96, 120, 150]), saat: 82 });
        p = ortBei(6.5, 1150); gebaeude(h, { r: p[0], f: p[1], b: 50, t: 50, hoch: Math.min(220, deckel(p[0], p[1], 30, 40, 1.7)), typ: "glas", farbe: GLAS[8], dach: "krone", saat: 83 });
      } };
  };
  STADT.sydney = function () {
    return { stil: "us", wasser: 720, hoch: 240, kern: -24, kernBreite: 30, kernAb: 760, kernBis: 1900, glas: 0.8, tiefe: 2400, breite: 2600, palmen: false, gelaender: true,
      rueckenFarben: WEISS.concat(ZIEGEL), rueckenDach: "sattel", rueckenHoch: [9, 16],
      uferForm: function (r) { return r > 150 && r < 420 ? -150 * Math.sin(Math.PI * (r - 150) / 270) : (r < -1900 ? 1e6 : 60 * Math.sin(r / 400)); },
      frei: function (r, f) { return r > 120 && r < 450 && f < 900; },
      extra: function (h, c, q) {
        var bau = h.bau, p;
        schalenbau(h, 285, 640, 1.2, 26);
        bogenbruecke(h, [700, -150], [640, 900], { deck: 50, bogen: 134, breit: 42 });
        p = ortBei(-30, 1500); bau.zylinder(p[0], p[1], 5, 4, 0, 250, 12, bau.mat("glatt", [0.8, 0.8, 0.78]), 91); bau.zylinder(p[0], p[1], 5, 13, 250, 262, 16, bau.mat("metall", [0.80, 0.68, 0.36]), 92); bau.zylinder(p[0], p[1], 13, 11, 262, 278, 16, bau.mat("band", [0.80, 0.68, 0.36], { p1: 2, p2: 4, licht: 0.9 }), 93, { deckel: bau.mat("glatt", [0.5, 0.5, 0.5]) }); bau.zylinder(p[0], p[1], 2, 0.2, 278, 309, 6, bau.mat("glatt", [0.85, 0.85, 0.85]), 94); h.licht(p[0], p[1], 309, ROT, 5, true, 1.2);
        segelboot(h, -120, 260, 12, 0.3); segelboot(h, 60, 420, 14, 2.5); segelboot(h, -310, 480, 11, 1.2);
        schiff(h, -420, 380, 46, 0.1);
      } };
  };
  STADT.paris = function () {
    return { stil: "eu", wasser: 150, hoch: 36, kern: 60, kernBreite: 10, kernAb: 4000, kernBis: 6000, tiefe: 2400, breite: 2400, dachFarbe: f255([112, 120, 132]), rueckenDach: "walm",
      gelaende: function (r, f) { var d = Math.sqrt((r + 3400) * (r + 3400) + (f - 1900) * (f - 1900)); return 110 * Math.exp(-d * d / (700 * 700)); },
      extra: function (h, c, q) {
        var bau = h.bau, p = ortBei(27, 1150);
        gitterturm(h, p[0], p[1], 324, 0.6);
        p = ortBei(-38, 2700); gebaeude(h, { r: p[0], f: p[1], b: 50, t: 32, hoch: 209, typ: "glas", farbe: f255([60, 62, 70]), saat: 101 });
        /* weiße Kuppelkirche auf dem Hügel */
        p = [-3400, 1900]; var z0 = q.hoehe(p[0], p[1]), ws = bau.mat("stein", f255([232, 228, 218]));
        bau.kasten(p[0], p[1], 60, 44, z0 - 4, z0 + 30, 0.4, bau.mat("loch", f255([232, 228, 218]), { p1: 8, p2: 15, wand: "quader", licht: 0.3 }), ws, 102); bau.zylinder(p[0], p[1], 9, 9, z0 + 30, z0 + 52, 14, ws, 103); bau.kuppel(p[0], p[1], 9.5, z0 + 52, 22, 14, ws, 104, { spitz: 1.5 });
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) { bau.kuppel(p[0] + e[0] * 17, p[1] + e[1] * 13, 4.5, z0 + 30, 11, 10, ws, 105, { spitz: 1.4 }); }); bau.kasten(p[0] - 34, p[1] + 26, 9, 9, z0, z0 + 70, 0.4, ws, null, 106); bau.kuppel(p[0] - 34, p[1] + 26, 4.6, z0 + 70, 12, 10, ws, 107, { spitz: 1.4 });
        /* Kuppel mit goldener Laterne, gotische Doppeltürme */
        p = ortBei(8, 520); var zl = Math.min(60, deckel(p[0], p[1], 20, 40, 1.7)); if (zl > 30) { bau.kasten(p[0], p[1], 50, 50, 0, zl * 0.5, 0.2, bau.mat("pfeiler", STEIN[2], { p1: 5, p2: zl * 0.5, wand: "quader", licht: 0.3 }), null, 108); bau.zylinder(p[0], p[1], 13, 13, zl * 0.5, zl * 0.72, 18, bau.mat("stein", STEIN[2]), 109); bau.kuppel(p[0], p[1], 13.5, zl * 0.72, zl * 0.34, 18, bau.mat("metall", [0.62, 0.56, 0.36]), 110, { spitz: 1.35 }); }
        p = ortBei(-52, 900); [-1, 1].forEach(function (k) { bau.kasten(p[0] + k * 12, p[1], 12, 12, 0, 69, 0.5, bau.mat("pfeiler", STEIN[0], { p1: 4, p2: 17, wand: "quader", licht: 0.2 }), bau.mat("flachdach", [0.4, 0.4, 0.4]), 111 + k); }); bau.kasten(p[0], p[1] + 50, 40, 100, 0, 34, 0.5, bau.mat("pfeiler", STEIN[0], { p1: 6, p2: 34, wand: "quader", licht: 0.3 }), null, 113); bau.satteldach(p[0], p[1] + 50, 100, 40, 34, 14, 0.5 + Math.PI / 2, bau.mat("metall", f255([96, 108, 110])), bau.mat("stein", STEIN[0]), 114); bau.zylinder(p[0], p[1] + 60, 1.6, 0.1, 48, 96, 6, bau.mat("metall", f255([80, 90, 92])), 115);
        steinbruecke(h, [-190, 4], [-180, 154], { boegen: 5, deck: 8, breit: 16, farbe: STEIN[2] }); steinbruecke(h, [330, 4], [345, 154], { boegen: 3, deck: 8, breit: 18, farbe: STEIN[0] });
        schiff(h, 60, 80, 34, 0.02);
      } };
  };
  STADT.zuerich = function () {
    return { stil: "eu", wasser: 520, hoch: 44, kern: 60, kernBreite: 14, kernAb: 2200, tiefe: 1900, breite: 2200, schnee: 1900,
      gelaende: function (r, f) { var d = Math.sqrt(r * r + f * f), az = azVon(r, f); return fernBerge({ ab: 26000, rampe: 22000, hoch: 3300, gr: 9000, saat: 4, zackig: true, huelle: function (a) { return buckel(a, 10, 100); } })(r, f) + glatt(1500, 5000, d) * 420 * buckel(az, 62, 40) * (0.6 + 0.6 * fbm(r / 1300, f / 1300, 4)) + glatt(1500, 5000, d) * 260 * buckel(az, -70, 45) * (0.6 + 0.6 * fbm(r / 1300 + 7, f / 1300, 4)); },
      gelaendeFarbe: function (r, f, z) { return z > 700 ? { f: [0.44, 0.45, 0.47], fels: 1 } : (z > 30 ? { f: [0.20, 0.30, 0.17], wald: 1 } : null); },
      extra: function (h) {
        var bau = h.bau, p = ortBei(-22, 620), st = bau.mat("loch", STEIN[1], { p1: 5, p2: 13, wand: "quader", licht: 0 });
        [-1, 1].forEach(function (k) { bau.kasten(p[0] + k * 8, p[1], 9, 9, 0, 50, 0.3, st, null, 121 + k); bau.zylinder(p[0] + k * 8, p[1], 4.2, 4.2, 50, 56, 8, bau.mat("stein", STEIN[1]), 122); bau.kuppel(p[0] + k * 8, p[1], 4.6, 56, 9, 10, bau.mat("metall", f255([120, 126, 122])), 123, { spitz: 1.3 }); });
        bau.kasten(p[0], p[1] + 30, 26, 50, 0, 26, 0.3, st, null, 124); bau.satteldach(p[0], p[1] + 30, 50, 26, 26, 11, 0.3 + Math.PI / 2, bau.mat("ziegeldach", DACH), bau.mat("stein", STEIN[1]), 125);
        p = ortBei(-36, 600); kirche(h, { r: p[0], f: p[1], w: 0.1, hoch: 40, breit: 7, farbe: STEIN[2], helm: 40, helmFarbe: KUPFER, schiff: 36, saat: 126 });
        p = ortBei(-47, 640); kirche(h, { r: p[0], f: p[1], w: 0.4, hoch: 40, breit: 9, farbe: WEISS[1], helm: 20, helmFarbe: SCHIEFER, schiff: 30, saat: 127 });
        steinbruecke(h, [-330, 4], [-320, 524], { boegen: 9, deck: 7, breit: 16, farbe: STEIN[1] });
        segelboot(h, 90, 240, 9, 0.6); segelboot(h, -70, 330, 10, 2.1); segelboot(h, 210, 400, 9, 4.0); schiff(h, -160, 200, 38, 0.2);
      } };
  };
  STADT.istanbul = function () {
    return { stil: "orient", wasser: 640, hoch: 34, kern: 70, kernBreite: 14, kernAb: 3000, tiefe: 2400, breite: 2600, dachFarbe: f255([176, 100, 72]),
      gelaende: function (r, f) { return f > 700 ? 70 * glatt(700, 1500, f) * (0.5 + 0.9 * fbm(r / 800 + 3, f / 800, 4)) : 0; },
      extra: function (h, c, q) {
        var p = ortBei(-20, 1150); moschee(h, p[0], p[1] , 30, 4, f255([206, 196, 180]), 0.3); 
        p = ortBei(-36, 1250); moschee(h, p[0], p[1], 26, 6, f255([196, 190, 180]), 0.5);
        p = ortBei(-52, 1500); moschee(h, p[0], p[1], 22, 2, WEISS[1], 0.2); p = ortBei(14, 1700); moschee(h, p[0], p[1], 20, 2, WEISS[0], 0.7);
        p = ortBei(33, 900); var z0 = q.hoehe(p[0], p[1]); h.bau.zylinder(p[0], p[1], 8.5, 8, z0 - 3, z0 + 50, 16, h.bau.mat("loch", STEIN[1], { p1: 3.3, p2: 12, wand: "quader", licht: 0.5 }), 131); h.bau.zylinder(p[0], p[1], 9.4, 9.4, z0 + 50, z0 + 52, 16, h.bau.mat("stein", STEIN[1]), 132); h.bau.zylinder(p[0], p[1], 8.6, 0.1, z0 + 52, z0 + 68, 16, h.bau.mat("metall", f255([92, 98, 108])), 133);
        haengebruecke(h, [1500, -300], [1250, 1300], { t1: 0.2, t2: 0.8, deck: 64, turm: 165, breit: 34, stahlturm: true, stahl: [0.55, 0.56, 0.58] });
        schiff(h, -200, 300, 50, 0.1); schiff(h, 220, 420, 36, 3.0); segelboot(h, 40, 180, 9, 1);
      } };
  };
  STADT.reykjavik = function () {
    return { stil: "eu", wasser: 2600, hoch: 22, kern: 60, kernBreite: 10, kernAb: 9000, tiefe: 900, breite: 3000, schnee: 520, sicht: 40000,
      rueckenFarben: BUNT, rueckenDach: "sattel", rueckenHoch: [7, 12], dachFarbe: f255([150, 60, 52]),
      gelaende: function (r, f) { var d = Math.sqrt(r * r + (f - 9000) * (f - 9000)); return f > 3200 ? 880 * glatt(3200, 6500, f) * (1 - glatt(5200, 9500, Math.abs(r - 1500))) * (0.75 + 0.3 * grat(r / 2500, f / 2500, 5)) * (1 - 0.6 * buckel(azVon(r, f), 0, 10)) : 0; },
      gelaendeFarbe: function (r, f, z) { return z > 20 ? { f: [0.30, 0.30, 0.27], fels: 0.8 } : (f > 2600 ? { f: [0.30, 0.36, 0.22] } : null); },
      extra: function (h, c, q) {
        var bau = h.bau, p = ortBei(-128, 330), bt = bau.mat("glatt", [0.80, 0.80, 0.78]), i;
        for (i = 0; i < 9; i++) { var g = 1 - i / 9; [-1, 1].forEach(function (k) { if (i > 0) bau.kasten(p[0] + k * (3 + i * 3.2), p[1], 3.2, 9, 0, 10 + 62 * g * g, 0.5, bt, bt, 141 + i); }); }
        bau.kasten(p[0], p[1], 6, 9, 0, 66, 0.5, bt, bt, 150); bau.stumpf(p[0], p[1], 6, 9, 0.1, 0.1, 66, 75, 0.5, bt, null, 151);
        bau.kasten(p[0], p[1] - 40, 22, 60, 0, 26, 0.5, bt, bt, 152); h.licht(p[0], p[1], 60, WARM, 8, false, 1);
        dorf(h, q.hoehe, 90, { az0: -80, az1: 80, d0: 2650, d1: 3200, n: 90, farben: BUNT, dachFarbe: f255([150, 60, 52]), wasserZ: -1 });
        segelboot(h, 150, 300, 10, 0.4); schiff(h, -300, 900, 80, 0.2);
      } };
  };
  STADT.madrid = function () {
    return { stil: "mittelmeer", hoch: 110, kern: -30, kernBreite: 30, kernAb: 500, kernBis: 1300, glas: 0.3, tiefe: 1900, breite: 1900, platz: 90,
      gelaende: fernBerge({ ab: 22000, rampe: 20000, hoch: 1500, gr: 8000, saat: 6, zackig: true, huelle: function (az) { return buckel(az, 40, 90); } }),
      gelaendeFarbe: function (r, f, z) { return z > 150 ? { f: [0.46, 0.44, 0.40], fels: 1 } : null; },
      extra: function (h) {
        var bau = h.bau, p;
        [[26, 252, GLAS[5]], [28.5, 236, GLAS[1]], [31, 249, f255([150, 156, 160])], [33.6, 230, GLAS[3]]].forEach(function (e, i) { turmBei(h, e[0], 4600, { b: 46, t: 46, hoch: e[1], typ: "glas", farbe: e[2], dach: i === 0 ? "schraeg" : null, saat: 161 + i }); });
        p = ortBei(-28, 520); gebaeude(h, { r: p[0], f: p[1], b: 34, t: 30, hoch: 96, w: 0.4, typ: "stein", farbe: WEISS[1], wand: "quader", stufen: 3, saat: 165 }); bau.kuppel(p[0], p[1], 5, 96, 7, 12, bau.mat("metall", SCHIEFER), 166, { spitz: 1.3 });
        p = ortBei(-50, 700); bau.kasten(p[0], p[1], 130, 110, 0, 30, 0.3, bau.mat("pfeiler", f255([226, 222, 212]), { p1: 4.2, p2: 10, wand: "quader", licht: 0.3 }), bau.mat("flachdach", [0.45, 0.45, 0.45]), 167);
        p = ortBei(-62, 640); bau.kasten(p[0], p[1], 40, 80, 0, 28, 0.3, bau.mat("pfeiler", STEIN[2], { p1: 5, p2: 14, wand: "quader", licht: 0.3 }), null, 168); bau.zylinder(p[0], p[1], 10, 10, 28, 46, 16, bau.mat("stein", STEIN[2]), 169); bau.kuppel(p[0], p[1], 10.5, 46, 13, 16, bau.mat("metall", SCHIEFER), 170, { spitz: 1.2 });
      } };
  };

  /* ---------------------------------------------------------------------
     Landschaften
     --------------------------------------------------------------------- */
  /* Gelände unter der Sonne niedrig halten */
  function unterSonne(z, r, f, sonne, auge) {
    if (f <= 0) return z;
    var az = Math.abs(azVon(r, f));
    if (az > 14) return z;
    var d = Math.sqrt(r * r + f * f), zmax = auge - 1.7 + d * Math.tan(Math.max(0.05, sonne - 1.9) * GRAD);
    return Math.min(z, zmax + glatt(6, 14, az) * (d * 0.35 + 30));
  }
  function gradZuHoehe(grad, d) { return Math.tan(grad * GRAD) * d; }

  /* Gipfel: du stehst oben, ringsum Ketten und Täler */
  function planeBerg(k, saat, sonne) {
    var s1 = (saat % 91) * 1.7 + 2, gip = k.gipfel || 7, sanft = !!k.sanft, tal = sanft ? 520 : 980, Hf = gradZuHoehe(gip, 9000) * 1.5 + tal * 0.3, gipH = gradZuHoehe(gip, 2600) * 1.25;
    var fels = k.farbe ? f255(k.farbe) : [0.52, 0.52, 0.54], vorn = k.vorn ? f255(k.vorn) : fels, wald = k.wald ? hell(f255(k.wald), 0.62) : null;
    var waldBis = gradZuHoehe(k.waldBis === undefined ? -1.5 : k.waldBis, 8000), schnee = k.schnee === null || k.schnee === undefined ? null : gradZuHoehe(k.schnee, 8000);
    var seeZ = k.see ? -tal * 0.78 : null;
    function roh(r, f) {
      var d = Math.sqrt(r * r + f * f), az = azVon(r, f);
      var N = sanft ? fbm(r / 5200 + s1, f / 5200 + 3, 6) : grat(r / 6400 + s1, f / 6400 + 3, 7);
      var fern = glatt(900, 6500, d) * (0.5 + 0.5 * buckel(az, 60, 150)) * (1 - 0.5 * buckel(az, 0, 16)) * N * (Hf + tal);
      var eigen = tal / (1 + Math.pow(d / (sanft ? 900 : 620), 2));
      var nachbar = glatt(400, 1700, d) * gipH * Math.exp(-Math.pow((d - 2600) / 1300, 2)) * (buckel(az, -52, 34) + buckel(az, 58, 40)) * (0.55 + 0.9 * (sanft ? fbm(r / 700, f / 700, 4) : grat(r / 900 + 5, f / 900, 5)));
      var rauh = (sanft ? fbm(r / 260 + s1, f / 260, 5) - 0.5 : grat(r / 420 + s1, f / 420, 6) - 0.4) * (sanft ? 110 : 280) * glatt(8, 520, d);
      var fein = (fbm(r / 23 + s1, f / 23, 4) - 0.5) * 16 * glatt(9, 70, d) + (fbm(r / 3.1, f / 3.1, 3) - 0.5) * 0.7 * glatt(2, 9, d);
      return -tal + eigen + fern + nachbar + rauh + fein;
    }
    function hoehe(r, f) { return unterSonne(roh(r, f), r, f, sonne, 1.7); }
    function farbe(r, f, z, steil) {
      var d = Math.sqrt(r * r + f * f), n = fbm(r / 700 + 9, f / 700, 3);
      if (d < 30) return { f: vorn, fels: 0.9 };
      if (seeZ !== null && z < seeZ + 6) return { f: [0.34, 0.33, 0.28], fels: 0.3 };
      if (wald && z < waldBis + (n - 0.5) * 500 && steil < 0.42) return { f: wald, wald: 1 };
      if (steil < 0.2 && z < waldBis + 900 + (n - 0.5) * 400) return { f: misch([0.36, 0.42, 0.22], fels, 0.25 + 0.3 * n), fels: 0.25 };
      return { f: fels, fels: 1 };
    }
    function baue(h) {
      var bau = h.bau, z = h.z, p, i;
      if (k.kreuz) {
        p = ortBei(24, 30); var z0 = hoehe(p[0], p[1]), gold = k.kreuz === "gold" ? bau.mat("metall", [0.84, 0.66, 0.26]) : bau.mat("holz", [0.36, 0.3, 0.24]), dk = k.kreuz === "gold" ? 0.16 : 0.2;
        bau.kasten(p[0], p[1], dk, dk, z0 - 0.3, z0 + 4.6, 0.5, gold, gold, 1); bau.kasten(p[0], p[1], 1.9, dk, z0 + 3.2, z0 + 3.2 + dk, 0.5, gold, gold, 2);
        if (k.kreuz === "gold") { [[-0.95, 3.28], [0.95, 3.28], [0, 4.7]].forEach(function (e) { bau.kuppel(p[0] + e[0] * Math.cos(0.5), p[1] + e[0] * Math.sin(0.5), 0.13, z0 + e[1] - 0.05, 0.14, 8, gold, 3); }); for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; bau.rohr([p[0], p[1], z0 + 3.28], [p[0] + Math.cos(0.5) * Math.cos(a) * 0.5, p[1] + Math.sin(0.5) * Math.cos(a) * 0.5, z0 + 3.28 + Math.sin(a) * 0.5], 0.03, gold, 4); } }
        [[-2.2, -0.6], [2.4, 0.9], [0.3, 2.6]].forEach(function (e) { bau.rohr([p[0], p[1], z0 + 3.0], [p[0] + e[0], p[1] + e[1], hoehe(p[0] + e[0], p[1] + e[1])], 0.025, bau.mat("metall", [0.3, 0.3, 0.3]), 5); });
      }
      if (k.steinmann) { p = ortBei(-38, 9); var zs = hoehe(p[0], p[1]); [[0.5, 0.26], [0.4, 0.24], [0.3, 0.2], [0.2, 0.17], [0.12, 0.12]].reduce(function (zz, e, j) { bau.kuppel(p[0] + (z() - 0.5) * 0.08, p[1], e[0], zz - e[1] * 0.3, e[1] * 1.3, 8, bau.mat("stein", hell(fels, 0.7 + 0.3 * z())), j); return zz + e[1] * 0.85; }, zs); }
      if (k.kuppeln) [[-52, 1800, 13], [-49, 1900, 10], [-46, 2000, 8]].forEach(function (e, j) { p = ortBei(e[0], e[1]); var zk = hoehe(p[0], p[1]); bau.zylinder(p[0], p[1], e[2], e[2], zk - 4, zk + e[2] * 0.7, 16, bau.mat("glatt", [0.88, 0.89, 0.9]), j); bau.kuppel(p[0], p[1], e[2], zk + e[2] * 0.7, e[2], 16, bau.mat("metall", [0.92, 0.93, 0.94]), j + 5); });
      /* einzelne Bäume an der Waldgrenze, Hütte am Nachbarhang */
      if (wald) hain(h, hoehe, sonne, { az0: -180, az1: 180, d0: 120, d1: 900, n: h.klein ? 60 : 160, art: k.laubwald ? "laub" : "nadel", farbe: wald ? hell(wald, 1.4) : null, hoch: [7, 15], dicht: 1, wasserZ: waldBis > -200 ? -1e5 : -1e5 });
      zuschauer(h, sonne, hoehe);
    }
    var kalt = schnee !== null && schnee < -200;
    return { auge: 1.7, hoehe: hoehe, farbe: farbe, baue: baue, wasser: seeZ, boden: kalt ? "schnee" : "fels", bodenFarbe: kalt ? null : hell(vorn, 0.9), schnee: schnee, sicht: 52000, ringe: 150, strahlen: 600, rMax: 60000, schattenNah: 60, schattenFern: 5000, welle: 0.5 };
  }

  /* Küste: vorn das Meer, links und rechts Landzungen, hinter dir der Ort */
  function planeKueste(k, saat, sonne) {
    var s1 = (saat % 83) * 1.3, A0 = k.motiv ? 17 : 26, strand = 14, gras = k.boden === "gras", duerr = !!k.duerr;
    var gruen = duerr ? [0.50, 0.44, 0.30] : [0.30, 0.40, 0.22], sand = [0.76, 0.68, 0.52];
    var hint = gradZuHoehe(k.berge || 2.4, 4000);
    function landteil(r, f) {
      var az = Math.abs(azVon(r, f)), d = Math.sqrt(r * r + f * f);
      var kap = glatt(A0, A0 + 20, az + (fbm(r / 260 + s1, f / 260, 3) - 0.5) * 16 - 300 / (d + 30));
      return Math.max(kap, glatt(strand + 30, strand - 6, f));
    }
    function felsen(r, f) { if (k.motiv !== "felsen") return 0; var p = ortBei(48, 3300), u = (r - p[0]) * 0.55 + (f - p[1]) * 0.83, v = -(r - p[0]) * 0.83 + (f - p[1]) * 0.55; return 420 * Math.exp(-Math.pow(u / 1700, 4) - Math.pow(v / 520, 2)) * (0.75 + 0.4 * grat(r / 500, f / 500, 4)); }
    function hoehe(r, f) {
      var d = Math.sqrt(r * r + f * f), az = Math.abs(azVon(r, f)), L = landteil(r, f);
      var kliff = (k.klippen ? 34 : 9) * glatt(40, 320, d) * (0.4 + 1.2 * fbm(r / 420 + s1, f / 420, 5)) * glatt(A0 + 4, A0 + 30, az);
      var hinten = glatt(80, 115, az) * glatt(500, 4200, d) * hint * (k.berge ? grat(r / 2600 + s1, f / 2600, 6) : fbm(r / 1800 + s1, f / 1800, 5)) * 1.5;
      var land = 1.5 + kliff + hinten + felsen(r, f) + (fbm(r / 37, f / 37, 3) - 0.5) * 1.6 * glatt(12, 60, d);
      var see = -0.9 - 9 * glatt(strand + 20, strand + 300, Math.max(f, d * 0.3));
      var scharf = k.klippen && d > 60 ? Math.pow(L, 0.35) : L;
      return see + (land - see) * (L > 0 ? scharf : 0);
    }
    function farbe(r, f, z, steil) {
      var d = Math.sqrt(r * r + f * f);
      if (z < 2.6 && !gras) return { f: sand };
      if (z < 0.8) return { f: sand };
      if (steil > 0.3) return { f: k.motiv === "felsen" ? [0.72, 0.70, 0.64] : [0.56, 0.52, 0.45], fels: 1 };
      if (d < 70 && !gras) return { f: misch(sand, gruen, glatt(3, 9, z)) };
      return { f: gruen, wald: !duerr && fbm(r / 500 + 4, f / 500, 3) > 0.6 && d > 600 ? 1 : 0, acker: d > 900 && !duerr ? 0.35 : 0 };
    }
    function baue(h) {
      var bau = h.bau, z = h.z, p, i, farben = k.ort === "bunt" ? BUNT : WEISS, flach = k.flach ? null : "sattel";
      var o0 = { wasserZ: 0.5, steilMax: 9 };
      function D(o) { o.wasserZ = 0.5; o.steilMax = o.steilMax || 10; dorf(h, hoehe, sonne, o); }
      if (k.motiv === "kathedrale") {
        D({ az0: 19, az1: 66, d0: 420, d1: 1300, n: 170, farben: WEISS, dach: k.stil === "balearen" ? "sattel" : null, dachFarbe: DACH, hoch: [7, 16], dicht: 0.8 });
        p = ortBei(34, 640); var zk = hoehe(p[0], p[1]), sst = k.stil === "balearen" ? f255([214, 188, 140]) : STEIN[2];
        bau.kasten(p[0], p[1], 110, 40, zk - 3, zk + 42, 0.5, bau.mat("pfeiler", sst, { p1: 9, p2: 42, wand: "quader", licht: 0.25, flag: 2 }), null, 1); bau.satteldach(p[0], p[1], 110, 40, zk + 42, 9, 0.5, bau.mat("ziegeldach", k.stil === "balearen" ? sst : DACH), bau.mat("stein", sst), 2);
        if (k.stil === "balearen") { for (i = 0; i < 11; i++) [-1, 1].forEach(function (s) { var q = dreh2(-50 + i * 10, s * 22, 0.5); bau.kasten(p[0] + q[0], p[1] + q[1], 3, 5, zk - 3, zk + 47, 0.5, bau.mat("stein", sst), null, 3); bau.stumpf(p[0] + q[0], p[1] + q[1], 3, 5, 0.1, 0.1, zk + 47, zk + 54, 0.5, bau.mat("stein", sst), null, 4); }); kirche(h, { r: p[0] + 64, f: p[1] + 26, w: 0.5, hoch: zk + 48, breit: 11, farbe: sst, helm: 5, helmFarbe: sst, schiff: 0, saat: 5 }); }
        else { [-1, 1].forEach(function (s) { var q = dreh2(60, s * 16, 0.5); kirche(h, { r: p[0] + q[0], f: p[1] + q[1], w: 0.5, hoch: zk + 46, breit: 10, farbe: sst, helm: 0, schiff: 0, saat: 6 }); bau.kuppel(p[0] + q[0], p[1] + q[1], 5.4, zk + 46, 7, 12, bau.mat("metall", [0.80, 0.66, 0.30]), 7, { spitz: 1.2 }); }); bau.zylinder(p[0], p[1], 13, 13, zk + 42, zk + 52, 16, bau.mat("stein", sst), 8); bau.kuppel(p[0], p[1], 13.5, zk + 52, 13, 16, bau.mat("metall", [0.84, 0.70, 0.32]), 9); }
      }
      if (k.motiv === "leuchtturm") { p = ortBei(-34, 420); leuchtturm(h, p[0], p[1], hoehe(p[0], p[1]) - 0.5, 34); }
      if (k.motiv === "felsen") { D({ az0: 28, az1: 70, d0: 1700, d1: 3000, n: 190, farben: WEISS, dachFarbe: DACH, hoch: [7, 20], steilMax: 16 }); p = ortBei(40, 2600); h.licht(p[0], p[1], hoehe(p[0], p[1]) + 12, ROT, 6, true, 1); }
      if (k.motiv === "minarett") { D({ az0: 19, az1: 70, d0: 420, d1: 1500, n: 200, farben: WEISS, dach: null, hoch: [6, 15], dicht: 0.8 }); p = ortBei(36, 640); moschee(h, p[0], p[1], 15, 1, WEISS[0], 0.4); p = ortBei(54, 900); moschee(h, p[0], p[1], 12, 2, WEISS[1], 0.9); }
      if (k.ort) { D({ az0: -72, az1: -24, d0: 380, d1: 1100, n: 110, farben: farben, dachFarbe: DACH, hoch: [5, 10] }); p = ortBei(-48, 620); kirche(h, { r: p[0], f: p[1], w: 0.6, hoch: hoehe(p[0], p[1]) + 22, breit: 5, farbe: WEISS[0], helm: 10, helmFarbe: SCHIEFER, schiff: 18, saat: 11 }); }
      if (k.hochhaeuser) for (i = 0; i < 24; i++) { var az = 21 + 50 * z(), d = 600 + 900 * z(); p = ortBei(az, d); var zh = hoehe(p[0], p[1]); if (zh > 1) gebaeude(h, { r: p[0], f: p[1], b: 20 + 16 * z(), t: 16 + 8 * z(), hoch: 26 + gradZuHoehe(k.hochhaeuser, 700) * z() + 3, z0: zh - 3, w: z(), typ: z() < 0.4 ? "glas" : "band", farbe: z() < 0.4 ? wahl(z, GLAS) : wahl(z, WEISS), wand: "beton", saat: z() * 97, licht: 0.5 }); }
      /* hinter dir: Häuser am Hang, Bäume oder Palmen */
      D({ az0: 100, az1: 260, d0: 45, d1: 520, n: 130, farben: farben, dach: flach, dachFarbe: DACH, hoch: [4.5, 9], dicht: 1.2 });
      hain(h, hoehe, sonne, { az0: 62, az1: 298, d0: 22, d1: 340, n: k.palmen ? 46 : 60, art: k.palmen ? "palme" : (k.nadel ? "nadel" : "laub"), farbe: duerr ? [0.34, 0.37, 0.2] : null, hoch: k.palmen ? [7, 14] : [6, 13], wasserZ: 1.5 });
      if (!k.klippen) { segelboot(h, -60, 260, 10, 0.4); segelboot(h, 110, 520, 12, 2.2); }
      zuschauer(h, sonne, hoehe, 11);
    }
    return { auge: hoehe(0, 0) + 1.7, hoehe: hoehe, farbe: farbe, baue: baue, wasser: 0, boden: k.boden || "sand", sicht: 30000, ringe: 140, strahlen: 480, rMax: 50000, schattenNah: 70, schattenFern: 1800, welle: 1.25 };
  }
  function dreh2(x, y, w) { var c = Math.cos(w), s = Math.sin(w); return [x * c - y * s, x * s + y * c]; }

  /* See: Wasser vorn, gegenüber Hügel und Orte, auf Wunsch dahinter die Alpen */
  function planeSee(k, saat, sonne) {
    var s1 = (saat % 71) * 1.9, huegel = gradZuHoehe(k.huegel || 1.3, 5000) * 2.2, alpen = k.alpen ? fernBerge({ ab: 24000, rampe: 20000, hoch: gradZuHoehe(k.alpen, 44000) * 1.7, gr: 9000, saat: s1, zackig: true, huelle: function (az) { return 0.35 + 0.65 * buckel(az, k.alpenBei || 25, 120); } }) : null;
    function see(r, f) { var e = Math.sqrt(r * r / 7.5 + (f - 1250) * (f - 1250)); return f > 9 ? 1 - glatt(1180, 1260, e + (fbm(r / 300 + s1, f / 300, 3) - 0.5) * 160) : 0; }
    function hoehe(r, f) {
      var d = Math.sqrt(r * r + f * f), S = see(r, f) * glatt(9, 13, f);
      var land = 1.6 + glatt(2400, 6000, d) * huegel * (0.25 + fbm(r / 2400 + s1, f / 2400, 5)) * (1 - 0.5 * buckel(azVon(r, f), 0, 12)) + (f < 0 ? glatt(30, 700, d) * 40 * fbm(r / 600 + 3, f / 600, 4) : 0) + (alpen ? alpen(r, f) : 0);
      return unterSonne(land * (1 - S) - 5 * S, r, f, sonne, 3.3);
    }
    function farbe(r, f, z, steil) {
      if (z > 900) return { f: [0.42, 0.44, 0.48], fels: 1 };
      if (z < 0.9) return { f: [0.40, 0.38, 0.30] };
      var n = fbm(r / 600 + 7, f / 600, 3);
      return { f: [0.28, 0.42, 0.18], wald: z > 60 && n > 0.45 ? 1 : 0, acker: z < 200 && n < 0.5 && Math.sqrt(r * r + f * f) > 400 ? 0.7 : 0 };
    }
    function baue(h) {
      var p, i;
      dorf(h, hoehe, sonne, { az0: -84, az1: 84, d0: 2480, d1: 3300, n: h.klein ? 120 : 260, farben: WEISS, dachFarbe: DACH, hoch: [6, 11], wasserZ: 0.6, licht: 0.7 });
      [[-22, 2700], [36, 2900], [-58, 3000]].forEach(function (e, j) { p = ortBei(e[0], e[1]); var z0 = hoehe(p[0], p[1]); if (z0 > 0.6) kirche(h, { r: p[0], f: p[1], w: j, hoch: z0 + 30, breit: 6.5, farbe: WEISS[0], helm: 14, helmFarbe: k.zwiebel ? KUPFER : SCHIEFER, zwiebel: !!k.zwiebel, schiff: 22, saat: 3 + j }); });
      [[-30, 260, 10], [14, 420, 9], [48, 330, 12], [-58, 700, 10], [24, 900, 11]].forEach(function (e) { p = ortBei(e[0], e[1]); segelboot(h, p[0], p[1], e[2], e[0]); });
      hain(h, hoehe, sonne, { az0: 64, az1: 296, d0: 16, d1: 420, n: 70, art: "laub", hoch: [7, 16], wasserZ: 0.8 });
      hain(h, hoehe, sonne, { az0: -84, az1: 84, d0: 2500, d1: 3400, n: 120, art: "laub", hoch: [10, 18], dicht: 1, wasserZ: 0.8 });
      dorf(h, hoehe, sonne, { az0: 110, az1: 250, d0: 70, d1: 500, n: 22, farben: WEISS, dachFarbe: DACH, hoch: [5, 8], gross: 1.3 });
      zuschauer(h, sonne, hoehe, 8);
    }
    return { auge: hoehe(0, 0) + 1.7, hoehe: hoehe, farbe: farbe, baue: baue, wasser: 0, boden: "gras", schnee: k.alpen ? gradZuHoehe(k.alpen * 0.5, 44000) : null, sicht: 38000, ringe: 150, strahlen: 600, rMax: 80000, schattenNah: 70, schattenFern: 3600, welle: 0.6 };
  }

  /* Wüste am Nil: Dünen, Felsberge, Tempel, Palmen */
  function planeWueste(k, saat, sonne) {
    var s1 = (saat % 67) * 2.1, berge = fernBerge({ ab: 2600, rampe: 2400, hoch: gradZuHoehe(k.berge || 2.6, 6000) * 1.7, gr: 3000, saat: s1, zackig: true, huelle: function (az) { return 0.45 + 0.55 * buckel(az, -60, 150); } });
    function hoehe(r, f) {
      var d = Math.sqrt(r * r + f * f), b = berge(r, f);
      b = b > 0 ? Math.min(b, 60 + 0.55 * b) + 40 * glatt(120, 220, b) * fbm(r / 300, f / 300, 3) : 0;
      return unterSonne(b + (fbm(r / 170 + s1, f / 170, 4) - 0.5) * 16 * glatt(25, 300, d) * (k.tempel ? glatt(150, 400, d) * 0.9 + 0.1 : 1) + (fbm(r / 9, f / 9, 3) - 0.5) * 0.5 * glatt(3, 12, d), r, f, sonne, 1.7);
    }
    function farbe(r, f, z, steil) { return steil > 0.28 || z > 45 ? { f: [0.72, 0.58, 0.40], fels: 1 } : { f: [0.80, 0.68, 0.48] }; }
    function baue(h) {
      var bau = h.bau, z = h.z, st = f255([206, 176, 128]), ms = bau.mat("stein", st), i, p;
      if (k.tempel) {
        /* Pylon: zwei schräge Türme mit Tor, davor Obelisk und Sitzfiguren, dahinter die Säulenhalle */
        var P0 = ortBei(-24, 120), w = -0.42;
        function q(x, y) { var c = Math.cos(w), s = Math.sin(w); return [P0[0] + x * c - y * s, P0[1] + x * s + y * c]; }
        [-1, 1].forEach(function (e) { p = q(e * 17, 0); bau.stumpf(p[0], p[1], 27, 9, 24, 6, -1, 24, w, ms, ms, 1 + e); bau.kasten(p[0], p[1], 25, 7, 24, 25, w, ms, ms, 3); });
        p = q(0, 0); bau.kasten(p[0], p[1], 7.4, 8, 10, 15, w, ms, ms, 4);
        p = q(-11, -9); bau.stumpf(p[0], p[1], 2.3, 2.3, 1.5, 1.5, 0, 22, w, bau.mat("stein", f255([214, 160, 126])), null, 5); bau.stumpf(p[0], p[1], 1.5, 1.5, 0.05, 0.05, 22, 24.2, w, bau.mat("metall", [0.85, 0.68, 0.3]), null, 6);
        [-1, 1].forEach(function (e) { p = q(e * 6.5, -6); bau.kasten(p[0], p[1], 3.4, 4.4, 0, 3, w, ms, ms, 7); bau.stumpf(p[0], p[1] + 0.5, 3, 2.2, 2.4, 1.8, 3, 8.6, w, ms, ms, 8); bau.kuppel(p[0], p[1] + 0.5, 1.2, 8.4, 2.2, 8, ms, 9); bau.kasten(p[0], p[1] - 1.2, 2.8, 2.6, 3, 5, w, ms, ms, 10); });
        for (i = 0; i < 9; i++) [-1, 1].forEach(function (e) { p = q(-34 + i * 8.5, 30 + e * 7); bau.zylinder(p[0], p[1], 1.5, 1.35, 0, 13, 12, ms, 11 + i); bau.zylinder(p[0], p[1], 1.35, 2.3, 13, 15, 12, ms, 12); bau.kasten(p[0], p[1], 4.4, 4.4, 15, 15.8, w, ms, ms, 13); });
        [-1, 1].forEach(function (e) { p = q(0, 30 + e * 7); bau.kasten(p[0], p[1], 74, 3.4, 15.8, 18.4, w, ms, ms, 14); });
        p = q(40, 34); bau.kasten(p[0], p[1], 26, 30, 0, 11, w, ms, ms, 15);
        for (i = 0; i < 6; i++) { p = q(-30 + i * 12, -4 + (i % 2) * 40); h.licht(p[0], p[1], 0.6, [1, 0.72, 0.4], 5, false, 1.3); }
      }
      hain(h, hoehe, sonne, { az0: k.tempel ? 12 : -84, az1: 84, d0: 60, d1: 520, n: 60, art: "palme", hoch: [8, 15], dicht: 1 });
      hain(h, hoehe, sonne, { az0: 96, az1: 264, d0: 24, d1: 300, n: 26, art: "palme", hoch: [8, 14] });
      dorf(h, hoehe, sonne, { az0: 20, az1: 82, d0: 320, d1: 900, n: 60, farben: [[0.82, 0.72, 0.56], [0.74, 0.64, 0.5]], dach: null, hoch: [4, 8] });
      zuschauer(h, sonne, hoehe);
    }
    return { auge: 1.7 + hoehe(0, 0), hoehe: hoehe, farbe: farbe, baue: baue, boden: "sand", sicht: 34000, ringe: 140, strahlen: 480, rMax: 50000, schattenNah: 80, schattenFern: 1800 };
  }

  /* Outback: rote Erde, Tafelberge, Eukalyptus und Flaschenbäume */
  function planeOutback(k, saat, sonne) {
    var s1 = (saat % 59) * 2.3;
    function tafel(r, f, az0, d0, lang, breit, hoch) { var p = ortBei(az0, d0), u = (r - p[0]) / lang, v = (f - p[1]) / breit, m = 1 - Math.sqrt(u * u + v * v) + (fbm(r / 260 + s1, f / 260, 4) - 0.5) * 0.5; return hoch * glatt(0, 0.22, m) * (0.92 + 0.08 * fbm(r / 90, f / 90, 3)); }
    function hoehe(r, f) {
      var d = Math.sqrt(r * r + f * f);
      return unterSonne(tafel(r, f, 42, 2600, 1300, 700, 120) + (k.klippen ? tafel(r, f, -50, 1900, 1100, 600, 105) : 0) + tafel(r, f, 150, 6000, 2600, 1500, 170) + (fbm(r / 400 + s1, f / 400, 4) - 0.5) * 12 * glatt(30, 600, d) + glatt(6000, 20000, d) * 90 * fbm(r / 5000, f / 5000, 4), r, f, sonne, 1.7);
    }
    function farbe(r, f, z, steil) { return steil > 0.3 ? { f: [0.62, 0.33, 0.20], fels: 1 } : { f: z > 60 ? [0.60, 0.36, 0.22] : [0.66, 0.36, 0.22] }; }
    function baue(h) {
      hain(h, hoehe, sonne, { az0: -180, az1: 180, d0: 26, d1: 700, n: h.klein ? 50 : 90, art: function (z) { return k.flaschenbaum && z() < 0.3 ? "flasche" : "eukalyptus"; }, farbe: f255([92, 110, 74]), hoch: [5, 13], dicht: 1.3 });
      zuschauer(h, sonne, hoehe);
    }
    return { auge: 1.7 + hoehe(0, 0), hoehe: hoehe, farbe: farbe, baue: baue, boden: "erde", sicht: 45000, ringe: 140, strahlen: 480, rMax: 60000, schattenNah: 80, schattenFern: 2500 };
  }

  /* Land: Hügel, Felder, Wald, ein Ort */
  function planeLand(k, saat, sonne) {
    var s1 = (saat % 53) * 2.7, hoch = gradZuHoehe(k.hoch || 2.2, 8000) * 2.0, gruen = k.steppe ? [0.52, 0.48, 0.30] : [0.30, 0.42, 0.18];
    function hoehe(r, f) {
      var d = Math.sqrt(r * r + f * f);
      return unterSonne((fbm(r / 900 + s1, f / 900, 5) - 0.5) * 90 * glatt(40, 900, d) + glatt(1800, 9000, d) * hoch * fbm(r / 4200 + s1, f / 4200, 6) * (1 - 0.55 * buckel(azVon(r, f), 0, 12)) + (fbm(r / 60, f / 60, 3) - 0.5) * 2.4 * glatt(10, 80, d), r, f, sonne, 1.7);
    }
    function farbe(r, f, z, steil) {
      var n = fbm(r / 700 + 3 + s1, f / 700, 4), d = Math.sqrt(r * r + f * f);
      if (k.steppe) return { f: misch(gruen, [0.46, 0.40, 0.26], n), wald: 0, acker: 0 };
      return { f: gruen, wald: (n > 0.56 || z > hoch * 0.5) && d > 260 ? 1 : 0, acker: d > 130 && n <= 0.56 ? 0.85 : 0 };
    }
    function baue(h) {
      var bau = h.bau, p, z0;
      if (k.stil === "us") {
        p = ortBei(-26, 150); z0 = hoehe(p[0], p[1]);
        bau.kasten(p[0], p[1], 18, 11, z0 - 1, z0 + 6, 0.4, bau.mat("glatt", [0.55, 0.16, 0.13]), null, 1); bau.satteldach(p[0], p[1], 18, 11, z0 + 6, 5, 0.4, bau.mat("metall", [0.45, 0.46, 0.48]), bau.mat("glatt", [0.55, 0.16, 0.13]), 2);
        bau.zylinder(p[0] + 14, p[1] + 3, 2.6, 2.6, z0 - 1, z0 + 14, 14, bau.mat("metall", [0.72, 0.72, 0.70]), 3); bau.kuppel(p[0] + 14, p[1] + 3, 2.6, z0 + 14, 1.8, 14, bau.mat("metall", [0.66, 0.66, 0.64]), 4);
        p = ortBei(31, 170); z0 = hoehe(p[0], p[1]); for (var i = 0; i < 4; i++) bau.rohr([p[0] + [-1, 1, 1, -1][i] * 1.2, p[1] + [-1, -1, 1, 1][i] * 1.2, z0], [p[0], p[1], z0 + 11], 0.1, bau.mat("metall", [0.5, 0.5, 0.5]), 5); for (i = 0; i < 12; i++) bau.rohr([p[0], p[1] - 0.3, z0 + 11], [p[0] + Math.cos(i * 0.5236) * 1.8, p[1] - 0.3, z0 + 11 + Math.sin(i * 0.5236) * 1.8], 0.16, bau.mat("metall", [0.6, 0.6, 0.6]), 6, 0.5);
        dorf(h, hoehe, sonne, { az0: 40, az1: 72, d0: 500, d1: 1200, n: 26, farben: WEISS, dachFarbe: [0.35, 0.35, 0.38], hoch: [4.5, 7] });
      } else {
        dorf(h, hoehe, sonne, { az0: 14, az1: 58, d0: 520, d1: 1150, n: 110, farben: WEISS.concat(STEIN), dachFarbe: DACH, hoch: [5.5, 10], dicht: 0.8, licht: 0.6 });
        p = ortBei(32, 760); z0 = hoehe(p[0], p[1]);
        if (k.kathedrale) { [-1, 1].forEach(function (e) { kirche(h, { r: p[0] + e * 11, f: p[1], w: 0.3, hoch: z0 + 52, breit: 9, farbe: STEIN[0], helm: 30, helmFarbe: STEIN[1], schiff: 0, saat: 3 + e }); }); bau.kasten(p[0], p[1] + 44, 30, 80, z0 - 2, z0 + 34, 0.3, bau.mat("pfeiler", STEIN[0], { p1: 6, p2: 34, wand: "quader", licht: 0.3, flag: 2 }), null, 5); bau.satteldach(p[0], p[1] + 44, 80, 30, z0 + 34, 10, 0.3 + Math.PI / 2, bau.mat("ziegeldach", SCHIEFER), bau.mat("stein", STEIN[0]), 6); kirche(h, { r: p[0], f: p[1] + 60, w: 0.3, hoch: z0 + 46, breit: 12, farbe: STEIN[0], helm: 18, helmFarbe: STEIN[1], schiff: 0, saat: 7 }); }
        else kirche(h, { r: p[0], f: p[1], w: 0.5, hoch: z0 + 26, breit: 6, farbe: WEISS[0], helm: 15, helmFarbe: SCHIEFER, schiff: 20, saat: 8 });
      }
      hain(h, hoehe, sonne, { az0: -180, az1: 180, d0: 24, d1: 900, n: h.klein ? 70 : 150, art: k.nadel ? "nadel" : "laub", farbe: k.steppe ? [0.36, 0.38, 0.2] : null, hoch: [6, 17], dicht: 1.3 });
      zuschauer(h, sonne, hoehe);
    }
    return { auge: 1.7 + hoehe(0, 0), hoehe: hoehe, farbe: farbe, baue: baue, boden: k.steppe ? "steppe" : "gras", sicht: 30000, ringe: 140, strahlen: 480, rMax: 60000, schattenNah: 80, schattenFern: 2400 };
  }

  /* offenes Meer: du stehst an Deck eines Schiffs */
  function planeMeer(k, saat, sonne) {
    return { auge: 5.6 + 1.7, hoehe: function () { return -80; }, farbe: function () { return { f: [0.1, 0.16, 0.2] }; }, wasser: 0, boden: "wasser", sicht: 34000, ringe: 30, strahlen: 48, rMax: 60000, schattenNah: 40, schattenFern: 200, welle: 1.6,
      baue: function (h) {
        var bau = h.bau, holz = bau.mat("holz", [0.52, 0.40, 0.28]), ws = bau.mat("glatt", [0.90, 0.90, 0.88]), i;
        bau.stumpf(0, -12, 11, 52, 12, 54, -3, 5.4, 0, bau.mat("glatt", [0.12, 0.16, 0.24]), null, 1);
        for (i = 0; i < 12; i++) bau.kasten(-5.5 + (i + 0.5) * 0.916, -12, 0.9, 54, 5.4, 5.6, 0, holz, holz, i);
        gelaender(h, -5.7, 14.6, 5.7, 14.6, 5.6, 1.1); gelaender(h, -5.7, -38, -5.7, 14.6, 5.6, 1.1); gelaender(h, 5.7, -38, 5.7, 14.6, 5.6, 1.1);
        bau.kasten(0, -22, 8.4, 16, 5.6, 11, 0, bau.mat("band", [0.90, 0.90, 0.88], { p1: 2.2, p2: 2.7, licht: 0.9 }), ws, 20); bau.kasten(0, -20, 6, 8, 11, 13.6, 0, bau.mat("band", [0.90, 0.90, 0.88], { p1: 1.5, p2: 2.6, licht: 0.9 }), ws, 21);
        bau.zylinder(0, -26, 1.1, 0.9, 11, 16, 10, bau.mat("glatt", [0.75, 0.2, 0.16]), 22); bau.rohr([0, -19, 13.6], [0, -19, 21], 0.18, bau.mat("metall", [0.8, 0.8, 0.8]), 23); h.licht(0, -19, 21, KALT, 2, true, 0.9);
        zuschauer(h, sonne, function () { return 5.6; }, 14);
      } };
  }

  /* Eis: weite weiße Fläche mit Pressrücken, am Horizont Berge */
  function planeEis(k, saat, sonne) {
    var s1 = (saat % 47) * 3.1, berge = fernBerge({ ab: 7000, rampe: 9000, hoch: 900, gr: 5000, saat: s1, zackig: true });
    function hoehe(r, f) { var d = Math.sqrt(r * r + f * f); return unterSonne(berge(r, f) + (fbm(r / 300 + s1, f / 300, 4) - 0.5) * 9 * glatt(20, 400, d) + Math.pow(grat(r / 90 + s1, f / 90, 4), 3) * 5 * glatt(25, 200, d), r, f, sonne, 1.7); }
    return { auge: 1.7 + hoehe(0, 0), hoehe: hoehe, farbe: function (r, f, z, steil) { return steil > 0.35 ? { f: [0.55, 0.62, 0.72], fels: 0.6 } : { f: [0.90, 0.93, 0.98] }; }, baue: function (h) { zuschauer(h, sonne, hoehe); }, boden: "schnee", schnee: -1e5, sicht: 50000, ringe: 130, strahlen: 480, rMax: 60000, schattenNah: 80, schattenFern: 2500 };
  }

  /* ---------------------------------------------------------------------
     Plan eines Orts
     --------------------------------------------------------------------- */
  function plane(kul, saat, sonne, opt) {
    kul = kul || { art: "land" };
    var c;
    if (kul.art === "stadt") {
      if (kul.motiv && STADT[kul.motiv]) c = STADT[kul.motiv](kul);
      else {
        c = { stil: kul.stil || "us", wasser: kul.wasser ? 380 : 0, hoch: (kul.hoch || (kul.stil && kul.stil !== "us" ? 3.4 : 7)) * 34, palmen: kul.palmen, glas: kul.stil === "orient" ? 0.8 : undefined };
        var extras = [];
        if (kul.berge) { c.gelaende = fernBerge({ ab: 9000, rampe: 9000, hoch: gradZuHoehe(kul.berge, 16000) * 1.8, gr: 6000, saat: saat % 17, zackig: true, huelle: function (az) { return 0.4 + 0.6 * buckel(az, 40, 150); } }); c.schnee = kul.schnee ? gradZuHoehe(kul.schnee, 16000) : null; c.gelaendeFarbe = function (r, f, z) { return z > 500 ? { f: [0.46, 0.46, 0.48], fels: 1 } : (z > 30 ? { f: [0.22, 0.30, 0.18], wald: 1 } : null); }; }
        if (kul.huegel) { c.gelaende = function (r, f) { var d = Math.sqrt(r * r + f * f); return glatt(1200, 4500, d) * gradZuHoehe(kul.huegel, 4500) * 2 * fbm(r / 1800 + 2, f / 1800, 5) * (1 - 0.5 * buckel(azVon(r, f), 0, 12)); }; c.gelaendeFarbe = function (r, f, z) { return z > 20 ? { f: [0.20, 0.30, 0.17], wald: 1 } : null; };
          extras.push(function (h) { var p = ortBei(-24, 420); kirche(h, { r: p[0], f: p[1], w: 0.4, hoch: 70, breit: 11, farbe: f255([170, 110, 92]), helm: 46, helmFarbe: f255([150, 96, 80]), schiff: 60, dachFarbe: DACH, saat: 9 }); }); }
        if (kul.zwillingsspitze) extras.push(function (h) { var p = ortBei(24, 700); gebaeude(h, { r: p[0], f: p[1], b: 46, t: 40, hoch: 150, typ: "stein", farbe: f255([150, 110, 96]), wand: "quader", stufen: 2, saat: 5 }); [-1, 1].forEach(function (e) { h.bau.zylinder(p[0] + e * 11, p[1], 1.6, 0.2, 150, 188, 6, h.bau.mat("metall", [0.6, 0.6, 0.62]), 6); h.licht(p[0] + e * 11, p[1], 188, ROT, 4, true, 1); }); });
        if (kul.fontaene) extras.push(function (h) { var p = ortBei(-36, 300); h.bau.zylinder(p[0], p[1], 1.2, 5, 0, 240, 8, h.bau.mat("leucht", [0.86, 0.9, 0.94], { flag: 0 }), 7); h.licht(p[0], p[1], 120, KALT, 30, false, 0.7); });
        if (kul.stil === "orient") extras.push(function (h) { var p = ortBei(-16, c.wasser ? c.wasser + 300 : 420); moschee(h, p[0], p[1], 20, 2, WEISS[0], 0.3); p = ortBei(30, c.wasser ? c.wasser + 420 : 520); moschee(h, p[0], p[1], 15, 2, WEISS[1], 0.8); });
        if (kul.stil === "eu" || kul.stil === "mittelmeer") extras.push(function (h) { var p = ortBei(-14, c.wasser ? c.wasser + 200 : 330); kirche(h, { r: p[0], f: p[1], w: 0.3, hoch: 44, breit: 8, farbe: kul.stil === "mittelmeer" ? WEISS[1] : STEIN[1], helm: kul.stil === "mittelmeer" ? 6 : 20, helmFarbe: kul.stil === "mittelmeer" ? f255([70, 110, 160]) : SCHIEFER, schiff: 34, saat: 3 }); });
        c.extra = function (h, cc, q) { extras.forEach(function (fn) { fn(h, cc, q); }); };
      }
      return planeStadt(c, saat, sonne);
    }
    if (kul.art === "berg") return planeBerg(kul, saat, sonne);
    if (kul.art === "kueste") return planeKueste(kul, saat, sonne);
    if (kul.art === "see") return planeSee(kul, saat, sonne);
    if (kul.art === "wueste") return planeWueste(kul, saat, sonne);
    if (kul.art === "outback") return planeOutback(kul, saat, sonne);
    if (kul.art === "meer") return planeMeer(kul, saat, sonne);
    if (kul.art === "eis") return planeEis(kul, saat, sonne);
    return planeLand(kul, saat, sonne);
  }

  window.FinsternisOrte = { plane: plane, STADT: STADT };
})();
