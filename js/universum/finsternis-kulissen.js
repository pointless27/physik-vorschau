/* =========================================================================
   INTERAKTIVES UNIVERSUM – Kulissen für das Modell „Sonnenfinsternis“
   =========================================================================
   Malt für einen Ort ein Rundum-Panorama (360° breit, Höhe −13° bis +32°)
   auf zwei Canvas-Flächen, die js/universum/sonnenfinsternis.js als
   Texturen in den Himmel-Shader gibt:
     farbe  Farbe der Dinge bei Tageslicht; durchsichtig, wo Himmel (oder
            der Erdboden des Shaders) zu sehen ist; ferne Schichten halb
            durchsichtig (Dunst)
     licht  was in der Dunkelheit selbst leuchtet (Fenster, Laternen)
   Koordinaten beim Malen: x = Azimut in Grad, 0 liegt unter der Sonne zur
   Mitte der Finsternis (so steht die Kulisse immer im Bild); y = Höhe über
   dem Horizont in Grad. Ein Grad ist in beiden Richtungen gleich groß.

   ALLES HIER IST GEZEICHNET, nichts gemessen: Die Skylines sind aus
   einfachen Formen gebaut und sollen den Ort erkennbar machen, mehr nicht.
   Jede Kulisse ist durch die Saat reproduzierbar (gleicher Ort, gleiches
   Bild). In der Mitte (|x| < 4°) bleibt es bei Orten mit tiefer Sonne
   niedrig, damit die Sonne nicht hinter einem Haus verschwindet.

   Aufruf: FinsternisKulissen.male(farbCanvas, lichtCanvas, kulisse, saat, sonne)
   mit kulisse = { art: "stadt" | "berg" | "kueste" | …, motiv: "…", … } und
   sonne = Höhe der Sonne zur Mitte der Finsternis in Grad (für den
   Vordergrund: Bäume, Beobachter, Fernrohr; siehe vordergrund());
   Ergebnis: { boden: Name aus BODEN, wasser: −1 (keins) | 0 (überall) |
   Abstand der Wasserkante in m, profil: Float32Array (Höhe der Kulisse je
   halbem Grad, für die Blendung) }.
   ========================================================================= */
(function () {
  "use strict";

  var GRAD = Math.PI / 180;
  var ALT_MIN = -13, ALT_MAX = 32;       // Höhenbereich des Panoramas in Grad
  var AUGE = 1.7;                        // Augenhöhe in m

  /* Erdboden des Shaders: zwei Farben (0…1), Körnung, Fugen (Pflaster) */
  var BODEN = {
    stein: { a: [0.46, 0.45, 0.43], b: [0.36, 0.35, 0.34], korn: 0.9, fugen: 1 },
    gras: { a: [0.22, 0.34, 0.15], b: [0.31, 0.40, 0.18], korn: 0.6, fugen: 0 },
    sand: { a: [0.78, 0.68, 0.50], b: [0.67, 0.56, 0.39], korn: 0.3, fugen: 0 },
    fels: { a: [0.45, 0.43, 0.41], b: [0.29, 0.28, 0.28], korn: 1.4, fugen: 0 },
    schnee: { a: [0.92, 0.94, 0.97], b: [0.78, 0.83, 0.91], korn: 0.35, fugen: 0 },
    erde: { a: [0.63, 0.34, 0.20], b: [0.50, 0.27, 0.16], korn: 0.5, fugen: 0 },
    steppe: { a: [0.58, 0.52, 0.33], b: [0.44, 0.43, 0.27], korn: 0.6, fugen: 0 },
    wasser: { a: [0.05, 0.12, 0.17], b: [0.05, 0.12, 0.17], korn: 1, fugen: 0 }
  };

  var GLAS = [[112, 132, 152], [96, 118, 140], [138, 152, 165], [84, 100, 120], [150, 160, 168], [70, 86, 104], [124, 140, 150]];
  var STEIN = [[178, 166, 148], [162, 152, 138], [192, 182, 166], [142, 130, 117]];
  var ZIEGEL = [[150, 98, 78], [132, 88, 72], [165, 112, 88]];
  var WEISS = [[232, 226, 214], [222, 212, 196], [240, 236, 228], [214, 200, 180]];
  var BUNT = [[196, 70, 58], [232, 226, 214], [70, 110, 150], [214, 180, 90], [90, 130, 110], [240, 236, 228]];
  var DACH = [168, 86, 62], SCHIEFER = [92, 98, 108], KUPFER = [96, 146, 128];
  var LAUB = [62, 92, 48], NADEL = [38, 66, 46], WARM = [255, 208, 140], KALT = [205, 228, 255], ROT = [255, 50, 36];

  function zufall(saat) {
    var a = (saat * 2654435761) >>> 0;
    return function () {
      a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
      var t = a ^ (a >>> 15);
      t = Math.imul(t, 2246822519) >>> 0;
      t ^= t >>> 13;
      return (t >>> 0) / 4294967296;
    };
  }
  function css(f, a) { return "rgba(" + Math.round(Math.min(255, f[0])) + "," + Math.round(Math.min(255, f[1])) + "," + Math.round(Math.min(255, f[2])) + "," + (a === undefined ? 1 : a) + ")"; }
  function misch(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function hell(f, k) { return [f[0] * k, f[1] * k, f[2] * k]; }
  function glatt(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  /* Hügel um x0 mit halber Breite w (1 in der Mitte, 0 außen) */
  function buckel(x, x0, w) { var d = Math.abs(((x - x0 + 540) % 360) - 180) / w; return d >= 1 ? 0 : Math.pow(Math.cos(d * Math.PI / 2), 2); }

  /* Kammlinie als Summe von Sinuswellen mit ganzen Frequenzen: schließt sich nach 360° von selbst.
     o: basis, hoehe, k0 (gröbste Welle je Umlauf), okt, rau, zackig, huelle(x) */
  function kamm(z, o) {
    var teile = [], k = o.k0 || 3, amp = 1, norm = 0, i, j;
    for (i = 0; i < (o.okt || 8); i++) {
      for (j = 0; j < 2; j++) teile.push(Math.max(1, Math.round(k * (0.75 + 0.6 * z()))), z() * 6.2832, amp * (0.5 + z()));
      norm += amp * 1.5; k *= 2; amp *= o.rau || 0.52;
    }
    return function (x) {
      var s = 0, a = x * GRAD;
      for (var q = 0; q < teile.length; q += 3) { var v = Math.sin(teile[q] * a + teile[q + 1]); s += teile[q + 2] * (o.zackig ? 1 - 2 * Math.abs(v) : v); }
      var w = 1 / (1 + Math.exp(-5.2 * s / norm - (o.zackig ? 0.75 : 0)));          // weich begrenzt: keine Hochflächen, keine Löcher
      return (o.basis || 0) + (o.hoehe || 1) * w * (o.huelle ? o.huelle(x) : 1);
    };
  }

  /* ---------------------------------------------------------------------
     Maler: Grundformen. Jede Form deckt auf der Licht-Fläche ab, was hinter
     ihr leuchtet.
     --------------------------------------------------------------------- */
  function Maler(cF, cL, saat) {
    var W = cF.width, s = W / 360;
    this.W = W; this.px = 1 / s; this.z = zufall(saat);
    this.c = cF.getContext("2d"); this.l = cL.getContext("2d");
    this.c.setTransform(1, 0, 0, 1, 0, 0); this.c.globalAlpha = 1; this.c.globalCompositeOperation = "source-over";
    this.c.clearRect(0, 0, W, cF.height);
    this.l.setTransform(1, 0, 0, 1, 0, 0); this.l.globalAlpha = 1; this.l.globalCompositeOperation = "source-over";
    this.l.fillStyle = "#000"; this.l.fillRect(0, 0, W, cL.height);
    [this.c, this.l].forEach(function (k) { k.setTransform(s, 0, 0, -s, W / 2, ALT_MAX * s); k.lineJoin = "round"; k.lineCap = "round"; });
  }
  var M = Maler.prototype;
  M.wahl = function (liste) { return liste[Math.floor(this.z() * liste.length) % liste.length]; };
  M.form = function (fn, farbe, alpha, regel) {
    var c = this.c, l = this.l, a = alpha === undefined ? 1 : alpha;
    c.globalAlpha = a; c.fillStyle = typeof farbe === "string" || farbe instanceof CanvasGradient ? farbe : css(farbe);
    c.beginPath(); fn(c); c.fill(regel || "nonzero"); c.globalAlpha = 1;
    l.globalAlpha = a; l.fillStyle = "#000"; l.beginPath(); fn(l); l.fill(regel || "nonzero"); l.globalAlpha = 1;
  };
  M.strich = function (fn, farbe, breite, alpha) {
    var c = this.c, l = this.l, a = alpha === undefined ? 1 : alpha;
    c.globalAlpha = a; c.strokeStyle = css(farbe); c.lineWidth = breite; c.beginPath(); fn(c); c.stroke(); c.globalAlpha = 1;
    l.globalAlpha = a; l.strokeStyle = "#000"; l.lineWidth = breite; l.beginPath(); fn(l); l.stroke(); l.globalAlpha = 1;
  };
  M.kasten = function (x, y, b, h, farbe, alpha) { this.form(function (k) { k.rect(x, y, b, h); }, farbe, alpha); };
  M.vieleck = function (p, farbe, alpha) {
    this.form(function (k) { k.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) k.lineTo(p[i], p[i + 1]); k.closePath(); }, farbe, alpha);
  };
  M.bogen = function (x, y, rx, ry, farbe, alpha) {       // obere Hälfte einer Ellipse (Kuppel)
    this.form(function (k) { k.moveTo(x - rx, y); for (var t = 1; t <= 24; t++) k.lineTo(x - rx * Math.cos(t * Math.PI / 24), y + ry * Math.sin(t * Math.PI / 24)); k.closePath(); }, farbe, alpha);
  };
  M.kreis = function (x, y, r, farbe, alpha) { this.form(function (k) { k.arc(x, y, r, 0, 6.2832); }, farbe, alpha); };
  M.vl = function (y0, y1, f0, f1) { var g = this.c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, css(f0)); g.addColorStop(1, css(f1)); return g; };
  M.hl = function (x0, x1, f0, f1, f2) { var g = this.c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, css(f0)); g.addColorStop(0.45, css(f1)); g.addColorStop(1, css(f2 || f0)); return g; };
  /* Leuchten: weicher Lichtpunkt, heller Kasten, leuchtende Form */
  M.glut = function (x, y, r, f, st) {
    var l = this.l, g = l.createRadialGradient(x, y, 0, x, y, r), s = st === undefined ? 1 : st;
    g.addColorStop(0, css(f, s)); g.addColorStop(0.22, css(f, s * 0.4)); g.addColorStop(1, css(f, 0));
    l.globalCompositeOperation = "lighter"; l.fillStyle = g; l.fillRect(x - r, y - r, 2 * r, 2 * r); l.globalCompositeOperation = "source-over";
  };
  M.leucht = function (fn, f, st) { var l = this.l; l.fillStyle = css(f, st === undefined ? 1 : st); l.beginPath(); fn(l); l.fill(); };
  M.leuchtStrich = function (fn, f, breite, st) { var l = this.l; l.strokeStyle = css(f, st === undefined ? 1 : st); l.lineWidth = breite; l.beginPath(); fn(l); l.stroke(); };

  /* Gelände: Fläche unter der Kammlinie f bis hinunter zu „unten“ */
  M.gelaende = function (f, unten, fo, fu, alpha, oben) {
    var px = this.px;
    this.form(function (k) { k.moveTo(-180, unten); for (var x = -180; x <= 180.001; x += px) k.lineTo(x, f(x)); k.lineTo(180, unten); k.closePath(); },
      this.vl(unten, oben === undefined ? 6 : oben, fu, fo), alpha);
  };
  /* Relief: Flanken, die nach links schauen, heller, die anderen dunkler (Licht von links); verläuft nach unten.
     Nur für Gelände, das danach nicht mehr durchsichtig übermalt wird. */
  M.relief = function (f, staerke, tief, unten) {
    var c = this.c, px = this.px, x, y, a, u = unten === undefined ? -99 : unten;
    for (x = -180; x < 180; x += px) {
      y = f(x); a = Math.max(-1, Math.min(1, (f(x + 0.2) - f(x - 0.2)) / 0.4 * 0.8)) * staerke;
      c.fillStyle = a > 0 ? "rgba(255,248,236," + (a * 0.3).toFixed(3) + ")" : "rgba(14,20,40," + (-a * 0.5).toFixed(3) + ")";
      if (y <= u) continue;
      c.fillRect(x, Math.max(u, y - tief), px * 1.05, Math.min(tief, y - u)); c.fillRect(x, Math.max(u, y - tief * 0.4), px * 1.05, Math.min(tief * 0.4, y - u));
    }
  };
  /* Schnee oder helle Felsbänder: alles oberhalb der Linie g, aber nur innerhalb des Geländes f */
  M.auflage = function (f, g, farbe, alpha) {
    var c = this.c, px = this.px, x;
    c.save(); c.beginPath(); c.moveTo(-180, -20); for (x = -180; x <= 180.001; x += px) c.lineTo(x, f(x)); c.lineTo(180, -20); c.closePath(); c.clip();
    c.globalAlpha = alpha === undefined ? 1 : alpha; c.fillStyle = css(farbe);
    c.beginPath(); c.moveTo(-180, 40); for (x = -180; x <= 180.001; x += px) c.lineTo(x, g(x)); c.lineTo(180, 40); c.closePath(); c.fill();
    c.restore(); c.globalAlpha = 1;
  };
  /* Licht je nach Richtung: Das Panorama liegt mit x = 0 unter der Sonne. Dort sieht man die Schattenseiten
     der Häuser (Gegenlicht), gegenüber die besonnten. Rechts der Sonne (x > 0) steht sie links vom Blick,
     dann sind Wände hell, die nach links schauen. l, r: Helligkeit der linken und rechten Wand, k: Mittel */
  function sonnenLicht(x) {
    var a = x * GRAD, gegen = (1 - Math.cos(a)) / 2, s = Math.sin(a), k = 0.8 + 0.28 * gegen;
    return { l: k + 0.15 * s, r: k - 0.15 * s, k: k, s: s };
  }
  /* Farbe mit Helligkeit k: besonnte Flächen etwas wärmer, Schattenflächen etwas blauer */
  function ton(f, k) { var w = k - 0.94; return [f[0] * k * (1 + 0.3 * w), f[1] * k, f[2] * k * (1 - 0.4 * w)]; }
  function mit(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }

  /* Fensterraster auf einer Wand: am Tag Glas, Bänder, einzelne Fenster oder Pfeiler, in der Dunkelheit
     einzelne helle Felder. art: "glas" (Vorhangfassade) | "band" (Fensterbänder) | "loch" (einzelne Fenster) |
     "pfeiler" (senkrechte Streifen). o: zb, zh (Zellengröße in Grad), anteil (helle Fenster), band, alpha */
  var ZELLE = { glas: [0.05, 0.9, 0.12, 0.8], band: [0, 1, 0.28, 0.5], loch: [0.24, 0.52, 0.22, 0.56], pfeiler: [0.3, 0.42, 0.05, 0.9] };
  M.raster = function (x, y, b, h, art, o) {
    o = o || {};
    var c = this.c, l = this.l, z = this.z, px = this.px, a = o.alpha === undefined ? 1 : o.alpha, i, j;
    var nx = Math.max(1, Math.round(b / (o.zb || 0.2))), ny = Math.max(1, Math.round(h / (o.zh || 0.19))), dx = b / nx, dy = h / ny;
    if (art === "loch" && (dx * 0.52 < 1.1 * px || dy * 0.56 < 1.1 * px)) art = "band";       // zu klein für einzelne Fenster
    var G = ZELLE[art] || ZELLE.band, dunkel = "rgba(18,28,44,";
    if (art === "glas") {
      /* Deckenstreifen, Sprossen, und einzelne Scheiben spiegeln heller oder dunkler */
      c.fillStyle = dunkel + 0.24 * a + ")"; for (j = 0; j <= ny; j++) c.fillRect(x, y + j * dy - dy * 0.07, b, Math.max(dy * 0.14, 0.6 * px));
      if (dx > 2.5 * px) { c.fillStyle = "rgba(235,244,255," + 0.11 * a + ")"; for (i = 1; i < nx; i++) c.fillRect(x + i * dx - px * 0.35, y, px * 0.7, h); }
      if (dx > 1.6 * px && dy > 1.6 * px) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var w = z();
        if (w < 0.15) { c.fillStyle = "rgba(240,248,255," + (0.05 + 0.11 * z()) * a + ")"; c.fillRect(x + (i + 0.05) * dx, y + (j + 0.1) * dy, dx * 0.9, dy * 0.8); }
        else if (w < 0.34) { c.fillStyle = dunkel + (0.07 + 0.13 * z()) * a + ")"; c.fillRect(x + (i + 0.05) * dx, y + (j + 0.1) * dy, dx * 0.9, dy * 0.8); }
      }
    } else if (art === "pfeiler") {
      c.fillStyle = dunkel + (o.band === undefined ? 0.36 : o.band) * a + ")"; for (i = 0; i < nx; i++) c.fillRect(x + (i + G[0]) * dx, y, G[1] * dx, h);
      c.fillStyle = "rgba(255,255,255," + 0.11 * a + ")"; for (j = 1; j < ny; j++) c.fillRect(x, y + j * dy, b, Math.max(0.5 * px, dy * 0.1));
    } else if (art === "loch") {
      c.fillStyle = dunkel + (o.band === undefined ? 0.52 : Math.min(0.72, o.band * 1.7)) * a + ")"; c.beginPath();
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) c.rect(x + (i + G[0]) * dx, y + (j + G[2]) * dy, G[1] * dx, G[3] * dy);
      c.fill();
      if (dy * G[3] > 4.5 * px) {             // helle Fensterbank
        c.fillStyle = "rgba(255,255,255," + 0.2 * a + ")"; c.beginPath();
        for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) c.rect(x + (i + G[0] - 0.05) * dx, y + (j + G[2]) * dy - px, (G[1] + 0.1) * dx, px);
        c.fill();
      }
    } else {
      c.fillStyle = dunkel + (o.band === undefined ? 0.22 : o.band) * a + ")"; for (j = 0; j < ny; j++) c.fillRect(x, y + (j + G[2]) * dy, b, dy * G[3]);
      if (dx > 3 * px) { c.fillStyle = "rgba(255,255,255," + 0.09 * a + ")"; for (i = 1; i < nx; i++) c.fillRect(x + i * dx - px * 0.4, y, px * 0.8, h); }
    }
    var p = o.anteil === undefined ? 0.3 : o.anteil;
    for (j = 0; j < ny; j++) {
      var e = z(), etage = e < 0.1 ? 0.9 : e < 0.24 ? p * 0.2 : p;          // manche Etagen ganz hell (Büro), manche fast dunkel
      for (i = 0; i < nx; i++) {
        if (z() >= etage) continue;
        l.fillStyle = z() < 0.78 ? css([255, 196 + 40 * z(), 120 + 60 * z()], (0.5 + 0.5 * z()) * a) : css(KALT, (0.45 + 0.4 * z()) * a);
        l.fillRect(x + (i + G[0] + 0.05) * dx, y + (j + G[2]) * dy, (G[1] - 0.1) * dx, G[3] * dy);
      }
    }
  };
  M.fenster = function (x, y, b, h, o) { o = o || {}; this.raster(x, y, b, h, o.art || "band", o); };
  /* Eine Wand von y0 bis y1 mit Fenstern. o wie raster, dazu k (Helligkeit), kurz (Seitenwand: Fenster
     perspektivisch schmaler), licht (Stärke der Fenster im Dunst), fenster: false */
  M.fassade = function (x0, y0, b, y1, f, o) {
    var a = o.alpha === undefined ? 1 : o.alpha, H = y1 - y0, glas = o.art === "glas" || o.art === "band", fk = ton(f, o.k || 1);
    /* Glas spiegelt den Himmel: oben heller und blauer, unten dunkel. Stein ist gleichmäßiger */
    this.form(function (q) { q.rect(x0, y0, b, H); },
      this.vl(y0, y1, glas ? misch(hell(fk, 0.76), [44, 60, 86], 0.1) : hell(fk, 0.9), glas ? misch(hell(fk, 1.1), [190, 216, 244], 0.2) : hell(fk, 1.04)), a);
    if (o.fenster === false) return;
    var rand = glas ? b * 0.03 : Math.min(b * 0.08, 0.09);
    this.raster(x0 + rand, y0 + 0.2, b - 2 * rand, H - 0.3, o.art, { zb: (o.zb || 0.2) * (o.kurz || 1), zh: o.zh, anteil: o.anteil, band: o.band, alpha: a * (o.licht === undefined ? 1 : o.licht) });
  };
  /* Hochhaus oder Haus: x Mitte, b Breite, h Höhe der Dachkante (Grad). Man sieht eine Vorderwand und meist
     eine schmalere Seitenwand; welche hell ist, folgt aus der Richtung zur Sonne (sonnenLicht).
     o: farbe, y0, dunst (0 nah … 1 fern), anteil (helle Fenster), zb, zh, fenster: false, rund,
     art (Fassade, siehe raster; sonst nach Material gewählt), seite: 0 (nur Vorderwand) */
  M.turm = function (x, b, h, o) {
    o = o || {};
    var y0 = o.y0 === undefined ? -0.25 : o.y0, f = o.farbe || GLAS[0], a = 1 - (o.dunst || 0), x0 = x - b / 2, px = this.px, c = this.c, z = this.z, H = h - y0;
    var L = sonnenLicht(x), w = z(), glasig = f[2] > f[0] + 6;
    var art = o.art || (glasig ? (w < 0.5 ? "glas" : w < 0.8 ? "band" : "pfeiler") : (w < 0.6 ? "loch" : w < 0.85 ? "pfeiler" : "band"));
    var fo = { art: art, zb: o.zb, zh: o.zh, anteil: o.anteil, band: o.band, alpha: a, licht: 1 - 0.5 * (o.dunst || 0), fenster: o.fenster !== false && b > 4 * px && H > 0.5 };
    if (o.rund) {
      this.fassade(x0, y0, b, h, f, mit(fo, { k: L.k }));
      var gr = c.createLinearGradient(x0, 0, x0 + b, 0), hp = 0.5 - 0.24 * L.s;          // Zylinder: Glanzstreifen auf der Sonnenseite
      gr.addColorStop(0, "rgba(6,12,26," + 0.36 * a + ")"); gr.addColorStop(hp, "rgba(255,255,255," + 0.2 * a + ")"); gr.addColorStop(1, "rgba(6,12,26," + 0.36 * a + ")");
      c.fillStyle = gr; c.fillRect(x0, y0, b, H);
    } else if (o.seite === 0 || b < 5 * px) {
      this.fassade(x0, y0, b, h, f, mit(fo, { k: L.k * (o.seite === 0 ? 0.94 + 0.12 * z() : 1) }));
    } else {
      var st = o.seite === undefined ? 0.2 + 0.2 * z() : o.seite, links = z() < 0.5, bs = b * st;
      var kS = (links ? L.l : L.r) - 0.06 + (z() - 0.5) * 0.1, kV = (L.k + (links ? L.r : L.l)) / 2 + 0.03;
      this.fassade(links ? x0 : x0 + b - bs, y0, bs, h, f, mit(fo, { k: kS, kurz: 0.55 }));
      this.fassade(links ? x0 + bs : x0, y0, b - bs, h, f, mit(fo, { k: kV }));
      c.fillStyle = "rgba(255,255,255," + 0.16 * a + ")"; c.fillRect((links ? x0 + bs : x0 + b - bs) - px * 0.4, y0, px * 0.8, H);     // Hauskante
    }
    if (fo.fenster && !o.rund && b > 14 * px && H > 2.5) {
      /* Glas: schräger Spiegelstreifen (Wolke, Nachbarturm); Stein: Gesims; dazu ein Technikgeschoss auf dem Dach */
      if ((art === "glas" || art === "band") && z() < 0.6) {
        c.save(); c.beginPath(); c.rect(x0, y0, b, H); c.clip();
        c.fillStyle = "rgba(226,240,255," + 0.12 * a + ")"; c.beginPath();
        var ys = y0 + H * (0.3 + 0.4 * z());
        c.moveTo(x0, ys); c.lineTo(x0 + b, ys + b * 1.6); c.lineTo(x0 + b, ys + b * 1.6 + H * 0.2); c.lineTo(x0, ys + H * 0.2); c.closePath(); c.fill(); c.restore();
      }
      if (art === "loch" || art === "pfeiler") { c.fillStyle = "rgba(255,255,255," + 0.17 * a + ")"; c.fillRect(x0, h - 0.13, b, 0.05); }
      if (z() < 0.55) this.kasten(x0 + b * (0.15 + 0.3 * z()), h, b * 0.36, 0.17, hell(f, 0.62 * L.k), a);
    }
    /* unten dunkler (Schatten der Nachbarn), oben eine dunkle Dachkante */
    var g = c.createLinearGradient(0, y0, 0, h);
    g.addColorStop(0, "rgba(14,22,40," + 0.2 * a + ")"); g.addColorStop(0.45, "rgba(14,22,40,0)");
    c.fillStyle = g; c.fillRect(x0, y0, b, H);
    if (H > 1) { c.fillStyle = "rgba(0,0,0," + 0.24 * a + ")"; c.fillRect(x0, h - 0.06, b, 0.06); }
    return this;
  };
  /* Nadel oder Antenne mit rotem Warnlicht */
  M.nadel = function (x, y, h, breite, farbe, alpha, ohneLicht) {
    var b = breite || 1.6 * this.px;
    this.vieleck([x - b / 2, y, x + b / 2, y, x + b * 0.2, y + h, x - b * 0.2, y + h], farbe || [150, 155, 160], alpha);
    if (!ohneLicht) this.glut(x, y + h, 0.28, ROT, 0.95);
  };
  /* Wassertank auf dem Dach (New York): Fass auf Beinen mit Kegeldach */
  M.tank = function (x, y, g, alpha) {
    this.strich(function (k) { k.moveTo(x - g * 0.3, y); k.lineTo(x - g * 0.3, y + g * 0.4); k.moveTo(x + g * 0.3, y); k.lineTo(x + g * 0.3, y + g * 0.4); }, [52, 50, 48], Math.max(this.px, g * 0.07), alpha);
    this.kasten(x - g * 0.42, y + g * 0.35, g * 0.84, g * 0.62, this.hl(x - g * 0.42, x + g * 0.42, [84, 66, 50], [128, 102, 78], [74, 58, 46]), alpha);
    this.vieleck([x - g * 0.46, y + g * 0.97, x + g * 0.46, y + g * 0.97, x, y + g * 1.3], [70, 62, 56], alpha);
  };
  /* kleines Haus: mit Satteldach (trauf- oder giebelständig) oder flach; Schattenseite je nach Sonne */
  M.haus = function (x, b, h, farbe, dach, alpha, anteil) {
    var y0 = -0.2, a = alpha === undefined ? 1 : alpha, px = this.px, c = this.c, z = this.z, L = sonnenLicht(x), H = h - y0;
    var wand = ton(farbe, L.k * (0.94 + 0.12 * z())), gross = b > 6 * px, giebel = dach && b < 0.95 && z() < 0.38;
    if (giebel) {
      var hg = b * 0.4, dg = hell(dach, 0.84 * L.k);
      this.form(function (k) { k.moveTo(x - b / 2, y0); k.lineTo(x + b / 2, y0); k.lineTo(x + b / 2, h); k.lineTo(x, h + hg); k.lineTo(x - b / 2, h); k.closePath(); }, this.vl(y0, h + hg, hell(wand, 0.9), hell(wand, 1.05)), a);
      this.strich(function (k) { k.moveTo(x - b * 0.56, h - hg * 0.12); k.lineTo(x, h + hg); k.lineTo(x + b * 0.56, h - hg * 0.12); }, dg, Math.max(1.2 * px, b * 0.09), a);
    } else {
      this.kasten(x - b / 2, y0, b, H, this.vl(y0, h, hell(wand, 0.9), hell(wand, 1.04)), a);
      if (gross) { c.fillStyle = "rgba(8,14,30," + 0.17 * a + ")"; c.fillRect(L.s > 0 ? x + b * 0.26 : x - b / 2, y0, b * 0.24, H); }     // Schattenseite
      if (dach) {
        var hd = b * (0.26 + 0.1 * z()), dk = ton(dach, (L.k + 0.06) * (0.9 + 0.2 * z()));
        this.vieleck([x - b * 0.56, h, x + b * 0.56, h, x + b * 0.32, h + hd, x - b * 0.32, h + hd], this.vl(h, h + hd, hell(dk, 0.84), hell(dk, 1.1)), a);
        c.fillStyle = "rgba(8,12,24," + 0.26 * a + ")"; c.fillRect(x - b / 2, h - Math.max(px, 0.035), b, Math.max(px, 0.035));              // Schatten unter der Traufe
        if (gross && z() < 0.5) this.kasten(x + b * (z() - 0.5) * 0.4, h + hd * 0.55, Math.max(1.5 * px, b * 0.08), hd * 0.75, [140, 100, 86], a);
      } else {
        c.fillStyle = "rgba(8,12,24," + 0.24 * a + ")"; c.fillRect(x - b / 2, h - Math.max(px, 0.04), b, Math.max(px, 0.04));                // Attika
        if (gross && z() < 0.35) this.kasten(x - b * 0.3 + b * 0.4 * z(), h, b * 0.22, 0.07, hell(farbe, 0.66 * L.k), a);                    // Klimagerät
      }
    }
    if (b > 5 * px) this.raster(x - b * 0.4, y0 + 0.08, b * 0.8, H - 0.12, gross ? "loch" : "band", { zb: Math.max(0.12, b / 4), zh: Math.max(0.12, H / 3), anteil: anteil === undefined ? 0.35 : anteil, band: 0.3, alpha: a });
  };
  /* Teppich aus kleinen Häusern zwischen x1 und x2. o: n, h0, h1, farben, dach, dunst, frei: [a, b], tank (Anteil mit Wassertank) */
  M.haeuser = function (x1, x2, o) {
    for (var i = 0; i < o.n; i++) {
      var x = x1 + (x2 - x1) * this.z(), b = (o.b0 || 0.35) + (o.b1 || 0.6) * this.z(), h = o.h0 + (o.h1 - o.h0) * this.z() * this.z();
      if (o.frei && x > o.frei[0] && x < o.frei[1]) h = Math.min(h, o.h0 * 0.8 + 0.05);
      this.haus(x, b, h, this.wahl(o.farben || STEIN), o.dach === null ? null : (o.dach || DACH), 1 - (o.dunst || 0), o.anteil);
      if (o.tank && b > 0.55 && this.z() < o.tank) this.tank(x + b * 0.2 * (this.z() - 0.5), h, 0.2 + 0.08 * this.z(), 1 - (o.dunst || 0));
    }
  };
  /* geschlossene Häuserzeile (Blockrand): Fassaden mit einzelnen Fenstern, Läden im Erdgeschoss, Gesims, Dach mit Gauben.
     o: h0, h1, b0, b1, farben, dach (Farbe oder null), mansarde, frei: [a, b], y0, dunst, anteil */
  M.zeile = function (x1, x2, o) {
    var x = x1, z = this.z, c = this.c, l = this.l, px = this.px, i;
    while (x < x2) {
      var b = (o.b0 || 1.3) + ((o.b1 || 3.0) - (o.b0 || 1.3)) * z(), h = o.h0 + (o.h1 - o.h0) * z(), f = this.wahl(o.farben || STEIN.concat(WEISS)), a = 1 - (o.dunst || 0);
      var L = sonnenLicht(x + b / 2), yb = o.y0 === undefined ? 0 : Math.max(0, o.y0 + 0.25);
      if (o.frei && x + b > o.frei[0] && x < o.frei[1]) h = o.h0 * 0.55;
      this.turm(x + b / 2, b + px, h, { farbe: f, art: "loch", zb: o.zb || 0.27, zh: o.zh || 0.27, anteil: o.anteil === undefined ? 0.3 : o.anteil, band: 0.32, seite: 0, dunst: o.dunst, y0: o.y0 });
      if (h - yb > 0.7 && z() < 0.6) {            // Laden: dunkles Schaufenster, Markise, abends hell
        c.fillStyle = "rgba(20,28,42," + 0.5 * a + ")"; c.fillRect(x + b * 0.06, yb + 0.02, b * 0.88, 0.2);
        if (z() < 0.6) { c.fillStyle = css(this.wahl(BUNT), 0.85 * a); c.fillRect(x + b * 0.06, yb + 0.2, b * 0.88, 0.05); }
        for (i = 0; i < 3; i++) if (z() < 0.7) { l.fillStyle = css(WARM, (0.5 + 0.4 * z()) * a); l.fillRect(x + b * (0.08 + 0.29 * i), yb + 0.04, b * 0.25, 0.16); }
      }
      c.fillStyle = "rgba(255,255,255," + 0.2 * a + ")"; c.fillRect(x, h - 0.07, b, 0.035);                                       // Gesims
      c.fillStyle = "rgba(10,16,30," + 0.28 * a + ")"; c.fillRect(x, h - 0.11, b, 0.035); c.fillRect(x + b - px * 0.5, yb, px, h - yb);      // Schatten darunter, Fuge zum Nachbarn
      if (o.dach !== null) {
        var d = ton(o.dach || DACH, (L.k + 0.05) * (0.9 + 0.2 * z())), hd = o.mansarde ? 0.36 : 0.22 + 0.2 * z(), ein = o.mansarde ? 0.1 : 0.02;
        this.vieleck([x, h, x + b, h, x + b - ein, h + hd, x + ein, h + hd], this.vl(h, h + hd, hell(d, 0.86), hell(d, 1.1)), a);
        if (hd > 0.27 && b > 1.1) for (var xd = x + 0.3 + 0.2 * z(); xd < x + b - 0.3; xd += 0.5 + 0.3 * z()) {              // Gauben
          if (z() < 0.3) continue;
          this.kasten(xd - 0.07, h + 0.04, 0.14, 0.15, hell(f, L.k), a);
          c.fillStyle = "rgba(20,28,42," + 0.6 * a + ")"; c.fillRect(xd - 0.04, h + 0.06, 0.08, 0.1);
          this.vieleck([xd - 0.1, h + 0.19, xd + 0.1, h + 0.19, xd, h + 0.27], hell(d, 0.8), a);
          if (z() < 0.25) { l.fillStyle = css(WARM, 0.7 * a); l.fillRect(xd - 0.04, h + 0.06, 0.08, 0.1); }
        }
        if (z() < 0.7) this.kasten(x + b * (0.15 + 0.7 * z()), h + hd, 0.13, 0.18, [150, 104, 88], a);       // Schornstein
        if (b > 2 && z() < 0.5) this.vieleck([x + b * 0.4, h, x + b * 0.6, h, x + b * 0.5, h + hd + 0.25], hell(d, 0.8), a);   // Giebel
      }
      x += b;
    }
  };
  /* Hochhäuser zwischen x1 und x2, hinten hoch und dunstig, vorn niedriger. Die hohen bekommen verschiedene
     Abschlüsse: Staffelgeschosse, Aufsatz mit Antenne, Schrägdach, Pyramide, Krone.
     o: n, h0, h1, b0, b1, farben, dunst, frei: [a, b], anteil, pot, tank */
  M.skyline = function (x1, x2, o) {
    var self = this, liste = [], i;
    for (i = 0; i < o.n; i++) liste.push({ x: x1 + (x2 - x1) * this.z(), h: o.h0 + (o.h1 - o.h0) * Math.pow(this.z(), o.pot || 2.4), b: (o.b0 || 0.7) + ((o.b1 || 1.9) - (o.b0 || 0.7)) * this.z(), d: this.z() });
    liste.sort(function (p, q) { return q.h - p.h; });
    liste.forEach(function (t) {
      if (o.frei && t.x > o.frei[0] && t.x < o.frei[1]) return;
      var dunst = (o.dunst || 0) + 0.22 * t.d, f = self.wahl(o.farben || GLAS), art = self.z(), a = 1 - dunst, L = sonnenLicht(t.x);
      var glasig = f[2] > f[0] + 6, w = self.z(), fas = glasig ? (w < 0.5 ? "glas" : w < 0.8 ? "band" : "pfeiler") : (w < 0.6 ? "loch" : w < 0.85 ? "pfeiler" : "band");
      var opt = { farbe: f, dunst: dunst, anteil: o.anteil, y0: o.y0, art: fas };
      if (t.h > o.h0 + 0.45 * (o.h1 - o.h0)) {
        if (art < 0.2) {                 // Staffelgeschosse wie bei den alten Wolkenkratzern
          var h1 = t.h * 0.78, h2 = t.h * 0.92;
          self.turm(t.x, t.b, h1, opt);
          self.turm(t.x, t.b * 0.7, h2, mit(opt, { y0: h1 })); self.turm(t.x, t.b * 0.42, t.h, mit(opt, { y0: h2 }));
          if (self.z() < 0.6) self.nadel(t.x, t.h, 0.7 + self.z(), 0, null, a);
        } else if (art < 0.36) { self.turm(t.x, t.b, t.h, opt); self.turm(t.x, t.b * 0.6, t.h + 0.5, mit(opt, { y0: t.h, fenster: false })); self.nadel(t.x, t.h + 0.5, 0.9 + self.z(), 0, null, a); }
        else if (art < 0.5) { self.turm(t.x, t.b, t.h, opt); self.nadel(t.x + t.b * 0.2, t.h, 0.7 + self.z(), 0, null, a); }
        else if (art < 0.62) {           // Schrägdach, Seite je nach Zufall
          self.turm(t.x, t.b, t.h, opt);
          var re = self.z() < 0.5 ? 1 : -1;
          self.vieleck([t.x - t.b / 2, t.h, t.x + t.b / 2, t.h, t.x + re * t.b / 2, t.h + 0.25 + 0.3 * self.z()], ton(f, L.k * 1.1), a);
        } else if (art < 0.72) {         // Pyramide mit Spitze
          self.turm(t.x, t.b, t.h, opt);
          self.vieleck([t.x - t.b / 2, t.h, t.x + t.b / 2, t.h, t.x, t.h + t.b * 0.7], ton(f, L.k * 0.9), a);
          self.vieleck([t.x, t.h, t.x + t.b / 2, t.h, t.x, t.h + t.b * 0.7], ton(f, L.k * 0.72), a * 0.9);
          self.nadel(t.x, t.h + t.b * 0.7, 0.5, 0, null, a);
        } else if (art < 0.8) {          // Krone: beleuchteter Dachrand
          self.turm(t.x, t.b, t.h, opt);
          self.kasten(t.x - t.b * 0.5, t.h, t.b, 0.12, ton(f, L.k * 1.15), a);
          self.leucht(function (k) { k.rect(t.x - t.b * 0.5, t.h + 0.02, t.b, 0.07); }, self.z() < 0.5 ? KALT : WARM, 0.7 * a);
        } else self.turm(t.x, t.b, t.h, opt);
      } else {
        self.turm(t.x, t.b, t.h, opt);
        if (art < 0.25) self.kasten(t.x - t.b * 0.2, t.h, t.b * 0.4, 0.14, hell(f, 0.8 * L.k), a);
        else if (o.tank && !glasig && art < 0.25 + o.tank) self.tank(t.x + t.b * 0.2 * (self.z() - 0.5), t.h, 0.26 + 0.1 * self.z(), a);
      }
    });
  };
  /* Bäume */
  /* Baumkrone als Haufen von Blatt-Klecksen: unten dunkel, oben hell (Licht vom Himmel). n: Zahl der Kleckse */
  M.krone = function (x, y, rx, ry, farbe, alpha, n) {
    var z = this.z, f = farbe || LAUB, liste = [], i, gr = Math.min(rx, ry) * (n > 40 ? 0.8 : 1.25);
    for (i = 0; i < n; i++) {
      var w = z() * 6.2832, r = Math.sqrt(z()), py = Math.sin(w) * r;
      liste.push([Math.cos(w) * r, py, 0.16 + 0.2 * z(), 0.5 + 0.5 * py + 0.5 * (z() - 0.5)]);
    }
    liste.sort(function (a, b) { return a[3] - b[3]; });
    for (i = 0; i < n; i++) { var q = liste[i]; this.kreis(x + q[0] * rx * 0.86, y + q[1] * ry * 0.86, gr * q[2], hell(f, 0.6 + 0.66 * Math.max(0, Math.min(1, q[3]))), alpha); }
  };
  M.laubbaum = function (x, y, h, farbe, alpha) {
    var f = farbe || LAUB;
    this.vieleck([x - h * 0.035, y, x + h * 0.035, y, x + h * 0.018, y + h * 0.5, x - h * 0.018, y + h * 0.5], [62, 48, 38], alpha);
    if (h > 3) this.strich(function (k) { k.moveTo(x, y + h * 0.36); k.lineTo(x - h * 0.16, y + h * 0.6); k.moveTo(x, y + h * 0.42); k.lineTo(x + h * 0.15, y + h * 0.64); }, [62, 48, 38], h * 0.02, alpha);
    this.krone(x, y + h * 0.66, h * 0.3, h * 0.32, f, alpha, h > 4 ? 110 : h > 1.5 ? 30 : 10);
  };
  /* Dunst: legt über alles bisher Gemalte einen hellen Schleier, am Horizont am dichtesten.
     Trennt ferne Schichten von dem, was danach davor gemalt wird. */
  M.dunst = function (staerke, hoch, farbe) {
    var c = this.c, g = c.createLinearGradient(0, -0.5, 0, hoch || 8), f = farbe || [190, 206, 228];
    g.addColorStop(0, css(f, staerke)); g.addColorStop(1, css(f, staerke * 0.3));
    c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = g; c.fillRect(-180, ALT_MIN, 360, ALT_MAX - ALT_MIN); c.restore();
  };
  /* Großer Baum im Vordergrund: Fuß D Meter entfernt, H Meter hoch.
     art: "laub" | "nadel" | "palme" | "eukalyptus" */
  M.grosserBaum = function (x, D, H, art, farbe) {
    var m = Math.atan(1 / D) / GRAD, y0 = -AUGE * m, z = this.z, self = this, i, rinde = [70, 54, 42];
    /* Die Krone muss unter dem oberen Rand des Panoramas bleiben, sonst wird sie abgeschnitten */
    var h = Math.min(H * m, (ALT_MAX - y0 - 1.5) / (art === "palme" ? 1.22 : art === "nadel" ? 1.05 : 1.0));
    this.form(function (k) { k.ellipse(x, y0, h * 0.11, 0.2 * m, 0, 0, 6.2832); }, [0, 0, 0], 0.3);          // Schatten am Fuß
    if (art === "palme") {
      /* große Palme: geschwungener Stamm mit Ringen, Wedel aus Mittelrippe und hängenden Fiedern */
      var kx = x + h * 0.07 * (z() - 0.5), ky = y0 + h, bieg = (kx - x) * 0.3;
      this.form(function (k) {
        k.moveTo(x - h * 0.03, y0); k.quadraticCurveTo(x - h * 0.013 + bieg, y0 + h * 0.55, kx - h * 0.014, ky);
        k.lineTo(kx + h * 0.014, ky); k.quadraticCurveTo(x + h * 0.016 + bieg, y0 + h * 0.55, x + h * 0.03, y0); k.closePath();
      }, this.hl(x - h * 0.03, x + h * 0.03, [84, 68, 50], [132, 110, 84], [92, 74, 54]));
      this.strich(function (k) {
        for (i = 1; i < 26; i++) { var t = i / 26, sx = x + 2 * (1 - t) * t * bieg * 1.7 + t * t * (kx - x), hb = h * (0.028 - 0.014 * t); k.moveTo(sx - hb, y0 + h * t); k.lineTo(sx + hb, y0 + h * t - h * 0.006); }
      }, [62, 48, 36], Math.max(this.px, h * 0.004), 0.55);
      for (i = 0; i < 14; i++) {
        (function (i) {
          var w = (i / 13 - 0.5) * 4.1 + (z() - 0.5) * 0.25, lang = h * (0.3 + 0.08 * z()), sw = Math.sin(w), cw = Math.cos(w);
          var ex = kx + sw * lang, ey = ky + cw * lang * 0.5 - Math.abs(sw) * lang * 0.45, cx = kx + sw * lang * 0.5, cy = ky + cw * lang * 0.5 + lang * 0.24;
          var gr = hell([52, 96, 46], 0.72 + 0.5 * z());
          self.strich(function (k) {
            for (var t = 0.12; t <= 1.001; t += 0.045) {
              var u = 1 - t, px = u * u * kx + 2 * u * t * cx + t * t * ex, py = u * u * ky + 2 * u * t * cy + t * t * ey;
              var tx = 2 * u * (cx - kx) + 2 * t * (ex - cx), ty = 2 * u * (cy - ky) + 2 * t * (ey - cy), tl = Math.sqrt(tx * tx + ty * ty) || 1;
              var fl = lang * 0.24 * Math.pow(Math.sin(3.1416 * (0.08 + 0.9 * t)), 0.6);
              k.moveTo(px, py); k.lineTo(px - ty / tl * fl * 0.55 + tx / tl * fl * 0.3, py + tx / tl * fl * 0.55 - fl * 0.62);
              k.moveTo(px, py); k.lineTo(px + ty / tl * fl * 0.55 + tx / tl * fl * 0.3, py - tx / tl * fl * 0.55 - fl * 0.62);
            }
          }, gr, Math.max(self.px, h * 0.007), 0.95);
          self.strich(function (k) { k.moveTo(kx, ky); k.quadraticCurveTo(cx, cy, ex, ey); }, hell(gr, 0.8), Math.max(1.2 * self.px, h * 0.011));
        })(i);
      }
      this.kreis(kx, ky, h * 0.03, [70, 58, 40]);
      return;
    }
    if (art === "nadel") {
      var gruen = farbe || NADEL;
      this.kasten(x - h * 0.014, y0, h * 0.028, h * 0.16, rinde);
      for (i = 0; i < 11; i++) {
        var t = i / 11, yb = y0 + h * (0.1 + 0.8 * t), br = h * 0.21 * (1 - 0.86 * t) * (0.86 + 0.28 * z()), hs = h * 0.2;
        this.vieleck([x - br, yb, x - br * 0.45, yb + hs * 0.22, x + br * 0.5, yb + hs * 0.2, x + br, yb, x, yb + hs], hell(gruen, 0.78 + 0.5 * t));
        this.vieleck([x - br, yb, x - br * 0.45, yb + hs * 0.22, x, yb + hs * 0.3, x, yb + hs], hell(gruen, 0.6 + 0.4 * t));
      }
      return;
    }
    if (art === "eukalyptus") {
      var hellR = [214, 204, 190], gr = farbe || [100, 120, 84];
      this.strich(function (k) { k.moveTo(x, y0); k.quadraticCurveTo(x + h * 0.07, y0 + h * 0.4, x - h * 0.03, y0 + h * 0.66); k.moveTo(x + h * 0.03, y0 + h * 0.36); k.quadraticCurveTo(x + h * 0.14, y0 + h * 0.5, x + h * 0.2, y0 + h * 0.68); k.moveTo(x + h * 0.015, y0 + h * 0.46); k.lineTo(x - h * 0.2, y0 + h * 0.7); }, hellR, h * 0.03);
      [[-0.03, 0.78, 0.2], [0.2, 0.76, 0.15], [-0.21, 0.76, 0.14], [0.06, 0.9, 0.13]].forEach(function (q) { self.krone(x + q[0] * h, y0 + q[1] * h, q[2] * h, q[2] * h * 0.75, gr, 0.93, 46); });
      return;
    }
    var laub = farbe || LAUB;
    this.form(function (k) {
      k.moveTo(x - h * 0.05, y0); k.quadraticCurveTo(x - h * 0.028, y0 + h * 0.1, x - h * 0.024, y0 + h * 0.5);
      k.lineTo(x + h * 0.024, y0 + h * 0.5); k.quadraticCurveTo(x + h * 0.028, y0 + h * 0.1, x + h * 0.05, y0); k.closePath();
    }, this.hl(x - h * 0.05, x + h * 0.05, hell(rinde, 0.7), hell(rinde, 1.15), hell(rinde, 0.8)));
    this.strich(function (k) {
      k.moveTo(x, y0 + h * 0.34); k.quadraticCurveTo(x - h * 0.1, y0 + h * 0.46, x - h * 0.24, y0 + h * 0.6);
      k.moveTo(x, y0 + h * 0.4); k.quadraticCurveTo(x + h * 0.1, y0 + h * 0.5, x + h * 0.25, y0 + h * 0.62);
      k.moveTo(x, y0 + h * 0.46); k.lineTo(x - h * 0.06, y0 + h * 0.72); k.moveTo(x, y0 + h * 0.46); k.lineTo(x + h * 0.09, y0 + h * 0.74);
    }, hell(rinde, 0.85), h * 0.02);
    this.krone(x - h * 0.2, y0 + h * 0.58, h * 0.2, h * 0.17, hell(laub, 0.9), 1, 90);
    this.krone(x + h * 0.22, y0 + h * 0.6, h * 0.19, h * 0.17, hell(laub, 0.92), 1, 90);
    this.krone(x, y0 + h * 0.7, h * 0.34, h * 0.29, laub, 1, 320);
    for (i = 0; i < 160; i++) { var w = z() * 6.2832, r = Math.sqrt(z()); this.kreis(x + Math.cos(w) * r * h * 0.32, y0 + h * 0.7 + Math.sin(w) * r * h * 0.27, h * 0.011, hell(laub, 0.7 + 0.8 * z()), 0.9); }
  };
  /* Mensch von hinten, D Meter entfernt, schaut zur Sonne hinauf.
     o: gross (m), jacke, hose, haar, haut, arm: "brille" | "zeigt" | "unten", hut */
  M.person = function (x, D, o) {
    o = o || {};
    var m = Math.atan(1 / D) / GRAD, y0 = -AUGE * m, s = (o.gross || 1.75) * m, self = this;
    var jacke = o.jacke || [60, 90, 140], hose = o.hose || [50, 56, 70], haar = o.haar || [60, 44, 30], haut = o.haut || [222, 180, 150];
    function Y(a) { return y0 + a * s; }
    this.form(function (k) { k.ellipse(x, y0, s * 0.2, s * 0.028, 0, 0, 6.2832); }, [0, 0, 0], 0.32);
    this.vieleck([x - 0.118 * s, Y(0.52), x - 0.008 * s, Y(0.52), x - 0.022 * s, Y(0.02), x - 0.1 * s, Y(0.02)], hose);
    this.vieleck([x + 0.118 * s, Y(0.52), x + 0.008 * s, Y(0.52), x + 0.022 * s, Y(0.02), x + 0.1 * s, Y(0.02)], hell(hose, 0.86));
    this.kasten(x - 0.11 * s, y0, 0.1 * s, 0.03 * s, [30, 30, 32]); this.kasten(x + 0.012 * s, y0, 0.1 * s, 0.03 * s, [30, 30, 32]);
    /* hängender Arm zuerst (liegt hinter dem Rumpf), dann Rumpf, Hals, Kopf */
    this.strich(function (k) { k.moveTo(x - 0.15 * s, Y(0.79)); k.lineTo(x - 0.172 * s, Y(0.5)); if (o.arm === "unten") { k.moveTo(x + 0.15 * s, Y(0.79)); k.lineTo(x + 0.172 * s, Y(0.5)); } }, hell(jacke, 0.82), 0.058 * s);
    this.form(function (k) {
      k.moveTo(x - 0.128 * s, Y(0.5)); k.lineTo(x + 0.128 * s, Y(0.5)); k.lineTo(x + 0.158 * s, Y(0.79)); k.quadraticCurveTo(x + 0.15 * s, Y(0.84), x + 0.07 * s, Y(0.85));
      k.lineTo(x - 0.07 * s, Y(0.85)); k.quadraticCurveTo(x - 0.15 * s, Y(0.84), x - 0.158 * s, Y(0.79)); k.closePath();
    }, this.hl(x - 0.16 * s, x + 0.16 * s, hell(jacke, 0.8), hell(jacke, 1.1), hell(jacke, 0.9)));
    this.kasten(x - 0.03 * s, Y(0.84), 0.06 * s, 0.04 * s, hell(haut, 0.88));
    this.kreis(x, Y(0.925), 0.066 * s, haar);
    if (o.hut) { this.form(function (k) { k.ellipse(x, Y(0.955), 0.13 * s, 0.022 * s, 0, 0, 6.2832); }, o.hut); this.bogen(x, Y(0.955), 0.07 * s, 0.05 * s, hell(o.hut, 0.92)); }
    if (o.arm === "brille" || o.arm === undefined) {
      this.strich(function (k) { k.moveTo(x + 0.15 * s, Y(0.79)); k.lineTo(x + 0.245 * s, Y(0.73)); k.lineTo(x + 0.09 * s, Y(0.925)); }, hell(jacke, 0.9), 0.055 * s);
      this.kreis(x + 0.082 * s, Y(0.93), 0.027 * s, haut);
    } else if (o.arm === "zeigt") {
      this.strich(function (k) { k.moveTo(x + 0.15 * s, Y(0.79)); k.lineTo(x + 0.25 * s, Y(0.92)); k.lineTo(x + 0.33 * s, Y(1.07)); }, hell(jacke, 0.9), 0.052 * s);
      this.kreis(x + 0.335 * s, Y(1.085), 0.025 * s, haut);
    }
  };
  /* Fernrohr auf einem Dreibein, D Meter entfernt; zeigt schräg hinauf zur Bildmitte (zur Sonne) */
  M.stativ = function (x, D, hoch) {
    var m = Math.atan(1 / D) / GRAD, y0 = -AUGE * m, eisen = [44, 46, 52], vz = x > 0 ? -1 : 1, yk = y0 + (hoch || 1.3) * m, self = this;
    this.form(function (k) { k.ellipse(x, y0, 0.5 * m, 0.05 * m, 0, 0, 6.2832); }, [0, 0, 0], 0.26);
    this.strich(function (k) { [-0.46, 0.44, 0.08].forEach(function (q, i) { k.moveTo(x, yk); k.lineTo(x + q * m, y0 + (i === 2 ? 0.07 * m : 0)); }); }, eisen, 0.045 * m);
    this.kasten(x - 0.05 * m, yk - 0.03 * m, 0.1 * m, 0.14 * m, eisen);
    var ax = x - vz * 0.28 * m, ay = yk + 0.0 * m, bx = x + vz * 0.36 * m, by = yk + 0.62 * m;
    this.strich(function (k) { k.moveTo(ax, ay); k.lineTo(bx, by); }, [226, 228, 232], 0.13 * m);
    this.strich(function (k) { k.moveTo(bx - vz * 0.07 * m, by - 0.11 * m); k.lineTo(bx, by); }, [60, 62, 70], 0.15 * m);
    this.strich(function (k) { k.moveTo(ax, ay); k.lineTo(ax - vz * 0.07 * m, ay - 0.1 * m); }, eisen, 0.06 * m);
    this.kreis(bx + vz * 0.04 * m, by + 0.065 * m, 0.085 * m, [236, 168, 60]);          // Sonnenfilter vor der Öffnung
  };
  M.tanne = function (x, y, h, farbe, alpha) {
    var f = farbe || NADEL;
    this.vieleck([x - h * 0.19, y + h * 0.1, x + h * 0.19, y + h * 0.1, x, y + h], f, alpha);
    this.vieleck([x - h * 0.19, y + h * 0.1, x, y + h * 0.1, x, y + h], hell(f, 0.75), alpha);
  };
  M.palme = function (x, y, h, alpha) {
    var z = this.z, kx = x + h * 0.12 * (z() - 0.5), i;
    this.strich(function (k) { k.moveTo(x, y); k.quadraticCurveTo(x + (kx - x) * 0.2, y + h * 0.6, kx, y + h); }, [78, 62, 46], Math.max(1.4 * this.px, h * 0.035), alpha);
    for (i = 0; i < 9; i++) {
      var w = (i / 8 - 0.5) * 3.6 + (z() - 0.5) * 0.3, lx = Math.sin(w) * h * 0.36, ly = Math.cos(w) * h * 0.2 - Math.abs(Math.sin(w)) * h * 0.14;
      (function (lx, ly) {
        this.strich(function (k) { k.moveTo(kx, y + h); k.quadraticCurveTo(kx + lx * 0.6, y + h + Math.max(ly, 0) + h * 0.12, kx + lx, y + h + ly); }, [48, 84, 44], Math.max(1.6 * this.px, h * 0.03), alpha);
      }).call(this, lx, ly);
    }
  };
  /* Waldsaum oder Baumreihe: Kronen entlang der Linie f */
  M.baeume = function (x1, x2, f, o) {
    o = o || {};
    for (var x = x1; x < x2; x += (o.abstand || 0.6) * (0.5 + this.z())) {
      var h = (o.h || 0.9) * (0.6 + 0.7 * this.z()), y = typeof f === "function" ? f(x) : f;
      if (o.nadel) this.tanne(x, y - h * 0.1, h, o.farbe, o.alpha); else this.laubbaum(x, y - h * 0.08, h, o.farbe, o.alpha);
    }
  };
  /* Laterne im Vordergrund */
  M.laterne = function (x, h) {
    this.kasten(x - 0.09, ALT_MIN, 0.18, h - ALT_MIN, [38, 40, 44]);
    this.vieleck([x - 0.5, h, x + 0.5, h, x + 0.3, h + 0.5, x - 0.3, h + 0.5], [38, 40, 44]);
    this.leucht(function (k) { k.rect(x - 0.42, h - 0.22, 0.84, 0.22); }, [255, 226, 170]);
    this.glut(x, h - 0.1, 5.5, WARM, 0.9);
  };
  /* Lichterkette am Ufer: kleine Lampen entlang y */
  M.uferlichter = function (x1, x2, y, abstand, st) {
    for (var x = x1; x < x2; x += abstand * (0.7 + 0.6 * this.z())) this.glut(x, y, 0.16 + 0.1 * this.z(), this.z() < 0.8 ? WARM : KALT, st || 0.9);
  };
  /* fernes Ufer (Abstand D in m) als Streifen, vorn |x| < 89° */
  M.ufer = function (D, farbe, hoch) {
    var px = this.px;
    this.form(function (k) {
      k.moveTo(-89, hoch || 0.06);
      for (var x = -89; x <= 89; x += px * 4) k.lineTo(x, -Math.atan(AUGE * Math.cos(x * GRAD) / D) / GRAD - 0.03);
      k.lineTo(89, hoch || 0.06); k.closePath();
    }, farbe);
  };
  /* ferne Stadt im Dunst: blaugraue Umrisse hinter der eigentlichen Skyline. o: n, h0, h1, alpha, frei */
  M.fernstadt = function (x1, x2, o) {
    for (var i = 0; i < o.n; i++) {
      var x = x1 + (x2 - x1) * this.z(), b = 0.5 + 1.3 * this.z(), h = o.h0 + (o.h1 - o.h0) * Math.pow(this.z(), 2), a = (o.alpha || 0.5) * (0.75 + 0.25 * this.z());
      if (o.frei && x > o.frei[0] && x < o.frei[1]) continue;
      this.kasten(x - b / 2, -0.2, b, h + 0.2, misch([158, 172, 192], [122, 138, 162], this.z()), a);
      if (this.z() < 0.3) this.kasten(x - b * 0.25, h, b * 0.5, 0.18, [130, 146, 168], a);
      for (var j = 0; j < 5; j++) { this.l.fillStyle = css(WARM, 0.35 * this.z()); this.l.fillRect(x - b * 0.4 + b * 0.8 * this.z(), h * this.z() * 0.9, 0.08, 0.06); }
    }
  };
  /* Uferpromenade am eigenen Ufer (Wasserkante D Meter vor dir): Geländer und Laternen in richtiger Perspektive.
     o: gelaender: false, laternen: false, farbe */
  M.promenade = function (D, o) {
    o = o || {};
    var self = this, S = 72, eisen = o.farbe || [46, 50, 56], s;
    function P(q, z) { return [Math.atan2(q, D) / GRAD, Math.atan2(z - AUGE, Math.sqrt(q * q + D * D)) / GRAD]; }
    function band(z0, z1, farbe) {
      self.form(function (k) {
        var q, p = P(-S, z0); k.moveTo(p[0], p[1]);
        for (q = -S; q <= S; q += 0.5) { p = P(q, z0); k.lineTo(p[0], p[1]); }
        for (q = S; q >= -S; q -= 0.5) { p = P(q, z1); k.lineTo(p[0], p[1]); }
        k.closePath();
      }, farbe);
    }
    function pfosten(q, b, z1, farbe) { var a = P(q - b, 0), c = P(q + b, 0), d = P(q + b, z1), e = P(q - b, z1); self.vieleck([a[0], a[1], c[0], c[1], d[0], d[1], e[0], e[1]], farbe); }
    if (o.gelaender !== false) {
      band(0.52, 0.56, eisen); band(1.02, 1.09, eisen);
      for (s = -S; s <= S; s += 2) pfosten(s, 0.035, 1.05, eisen);
    }
    if (o.laternen !== false) [-68, -54, -40, -26, -12, 12, 26, 40, 54, 68].forEach(function (q) {
      var kopf = P(q, 4.5), weit = Math.sqrt(q * q + D * D), m = Math.atan(1 / weit) / GRAD;      // m: Grad je Meter in dieser Entfernung
      pfosten(q, 0.045, 4.5, eisen);
      self.form(function (k) { k.ellipse(kopf[0], kopf[1] + 0.05 * m, 0.34 * m, 0.09 * m, 0, 0, 6.2832); }, eisen);
      self.leucht(function (k) { k.ellipse(kopf[0], kopf[1] - 0.02 * m, 0.26 * m, 0.05 * m, 0, 0, 6.2832); }, [255, 236, 190]);
      self.glut(kopf[0], kopf[1] - 0.05 * m, Math.min(3.4, 3.2 * m), WARM, 0.8);
    });
  };
  /* Ausflugsschiff auf dem Wasser: x Azimut, D Abstand in m, lang Länge in m */
  M.schiff = function (x, D, lang) {
    var m = Math.atan(1 / D) / GRAD, y0 = -AUGE * m, L = lang * m, weiss = [238, 238, 234];
    this.vieleck([x - L / 2, y0, x + L / 2 - 1.2 * m, y0, x + L / 2 + 0.6 * m, y0 + 1.5 * m, x - L / 2, y0 + 1.5 * m], [52, 66, 92]);
    this.kasten(x - L / 2, y0 + 1.3 * m, L + 0.5 * m, 0.25 * m, weiss);
    this.kasten(x - L * 0.44, y0 + 1.5 * m, L * 0.8, 2.3 * m, weiss);
    this.c.fillStyle = "rgba(30,44,66,0.75)"; this.c.fillRect(x - L * 0.42, y0 + 2.3 * m, L * 0.76, 1.0 * m);
    this.kasten(x - L * 0.4, y0 + 3.8 * m, L * 0.6, 0.12 * m, [200, 200, 196]);
    for (var i = 0; i < 14; i++) if (this.z() < 0.8) { this.l.fillStyle = css(WARM, 0.9); this.l.fillRect(x - L * 0.42 + (i + 0.15) * L * 0.76 / 14, y0 + 2.3 * m, L * 0.76 / 14 * 0.7, 1.0 * m); }
  };
  /* Nahes Wohnhaus (etwa 60 m entfernt, hinter dem Betrachter): groß genug für einzelne Fenster mit Rahmen,
     Fensterbank, Vorhang und Spiegelung, dazu Haustür oder Laden, Balkone, Ziegeldach mit Gauben oder
     Flachdach mit Wassertank und Feuerleiter. x Mitte, b Breite, h Traufhöhe (Grad).
     o: farbe, dach (Farbe oder null = Flachdach) */
  M.wohnhaus = function (x, b, h, o) {
    o = o || {};
    var c = this.c, l = this.l, z = this.z, self = this, y0 = -1.7, x0 = x - b / 2, L = sonnenLicht(x), i, j;
    var roh = o.farbe || STEIN[0], f = ton(roh, L.k * (0.95 + 0.1 * z())), backstein = roh[0] > roh[2] * 1.3 && roh[0] < 190;
    var eisen = [44, 48, 54], rahmen = backstein || z() < 0.7 ? [238, 236, 228] : [92, 70, 54], bank = [222, 218, 208];
    this.kasten(x0, y0 - 0.7, b, h - y0 + 0.7, this.vl(y0, h, hell(f, 0.86), hell(f, 1.05)));
    if (backstein) { c.fillStyle = "rgba(44,22,16,0.12)"; for (var yy = y0; yy < h; yy += 0.15) c.fillRect(x0, yy, b, 0.04); }      // Lagerfugen
    else { c.fillStyle = "rgba(255,255,255,0.05)"; for (i = 0; i < 5; i++) c.fillRect(x0 + b * z(), y0, 0.3 + z(), h - y0); }        // Putz: leichte Streifen
    c.fillStyle = "rgba(18,20,28,0.26)"; c.fillRect(x0, y0 - 0.7, b, 1.15);                                                           // Sockel
    var ny = Math.max(1, Math.round((h - y0 - 0.5) / 2.8)), dy = (h - y0 - 0.5) / ny, nx = Math.max(2, Math.round(b / 2.3)), dx = b / nx;
    var fw = Math.min(1.25, dx * 0.5), fh = Math.min(1.65, dy * 0.56);
    var laden = z() < 0.4, tuer = Math.floor(z() * nx), balkon = z() < 0.55 ? Math.floor(z() * nx) : -1, leiter = backstein && o.dach === null && z() < 0.6 ? Math.floor(z() * nx) : -1;

    function fenster(cx, y, w, hh, an) {
      c.fillStyle = "rgba(10,14,24,0.3)"; c.fillRect(cx - w / 2 - 0.11, y - 0.11, w + 0.22, hh + 0.22);                              // Laibung
      c.fillStyle = css(rahmen); c.fillRect(cx - w / 2 - 0.06, y - 0.06, w + 0.12, hh + 0.12);
      var g = c.createLinearGradient(0, y, 0, y + hh); g.addColorStop(0, "rgb(34,46,62)"); g.addColorStop(1, "rgb(84,106,132)");
      c.fillStyle = g; c.fillRect(cx - w / 2, y, w, hh);
      var v = z();
      if (v < 0.28) { c.fillStyle = "rgba(236,230,214,0.6)"; c.fillRect(cx - w / 2, y, w * 0.34, hh); c.fillRect(cx + w * 0.16, y, w * 0.34, hh); }   // Vorhänge
      else if (v < 0.46) { var r0 = 0.4 + 0.4 * z(); c.fillStyle = "rgba(228,224,212,0.72)"; c.fillRect(cx - w / 2, y + hh * r0, w, hh * (1 - r0)); }   // Rollo, halb heruntergelassen
      if (z() < 0.5) { c.fillStyle = "rgba(214,232,250,0.16)"; c.beginPath(); c.moveTo(cx - w / 2, y + hh * 0.3); c.lineTo(cx + w * 0.1, y + hh); c.lineTo(cx + w * 0.34, y + hh); c.lineTo(cx - w / 2, y); c.closePath(); c.fill(); }   // Spiegelung
      c.fillStyle = css(rahmen); c.fillRect(cx - 0.035, y, 0.07, hh); c.fillRect(cx - w / 2, y + hh * 0.68, w, 0.06);                  // Sprossen
      c.fillStyle = css(bank); c.fillRect(cx - w / 2 - 0.16, y - 0.19, w + 0.32, 0.1);
      c.fillStyle = "rgba(10,14,24,0.22)"; c.fillRect(cx - w / 2 - 0.16, y - 0.27, w + 0.32, 0.08);
      if (an) {
        l.fillStyle = z() < 0.8 ? css([255, 200 + 36 * z(), 128 + 60 * z()], 0.55 + 0.45 * z()) : css(KALT, 0.6 + 0.3 * z());
        l.fillRect(cx - w / 2, y, w, hh); l.fillStyle = "#000"; l.fillRect(cx - 0.035, y, 0.07, hh); l.fillRect(cx - w / 2, y + hh * 0.68, w, 0.06);
      }
    }

    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var cx = x0 + (i + 0.5) * dx, fy = y0 + 0.25 + j * dy + dy * 0.26;
      if (j === 0 && laden) continue;
      if (j === 0 && i === tuer) {
        /* Haustür mit Oberlicht und Stufe */
        var tf = z() < 0.5 ? [74, 50, 38] : [42, 68, 58];
        c.fillStyle = css(rahmen); c.fillRect(cx - 0.68, y0 + 0.12, 1.36, 2.55);
        c.fillStyle = css(tf); c.fillRect(cx - 0.56, y0 + 0.12, 1.12, 1.95);
        c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(cx - 0.44, y0 + 0.3, 0.38, 0.7); c.fillRect(cx + 0.06, y0 + 0.3, 0.38, 0.7); c.fillRect(cx - 0.44, y0 + 1.15, 0.38, 0.75); c.fillRect(cx + 0.06, y0 + 1.15, 0.38, 0.75);
        c.fillStyle = "rgb(52,66,84)"; c.fillRect(cx - 0.56, y0 + 2.15, 1.12, 0.42);
        c.fillStyle = css(bank); c.fillRect(cx - 0.9, y0 - 0.02, 1.8, 0.14);
        l.fillStyle = css(WARM, 0.75); l.fillRect(cx - 0.56, y0 + 2.15, 1.12, 0.42); self.glut(cx, y0 + 2.4, 1.6, WARM, 0.35);
        continue;
      }
      fenster(cx, fy, fw, fh, z() < 0.3);
      if (j > 0 && i === balkon) {
        /* Balkon: Platte, Geländer mit Stäben */
        self.kasten(cx - fw * 0.95, fy - 0.42, fw * 1.9, 0.13, [196, 192, 184]);
        self.strich(function (k) { for (var q = -5; q <= 5; q++) { k.moveTo(cx + q * fw * 0.18, fy - 0.3); k.lineTo(cx + q * fw * 0.18, fy + 0.52); } k.moveTo(cx - fw * 0.93, fy + 0.54); k.lineTo(cx + fw * 0.93, fy + 0.54); }, eisen, 0.05);
      }
      if (i === leiter) {
        /* Feuerleiter: Podest je Etage, schräge Leiter zum nächsten */
        self.strich(function (k) {
          k.moveTo(cx - fw * 1.1, fy - 0.36); k.lineTo(cx + fw * 1.1, fy - 0.36); k.moveTo(cx - fw * 1.1, fy + 0.4); k.lineTo(cx + fw * 1.1, fy + 0.4);
          k.moveTo(cx - fw * 1.1, fy - 0.36); k.lineTo(cx - fw * 1.1, fy + 0.4); k.moveTo(cx + fw * 1.1, fy - 0.36); k.lineTo(cx + fw * 1.1, fy + 0.4);
          if (j > 0) { k.moveTo(cx + fw * 0.8, fy - 0.36); k.lineTo(cx - fw * 0.7, fy - dy + 0.4); k.moveTo(cx + fw * 0.55, fy - 0.36); k.lineTo(cx - fw * 0.95, fy - dy + 0.4); }
        }, [34, 34, 36], 0.07);
      }
    }
    if (laden) {
      /* Laden im Erdgeschoss: Schaufenster, Tür, gestreifte Markise, Schild */
      var lh = Math.min(2.1, dy * 0.7), mf = this.wahl(BUNT), ly = y0 + 0.3;
      c.fillStyle = "rgb(40,42,48)"; c.fillRect(x0 + 0.3, ly - 0.1, b - 0.6, lh + 0.2);
      for (i = 0; i < nx; i++) {
        var gx = x0 + 0.42 + i * (b - 0.84) / nx, gb = (b - 0.84) / nx - 0.14, gg = c.createLinearGradient(0, ly, 0, ly + lh);
        gg.addColorStop(0, "rgb(30,40,54)"); gg.addColorStop(1, "rgb(74,94,116)"); c.fillStyle = gg; c.fillRect(gx, ly, gb, lh);
        c.fillStyle = "rgba(214,232,250,0.13)"; c.beginPath(); c.moveTo(gx, ly + lh * 0.2); c.lineTo(gx + gb * 0.5, ly + lh); c.lineTo(gx + gb * 0.8, ly + lh); c.lineTo(gx, ly); c.closePath(); c.fill();
        l.fillStyle = css([255, 226, 176], 0.7 + 0.3 * z()); l.fillRect(gx, ly, gb, lh);
      }
      this.form(function (k) { k.moveTo(x0 + 0.2, ly + lh + 0.1); k.lineTo(x0 + b - 0.2, ly + lh + 0.1); k.lineTo(x0 + b + 0.05, ly + lh - 0.42); k.lineTo(x0 - 0.05, ly + lh - 0.42); k.closePath(); }, hell(mf, 0.95 * L.k));
      c.fillStyle = "rgba(255,255,255,0.5)"; for (var sx = x0 + 0.5; sx < x0 + b - 0.6; sx += 0.9) c.fillRect(sx, ly + lh - 0.42, 0.42, 0.52);
      this.kasten(x0 + b * 0.25, ly + lh + 0.28, b * 0.5, 0.42, [236, 232, 222]); c.fillStyle = "rgba(40,44,54,0.7)"; c.fillRect(x0 + b * 0.31, ly + lh + 0.42, b * 0.38, 0.12);
      this.glut(x, ly + lh * 0.5, Math.min(6, b * 0.6), WARM, 0.3);
    }
    c.fillStyle = "rgba(10,14,24,0.3)"; c.fillRect(x0 + b - 0.05, y0, 0.07, h - y0);                                                    // Fuge zum Nachbarn
    if (o.dach !== null) {
      /* Ziegeldach mit Ziegelreihen, Gauben, Schornstein, Regenrinne und Fallrohr */
      var d = ton(o.dach || SCHIEFER, (L.k + 0.04) * (0.92 + 0.16 * z())), hd = 1.5 + 0.8 * z();
      this.form(function (k) { k.moveTo(x0 - 0.15, h); k.lineTo(x0 + b + 0.15, h); k.lineTo(x0 + b - 0.25, h + hd); k.lineTo(x0 + 0.25, h + hd); k.closePath(); }, this.vl(h, h + hd, hell(d, 0.84), hell(d, 1.1)));
      c.save(); c.beginPath(); c.moveTo(x0 - 0.15, h); c.lineTo(x0 + b + 0.15, h); c.lineTo(x0 + b - 0.25, h + hd); c.lineTo(x0 + 0.25, h + hd); c.closePath(); c.clip();
      c.fillStyle = "rgba(10,12,20,0.13)"; for (var yz = h + 0.14; yz < h + hd; yz += 0.17) c.fillRect(x0 - 0.2, yz, b + 0.4, 0.045);
      c.restore();
      for (var xg = x0 + 1.4 + z(); xg < x0 + b - 1.4; xg += 2.6 + 1.2 * z()) {
        this.kasten(xg - 0.55, h + 0.2, 1.1, hd * 0.55, hell(f, 1.02));
        this.vieleck([xg - 0.72, h + 0.2 + hd * 0.55, xg + 0.72, h + 0.2 + hd * 0.55, xg, h + 0.2 + hd * 0.55 + 0.5], hell(d, 0.8));
        fenster(xg, h + 0.36, 0.66, hd * 0.55 - 0.3, z() < 0.3);
      }
      var xs = x0 + b * (0.15 + 0.7 * z());
      this.kasten(xs - 0.26, h + hd - 0.1, 0.52, 0.85, this.hl(xs - 0.26, xs + 0.26, [128, 88, 74], [164, 114, 96], [120, 84, 72])); this.kasten(xs - 0.32, h + hd + 0.72, 0.64, 0.1, [84, 78, 74]);
      this.kasten(x0 - 0.18, h - 0.06, b + 0.36, 0.13, [62, 66, 72]); this.kasten(x0 + 0.1, y0, 0.1, h - y0, [70, 74, 80]);
    } else {
      /* Flachdach: Gesims, darüber Wassertank oder Aufbauten */
      this.kasten(x0 - 0.12, h - 0.1, b + 0.24, 0.42, this.vl(h - 0.1, h + 0.32, hell(f, 0.7), hell(f, 1.08)));
      c.fillStyle = "rgba(10,14,24,0.28)"; c.fillRect(x0, h - 0.34, b, 0.24);
      if (z() < 0.45) this.tank(x0 + b * (0.25 + 0.5 * z()), h + 0.32, 1.6 + 0.6 * z());
      else if (z() < 0.6) this.kasten(x0 + b * (0.2 + 0.4 * z()), h + 0.32, 1.4, 0.7, [120, 122, 126]);
    }
  };
  /* Rückseite einer Stadtansicht: nahe Häuserzeile und Bäume hinter dem Betrachter (|x| > 96°) */
  M.ruecken = function (o) {
    o = o || {};
    var x = 96, z = this.z;
    while (x < 264) {
      var b = 5 + 8 * z(), h = (o.h0 || 6) + (o.h1 || 9) * z(), mitte = x + b / 2;
      if (x < 180 && x + b > 179) { x = 181; continue; }
      if (x + b > 264) break;
      if (mitte > 180) mitte -= 360;
      if (z() < (o.baum === undefined ? 0.3 : o.baum)) { this.laubbaum(mitte - b * 0.2, -1.5, h * 0.9 + 3); this.laubbaum(mitte + b * 0.25, -1.5, h * 0.7 + 3); }
      else {
        this.wohnhaus(mitte, b * 0.985, h, { farbe: this.wahl(o.farben || STEIN), dach: o.dach === null ? null : (o.dach || SCHIEFER) });
      }
      x += b;
    }
    this.laterne(-118, 9); this.laterne(127, 9);
  };
  /* Ferne Hügel oder Berge rundum in mehreren Dunstschichten.
     o: hoehe, farbe, schnee (Grenze in Grad oder null), zackig, huelle, schichten, k0, basis */
  M.ferne = function (o) {
    var n = o.schichten || 3, i, self = this;
    for (i = 0; i < n; i++) {
      var t = n > 1 ? i / (n - 1) : 1;                    // 0 fernste Schicht … 1 nächste
      var H = (o.hoehe || 3) * (1 - 0.3 * t), sockel = o.zackig ? 0.38 : 0, hu = o.huelle || function () { return 1; };
      var f = (function (roh, H, sockel, t) { return function (x) { return (o.basis || 0) - 0.3 - (o.tief || 0) * t + (roh(x) + sockel * H) * hu(x); }; })(
        kamm(this.z, { basis: 0, hoehe: H * (1 - sockel), k0: (o.k0 || 4) * (1 + t), okt: 8, rau: o.rau || 0.52, zackig: o.zackig }), H, sockel, t);
      var fern = o.fern || [158, 174, 198], farbe = misch(fern, o.farbe || [80, 100, 80], 0.25 + 0.75 * t), alpha = 0.7 + 0.3 * t;
      this.gelaende(f, -2 - (o.tief || 0), hell(farbe, 1.1), o.fuss ? misch(fern, o.fuss, 0.3 + 0.7 * t) : hell(farbe, 0.8), alpha, (o.basis || 0) + (o.hoehe || 3) * 0.8);
      if (o.zackig) this.relief(f, 0.3 * alpha, (o.hoehe || 3) * 0.3, -2 - (o.tief || 0));
      if (o.schnee !== undefined && o.schnee !== null) {
        var g = kamm(this.z, { basis: o.schnee - 0.25 + 0.5 * t, hoehe: 0.9, k0: 40, okt: 5, rau: 0.7, zackig: true });
        this.auflage(f, g, [240, 244, 250], alpha * 0.95);
        this.auflage(f, (function (g) { return function (x) { return g(x * 1.7 + 40) - 0.35; }; })(g), [240, 244, 250], alpha * 0.4);
      }
      if (o.wald && t > 0.4) (function (f) {
        var w = kamm(self.z, { basis: 0, hoehe: 0.22, k0: 300, okt: 3, rau: 0.8, zackig: true });
        self.gelaende(function (x) { return f(x) + w(x); }, -2, hell(o.wald, 1.05), hell(o.wald, 0.7), alpha, 3);
      })(f);
    }
  };

  /* ---------------------------------------------------------------------
     Bauwerke, an denen man die Stadt erkennt
     --------------------------------------------------------------------- */
  /* Fernsehturm: Schaft, Korb, Antenne. kugel: Korb als Kugel */
  M.fernsehturm = function (x, y, h, o) {
    o = o || {};
    var b = h * 0.035, yk = y + h * (o.korbBei || 0.62), a = o.alpha;
    this.vieleck([x - b, y, x + b, y, x + b * 0.45, yk, x - b * 0.45, yk], [196, 196, 192], a);
    if (o.kugel) this.kreis(x, yk + h * 0.035, h * 0.062, [176, 186, 196], a);
    else this.vieleck([x - b * 1.4, yk, x + b * 1.4, yk, x + b * 2.6, yk + h * 0.035, x + b * 2.2, yk + h * 0.075, x - b * 2.2, yk + h * 0.075, x - b * 2.6, yk + h * 0.035], [150, 156, 164], a);
    this.leucht(function (k) { k.rect(x - b * 2.2, yk + h * 0.03, b * 4.4, h * 0.012); }, WARM, 0.9);
    var yn = yk + h * (o.kugel ? 0.1 : 0.075), teil = (y + h - yn) / 6, i;
    for (i = 0; i < 6; i++) this.kasten(x - b * 0.3 * (1 - i * 0.12), yn + i * teil, b * 0.6 * (1 - i * 0.12), teil, i % 2 ? [214, 60, 50] : [236, 236, 232], a);
    this.glut(x, y + h, 0.3, ROT, 1); this.glut(x, yn + 2 * teil, 0.2, ROT, 0.8);
  };
  /* Kirchturm mit Spitzhelm; zwiebel: Zwiebelhaube */
  M.kirchturm = function (x, b, h, o) {
    o = o || {};
    var f = o.farbe || STEIN[0], y0 = o.y0 === undefined ? -0.2 : o.y0, hs = o.helm === undefined ? h * 0.45 : o.helm, a = o.alpha;
    var L = sonnenLicht(x), fk = ton(f, L.k), c = this.c;
    this.kasten(x - b / 2, y0, b, h - y0, this.vl(y0, h, hell(fk, 0.84), hell(fk, 1.06)), a);
    c.fillStyle = "rgba(6,10,24,0.2)"; c.fillRect(L.s > 0 ? x + b * 0.15 : x - b / 2, y0, b * 0.35, h - y0);                 // Schattenseite
    c.fillStyle = "rgba(20,24,34,0.6)"; c.fillRect(x - b * 0.14, h - b * 0.9, b * 0.28, b * 0.6);                            // Schallöffnung
    if (b > 10 * this.px && h - y0 > b * 2.6) {                                                                              // Turmuhr, Gesimse
      this.kreis(x, h - b * 1.55, b * 0.3, [232, 228, 214], a); c.fillStyle = "rgba(30,30,34,0.8)"; c.fillRect(x - b * 0.02, h - b * 1.55, b * 0.04, b * 0.22); c.fillRect(x, h - b * 1.57, b * 0.16, b * 0.04);
      c.fillStyle = "rgba(255,255,255,0.2)"; c.fillRect(x - b / 2, h - b * 1.05, b, b * 0.06); c.fillRect(x - b / 2, h - b * 2.05, b, b * 0.06);
    }
    if (o.zwiebel) this.form(function (k) {
      k.moveTo(x - b * 0.5, h); k.bezierCurveTo(x - b * 0.85, h + hs * 0.45, x - b * 0.12, h + hs * 0.7, x, h + hs);
      k.bezierCurveTo(x + b * 0.12, h + hs * 0.7, x + b * 0.85, h + hs * 0.45, x + b * 0.5, h); k.closePath();
    }, o.helmFarbe || KUPFER, a);
    else this.vieleck([x - b * 0.55, h, x + b * 0.55, h, x, h + hs], o.helmFarbe || SCHIEFER, a);
    this.glut(x, h - b * 0.5, b * 1.3, WARM, 0.35);
  };
  /* Moschee: Kuppel mit Halbkuppeln und Minaretten */
  M.moschee = function (x, b, h, n, f) {
    var i, self = this;
    f = f || [196, 188, 176];
    this.kasten(x - b / 2, -0.2, b, h * 0.42, f);
    this.bogen(x - b * 0.3, h * 0.38, b * 0.2, h * 0.2, hell(f, 0.9)); this.bogen(x + b * 0.3, h * 0.38, b * 0.2, h * 0.2, hell(f, 0.9));
    this.bogen(x, h * 0.42, b * 0.3, h * 0.58, [150, 160, 172]);
    this.nadel(x, h, h * 0.12, 0, [200, 180, 110], 1, true);
    for (i = 0; i < n; i++) {
      var mx = x + (i % 2 ? 1 : -1) * b * (0.56 + 0.16 * Math.floor(i / 2)), mh = h * (1.5 - 0.18 * Math.floor(i / 2)), mb = b * 0.035;
      self.kasten(mx - mb / 2, -0.2, mb, mh * 0.86, hell(f, 1.05));
      self.kasten(mx - mb, mh * 0.5, mb * 2, mh * 0.025, hell(f, 0.8)); self.kasten(mx - mb, mh * 0.72, mb * 2, mh * 0.025, hell(f, 0.8));
      self.vieleck([mx - mb * 0.6, mh * 0.86, mx + mb * 0.6, mh * 0.86, mx, mh], [110, 120, 132]);
      self.glut(mx, mh * 0.74, 0.3, WARM, 0.7);
    }
    this.glut(x, h * 0.5, b * 0.5, WARM, 0.25);
  };
  /* Kathedrale am Meer (Cádiz, Palma): Langhaus, Kuppel, zwei Türme */
  M.kathedrale = function (x, b, h, f) {
    f = f || [214, 196, 160];
    this.kasten(x - b / 2, -0.2, b, h * 0.55, this.vl(0, h * 0.55, hell(f, 0.8), f));
    this.fenster(x - b * 0.45, 0, b * 0.9, h * 0.45, { zb: b / 9, zh: h * 0.2, anteil: 0.2, band: 0.3 });
    this.bogen(x + b * 0.1, h * 0.55, b * 0.16, h * 0.32, [226, 190, 96]);
    this.kirchturm(x - b * 0.36, b * 0.12, h * 0.92, { farbe: f, helm: h * 0.12, helmFarbe: hell(f, 0.8) });
    this.kirchturm(x - b * 0.14, b * 0.12, h * 0.92, { farbe: f, helm: h * 0.12, helmFarbe: hell(f, 0.8) });
    this.glut(x, h * 0.3, b * 0.6, WARM, 0.3);
  };
  /* Hängebrücke von schräg vorn: naher Pfeiler bei xn, ferner bei xf (New York) */
  M.haengebruecke = function () {
    var self = this, xn = 41, xf = 13.5, stein = [150, 128, 108];
    function deck(x) { return 0.45 + 6.4 * Math.pow(Math.max(0, (x - 3) / 62), 1.5); }
    function pfeiler(x, b, oben) {
      var d = deck(x), f = self.vl(-0.3, oben, hell(stein, 0.75), hell(stein, 1.05));
      self.kasten(x - b / 2, -0.3, b, d + 0.3, f);
      [-0.38, 0, 0.38].forEach(function (v) { self.kasten(x + v * b - b * 0.12, d, b * 0.24, (oben - d) * 0.8, f); });
      self.form(function (k) {
        var y1 = d + (oben - d) * 0.62;
        k.rect(x - b / 2, y1, b, oben - y1);
        [-0.19, 0.19].forEach(function (v) {        // zwei Spitzbögen als Löcher
          var m = x + v * b, w = b * 0.07;
          k.moveTo(m - w, y1); k.lineTo(m - w, y1 + (oben - y1) * 0.35); k.quadraticCurveTo(m - w, y1 + (oben - y1) * 0.62, m, y1 + (oben - y1) * 0.72);
          k.quadraticCurveTo(m + w, y1 + (oben - y1) * 0.62, m + w, y1 + (oben - y1) * 0.35); k.lineTo(m + w, y1); k.closePath();
        });
      }, f, 1, "evenodd");
      self.kasten(x - b * 0.56, oben - 0.02, b * 1.12, (oben - d) * 0.05, hell(stein, 0.8));
    }
    /* Fahrbahn mit Fachwerk */
    this.form(function (k) {
      var x; k.moveTo(3, deck(3) + 0.05);
      for (x = 3; x <= 66; x += 0.5) k.lineTo(x, deck(x) + 0.04 + 0.016 * (x - 3));
      for (x = 66; x >= 3; x -= 0.5) k.lineTo(x, deck(x) - 0.03 - 0.009 * (x - 3));
      k.closePath();
    }, [70, 66, 64]);
    var ton = 5.0, tonN = 14.5;
    /* Tragseile und Hänger */
    function seil(x) {
      if (x <= xf) return deck(3) + (ton - deck(3)) * Math.pow((x - 3) / (xf - 3), 1.7);
      if (x <= xn) { var t = (x - xf) / (xn - xf), gerade = ton + (tonN - ton) * t, tief = deck(x) + 0.25 + 0.9 * t; return gerade - (gerade - tief) * 4 * t * (1 - t) * 0.86; }
      return tonN - (tonN - deck(66) - 0.3) * Math.pow((x - xn) / (66 - xn), 0.8);
    }
    this.strich(function (k) { k.moveTo(3, seil(3)); for (var x = 3.25; x <= 66; x += 0.25) k.lineTo(x, seil(x)); }, [58, 56, 56], 0.11, 0.95);
    this.strich(function (k) { for (var x = 4; x < 66; x += 0.34 + 0.012 * (x - 3)) { k.moveTo(x, deck(x)); k.lineTo(x, seil(x)); } }, [70, 68, 68], 0.035, 0.75);
    this.strich(function (k) {                   // Schrägseile: das Fächermuster der Brooklyn Bridge
      [[xf, ton, 1.6, 6], [xn, tonN, 5, 7]].forEach(function (p) {
        for (var i = 1; i <= p[3]; i++) { [-1, 1].forEach(function (v) { var x = p[0] + v * i * p[2] * 0.42; k.moveTo(p[0], p[1]); k.lineTo(x, deck(x)); }); }
      });
    }, [70, 68, 68], 0.035, 0.6);
    pfeiler(xf, 1.25, ton); pfeiler(xn, 3.6, tonN);
    for (var x = 4; x < 66; x += 0.9 + 0.03 * (x - 3)) this.glut(x, seil(x), 0.14 + 0.004 * (x - 3), KALT, 0.9);
    for (x = 4; x < 66; x += 0.7 + 0.03 * (x - 3)) this.glut(x, deck(x) + 0.08, 0.16 + 0.004 * (x - 3), WARM, 0.8);
  };

  /* ---------------------------------------------------------------------
     Städte mit eigener Skyline. Mitte des Bildes = Richtung Sonne.
     --------------------------------------------------------------------- */
  var STADT = {
    /* Frankfurt vom Sachsenhäuser Mainufer: links Dom und Altstadt, rechts die Bankentürme */
    frankfurt: function (m) {
      m.ferne({ hoehe: 1.3, k0: 3, schichten: 2, farbe: [88, 110, 96], huelle: function (x) { return 0.35 + 0.65 * buckel(x, 30, 80); } });   // Taunus
      m.fernsehturm(-64, 0, 5.2, { alpha: 0.8 });                                         // Europaturm, weit hinten
      m.fernstadt(-88, 88, { n: 70, h0: 0.5, h1: 2.6, frei: [-5, 5] });
      m.dunst(0.2, 5);
      m.ufer(260, [150, 144, 130]);
      m.skyline(6, 60, { n: 26, h0: 1.4, h1: 5.6, dunst: 0.22, anteil: 0.3, b0: 0.8, b1: 1.8 });
      m.zeile(-89, 89, { h0: 0.8, h1: 1.5, farben: STEIN.concat(WEISS, [[206, 150, 120], [214, 190, 140]]), dunst: 0.05 });
      /* Messeturm: Bleistift mit Pyramide */
      m.turm(46, 1.7, 7.1, { farbe: [150, 104, 88], dunst: 0.12, anteil: 0.25 });
      m.turm(46, 1.25, 7.9, { farbe: [150, 104, 88], dunst: 0.12, y0: 7.1, fenster: false });
      m.vieleck([45.3, 7.9, 46.7, 7.9, 46, 9.3], [128, 90, 78], 0.9); m.glut(46, 9.3, 0.3, ROT, 1);
      /* Westendstraße 1 mit Kranz */
      m.turm(38.5, 1.5, 7.4, { farbe: [176, 178, 180], dunst: 0.08, rund: true });
      m.vieleck([37.5, 7.4, 39.5, 7.4, 40.1, 7.85, 37.2, 7.85], [196, 198, 200], 0.92);
      /* Deutsche Bank: zwei Türme mit schrägem Dach */
      m.turm(31.6, 1.3, 5.5, { farbe: [96, 118, 140], dunst: 0.06, anteil: 0.35 }); m.vieleck([30.95, 5.5, 32.25, 5.5, 32.25, 6.1], [84, 104, 126], 0.94);
      m.turm(33.4, 1.3, 5.5, { farbe: [104, 126, 148], dunst: 0.06, anteil: 0.35 }); m.vieleck([32.75, 5.5, 34.05, 5.5, 32.75, 6.1], [92, 112, 134], 0.94);
      /* Commerzbank: abgestuft, Mast seitlich */
      m.turm(21, 2.5, 9.6, { farbe: [198, 196, 188], dunst: 0.03, anteil: 0.38, zb: 0.24 });
      m.turm(21.6, 1.3, 10.6, { farbe: [198, 196, 188], dunst: 0.03, y0: 9.6, fenster: false });
      m.nadel(21.9, 10.6, 2.4, 0.16, [220, 220, 216]); m.glut(21.9, 11.8, 0.22, ROT, 0.8);
      /* Main Tower: runder Glasturm mit rot-weißem Mast */
      m.turm(26.2, 1.7, 8.0, { farbe: [88, 112, 138], rund: true, anteil: 0.35 });
      m.turm(25.4, 1.0, 7.0, { farbe: [116, 134, 152], art: "glas", seite: 0 });
      m.nadel(26.2, 8.0, 1.7, 0.12, [226, 80, 70]);
      /* Japan Center, Silberturm, Eurotower */
      m.turm(15.2, 1.4, 4.6, { farbe: [172, 120, 96] }); m.kasten(14.3, 4.6, 1.8, 0.14, [120, 84, 70]);
      m.turm(11.2, 1.5, 5.9, { farbe: [176, 182, 188], rund: true, anteil: 0.3 });
      m.turm(8.0, 1.6, 5.3, { farbe: [112, 132, 152], anteil: 0.4 });
      /* Dom und Paulskirche */
      m.kirchturm(-13, 0.95, 3.3, { farbe: [150, 86, 70], helm: 1.2, helmFarbe: [132, 76, 64] });
      m.kasten(-15.2, -0.2, 2.3, 1.5, [150, 86, 70]); m.vieleck([-15.3, 1.3, -12.8, 1.3, -13.4, 2.0, -14.8, 2.0], SCHIEFER);
      m.bogen(-22, 1.0, 0.9, 0.5, KUPFER); m.kirchturm(-23.3, 0.5, 1.9, { farbe: [186, 110, 90], helm: 0.5 });
      /* EZB: zwei verdrehte Scheiben */
      m.vieleck([-58.5, -0.2, -56.6, -0.2, -56.2, 5.6, -58.9, 5.1], [108, 132, 150], 0.9); m.vieleck([-56.5, -0.2, -55.1, -0.2, -55.4, 5.3, -56.2, 5.6], [70, 90, 110], 0.9);
      m.nadel(-56.6, 5.5, 0.7); m.fenster(-58.5, 0, 1.9, 4.9, { anteil: 0.3 });
      /* Eiserner Steg: Fachwerkbrücke */
      m.kasten(-50, 0.32, 22, 0.07, [84, 96, 92]);
      m.strich(function (k) { for (var x = -50; x < -28; x += 7.3) { k.moveTo(x, 0.36); k.quadraticCurveTo(x + 3.65, 1.5, x + 7.3, 0.36); } for (x = -49.5; x < -28; x += 0.45) { k.moveTo(x, 0.36); k.lineTo(x, 0.36 + 1.05 * Math.sin(((x + 50) % 7.3) / 7.3 * Math.PI)); } }, [84, 96, 92], 0.045, 0.95);
      [-50, -42.7, -35.4, -28.1].forEach(function (x) { m.kasten(x - 0.22, -0.3, 0.44, 0.7, [150, 142, 130]); });
      m.baeume(-88, 88, -0.05, { h: 0.6, abstand: 0.5 });
      m.uferlichter(-88, 88, 0.0, 0.9, 0.9);
      m.schiff(-27, 150, 38);
      m.promenade(9, { gelaender: false });
      m.ruecken({ farben: STEIN.concat(ZIEGEL), baum: 0.35 });
      return { boden: "stein", wasser: 9 };
    },
    /* New York von Brooklyn: links Lower Manhattan, in der Mitte der East River, rechts die Brücke, dahinter Midtown */
    newyork: function (m) {
      m.skyline(16, 62, { n: 60, h0: 0.7, h1: 2.9, dunst: 0.5, anteil: 0.3, b0: 0.35, b1: 0.9, y0: 0.0 });         // Midtown, fern
      m.turm(31, 0.62, 3.7, { dunst: 0.42, farbe: STEIN[1], y0: 0 }); m.turm(31, 0.36, 4.3, { dunst: 0.42, farbe: STEIN[1], y0: 3.7, fenster: false }); m.nadel(31, 4.3, 1.1, 0.07, [170, 170, 170], 0.6);   // Empire State
      m.turm(38, 0.5, 3.2, { dunst: 0.45, farbe: [170, 174, 178], y0: 0 }); m.vieleck([37.75, 3.2, 38.25, 3.2, 38, 4.5], [186, 190, 194], 0.56); m.glut(38, 3.6, 0.25, KALT, 0.6);                             // Chrysler
      m.turm(25, 0.3, 5.0, { dunst: 0.45, farbe: [190, 196, 200], y0: 0 });                                                                                                                                  // 432 Park
      m.ufer(520, [60, 64, 62]);
      m.fernstadt(-88, -4, { n: 50, h0: 0.8, h1: 4.0 });
      m.skyline(-60, -5, { n: 44, h0: 1.6, h1: 7.2, dunst: 0.12, anteil: 0.34, b0: 0.9, b1: 2.3, farben: GLAS.concat([STEIN[0], STEIN[1], ZIEGEL[0]]), tank: 0.4 });
      /* One World Trade Center: nach oben verjüngt, Nadel */
      m.form(function (k) { k.moveTo(-24.3, -0.2); k.lineTo(-21.3, -0.2); k.lineTo(-22.0, 9.6); k.lineTo(-23.6, 9.6); k.closePath(); }, m.vl(0, 9.6, [84, 112, 140], [150, 176, 198]));
      m.vieleck([-22.8, -0.2, -21.3, -0.2, -22.0, 9.6], [70, 96, 124], 0.55);
      m.fenster(-24.0, 0, 2.4, 9.3, { anteil: 0.32 }); m.nadel(-22.8, 9.6, 2.5, 0.2, [206, 210, 214]); m.glut(-22.8, 10.6, 0.3, KALT, 0.9);
      m.turm(-31, 2.0, 6.3, { farbe: [70, 86, 104], anteil: 0.4 }); m.vieleck([-32, 6.3, -30, 6.3, -30, 7.0], [60, 76, 94]);
      m.turm(-15.5, 1.5, 6.6, { farbe: [178, 166, 148], anteil: 0.3 }); m.turm(-15.5, 0.9, 7.4, { farbe: [178, 166, 148], y0: 6.6, fenster: false }); m.vieleck([-15.95, 7.4, -15.05, 7.4, -15.5, 8.4], KUPFER);
      m.turm(-9.2, 1.3, 5.2, { farbe: [124, 140, 150], anteil: 0.36, rund: true });
      m.haeuser(-62, -4, { n: 40, h0: 0.4, h1: 1.1, farben: ZIEGEL.concat(STEIN), dach: null, tank: 0.45 });
      m.baeume(-60, -4, -0.05, { h: 0.5, abstand: 0.7 });
      m.haengebruecke();
      m.uferlichter(-62, 3, 0.0, 0.7, 1); m.uferlichter(4, 88, 0.0, 1.1, 0.7);
      m.schiff(9, 330, 60);
      m.promenade(8);
      m.ruecken({ farben: ZIEGEL.concat([STEIN[3]]), baum: 0.3, dach: null, h0: 7, h1: 11 });
      return { boden: "stein", wasser: 8 };
    },
    /* Stuttgart im Kessel: rundum bewaldete Hänge mit Weinbergen und Häusern, Fernsehturm auf dem Kamm,
       unten Blockränder der Innenstadt mit Stiftskirche, Bahnhofsturm, Rathaus und Tagblattturm */
    stuttgart: function (m) {
      var z = m.z, i, x, y;
      m.ferne({ hoehe: 2.0, k0: 3, schichten: 2, farbe: [84, 112, 88], wald: [58, 88, 62] });
      var f = kamm(z, { basis: 1.6, hoehe: 3.8, k0: 3, okt: 6, rau: 0.5, huelle: function (q) { return 0.72 + 0.28 * buckel(q, 20, 60); } });
      m.gelaende(f, -1, [80, 114, 70], [112, 138, 86], 1, 5.5);
      var w = kamm(z, { basis: 0, hoehe: 0.24, k0: 300, okt: 3, rau: 0.8, zackig: true });
      m.gelaende(function (q) { return f(q) + w(q) - 0.05; }, 2.6, [48, 78, 50], [64, 96, 60], 1, 5.5);
      m.relief(f, 0.16, 1.6, 0.5);
      /* Weinberge: helle, schräg gestreifte Flächen am Hang */
      for (i = 0; i < 16; i++) {
        x = -180 + 360 * z(); var bw = 5 + 7 * z(), yo = Math.min(f(x), f(x + bw)) * (0.5 + 0.2 * z()), yu = 0.9 + 0.5 * z();
        if (yo < yu + 0.4) continue;
        m.vieleck([x, yu, x + bw, yu + 0.2, x + bw * 0.9, yo, x + bw * 0.15, yo - 0.2], [150, 160, 92], 0.5);
        (function (x, bw, yu, yo) { m.strich(function (k) { for (var q = 0.1; q < 0.95; q += 0.09) { k.moveTo(x + bw * q, yu + 0.2 * q); k.lineTo(x + bw * (0.15 + 0.75 * q), yo - 0.2 * (1 - q)); } }, [104, 128, 70], 0.03, 0.55); })(x, bw, yu, yo);
      }
      /* Häuser am Hang: oben klein und im Dunst, unten größer; von oben nach unten gemalt */
      var hang = [];
      for (i = 0; i < 420; i++) { x = -180 + 360 * z(); hang.push([x, 0.5 + (f(x) - 1.2) * Math.pow(z(), 1.3) * 0.86, z()]); }
      hang.sort(function (p, q) { return q[1] - p[1]; });
      hang.forEach(function (p) {
        var t = Math.min(1, (p[1] - 0.5) / 3), bb = 0.62 - 0.3 * t + 0.25 * p[2];
        m.haus(p[0], bb, p[1] + bb * 0.62, m.wahl(WEISS.concat(STEIN)), p[2] < 0.8 ? DACH : SCHIEFER, 1 - 0.25 * t, 0.5);
        if (p[2] > 0.6) m.krone(p[0] + bb * 0.9, p[1] + bb * 0.3, bb * 0.42, bb * 0.4, hell(LAUB, 0.9), 1 - 0.2 * t, 7);
      });
      m.fernsehturm(19, f(19) - 0.1, 6.4);
      m.dunst(0.2, 6);
      /* Talkessel: hintere Zeile lugt über die vordere */
      m.zeile(-180, 180, { h0: 1.5, h1: 2.3, b0: 1.2, b1: 2.6, farben: STEIN.concat(WEISS), dunst: 0.1, y0: 0.2, anteil: 0.3 });
      m.turm(52, 1.5, 3.6, { farbe: GLAS[0], dunst: 0.1 }); m.turm(-40, 1.3, 3.3, { farbe: GLAS[2], dunst: 0.1 }); m.turm(-58, 1.6, 4.0, { farbe: GLAS[4], dunst: 0.12 }); m.turm(74, 1.4, 3.4, { farbe: STEIN[2], dunst: 0.1 });
      /* Tagblattturm: schlanker heller Betonturm mit abgerundeter Ecke */
      m.turm(8, 1.0, 4.2, { farbe: [214, 208, 196], zb: 0.2, zh: 0.3, anteil: 0.35 }); m.kasten(7.6, 4.2, 0.5, 0.35, [196, 190, 178]);
      /* Stiftskirche: zwei ungleiche Türme, achteckiger Westturm mit flacher Haube */
      m.kasten(-10.6, -0.2, 4.4, 1.9, STEIN[1]); m.vieleck([-10.7, 1.7, -6.1, 1.7, -6.5, 2.5, -10.3, 2.5], SCHIEFER);
      m.kirchturm(-10.2, 0.9, 3.6, { farbe: STEIN[1], helm: 0.5 }); m.kirchturm(-6.9, 0.7, 2.7, { farbe: STEIN[1], helm: 1.1 });
      /* Bahnhofsturm mit dem drehenden Stern */
      m.turm(-24, 1.25, 3.3, { farbe: [176, 164, 140], zb: 0.3, zh: 0.42, anteil: 0.3 }); m.kasten(-29.5, -0.2, 11, 1.25, [170, 158, 136]);
      m.fenster(-29.2, 0.1, 10.4, 0.9, { zb: 0.5, zh: 0.9, anteil: 0.4, band: 0.4 });
      m.strich(function (k) { k.arc(-24, 3.72, 0.34, 0, 6.2832); k.moveTo(-24, 3.38); k.lineTo(-24, 4.06); k.moveTo(-24.3, 3.56); k.lineTo(-23.7, 3.88); k.moveTo(-24.3, 3.88); k.lineTo(-23.7, 3.56); }, [214, 218, 224], 0.06);
      m.glut(-24, 3.72, 0.6, KALT, 0.95);
      /* Rathausturm mit Uhr */
      m.turm(31, 0.95, 3.5, { farbe: [200, 190, 170], fenster: false }); m.kreis(31, 3.0, 0.28, [240, 238, 230]); m.glut(31, 3.0, 0.4, WARM, 0.8); m.vieleck([30.45, 3.5, 31.55, 3.5, 31.3, 3.9, 30.7, 3.9], KUPFER);
      m.kirchturm(44, 0.6, 2.9, { helm: 1.3 }); m.kirchturm(-52, 0.55, 2.6, { helm: 1.1, farbe: STEIN[0] });
      m.zeile(-180, 180, { h0: 0.8, h1: 1.5, b0: 1.4, b1: 3.2, farben: STEIN.concat(WEISS, [[214, 190, 150], [200, 150, 120]]), anteil: 0.3 });
      m.baeume(-180, 180, -0.25, { h: 1.5, abstand: 2.0 });
      m.uferlichter(-180, 180, 0.05, 1.6, 0.8);
      m.laterne(-62, 8); m.laterne(96, 8);
      return { boden: "stein", wasser: -1 };
    },
    /* München: Frauenkirche, Rathaus, Alter Peter, dahinter die Alpenkette */
    muenchen: function (m) {
      m.ferne({ hoehe: 2.3, k0: 9, zackig: true, schichten: 2, farbe: [112, 128, 150], schnee: 1.3, huelle: function (x) { return buckel(x, 0, 95); } });
      m.fernsehturm(-58, 0, 5.0, { alpha: 0.85, korbBei: 0.6 });                              // Olympiaturm
      m.haeuser(-180, 180, { n: 560, h0: 0.5, h1: 1.5, farben: WEISS.concat(STEIN), b0: 0.4, b1: 0.9 });
      /* Frauenkirche: Langhaus und zwei Türme mit welscher Haube */
      m.kasten(4.0, -0.2, 4.2, 2.6, [156, 96, 76]); m.vieleck([3.9, 2.4, 8.3, 2.4, 7.9, 3.5, 4.3, 3.5], [170, 92, 66]);
      m.kirchturm(4.6, 1.05, 4.9, { farbe: [160, 98, 78], zwiebel: true, helm: 1.0 }); m.kirchturm(6.0, 1.05, 4.9, { farbe: [160, 98, 78], zwiebel: true, helm: 1.0 });
      m.kirchturm(13.5, 0.7, 3.6, { farbe: [170, 160, 142], helm: 1.5, helmFarbe: [110, 116, 120] }); m.kasten(12.2, -0.2, 3.4, 1.9, [170, 160, 142]);                     // Neues Rathaus
      m.kirchturm(18.5, 0.75, 3.2, { farbe: WEISS[0], helm: 1.0, helmFarbe: KUPFER });                                                                                    // Alter Peter
      m.kirchturm(-9.5, 0.55, 2.7, { farbe: [226, 196, 110], zwiebel: true, helm: 0.6 }); m.kirchturm(-7.6, 0.55, 2.7, { farbe: [226, 196, 110], zwiebel: true, helm: 0.6 });
      m.bogen(-8.55, 1.6, 0.7, 1.2, [226, 196, 110]); m.kasten(-9.6, -0.2, 2.1, 1.8, [226, 196, 110]);                                                                     // Theatinerkirche
      m.turm(40, 1.4, 3.4, { farbe: GLAS[0], dunst: 0.2 }); m.turm(-34, 1.2, 2.8, { farbe: GLAS[3], dunst: 0.2 });
      m.baeume(-180, 180, -0.3, { h: 1.4, abstand: 2.0 });
      m.laterne(-66, 8); m.laterne(64, 8);
      return { boden: "stein", wasser: -1 };
    },
    /* Dallas: Reunion Tower, grün umrandeter Turm, weiße Bogenbrücke */
    dallas: function (m) {
      m.skyline(-34, 46, { n: 40, h0: 1.5, h1: 6.5, dunst: 0.14, anteil: 0.34, b0: 1.0, b1: 2.4 });
      /* Bank of America Plaza: nachts grün umrandet */
      m.turm(11, 2.4, 9.4, { farbe: [70, 96, 110], anteil: 0.25 }); m.vieleck([9.8, 9.4, 12.2, 9.4, 11.6, 10.3, 10.4, 10.3], [60, 84, 98]); m.nadel(11, 10.3, 0.9);
      m.leuchtStrich(function (k) { k.moveTo(9.8, -0.2); k.lineTo(9.8, 9.4); k.lineTo(10.4, 10.3); k.lineTo(11.6, 10.3); k.lineTo(12.2, 9.4); k.lineTo(12.2, -0.2); }, [60, 255, 130], 0.09, 0.95);
      /* Fountain Place: Glasprisma */
      m.vieleck([18.6, -0.2, 21.4, -0.2, 21.4, 5.6, 20.0, 7.9, 18.6, 6.6], [108, 150, 160]); m.vieleck([20.0, -0.2, 21.4, -0.2, 21.4, 5.6, 20.0, 7.9], [84, 124, 136]); m.fenster(18.7, 0, 2.6, 5.4, { anteil: 0.2 });
      /* Renaissance Tower mit Lichtkreuz */
      m.turm(3.6, 2.0, 7.6, { farbe: [84, 100, 120], anteil: 0.2 }); m.nadel(3.2, 7.6, 1.5); m.nadel(4.1, 7.6, 1.2);
      m.leuchtStrich(function (k) { k.moveTo(2.7, 0.5); k.lineTo(4.5, 7.2); k.moveTo(4.5, 0.5); k.lineTo(2.7, 7.2); }, KALT, 0.07, 0.8);
      m.turm(26.5, 2.0, 7.0, { farbe: [150, 160, 168], anteil: 0.3 }); m.bogen(26.5, 7.0, 1.0, 0.7, [136, 146, 154]);
      /* Reunion Tower: Kugel auf Stielen */
      m.kasten(-14.3, -0.2, 0.22, 5.0, [176, 176, 172]); m.kasten(-13.7, -0.2, 0.22, 5.0, [160, 160, 156]); m.kasten(-14.9, -0.2, 0.22, 5.0, [160, 160, 156]);
      m.kreis(-14.2, 5.4, 0.85, [120, 130, 140]);
      for (var i = 0; i < 46; i++) { var w = m.z() * 6.2832, r = 0.8 * Math.sqrt(m.z()); m.glut(-14.2 + r * Math.cos(w), 5.4 + r * Math.sin(w), 0.12, m.z() < 0.7 ? KALT : [120, 200, 255], 0.95); }
      /* Margaret Hunt Hill Bridge: weißer Bogen mit Seilfächer */
      m.strich(function (k) { k.moveTo(-50, 0.5); k.quadraticCurveTo(-39, 13.5, -28, 0.5); }, [236, 236, 232], 0.3);
      m.strich(function (k) { for (var i = 0; i < 24; i++) { var t = (i + 0.5) / 24, bx = -50 + 22 * t, by = 0.5 + 4 * t * (1 - t) * 6.5; k.moveTo(bx, by); k.lineTo(-62 + 46 * t, 0.55); } }, [226, 226, 222], 0.035, 0.75);
      m.kasten(-64, 0.4, 50, 0.16, [176, 176, 170]);
      m.haeuser(-88, 88, { n: 120, h0: 0.4, h1: 1.1, farben: STEIN.concat(ZIEGEL), dach: null });
      m.baeume(-180, 180, -0.2, { h: 1.0, abstand: 1.3 });
      m.skyline(100, 178, { n: 10, h0: 1.0, h1: 3.0, dunst: 0.2 }); m.skyline(-178, -100, { n: 10, h0: 1.0, h1: 3.0, dunst: 0.2 });
      return { boden: "gras", wasser: -1 };
    },
    /* Sydney: Hafenbrücke, Opernhaus, Türme der Innenstadt */
    sydney: function (m) {
      m.ferne({ hoehe: 0.9, k0: 4, schichten: 1, farbe: [70, 96, 76] });
      m.ufer(650, [70, 82, 70]);
      m.fernstadt(14, 88, { n: 40, h0: 0.6, h1: 3.4 });
      m.skyline(16, 66, { n: 46, h0: 1.4, h1: 6.6, dunst: 0.12, anteil: 0.36, b0: 0.9, b1: 2.2 });
      /* Sydney Tower: goldener Korb auf dünnem Schaft */
      m.kasten(40.8, -0.2, 0.28, 7.3, [186, 186, 180]); m.vieleck([40.3, 7.1, 41.6, 7.1, 41.9, 7.6, 41.6, 8.2, 40.3, 8.2, 40.0, 7.6], [206, 170, 90]); m.nadel(40.95, 8.2, 1.4);
      m.leucht(function (k) { k.rect(40.1, 7.5, 1.7, 0.1); }, WARM, 0.9);
      /* Hafenbrücke: Stahlbogen zwischen Steinpylonen */
      var xa = -42, xb = -10, ym = 1.25;
      function ob(x) { var t = (x - xa) / (xb - xa); return ym + 0.3 + 4 * t * (1 - t) * 3.3; }
      function un(x) { var t = (x - xa) / (xb - xa); return ym - 0.35 + 4 * t * (1 - t) * 3.2; }
      m.form(function (k) { var x; k.moveTo(xa, ob(xa)); for (x = xa; x <= xb; x += 0.25) k.lineTo(x, ob(x)); for (x = xb; x >= xa; x -= 0.25) k.lineTo(x, Math.max(un(x), ym - 0.35)); k.closePath(); }, [86, 92, 98], 0.5);
      m.strich(function (k) { var x; k.moveTo(xa, ob(xa)); for (x = xa; x <= xb; x += 0.25) k.lineTo(x, ob(x)); k.moveTo(xa, un(xa)); for (x = xa; x <= xb; x += 0.25) k.lineTo(x, un(x)); }, [70, 76, 84], 0.12);
      m.strich(function (k) { for (var x = xa + 1; x < xb; x += 1) { k.moveTo(x, Math.min(un(x), ym)); k.lineTo(x, ob(x)); k.moveTo(x, un(x)); k.lineTo(x + 1, ob(x + 1)); if (un(x) > ym) { k.moveTo(x, ym); k.lineTo(x, un(x)); } } }, [70, 76, 84], 0.04, 0.9);
      m.kasten(xa - 6, ym - 0.08, xb - xa + 12, 0.16, [70, 76, 84]);
      [xa - 1.2, xa + 0.3, xb - 0.3, xb + 1.2].forEach(function (x) { m.kasten(x - 0.5, -0.3, 1.0, 2.7, [176, 160, 136]); m.kasten(x - 0.6, 2.4, 1.2, 0.15, [150, 136, 116]); });
      for (var x = xa; x <= xb; x += 1.6) m.glut(x, ob(x), 0.16, KALT, 0.9);
      m.uferlichter(xa - 6, xb + 6, ym + 0.1, 0.8, 0.8);
      /* Opernhaus: weiße Segel auf dem Sockel */
      m.kasten(-2, -0.25, 17, 0.55, [170, 150, 130]);
      function segel(a, t, b, h) { m.form(function (k) { k.moveTo(a, 0.3); k.quadraticCurveTo(a + (t - a) * 0.15, 0.3 + h * 0.95, t, 0.3 + h); k.quadraticCurveTo(t + (b - t) * 0.55, 0.3 + h * 0.4, b, 0.3); k.closePath(); }, m.vl(0.3, 0.3 + h, [206, 204, 196], [248, 246, 240])); }
      segel(1.0, 6.2, 5.0, 2.9); segel(4.2, 8.6, 7.6, 2.4); segel(6.8, 10.4, 9.6, 1.8); segel(9.0, 11.6, 11.0, 1.2);
      segel(1.6, -1.0, -0.6, 1.5); segel(12.6, 14.4, 14.0, 1.0);
      m.glut(6, 1.2, 5, WARM, 0.22);
      m.haeuser(16, 88, { n: 50, h0: 0.4, h1: 1.0, farben: STEIN, dach: null }); m.haeuser(-88, -48, { n: 60, h0: 0.3, h1: 0.8, farben: WEISS.concat(ZIEGEL) });
      m.baeume(-88, -48, 0.0, { h: 0.6, abstand: 0.6, farbe: [58, 86, 56] }); m.baeume(60, 88, 0.0, { h: 0.7, abstand: 0.6, farbe: [58, 86, 56] });
      m.uferlichter(-88, 88, 0.02, 1.0, 0.8);
      m.schiff(-58, 260, 34);
      m.promenade(8);
      m.ruecken({ farben: STEIN.concat(WEISS), baum: 0.5, dach: null });
      return { boden: "stein", wasser: 8 };
    },
    /* Paris an der Seine: Eiffelturm, Invalidendom, Dächer aus Zink */
    paris: function (m) {
      m.ferne({ hoehe: 0.8, k0: 3, schichten: 1, farbe: [110, 120, 120] });
      m.bogen(-62, 0.9, 0.5, 0.75, [236, 232, 224], 0.8); m.bogen(-63, 0.85, 0.28, 0.4, [236, 232, 224], 0.8); m.bogen(-61, 0.85, 0.28, 0.4, [236, 232, 224], 0.8); m.kasten(-63.6, 0.3, 3.2, 0.6, [236, 232, 224], 0.8);       // Sacré-Cœur
      m.ufer(160, [150, 142, 128], 0.5);
      m.turm(-44, 2.0, 4.3, { farbe: [56, 60, 70], anteil: 0.4 });                              // Tour Montparnasse
      /* Häuserzeilen: heller Stein, graue Mansarddächer */
      m.zeile(-89, 89, { h0: 1.3, h1: 2.0, b0: 2.2, b1: 4.6, farben: [[226, 214, 190], [218, 206, 182], [232, 222, 200]], dach: [112, 118, 128], mansarde: true, zb: 0.3, zh: 0.3, anteil: 0.32, frei: [-6, 3] });
      m.bogen(-17, 1.9, 0.75, 1.35, [214, 180, 90]); m.kasten(-17.9, -0.2, 1.8, 2.2, [222, 212, 190]); m.nadel(-17, 3.25, 0.7, 0.1, [214, 180, 90], 1, true); m.glut(-17, 2.4, 1.6, WARM, 0.5);   // Invalidendom
      /* Eiffelturm */
      var X = 13, H = 13.4, B = 5.2, eisen = [112, 90, 70];
      function w(y) { return 0.5 * B * Math.pow(1 - y / H, 2.4) + 0.012 * H * (1 - y / H) + 0.05; }
      var y1 = 0.17 * H, y2 = 0.35 * H, y3 = 0.84 * H;
      /* Der Turm ist Fachwerk: Die Flächen sind halb durchsichtig (der Himmel scheint durch), Kanten und gekreuzte Streben sind fest */
      var teile = [];
      [-1, 1].forEach(function (v) {
        teile.push(function (k) { k.moveTo(X + v * w(0), -0.2); k.lineTo(X + v * (w(0) - 0.9), -0.2); k.quadraticCurveTo(X + v * 0.9, y1 * 0.5, X + v * 0.1, y1 * 0.86); k.lineTo(X + v * w(y1), y1); k.closePath(); });
        teile.push(function (k) { var y; k.moveTo(X + v * w(y1), y1); for (y = y1; y <= y2; y += 0.2) k.lineTo(X + v * w(y), y); k.lineTo(X + v * 0.08, y2); k.lineTo(X + v * w(y1) * 0.42, y1); k.closePath(); });
      });
      teile.push(function (k) { var y; k.moveTo(X - w(y2), y2); for (y = y2; y <= H; y += 0.2) k.lineTo(X - w(y), y); for (y = H; y >= y2; y -= 0.2) k.lineTo(X + w(y), y); k.closePath(); });
      teile.forEach(function (p) {
        m.form(p, eisen);
        m.c.save(); m.c.globalCompositeOperation = "destination-out"; m.c.globalAlpha = 0.42; m.c.beginPath(); p(m.c); m.c.fill(); m.c.restore();
        m.strich(p, hell(eisen, 0.9), 0.08);
      });
      m.strich(function (k) {
        var y = y2, yn, i, ya, yb;
        while (y < H * 0.96) { yn = Math.min(H * 0.96, y + Math.max(0.22, 1.5 * w(y))); k.moveTo(X - w(y), y); k.lineTo(X + w(yn), yn); k.moveTo(X + w(y), y); k.lineTo(X - w(yn), yn); k.moveTo(X - w(yn), yn); k.lineTo(X + w(yn), yn); y = yn; }
        [-1, 1].forEach(function (v) {
          var in1 = w(y1) * 0.42, ia, ib, oa, ob;
          for (i = 0; i < 5; i++) {
            ya = y1 + (y2 - y1) * i / 5; yb = y1 + (y2 - y1) * (i + 1) / 5; ia = X + v * (in1 + (0.08 - in1) * i / 5); ib = X + v * (in1 + (0.08 - in1) * (i + 1) / 5);
            k.moveTo(X + v * w(ya), ya); k.lineTo(ib, yb); k.moveTo(ia, ya); k.lineTo(X + v * w(yb), yb); k.moveTo(ib, yb); k.lineTo(X + v * w(yb), yb);
          }
          for (i = 0; i < 3; i++) {
            ya = -0.2 + (y1 + 0.2) * i / 4; yb = -0.2 + (y1 + 0.2) * (i + 1) / 4; oa = X + v * (w(0) + (w(y1) - w(0)) * i / 4); ob = X + v * (w(0) + (w(y1) - w(0)) * (i + 1) / 4);
            k.moveTo(oa, ya); k.lineTo(ob - v * 0.8, yb); k.moveTo(oa - v * 0.86, ya); k.lineTo(ob, yb); k.moveTo(ob - v * 0.8, yb); k.lineTo(ob, yb);
          }
        });
      }, hell(eisen, 0.95), 0.05, 0.95);
      [[y1, 0.3], [y2, 0.22], [y3, 0.14]].forEach(function (p) { m.kasten(X - w(p[0]) - 0.14, p[0] - 0.04, 2 * w(p[0]) + 0.28, p[1], hell(eisen, 0.8)); m.leucht(function (k) { k.rect(X - w(p[0]) - 0.1, p[0], 2 * w(p[0]) + 0.2, 0.07); }, WARM, 1); });
      m.nadel(X, H, 0.9, 0.12, eisen, 1, true); m.glut(X, H + 0.3, 0.8, KALT, 1);
      m.leuchtStrich(function (k) { [-1, 1].forEach(function (v) { k.moveTo(X + v * (w(0) - 0.45), 0); for (var y = 0.5; y <= H; y += 0.5) k.lineTo(X + v * w(y) * 0.92, y); }); }, [255, 190, 90], 0.16, 0.85);
      for (var i = 0; i < 90; i++) { var yy = H * m.z(); m.glut(X + (m.z() - 0.5) * 1.7 * w(yy), yy, 0.14, [255, 200, 110], 0.7); }
      /* Brücke über die Seine */
      m.kasten(-30, 0.22, 26, 0.14, [198, 190, 172]);
      m.strich(function (k) { for (var x = -30; x < -4.5; x += 5.2) { k.moveTo(x, 0.22); k.quadraticCurveTo(x + 2.6, -0.02, x + 5.2, 0.22); } }, [170, 162, 146], 0.1);
      m.uferlichter(-30, -4, 0.42, 1.0, 0.9);
      m.baeume(-88, 88, 0.05, { h: 0.9, abstand: 0.9, farbe: [70, 100, 56] });
      m.uferlichter(-88, 88, 0.05, 1.0, 0.9);
      m.schiff(31, 90, 30);
      m.promenade(9, { gelaender: false });
      m.ruecken({ farben: [[226, 214, 190], [216, 204, 180]], baum: 0.35, dach: [112, 118, 128] });
      return { boden: "stein", wasser: 9 };
    },
    /* Zürich: Grossmünster und Fraumünster an der Limmat, hinten der Uetliberg */
    zuerich: function (m) {
      m.ferne({ hoehe: 2.6, k0: 3, schichten: 2, farbe: [64, 96, 70], wald: [50, 82, 56], huelle: function (x) { return 0.3 + 0.7 * buckel(x, -50, 70); } });
      m.fernsehturm(-54, 2.0, 2.6, { alpha: 0.85 });
      m.ufer(140, [150, 146, 136], 0.3);
      m.haeuser(-88, 88, { n: 120, h0: 1.2, h1: 2.4, farben: WEISS.concat(STEIN), b0: 0.7, b1: 1.4, dunst: 0.15 });
      m.zeile(-89, 89, { h0: 0.9, h1: 1.7, b0: 1.0, b1: 2.2, farben: WEISS.concat(STEIN, [[226, 200, 160], [200, 214, 206]]) });
      m.kasten(6.5, -0.2, 3.6, 2.6, [170, 166, 156]); m.vieleck([6.4, 2.4, 10.2, 2.4, 9.8, 3.2, 6.8, 3.2], SCHIEFER);
      [7.2, 8.5].forEach(function (x) { m.kirchturm(x, 0.9, 4.3, { farbe: [176, 172, 162], helm: 0.01 }); m.bogen(x, 4.3, 0.36, 0.75, [104, 124, 116]); m.nadel(x, 5.0, 0.4, 0.06, [200, 180, 110], 1, true); });   // Grossmünster
      m.kirchturm(-11, 0.75, 3.6, { farbe: [150, 146, 138], helm: 2.3, helmFarbe: KUPFER }); m.kasten(-12.6, -0.2, 3.0, 2.0, [150, 146, 138]);                                                                // Fraumünster
      m.kirchturm(-19, 0.9, 3.1, { farbe: WEISS[1], helm: 1.3 }); m.kreis(-19, 2.6, 0.36, [240, 236, 220]); m.glut(-19, 2.6, 0.5, WARM, 0.9);                                                                 // St. Peter mit Uhr
      m.kasten(-30, 0.25, 22, 0.13, [176, 170, 158]);
      m.strich(function (k) { for (var x = -30; x < -8.5; x += 5.4) { k.moveTo(x, 0.25); k.quadraticCurveTo(x + 2.7, -0.02, x + 5.4, 0.25); } }, [150, 146, 136], 0.1);
      m.baeume(-88, 88, 0.0, { h: 0.7, abstand: 1.6 });
      m.uferlichter(-88, 88, 0.05, 0.9, 0.9);
      m.promenade(8);
      m.ruecken({ farben: WEISS.concat(STEIN), baum: 0.4 });
      return { boden: "stein", wasser: 8 };
    },
    /* Istanbul über das Goldene Horn: Hagia Sophia, Blaue Moschee, Galataturm */
    istanbul: function (m) {
      var f = kamm(m.z, { basis: 0.2, hoehe: 2.0, k0: 3, okt: 5, rau: 0.45, huelle: function (x) { return buckel(x, 0, 92); } });
      m.ufer(420, [120, 112, 98]);
      m.gelaende(function (x) { return Math.abs(x) < 89 ? f(x) : -0.2; }, -0.2, [150, 138, 120], [176, 162, 140], 1, 2.4);
      for (var i = 0; i < 420; i++) { var x = -88 + 176 * m.z(), y = (f(x) - 0.2) * m.z(); m.haus(x, 0.3 + 0.4 * m.z(), y + 0.5, m.wahl(WEISS.concat(BUNT)), DACH, 1, 0.5); }
      m.moschee(-14, 5.0, 3.4 + f(-14) * 0.4, 4, [206, 150, 130]);
      m.moschee(11, 5.6, 3.6 + f(11) * 0.4, 6);
      m.moschee(-38, 3.4, 2.6 + f(-38) * 0.3, 2); m.moschee(34, 3.0, 2.3 + f(34) * 0.3, 2);
      m.turm(58, 1.5, 4.6, { farbe: [176, 164, 146], rund: true, zb: 0.5, zh: 0.8 }); m.vieleck([57.1, 4.6, 58.9, 4.6, 58, 6.6], [96, 104, 116]);                        // Galataturm
      m.baeume(-88, 88, 0.0, { h: 0.6, abstand: 2.4, farbe: [48, 78, 50] });
      m.uferlichter(-88, 88, 0.03, 0.8, 0.9);
      m.schiff(-40, 210, 40); m.schiff(24, 300, 46);
      m.promenade(8);
      m.ruecken({ farben: WEISS.concat(BUNT), baum: 0.3, dach: DACH });
      return { boden: "stein", wasser: 8 };
    },
    /* Reykjavík: Hallgrímskirkja über bunten Dächern, gegenüber der Tafelberg Esja */
    reykjavik: function (m) {
      var esja = kamm(m.z, { basis: 0, hoehe: 3.2, k0: 2, okt: 6, rau: 0.4, huelle: function (x) { return Math.pow(buckel(x, -52, 44), 0.45); } });
      m.gelaende(esja, -0.3, [96, 110, 128], [120, 134, 150], 0.9, 3.2);
      m.auflage(esja, kamm(m.z, { basis: 1.5, hoehe: 1.2, k0: 50, okt: 5, rau: 0.7, zackig: true }), [236, 240, 246], 0.8);
      m.ufer(700, [64, 70, 66]);
      var hg = kamm(m.z, { basis: 0, hoehe: 1.3, k0: 2, okt: 3, rau: 0.4, huelle: function (x) { return buckel(x, 14, 60); } });
      m.gelaende(function (x) { return Math.abs(x) < 89 ? hg(x) : -0.2; }, -0.2, [84, 96, 84], [100, 112, 96], 1, 1.4);
      for (var i = 0; i < 300; i++) { var x = -40 + 110 * m.z(), y = hg(x) * m.z(); m.haus(x, 0.4 + 0.4 * m.z(), y + 0.45, m.wahl(BUNT), m.wahl([[178, 60, 50], [70, 100, 130], [80, 90, 100], [60, 110, 90]]), 1, 0.5); }
      /* Hallgrímskirkja: Betonorgel */
      var X = 11, y0 = hg(11) + 0.2, beton = [206, 204, 198];
      for (i = 9; i >= 1; i--) { var b = 0.2 + 0.2 * i, h = 4.4 * (1 - 0.86 * Math.sqrt(i / 9)); m.kasten(X - b, y0 - 0.5, 2 * b, h + 0.5, hell(beton, 1 - 0.035 * i)); }
      m.vieleck([X - 0.4, y0 + 3.7, X + 0.4, y0 + 3.7, X + 0.16, y0 + 5.0, X - 0.16, y0 + 5.0], beton); m.vieleck([X - 0.16, y0 + 5.0, X + 0.16, y0 + 5.0, X, y0 + 5.7], [150, 156, 160]);
      m.glut(X, y0 + 2.5, 2.4, KALT, 0.4); m.glut(X, y0 + 4.5, 0.4, WARM, 0.9);
      m.vieleck([33, 0.1, 37.4, 0.1, 37.9, 1.3, 33.6, 1.5], [84, 120, 140]); m.fenster(33.4, 0.15, 4.2, 1.1, { anteil: 0.7, zb: 0.3, zh: 0.25 });                           // Harpa
      m.uferlichter(-44, 76, 0.04, 0.9, 0.9);
      m.promenade(10, { laternen: false });
      m.ruecken({ farben: BUNT, baum: 0.1, dach: [80, 90, 100], h0: 4, h1: 5 });
      return { boden: "stein", wasser: 10 };
    },
    /* Madrid: vier Türme vor der Sierra, die zwei schiefen Türme der Puerta de Europa */
    madrid: function (m) {
      m.ferne({ hoehe: 2.2, k0: 5, zackig: true, schichten: 2, farbe: [120, 116, 126], rau: 0.45, huelle: function (x) { return 0.2 + 0.8 * buckel(x, 15, 100); } });
      m.skyline(-70, 70, { n: 30, h0: 1.0, h1: 3.2, dunst: 0.22, anteil: 0.3, frei: [-5, 5] });
      m.haeuser(-180, 180, { n: 500, h0: 0.5, h1: 1.4, farben: WEISS.concat([[214, 170, 130], [200, 150, 120]]), b0: 0.5, b1: 1.1, frei: [-5, 5] });
      m.turm(15.5, 1.3, 8.3, { farbe: [70, 86, 104], anteil: 0.3 }); m.kasten(15.0, 8.3, 1.0, 0.5, [60, 74, 92]);
      m.turm(18.3, 1.3, 8.7, { farbe: [150, 160, 168], anteil: 0.3, rund: true }); m.bogen(18.3, 8.7, 0.65, 0.35, [136, 146, 154]);
      m.turm(21.1, 1.3, 8.4, { farbe: [112, 132, 152], anteil: 0.3 }); m.vieleck([20.45, 8.4, 21.75, 8.4, 21.75, 8.9], [96, 116, 136]);
      m.turm(23.9, 1.3, 8.6, { farbe: [176, 182, 188], anteil: 0.3 }); m.kasten(23.25, 8.25, 1.3, 0.1, [60, 70, 84]);
      m.turm(27.2, 1.1, 6.4, { farbe: [96, 118, 140], anteil: 0.3 });
      /* Puerta de Europa: zwei Türme, die sich zuneigen */
      m.vieleck([-28.4, -0.2, -26.9, -0.2, -25.9, 4.0, -27.4, 4.0], [84, 96, 110]); m.vieleck([-23.1, -0.2, -21.6, -0.2, -22.6, 4.0, -24.1, 4.0], [84, 96, 110]);
      m.leuchtStrich(function (k) { k.moveTo(-28.4, -0.2); k.lineTo(-27.4, 4.0); k.lineTo(-25.9, 4.0); k.moveTo(-21.6, -0.2); k.lineTo(-22.6, 4.0); k.lineTo(-24.1, 4.0); }, WARM, 0.06, 0.8);
      m.fernsehturm(-52, 0, 5.4, { korbBei: 0.72 });                                          // Torrespaña
      m.baeume(-180, 180, -0.3, { h: 1.2, abstand: 2.6, farbe: [70, 92, 52] });
      m.laterne(-64, 8); m.laterne(66, 8);
      return { boden: "stein", wasser: -1 };
    }
  };

  /* ---------------------------------------------------------------------
     Allgemeine Kulissen
     --------------------------------------------------------------------- */
  var ART = {
    /* Stadt ohne eigenes Motiv. k: stil "us" | "eu" | "mittelmeer" | "orient", wasser, berge, palmen, hoch */
    stadt: function (m, k) {
      if (k.motiv && STADT[k.motiv]) return STADT[k.motiv](m, k);
      var stil = k.stil || "us", i;
      if (k.huegel) m.ferne({ hoehe: k.huegel, k0: 3, schichten: 3, farbe: [70, 100, 72], wald: [50, 82, 56], huelle: function (x) { return 1 - 0.5 * buckel(x, 0, 9); } });   // Waldberge rundum (Freiburg)
      else if (k.berge) m.ferne({ hoehe: k.berge, k0: 4, zackig: true, schichten: 3, farbe: k.bergFarbe || [134, 136, 142], fuss: [62, 88, 66], schnee: k.schnee, tief: 0.2, huelle: function (x) { return 0.45 + 0.55 * buckel(x, 40, 150) - 0.3 * buckel(x, 0, 7); } });
      else m.ferne({ hoehe: 0.9, k0: 3, schichten: 1, farbe: [84, 104, 84] });
      if (k.wasser) m.ufer(380, [72, 78, 70]);
      if (stil === "us") {
        m.fernstadt(-70, 80, { n: 60, h0: 0.5, h1: (k.hoch || 7.0) * 0.45, frei: [-5, 5] });
        m.dunst(0.16, 6);
        m.skyline(5, 58, { n: 34, h0: 1.4, h1: k.hoch || 7.0, dunst: 0.14, anteil: 0.33, b0: 0.9, b1: 2.3 });
        m.skyline(-48, -5, { n: 16, h0: 1.2, h1: (k.hoch || 7.0) * 0.6, dunst: 0.2, anteil: 0.3 });
        if (k.zwillingsspitze) { m.turm(24, 2.6, 7.4, { farbe: [150, 110, 96], anteil: 0.3 }); m.nadel(23.1, 7.4, 2.0, 0.16); m.nadel(24.9, 7.4, 2.0, 0.16); m.vieleck([22.7, 7.4, 25.3, 7.4, 24, 8.3], [120, 88, 78]); }
        m.haeuser(-88, 88, { n: 110, h0: 0.4, h1: 1.1, farben: STEIN.concat(ZIEGEL), dach: null, frei: [-5, 5] });
      } else if (stil === "orient") {
        m.skyline(8, 50, { n: 16, h0: 1.4, h1: k.hoch || 5.5, dunst: 0.16, anteil: 0.35, farben: GLAS.concat(WEISS) });
        m.haeuser(-88, 88, { n: 260, h0: 0.5, h1: 1.4, farben: WEISS, dach: null, b0: 0.5, b1: 1.2, frei: [-5, 5] });
        m.moschee(-16, 3.6, 2.6, 2, WEISS[0]); m.moschee(30, 2.6, 2.0, 2, WEISS[1]);
        if (k.fontaene) { m.strich(function (q) { q.moveTo(-36, 0); q.quadraticCurveTo(-36.2, 6, -35.6, 9.2); q.quadraticCurveTo(-34.6, 6, -34.2, 0); }, [236, 240, 244], 0.3, 0.85); m.glut(-35.6, 5, 3, KALT, 0.5); }
      } else {
        m.haeuser(-88, 88, { n: 160, h0: 0.9, h1: 2.0, farben: stil === "mittelmeer" ? WEISS.concat([[226, 190, 150]]) : STEIN.concat(WEISS), b0: 0.5, b1: 1.1, dach: DACH, dunst: 0.15, frei: [-5, 5] });
        m.zeile(-89, 89, { h0: 0.7, h1: 1.4, b0: 0.9, b1: 2.2, farben: stil === "mittelmeer" ? WEISS.concat([[226, 190, 150], [236, 214, 170]]) : STEIN.concat(WEISS), frei: [-5, 5] });
        m.skyline(8, 56, { n: 9, h0: 1.5, h1: k.hoch || 3.6, dunst: 0.16, anteil: 0.3 });
        m.kirchturm(-14, 0.7, 3.0, { farbe: stil === "mittelmeer" ? WEISS[1] : STEIN[1], helm: stil === "mittelmeer" ? 0.5 : 1.3 }); m.kirchturm(-30, 0.6, 2.4, { helm: 0.9 });
        if (stil === "mittelmeer") { m.bogen(-12, 1.6, 0.9, 0.9, [70, 110, 160]); m.kasten(-13.2, -0.2, 2.4, 1.8, WEISS[0]); }
      }
      if (k.palmen) for (i = 0; i < 16; i++) m.palme(-80 + 160 * m.z(), -0.2, 1.4 + 1.6 * m.z());
      m.baeume(-88, 88, 0.0, { h: 0.7, abstand: 1.3 });
      m.uferlichter(-88, 88, 0.03, 0.9, 0.9);
      if (k.wasser) { m.promenade(9); m.ruecken({ farben: stil === "us" ? ZIEGEL.concat(STEIN) : WEISS.concat(STEIN), baum: 0.4, dach: stil === "eu" ? SCHIEFER : null }); }
      else {
        m.haeuser(-180, -88, { n: 150, h0: 0.5, h1: 1.5, farben: STEIN.concat(WEISS), dach: stil === "us" ? null : DACH, b0: 0.5, b1: 1.2 });
        m.haeuser(88, 180, { n: 150, h0: 0.5, h1: 1.5, farben: STEIN.concat(WEISS), dach: stil === "us" ? null : DACH, b0: 0.5, b1: 1.2 });
        m.baeume(-180, 180, -0.3, { h: 1.3, abstand: 2.4 });
        m.laterne(-64, 8); m.laterne(66, 8);
      }
      return { boden: k.boden || "stein", wasser: k.wasser ? 9 : -1 };
    },

    /* Gipfel: Kammlinien in Dunstschichten, Schnee, vorn die Felskante.
       k: schnee (Grenze in Grad), kreuz, wald, see, farbe, gipfel (Höhe des Nachbargipfels), sanft */
    berg: function (m, k) {
      var z = m.z, n = 6, i, fels = k.farbe || [150, 150, 154], fern = k.fern || [170, 187, 212], schnee = k.schnee !== null && k.schnee !== undefined;
      function mulde(x) { return 1 - 0.5 * buckel(x, 0, 14); }                   // unter der Sonne bleibt der Kamm niedrig
      /* Dunst über dem Tiefland: deckt alles unter dem Horizont, am Horizont fast so hell wie der Himmel */
      m.kasten(-180, ALT_MIN - 1, 360, 0.3 - ALT_MIN + 1, m.vl(ALT_MIN, 0.3, hell(fern, 0.7), misch(fern, [224, 232, 244], 0.7)));
      for (i = 0; i < n; i++) {
        var t = i / (n - 1), nachbar = i === n - 3;                              // t: 0 fernste Kette … 1 nächster Grat
        var f = kamm(z, { basis: -0.9 - 6.2 * Math.pow(t, 1.3), hoehe: (k.gipfel || 7) * (0.5 + 0.5 * t) * (nachbar ? 1.6 : 1), k0: 4 + 3 * t, okt: 9, rau: k.sanft ? 0.42 : 0.56, zackig: !k.sanft,
          huelle: (function (i, nachbar) { return function (x) { return mulde(x) * (nachbar ? 0.45 + 0.55 * Math.max(buckel(x, -52, 34), buckel(x, 58, 40)) : 0.6 + 0.4 * buckel(x, 70 - 55 * i, 150)); }; })(i, nachbar) });
        var d = Math.pow(t, 0.8), farbe = misch(fern, fels, 0.15 + 0.85 * d), fuss = misch(fern, k.wald || hell(fels, 0.7), 0.1 + 0.75 * d);
        m.gelaende(f, -3 - 8 * t, hell(farbe, 1.12), fuss, 1, 1.5 - 5 * t); m.kasten(-180, ALT_MIN - 1, 360, -2 - 8 * t - ALT_MIN, fuss);
        m.relief(f, 0.1 + 0.26 * d, 0.7 + 1.3 * t);
        if (schnee) {
          var g = kamm(z, { basis: k.schnee - 2.6 * t - 0.4, hoehe: 1.5, k0: 36, okt: 6, rau: 0.72, zackig: true }), weiss = misch(fern, [246, 249, 255], 0.55 + 0.45 * d);
          m.auflage(f, g, weiss, 0.95);
          m.auflage(f, (function (g) { return function (x) { return g(x * 1.31 + 77) - 0.9; }; })(g), weiss, 0.45);
        }
        if (k.wald && t > 0.3) (function (f, t, d) {
          var w = kamm(z, { basis: 0, hoehe: 0.16 + 0.2 * t, k0: 260, okt: 3, rau: 0.8, zackig: true });
          var grenze = kamm(z, { basis: (k.waldBis === undefined ? -1.5 : k.waldBis) - 2.5 * t, hoehe: 1.6, k0: 14, okt: 5, rau: 0.6 }), wald = misch(fern, k.wald, 0.2 + 0.8 * d);
          m.gelaende(function (x) { return Math.min(f(x), grenze(x)) + w(x); }, ALT_MIN - 1, hell(wald, 1.15), hell(wald, 0.75), 1, 2);
        })(f, t, d);
        /* Dunst in den Tälern trennt die Ketten voneinander */
        if (i < n - 1) m.gelaende(kamm(z, { basis: -1.6 - 6.2 * Math.pow(t, 1.3), hoehe: 1.5, k0: 3, okt: 4, rau: 0.5 }), ALT_MIN - 1, misch(fern, [232, 238, 248], 0.5), fern, 0.5 - 0.3 * t, -1);
      }
      if (k.see) {
        m.form(function (q) { q.moveTo(-70, -9.4); q.bezierCurveTo(-40, -7.6, 10, -7.2, 46, -8.6); q.bezierCurveTo(20, -10.4, -30, -10.6, -70, -9.4); q.closePath(); }, m.vl(-10.6, -7.2, [58, 96, 124], [120, 160, 186]), 0.92);
      }
      /* Vordergrund: Felskante, darunter übernimmt der Erdboden des Shaders */
      var kante = kamm(z, { basis: -10.6, hoehe: 3.0, k0: 5, okt: 8, rau: 0.6, zackig: true });
      var vf = schnee && k.schnee < -2 ? [230, 236, 244] : (k.vorn || hell(fels, 0.9));
      m.gelaende(kante, ALT_MIN - 1, hell(vf, 1.05), hell(vf, 0.72), 1, -7);
      m.relief(kante, 0.35, 1.4);
      m.auflage(kante, kamm(z, { basis: -10.2, hoehe: 2.2, k0: 9, okt: 6, rau: 0.7, zackig: true }), hell(vf, 1.15), 0.4);
      if (k.kreuz) {
        var X = 26, Y = kante(X) - 0.2, gold = k.kreuz === "gold" ? [214, 176, 84] : [96, 84, 70];
        m.kasten(X - 0.14, Y, 0.28, 7.4, gold); m.kasten(X - 1.35, Y + 5.1, 2.7, 0.28, gold);
        if (k.kreuz === "gold") { m.kreis(X, Y + 5.24, 0.5, gold); [[-1.35, 5.24], [1.35, 5.24], [0, 7.4]].forEach(function (p) { m.kreis(X + p[0], Y + p[1], 0.2, gold); }); }
        m.strich(function (q) { q.moveTo(X, Y + 5.0); q.lineTo(X - 2.4, Y + 0.2); q.moveTo(X, Y + 5.0); q.lineTo(X + 2.6, Y + 0.3); }, [70, 70, 72], 0.04, 0.8);
      }
      if (k.steinmann) { var sx = -38, sy = kante(sx) - 0.1; [[0, 0, 1.0, 0.5], [0.05, 0.5, 0.8, 0.45], [-0.05, 0.95, 0.6, 0.4], [0.02, 1.35, 0.4, 0.34], [0, 1.69, 0.24, 0.24]].forEach(function (p) { m.form(function (q) { q.ellipse(sx + p[0], sy + p[1] + p[3] / 2, p[2] / 2, p[3] / 2, 0, 0, 6.2832); }, hell(fels, 0.7 + 0.3 * z())); }); }
      if (k.kuppeln) [[-52, 1.3], [-46.5, 1.0], [-41, 0.8]].forEach(function (p) {              // Sternwarte auf dem Nachbargrat
        m.kasten(p[0] - p[1] * 0.5, -3.4, p[1], p[1] * 0.6 + 0.2, [226, 228, 230]); m.bogen(p[0], -3.2 + p[1] * 0.6, p[1] * 0.5, p[1] * 0.5, [240, 242, 244]);
      });
      return { boden: schnee && k.schnee < -2 ? "schnee" : "fels", wasser: -1, bodenFarbe: schnee && k.schnee < -2 ? null : hell(vf, 0.95) };
    },

    /* Küste: vorn das Meer, seitlich Landzungen, hinter dir der Ort.
       k: motiv "kathedrale" | "leuchtturm" | "felsen" | "minarett", palmen, klippen, stil, boden */
    kueste: function (m, k) {
      var z = m.z, i, gruen = k.duerr ? [150, 132, 96] : [84, 110, 76];
      /* Landzungen links und rechts: laufen zur Mitte hin flach ins Meer */
      var land = kamm(z, { basis: -0.1, hoehe: k.klippen ? 2.6 : 1.5, k0: 3, okt: 7, rau: 0.5, huelle: function (x) { return glatt(k.motiv ? 14 : 24, 78, Math.abs(x)); } });
      var hinten = kamm(z, { basis: 0.2, hoehe: k.berge || 2.4, k0: 3, okt: 7, rau: 0.5, zackig: !!k.berge, huelle: function (x) { return glatt(84, 110, Math.abs(x)); } });
      m.gelaende(function (x) { return Math.abs(x) > 84 ? hinten(x) : -1.5; }, -1.5, hell(gruen, 0.9), hell(gruen, 0.7), 0.85, 3);
      m.gelaende(function (x) { return Math.abs(x) < 90 && Math.abs(x) > (k.motiv ? 15 : 25) ? land(x) : -0.25; }, -0.25, hell(gruen, 1.05), k.klippen ? [150, 140, 124] : hell(gruen, 0.75), 0.95, 2.4);
      if (k.motiv === "felsen") {                 // Gibraltar: steile Wand nach links, flacher Rücken nach rechts
        m.form(function (q) { q.moveTo(22, -0.2); q.lineTo(27, 3.2); q.lineTo(29.5, 7.6); q.lineTo(32, 8.4); q.bezierCurveTo(38, 8.6, 41, 6.6, 47, 7.0); q.bezierCurveTo(56, 6.4, 62, 3.4, 72, 0.6); q.lineTo(76, -0.2); q.closePath(); }, m.vl(-0.2, 8.4, [150, 146, 132], [206, 200, 186]));
        m.form(function (q) { q.moveTo(34, -0.2); q.bezierCurveTo(40, 3.4, 50, 4.4, 60, 2.2); q.lineTo(74, -0.2); q.closePath(); }, [92, 112, 78], 0.85);
        m.haeuser(30, 76, { n: 90, h0: 0.3, h1: 0.9, farben: WEISS, dach: DACH }); m.uferlichter(26, 76, 0.02, 0.8, 0.9); m.glut(31.5, 8.5, 0.3, ROT, 1);
      }
      if (k.motiv === "kathedrale") {
        m.haeuser(18, 66, { n: 120, h0: 0.5, h1: 1.5, farben: WEISS, dach: k.stil === "balearen" ? DACH : null, b0: 0.6, b1: 1.2 });
        if (k.stil === "balearen") {              // Palma: gotische Kathedrale mit Strebepfeilern
          m.kasten(30, -0.2, 9, 4.2, m.vl(0, 4.2, [176, 150, 110], [226, 200, 150])); m.vieleck([30, 4.2, 39, 4.2, 38.4, 5.0, 30.6, 5.0], [176, 150, 110]);
          for (i = 0; i < 9; i++) { m.kasten(30.2 + i * 1.05, -0.2, 0.3, 4.9, [206, 180, 132]); m.vieleck([30.2 + i * 1.05, 4.7, 30.5 + i * 1.05, 4.7, 30.35 + i * 1.05, 5.5], [206, 180, 132]); }
          m.kirchturm(40.4, 1.2, 4.6, { farbe: [214, 188, 140], helm: 0.5 }); m.glut(34.5, 2.2, 5, WARM, 0.35);
        } else { m.kathedrale(38, 9, 5.2); }
        m.uferlichter(16, 68, 0.02, 0.7, 0.9);
      }
      if (k.motiv === "leuchtturm") {
        var lx = -34, ly = land(lx) - 0.1;
        m.vieleck([lx - 0.55, ly, lx + 0.55, ly, lx + 0.38, ly + 5.0, lx - 0.38, ly + 5.0], [236, 232, 224]); m.kasten(lx - 0.5, ly + 2.0, 1.0, 1.0, [150, 70, 56]);
        m.kasten(lx - 0.5, ly + 5.0, 1.0, 0.16, [50, 52, 56]); m.kasten(lx - 0.3, ly + 5.16, 0.6, 0.55, [70, 80, 90]); m.vieleck([lx - 0.42, ly + 5.71, lx + 0.42, ly + 5.71, lx, ly + 6.2], [50, 52, 56]);
        m.leucht(function (q) { q.rect(lx - 0.26, ly + 5.2, 0.52, 0.45); }, [255, 244, 200], 1); m.glut(lx, ly + 5.42, 4.5, [255, 240, 190], 1);
        m.haus(lx + 2.4, 1.8, ly + 0.9, WEISS[0], [120, 60, 50], 1, 0.6);
      }
      if (k.motiv === "minarett") {
        m.haeuser(16, 70, { n: 150, h0: 0.5, h1: 1.6, farben: WEISS, dach: null, b0: 0.6, b1: 1.3 });
        m.moschee(36, 3.2, 2.4, 1, WEISS[0]); m.moschee(54, 2.4, 1.8, 2, WEISS[1]); m.uferlichter(16, 70, 0.02, 0.7, 0.9);
      }
      if (k.ort) { m.haeuser(-72, -22, { n: 80, h0: 0.4, h1: 1.2, farben: k.ort === "bunt" ? BUNT : WEISS, dach: DACH }); m.kirchturm(-48, 0.5, 2.2, { farbe: WEISS[0], helm: 1.0 }); m.uferlichter(-72, -22, 0.02, 0.8, 0.9); }
      if (k.hochhaeuser) { m.skyline(20, 70, { n: 22, h0: 1.2, h1: k.hochhaeuser, dunst: 0.12, anteil: 0.35, farben: GLAS.concat(WEISS) }); m.uferlichter(18, 72, 0.02, 0.7, 0.9); }
      /* hinter dir: Häuser am Hang, Bäume oder Palmen */
      for (i = 0; i < 150; i++) { var x = 96 + 168 * z(); if (x > 180) x -= 360; m.haus(x, 1.0 + 1.6 * z(), 0.6 + hinten(x) * 0.55 * z() + 1.4 * z(), m.wahl(k.ort === "bunt" ? BUNT : WEISS), k.flach ? null : DACH, 1, 0.45); }
      for (i = 0; i < (k.palmen ? 12 : 0); i++) { var px = 60 + 240 * z(); if (px > 180) px -= 360; m.palme(px, -2.5, 6 + 8 * z()); }
      if (!k.palmen) for (i = 0; i < 16; i++) { var bx = 100 + 160 * z(); if (bx > 180) bx -= 360; if (k.nadel) m.tanne(bx, -2, 6 + 7 * z()); else m.laubbaum(bx, -2, 5 + 6 * z(), k.duerr ? [96, 104, 60] : LAUB); }
      return { boden: k.boden || "sand", wasser: 14 };
    },

    /* See: Wasser vorn, gegenüber Hügel, optional die Alpen dahinter */
    see: function (m, k) {
      var z = m.z, i;
      if (k.alpen) m.ferne({ hoehe: k.alpen, k0: 7, zackig: true, schichten: 3, farbe: [104, 116, 132], schnee: k.alpen * 0.62, huelle: function (x) { return 0.5 + 0.5 * buckel(x, k.alpenBei || 25, 120) - 0.25 * buckel(x, 0, 7); } });
      m.ferne({ hoehe: k.huegel || 1.3, k0: 4, schichten: 2, farbe: [92, 124, 88], wald: [70, 104, 70], huelle: function (x) { return 1 - 0.5 * buckel(x, 0, 9); } });
      m.ufer(2500, [78, 96, 74]);
      m.haeuser(-80, 80, { n: 120, h0: 0.25, h1: 0.6, farben: WEISS, dach: DACH, b0: 0.25, b1: 0.5, frei: [-4, 4] });
      m.kirchturm(-22, 0.3, 1.2, { farbe: WEISS[0], helm: 0.6, zwiebel: !!k.zwiebel }); m.kirchturm(36, 0.3, 1.1, { farbe: WEISS[0], helm: 0.6, zwiebel: !!k.zwiebel });
      m.uferlichter(-80, 80, 0.02, 1.4, 0.8);
      /* Segelboote */
      [[-30, 1.0], [14, 0.7], [48, 1.3], [-58, 0.6]].forEach(function (p) {
        m.vieleck([p[0], -0.5, p[0] + p[1] * 0.07, -0.5, p[0] + p[1] * 0.07, -0.5 + p[1] * 1.9], [246, 244, 238]); m.vieleck([p[0] + p[1] * 0.1, -0.45, p[0] + p[1] * 0.75, -0.45, p[0] + p[1] * 0.1, -0.5 + p[1] * 1.6], [236, 232, 224]);
        m.vieleck([p[0] - p[1] * 0.5, -0.5, p[0] + p[1] * 0.9, -0.5, p[0] + p[1] * 0.7, -0.5 - p[1] * 0.16, p[0] - p[1] * 0.35, -0.5 - p[1] * 0.16], [60, 70, 84]);
      });
      /* Schilf und Bäume am eigenen Ufer, hinter dir Wiese mit Bäumen */
      for (i = 0; i < 26; i++) { var x = 96 + 168 * z(); if (x > 180) x -= 360; m.laubbaum(x, -2.5, 6 + 9 * z()); }
      m.haeuser(100, 180, { n: 14, h0: 0.8, h1: 1.6, farben: WEISS, dach: DACH, b0: 1.5, b1: 2.5 });
      return { boden: "gras", wasser: 10 };
    },

    /* Wüste am Nil: Tempel, Palmen, Felsberge von Theben. k: tempel */
    wueste: function (m, k) {
      var z = m.z, i, ocker = [196, 160, 112];
      m.ferne({ hoehe: k.berge || 2.6, k0: 4, schichten: 3, farbe: ocker, fern: [206, 190, 170], rau: 0.5, zackig: true, huelle: function (x) { return 0.5 + 0.5 * buckel(x, -60, 150) - 0.25 * buckel(x, 0, 8); } });
      var dune = kamm(z, { basis: -0.3, hoehe: 0.9, k0: 6, okt: 4, rau: 0.4 });
      m.gelaende(dune, -1, [222, 190, 136], [200, 166, 116], 1, 0.6);
      if (k.tempel) {
        var stein = [206, 176, 128];
        /* Pylon: zwei schräge Türme mit Tor */
        [[-30, -24.2], [-22.2, -16.4]].forEach(function (p) { m.vieleck([p[0], -0.2, p[1], -0.2, p[1] - 0.5, 4.4, p[0] + 0.5, 4.4], m.vl(0, 4.4, hell(stein, 0.8), stein)); m.kasten(p[0] + 0.3, 4.4, p[1] - p[0] - 0.6, 0.2, hell(stein, 0.85)); });
        m.kasten(-24.4, -0.2, 2.4, 2.6, hell(stein, 0.7)); m.kasten(-23.9, -0.2, 1.4, 2.0, [60, 50, 40]);
        m.vieleck([-33.3, -0.2, -32.5, -0.2, -32.75, 6.2, -33.05, 6.2], [214, 170, 130]); m.vieleck([-33.05, 6.2, -32.75, 6.2, -32.9, 6.8], [226, 190, 110]);      // Obelisk
        /* Säulenhalle */
        for (i = 0; i < 9; i++) { var sx = -12 + i * 2.1; m.kasten(sx - 0.42, -0.2, 0.84, 3.6, m.hl(sx - 0.42, sx + 0.42, hell(stein, 0.7), hell(stein, 1.1), hell(stein, 0.85))); m.vieleck([sx - 0.42, 3.4, sx + 0.42, 3.4, sx + 0.72, 3.9, sx - 0.72, 3.9], hell(stein, 0.9)); }
        m.kasten(-12.9, 3.9, 18.6, 0.7, hell(stein, 0.86));
        [-15.2, 6.6].forEach(function (sx) { m.kasten(sx - 0.7, -0.2, 1.4, 1.0, hell(stein, 0.8)); m.vieleck([sx - 0.5, 0.8, sx + 0.5, 0.8, sx + 0.4, 2.6, sx - 0.4, 2.6], hell(stein, 0.9)); m.kreis(sx, 2.9, 0.42, hell(stein, 0.9)); });   // Sitzfiguren
        m.glut(-3, 1.8, 9, [255, 190, 110], 0.4); m.glut(-23, 2, 6, [255, 190, 110], 0.4);
      }
      for (i = 0; i < 30; i++) { var px = (k.tempel ? 12 : -80) + (k.tempel ? 70 : 160) * z(); m.palme(px, dune(px) - 0.3, 1.6 + 2.6 * z()); }
      m.haeuser(20, 80, { n: 40, h0: 0.3, h1: 0.8, farben: [[226, 200, 160], [206, 180, 140]], dach: null, b0: 0.5, b1: 1.0 });
      for (i = 0; i < 9; i++) { var qx = 100 + 160 * z(); if (qx > 180) qx -= 360; m.palme(qx, -2.5, 7 + 8 * z()); }
      return { boden: "sand", wasser: -1 };
    },

    /* Outback: rote Erde, Tafelberg, Eukalyptus und Flaschenbäume */
    outback: function (m, k) {
      var z = m.z, i, rot = [176, 96, 60];
      m.ferne({ hoehe: 1.2, k0: 3, schichten: 2, farbe: rot, fern: [196, 160, 150], rau: 0.4 });
      /* Tafelberg */
      m.form(function (q) { q.moveTo(24, -0.2); q.lineTo(28, 1.6); q.lineTo(30, 2.6); q.lineTo(52, 2.7); q.lineTo(54, 1.7); q.lineTo(60, -0.2); q.closePath(); }, m.vl(-0.2, 2.7, [150, 82, 52], [196, 110, 70]));
      m.kasten(30, 2.1, 22, 0.6, [206, 120, 76], 0.6);
      if (k.klippen) m.form(function (q) { q.moveTo(-72, -0.2); q.lineTo(-70, 3.0); q.lineTo(-48, 3.4); q.lineTo(-42, 2.2); q.lineTo(-30, 2.0); q.lineTo(-26, -0.2); q.closePath(); }, m.vl(-0.2, 3.4, [170, 110, 70], [220, 160, 100]));
      for (i = 0; i < 260; i++) { var x = -180 + 360 * z(); m.kreis(x, -0.2 + 0.2 * z(), 0.1 + 0.2 * z(), hell([110, 120, 70], 0.7 + 0.5 * z())); }             // Spinifex
      for (i = 0; i < 26; i++) {
        var bx = -180 + 360 * z(), h = 1.5 + 6 * z() * z();
        if (Math.abs(bx) < 6) continue;
        if (k.flaschenbaum && z() < 0.4) {       // Boab: dicker Stamm, kahle Äste
          m.form(function (q) { q.moveTo(bx - h * 0.1, -0.4); q.bezierCurveTo(bx - h * 0.24, h * 0.2, bx - h * 0.16, h * 0.5, bx - h * 0.05, h * 0.62); q.lineTo(bx + h * 0.05, h * 0.62); q.bezierCurveTo(bx + h * 0.16, h * 0.5, bx + h * 0.24, h * 0.2, bx + h * 0.1, -0.4); q.closePath(); }, [130, 110, 96]);
          m.strich(function (q) { for (var j = 0; j < 7; j++) { var w = (j / 6 - 0.5) * 2.2; q.moveTo(bx, h * 0.6); q.quadraticCurveTo(bx + Math.sin(w) * h * 0.2, h * 0.8, bx + Math.sin(w) * h * 0.42, h * 0.72 + Math.cos(w) * h * 0.26); } }, [110, 94, 82], Math.max(1.5 * m.px, h * 0.02));
        } else {                                 // Eukalyptus: heller Stamm, lichte Krone
          m.strich(function (q) { q.moveTo(bx, -0.4); q.quadraticCurveTo(bx + h * 0.08, h * 0.4, bx - h * 0.04, h * 0.7); }, [206, 196, 180], Math.max(1.5 * m.px, h * 0.035));
          for (var j = 0; j < 6; j++) m.kreis(bx + (z() - 0.5) * h * 0.6, h * (0.6 + 0.35 * z()), h * (0.1 + 0.1 * z()), hell([96, 116, 80], 0.75 + 0.5 * z()), 0.9);
        }
      }
      return { boden: "erde", wasser: -1 };
    },

    /* Land: Hügel, Felder, Bäume, ein Ort. k: stil "eu" | "us", nadel, kathedrale, steppe */
    land: function (m, k) {
      var z = m.z, i, gruen = k.steppe ? [150, 140, 90] : [88, 122, 70];
      m.ferne({ hoehe: k.hoch || 2.2, k0: 4, schichten: 3, farbe: gruen, wald: k.steppe ? null : (k.nadel ? [46, 76, 54] : [60, 92, 56]), huelle: function (x) { return 1 - 0.55 * buckel(x, 0, 10); } });
      m.dunst(0.18, 4);
      var nah = kamm(z, { basis: -0.5, hoehe: 1.0, k0: 5, okt: 5, rau: 0.45 });
      m.gelaende(nah, -1.5, hell(gruen, 1.15), hell(gruen, 0.9), 1, 0.6);
      if (!k.steppe) for (i = 0; i < 40; i++) { var fx = -180 + 360 * z(), fb = 3 + 6 * z(); m.form(function (q) { q.moveTo(fx, -0.45); q.lineTo(fx + fb, -0.45); q.lineTo(fx + fb * 0.8, Math.min(nah(fx + fb * 0.8), 0.2)); q.lineTo(fx + fb * 0.2, Math.min(nah(fx + fb * 0.2), 0.2)); q.closePath(); }, m.wahl([[196, 180, 96], [120, 150, 76], [160, 150, 90], [104, 136, 70]]), 0.55); }
      if (k.stil === "us") {
        m.haus(-26, 2.2, 1.3, [160, 60, 50], [90, 90, 96], 1, 0.3); m.kasten(-23.4, -0.2, 0.7, 2.3, [196, 196, 190]); m.bogen(-23.05, 2.1, 0.35, 0.3, [176, 176, 172]);      // Scheune und Silo
        m.strich(function (q) { q.moveTo(31, -0.2); q.lineTo(31, 2.4); }, [120, 120, 120], 0.07); m.strich(function (q) { for (var j = 0; j < 8; j++) { q.moveTo(31, 2.4); q.lineTo(31 + 0.5 * Math.cos(j * 0.785), 2.4 + 0.5 * Math.sin(j * 0.785)); } }, [150, 150, 150], 0.05);
        m.haeuser(40, 70, { n: 16, h0: 0.4, h1: 0.8, farben: WEISS, dach: [90, 90, 96] });
      } else {
        m.haeuser(14, 56, { n: 70, h0: 0.4, h1: 1.0, farben: WEISS.concat(STEIN), dach: DACH });
        if (k.kathedrale) { m.kasten(30, -0.2, 5, 2.2, STEIN[0]); m.kirchturm(30.6, 0.9, 3.4, { farbe: STEIN[0], helm: 2.0, helmFarbe: STEIN[1] }); m.kirchturm(32.2, 0.9, 3.4, { farbe: STEIN[0], helm: 2.0, helmFarbe: STEIN[1] }); m.kirchturm(34.4, 0.8, 2.6, { farbe: STEIN[0], helm: 1.2, helmFarbe: STEIN[1] }); m.glut(32, 2, 4, WARM, 0.4); }
        else m.kirchturm(32, 0.5, 2.0, { farbe: WEISS[0], helm: 1.1 });
        m.uferlichter(14, 56, 0.1, 1.2, 0.8);
      }
      for (i = 0; i < 70; i++) {
        var x = -180 + 360 * z(), h = 1.2 + 7 * Math.pow(z(), 3);
        if (Math.abs(x) < 7 && h > 2) continue;
        if (k.nadel) m.tanne(x, nah(x) - 0.4 - h * 0.1, h); else m.laubbaum(x, nah(x) - 0.4 - h * 0.1, h, k.steppe ? [110, 116, 66] : LAUB);
      }
      return { boden: k.steppe ? "steppe" : "gras", wasser: -1 };
    },

    /* offenes Meer und Eis: nur der Horizont */
    meer: function () { return { boden: "wasser", wasser: 0 }; },
    eis: function (m) {
      m.ferne({ hoehe: 1.6, k0: 4, schichten: 2, farbe: [206, 216, 230], fern: [200, 212, 230], zackig: true, rau: 0.5, schnee: 0.2 });
      return { boden: "schnee", wasser: -1 };
    }
  };

  /* Höhe der Kulisse je halbem Grad Azimut (für die Blendung: Steht die Sonne hinter einem Haus?) */
  function profil(cF) {
    var klein = document.createElement("canvas"); klein.width = 720; klein.height = 180;
    var q = klein.getContext("2d", { willReadFrequently: true });
    q.drawImage(cF, 0, 0, 720, 180);
    var d = q.getImageData(0, 0, 720, 180).data, p = new Float32Array(720), x, y;
    for (x = 0; x < 720; x++) {
      p[x] = ALT_MIN;
      for (y = 0; y < 180; y++) if (d[(y * 720 + x) * 4 + 3] > 96) { p[x] = ALT_MAX - (y / 180) * (ALT_MAX - ALT_MIN); break; }
    }
    return p;
  }

  /* ---------------------------------------------------------------------
     Vordergrund für alle Orte an Land: große Bäume als Rahmen weit links und
     rechts (im Bild „Vor Ort“ am Bildrand), dazu Leute, die mit der
     Finsternisbrille zur Sonne schauen, und ein Fernrohr. Alles steht auf
     dem Erdboden des Shaders: Füße in D Metern Entfernung bei der Höhe
     −atan(Augenhöhe / D). r: Ergebnis der Kulisse (Boden, Wasserkante),
     sonne: Höhe der Sonne zur Mitte der Finsternis in Grad.
     --------------------------------------------------------------------- */
  var JACKEN = [[196, 70, 58], [60, 90, 140], [222, 198, 92], [70, 112, 92], [232, 232, 226], [44, 48, 60], [150, 84, 122], [226, 132, 60]];
  var HOSEN = [[50, 56, 70], [72, 66, 60], [36, 38, 44], [92, 102, 122], [150, 140, 120]];
  var HAARE = [[60, 44, 30], [30, 26, 24], [152, 112, 62], [190, 190, 186], [112, 62, 40]];
  var HAUT = [[224, 182, 152], [198, 152, 118], [142, 102, 78]];
  function vordergrund(m, k, r, sonne) {
    if (r.boden === "wasser" || k.art === "eis" || k.art === "meer") return;
    var z = m.z, kante = r.wasser > 0 ? r.wasser : 99, tief = sonne < 14;
    var baum = k.art === "berg" ? null : k.art === "wueste" || k.palmen ? "palme" : k.art === "outback" ? "eukalyptus" : k.nadel ? "nadel" : "laub";
    var laub = k.duerr || k.steppe ? [104, 112, 62] : null;
    if (baum) {
      [[-1, (tief ? 68 : 50) + 6 * z()], [1, (tief ? 71 : 54) + 6 * z()], [-1, 122 + 22 * z()], [1, 128 + 22 * z()]].forEach(function (p, i) {
        var D = Math.min(kante - 1.3, 11 + 4.5 * z()), H = baum === "palme" ? 7.5 + 3 * z() : baum === "nadel" ? 9.5 + 4 * z() : 7 + 3.6 * z();
        if (i > 1 && z() < 0.35) return;
        m.grosserBaum(p[0] * p[1], D, H, baum, laub);
      });
    }
    /* zwei Grüppchen Beobachter und ein Fernrohr; bei tiefer Sonne weiter außen */
    var innen = tief ? 26 : 20;
    [[-1, innen + 8 + 6 * z(), 3], [1, innen + 3 + 5 * z(), 2]].forEach(function (g, gi) {
      var D = Math.min(kante - 0.9, 11 + 2.5 * z()), mg = Math.atan(1 / D) / GRAD, x = g[0] * g[1], i;
      for (i = 0; i < g[2]; i++) {
        var kind = i === 1 && gi === 0;
        m.person(x + i * (0.62 + 0.2 * z()) * mg, D + 0.3 * (z() - 0.5), { gross: kind ? 1.22 + 0.16 * z() : 1.62 + 0.24 * z(), jacke: m.wahl(JACKEN), hose: m.wahl(HOSEN), haar: m.wahl(HAARE), haut: m.wahl(HAUT),
          arm: kind ? "zeigt" : z() < 0.62 ? "brille" : "unten", hut: (k.art === "wueste" || k.art === "outback") && z() < 0.6 ? [226, 214, 184] : null });
      }
      if (gi === 1) m.stativ(x - 1.5 * mg, D - 0.2, 1.3);
    });
  }

  function male(cF, cL, kulisse, saat, sonne) {
    var m = new Maler(cF, cL, saat || 1), k = kulisse || { art: "land" };
    var r = (ART[k.art] || ART.land)(m, k) || {};
    vordergrund(m, k, r, sonne === undefined ? 45 : sonne);
    var b = BODEN[r.boden] || BODEN.gras;
    return { boden: r.boden || "gras", art: ["stein", "gras", "sand", "fels", "schnee", "erde", "steppe", "wasser"].indexOf(r.boden || "gras"), a: r.bodenFarbe ? r.bodenFarbe.map(function (v) { return v / 255; }) : b.a, b: r.bodenFarbe ? r.bodenFarbe.map(function (v) { return v / 255 * 0.66; }) : b.b,
      korn: b.korn, fugen: b.fugen, wasser: r.wasser === undefined ? -1 : r.wasser, auge: AUGE, profil: profil(cF) };
  }

  window.FinsternisKulissen = { male: male, ALT_MIN: ALT_MIN, ALT_MAX: ALT_MAX, BODEN: BODEN };
})();
