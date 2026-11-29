/* =========================================================================
   QUANTEN-LABOR, Stufe 2: Wasserstoffatom und Stern-Gerlach-Versuch
   =========================================================================
   Wird von js/universum/quanten-labor.js eingebunden (window.QuantenStationen).
   Jede Station liefert eine eigene three.js-Szene, Einstellungen, Messwerte
   und drei Diagramme; Rahmen, Kamera, Bloom und Bedienung stellt das Labor.

   WASSERSTOFF (atomare Einheiten: a₀ = ħ = m_e = e = 1, E_n = −1/(2n²))
     ψ_nlm = R_nl(r) · Y_lm(θ, φ), n ≤ 4. R_nl als geschlossene Formeln,
     Y_lm mit Condon-Shortley-Phase, geschrieben als
       Y_lm = K · Q_l^|m|(cos θ) · ((x ± i y)/r)^|m|
     (Q = P_l^|m| / sin^|m| θ), damit kein atan nötig ist. Reelle Orbitale:
     √2 K Q Re(...) für m > 0, √2 K Q Im(...) für m < 0.
     Python-Kontrolle (Schritt 122): alle R_nl normiert (1,000000), gleich
     den Laguerre-Formeln, ⟨r⟩ = (3n² − l(l+1))/2; alle Y_lm gleich
     scipy.special.sph_harm.
     Bild: Volumen-Raytracing im Shader. Leuchtdichte ∝ (|ψ|²/max)^0,75,
     Farbe = Phase arg ψ (derselbe Farbkreis wie im 1D-Labor).
     Überlagerung zweier Zustände: ψ = (ψ_a e^{−iE_a t} + ψ_b e^{−iE_b t})/√2,
     die Ladungswolke schwingt mit ω = ΔE/ħ. Lichtwellenlänge mit der
     Rydberg-Energie des Wasserstoffs (mitbewegter Kern) 13,5984 eV:
     2→1 121,6 nm, 3→2 656,5 nm, 4→2 486,3 nm (Vakuum).

   STERN-GERLACH (Silber, 1922)
     Atomstrahl aus dem Ofen, Geschwindigkeiten wie im effusiven Strahl
     (Verteilung ∝ v³ e^{−v²/v_w²}), Ablenkung im Magneten ∝ 1/v².
     Quantenmechanisch: Beim Eintritt in einen Magneten mit Achse n wird der
     Spin gemessen, P(+) = (1 + b·n)/2 (b = Bloch-Vektor), danach b = ±n.
     Klassisch (Schalter): magnetisches Moment μ mit zufälliger Richtung,
     Ablenkung ∝ μ·n, ohne Messung. Lippenform des Flecks: Feldgradient
     in der Mitte des Spalts am größten (Faktor 1 − 0,8 (u/u_max)²).
     Echte Größen (Python, Schritt 122): Ofen 1300 K, v_rms = 548 m/s,
     Gradient 10 T/cm, Magnet 3,5 cm → Beschleunigung 5,2·10⁴ m/s²,
     Ablenkung ±0,105 mm. Im Bild etwa 100-fach vergrößert (Magnet
     2,4 Einheiten = 3,5 cm, Fleck bei ±0,72 Einheiten = ±1,05 cm).
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE;
  if (!THREE) return;
  var SQ = Math.sqrt, PI = Math.PI;

  /* ---------------------------------------------------------------------
     Wasserstoff: Radialfunktionen und Kugelflächenfunktionen
     --------------------------------------------------------------------- */
  var RN = {
    "10": 2, "20": 1 / SQ(2), "21": 1 / (2 * SQ(6)),
    "30": 2 / (3 * SQ(3)), "31": 8 / (27 * SQ(6)), "32": 4 / (81 * SQ(30)),
    "40": 0.25, "41": SQ(5) / (16 * SQ(3)), "42": 1 / (64 * SQ(5)), "43": 1 / (768 * SQ(35))
  };
  function radial(n, l, r) {
    var N = RN[n + "" + l];
    if (n === 1) return N * Math.exp(-r);
    if (n === 2) return l === 0 ? N * (1 - r / 2) * Math.exp(-r / 2) : N * r * Math.exp(-r / 2);
    if (n === 3) {
      var e3 = Math.exp(-r / 3);
      if (l === 0) return N * (1 - 2 * r / 3 + 2 * r * r / 27) * e3;
      if (l === 1) return N * r * (1 - r / 6) * e3;
      return N * r * r * e3;
    }
    var e4 = Math.exp(-r / 4);
    if (l === 0) return N * (1 - 3 * r / 4 + r * r / 8 - r * r * r / 192) * e4;
    if (l === 1) return N * r * (1 - r / 4 + r * r / 80) * e4;
    if (l === 2) return N * r * r * (1 - r / 12) * e4;
    return N * r * r * r * e4;
  }
  var KY = {
    "00": 1 / (2 * SQ(PI)), "10": SQ(3 / (4 * PI)), "11": SQ(3 / (8 * PI)),
    "20": SQ(5 / (16 * PI)), "21": SQ(15 / (8 * PI)), "22": SQ(15 / (32 * PI)),
    "30": SQ(7 / (16 * PI)), "31": SQ(21 / (64 * PI)), "32": SQ(105 / (32 * PI)), "33": SQ(35 / (64 * PI))
  };
  /* Vorfaktor K: reell mit √2 (m ≠ 0), komplex mit Condon-Shortley-Vorzeichen */
  function kFaktor(l, m, reell) {
    var am = Math.abs(m), k = KY[l + "" + am];
    if (reell) return m === 0 ? k : SQ(2) * k;
    return (m > 0 && am % 2 === 1) ? -k : k;
  }
  function qPoly(l, am, c) {
    if (l === 0) return 1;
    if (l === 1) return am === 0 ? c : 1;
    if (l === 2) return am === 0 ? 3 * c * c - 1 : (am === 1 ? c : 1);
    return am === 0 ? 5 * c * c * c - 3 * c : (am === 1 ? 5 * c * c - 1 : (am === 2 ? c : 1));
  }
  /* ψ_nlm am Ort (x, y, z) in a₀ → [Re, Im] */
  function psi(s, reell, x, y, z) {
    var r = Math.max(SQ(x * x + y * y + z * z), 1e-6), c = z / r, wx = x / r, wy = y / r;
    var am = Math.abs(s.m), qr = 1, qi = 0;
    for (var i = 0; i < am; i++) { var t = qr * wx - qi * wy; qi = qr * wy + qi * wx; qr = t; }
    var v = kFaktor(s.l, s.m, reell) * qPoly(s.l, am, c) * radial(s.n, s.l, r);
    if (reell) return [v * (s.m > 0 ? qr : (s.m < 0 ? qi : 1)), 0];
    if (s.m < 0) qi = -qi;
    return [v * qr, v * qi];
  }
  var BUCHST = ["s", "p", "d", "f"];
  var REELL_NAME = {
    "1,0": "p<sub>z</sub>", "1,1": "p<sub>x</sub>", "1,-1": "p<sub>y</sub>",
    "2,0": "d<sub>z²</sub>", "2,1": "d<sub>xz</sub>", "2,-1": "d<sub>yz</sub>", "2,2": "d<sub>x²−y²</sub>", "2,-2": "d<sub>xy</sub>",
    "3,0": "f<sub>z³</sub>", "3,1": "f<sub>xz²</sub>", "3,-1": "f<sub>yz²</sub>", "3,2": "f<sub>z(x²−y²)</sub>",
    "3,-2": "f<sub>xyz</sub>", "3,3": "f<sub>x(x²−3y²)</sub>", "3,-3": "f<sub>y(3x²−y²)</sub>"
  };
  var RY_H = 13.598434;          // eV, Rydberg-Energie mit mitbewegtem Kern
  var HC = 1239.841984;          // eV·nm
  var FS_JE_AU = 0.02418884;     // atomare Zeiteinheit in Femtosekunden
  function energieEV(n) { return -RY_H / (n * n); }

  /* Farbe einer Wellenlänge (nur zur Anzeige; physikalisch, darum inline) */
  function wellenFarbe(nm) {
    if (nm < 380 || nm > 750) return null;
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
    else r = 1;
    var f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : (nm > 700 ? 0.3 + 0.7 * (750 - nm) / 50 : 1);
    function k(v) { return Math.round(255 * Math.pow(v * f, 0.8)); }
    return "rgb(" + k(r) + "," + k(g) + "," + k(b) + ")";
  }

  /* ---------------------------------------------------------------------
     Shader für das Volumen-Raytracing
     --------------------------------------------------------------------- */
  function atomShader(schritte, flaeche) {
    function f(x) { return x.toFixed(12); }
    return [
      "uniform vec3 uKam, uSchnittN, uP0, uP1, uP2, uP3;",
      "uniform float uR, uGain, uSchnitt, uReell, uZwei, uHell, uExp, uIso;",
      flaeche ? "uniform mat4 projectionMatrix; uniform mat4 modelViewMatrix;" : "",   // für die Tiefe der Fläche
      "uniform vec4 uA, uB; uniform vec2 uCA, uCB;",
      "varying vec3 vPos;",
      "float radial(float n, float l, float r) {",
      "  if (n < 1.5) return " + f(RN["10"]) + " * exp(-r);",
      "  if (n < 2.5) { float e = exp(-0.5 * r); return l < 0.5 ? " + f(RN["20"]) + " * (1.0 - 0.5 * r) * e : " + f(RN["21"]) + " * r * e; }",
      "  if (n < 3.5) { float e = exp(-r / 3.0);",
      "    if (l < 0.5) return " + f(RN["30"]) + " * (1.0 - 2.0 * r / 3.0 + 2.0 * r * r / 27.0) * e;",
      "    if (l < 1.5) return " + f(RN["31"]) + " * r * (1.0 - r / 6.0) * e;",
      "    return " + f(RN["32"]) + " * r * r * e; }",
      "  float e = exp(-0.25 * r);",
      "  if (l < 0.5) return " + f(RN["40"]) + " * (1.0 - 0.75 * r + r * r / 8.0 - r * r * r / 192.0) * e;",
      "  if (l < 1.5) return " + f(RN["41"]) + " * r * (1.0 - 0.25 * r + r * r / 80.0) * e;",
      "  if (l < 2.5) return " + f(RN["42"]) + " * r * r * (1.0 - r / 12.0) * e;",
      "  return " + f(RN["43"]) + " * r * r * r * e;",
      "}",
      "float qPoly(float l, float am, float c) {",
      "  if (l < 0.5) return 1.0;",
      "  if (l < 1.5) return am < 0.5 ? c : 1.0;",
      "  if (l < 2.5) return am < 0.5 ? 3.0 * c * c - 1.0 : (am < 1.5 ? c : 1.0);",
      "  return am < 0.5 ? 5.0 * c * c * c - 3.0 * c : (am < 1.5 ? 5.0 * c * c - 1.0 : (am < 2.5 ? c : 1.0));",
      "}",
      "vec2 psi(vec4 s, vec3 p) {",
      "  float r = max(length(p), 1e-4), c = p.z / r;",
      "  vec2 w = p.xy / r, q = vec2(1.0, 0.0);",
      "  float am = abs(s.z);",
      "  for (int i = 0; i < 3; i++) { if (float(i) < am - 0.5) q = vec2(q.x * w.x - q.y * w.y, q.x * w.y + q.y * w.x); }",
      "  float v = s.w * qPoly(s.y, am, c) * radial(s.x, s.y, r);",
      "  if (uReell > 0.5) return vec2(v * (s.z > 0.5 ? q.x : (s.z < -0.5 ? q.y : 1.0)), 0.0);",
      "  if (s.z < -0.5) q.y = -q.y;",
      "  return v * q;",
      "}",
      "vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }",
      "vec3 phase(vec2 z) {",
      "  float w = atan(z.y, z.x); if (w < 0.0) w += 6.2831853;",
      "  float s = w / 1.5707963; float f = fract(s);",
      "  if (s < 1.0) return mix(uP0, uP1, f);",
      "  if (s < 2.0) return mix(uP1, uP2, f);",
      "  if (s < 3.0) return mix(uP2, uP3, f);",
      "  return mix(uP3, uP0, f);",
      "}",
      "float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",
      "vec2 welle(vec3 p) { vec3 q = p * uR; vec2 a = cmul(uCA, psi(uA, q)); if (uZwei > 0.5) a += cmul(uCB, psi(uB, q)); return a; }",
      "float dichte(vec3 p) { vec2 a = welle(p); return dot(a, a) * uGain; }",
      "bool weg(vec3 p) { return dot(p, p) > 1.0 || (uSchnitt > 0.5 && dot(p, uSchnittN) > 0.0); }",
      "void main() {",
      "  vec3 ro = uKam, rd = normalize(vPos - uKam);",
      "  vec3 inv = 1.0 / rd, t0 = (-1.0 - ro) * inv, t1 = (1.0 - ro) * inv;",
      "  vec3 tmi = min(t0, t1), tma = max(t0, t1);",
      "  float tn = max(max(max(tmi.x, tmi.y), tmi.z), 0.0), tf = min(min(tma.x, tma.y), tma.z);",
      "  if (tf <= tn) discard;",
      "  float ds = (tf - tn) / " + schritte + ".0;",
      flaeche ? [
        /* ----- feste Fläche gleicher Dichte (enthält 90 % der Wahrscheinlichkeit) ----- */
        "  float t = tn + ds * 0.5 * hash(gl_FragCoord.xy);",
        "  bool treffer = false, schnitt = false, vorherWeg = false;",
        "  for (int i = 0; i < " + schritte + "; i++) {",
        "    vec3 p = ro + rd * t;",
        "    bool w = weg(p);",
        "    if (!w && dichte(p) > uIso) { treffer = true; schnitt = vorherWeg && uSchnitt > 0.5 && dot(p - rd * ds, uSchnittN) > 0.0; break; }",
        "    vorherWeg = w; t += ds;",
        "  }",
        "  if (!treffer) discard;",
        "  vec3 p, n;",
        "  if (schnitt) {",
        "    float s = -dot(ro, uSchnittN) / dot(rd, uSchnittN);",
        "    p = ro + rd * s; n = uSchnittN;",
        "  } else {",
        "    float a = t - ds, b = t;",
        "    for (int k = 0; k < 7; k++) { float m = 0.5 * (a + b); if (!weg(ro + rd * m) && dichte(ro + rd * m) > uIso) b = m; else a = m; }",
        "    p = ro + rd * b;",
        "    float h = 0.006;",
        "    vec3 g = vec3(dichte(p + vec3(h, 0, 0)) - dichte(p - vec3(h, 0, 0)), dichte(p + vec3(0, h, 0)) - dichte(p - vec3(0, h, 0)), dichte(p + vec3(0, 0, h)) - dichte(p - vec3(0, 0, h)));",
        "    n = -normalize(g + vec3(1e-9));",
        "  }",
        "  vec3 grund = phase(welle(p));",
        "  vec3 v = -rd, L1 = normalize(v + vec3(0.35, 0.3, 0.75)), L2 = normalize(vec3(-0.6, -0.4, 0.3));",
        "  float dif = max(dot(n, L1), 0.0), dif2 = max(dot(n, L2), 0.0) * 0.35;",
        "  float spec = pow(max(dot(reflect(-L1, n), v), 0.0), 28.0);",
        "  float rand = pow(1.0 - max(dot(n, v), 0.0), 3.0);",
        "  vec3 c = grund * (0.16 + 0.78 * dif + dif2) + vec3(0.45) * spec + grund * rand * 0.35;",
        "  if (schnitt) { float d = dichte(p); c = grund * (0.25 + 0.55 * clamp(pow(d, 0.5), 0.0, 1.0)); }",
        "  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);",
        "  gl_FragDepth = clamp(0.5 * clip.z / clip.w + 0.5, 0.0, 1.0);",
        "  gl_FragColor = vec4(c, 1.0);",
        "}"
      ].join("\n") : [
        /* ----- leuchtende Wolke (Emission und Absorption) ----- */
        "  float t = tn + ds * hash(gl_FragCoord.xy);",
        "  vec3 col = vec3(0.0); float T = 1.0;",
        "  for (int i = 0; i < " + schritte + "; i++) {",
        "    vec3 p = ro + rd * t; t += ds;",
        "    if (weg(p)) continue;",
        "    vec2 a = welle(p);",
        "    float rho = dot(a, a) * uGain;",
        "    float e = pow(rho, uExp) * uHell;",
        "    col += T * phase(a) * e * ds * 3.2;",
        "    T *= exp(-e * ds * 0.9);",
        "    if (T < 0.02) break;",
        "  }",
        "  gl_FragColor = vec4(col, 1.0);",
        "}"
      ].join("\n")
    ].join("\n");
  }

  /* =====================================================================
     STATION: Wasserstoffatom
     ===================================================================== */
  function wasserstoff(K) {
    var U = K.U, el = K.el, zahl = K.zahl;
    var szene = new THREE.Scene();
    szene.background = K.FARBE.himmel;
    var SZ = 3.4;                    // halbe Kantenlänge des Würfels in Szenen-Einheiten
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var uniforms = {
      uKam: { value: new THREE.Vector3() }, uSchnittN: { value: new THREE.Vector3(1, 0, 0) },
      uP0: { value: K.PHASE[0] }, uP1: { value: K.PHASE[1] }, uP2: { value: K.PHASE[2] }, uP3: { value: K.PHASE[3] },
      uR: { value: 8 }, uGain: { value: 1 }, uExp: { value: 0.9 }, uIso: { value: 0.05 }, uSchnitt: { value: 0 }, uReell: { value: 1 }, uZwei: { value: 0 }, uHell: { value: 1 },
      uA: { value: new THREE.Vector4(1, 0, 0, 1) }, uB: { value: new THREE.Vector4(1, 0, 0, 1) },
      uCA: { value: new THREE.Vector2(1, 0) }, uCB: { value: new THREE.Vector2(0, 0) }
    };
    /* zwei Darstellungen mit denselben Größen: feste Fläche (Standard) und Wolke */
    var WUERFEL_VS = "varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
    var wuerfel = new THREE.BoxGeometry(2, 2, 2);
    var volumen = new THREE.Mesh(wuerfel, new THREE.ShaderMaterial({
      uniforms: uniforms, vertexShader: WUERFEL_VS, fragmentShader: atomShader(grob ? 72 : 110, false),
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    var flaeche = new THREE.Mesh(wuerfel, new THREE.ShaderMaterial({
      uniforms: uniforms, vertexShader: WUERFEL_VS, fragmentShader: atomShader(grob ? 96 : 160, true),
      side: THREE.BackSide, transparent: false, depthWrite: true
    }));
    [volumen, flaeche].forEach(function (m) {
      m.scale.setScalar(SZ);
      m.rotation.x = -PI / 2;          // physikalische z-Achse (Quantisierungsachse) zeigt nach oben
      m.frustumCulled = false;
      m.updateMatrixWorld(true);
      szene.add(m);
    });

    /* z-Achse, Kern, Ring bei ⟨r⟩, Ladungsschwerpunkt */
    var achse = K.dickeLinie(2, 0.8, K.FARBE.schwach, 0.22);
    achse.userData.setze(2, new Float32Array([0, -SZ * 1.15, 0, 0, SZ * 1.15, 0]));
    szene.add(achse);
    var kern = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), U.blickMaterial({ farbe: K.FARBE.text, farbe2: K.FARBE.blau, potenz: 3 }));
    kern.scale.setScalar(0.35);
    szene.add(kern);
    var RINGP = 96, ringPunkte = new Float32Array((RINGP + 1) * 3);
    var ring = K.dickeLinie(RINGP + 1, 0.8, K.FARBE.schwach, 0.4);
    szene.add(ring);
    var schwerpunkt = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: K.FARBE.text }));
    szene.add(schwerpunkt);
    var sZ = K.schilder.neu("z-Achse"), sKern = K.schilder.neu("Proton"),
      sRing = K.schilder.neu("⟨r⟩"), sSchwer = K.schilder.neu("Ladungsschwerpunkt");
    var eigeneSchilder = [sZ, sKern, sRing, sSchwer];

    var UEBERGAENGE = [
      { name: "2p → 1s", unter: "Lyman-α", a: { n: 2, l: 1, m: 0 }, b: { n: 1, l: 0, m: 0 } },
      { name: "3d → 2p", unter: "Balmer-α", a: { n: 3, l: 2, m: 0 }, b: { n: 2, l: 1, m: 0 } },
      { name: "4d → 2p", unter: "Balmer-β", a: { n: 4, l: 2, m: 0 }, b: { n: 2, l: 1, m: 0 } },
      { name: "2s + 1s", unter: "verboten", a: { n: 2, l: 0, m: 0 }, b: { n: 1, l: 0, m: 0 } }
    ];
    var Z = {
      a: { n: 2, l: 1, m: 0 }, b: null, ueb: -1, reell: true, schnitt: false, t: 0, flaeche: true,
      R: 16, gain: 1, rMittel: 5, dipol: 0, rate: 1
    };

    function name(s, reell) {
      if (s.l === 0) return s.n + "s";
      if (reell) return s.n + REELL_NAME[s.l + "," + s.m];
      return s.n + BUCHST[s.l] + "<sub>m=" + (s.m < 0 ? "−" + (-s.m) : s.m) + "</sub>";
    }
    function nameText(s, reell) { return name(s, reell).replace(/<\/?sub>/g, ""); }

    /* Würfelgröße, Helligkeit, Dipol, Zeitraffer neu bestimmen */
    function neu() {
      var nMax = Math.max(Z.a.n, Z.b ? Z.b.n : 1);
      Z.R = 2.8 * nMax * nMax + 5;
      var N = 40, max = 1e-30, f = Z.R / N * 2, i, j, k, dichten = [];
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) for (k = 0; k < N; k++) {
        var x = (i + 0.5) * f - Z.R, y = (j + 0.5) * f - Z.R, z = (k + 0.5) * f - Z.R;
        if (x * x + y * y + z * z > Z.R * Z.R) continue;
        var pa = psi(Z.a, Z.reell, x, y, z), va = pa[0] * pa[0] + pa[1] * pa[1], jetzt = va;
        if (Z.b) {
          var pb = psi(Z.b, Z.reell, x, y, z), vb = pb[0] * pb[0] + pb[1] * pb[1];
          jetzt = 0.5 * ((pa[0] + pb[0]) * (pa[0] + pb[0]) + (pa[1] + pb[1]) * (pa[1] + pb[1]));
          va = 0.5 * Math.pow(SQ(va) + SQ(vb), 2);
        }
        if (va > max) max = va;
        dichten.push(jetzt);
      }
      Z.gain = 1 / max;
      /* Fläche gleicher Dichte, innerhalb der das Elektron mit 90 % Wahrscheinlichkeit ist */
      dichten.sort(function (a, b) { return b - a; });
      var gesamt = 0, summe = 0, iso = dichten[dichten.length - 1];
      dichten.forEach(function (d) { gesamt += d; });
      for (i = 0; i < dichten.length; i++) { summe += dichten[i]; if (summe >= 0.9 * gesamt) { iso = dichten[i]; break; } }
      uniforms.uIso.value = iso * Z.gain;
      Z.rMittel = (3 * Z.a.n * Z.a.n - Z.a.l * (Z.a.l + 1)) / 2;
      /* Dipol ⟨a|z|b⟩ (nur gleiche m), numerisch */
      Z.dipol = 0;
      if (Z.b && Z.a.m === Z.b.m) {
        var sr = 0, st = 0, dr = 0.01, dt = PI / 400, r, th;
        for (r = dr / 2; r < 120; r += dr) sr += radial(Z.a.n, Z.a.l, r) * radial(Z.b.n, Z.b.l, r) * r * r * r * dr;
        for (th = dt / 2; th < PI; th += dt) {
          var c = Math.cos(th), s = Math.sin(th);
          st += kFaktor(Z.a.l, 0, true) * qPoly(Z.a.l, 0, c) * kFaktor(Z.b.l, 0, true) * qPoly(Z.b.l, 0, c) * c * s * dt * 2 * PI;
        }
        Z.dipol = sr * st;
      }
      /* Zeitraffer: Schwebung bzw. Phasendrehung in etwa 3 s */
      var om = Z.b ? Math.abs(0.5 / (Z.b.n * Z.b.n) - 0.5 / (Z.a.n * Z.a.n)) : 0.5 / (Z.a.n * Z.a.n);
      Z.rate = 2 * PI / (3 * om);
      uniforms.uR.value = Z.R;
      uniforms.uGain.value = Z.gain;
      uniforms.uReell.value = Z.reell ? 1 : 0;
      uniforms.uZwei.value = Z.b ? 1 : 0;
      uniforms.uExp.value = Z.b ? 0.5 : 0.9;      // Überlagerung: stärker zusammendrücken, sonst überstrahlt 1s alles
      uniforms.uA.value.set(Z.a.n, Z.a.l, Z.a.m, kFaktor(Z.a.l, Z.a.m, Z.reell));
      if (Z.b) uniforms.uB.value.set(Z.b.n, Z.b.l, Z.b.m, kFaktor(Z.b.l, Z.b.m, Z.reell));
      /* Ring bei ⟨r⟩ in der x-y-Ebene */
      var rr = Z.rMittel / Z.R * SZ;
      for (i = 0; i <= RINGP; i++) {
        var w = 2 * PI * i / RINGP;
        ringPunkte[3 * i] = rr * Math.cos(w); ringPunkte[3 * i + 1] = 0; ringPunkte[3 * i + 2] = rr * Math.sin(w);
      }
      ring.userData.setze(RINGP + 1, ringPunkte);
      sRing.welt.set(rr * 0.71, 0, rr * 0.71);
      sRing.el.lastChild.textContent = "⟨r⟩ = " + zahl(Z.rMittel, 1) + " a₀";
    }
    function koeffizienten() {
      var Ea = -0.5 / (Z.a.n * Z.a.n), t = Z.t;
      if (!Z.b) { uniforms.uCA.value.set(Math.cos(-Ea * t), Math.sin(-Ea * t)); return; }
      var Eb = -0.5 / (Z.b.n * Z.b.n), h = Math.SQRT1_2;
      uniforms.uCA.value.set(h * Math.cos(-Ea * t), h * Math.sin(-Ea * t));
      uniforms.uCB.value.set(h * Math.cos(-Eb * t), h * Math.sin(-Eb * t));
    }
    function zEw() {        // ⟨z⟩(t) für die Überlagerung (gleiche reelle Anteile)
      if (!Z.b) return 0;
      var dE = 0.5 / (Z.b.n * Z.b.n) - 0.5 / (Z.a.n * Z.a.n);
      return Z.dipol * Math.cos(dE * Z.t);
    }
    function lichtDaten() {
      if (!Z.b) return null;
      var dE = Math.abs(energieEV(Z.a.n) - energieEV(Z.b.n));
      return { dE: dE, nm: HC / dE, hz: dE / 4.135667696e-15, erlaubt: Math.abs(Z.a.l - Z.b.l) === 1 && Math.abs(Z.dipol) > 1e-6 };
    }

    var st = {
      szene: szene, halb: [SZ * 1.2, SZ * 1.2], ziel: new THREE.Vector3(0, 0, 0),
      ansichten: [
        { name: "Schräg", az: 0.6, el: 0.32, titel: "Schräg von vorn" },
        { name: "Seite", az: 0, el: 0, titel: "Von der Seite: die z-Achse steht senkrecht" },
        { name: "Oben", az: 0, el: 1.53, titel: "Von oben, entlang der z-Achse" }
      ],
      text: "Das Elektron als stehende Welle in 3D. Die Fläche umschließt 90 % der Aufenthaltswahrscheinlichkeit. n bestimmt die Energie, l die Form, m die Ausrichtung.",
      tipp: "Wähle einen Übergang: Die Wolke schwingt und sendet Licht aus.",
      legende: '<span class="qlab-rad" aria-hidden="true"></span><span><b>Farbe</b> = Phase von ψ</span>',
      plots: [
        { titel: "Radiale Verteilung", legende: '<i class="qlab-li-dichte"></i>r²·R(r)²' },
        { titel: "Energieniveaus", legende: '<i class="qlab-li-e"></i>E<sub>n</sub> = −13,6 eV / n²' },
        { titel: "Winkelverteilung", legende: '<i class="qlab-li-re"></i>|Y|² im Schnitt x–z' }
      ],
      werte: [["zustand", "Zustand"], ["E", "Energie"], ["r", "Abstand ⟨r⟩"], ["L", "Drehimpuls"], ["knoten", "Knotenflächen"], ["licht", "Licht"]],
      schilderAus: function () { eigeneSchilder.forEach(function (s) { s.alpha = 0; }); },
      start: function () { Z.t = 0; neu(); koeffizienten(); },
      schritt: function (dt) { Z.t += dt * Z.rate; koeffizienten(); },
      bloom: function () { return Z.flaeche ? 0.12 : 0.9; },
      jedesBild: function (kamera) {
        volumen.visible = !Z.flaeche; flaeche.visible = Z.flaeche;
        var lok = volumen.worldToLocal(kamera.position.clone());
        uniforms.uKam.value.copy(lok);
        uniforms.uSchnitt.value = Z.schnitt ? 1 : 0;
        uniforms.uSchnittN.value.set(lok.x, lok.y, 0).normalize();
        kern.quaternion.copy(kamera.quaternion);
        var zs = zEw() / Z.R * SZ;
        schwerpunkt.position.set(0, zs, 0);
        schwerpunkt.visible = !!Z.b;
        sZ.welt.set(0, SZ * 1.02, 0); sZ.alpha = 0.8;
        sKern.alpha = 0;
        sRing.alpha = Z.b ? 0 : 0.8;
        sSchwer.welt.set(0, zs, 0); sSchwer.alpha = Z.b ? 0.9 : 0;
      },
      einstellungen: function () {
        var ORB = [];
        for (var n = 1; n <= 4; n++) for (var l = 0; l < n; l++) ORB.push({ n: n, l: l });
        K.auswahl("Orbital (n und l)", ORB.map(function (o) { return { text: o.n + BUCHST[o.l] }; }),
          function (i) { return !Z.b && ORB[i].n === Z.a.n && ORB[i].l === Z.a.l; },
          function (i) { Z.a = { n: ORB[i].n, l: ORB[i].l, m: 0 }; Z.b = null; Z.ueb = -1; K.neustart(); }, "qlab-vier");
        if (!Z.b && Z.a.l > 0) {
          var ms = [];
          for (var m = -Z.a.l; m <= Z.a.l; m++) ms.push(m);
          var knoepfe = K.auswahl(Z.reell ? "Ausrichtung" : "Magnetquantenzahl m", ms.map(function (m) {
            return { html: Z.reell ? REELL_NAME[Z.a.l + "," + m] : "m = " + (m < 0 ? "−" + (-m) : m) };
          }), function (i) { return ms[i] === Z.a.m; },
          function (i) { Z.a.m = ms[i]; K.neustart(); }, ms.length > 5 ? "qlab-vier" : "qlab-drei");
          void knoepfe;
        }
        K.auswahl("Darstellung", [{ text: "Feste Fläche" }, { text: "Wolke" }],
          function (i) { return (i === 0) === Z.flaeche; },
          function (i) { Z.flaeche = i === 0; K.einstellungenNeu(); }, "qlab-zwei");
        K.auswahl("Wellenfunktion", [{ text: "Reell" }, { text: "Komplex (e^{imφ})".replace("e^{imφ}", "e<sup>imφ</sup>"), html: "Komplex · e<sup>imφ</sup>" }],
          function (i) { return (i === 0) === Z.reell; },
          function (i) { Z.reell = i === 0; K.neustart(); }, "qlab-zwei");
        K.auswahl("Übergang (zwei Zustände überlagert)", UEBERGAENGE.map(function (u) {
          return { html: u.name + "<small>" + u.unter + "</small>" };
        }), function (i) { return Z.ueb === i; },
        function (i) { var u = UEBERGAENGE[i]; Z.ueb = i; Z.a = { n: u.a.n, l: u.a.l, m: u.a.m }; Z.b = { n: u.b.n, l: u.b.l, m: u.b.m }; K.neustart(); }, "qlab-zwei qlab-ueb");
        K.schalter("Aufschneiden", Z.schnitt, function (an) { Z.schnitt = an; });
      },
      wert: function (id) {
        var a = Z.a;
        switch (id) {
          case "zustand": return [Z.b ? nameText(Z.a, Z.reell) + " + " + nameText(Z.b, Z.reell) : nameText(a, Z.reell), Z.b ? "Überlagerung" : "n = " + a.n + ", l = " + a.l + ", m = " + a.m];
          case "E": return Z.b ? [zahl(energieEV(Z.a.n), 2) + " / " + zahl(energieEV(Z.b.n), 2), "eV"] : [zahl(energieEV(a.n), 2) + " eV", "E = −13,6 eV / " + a.n + "²"];
          case "r": return [zahl(Z.rMittel, 1) + " a₀", zahl(Z.rMittel * 0.0529177, 3) + " nm"];
          case "L": return Z.b ? ["–", ""] : [a.l === 0 ? "0" : "√" + (a.l * (a.l + 1)) + " ħ",
            Z.reell && a.m !== 0 ? "L<sub>z</sub> nicht scharf (±" + Math.abs(a.m) + " ħ gemischt)" : "L<sub>z</sub> = " + zahl(a.m, 0) + " ħ"];
          case "knoten": return Z.b ? ["–", ""] : [String(a.n - 1), (a.n - a.l - 1) + " Kugeln, " + a.l + " durch den Kern"];
          case "licht":
            var L = lichtDaten();
            if (!L) return ["keins", "stationär"];
            if (!L.erlaubt) return ["keins", "kein Dipol: verboten"];
            return [zahl(L.nm, 1) + " nm", zahl(L.hz / 1e15, 2) + " · 10¹⁵ Hz"];
        }
        return ["–", ""];
      },
      hud: function () {
        var L = lichtDaten();
        if (!Z.b) return { titel: "Stationärer Zustand " + nameText(Z.a, Z.reell),
          zeile: "|ψ|² steht still, nur die Phase dreht sich." };
        if (!L.erlaubt) return { titel: "Die Wolke atmet, strahlt aber nicht",
          zeile: "Kein schwingender Dipol, kein Licht: verboten." };
        return { titel: "Wolke schwingt mit " + zahl(L.hz / 1e15, 2) + " · 10¹⁵ Hz",
          zeile: "Sie strahlt Licht mit " + zahl(L.nm, 1) + " nm (" + (L.nm < 380 ? "ultraviolett" : L.nm > 750 ? "infrarot" : "sichtbar") + ")." };
      },
      ablesung: function () {
        var fs = Z.rate * FS_JE_AU;          // so viel echte Zeit vergeht in einer Sekunde Bild
        return "Würfel ±" + zahl(Z.R * 0.0529177, 2) + " nm  ·  Zeitlupe: 1 s ≙ " + zahl(fs, 3) + " fs";
      },
      zeichnePlot: function (i, p) {
        var c = p.ctx, C = K.CSSF;
        if (i === 0) {
          var zeig = [Z.a].concat(Z.b ? [Z.b] : []), rMax = Z.R, yMax = 0, n, r;
          zeig.forEach(function (s) { for (r = 0; r < rMax; r += rMax / 300) yMax = Math.max(yMax, r * r * Math.pow(radial(s.n, s.l, r), 2)); });
          K.achsen(p, 0, rMax, 0, yMax * 1.12);
          zeig.forEach(function (s, k) {
            c.beginPath();
            for (n = 0; n <= 300; n++) {
              r = rMax * n / 300;
              var y = p.fy(r * r * Math.pow(radial(s.n, s.l, r), 2));
              if (n === 0) c.moveTo(p.fx(r), y); else c.lineTo(p.fx(r), y);
            }
            K.leuchtStrich(c, k === 0 ? C.dichte : C.blau, 1.6);
            var rm = (3 * s.n * s.n - s.l * (s.l + 1)) / 2;
            c.setLineDash([3, 3]); c.strokeStyle = k === 0 ? C.dichte : C.blau; c.globalAlpha = 0.6; c.lineWidth = 1;
            c.beginPath(); c.moveTo(p.fx(rm), p.O); c.lineTo(p.fx(rm), p.U); c.stroke();
            c.setLineDash([]); c.globalAlpha = 1;
            c.fillStyle = k === 0 ? C.dichte : C.blau; c.font = K.SCHRIFT; c.textAlign = "left"; c.textBaseline = "top";
            c.fillText("⟨r⟩ " + nameText(s, Z.reell), p.fx(rm) + 3, p.O + 2 + 12 * k);
          });
          c.fillStyle = C.schwach; c.textAlign = "right"; c.textBaseline = "bottom";
          c.fillText("r / a₀", p.R, p.U - 2);
        } else if (i === 1) {
          K.achsen(p, 0, 1, -14.5, 1.2, true);
          var letzte = 1e9;
          for (n = 1; n <= 6; n++) {
            var E = energieEV(n), y = p.fy(E), an = n === Z.a.n || (Z.b && n === Z.b.n);
            c.strokeStyle = an ? C.akzent : C.schwach; c.globalAlpha = an ? 1 : 0.55; c.lineWidth = an ? 2 : 1;
            c.beginPath(); c.moveTo(p.fx(0.08), y); c.lineTo(p.fx(0.62), y); c.stroke();
            c.globalAlpha = 1;
            if (letzte - y >= 11 || an) {
              c.fillStyle = an ? C.akzent : C.schwach; c.font = K.SCHRIFT; c.textAlign = "left"; c.textBaseline = "middle";
              c.fillText("n=" + n + "  " + zahl(E, 2) + " eV", p.fx(0.65), y);
              letzte = y;
            }
          }
          c.setLineDash([2, 3]); c.strokeStyle = C.schwach; c.beginPath(); c.moveTo(p.fx(0.08), p.fy(0)); c.lineTo(p.fx(0.62), p.fy(0)); c.stroke(); c.setLineDash([]);
          var L = lichtDaten();
          if (L) {
            var xa = p.fx(0.35), ya = p.fy(energieEV(Z.a.n)), yb = p.fy(energieEV(Z.b.n));
            var farbe = L.erlaubt ? (wellenFarbe(L.nm) || C.akzent) : C.schwach;
            c.strokeStyle = farbe; c.lineWidth = 2;
            if (!L.erlaubt) c.setLineDash([4, 4]);
            c.beginPath(); c.moveTo(xa, ya + 2); c.lineTo(xa, yb - 7); c.stroke(); c.setLineDash([]);
            c.fillStyle = farbe; c.beginPath(); c.moveTo(xa - 5, yb - 8); c.lineTo(xa + 5, yb - 8); c.lineTo(xa, yb - 1); c.closePath(); c.fill();
            c.font = K.SCHRIFT; c.textAlign = "right"; c.textBaseline = "middle";
            c.fillText(L.erlaubt ? zahl(L.nm, 1) + " nm" : "verboten", xa - 8, (ya + yb) / 2);
          }
          c.fillStyle = C.schwach; c.textAlign = "left"; c.textBaseline = "top"; c.font = K.SCHRIFT;
          c.fillText("E / eV", p.L + 4, p.O + 2);
        } else {
          /* Polardiagramm |Y(θ, φ = 0)|² in der x-z-Ebene (bzw. |ψ|-Winkelanteil) */
          var mx = p.L + (p.R - p.L) / 2, my = p.O + (p.U - p.O) / 2, rad = Math.min(p.R - p.L, p.U - p.O) / 2 - 6;
          c.strokeStyle = C.linie; c.lineWidth = 1;
          c.beginPath(); c.arc(mx, my, rad, 0, 2 * PI); c.stroke();
          c.beginPath(); c.moveTo(mx - rad, my); c.lineTo(mx + rad, my); c.moveTo(mx, my - rad); c.lineTo(mx, my + rad); c.stroke();
          var zst = [Z.a].concat(Z.b ? [Z.b] : []);
          zst.forEach(function (s, k) {
            var werte = [], max = 0, w;
            for (w = 0; w <= 360; w++) {
              var th = w * PI / 180, x = Math.sin(th), z = Math.cos(th);
              var v = kFaktor(s.l, s.m, Z.reell) * qPoly(s.l, Math.abs(s.m), z);
              var am = Math.abs(s.m), ang = Math.pow(Math.abs(x), am);
              if (Z.reell && s.m < 0) ang = 0;                 // Im-Teil verschwindet bei φ = 0
              if (Z.reell && s.m > 0 && x < 0 && am % 2 === 1) ang = -ang;
              v = v * v * ang * ang;
              werte.push(v); max = Math.max(max, v);
            }
            c.beginPath();
            for (w = 0; w <= 360; w++) {
              var t2 = w * PI / 180, rr = max > 0 ? werte[w] / max * rad : 0;
              var X = mx + rr * Math.sin(t2), Y = my - rr * Math.cos(t2);
              if (w === 0) c.moveTo(X, Y); else c.lineTo(X, Y);
            }
            K.leuchtStrich(c, k === 0 ? C.blau : C.kupfer, 1.5);
          });
          c.fillStyle = C.schwach; c.font = K.SCHRIFT; c.textAlign = "center"; c.textBaseline = "bottom";
          c.fillText("z", mx, my - rad - 1);
          c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("x", mx + rad + 3, my);
          if (Z.reell && Z.a.m < 0) { c.textAlign = "left"; c.textBaseline = "top"; c.fillText("liegt quer zum Schnitt", p.L + 2, p.O + 2); }
        }
      }
    };
    return st;
  }

  /* =====================================================================
     STATION: Stern-Gerlach-Versuch
     ===================================================================== */
  function sternGerlach(K) {
    var U = K.U, el = K.el, zahl = K.zahl, F = K.FARBE;
    var szene = new THREE.Scene();
    szene.background = F.himmel;
    szene.fog = new THREE.Fog(F.himmel, 24, 52);
    var X_OFEN = -8.8, X_SPALT = -7.1, X_SCHIRM = 8.6, ML = 2.4, BL_DX = 0.6;
    var MAG_X = [-5.6, -1.4, 2.8];
    var VX = 4.2, MAXT = 1400, MAXH = 9000;
    var AUFBAUTEN = [
      { name: "Ein Magnet", unter: "Versuch von 1922", m: [{ w: 0, block: false }] },
      { name: "Zweimal senkrecht", unter: "nur ↑ weiter", m: [{ w: 0, block: true }, { w: 0, block: false }] },
      { name: "Senkrecht, dann gedreht", unter: "Winkel θ", m: [{ w: 0, block: true }, { w: "theta", block: false }] },
      { name: "Senkrecht, waagerecht, senkrecht", unter: "der Klassiker", m: [{ w: 0, block: true }, { w: 90, block: true }, { w: 0, block: false }] }
    ];
    var Z = { aufbau: 0, theta: 60, klassisch: false, rate: 60, strahl: true, quelle: 0,
      teilchen: [], hits: [], blende: 0, gestartet: 0, plus: 0, minus: 0, letzter: null };

    /* Farben der Ergebnisse */
    var F_PLUS = K.PHASE[2], F_MINUS = K.PHASE[1], F_NEUTRAL = F.text, F_KLASS = F.blau;

    /* ----- Geräte ----- */
    function kante(geo, alpha) {
      return new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({
        color: F.schwach, transparent: true, opacity: alpha || 0.55, fog: true }));
    }
    var koerperMat = new THREE.MeshBasicMaterial({ color: F.grau, transparent: true, opacity: 0.92, fog: true });
    function block(b, h, t, x, y, z, gruppe) {
      var g = new THREE.BoxGeometry(b, h, t), m = new THREE.Mesh(g, koerperMat);
      m.position.set(x, y, z);
      var k = kante(g, 0.45); k.position.copy(m.position);
      gruppe.add(m, k);
      return m;
    }
    /* Ofen mit glühender Öffnung */
    var ofen = new THREE.Group();
    block(1.4, 1.5, 1.5, X_OFEN, 0, 0, ofen);
    var glut = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), U.blickMaterial({ farbe: K.FARBE.text, farbe2: F.kupfer, potenz: 2.2 }));
    glut.scale.setScalar(0.9);
    glut.position.set(X_OFEN + 0.72, 0, 0);
    ofen.add(glut);
    szene.add(ofen);
    /* Spalt: zwei Platten, waagerechter Schlitz */
    var spalt = new THREE.Group();
    block(0.08, 0.9, 2, X_SPALT, 0.5, 0, spalt);
    block(0.08, 0.9, 2, X_SPALT, -0.5, 0, spalt);
    szene.add(spalt);
    /* Magnet: oben Schneide, unten Rinne (Querschnitt in u = waagerecht, v = senkrecht) */
    function polGeo(oben) {
      var s = new THREE.Shape();
      if (oben) {
        s.moveTo(-0.75, 1.3); s.lineTo(0.75, 1.3); s.lineTo(0.75, 0.8); s.lineTo(0.12, 0.3); s.lineTo(-0.12, 0.3); s.lineTo(-0.75, 0.8); s.closePath();
      } else {
        s.moveTo(-0.75, -1.3); s.lineTo(0.75, -1.3); s.lineTo(0.75, -0.32); s.lineTo(0.28, -0.32); s.lineTo(0.15, -0.52);
        s.lineTo(-0.15, -0.52); s.lineTo(-0.28, -0.32); s.lineTo(-0.75, -0.32); s.closePath();
      }
      var g = new THREE.ExtrudeGeometry(s, { depth: ML, bevelEnabled: false });
      g.rotateY(-PI / 2);
      g.translate(ML, 0, 0);
      return g;
    }
    var GEO_OBEN = polGeo(true), GEO_UNTEN = polGeo(false);
    /* Polschuhe wie aus dunklem Glas, damit der Strahl darin sichtbar bleibt */
    var glasMat = new THREE.MeshBasicMaterial({ color: F.grau, transparent: true, opacity: 0.55, depthWrite: false, fog: true });
    var spaltGlut = new THREE.MeshBasicMaterial({ color: F.blau, transparent: true, opacity: 0.08, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending });
    var magnete = [0, 1, 2].map(function (i) {
      var g = new THREE.Group(), innen = new THREE.Group();
      innen.add(new THREE.Mesh(GEO_OBEN, glasMat), kante(GEO_OBEN, 0.75), new THREE.Mesh(GEO_UNTEN, glasMat), kante(GEO_UNTEN, 0.75));
      var feld = new THREE.Mesh(new THREE.PlaneGeometry(ML, 0.62), spaltGlut);
      feld.position.set(ML / 2, 0, 0);
      innen.add(feld);
      g.add(innen);
      g.position.x = MAG_X[i];
      szene.add(g);
      var sN = K.schilder.neu("N"), sS = K.schilder.neu("S"), sM = K.schilder.neu("Magnet " + (i + 1));
      return { gruppe: g, innen: innen, sN: sN, sS: sS, sM: sM, w: 0, block: false, an: false, mitte: [0, 0], A: 0 };
    });
    /* Blenden: Platte über die „−“-Hälfte */
    var blenden = [0, 1, 2].map(function (i) {
      var g = new THREE.Group();
      var geo = new THREE.BoxGeometry(0.06, 1.2, 2.2), m = new THREE.Mesh(geo, koerperMat), k = kante(geo, 0.6);
      m.position.set(0, -0.68, 0); k.position.copy(m.position);
      g.add(m, k);
      g.position.x = MAG_X[i] + ML + BL_DX;
      szene.add(g);
      return { gruppe: g, schild: K.schilder.neu("Blende") };
    });
    /* Schirm */
    var schirm = new THREE.Group();
    var schirmGeo = new THREE.PlaneGeometry(4.6, 4.6);
    var schirmFl = new THREE.Mesh(schirmGeo, new THREE.MeshBasicMaterial({ color: F.grau, transparent: true, opacity: 0.55,
      side: THREE.DoubleSide, depthWrite: false }));
    schirmFl.rotation.y = PI / 2;
    schirm.add(schirmFl);
    var schirmRand = kante(new THREE.BoxGeometry(0.02, 4.6, 4.6), 0.7);
    schirm.add(schirmRand);
    schirm.position.x = X_SCHIRM;
    szene.add(schirm);
    var sOfen = K.schilder.neu("Ofen · Silber, 1300 K"), sSpalt = K.schilder.neu("Spalt"), sSchirm = K.schilder.neu("Schirm");
    var eigeneSchilder = [sOfen, sSpalt, sSchirm];
    magnete.forEach(function (m) { eigeneSchilder.push(m.sN, m.sS, m.sM); });
    blenden.forEach(function (b) { eigeneSchilder.push(b.schild); });

    /* Atome im Flug und Treffer */
    function punktMaterial(groesse) {
      return new THREE.ShaderMaterial({
        uniforms: { uGroesse: { value: groesse }, uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) } },
        vertexShader: [
          "attribute vec3 aFarbe; varying vec3 vF; uniform float uGroesse; uniform float uDpr;",
          "void main() { vF = aFarbe; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;",
          "  gl_PointSize = max(1.5, uGroesse * uDpr * 30.0 / -mv.z); }"
        ].join("\n"),
        fragmentShader: "varying vec3 vF; void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard; gl_FragColor = vec4(vF, exp(-r * 3.0)); }",
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
      });
    }
    function punktWolke(max, groesse) {
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
      geo.setAttribute("aFarbe", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
      geo.setDrawRange(0, 0);
      var p = new THREE.Points(geo, punktMaterial(groesse));
      p.frustumCulled = false;
      szene.add(p);
      return p;
    }
    var flug = punktWolke(MAXT, 1.3), treffer = punktWolke(MAXH, 0.7);
    /* Strahlengänge (Mittelwege) */
    var wege = [];
    for (var wi = 0; wi < 8; wi++) { var wl = K.dickeLinie(180, 1, F.text, 0.25); szene.add(wl); wege.push(wl); }

    /* ----- Aufbau: Magnete ausrichten, Mittelwege berechnen ----- */
    function richtung(w) { var r = w * PI / 180; return [Math.cos(r), Math.sin(r)]; }   // (y senkrecht, z waagerecht)
    function aufbauen() {
      var A = AUFBAUTEN[Z.aufbau];
      magnete.forEach(function (m, i) {
        var d = A.m[i];
        m.an = !!d;
        m.gruppe.visible = m.an;
        if (!d) return;
        m.w = d.w === "theta" ? Z.theta : d.w;
        m.block = d.block;
        var D = X_SCHIRM - (MAG_X[i] + ML);
        m.A = 0.72 / (ML * (ML / 2 + D));
      });
      /* Bezugsteilchen (v = mittel, Mitte des Spalts) für die Lage der Magnete */
      var p = [0, 0], v = [0, 0], x = X_SPALT, ausg = [];
      for (var i = 0; i < 3; i++) {
        var m = magnete[i];
        if (!m.an) break;
        var n = richtung(m.w);
        var dx = MAG_X[i] - x;
        p = [p[0] + v[0] * dx, p[1] + v[1] * dx];
        m.mitte = p.slice();
        m.gruppe.position.y = p[0]; m.gruppe.position.z = p[1];
        m.gruppe.rotation.x = m.w * PI / 180;
        var s = 1;
        var a = m.A;
        p = [p[0] + s * n[0] * a * ML * ML / 2 + v[0] * ML, p[1] + s * n[1] * a * ML * ML / 2 + v[1] * ML];
        v = [v[0] + s * n[0] * a * ML, v[1] + s * n[1] * a * ML];
        x = MAG_X[i] + ML;
        ausg.push(n);
        var b = blenden[i];
        b.gruppe.visible = m.block;
        if (m.block) {
          var bx = x + BL_DX - x;
          b.gruppe.position.set(MAG_X[i] + ML + BL_DX, m.mitte[0], m.mitte[1]);
          b.gruppe.rotation.x = m.w * PI / 180;
          void bx;
        }
      }
      for (i = 0; i < 3; i++) if (!magnete[i].an) blenden[i].gruppe.visible = false;
      wegeNeu();
    }
    /* Teilchenbahn für feste Ergebnisse (für Mittelwege und Simulation gleich) */
    function bahn(ergebnisse, f, g, start) {
      var pts = [], p = start ? start.slice() : [0, 0], v = [0, 0], x = X_OFEN + 0.7;
      var schritte = 179, ende = X_SCHIRM, k = 0;
      for (var s = 0; s <= schritte; s++) {
        var xn = X_OFEN + 0.7 + (ende - X_OFEN - 0.7) * s / schritte;
        while (x < xn - 1e-9) {
          var dx = Math.min(0.05, xn - x), a = [0, 0];
          for (var i = 0; i < 3; i++) {
            var m = magnete[i];
            if (!m.an || x < MAG_X[i] || x >= MAG_X[i] + ML) continue;
            var e = ergebnisse[i];
            if (e === undefined || e === null) continue;
            var n = richtung(m.w), aa = m.A * e * (i === 0 ? g : 1) / (f * f);
            a = [n[0] * aa, n[1] * aa];
          }
          p = [p[0] + v[0] * dx + 0.5 * a[0] * dx * dx, p[1] + v[1] * dx + 0.5 * a[1] * dx * dx];
          v = [v[0] + a[0] * dx, v[1] + a[1] * dx];
          x += dx;
        }
        pts.push(xn, p[0], p[1]);
        /* an einer Blende endet die Bahn */
        for (k = 0; k < 3; k++) {
          var mb = magnete[k], xb = MAG_X[k] + ML + BL_DX;
          if (mb.an && mb.block && ergebnisse[k] < 0 && xn >= xb) return pts;
        }
      }
      return pts;
    }
    function wegeNeu() {
      wege.forEach(function (w) { w.visible = false; });
      var A = AUFBAUTEN[Z.aufbau], kombis = [[]];
      A.m.forEach(function (d, i) {
        var neu = [];
        kombis.forEach(function (k) {
          var vorher = k.length && A.m[i - 1] && A.m[i - 1].block && k[i - 1] < 0;
          if (vorher) { neu.push(k.concat([null])); return; }
          if (Z.klassisch) { neu.push(k.concat([1])); neu.push(k.concat([-1])); neu.push(k.concat([0])); }
          else { neu.push(k.concat([1])); neu.push(k.concat([-1])); }
        });
        kombis = neu;
      });
      kombis.slice(0, wege.length).forEach(function (k, i) {
        var pts = bahn(k, 1, 1);
        wege[i].userData.setze(pts.length / 3, new Float32Array(pts));
        wege[i].visible = Z.strahl;
        wege[i].material.uniforms.uAlpha.value = Z.klassisch && k[0] === 0 ? 0.12 : 0.22;
      });
    }

    /* ----- Atome ----- */
    function zufallsRichtung() {
      var z = 2 * Math.random() - 1, w = 2 * PI * Math.random(), s = SQ(1 - z * z);
      return [s * Math.cos(w), s * Math.sin(w), z];     // (Strahlrichtung, senkrecht, waagerecht)
    }
    function neuesAtom() {
      var w = -Math.log(Math.max(1e-9, Math.random() * Math.random()));   // v² ~ Gamma(2): Strahl ∝ v³ e^{−v²}
      /* sehr langsame Atome (unter 80 % der mittleren Geschwindigkeit) blendet der Spalt
         im Modell aus, sonst flögen sie am Schirm vorbei */
      var f = SQ(w / 2);
      while (f < 0.8 || f > 1.9) { w = -Math.log(Math.max(1e-9, Math.random() * Math.random())); f = SQ(w / 2); }
      var u = (Math.random() * 2 - 1) * 0.42;
      return { x: X_OFEN + 0.7, p: [K.U.gauss(Math.random) * 0.012, u], v: [K.U.gauss(Math.random) * 0.0015, 0],
        f: f, g: 1 - 0.8 * (u / 0.42) * (u / 0.42), b: zufallsRichtung(), mu: zufallsRichtung(),
        erg: [null, null, null], farbe: F_NEUTRAL, lebt: true };
    }
    function bewege(a, dx) {
      var schritte = Math.ceil(dx / 0.05), h = dx / schritte;
      for (var s = 0; s < schritte; s++) {
        var acc = [0, 0];
        for (var i = 0; i < 3; i++) {
          var m = magnete[i];
          if (!m.an) continue;
          if (a.x >= MAG_X[i] && a.x < MAG_X[i] + ML) {
            var n = richtung(m.w);
            if (a.erg[i] === null) {
              if (Z.klassisch) a.erg[i] = a.mu[1] * n[0] + a.mu[2] * n[1];
              else {
                var proj = a.b[1] * n[0] + a.b[2] * n[1], plus = Math.random() < (1 + proj) / 2;
                a.erg[i] = plus ? 1 : -1;
                a.b = [0, a.erg[i] * n[0], a.erg[i] * n[1]];
              }
              a.farbe = Z.klassisch ? F_KLASS : (a.erg[i] > 0 ? F_PLUS : F_MINUS);
            }
            var aa = m.A * a.erg[i] * (i === 0 ? a.g : 1) / (a.f * a.f);
            acc = [n[0] * aa, n[1] * aa];
          }
          /* Blende */
          var xb = MAG_X[i] + ML + BL_DX;
          if (m.block && a.x < xb && a.x + h >= xb) {
            var nn = richtung(m.w), quer = (a.p[0] - m.mitte[0]) * nn[0] + (a.p[1] - m.mitte[1]) * nn[1];
            /* quantenmechanisch sperrt sie alle „↓“, klassisch alles unterhalb der Mitte */
            if (Z.klassisch ? quer < 0 : a.erg[i] < 0) { a.lebt = false; Z.blende++; return; }
          }
        }
        a.p = [a.p[0] + a.v[0] * h + 0.5 * acc[0] * h * h, a.p[1] + a.v[1] * h + 0.5 * acc[1] * h * h];
        a.v = [a.v[0] + acc[0] * h, a.v[1] + acc[1] * h];
        a.x += h;
        if (a.x >= X_SCHIRM) { trifft(a); return; }
      }
    }
    function letzterMagnet() { var k = -1; magnete.forEach(function (m, i) { if (m.an) k = i; }); return k; }
    function trifft(a) {
      a.lebt = false;
      var k = letzterMagnet(), e = a.erg[k];
      Z.hits.push({ y: a.p[0], z: a.p[1], farbe: a.farbe, e: e, q: e === null ? 0 : e });
      if (Z.hits.length > MAXH) Z.hits.shift();
      if (!Z.klassisch) { if (e > 0) Z.plus++; else Z.minus++; }
      Z.letzter = a;
      trefferNeu = true;
    }
    var trefferNeu = true;
    function zeichneTreffer() {
      var pos = treffer.geometry.attributes.position.array, fa = treffer.geometry.attributes.aFarbe.array;
      for (var i = 0; i < Z.hits.length; i++) {
        var h = Z.hits[i];
        pos[3 * i] = X_SCHIRM - 0.02; pos[3 * i + 1] = h.y; pos[3 * i + 2] = h.z;
        fa[3 * i] = h.farbe.r * 0.55; fa[3 * i + 1] = h.farbe.g * 0.55; fa[3 * i + 2] = h.farbe.b * 0.55;
      }
      treffer.geometry.attributes.position.needsUpdate = true;
      treffer.geometry.attributes.aFarbe.needsUpdate = true;
      treffer.geometry.setDrawRange(0, Z.hits.length);
    }
    function vorhersage() {
      var A = AUFBAUTEN[Z.aufbau];
      if (Z.aufbau === 2) { var c = Math.cos(Z.theta * PI / 180); return [(1 + c) / 2, (1 - c) / 2]; }
      if (Z.aufbau === 1) return [1, 0];
      void A;
      return [0.5, 0.5];
    }
    function zuruecksetzen() {
      Z.teilchen = []; Z.hits = []; Z.blende = 0; Z.gestartet = 0; Z.plus = 0; Z.minus = 0; Z.quelle = 0; Z.letzter = null;
      trefferNeu = true;
    }

    var st = {
      _z: Z,          // nur für Tests
      szene: szene, halb: [10.6, 2.8], ziel: new THREE.Vector3(0, 0, 0),
      ansichten: [
        { name: "Übersicht", az: 0.34, el: 0.24, titel: "Der ganze Aufbau" },
        { name: "Seite", az: 0, el: 0.01, titel: "Von der Seite: die Aufspaltung nach oben und unten" },
        { name: "Schirm", az: PI / 2 - 0.0001, el: 0.02, zoom: 3.4, ziel: [X_SCHIRM, 0, 0], titel: "Auf den Schirm" }
      ],
      text: "Silberatome fliegen durch ein Magnetfeld, das oben stärker ist als unten. Ihr Magnetismus kommt vom Spin des Valenzelektrons (5s).",
      tipp: "Schalte „Klassisch erwartet“ ein und vergleiche.",
      legende: '<span class="qlab-punkte" aria-hidden="true"><i class="qlab-pk-plus"></i><i class="qlab-pk-minus"></i></span><span><b>Spin ↑</b> / <b>Spin ↓</b></span>',
      plots: [
        { titel: "Schirmbild", legende: "wie Gerlachs Postkarte" },
        { titel: "Anteile", legende: '<i class="qlab-li-e"></i>gemessen <i class="qlab-li-v"></i>Vorhersage' },
        { titel: "Messrichtungen", legende: "Blick entlang des Strahls" }
      ],
      werte: [["n", "Atome am Schirm"], ["plus", "Spin ↑"], ["minus", "Spin ↓"], ["vorh", "Vorhersage ↑"], ["blende", "An Blenden gestoppt"], ["echt", "Echte Aufspaltung"]],
      schilderAus: function () { eigeneSchilder.forEach(function (s) { s.alpha = 0; }); },
      start: function () { zuruecksetzen(); aufbauen(); },
      schritt: function (dt) {
        Z.quelle += dt * Z.rate;
        while (Z.quelle >= 1) {
          Z.quelle -= 1;
          if (Z.teilchen.length < MAXT) { Z.teilchen.push(neuesAtom()); Z.gestartet++; }
        }
        var lebend = [];
        for (var i = 0; i < Z.teilchen.length; i++) {
          var a = Z.teilchen[i];
          bewege(a, VX * a.f * dt);
          if (a.lebt) lebend.push(a);
        }
        Z.teilchen = lebend;
      },
      jedesBild: function (kamera, t) {
        var pos = flug.geometry.attributes.position.array, fa = flug.geometry.attributes.aFarbe.array;
        for (var i = 0; i < Z.teilchen.length; i++) {
          var a = Z.teilchen[i];
          pos[3 * i] = a.x; pos[3 * i + 1] = a.p[0]; pos[3 * i + 2] = a.p[1];
          fa[3 * i] = a.farbe.r; fa[3 * i + 1] = a.farbe.g; fa[3 * i + 2] = a.farbe.b;
        }
        flug.geometry.attributes.position.needsUpdate = true;
        flug.geometry.attributes.aFarbe.needsUpdate = true;
        flug.geometry.setDrawRange(0, Z.teilchen.length);
        if (trefferNeu) { zeichneTreffer(); trefferNeu = false; }
        glut.quaternion.copy(kamera.quaternion);
        glut.material.uniforms.uAlpha.value = 0.75 + 0.1 * Math.sin(t / 300);
        sOfen.welt.set(X_OFEN, 1.05, 0); sOfen.alpha = 0.85;
        sSpalt.welt.set(X_SPALT, -1.15, 0); sSpalt.alpha = 0.7;
        sSchirm.welt.set(X_SCHIRM, 2.5, 0); sSchirm.alpha = 0.85;
        magnete.forEach(function (m, i) {
          var a = m.an ? 0.8 : 0, n = richtung(m.w);
          m.sM.welt.set(MAG_X[i] + ML / 2, m.mitte[0] + n[0] * 1.55, m.mitte[1] + n[1] * 1.55); m.sM.alpha = a;
          m.sN.welt.set(MAG_X[i] + ML, m.mitte[0] + n[0] * 0.95, m.mitte[1] + n[1] * 0.95); m.sN.alpha = a * 0.8;
          m.sS.welt.set(MAG_X[i] + ML, m.mitte[0] - n[0] * 0.95, m.mitte[1] - n[1] * 0.95); m.sS.alpha = a * 0.8;
          var b = blenden[i];
          b.schild.welt.set(MAG_X[i] + ML + BL_DX, m.mitte[0] - n[0] * 1.45, m.mitte[1] - n[1] * 1.45);
          b.schild.alpha = m.an && m.block ? 0.7 : 0;
        });
      },
      einstellungen: function () {
        K.auswahl("Aufbau", AUFBAUTEN.map(function (a) { return { html: a.name + "<small>" + a.unter + "</small>" }; }),
          function (i) { return i === Z.aufbau; },
          function (i) { Z.aufbau = i; K.neustart(); }, "qlab-eins qlab-ueb");
        if (Z.aufbau === 2) {
          K.regel("Winkel θ des zweiten Magneten", 0, 180, 5, Z.theta, function (v) { return Math.round(v) + "°"; },
            function (v) { Z.theta = v; K.neustart(); });
        }
        K.auswahl("Atome je Sekunde", [{ text: "20" }, { text: "60" }, { text: "250" }],
          function (i) { return [20, 60, 250][i] === Z.rate; },
          function (i) { Z.rate = [20, 60, 250][i]; K.einstellungenNeu(); }, "qlab-drei");
        K.schalter("Klassisch erwartet", Z.klassisch, function (an) { Z.klassisch = an; K.neustart(); });
        K.schalter("Strahlengang zeigen", Z.strahl, function (an) { Z.strahl = an; wegeNeu(); });
      },
      wert: function (id) {
        var n = Z.plus + Z.minus, v = vorhersage();
        switch (id) {
          case "n": return [String(Z.klassisch ? Z.hits.length : n), Z.gestartet + " gestartet"];
          case "plus": return Z.klassisch ? ["–", "klassisch: kein Fleck"] : [n ? K.prozent(Z.plus / n) : "–", Z.plus + " Atome"];
          case "minus": return Z.klassisch ? ["–", ""] : [n ? K.prozent(Z.minus / n) : "–", Z.minus + " Atome"];
          case "vorh": return [K.prozent(v[0]), Z.aufbau === 2 ? "cos²(θ/2)" : (Z.aufbau === 3 ? "trotz Auswahl ↑" : "")];
          case "blende": return [String(Z.blende), Z.gestartet ? K.prozent(Z.blende / Math.max(1, Z.gestartet)) + " der Atome" : ""];
          case "echt": return ["± 0,1 mm", "Gradient 10 T/cm, 3,5 cm"];
        }
        return ["–", ""];
      },
      hud: function () {
        var v = vorhersage();
        if (Z.klassisch) return { titel: "Klassisch: ein durchgehender Streifen",
          zeile: "Jede Richtung wäre möglich." };
        if (Z.aufbau === 0) return { titel: "Nur zwei Flecken, nichts dazwischen",
          zeile: "Der Spin zeigt nur ↑ oder ↓, zufällig 50 : 50." };
        if (Z.aufbau === 1) return { titel: "Einmal ↑, immer ↑",
          zeile: "Dieselbe Messung noch einmal: 100 % ↑." };
        if (Z.aufbau === 2) return { titel: "Gedreht um " + Math.round(Z.theta) + "°: ↑ mit " + K.prozent(v[0]),
          zeile: "Wahrscheinlichkeit cos²(θ/2)." };
        return { titel: "Wieder 50 : 50, obwohl nur ↑ weiterflog",
          zeile: "Die waagerechte Messung löscht das Wissen über senkrecht." };
      },
      ablesung: function () { return "Ablenkung im Bild etwa 100-fach vergrößert"; },
      zeichnePlot: function (i, p) {
        var c = p.ctx, C = K.CSSF, h, j;
        if (i === 0) {
          var b = p.R - p.L, hh = p.U - p.O, s = Math.min(b, hh) / 4.6, mx = p.L + b / 2, my = p.O + hh / 2;
          c.fillStyle = C.grund; c.fillRect(mx - 2.3 * s, my - 2.3 * s, 4.6 * s, 4.6 * s);
          c.strokeStyle = C.linie; c.strokeRect(mx - 2.3 * s + 0.5, my - 2.3 * s + 0.5, 4.6 * s - 1, 4.6 * s - 1);
          c.globalCompositeOperation = "lighter";
          for (j = 0; j < Z.hits.length; j++) {
            h = Z.hits[j];
            c.fillStyle = "rgba(" + Math.round(h.farbe.r * 255) + "," + Math.round(h.farbe.g * 255) + "," + Math.round(h.farbe.b * 255) + ",0.35)";
            c.fillRect(mx + h.z * s - 0.8, my - h.y * s - 0.8, 1.6, 1.6);
          }
          c.globalCompositeOperation = "source-over";
          c.fillStyle = C.schwach; c.font = K.SCHRIFT; c.textAlign = "left"; c.textBaseline = "top";
          c.fillText(Z.hits.length + " Treffer", mx - 2.3 * s + 4, my - 2.3 * s + 3);
        } else if (i === 1) {
          var v = vorhersage(), n = Z.plus + Z.minus, mess = n ? [Z.plus / n, Z.minus / n] : [0, 0];
          K.achsen(p, 0, 2, 0, 1.05, true);
          ["↑", "↓"].forEach(function (name, k) {
            var x0 = p.fx(k + 0.22), x1 = p.fx(k + 0.78);
            if (!Z.klassisch) {
              c.fillStyle = k === 0 ? C.plus : C.minus; c.globalAlpha = 0.75;
              c.fillRect(x0, p.fy(mess[k]), x1 - x0, p.U - p.fy(mess[k]));
              c.globalAlpha = 1;
            }
            c.strokeStyle = C.text; c.setLineDash([4, 3]); c.lineWidth = 1.5;
            c.beginPath(); c.moveTo(x0 - 4, p.fy(v[k])); c.lineTo(x1 + 4, p.fy(v[k])); c.stroke(); c.setLineDash([]);
            c.fillStyle = C.text; c.font = K.SCHRIFT; c.textAlign = "center"; c.textBaseline = "bottom";
            var yt = Math.min(p.fy(Math.max(v[k], Z.klassisch ? 0 : mess[k])) - 4, p.U - 4);
            c.fillText("Spin " + name + (n && !Z.klassisch ? "  " + K.prozent(mess[k]) : ""), (x0 + x1) / 2, Math.max(p.O + 12, yt));
          });
          if (Z.klassisch) { c.fillStyle = C.schwach; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("klassisch gibt es keine zwei Flecken", p.fx(1), p.fy(0.55)); }
        } else {
          var mx2 = p.L + (p.R - p.L) / 2, my2 = p.O + (p.U - p.O) / 2, r = Math.min(p.R - p.L, p.U - p.O) / 2 - 10;
          c.strokeStyle = C.linie; c.lineWidth = 1;
          c.beginPath(); c.arc(mx2, my2, r, 0, 2 * PI); c.stroke();
          magnete.forEach(function (m, k) {
            if (!m.an) return;
            var n = richtung(m.w), dx = n[1] * r, dy = -n[0] * r;
            c.strokeStyle = k === 0 ? C.akzent : (k === 1 ? C.kupfer : C.blau); c.lineWidth = 1.5;
            c.beginPath(); c.moveTo(mx2 - dx, my2 - dy); c.lineTo(mx2 + dx, my2 + dy); c.stroke();
            c.fillStyle = c.strokeStyle; c.font = K.SCHRIFT; c.textAlign = "center"; c.textBaseline = "middle";
            c.fillText("M" + (k + 1), mx2 + dx * 1.13, my2 + dy * 1.13);
          });
          var a = Z.letzter;
          if (a && !Z.klassisch) {
            var bx = a.b[2] * r * 0.85, by = -a.b[1] * r * 0.85;
            c.strokeStyle = a.farbe === F_PLUS ? C.plus : C.minus; c.lineWidth = 2.5;
            c.beginPath(); c.moveTo(mx2, my2); c.lineTo(mx2 + bx, my2 + by); c.stroke();
            c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(mx2 + bx, my2 + by, 3.5, 0, 2 * PI); c.fill();
            c.fillStyle = C.schwach; c.textAlign = "left"; c.textBaseline = "top"; c.fillText("Spin des letzten Atoms", p.L + 2, p.O + 2);
          }
        }
      }
    };
    return st;
  }

  window.QuantenStationen = { wasserstoff: wasserstoff, sternGerlach: sternGerlach };
})();
