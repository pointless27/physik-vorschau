/* =========================================================================
   INTERAKTIVES UNIVERSUM – Optik-Labor (3D, three.js)
   =========================================================================
   Ein optischer Tisch zum Bauen: Laser, Weißlicht, Spiegel, Linsen, PBS,
   Wellenplatten, AOM/AOD, Glasfasern, Blenden, Prismen, Detektoren …
   Physik: js/universum/optik-physik.js (window.OptikPhysik), fertige
   Aufbauten: js/universum/optik-aufbauten.js (window.OptikAufbauten).
   Aussehen: css/teile/universum.css, Abschnitt „Optik-Labor“.

   Aufbau der Seite (erzeugt hier): Rahmen .olab-rahmen (Container olab)
     Kopf      Knopf „Versuche“ (Galerie), Modus Entdecken/Labor, Rückgängig, Leeren, Link
     Palette   Suchfeld, Bauteile in aufklappbaren Gruppen (Klick → auf den Tisch klicken)
     Bühne     3D-Tisch, oben links Aufgabe und Ziel, oben rechts Licht an/Ansicht/Vollbild;
               darüber bei Bedarf die Galerie der Versuche mit Live-Skizzen
     Seite     Reiter Bauteil | Strahl | Messwerte | Rechner

   Maße in mm, Tisch in der Ebene (x, z), Strahlhöhe H über der Platte.
   Bauteile drehen sich um die Hochachse: rotation.y = −w (w in Grad,
   Achse a = (cos w, sin w)), lokal x = a, lokal z = s.
   Test-Zugang: document.querySelector(".olab-buehne")._olab
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D, O = window.OptikPhysik, AUF = window.OptikAufbauten;
  if (!THREE || !U || !O || !AUF) return;

  var H = 60;                                                   // Strahlhöhe über der Tischplatte
  var TISCH = { b: 900, t: 600, dicke: 26 };
  var GRAD = Math.PI / 180;
  var SPEICHER = "optik-labor-v1";

  /* ---------------------------------------------------------------------
     Kleinkram
     --------------------------------------------------------------------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue("--uni-" + name).trim(); }
  function linFarbe(name) { return U.farbe(name).clone().convertSRGBToLinear(); }
  function zahl(x, st) {
    if (!isFinite(x)) return "∞";
    var s = x.toFixed(st === undefined ? 1 : st);
    return s.replace("-", "−").replace(".", ",");
  }
  function sig(x, n) {
    if (!isFinite(x)) return "∞";
    if (x === 0) return "0";
    var a = Math.abs(x), st = Math.max(0, (n || 3) - 1 - Math.floor(Math.log10(a)));
    return zahl(x, Math.min(st, 6));
  }
  function leistung(P) {
    if (P >= 1000) return sig(P / 1000, 3) + " W";
    if (P >= 1) return sig(P, 3) + " mW";
    if (P >= 1e-3) return sig(P * 1000, 3) + " µW";
    return sig(P * 1e6, 3) + " nW";
  }
  function laenge(mm) {
    var a = Math.abs(mm);
    if (a < 1e-7) return "0 µm";
    if (a >= 1000) return sig(mm / 1000, 3) + " m";
    if (a >= 1) return sig(mm, 3) + " mm";
    return sig(mm * 1000, 3) + " µm";
  }
  function prozent(x) { return zahl(100 * x, x > 0.995 || x < 0.1 ? 1 : 0) + " %"; }
  function freq(nu) { return (nu > 0 ? "+" : "") + zahl(nu, Math.abs(nu) < 10 ? 2 : 1) + " MHz"; }
  function kopieTief(o) { return JSON.parse(JSON.stringify(o)); }

  /* Kleine Symbole für die Palette (Strichzeichnungen, 24 × 24) */
  var SYMBOL = {
    laser: '<rect x="2" y="8" width="12" height="8" rx="1"/><path d="M14 12h8"/>',
    weisslicht: '<circle cx="8" cy="12" r="5"/><path d="M13 12h9M13 9l8-3M13 15l8 3"/>',
    faserquelle: '<path d="M2 18c4 0 4-6 8-6"/><rect x="10" y="8" width="6" height="8"/><path d="M16 12h6"/>',
    spiegel: '<path d="M12 3v18M12 5l4-2M12 9l4-2M12 13l4-2M12 17l4-2"/>',
    dspiegel: '<path d="M12 3v9M12 5l4-2M12 9l4-2M4 12h16"/>',
    hohlspiegel: '<path d="M10 3c5 5 5 13 0 18"/><path d="M4 12h8"/>',
    retro: '<path d="M6 4l8 8-8 8"/><path d="M2 9h7M2 15h7"/>',
    linse: '<path d="M12 2c4 4 4 16 0 20c-4-4-4-16 0-20z"/>',
    welle: '<circle cx="12" cy="12" r="8"/><path d="M7 17L17 7"/>',
    polarisator: '<circle cx="12" cy="12" r="8"/><path d="M8 6v12M12 4v16M16 6v12"/>',
    pbs: '<rect x="4" y="4" width="16" height="16"/><path d="M4 20L20 4"/>',
    bs: '<rect x="4" y="4" width="16" height="16"/><path d="M4 20L20 4" stroke-dasharray="2 2"/>',
    aom: '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M7 9c1 2 1 4 0 6M11 9c1 2 1 4 0 6M15 9c1 2 1 4 0 6"/>',
    aod: '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M8 12l12-4M8 12l12 0M8 12l12 4"/>',
    pockels: '<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M12 2v5"/>',
    isolator: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 12h9M13 9l3 3-3 3"/>',
    koppler: '<rect x="3" y="8" width="8" height="8"/><path d="M11 12h10M3 12c-1 4 4 8 8 8"/>',
    blende: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
    verschluss: '<rect x="4" y="4" width="16" height="16"/><circle cx="12" cy="12" r="4"/>',
    messer: '<path d="M4 12h8l8-8M12 12v8"/>',
    falle: '<path d="M4 6l14 6-14 6z"/>',
    photodiode: '<rect x="6" y="5" width="12" height="14"/><circle cx="12" cy="12" r="3"/>',
    kamera: '<rect x="3" y="6" width="14" height="12"/><path d="M17 10l4-2v8l-4-2"/>',
    schirm: '<rect x="10" y="2" width="4" height="20"/>',
    gitter: '<path d="M8 3v18M11 3v18M14 3v18M17 3v18"/>',
    prisma: '<path d="M12 3l9 17H3z"/>',
    block: '<rect x="5" y="7" width="14" height="10"/>',
    halbzylinder: '<path d="M4 16h16a8 8 0 0 0-16 0z"/>',
    dicklinse: '<path d="M12 2c5 4 5 16 0 20c-5-4-5-16 0-20z"/>',
    tropfen: '<path d="M12 3c4 5 6.5 8.5 6.5 12a6.5 6.5 0 0 1-13 0c0-3.5 2.5-7 6.5-12z"/>',
    lichtleiter: '<path d="M4 21v-9a8 8 0 0 1 16 0v9"/><path d="M8.5 21v-9a3.5 3.5 0 0 1 7 0v9"/>',
    dichroit: '<path d="M5 19L19 5"/><path d="M2 12h20" stroke-dasharray="2.5 2"/><path d="M12 12v9"/>',
    zielscheibe: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    wand: '<rect x="9" y="3" width="6" height="18"/><path d="M9 9l6-3M9 14l6-3M9 19l6-3"/>'
  };
  function symbol(typ) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (SYMBOL[typ] || "") + "</svg>";
  }

  /* Palette je Modus */
  var PALETTE = {
    entdecken: ["laser", "weisslicht", "spiegel", "hohlspiegel", "linse", "dicklinse", "prisma", "tropfen", "lichtleiter", "block", "halbzylinder", "gitter",
      "polarisator", "welle", "bs", "dichroit", "schirm", "falle", "zielscheibe", "wand"],
    labor: ["laser", "faserquelle", "weisslicht", "spiegel", "dspiegel", "hohlspiegel", "retro", "linse", "welle", "polarisator", "pbs", "bs",
      "aom", "aod", "pockels", "isolator", "koppler", "blende", "verschluss", "messer", "photodiode", "kamera", "schirm", "falle",
      "gitter", "prisma", "block", "halbzylinder", "dicklinse", "tropfen", "lichtleiter", "dichroit", "zielscheibe", "wand"]
  };
  /* Bauteile, die quer im Strahl stehen (beim Einrasten mitgedreht) */
  var DURCH = { linse: 1, welle: 1, polarisator: 1, aom: 1, aod: 1, pockels: 1, isolator: 1, blende: 1, verschluss: 1, messer: 1, gitter: 1 };
  var EMPFANG = { koppler: 1, photodiode: 1, kamera: 1, schirm: 1, falle: 1, zielscheibe: 1 };
  /* Spiegelnde Bauteile: beim Einrasten auf 90° Umlenkung stellen */
  var SPIEGELND = { spiegel: 1, dspiegel: 1, dichroit: 1 };

  /* ---------------------------------------------------------------------
     Leuchten (Bloom) wie im Quanten-Labor, mit Gamma am Ende (PBR-Licht)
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
    "  if (uErste > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - 0.6, 0.0) / max(l, 1e-4); }",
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
    "  c *= 1.0 - 0.3 * dot(d, d) * 2.0;",
    "  c = pow(aces(c * 1.1), vec3(1.0 / 2.2));",
    "  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  /* Strahl als Band in der Tischebene: echte Breite 2w, aber mindestens
     uMinPx Pixel; Profil exp(−2 s²) quer, Ränder weich */
  var STRAHL_VS = [
    "attribute vec3 aSeite; attribute float aS; attribute float aBreite; attribute vec3 aFarbe; attribute float aWeg;",
    "uniform vec2 uAufl; uniform float uMinPx; uniform float uDick;",
    "varying vec3 vFarbe; varying float vS; varying float vDuenn; varying float vWeg;",
    "void main() {",
    "  vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
    "  vec4 o = projectionMatrix * modelViewMatrix * vec4(position + aSeite, 1.0);",
    "  vec2 sc = c.xy / c.w * uAufl * 0.5, so = o.xy / o.w * uAufl * 0.5;",
    "  float ppu = max(length(so - sc), 1e-4);",
    "  float wpx = aBreite * uDick * ppu;",
    "  float halb = max(wpx, uMinPx) / ppu;",
    "  vDuenn = clamp(uMinPx / max(wpx, 1e-3), 1.0, 6.0);",
    "  vec3 p = position + aSeite * aS * halb * 1.7;",
    "  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);",
    "  vFarbe = aFarbe; vS = aS * 1.7; vWeg = aWeg;",
    "}"
  ].join("\n");
  var STRAHL_FS = [
    "varying vec3 vFarbe; varying float vS; varying float vDuenn; varying float vWeg;",
    "uniform float uHell; uniform float uZeit; uniform float uKopf;",
    "void main() {",
    "  if (vWeg > uZeit) discard;",                               // Licht ist noch nicht angekommen
    "  float g = exp(-2.0 * vS * vS);",
    "  float kern = exp(-9.0 * vS * vS);",
    "  vec3 c = vFarbe * (g * 1.1 + kern * 0.9) * uHell;",
    "  c *= 1.0 + 4.0 * uKopf * exp(-(uZeit - vWeg) / 28.0);",  // heller Kopf des Lichtpulses
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");
  /* Lichtwelle am Strahl: Spitze des elektrischen Feldvektors
     E(s, t) = Re(Ẽ·e^{i(ks − ωt)}) = Re Ẽ·cos φ − Im Ẽ·sin φ mit φ = k(s − v t).
     position = Punkt auf der Strahlachse, aRe/aIm = Real- und Imaginärteil
     des komplexen Feldvektors (schon mit der Amplitude malgenommen),
     aSpitze = 0 auf der Achse, 1 an der Pfeilspitze. Unpolarisiertes Licht
     (aUnpol = 1) besteht aus kurzen Wellenzügen mit zufälliger Richtung:
     aRe und aIm sind dann die waagerechte und die senkrechte Achse. */
  var WELLE_VS = [
    "attribute vec3 aRe; attribute vec3 aIm; attribute float aSpitze; attribute float aWeg; attribute float aUnpol; attribute vec3 aFarbe; attribute float aZaun;",
    "uniform float uK; uniform float uVerschub; uniform float uZugL;",
    "varying vec3 vFarbe; varying float vWeg;",
    "void main() {",
    "  float ph = uK * (aWeg - uVerschub);",
    "  vec3 E;",
    "  if (aUnpol > 0.5) {",
    "    float zug = floor((aWeg - uVerschub) / uZugL);",
    "    float a = fract(sin(zug * 12.9898 + aRe.x * 0.001) * 43758.5453) * 3.14159265;",
    "    E = (cos(a) * aRe + sin(a) * aIm) * cos(ph);",
    "  } else E = aRe * cos(ph) - aIm * sin(ph);",
    "  vec3 p = position + aSpitze * E;",
    "  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);",
    "  vFarbe = aFarbe * (aZaun > 0.5 ? 0.38 : 1.0); vWeg = aWeg;",
    "}"
  ].join("\n");
  var WELLE_FS = [
    "varying vec3 vFarbe; varying float vWeg; uniform float uZeit;",
    "void main() { if (vWeg > uZeit) discard; gl_FragColor = vec4(vFarbe, 1.0); }"
  ].join("\n");
  var PUNKT_VS = [
    "attribute vec3 aFarbe; attribute float aGroesse; attribute float aWeg; uniform float uSkala; uniform float uZeit; varying vec3 vFarbe;",
    "void main() {",
    "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
    "  gl_PointSize = aWeg > uZeit ? 0.0 : clamp(aGroesse * uSkala / -mv.z, 2.0, 64.0);",
    "  gl_Position = projectionMatrix * mv; vFarbe = aFarbe;",
    "}"
  ].join("\n");
  var PUNKT_FS = [
    "varying vec3 vFarbe;",
    "void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard;",
    "  float a = exp(-r * 4.0) + 0.6 * exp(-r * 18.0); gl_FragColor = vec4(vFarbe * a, 1.0); }"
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
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    /* Nur Finger, keine Maus: eigene Bedienhinweise ohne Maustasten und
       Tastatur (Testbericht Nr. 13, 2026-12-24; passend zu .nur-finger im CSS) */
    var nurFinger = !!window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    var dpr = Math.min(window.devicePixelRatio || 1, grob ? 1.75 : 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.shadowMap.enabled = !grob;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    huelle.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    var cv = renderer.domElement;

    /* ----- Leuchten ----- */
    var gl2 = renderer.capabilities.isWebGL2;
    var hdr = !!(gl2 && (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float")));
    if (!hdr) { renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; }
    function zielBild(msaa) {
      var o = { type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: !!msaa, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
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
    var endMat = new THREE.ShaderMaterial({ uniforms: { tBild: { value: null }, tBloom: { value: null }, uBloom: { value: 0.85 } },
      vertexShader: VOLL_VS, fragmentShader: END_FS, depthTest: false, depthWrite: false });
    function zeichneVoll(mat, ziel) { viereck.material = mat; renderer.setRenderTarget(ziel || null); renderer.render(vollSzene, vollKam); }
    function rendere() {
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

    /* ----- Szene, Licht, Umgebung ----- */
    var szene = new THREE.Scene();
    var himmel = linFarbe("himmel-all");
    szene.background = himmel;
    var kamera = new THREE.PerspectiveCamera(34, 1.6, 5, 9000);

    (function umgebung() {
      var pm = new THREE.PMREMGenerator(renderer);
      var es = new THREE.Scene();
      var kugel = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
        side: THREE.BackSide,
        vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: "varying vec3 vP; void main(){ float h = vP.y*0.5+0.5; vec3 c = mix(vec3(0.02,0.022,0.03), vec3(0.22,0.25,0.3), smoothstep(0.3,1.0,h)); gl_FragColor = vec4(c,1.0); }"
      }));
      es.add(kugel);
      var lampe = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 6, 6.2) });
      [[0, 40, 0, 30, 1, 10], [-30, 25, 20, 2, 12, 20], [30, 22, -20, 2, 10, 24]].forEach(function (q) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(q[3], q[4], q[5]), lampe);
        m.position.set(q[0], q[1], q[2]);
        es.add(m);
      });
      szene.environment = pm.fromScene(es, 0.03).texture;
      pm.dispose();
    })();
    szene.add(new THREE.HemisphereLight(0xb8c4d8, 0x0a0b0d, 0.55));
    var sonne = new THREE.DirectionalLight(0xffffff, 1.5);
    sonne.position.set(-350, 900, 500);
    sonne.target.position.set(0, 0, 0);
    sonne.castShadow = true;
    sonne.shadow.mapSize.set(2048, 2048);
    var sc = sonne.shadow.camera;
    sc.left = -620; sc.right = 620; sc.top = 480; sc.bottom = -480; sc.near = 200; sc.far = 2200;
    sonne.shadow.bias = -0.0004;
    sonne.shadow.radius = 3;
    szene.add(sonne, sonne.target);

    /* ----- Materialien ----- */
    var MAT = {};
    function stoff(name, opt) {
      if (MAT[name]) return MAT[name];
      return (MAT[name] = new THREE.MeshStandardMaterial(opt));
    }
    var M = {
      elox: stoff("elox", { color: linFarbe("optik-elox"), roughness: 0.42, metalness: 0.55 }),
      matt: stoff("matt", { color: linFarbe("optik-matt"), roughness: 0.9, metalness: 0.1 }),
      stahl: stoff("stahl", { color: linFarbe("optik-stahl"), roughness: 0.26, metalness: 1 }),
      messing: stoff("messing", { color: linFarbe("optik-messing"), roughness: 0.32, metalness: 1 }),
      silber: stoff("silber", { color: linFarbe("optik-silber"), roughness: 0.04, metalness: 1 }),
      diel: stoff("diel", { color: linFarbe("optik-dielektrisch"), roughness: 0.03, metalness: 0.92 }),
      gold: stoff("gold", { color: linFarbe("optik-gold"), roughness: 0.1, metalness: 1 }),
      glas: stoff("glas", { color: linFarbe("optik-glas"), roughness: 0.02, metalness: 0.1, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 }),
      schirm: stoff("schirm", { color: linFarbe("optik-schirm").multiplyScalar(0.42), roughness: 0.95, metalness: 0 }),
      aom: stoff("aom", { color: linFarbe("optik-aom"), roughness: 0.38, metalness: 0.6 }),
      aod: stoff("aod", { color: linFarbe("optik-aod"), roughness: 0.32, metalness: 0.8 }),
      sensor: stoff("sensor", { color: linFarbe("optik-sensor"), roughness: 0.2, metalness: 0.3 }),
      stecker: stoff("stecker", { color: linFarbe("optik-stecker"), roughness: 0.5, metalness: 0.1 }),
      fsm: stoff("fsm", { color: linFarbe("optik-faser-sm"), roughness: 0.6, metalness: 0 }),
      fpm: stoff("fpm", { color: linFarbe("optik-faser-pm"), roughness: 0.6, metalness: 0 }),
      fmm: stoff("fmm", { color: linFarbe("optik-faser-mm"), roughness: 0.6, metalness: 0 })
    };
    var greifMat = new THREE.MeshBasicMaterial();
    var kanteMat = new THREE.LineBasicMaterial({ color: linFarbe("optik-glas"), transparent: true, opacity: 0.55 });
    var akzent = U.farbe("labor");

    /* ----- Tisch: Lochrasterplatte ----- */
    var tisch = (function () {
      var g = new THREE.Group();
      var px = 2.4, W = Math.round((TISCH.b + 30) * px), Hh = Math.round((TISCH.t + 30) * px);
      var cnv = document.createElement("canvas");
      cnv.width = W; cnv.height = Hh;
      var c = cnv.getContext("2d");
      c.fillStyle = css("optik-tisch");
      c.fillRect(0, 0, W, Hh);
      // feine Schleifspuren
      for (var i = 0; i < 2600; i++) {
        var y = Math.random() * Hh;
        c.fillStyle = "rgba(255,255,255," + (Math.random() * 0.025).toFixed(3) + ")";
        c.fillRect(0, y, W, 1);
      }
      var loch = css("optik-loch");
      for (var gx = -TISCH.b / 2 + 12.5; gx < TISCH.b / 2; gx += 25) {
        for (var gz = -TISCH.t / 2 + 12.5; gz < TISCH.t / 2; gz += 25) {
          var cx = (gx + TISCH.b / 2 + 15) * px, cy = (gz + TISCH.t / 2 + 15) * px;
          c.beginPath(); c.arc(cx, cy, 3.6 * px, 0, 7); c.fillStyle = "rgba(255,255,255,0.08)"; c.fill();
          c.beginPath(); c.arc(cx, cy, 3.0 * px, 0, 7); c.fillStyle = loch; c.fill();
        }
      }
      var tex = new THREE.CanvasTexture(cnv);
      tex.colorSpace = THREE.SRGBColorSpace;                    // Canvas-Farben sind sRGB
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      var oben = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0.45, color: 0xb0b0b0 });
      var seite = new THREE.MeshStandardMaterial({ color: linFarbe("optik-elox"), roughness: 0.6, metalness: 0.4 });
      var platte = new THREE.Mesh(new THREE.BoxGeometry(TISCH.b + 30, TISCH.dicke, TISCH.t + 30), [seite, seite, oben, seite, seite, seite]);
      platte.position.y = -TISCH.dicke / 2;
      platte.receiveShadow = true;
      g.add(platte);
      // Unterbau, der ins Dunkel ausläuft
      var fuss = new THREE.Mesh(new THREE.BoxGeometry(TISCH.b + 10, 300, TISCH.t + 10), M.matt);
      fuss.position.y = -TISCH.dicke - 150;
      g.add(fuss);
      return g;
    })();
    szene.add(tisch);

    /* ---------------------------------------------------------------------
       Bauteile als 3D-Körper (lokal: x = Achse a, z = Seite s, y = oben)
       --------------------------------------------------------------------- */
    function zyl(r, h, mat, achse) {
      var m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), mat);
      if (achse === "x") m.rotation.z = Math.PI / 2;
      if (achse === "z") m.rotation.x = Math.PI / 2;
      m.castShadow = true; m.receiveShadow = true;
      return m;
    }
    function kiste(x, y, z, mat) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat);
      m.castShadow = true; m.receiveShadow = true;
      return m;
    }
    /* Stangenhalter, Stange und Fuß bis zur Höhe oben */
    function sockel(g, oben, x) {
      x = x || 0;
      var fuss = kiste(22, 4, 44, M.elox); fuss.position.set(x, 2, 0); g.add(fuss);
      var halter = zyl(8.5, 32, M.elox); halter.position.set(x, 4 + 16, 0); g.add(halter);
      var h = Math.max(4, oben - 36);
      var st = zyl(6.3, h, M.stahl); st.position.set(x, 36 + h / 2, 0); g.add(st);
      var schraube = zyl(2.2, 8, M.stahl, "x"); schraube.position.set(x - 10, 26, 0); g.add(schraube);
    }
    function glasKante(geo, g, mesh) {
      var k = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), kanteMat);
      if (mesh) { k.position.copy(mesh.position); k.rotation.copy(mesh.rotation); }
      g.add(k);
    }
    function linsenProfil(f, r) {
      var pts = [], n = 14, wolb = Math.min(4, Math.max(0.8, 120 / Math.abs(f))), rand = 1.2;
      for (var i = 0; i <= n; i++) {
        var y = r * i / n, x = f > 0 ? rand + wolb * (1 - (y / r) * (y / r)) : rand + 0.6 + wolb * 0.6 * (y / r) * (y / r);
        pts.push(new THREE.Vector2(y, x));
      }
      for (var j = n; j >= 0; j--) pts.push(new THREE.Vector2(r * j / n, -pts[j].y));
      return new THREE.LatheGeometry(pts, 32);
    }

    var BAU = {
      laser: function (g, c) {
        var gehaeuse = kiste(100, 38, 40, M.elox); gehaeuse.position.set(0, H, 0); g.add(gehaeuse);
        var rippen = kiste(80, 6, 34, M.matt); rippen.position.set(-6, H + 22, 0); g.add(rippen);
        var front = zyl(9, 6, M.stahl, "x"); front.position.set(51, H, 0); g.add(front);
        var lam = c.p.lam, f = spektralLinear(lam);
        var leuchte = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 1, 20),
          new THREE.MeshBasicMaterial({ color: c.p.an ? new THREE.Color(f[0] * 3, f[1] * 3, f[2] * 3) : 0x111111 }));
        leuchte.rotation.z = Math.PI / 2; leuchte.position.set(54.2, H, 0); g.add(leuchte);
        var streifen = kiste(30, 1, 41, new THREE.MeshStandardMaterial({ color: new THREE.Color(f[0], f[1], f[2]).multiplyScalar(0.5), roughness: 0.5 }));
        streifen.position.set(20, H + 19.6, 0); g.add(streifen);
        var block = kiste(86, H - 19, 36, M.elox); block.position.set(0, (H - 19) / 2, 0); g.add(block);
      },
      weisslicht: function (g, c) {
        var rohr = zyl(22, 70, M.elox, "x"); rohr.position.set(-4, H, 0); g.add(rohr);
        var kappe = zyl(24, 6, M.stahl, "x"); kappe.position.set(32, H, 0); g.add(kappe);
        var br = c.p.breite || 0;
        if (br > 30) {                                            // breites Bündel: Kollimator-Fenster davor
          var vorsatz = kiste(10, 46, br + 12, M.elox); vorsatz.position.set(40, H, 0); g.add(vorsatz);
          var unten2 = kiste(12, H - 23, 20, M.elox); unten2.position.set(40, (H - 23) / 2, 0); g.add(unten2);
        }
        var spalt = kiste(1.5, br > 30 ? 34 : 30, Math.max(3, br), new THREE.MeshBasicMaterial({ color: c.p.an ? new THREE.Color(3, 2.8, 2.5) : 0x111111 }));
        spalt.position.set(br > 30 ? 45.5 : 35.5, H, 0); g.add(spalt);
        var kuehl = kiste(40, 10, 30, M.matt); kuehl.position.set(-8, H + 24, 0); g.add(kuehl);
        sockel(g, H - 22);
      },
      faserquelle: function (g, c) { BAU.koppler(g, c); },
      koppler: function (g, c) {
        var block = kiste(16, 30, 30, M.elox); block.position.set(0, H, 0); g.add(block);
        var platte = kiste(5, 34, 34, M.elox); platte.position.set(-10, H, 0); g.add(platte);
        var rohr = zyl(6.5, 10, M.elox, "x"); rohr.position.set(13, H, 0); g.add(rohr);
        var linse = zyl(4.5, 0.6, M.glas, "x"); linse.position.set(18.2, H, 0); g.add(linse);
        var st = zyl(4, 10, M.stecker, "x"); st.position.set(-17, H, 0); g.add(st);
        for (var k = 0; k < 3; k++) {
          var kn = zyl(3, 9, M.messing, "x");
          kn.position.set(-16, H + (k === 0 ? 13 : -13), k === 2 ? 13 : -13 + (k === 1 ? 26 : 0));
          g.add(kn);
        }
        sockel(g, H - 17);
      },
      spiegel: function (g, c) {
        var D = c.p.d || 25.4, R = D / 2;
        var mat = c.p.beschichtung === "gold" ? M.gold : c.p.beschichtung === "silber" ? M.silber : M.diel;
        if (c.p.beidseitig) {
          // beidseitig verspiegelt: Scheibe in einem schmalen Ring, beide Seiten frei
          var vorn = zyl(R, 0.5, mat, "x"); vorn.position.set(0.3, H, 0); g.add(vorn);
          var hinten = zyl(R, 0.5, mat, "x"); hinten.position.set(-0.3, H, 0); g.add(hinten);
          var reif = new THREE.Mesh(new THREE.TorusGeometry(R + 0.8, 1.4, 8, 40), M.elox);
          reif.rotation.y = Math.PI / 2; reif.position.set(0, H, 0); g.add(reif);
          sockel(g, H - R - 1.5);
          return;
        }
        var platte = kiste(8, D + 10, D + 10, M.elox); platte.position.set(-10, H, 0); g.add(platte);
        var ring = zyl(R + 1.6, 6, M.elox, "x"); ring.position.set(-3.5, H, 0); g.add(ring);
        var flaeche = zyl(R, 0.6, mat, "x"); flaeche.position.set(-0.3, H, 0); g.add(flaeche);
        var k1 = zyl(2.6, 12, M.messing, "x"); k1.position.set(-19, H + R, R); g.add(k1);
        var k2 = zyl(2.6, 12, M.messing, "x"); k2.position.set(-19, H - R, -R); g.add(k2);
        sockel(g, H - R - 5, -10);
      },
      dspiegel: function (g, c) {
        var sg = c.p.seite === "-" ? -1 : 1;
        var platte = kiste(8, 34, 34, M.elox); platte.position.set(-10, H, 0); g.add(platte);
        var halb = new THREE.Mesh(new THREE.CylinderGeometry(12.7, 12.7, 2, 28, 1, false, 0, Math.PI), M.silber);
        halb.rotation.z = Math.PI / 2;
        halb.rotation.y = sg > 0 ? 0 : Math.PI;
        halb.position.set(-1, H, 0);
        g.add(halb);
        sockel(g, H - 17, -10);
      },
      hohlspiegel: function (g, c) {
        var D = c.p.d || 25.4, R = c.p.R, th = Math.asin(Math.min(0.99, D / 2 / R));
        var kappe = new THREE.Mesh(new THREE.SphereGeometry(R, 36, 6, 0, Math.PI * 2, 0, th),
          new THREE.MeshStandardMaterial({ color: linFarbe("optik-dielektrisch"), metalness: 0.95, roughness: 0.04, side: THREE.DoubleSide }));
        kappe.rotation.z = Math.PI / 2;
        kappe.position.set(R, H, 0);
        g.add(kappe);
        var ring = zyl(D / 2 + 1.6, 7, M.elox, "x"); ring.position.set(-4, H, 0); g.add(ring);
        var platte = kiste(8, D + 10, D + 10, M.elox); platte.position.set(-11, H, 0); g.add(platte);
        var k1 = zyl(2.6, 12, M.messing, "x"); k1.position.set(-20, H + D / 2, D / 2); g.add(k1);
        var k2 = zyl(2.6, 12, M.messing, "x"); k2.position.set(-20, H - D / 2, -D / 2); g.add(k2);
        sockel(g, H - D / 2 - 5, -11);
      },
      retro: function (g, c) {
        for (var sg = -1; sg <= 1; sg += 2) {
          var p = kiste(1.5, 26, 20, M.silber);
          p.position.set(7, H, sg * 7);
          p.rotation.y = sg * Math.PI / 4;
          g.add(p);
        }
        var basis = kiste(24, 4, 30, M.elox); basis.position.set(4, H - 15, 0); g.add(basis);
        sockel(g, H - 17, 4);
      },
      linse: function (g, c) {
        var D = c.p.d || 25.4, R = D / 2;
        var fass = new THREE.Mesh(new THREE.CylinderGeometry(R + 3.5, R + 3.5, 8, 32, 1, true), M.elox);
        fass.rotation.z = Math.PI / 2; fass.position.set(0, H, 0); g.add(fass);
        var ringGeo = new THREE.RingGeometry(R * 0.92, R + 3.5, 32);
        [-4, 4].forEach(function (x) {
          var r = new THREE.Mesh(ringGeo, M.elox); r.rotation.y = Math.PI / 2; r.position.set(x, H, 0); g.add(r);
        });
        var geo = linsenProfil(c.p.f, R * 0.93);
        var l = new THREE.Mesh(geo, M.glas);
        if (c.p.zylinder) { l.scale.set(1, 1, c.p.zylinder === "t" ? 1 : 1); }
        l.rotation.z = Math.PI / 2; l.position.set(0, H, 0); g.add(l);
        sockel(g, H - R - 3);
      },
      welle: function (g, c, teile) {
        var ring = zyl(18, 9, M.elox, "x"); ring.position.set(0, H, 0); g.add(ring);
        var platte = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 9.4, 28),
          new THREE.MeshStandardMaterial({ color: c.typ === "polarisator" ? 0x121418 : linFarbe("optik-glas"), transparent: true, opacity: c.typ === "polarisator" ? 0.75 : 0.35, roughness: 0.1, metalness: 0.3 }));
        platte.rotation.z = Math.PI / 2; platte.position.set(0, H, 0); g.add(platte);
        var a = (c.p.achse || 0) * GRAD;
        var strich = kiste(0.6, 28, 1.2, new THREE.MeshBasicMaterial({ color: 0xdcdcdc }));
        strich.position.set(4.9, H, 0);
        strich.rotation.x = -(Math.PI / 2 - a);
        g.add(strich);
        teile.strich = strich;                                    // dreht sich mit, ohne Neubau (Motor)
        if (c.p.motor) {                                          // Motor-Drehhalter: Gehäuse mit Zahnrad oben
          var mot = kiste(12, 14, 16, M.elox); mot.position.set(-2, H + 25, 0); g.add(mot);
          var rad = zyl(6, 3, M.messing, "x"); rad.position.set(5.5, H + 25, 0); g.add(rad);
        } else {
          var nase = kiste(4, 4, 4, M.messing); nase.position.set(0, H + 20, 0); g.add(nase);
        }
        sockel(g, H - 18);
      },
      polarisator: function (g, c, teile) { BAU.welle(g, c, teile); },
      pockels: function (g, c) {
        var r = zyl(14, 44, M.stahl, "x"); r.position.set(0, H, 0); g.add(r);
        [-22, 22].forEach(function (x) { var k = zyl(15, 3, M.elox, "x"); k.position.set(x, H, 0); g.add(k); });
        var hv = zyl(3.5, 12, M.messing); hv.position.set(0, H + 19, 0); g.add(hv);
        var b = kiste(40, 6, 26, M.elox); b.position.set(0, H - 17, 0); g.add(b);
        sockel(g, H - 20);
      },
      isolator: function (g, c) {
        var r = zyl(17, 54, M.elox, "x"); r.position.set(0, H, 0); g.add(r);
        [-28, 28].forEach(function (x) { var k = zyl(12, 4, M.stahl, "x"); k.position.set(x, H, 0); g.add(k); });
        var band = zyl(17.4, 8, M.messing, "x"); band.position.set(6, H, 0); g.add(band);
        var b = kiste(48, 8, 30, M.elox); b.position.set(0, H - 20, 0); g.add(b);
        sockel(g, H - 24);
      },
      aom: function (g, c) {
        var aod = c.typ === "aod";
        var kor = kiste(aod ? 44 : 38, aod ? 26 : 22, aod ? 30 : 26, aod ? M.aod : M.aom);
        kor.position.set(0, H, 0); g.add(kor);
        var fenster = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.2, metalness: 0.4 });
        [-1, 1].forEach(function (sg) {
          var f = kiste(0.8, 7, 9, fenster); f.position.set(sg * ((aod ? 22 : 19) + 0.3), H, 0); g.add(f);
        });
        var K = c.p.schall === "-" ? -1 : 1;                       // Wandler gegenüber der Schallrichtung
        var sma = zyl(3.2, 10, M.gold, "z"); sma.position.set(0, H + 2, -K * ((aod ? 15 : 13) + 5)); g.add(sma);
        var b = kiste(30, 8, 30, M.elox); b.position.set(0, H - (aod ? 17 : 15), 0); g.add(b);
        sockel(g, H - (aod ? 21 : 19));
      },
      aod: function (g, c) { BAU.aom(g, c); },
      blende: function (g, c) {
        var aussen = zyl(22, 7, M.elox, "x"); aussen.position.set(0, H, 0); g.add(aussen);
        var lamellen = new THREE.Mesh(new THREE.RingGeometry(Math.max(0.2, c.p.d / 2), 17, 40),
          new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.8, roughness: 0.35, side: THREE.DoubleSide }));
        lamellen.rotation.y = Math.PI / 2;
        [-3.6, 3.6].forEach(function (x) { var l = lamellen.clone(); l.position.set(x, H, 0); g.add(l); });
        var hebel = zyl(1.6, 10, M.messing); hebel.position.set(0, H + 26, 6); g.add(hebel);
        sockel(g, H - 22);
      },
      verschluss: function (g, c) {
        var k = kiste(14, 44, 44, M.elox); k.position.set(0, H, 0); g.add(k);
        var oeff = c.p.oeffnung / 2;
        var dunkel = new THREE.Mesh(new THREE.CircleGeometry(oeff, 32), new THREE.MeshBasicMaterial({ color: c.p.offen ? 0x000000 : 0x6b6f77, side: THREE.DoubleSide }));
        dunkel.rotation.y = Math.PI / 2;
        [-7.1, 7.1].forEach(function (x) { var d = dunkel.clone(); d.position.set(x, H, 0); g.add(d); });
        var kabel = zyl(2, 30, M.matt); kabel.position.set(0, H + 30, 14); g.add(kabel);
        sockel(g, H - 22);
      },
      messer: function (g, c) {
        var tisch1 = kiste(26, 10, 40, M.elox); tisch1.position.set(0, 5, 0); g.add(tisch1);
        var schraube = zyl(3.5, 14, M.messing, "z"); schraube.position.set(0, 8, 26); g.add(schraube);
        var arm = kiste(4, H - 4, 4, M.stahl);
        var sg = c.p.seite === "-" ? -1 : 1, kante = c.p.kante || 0;
        arm.position.set(0, 10 + (H - 14) / 2, kante + sg * 12); g.add(arm);
        var klinge = kiste(0.4, 18, 22, M.silber);
        klinge.position.set(0, H, kante + sg * 11); g.add(klinge);
      },
      falle: function (g, c) {
        var r = zyl(12, 24, M.matt, "x"); r.position.set(0, H, 0); g.add(r);
        var rand = new THREE.Mesh(new THREE.RingGeometry(6, 12, 28), M.elox);
        rand.rotation.y = Math.PI / 2; rand.position.set(12.1, H, 0); g.add(rand);
        sockel(g, H - 12);
      },
      photodiode: function (g, c) {
        var k = kiste(12, 26, 26, M.elox); k.position.set(-2, H, 0); g.add(k);
        var s = zyl(Math.max(1.2, c.p.flaeche / 2), 0.6, M.sensor, "x"); s.position.set(4.2, H, 0); g.add(s);
        var bnc = zyl(3, 8, M.stahl); bnc.position.set(-2, H + 17, 0); g.add(bnc);
        sockel(g, H - 13, -2);
      },
      kamera: function (g, c) {
        var k = kiste(32, 30, 30, M.elox); k.position.set(-6, H, 0); g.add(k);
        var ring = zyl(10, 6, M.stahl, "x"); ring.position.set(13, H, 0); g.add(ring);
        var s = kiste(0.4, 6, 8, M.sensor); s.position.set(10, H, 0); g.add(s);
        var usb = kiste(8, 4, 10, M.matt); usb.position.set(-24, H, 0); g.add(usb);
        sockel(g, H - 15, -6);
      },
      schirm: function (g, c, teile) {
        var b = c.p.b || 80;
        var karte = kiste(2, 70, b, M.schirm); karte.position.set(-1.2, H, 0); g.add(karte);
        var cnv = document.createElement("canvas");
        cnv.width = Math.min(1024, Math.round(b * 4)); cnv.height = 280;
        var tex = new THREE.CanvasTexture(cnv);
        tex.colorSpace = THREE.SRGBColorSpace;
        // deckend und heller als 1, damit die Flecken leuchten (Bloom), statt im Weiß zu verschwinden
        var bild = new THREE.Mesh(new THREE.PlaneGeometry(b, 70), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: new THREE.Color(2.4, 2.4, 2.4) }));
        bild.rotation.y = Math.PI / 2; bild.position.set(0.05, H, 0);
        g.add(bild);
        teile.schirm = { cnv: cnv, tex: tex, b: b, mesh: bild };
        var halter = kiste(10, 12, Math.min(b, 40), M.elox); halter.position.set(-3, H - 41, 0); g.add(halter);
        sockel(g, H - 47, -3);
      },
      gitter: function (g, c) {
        var cnv = document.createElement("canvas"); cnv.width = 128; cnv.height = 128;
        var x = cnv.getContext("2d"), gr = x.createLinearGradient(0, 0, 128, 128);
        ["#ff5a7a", "#ffd25a", "#5aff9a", "#5ab0ff", "#c45aff"].forEach(function (f, i) { gr.addColorStop(i / 4, f); });
        x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
        var t = new THREE.CanvasTexture(cnv);
        t.colorSpace = THREE.SRGBColorSpace;
        var p = new THREE.Mesh(new THREE.PlaneGeometry(25, 25), new THREE.MeshStandardMaterial({ map: t, metalness: 0.9, roughness: 0.15, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
        p.rotation.y = Math.PI / 2; p.position.set(0, H, 0); g.add(p);
        var rahmenG = kiste(4, 30, 4, M.elox); rahmenG.position.set(0, H, 14); g.add(rahmenG);
        var r2 = rahmenG.clone(); r2.position.z = -14; g.add(r2);
        var unten = kiste(6, 4, 32, M.elox); unten.position.set(0, H - 15, 0); g.add(unten);
        sockel(g, H - 17);
      },
      glas: function (g, c, teile) {
        var shape = new THREE.Shape(), F = O.KATALOG[c.typ].flaechen(c), R = O.rahmen(c);
        var lok = function (p) { var d = O.vSub(p, R.m); return [O.vDot(d, R.a), O.vDot(d, R.s)]; };
        if (c.typ === "prisma" || c.typ === "block") {
          F.forEach(function (f, i) {
            var a = lok(O.vAdd(f.m, O.vSk(f.t, -f.halb)));
            if (i === 0) shape.moveTo(a[0], a[1]); else shape.lineTo(a[0], a[1]);
          });
        } else if (c.typ === "halbzylinder") {
          var r = c.p.r;
          shape.moveTo(-r, 0); shape.lineTo(r, 0);
          shape.absarc(0, 0, r, 0, Math.PI, false);
        } else {
          var Rk = Math.max(c.p.R, c.p.d / 2 + 0.5), h = c.p.d / 2, sag = Rk - Math.sqrt(Rk * Rk - h * h), dk = 2 * sag + 1;
          var hw = Math.asin(h / Rk), m1 = Rk - dk / 2;
          shape.absarc(m1, 0, Rk, Math.PI - hw, Math.PI + hw, false);
          shape.absarc(-m1, 0, Rk, -hw, hw, false);
        }
        var hoehe = 30;
        var geo = new THREE.ExtrudeGeometry(shape, { depth: hoehe, bevelEnabled: false, curveSegments: 36 });
        geo.rotateX(Math.PI / 2);
        geo.translate(0, H + hoehe / 2, 0);
        var mat = M.glas.clone();
        if (c.p.glas === "wasser") { mat.color = linFarbe("optik-glas").multiplyScalar(0.8); mat.opacity = 0.14; }
        var m = new THREE.Mesh(geo, mat);
        g.add(m);
        glasKante(geo, g);
        var basis = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 4, 28), M.elox);
        basis.position.set(0, H - hoehe / 2 - 2, 0); g.add(basis);
        sockel(g, H - hoehe / 2 - 4);
      },
      tropfen: function (g, c) {
        var r = c.p.r || 40;
        var mat = M.glas.clone();
        mat.color = linFarbe("optik-glas").multiplyScalar(0.85);
        mat.opacity = 0.16;
        var kugel = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat);
        kugel.position.set(0, H, 0); g.add(kugel);
        // Schnittkreis in Strahlhöhe: in dieser Ebene wird gerechnet
        var ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.3, 6, 120), new THREE.MeshBasicMaterial({ color: linFarbe("optik-glas"), transparent: true, opacity: 0.5 }));
        ring.rotation.x = Math.PI / 2; ring.position.set(0, H, 0); g.add(ring);
        var h = H - r;
        if (h > 6) { var st = zyl(1.4, h, M.stahl); st.position.set(0, h / 2 + 2, 0); g.add(st); }
        var fuss = zyl(10, 3, M.elox); fuss.position.set(0, 1.5, 0); g.add(fuss);
      },
      lichtleiter: function (g, c) {
        var Rm = c.p.R, d = Math.min(c.p.dicke, Rm * 1.5), hw = c.p.bogen / 2 * GRAD;
        var ri = Math.max(Rm - d / 2, 0.5), ra = Rm + d / 2;
        var shape = new THREE.Shape();
        shape.absarc(-Rm, 0, ra, -hw, hw, false);
        shape.absarc(-Rm, 0, ri, hw, -hw, true);
        var geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: Math.max(24, Math.round(c.p.bogen / 3)) });
        geo.rotateX(Math.PI / 2);
        geo.translate(0, H + d / 2, 0);
        var mat = M.glas.clone(); mat.opacity = 0.32;
        var m = new THREE.Mesh(geo, mat); g.add(m);
        glasKante(geo, g);
        sockel(g, H - d / 2);
      },
      dichroit: function (g, c) {
        var ring = zyl(14.5, 5, M.elox, "x"); ring.position.set(-3, H, 0); g.add(ring);
        var spiegelt = c.p.art === "lang" ? (c.p.kante + 700) / 2 : (c.p.kante + 400) / 2;
        var f = spektralLinear(Math.max(400, Math.min(700, spiegelt)));
        var schicht = new THREE.Mesh(new THREE.CylinderGeometry(12.7, 12.7, 1, 32),
          new THREE.MeshStandardMaterial({ color: new THREE.Color(f[0], f[1], f[2]).lerp(new THREE.Color(1, 1, 1), 0.25), metalness: 0.85, roughness: 0.08, transparent: true, opacity: 0.7 }));
        schicht.rotation.z = Math.PI / 2; schicht.position.set(0, H, 0); g.add(schicht);
        sockel(g, H - 15, -3);
      },
      zielscheibe: function (g, c, teile) {
        var r = (c.p.d || 20) / 2 + 3;
        var cnv = document.createElement("canvas"); cnv.width = cnv.height = 128;
        var x = cnv.getContext("2d"), farbe = css("labor") || "#8fd0ff";
        for (var i = 5; i >= 1; i--) {
          x.beginPath(); x.arc(64, 64, i * 12.6, 0, 7);
          x.fillStyle = i % 2 ? farbe : "#0b0e16"; x.fill();
        }
        var tex = new THREE.CanvasTexture(cnv);
        tex.colorSpace = THREE.SRGBColorSpace;
        var mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0, 0, 0), roughness: 0.6, metalness: 0.1 });
        var scheibe = new THREE.Mesh(new THREE.CircleGeometry(r, 48), mat);
        scheibe.position.set(1.6, H, 0); scheibe.rotation.y = Math.PI / 2; g.add(scheibe);
        var hinten = new THREE.Mesh(new THREE.CircleGeometry(r, 48), mat);
        hinten.position.set(-1.6, H, 0); hinten.rotation.y = -Math.PI / 2; g.add(hinten);
        var rand = zyl(r + 1, 3, M.elox, "x"); rand.position.set(0, H, 0); g.add(rand);
        // Ring auf dem Tisch: von oben sichtbar (Draufsicht), leuchtet beim Treffer mit
        var boden = new THREE.Mesh(new THREE.RingGeometry(r + 4, r + 9, 48), mat);
        boden.rotation.x = -Math.PI / 2; boden.position.set(0, 0.6, 0); g.add(boden);
        teile.scheibe = mat;
        sockel(g, H - r);
      },
      wand: function (g, c) {
        var b = c.p.b || 100, t = c.p.t || 10, h = H + 30;
        var w = kiste(t, h, b, M.elox); w.position.set(0, h / 2, 0); g.add(w);
        var kante = kiste(t + 1, 2, b + 1, new THREE.MeshStandardMaterial({ color: linFarbe("labor").multiplyScalar(0.12), roughness: 0.7 }));
        kante.position.set(0, h + 1, 0); g.add(kante);
      },
      pbs: function (g, c) {
        var S = c.p.s || 12.7;
        var geo = new THREE.BoxGeometry(S, S, S);
        var w = new THREE.Mesh(geo, M.glas); w.position.set(0, H, 0); g.add(w);
        glasKante(geo, g, w);
        var diag = new THREE.Mesh(new THREE.PlaneGeometry(S * Math.SQRT2, S),
          new THREE.MeshStandardMaterial({ color: c.typ === "pbs" ? 0xb4c8ff : 0xe0e0e0, metalness: 0.9, roughness: 0.1, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }));
        diag.position.set(0, H, 0);
        diag.rotation.y = Math.PI / 4;                            // Diagonale von (−a,−s) nach (+a,+s)
        g.add(diag);
        var tisch2 = kiste(S + 8, 4, S + 8, M.elox); tisch2.position.set(0, H - S / 2 - 2, 0); g.add(tisch2);
        sockel(g, H - S / 2 - 4);
      },
      bs: function (g, c) { BAU.pbs(g, c); }
    };
    ["prisma", "block", "halbzylinder", "dicklinse"].forEach(function (t) { BAU[t] = BAU.glas; });

    /* ---------------------------------------------------------------------
       Zustand
       --------------------------------------------------------------------- */
    var Z = {
      aufbau: { bauteile: [], tisch: { b: TISCH.b, t: TISCH.t } },
      aufbauId: null, modus: "labor",
      auswahl: null, strahl: null, platz: null,
      erg: null, rueck: [], vor: [],
      raster: 12.5, magnet: true, dicke: 1, polZeigen: false, verschub: 0, zeit: 0, namen: false, nebel: false,
      kam: { ziel: new THREE.Vector3(0, 0, 40), abstand: 1350, az: 0, hoehe: 52 * GRAD },
      kamZiel: null, draufsicht: false,
      reiter: "bauteil", zeit: 0
    };
    var objekte = {};                                            // id → { gruppe, teile, schild }
    var naechsteNr = 1;

    function katalog(c) { return O.KATALOG[c.typ]; }
    function groesseVon(c) { var K = katalog(c); return K.groesseVon ? K.groesseVon(c) : (K.groesse || [30, 30]); }
    function bauteil(id) { for (var i = 0; i < Z.aufbau.bauteile.length; i++) if (Z.aufbau.bauteile[i].id === id) return Z.aufbau.bauteile[i]; return null; }
    function name(c) { return c ? (c.name || katalog(c).kurz) : ""; }
    function neueId() {
      var id;
      do { id = "t" + (naechsteNr++); } while (bauteil(id));
      return id;
    }
    function neuerName(typ) {
      var K = O.KATALOG[typ], n = 1, kurz = K.kurz;
      var namen = {};
      Z.aufbau.bauteile.forEach(function (c) { namen[name(c)] = 1; });
      while (namen[kurz + " " + n]) n++;
      return kurz + " " + n;
    }

    /* ---------------------------------------------------------------------
       DOM: Rahmen, Kopf, Palette, Seite
       --------------------------------------------------------------------- */
    var rahmen = el("div", "qlab-rahmen olab-rahmen");          // Grundstil des Quanten-Labors (Messgerät)
    buehne.parentNode.insertBefore(rahmen, buehne);
    var kopf = el("div", "spiel-leiste olab-kopf");
    var haupt = el("div", "olab-haupt");
    var palette = el("div", "spiel-leiste olab-palette");
    var mitte = el("div", "olab-mitte");
    var seite = el("div", "spiel-leiste olab-seite");
    rahmen.append(kopf, haupt);
    haupt.append(palette, mitte, seite);
    mitte.appendChild(buehne);

    /* Kopf: Modus | Aufbau | Rückgängig | Leeren | Link */
    var modusBox = el("div", "spiel-segment olab-modus");
    var modusKnoepfe = {};
    [["entdecken", "Entdecken"], ["labor", "Labor"]].forEach(function (m) {
      var k = el("button", "uni-wahl-knopf", m[1]);
      k.type = "button";
      k.addEventListener("click", function () { setzeModus(m[0], true); });
      modusKnoepfe[m[0]] = k;
      modusBox.appendChild(k);
    });
    var versucheKnopf = el("button", "uni-knopf olab-versuche");
    versucheKnopf.type = "button";
    versucheKnopf.setAttribute("aria-haspopup", "dialog");
    versucheKnopf.setAttribute("aria-expanded", "false");
    versucheKnopf.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1"/></svg>' +
      '<span class="olab-versuche-wort">Versuche</span><span class="olab-versuche-titel"></span>';
    versucheKnopf.title = "Fertige Versuche ansehen und laden";
    versucheKnopf.addEventListener("click", function () { galerieZeigen(galerie.hidden); });
    function knopf(text, titel, klick, klasse) {
      var k = el("button", "uni-knopf" + (klasse ? " " + klasse : ""));
      k.type = "button";
      k.innerHTML = text;
      if (titel) { k.title = titel; k.setAttribute("aria-label", titel); }
      k.addEventListener("click", klick);
      return k;
    }
    var rueckKnopf = knopf("↶", "Rückgängig (Strg+Z)", function () { rueckgaengig(); });
    var vorKnopf = knopf("↷", "Wiederholen (Strg+Y)", function () { wiederholen(); });
    var leerKnopf = knopf("Leeren", "Alle Bauteile entfernen", function () {
      merke(); Z.aufbau.bauteile = []; Z.aufbauId = null; Z.auswahl = null; Z.strahl = null;
      syncAlle(); neu(); seiteNeu(); hudNeu(); aufbauListeNeu();
    });
    var linkKnopf = knopf("Link", "Aufbau als Link kopieren", function () { linkKopieren(); });
    var kopfLuecke = el("span", "olab-luecke");
    kopf.append(versucheKnopf, modusBox, kopfLuecke, rueckKnopf, vorKnopf, leerKnopf, linkKnopf);

    /* Palette: Gruppen zum Aufklappen (Stand in localStorage), Suche */
    var paletteKnoepfe = {};
    var PAL_SPEICHER = "optik-labor-palette";
    var palOffen = {};
    try { palOffen = JSON.parse(localStorage.getItem(PAL_SPEICHER) || "{}") || {}; } catch (e) { palOffen = {}; }
    function paletteNeu() {
      palette.innerHTML = "";
      paletteKnoepfe = {};
      var kopfP = el("div", "olab-pal-kopf");
      kopfP.appendChild(el("p", "spiel-tafel-titel olab-pal-titel", "BAUTEILE"));
      var suche = el("input", "olab-pal-suche");
      suche.type = "search";
      suche.placeholder = "Bauteil suchen …";
      suche.setAttribute("aria-label", "Bauteil suchen");
      kopfP.appendChild(suche);
      palette.appendChild(kopfP);
      var liste = PALETTE[Z.modus], gruppen = [];
      O.GRUPPEN.forEach(function (gr) {
        var typen = liste.filter(function (t) { return O.KATALOG[t] && O.KATALOG[t].gruppe === gr.id; });
        if (!typen.length) return;
        var box = el("details", "olab-pal-gruppe");
        box.open = palOffen[gr.id] === undefined ? gr.id === "quelle" : !!palOffen[gr.id];
        var sum = el("summary", "olab-pal-name");
        sum.appendChild(el("span", "olab-pal-gname", gr.name));
        var mini = el("span", "olab-pal-mini");
        mini.setAttribute("aria-hidden", "true");
        typen.slice(0, 4).forEach(function (t) { var i = el("i"); i.innerHTML = symbol(t); mini.appendChild(i); });
        sum.appendChild(mini);
        sum.appendChild(el("span", "olab-pal-zahl", String(typen.length)));
        box.appendChild(sum);
        box.addEventListener("toggle", function () {
          if (suche.value.trim()) return;                      // beim Suchen nicht merken
          palOffen[gr.id] = box.open;
          try { localStorage.setItem(PAL_SPEICHER, JSON.stringify(palOffen)); } catch (e) { /* privat */ }
        });
        var raster = el("div", "olab-pal-raster");
        var knoepfe = [];
        typen.forEach(function (t) {
          var K = O.KATALOG[t];
          var k = el("button", "uni-wahl-knopf olab-pal-knopf");
          k.type = "button";
          var nm = t === "koppler" ? "Glasfaser" : K.name;
          k.innerHTML = symbol(t) + "<span>" + nm + "</span>";
          k.title = K.info;
          k.setAttribute("aria-pressed", Z.platz === t ? "true" : "false");
          k.addEventListener("click", function () { platziere(Z.platz === t ? null : t); });
          k.dataset.such = (nm + " " + K.kurz + " " + gr.name).toLowerCase();
          paletteKnoepfe[t] = k;
          knoepfe.push(k);
          raster.appendChild(k);
        });
        box.appendChild(raster);
        palette.appendChild(box);
        gruppen.push({ box: box, knoepfe: knoepfe, id: gr.id });
      });
      suche.addEventListener("input", function () {
        var q = suche.value.trim().toLowerCase();
        gruppen.forEach(function (g) {
          var treffer = 0;
          g.knoepfe.forEach(function (k) { var ja = !q || k.dataset.such.indexOf(q) >= 0; k.hidden = !ja; if (ja) treffer++; });
          g.box.hidden = !treffer;
          if (q) g.box.open = true;
          else g.box.open = palOffen[g.id] === undefined ? g.id === "quelle" : !!palOffen[g.id];
        });
      });
    }

    /* Overlays auf der Bühne */
    var hud = el("div", "olab-hud");
    var hudKopf = el("p", "olab-hud-kopf", "OPTIK-LABOR");
    var hudTitel = el("p", "olab-hud-titel", "");
    var hudText = el("p", "olab-hud-text", "");
    var hudZiel = el("p", "olab-ziel", "");
    var hudMehr = el("button", "olab-hud-mehr", "Beschreibung");
    hudMehr.type = "button";
    hudMehr.addEventListener("click", function () { hud.classList.toggle("olab-hud-offen"); });
    hud.append(hudKopf, hudTitel, hudText, hudMehr, hudZiel);
    var werkzeug = el("div", "olab-werkzeug");
    var ansichtKnopf = knopf("Draufsicht", "Zwischen 3D-Ansicht und Draufsicht wechseln (T)", function () { draufsicht(!Z.draufsicht); }, "olab-ecke");
    var heimKnopf = knopf('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>', "Ansicht zurücksetzen", function () { ansichtZurueck(); }, "olab-ecke");
    var vollKnopf = knopf('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>', "Vollbild (F)", function () { vollbild(); }, "olab-ecke");
    var lichtKnopf = knopf('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 4.5v15l12-7.5z"/></svg>', "Licht neu einschalten, in Zeitlupe (L)", function () { lichtAn(true); }, "olab-ecke");
    werkzeug.append(lichtKnopf, ansichtKnopf, heimKnopf, vollKnopf);
    var tipp = el("div", "olab-tipp");
    tipp.setAttribute("aria-hidden", "true");
    var hinweis = el("p", "olab-hinweis", "");
    var schildBox = el("div", "olab-schilder");
    var schirmBox = el("div", "olab-schirmbilder");
    // Mülleimer neben dem ausgewählten Bauteil (Lage setzt muellLage() in jedem Bild)
    var MUELL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5M10 11v5.5M14 11v5.5"/></svg>';
    var muellKnopf = knopf(MUELL_SVG, "Bauteil entfernen (Entf)", function () { if (Z.auswahl) loesche(Z.auswahl); buehne.focus({ preventScroll: true }); }, "olab-muell");
    muellKnopf.hidden = true;
    buehne.append(hud, werkzeug, tipp, hinweis, schildBox, schirmBox, muellKnopf);
    var schilder = new U.Beschriftungen(schildBox);

    /* Galerie der Versuche: über der Bühne, Laien-Versuche vorn */
    var galerie = el("div", "olab-galerie");
    galerie.hidden = true;
    galerie.setAttribute("role", "dialog");
    galerie.setAttribute("aria-label", "Versuche");
    mitte.appendChild(galerie);
    var galerieGebaut = false, skizzenWarte = [];
    function karte(A, klein) {
      var k = el("button", "olab-karte" + (klein ? " olab-karte-klein" : ""));
      k.type = "button";
      k.dataset.id = A.id;
      var bild = el("canvas", "olab-karte-bild");
      bild.setAttribute("aria-hidden", "true");
      k.append(bild, el("span", "olab-karte-titel", A.titel), el("span", "olab-karte-text", A.kurz || ""));
      k.addEventListener("click", function () { galerieZeigen(false); ladeAufbau(A.id, true); });
      skizzenWarte.push({ cnv: bild, A: A });
      return k;
    }
    function galerieBauen() {
      galerieGebaut = true;
      galerie.innerHTML = "";
      var innen = el("div", "olab-gal-innen");
      var gk = el("div", "olab-gal-kopf");
      gk.appendChild(el("p", "olab-gal-titel", "Versuche"));
      var zu = knopf("✕", "Schließen (Esc)", function () { galerieZeigen(false); }, "olab-gal-zu");
      gk.appendChild(zu);
      innen.appendChild(gk);
      var teile = [
        ["entdecken", "Zum Staunen", "Laden, zusehen, anfassen. Jedes Bauteil lässt sich verschieben und drehen."],
        ["spiel", "Knobeln", "Lenk den Laser mit Spiegeln ins Ziel."]
      ];
      teile.forEach(function (t) {
        var sek = el("div", "olab-gal-teil");
        sek.append(el("p", "olab-gal-h", t[1]), el("p", "olab-gal-unter", t[2]));
        var raster = el("div", "olab-gal-raster");
        AUF.liste.forEach(function (A) { if (A.gruppe === t[0]) raster.appendChild(karte(A)); });
        sek.appendChild(raster);
        innen.appendChild(sek);
      });
      var profi = el("details", "olab-gal-profi");
      var ps = el("summary", "");
      var zahlLabor = AUF.liste.filter(function (A) { return A.gruppe === "labor"; }).length;
      ps.append(el("span", "olab-gal-h", "Für Fortgeschrittene: echte Laboraufbauten"), el("span", "olab-pal-zahl", String(zahlLabor)));
      profi.appendChild(ps);
      profi.appendChild(el("p", "olab-gal-unter", "Glasfasern, Akustooptik, Interferometer und die AOM-Doppelpässe aus einem Quantenoptik-Labor. Mit allen Messwerten, Strahltaillen und Polarisationen."));
      var rl = el("div", "olab-gal-raster olab-gal-raster-klein");
      AUF.liste.forEach(function (A) { if (A.gruppe === "labor") rl.appendChild(karte(A, true)); });
      profi.appendChild(rl);
      if (Z.modus === "labor") profi.open = true;
      innen.appendChild(profi);
      galerie.appendChild(innen);
    }
    /* Skizze eines Aufbaus von oben: echte Strahlverfolgung, 2D gezeichnet */
    function skizze(cnv, A) {
      var W = 240, Hh = 140, dpr = Math.min(2, window.devicePixelRatio || 1);
      cnv.width = W * dpr; cnv.height = Hh * dpr;
      var x = cnv.getContext("2d");
      x.scale(dpr, dpr);
      x.fillStyle = css("himmel-all") || "#03040a";
      x.fillRect(0, 0, W, Hh);
      x.globalAlpha = 0.45;
      x.fillStyle = css("optik-tisch") || "#1a1d24";
      x.fillRect(5, 5, W - 10, Hh - 10);
      x.globalAlpha = 1;
      var auf, erg;
      try { auf = AUF.baue(A.id); erg = O.verfolge(auf, { maxSeg: 2500 }); } catch (e) { return; }
      var m = Math.min((W - 10) / TISCH.b, (Hh - 10) / TISCH.t);
      var px = function (p) { return [W / 2 + p[0] * m, Hh / 2 + p[1] * m]; };
      // Bauteile als Umrisse
      auf.bauteile.forEach(function (c) {
        var K = O.KATALOG[c.typ], gr = K.groesseVon ? K.groesseVon(c) : (K.groesse || [20, 20]);
        var q = px([c.x, c.z]);
        x.save(); x.translate(q[0], q[1]); x.rotate(c.w * GRAD);
        x.fillStyle = K.glas ? "rgba(170,205,255,0.28)" : "rgba(210,215,225,0.42)";
        if (c.typ === "tropfen") { x.beginPath(); x.arc(0, 0, c.p.r * m, 0, 7); x.fill(); }
        else x.fillRect(-gr[0] * m / 2, -gr[1] * m / 2, Math.max(1.5, gr[0] * m), Math.max(1.5, gr[1] * m));
        x.restore();
      });
      // Strahlen, additiv
      var Pref = 0;
      erg.segmente.forEach(function (g) { if (!g.s.weiss) Pref = Math.max(Pref, g.s.P0); });
      x.globalCompositeOperation = "lighter";
      x.lineCap = "round";
      erg.segmente.forEach(function (seg) {
        var s = seg.s, L = sichtL(seg);
        if (L <= 0) return;
        var f = spektralSRGB(s.lam), a;
        if (s.weiss) {
          var q = bauteilIn(auf, s.quelle), nf = q && q.p.farben ? q.p.farben : 18;
          a = Math.min(1, Math.pow(s.P / s.P0, 0.45) * 1.8 / nf);
        } else a = Math.min(1, 0.15 + 0.85 * Math.pow(s.P / (Pref || 1), 0.4));
        if (a < 0.02) return;
        x.strokeStyle = "rgba(" + Math.round(255 * f[0]) + "," + Math.round(255 * f[1]) + "," + Math.round(255 * f[2]) + "," + a.toFixed(3) + ")";
        x.lineWidth = s.weiss ? 1 : 1.4;
        var p0 = px(s.p), p1 = px([s.p[0] + s.d[0] * L, s.p[1] + s.d[1] * L]);
        x.beginPath(); x.moveTo(p0[0], p0[1]); x.lineTo(p1[0], p1[1]); x.stroke();
      });
      x.globalCompositeOperation = "source-over";
    }
    function bauteilIn(auf, id) { for (var i = 0; i < auf.bauteile.length; i++) if (auf.bauteile[i].id === id) return auf.bauteile[i]; return null; }
    function skizzenZeichnen() {
      if (!skizzenWarte.length || galerie.hidden) return;
      var t0 = performance.now();
      while (skizzenWarte.length && performance.now() - t0 < 14) { var j = skizzenWarte.shift(); skizze(j.cnv, j.A); }
      if (skizzenWarte.length) requestAnimationFrame(skizzenZeichnen);
    }
    function galerieZeigen(an) {
      if (an && !galerieGebaut) galerieBauen();
      galerie.hidden = !an;
      versucheKnopf.setAttribute("aria-expanded", an ? "true" : "false");
      rahmen.classList.toggle("olab-galerie-offen", an);
      if (an) {
        galerie.querySelectorAll(".olab-karte").forEach(function (k) { k.setAttribute("aria-current", k.dataset.id === Z.aufbauId ? "true" : "false"); });
        requestAnimationFrame(skizzenZeichnen);
        var akt = galerie.querySelector('.olab-karte[aria-current="true"]') || galerie.querySelector(".olab-karte");
        if (akt) {
          var pr = akt.closest("details");
          if (pr) pr.open = true;
          akt.focus({ preventScroll: true });
          akt.scrollIntoView({ block: "nearest" });
        }
      } else versucheKnopf.focus({ preventScroll: true });
    }
    galerie.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); galerieZeigen(false); } });

    /* Seite: Reiter */
    var reiterBox = el("div", "spiel-segment olab-reiter");
    var reiterKnoepfe = {};
    var seitenInhalt = el("div", "olab-seiten-inhalt");
    [["bauteil", "Bauteil"], ["strahl", "Strahl"], ["mess", "Messwerte"], ["rechner", "Rechner"]].forEach(function (r) {
      var k = el("button", "uni-wahl-knopf", r[1]);
      k.type = "button";
      k.addEventListener("click", function () { Z.reiter = r[0]; seiteNeu(); });
      reiterKnoepfe[r[0]] = k;
      reiterBox.appendChild(k);
    });
    var anzeigeBox = el("div", "olab-anzeigen"), polSchalter = null;
    function schalter(text, an, aendern) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      b.setAttribute("aria-pressed", an ? "true" : "false");
      b.innerHTML = '<span class="uni-schalter-bahn"><span class="uni-schalter-knopf"></span></span><span class="uni-schalter-text"></span>';
      b.querySelector(".uni-schalter-text").textContent = text;
      b.addEventListener("click", function () {
        var neuW = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", neuW ? "true" : "false");
        aendern(neuW);
      });
      return b;
    }
    anzeigeBox.append(
      schalter("Namen", Z.namen, function (v) { Z.namen = v; schilderNeu(); anfordern(); }),
      polSchalter = schalter("Lichtwelle", Z.polZeigen, function (v) { Z.polZeigen = v; strahlenNeu(); anfordern(); }),
      schalter("Strahl dicker", Z.dicke > 1, function (v) { Z.dicke = v ? 3 : 1; anfordern(); }),
      schalter("Am Strahl einrasten", Z.magnet, function (v) { Z.magnet = v; })
    );
    seite.append(reiterBox, seitenInhalt, anzeigeBox);

    /* ---------------------------------------------------------------------
       Verlauf (Rückgängig) und Speichern
       --------------------------------------------------------------------- */
    function schnappschuss() { return JSON.stringify(Z.aufbau.bauteile); }
    function merke() {
      Z.rueck.push(schnappschuss());
      if (Z.rueck.length > 80) Z.rueck.shift();
      Z.vor = [];
    }
    function rueckgaengig() {
      if (!Z.rueck.length) return;
      Z.vor.push(schnappschuss());
      Z.aufbau.bauteile = JSON.parse(Z.rueck.pop());
      if (Z.auswahl && !bauteil(Z.auswahl)) Z.auswahl = null;
      syncAlle(); neu(); seiteNeu();
    }
    function wiederholen() {
      if (!Z.vor.length) return;
      Z.rueck.push(schnappschuss());
      Z.aufbau.bauteile = JSON.parse(Z.vor.pop());
      if (Z.auswahl && !bauteil(Z.auswahl)) Z.auswahl = null;
      syncAlle(); neu(); seiteNeu();
    }
    var speicherZeit = 0;
    function speichere() {
      clearTimeout(speicherZeit);
      speicherZeit = setTimeout(function () {
        try {
          localStorage.setItem(SPEICHER, JSON.stringify({ bauteile: Z.aufbau.bauteile, id: Z.aufbauId, modus: Z.modus }));
        } catch (e) { /* privat */ }
      }, 400);
    }
    function linkKopieren() {
      var txt = JSON.stringify(Z.aufbau.bauteile.map(function (c) {
        return { i: c.id, t: c.typ, x: +c.x.toFixed(2), z: +c.z.toFixed(2), w: +c.w.toFixed(4), v: c.tv ? +c.tv.toFixed(3) : undefined, n: c.name, p: c.p };
      }));
      var code = btoa(unescape(encodeURIComponent(txt)));
      var url = location.href.split("#")[0] + "#a=" + code;
      var fertig = function () { zeigeHinweis("Link kopiert. Wer ihn öffnet, sieht genau diesen Aufbau.", 3000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(fertig, function () { location.hash = "a=" + code; zeigeHinweis("Link steht jetzt in der Adresszeile.", 3000); });
      else { location.hash = "a=" + code; zeigeHinweis("Link steht jetzt in der Adresszeile.", 3000); }
    }
    function ausLink(code) {
      try {
        var arr = JSON.parse(decodeURIComponent(escape(atob(code))));
        return arr.map(function (q) {
          var K = O.KATALOG[q.t];
          var p = {}; for (var k in K.standard) p[k] = K.standard[k];
          for (var k2 in q.p) p[k2] = q.p[k2];
          return { id: q.i, typ: q.t, x: q.x, z: q.z, w: q.w, tv: q.v || 0, name: q.n, p: p };
        }).filter(function (c) { return O.KATALOG[c.typ]; });
      } catch (e) { return null; }
    }

    /* ---------------------------------------------------------------------
       3D-Körper der Bauteile anlegen und nachführen
       --------------------------------------------------------------------- */
    var bauGruppe = new THREE.Group();
    szene.add(bauGruppe);
    var faserGruppe = new THREE.Group();
    szene.add(faserGruppe);

    function baueKoerper(c) {
      var alt = objekte[c.id];
      if (alt) { bauGruppe.remove(alt.gruppe); entsorge(alt.gruppe); }
      var g = new THREE.Group(), teile = {};
      var f = BAU[c.typ];
      if (f) f(g, c, teile);
      // unsichtbarer Greifkasten: auch dünne Bauteile (Schirm, Klinge) lassen sich gut fassen
      var gr = groesseVon(c);
      var greif = new THREE.Mesh(new THREE.BoxGeometry(Math.max(gr[0], 24), H + 20, Math.max(gr[1], 24)), greifMat);
      greif.position.y = (H + 20) / 2;
      greif.visible = false;
      g.add(greif);
      g.userData.id = c.id;
      g.traverse(function (o) { o.userData.id = c.id; });
      bauGruppe.add(g);
      var schild = alt ? alt.schild : schilder.neu(name(c), "olab-schild");
      if (alt) schild.el.querySelector(".uni-schild-text").textContent = name(c);
      objekte[c.id] = { gruppe: g, teile: teile, schild: schild, typ: c.typ, sig: koerperSig(c) };
      lageSetzen(c);
    }
    function koerperSig(c) {
      var dreht = c.typ === "welle" || c.typ === "polarisator";
      return c.typ + JSON.stringify(c.p, function (k, v) { return k === "drift" || (dreht && k === "achse") ? undefined : v; }) + (c.name || "");
    }
    function entsorge(g) {
      g.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        if (o.material && !o.material.__geteilt) {
          var ms = Array.isArray(o.material) ? o.material : [o.material];
          ms.forEach(function (m) { if (Object.values(M).indexOf(m) < 0 && m !== kanteMat && m !== greifMat) { if (m.map) m.map.dispose(); m.dispose(); } });
        }
      });
    }
    function lageSetzen(c) {
      var o = objekte[c.id];
      if (!o) return;
      o.gruppe.position.set(c.x, 0, c.z);
      o.gruppe.rotation.y = -c.w * GRAD;
      if (o.teile.strich) o.teile.strich.rotation.x = -(Math.PI / 2 - (c.p.achse || 0) * GRAD);
    }
    function syncAlle() {
      var da = {};
      Z.aufbau.bauteile.forEach(function (c) {
        da[c.id] = 1;
        var o = objekte[c.id];
        if (!o || o.sig !== koerperSig(c)) baueKoerper(c);
        else lageSetzen(c);
      });
      Object.keys(objekte).forEach(function (id) {
        if (!da[id]) {
          bauGruppe.remove(objekte[id].gruppe);
          entsorge(objekte[id].gruppe);
          schildBox.removeChild(objekte[id].schild.el);
          schilder.liste.splice(schilder.liste.indexOf(objekte[id].schild), 1);
          delete objekte[id];
        }
      });
      fasernNeu();
      auswahlNeu();
    }

    /* Glasfaser-Kabel zwischen zwei Kopplern (oder vom Tisch weg) */
    function fasernNeu() {
      while (faserGruppe.children.length) {
        var k = faserGruppe.children.pop();
        k.geometry.dispose();
      }
      var fertig = {};
      Z.aufbau.bauteile.forEach(function (c) {
        if (c.typ !== "koppler" && c.typ !== "faserquelle") return;
        if (fertig[c.id]) return;
        var fa = O.faser(c.p.faser);
        var mat = fa.art === "pm" ? M.fpm : fa.art === "mm" ? M.fmm : M.fsm;
        var R = O.rahmen(c);
        var hinten = function (cc) { var r = O.rahmen(cc); return [cc.x - r.a[0] * 22, cc.z - r.a[1] * 22, r]; };
        var a = hinten(c), pts = [];
        pts.push(new THREE.Vector3(a[0], H, a[1]));
        pts.push(new THREE.Vector3(a[0] - R.a[0] * 30, H + 10, a[1] - R.a[1] * 30));
        var p = c.p.partner ? bauteil(c.p.partner) : null;
        if (p) {
          fertig[p.id] = 1;
          var b = hinten(p);
          var mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, abst = Math.hypot(a[0] - b[0], a[1] - b[1]);
          pts.push(new THREE.Vector3(mx, H + 40 + abst * 0.12, mz));
          pts.push(new THREE.Vector3(b[0] - b[2].a[0] * 30, H + 10, b[1] - b[2].a[1] * 30));
          pts.push(new THREE.Vector3(b[0], H, b[1]));
        } else {
          // zum nächsten Tischrand und hinunter
          var rx = TISCH.b / 2 + 40, rz = TISCH.t / 2 + 40;
          var dx = c.x > 0 ? rx - c.x : c.x + rx, dz = c.z > 0 ? rz - c.z : c.z + rz;
          var ziel = dx < dz ? [Math.sign(c.x || 1) * rx, c.z] : [c.x, Math.sign(c.z || 1) * rz];
          pts.push(new THREE.Vector3((a[0] + ziel[0]) / 2, H + 30, (a[1] + ziel[1]) / 2));
          pts.push(new THREE.Vector3(ziel[0], 5, ziel[1]));
          pts.push(new THREE.Vector3(ziel[0] * 1.02, -120, ziel[1] * 1.02));
        }
        var kurve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
        var rohr = new THREE.Mesh(new THREE.TubeGeometry(kurve, 80, 1.6, 8, false), mat);
        rohr.castShadow = true;
        faserGruppe.add(rohr);
      });
    }

    /* Auswahl-Ring mit Drehgriff */
    var auswahlRing = new THREE.Mesh(new THREE.RingGeometry(1, 1.04, 64), new THREE.MeshBasicMaterial({ color: akzent, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
    auswahlRing.rotation.x = -Math.PI / 2;
    auswahlRing.position.y = 0.6;
    auswahlRing.visible = false;
    szene.add(auswahlRing);
    var griff = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: akzent }));
    griff.visible = false;
    griff.userData.griff = true;
    szene.add(griff);
    var griffLinie = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]),
      new THREE.LineBasicMaterial({ color: akzent, transparent: true, opacity: 0.6 }));
    griffLinie.visible = false;
    szene.add(griffLinie);
    var geist = null;
    function auswahlNeu() {
      var c = Z.auswahl ? bauteil(Z.auswahl) : null;
      auswahlRing.visible = griff.visible = griffLinie.visible = !!c;
      if (!c) return;
      var gr = groesseVon(c), r = Math.max(gr[0], gr[1]) / 2 + 16;
      auswahlRing.scale.set(r, r, 1);
      auswahlRing.position.set(c.x, 0.6, c.z);
      var R = O.rahmen(c);
      griff.position.set(c.x + R.a[0] * (r + 10), H, c.z + R.a[1] * (r + 10));
      var s = Math.max(3.5, Z.kam.abstand / 260);
      griff.scale.set(s, s, s);
      var pos = griffLinie.geometry.attributes.position;
      pos.setXYZ(0, c.x, H, c.z);
      pos.setXYZ(1, griff.position.x, H, griff.position.z);
      pos.needsUpdate = true;
    }
    var muellP = new THREE.Vector3();
    function muellLage() {
      var c = Z.auswahl ? bauteil(Z.auswahl) : null;
      var ziehen = zug && (zug.art === "drehen" || zug.art === "zwei" || zug.bewegt);
      if (!c || ziehen || Z.platz) { muellKnopf.hidden = true; return; }
      // rechte obere Ecke des Auswahlrings auf dem Bildschirm
      var gr = groesseVon(c), r = Math.max(gr[0], gr[1]) / 2 + 16;
      var maxX = -Infinity, minY = Infinity, sichtbar = false;
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * 2 * Math.PI;
        muellP.set(c.x + r * Math.cos(a), 0.6, c.z + r * Math.sin(a)).project(kamera);
        if (muellP.z > 1) continue;
        sichtbar = true;
        maxX = Math.max(maxX, (muellP.x + 1) / 2 * groesse.b);
        minY = Math.min(minY, (1 - muellP.y) / 2 * groesse.h);
      }
      if (!sichtbar) { muellKnopf.hidden = true; return; }
      muellKnopf.hidden = false;
      var x = Math.max(4, Math.min(groesse.b - 40, maxX - 6));
      var y = Math.max(4, Math.min(groesse.h - 40, minY - 30));
      muellKnopf.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    }

    /* ---------------------------------------------------------------------
       Strahlen zeichnen
       --------------------------------------------------------------------- */
    var strahlMat = new THREE.ShaderMaterial({
      uniforms: { uAufl: { value: new THREE.Vector2(1, 1) }, uMinPx: { value: 1.6 }, uDick: { value: 1 }, uHell: { value: 1 }, uZeit: { value: 1e9 }, uKopf: { value: 0 } },
      vertexShader: STRAHL_VS, fragmentShader: STRAHL_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    var strahlMesh = new THREE.Mesh(new THREE.BufferGeometry(), strahlMat);
    strahlMesh.frustumCulled = false;
    strahlMesh.renderOrder = 5;
    szene.add(strahlMesh);
    var auswahlStrahl = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      uniforms: { uAufl: strahlMat.uniforms.uAufl, uMinPx: { value: 4 }, uDick: strahlMat.uniforms.uDick, uHell: { value: 0.6 }, uZeit: strahlMat.uniforms.uZeit, uKopf: { value: 0 } },
      vertexShader: STRAHL_VS, fragmentShader: STRAHL_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    }));
    auswahlStrahl.frustumCulled = false;
    auswahlStrahl.renderOrder = 4;
    szene.add(auswahlStrahl);
    var punktMat = new THREE.ShaderMaterial({ uniforms: { uSkala: { value: 300 }, uZeit: strahlMat.uniforms.uZeit }, vertexShader: PUNKT_VS, fragmentShader: PUNKT_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    var punkte = new THREE.Points(new THREE.BufferGeometry(), punktMat);
    punkte.frustumCulled = false;
    punkte.renderOrder = 6;
    szene.add(punkte);
    /* Lichtwelle: Wellenlänge und Tempo sind stark vergrößert bzw. verlangsamt
       (echt: 0,5 µm und 3·10⁸ m/s), sonst sähe man nichts */
    var WELLE_L = 30, WELLE_V = 22;                              // mm und mm/s
    var welleMat = new THREE.ShaderMaterial({
      uniforms: { uK: { value: 2 * Math.PI / WELLE_L }, uVerschub: { value: 0 }, uZugL: { value: 1.6 * WELLE_L }, uZeit: strahlMat.uniforms.uZeit },
      vertexShader: WELLE_VS, fragmentShader: WELLE_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    var polLinien = new THREE.LineSegments(new THREE.BufferGeometry(), welleMat);
    polLinien.frustumCulled = false;
    szene.add(polLinien);

    /* Spektralfarben aus OptikPhysik.lamFarbe sind sRGB-Werte; der Shader
       rechnet linear (Tonemapping und Gamma kommen am Ende). Ohne diese
       Umrechnung würde rotes Laserlicht beim Überstrahlen gelb. */
    function linear(f) {
      return f.map(function (v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    }
    var IR_FARBE = (function () { var c = linFarbe("optik-ir"); return [c.r, c.g, c.b]; })();
    function spektralSRGB(lam) {                                 // für Canvas und HTML
      if (lam > 720 || lam < 380) { var c = U.farbe("optik-ir"); return [c.r, c.g, c.b]; }
      return O.lamFarbe(lam);
    }
    function spektralLinear(lam) { return lam > 720 || lam < 380 ? IR_FARBE : linear(O.lamFarbe(lam)); }
    /* Weißabgleich: Die Summe der (linearen) Spektralfarben ist warm, im
       Mittel etwa 0,48 / 0,42 / 0,31. Weißlicht wird darum je Kanal
       ausgeglichen und durch die Zahl der Farben geteilt, so ergibt das
       übereinanderliegende Bündel ein ruhiges Weiß statt Überstrahlung. */
    var WEISS_ABGLEICH = [1 / 0.482, 1 / 0.415, 1 / 0.309];
    function strahlFarbe(s, Pref) {
      var f = spektralLinear(s.lam);
      if (s.weiss) {
        var q = s.quelle ? bauteil(s.quelle) : null, nf = q && q.p.farben ? q.p.farben : 18;
        var ns = q && q.p.strahlen ? q.p.strahlen : 1;
        // breite Bündel etwas dunkler, sonst überstrahlt die Fläche (wirkt wie Blendung)
        var hw = Math.pow(Math.max(s.P / s.P0, 0), 0.6) * 1.15 / nf / (1 + 0.08 * (ns - 1));
        return [f[0] * WEISS_ABGLEICH[0] * hw, f[1] * WEISS_ABGLEICH[1] * hw, f[2] * WEISS_ABGLEICH[2] * hw];
      }
      var rel = s.P / Pref;
      var hell = Math.min(1.2, 0.05 + 1.05 * Math.pow(Math.max(rel, 0), 0.42)) * 1.3;
      return [f[0] * hell, f[1] * hell, f[2] * hell];
    }
    /* Proben längs eines Segments: dichter, wo sich die Breite ändert */
    function proben(seg) {
      var s = seg.s, L = seg.L, z = [0, L];
      if (!s.weiss && L > 1) {
        var lamm = s.lam * 1e-6, ta = O.tailleVonQ(s.qt, lamm, s.m2, s.n);
        var zw = ta.bis, zR = Math.max(ta.zR, 1e-3);
        var n = 24;
        for (var i = -n; i <= n; i++) {
          var q = zw + zR * Math.sinh(i / n * 5);
          if (q > 0 && q < L) z.push(q);
        }
        for (var j = 1; j < 8; j++) z.push(L * j / 8);
      }
      z.sort(function (a, b) { return a - b; });
      return z;
    }
    /* Sichtbare Länge: Strahlen ohne Ziel enden kurz hinter dem Tischrand */
    function sichtL(seg) {
      if (seg.treffer) return seg.L;
      var s = seg.s, bx = TISCH.b / 2 + 15, bz = TISCH.t / 2 + 15, L = seg.L;
      if (s.d[0] > 1e-9) L = Math.min(L, (bx - s.p[0]) / s.d[0]);
      if (s.d[0] < -1e-9) L = Math.min(L, (-bx - s.p[0]) / s.d[0]);
      if (s.d[1] > 1e-9) L = Math.min(L, (bz - s.p[1]) / s.d[1]);
      if (s.d[1] < -1e-9) L = Math.min(L, (-bz - s.p[1]) / s.d[1]);
      return Math.max(L, 0);
    }
    /* Lichtweg bis zum Anfang jedes Segments (für die Animation „Licht an“):
       Weg des Eltern-Segments plus dessen Länge */
    function wegStarts(erg) {
      var st = new Float32Array(erg.segmente.length);
      erg.segmente.forEach(function (seg, i) {
        var e = seg.s.elternSeg;
        st[i] = e !== undefined && e < i ? st[e] + erg.segmente[e].L : 0;
      });
      return st;
    }
    function baueBand(segs, Pref, faktor, start) {
      var pos = [], seite = [], ss = [], br = [], fa = [], idx = [], wg = [];
      segs.forEach(function (seg) {
        var s = seg.s;
        var col = strahlFarbe(s, Pref);
        if (faktor) col = [col[0] * faktor, col[1] * faktor, col[2] * faktor];
        var sv = [-s.d[1], 0, s.d[0]];
        var zs = proben({ s: s, L: sichtL(seg) });
        // Weißlicht-Bündel: Strahlen etwa ein Drittel so breit wie ihr Abstand, damit man
        // die einzelnen Strahlen sieht und das Bündel nicht zu einem Block überstrahlt
        var weissBreite = 0.25;
        if (s.weiss) {
          var q = s.quelle ? bauteil(s.quelle) : null;
          if (q && q.p.strahlen > 1) weissBreite = Math.max(0.25, Math.min(3, 0.15 * q.p.breite / (q.p.strahlen - 1)));
        }
        var basis = pos.length / 3;
        for (var i = 0; i < zs.length; i++) {
          var z = zs[i], b = O.strahlBei(seg, z);
          var x = s.p[0] + s.d[0] * z, zz = s.p[1] + s.d[1] * z, y = H + b.y;
          var w = s.weiss ? weissBreite : Math.min(b.wt, 30);
          var weg = (start ? start[seg.nr] : 0) + z;
          for (var k = -1; k <= 1; k += 2) {
            pos.push(x, y, zz); seite.push(sv[0], sv[1], sv[2]); ss.push(k); br.push(w); fa.push(col[0], col[1], col[2]); wg.push(weg);
          }
          if (i > 0) {
            var a = basis + (i - 1) * 2;
            idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
          }
        }
      });
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("aSeite", new THREE.Float32BufferAttribute(seite, 3));
      g.setAttribute("aS", new THREE.Float32BufferAttribute(ss, 1));
      g.setAttribute("aBreite", new THREE.Float32BufferAttribute(br, 1));
      g.setAttribute("aFarbe", new THREE.Float32BufferAttribute(fa, 3));
      g.setAttribute("aWeg", new THREE.Float32BufferAttribute(wg, 1));
      g.setIndex(idx);
      return g;
    }
    function strahlenNeu() {
      var erg = Z.erg;
      if (!erg) return;
      var Pref = 0;
      erg.segmente.forEach(function (g) { if (!g.s.weiss) Pref = Math.max(Pref, g.s.P0); });
      Pref = Pref || 1;
      var start = wegStarts(erg);
      Z.wegEnde = 0;
      Z.ankunft = {};
      erg.segmente.forEach(function (seg) {
        var e = start[seg.nr] + sichtL(seg);
        if (e > Z.wegEnde) Z.wegEnde = e;
        if (seg.treffer) {
          var id = seg.treffer.f.c.id, a = start[seg.nr] + seg.L;
          if (Z.ankunft[id] === undefined || a < Z.ankunft[id]) Z.ankunft[id] = a;
        }
      });
      strahlMesh.geometry.dispose();
      strahlMesh.geometry = baueBand(erg.segmente, Pref, 0, start);
      // Auswahl
      auswahlStrahl.geometry.dispose();
      var sel = Z.strahl !== null && erg.segmente[Z.strahl] ? [erg.segmente[Z.strahl]] : [];
      auswahlStrahl.geometry = baueBand(sel, Pref, 0.5, start);
      auswahlStrahl.material.uniforms.uHell.value = 0.8;
      // Leuchtpunkte, wo Strahlen auftreffen
      var pp = [], pf = [], pg = [], pw = [];
      erg.segmente.forEach(function (seg) {
        if (!seg.treffer) return;
        pw.push(start[seg.nr] + seg.L);
        var col = strahlFarbe(seg.s, Pref), b = O.strahlBei(seg, seg.L);
        pp.push(seg.ende[0], H + b.y, seg.ende[1]);
        var k = seg.s.weiss ? 2.5 : 0.55;
        pf.push(col[0] * k, col[1] * k, col[2] * k);
        pg.push(seg.s.weiss ? 5 : Math.min(26, 7 + 9 * Math.min(b.wt, 2)));
      });
      var gp = new THREE.BufferGeometry();
      gp.setAttribute("position", new THREE.Float32BufferAttribute(pp, 3));
      gp.setAttribute("aFarbe", new THREE.Float32BufferAttribute(pf, 3));
      gp.setAttribute("aGroesse", new THREE.Float32BufferAttribute(pg, 1));
      gp.setAttribute("aWeg", new THREE.Float32BufferAttribute(pw, 1));
      punkte.geometry.dispose();
      punkte.geometry = gp;
      // Polarisation: die Lichtwelle selbst (Feldvektor als Zaun und Spitzenkurve)
      var A_ = { pos: [], re: [], im: [], sp: [], wg: [], up: [], fa: [], za: [] };
      function wPunkt(p, re, im, spitze, weg, unpol, col, zaun) {
        A_.pos.push(p[0], p[1], p[2]); A_.re.push(re[0], re[1], re[2]); A_.im.push(im[0], im[1], im[2]);
        A_.sp.push(spitze); A_.wg.push(weg); A_.up.push(unpol); A_.fa.push(col[0], col[1], col[2]); A_.za.push(zaun);
      }
      if (Z.polZeigen) {
        var ecken = 0;
        erg.segmente.forEach(function (seg) {
          var s = seg.s;
          if (s.weiss || ecken > 120000) return;
          var rel = s.P / (s.P0 || 1);
          if (rel < 0.004) return;
          var Amp = 10 * Math.sqrt(Math.min(rel, 1));             // Amplitude ∝ √P, voll = 10 mm
          var col = strahlFarbe(s, Pref);
          col = [col[0] * 1.6, col[1] * 1.6, col[2] * 1.6];
          var eh = [-s.d[1], 0, s.d[0]], L = sichtL(seg), w0 = start[seg.nr];
          var re, im, up = s.unpol ? 1 : 0;
          if (s.unpol) { re = [eh[0] * Amp, 0, eh[2] * Amp]; im = [0, Amp, 0]; }
          else {
            re = [s.ph[0] * eh[0] * Amp, s.pv[0] * Amp, s.ph[0] * eh[2] * Amp];
            im = [s.ph[1] * eh[0] * Amp, s.pv[1] * Amp, s.ph[1] * eh[2] * Amp];
          }
          var dz = WELLE_L / 24, n = Math.floor(L / dz), prev = null, prevW = 0;
          for (var i = 0; i <= n; i++) {
            var z = i * dz, b = O.strahlBei(seg, z);
            var p = [s.p[0] + s.d[0] * z, H + b.y, s.p[1] + s.d[1] * z], weg = w0 + z;
            if (prev) { wPunkt(prev, re, im, 1, prevW, up, col, 0); wPunkt(p, re, im, 1, weg, up, col, 0); ecken += 2; }
            if (i % 2 === 0) { wPunkt(p, re, im, 0, weg, up, col, 1); wPunkt(p, re, im, 1, weg, up, col, 1); ecken += 2; }
            prev = p; prevW = weg;
          }
        });
      }
      var gl = new THREE.BufferGeometry();
      gl.setAttribute("position", new THREE.Float32BufferAttribute(A_.pos, 3));
      gl.setAttribute("aRe", new THREE.Float32BufferAttribute(A_.re, 3));
      gl.setAttribute("aIm", new THREE.Float32BufferAttribute(A_.im, 3));
      gl.setAttribute("aSpitze", new THREE.Float32BufferAttribute(A_.sp, 1));
      gl.setAttribute("aWeg", new THREE.Float32BufferAttribute(A_.wg, 1));
      gl.setAttribute("aUnpol", new THREE.Float32BufferAttribute(A_.up, 1));
      gl.setAttribute("aFarbe", new THREE.Float32BufferAttribute(A_.fa, 3));
      gl.setAttribute("aZaun", new THREE.Float32BufferAttribute(A_.za, 1));
      polLinien.geometry.dispose();
      polLinien.geometry = gl;
    }

    /* Schirm-Bilder: Flecken der auftreffenden Strahlen, auf Wunsch mit
       Polarisations-Zeichnung; Licht aus Mehrmodenfasern als Speckle */
    function zufall(saat) {                                      // kleiner Zufallsgenerator mit Saat (mulberry32)
      var a = saat >>> 0;
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    var kornBilder = {};
    function kornBild(f) {                                       // ein weiches Korn je Farbe, einmal gezeichnet
      var k = f.map(function (v) { return Math.round(255 * v); }).join(",");
      if (kornBilder[k]) return kornBilder[k];
      var c = document.createElement("canvas"); c.width = c.height = 32;
      var x = c.getContext("2d"), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "rgba(" + k + ",1)"); g.addColorStop(0.45, "rgba(" + k + ",0.55)"); g.addColorStop(1, "rgba(" + k + ",0)");
      x.fillStyle = g; x.fillRect(0, 0, 32, 32);
      return (kornBilder[k] = c);
    }
    /* Speckle: Viele Moden mit zufälligen Phasen überlagern sich. Die Helligkeit
       eines Korns ist dann exponentialverteilt (polarisiert) bzw. die Summe von
       zwei solchen (unpolarisiert, Kontrast 1/√2). Zwischen zwei Saaten wird
       weich übergeblendet, damit das Muster beim Wackeln „brodelt“. */
    function speckle(ctx, s, u, v, rx, ry, a, f) {
      var bild = kornBild(f), g = Math.max(3, Math.min(rx, ry) / 6);
      var n = Math.min(360, Math.round(2.4 * rx * ry / (g * g)));
      var x0 = Math.floor(s.speckle), mix = s.speckle - x0;
      [[x0, 1 - mix], [x0 + 1, mix]].forEach(function (sg) {
        if (sg[1] < 0.02) return;
        var r = zufall(sg[0] * 7919 + 13);
        for (var i = 0; i < n; i++) {
          var rr = Math.sqrt(-2 * Math.log(r() + 1e-9)) * 0.5, ph = 2 * Math.PI * r();
          var dx = rr * Math.cos(ph), dy = rr * Math.sin(ph);
          var I = -Math.log(r() + 1e-9);
          if (s.unpol) I = (I - Math.log(r() + 1e-9)) / 2;
          ctx.globalAlpha = Math.min(1, a * 0.5 * I * sg[1] * Math.exp(-2 * (dx * dx + dy * dy)));
          var gg = g * (0.8 + 0.5 * r());
          ctx.drawImage(bild, u + dx * rx - gg, v + dy * ry - gg, 2 * gg, 2 * gg);
        }
      });
      ctx.globalAlpha = 1;
    }
    /* Polarisation auf dem Schirm einzeichnen, wie ein Polarimeter sie misst:
       Bahn der Feldspitze (Strich, Ellipse oder Kreis), der Feldvektor zum
       jetzigen Zeitpunkt als Pfeil und ein Text */
    function polZeichnung(ctx, tr, u, v, Hc) {
      var s = tr.s, info = O.polInfo(s), R = Math.min(100, 0.34 * Hc);
      var tinte = css("optik-tinte") || "#2b2350";
      var th = 2 * Math.PI / WELLE_L * Z.verschub;                // Phase der Welle am Schirm
      ctx.save();
      ctx.strokeStyle = tinte; ctx.fillStyle = tinte; ctx.lineCap = "round"; ctx.lineJoin = "round";
      function pfeil(x1, y1, x2, y2, breit) {
        var dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy);
        ctx.lineWidth = breit;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        if (l < 6) return;
        var ux = dx / l, uy = dy / l, k = 5 + breit * 1.6;
        ctx.beginPath(); ctx.moveTo(x2 + ux * 2, y2 + uy * 2);
        ctx.lineTo(x2 - ux * k - uy * k * 0.6, y2 - uy * k + ux * k * 0.6);
        ctx.lineTo(x2 - ux * k + uy * k * 0.6, y2 - uy * k - ux * k * 0.6);
        ctx.closePath(); ctx.fill();
      }
      if (info.unpol) {
        ctx.globalAlpha = 0.45; ctx.lineWidth = 2;
        for (var q = 0; q < 6; q++) {
          var w = q * Math.PI / 6;
          ctx.beginPath(); ctx.moveTo(u - R * Math.cos(w), v - R * Math.sin(w)); ctx.lineTo(u + R * Math.cos(w), v + R * Math.sin(w)); ctx.stroke();
        }
        // ständig neue, zufällige Schwingungsrichtung (kurze Wellenzüge)
        var zug = Math.floor(Z.verschub / (1.6 * WELLE_L)), r = zufall(zug * 104729 + 7)();
        var aw = r * Math.PI, amp = Math.cos(th) * R;
        ctx.globalAlpha = 0.9;
        pfeil(u, v, u + amp * Math.cos(aw), v - amp * Math.sin(aw), 5);
      } else {
        var t = tr.f.t, sg = (-s.d[1] * t[0] + s.d[0] * t[1]) >= 0 ? -1 : 1;
        var X = function (w) { return u + sg * R * (s.ph[0] * Math.cos(w) + s.ph[1] * Math.sin(w)); };
        var Y = function (w) { return v - R * (s.pv[0] * Math.cos(w) + s.pv[1] * Math.sin(w)); };
        ctx.globalAlpha = 0.75; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (var k = 0; k <= 64; k++) { var w2 = k / 64 * 2 * Math.PI; if (k) ctx.lineTo(X(w2), Y(w2)); else ctx.moveTo(X(w2), Y(w2)); }
        ctx.stroke();
        if (Math.abs(info.chi) > 3) {                            // Drehsinn: kleine Pfeile auf der Ellipse
          for (var m = 0; m < 2; m++) {
            var w3 = m * Math.PI + 0.9;
            ctx.globalAlpha = 0.85;
            pfeil(X(w3 - 0.2), Y(w3 - 0.2), X(w3), Y(w3), 3);
          }
        }
        ctx.globalAlpha = 0.95;
        pfeil(u, v, X(th), Y(th), 5);
      }
      ctx.globalAlpha = 0.9;
      ctx.font = "600 24px Inter, sans-serif"; ctx.textAlign = "center";
      var ty = v + R + 28 < Hc - 4 ? v + R + 28 : v - R - 12;
      ctx.fillText(info.text, u, ty);
      ctx.restore();
    }
    /* Schirme mit Polarisations-Anzeige zusätzlich groß als Tafel in der
       Bühne: Dieselbe Leinwand (canvas), die auch die 3D-Karte bemalt, wird
       hier ins Dokument gehängt; sie muss also nicht doppelt gezeichnet werden. */
    var schirmTafeln = [];
    function schirmBilderNeu() {
      var liste = Z.aufbau.bauteile.filter(function (c) { return c.typ === "schirm" && c.p.pol && objekte[c.id] && objekte[c.id].teile.schirm; }).slice(0, 3);
      var neuL = liste.map(function (c) { return objekte[c.id].teile.schirm.cnv; });
      var gleich = neuL.length === schirmTafeln.length && neuL.every(function (cv, i) { return cv === schirmTafeln[i]; });
      if (gleich) return;
      schirmTafeln = neuL;
      schirmBox.textContent = "";
      liste.forEach(function (c, i) {
        var fig = el("figure", "olab-schirmbild");
        fig.append(neuL[i], el("figcaption", "", name(c)));
        fig.addEventListener("click", function () { waehle(c.id); });
        schirmBox.appendChild(fig);
      });
    }
    function schirmeNeu() {
      Z.aufbau.bauteile.forEach(function (c) {
        if (c.typ !== "schirm") return;
        var o = objekte[c.id];
        if (!o || !o.teile.schirm) return;
        var S = o.teile.schirm, ctx = S.cnv.getContext("2d");
        var W = S.cnv.width, Hc = S.cnv.height, pxmm = W / S.b;
        ctx.clearRect(0, 0, W, Hc);
        ctx.globalCompositeOperation = "lighter";
        var m = Z.erg && Z.erg.messungen[c.id], pmax = 0;
        if (m) m.treffer.forEach(function (tr) {
          var s = tr.s;
          pmax = Math.max(pmax, s.P);
          var lamm = s.lam * 1e-6, wt = O.wVonQ(s.qt, lamm, s.m2), ws = O.wVonQ(s.qs, lamm, s.m2);
          var f = spektralSRGB(s.lam);
          var rel = s.weiss ? Math.sqrt(s.P / s.P0) : Math.pow(s.P / (s.P0 || 1), 0.35);
          // Seite: der Schirm zeigt +a; vom Strahl aus gesehen läuft h nach rechts oder links
          var u = W / 2 - tr.h * pxmm, v = Hc / 2 - s.y * pxmm;
          // Weißlicht: schmale Spaltbilder; Laser: echte Größe, aber mindestens gut sichtbar
          var rx = Math.max(4, (s.weiss ? 2.2 : Math.max(wt, 0.8)) * pxmm * 1.4), ry = Math.max(4, (s.weiss ? 14 : Math.max(ws, 0.8)) * pxmm * 1.4);
          var a = Math.min(1, (s.weiss ? 0.25 : 0.03) + (s.weiss ? 0.75 : 0.97) * rel);
          if (s.speckle) { speckle(ctx, s, u, v, rx, ry, a, f); return; }
          var gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
          gr.addColorStop(0, "rgba(" + Math.round(255 * f[0]) + "," + Math.round(255 * f[1]) + "," + Math.round(255 * f[2]) + "," + a.toFixed(3) + ")");
          gr.addColorStop(1, "rgba(0,0,0,0)");
          ctx.save(); ctx.translate(u, v); ctx.scale(rx, ry);
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill();
          ctx.restore();
        });
        ctx.globalCompositeOperation = "source-over";
        if (m && c.p.pol) m.treffer.forEach(function (tr) {
          if (tr.s.weiss || tr.s.P < 0.03 * pmax || tr.s.P < 1e-3 * (tr.s.P0 || 1)) return;
          polZeichnung(ctx, tr, W / 2 - tr.h * pxmm, Hc / 2 - tr.s.y * pxmm, Hc);
        });
        S.tex.needsUpdate = true;
      });
    }

    /* ---------------------------------------------------------------------
       Rechnen
       --------------------------------------------------------------------- */
    var rechnenGeplant = false;
    function neu() {
      if (rechnenGeplant) return;
      rechnenGeplant = true;
      requestAnimationFrame(function () { rechnenGeplant = false; rechne(); });
    }
    function rechne() {
      var t0 = performance.now();
      try { Z.erg = O.verfolge(Z.aufbau); }
      catch (e) { Z.erg = { segmente: [], messungen: {}, flaechen: [] }; if (window.console) console.error(e); }
      if (Z.strahl !== null && !Z.erg.segmente[Z.strahl]) Z.strahl = null;
      strahlenNeu();
      bewegteTeile();
      schirmeNeu();
      schirmBilderNeu();
      ankunftNeu();
      schilderNeu();
      seiteWerte();
      zielNeu();
      speichere();
      Z.rechenzeit = performance.now() - t0;
      anfordern();
    }

    /* Messwert eines Bauteils als Kurztext für das Schild */
    function hauptTreffer(m) {
      if (!m || !m.treffer.length) return null;
      var b = m.treffer[0];
      m.treffer.forEach(function (t) { if (t.Pvor > b.Pvor) b = t; });
      return b;
    }
    function kurzWert(c) {
      var m = Z.erg && Z.erg.messungen[c.id];
      if (c.typ === "koppler" || c.typ === "faserquelle") {
        if (c.typ === "faserquelle") return m && m.rueck > 1e-4 * c.p.P ? "Rückreflex " + leistung(m.rueck) : "";
        var b = hauptTreffer(m);
        if (b) return prozent(b.info.eta) + " · " + leistung(b.Pvor * b.info.eta);
        if (m && m.aus) return "aus: " + leistung(m.aus);
        return "";
      }
      if (c.typ === "photodiode" || c.typ === "kamera") {
        if (!m) return "0 mW";
        var pd = O.photodiode(c, m.treffer);
        return leistung(pd.P) + (pd.beats.length ? " · Schwebung " + zahl(pd.beats[0].df, 1) + " MHz" : "");
      }
      if (c.typ === "laser") return m && m.rueck > 1e-4 * c.p.P ? "Rückreflex " + leistung(m.rueck) : "";
      if (c.typ === "falle" && m) { var s = 0; m.treffer.forEach(function (t) { s += t.Pvor; }); return s > 0 ? leistung(s) : ""; }
      return "";
    }
    /* Schilder im Bild: nur Werte, die man beim Justieren braucht */
    function schildWert(c) {
      if (c.typ === "falle") return "";
      if (c.typ === "zielscheibe") return getroffen(c.id) && angekommen(c.id) ? "Treffer!" : "";
      var w = kurzWert(c);
      if (Z.modus === "entdecken" && /Rückreflex/.test(w)) return "";   // Laborsorge, für Laien nur Lärm
      return w;
    }
    
    function trefferP(id) {
      var m = Z.erg && Z.erg.messungen[id], P = 0;
      if (m) m.treffer.forEach(function (t) { P += t.Pvor * t.T; });
      return P;
    }
    function getroffen(id) { return trefferP(id) > 0.02 * ((Z.erg && Z.erg.quellP) || 1); }
    function angekommen(id) { return !Z.anim || (Z.ankunft && Z.ankunft[id] !== undefined && Z.ankunft[id] <= strahlMat.uniforms.uZeit.value); }
    /* Was erst sichtbar wird, wenn das Licht ankommt: Schirmbilder, leuchtende Zielscheiben */
    function ankunftNeu() {
      Z.aufbau.bauteile.forEach(function (c) {
        var o = objekte[c.id];
        if (!o) return;
        if (o.teile.schirm) o.teile.schirm.mesh.visible = angekommen(c.id);
        if (o.teile.scheibe) {
          var an = getroffen(c.id) && angekommen(c.id);
          o.teile.scheibe.emissive.setRGB(an ? 1.6 : 0, an ? 1.6 : 0, an ? 1.6 : 0);
        }
      });
    }
    function schilderNeu() {
      Z.aufbau.bauteile.forEach(function (c) {
        var o = objekte[c.id];
        if (!o) return;
        var w = schildWert(c);
        var txt = (Z.namen ? name(c) : "") + (w ? (Z.namen ? "  " : "") + w : "");
        var t = o.schild.el.querySelector(".uni-schild-text");
        if (t.textContent !== txt) t.textContent = txt;
        o.schild.el.classList.toggle("olab-schild-wert", !!w);
        o.schild.el.classList.toggle("olab-schild-warn", /Rückreflex/.test(w));
        o.schild.alpha = txt ? 1 : 0;
        var K = katalog(c);
        o.schild.welt.set(c.x, H + 34 + (K.glas ? 6 : 0), c.z);
      });
      anfordern();
    }

    /* Ziel des Aufbaus (z. B. Fasereinkopplung) */
    function aufbauDaten() {
      for (var i = 0; i < AUF.liste.length; i++) if (AUF.liste[i].id === Z.aufbauId) return AUF.liste[i];
      return null;
    }
    function zielStand(z) {
      var art = z.art || "faser";
      if (art === "treffer") {
        var n = 0;
        z.ids.forEach(function (id) { if (getroffen(id) && angekommen(id)) n++; });
        return { anteil: n / z.ids.length, ok: n === z.ids.length, jetzt: n + " von " + z.ids.length };
      }
      if (art === "licht") {
        var P = 0;
        z.ids.forEach(function (id) { if (angekommen(id)) P += trefferP(id); });
        var soll = z.anteil * ((Z.erg && Z.erg.quellP) || 1);
        return { anteil: Math.min(1, P / soll), ok: P >= soll, jetzt: leistung(P) };
      }
      var c = bauteil(z.koppler);
      var b = c && Z.erg ? hauptTreffer(Z.erg.messungen[c.id]) : null;
      var eta = b ? b.info.eta : 0;
      return { anteil: Math.min(1, eta / z.eta), ok: eta >= z.eta, jetzt: prozent(eta), okText: "Geschafft: " + prozent(eta) + " in der Faser" };
    }
    function zielNeu() {
      var A = aufbauDaten();
      if (!A || !A.ziel) { hudZiel.hidden = true; Z.zielOk = false; return; }
      var st = zielStand(A.ziel);
      hudZiel.hidden = false;
      hudZiel.classList.toggle("olab-ziel-ok", st.ok);
      hudZiel.innerHTML = "";
      hudZiel.append(el("span", "olab-ziel-text", st.ok ? (st.okText || A.ziel.ok) : A.ziel.text + " · jetzt " + st.jetzt));
      var balken = el("span", "olab-ziel-balken");
      var fuell = el("i");
      fuell.style.width = (100 * st.anteil).toFixed(1) + "%";
      balken.appendChild(fuell);
      hudZiel.appendChild(balken);
      if (st.ok && A.ziel.weiter) {
        var w = knopf("Nächster Versuch →", "", function () { ladeAufbau(A.ziel.weiter, true); }, "olab-ziel-weiter");
        hudZiel.appendChild(w);
      }
      if (st.ok && !Z.zielOk && !Z.zielStill) zeigeHinweis(st.okText || A.ziel.ok, 3500);
      Z.zielOk = st.ok;
    }
    function hudNeu() {
      var A = aufbauDaten();
      hudTitel.textContent = A ? A.titel : (Z.aufbau.bauteile.length ? "Eigener Aufbau" : "Leerer Tisch");
      hudText.textContent = A ? A.text : nurFinger ? "Tipp in der Leiste ein Bauteil an und dann auf den Tisch, um es aufzustellen." : "Wähl in der Leiste ein Bauteil und klick auf den Tisch, um es aufzustellen.";
      hudKopf.textContent = Z.modus === "entdecken" ? "OPTIK-LABOR · ENTDECKEN" : "OPTIK-LABOR · LABOR";
      hud.classList.remove("olab-hud-offen");
      zielNeu();
    }

    /* ---------------------------------------------------------------------
       Aufbau laden, Modus
       --------------------------------------------------------------------- */
    function modusVon(A) { return A.gruppe === "labor" ? "labor" : "entdecken"; }
    function aufbauListeNeu() {
      var A = aufbauDaten();
      versucheKnopf.querySelector(".olab-versuche-titel").textContent = A ? A.titel : (Z.aufbau.bauteile.length ? "Eigener Aufbau" : "Leerer Tisch");
    }
    function ladeAufbau(id, mitVerlauf) {
      var A = null;
      AUF.liste.forEach(function (a) { if (a.id === id) A = a; });
      if (!A) return;
      if (mitVerlauf && Z.aufbau.bauteile.length) merke();
      var neuA = AUF.baue(id);
      Z.aufbau.bauteile = neuA.bauteile;
      Z.aufbauId = id;
      Z.auswahl = null; Z.strahl = null;
      if (modusVon(A) !== Z.modus) setzeModus(modusVon(A), false);
      Z.polZeigen = !!A.welle;
      if (polSchalter) polSchalter.setAttribute("aria-pressed", Z.polZeigen ? "true" : "false");
      if (A.ansicht === "oben") { draufsicht(true); Z.obenVomVersuch = true; }
      else if (Z.obenVomVersuch) { draufsicht(false); Z.obenVomVersuch = false; }
      Z.zielOk = false;
      Z.zielStill = true;                                       // kein „Geschafft“ schon beim Laden
      syncAlle();
      rechne();
      Z.zielStill = false;
      aufbauListeNeu();
      seiteNeu();
      hudNeu();
      ansichtZurueck();
      lichtAn();
      if (history.replaceState) history.replaceState(null, "", "#" + id);
    }
    function setzeModus(m, laden) {
      Z.modus = m;
      for (var k in modusKnoepfe) modusKnoepfe[k].setAttribute("aria-pressed", k === m ? "true" : "false");
      rahmen.classList.toggle("olab-entdecken", m === "entdecken");
      paletteNeu();
      if (laden) {
        var A = aufbauDaten();
        if (!A || modusVon(A) !== m) ladeAufbau(m === "entdecken" ? "regenbogen" : "erste-schritte", true);
      }
      hudNeu();
    }

    /* ---------------------------------------------------------------------
       Bauteile setzen, verschieben, drehen
       --------------------------------------------------------------------- */
    function platziere(typ) {
      Z.platz = typ;
      for (var k in paletteKnoepfe) paletteKnoepfe[k].setAttribute("aria-pressed", k === typ ? "true" : "false");
      if (geist) { szene.remove(geist); entsorge(geist); geist = null; }
      if (typ) {
        var K = O.KATALOG[typ];
        var c = { id: "geist", typ: typ, x: 0, z: 0, w: 0, tv: 0, p: kopieTief(K.standard) };
        var g = new THREE.Group();
        BAU[typ](g, c, {});
        g.traverse(function (o) {
          if (o.material) {
            o.material = o.material.clone();
            o.material.transparent = true; o.material.opacity = 0.45; o.material.depthWrite = false;
          }
          o.castShadow = false;
        });
        g.visible = false;
        geist = g;
        szene.add(g);
        zeigeHinweis((nurFinger ? "Tipp" : "Klick") + " auf den Tisch, um " + (typ === "koppler" ? "die Glasfaser" : K.name) + " aufzustellen. " +
          (nurFinger ? "Tippst du das Bauteil in der Leiste noch einmal an, brichst du ab." : "Mit gedrückter Umschalttaste mehrere. Esc bricht ab."));
        cv.style.cursor = "copy";
      } else {
        zeigeHinweis("");
        cv.style.cursor = "";
      }
      anfordern();
    }
    function raste(v) { return Z.raster > 0 ? Math.round(v / Z.raster) * Z.raster : v; }
    /* Strahl in der Nähe eines Punktes (für Einrasten und „Auf Strahl setzen“) */
    function naechsterStrahl(x, z, ohneId, maxAbst) {
      if (!Z.erg) return null;
      var best = null;
      Z.erg.segmente.forEach(function (seg) {
        var s = seg.s;
        if (s.P < 1e-3 * s.P0) return;
        var rel = [x - s.p[0], z - s.p[1]], t = rel[0] * s.d[0] + rel[1] * s.d[1];
        if (t < 2 || t > seg.L - 2) return;
        var dq = Math.abs(rel[0] * s.d[1] - rel[1] * s.d[0]);
        if (dq > maxAbst) return;
        if (ohneId && seg.treffer && seg.treffer.f.c.id === ohneId && t > seg.L - 40) { /* trifft das Bauteil selbst */ }
        if (!best || dq < best.abst) best = { seg: seg, t: t, abst: dq, p: [s.p[0] + s.d[0] * t, s.p[1] + s.d[1] * t] };
      });
      return best;
    }
    function stelleNeu(typ, x, z, w) {
      var K = O.KATALOG[typ];
      var c = { id: neueId(), typ: typ, x: x, z: z, w: w || 0, tv: 0, p: kopieTief(K.standard), name: neuerName(typ) };
      if (typ === "spiegel" && Z.modus === "entdecken") c.p.beidseitig = true;   // für Einsteiger: keine „falsche“ Seite
      Z.aufbau.bauteile.push(c);
      if (typ === "koppler") {
        // Glasfaser: zweites Ende daneben
        var R = O.rahmen(c);
        var b = { id: neueId(), typ: typ, x: x + R.s[0] * 75, z: z + R.s[1] * 75, w: c.w + 180, tv: 0, p: kopieTief(K.standard), name: name(c) + " Ende" };
        b.x = Math.max(-TISCH.b / 2 + 20, Math.min(TISCH.b / 2 - 20, b.x));
        b.z = Math.max(-TISCH.t / 2 + 20, Math.min(TISCH.t / 2 - 20, b.z));
        c.p.partner = b.id; b.p.partner = c.id;
        Z.aufbau.bauteile.push(b);
      }
      return c;
    }
    function ausrichtenAufStrahl(c, nah) {
      var d = nah.seg.s.d, wS = Math.atan2(d[1], d[0]) / GRAD;
      c.x = nah.p[0]; c.z = nah.p[1];
      if (DURCH[c.typ]) {
        // Achse in Strahlrichtung (oder entgegen, was näher liegt)
        var a1 = wS, a2 = wS + 180;
        c.w = Math.abs(winkelDiff(c.w, a1)) < Math.abs(winkelDiff(c.w, a2)) ? a1 : a2;
        if (c.typ === "aom" || c.typ === "aod") c.w = O.braggWinkel(c, d, nah.seg.s.lam, c.typ === "aod" ? 0 : 1);
      } else if (EMPFANG[c.typ]) c.w = wS + 180;
    }
    /* Beim Aufstellen auf einen Strahl: sinnvolle Grundstellung */
    function grundstellung(c, nah) {
      var d = nah.seg.s.d, wS = Math.atan2(d[1], d[0]) / GRAD;
      ausrichtenAufStrahl(c, nah);
      if (SPIEGELND[c.typ]) c.w = wS + 180 + 45;                 // lenkt um 90° nach links
      else if (c.typ === "hohlspiegel" || c.typ === "retro") c.w = wS + 180;
      else if (c.typ === "pbs" || c.typ === "bs") c.w = wS;
    }
    function winkelDiff(a, b) { var d = ((a - b) % 360 + 540) % 360 - 180; return d; }
    function loesche(id) {
      var c = bauteil(id);
      if (!c) return;
      merke();
      var weg = {}; weg[id] = 1;
      if (c.p.partner) weg[c.p.partner] = 1;
      Z.aufbau.bauteile = Z.aufbau.bauteile.filter(function (q) { return !weg[q.id]; });
      if (weg[Z.auswahl]) Z.auswahl = null;
      Z.strahl = null;
      syncAlle(); neu(); seiteNeu();
    }
    function verdopple(id) {
      var c = bauteil(id);
      if (!c) return;
      merke();
      var n = kopieTief(c);
      n.id = neueId(); n.name = neuerName(c.typ);
      n.x += 37.5; n.z += 37.5;
      if (c.p.partner) {
        var p = bauteil(c.p.partner), m = kopieTief(p);
        m.id = neueId(); m.x += 37.5; m.z += 37.5; m.name = n.name + " Ende";
        n.p.partner = m.id; m.p.partner = n.id;
        Z.aufbau.bauteile.push(m);
      }
      Z.aufbau.bauteile.push(n);
      waehle(n.id);
      syncAlle(); neu();
    }
    function waehle(id) {
      Z.auswahl = id;
      if (id) { Z.reiter = Z.reiter === "strahl" || Z.reiter === "mess" || Z.reiter === "rechner" ? "bauteil" : Z.reiter; }
      auswahlNeu();
      seiteNeu();
      anfordern();
    }
    function waehleStrahl(nr) {
      Z.strahl = nr;
      if (nr !== null) Z.reiter = "strahl";
      strahlenNeu();
      seiteNeu();
      anfordern();
    }
    function aendere(c, fn, ohneVerlauf) {
      if (!ohneVerlauf) merke();
      fn(c);
      if (c.p.partner && c.typ === "koppler") {
        var p = bauteil(c.p.partner);
        if (p) katalog(c).props.forEach(function (pr) { if (pr.gemeinsam) p.p[pr.id] = c.p[pr.id]; });
      }
      syncAlle();
      neu();
    }

    /* ---------------------------------------------------------------------
       Kamera
       --------------------------------------------------------------------- */
    var groesse = { b: 1, h: 1 };
    function kameraSetzen() {
      var K = Z.kam;
      var ch = Math.cos(K.hoehe), sh = Math.sin(K.hoehe);
      kamera.position.set(K.ziel.x + K.abstand * ch * Math.sin(K.az), K.ziel.y + K.abstand * sh, K.ziel.z + K.abstand * ch * Math.cos(K.az));
      if (K.hoehe > 88 * GRAD) kamera.up.set(-Math.sin(K.az), 0, -Math.cos(K.az));
      else kamera.up.set(0, 1, 0);
      kamera.lookAt(K.ziel);
      punktMat.uniforms.uSkala.value = groesse.h * 0.9;
      auswahlNeu();
    }
    function draufsicht(an) {
      Z.draufsicht = an;
      ansichtKnopf.textContent = an ? "3D-Ansicht" : "Draufsicht";
      ansichtKnopf.classList.toggle("an", an);
      Z.kamZiel = { hoehe: an ? 89.999 * GRAD : 52 * GRAD, az: an ? 0 : Z.kam.az };
      anfordern();
    }
    function ansichtZurueck() {
      // so weit weg, dass der ganze Tisch ins Bild passt (Hoch- und Querformat)
      var tanV = Math.tan(kamera.fov * GRAD / 2), tanH = tanV * kamera.aspect;
      var h = Z.draufsicht ? 89.999 * GRAD : (kamera.aspect < 1 ? 66 : 52) * GRAD;   // Hochformat: steiler von oben
      var tiefe = TISCH.t * (Z.draufsicht ? 1 : Math.sin(h) * 0.85);   // in 3D erscheint die Tiefe verkürzt
      var ab = Math.max((TISCH.b / 2 + 20) / tanH, (tiefe / 2 + 40) / tanV) * 1.05;
      Z.kamZiel = { ziel: new THREE.Vector3(0, 0, Z.draufsicht ? 0 : 40), abstand: Math.max(500, Math.min(4000, ab)), hoehe: h, az: 0 };
      anfordern();
    }
    function kameraGleiten(dt) {
      var Zk = Z.kamZiel;
      if (!Zk) return false;
      var k = U.wenigBewegung ? 1 : 1 - Math.exp(-dt * 7);
      var K = Z.kam, fertig = true;
      ["abstand", "hoehe", "az"].forEach(function (f) {
        if (Zk[f] === undefined) return;
        K[f] += (Zk[f] - K[f]) * k;
        if (Math.abs(Zk[f] - K[f]) > (f === "abstand" ? 0.5 : 1e-4)) fertig = false; else K[f] = Zk[f];
      });
      if (Zk.ziel) {
        K.ziel.lerp(Zk.ziel, k);
        if (K.ziel.distanceTo(Zk.ziel) > 0.3) fertig = false; else K.ziel.copy(Zk.ziel);
      }
      if (fertig) Z.kamZiel = null;
      return true;
    }

    /* ---------------------------------------------------------------------
       Zeiger: Auswählen, Ziehen, Drehen, Kamera
       --------------------------------------------------------------------- */
    var strahler = new THREE.Raycaster();
    var maus = new THREE.Vector2();
    var ebene = new THREE.Plane(new THREE.Vector3(0, 1, 0), -H);
    function zeigerNDC(e) {
      var r = cv.getBoundingClientRect();
      maus.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      strahler.setFromCamera(maus, kamera);
      return r;
    }
    function aufEbene(e, hoehe) {
      zeigerNDC(e);
      var pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(hoehe === undefined ? H : hoehe));
      var p = new THREE.Vector3();
      return strahler.ray.intersectPlane(pl, p) ? p : null;
    }
    function trifftBauteil(e) {
      zeigerNDC(e);
      if (griff.visible) {
        var gh = strahler.intersectObject(griff, false);
        if (gh.length) return { griff: true };
      }
      var hits = strahler.intersectObjects(bauGruppe.children, true);
      for (var i = 0; i < hits.length; i++) if (hits[i].object.userData.id) return { id: hits[i].object.userData.id, abst: hits[i].distance };
      return null;
    }
    /* Strahl unter dem Zeiger: Abstand in Pixeln zum Segment */
    function trifftStrahl(e) {
      if (!Z.erg) return null;
      var r = cv.getBoundingClientRect();
      var mx = e.clientX - r.left, my = e.clientY - r.top;
      var best = null, a = new THREE.Vector3(), b = new THREE.Vector3();
      Z.erg.segmente.forEach(function (seg) {
        if (seg.s.P < 1e-4 * seg.s.P0 && !seg.s.weiss) return;
        a.set(seg.s.p[0], H + seg.s.y, seg.s.p[1]).project(kamera);
        var Ls = sichtL(seg);
        b.set(seg.s.p[0] + seg.s.d[0] * Ls, H + seg.s.y + seg.s.ty * Ls, seg.s.p[1] + seg.s.d[1] * Ls).project(kamera);
        if (a.z > 1 || b.z > 1) return;
        var ax = (a.x * 0.5 + 0.5) * r.width, ay = (-a.y * 0.5 + 0.5) * r.height;
        var bx = (b.x * 0.5 + 0.5) * r.width, by = (-b.y * 0.5 + 0.5) * r.height;
        var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
        var t = l2 > 0 ? Math.max(0, Math.min(1, ((mx - ax) * dx + (my - ay) * dy) / l2)) : 0;
        var d = Math.hypot(ax + dx * t - mx, ay + dy * t - my);
        if (d < (grob ? 14 : 8) && (!best || d < best.d)) best = { d: d, seg: seg, t: t * Ls };
      });
      return best;
    }

    var zug = null;                                              // laufende Geste
    var zeiger = {};                                             // aktive Zeiger (Touch)
    cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    cv.addEventListener("pointerdown", function (e) {
      buehne.focus({ preventScroll: true });
      zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
      var n = Object.keys(zeiger).length;
      if (n === 2) {
        var ps = Object.values(zeiger);
        zug = { art: "zwei", d0: Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y), ab0: Z.kam.abstand, m0: { x: (ps[0].x + ps[1].x) / 2, y: (ps[0].y + ps[1].y) / 2 } };
        return;
      }
      if (n > 2) return;
      Z.kamZiel = null;
      var start = { x: e.clientX, y: e.clientY };
      if (Z.platz && e.button === 0) {
        var p = aufEbene(e);
        if (p) {
          merke();
          var x = raste(p.x), z = raste(p.z), w = 0;
          var nah = Z.magnet ? naechsterStrahl(p.x, p.z, null, 12) : null;
          var c = stelleNeu(Z.platz, x, z, w);
          if (nah) grundstellung(c, nah);
          else if (c.typ === "spiegel" || c.typ === "dspiegel" || c.typ === "hohlspiegel") c.w = 180;
          var weiter = e.shiftKey;
          var typ = Z.platz;
          if (!weiter) platziere(null);
          syncAlle();
          waehle(c.id);
          neu();
          if (weiter) platziere(typ);
        }
        zug = null;
        return;
      }
      var treffer = e.button === 0 ? trifftBauteil(e) : null;
      if (treffer && treffer.griff) {
        zug = { art: "drehen", id: Z.auswahl, start: start, gemerkt: false };
        return;
      }
      if (treffer && treffer.id) {
        var cc = bauteil(treffer.id);
        var pe = aufEbene(e);
        zug = { art: "schieben", id: treffer.id, start: start, versatz: pe ? [pe.x - cc.x, pe.z - cc.z] : [0, 0], gemerkt: false, bewegt: false };
        if (Z.auswahl !== treffer.id) waehle(treffer.id);
        return;
      }
      var st = e.button === 0 ? trifftStrahl(e) : null;
      var schwenk = e.button === 2 || e.button === 1 || e.shiftKey || (Z.draufsicht && e.button === 0);
      zug = { art: schwenk ? "schwenk" : "orbit", start: start, letzt: start, strahl: st, bewegt: false };
    });
    cv.addEventListener("pointermove", function (e) {
      if (zeiger[e.pointerId]) zeiger[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (!zug) { schwebe(e); return; }
      if (zug.art === "zwei") {
        var ps = Object.values(zeiger);
        if (ps.length < 2) return;
        var d = Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
        Z.kam.abstand = Math.max(120, Math.min(4000, zug.ab0 * zug.d0 / Math.max(d, 1)));
        var m = { x: (ps[0].x + ps[1].x) / 2, y: (ps[0].y + ps[1].y) / 2 };
        schwenke(m.x - zug.m0.x, m.y - zug.m0.y);
        zug.m0 = m;
        anfordern();
        return;
      }
      var dx = e.clientX - zug.start.x, dy = e.clientY - zug.start.y;
      if (Math.hypot(dx, dy) > 3) zug.bewegt = true;
      if (zug.art === "schieben" && !zug.bewegt) return;
      if (zug.art === "schieben") {
        var c = bauteil(zug.id);
        var p = aufEbene(e);
        if (!c || !p) return;
        if (!zug.gemerkt) { merke(); zug.gemerkt = true; zug.erg0 = Z.erg; }
        var x = p.x - zug.versatz[0], z = p.z - zug.versatz[1];
        if (!e.shiftKey) {
          var nah = Z.magnet ? naechsterStrahlAus(zug.erg0, x, z, c.id, Math.max(6, Z.kam.abstand / 180)) : null;
          if (nah) {
            var alt = { w: c.w };
            ausrichtenAufStrahl(c, nah);
            if (!DURCH[c.typ] && !EMPFANG[c.typ]) c.w = alt.w;
            if (SPIEGELND[c.typ]) {
              // steht der Spiegel quer oder längs zum Strahl, ist er nutzlos: auf 90° Umlenkung stellen
              var na = O.rahmen(c).a, cs = Math.abs(na[0] * nah.seg.s.d[0] + na[1] * nah.seg.s.d[1]);
              if (cs > 0.97 || cs < 0.26) grundstellung(c, nah);
            }
            x = c.x; z = c.z;
          } else { x = raste(x); z = raste(z); }
        }
        c.x = Math.max(-TISCH.b / 2 - 20, Math.min(TISCH.b / 2 + 20, x));
        c.z = Math.max(-TISCH.t / 2 - 20, Math.min(TISCH.t / 2 + 20, z));
        lageSetzen(c);
        if (c.typ === "koppler" || c.typ === "faserquelle") fasernNeu();
        auswahlNeu();
        neu();
        return;
      }
      if (zug.art === "drehen") {
        var c2 = bauteil(zug.id), p2 = aufEbene(e);
        if (!c2 || !p2) return;
        if (!zug.gemerkt) { merke(); zug.gemerkt = true; }
        var w = Math.atan2(p2.z - c2.z, p2.x - c2.x) / GRAD;
        if (!e.shiftKey) w = Math.round(w / 5) * 5;
        c2.w = w;
        lageSetzen(c2);
        if (c2.typ === "koppler" || c2.typ === "faserquelle") fasernNeu();
        auswahlNeu();
        neu();
        seiteLage();
        return;
      }
      var ddx = e.clientX - zug.letzt.x, ddy = e.clientY - zug.letzt.y;
      zug.letzt = { x: e.clientX, y: e.clientY };
      if (zug.art === "orbit") {
        Z.kam.az -= ddx * 0.006;
        if (!Z.draufsicht) Z.kam.hoehe = Math.max(8 * GRAD, Math.min(89.999 * GRAD, Z.kam.hoehe + ddy * 0.005));
        anfordern();
      } else if (zug.art === "schwenk") {
        schwenke(ddx, ddy);
        anfordern();
      }
    });
    function naechsterStrahlAus(erg, x, z, id, maxA) {
      var alt = Z.erg; Z.erg = erg;
      var r = naechsterStrahl(x, z, id, maxA);
      Z.erg = alt;
      if (r && r.seg.treffer && r.seg.treffer.f.c.id === id) {
        // dieser Strahl endet an dem Bauteil selbst: nur, wenn wir davor stehen
        if (r.t > r.seg.L + 1) return null;
      }
      if (r && r.seg.s.quelle === id) return null;
      return r;
    }
    function schwenke(dx, dy) {
      var K = Z.kam, f = K.abstand * 2 * Math.tan(kamera.fov * GRAD / 2) / Math.max(groesse.h, 1);
      var rechts = new THREE.Vector3(Math.cos(K.az), 0, -Math.sin(K.az));
      var vor = new THREE.Vector3(-Math.sin(K.az), 0, -Math.cos(K.az));
      var fh = K.hoehe > 80 * GRAD ? 1 : 1 / Math.max(0.3, Math.sin(K.hoehe));
      K.ziel.addScaledVector(rechts, -dx * f);
      K.ziel.addScaledVector(vor, dy * f * fh);
      K.ziel.x = Math.max(-TISCH.b, Math.min(TISCH.b, K.ziel.x));
      K.ziel.z = Math.max(-TISCH.t, Math.min(TISCH.t, K.ziel.z));
    }
    function ende(e) {
      delete zeiger[e.pointerId];
      if (!zug) return;
      if (zug.art === "zwei") { if (Object.keys(zeiger).length < 2) zug = null; return; }
      if ((zug.art === "orbit" || zug.art === "schwenk") && !zug.bewegt) {
        if (zug.strahl) waehleStrahl(zug.strahl.seg.nr);
        else { if (Z.auswahl || Z.strahl !== null) { Z.auswahl = null; Z.strahl = null; auswahlNeu(); strahlenNeu(); seiteNeu(); } }
      }
      if (zug.art === "schieben" && zug.bewegt) seiteNeu();
      zug = null;
      anfordern();                                               // Mülleimer wieder zeigen
      anfordern();
    }
    cv.addEventListener("pointerup", ende);
    cv.addEventListener("pointercancel", ende);
    cv.addEventListener("pointerleave", function () { tipp.style.opacity = "0"; if (geist) { geist.visible = false; anfordern(); } });
    cv.addEventListener("wheel", function (e) {
      e.preventDefault();
      Z.kamZiel = null;
      var f = Math.exp(e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0016));
      var p = aufEbene(e, 0);
      var alt = Z.kam.abstand;
      Z.kam.abstand = Math.max(120, Math.min(4000, alt * f));
      if (p) {
        // zum Zeiger hin zoomen
        var k = 1 - Z.kam.abstand / alt;
        Z.kam.ziel.x += (p.x - Z.kam.ziel.x) * k;
        Z.kam.ziel.z += (p.z - Z.kam.ziel.z) * k;
      }
      anfordern();
    }, { passive: false });

    /* Schweben: Tooltip und Platzier-Vorschau */
    function schwebe(e) {
      if (Z.platz && geist) {
        var p = aufEbene(e);
        if (p) {
          var nah = Z.magnet ? naechsterStrahl(p.x, p.z, null, 12) : null;
          var c = { typ: Z.platz, x: raste(p.x), z: raste(p.z), w: 0, p: {} };
          if (Z.platz === "spiegel" || Z.platz === "dspiegel" || Z.platz === "hohlspiegel") c.w = 180;
          if (nah) { c.p = kopieTief(O.KATALOG[Z.platz].standard); grundstellung(c, nah); }
          geist.position.set(c.x, 0, c.z);
          geist.rotation.y = -c.w * GRAD;
          geist.visible = true;
          anfordern();
        }
        return;
      }
      var r = cv.getBoundingClientRect();
      var t = trifftBauteil(e);
      var txt = "";
      if (t && t.griff) { txt = "Ziehen dreht (Umschalt: stufenlos)"; cv.style.cursor = "grab"; }
      else if (t && t.id) {
        var c2 = bauteil(t.id);
        txt = name(c2) + (kurzWert(c2) ? " · " + kurzWert(c2) : "");
        cv.style.cursor = "move";
      } else {
        var st = trifftStrahl(e);
        if (st) {
          var s = st.seg.s, b = O.strahlBei(st.seg, st.t);
          txt = (s.weiss ? zahl(s.lam, 0) + " nm" : zahl(s.lam, 0) + " nm · " + leistung(s.P) + " · Ø " + laenge(2 * b.wt)) + (s.nu ? " · " + freq(s.nu) : "");
          cv.style.cursor = "pointer";
        } else cv.style.cursor = "";
      }
      if (txt) {
        tipp.textContent = txt;
        tipp.style.transform = "translate(" + Math.min(e.clientX - r.left + 14, r.width - 220).toFixed(0) + "px," + (e.clientY - r.top + 16).toFixed(0) + "px)";
        tipp.style.opacity = "1";
      } else tipp.style.opacity = "0";
    }

    /* Tastatur */
    buehne.addEventListener("keydown", function (e) {
      if (e.target !== buehne && e.target !== cv) return;
      var c = Z.auswahl ? bauteil(Z.auswahl) : null;
      var k = e.key;
      if ((e.ctrlKey || e.metaKey) && (k === "z" || k === "Z")) { e.preventDefault(); if (e.shiftKey) wiederholen(); else rueckgaengig(); return; }
      if ((e.ctrlKey || e.metaKey) && (k === "y" || k === "Y")) { e.preventDefault(); wiederholen(); return; }
      if ((e.ctrlKey || e.metaKey) && (k === "d" || k === "D")) { e.preventDefault(); if (c) verdopple(c.id); return; }
      if (k === "Escape") { if (Z.platz) platziere(null); else waehle(null); return; }
      if (k === "f" || k === "F") { vollbild(); return; }
      if (k === "t" || k === "T") { draufsicht(!Z.draufsicht); return; }
      if (k === "l" || k === "L") { lichtAn(true); return; }
      if (!c) {
        if (k === "ArrowLeft") { Z.kam.az += 0.08; anfordern(); e.preventDefault(); }
        if (k === "ArrowRight") { Z.kam.az -= 0.08; anfordern(); e.preventDefault(); }
        if (k === "+" || k === "=") { Z.kam.abstand = Math.max(120, Z.kam.abstand / 1.15); anfordern(); }
        if (k === "-") { Z.kam.abstand = Math.min(4000, Z.kam.abstand * 1.15); anfordern(); }
        return;
      }
      if (k === "Delete" || k === "Backspace") { e.preventDefault(); loesche(c.id); return; }
      var schritt = e.altKey ? 0.1 : e.shiftKey ? 1 : 15;
      if (k === "q" || k === "Q") { e.preventDefault(); aendere(c, function (q) { q.w -= schritt; }); seiteLage(); return; }
      if (k === "e" || k === "E") { e.preventDefault(); aendere(c, function (q) { q.w += schritt; }); seiteLage(); return; }
      var dv = e.shiftKey ? 1 : Z.raster || 5;
      var bew = { ArrowLeft: [-dv, 0], ArrowRight: [dv, 0], ArrowUp: [0, -dv], ArrowDown: [0, dv] }[k];
      if (bew) {
        e.preventDefault();
        aendere(c, function (q) { q.x += bew[0]; q.z += bew[1]; });
        seiteLage();
      }
    });

    /* Vollbild */
    function vollbild() {
      var d = document;
      if (d.fullscreenElement === rahmen || rahmen.classList.contains("spiel-vollbild")) {
        if (d.fullscreenElement) d.exitFullscreen();
        rahmen.classList.remove("spiel-vollbild");
        document.documentElement.classList.remove("spiel-vollbild-offen");
      } else if (rahmen.requestFullscreen && !grob) {
        rahmen.requestFullscreen().catch(function () { rahmen.classList.add("spiel-vollbild"); });
      } else {
        rahmen.classList.add("spiel-vollbild");
        document.documentElement.classList.add("spiel-vollbild-offen");
      }
      setTimeout(passeAn, 80);
    }
    document.addEventListener("fullscreenchange", function () { setTimeout(passeAn, 60); });

    var hinweisZeit = 0;
    function zeigeHinweis(txt, dauer) {
      clearTimeout(hinweisZeit);
      hinweis.textContent = txt;
      hinweis.classList.toggle("olab-hinweis-an", !!txt);
      if (dauer) hinweisZeit = setTimeout(function () { hinweis.classList.remove("olab-hinweis-an"); }, dauer);
    }

    /* ---------------------------------------------------------------------
       Seitenleiste
       --------------------------------------------------------------------- */
    var werteFeld = null;                                        // Funktion, die Messwerte füllt
    var lageFelder = null;
    function seiteNeu() {
      for (var k in reiterKnoepfe) reiterKnoepfe[k].setAttribute("aria-pressed", k === Z.reiter ? "true" : "false");
      seitenInhalt.innerHTML = "";
      werteFeld = null; lageFelder = null;
      if (Z.reiter === "bauteil") seiteBauteil();
      else if (Z.reiter === "strahl") seiteStrahl();
      else if (Z.reiter === "mess") seiteMess();
      else seiteRechner();
      seiteWerte();
    }
    function seiteWerte() { if (werteFeld) werteFeld(); }
    function tafel(titel) {
      var t = el("section", "spiel-tafel olab-tafel");
      if (titel) t.appendChild(el("p", "spiel-tafel-titel", titel));
      seitenInhalt.appendChild(t);
      return t;
    }
    function werteListe(paare) {
      var dl = el("dl", "olab-werte");
      paare.forEach(function (p) {
        if (!p) return;
        var d = el("div");
        d.append(el("dt", "", p[0]), el("dd", "", p[1]));
        if (p[2]) d.classList.add(p[2]);
        dl.appendChild(d);
      });
      return dl;
    }
    function regler(pr, wert, setze) {
      var box = el("div", "olab-regler");
      var kopfR = el("label", "olab-regler-kopf");
      kopfR.append(el("span", "", pr.name));
      var eingabe = el("input", "olab-zahl");
      eingabe.type = "number";
      eingabe.step = pr.schritt;
      eingabe.min = pr.min; eingabe.max = pr.max;
      eingabe.value = wert;
      var einheit = el("span", "olab-einheit", pr.einheit || "");
      var zahlBox = el("span", "olab-zahl-box");
      zahlBox.append(eingabe, einheit);
      kopfR.appendChild(zahlBox);
      var schieber = el("input", "loch-regler olab-schieber");
      schieber.type = "range";
      var lg = pr.log && pr.min > 0;
      var zuS = function (v) { return lg ? Math.log(v / pr.min) / Math.log(pr.max / pr.min) * 1000 : v; };
      var vonS = function (s) { var v = lg ? pr.min * Math.pow(pr.max / pr.min, s / 1000) : +s; return Math.round(v / pr.schritt) * pr.schritt; };
      if (lg) { schieber.min = 0; schieber.max = 1000; schieber.step = 1; }
      else { schieber.min = pr.min; schieber.max = pr.max; schieber.step = pr.schritt; }
      schieber.value = zuS(wert);
      schieber.setAttribute("aria-label", pr.name);
      var gemerkt = false;
      schieber.addEventListener("input", function () {
        var v = +vonS(schieber.value).toFixed(6);
        eingabe.value = v;
        setze(v, !gemerkt);
        gemerkt = true;
      });
      schieber.addEventListener("change", function () { gemerkt = false; });
      eingabe.addEventListener("change", function () {
        var v = Math.max(pr.min, Math.min(pr.max, parseFloat(eingabe.value.replace(",", ".")) || 0));
        eingabe.value = v;
        schieber.value = zuS(v);
        setze(v, true);
      });
      box.append(kopfR, schieber);
      box.dataset.prop = pr.id;
      box._stelle = function (v) {                                 // von außen nachführen (Motor), außer beim Ziehen
        if (document.activeElement === schieber || document.activeElement === eingabe) return;
        eingabe.value = v; schieber.value = zuS(v);
      };
      return box;
    }
    function auswahlFeld(pr, wert, setze) {
      var box = el("label", "olab-wahl");
      box.append(el("span", "", pr.name));
      var s = el("select", "spiel-szene-wahl");
      var gefunden = false;
      pr.werte.forEach(function (w) {
        var o = el("option", "", w[1]);
        o.value = String(w[0]);
        if (String(w[0]) === String(wert)) { o.selected = true; gefunden = true; }
        s.appendChild(o);
      });
      if (!gefunden) {
        var o2 = el("option", "", String(wert));
        o2.value = String(wert); o2.selected = true;
        s.appendChild(o2);
      }
      s.addEventListener("change", function () { setze(pr.zahl ? parseFloat(s.value) : s.value); });
      box.appendChild(s);
      return box;
    }

    function seiteBauteil() {
      var c = Z.auswahl ? bauteil(Z.auswahl) : null;
      if (!c) {
        var t0 = tafel("BAUTEIL");
        t0.appendChild(el("p", "olab-leer", (nurFinger ? "Tipp" : "Klick") + " ein Bauteil auf dem Tisch an, um es einzustellen, oder einen Strahl, um ihn zu vermessen."));
        var hilfe = el("ul", "olab-hilfe");
        (nurFinger ? [
          "In der Leiste ein Bauteil antippen, dann auf den Tisch tippen.",
          "Bauteil ziehen: verschieben (rastet am Strahl ein).",
          "Kugel am Auswahlring ziehen: drehen. Feiner geht es mit den Knöpfen unter „Lage und Justage“.",
          "Mit einem Finger über die leere Fläche: Ansicht drehen. Zwei Finger: zoomen und verschieben.",
          "Löschen und Verdoppeln: Bauteil antippen, dann die Knöpfe dieser Tafel. Der Pfeil ↶ über dem Tisch macht rückgängig."
        ] : ["In der Leiste ein Bauteil wählen, dann auf den Tisch klicken.",
          "Bauteil ziehen: verschieben (rastet am Strahl ein). Umschalt: frei.",
          "Kugel am Auswahlring ziehen: drehen. Q/E: 15°, mit Umschalt 1°, mit Alt 0,1°.",
          "Leere Fläche ziehen: Ansicht drehen; rechte Maustaste: verschieben; Rad: zoomen.",
          "Löschen: Mülleimer neben dem Bauteil oder Entf. Strg+D verdoppelt, Strg+Z macht rückgängig, T wechselt zur Draufsicht."
        ]).forEach(function (s) { hilfe.appendChild(el("li", "", s)); });
        t0.appendChild(hilfe);
        var A = aufbauDaten();
        if (A && A.tipp) { var tp = el("p", "olab-probier", A.tipp); t0.appendChild(tp); }
        return;
      }
      var K = katalog(c);
      var t = tafel(K.name.toUpperCase());
      var nameFeld = el("input", "olab-name");
      nameFeld.value = name(c);
      nameFeld.setAttribute("aria-label", "Name des Bauteils");
      nameFeld.addEventListener("change", function () { aendere(c, function (q) { q.name = nameFeld.value.trim() || undefined; }); });
      t.appendChild(nameFeld);
      var info = el("p", "olab-info", K.info);
      t.appendChild(info);
      // Aktionen
      var akt = el("div", "olab-aktionen");
      akt.append(
        knopf("Auf Strahl setzen", "Mitten in den nächsten Strahl stellen und ausrichten", function () {
          var nah = naechsterStrahlAus(Z.erg, c.x, c.z, c.id, 200);
          if (!nah) { zeigeHinweis("Kein Strahl in der Nähe.", 2000); return; }
          aendere(c, function (q) { ausrichtenAufStrahl(q, nah); });
          seiteNeu();
        }),
        knopf("Verdoppeln", "Strg+D", function () { verdopple(c.id); }),
        knopf("Entfernen", "Entf", function () { loesche(c.id); }, "olab-gefahr")
      );
      t.appendChild(akt);

      // Messwerte des Bauteils
      var mt = tafel("MESSWERTE");
      var mBox = el("div", "olab-mess");
      mt.appendChild(mBox);
      werteFeld = function () { messwerteBauteil(c, mBox); };

      // Lage und Justage
      var lt = tafel("LAGE UND JUSTAGE");
      var lage = el("div", "olab-lage");
      var fx = { name: "x", schritt: 0.5, min: -600, max: 600, einheit: "mm" }, fz = { name: "z", schritt: 0.5, min: -500, max: 500, einheit: "mm" };
      var ex = zahlEingabe(fx, c.x, function (v) { aendere(c, function (q) { q.x = v; }); });
      var ez = zahlEingabe(fz, c.z, function (v) { aendere(c, function (q) { q.z = v; }); });
      var ew = zahlEingabe({ name: "Winkel", schritt: 0.01, min: -720, max: 720, einheit: "°" }, +c.w.toFixed(4), function (v) { aendere(c, function (q) { q.w = v; }); });
      lage.append(ex.box, ez.box, ew.box);
      lt.appendChild(lage);
      lageFelder = { x: ex.feld, z: ez.feld, w: ew.feld, tv: null };
      // Justierschrauben
      var just = el("div", "olab-justier");
      var schrittWahl = el("div", "spiel-segment olab-schritt");
      var schritte = [[1, "1"], [0.1, "0,1"], [0.01, "0,01"]];
      Z.justSchritt = Z.justSchritt || 0.1;
      schritte.forEach(function (s) {
        var b = el("button", "uni-wahl-knopf", s[1]);
        b.type = "button";
        b.setAttribute("aria-pressed", Z.justSchritt === s[0] ? "true" : "false");
        b.addEventListener("click", function () {
          Z.justSchritt = s[0];
          schrittWahl.querySelectorAll("button").forEach(function (q, i) { q.setAttribute("aria-pressed", schritte[i][0] === s[0] ? "true" : "false"); });
        });
        schrittWahl.appendChild(b);
      });
      var zeile = function (titel, minus, plus, wertText) {
        var z = el("div", "olab-just-zeile");
        z.append(el("span", "olab-just-name", titel));
        var m = knopf(minus[0], minus[1], minus[2]), p = knopf(plus[0], plus[1], plus[2]);
        var w = el("span", "olab-just-wert", wertText());
        z.append(m, w, p);
        z._wert = w; z._text = wertText;
        return z;
      };
      var zW = zeile("waagerecht", ["◀", "Nach links drehen", function () { aendere(c, function (q) { q.w -= Z.justSchritt * 1e-3 / GRAD; }); seiteLage(); }],
        ["▶", "Nach rechts drehen", function () { aendere(c, function (q) { q.w += Z.justSchritt * 1e-3 / GRAD; }); seiteLage(); }],
        function () { return zahl(((c.w % 360) * GRAD * 1000) % 1000, 2) + " mrad"; });
      var zV = zeile("senkrecht", ["▼", "Nach unten kippen", function () { aendere(c, function (q) { q.tv = (q.tv || 0) - Z.justSchritt; }); seiteLage(); }],
        ["▲", "Nach oben kippen", function () { aendere(c, function (q) { q.tv = (q.tv || 0) + Z.justSchritt; }); seiteLage(); }],
        function () { return zahl(c.tv || 0, 2) + " mrad"; });
      just.append(el("p", "olab-unter", "Justierschrauben (Schritt in mrad)"), schrittWahl, zW, zV);
      lt.appendChild(just);
      lageFelder.zeilen = [zW, zV];

      // Eigenschaften
      if (K.props.length) {
        var et = tafel("EINSTELLUNGEN");
        K.props.forEach(function (pr) {
          var wert = c.p[pr.id];
          var setze = function (v, neuVerlauf) {
            aendere(c, function (q) { q.p[pr.id] = v; }, neuVerlauf === false);
            if (pr.art === "wahl" || pr.art === "schalter") seiteNeu();
          };
          if (pr.art === "zahl") et.appendChild(regler(pr, wert, function (v, n) { aendere(c, function (q) { q.p[pr.id] = v; }, !n); }));
          else if (pr.art === "wahl") et.appendChild(auswahlFeld(pr, wert, setze));
          else if (pr.art === "schalter") {
            var sw = schalter(pr.name, !!wert, function (v) { aendere(c, function (q) { q.p[pr.id] = v; }); });
            sw.classList.add("olab-schalter");
            et.appendChild(sw);
          }
        });
        // Sonderknöpfe
        if (c.typ === "aom" || c.typ === "aod") {
          var bk = el("div", "olab-aktionen");
          [[1, "Bragg +1."], [-1, "Bragg −1."]].forEach(function (m) {
            bk.appendChild(knopf(m[1], "AOM so drehen, dass der einfallende Strahl die Bragg-Bedingung erfüllt", function () {
              var b = einfallend(c);
              if (!b) { zeigeHinweis("Kein Strahl trifft den AOM.", 2000); return; }
              aendere(c, function (q) { q.w = O.braggWinkel(q, b.s.d, b.s.lam, m[0]); });
              seiteNeu();
            }));
          });
          et.appendChild(bk);
        }
        if (c.typ === "koppler") {
          var fk = el("div", "olab-aktionen");
          fk.appendChild(knopf("Faser bewegen", "Die Faser berühren: Doppelbrechung und Polarisation am Ausgang ändern sich (bei PM-Fasern nur die Phase zwischen den Achsen)", function () {
            aendere(c, function (q) { q.p.drift = Math.random() * 10; });
          }));
          if (c.p.partner) fk.appendChild(knopf("Anderes Ende", "Zum zweiten Ende der Faser springen", function () { waehle(c.p.partner); }));
          et.appendChild(fk);
        }
      }
    }
    function zahlEingabe(pr, wert, setze) {
      var box = el("label", "olab-zahl-feld");
      box.append(el("span", "", pr.name));
      var f = el("input", "olab-zahl");
      f.type = "number"; f.step = pr.schritt; f.value = +(+wert).toFixed(3);
      f.addEventListener("change", function () { setze(parseFloat(String(f.value).replace(",", ".")) || 0); });
      var e2 = el("span", "olab-einheit", pr.einheit);
      box.append(f, e2);
      return { box: box, feld: f };
    }
    function seiteLage() {
      var c = Z.auswahl ? bauteil(Z.auswahl) : null;
      if (!c || !lageFelder) return;
      if (document.activeElement !== lageFelder.x) lageFelder.x.value = +c.x.toFixed(3);
      if (document.activeElement !== lageFelder.z) lageFelder.z.value = +c.z.toFixed(3);
      if (document.activeElement !== lageFelder.w) lageFelder.w.value = +c.w.toFixed(4);
      (lageFelder.zeilen || []).forEach(function (z) { z._wert.textContent = z._text(); });
    }
    function einfallend(c) {
      if (!Z.erg) return null;
      var best = null;
      Z.erg.segmente.forEach(function (seg) {
        if (seg.treffer && seg.treffer.f.c.id === c.id && (!best || seg.s.P > best.s.P)) best = seg;
      });
      return best;
    }
    function balken(wert, klasse) {
      var b = el("span", "olab-balken" + (klasse ? " " + klasse : ""));
      var i = el("i");
      i.style.width = Math.max(0, Math.min(100, wert * 100)).toFixed(1) + "%";
      b.appendChild(i);
      return b;
    }
    /* Messwerte je Bauteiltyp */
    function messwerteBauteil(c, box) {
      box.innerHTML = "";
      var m = Z.erg ? Z.erg.messungen[c.id] : null;
      var ein = einfallend(c);
      var lamm, paare = [];
      if (ein && !ein.s.weiss) {
        var b = O.strahlBei(ein, ein.L);
        paare.push(["Einfallend", leistung(ein.s.P)], ["Ø am Bauteil", laenge(2 * b.wt) + (Math.abs(b.wt - b.ws) > 0.02 * b.wt ? " × " + laenge(2 * b.ws) : "")]);
        if (ein.s.nu) paare.push(["Frequenz", freq(ein.s.nu)]);
      }
      if (c.typ === "laser" || c.typ === "faserquelle") {
        var R0 = c.typ === "laser" ? null : O.kopplerModeQ(O.faser(c.p.faser), c.p.lam, c.p.fl, c.p.fokus || 0);
        var mf = O.modenfeld(O.faser(c.p.faser || "pm780"), c.p.lam);
        if (R0) {
          var w = O.wVonQ(R0.q, c.p.lam * 1e-6);
          paare.push(["Strahl-Ø (1/e²)", laenge(2 * w)], ["MFD der Faser", zahl(2 * mf.w, 2) + " µm"], ["Formel 4λf/(π·MFD)", laenge(4 * c.p.lam * 1e-6 * c.p.fl / (Math.PI * 2 * mf.w * 1e-3))]);
          if (!mf.einmodig && O.faser(c.p.faser).art !== "mm") paare.push(["Achtung", "V = " + zahl(mf.V, 2) + " > 2,405: mehrmodig", "olab-warn"]);
        } else {
          var zR = Math.PI * Math.pow(c.p.dm / 2, 2) / (c.p.m2 * c.p.lam * 1e-6);
          paare.push(["Rayleigh-Länge", laenge(zR)], ["Divergenz (halb)", zahl(c.p.m2 * c.p.lam * 1e-6 / (Math.PI * c.p.dm / 2) * 1000, 3) + " mrad"]);
        }
        if (m && m.rueck > 0) paare.push(["Zurück in die Quelle", leistung(m.rueck) + " (" + zahl(10 * Math.log10(m.rueck / (c.p.P || 1)), 0) + " dB)", m.rueck > 1e-3 * c.p.P ? "olab-warn" : ""]);
        box.appendChild(werteListe(paare));
        if (m && m.rueck > 1e-3 * c.p.P) box.appendChild(el("p", "olab-notiz", "Licht läuft zurück in die Quelle. Ein Laser kann davon in der Frequenz springen. Abhilfe: optischer Isolator oder Bauteile leicht schräg stellen."));
        return;
      }
      if (c.typ === "koppler") {
        var t = hauptTreffer(m);
        if (!t) {
          paare.push(["Kopplung", "kein Licht"]);
          if (m && m.aus) paare.push(["Tritt hier aus", leistung(m.aus)]);
          var mf2 = O.modenfeld(O.faser(c.p.faser), 780);
          box.appendChild(werteListe(paare));
          box.appendChild(el("p", "olab-notiz", "Der Koppler schaut entlang seiner Achse. Licht muss von vorn (Seite mit der Linse) kommen."));
          return;
        }
        var I = t.info;
        var gross = el("p", "olab-gross", prozent(I.eta));
        box.appendChild(gross);
        box.appendChild(balken(I.eta, I.eta > 0.7 ? "olab-gut" : ""));
        var fa = I.faser;
        var p2 = [["In die Faser", leistung(t.Pvor * I.eta)], ["Davor", leistung(t.Pvor)]];
        if (fa.art !== "mm") {
          p2.push(["Größe/Fokus passt", prozent(I.teile.form)], ["Lage/Winkel passt", prozent(I.teile.lage)]);
          p2.push(["Ideal-Ø am Koppler", laenge(2 * I.wZiel)]);
          var bb = O.strahlBei(ein, ein.L);
          p2.push(["Dein Strahl-Ø", laenge(2 * bb.wt) + " × " + laenge(2 * bb.ws)]);
        } else {
          p2.push(["Fleck passt in Kern", prozent(I.teile.kern)], ["Kegel passt in NA", prozent(I.teile.na)]);
          p2.push(["Fleck-Ø im Fokus", laenge(2 * I.spot)], ["Kern-Ø", zahl(2 * fa.a, 0) + " µm"]);
        }
        p2.push(["Versatz waagerecht", laenge(I.dx)], ["Versatz senkrecht", laenge(I.dy)],
          ["Winkel waagerecht", zahl(I.th * 1000, 3) + " mrad"], ["Winkel senkrecht", zahl(I.thy * 1000, 3) + " mrad"]);
        var mfd = I.mf;
        p2.push(["Faser", fa.name.replace(/ \(.*/, "")], ["Modenfeld-Ø bei " + zahl(t.s.lam, 0) + " nm", fa.art === "mm" ? zahl(2 * fa.a, 0) + " µm (Kern)" : zahl(2 * mfd.w, 2) + " µm"],
          ["NA (Datenblatt)", zahl(fa.na, 2) + " → Kegel ±" + zahl(Math.asin(fa.na) / GRAD, 1) + "°"]);
        if (fa.art !== "mm") p2.push(["V-Zahl", zahl(mfd.V, 2) + (mfd.einmodig ? " (einmodig)" : " (mehrmodig!)"), mfd.einmodig ? "" : "olab-warn"]);
        if (fa.art === "pm" && m && m.per !== undefined) p2.push(["Pol. auf Achse", zahl(10 * Math.log10(Math.max(m.per, 1e-3)), 1) + " dB"]);
        box.appendChild(werteListe(p2));
        if (mfd.biegeverlust) box.appendChild(el("p", "olab-notiz olab-warn", "Die Wellenlänge liegt weit über der Grenzwellenlänge: Die Mode ist schwach geführt und verliert in Biegungen viel Licht."));
        if (!mfd.einmodig && fa.art !== "mm") box.appendChild(el("p", "olab-notiz olab-warn", "Die Wellenlänge liegt unter der Grenzwellenlänge: Die Faser führt mehrere Moden, das Strahlprofil am Ausgang ist nicht mehr sauber gaußförmig."));
        return;
      }
      if (c.typ === "aom" || c.typ === "aod") {
        var lam = ein ? ein.s.lam : 780;
        var D = O.aomDaten(c, lam);
        var mm = m || {};
        var dB = ein ? 2 * O.strahlBei(ein, ein.L).wt : 0;
        paare.push(["Bragg-Winkel θB", zahl(D.bragg[0] * 1000, 2) + " mrad (" + zahl(D.bragg[0] / GRAD, 3) + "°)"],
          ["Trennung der Ordnungen", zahl(D.trennung[0] * 1000, 2) + " mrad"],
          ["Max. Effizienz (HF)", prozent(D.etaMax)]);
        if (mm.phi !== undefined) paare.push(["Einfall zur Achse", zahl(mm.phi * 1000, 2) + " mrad"]);
        (mm.eta || []).forEach(function (q) { paare.push([(q.m > 0 ? "+1." : "−1.") + " Ordnung", prozent(q.eta)], ["  Abstand zu Bragg", zahl(q.fehl * 1000, 2) + " mrad"]); });
        if (dB) {
          var tr = 0.64 * dB * 1e-3 / D.v;
          paare.push(["Anstiegszeit 0,64·d/v", tr < 1e-6 ? zahl(tr * 1e9, 0) + " ns" : zahl(tr * 1e6, 2) + " µs"]);
        }
        paare.push(["Frequenz", D.freqs.map(function (f) { return zahl(f, 1); }).join(", ") + " MHz"]);
        box.appendChild(werteListe(paare));
        box.appendChild(el("p", "olab-notiz", "+1. Ordnung: Frequenz +f, −1.: −f. Im Doppelpass addiert sich das zu ±2f. Kleiner Fokus im AOM = schnelles Schalten, aber größere Divergenz."));
        return;
      }
      if (c.typ === "photodiode" || c.typ === "kamera" || c.typ === "schirm" || c.typ === "falle") {
        var pd = O.photodiode(c, m ? m.treffer : []);
        box.appendChild(el("p", "olab-gross", leistung(pd.P)));
        var p3 = [["Strahlen auf dem Sensor", String(m ? m.treffer.length : 0)]];
        pd.beats.slice(0, 4).forEach(function (bt) { p3.push(["Schwebung", zahl(bt.df, 2) + " MHz, ±" + leistung(bt.amp)]); });
        if (c.typ === "kamera") {
          var cnv = el("canvas", "olab-kamerabild");
          cnv.width = 160; cnv.height = 160;
          box.appendChild(cnv);
          var kb = O.kameraBild(c, m ? m.treffer : [], 128, c.p.feld);
          zeichneKamera(cnv, kb);
          p3.push(["Ø waagerecht (D4σ)", laenge(kb.dx)], ["Ø senkrecht (D4σ)", laenge(kb.dy)], ["Schwerpunkt", laenge(kb.mx) + " / " + laenge(kb.my)], ["Bildfeld", laenge(kb.feld)]);
        }
        box.appendChild(werteListe(p3));
        if (pd.beats.length) box.appendChild(el("p", "olab-notiz", "Zwei Strahlen derselben Quelle mit verschiedener Frequenz: Die Leistung schwankt mit der Differenzfrequenz. So misst man Frequenzverschiebungen."));
        return;
      }
      if (c.typ === "linse" && ein && !ein.s.weiss) {
        var kind = Z.erg.segmente.filter(function (g) { return g.s.elternSeg === ein.nr; })[0];
        if (kind) {
          var lammK = kind.s.lam * 1e-6, ta = O.tailleVonQ(kind.s.qt, lammK, kind.s.m2);
          paare.push(["Taille dahinter", "Ø " + laenge(2 * ta.w0) + " in " + laenge(ta.bis)], ["Rayleigh-Länge", laenge(ta.zR)]);
        }
        box.appendChild(werteListe(paare));
        return;
      }
      if ((c.typ === "blende" || c.typ === "verschluss" || c.typ === "messer") && m && m.T !== undefined) {
        paare.push(["Durchgelassen", prozent(m.T)]);
        box.appendChild(werteListe(paare));
        box.appendChild(balken(m.T));
        return;
      }
      if (c.typ === "isolator" && m && m.rueck) {
        paare.push(["Rückwärts durch", leistung(m.rueck)]);
      }
      if (ein && !ein.s.weiss && (c.typ === "welle" || c.typ === "polarisator" || c.typ === "pockels" || c.typ === "isolator" || c.typ === "pbs")) {
        paare.push(["Polarisation davor", O.polInfo(ein.s).text]);
        var kinder = Z.erg.segmente.filter(function (g) { return g.s.elternSeg === ein.nr; });
        kinder.forEach(function (k, i) { paare.push([kinder.length > 1 ? "Ausgang " + (i + 1) : "Danach", O.polInfo(k.s).text + " · " + leistung(k.s.P)]); });
      }
      if (paare.length) box.appendChild(werteListe(paare));
      else box.appendChild(el("p", "olab-leer", "Kein Licht trifft dieses Bauteil."));
    }
    function zeichneKamera(cnv, kb) {
      var ctx = cnv.getContext("2d"), N = kb.N, img = ctx.createImageData(N, N);
      var mx = 0;
      for (var q = 0; q < N * N; q++) mx = Math.max(mx, kb.bild[3 * q], kb.bild[3 * q + 1], kb.bild[3 * q + 2]);
      mx = mx || 1;
      for (var p = 0; p < N * N; p++) {
        img.data[4 * p] = Math.min(255, 255 * Math.pow(kb.bild[3 * p] / mx, 0.6));
        img.data[4 * p + 1] = Math.min(255, 255 * Math.pow(kb.bild[3 * p + 1] / mx, 0.6));
        img.data[4 * p + 2] = Math.min(255, 255 * Math.pow(kb.bild[3 * p + 2] / mx, 0.6));
        img.data[4 * p + 3] = 255;
      }
      var tmp = document.createElement("canvas"); tmp.width = N; tmp.height = N;
      tmp.getContext("2d").putImageData(img, 0, 0);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cnv.width, cnv.height);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(tmp, 0, 0, cnv.width, cnv.height);
      // Fadenkreuz und Maßstab
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath(); ctx.moveTo(cnv.width / 2, 0); ctx.lineTo(cnv.width / 2, cnv.height); ctx.moveTo(0, cnv.height / 2); ctx.lineTo(cnv.width, cnv.height / 2); ctx.stroke();
    }

    function seiteStrahl() {
      var t = tafel("STRAHL");
      if (Z.strahl === null || !Z.erg || !Z.erg.segmente[Z.strahl]) {
        t.appendChild(el("p", "olab-leer", (nurFinger ? "Tipp" : "Klick") + " auf einen Strahl im Bild. Hier steht dann, wie stark, wie dick und wie polarisiert er ist, wo seine Taille liegt und welchen Weg er genommen hat."));
        return;
      }
      var seg = Z.erg.segmente[Z.strahl], I = O.segmentInfo(seg), s = seg.s;
      var kopfS = el("p", "olab-strahl-kopf");
      var f = spektralSRGB(s.lam);
      var punkt = el("i", "olab-farbpunkt");
      punkt.style.background = "rgb(" + f.map(function (x) { return Math.round(255 * x); }).join(",") + ")";
      kopfS.append(punkt, document.createTextNode(zahl(s.lam, 0) + " nm" + (s.lam > 720 ? " (Infrarot)" : "") + (s.weiss ? " · aus weißem Licht" : "")));
      t.appendChild(kopfS);
      var paare = [["Leistung", leistung(s.P)]];
      if (s.nu) paare.push(["Frequenz", freq(s.nu)]);
      if (s.ordnung) paare.push(["Beugungsordnung", s.ordnung]);
      paare.push(["Polarisation", O.polInfo(s).text]);
      if (!s.unpol && !s.weiss) {
        var pi = O.polInfo(s);
        paare.push(["Anteil p / s", prozent(pi.H) + " / " + prozent(pi.V)]);
      }
      paare.push(["Länge dieses Stücks", laenge(seg.L)]);
      if (s.n > 1.0001) paare.push(["Im Glas, n", zahl(s.n, 4)]);
      if (!s.weiss) {
        paare.push(["Ø am Anfang (1/e²)", laenge(I.dAnfang[0]) + (Math.abs(I.dAnfang[0] - I.dAnfang[1]) > 0.02 * I.dAnfang[0] ? " × " + laenge(I.dAnfang[1]) : "")]);
        paare.push(["Ø am Ende", laenge(I.dEnde[0]) + (Math.abs(I.dEnde[0] - I.dEnde[1]) > 0.02 * I.dEnde[0] ? " × " + laenge(I.dEnde[1]) : "")]);
        var tt = I.tailleT;
        paare.push(["Taille w₀ (Radius)", laenge(tt.w0)]);
        paare.push(["Lage der Taille", tt.bis >= 0 ? laenge(tt.bis) + " nach dem Anfang" : laenge(-tt.bis) + " vor dem Anfang"]);
        paare.push(["Rayleigh-Länge", laenge(tt.zR)]);
        paare.push(["Divergenz (halb)", zahl(I.divergenz * 1000, 3) + " mrad"]);
        if (s.m2 > 1.01) paare.push(["M²", zahl(s.m2, 2)]);
        if (Math.abs(s.y) > 1e-4 || Math.abs(s.ty) > 1e-6) paare.push(["Höhe / Neigung", laenge(s.y) + " / " + zahl(s.ty * 1000, 3) + " mrad"]);
      }
      t.appendChild(werteListe(paare));
      if (!s.weiss) {
        var plotT = tafel("STRAHLRADIUS LÄNGS DES STÜCKS");
        var cnv = el("canvas", "olab-plot");
        plotT.appendChild(cnv);
        plotT.appendChild(el("p", "olab-plot-legende", "Radius w(z) waagerecht (voll) und senkrecht (gestrichelt), Taille markiert"));
        requestAnimationFrame(function () { zeichneW(cnv, seg); });
      }
      if (!s.unpol && !s.weiss) {
        var polT = tafel("POLARISATION (BLICK GEGEN DEN STRAHL)");
        var pc = el("canvas", "olab-pol");
        polT.appendChild(pc);
        requestAnimationFrame(function () { zeichnePol(pc, s); });
      }
      var wt = tafel("WEG DES LICHTS");
      var ol = el("ol", "olab-weg");
      I.weg.forEach(function (w) { ol.appendChild(el("li", "", w)); });
      wt.appendChild(ol);
    }
    function zeichneW(cnv, seg) {
      var r = cnv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      cnv.width = Math.max(10, r.width * d); cnv.height = Math.max(10, r.height * d);
      var ctx = cnv.getContext("2d"), W = cnv.width, Hc = cnv.height;
      ctx.clearRect(0, 0, W, Hc);
      var n = 200, wmax = 0, ws = [], wv = [];
      for (var i = 0; i <= n; i++) {
        var b = O.strahlBei(seg, seg.L * i / n);
        ws.push(b.wt); wv.push(b.ws);
        wmax = Math.max(wmax, b.wt, b.ws);
      }
      var rand = 26 * d, x0 = rand, x1 = W - 8 * d, ym = Hc / 2, sy = (Hc / 2 - 10 * d) / (wmax || 1);
      ctx.strokeStyle = css("linie"); ctx.lineWidth = d;
      ctx.beginPath(); ctx.moveTo(x0, ym); ctx.lineTo(x1, ym); ctx.stroke();
      var f = spektralSRGB(seg.s.lam);
      var farbe = "rgb(" + f.map(function (x) { return Math.round(255 * x); }).join(",") + ")";
      [[ws, []], [wv, [4 * d, 4 * d]]].forEach(function (q) {
        ctx.setLineDash(q[1]); ctx.strokeStyle = farbe; ctx.lineWidth = 1.6 * d;
        [1, -1].forEach(function (sg) {
          ctx.beginPath();
          for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = ym - sg * q[0][i] * sy; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          ctx.stroke();
        });
      });
      ctx.setLineDash([]);
      var ta = O.tailleVonQ(seg.s.qt, seg.s.lam * 1e-6, seg.s.m2, seg.s.n);
      ctx.fillStyle = css("text-schwach");
      ctx.font = (11 * d) + "px " + getComputedStyle(document.body).getPropertyValue("--schrift-mono");
      if (ta.bis > 0 && ta.bis < seg.L) {
        var xt = x0 + (x1 - x0) * ta.bis / seg.L;
        ctx.strokeStyle = css("labor"); ctx.setLineDash([2 * d, 3 * d]);
        ctx.beginPath(); ctx.moveTo(xt, 4 * d); ctx.lineTo(xt, Hc - 4 * d); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillText("w₀", xt + 4 * d, 14 * d);
      }
      ctx.fillText(laenge(wmax), 2 * d, 14 * d);
      ctx.fillText("0", x0, Hc - 3 * d);
      var lt = laenge(seg.L);
      ctx.fillText(lt, x1 - ctx.measureText(lt).width, Hc - 3 * d);
    }
    function zeichnePol(cnv, s) {
      var r = cnv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      cnv.width = Math.max(10, r.width * d); cnv.height = Math.max(10, r.height * d);
      var ctx = cnv.getContext("2d"), W = cnv.width, Hc = cnv.height, R = Math.min(W, Hc) / 2 - 14 * d;
      ctx.clearRect(0, 0, W, Hc);
      ctx.strokeStyle = css("linie"); ctx.lineWidth = d;
      ctx.beginPath(); ctx.moveTo(W / 2 - R - 6 * d, Hc / 2); ctx.lineTo(W / 2 + R + 6 * d, Hc / 2);
      ctx.moveTo(W / 2, Hc / 2 - R - 6 * d); ctx.lineTo(W / 2, Hc / 2 + R + 6 * d); ctx.stroke();
      ctx.fillStyle = css("text-schwach");
      ctx.font = (11 * d) + "px " + getComputedStyle(document.body).getPropertyValue("--schrift-mono");
      ctx.fillText("p", W / 2 + R + 2 * d, Hc / 2 - 4 * d);
      ctx.fillText("s", W / 2 + 4 * d, Hc / 2 - R - 2 * d);
      ctx.strokeStyle = css("labor"); ctx.lineWidth = 2 * d;
      ctx.beginPath();
      for (var i = 0; i <= 64; i++) {
        var t = i / 64 * 2 * Math.PI;
        // Blick gegen den Strahl: e_h zeigt (in Strahlrichtung gesehen) nach links, also hier nach rechts
        var x = s.ph[0] * Math.cos(t) + s.ph[1] * Math.sin(t), y = s.pv[0] * Math.cos(t) + s.pv[1] * Math.sin(t);
        var px = W / 2 + R * x, py = Hc / 2 - R * y;
        if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.stroke();
    }

    function seiteMess() {
      var t = tafel("ALLE MESSWERTE");
      var liste = el("div", "olab-messliste");
      t.appendChild(liste);
      werteFeld = function () {
        liste.innerHTML = "";
        var n = 0;
        Z.aufbau.bauteile.forEach(function (c) {
          var w = kurzWert(c);
          if (!w && !(c.typ === "photodiode" || c.typ === "kamera" || c.typ === "koppler")) return;
          n++;
          var b = el("button", "olab-mess-zeile");
          b.type = "button";
          b.append(el("span", "", name(c)), el("b", "", w || "kein Licht"));
          b.addEventListener("click", function () { waehle(c.id); });
          liste.appendChild(b);
        });
        if (!n) liste.appendChild(el("p", "olab-leer", "Noch keine Detektoren. Stell eine Photodiode, eine Kamera oder eine Glasfaser in den Strahl."));
        var st = el("p", "olab-status", Z.erg ? Z.erg.segmente.length + " Strahlstücke, gerechnet in " + zahl(Z.rechenzeit || 0, 1) + " ms" + (Z.erg.abgebrochen ? " (abgebrochen: zu viele Strahlen)" : "") : "");
        liste.appendChild(st);
      };
    }

    /* Rechner für Gauß-Strahlen und Fasern */
    function seiteRechner() {
      var feld = function (box, name, wert, einheit, schritt) {
        var l = el("label", "olab-zahl-feld");
        l.append(el("span", "", name));
        var f = el("input", "olab-zahl");
        f.type = "number"; f.value = wert; f.step = schritt || "any";
        l.append(f, el("span", "olab-einheit", einheit));
        box.appendChild(l);
        return f;
      };
      var ausgabe = function (box) { var d = el("div", "olab-rechen-aus"); box.appendChild(d); return d; };
      var lamListe = function (box) {
        var l = el("label", "olab-wahl"); l.append(el("span", "", "Wellenlänge"));
        var s = el("select", "spiel-szene-wahl");
        O.LASER_LAM.forEach(function (w) { var o = el("option", "", w[1]); o.value = w[0]; if (w[0] === 780) o.selected = true; s.appendChild(o); });
        l.appendChild(s); box.appendChild(l); return s;
      };

      // 1) Faser → paralleler Strahl
      var t1 = tafel("FASER → PARALLELER STRAHL");
      var s1 = lamListe(t1);
      var fl = el("label", "olab-wahl"); fl.append(el("span", "", "Faser"));
      var fsel = el("select", "spiel-szene-wahl");
      O.FASERN.forEach(function (f) { if (f.art === "mm") return; var o = el("option", "", f.name); o.value = f.id; if (f.id === "pm780") o.selected = true; fsel.appendChild(o); });
      fl.appendChild(fsel); t1.appendChild(fl);
      var f1 = feld(t1, "Brennweite f", 11, "mm", 0.01);
      var D1 = feld(t1, "Oder: gewünschter Ø", 2, "mm", 0.01);
      var a1 = ausgabe(t1);
      function r1() {
        var lam = +s1.value, fa = O.faser(fsel.value), mf = O.modenfeld(fa, lam), mfd = 2 * mf.w * 1e-3, f = +f1.value, lamm = lam * 1e-6;
        var D = 4 * lamm * f / (Math.PI * mfd), fNeu = (+D1.value) * Math.PI * mfd / (4 * lamm);
        a1.innerHTML = "";
        a1.appendChild(werteListe([
          ["MFD bei " + lam + " nm", zahl(mfd * 1000, 2) + " µm"],
          ["Strahl-Ø 4λf/(π·MFD)", laenge(D)],
          ["Schätzung 2·f·NA", laenge(2 * f * fa.na)],
          ["Rayleigh-Länge", laenge(Math.PI * D * D / 4 / lamm)],
          ["Für Ø " + zahl(+D1.value, 2) + " mm nötig", "f = " + laenge(fNeu)],
          mf.einmodig ? null : ["Achtung", "bei " + lam + " nm mehrmodig", "olab-warn"]
        ]));
      }
      [s1, fsel, f1, D1].forEach(function (x) { x.addEventListener("input", r1); x.addEventListener("change", r1); });
      r1();

      // 2) Fokus einer Linse
      var t2 = tafel("FOKUS EINER LINSE");
      var s2 = lamListe(t2);
      var D2 = feld(t2, "Strahl-Ø vor der Linse", 2, "mm", 0.01);
      var f2 = feld(t2, "Brennweite f", 100, "mm", 1);
      var m2 = feld(t2, "M²", 1, "", 0.01);
      var a2 = ausgabe(t2);
      function r2() {
        var lamm = +s2.value * 1e-6, D = +D2.value, f = +f2.value, M2 = +m2.value || 1;
        var d0 = 4 * M2 * lamm * f / (Math.PI * D), zR = Math.PI * d0 * d0 / (4 * M2 * lamm);
        a2.innerHTML = "";
        a2.appendChild(werteListe([["Fokus-Ø 4M²λf/(πD)", laenge(d0)], ["Rayleigh-Länge", laenge(zR)], ["Tiefenschärfe 2·zR", laenge(2 * zR)], ["Öffnungswinkel (halb)", zahl(D / (2 * f) * 1000, 2) + " mrad"]]));
      }
      [s2, D2, f2, m2].forEach(function (x) { x.addEventListener("input", r2); x.addEventListener("change", r2); });
      r2();

      // 3) Teleskop
      var t3 = tafel("TELESKOP (KEPLER/GALILEI)");
      var g1 = feld(t3, "f₁", 50, "mm", 1), g2 = feld(t3, "f₂", 150, "mm", 1), gD = feld(t3, "Ø davor", 1, "mm", 0.01);
      var a3 = ausgabe(t3);
      function r3() {
        var F1 = +g1.value, F2 = +g2.value;
        a3.innerHTML = "";
        a3.appendChild(werteListe([["Vergrößerung |f₂/f₁|", zahl(Math.abs(F2 / F1), 3)], ["Ø danach", laenge(+gD.value * Math.abs(F2 / F1))], ["Abstand f₁ + f₂", laenge(F1 + F2)], ["Bild", F1 * F2 > 0 ? "umgekehrt (Kepler, mit Fokus)" : "aufrecht (Galilei, ohne Fokus)"]]));
      }
      [g1, g2, gD].forEach(function (x) { x.addEventListener("input", r3); });
      r3();

      // 4) Gauß-Strahl im Abstand z
      var t4 = tafel("GAUSS-STRAHL IM ABSTAND z");
      var s4 = lamListe(t4);
      var w4 = feld(t4, "Taillen-Ø 2w₀", 0.1, "mm", 0.001), z4 = feld(t4, "Abstand z", 50, "mm", 1);
      var a4 = ausgabe(t4);
      function r4() {
        var lamm = +s4.value * 1e-6, w0 = +w4.value / 2, z = +z4.value, zR = Math.PI * w0 * w0 / lamm;
        var w = w0 * Math.sqrt(1 + (z / zR) * (z / zR)), R = z ? z * (1 + (zR / z) * (zR / z)) : Infinity;
        a4.innerHTML = "";
        a4.appendChild(werteListe([["Rayleigh-Länge", laenge(zR)], ["Ø bei z", laenge(2 * w)], ["Krümmungsradius R(z)", isFinite(R) ? laenge(R) : "∞ (eben)"], ["Gouy-Phase", zahl(Math.atan(z / zR) / GRAD, 1) + "°"], ["Divergenz (halb)", zahl(lamm / (Math.PI * w0) * 1000, 3) + " mrad"]]));
      }
      [s4, w4, z4].forEach(function (x) { x.addEventListener("input", r4); x.addEventListener("change", r4); });
      r4();

      // 5) AOM
      var t5 = tafel("AOM / AOD");
      var s5 = lamListe(t5);
      var af = feld(t5, "Frequenz f", 80, "MHz", 0.1), av = feld(t5, "Schallgeschw. v", 4200, "m/s", 10), ad = feld(t5, "Strahl-Ø im Kristall", 0.2, "mm", 0.01);
      var a5 = ausgabe(t5);
      function r5() {
        var lam = +s5.value * 1e-9, f = +af.value * 1e6, v = +av.value, d = +ad.value * 1e-3;
        var th = lam * f / v, tr = 0.64 * d / v;
        a5.innerHTML = "";
        a5.appendChild(werteListe([["Trennwinkel λf/v", zahl(th * 1000, 2) + " mrad"], ["Bragg-Winkel", zahl(th / 2 * 1000, 2) + " mrad"], ["Abstand nach 200 mm", laenge(200 * th)], ["Anstiegszeit 0,64·d/v", tr < 1e-6 ? zahl(tr * 1e9, 1) + " ns" : zahl(tr * 1e6, 2) + " µs"], ["Doppelpass-Verschiebung", zahl(2 * f / 1e6, 1) + " MHz"]]));
      }
      [s5, af, av, ad].forEach(function (x) { x.addEventListener("input", r5); x.addEventListener("change", r5); });
      r5();
    }

    /* ---------------------------------------------------------------------
       Größe, Zeichnen
       --------------------------------------------------------------------- */
    function passeAn() {
      var r = buehne.getBoundingClientRect();
      var b = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      groesse.b = b; groesse.h = h;
      renderer.setSize(b, h, false);
      cv.style.width = b + "px"; cv.style.height = h + "px";
      kamera.aspect = b / h;
      kamera.updateProjectionMatrix();
      var pb = Math.round(b * dpr), ph = Math.round(h * dpr);
      if (hdr) {
        zielSzene.setSize(pb, ph);
        var w = pb, hh = ph;
        for (var i = 0; i < runter.length; i++) {
          w = Math.max(1, w >> 1); hh = Math.max(1, hh >> 1);
          runter[i].setSize(w, hh);
          if (i < hoch.length) hoch[i].setSize(w, hh);
        }
      }
      strahlMat.uniforms.uAufl.value.set(pb, ph);
      strahlMat.uniforms.uMinPx.value = 1.5 * dpr;
      auswahlStrahl.material.uniforms.uMinPx.value = 5 * dpr;
      anfordern();
    }
    if (window.ResizeObserver) new ResizeObserver(passeAn).observe(buehne);
    else window.addEventListener("resize", passeAn);

    
    function lichtAn(knopfDruck) {
      if (U.wenigBewegung || !Z.erg) { if (knopfDruck) zeigeHinweis("Bewegung ist reduziert: Das Licht erscheint sofort.", 2500); return; }
      var L = Z.wegEnde || 1;
      Z.anim = { t0: performance.now(), dauer: Math.max(1.4, Math.min(3.6, L / 650)) };
      strahlMat.uniforms.uZeit.value = 0;
      ankunftNeu();
      anfordern();
    }
    /* Was sich von selbst bewegt: Lichtwelle, Pfeile auf Schirmen, Motoren,
       wackelnde Fasern. Bei prefers-reduced-motion steht alles still. */
    Z.motoren = []; Z.polSchirm = false;
    function bewegteTeile() {
      Z.motoren = Z.aufbau.bauteile.filter(function (c) { return (c.p.motor && (c.typ === "welle" || c.typ === "polarisator")) || (c.typ === "koppler" && c.p.wackeln); });
      Z.polSchirm = Z.aufbau.bauteile.some(function (c) { return c.typ === "schirm" && c.p.pol; });
    }
    function laeuft() { return Z.polZeigen || Z.polSchirm || Z.motoren.length > 0; }
    var werteUhr = 0;
    function motorSchritt(dt) {
      Z.motoren.forEach(function (c) {
        if (c.typ === "koppler") {
          // langsames, ungleichmäßiges Biegen der Faser
          c.p.drift = (c.p.drift || 0) + dt * 0.25 * (1.2 + Math.sin(Z.zeit * 0.8) + 0.5 * Math.sin(Z.zeit * 2.3));
        } else {
          var w = (c.p.achse || 0) + c.p.motor * dt;
          c.p.achse = Math.round((((w + 180) % 360 + 360) % 360 - 180) * 100) / 100;
          lageSetzen(c);
        }
      });
      try { Z.erg = O.verfolge(Z.aufbau); } catch (e) { return; }
      strahlenNeu();
      schirmeNeu();
      schilderNeu();
      zielNeu();
      werteUhr += dt;
      if (werteUhr > 0.25) {
        werteUhr = 0; seiteWerte();
        var c = Z.auswahl && bauteil(Z.auswahl);
        var r = c && c.p.motor && seitenInhalt.querySelector('.olab-regler[data-prop="achse"]');
        if (r && r._stelle) r._stelle(c.p.achse);
      }
    }
    var geplant = false, letzteZeit = 0;
    function anfordern() {
      if (geplant) return;
      geplant = true;
      requestAnimationFrame(bild);
    }
    function bild(t) {
      geplant = false;
      var dt = letzteZeit ? Math.min(0.1, (t - letzteZeit) / 1000) : 0.016;
      letzteZeit = t;
      var weiter = kameraGleiten(dt);
      if (Z.anim) {
        var tt = (performance.now() - Z.anim.t0) / 1000 / Z.anim.dauer;
        if (tt >= 1) {
          Z.anim = null;
          strahlMat.uniforms.uZeit.value = 1e9; strahlMat.uniforms.uKopf.value = 0;
          zielNeu(); schilderNeu();
        } else {
          strahlMat.uniforms.uZeit.value = (Z.wegEnde || 1) * tt;
          strahlMat.uniforms.uKopf.value = 1 - tt * tt;
          weiter = true;
        }
        ankunftNeu();
        if (Z.anim) { zielNeu(); schilderNeu(); }
      }
      if (!U.wenigBewegung && laeuft()) {
        Z.zeit += dt;
        Z.verschub = WELLE_V * Z.zeit;
        welleMat.uniforms.uVerschub.value = Z.verschub;
        if (Z.motoren.length) motorSchritt(dt);
        else if (Z.polSchirm) schirmeNeu();
        weiter = true;
      }
      kameraSetzen();
      strahlMat.uniforms.uDick.value = Z.dicke;
      rendere();
      schilder.aktualisiere(kamera, groesse.b, groesse.h);
      muellLage();
      if (weiter) anfordern();
      else letzteZeit = 0;
    }

    /* ---------------------------------------------------------------------
       Los
       --------------------------------------------------------------------- */
    aufbauListeNeu();
    var gespeichert = null;
    try { gespeichert = JSON.parse(localStorage.getItem(SPEICHER) || "null"); } catch (e) { gespeichert = null; }
    var hash = (location.hash || "").replace(/^#/, "");
    Z.modus = "entdecken";
    setzeModus(gespeichert && gespeichert.modus === "labor" ? "labor" : "entdecken", false);
    if (hash.indexOf("a=") === 0) {
      var arr = ausLink(hash.slice(2));
      if (arr) { Z.aufbau.bauteile = arr; Z.aufbauId = null; syncAlle(); rechne(); }
      else ladeAufbau("regenbogen");
    } else if (hash && AUF.liste.some(function (a) { return a.id === hash; })) {
      ladeAufbau(hash);
    } else if (gespeichert && gespeichert.bauteile && gespeichert.bauteile.length) {
      Z.aufbau.bauteile = gespeichert.bauteile.filter(function (c) { return O.KATALOG[c.typ]; });
      Z.aufbauId = gespeichert.id || null;
      syncAlle(); rechne();
    } else {
      ladeAufbau("regenbogen");
      setTimeout(function () { zeigeHinweis("Mehr Versuche findest du oben unter „Versuche“.", 5000); }, 3200);
    }
    aufbauListeNeu();
    hudNeu();
    seiteNeu();
    passeAn();
    ansichtZurueck();
    Z.kam.abstand = Z.kamZiel.abstand; Z.kam.ziel.copy(Z.kamZiel.ziel); Z.kam.hoehe = Z.kamZiel.hoehe; Z.kam.az = Z.kamZiel.az;
    Z.kamZiel = null;
    anfordern();

    buehne._olab = {
      Z: Z, O: O, rechne: rechne, lade: ladeAufbau, waehle: waehle, waehleStrahl: waehleStrahl, bauteil: bauteil,
      draufsicht: draufsicht, setzeModus: setzeModus, renderer: renderer, kamera: kamera, anfordern: anfordern,
      aendere: aendere, seiteNeu: seiteNeu, platziere: platziere, szene: szene, bauGruppe: bauGruppe,
      galerie: galerieZeigen, lichtAn: lichtAn, strahlZeit: function () { return strahlMat.uniforms.uZeit.value; }
    };
  }

  function los() {
    document.querySelectorAll('.uni-buehne[data-universum="optik-labor"]').forEach(start);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los);
  else los();
})();
