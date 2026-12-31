
(function (global) {
  "use strict";

  var G0 = 9.80665, V_AUS = 311 * G0;      // Ausströmgeschwindigkeit in m/s
  var SCHUB_MAX = 45040;                    // N, Triebwerk der Abstiegsstufe
  var LEER = 6900;                          // kg ohne den Rest-Treibstoff: Aufstiegsstufe betankt 4700 kg + Abstiegsstufe leer 2134 kg, gerundet. Geprüft 2026-12-30 (Datenblatt der Fähre)
  var DREH = 50 * Math.PI / 180;            // Drehrate in rad/s, solange man drückt
  var FUSS = 4.5, SP = 2.6, OBEN = 2.6;     // halbe Spannweite der Füße, Schwerpunkt über den Füßen, Kabinendach über dem Schwerpunkt (m)
  var GRENZE = { sink: 3.0, seit: 1.5, neig: 8, hang: 8 };
  var DT = 1 / 120;

  var WELTEN = {
    mond:  { id: "mond",  name: "Mond",  g: 1.62, stufe: 0.6, hoehe: 140, tempo: 10, satz: "Ein Sechstel der Schwerkraft der Erde." },
    ceres: { id: "ceres", name: "Ceres", g: 0.28, stufe: 0.1, hoehe: 60,  tempo: 3,  satz: "Zwergplanet im Asteroidengürtel mit hellen Salzflecken. Hier fällt alles wie in Zeitlupe." },
    mars:  { id: "mars",  name: "Mars",  g: 3.71, stufe: 1.0, hoehe: 140, tempo: 8,  satz: "Dünen und Tafelberge. Mehr als doppelt so schwer wie auf dem Mond, gerechnet ohne die dünne Luft." },
    europa: { id: "europa", name: "Europa", g: 1.31, stufe: 0.5, hoehe: 140, tempo: 9, satz: "Eismond des Jupiter. Rissiges Eis, darunter sehr wahrscheinlich ein Ozean." },
    io:    { id: "io",    name: "Io",    g: 1.80, stufe: 0.65, hoehe: 140, tempo: 9, satz: "Mond des Jupiter mit Hunderten aktiven Vulkanen. Schwefel färbt den Boden gelb." },
    erde:  { id: "erde",  name: "Erde",  g: 9.81, stufe: 1.0, hoehe: 140, tempo: 0,  satz: "Sechsmal so schwer wie auf dem Mond. Gerechnet ohne Luft." }
  };

  var FLUEGE = [
    { id: "erste", name: "Erste Landung", breite: 1000, rau: 4, zufallsKrater: 5,
      satz: "Der Landeplatz liegt genau unter dir. Brems rechtzeitig mit dem Triebwerk.",
      pads: [{ x: 500, b: 54 }], start: { dx: 0, h: 70, vx: 0, vy: 0 }, treib: 320,
      lob: "Bei Apollo 11 setzte die Fähre mit rund 0,5 m/s auf. Neil Armstrong nannte die Landung später sehr sanft." },
    { id: "seite", name: "Zum Landeplatz", breite: 1000, rau: 8, zufallsKrater: 6,
      satz: "Der Landeplatz liegt rechts von dir. Neig die Fähre und lass dich vom Triebwerk hinschieben.",
      satz3: "Der Landeplatz liegt vor dir, ein Stück nach links. Neig die Fähre und lass dich vom Triebwerk hinschieben.",
      pads: [{ x: 560, b: 38 }], start: { dx: -140, h: 80, vx: 0, vy: 0 }, treib: 420,
      lob: "Ohne Luft gibt es kein Gleiten. Seitwärts kommt die Fähre nur, wenn sie sich neigt und das Triebwerk schräg schiebt." },
    { id: "apollo", name: "Wie Apollo 11", breite: 1400, rau: 9, zufallsKrater: 6,
      satz: "Der Bordcomputer steuert auf einen Krater voller Felsbrocken zu. Flieg darüber hinweg.",
      pads: [{ x: 930, b: 30 }], krater: [{ x: 690, r: 75, t: 13, geroell: true }],
      start: { dx: -440, h: 150, vx: 22, vy: -7 }, treib: 520,
      lob: "So landete Neil Armstrong am 20. Juli 1969: von Hand, über ein Geröllfeld hinweg, mit Treibstoff für weniger als eine Minute." },
    { id: "punkt", name: "Punktlandung", breite: 1100, rau: 9, zufallsKrater: 7,
      satz: "Der Landeplatz ist kaum breiter als die Fähre. Komm erst zum Stehen, dann sink.",
      pads: [{ x: 620, b: 15 }], start: { dx: -130, h: 90, vx: 6, vy: 0 }, treib: 460,
      lob: "Apollo 12 gelang 1969 so eine Punktlandung: Die Fähre setzte keine 200 Meter neben der Sonde Surveyor 3 auf, die dort seit gut zweieinhalb Jahren stand." },
    { id: "tropfen", name: "Letzter Tropfen", breite: 1000, rau: 5, zufallsKrater: 5,
      satz: "Der Tank ist fast leer. Lass die Fähre fallen und brems erst im letzten Moment.",
      pads: [{ x: 500, b: 44 }], start: { dx: -50, h: 120, vx: 4, vy: -4 }, treib: 150,
      lob: "Am wenigsten Treibstoff braucht, wer spät und kräftig bremst. Jede Sekunde im Schwebeflug kostet auf dem Mond rund vier Kilogramm." },
    { id: "schlucht", name: "In den Krater", breite: 1200, rau: 6, zufallsKrater: 5,
      satz: "Der Landeplatz liegt tief in einem engen Krater. Erst genau darüber anhalten, dann senkrecht hinunter.",
      pads: [{ x: 640, b: 24 }], krater: [{ x: 640, r: 44, t: 40 }], start: { dx: -170, h: 75, vx: 0, vy: 0 }, treib: 520,
      lob: "In tiefen Kratern an den Polen des Mondes scheint nie die Sonne. Dort liegt Wassereis, deshalb sollen künftige Missionen in solche Gegenden." },
    { id: "berg", name: "Über den Berg", breite: 1200, rau: 5, zufallsKrater: 4,
      satz: "Du stehst schon auf dem Mond. Heb ab, flieg über den Berg und lande auf dem Platz dahinter.",
      pads: [{ x: 340, b: 36 }, { x: 780, b: 32 }], berge: [{ x: 560, r: 75, h: 60 }], ziel: 1,
      start: { steht: true, pad: 0, dx: 0, h: 0, vx: 0, vy: 0 }, treib: 600,
      lob: "Die Sonde Surveyor 6 machte 1967 den ersten Hüpfer auf dem Mond: Sie hob noch einmal ab und setzte rund zweieinhalb Meter daneben wieder auf." },
    { id: "frei", name: "Freiflug", breite: 1400, rau: 13, zufallsKrater: 9, frei: true,
      satz: "Drei Landeplätze, such dir einen aus. Unter dem Bild wählst du eine andere Welt.",
      pads: [{ x: 280, b: 44 }, { x: 700, b: 30 }, { x: 1120, b: 20 }], start: { dx: -160, h: 140, vx: 10, vy: -2 }, treib: 700, ziel: 1,
      lob: "" }
  ];

  function zufall(saat) {
    var a = saat >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function klemme(x, a, b) { return x < a ? a : x > b ? b : x; }

  /* ----- Gelände: Höhe H(x, z) als Formel. x ist die Flugrichtung, z die Querrichtung.
     In beiden Richtungen schließt die Welt an sich selbst an. Die Seitenansicht und das
     einfache 3D fliegen nur auf der Linie z = 0; deren Profil liegt als Feld h vor (1 m). ----- */
  var TIEFE = 600;
  function baueGelaende(f, saat, weltId) {
    var W = f.breite, D = TIEFE, r = zufall(saat), i, k, wid = weltId || "mond";
    function abst(a, b) { var d = (((a - b) % W) + W) % W; return d > W / 2 ? d - W : d; }
    function abstZ(a, b) { var d = (((a - b) % D) + D) % D; return d > D / 2 ? d - D : d; }
    function nahZ(breit) { return r() < 0.45 ? (r() * 2 - 1) * breit : (r() * 2 - 1) * D / 2; }
    var rau = f.rau * (wid === "europa" ? 0.4 : wid === "erde" ? 0.8 : 1);
    var deko = { flecken: [], risse: [], baeume: [], lava: [], vulkan: null };
    var wellen = [];
    for (k = 1; k <= 9; k++) wellen.push({ kx: k, kz: Math.round((r() * 2 - 1) * 1.6), a: rau / Math.pow(k, 1.15) * (0.4 + r()), p: r() * 6.2832 });
    for (k = 1; k <= 4; k++) wellen.push({ kx: Math.round((r() * 2 - 1) * 2), kz: k, a: rau * 0.45 / k * (0.4 + r()), p: r() * 6.2832 });
    for (k = 0; k < 6; k++) wellen.push({ kx: 30 + Math.floor(r() * 70), kz: Math.floor(r() * 30), a: 0.1 + 0.12 * r(), p: r() * 6.2832 });
    var pads = f.pads.map(function (p) { return { mitte: p.x, z: 0, b: p.b, x0: p.x - p.b / 2, x1: p.x + p.b / 2, y: 0 }; });
    function freiVonPads(x, z, halb) {
      return pads.every(function (p) { return Math.hypot(abst(x, p.mitte), abstZ(z, p.z)) > halb + p.b * 0.71 + 20; });
    }
    /* Hügel: form 0 Glocke, 1 Tafelberg mit steilen Flanken, 2 Vulkankegel mit Mulde im Gipfel */
    var huegel = (f.berge || []).map(function (b) { return { x: b.x, z: 0, R: b.r, h: b.h, form: 0 }; });
    var ruecken = [], duenen = false, xx, zz, n0;
    var mengeKrater = f.zufallsKrater * 4, kleinKrater = 0;
    if (f.frei) {
      if (wid === "mond") kleinKrater = 150;
      if (wid === "ceres") { mengeKrater = Math.round(mengeKrater * 1.5); kleinKrater = 100; }
      if (wid === "mars") {
        mengeKrater = 10; duenen = true;
        for (n0 = 0, k = 0; n0 < 8 && k < 200; k++) { xx = r() * W; zz = nahZ(50); if (freiVonPads(xx, zz, 60)) { huegel.push({ x: xx, z: zz, R: 26 + r() * 22, h: 14 + r() * 12, form: 1 }); n0++; } }
      }
      if (wid === "europa") {
        mengeKrater = 3;
        for (k = 0; k < 26; k++) {
          var wk = r() * Math.PI;
          ruecken.push({ x: r() * W, z: nahZ(60), c: Math.cos(wk), s: Math.sin(wk), l: 60 + r() * 200, h: 2 + r() * 4, h2: 0.7 + 0.5 * r() });
        }
        for (k = 0; k < 34; k++) deko.risse.push({ x: r() * W, t: 6 + r() * 30, s: r() * 2 - 1, f: r() });
      }
      if (wid === "io") {
        mengeKrater = 0;
        for (k = 0; k < 200 && !deko.vulkan; k++) { xx = r() * W; zz = (r() * 2 - 1) * 110; if (freiVonPads(xx, zz, 110)) { huegel.push({ x: xx, z: zz, R: 60, h: 34, form: 2 }); deko.vulkan = { x: xx, z: zz }; } }
        for (k = 0; k < 26; k++) { xx = r() * W; zz = nahZ(20); if (freiVonPads(xx, zz, 10)) deko.lava.push({ x: xx, z: zz, b: 8 + r() * 22 }); }
      }
      if (wid === "erde") {
        mengeKrater = 0;
        for (k = 0; k < 900; k++) { xx = r() * W; zz = k < 90 ? (r() * 2 - 1) * 12 : (r() * 2 - 1) * D / 2; if (freiVonPads(xx, zz, -14)) deko.baeume.push({ x: xx, z: zz, g: 3 + r() * 5, f: r() }); }
      }
    }
    var fest = (f.krater || []).length;
    var krater = (f.krater || []).map(function (c) { return { x: c.x, z: 0, r: c.r, t: c.t, geroell: c.geroell }; }), versuche = 0;
    while (krater.length < fest + mengeKrater + kleinKrater && versuche++ < 3000) {
      var klein = krater.length >= fest + mengeKrater;
      var kr = { x: r() * W, z: nahZ(35), r: klein ? 2 + r() * 5 : 9 + r() * 26 };
      kr.t = kr.r * (0.14 + 0.1 * r());
      var frei = freiVonPads(kr.x, kr.z, kr.r - 5) &&
        krater.every(function (c) { return Math.hypot(abst(kr.x, c.x), abstZ(kr.z, c.z)) > kr.r + c.r; });
      if (frei) krater.push(kr);
    }
    function wuerfel(ix, iz) {
      var t = Math.imul(ix * 374761393 + iz * 668265263 + saat * 2147483647, 1274126177);
      t = (t ^ (t >>> 13)) * 1103515245;
      return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
    }
    function rausch(x, z) {
      var u = x / 1.7, v = z / 1.7, ix = Math.floor(u), iz = Math.floor(v), fx = u - ix, fz = v - iz;
      return (wuerfel(ix, iz) * (1 - fx) + wuerfel(ix + 1, iz) * fx) * (1 - fz) + (wuerfel(ix, iz + 1) * (1 - fx) + wuerfel(ix + 1, iz + 1) * fx) * fz;
    }
    function ohnePads(x, z) {
      var s = 0, j, d, dx, dz, o;
      for (j = 0; j < wellen.length; j++) { o = wellen[j]; s += o.a * Math.sin(6.2832 * (o.kx * x / W + o.kz * z / D) + o.p); }
      if (duenen) s += 0.8 * Math.sin(6.2832 * (x + 0.35 * z) / 21 + 2.5 * Math.sin(6.2832 * x / 230));
      for (j = 0; j < huegel.length; j++) {
        o = huegel[j]; dx = abst(x, o.x); if (dx > 2.6 * o.R || dx < -2.6 * o.R) continue;
        dz = abstZ(z, o.z); d = Math.sqrt(dx * dx + dz * dz) / o.R; if (d > 2.6) continue;
        if (o.form === 1) { var t = klemme((1.15 - d) / 0.3, 0, 1); s += o.h * t * t * (3 - 2 * t); }
        else if (o.form === 2) s += o.h * (Math.max(0, 1 - d / 1.6) - 0.35 * Math.exp(-d * d / 0.02));
        else s += o.h * Math.exp(-d * d);
      }
      for (j = 0; j < ruecken.length; j++) {
        o = ruecken[j]; dx = abst(x, o.x); dz = abstZ(z, o.z);
        var la = dx * o.c + dz * o.s; if (la > o.l || la < -o.l) continue;
        var qu = -dx * o.s + dz * o.c; if (qu > 12 || qu < -12) continue;
        var aus = Math.min(1, (o.l - Math.abs(la)) / 15);
        s += aus * o.h * (Math.exp(-Math.pow((qu - 3) / 2.2, 2)) + o.h2 * Math.exp(-Math.pow((qu + 3) / 2.2, 2)));
      }
      for (j = 0; j < krater.length; j++) {
        o = krater[j]; dx = abst(x, o.x); if (dx > 1.8 * o.r || dx < -1.8 * o.r) continue;
        dz = abstZ(z, o.z); d = Math.sqrt(dx * dx + dz * dz); if (d > 1.8 * o.r) continue;
        if (d < o.r) s -= o.t * (1 - (d / o.r) * (d / o.r));
        s += 0.22 * o.t * Math.exp(-Math.pow((d - o.r) / (0.3 * o.r), 2));
        if (o.geroell && d < 0.9 * o.r) s += (rausch(x, z) - 0.5) * 3.4;
      }
      return s;
    }
    pads.forEach(function (p) {
      var q = p.b / 4;
      p.y = (ohnePads(p.mitte, 0) + ohnePads(p.mitte - q, 0) + ohnePads(p.mitte + q, 0) + ohnePads(p.mitte, -q) + ohnePads(p.mitte, q)) / 5;
    });
    var RAND = 14;
    function H(x, z) {
      var s = ohnePads(x, z);
      for (var j = 0; j < pads.length; j++) {
        var p = pads[j], d = Math.max(Math.abs(abst(x, p.mitte)) - p.b / 2, Math.abs(abstZ(z, p.z)) - p.b / 2, 0);
        if (d < RAND) { var t = d / RAND, sm = t * t * (3 - 2 * t); s = p.y * (1 - sm) + s * sm; }
      }
      return s;
    }
    var h = new Float32Array(W);
    for (i = 0; i < W; i++) h[i] = H(i, 0);
    function hoehe(x) {
      var u = ((x % W) + W) % W, i0 = Math.floor(u), i1 = i0 + 1 === W ? 0 : i0 + 1, t = u - i0;
      return h[i0] * (1 - t) + h[i1] * t;
    }
    var felsen = [], steine = [];
    krater.forEach(function (c) {
      if (!c.geroell) return;
      for (var q = 0; q < 260; q++) {
        var a = r() * 6.2832, d = Math.sqrt(r()) * 0.88 * c.r;
        felsen.push({ x: c.x + Math.cos(a) * d, z: q < 46 ? (r() - 0.5) * 6 : c.z + Math.sin(a) * d, g: 0.7 + 1.9 * r() * r(), f: r() });
      }
    });
    for (i = 0; i < 260; i++) steine.push({ x: r() * W, z: (r() - 0.5) * 8, g: 0.12 + 0.5 * r() * r(), f: r(), t: r() });
    if (wid === "ceres") krater.forEach(function (c) { if (c.r > 14 && r() < 0.6) deko.flecken.push({ x: c.x + (r() - 0.5) * c.r * 0.5, z: c.z + (r() - 0.5) * c.r * 0.5, b: 3 + r() * c.r * 0.35 }); });
    if (deko.vulkan) deko.vulkan.y = H(deko.vulkan.x, deko.vulkan.z);
    return { W: W, D: D, h: h, pads: pads, krater: krater, felsen: felsen, steine: steine, deko: deko, welt: wid, saat: saat,
             hoehe: hoehe, H: H, abst: abst, abstZ: abstZ };
  }

  /* Boden unter einem Punkt: in 3D die Formel, sonst das schnelle Profil der Linie z = 0 */
  function boden(L, gel, x, z) { return L.d3 ? gel.H(x, z) : gel.hoehe(x); }

  /* d3 = true: freies 3D, die Fähre startet seitlich versetzt und darf in jede Richtung fliegen */
  function neueFaehre(f, gel, welt, vorzeichen, d3, versatzZ) {
    var p = gel.pads[f.ziel || 0], st = f.start, vz = vorzeichen || 1;
    var dx = st.dx * vz, vx = st.vx * vz, hh = st.h;
    if (f.frei) { hh = welt.hoehe; vx = welt.tempo * vz; }
    if (st.steht) p = gel.pads[st.pad];
    var x = p.mitte + dx, z = d3 && !st.steht ? (versatzZ === undefined ? 45 : versatzZ) : 0;
    var L = { d3: !!d3, steht: !!st.steht, x: x, y: 0, z: z, vx: vx, vy: st.vy, vz: 0, w: 0, wr: 0, u: 0, ur: 0, treib: f.treib, voll: f.treib,
              stufe: welt.stufe, zeit: 0, brennt: false, ap: false };
    L.y = boden(L, gel, x, z) + hh + SP;
    return L;
  }
  function masse(L) { return LEER + L.treib; }

  /* ein Zeitschritt; S = { schub: true/false, dreh: -1 … 1 (Neigen in Flugrichtung x), dreh2: -1 … 1 (Neigen quer, nur 3D) } */
  function schritt(L, S, g, dt) {
    if (L.steht) {
      /* steht am Boden: hebt erst ab, wenn der Schub das Gewicht übersteigt */
      var k0 = (S.schub && L.treib > 0) ? SCHUB_MAX * L.stufe : 0;
      if (k0 / masse(L) > g) { L.steht = false; L.hebtAb = true; L.y += 0.05; }
      else { L.treib = Math.max(0, L.treib - k0 / V_AUS * dt); L.brennt = k0 > 0; L.zeit += dt; return; }
    }
    var nach = Math.min(1, dt * 9);
    L.wr += (klemme(S.dreh, -1, 1) * DREH - L.wr) * nach;
    L.w += L.wr * dt;
    if (L.d3) { L.ur += (klemme(S.dreh2 || 0, -1, 1) * DREH - L.ur) * nach; L.u += L.ur * dt; }
    var kraft = (S.schub && L.treib > 0) ? SCHUB_MAX * L.stufe : 0;
    var a = kraft / masse(L), cu = Math.cos(L.u);
    L.vx += a * Math.sin(L.w) * cu * dt;
    L.vy += (a * Math.cos(L.w) * cu - g) * dt;
    L.vz += a * Math.sin(L.u) * dt;
    L.x += L.vx * dt;
    L.y += L.vy * dt;
    L.z += L.vz * dt;
    L.treib = Math.max(0, L.treib - kraft / V_AUS * dt);
    L.brennt = kraft > 0;
    L.zeit += dt;
  }

  /* Punkt der Fähre in der Welt. Achsen der Fähre: e1 = (cos w, −sin w, 0), oben = (sin w cos u, cos w cos u, sin u), e3 = e1 × oben */
  function punkt(L, lx, ly, lz) {
    var c = Math.cos(L.w), s = Math.sin(L.w), cu = Math.cos(L.u), su = Math.sin(L.u);
    lz = lz || 0;
    return { x: L.x + lx * c + ly * s * cu - lz * s * su, y: L.y - lx * s + ly * c * cu - lz * c * su, z: L.z + ly * su + lz * cu };
  }

  /* Berührt die Fähre den Boden? Gibt null zurück oder das Urteil über die Landung. */
  function pruefeBoden(L, gel) {
    if (L.steht) return null;
    if (L.hebtAb) {
      /* gerade abgehoben: Die Füße sind noch am Boden, das zählt nicht als Aufsetzen */
      if (L.y - SP - boden(L, gel, L.x, L.z) > 1.5) L.hebtAb = false; else if (L.vy > -0.3) return null;
    }
    var fuesse = [punkt(L, -FUSS, -SP, 0), punkt(L, FUSS, -SP, 0)], dach = [punkt(L, -1.9, OBEN, 0), punkt(L, 1.9, OBEN, 0)];
    if (L.d3) { fuesse.push(punkt(L, 0, -SP, -FUSS), punkt(L, 0, -SP, FUSS)); dach.push(punkt(L, 0, OBEN, -1.9), punkt(L, 0, OBEN, 1.9)); }
    function unten(q) { return q.y <= boden(L, gel, q.x, q.z); }
    var fuss = fuesse.some(unten), koerper = dach.some(unten);
    if (!fuss && !koerper) return null;
    var hb = fuesse.map(function (q) { return boden(L, gel, q.x, q.z); });
    var gx = (hb[1] - hb[0]) / (fuesse[1].x - fuesse[0].x), gz = L.d3 ? (hb[3] - hb[2]) / (fuesse[3].z - fuesse[2].z) : 0;
    var U = { sink: -L.vy, seit: Math.hypot(L.vx, L.vz), neig: Math.acos(klemme(Math.cos(L.w) * Math.cos(L.u), -1, 1)) * 180 / Math.PI,
              hang: Math.atan(Math.hypot(gx, gz)) * 180 / Math.PI, pad: -1, ok: false, grund: "" };
    var schlimm = 1, namen = ["sink", "seit", "neig", "hang"];
    namen.forEach(function (n) { var v = U[n] / GRENZE[n]; if (v > schlimm) { schlimm = v; U.grund = n; } });
    if (koerper && !U.grund) U.grund = "neig";
    U.ok = !U.grund;
    gel.pads.forEach(function (p, i) {
      var drin = fuesse.every(function (q) {
        return gel.abst(q.x, p.x0) >= -0.6 && gel.abst(q.x, p.x1) <= 0.6 && (!L.d3 || Math.abs(gel.abstZ(q.z, p.z)) <= p.b / 2 + 0.6);
      });
      if (drin) U.pad = i;
    });
    U.sterne = !U.ok ? 0 : (U.sink <= 1 && U.seit <= 0.5) ? 3 : (U.sink <= 2 && U.seit <= 1) ? 2 : 1;
    if (U.ok) {
      L.w = -Math.atan(gx); L.u = -Math.atan(gz); L.wr = 0; L.ur = 0;
      L.y = hb.reduce(function (a, b) { return a + b; }, 0) / hb.length + SP; L.vx = 0; L.vy = 0; L.vz = 0; L.brennt = false;
    }
    return U;
  }

  /* ----- Autopilot: fliegt zum Landeplatz pad und setzt dort auf ----- */
  function steuere(L, gel, pad, g) {
    var aSchub = SCHUB_MAX * L.stufe / masse(L), aNetto = aSchub - g;
    if (aNetto <= 0) return { schub: true, dreh: klemme(-L.w * 5, -1, 1), dreh2: klemme(-L.u * 5, -1, 1) };
    var k = Math.min(1, aNetto / 2), wurzel = Math.sqrt(k);
    var ex = gel.abst(pad.mitte, L.x), ez = L.d3 ? gel.abstZ(pad.z, L.z) : 0, weit = Math.hypot(ex, ez), hPad = L.y - SP - pad.y;
    var hmax = -1e9, t, x;
    if (L.d3) {
      for (t = 0; t <= 4; t += 0.5) {
        var px = L.x + L.vx * t, pz = L.z + L.vz * t;
        hmax = Math.max(hmax, gel.H(px, pz), gel.H(px + 11, pz), gel.H(px - 11, pz), gel.H(px, pz + 11), gel.H(px, pz - 11));
      }
    } else {
      var von = L.x + Math.min(0, L.vx * 4) - 12, bis = L.x + Math.max(0, L.vx * 4) + 12;
      for (x = von; x <= bis; x += 3) hmax = Math.max(hmax, gel.hoehe(x));
    }
    var hFrei = L.y - SP - hmax, tempo = Math.hypot(L.vx, L.vz), eng = pad.b / 2 - FUSS - 1.5;
    var ueberPad = Math.abs(ex) < eng && Math.abs(ez) < eng && tempo < 1.0;
    var aSeit = g * 0.42;
    var vSoll = Math.min(16, Math.sqrt(2 * 0.55 * aSeit * weit), weit * 0.3);
    var vxSoll = weit > 1e-6 ? ex / weit * vSoll : 0, vzSoll = weit > 1e-6 ? ez / weit * vSoll : 0;
    var wMax = ueberPad ? (hPad < 4 ? 0.05 : 0.1) : 0.42;
    if (!ueberPad && L.y - SP - boden(L, gel, L.x, L.z) < 7) wMax = 0.05;   // dicht über dem Boden nicht neigen
    if (L.d3) wMax *= 0.8;
    var wSoll = klemme(Math.atan((vxSoll - L.vx) * 1.3 / g), -wMax, wMax);
    var uSoll = klemme(Math.atan((vzSoll - L.vz) * 1.3 / g), -wMax, wMax);
    var vySoll;
    if (ueberPad) vySoll = -Math.min(8 * wurzel, 0.7 + 0.16 * k * Math.max(0, hPad));
    else {
      var hSoll = 20 + Math.min(45, weit * 0.15);
      vySoll = klemme((hSoll - hFrei) * 0.35 * k, -9 * wurzel, 3);
    }
    var schub = L.ap ? L.vy < vySoll + 0.12 : L.vy < vySoll - 0.12;
    L.ap = schub;
    return { schub: schub, dreh: klemme((wSoll - L.w) * 5, -1, 1), dreh2: L.d3 ? klemme((uSoll - L.u) * 5, -1, 1) : 0 };
  }

  /* ganzen Flug ohne Bild rechnen (für Tests): gibt Urteil und Verbrauch zurück */
  function probeflug(flugId, weltId, saat, vz, d3, versatzZ) {
    var f = FLUEGE.filter(function (x) { return x.id === flugId; })[0], welt = WELTEN[weltId || "mond"];
    var gel = baueGelaende(f, saat || 1, f.frei ? welt.id : "mond"), L = neueFaehre(f, gel, welt, vz || 1, d3, versatzZ), pad = gel.pads[f.ziel || 0], U = null;
    while (!U && L.zeit < 600) { schritt(L, steuere(L, gel, pad, welt.g), welt.g, DT); U = pruefeBoden(L, gel); }
    return { urteil: U, zeit: L.zeit, verbraucht: L.voll - L.treib, rest: L.treib };
  }

  /* Rauschen, das sich nach px und pz Gitterzellen wiederholt (Wertrauschen, weich überblendet) */
  function wertRauschen(u, v, px, pz, saat) {
    var i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j;
    a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    function z(x, y) {
      x = ((x % px) + px) % px; y = ((y % pz) + pz) % pz;
      var n = Math.sin(x * 127.1 + y * 311.7 + saat * 74.7) * 43758.5453;
      return n - Math.floor(n);
    }
    return (z(i, j) * (1 - a) + z(i + 1, j) * a) * (1 - b) + (z(i, j + 1) * (1 - a) + z(i + 1, j + 1) * a) * b;
  }
  function wolken(u, v, px, pz, saat, stufen) {
    var sum = 0, amp = 0.5, norm = 0;
    for (var k = 0; k < stufen; k++) { sum += amp * wertRauschen(u * px, v * pz, px, pz, saat + k * 13); norm += amp; amp *= 0.5; px *= 2; pz *= 2; }
    return sum / norm;
  }
  /* Feines Relief des Bodens (kleine Krater, Steinchen, Rippel, Risse) als Höhenfeld h und Helligkeit ton,
     N mal N Punkte, nahtlos kachelbar, einmal je Welt gerechnet. 3D macht daraus Bodenbild und Normalenkarte,
     die Seitenansicht ein fertig beleuchtetes Bodenbild. */
  var felder = {};
  function bodenFeld(wid, N) {
    if (felder[wid + N]) return felder[wid + N];
    var h = new Float32Array(N * N), ton = new Float32Array(N * N), r = zufall(77 + wid.length * 31 + wid.charCodeAt(0)), x, y, k, n;
    var art = {
      mond:   { krater: 36, steinchen: 380, rau: 1.0, poren: 300 },
      ceres:  { krater: 48, steinchen: 240, rau: 0.9, poren: 380 },
      mars:   { krater: 9,  steinchen: 620, rau: 0.8, rippel: 1, poren: 60 },
      io:     { krater: 5,  steinchen: 120, rau: 0.7, poren: 90 },
      europa: { krater: 3,  steinchen: 40,  rau: 0.35, risse: 1 },
      erde:   { krater: 0,  steinchen: 60,  rau: 1.3 }
    }[wid] || { krater: 40, steinchen: 200, rau: 1 };
    var mass = N / 512;
    for (n = 0, y = 0; y < N; y++) for (x = 0; x < N; x++, n++) {
      var u = x / N, v = y / N, w = wolken(u, v, 4, 4, 3, 6);
      h[n] = (w - 0.5) * 9 * art.rau * mass;
      ton[n] = 0.8 + 0.22 * (wolken(u, v, 3, 3, 9, 5) - 0.5) + 0.1 * (wertRauschen(u * 128, v * 128, 128, 128, 5) - 0.5);
      if (art.rippel) {
        var welle = Math.sin(6.2832 * (7 * u + 2 * v) + 5 * wolken(u, v, 3, 3, 21, 3));
        h[n] += 1.6 * mass * welle; ton[n] += 0.03 * welle;
      }
      if (art.risse) {
        for (k = 0; k < 5; k++) {
          var ph = 6.2832 * ((k % 2 ? 1 : -1) * (1 + (k >> 1)) * u + (k + 1) * v) + k * 1.7 + 3 * wolken(u, v, 2, 2, 40 + k, 2);
          var sn = Math.abs(Math.sin(ph / 2)), breit = 0.012 + 0.006 * k;
          if (sn < breit * 3) {
            var q = sn / breit;
            h[n] += mass * (q < 1 ? -3.5 * (1 - q * q) : 1.4 * Math.max(0, 1 - Math.abs(q - 1.6) / 1.2));
            if (q < 1.3) ton[n] -= 0.3 * (1 - q / 1.3);
          }
        }
      }
    }
    function stempel(cx, cy, rad, fn) {
      var a0 = Math.floor(cx - rad), a1 = Math.ceil(cx + rad), b0 = Math.floor(cy - rad), b1 = Math.ceil(cy + rad);
      for (var b = b0; b <= b1; b++) for (var a = a0; a <= a1; a++) {
        var d = Math.hypot(a - cx, b - cy) / rad; if (d >= 1) continue;
        fn(((b % N) + N) % N * N + ((a % N) + N) % N, d);
      }
    }
    for (k = 0; k < art.krater; k++) {
      (function () {
        var rad = (3 + 22 * Math.pow(r(), 3)) * mass   /* 0,3 bis 2,7 m: nur Kleinkram, die großen Krater stecken im Gelände selbst */, tief = rad * (0.28 + 0.2 * r()), frisch = r();
        stempel(r() * N, r() * N, rad * 1.7, function (m, d) {
          var e = d * 1.7;   // 1 = Kraterrand
          if (e < 1) { h[m] -= tief * (1 - e * e) - tief * 0.22 * e * e; ton[m] -= 0.07 * (1 - e); }
          else { var wall = Math.pow((1.7 - e) / 0.7, 2); h[m] += tief * 0.22 * wall; ton[m] += 0.1 * frisch * wall; }
        });
      })();
    }
    /* ganz kleine Einschläge, dicht gestreut */
    for (k = 0; k < (art.poren || 0); k++) {
      (function () {
        var rad = (1.2 + 2.2 * r()) * mass, tief = rad * 0.45;
        stempel(r() * N, r() * N, rad * 1.5, function (m, d) {
          var e = d * 1.5;
          if (e < 1) { h[m] -= tief * (1 - e * e); ton[m] -= 0.04 * (1 - e); } else h[m] += tief * 0.25 * (1.5 - e) * 2;
        });
      })();
    }
    for (k = 0; k < art.steinchen; k++) {
      (function () {
        var rad = (1.3 + 3.6 * r() * r()) * mass, hoch = rad * (0.7 + 0.6 * r()), hellig = (r() - 0.6) * 0.16;
        stempel(r() * N, r() * N, rad, function (m, d) { h[m] += hoch * Math.sqrt(1 - d * d); ton[m] += hellig * (1 - d); });
      })();
    }
    return (felder[wid + N] = { h: h, ton: ton, art: art, N: N });
  }

  /* Erde und Jupiter als Farbe je Punkt der Kugelkarte (u = Länge, v = Breite, beide 0 bis 1), aus Rauschen:
     Kontinente, Wüsten, Eiskappen, Wolken; verwirbelte Bänder mit dem Großen Roten Fleck. Für 2D und 3D. */
  function mischeF(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function erdFarbe(u, v) {
    var land = wolken(u, v, 4, 2, 3, 6) + 0.1 * Math.sin(v * 3.1416) - 0.05, breit = Math.abs(v - 0.5) * 2;
    var meer = mischeF([6, 24, 70], [24, 84, 150], (land - 0.2) * 3), c = meer;
    if (land > 0.53) {
      var gruen = mischeF([38, 92, 46], [120, 116, 74], (land - 0.53) * 6);
      if (breit < 0.42 && breit > 0.2) gruen = mischeF(gruen, [186, 160, 108], 0.55);
      c = mischeF(meer, gruen, (land - 0.53) * 40);
    }
    if (breit > 0.84) c = mischeF(c, [240, 246, 252], (breit - 0.84) * 12);
    var wolke = wolken(u, v, 8, 4, 29, 5) * 0.75 + wolken(u, v + 0.03 * Math.sin(u * 25), 3, 6, 41, 3) * 0.4;
    return mischeF(c, [255, 255, 255], (wolke - 0.58) * 5);
  }
  function jupiterFarbe(u, v, f1, f2, f3, fleckF) {
    var wirbel = wolken(u, v, 6, 3, 11, 5) - 0.5, breite = v + wirbel * 0.05 * (0.4 + Math.abs(Math.sin(v * 28)));
    var band = Math.sin(breite * 38) * 0.55 + Math.sin(breite * 17 + 1) * 0.45, fein = wolken(u, breite, 16, 60, 5, 3) - 0.5;
    var c = band > 0 ? mischeF(f2, f1, band * 1.4) : mischeF(f2, f3, -band * 1.4);
    c = mischeF(c, [255, 250, 235], fein * 0.5);
    var fx = (u - 0.49) / 0.055, fy = (v - 0.63) / 0.05, fleck = fx * fx + fy * fy;
    if (fleck < 1) c = mischeF(c, fleckF, (1 - fleck) * 1.6);
    var pol = Math.abs(v - 0.5) * 2; if (pol > 0.75) c = mischeF(c, f3, (pol - 0.75) * 2.4);
    return c;
  }

  global.LandePhysik = { G0: G0, V_AUS: V_AUS, SCHUB_MAX: SCHUB_MAX, LEER: LEER, DREH: DREH, FUSS: FUSS, SP: SP, OBEN: OBEN, GRENZE: GRENZE, DT: DT,
    WELTEN: WELTEN, FLUEGE: FLUEGE, zufall: zufall, klemme: klemme, baueGelaende: baueGelaende, neueFaehre: neueFaehre, masse: masse,
    schritt: schritt, punkt: punkt, boden: boden, pruefeBoden: pruefeBoden, steuere: steuere, probeflug: probeflug, wolken: wolken, bodenFeld: bodenFeld, erdFarbe: erdFarbe, jupiterFarbe: jupiterFarbe };
  if (typeof document === "undefined") return;

  /* =======================================================================
     Bild und Bedienung
     ======================================================================= */
  var VOLL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var SAATEN = { erste: 11, seite: 23, apollo: 5, punkt: 31, tropfen: 8, schlucht: 17, berg: 29 };
  var WELT_FOLGE = ["mond", "mars", "europa", "io", "ceres", "erde"];

  function baue(buehne) {
    var T = global.Tisch.baue(buehne);
    if (!T) return;
    var el = global.Seite.el, ctx = T.ctx, zahl = T.zahl;
    var F = {};
    ["text", "text-schwach", "labor", "leiste", "labor-flaeche", "gefahr", "sichtbar", "kupfer", "himmel-all",
     "lande-gold", "lande-kabine", "lande-dunkel", "lande-flamme", "lande-erdblau",
     "lande-mond-hell", "lande-mond-dunkel", "lande-mars-hell", "lande-mars-dunkel",
     "lande-ceres-hell", "lande-ceres-dunkel", "lande-erde-hell", "lande-erde-dunkel",
     "lande-europa-hell", "lande-europa-dunkel", "lande-io-hell", "lande-io-dunkel",
     "lande-eisriss", "lande-lava", "lande-gras", "lande-baum", "lande-dunst",
     "lande-jupiter-1", "lande-jupiter-2", "lande-jupiter-3", "lande-himmel-oben", "lande-himmel-unten"].forEach(function (n) { F[n] = T.farbe(n); });
    var rahmen = T.rahmen;
    rahmen.classList.add("lande-rahmen");
    var finger = !!(global.matchMedia && matchMedia("(hover: none) and (pointer: coarse)").matches);
    if (finger) rahmen.classList.add("lande-finger");

    /* ----- Zustand ----- */
    var Z = { flug: 0, welt: "mond", phase: "bereit", auto: false, pfeil: true, ton: false, saat: 1, vz: 1, ansicht: "seite", kamera: "hinten" };
    var gel, L, urteil = null, S = { schub: false, dreh: 0, dreh2: 0 };
    var taste = { schub: false, links: false, rechts: false, vor: false, zurueck: false };
    var knueppel = { x: 0, y: 0 };
    /* 3D-Bild (js/universum/mondlandung-3d.js): wird erst gebaut, wenn eine 3D-Ansicht gewählt ist */
    var R3 = null, kann3d = !!(global.Lande3D && global.THREE);
    function hole3d() {
      if (!R3 && kann3d) {
        try { R3 = global.Lande3D.baue(T.canvas.parentNode, F, { handy: finger || T.b < 560 }); } catch (e) { R3 = null; }
        if (!R3) kann3d = false; else R3.groesse(T.b, T.h);
      }
      return R3;
    }
    function in3d() { return Z.ansicht !== "seite" && !!R3; }
    function frei3d() { return Z.ansicht === "frei" && !!R3; }
    function grundHoehe(x, z) { return z ? gel.H(x, z) : gel.hoehe(x); }
    var kam = { x: 0, y: 0, ms: 3, boden: 0, grund: 0.84 };
    var teilchen = [], truemmer = [], fontaene = [], flagge = 0, blitz = 0, endeZeit = 0;
    var sterneHimmel = [], rz = zufall(77);
    for (var i = 0; i < 170; i++) sterneHimmel.push({ x: rz(), y: rz() * 0.9, g: 0.5 + rz() * 1.1, a: 0.35 + rz() * 0.65 });
    var bestwerte = {};
    try { bestwerte = JSON.parse(localStorage.getItem("mondlandung") || "{}") || {}; } catch (e) { bestwerte = {}; }

    function flug() { return FLUEGE[Z.flug]; }
    function welt() { return WELTEN[flug().frei ? Z.welt : "mond"]; }
    function ziel() { return gel.pads[flug().ziel || 0]; }

    /* ----- Tafeln unter dem Bild ----- */
    var tafelAnsicht = T.tafel("Ansicht");
    var ANSICHTEN = [{ id: "seite", name: "Von der Seite" }, { id: "einfach", name: "3D" }, { id: "frei", name: "3D frei" }];
    var ansichtWahl = T.wahl(tafelAnsicht, ANSICHTEN, function (id) { setzeAnsicht(id); });
    var ansichtSatz = el("p", "tisch-klein", "");
    tafelAnsicht.append(ansichtSatz);
    var knopfKamera = T.knopf(tafelAnsicht, "Kamera: von hinten", function () { wechsleKamera(); });
    var knopfBlick = T.knopf(tafelAnsicht, "Blick zurückstellen", function () { blickZurueck(); });
    var tafelFluege = T.tafel("Flüge", "tisch-breit");
    var flugWahl = T.wahl(tafelFluege, FLUEGE.map(function (f) { return { id: f.id, name: f.name }; }), function (id) {
      waehleFlug(FLUEGE.map(function (f) { return f.id; }).indexOf(id));
    });
    var reihe = el("div", "tisch-reihe");
    tafelFluege.append(reihe);
    var knopfNeu = T.knopf(reihe, "Neu starten", function () { Z.auto = false; neu(); });
    var knopfAuto = T.knopf(reihe, "Vormachen lassen", function () { Z.auto = true; neu(); los(); });

    var tafelWelt = T.tafel("Welt und Triebwerk");
    var weltWahl = T.wahl(tafelWelt, WELT_FOLGE.map(function (id) { return { id: id, name: WELTEN[id].name }; }), function (id) {
      Z.welt = id; Z.auto = false;
      if (!flug().frei) waehleFlug(FLUEGE.length - 1); else neu();
    });
    var weltSatz = el("p", "tisch-klein", "");
    tafelWelt.append(weltSatz);
    var stufeRegel = T.regel(tafelWelt, "Schubstufe", 10, 100, 5, 60, function (v) { return v + " %"; }, function (v) { L.stufe = v / 100; });

    var tafelHilfe = T.tafel("Steuerung", "tisch-schmal");
    var hilfe = el("ul", "lande-hilfe");
    function zeigeHilfe() {
      hilfe.innerHTML = Z.ansicht === "frei"
        ? '<li class="nur-maus"><kbd>Leertaste</kbd> Schub</li>' +
          '<li class="nur-maus"><kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> neigen, loslassen richtet auf</li>' +
          '<li class="nur-maus"><kbd>C</kbd> Kamera, <kbd>R</kbd> neu starten, <kbd>F</kbd> Vollbild</li>' +
          '<li class="nur-finger">Rechts im Bild: Schub halten</li>' +
          '<li class="nur-finger">Links im Bild: Knüppel zum Neigen</li>'
        : '<li class="nur-maus"><kbd>Leertaste</kbd> oder <kbd>↑</kbd> Schub</li>' +
          '<li class="nur-maus"><kbd>←</kbd> <kbd>→</kbd> neigen</li>' +
          '<li class="nur-maus"><kbd>R</kbd> neu starten, <kbd>F</kbd> Vollbild</li>' +
          '<li class="nur-finger">Rechts im Bild: Schub halten</li>' +
          '<li class="nur-finger">Links im Bild: neigen</li>';
    }
    tafelHilfe.append(hilfe);
    T.schalter(tafelHilfe, "Pfeil für die Geschwindigkeit", true, function (an) { Z.pfeil = an; });
    T.schalter(tafelHilfe, "Ton", false, function (an) { Z.ton = an; if (an) tonStart(); else tonAus(); });

    /* ----- Telemetrie-HUD unten im Bild (js/universum/mondlandung-hud.js, HTML + SVG) -----
       Hier werden nur die Werte gereicht; updateLanderHud ist die Aufruf-Form, die sich der Betreiber gewünscht hat. */
    var hud = global.LandeHud ? global.LandeHud.baue(buehne) : null;
    if (hud) rahmen.classList.add("lande-mit-hud");
    var zeileEl = buehne.querySelector(".tisch-zeile");
    function zeigeHud() {
      if (!hud) return;
      var h = Math.max(0, L.y - SP - grundHoehe(L.x, L.z)), vy = L.vy, GRAD = 180 / Math.PI;
      if (Z.phase === "gelandet") { h = 0; vy = 0; }
      global.updateLanderHud({
        altitude: h,
        verticalSpeed: vy,
        lateralSpeed: Math.hypot(L.vx, L.vz),
        tiltDeg: Math.acos(Math.cos(L.w) * Math.cos(L.u)) * GRAD,
        fuelSeconds: L.treib / (SCHUB_MAX * L.stufe / V_AUS),
        fuelPercent: L.treib / L.voll * 100,
        autopilotActive: Z.auto,
        braking: L.brennt && Z.phase === "flug",
        /* Horizontkugel: von der Seite und in „3D“ kippt sie mit der Neigung, in „3D frei“ rollt und nickt sie */
        rollDeg: (L.d3 ? L.u : L.w) * GRAD, pitchDeg: L.d3 ? L.w * GRAD : 0,
        /* Radar: in „3D frei“ ist vorn oben, sonst ist rechts rechts */
        driftX: L.d3 ? L.vz : L.vx, driftY: L.d3 ? L.vx : 0,
        throttlePercent: L.stufe * 100,
        title: flug().name,
        hint: Z.auto || Z.phase !== "flug" ? "" : (zeileEl ? zeileEl.textContent : "")
      });
    }

    /* ----- Karte im Bild: Start und Ergebnis ----- */
    var karte = el("div", "lande-karte");
    var kTitel = el("p", "lande-karte-titel"), kText = el("p", "lande-karte-text"), kKlein = el("p", "lande-karte-klein");
    var kKnoepfe = el("div", "lande-karte-knoepfe");
    karte.append(kTitel, kText, kKlein, kKnoepfe);
    karte.setAttribute("aria-live", "polite");
    buehne.append(karte);
    function karteZeigen(titel, text, klein, knoepfe, art) {
      kTitel.textContent = titel; kText.textContent = text; kKlein.textContent = klein || "";
      kKlein.hidden = !klein;
      kKnoepfe.textContent = "";
      knoepfe.forEach(function (k, i) {
        var b = el("button", "uni-wahl-knopf" + (i === 0 ? " lande-haupt" : ""), k[0]);
        b.type = "button";
        b.addEventListener("click", k[1]);
        kKnoepfe.append(b);
      });
      karte.className = "lande-karte" + (art ? " " + art : "");
      karte.hidden = false;
      rahmen.classList.add("lande-karte-offen");
    }
    function karteWeg() { karte.hidden = true; rahmen.classList.remove("lande-karte-offen"); }

    /* ----- Knöpfe im Bild für den Finger ----- */
    var tasten = el("div", "lande-tasten");
    function halteKnopf(klasse, text, name, feld) {
      var b = el("button", "lande-taste " + klasse, text);
      b.type = "button"; b.setAttribute("aria-label", name);
      function an(ev) { ev.preventDefault(); taste[feld] = true; b.classList.add("an"); try { b.setPointerCapture(ev.pointerId); } catch (e) {} if (Z.phase === "bereit") los(); }
      function aus() { taste[feld] = false; b.classList.remove("an"); }
      b.addEventListener("pointerdown", an);
      b.addEventListener("pointerup", aus);
      b.addEventListener("pointercancel", aus);
      b.addEventListener("lostpointercapture", aus);
      b.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
      /* iPhone: ohne das markiert langes Drücken Text und zeigt „Kopieren, Nachschlagen“ */
      b.addEventListener("touchstart", function (ev) { ev.preventDefault(); }, { passive: false });
      b.addEventListener("selectstart", function (ev) { ev.preventDefault(); });
      return b;
    }
    var gruppeLinks = el("div", "lande-tasten-links");
    var knopfL = halteKnopf("lande-dreh", "", "Nach links neigen", "links"), knopfR = halteKnopf("lande-dreh", "", "Nach rechts neigen", "rechts");
    /* gerade Pfeile (Wunsch 2026-12-31), als Zeichnung, damit das iPhone kein Emoji daraus macht */
    knopfL.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11.5 5.5 5 12l6.5 6.5"/></svg>';
    knopfR.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M12.5 5.5 19 12l-6.5 6.5"/></svg>';
    gruppeLinks.append(knopfL, knopfR);
    /* Knüppel für „3D frei“: Finger auflegen und ziehen, die Fähre neigt sich dorthin */
    var stock = el("div", "lande-knueppel"), stockKnauf = el("span", "lande-knueppel-knauf");
    stock.append(stockKnauf);
    stock.setAttribute("role", "img"); stock.setAttribute("aria-label", "Knüppel zum Neigen");
    function stockSetze(ev) {
      var r = stock.getBoundingClientRect(), hx = (ev.clientX - r.left - r.width / 2) / (r.width / 2), hy = (ev.clientY - r.top - r.height / 2) / (r.height / 2);
      var lang = Math.hypot(hx, hy); if (lang > 1) { hx /= lang; hy /= lang; }
      knueppel.x = hx; knueppel.y = -hy;
      stockKnauf.style.transform = "translate(" + (hx * 50).toFixed(0) + "%, " + (hy * 50).toFixed(0) + "%)";
    }
    function stockLos() { knueppel.x = knueppel.y = 0; stockKnauf.style.transform = ""; stock.classList.remove("an"); }
    stock.addEventListener("pointerdown", function (ev) {
      ev.preventDefault(); stock.classList.add("an"); try { stock.setPointerCapture(ev.pointerId); } catch (e) {}
      stockSetze(ev); if (Z.phase === "bereit") los();
    });
    stock.addEventListener("pointermove", function (ev) { if (stock.classList.contains("an")) stockSetze(ev); });
    stock.addEventListener("pointerup", stockLos);
    stock.addEventListener("pointercancel", stockLos);
    stock.addEventListener("lostpointercapture", stockLos);
    stock.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
    stock.addEventListener("touchstart", function (ev) { ev.preventDefault(); }, { passive: false });
    buehne.addEventListener("selectstart", function (ev) { ev.preventDefault(); });
    gruppeLinks.append(stock);
    tasten.append(gruppeLinks, halteKnopf("lande-schub", "Schub", "Schub", "schub"));
    buehne.append(tasten);
    /* Wegweiser der 3D-Ansichten: Pfeil und Entfernung zum Landeplatz */
    var weiser = el("div", "lande-weiser"), weiserPfeil = el("span", "lande-weiser-pfeil", "➤"), weiserText = el("span", "", "");
    weiser.append(weiserPfeil, weiserText); weiser.hidden = true;
    buehne.append(weiser);
    function zeigeWeiser() {
      var p = gel && ziel();
      if (!in3d() || Z.phase !== "flug" || !Z.pfeil || !p) { weiser.hidden = true; return; }
      if (flug().frei) {
        /* Freiflug: der nächste der Plätze */
        gel.pads.forEach(function (q) { if (Math.abs(gel.abst(q.mitte, L.x)) < Math.abs(gel.abst(p.mitte, L.x))) p = q; });
      }
      var ex = gel.abst(p.mitte, L.x), ez = L.d3 ? gel.abstZ(p.z, L.z) : 0, weit = Math.hypot(ex, ez);
      if (weit < p.b / 2 - FUSS) { weiser.hidden = true; return; }
      weiser.hidden = false;
      /* „frei“: vorn ist im Bild oben. Sonst: rechts ist rechts. */
      var winkel = Z.ansicht === "frei" ? Math.atan2(ez, ex) - (Z.kamera === "oben" ? 0 : blick.dreh) : (ex > 0 ? Math.PI / 2 : -Math.PI / 2);
      weiserPfeil.style.transform = "rotate(" + (winkel * 180 / Math.PI - 90).toFixed(0) + "deg)";
      weiserText.textContent = "Landeplatz " + zahl(weit, 0) + " m";
    }
    global.addEventListener("pointerdown", function (ev) {
      if (ev.pointerType === "touch") { finger = true; rahmen.classList.add("lande-finger"); }
    }, { passive: true });

    /* ----- Ton: Rauschen als Triebwerk, erst nach dem Schalter ----- */
    var ton = null;
    function tonStart() {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!ton) {
        var ac = new AC(), n = ac.sampleRate * 2, puffer = ac.createBuffer(1, n, ac.sampleRate), d = puffer.getChannelData(0), letzt = 0;
        for (var j = 0; j < n; j++) { letzt = (letzt + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[j] = letzt * 3.5; }
        var q = ac.createBufferSource(); q.buffer = puffer; q.loop = true;
        var filter = ac.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 260;
        var laut = ac.createGain(); laut.gain.value = 0;
        q.connect(filter); filter.connect(laut); laut.connect(ac.destination); q.start();
        ton = { ac: ac, laut: laut, filter: filter };
      }
      if (ton.ac.state === "suspended") ton.ac.resume();
    }
    function tonAus() { if (ton) ton.laut.gain.setTargetAtTime(0, ton.ac.currentTime, 0.05); }
    function tonSetze(staerke, hell) {
      if (!ton || !Z.ton) return;
      ton.laut.gain.setTargetAtTime(staerke, ton.ac.currentTime, 0.06);
      ton.filter.frequency.setTargetAtTime(hell, ton.ac.currentTime, 0.1);
    }

    /* ----- Ansicht: von der Seite, 3D (Flug wie von der Seite) oder 3D frei (Flug in alle Richtungen) ----- */
    function zeigeAnsicht() {
      var a = Z.ansicht;
      ansichtWahl.setze(a);
      rahmen.classList.toggle("lande-3d", in3d());
      rahmen.classList.toggle("lande-frei", a === "frei");
      knopfKamera.hidden = a !== "frei";
      knopfKamera.textContent = Z.kamera === "oben" ? "Kamera: von oben" : "Kamera: von hinten";
      knopfBlick.hidden = !in3d(); blickGrenzen();
      ansichtSatz.textContent = !kann3d ? "3D geht auf diesem Gerät nicht. Die Seitenansicht läuft überall."
        : finger ? "„3D frei“ ist eher etwas für PC oder Laptop. Am Handy fliegt es sich in „3D“ leichter. Mit einem Finger am Bild drehst du die Kamera, mit zwei Fingern zoomst du."
        : a === "frei" ? "Du fliegst in alle Richtungen. Zieh am Bild, um die Kamera zu drehen, mit dem Mausrad zoomst du."
        : a === "einfach" ? "Das Bild ist räumlich, geflogen wird nach links und rechts. Zieh am Bild, um die Kamera zu drehen."
        : "Die schlichte Ansicht. Sie läuft auch auf alten Geräten flüssig.";
      zeigeHilfe();
    }
    function setzeAnsicht(a) {
      if (a !== "seite" && !hole3d()) a = "seite";
      Z.ansicht = a; Z.auto = false;
      try { localStorage.setItem("mondlandung-ansicht", a); } catch (e) {}
      zeigeAnsicht();
      neu();
    }
    /* ----- Kamera drehen (beide 3D-Ansichten): Bild ziehen dreht und kippt, Mausrad oder zwei Finger zoomen,
       Doppelklick stellt zurück. In „3D“ nur begrenzt, damit links und rechts nicht die Seiten tauschen. ----- */
    var blick = { dreh: 0, hoch: 0, zoom: 1, hand: false }, zeiger = {}, spanne = 0;
    function blickGrenzen() {
      if (Z.ansicht !== "frei") blick.dreh = klemme(blick.dreh, -1.25, 1.25);
      blick.hoch = klemme(blick.hoch, -0.4, 1.0); blick.zoom = klemme(blick.zoom, 0.45, 2.6);
    }
    function blickZurueck() { blick.dreh = 0; blick.hoch = 0; blick.zoom = 1; blick.hand = false; }
    function aufBild(ev) { return in3d() && ev.target && ev.target.tagName === "CANVAS"; }
    buehne.addEventListener("pointerdown", function (ev) {
      if (!aufBild(ev)) return;
      zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      try { ev.target.setPointerCapture(ev.pointerId); } catch (e) {}
      var ids = Object.keys(zeiger);
      if (ids.length === 2) spanne = Math.hypot(zeiger[ids[0]].x - zeiger[ids[1]].x, zeiger[ids[0]].y - zeiger[ids[1]].y);
    });
    buehne.addEventListener("pointermove", function (ev) {
      var z = zeiger[ev.pointerId]; if (!z) return;
      var ids = Object.keys(zeiger), ddx = ev.clientX - z.x, ddy = ev.clientY - z.y;
      z.x = ev.clientX; z.y = ev.clientY;
      if (ids.length >= 2) {
        var neuSpanne = Math.hypot(zeiger[ids[0]].x - zeiger[ids[1]].x, zeiger[ids[0]].y - zeiger[ids[1]].y);
        if (spanne > 10 && neuSpanne > 10) blick.zoom *= spanne / neuSpanne;
        spanne = neuSpanne;
      } else { blick.dreh -= ddx * 0.0065; blick.hoch += ddy * 0.0045; }
      blick.hand = true; blickGrenzen();
    });
    function zeigerWeg(ev) { delete zeiger[ev.pointerId]; spanne = 0; }
    buehne.addEventListener("pointerup", zeigerWeg);
    buehne.addEventListener("pointercancel", zeigerWeg);
    buehne.addEventListener("wheel", function (ev) {
      if (!aufBild(ev)) return;
      ev.preventDefault(); blick.zoom *= Math.exp(ev.deltaY * 0.0012); blick.hand = true; blickGrenzen();
    }, { passive: false });
    buehne.addEventListener("dblclick", function (ev) { if (aufBild(ev)) blickZurueck(); });
    function wechsleKamera() {
      Z.kamera = Z.kamera === "oben" ? "hinten" : "oben";
      zeigeAnsicht();
    }

    /* ----- Ablauf ----- */
    function waehleFlug(nr) {
      Z.flug = klemme(nr, 0, FLUEGE.length - 1); Z.auto = false;
      neu();
    }
    function neu() {
      var f = flug();
      Z.saat = f.frei ? Math.floor(Math.random() * 1e6) + 1 : SAATEN[f.id];
      Z.vz = f.frei && Math.random() < 0.5 ? -1 : 1;
      gel = baueGelaende(f, Z.saat, welt().id);
      fontaene.length = 0;
      /* 3D frei: Start seitlich versetzt, außer wo der Platz genau unter der Fähre liegen soll */
      L = neueFaehre(f, gel, welt(), Z.vz, Z.ansicht === "frei", f.id === "erste" || f.id === "tropfen" ? 0 : undefined);
      if (in3d()) R3.setzeGelaende(gel, welt().id, (muster(welt().id), musterBilder[welt().id]), f.ziel || 0, !!f.frei);
      urteil = null; teilchen.length = 0; truemmer.length = 0; flagge = 0; blitz = 0;
      Z.phase = "bereit";
      S.schub = false; S.dreh = 0; S.dreh2 = 0;
      flugWahl.setze(f.id);
      weltWahl.setze(f.frei ? Z.welt : "mond");
      weltSatz.textContent = f.frei ? welt().satz : "Andere Welten gibt es im Freiflug.";
      stufeRegel.setze(Math.round(L.stufe * 100));
      zeigeBestwerte();
      kam.boden = gel.hoehe(L.x); kam.x = L.x; kameraZiel(1);
      T.titel("Mondlandung");
      T.zeile("Flug " + (Z.flug + 1) + " von " + FLUEGE.length);
      var klein = Z.ansicht === "frei"
        ? (finger ? "Rechts hältst du den Schub, links neigst du mit dem Knüppel. Am PC oder Laptop fliegt sich „3D frei“ leichter."
          : "Leertaste: Schub. Pfeiltasten: neigen, in alle vier Richtungen. Taste C wechselt die Kamera.")
        : finger ? "Rechts im Bild hältst du den Schub, links neigst du die Fähre."
        : "Leertaste oder Pfeil hoch: Schub. Pfeil links und rechts: neigen.";
      if (!Z.auto) {
        karteZeigen(f.name, Z.ansicht === "frei" && f.satz3 ? f.satz3 : f.satz, klein, [["Start", function () { los(); }]], "");
      }
      zeigeWerte();
    }
    function los() {
      if (Z.phase !== "bereit") return;
      Z.phase = "flug"; karteWeg();
      T.titel(Z.auto ? "Der Autopilot fliegt" : flug().name);
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
    }
    function zeigeBestwerte() {
      FLUEGE.forEach(function (f, i) {
        var n = bestwerte[f.id] || 0, b = flugWahl.knoepfe[i];
        b.textContent = f.name + (n ? "  " + "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n) : "");
        b.setAttribute("aria-label", f.name + (n ? ", geschafft mit " + n + " von 3 Sternen" : ""));
      });
    }

    function ende(U) {
      urteil = U; endeZeit = 0;
      Z.phase = U.ok ? "gelandet" : "bruch";
      S.schub = false; tonSetze(0, 260);
      T.zeile(U.ok ? "Die Fähre steht." : "Die Fähre ist zerstört.");
      var f = flug(), imZiel = f.frei ? U.pad >= 0 : U.pad === (f.ziel || 0), w = welt();
      var naechster = Z.flug < FLUEGE.length - 1 ? [["Nächster Flug", function () { waehleFlug(Z.flug + 1); }]] : [];
      var nochmal = ["Noch mal", function () { Z.auto = false; neu(); }];
      var selbst = ["Jetzt selbst fliegen", function () { Z.auto = false; neu(); }];
      if (U.ok) {
        flagge = 0.001;
        var zahlen = "Aufgesetzt mit " + zahl(Math.max(0, U.sink), 1) + " m/s, seitwärts " + zahl(U.seit, 1) + " m/s. Treibstoff übrig: " +
          zahl(L.treib, 0) + " kg.";
        if (Z.auto) { karteZeigen("So geht es", "Der Autopilot lässt die Fähre lange fallen und bremst erst spät. Das spart Treibstoff.", zahlen, [selbst], "gut"); return; }
        if (!imZiel) { karteZeigen("Heil gelandet, aber daneben", "Die Fähre steht, nur nicht auf dem Landeplatz.", zahlen, [nochmal], ""); return; }
        var alt = bestwerte[f.id] || 0;
        if (U.sterne > alt) { bestwerte[f.id] = U.sterne; try { localStorage.setItem("mondlandung", JSON.stringify(bestwerte)); } catch (e) {} }
        zeigeBestwerte();
        var lob = f.lob || {
          mond: "Drei Plätze, drei Schwierigkeiten: Je schmaler der Platz, desto genauer musst du zielen.",
          ceres: "Auf Ceres wiegt die Fähre nur so viel wie ein schweres Motorrad auf der Erde. Schon ein Zehntel des Schubs ist hier fast zu viel.",
          mars: "Auf dem Mars bremst in Wirklichkeit zuerst die Luft, mit Hitzeschild und Fallschirm. Das Triebwerk kommt erst ganz am Schluss.",
          europa: "Unter dem Eis von Europa liegt nach allem, was man weiß, ein Ozean mit mehr Wasser als in allen Meeren der Erde zusammen.",
          io: "Io hat über 400 aktive Vulkane. Ihre Fontänen steigen Hunderte Kilometer hoch, weil keine Luft sie bremst."
        }[w.id];
        karteZeigen("Gelandet  " + "★★★".slice(0, U.sterne) + "☆☆☆".slice(0, 3 - U.sterne), lob, zahlen, naechster.concat([nochmal]), "gut");
      } else {
        blitz = 1; zerlege(); tonKnall();
        var text = U.grund === "sink" ? "Du bist mit " + zahl(U.sink, 1) + " m/s aufgeschlagen. Das Fahrwerk hält höchstens " + zahl(GRENZE.sink, 0) + " m/s aus."
          : U.grund === "seit" ? "Du warst seitwärts noch " + zahl(U.seit, 1) + " m/s schnell. Mehr als " + zahl(GRENZE.seit, 1) + " m/s, und die Fähre kippt um."
          : U.grund === "hang" ? "Der Boden ist hier zu schief und zu felsig. Die Fähre ist umgekippt."
          : "Die Fähre war um " + zahl(U.neig, 0) + "° geneigt. Mehr als " + GRENZE.neig + "° beim Aufsetzen, und sie kippt um.";
        if (w.id === "erde") text = "Auf der Erde wiegt die Fähre sechsmal so viel wie auf dem Mond. Ihr Triebwerk kann sie hier nicht einmal in der Schwebe halten.";
        var knoepfe = [nochmal];
        if (!Z.auto && w.id !== "erde") knoepfe.push(["Vormachen lassen", function () { Z.auto = true; neu(); los(); }]);
        karteZeigen("Bruchlandung", text, L.treib <= 0 ? "Der Treibstoff war leer." : "", knoepfe, "schlecht");
      }
    }
    function tonKnall() {
      if (!ton || !Z.ton) return;
      var t = ton.ac.currentTime;
      ton.filter.frequency.setValueAtTime(700, t);
      ton.laut.gain.cancelScheduledValues(t);
      ton.laut.gain.setValueAtTime(0.9, t);
      ton.laut.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
    }
    function zerlege() {
      for (var j = 0; j < 16; j++) {
        var wnk = Math.random() * Math.PI, v = 4 + Math.random() * 14 + Math.abs(L.vy) * 0.4;
        var az = in3d() ? Math.random() * 6.2832 : 0, cz = Math.cos(az), sz = Math.sin(az);
        truemmer.push({ x: L.x + (Math.random() - 0.5) * 4, y: L.y + Math.random() * 2, z: L.z + (in3d() ? (Math.random() - 0.5) * 4 : 0),
          vx: Math.cos(wnk) * v * cz + L.vx * 0.6, vy: Math.sin(wnk) * v, vz: Math.cos(wnk) * v * sz + L.vz * 0.6,
          w: Math.random() * 6, wr: (Math.random() - 0.5) * 9, g: 0.4 + Math.random() * 1.1, art: j % 3, ruht: false });
      }
      for (j = 0; j < 90; j++) {
        var a = Math.random() * Math.PI, sp = 5 + Math.random() * 30;
        var bz = in3d() ? Math.random() * 6.2832 : 0;
        teilchen.push({ x: L.x, y: L.y - 1.5, z: L.z, vx: Math.cos(a) * sp * Math.cos(bz), vy: Math.sin(a) * sp * 0.7, vz: Math.cos(a) * sp * Math.sin(bz),
          t: 0, max: 1.5 + Math.random() * 2.5, art: 0 });
      }
    }

    /* ----- Trainer: ein Satz, der zur Lage passt ----- */
    function trainer() {
      var h = L.y - SP - grundHoehe(L.x, L.z), sink = -L.vy, seit = Math.hypot(L.vx, L.vz), neig = Math.acos(Math.cos(L.w) * Math.cos(L.u)) * 180 / Math.PI;
      var p = ziel(), ex = gel.abst(p.mitte, L.x), ez = L.d3 ? gel.abstZ(p.z, L.z) : 0, weit = Math.hypot(ex, ez);
      if (L.steht) return "Gib Schub, um abzuheben.";
      if (Z.auto) return S.schub ? "Schub an: Er bremst." : "Schub aus: Er lässt die Fähre fallen und spart Treibstoff.";
      if (L.treib <= 0) return "Der Treibstoff ist leer. Jetzt entscheidet nur noch die Schwerkraft.";
      if (welt().id === "erde") return "Vollschub, und die Fähre fällt trotzdem.";
      /* Bremsweg mit dem Schub, der gerade eingestellt ist */
      var aNetto = SCHUB_MAX * L.stufe / masse(L) - welt().g;
      if (sink > 1 && aNetto > 0 && sink * sink / (2 * aNetto) > h * 0.75) return "Jetzt Schub geben, sonst reicht der Bremsweg nicht.";
      if (L.vy > 1.5) return "Du steigst. Lass den Schub los.";
      if (h < 30 && neig > GRENZE.neig && seit < 2) return "Richte die Fähre auf, bevor du aufsetzt.";
      if (Math.abs(ex) > p.b / 2 - FUSS || Math.abs(ez) > p.b / 2 - FUSS) {
        var richtung = !L.d3 ? (ex > 0 ? "rechts" : "links")
          : Math.abs(ex) >= Math.abs(ez) ? (ex > 0 ? "vor dir" : "hinter dir") : (ez > 0 ? "rechts" : "links");
        if (L.vx * ex + L.vz * ez <= 0 || seit < Math.min(4, weit * 0.05)) return "Der Landeplatz liegt " + richtung + ". Neig die Fähre dorthin und gib Schub.";
        if (seit * seit / (2 * 0.6) > weit) return "Du bist seitwärts schnell. Neig die Fähre gegen die Fahrt und brems.";
        return "Gut so. Halt die Höhe und brems rechtzeitig vor dem Landeplatz.";
      }
      if (seit > GRENZE.seit) return "Du treibst seitwärts. Neig die Fähre gegen die Fahrt und gib kurz Schub.";
      if (sink > GRENZE.sink) return "Über dem Landeplatz. Brems auf weniger als " + zahl(GRENZE.sink, 0) + " m/s.";
      return "Sieht gut aus. Lass sie langsam sinken.";
    }

    /* ----- Anzeigen ----- */
    function stufe3(v, grenze) { return v <= grenze ? "gut" : v <= grenze * 2 ? "knapp" : "schlecht"; }
    function zeigeWerte() { zeigeHud(); }

    /* ----- Kamera: folgt der Fähre und fährt nah heran, wenn der Boden kommt ----- */
    function kameraZiel(anteil) {
      var boden = gel.hoehe(L.x), h = Math.max(0, L.y - SP - boden);
      kam.boden += (boden - kam.boden) * Math.min(1, anteil * 0.6);
      var schmal = T.b < 560;
      var sichtH = klemme(h * (schmal ? 2.2 : 1.6) + 30, 44, schmal ? 320 : 210), ms = T.h / sichtH;
      /* nach dem Aufsetzen rückt der Boden in die Bildmitte, damit die Karte unten die Fähre nicht verdeckt */
      var grund = Z.phase === "flug" ? (schmal ? 0.6 : 0.52) : Z.phase === "bereit" ? 0.74 : schmal ? 0.5 : 0.56;
      kam.grund += (grund - kam.grund) * anteil;
      /* auf schmalen Bildern nicht so nah, dass die Fähre das halbe Bild füllt */
      ms = Math.min(ms, T.b / 46);
      kam.ms += (ms - kam.ms) * anteil;
      kam.x += gel.abst(L.x + L.vx * 0.9, kam.x) * anteil;
      kam.y += (kam.boden - kam.y) * anteil;
    }
    function sx(x) { return T.b / 2 + gel.abst(x, kam.x) * kam.ms; }
    function sy(y) { return T.h * kam.grund - (y - kam.y) * kam.ms; }

    /* ----- Staub und Abgas ----- */
    var strahl = { x: 0, d: 99 };
    function staub(dt) {
      strahl.d = 99;
      if (!L.brennt) return;
      var cu = Math.cos(L.u), rx = -Math.sin(L.w) * cu, ry = -Math.cos(L.w) * cu, rz = -Math.sin(L.u), d0 = punkt(L, 0, -2.35, 0), d;
      for (d = 0; d < 30; d += 1) if (d0.y + ry * d <= grundHoehe(d0.x + rx * d, d0.z + rz * d)) break;
      if (d >= 30) return;
      var staerke = (1 - d / 30) * (0.4 + L.stufe), n = staerke * 260 * dt, hx = d0.x + rx * d, hz = d0.z + rz * d, raum = in3d();
      strahl.x = hx; strahl.d = d;
      if (T.ruhig) return;
      while (n > 0) {
        if (n < 1 && Math.random() > n) break;
        n--;
        var seite = Math.random() < 0.5 ? -1 : 1, v = 10 + Math.random() * 34, steig = 0.03 + Math.random() * 0.2;
        var az = raum ? Math.random() * 3.1416 : 0, weg = seite * Math.random() * 2.5, xx = hx + weg * Math.cos(az), zz = hz + weg * Math.sin(az);
        teilchen.push({ x: xx, y: grundHoehe(xx, zz) + 0.1, z: zz, vx: seite * v * Math.cos(az), vy: v * steig, vz: seite * v * Math.sin(az),
          t: 0, max: 0.8 + Math.random() * 1.6, art: 1 });
      }
      if (teilchen.length > 700) teilchen.splice(0, teilchen.length - 700);
    }
    function bewegeTeilchen(dt) {
      var g = welt().g, j, p;
      for (j = teilchen.length - 1; j >= 0; j--) {
        p = teilchen[j]; p.t += dt;
        p.vy -= g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.t > p.max || p.y < grundHoehe(p.x, p.z) - 0.3) teilchen.splice(j, 1);
      }
      for (j = 0; j < truemmer.length; j++) {
        p = truemmer[j]; if (p.ruht) continue;
        p.vy -= g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.w += p.wr * dt;
        var b = grundHoehe(p.x, p.z);
        if (p.y < b + p.g * 0.4) {
          p.y = b + p.g * 0.4;
          if (Math.abs(p.vy) < 1.2) { p.ruht = true; } else { p.vy = -p.vy * 0.35; p.vx *= 0.6; p.vz *= 0.6; p.wr *= 0.5; }
        }
      }
    }

    /* ===================== Zeichnen ===================== */
    function bodenFarben() { var id = welt().id; return { hell: F["lande-" + id + "-hell"], dunkel: F["lande-" + id + "-dunkel"] }; }

    /* Erde und Jupiter als beleuchtete Kugeln: einmal gerechnet (Licht von links oben, dunkle Nachtseite,
       bei der Erde ein blauer Lichtsaum), dann nur noch als Bild gezeichnet */
    var kugelLager = {};
    function kugel(art) {
      if (kugelLager[art]) return kugelLager[art];
      var N = 360, R = N * 0.4, c = document.createElement("canvas"); c.width = c.height = N;
      var g = c.getContext("2d"), bild = g.createImageData(N, N), d = bild.data, LXk = -0.62, LYk = -0.42, LZk = 0.66;
      var j1 = rgbVon(F["lande-jupiter-1"]), j2 = rgbVon(F["lande-jupiter-2"]), j3 = rgbVon(F["lande-jupiter-3"]), jf = rgbVon(F["lande-mars-hell"]);
      var luft = art === "erde" ? [95, 165, 255] : [255, 214, 170], dreh = art === "erde" ? 0.3 : 0.42;
      for (var y = 0, n = 0; y < N; y++) for (var x = 0; x < N; x++, n += 4) {
        var px = (x - N / 2 + 0.5) / R, py = (y - N / 2 + 0.5) / R, rr = px * px + py * py;
        if (rr <= 1) {
          var pz = Math.sqrt(1 - rr), licht = Math.max(0, px * LXk + py * LYk + pz * LZk);
          var u = (Math.atan2(px, pz) / 6.2832 + dreh + 1) % 1, v = Math.acos(Math.max(-1, Math.min(1, -py * 0.94 - px * 0.34))) / 3.1416;
          var f = art === "erde" ? erdFarbe(u, 1 - v) : jupiterFarbe(u, v, j1, j2, j3, jf);
          var hell = 0.015 + Math.pow(licht, 0.85) * 1.15, rand = Math.pow(1 - pz, 3) * Math.min(1, licht * 3) * (art === "erde" ? 0.85 : 0.3);
          var kante = Math.min(1, (1 - Math.sqrt(rr)) * R);   // weiche Kante
          d[n] = Math.min(255, f[0] * hell + luft[0] * rand); d[n + 1] = Math.min(255, f[1] * hell + luft[1] * rand); d[n + 2] = Math.min(255, f[2] * hell + luft[2] * rand);
          d[n + 3] = 255 * kante;
        } else if (rr < 1.5) {
          /* Lichtsaum außerhalb der Kugel, nur auf der Tagseite */
          var ab = Math.sqrt(rr), tag = Math.max(0, (px * LXk + py * LYk) / ab * 0.9 + 0.35), saum = Math.pow(Math.max(0, 1 - (ab - 1) / (art === "erde" ? 0.16 : 0.08)), 2.2) * tag * (art === "erde" ? 0.8 : 0.3);
          d[n] = luft[0]; d[n + 1] = luft[1]; d[n + 2] = luft[2]; d[n + 3] = 255 * Math.min(1, saum);
        }
      }
      g.putImageData(bild, 0, 0);
      return (kugelLager[art] = c);
    }
    function zeichneKugel(art, x, y, r) { var c = kugel(art), s = r / 0.4; ctx.drawImage(c, x - s / 2, y - s / 2, s, s); }

    /* Sternenhimmel als fertiges Bild (wiederholt sich nach 1600 Punkten Breite): viele schwache Sterne, einige
       helle mit Lichthof und Farbe, dazu das Band der Milchstraße */
    var sternBild = null, STERN_B = 1600, STERN_H = 1000;
    function sterneBauen() {
      var c = document.createElement("canvas"), k = 2; c.width = STERN_B * k; c.height = STERN_H * k;
      var g = c.getContext("2d"), r = zufall(4711), j, x, y; g.scale(k, k);
      function ueberall(fn, x, y, rad) { fn(x, y); if (x < rad) fn(x + STERN_B, y); if (x > STERN_B - rad) fn(x - STERN_B, y); }
      /* Milchstraße: schräges Band aus weichen Lichtflecken und dunklen Staubwolken */
      for (j = 0; j < 260; j++) {
        var t = r(); x = t * STERN_B; y = STERN_H * (0.2 + 0.5 * t) + (r() + r() + r() - 1.5) * 150 + 70 * Math.sin(t * 12.566);
        var rad = 40 + r() * 110, dunkel = r() < 0.16;
        ueberall(function (qx, qy) {
          var v = g.createRadialGradient(qx, qy, 0, qx, qy, rad);
          v.addColorStop(0, dunkel ? "rgba(3,4,10,0.34)" : "rgba(150,170,230," + (0.028 + 0.03 * r()).toFixed(3) + ")"); v.addColorStop(1, "rgba(0,0,0,0)");
          g.fillStyle = v; g.fillRect(qx - rad, qy - rad, 2 * rad, 2 * rad);
        }, x, y, rad);
      }
      var TOENE = ["255,255,255", "200,220,255", "255,238,205", "255,210,175", "215,230,255"];
      function stern(x, y, gr, a, ton) { g.fillStyle = "rgba(" + ton + "," + a.toFixed(2) + ")"; g.beginPath(); g.arc(x, y, gr, 0, 6.2832); g.fill(); }
      for (j = 0; j < 1500; j++) {   // Sternenstaub im Band
        var t2 = r(); stern(t2 * STERN_B, STERN_H * (0.2 + 0.5 * t2) + (r() + r() + r() - 1.5) * 170 + 70 * Math.sin(t2 * 12.566), 0.3 + 0.5 * r(), 0.25 + 0.5 * r(), TOENE[j % 5]);
      }
      for (j = 0; j < 900; j++) stern(r() * STERN_B, r() * STERN_H, 0.35 + 0.75 * r() * r(), 0.3 + 0.7 * r(), TOENE[j % 5]);
      for (j = 0; j < 46; j++) {     // helle Sterne mit Lichthof, die hellsten mit feinem Strahlenkreuz
        x = r() * STERN_B; y = r() * STERN_H; var gr = 1.1 + 1.3 * r(), ton = TOENE[Math.floor(r() * 5)], gross = j < 9;
        ueberall(function (qx, qy) {
          var hof = g.createRadialGradient(qx, qy, 0, qx, qy, gr * 7);
          hof.addColorStop(0, "rgba(" + ton + ",0.5)"); hof.addColorStop(0.25, "rgba(" + ton + ",0.12)"); hof.addColorStop(1, "rgba(" + ton + ",0)");
          g.fillStyle = hof; g.fillRect(qx - gr * 7, qy - gr * 7, gr * 14, gr * 14);
          stern(qx, qy, gr, 1, "255,255,255");
          if (gross) {
            g.strokeStyle = "rgba(" + ton + ",0.4)"; g.lineWidth = 0.6;
            g.beginPath(); g.moveTo(qx - gr * 6, qy); g.lineTo(qx + gr * 6, qy); g.moveTo(qx, qy - gr * 6); g.lineTo(qx, qy + gr * 6); g.stroke();
          }
        }, x, y, gr * 7);
      }
      return c;
    }
    function zeichneSterne() {
      if (!sternBild) sternBild = sterneBauen();
      var mass = Math.max(1, T.h / STERN_H), b = STERN_B * mass, h = STERN_H * mass, x0 = -((((kam.x * 0.1) % b) + b) % b);
      for (var x = x0; x < T.b; x += b) ctx.drawImage(sternBild, x, 0, b, h);
    }
    function zeichneHimmel() {
      var wid = welt().id, schmal = T.b < 560;
      if (wid === "erde") {
        var blau = ctx.createLinearGradient(0, 0, 0, T.h);
        blau.addColorStop(0, F["lande-himmel-oben"]); blau.addColorStop(1, F["lande-himmel-unten"]);
        ctx.fillStyle = blau; ctx.fillRect(0, 0, T.b, T.h);
        ctx.fillStyle = F.text;
        for (var c = 0; c < 6; c++) {
          var cx = ((((c * 0.19 + 0.07 - kam.x * 0.0003) % 1.2) + 1.2) % 1.2 - 0.1) * T.b, cy = T.h * (0.14 + 0.09 * ((c * 7) % 4));
          ctx.globalAlpha = 0.55;
          ctx.beginPath(); ctx.ellipse(cx, cy, 70, 13, 0, 0, 6.2832); ctx.ellipse(cx + 34, cy - 9, 44, 12, 0, 0, 6.2832); ctx.ellipse(cx - 30, cy + 5, 40, 9, 0, 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = 1;
        return;
      }
      ctx.fillStyle = F["himmel-all"];
      ctx.fillRect(0, 0, T.b, T.h);
      zeichneSterne();
      if (wid === "europa" || wid === "io") {
        /* Jupiter am Himmel seiner Monde, von Io aus riesig */
        var jr = Math.min(T.b, T.h) * (wid === "io" ? 0.27 : 0.17);
        zeichneKugel("jupiter", schmal ? T.b * 0.72 : T.b * 0.76 - (kam.x % 1400) * 0.006, schmal ? T.h * 0.3 : Math.max(jr + 20, T.h * 0.3), jr);
      }
      if (wid === "mars") {
        /* Staub in der dünnen Luft färbt den Himmel über dem Horizont */
        var hy = sy(kam.boden), dunst = ctx.createLinearGradient(0, hy - T.h * 0.7, 0, hy);
        dunst.addColorStop(0, "rgba(0,0,0,0)"); dunst.addColorStop(1, F["lande-dunst"]);
        ctx.globalAlpha = 0.5; ctx.fillStyle = dunst; ctx.fillRect(0, 0, T.b, T.h); ctx.globalAlpha = 1;
      }
      if (wid === "mond") {
        /* die Erde am Mondhimmel, hoch über den Hügeln */
        var r = Math.max(30, Math.min(T.b, T.h) * 0.085);
        zeichneKugel("erde", T.b * 0.78 - (kam.x % 1400) * 0.01, schmal ? T.h * 0.2 : Math.max(r + 60, T.h * 0.2), r);
      }
    }

    var bergFarben = {};
    function zeichneBerge(farben) {
      /* drei ferne Hügelketten, die langsamer wandern als der Vordergrund. Sie sind deckend (kein Stern scheint
         durch), die hinterste am dunkelsten; das Licht von links hellt die Hänge auf, die ihm zugewandt sind. */
      var wid = welt().id, bf = bergFarben[wid];
      if (!bf) {
        var hl = rgbVon(farben.hell), dk = rgbVon(farben.dunkel), al = rgbVon(wid === "erde" ? F["lande-himmel-unten"] : F["himmel-all"]);
        var mix = function (a, b, t) { return "rgb(" + Math.round(a[0] + (b[0] - a[0]) * t) + "," + Math.round(a[1] + (b[1] - a[1]) * t) + "," + Math.round(a[2] + (b[2] - a[2]) * t) + ")"; };
        var mitte = [(hl[0] + dk[0]) / 2, (hl[1] + dk[1]) / 2, (hl[2] + dk[2]) / 2];
        bf = bergFarben[wid] = [0.72, 0.56, 0.4].map(function (fern) { return { licht: mix(hl, al, fern), hang: mix(mitte, al, fern), schatten: mix(dk, al, Math.min(0.92, fern + 0.22)) }; });
      }
      var grund = sy(kam.boden), zoom = Math.min(1.6, Math.pow(kam.ms / 2, 0.35));
      [{ tempo: 0.0022, hub: 0.2, tief: 0.07, phase: 7.3 }, { tempo: 0.0038, hub: 0.15, tief: 0.045, phase: 4.1 }, { tempo: 0.006, hub: 0.1, tief: 0.025, phase: 1 }].forEach(function (k, nr) {
        var basis = grund - T.h * k.tief, hub = T.h * k.hub * zoom, px, oben = T.h, punkte = [], S = 5, f = bf[nr];
        for (px = 0; px <= T.b + S; px += S) {
          var u = kam.x * k.tempo + (px - T.b / 2) * 0.0035 + k.phase;
          var y = basis - hub * (0.5 + 0.28 * Math.sin(u * 1.3) + 0.16 * Math.sin(u * 3.1 + 2.2) + 0.08 * Math.sin(u * 7.7) + 0.035 * Math.sin(u * 17.3 + 1) + 0.015 * Math.sin(u * 41 + 2));
          punkte.push(y); if (y < oben) oben = y;
        }
        ctx.beginPath(); ctx.moveTo(0, T.h);
        punkte.forEach(function (y, j) { ctx.lineTo(j * S, y); });
        ctx.lineTo(T.b + S, T.h); ctx.closePath();
        var v = ctx.createLinearGradient(0, oben, 0, basis + T.h * 0.08);
        v.addColorStop(0, f.hang); v.addColorStop(1, f.schatten);
        ctx.fillStyle = v; ctx.fill();
        /* beleuchtete Hänge (steigen nach rechts an, schauen also zum Licht) als heller Saum am Grat */
        ctx.strokeStyle = f.licht; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath();
        for (var j = 1; j < punkte.length; j++) if (punkte[j] < punkte[j - 1] - 0.15) { ctx.moveTo((j - 1) * S, punkte[j - 1] + 1); ctx.lineTo(j * S, punkte[j] + 1); }
        ctx.stroke();
      });
    }

    function zeichneBoden(farben) {
      var px, xw, y, oben = T.h, wid = welt().id;
      ctx.beginPath(); ctx.moveTo(-4, T.h + 4);
      for (px = -4; px <= T.b + 4; px += 2) {
        xw = kam.x + (px - T.b / 2) / kam.ms; y = sy(gel.hoehe(xw));
        if (y < oben) oben = y;
        ctx.lineTo(px, y);
      }
      ctx.lineTo(T.b + 4, T.h + 4); ctx.closePath();
      var verlauf = ctx.createLinearGradient(0, oben, 0, Math.max(oben + 1, T.h));
      verlauf.addColorStop(0, farben.hell); verlauf.addColorStop(0.55, farben.dunkel); verlauf.addColorStop(1, F["himmel-all"]);
      ctx.fillStyle = verlauf; ctx.fill();
      /* Gesteinsmuster der Welt, wandert mit dem Boden mit */
      var m = muster(wid);
      if (m && global.DOMMatrix) {
        var msK = kam.ms * MUSTER_M / MUSTER_N;
        var ux = T.b / 2 - kam.x * kam.ms, uy = sy(0);
        m.mittel.setTransform(new DOMMatrix([msK, 0, 0, msK * 0.5, ux, uy]));
        ctx.fillStyle = m.mittel; ctx.fill();
        /* dasselbe Bild noch einmal fein (Körnung aus der Nähe) und grob (große helle und dunkle Flecken) */
        m.fein.setTransform(new DOMMatrix([msK / 4.3, 0, 0, msK / 4.3 * 0.5, ux, uy]));
        ctx.globalAlpha = 0.38; ctx.fillStyle = m.fein; ctx.fill(); ctx.globalAlpha = 1;
        m.grob.setTransform(new DOMMatrix([msK * 6.1, 0, 0, msK * 6.1 * 0.5, ux + 90, uy]));
        ctx.globalCompositeOperation = "soft-light"; ctx.globalAlpha = 0.7; ctx.fillStyle = m.grob; ctx.fill();
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
        /* nach unten läuft der Boden ins Dunkle aus */
        var tiefe = ctx.createLinearGradient(0, oben, 0, Math.max(oben + 1, T.h));
        tiefe.addColorStop(0, "rgba(0,0,0,0)"); tiefe.addColorStop(0.45, "rgba(0,0,0,0.18)"); tiefe.addColorStop(1, wid === "erde" ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.78)");
        ctx.fillStyle = tiefe; ctx.fill();
      }
      /* Relief: Das Licht kommt von links. Hänge, die nach links schauen, sind hell, die anderen im Schatten. */
      var tief = Math.max(5, 2.4 * kam.ms);
      for (px = 0; px < T.b; px += 3) {
        xw = kam.x + (px + 1.5 - T.b / 2) / kam.ms;
        var steig = (gel.hoehe(xw + 0.9) - gel.hoehe(xw - 0.9)) / 1.8, licht = klemme(steig * 1.3, -1, 1);
        if (Math.abs(licht) < 0.06) continue;
        y = sy(gel.hoehe(xw));
        ctx.fillStyle = licht > 0 ? F.text : F["himmel-all"];
        ctx.globalAlpha = Math.abs(licht) * 0.34; ctx.fillRect(px, y, 3, tief);
        ctx.globalAlpha = Math.abs(licht) * 0.2; ctx.fillRect(px, y + tief, 3, tief * 1.5);
      }
      ctx.globalAlpha = 1;
      ctx.beginPath();
      for (px = -4; px <= T.b + 4; px += 2) {
        xw = kam.x + (px - T.b / 2) / kam.ms; y = sy(gel.hoehe(xw));
        if (px === -4) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      if (wid === "erde") { ctx.strokeStyle = F["lande-gras"]; ctx.lineWidth = 4; ctx.stroke(); }
      else { ctx.strokeStyle = F.text; ctx.globalAlpha = 0.6; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1; }
      zeichneDeko();

      /* Steine und Felsbrocken */
      var halb = T.b / 2 / kam.ms + 4;
      function brocken(s, tief) {
        var d = gel.abst(s.x, kam.x);
        if (Math.abs(d) > halb) return;
        var g = s.g * kam.ms;
        if (g < 0.7) return;
        var x = T.b / 2 + d * kam.ms, yy = sy(gel.hoehe(s.x)) + tief * kam.ms;
        ctx.beginPath();
        ctx.moveTo(x - g, yy + g * 0.25);
        ctx.lineTo(x - g * 0.7, yy - g * (0.5 + 0.4 * s.f));
        ctx.lineTo(x + g * (0.1 + 0.3 * s.f), yy - g * 0.85);
        ctx.lineTo(x + g, yy - g * 0.2);
        ctx.lineTo(x + g * 0.8, yy + g * 0.25);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = farben.dunkel; ctx.globalAlpha = 0.7;
      gel.steine.forEach(function (s) { brocken(s, 0.3 + s.t * 9); });
      ctx.globalAlpha = 1; ctx.fillStyle = farben.hell;
      gel.steine.forEach(function (s, j) { if (j % 3 === 0) brocken(s, 0.05); });
      gel.felsen.forEach(function (s) { if (Math.abs(s.z) < 4) brocken(s, 0.1); });
      ctx.fillStyle = farben.dunkel; ctx.globalAlpha = 0.45;
      gel.felsen.forEach(function (s) { if (Math.abs(s.z) < 4) brocken({ x: s.x + s.g * 0.3, g: s.g * 0.6, f: s.f }, 0.1); });
      ctx.globalAlpha = 1;
    }

    /* Bodenbild je Welt: das feine Relief aus dem Rechenkern (kleine Krater, Steinchen, Rippel, Risse),
       fertig beleuchtet von links oben. Es wird als Kachel flach gestaucht über den Boden gelegt, so wirkt
       die Fläche unter der Geländelinie wie Boden, der auf dich zuläuft. Dasselbe Feld nutzt die 3D-Ansicht. */
    var musterLager = {}, musterBilder = {}, MUSTER_N = 256, MUSTER_M = 56;   // 256 Pixel für 56 m
    function rgbVon(farbe) {
      var c = document.createElement("canvas"); c.width = c.height = 1;
      var g = c.getContext("2d"); g.fillStyle = farbe; g.fillRect(0, 0, 1, 1);
      var d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
    }
    function muster(wid) {
      if (wid in musterLager) return musterLager[wid];
      var N = MUSTER_N, feld = bodenFeld(wid, N), h = feld.h, ton = feld.ton;
      var c = document.createElement("canvas"); c.width = c.height = N;
      var g = c.getContext("2d"), bild = g.createImageData(N, N), d = bild.data;
      var hell = rgbVon(F["lande-" + wid + "-hell"]), dunkel = rgbVon(F["lande-" + wid + "-dunkel"]), riss = rgbVon(F["lande-eisriss"]);
      var LX = -0.72, LY = -0.36, LZ = 0.59, staerke = wid === "europa" ? 0.8 : wid === "erde" ? 0.7 : 1.25;
      for (var y = 0, n = 0; y < N; y++) for (var x = 0; x < N; x++, n++) {
        var nx = -(h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * 0.5 * staerke, ny = -(h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 0.5 * staerke;
        var licht = Math.max(0, (nx * LX + ny * LY + LZ) / Math.hypot(nx, ny, 1)) / LZ;
        var v = Math.max(0, Math.min(1, ton[n] * (0.18 + 0.82 * licht) * 0.82)), q;
        for (q = 0; q < 3; q++) {
          var w = dunkel[q] * 0.4 + (hell[q] - dunkel[q] * 0.4) * v;
          if (feld.art.risse && ton[n] < 0.72) w += (riss[q] * (0.5 + 0.5 * licht) - w) * Math.min(1, (0.72 - ton[n]) / 0.25) * 0.8;
          d[4 * n + q] = w;
        }
        d[4 * n + 3] = 255;
      }
      g.putImageData(bild, 0, 0);
      musterBilder[wid] = c;
      var m = null;
      try { m = { mittel: ctx.createPattern(c, "repeat"), fein: ctx.createPattern(c, "repeat"), grob: ctx.createPattern(c, "repeat") }; } catch (e) { m = null; }
      if (m && !(m.mittel && m.mittel.setTransform)) m = null;
      musterLager[wid] = m;
      return m;
    }

    /* Besonderheiten der Welten: Salzflecken, Lava, Eisrisse, Bäume */
    function entlang(x0, x1, farbe, breite, alpha) {
      if (sx(x1) < -20 || sx(x0) > T.b + 20) return;
      ctx.beginPath();
      for (var x = x0; x <= x1 + 0.01; x += 1) { var px = sx(x), py = sy(gel.hoehe(x)) + breite * 0.4; if (x === x0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = farbe; ctx.lineWidth = breite; ctx.globalAlpha = alpha; ctx.lineCap = "round"; ctx.stroke(); ctx.globalAlpha = 1;
    }
    function zeichneDeko() {
      var D = gel.deko, ms = kam.ms;
      D.flecken.forEach(function (f) {
        if (Math.abs(f.z) > f.b) return;
        ctx.globalCompositeOperation = "lighter";
        entlang(f.x - f.b * 1.4, f.x + f.b * 1.4, F.text, Math.max(6, 2.2 * ms), 0.14);
        ctx.globalCompositeOperation = "source-over";
        entlang(f.x - f.b, f.x + f.b, F.text, Math.max(2.5, 0.7 * ms), 0.95);
      });
      D.lava.forEach(function (f) {
        if (Math.abs(f.z) > f.b) return;
        ctx.globalCompositeOperation = "lighter";
        entlang(f.x - f.b * 1.2, f.x + f.b * 1.2, F["lande-lava"], Math.max(8, 3 * ms), 0.22);
        ctx.globalCompositeOperation = "source-over";
        entlang(f.x - f.b, f.x + f.b, F["lande-lava"], Math.max(2.5, 0.8 * ms), 1);
      });
      if (D.risse.length) {
        ctx.strokeStyle = F["lande-eisriss"]; ctx.lineWidth = Math.max(1, 0.22 * ms); ctx.lineJoin = "round";
        D.risse.forEach(function (f) {
          var px = sx(f.x);
          if (px < -80 || px > T.b + 80) return;
          var py = sy(gel.hoehe(f.x));
          ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(px, py);
          for (var q = 1; q <= 5; q++) ctx.lineTo(px + (f.s * q * 0.9 + ((q * 37 * f.f) % 1 - 0.5) * 3) * ms, py + f.t * q / 5 * ms);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }
      D.baeume.forEach(function (b) {
        var px = sx(b.x);
        if (Math.abs(b.z) > 12 || px < -40 || px > T.b + 40) return;
        var py = sy(gel.hoehe(b.x)), hh = b.g * ms, br = hh * 0.32;
        ctx.fillStyle = F["lande-erde-dunkel"]; ctx.fillRect(px - hh * 0.04, py - hh * 0.25, hh * 0.08, hh * 0.27);
        ctx.fillStyle = F["lande-baum"];
        ctx.beginPath(); ctx.moveTo(px - br, py - hh * 0.2); ctx.lineTo(px, py - hh * 0.75); ctx.lineTo(px + br, py - hh * 0.2); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px - br * 0.75, py - hh * 0.5); ctx.lineTo(px, py - hh); ctx.lineTo(px + br * 0.75, py - hh * 0.5); ctx.closePath(); ctx.fill();
      });
    }
    /* Vulkan auf Io: Fontäne aus Teilchen, die ohne Luft in sauberen Bögen fliegen (nur Bild, die Fähre spürt sie nicht) */
    function fontaeneSchritt(dt) {
      var V = gel.deko.vulkan, g = welt().g, j, p;
      if (!V || T.ruhig || in3d() || Math.abs(V.z) > 45) return;
      for (j = 0; j < 3 && fontaene.length < 320; j++) {
        var a = (Math.random() - 0.5) * 0.9, v = 16 + Math.random() * 14;
        fontaene.push({ x: V.x + (Math.random() - 0.5) * 4, y: gel.hoehe(V.x), vx: Math.sin(a) * v, vy: Math.cos(a) * v });
      }
      for (j = fontaene.length - 1; j >= 0; j--) {
        p = fontaene[j]; p.vy -= g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.vy < 0 && p.y < gel.hoehe(p.x)) fontaene.splice(j, 1);
      }
    }
    function zeichneFontaene() {
      if (!fontaene.length) return;
      ctx.fillStyle = F["lande-flamme"]; ctx.globalAlpha = 0.4;
      var g = Math.max(1.5, 0.45 * kam.ms);
      for (var j = 0; j < fontaene.length; j++) { var px = sx(fontaene[j].x); if (px > -5 && px < T.b + 5) ctx.fillRect(px, sy(fontaene[j].y), g, g); }
      ctx.globalAlpha = 1;
    }

    function zeichnePads(zeit) {
      ctx.font = "500 11px " + "ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      gel.pads.forEach(function (p, j) {
        var x0 = sx(p.x0), x1 = sx(p.x1), y = sy(p.y);
        if (x1 < -20 || x0 > T.b + 20) return;
        var meins = flug().frei || j === (flug().ziel || 0);
        ctx.strokeStyle = F.labor; ctx.lineWidth = 3; ctx.globalAlpha = meins ? 1 : 0.4;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
        var mast = Math.max(6, 2.2 * kam.ms);
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0, y - mast); ctx.moveTo(x1, y); ctx.lineTo(x1, y - mast); ctx.stroke();
        var an = T.ruhig || Math.sin(zeit * 5 + j) > 0;
        ctx.fillStyle = an ? F.sichtbar : F.labor;
        ctx.beginPath(); ctx.arc(x0, y - mast, 2.5, 0, 6.2832); ctx.arc(x1, y - mast, 2.5, 0, 6.2832); ctx.fill();
        ctx.fillStyle = F.labor;
        ctx.fillText(flug().frei ? zahl(p.b, 0) + " m" : meins ? "LANDEPLATZ" : "START", (x0 + x1) / 2, y + 7);
        ctx.globalAlpha = 1;
      });
    }

    function zeichneFaehre(zeit) {
      var ms = kam.ms, x = sx(L.x), y = sy(L.y);
      /* Schatten am Boden: wird schärfer und dunkler, je tiefer die Fähre ist */
      var boden = gel.hoehe(L.x), h = Math.max(0, L.y - SP - boden);
      ctx.fillStyle = F["himmel-all"]; ctx.globalAlpha = klemme(0.6 - h / 110, 0.06, 0.6);
      ctx.beginPath(); ctx.ellipse(x, sy(boden) + 1, (5 + h * 0.05) * ms, Math.max(1.5, 0.35 * ms), 0, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1;
      if (Z.phase === "bruch") return;
      /* Lichtschein des Abgasstrahls auf dem Boden */
      if (L.brennt && strahl.d < 30) {
        var gx = sx(strahl.x), gy = sy(gel.hoehe(strahl.x)), gr = (7 + strahl.d * 0.4) * ms;
        var schein = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        schein.addColorStop(0, F["lande-flamme"]); schein.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = (1 - strahl.d / 30) * 0.55;
        ctx.fillStyle = schein;
        ctx.save(); ctx.translate(gx, gy); ctx.scale(1, 0.3); ctx.translate(-gx, -gy);
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      }

      ctx.save();
      ctx.translate(x, y); ctx.rotate(L.w); ctx.scale(ms, -ms);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      /* Flamme: im luftleeren Raum breit und blass */
      if (L.brennt) {
        var lang = (2 + 5.5 * L.stufe) * (T.ruhig ? 1 : 0.8 + 0.35 * Math.random());
        var fl = ctx.createLinearGradient(0, -2.3, 0, -2.3 - lang);
        fl.addColorStop(0, F["lande-flamme"]); fl.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = fl; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.moveTo(-0.7, -2.3); ctx.lineTo(0.7, -2.3); ctx.lineTo(1.9, -2.3 - lang); ctx.lineTo(-1.9, -2.3 - lang); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.moveTo(-0.45, -2.3); ctx.lineTo(0.45, -2.3); ctx.lineTo(0.5, -2.3 - lang * 0.55); ctx.lineTo(-0.5, -2.3 - lang * 0.55); ctx.closePath(); ctx.fill();
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      }
      /* Beine */
      ctx.strokeStyle = F["lande-kabine"]; ctx.lineWidth = 0.16;
      [-1, 1].forEach(function (s) {
        ctx.beginPath();
        ctx.moveTo(s * 2.0, -0.3); ctx.lineTo(s * FUSS, -SP + 0.12);
        ctx.moveTo(s * 2.0, -1.6); ctx.lineTo(s * 3.6, -1.75);
        ctx.moveTo(s * (FUSS - 0.55), -SP + 0.08); ctx.lineTo(s * (FUSS + 0.55), -SP + 0.08);
        ctx.stroke();
      });
      /* Triebwerksglocke */
      ctx.fillStyle = F["lande-dunkel"];
      ctx.beginPath(); ctx.moveTo(-0.35, -1.7); ctx.lineTo(0.35, -1.7); ctx.lineTo(0.78, -2.35); ctx.lineTo(-0.78, -2.35); ctx.closePath(); ctx.fill();
      
      ctx.fillStyle = F["lande-gold"];
      ctx.beginPath(); ctx.moveTo(-2.1, -1.4); ctx.lineTo(-1.8, -1.72); ctx.lineTo(1.8, -1.72); ctx.lineTo(2.1, -1.4);
      ctx.lineTo(2.1, -0.35); ctx.lineTo(1.85, -0.08); ctx.lineTo(-1.85, -0.08); ctx.lineTo(-2.1, -0.35); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = F["lande-dunkel"]; ctx.lineWidth = 0.07; ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.moveTo(-0.7, -1.72); ctx.lineTo(-0.7, -0.08); ctx.moveTo(0.7, -1.72); ctx.lineTo(0.7, -0.08); ctx.moveTo(-2.1, -0.9); ctx.lineTo(2.1, -0.9); ctx.stroke();
      ctx.globalAlpha = 1;
      /* Aufstiegsstufe mit Fenster */
      ctx.fillStyle = F["lande-kabine"];
      ctx.beginPath(); ctx.moveTo(-1.75, -0.08); ctx.lineTo(-2.0, 1.15); ctx.lineTo(-1.35, 2.2); ctx.lineTo(-0.5, OBEN); ctx.lineTo(0.7, OBEN);
      ctx.lineTo(1.55, 2.1); ctx.lineTo(2.0, 1.0); ctx.lineTo(1.75, -0.08); ctx.closePath(); ctx.fill();
      ctx.fillStyle = F["lande-dunkel"];
      ctx.beginPath(); ctx.moveTo(-1.55, 1.15); ctx.lineTo(-1.05, 1.95); ctx.lineTo(-0.6, 1.2); ctx.closePath(); ctx.fill();
      ctx.fillRect(0.5, 0.35, 0.8, 0.8);
      ctx.strokeStyle = F["lande-dunkel"]; ctx.lineWidth = 0.07; ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.moveTo(-0.2, -0.08); ctx.lineTo(-0.2, OBEN); ctx.moveTo(-2.0, 1.15); ctx.lineTo(2.0, 1.0); ctx.stroke();
      ctx.globalAlpha = 1;
      /* Antenne und Steuerdüsen */
      ctx.strokeStyle = F["lande-kabine"]; ctx.lineWidth = 0.1;
      ctx.beginPath(); ctx.moveTo(1.0, OBEN); ctx.lineTo(1.35, 3.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(1.4, 3.75, 0.32, 0, 6.2832); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-2.45, 1.75); ctx.lineTo(-2.05, 1.75); ctx.moveTo(2.05, 1.6); ctx.lineTo(2.45, 1.6); ctx.stroke();
      if (Z.phase === "flug" && Math.abs(S.dreh) > 0.3 && !T.ruhig) {
        var s = S.dreh > 0 ? 1 : -1;
        ctx.strokeStyle = F.text; ctx.lineWidth = 0.12; ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.moveTo(-2.45, 1.75); ctx.lineTo(-2.45, 1.75 - s * (0.6 + Math.random() * 0.5));
        ctx.moveTo(2.45, 1.6); ctx.lineTo(2.45, 1.6 + s * (0.6 + Math.random() * 0.5)); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();

      /* Fahne nach der Landung */
      if (flagge > 0) {
        var fx = sx(L.x + 8), fy = sy(gel.hoehe(L.x + 8)), fh = 3.2 * ms * Math.min(1, flagge);
        ctx.strokeStyle = F.text; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - fh); ctx.stroke();
        if (flagge >= 1) { ctx.fillStyle = F.labor; ctx.fillRect(fx, fy - fh, 1.9 * ms, 1.1 * ms); }
      }
    }

    function zeichneHilfen() {
      if (Z.phase !== "flug" && Z.phase !== "bereit") return;
      var x = sx(L.x), y = sy(L.y), boden = gel.hoehe(L.x), h = L.y - SP - boden;
      /* Lot zum Boden */
      if (h > 3) {
        ctx.strokeStyle = F["text-schwach"]; ctx.globalAlpha = 0.5; ctx.lineWidth = 1; ctx.setLineDash([3, 5]);
        ctx.beginPath(); ctx.moveTo(x, sy(L.y - SP)); ctx.lineTo(x, sy(boden)); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      /* Pfeil der Geschwindigkeit */
      var v = Math.hypot(L.vx, L.vy);
      if (Z.pfeil && v > 0.4 && Z.phase === "flug") {
        var lang = Math.min(110, 14 + v * 7), ux = L.vx / v, uy = -L.vy / v;
        var gut = -L.vy <= GRENZE.sink && Math.abs(L.vx) <= GRENZE.seit;
        var x0 = x + ux * 5 * kam.ms * 0.9, y0 = y + uy * 5 * kam.ms * 0.9, x1 = x0 + ux * lang, y1 = y0 + uy * lang;
        ctx.strokeStyle = ctx.fillStyle = gut ? F.sichtbar : (-L.vy > 2 * GRENZE.sink || Math.abs(L.vx) > 2 * GRENZE.seit) ? F.gefahr : F.kupfer;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x1 + ux * 8, y1 + uy * 8); ctx.lineTo(x1 - uy * 5, y1 + ux * 5); ctx.lineTo(x1 + uy * 5, y1 - ux * 5); ctx.closePath(); ctx.fill();
      }
      /* Wegweiser zum Landeplatz, wenn er nicht im Bild ist */
      var p = ziel(), ex = gel.abst(p.mitte, L.x), px = sx(p.mitte);
      if (!flug().frei && (px < 30 || px > T.b - 30)) {
        var r = ex > 0, kx = r ? T.b - 18 : 18, ky = Math.min(T.h - 70, sy(p.y) - 30);
        ctx.fillStyle = F.labor;
        ctx.beginPath(); ctx.moveTo(kx + (r ? 10 : -10), ky); ctx.lineTo(kx + (r ? -4 : 4), ky - 9); ctx.lineTo(kx + (r ? -4 : 4), ky + 9); ctx.closePath(); ctx.fill();
        ctx.font = "500 12px ui-monospace, Menlo, Consolas, monospace";
        ctx.textAlign = r ? "right" : "left"; ctx.textBaseline = "middle";
        ctx.fillText("Landeplatz " + zahl(Math.abs(ex), 0) + " m", kx + (r ? -12 : 12), ky);
      }
    }

    function zeichneTeilchen(farben) {
      var j, p;
      ctx.lineCap = "round";
      for (j = 0; j < teilchen.length; j++) {
        p = teilchen[j];
        var a = 1 - p.t / p.max, x = sx(p.x), y = sy(p.y);
        if (x < -40 || x > T.b + 40) continue;
        ctx.globalAlpha = a * (p.art ? 0.55 : 0.9);
        ctx.strokeStyle = p.art ? farben.hell : F["lande-flamme"];
        ctx.lineWidth = p.art ? 1.3 : 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - p.vx * 0.035 * kam.ms, y + p.vy * 0.035 * kam.ms); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (j = 0; j < truemmer.length; j++) {
        p = truemmer[j];
        ctx.save(); ctx.translate(sx(p.x), sy(p.y)); ctx.rotate(p.w); ctx.scale(kam.ms, kam.ms);
        ctx.fillStyle = p.art === 0 ? F["lande-gold"] : p.art === 1 ? F["lande-kabine"] : F["lande-dunkel"];
        ctx.beginPath(); ctx.moveTo(-p.g, -p.g * 0.4); ctx.lineTo(p.g * 0.6, -p.g * 0.6); ctx.lineTo(p.g, p.g * 0.3); ctx.lineTo(-p.g * 0.5, p.g * 0.5); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      if (blitz > 0) { ctx.fillStyle = F.text; ctx.globalAlpha = blitz * 0.7; ctx.fillRect(0, 0, T.b, T.h); ctx.globalAlpha = 1; }
    }

    var letztDt = 0.016;
    function zeichne(zeit) {
      if (in3d()) {
        R3.zeichne({ L: L, phase: Z.phase, ansicht: Z.ansicht, kamera: Z.kamera, blick: blick, dt: letztDt, zeit: zeit, g: welt().g, ruhig: T.ruhig, pfeil: Z.pfeil,
          teilchen: teilchen, truemmer: truemmer, flagge: flagge, blitz: blitz });
        return;
      }
      var farben = bodenFarben();
      zeichneHimmel();
      zeichneBerge(farben);
      zeichneFontaene();
      zeichneBoden(farben);
      zeichnePads(zeit);
      zeichneFaehre(zeit);
      zeichneTeilchen(farben);
      zeichneHilfen();
    }

    /* ----- Tasten ----- */
    function imSpiel() {
      if (Z.phase === "flug" || rahmen.contains(document.activeElement)) return true;
      /* sonst nur, wenn das Bild fast ganz zu sehen ist (wer weiter unten liest, rollt mit der Leertaste) */
      var r = buehne.getBoundingClientRect(), hoch = global.innerHeight || 0;
      return Math.min(r.bottom, hoch) - Math.max(r.top, 0) > 0.7 * r.height;
    }
    function tasteSetzen(ev, an) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!sichtbar || !imSpiel()) return;
      var k = ev.key, frei = Z.ansicht === "frei", hoch = k === "ArrowUp" || k === "w" || k === "W";
      var feld = (k === " " || (hoch && !frei)) ? "schub" : hoch ? "vor"
        : (frei && (k === "ArrowDown" || k === "s" || k === "S")) ? "zurueck"
        : (k === "ArrowLeft" || k === "a" || k === "A") ? "links" : (k === "ArrowRight" || k === "d" || k === "D") ? "rechts" : "";
      if (feld) {
        /* Leertaste auf einem Knopf soll den Knopf drücken, außer im Flug */
        if (k === " " && tag === "BUTTON" && Z.phase !== "flug") return;
        taste[feld] = an; ev.preventDefault();
        if (an && Z.phase === "bereit" && !ev.repeat) los();
        return;
      }
      if (!an) return;
      if (k === "r" || k === "R") { Z.auto = false; neu(); ev.preventDefault(); }
      else if ((k === "c" || k === "C") && Z.ansicht === "frei") { wechsleKamera(); ev.preventDefault(); }
      else if (k === "Enter" && tag !== "BUTTON" && Z.phase !== "flug") {
        if (Z.phase === "bereit") los(); else { Z.auto = false; neu(); }
        ev.preventDefault();
      }
    }
    document.addEventListener("keydown", function (ev) { tasteSetzen(ev, true); });
    document.addEventListener("keyup", function (ev) { tasteSetzen(ev, false); });
    var sichtbar = true;
    T.beiPause(function () { taste.schub = taste.links = taste.rechts = taste.vor = taste.zurueck = false; tonAus(); sichtbar = false; });

    /* ----- Vollbild: der ganze Rahmen (echtes Vollbild, sonst Ersatz, z. B. iPhone) ----- */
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
      } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      rahmen.classList.toggle("lande-voll", an);
      vollEcke.title = an ? "Vollbild beenden (Taste F)" : "Vollbild (Taste F)";
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.classList.toggle("an", an);
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.tagName === "INPUT") return;
      if (ev.key === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
      else if (ev.key === "f" || ev.key === "F") { vollbild(); ev.preventDefault(); }
    });

    /* ===================== Bildschleife ===================== */
    var rest = 0, anzeigeZeit = 0, NEIG_FREI = 20 * Math.PI / 180;
    function rechne(dt) {
      if (Z.phase !== "flug") return;
      rest += dt;
      while (rest >= DT && Z.phase === "flug") {
        rest -= DT;
        if (Z.auto) { var A = steuere(L, gel, ziel(), welt().g); S.schub = A.schub; S.dreh = A.dreh; S.dreh2 = A.dreh2 || 0; }
        else if (L.d3) {
          /* 3D frei: Taste oder Knüppel geben die Neigung vor (höchstens 20°), loslassen richtet die Fähre auf */
          var wSoll = klemme((taste.vor ? 1 : 0) - (taste.zurueck ? 1 : 0) + knueppel.y, -1, 1) * NEIG_FREI;
          var uSoll = klemme((taste.rechts ? 1 : 0) - (taste.links ? 1 : 0) + knueppel.x, -1, 1) * NEIG_FREI;
          if (Z.kamera !== "oben" && blick.dreh) {
            /* gedrehte Kamera: „vor“ heißt immer weg von dir, also die Eingabe mitdrehen */
            var cb = Math.cos(blick.dreh), sb = Math.sin(blick.dreh), wAlt = wSoll;
            wSoll = wAlt * cb - uSoll * sb; uSoll = wAlt * sb + uSoll * cb;
          }
          S.schub = taste.schub; S.dreh = klemme((wSoll - L.w) * 5, -1, 1); S.dreh2 = klemme((uSoll - L.u) * 5, -1, 1);
        }
        else { S.schub = taste.schub; S.dreh = (taste.rechts ? 1 : 0) - (taste.links ? 1 : 0); S.dreh2 = 0; }
        schritt(L, S, welt().g, DT);
        var U = pruefeBoden(L, gel);
        if (U) ende(U);
      }
    }
    T.schleife(function (dt, zeit) {
      sichtbar = true; letztDt = dt;
      rechne(dt);
      staub(dt);
      bewegeTeilchen(dt);
      fontaeneSchritt(dt);
      if (flagge > 0 && flagge < 1) flagge = Math.min(1, flagge + dt * 1.2);
      if (blitz > 0) blitz = Math.max(0, blitz - dt * 3);
      kameraZiel(Math.min(1, dt * 2.6));
      zeigeHud();
      if (Z.phase === "flug") tonSetze(L.brennt ? 0.12 + 0.3 * L.stufe : 0, 180 + 240 * L.stufe);
      anzeigeZeit += dt;
      if (anzeigeZeit > 0.1) {
        anzeigeZeit = 0;
        zeigeWerte(); zeigeWeiser();
        if (Z.phase === "flug") T.zeile(trainer());
      }
      zeichne(zeit);
    });
    T.beiGroesse = function () { if (R3) R3.groesse(T.b, T.h); if (gel) zeichne(0); };

    /* Start: die zuletzt gewählte Ansicht, sonst 3D, wo es geht */
    var gemerkt = "";
    try { gemerkt = localStorage.getItem("mondlandung-ansicht") || ""; } catch (e) {}
    if (gemerkt !== "seite" && gemerkt !== "frei") gemerkt = "einfach";
    if (finger && gemerkt === "frei") gemerkt = "einfach";
    if (hole3d()) Z.ansicht = gemerkt;
    zeigeAnsicht();
    neu();
    buehne.setAttribute("aria-label", "Mondlandung: Du steuerst eine Landefähre und setzt sie auf dem Landeplatz auf. Leertaste gibt Schub, die Pfeiltasten neigen die Fähre, R startet neu, F schaltet das Vollbild. Unter dem Bild wählst du die Ansicht: von der Seite, 3D oder 3D frei.");
    buehne._landung = { z: Z, taste: taste, los: los, neu: neu, waehleFlug: waehleFlug, vollbild: vollbild, rechne: rechne, setzeAnsicht: setzeAnsicht, wechsleKamera: wechsleKamera, knueppel: knueppel, blick: blick,
      bild3d: function () { return R3; },
      faehre: function () { return L; }, gelaende: function () { return gel; }, urteil: function () { return urteil; } };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('[data-universum="landung"]');
    if (b && global.Tisch) baue(b);
  });
})(typeof window !== "undefined" ? window : globalThis);
