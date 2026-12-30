
(function (wurzel) {
  "use strict";

  /* ---------------------------------------------------------------------
     Komplexe Zahlen als [re, im]
     --------------------------------------------------------------------- */
  function K(re, im) { return [re, im || 0]; }
  function kAdd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function kSub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function kMul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function kSk(a, s) { return [a[0] * s, a[1] * s]; }
  function kKon(a) { return [a[0], -a[1]]; }
  function kBet2(a) { return a[0] * a[0] + a[1] * a[1]; }
  function kInv(a) { var n = kBet2(a); return [a[0] / n, -a[1] / n]; }
  function kDiv(a, b) { return kMul(a, kInv(b)); }
  function kExpI(phi) { return [Math.cos(phi), Math.sin(phi)]; }
  function kExp(a) { var e = Math.exp(a[0]); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; }
  function kWurzel(a) {
    var r = Math.sqrt(Math.sqrt(kBet2(a))), phi = Math.atan2(a[1], a[0]) / 2;
    return [r * Math.cos(phi), r * Math.sin(phi)];
  }

  /* ---------------------------------------------------------------------
     Vektoren in der Tischebene [x, z]
     --------------------------------------------------------------------- */
  function v2(x, z) { return [x, z]; }
  function vAdd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function vSub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function vSk(a, s) { return [a[0] * s, a[1] * s]; }
  function vDot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function vKreuz(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function vLen(a) { return Math.hypot(a[0], a[1]); }
  function vNorm(a) { var l = vLen(a) || 1; return [a[0] / l, a[1] / l]; }
  function vSenk(a) { return [-a[1], a[0]]; }                 // um +90° gedreht
  function vDreh(a, w) { var c = Math.cos(w), s = Math.sin(w); return [a[0] * c - a[1] * s, a[0] * s + a[1] * c]; }
  function vWinkel(w) { return [Math.cos(w), Math.sin(w)]; }
  var GRAD = Math.PI / 180;

  /* ---------------------------------------------------------------------
     Gläser: Sellmeier (λ in µm), Wasser Cauchy
     --------------------------------------------------------------------- */
  var GLAESER = {
    bk7:     { name: "N-BK7 (Kronglas)", B: [1.03961212, 0.231792344, 1.01046945], C: [0.00600069867, 0.0200179144, 103.560653] },
    f2:      { name: "F2 (Flintglas)", B: [1.34533359, 0.209073176, 0.937357162], C: [0.00997743871, 0.0470450767, 111.886764] },
    sf11:    { name: "N-SF11 (Schwerflint)", B: [1.73759695, 0.313747346, 1.89878101], C: [0.013188707, 0.0623068142, 155.23629] },
    quarz:   { name: "Quarzglas", B: [0.6961663, 0.4079426, 0.8974794], C: [0.004679148, 0.01351206, 97.934003] },
    diamant: { name: "Diamant", B: [4.3356, 0.3306, 0], C: [0.011236, 0.030625, 1] },
    wasser:  { name: "Wasser", cauchy: [1.3242, 3090] }       // n = A + B/λ²(nm), n(589) = 1,333
  };
  function brechzahl(glas, lam) {
    var g = GLAESER[glas] || GLAESER.bk7;
    if (g.cauchy) return g.cauchy[0] + g.cauchy[1] / (lam * lam);
    var l2 = (lam / 1000) * (lam / 1000), s = 1;
    for (var i = 0; i < 3; i++) s += g.B[i] * l2 / (l2 - g.C[i]);
    return Math.sqrt(s);
  }

  /* ---------------------------------------------------------------------
     Wellenlänge → Farbe (0…1). Sichtbar nach der üblichen Näherung,
     Infrarot und Ultraviolett bekommen eine Ersatzfarbe (im Text erklärt).
     --------------------------------------------------------------------- */
  function lamFarbe(lam) {
    var r = 0, g = 0, b = 0;
    if (lam < 380) return [0.55, 0.35, 1.0];
    if (lam > 720) return [1.0, 0.32, 0.62];                  // IR: Ersatzfarbe Pink
    if (lam < 440) { r = -(lam - 440) / 60; b = 1; }
    else if (lam < 490) { g = (lam - 440) / 50; b = 1; }
    else if (lam < 510) { g = 1; b = -(lam - 510) / 20; }
    else if (lam < 580) { r = (lam - 510) / 70; g = 1; }
    else if (lam < 645) { r = 1; g = -(lam - 645) / 65; }
    else r = 1;
    var f = lam < 420 ? 0.45 + 0.55 * (lam - 380) / 40 : lam > 680 ? 0.45 + 0.55 * (720 - lam) / 40 : 1;
    return [Math.pow(r * f, 0.8), Math.pow(g * f, 0.8), Math.pow(b * f, 0.8)];
  }
  function sichtbar(lam) { return lam >= 400 && lam <= 700; }

  
  var FASERN = [
    { id: "s405", name: "Einmoden 405 nm (z. B. S405-XP)", art: "sm", a: 1.436, lamC: 380, na: 0.12, bereich: [400, 680] },
    { id: "sm460", name: "Einmoden 460–600 nm (z. B. 460HP)", art: "sm", a: 1.386, lamC: 430, na: 0.13, bereich: [450, 600] },
    { id: "sm630", name: "Einmoden 630–860 nm (z. B. 630HP)", art: "sm", a: 1.693, lamC: 570, na: 0.13, bereich: [600, 860] },
    { id: "pm630", name: "PM 620–850 nm (z. B. PM630-HP)", art: "pm", a: 1.851, lamC: 550, na: 0.12, bereich: [620, 850] },
    { id: "sm780", name: "Einmoden 780–970 nm (z. B. 780HP)", art: "sm", a: 2.028, lamC: 730, na: 0.13, bereich: [780, 970] },
    { id: "pm780", name: "PM 770–1100 nm (z. B. PM780-HP)", art: "pm", a: 2.046, lamC: 690, na: 0.12, bereich: [770, 1100] },
    { id: "sm1060", name: "Einmoden 980–1600 nm (z. B. HI1060)", art: "sm", a: 2.538, lamC: 920, na: 0.14, bereich: [980, 1600] },
    { id: "pm980", name: "PM 970–1550 nm (z. B. PM980-XP)", art: "pm", a: 2.872, lamC: 920, na: 0.12, bereich: [970, 1550] },
    { id: "smf28", name: "Telekom 1310/1550 nm (z. B. SMF-28)", art: "sm", a: 4.075, lamC: 1260, na: 0.14, bereich: [1260, 1625] },
    { id: "mm50", name: "Multimode 50 µm, NA 0,22", art: "mm", a: 25, na: 0.22, bereich: [400, 2400] },
    { id: "mm105", name: "Multimode 105 µm, NA 0,22", art: "mm", a: 52.5, na: 0.22, bereich: [400, 2400] },
    { id: "mm200", name: "Multimode 200 µm, NA 0,39", art: "mm", a: 100, na: 0.39, bereich: [400, 2200] }
  ];
  function faser(id) { for (var i = 0; i < FASERN.length; i++) if (FASERN[i].id === id) return FASERN[i]; return FASERN[5]; }
  /* Modenfeld: w (µm, Radius 1/e²), V-Zahl, Zahl der Moden grob, Hinweis */
  function modenfeld(fa, lam) {
    if (fa.art === "mm") {
      var Vm = 2 * Math.PI * fa.a * fa.na / (lam / 1000);
      return { w: fa.a, V: Vm, moden: Math.round(Vm * Vm / 2), einmodig: false };
    }
    var V = 2.405 * fa.lamC / lam;
    var w = fa.a * (0.65 + 1.619 / Math.pow(V, 1.5) + 2.879 / Math.pow(V, 6));
    return { w: w, V: V, einmodig: V < 2.405, moden: V < 2.405 ? 1 : Math.round(V * V / 2), biegeverlust: V < 1.2 };
  }

  
  var KOPPLER_LINSEN = [
    { f: 2.0, ca: 1.6, name: "f = 2,0 mm" },
    { f: 4.51, ca: 4.9, name: "f = 4,51 mm" },
    { f: 5.5, ca: 4.0, name: "f = 5,5 mm (z. B. C105TMD)" },
    { f: 6.24, ca: 5.0, name: "f = 6,24 mm" },
    { f: 7.5, ca: 4.5, name: "f = 7,5 mm (z. B. A375TM)" },
    { f: 8.0, ca: 5.0, name: "f = 8,0 mm" },
    { f: 11.0, ca: 5.5, name: "f = 11 mm (z. B. C220TMD)" },
    { f: 15.3, ca: 6.5, name: "f = 15,3 mm" },
    { f: 18.4, ca: 6.5, name: "f = 18,4 mm" },
    { f: 25, ca: 9, name: "f = 25 mm" },
    { f: 37, ca: 10, name: "f = 37 mm" }
  ];

  /* ---------------------------------------------------------------------
     Gauß-Strahl: q-Parameter (mm), λ in mm
     --------------------------------------------------------------------- */
  function lamMm(s) { return s.lam * 1e-6; }
  /* q im Abstand z hinter der Taille w0 (z > 0: Taille liegt zurück) */
  function qVonTaille(w0, z, lamm, m2, n) {
    var zR = Math.PI * w0 * w0 * (n || 1) / (lamm * (m2 || 1));
    return [z, zR];
  }
  /* w (Radius 1/e²) aus q */
  function wVonQ(q, lamm, m2, n) {
    var iq = kInv(q);                                         // 1/q = 1/R − i M²λ/(nπw²)
    var b = -iq[1];
    if (b <= 0) return Infinity;
    return Math.sqrt((m2 || 1) * lamm / ((n || 1) * Math.PI * b));
  }
  /* Taille: w0, Abstand bis zur Taille (positiv = vor dem Strahl), z_R */
  function tailleVonQ(q, lamm, m2, n) {
    var zR = q[1];
    return { w0: Math.sqrt(Math.max(zR, 1e-12) * lamm * (m2 || 1) / ((n || 1) * Math.PI)), bis: -q[0], zR: zR };
  }
  function qLinse(q, f) {
    if (!isFinite(f) || f === 0) return q;
    return kInv(kSub(kInv(q), [1 / f, 0]));
  }
  function qABCD(q, A, B, C, D) { return kDiv(kAdd(kSk(q, A), [B, 0]), kAdd(kSk(q, C), [D, 0])); }

  function erf(x) {                                           // Abramowitz-Stegun 7.1.26
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  /* Anteil eines 1D-Gauß-Profils (Radius w) im Bereich [−a, a] bei Versatz o */
  function anteil1D(a, o, w) {
    if (!isFinite(w) || w <= 0) return Math.abs(o) <= a ? 1 : 0;
    var s = Math.SQRT2 / w;
    return Math.max(0, 0.5 * (erf(s * (a - o)) + erf(s * (a + o))));
  }

  /* ---------------------------------------------------------------------
     Strahl
     --------------------------------------------------------------------- */
  var naechsteKoh = 1;
  function neuerStrahl(o) {
    var s = {
      p: o.p, d: vNorm(o.d), y: o.y || 0, ty: o.ty || 0,
      lam: o.lam || 780, nu: o.nu || 0, P: o.P === undefined ? 1 : o.P,
      ph: o.ph || [1, 0], pv: o.pv || [0, 0], unpol: !!o.unpol,
      qt: o.qt || [0, 1e9], qs: o.qs || o.qt || [0, 1e9], m2: o.m2 || 1,
      n: 1, medium: null, opl: o.opl || 0, koh: o.koh || naechsteKoh++,
      tiefe: o.tiefe || 0, quelle: o.quelle, P0: o.P0 || (o.P === undefined ? 1 : o.P), weiss: !!o.weiss, weg: o.weg || null,
      ordnung: o.ordnung || "", speckle: o.speckle || 0
    };
    return s;
  }
  function kopie(s) {
    return {
      p: s.p.slice(), d: s.d.slice(), y: s.y, ty: s.ty, lam: s.lam, nu: s.nu, P: s.P,
      ph: s.ph.slice(), pv: s.pv.slice(), unpol: s.unpol, qt: s.qt.slice(), qs: s.qs.slice(),
      m2: s.m2, n: s.n, medium: s.medium, opl: s.opl, koh: s.koh, tiefe: s.tiefe + 1,
      quelle: s.quelle, weiss: s.weiss, weg: s.weg, ordnung: s.ordnung, P0: s.P0,
      minRel: s.minRel, innenRefl: s.innenRefl, speckle: s.speckle
    };
  }
  function wegDazu(s, text) { s.weg = { text: text, vor: s.weg }; }
  function wegText(w) {
    var a = [];
    while (w && a.length < 40) { a.unshift(w.text); w = w.vor; }
    return a;
  }
  /* Polarisation als komplexer 3D-Vektor (x, oben, z) */
  function eh3(d) { return [-d[1], 0, d[0]]; }
  function pol3(s) {
    var e = eh3(s.d);
    return [kSk(s.ph, e[0]), s.pv.slice(), kSk(s.ph, e[2])];
  }
  function polVon3(s, E) {
    var e = eh3(s.d);
    s.ph = kAdd(kSk(E[0], e[0]), kSk(E[2], e[2]));
    s.pv = E[1].slice();
  }
  /* Länge² und Normierung; gibt den Leistungsfaktor zurück */
  function polNorm(s) {
    var n2 = kBet2(s.ph) + kBet2(s.pv);
    if (n2 > 0) { var f = 1 / Math.sqrt(n2); s.ph = kSk(s.ph, f); s.pv = kSk(s.pv, f); }
    return n2;
  }
  /* Projektion eines komplexen 3D-Vektors auf eine reelle Richtung */
  function proj3(E, u) { return kAdd(kAdd(kSk(E[0], u[0]), kSk(E[1], u[1])), kSk(E[2], u[2])); }
  function setze3(Ef, f, Eg, g) {
    return [kAdd(kSk(Ef, f[0]), kSk(Eg, g[0])), kAdd(kSk(Ef, f[1]), kSk(Eg, g[1])), kAdd(kSk(Ef, f[2]), kSk(Eg, g[2]))];
  }
  function kreuz3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm3(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  /* Achse (Bauteil-Ebene: waagerechte Tangente tq, Winkel phi von der
     Waagerechten nach oben) senkrecht zum Strahl d projizieren */
  function achseImStrahl(tq, phi, d) {
    var f = [tq[0] * Math.cos(phi), Math.sin(phi), tq[1] * Math.cos(phi)];
    var d3 = [d[0], 0, d[1]];
    var fd = f[0] * d3[0] + f[2] * d3[2];
    f = norm3([f[0] - fd * d3[0], f[1], f[2] - fd * d3[2]]);
    return { f: f, g: kreuz3(d3, f) };
  }
  /* Verzögerungsplatte: schnelle Achse f, Verzögerung gamma (rad) */
  function verzoegere(s, tq, phi, gamma) {
    if (s.unpol) return;
    var A = achseImStrahl(tq, phi, s.d), E = pol3(s);
    var Ef = proj3(E, A.f), Eg = kMul(proj3(E, A.g), kExpI(gamma));
    polVon3(s, setze3(Ef, A.f, Eg, A.g));
  }
  /* Polarisator: Durchlassachse, Extinktion er (Leistung) → Leistungsfaktor */
  function polarisiere(s, tq, phi, er) {
    if (s.unpol) {
      s.unpol = false;
      var A0 = achseImStrahl(tq, phi, s.d);
      polVon3(s, setze3([1, 0], A0.f, [0, 0], A0.g));
      polNorm(s);
      return 0.5 * (1 + 1 / er);
    }
    var A = achseImStrahl(tq, phi, s.d), E = pol3(s);
    var Ef = proj3(E, A.f), Eg = kSk(proj3(E, A.g), 1 / Math.sqrt(er));
    polVon3(s, setze3(Ef, A.f, Eg, A.g));
    return polNorm(s);
  }
  /* Drehung des Feldes um eine feste Raumachse b (Faraday) */
  function drehePol(s, b3, rho) {
    if (s.unpol) return;
    var E = pol3(s), c = Math.cos(rho), sn = Math.sin(rho), Eneu = [];
    var bxE = [
      kSub(kSk(E[2], b3[1]), kSk(E[1], b3[2])),
      kSub(kSk(E[0], b3[2]), kSk(E[2], b3[0])),
      kSub(kSk(E[1], b3[0]), kSk(E[0], b3[1]))
    ];
    for (var i = 0; i < 3; i++) Eneu.push(kAdd(kSk(E[i], c), kSk(bxE[i], sn)));
    polVon3(s, Eneu);
    polNorm(s);
  }
  /* Spiegelung an einer senkrechten Fläche mit Normale N (Tischebene) */
  function spiegelRichtung(d, N) { return vSub(d, vSk(N, 2 * vDot(d, N))); }
  function spiegelPol(s, N, dNeu) {
    var E = pol3(s), N3 = [N[0], 0, N[1]];
    var En = proj3(E, N3);
    var E2 = [kAdd(kSk(E[0], -1), kSk(En, 2 * N3[0])), kSk(E[1], -1), kAdd(kSk(E[2], -1), kSk(En, 2 * N3[2]))];
    s.d = dNeu;
    polVon3(s, E2);
  }
  /* Polarisationsbeschreibung: Stokes, Ellipse, Text */
  function polInfo(s) {
    if (s.unpol) return { unpol: true, text: "unpolarisiert", S: [1, 0, 0, 0], H: 0.5, V: 0.5 };
    var Eh = s.ph, Ev = s.pv;
    var S0 = kBet2(Eh) + kBet2(Ev), S1 = kBet2(Eh) - kBet2(Ev);
    var x = kMul(Eh, kKon(Ev));
    var S2 = 2 * x[0], S3 = -2 * x[1];
    var psi = 0.5 * Math.atan2(S2, S1) / GRAD;               // Neigung gegen die Waagerechte
    var chi = 0.5 * Math.asin(Math.max(-1, Math.min(1, S3 / (S0 || 1)))) / GRAD;
    var text;
    if (Math.abs(chi) > 43) text = "zirkular (" + (chi > 0 ? "links" : "rechts") + ")";
    else if (Math.abs(chi) < 2) {
      var ps = ((psi % 180) + 180) % 180;
      text = ps < 2 || ps > 178 ? "linear waagerecht (p)" : Math.abs(ps - 90) < 2 ? "linear senkrecht (s)" : "linear " + Math.round(psi) + "°";
    } else text = "elliptisch";
    return { text: text, S: [S0, S1, S2, S3], H: kBet2(Eh) / (S0 || 1), V: kBet2(Ev) / (S0 || 1), psi: psi, chi: chi };
  }

  /* ---------------------------------------------------------------------
     Bauteile: Hilfen für Flächen
     --------------------------------------------------------------------- */
  function rahmen(c) {
    var w = c.w * GRAD;
    return { m: [c.x, c.z], a: vWinkel(w), s: vSenk(vWinkel(w)) };
  }
  /* Linie durch m mit Normale n; halb = halbe Länge (Fassung), ap = halbe
     freie Öffnung (Licht außerhalb, aber auf der Fassung, wird geschluckt) */
  function linie(c, m, n, halb, wirk, opt) {
    var o = { art: "linie", c: c, m: m, n: vNorm(n), halb: halb, ap: halb, wirk: wirk };
    o.t = vSenk(o.n);
    if (opt) for (var k in opt) o[k] = opt[k];
    return o;
  }
  function bogen(c, mitte, R, achse, halbwinkel, wirk, opt) {
    var o = { art: "bogen", c: c, mz: mitte, R: R, achse: vNorm(achse), cosMax: Math.cos(halbwinkel), wirk: wirk };
    if (opt) for (var k in opt) o[k] = opt[k];
    return o;
  }
  /* Kasten (z. B. Strahlfalle): vier schluckende Linien */
  function kasten(c, b, t, wirk, opt) {
    var R = rahmen(c), out = [];
    out.push(linie(c, vAdd(R.m, vSk(R.a, b / 2)), R.a, t / 2, wirk, opt));
    out.push(linie(c, vAdd(R.m, vSk(R.a, -b / 2)), vSk(R.a, -1), t / 2, wirk, opt));
    out.push(linie(c, vAdd(R.m, vSk(R.s, t / 2)), R.s, b / 2, wirk, opt));
    out.push(linie(c, vAdd(R.m, vSk(R.s, -t / 2)), vSk(R.s, -1), b / 2, wirk, opt));
    return out;
  }
  function schlucke() { return []; }
  function cosEinfall(s, N) { return Math.abs(vDot(s.d, N)); }
  /* Leistungsverlust an einer Öffnung (rund, Radius ap) */
  function beschneide(s, tr, ap, f) {
    var ca = Math.max(0.05, cosEinfall(s, tr.f.n || tr.N));
    var wt = wVonQ(s.qt, lamMm(s), s.m2, s.n) / ca, ws = wVonQ(s.qs, lamMm(s), s.m2, s.n);
    var T = anteil1D(ap, tr.h, wt) * anteil1D(ap, s.y - (f && f.y0 || 0), ws);
    s.P *= T;
    return T;
  }

  /* Liste der Laser-Wellenlängen (Auswahl) */
  var LASER_LAM = [
    [405, "405 nm (violett)"], [450, "450 nm (blau)"], [461, "461 nm (Strontium, blau)"], [520, "520 nm (grün)"], [532, "532 nm (grün)"], [589, "589 nm (Natrium, gelb)"],
    [633, "633 nm (Helium-Neon, rot)"], [638, "638 nm (rot)"], [671, "671 nm (Lithium, rot)"], [689, "689 nm (Strontium, tiefrot)"],
    [767, "767 nm (Kalium, IR)"], [780, "780 nm (Rubidium, IR)"], [852, "852 nm (Cäsium, IR)"],
    [1064, "1064 nm (Nd:YAG, IR)"], [1550, "1550 nm (Telekom, IR)"]
  ];
  var GLAS_WAHL = [["bk7", "N-BK7 (Kronglas)"], ["f2", "F2 (Flintglas)"], ["sf11", "N-SF11 (Schwerflint)"], ["quarz", "Quarzglas"], ["wasser", "Wasser"], ["diamant", "Diamant"]];
  var POL_WAHL = [["0", "waagerecht (p)"], ["90", "senkrecht (s)"], ["45", "linear 45°"], ["-45", "linear −45°"], ["zl", "zirkular links"], ["zr", "zirkular rechts"]];

  
  function quellPol(wahl) {
    var r = Math.SQRT1_2;
    if (wahl === "zl") return { ph: [r, 0], pv: [0, r] };
    if (wahl === "zr") return { ph: [r, 0], pv: [0, -r] };
    var w = (parseFloat(wahl) || 0) * GRAD;
    return { ph: [Math.cos(w), 0], pv: [Math.sin(w), 0] };
  }

  /* ---------------------------------------------------------------------
     Wirkungen (Handler). Signatur: wirk(strahl, treffer, ctx) → [Strahlen]
     treffer: { p, t, h (Versatz längs der Fläche), N (Flächennormale), f }
     --------------------------------------------------------------------- */
  function wirkSpiegel(s, tr, ctx) {
    var f = tr.f, c = f.c, N = tr.N;
    var vorn = vDot(s.d, N) < 0;
    if (!vorn && !f.beidseitig) { ctx.schluck(c, s, "Rückseite"); return []; }
    var T = beschneide(s, tr, f.ap, f);
    var Rf = (c.p.refl === undefined ? 99 : c.p.refl) / 100;
    var cosA = cosEinfall(s, N);
    var tau = (c.tv || 0) * 1e-3;
    var d2 = spiegelRichtung(s.d, N);
    if (f.piezo) {                                            // Piezo verschiebt die Fläche um δ (nm)
      s.opl += 2 * cosA * f.piezo * 1e-6;
    }
    spiegelPol(s, N, d2);
    s.P *= Rf;
    s.ty = s.ty + 2 * tau * cosA * (vorn ? 1 : -1);
    if (f.krumm) {                                            // Hohlspiegel: f_t = R cos α/2, f_s = R/(2 cos α)
      var R = f.krumm;
      s.qt = qLinse(s.qt, R * cosA / 2);
      s.qs = qLinse(s.qs, R / (2 * Math.max(cosA, 0.05)));
      s.ty -= s.y / (R / (2 * Math.max(cosA, 0.05)));
    }
    wegDazu(s, c.name || ctx.name(c));
    return T > 1e-6 ? [s] : [];
  }

  /* dünne Linse: Ablenkung in Linsen-Koordinaten */
  function wirkLinse(s, tr, ctx) {
    var f = tr.f, c = f.c;
    var T = beschneide(s, tr, f.ap, f);
    var N = vDot(s.d, f.n) > 0 ? f.n : vSk(f.n, -1), t = vSenk(N);
    var dn = vDot(s.d, N), dt = vDot(s.d, t);
    var h = vDot(vSub(tr.p, f.m), t);
    var f0 = c.p.f;
    if (s.weiss && c.p.glas) f0 = f0 * (brechzahl(c.p.glas, 587.6) - 1) / (brechzahl(c.p.glas, s.lam) - 1);
    var sin2 = 1 - dn * dn, nGl = 1.5;
    var Ps = (1 / f0) * (1 + sin2 / (2 * nGl)), Pt = Ps / Math.max(dn * dn, 0.05);
    var zyl = c.p.zylinder;                                   // "t" = wirkt nur waagerecht, "s" = nur senkrecht
    if (zyl === "s") Pt = 0;
    if (zyl === "t") Ps = 0;
    var tan2 = dt / dn - h * Pt;
    s.d = vNorm(vAdd(N, vSk(t, tan2)));
    s.ty = s.ty - s.y * Ps;
    s.qt = Pt ? qLinse(s.qt, 1 / Pt) : s.qt;
    s.qs = Ps ? qLinse(s.qs, 1 / Ps) : s.qs;
    s.P *= 0.995;                                             // Restreflexion der Entspiegelung
    wegDazu(s, ctx.name(c));
    return T > 1e-6 ? [s] : [];
  }

  function wirkWelle(s, tr, ctx) {
    var f = tr.f, c = f.c;
    beschneide(s, tr, f.ap, f);
    var gamma = 2 * Math.PI * c.p.bruch * (c.p.lam0 || s.lam) / s.lam;
    verzoegere(s, f.t, (c.p.achse || 0) * GRAD, gamma);
    wegDazu(s, ctx.name(c));
    return [s];
  }
  function wirkPolarisator(s, tr, ctx) {
    var f = tr.f, c = f.c;
    beschneide(s, tr, f.ap, f);
    s.P *= polarisiere(s, f.t, (c.p.achse || 0) * GRAD, c.p.er || 1e4) * 0.98;
    wegDazu(s, ctx.name(c));
    return s.P > 0 ? [s] : [];
  }
  function wirkPockels(s, tr, ctx) {
    var f = tr.f, c = f.c;
    beschneide(s, tr, f.ap, f);
    verzoegere(s, f.t, 45 * GRAD, Math.PI * c.p.u / c.p.upi);
    wegDazu(s, ctx.name(c));
    return [s];
  }
  /* Faraday-Isolator: Eingangspolarisator, 45°-Drehung um die feste Achse a,
     Ausgangspolarisator bei 45°. Vorwärts durchlässig, rückwärts gesperrt. */
  function wirkIsolator(s, tr, ctx) {
    var f = tr.f, c = f.c, R = rahmen(c);
    beschneide(s, tr, f.ap, f);
    var vor = vDot(s.d, R.a) > 0, b3 = [R.a[0], 0, R.a[1]];
    var rho = (c.p.dreh === undefined ? 45 : c.p.dreh) * GRAD;
    var er = Math.pow(10, (c.p.isolation || 40) / 10);
    var ein = (c.p.eingang || 0) * GRAD;
    var nur = c.p.art === "rotator";
    if (nur) { drehePol(s, b3, rho); wegDazu(s, ctx.name(c)); return [s]; }
    var tq = R.s;
    // Drehung um +a um ρ bringt die Achse unter dem Winkel φ (von der
    // Waagerechten s nach oben) nach φ − ρ, denn a × s = −oben.
    if (vor) {
      s.P *= polarisiere(s, tq, ein, er);
      drehePol(s, b3, rho);
      s.P *= polarisiere(s, tq, ein - rho, er) * 0.92;
    } else {
      s.P *= polarisiere(s, tq, ein - rho, er);
      drehePol(s, b3, rho);
      s.P *= polarisiere(s, tq, ein, er) * 0.92;
    }
    wegDazu(s, ctx.name(c) + (vor ? "" : " (rückwärts)"));
    if (!vor) ctx.messe(c, { rueck: (ctx.messung(c).rueck || 0) + s.P });
    return s.P > 0 ? [s] : [];
  }

  /* AOM/AOD: Beugungsordnungen. K̂ = Schallrichtung (senkrecht zur Achse). */
  function aomDaten(c, lam) {
    var aod = c.typ === "aod";
    var v = c.p.v || (aod ? 650 : 4200);                       // m/s; TeO2 längs 4200, scher 650
    var freqs = [];
    if (aod && c.p.toene > 1) {
      var n = c.p.toene;
      for (var i = 0; i < n; i++) freqs.push(c.p.f + (i - (n - 1) / 2) * c.p.abstand);
    } else freqs.push(c.p.f);
    var lamm = lam * 1e-9;
    var trennung = freqs.map(function (fr) { return lamm * fr * 1e6 / v; });   // rad
    var psat = c.p.psat || 2.0;
    var etaMax = Math.pow(Math.sin(Math.PI / 2 * Math.sqrt(Math.min(c.p.prf / psat, 1))), 2);
    return { v: v, freqs: freqs, trennung: trennung, bragg: trennung.map(function (x) { return x / 2; }),
      etaMax: etaMax, akz: (c.p.akz || (aod ? 25 : 2.0)) * 1e-3 };
  }
  function sinc2(x) { if (Math.abs(x) < 1e-6) return 1; var s = Math.sin(x) / x; return s * s; }
  function wirkAOM(s, tr, ctx) {
    var f = tr.f, c = f.c, R = rahmen(c);
    beschneide(s, tr, f.ap, f);
    if (s.P <= 0) return [];
    var D = aomDaten(c, s.lam);
    var Khat = vSk(R.s, c.p.schall === "-" ? -1 : 1);
    var ax = vDot(s.d, R.a) >= 0 ? R.a : vSk(R.a, -1);
    var phi = Math.atan2(vDot(s.d, Khat), vDot(s.d, ax));     // Einfallswinkel zur Achse, positiv zur Schallrichtung
    var aus = [], rest = 1;
    var aktiv = c.p.an !== false && c.p.prf > 0;
    var anteil = 1 / D.freqs.length;
    var etaInfo = [];
    if (aktiv) {
      for (var i = 0; i < D.freqs.length; i++) {
        for (var m = -1; m <= 1; m += 2) {
          var dphi = phi + m * D.bragg[i];
          var eta = D.etaMax * sinc2(dphi / D.akz) * anteil;
          if (D.freqs.length === 1) etaInfo.push({ m: m, eta: eta, fehl: dphi });
          if (eta < 2e-4) continue;
          rest -= eta;
          var n = kopie(s);
          n.d = vNorm(vAdd(s.d, vSk(Khat, m * D.trennung[i])));
          n.nu = s.nu + m * D.freqs[i];
          n.P = s.P * eta;
          n.ordnung = (m > 0 ? "+" : "−") + "1";
          wegDazu(n, ctx.name(c) + " " + n.ordnung + ". Ordnung");
          aus.push(n);
        }
      }
    }
    s.P *= Math.max(rest, 0) * 0.98;                          // 0. Ordnung, 2 % Verlust im Kristall
    s.ordnung = "0";
    wegDazu(s, ctx.name(c) + (aktiv ? " 0. Ordnung" : ""));
    ctx.messe(c, { phi: phi, eta: etaInfo, D: D });
    aus.unshift(s);
    return aus;
  }

  /* Strahlteiler: Diagonale im Würfel */
  function wirkTeiler(s, tr, ctx) {
    var f = tr.f, c = f.c, N = tr.N;
    beschneide(s, tr, f.ap, f);
    var pbs = c.typ === "pbs";
    var t = kopie(s), r = kopie(s);
    var d2 = spiegelRichtung(s.d, N);
    if (pbs) {
      var er = c.p.er || 1000;
      if (s.unpol) {
        t.unpol = r.unpol = false;
        t.ph = [1, 0]; t.pv = [0, 0]; r.ph = [0, 0]; r.pv = [1, 0];
        t.P = s.P * 0.5 * 0.99; r.P = s.P * 0.5 * 0.99;
        spiegelPol(r, N, d2);
      } else {
        var Ph = kBet2(s.ph), Pv = kBet2(s.pv);

        t.ph = s.ph.slice(); t.pv = kSk(s.pv, 1 / Math.sqrt(er));
        t.P = s.P * polNorm(t) * 0.99;
        r.ph = kSk(s.ph, Math.sqrt(0.005)); r.pv = s.pv.slice();
        var pr = Pv + 0.005 * Ph;
        spiegelPol(r, N, d2);
        r.P = s.P * pr * 0.99;
        polNorm(r);
      }
    } else {
      var Rt = (c.p.teilung || 50) / 100;
      t.P = s.P * (1 - Rt) * 0.99; r.P = s.P * Rt * 0.99;
      if (!r.unpol) spiegelPol(r, N, d2); else r.d = d2;
    }
    // verlustfreier Teiler: von der Rückseite hat der Reflex das andere
    // Vorzeichen (r' = −r), sonst wäre die Energie nicht erhalten
    if (vDot(s.d, N) > 0) { r.ph = kSk(r.ph, -1); r.pv = kSk(r.pv, -1); }
    wegDazu(t, ctx.name(c) + " durch");
    wegDazu(r, ctx.name(c) + " gespiegelt");
    return [t, r];
  }

  /* Dichroitischer Spiegel: spiegelt kurze Wellenlängen, lässt lange durch
     (oder umgekehrt). Kante als weiche Stufe, 10 % bis 90 % in etwa 9 nm. */
  function dichroitR(c, lam) {
    var R = 1 / (1 + Math.exp((lam - c.p.kante) / 2));
    return c.p.art === "lang" ? 1 - R : R;
  }
  function wirkDichroit(s, tr, ctx) {
    var f = tr.f, c = f.c, N = tr.N;
    beschneide(s, tr, f.ap, f);
    var Rf = dichroitR(c, s.lam);
    var t = kopie(s), r = kopie(s);
    t.tiefe = r.tiefe = s.tiefe;
    t.P = s.P * (1 - Rf) * 0.99; r.P = s.P * Rf * 0.99;
    var d2 = spiegelRichtung(s.d, N);
    if (!r.unpol) spiegelPol(r, N, d2); else r.d = d2;
    wegDazu(t, ctx.name(c) + " durch");
    wegDazu(r, ctx.name(c) + " gespiegelt");
    return [t, r].filter(function (q) { return q.P > 1e-9; });
  }

  /* Blende (Iris), Verschluss, Messerschneide */
  function wirkBlende(s, tr, ctx) {
    var f = tr.f, c = f.c;
    if (c.typ === "verschluss" && !c.p.offen) { ctx.schluck(c, s, "zu"); return []; }
    var ap = (c.typ === "verschluss" ? c.p.oeffnung : c.p.d) / 2;
    var T = beschneide(s, tr, ap, f);
    ctx.messe(c, { T: T });
    if (T < 1e-4) { ctx.schluck(c, s, "geschlossen"); return []; }
    wegDazu(s, ctx.name(c));
    return [s];
  }
  function wirkMesser(s, tr, ctx) {
    var f = tr.f, c = f.c;
    var N = vDot(s.d, f.n) > 0 ? f.n : vSk(f.n, -1);
    var ca = Math.max(0.05, cosEinfall(s, f.n));
    var wt = wVonQ(s.qt, lamMm(s), s.m2, s.n) / ca;
    // Klinge bedeckt h > kante (in Bauteil-Koordinaten längs f.t)
    var u = tr.h - (c.p.kante || 0);
    var T = 0.5 * (1 - erf(Math.SQRT2 * u / wt));
    if (c.p.seite === "-") T = 1 - T;
    ctx.messe(c, { T: T });
    s.P *= T;
    if (s.P < 1e-9) return [];
    wegDazu(s, ctx.name(c) + (T < 0.98 ? " (beschnitten)" : ""));
    return [s];
  }

  /* Gitter: sin θ_m = sin θ_i + m λ/d */
  function wirkGitter(s, tr, ctx) {
    var f = tr.f, c = f.c;
    beschneide(s, tr, f.ap, f);
    var refl = c.p.art === "reflexion";
    var N = vDot(s.d, f.n) < 0 ? f.n : vSk(f.n, -1);          // N zeigt zum einfallenden Licht
    var t = vSenk(N);
    var sinI = vDot(s.d, t);
    var dGit = 1e6 / c.p.linien;                               // nm
    var eff = refl ? { "0": 0.2, "1": 0.55, "-1": 0.12, "2": 0.04, "-2": 0.03 } : { "0": 0.25, "1": 0.3, "-1": 0.3, "2": 0.04, "-2": 0.04 };
    var aus = [];
    for (var m = -2; m <= 2; m++) {
      var sm = sinI + m * s.lam / dGit;
      if (Math.abs(sm) >= 1) continue;
      var cm = Math.sqrt(1 - sm * sm);
      var n = kopie(s);
      var richt = refl ? vSk(N, 1) : vSk(N, -1);
      var dNeu = vNorm(vAdd(vSk(richt, cm), vSk(t, sm)));
      n.P = s.P * eff[String(m)];
      var ci = Math.sqrt(Math.max(1e-6, 1 - sinI * sinI));
      n.qt = kSk(s.qt, (cm / ci) * (cm / ci));                // anamorphe Breitenänderung cos θ_m/cos θ_i
      if (refl && !n.unpol) spiegelPol(n, N, dNeu);
      else { n.d = dNeu; if (!n.unpol) { polVon3(n, pol3(s)); polNorm(n); } }
      n.ordnung = String(m);
      wegDazu(n, ctx.name(c) + " " + m + ". Ordnung");
      if (n.P > 0) aus.push(n);
    }
    return aus;
  }

  /* Detektoren: schlucken und messen */
  function wirkDetektor(s, tr, ctx) {
    var f = tr.f, c = f.c;
    if (f.rueck) { ctx.schluck(c, s, "Gehäuse"); return []; }
    if (vDot(s.d, f.n) > 0 && !f.beidseitig) { ctx.schluck(c, s, "Rückseite"); return []; }
    var Pvor = s.P;
    var T = beschneide(s, tr, f.ap, f);
    ctx.treffe(c, s, tr, Pvor, T);
    return [];
  }

  /* Glaskörper: Brechung und Fresnel-Reflexion */
  function fresnel(n1, n2, cosI) {
    var sinI2 = 1 - cosI * cosI;
    var sinT2 = (n1 / n2) * (n1 / n2) * sinI2;
    var cosT = kWurzel([1 - sinT2, 0]);                       // komplex bei Totalreflexion
    var a = [n1 * cosI, 0], b = kSk(cosT, n2);
    var rs = kDiv(kSub(a, b), kAdd(a, b));
    var c1 = [n2 * cosI, 0], c2 = kSk(cosT, n1);
    var rp = kDiv(kSub(c1, c2), kAdd(c1, c2));                // Hecht: r_p(0) = −r_s(0)
    return { rs: rs, rp: rp, tir: sinT2 >= 1, cosT: cosT[0] };
  }
  function wirkGrenze(s, tr, ctx) {
    var f = tr.f, c = f.c;
    var innen = s.medium === c.id;
    var nGlas = brechzahl(c.p.glas || "bk7", s.lam);
    var n1 = innen ? nGlas : 1, n2 = innen ? 1 : nGlas;
    var N = vDot(s.d, tr.N) < 0 ? tr.N : vSk(tr.N, -1);       // zeigt gegen den Strahl
    var cosI = -vDot(s.d, N);
    var F = fresnel(n1, n2, cosI);
    var aus = [];
    // reflektiert
    var r = kopie(s);
    var d2 = spiegelRichtung(s.d, N);
    if (r.unpol) {
      r.P = s.P * 0.5 * (kBet2(F.rs) + kBet2(F.rp));
      r.d = d2;
    } else {
      var E = pol3(s), N3 = [N[0], 0, N[1]], En = proj3(E, N3);
      var Em = [kAdd(kSk(E[0], -1), kSk(En, 2 * N3[0])), kSk(E[1], -1), kAdd(kSk(E[2], -1), kSk(En, 2 * N3[2]))];
      r.d = d2;
      polVon3(r, Em);                                         // wie Metallspiegel: r_s = −1, r_p(Hecht) = +1
      r.pv = kMul(r.pv, kSk(F.rs, -1));
      r.ph = kMul(r.ph, F.rp);
      r.P = s.P * polNorm(r);
    }
    wegDazu(r, ctx.name(c) + (F.tir ? " Totalreflexion" : " Reflexion"));
    // Tropfen mit Wegwahl: nur Licht mit genau k Spiegelungen innen zeigen
    var k = c.typ === "tropfen" && c.p.wege !== "alle" ? +c.p.wege : 0;
    var nimmR = true, nimmT = true;
    if (k) {
      if (!innen) nimmR = false;
      else {
        nimmR = (s.innenRefl || 0) < k;
        nimmT = (s.innenRefl || 0) === k;
        r.innenRefl = (s.innenRefl || 0) + 1;
      }
    }
    if (r.P > 0 && nimmR) aus.push(r);
    if (!F.tir && nimmT) {
      var t = kopie(s);
      var cosT = F.cosT, eta = n1 / n2;
      t.d = vNorm(vAdd(vSk(s.d, eta), vSk(N, eta * cosI - cosT)));
      var Ts = 1 - kBet2(F.rs), Tp = 1 - kBet2(F.rp);
      if (t.unpol) t.P = s.P * 0.5 * (Ts + Tp);
      else {
        // e_h dreht stetig mit: p bleibt p, s bleibt s
        t.ph = kSk(s.ph, Math.sqrt(Math.max(Tp, 0)));
        t.pv = kSk(s.pv, Math.sqrt(Math.max(Ts, 0)));
        t.P = s.P * polNorm(t);
      }
      // Gauß: ebene schräge Fläche, dazu Brechkraft einer gekrümmten Fläche
      t.qt = kSk(s.qt, (n2 / n1) * (cosT * cosT) / (cosI * cosI));
      t.qs = kSk(s.qs, n2 / n1);
      // gekrümmte Fläche: ABCD = [[1, 0], [C, n₁/n₂]], C = −(n₂ − n₁)/(n₂ R)
      var C = 0;
      if (f.krumm) {
        var Rk = f.krumm * (innen ? -1 : 1);                  // > 0: Mittelpunkt auf der Austrittsseite
        C = -(n2 - n1) / (n2 * Rk);
        t.qt = kInv(kAdd([C, 0], kInv(t.qt)));
        t.qs = kInv(kAdd([C, 0], kInv(t.qs)));
      }
      t.ty = t.ty * n1 / n2 + C * t.y;
      t.n = n2;
      t.medium = innen ? null : c.id;
      if (k && !innen) { t.innenRefl = 0; t.minRel = 1e-7; }
      wegDazu(t, ctx.name(c) + (innen ? " (raus)" : " (rein)"));
      if (t.P > 0) aus.push(t);
    }
    return aus;
  }

  /* Faserkoppler: Kopplung berechnen, Licht am anderen Ende ausgeben */
  function kopplerModeQ(fa, lam, fL, defokus) {
    var lamm = lam * 1e-6;
    var mf = modenfeld(fa, lam);
    var wf = mf.w * 1e-3;                                     // mm
    var q = [0, Math.PI * wf * wf / lamm];                     // an der Faserstirn
    q = kAdd(q, [fL + (defokus || 0) * 1e-3, 0]);              // bis zur Linse
    q = qLinse(q, fL);
    return { q: q, w: wf, mf: mf };
  }
  /* 1D-Überlapp zweier Gauß-Felder: einfallend q1 (Versatz dx, Kipp th),
     Zielmode q2 (beide in Richtung Faser laufend) */
  function ueberlapp1D(q1, q2, dx, th, lamm, m2) {
    var k = 2 * Math.PI / lamm;
    var a1 = kMul([0, k / 2], kInv(q1)), a2 = kMul([0, k / 2], kInv(q2));
    if (m2 > 1.05) {                                           // M² > 1: nur grob über die Breite
      a1 = [a1[0] / m2, a1[1]];
    }
    var A = kAdd(a1, kKon(a2));
    var B = kAdd(kSk(a1, 2 * dx), [0, -k * th]);       // Kipp: Phase exp(−ik θ x)
    var C = kSk(a1, -dx * dx);
    var ex = kAdd(kDiv(kMul(B, B), kSk(A, 4)), C);
    var eta = 2 * Math.sqrt(a1[0] * a2[0]) / Math.sqrt(kBet2(A)) * Math.exp(2 * ex[0]);
    return Math.max(0, Math.min(1, eta));
  }
  function kopplung(s, c, tr) {
    var fa = faser(c.p.faser);
    var fL = c.p.fl || 11;
    var lamm = lamMm(s);
    var R = rahmen(c);
    var achse = vSk(R.a, -1);                                  // Licht läuft gegen a in den Koppler
    var dx = tr.h;                                             // längs f.t = senk(a)
    var th = Math.atan2(vDot(s.d, R.s), vDot(s.d, achse));
    var tau = (c.tv || 0) * 1e-3;
    var dy = s.y - (c.p.hoehe || 0) * 1e-3, thy = s.ty + tau;
    var info = { faser: fa, fL: fL, dx: dx, th: th, dy: dy, thy: thy };
    var mf = modenfeld(fa, s.lam);
    info.mf = mf;
    var Tfresnel = 0.965;                                     // Geprüft 2026-12-30 (nachgerechnet in Python): unbeschichtete Stirnfläche ~3,5 %
    if (fa.art === "mm") {
      var wIn = wVonQ(s.qt, lamm, s.m2), wInS = wVonQ(s.qs, lamm, s.m2);
      var spot = s.m2 * lamm * fL / (Math.PI * Math.max(wIn, 1e-6));   // Fleckradius im Fokus
      var aKern = fa.a * 1e-3;
      var Tk = anteil1D(aKern * 0.886, fL * Math.tan(th), spot) * anteil1D(aKern * 0.886, fL * thy, spot);
      var thNA = Math.asin(fa.na);
      var Tn = anteil1D(thNA, dx / fL, Math.max(wIn, 1e-6) / fL) * anteil1D(thNA, dy / fL, Math.max(wInS, 1e-6) / fL);
      info.eta = Tk * Tn * Tfresnel;
      info.teile = { kern: Tk, na: Tn };
      info.spot = spot;
      info.kegel = Math.atan(wIn / fL);
      return info;
    }
    var Z = kopplerModeQ(fa, s.lam, fL, c.p.fokus || 0);
    var qZiel = [-Z.q[0], Z.q[1]];                             // zeitumgekehrt: −q*
    info.qZiel = qZiel;
    info.wZiel = wVonQ(qZiel, lamm);
    var et = ueberlapp1D(s.qt, qZiel, dx, th, lamm, s.m2);
    var es = ueberlapp1D(s.qs, qZiel, dy, thy, lamm, s.m2);
    var nurForm = ueberlapp1D(s.qt, qZiel, 0, 0, lamm, s.m2) * ueberlapp1D(s.qs, qZiel, 0, 0, lamm, s.m2);
    var Tlinse = anteil1D((KOPPLER_LINSEN_CA(fL)) / 2, dx, wVonQ(s.qt, lamm, s.m2)) * anteil1D(KOPPLER_LINSEN_CA(fL) / 2, dy, wVonQ(s.qs, lamm, s.m2));
    info.teile = { form: nurForm, lage: (et * es) / Math.max(nurForm, 1e-12), linse: Tlinse };
    info.eta = et * es * Tfresnel * Tlinse * (mf.biegeverlust ? 0.3 : 1);
    if (!mf.einmodig) info.eta *= 1;                          // mehrmodig: Licht kommt durch, aber nicht als Gauß-Mode
    return info;
  }
  function KOPPLER_LINSEN_CA(f) {
    var best = KOPPLER_LINSEN[0];
    for (var i = 0; i < KOPPLER_LINSEN.length; i++) if (Math.abs(KOPPLER_LINSEN[i].f - f) < Math.abs(best.f - f)) best = KOPPLER_LINSEN[i];
    return Math.abs(best.f - f) < 0.3 ? best.ca : Math.min(10, Math.max(2, 0.5 * f));
  }
  /* Strahl am Faserende c austreten lassen */
  function faserAusgang(c, lam, P, opt) {
    var fa = faser(c.p.faser), fL = c.p.fl || 11, R = rahmen(c);
    var lamm = lam * 1e-6;
    var tau = (c.tv || 0) * 1e-3;
    var start = vAdd(R.m, vSk(R.a, 14));
    var o = { p: start, d: R.a, lam: lam, P: P, y: (c.p.hoehe || 0) * 1e-3, ty: tau };
    if (fa.art === "mm") {
      var a = fa.a * 1e-3;
      var m2 = Math.max(1, Math.PI * a * fa.na / lamm * 0.7);   // grob: gefüllter Kern und NA
      var wA = fL * Math.tan(Math.asin(fa.na)) * 0.7;
      // Taille an der Linse mit wA, Divergenz aus Kern/f
      o.m2 = m2;
      o.qt = qVonTaille(wA, 0, lamm, m2);
      o.qs = o.qt.slice();
      o.unpol = true;
      // Speckle: Die vielen Moden interferieren am Ausgang zu einem Körnchen-Muster.
      // Die Saat folgt der Lage der Faser (drift), damit sich das Muster beim Bewegen ändert.
      o.speckle = 1 + Math.abs(c.p.drift || 0) * 3;
    } else {
      var Z = kopplerModeQ(fa, lam, fL, c.p.fokus || 0);
      o.qt = Z.q.slice(); o.qs = Z.q.slice();
    }
    if (opt) for (var k in opt) if (o[k] === undefined || k === "ph" || k === "pv" || k === "unpol" || k === "koh" || k === "nu" || k === "opl" || k === "weg" || k === "quelle" || k === "speckle") o[k] = opt[k];
    return neuerStrahl(o);
  }
  /* Polarisation nach der Faser: PM = Achsen bleiben, Phase zwischen ihnen
     driftet; SM = feste, zufällige Doppelbrechung (ändert sich beim
     Bewegen der Faser); MM = unpolarisiert */
  function faserPol(c, partner, s) {
    var fa = faser(c.p.faser);
    var Rin = rahmen(c), Rout = rahmen(partner);
    var out = { unpol: false };
    if (fa.art === "mm" || s.unpol) { out.unpol = true; out.ph = [1, 0]; out.pv = [0, 0]; return out; }
    var keyIn = (c.p.schluessel || 0) * GRAD, keyOut = (partner.p.schluessel || 0) * GRAD;
    // Eingang: Komponenten entlang der langsamen (Schlüssel) und schnellen Achse
    var A = achseImStrahl(Rin.s, keyIn, s.d), E = pol3(s);
    var El = proj3(E, A.f), Es = proj3(E, A.g);
    var phase = (c.p.drift || 0) + (partner.p.drift || 0);
    if (fa.art === "pm") {
      var xt = 0.03;                                          // Geprüft 2026-12-30 (nachgerechnet in Python): Übersprechen −30 dB → Amplitude 0,03
      var El2 = kAdd(El, kSk(Es, xt)), Es2 = kMul(kAdd(Es, kSk(El, -xt)), kExpI(phase * 7.3));
      var B = achseImStrahl(Rout.s, keyOut, Rout.a);
      var E2 = setze3(El2, B.f, Es2, B.g);
      var t = { d: Rout.a, ph: [0, 0], pv: [0, 0] };
      polVon3(t, E2);
      out.ph = t.ph; out.pv = t.pv;
      out.per = kBet2(El) / Math.max(kBet2(Es), 1e-12);
    } else {
      // feste Zufalls-Doppelbrechung (unitäre 2×2-Matrix aus der Drift-Saat)
      var a1 = 1.3 + phase * 2.1, a2 = 0.7 + phase * 1.7, a3 = 2.2 + phase * 0.9;
      var cA = Math.cos(a1), sA = Math.sin(a1);
      var u11 = kMul([cA, 0], kExpI(a2)), u12 = kMul([sA, 0], kExpI(a3));
      var u21 = kMul([-sA, 0], kExpI(-a3)), u22 = kMul([cA, 0], kExpI(-a2));
      var B2 = achseImStrahl(Rout.s, 0, Rout.a);
      var Eo1 = kAdd(kMul(u11, El), kMul(u12, Es)), Eo2 = kAdd(kMul(u21, El), kMul(u22, Es));
      var t2 = { d: Rout.a, ph: [0, 0], pv: [0, 0] };
      polVon3(t2, setze3(Eo1, B2.f, Eo2, B2.g));
      out.ph = t2.ph; out.pv = t2.pv;
    }
    var n = Math.sqrt(kBet2(out.ph) + kBet2(out.pv)) || 1;
    out.ph = kSk(out.ph, 1 / n); out.pv = kSk(out.pv, 1 / n);
    return out;
  }
  function wirkKoppler(s, tr, ctx) {
    var f = tr.f, c = f.c;
    if (f.rueck) { ctx.schluck(c, s, "Gehäuse"); return []; }
    var R = rahmen(c);
    if (vDot(s.d, R.a) > 0) { ctx.schluck(c, s, "Rückseite"); return []; }
    var info = kopplung(s, c, tr);
    var Pin = s.P, Pf = s.P * info.eta;
    ctx.treffe(c, s, tr, Pin, info.eta, info);
    var partner = ctx.bauteil(c.p.partner);
    if (c.typ === "faserquelle" || !partner) return [];
    if (Pf < 1e-7) return [];
    var pol = faserPol(c, partner, s);
    var laenge = c.p.laenge || 2000;
    var aus = {
      ph: pol.ph, pv: pol.pv, unpol: pol.unpol, nu: s.nu, koh: s.koh,
      opl: s.opl + 1.46 * laenge, weg: s.weg, quelle: s.quelle, P0: s.P0
    };
    // Mehrmodenfaser: Speckle-Muster hängt von der Lage der ganzen Faser ab (beide Enden)
    if (faser(c.p.faser).art === "mm") aus.speckle = 1 + Math.abs((c.p.drift || 0) + (partner.p.drift || 0)) * 3;
    var n = faserAusgang(partner, s.lam, Pf * 0.98, aus);
    n.tiefe = s.tiefe + 1;
    wegDazu(n, "Faser → " + ctx.name(partner));
    ctx.messe(partner, { aus: Pf * 0.98, per: pol.per });
    return [n];
  }

  /* ---------------------------------------------------------------------
     Bauteil-Katalog. props: [id, Name, Art, …]
       {id, name, art: "zahl", min, max, schritt, einheit}
       {id, name, art: "wahl", werte: [[wert, text]…]}
       {id, name, art: "schalter"}
     --------------------------------------------------------------------- */
  var KATALOG = {};
  function typ(id, def) { def.id = id; KATALOG[id] = def; }

  typ("laser", {
    name: "Laser", gruppe: "quelle", kurz: "Laser",
    info: "Ein Diodenlaser mit kollimiertem Gauß-Strahl. Stell Wellenlänge, Leistung, Strahldurchmesser und Polarisation ein.",
    groesse: [100, 40],
    props: [
      { id: "lam", name: "Wellenlänge", art: "wahl", werte: LASER_LAM, zahl: true },
      { id: "P", name: "Leistung", art: "zahl", min: 0.1, max: 2000, schritt: 0.1, einheit: "mW", log: true },
      { id: "dm", name: "Strahldurchmesser (1/e²)", art: "zahl", min: 0.2, max: 10, schritt: 0.05, einheit: "mm" },
      { id: "m2", name: "Strahlqualität M²", art: "zahl", min: 1, max: 5, schritt: 0.05, einheit: "" },
      { id: "pol", name: "Polarisation", art: "wahl", werte: POL_WAHL },
      { id: "an", name: "Eingeschaltet", art: "schalter" }
    ],
    standard: { lam: 780, P: 20, dm: 2, m2: 1, pol: "0", an: true },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, vAdd(R.m, vSk(R.a, 50)), R.a, 15, function (s, tr, ctx) {
        ctx.messe(c, { rueck: (ctx.messung(c).rueck || 0) + s.P });
        return [];
      }, { laserFront: true })].concat(kasten(c, 99, 38, function (s, tr, ctx) { ctx.schluck(c, s, "Gehäuse"); return []; }).slice(1));
    },
    quelle: function (c, ctx) {
      if (!c.p.an) return [];
      var R = rahmen(c), lamm = c.p.lam * 1e-6;
      var pol = quellPol(c.p.pol);
      var w0 = c.p.dm / 2;
      var q = qVonTaille(w0, 0, lamm, c.p.m2);
      var s = neuerStrahl({ p: vAdd(R.m, vSk(R.a, 50.5)), d: R.a, lam: c.p.lam, P: c.p.P, ph: pol.ph, pv: pol.pv, qt: q, qs: q.slice(), m2: c.p.m2, quelle: c.id, ty: (c.tv || 0) * 1e-3 });
      wegDazu(s, ctx.name(c));
      return [s];
    }
  });

  typ("weisslicht", {
    name: "Weißlicht", gruppe: "quelle", kurz: "Lampe",
    info: "Eine Lampe mit Spalt und Kollimator. Ihr Licht enthält alle Farben von 400 bis 700 nm und ist unpolarisiert.",
    groesse: [80, 50],
    props: [
      { id: "farben", name: "Zahl der Farben", art: "zahl", min: 3, max: 40, schritt: 1, einheit: "" },
      { id: "breite", name: "Bündelbreite", art: "zahl", min: 0, max: 160, schritt: 0.5, einheit: "mm" },
      { id: "strahlen", name: "Strahlen nebeneinander", art: "zahl", min: 1, max: 41, schritt: 1, einheit: "" },
      { id: "an", name: "Eingeschaltet", art: "schalter" }
    ],
    standard: { farben: 18, breite: 0, strahlen: 1, an: true },
    flaechen: function (c) { return kasten(c, 78, 48, function (s, tr, ctx) { ctx.schluck(c, s, "Gehäuse"); return []; }); },
    quelle: function (c, ctx) {
      if (!c.p.an) return [];
      var R = rahmen(c), out = [], nf = Math.round(c.p.farben), ns = Math.round(c.p.strahlen);
      var koh = naechsteKoh++;
      for (var j = 0; j < ns; j++) {
        var off = ns > 1 ? (j / (ns - 1) - 0.5) * c.p.breite : 0;
        for (var i = 0; i < nf; i++) {
          var lam = 400 + (nf > 1 ? i / (nf - 1) : 0.5) * 300;
          var q = qVonTaille(1, 0, lam * 1e-6, 1);
          var s = neuerStrahl({ p: vAdd(vAdd(R.m, vSk(R.a, 40.5)), vSk(R.s, off)), d: R.a, lam: lam, P: 10 / (nf * ns), unpol: true, qt: q, weiss: true, koh: koh + i, quelle: c.id });
          wegDazu(s, ctx.name(c));
          out.push(s);
        }
      }
      return out;
    }
  });

  typ("faserquelle", {
    name: "Faser-Auskoppler (Laser)", gruppe: "quelle", kurz: "Auskoppler",
    info: "Licht eines Lasers, der nicht auf dem Tisch steht, kommt über eine Glasfaser. Die Asphäre im Auskoppler macht daraus einen parallelen Gauß-Strahl. Sein Durchmesser folgt aus dem Modenfeld der Faser und der Brennweite: D = 4λf/(π·MFD).",
    groesse: [40, 30],
    props: [
      { id: "lam", name: "Wellenlänge", art: "wahl", werte: LASER_LAM, zahl: true },
      { id: "P", name: "Leistung aus der Faser", art: "zahl", min: 0.1, max: 1000, schritt: 0.1, einheit: "mW", log: true },
      { id: "faser", name: "Faser", art: "wahl", werte: FASERN.map(function (f) { return [f.id, f.name]; }) },
      { id: "fl", name: "Linse im Auskoppler", art: "wahl", werte: KOPPLER_LINSEN.map(function (l) { return [l.f, l.name]; }), zahl: true },
      { id: "fokus", name: "Faser-Abstand zum Fokus", art: "zahl", min: -100, max: 100, schritt: 1, einheit: "µm" },
      { id: "pol", name: "Polarisation", art: "wahl", werte: POL_WAHL },
      { id: "an", name: "Eingeschaltet", art: "schalter" }
    ],
    standard: { lam: 780, P: 30, faser: "pm780", fl: 11, fokus: 0, pol: "0", an: true },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, vAdd(R.m, vSk(R.a, 14)), R.a, 12, function (s, tr, ctx) {
        ctx.messe(c, { rueck: (ctx.messung(c).rueck || 0) + s.P }); return [];
      })];
    },
    quelle: function (c, ctx) {
      if (!c.p.an) return [];
      var pol = quellPol(c.p.pol);
      var s = faserAusgang(c, c.p.lam, c.p.P, { ph: pol.ph, pv: pol.pv, quelle: c.id });
      if (faser(c.p.faser).art === "mm") { s.unpol = true; }
      wegDazu(s, ctx.name(c));
      return [s];
    }
  });

  typ("spiegel", {
    name: "Planspiegel", gruppe: "spiegel", kurz: "Spiegel",
    info: "Ein dielektrischer Spiegel in einer Halterung mit zwei Justierschrauben (waagerecht und senkrecht). Einfallswinkel gleich Ausfallswinkel.",
    groesse: [30, 14], justier: true,
    props: [
      { id: "d", name: "Durchmesser", art: "wahl", werte: [[12.7, "½ Zoll (12,7 mm)"], [25.4, "1 Zoll (25,4 mm)"], [50.8, "2 Zoll (50,8 mm)"]], zahl: true },
      { id: "refl", name: "Reflexion", art: "zahl", min: 0, max: 100, schritt: 0.1, einheit: "%" },
      { id: "piezo", name: "Piezo-Verschiebung", art: "zahl", min: 0, max: 2000, schritt: 1, einheit: "nm" },
      { id: "beschichtung", name: "Beschichtung", art: "wahl", werte: [["dielektrisch", "dielektrisch"], ["silber", "Silber"], ["gold", "Gold"]] },
      { id: "beidseitig", name: "Beidseitig verspiegelt", art: "schalter" }
    ],
    standard: { d: 25.4, refl: 99.5, piezo: 0, beschichtung: "dielektrisch", beidseitig: false },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, R.m, R.a, c.p.d / 2, wirkSpiegel, { piezo: c.p.piezo || 0, beidseitig: !!c.p.beidseitig })];
    }
  });

  typ("dspiegel", {
    name: "D-Spiegel", gruppe: "spiegel", kurz: "D-Spiegel",
    info: "Ein halber Spiegel mit scharfer gerader Kante. Damit trennt man zwei dicht nebeneinander laufende Strahlen, zum Beispiel Hin- und Rückweg.",
    groesse: [26, 14], justier: true,
    props: [{ id: "seite", name: "Spiegelhälfte", art: "wahl", werte: [["+", "rechts"], ["-", "links"]] }],
    standard: { seite: "+" },
    flaechen: function (c) {
      var R = rahmen(c), sg = c.p.seite === "-" ? -1 : 1;
      return [linie(c, vAdd(R.m, vSk(R.s, sg * 6.35)), R.a, 6.35, wirkSpiegel)];
    }
  });

  typ("hohlspiegel", {
    name: "Hohlspiegel", gruppe: "spiegel", kurz: "Hohlspiegel",
    info: "Ein sphärischer Konkavspiegel mit Krümmungsradius R. Er bündelt parallel einfallendes Licht im Brennpunkt f = R/2. Steht ein Punkt im Krümmungsmittelpunkt, wird jeder Strahl von dort in sich zurückgeworfen.",
    groesse: [30, 16], justier: true,
    props: [
      { id: "R", name: "Krümmungsradius", art: "wahl", werte: [[50, "50 mm (f = 25)"], [100, "100 mm (f = 50)"], [150, "150 mm (f = 75)"], [200, "200 mm (f = 100)"], [300, "300 mm (f = 150)"], [500, "500 mm (f = 250)"], [1000, "1000 mm (f = 500)"]], zahl: true },
      { id: "d", name: "Durchmesser", art: "wahl", werte: [[12.7, "½ Zoll"], [25.4, "1 Zoll"], [50.8, "2 Zoll"]], zahl: true },
      { id: "refl", name: "Reflexion", art: "zahl", min: 0, max: 100, schritt: 0.1, einheit: "%" }
    ],
    standard: { R: 200, d: 25.4, refl: 99.5 },
    flaechen: function (c) {
      var R = rahmen(c), Rk = c.p.R;
      var mz = vAdd(R.m, vSk(R.a, Rk));                        // Krümmungsmittelpunkt vor dem Spiegel
      var hw = Math.asin(Math.min(0.99, c.p.d / 2 / Rk));
      return [bogen(c, mz, Rk, vSk(R.a, -1), hw, wirkSpiegel, { krumm: Rk, ap: c.p.d / 2 })];
    }
  });

  typ("retro", {
    name: "Winkelspiegel (Retroreflektor)", gruppe: "spiegel", kurz: "Retro",
    info: "Zwei Spiegel im rechten Winkel. Ein Strahl kommt genau antiparallel zurück, versetzt um den doppelten Abstand von der Mittelkante, egal wie das Bauteil gedreht ist.",
    groesse: [40, 24],
    props: [],
    standard: {},
    flaechen: function (c) {
      var R = rahmen(c), out = [];
      // zwei Spiegel unter ±45° zur Achse, Kante bei m, Öffnung nach +a
      for (var sg = -1; sg <= 1; sg += 2) {
        var mitte = vAdd(R.m, vAdd(vSk(R.a, 7), vSk(R.s, sg * 7)));
        var n = vNorm(vAdd(R.a, vSk(R.s, -sg)));
        out.push(linie(c, mitte, n, 9.9, wirkSpiegel));
      }
      return out;
    }
  });

  typ("linse", {
    name: "Linse", gruppe: "linse", kurz: "Linse",
    info: "Eine dünne, entspiegelte Linse. Sammellinsen (f > 0) bündeln, Zerstreuungslinsen (f < 0) weiten auf. Ein paralleler Strahl wird im Abstand f fokussiert; dort ist er am dünnsten: w₀ = λf/(π w).",
    groesse: [26, 10],
    props: [
      { id: "f", name: "Brennweite", art: "wahl", werte: [[-100, "−100 mm"], [-75, "−75 mm"], [-50, "−50 mm"], [-25, "−25 mm"], [25, "25 mm"], [30, "30 mm"], [40, "40 mm"], [50, "50 mm"], [60, "60 mm"], [75, "75 mm"], [100, "100 mm"], [125, "125 mm"], [150, "150 mm"], [200, "200 mm"], [250, "250 mm"], [300, "300 mm"], [400, "400 mm"], [500, "500 mm"], [750, "750 mm"], [1000, "1000 mm"]], zahl: true },
      { id: "d", name: "Durchmesser", art: "wahl", werte: [[12.7, "½ Zoll"], [25.4, "1 Zoll"], [50.8, "2 Zoll"]], zahl: true },
      { id: "zylinder", name: "Form", art: "wahl", werte: [["", "sphärisch (rund)"], ["t", "Zylinderlinse waagerecht"], ["s", "Zylinderlinse senkrecht"]] },
      { id: "glas", name: "Glas (Farbfehler bei Weißlicht)", art: "wahl", werte: GLAS_WAHL }
    ],
    standard: { f: 100, d: 25.4, zylinder: "", glas: "bk7" },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, R.m, R.a, c.p.d / 2 + 2, wirkLinse, { ap: c.p.d / 2 * 0.9 })];
    }
  });

  typ("welle", {
    name: "Wellenplatte", gruppe: "pol", kurz: "λ/2",
    info: "Ein doppelbrechendes Plättchen. Licht, das parallel zur langsamen Achse schwingt, wird um einen Bruchteil der Wellenlänge verzögert. λ/2 dreht lineare Polarisation um das Doppelte des Achswinkels, λ/4 macht aus linear unter 45° zirkular.",
    groesse: [26, 8],
    props: [
      { id: "bruch", name: "Verzögerung", art: "wahl", werte: [[0.5, "λ/2"], [0.25, "λ/4"], [0.125, "λ/8"], [1, "λ (volle Welle)"]], zahl: true },
      { id: "achse", name: "Achswinkel (schnelle Achse)", art: "zahl", min: -180, max: 180, schritt: 0.5, einheit: "°" },
      { id: "lam0", name: "Ausgelegt für", art: "wahl", werte: LASER_LAM, zahl: true },
      { id: "motor", name: "Motor (dreht von selbst)", art: "wahl", werte: [[0, "aus"], [12, "langsam"], [45, "schnell"]], zahl: true }
    ],
    standard: { bruch: 0.5, achse: 0, lam0: 780, motor: 0 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 14, wirkWelle, { ap: 11 })]; }
  });

  typ("polarisator", {
    name: "Polarisator", gruppe: "pol", kurz: "Pol",
    info: "Lässt nur die Schwingungsrichtung entlang seiner Durchlassachse durch. Hinter zwei Polarisatoren unter dem Winkel θ bleibt der Anteil cos²θ übrig (Gesetz von Malus).",
    groesse: [26, 8],
    props: [
      { id: "achse", name: "Durchlassachse", art: "zahl", min: -180, max: 180, schritt: 0.5, einheit: "°" },
      { id: "er", name: "Extinktion", art: "wahl", werte: [[100, "100 : 1 (Folie)"], [1000, "1000 : 1"], [100000, "100 000 : 1 (Glan-Taylor)"]], zahl: true },
      { id: "motor", name: "Motor (dreht von selbst)", art: "wahl", werte: [[0, "aus"], [12, "langsam"], [45, "schnell"]], zahl: true }
    ],
    standard: { achse: 0, er: 1000, motor: 0 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 14, wirkPolarisator, { ap: 11 })]; }
  });

  typ("pbs", {
    name: "Polarisationsstrahlteiler (PBS)", gruppe: "teiler", kurz: "PBS",
    info: "Ein Würfel aus zwei Prismen mit einer dielektrischen Schicht auf der Diagonale: p-Licht (waagerecht schwingend) geht gerade durch, s-Licht (senkrecht) wird um 90° umgelenkt.",
    groesse: [26, 26],
    props: [
      { id: "s", name: "Kantenlänge", art: "wahl", werte: [[10, "10 mm"], [12.7, "½ Zoll"], [25.4, "1 Zoll"]], zahl: true },
      { id: "er", name: "Extinktion (durch)", art: "wahl", werte: [[100, "100 : 1"], [1000, "1000 : 1"], [10000, "10 000 : 1"]], zahl: true }
    ],
    standard: { s: 12.7, er: 1000 },
    flaechen: function (c) {
      var R = rahmen(c), S = c.p.s;
      var n = vNorm(vSub(R.a, R.s));
      return [linie(c, R.m, n, S * Math.SQRT1_2, wirkTeiler, { beidseitig: true })];
    }
  });

  typ("bs", {
    name: "Strahlteiler (Würfel)", gruppe: "teiler", kurz: "BS",
    info: "Ein nicht polarisierender Strahlteiler: Ein Teil des Lichts geht durch, der Rest wird um 90° umgelenkt.",
    groesse: [26, 26],
    props: [
      { id: "teilung", name: "Reflektierter Anteil", art: "zahl", min: 0, max: 100, schritt: 1, einheit: "%" },
      { id: "s", name: "Kantenlänge", art: "wahl", werte: [[12.7, "½ Zoll"], [25.4, "1 Zoll"]], zahl: true }
    ],
    standard: { teilung: 50, s: 12.7 },
    flaechen: function (c) {
      var R = rahmen(c), S = c.p.s;
      return [linie(c, R.m, vNorm(vSub(R.a, R.s)), S * Math.SQRT1_2, wirkTeiler, { beidseitig: true })];
    }
  });

  typ("aom", {
    name: "AOM", gruppe: "ao", kurz: "AOM",
    info: "Akustooptischer Modulator: Ein Piezo schickt eine Schallwelle durch einen Kristall. An ihr wird Licht gebeugt und dabei um die Schallfrequenz verschoben (Doppler). Erfüllt der Einfallswinkel die Bragg-Bedingung, landet fast alles in einer Ordnung.",
    groesse: [40, 24],
    props: [
      { id: "f", name: "Frequenz", art: "zahl", min: 20, max: 400, schritt: 0.1, einheit: "MHz" },
      { id: "prf", name: "HF-Leistung", art: "zahl", min: 0, max: 3, schritt: 0.01, einheit: "W" },
      { id: "psat", name: "Leistung für 100 %", art: "zahl", min: 0.2, max: 5, schritt: 0.1, einheit: "W" },
      { id: "ap", name: "Aktive Apertur", art: "zahl", min: 0.3, max: 6, schritt: 0.1, einheit: "mm" },
      { id: "akz", name: "Bragg-Akzeptanz δ", art: "zahl", min: 0.3, max: 30, schritt: 0.1, einheit: "mrad" },
      { id: "v", name: "Schallgeschwindigkeit", art: "wahl", werte: [[4200, "TeO₂ längs (4200 m/s)"], [5960, "Quarz (5960 m/s)"], [3630, "PbMoO₄ (3630 m/s)"], [650, "TeO₂ scher (650 m/s)"]], zahl: true },
      { id: "schall", name: "Schall läuft nach", art: "wahl", werte: [["+", "rechts"], ["-", "links"]] },
      { id: "an", name: "HF an", art: "schalter" }
    ],
    standard: { f: 80, prf: 1.0, psat: 1.6, ap: 2, akz: 2.0, v: 4200, schall: "+", an: true },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 11, wirkAOM, { ap: c.p.ap / 2 })]; }
  });

  typ("aod", {
    name: "AOD", gruppe: "ao", kurz: "AOD",
    info: "Akustooptischer Deflektor: wie ein AOM, aber mit langsamer Scherwelle und großer Bandbreite. Die Ablenkung θ = λf/v folgt der Frequenz, so wird der Strahl ohne bewegte Teile geschwenkt. Mehrere Töne zugleich ergeben mehrere Strahlen, zum Beispiel für Reihen optischer Pinzetten.",
    groesse: [44, 26],
    props: [
      { id: "f", name: "Mittenfrequenz", art: "zahl", min: 40, max: 120, schritt: 0.1, einheit: "MHz" },
      { id: "toene", name: "Zahl der Töne", art: "zahl", min: 1, max: 9, schritt: 1, einheit: "" },
      { id: "abstand", name: "Abstand der Töne", art: "zahl", min: 0.5, max: 15, schritt: 0.1, einheit: "MHz" },
      { id: "prf", name: "HF-Leistung", art: "zahl", min: 0, max: 3, schritt: 0.01, einheit: "W" },
      { id: "psat", name: "Leistung für 100 %", art: "zahl", min: 0.2, max: 5, schritt: 0.1, einheit: "W" },
      { id: "ap", name: "Aktive Apertur", art: "zahl", min: 1, max: 10, schritt: 0.1, einheit: "mm" },
      { id: "akz", name: "Bragg-Akzeptanz δ", art: "zahl", min: 1, max: 60, schritt: 0.5, einheit: "mrad" },
      { id: "v", name: "Schallgeschwindigkeit", art: "wahl", werte: [[650, "TeO₂ scher (650 m/s)"], [4200, "TeO₂ längs (4200 m/s)"]], zahl: true },
      { id: "schall", name: "Schall läuft nach", art: "wahl", werte: [["+", "rechts"], ["-", "links"]] },
      { id: "an", name: "HF an", art: "schalter" }
    ],
    standard: { f: 75, toene: 1, abstand: 4, prf: 1.0, psat: 1.6, ap: 6, akz: 25, v: 650, schall: "+", an: true },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 13, wirkAOM, { ap: c.p.ap / 2 })]; }
  });

  typ("pockels", {
    name: "Pockelszelle (EOM)", gruppe: "pol", kurz: "EOM",
    info: "Ein Kristall, dessen Doppelbrechung von der angelegten Spannung abhängt: eine Wellenplatte zum Einstellen. Bei der Halbwellenspannung U_π wirkt er wie λ/2. Zwischen zwei Polarisatoren wird daraus ein schneller Lichtschalter.",
    groesse: [44, 22],
    props: [
      { id: "u", name: "Spannung", art: "zahl", min: 0, max: 1000, schritt: 1, einheit: "V" },
      { id: "upi", name: "Halbwellenspannung U_π", art: "zahl", min: 50, max: 1000, schritt: 1, einheit: "V" }
    ],
    standard: { u: 0, upi: 250 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 11, wirkPockels, { ap: 2 })]; }
  });

  typ("isolator", {
    name: "Faraday-Isolator", gruppe: "pol", kurz: "Isolator",
    info: "Eine optische Diode: Polarisator, Faraday-Rotator (45° im Magnetfeld) und zweiter Polarisator unter 45°. Die Faraday-Drehung hängt nur vom Magnetfeld ab, nicht von der Laufrichtung. Darum addieren sich hin und zurück 90°, und der Rückweg ist gesperrt.",
    groesse: [60, 34],
    props: [
      { id: "art", name: "Bauart", art: "wahl", werte: [["isolator", "Isolator"], ["rotator", "nur Faraday-Rotator"]] },
      { id: "dreh", name: "Faraday-Drehung", art: "zahl", min: 0, max: 90, schritt: 0.5, einheit: "°" },
      { id: "eingang", name: "Eingangspolarisator", art: "zahl", min: -90, max: 90, schritt: 1, einheit: "°" },
      { id: "isolation", name: "Isolation", art: "zahl", min: 10, max: 60, schritt: 1, einheit: "dB" }
    ],
    standard: { art: "isolator", dreh: 45, eingang: 0, isolation: 38 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 16, wirkIsolator, { ap: 2.5 })]; }
  });

  typ("koppler", {
    name: "Glasfaser mit zwei Kopplern", gruppe: "faser", kurz: "Koppler",
    info: "Ein Faserkoppler: Eine Asphäre fokussiert den Strahl auf die Faserstirn. Licht kommt nur in die Faser, wenn Größe, Lage, Winkel und Fokus des Strahls zur Mode der Faser passen. Was hineinkommt, tritt am anderen Ende wieder aus. Einmodenfasern (gelb) liefern einen sauberen Gauß-Strahl, verdrehen aber die Polarisation, sobald sich die Faser biegt. PM-Fasern (blau) erhalten lineare Polarisation entlang ihrer Achse (Schlüssel). Mehrmodenfasern (orange) nehmen Licht leicht auf, geben es aber unpolarisiert und als körniges Speckle-Muster wieder ab.",
    groesse: [34, 30], justier: true,
    props: [
      { id: "faser", name: "Faser", art: "wahl", werte: FASERN.map(function (f) { return [f.id, f.name]; }), gemeinsam: true },
      { id: "fl", name: "Linse im Koppler", art: "wahl", werte: KOPPLER_LINSEN.map(function (l) { return [l.f, l.name]; }), zahl: true },
      { id: "fokus", name: "Faser-Abstand zum Fokus", art: "zahl", min: -200, max: 200, schritt: 1, einheit: "µm" },
      { id: "hoehe", name: "Höhe des Kopplers", art: "zahl", min: -1000, max: 1000, schritt: 5, einheit: "µm" },
      { id: "schluessel", name: "Schlüssel (PM-Achse)", art: "zahl", min: -90, max: 90, schritt: 1, einheit: "°" },
      { id: "laenge", name: "Faserlänge", art: "zahl", min: 100, max: 20000, schritt: 100, einheit: "mm", gemeinsam: true },
      { id: "wackeln", name: "Faser wackelt (von selbst)", art: "schalter" }
    ],
    standard: { faser: "pm780", fl: 11, fokus: 0, hoehe: 0, schluessel: 0, laenge: 2000, drift: 0, wackeln: false },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, vAdd(R.m, vSk(R.a, 14)), R.a, 12, wirkKoppler)].concat(
        kasten(c, 27, 30, function (s, tr, ctx) { ctx.schluck(c, s, "Gehäuse"); return []; }).slice(1));
    }
  });

  typ("blende", {
    name: "Irisblende", gruppe: "blende", kurz: "Iris",
    info: "Eine verstellbare runde Öffnung. Sie schneidet die Ränder des Strahls ab und hilft beim Justieren: Läuft der Strahl durch zwei Blenden, liegt er auf einer Linie.",
    groesse: [40, 8],
    props: [{ id: "d", name: "Öffnung", art: "zahl", min: 0.3, max: 25, schritt: 0.1, einheit: "mm" }],
    standard: { d: 6 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 20, wirkBlende)]; }
  });

  typ("verschluss", {
    name: "Verschluss (Shutter)", gruppe: "blende", kurz: "Shutter",
    info: "Ein mechanischer Verschluss mit fester Öffnung. Offen lässt er den Strahl durch, geschlossen blockt er ihn ganz.",
    groesse: [44, 16],
    props: [
      { id: "offen", name: "Offen", art: "schalter" },
      { id: "oeffnung", name: "Öffnung", art: "wahl", werte: [[1, "1 mm"], [2, "2 mm"], [3, "3 mm"], [6, "6 mm"], [12.7, "½ Zoll"], [25.4, "1 Zoll"]], zahl: true }
    ],
    standard: { offen: true, oeffnung: 6 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 20, wirkBlende)]; }
  });

  typ("messer", {
    name: "Messerschneide / Strahlblock", gruppe: "blende", kurz: "Klinge",
    info: "Eine Rasierklinge auf einem Verschiebetisch. Sie blockt alles auf einer Seite ihrer Kante, etwa eine unerwünschte Beugungsordnung. Fährt man sie durch den Strahl und misst dahinter die Leistung, bekommt man den Strahlradius (Messerschneiden-Verfahren).",
    groesse: [30, 8],
    props: [
      { id: "kante", name: "Lage der Kante", art: "zahl", min: -12, max: 12, schritt: 0.01, einheit: "mm" },
      { id: "seite", name: "Klinge auf der Seite", art: "wahl", werte: [["+", "rechts"], ["-", "links"]] }
    ],
    standard: { kante: 0, seite: "+" },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 13, wirkMesser)]; }
  });

  typ("falle", {
    name: "Strahlfalle", gruppe: "detektor", kurz: "Falle",
    info: "Schluckt Licht sicher. Jeder Strahl, den du nicht brauchst, sollte in einer Strahlfalle enden.",
    groesse: [24, 24],
    props: [],
    standard: {},
    flaechen: function (c) { return kasten(c, 22, 22, wirkDetektor, { ap: 11, beidseitig: true }); }
  });

  typ("photodiode", {
    name: "Photodiode / Leistungsmesser", gruppe: "detektor", kurz: "PD",
    info: "Misst die Leistung, die auf ihre Fläche fällt. Treffen zwei Strahlen mit verschiedener Frequenz, schwankt die Leistung im Takt der Differenzfrequenz (Schwebung).",
    groesse: [24, 16],
    props: [{ id: "flaeche", name: "Sensordurchmesser", art: "wahl", werte: [[0.5, "0,5 mm (schnell)"], [3, "3 mm"], [9.5, "9,5 mm (Leistungsmesser)"]], zahl: true }],
    standard: { flaeche: 9.5 },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, vAdd(R.m, vSk(R.a, 4)), R.a, 11, wirkDetektor, { ap: c.p.flaeche / 2 })];
    }
  });

  typ("kamera", {
    name: "Strahlkamera", gruppe: "detektor", kurz: "Kamera",
    info: "Eine Kamera ohne Objektiv: Der Strahl fällt direkt auf den Sensor. Sie zeigt das Strahlprofil und misst den Durchmesser bei 1/e². Treffen sich Strahlen derselben Quelle, siehst du Interferenzstreifen.",
    groesse: [30, 30],
    props: [{ id: "feld", name: "Bildfeld", art: "wahl", werte: [[1, "1 mm"], [2, "2 mm"], [5, "5 mm"], [8, "8 mm"], [15, "15 mm"]], zahl: true }],
    standard: { feld: 5 },
    flaechen: function (c) {
      var R = rahmen(c);
      return [linie(c, vAdd(R.m, vSk(R.a, 10)), R.a, 14, wirkDetektor, { ap: c.p.feld / 2 })];
    }
  });

  typ("schirm", {
    name: "Schirm", gruppe: "detektor", kurz: "Schirm",
    info: "Eine weiße Karte. Sie zeigt, wo Licht auftrifft, mit den Farben, die ankommen. Die Polarisation sieht man auf einer Karte nicht; mit dem Schalter „Polarisation anzeigen“ zeichnet der Schirm sie ein, wie es ein Polarimeter messen würde: Strich = linear, Kreis = zirkular, Ellipse dazwischen.",
    groesse: [80, 4],
    props: [
      { id: "b", name: "Breite", art: "zahl", min: 20, max: 300, schritt: 5, einheit: "mm" },
      { id: "pol", name: "Polarisation anzeigen", art: "schalter" }
    ],
    standard: { b: 80, pol: false },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, c.p.b / 2, wirkDetektor, { beidseitig: true, ap: c.p.b / 2 })]; }
  });

  typ("gitter", {
    name: "Beugungsgitter", gruppe: "dispersion", kurz: "Gitter",
    info: "Viele feine Linien. Jede Wellenlänge wird in eigene Richtungen gebeugt: sin θ_m = sin θ_e + mλ/d. Damit zerlegen Spektrometer das Licht.",
    groesse: [26, 8],
    props: [
      { id: "linien", name: "Linien pro mm", art: "wahl", werte: [[100, "100 /mm"], [300, "300 /mm"], [600, "600 /mm"], [1200, "1200 /mm"], [1800, "1800 /mm"]], zahl: true },
      { id: "art", name: "Bauart", art: "wahl", werte: [["transmission", "Durchlicht"], ["reflexion", "Reflexion (geblazt)"]] }
    ],
    standard: { linien: 600, art: "transmission" },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 13, wirkGitter, { ap: 12.5 })]; }
  });

  /* Glaskörper: Flächen nach außen orientiert */
  function koerper(c, punkte) {
    var R = rahmen(c), out = [];
    var P = punkte.map(function (q) { return vAdd(R.m, vAdd(vSk(R.a, q[0]), vSk(R.s, q[1]))); });
    for (var i = 0; i < P.length; i++) {
      var A = P[i], B = P[(i + 1) % P.length];
      var m = vSk(vAdd(A, B), 0.5), t = vNorm(vSub(B, A));
      var n = [t[1], -t[0]];                                  // nach außen bei Umlauf gegen den Uhrzeiger
      if (vDot(n, vSub(m, R.m)) < 0) n = vSk(n, -1);
      out.push(linie(c, m, n, vLen(vSub(B, A)) / 2, wirkGrenze, { glas: true }));
    }
    return out;
  }
  typ("prisma", {
    name: "Prisma", gruppe: "dispersion", kurz: "Prisma",
    info: "Ein gleichseitiges Glasprisma. Blaues Licht wird stärker gebrochen als rotes (Dispersion), darum fächert weißes Licht zu einem Spektrum auf.",
    groesse: [40, 40], glas: true,
    props: [
      { id: "glas", name: "Glas", art: "wahl", werte: GLAS_WAHL },
      { id: "s", name: "Kantenlänge", art: "zahl", min: 10, max: 80, schritt: 1, einheit: "mm" },
      { id: "winkel", name: "Brechender Winkel", art: "zahl", min: 20, max: 90, schritt: 1, einheit: "°" }
    ],
    standard: { glas: "f2", s: 40, winkel: 60 },
    flaechen: function (c) {
      var S = c.p.s, a = c.p.winkel * GRAD;
      // Spitze bei +s (oben), Basis unten; brechender Winkel a an der Spitze
      var h = S * Math.cos(a / 2), b = S * Math.sin(a / 2);
      var pkt = [[0, h * 2 / 3], [-b, -h / 3], [b, -h / 3]].map(function (q) { return [q[0], q[1]]; });
      return koerper(c, pkt.map(function (q) { return [q[0], q[1]]; }));
    }
  });
  typ("block", {
    name: "Glasblock", gruppe: "dispersion", kurz: "Block",
    info: "Ein rechteckiger Glasblock. Ein schräger Strahl wird beim Eintritt zum Lot hin und beim Austritt wieder weg gebrochen: Er kommt parallel, aber seitlich versetzt heraus.",
    groesse: [40, 25], glas: true,
    props: [
      { id: "glas", name: "Glas", art: "wahl", werte: GLAS_WAHL },
      { id: "b", name: "Länge", art: "zahl", min: 2, max: 120, schritt: 1, einheit: "mm" },
      { id: "t", name: "Breite", art: "zahl", min: 2, max: 80, schritt: 1, einheit: "mm" }
    ],
    standard: { glas: "bk7", b: 40, t: 25 },
    flaechen: function (c) { var b = c.p.b / 2, t = c.p.t / 2; return koerper(c, [[-b, -t], [b, -t], [b, t], [-b, t]]); }
  });
  typ("halbzylinder", {
    name: "Halbzylinder", gruppe: "dispersion", kurz: "Halbrund",
    info: "Ein halbrunder Glaskörper. Ein Strahl auf den Mittelpunkt der geraden Seite trifft die runde Seite immer senkrecht. So siehst du Brechung, Grenzwinkel und Totalreflexion an der geraden Fläche.",
    groesse: [50, 26], glas: true,
    props: [
      { id: "glas", name: "Glas", art: "wahl", werte: GLAS_WAHL },
      { id: "r", name: "Radius", art: "zahl", min: 10, max: 60, schritt: 1, einheit: "mm" }
    ],
    standard: { glas: "bk7", r: 25 },
    flaechen: function (c) {
      var R = rahmen(c), r = c.p.r;
      return [
        linie(c, R.m, vSk(R.s, -1), r, wirkGrenze, { glas: true }),
        bogen(c, R.m, r, R.s, Math.PI / 2 - 1e-4, wirkGrenze, { glas: true, kreis: true })
      ];
    }
  });
  typ("dicklinse", {
    name: "Dicke Glaslinse", gruppe: "dispersion", kurz: "Bikonvex",
    info: "Eine echte bikonvexe Linse aus zwei Kugelflächen, Strahl für Strahl mit dem Brechungsgesetz gerechnet. Randstrahlen werden stärker gebrochen (sphärische Aberration) und Blau stärker als Rot (Farbfehler).",
    groesse: [14, 50], glas: true,
    props: [
      { id: "glas", name: "Glas", art: "wahl", werte: GLAS_WAHL },
      { id: "R", name: "Krümmungsradius", art: "zahl", min: 20, max: 300, schritt: 1, einheit: "mm" },
      { id: "d", name: "Durchmesser", art: "zahl", min: 10, max: 60, schritt: 1, einheit: "mm" }
    ],
    standard: { glas: "bk7", R: 60, d: 40 },
    flaechen: function (c) {
      var R = rahmen(c), Rk = Math.max(c.p.R, c.p.d / 2 + 0.5), h = c.p.d / 2;
      var sag = Rk - Math.sqrt(Rk * Rk - h * h);
      var hw = Math.asin(h / Rk);
      var dicke = 2 * sag + 1;
      // Fläche 1 (Seite −a): Mittelpunkt bei +a·(Rk − dicke/2); Fläche 2 gespiegelt
      var m1 = vAdd(R.m, vSk(R.a, Rk - dicke / 2)), m2 = vAdd(R.m, vSk(R.a, -(Rk - dicke / 2)));
      return [
        bogen(c, m1, Rk, vSk(R.a, -1), hw, wirkGrenze, { glas: true, kreis: true, krumm: Rk }),
        bogen(c, m2, Rk, R.a, hw, wirkGrenze, { glas: true, kreis: true, krumm: Rk })
      ];
    }
  });

  typ("tropfen", {
    name: "Wassertropfen", gruppe: "dispersion", kurz: "Tropfen",
    info: "Eine Kugel aus Wasser, hier im Schnitt durch die Mitte. Sonnenlicht wird beim Eintritt gebrochen, innen gespiegelt und beim Austritt noch einmal gebrochen. Weil Blau etwas stärker gebrochen wird als Rot, kommt jede Farbe unter einem eigenen Winkel zurück: Rot unter 42°, Violett unter 40,5°. Das ist der Regenbogen.",
    groesse: [80, 80], glas: true, groesseVon: function (c) { return [2 * c.p.r, 2 * c.p.r]; },
    props: [
      { id: "r", name: "Radius", art: "zahl", min: 5, max: 55, schritt: 1, einheit: "mm" },
      { id: "wege", name: "Zeige", art: "wahl", werte: [["alle", "alle Lichtwege"], ["1", "nur Hauptregenbogen (1 Spiegelung innen)"], ["2", "nur Nebenregenbogen (2 Spiegelungen)"]] },
      { id: "glas", name: "Stoff", art: "wahl", werte: GLAS_WAHL }
    ],
    standard: { r: 40, wege: "1", glas: "wasser" },
    flaechen: function (c) {
      var R = rahmen(c);
      return [bogen(c, R.m, c.p.r, R.a, Math.PI, wirkGrenze, { glas: true, kreis: true })];
    }
  });
  typ("lichtleiter", {
    name: "Gebogener Glasstab", gruppe: "dispersion", kurz: "Glasstab",
    info: "Ein gebogener Stab aus Glas. Das Licht trifft die Wände so flach, dass es nicht hinaus kann (Totalreflexion), und folgt der Biegung. Genauso führen Glasfasern Licht um Ecken und über Kontinente.",
    groesse: [40, 140], glas: true, groesseVon: function (c) { return [40, 2 * c.p.R]; },
    props: [
      { id: "R", name: "Biegeradius", art: "zahl", min: 25, max: 160, schritt: 1, einheit: "mm" },
      { id: "bogen", name: "Bogen", art: "zahl", min: 20, max: 300, schritt: 5, einheit: "°" },
      { id: "dicke", name: "Dicke", art: "zahl", min: 3, max: 30, schritt: 0.5, einheit: "mm" },
      { id: "glas", name: "Glas", art: "wahl", werte: GLAS_WAHL }
    ],
    standard: { R: 70, bogen: 180, dicke: 10, glas: "bk7" },
    flaechen: function (c) {
      var Rr = rahmen(c), Rm = c.p.R, d = Math.min(c.p.dicke, Rm * 1.5), hw = c.p.bogen / 2 * GRAD;
      var mz = vAdd(Rr.m, vSk(Rr.a, -Rm));                   // Mitte des Bogens; Scheitel bei der Bauteil-Mitte
      var out = [
        bogen(c, mz, Rm + d / 2, Rr.a, hw, wirkGrenze, { glas: true, kreis: true }),
        bogen(c, mz, Math.max(Rm - d / 2, 0.5), Rr.a, hw, wirkGrenze, { glas: true, kreis: true })
      ];
      [-1, 1].forEach(function (sg) {
        var u = vDreh(Rr.a, sg * hw);
        out.push(linie(c, vAdd(mz, vSk(u, Rm)), vDreh(u, sg * Math.PI / 2), d / 2, wirkGrenze, { glas: true }));
      });
      return out;
    }
  });
  typ("dichroit", {
    name: "Farbteiler (dichroitischer Spiegel)", gruppe: "teiler", kurz: "Farbteiler",
    info: "Eine Glasplatte mit vielen dünnen Schichten. Sie spiegelt Licht unterhalb einer Kanten-Wellenlänge und lässt längere Wellen durch (oder umgekehrt). So legt man Laser verschiedener Farbe auf einen Strahl oder trennt sie wieder.",
    groesse: [30, 10],
    props: [
      { id: "kante", name: "Kante", art: "zahl", min: 420, max: 1100, schritt: 1, einheit: "nm" },
      { id: "art", name: "Spiegelt", art: "wahl", werte: [["kurz", "kurze Wellen (Blau-Seite)"], ["lang", "lange Wellen (Rot-Seite)"]] }
    ],
    standard: { kante: 567, art: "kurz" },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, 13, wirkDichroit, { ap: 12, beidseitig: true })]; }
  });
  typ("zielscheibe", {
    name: "Zielscheibe", gruppe: "ziel", kurz: "Ziel",
    info: "Eine Scheibe mit Lichtsensor. Sie leuchtet auf, sobald genug Licht auf ihre Mitte fällt.",
    groesse: [30, 10],
    props: [{ id: "d", name: "Durchmesser", art: "wahl", werte: [[10, "10 mm"], [20, "20 mm"], [30, "30 mm"]], zahl: true }],
    standard: { d: 20 },
    flaechen: function (c) { var R = rahmen(c); return [linie(c, R.m, R.a, c.p.d / 2 + 3, wirkDetektor, { ap: c.p.d / 2, beidseitig: true })]; }
  });
  typ("wand", {
    name: "Wand", gruppe: "ziel", kurz: "Wand",
    info: "Eine schwarze Wand. Sie schluckt jedes Licht, das sie trifft.",
    groesse: [10, 100], groesseVon: function (c) { return [c.p.t, c.p.b]; },
    props: [
      { id: "b", name: "Länge", art: "zahl", min: 10, max: 400, schritt: 5, einheit: "mm" },
      { id: "t", name: "Dicke", art: "zahl", min: 4, max: 40, schritt: 1, einheit: "mm" }
    ],
    standard: { b: 100, t: 10 },
    flaechen: function (c) { return kasten(c, c.p.t, c.p.b, function (s, tr, ctx) { ctx.schluck(c, s, "Wand"); return []; }); }
  });

  /* Gruppen der Palette */
  var GRUPPEN = [
    { id: "quelle", name: "Lichtquellen" },
    { id: "spiegel", name: "Spiegel" },
    { id: "linse", name: "Linsen" },
    { id: "teiler", name: "Strahlteiler" },
    { id: "pol", name: "Polarisation" },
    { id: "ao", name: "Akustooptik" },
    { id: "faser", name: "Glasfaser" },
    { id: "blende", name: "Blenden" },
    { id: "dispersion", name: "Glas, Wasser, Gitter" },
    { id: "detektor", name: "Messen" },
    { id: "ziel", name: "Spiel" }
  ];

  /* ---------------------------------------------------------------------
     Strahlverfolgung
     --------------------------------------------------------------------- */
  function schnitt(s, f) {
    var p = s.p, d = s.d;
    if (f.art === "linie") {
      var den = vDot(d, f.n);
      if (Math.abs(den) < 1e-12) return null;
      var t = vDot(vSub(f.m, p), f.n) / den;
      if (t <= 1e-6) return null;
      var pt = vAdd(p, vSk(d, t));
      var h = vDot(vSub(pt, f.m), f.t);
      if (Math.abs(h) > f.halb) return null;
      return { t: t, p: pt, h: h, N: f.n, f: f };
    }
    // Kreisbogen
    var oc = vSub(p, f.mz);
    var b = vDot(oc, d), cc = vDot(oc, oc) - f.R * f.R;
    var disk = b * b - cc;
    if (disk < 0) return null;
    var sq = Math.sqrt(disk), best = null;
    var ts = [-b - sq, -b + sq];
    for (var i = 0; i < 2; i++) {
      var tt = ts[i];
      if (tt <= 1e-6) continue;
      var q = vAdd(p, vSk(d, tt));
      var r = vSk(vSub(q, f.mz), 1 / f.R);
      if (vDot(r, f.achse) < f.cosMax) continue;
      var N = f.kreis ? r : vSk(r, -1);                       // Glas: nach außen; Spiegel: zum Mittelpunkt
      var hb = vKreuz(f.achse, r) * f.R;
      best = { t: tt, p: q, h: hb, N: N, f: f };
      break;
    }
    return best;
  }

  /* Aufbau: { bauteile: [ {id, typ, x, z, w, tv, p:{…}} ], tisch: {b, t} } */
  function verfolge(aufbau, opt) {
    opt = opt || {};
    var MAXSEG = opt.maxSeg || 2500;
    var bauteile = aufbau.bauteile;
    var nachId = {};
    bauteile.forEach(function (c) { nachId[c.id] = c; });
    var flaechen = [];
    var zaehl = {};
    bauteile.forEach(function (c) {
      var K = KATALOG[c.typ];
      if (!K) return;
      zaehl[c.typ] = (zaehl[c.typ] || 0) + 1;
      try { K.flaechen(c).forEach(function (f) { flaechen.push(f); }); } catch (e) { /* defekte Werte überspringen */ }
    });
    var messungen = {};
    function messung(c) { return messungen[c.id] || (messungen[c.id] = { treffer: [], geschluckt: 0 }); }
    var ctx = {
      name: function (c) { return c.name || (KATALOG[c.typ] ? KATALOG[c.typ].kurz : c.typ); },
      bauteil: function (id) { return nachId[id]; },
      messung: messung,
      messe: function (c, werte) { var m = messung(c); for (var k in werte) m[k] = werte[k]; },
      schluck: function (c, s, warum) { messung(c).geschluckt += s.P; },
      treffe: function (c, s, tr, Pvor, T, info) {
        var m = messung(c);
        m.treffer.push({ s: s, h: tr.h, N: tr.N, f: tr.f, Pvor: Pvor, T: T, info: info });
      }
    };
    var schlange = [];
    var quellP = 0;
    bauteile.forEach(function (c) {
      var K = KATALOG[c.typ];
      if (K && K.quelle) K.quelle(c, ctx).forEach(function (s) { schlange.push(s); quellP = Math.max(quellP, s.P); });
    });
    var segmente = [];
    var minP = opt.minP || 2e-5;
    var tb = aufbau.tisch || { b: 900, t: 600 };
    var rand = 60;
    var kopf = 0;
    while (kopf < schlange.length && segmente.length < MAXSEG) {
      var s = schlange[kopf++];
      if (s.P < (s.minRel || (s.weiss ? 3e-3 : minP)) * s.P0 || s.tiefe > 80) continue;
      var best = null;
      for (var i = 0; i < flaechen.length; i++) {
        var f = flaechen[i];
        if (f === s.letzte && !f.kreis) { continue; }
        var tr = schnitt(s, f);
        if (!tr) continue;
        if (f === s.letzte && tr.t < 1e-3) continue;
        if (!best || tr.t < best.t) best = tr;
      }
      var L;
      if (best) L = best.t;
      else {
        // bis zum Tischrand (mit Rand)
        var tmax = 4000;
        var xs = [-tb.b / 2 - rand, tb.b / 2 + rand], zs = [-tb.t / 2 - rand, tb.t / 2 + rand];
        if (s.d[0] > 1e-9) tmax = Math.min(tmax, (xs[1] - s.p[0]) / s.d[0]);
        if (s.d[0] < -1e-9) tmax = Math.min(tmax, (xs[0] - s.p[0]) / s.d[0]);
        if (s.d[1] > 1e-9) tmax = Math.min(tmax, (zs[1] - s.p[1]) / s.d[1]);
        if (s.d[1] < -1e-9) tmax = Math.min(tmax, (zs[0] - s.p[1]) / s.d[1]);
        L = Math.max(0, tmax);
      }
      var seg = { s: s, L: L, ende: vAdd(s.p, vSk(s.d, L)), treffer: best, frei: !best, nr: segmente.length };
      segmente.push(seg);
      if (!best) continue;
      var s2 = kopie(s);
      s2.tiefe = s.tiefe;
      s2.p = best.p.slice();
      s2.qt = kAdd(s.qt, [L / 1, 0]);
      s2.qs = kAdd(s.qs, [L / 1, 0]);
      s2.y = s.y + s.ty * L;
      s2.opl = s.opl + s.n * L;
      var neu;
      try { neu = best.f.wirk(s2, best, ctx) || []; } catch (e) { neu = []; if (opt.fehler) opt.fehler(e); }
      seg.kinder = [];
      for (var j = 0; j < neu.length; j++) {
        neu[j].letzte = best.f;
        neu[j].elternSeg = seg.nr;
        if (!neu[j].tiefe || neu[j].tiefe <= s.tiefe) neu[j].tiefe = s.tiefe + 1;
        schlange.push(neu[j]);
      }
    }
    return { segmente: segmente, messungen: messungen, flaechen: flaechen, abgebrochen: kopf < schlange.length, quellP: quellP };
  }

  /* Strahl am Ort z längs eines Segments */
  function strahlBei(seg, z) {
    var s = seg.s, lamm = lamMm(s);
    var qt = kAdd(s.qt, [z, 0]), qs = kAdd(s.qs, [z, 0]);
    return { wt: wVonQ(qt, lamm, s.m2, s.n), ws: wVonQ(qs, lamm, s.m2, s.n), y: s.y + s.ty * z, qt: qt, qs: qs };
  }
  /* Beschreibung eines Segments für die Anzeige */
  function segmentInfo(seg) {
    var s = seg.s, lamm = lamMm(s);
    var a = strahlBei(seg, 0), e = strahlBei(seg, seg.L);
    var tt = tailleVonQ(s.qt, lamm, s.m2, s.n), ts = tailleVonQ(s.qs, lamm, s.m2, s.n);
    return {
      P: s.P, lam: s.lam, nu: s.nu, pol: polInfo(s), L: seg.L,
      dAnfang: [2 * a.wt, 2 * a.ws], dEnde: [2 * e.wt, 2 * e.ws],
      tailleT: tt, tailleS: ts,
      divergenz: s.m2 * lamm / (Math.PI * tt.w0 * s.n),
      weg: wegText(s.weg), n: s.n, weiss: s.weiss, unpol: s.unpol, ordnung: s.ordnung, m2: s.m2,
      y: s.y, ty: s.ty
    };
  }

  /* ---------------------------------------------------------------------
     Kamerabild: Feld aller Treffer auf dem Sensor (Interferenz)
     treffer: aus messungen[id].treffer; c: Kamera; N: Bildpunkte je Seite
     Rückgabe: { bild: Float32Array N·N·3 (Farbe), max, dx, dy (1/e²-Durchmesser
     aus zweiten Momenten, D4σ), schwerpunkt, gruppen }
     --------------------------------------------------------------------- */
  function kameraBild(c, treffer, N, feld) {
    N = N || 96;
    feld = feld || (c.p.feld || 5);
    var R = rahmen(c);
    var bild = new Float32Array(N * N * 3);
    var I = new Float32Array(N * N);

    var gruppen = {};
    treffer.forEach(function (tr) {
      var s = tr.s;
      if (s.P <= 0) return;
      var key = s.weiss ? "w" + s.lam + "_" + Math.random() : s.koh + "_" + s.lam + "_" + Math.round(s.nu * 1000);
      (gruppen[key] = gruppen[key] || []).push(tr);
    });
    var px = feld / N;
    var keys = Object.keys(gruppen);
    var Pges = 0;
    keys.forEach(function (key) {
      var g = gruppen[key];
      var lam = g[0].s.lam, lamm = lam * 1e-6, k = 2 * Math.PI / lamm;
      var farbe = lamFarbe(lam);
      var Ex = new Float32Array(N * N * 2), Ey = new Float32Array(N * N * 2);
      g.forEach(function (tr) {
        var s = tr.s;
        Pges += s.P;
        var t = tr.f.t;                                        // Sensor-Waagerechte
        var u0 = tr.h, v0 = s.y;
        var dn = -vDot(s.d, tr.f.n), dt = vDot(s.d, t);
        var th = Math.atan2(dt, Math.max(dn, 1e-6));
        var cosA = Math.max(0.05, dn);
        var iqt = kInv(s.qt), iqs = kInv(s.qs);
        // Feldvektor: Anteile waagerecht (t) und senkrecht
        var E3 = pol3(s), et = proj3(E3, [t[0], 0, t[1]]), ev = E3[1];
        if (s.unpol) { et = [Math.SQRT1_2, 0]; ev = [Math.SQRT1_2, 0]; }
        var wt = wVonQ(s.qt, lamm, s.m2), ws = wVonQ(s.qs, lamm, s.m2);
        var amp = Math.sqrt(2 * s.P / (Math.PI * wt * ws) * cosA);
        var ph0 = -k * s.opl;                                  // Konvention exp(−ikz): Feld ∝ exp(−ik[z + r²/2q + θu])
        for (var j = 0; j < N; j++) {
          var v = (N / 2 - j - 0.5) * px - v0;
          var av = [(k / 2) * v * v * iqs[1], -(k / 2) * v * v * iqs[0] - k * s.ty * v];    // −ik v²/(2q): Re = (k/2)v² Im(1/q) < 0
          for (var i = 0; i < N; i++) {
            var u = ((i + 0.5) - N / 2) * px - u0;
            var uu = u * cosA;
            var re = av[0] + (k / 2) * uu * uu * iqt[1];
            var im = av[1] - (k / 2) * uu * uu * iqt[0] - k * Math.sin(th) * u;
            if (re < -30) continue;
            var A = amp * Math.exp(re), ph = im + ph0;
            var cr = A * Math.cos(ph), ci = A * Math.sin(ph);
            var o = 2 * (j * N + i);
            Ex[o] += cr * et[0] - ci * et[1]; Ex[o + 1] += cr * et[1] + ci * et[0];
            Ey[o] += cr * ev[0] - ci * ev[1]; Ey[o + 1] += cr * ev[1] + ci * ev[0];
          }
        }
      });
      for (var q = 0; q < N * N; q++) {
        var val = Ex[2 * q] * Ex[2 * q] + Ex[2 * q + 1] * Ex[2 * q + 1] + Ey[2 * q] * Ey[2 * q] + Ey[2 * q + 1] * Ey[2 * q + 1];
        I[q] += val;
        bild[3 * q] += val * farbe[0]; bild[3 * q + 1] += val * farbe[1]; bild[3 * q + 2] += val * farbe[2];
      }
    });
    // Momente
    var S = 0, sx = 0, sy = 0, max = 0;
    for (var j2 = 0; j2 < N; j2++) for (var i2 = 0; i2 < N; i2++) {
      var val2 = I[j2 * N + i2];
      S += val2; sx += val2 * i2; sy += val2 * j2; if (val2 > max) max = val2;
    }
    var mx = S ? sx / S : N / 2, my = S ? sy / S : N / 2, vx = 0, vy = 0;
    for (var j3 = 0; j3 < N; j3++) for (var i3 = 0; i3 < N; i3++) {
      var val3 = I[j3 * N + i3];
      vx += val3 * (i3 - mx) * (i3 - mx); vy += val3 * (j3 - my) * (j3 - my);
    }
    return {
      bild: bild, I: I, N: N, feld: feld, max: max,
      dx: S ? 4 * Math.sqrt(vx / S) * px : 0, dy: S ? 4 * Math.sqrt(vy / S) * px : 0,
      mx: (mx + 0.5 - N / 2) * px, my: (N / 2 - my - 0.5) * px, summe: S * px * px, P: Pges, gruppen: keys.length
    };
  }

  /* Photodiode: Leistung (mit Interferenz kohärenter Strahlen gleicher
     Frequenz: Feld über die Sensorfläche integriert) und Schwebungen */
  function photodiode(c, treffer) {
    var P = 0, f = {}, gruppen = {}, kohaerent = false;
    treffer.forEach(function (tr) {
      P += tr.s.P;
      if (tr.s.weiss) return;
      var key = tr.s.koh + "_" + tr.s.lam + "_" + Math.round(tr.s.nu * 1000);
      gruppen[key] = (gruppen[key] || 0) + 1;
      if (gruppen[key] > 1) kohaerent = true;
    });
    if (kohaerent) {
      var feld = (c.p.flaeche || c.p.feld || 10) * 1.0;
      var kb = kameraBild(c, treffer, 64, feld);
      P = kb.summe;
    }

    var beats = [];
    for (var i = 0; i < treffer.length; i++) for (var j = i + 1; j < treffer.length; j++) {
      var a = treffer[i].s, b = treffer[j].s;
      if (a.koh !== b.koh || a.lam !== b.lam) continue;
      var df = Math.abs(a.nu - b.nu);
      if (df < 1e-6) continue;
      var key = df.toFixed(3);
      var amp = 2 * Math.sqrt(a.P * b.P);
      if (!f[key] || f[key].amp < amp) f[key] = { df: df, amp: amp };
    }
    for (var k in f) beats.push(f[k]);
    beats.sort(function (x, y) { return y.amp - x.amp; });
    return { P: P, beats: beats };
  }

  /* Komfort: Bauteil so drehen, dass ein Strahl mit Richtung d die
     Bragg-Bedingung für Ordnung m erfüllt (Rückgabe: Winkel in Grad) */
  function braggWinkel(c, d, lam, m) {
    var D = aomDaten(c, lam);
    var wBeam = Math.atan2(d[1], d[0]);
    // gesucht: phi = −m θ_B mit phi = Winkel von d zur Achse, positiv zur Schallrichtung
    var sg = c.p.schall === "-" ? -1 : 1;                     // K̂ = sg · s, s = a um +90° gedreht
    var phi = -m * D.bragg[Math.floor(D.bragg.length / 2)];
    // d = Achse um phi·sg gedreht → Achse = d um −phi·sg
    return (wBeam - phi * sg) / GRAD;
  }

  var API = {
    K: K, kAdd: kAdd, kMul: kMul, kInv: kInv, kBet2: kBet2,
    vAdd: vAdd, vSub: vSub, vSk: vSk, vDot: vDot, vNorm: vNorm, vSenk: vSenk, vDreh: vDreh, vWinkel: vWinkel, vLen: vLen,
    GRAD: GRAD, GLAESER: GLAESER, brechzahl: brechzahl, lamFarbe: lamFarbe, sichtbar: sichtbar,
    FASERN: FASERN, faser: faser, modenfeld: modenfeld, KOPPLER_LINSEN: KOPPLER_LINSEN,
    qVonTaille: qVonTaille, wVonQ: wVonQ, tailleVonQ: tailleVonQ, qLinse: qLinse, erf: erf, anteil1D: anteil1D,
    KATALOG: KATALOG, GRUPPEN: GRUPPEN, LASER_LAM: LASER_LAM,
    verfolge: verfolge, strahlBei: strahlBei, segmentInfo: segmentInfo, polInfo: polInfo, wegText: wegText,
    kameraBild: kameraBild, photodiode: photodiode, kopplung: kopplung, kopplerModeQ: kopplerModeQ, aomDaten: aomDaten,
    braggWinkel: braggWinkel, rahmen: rahmen, schnitt: schnitt, ueberlapp1D: ueberlapp1D, fresnel: fresnel
  };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else wurzel.OptikPhysik = API;
})(typeof window !== "undefined" ? window : this);
