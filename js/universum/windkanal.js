/* =========================================================================
   WINDKANAL (Interaktives Universum, 2D-Canvas, ohne three.js)
   =========================================================================
   Ein Windkanal zum Hineinstellen und Hineinzeichnen: Flugzeuge, Autos,
   ein Fahrrad, eine Kuh oder die eigene Form. Farbige Pfeile zeigen, wie
   schnell die Luft wo strömt, Rauchfäden zeigen ihren Weg.

   Drei Dateien:
     windkanal-stroemung.js   Rechenkern (Gitter-Boltzmann, dort erklärt)
     windkanal-formen.js      die Schattenrisse der Formen
     windkanal.js             diese Datei: Bild, Bedienung, Messung

   Ablauf je Bild:
     1. Form (Vorlage und Gemaltes) steht als Bild in `formBild`. Daraus
        wird die Maske des Rechengitters: jede Zelle Luft oder Körper.
     2. Rechenkern ein paar Schritte weiter (so viele, wie das Gerät in
        etwa 8 ms schafft).
     3. Rauchfäden mit der Strömung verschieben, Kraft mitteln, zeichnen.

   Messung: Der Rechenkern liefert die Kraft auf den Körper. Daraus wird
     c_w = Kraft nach hinten / (½ · Dichte · Tempo² · Höhe der Form)
   (dazu eine Korrektur für die Enge des Kanals, siehe messe()).
   Das ist der Widerstandswert im FLACHEN Kanal: Die Luft kann nur oben und
   unten vorbei, nicht seitlich. Deshalb sind die Zahlen größer als bei
   echten Autos (steht im Lesetext). Vergleiche zwischen Formen stimmen.
   Auftrieb wird als Vielfaches des Widerstands angegeben.

   Vereinfachungen (stehen auch im Lesetext): flacher Schnitt statt Raum;
   die Luft ist zäher als echte (sonst bräuchte man Millionen Zellen);
   kein Überschall; der Regler „Windtempo“ macht die Luft dünnflüssiger
   und beschriftet die Farbskala, die Kraft wächst mit dem Quadrat.

   Bedienung: Form ziehen, mit Stift und Radierer malen, Pfeiltasten hoch
   und runter für den Anstellwinkel, Leertaste Pause, F Vollbild.
   Startadresse: #<form-id>, z. B. #kuh, #fluegel, #leer.

   Test-Zugang: document.querySelector(".wind-buehne")._wind
   ========================================================================= */
(function () {
  "use strict";

  var VOLL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var U0 = 0.1;                 // Windtempo in Gittereinheiten (Zellen je Rechenschritt)
  var S_MAX = 1.8;              // die Farbskala reicht bis zum 1,8-fachen Windtempo
  var EINLAUF = 6;              // nach einer Änderung zählt die Messung erst, wenn die Luft 0,6-mal durch den Kanal ist (mal Gitterbreite in Schritten)
  var FERTIG = 16;              // ab hier gilt die Messung als verlässlich (ebenso)
  var STUFEN = 14;              // Farbstufen der Pfeile

  function baue(buehne) {
    var T = window.Tisch.baue(buehne);
    if (!T || !window.WindStroemung || !window.WindFormen) return;
    var el = window.Seite.el, ctx = T.ctx, zahl = T.zahl;
    var FORMEN = window.WindFormen.liste, GRUPPEN = window.WindFormen.gruppen;
    var rahmen = T.rahmen;
    rahmen.classList.add("wind-rahmen");
    buehne.classList.add("wind-buehne");

    var F = { text: T.farbe("text"), schwach: T.farbe("text-schwach"), grund: T.farbe("wind-grund"),
              koerper: T.farbe("wind-koerper"), band: T.farbe("wind-band"), rauch: T.farbe("wind-rauch"),
              rad: T.farbe("wind-rad"), sog: T.farbe("wind-sog"), stau: T.farbe("wind-stau"), gruen: T.farbe("sichtbar") };

    /* ----- Farbskala: fünf Stützfarben aus dem CSS, dazwischen gemischt ----- */
    function rgb(hex) {
      var h = hex.replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    var STUETZ = [0, 1, 2, 3, 4].map(function (i) { return rgb(T.farbe("wind-" + i)); });
    var LUT = new Uint8Array(256 * 3);
    (function () {
      for (var i = 0; i < 256; i++) {
        var t = i / 255 * 4, a = Math.min(3, Math.floor(t)), f = t - a;
        for (var k = 0; k < 3; k++) LUT[3 * i + k] = Math.round(STUETZ[a][k] + f * (STUETZ[a + 1][k] - STUETZ[a][k]));
      }
    })();
    function farbe(i) { return "rgb(" + LUT[3 * i] + "," + LUT[3 * i + 1] + "," + LUT[3 * i + 2] + ")"; }
    var STUFEN_FARBE = [];
    for (var sf = 0; sf < STUFEN; sf++) STUFEN_FARBE.push(farbe(Math.round(255 * sf / (STUFEN - 1))));
    var SOG = rgb(F.sog), STAU = rgb(F.stau), GRUND = rgb(F.grund);

    /* ----- Zustand ----- */
    var schmal = window.innerWidth < 640;
    var Z = {
      form: null, px: 0.4, py: 0.5, winkel: 0, wind: 100,
      pfeile: T.ruhig ? "raster" : "fluss", rauch: false, grund: "aus", werkzeug: "hand", pause: false,
      zellen: schmal ? 13000 : 24000
    };
    var S = null, nx = 0, ny = 0, zelle = 1;
    var formBild = document.createElement("canvas"), fctx = formBild.getContext("2d");
    var zierBild = document.createElement("canvas"), zctx = zierBild.getContext("2d");   // Räder: nur Bild, keine Strömung
    var klein = document.createElement("canvas"), kctx = null;
    var grundBild = document.createElement("canvas"), gctx = null, grundDaten = null;
    var maske = null, maskeAlt = true, formHoehe = 1, formZellen = 0;
    var striche = [];                       // Gemaltes: {r, weg, p: [x, y, …]} in Anteilen von Breite und Höhe
    var anstoss = 0;                        // so viele Schritte lang bekommt der Wind nach dem Laden einer Form einen Schubs
    var seit = 0, sumX = 0, sumY = 0, sumN = 0;      // Messung
    var rang = {};                          // id → {name, cw}
    var faeden = [];

    function formVon(id) { for (var i = 0; i < FORMEN.length; i++) if (FORMEN[i].id === id) return FORMEN[i]; return null; }

    /* ===================== Gitter und Form ===================== */
    function bodenY() { return T.h - zelle; }
    function lage() {
      /* Mitte, Maßstab und Drehung des Kästchens der Form im Bild */
      var f = Z.form, bx = f.box[2] - f.box[0], by = f.box[3] - f.box[1];
      var s = Math.min(f.l * T.b / bx, (f.boden ? 0.27 : 0.25) * T.h / by, 0.7 * T.b / bx);
      var halbB = 0.5 * s * bx, halbH = 0.5 * s * by;
      var cx = Math.max(halbB + 3 * zelle, Math.min(T.b - halbB - 3 * zelle, Z.px * T.b));
      var cy = f.boden ? bodenY() - halbH : Math.max(halbH + 3 * zelle, Math.min(T.h - halbH - 3 * zelle, Z.py * T.h));
      return { cx: cx, cy: cy, s: s, w: f.boden ? 0 : Z.winkel * Math.PI / 180 };
    }
    function maleForm() {
      var d = T.dpr, c = fctx;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, formBild.width, formBild.height);
      c.fillStyle = c.strokeStyle = F.koerper;
      var f = Z.form, L = lage();
      c.setTransform(d, 0, 0, d, 0, 0);
      c.translate(L.cx, L.cy); c.rotate(L.w); c.scale(L.s, L.s);
      c.translate(-0.5 * (f.box[0] + f.box[2]), -0.5 * (f.box[1] + f.box[3]));
      c.zier = [];
      f.z(c, 1.7 * zelle / L.s);
      var zier = c.zier; c.zier = null;
      c.setTransform(d, 0, 0, d, 0, 0);
      zctx.setTransform(1, 0, 0, 1, 0, 0);
      zctx.clearRect(0, 0, zierBild.width, zierBild.height);
      zctx.setTransform(fctxLage(L, f, d));
      zctx.fillStyle = zctx.strokeStyle = F.rad;
      zctx.nabenFarbe = F.koerper;
      zier.forEach(function (fn) { fn(zctx); });
      striche.forEach(function (st) { maleStrich(st, 0); });
      maskeAlt = true;
    }
    function fctxLage(L, f, d) {
      return new DOMMatrix().scale(d, d).translate(L.cx, L.cy).rotate(L.w * 180 / Math.PI).scale(L.s, L.s)
        .translate(-0.5 * (f.box[0] + f.box[2]), -0.5 * (f.box[1] + f.box[3]));
    }
    function maleStrich(st, ab) {
      var c = fctx, p = st.p, b = T.b, h = T.h;
      c.globalCompositeOperation = st.weg ? "destination-out" : "source-over";
      c.fillStyle = c.strokeStyle = F.koerper;
      c.lineWidth = 2 * st.r * b; c.lineCap = "round"; c.lineJoin = "round";
      var i = Math.max(0, ab - 2);
      c.beginPath(); c.arc(p[i] * b, p[i + 1] * h, st.r * b, 0, 2 * Math.PI); c.fill();
      if (p.length - i >= 4) {
        c.beginPath(); c.moveTo(p[i] * b, p[i + 1] * h);
        for (i += 2; i < p.length; i += 2) c.lineTo(p[i] * b, p[i + 1] * h);
        c.stroke();
      }
      c.globalCompositeOperation = "source-over";
    }
    function leseMaske() {
      maskeAlt = false;
      kctx.clearRect(0, 0, nx, ny);
      kctx.drawImage(formBild, 0, 0, nx, ny);
      var d = kctx.getImageData(0, 0, nx, ny).data, oben = ny, unten = -1, n = 0;
      for (var k = 0, y = 0; y < ny; y++) for (var x = 0; x < nx; x++, k++) {
        var fest = d[4 * k + 3] > 96 && y < ny - 1 ? 1 : 0;
        maske[k] = fest;
        if (fest) { n++; if (y < oben) oben = y; if (y > unten) unten = y; }
      }
      formHoehe = Math.max(1, unten - oben + 1); formZellen = n;
      S.setzeForm(maske);
      neuMessen();
    }
    function neuMessen() { seit = 0; sumX = sumY = 0; sumN = 0; }

    function setzeZaehigkeit() {
      /* schneller Wind = dünnflüssigere Luft im Modell (mehr Wirbel) */
      if (S) S.nu = Math.max(0.0014, Math.min(0.03, 0.3 / Z.wind));
    }
    function beiGroesse() {
      var b = T.b, h = T.h;
      var nxNeu = Math.max(60, Math.min(300, Math.round(Math.sqrt(Z.zellen * b / h))));
      var nyNeu = Math.max(40, Math.round(nxNeu * h / b));
      formBild.width = zierBild.width = T.canvas.width; formBild.height = zierBild.height = T.canvas.height;
      if (nxNeu !== nx || nyNeu !== ny || !S) {
        nx = nxNeu; ny = nyNeu;
        S = window.WindStroemung.neu(nx, ny);
        S.u0 = U0; setzeZaehigkeit();
        maske = new Uint8Array(nx * ny);
        klein.width = nx; klein.height = ny;
        kctx = klein.getContext("2d", { willReadFrequently: true });
        kctx.imageSmoothingQuality = "high";
        grundBild.width = nx; grundBild.height = ny;
        gctx = grundBild.getContext("2d");
        grundDaten = gctx.createImageData(nx, ny);
        for (var p = 3; p < grundDaten.data.length; p += 4) grundDaten.data[p] = 255;
        baueFaeden();
      }
      baueStrom();
      zelle = b / nx;
      if (Z.form) { maleForm(); leseMaske(); S.start(); }
    }

    /* ===================== Rauchfäden ===================== */
    var FADEN_N = 0, FADEN_AB = 2.2;         // Punkte je Faden, Abstand der Punkte in Zellen
    function baueFaeden() {
      faeden = [];
      var anzahl = Math.max(8, Math.round(ny / (schmal ? 7 : 6)));
      FADEN_N = Math.ceil(nx / FADEN_AB) + 4;
      for (var i = 0; i < anzahl; i++) {
        faeden.push({ y: (i + 0.5) * (ny - 2) / anzahl + 1, x: new Float32Array(FADEN_N), yy: new Float32Array(FADEN_N), n: 0, kopf: 0, weg: 0 });
      }
    }
    function bewegeFaeden(schritte) {
      var ux = S.ux, uy = S.uy, fest = S.fest;
      for (var i = 0; i < faeden.length; i++) {
        var fa = faeden[i];
        fa.weg += U0 * schritte;
        for (var j = 0; j < fa.n; j++) {
          var x = fa.x[j], y = fa.yy[j];
          if (x !== x) continue;
          var x0 = x | 0, y0 = y | 0;
          if (x0 < 0 || y0 < 0 || x0 >= nx - 1 || y0 >= ny - 1) { fa.x[j] = NaN; continue; }
          var k = y0 * nx + x0, fx = x - x0, fy = y - y0;
          if (fest[fy < 0.5 ? (fx < 0.5 ? k : k + 1) : (fx < 0.5 ? k + nx : k + nx + 1)]) { fa.x[j] = NaN; continue; }
          var a = (1 - fx) * (1 - fy), b = fx * (1 - fy), c = (1 - fx) * fy, d = fx * fy;
          fa.x[j] = x + schritte * (a * ux[k] + b * ux[k + 1] + c * ux[k + nx] + d * ux[k + nx + 1]);
          fa.yy[j] = y + schritte * (a * uy[k] + b * uy[k + 1] + c * uy[k + nx] + d * uy[k + nx + 1]);
        }
        while (fa.weg >= FADEN_AB) {
          fa.weg -= FADEN_AB;
          fa.kopf = (fa.kopf + 1) % FADEN_N;
          fa.x[fa.kopf] = fa.weg + 0.5; fa.yy[fa.kopf] = fa.y;
          if (fa.n < FADEN_N) fa.n++;
        }
      }
    }
    function zeichneFaeden() {
      ctx.strokeStyle = F.rauch; ctx.lineWidth = schmal ? 1 : 1.3; ctx.lineJoin = "round";
      ctx.globalAlpha = Z.pfeile !== "aus" ? 0.45 : 0.8;
      ctx.beginPath();
      var grenze = 4 * FADEN_AB * 4 * FADEN_AB;
      for (var i = 0; i < faeden.length; i++) {
        var fa = faeden[i], offen = false, ax = 0, ay = 0;
        for (var m = 0; m < fa.n; m++) {
          var j = (fa.kopf - m + FADEN_N) % FADEN_N;
          var x = fa.x[j], y = fa.yy[j];
          if (x !== x) { offen = false; continue; }
          if (offen && (x - ax) * (x - ax) + (y - ay) * (y - ay) < grenze) ctx.lineTo(x * zelle, y * zelle);
          else ctx.moveTo(x * zelle, y * zelle);
          offen = true; ax = x; ay = y;
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    /* ===================== Zeichnen ===================== */
    var stromSchritte = 0;
    var eimer = [];
    for (var e = 0; e < STUFEN; e++) eimer.push([]);
    function zeichnePfeile() {
      var ab = schmal ? 15 : Math.max(18, Math.min(26, T.b / 52));
      var ux = S.ux, uy = S.uy, fest = S.fest, i;
      for (i = 0; i < STUFEN; i++) eimer[i].length = 0;
      var spalten = Math.floor(T.b / ab), zeilen = Math.floor(T.h / ab);
      var rx = 0.5 * (T.b - (spalten - 1) * ab), ry = 0.5 * (T.h - (zeilen - 1) * ab);
      for (var zy = 0; zy < zeilen; zy++) for (var zx = 0; zx < spalten; zx++) {
        var x = rx + zx * ab, y = ry + zy * ab;
        var k = Math.min(ny - 1, (y / zelle) | 0) * nx + Math.min(nx - 1, (x / zelle) | 0);
        if (fest[k]) continue;
        var u = ux[k] / U0, v = uy[k] / U0, s = Math.sqrt(u * u + v * v);
        var st = Math.min(STUFEN - 1, Math.round(s / S_MAX * (STUFEN - 1)));
        eimer[st].push(x, y, u, v, s);
      }
      ctx.lineWidth = schmal ? 1.5 : 1.9; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (i = 0; i < STUFEN; i++) {
        var E = eimer[i];
        if (!E.length) continue;
        ctx.strokeStyle = ctx.fillStyle = STUFEN_FARBE[i];
        ctx.beginPath();
        for (var j = 0; j < E.length; j += 5) {
          var px = E[j], py = E[j + 1], s2 = E[j + 4];
          if (s2 < 0.06) { ctx.moveTo(px + 1, py); ctx.arc(px, py, 1, 0, 6.3); continue; }
          var len = ab * Math.max(0.28, Math.min(1.25, 0.72 * s2));
          var dx = E[j + 2] / s2, dy = E[j + 3] / s2;
          var x1 = px - 0.5 * len * dx, y1 = py - 0.5 * len * dy, x2 = px + 0.5 * len * dx, y2 = py + 0.5 * len * dy;
          var kopf = Math.min(0.42 * len, 6);
          ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          ctx.moveTo(x2 - kopf * (dx + 0.6 * dy), y2 - kopf * (dy - 0.6 * dx));
          ctx.lineTo(x2, y2);
          ctx.lineTo(x2 - kopf * (dx - 0.6 * dy), y2 - kopf * (dy + 0.6 * dx));
        }
        ctx.stroke();
      }
    }
    /* Fließende Pfeile: Jeder Pfeil schwimmt eine Weile mit der Luft und wird
       dann an einer zufälligen Stelle neu geboren. So sieht man die Strömung
       laufen, auch im Stand. Länge und Farbe zeigen das Tempo. */
    var strom = { n: 0, x: null, y: null, alter: null, leben: null };
    function baueStrom() {
      var n = Math.round(T.b * T.h / (schmal ? 330 : 430));
      strom.n = n; strom.x = new Float32Array(n); strom.y = new Float32Array(n);
      strom.alter = new Float32Array(n); strom.leben = new Float32Array(n);
      for (var i = 0; i < n; i++) { neuGeboren(i); strom.alter[i] = Math.random() * strom.leben[i]; }
    }
    function neuGeboren(i) {
      strom.x[i] = 1 + Math.random() * (nx - 3); strom.y[i] = 1 + Math.random() * (ny - 3);
      strom.alter[i] = 0; strom.leben[i] = 50 + Math.random() * 70;
    }
    function zeichneStrom(schritte) {
      var ux = S.ux, uy = S.uy, fest = S.fest, i, L0 = schmal ? 11 : 15;
      for (i = 0; i < STUFEN; i++) eimer[i].length = 0;
      for (i = 0; i < strom.n; i++) {
        var x = strom.x[i], y = strom.y[i];
        var x0 = x | 0, y0 = y | 0;
        if (x0 < 1 || y0 < 1 || x0 >= nx - 2 || y0 >= ny - 2 || ++strom.alter[i] > strom.leben[i]) { neuGeboren(i); continue; }
        var k = y0 * nx + x0, fx = x - x0, fy = y - y0;
        if (fest[k] || fest[k + 1] || fest[k + nx] || fest[k + nx + 1]) {
          if (fest[fy < 0.5 ? (fx < 0.5 ? k : k + 1) : (fx < 0.5 ? k + nx : k + nx + 1)]) { neuGeboren(i); continue; }
        }
        var a = (1 - fx) * (1 - fy), b = fx * (1 - fy), c = (1 - fx) * fy, d = fx * fy;
        var u = a * ux[k] + b * ux[k + 1] + c * ux[k + nx] + d * ux[k + nx + 1];
        var v = a * uy[k] + b * uy[k + 1] + c * uy[k + nx] + d * uy[k + nx + 1];
        strom.x[i] = x + schritte * u; strom.y[i] = y + schritte * v;
        u /= U0; v /= U0;
        var s = Math.sqrt(u * u + v * v);
        var blende = Math.min(1, strom.alter[i] / 10, (strom.leben[i] - strom.alter[i]) / 10);
        eimer[Math.min(STUFEN - 1, Math.round(s / S_MAX * (STUFEN - 1)))].push(x * zelle, y * zelle, u, v, s, blende);
      }
      ctx.lineWidth = schmal ? 1.5 : 1.8; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (i = 0; i < STUFEN; i++) {
        var E = eimer[i];
        if (!E.length) continue;
        ctx.strokeStyle = STUFEN_FARBE[i];
        ctx.beginPath();
        for (var j = 0; j < E.length; j += 6) {
          var px = E[j], py = E[j + 1], s2 = E[j + 4], bl = E[j + 5];
          if (s2 < 0.05) { ctx.moveTo(px + 0.8, py); ctx.arc(px, py, 0.8, 0, 6.3); continue; }
          var len = L0 * Math.max(0.3, Math.min(1.7, s2)) * bl;
          var dx = E[j + 2] / s2, dy = E[j + 3] / s2;
          var x1 = px - len * dx, y1 = py - len * dy;
          var kopf = Math.min(0.45 * len, 5);
          ctx.moveTo(x1, y1); ctx.lineTo(px, py);
          ctx.moveTo(px - kopf * (dx + 0.55 * dy), py - kopf * (dy - 0.55 * dx));
          ctx.lineTo(px, py);
          ctx.lineTo(px - kopf * (dx - 0.55 * dy), py - kopf * (dy + 0.55 * dx));
        }
        ctx.stroke();
      }
    }
    function zeichneGrund() {
      if (Z.grund === "aus") { ctx.fillStyle = F.grund; ctx.fillRect(0, 0, T.b, T.h); return; }
      var d = grundDaten.data, n = nx * ny, k, p;
      if (Z.grund === "tempo") {
        var ux = S.ux, uy = S.uy, f = 255 / (S_MAX * U0), dunkel = Z.pfeile !== "aus" ? 0.42 : 0.85;
        for (k = 0, p = 0; k < n; k++, p += 4) {
          var i = Math.min(255, (Math.sqrt(ux[k] * ux[k] + uy[k] * uy[k]) * f) | 0) * 3;
          d[p] = LUT[i] * dunkel; d[p + 1] = LUT[i + 1] * dunkel; d[p + 2] = LUT[i + 2] * dunkel;
        }
      } else {
        /* Druck: (rho − 1)/3 gegen den Staudruck ½·u0²; blau = Sog, rot = Stau */
        /* Bezug ist der Druck weit oben im Kanal, dort ist die Luft ungestört */
        var rho = S.rho, g = 1 / (3 * 0.5 * U0 * U0), bezug = 0;
        for (k = 2 * nx + 1; k < 3 * nx - 1; k++) bezug += rho[k];
        bezug /= nx - 2;
        for (k = 0, p = 0; k < n; k++, p += 4) {
          var cp = (rho[k] - bezug) * g, t = Math.min(1, Math.abs(cp) / 1.2) * 0.9, Q = cp < 0 ? SOG : STAU;
          d[p] = GRUND[0] + t * (Q[0] - GRUND[0]); d[p + 1] = GRUND[1] + t * (Q[1] - GRUND[1]); d[p + 2] = GRUND[2] + t * (Q[2] - GRUND[2]);
        }
      }
      gctx.putImageData(grundDaten, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(grundBild, 0, 0, T.b, T.h);
    }
    var bandWeg = 0;
    function zeichneBand() {
      var y = bodenY();
      ctx.fillStyle = F.band; ctx.fillRect(0, y, T.b, T.h - y);
      ctx.strokeStyle = F.schwach; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.7;
      ctx.beginPath();
      var ab = 28, start = bandWeg % ab;
      for (var x = start - ab; x < T.b; x += ab) { ctx.moveTo(x, y + 0.5 * (T.h - y)); ctx.lineTo(x + 12, y + 0.5 * (T.h - y)); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    function zeichneSkala() {
      var b = schmal ? 84 : 170, h = 8, x = 12, y = T.h - (Z.form.boden ? 34 : 26);
      if (Z.grund === "druck" && Z.pfeile === "aus") return;
      var g = ctx.createLinearGradient(x, 0, x + b, 0);
      for (var i = 0; i <= 4; i++) g.addColorStop(i / 4, farbe(Math.round(255 * i / 4)));
      ctx.fillStyle = F.grund; ctx.globalAlpha = 0.75; ctx.fillRect(x - 6, y - 17, b + 12, h + 37); ctx.globalAlpha = 1;
      ctx.fillStyle = g; ctx.fillRect(x, y, b, h);
      ctx.fillStyle = F.text; ctx.font = "600 11px Inter, sans-serif"; ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left"; ctx.fillText(schmal ? "Tempo in km/h" : "Tempo der Luft in km/h", x, y - 5);
      ctx.fillStyle = F.schwach; ctx.font = "11px Inter, sans-serif";
      ctx.fillText("0", x, y + h + 13);
      ctx.textAlign = "center"; ctx.fillText(zahl(Z.wind), x + b / S_MAX, y + h + 13);
      ctx.textAlign = "right"; ctx.fillText(zahl(Z.wind * S_MAX), x + b, y + h + 13);
      ctx.textAlign = "left";
    }
    function zeichne() {
      ctx.setTransform(T.dpr, 0, 0, T.dpr, 0, 0);
      zeichneGrund();
      if (Z.rauch) zeichneFaeden();
      if (Z.pfeile === "fluss") zeichneStrom(Z.pause ? 0 : stromSchritte);
      else if (Z.pfeile === "raster") zeichnePfeile();
      stromSchritte = 0;
      if (Z.form.boden) zeichneBand();
      ctx.drawImage(formBild, 0, 0, T.b, T.h);
      ctx.drawImage(zierBild, 0, 0, T.b, T.h);
      zeichneSkala();
    }

    /* ===================== Messung ===================== */
    var werteEl = el("div", "wind-werte");
    werteEl.setAttribute("aria-live", "off");
    var wertW = el("p", ""), wertA = el("p", "");
    /* Echter Wert der Autos (Feld echt der Form) mit Sprung zur Erklärung,
       sonst sieht der höhere Wert des flachen Modells wie ein Fehler aus */
    var wertE = el("p", "wind-echt"), echtText = el("span"), warum = el("a", null, "Warum?");
    warum.href = "#modell";
    warum.addEventListener("click", function (ev) {
      var ziel = document.getElementById("modell"), klappe = ziel && ziel.closest("details");
      if (!klappe) return;
      ev.preventDefault();
      klappe.open = true;
      if (rahmen.classList.contains("wind-voll")) {
        /* erst hinscrollen, wenn der Browser das Vollbild wirklich verlassen hat */
        vollbild();
        setTimeout(function () { ziel.scrollIntoView(); }, 400);
      } else ziel.scrollIntoView();
    });
    wertE.append(echtText, " ", warum);
    werteEl.append(wertW, wertA, wertE);
    buehne.append(werteEl);
    var mess = { cw: NaN, verh: 0, fertig: false };
    function messe() {
      wertE.hidden = !Z.form.echt || striche.length > 0;
      echtText.textContent = Z.form.echt ? "Auf der Straße: " + Z.form.echt + "." : "";
      if (!formZellen) { mess.cw = NaN; mess.fertig = false; wertW.textContent = Z.form.leer ? "Noch nichts im Wind" : ""; wertA.textContent = ""; wertW.classList.remove("fertig"); return; }
      if (seit < EINLAUF * nx || !sumN) { wertW.textContent = "Luftwiderstand: misst …"; wertA.textContent = ""; wertW.classList.remove("fertig"); mess.fertig = false; return; }
      /* Die Form versperrt einen Teil des Kanals, die Luft muss sich daneben
         schneller durchzwängen und bremst stärker als im Freien. Übliche
         Korrektur: mit (1 − Anteil der versperrten Höhe)² malnehmen. */
      var frei = 1 - formHoehe / ny;
      var q = 0.5 * U0 * U0 * formHoehe / (frei * frei);
      var cw = sumX / sumN / q, auf = -sumY / sumN / q;
      mess.cw = cw; mess.verh = cw > 0.02 ? auf / cw : 0; mess.fertig = seit >= FERTIG * nx;
      wertW.textContent = "Luftwiderstand c_w im Modell: " + zahl(Math.max(0, cw), 2) + (mess.fertig ? "" : " …");
      wertW.classList.toggle("fertig", mess.fertig);
      var v = mess.verh;
      wertA.textContent = Math.abs(v) < 0.2 ? "Auftrieb: kaum"
        : (v > 0 ? "Auftrieb: " : "Abtrieb: ") + zahl(Math.abs(v), 1) + "-mal der Widerstand";
      if (mess.fertig) {
        var id = striche.length ? "eigen" : Z.form.id;
        if (!(Z.form.leer && !striche.length)) {
          rang[id] = { name: striche.length ? (Z.form.leer ? "Deine Form" : Z.form.name + ", bemalt") : Z.form.name, cw: cw, verh: v, winkel: Z.winkel, hoehe: formHoehe / ny };
          zeigeRang();
        }
      }
    }

    /* ===================== Tafeln ===================== */
    /* --- Form --- */
    var tForm = T.tafel("Was kommt in den Wind?", "tisch-breit");
    var kachelBox = el("div", "wind-kacheln");
    var kacheln = {};
    var gruppenWahl = T.wahl(tForm, GRUPPEN, function (id) { zeigeGruppe(id); if (id === "selbst") ladeForm("leer"); });
    tForm.append(kachelBox);
    FORMEN.forEach(function (f) {
      if (f.leer) return;
      var k = el("button", "wind-kachel");
      k.type = "button"; k.setAttribute("aria-pressed", "false");
      var cv = document.createElement("canvas"); cv.width = 132; cv.height = 72;
      var c = cv.getContext("2d");
      var bx = f.box[2] - f.box[0], by = f.box[3] - f.box[1], s = Math.min(116 / bx, 60 / by);
      c.fillStyle = c.strokeStyle = F.text; c.zierFarbe = F.rad; c.nabenFarbe = F.text;
      c.translate(66, 36); c.scale(s, s); c.translate(-0.5 * (f.box[0] + f.box[2]), -0.5 * (f.box[1] + f.box[3]));
      f.z(c, 2.2 / s);
      k.append(cv, el("span", "", f.name));
      k.addEventListener("click", function () { ladeForm(f.id); });
      kacheln[f.id] = k; k._gruppe = f.gruppe;
      kachelBox.append(k);
    });
    var selbstText = el("p", "tisch-klein", "Mal mit Maus oder Finger direkt ins Bild. Der Stift steht schon bereit, mit dem Radierer nimmst du wieder etwas weg.");
    tForm.append(selbstText);
    function zeigeGruppe(id) {
      gruppenWahl.setze(id);
      for (var k in kacheln) kacheln[k].hidden = kacheln[k]._gruppe !== id;
      kachelBox.hidden = id === "selbst"; selbstText.hidden = id !== "selbst";
    }

    /* --- Wind --- */
    var tWind = T.tafel("Wind und Lage");
    var kraftText = el("p", "tisch-klein");
    function zeigeKraft() {
      var f = Z.wind * Z.wind / 10000;
      kraftText.textContent = Z.wind === 100 ? "Die Kraft des Windes wächst mit dem Quadrat: doppeltes Tempo, vierfache Kraft."
        : "Bei " + zahl(Z.wind) + " km/h drückt der Wind " + (f >= 1 ? zahl(f, 1) + "-mal so stark" : "nur mit " + zahl(100 * f) + " Prozent der Kraft") + " wie bei 100 km/h.";
    }
    T.regel(tWind, "Windtempo", 10, 300, 10, Z.wind, function (v) { return zahl(v) + " km/h"; }, function (v) {
      Z.wind = v; setzeZaehigkeit(); neuMessen(); zeigeKraft();
    });
    var winkelRegel = T.regel(tWind, "Anstellwinkel", -30, 180, 1, 0, function (v) { return zahl(v) + "°"; }, function (v) {
      Z.winkel = v; maleForm();
    });
    tWind.append(kraftText);
    var reihe = el("div", "tisch-reihe");
    tWind.append(reihe);
    var pauseKnopf = T.knopf(reihe, "Pause", function () { setzePause(!Z.pause); });
    T.knopf(reihe, "Wind neu starten", function () { S.start(); baueFaeden(); neuMessen(); setzePause(false); });
    function setzePause(an) { Z.pause = an; pauseKnopf.textContent = an ? "Weiter" : "Pause"; }

    /* --- Anzeige --- */
    var tZeig = T.tafel("Anzeige");
    tZeig.append(el("p", "tisch-klein wind-erster", "Farbige Pfeile:"));
    var pfeilWahl = T.wahl(tZeig, [{ id: "fluss", name: "Fließend" }, { id: "raster", name: "Raster" }, { id: "aus", name: "Aus" }], function (id) { Z.pfeile = id; });
    pfeilWahl.setze(Z.pfeile);
    T.schalter(tZeig, "Rauchfäden", Z.rauch, function (an) { Z.rauch = an; if (an) baueFaeden(); });
    tZeig.append(el("p", "tisch-klein", "Hintergrund einfärben:"));
    var grundWahl = T.wahl(tZeig, [{ id: "aus", name: "Aus" }, { id: "tempo", name: "Tempo" }, { id: "druck", name: "Druck" }], function (id) { Z.grund = id; });
    grundWahl.setze("aus");
    tZeig.append(el("p", "tisch-klein", "Druck: Rot heißt, die Luft staut sich. Blau heißt Sog."));

    /* --- Zeichnen --- */
    var tMal = T.tafel("Werkzeug");
    var werkWahl = T.wahl(tMal, [{ id: "hand", name: "Verschieben" }, { id: "stift", name: "Stift" }, { id: "weg", name: "Radierer" }], setzeWerkzeug);
    var malReihe = el("div", "tisch-reihe");
    tMal.append(malReihe);
    var loeschKnopf = T.knopf(malReihe, "Gemaltes löschen", function () { striche = []; maleForm(); zeigeWerkzeug(); });
    tMal.append(el("p", "tisch-klein", "Mit dem Stift kannst du auch jede Vorlage umbauen: Mal dem Golf einen Spoiler oder der Kuh einen Helm."));
    function setzeWerkzeug(id) { Z.werkzeug = id; werkWahl.setze(id); zeigeWerkzeug(); }
    function zeigeWerkzeug() {
      T.canvas.classList.toggle("malt", Z.werkzeug !== "hand");
      loeschKnopf.disabled = !striche.length;
    }

    /* --- Rangliste --- */
    var tRang = T.tafel("Deine Rangliste", "tisch-breit");
    var rangListe = el("ol", "wind-rang");
    var rangLeer = el("p", "tisch-klein", "Jede Form, die du ein paar Sekunden im Wind lässt, landet hier. Oben steht, was am wenigsten bremst.");
    tRang.append(rangListe, rangLeer);
    function zeigeRang() {
      var ids = Object.keys(rang).sort(function (a, b) { return rang[a].cw - rang[b].cw; });
      var max = 0.1;
      ids.forEach(function (id) { max = Math.max(max, rang[id].cw); });
      rangListe.textContent = "";
      ids.forEach(function (id) {
        var li = el("li", ""), bal = el("span", "wind-balken"), in1 = el("i", "");
        in1.style.width = Math.max(2, 100 * Math.max(0, rang[id].cw) / max) + "%";
        bal.append(in1);
        li.append(el("span", "wind-rang-name", rang[id].name), bal, el("b", "", zahl(Math.max(0, rang[id].cw), 2)));
        var aktiv = id === (striche.length ? "eigen" : Z.form.id);
        if (aktiv) li.classList.add("aktiv");
        rangListe.append(li);
      });
      rangLeer.hidden = ids.length > 1;
    }

    /* --- Aufgaben --- */
    var AUFGABEN = [
      { id: "drei", text: "Stell nacheinander Kugel, Platte und Tropfen in den Wind, bis ihr Wert in der Rangliste steht. Welche bremst am wenigsten?",
        pruefe: function () { return rang.kugel && rang.platte && rang.tropfen; },
        erfolg: function () { return "Die Platte bremst " + zahl(rang.platte.cw / Math.max(0.02, rang.tropfen.cw)) + "-mal so stark wie der Tropfen, bei gleicher Höhe."; } },
      { id: "gleiten", text: "Stell den Flügel so an, dass sein Auftrieb mindestens dreimal so groß ist wie sein Widerstand.",
        pruefe: function () { return Z.form.id === "fluegel" && !striche.length && mess.fertig && mess.verh >= 3; },
        erfolg: function () { return "Geschafft bei " + zahl(Z.winkel) + "°. Stell ihn jetzt viel steiler: Der Widerstand wächst dann schneller als der Auftrieb."; } },
      { id: "eigen", text: "Zeichne selbst eine Form, die mindestens ein Viertel weniger bremst als die Kugel. Sie muss mindestens so hoch sein wie die Kugel.",
        pruefe: function () { return rang.kugel && rang.eigen && Z.form.leer && striche.length && mess.fertig && rang.eigen.hoehe >= 0.9 * rang.kugel.hoehe && rang.eigen.cw <= 0.75 * rang.kugel.cw; },
        erfolg: function () { return "Deine Form kommt auf " + zahl(rang.eigen.cw, 2) + ", die Kugel auf " + zahl(rang.kugel.cw, 2) + "."; } }
    ];
    var geschafft = {};
    try { geschafft = JSON.parse(localStorage.getItem("windkanal-aufgaben")) || {}; } catch (err) { geschafft = {}; }
    var tAufg = T.tafel("Aufgaben", "tisch-breit");
    var aufgEl = {};
    AUFGABEN.forEach(function (A) {
      var p = el("p", "tisch-aufgabe");
      p.append(el("b", "", geschafft[A.id] ? "Geschafft. " : ""), document.createTextNode(A.text));
      if (geschafft[A.id]) p.classList.add("geschafft");
      aufgEl[A.id] = p; tAufg.append(p);
    });
    var meldEl = el("p", "feld-meldung");
    meldEl.setAttribute("role", "status"); meldEl.hidden = true;
    buehne.append(meldEl);
    var meldUhr = 0;
    function meldung(text) {
      meldEl.textContent = text; meldEl.hidden = false;
      clearTimeout(meldUhr);
      meldUhr = setTimeout(function () { meldEl.hidden = true; }, 6000);
    }
    function pruefeAufgaben() {
      AUFGABEN.forEach(function (A) {
        if (geschafft[A.id] || !A.pruefe()) return;
        geschafft[A.id] = true;
        try { localStorage.setItem("windkanal-aufgaben", JSON.stringify(geschafft)); } catch (err) { /* privater Modus */ }
        aufgEl[A.id].classList.add("geschafft");
        aufgEl[A.id].firstChild.textContent = "Geschafft. ";
        meldung("Aufgabe geschafft! " + A.erfolg());
      });
    }

    /* ===================== Form laden ===================== */
    function ladeForm(id) {
      var f = formVon(id) || formVon("porsche911");
      Z.form = f; striche = [];
      Z.px = f.leer ? 0.4 : (schmal ? 0.42 : 0.38); Z.py = 0.5;
      Z.winkel = f.winkel || 0;
      winkelRegel.setze(Z.winkel);
      winkelRegel.box.hidden = !!f.boden || !!f.leer;
      for (var k in kacheln) kacheln[k].setAttribute("aria-pressed", String(k === f.id));
      zeigeGruppe(f.gruppe);
      setzeWerkzeug(f.leer ? "stift" : "hand");
      T.titel(f.name); T.zeile(f.satz);
      maleForm(); leseMaske();
      anstoss = 1.5 * nx;
      zeigeRang();
    }

    /* ===================== Maus und Finger ===================== */
    function ort(ev) {
      var r = T.canvas.getBoundingClientRect();
      return { x: (ev.clientX - r.left) * T.b / r.width, y: (ev.clientY - r.top) * T.h / r.height };
    }
    var zug = null;
    T.canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button > 0) return;
      var p = ort(ev);
      try { T.canvas.setPointerCapture(ev.pointerId); } catch (err) { /* alter Browser */ }
      if (Z.werkzeug === "hand") {
        zug = { art: "hand", x: p.x, y: p.y, px: Z.px, py: Z.py };
        T.canvas.classList.add("zieht");
      } else {
        var weg = Z.werkzeug === "weg";
        var r = Math.max(1.5 * zelle, weg ? 12 : 6) / T.b;
        var st = { r: r, weg: weg, p: [p.x / T.b, p.y / T.h] };
        striche.push(st); zug = { art: "mal", st: st };
        maleStrich(st, 0); maskeAlt = true; zeigeWerkzeug();
      }
      ev.preventDefault();
    });
    T.canvas.addEventListener("pointermove", function (ev) {
      if (!zug) return;
      var p = ort(ev);
      if (zug.art === "hand") {
        Z.px = zug.px + (p.x - zug.x) / T.b; Z.py = zug.py + (p.y - zug.y) / T.h;
        var L = lage(); Z.px = L.cx / T.b; if (!Z.form.boden) Z.py = L.cy / T.h;
        maleForm();
      } else {
        var st = zug.st, n = st.p.length;
        if (Math.abs(p.x / T.b - st.p[n - 2]) * T.b + Math.abs(p.y / T.h - st.p[n - 1]) * T.h < 2) return;
        st.p.push(Math.max(0, Math.min(1, p.x / T.b)), Math.max(0, Math.min(1, p.y / T.h)));
        maleStrich(st, n); maskeAlt = true;
      }
    });
    function los() { zug = null; T.canvas.classList.remove("zieht"); }
    T.canvas.addEventListener("pointerup", los);
    T.canvas.addEventListener("pointercancel", los);

    /* ===================== Vollbild ===================== */
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild (Taste F)"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = VOLL_ICON;
    buehne.append(vollEcke);
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function ersatzVollbild(an) {
      rahmen.classList.toggle("spiel-vollbild", an);
      document.documentElement.classList.toggle("spiel-vollbild-offen", an);
      nachVollbild();
    }
    function vollbild() {
      if (echtesVollbild()) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if (rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      var anfrage = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
      if (!anfrage) { ersatzVollbild(true); return; }
      try {
        var antwort = anfrage.call(rahmen);
        if (antwort && antwort.catch) antwort.catch(function () { ersatzVollbild(true); });
      } catch (err) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      rahmen.classList.toggle("wind-voll", an);
      vollEcke.title = an ? "Vollbild beenden (Taste F)" : "Vollbild (Taste F)";
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.classList.toggle("an", an);
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ===================== Tasten ===================== */
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var k = ev.key, imBild = ev.target === buehne;
      if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      if (ev.target.tagName === "INPUT") return;
      if (k === "f" || k === "F") { vollbild(); ev.preventDefault(); return; }
      if (!imBild) return;
      if (k === " ") { setzePause(!Z.pause); ev.preventDefault(); }
      else if ((k === "ArrowUp" || k === "ArrowDown") && !Z.form.boden && !Z.form.leer) {
        Z.winkel = Math.max(-30, Math.min(180, Z.winkel + (k === "ArrowUp" ? 1 : -1) * (ev.shiftKey ? 5 : 1)));
        winkelRegel.setze(Z.winkel); maleForm(); ev.preventDefault();
      } else if (k === "ArrowLeft" || k === "ArrowRight") {
        Z.px += (k === "ArrowLeft" ? -1 : 1) * 0.02; var L = lage(); Z.px = L.cx / T.b; maleForm(); ev.preventDefault();
      }
    });

    /* ===================== Ablauf ===================== */
    var msJeSchritt = 2, textZeit = 0, bildZeit = 0, langsam = 0, schnell = 0, feiner = 0;
    function rechne(n) {
      if (maskeAlt) leseMaske();
      /* kurzer Schubs nach jeder Änderung, damit sich Wirbel gleich abwechselnd lösen */
      S.unruhe = anstoss > 0 ? 0.07 : 0.004;
      anstoss -= n;
      S.rechne(n);
      seit += n;
      if (seit > EINLAUF * nx) { sumX += S.kraftX * n; sumY += S.kraftY * n; sumN += n; }
      if (Z.rauch) bewegeFaeden(n);
      stromSchritte += n;
      bandWeg += n * U0 * zelle;
    }
    T.schleife(function (dt) {
      if (!Z.pause) {
        var wunsch = 8;
        var n = Math.max(2, Math.min(wunsch, Math.floor(11 / msJeSchritt)));
        var t0 = performance.now();
        rechne(n);
        msJeSchritt += 0.1 * ((performance.now() - t0) / n - msJeSchritt);
        /* Gerät zu langsam: gröberes Gitter (höchstens zweimal) */
        if (msJeSchritt > 4.5 && ++langsam > 90 && Z.zellen > 7000) { Z.zellen = Math.round(Z.zellen * 0.6); langsam = 0; msJeSchritt = 2; feiner = 2; beiGroesse(); }
        /* Gerät schnell: einmal auf ein feineres Gitter wechseln (schärfere Wirbel) */
        else if (msJeSchritt < 0.75 && feiner < 1 && ++schnell > 150) { Z.zellen = Math.round(Z.zellen * 1.6); feiner = 1; msJeSchritt = 1.3; beiGroesse(); }
      } else if (maskeAlt) leseMaske();
      textZeit += dt;
      if (textZeit > 0.3) { textZeit = 0; messe(); pruefeAufgaben(); }
      bildZeit += dt;
      if (T.ruhig && bildZeit < 0.4) return;
      bildZeit = 0;
      zeichne();
    });
    T.beiGroesse = beiGroesse;

    var start = (location.hash || "").slice(1);
    Z.form = formVon(start) || formVon("porsche911");
    beiGroesse();
    ladeForm(Z.form.id);
    zeigeKraft();
    buehne.setAttribute("aria-label", "Windkanal: Luft strömt von links um eine Form. Farbige Pfeile zeigen das Tempo der Luft. Bedienung über die Knöpfe und Regler darunter. Tasten im Bild: Pfeile hoch und runter für den Anstellwinkel, links und rechts verschieben, Leertaste für Pause, F für Vollbild.");
    buehne._wind = { z: Z, s: function () { return S; }, rechne: rechne, messe: messe, mess: mess, rang: rang, ladeForm: ladeForm,
      setzeWinkel: function (v) { Z.winkel = v; winkelRegel.setze(v); maleForm(); },
      pruefeAufgaben: pruefeAufgaben, setzeWerkzeug: setzeWerkzeug, vollbild: vollbild, zeichne: zeichne,
      gitter: function () { return { nx: nx, ny: ny, zelle: zelle, hoehe: formHoehe, zellen: formZellen, ms: msJeSchritt }; } };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('.uni-buehne[data-universum="windkanal"]');
    if (b && window.Tisch) baue(b);
  });
})();
