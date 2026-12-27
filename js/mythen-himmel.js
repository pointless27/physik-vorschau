/* =========================================================================
   POLARLICHT HINTER DEN KARTEN DES MYTHEN-CHECKS
   =========================================================================
   Wird von themen/mythen-check.html vor js/mythen-check.js geladen.

   MythenHimmel.unter(karte)   legt den Himmel hinter den Text dieser Karte
   MythenHimmel.zug(z)         Wischen: -1 (Falsch, violett) bis 1 (Stimmt, grün)
   MythenHimmel.loesung(r)     Auflösung: true = grün, false = violett, null = Frage

   Drei weiche Lichtschleier wandern langsam durch einen Nachthimmel. Die
   Grafikkarte rechnet sie (WebGL). Jedes Bild hängt nur von der Zeit ab, und
   alle Funktionen darin sind glatt: Es gibt keine Sprünge, also kein
   Flackern. Hinter dem Text ist das Licht abgedunkelt.
   Es gibt nur EINE Leinwand, sie wandert von Karte zu Karte. Dadurch läuft
   das Licht beim Kartenwechsel weiter, und der Browser hat nie mehr als
   eine WebGL-Fläche offen.
   Ohne WebGL bleibt der Farbverlauf aus dem CSS. Bei „weniger Bewegung“
   steht das Licht still und wechselt nur die Farbe.
   Farben: --mythen-* in css/teile/variablen.css. Selbst geschrieben, kein
   fremder Code. */
var MythenHimmel = (function () {
  "use strict";

  var TEMPO = 0.6;         /* Geschwindigkeit der Schleier */
  var HELL = 0.8;          /* Helligkeit bei der Frage */
  var HELL_ZUG = 0.25;     /* so viel heller beim Wischen */
  var HELL_LOESUNG = 0.45; /* Auflösung: dunkler, dort steht mehr Text */
  var STERNE = 46;

  var FARBEN = ["himmel-unten", "himmel-oben", "gruen-unten", "gruen-oben", "lila-unten", "lila-oben", "blau-unten", "blau-oben"];
  var ECKEN = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
  var BILD = [
    "precision highp float;",
    "uniform vec2 g;",               /* Größe in Pixeln */
    "uniform float t, misch, hell;", /* Zeit, 0 = grün bis 1 = violett, Helligkeit */
    "uniform vec3 f[8];",            /* Farben in der Reihenfolge von FARBEN */
    "float zufall(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }",
    /* weiches Rauschen zwischen 0 und 1, überall glatt, auch in der Zeit */
    "float r(vec2 p) {",
    "  vec2 i = floor(p), q = p - i; q = q*q*q*(q*(q*6. - 15.) + 10.);",
    "  return mix(mix(zufall(i), zufall(i + vec2(1, 0)), q.x), mix(zufall(i + vec2(0, 1)), zufall(i + vec2(1, 1)), q.x), q.y);",
    "}",
    /* ein Schleier: gewellte Unterkante, nach oben auslaufend, feine Strahlen */
    "float schleier(vec2 u, float n, float basis) {",
    "  float x = u.x + .22*(r(vec2(u.x*1.6 + n*7., t*.10 + n)) - .5) + .07*(r(vec2(u.y*2. + n*3., t*.07)) - .5);",
    "  float kante = basis + .34*(r(vec2(x*1.9 - t*.07, n*11. + t*.08)) - .5);",
    "  float h = u.y - kante;",
    "  float strahl = .25 + .5*r(vec2(x*9. + t*.10, n*5. + t*.08)) + .4*r(vec2(x*21. - t*.12, n*9. + t*.10));",
    "  float licht = .2 + 1.15*r(vec2(x*2.1 - t*.10, n*17. + t*.07));",
    "  float hoehe = .26 + .16*r(vec2(x*2.2 + t*.03, n*23.));",
    "  return smoothstep(-.05, .035, h) * exp(-max(h, 0.)/hoehe*1.35) * strahl * licht;",
    "}",
    "void main() {",
    "  vec2 u = gl_FragCoord.xy / g;",
    "  float hoch = smoothstep(.1, .85, u.y);",
    "  vec3 gruen = mix(f[2], f[3], hoch), lila = mix(f[4], f[5], hoch), blau = mix(f[6], f[7], hoch);",
    /* hinter dem Text und am unteren Rand (Fußzeile) dunkler */
    "  vec2 m = (u - vec2(.5, .54)) / vec2(.62, .30);",
    "  float ruhe = (1. - .66*exp(-dot(m, m)*.9)) * (.5 + .5*smoothstep(.02, .2, u.y));",
    "  vec3 l = schleier(u, 1., .07) * mix(gruen, lila, misch)",
    "    + schleier(u, 2., .22) * mix(mix(blau, gruen, .7), lila, misch)",
    "    + .8 * schleier(u, 3., .56) * mix(blau, mix(lila, blau, .3), misch);",
    "  l *= hell * ruhe;",
    "  vec3 c = mix(f[0], f[1], u.y) + l/(1. + 1.7*l);",
    "  c += (zufall(gl_FragCoord.xy) - .5) / 200.;",   /* festes Korn gegen Farbstufen */
    "  gl_FragColor = vec4(c, 1.);",
    "}"
  ].join("\n");

  var licht = null, sterne, gl = null, ort = null, punkte = [];
  var zugWert = 0, geloest = null, misch = 0.1, hell = HELL, letzte = null, laeuft = 0;

  function ruhig() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function farbe(name) { return getComputedStyle(document.documentElement).getPropertyValue("--mythen-" + name).trim(); }
  /* "#rrggbb" → drei Zahlen von 0 bis 1 */
  function zahlen(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16) / 255; }); }

  /* ----- Grafikkarte vorbereiten ----- */
  function richteEin() {
    gl = null;
    var k = licht.getContext("webgl", { alpha: false, antialias: false });
    if (!k) return;
    var pr = k.createProgram();
    [[k.VERTEX_SHADER, ECKEN], [k.FRAGMENT_SHADER, BILD]].forEach(function (q) {
      var s = k.createShader(q[0]);
      k.shaderSource(s, q[1]); k.compileShader(s); k.attachShader(pr, s);
    });
    k.bindAttribLocation(pr, 0, "p");
    k.linkProgram(pr);
    if (!k.getProgramParameter(pr, k.LINK_STATUS)) return;
    k.useProgram(pr);
    k.bindBuffer(k.ARRAY_BUFFER, k.createBuffer());
    k.bufferData(k.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), k.STATIC_DRAW);
    k.enableVertexAttribArray(0);
    k.vertexAttribPointer(0, 2, k.FLOAT, false, 0, 0);
    ort = {};
    ["g", "t", "misch", "hell"].forEach(function (n) { ort[n] = k.getUniformLocation(pr, n); });
    k.uniform3fv(k.getUniformLocation(pr, "f"), [].concat.apply([], FARBEN.map(function (n) { return zahlen(farbe(n)); })));
    gl = k;
  }

  function baue() {
    licht = document.createElement("canvas"); licht.className = "mythen-himmel";
    sterne = document.createElement("canvas"); sterne.className = "mythen-himmel";
    licht.setAttribute("aria-hidden", "true"); sterne.setAttribute("aria-hidden", "true");
    for (var i = 0; i < STERNE; i++) punkte.push([Math.random(), Math.random(), 0.6 + Math.random() * 0.8, 0.14 + Math.random() * 0.2]);
    /* Handys nehmen der Seite die Grafikkarte manchmal weg: dann CSS-Verlauf */
    licht.addEventListener("webglcontextlost", function (ev) { ev.preventDefault(); gl = null; licht.style.visibility = "hidden"; });
    licht.addEventListener("webglcontextrestored", function () { richteEin(); licht.width = 0; licht.style.visibility = gl ? "" : "hidden"; stoss(); });
    richteEin();
    if (!gl) licht.style.visibility = "hidden";
  }

  /* Die Sterne stehen still und werden nur bei neuer Kartengröße gemalt */
  function maleSterne(b, h) {
    var d = Math.min(window.devicePixelRatio || 1, 2), g = sterne.getContext("2d");
    sterne.width = b * d; sterne.height = h * d;
    g.scale(d, d);
    g.fillStyle = farbe("stern");
    punkte.forEach(function (p) {
      g.globalAlpha = p[3];
      g.beginPath(); g.arc(p[0] * b, p[1] * h, p[2], 0, 2 * Math.PI); g.fill();
    });
  }

  function male(zeit) {
    var b = licht.offsetWidth, h = licht.offsetHeight;
    if (!b || !h) return;
    if (licht.width !== b || licht.height !== h) {
      licht.width = b; licht.height = h;
      if (gl) gl.viewport(0, 0, b, h);
      maleSterne(b, h);
    }
    var still = ruhig(), dt = letzte === null ? 0 : Math.min(0.1, zeit - letzte);
    letzte = zeit;
    var zielM = zugWert < 0 ? 1 : zugWert > 0 ? 0 : geloest === null ? 0.1 : geloest ? 0 : 1;
    var zielH = geloest === null ? HELL + Math.abs(zugWert) * HELL_ZUG : HELL_LOESUNG;
    var f = still ? 1 : 1 - Math.exp(-3 * dt);   /* Farbe und Helligkeit gleiten */
    misch += (zielM - misch) * f; hell += (zielH - hell) * f;
    if (!gl) return;
    gl.uniform2f(ort.g, b, h);
    gl.uniform1f(ort.t, 40 + (still ? 0 : (zeit % 3600) * TEMPO));
    gl.uniform1f(ort.misch, misch);
    gl.uniform1f(ort.hell, hell);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* läuft nur, solange eine Karte zu sehen ist */
  function runde(ms) {
    laeuft = 0;
    if (!licht.isConnected) { letzte = null; return; }
    male(ms / 1000);
    if (!ruhig()) laeuft = requestAnimationFrame(runde);
  }
  function stoss() { if (licht && !laeuft) laeuft = requestAnimationFrame(runde); }

  return {
    unter: function (karte) {
      if (!licht) baue();
      karte.prepend(licht, sterne);
      zugWert = 0;
      male(performance.now() / 1000);   /* sofort, damit die Karte nie leer aufblitzt */
      stoss();
    },
    zug: function (z) { zugWert = Math.max(-1, Math.min(1, z)); stoss(); },
    loesung: function (richtig) { geloest = richtig; zugWert = 0; stoss(); }
  };
})();
