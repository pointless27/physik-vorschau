/* =========================================================================
   QUANTEN-LABOR (themen/universum/quanten-labor.html)
   =========================================================================
   Die eindimensionale Schrödingergleichung in Echtzeit, ψ(x, t) als
   leuchtende Spirale in 3D (three.js r159, lokal) und darunter drei
   Diagramme (Canvas 2D). Kein fertiges Programm als Vorbild übernommen;
   Aufbau und Aussehen sind eigene Entwürfe im Stil der Universum-Seiten.

   EINHEITEN: ħ = 1, Masse m (Standard 1), Längen und Zeiten dimensionslos.
       i ∂ψ/∂t = −1/(2m) ∂²ψ/∂x² + V(x) ψ

   GITTER: x_j = −25 + 0,04 j (j = 0 … 1250), ψ = 0 an beiden Enden.

   ZWEI RECHENWEGE
   1. Crank-Nicolson (offene Experimente: frei, Tunneln, Interferenz)
        (1 + i Δt/2 H) ψ(t + Δt) = (1 − i Δt/2 H) ψ(t),   Δt = 0,005
      H tridiagonal (Diagonale 1/(m Δx²) + V_j, Nebendiagonale −1/(2m Δx²)),
      gelöst mit dem Thomas-Algorithmus; das Verfahren ist unitär.
      Für |x| > 20 liegt eine absorbierende Zone V → V − i W(x),
      W = 4 ((|x| − 20)/5)². Was dort verschwindet, wird je Seite
      mitgezählt (dN/dt = −2 ∫ W |ψ|² dx), damit R und T vollständig sind.
      Python-Kontrolle (Schritt 121): Tunneln V₀ = 2,5, w = 1, k₀ = 2,
      σ = 1,5 → T = 0,339 gerechnet, 0,340 aus der Lehrbuchformel,
      gemittelt über die Impulsverteilung des Pakets.
   2. Eigenzustände (gebundene Experimente: Töpfe, Oszillator, Messung)
        ψ(x, t) = Σ c_n φ_n(x) e^{−i E_n t},   c_n = ∫ φ_n(x) ψ(x, 0) dx
      Kasten: exakt φ_n = √(2/L) sin(nπ(x + a)/L), E_n = n²π²/(2mL²)
      (damit stimmt die Wiederkehr nach T = 4mL²/π genau).
      Sonst: Eigenwerte der Gitter-Matrix per Bisektion (Sturm-Kette),
      Eigenvektoren per inverser Iteration. Kontrolle mit scipy:
      Oszillator E = 0,49995; 1,49975 … (exakt n + ½), Doppelmulde
      V₀ (x²/a² − 1)² mit V₀ = 2, a = 1,5: E = 1,103 und 1,287,
      Tunnelzeit hin und zurück 2π/ΔE = 34,1.

   DARSTELLUNG
   x nach rechts, Re ψ nach oben, Im ψ in die Tiefe; Abstand von der
   Achse = |ψ|, Farbe = Phase arg ψ (Farbkreis aus --uni-phase-0 … 3),
   Speichen von der Achse zur Spirale. Potential als durchscheinende
   Landschaft vom Boden aus, Zeitspur = |ψ|²-Linien früherer Zeitpunkte
   auf dem Boden (neueste vorn). Seit Schritt 122 (Wunsch: „weniger
   verspielt“): Bild über ein Gleitkomma-Zielbild mit 4-fach-MSAA → Bloom
   (Dual-Filter wie beim Schwarzen Loch) → ACES-Kurve und leichte Vignette;
   Anzeige „was gerade passiert“ (hud1d) und Ablesung im Bild.
   Experimente 6 und 7 (Wasserstoff, Stern-Gerlach) stehen in
   js/universum/quanten-labor-atom.js und reden über KONTEXT mit dem Labor.

   Test-Zugang: document.querySelector(".qlab-buehne")._qlab
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D;
  if (!THREE || !U) return;

  /* ---------------------------------------------------------------------
     Gitter und absorbierender Rand
     --------------------------------------------------------------------- */
  var DX = 0.04, XA = -25, NX = 1251, DT = 0.005;
  var XG = new Float64Array(NX), WCAP = new Float64Array(NX);
  (function () {
    for (var j = 0; j < NX; j++) {
      XG[j] = XA + j * DX;
      var u = (Math.abs(XG[j]) - 20) / 5;
      WCAP[j] = u > 0 ? 4 * u * u : 0;
    }
  })();
  function index(x) { return Math.max(0, Math.min(NX - 1, Math.round((x - XA) / DX))); }
  var V_WAND = 1e6;    // „unendlich hohe“ Wand des Kastens

  /* ---------------------------------------------------------------------
     Crank-Nicolson mit Thomas-Algorithmus (komplex, Nebendiagonale
     konstant und rein imaginär). Faktorisierung einmal je Potential.
     --------------------------------------------------------------------- */
  function Schrittmacher(V, m) {
    var h = DT / 2, a = 1 / (2 * m * DX * DX);
    var oI = -h * a;                       // Nebendiagonale von A: i·oI
    var cpR = new Float64Array(NX), cpI = new Float64Array(NX);
    var idR = new Float64Array(NX), idI = new Float64Array(NX);
    var bR = new Float64Array(NX), bI = new Float64Array(NX);
    var rR = new Float64Array(NX), rI = new Float64Array(NX);
    for (var j = 0; j < NX; j++) {
      var dR = 1 + h * WCAP[j], dI = h * (2 * a + V[j]);
      bR[j] = 1 - h * WCAP[j]; bI[j] = -dI;
      if (j > 0) { dR += oI * cpI[j - 1]; dI -= oI * cpR[j - 1]; }
      var n = 1 / (dR * dR + dI * dI);
      idR[j] = dR * n; idI[j] = -dI * n;
      cpR[j] = -oI * idI[j]; cpI[j] = oI * idR[j];
    }
    var ha = h * a;
    /* ein Zeitschritt; weg = {links, rechts} sammelt die absorbierte Norm */
    this.schritt = function (pR, pI, weg) {
      var j, sR, sI;
      if (weg) {
        var l = 0, r = 0;
        for (j = 0; j < 325; j++) l += WCAP[j] * (pR[j] * pR[j] + pI[j] * pI[j]);
        for (j = NX - 325; j < NX; j++) r += WCAP[j] * (pR[j] * pR[j] + pI[j] * pI[j]);
        weg.links += 2 * l * DX * DT; weg.rechts += 2 * r * DX * DT;
      }
      for (j = 0; j < NX; j++) {
        sR = (j > 0 ? pR[j - 1] : 0) + (j < NX - 1 ? pR[j + 1] : 0);
        sI = (j > 0 ? pI[j - 1] : 0) + (j < NX - 1 ? pI[j + 1] : 0);
        rR[j] = bR[j] * pR[j] - bI[j] * pI[j] - ha * sI;
        rI[j] = bR[j] * pI[j] + bI[j] * pR[j] + ha * sR;
      }
      var vR = 0, vI = 0, tR, tI;
      for (j = 0; j < NX; j++) {
        tR = rR[j] + oI * vI; tI = rI[j] - oI * vR;
        vR = tR * idR[j] - tI * idI[j]; vI = tR * idI[j] + tI * idR[j];
        rR[j] = vR; rI[j] = vI;
      }
      pR[NX - 1] = rR[NX - 1]; pI[NX - 1] = rI[NX - 1];
      for (j = NX - 2; j >= 0; j--) {
        var xR = pR[j + 1], xI = pI[j + 1];
        pR[j] = rR[j] - (cpR[j] * xR - cpI[j] * xI);
        pI[j] = rI[j] - (cpR[j] * xI + cpI[j] * xR);
      }
    };
  }

  /* ---------------------------------------------------------------------
     Eigenzustände
     --------------------------------------------------------------------- */
  /* exakt: unendlich tiefer Kasten |x| < a */
  function kastenBasis(a, m, K) {
    var L = 2 * a, jA = index(-a), jB = index(a), phis = [], E = [];
    for (var n = 1; n <= K; n++) {
      var f = new Float64Array(NX), k = n * Math.PI / L;
      for (var j = jA; j <= jB; j++) {
        var x = XG[j];
        if (x > -a && x < a) f[j] = Math.sqrt(2 / L) * Math.sin(k * (x + a));
      }
      phis.push(f); E.push(k * k / (2 * m));
    }
    return { phi: phis, E: E, jA: jA, jB: jB };
  }
  /* numerisch: tiefste K Eigenpaare der Gitter-Matrix auf [xLo, xHi] */
  function gitterBasis(V, m, K, xLo, xHi) {
    var jA = index(xLo), jB = index(xHi), n = jB - jA + 1, a = 1 / (2 * m * DX * DX), a2 = a * a;
    var d = new Float64Array(n), lo = Infinity, hi = -Infinity, i;
    for (i = 0; i < n; i++) { d[i] = 2 * a + V[jA + i]; lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }
    lo -= 2 * a; hi += 2 * a;
    function zaehle(l) {          // Anzahl der Eigenwerte unter l (Sturm-Kette)
      var c = 0, q = d[0] - l;
      if (q < 0) c++;
      for (var k = 1; k < n; k++) {
        if (q === 0) q = 1e-300;
        q = d[k] - l - a2 / q;
        if (q < 0) c++;
      }
      return c;
    }
    var E = [], phis = [], cp = new Float64Array(n), y = new Float64Array(n), b = new Float64Array(n);
    var untere = lo;
    for (var k = 0; k < K; k++) {
      var u = untere, o = hi;
      for (var it = 0; it < 64; it++) {
        var mitte = 0.5 * (u + o);
        if (zaehle(mitte) > k) o = mitte; else u = mitte;
      }
      var lam = 0.5 * (u + o);
      untere = lam;
      E.push(lam);
      /* inverse Iteration: (T − s) y = b */
      var s = lam + 1e-9 * Math.max(1, Math.abs(lam));
      for (i = 0; i < n; i++) b[i] = 1 + 0.1 * Math.sin(0.7 * i);
      for (var rund = 0; rund < 3; rund++) {
        var p = d[0] - s; if (Math.abs(p) < 1e-14) p = 1e-14;
        cp[0] = -a / p; y[0] = b[0] / p;
        for (i = 1; i < n; i++) {
          p = d[i] - s + a * cp[i - 1]; if (Math.abs(p) < 1e-14) p = 1e-14;
          cp[i] = -a / p; y[i] = (b[i] + a * y[i - 1]) / p;
        }
        for (i = n - 2; i >= 0; i--) y[i] -= cp[i] * y[i + 1];
        var nn = 0;
        for (i = 0; i < n; i++) nn += y[i] * y[i];
        nn = 1 / Math.sqrt(nn * DX);
        for (i = 0; i < n; i++) b[i] = y[i] * nn;
      }
      /* Vorzeichen: erster deutlicher Ausschlag von links positiv */
      var max = 0, vz = 1;
      for (i = 0; i < n; i++) max = Math.max(max, Math.abs(b[i]));
      for (i = 0; i < n; i++) if (Math.abs(b[i]) > 0.2 * max) { vz = b[i] > 0 ? 1 : -1; break; }
      var f = new Float64Array(NX);
      for (i = 0; i < n; i++) f[jA + i] = vz * b[i];
      phis.push(f);
    }
    return { phi: phis, E: E, jA: jA, jB: jB };
  }
  /* Koeffizienten c_n = ∫ φ_n ψ dx */
  function projiziere(B, pR, pI) {
    var K = B.phi.length, cR = new Float64Array(K), cI = new Float64Array(K);
    for (var n = 0; n < K; n++) {
      var f = B.phi[n], sR = 0, sI = 0;
      for (var j = B.jA; j <= B.jB; j++) { sR += f[j] * pR[j]; sI += f[j] * pI[j]; }
      cR[n] = sR * DX; cI[n] = sI * DX;
    }
    return { R: cR, I: cI };
  }
  function normiereC(c) {
    var s = 0, n;
    for (n = 0; n < c.R.length; n++) s += c.R[n] * c.R[n] + c.I[n] * c.I[n];
    s = s > 0 ? 1 / Math.sqrt(s) : 0;
    for (n = 0; n < c.R.length; n++) { c.R[n] *= s; c.I[n] *= s; }
    return c;
  }
  function werteAus(B, c, t, pR, pI) {
    pR.fill(0); pI.fill(0);
    for (var n = 0; n < B.phi.length; n++) {
      var cr = c.R[n], ci = c.I[n];
      if (cr * cr + ci * ci < 1e-12) continue;
      var w = -B.E[n] * t, co = Math.cos(w), si = Math.sin(w);
      var aR = cr * co - ci * si, aI = cr * si + ci * co, f = B.phi[n];
      for (var j = B.jA; j <= B.jB; j++) { pR[j] += aR * f[j]; pI[j] += aI * f[j]; }
    }
  }

  /* Gauß-Paket: |ψ|² hat die Streuung σ, mittlerer Impuls k (ħ = 1) */
  function gaussPaket(pR, pI, x0, s, k) {
    var sum = 0, j;
    for (j = 0; j < NX; j++) {
      var u = XG[j] - x0, g = Math.exp(-u * u / (4 * s * s));
      pR[j] = g * Math.cos(k * XG[j]); pI[j] = g * Math.sin(k * XG[j]);
      sum += g * g;
    }
    var f = 1 / Math.sqrt(sum * DX);
    for (j = 0; j < NX; j++) { pR[j] *= f; pI[j] *= f; }
  }

  /* Durchlass einer Rechteckbarriere für eine ebene Welle (ħ = 1) */
  function durchlass(E, V0, w, m) {
    if (E <= 0) return 0;
    if (V0 <= 0 || w <= 0) return 1;
    if (Math.abs(E - V0) < 1e-9) return 1 / (1 + m * V0 * w * w / 2);
    var s;
    if (E < V0) { s = Math.sinh(Math.sqrt(2 * m * (V0 - E)) * w); return 1 / (1 + V0 * V0 * s * s / (4 * E * (V0 - E))); }
    s = Math.sin(Math.sqrt(2 * m * (E - V0)) * w);
    return 1 / (1 + V0 * V0 * s * s / (4 * E * (E - V0)));
  }
  /* gemittelt über die Impulsverteilung des Gauß-Pakets */
  function durchlassPaket(k0, s, V0, w, m) {
    var sk = 1 / (2 * s), sum = 0, gew = 0;
    for (var i = 0; i <= 600; i++) {
      var k = k0 + (i / 300 - 1) * 6 * sk, g = Math.exp(-(k - k0) * (k - k0) / (2 * sk * sk));
      gew += g;
      if (k > 0) sum += g * durchlass(k * k / (2 * m), V0, w, m);
    }
    return sum / gew;
  }

  /* ---------------------------------------------------------------------
     Die Experimente. Texte: Du-Anrede, ohne Gedankenstriche.
     1–6 eindimensional (hier), danach Stationen aus quanten-labor-atom.js
     und quanten-labor-spalt.js
     --------------------------------------------------------------------- */
  var POTENTIALE = {
    kasten: { name: "Kasten", sicht: [-3.4, 3.4], rate: 2, vSkala: 6, start: 1, zahl: 6,
      paket: [-1.1, 0.35, 0], tipp: "Schalte n = 1 und n = 2 zusammen an." },
    topf: { name: "Endlicher Topf", sicht: [-4.5, 4.5], rate: 2, vSkala: 4.2, start: 1, zahl: 4, V0: 3, a: 2,
      paket: [-0.9, 0.45, 0], tipp: "Schau auf die Ränder: ψ reicht in die Wand hinein." },
    osz: { name: "Oszillator", sicht: [-6, 6], rate: 1, vSkala: 8, start: 0, zahl: 6,
      paket: [-2.6, Math.SQRT1_2, 0], tipp: "Lass ein Teilchen los: Es pendelt, ohne zu zerfließen." },
    doppel: { name: "Doppelmulde", sicht: [-3.4, 3.4], rate: 2, vSkala: 4.2, start: 1, zahl: 6, V0: 2, a: 1.5,
      paket: [-1.5, 0.35, 0], tipp: "Wähle n = 1 und n = 2: Das Teilchen tunnelt hin und her." }
  };

  var EXPERIMENTE = [
    { id: "frei", name: "Freies Paket", titel: "Freies Wellenpaket", art: "1d", motor: "cn", sicht: [-14, 14], rate: 1,
      text: "Ein Teilchen ohne Kraft. Die Spirale ist ψ: Abstand zur Achse = |ψ|, Farbe = Phase.",
      tipp: "Mach das Paket schmaler: Es zerfließt schneller." },
    { id: "toepfe", name: "Töpfe", titel: "Gebundene Zustände", art: "1d", motor: "basis",
      text: "Im Topf sind nur bestimmte Energien erlaubt. Ein Eigenzustand dreht sich nur, erst eine Überlagerung bewegt sich." },
    { id: "tunneln", name: "Tunneln", titel: "Tunneleffekt", art: "1d", motor: "cn", sicht: [-20, 20], rate: 1.5,
      text: "Die Wand ist höher als die Energie des Pakets. Trotzdem kommt ein Teil durch.",
      tipp: "Mach die Barriere breiter: Der Durchlass fällt sehr schnell." },
    { id: "interferenz", name: "Interferenz", titel: "Interferenz zweier Pakete", art: "1d", motor: "zwei", sicht: [-15, 15], rate: 1,
      text: "Zwei Pakete treffen sich. Es addieren sich die Wellen, nicht die Wahrscheinlichkeiten.",
      tipp: "Dreh am Phasenunterschied: Die Streifen wandern." },
    { id: "messung", name: "Messung", titel: "Messung und Zufall", art: "1d", motor: "basis", sicht: [-6, 6], rate: 4,
      text: "Vor der Messung ist der Ort offen. Die Messung würfelt einen Wert aus und verändert ψ.",
      tipp: "Miss den Ort und warte eine halbe Minute." },
    { id: "bauen", name: "Selbst bauen", titel: "Dein eigenes Potential", art: "1d", motor: "cn", sicht: [-18, 18], rate: 1.5,
      text: "Zeichne im Diagramm unter dem Bild Hügel und Wände. Das Paket läuft dagegen, die Kugel zeigt, was klassisch passiert.",
      tipp: "Zwei dünne Wände lassen mehr durch als eine. Vergleiche die beiden Vorlagen." },
    { id: "wasserstoff", name: "Wasserstoff", titel: "Das Wasserstoffatom", art: "station", station: "wasserstoff" },
    { id: "stern-gerlach", name: "Stern-Gerlach", titel: "Stern-Gerlach-Versuch", art: "station", station: "sternGerlach" },
    { id: "doppelspalt", name: "Doppelspalt", titel: "Doppelspalt mit einzelnen Elektronen", art: "station", station: "doppelspalt" }
  ];

  /* Einstellungen, die beim Wechsel erhalten bleiben */
  var P = {
    frei: { m: 1, s: 1.5, k: 3 },
    toepfe: { pot: "kasten", n: [true, false, false, false, false, false], paket: false },
    tunneln: { V0: 2.5, w: 1, k: 2 },
    interferenz: { k: 2, phi: 0, vergleich: false },
    messung: { genau: 0.3 },
    bauen: { vorlage: "zwei", k: 2, eigen: false }
  };
  /* Selbst bauen (Schritt 378): Paket bei BAU_X0 mit Breite BAU_S, gezeichnet
     wird nur zwischen BAU_A und BAU_B bis zur Höhe BAU_VMAX. Die Vorlagen sind
     mit der Transfermatrix-Rechnung abgestimmt (Paket k = 2, σ = 3):
     eine Wand (V₀ = 4, w = 0,4) lässt 56 % durch, zwei davon im Abstand 0,8
     wegen der Resonanz 81 %; der Kristall (7 Hügel, V₀ = 1,8 < E = 2,
     Periode 2,05) wirft 95 % zurück (Bragg-Reflexion), bei k = 2,8 gehen
     95 % durch. Die Stufe (V = 1,5) wirft 19 % des Pakets zurück, obwohl E
     darüber liegt (ebene Welle mit k = 2: 1/9). Im Labor nachgemessen:
     56 %, 81 %, 3 % und 95 % Durchlass. */
  var BAU_X0 = -12, BAU_S = 3, BAU_A = -5, BAU_B = 14, BAU_VMAX = 5;
  /* halboffen, damit eine Wand der Breite w genau w/Δx Gitterpunkte hat */
  function wand(x, mitte, w) { return x - mitte > -w / 2 + 1e-9 && x - mitte <= w / 2 + 1e-9; }
  var VORLAGEN = [
    { id: "eine", name: "Eine Wand", f: function (x) { return wand(x, 0, 0.4) ? 4 : 0; } },
    { id: "zwei", name: "Zwei Wände", f: function (x) { return wand(x, -0.6, 0.4) || wand(x, 0.6, 0.4) ? 4 : 0; } },
    { id: "kristall", name: "Kristall", f: function (x) { var u = (x + 4) / 2.05; return u >= 0 && u < 7 && u - Math.floor(u) < 0.5 ? 1.8 : 0; } },
    { id: "stufe", name: "Stufe", grenzen: [0, 0], f: function (x) { return x > 0 ? 1.5 : 0; } },
    { id: "rampe", name: "Rampe", grenzen: [-4, 25], f: function (x) { return x > -4 ? Math.min(6, 0.25 * (x + 4)) : 0; } },
    { id: "leer", name: "Leer", f: function () { return 0; } }
  ];
  var BAU_V = new Float64Array(NX);
  function ladeVorlage(id) {
    var v = VORLAGEN.filter(function (o) { return o.id === id; })[0] || VORLAGEN[0];
    for (var j = 0; j < NX; j++) BAU_V[j] = v.f(XG[j]);
    P.bauen.vorlage = v.id; P.bauen.eigen = false;
  }
  ladeVorlage("zwei");

  var MESS_A = 5;              // Kasten der Messung: |x| < 5
  var TUN_S = 1.5, TUN_X0 = -10, INT_S = 1.2, INT_X0 = 8;

  /* ---------------------------------------------------------------------
     Kleine Helfer
     --------------------------------------------------------------------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  var ICON = {
    start: '<path d="M7 5l12 7-12 7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    neu: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4v4.5h4.5"/>',
    vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
  };
  function knopf(icon, text, titel) {
    var b = el("button", "uni-knopf");
    b.type = "button";
    if (titel) b.title = titel;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[icon] + "</svg>";
    b.appendChild(el("span", "uni-knopf-text", text));
    return b;
  }
  function wahlKnopf(text, titel, html) {
    var b = el("button", "uni-wahl-knopf");
    if (html) b.innerHTML = html; else b.textContent = text;
    b.type = "button";
    if (titel) b.title = titel;
    b.setAttribute("aria-pressed", "false");
    return b;
  }
  function zahl(x, stellen) {
    if (!isFinite(x)) return "–";
    var s = x.toFixed(stellen);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    return s.replace("-", "−").replace(".", ",");
  }
  function prozent(x) { return zahl(100 * x, 1) + " %"; }
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue("--uni-" + name).trim(); }
  function glatt(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  /* ---------------------------------------------------------------------
     3D-Bausteine: dicke Linie (Breite in Pixeln, im Shader aufgespannt)
     --------------------------------------------------------------------- */
  var LINIE_VS = [
    "attribute vec3 aVor; attribute vec3 aNach; attribute float aSeite; attribute vec3 aFarbe;",
    "uniform vec2 uHalb; uniform float uBreite;",
    "varying vec3 vFarbe; varying float vSeite;",
    "void main() {",
    "  mat4 m = projectionMatrix * modelViewMatrix;",
    "  vec4 c = m * vec4(position, 1.0);",
    "  vec4 a = m * vec4(aVor, 1.0);",
    "  vec4 b = m * vec4(aNach, 1.0);",
    "  vec2 d = b.xy / b.w * uHalb - a.xy / a.w * uHalb;",
    "  float l = length(d);",
    "  d = l > 1e-4 ? d / l : vec2(1.0, 0.0);",
    "  c.xy += vec2(-d.y, d.x) * aSeite * uBreite / uHalb * c.w;",
    "  gl_Position = c;",
    "  vFarbe = aFarbe; vSeite = aSeite;",
    "}"
  ].join("\n");
  var LINIE_FS = [
    "uniform float uAlpha; varying vec3 vFarbe; varying float vSeite;",
    "void main() {",
    "  float k = 1.0 - smoothstep(0.45, 1.0, abs(vSeite));",
    "  gl_FragColor = vec4(vFarbe, k * uAlpha);",
    "}"
  ].join("\n");
  var linienMaterialien = [];
  function dickeLinie(max, breite, farbe, alpha) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(max * 6), vor = new Float32Array(max * 6), nach = new Float32Array(max * 6);
    var seite = new Float32Array(max * 2), farb = new Float32Array(max * 6), idx = [];
    for (var i = 0; i < max; i++) {
      seite[2 * i] = -1; seite[2 * i + 1] = 1;
      if (i < max - 1) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
      if (farbe) for (var s = 0; s < 2; s++) { farb[6 * i + 3 * s] = farbe.r; farb[6 * i + 3 * s + 1] = farbe.g; farb[6 * i + 3 * s + 2] = farbe.b; }
    }
    geo.setIndex(idx);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aVor", new THREE.BufferAttribute(vor, 3));
    geo.setAttribute("aNach", new THREE.BufferAttribute(nach, 3));
    geo.setAttribute("aSeite", new THREE.BufferAttribute(seite, 1));
    geo.setAttribute("aFarbe", new THREE.BufferAttribute(farb, 3));
    var mat = new THREE.ShaderMaterial({
      uniforms: { uHalb: { value: new THREE.Vector2(400, 300) }, uBreite: { value: breite }, uAlpha: { value: alpha || 1 } },
      vertexShader: LINIE_VS, fragmentShader: LINIE_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide          // der Streifen zeigt je nach Laufrichtung mal die Rückseite
    });
    mat.userData.breite = breite;
    linienMaterialien.push(mat);
    var mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    /* setze(n, P[, F]): n Punkte (xyz hintereinander), Farben F (rgb) */
    mesh.userData.setze = function (n, P, F) {
      for (var i = 0; i < n; i++) {
        var iv = i > 0 ? i - 1 : 0, in_ = i < n - 1 ? i + 1 : n - 1;
        for (var s = 0; s < 2; s++) {
          var o = 6 * i + 3 * s;
          for (var c = 0; c < 3; c++) {
            pos[o + c] = P[3 * i + c]; vor[o + c] = P[3 * iv + c]; nach[o + c] = P[3 * in_ + c];
            if (F) farb[o + c] = F[3 * i + c];
          }
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aVor.needsUpdate = true;
      geo.attributes.aNach.needsUpdate = true;
      if (F) geo.attributes.aFarbe.needsUpdate = true;
      geo.setDrawRange(0, Math.max(0, n - 1) * 6);
    };
    return mesh;
  }

  /* ---------------------------------------------------------------------
     Leuchten (Bloom, Dual-Filter wie beim Schwarzen Loch) und Endbild
     --------------------------------------------------------------------- */
  var VOLL_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  var RUNTER_FS = [
    "uniform sampler2D tQuelle; uniform vec2 uTexel; uniform float uErste; varying vec2 vUv;",
    "void main() {",
    "  vec2 o = uTexel;",
    "  vec3 c = texture2D(tQuelle, vUv).rgb * 4.0",
    "    + texture2D(tQuelle, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tQuelle, vUv + vec2(o.x, -o.y)).rgb",
    "    + texture2D(tQuelle, vUv + vec2(-o.x, o.y)).rgb + texture2D(tQuelle, vUv + vec2(o.x, o.y)).rgb;",
    "  c /= 8.0;",
    "  if (uErste > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - 0.18, 0.0) / max(l, 1e-4); }",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");
  var HOCH_FS = [
    "uniform sampler2D tKlein, tHier; uniform vec2 uTexel; varying vec2 vUv;",
    "void main() {",
    "  vec2 o = uTexel;",
    "  vec3 c = texture2D(tKlein, vUv + vec2(-2.0 * o.x, 0.0)).rgb + texture2D(tKlein, vUv + vec2(2.0 * o.x, 0.0)).rgb",
    "    + texture2D(tKlein, vUv + vec2(0.0, -2.0 * o.y)).rgb + texture2D(tKlein, vUv + vec2(0.0, 2.0 * o.y)).rgb",
    "    + 2.0 * (texture2D(tKlein, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tKlein, vUv + vec2(o.x, -o.y)).rgb",
    "    + texture2D(tKlein, vUv + vec2(-o.x, o.y)).rgb + texture2D(tKlein, vUv + vec2(o.x, o.y)).rgb);",
    "  gl_FragColor = vec4(c / 12.0 + texture2D(tHier, vUv).rgb, 1.0);",
    "}"
  ].join("\n");
  var END_FS = [
    "uniform sampler2D tBild, tBloom; uniform float uBloom; varying vec2 vUv;",
    "vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }",
    "void main() {",
    "  vec3 c = texture2D(tBild, vUv).rgb + texture2D(tBloom, vUv).rgb * uBloom;",
    "  vec2 d = vUv - 0.5;",
    "  c *= 1.0 - 0.38 * dot(d, d) * 2.0;",                          // leichte Vignette
    "  c = aces(c * 1.35);",
    "  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Start
     --------------------------------------------------------------------- */
  function start(buehne) {
    var huelle = buehne.querySelector(".uni-leinwand");
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch (e) {
      buehne.classList.add("uni-fehler");
      return;
    }
    buehne.classList.add("uni-bereit");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.autoClear = true;
    huelle.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    var cv = renderer.domElement;
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

    /* ----- Farben (alle aus variablen.css) ----- */
    var FARBE = {
      himmel: U.farbe("himmel-all"), text: U.farbe("text"), schwach: U.farbe("text-schwach"),
      blau: U.farbe("blau"), kupfer: U.farbe("kupfer"), lila: U.farbe("lila"), lilaHell: U.farbe("lila-hell"),
      dichte: U.farbe("dichte"), grau: U.farbe("grau"), akzent: U.farbe("labor")
    };
    var PHASE = [0, 1, 2, 3].map(function (i) { return U.farbe("phase-" + i); });
    var CSSF = {
      text: css("text"), schwach: css("text-schwach"), linie: css("linie"), blau: css("blau"),
      kupfer: css("kupfer"), lila: css("lila"), lilaHell: css("lila-hell"), dichte: css("dichte"),
      akzent: css("labor"), plus: css("phase-2"), minus: css("phase-1"), grund: css("himmel-all")
    };
    function phasenFarbe(re, im, k, ziel, o) {
      var w = Math.atan2(im, re);
      if (w < 0) w += 2 * Math.PI;
      var s = w / (Math.PI / 2), i = Math.floor(s) % 4, f = s - Math.floor(s);
      var a = PHASE[i], b = PHASE[(i + 1) % 4];
      ziel[o] = (a.r + (b.r - a.r) * f) * k;
      ziel[o + 1] = (a.g + (b.g - a.g) * f) * k;
      ziel[o + 2] = (a.b + (b.b - a.b) * f) * k;
    }

    /* ----- Leuchten: Zielbilder ----- */
    var gl2 = renderer.capabilities.isWebGL2;
    var hdr = !!(gl2 && (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float")));
    var typ = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    function zielBild(msaa) {
      var o = { type: typ, depthBuffer: !!msaa, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
      if (msaa && gl2) o.samples = 4;
      return new THREE.WebGLRenderTarget(4, 4, o);
    }
    var zielSzene = hdr ? zielBild(true) : null, runter = [], hoch = [], STUFEN = 5;
    if (hdr) for (var st0 = 0; st0 < STUFEN; st0++) { runter.push(zielBild(false)); if (st0 < STUFEN - 1) hoch.push(zielBild(false)); }
    var vollKam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), vollSzene = new THREE.Scene();
    var viereck = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    viereck.frustumCulled = false;
    vollSzene.add(viereck);
    var runterMat = new THREE.ShaderMaterial({ uniforms: { tQuelle: { value: null }, uTexel: { value: new THREE.Vector2() }, uErste: { value: 0 } },
      vertexShader: VOLL_VS, fragmentShader: RUNTER_FS, depthTest: false, depthWrite: false });
    var hochMat = new THREE.ShaderMaterial({ uniforms: { tKlein: { value: null }, tHier: { value: null }, uTexel: { value: new THREE.Vector2() } },
      vertexShader: VOLL_VS, fragmentShader: HOCH_FS, depthTest: false, depthWrite: false });
    var endMat = new THREE.ShaderMaterial({ uniforms: { tBild: { value: null }, tBloom: { value: null }, uBloom: { value: 0.9 } },
      vertexShader: VOLL_VS, fragmentShader: END_FS, depthTest: false, depthWrite: false });
    function zeichneVoll(mat, ziel) { viereck.material = mat; renderer.setRenderTarget(ziel || null); renderer.render(vollSzene, vollKam); }
    function rendere(szene) {
      if (!hdr) { renderer.setRenderTarget(null); renderer.render(szene, kamera); return; }
      renderer.setRenderTarget(zielSzene);
      renderer.render(szene, kamera);
      var quelle = zielSzene, i;
      for (i = 0; i < runter.length; i++) {
        runterMat.uniforms.tQuelle.value = quelle.texture;
        runterMat.uniforms.uTexel.value.set(1 / quelle.width, 1 / quelle.height);
        runterMat.uniforms.uErste.value = i === 0 ? 1 : 0;
        zeichneVoll(runterMat, runter[i]);
        quelle = runter[i];
      }
      var klein = runter[runter.length - 1];
      for (i = hoch.length - 1; i >= 0; i--) {
        hochMat.uniforms.tKlein.value = klein.texture;
        hochMat.uniforms.tHier.value = runter[i].texture;
        hochMat.uniforms.uTexel.value.set(0.5 / klein.width, 0.5 / klein.height);
        zeichneVoll(hochMat, hoch[i]);
        klein = hoch[i];
      }
      endMat.uniforms.tBild.value = zielSzene.texture;
      endMat.uniforms.tBloom.value = hoch[0].texture;
      zeichneVoll(endMat, null);
    }

    /* ----- 1D-Szene ----- */
    var szene = new THREE.Scene();
    szene.background = FARBE.himmel;
    szene.fog = new THREE.Fog(FARBE.himmel, 20, 46);
    var kamera = new THREE.PerspectiveCamera(32, 1.6, 0.1, 300);
    var BREITE = 16, AMP = 2.2, BODEN = -2.7, HMAX = 4.9, TIEFE = 2.6;
    var MAXP = 1001;

    /* Boden: feines Gitter, verblasst in der Ferne */
    (function () {
      var p = [];
      for (var z = -TIEFE; z <= TIEFE + 1e-6; z += TIEFE / 4) p.push(-BREITE / 2 - 2, BODEN, z, BREITE / 2 + 2, BODEN, z);
      for (var x = -BREITE / 2; x <= BREITE / 2 + 1e-6; x += BREITE / 16) p.push(x, BODEN, -TIEFE, x, BODEN, TIEFE);
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      szene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: FARBE.schwach, transparent: true, opacity: 0.1, depthWrite: false, fog: true })));
    })();

    /* x-Achse mit Teilstrichen und Achsenkreuz am linken Rand (Re nach oben, Im in die Tiefe) */
    var achse = dickeLinie(2, 0.9, FARBE.schwach, 0.5);
    achse.userData.setze(2, new Float32Array([-BREITE / 2 - 0.3, 0, 0, BREITE / 2 + 0.3, 0, 0]));
    szene.add(achse);
    var achseRe = dickeLinie(2, 0.9, FARBE.blau, 0.55);
    achseRe.userData.setze(2, new Float32Array([-BREITE / 2 - 0.3, -AMP * 1.05, 0, -BREITE / 2 - 0.3, AMP * 1.05, 0]));
    szene.add(achseRe);
    var achseIm = dickeLinie(2, 0.9, FARBE.kupfer, 0.55);
    achseIm.userData.setze(2, new Float32Array([-BREITE / 2 - 0.3, 0, -AMP * 1.05, -BREITE / 2 - 0.3, 0, AMP * 1.05]));
    szene.add(achseIm);
    var strichGeo = new THREE.BufferGeometry();
    strichGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(80 * 6), 3));
    var striche = new THREE.LineSegments(strichGeo, new THREE.LineBasicMaterial({ color: FARBE.schwach, transparent: true, opacity: 0.45, depthWrite: false }));
    striche.frustumCulled = false;
    szene.add(striche);

    /* ψ als Spirale, Speichen zur Achse und ein Hauch Fläche */
    var spirale = dickeLinie(MAXP, 1.25, null, 1);
    szene.add(spirale);
    var fahneGeo = new THREE.BufferGeometry();
    var fahnePos = new Float32Array(MAXP * 6), fahneFarb = new Float32Array(MAXP * 6);
    (function () {
      var idx = [];
      for (var i = 0; i < MAXP - 1; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
      fahneGeo.setIndex(idx);
    })();
    fahneGeo.setAttribute("position", new THREE.BufferAttribute(fahnePos, 3));
    fahneGeo.setAttribute("color", new THREE.BufferAttribute(fahneFarb, 3));
    var fahne = new THREE.Mesh(fahneGeo, new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 1, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending }));
    fahne.frustumCulled = false;
    szene.add(fahne);
    var speichenGeo = new THREE.BufferGeometry();
    var speichenPos = new Float32Array(MAXP * 6), speichenFarb = new Float32Array(MAXP * 6);
    speichenGeo.setAttribute("position", new THREE.BufferAttribute(speichenPos, 3));
    speichenGeo.setAttribute("color", new THREE.BufferAttribute(speichenFarb, 3));
    var speichen = new THREE.LineSegments(speichenGeo, new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    speichen.frustumCulled = false;
    szene.add(speichen);

    /* Hülle |ψ| (Rotationsfläche um die x-Achse) */
    var RING = 22;
    var huelleGeo = new THREE.BufferGeometry();
    var huellePos = new Float32Array(MAXP * RING * 3), huelleNorm = new Float32Array(MAXP * RING * 3);
    (function () {
      var idx = [];
      for (var i = 0; i < MAXP; i++) for (var k = 0; k < RING; k++) {
        var w = 2 * Math.PI * k / RING, o = 3 * (i * RING + k);
        huelleNorm[o + 1] = Math.cos(w); huelleNorm[o + 2] = Math.sin(w);
        if (i < MAXP - 1) {
          var a = i * RING + k, b = i * RING + (k + 1) % RING;
          idx.push(a, a + RING, b, b, a + RING, b + RING);
        }
      }
      huelleGeo.setIndex(idx);
    })();
    huelleGeo.setAttribute("position", new THREE.BufferAttribute(huellePos, 3));
    huelleGeo.setAttribute("normal", new THREE.BufferAttribute(huelleNorm, 3));
    var huelleMesh = new THREE.Mesh(huelleGeo, new THREE.ShaderMaterial({
      uniforms: { uFarbe: { value: FARBE.dichte } },
      vertexShader: [
        "varying vec3 vN; varying vec3 vV;",
        "void main() {",
        "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
        "  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);",
        "  gl_Position = projectionMatrix * mv;",
        "}"].join("\n"),
      fragmentShader: [
        "uniform vec3 uFarbe; varying vec3 vN; varying vec3 vV;",
        "void main() {",
        "  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);",
        "  gl_FragColor = vec4(uFarbe, 0.02 + 0.26 * f);",
        "}"].join("\n"),
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending
    }));
    huelleMesh.frustumCulled = false;
    szene.add(huelleMesh);

    /* Potential-Landschaft (vom Boden aus), Kanten, Energie-Linie */
    var potGeo = new THREE.BufferGeometry();
    var potPos = new Float32Array(MAXP * 6);
    (function () {
      var idx = [];
      for (var i = 0; i < MAXP - 1; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
      potGeo.setIndex(idx);
    })();
    potGeo.setAttribute("position", new THREE.BufferAttribute(potPos, 3));
    var potFlaeche = new THREE.Mesh(potGeo, new THREE.MeshBasicMaterial({
      color: FARBE.kupfer, transparent: true, opacity: 0.07, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending }));
    potFlaeche.frustumCulled = false;
    var potVorn = dickeLinie(MAXP, 1.1, FARBE.kupfer, 0.75);
    var potHinten = dickeLinie(MAXP, 0.9, FARBE.kupfer, 0.3);
    var energieLinie = dickeLinie(2, 1, FARBE.akzent, 0.8);
    var potGruppe = new THREE.Group();
    potGruppe.add(potFlaeche, potVorn, potHinten, energieLinie);
    szene.add(potGruppe);

    /* Zeitspur: |ψ|²-Linien früherer Zeitpunkte auf dem Boden */
    var SP_M = 70, SP_C = 180;
    var spurDaten = new Float32Array(SP_M * SP_C), spurAnzahl = 0, spurKopf = 0;
    var spurGeo = new THREE.BufferGeometry();
    var spurPos = new Float32Array(SP_M * (SP_C - 1) * 6), spurFarb = new Float32Array(SP_M * (SP_C - 1) * 6);
    spurGeo.setAttribute("position", new THREE.BufferAttribute(spurPos, 3));
    spurGeo.setAttribute("color", new THREE.BufferAttribute(spurFarb, 3));
    var spur = new THREE.LineSegments(spurGeo, new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    spur.frustumCulled = false;
    szene.add(spur);

    /* Mittelwert ⟨x⟩ */
    var mittelPunkt = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12),
      new THREE.MeshBasicMaterial({ color: FARBE.text }));
    szene.add(mittelPunkt);
    var mittelStrich = dickeLinie(2, 0.9, FARBE.text, 0.5);
    szene.add(mittelStrich);

    /* Klassische Kugel zum Vergleich: rollt vorn über die Potential-Landschaft */
    var KUGEL_R = 0.17;
    var kugelMesh = new THREE.Mesh(new THREE.SphereGeometry(KUGEL_R, 24, 16),
      new THREE.MeshBasicMaterial({ color: FARBE.text }));
    kugelMesh.visible = false;
    szene.add(kugelMesh);
    var kugelRing = new THREE.Mesh(new THREE.SphereGeometry(KUGEL_R * 1.9, 24, 16),
      U.glanzMaterial ? U.glanzMaterial({ farbe: FARBE.kupfer, staerke: 0.8 }) : new THREE.MeshBasicMaterial({ color: FARBE.kupfer, transparent: true, opacity: 0.15, depthWrite: false }));
    kugelRing.visible = false;
    szene.add(kugelRing);

    /* Messung: Blitz, Ring und Strich am Messort, Treffer auf dem Boden */
    var blitz = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), U.blickMaterial({ farbe: FARBE.text, farbe2: FARBE.akzent, potenz: 2.2 }));
    blitz.visible = false;
    szene.add(blitz);
    var blitzStrich = dickeLinie(2, 1.4, FARBE.text, 1);
    blitzStrich.visible = false;
    szene.add(blitzStrich);
    var KRP = 64, kreisP = new Float32Array((KRP + 1) * 3), blitzKreis = dickeLinie(KRP + 1, 1.2, FARBE.akzent, 1);
    blitzKreis.visible = false;
    szene.add(blitzKreis);
    var TREFFER = 1000;
    var trefferGeo = new THREE.BufferGeometry();
    var trefferPos = new Float32Array(TREFFER * 3);
    trefferGeo.setAttribute("position", new THREE.BufferAttribute(trefferPos, 3));
    var trefferMat = new THREE.PointsMaterial({ color: FARBE.akzent, size: 0.07, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending });
    var treffer = new THREE.Points(trefferGeo, trefferMat);
    treffer.frustumCulled = false;
    szene.add(treffer);

    /* Schilder (eine Ebene für alle Szenen) */
    var schildEbene = el("div", "uni-schilder");
    buehne.appendChild(schildEbene);
    var schilder = new U.Beschriftungen(schildEbene);
    var sRe = schilder.neu("Re ψ"), sIm = schilder.neu("Im ψ"), sX = schilder.neu("x");
    var sMittel = schilder.neu("⟨x⟩"), sE = schilder.neu("Energie"), sMess = schilder.neu("");
    var sKugel = schilder.neu("klassische Kugel");
    sRe.el.classList.add("qlab-re-schild"); sIm.el.classList.add("qlab-im-schild");
    sRe.welt.set(-BREITE / 2 - 0.3, AMP * 1.05, 0);
    sIm.welt.set(-BREITE / 2 - 0.3, 0, AMP * 1.05);
    sX.welt.set(BREITE / 2 + 0.3, 0, 0);
    var tickSchilder = [];
    for (var ts = 0; ts < 12; ts++) { var tsk = schilder.neu("", "qlab-tick"); tickSchilder.push(tsk); }
    var schilder1d = [sRe, sIm, sX, sMittel, sE, sMess, sKugel].concat(tickSchilder);

    /* ---------------------------------------------------------------------
       Zustand
       --------------------------------------------------------------------- */
    var Z = {
      exp: 0, laeuft: !U.wenigBewegung, tempo: 1, t: 0, rest: 0,
      pR: new Float64Array(NX), pI: new Float64Array(NX),
      aR: new Float64Array(NX), aI: new Float64Array(NX),     // Interferenz: Paket 1
      bR: new Float64Array(NX), bI: new Float64Array(NX),     // Interferenz: Paket 2
      V: new Float64Array(NX), m: 1, weg: { links: 0, rechts: 0 },
      cn: null, basis: null, c: null, t0: 0,
      sicht: [-20, 20], rate: 1, vSkala: 1, potAn: false,
      skala: 1, skalaZiel: 1, dx0: 1,
      anzeige: { fahne: true, huelle: false, potential: true, spur: false, mittel: false, auto: false, kugel: true },
      kugel: { x: 0, dir: 1, E: 0, m: 1, an: false, durch: true }, zeichnet: false, bauL: 0, bauR: 0, geschafftZeit: -1e9,
      histo: null, blitzZeit: -1e9, trefferZeit: -1e9, mess: "", messZeit: -1e9,
      kam: { az: 0.5, el: 0.3, zoom: 1, flug: null, ansicht: 0, ziel: new THREE.Vector3(), zielSoll: new THREE.Vector3() },
      letzteEingabe: performance.now()
    };
    var W = {};    // zuletzt berechnete Messwerte

    function exp() { return EXPERIMENTE[Z.exp]; }
    function pot() { return POTENTIALE[P.toepfe.pot]; }
    function istStation() { return exp().art === "station"; }

    /* Potential aufbauen */
    function setzePotential(f) {
      for (var j = 0; j < NX; j++) Z.V[j] = f(XG[j]);
    }
    var basisSpeicher = {};
    function basisFuer(key) {
      if (basisSpeicher[key]) return basisSpeicher[key];
      var B;
      if (key === "kasten") B = kastenBasis(2.5, 1, 80);
      else if (key === "messung") B = kastenBasis(MESS_A, 1, 110);
      else if (key === "topf") B = gitterBasis(Z.V, 1, 40, -12, 12);
      else if (key === "osz") B = gitterBasis(Z.V, 1, 40, -11, 11);
      else B = gitterBasis(Z.V, 1, 40, -4.2, 4.2);
      basisSpeicher[key] = B;
      return B;
    }

    /* ----- Stationen (Stufe 2), erst bei Bedarf gebaut ----- */
    var stationen = {}, station = null;
    function holeStation(name) {
      if (!stationen[name]) {
        var Q = window.QuantenStationen;
        if (!Q || !Q[name]) return null;
        stationen[name] = Q[name](KONTEXT);
      }
      return stationen[name];
    }

    /* ----- Experiment (neu) starten ----- */
    function starte() {
      var E = exp();
      Object.keys(stationen).forEach(function (k) { stationen[k].schilderAus(); });
      if (E.art === "station") {
        schilder1d.forEach(function (s) { s.alpha = 0; });
        station = holeStation(E.station);
        station.start();
        Z.messZeit = -1e9;
        zeigeExperiment();
        return;
      }
      station = null;
      Z.endeZeit = 0;
      Z.t = 0; Z.rest = 0; Z.t0 = 0; Z.weg.links = 0; Z.weg.rechts = 0;
      Z.histo = null; Z.mess = ""; Z.blitzZeit = -1e9; Z.trefferZeit = -1e9; Z.messZeit = -1e9;
      Z.cn = null; Z.basis = null; Z.c = null; Z.m = 1; Z.bauTraf = false;
      spurAnzahl = 0; spurKopf = 0;
      Z.sicht = E.sicht ? E.sicht.slice() : pot().sicht.slice();
      Z.rate = E.rate || pot().rate;
      if (E.id === "frei") {
        var p = P.frei;
        Z.m = p.m;
        setzePotential(function () { return 0; });
        Z.potAn = false; Z.vSkala = 1;
        gaussPaket(Z.pR, Z.pI, p.k >= 0 ? -8 : 8, p.s, p.k);
        Z.cn = new Schrittmacher(Z.V, Z.m);
      } else if (E.id === "tunneln") {
        var q = P.tunneln;
        setzePotential(function (x) { return Math.abs(x) < q.w / 2 ? q.V0 : 0; });
        Z.potAn = true; Z.vSkala = 5.5;
        gaussPaket(Z.pR, Z.pI, TUN_X0, TUN_S, q.k);
        Z.cn = new Schrittmacher(Z.V, 1);
      } else if (E.id === "interferenz") {
        setzePotential(function () { return 0; });
        Z.potAn = false; Z.vSkala = 1;
        gaussPaket(Z.aR, Z.aI, -INT_X0, INT_S, P.interferenz.k);
        gaussPaket(Z.bR, Z.bI, INT_X0, INT_S, -P.interferenz.k);
        Z.cn = new Schrittmacher(Z.V, 1);
        mischeInterferenz();
      } else if (E.id === "bauen") {
        Z.V.set(BAU_V);
        Z.potAn = true; Z.vSkala = 6;
        gaussPaket(Z.pR, Z.pI, BAU_X0, BAU_S, P.bauen.k);
        Z.cn = new Schrittmacher(Z.V, 1);
        bauGrenzen();
      } else if (E.id === "toepfe") {
        var po = pot(), key = P.toepfe.pot;
        if (key === "kasten") setzePotential(function (x) { return Math.abs(x) < 2.5 ? 0 : V_WAND; });
        else if (key === "topf") setzePotential(function (x) { return Math.abs(x) < po.a ? 0 : po.V0; });
        else if (key === "osz") setzePotential(function (x) { return 0.5 * x * x; });
        else setzePotential(function (x) { var u = x * x / (po.a * po.a) - 1; return po.V0 * u * u; });
        Z.potAn = true; Z.vSkala = po.vSkala;
        Z.basis = basisFuer(key);
        if (P.toepfe.paket) {
          gaussPaket(Z.pR, Z.pI, po.paket[0], po.paket[1], po.paket[2]);
          Z.c = normiereC(projiziere(Z.basis, Z.pR, Z.pI));
        } else {
          var K = Z.basis.phi.length, c = { R: new Float64Array(K), I: new Float64Array(K) };
          P.toepfe.n.forEach(function (an, i) { if (an && i < po.zahl) c.R[i] = 1; });
          Z.c = normiereC(c);
        }
        werteAus(Z.basis, Z.c, 0, Z.pR, Z.pI);
      } else if (E.id === "messung") {
        setzePotential(function (x) { return Math.abs(x) < MESS_A ? 0 : V_WAND; });
        Z.potAn = true; Z.vSkala = 2.4;
        Z.basis = basisFuer("messung");
        var cm = { R: new Float64Array(Z.basis.phi.length), I: new Float64Array(Z.basis.phi.length) };
        cm.R[0] = 1; cm.R[1] = 1; cm.R[2] = 1;
        Z.c = normiereC(cm);
        werteAus(Z.basis, Z.c, 0, Z.pR, Z.pI);
      }
      kugelStart();
      Z.zaehler = { ort: 0, energie: 0 };
      sichtNeu();
      skalaNeu(true);
      potentialNeu();
      rechneWerte();
      Z.dx0 = W.dx; Z.x0 = W.x;
      zeigeExperiment();
    }
    /* Selbst bauen: Wo fängt das Hindernis an, wo hört es auf? Links davon
       zählt als zurückgeworfen, rechts davon als durchgelassen. */
    function bauGrenzen() {
      var v = VORLAGEN.filter(function (o) { return o.id === P.bauen.vorlage; })[0];
      if (!P.bauen.eigen && v && v.grenzen) { Z.bauL = v.grenzen[0]; Z.bauR = v.grenzen[1]; return; }
      var a = -1, b = -1;
      for (var j = 0; j < NX; j++) if (Z.V[j] > 1e-6) { if (a < 0) a = j; b = j; }
      Z.bauL = a < 0 ? 0 : XG[a]; Z.bauR = a < 0 ? 0 : Math.min(BAU_B, XG[b]);
    }
    /* Klassische Kugel zum Vergleich (nur offene Experimente mit einem Paket):
       gleiche Masse, gleicher Startort, gleicher Impuls. Sie rollt mit
       v = √(2 (E − V)/m) und kehrt um, wo V über ihre Energie steigt. */
    function kugelStart() {
      var E = exp(), K = Z.kugel;
      K.an = E.motor === "cn";
      if (!K.an) return;
      var k = E.id === "frei" ? P.frei.k : E.id === "tunneln" ? P.tunneln.k : P.bauen.k;
      K.m = Z.m; K.E = k * k / (2 * Z.m); K.dir = k >= 0 ? 1 : -1;
      K.x = E.id === "frei" ? (k >= 0 ? -8 : 8) : E.id === "tunneln" ? TUN_X0 : BAU_X0;
      K.durch = true;
      for (var j = index(K.x); j < index(20); j++) if (Z.V[j] >= K.E) { K.durch = false; break; }
    }
    function kugelSchritt() {
      var K = Z.kugel;
      if (!K.an || Math.abs(K.x) > 26) return;
      var j = index(K.x), jn = Math.max(0, Math.min(NX - 1, j + K.dir));
      if (Z.V[jn] >= K.E) K.dir = -K.dir;
      var v = Math.sqrt(Math.max(0.0025, 2 * (K.E - Z.V[j]) / K.m));
      K.x += K.dir * v * DT;
    }
    function mischeInterferenz() {
      var f = Math.SQRT1_2, co = Math.cos(P.interferenz.phi), si = Math.sin(P.interferenz.phi);
      for (var j = 0; j < NX; j++) {
        Z.pR[j] = f * (Z.aR[j] + co * Z.bR[j] - si * Z.bI[j]);
        Z.pI[j] = f * (Z.aI[j] + co * Z.bI[j] + si * Z.bR[j]);
      }
    }

    /* sichtbarer Ausschnitt → Gitterbereich, Maßstab, Teilstriche */
    var S = { jA: 0, jB: 0, schritt: 1, n: 0, sx: 1, xm: 0 };
    function schrittWeite(spanne, ziel) {
      var roh = spanne / ziel, e = Math.pow(10, Math.floor(Math.log10(roh))), f = roh / e;
      return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
    }
    function sichtNeu() {
      S.jA = index(Z.sicht[0]); S.jB = index(Z.sicht[1]);
      S.schritt = Math.max(1, Math.ceil((S.jB - S.jA) / (MAXP - 1)));
      S.n = Math.floor((S.jB - S.jA) / S.schritt) + 1;
      S.xm = 0.5 * (Z.sicht[0] + Z.sicht[1]);
      S.sx = BREITE / (Z.sicht[1] - Z.sicht[0]);
      /* Teilstriche auf der x-Achse, beschriftet */
      var sw = schrittWeite(Z.sicht[1] - Z.sicht[0], 8), arr = strichGeo.attributes.position.array, n = 0, t = 0;
      var feinSw = sw / 5;
      for (var v = Math.ceil(Z.sicht[0] / feinSw) * feinSw; v <= Z.sicht[1] + 1e-9 && n < 80; v += feinSw) {
        var x = X(v), gross = Math.abs(v / sw - Math.round(v / sw)) < 1e-6, h = gross ? 0.14 : 0.06;
        arr[6 * n] = x; arr[6 * n + 1] = -h; arr[6 * n + 2] = 0; arr[6 * n + 3] = x; arr[6 * n + 4] = h; arr[6 * n + 5] = 0;
        n++;
        if (gross && t < tickSchilder.length) {
          tickSchilder[t].el.lastChild.textContent = zahl(Math.round(v / sw) * sw, sw < 1 ? 1 : 0);
          tickSchilder[t].welt.set(x, -0.42, 0);
          tickSchilder[t].tickAn = true;
          t++;
        }
      }
      for (; t < tickSchilder.length; t++) tickSchilder[t].tickAn = false;
      strichGeo.attributes.position.needsUpdate = true;
      strichGeo.setDrawRange(0, n * 2);
    }
    function X(x) { return (x - S.xm) * S.sx; }
    function maxBetrag() {
      var m = 0;
      for (var j = S.jA; j <= S.jB; j++) m = Math.max(m, Z.pR[j] * Z.pR[j] + Z.pI[j] * Z.pI[j]);
      return Math.sqrt(m);
    }
    function skalaNeu(sofort) {
      var m = Math.max(maxBetrag(), 0.05);
      Z.skalaZiel = AMP / m;
      if (sofort) Z.skala = Z.skalaZiel;
    }
    function vHoehe(v) { return BODEN + Math.min(HMAX, Math.max(0, v) / Z.vSkala * HMAX); }
    function potentialNeu() {
      var n = 0, P3 = new Float32Array(S.n * 3), P3b = new Float32Array(S.n * 3);
      for (var j = S.jA; j <= S.jB && n < S.n; j += S.schritt, n++) {
        var x = X(XG[j]), y = vHoehe(Z.V[j]);
        potPos[6 * n] = x; potPos[6 * n + 1] = y; potPos[6 * n + 2] = TIEFE;
        potPos[6 * n + 3] = x; potPos[6 * n + 4] = y; potPos[6 * n + 5] = -TIEFE;
        P3[3 * n] = x; P3[3 * n + 1] = y; P3[3 * n + 2] = TIEFE;
        P3b[3 * n] = x; P3b[3 * n + 1] = y; P3b[3 * n + 2] = -TIEFE;
      }
      potGeo.attributes.position.needsUpdate = true;
      potGeo.setDrawRange(0, Math.max(0, n - 1) * 6);
      potVorn.userData.setze(n, P3);
      potHinten.userData.setze(n, P3b);
    }

    /* ----- Zeit voranbringen ----- */
    function simuliere(zeit) {
      var E = exp();
      if (E.art === "station") { if (station) station.schritt(zeit); return; }
      if (E.motor === "basis") {
        Z.t += zeit;
        werteAus(Z.basis, Z.c, Z.t - Z.t0, Z.pR, Z.pI);
        return;
      }
      Z.rest += zeit;
      var n = Math.min(90, Math.floor(Z.rest / DT));
      Z.rest -= n * DT;
      if (Z.rest > 10 * DT) Z.rest = 0;          // zu langsames Gerät: Zeit auslassen
      for (var i = 0; i < n; i++) {
        if (E.motor === "zwei") { Z.cn.schritt(Z.aR, Z.aI, null); Z.cn.schritt(Z.bR, Z.bI, null); }
        else { Z.cn.schritt(Z.pR, Z.pI, Z.weg); kugelSchritt(); }
        Z.t += DT;
      }
      if (E.motor === "zwei") mischeInterferenz();
    }

    /* ----- Messwerte ----- */
    function rechneWerte() {
      /* ⟨p⟩ und ⟨p²⟩ mit derselben zentralen Differenz (sonst passen ihre
         Gitterfehler nicht zusammen und Δp wird zu groß); die Energie mit der
         Vorwärtsdifferenz, die genau zur Gitter-Matrix H gehört */
      var pR = Z.pR, pI = Z.pI, N = 0, sx = 0, sxx = 0, sp = 0, spp = 0, skin = 0, sv = 0;
      for (var j = 1; j < NX - 1; j++) {
        var r = pR[j], i = pI[j], d = r * r + i * i, x = XG[j];
        N += d; sx += x * d; sxx += x * x * d;
        var zr = pR[j + 1] - pR[j - 1], zi = pI[j + 1] - pI[j - 1];
        sp += r * zi - i * zr;
        spp += zr * zr + zi * zi;
        var fr = pR[j + 1] - r, fi = pI[j + 1] - i;
        skin += fr * fr + fi * fi;
        if (Z.V[j] < V_WAND) sv += Z.V[j] * d;
      }
      N *= DX;
      W.norm = N;
      if (N < 1e-6) { W.x = W.dx = W.p = W.dp = W.E = NaN; return; }
      W.x = sx * DX / N;
      W.dx = Math.sqrt(Math.max(0, sxx * DX / N - W.x * W.x));
      W.p = sp / 2 / N;
      W.dp = Math.sqrt(Math.max(0, spp / (4 * DX) / N - W.p * W.p));
      W.E = (skin / DX / (2 * Z.m) + sv * DX) / N;
      if (exp().motor === "basis") {
        var e = 0, s = 0;
        for (var n = 0; n < Z.c.R.length; n++) { var c2 = Z.c.R[n] * Z.c.R[n] + Z.c.I[n] * Z.c.I[n]; e += c2 * Z.basis.E[n]; s += c2; }
        W.E = e / s;
      }
      if (exp().id === "tunneln") {
        var w = P.tunneln.w / 2, l = 0, rr = 0;
        for (j = 0; j < NX; j++) {
          var dd = (pR[j] * pR[j] + pI[j] * pI[j]) * DX;
          if (XG[j] < -w) l += dd; else if (XG[j] > w) rr += dd;
        }
        W.R = l + Z.weg.links; W.T = rr + Z.weg.rechts;
      }
      if (exp().id === "bauen") {
        var bl = 0, br = 0;
        for (j = 0; j < NX; j++) {
          var db = (pR[j] * pR[j] + pI[j] * pI[j]) * DX;
          if (XG[j] < Z.bauL) bl += db; else if (XG[j] > Z.bauR) br += db;
        }
        /* vor dem Auftreffen liegt das ganze Paket links: das zählt noch nicht */
        W.T = br + Z.weg.rechts; W.R = bl + Z.weg.links;
        if (!Z.bauTraf && (W.T > 0.02 || W.R < 0.9)) Z.bauTraf = true;
        if (!Z.bauTraf) W.R = 0;
      }
    }

    /* ----- 3D aktualisieren (1D-Experimente) ----- */
    var spP = new Float32Array(MAXP * 3), spF = new Float32Array(MAXP * 3);
    function zeichne3D() {
      Z.skala += (Z.skalaZiel - Z.skala) * 0.12;
      var n = 0, k = Z.skala, fahneAn = Z.anzeige.fahne, huelleAn = Z.anzeige.huelle, ns = 0;
      var speichenAbstand = Math.max(1, Math.round(S.n / 260));
      for (var j = S.jA; j <= S.jB && n < S.n; j += S.schritt, n++) {
        var x = X(XG[j]), re = Z.pR[j] * k, im = Z.pI[j] * k, b = Math.sqrt(re * re + im * im);
        var hell = glatt(0.015, 0.3, b);
        spP[3 * n] = x; spP[3 * n + 1] = re; spP[3 * n + 2] = im;
        phasenFarbe(re, im, (0.3 + 1.1 * hell) * hell, spF, 3 * n);
        if (fahneAn) {
          var o = 6 * n;
          fahnePos[o] = x; fahnePos[o + 1] = 0; fahnePos[o + 2] = 0;
          fahnePos[o + 3] = x; fahnePos[o + 4] = re; fahnePos[o + 5] = im;
          fahneFarb[o] = 0; fahneFarb[o + 1] = 0; fahneFarb[o + 2] = 0;
          fahneFarb[o + 3] = spF[3 * n] * 0.1; fahneFarb[o + 4] = spF[3 * n + 1] * 0.1; fahneFarb[o + 5] = spF[3 * n + 2] * 0.1;
          if (n % speichenAbstand === 0) {
            var os = 6 * ns;
            speichenPos[os] = x; speichenPos[os + 1] = 0; speichenPos[os + 2] = 0;
            speichenPos[os + 3] = x; speichenPos[os + 4] = re; speichenPos[os + 5] = im;
            speichenFarb[os] = spF[3 * n] * 0.08; speichenFarb[os + 1] = spF[3 * n + 1] * 0.08; speichenFarb[os + 2] = spF[3 * n + 2] * 0.08;
            speichenFarb[os + 3] = spF[3 * n] * 0.6; speichenFarb[os + 4] = spF[3 * n + 1] * 0.6; speichenFarb[os + 5] = spF[3 * n + 2] * 0.6;
            ns++;
          }
        }
        if (huelleAn) {
          for (var q = 0; q < RING; q++) {
            var w = 2 * Math.PI * q / RING, oh = 3 * (n * RING + q);
            huellePos[oh] = x; huellePos[oh + 1] = b * Math.cos(w); huellePos[oh + 2] = b * Math.sin(w);
          }
        }
      }
      spirale.userData.setze(n, spP, spF);
      fahne.visible = speichen.visible = fahneAn;
      if (fahneAn) {
        fahneGeo.attributes.position.needsUpdate = true;
        fahneGeo.attributes.color.needsUpdate = true;
        fahneGeo.setDrawRange(0, Math.max(0, n - 1) * 6);
        speichenGeo.attributes.position.needsUpdate = true;
        speichenGeo.attributes.color.needsUpdate = true;
        speichenGeo.setDrawRange(0, ns * 2);
      }
      huelleMesh.visible = huelleAn;
      if (huelleAn) {
        huelleGeo.attributes.position.needsUpdate = true;
        huelleGeo.setDrawRange(0, Math.max(0, n - 1) * RING * 6);
      }
      /* Potential und Energie */
      potGruppe.visible = Z.potAn && Z.anzeige.potential;
      var eSicht = potGruppe.visible && isFinite(W.E);
      energieLinie.visible = eSicht;
      if (eSicht) {
        /* hinten, damit sie (und ihr Schild) nicht unten aus dem Bild läuft */
        var ye = vHoehe(W.E);
        energieLinie.userData.setze(2, new Float32Array([-BREITE / 2, ye, -TIEFE, BREITE / 2, ye, -TIEFE]));
        sE.welt.set(BREITE / 2, ye, -TIEFE);
        sE.el.lastChild.textContent = "⟨E⟩ = " + zahl(W.E, 2);
      }
      sE.alpha = eSicht ? 1 : 0;
      /* Mittelwert */
      var mi = Z.anzeige.mittel && isFinite(W.x) && W.x > Z.sicht[0] && W.x < Z.sicht[1];
      mittelPunkt.visible = mittelStrich.visible = mi;
      sMittel.alpha = mi ? 1 : 0;
      if (mi) {
        var xm = X(W.x);
        mittelPunkt.position.set(xm, 0, 0);
        mittelStrich.userData.setze(2, new Float32Array([xm, BODEN, 0, xm, 0, 0]));
        sMittel.welt.set(xm, BODEN + 0.5, 0);
      }
      /* klassische Kugel */
      var Kg = Z.kugel, ku = Kg.an && Z.anzeige.kugel && Kg.x > Z.sicht[0] && Kg.x < Z.sicht[1];
      kugelMesh.visible = kugelRing.visible = ku;
      sKugel.alpha = ku && groesse.b >= 520 ? 0.9 : 0;     // auf schmalen Bühnen ist für das Schild kein Platz
      if (ku) {
        var yk = (Z.potAn && Z.anzeige.potential ? vHoehe(Z.V[index(Kg.x)]) : BODEN) + KUGEL_R;
        kugelMesh.position.set(X(Kg.x), yk, TIEFE * 0.55);
        kugelRing.position.copy(kugelMesh.position);
        sKugel.welt.set(X(Kg.x), yk + 0.42, TIEFE * 0.55);
      }
      /* Zeitspur */
      spur.visible = Z.anzeige.spur && spurAnzahl > 1;
      sRe.alpha = sIm.alpha = sX.alpha = 1;
      tickSchilder.forEach(function (s) { s.alpha = s.tickAn ? 0.75 : 0; });
    }

    var spurUhr = 0;
    function spurAufnehmen() {
      var o = spurKopf * SP_C, ref = Math.max(1e-6, (AMP / Z.skalaZiel) * (AMP / Z.skalaZiel));
      for (var c = 0; c < SP_C; c++) {
        var j = Math.round(S.jA + (S.jB - S.jA) * c / (SP_C - 1));
        spurDaten[o + c] = (Z.pR[j] * Z.pR[j] + Z.pI[j] * Z.pI[j]) / ref;
      }
      spurKopf = (spurKopf + 1) % SP_M;
      spurAnzahl = Math.min(SP_M, spurAnzahl + 1);
      var s = 0, f = FARBE.akzent;
      for (var r = 0; r < spurAnzahl; r++) {
        var zeile = (spurKopf - 1 - r + SP_M) % SP_M, z = TIEFE - 2 * TIEFE * r / (SP_M - 1);
        var alt = 1 - r / SP_M, zo = zeile * SP_C;
        for (c = 0; c < SP_C - 1; c++) {
          for (var e = 0; e < 2; e++) {
            var cc = c + e, h = Math.min(1.4, spurDaten[zo + cc]);
            spurPos[s] = -BREITE / 2 + BREITE * cc / (SP_C - 1); spurPos[s + 1] = BODEN + 0.02 + 1.5 * h; spurPos[s + 2] = z;
            var g = (0.1 + 0.7 * Math.min(1, h * 1.4)) * alt;
            spurFarb[s] = f.r * g; spurFarb[s + 1] = f.g * g; spurFarb[s + 2] = f.b * g;
            s += 3;
          }
        }
      }
      spurGeo.attributes.position.needsUpdate = true;
      spurGeo.attributes.color.needsUpdate = true;
      spurGeo.setDrawRange(0, s / 3);
    }

    /* ---------------------------------------------------------------------
       Bedienoberfläche
       --------------------------------------------------------------------- */
    var rahmen = el("div", "qlab-rahmen");
    buehne.parentNode.insertBefore(rahmen, buehne);
    var reiter = el("div", "spiel-leiste qlab-reiter");
    reiter.setAttribute("role", "group");
    reiter.setAttribute("aria-label", "Experiment wählen");
    var reiterKnoepfe = EXPERIMENTE.map(function (E, i) {
      var b = wahlKnopf("");
      b.append(el("span", "qlab-nr", (i < 9 ? "0" : "") + (i + 1)), el("span", "qlab-reiter-name", E.name));
      if (E.art === "station") b.classList.add("qlab-reiter-neu");
      b.addEventListener("click", function () { eingabe(); waehle(i); });
      reiter.append(b);
      return b;
    });
    var haupt = el("div", "qlab-haupt");
    var mitte = el("div", "qlab-mitte");
    var seite = el("div", "spiel-leiste qlab-seite");
    rahmen.append(reiter, haupt);
    haupt.append(mitte, seite);
    mitte.append(buehne);

    /* Anzeige im Bild: was gerade passiert (oben links), Ablesung (unten rechts) */
    var hud = el("div", "qlab-hud");
    var hudKopf = el("p", "qlab-hud-kopf"), hudTitel = el("p", "qlab-hud-titel"), hudZeile = el("p", "qlab-hud-zeile");
    hud.append(hudKopf, hudTitel, hudZeile);
    hud.setAttribute("aria-live", "polite");
    buehne.append(hud);
    var ecken = el("div", "qlab-ecken");
    ecken.setAttribute("aria-hidden", "true");
    buehne.append(ecken);
    var legende = el("div", "qlab-legende");
    buehne.append(legende);
    var ablesung = el("p", "qlab-ablesung");
    buehne.append(ablesung);
    var hinweis = el("p", "spiel-hinweis", grob ? "Wischen: drehen · zwei Finger: näher/weiter" : "Ziehen: drehen · Mausrad: näher/weiter");
    buehne.append(hinweis);
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button";
    vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.title = "Vollbild";
    vollEcke.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.vollbild + "</svg>";
    buehne.append(vollEcke);
    var LEGENDE_1D = '<span class="qlab-rad" aria-hidden="true"></span><span><b>Farbe</b> = Phase von ψ</span>';

    /* Steuerleiste unter dem Bild */
    var steuer = el("div", "spiel-leiste qlab-steuer");
    var bStart = knopf("pause", "Pause", "Anhalten oder weiterlaufen lassen (Leertaste)");
    var bNeu = knopf("neu", "Neu", "Experiment neu starten");
    var medien = el("div", "spiel-reihe spiel-medien");
    medien.append(bStart, bNeu);
    var tempoWahl = el("div", "spiel-tempo");
    tempoWahl.append(el("span", "spiel-tempo-titel", "Tempo"));
    var tempoSeg = el("div", "uni-wahl spiel-segment");
    var TEMPI = [[0.25, "¼"], [0.5, "½"], [1, "1×"], [2, "2×"]];
    var tempoKnoepfe = TEMPI.map(function (t) {
      var b = wahlKnopf(t[1], "Tempo " + t[1]);
      b.addEventListener("click", function () { eingabe(); Z.tempo = t[0]; aktualisiereKnoepfe(); });
      tempoSeg.append(b);
      return b;
    });
    tempoWahl.append(tempoSeg);
    var zeitAnzeige = el("span", "qlab-zeit");
    var luecke = el("span", "qlab-luecke");
    var ansichtWahl = el("div", "spiel-tempo");
    ansichtWahl.append(el("span", "spiel-tempo-titel", "Blick"));
    var ansichtSeg = el("div", "uni-wahl spiel-segment");
    ansichtWahl.append(ansichtSeg);
    var ANSICHTEN_1D = [
      { name: "Schräg", az: 0.5, el: 0.3, titel: "Schräg von vorn" },
      { name: "Vorn", az: 0, el: 0, titel: "Von vorn: x und Re ψ" },
      { name: "Oben", az: 0, el: 1.5, titel: "Von oben: x und Im ψ" },
      { name: "Längs", az: Math.PI / 2, el: 0.02, zoom: 1.18, titel: "Längs der x-Achse: Re ψ und Im ψ, die Phase als Drehung" }
    ];
    var ansichtKnoepfe = [];
    function ansichten() { return station ? station.ansichten : ANSICHTEN_1D; }
    function baueAnsichten() {
      ansichtSeg.textContent = "";
      ansichtKnoepfe = ansichten().map(function (a, i) {
        var b = wahlKnopf(a.name, a.titel);
        b.addEventListener("click", function () { eingabe(); blick(i); });
        ansichtSeg.append(b);
        return b;
      });
    }
    steuer.append(medien, tempoWahl, zeitAnzeige, luecke, ansichtWahl);
    mitte.append(steuer);

    /* drei Diagramme */
    var plots = el("div", "qlab-plots");
    function plotKarte() {
      var k = el("figure", "qlab-plot");
      var kopf = el("figcaption", "qlab-plot-kopf");
      var titel = el("span", "qlab-plot-titel");
      var lg = el("span", "qlab-plot-legende");
      kopf.append(titel, lg);
      var c = el("canvas");
      c.setAttribute("aria-hidden", "true");
      k.append(kopf, c);
      plots.append(k);
      return { karte: k, canvas: c, ctx: c.getContext("2d"), titel: titel, legende: lg, b: 0, h: 0 };
    }
    var plotDichte = plotKarte(), plotWelle = plotKarte(), plotEnergie = plotKarte();
    var PLOTS = [plotDichte, plotWelle, plotEnergie];
    var PLOTKOPF_1D = [
      ["Aufenthaltswahrscheinlichkeit", '<i class="qlab-li-dichte"></i>|ψ|²'],
      ["Real- und Imaginärteil", '<i class="qlab-li-re"></i>Re ψ<i class="qlab-li-im"></i>Im ψ'],
      ["Potential und Energie", '<i class="qlab-li-v"></i>V(x)<i class="qlab-li-e"></i>Energie']
    ];
    mitte.append(plots);

    /* Seitenleiste: Experiment, Einstellungen, Messwerte, Darstellung */
    /* Tafeln mit Titel sind einklappbar (Wunsch des Betreibers 2026-12-23:
       nicht alles auf einmal zeigen). Der Titel ist ein Knopf; ist die Tafel
       zu, blendet die Klasse uni-tafel-zu alles außer dem Titel aus (CSS). */
    function tafel(klasse, titel, offen) {
      if (!titel) { var ohne = el("div", "spiel-tafel " + klasse); seite.append(ohne); return ohne; }
      var t = el("div", "spiel-tafel " + klasse), kopf = el("button", "spiel-tafel-titel uni-klapp");
      kopf.type = "button";
      kopf.append(el("span", null, titel), el("i"));
      function setze(an) { kopf.setAttribute("aria-expanded", an ? "true" : "false"); t.classList.toggle("uni-tafel-zu", !an); }
      kopf.addEventListener("click", function () { setze(t.classList.contains("uni-tafel-zu")); });
      setze(!!offen);
      t.append(kopf);
      seite.append(t);
      return t;
    }
    var tExp = tafel("qlab-experiment");
    var expKopf = el("p", "spiel-tafel-titel"), expTitel = el("h2", "qlab-exp-titel"), expText = el("p", "qlab-exp-text");
    tExp.append(expKopf, expTitel, expText);
    /* ----- Aufgaben mit Erfolgsmeldung (Schritt 378) -----
       Je Experiment ein bis zwei Aufgaben. ok() prüft den laufenden Versuch,
       danach = Satz, der erklärt, was man gerade gesehen hat. Gelöstes merkt
       sich der Browser (localStorage „qlab-aufgaben“). */
    function fertigGelaufen() { return W.R + W.T > 0.97; }
    var AUFGABEN = {
      frei: [
        { id: "frei-links", text: "Lass das Paket nach links fliegen.",
          ok: function () { return Z.t > 1.5 && W.p < -0.4; },
          danach: "Die Spirale ist jetzt andersherum gewickelt. Ihr Drehsinn legt die Flugrichtung fest." },
        { id: "frei-doppelt", text: "Stell das Paket so ein, dass es doppelt so breit wird, solange es noch im Bild ist.",
          ok: function () { return W.dx > 2 * Z.dx0 && Math.abs(W.x) < 11 && W.norm > 0.98; },
          danach: "Ein schmales Paket mischt viele Impulse. Die schnellen Anteile laufen den langsamen davon." }
      ],
      toepfe: [
        { id: "toepfe-schwappen", text: "Bring die Dichte |ψ|² in Bewegung. Ein einzelner Zustand reicht dafür nicht.",
          ok: function () { return Z.t > 1 && (P.toepfe.paket || P.toepfe.n.filter(Boolean).length > 1); },
          danach: "Zwei Zustände drehen sich verschieden schnell. Erst ihre Überlagerung schwappt hin und her." },
        { id: "toepfe-tunnel", text: "Wähle die Doppelmulde und bring das Teilchen von einer Mulde in die andere.",
          ok: function () { return P.toepfe.pot === "doppel" && Math.abs(Z.x0) > 0.5 && W.x * Z.x0 < 0 && Math.abs(W.x) > 0.5; },
          danach: "Zwischen den Mulden liegt ein Hügel, der höher ist als die Energie. Das Teilchen ist hindurchgetunnelt." }
      ],
      tunneln: [
        { id: "tunneln-haelfte", text: "Stell die Barriere so ein, dass etwa die Hälfte durchkommt (40 bis 60 %). Sie soll höher bleiben als die Energie.",
          ok: function () { return fertigGelaufen() && W.T > 0.4 && W.T < 0.6 && P.tunneln.V0 > P.tunneln.k * P.tunneln.k / 2; },
          danach: "Die Kugel prallt jedes Mal ab. Die Welle kommt zur Hälfte durch eine Wand, über die sie nicht hinwegkäme." },
        { id: "tunneln-dicht", text: "Mach die Wand dicht: Weniger als 1 % soll durchkommen.",
          ok: function () { return fertigGelaufen() && W.T < 0.01 && P.tunneln.V0 > 0; },
          danach: "Jedes Stück mehr Breite kostet denselben Faktor. Der Durchlass fällt deshalb sehr schnell." }
      ],
      interferenz: [
        { id: "interferenz-dunkel", text: "Sorg dafür, dass genau in der Mitte bei x = 0 nichts ankommt, während sich die Pakete treffen.",
          ok: function () {
            var j0 = index(0), d0 = Z.pR[j0] * Z.pR[j0] + Z.pI[j0] * Z.pI[j0];
            return Math.abs(Z.t - INT_X0 / P.interferenz.k) < 0.4 && d0 < 0.004;
          },
          danach: "Jedes Paket allein wäre dort gewesen. Zusammen löschen sie sich aus, weil ihre Wellen entgegengesetzt zeigen." }
      ],
      messung: [
        { id: "messung-viele", text: "Ein einzelner Ort ist Zufall. Finde heraus, wo das Teilchen am häufigsten gefunden wird.",
          ok: function () { return Z.mess === "viele"; },
          danach: "Die 1000 Treffer häufen sich dort, wo |ψ|² groß ist. Mehr als diese Wahrscheinlichkeit lässt sich nicht vorhersagen." },
        { id: "messung-energie", text: "Miss die Energie zweimal hintereinander.",
          ok: function () { return Z.zaehler.energie >= 2; },
          danach: "Die zweite Messung bringt sicher dasselbe Ergebnis. Die erste hat den Zustand festgelegt." }
      ],
      bauen: [
        { id: "bauen-kristall", text: "Wähle den Kristall. Seine Hügel sind niedriger als die Energie, trotzdem kommt fast nichts durch. Finde einen Impuls, bei dem über 90 % durchkommen.",
          ok: function () { return !P.bauen.eigen && P.bauen.vorlage === "kristall" && fertigGelaufen() && W.T > 0.9; },
          danach: "Passt die Wellenlänge zum Abstand der Hügel, addieren sich alle kleinen Echos. So entstehen in Kristallen verbotene Energien." },
        { id: "bauen-halb", text: "Zeichne selbst ein Hindernis, das das Paket ungefähr halbiert (40 bis 60 % durch).",
          ok: function () { return P.bauen.eigen && fertigGelaufen() && W.T > 0.4 && W.T < 0.6; },
          danach: "Du hast einen Strahlteiler für Materiewellen gebaut. Die Kugel kann sich nicht teilen, sie geht ganz durch oder ganz zurück." }
      ]
    };
    var geloest = {};
    try { geloest = JSON.parse(localStorage.getItem("qlab-aufgaben") || "{}") || {}; } catch (e) { geloest = {}; }
    var aufgabeBox = el("div", "qlab-aufgabe"), aufgabeMarke = el("p", "qlab-aufgabe-marke"), aufgabeText = el("p", "qlab-aufgabe-text");
    var aufgabeWeiter = el("button", "uni-knopf qlab-aufgabe-weiter", "Nächste Aufgabe");
    aufgabeWeiter.type = "button";
    aufgabeBox.append(aufgabeMarke, aufgabeText, aufgabeWeiter);
    aufgabeBox.setAttribute("aria-live", "polite");
    tExp.append(aufgabeBox);
    var aufgabe = null, aufgabeFertig = false;     // laufende Aufgabe; gerade gelöst und noch angezeigt
    function aufgabenListe() { return (!station && AUFGABEN[exp().id]) || []; }
    function zeigeAufgabe() {
      var liste = aufgabenListe(), offen = liste.filter(function (a) { return !geloest[a.id]; });
      reiterKnoepfe.forEach(function (b, i) {
        var l = AUFGABEN[EXPERIMENTE[i].id];
        b.classList.toggle("qlab-reiter-geloest", !!l && l.every(function (a) { return geloest[a.id]; }));
      });
      aufgabeFertig = false;
      aufgabe = offen[0] || null;
      aufgabeBox.hidden = !liste.length;
      aufgabeBox.classList.remove("qlab-aufgabe-geschafft");
      aufgabeWeiter.hidden = true;
      if (!liste.length) return;
      if (!aufgabe) {
        aufgabeBox.classList.add("qlab-aufgabe-geschafft");
        aufgabeMarke.textContent = liste.length > 1 ? "Alle " + liste.length + " Aufgaben gelöst" : "Aufgabe gelöst";
        aufgabeText.textContent = "";
        return;
      }
      aufgabeMarke.textContent = "Aufgabe " + (liste.indexOf(aufgabe) + 1) + " von " + liste.length;
      aufgabeText.textContent = aufgabe.text;
    }
    function pruefeAufgabe() {
      if (!aufgabe || aufgabeFertig || station || Z.zeichnet) return;
      var ok = false;
      try { ok = aufgabe.ok(); } catch (e) { ok = false; }
      if (!ok) return;
      geloest[aufgabe.id] = true;
      try { localStorage.setItem("qlab-aufgaben", JSON.stringify(geloest)); } catch (e) {}
      aufgabeFertig = true;
      Z.geschafftZeit = performance.now();
      Z.geschafftText = aufgabe.danach;
      var liste = aufgabenListe(), rest = liste.filter(function (a) { return !geloest[a.id]; }).length;
      aufgabeBox.classList.add("qlab-aufgabe-geschafft");
      aufgabeMarke.textContent = "Geschafft";
      aufgabeText.textContent = aufgabe.danach;
      aufgabeWeiter.hidden = !rest;
      reiterKnoepfe[Z.exp].classList.toggle("qlab-reiter-geloest", !rest);
      hudStand = "";
      zeigeHud();
    }
    aufgabeWeiter.addEventListener("click", function () { eingabe(); zeigeAufgabe(); zeigeTipp(); });
    function zeigeTipp() {
      /* Solange eine Aufgabe offen ist, steht kein zweiter Hinweis daneben */
      var E = exp(), t = station ? (station.tipp || "") : (E.id === "toepfe" ? pot().tipp : E.tipp);
      einTipp.textContent = aufgabe ? "" : (t || "");
    }

    var tEin = tafel("qlab-einstellungen", "Einstellungen", true);
    var einInhalt = el("div", "qlab-ein-inhalt");
    var einTipp = el("p", "qlab-tipp");
    tEin.append(einInhalt, einTipp);
    var tWerte = tafel("qlab-messwerte", "Messwerte");
    var werteListe = el("dl", "loch-werte qlab-werte");
    tWerte.append(werteListe);
    var tDarst = tafel("qlab-darstellung", "Darstellung");
    var schalterReihe = el("div", "spiel-schalter qlab-schalter");
    tDarst.append(schalterReihe);
    var SCHALTER = [
      ["fahne", "Speichen zur Achse"],
      ["huelle", "Betrag |ψ| als Hülle"],
      ["potential", "Potential im Bild"],
      ["spur", "Zeitspur auf dem Boden"],
      ["mittel", "Mittelwert ⟨x⟩"],
      ["kugel", "Klassische Kugel zum Vergleich"],
      ["auto", "Höhe automatisch"]
    ];
    var schalterKnoepfe = {};
    SCHALTER.forEach(function (s) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      b.append(el("span", "uni-schalter-text", s[1]), el("span", "uni-schalter-bahn"));
      b.addEventListener("click", function () {
        eingabe();
        Z.anzeige[s[0]] = !Z.anzeige[s[0]];
        if (s[0] === "spur") { spurAnzahl = 0; spurKopf = 0; }
        if (s[0] === "auto" && !Z.anzeige.auto) skalaNeu(false);
        aktualisiereKnoepfe();
      });
      schalterKnoepfe[s[0]] = b;
      schalterReihe.append(b);
    });

    /* ----- Bausteine für die Einstellungen (auch für die Stationen) ----- */
    function regel(name, min, max, schritt, wert, format, beiAenderung, live) {
      var box = el("div", "qlab-regel");
      var kopf = el("label", "qlab-regel-kopf");
      var anzeige = el("b", "", format(wert));
      kopf.append(el("span", "", name), anzeige);
      var r = el("input", "loch-regler");
      r.type = "range"; r.min = min; r.max = max; r.step = schritt; r.value = wert;
      r.setAttribute("aria-label", name);
      r.addEventListener("input", function () {
        anzeige.textContent = format(+r.value);
        if (live) beiAenderung(+r.value);
      });
      r.addEventListener("change", function () { eingabe(); beiAenderung(+r.value); });
      box.append(kopf, r);
      einInhalt.append(box);
      return r;
    }
    function auswahl(name, optionen, aktiv, beiWahl, klasse) {
      if (name) einInhalt.append(el("p", "qlab-unter", name));
      var reihe = el("div", "qlab-knoepfe " + (klasse || ""));
      var liste = optionen.map(function (o, i) {
        var b = wahlKnopf(o.text, o.titel, o.html);
        b.setAttribute("aria-pressed", aktiv(i) ? "true" : "false");
        b.addEventListener("click", function () { eingabe(); beiWahl(i); });
        reihe.append(b);
        return b;
      });
      einInhalt.append(reihe);
      return liste;
    }
    function schalterKnopf(text, an, beiWechsel) {
      var b = el("button", "uni-schalter qlab-vgl");
      b.type = "button";
      b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      b.setAttribute("aria-pressed", an ? "true" : "false");
      b.addEventListener("click", function () {
        eingabe();
        var neu = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", neu ? "true" : "false");
        beiWechsel(neu);
      });
      einInhalt.append(b);
      return b;
    }
    var ergebnis = null;
    function baueEinstellungen() {
      einInhalt.textContent = "";
      ergebnis = null;
      var E = exp();
      if (station) {
        station.einstellungen();
        zeigeTipp();
        return;
      }
      if (E.id === "frei") {
        var p = P.frei;
        auswahl("Masse m", [{ text: "½" }, { text: "1" }, { text: "2" }],
          function (i) { return [0.5, 1, 2][i] === p.m; },
          function (i) { p.m = [0.5, 1, 2][i]; starte(); });
        regel("Breite σ des Pakets", 0.4, 2.5, 0.1, p.s, function (v) { return zahl(v, 1); }, function (v) { p.s = v; starte(); });
        regel("Impuls p₀ = ħk₀", -4, 4, 0.1, p.k, function (v) { return zahl(v, 1); }, function (v) { p.k = v; starte(); });
      } else if (E.id === "toepfe") {
        var t = P.toepfe, keys = ["kasten", "topf", "osz", "doppel"];
        auswahl("Potential", keys.map(function (k) { return { text: POTENTIALE[k].name }; }),
          function (i) { return keys[i] === t.pot; },
          function (i) { t.pot = keys[i]; t.paket = false; t.n = [true, false, false, false, false, false]; starte(); },
          "qlab-zwei");
        var po = pot(), opt = [];
        for (var i = 0; i < po.zahl; i++) opt.push({ text: "n = " + (i + po.start), titel: "Eigenzustand n = " + (i + po.start) + " an- oder abschalten" });
        auswahl("Zustände (mehrere möglich)", opt,
          function (i) { return !t.paket && t.n[i]; },
          function (i) {
            if (t.paket) { t.paket = false; t.n = [false, false, false, false, false, false]; }
            t.n[i] = !t.n[i];
            if (!t.n.some(Boolean)) t.n[i] = true;
            starte();
          }, "qlab-drei");
        var bPaket = wahlKnopf("Teilchen loslassen", "Ein Gauß-Paket am Rand loslassen");
        bPaket.classList.add("qlab-breit");
        bPaket.setAttribute("aria-pressed", t.paket ? "true" : "false");
        bPaket.addEventListener("click", function () { eingabe(); t.paket = true; starte(); });
        einInhalt.append(bPaket);
      } else if (E.id === "tunneln") {
        var q = P.tunneln;
        regel("Höhe V₀ der Barriere", 0, 5, 0.1, q.V0, function (v) { return zahl(v, 1); }, function (v) { q.V0 = v; starte(); });
        regel("Breite w der Barriere", 0.2, 3, 0.1, q.w, function (v) { return zahl(v, 1); }, function (v) { q.w = v; starte(); });
        regel("Impuls p₀", 0.5, 4, 0.1, q.k,
          function (v) { return zahl(v, 1) + " · E = " + zahl(v * v / 2, 2); }, function (v) { q.k = v; starte(); });
      } else if (E.id === "interferenz") {
        var r = P.interferenz;
        regel("Impuls p₀ der Pakete", 0.5, 4, 0.1, r.k, function (v) { return "±" + zahl(v, 1); }, function (v) { r.k = v; starte(); });
        regel("Phasenunterschied φ", 0, 360, 5, Math.round(r.phi * 180 / Math.PI), function (v) { return Math.round(v) + "°"; },
          function (v) { r.phi = v * Math.PI / 180; mischeInterferenz(); }, true);
        schalterKnopf("Ohne Interferenz zum Vergleich", r.vergleich, function (an) { r.vergleich = an; });
      } else if (E.id === "bauen") {
        var bb = P.bauen;
        auswahl("Vorlage", VORLAGEN.map(function (v) { return { text: v.name }; }),
          function (i) { return !bb.eigen && VORLAGEN[i].id === bb.vorlage; },
          function (i) { ladeVorlage(VORLAGEN[i].id); starte(); }, "qlab-zwei");
        regel("Impuls p₀", 0.5, 3.2, 0.1, bb.k,
          function (v) { return zahl(v, 1) + " · E = " + zahl(v * v / 2, 2); }, function (v) { bb.k = v; starte(); });
        if (grob) {
          schalterKnopf("Mit dem Finger zeichnen", Z.fingerZeichnen, function (an) {
            Z.fingerZeichnen = an;
            plotEnergie.karte.classList.toggle("qlab-zeichnen", an);
          });
        }
        einInhalt.append(el("p", "qlab-ergebnis", grob
          ? "Schalte „Mit dem Finger zeichnen“ ein und fahr dann im Diagramm „Potential“ mit dem Finger entlang."
          : "Zieh mit der Maus durch das Diagramm „Potential“: So hoch, wie du ziehst, wird die Wand."));
      } else if (E.id === "messung") {
        var mm = P.messung;
        var reihe = el("div", "qlab-knoepfe qlab-mess");
        [["Ort messen", messeOrt], ["Energie messen", messeEnergie], ["1000-mal messen", messeViele]].forEach(function (a) {
          var b = wahlKnopf(a[0]);
          b.addEventListener("click", function () { eingabe(); a[1](); });
          reihe.append(b);
        });
        einInhalt.append(reihe);
        ergebnis = el("p", "qlab-ergebnis", "Noch nichts gemessen.");
        einInhalt.append(ergebnis);
        regel("Genauigkeit des Detektors σ", 0.1, 1, 0.05, mm.genau, function (v) { return zahl(v, 2); }, function (v) { mm.genau = v; });
      }
      zeigeTipp();
    }

    /* ----- Messen ----- */
    function zufallsOrt() {
      var sum = 0, j, ziel;
      for (j = 0; j < NX; j++) sum += Z.pR[j] * Z.pR[j] + Z.pI[j] * Z.pI[j];
      ziel = Math.random() * sum;
      for (j = 0; j < NX; j++) { ziel -= Z.pR[j] * Z.pR[j] + Z.pI[j] * Z.pI[j]; if (ziel <= 0) break; }
      return XG[Math.min(j, NX - 1)] + (Math.random() - 0.5) * DX;
    }
    function messeOrt() {
      var x = zufallsOrt(), s = P.messung.genau;
      gaussPaket(Z.pR, Z.pI, x, s, 0);
      /* im Kasten muss ψ an den Wänden glatt auf null gehen; ein hart
         abgeschnittenes Paket hätte unendlich viel Energie */
      for (var j = 0; j < NX; j++) {
        var d = MESS_A - Math.abs(XG[j]), w = d > 0 ? 1 - Math.exp(-d * d / (2 * s * s)) : 0;
        Z.pR[j] *= w; Z.pI[j] *= w;
      }
      Z.c = normiereC(projiziere(Z.basis, Z.pR, Z.pI));
      Z.t0 = Z.t;
      werteAus(Z.basis, Z.c, 0, Z.pR, Z.pI);
      Z.histo = null;
      Z.mess = "ort";
      Z.messX = x;
      Z.blitzZeit = Z.messZeit = performance.now();
      skalaNeu(false);
      if (ergebnis) ergebnis.innerHTML = "Gemessen: <b>x = " + zahl(x, 2) + "</b>. Danach ist ψ ein schmales Paket an dieser Stelle.";
    }
    function messeEnergie() {
      var r = Math.random(), n, K = Z.c.R.length;
      for (n = 0; n < K; n++) { r -= Z.c.R[n] * Z.c.R[n] + Z.c.I[n] * Z.c.I[n]; if (r <= 0) break; }
      n = Math.min(n, K - 1);
      var c = { R: new Float64Array(K), I: new Float64Array(K) };
      c.R[n] = 1;
      Z.c = c; Z.t0 = Z.t;
      werteAus(Z.basis, Z.c, 0, Z.pR, Z.pI);
      Z.histo = null;
      Z.mess = "energie";
      Z.messN = n;
      Z.zaehler.energie++;
      Z.blitzZeit = -1e9;
      Z.messZeit = performance.now();
      skalaNeu(false);
      if (ergebnis) ergebnis.innerHTML = "Gemessen: <b>E = " + zahl(Z.basis.E[n], 3) + "</b> (n = " + (n + 1) +
        "). Jetzt ist ψ dieser Eigenzustand und bleibt es.";
    }
    function messeViele() {
      var BINS = 60, x0 = -MESS_A, x1 = MESS_A, bins = new Float64Array(BINS), i;
      for (i = 0; i < TREFFER; i++) {
        var x = zufallsOrt(), b = Math.floor((x - x0) / (x1 - x0) * BINS);
        if (b >= 0 && b < BINS) bins[b]++;
        trefferPos[3 * i] = X(x); trefferPos[3 * i + 1] = BODEN + 0.03; trefferPos[3 * i + 2] = (Math.random() * 2 - 1) * TIEFE * 0.9;
      }
      var bw = (x1 - x0) / BINS;
      for (i = 0; i < BINS; i++) bins[i] /= TREFFER * bw;
      Z.histo = { bins: bins, x0: x0, x1: x1 };
      trefferGeo.attributes.position.needsUpdate = true;
      Z.trefferZeit = performance.now();
      Z.mess = "viele";
      Z.messZeit = performance.now();
      Z.laeuft = false;
      aktualisiereKnoepfe();
      if (ergebnis) ergebnis.innerHTML = "<b>1000 Kopien</b> desselben Zustands gemessen. Die Balken folgen |ψ|². Die Zeit steht, damit du vergleichen kannst.";
    }

    /* ----- Messwerte-Liste je Experiment ----- */
    var werteZeilen = [];
    function baueWerte() {
      werteListe.textContent = "";
      var E = exp(), liste;
      if (station) liste = station.werte;
      else if (E.id === "tunneln") liste = [["t", "Zeit"], ["E", "Energie ⟨E⟩"], ["R", "Reflektiert R"], ["T", "Durchgelassen T"], ["Tth", "T laut Formel"], ["V0", "Barriere V₀"]];
      else if (E.id === "bauen") liste = [["t", "Zeit"], ["E", "Energie ⟨E⟩"], ["R", "Zurückgeworfen R"], ["T", "Durchgelassen T"], ["drin", "Noch im Hindernis"], ["kugel", "Kugel"]];
      else if (E.id === "toepfe") liste = [["t", "Zeit"], ["E", "Energie ⟨E⟩"], ["x", "Ort ⟨x⟩"], ["dx", "Unschärfe Δx"], ["p", "Impuls ⟨p⟩"], ["dp", "Unschärfe Δp"]];
      else if (E.id === "messung") liste = [["t", "Zeit"], ["E", "Energie ⟨E⟩"], ["x", "Ort ⟨x⟩"], ["dx", "Unschärfe Δx"], ["wieder", "Wiederkehr bei"], ["dxdp", "Δx · Δp"]];
      else liste = [["t", "Zeit"], ["x", "Ort ⟨x⟩"], ["dx", "Unschärfe Δx"], ["p", "Impuls ⟨p⟩"], ["dp", "Unschärfe Δp"], ["dxdp", "Δx · Δp"]];
      werteZeilen = liste.map(function (w) {
        var d = el("div"), dt = el("dt", "", w[1]), dd = el("dd");
        d.append(dt, dd);
        werteListe.append(d);
        return { id: w[0], dd: dd };
      });
    }
    function wert1d(id) {
      switch (id) {
        case "t": return [zahl(Z.t, 1), ""];
        case "x": return [zahl(W.x, 2), ""];
        case "dx": return [zahl(W.dx, 2), ""];
        case "p": return [zahl(W.p, 2), ""];
        case "dp": return [zahl(W.dp, 2), ""];
        case "dxdp": return [zahl(W.dx * W.dp, 3), "nie unter 0,5"];
        case "E": return [zahl(W.E, 3), ""];
        case "R": return [prozent(W.R), ""];
        case "T": return [prozent(W.T), ""];
        case "Tth": return [prozent(Z.tTheorie), "gemittelt übers Paket"];
        case "drin": return [prozent(Math.max(0, 1 - W.R - W.T - (Z.bauTraf ? 0 : 1))), ""];
        case "kugel": return [Z.kugel.durch ? "kommt durch" : "kehrt um", "klassisch"];
        case "V0": return [zahl(P.tunneln.V0, 1), W.E < P.tunneln.V0 ? "höher als E" : "niedriger als E"];
        case "wieder":
          var T = 4 * 4 * MESS_A * MESS_A / Math.PI;     // 4 m L² / (π ħ), L = 2a
          return ["t = " + zahl(Z.t0 + T, 0), Z.mess === "ort" ? "nach der Messung" : "jeder Zustand"];
      }
      return ["–", ""];
    }
    function zeigeWerte() {
      werteZeilen.forEach(function (z) {
        var w = station ? station.wert(z.id) : wert1d(z.id);
        z.dd.innerHTML = w[0] + (w[1] ? "<small>" + w[1] + "</small>" : "");
      });
      zeitAnzeige.textContent = station ? "" : "t = " + zahl(Z.t, 1);
    }

    /* ----- Was gerade passiert (Anzeige im Bild) ----- */
    function hud1d() {
      var E = exp(), jetzt = performance.now();
      if (jetzt - Z.geschafftZeit < 4500) return { titel: "Aufgabe gelöst", zeile: Z.geschafftText };
      if (Z.endeZeit) return { titel: "Neustart", zeile: "ψ hat das Bild verlassen." };
      if (E.id === "frei") {
        return { titel: W.dx > Z.dx0 * 1.15 ? "Das Paket zerfließt" : "Ein Paket fliegt",
          zeile: "Δx " + zahl(Z.dx0, 2) + " → " + zahl(W.dx, 2) + ", Δp bleibt " + zahl(W.dp, 2) + "." };
      }
      if (E.id === "toepfe") {
        var besetzt = [], po = pot();
        for (var n = 0; n < po.zahl; n++) if (Z.c.R[n] * Z.c.R[n] + Z.c.I[n] * Z.c.I[n] > 0.01) besetzt.push(n);
        if (P.toepfe.paket) return { titel: "Ein Teilchen im " + po.name, zeile: "Viele Eigenzustände, jeder dreht sich anders schnell." };
        if (besetzt.length === 1) return { titel: "Stationär: |ψ|² steht still", zeile: "Die Spirale dreht sich, die Dichte bleibt gleich." };
        var dE = Math.abs(Z.basis.E[besetzt[1]] - Z.basis.E[besetzt[0]]);
        return { titel: "Überlagerung: die Dichte schwingt", zeile: "Periode 2π/ΔE = " + zahl(2 * Math.PI / dE, 1) + "." };
      }
      if (E.id === "tunneln") {
        var q = P.tunneln, v = q.k, tTreff = (Math.abs(TUN_X0) - q.w / 2 - 2 * TUN_S) / v, tFertig = tTreff + (6 * TUN_S + q.w) / v;
        var vergleich = W.E < q.V0 ? "E = " + zahl(W.E, 2) + " < V₀ = " + zahl(q.V0, 1) + ": klassisch unmöglich." : "E = " + zahl(W.E, 2) + " > V₀ = " + zahl(q.V0, 1) + ": trotzdem Reflexion.";
        if (Z.t < tTreff) return { titel: "Das Paket läuft auf die Barriere zu", zeile: vergleich };
        if (Z.t < tFertig) return { titel: "Das Paket trifft die Barriere", zeile: "Die Welle teilt sich." };
        return { titel: prozent(W.T) + " getunnelt, " + prozent(W.R) + " zurück", zeile: "Formel: " + prozent(Z.tTheorie) + "." };
      }
      if (E.id === "bauen") {
        var kl = Z.kugel.durch ? "Eine Kugel mit dieser Energie käme ganz durch." : "Eine Kugel mit dieser Energie würde umkehren.";
        if (Z.zeichnet) return { titel: "Du zeichnest das Potential", zeile: "Loslassen startet das Paket." };
        if (!Z.bauTraf) return { titel: "Das Paket läuft auf dein Hindernis zu", zeile: kl };
        if (W.R + W.T < 0.97) return { titel: "Die Welle teilt sich", zeile: prozent(Math.max(0, 1 - W.R - W.T)) + " stecken noch im Hindernis." };
        return { titel: prozent(W.T) + " durch, " + prozent(W.R) + " zurück", zeile: Z.kugel.durch ? "Die Kugel: immer durch." : "Die Kugel: immer zurück." };
      }
      if (E.id === "interferenz") {
        var tTreffen = (INT_X0 - 2.5 * INT_S) / P.interferenz.k, tVorbei = (INT_X0 + 2.5 * INT_S) / P.interferenz.k;
        if (Z.t < tTreffen) return { titel: "Zwei Pakete laufen aufeinander zu", zeile: "Jedes für sich ist glatt." };
        if (Z.t < tVorbei) return { titel: "Interferenz: Streifen im Abstand " + zahl(Math.PI / P.interferenz.k, 2), zeile: "Verstärkung und Auslöschung." };
        return { titel: "Die Pakete laufen durcheinander hindurch", zeile: "Danach sind beide wie vorher." };
      }
      /* Messung */
      var seit = (jetzt - Z.messZeit) / 1000;
      if (Z.mess === "ort" && seit < 4) return { titel: "Kollaps bei x = " + zahl(Z.messX, 2), zeile: "ψ ist jetzt ein schmales Paket." };
      if (Z.mess === "ort") {
        var T = 4 * 4 * MESS_A * MESS_A / Math.PI, rest = Z.t0 + T - Z.t;
        if (rest > 0) return { titel: "Das Paket zerfließt im Kasten", zeile: "Wiederkehr in " + zahl(rest, 0) + " Zeiteinheiten." };
        return { titel: "Wiederkehr", zeile: "Alle Phasen stimmen wieder überein." };
      }
      if (Z.mess === "energie") return { titel: "Energie gemessen: n = " + (Z.messN + 1), zeile: "Der Zustand bleibt jetzt stehen." };
      if (Z.mess === "viele") return { titel: "1000 Messungen, 1000 Orte", zeile: "Zusammen folgen sie |ψ|² (Bornsche Regel)." };
      return { titel: "Wo ist das Teilchen? Noch offen", zeile: "Überlagerung von n = 1, 2 und 3." };
    }
    function ablesung1d() {
      var E = exp();
      if (E.id === "tunneln" || E.id === "bauen") return "t " + zahl(Z.t, 2) + "   R " + prozent(W.R) + "   T " + prozent(W.T);
      if (E.motor === "basis") return "t " + zahl(Z.t, 2) + "   ⟨E⟩ " + zahl(W.E, 3) + "   ⟨x⟩ " + zahl(W.x, 2);
      return "t " + zahl(Z.t, 2) + "   ⟨x⟩ " + zahl(W.x, 2) + "   Δx·Δp " + zahl(W.dx * W.dp, 3);
    }
    var hudStand = "";
    function zeigeHud() {
      var h = station ? station.hud() : hud1d();
      var neu = h.titel + "|" + h.zeile;
      if (neu === hudStand) return;
      hudStand = neu;
      if (hudTitel.textContent !== h.titel) {
        /* neu einblenden nur bei neuem Text, nicht bei jeder neuen Zahl */
        var gleich = hudTitel.textContent.replace(/[\d,]+/g, "") === h.titel.replace(/[\d,]+/g, "");
        hudTitel.textContent = h.titel;
        if (!gleich) hud.classList.remove("qlab-neu"); void hud.offsetWidth; hud.classList.add("qlab-neu");
      }
      hudZeile.textContent = h.zeile;
    }

    /* ----- Experiment wählen und anzeigen ----- */
    function zeigeExperiment() {
      var E = exp(), nr = (Z.exp < 9 ? "0" : "") + (Z.exp + 1);
      hudKopf.textContent = nr + " / " + (EXPERIMENTE.length < 10 ? "0" : "") + EXPERIMENTE.length + "  ·  " + E.titel.toUpperCase();
      expKopf.textContent = "Experiment " + nr;
      expTitel.textContent = E.id === "toepfe" ? E.titel + ": " + pot().name : E.titel;
      expText.textContent = station ? station.text : E.text;
      reiterKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", i === Z.exp ? "true" : "false"); });
      Z.tTheorie = E.id === "tunneln" ? durchlassPaket(P.tunneln.k, TUN_S, P.tunneln.V0, P.tunneln.w, 1) : NaN;
      if (Z.aufgabeNeu) { Z.aufgabeNeu = false; zeigeAufgabe(); }
      baueEinstellungen();
      baueWerte();
      var koepfe = station ? station.plots.map(function (p) { return [p.titel, p.legende]; }) : PLOTKOPF_1D;
      PLOTS.forEach(function (p, i) { p.titel.textContent = koepfe[i][0]; p.legende.innerHTML = koepfe[i][1]; });
      plotEnergie.karte.classList.toggle("qlab-klickbar", E.id === "toepfe");
      rahmen.classList.toggle("qlab-bauen", E.id === "bauen");
      plotEnergie.karte.classList.toggle("qlab-zeichnen", E.id === "bauen" && (!grob || !!Z.fingerZeichnen));
      if (E.id === "bauen") { PLOTS[2].titel.textContent = "Potential zum Zeichnen"; }
      legende.innerHTML = station ? station.legende : LEGENDE_1D;
      tDarst.hidden = !!station;
      rahmen.classList.toggle("qlab-station", !!station);
      if (!station) rechneWerte();
      zeigeWerte();
      hudStand = "";
      zeigeHud();
      Z.eBereich = null;
      aktualisiereKnoepfe();
    }
    var letzteArt = null;
    function waehle(i) {
      var vorher = letzteArt;
      Z.exp = i;
      Z.laeuft = !U.wenigBewegung;
      aufgabe = null; aufgabeFertig = false; Z.aufgabeNeu = true;
      starte();
      letzteArt = exp().art + (station ? exp().station : "");
      if (letzteArt !== vorher) { baueAnsichten(); blick(0, true); }
      try { history.replaceState(null, "", "#" + EXPERIMENTE[i].id); } catch (e) {}
    }

    function aktualisiereKnoepfe() {
      bStart.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[Z.laeuft ? "pause" : "start"] + "</svg>";
      bStart.append(el("span", "uni-knopf-text", Z.laeuft ? "Pause" : "Start"));
      rahmen.classList.toggle("spiel-laeuft", Z.laeuft);
      tempoKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", TEMPI[i][0] === Z.tempo ? "true" : "false"); });
      ansichtKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", i === Z.kam.ansicht ? "true" : "false"); });
      Object.keys(schalterKnoepfe).forEach(function (k) {
        var an = Z.anzeige[k] && (k !== "potential" || Z.potAn);
        schalterKnoepfe[k].setAttribute("aria-pressed", an ? "true" : "false");
        if (k === "potential") schalterKnoepfe[k].disabled = !Z.potAn;
        if (k === "kugel") { schalterKnoepfe[k].disabled = !Z.kugel.an; if (!Z.kugel.an) schalterKnoepfe[k].setAttribute("aria-pressed", "false"); }
      });
    }
    bStart.addEventListener("click", function () { eingabe(); umschalten(); });
    bNeu.addEventListener("click", function () { eingabe(); starte(); });
    function umschalten() {
      Z.laeuft = !Z.laeuft;
      if (Z.laeuft && exp().id === "messung" && Z.mess === "viele") { Z.histo = null; Z.mess = ""; }
      aktualisiereKnoepfe();
    }

    /* ---------------------------------------------------------------------
       Diagramme (Canvas 2D, Stil eines Oszilloskops)
       --------------------------------------------------------------------- */
    var SCHRIFT = "500 11.5px ui-monospace, \"Cascadia Mono\", \"SF Mono\", Consolas, monospace";
    function plotGroesse(p) {
      var r = p.canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.round(r.width * d) !== p.canvas.width || Math.round(r.height * d) !== p.canvas.height) {
        p.canvas.width = Math.round(r.width * d); p.canvas.height = Math.round(r.height * d);
      }
      p.b = r.width; p.h = r.height;
      p.ctx.setTransform(d, 0, 0, d, 0, 0);
      p.ctx.clearRect(0, 0, p.b, p.h);
    }
    function tickText(v, s) {
      var st = s >= 1 ? 0 : Math.min(3, Math.ceil(-Math.log10(s) - 1e-9));
      return zahl(v, st);
    }
    function achsen(p, x0, x1, y0, y1, ohneX) {
      var c = p.ctx, L = 40, R = 8, O = 6, Un = ohneX ? 6 : 20;
      p.fx = function (x) { return L + (x - x0) / (x1 - x0) * (p.b - L - R); };
      p.fy = function (y) { return O + (1 - (y - y0) / (y1 - y0)) * (p.h - O - Un); };
      p.L = L; p.R = p.b - R; p.O = O; p.U = p.h - Un;
      c.font = SCHRIFT;
      c.lineWidth = 1;
      c.strokeStyle = CSSF.linie;
      c.fillStyle = CSSF.schwach;
      c.setLineDash([1, 3]);
      var v;
      if (!ohneX) {
        var sx = schrittWeite(x1 - x0, Math.max(3, Math.floor((p.b - 40) / 70)));
        c.textAlign = "center"; c.textBaseline = "top";
        for (v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) {
          var X0 = Math.round(p.fx(v)) + 0.5;
          c.beginPath(); c.moveTo(X0, p.O); c.lineTo(X0, p.U); c.stroke();
          c.fillText(tickText(v, sx), X0, p.U + 5);
        }
      }
      var sy = schrittWeite(y1 - y0, 3);
      c.textAlign = "right"; c.textBaseline = "middle";
      for (v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) {
        var Y0 = Math.round(p.fy(v)) + 0.5;
        c.beginPath(); c.moveTo(p.L, Y0); c.lineTo(p.R, Y0); c.stroke();
        c.fillText(tickText(v, sy), p.L - 6, Y0);
      }
      c.setLineDash([]);
      c.strokeStyle = CSSF.linie;
      c.strokeRect(p.L + 0.5, p.O + 0.5, p.R - p.L - 1, p.U - p.O - 1);
    }
    function leuchtStrich(c, farbe, breite) {
      c.save();
      c.shadowColor = farbe; c.shadowBlur = 7;
      c.strokeStyle = farbe; c.lineWidth = breite; c.lineJoin = "round";
      c.stroke();
      c.restore();
    }
    function kurve(p, wert, farbe, breite, fuellBis, strich) {
      var c = p.ctx, n = Math.min(S.n, Math.ceil(p.b - 40) * 2), first = true, i;
      if (n < 2) return;
      function pfad() {
        c.beginPath();
        first = true;
        for (i = 0; i < n; i++) {
          var j = Math.round(S.jA + (S.jB - S.jA) * i / (n - 1));
          var x = p.fx(XG[j]), y = Math.max(p.O - 2, Math.min(p.U + 2, p.fy(wert(j))));
          if (first) { c.moveTo(x, y); first = false; } else c.lineTo(x, y);
        }
      }
      if (fuellBis !== undefined && fuellBis !== null) {
        pfad();
        c.lineTo(p.fx(XG[S.jB]), p.fy(fuellBis)); c.lineTo(p.fx(XG[S.jA]), p.fy(fuellBis)); c.closePath();
        c.globalAlpha = 0.12; c.fillStyle = farbe; c.fill(); c.globalAlpha = 1;
      }
      pfad();
      if (strich) {
        c.setLineDash(strich); c.lineWidth = breite; c.strokeStyle = farbe; c.stroke(); c.setLineDash([]);
      } else leuchtStrich(c, farbe, breite);
    }
    function wandSchatten(p) {
      /* Bereiche mit Potential (Barriere, Wände) dezent hinterlegen */
      if (!Z.potAn) return;
      var c = p.ctx, j, an = -1;
      c.fillStyle = CSSF.kupfer; c.globalAlpha = 0.07;
      var grenze = exp().id === "tunneln" ? 1e-9 : (exp().id === "toepfe" && P.toepfe.pot !== "kasten" ? Infinity : 1e5);
      for (j = S.jA; j <= S.jB + 1; j++) {
        var drin = j <= S.jB && Z.V[j] > grenze;
        if (drin && an < 0) an = j;
        if (!drin && an >= 0) { c.fillRect(p.fx(XG[an]), p.O, p.fx(XG[j - 1]) - p.fx(XG[an]) + 1, p.U - p.O); an = -1; }
      }
      c.globalAlpha = 1;
    }
    function zeichnePlots() {
      if (station) {
        PLOTS.forEach(function (p, i) {
          plotGroesse(p);
          if (p.b < 40) return;
          p.L = 40; p.R = p.b - 8; p.O = 6; p.U = p.h - 20;
          station.zeichnePlot(i, p);
        });
        return;
      }
      var psiRef = AMP / Z.skala, x0 = Z.sicht[0], x1 = Z.sicht[1], pR = Z.pR, pI = Z.pI, c;
      /* 1: |ψ|² */
      var p = plotDichte;
      plotGroesse(p);
      var yMax = psiRef * psiRef * 1.08;
      if (Z.histo) for (var hb = 0; hb < Z.histo.bins.length; hb++) yMax = Math.max(yMax, Z.histo.bins[hb] * 1.05);
      achsen(p, x0, x1, 0, yMax);
      wandSchatten(p);
      c = p.ctx;
      if (Z.histo) {
        var H = Z.histo, bw = (H.x1 - H.x0) / H.bins.length;
        c.fillStyle = CSSF.akzent; c.globalAlpha = 0.4;
        for (var b = 0; b < H.bins.length; b++) {
          var xa = p.fx(H.x0 + b * bw), xb = p.fx(H.x0 + (b + 1) * bw), yb = p.fy(H.bins[b]);
          c.fillRect(xa + 0.5, yb, Math.max(1, xb - xa - 1), p.U - yb);
        }
        c.globalAlpha = 1;
      }
      if (exp().id === "interferenz" && P.interferenz.vergleich) {
        kurve(p, function (j) { return 0.5 * (Z.aR[j] * Z.aR[j] + Z.aI[j] * Z.aI[j] + Z.bR[j] * Z.bR[j] + Z.bI[j] * Z.bI[j]); },
          CSSF.akzent, 1.4, null, [5, 4]);
      }
      kurve(p, function (j) { return pR[j] * pR[j] + pI[j] * pI[j]; }, CSSF.dichte, 1.5, 0);
      /* 2: Re ψ, Im ψ, ±|ψ| */
      p = plotWelle;
      plotGroesse(p);
      achsen(p, x0, x1, -psiRef * 1.08, psiRef * 1.08);
      wandSchatten(p);
      kurve(p, function (j) { return Math.sqrt(pR[j] * pR[j] + pI[j] * pI[j]); }, CSSF.schwach, 1, null, [2, 3]);
      kurve(p, function (j) { return -Math.sqrt(pR[j] * pR[j] + pI[j] * pI[j]); }, CSSF.schwach, 1, null, [2, 3]);
      kurve(p, function (j) { return pI[j]; }, CSSF.kupfer, 1.2);
      kurve(p, function (j) { return pR[j]; }, CSSF.blau, 1.2);
      /* 3: Potential, Niveaus, Energie */
      zeichneEnergie();
    }
    function energieBereich() {
      var E = exp();
      if (E.id === "frei" || E.id === "interferenz") return [0, Math.max(1, (isFinite(W.E) ? W.E : 1) * 1.6)];
      if (E.id === "tunneln") return [0, Math.max(P.tunneln.V0, P.tunneln.k * P.tunneln.k / 2) * 1.35 + 0.2];
      if (E.id === "bauen") return [0, BAU_VMAX + 1];
      var B = Z.basis, oben;
      if (E.id === "messung") oben = Math.max(B.E[2] * 1.5, (isFinite(W.E) ? W.E : 0) * 1.3);
      else {
        /* bis ein Niveau über dem höchsten besetzten, mindestens bis zum vierten */
        var po = pot(), hoch = 3;
        for (var n = 0; n < po.zahl; n++) if (Z.c.R[n] * Z.c.R[n] + Z.c.I[n] * Z.c.I[n] > 0.004) hoch = Math.max(hoch, n + 1);
        oben = B.E[Math.min(po.zahl - 1, hoch)] * 1.12;
        if (po.V0) oben = Math.max(oben, po.V0 * 1.2);
        if (P.toepfe.paket && isFinite(W.E)) oben = Math.max(oben, W.E * 1.3);
      }
      return [0, oben];
    }
    function zeichneEnergie() {
      var p = plotEnergie, E = exp();
      plotGroesse(p);
      var be = energieBereich();
      if (!Z.eBereich) Z.eBereich = be.slice();
      Z.eBereich[1] += (be[1] - Z.eBereich[1]) * 0.15;
      achsen(p, Z.sicht[0], Z.sicht[1], Z.eBereich[0], Z.eBereich[1]);
      var c = p.ctx;
      /* Eigenwerte */
      p.niveaus = [];
      if (E.motor === "basis") {
        var B = Z.basis, zahlN = E.id === "messung" ? 8 : pot().zahl, start = E.id === "messung" ? 1 : pot().start, letzteMarke = 1e9;
        for (var n = 0; n < Math.min(zahlN, B.E.length); n++) {
          var En = B.E[n], y = p.fy(En);
          if (y < p.O) break;
          var c2 = Z.c.R[n] * Z.c.R[n] + Z.c.I[n] * Z.c.I[n], besetzt = c2 > 0.004;
          /* hell im klassisch erlaubten Bereich */
          c.lineWidth = besetzt ? 1.8 : 1;
          c.strokeStyle = besetzt ? CSSF.akzent : CSSF.schwach;
          c.globalAlpha = besetzt ? 0.35 + 0.65 * Math.min(1, c2 * 2.5) : 0.5;
          c.beginPath();
          var drin = false;
          for (var j = S.jA; j <= S.jB; j += 2) {
            var erlaubt = Z.V[j] <= En;
            if (erlaubt && !drin) { c.moveTo(p.fx(XG[j]), y); drin = true; }
            if (!erlaubt && drin) { c.lineTo(p.fx(XG[j]), y); drin = false; }
          }
          if (drin) c.lineTo(p.fx(XG[S.jB]), y);
          c.stroke();
          c.globalAlpha = 1;
          /* Beschriftung nur, wenn sie nicht in die vorige hineinläuft */
          if (letzteMarke - y >= 11) {
            c.fillStyle = besetzt ? CSSF.akzent : CSSF.schwach;
            c.textAlign = "right"; c.textBaseline = "bottom";
            c.fillText("n=" + (n + start) + (besetzt && c2 < 0.995 ? " " + Math.round(c2 * 100) + "%" : ""), p.R - 3, y - 1);
            letzteMarke = y;
          }
          p.niveaus.push({ n: n, y: y });
        }
      }
      /* Selbst bauen: Zeichenfläche hinterlegen */
      if (E.id === "bauen") {
        c.fillStyle = CSSF.kupfer; c.globalAlpha = Z.zeichnet ? 0.09 : 0.045;
        c.fillRect(p.fx(BAU_A), p.fy(BAU_VMAX), p.fx(BAU_B) - p.fx(BAU_A), p.fy(0) - p.fy(BAU_VMAX));
        c.globalAlpha = 1;
        if (!P.bauen.eigen) {
          c.fillStyle = CSSF.schwach; c.textAlign = "center"; c.textBaseline = "top";
          c.fillText(grob ? "hier zeichnen" : "hier mit der Maus zeichnen", p.fx(0.5 * (BAU_A + BAU_B)), p.fy(BAU_VMAX) + 4);
        }
      }
      /* Aufenthaltswahrscheinlichkeit auf der Höhe der Energie (wie im Lehrbuch) */
      if ((E.id === "bauen" || E.id === "tunneln") && isFinite(W.E)) {
        var dMax = 0, jd;
        for (jd = S.jA; jd <= S.jB; jd += 2) dMax = Math.max(dMax, Z.pR[jd] * Z.pR[jd] + Z.pI[jd] * Z.pI[jd]);
        var dRef = Math.max(dMax, 0.02), hub = 0.22 * (Z.eBereich[1] - Z.eBereich[0]);
        c.save(); c.beginPath(); c.rect(p.L, p.O, p.R - p.L, p.U - p.O); c.clip();
        kurve(p, function (j) { return W.E + hub * (Z.pR[j] * Z.pR[j] + Z.pI[j] * Z.pI[j]) / dRef; }, CSSF.dichte, 1.1, W.E);
        c.restore();
      }
      /* klassische Kugel als Punkt auf dem Potential */
      if (Z.kugel.an && Z.anzeige.kugel && Z.kugel.x > Z.sicht[0] && Z.kugel.x < Z.sicht[1]) {
        var kx = p.fx(Z.kugel.x), ky = p.fy(Math.min(Z.V[index(Z.kugel.x)], Z.eBereich[1])) - 5;
        c.beginPath(); c.arc(kx, ky, 4, 0, 2 * Math.PI); c.fillStyle = CSSF.text; c.fill();
      }
      /* Potential */
      if (Z.potAn) kurve(p, function (j) { return Math.min(Z.V[j], Z.eBereich[1] * 2); }, CSSF.kupfer, 1.6);
      else {
        c.strokeStyle = CSSF.kupfer; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(p.L, p.fy(0)); c.lineTo(p.R, p.fy(0)); leuchtStrich(c, CSSF.kupfer, 1.6);
      }
      /* mittlere Energie */
      if (isFinite(W.E)) {
        var ye = p.fy(W.E);
        c.setLineDash([5, 4]); c.strokeStyle = CSSF.text; c.globalAlpha = 0.8; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(p.L, ye); c.lineTo(p.R, ye); c.stroke();
        c.setLineDash([]); c.globalAlpha = 1;
        c.fillStyle = CSSF.text; c.textAlign = "left"; c.textBaseline = "bottom";
        c.fillText("⟨E⟩ " + zahl(W.E, 2), p.L + 4, ye - 2);
      }
    }
    /* Selbst bauen: Potential mit Maus oder Finger ins Diagramm zeichnen.
       Zwischen zwei Zeigerpositionen wird geradlinig aufgefüllt. */
    var stift = null;
    function stiftPunkt(ev) {
      var p = plotEnergie, r = p.canvas.getBoundingClientRect();
      var fx = (ev.clientX - r.left - p.L) / (p.R - p.L), fy = 1 - (ev.clientY - r.top - p.O) / (p.U - p.O);
      var be = Z.eBereich || energieBereich();     // gleich nach einem Neustart ist der Bereich noch leer
      var v = be[0] + fy * (be[1] - be[0]);
      v = Math.max(0, Math.min(BAU_VMAX, v));
      if (v < 0.12) v = 0;
      return { x: Z.sicht[0] + fx * (Z.sicht[1] - Z.sicht[0]), v: v };
    }
    function stiftZieh(a, b) {
      var PINSEL = 0.1;
      var x0 = Math.min(a.x, b.x) - PINSEL, x1 = Math.max(a.x, b.x) + PINSEL;
      var j0 = index(Math.max(BAU_A, x0)), j1 = index(Math.min(BAU_B, x1));
      if (x1 < BAU_A || x0 > BAU_B) return;
      for (var j = j0; j <= j1; j++) {
        var f = Math.abs(b.x - a.x) < 1e-9 ? 1 : Math.max(0, Math.min(1, (XG[j] - a.x) / (b.x - a.x)));
        BAU_V[j] = Z.V[j] = a.v + (b.v - a.v) * f;
      }
    }
    function darfZeichnen(ev) {
      return exp().id === "bauen" && (ev.pointerType === "mouse" || ev.pointerType === "pen" || Z.fingerZeichnen);
    }
    plotEnergie.canvas.addEventListener("pointerdown", function (ev) {
      if (!darfZeichnen(ev) || (ev.button && ev.button !== 0)) return;
      ev.preventDefault();
      eingabe();
      try { plotEnergie.canvas.setPointerCapture(ev.pointerId); } catch (er) {}
      if (!P.bauen.eigen) {
        /* erste eigene Linie: was die Vorlage außerhalb der Zeichenfläche hat, fällt weg */
        for (var j = 0; j < NX; j++) if (XG[j] < BAU_A || XG[j] > BAU_B) BAU_V[j] = 0;
        P.bauen.eigen = true;
      }
      Z.zeichnet = true;
      starte();                      // Paket zurück an den Start, Knöpfe der Vorlagen aus
      stift = stiftPunkt(ev);
      stiftZieh(stift, stift);
      potentialNeu();
    });
    plotEnergie.canvas.addEventListener("pointermove", function (ev) {
      if (!stift) return;
      ev.preventDefault();
      var neu = stiftPunkt(ev);
      stiftZieh(stift, neu);
      stift = neu;
      potentialNeu();
    });
    function stiftEnde() {
      if (!stift) return;
      stift = null;
      Z.zeichnet = false;
      Z.laeuft = !U.wenigBewegung || Z.laeuft;
      starte();
    }
    plotEnergie.canvas.addEventListener("pointerup", stiftEnde);
    plotEnergie.canvas.addEventListener("pointercancel", stiftEnde);

    /* Klick auf ein Niveau (Töpfe): Zustand an/aus */
    plotEnergie.canvas.addEventListener("click", function (ev) {
      if (exp().id !== "toepfe" || !plotEnergie.niveaus) return;
      var r = plotEnergie.canvas.getBoundingClientRect(), y = ev.clientY - r.top, best = null, d = 9;
      plotEnergie.niveaus.forEach(function (nv) { if (Math.abs(nv.y - y) < d) { d = Math.abs(nv.y - y); best = nv.n; } });
      if (best === null) return;
      eingabe();
      var t = P.toepfe;
      if (t.paket) { t.paket = false; t.n = [false, false, false, false, false, false]; }
      t.n[best] = !t.n[best];
      if (!t.n.some(Boolean)) t.n[best] = true;
      starte();
    });

    /* ---------------------------------------------------------------------
       Schnittstelle für die Stationen (quanten-labor-atom.js)
       --------------------------------------------------------------------- */
    var KONTEXT = {
      THREE: THREE, U: U, el: el, zahl: zahl, prozent: prozent, glatt: glatt, dickeLinie: dickeLinie,
      FARBE: FARBE, PHASE: PHASE, CSSF: CSSF, schilder: schilder, SCHRIFT: SCHRIFT,
      regel: regel, auswahl: auswahl, schalter: schalterKnopf, achsen: achsen, leuchtStrich: leuchtStrich,
      neustart: function () { starte(); },
      einstellungenNeu: function () { baueEinstellungen(); }
    };

    /* ---------------------------------------------------------------------
       Kamera, Ziehen, Zoomen, Tasten
       --------------------------------------------------------------------- */
    var groesse = { b: 1, h: 1 };
    function basisAbstand() {
      var halb = THREE.MathUtils.degToRad(kamera.fov / 2), t = Math.tan(halb);
      if (station) return Math.max(station.halb[0] / (t * kamera.aspect), station.halb[1] / t);
      var dB = (BREITE / 2 + 1.6) / (t * kamera.aspect), dH = 4.2 / t;
      return Math.max(dB, dH);
    }
    function setzeKamera() {
      var K = Z.kam, d = basisAbstand() / K.zoom;
      K.ziel.lerp(K.zielSoll, 0.1);
      var ce = Math.cos(K.el);
      var dy = station ? 0 : -0.2;
      kamera.position.set(K.ziel.x + d * ce * Math.sin(K.az), K.ziel.y + d * Math.sin(K.el) + dy, K.ziel.z + d * ce * Math.cos(K.az));
      kamera.lookAt(K.ziel.x, K.ziel.y + dy, K.ziel.z);
    }
    function blick(i, sofort) {
      var a = ansichten()[i];
      Z.kam.ansicht = i;
      var zielZoom = a.zoom || 1;
      var zv = a.ziel ? new THREE.Vector3(a.ziel[0], a.ziel[1], a.ziel[2]) : (station ? station.ziel.clone() : new THREE.Vector3());
      Z.kam.zielSoll.copy(zv);
      if (sofort || U.wenigBewegung) {
        Z.kam.az = a.az; Z.kam.el = a.el; Z.kam.zoom = zielZoom; Z.kam.flug = null; Z.kam.ziel.copy(zv);
      } else Z.kam.flug = { az: a.az, el: a.el, zoom: zielZoom, von: { az: Z.kam.az, el: Z.kam.el, zoom: Z.kam.zoom }, t0: performance.now() };
      aktualisiereKnoepfe();
    }
    function eingabe() { buehne.classList.add("uni-benutzt"); Z.letzteEingabe = performance.now(); }
    var zeiger = {}, zieht = false, letzt = null, pinch = 0;
    cv.addEventListener("pointerdown", function (e) {
      zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { cv.setPointerCapture(e.pointerId); } catch (er) {}
      zieht = true; letzt = { x: e.clientX, y: e.clientY };
      eingabe();
    });
    cv.addEventListener("pointermove", function (e) {
      if (!zeiger[e.pointerId]) return;
      zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(zeiger);
      if (ids.length === 2) {
        var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) Z.kam.zoom = Math.max(0.5, Math.min(4, Z.kam.zoom * d / pinch));
        pinch = d;
        return;
      }
      if (!zieht || !letzt) return;
      var dx = e.clientX - letzt.x, dy = e.clientY - letzt.y;
      letzt = { x: e.clientX, y: e.clientY };
      Z.kam.flug = null;
      Z.letzteEingabe = performance.now();
      Z.kam.az -= dx * 0.0065;
      Z.kam.el = Math.max(-1.4, Math.min(1.53, Z.kam.el + dy * 0.0065));
      if (Z.kam.ansicht !== -1) { Z.kam.ansicht = -1; aktualisiereKnoepfe(); }
    });
    function los(e) {
      delete zeiger[e.pointerId];
      if (Object.keys(zeiger).length < 2) pinch = 0;
      if (!Object.keys(zeiger).length) { zieht = false; letzt = null; }
    }
    cv.addEventListener("pointerup", los);
    cv.addEventListener("pointercancel", los);
    cv.addEventListener("wheel", function (e) {
      e.preventDefault();
      eingabe();
      Z.kam.flug = null;
      Z.kam.zoom = Math.max(0.5, Math.min(4, Z.kam.zoom * Math.exp(-e.deltaY * 0.0012)));
    }, { passive: false });
    buehne.addEventListener("keydown", function (e) {
      var k = e.key, fertig = true;
      if (k === "ArrowLeft") Z.kam.az += 0.08;
      else if (k === "ArrowRight") Z.kam.az -= 0.08;
      else if (k === "ArrowUp") Z.kam.el = Math.min(1.53, Z.kam.el + 0.06);
      else if (k === "ArrowDown") Z.kam.el = Math.max(-1.4, Z.kam.el - 0.06);
      else if (k === "+" || k === "=") Z.kam.zoom = Math.min(4, Z.kam.zoom * 1.15);
      else if (k === "-") Z.kam.zoom = Math.max(0.5, Z.kam.zoom / 1.15);
      else if (k === " ") umschalten();
      else if (k === "f" || k === "F") vollbild();
      else fertig = false;
      if (fertig) { e.preventDefault(); eingabe(); Z.kam.flug = null; }
    });

    /* ----- Vollbild (Rahmen mit Bühne, Diagrammen und Leiste) ----- */
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function imVollbild() { return echtesVollbild() || rahmen.classList.contains("spiel-vollbild"); }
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
        var r = anfrage.call(rahmen);
        if (r && r.catch) r.catch(function () { ersatzVollbild(true); });
      } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = imVollbild();
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.title = an ? "Vollbild beenden" : "Vollbild";
      vollEcke.classList.toggle("an", an);
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
    });

    /* ----- Größe ----- */
    function anpassen() {
      var b = Math.max(1, buehne.clientWidth), h = Math.max(1, buehne.clientHeight);
      if (b === groesse.b && h === groesse.h) return;
      groesse.b = b; groesse.h = h;
      renderer.setSize(b, h, false);
      kamera.aspect = b / h;
      kamera.updateProjectionMatrix();
      linienMaterialien.forEach(function (m) {
        m.uniforms.uHalb.value.set(b * dpr / 2, h * dpr / 2);
        m.uniforms.uBreite.value = m.userData.breite * dpr;
      });
      if (hdr) {
        var w = Math.round(b * dpr), hh = Math.round(h * dpr);
        zielSzene.setSize(w, hh);
        for (var i = 0; i < runter.length; i++) {
          w = Math.max(2, Math.round(w / 2)); hh = Math.max(2, Math.round(hh / 2));
          runter[i].setSize(w, hh);
          if (i < hoch.length) hoch[i].setSize(w, hh);
        }
      }
    }

    /* nur rechnen und zeichnen, solange die Bühne zu sehen ist */
    var sichtbar = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting || imVollbild(); }, { rootMargin: "200px" }).observe(rahmen);
    }

    /* ---------------------------------------------------------------------
       Bildschleife
       --------------------------------------------------------------------- */
    var tAlt = performance.now(), bildNr = 0;
    function bild(t) {
      requestAnimationFrame(bild);
      var dt = Math.min(0.05, Math.max(0, (t - tAlt) / 1000));
      tAlt = t;
      if (!sichtbar && !imVollbild()) return;
      anpassen();
      if (Z.laeuft && !Z.zeichnet) {
        if (station) station.schritt(dt * Z.tempo);
        else {
          simuliere(dt * Z.tempo * Z.rate);
          /* offene Experimente: Hat ψ das Bild verlassen, kurz warten, dann neu */
          if (exp().motor === "cn" || exp().motor === "zwei") {
            var drin = 0;
            for (var jj = S.jA; jj <= S.jB; jj++) drin += Z.pR[jj] * Z.pR[jj] + Z.pI[jj] * Z.pI[jj];
            if (drin * DX < 0.03 && Z.t > 1) {
              if (!Z.endeZeit) Z.endeZeit = t;
              else if (t - Z.endeZeit > 1300) starte();
            } else Z.endeZeit = 0;
          }
          spurUhr += dt;
          if (Z.anzeige.spur && spurUhr > 0.06) { spurUhr = 0; spurAufnehmen(); }
        }
      }
      bildNr++;
      if (!station) {
        rechneWerte();
        if (Z.anzeige.auto) skalaNeu(false);
      }
      /* Kamera gleitet zur gewählten Ansicht, sonst ganz langsam weiter */
      var K = Z.kam;
      if (K.flug) {
        var f = glatt(0, 1, (t - K.flug.t0) / 1100);
        K.az = K.flug.von.az + (K.flug.az - K.flug.von.az) * f;
        K.el = K.flug.von.el + (K.flug.el - K.flug.von.el) * f;
        K.zoom = K.flug.von.zoom + (K.flug.zoom - K.flug.von.zoom) * f;
        if (f >= 1) K.flug = null;
      } else if (!U.wenigBewegung && K.ansicht <= 0 && t - Z.letzteEingabe > 9000 && Math.abs(K.el) < 1.2) {
        K.az += dt * 0.025;
      }
      setzeKamera();
      endMat.uniforms.uBloom.value = station && station.bloom !== undefined ? station.bloom() : 0.9;
      if (station) {
        station.jedesBild(kamera, t);
        rendere(station.szene);
      } else {
        zeichne3D();
        /* Messung: Blitz, Ring und Treffer verblassen */
        var seitBlitz = (t - Z.blitzZeit) / 1000;
        var blitzAn = Z.mess === "ort" && seitBlitz < 1.8;
        blitz.visible = blitzStrich.visible = blitzKreis.visible = blitzAn;
        if (blitzAn && isFinite(Z.messX)) {
          var a = 1 - seitBlitz / 1.8, xm = X(Z.messX), rk = 0.2 + 2.8 * glatt(0, 1, seitBlitz / 1.2);
          blitz.position.set(xm, 0, 0);
          blitz.quaternion.copy(kamera.quaternion);
          blitz.scale.setScalar(0.8 + 2.2 * (1 - a));
          blitz.material.uniforms.uAlpha.value = a;
          blitzStrich.userData.setze(2, new Float32Array([xm, BODEN, 0, xm, AMP * 1.2, 0]));
          blitzStrich.material.uniforms.uAlpha.value = a;
          for (var kr = 0; kr <= KRP; kr++) {
            var wk = 2 * Math.PI * kr / KRP;
            kreisP[3 * kr] = xm; kreisP[3 * kr + 1] = rk * Math.cos(wk); kreisP[3 * kr + 2] = rk * Math.sin(wk);
          }
          blitzKreis.userData.setze(KRP + 1, kreisP);
          blitzKreis.material.uniforms.uAlpha.value = a * a;
          sMess.welt.set(xm, AMP * 1.25, 0);
          sMess.el.lastChild.textContent = "Messung: x = " + zahl(Z.messX, 2);
        }
        sMess.alpha = blitzAn ? Math.min(1, 3 * (1 - seitBlitz / 1.8)) : 0;
        var seitTreffer = (t - Z.trefferZeit) / 1000;
        treffer.visible = !!Z.histo && seitTreffer < 30;
        trefferMat.opacity = Z.histo ? Math.max(0.35, 1 - seitTreffer / 6) : 0;
        rendere(szene);
      }
      schilder.aktualisiere(kamera, groesse.b, groesse.h);
      zeichnePlots();
      if (bildNr % 6 === 0) { zeigeWerte(); ablesung.textContent = station ? station.ablesung() : ablesung1d(); }
      if (bildNr % 12 === 0) zeigeHud();
      if (bildNr % 6 === 3) pruefeAufgabe();
    }

    /* Startexperiment aus der Adresse (#frei, #toepfe, #tunneln …) */
    var erstes = 0, hash = (location.hash || "").slice(1);
    EXPERIMENTE.forEach(function (E, i) { if (E.id === hash) erstes = i; });
    anpassen();
    waehle(erstes);
    requestAnimationFrame(bild);
    if (window.ResizeObserver) new ResizeObserver(function () { anpassen(); }).observe(buehne);

    /* für Tests (Konsole) */
    buehne._qlab = { aufgaben: AUFGABEN, geloest: geloest, zeigeAufgabe: zeigeAufgabe, VORLAGEN: VORLAGEN, ladeVorlage: ladeVorlage, Z: Z, P: P, W: W, szene: szene, renderer: renderer, waehle: waehle, starte: starte, simuliere: simuliere, blick: blick,
      messeOrt: messeOrt, messeEnergie: messeEnergie, messeViele: messeViele,
      station: function () { return station; }, hdr: hdr };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('[data-universum="quanten-labor"]');
    if (b) start(b);
  });
})();
