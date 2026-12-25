/* =====================================================================
   SONNE AUS DER NÄHE (nur auf der Startseite, gehört zu js/sonnensystem.js)
   ---------------------------------------------------------------------
   Sobald im Sonnensystem die Sonne angeklickt ist, liegt über dem ruhenden
   Bild (bilder/sonnensystem/sonne.webp) eine bewegte Fassung: Die körnige
   Oberfläche brodelt, Gas strömt entlang der Magnetfeldlinien, helle
   Gebiete blitzen auf (Flares), die Protuberanzen am Rand wehen, und alle
   paar Sekunden reißt ein Gasbogen ab und fliegt ins All.

   Gerechnet wird auf der Grafikkarte (WebGL): Ein kleines Programm, der
   „Shader“, bestimmt für jeden Bildpunkt Helligkeit und Farbe. Die Formeln
   sind dieselben wie in werkzeuge/sonne_bild.py, nur kommt die Zeit dazu.
   Gibt es kein WebGL, bleibt einfach das ruhende Bild stehen.

   Aufruf (aus js/sonnensystem.js):
     var nah = SonneNah.baue(behaelter);        // null, wenn WebGL fehlt
     nah.zeichne(zeit, links, oben, breite, deckkraft);
   ===================================================================== */
var SonneNah = (function () {
  "use strict";

  var HALB = 2.1;            // halbe Bildbreite in Sonnenradien (Platz für die Ausbrüche)
  var MAX_PIXEL = 880;       // größte Kantenlänge der Zeichenfläche
  var MIN_PIXEL = 300;       // kleiner wird sie auch auf langsamen Geräten nicht

  /* Dieselben Orte wie in werkzeuge/sonne_bild.py, damit die bewegte Sonne
     zum ruhenden Bild passt. */
  // Aktive Gebiete: Länge, Breite [°], Größe [Sonnenradien], Helligkeit
  var GEBIETE = [[-38, 21, 0.15, 0.8], [-6, 25, 0.11, 1.0], [27, 14, 0.17, 1.15],
                 [48, 20, 0.12, 0.7], [4, -9, 0.12, 0.75], [-22, -24, 0.09, 0.5]];
  // Sonnenflecken: Länge, Breite [°], Radius [Sonnenradien]
  var FLECKEN = [[-7.5, 25.5, 0.020], [-3, 23.5, 0.013], [24, 15.5, 0.026], [31, 12.5, 0.018], [28, 14.5, 0.010], [4, -8, 0.013]];
  // Filamente: Stützpunkte (Länge, Breite [°]) und halbe Breite [Sonnenradien]
  var FILAMENTE = [
    [[[6, -31], [11, -36], [15, -35], [22, -31]], 0.030],
    [[[-12, -33], [-7, -34]], 0.018],
    [[[-58, -4], [-55, -13], [-57, -21]], 0.014],
    [[[38, 38], [45, 32], [49, 24]], 0.013],
    [[[33, -38], [38, -43]], 0.016],
    [[[47, -34], [56, -30]], 0.018],
    [[[-24, 47], [-15, 43]], 0.012],
    [[[-17, -5], [-13, -9]], 0.011]
  ];
  // Protuberanzen: Winkel [°] (0 = rechts, gegen den Uhrzeigersinn), halbe Breite [°], Höhe [Sonnenradien]
  var PROTUBERANZEN = [[135, 6, 0.13], [8, 3, 0.10], [-33, 7, 0.16], [203, 5, 0.12], [66, 3, 0.07], [-108, 4, 0.09], [168, 2.5, 0.06]];
  // Bögen aus Gas am Rand: Winkel [°], Radius [Sonnenradien]
  var BOEGEN = [[-22, 0.075], [128, 0.06], [212, 0.05]];
  // Ausbrüche: Abstand [s], Versatz [s], Kennung. Der erste beginnt kurz nach dem Heranzoomen.
  var AUSBRUECHE = [[17, -2.5, 1], [29, -11, 2], [23, -17.5, 3]];
  // Helligkeit → Farbe (dunkelrot, orange, gold, fast weiß)
  var FARBSTUFEN = [0, 0.18, 0.38, 0.58, 0.76, 0.9, 1];
  var FARBEN = [[18, 1, 0], [105, 14, 2], [178, 58, 5], [226, 112, 14], [247, 168, 42], [255, 220, 130], [255, 250, 228]];

  /* -----------------------------------------------------------------------
     Shader-Text zusammensetzen. Die Listen oben werden zu einzelnen Zeilen
     ausgeschrieben, weil die Shader-Sprache (GLSL) in dieser alten, überall
     verfügbaren Fassung keine fertigen Listen kennt.
     ----------------------------------------------------------------------- */
  function zahl(x) { return x.toFixed(5); }

  function punkt(laenge, breite) {      // Richtung auf der Kugel: x rechts, y oben, z zum Betrachter
    var l = laenge * Math.PI / 180, b = breite * Math.PI / 180;
    return "vec3(" + zahl(Math.cos(b) * Math.sin(l)) + "," + zahl(Math.sin(b)) + "," + zahl(Math.cos(b) * Math.cos(l)) + ")";
  }

  function shaderText() {
    var pole = "", gebiete = "", filamente = "", flecken = "", protuberanzen = "", boegen = "", ausbrueche = "", farbe = "";

    GEBIETE.forEach(function (g, i) {
      pole += "  feld += pol(q, " + punkt(g[0] - 4, g[1] + 1.2) + ") - pol(q, " + punkt(g[0] + 4, g[1] - 1.2) + ");\n";
      gebiete += "  hell += gebiet(verbogen, " + punkt(g[0], g[1]) + ", " + zahl(g[2]) + ", " + zahl(g[3]) + ", " +
        zahl(i * 2.1) + ", " + zahl(13 + i * 3.7) + ", grat, p.z);\n";
    });
    FILAMENTE.forEach(function (f) {
      filamente += "  d = 9.0;\n";
      for (var i = 0; i + 1 < f[0].length; i++) {
        filamente += "  d = min(d, strecke(franse, " + punkt(f[0][i][0], f[0][i][1]) + ", " + punkt(f[0][i + 1][0], f[0][i + 1][1]) + "));\n";
      }
      filamente += "  b = " + zahl(f[1]) + " * fbreite;\n  hell *= 1.0 - 0.62 * (1.0 - smoothstep(0.45 * b, 1.25 * b, d));\n";
    });
    FLECKEN.forEach(function (f) {
      flecken += "  hell *= fleck(length(fp - " + punkt(f[0], f[1]) + "), " + zahl(f[2]) + ");\n";
    });
    PROTUBERANZEN.forEach(function (pr) {
      protuberanzen += "    dichte = max(dichte, protuberanz(neigung, hoehe, schlieren, form, " +
        zahl(pr[0]) + ", " + zahl(pr[1]) + ", " + zahl(pr[2]) + "));\n";
    });
    BOEGEN.forEach(function (bo) {
      var w = bo[0] * Math.PI / 180;
      boegen += "    dichte = max(dichte, bogen(vOrt, vec2(" + zahl(Math.cos(w)) + "," + zahl(Math.sin(w)) + "), " + zahl(bo[1]) + ", kraus));\n";
    });
    AUSBRUECHE.forEach(function (a) {
      ausbrueche += "    wurf = max(wurf, ausbruch(vOrt, " + zahl(a[0]) + ", " + zahl(a[1]) + ", " + zahl(a[2]) + "));\n";
    });
    for (var i = 1; i < FARBSTUFEN.length; i++) {
      var c = FARBEN[i];
      farbe += "  f = mix(f, vec3(" + zahl(c[0] / 255) + "," + zahl(c[1] / 255) + "," + zahl(c[2] / 255) + "), " +
        "clamp((h - " + zahl(FARBSTUFEN[i - 1]) + ") / " + zahl(FARBSTUFEN[i] - FARBSTUFEN[i - 1]) + ", 0.0, 1.0));\n";
    }

    return [
      "precision highp float;",
      "varying vec2 vOrt;",               // Ort des Bildpunkts in Sonnenradien, Mitte = Sonnenmitte
      "uniform float uZeit;",             // Sekunden seit dem Heranzoomen
      "uniform float uPx;",               // Größe eines Bildpunkts in Sonnenradien
      "uniform float uFein;",             // Feinheit der Körnung (fest für einen Auftritt)
      "uniform float uDeck;",             // Deckkraft beim Ein- und Ausblenden

      /* Zufallszahl 0…1 für einen Gitterpunkt; daraus ein weiches Zufallsfeld */
      "float zufall(vec3 p) {",
      "  p = fract(p * 0.3183099 + 0.1); p *= 17.0;",
      "  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));",
      "}",
      "float rauschen(vec3 x) {",
      "  vec3 i = floor(x), f = fract(x);",
      "  f = f * f * (3.0 - 2.0 * f);",
      "  return mix(mix(mix(zufall(i), zufall(i + vec3(1, 0, 0)), f.x), mix(zufall(i + vec3(0, 1, 0)), zufall(i + vec3(1, 1, 0)), f.x), f.y),",
      "             mix(mix(zufall(i + vec3(0, 0, 1)), zufall(i + vec3(1, 0, 1)), f.x), mix(zufall(i + vec3(0, 1, 1)), zufall(i + vec3(1, 1, 1)), f.x), f.y), f.z);",
      "}",
      /* Zufallsfeld, das sich mit der Zeit umformt, ohne zu wandern: weiches
         Überblenden zwischen immer neuen Feldern. Das Teilen durch die Wurzel
         hält den Kontrast in der Mitte des Überblendens gleich. */
      "float rauschenZeit(vec3 p, float t) {",
      "  t += 3.0 * rauschen(p * 0.11);",
      "  float i = floor(t), f = fract(t);",
      "  f = f * f * (3.0 - 2.0 * f);",
      "  float a = rauschen(p + mod(i, 40.0) * vec3(7.3, 3.1, 5.7));",
      "  float b = rauschen(p + mod(i + 1.0, 40.0) * vec3(7.3, 3.1, 5.7));",
      "  return 0.5 + (mix(a, b, f) - 0.5) / sqrt(f * f + (1.0 - f) * (1.0 - f));",
      "}",
      "float wolken4(vec3 p) {",
      "  return (rauschen(p) + 0.5 * rauschen(p * 2.0 + 7.3) + 0.25 * rauschen(p * 4.0 + 14.6) + 0.125 * rauschen(p * 8.0 + 21.9)) / 1.875;",
      "}",
      "float wolken3(vec3 p) {",
      "  return (rauschen(p) + 0.5 * rauschen(p * 2.0 + 7.3) + 0.25 * rauschen(p * 4.0 + 14.6)) / 1.75;",
      "}",
      "float wolken2(vec3 p) {",
      "  return (rauschen(p) + 0.5 * rauschen(p * 2.0 + 7.3)) / 1.5;",
      "}",

      /* Magnetfeld eines Pols (fällt mit dem Abstand ab) und Feldrichtung in der Oberfläche */
      "vec3 pol(vec3 q, vec3 ort) {",
      "  vec3 d = q - ort;",
      "  return 0.12 * d / pow(dot(d, d) + 0.002, 1.5);",
      "}",
      "vec3 richtung(vec3 q) {",
      "  vec3 feld = (vec3(rauschen(q * 5.0 + 3.0), rauschen(q * 5.0 + 19.0), rauschen(q * 5.0 + 41.0)) - 0.5) * 5.0;",
      pole,
      "  feld -= dot(feld, q) * q;",
      "  return feld / (length(feld) + 1e-6);",
      "}",
      /* Fasern: Körnung, entlang der Feldlinien verschmiert. Das Gas strömt
         an den Linien entlang. Damit sich das Muster dabei nicht immer weiter
         verzerrt, laufen zwei Fassungen zeitversetzt und blenden ineinander. */
      "float fasern(vec3 p, float fein) {",
      "  vec3 r = richtung(p);",
      "  float summe = 0.0, gewicht = 0.0;",
      "  for (int k = 0; k < 2; k++) {",
      "    float phase = fract(uZeit * 0.07 + 0.5 * float(k));",
      "    float w = 1.0 - abs(2.0 * phase - 1.0);",
      "    float s = 0.0;",
      "    for (int j = 0; j < 5; j++) {",
      "      float weg = (float(j) - 2.0) * 0.016 + (phase - 0.5) * 0.07;",
      "      s += rauschen((p + r * weg) * fein + 31.7 * float(k));",
      "    }",
      "    summe += w * (s / 5.0 - 0.5); gewicht += w * w;",
      "  }",
      "  return summe / sqrt(gewicht) * 2.3;",
      "}",
      "float strecke(vec3 p, vec3 a, vec3 b) {",   // Abstand zu einem Geradenstück
      "  vec3 ab = b - a;",
      "  return length(p - a - clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0) * ab);",
      "}",
      /* Helles Gebiet: schmale Grate in einem weichen Fleck. Es pulsiert
         leicht, und in Abständen blitzt es kurz auf (Flare). */
      "float gebiet(vec3 v, vec3 ort, float g, float staerke, float phase, float abstand, float grat, float z) {",
      "  vec3 d = v - ort;",
      "  float schraeg = d.x + 0.35 * d.y;",
      "  float huelle = exp(-(schraeg * schraeg / (1.5 * g * g) + d.y * d.y / (0.35 * g * g)));",
      "  float x = mod(uZeit + phase * 4.0 + 6.0, abstand) / 0.7;",
      "  float blitz = x * exp(1.0 - x);",
      "  float puls = 1.0 + 0.18 * sin(uZeit * 0.9 + phase);",
      "  return staerke * huelle * ((0.10 + 0.60 * smoothstep(0.80, 0.97, grat)) * puls",
      "    + blitz * huelle * (0.25 + 0.9 * smoothstep(0.6, 0.95, grat))) * (0.45 + 0.55 * z);",
      "}",
      "float fleck(float d, float r) {",           // Sonnenfleck: dunkler Kern, hellerer Hof
      "  return (1.0 - 0.45 * (1.0 - smoothstep(1.0 * r, 1.7 * r, d))) * (1.0 - 0.75 * (1.0 - smoothstep(0.45 * r, 0.9 * r, d)));",
      "}",

      /* Helligkeit der Oberfläche am Kugelpunkt p */
      "float scheibe(vec3 p) {",
      "  float fein = uFein;",
      "  float korn = rauschenZeit(p * fein * 1.3, uZeit * 0.55) - 0.5;",
      "  float hell = 0.10 + 0.54 * pow(p.z, 0.62);",   // Randverdunklung
      "  hell *= 1.0 + 0.21 * fasern(p, fein) + 0.42 * korn + 0.45 * (wolken4(p * 4.0) - 0.5);",

      "  vec3 dreh = vec3(0.0, 0.0, uZeit * 0.035);",
      "  vec3 verbogen = p + 0.05 * (vec3(rauschen(p * 14.0 + 5.0 + dreh), rauschen(p * 14.0 + 23.0 + dreh), rauschen(p * 14.0 + 37.0 + dreh)) - 0.5);",
      "  float grat = 1.0 - abs(2.0 * wolken3(verbogen * 15.0) - 1.0);",
      gebiete,

      "  vec3 weh = vec3(0.0, 0.0, uZeit * 0.02);",
      "  vec3 franse = p + 0.11 * (vec3(wolken2(p * 20.0 + 11.0 + weh), wolken2(p * 20.0 + 29.0 + weh), wolken2(p * 20.0 + 47.0 + weh)) - 0.5);",
      "  float fbreite = 0.1 + 1.8 * rauschen(p * 13.0 + 3.0);",
      "  float d, b;",
      filamente,
      "  vec3 fp = p + 0.12 * (franse - p);",
      flecken,
      "  return hell;",
      "}",

      /* Gas außerhalb des Sonnenrands */
      "float protuberanz(float neigung, float hoehe, float schlieren, float form, float w0, float breite, float h) {",
      "  float dw = (mod(neigung - w0 + 180.0, 360.0) - 180.0) / breite;",
      "  float huelle = exp(-dw * dw) * form * h * (1.0 + 0.14 * sin(uZeit * 0.5 + w0));",
      "  float wolke = (1.0 - smoothstep(0.25 * huelle, huelle + 1e-4, hoehe)) * smoothstep(0.008, 0.03, huelle);",
      "  return wolke * (0.25 + 0.95 * smoothstep(0.35, 0.65, schlieren));",
      "}",
      "float bogen(vec2 q, vec2 ort, float r0, float kraus) {",
      "  vec2 v = q - ort;",
      "  float d = length(v) + kraus;",
      "  float faden = exp(-pow((d - r0) / 0.007, 2.0)) + 0.6 * exp(-pow((d - 0.72 * r0) / 0.005, 2.0));",
      "  float strom = rauschen(vec3(atan(v.y, v.x) * 5.0 - uZeit * 0.8, d * 40.0, r0 * 90.0));",   // Gas läuft am Bogen entlang
      "  return 0.85 * faden * (0.35 + 0.95 * strom);",
      "}",
      /* Ausbruch: Ein Gasbogen hebt ab, dehnt sich nach außen und verblasst.
         Ort (Winkel am Rand) bei jedem Mal zufällig neu. */
      "float ausbruch(vec2 q, float abstand, float versatz, float kennung) {",
      "  float tt = uZeit + versatz;",
      "  if (tt < 0.0) return 0.0;",
      "  float n = floor(tt / abstand);",
      "  float u = (tt - n * abstand) / 13.0;",      // ein Ausbruch dauert 13 s
      "  if (u > 1.0) return 0.0;",
      "  float a = zufall(vec3(n * 1.37 + 0.5, kennung, 3.7)) * 6.2832;",
      "  vec2 er = vec2(cos(a), sin(a));",
      "  float lx = dot(q, vec2(-er.y, er.x)), ly = dot(q, er) - 1.0;",   // quer und nach außen
      "  float e = pow(u, 1.45);",
      "  float rx = 0.05 + 0.25 * e, ry = 0.07 + 0.82 * e;",
      "  lx += 0.35 * rx * (rauschen(vec3(ly * 7.0, n, kennung)) - 0.5) + 0.25 * e * ly * sin(kennung * 2.4 + n);",   // krumm und leicht schräg
      "  vec2 v = vec2(lx / rx, (ly + 0.03) / ry);",
      "  float d = length(v), w = atan(v.x, v.y);",
      "  float strang = rauschen(vec3(w * 4.0 + kennung, d * 2.5 - uZeit * 0.35, n + 0.5));",
      "  float faser = rauschen(vec3(w * 13.0, ly * 26.0 - uZeit * 0.8, n + 5.5));",
      "  float huelle = exp(-pow((d - 1.0) / (0.20 + 0.16 * u), 2.0)) * (0.3 + 2.6 * strang * faser) * (1.0 - 0.4 * u);",
      "  huelle += 0.5 * exp(-pow((d - 0.62) / 0.2, 2.0)) * faser * strang * 2.0 * (1.0 - u);",
      "  vec2 k = vec2(lx, ly - (0.9 * ry - 0.03));",
      "  float kern = exp(-dot(k, k) / pow(0.03 + 0.09 * e, 2.0)) * (0.75 + 0.7 * faser);",
      "  return (huelle + kern) * smoothstep(0.0, 0.07, u) * (1.0 - smoothstep(0.5, 1.0, u));",
      "}",

      "vec3 farbe(float h) {",
      "  vec3 f = vec3(" + zahl(FARBEN[0][0] / 255) + "," + zahl(FARBEN[0][1] / 255) + "," + zahl(FARBEN[0][2] / 255) + ");",
      farbe,
      "  return f;",
      "}",

      "void main() {",
      "  float rr = dot(vOrt, vOrt), radius = sqrt(rr);",
      "  float innen = smoothstep(1.0 + uPx, 1.0 - uPx, radius);",   // weicher Sonnenrand
      "  float hell = 0.0, deck = 0.0;",
      "  if (innen > 0.0) {",
      "    hell = scheibe(vec3(vOrt, sqrt(max(1.0 - rr, 0.0))) / max(radius, 1.0));",
      "  }",
      "  if (innen < 1.0) {",
      "    float hoehe = radius - 1.0;",
      "    vec3 q = vec3(vOrt, 0.0);",
      "    float dichte = 0.0, wurf = 0.0;",
      "    if (hoehe < 0.3) {",
      "      float winkel = degrees(atan(vOrt.y, vOrt.x));",
      "      float neigung = winkel + 60.0 * hoehe * sin(radians(3.0 * winkel)) + 55.0 * hoehe * sin(uZeit * 0.45 + winkel * 0.07);",
      "      float schlieren = wolken3(vec3(neigung * 0.9 + 400.0, hoehe * 16.0 + 3.0 + uZeit * 0.22, 1.0 + uZeit * 0.05));",
      "      float form = 0.45 + 1.1 * rauschen(vec3(neigung * 0.7 + 200.0, uZeit * 0.12, 0.0));",
      "      dichte = 0.5 * (1.0 - smoothstep(0.0, 0.006 + 0.02 * rauschenZeit(q * 45.0, uZeit * 0.9), hoehe));",   // Saum (Spikulen)
      protuberanzen,
      "      float kraus = 0.03 * (wolken3(q * 25.0) - 0.5);",
      boegen,
      "    }",
      ausbrueche,
      "    float aussenHell = 0.22 + 0.24 * dichte + 0.30 * min(wurf, 1.6);",
      "    float aussenDeck = clamp(max(dichte * 1.15, wurf * 1.1), 0.0, 1.0);",
      "    hell = mix(aussenHell, hell, innen);",
      /* Zum Rand der quadratischen Zeichenfläche hin läuft das Gas weich aus,
         damit ein großer Auswurf nie an einer geraden Kante endet. */
      "    deck = aussenDeck * (1.0 - innen) * (1.0 - smoothstep(1.65, 2.05, radius));",
      "  }",
      "  deck = (deck + innen) * uDeck;",
      "  gl_FragColor = vec4(farbe(clamp(hell, 0.0, 1.0)) * deck, deck);",
      "}"
    ].join("\n");
  }

  var ECKEN_SHADER = [
    "attribute vec2 aEcke;",
    "varying vec2 vOrt;",
    "void main() {",
    "  vOrt = aEcke * " + zahl(HALB) + ";",
    "  gl_Position = vec4(aEcke, 0.0, 1.0);",
    "}"
  ].join("\n");

  /* -----------------------------------------------------------------------
     Aufbau: Zeichenfläche anlegen, Shader übersetzen. Liefert null, wenn
     der Browser kein WebGL kann – dann bleibt das ruhende Bild.
     ----------------------------------------------------------------------- */
  function baue(behaelter) {
    var flaeche = document.createElement("canvas");
    flaeche.className = "sonne-nah";
    flaeche.setAttribute("aria-hidden", "true");
    var gl = null;
    try {
      gl = flaeche.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    } catch (e) {}
    if (!gl) return null;
    var genau = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!genau || genau.precision < 23) return null;     // zu ungenaue Zahlen: Körnung würde zu Streifen

    function uebersetze(art, text) {
      var sh = gl.createShader(art);
      gl.shaderSource(sh, text);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }
    var ecken = uebersetze(gl.VERTEX_SHADER, ECKEN_SHADER);
    var bild = uebersetze(gl.FRAGMENT_SHADER, shaderText());
    if (!ecken || !bild) return null;
    var programm = gl.createProgram();
    gl.attachShader(programm, ecken);
    gl.attachShader(programm, bild);
    gl.linkProgram(programm);
    if (!gl.getProgramParameter(programm, gl.LINK_STATUS)) return null;
    gl.useProgram(programm);

    /* Ein Quadrat über die ganze Fläche; der Shader füllt es Punkt für Punkt */
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var aEcke = gl.getAttribLocation(programm, "aEcke");
    gl.enableVertexAttribArray(aEcke);
    gl.vertexAttribPointer(aEcke, 2, gl.FLOAT, false, 0, 0);
    var uZeit = gl.getUniformLocation(programm, "uZeit");
    var uPx = gl.getUniformLocation(programm, "uPx");
    var uFein = gl.getUniformLocation(programm, "uFein");
    var uDeck = gl.getUniformLocation(programm, "uDeck");

    var kaputt = false;
    flaeche.addEventListener("webglcontextlost", function (ev) {
      ev.preventDefault();
      kaputt = true;
      flaeche.style.display = "none";
    });

    flaeche.style.display = "none";
    behaelter.appendChild(flaeche);

    var pixel = 0;            // Kantenlänge der Zeichenfläche in Bildpunkten
    var fein = 40;            // Feinheit der Körnung, gilt für einen ganzen Auftritt
    var guete = 1;            // wird kleiner, wenn das Gerät nicht nachkommt
    var sichtbar = false;
    var vorbereitet = false;  // Fläche steht schon in Endgröße bereit, zeigt aber noch nichts
    var letzte = null, summe = 0, bilder = 0, zuLangsam = 0;

    function setzeGroesse(p) {
      pixel = p;
      flaeche.width = flaeche.height = p;
      gl.viewport(0, 0, p, p);
    }

    function male(zeit, deckkraft) {
      gl.uniform1f(uZeit, zeit);
      gl.uniform1f(uPx, 2 * HALB / pixel);
      gl.uniform1f(uFein, fein);
      gl.uniform1f(uDeck, deckkraft);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    /* Probelauf im Leerlauf kurz nach dem Laden: Manche Grafiktreiber
       übersetzen den Shader erst beim ersten Zeichnen fertig. Das kostet
       einen Moment und soll nicht ins Heranzoomen fallen. */
    function probelauf() {
      if (kaputt || sichtbar || vorbereitet) return;
      setzeGroesse(48);
      male(0, 1);
    }
    if (window.requestIdleCallback) window.requestIdleCallback(probelauf, { timeout: 4000 });
    else setTimeout(probelauf, 1500);

    function sollGroesse(breite) {
      return Math.round(Math.max(MIN_PIXEL, Math.min(MAX_PIXEL, breite * Math.min(window.devicePixelRatio || 1, 2)) * guete));
    }

    /* Größe und Körnung für einen Auftritt genau einmal festlegen. Würde
       sich die Fläche beim Heranzoomen mehrmals anpassen, sähe man jedes
       Mal eine andere Körnung aufspringen. */
    function richteEin(endBreite) {
      var soll = sollGroesse(endBreite);
      if (soll !== pixel) setzeGroesse(soll);
      fein = Math.min(72, 0.32 * pixel / (2 * HALB));    // Körnung nie feiner als rund drei Bildpunkte
    }

    return {
      halb: HALB,
      bereit: function () { return !kaputt; },

      /* Gleich beim Anklicken der Sonne aufrufen: legt die Fläche in ihrer
         Endgröße an und rechnet ein erstes, noch durchsichtiges Bild. Das
         Anlegen kostet einen Augenblick. Er fällt so auf den Klick und
         nicht mitten ins Heranzoomen. */
      vorbereiten: function (endBreite) {
        if (kaputt || sichtbar || vorbereitet) return;
        vorbereitet = true;
        richteEin(endBreite);
        flaeche.style.width = flaeche.style.height = "1px";
        flaeche.style.transform = "none";
        flaeche.style.display = "";
        male(0, 0);
      },

      /* zeit [s]; links/oben/breite der Fläche in CSS-Pixeln relativ zum
         Behälter; deckkraft 0…1 (bei 0 wird nichts gerechnet); endBreite:
         Breite, die die Fläche nach dem Heranzoomen hat; messen: true,
         sobald die Kamera steht (nur dann sagt das Tempo etwas aus). */
      zeichne: function (zeit, links, oben, breite, deckkraft, endBreite, messen) {
        if (kaputt) return;
        if (deckkraft <= 0) {
          if (flaeche.style.display !== "none") flaeche.style.display = "none";
          sichtbar = false;
          vorbereitet = false;
          letzte = null;
          return;
        }

        var soll = sollGroesse(endBreite || breite);
        if (!sichtbar) {
          sichtbar = true;
          if (!vorbereitet) richteEin(endBreite || breite);
          vorbereitet = false;
          summe = 0; bilder = 0; zuLangsam = 0; letzte = null;
        } else if (messen && Math.abs(soll - pixel) > pixel * 0.12) {
          /* Fenster stark verändert oder Güte gesenkt: Schärfe anpassen, die
             Körnung bleibt. Nur wenn die Kamera steht, nie beim Ein- oder
             Ausblenden, denn beim Schließen ändert sich die Seitenaufteilung
             ohnehin. */
          setzeGroesse(soll);
        }

        /* Tempo messen: Dauert ein Bild zweimal hintereinander im Schnitt
           länger als 40 ms, wird die Fläche gröber gerechnet (und vom
           Browser weich vergrößert). Einzelne Hänger zählen nicht voll. */
        var jetzt = performance.now();
        if (messen && letzte !== null) {
          summe += Math.min(jetzt - letzte, 120); bilder++;
          if (bilder >= 30) {
            zuLangsam = summe / bilder > 40 ? zuLangsam + 1 : 0;
            if (zuLangsam >= 2 && pixel > MIN_PIXEL) { guete *= 0.72; zuLangsam = 0; }
            summe = 0; bilder = 0;
          }
        }
        letzte = messen ? jetzt : null;

        if (flaeche.style.display !== "") flaeche.style.display = "";
        flaeche.style.width = flaeche.style.height = breite.toFixed(2) + "px";
        flaeche.style.transform = "translate(" + links.toFixed(2) + "px," + oben.toFixed(2) + "px)";
        male(zeit, deckkraft);
      }
    };
  }

  return { baue: baue };
})();
