/* =========================================================================
   Physik-Website – Sonnenfinsternis: die Welt am Boden in 3D
   Ersetzt (wo der Rechner es schafft) die gemalte Kulisse aus
   finsternis-kulissen.js durch eine echte dreidimensionale Szene: Häuser,
   Türme, Brücken, Gelände, Bäume und Wasser als Dreiecksnetze, beleuchtet
   von der Sonne des Rechenkerns.

   Alles ist berechnet, nichts ist ein Foto und nichts ist fremd: keine
   Texturen, keine 3D-Modelle aus dem Netz. Fassaden, Ziegel, Pflaster,
   Laub und Wellen entstehen im Shader aus Rauschen und Rastern.

   Aufbau:
   - Bau: sammelt Dreiecke (Wand, Kasten, Zylinder, Kuppel, Dach, Rohr …)
     in Metern. Ort der Kamera ist der Ursprung, „vorn“ (f) zeigt zur
     Sonne in der Mitte der Finsternis, r nach rechts, z nach oben. Beim
     Ablegen werden die Punkte ins Weltsystem des Himmel-Shaders gedreht
     (x Osten, y Norden, z oben).
   - Gelaende: Ringe um den Betrachter (eng unter den Füßen, weit am
     Horizont) mit einer Höhenfunktion.
   - Vier Materialien (Bauten, Boden, Laub, Wasser) plus Lichtpunkte. Sie
     teilen sich Abbildung, Licht, Schatten und Dunst (GEMEIN_FS).
   - Abbildung: dieselbe wie im Himmel-Shader (bis 72° Bildwinkel eine
     gewöhnliche Kamera, darüber gleitend stereografisch). Sie steht im
     Vertex-Shader, deshalb sind große Flächen unterteilt.
   - Licht: Sonne mit Schatten aus zwei Schattenkarten (nah, fern),
     Himmelslicht und Spiegelungen aus einem kleinen Rundumbild des
     Himmels (uHimmelT), das der Himmel-Shader jedes Bild neu liefert.
     So spiegeln Glasfassaden und Wasser wirklich den Himmel der
     Finsternis, samt dem Leuchten am Horizont in der Totalität.
   - Wasser: Spiegelbild der Szene (zweiter Durchgang, an der
     Wasserfläche gespiegelt, halbe Auflösung), von Wellen verzerrt.

   Die Orte selbst (welches Haus wo steht) baut finsternis-orte.js.
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE;
  if (!THREE) return;
  var GRAD = Math.PI / 180;
  var NAH = 0.35, FERN = 120000;      // Schnittebenen in m

  /* Materialarten der Bauten (Reihenfolge wie im Shader BAUTEN_FS) */
  var ART = { glatt: 0, glas: 1, loch: 2, band: 3, pfeiler: 4, flachdach: 5, ziegeldach: 6, leucht: 7, holz: 8, stein: 9, metall: 10, tuch: 11 };
  var WAND = { putz: 0, ziegel: 1, quader: 2, beton: 3 };

  function zufall(saat) {
    var s = (saat >>> 0) || 1;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function glatt(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function hashJS(x, y) { var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
  function rauJS(x, y) {
    var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    var a = hashJS(i, j), b = hashJS(i + 1, j), c = hashJS(i, j + 1), d = hashJS(i + 1, j + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function fbmJS(x, y, okt) { var s = 0, a = 0.5, n = 0, i; for (i = 0; i < (okt || 5); i++) { s += a * rauJS(x, y); n += a; x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; a *= 0.5; } return s / n; }
  /* Gratrauschen: scharfe Kämme, wie Gebirge */
  function gratJS(x, y, okt) { var s = 0, a = 0.5, n = 0, i, v; for (i = 0; i < (okt || 6); i++) { v = 1 - Math.abs(2 * rauJS(x, y) - 1); s += a * v * v; n += a; x = x * 2.07 + 3.1; y = y * 2.07 + 7.9; a *= 0.5; } return s / n; }

  /* =====================================================================
     Bau: Dreiecke sammeln
     ===================================================================== */
  function Bau(az) {
    this.ca = Math.cos(az); this.sa = Math.sin(az);
    this.p = []; this.n = []; this.fa = []; this.co = []; this.da = []; this.d2 = []; this.ix = []; this.nv = 0;
    this.profil = null; this.fein = 1;
  }
  var B = Bau.prototype;
  B.mat = function (art, farbe, o) {
    o = o || {};
    return { art: typeof art === "string" ? ART[art] : art, farbe: farbe || [0.6, 0.6, 0.6], p1: o.p1 === undefined ? 3 : o.p1, p2: o.p2 === undefined ? 3.2 : o.p2,
      wand: typeof o.wand === "string" ? WAND[o.wand] : (o.wand || 0), flag: o.flag || 0, tint: o.tint === undefined ? 0.5 : o.tint, licht: o.licht === undefined ? 0.3 : o.licht };
  };
  B._v = function (x, y, z, nx, ny, nz, fu, fv, W, H, m, saat) {
    var ca = this.ca, sa = this.sa;
    this.p.push(x * ca + y * sa, -x * sa + y * ca, z);
    this.n.push(nx * ca + ny * sa, -nx * sa + ny * ca, nz);
    this.fa.push(fu, fv, W, H);
    this.co.push(m.farbe[0], m.farbe[1], m.farbe[2]);
    this.da.push(m.art, saat, m.p1, m.p2);
    this.d2.push(m.wand, m.flag, m.tint, m.licht);
    return this.nv++;
  };
  B._profil = function (pts) {
    if (!this.profil) return;
    var a0 = 1e9, a1 = -1e9, hMax = -90, i, a, h, d;
    for (i = 0; i < pts.length; i++) {
      d = Math.sqrt(pts[i][0] * pts[i][0] + pts[i][1] * pts[i][1]);
      a = Math.atan2(pts[i][0], pts[i][1]) / GRAD; h = Math.atan2(pts[i][2] - this.auge, d) / GRAD;
      if (i > 0 && a - a0 > 180) a -= 360; else if (i > 0 && a0 - a > 180) a += 360;
      a0 = Math.min(a0, a); a1 = Math.max(a1, a); hMax = Math.max(hMax, h);
    }
    if (a1 - a0 > 170) return;
    for (i = Math.floor(a0 * 2); i <= Math.ceil(a1 * 2); i++) { var k = ((i + 360) % 720 + 720) % 720; if (this.profil[k] < hMax) this.profil[k] = hMax; }
  };
  B.seg = function (d) { return Math.min(600, Math.max(5, d * 0.16)) / this.fein; };
  /* Viereck A (u0,v0), B (u1,v0), C (u1,v1), D (u0,v1). Fassadenmaß in Metern; o.u0, o.v0 verschieben es,
     o.W und o.H geben Breite und Höhe der ganzen Wand (für Gesims und Sockel). */
  B.viereck = function (A, Bp, C, D, m, saat, o) {
    o = o || {};
    var ex = Bp[0] - A[0], ey = Bp[1] - A[1], ez = Bp[2] - A[2], gx = D[0] - A[0], gy = D[1] - A[1], gz = D[2] - A[2];
    var nx = ey * gz - ez * gy, ny = ez * gx - ex * gz, nz = ex * gy - ey * gx, nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    var Wm = Math.sqrt(ex * ex + ey * ey + ez * ez), Hm = Math.sqrt(gx * gx + gy * gy + gz * gz);
    var mx = (A[0] + Bp[0] + C[0] + D[0]) / 4, my = (A[1] + Bp[1] + C[1] + D[1]) / 4, mz = (A[2] + C[2]) / 2 - (this.auge || 0);
    var s = this.seg(Math.sqrt(mx * mx + my * my + mz * mz));
    var nu = Math.min(24, Math.max(1, Math.ceil(Wm / s))), nw = Math.min(24, Math.max(1, Math.ceil(Hm / s)));
    var u0 = o.u0 || 0, v0 = o.v0 || 0, W = o.W || Wm + u0, H = o.H || Hm + v0, i, j, a, b, x, y, z, basis = this.nv;
    if (!o.ohneProfil) this._profil([A, Bp, C, D]);
    for (j = 0; j <= nw; j++) for (i = 0; i <= nu; i++) {
      a = i / nu; b = j / nw;
      x = (A[0] * (1 - a) + Bp[0] * a) * (1 - b) + (D[0] * (1 - a) + C[0] * a) * b;
      y = (A[1] * (1 - a) + Bp[1] * a) * (1 - b) + (D[1] * (1 - a) + C[1] * a) * b;
      z = (A[2] * (1 - a) + Bp[2] * a) * (1 - b) + (D[2] * (1 - a) + C[2] * a) * b;
      this._v(x, y, z, nx, ny, nz, u0 + a * Wm, v0 + b * Hm, W, H, m, saat);
    }
    for (j = 0; j < nw; j++) for (i = 0; i < nu; i++) {
      var q = basis + j * (nu + 1) + i;
      this.ix.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1);
    }
  };
  B.wand = function (r0, f0, r1, f1, z0, z1, m, saat, o) { this.viereck([r0, f0, z0], [r1, f1, z0], [r1, f1, z1], [r0, f0, z1], m, saat, o); };
  function dreh(x, y, w) { var c = Math.cos(w), s = Math.sin(w); return [x * c - y * s, x * s + y * c]; }
  /* Pyramidenstumpf: unten b0 × t0, oben b1 × t1 (Kasten: beide gleich). o.vr, o.vf: Versatz der Deckfläche */
  B.stumpf = function (r, f, b0, t0, b1, t1, z0, z1, w, mW, mD, saat, o) {
    o = o || {};
    var e = [[-1, -1], [1, -1], [1, 1], [-1, 1]], u = [], ob = [], i, q, vr = o.vr || 0, vf = o.vf || 0;
    for (i = 0; i < 4; i++) {
      q = dreh(e[i][0] * b0 / 2, e[i][1] * t0 / 2, w || 0); u.push([r + q[0], f + q[1], z0]);
      q = dreh(e[i][0] * b1 / 2 + vr, e[i][1] * t1 / 2 + vf, w || 0); ob.push([r + q[0], f + q[1], z1]);
    }
    var v0 = o.v0 === undefined ? 0 : o.v0, H = o.H || (z1 - z0 + v0);
    for (i = 0; i < 4; i++) {
      var j = (i + 1) % 4;
      if (o.nur && o.nur.indexOf(i) < 0) continue;
      this.viereck(u[i], u[j], ob[j], ob[i], mW, saat + i * 0.37, { v0: v0, H: H });
    }
    if (mD && Math.min(b1, t1) > 0.05) this.viereck(ob[0], ob[1], ob[2], ob[3], mD, saat + 2.1);
    if (o.boden) this.viereck(u[3], u[2], u[1], u[0], mD || mW, saat + 3.3);
  };
  B.kasten = function (r, f, b, t, z0, z1, w, mW, mD, saat, o) { this.stumpf(r, f, b, t, b, t, z0, z1, w, mW, mD, saat, o); };
  /* Zylinder oder Kegelstumpf mit runden Normalen. o.a0, o.a1: Winkelbereich (Standard ganz herum) */
  B.zylinder = function (r, f, rad0, rad1, z0, z1, n, m, saat, o) {
    o = o || {};
    var a0 = o.a0 || 0, a1 = o.a1 === undefined ? 2 * Math.PI : o.a1, i, j, nh = Math.max(1, Math.ceil((z1 - z0) / this.seg(Math.sqrt(r * r + f * f)))), basis = this.nv;
    var nz = (rad0 - rad1) / Math.max(1e-3, z1 - z0), nl = Math.sqrt(1 + nz * nz), v0 = o.v0 || 0, H = o.H || (z1 - z0 + v0);
    this._profil([[r - rad0, f, z1], [r + rad0, f, z1], [r, f - rad0, z1], [r, f + rad0, z1]]);
    for (j = 0; j <= nh; j++) for (i = 0; i <= n; i++) {
      var a = a0 + (a1 - a0) * i / n, t = j / nh, rad = rad0 + (rad1 - rad0) * t, c = Math.cos(a), s = Math.sin(a);
      this._v(r + c * rad, f + s * rad, z0 + (z1 - z0) * t, c / nl, s / nl, nz / nl, a * Math.max(rad0, rad1), v0 + (z1 - z0) * t, 2 * Math.PI * rad0, H, m, saat);
    }
    for (j = 0; j < nh; j++) for (i = 0; i < n; i++) { var q = basis + j * (n + 1) + i; this.ix.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1); }
    if (o.deckel) this.scheibe(r, f, rad1, z1, n, o.deckel, saat);
  };
  B.scheibe = function (r, f, rad, z, n, m, saat) {
    var basis = this.nv, i;
    this._v(r, f, z, 0, 0, 1, rad, rad, 2 * rad, 2 * rad, m, saat);
    for (i = 0; i <= n; i++) { var a = 2 * Math.PI * i / n; this._v(r + Math.cos(a) * rad, f + Math.sin(a) * rad, z, 0, 0, 1, rad + Math.cos(a) * rad, rad + Math.sin(a) * rad, 2 * rad, 2 * rad, m, saat); }
    for (i = 0; i < n; i++) this.ix.push(basis, basis + 1 + i, basis + 2 + i);
  };
  /* Kuppel: Halbellipsoid (rad waagrecht, hoch senkrecht). o.spitz > 1 zieht sie zur Zwiebel bzw. Spitze */
  B.kuppel = function (r, f, rad, z0, hoch, n, m, saat, o) {
    o = o || {};
    var nb = Math.max(4, Math.round(n / 2)), i, j, basis = this.nv, sp = o.spitz || 1, bauch = o.bauch || 0;
    this._profil([[r - rad, f, z0 + hoch], [r + rad, f, z0 + hoch], [r, f - rad, z0 + hoch], [r, f + rad, z0 + hoch]]);
    for (j = 0; j <= nb; j++) for (i = 0; i <= n; i++) {
      var th = (Math.PI / 2) * j / nb, a = 2 * Math.PI * i / n;
      var rr = Math.cos(th) * (1 + bauch * Math.sin(th * 2.4)), hh = Math.pow(Math.sin(th), 1 / sp);
      if (sp > 1) rr = Math.pow(Math.cos(th), sp * 0.9) * (1 + bauch * Math.sin(Math.min(Math.PI, th * 2.6)));
      var c = Math.cos(a), s = Math.sin(a), nx = c * Math.cos(th), ny = s * Math.cos(th), nz = Math.sin(th) * rad / hoch + 0.08, nl = Math.sqrt(nx * nx + ny * ny + nz * nz);
      this._v(r + c * rad * rr, f + s * rad * rr, z0 + hoch * hh, nx / nl, ny / nl, nz / nl, a * rad, hoch * j / nb, 6.28 * rad, hoch, m, saat);
    }
    for (j = 0; j < nb; j++) for (i = 0; i < n; i++) { var q = basis + j * (n + 1) + i; this.ix.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1); }
  };
  /* Satteldach über einem Rechteck b × t, First längs b. mG: Material der Giebel (Wand) */
  B.satteldach = function (r, f, b, t, z, hoch, w, mD, mG, saat, o) {
    o = o || {};
    var ue = o.ueber === undefined ? 0.35 : o.ueber, q = function (x, y, zz) { var d = dreh(x, y, w || 0); return [r + d[0], f + d[1], zz]; };
    var bh = b / 2 + ue, th = t / 2 + ue, zt = z - ue * hoch / (t / 2), walm = o.walm ? Math.min(b / 2 - 0.3, t / 2) : 0;
    this.viereck(q(-bh, -th, zt), q(bh, -th, zt), q(bh - walm, 0, z + hoch), q(-bh + walm, 0, z + hoch), mD, saat);
    this.viereck(q(bh, th, zt), q(-bh, th, zt), q(-bh + walm, 0, z + hoch), q(bh - walm, 0, z + hoch), mD, saat + 0.5);
    if (walm) {
      this.viereck(q(bh, -th, zt), q(bh, th, zt), q(bh - walm, 0, z + hoch), q(bh - walm, 0, z + hoch), mD, saat + 0.7);
      this.viereck(q(-bh, th, zt), q(-bh, -th, zt), q(-bh + walm, 0, z + hoch), q(-bh + walm, 0, z + hoch), mD, saat + 0.9);
    } else if (mG) {
      this.viereck(q(b / 2, -t / 2, z), q(b / 2, t / 2, z), q(b / 2, 0, z + hoch), q(b / 2, 0, z + hoch), mG, saat + 1.3, { v0: o.v0 || 0, H: o.H });
      this.viereck(q(-b / 2, t / 2, z), q(-b / 2, -t / 2, z), q(-b / 2, 0, z + hoch), q(-b / 2, 0, z + hoch), mG, saat + 1.7, { v0: o.v0 || 0, H: o.H });
    }
  };
  /* Stab zwischen zwei Punkten (Seile, Geländer, Masten): vier Seitenflächen */
  B.rohr = function (P, Q, dick, m, saat, dick2) {
    var dx = Q[0] - P[0], dy = Q[1] - P[1], dz = Q[2] - P[2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    dx /= l; dy /= l; dz /= l;
    var ax = Math.abs(dz) > 0.9 ? 1 : 0, az = Math.abs(dz) > 0.9 ? 0 : 1;
    var ux = dy * az - dz * 0, uy = dz * ax - dx * az, uz = dx * 0 - dy * ax, ul = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
    ux /= ul; uy /= ul; uz /= ul;
    var vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux, h = dick / 2, h2 = (dick2 === undefined ? dick : dick2) / 2, i;
    var e = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    function pkt(base, k, hh) { return [base[0] + (ux * e[k][0] + vx * e[k][1]) * hh, base[1] + (uy * e[k][0] + vy * e[k][1]) * hh, base[2] + (uz * e[k][0] + vz * e[k][1]) * hh]; }
    for (i = 0; i < 4; i++) { var j = (i + 1) % 4; this.viereck(pkt(P, j, h), pkt(P, i, h), pkt(Q, i, h2), pkt(Q, j, h2), m, saat || 0, { ohneProfil: dick < 0.5 }); }
  };
  /* Schlauch aus elliptischen Querschnitten (Körper, Äste). ringe: [{ p: [r, f, z], a, b }], a quer, b längs der Richtung w */
  B.schlauch = function (ringe, w, n, m, saat) {
    var c = Math.cos(w || 0), s = Math.sin(w || 0), basis = this.nv, i, j;
    for (j = 0; j < ringe.length; j++) for (i = 0; i <= n; i++) {
      var q = ringe[j], al = 2 * Math.PI * i / n, x = Math.cos(al) * q.a, y = Math.sin(al) * q.b, nx = Math.cos(al) / q.a, ny = Math.sin(al) / q.b, nl = Math.sqrt(nx * nx + ny * ny) || 1;
      var vor = ringe[Math.max(0, j - 1)], nach = ringe[Math.min(ringe.length - 1, j + 1)], nz = -((nach.a + nach.b) - (vor.a + vor.b)) / 2 / Math.max(1e-3, Math.abs(nach.p[2] - vor.p[2]) + 0.3 * (q.a + q.b));
      nx /= nl; ny /= nl; var n3 = Math.sqrt(1 + nz * nz);
      this._v(q.p[0] + x * c - y * s, q.p[1] + x * s + y * c, q.p[2], (nx * c - ny * s) / n3, (nx * s + ny * c) / n3, nz / n3, al * q.a, q.p[2], 1, 1, m, saat || 0);
    }
    for (j = 0; j < ringe.length - 1; j++) for (i = 0; i < n; i++) { var k = basis + j * (n + 1) + i; this.ix.push(k, k + 1, k + n + 2, k, k + n + 2, k + n + 1); }
  };
  /* Bogen aus Stäben: fn(t) liefert den Punkt für t = 0 … 1 */
  B.kurve = function (fn, n, dick, m, saat) { var i, a = fn(0), b; for (i = 1; i <= n; i++) { b = fn(i / n); this.rohr(a, b, dick, m, saat); a = b; } };
  B.geometrie = function () {
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("aFass", new THREE.Float32BufferAttribute(this.fa, 4));
    g.setAttribute("aFarbe", new THREE.Float32BufferAttribute(this.co, 3));
    g.setAttribute("aDaten", new THREE.Float32BufferAttribute(this.da, 4));
    g.setAttribute("aDaten2", new THREE.Float32BufferAttribute(this.d2, 4));
    g.setIndex(this.nv > 65535 ? new THREE.Uint32BufferAttribute(this.ix, 1) : new THREE.Uint16BufferAttribute(this.ix, 1));
    return g;
  };

  /* =====================================================================
     Shader
     ===================================================================== */
  var KOPF_VS = [
    "attribute vec3 aFarbe; attribute vec4 aFass; attribute vec4 aDaten; attribute vec4 aDaten2;",
    "uniform vec3 uVor, uRechts, uOben, uAugeP; uniform float uTanH, uProj, uSeite, uSpiegel, uSpiegelZ;",
    "varying vec3 vP; varying vec3 vN; varying vec3 vFarbe; varying vec4 vFass; varying vec4 vDaten; varying vec4 vDaten2; varying float vBad;",
    "const float NAH = " + NAH.toFixed(2) + ", FERN = " + FERN.toFixed(1) + ";",
    /* dieselbe Abbildung wie im Himmel-Shader: Abstand von der Bildmitte = tan(θ/uProj)/uTanH */
    "vec4 projiziere(vec3 w) {",
    "  vec3 d = w - uAugeP;",
    "  float zv = dot(d, uVor), xv = dot(d, uRechts), yv = dot(d, uOben);",
    "  float A = (FERN + NAH) / (FERN - NAH), Bz = 2.0 * FERN * NAH / (FERN - NAH);",
    "  vBad = 0.0;",
    "  if (uProj < 1.0005) return vec4(xv / (uTanH * uSeite), yv / uTanH, A * zv - Bz, zv);",
    "  float dist = max(length(d), 1e-4), th = acos(clamp(zv / dist, -1.0, 1.0)), s = length(vec2(xv, yv));",
    "  float tq = th / uProj;",
    "  if (tq > 1.25) vBad = 1.0;",
    "  float rho = tan(min(tq, 1.4)) / uTanH;",
    "  vec2 q = s > 1e-6 ? vec2(xv, yv) / s * rho : vec2(0.0);",
    "  return vec4(q.x / uSeite * dist, q.y * dist, A * dist - Bz, dist);",
    "}"
  ].join("\n");
  var WELT_VS = KOPF_VS + [
    "",
    "void main() {",
    "  vec3 w = position;",
    "  vP = w; vN = normal; vFarbe = aFarbe; vFass = aFass; vDaten = aDaten; vDaten2 = aDaten2;",
    "  if (uSpiegel > 0.5) w.z = 2.0 * uSpiegelZ - w.z;",
    "  gl_Position = projiziere(w);",
    "}"
  ].join("\n");
  var PUNKT_VS = KOPF_VS + [
    "",
    "uniform float uPixel, uLampen; varying float vHell;",
    "void main() {",
    "  vec3 w = position; vP = w; vFarbe = aFarbe;",
    "  if (uSpiegel > 0.5) w.z = 2.0 * uSpiegelZ - w.z;",
    "  gl_Position = projiziere(w);",
    "  float dist = length(position - uAugeP), px = aFass.x / dist / uPixel;",        // aFass.x: Größe in m, aFass.y: 1 = leuchtet immer
    "  vHell = mix(uLampen, 1.0, aFass.y) * min(1.0, px * px / 2.2) * aFass.z;",
    "  gl_PointSize = clamp(px, 1.5, 220.0);",
    "}"
  ].join("\n");
  var SCHATTEN_VS = [
    "uniform vec3 uSchRe, uSchUp, uSchLi; uniform float uSchRad, uSchT;",
    "void main() { gl_Position = vec4(dot(position, uSchRe) / uSchRad, dot(position, uSchUp) / uSchRad, -dot(position, uSchLi) / uSchT, 1.0); }"
  ].join("\n");

  var GEMEIN_FS = [
    "precision highp float;",
    "uniform vec3 uVor, uRechts, uOben, uSonne, uEaz, uEup, uSonnenFarbe, uAugeP, uSchRe, uSchUp, uSchLi, uBodenMittel;",
    "uniform float uTanH, uProj, uSeite, uRs, uTag, uTotal, uTief, uGlanz, uLampen, uZeit, uFilter, uSicht, uSchR0, uSchR1, uSchT, uSchAn, uSchPx, uSpiegel, uSpiegelZ, uRoh, uLichtW, uStadt, uBaender;",
    "uniform vec2 uGlanzOrt, uSonneAz, uAufl, uBandRicht;",
    "uniform sampler2D uHimmelT, uSch0, uSch1;",
    "varying vec3 vP; varying vec3 vN; varying vec3 vFarbe; varying vec4 vFass; varying vec4 vDaten; varying vec4 vDaten2; varying float vBad;",
    "float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }",
    "float rau(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);",
    "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }",
    "float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * rau(p); p = p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }",
    "float rau3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec2 o = i.xy + i.z * vec2(37.0, 17.0);",
    "  return mix(mix(mix(hash(o), hash(o + vec2(1.0, 0.0)), f.x), mix(hash(o + vec2(0.0, 1.0)), hash(o + vec2(1.0, 1.0)), f.x), f.y),",
    "             mix(mix(hash(o + vec2(37.0, 17.0)), hash(o + vec2(38.0, 17.0)), f.x), mix(hash(o + vec2(37.0, 18.0)), hash(o + vec2(38.0, 18.0)), f.x), f.y), f.z); }",
    /* Muster der Wellenzahl k nur zeigen, solange ein Bildpunkt weniger als eine halbe Welle überdeckt */
    "float fein(float fp, float k) { return 1.0 - smoothstep(0.2, 0.6, fp * k); }",
    /* Rundumbild des Himmels (unten: der beleuchtete Boden). bias > 0 liest unscharf (für Streulicht und matte Spiegelung) */
    "vec3 himmelT(vec3 r, float bias) {",
    "  float t = atan(r.x, r.y) / 6.2831853;",
    "  float ua = fract(t + 0.5), ub = fract(t) + 0.5;",
    "  float u = fwidth(ua) > 0.25 ? ub : ua;",
    "  float v = asin(clamp(r.z, -1.0, 1.0)) / 3.14159265 + 0.5;",
    "  return texture2D(uHimmelT, vec2(u, clamp(v, 0.01, 0.99)), bias).rgb;",
    "}",
    /* Schatten: zwei Karten (nah, fern) aus Sicht der Sonne, je vier Proben weich gemittelt */
    "float schLese(sampler2D t, vec2 uv, float z) {",
    "  vec2 g = uv * uSchPx - 0.5, i = floor(g), f = fract(g);",
    "  float a = step(z, texture2D(t, (i + vec2(0.5, 0.5)) / uSchPx).r), b = step(z, texture2D(t, (i + vec2(1.5, 0.5)) / uSchPx).r);",
    "  float c = step(z, texture2D(t, (i + vec2(0.5, 1.5)) / uSchPx).r), d = step(z, texture2D(t, (i + vec2(1.5, 1.5)) / uSchPx).r);",
    "  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);",
    "}",
    "float schatten(vec3 P, vec3 N) {",
    "  if (uSchAn < 0.5) return 1.0;",
    "  vec2 a = vec2(dot(P, uSchRe), dot(P, uSchUp)); float m = max(abs(a.x), abs(a.y));",
    "  float nl = clamp(dot(N, uSchLi), 0.0, 1.0), schraeg = sqrt(1.0 - nl * nl) / max(nl, 0.08);",
    "  if (m < uSchR0 * 0.96) {",
    "    float tx = 2.0 * uSchR0 / uSchPx; vec3 Q = P + N * tx * 1.6;",
    "    return schLese(uSch0, vec2(dot(Q, uSchRe), dot(Q, uSchUp)) / uSchR0 * 0.5 + 0.5, 0.5 - 0.5 * (dot(Q, uSchLi) + tx * (1.0 + schraeg)) / uSchT);",
    "  }",
    "  if (m < uSchR1 * 0.96) {",
    "    float tx = 2.0 * uSchR1 / uSchPx; vec3 Q = P + N * tx * 1.6;",
    "    float s = schLese(uSch1, vec2(dot(Q, uSchRe), dot(Q, uSchUp)) / uSchR1 * 0.5 + 0.5, 0.5 - 0.5 * (dot(Q, uSchLi) + tx * (1.0 + schraeg)) / uSchT);",
    "    return mix(s, 1.0, smoothstep(0.80, 0.96, m / uSchR1));",
    "  }",
    "  return 1.0;",
    "}",
    /* Licht: Sonne (mit Schatten), Himmelslicht aus dem unscharfen Rundumbild */
    "vec3 streulicht(vec3 N) { return himmelT(normalize(N + vec3(0.0, 0.0, 0.3)), 7.0); }",
    "vec3 beleuchte(vec3 alb, vec3 N, float sch, float ao) {",
    "  float ndl = max(dot(N, uSonne), 0.0);",
    "  return alb * (uSonnenFarbe * uTag * ndl * sch * 1.08 + streulicht(N) * 0.62 * ao);",
    "}",
    /* Dunst: ferne Dinge nehmen die Farbe des Horizonts in ihrer Richtung an */
    "vec3 dunst(vec3 f, vec3 P) {",
    "  vec3 d = P - uAugeP; float l = length(d);",
    "  vec3 h = himmelT(normalize(vec3(d.xy / max(l, 1.0), 0.035)), 3.0);",
    "  return mix(f, h, 1.0 - exp(-l / uSicht));",
    "}",
    /* Abschluss wie im Himmel-Shader: Überstrahlung der Sonne, weiches Weiß, dunklere Ecken, Körnung */
    "vec4 fertig(vec3 f, vec3 r) {",
    "  if (uRoh > 0.5) return vec4(f, 1.0);",
    "  if (uFilter > 0.5) return vec4(0.0, 0.0, 0.0, 1.0);",
    "  float cs = dot(r, uSonne), vorn = step(0.02, cs);",
    "  vec2 o = vec2(dot(r, uEaz), dot(r, uEup)) / max(cs, 0.02) / uRs, g = o - uGlanzOrt;",
    "  f += uSonnenFarbe * uGlanz / (dot(g, g) + 0.02) * vorn * 0.3;",
    "  f = mix(f, 1.0 - 0.25 * exp(-(f - 0.75) * 4.0), step(0.75, f));",
    "  vec2 p = gl_FragCoord.xy / uAufl * 2.0 - 1.0;",
    "  f *= 1.0 - 0.06 * dot(p, p);",
    "  f += (hash(gl_FragCoord.xy) - 0.5) / 255.0;",
    "  return vec4(min(f, 1.0), 1.0);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Bauten: Fassaden aus Rastern. vFass = (u, v, Breite, Höhe) in Metern,
     vDaten = (Art, Saat, Achsmaß, Geschosshöhe), vDaten2 = (Wandart,
     Merker, Tönung, Anteil heller Fenster).
     --------------------------------------------------------------------- */
  var BAUTEN_FS = GEMEIN_FS + [
    "",
    "float puls(float f, float a, float b, float aa) { return smoothstep(a - aa, a + aa, f) - smoothstep(b - aa, b + aa, f); }",
    "float rechteck(vec2 f, vec2 a, vec2 b, vec2 aa) {",
    "  float m = puls(f.x, a.x, b.x, aa.x) * puls(f.y, a.y, b.y, aa.y);",
    "  return mix(m, (b.x - a.x) * (b.y - a.y), smoothstep(0.3, 0.9, max(aa.x, aa.y)));",
    "}",
    /* Umgebung, die sich in Glas spiegelt: Himmel, in der Stadt davor eine erfundene Häuserkante */
    "vec3 umgebung(vec3 R, float saat, float rauh) {",
    "  vec3 s = himmelT(R, rauh);",
    "  if (uStadt > 0.5 && R.z > -0.02) {",
    "    float az = atan(R.x, R.y) * 9.0 + saat;",
    "    float hh = 0.05 + 0.42 * pow(hash(vec2(floor(az), 3.0)), 2.5);",
    "    hh = max(hh, 0.03 + 0.20 * hash(vec2(floor(az * 2.7), 9.0)));",
    "    vec3 haus = vec3(0.20, 0.21, 0.23) * (himmelT(vec3(-R.xy, 0.4), 7.0) * 0.9 + uSonnenFarbe * uTag * 0.22 * step(hash(vec2(floor(az), 5.0)), 0.5));",
    "    haus += vec3(1.0, 0.80, 0.52) * uLampen * 0.55 * step(0.86, hash(floor(vec2(az * 14.0, R.z * 110.0))));",
    "    s = mix(s, haus, (1.0 - smoothstep(hh - 0.004, hh + 0.004, R.z)) * uStadt);",
    "  }",
    "  return s;",
    "}",
    /* Blick in ein erleuchtetes Zimmer: Kasten hinter der Scheibe, f = Ort in der Scheibe (0 … 1), v = Blickrichtung (x längs der Wand, y hoch, z ins Haus) */
    "vec3 zimmer(vec2 f, vec3 v, vec2 groesse, float h) {",
    "  vec3 ro = vec3(f * groesse, 0.0), rd = vec3(v.xy, max(v.z, 0.05));",
    "  float tief = 3.0 + 3.0 * h;",
    "  float tx = abs(rd.x) > 1e-4 ? (rd.x > 0.0 ? groesse.x - ro.x : -ro.x) / rd.x : 1e6;",
    "  float ty = abs(rd.y) > 1e-4 ? (rd.y > 0.0 ? groesse.y - ro.y : -ro.y) / rd.y : 1e6;",
    "  float tz = tief / rd.z, t = min(tz, min(tx, ty));",
    "  vec3 p = ro + rd * t;",
    "  vec3 wandF = mix(vec3(0.95, 0.90, 0.80), vec3(0.80, 0.86, 0.90), step(0.6, h));",
    "  vec3 c;",
    "  if (t == tz) { c = wandF * (0.75 + 0.25 * step(0.5, hash(floor(p.xy * vec2(1.1, 1.6)) + h * 31.0))); c *= 1.0 - 0.5 * step(p.y, groesse.y * 0.32) * step(0.4, hash(vec2(floor(p.x * 0.8), h * 13.0))); }",
    "  else if (t == ty) c = rd.y > 0.0 ? vec3(1.15, 1.12, 1.05) : vec3(0.45, 0.36, 0.28);",
    "  else c = wandF * 0.8;",
    "  return c * (0.55 + 0.45 * exp(-max(p.z, 0.0) * 0.35));",
    "}",
    "vec3 ziegelF(vec2 uv, vec3 farbe, vec2 fw, float saat) {",
    "  vec2 q = uv / vec2(0.25, 0.083); float reihe = floor(q.y); q.x += 0.5 * mod(reihe, 2.0);",
    "  vec2 id = floor(q), f = fract(q); float nah = fein(max(fw.x / 0.25, fw.y / 0.083), 1.0);",
    "  float fuge = 1.0 - puls(f.x, 0.04, 0.96, fw.x / 0.25 + 0.01) * puls(f.y, 0.10, 0.90, fw.y / 0.083 + 0.02);",
    "  vec3 c = farbe * (0.82 + 0.36 * hash(id + saat)) * mix(vec3(1.0), vec3(1.08, 0.94, 0.90), hash(id * 1.7 + 2.0));",
    "  return mix(farbe * 0.97, mix(c, farbe * vec3(1.25, 1.22, 1.18) * 0.82, fuge), nah);",
    "}",
    "vec3 quaderF(vec2 uv, vec3 farbe, vec2 fw, float saat) {",
    "  vec2 q = uv / vec2(1.1, 0.5); float reihe = floor(q.y); q.x += 0.37 * reihe;",
    "  vec2 id = floor(q), f = fract(q); float nah = fein(max(fw.x / 1.1, fw.y / 0.5), 1.0);",
    "  float fuge = 1.0 - puls(f.x, 0.012, 0.988, fw.x / 1.1 + 0.004) * puls(f.y, 0.03, 0.97, fw.y / 0.5 + 0.008);",
    "  vec3 c = farbe * (0.90 + 0.20 * hash(id + saat));",
    "  return mix(farbe, mix(c, farbe * 0.62, fuge), nah);",
    "}",
    "vec3 wandFarbe(float typ, vec2 uv, vec3 farbe, vec2 fw, float saat) {",
    "  vec3 c = farbe;",
    "  if (typ < 0.5) c = farbe * (0.93 + 0.14 * fbm(uv * 1.7 + saat));",                       // Putz
    "  else if (typ < 1.5) c = ziegelF(uv, farbe, fw, saat);",
    "  else if (typ < 2.5) c = quaderF(uv, farbe, fw, saat);",
    "  else { vec2 q = uv / vec2(2.4, 3.2); float fuge = 1.0 - puls(fract(q.x), 0.006, 0.994, fw.x / 2.4 + 0.002) * puls(fract(q.y), 0.005, 0.995, fw.y / 3.2 + 0.002);",   // Beton in Tafeln
    "    c = farbe * (0.92 + 0.12 * hash(floor(q) + saat)) * (1.0 - 0.3 * fuge * fein(max(fw.x, fw.y), 6.0)) * (0.94 + 0.12 * fbm(uv * 3.0)); }",
    /* Schmutz: Regenstreifen von oben, dunkler Sockel */
    "  float streif = fbm(vec2(uv.x * 2.2 + saat, uv.y * 0.09));",
    "  c *= 0.86 + 0.20 * streif;",
    "  return c;",
    "}",
    "void main() {",
    "  if (vBad > 0.0) discard;",
    "  if (uSpiegel > 0.5 && vP.z < uSpiegelZ) discard;",
    "  vec3 Vd = vP - uAugeP; float dist = length(Vd); vec3 V = Vd / dist;",
    "  vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;",
    "  float art = floor(vDaten.x + 0.5), saat = vDaten.y, p1 = vDaten.z, p2 = vDaten.w;",
    "  float wandTyp = floor(vDaten2.x + 0.5), merker = vDaten2.y, tint = vDaten2.z, hellAnteil = vDaten2.w;",
    "  vec2 uv = vFass.xy; float W = vFass.z, H = vFass.w;",
    "  vec2 fw = vec2(length(vec2(dFdx(uv.x), dFdy(uv.x))), length(vec2(dFdx(uv.y), dFdy(uv.y)))) + 1e-5;",
    "  vec3 T = normalize(vec3(-N.y, N.x, 1e-4)), Bt = normalize(cross(N, T));",
    "  float sch = schatten(vP, N), ao = mix(1.0, 0.58 + 0.42 * smoothstep(0.0, 34.0, vP.z), uStadt);",
    "  vec3 f;",
    "  if (art == 7.0) { f = vFarbe * (0.5 * uTag * (0.4 + 0.6 * sch) + mix(uLampen, 1.0, merker) * 1.4); gl_FragColor = fertig(dunst(f, vP), V); return; }",
    "  if (art == 1.0 || art == 2.0 || art == 3.0 || art == 4.0) {",
    "    vec2 zelle = vec2(p1, p2), c = vec2(uv.x - 0.5 * mod(W, p1), uv.y) / zelle, id = floor(c), fz = fract(c), aa = fw / zelle;",
    "    float nah = 1.0 - smoothstep(0.25, 0.8, max(aa.x, aa.y));",
    "    float h1 = hash(id + saat), h2 = hash(id * 1.31 + saat + 7.7), hg = hash(vec2(id.y, saat + 3.0));",
    /* Fensteröffnung je Art (in der Zelle): Glasfassade fast alles, Lochfassade ein Fenster, Band waagrecht, Pfeiler senkrecht */
    "    vec2 fa = vec2(0.035, 0.24), fb = vec2(0.965, 0.985);",
    "    if (art == 2.0) { fa = vec2(0.27, 0.25); fb = vec2(0.73, 0.80); }",
    "    else if (art == 3.0) { fa = vec2(-0.2, 0.36); fb = vec2(1.2, 0.86); }",
    "    else if (art == 4.0) { fa = vec2(0.30, 0.20); fb = vec2(0.70, 1.2); }",
    "    bool laden = merker > 0.5 && merker < 1.5 && uv.y < 4.4;",                           // Erdgeschoss mit Schaufenstern
    "    if (laden) { c = vec2(uv.x / 4.6, uv.y / 4.4); id = floor(c) + 91.0; fz = fract(c); aa = fw / vec2(4.6, 4.4); fa = vec2(0.06, 0.10); fb = vec2(0.94, 0.72); h1 = hash(id + saat); h2 = hash(id * 1.31 + saat); nah = 1.0 - smoothstep(0.25, 0.8, max(aa.x, aa.y)); }",
    "    float oben = step(H - 0.2, uv.y) + step(uv.y, 0.02);",                              // ganz oben und unten kein Fenster
    "    float tiefe = art == 1.0 ? 0.04 : (art == 3.0 ? 0.10 : 0.22);",                     // Leibung in m
    /* Blick durch die Öffnung auf die zurückgesetzte Scheibe */
    "    vec3 vt = vec3(dot(V, T), dot(V, Bt), -dot(V, N));",
    "    vec2 gl = fz + vt.xy / max(vt.z, 0.12) * tiefe / zelle * nah;",
    "    float offen = rechteck(fz, fa, fb, aa) * (1.0 - min(oben, 1.0));",
    "    float scheibe = rechteck(gl, fa, fb, aa) * offen;",
    /* Schatten der Leibung auf der Scheibe */
    "    vec3 st = vec3(dot(uSonne, T), dot(uSonne, Bt), dot(uSonne, N));",
    "    vec2 gs = gl + st.xy / max(st.z, 0.05) * tiefe / zelle;",
    "    float inSonne = st.z > 0.0 ? mix(1.0, rechteck(gs, fa, fb, aa + 0.01), nah) : 0.0;",
    /* Wand */
    "    vec3 wand;",
    "    if (art == 1.0) {",
    "      float bruest = 1.0 - step(0.24, fz.y);",
    "      wand = mix(vFarbe * 0.42, vec3(0.50, 0.52, 0.54) * (0.6 + 0.5 * tint), 1.0 - bruest * 0.8);",
    "      wand = mix(wand, vFarbe * 0.50, bruest);",
    "    } else {",
    "      wand = wandFarbe(wandTyp, uv, vFarbe, fw, saat);",
    "      if (art == 4.0) wand = mix(wand, wand * 0.55, puls(fz.x, 0.30, 0.70, aa.x) * (1.0 - puls(fz.y, 0.2, 1.2, aa.y)) * 0.8);",      // Brüstungsfelder zwischen den Pfeilern
    "      if (art == 3.0) wand *= 0.96 + 0.08 * step(0.5, fract(uv.x / p1));",
    /* Fensterbank hell, darunter ein Schmutzstreifen, Gesims oben, Sockel unten */
    "      float bank = puls(fz.x, fa.x - 0.04, fb.x + 0.04, aa.x) * puls(fz.y, fa.y - 0.035, fa.y, aa.y) * step(art, 2.5) * nah;",
    "      wand = mix(wand, wand * 1.22, bank);",
    "      float fahne = puls(fz.x, fa.x, fb.x, aa.x) * (1.0 - smoothstep(0.0, fa.y, fz.y)) * step(art, 2.5);",
    "      wand *= 1.0 - 0.16 * fahne * (0.4 + 0.6 * fbm(vec2(uv.x * 9.0, uv.y * 0.7))) * nah;",
    "      float gesims = smoothstep(H - 0.75, H - 0.70, uv.y);",
    "      wand = mix(wand, vFarbe * 1.12, gesims * step(1.5, H / p2));",
    "      wand *= 1.0 - 0.35 * puls(uv.y, H - 1.0, H - 0.72, fw.y) * step(1.5, H / p2);",
    "      wand *= 0.80 + 0.20 * smoothstep(0.0, 1.4, uv.y);",
    "      if (laden) { wand = mix(vFarbe * 0.6, wand, step(0.80, fz.y)); wand = mix(wand, (0.25 + 0.6 * vec3(hash(id + 1.0), hash(id + 2.0), hash(id + 3.0))) * 0.75, puls(fz.y, 0.74, 0.92, aa.y) * step(0.35, h1)); }",
    "    }",
    /* Leibung: was man von der Öffnung sieht, aber nicht Scheibe ist */
    "    float leibung = clamp(offen - scheibe, 0.0, 1.0);",
    "    vec3 fWand = beleuchte(wand, N, sch, ao);",
    "    vec3 fLeib = beleuchte(wand * 0.8, N, sch * 0.25, 0.55);",
    /* Scheibe: Spiegelbild der Umgebung, dahinter das Zimmer */
    "    vec3 Np = normalize(N + (T * ((h1 - 0.5) * 0.045 + 0.016 * sin(c.y * 1.7 + saat)) + Bt * ((h2 - 0.5) * 0.035 + 0.012 * sin(c.x * 0.9 + saat * 2.0))) * (0.35 + 0.65 * nah) * (art == 1.0 ? 1.0 : 0.6));",
    "    vec3 R = reflect(V, Np);",
    "    float cosV = max(dot(-V, Np), 0.0);",
    "    float fr = (art == 1.0 ? 0.34 + 0.30 * tint : 0.16) ; fr = fr + (1.0 - fr) * pow(1.0 - cosV, 4.0);",
    "    vec3 glasTon = art == 1.0 ? mix(vec3(1.0), vFarbe * 1.5, 0.65) : vec3(0.92, 0.96, 1.0);",
    "    vec3 spiegel = umgebung(R, saat, 0.6) * glasTon;",
    "    float sg = max(dot(R, uSonne), 0.0);",
    "    spiegel += uSonnenFarbe * uLichtW * sch * (pow(sg, 900.0) * 5.0 + pow(sg, 60.0) * 0.22);",
    /* innen: dunkel, mit Vorhang oder Jalousie; nachts ein Teil der Fenster hell */
    "    vec2 fi = (gl - fa) / (fb - fa);",
    "    float vorhang = step(0.55, h2) * step(1.0 - 0.75 * hash(id + 5.0), fi.y) * step(1.5, art) + step(0.72, h2) * step(1.0 - 0.6 * hash(id + 5.0), fi.y) * (1.0 - step(1.5, art));",
    "    vec3 innen = mix(vec3(0.045, 0.05, 0.055), mix(vec3(0.62, 0.60, 0.55), vec3(0.75, 0.76, 0.78), step(1.5, art) * 0.0 + (1.0 - step(1.5, art))) * (0.5 + 0.5 * hash(id + 8.0)), vorhang * nah * 0.8);",
    "    innen = beleuchte(innen, N, sch * inSonne, 0.8);",
    "    float wach = laden ? 0.9 : hellAnteil * (0.55 + 0.9 * hg);",
    "    float an = step(1.0 - wach, h1) * uLampen;",
    "    vec3 lichtF = mix(vec3(1.0, 0.80, 0.50), vec3(0.86, 0.93, 1.0), step(0.68, hash(vec2(id.y * 0.37, saat)) * 0.5 + h2 * 0.5));",
    "    vec3 raum = mix(vec3(0.72), zimmer(clamp(fi, 0.0, 1.0), vt, (fb - fa) * zelle, h2), nah) * lichtF * (0.55 + 0.6 * hash(id + 11.0));",
    "    raum = mix(raum, raum * vec3(1.0, 0.9, 0.75) * 0.7, vorhang * 0.8);",
    "    innen += raum * an * (laden ? 1.25 : 1.0);",
    "    vec3 fGlas = mix(innen, spiegel, fr);",
    /* Sprossen */
    "    if (art == 1.0) { float spr = max(1.0 - puls(fz.x, 0.035, 0.965, aa.x), puls(fz.y, 0.225, 0.26, aa.y)); fGlas = mix(fGlas, beleuchte(vec3(0.22 + 0.3 * tint), N, sch, 1.0), spr * nah * 0.85); }",
    "    else { float spr = max(puls(fi.x, 0.47, 0.53, aa.x / (fb.x - fa.x)), puls(fi.y, 0.60, 0.64, aa.y / (fb.y - fa.y)) * step(art, 2.5)); fGlas = mix(fGlas, beleuchte(vec3(0.78, 0.77, 0.74), N, sch * inSonne, 1.0), spr * nah * (laden ? 0.0 : 0.9)); }",
    "    f = mix(fWand, fLeib, leibung);",
    "    f = mix(f, fGlas, scheibe);",
    /* Straßenlaternen hellen abends den Fuß der Häuser auf */
    "    f += wand * vec3(1.0, 0.72, 0.42) * uLampen * 0.28 * exp(-uv.y / 5.0) * uStadt;",
    "  } else {",
    "    vec3 alb = vFarbe;",
    "    if (art == 5.0) {",                                                                 // Flachdach: Kies, heller Rand, Flecken
    "      alb *= 0.78 + 0.34 * fbm(uv * 0.6 + saat) ;",
    "      alb *= 1.0 + (rau(uv * 9.0) - 0.5) * 0.3 * fein(max(fw.x, fw.y), 9.0);",
    "      float rand = min(min(uv.x, W - uv.x), min(uv.y, H - uv.y));",
    "      alb = mix(alb * 1.35, alb, smoothstep(0.35, 0.5, rand)); ao = 0.75 + 0.25 * smoothstep(0.4, 2.0, rand);",
    "    } else if (art == 6.0) {",                                                          // Ziegeldach: Reihen von Pfannen
    "      vec2 q = uv / vec2(0.30, 0.36); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 fq = fract(q); float nah = fein(max(fw.x / 0.30, fw.y / 0.36), 1.0);",
    "      alb *= mix(1.0, (0.80 + 0.36 * hash(floor(q) + saat)) * (0.72 + 0.5 * sin(fq.x * 3.14159)) * (1.0 - 0.3 * smoothstep(0.75, 1.0, fq.y)), nah);",
    "      alb *= 0.84 + 0.26 * fbm(uv * 0.5 + saat);",
    "      alb = mix(alb, vec3(0.30, 0.34, 0.26), smoothstep(0.62, 0.9, fbm(uv * 0.33 + saat * 2.0)) * 0.3);",                              // Moos
    "    } else if (art == 8.0) {",                                                          // Holz, Rinde
    "      alb *= 0.70 + 0.5 * fbm(vec2(uv.x * 14.0, uv.y * 1.6) + saat);",
    "    } else if (art == 9.0) {",                                                          // Quader ohne Fenster
    "      alb = quaderF(uv, vFarbe, fw, saat) * (0.82 + 0.28 * fbm(uv * 0.35 + saat));",
    "      alb *= 0.86 + 0.20 * fbm(vec2(uv.x * 2.2 + saat, uv.y * 0.09));",
    "    } else if (art == 10.0) {",                                                         // Metall: matter Glanz
    "      vec3 R = reflect(V, N); alb *= 0.9 + 0.2 * rau(uv * 3.0);",
    "      f = beleuchte(alb, N, sch, 1.0) * 0.6 + himmelT(R, 3.5) * alb * 0.55 + uSonnenFarbe * uLichtW * sch * pow(max(dot(R, uSonne), 0.0), 40.0) * 0.5;",
    "      gl_FragColor = fertig(dunst(f, vP), V); return;",
    "    } else if (art == 11.0) {",                                                         // Stoff (Jacken, Markisen)
    "      alb *= 0.88 + 0.2 * rau(uv * 40.0) * fein(max(fw.x, fw.y), 40.0);",
    "    } else {",
    "      alb *= 0.90 + 0.18 * fbm(uv * 1.3 + saat);",
    "    }",
    "    f = beleuchte(alb, N, sch, ao);",
    "    if (merker > 1.5) f += alb * vec3(1.0, 0.78, 0.50) * uLampen * 0.9;",              // angestrahlt (Wahrzeichen)
    "  }",
    "  gl_FragColor = fertig(dunst(f, vP), V);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Boden und Gelände. vFarbe: Grundfarbe, vDaten = (Fels, Wald, Acker,
     Bodenart nah), vDaten2 = (Schnee-Neigung, frei, frei, frei). In der
     Stadt liegt darüber eine gemalte Karte (Straßen, Gehwege, Plätze) und
     eine zweite mit dem Schein der Laternen.
     --------------------------------------------------------------------- */
  var BODEN_FS = GEMEIN_FS + [
    "",
    "uniform sampler2D uKarte, uKarteLicht; uniform vec4 uKarteM; uniform vec2 uKulRicht; uniform float uKarteAn, uSchneeAb, uWasserZ, uFugen, uBodenArt, uWasserAn;",
    "void main() {",
    "  if (vBad > 0.0) discard;",
    "  if (uSpiegel > 0.5 && vP.z < uSpiegelZ) discard;",
    "  vec3 Vd = vP - uAugeP; float dist = length(Vd); vec3 V = Vd / dist;",
    "  vec3 N = normalize(vN);",
    "  vec2 P = vP.xy; float fp = dist * length(vec2(dFdx(V.x), dFdy(V.x)) + vec2(dFdx(V.y), dFdy(V.y))) / max(abs(dot(N, V)), 0.05);",
    "  float fels = vDaten.x, wald = vDaten.y, acker = vDaten.z;",
    "  vec3 alb = vFarbe; vec3 leucht = vec3(0.0); float ao = 1.0;",
    "  float fwd = dot(P, uKulRicht), quer = dot(P, vec2(uKulRicht.y, -uKulRicht.x));",
    /* grobe und feine Körnung in jeder Entfernung */
    "  float g1 = fbm(P * 0.011 + 3.0), g2 = fbm(P * 0.13 + 9.0);",
    "  alb *= 0.80 + 0.26 * g1 + 0.16 * g2 * fein(fp, 0.13);",
    /* Acker: Flickenteppich aus Feldern mit Saatreihen */
    "  if (acker > 0.01) {",
    "    vec2 q = vec2(P.x * 0.93 + P.y * 0.37, -P.x * 0.37 + P.y * 0.93) / vec2(190.0, 120.0); q.x += 0.4 * floor(q.y); vec2 id = floor(q);",
    "    float h = hash(id);",
    "    vec3 feld = h < 0.3 ? vec3(0.62, 0.55, 0.26) : (h < 0.55 ? vec3(0.30, 0.42, 0.16) : (h < 0.8 ? vec3(0.42, 0.47, 0.20) : vec3(0.45, 0.34, 0.22)));",
    "    feld *= 0.9 + 0.2 * sin((hash(id + 1.0) > 0.5 ? q.x * 190.0 : q.y * 120.0) * 2.1) * fein(fp, 2.1);",
    "    vec2 fq = fract(q); float rain = 1.0 - smoothstep(0.0, 0.02, min(min(fq.x, 1.0 - fq.x), min(fq.y, 1.0 - fq.y)));",
    "    feld = mix(feld, vec3(0.22, 0.30, 0.14), rain * fein(fp, 0.2));",
    "    alb = mix(alb, feld * (0.85 + 0.3 * g1), acker * fein(fp, 0.02));",
    "    alb = mix(alb, mix(vFarbe, vec3(0.40, 0.44, 0.22), 0.5), acker * (1.0 - fein(fp, 0.02)) * 0.6);",
    "  }",
    /* Wald: dunkle Kronen, von oben buckelig */
    "  if (wald > 0.01) {",
    "    float k = rau(P * 0.11) * 0.6 + rau(P * 0.31) * 0.4;",
    "    float w = smoothstep(0.45, 0.55, wald + (fbm(P * 0.004 + 20.0) - 0.5) * 0.5);",
    "    vec3 wf = mix(vec3(0.07, 0.13, 0.06), vec3(0.16, 0.24, 0.09), k * fein(fp, 0.31) + 0.5 * (1.0 - fein(fp, 0.31)));",
    "    alb = mix(alb, wf * (0.85 + 0.3 * g1), w); ao = mix(ao, 0.75, w);",
    "  }",
    /* Fels: Bänder und Risse, auf steilen Flächen */
    "  float steil = 1.0 - smoothstep(0.55, 0.85, N.z);",
    "  if (fels > 0.01) {",
    "    float band = fbm(vec2(vP.z * 0.05 + g1 * 2.0, dot(P, vec2(0.003, 0.002))));",
    "    vec3 ff = vFarbe * (0.62 + 0.55 * band) * (0.85 + 0.3 * fbm(P * 0.6) * fein(fp, 0.6));",
    "    ff = mix(ff, ff * 0.55, smoothstep(0.62, 0.7, rau(P * 0.9 + vP.z * 0.7)) * fein(fp, 0.9) * 0.7);",
    "    alb = mix(alb, ff, fels * max(steil, 0.35));",
    "  }",
    /* Schnee oberhalb der Grenze, auf steilem Fels bleibt er nicht liegen */
    "  float schneeG = uSchneeAb + (fbm(P * 0.002 + 5.0) - 0.5) * 420.0 + (fbm(P * 0.02) - 0.5) * 90.0;",
    "  float schnee = smoothstep(schneeG - 30.0, schneeG + 60.0, vP.z) * smoothstep(0.42, 0.72, N.z + (rau(P * 0.05) - 0.5) * 0.25);",
    "  alb = mix(alb, vec3(0.93, 0.95, 0.99) * (0.92 + 0.1 * g2), schnee);",
    /* nah am Betrachter: Muster je Bodenart (wie im Himmel-Shader) */
    "  float art = uBodenArt; float nahB = 1.0 - smoothstep(60.0, 220.0, dist);",
    "  alb *= 1.0 + (rau(P * 7.0) - 0.5) * 0.30 * fein(fp, 7.0);",
    "  alb *= 1.0 + (rau(P * 31.0) - 0.5) * 0.24 * fein(fp, 31.0);",
    "  if (art == 1.0 || art == 6.0) {",
    "    alb *= 1.0 + (rau(vec2(quer * 34.0, fwd * 6.0)) - 0.5) * 0.5 * fein(fp, 34.0) * (1.0 - schnee);",
    "    alb = mix(alb, alb * vec3(0.70, 0.86, 0.56), smoothstep(0.5, 0.8, fbm(P * 1.9 + 5.0)) * 0.55 * fein(fp, 2.0) * (1.0 - schnee) * (1.0 - fels * steil));",
    "    alb = mix(alb, alb * vec3(1.28, 1.2, 0.8), smoothstep(0.62, 0.85, fbm(P * 0.8 + 40.0)) * 0.35 * (1.0 - schnee));",
    "  } else if (art == 2.0) {",
    "    alb *= 1.0 + 0.09 * sin(fwd * 9.0 + fbm(P * 0.7) * 10.0) * fein(fp, 1.6);",
    "    alb *= 1.0 + 0.10 * sin(dot(P, vec2(0.21, 0.13)) + fbm(P * 0.02) * 9.0) * fein(fp, 0.25);",
    "  } else if (art == 3.0 || art == 5.0) {",
    "    alb = mix(alb, alb * 0.62, smoothstep(0.70, 0.80, rau(P * 4.0 + 3.0)) * fein(fp, 4.0));",
    "    alb = mix(alb, alb * 1.24, smoothstep(0.72, 0.84, rau(P * 2.3 + 20.0)) * 0.7 * fein(fp, 2.3));",
    "    if (art == 5.0) alb = mix(alb, vec3(0.42, 0.44, 0.24) * (0.7 + 0.5 * rau(P * 3.0)), smoothstep(0.74, 0.80, rau(P * 0.55 + 70.0)) * fein(fp, 0.55) * 0.85);",       // Spinifex-Büschel
    "  } else if (art == 4.0) {",
    "    alb = mix(alb, alb * vec3(0.80, 0.87, 1.0), smoothstep(0.4, 0.7, fbm(P * 0.5 + 8.0)) * 0.55);",
    "  }",
    /* Stadtkarte: Straßen, Gehwege, Plätze, Rasen */
    "  if (uKarteAn > 0.5) {",
    "    vec2 kuv = (vec2(quer, fwd) - uKarteM.xy) / uKarteM.z + 0.5;",
    "    float drin = step(0.0, kuv.x) * step(kuv.x, 1.0) * step(0.0, kuv.y) * step(kuv.y, 1.0);",
    "    vec4 kf = texture2D(uKarte, kuv);",
    "    float koernung = 0.86 + 0.28 * rau(P * 1.3) * fein(fp, 1.3) + (rau(P * 23.0) - 0.5) * 0.22 * fein(fp, 23.0);",
    "    vec3 ka = kf.rgb * koernung;",
    "    vec2 pf = vec2(fwd / 0.4, quer / 0.6); float reihe = floor(pf.x);",
    "    float fuge = max(smoothstep(0.46, 0.5, abs(fract(pf.x) - 0.5)), smoothstep(0.47, 0.5, abs(fract(pf.y + 0.5 * reihe) - 0.5)));",
    "    float hellB = smoothstep(0.34, 0.46, dot(kf.rgb, vec3(0.333)));",                   // helle Flächen sind Platten, dunkle Asphalt
    "    ka *= 1.0 + ((hash(vec2(reihe, floor(pf.y + 0.5 * reihe))) - 0.5) * 0.10 - 0.22 * fuge) * hellB * fein(fp, 3.2);",
    "    ka = mix(ka, ka * 0.72, smoothstep(0.55, 0.8, fbm(P * 0.21 + 60.0)) * (1.0 - hellB) * 0.5);",                                   // Flicken im Asphalt
    "    alb = mix(alb, ka, drin * kf.a);",
    "    ao *= mix(1.0, 0.5, smoothstep(140.0, 520.0, dist));",                              // ferne Straßen liegen im Schatten der Häuser
    "    leucht = texture2D(uKarteLicht, kuv).rgb * drin * uLampen * 1.1 * (0.7 + 0.5 * dot(kf.rgb, vec3(0.333)));",
    "  }",
    /* nasser Saum am Wasser */
    "  if (uWasserAn > 0.5) alb *= 0.62 + 0.38 * smoothstep(uWasserZ + 0.05, uWasserZ + 0.9, vP.z);",
    /* feines Relief aus der Körnung: kippt die Fläche ein wenig, damit flaches Licht Struktur zeigt */
    "  float e = 0.35, r0 = fbm(P * 0.9), rx = fbm((P + vec2(e, 0.0)) * 0.9), ry = fbm((P + vec2(0.0, e)) * 0.9);",
    "  N = normalize(N + vec3(r0 - rx, r0 - ry, 0.0) * 1.3 * fein(fp, 1.8) * (1.0 - 0.7 * uKarteAn));",
    "  float sch = schatten(vP, N);",
    "  vec3 f = beleuchte(alb, N, sch, ao) + leucht;",
    "  if (uBaender > 0.002) {",
    "    float bq = dot(P, uBandRicht), bl = dot(P, vec2(uBandRicht.y, -uBandRicht.x));",
    "    float wl = sin(bq * 6.0 - uZeit * 8.0 + 5.0 * rau(vec2(bl * 0.35, bq * 0.2 + uZeit * 0.6))) + 0.6 * sin(bq * 13.0 - uZeit * 14.0 + 6.0 * rau(vec2(bl * 0.6 + 7.0, uZeit * 0.8)));",
    "    f *= 1.0 + uBaender * 0.19 * wl * fein(fp, 2.0);",
    "  }",
    "  gl_FragColor = fertig(dunst(f, vP), V);",
    "}"
  ].join("\n");

  /* Laub: buckelige Kronen, am Rand ausgefranst, gegen das Licht durchscheinend */
  var LAUB_FS = GEMEIN_FS + [
    "",
    "void main() {",
    "  if (vBad > 0.0) discard;",
    "  if (uSpiegel > 0.5 && vP.z < uSpiegelZ) discard;",
    "  vec3 Vd = vP - uAugeP; float dist = length(Vd); vec3 V = Vd / dist;",
    "  vec3 N = normalize(vN); float rueck = dot(N, V); if (rueck > 0.0) N = -N;",
    "  float px = dist * length(vec2(dFdx(V.x), dFdy(V.x)) + vec2(dFdx(V.y), dFdy(V.y)));",
    "  float gr = vDaten.z;",                                                                // Blattgröße in m
    "  float n1 = rau3(vP / gr), n2 = rau3(vP / gr * 2.7 + 9.0);",
    "  float rand = abs(dot(N, V));",
    "  if (rand < 0.42 && n1 * 0.6 + n2 * 0.4 < 0.52 - rand * 0.5 && px < gr * 1.5) discard;",
    "  vec3 alb = vFarbe * (0.55 + 0.9 * (n1 * 0.6 + n2 * 0.4) * fein(px, 1.0 / gr) + 0.45 * (1.0 - fein(px, 1.0 / gr)));",
    "  alb *= 0.75 + 0.5 * rau3(vP * 0.35);",
    "  N = normalize(N + (vec3(n1, n2, rau3(vP / gr + 5.0)) - 0.5) * 0.9 * fein(px, 1.0 / gr));",
    "  float sch = schatten(vP, normalize(vN));",
    "  float ndl = dot(N, uSonne);",
    "  vec3 f = alb * (uSonnenFarbe * uTag * sch * (max(ndl, 0.0) * 0.85 + 0.6 * max(-ndl, 0.0) * vec3(0.85, 1.0, 0.35)) + streulicht(N) * 0.6 * (0.45 + 0.55 * vDaten.w));",
    "  f += alb * vec3(1.0, 0.72, 0.42) * uLampen * 0.22 * uStadt * (1.0 - vDaten.w);",
    "  gl_FragColor = fertig(dunst(f, vP), V);",
    "}"
  ].join("\n");

  /* Wasser: Wellen kippen die Fläche, sie spiegelt den Himmel und (aus uSpiegelT) die Szene */
  var WASSER_FS = GEMEIN_FS + [
    "",
    "uniform sampler2D uSpiegelT; uniform float uSpiegelAn, uWelle;",
    "float wellen(vec2 q) { float t = uZeit;",
    "  return rau(q * 0.045 + vec2(t * 0.020, t * 0.012)) * 1.6 + rau(q * 0.21 + vec2(-t * 0.05, t * 0.03)) * 0.7 + rau(q * 0.9 + vec2(t * 0.11, -t * 0.07)) * 0.26 + rau(q * 3.7 + vec2(t * 0.2, t * 0.16)) * 0.08; }",
    "void main() {",
    "  if (vBad > 0.0) discard;",
    "  vec3 Vd = vP - uAugeP; float dist = length(Vd); vec3 V = Vd / dist;",
    "  vec2 q = vP.xy; float fp = dist * dist / max(uAugeP.z - vP.z, 0.5) * length(vec2(dFdx(V.x), dFdy(V.x)) + vec2(dFdx(V.y), dFdy(V.y)));",
    "  float e = clamp(fp * 0.6, 0.08, 40.0);",
    "  float w0 = wellen(q), wx = wellen(q + vec2(e, 0.0)), wy = wellen(q + vec2(0.0, e));",
    "  vec2 grad = vec2(w0 - wx, w0 - wy) / e * uWelle;",
    "  grad *= 1.0 / (1.0 + fp * 0.06);",
    "  vec3 N = normalize(vec3(grad, 1.0));",
    "  vec3 R = reflect(V, N); R.z = abs(R.z);",
    "  float cosV = max(dot(-V, N), 0.0), fr = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);",
    "  vec3 sp = himmelT(R, 1.2);",
    "  if (uSpiegelAn > 0.5) {",
    "    vec2 suv = gl_FragCoord.xy / uAufl + vec2(grad.x * 0.02, grad.y * 0.07 + abs(grad.x) * 0.02) / (1.0 + dist * 0.004);",
    "    vec4 sz = texture2D(uSpiegelT, clamp(suv, 0.001, 0.999));",
    "    for (int i = 1; i < 4; i++) { vec4 s2 = texture2D(uSpiegelT, clamp(suv - vec2(0.0, 1.6 * float(i)) / uAufl, 0.001, 0.999)); sz = mix(sz, s2, (1.0 - sz.a) * s2.a); }",   // Lücke an der Uferlinie schließen
    "    sp = mix(sp, sz.rgb, sz.a);",
    "  }",
    "  float sg = max(dot(R, uSonne), 0.0);",
    "  sp += uSonnenFarbe * uLichtW * (pow(sg, 1400.0) * 9.0 + pow(sg, 90.0) * 0.35);",
    "  vec3 tiefF = vec3(0.020, 0.075, 0.095) * (uSonnenFarbe * uTag * (0.25 + 0.75 * max(uSonne.z, 0.0)) + streulicht(vec3(0.0, 0.0, 1.0)) * 0.6);",
    "  vec3 f = mix(tiefF, sp, fr);",
    "  gl_FragColor = fertig(dunst(f, vP), V);",
    "}"
  ].join("\n");

  var PUNKT_FS = [
    "precision highp float;",
    "uniform float uRoh, uFilter, uSpiegel, uSpiegelZ; varying vec3 vFarbe; varying vec3 vP; varying float vHell; varying float vBad;",
    "void main() {",
    "  if (vBad > 0.0 || uFilter > 0.5) discard;",
    "  if (uSpiegel > 0.5 && vP.z < uSpiegelZ) discard;",
    "  vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d);",
    "  float a = exp(-r * 5.0) * 0.9 + exp(-r * 40.0) * 1.2;",
    "  a *= 1.0 - smoothstep(0.7, 1.0, r);",
    "  gl_FragColor = vec4(vFarbe * a * vHell, 1.0);",
    "}"
  ].join("\n");

  /* =====================================================================
     Gelände: Ringe um den Betrachter
     ===================================================================== */
  /* o: { hoehe(r, f) → z, farbe(r, f, z, steil) → { f: [r,g,b], fels, wald, acker }, az, ringe, strahlen, rMax, auge } */
  function baueGelaende(o) {
    var na = o.strahlen || 360, nr = o.ringe || 120, r0 = 0.6, rMax = o.rMax || 60000, k = Math.pow(rMax / r0, 1 / (nr - 1));
    var nv = (nr + 1) * na + 1, p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), co = new Float32Array(nv * 3), da = new Float32Array(nv * 4), ix = [];
    var ca = Math.cos(o.az), sa = Math.sin(o.az), i, j, q = 0, hz = new Float32Array(nv), rr = [], lokal = new Float32Array(nv * 2);
    for (j = 0; j < nr; j++) rr.push(r0 * Math.pow(k, j));
    rr.push(rMax * 1.6);
    lokal[0] = 0; lokal[1] = 0; hz[0] = o.hoehe(0, 0);
    for (j = 0; j <= nr; j++) for (i = 0; i < na; i++) {
      var a = 2 * Math.PI * (i + 0.5 * (j % 2)) / na, r = rr[j] * Math.sin(a), f = rr[j] * Math.cos(a);
      q = 1 + j * na + i; lokal[q * 2] = r; lokal[q * 2 + 1] = f; hz[q] = j === nr ? o.hoehe(r / 1.6, f / 1.6) : o.hoehe(r, f);
    }
    for (q = 0; q < nv; q++) {
      var lr = lokal[q * 2], lf = lokal[q * 2 + 1], d = Math.sqrt(lr * lr + lf * lf), eps = Math.max(0.4, d * 0.012);
      var hx = o.hoehe(lr + eps, lf) - o.hoehe(lr - eps, lf), hy = o.hoehe(lr, lf + eps) - o.hoehe(lr, lf - eps);
      var nx = -hx / (2 * eps), ny = -hy / (2 * eps), nl = Math.sqrt(nx * nx + ny * ny + 1);
      nx /= nl; ny /= nl;
      p[q * 3] = lr * ca + lf * sa; p[q * 3 + 1] = -lr * sa + lf * ca; p[q * 3 + 2] = hz[q];
      n[q * 3] = nx * ca + ny * sa; n[q * 3 + 1] = -nx * sa + ny * ca; n[q * 3 + 2] = 1 / nl;
      var m = o.farbe(lr, lf, hz[q], 1 - 1 / nl);
      co[q * 3] = m.f[0]; co[q * 3 + 1] = m.f[1]; co[q * 3 + 2] = m.f[2];
      da[q * 4] = m.fels || 0; da[q * 4 + 1] = m.wald || 0; da[q * 4 + 2] = m.acker || 0; da[q * 4 + 3] = 0;
    }
    for (i = 0; i < na; i++) ix.push(0, 1 + (i + 1) % na, 1 + i);
    for (j = 0; j < nr; j++) for (i = 0; i < na; i++) {
      var a0 = 1 + j * na + i, a1 = 1 + j * na + (i + 1) % na, b0 = a0 + na, b1 = a1 + na;
      if (j % 2 === 0) ix.push(a0, a1, b0, a1, b1, b0); else ix.push(a0, a1, b1, a0, b1, b0);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(n, 3));
    g.setAttribute("aFarbe", new THREE.BufferAttribute(co, 3));
    g.setAttribute("aDaten", new THREE.BufferAttribute(da, 4));
    g.setAttribute("aFass", new THREE.BufferAttribute(new Float32Array(nv * 4), 4));
    g.setAttribute("aDaten2", new THREE.BufferAttribute(new Float32Array(nv * 4), 4));
    g.setIndex(new THREE.Uint32BufferAttribute(ix, 1));
    /* Horizontlinie des Geländes je halbem Grad (für die Blendung) */
    if (o.profil) {
      for (i = 0; i < 720; i++) {
        var az = (i / 2 - 180) * GRAD, best = -90, dd;
        for (dd = 30; dd < rMax; dd *= 1.12) { var hh = Math.atan2(o.hoehe(dd * Math.sin(az), dd * Math.cos(az)) - o.auge, dd) / GRAD; if (hh > best) best = hh; }
        if (o.profil[i] < best) o.profil[i] = best;
      }
    }
    return g;
  }
  function baueWasser(z, az, rMax) {
    var na = 96, nr = 70, r0 = 1.5, k = Math.pow(rMax / r0, 1 / (nr - 1)), p = [0, 0, z], ix = [], i, j;
    for (j = 0; j < nr; j++) for (i = 0; i < na; i++) { var a = 2 * Math.PI * i / na, r = r0 * Math.pow(k, j); p.push(r * Math.sin(a), r * Math.cos(a), z); }
    for (i = 0; i < na; i++) ix.push(0, 1 + (i + 1) % na, 1 + i);
    for (j = 0; j < nr - 1; j++) for (i = 0; i < na; i++) { var a0 = 1 + j * na + i, a1 = 1 + j * na + (i + 1) % na; ix.push(a0, a1, a0 + na, a1, a1 + na, a0 + na); }
    var g = new THREE.BufferGeometry(), nv = p.length / 3, nn = new Float32Array(nv * 3);
    for (i = 0; i < nv; i++) nn[i * 3 + 2] = 1;
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(nn, 3));
    ["aFass", "aDaten", "aDaten2"].forEach(function (nme) { g.setAttribute(nme, new THREE.BufferAttribute(new Float32Array(nv * 4), 4)); });
    g.setAttribute("aFarbe", new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
    g.setIndex(ix);
    return g;
  }

  /* Karte des Stadtbodens: zwei Zeichenflächen (Farbe, Laternenschein), Maße in Metern (r, f) */
  function Karte(groesse, px, mitte) {
    this.g = groesse; this.px = px; this.m = mitte || [0, 0];
    this.cF = document.createElement("canvas"); this.cL = document.createElement("canvas");
    this.cF.width = this.cF.height = this.cL.width = this.cL.height = px;
    this.f = this.cF.getContext("2d"); this.l = this.cL.getContext("2d");
    this.l.fillStyle = "#000"; this.l.fillRect(0, 0, px, px);
    var s = px / groesse, self = this;
    [this.f, this.l].forEach(function (c) { c.setTransform(s, 0, 0, -s, px / 2 - self.m[0] * s, px / 2 + self.m[1] * s); });
  }
  function css(f, a) { return "rgba(" + Math.round(f[0] * 255) + "," + Math.round(f[1] * 255) + "," + Math.round(f[2] * 255) + "," + (a === undefined ? 1 : a) + ")"; }
  Karte.prototype.rechteck = function (r, f, b, t, w, farbe, a) {
    var c = this.f; c.save(); c.translate(r, f); c.rotate(w || 0); c.fillStyle = css(farbe, a); c.fillRect(-b / 2, -t / 2, b, t); c.restore();
  };
  Karte.prototype.kreis = function (r, f, rad, farbe, a) { var c = this.f; c.fillStyle = css(farbe, a); c.beginPath(); c.arc(r, f, rad, 0, 6.2832); c.fill(); };
  Karte.prototype.linie = function (r0, f0, r1, f1, breite, farbe, strich) {
    var c = this.f; c.strokeStyle = css(farbe); c.lineWidth = breite; c.setLineDash(strich || []); c.beginPath(); c.moveTo(r0, f0); c.lineTo(r1, f1); c.stroke(); c.setLineDash([]);
  };
  Karte.prototype.schein = function (r, f, rad, farbe, st) {
    var c = this.l, g = c.createRadialGradient(r, f, 0, r, f, rad);
    g.addColorStop(0, css(farbe, st === undefined ? 0.9 : st)); g.addColorStop(0.35, css(farbe, (st === undefined ? 0.9 : st) * 0.35)); g.addColorStop(1, css(farbe, 0));
    c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.beginPath(); c.arc(r, f, rad, 0, 6.2832); c.fill();
  };

  /* =====================================================================
     Welt: Szene, Durchgänge, Zeichnen
     ===================================================================== */
  /* o: { renderer, himmelKopf (GLSL des Himmel-Shaders bis einschließlich himmelFarbe), uB (dessen Uniforms), vollVS } */
  function baue(o) {
    var renderer = o.renderer, uB = o.uB, gl = renderer.getContext();
    var klein = !!o.klein;
    var SCH_PX = klein ? 1024 : 2048;
    var szene = new THREE.Scene(), kamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    var teile = { bauten: null, boden: null, laub: null, wasser: null, punkte: null };
    var ort = null, sonneAlt = new THREE.Vector3(0, 0, -2), schNeu = true;

    /* Rundumbild des Himmels */
    var rtHimmel = new THREE.WebGLRenderTarget(512, 256, { minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, depthBuffer: false });
    var panoMat = new THREE.ShaderMaterial({ uniforms: uB, vertexShader: o.vollVS, depthTest: false, depthWrite: false, extensions: { derivatives: true },
      fragmentShader: o.himmelKopf + [
        "",
        "void main() {",
        "  float az = (vUv.x - 0.5) * 6.2831853, alt = (vUv.y - 0.5) * 3.14159265;",
        "  vec3 r = vec3(cos(alt) * sin(az), cos(alt) * cos(az), sin(alt));",
        "  vec3 h = himmelFarbe(vec3(r.xy, max(r.z, 0.0)), 0.0);",
        "  vec3 hor = himmelFarbe(normalize(vec3(r.xy, 0.05)), 0.0);",
        "  vec3 boden = 0.5 * (uBodenA + uBodenB) * (uSonnenFarbe * uTag * max(uSonne.z, 0.0) * 0.9 + hor * 0.45);",
        "  gl_FragColor = vec4(mix(h, boden, smoothstep(0.0, -0.06, r.z)), 1.0);",
        "}"].join("\n") });
    var vollSzene = new THREE.Scene(), viereck = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), panoMat);
    viereck.frustumCulled = false; vollSzene.add(viereck);

    /* Schattenkarten */
    function schattenZiel() {
      var rt = new THREE.WebGLRenderTarget(SCH_PX, SCH_PX, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
      rt.depthTexture = new THREE.DepthTexture(SCH_PX, SCH_PX);
      rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.NearestFilter;
      return rt;
    }
    var rtSch = [schattenZiel(), schattenZiel()];
    var rtSpiegel = new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });

    /* gemeinsame Uniforms: die des Himmels werden geteilt (dieselben Objekte), eigene kommen dazu */
    var U = {};
    ["uVor", "uRechts", "uOben", "uSonne", "uEaz", "uEup", "uSonnenFarbe", "uTanH", "uProj", "uSeite", "uRs", "uTag", "uTotal", "uTief", "uGlanz", "uGlanzOrt", "uSonneAz", "uLampen", "uZeit", "uBaender", "uBandRicht", "uFilter", "uKulRicht"].forEach(function (k) { U[k] = uB[k]; });
    function v3() { return new THREE.Vector3(); }
    var eigen = { uAugeP: v3(), uSchRe: v3(), uSchUp: v3(), uSchLi: new THREE.Vector3(0, 0, 1), uBodenMittel: v3(), uSicht: 22000, uSchR0: 100, uSchR1: 1500, uSchT: 40000, uSchAn: 1, uSchPx: SCH_PX,
      uSpiegel: 0, uSpiegelZ: 0, uRoh: 0, uLichtW: 1, uStadt: 0, uAufl: new THREE.Vector2(1, 1), uHimmelT: rtHimmel.texture, uSch0: rtSch[0].depthTexture, uSch1: rtSch[1].depthTexture,
      uKarte: null, uKarteLicht: null, uKarteM: new THREE.Vector4(0, 0, 1000, 0), uKarteAn: 0, uSchneeAb: 1e7, uWasserZ: -1e6, uWasserAn: 0, uFugen: 0, uBodenArt: 0,
      uSpiegelT: rtSpiegel.texture, uSpiegelAn: 0, uWelle: 1, uPixel: 0.001, uSchRad: 100 };
    Object.keys(eigen).forEach(function (k) { U[k] = { value: eigen[k] }; });
    function material(fs, mehr) {
      var m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: WELT_VS, fragmentShader: fs, side: THREE.DoubleSide, extensions: { derivatives: true } });
      if (mehr) Object.keys(mehr).forEach(function (k) { m[k] = mehr[k]; });
      return m;
    }
    var mat = { bauten: material(BAUTEN_FS), boden: material(BODEN_FS), laub: material(LAUB_FS), wasser: material(WASSER_FS),
      punkte: new THREE.ShaderMaterial({ uniforms: U, vertexShader: PUNKT_VS, fragmentShader: PUNKT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      schatten: new THREE.ShaderMaterial({ uniforms: U, vertexShader: SCHATTEN_VS, fragmentShader: "void main() { gl_FragColor = vec4(1.0); }", side: THREE.DoubleSide }) };

    function leere() {
      Object.keys(teile).forEach(function (k) { if (teile[k]) { szene.remove(teile[k]); teile[k].geometry.dispose(); teile[k] = null; } });
      ["uKarte", "uKarteLicht"].forEach(function (k) { if (U[k].value) { U[k].value.dispose(); U[k].value = null; } });
    }
    function netz(k, geo, m) { var x = k === "punkte" ? new THREE.Points(geo, m) : new THREE.Mesh(geo, m); x.frustumCulled = false; teile[k] = x; szene.add(x); return x; }

    /* Ort aufbauen. Rückgabe wie FinsternisKulissen.male (Bodenfarben, Wasserkante, Profil) */
    function setze(kul, saat, sonneGrad, kulAz) {
      leere();
      var plan = window.FinsternisOrte.plane(kul, saat, sonneGrad, { klein: klein });
      var auge = plan.auge === undefined ? 1.7 : plan.auge, profil = new Float32Array(720).fill(-90);
      var bau = new Bau(kulAz), laub = new Bau(kulAz), lichter = [];
      bau.auge = laub.auge = auge; bau.profil = profil; laub.profil = profil; bau.fein = laub.fein = 1;
      var karte = plan.karte ? new Karte(plan.karte.groesse, klein ? 1024 : 2048, plan.karte.mitte) : null;
      var ca = Math.cos(kulAz), sa = Math.sin(kulAz);
      var hilfe = { bau: bau, laub: laub, karte: karte, z: zufall(saat), auge: auge, klein: klein,
        licht: function (r, f, z, farbe, groesse, immer, staerke) { lichter.push(r * ca + f * sa, -r * sa + f * ca, z, farbe[0], farbe[1], farbe[2], groesse, immer ? 1 : 0, staerke === undefined ? 1 : staerke); } };
      plan.baue(hilfe);
      if (bau.nv) netz("bauten", bau.geometrie(), mat.bauten);
      if (laub.nv) netz("laub", laub.geometrie(), mat.laub);
      netz("boden", baueGelaende({ hoehe: plan.hoehe, farbe: plan.farbe, az: kulAz, ringe: plan.ringe || (klein ? 90 : 130), strahlen: plan.strahlen || (klein ? 240 : 360), rMax: plan.rMax || 60000, profil: profil, auge: auge }), mat.boden);
      if (plan.wasser !== undefined && plan.wasser !== null) netz("wasser", baueWasser(plan.wasser, kulAz, 90000), mat.wasser);
      if (lichter.length) {
        var n = lichter.length / 9, pg = new THREE.BufferGeometry(), pp = new Float32Array(n * 3), pc = new Float32Array(n * 3), pf = new Float32Array(n * 4), i;
        for (i = 0; i < n; i++) { pp.set(lichter.slice(i * 9, i * 9 + 3), i * 3); pc.set(lichter.slice(i * 9 + 3, i * 9 + 6), i * 3); pf.set([lichter[i * 9 + 6], lichter[i * 9 + 7], lichter[i * 9 + 8], 0], i * 4); }
        pg.setAttribute("position", new THREE.BufferAttribute(pp, 3)); pg.setAttribute("aFarbe", new THREE.BufferAttribute(pc, 3)); pg.setAttribute("aFass", new THREE.BufferAttribute(pf, 4));
        pg.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); pg.setAttribute("aDaten", new THREE.BufferAttribute(new Float32Array(n * 4), 4)); pg.setAttribute("aDaten2", new THREE.BufferAttribute(new Float32Array(n * 4), 4));
        netz("punkte", pg, mat.punkte);
      }
      if (karte) {
        var tF = new THREE.CanvasTexture(karte.cF), tL = new THREE.CanvasTexture(karte.cL);
        [tF, tL].forEach(function (t) { t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; });
        U.uKarte.value = tF; U.uKarteLicht.value = tL; U.uKarteAn.value = 1; U.uKarteM.value.set(karte.m[0], karte.m[1], karte.g, 0);
      } else U.uKarteAn.value = 0;
      var arten = ["stein", "gras", "sand", "fels", "schnee", "erde", "steppe", "wasser"], bd = window.FinsternisKulissen.BODEN[plan.boden] || window.FinsternisKulissen.BODEN.gras;
      var a = plan.bodenFarbe || bd.a, b = plan.bodenFarbe ? plan.bodenFarbe.map(function (v) { return v * 0.66; }) : bd.b;
      U.uAugeP.value.set(0, 0, auge);
      U.uBodenMittel.value.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      U.uBodenArt.value = arten.indexOf(plan.boden || "gras");
      U.uSchneeAb.value = plan.schnee === undefined || plan.schnee === null ? 1e7 : plan.schnee;
      U.uWasserAn.value = teile.wasser ? 1 : 0; U.uWasserZ.value = teile.wasser ? plan.wasser : -1e6; U.uSpiegelZ.value = teile.wasser ? plan.wasser : 0;
      U.uWelle.value = plan.welle === undefined ? 1 : plan.welle;
      U.uStadt.value = plan.stadt ? 1 : 0;
      U.uSicht.value = plan.sicht || 26000;
      U.uSchR0.value = plan.schattenNah || 90; U.uSchR1.value = plan.schattenFern || 1600;
      ort = { plan: plan, dreiecke: (bau.ix.length + laub.ix.length) / 3 };
      schNeu = true;
      return { boden: plan.boden || "gras", art: U.uBodenArt.value, a: a, b: b, korn: bd.korn, fugen: 0, wasser: -1, auge: 1.7, profil: profil, dreiecke: ort.dreiecke };
    }

    function zeichneSchatten() {
      var L = U.uSonne.value;
      if (L.z < 0.004) { U.uSchAn.value = 0; return; }
      U.uSchAn.value = 1;
      if (!schNeu && sonneAlt.dot(L) > 0.9999995) return;
      schNeu = false; sonneAlt.copy(L);
      var re = U.uSchRe.value.set(L.y, -L.x, 0).normalize(), up = U.uSchUp.value.crossVectors(re, L).normalize();
      if (up.z < 0) { up.negate(); }
      U.uSchLi.value.copy(L);
      szene.overrideMaterial = mat.schatten;
      if (teile.wasser) teile.wasser.visible = false;
      if (teile.punkte) teile.punkte.visible = false;
      [U.uSchR0.value, U.uSchR1.value].forEach(function (rad, i) {
        U.uSchRad.value = rad;
        renderer.setRenderTarget(rtSch[i]);
        renderer.setClearColor(0xffffff, 1); renderer.clear(true, true, false);
        renderer.render(szene, kamera);
      });
      szene.overrideMaterial = null;
      if (teile.wasser) teile.wasser.visible = true;
      if (teile.punkte) teile.punkte.visible = true;
    }

    /* Ein Bild. q: { b, h, dpr, pixel (Winkel je Bildpunkt des Geräts), lichtW (sichtbarer Anteil der Sonne) } */
    function zeichne(q) {
      if (!ort) return;
      var bp = Math.round(q.b * q.dpr), hp = Math.round(q.h * q.dpr), alteFarbe = new THREE.Color();
      renderer.getClearColor(alteFarbe); var altesAlpha = renderer.getClearAlpha();
      U.uPixel.value = q.pixel; U.uLichtW.value = q.lichtW;
      /* 1. Himmel als Rundumbild */
      viereck.material = panoMat;
      renderer.setRenderTarget(rtHimmel); renderer.render(vollSzene, kamera);
      /* 2. Schatten */
      zeichneSchatten();
      /* 3. Spiegelbild fürs Wasser */
      if (teile.wasser && !q.gefiltert) {
        var sb = Math.max(4, Math.round(bp / 2)), sh = Math.max(4, Math.round(hp / 2));
        if (rtSpiegel.width !== sb || rtSpiegel.height !== sh) rtSpiegel.setSize(sb, sh);
        U.uSpiegel.value = 1; U.uRoh.value = 1; U.uAufl.value.set(sb, sh);
        teile.wasser.visible = false;
        renderer.setRenderTarget(rtSpiegel); renderer.setClearColor(0x000000, 0); renderer.clear(true, true, false);
        renderer.render(szene, kamera);
        teile.wasser.visible = true;
        U.uSpiegel.value = 0; U.uRoh.value = 0; U.uSpiegelAn.value = 1;
      } else U.uSpiegelAn.value = 0;
      /* 4. Bild */
      renderer.setRenderTarget(null);
      renderer.setClearColor(alteFarbe, altesAlpha);
      U.uAufl.value.set(bp, hp);
      renderer.clearDepth();
      renderer.render(szene, kamera);
    }
    function frei() { leere(); rtHimmel.dispose(); rtSch[0].dispose(); rtSch[1].dispose(); rtSpiegel.dispose(); }
    return { setze: setze, zeichne: zeichne, frei: frei, U: U, szene: szene, teile: teile, info: function () { return ort; } };
  }

  window.FinsternisWelt = { baue: baue, Bau: Bau, ART: ART, WAND: WAND, zufall: zufall, glatt: glatt, rauJS: rauJS, fbmJS: fbmJS, gratJS: gratJS, hashJS: hashJS, GRAD: GRAD };
})();
