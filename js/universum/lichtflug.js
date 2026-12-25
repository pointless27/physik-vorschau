
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Rechenkern (ohne three.js, läuft auch in Node: require(...))
     Längen in Lichtjahren, Zeiten in Jahren, c = 1.
     --------------------------------------------------------------------- */
  var A_G = 1.0322952755535963;        // 1 g = 9,80665 m/s² in Lj/a²
  var T_CMB = 2.725;                   // K
  var C_KMS = 299792.458;

  /* alles, was nur von der Geschwindigkeit abhängt; eps = 1 − β */
  function ausEps(eps) {
    eps = Math.min(1, Math.max(1e-300, eps));
    var s = Math.sqrt(eps * (2 - eps));                 // = 1/γ
    return {
      eps: eps, beta: 1 - eps, gamma: 1 / s,
      kegel: Math.atan2(s, 1 - eps),                    // Halbwinkel der vorderen Himmelshälfte
      dVorn: Math.sqrt((2 - eps) / eps)                 // γ(1 + β); hinten 1/dVorn
    };
  }
  /* Frequenzfaktor unter dem Winkel w (im Schiff, zur Flugrichtung) */
  function doppler(eps, w) {
    var sh = Math.sin(w / 2), v = 2 * sh * sh;
    return Math.sqrt(eps * (2 - eps)) / (v + eps * Math.cos(w));
  }
  /* Winkel im Schiff für einen Stern unter theta im Ruhesystem */
  function winkelImSchiff(theta, eps) {
    return 2 * Math.atan(Math.tan(theta / 2) / Math.sqrt((2 - eps) / eps));
  }
  /* sichtbares Licht eines Schwarzen Strahlers (Planck bei 555 nm) */
  function sicht(T) { return 1 / Math.expm1(Math.min(700, 25924 / T)); }

  /* Reise über die Strecke d: erste Hälfte mit a beschleunigen, zweite bremsen */
  function reise(d, a) {
    a = a || A_G;
    var u = a * d / 2;                                   // cosh(φ_h) − 1
    var phiH = Math.log1p(u + Math.sqrt(u * (2 + u)));   // Rapidität am Wendepunkt
    var tauH = phiH / a, tH = Math.sinh(phiH) / a;
    return {
      d: d, a: a, tauH: tauH, tau: 2 * tauH, t: 2 * tH, gammaMax: 1 + u,
      bei: function (tau) {
        tau = Math.min(2 * tauH, Math.max(0, tau));
        var erste = tau <= tauH, phi = a * (erste ? tau : 2 * tauH - tau);
        var sh = Math.sinh(phi / 2), x = 2 * sh * sh / a, t = Math.sinh(phi) / a;
        return {
          tau: tau, bremst: !erste, phi: phi,
          eps: 2 / (Math.exp(2 * phi) + 1),              // 1 − tanh φ
          gamma: Math.cosh(phi),
          weg: erste ? x : d - x,
          erdzeit: erste ? t : 2 * tH - t
        };
      }
    };
  }

  var FlugPhysik = {
    A_G: A_G, T_CMB: T_CMB, ausEps: ausEps, doppler: doppler,
    winkelImSchiff: winkelImSchiff, sicht: sicht, reise: reise
  };
  if (typeof module !== "undefined" && module.exports) module.exports = FlugPhysik;
  if (typeof window === "undefined") return;
  window.FlugPhysik = FlugPhysik;

  var THREE = window.THREE, U = window.Universum3D;
  if (!THREE || !U) return;

  /* ---------------------------------------------------------------------
     Ziele: galaktische Länge l und Breite b in Grad, Entfernung in Lj.
     Die Flugrichtung im Bild ist die echte Richtung des Ziels am Himmel.
     --------------------------------------------------------------------- */
  var ZIELE = [
    { id: "proxima", name: "Proxima Centauri", kurz: "Proxima", l: 313.94, b: -1.93, d: 4.2465,
      text: "Der nächste Stern nach der Sonne, 4,25 Lichtjahre entfernt." },
    { id: "plejaden", name: "Plejaden", kurz: "Plejaden", l: 166.57, b: -23.52, d: 444,
      text: "Das Siebengestirn, ein junger Sternhaufen in 444 Lichtjahren Entfernung." },
    { id: "zentrum", name: "Zentrum der Milchstraße", kurz: "Zentrum", l: 0, b: 0, d: 27000,
      text: "Das Schwarze Loch Sagittarius A* in der Mitte unserer Galaxie, 27 000 Lichtjahre entfernt." },
    { id: "andromeda", name: "Andromedagalaxie", kurz: "Andromeda", l: 121.17, b: -21.57, d: 2.5e6,
      text: "Die nächste große Galaxie, 2,5 Millionen Lichtjahre entfernt." }
  ];
  /* Vorwahl der Geschwindigkeit: „Neunen“ x mit β = 1 − 10^(−x) */
  var VORWAHL = [
    { text: "0", n: 0 }, { text: "50 %", n: Math.log10(2) }, { text: "90 %", n: 1 },
    { text: "99 %", n: 2 }, { text: "99,9 %", n: 3 }, { text: "99,999 %", n: 5 }
  ];
  var N_MAX = 7;                        // Regler bis 99,99999 %
  var FOV_GRUND = 70 * Math.PI / 180;   // Bildwinkel (senkrecht) ohne Zoom
  var REISE_DAUER = 45;                 // Sekunden für eine ganze Reise im Zeitraffer

  /* ---------------------------------------------------------------------
     Planck-Farben wie beim Schwarzen Loch: 256 Temperaturen von 1000 K bis
     100 000 K (logarithmisch); rgb = Farbe mit größtem Anteil 1, a = Y.
     --------------------------------------------------------------------- */
  function lappen(l, m, s1, s2) { var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-0.5 * t * t); }
  function planckRgb(T) {
    var X = 0, Y = 0, Zz = 0;
    for (var l = 380; l <= 780; l += 2) {
      var lm = l * 1e-9;
      var B = 1 / (Math.pow(lm, 5) * (Math.exp(0.014388 / (lm * T)) - 1));
      X += B * (1.056 * lappen(l, 599.8, 37.9, 31.0) + 0.362 * lappen(l, 442.0, 16.0, 26.7) - 0.065 * lappen(l, 501.1, 20.4, 26.2));
      Y += B * (0.821 * lappen(l, 568.8, 46.9, 40.5) + 0.286 * lappen(l, 530.9, 16.3, 31.1));
      Zz += B * (1.217 * lappen(l, 437.0, 11.8, 36.0) + 0.681 * lappen(l, 459.0, 26.0, 13.8));
    }
    X /= Y; Zz /= Y; Y = 1;
    var R = Math.max(0, 3.2406 * X - 1.5372 * Y - 0.4986 * Zz);
    var G = Math.max(0, -0.9689 * X + 1.8758 * Y + 0.0415 * Zz);
    var Bl = Math.max(0, 0.0557 * X - 0.2040 * Y + 1.0570 * Zz);
    var m = Math.max(R, G, Bl);
    return [R / m, G / m, Bl / m];
  }
  function planckTabelle() {
    var daten = new Uint8Array(256 * 4);
    for (var i = 0; i < 256; i++) {
      var c = planckRgb(Math.pow(10, 3 + 2 * i / 255)), Yn = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      daten[i * 4] = Math.round(255 * c[0]);
      daten[i * 4 + 1] = Math.round(255 * c[1]);
      daten[i * 4 + 2] = Math.round(255 * c[2]);
      daten[i * 4 + 3] = Math.max(1, Math.round(255 * Yn));
    }
    var tex = new THREE.DataTexture(daten, 256, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /* ---------------------------------------------------------------------
     Shader
     --------------------------------------------------------------------- */
  var VOLLBILD_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

  /* Sternschichten: Zellen je Würfelseite, hellste Größenklasse, Zusatz für
     einzelne sehr helle Sterne, Anteil der Milchstraße an der Dichte */
  var SCHICHTEN = [
    [8, 1.5, 1, 0], [16, 2.73, 0, 0], [32, 3.96, 0, 0.5], [64, 5.19, 0, 1],
    [128, 6.42, 0, 1], [256, 7.65, 0, 1], [512, 8.88, 0, 1]
  ];
  var HIMMEL_FS = [
    "#define PI 3.14159265",
    "uniform vec2 uAufl;",
    "uniform vec3 uA, uR0, uU0, uFperp, uRperp, uUperp;",
    "uniform float uFpar, uRpar, uUpar, uTanH, uPix, uEps, uGamma;",
    "uniform float uAberr, uDoppler, uBel, uLinien, uMessen, uFisch, uDirekt, uSigma;",
    "uniform vec3 uLinie90, uLinie, uGrund;",
    "uniform sampler2D uPlanck;",
    "varying vec2 vUv;",
    "const float PIX0 = 1.0e-3;",      // Bezugs-Bildpunkt: 1 mrad
    /* Hintergrundstrahlung in Einheiten „Spitze eines Sterns 4. Größe bei
       PIX0“: 1 / (B(5800 K) · 3,3e-17 sr / (2π·0,8² · 1e-6 sr)) */
    "const float K_CMB = 1.04e13;",
    "const float M_MILCH = 0.03;",     // Milchstraße, etwa viermal heller als echt gezeichnet
    "vec4 hash4(vec4 p) {",
    "  return fract(sin(vec4(dot(p, vec4(127.1, 311.7, 74.7, 17.3)), dot(p, vec4(269.5, 183.3, 246.1, 51.9)),",
    "                        dot(p, vec4(113.5, 271.9, 124.6, 93.1)), dot(p, vec4(41.3, 157.2, 92.8, 211.7)))) * 43758.5453);",
    "}",
    "vec3 h33(vec3 p) {",
    "  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));",
    "  return fract(sin(p) * 43758.5453123) * 2.0 - 1.0;",
    "}",
    "float gnoise(vec3 x) {",
    "  vec3 i = floor(x), f = fract(x);",
    "  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);",
    "  return mix(mix(mix(dot(h33(i), f), dot(h33(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),",
    "                 mix(dot(h33(i + vec3(0,1,0)), f - vec3(0,1,0)), dot(h33(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),",
    "             mix(mix(dot(h33(i + vec3(0,0,1)), f - vec3(0,0,1)), dot(h33(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),",
    "                 mix(dot(h33(i + vec3(0,1,1)), f - vec3(0,1,1)), dot(h33(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);",
    "}",
    "float bv(float T) { return 1.0 / (exp(min(25924.0 / T, 80.0)) - 1.0); }",
    "vec3 planck(float T) {",
    "  vec4 t = texture2D(uPlanck, vec2(clamp((log(T) / 2.302585 - 3.0) / 2.0, 0.002, 0.998), 0.5));",
    "  return t.rgb / t.a;",
    "}",
    /* Licht eines Strahlers der Temperatur T mit Frequenzfaktor D, bezogen
       auf sein sichtbares Licht in Ruhe (Farbe mal Helligkeit) */
    "vec3 strahler(float T, float D) { return planck(T * D) * (bv(T * D) / bv(T)); }",
    "vec3 wuerfel(float f, vec2 uv) {",
    "  vec3 d;",
    "  if (f < 0.5) d = vec3(1.0, uv.x, uv.y); else if (f < 1.5) d = vec3(-1.0, uv.x, uv.y);",
    "  else if (f < 2.5) d = vec3(uv.y, 1.0, uv.x); else if (f < 3.5) d = vec3(uv.y, -1.0, uv.x);",
    "  else if (f < 4.5) d = vec3(uv.x, uv.y, 1.0); else d = vec3(uv.x, uv.y, -1.0);",
    "  return normalize(d);",
    "}",
    /* eine Sternschicht: n = Richtung im Ruhesystem, F = Winkel im Ruhesystem
       je Bildpunkt, z = Gewinn (PIX0/Bildpunkt)², p = Anteil besetzter Zellen */
    "vec3 schicht(vec3 n, float seite, vec2 g, float F, float N, float m0, float extra, float D, float z, float p) {",
    "  float c = 1.5708 / N;",
    "  float aufgel = uMessen > 0.5 ? 0.0 : 1.0 - smoothstep(0.22, 0.45, 3.0 * uSigma * F / c);",
    "  float fq = min(F, 1.5) / c;",
    "  vec3 mittel = p * 6.2832 * uSigma * uSigma * fq * fq * z * 0.598 * pow(10.0, -0.4 * (m0 - 4.0)) * strahler(5200.0, D) / (D * D);",
    "  if (aufgel < 0.004) return mittel;",
    "  vec3 summe = vec3(0.0);",
    "  vec2 z0 = floor((g * 0.5 + 0.5) * N - 0.5);",
    "  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {",
    "    vec2 ze = z0 + vec2(float(i), float(j));",
    "    if (ze.x < 0.0 || ze.y < 0.0 || ze.x >= N || ze.y >= N) continue;",
    "    vec4 h = hash4(vec4(ze, seite, N));",
    "    if (h.x > p) continue;",
    "    vec2 sp = (ze + 0.08 + 0.84 * h.yz) / N * 2.0 - 1.0;",
    "    vec3 dv = n - wuerfel(seite, tan(sp * 0.7853982));",
    "    float r2 = dot(dv, dv) / (F * F);",
    "    if (r2 > 16.0 * uSigma * uSigma) continue;",
    "    float t = h.x / p;",
    "    float T = 2800.0 + 9000.0 * t * t;",
    "    float mag = m0 + 1.23 * h.w - extra * 3.0 * pow(1.0 - h.w, 6.0);",
    "    summe += pow(10.0, -0.4 * (mag - 4.0)) * exp(-r2 / (2.0 * uSigma * uSigma)) * strahler(T, D);",
    "  }",
    "  return mix(mittel, summe * z / (D * D), aufgel);",
    "}",
    "vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }",
    "vec3 film(vec3 c) {",
    "  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));",
    "  vec3 b = c * (aces(vec3(l)).x / max(l, 1e-5));",
    "  return clamp(mix(aces(c), b, 0.4), 0.0, 1.0);",
    "}",
    "void main() {",
    "  vec2 q = vUv * 2.0 - 1.0;",
    "  float sinT, cosT, v, pix = uPix, rand = 0.0;",
    "  vec3 e;",
    "  if (uFisch > 0.5) {",
    /* ganzer Himmel: Mitte = Flugrichtung, Rand = genau hinten */
    "    float rho = length(q) * 1.04;",
    "    if (rho > 1.04) { gl_FragColor = vec4(uGrund, 1.0); return; }",
    "    rand = smoothstep(0.985, 1.0, rho);",
    "    rho = min(rho, 1.0);",
    "    float th = rho * PI, sh = sin(0.5 * th);",
    "    sinT = sin(th); cosT = cos(th); v = 2.0 * sh * sh;",
    "    vec2 k = rho > 1e-5 ? normalize(q) : vec2(1.0, 0.0);",
    "    e = uR0 * k.x + uU0 * k.y;",
    "  } else {",
    "    float x = q.x * uTanH * uAufl.x / uAufl.y, y = q.y * uTanH;",
    "    vec3 quer = uFperp + x * uRperp + y * uUperp;",
    "    float laengs = uFpar + x * uRpar + y * uUpar;",
    "    float p2 = dot(quer, quer), len = sqrt(p2 + laengs * laengs), lq = sqrt(p2);",
    "    sinT = lq / len; cosT = laengs / len;",
    "    v = laengs > 0.0 ? p2 / (len * (len + laengs)) : 1.0 - cosT;",   // 1 − cos θ' ohne Auslöschung
    "    e = lq > 0.0 ? quer / lq : uR0;",
    "    pix = uPix / (1.0 + x * x + y * y);",
    "  }",
    "  float w = v + uEps * cosT;",                 // 1 − β cos θ'
    "  float Dw = 1.0 / (uGamma * w);",             // Frequenzfaktor
    "  vec3 n; float F, cR;",
    "  if (uAberr > 0.5) { cR = (uEps - v) / w; n = normalize(uA * cR + e * (sinT * Dw)); F = Dw * pix; }",
    "  else { cR = cosT; n = normalize(uA * cosT + e * sinT); F = pix; }",
    "  float D = uDoppler > 0.5 ? Dw : 1.0;",
    "  float z = (PIX0 / pix) * (PIX0 / pix);",
    /* Milchstraße: Band in der Ebene z = 0, Bauch um die x-Richtung */
    "  float lat = asin(clamp(n.z, -1.0, 1.0)), lon = atan(n.y, n.x);",
    "  float o1 = 1.0 - smoothstep(0.1, 0.4, F * 4.0), o2 = 1.0 - smoothstep(0.1, 0.4, F * 9.0), o3 = 1.0 - smoothstep(0.1, 0.4, F * 21.0);",
    "  float dicke = 0.11 + 0.09 * exp(-lon * lon / 0.5);",
    "  float welle = lat + 0.03 * o1 * gnoise(n * 3.0);",
    "  float band = exp(-welle * welle / (dicke * dicke));",
    "  float bauch = exp(-(lon * lon / 0.14 + lat * lat / 0.035));",
    "  float flecken = 1.0 + 1.1 * o1 * gnoise(n * 4.0 + 1.3) + 0.7 * o2 * gnoise(n * 9.0 + 5.1) + 0.45 * o3 * gnoise(n * 21.0 + 2.7);",
    "  float staub = smoothstep(0.05, 0.4, o2 * gnoise(n * 7.0 + 9.0) + 0.5 * o3 * gnoise(n * 17.0 + 4.0)) * exp(-pow(welle / (0.5 * dicke), 2.0));",
    "  float dichte = 0.3 + 1.7 * band + 1.5 * bauch;",
    "  float licht = (0.8 * band * max(flecken, 0.15) + 1.5 * bauch) * (1.0 - 0.8 * staub) + 0.04;",
    "  vec3 farbe = M_MILCH * licht * strahler(mix(4800.0, 4000.0, bauch), D);",
    /* Sterne */
    "  vec3 an = abs(n); vec2 uv; float seite;",
    "  if (an.x >= an.y && an.x >= an.z) { uv = n.yz / an.x; seite = n.x > 0.0 ? 0.0 : 1.0; }",
    "  else if (an.y >= an.z) { uv = n.zx / an.y; seite = n.y > 0.0 ? 2.0 : 3.0; }",
    "  else { uv = n.xy / an.z; seite = n.z > 0.0 ? 4.0 : 5.0; }",
    "  vec2 g = atan(uv) * 1.2732395;",             // gleiche Winkel je Zelle
    SCHICHTEN.map(function (s) {
      return "  farbe += schicht(n, seite, g, F, " + s[0].toFixed(1) + ", " + s[1].toFixed(2) + ", " + s[2].toFixed(1) +
        ", D, z, min(0.92, 0.5 * mix(1.0, dichte, " + s[3].toFixed(1) + ")));";
    }).join("\n"),
    /* kosmische Hintergrundstrahlung */
    "  farbe += K_CMB * bv(2.725 * D) * planck(2.725 * D) * uDoppler;",
    "  if (uMessen > 0.5) {",
    "    float lm = dot(farbe, vec3(0.2126, 0.7152, 0.0722));",
    "    gl_FragColor = vec4(clamp((log2(lm + 1e-6) + 20.0) / 72.0, 0.0, 1.0), 0.0, 0.0, 1.0);",
    "    return;",
    "  }",
    "  farbe = min(farbe * uBel, vec3(200.0));",
    /* Hilfslinien: Kreise gleichen Winkels im Ruhesystem (30°, 60° … 150°) */
    "  if (uLinien > 0.5) {",
    "    float thr = acos(clamp(cR, -1.0, 1.0));",
    "    for (int k = 1; k <= 5; k++) {",
    "      float a = 1.0 - smoothstep(0.5, 1.5, abs(thr - float(k) * PI / 6.0) / F);",
    "      farbe += (k == 3 ? uLinie90 * 0.7 : uLinie * (uFisch > 0.5 ? 0.0 : 0.2)) * a;",
    "    }",
    "  }",
    "  if (uDirekt > 0.5) {",
    "    vec3 c = pow(film(farbe), vec3(1.0 / 2.2));",
    "    c = mix(c, uLinie, rand * 0.6);",
    "    gl_FragColor = vec4(c, 1.0);",
    "  } else gl_FragColor = vec4(farbe, 1.0);",
    "}"
  ].join("\n");

  /* Bloom (Dual-Filter nach M. Bjørge, ARM 2015) und Endbild */
  var RUNTER_FS = [
    "uniform sampler2D tQuelle; uniform vec2 uTexel; uniform float uErste; varying vec2 vUv;",
    "void main() {",
    "  vec2 o = uTexel;",
    "  vec3 c = texture2D(tQuelle, vUv).rgb * 4.0",
    "    + texture2D(tQuelle, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tQuelle, vUv + vec2(o.x, -o.y)).rgb",
    "    + texture2D(tQuelle, vUv + vec2(-o.x, o.y)).rgb + texture2D(tQuelle, vUv + vec2(o.x, o.y)).rgb;",
    "  c /= 8.0;",
    "  if (uErste > 0.5) {",
    "    c = min(c, vec3(40.0));",
    "    float l = max(c.r, max(c.g, c.b));",
    "    c *= max(l - 1.0, 0.0) / max(l, 1e-4);",
    "  }",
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
  var ENDBILD_FS = [
    "uniform sampler2D tHdr, tBloom; uniform float uBloom, uRoh; varying vec2 vUv;",
    "vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }",
    "vec3 film(vec3 c) {",
    "  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));",
    "  vec3 b = c * (aces(vec3(l)).x / max(l, 1e-5));",
    "  return clamp(mix(aces(c), b, 0.4), 0.0, 1.0);",
    "}",
    "void main() {",
    "  vec3 c = texture2D(tHdr, vUv).rgb;",
    "  if (uRoh < 0.5) {",
    "    c += texture2D(tBloom, vUv).rgb * uBloom;",
    "    c = pow(film(c), vec3(1.0 / 2.2));",
    "    c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;",
    "  }",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Kleine Helfer: DOM, Zahlen, Vektoren
     --------------------------------------------------------------------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function zahl(x, stellen) { return x.toFixed(stellen).replace(".", ","); }
  function tausender(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  /* große Zahlen: 13 937 · 2,58 Mio. · 1,3 Mrd. */
  function gross(x) {
    if (x < 9.95) return zahl(x, 2);
    if (x < 99.5) return zahl(x, 1);
    if (x < 1e6) return tausender(x);
    if (x < 1e9) return zahl(x / 1e6, 2) + " Mio.";
    if (x < 1e12) return zahl(x / 1e9, 2) + " Mrd.";
    return zahl(x / 1e12, 2) + " Bio.";
  }
  /* Geschwindigkeit als Text: so viele Stellen, dass man den Abstand zu c sieht */
  function tempoText(eps) {
    var beta = 1 - eps;
    if (beta <= 0) return "0";
    if (beta < 0.0995) return gross(beta * C_KMS) + " km/s";
    var stellen = Math.max(1, Math.min(13, Math.ceil(-Math.log10(eps)) - 1));
    return zahl(100 * beta, stellen) + " %";
  }
  function winkelText(rad) {
    var grad = rad * 180 / Math.PI;
    if (grad >= 9.95) return zahl(grad, 0) + "°";
    if (grad >= 1) return zahl(grad, 1) + "°";
    if (grad * 60 >= 1) return zahl(grad * 60, 1) + " Bogenminuten";
    if (grad * 3600 >= 0.1) return zahl(grad * 3600, 1) + " Bogensekunden";
    return zahl(grad * 3600, 3) + " Bogensekunden";
  }
  function zeitText(jahre) {
    var tage = jahre * 365.25;
    if (tage < 1 / 24) return zahl(tage * 1440, 0) + " Minuten";
    if (tage < 2) return zahl(tage * 24, 1) + " Stunden";
    if (tage < 60) return zahl(tage, 1) + " Tage";
    if (jahre < 100) return zahl(jahre, 2) + " Jahre";
    if (jahre < 1e6) return tausender(jahre) + " Jahre";
    return zahl(jahre / 1e6, 3) + " Mio. Jahre";
  }
  function streckeText(lj) {
    if (lj < 1e-5) return gross(lj * 9.4607e12) + " km";
    if (lj < 0.01) return zahl(lj * 365.25, 2) + " Lichttage";
    if (lj < 100) return zahl(lj, 2) + " Lichtjahre";
    if (lj < 1e6) return tausender(lj) + " Lichtjahre";
    return zahl(lj / 1e6, 3) + " Mio. Lichtjahre";
  }
  function tempText(T) {
    if (T < 99.5) return zahl(T, 1) + " K";
    return gross(T) + " K";
  }
  /* wo die Hintergrundstrahlung der Temperatur T vor allem strahlt (Wien) */
  function bereich(T) {
    var lambda = 2.898e-3 / T;
    if (T >= 800 && lambda > 7.8e-7) return "Infrarot, glüht schon rot";
    if (lambda > 1e-3) return "Mikrowellen";
    if (lambda > 7.8e-7) return "Infrarot";
    if (lambda > 3.8e-7) return "sichtbares Licht";
    if (lambda > 1e-8) return "Ultraviolett";
    return "Röntgenstrahlung";
  }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function punkt(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) { var l = Math.sqrt(punkt(a, a)); return [a[0] / l, a[1] / l, a[2] / l]; }
  function summe() {
    var r = [0, 0, 0];
    for (var i = 0; i < arguments.length; i += 2) { var k = arguments[i], v = arguments[i + 1]; r[0] += k * v[0]; r[1] += k * v[1]; r[2] += k * v[2]; }
    return r;
  }
  var ICON = {
    vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
  };

  /* ---------------------------------------------------------------------
     Staub: Körner, die im Raum ruhen und am Schiff vorbeiziehen. Jedes Korn
     wird wie ein Stern behandelt: Richtung im Ruhesystem → Aberration
     (tan(θ'/2) = tan(θ/2)/D₀) → Bildpunkt; Farbe und Helligkeit mit dem
     Frequenzfaktor. Ohne sie sähe man nicht, dass man fliegt, denn die
     Sterne sind unendlich weit weg gerechnet.
     --------------------------------------------------------------------- */
  var STAUB_VS = [
    "attribute float aHell;",
    "uniform vec3 uSchiff, uA, uFperp, uRperp, uUperp;",
    "uniform float uFpar, uRpar, uUpar, uTanH, uSeite, uD0, uEps, uGamma, uAberr, uDoppler, uPunkt, uStaerke;",
    "uniform sampler2D uPlanck;",
    "varying vec3 vFarbe;",
    "float bv(float T) { return 1.0 / (exp(min(25924.0 / T, 80.0)) - 1.0); }",
    "void main() {",
    "  vec3 p = fract(position - uSchiff) - 0.5;",          // Würfel der Kantenlänge 1 um das Schiff
    "  float r = length(p);",
    "  vec3 n = p / max(r, 1e-5);",
    "  float c = dot(n, uA);",
    "  vec3 q = n - uA * c;",
    "  float s = length(q);",
    "  vec3 e = q / max(s, 1e-6);",
    "  float th = s / max(1.0 + c, 1e-6);",                 // tan(θ/2)
    "  if (uAberr > 0.5) th /= uD0;",
    "  float sT = 2.0 * th / (1.0 + th * th), cT = (1.0 - th * th) / (1.0 + th * th);",
    "  float f = cT * uFpar + sT * dot(e, uFperp);",
    "  float x = cT * uRpar + sT * dot(e, uRperp), y = cT * uUpar + sT * dot(e, uUperp);",
    "  gl_Position = vec4(x / (uTanH * uSeite), y / uTanH, 0.0, f);",
    "  float D = uDoppler > 0.5 ? 1.0 / (uGamma * (2.0 * th * th / (1.0 + th * th) + uEps * cT)) : 1.0;",
    "  float T = 5800.0 * D;",
    "  vec4 t = texture2D(uPlanck, vec2(clamp((log(T) / 2.302585 - 3.0) / 2.0, 0.002, 0.998), 0.5));",
    "  float hell = min(bv(T) / bv(5800.0) / (D * D), 4.0);",
    "  float nah = min(0.012 / (r * r + 0.004), 2.5) * (1.0 - smoothstep(0.36, 0.5, r));",
    "  vFarbe = t.rgb / t.a * hell * nah * aHell * uStaerke;",
    "  gl_PointSize = uPunkt * clamp(0.11 / (r + 0.03), 1.3, 4.5);",
    "}"
  ].join("\n");
  var STAUB_FS = [
    "varying vec3 vFarbe;",
    "void main() {",
    "  vec2 d = gl_PointCoord - 0.5;",
    "  float r2 = dot(d, d) * 4.0;",
    "  if (r2 > 1.0) discard;",
    "  gl_FragColor = vec4(vFarbe * exp(-r2 * 3.0), 1.0);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Flugschule: sechs kurze Aufgaben. fertig(s) bekommt den Flugzustand.
     --------------------------------------------------------------------- */
  var SCHULE = [
    { titel: "Gib Gas",
      text: "Halte den Knopf GAS gedrückt (Taste W oder Pfeil nach oben), bis der Tacho 50 % zeigt. Achte auf die hellen Körner: Sie stehen im Raum, du fliegst an ihnen vorbei.",
      fertig: function (s) { return s.beta >= 0.5; },
      lob: "Du fliegst mit halber Lichtgeschwindigkeit. Die Sterne sind schon ein Stück nach vorn gerückt, und vorn sind sie bläulicher geworden." },
    { titel: "Weiter bis 99 %",
      text: "Bleib auf dem Gas, bis der Tacho 99 % zeigt. Beobachte den hellen Kreis: Alles, was darin liegt, stand vor dem Start in der vorderen Hälfte des Himmels.",
      fertig: function (s) { return s.beta >= 0.99; },
      lob: "Der halbe Himmel steckt jetzt in einem Kegel von 8°. Warum, zeigt die Tafel „Blick von außen“ (neben dem Bild, auf dem Handy darunter)." },
    { titel: "Sieh nach hinten",
      text: "Drück auf „Rückblick“ (Taste R) und sieh dir an, was hinter dem Schiff übrig ist.",
      fertig: function (s) { return s.rueck && s.beta >= 0.9; },
      lob: "Fast schwarz. Das Licht der Sterne hinter dir ist so weit ins Rote verschoben, dass es nur noch Wärmestrahlung ist. Schalte den Rückblick wieder aus." },
    { titel: "Steuere das Schiff",
      text: "Zieh mit der Maus oder dem Finger über das Bild (oder nimm die Tasten A und D). Du drehst damit die Nase des Schiffs.",
      fertig: function (s) { return s.gedreht > 0.3 && !s.rueck; },
      lob: "Der Sternhaufen sitzt immer genau in Flugrichtung, egal wohin du steuerst. Er gehört nicht zum Himmel, sondern zu deiner Bewegung." },
    { titel: "Bremse bis zum Stillstand",
      text: "Halte BREMSE gedrückt (Taste S oder Pfeil nach unten), bis das Schiff steht. Vergleich dabei die beiden Uhren.",
      fertig: function (s) { return s.beta <= 0; },
      lob: "Der Himmel sieht wieder normal aus. Aber die Uhr auf der Erde ist deiner davongelaufen, und das bleibt so." },
    { titel: "Flieg mit Autopilot",
      text: "Wähl unter „Autopilot“ ein Ziel (neben dem Bild, auf dem Handy darunter). Das Schiff beschleunigt die halbe Strecke mit 1 g und bremst dann. Beim Zentrum der Milchstraße glüht vorn bald etwas Rotes auf.",
      fertig: function (s) { return s.angekommen; },
      lob: "Angekommen. Mehr über das, was du gesehen hast, steht unter dem Modell." }
  ];

  /* ---------------------------------------------------------------------
     Start
     --------------------------------------------------------------------- */
  function start(buehne) {
    var huelle = buehne.querySelector(".uni-leinwand");
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
    } catch (e) {
      buehne.classList.add("uni-fehler");
      return;
    }
    buehne.classList.add("uni-bereit", "flug-buehne");
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    /* Handy oder Tablet ohne Maus und Tastatur: keine Tasten nennen
       (Testbericht Nr. 9, 2026-12-24; passend zu .nur-finger im CSS) */
    var nurFinger = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (nurFinger) SCHULE[0].text = SCHULE[0].text.replace(" (Taste W oder Pfeil nach oben)", "");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.autoClear = false;
    huelle.appendChild(renderer.domElement);
    var cv = renderer.domElement;
    cv.setAttribute("aria-hidden", "true");
    var hdr = !!(renderer.capabilities.isWebGL2 &&
      (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float")));

    /* ----- Aufbau: Rahmen > Raster (links Bühne, rechts Tafeln) ----- */
    var rahmen = el("div", "flug-rahmen"), raster = el("div", "flug-raster");
    var links = el("div", "flug-links"), seite = el("div", "flug-seite");
    buehne.parentNode.insertBefore(rahmen, buehne);
    links.append(buehne); raster.append(links, seite); rahmen.append(raster);

    /* ----- Zustand -----
       phi = Rapidität (β = tanh φ). Handflug: GAS und BREMSE ändern φ mit
       1 g, im Zeitraffer ZEITRAFFER Bordjahre je Sekunde. Autopilot: Reise
       aus dem Rechenkern (Z.auto). bord/erde/weg zählen seit dem Start. */
    var Z = {
      phi: 0, schub: 0, bord: 0, erde: 0, weg: 0, auto: null, rueck: false, gedreht: 0,
      zoom: 1, fov: FOV_GRUND, gier: 0, nick: 0,
      aberr: true, doppler: true, linien: true, karte: true, folgen: true, staub: true,
      bel: 1, belZiel: 1, belKarte: 1, belKarteZiel: 1, flaeche: 0, flaecheKarte: 0,
      qual: dpr > 1.5 ? 0.75 : 1, sichtbar: true, neu: true, letzteMessung: -1e9,
      schule: 0, schuleLob: 0, staubOrt: [0.13, 0.31, 0.57],
      ort: [0, 0, 0], sicht: "erde"
    };
    if (buehne.clientWidth < 560) Z.karte = false;     // Handy: kein Platz, in „Darstellung“ einschaltbar
    var reisen = ZIELE.map(function (z) { return reise(z.d); });
    var ZEITRAFFER = reisen[2].tau / REISE_DAUER;      // Bordjahre je Sekunde (Zentrum der Milchstraße in 45 s)
    var PHI_MAX = 16;
    function richtung(z) {
      var l = z.l * Math.PI / 180, b = z.b * Math.PI / 180;
      return [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)];
    }
    /* Flugrichtung und zwei Richtungen quer dazu (rechts, oben) */
    var achse = richtung(ZIELE[2]), u0 = [0, 0, 1], r0 = [0, 1, 0], kursZiel = null;
    function richteAus() {
      achse = norm(achse);
      var u = summe(1, u0, -punkt(u0, achse), achse);
      if (punkt(u, u) < 1e-8) u = summe(1, [0, 0, 1], -achse[2], achse);
      u0 = norm(u); r0 = kreuz(achse, u0);
    }
    richteAus();

    /* ----- Vollbild-Viereck und Zielbilder ----- */
    var vollKamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    var vollSzene = new THREE.Scene();
    var viereck = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    viereck.frustumCulled = false;
    vollSzene.add(viereck);
    function zeichne(mat, ziel) {
      viereck.material = mat;
      renderer.setRenderTarget(ziel || null);
      renderer.render(vollSzene, vollKamera);
    }
    var typ = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    function neuesZiel() {
      return new THREE.WebGLRenderTarget(4, 4, { type: typ, depthBuffer: false, stencilBuffer: false,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    }
    var zielHdr = neuesZiel(), runter = [], hoch = [], STUFEN = 5;
    if (hdr) for (var s = 0; s < STUFEN; s++) { runter.push(neuesZiel()); if (s < STUFEN - 1) hoch.push(neuesZiel()); }
    var MESS_B = 64, MESS_H = 36, MESS_K = 32;
    var messZiel = new THREE.WebGLRenderTarget(MESS_B, MESS_H, { type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false });
    var messPuffer = new Uint8Array(MESS_B * MESS_H * 4);

    function v3() { return new THREE.Vector3(); }
    var planckTex = planckTabelle();
    var uniforms = {
      uAufl: { value: new THREE.Vector2(1, 1) },
      uA: { value: v3() }, uR0: { value: v3() }, uU0: { value: v3() },
      uFperp: { value: v3() }, uRperp: { value: v3() }, uUperp: { value: v3() },
      uFpar: { value: 1 }, uRpar: { value: 0 }, uUpar: { value: 0 },
      uTanH: { value: 0.7 }, uPix: { value: 0.001 }, uEps: { value: 1 }, uGamma: { value: 1 },
      uAberr: { value: 1 }, uDoppler: { value: 1 }, uBel: { value: 1 }, uLinien: { value: 1 },
      uMessen: { value: 0 }, uFisch: { value: 0 }, uDirekt: { value: hdr ? 0 : 1 }, uSigma: { value: 0.8 },
      uLinie90: { value: U.farbe("labor") }, uLinie: { value: U.farbe("text-schwach") },
      uGrund: { value: U.farbe("labor-flaeche") }, uPlanck: { value: planckTex }
    };
    var himmelMat = new THREE.ShaderMaterial({ uniforms: uniforms, vertexShader: VOLLBILD_VS, fragmentShader: HIMMEL_FS,
      depthTest: false, depthWrite: false });
    var runterMat = new THREE.ShaderMaterial({ uniforms: { tQuelle: { value: null }, uTexel: { value: new THREE.Vector2() }, uErste: { value: 0 } },
      vertexShader: VOLLBILD_VS, fragmentShader: RUNTER_FS, depthTest: false, depthWrite: false });
    var hochMat = new THREE.ShaderMaterial({ uniforms: { tKlein: { value: null }, tHier: { value: null }, uTexel: { value: new THREE.Vector2() } },
      vertexShader: VOLLBILD_VS, fragmentShader: HOCH_FS, depthTest: false, depthWrite: false });
    var endMat = new THREE.ShaderMaterial({ uniforms: { tHdr: { value: zielHdr.texture }, tBloom: { value: null },
      uBloom: { value: 0.09 }, uRoh: { value: hdr ? 0 : 1 } },
      vertexShader: VOLLBILD_VS, fragmentShader: ENDBILD_FS, depthTest: false, depthWrite: false });

    /* Staub: 2600 Körner im Einheitswürfel */
    var STAUB_N = 2600, staubGeo = new THREE.BufferGeometry();
    (function () {
      var zf = U.zufall(4711), pos = new Float32Array(STAUB_N * 3), hell = new Float32Array(STAUB_N);
      for (var i = 0; i < STAUB_N; i++) { pos[3 * i] = zf(); pos[3 * i + 1] = zf(); pos[3 * i + 2] = zf(); hell[i] = 0.35 + 0.65 * zf() * zf(); }
      staubGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      staubGeo.setAttribute("aHell", new THREE.BufferAttribute(hell, 1));
    })();
    var staubU = {
      uSchiff: { value: v3() }, uA: uniforms.uA, uFperp: uniforms.uFperp, uRperp: uniforms.uRperp, uUperp: uniforms.uUperp,
      uFpar: uniforms.uFpar, uRpar: uniforms.uRpar, uUpar: uniforms.uUpar, uTanH: uniforms.uTanH,
      uSeite: { value: 1 }, uD0: { value: 1 }, uEps: uniforms.uEps, uGamma: uniforms.uGamma,
      uAberr: uniforms.uAberr, uDoppler: uniforms.uDoppler, uPunkt: { value: 1 }, uStaerke: { value: 1 }, uPlanck: uniforms.uPlanck
    };
    var staubMat = new THREE.ShaderMaterial({ uniforms: staubU, vertexShader: STAUB_VS, fragmentShader: STAUB_FS,
      depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending });
    var staub = new THREE.Points(staubGeo, staubMat);
    staub.frustumCulled = false;
    var staubSzene = new THREE.Scene();
    staubSzene.add(staub);

    /* ----- Im Bild: Anzeige oben, Flugschule, Schilder, Karte, Cockpit ----- */
    var hud = el("div", "flug-hud");
    var hudKopf = el("p", "flug-hud-kopf"), hudZeile = el("p", "flug-hud-zeile");
    hud.append(hudKopf, hudZeile);
    var schule = el("div", "flug-schule");
    var schuleKopf = el("p", "flug-schule-kopf"), schuleTitel = el("p", "flug-schule-titel"), schuleText = el("p", "flug-schule-text");
    var schuleZu = el("button", "flug-schule-zu", "Flugschule beenden");
    schuleZu.type = "button";
    schule.append(schuleKopf, schuleTitel, schuleText, schuleZu);
    schule.setAttribute("aria-live", "polite");
    var markeVorn = el("div", "flug-marke flug-marke-vorn");
    markeVorn.append(el("i"));
    var markeRing = el("div", "flug-marke flug-marke-ring");
    var markeRingText = el("span", "");
    markeRing.append(markeRingText);
    var zielMarken = ZIELE.map(function (z) {
      var m = el("div", "flug-marke flug-marke-ziel");
      m.append(el("i"), el("span", "", z.kurz));
      return m;
    });
    var meldung = el("p", "flug-meldung", "Hier ist es dunkel: Das Licht der Sterne hinter dir ist ins Infrarot verschoben, das sieht kein Auge.");
    meldung.hidden = true;
    var karte = el("div", "flug-karte");
    karte.append(el("span", "flug-karte-titel", "Ganzer Himmel"), el("span", "flug-karte-vorn", "vorn"), el("span", "flug-karte-hinten", "Rand: hinten"));
    var ecken = el("div", "flug-ecken");
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.vollbild + "</svg>";
    ecken.append(vollEcke);

    /* Cockpit: Fensterstreben und Instrumentenbrett */
    var fenster = el("div", "flug-fenster");
    fenster.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L16 100 M100 0 L84 100"/></svg>';
    var brett = el("div", "flug-brett");
    /* Tacho: Skala in „Neunen“ (0, 90 %, 99 % …), Zeiger von −120° bis +120° */
    var tacho = el("div", "flug-tacho");
    (function () {
      var svg = '<svg viewBox="-60 -60 120 96" aria-hidden="true"><path class="flug-tacho-bahn" d="' + bogen(-120, 120, 50) + '"/>';
      svg += '<path class="flug-tacho-stand" d=""/>';
      [["0", 0], ["90", 1], ["99", 2], ["99,9", 3], ["", 4], ["", 5], ["", 6], ["c", 7]].forEach(function (m) {
        var w = (-120 + 240 * m[1] / N_MAX) * Math.PI / 180, sx = Math.sin(w), cy = -Math.cos(w);
        svg += '<path class="flug-tacho-strich" d="M' + (46 * sx).toFixed(1) + " " + (46 * cy).toFixed(1) + " L" + (54 * sx).toFixed(1) + " " + (54 * cy).toFixed(1) + '"/>';
        if (m[0]) svg += '<text x="' + (36 * sx).toFixed(1) + '" y="' + (36 * cy + 3).toFixed(1) + '">' + m[0] + "</text>";
      });
      svg += '<path class="flug-tacho-zeiger" d="M0 6 L0 -44"/><circle r="3.2"/></svg>';
      tacho.innerHTML = svg;
    })();
    function bogen(a, b, r) {
      var wa = a * Math.PI / 180, wb = b * Math.PI / 180;
      return "M" + (r * Math.sin(wa)).toFixed(2) + " " + (-r * Math.cos(wa)).toFixed(2) + " A" + r + " " + r + " 0 " + (b - a > 180 ? 1 : 0) + " 1 " +
        (r * Math.sin(wb)).toFixed(2) + " " + (-r * Math.cos(wb)).toFixed(2);
    }
    var tachoStand = tacho.querySelector(".flug-tacho-stand"), tachoZeiger = tacho.querySelector(".flug-tacho-zeiger");
    var mitte = el("div", "flug-anzeige");
    var aTempo = el("p", "flug-tempo"), aUnter = el("p", "flug-tempo-unter", "der Lichtgeschwindigkeit");
    var uhren = el("dl", "flug-uhren");
    function uhr(name) { var w = el("div"), dd = el("dd"); w.append(el("dt", null, name), dd); uhren.append(w); return dd; }
    var aBord = uhr("Deine Uhr"), aErde = uhr("Uhr auf der Erde"), aWeg = uhr("Geflogen");
    /* Umschalter „Sicht Erde / Sicht Schiff“ (Nr. 31): Für wen gilt „jetzt“?
       Gerechnet wird in erduhrImSchiff() und erduhrGang(). */
    var sichtWahl = el("div", "flug-sicht"), aGang = el("p", "flug-gang");
    sichtWahl.setAttribute("role", "group");
    sichtWahl.setAttribute("aria-label", "Uhren vergleichen aus Sicht von");
    var sichtKnoepfe = [["erde", "Sicht Erde"], ["schiff", "Sicht Schiff"]].map(function (s) {
      var b = el("button", null, s[1]);
      b.type = "button"; b._sicht = s[0];
      b.addEventListener("click", function () { setzeSicht(s[0]); adresse(); });
      sichtWahl.append(b);
      return b;
    });
    function setzeSicht(s) {
      Z.sicht = s;
      sichtKnoepfe.forEach(function (b) { b.setAttribute("aria-pressed", b._sicht === s ? "true" : "false"); });
      aWeg.previousSibling.textContent = s === "schiff" ? "Bis zur Erde" : "Geflogen";
      neu();
    }
    mitte.append(aTempo, aUnter, sichtWahl, uhren, aGang);
    var hebel = el("div", "flug-hebel");
    function brettKnopf(text, taste, klasse) {
      var b = el("button", "flug-knopf " + klasse);
      b.type = "button";
      b.append(el("b", null, text), el("small", null, taste));
      return b;
    }
    var bGas = brettKnopf("GAS", "W", "flug-gas"), bBremse = brettKnopf("BREMSE", "S", "flug-bremse");
    var bRueck = brettKnopf("Rückblick", "R", "flug-rueck"), bPause = brettKnopf("Pause", "Leertaste", "flug-pause");
    bRueck.setAttribute("aria-pressed", "false");
    hebel.append(bGas, bBremse, bRueck, bPause);
    brett.append(tacho, mitte, hebel);
    var oben = el("div", "flug-oben");
    oben.append(hud, schule);
    buehne.append(fenster, oben, markeVorn, markeRing);
    zielMarken.forEach(function (m) { buehne.append(m); });
    buehne.append(meldung, karte, ecken, brett);

    /* ----- Tafeln rechts ----- */
    /* Jede Tafel ist einklappbar (Wunsch des Betreibers: nicht alles auf
       einmal zeigen). Der Titel ist ein Knopf, zurück kommt der Inhalt. */
    var tafelNr = 0;
    function tafel(titel, offen) {
      var t = el("section", "flug-tafel"), kopf = el("button", "flug-tafel-titel"), inhalt = el("div", "flug-tafel-inhalt");
      kopf.type = "button"; inhalt.id = "flug-tafel-" + (++tafelNr);
      kopf.setAttribute("aria-controls", inhalt.id);
      kopf.append(el("span", null, titel), el("i"));
      function setze(an) { inhalt.hidden = !an; kopf.setAttribute("aria-expanded", an ? "true" : "false"); t.classList.toggle("flug-tafel-zu", !an); }
      kopf.addEventListener("click", function () { setze(inhalt.hidden); neu(); });
      setze(!!offen);
      t.append(kopf, inhalt);
      seite.append(t);
      inhalt._oeffne = function () { setze(true); };
      return inhalt;
    }
    function wahlKnopf(text) {
      var b = el("button", "uni-wahl-knopf", text);
      b.type = "button"; b.setAttribute("aria-pressed", "false");
      return b;
    }
    /* Handy: Die Tafeln stehen unter dem Bild. Nach einer Wahl dort zurück zum Bild. */
    function zurBuehne() {
      var r = buehne.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.4) buehne.scrollIntoView({ block: "start", behavior: U.wenigBewegung ? "auto" : "smooth" });
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
    }
    /* Tafel 0: Blick von außen. Zwei gezeichnete Bilder (Canvas 2D), die
       dasselbe Licht zeigen: oben im System der Sterne, unten im Schiff.
       24 Lichtpunkte laufen aus gleichmäßig verteilten Richtungen auf einen
       Treffpunkt zu und kommen dort gleichzeitig mit dem Schiff an.
       Oben (von außen): Die Punkte liegen auf einem Kreis um den Treffpunkt,
       der mit c schrumpft; das Schiff ist noch β · Radius davor. Es hängt
       also hinter der Kreismitte, und das meiste Licht liegt vor seiner Nase.
       Unten (im Schiff): Das Schiff ruht in der Kreismitte, die Punkte
       stehen unter den exakten Winkeln θ′ (winkelImSchiff) und tragen ihre
       Doppler-Farbe. Das untere Bild ist genau das obere, vom Schiff aus in
       Flugrichtung um γ gestreckt: tan θ′ = sin θ / (γ (cos θ + β)). */
    var tAussen = tafel("Blick von außen: der Lichtkegel", true);
    tAussen.classList.add("flug-aussen");
    function aussenBild(titel) {
      var f = el("figure", "flug-aussen-bild"), c = document.createElement("canvas"), cap = el("figcaption");
      var kurz = el("p", "flug-aussen-kurz"), mehr = el("button", "flug-mehr", "Erklärung zeigen"), lang = el("p", "flug-aussen-lang");
      c.setAttribute("aria-hidden", "true");
      mehr.type = "button"; mehr.setAttribute("aria-expanded", "false"); lang.hidden = true;
      mehr.addEventListener("click", function () {
        lang.hidden = !lang.hidden;
        mehr.setAttribute("aria-expanded", lang.hidden ? "false" : "true");
        mehr.textContent = lang.hidden ? "Erklärung zeigen" : "Erklärung ausblenden";
      });
      cap.append(kurz, mehr, lang);
      f.append(el("p", "flug-aussen-titel", titel), c, cap);
      tAussen.append(f);
      return { cv: c, ctx: c.getContext("2d"), kurz: kurz, text: lang, b: 0, h: 0 };
    }
    var bildA = aussenBild("Von außen gesehen");
    var bildB = aussenBild("Im Schiff gesehen");
    var aussenLegende = el("ul", "flug-aussen-legende");
    [["flug-punkt-vorn", "Licht aus der vorderen Himmelshälfte"], ["flug-punkt-hinten", "Licht aus der hinteren Himmelshälfte"],
     ["flug-punkt-leer", "für das Auge unsichtbar (unteres Bild)"]].forEach(function (z) {
      var li = el("li"); li.append(el("i", z[0]), el("span", null, z[1])); aussenLegende.append(li);
    });
    var aussenWahl = el("div", "flug-vorwahl flug-aussen-wahl");
    var aussenKnoepfe = VORWAHL.slice(0, 5).map(function (v) {
      var b = wahlKnopf(v.text);
      b.setAttribute("aria-label", v.n ? v.text + " der Lichtgeschwindigkeit" : "Stillstand");
      b.addEventListener("click", function () { setzeNeunen(v.n); adresse(); });
      aussenWahl.append(b);
      return b;
    });
    tAussen.append(aussenWahl, aussenLegende);
    var AUSSEN_N = 24, aussenStand = { eps: -1, aberr: null, doppler: null, auto: null, punkte: [], sichtbar: true, zeit: 0, letzte: 0, neu: true };
    function cssFarbe(name) { return getComputedStyle(rahmen).getPropertyValue(name).trim() || "#888"; }
    /* Winkel, Farbe und Sichtbarkeit der 24 Lichtpunkte für das Tempo p */
    function aussenRechne(p) {
      aussenStand.punkte = [];
      for (var i = 0; i < AUSSEN_N; i++) {
        var th = -Math.PI + 2 * Math.PI * (i + 1) / AUSSEN_N;                 // θ im System der Sterne, 0 = vorn
        var echt = winkelImSchiff(th, p.eps);                                 // θ′ im Schiff
        var D = Z.doppler ? doppler(p.eps, Math.abs(echt)) : 1;
        var hell = sicht(6000 * D) / sicht(6000) / (D * D);                   // sichtbares Licht gegenüber dem ruhenden Stern
        var c = planckRgb(Math.max(900, Math.min(2e5, 6000 * D)));
        var seite = Math.abs(Math.cos(th)) <= 1e-9;
        aussenStand.punkte.push({
          th: th, ths: Z.aberr ? echt : th, vorn: seite || Math.cos(th) > 0, seite: seite,
          sichtbar: D >= 0.42 && hell >= 0.03,
          farbe: "rgb(" + c.map(function (x) { return Math.round(255 * Math.pow(x, 0.45)); }).join(",") + ")",
          radius: 2.4 + 0.9 * Math.max(0, Math.min(3, Math.log10(Math.max(hell, 1e-9)) + 1.5))
        });
      }
    }
    function aussenGroesse(B) {
      var b = Math.max(1, B.cv.clientWidth), h = Math.max(1, B.cv.clientHeight);
      if (b !== B.b || h !== B.h) { B.b = b; B.h = h; B.cv.width = Math.round(b * dpr); B.cv.height = Math.round(h * dpr); }
      B.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      B.ctx.clearRect(0, 0, b, h);
    }
    function schiffZeichnen(ctx, x, y, farbe) {
      ctx.fillStyle = farbe;
      ctx.beginPath(); ctx.moveTo(x + 9, y); ctx.lineTo(x - 7, y - 5.5); ctx.lineTo(x - 3.5, y); ctx.lineTo(x - 7, y + 5.5); ctx.closePath(); ctx.fill();
    }
    function schrift(ctx, farbe, fett) { ctx.font = (fett ? "600 " : "500 ") + "11px Inter, system-ui, sans-serif"; ctx.fillStyle = farbe; }
    function kurzWinkel(w) { return winkelText(w).replace("Bogenminuten", "′").replace("Bogensekunden", "″"); }
    function tempoKurz(p) { var t = tempoText(p.eps); return / km\/s$/.test(t) ? t : t + " von c"; }
    /* s = 0 … 1: Anteil des Wegs, den das Licht schon gelaufen ist */
    function aussenZeichne(p, s) {
      var text = cssFarbe("--uni-text"), schwach = cssFarbe("--uni-text-schwach"), labor = cssFarbe("--uni-labor");
      var steht = p.eps >= 1, beta = steht ? 0 : p.beta, P = aussenStand.punkte, i, q;
      var rest = Math.max(0, 1 - s);

      /* ----- oben: von außen ----- */
      aussenGroesse(bildA);
      var ctx = bildA.ctx, b = bildA.b, h = bildA.h, R = Math.min(h * 0.42, b * 0.4), mx = b / 2, my = h / 2 + 6, r = R * rest;
      /* Lichtwege: gerade Linien zum Treffpunkt */
      ctx.lineWidth = 1;
      for (i = 0; i < P.length; i++) {
        q = P[i];
        ctx.globalAlpha = 0.16; ctx.strokeStyle = q.vorn ? labor : text;
        ctx.beginPath(); ctx.moveTo(mx + R * Math.cos(q.th), my - R * Math.sin(q.th)); ctx.lineTo(mx, my); ctx.stroke();
      }
      ctx.globalAlpha = 0.35; ctx.strokeStyle = text; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.arc(mx, my, Math.max(0.5, r), 0, 2 * Math.PI); ctx.stroke();
      ctx.setLineDash([]);
      /* Weg des Schiffs; das Schiff ist noch β · r vor dem Treffpunkt */
      var sx = mx - beta * r;
      ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.moveTo(mx - beta * R, my); ctx.lineTo(sx, my); ctx.stroke();
      /* Kegel von außen: vom Schiff zu den beiden Lichtpunkten, die genau von der Seite kommen */
      if (rest > 0.03) {
        ctx.globalAlpha = 0.13; ctx.fillStyle = labor;
        ctx.beginPath(); ctx.moveTo(sx, my); ctx.lineTo(mx, my - r); ctx.arc(mx, my, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.9; ctx.strokeStyle = labor; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(mx, my - r); ctx.lineTo(sx, my); ctx.lineTo(mx, my + r); ctx.stroke();
        ctx.lineWidth = 1;
      }
      ctx.globalAlpha = 1;
      for (i = 0; i < P.length; i++) {
        q = P[i];
        ctx.fillStyle = q.vorn ? labor : schwach;
        ctx.beginPath(); ctx.arc(mx + r * Math.cos(q.th), my - r * Math.sin(q.th), q.seite ? 4.2 : 3.2, 0, 2 * Math.PI); ctx.fill();
      }
      schiffZeichnen(ctx, sx, my, text);
      schrift(ctx, schwach, false);
      ctx.textAlign = "left"; ctx.fillText("Flugrichtung →", 8, 15);
      ctx.textAlign = "right"; ctx.fillText(steht ? "Schiff steht" : "Schiff: " + tempoKurz(p), b - 8, 15);

      /* ----- unten: im Schiff ----- */
      aussenGroesse(bildB);
      ctx = bildB.ctx; b = bildB.b; h = bildB.h; R = Math.min(h * 0.42, b * 0.4); mx = b / 2; my = h / 2 + 6; r = R * rest;
      var kegel = Z.aberr ? p.kegel : Math.PI / 2, rk = R * 1.1;
      /* der Kegel, in dem die vordere Himmelshälfte steckt */
      ctx.globalAlpha = 0.13; ctx.fillStyle = labor;
      ctx.beginPath(); ctx.moveTo(mx, my); ctx.arc(mx, my, rk, -kegel, kegel); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.9; ctx.strokeStyle = labor; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(mx + rk * Math.cos(kegel), my - rk * Math.sin(kegel)); ctx.lineTo(mx, my);
      ctx.lineTo(mx + rk * Math.cos(kegel), my + rk * Math.sin(kegel)); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.35; ctx.strokeStyle = text; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.arc(mx, my, Math.max(0.5, r), 0, 2 * Math.PI); ctx.stroke();
      ctx.setLineDash([]);
      for (i = 0; i < P.length; i++) {
        q = P[i];
        ctx.globalAlpha = 0.16; ctx.strokeStyle = q.vorn ? labor : text;
        ctx.beginPath(); ctx.moveTo(mx + R * Math.cos(q.ths), my - R * Math.sin(q.ths)); ctx.lineTo(mx, my); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (i = 0; i < P.length; i++) {
        q = P[i];
        ctx.beginPath(); ctx.arc(mx + r * Math.cos(q.ths), my - r * Math.sin(q.ths), q.sichtbar ? q.radius : 3, 0, 2 * Math.PI);
        if (q.sichtbar) { ctx.fillStyle = q.farbe; ctx.fill(); }
        else { ctx.strokeStyle = schwach; ctx.globalAlpha = 0.8; ctx.stroke(); ctx.globalAlpha = 1; }
      }
      schiffZeichnen(ctx, mx, my, text);
      schrift(ctx, schwach, false);
      ctx.textAlign = "left"; ctx.fillText("vorn →", 8, 15);
      if (!steht) {
        schrift(ctx, labor, true);
        ctx.textAlign = "right";
        ctx.fillText("Kegel: " + kurzWinkel(kegel) + " um die Flugrichtung", b - 8, 15);
      }
    }
    function aussenTexte(p) {
      var steht = p.eps >= 1, unsichtbar = aussenStand.punkte.filter(function (q) { return !q.sichtbar; }).length;
      setze(bildA.kurz, steht ? "Das Schiff steht. Licht kommt gleichmäßig von allen Seiten."
        : "Das Schiff hängt hinter der Mitte des Lichtkreises. Das meiste Licht liegt vor ihm.");
      setze(bildB.kurz, steht ? "Im Schiff sieht es genauso aus."
        : !Z.aberr ? "Verschiebung der Richtungen ist ausgeschaltet."
        : "Die vordere Himmelshälfte steckt in einem Kegel von " + winkelText(p.kegel) + ".");
      setze(bildA.text, steht
        ? "Das Schiff steht. Das Licht der Sterne läuft aus allen Richtungen gleichmäßig auf es zu. Jeder Punkt ist ein Lichtblitz, alle kommen gleichzeitig an. Gib Gas und sieh zu, was sich ändert."
        : "Das Schiff fliegt mit " + tempoKurz(p) + " nach rechts. Dem Licht von vorn fliegt es entgegen, dem Licht von hinten läuft es davon. Darum hängt es hinter der Mitte des Lichtkreises, der sich um den Treffpunkt zusammenzieht" +
          (p.beta > 0.9 ? ", fast schon an seinem hinteren Rand" : "") + ". Vom Schiff aus liegt das meiste Licht vor der Nase (getönter Keil).");
      var b = steht ? "Auch im Schiff kommt das Licht gleichmäßig aus allen Richtungen, in der Farbe der Sterne."
        : !Z.aberr ? "Die Verschiebung der Richtungen ist ausgeschaltet (Tafel „Darstellung“). Das Licht kommt aus denselben Richtungen wie von außen gesehen."
        : "Dasselbe Licht, wie du es im Schiff siehst. Alles aus der vorderen Himmelshälfte kommt aus einem Kegel von " + winkelText(p.kegel) +
          " um die Flugrichtung. Sein Rand ist der helle Kreis im Cockpit." +
          (p.gamma > 1.15 ? " Der Kegel ist enger als im oberen Bild, weil im Schiff andere Maßstäbe gelten: Von dort aus ist das obere Bild in Flugrichtung " + gross(p.gamma) + "-fach gestreckt." : "");
      if (!steht && Z.doppler) b += " Von vorn kommt das Licht mit der " + gross(p.dVorn) + "-fachen Frequenz an (blauer), von hinten ist die Frequenz durch " + gross(p.dVorn) + " geteilt (röter)." +
        (unsichtbar ? " " + unsichtbar + " der " + AUSSEN_N + " Lichtpunkte sieht kein Auge mehr (leere Ringe)." : "");
      setze(bildB.text, b);
      aussenKnoepfe.forEach(function (k, i) { k.setAttribute("aria-pressed", !Z.auto && Math.abs(VORWAHL[i].n - neunenAus(Z.phi)) < 0.005 ? "true" : "false"); });
    }
    /* eigene Schleife: läuft, solange die Tafel zu sehen ist (auf dem Handy
       steht sie unter dem Bild), etwa 30 Bilder je Sekunde. Ein Durchlauf:
       3,6 s Flug des Lichts, dann 0,9 s Halt am Treffpunkt. */
    function aussenBildLauf(t) {
      requestAnimationFrame(aussenBildLauf);
      if (!aussenStand.sichtbar || document.hidden) { aussenStand.letzte = t; return; }
      var p = ausEps(eps());
      if (p.eps !== aussenStand.eps || Z.aberr !== aussenStand.aberr || Z.doppler !== aussenStand.doppler || !!Z.auto !== aussenStand.auto) {
        aussenStand.eps = p.eps; aussenStand.aberr = Z.aberr; aussenStand.doppler = Z.doppler; aussenStand.auto = !!Z.auto;
        aussenRechne(p); aussenTexte(p); aussenStand.neu = true;
      }
      if (U.wenigBewegung) {
        if (aussenStand.neu || bildA.cv.clientWidth !== bildA.b) { aussenStand.neu = false; aussenZeichne(p, 0.4); }
        return;
      }
      if (t - aussenStand.letzte < 30) return;
      aussenStand.zeit += Math.min(0.1, (t - aussenStand.letzte) / 1000); aussenStand.letzte = t;
      aussenZeichne(p, Math.min(1, (aussenStand.zeit % 4.5) / 3.6));
    }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { aussenStand.sichtbar = e[0].isIntersecting; }).observe(tAussen);

    /* Tafel 1: So fliegst du */
    var tHilfe = tafel("So fliegst du");
    var hilfe = el("ul", "flug-tasten");
    [["GAS halten", "W oder ↑", "schneller, mit 1 g im Zeitraffer"], ["BREMSE halten", "S oder ↓", "langsamer"],
     ["Bild ziehen", "A, D, Q, E", "die Nase des Schiffs drehen"], ["Rückblick", "R", "nach hinten sehen"],
     [nurFinger ? "Zwei Finger" : "Mausrad", "+ und −", "zoomen"]].forEach(function (z) {
      var li = el("li");
      li.append(el("b", null, z[0]), el("kbd", null, z[1]), el("span", null, z[2]));
      hilfe.append(li);
    });
    var bSchule = wahlKnopf("Flugschule von vorn");
    bSchule.classList.add("flug-breit");
    tHilfe.append(hilfe, bSchule);

    /* Tafel 2: Autopilot */
    var tAuto = tafel("Autopilot: Reise mit 1 g", true);
    var zielWahl = el("div", "flug-ziele");
    var zielKnoepfe = ZIELE.map(function (z, i) {
      var b = wahlKnopf(z.name);
      b.addEventListener("click", function () { starteReise(i, 0, true); adresse(); zurBuehne(); });
      zielWahl.append(b);
      return b;
    });
    var autoText = el("p", "flug-notiz", "Wähl ein Ziel. Das Schiff beschleunigt die halbe Strecke mit 1 g und bremst dann.");
    var autoBalken = el("div", "flug-balken"), autoStand = el("i");
    autoBalken.append(autoStand);
    var bAbbruch = wahlKnopf("Autopilot aus, selbst fliegen");
    bAbbruch.classList.add("flug-breit");
    tAuto.append(zielWahl, autoText, autoBalken, bAbbruch);

    /* Tafel 3: Tempo direkt einstellen */
    var tTempo = tafel("Tempo direkt einstellen");
    var rTempo = el("input");
    rTempo.type = "range"; rTempo.min = "0"; rTempo.max = String(N_MAX); rTempo.step = "0.01"; rTempo.value = "0";
    rTempo.className = "flug-regler-eingabe";
    rTempo.setAttribute("aria-label", "Geschwindigkeit: links Stillstand, rechts 99,99999 Prozent der Lichtgeschwindigkeit");
    var vorwahl = el("div", "flug-vorwahl");
    var vorwahlKnoepfe = VORWAHL.map(function (v) {
      var b = wahlKnopf(v.text);
      b.addEventListener("click", function () { setzeNeunen(v.n); adresse(); });
      vorwahl.append(b);
      return b;
    });
    tTempo.append(rTempo, vorwahl);

    /* Tafel 4: Messwerte */
    var tWerte = tafel("Messwerte");
    var werte = el("dl", "flug-werte");
    function wert(name) {
      var w = el("div"), dd = el("dd");
      w.append(el("dt", null, name), dd);
      werte.append(w);
      dd._zeile = w;
      return dd;
    }
    var wRest = wert("Noch vor dir"), wTempo = wert("Geschwindigkeit"), wGamma = wert("Zeitdehnung"), wKegel = wert("Vordere Himmelshälfte");
    var wVorn = wert("Sternlicht von vorn"), wHinten = wert("Sternlicht von hinten"), wCmb = wert("Urknall-Nachglühen vorn");
    var wZoom = wert("Vergrößerung"), wBlende = wert("Kamera");
    tWerte.append(werte);

    /* Tafel 5: Darstellung */
    var tDar = tafel("Darstellung");
    function schalter(text, schluessel) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      b.addEventListener("click", function () { Z[schluessel] = !Z[schluessel]; zeigeSchalter(); neu(); });
      b._schluessel = schluessel;
      tDar.append(b);
      return b;
    }
    var schalterListe = [
      schalter("Richtungen verschieben (Aberration)", "aberr"),
      schalter("Farbe und Helligkeit verschieben (Doppler)", "doppler"),
      schalter("Staubkörner, an denen du vorbeifliegst", "staub"),
      schalter("Hilfskreise und Ziele", "linien"),
      schalter("Karte des ganzen Himmels", "karte"),
      schalter("Zoom folgt dem Lichtkegel", "folgen")
    ];
    function zeigeSchalter() {
      schalterListe.forEach(function (b) { b.setAttribute("aria-pressed", Z[b._schluessel] ? "true" : "false"); });
      karte.hidden = !Z.karte;
    }

    /* ----- Physik des Augenblicks ----- */
    function eps() { return Z.phi <= 0 ? 1 : 2 / (Math.exp(2 * Z.phi) + 1); }
    function neunenAus(phi) { return phi <= 0 ? 0 : -Math.log10(2 / (Math.exp(2 * phi) + 1)); }
    function phiAus(n) { return n <= 0 ? 0 : 0.5 * Math.log(2 * Math.pow(10, n) - 1); }   // β = 1 − 10^(−n)
    /* Blickrichtung und Bildebene, getrennt in längs und quer zur Flugrichtung */
    function kamera() {
      var cg = Math.cos(Z.gier), sg = Math.sin(Z.gier), cn = Math.cos(Z.nick), sn = Math.sin(Z.nick);
      return {
        fPar: cn * cg, fQuer: summe(cn * sg, r0, sn, u0),
        rPar: -sg, rQuer: summe(cg, r0),
        uPar: -cg * sn, uQuer: summe(cn, u0, -sg * sn, r0),
        mitte: Math.atan2(Math.sqrt(cn * cn * sg * sg + sn * sn), cn * cg)
      };
    }
    function fovZiel(p, kam) {
      var grund = Math.min(FOV_GRUND * (breite < hoehe ? 1.15 : 1), 1.9);
      if (Z.folgen && Z.aberr && kam.mitte < 1.0) grund = Math.min(grund, 6 * p.kegel);
      return Math.max(1e-12, Math.min(1.92, grund / Z.zoom));
    }

    /* ----- Fliegen ----- */
    function neu() { Z.neu = true; }
    function setzeNeunen(n) {
      beendeAuto();
      Z.phi = phiAus(Math.max(0, Math.min(N_MAX, n)));
      neu();
    }
    function nullen() { Z.bord = 0; Z.erde = 0; Z.weg = 0; Z.ort = [0, 0, 0]; }
    /* ----- Sicht des Schiffs (Nr. 31) -----
       Z.ort = Ort des Schiffs von der Erde aus (Lichtjahre), Z.erde = Erdzeit.
       „Jetzt“ gilt im Schiff für andere Ereignisse als auf der Erde
       (Relativität der Gleichzeitigkeit). Aus der Lorentz-Transformation
       folgt für die Erduhr, die im Schiff gleichzeitig ist:
         T = t − β·x   (t in Jahren, x = Ort längs der Flugrichtung in Lj)
       Je Bordjahr läuft sie um dT/dτ = 1/γ − a·x/γ² weiter: beim Gleiten
       (a = 0) langsamer, beim Bremsen (a < 0) in der Ferne viel schneller. */
    function laengs() { return punkt(Z.ort, achse); }
    function erduhrImSchiff() { var x = laengs(); return Math.max(0, Z.erde - x + eps() * x); }
    function erdeImSchiff(gamma) {       // Abstand zur Erde, längs um γ verkürzt
      var x = laengs(), quer2 = Math.max(0, punkt(Z.ort, Z.ort) - x * x);
      return Math.sqrt(x * x / (gamma * gamma) + quer2);
    }
    function schubJetzt() {
      if (Z.auto) return Z.auto.da || kursZiel ? 0 : Z.auto.bremst ? -1 : 1;
      if (Z.schub > 0 && Z.phi >= PHI_MAX || Z.schub < 0 && Z.phi <= 0) return 0;
      return Z.schub;
    }
    function erduhrGang(gamma) { return (1 - A_G * schubJetzt() * laengs() / gamma) / gamma; }
    function gangText(gamma) {
      if (Z.sicht === "erde") return gamma < 1.0005 ? "Beide Uhren gehen gleich schnell." : "Von der Erde aus gesehen läuft deine Uhr " + gross(gamma) + "-mal langsamer.";
      var g = erduhrGang(gamma);
      if (Math.abs(g - 1) < 0.0005) return "Beide Uhren gehen gleich schnell.";
      if (g < 0) return "Für dich läuft die Erduhr gerade rückwärts, weil sich dein „Jetzt“ verschiebt.";
      return "Für dich läuft die Erduhr " + (g > 1 ? "gerade " + gross(g) + "-mal schneller." : g < 1e-12 ? "gerade fast gar nicht." : gross(1 / g) + "-mal langsamer.");
    }
    function beendeAuto() {
      if (!Z.auto) return;
      Z.auto = null; kursZiel = null;
      rahmen.removeAttribute("data-auto");
      zielKnoepfe.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      neu();
    }
    /* Autopilot: Nase zum Ziel drehen, dann die Reise aus dem Rechenkern */
    function starteReise(i, anteil, laeuft) {
      Z.auto = { i: i, tau: anteil * reisen[i].tau, laeuft: laeuft, da: false };
      Z.phi = 0; Z.schub = 0; Z.rueck = false; Z.gier = 0; Z.zoom = 1; nullen();
      bRueck.setAttribute("aria-pressed", "false");
      kursZiel = richtung(ZIELE[i]);
      if (anteil > 0 || U.wenigBewegung) { achse = kursZiel; kursZiel = null; richteAus(); }
      rahmen.setAttribute("data-auto", "an");
      zielKnoepfe.forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      folgeReise();
      neu();
    }
    function folgeReise() {
      var a = Z.auto, r = reisen[a.i], j = r.bei(a.tau);
      Z.phi = j.phi; Z.bord = a.tau; Z.erde = j.erdzeit; Z.weg = j.weg;
      Z.ort = summe(j.weg, achse);
      a.bremst = j.bremst; a.da = a.tau >= r.tau * (1 - 1e-9);
      if (a.da) { a.laeuft = false; Z.phi = 0; }
    }
    /* ein Zeitschritt: dS = echte Sekunden */
    function fliege(dS) {
      var dTau = ZEITRAFFER * dS, vorher = Z.phi, wegVorher = Z.weg;
      if (kursZiel) {
        /* Nase zum Ziel drehen (gleichmäßig, etwa 1,5 s für 90°) */
        var c = Math.max(-1, Math.min(1, punkt(achse, kursZiel))), w = Math.acos(c), schritt = 1.1 * dS;
        if (w <= schritt) { achse = kursZiel; kursZiel = null; }
        else achse = summe(Math.sin(w - schritt) / Math.sin(w), achse, Math.sin(schritt) / Math.sin(w), kursZiel);
        richteAus();
        return true;
      }
      if (Z.auto) {
        if (!Z.auto.laeuft) return false;
        Z.auto.tau = Math.min(reisen[Z.auto.i].tau, Z.auto.tau + dTau);
        folgeReise();
        if (Z.auto.da) adresse();
        return true;
      }
      if (Z.schub === 0 && Z.phi <= 0) return false;
      if (Z.schub !== 0) {
        Z.phi = Math.max(0, Math.min(PHI_MAX, Z.phi + Z.schub * A_G * dTau));
        /* gleichmäßig beschleunigt: Weg und Erdzeit exakt (Hyperbelbewegung) */
        Z.weg += Math.abs(Math.cosh(Z.phi) - Math.cosh(vorher)) / A_G;
        Z.erde += Math.abs(Math.sinh(Z.phi) - Math.sinh(vorher)) / A_G;
        var rest = dTau - Math.abs(Z.phi - vorher) / A_G;     // am Anschlag (Stillstand oder Höchsttempo)
        if (rest > 0 && Z.phi > 0) { Z.weg += Math.sinh(Z.phi) * rest; Z.erde += Math.cosh(Z.phi) * rest; }
      } else {
        Z.weg += Math.sinh(Z.phi) * dTau; Z.erde += Math.cosh(Z.phi) * dTau;
      }
      if (Z.phi > 0 || Z.schub > 0) Z.bord += dTau;
      Z.ort = summe(1, Z.ort, Z.weg - wegVorher, achse);
      return true;
    }
    function drehe(dx, dy) {
      if (Z.auto) return;
      if (Z.rueck) dx = -dx;
      achse = summe(1, achse, dx, r0, dy, u0);
      richteAus();
      Z.gedreht += (Math.abs(dx) + Math.abs(dy)) / (2 * Math.tan(Z.fov / 2));   // in Bildhöhen
      neu();
    }
    function setzeSchub(s) { if (s !== 0) beendeAuto(); Z.schub = s; bGas.classList.toggle("an", s > 0); bBremse.classList.toggle("an", s < 0); neu(); }
    function halte(knopf, s) {
      knopf.addEventListener("pointerdown", function (e) { e.preventDefault(); try { knopf.setPointerCapture(e.pointerId); } catch (f) {} setzeSchub(s); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) { knopf.addEventListener(t, function () { if (Z.schub === s) setzeSchub(0); }); });
      knopf.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      /* Tastatur: Leertaste/Eingabe auf dem Knopf gibt einen Stoß */
      knopf.addEventListener("click", function (e) { if (e.detail === 0) { beendeAuto(); Z.phi = Math.max(0, Math.min(PHI_MAX, Z.phi + s * 0.35)); neu(); } });
    }
    halte(bGas, 1); halte(bBremse, -1);
    function setzeRueck(an) {
      Z.rueck = an; Z.gier = an ? Math.PI : 0; Z.zoom = 1;
      bRueck.setAttribute("aria-pressed", an ? "true" : "false");
      neu();
    }
    bRueck.addEventListener("click", function () { setzeRueck(!Z.rueck); });
    bPause.addEventListener("click", function () {
      if (!Z.auto) return;
      if (Z.auto.da) { starteReise(Z.auto.i, 0, true); return; }
      Z.auto.laeuft = !Z.auto.laeuft; tAlt = performance.now(); neu();
    });
    bAbbruch.addEventListener("click", function () { beendeAuto(); adresse(); });
    rTempo.addEventListener("input", function () {
      var n = +rTempo.value;
      if (Math.abs(n - Math.round(n)) < 0.035) n = Math.round(n);   // rastet bei den ganzen Neunen leicht ein
      setzeNeunen(n);
    });
    rTempo.addEventListener("change", adresse);
    rTempo.addEventListener("pointerdown", function () { Z.zieht = true; });
    ["change", "pointerup", "pointercancel", "blur"].forEach(function (t) { rTempo.addEventListener(t, function () { Z.zieht = false; }); });
    function zoome(faktor) { Z.zoom = Math.max(0.6, Math.min(400, Z.zoom * faktor)); neu(); }

    /* Ziehen im Bild: steuern (der Himmel folgt dem Finger); zwei Finger: zoomen */
    var zeiger = {}, zweiAbstand = 0;
    cv.addEventListener("pointerdown", function (e) {
      zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { cv.setPointerCapture(e.pointerId); } catch (f) {}
      zweiAbstand = 0;
    });
    cv.addEventListener("pointermove", function (e) {
      var z = zeiger[e.pointerId];
      if (!z) return;
      var ids = Object.keys(zeiger);
      if (ids.length >= 2) {
        z.x = e.clientX; z.y = e.clientY;
        var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (zweiAbstand > 0 && d > 0) zoome(d / zweiAbstand);
        zweiAbstand = d;
        return;
      }
      var proPx = 2 * Math.tan(Z.fov / 2) / hoehe;
      drehe(-(e.clientX - z.x) * proPx, (e.clientY - z.y) * proPx);
      z.x = e.clientX; z.y = e.clientY;
    });
    function los(e) { delete zeiger[e.pointerId]; zweiAbstand = 0; }
    cv.addEventListener("pointerup", los);
    cv.addEventListener("pointercancel", los);
    cv.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoome(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    }, { passive: false });
    /* Tasten: gehalten = Schub oder Drehen */
    var tasten = {};
    function tastenSchub() {
      var s = (tasten.gas ? 1 : 0) - (tasten.bremse ? 1 : 0);
      if (s !== Z.schub) setzeSchub(s);
    }
    function tastenName(e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      return { w: "gas", ArrowUp: "gas", s: "bremse", ArrowDown: "bremse", a: "links", ArrowLeft: "links", d: "rechts", ArrowRight: "rechts", q: "hoch", e: "runter" }[k];
    }
    buehne.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var n = tastenName(e), k = e.key;
      if (n) { tasten[n] = true; tastenSchub(); neu(); }
      else if (k === "r" || k === "R") { if (!e.repeat) setzeRueck(!Z.rueck); }
      else if (k === "+" || k === "=") zoome(1.4);
      else if (k === "-") zoome(1 / 1.4);
      else if (k === " ") { if (!e.repeat) bPause.click(); }
      else if (k === "f" || k === "F") vollbild();
      else if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
      else return;
      e.preventDefault();
    });
    buehne.addEventListener("keyup", function (e) { var n = tastenName(e); if (n) { tasten[n] = false; tastenSchub(); } });
    buehne.addEventListener("blur", function () { tasten = {}; tastenSchub(); });

    /* ----- Flugschule ----- */
    function zeigeSchule() {
      var aus = Z.schule < 0 || Z.schule >= SCHULE.length;
      schule.hidden = aus;
      if (aus) return;
      var sch = SCHULE[Z.schule], lob = Z.schuleLob > 0;
      schule.classList.toggle("flug-schule-lob", lob);
      schuleKopf.textContent = "Flugschule · " + (Z.schule + 1) + " von " + SCHULE.length + (lob ? " · geschafft" : "");
      schuleTitel.textContent = sch.titel;
      schuleText.textContent = lob ? sch.lob : sch.text;
    }
    function pruefeSchule(p, dS) {
      if (Z.schule < 0 || Z.schule >= SCHULE.length) return;
      if (Z.schuleLob > 0) {
        Z.schuleLob -= dS;
        if (Z.schuleLob <= 0) { Z.schule++; Z.schuleLob = 0; Z.gedreht = 0; zeigeSchule(); }
        Z.neu = true;
        return;
      }
      var s = { beta: p.eps >= 1 ? 0 : p.beta, rueck: Z.rueck, gedreht: Z.gedreht, angekommen: !!(Z.auto && Z.auto.da) };
      /* Aufgabe 5 (Bremsen) zählt erst, wenn man vorher schnell war */
      if (Z.schule === 4 && s.beta > 0.3) Z.warSchnell = true;
      if (Z.schule === 4 && (!Z.warSchnell || Z.auto)) return;
      if (SCHULE[Z.schule].fertig(s)) { Z.schuleLob = Z.schule === SCHULE.length - 1 ? 12 : 7; Z.warSchnell = false; zeigeSchule(); }
    }
    schuleZu.addEventListener("click", function () { Z.schule = -1; zeigeSchule(); });
    bSchule.addEventListener("click", function () {
      beendeAuto(); Z.phi = 0; nullen(); setzeRueck(false); Z.schule = 0; Z.schuleLob = 0; Z.gedreht = 0; zeigeSchule(); adresse();
      zurBuehne();
    });

    /* ----- Vollbild: der ganze Rahmen ----- */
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
        var r = anfrage.call(rahmen);
        if (r && r.catch) r.catch(function () { ersatzVollbild(true); });
      } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      rahmen.classList.toggle("flug-voll", an);
      vollEcke.title = an ? "Vollbild beenden" : "Vollbild";
      vollEcke.setAttribute("aria-label", vollEcke.title);
      vollEcke.classList.toggle("an", an);
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
      neu();
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ----- Adresse: #n=2 (Zahl der Neunen), #n=2&kurs=andromeda,
       #reise=zentrum&p=0.5 (p = Anteil der Bordzeit); dazu &schule=aus,
       &blick=hinten, &zoom=3, &sicht=schiff. Alte Form #frei&ziel=…&n=… gilt weiter. ----- */
    function adresse() {
      if (!history.replaceState) return;
      var h = Z.auto ? "#reise=" + ZIELE[Z.auto.i].id + "&p=" + (Z.auto.tau / reisen[Z.auto.i].tau).toFixed(3)
        : "#n=" + neunenAus(Z.phi).toFixed(3);
      if (Z.sicht === "schiff") h += "&sicht=schiff";
      history.replaceState(null, "", h);
    }
    function liesAdresse() {
      var teile = (location.hash || "").slice(1).split("&"), reiseZiel = -1, kurs = -1, p = 0, n = 0, gesetzt = false;
      function zielNr(v) { var nr = -1; ZIELE.forEach(function (z, i) { if (z.id === v) nr = i; }); return nr; }
      teile.forEach(function (t) {
        var kv = t.split("="), k = kv[0], v = kv[1];
        if (k === "reise") { reiseZiel = v ? zielNr(v) : -2; gesetzt = true; }
        else if (k === "ziel" || k === "kurs") kurs = zielNr(v);
        else if (k === "n" && isFinite(+v)) { n = Math.max(0, Math.min(N_MAX, +v)); gesetzt = true; }
        else if (k === "v" && +v > 0 && +v < 100) { n = Math.min(N_MAX, -Math.log10(1 - v / 100)); gesetzt = true; }
        else if (k === "p" && isFinite(+v)) p = Math.max(0, Math.min(1, +v));
        else if (k === "blick" && v === "hinten") setzeRueck(true);
        else if (k === "zoom" && +v > 0) Z.zoom = Math.max(0.6, Math.min(400, +v));
        else if (k === "schule" && v === "aus") Z.schule = -1;
        else if (k === "sicht" && v === "schiff") setzeSicht("schiff");
      });
      if (reiseZiel === -2) reiseZiel = kurs >= 0 ? kurs : 2;
      if (kurs >= 0) { achse = richtung(ZIELE[kurs]); richteAus(); }
      if (reiseZiel >= 0) { starteReise(reiseZiel, p, false); Z.schule = -1; }
      else if (n > 0) { Z.phi = phiAus(n); Z.schule = -1; }
      else if (gesetzt && n === 0 && (location.hash || "").indexOf("frei") >= 0) Z.schule = -1;
    }

    /* ----- Größe ----- */
    var breite = 1, hoehe = 1, kartenOrt = null;
    function zielGroessen() {
      var bw = Math.max(2, Math.round(breite * dpr * Z.qual)), bh = Math.max(2, Math.round(hoehe * dpr * Z.qual));
      zielHdr.setSize(bw, bh);
      for (var i = 0; i < runter.length; i++) {
        bw = Math.max(2, Math.round(bw / 2)); bh = Math.max(2, Math.round(bh / 2));
        runter[i].setSize(bw, bh);
        if (i < hoch.length) hoch[i].setSize(bw, bh);
      }
    }
    function groesseAnpassen() {
      breite = Math.max(1, buehne.clientWidth); hoehe = Math.max(1, buehne.clientHeight);
      renderer.setSize(breite, hoehe);
      zielGroessen();
      kartenOrt = null;
      neu();
    }
    groesseAnpassen();
    if (window.ResizeObserver) { new ResizeObserver(groesseAnpassen).observe(buehne); new ResizeObserver(function () { kartenOrt = null; neu(); }).observe(brett); }
    else window.addEventListener("resize", groesseAnpassen);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { Z.sichtbar = e[0].isIntersecting; neu(); }).observe(buehne);

    /* ----- Zeichnen ----- */
    function setzeBlick(p, kam, tanH) {
      uniforms.uA.value.fromArray(achse); uniforms.uR0.value.fromArray(r0); uniforms.uU0.value.fromArray(u0);
      uniforms.uFperp.value.fromArray(kam.fQuer); uniforms.uRperp.value.fromArray(kam.rQuer); uniforms.uUperp.value.fromArray(kam.uQuer);
      uniforms.uFpar.value = kam.fPar; uniforms.uRpar.value = kam.rPar; uniforms.uUpar.value = kam.uPar;
      uniforms.uTanH.value = tanH;
      uniforms.uEps.value = p.eps; uniforms.uGamma.value = p.gamma;
      uniforms.uAberr.value = Z.aberr ? 1 : 0; uniforms.uDoppler.value = Z.doppler ? 1 : 0;
      uniforms.uLinien.value = Z.linien ? 1 : 0;
    }
    /* Messbild: mittlere Flächenhelligkeit der hellsten Stellen (log2-Mittel) */
    function messe(b, h, anteil, rund) {
      uniforms.uMessen.value = 1;
      messZiel.viewport.set(0, 0, b, h);
      zeichne(himmelMat, messZiel);
      uniforms.uMessen.value = 0;
      renderer.readRenderTargetPixels(messZiel, 0, 0, b, h, messPuffer);
      var lw = [];
      for (var y = 0; y < h; y++) for (var x = 0; x < b; x++) {
        if (rund && Math.hypot((x + 0.5) / b * 2 - 1, (y + 0.5) / h * 2 - 1) > 0.95) continue;
        lw.push(messPuffer[(y * b + x) * 4]);
      }
      lw.sort(function (a, c) { return c - a; });
      var n = Math.max(1, Math.round(lw.length * anteil)), su = 0;
      for (var i = 0; i < n; i++) su += lw[i];
      return Math.pow(2, su / n / 255 * 72 - 20);
    }
    /* Sternlicht S(D) = B(6000 K · D)/B(6000 K)/D²: größte Spitze im Bild */
    function sternSpitze(p, kam, tanH) {
      if (!Z.doppler) return 1;
      var halb = Math.atan(tanH * Math.sqrt(1 + breite * breite / (hoehe * hoehe)));
      var dHoch = doppler(p.eps, Math.max(0, kam.mitte - halb)), dTief = doppler(p.eps, Math.min(Math.PI, kam.mitte + halb));
      var D = Math.max(dTief, Math.min(dHoch, 3));
      return sicht(6000 * D) / sicht(6000) / (D * D);
    }
    var tAlt = performance.now(), bildZeit = 0, bildZahl = 0;
    function bild(t) {
      requestAnimationFrame(bild);
      var dtMs = Math.max(0, t - tAlt), dt = Math.min(0.05, dtMs / 1000), dS = Math.min(0.25, dtMs / 1000);
      tAlt = t;
      if (!Z.sichtbar || document.hidden) return;

      /* Steuern mit Tasten, dann ein Zeitschritt des Flugs */
      var dreh = Z.fov * 0.6 * dS;
      if (tasten.links || tasten.rechts || tasten.hoch || tasten.runter)
        drehe(((tasten.rechts ? 1 : 0) - (tasten.links ? 1 : 0)) * dreh, ((tasten.hoch ? 1 : 0) - (tasten.runter ? 1 : 0)) * dreh);
      if (fliege(dS)) Z.neu = true;
      var p = ausEps(eps()), kam = kamera();
      /* Staub zieht mit γβ vorbei (Weg je Bordzeit), fürs Auge gedeckelt */
      if (Z.phi > 0 && !(Z.auto && !Z.auto.laeuft)) {
        var tempo = 0.05 * Math.min(Math.sinh(Math.min(Z.phi, 5)), 7) * dS;
        Z.staubOrt = [Z.staubOrt[0] + achse[0] * tempo, Z.staubOrt[1] + achse[1] * tempo, Z.staubOrt[2] + achse[2] * tempo]
          .map(function (x) { return x - Math.floor(x); });
        if (Z.staub && !U.wenigBewegung) Z.neu = true;
      }
      pruefeSchule(p, dS);
      var ziel = fovZiel(p, kam);
      if (Math.abs(Math.log(ziel / Z.fov)) > 1e-4) {
        Z.fov = U.wenigBewegung ? ziel : Z.fov * Math.pow(ziel / Z.fov, Math.min(1, dt * 7));
        Z.neu = true;
      } else Z.fov = ziel;
      var belFehlt = Math.abs(Math.log(Z.belZiel / Z.bel)) > 0.01 || Math.abs(Math.log(Z.belKarteZiel / Z.belKarte)) > 0.01;
      if (!Z.neu && !belFehlt) return;
      Z.neu = false;

      /* Bildrate messen, Auflösung anpassen (nur solange durchgehend gezeichnet wird) */
      if (dtMs < 200) {
        bildZeit += dtMs; bildZahl++;
        if (bildZahl >= 40) {
          var mittel = bildZeit / bildZahl, alt = Z.qual;
          if (mittel > 30) Z.qual = Math.max(0.45, Z.qual * 0.85);
          else if (mittel < 18) Z.qual = Math.min(dpr > 1.5 ? 0.85 : 1, Z.qual * 1.1);
          if (Z.qual !== alt) zielGroessen();
          bildZeit = 0; bildZahl = 0;
        }
      }

      var tanH = Math.tan(Z.fov / 2);
      var pixH = 2 * tanH / zielHdr.height;                // Winkel je Bildpunkt (Bildmitte)
      setzeBlick(p, kam, tanH);
      uniforms.uAufl.value.set(zielHdr.width, zielHdr.height);
      uniforms.uPix.value = pixH;
      uniforms.uSigma.value = 0.8;
      uniforms.uFisch.value = 0;

      /* Karte des ganzen Himmels: Ort in Bildpunkten der Leinwand */
      if (Z.karte && !kartenOrt) {
        var kr = karte.getBoundingClientRect(), br = buehne.getBoundingClientRect();
        kartenOrt = { x: kr.left - br.left, y: br.bottom - kr.bottom, b: kr.width, h: kr.height };
      }
      var pixKarte = kartenOrt ? Math.PI / (0.5 * kartenOrt.h * dpr / 1.04) : 0.03;

      /* Belichtung: Sterne rechnerisch (ein Stern 4. Größe soll etwa 1
         erreichen), helle Flächen aus dem Messbild (höchstens alle 120 ms) */
      if (t - Z.letzteMessung > 120) {
        Z.letzteMessung = t;
        Z.flaeche = messe(MESS_B, MESS_H, 0.03, false);
        if (Z.karte) {
          uniforms.uFisch.value = 1; uniforms.uPix.value = pixKarte;
          Z.flaecheKarte = messe(MESS_K, MESS_K, 0.015, true);
          uniforms.uFisch.value = 0; uniforms.uPix.value = pixH;
        }
      }
      var gewinn = Math.pow(1e-3 / pixH, 2);
      var belStern = Math.min(1 / (gewinn * sternSpitze(p, kam, tanH)), 12 / gewinn);
      Z.belZiel = Math.min(belStern, 1.4 / Math.max(Z.flaeche, 1e-30));
      Z.belKarteZiel = 0.9 / Math.max(Z.flaecheKarte, 1e-30);
      var k = U.wenigBewegung ? 1 : Math.min(1, dt * 6);
      Z.bel *= Math.pow(Z.belZiel / Z.bel, k);
      Z.belKarte *= Math.pow(Z.belKarteZiel / Z.belKarte, k);
      uniforms.uBel.value = Z.bel;

      /* Himmel → Staub → HDR-Bild → Bloom → Bildschirm */
      renderer.setScissorTest(false);
      zeichne(himmelMat, zielHdr);
      if (Z.staub) {
        staubU.uSchiff.value.fromArray(Z.staubOrt);
        staubU.uSeite.value = zielHdr.width / zielHdr.height;
        staubU.uD0.value = p.dVorn;
        staubU.uPunkt.value = dpr * Z.qual * (breite < 560 ? 0.8 : 1);
        /* Staub verblasst, wenn die Kamera wegen der Hintergrundstrahlung stark abblendet */
        staubU.uStaerke.value = 0.5 * Math.min(1, Math.pow(Z.bel / belStern, 0.5) * 3);
        renderer.setRenderTarget(zielHdr);
        renderer.render(staubSzene, vollKamera);
      }
      if (hdr) {
        var quelle = zielHdr;
        for (var i = 0; i < runter.length; i++) {
          runterMat.uniforms.tQuelle.value = quelle.texture;
          runterMat.uniforms.uTexel.value.set(1 / quelle.width, 1 / quelle.height);
          runterMat.uniforms.uErste.value = i === 0 ? 1 : 0;
          zeichne(runterMat, runter[i]);
          quelle = runter[i];
        }
        var klein = runter[runter.length - 1];
        for (i = hoch.length - 1; i >= 0; i--) {
          hochMat.uniforms.tKlein.value = klein.texture;
          hochMat.uniforms.tHier.value = runter[i].texture;
          hochMat.uniforms.uTexel.value.set(0.5 / klein.width, 0.5 / klein.height);
          zeichne(hochMat, hoch[i]);
          klein = hoch[i];
        }
        endMat.uniforms.tBloom.value = hoch[0].texture;
      }
      renderer.setViewport(0, 0, breite, hoehe);
      zeichne(endMat, null);

      /* Karte des ganzen Himmels direkt in die Leinwand */
      if (Z.karte && kartenOrt) {
        uniforms.uFisch.value = 1; uniforms.uDirekt.value = 1;
        uniforms.uPix.value = pixKarte; uniforms.uSigma.value = 0.5;
        uniforms.uBel.value = Z.belKarte;
        uniforms.uAufl.value.set(kartenOrt.b * dpr, kartenOrt.h * dpr);
        renderer.setViewport(kartenOrt.x, kartenOrt.y, kartenOrt.b, kartenOrt.h);
        renderer.setScissor(kartenOrt.x, kartenOrt.y, kartenOrt.b, kartenOrt.h);
        renderer.setScissorTest(true);
        zeichne(himmelMat, null);
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, breite, hoehe);
        uniforms.uFisch.value = 0; uniforms.uDirekt.value = hdr ? 0 : 1;
      }
      zeigeMarken(p, kam, tanH);
      zeigeWerte(p, belStern);
    }

    /* ----- Schilder im Bild: Flugrichtung, der Kreis „vorher 90°“, die Ziele ----- */
    function aufsBild(par, quer, kam, tanH) {
      /* Richtung = par · Achse + quer (quer ⟂ Achse) → Bildpunkt oder null */
      var f = par * kam.fPar + punkt(quer, kam.fQuer);
      if (f <= 1e-9) return null;
      var x = (par * kam.rPar + punkt(quer, kam.rQuer)) / f / (tanH * breite / hoehe);
      var y = (par * kam.uPar + punkt(quer, kam.uQuer)) / f / tanH;
      if (Math.abs(x) > 0.97 || Math.abs(y) > 0.97) return null;
      return [(x * 0.5 + 0.5) * breite, (0.5 - y * 0.5) * hoehe];
    }
    function setzeMarke(m, ort) {
      if (!ort) { m.style.visibility = "hidden"; return; }
      m.style.visibility = "visible";
      /* Text links vom Punkt, wenn rechts der Platz fehlt und links mehr ist */
      if (m !== markeVorn) m.classList.toggle("flug-marke-links", ort[0] > breite - (m === markeRing ? (breite < 560 ? 300 : 400) : 110) && ort[0] > breite / 2);
      m.style.transform = "translate(" + ort[0].toFixed(1) + "px," + ort[1].toFixed(1) + "px)";
    }
    function zeigeMarken(p, kam, tanH) {
      setzeMarke(markeVorn, Z.linien ? aufsBild(1, [0, 0, 0], kam, tanH) : null);
      var ort = null;
      if (Z.linien && p.eps < 0.98) {
        var w = Z.aberr ? p.kegel : Math.PI / 2;
        var q = summe(0.8, kam.rQuer, 0.6, kam.uQuer), ql = Math.sqrt(punkt(q, q));
        if (ql > 1e-6) ort = aufsBild(Math.cos(w), summe(Math.sin(w) / ql, q), kam, tanH);
        markeRingText.textContent = !Z.aberr ? "90° zur Seite" :
          (breite < 560 ? "vorher 90°, jetzt " : "Rand des Lichtkegels: vorher 90° zur Seite, jetzt ") + winkelText(p.kegel).replace("Bogenminuten", "′").replace("Bogensekunden", "″");
      }
      setzeMarke(markeRing, ort);
      /* Ziele an ihrem Ort am Himmel, mit derselben Aberration wie die Sterne */
      var gezeigt = [];
      ZIELE.forEach(function (z, i) {
        var o = null;
        if (Z.linien && (!Z.auto || Z.auto.i === i)) {
          var n = richtung(z), c = punkt(n, achse), quer = summe(1, n, -c, achse), s = Math.sqrt(punkt(quer, quer));
          if (s > 1e-9) {
            var th = s / Math.max(1 + c, 1e-12) / (Z.aberr ? p.dVorn : 1);
            o = aufsBild((1 - th * th) / (1 + th * th), summe(2 * th / (1 + th * th) / s, quer), kam, tanH);
          } else if (c > 0) o = aufsBild(1, [0, 0, 0], kam, tanH);
        }
        /* Schilder, die aufeinanderliegen würden, bleiben weg */
        if (o && gezeigt.some(function (g) { return Math.abs(g[0] - o[0]) < 90 && Math.abs(g[1] - o[1]) < 22; })) o = null;
        if (o) gezeigt.push(o);
        setzeMarke(zielMarken[i], o);
      });
      var halb = Math.atan(tanH * Math.sqrt(1 + breite * breite / (hoehe * hoehe)));
      meldung.hidden = !(Z.doppler && doppler(p.eps, Math.max(0, kam.mitte - halb)) < 0.42);
    }

    /* ----- Zahlen und Sätze ----- */
    function setze(dd, text) { if (dd._text !== text) { dd._text = text; dd.textContent = text; } }
    /* ein Satz dazu, was man gerade sieht */
    function erklaerung(p) {
      var Tc = T_CMB * p.dVorn;
      if (p.eps >= 1) return "Das Schiff steht. So sieht der Himmel aus, wenn du bei der Sonne stehst.";
      if (Z.rueck) return p.dVorn > 2.4 ? "Blick nach hinten: Das Sternlicht ist ins Rote und Unsichtbare verschoben." : "Blick nach hinten: Die Sterne werden röter und dunkler.";
      if (p.beta < 0.2) return "Noch ändert sich am Himmel fast nichts.";
      if (p.beta < 0.8) return "Die Sterne rücken nach vorn zusammen und werden dort bläulich.";
      if (Tc < 700) return "Die vordere Himmelshälfte steckt im hellen Kreis. Vorn ist alles blau und dicht.";
      if (Tc < 3700) return "Das rote Glühen in der Mitte ist das Nachglühen des Urknalls.";
      return "Das Nachglühen des Urknalls überstrahlt jetzt jeden Stern.";
    }
    function zeigeWerte(p, belStern) {
      var tempo = tempoText(p.eps), ohneC = tempo === "0" || / km\/s$/.test(tempo), a = Z.auto;
      setze(aTempo, tempo === "0" ? "0 %" : tempo);
      setze(aUnter, ohneC && tempo !== "0" ? "noch weit unter 1 % der Lichtgeschwindigkeit" : "der Lichtgeschwindigkeit");
      setze(aBord, zeitText(Z.bord)); 
      var imSchiff = Z.sicht === "schiff";
      setze(aErde, zeitText(imSchiff ? erduhrImSchiff() : Z.erde));
      setze(aWeg, streckeText(imSchiff ? erdeImSchiff(p.gamma) : Z.weg));
      setze(aGang, gangText(p.gamma));
      var kopf = "Handflug";
      if (a) kopf = "Autopilot · " + ZIELE[a.i].name + " · " + (a.da ? "angekommen" : kursZiel ? "dreht zum Ziel" : !a.laeuft ? "Pause" : a.bremst ? "bremst" : "beschleunigt");
      else if (Z.schub > 0) kopf = "Handflug · Schub 1 g";
      else if (Z.schub < 0) kopf = "Handflug · Bremsschub 1 g";
      else if (Z.phi > 0) kopf = "Handflug · Triebwerk aus, das Schiff gleitet";
      setze(hudKopf, kopf);
      setze(hudZeile, erklaerung(p));
      /* Tacho: Zeiger und gefüllter Bogen */
      var anteil = Math.min(1, neunenAus(Z.phi) / N_MAX), grad = -120 + 240 * anteil;
      tachoZeiger.setAttribute("transform", "rotate(" + grad.toFixed(1) + ")");
      tachoStand.setAttribute("d", anteil > 0.004 ? bogen(-120, grad, 50) : "");
      /* Autopilot */
      bPause.hidden = !a;
      if (a) {
        var r = reisen[a.i];
        bPause.firstChild.textContent = a.da ? "Nochmal" : a.laeuft ? "Pause" : "Weiter";
        autoStand.style.width = (100 * a.tau / r.tau).toFixed(1) + "%";
        setze(autoText, a.da ? "Angekommen. An Bord sind " + zeitText(r.tau) + " vergangen, auf der Erde " + zeitText(r.t) + "."
          : ZIELE[a.i].text + " Die Reise dauert an Bord " + zeitText(r.tau) + ", auf der Erde " + zeitText(r.t) + ".");
        var rest = Math.max(0, r.d - Z.weg);
        setze(wRest, streckeText(rest) + (p.gamma > 1.05 ? ", für dich " + streckeText(rest / p.gamma) : ""));
      } else setze(autoText, "Wähl ein Ziel. Das Schiff beschleunigt die halbe Strecke mit 1 g und bremst dann.");
      wRest._zeile.hidden = !a;
      autoBalken.hidden = !a; bAbbruch.hidden = !a;
      if (!Z.zieht) rTempo.value = String(Math.min(N_MAX, neunenAus(Z.phi)));
      vorwahlKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", !a && Math.abs(VORWAHL[i].n - neunenAus(Z.phi)) < 0.005 ? "true" : "false"); });
      setze(wTempo, ohneC ? tempo : tempo + " von c");
      setze(wGamma, p.gamma < 1.0005 ? "keine" : gangText(p.gamma));
      setze(wKegel, p.eps >= 1 ? "90° (unverändert)" : "Kegel von " + winkelText(p.kegel) + " um die Flugrichtung");
      setze(wVorn, p.eps >= 1 ? "unverändert" : "Frequenz mal " + gross(p.dVorn) + " (blauer)");
      setze(wHinten, p.eps >= 1 ? "unverändert" : "Frequenz durch " + gross(p.dVorn) + " (röter)");
      var Tc = T_CMB * p.dVorn;
      setze(wCmb, tempText(Tc) + " (" + bereich(Tc) + ")");
      var vergr = FOV_GRUND / Z.fov;
      wZoom._zeile.hidden = vergr < 1.3;
      setze(wZoom, gross(vergr) + "-fach");
      var ab = belStern / Z.bel;
      wBlende._zeile.hidden = ab < 10;
      setze(wBlende, "blendet 1 : " + (ab < 1e6 ? tausender(ab) : gross(ab)) + " ab, sonst wäre alles weiß");
    }

    /* Lesetext unter dem Modell: Abschnitte sind zugeklappt (<details>).
       Ein Link auf eine Überschrift darin klappt den Abschnitt auf. */
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      var ziel = a && document.getElementById(a.getAttribute("href").slice(1));
      var d = ziel && ziel.closest("details");
      if (d) d.open = true;
    });
    setzeSicht("erde");
    liesAdresse();
    zeigeSchalter();
    zeigeSchule();
    requestAnimationFrame(bild);
    requestAnimationFrame(aussenBildLauf);
    /* für Tests (Konsole): Zustand, Uniforms, Tempo setzen, Reise starten */
    buehne._flug = { Z: Z, hdr: hdr, uniforms: uniforms, neunen: setzeNeunen, reise: starteReise, schub: setzeSchub, rueck: setzeRueck,
      drehe: drehe, neu: neu, aussen: aussenStand, achse: function () { return achse; } };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buehne = document.querySelector('.uni-buehne[data-universum="lichtflug"]');
    if (buehne) start(buehne);
  });
})();
