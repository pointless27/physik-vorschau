/* ==========================================================================
   HIMMEL HEUTE ABEND, TEIL 2: DIE HIMMELSKARTE (themen/himmel-heute.html)
   ==========================================================================
   Die Karte zum Umschauen wie in einer Sternen-App: in alle Richtungen
   drehen, zoomen, alles antippen, suchen, die Zeit laufen lassen, das Handy
   an den Himmel halten. Gerechnet wird in js/himmel-rechnung.js, Sterne und
   Sternbilder stehen in js/himmel-katalog.js. Die Seite drumherum (Texte,
   Ort, Kalender) macht js/himmel.js.

   Aufbau:
     1. Helfer, Farben, Bilder       5. Zeichnen
     2. Himmel als Vektoren          6. Steckbrief
     3. Blick und Abbildung          7. Suche
     4. Ziele (was man wählen kann)  8. Bedienung, Zeit, Handy-Sensor

   Vektoren im Raum des Beobachters: [Ost, Nord, oben], Länge 1.
   Der Blick ist ein Dreibein V = { r: rechts, u: oben im Bild, f: nach vorn }.
   Damit geht auch das schräg gehaltene Handy.
   ========================================================================== */
window.HimmelKarte = function (optionen) {
  "use strict";
  var R = window.HimmelRechnung, K = window.HIMMEL_KATALOG, el = window.Seite.el, ROOT = window.Seite.ROOT;
  var RAD = Math.PI / 180, TAU = 2 * Math.PI, TAG = R.TAG, klemme = R.klemme, W = optionen.woerter;
  var wenigBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finger = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  function $(id) { return document.getElementById(id); }
  var rahmen = $("hi-buehne"), canvas = $("hi-bild");

  /* ==================================== 1. Helfer, Farben, Bilder */
  function sin(x) { return Math.sin(x * RAD); }
  function cos(x) { return Math.cos(x * RAD); }
  function punktMal(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function einheit(a) { var l = Math.sqrt(punktMal(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function richtungsVektor(h, az) { return [sin(az) * cos(h), cos(az) * cos(h), sin(h)]; }
  function hoeheAz(v) { return { h: Math.asin(klemme(v[2], -1, 1)) / RAD, az: R.rund(Math.atan2(v[0], v[1]) / RAD) }; }
  function drehe(M, v) { return [punktMal(M[0], v), punktMal(M[1], v), punktMal(M[2], v)]; }
  function komma(x, n) { return x.toFixed(n).replace(".", ",").replace("-", "−"); }

  var F = {}, stil = getComputedStyle(document.documentElement);
  ["8-oben", "8-unten", "0-oben", "0-unten", "6-oben", "6-unten", "12-oben", "12-unten", "oben", "unten", "abendrot", "boden", "boden-tag", "text", "schwach", "linie",
    "weg", "wahl", "objekt", "gitter", "stern-0", "stern-1", "stern-2", "stern-3", "sonne", "merkur", "venus", "mars", "jupiter", "saturn", "uranus", "neptun", "mond"].forEach(function (n) {
    F[n] = stil.getPropertyValue("--nacht-" + n).trim();
  });
  var SCHRIFT = stil.getPropertyValue("--schrift-text").trim();
  function rgb(hex) { return [1, 3, 5].map(function (k) { return parseInt(hex.substr(k, 2), 16); }); }
  function mischRgb(a, b, x) { return a.map(function (v, k) { return v + (b[k] - v) * x; }); }
  function durch(hex, alpha) { return "rgba(" + rgb(hex).join(",") + "," + alpha + ")"; }
  /* Spektralklasse O B A F G K M → eine der vier Sternfarben */
  var STERNFARBE = [0, 0, 0, 1, 1, 2, 3].map(function (k) { return F["stern-" + k]; });
  var STERNART = ["ein sehr heißer, blauer Stern (über 30 000 °C)", "ein heißer, bläulicher Stern (10 000 bis 30 000 °C)", "ein weißer Stern (rund 7500 bis 10 000 °C)",
    "ein gelblich-weißer Stern (rund 6000 bis 7000 °C)", "ein gelber Stern, etwa so heiß wie die Sonne", "ein oranger Stern, kühler als die Sonne (rund 3500 bis 5000 °C)", "ein roter, kühler Stern (unter 3500 °C)"];

  /* Ein Stern ist ein kleines, einmal gemaltes Bild mit weichem Rand */
  var sternBild = STERNFARBE.map(function (farbe) {
    var c = document.createElement("canvas"), x = c.getContext("2d"), g;
    c.width = c.height = 64;
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, durch(F["stern-1"], 1)); g.addColorStop(0.2, durch(farbe, 1)); g.addColorStop(0.34, durch(farbe, 0.75));
    g.addColorStop(0.5, durch(farbe, 0.16)); g.addColorStop(1, durch(farbe, 0));
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return c;
  });
  var fotos = {};
  ["merkur", "venus", "mars", "jupiter", "saturn", "uranus", "neptun", "mond"].forEach(function (p) {
    var b = fotos[p] = new Image();
    b.onload = function () { spaeter(); if (p === "mond" && optionen.mondDa) optionen.mondDa(); };
    b.src = ROOT + "bilder/sonnensystem/" + p + ".jpg";
  });
  var milch = null;
  (function () {
    var b = new Image();
    b.onload = function () {
      var c = document.createElement("canvas"), x;
      c.width = b.width; c.height = b.height;
      x = c.getContext("2d"); x.drawImage(b, 0, 0);
      milch = { b: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
      spaeter();
    };
    b.src = K.milch;
  })();

  /* Beleuchtete Kugel (Mond, Planeten). hell = beleuchteter Anteil 0 … 1;
     zurSonne und nord = Winkel in Grad, von oben nach rechts gezählt: wohin die
     helle Seite und der Nordpol zeigen. dunkel = wie deckend die Nachtseite ist
     (in der Dämmerung scheint der Himmel durch) */
  function maleKugel(c, name, x, y, r, hell, zurSonne, nord, dunkel) {
    var bild = fotos[name];
    function foto() {
      if (!bild.width) { c.fillStyle = F[name]; c.fillRect(-r, -r, 2 * r, 2 * r); return; }
      c.save(); c.rotate(nord * RAD); c.drawImage(bild, -r * 1.01, -r * 1.01, 2.02 * r, 2.02 * r); c.restore();
      if (name !== "mond") return;
      /* Das Foto ist recht dunkel; am Himmel wirkt der Mond hell */
      c.globalCompositeOperation = "color-dodge"; c.globalAlpha *= 0.42;
      c.fillStyle = F.mond; c.fillRect(-r, -r, 2 * r, 2 * r);
      c.globalCompositeOperation = "source-over";
    }
    c.save();
    c.translate(x, y);
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.save(); c.globalAlpha = dunkel === undefined ? 1 : dunkel; c.fillStyle = F.oben; c.fill(); c.restore(); c.clip();
    c.save(); c.globalAlpha = 0.13; foto(); c.restore();          // Erdlicht: die Nachtseite ist nie ganz schwarz
    var w = (zurSonne - 90) * RAD, k = 2 * hell - 1;               // helle Seite nach rechts drehen
    c.rotate(w);
    c.beginPath(); c.arc(0, 0, r + 1, -Math.PI / 2, Math.PI / 2);
    c.ellipse(0, 0, Math.abs(k) * r, r + 1, 0, Math.PI / 2, 3 * Math.PI / 2, k < 0);
    c.clip();
    c.rotate(-w);
    foto();
    c.restore();
  }

  /* ======================================== 2. Himmel als Vektoren */
  var ort, zeit, nacht = null;
  function himmelsVektor(ra, dec) { return [cos(dec) * cos(ra), cos(dec) * sin(ra), sin(dec)]; }
  /* Matrix vom Himmel (Frühlingspunkt, Pol) zum Beobachter */
  function erdDrehung(ms) {
    var s = R.sternzeit(ms, ort), b = ort.lat;
    return [[-sin(s), cos(s), 0], [-sin(b) * cos(s), -sin(b) * sin(s), cos(b)], [cos(b) * cos(s), cos(b) * sin(s), sin(b)]];
  }
  /* Sterne und Objekte: Orte von 2000 auf das Jahr umgerechnet, nur alle paar Monate neu */
  var N = K.s.length, SX = new Float32Array(N * 3), objektV = [], stromV = {}, stand2000 = null;
  function rueckeVor(ms) {
    var T = R.jahrhunderte(ms), t = Math.round(T * 400) / 400;
    if (t === stand2000) return;
    stand2000 = t;
    function v(ra, dec) { var q = R.vonJ2000(ra, dec, t); return himmelsVektor(q.ra, q.dec); }
    K.s.forEach(function (s, i) { SX.set(v(s[0], s[1]), 3 * i); });
    objektV = K.objekte.map(function (o) { return v(o[3], o[4]); });
    R.STROEME.forEach(function (s) { stromV[s.id] = himmelsVektor(s.ra, s.dec); });
    bildMitte = K.linien.map(function (l) {
      var m = [0, 0, 0];
      l[2].forEach(function (z) { z.forEach(function (i) { m[0] += SX[3 * i]; m[1] += SX[3 * i + 1]; m[2] += SX[3 * i + 2]; }); });
      return einheit(m);
    });
  }
  var bildMitte = [];
  var KOERPER = ["sonne", "mond"].concat(R.PLANETEN, R.FERNE);
  var RADIUS = { sonne: 695700, mond: 1737.4, merkur: 2439.7, venus: 6051.8, mars: 3396.2, jupiter: 71492, saturn: 60268, uranus: 25559, neptun: 24764 };
  var POL = { mond: null, merkur: [281.01, 61.41], venus: [272.76, 67.16], mars: [317.68, 52.89], jupiter: [268.06, 64.5], saturn: [40.59, 83.54], uranus: [257.31, -15.18], neptun: [299.36, 43.46] };
  function koerper(name, ms) {
    var o = R.stand(name, ms, ort);
    o.v = richtungsVektor(o.h, o.az);
    o.km = o.km || o.d * 149597870.7;
    o.radius = Math.asin(RADIUS[name] / o.km);                     // scheinbarer Radius (Bogenmaß)
    return o;
  }
  /* Galaktische Koordinaten (für die Milchstraße): Pol und Richtung zum Zentrum */
  var G3 = himmelsVektor(192.85948, 27.12825), G1 = einheit(himmelsVektor(266.40499, -28.93617)), G2 = kreuz(G3, G1);

  /* ======================================= 3. Blick und Abbildung */
  /* Stereografisch: Sternbilder behalten überall ihre Form. */
  var blick = { az: 180, h: 28, feld: 83 }, V = null, B = { b: 0, h: 0, s: 1, my: undefined };        // my: Höhe der Bildmitte
  var FELD_MIN = 0.03, FELD_MAX = 190, HOEHE_MAX = 90;
  var sensor = null;                                               // Dreibein vom Handy, wenn der Sensor läuft
  function richteEin() {
    B.b = canvas.clientWidth; B.h = canvas.clientHeight;
    B.s = B.h / (4 * Math.tan(blick.feld / 4 * RAD));              // Bildpunkte je Bogenmaß in der Mitte
    /* Bildmitte: über Zeitleiste und (am Handy) Steckbrief, damit das Ziel frei liegt */
    var leiste = rahmen.classList.contains("hi-gesperrt") ? 0 : $("hi-zeit").offsetHeight, ziel = B.b < 640 && wahl ? B.h * 0.34 : (B.h - leiste) / 2;
    if (B.my === undefined || wenigBewegung || Math.abs(ziel - B.my) < 1 || B.alt !== B.h) B.my = ziel; else { B.my += (ziel - B.my) * 0.2; spaeter(); }
    B.alt = B.h;
    if (sensor) V = sensor;
    else {
      var a = blick.az, h = blick.h;
      V = { f: richtungsVektor(h, a), r: [cos(a), -sin(a), 0], u: [-sin(a) * sin(h), -cos(a) * sin(h), cos(h)] };
    }
  }
  function bildpunkt(v, rand) {                                    // null = im Rücken
    var c = punktMal(v, V.f), grenze = rand || -0.9;
    if (c < grenze) { if (!rand) return null; c = rand; }
    var k = 2 * B.s / (1 + c);
    return [B.b / 2 + k * punktMal(v, V.r), B.my - k * punktMal(v, V.u)];
  }
  function vomBild(x, y) {                                         // Bildpunkt → Richtung
    var X = (x - B.b / 2) / (2 * B.s), Y = (B.my - y) / (2 * B.s), q = X * X + Y * Y, n = 1 + q;
    var a = 2 * X / n, b = 2 * Y / n, c = (1 - q) / n;
    return [0, 1, 2].map(function (k) { return a * V.r[k] + b * V.u[k] + c * V.f[k]; });
  }
  function drin(p, rand) { return p && p[0] > -rand && p[0] < B.b + rand && p[1] > -rand && p[1] < B.h + rand; }
  /* In welche Richtung im Bild liegt das Ziel? Grad, von oben nach rechts */
  function bildwinkel(v, ziel) {
    var k = punktMal(v, ziel), t = einheit([0, 1, 2].map(function (i) { return ziel[i] - k * v[i]; }));
    var a = bildpunkt(v), b = bildpunkt(einheit([0, 1, 2].map(function (i) { return v[i] + 1e-4 * t[i]; })));
    return a && b ? Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD : 0;
  }

  /* =========================== 4. Ziele: alles, was man wählen kann
     { t: "koerper", id } | { t: "stern", i } | { t: "bild", i } |
     { t: "objekt", i } | { t: "strom", s } */
  var wahl = null, folgen = false;
  function zielVektor(z, ms) {
    if (z.t === "koerper") return koerper(z.id, ms).v;
    rueckeVor(ms);
    var v = z.t === "stern" ? [SX[3 * z.i], SX[3 * z.i + 1], SX[3 * z.i + 2]] : z.t === "bild" ? bildMitte[z.i] : z.t === "objekt" ? objektV[z.i] : stromV[z.s.id];
    return drehe(erdDrehung(ms), v);
  }
  function zielOrt(z, ms) { return hoeheAz(zielVektor(z, ms)); }
  function gleichesZiel(a, b) { return a && b && a.t === b.t && a.id === b.id && a.i === b.i && a.s === b.s; }
  function sternName(i) {
    var s = K.s[i];
    return s[6] || s[7] || (s[5] >= 0 ? "Stern im Sternbild " + K.bilder[s[5]] : "Stern ohne Namen");
  }
  function zielName(z) {
    return z.t === "koerper" ? W.NAME[z.id] : z.t === "stern" ? sternName(z.i) : z.t === "bild" ? K.linien[z.i][0] : z.t === "objekt" ? K.objekte[z.i][1] : z.s.name;
  }

  /* =================================================== 5. Zeichnen */
  var ebenen = { linien: true, namen: true, objekte: true, weg: true, gitter: false, boden: true, tageslicht: true, rot: false, licht: "land" };
  var LICHT = { stadt: 3.6, rand: 4.9, land: 6.1 };                // schwächste Sterne, die das Auge dort sieht
  var wartet = false, treffer = [], sichtbar = [], klein = document.createElement("canvas"), kleinBild = null, letzteGrenze = 5;
  var XY = new Float32Array(N * 2), DA = new Uint8Array(N), STERN_ZAHL = N;

  function flaeche(c, b, h) {                                      // canvas scharf machen, liefert den Pinsel
    var p = Math.min(window.devicePixelRatio || 1, 2), Wb = Math.round(b * p), Hb = Math.round(h * p);
    if (c.width !== Wb || c.height !== Hb) { c.width = Wb; c.height = Hb; }
    var x = c.getContext("2d"); x.setTransform(p, 0, 0, p, 0, 0); x.clearRect(0, 0, b, h);
    return x;
  }
  /* Landschaft: sanfte Hügel, dazu ein paar Baumgruppen (Höhe in Grad) */
  function huegel(az) {
    var a = az * RAD, h = 1.1 + 0.7 * Math.sin(3 * a + 1) + 0.45 * Math.sin(7 * a + 2.2) + 0.2 * Math.sin(17 * a);
    var wald = Math.sin(5 * a + 0.6) + Math.sin(11 * a + 3) - 0.9;
    if (wald > 0) h += Math.min(1, wald * 2) * (1 + 0.45 * Math.sin(az * 5.1) + 0.35 * Math.sin(az * 11.7) + 0.25 * Math.sin(az * 23));
    return h;
  }
  /* Höhe des Himmelsrands: mit Boden die Hügel, ohne Boden gar keiner */
  function verdeckt(h, az) { return ebenen.boden && h < huegel(az); }
  function himmelsfarben(h) {
    var stufen = [[8, "8-oben", "8-unten"], [0, "0-oben", "0-unten"], [-6, "6-oben", "6-unten"], [-12, "12-oben", "12-unten"], [-18, "oben", "unten"]], k;
    h = klemme(h, -18, 8);
    for (k = 0; k < 3 && h < stufen[k + 1][0]; k++);
    var a = stufen[k], b = stufen[k + 1], x = (a[0] - h) / (a[0] - b[0]);
    return [mischRgb(rgb(F[a[1]]), rgb(F[b[1]]), x), mischRgb(rgb(F[a[2]]), rgb(F[b[2]]), x)];
  }
  function schein(c, x, y, r, farbe, alpha) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, durch(farbe, alpha)); g.addColorStop(0.4, durch(farbe, alpha * 0.36)); g.addColorStop(0.7, durch(farbe, alpha * 0.09)); g.addColorStop(1, durch(farbe, 0));
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function linie(c, liste) {
    var an = false;
    c.beginPath();
    liste.forEach(function (p) {
      if (!p) { an = false; return; }
      if (an) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]);
      an = true;
    });
    c.stroke();
  }

  /* Himmelsgrund: Farbe nach Höhe, Abendrot, Milchstraße. In einem kleinen
     Bild Punkt für Punkt gerechnet und dann weich vergrößert. */
  function maleGrund(c, sonne, sonnenhoehe, E, milchStaerke) {
    var teiler = klemme(Math.sqrt(B.b * B.h / 26000), 4, 12), b = Math.max(8, Math.ceil(B.b / teiler)), h = Math.max(8, Math.ceil(B.h / teiler));
    if (klein.width !== b || klein.height !== h || !kleinBild) { klein.width = b; klein.height = h; kleinBild = klein.getContext("2d").createImageData(b, h); }
    var d = kleinBild.data, farben = himmelsfarben(sonnenhoehe), verlauf = [], k, p = 0, x, y;
    for (k = 0; k <= 100; k++) verlauf.push(mischRgb(farben[1], farben[0], Math.pow(k / 100, 0.62)));
    var rot = ebenen.tageslicht ? klemme((sonnenhoehe + 15) / 13, 0, 1) * klemme((14 - sonnenhoehe) / 12, 0, 1) : 0, glut = rgb(F.abendrot);
    var s0 = richtungsVektor(Math.max(sonnenhoehe, -3), sonne.az), hell = ebenen.tageslicht ? klemme(sonnenhoehe / 6, 0, 1) : 0;
    /* Richtungen der galaktischen Achsen im Raum des Beobachters */
    var g1 = drehe(E, G1), g2 = drehe(E, G2), g3 = drehe(E, G3), mw = milch && milchStaerke > 0.01 ? milch : null;
    var bx = B.b / b, by = B.h / h;
    for (y = 0; y < h; y++) {
      var Y = (B.my - (y + 0.5) * by) / (2 * B.s);
      for (x = 0; x < b; x++) {
        var X = ((x + 0.5) * bx - B.b / 2) / (2 * B.s), n = 1 + X * X + Y * Y, a = 2 * X / n, bb = 2 * Y / n, cc = 2 / n - 1;
        var o = a * V.r[0] + bb * V.u[0] + cc * V.f[0], no = a * V.r[1] + bb * V.u[1] + cc * V.f[1], ob = a * V.r[2] + bb * V.u[2] + cc * V.f[2];
        var q = verlauf[Math.min(100, Math.abs(ob) * 100 | 0)], r0 = q[0], r1 = q[1], r2 = q[2], w;
        if (rot > 0 || hell > 0) {
          var nahe = o * s0[0] + no * s0[1] + ob * s0[2];
          if (rot > 0) {
            w = 0.85 * rot * Math.exp(-(1 - nahe) * 3.4) * Math.exp(-ob * ob * 14);
            r0 += (glut[0] - r0) * w; r1 += (glut[1] - r1) * w; r2 += (glut[2] - r2) * w;
          }
          if (hell > 0 && nahe > 0.6) { w = 0.55 * hell * Math.exp(-(1 - nahe) * 18); r0 += (255 - r0) * w; r1 += (255 - r1) * w; r2 += (255 - r2) * w; }
        }
        if (mw) {
          var gb = Math.asin(klemme(o * g3[0] + no * g3[1] + ob * g3[2], -1, 1)) / RAD;
          var my = (187.5 - 3.62 * gb) / 2 - 0.5;
          if (my > 0 && my < mw.h - 1) {
            var gl = Math.atan2(o * g2[0] + no * g2[1] + ob * g2[2], o * g1[0] + no * g1[1] + ob * g1[2]) / RAD;
            var mx = (650 - 3.556 * gl) / 2 - 0.5; if (mx < 0) mx += mw.b; if (mx >= mw.b) mx -= mw.b;
            var ix = mx | 0, iy = my | 0, fx = mx - ix, fy = my - iy, jx = (ix + 1) % mw.b;
            var A = 4 * (iy * mw.b + ix), Bb = 4 * (iy * mw.b + jx), Cc = A + 4 * mw.b, Dd = Bb + 4 * mw.b, m = mw.d;
            var wa = (1 - fx) * (1 - fy) * milchStaerke, wb = fx * (1 - fy) * milchStaerke, wc = (1 - fx) * fy * milchStaerke, wd = fx * fy * milchStaerke;
            r0 += m[A] * wa + m[Bb] * wb + m[Cc] * wc + m[Dd] * wd;
            r1 += m[A + 1] * wa + m[Bb + 1] * wb + m[Cc + 1] * wc + m[Dd + 1] * wd;
            r2 += m[A + 2] * wa + m[Bb + 2] * wb + m[Cc + 2] * wc + m[Dd + 2] * wd;
          }
        }
        var rausch = ((x * 7 + y * 13 + (x * y) % 5) % 8) / 8;      // gegen sichtbare Farbstufen
        d[p] = r0 + rausch; d[p + 1] = r1 + rausch; d[p + 2] = r2 + rausch; d[p + 3] = 255; p += 4;
      }
    }
    klein.getContext("2d").putImageData(kleinBild, 0, 0);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.drawImage(klein, 0, 0, B.b, B.h);
  }

  function maleBoden(c, sonnenhoehe) {
    var hell = ebenen.tageslicht ? klemme((sonnenhoehe + 8) / 14, 0, 1) : 0, farbe = mischRgb(rgb(F.boden), rgb(F["boden-tag"]), hell), k, p, n = 720;
    var mitte = hoeheAz(V.f), innen = -mitte.h < huegel(mitte.az + 180);      // liegt der Punkt genau im Rücken im Boden?
    c.beginPath();
    if (innen) c.rect(-1e5, -1e5, 2e5 + B.b, 2e5 + B.h);
    for (k = 0; k < n; k++) {
      p = bildpunkt(richtungsVektor(huegel(k * 360 / n), k * 360 / n), -0.99998);
      if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]);
    }
    c.closePath();
    c.fillStyle = "rgb(" + farbe.map(Math.round).join(",") + ")"; c.fill("evenodd");
  }

  function spaeter() {
    if (wartet || !zeit) return;
    wartet = true;
    requestAnimationFrame(function () { wartet = false; zeichne(); });
  }

  function zeichne() {
    richteEin();
    if (!B.b || !ort) return;
    rueckeVor(zeit);
    var c = flaeche(canvas, B.b, B.h), E = erdDrehung(zeit), k, i, feld = blick.feld, schmal = B.b < 560, G = schmal ? 13 : 14;
    var K0 = {}; KOERPER.forEach(function (n) { K0[n] = koerper(n, zeit); });
    var sonne = K0.sonne, sh = ebenen.tageslicht ? sonne.h : -40, mondHell = K0.mond.h > 0 ? R.phase(zeit).hell : 0;
    function schrift(g, dick, kursiv) { c.font = (kursiv ? "italic " : "") + (dick ? "600 " : "400 ") + g + "px " + SCHRIFT; }
    var belegt = [];                                               // Schriftzüge, damit sich keine überdecken
    function frei(x, y, b, h) {
      if (x < 4 || x + b > B.b - 4 || y < 2 || y + h > B.h) return false;
      return !belegt.some(function (q) { return x < q[0] + q[2] && q[0] < x + b && y < q[1] + q[3] && q[1] < y + h; });
    }
    /* rechts vom Punkt, sonst links, darunter, darüber */
    function text(t, x, y, farbe, pflicht, mitte) {
      var b = c.measureText(t).width, g = G + 4;
      var platz = (mitte ? [[x, y], [x, y + 20], [x, y - 40]] : [[x, y], [x - b - 24, y], [x - b / 2 - 12, y + 22], [x - b / 2 - 12, y - 22]]).filter(function (q) { return frei(q[0], q[1] - g / 2, b, g); })[0];
      if (platz) { x = platz[0]; y = platz[1]; } else if (!pflicht) return null;
      belegt.push([x, y - g / 2, b, g]);
      c.fillStyle = farbe; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(t, x, y);
      return [x, y - g / 2, b, g];
    }

    /* Welche Sterne sieht man? Dämmerung, Mond und Stadtlicht nehmen welche weg,
       Zoomen holt wie ein Fernglas schwächere dazu. */
    var auge = LICHT[ebenen.licht] - 0.8 * mondHell, daemmer = -0.9 - 0.5 * (sh + 3);
    var grenze = Math.min(auge, daemmer) + (daemmer > 1 ? 1.5 * Math.max(0, Math.log(70 / feld) / Math.LN2) : 0);
    if (feld > 70) grenze -= 0.9 * Math.min(1, (feld - 70) / 60);  // im Überblick nicht alles vollstreuen
    letzteGrenze = grenze;
    var bilderAlpha = klemme((Math.min(auge, daemmer) - 1.9) / 1.4, 0, 1);
    maleGrund(c, sonne, sh, E, 0.62 * klemme((Math.min(auge, daemmer) - 4) / 1.7, 0, 1) * klemme(feld / 12, 0.25, 1));

    /* Gradnetz: Höhe und Himmelsrichtung */
    if (ebenen.gitter) {
      c.strokeStyle = durch(F.gitter, 0.3); c.lineWidth = 1;
      var schritt = feld > 40 ? 10 : feld > 12 ? 5 : feld > 3 ? 1 : 0.5, azSchritt = feld > 40 ? 15 : schritt, l, m0 = hoeheAz(V.f), hv, av;
      if (schritt >= 5) {
        for (hv = -80; hv <= 80; hv += schritt) { l = []; for (k = 0; k <= 360; k += 3) l.push(bildpunkt(richtungsVektor(hv, k))); linie(c, l); }
        for (av = 0; av < 360; av += azSchritt) { l = []; for (k = -85; k <= 85; k += 3) l.push(bildpunkt(richtungsVektor(k, av))); linie(c, l); }
      } else {
        var weit = feld * Math.max(1, B.b / B.h), h0 = Math.round(m0.h / schritt) * schritt, a0 = Math.round(m0.az / schritt) * schritt, wa = Math.min(180, weit / Math.max(0.05, cos(m0.h)));
        for (hv = h0 - Math.ceil(feld / schritt) * schritt; hv <= h0 + feld; hv += schritt) { l = []; for (k = -10; k <= 10; k++) l.push(bildpunkt(richtungsVektor(hv, m0.az + wa * k / 10))); linie(c, l); }
        if (wa / schritt < 120) for (av = a0 - Math.ceil(wa / schritt) * schritt; av <= a0 + wa; av += schritt) { l = []; for (k = -10; k <= 10; k++) l.push(bildpunkt(richtungsVektor(m0.h + feld * k / 10, av))); linie(c, l); }
      }
      schrift(12);
      for (hv = -80; hv <= 80; hv += schritt >= 5 ? schritt : 10) { var gp = bildpunkt(richtungsVektor(hv, m0.az)); if (hv && drin(gp, 0) && !verdeckt(hv, m0.az)) text(komma(hv, 0) + "°", gp[0] + 4, gp[1] - 8, durch(F.gitter, 0.9)); }
    }

    /* Sterne an ihren Platz drehen: Himmel → Beobachter → Bild in einem Schritt */
    var M = [V.r, V.u, V.f].map(function (z) { return [0, 1, 2].map(function (j) { return z[0] * E[0][j] + z[1] * E[1][j] + z[2] * E[2][j]; }); });
    var r0 = M[0], u0 = M[1], f0 = M[2], S = K.s, cx = B.b / 2, cy = B.my, zwei = 2 * B.s;
    for (STERN_ZAHL = 0; STERN_ZAHL < N && S[STERN_ZAHL][2] <= grenze; STERN_ZAHL++);
    function ortStern(j) {
      var x = SX[3 * j], y = SX[3 * j + 1], z = SX[3 * j + 2], q = f0[0] * x + f0[1] * y + f0[2] * z;
      if (q < -0.9) { DA[j] = 0; return; }
      q = zwei / (1 + q); DA[j] = 1;
      XY[2 * j] = cx + q * (r0[0] * x + r0[1] * y + r0[2] * z); XY[2 * j + 1] = cy - q * (u0[0] * x + u0[1] * y + u0[2] * z);
    }
    function sternPunkt(j) { return DA[j] ? [XY[2 * j], XY[2 * j + 1]] : null; }
    function sternHoehe(j) { return Math.asin(klemme(E[2][0] * SX[3 * j] + E[2][1] * SX[3 * j + 1] + E[2][2] * SX[3 * j + 2], -1, 1)) / RAD; }
    if (ebenen.linien || wahl && wahl.t === "bild") K.linien.forEach(function (f) { f[2].forEach(function (z) { z.forEach(ortStern); }); });
    /* Linien der Sternbilder; das gewählte leuchtet */
    K.linien.forEach(function (f, nr) {
      var an = wahl && wahl.t === "bild" && wahl.i === nr;
      if (!an && (!ebenen.linien || bilderAlpha <= 0)) return;
      c.strokeStyle = an ? durch(F.wahl, 0.9) : durch(F.linie, 0.42 * bilderAlpha); c.lineWidth = an ? 2 : 1;
      f[2].forEach(function (z) { linie(c, z.map(sternPunkt)); });
    });
    var faktor = feld < 30 ? 1.25 : 1;
    for (i = STERN_ZAHL - 1; i >= 0; i--) {
      ortStern(i);
      if (!DA[i]) continue;
      var sx = XY[2 * i], sy = XY[2 * i + 1];
      if (sx < -9 || sx > B.b + 9 || sy < -9 || sy > B.h + 9) { DA[i] = 0; continue; }
      var mag = S[i][2], ueber = grenze - mag, gr = klemme(0.68 + 0.17 * Math.pow(ueber, 1.5), 0.68, 5.2) * faktor * 2.9;
      c.globalAlpha = klemme(0.24 + ueber * 0.21, 0.24, 1);
      c.drawImage(sternBild[S[i][3]], sx - gr, sy - gr, 2 * gr, 2 * gr);
    }
    c.globalAlpha = 1;

    /* Bahn der Planeten (Ekliptik) */
    if (ebenen.weg) {
      var weg = [], T = R.jahrhunderte(zeit);
      for (k = 0; k <= 360; k += 2) { var e = R.aequator({ lon: k, lat: 0 }, T); weg.push(bildpunkt(drehe(E, himmelsVektor(e.ra, e.dec)))); }
      c.strokeStyle = durch(F.weg, 0.45); c.setLineDash([2, 7]); c.lineWidth = 1.5; linie(c, weg); c.setLineDash([]);
    }

    /* Nebel, Sternhaufen, Galaxien */
    treffer = [];
    var objektNamen = [];
    if (bilderAlpha > 0.2) K.objekte.forEach(function (o, nr) {
      var an = wahl && wahl.t === "objekt" && wahl.i === nr, mg = o[5] > 90 ? 3 : o[5];
      if (!an && (!ebenen.objekte || mg > (feld > 60 ? 4.2 : feld > 30 ? 6.3 : 99))) return;
      var v = drehe(E, objektV[nr]), p = bildpunkt(v), q = hoeheAz(v), r = o[6] / 2 * RAD * B.s;
      if (!drin(p, r) || verdeckt(q.h, q.az)) return;
      if (/Galaxie|Nebel|Rest|Kugel/.test(o[2]) && r > 3) schein(c, p[0], p[1], r * 1.3, F.objekt, 0.42);
      c.strokeStyle = durch(F.objekt, 0.75 * bilderAlpha); c.lineWidth = 1.2; c.setLineDash(/haufen|muster/.test(o[2]) ? [2, 3] : []);
      c.beginPath(); c.arc(p[0], p[1], Math.max(r, 6), 0, 7); c.stroke(); c.setLineDash([]);
      treffer.push({ z: { t: "objekt", i: nr }, x: p[0], y: p[1], r: klemme(r, 8, 40), rang: 4 });
      if (!an) objektNamen.push([o[1], p[0] + Math.min(Math.max(r, 6), 60) + 6, p[1]]);
    });

    /* Sonne, Mond und Planeten */
    var da = [];
    KOERPER.forEach(function (name) {
      var o = K0[name], p = bildpunkt(o.v), r = o.radius * B.s, farbe = F[name], nah = r > 3;
      var genug = name === "sonne" || name === "mond" ? true : (R.sonnenGrenze(o.mag) + 1.5 > sh && o.mag < Math.max(grenze, 1)) || nah;
      if (!p || !genug || verdeckt(o.h, o.az) || !drin(p, 40 + 6 * r)) return;
      if (name === "sonne") {
        r = Math.max(r, schmal ? 11 : 14);
        if (ebenen.tageslicht) schein(c, p[0], p[1], r * 7, F.sonne, 0.75);
        c.fillStyle = F.sonne; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill();
      } else if (name === "mond") {
        r = Math.max(r, schmal ? 12 : 15);
        var ph = R.phase(zeit).hell;
        if (r < 60) schein(c, p[0], p[1], r * (2 + 4 * ph), F.mond, (0.12 + 0.3 * ph) * klemme(-sh / 6, 0.15, 1));
        maleKugel(c, "mond", p[0], p[1], r, ph, bildwinkel(o.v, sonne.v), bildwinkel(o.v, drehe(E, [0, 0, 1])), klemme(-0.4 - sh / 9, 0, 1));
      } else if (r > 2.2) {
        var pol = drehe(E, himmelsVektor(POL[name][0], POL[name][1])), nord = bildwinkel(o.v, pol);
        if (name === "saturn") maleRing(c, p[0], p[1], r, nord, o, true);
        maleKugel(c, name, p[0], p[1], r, (1 + cos(o.phase)) / 2, bildwinkel(o.v, sonne.v), nord, 1);
        if (name === "saturn") maleRing(c, p[0], p[1], r, nord, o, false);
      } else {
        r = klemme(0.9 + (Math.max(grenze, 1) - o.mag) * 0.5, 2.2, 5.6);
        if (o.mag < 3) schein(c, p[0], p[1], r * 4.5, farbe, 0.5);
        c.fillStyle = farbe; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill();
      }
      if (name === "jupiter" && feld < 4) maleMonde(c, p, o, bildwinkel(o.v, drehe(E, himmelsVektor(POL.jupiter[0], POL.jupiter[1]))), schrift);
      treffer.push({ z: { t: "koerper", id: name }, x: p[0], y: p[1], r: Math.max(r, 8), rang: 14 });
      belegt.push([p[0] - Math.min(r, 60), p[1] - Math.min(r, 60), 2 * Math.min(r, 60), 2 * Math.min(r, 60)]);
      da.push({ name: name, p: p, r: r });
    });

    /* Boden vor dem Himmel, darauf die Himmelsrichtungen */
    if (ebenen.boden) maleBoden(c, sh);
    else { var hl = []; for (k = 0; k <= 360; k += 2) hl.push(bildpunkt(richtungsVektor(0, k))); c.strokeStyle = durch(F.schwach, 0.6); c.lineWidth = 1.5; linie(c, hl); }
    c.textAlign = "center"; c.textBaseline = "middle";
    for (k = 0; k < 8; k++) {
      var rp = bildpunkt(richtungsVektor(-klemme(feld / 17, 0.6, 5), k * 45));
      if (!drin(rp, 40)) continue;
      if (k % 2 && feld > 130) continue;
      schrift(k % 2 ? 12 : 15, !(k % 2)); c.fillStyle = k % 2 ? F.schwach : F.text;
      c.fillText(W.RICHTUNG[k], rp[0], rp[1]);
      belegt.push([rp[0] - 30, rp[1] - 10, 60, 20]);
    }

    /* Das gewählte Ziel */
    if (wahl) {
      var wv = zielVektor(wahl, zeit), wp = bildpunkt(wv), wo = hoeheAz(wv);
      if (wp && wahl.t !== "bild") {
        if (wo.h > 0 && feld > 25) {                               // Fäuste vom Horizont bis zum Ziel
          var stab = [];
          for (k = 0; k < wo.h; k += 2) stab.push(bildpunkt(richtungsVektor(k, wo.az)));
          stab.push(wp);
          c.strokeStyle = durch(F.wahl, 0.75); c.lineWidth = 1.5; c.setLineDash([4, 4]); linie(c, stab); c.setLineDash([]);
          schrift(12);
          for (k = 10; k < wo.h - 1; k += 10) {
            var fp = bildpunkt(richtungsVektor(k, wo.az));
            if (!fp) continue;
            c.beginPath(); c.moveTo(fp[0] - 7, fp[1]); c.lineTo(fp[0] + 7, fp[1]); c.stroke();
            text(k === 10 ? "1 Faust" : k / 10 + " Fäuste", fp[0] + 12, fp[1], F.wahl);
          }
        }
        if (wahl.t === "strom" && wo.h > 0) maleStrom(c, wp);
        var tr = treffer.filter(function (t) { return gleichesZiel(t.z, wahl); })[0];
        c.strokeStyle = F.wahl; c.lineWidth = 1.5; c.setLineDash(verdeckt(wo.h, wo.az) ? [3, 4] : []);
        if (!tr || tr.r < 20 || wahl.t === "objekt") { c.beginPath(); c.arc(wp[0], wp[1], tr ? tr.r + 7 : 11, 0, 7); c.stroke(); }
        c.setLineDash([]);
        if (wahl.t !== "koerper" || verdeckt(wo.h, wo.az)) { schrift(G, true); text(zielName(wahl), wp[0] + (tr ? tr.r : 11) + 12, wp[1], F.wahl, true); }
      }
      zeigePfeil(wp, wv);
    } else zeigePfeil(null, null);

    schrift(G, true);
    da.forEach(function (x) { if (feld > 4 || !(wahl && wahl.id === x.name)) text(W.NAME[x.name], x.p[0] + x.r + 9, x.p[1], F.text, true); });

    /* Namen, nur wo Platz ist: je näher, desto mehr */
    sichtbar = [];
    if (ebenen.namen && bilderAlpha > 0.3) {
      schrift(12);
      objektNamen.forEach(function (o) { text(o[0], o[1], o[2], durch(F.objekt, 0.95)); });
      var bis = feld > 100 ? 1.2 : 2.1 + 1.25 * Math.log(70 / feld) / Math.LN2, zahl = 0;
      for (i = 0; i < STERN_ZAHL && S[i][2] < bis && zahl < 60; i++) {
        var nm = S[i][6] || (feld < 22 ? S[i][7] : "");
        if (!nm || !DA[i] || wahl && wahl.t === "stern" && wahl.i === i) continue;
        if (ebenen.boden && sternHoehe(i) < 3.5) continue;
        if (text(nm, XY[2 * i] + 9, XY[2 * i + 1], durch(F.text, 0.72 * bilderAlpha))) zahl++;
      }
    }
    if ((ebenen.namen || ebenen.linien) && bilderAlpha > 0.3 && feld > 6) {
      schrift(13, false, true);
      K.linien.forEach(function (f, nr) {
        if (nr >= 23 && feld > 110) return;
        var v = drehe(E, bildMitte[nr]), p = bildpunkt(v), q = hoeheAz(v), b;
        if (!drin(p, 0) || verdeckt(q.h - 2, q.az)) return;
        b = text(f[0], p[0] - c.measureText(f[0]).width / 2, p[1] + 14, wahl && wahl.t === "bild" && wahl.i === nr ? F.wahl : durch(F.linie, 0.95 * bilderAlpha), false, true);
        if (b) sichtbar.push({ i: nr, k: b });
      });
    }
    schreibStand();
  }

  function maleRing(c, x, y, r, nord, o, hinten) {
    var sB = R.ringSinus(o.lon, o.lat, R.jahrhunderte(zeit)), flach = Math.max(0.012, Math.abs(sB)), vornUnten = sB > 0;
    c.save(); c.translate(x, y); c.rotate(nord * RAD);
    var unten = hinten ? !vornUnten : vornUnten;                   // welche Hälfte ist gerade dran?
    [[1.24, 1.52, 0.35], [1.53, 1.94, 0.95], [2.03, 2.26, 0.7]].forEach(function (g) {
      c.strokeStyle = durch(F.saturn, g[2]); c.fillStyle = durch(F.saturn, g[2]);
      c.beginPath();
      c.ellipse(0, 0, g[1] * r, g[1] * r * flach, 0, unten ? 0 : Math.PI, unten ? Math.PI : TAU);
      c.ellipse(0, 0, g[0] * r, g[0] * r * flach, 0, unten ? Math.PI : TAU, unten ? 0 : Math.PI, true);
      c.closePath(); c.fill();
    });
    c.restore();
  }
  function maleMonde(c, p, o, nord, schrift) {
    var r = o.radius * B.s, namen = [];
    R.jupiterMonde(zeit).forEach(function (m) {
      if (!m.vorn && Math.hypot(m.x, m.y) < 1) return;             // steht hinter dem Jupiter
      var x = p[0] + r * (m.x * cos(nord) + m.y * sin(nord)), y = p[1] + r * (m.x * sin(nord) - m.y * cos(nord));
      c.fillStyle = F.text; c.beginPath(); c.arc(x, y, klemme(r * 0.03, 1.6, 6), 0, 7); c.fill();
      if (blick.feld < 1.2 && !namen.some(function (q) { return Math.hypot(q[0] - x, q[1] - y) < 46; })) {
        schrift(12); c.fillStyle = F.schwach; c.textAlign = "center"; c.fillText(m.name, x, y + 17); namen.push([x, y]);
      }
    });
  }
  /* Sternschnuppen: Leuchtspuren vom Ausstrahlungspunkt weg */
  function maleStrom(c, p) {
    c.lineWidth = 2; c.lineCap = "round";
    for (var k = 0; k < 9; k++) {
      var w = k * 40 * RAD + 0.3, r1 = 34 + (k * 37) % 40, r2 = r1 + 34 + (k * 23) % 50, C = Math.cos(w), D = Math.sin(w);
      var g = c.createLinearGradient(p[0] + r1 * C, p[1] + r1 * D, p[0] + r2 * C, p[1] + r2 * D);
      g.addColorStop(0, durch(F.wahl, 0)); g.addColorStop(1, F.text);
      c.strokeStyle = g; c.beginPath(); c.moveTo(p[0] + r1 * C, p[1] + r1 * D); c.lineTo(p[0] + r2 * C, p[1] + r2 * D); c.stroke();
    }
    c.lineCap = "butt";
  }
  /* Ist das Ziel nicht im Bild, zeigt ein Pfeil am Rand, wohin man drehen muss */
  function zeigePfeil(p, v) {
    var pf = $("hi-pfeil"), weg = !v || drin(p, 0) || !!flug;
    pf.hidden = weg;
    if (weg) return;
    var x = punktMal(v, V.r), y = punktMal(v, V.u), w = Math.atan2(x, y);
    pf.style.transform = "translate(-50%, -50%) rotate(" + (w / RAD).toFixed(1) + "deg)";
    var rx = B.b / 2 - 40, ry = Math.min(B.my, B.h - B.my) - 100, k = 1 / Math.max(Math.abs(Math.sin(w)) / rx, Math.abs(Math.cos(w)) / Math.max(ry, 40));
    pf.style.left = B.b / 2 + k * Math.sin(w) + "px"; pf.style.top = B.my - k * Math.cos(w) + "px";
  }
  /* Kopfzeile: wohin schaut man, wie groß ist der Ausschnitt */
  function schreibStand() {
    var m = hoeheAz(V.f), t = m.h > 80 ? "Senkrecht nach oben" : m.h < -80 ? "Senkrecht nach unten" : W.RICHTUNG[Math.round(m.az / 45) % 8] + ", " + komma(m.h, 0) + "° hoch";
    var s = $("hi-blickort"); if (s.textContent !== t) s.textContent = t;
    var f = blick.feld, z = f > 20 ? "" : "Ausschnitt " + (f < 1 ? komma(f, 2) : komma(f, f < 10 ? 1 : 0)) + "°, " + (f > 5 ? "wie im Fernglas" : f > 0.4 ? "wie im Teleskop" : "wie im großen Teleskop");
    var q = $("hi-ausschnitt"); if (q.textContent !== z) q.textContent = z;
    canvas.setAttribute("aria-label", "Himmel um " + W.uhr(zeit) + " Uhr, Blick nach " + W.RICHTUNG[Math.round(m.az / 45) % 8] + ", " + Math.round(m.h) + " Grad hoch. " +
      "Pfeiltasten drehen, Plus und Minus zoomen.");
  }

  /* ================================================= 6. Steckbrief */
  function zahl(x) {                                               // 2500000 → „2,5 Millionen“
    if (x >= 1e9) return komma(x / 1e9, 1) + " Milliarden";
    if (x >= 1e6) return komma(x / 1e6, x < 1e7 && x % 1e6 ? 1 : 0) + " Millionen";
    if (x >= 1000) return String(Number(x.toPrecision(2))).replace(/(\d)(?=(\d{3})+$)/g, "$1\u00a0").replace(/^(\d)\u00a0(\d{3})$/, "$1$2");
    return x < 20 ? komma(x, 1) : String(x < 100 ? Math.round(x) : Number(x.toPrecision(2)));
  }
  function lauf(z) {                                               // Auf- und Untergang in dieser Nacht
    var hs = nacht.zeiten.map(function (t) { return zielOrt(z, t).h; }), g = z.t === "koerper" && (z.id === "sonne" || z.id === "mond") ? -0.27 : 0, a = null, u = null, hoch = -99, wann = null, dunkelHoch = -99, beste = null, k;
    for (k = 0; k < hs.length; k++) {
      if (k) {
        var p = hs[k - 1] - g, q = hs[k] - g, t = nacht.zeiten[k - 1] + (nacht.zeiten[k] - nacht.zeiten[k - 1]) * p / (p - q);
        if (p < 0 && q >= 0) a = a || t;
        if (p >= 0 && q < 0) u = u || t;
      }
      if (hs[k] > hoch) { hoch = hs[k]; wann = nacht.zeiten[k]; }
      if (nacht.sonne[k] < (z.t === "koerper" ? -6 : -12) && hs[k] > dunkelHoch) { dunkelHoch = hs[k]; beste = nacht.zeiten[k]; }
    }
    return { auf: a, unter: u, hoch: hoch, wann: wann, tief: Math.min.apply(null, hs), beste: dunkelHoch > 5 ? beste : null };
  }
  function monat(ra) {                                             // Monat, in dem es gegen 22 Uhr am höchsten steht
    var m = (8.7 + ((ra / 15 - 22 + 48) % 24) / 2) % 12;           // 22. September: Sternzeit 0 Uhr um Mitternacht
    return W.MONATE[Math.floor(m) % 12];
  }
  function steckbrief(z) {
    var a = "", saetze = [], seite = null, o, s;
    if (z.t === "koerper") {
      o = koerper(z.id, zeit);
      var min = o.km / 299792.458 / 60;
      a = z.id === "sonne" ? "Unser Stern" : z.id === "mond" ? W.phasenName(zeit) + ", " + Math.round(R.phase(zeit).hell * 100) + " % beleuchtet" : "Planet, Helligkeit " + komma(o.mag, 1);
      saetze.push("Entfernung: " + (z.id === "mond" ? zahl(o.km) + " Kilometer. Sein Licht ist 1,3 Sekunden alt." : zahl(o.km) + " Kilometer. Das Licht braucht " + (min < 90 ? Math.round(min) + " Minuten" : komma(min / 60, 1) + " Stunden") + " bis zu dir."));
      saetze.push({ sonne: "Schau nie direkt in die Sonne, schon gar nicht mit Fernglas oder Teleskop.", mond: "Zoom heran: Die dunklen Flecken sind alte Lavaebenen.",
        merkur: "Er taucht nur kurz in der Dämmerung auf, immer tief über dem Horizont.", venus: "Heller als jeder Stern. Beim Heranzoomen siehst du, dass sie Phasen hat wie der Mond.",
        mars: "An der orangen Farbe erkennst du ihn sofort.", jupiter: "Zoom heran: Dann siehst du seine vier großen Monde. Ein Fernglas zeigt sie dir auch am echten Himmel.",
        saturn: "Zoom heran, um den Ring zu sehen. Am echten Himmel brauchst du dafür ein kleines Teleskop.", uranus: "Mit bloßem Auge gerade nicht mehr zu erkennen, im Fernglas ein schwacher Punkt.",
        neptun: "Nur mit gutem Fernglas oder Teleskop zu finden." }[z.id]);
      seite = { sonne: "astrophysik/sonne.html", mond: "astrophysik/mond-sonne.html" }[z.id] || "universum/sonnensystem.html";
    } else if (z.t === "stern") {
      s = K.s[z.i];
      a = (s[6] && s[7] ? s[7] + ", " : "") + (s[5] >= 0 && (s[6] || s[7]) ? "Sternbild " + K.bilder[s[5]] : "Stern");
      saetze.push("Helligkeit " + komma(s[2], 1) + ", " + STERNART[s[3]] + ".");
      if (s[4]) saetze.push("Entfernung: rund " + zahl(s[4]) + " Lichtjahre" + (s[4] > 1200 ? " (sehr unsicher)" : "") + "." + (s[4] < 1200 ? " Das Licht, das du siehst, ging etwa im Jahr " + jahrVor(s[4]) + " auf die Reise." : ""));
      if (K.texte[z.i]) saetze.push(K.texte[z.i]);
      seite = "astrophysik/sternlicht.html";
    } else if (z.t === "bild") {
      var f = K.linien[z.i], hell = null, ra = K.s, m = bildMitte[z.i];
      f[2].forEach(function (l) { l.forEach(function (i) { if (ra[i][6] && (hell === null || ra[i][2] < ra[hell][2])) hell = i; }); });
      a = f[1] < 0 ? "Teil des Großen Bären" : z.i < 23 && f[0] === "Kleiner Wagen" ? "Sternbild Kleiner Bär" : "Sternbild";
      if (hell !== null) saetze.push("Hellster Stern mit Namen: " + ra[hell][6] + ".");
      var bestRa = R.rund(Math.atan2(m[1], m[0]) / RAD), dec = Math.asin(m[2]) / RAD;
      if (Math.abs(dec) < 60 || Math.abs(dec) < 90 - Math.abs(ort.lat)) saetze.push("Gegen 22 Uhr steht es im " + monat(bestRa) + " am höchsten.");
      saetze.push("Die Sterne gehören nicht wirklich zusammen, sie stehen meist sehr verschieden weit weg.");
    } else if (z.t === "objekt") {
      o = K.objekte[z.i];
      a = o[2] + (/^M\d/.test(o[0]) ? ", " + o[0] : "") + (o[5] < 90 ? ", Helligkeit " + komma(o[5], 1) : "");
      if (o[7]) saetze.push("Entfernung: rund " + zahl(o[7]) + " Lichtjahre.");
      saetze.push(o[8]); seite = o[9];
    } else {
      a = "Sternschnuppen-Strom";
      saetze.push("Aus diesem Punkt scheinen die " + z.s.name + " zu kommen. Schau nicht genau dorthin, sondern in den dunkelsten Teil des Himmels: Die Leuchtspuren tauchen überall auf.");
    }
    return { name: zielName(z), art: a, saetze: saetze, seite: seite };
  }
  function jahrVor(lj) {
    var j = W.jahr(zeit) - lj;
    return j < 1 ? Math.round(1 - j) + " v. Chr." : String(lj < 60 ? Math.round(j) : Math.round(j / 10) * 10);
  }
  var karteLauf = null, karteFuer = null;
  function schreibKarte(neuesZiel) {
    var k = $("hi-karte");
    k.hidden = !wahl;
    rahmen.classList.toggle("hi-hat-karte", !!wahl);
    if (!wahl) { karteFuer = null; return; }
    if (neuesZiel || karteFuer !== nacht.von) {
      karteFuer = nacht.von; karteLauf = lauf(wahl);
      var s = steckbrief(wahl), l = karteLauf, t = $("hi-karte-text"), zeile;
      $("hi-karte-name").textContent = s.name; $("hi-karte-art").textContent = s.art;
      if (l.hoch < 0) zeile = "Kommt hier " + (wahl.t === "koerper" ? "in dieser Nacht" : "nie") + " über den Horizont.";
      else if (!l.auf && !l.unter) zeile = "Geht hier nie unter. Am höchsten um " + W.uhr(l.wann) + " Uhr (" + Math.round(l.hoch) + "°).";
      else zeile = "Aufgang " + (l.auf ? W.uhr(l.auf) : "–") + ", am höchsten " + W.uhr(l.wann) + " (" + Math.round(l.hoch) + "°), Untergang " + (l.unter ? W.uhr(l.unter) : "–");
      $("hi-karte-lauf").textContent = zeile;
      t.replaceChildren.apply(t, s.saetze.map(function (x) { return el("p", null, x); }));
      if (s.seite) { var p = el("p"), v = el("a", null, "Mehr dazu"); v.href = ROOT + "themen/" + s.seite; p.append(v); t.append(p); }
      $("hi-karte-zeit").hidden = !l.beste || wahl.t === "koerper" && wahl.id === "sonne";
    }
    var o = zielOrt(wahl, zeit);
    $("hi-karte-jetzt").textContent = o.h < 0.3 ? "Um " + W.uhr(zeit) + " Uhr unter dem Horizont" : "Um " + W.uhr(zeit) + " Uhr " + W.im(o.az) + ", " + Math.round(o.h) + "° hoch (" + W.faeuste(o.h) + ")";
    $("hi-karte-folgen").setAttribute("aria-pressed", String(folgen));
    $("hi-karte-nah").textContent = blick.feld < nahFeld(wahl) * 1.6 ? "Wieder weiter weg" : "Heranzoomen";
  }
  function nahFeld(z) {
    if (z.t === "koerper") return z.id === "jupiter" ? klemme(0.4 * B.h / B.b, 0.2, 1) : klemme(koerper(z.id, zeit).radius / RAD * (z.id === "saturn" ? 9 : 5), 0.035, 3);
    if (z.t === "bild") return 45;
    if (z.t === "objekt") return klemme(K.objekte[z.i][6] * 5, 1.5, 25);
    return z.t === "strom" ? 40 : 8;
  }

  /* ====================================================== 7. Suche */
  var GRIECHISCH = { "α": "alpha", "β": "beta", "γ": "gamma", "δ": "delta", "ε": "epsilon", "ζ": "zeta", "η": "eta", "θ": "theta", "ι": "iota", "κ": "kappa", "λ": "lambda", "μ": "my",
    "ν": "ny", "ξ": "xi", "ο": "omikron", "π": "pi", "ρ": "rho", "σ": "sigma", "τ": "tau", "υ": "ypsilon", "φ": "phi", "χ": "chi", "ψ": "psi", "ω": "omega" };
  function norm(t) {
    return t.toLowerCase().replace(/[α-ω]/g, function (x) { return GRIECHISCH[x] || x; }).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/ +/g, " ").trim();
  }
  var verzeichnis = null, vorschlaege = [], stelle = -1;
  function baueVerzeichnis() {
    verzeichnis = [];
    function rein(z, name, art, mehr, rang) { verzeichnis.push({ z: z, name: name, art: art, rang: rang, n: [norm(name)].concat((mehr || []).filter(Boolean).map(norm)) }); }
    KOERPER.forEach(function (p) { rein({ t: "koerper", id: p }, W.NAME[p], p === "sonne" ? "Stern" : p === "mond" ? "Mond" : "Planet", p === "venus" ? ["Abendstern", "Morgenstern"] : [], 0); });
    K.linien.forEach(function (f, i) { rein({ t: "bild", i: i }, f[0], "Sternbild", { "Kleiner Wagen": ["Kleiner Bär"], "Kreuz des Südens": ["Südkreuz"], "Kassiopeia": ["Cassiopeia", "Himmels-W"] }[f[0]], 1); });
    K.objekte.forEach(function (o, i) { rein({ t: "objekt", i: i }, o[1], o[2], [/^M\d/.test(o[0]) ? o[0] : "", /^M\d/.test(o[0]) ? "Messier " + o[0].slice(1) : "", { M45: "Siebengestirn", SGRA: "Schwarzes Loch Sagittarius A", M44: "Praesepe" }[o[0]]], 1); });
    K.s.forEach(function (s, i) {
      if (s[6]) rein({ t: "stern", i: i }, s[6], "Stern" + (s[5] >= 0 ? ", " + K.bilder[s[5]] : ""), [s[7], { Polarstern: "Polaris", Atair: "Altair", Wega: "Vega", Prokyon: "Procyon", Arktur: "Arcturus", Beteigeuze: "Betelgeuse", Alkor: "Reiterlein" }[s[6]]], 2 + s[2] / 10);
      else if (s[7]) rein({ t: "stern", i: i }, s[7], "Stern, " + K.bilder[s[5]], [], 4 + s[2] / 10);
    });
  }
  var feldSuche = $("hi-suche"), liste = $("hi-treffer");
  function suche() {
    if (!verzeichnis) baueVerzeichnis();
    var q = norm(feldSuche.value);
    vorschlaege = !q ? [] : verzeichnis.map(function (e) {
      var g = 9;
      e.n.forEach(function (n) { var p = n.indexOf(q); g = Math.min(g, n === q ? 0 : p === 0 ? 1 : p > 0 && n[p - 1] === " " ? 2 : p > 0 && q.length > 2 ? 3 : 9); });
      return { e: e, g: g * 10 + e.rang };
    }).filter(function (x) { return x.g < 90; }).sort(function (a, b) { return a.g - b.g; }).slice(0, 7).map(function (x) { return x.e; });
    stelle = vorschlaege.length ? 0 : -1;
    zeigeListe(q);
  }
  function zeigeListe(q) {
    liste.replaceChildren.apply(liste, vorschlaege.map(function (e, i) {
      var li = el("li"), h = zielOrt(e.z, zeit).h;
      li.id = "hi-treffer-" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", String(i === stelle));
      li.append(el("strong", null, e.name), el("span", null, e.art + (h < 0 ? ", gerade unter dem Horizont" : "")));
      li.addEventListener("pointerdown", function (ev) { ev.preventDefault(); });
      li.addEventListener("click", function () { nimm(e); });
      return li;
    }));
    if (q && !vorschlaege.length) { var leer = el("li", "hi-leer", "Nichts gefunden. Versuch es mit einem Planeten, Stern oder Sternbild."); leer.setAttribute("role", "option"); leer.setAttribute("aria-disabled", "true"); liste.append(leer); }
    liste.hidden = !q;
    feldSuche.setAttribute("aria-expanded", String(!!q));
    if (stelle >= 0) feldSuche.setAttribute("aria-activedescendant", "hi-treffer-" + stelle); else feldSuche.removeAttribute("aria-activedescendant");
  }
  function zu() { liste.hidden = true; feldSuche.setAttribute("aria-expanded", "false"); feldSuche.removeAttribute("aria-activedescendant"); }
  function nimm(e) { feldSuche.value = ""; zu(); feldSuche.blur(); waehle(e.z, { hin: true }); }
  feldSuche.addEventListener("input", suche);
  feldSuche.addEventListener("focus", function () { if (feldSuche.value) suche(); });
  feldSuche.addEventListener("blur", zu);
  feldSuche.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (feldSuche.value) e.stopPropagation(); feldSuche.value = ""; zu(); return; }
    if (e.key === "Enter" && vorschlaege[stelle]) { e.preventDefault(); nimm(vorschlaege[stelle]); return; }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && vorschlaege.length) {
      e.preventDefault(); stelle = (stelle + (e.key === "ArrowDown" ? 1 : -1) + vorschlaege.length) % vorschlaege.length; zeigeListe("x");
    }
  });

  /* ============================== 8. Bedienung, Zeit, Handy-Sensor */
  var flug = null, live = false, spielt = false, schwung = null, regler = $("hi-regler");
  function neu(karteNeu) { spaeter(); schreibZeit(); schreibKarte(karteNeu); }
  function setzeFeld(f) { blick.feld = klemme(f, FELD_MIN, FELD_MAX); }
  function setzeBlick(az, h) { blick.az = R.rund(az); blick.h = klemme(h, -HOEHE_MAX, HOEHE_MAX); }

  /* Sanft zu Zeit, Blick und Ausschnitt fahren. ziel: { zeit, az, h, feld } */
  function fahre(ziel) {
    haltAn();
    var z0 = zeit, a0 = blick.az, h0 = blick.h, f0 = blick.feld, start = null;
    var z1 = ziel.zeit === undefined ? zeit : ziel.zeit, a1 = ziel.az === undefined ? a0 : ziel.az, h1 = ziel.h === undefined ? h0 : ziel.h, f1 = ziel.feld || f0;
    if (z1 !== z0) live = false;
    /* auf dem kürzesten Weg über die Himmelskugel */
    var von = richtungsVektor(h0, a0), nach = richtungsVektor(h1, a1), w = Math.acos(klemme(punktMal(von, nach), -1, 1));
    function setze(y) {
      zeitAuf(z0 + (z1 - z0) * y); setzeFeld(f0 * Math.pow(f1 / f0, y));
      if (w > 1e-6 && w < 3.1) {
        var o = hoeheAz([0, 1, 2].map(function (k) { return (Math.sin((1 - y) * w) * von[k] + Math.sin(y * w) * nach[k]) / Math.sin(w); }));
        setzeBlick(o.az, o.h);
      } else setzeBlick(a0 + R.halb(a1 - a0) * y, h0 + (h1 - h0) * y);
      if (y === 1) setzeBlick(a1, h1);
      neu();
    }
    if (wenigBewegung) { setze(1); return; }
    var ich = flug = {}, dauer = 700 + 350 * w + 180 * Math.abs(Math.log(f1 / f0));
    requestAnimationFrame(function schritt(t) {
      if (flug !== ich) return;
      if (start === null) start = t;
      var x = Math.min(1, (t - start) / dauer), y = x * x * (3 - 2 * x);
      if (x >= 1) flug = null;
      setze(y);
      if (x < 1) requestAnimationFrame(schritt);
    });
  }
  function haltAn() { flug = null; schwung = null; if (spielt) { spielt = false; schreibZeit(); optionen.angehalten(); } }

  /* z wählen; wie: { hin: hinschauen, zeit, feld } */
  function waehle(z, wie) {
    wie = wie || {};
    wahl = z; folgen = false;
    $("hi-ebenen").hidden = true; $("hi-ebenen-knopf").setAttribute("aria-expanded", "false");
    if (z && wie.hin && !sensor) {
      var t = wie.zeit === undefined ? zeit : wie.zeit, merk = zeit; if (z.t === "koerper") zeit = t;
      var o = zielOrt(z, t); zeit = merk;
      var f = wie.feld || (blick.feld < 25 || blick.feld > 100 ? 60 : blick.feld), hoch = o.h;
      /* im weiten Bild den Horizont mit zeigen, damit man weiß, wo man hinschaut */
      if (f > 40 && o.h > 0) hoch = Math.max(Math.min(o.h, 26), o.h - f * (B.b < 640 ? 0.1 : 0.3));
      fahre({ zeit: t, az: o.az, h: hoch, feld: f });
    } else if (z && wie.zeit !== undefined) fahre({ zeit: wie.zeit });
    neu(true);
  }

  /* ---------- Zeit ---------- */
  function zeitAuf(ms) {
    ms = klemme(ms, W.FRUEHESTENS, W.SPAETESTENS);
    zeit = ms;
    if (ms < nacht.von || ms >= nacht.bis) optionen.andereNacht(ms, spielt || !!flug);
    if (folgen && wahl && !sensor && !flug) { var o = zielOrt(wahl, zeit); setzeBlick(o.az, o.h); }
  }
  function schreibZeit() {
    if (!nacht) return;
    $("hi-uhr").textContent = W.uhr(zeit);
    $("hi-uhr-tag").textContent = W.kurzTag(zeit);
    regler.value = Math.round((zeit - nacht.von) / 60000);
    regler.setAttribute("aria-valuetext", W.uhr(zeit) + " Uhr");
    var b = $("hi-spielen");
    b.setAttribute("aria-label", spielt ? "Anhalten" : "Zeit laufen lassen"); b.title = spielt ? "Anhalten" : "Zeit laufen lassen";
    b.classList.toggle("hi-laeuft", spielt);
    $("hi-jetzt").setAttribute("aria-pressed", String(live));
  }
  regler.addEventListener("input", function () { haltAn(); live = false; zeitAuf(Math.min(nacht.von + this.value * 60000, nacht.bis - 1000)); neu(); });
  $("hi-jetzt").addEventListener("click", function () { var t = Date.now(); if (Math.abs(t - zeit) > 7 * TAG) { haltAn(); zeitAuf(t); neu(); } else fahre({ zeit: t }); live = true; schreibZeit(); });
  setInterval(function () { if (live && !flug && !spielt && !document.hidden) { zeitAuf(Date.now()); neu(); } }, 1000);
  var TEMPO = { minuten: 600, stunden: 3600 };                      // Himmelssekunden je echter Sekunde
  $("hi-spielen").addEventListener("click", function () {
    if (spielt) { haltAn(); return; }
    haltAn(); live = false; spielt = true; schreibZeit();
    var alt = null, rest = 0;
    requestAnimationFrame(function schritt(t) {
      if (!spielt) return;
      var dt = alt === null ? 0 : Math.min(t - alt, 100), art = $("hi-tempo").value;
      alt = t;
      if (art === "naechte") {                                      // jede Nacht zur selben Uhrzeit
        rest += dt;
        if (rest > 260) { rest = 0; zeitAuf(W.naechsterTag(zeit)); neu(); }
      } else { zeitAuf(zeit + dt * TEMPO[art]); neu(); }
      if (zeit >= W.SPAETESTENS) haltAn();
      requestAnimationFrame(schritt);
    });
  });

  /* ---------- Steckbrief-Knöpfe ---------- */
  $("hi-karte-zu").addEventListener("click", function () { waehle(null); canvas.focus({ preventScroll: true }); });
  $("hi-karte-nah").addEventListener("click", function () {
    var o = zielOrt(wahl, zeit), n = nahFeld(wahl);
    if (sensor) { setzeFeld(blick.feld < n * 1.6 ? 60 : n); neu(); return; }
    if (blick.feld < n * 1.6) { folgen = false; fahre({ feld: 70, h: Math.max(o.h - 20, Math.min(o.h, 25)), az: o.az }); }
    else { fahre({ az: o.az, h: o.h, feld: n }); folgen = wahl.t !== "bild"; schreibKarte(); }
  });
  $("hi-karte-zeit").addEventListener("click", function () { if (karteLauf && karteLauf.beste) waehle(wahl, { hin: true, zeit: karteLauf.beste }); });
  $("hi-karte-folgen").addEventListener("click", function () {
    folgen = !folgen;
    if (folgen) { var o = zielOrt(wahl, zeit); fahre({ az: o.az, h: o.h }); }
    schreibKarte();
  });
  $("hi-pfeil").addEventListener("click", function () { if (wahl) { var o = zielOrt(wahl, zeit); fahre({ az: o.az, h: o.h }); } });

  /* ---------- Ansicht: Ebenen, Himmelshelligkeit ---------- */
  function merkeEbenen() { try { localStorage.setItem("himmel-ansicht", JSON.stringify(ebenen)); } catch (e) {} }
  (function () {
    var alt = null;
    try { alt = JSON.parse(localStorage.getItem("himmel-ansicht")); } catch (e) {}
    if (alt) Object.keys(ebenen).forEach(function (k) { if (typeof alt[k] === typeof ebenen[k] && (k !== "licht" || LICHT[alt[k]])) ebenen[k] = alt[k]; });
    ebenen.tageslicht = true;
    document.querySelectorAll("[data-ebene]").forEach(function (h) {
      h.checked = ebenen[h.dataset.ebene];
      h.addEventListener("change", function () { ebenen[h.dataset.ebene] = h.checked; rahmen.classList.toggle("hi-rot", ebenen.rot); merkeEbenen(); neu(); });
    });
    document.querySelectorAll('[name="hi-licht"]').forEach(function (h) {
      h.checked = h.value === ebenen.licht;
      h.addEventListener("change", function () { if (h.checked) { ebenen.licht = h.value; merkeEbenen(); neu(); } });
    });
    rahmen.classList.toggle("hi-rot", ebenen.rot);
  })();
  $("hi-ebenen-knopf").addEventListener("click", function () {
    var p = $("hi-ebenen"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", String(!p.hidden));
  });
  $("hi-ebenen-zu").addEventListener("click", function () { $("hi-ebenen").hidden = true; $("hi-ebenen-knopf").setAttribute("aria-expanded", "false"); $("hi-ebenen-knopf").focus(); });

  /* ---------- Zoom ---------- */
  function zoome(faktor, x, y) {                                   // der Punkt unter dem Zeiger bleibt stehen
    flug = null; schwung = null; richteEin();
    var v = x === undefined || sensor || folgen ? null : hoeheAz(vomBild(x, y));
    setzeFeld(blick.feld * faktor);
    if (v && Math.abs(v.h) < 80 && Math.abs(blick.h) < 80) {
      richteEin();
      var n = hoeheAz(vomBild(x, y));
      setzeBlick(blick.az + R.halb(v.az - n.az), blick.h + v.h - n.h);
    }
    neu();
  }
  function knopfZoom(f) { return function () { if (sensor) { setzeFeld(blick.feld * f); neu(); } else fahre({ feld: klemme(blick.feld * f, FELD_MIN, FELD_MAX) }); }; }
  $("hi-naeher").addEventListener("click", knopfZoom(0.5));
  $("hi-weiter").addEventListener("click", knopfZoom(2));
  rahmen.addEventListener("wheel", function (e) {
    if (e.target !== canvas) return;
    e.preventDefault();                                            // wie bei den großen Modellen: über dem Bild rollt die Seite nicht mit
    var d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1), k = canvas.getBoundingClientRect();
    if (d) zoome(Math.exp(klemme(d, -240, 240) * 0.0017), e.clientX - k.left, e.clientY - k.top);
  }, { passive: false });

  /* ---------- Ziehen, Tippen, zwei Finger ---------- */
  var zeiger = {}, zug = null;
  function anzahl() { return Object.keys(zeiger).length; }
  function verschiebe(dx, dy) {
    if (sensor) { sensorVersatz += dx / B.s / RAD; return; }       // mit Sensor: den Kompass von Hand zurechtrücken
    setzeBlick(blick.az - dx / B.s / RAD / Math.max(0.15, cos(blick.h)), blick.h + dy / B.s / RAD);
  }
  canvas.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    flug = null; schwung = null;
    zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    zug = { x: e.clientX, y: e.clientY, weit: anzahl() > 1, vx: 0, vy: 0, t: e.timeStamp };
  });
  canvas.addEventListener("pointermove", function (e) {
    var p = zeiger[e.pointerId];
    if (!p || !zug) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y, alle = Object.keys(zeiger).map(function (k) { return zeiger[k]; });
    if (alle.length === 1) {
      if (!zug.weit && Math.hypot(e.clientX - zug.x, e.clientY - zug.y) > 6) { zug.weit = true; folgen = false; canvas.classList.add("zieht"); }
      if (zug.weit) {
        verschiebe(dx, dy);
        var dt = Math.max(1, e.timeStamp - zug.t), g = Math.min(1, dt / 40);
        zug.vx += (dx / dt - zug.vx) * g; zug.vy += (dy / dt - zug.vy) * g; zug.t = e.timeStamp;
        p.x = e.clientX; p.y = e.clientY; neu();
      }
      return;
    }
    if (alle.length === 2) {
      var a = alle[0], b = alle[1], vorher = Math.hypot(a.x - b.x, a.y - b.y), k = canvas.getBoundingClientRect();
      p.x = e.clientX; p.y = e.clientY;
      var nachher = Math.hypot(a.x - b.x, a.y - b.y);
      verschiebe(dx / 2, dy / 2);
      zoome(klemme(vorher / Math.max(nachher, 1), 0.5, 2), (a.x + b.x) / 2 - k.left, (a.y + b.y) / 2 - k.top);
    }
  });
  function los(e) {
    if (!zeiger[e.pointerId]) return;
    delete zeiger[e.pointerId];
    canvas.classList.remove("zieht");
    if (!zug || anzahl()) return;
    if (!zug.weit && e.type === "pointerup") tippe(e);
    else if (e.type === "pointerup" && !sensor && !wenigBewegung && e.timeStamp - zug.t < 60 && Math.hypot(zug.vx, zug.vy) > 0.15) gleite(zug.vx, zug.vy);
    zug = null;
  }
  canvas.addEventListener("pointerup", los);
  canvas.addEventListener("pointercancel", los);
  function gleite(vx, vy) {                                        // nach dem Loslassen kurz ausrollen
    var ich = schwung = {}, alt = null;
    requestAnimationFrame(function schritt(t) {
      if (schwung !== ich) return;
      var dt = alt === null ? 16 : Math.min(t - alt, 50); alt = t;
      verschiebe(vx * dt, vy * dt); neu();
      var b = Math.exp(-dt / 260); vx *= b; vy *= b;
      if (Math.hypot(vx, vy) > 0.02) requestAnimationFrame(schritt); else schwung = null;
    });
  }
  function tippe(e) {
    var k = canvas.getBoundingClientRect(), x = e.clientX - k.left, y = e.clientY - k.top, best = null, wert = finger ? 26 : 18, d, i;
    treffer.forEach(function (t) { d = Math.max(0, Math.hypot(t.x - x, t.y - y) - t.r) - t.rang; if (d < wert) { wert = d; best = t.z; } });
    for (i = 0; i < STERN_ZAHL; i++) {
      if (!DA[i]) continue;
      d = Math.hypot(XY[2 * i] - x, XY[2 * i + 1] - y);
      if (d > 24) continue;
      d += 2.2 * (K.s[i][2] - Math.min(letzteGrenze, 4));           // helle Sterne sind leichter zu treffen
      if (d < wert) {
        var o = zielOrt({ t: "stern", i: i }, zeit);
        if (!verdeckt(o.h, o.az)) { wert = d; best = { t: "stern", i: i }; }
      }
    }
    if (!best) sichtbar.forEach(function (s) { if (x > s.k[0] - 6 && x < s.k[0] + s.k[2] + 6 && y > s.k[1] - 6 && y < s.k[1] + s.k[3] + 6) best = { t: "bild", i: s.i }; });
    waehle(best);
  }
  canvas.addEventListener("dblclick", function (e) { var k = canvas.getBoundingClientRect(); zoome(0.5, e.clientX - k.left, e.clientY - k.top); });
  canvas.addEventListener("keydown", function (e) {
    var s = blick.feld / 12, t = e.key;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (t === "ArrowLeft") setzeBlick(blick.az - s, blick.h); else if (t === "ArrowRight") setzeBlick(blick.az + s, blick.h);
    else if (t === "ArrowUp") setzeBlick(blick.az, blick.h + s); else if (t === "ArrowDown") setzeBlick(blick.az, blick.h - s);
    else if (t === "+" || t === "=") setzeFeld(blick.feld * 0.8); else if (t === "-") setzeFeld(blick.feld * 1.25);
    else if (t === "f" || t === "F") { vollbild(); return; } else if (t === "Escape" && wahl) { waehle(null); return; } else return;
    e.preventDefault(); flug = null; schwung = null; if (t.indexOf("Arrow") === 0) folgen = false; neu();
  });

  /* ---------- Vollbild (echt oder ersatzweise, z. B. iPhone) ---------- */
  function echt() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
  function ersatz(an) { rahmen.classList.toggle("hi-vollbild", an); document.documentElement.classList.toggle("spiel-vollbild-offen", an); nachVollbild(); }
  function vollbild() {
    if (echt()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    if (rahmen.classList.contains("hi-vollbild")) { ersatz(false); return; }
    var bitte = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
    if (!bitte) { ersatz(true); return; }
    try { var r = bitte.call(rahmen); if (r && r.catch) r.catch(function () { ersatz(true); }); } catch (e) { ersatz(true); }
  }
  function nachVollbild() {
    var an = echt() || rahmen.classList.contains("hi-vollbild"), b = $("hi-voll");
    rahmen.classList.toggle("hi-gross", an);
    b.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild"); b.title = an ? "Vollbild beenden" : "Vollbild";
    if (!an) { sensorAus(); if (finger) rahmen.classList.add("hi-gesperrt"); } else rahmen.classList.remove("hi-gesperrt");
    spaeter();
  }
  $("hi-voll").addEventListener("click", vollbild);
  /* Am Handy würde Wischen sonst die Seite blockieren: Dort öffnet ein Tipp
     auf das Bild die Karte im Vollbild. */
  if (finger) rahmen.classList.add("hi-gesperrt");
  $("hi-oeffnen").addEventListener("click", vollbild);
  document.addEventListener("fullscreenchange", nachVollbild);
  document.addEventListener("webkitfullscreenchange", nachVollbild);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && rahmen.classList.contains("hi-vollbild")) ersatz(false); });

  /* ---------- Handy an den Himmel halten ----------
     Lagesensor (alpha, beta, gamma) → Dreibein. Die Kamera auf der Rückseite
     ist die Blickrichtung. Android meldet die Lage gegen Norden als eigenes
     Ereignis, das iPhone liefert den Kompass extra (webkitCompassHeading).
     Seitliches Wischen rückt einen ungenauen Kompass zurecht. */
  var sensorAn = false, sensorVersatz = 0, iosVersatz = null, sensorDa = false, sensorUhr = null, sensorKnopf = $("hi-sensor");
  sensorKnopf.hidden = !(finger && "DeviceOrientationEvent" in window);
  function meldung(t) {
    var m = $("hi-meldung"); m.textContent = t; m.hidden = !t;
    clearTimeout(meldung.uhr); if (t) meldung.uhr = setTimeout(function () { m.hidden = true; }, 7000);
  }
  function lage(e) {
    if (e.alpha === null || e.beta === null) return;
    var nordFest = e.type === "deviceorientationabsolute" || e.absolute;
    if (!nordFest && e.webkitCompassHeading === undefined) return;
    if (e.webkitCompassHeading !== undefined && (iosVersatz === null || Math.abs(e.beta) < 60 && Math.abs(e.gamma) < 45)) {
      var ziel = R.halb(360 - e.webkitCompassHeading - e.alpha);
      iosVersatz = iosVersatz === null ? ziel : iosVersatz + 0.1 * R.halb(ziel - iosVersatz);
    }
    var A = e.alpha + (e.webkitCompassHeading !== undefined ? iosVersatz : 0) + sensorVersatz, b = e.beta, g = e.gamma;
    var ex = [cos(A) * cos(g) - sin(A) * sin(b) * sin(g), sin(A) * cos(g) + cos(A) * sin(b) * sin(g), -cos(b) * sin(g)];
    var ey = [-sin(A) * cos(b), cos(A) * cos(b), sin(b)];
    var ez = kreuz(ex, ey), w = (screen.orientation && screen.orientation.angle !== undefined ? screen.orientation.angle : window.orientation || 0);
    var f = ez.map(function (x) { return -x; }), u = [0, 1, 2].map(function (k) { return sin(w) * ex[k] + cos(w) * ey[k]; });
    if (sensor) {                                                   // Zittern glätten
      f = einheit([0, 1, 2].map(function (k) { return sensor.f[k] + 0.22 * (f[k] - sensor.f[k]); }));
      u = [0, 1, 2].map(function (k) { return sensor.u[k] + 0.22 * (u[k] - sensor.u[k]); });
    }
    var r = einheit(kreuz(f, u)), o;
    sensor = { f: f, r: r, u: kreuz(r, f) };
    if (!sensorDa) meldung("Halte das Handy an den Himmel und dreh dich. Zeigt der Kompass daneben, wisch das Bild zurecht.");
    sensorDa = true; o = hoeheAz(f); blick.az = o.az; blick.h = o.h;
    spaeter();
  }
  function sensorEin() {
    function hoer() {
      sensorAn = true; sensorDa = false; sensorVersatz = 0; iosVersatz = null; flug = null; schwung = null; folgen = false;
      if (blick.feld < 30 || blick.feld > 90) setzeFeld(60);
      if (!live && Math.abs(Date.now() - zeit) < 14 * 3600000) { live = true; zeitAuf(Date.now()); }
      window.addEventListener("ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation", lage);
      sensorKnopf.setAttribute("aria-pressed", "true"); neu();
      clearTimeout(sensorUhr);
      sensorUhr = setTimeout(function () { if (sensorAn && !sensorDa) { sensorAus(); meldung("Dein Gerät meldet keinen Kompass. Dreh den Himmel mit dem Finger."); } }, 2500);
    }
    var D = window.DeviceOrientationEvent;
    if (D && D.requestPermission) {
      D.requestPermission().then(function (a) { if (a === "granted") hoer(); else meldung("Ohne Freigabe des Bewegungssensors geht es nicht. Dreh den Himmel mit dem Finger."); })
        .catch(function () { meldung("Der Bewegungssensor ist hier nicht verfügbar. Dreh den Himmel mit dem Finger."); });
    } else hoer();
  }
  function sensorAus() {
    if (!sensorAn) return;
    sensorAn = false; sensor = null; clearTimeout(sensorUhr);
    window.removeEventListener("deviceorientationabsolute", lage); window.removeEventListener("deviceorientation", lage);
    sensorKnopf.setAttribute("aria-pressed", "false"); neu();
  }
  sensorKnopf.addEventListener("click", function () { if (sensorAn) sensorAus(); else sensorEin(); });

  new ResizeObserver(spaeter).observe(canvas);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(spaeter);

  return {
    setzeOrt: function (o) { ort = o; },
    setzeNacht: function (n) {
      nacht = n;
      regler.max = Math.round((n.bis - n.von) / 60000);
      /* Farbband des Reglers: Tag, Dämmerung, Nacht */
      var teile = n.sonne.map(function (h, k) { return k % 12 ? null : "rgb(" + himmelsfarben(h)[h > -6 ? 1 : 0].map(Math.round).join(",") + ") " + (100 * k / (n.sonne.length - 1)).toFixed(1) + "%"; }).filter(Boolean);
      regler.style.setProperty("--hi-band", "linear-gradient(90deg, " + teile.join(", ") + ")");
      karteFuer = null;
    },
    start: function (ms, istLive) { haltAn(); zeitAuf(ms); live = istLive; neu(true); },
    zeit: function () { return zeit; },
    schau: function (az, h) { setzeBlick(az, h); spaeter(); },
    waehle: waehle, neu: neu, maleKugel: maleKugel, flaeche: flaeche, farben: F,
    
    pruef: { blick: blick, zielOrt: zielOrt, zielName: zielName, wahl: function () { return wahl; }, lage: lage, zeichne: zeichne, vektor: function () { return V; } }
  };
};
