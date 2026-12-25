/* =========================================================================
   INTERAKTIVES UNIVERSUM – Modell „Schwarzes Loch & Gravitationslinse“
   =========================================================================
   Seite: themen/universum/schwarzes-loch.html, Doku: _doku/universum.md.

   Das Bild entsteht durch Raytracing in der Schwarzschild-Raumzeit: Für
   jeden Bildpunkt verfolgt ein Fragment-Shader einen Lichtstrahl rückwärts
   von der Kamera aus. Einheiten: Schwarzschild-Radius r_s = c = 1.

   Physik (in der Seite erklärt, in Python nachgeprüft):
   - Lichtbahn: In Schwarzschild-Koordinaten (r, φ) als flache Polar-
     koordinaten gelesen gehorcht ein Lichtstrahl exakt der Gleichung
     d²x/dλ² = −1,5 · h² · x / r⁵ mit h = |x × dx/dλ| (erhalten). Sie
     ergibt die Bahngleichung u'' + u = 1,5 u² (u = 1/r). Integration mit
     Runge-Kutta 4, Schrittweite ∝ r. Einfang für b < 3√3/2 ≈ 2,598.
   - Kamera = ruhender Beobachter: Der lokale Blickwinkel α wird über
     tan β = tan α / √(1 − 1/r) in die Koordinatenrichtung umgerechnet;
     Stoßparameter b = r sin α / √(1 − 1/r).
   - Scheibe: dünn, in der Ebene y = 0, von der ISCO (r = 3) bis r = 15.
     Temperatur T ∝ r^(−3/4) (1 − √(3/r))^(1/4) (Shakura-Sunyaev mit
     Innenrand-Bedingung), Maximum bei r = 49/12. Frequenzfaktor
     g = 1 / (u^t (1 − Ω b_y)) · 1/√(1 − 1/r_Kamera) mit
     u^t = 1/√(1 − 1,5/r), Ω = √(0,5/r³) (Kepler). Beobachtet: T·g,
     Helligkeit ∝ (gT)⁴ (bolometrisch). Farbe = Planck-Spektrum, mit
     CIE-1931-Normspektralwerten (Fit von Wyman, Sloan & Shirley 2013)
     nach linearem sRGB umgerechnet – physikalisch, darum NICHT aus CSS.
   - Hintergrund: Milchstraße (einmal in eine Würfeltextur gerendert),
     Sterne prozedural mit Bildpunkt-Fußabdruck (fwidth), so dass
     Vergrößerung durch die Linse die Sterne heller und zu Bögen macht.

   - Helligkeit im sichtbaren Licht: Planck-Strahler bei 555 nm,
     I ∝ 1/(exp(25 924 K / T) − 1); beobachtet bei T·g (exakt für
     Schwarzkörper, weil I_ν/ν³ erhalten bleibt).
   - Ansicht „Hineinfallen“: Kamera fällt frei aus der Ruhe im Unendlichen,
     Geschwindigkeit gegenüber ruhenden Beobachtern β = √(1/r). Aberration
     und Doppler (Lorentz-Transformation) im Shader; Körper und
     Spaghettifizierung in js/universum/schwarzes-loch-fall.js.

   - Hinter dem Horizont (Schritt 381): Für den frei fallenden Beobachter
     gilt in Painlevé-Gullstrand-Koordinaten Strahlrichtung d + β·n0,
     Stoßparameter b = r sin α / (1 + β cos α), Frequenzfaktor
     1 / (1 + β cos α), β = √(1/r) auch für r < 1 (dann β > 1). Außen
     identisch mit ruhendem Beobachter + Lorentz-Transformation (in Node
     verglichen). Probe: Schatten am Horizont cot(θ/2) = 3√3/2 → θ = 42°.
   - Ansichten „Der Weg des Lichts“ (Bahn eines angetippten Bildpunkts,
     dieselbe Funktion verfolge() wie für die Schilder) und „Ein Glutfleck
     kreist“ (heller Fleck auf der Kreisbahn r = 4,5).

   Darstellung: HDR-Zielbild (halbe Gleitkommazahlen) → Bloom (Dual-
   Filter) → ACES-Filmkurve. Die Auflösung passt sich der Bildrate an.
   Ohne Gleitkomma-Zielbilder: direkte Ausgabe ohne Bloom.
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D;
  if (!THREE || !U) return;

  /* ---------------------------------------------------------------------
     Physikalische Größen (Einheiten: r_s = c = 1)
     --------------------------------------------------------------------- */
  var R_IN = 3, R_AUS = 15;
  var B_KRIT = 1.5 * Math.sqrt(3);           // 2,598: Rand des Schattens (Stoßparameter)
  var RS_KM_SONNE = 2.954;                   // r_s je Sonnenmasse in km (Sgr A*: 1,27 · 10⁷ km)
  var ZEITFAKTOR = 6;                        // r_s/c je Sekunde: Innenrand ≈ 7,7 s je Umlauf
  var R_MIN = 3.4, R_MAX = 120;
  var FOV = 52;                              // senkrechter Bildwinkel in Grad
  var TAN = Math.tan(FOV * Math.PI / 360);
  var TAN_FALL = Math.tan(35 * Math.PI / 180); // beim Hineinfallen 70°
  var F = window.LochFall;
  var R_INNEN = 0.03;                        // bis hierhin wird das Bild hinter dem Horizont gerechnet
  var FLECK_R = 4.5;                         // Bahnradius des Glutflecks (r_s)
  /* Fallrichtung: 22° über der Scheibe */
  var FALL_N = [Math.cos(0.384) * Math.sin(0.5), Math.sin(0.384), Math.cos(0.384) * Math.cos(0.5)];

  /* ---------------------------------------------------------------------
     Ansichten. r = Abstand (r_s), hoehe = Blick über der Scheibe (Grad),
     dreh = Drehung um die Achse (Grad, nur für den Hintergrund wichtig).
     --------------------------------------------------------------------- */
  /* Ansichten (Schritt 92, Wunsch des Betreibers: unspektakuläre raus,
     fesselnde rein, je Ansicht nur die passenden Beschriftungen).
     Felder: r, hoehe, dreh = Kamera (r_s, Grad); an = Schalter beim Öffnen;
     schilder = welche Beschriftungen erscheinen ("kreise" = Schatten- und
     Horizont-Kreis); aktion.schalter = Effekt der Ansicht (die Schalter
     „eht“ und „zeitraffer“ erscheinen nur in ihrer Ansicht in der Tafel
     Darstellung; die Infotafel hat seit Schritt 93 keine Knöpfe mehr,
     Wunsch des Betreibers); kamera = "umlauf"
     (Kreisbahn) oder "rand" (steht bei r, Blick frei schwenkbar, gier/nick
     in Grad); groesse = Größenvergleich, Abstand je Masse in rMasse.
     Zahlen in Python nachgerechnet:
     - Schatten-Durchmesser 2 asin(3√3/2 · √(1 − 1/r)/r): r = 14 → 20,6°
       (40 Vollmonde à 0,52°).
     - Kreisbahn r = 16 (außerhalb der Scheibe, darum kreuzt sie die
       Scheibe nie, egal wie geneigt): β = √(0,5/(r − 1)) = 0,18 gegen
       ruhende Beobachter, Umlauf 2π√(2r³) t_s = 569 t_s, bei Sgr A* 6,7 h.
     - Rand r = 1,7: Schatten-Halbwinkel 78,7°, also 40 % des Himmels
       schwarz; Licht von außen 1,56-fach blauverschoben; Schub zum
       Stillstehen 0,5/(r²√(1 − 1/r)) c²/r_s = 1,9 · 10⁵ g bei Sgr A*,
       130 g bei M87*. */
  var ANSICHTEN = [
    { id: "scheibe", titel: "Ein Schwarzes Loch", r: 30, hoehe: 7, dreh: 20,
      an: { scheibe: true, galaxie: false, hilfe: true },
      schilder: ["rueck", "unter", "schatten", "horizont", "ring", "zu", "weg", "kreise"],
      kurz: "Leuchtende Scheibe aus Gas, in der Mitte der Schatten",
      text: "Heißes Gas kreist in einer flachen Scheibe um das Loch. Seltsam ist, dass du auch die Rückseite der Scheibe siehst: Sie erscheint als Bogen über dem Loch, und darunter taucht die Unterseite auf. Beides ist Licht, das auf dem Weg zu dir um das Loch herumgebogen wurde. Schalte unten links die Lichtablenkung aus und vergleiche.",
      fakt: "Ohne Lichtablenkung bliebe nur eine flache Scheibe vor einer kleinen schwarzen Kugel übrig." },
    { id: "strahl", titel: "Der Weg des Lichts", r: 22, hoehe: 9, dreh: 20, strahl: true,
      an: { scheibe: true, galaxie: false, hilfe: true }, schilder: ["rueck", "unter", "ring", "schatten"],
      kurz: "Tippe ins Bild: Woher kommt dieses Licht?",
      text: "Jeder Punkt im Bild ist ein Lichtstrahl, der bei dir ankommt. Tippe auf eine Stelle, zum Beispiel auf den Bogen über dem Loch. Die Tafel „Der Weg des Lichts“ zeigt dann von der Seite, welchen Weg genau dieses Licht genommen hat: geradeaus, um das Loch herumgebogen oder gar nicht, weil es im Loch verschwunden wäre.",
      fakt: "Nahe am Rand des Schattens läuft das Licht eine ganze Runde oder mehr um das Loch, bevor es entkommt." },
    { id: "schatten", titel: "Der Schatten", r: 14, hoehe: 22, dreh: 40,
      an: { scheibe: false, galaxie: false, hilfe: true }, schilder: ["schatten", "horizont", "ring", "kreise"],
      kurz: "Schatten 2,6-mal so groß wie der Horizont",
      text: "Ohne Scheibe bleibt nur der Sternhimmel hinter dem Loch. In der Mitte ist er schwarz: Jedes Licht, das weniger als 2,6 Schwarzschild-Radien am Loch vorbeizielt, fällt hinein. Am Rand des Schattens drängen sich die Sterne, verzerrt und doppelt. Dort laufen Strahlen einmal oder mehrmals um das Loch, bevor sie zu dir gelangen.",
      aktion: { schalter: "scheibe", an: "Scheibe ausblenden", aus: "Scheibe einblenden" },
      fakt: "Aus dieser Entfernung ist der Schatten so breit wie 40 Vollmonde nebeneinander." },
    { id: "doppler", titel: "Hell und dunkel", r: 22, hoehe: 14, dreh: 65,
      an: { scheibe: true, galaxie: false, hilfe: true }, schilder: ["zu", "weg"],
      kurz: "Gas am Innenrand: halbe Lichtgeschwindigkeit",
      text: "Die linke Seite der Scheibe kommt auf dich zu, die rechte fliegt von dir weg. Darum leuchtet die eine Seite viel heller und bläulicher als die andere (Dopplereffekt). Außerdem verliert alles Licht Energie, wenn es aus der Nähe des Lochs herausklettert. Schalte beides aus, dann leuchtet die Scheibe ringsum gleich.",
      aktion: { schalter: "verschiebung", an: "Rot-/Blauverschiebung aus", aus: "Rot-/Blauverschiebung an" },
      fakt: "Echte Scheiben leuchten vor allem im Ultravioletten oder im Röntgenlicht." },
    /* Glutfleck: r = 4,5 r_s (9 GM/c²). Nachgerechnet: β = √(0,5/(r − 1)) = 0,38
       gegen ruhende Beobachter, Umlauf 2π√(2r³) t_s = 84,8 t_s, bei Sgr A*
       (t_s = 42,4 s) 60 min. GRAVITY (2018, A&A 618, L10) maß an Ausbrüchen
       von Sgr A* Umläufe von 45 bis 60 min bei 6 bis 10 GM/c², rund 30 % von c. */
    { id: "fleck", titel: "Ein Glutfleck kreist", r: 24, hoehe: 17, dreh: 50, fleck: true,
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "Heißer Gasklumpen, 38 % der Lichtgeschwindigkeit",
      text: "Dicht am Innenrand kreist ein besonders heißer Klumpen Gas. Verfolge ihn eine Runde lang: Kommt er auf dich zu, blitzt er hell auf, fliegt er weg, verblasst er. Verschwindet er hinter dem Loch, ist er trotzdem nicht weg. Sein Bild wandert über den Schatten, und am Rand des Schattens erscheint kurz ein zweites, schwaches Bild.",
      aktion: { schalter: "verschiebung", an: "Rot-/Blauverschiebung aus", aus: "Rot-/Blauverschiebung an" },
      fakt: "Solche Glutflecken wurden 2018 am Loch der Milchstraße verfolgt: eine Runde in etwa einer Stunde." },
    { id: "umlauf", titel: "Auf der Umlaufbahn", kamera: "umlauf", r: 16, neigung: 30, gier: 0, nick: 0,
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "Du kreist mit 18 % der Lichtgeschwindigkeit um das Loch",
      text: "Jetzt bist du selbst unterwegs: Deine Bahn ist schräg gestellt, darum tauchst du bei jedem Umlauf über die Scheibe und wieder darunter. Mal siehst du die Oberseite, mal die Unterseite, und dazwischen schaust du genau auf die Kante. Zieh mit der Maus, um dich umzusehen. Unten links kannst du den Zeitraffer einschalten.",
      aktion: { schalter: "zeitraffer", an: "Normales Tempo", aus: "Zeitraffer ×5" },
      fakt: "Beim Loch der Milchstraße dauert eine Runde auf dieser Bahn knapp 7 Stunden." },
    { id: "rand", titel: "Am Rand des Abgrunds", kamera: "rand", r: 1.7, hoehe: 4, dreh: 0, gier: 62, nick: 10,
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "1,7 Schwarzschild-Radien: 40 % des Himmels sind schwarz",
      text: "Du stehst knapp außerhalb der Photonensphäre, auf der Licht im Kreis um das Loch laufen kann. Fast die ganze Hälfte des Himmels in Richtung Loch ist schwarz, und die Scheibe liegt wie ein riesiger, verbogener Ring um dich. Alles Licht von draußen kommt 1,56-fach blauverschoben bei dir an. Zieh, um dich umzusehen.",
      aktion: { schalter: "scheibe", an: "Scheibe ausblenden", aus: "Scheibe einblenden" },
      fakt: "Um hier stillzustehen, bräuchtest du beim Loch der Milchstraße einen Schub von 190 000-facher Erdbeschleunigung." },
    { id: "oben", titel: "Wie das Foto von M87*", r: 44, hoehe: 73, dreh: 100,
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "Blick schräg von oben, wie auf das Loch in der Galaxie M87",
      text: "Von oben wird die Scheibe zu einem Ring um den Schatten. Ungefähr so blicken wir auf das Schwarze Loch in der Galaxie M87, das 2019 als erstes überhaupt abgebildet wurde. Das Event Horizon Telescope, ein Verbund von Radioteleskopen auf der ganzen Erde, sah aber längst nicht so scharf wie dieses Modell. Schalte unten links die Schärfe des Teleskops ein, dann entsteht ungefähr das berühmte Bild.",
      aktion: { schalter: "eht", an: "Wieder scharf", aus: "Schärfe des Teleskops" },
      fakt: "Der Schatten von M87* erscheint am Himmel so groß wie ein Tennisball auf dem Mond." },
    { id: "linse", titel: "Gravitationslinse", r: 40, hoehe: 8, dreh: 20,
      an: { scheibe: false, galaxie: true, hilfe: true }, schilder: ["einstein", "bild1", "bild2"],
      kurz: "Eine Galaxie weit hinter dem Loch",
      text: "Weit hinter dem Schwarzen Loch steht eine Galaxie, fest an ihrem Platz. Liegt sie genau dahinter, kommt ihr Licht von allen Seiten um das Loch herum bei dir an, und du siehst sie als Ring: den Einstein-Ring. Dreh die Ansicht ein wenig oder verschiebe die Galaxie mit dem Regler, dann zerfällt der Ring in zwei Bilder.",
      aktion: { schalter: "linse", an: "Lichtablenkung ausschalten", aus: "Lichtablenkung einschalten" },
      fakt: "Ganze Galaxienhaufen wirken als Linsen und machen ferne Galaxien für Teleskope sichtbar." },
    { id: "groesse", titel: "Wie groß ist es?", groesse: true, hoehe: 68, dreh: 30,
      rMasse: { stellar: 6, sgr: 40, m87: 4 },
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "",
      text: "Im Bild sieht jedes Schwarze Loch gleich aus, denn alles wächst mit seinem Horizont mit. Wie groß es wirklich ist, zeigen erst Vergleiche. Wähle rechts eine Masse: Die lila Kreise zeigen bekannte Größen im selben Maßstab, die Leiter alle drei Löcher nebeneinander.",
      fakt: "Würde man die Sonne zu einem Schwarzen Loch zusammenpressen, wäre es nur 6 km breit." },
    { id: "fallen", titel: "Hineinfallen", fall: true, r: 400, hoehe: 22, dreh: 29,
      an: { scheibe: true, galaxie: false, hilfe: false }, schilder: [],
      kurz: "Freier Fall bis zum Horizont und, bei großen Löchern, darüber hinaus",
      text: "Jetzt fällst du selbst hinein. Vor dir wird alles heller und blauer, hinter dir röter, und der Schatten wächst. Die Tafel „Dein Körper“ zeigt, was die Gezeitenkräfte mit dir machen. Wähle die Masse: Ein kleines Loch zerreißt dich weit vor dem Horizont. Bei einem großen fällst du unversehrt hinein und siehst, was hinter dem Horizont vom Himmel übrig bleibt.",
      fakt: "Für einen fernen Beobachter erreichst du den Horizont nie: Dein Bild wird immer langsamer und röter." }
  ];

  var KNOPF_NAME = { scheibe: "Überblick", strahl: "Der Weg des Lichts", fleck: "Ein Glutfleck kreist", schatten: "Der Schatten", doppler: "Hell und dunkel", umlauf: "Auf der Umlaufbahn",
    rand: "Am Rand des Abgrunds", oben: "Foto von M87*", linse: "Gravitationslinse", groesse: "Wie groß ist es?", fallen: "Hineinfallen" };

  /* ---------------------------------------------------------------------
     Größenvergleich (Schritt 91, Wunsch des Betreibers: für alle Massen
     DIESELBEN Vergleichsgrößen). Radius in km; im Bild als Kreis um das
     Loch, wenn er dort sichtbar ist, und in der Größenleiter (Durchmesser,
     logarithmisch). Berlin ≈ 40 km breit, Erde 6371 km, Sonne 696 000 km,
     Erdbahn 149,6 Mio. km, Neptunbahn 30,07 AE = 4,50 Mrd. km.
     Horizont-Durchmesser (nachgerechnet): 10 M☉ 59 km (1,5 × Berlin,
     Erde 216-mal breiter), Sgr A* 25,4 Mio. km (18 × Sonne, Erdbahn
     11,8 r_s), M87* 38,4 Mrd. km (4,3 × Neptunbahn).
     --------------------------------------------------------------------- */
  var REFERENZEN = [
    { name: "Berlin", bild: "Berlin (40 km breit)", r: 20 },
    { name: "Erde", bild: "Erde", r: 6371 },
    { name: "Sonne", bild: "Sonne", r: 696000 },
    { name: "Erdbahn", bild: "Erdbahn", r: 149.6e6 },
    { name: "Neptun", bild: "Neptunbahn", r: 4.498e9 }
  ];
  var MASSE_TEXT = {
    stellar: { zusatz: "Sternrest",
      satz: "Der Horizont ist anderthalbmal so breit wie Berlin. Die Erde wäre über 200-mal so breit.",
      fall: "Kleines Loch, gewaltige Gezeiten: Du zerreißt lange vor dem Horizont." },
    sgr: { zusatz: "Milchstraße",
      satz: "Der Horizont ist 18-mal so breit wie die Sonne. Die Erdbahn läge mitten in der leuchtenden Scheibe.",
      fall: "Am Horizont spürst du fast nichts. Tödlich werden die Gezeiten erst weiter innen." },
    m87: { zusatz: "Galaxie M87",
      satz: "Der Horizont ist viermal so breit wie die Neptunbahn, also wie unser ganzes Planetensystem.",
      fall: "So groß, dass du den Horizont nicht bemerkst. Bis zum Zerreißen bleiben dir Stunden." }
  };

  /* ---------------------------------------------------------------------
     Planck-Farben: 256 Temperaturen von 1000 K bis 100 000 K
     (logarithmisch). rgb = Farbe mit größtem Anteil 1, a = Leuchtdichte Y
     derselben Farbe → im Shader rgb / a = Farbe mit Leuchtdichte 1.
     --------------------------------------------------------------------- */
  /* lineares sRGB eines Planck-Strahlers, größter Anteil = 1 */
  function lappen(l, m, s1, s2) { var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-0.5 * t * t); }
  function planckRgb(T) {
    var X = 0, Y = 0, Z = 0;
    for (var l = 380; l <= 780; l += 2) {
      var lm = l * 1e-9;
      var B = 1 / (Math.pow(lm, 5) * (Math.exp(0.014388 / (lm * T)) - 1));
      X += B * (1.056 * lappen(l, 599.8, 37.9, 31.0) + 0.362 * lappen(l, 442.0, 16.0, 26.7) - 0.065 * lappen(l, 501.1, 20.4, 26.2));
      Y += B * (0.821 * lappen(l, 568.8, 46.9, 40.5) + 0.286 * lappen(l, 530.9, 16.3, 31.1));
      Z += B * (1.217 * lappen(l, 437.0, 11.8, 36.0) + 0.681 * lappen(l, 459.0, 26.0, 13.8));
    }
    X /= Y; Z /= Y; Y = 1;
    var R = Math.max(0, 3.2406 * X - 1.5372 * Y - 0.4986 * Z);
    var G = Math.max(0, -0.9689 * X + 1.8758 * Y + 0.0415 * Z);
    var Bl = Math.max(0, 0.0557 * X - 0.2040 * Y + 1.0570 * Z);
    var m = Math.max(R, G, Bl);
    return [R / m, G / m, Bl / m];
  }
  /* dieselbe Farbe als CSS-Farbe (Gammakurve sRGB) – physikalisch, nicht aus CSS */
  function planckCss(T) {
    var c = planckRgb(T).map(function (x) {
      return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055));
    });
    return "rgb(" + c.join(",") + ")";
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
     GLSL-Bausteine
     --------------------------------------------------------------------- */
  var VOLLBILD_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

  var GLSL_GRAD = [
    "vec3 h33(vec3 p) {",
    "  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));",
    "  return fract(sin(p) * 43758.5453123) * 2.0 - 1.0;",
    "}",
    "float gnoise(vec3 x) {",   // Gradientenrauschen, etwa −0,7 … 0,7
    "  vec3 i = floor(x), f = fract(x);",
    "  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);",
    "  return mix(mix(mix(dot(h33(i), f), dot(h33(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),",
    "                 mix(dot(h33(i + vec3(0,1,0)), f - vec3(0,1,0)), dot(h33(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),",
    "             mix(mix(dot(h33(i + vec3(0,0,1)), f - vec3(0,0,1)), dot(h33(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),",
    "                 mix(dot(h33(i + vec3(0,1,1)), f - vec3(0,1,1)), dot(h33(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);",
    "}",
    "float gfbm(vec3 p, int n) {",
    "  float s = 0.0, a = 0.5;",
    "  for (int k = 0; k < 6; k++) { if (k >= n) break; s += a * gnoise(p); p = p * 2.03 + vec3(3.1, 1.7, 7.3); a *= 0.5; }",
    "  return s;",
    "}"
  ].join("\n");

  /* Milchstraße für die Würfeltextur (einmal beim Start gerendert) */
  var HIMMEL_VS = "varying vec3 vRicht; void main() { vRicht = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
  var HIMMEL_FS = [
    "uniform vec3 uN, uZ, uKern, uArm, uHii;",
    "varying vec3 vRicht;",
    U.GLSL_RAUSCHEN,
    GLSL_GRAD,
    "void main() {",
    "  vec3 d = normalize(vRicht);",
    "  float lat = asin(clamp(dot(d, uN), -1.0, 1.0));",
    "  float lon = atan(dot(d, cross(uN, uZ)), dot(d, uZ));",
    "  float dicke = 0.075 + 0.07 * exp(-lon * lon / 0.6);",
    "  float wellig = lat + 0.025 * gfbm(d * 3.0, 3);",
    "  float band = exp(-wellig * wellig / (dicke * dicke));",
    "  float bauch = exp(-(lon * lon / 0.16 + lat * lat / 0.02));",
    "  float n1 = fbm(d * 4.0), n2 = fbm(d * 13.0 + 7.0), n3 = fbm(d * 40.0 + 2.0);",
    "  float licht = band * (0.25 + 1.1 * n1 * n1 + 0.45 * n2 + 0.25 * n3) + 1.4 * bauch * (0.7 + 0.6 * n2);",
    /* Staubbänder: dunkle Fäden genau in der Mitte des Bandes */
    "  float staub = smoothstep(0.46, 0.7, fbm(d * 8.0 + 3.0)) * exp(-pow(wellig / (0.45 * dicke), 2.0));",
    "  staub = max(staub, smoothstep(0.55, 0.78, fbm(d * 21.0 + 1.0)) * band * 0.7);",
    "  licht *= 1.0 - 0.9 * staub;",
    "  vec3 farbe = mix(uArm, uKern, clamp(bauch * 1.6 + 0.35 * exp(-lon * lon / 1.5), 0.0, 1.0));",
    "  vec3 c = farbe * licht * 0.05;",
    "  float nebel = smoothstep(0.6, 0.82, fbm(d * 6.0 + 19.0)) * band * (1.0 - staub);",
    "  c += uHii * nebel * 0.02;",
    /* unaufgelöste schwache Sterne als feines Korn, im Band dichter */
    "  float korn = pow(rausch(d * 700.0), 14.0) + 0.6 * pow(rausch(d * 1500.0 + 3.0), 18.0);",
    "  c += vec3(0.9, 0.93, 1.0) * korn * (0.04 + 0.25 * band);",
    "  c += vec3(0.006, 0.007, 0.012) * (0.4 + band);",   // Grundhelligkeit des Nachthimmels
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  /* Hauptshader: Raytracing */
  function raytraceFS(schritte, direkt) {
    return [
      "#define SCHRITTE " + schritte,
      direkt ? "#define DIREKT" : "",
      "uniform vec2 uAufl;",
      "uniform vec3 uKamPos, uKamR, uKamO, uKamV, uBeta;",
      "uniform float uGamma, uMessen, uRegen;",
      "uniform vec3 uFleck;",
      "uniform float uPix, uTanH, uZeit, uScheibe, uLinse, uVerschiebung, uTemp, uGalaxie, uGenau, uHell, uBelichtung;",
      "uniform vec3 uGalRicht, uGalE1, uGalE2, uGalKern, uGalArm, uGalHii;",
      "uniform samplerCube uHimmel;",
      "uniform sampler2D uPlanck;",
      "varying vec2 vUv;",
      "const float R_IN = 3.0;",
      "const float R_AUS = 15.0;",
      "const float F_MAX = 0.2140249;",
      GLSL_GRAD,
      "float hash1(vec4 p) { return fract(sin(dot(p, vec4(12.9898, 78.233, 37.719, 4.581))) * 43758.5453); }",
      "vec4 hash4(vec4 p) {",
      "  return fract(sin(vec4(dot(p, vec4(127.1, 311.7, 74.7, 17.3)), dot(p, vec4(269.5, 183.3, 246.1, 51.9)),",
      "                        dot(p, vec4(113.5, 271.9, 124.6, 93.1)), dot(p, vec4(41.3, 157.2, 92.8, 211.7)))) * 43758.5453);",
      "}",
      /* Planck-Farbe mit Leuchtdichte 1 */
      "vec3 planck(float T) {",
      "  float u = clamp((log2(T) * 0.30103 - 3.0) * 0.5, 0.0, 1.0);",
      "  vec4 c = texture2D(uPlanck, vec2(u * (255.0 / 256.0) + 0.5 / 256.0, 0.5));",
      "  return c.rgb / max(c.a, 0.004);",
      "}",
      /* Helligkeit eines Planck-Strahlers im sichtbaren Licht (bei 555 nm,
         bis auf einen festen Faktor): hc/(λk) = 25 924 K */
      "float sicht(float T) { return 1.0 / (exp(min(25924.0 / max(T, 300.0), 80.0)) - 1.0); }",
      /* Muster der Scheibe: Fäden entlang der Bahn (radial feiner als längs) */
      /* Wolken, die die Kepler-Scherung zu nachlaufenden Spiralfäden zieht
         (Winkel um −1,4 · ln r gedreht); dazu große helle und dunkle Flecken */
      "float muster(float r, float pc, float k) {",
      "  float lr = log(r);",
      "  vec3 o = vec3(k * 5.3, k * 2.9, k * 7.1);",
      "  float ps = pc - 1.4 * lr;",
      "  vec2 cs = vec2(cos(ps), sin(ps));",
      "  vec2 cg = vec2(cos(pc), sin(pc));",
      "  float n0 = gfbm(vec3(cg * 1.1, lr * 2.4) + o.yzx, 2);",
      "  float n1 = gfbm(vec3(cs * 3.2, lr * 8.0) + o, 4);",
      "  float n2 = gfbm(vec3(cs * 11.0, lr * 26.0) + o.zxy, 3);",
      "  float rillen = sin(lr * 60.0 + 8.0 * n1 + 4.0 * n2);",
      "  return 0.9 * n0 + 1.15 * n1 + 0.5 * n2 + 0.05 * rillen;",
      "}",
      /* Dichte mit Kepler-Drehung; zwei versetzte Phasen überblenden, damit
         die differentielle Rotation das Muster nicht endlos aufwickelt */
      "float dichte(float r, float phi) {",
      "  float om = sqrt(0.5 / (r * r * r));",
      "  float P = 40.0;",
      "  float ph = uZeit / P;",
      "  float a = fract(ph), b = fract(ph + 0.5);",
      "  float wa = 1.0 - abs(2.0 * a - 1.0), wb = 1.0 - wa;",
      "  float ka = mod(floor(ph), 37.0), kb = mod(floor(ph + 0.5), 37.0) + 0.5;",
      "  float m = (muster(r, phi + om * a * P, ka) * wa + muster(r, phi + om * b * P, kb) * wb) / sqrt(wa * wa + wb * wb);",
      "  return clamp(0.85 + m, 0.04, 2.6);",
      "}",
      /* Scheibe an der Stelle q: rgb = Strahlung, a = Deckkraft */
      "vec4 scheibe(vec3 q, float r, vec3 rd, float by, float gKam) {",
      "  float phi = atan(q.z, q.x);",
      "  float dd = dichte(r, phi);",
      "  float f = pow(r, -0.75) * pow(max(1.0 - sqrt(R_IN / r), 0.0), 0.25);",
      "  float T = uTemp * (f / F_MAX) * (0.82 + 0.18 * dd);",
      /* Glutfleck (Ansicht „fleck“): heißer Gasklumpen, der auf seiner
         Kreisbahn mitläuft; uFleck = (Bahnradius, Bahnwinkel, Stärke).
         Längs der Bahn etwas länger als quer (Scherung) */
      "  float fl = 0.0;",
      "  if (uFleck.z > 0.0) {",
      "    float drf = r - uFleck.x;",
      "    float d2 = r * r + uFleck.x * uFleck.x - 2.0 * r * uFleck.x * cos(phi - uFleck.y);",
      "    fl = uFleck.z * exp(-(drf * drf / 0.2 + max(d2 - drf * drf, 0.0) / 0.7));",
      "    T *= 1.0 + 0.55 * fl;",
      "  }",
      "  float g = 1.0;",
      "  if (uVerschiebung > 0.5) {",
      "    float om = sqrt(0.5 / (r * r * r));",
      "    float ut = uLinse > 0.5 ? inversesqrt(max(1.0 - 1.5 / r, 1e-3)) : inversesqrt(max(1.0 - 0.5 / r, 1e-3));",
      "    g = gKam / (ut * (1.0 - om * by));",
      "  }",
      "  float To = T * g;",
      "  float I = sicht(To) / sicht(0.72 * uTemp) * uHell * (0.55 + 0.45 * dd) * (1.0 + 2.0 * fl);",
      "  float rand = smoothstep(R_IN * 0.98, R_IN * 1.12, r) * (1.0 - smoothstep(R_AUS * 0.55, R_AUS, r + 2.2 * (dd - 0.85)));",
      "  float tau = (1.6 * dd + 4.0 * fl) * rand;",
      "  float a = 1.0 - exp(-tau / max(abs(rd.y), 0.06));",
      "  return vec4(planck(To) * I, a);",
      "}",
      /* Sterne: eine Schicht = Gitter auf den Würfelseiten, je Zelle
         höchstens ein Stern; Breite nach Fußabdruck des Bildpunkts */
      "vec3 sternSchicht(vec3 d, float fp, float N, float dichteS, float hell, float saat, float gB) {",
      "  vec3 a = abs(d); vec2 uv; float fl;",
      "  if (a.x >= a.y && a.x >= a.z) { fl = d.x > 0.0 ? 0.0 : 1.0; uv = d.yz / a.x; }",
      "  else if (a.y >= a.z) { fl = d.y > 0.0 ? 2.0 : 3.0; uv = d.zx / a.y; }",
      "  else { fl = d.z > 0.0 ? 4.0 : 5.0; uv = d.xy / a.z; }",
      "  vec2 zelle = floor((uv * 0.5 + 0.5) * N);",
      "  vec4 h = hash4(vec4(zelle, fl, saat));",
      "  float da = step(hash1(vec4(zelle, fl, saat + 3.7)), dichteS);",
      "  vec2 su = (zelle + 0.2 + 0.6 * h.xy) / N * 2.0 - 1.0;",
      "  vec3 sd;",
      "  if (fl < 1.5) sd = vec3(fl < 0.5 ? 1.0 : -1.0, su.x, su.y);",
      "  else if (fl < 3.5) sd = vec3(su.y, fl < 2.5 ? 1.0 : -1.0, su.x);",
      "  else sd = vec3(su.x, su.y, fl < 4.5 ? 1.0 : -1.0);",
      "  sd = normalize(sd);",
      "  vec3 kr = cross(d, sd);",
      "  float th2 = dot(kr, kr);",
      "  float zw = 2.0 / N;",
      /* Punktstern, im Quellbild so breit wie der Fußabdruck des Bildpunkts.
         Helligkeit = Flächenhelligkeit · Raumwinkel des Bildpunkts (uPix²):
         wo die Linse vergrößert (kleiner Fußabdruck), wird der Stern heller */
      "  float sig2 = 0.00005 * 0.00005 + 0.36 * fp * fp;",
      "  float F = hell * 0.08 * pow(10.0, 2.0 * h.z * h.z * h.z);",
      "  float wert = da * F * uPix * uPix / (6.2832 * sig2) * exp(-th2 / (2.0 * sig2));",
      "  float mittel = dichteS * hell * 0.74 * uPix * uPix / (zw * zw);",
      "  float k = smoothstep(0.1, 0.3, sqrt(sig2) / zw);",
      /* Sterntemperaturen meist 3300 … 7500 K, wenige heiße blaue; Farben
         wie auf Fotos etwas weniger satt; gB = Frequenzfaktor beim Beobachter */
      "  float T = 3300.0 + 4200.0 * h.w + 9000.0 * pow(h.w, 6.0);",
      "  vec3 fs = mix(planck(T * gB), vec3(1.0), 0.3) * (sicht(T * gB) / sicht(T));",
      "  return mix(fs * wert, vec3(0.85, 0.9, 1.0) * mittel * (sicht(5500.0 * gB) / sicht(5500.0)), k);",
      "}",
      /* Galaxie hinter dem Loch (Ansicht Gravitationslinse) */
      "vec3 galaxie(vec3 d) {",
      "  float c = dot(d, uGalRicht);",
      "  if (c < 0.95) return vec3(0.0);",
      "  vec2 xy = vec2(dot(d, uGalE1), dot(d, uGalE2)) / c / 0.13;",
      "  xy = mat2(0.87, 0.5, -0.5, 0.87) * xy;",
      "  xy.y /= 0.62;",
      "  float r = length(xy);",
      "  if (r > 1.7) return vec3(0.0);",
      "  float th = atan(xy.y, xy.x);",
      "  float n = gfbm(vec3(xy * 5.0, 1.3), 4);",
      "  float spirale = 0.5 + 0.5 * cos(2.0 * (th - 2.3 * log(r + 0.03)) + 2.2 * n);",
      "  float arm = pow(spirale, 2.5);",
      "  float sch = exp(-r / 0.3) * (1.0 - smoothstep(1.0, 1.7, r));",
      "  float kern = exp(-r * r / 0.01) + 0.4 * exp(-r * r / 0.05);",
      "  vec3 col = uGalKern * kern * 2.5;",
      "  col += mix(uGalKern * 0.25, uGalArm * 1.3, arm) * sch * (0.55 + 0.9 * (n + 0.5));",
      "  float hii = smoothstep(0.25, 0.45, gnoise(vec3(xy * 16.0, 4.0))) * arm * sch;",
      "  col += uGalHii * hii * 2.5;",
      "  float staub = smoothstep(0.55, 0.9, 1.0 - spirale) * smoothstep(0.15, 0.4, r) * sch;",
      "  col *= 1.0 - 0.6 * staub;",
      "  return col * 0.65;",
      "}",
      "vec3 beschleunigung(vec3 p, float k) { float r2 = dot(p, p); return -k * p / (r2 * r2 * sqrt(r2)); }",
      "vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }",
      /* Filmkurve: je Farbkanal (helle Stellen werden weiß) gemischt mit einer
         Kurve nur auf die Helligkeit (Farben bleiben satt) */
      "vec3 film(vec3 c) {",
      "  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));",
      "  vec3 b = c * (aces(vec3(l)).x / max(l, 1e-5));",
      "  return clamp(mix(aces(c), b, 0.4), 0.0, 1.0);",
      "}",
      "void main() {",
      "  vec2 ndc = vUv * 2.0 - 1.0;",
      "  vec3 d = normalize(uKamV + ndc.x * uTanH * (uAufl.x / uAufl.y) * uKamR + ndc.y * uTanH * uKamO);",
      /* fallende Kamera: Richtung und Frequenz in das System eines ruhenden
         Beobachters umrechnen (Aberration, Doppler; uBeta = Geschwindigkeit) */
      "  float gAb = 1.0;",
      "  if (uGamma > 1.00001 && uRegen <= 0.0) {",
      "    vec3 nf = -d;",
      "    float vn = dot(uBeta, nf);",
      "    vec3 ns = normalize((nf / uGamma + uBeta * (1.0 + uGamma / (uGamma + 1.0) * vn)) / (1.0 + vn));",
      "    d = -ns;",
      "    gAb = uGamma * (1.0 - dot(uBeta, ns));",
      "  }",
      "  vec3 p = uKamPos;",
      "  float r0 = length(p);",
      "  vec3 n0 = p / r0;",
      "  float dr = dot(d, n0);",
      "  float lapse = sqrt(max(1.0 - 1.0 / r0, 1e-4));",
      "  vec3 v = d;",
      "  if (uLinse > 0.5) v = normalize(d + (lapse - 1.0) * dr * n0);",
      "  vec3 L = cross(p, v);",
      "  float h2 = dot(L, L);",
      "  float sinA = length(cross(n0, d));",
      "  float bWahr = uLinse > 0.5 ? r0 * sinA / lapse : r0 * sinA;",
      "  float by = -bWahr * L.y / max(sqrt(h2), 1e-6);",       // L_y des Photons (läuft zur Kamera)
      "  float gKam = (uLinse > 0.5 ? 1.0 / lapse : 1.0) * gAb;",
      /* Frei fallender Beobachter (aus der Ruhe im Unendlichen, uRegen =
         β = √(1/r)): In Painlevé-Gullstrand-Koordinaten ist die Richtung
         des Strahls einfach d + β·n0, der Stoßparameter r sin α / W und
         der Frequenzfaktor 1 / W mit W = 1 + β cos α (α = Blickwinkel
         gegen „nach außen“). Außerhalb des Horizonts ist das dieselbe
         Rechnung wie ruhender Beobachter + Lorentz-Transformation (in
         Node verglichen, Abweichung 10⁻¹⁵), sie gilt aber auch innen.
         W ≤ 0: von dort kann kein Licht aus dem Außenraum kommen. */
      "  float zu = 0.0;",
      "  if (uRegen > 0.0) {",
      "    float W = 1.0 + uRegen * dr;",
      "    if (W < 1e-3) zu = 1.0;",
      "    W = max(W, 1e-3);",
      "    v = normalize(d + uRegen * n0);",
      "    L = cross(p, v); h2 = dot(L, L);",
      "    bWahr = r0 * sinA / W;",
      "    by = -bWahr * L.y / max(sqrt(h2), 1e-9);",
      "    gKam = 1.0 / W;",
      "  }",
      "  float kk = 1.5 * h2 * uLinse;",
      "  float rEsc = max(2.0 * r0, 60.0);",
      "  vec3 farbe = vec3(0.0);",
      "  float A = 0.0, frei = 0.0;",
      "  for (int i = 0; i < SCHRITTE; i++) {",
      "    float r = length(p);",
      /* Kamera hinter dem Horizont (uRegen > 1): der Strahl läuft rückwärts
         nach außen; kehrt er vorher um, kommt von dort kein Licht */
      "    if (zu > 0.5 || (r < 1.0 && uRegen <= 1.0) || (uLinse > 0.5 && r < 1.5 && dot(p, v) < 0.0)) break;",
      "    if (r > rEsc && dot(p, v) > 0.0) { frei = 1.0; break; }",
      "    float dt = uGenau * max(0.05 * r, 0.002);",
      "    vec3 k1v = beschleunigung(p, kk), k1p = v;",
      "    vec3 k2v = beschleunigung(p + 0.5 * dt * k1p, kk), k2p = v + 0.5 * dt * k1v;",
      "    vec3 k3v = beschleunigung(p + 0.5 * dt * k2p, kk), k3p = v + 0.5 * dt * k2v;",
      "    vec3 k4v = beschleunigung(p + dt * k3p, kk), k4p = v + dt * k3v;",
      "    vec3 pn = p + dt / 6.0 * (k1p + 2.0 * k2p + 2.0 * k3p + k4p);",
      "    vec3 vn = v + dt / 6.0 * (k1v + 2.0 * k2v + 2.0 * k3v + k4v);",
      "    if (uScheibe > 0.5 && p.y * pn.y < 0.0) {",
      "      float t = p.y / (p.y - pn.y);",
      "      vec3 q = mix(p, pn, t);",
      "      float rq = length(q.xz);",
      "      if (rq > R_IN * 0.98 && rq < R_AUS) {",
      "        vec4 s = scheibe(q, rq, normalize(mix(v, vn, t)), by, gKam);",
      "        farbe += (1.0 - A) * s.a * s.rgb;",
      "        A += (1.0 - A) * s.a;",
      "        if (A > 0.995) break;",
      "      }",
      "    }",
      "    p = pn; v = vn;",
      "  }",
      /* Hintergrund (außerhalb jeder Verzweigung, wegen fwidth/Mipmaps) */
      "  vec3 dir = normalize(v);",
      "  float fp = sqrt(max(length(cross(dFdx(dir), dFdy(dir))), 1e-12));",   // √(Raumwinkel des Bildpunkts im Quellbild)
      /* Hintergrund rot- oder blauverschoben (wie ein 5500-K-Strahler) */
      "  vec3 tint = planck(5500.0 * gKam) / planck(5500.0) * (sicht(5500.0 * gKam) / sicht(5500.0));",
      "  vec3 hg = textureCube(uHimmel, dir).rgb * tint;",
      "  hg += sternSchicht(dir, fp, 56.0, 0.55, 1.0, 1.0, gKam) + sternSchicht(dir, fp, 170.0, 0.4, 0.22, 2.0, gKam);",
      "  hg += galaxie(dir) * uGalaxie * tint;",
      "  farbe += (1.0 - A) * frei * hg;",
      /* Messbild für die Belichtungsautomatik: log2 der Leuchtdichte */
      "  if (uMessen > 0.5) {",
      "    float lm = dot(farbe, vec3(0.2126, 0.7152, 0.0722));",
      "    gl_FragColor = vec4(clamp((log2(lm + 1e-5) + 16.0) / 24.0, 0.0, 1.0), 0.0, 0.0, 1.0);",
      "    return;",
      "  }",
      "#ifdef DIREKT",
      "  vec3 c = pow(film(farbe * uBelichtung), vec3(1.0 / 2.2));",
      "  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;",
      "  gl_FragColor = vec4(c, 1.0);",
      "#else",
      "  gl_FragColor = vec4(farbe, 1.0);",
      "#endif",
      "}"
    ].join("\n");
  }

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
    "uniform sampler2D tHdr, tBloom; uniform float uBloom, uBelichtung, uRoh; varying vec2 vUv;",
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
    "    c = pow(film(c * uBelichtung), vec3(1.0 / 2.2));",
    "    c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;",
    "  }",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  /* ---------------------------------------------------------------------
     Vektor-Helfer und Lichtstrahl in JavaScript (für Beschriftungen und
     Einstein-Ring; dieselbe Physik wie im Shader)
     --------------------------------------------------------------------- */
  function v3(x, y, z) { return [x, y, z]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function norm(a) { return mul(a, 1 / len(a)); }

  /* Kamera aus Abstand r, Höhe (rad) und Drehung (rad) */
  function kameraAus(r, h, w) {
    var pos = v3(r * Math.cos(h) * Math.sin(w), r * Math.sin(h), r * Math.cos(h) * Math.cos(w));
    var vor = norm(mul(pos, -1));
    var rechts = norm(cross(vor, [0, 1, 0]));
    var oben = cross(rechts, vor);
    return { pos: pos, vor: vor, rechts: rechts, oben: oben, r: r };
  }

  /* Kamera beim Hineinfallen: an r · FALL_N, Blick zum Loch, gedreht um
     gier (links/rechts) und nick (oben/unten) */
  function blickKamera(pos, gier, nick) {
    var f0 = norm(mul(pos, -1));
    var o0 = norm(add([0, 1, 0], mul(f0, -f0[1]))), r0 = cross(f0, o0);
    var vor = norm(add(add(mul(f0, Math.cos(nick) * Math.cos(gier)), mul(r0, Math.cos(nick) * Math.sin(gier))), mul(o0, Math.sin(nick))));
    var rechts = norm(cross(vor, o0));
    return { pos: pos, vor: vor, rechts: rechts, oben: cross(rechts, vor), r: len(pos) };
  }
  function fallKamera(r, gier, nick) { return blickKamera(mul(FALL_N, r), gier, nick); }
  /* Kreisbahn (Ansicht „umlauf“): Ebene um die x-Achse geneigt; Ort und
     Bewegungsrichtung beim Bahnwinkel phi. phi nimmt mit der Zeit ab, so
     läuft die Kamera mit der Scheibe um (Drehimpuls beider entlang +y). */
  function umlaufOrt(a, phi) {
    var i = a.neigung * Math.PI / 180, e2 = [0, Math.sin(i), Math.cos(i)];
    return {
      pos: add(mul([1, 0, 0], a.r * Math.cos(phi)), mul(e2, a.r * Math.sin(phi))),
      t: add(mul([1, 0, 0], Math.sin(phi)), mul(e2, -Math.cos(phi)))
    };
  }

  /* Strahl durch den Bildpunkt (nx, ny ∈ −1…1). opt.scheibe: Treffer der
     Scheibe sammeln; Rückgabe: treffer[], frei (entkommen), richtung */
  function verfolge(kam, aspekt, nx, ny, linse, opt) {
    var d = norm(add(kam.vor, add(mul(kam.rechts, nx * TAN * aspekt), mul(kam.oben, ny * TAN))));
    var p = kam.pos.slice(), r0 = len(p), n0 = mul(p, 1 / r0), dr = dot(d, n0);
    var lapse = Math.sqrt(1 - 1 / r0);
    var v = linse ? norm(add(d, mul(n0, (lapse - 1) * dr))) : d;
    var L = cross(p, v), kk = linse ? 1.5 * dot(L, L) : 0;
    var rEsc = Math.max(2 * r0, 60), treffer = [], frei = false;
    /* opt.weg: Bahnpunkte, kleinster Abstand und gesamte Richtungsänderung
       (rad) mitschreiben, für die Tafel „Der Weg des Lichts“ */
    var weg = opt && opt.weg ? [p.slice()] : null, minR = r0, biegung = 0, v0 = v.slice();
    function acc(q) { var r2 = dot(q, q); return mul(q, -kk / (r2 * r2 * Math.sqrt(r2))); }
    for (var i = 0; i < 3000; i++) {
      var r = len(p);
      if (r < 1 || (linse && r < 1.5 && dot(p, v) < 0)) break;
      if (r > rEsc && dot(p, v) > 0) { frei = true; break; }
      var dt = Math.max(0.025 * r, 0.015);
      var k1v = acc(p), k1p = v;
      var k2v = acc(add(p, mul(k1p, dt / 2))), k2p = add(v, mul(k1v, dt / 2));
      var k3v = acc(add(p, mul(k2p, dt / 2))), k3p = add(v, mul(k2v, dt / 2));
      var k4v = acc(add(p, mul(k3p, dt))), k4p = add(v, mul(k3v, dt));
      var pn = add(p, mul(add(add(k1p, mul(k2p, 2)), add(mul(k3p, 2), k4p)), dt / 6));
      var vn = add(v, mul(add(add(k1v, mul(k2v, 2)), add(mul(k3v, 2), k4v)), dt / 6));
      if (opt && opt.scheibe && p[1] * pn[1] < 0) {
        var t = p[1] / (p[1] - pn[1]);
        var q = add(p, mul(add(pn, mul(p, -1)), t)), rq = Math.hypot(q[0], q[2]);
        /* opt.klar: der dünne Außenrand der Scheibe ist im Bild fast durchsichtig,
           der Strahl läuft dort weiter (grobe Grenze bei 0,7 · Außenradius) */
        if (rq > R_IN && rq < (opt.klar ? 0.7 * R_AUS : R_AUS)) {
          treffer.push({ r: rq, oben: v[1] < 0, fern: q[0] * kam.pos[0] + q[2] * kam.pos[2] < 0 });
          if (weg) weg.push(q);
          if (treffer.length >= (opt.max || 1)) break;
        }
      }
      if (weg) {
        var cw = dot(v, vn) / (len(v) * len(vn));
        biegung += Math.acos(Math.max(-1, Math.min(1, cw)));
        weg.push(pn); minR = Math.min(minR, len(pn));
      }
      p = pn; v = vn;
    }
    return { treffer: treffer, frei: frei, richtung: norm(v), weg: weg, minR: minR, biegung: biegung, start: v0 };
  }

  /* Winkelradius (rad) des Schattens bzw. des Horizonts ohne Ablenkung */
  function schattenWinkel(r) { return Math.asin(Math.min(1, B_KRIT * Math.sqrt(1 - 1 / r) / r)); }
  function horizontWinkel(r) { return Math.asin(Math.min(1, 1 / r)); }

  /* ---------------------------------------------------------------------
     Kleine DOM-Helfer, Titel-Effekt (wie im Modell Größenverhältnisse)
     --------------------------------------------------------------------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  var ICON = {
    zurueck: '<path d="M15 6l-6 6 6 6"/>',
    weiter: '<path d="M9 6l6 6-6 6"/>',
    flug: '<path d="M7 5l12 7-12 7z"/>',
    vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    optionen: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    neu: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4v4.5h4.5"/>'
  };
  function knopf(icon, text, titel) {
    var b = el("button", "uni-knopf");
    b.type = "button";
    b.title = titel;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[icon] + "</svg>";
    b.appendChild(el("span", "uni-knopf-text", text));
    return b;
  }
  var ZEICHEN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·+−×";
  function entschluessle(e, text) {
    if (e._lauf) cancelAnimationFrame(e._lauf);
    if (U.wenigBewegung) { e.textContent = text; return; }
    var start = performance.now(), dauer = 520;
    function schritt(t) {
      var p = Math.min(1, (t - start) / dauer), fertig = Math.floor(p * text.length), s = text.slice(0, fertig);
      for (var i = fertig; i < text.length; i++) s += text[i] === " " ? " " : ZEICHEN[Math.floor(Math.random() * ZEICHEN.length)];
      e.textContent = s;
      e._lauf = p < 1 ? requestAnimationFrame(schritt) : null;
    }
    e._lauf = requestAnimationFrame(schritt);
    clearTimeout(e._ende);
    e._ende = setTimeout(function () { if (e._lauf) cancelAnimationFrame(e._lauf); e._lauf = null; e.textContent = text; }, dauer + 120);
  }
  function zahl(x, stellen) { return x.toFixed(stellen).replace(".", ","); }
  function tausender(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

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
    buehne.classList.add("uni-bereit", "uni-loch", "spiel-buehne");
    /* Rahmen um Bühne und Bedienleiste (Container-Abfrage, Vollbild) */
    var rahmen = el("div", "spiel-rahmen loch-rahmen");
    buehne.parentNode.insertBefore(rahmen, buehne);
    rahmen.append(buehne);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.autoClear = false;
    huelle.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    var hdr = !!(renderer.capabilities.isWebGL2 &&
      (renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float")));
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var schmal = window.matchMedia && window.matchMedia("(max-width: 52rem)").matches;

    /* ----- Vollbild-Viereck ----- */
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

    /* ----- Himmel: Milchstraße einmal in eine Würfeltextur ----- */
    var seite = grob || schmal ? 512 : 1024;
    var himmelZiel = new THREE.WebGLCubeRenderTarget(seite, {
      type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType,
      generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter
    });
    (function () {
      var uZ = norm([-0.62, -0.08, -0.78]);                    // Richtung zum Zentrum der Milchstraße
      var uN = norm(cross(uZ, norm([0.55, 0.8, -0.2])));       // Bandebene schräg durchs Bild
      var mat = new THREE.ShaderMaterial({
        uniforms: {
          uN: { value: new THREE.Vector3(uN[0], uN[1], uN[2]) }, uZ: { value: new THREE.Vector3(uZ[0], uZ[1], uZ[2]) },
          uKern: { value: U.farbe("galaxie-kern") }, uArm: { value: U.farbe("galaxie-arm") }, uHii: { value: U.farbe("galaxie-hii") }
        },
        vertexShader: HIMMEL_VS, fragmentShader: HIMMEL_FS, side: THREE.BackSide, depthWrite: false
      });
      var sz = new THREE.Scene();
      sz.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), mat));
      var cc = new THREE.CubeCamera(1, 100, himmelZiel);
      cc.update(renderer, sz);
      mat.dispose();
    })();

    /* ----- Zielbilder ----- */
    var typ = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    function ziel() {
      return new THREE.WebGLRenderTarget(4, 4, { type: typ, depthBuffer: false, stencilBuffer: false,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    }
    var zielHdr = ziel(), runter = [], hoch = [], STUFEN = 5;
    /* Belichtungsautomatik (nur beim Hineinfallen): kleines Messbild */
    var MESS_B = 48, MESS_H = 27;
    var messZiel = new THREE.WebGLRenderTarget(MESS_B, MESS_H, { type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false });
    var messPuffer = new Uint8Array(MESS_B * MESS_H * 4), messZaehler = 0;
    if (hdr) for (var s = 0; s < STUFEN; s++) { runter.push(ziel()); if (s < STUFEN - 1) hoch.push(ziel()); }

    var uniforms = {
      uAufl: { value: new THREE.Vector2(1, 1) },
      uKamPos: { value: new THREE.Vector3() }, uKamR: { value: new THREE.Vector3() },
      uKamO: { value: new THREE.Vector3() }, uKamV: { value: new THREE.Vector3() },
      uBeta: { value: new THREE.Vector3() }, uGamma: { value: 1 }, uMessen: { value: 0 },
      uRegen: { value: 0 }, uFleck: { value: new THREE.Vector3(4.5, 0, 0) },
      uPix: { value: 0.001 }, uTanH: { value: TAN }, uZeit: { value: 37 }, uScheibe: { value: 1 }, uLinse: { value: 1 },
      uVerschiebung: { value: 1 }, uTemp: { value: 4000 }, uGalaxie: { value: 0 }, uGenau: { value: grob ? 1.3 : 1 },
      uHell: { value: 0.6 }, uBelichtung: { value: 1.0 },
      uGalRicht: { value: new THREE.Vector3(0, 0, -1) }, uGalE1: { value: new THREE.Vector3(1, 0, 0) }, uGalE2: { value: new THREE.Vector3(0, 1, 0) },
      uGalKern: { value: U.farbe("galaxie-kern") }, uGalArm: { value: U.farbe("galaxie-arm") }, uGalHii: { value: U.farbe("galaxie-hii") },
      uHimmel: { value: himmelZiel.texture }, uPlanck: { value: planckTabelle() }
    };
    var rayMat = new THREE.ShaderMaterial({
      uniforms: uniforms, vertexShader: VOLLBILD_VS, fragmentShader: raytraceFS(grob ? 240 : 320, !hdr),
      depthTest: false, depthWrite: false
    });
    rayMat.extensions.derivatives = true;
    var runterMat = new THREE.ShaderMaterial({ uniforms: { tQuelle: { value: null }, uTexel: { value: new THREE.Vector2() }, uErste: { value: 0 } },
      vertexShader: VOLLBILD_VS, fragmentShader: RUNTER_FS, depthTest: false, depthWrite: false });
    var hochMat = new THREE.ShaderMaterial({ uniforms: { tKlein: { value: null }, tHier: { value: null }, uTexel: { value: new THREE.Vector2() } },
      vertexShader: VOLLBILD_VS, fragmentShader: HOCH_FS, depthTest: false, depthWrite: false });
    var endMat = new THREE.ShaderMaterial({ uniforms: { tHdr: { value: zielHdr.texture }, tBloom: { value: null },
      uBloom: { value: 0.07 }, uBelichtung: { value: 1.0 }, uRoh: { value: hdr ? 0 : 1 } },
      vertexShader: VOLLBILD_VS, fragmentShader: ENDBILD_FS, depthTest: false, depthWrite: false });

    /* ----- Zustand ----- */
    var Z = {
      r: 24, hoehe: 8 * Math.PI / 180, dreh: 20 * Math.PI / 180,
      ziel: null, flug: null, ansicht: 0, sichtbar: true,
      scheibe: true, linse: true, verschiebung: true, galaxie: false, hilfe: true, vergleich: false,
      temp: 4000, versatz: 0, eht: false, unschaerfe: 0, zeitraffer: false, phi: 0.6, letzteEingabe: performance.now(), rundflug: null, zeit: 37,
      qual: grob ? 0.6 : 0.8, drehV: 0, galBasis: null, autoBel: 1,
      fall: { r: F.R_START, laeuft: false, masse: 0, gier: 0, nick: 0, drehung: 0.6, zieht: false, selbst: false },
      strahl: { nx: 0, ny: 0.5, gesetzt: false }
    };
    var tabellen = {}, koerper = null;
    function fallModus() { return !!ANSICHTEN[Z.ansicht].fall; }
    /* Ansichten, in denen man sich durch Ziehen umsieht statt zu drehen */
    function blickModus() { var a = ANSICHTEN[Z.ansicht]; return !!(a.fall || a.kamera); }
    function erlaubt(schild) { return ANSICHTEN[Z.ansicht].schilder.indexOf(schild) >= 0; }
    function fallTabelle() {
      var m = F.MASSEN[Z.fall.masse];
      return tabellen[m.id] || (tabellen[m.id] = F.tabelle(m.M));
    }

    /* ----- Oberfläche -----
       Aufbau wie beim Gravitations-Spielplatz (Wunsch des Betreibers
       2026-11-15): Bühne und Bedienleiste stehen in einem Rahmen
       (.spiel-rahmen, Container-Abfrage in universum.css). Breite Bühne:
       Milchglas-Tafeln schweben über dem Bild (links Darstellung bzw.
       Dein Fall, Mitte das Dock mit den Ansichten, rechts das Schwarze
       Loch, beim Fallen oben rechts „Dein Körper“). Schmale Bühne: die
       Tafeln stehen unter dem Bild, damit es frei bleibt. */
    var hilfeEbene = el("div", "uni-hilfe");
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("aria-hidden", "true");
    var kreisSchatten = document.createElementNS(svgNS, "circle");
    kreisSchatten.setAttribute("class", "uni-hilfe-schatten");
    var kreisHorizont = document.createElementNS(svgNS, "circle");
    kreisHorizont.setAttribute("class", "uni-hilfe-horizont");
    svg.append(kreisSchatten, kreisHorizont);
    hilfeEbene.appendChild(svg);
    /* Schild: text = lang, kurz = für schmale Bühnen; Text steht rechts
       vom Punkt (bzw. links bei Klasse „links“), außer er passt dort nicht */
    function schild(text, klasse, kurz) {
      var e = el("div", "uni-schild" + (klasse ? " " + klasse : ""));
      e.append(el("span", "uni-schild-punkt"), el("span", "uni-schild-text", text));
      hilfeEbene.appendChild(e);
      return { el: e, text: e.lastChild, lang: text, kurz: kurz === undefined ? text : kurz, links: (" " + (klasse || "") + " ").indexOf(" links ") >= 0, x: 0, y: 0, an: false };
    }
    var SCH = {
      schatten: schild("Schatten", "ohne-punkt"),
      horizont: schild("Horizont ohne Lichtablenkung", "horizont", ""),
      ring: schild("Photonenring"),
      rueck: schild("Rückseite der Scheibe, über das Loch gebogen", "", "Rückseite der Scheibe"),
      unter: schild("Unterseite der Scheibe"),
      zu: schild("kommt auf dich zu", "links"),
      weg: schild("fliegt von dir weg"),
      bild1: schild("Bild 1"),
      bild2: schild("Bild 2"),
      einstein: schild("Einstein-Ring")
    };

    /* Größenvergleich: Kreise um das Loch im selben Maßstab (wie der
       Horizont-Kreis ohne Lichtablenkung gezeichnet), je Vergleichsgröße einer */
    var vergleichEbene = el("div", "loch-vergleich");
    var vSvg = document.createElementNS(svgNS, "svg");
    vSvg.setAttribute("aria-hidden", "true");
    vergleichEbene.appendChild(vSvg);
    var ringe = REFERENZEN.map(function () {
      var k = document.createElementNS(svgNS, "circle");
      k.setAttribute("class", "loch-ring");
      vSvg.appendChild(k);
      var t = el("span", "loch-ring-text");
      vergleichEbene.appendChild(t);
      return { kreis: k, text: t };
    });

    var info = el("div", "uni-info");
    info.setAttribute("aria-live", "polite");
    var infoKopf = el("p", "uni-oberzeile");
    var infoTitel = el("h2", "uni-titel");
    var infoKurz = el("p", "uni-groesse");
    var infoText = el("p", "uni-text");
    var infoFakt = el("p", "uni-fakt");
    var infoLink = el("a", "uni-link");
    var infoMehr = el("button", "uni-mehr", "Mehr lesen");
    infoMehr.type = "button";
    infoMehr.setAttribute("aria-expanded", "false");
    info.append(infoKopf, infoTitel, infoKurz, infoText, infoFakt, infoLink, infoMehr);
    infoMehr.addEventListener("click", function () {
      var offen = info.classList.toggle("uni-info-offen");
      infoMehr.setAttribute("aria-expanded", offen ? "true" : "false");
      infoMehr.textContent = offen ? "Weniger" : "Mehr lesen";
      platzBald();
    });
    var thema = window.Seite && window.Seite.findeThema && window.Seite.findeThema("sternleichen");
    if (thema && thema.thema.status === "online") {
      infoLink.href = window.Seite.ROOT + thema.thema.datei;
      infoLink.textContent = "Mehr dazu: Schwarze Löcher";
    } else infoLink.hidden = true;

    var hinweis = el("p", "spiel-hinweis", grob ? "Wischen: drehen · zwei Finger: näher/weiter" : "Ziehen: drehen · Mausrad: näher/weiter");

    /* Ecke oben rechts: Vollbild; darunter (bzw. am Handy unten rechts)
       näher, weiter, Ansicht zurücksetzen */
    function eckKnopf(beschriftung, inhalt) {
      var b = el("button", "spiel-ecke");
      b.type = "button";
      b.setAttribute("aria-label", beschriftung);
      b.title = beschriftung;
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + inhalt + "</svg>";
      return b;
    }
    var vollEcke = eckKnopf("Vollbild", ICON.vollbild);
    var zoomEcke = el("div", "spiel-zoom");
    var zoomRein = eckKnopf("Näher heran", '<path d="M12 5v14M5 12h14"/>');
    var zoomRaus = eckKnopf("Weiter weg", '<path d="M5 12h14"/>');
    var mitteKnopf = eckKnopf("Ansicht zurücksetzen", '<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>');
    zoomEcke.append(zoomRein, zoomRaus, mitteKnopf);
    buehne.append(hilfeEbene, vergleichEbene, info, hinweis, vollEcke, zoomEcke);

    /* ----- Bedienleiste mit den Tafeln ----- */
    var leiste = el("div", "spiel-leiste loch-leiste");
    function neueTafel(klasse, titelText) {
      var t = el("div", "spiel-tafel " + klasse);
      if (titelText) t.append(el("p", "spiel-tafel-titel", titelText));
      leiste.append(t);
      return t;
    }
    var tDarst = neueTafel("loch-links loch-darstellung", "Darstellung");
    var tFall = neueTafel("loch-links loch-fall", "Dein Fall");
    var tDock = neueTafel("spiel-dock loch-dock");
    var tMasse = neueTafel("loch-rechts loch-masse", "Schwarzes Loch");
    var tKoerper = neueTafel("loch-koerper");
    var tStrahl = neueTafel("loch-rechts loch-strahl", "Der Weg des Lichts");
    tDock.setAttribute("role", "group");
    tDock.setAttribute("aria-label", "Ansichten");
    rahmen.append(leiste);

    /* Darstellung: Schalter, Galaxie-Regler, Temperatur */
    function schalter(name, text, titel, ziel) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      b.title = titel;
      b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      b.addEventListener("click", function () {
        Z[name] = !Z[name];
        if (name === "galaxie" && Z.galaxie) { galBasisAus(kameraAus(Z.r, Z.hoehe, Z.dreh)); Z.versatz = 0; linsenRegler.value = "0"; }
        stoppeRundflug(); eingabe();
        aktualisiereSchalter();
      });
      ziel.appendChild(b);
      return b;
    }
    var schalterReihe = el("div", "spiel-schalter");
    tDarst.append(schalterReihe);
    var schalterListe = {
      scheibe: schalter("scheibe", "Akkretionsscheibe", "Scheibe aus heißem Gas ein- oder ausblenden", schalterReihe),
      linse: schalter("linse", "Lichtablenkung", "Ohne Lichtablenkung liefe das Licht geradeaus", schalterReihe),
      verschiebung: schalter("verschiebung", "Rot-/Blauverschiebung", "Dopplereffekt und Gravitations-Rotverschiebung", schalterReihe),
      hilfe: schalter("hilfe", "Beschriftung", "Hilfslinien und Beschriftungen", schalterReihe),
      galaxie: schalter("galaxie", "Galaxie dahinter", "Eine Galaxie weit hinter dem Schwarzen Loch", schalterReihe),
      eht: schalter("eht", "Schärfe des Teleskops", "So unscharf sah das Event Horizon Telescope das Loch in M87", schalterReihe),
      zeitraffer: schalter("zeitraffer", "Zeitraffer ×5", "Scheibe und Umlaufbahn fünfmal so schnell", schalterReihe)
    };
    var linsenZeile = el("div", "loch-linse");
    var linsenRegler = el("input", "loch-regler");
    linsenRegler.type = "range"; linsenRegler.min = "-10"; linsenRegler.max = "10"; linsenRegler.step = "0.05"; linsenRegler.value = "0";
    linsenRegler.setAttribute("aria-label", "Galaxie seitlich verschieben (Grad)");
    var bHinter = el("button", "uni-wahl-knopf", "dahinter");
    bHinter.type = "button";
    bHinter.title = "Galaxie genau hinter das Loch stellen (von hier aus gesehen)";
    linsenZeile.append(el("span", "loch-regler-titel", "Galaxie verschieben"), linsenRegler, bHinter);
    tDarst.append(linsenZeile, el("p", "spiel-tafel-titel", "Temperatur und Farbe der Scheibe"));
    var wahl = el("div", "uni-wahl spiel-segment loch-segment loch-temperatur");
    wahl.setAttribute("role", "group");
    wahl.setAttribute("aria-label", "Temperatur der Scheibe");
    /* Farbfeld = echte Farbe eines Planck-Strahlers dieser Temperatur;
       bläulicher als bei 40 000 K wird ein heißer Körper nie (Grenzfarbe
       für T → ∞ ist ein helles Himmelblau, nachgerechnet) */
    var TEMPS = [[4000, "4000 K", "orange"], [6500, "6500 K", "weiß"], [15000, "15 000 K", "bläulich weiß"], [40000, "40 000 K", "hellblau"]];
    var tempKnoepfe = TEMPS.map(function (t) {
      var b = el("button", "uni-wahl-knopf");
      b.type = "button";
      var feld = el("span", "loch-farbfeld");
      feld.style.background = planckCss(t[0]);
      b.append(feld, el("span", "loch-farbname", t[1]));
      b.title = "Höchste Temperatur der Scheibe: " + t[1] + " (" + t[2] + ")";
      b.addEventListener("click", function () { Z.temp = t[0]; eingabe(); aktualisiereSchalter(); });
      wahl.appendChild(b);
      return b;
    });
    tDarst.append(wahl);

    /* Schwarzes Loch: Masse, Steckbrief, Größenvergleich. Das Bild selbst
       sieht bei jeder Masse gleich aus (alles skaliert mit r_s); sichtbar
       wird die Masse am Maßstab, an den Zeiten und beim Fallen. */
    var masseWahl = el("div", "uni-wahl loch-masse-wahl");
    masseWahl.setAttribute("role", "group");
    masseWahl.setAttribute("aria-label", "Masse des Schwarzen Lochs");
    var masseKnoepfe = F.MASSEN.map(function (m, i) {
      var b = el("button", "uni-wahl-knopf");
      b.type = "button";
      var n = el("span", "spiel-name", m.kurz);
      n.append(el("small", "", MASSE_TEXT[m.id].zusatz));
      b.append(n);
      b.title = "Schwarzes Loch mit " + (m.id === "stellar" ? "" : "der Masse von ") + m.name;
      b.addEventListener("click", function () { waehleMasse(i); });
      masseWahl.appendChild(b);
      return b;
    });
    var steckbrief = el("dl", "loch-steckbrief");
    function sbZeile() { var dt = el("dt"), dd = el("dd"); steckbrief.append(dt, dd); return { dt: dt, dd: dd }; }
    var sb1 = sbZeile(), sb2 = sbZeile(), sb3 = sbZeile();
    sb1.dt.textContent = "Horizont";
    var masseNotiz = el("p", "loch-notiz");
    /* Größenleiter: Durchmesser logarithmisch von 10 km bis 10¹¹ km, oben
       die drei Horizonte, unten dieselben Vergleichsgrößen für alle */
    var leiter = el("div", "loch-leiter loch-ohne-fall");
    leiter.append(el("p", "loch-leiter-titel", "Horizont im Vergleich (Durchmesser)"));
    var lSvg = document.createElementNS(svgNS, "svg");
    lSvg.setAttribute("viewBox", "0 0 260 76");
    lSvg.setAttribute("role", "img");
    function lx(km) { return 10 + (Math.log10(km) - 1) / 10 * 238; }
    function sv(tag, attr, text) {
      var e = document.createElementNS(svgNS, tag);
      Object.keys(attr).forEach(function (k) { e.setAttribute(k, attr[k]); });
      if (text) e.textContent = text;
      lSvg.appendChild(e);
      return e;
    }
    sv("line", { x1: 10, y1: 30, x2: 248, y2: 30, "class": "loch-leiter-achse" });
    for (var dek = 1; dek <= 11; dek++) sv("line", { x1: lx(Math.pow(10, dek)), y1: 27, x2: lx(Math.pow(10, dek)), y2: 33, "class": "loch-leiter-dekade" });
    /* Beschriftungen abwechselnd in zwei Zeilen, damit sie sich nicht berühren */
    REFERENZEN.forEach(function (rf, i) {
      var x = lx(2 * rf.r), y = i % 2 ? 72 : 55;
      sv("line", { x1: x, y1: 30, x2: x, y2: y - 11, "class": "loch-leiter-ref" });
      sv("text", { x: x, y: y, "class": "loch-leiter-reftext" }, rf.name);
    });
    var leiterLoecher = F.MASSEN.map(function (m) {
      var x = lx(2 * RS_KM_SONNE * m.M);
      var p = sv("circle", { cx: x, cy: 30, r: 4, "class": "loch-leiter-loch" });
      var t = sv("text", { x: Math.max(18, Math.min(x, 250)), y: 17, "class": "loch-leiter-lochtext" }, m.kurz);
      if (x > 236) t.setAttribute("text-anchor", "end");
      return { punkt: p, text: t };
    });
    lSvg.setAttribute("aria-label", "Durchmesser der Horizonte: 10 Sonnenmassen 59 km, etwas breiter als Berlin; Sagittarius A* 25 Millionen km, 18-mal die Sonne; M87* 38 Milliarden km, viermal die Neptunbahn.");
    leiter.append(lSvg, el("p", "loch-leiter-fuss", "jeder Strich: 10-mal größer"));
    tMasse.append(masseWahl, steckbrief, leiter, masseNotiz);

    /* Dock: Ansicht zurück, Auswahl, weiter | Rundflug bzw. Fallen und Neu */
    var bZurueck = knopf("zurueck", "Zurück", "Vorige Ansicht");
    var bWeiter = knopf("weiter", "Weiter", "Nächste Ansicht");
    bZurueck.setAttribute("aria-label", "Vorige Ansicht");
    bWeiter.setAttribute("aria-label", "Nächste Ansicht");
    var wahlHuelle = el("div", "spiel-szene loch-ansicht-wahl");
    var ansichtWahl = el("select", "spiel-szene-wahl");
    ansichtWahl.setAttribute("aria-label", "Ansicht wählen");
    ANSICHTEN.forEach(function (a, i) {
      var o = el("option", "", (i + 1) + "  " + (KNOPF_NAME[a.id] || a.titel));
      o.value = String(i);
      ansichtWahl.append(o);
    });
    ansichtWahl.addEventListener("change", function () { stoppeRundflug(); eingabe(); fliege(+ansichtWahl.value); });
    wahlHuelle.append(ansichtWahl);
    var bFlug = knopf("flug", "Rundflug", "Automatisch durch alle Ansichten fliegen");
    var bFallen = knopf("pause", "Anhalten", "Fall anhalten oder weiterlaufen lassen (Leertaste)");
    var bNeu = knopf("neu", "Neu", "Zurück an den Anfang");
    bNeu.setAttribute("aria-label", "Zurück an den Anfang");
    bFlug.classList.add("loch-text", "loch-ohne-fall");
    bFallen.classList.add("loch-text", "loch-nur-fall");
    bNeu.classList.add("loch-nur-fall");
    tDock.append(bZurueck, wahlHuelle, bWeiter, el("span", "spiel-dock-trenner"), bFlug, bFallen, bNeu);

    /* Dein Fall: Weg vom Start bis zum Horizont (Regler mit Marke „reißt“)
       und die wichtigsten Zahlen */
    var fallRegler = el("input", "loch-regler");
    fallRegler.type = "range"; fallRegler.min = "0"; fallRegler.max = "1000"; fallRegler.step = "1"; fallRegler.value = "0";
    fallRegler.setAttribute("aria-label", "Abstand: links weit weg, rechts am Horizont");
    var marke = el("span", "loch-marke", "Körper reißt");
    var markeH = el("span", "loch-marke loch-marke-horizont", "Horizont");
    var spur = el("div", "loch-weg-spur");
    spur.append(fallRegler, markeH, marke);
    var enden = el("div", "loch-weg-enden"), endeRechts = el("span", "", "Horizont");
    enden.append(el("span", "", "weit weg"), endeRechts);
    var fallWerte = el("dl", "loch-werte");
    function wert(name) {
      var w = el("div"), dd = el("dd");
      w.append(el("dt", null, name), dd);
      fallWerte.append(w);
      return dd;
    }
    var wAbstand = wert("Abstand"), wTempo = wert("Tempo"), wUhr = wert("Deine Uhr"), wFern = wert("Deine Uhr von fern");
    tFall.append(spur, enden, fallWerte);
    /* Regler gleichmäßig in ln r, von 400 r_s bis zum Ende des Falls (bei
       kleinen Löchern der Horizont, bei großen weit dahinter) */
    var LN_A = Math.log(F.R_START);
    function rEnde() { return fallTabelle().rEnde; }
    function anteil(r) { return (Math.log(r) - LN_A) / (Math.log(rEnde()) - LN_A); }
    function amEndeFall() { return Z.fall.r <= rEnde() * (1 + 1e-6); }
    function fallMarken() {
      var tab = fallTabelle();
      marke.hidden = !(tab.r1 < F.R_START && tab.r1 > tab.rEnde);
      marke.style.setProperty("--f", Math.max(0, Math.min(1, anteil(tab.r1))).toFixed(4));
      markeH.hidden = tab.rEnde >= 1;
      markeH.style.setProperty("--f", Math.max(0, Math.min(1, anteil(1))).toFixed(4));
      endeRechts.textContent = tab.rEnde >= 1 ? "Horizont" : "innen";
      fallRegler.setAttribute("aria-label", tab.rEnde >= 1 ? "Abstand: links weit weg, rechts am Horizont" : "Abstand: links weit weg, rechts weit hinter dem Horizont");
    }
    function fallKnoepfe() {
      var amEnde = amEndeFall();
      bFallen.querySelector("svg").innerHTML = Z.fall.laeuft ? ICON.pause : ICON.flug;
      bFallen.lastChild.textContent = Z.fall.laeuft ? "Anhalten" : amEnde ? "Nochmal" : "Fallen";
      bFallen.classList.toggle("an", Z.fall.laeuft);
    }
    bFallen.addEventListener("click", function () {
      eingabe();
      if (!Z.fall.laeuft && amEndeFall()) Z.fall.r = F.R_START;
      Z.fall.laeuft = !Z.fall.laeuft; fallKnoepfe();
    });
    bNeu.addEventListener("click", function () { eingabe(); Z.fall.r = F.R_START; Z.fall.laeuft = false; Z.fall.gier = 0; Z.fall.nick = 0; Z.fall.selbst = false; fallKnoepfe(); });
    fallRegler.addEventListener("input", function () {
      Z.fall.zieht = true; Z.fall.laeuft = false; eingabe();
      Z.fall.r = Math.exp(LN_A + (Math.log(rEnde()) - LN_A) * fallRegler.value / 1000); fallKnoepfe();
    });
    ["change", "pointerup", "pointercancel", "blur"].forEach(function (typ) { fallRegler.addEventListener(typ, function () { Z.fall.zieht = false; }); });

    /* Dein Körper: Bild, Gezeiten-Messleiste, Zustand */
    var kKopf = el("div", "loch-koerper-kopf");
    var kChip = el("span", "loch-chip");
    kKopf.append(el("p", "spiel-tafel-titel", "Dein Körper"), kChip);
    var koerperBild = el("div", "loch-koerper-bild");
    var koerperMass = el("span", "loch-koerper-mass");
    var koerperMassText = el("span", "loch-koerper-mass-text");
    koerperMass.appendChild(koerperMassText);
    var koerperLaenge = el("span", "loch-koerper-laenge");
    koerperBild.append(koerperMass, koerperLaenge, el("span", "loch-koerper-pfeil", "zum Schwarzen Loch"));
    var meterText = el("p", "loch-meter-text");
    var meterBahn = el("div", "loch-meter-bahn");
    var meterZeiger = el("span", "loch-meter-zeiger");
    meterBahn.append(meterZeiger);
    var meterSkala = el("div", "loch-meter-skala");
    /* Messleiste: Zug zwischen Kopf und Füßen als Gewicht (kg), log. von
       0,01 kg bis zum Reißen (≈ 1 t) bei 90 %, danach ganz rechts */
    var KG_REISS = F.G_REISS * F.MASSE / 8;
    function meterOrt(kg) { return Math.max(0, Math.min(1, (Math.log10(Math.max(kg, 1e-9)) + 2) / (Math.log10(KG_REISS) + 2))) * 0.9; }
    [["0", 0], ["1 kg", meterOrt(1)], ["100 kg", meterOrt(100)], ["reißt", 0.9]].forEach(function (s) {
      var e = el("span", "", s[0]);
      e.style.setProperty("--p", s[1].toFixed(3));
      meterSkala.append(e);
    });
    var koerperStatus = el("p", "loch-koerper-status");
    koerperStatus.setAttribute("aria-live", "polite");
    var koerperRest = el("div", "loch-koerper-rest");
    koerperRest.append(meterText, meterBahn, meterSkala, koerperStatus);
    var kInhalt = el("div", "loch-koerper-inhalt");
    kInhalt.append(kKopf, koerperBild, koerperRest);
    tKoerper.append(kInhalt);

    /* Der Weg des Lichts: Schnitt durch die Ebene, in der der gewählte
       Strahl läuft (jede Lichtbahn um ein nicht rotierendes Loch bleibt in
       einer Ebene durch die Mitte). Links stehst du, in der Mitte das Loch.
       Zeichenfläche 260 × 150, Maßstab je nach Abstand der Kamera. */
    var wSvg = document.createElementNS(svgNS, "svg");
    wSvg.setAttribute("viewBox", "0 0 260 150");
    wSvg.setAttribute("role", "img");
    wSvg.setAttribute("class", "loch-strahl-bild");
    function ws(tag, klasse, attr) {
      var e = document.createElementNS(svgNS, tag);
      if (klasse) e.setAttribute("class", klasse);
      Object.keys(attr || {}).forEach(function (k) { e.setAttribute(k, attr[k]); });
      wSvg.appendChild(e);
      return e;
    }
    var wScheibeA = ws("line", "loch-strahl-scheibe"), wScheibeB = ws("line", "loch-strahl-scheibe");
    var wSphaere = ws("circle", "loch-strahl-sphaere"), wLoch = ws("circle", "loch-strahl-loch");
    var wWeg = ws("polyline", "loch-strahl-weg"), wPfeil = ws("path", "loch-strahl-pfeil");
    var wEnde = ws("circle", "loch-strahl-ende", { r: 3 }), wDu = ws("circle", "loch-strahl-du", { r: 3.5 });
    var wDuText = ws("text", "loch-strahl-text"), wLochText = ws("text", "loch-strahl-text");
    wDuText.textContent = "du"; wLochText.textContent = "Loch";
    var strahlSatz = el("p", "loch-strahl-satz");
    strahlSatz.setAttribute("aria-live", "polite");
    var strahlWerte = el("dl", "loch-steckbrief loch-strahl-werte");
    function swZeile(name) { var dt = el("dt", "", name), dd = el("dd"); strahlWerte.append(dt, dd); return dd; }
    var swBiegung = swZeile("Umgelenkt um"), swNah = swZeile("Dichtester Punkt");
    /* Beispiele zum Antippen: springen an die beschrifteten Stellen im Bild */
    var strahlWahl = el("div", "uni-wahl loch-strahl-wahl");
    strahlWahl.setAttribute("role", "group");
    strahlWahl.setAttribute("aria-label", "Beispiele");
    [["rueck", "Bogen oben"], ["unter", "Bogen unten"], ["ring", "Photonenring"], ["schatten", "Schatten"], ["himmel", "Sterne"]].forEach(function (b) {
      var k = el("button", "uni-wahl-knopf", b[1]);
      k.type = "button";
      k.addEventListener("click", function () { eingabe(); stoppeRundflug(); strahlBeispiel(b[0]); });
      strahlWahl.append(k);
    });
    tStrahl.append(wSvg, el("p", "loch-strahl-legende", "Blick von der Seite auf die Bahn des Lichts. Orange: Schnitt durch die Scheibe, gestrichelt: Photonensphäre."),
      strahlSatz, strahlWerte, el("p", "spiel-tafel-titel", "Beispiele"), strahlWahl);
    /* Fadenkreuz im Bild an der gewählten Stelle */
    var strahlZiel = el("span", "loch-ziel");
    strahlZiel.setAttribute("aria-hidden", "true");
    buehne.append(strahlZiel);

    function grad(rad) { var g = rad * 180 / Math.PI; return (g < 10 ? zahl(g, 1) : String(Math.round(g))) + "°"; }
    function zeichneStrahl(kam) {
      var st = Z.strahl, e = verfolge(kam, breite / hoehe, st.nx, st.ny, Z.linse, { scheibe: Z.scheibe, max: 1, weg: true, klar: true });
      var e1 = norm(kam.pos), q = add(e.start, mul(e1, -dot(e.start, e1)));
      var e2 = len(q) > 1e-6 ? norm(q) : kam.oben;
      /* du am linken Rand, das Loch rechts der Mitte; rechts davon bleibt Platz für die Scheibe */
      var cx = Math.min(150, 14 + 0.47 * 246), cy = 75, m = Math.min((cx - 14) / kam.r, (246 - cx) / 16);
      cx = 14 + kam.r * m;
      function X(pt) { return cx - dot(pt, e1) * m; }
      function Y(pt) { return cy - dot(pt, e2) * m; }
      var pkt = [], n = e.weg.length, schritt = Math.max(1, Math.floor(n / 400));
      for (var i = 0; i < n; i += schritt) pkt.push(X(e.weg[i]).toFixed(1) + "," + Y(e.weg[i]).toFixed(1));
      var letzter = e.weg[n - 1];
      pkt.push(X(letzter).toFixed(1) + "," + Y(letzter).toFixed(1));
      wWeg.setAttribute("points", pkt.join(" "));
      /* Pfeilspitze kurz vor der Kamera: das Licht läuft auf dich zu */
      var ia = Math.min(n - 1, Math.max(1, Math.round(n * 0.12))), ax = X(e.weg[ia]), ay = Y(e.weg[ia]);
      var wk = Math.atan2(Y(e.weg[0]) - ay, X(e.weg[0]) - ax) * 180 / Math.PI;
      wPfeil.setAttribute("d", "M-5,-3.5 L3,0 L-5,3.5 Z");
      wPfeil.setAttribute("transform", "translate(" + ax.toFixed(1) + "," + ay.toFixed(1) + ") rotate(" + wk.toFixed(1) + ")");
      wLoch.setAttribute("cx", cx); wLoch.setAttribute("cy", cy); wLoch.setAttribute("r", Math.max(2, m).toFixed(1));
      wSphaere.setAttribute("cx", cx); wSphaere.setAttribute("cy", cy); wSphaere.setAttribute("r", (1.5 * m).toFixed(1));
      wSphaere.style.display = Z.linse ? "" : "none";
      wDu.setAttribute("cx", X(kam.pos)); wDu.setAttribute("cy", cy);
      wDuText.setAttribute("x", X(kam.pos)); wDuText.setAttribute("y", cy + 14);
      wLochText.setAttribute("x", cx); wLochText.setAttribute("y", cy + 1.5 * m + 12);
      /* Scheibe: Schnittgerade ihrer Ebene (y = 0) mit der Bahnebene */
      var s3 = cross(cross(e1, e2), [0, 1, 0]), da = Z.scheibe && len(s3) > 0.02;
      wScheibeA.style.display = wScheibeB.style.display = da ? "" : "none";
      if (da) {
        s3 = norm(s3);
        [[wScheibeA, 1], [wScheibeB, -1]].forEach(function (z) {
          var a = mul(s3, z[1] * R_IN), b = mul(s3, z[1] * R_AUS);
          z[0].setAttribute("x1", X(a).toFixed(1)); z[0].setAttribute("y1", Y(a).toFixed(1));
          z[0].setAttribute("x2", X(b).toFixed(1)); z[0].setAttribute("y2", Y(b).toFixed(1));
        });
      }
      var t = e.treffer[0], satz, art;
      wEnde.style.display = t ? "" : "none";
      if (t) { wEnde.setAttribute("cx", X(letzter).toFixed(1)); wEnde.setAttribute("cy", Y(letzter).toFixed(1)); }
      if (t) {
        art = "scheibe";
        var flaeche = t.oben ? "Oberseite" : "Unterseite", wo = zahl(t.r, 1) + " Schwarzschild-Radien von der Mitte";
        if (e.biegung > 1.75 * Math.PI) satz = "Dieses Licht kommt von der " + flaeche + " der Scheibe und ist einmal ganz um das Loch gelaufen, bevor es zu dir kam. Solche Strahlen bilden den Photonenring.";
        else if (e.biegung > 0.6 * Math.PI) satz = "Dieses Licht kommt von der " + flaeche + " der Scheibe, " + wo + ". Es ist auf der anderen Seite des Lochs gestartet und wurde ganz um das Loch herumgebogen.";
        else if (t.fern && e.biegung > 0.12) satz = "Dieses Licht kommt von der " + flaeche + " der Scheibe hinter dem Loch, " + wo + ". Auf geradem Weg hätte es dich verfehlt, das Loch hat es " + (t.oben === (kam.pos[1] > 0) ? "über sich hinweg" : "unter sich hindurch") + " zu dir gebogen.";
        else satz = "Dieses Licht kommt von der " + flaeche + " der Scheibe, " + wo + ", und läuft fast gerade zu dir.";
      } else if (e.frei) {
        art = "himmel";
        if (e.biegung > 1.75 * Math.PI) satz = "Sternenlicht, das eine ganze Runde um das Loch gedreht hat, bevor es bei dir ankam.";
        else if (e.biegung > 0.6 * Math.PI) satz = "Sternenlicht, das fast umgekehrt ist: Du siehst hier Sterne, die in Wahrheit neben oder hinter dir stehen.";
        else if (e.biegung > 0.035) satz = "Sternenlicht von hinter dem Loch. Der Stern steht in Wahrheit woanders, als du ihn siehst: Das Loch hat sein Licht umgelenkt.";
        else satz = "Sternenlicht, das weit am Loch vorbeiläuft und fast gerade bei dir ankommt.";
      } else {
        art = "loch";
        satz = Z.linse ? "Auf diesem Weg kommt nichts bei dir an: Licht, das so nah am Loch vorbeizielt, wird hineingezogen. Darum ist dieser Punkt schwarz."
          : "Ohne Lichtablenkung trifft dieser gerade Strahl den Horizont. Der Punkt ist schwarz.";
      }
      setze(strahlSatz, satz);
      tStrahl.dataset.art = art;
      setze(swBiegung, art === "loch" ? "–" : grad(e.biegung));
      setze(swNah, art === "loch" ? "fällt hinein" : zahl(e.minR, 1) + "&nbsp;r<sub>s</sub>");
      wSvg.setAttribute("aria-label", satz);
      strahlZiel.classList.add("an");
      strahlZiel.style.transform = "translate(" + ((st.nx + 1) / 2 * breite).toFixed(1) + "px," + ((1 - st.ny) / 2 * hoehe).toFixed(1) + "px)";
    }
    function setzeStrahl(nx, ny) {
      Z.strahl.nx = Math.max(-0.99, Math.min(0.99, nx)); Z.strahl.ny = Math.max(-0.99, Math.min(0.99, ny));
      Z.strahl.gesetzt = true; strahlStand = "";
    }
    /* Beispiel-Stellen aus den Beschriftungen (Bildpunkte → −1 … 1); steht die
       Kamera so, dass es die Stelle nicht gibt, zurück zur Ausgangslage */
    function strahlBeispiel(was) {
      var a = ANSICHTEN[Z.ansicht], kam = kameraAus(Z.r, Z.hoehe, Z.dreh);
      berechneHilfe(kam);
      if (was !== "himmel" && was !== "schatten" && !SCH[was].an) {
        fliegeKamera(a, true);
        kam = kameraAus(Z.r, Z.hoehe, Z.dreh);
        berechneHilfe(kam);
      }
      hilfeNeu = true;
      var nS = Math.tan(schattenWinkel(Z.r)) / TAN, s = SCH[was], aspekt = breite / hoehe, pt = null;
      var o = { scheibe: Z.scheibe, max: 1, weg: true, klar: true };
      if (was === "himmel") setzeStrahl(0.1, 0.88);
      else if (was === "schatten") setzeStrahl(0, 0.3 * nS);
      else if (was === "ring" && Z.linse) {
        /* knapp außerhalb des Schattenrands (oben rechts): erster Strahl, der
           entkommt und dabei höchstens gut eine Runde gedreht hat */
        var cw = Math.cos(0.65) / aspekt, sw = Math.sin(0.65);
        pt = suche(kam, aspekt, [nS * cw * 0.995, nS * sw * 0.995], [nS * cw * 1.06, nS * sw * 1.06], 160, function (e) {
          return (e.frei || e.treffer.length) && e.biegung < 3.3 * Math.PI;
        }, o);
        if (pt) setzeStrahl(pt[0], pt[1]); else setzeStrahl(nS * cw * 1.01, nS * sw * 1.01);
      } else if (was === "unter" && Z.linse && Z.scheibe) {
        /* Unterseite: erster Punkt unter dem Schatten, an dem der Strahl die
           abgewandte Seite der Scheibe hinter dem Loch trifft */
        pt = suche(kam, aspekt, [0, -nS * 0.6], [0, -0.98], 140, function (e) {
          var t = e.treffer[0]; return t && t.fern && t.oben !== (Z.hoehe > 0) && t.r > 4;
        }, o);
        if (pt) setzeStrahl(pt[0], pt[1] - 0.015); else setzeStrahl(0, -nS * 1.25);
      }
      else if (!s.an) setzeStrahl(0, Math.min(0.9, nS * 1.3));
      else setzeStrahl(s.x / breite * 2 - 1, 1 - s.y / hoehe * 2 + (was === "rueck" ? 0.03 : -0.02));
    }

    function aktualisiereSchalter() {
      Object.keys(schalterListe).forEach(function (k) {
        schalterListe[k].setAttribute("aria-pressed", Z[k] ? "true" : "false");
      });
      schalterListe.verschiebung.disabled = !Z.scheibe;
      tempKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", TEMPS[i][0] === Z.temp ? "true" : "false"); });
      wahl.classList.toggle("aus", !Z.scheibe);
      /* Sonderschalter nur in ihrer Ansicht */
      var ak = ANSICHTEN[Z.ansicht].aktion;
      schalterListe.eht.hidden = !(ak && ak.schalter === "eht");
      schalterListe.zeitraffer.hidden = !(ak && ak.schalter === "zeitraffer");
      linsenZeile.hidden = !Z.galaxie;
      hilfeNeu = true;
      platzBald();
    }

    /* Masse wählen: beim Fallen von vorn, sonst den Größenvergleich zeigen */
    function waehleMasse(i) {
      Z.fall.masse = i; eingabe();
      if (fallModus()) {
        Z.fall.r = F.R_START; Z.fall.laeuft = !U.wenigBewegung; Z.belZiel = 0;
        fallMarken(); fallKnoepfe();
      } else if (ANSICHTEN[Z.ansicht].groesse) fliegeKamera(ANSICHTEN[Z.ansicht]);
      masseAnzeige();
      tMasse.classList.remove("loch-neu"); void tMasse.offsetWidth; tMasse.classList.add("loch-neu");
    }
    function laengeHtml(km) {
      if (km < 1e6) return tausender(km) + "&nbsp;km";
      if (km < 1e9) return tausender(km / 1e6) + "&nbsp;Mio.&nbsp;km";
      if (km < 1e12) return tausender(km / 1e9) + "&nbsp;Mrd.&nbsp;km";
      return zahl(km / 9.461e12, 2) + "&nbsp;Lichtjahre";
    }
    function masseDaten() {
      var m = F.MASSEN[Z.fall.masse], rsKm = RS_KM_SONNE * m.M;
      return { m: m, rsKm: rsKm, ts: rsKm * 1000 / 2.998e8 };
    }
    function masseAnzeige() {
      var d = masseDaten(), v = MASSE_TEXT[d.m.id];
      masseKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", i === Z.fall.masse ? "true" : "false"); });
      leiterLoecher.forEach(function (l, i) {
        l.punkt.classList.toggle("an", i === Z.fall.masse);
        l.text.classList.toggle("an", i === Z.fall.masse);
      });
      setze(sb1.dd, "Ø&nbsp;" + laengeHtml(2 * d.rsKm));
      if (fallModus()) {
        var tab = fallTabelle();
        sb2.dt.textContent = "Du zerreißt";
        setze(sb2.dd, tab.r1 > 1 ? "bei " + laengeHtml(tab.r1 * d.rsKm) : F.zeit(tab.nachHorizont) + " hinter dem Horizont");
        sb3.dt.textContent = "Gezeiten am Horizont";
        setze(sb3.dd, F.zahlHtml(F.GROESSE / (d.ts * d.ts) / F.ERDE_G) + "&nbsp;g");
        masseNotiz.textContent = v.fall;
      } else {
        sb2.dt.textContent = "Umlauf am Innenrand";
        setze(sb2.dd, F.zeit(2 * Math.PI * Math.sqrt(2) * Math.pow(3, 1.5) * d.ts));
        sb3.dt.textContent = "Dein Abstand";
        sb3.dd._html = "";
        masseNotiz.textContent = v.satz;
      }
      if (ANSICHTEN[Z.ansicht].groesse) setze(infoKurz, "Horizont: " + laengeHtml(2 * d.rsKm) + " breit");
      vergleichNeu = true;
    }

    /* ----- Ansichten, Flüge, Rundflug ----- */
    function zeigeAnsicht(i) {
      var a = ANSICHTEN[i];
      Z.ansicht = i;
      infoKopf.textContent = "Ansicht " + (i + 1) + " von " + ANSICHTEN.length;
      ansichtWahl.value = String(i);
      entschluessle(infoTitel, a.titel);
      infoKurz._html = a.kurz; infoKurz.textContent = a.kurz;
      infoText.textContent = a.text;
      infoFakt.textContent = a.fakt;
      info.classList.remove("uni-neu"); void info.offsetWidth; info.classList.add("uni-neu");
      Z.scheibe = a.an.scheibe; Z.galaxie = a.an.galaxie; Z.hilfe = a.an.hilfe;
      Z.linse = true; Z.verschiebung = true; Z.eht = false; Z.zeitraffer = false;
      Z.vergleich = !!a.groesse;
      Z.fall.gier = (a.gier || 0) * Math.PI / 180; Z.fall.nick = (a.nick || 0) * Math.PI / 180;
      Z.fall.selbst = false;
      Z.strahl.gesetzt = false; strahlStand = ""; strahlZiel.classList.remove("an");
      rahmen.setAttribute("data-ansicht", a.id);
      rahmen.classList.toggle("loch-blick-modus", !!a.kamera);
      hinweis.textContent = a.kamera ? (grob ? "Wischen: umsehen" : "Ziehen: umsehen") :
        a.strahl ? (grob ? "Tippen: Lichtstrahl wählen · Wischen: drehen" : "Klicken: Lichtstrahl wählen · Ziehen: drehen") :
        grob ? "Wischen: drehen · zwei Finger: näher/weiter" : "Ziehen: drehen · Mausrad: näher/weiter";
      if (a.id === "linse") {
        Z.versatz = 0; linsenRegler.value = "0";
        galBasisAus(kameraAus(a.r, a.hoehe * Math.PI / 180, a.dreh * Math.PI / 180));
      }
      buehne.classList.toggle("uni-fall-modus", !!a.fall);
      rahmen.classList.toggle("loch-fall-modus", !!a.fall);
      uniforms.uTanH.value = a.fall ? TAN_FALL : TAN;
      zielB = 0; zielGroessen();
      if (a.fall) {
        if (!koerper) koerper = new F.Koerper(koerperBild);
        Z.fall.r = F.R_START; Z.belZiel = 0;
        Z.fall.laeuft = !U.wenigBewegung;
        fallMarken(); fallKnoepfe();
      } else Z.fall.laeuft = false;
      if (a.kamera) Z.belZiel = 0;
      masseAnzeige();
      aktualisiereSchalter();
      if (history.replaceState) history.replaceState(null, "", "#" + a.id);
    }
    function winkelNah(von, nach) {
      var d = (nach - von) % (2 * Math.PI);
      if (d > Math.PI) d -= 2 * Math.PI;
      if (d < -Math.PI) d += 2 * Math.PI;
      return von + d;
    }
    /* Kamera zur gespeicherten Stelle einer Ansicht fliegen */
    function fliegeKamera(a, sofort) {
      if (a.kamera) { Z.flug = null; return; }
      var nach = { r: a.groesse ? a.rMasse[F.MASSEN[Z.fall.masse].id] : a.r, hoehe: a.hoehe * Math.PI / 180, dreh: winkelNah(Z.dreh, a.dreh * Math.PI / 180) };
      if (sofort || U.wenigBewegung) { Z.r = nach.r; Z.hoehe = nach.hoehe; Z.dreh = nach.dreh; Z.flug = null; hilfeNeu = true; return; }
      Z.flug = { von: { r: Z.r, hoehe: Z.hoehe, dreh: Z.dreh }, nach: nach, start: performance.now(), dauer: 2600 };
    }
    function fliege(i, sofort) {
      var a = ANSICHTEN[i];
      zeigeAnsicht(i);
      if (a.fall) { Z.flug = null; return; }
      fliegeKamera(a, sofort);
    }
    function stoppeRundflug() {
      if (Z.rundflug) { clearInterval(Z.rundflug); Z.rundflug = null; buehne.classList.remove("uni-im-flug"); }
      bFlug.lastChild.textContent = "Rundflug";
      bFlug.querySelector("svg").innerHTML = ICON.flug;
      bFlug.classList.remove("an");
    }
    function eingabe() { Z.letzteEingabe = performance.now(); buehne.classList.add("uni-benutzt"); }
    bZurueck.addEventListener("click", function () { stoppeRundflug(); eingabe(); fliege((Z.ansicht + ANSICHTEN.length - 1) % ANSICHTEN.length); });
    bWeiter.addEventListener("click", function () { stoppeRundflug(); eingabe(); fliege((Z.ansicht + 1) % ANSICHTEN.length); });
    bFlug.addEventListener("click", function () {
      if (Z.rundflug) { stoppeRundflug(); return; }
      eingabe();
      buehne.classList.add("uni-im-flug");
      bFlug.lastChild.textContent = "Stopp";
      bFlug.querySelector("svg").innerHTML = ICON.pause;
      bFlug.classList.add("an");
      /* der Rundflug lässt Größenvergleich und Hineinfallen aus */
      function naechste() {
        var j = (Z.ansicht + 1) % ANSICHTEN.length;
        while (ANSICHTEN[j].fall || ANSICHTEN[j].groesse) j = (j + 1) % ANSICHTEN.length;
        return j;
      }
      fliege(naechste());
      Z.rundflug = setInterval(function () { fliege(naechste()); }, 11000);
    });
    linsenRegler.addEventListener("input", function () { Z.versatz = +linsenRegler.value; eingabe(); stoppeRundflug(); hilfeNeu = true; });
    bHinter.addEventListener("click", function () {
      galBasisAus(kameraAus(Z.r, Z.hoehe, Z.dreh)); Z.versatz = 0; linsenRegler.value = "0";
      eingabe(); stoppeRundflug(); hilfeNeu = true;
    });
    zoomRein.addEventListener("click", function () { stoppeRundflug(); eingabe(); zoom(1 / 1.25); });
    zoomRaus.addEventListener("click", function () { stoppeRundflug(); eingabe(); zoom(1.25); });
    mitteKnopf.addEventListener("click", function () { stoppeRundflug(); eingabe(); fliegeKamera(ANSICHTEN[Z.ansicht]); });
    /* hinter dem Horizont: das Bild bleibt am Horizont stehen, ein Hinweis erklärt es */
    var innenHinweis = el("div", "loch-innen");
    innenHinweis.innerHTML = '<div><p class="loch-innen-titel">Hinter dem Horizont</p><p>Von hier kommt nichts mehr nach draußen, aber Licht von draußen fällt dir weiter hinterher. ' +
      'Vor dir wächst das Schwarz, das Weltall siehst du nur noch seitlich und hinter dir. Zieh, um dich umzusehen.</p></div>';
    buehne.insertBefore(innenHinweis, info);   // unter Infotafel und Knöpfen

    /* ----- Vollbild: Rahmen (Bühne + Leiste) wie beim Spielplatz ----- */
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
      platzBald();
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ----- Platz: Infotafel und Körpertafel enden über den Tafeln unten;
       Bereiche, die Tafeln im Bild verdecken (für die Schilder) ----- */
    var hindernisse = [], platzGeplant = false;
    function rechteck(e) {
      if (!e.offsetParent) return null;
      var a = e.getBoundingClientRect(), b = buehne.getBoundingClientRect();
      return { l: a.left - b.left, r: a.right - b.left, o: a.top - b.top, u: a.bottom - b.top };
    }
    function platz() {
      platzGeplant = false;
      var ueber = getComputedStyle(leiste).position === "absolute";
      var links = fallModus() ? tFall : tDarst;
      info.style.maxHeight = ""; tKoerper.style.maxHeight = "";
      if (ueber) {
        var l = links.getBoundingClientRect(), i = info.getBoundingClientRect();
        info.style.maxHeight = Math.max(110, l.top - i.top - 12) + "px";
        if (fallModus()) {
          var m = tMasse.getBoundingClientRect(), k = tKoerper.getBoundingClientRect();
          tKoerper.style.maxHeight = Math.max(180, m.top - k.top - 12) + "px";
        }
      }
      hindernisse = [info, vollEcke, zoomEcke, links, tDock, tMasse, tStrahl].map(rechteck).filter(function (h) {
        return h && h.o < hoehe && h.u > 0;
      });
      hilfeNeu = true; vergleichNeu = true;
    }
    function platzBald() {
      if (platzGeplant) return;
      platzGeplant = true;
      requestAnimationFrame(platz);
    }
    if (window.ResizeObserver) new ResizeObserver(platzBald).observe(leiste);

    /* ----- Ziehen, Mausrad, zwei Finger, Tasten ----- */
    var zeiger = {}, ziehen = false, pinchAbstand = 0;
    var cv = renderer.domElement;
    function begrenzeHoehe(h) { return Math.max(-1.5, Math.min(1.5, h)); }
    function zoom(faktor) {
      if (ANSICHTEN[Z.ansicht].kamera) return;   /* Umlauf, Rand: fester Ort */
      if (fallModus()) {   /* beim Hineinfallen: Rad und zwei Finger verschieben den Abstand */
        Z.fall.r = Math.max(rEnde(), Math.min(F.R_START, Z.fall.r * faktor));
        if (Z.fall.laeuft) { Z.fall.laeuft = false; fallKnoepfe(); }
        return;
      }
      Z.r = Math.max(R_MIN, Math.min(R_MAX, Z.r * faktor)); Z.flug = null; hilfeNeu = true;
    }
    cv.addEventListener("pointerdown", function (ev) {
      cv.setPointerCapture(ev.pointerId);
      zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, t0: performance.now(), weit: false };
      ziehen = true; stoppeRundflug(); eingabe(); Z.flug = null; Z.drehV = 0;
      var ids = Object.keys(zeiger);
      if (ids.length === 2) {
        var a = zeiger[ids[0]], b = zeiger[ids[1]];
        pinchAbstand = Math.hypot(a.x - b.x, a.y - b.y);
      }
    });
    cv.addEventListener("pointermove", function (ev) {
      var z = zeiger[ev.pointerId];
      if (!z) return;
      var ids = Object.keys(zeiger);
      if (ids.length === 2) {
        z.x = ev.clientX; z.y = ev.clientY;
        var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchAbstand > 0 && d > 0) zoom(pinchAbstand / d);
        pinchAbstand = d;
        return;
      }
      var dx = ev.clientX - z.x, dy = ev.clientY - z.y;
      z.x = ev.clientX; z.y = ev.clientY;
      if (Math.hypot(z.x - z.x0, z.y - z.y0) > 7) z.weit = true;
      /* erst ab einer kleinen Strecke zählt es als Ziehen (sonst verwackelt das Tippen) */
      if (!z.weit && ANSICHTEN[Z.ansicht].strahl) return;
      var k = 3.2 / Math.max(300, buehne.clientHeight);
      if (blickModus()) {   /* umsehen */
        if (fallModus() && !Z.fall.selbst) { Z.fall.gier += blickAuto(); Z.fall.selbst = true; }
        Z.fall.gier -= dx * k * 0.8;
        Z.fall.nick = Math.max(-1.35, Math.min(1.35, Z.fall.nick + dy * k * 0.8));
        eingabe(); return;
      }
      Z.dreh -= dx * k;
      Z.drehV = -dx * k * 60;
      Z.hoehe = begrenzeHoehe(Z.hoehe + dy * k);
      eingabe(); hilfeNeu = true;
    });
    function los(ev) {
      var z = zeiger[ev.pointerId];
      /* kurzes Antippen in „Der Weg des Lichts“: Lichtstrahl wählen */
      if (z && ev.type === "pointerup" && !z.weit && performance.now() - z.t0 < 600 && ANSICHTEN[Z.ansicht].strahl && Object.keys(zeiger).length === 1) {
        var re = cv.getBoundingClientRect();
        setzeStrahl((ev.clientX - re.left) / re.width * 2 - 1, 1 - (ev.clientY - re.top) / re.height * 2);
      }
      delete zeiger[ev.pointerId];
      if (Object.keys(zeiger).length < 2) pinchAbstand = 0;
      if (!Object.keys(zeiger).length) ziehen = false;
    }
    cv.addEventListener("pointerup", los);
    cv.addEventListener("pointercancel", los);
    buehne.addEventListener("wheel", function (ev) {
      if (!ev.target.closest(".uni-leinwand")) return;
      ev.preventDefault();
      stoppeRundflug(); eingabe();
      var d = ev.deltaMode === 1 ? ev.deltaY * 33 : ev.deltaY;
      zoom(Math.exp(Math.max(-200, Math.min(200, d)) * 0.0012));
    }, { passive: false });
    buehne.addEventListener("keydown", function (ev) {
      var k = ev.key, ok = true;
      if (ev.target.closest("input, select, button")) return;
      if (k === "f" || k === "F") { vollbild(); return; }
      if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      if (blickModus()) {
        if (fallModus() && !Z.fall.selbst && /^Arrow/.test(k)) { Z.fall.gier += blickAuto(); Z.fall.selbst = true; }
        if (k === "ArrowLeft") Z.fall.gier -= 0.08;
        else if (k === "ArrowRight") Z.fall.gier += 0.08;
        else if (k === "ArrowUp") Z.fall.nick = Math.min(1.35, Z.fall.nick + 0.06);
        else if (k === "ArrowDown") Z.fall.nick = Math.max(-1.35, Z.fall.nick - 0.06);
        else if (k === "+" || k === "=") zoom(1 / 1.1);
        else if (k === "-" || k === "_") zoom(1.1);
        else if (k === " " && fallModus()) bFallen.click();
        else if (k === "PageDown") fliege((Z.ansicht + 1) % ANSICHTEN.length);
        else if (k === "PageUp") fliege((Z.ansicht + ANSICHTEN.length - 1) % ANSICHTEN.length);
        else return;
        ev.preventDefault(); eingabe(); return;
      }
      if (k === "ArrowLeft") Z.dreh += 0.08;
      else if (k === "ArrowRight") Z.dreh -= 0.08;
      else if (k === "ArrowUp") Z.hoehe = begrenzeHoehe(Z.hoehe + 0.06);
      else if (k === "ArrowDown") Z.hoehe = begrenzeHoehe(Z.hoehe - 0.06);
      else if (k === "+" || k === "=") zoom(1 / 1.15);
      else if (k === "-" || k === "_") zoom(1.15);
      else if (k === "PageDown") fliege((Z.ansicht + 1) % ANSICHTEN.length);
      else if (k === "PageUp") fliege((Z.ansicht + ANSICHTEN.length - 1) % ANSICHTEN.length);
      else ok = false;
      if (ok) { ev.preventDefault(); stoppeRundflug(); eingabe(); Z.flug = null; hilfeNeu = true; }
    });

    /* ----- Größe, Sichtbarkeit, Auflösung ----- */
    var breite = 1, hoehe = 1, zielB = 0, zielH = 0;
    function zielGroessen() {
      var w = Math.max(64, Math.round(breite * dpr * Z.qual)), h = Math.max(64, Math.round(hoehe * dpr * Z.qual));
      if (w === zielB && h === zielH) return;
      zielB = w; zielH = h;
      zielHdr.setSize(w, h);
      uniforms.uAufl.value.set(w, h);
      uniforms.uPix.value = 2 * uniforms.uTanH.value / h;
      var bw = w, bh = h;
      for (var i = 0; i < runter.length; i++) {
        bw = Math.max(2, Math.round(bw / 2)); bh = Math.max(2, Math.round(bh / 2));
        runter[i].setSize(bw, bh);
        if (i < hoch.length) hoch[i].setSize(bw, bh);
      }
    }
    function groesseAnpassen() {
      breite = Math.max(1, buehne.clientWidth); hoehe = Math.max(1, buehne.clientHeight);
      renderer.setSize(breite, hoehe);
      svg.setAttribute("viewBox", "0 0 " + breite + " " + hoehe);
      vSvg.setAttribute("viewBox", "0 0 " + breite + " " + hoehe);
      Object.keys(SCH).forEach(function (k) { SCH[k].zuKurz = false; });
      zielGroessen();
      hilfeNeu = true;
      platzBald();
    }
    groesseAnpassen();
    if (window.ResizeObserver) new ResizeObserver(groesseAnpassen).observe(buehne);
    else window.addEventListener("resize", groesseAnpassen);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { Z.sichtbar = e[0].isIntersecting; }).observe(buehne);

    /* Bildrate messen und Auflösung anpassen (je 40 Bilder) */
    var messung = { n: 0, summe: 0 };
    function messe(dtMs) {
      if (dtMs > 200) return;
      messung.n++; messung.summe += dtMs;
      if (messung.n < 40) return;
      var mittel = messung.summe / messung.n, alt = Z.qual;
      messung.n = 0; messung.summe = 0;
      if (mittel > 26) Z.qual = Math.max(0.35, Z.qual * 0.82);
      else if (mittel < 18.5) Z.qual = Math.min(Math.min(1.4, 2600 / (breite * dpr)), Z.qual * 1.1);   // über 1: Kantenglättung
      if (Math.abs(alt - Z.qual) > 1e-3) zielGroessen();
    }

    /* ----- Hilfslinien und Schilder ----- */
    var hilfeNeu = true, hilfeZeit = 0, hilfeStand = "", vergleichNeu = true, vergleichStand = "", strahlStand = "";
    /* Beim Fall durch den Horizont schwenkt der Blick von selbst zur Seite
       (75°), weil vorn nur noch Schwarz ist. Gleichmäßig in ln r zwischen
       1,5 und 0,75 r_s; sobald du dich selbst umsiehst, gilt nur noch dein Blick. */
    function blickAuto() {
      if (Z.fall.selbst || !Z.linse) return 0;
      var x = Math.max(0, Math.min(1, (Math.log(1.5) - Math.log(Z.fall.r)) / Math.log(2)));
      return 1.31 * x * x * (3 - 2 * x);
    }
    function setzeSchild(s, x, y) { s.an = true; s.x = x; s.y = y; }
    function zuPx(nx, ny) { return [(nx + 1) / 2 * breite, (1 - ny) / 2 * hoehe]; }
    function suche(kam, aspekt, von, nach, n, pruef, opt) {
      for (var i = 0; i <= n; i++) {
        var t = i / n, nx = von[0] + (nach[0] - von[0]) * t, ny = von[1] + (nach[1] - von[1]) * t;
        var e = verfolge(kam, aspekt, nx, ny, Z.linse, opt);
        if (pruef(e)) return [nx, ny];
      }
      return null;
    }
    function berechneHilfe(kam) {
      Object.keys(SCH).forEach(function (k) { SCH[k].an = false; });
      var aspekt = breite / hoehe, cx = breite / 2, cy = hoehe / 2, pxProTan = hoehe / 2 / TAN;
      var rS = Math.tan(schattenWinkel(Z.r)) * pxProTan, rH = Math.tan(horizontWinkel(Z.r)) * pxProTan;
      var nS = rS / (hoehe / 2);   // Schattenradius in Bildkoordinaten (y)
      kreisSchatten.setAttribute("cx", cx); kreisSchatten.setAttribute("cy", cy); kreisSchatten.setAttribute("r", rS);
      kreisHorizont.setAttribute("cx", cx); kreisHorizont.setAttribute("cy", cy); kreisHorizont.setAttribute("r", rH);
      kreisSchatten.style.display = Z.linse ? "" : "none";
      kreisHorizont.style.display = rH > 6 ? "" : "none";
      if (Z.linse) setzeSchild(SCH.schatten, cx, cy - 0.62 * rS);
      else setzeSchild(SCH.schatten, cx, cy - rH - 18);
      if (rH > 6 && Z.linse) setzeSchild(SCH.horizont, cx + rH * 0.5, cy + rH * 0.866);
      if (Z.linse && rS < hoehe * 0.45) {
        var w = -0.65;
        setzeSchild(SCH.ring, cx + rS * Math.cos(w) + 1, cy + rS * Math.sin(w) - 1);
      }
      var flach = Math.abs(Z.hoehe) < 0.75;
      if (Z.scheibe) {
        var o = { scheibe: true, max: 1 };
        if (Z.linse && flach && nS < 0.8) {
          var p = suche(kam, aspekt, [0, nS * 0.95], [0, 0.98], 70, function (e) {
            var t = e.treffer[0]; return t && t.fern && t.r > 5.5;
          }, o);
          if (p) { var q = zuPx(p[0], p[1]); setzeSchild(SCH.rueck, q[0], q[1]); }
          
          p = suche(kam, aspekt, [0, -nS * 0.6], [0, -0.98], 90, function (e) {
            return e.treffer.some(function (t) { return t.fern && t.oben !== (Z.hoehe > 0) && t.r > 4.5; });
          }, { scheibe: true, max: 2 });
          if (p) { q = zuPx(p[0], p[1]); setzeSchild(SCH.unter, q[0], q[1]); }
        }
        var sx = nS * hoehe / breite;
        var pl = suche(kam, aspekt, [-sx, 0], [-0.98, 0], 70, function (e) { var t = e.treffer[0]; return t && t.r > 7; }, o);
        var pr = suche(kam, aspekt, [sx, 0], [0.98, 0], 70, function (e) { var t = e.treffer[0]; return t && t.r > 7; }, o);
        if (Z.verschiebung && pl && pr) {
          q = zuPx(pl[0], pl[1]); setzeSchild(SCH.zu, q[0], q[1]);
          q = zuPx(pr[0], pr[1]); setzeSchild(SCH.weg, q[0], q[1]);
        }
      }
      if (Z.galaxie) {
        var g = galaxieRichtung();
        var winkel = function (nx, ny) { return Math.acos(Math.max(-1, Math.min(1, dot(verfolge(kam, aspekt, nx, ny, Z.linse).richtung, g.richt)))); };
        var fehl = Math.acos(Math.max(-1, Math.min(1, dot(g.richt, norm(mul(kam.pos, -1))))));
        if (fehl < 0.3 * Math.PI / 180 && Z.linse) {
          /* Einstein-Ring: kleinster Winkel zur Galaxie entlang der Senkrechten */
          var best = null, bestW = 9;
          for (var i = 1; i <= 80; i++) {
            var ny = nS + (0.98 - nS) * i / 80, ww = winkel(0, ny);
            if (ww < bestW) { bestW = ww; best = ny; }
          }
          if (best !== null && bestW < 0.05) { q = zuPx(0, best); setzeSchild(SCH.einstein, q[0], q[1]); }
        } else {
          /* zwei Bilder: Minima des Winkels entlang der Linie durch die Mitte
             in Richtung der Galaxie (Bild 1 auf ihrer Seite, Bild 2 gegenüber) */
          var ux = dot(g.richt, kam.rechts), uy = dot(g.richt, kam.oben), ul = Math.hypot(ux, uy) || 1;
          var lx = ux / ul / (TAN * aspekt), ly = uy / ul / TAN, sk = 0.98 / Math.max(Math.abs(lx), Math.abs(ly));
          lx *= sk; ly *= sk;
          var werte = [], N = 200;
          for (i = 0; i <= N; i++) {
            var tt = -1 + 2 * i / N, e = verfolge(kam, aspekt, tt * lx, tt * ly, Z.linse);
            werte.push(e.frei ? Math.acos(Math.max(-1, Math.min(1, dot(e.richtung, g.richt)))) : 9);
          }
          var b1 = null, b2 = null;
          for (i = 1; i < N; i++) {
            if (!(werte[i] < werte[i - 1] && werte[i] <= werte[i + 1] && werte[i] < 0.08)) continue;
            var t2 = -1 + 2 * i / N;
            if (t2 > 0 && (!b1 || werte[i] < b1[1])) b1 = [t2, werte[i]];
            if (t2 < 0 && (!b2 || werte[i] < b2[1])) b2 = [t2, werte[i]];
          }
          if (b1) { q = zuPx(b1[0] * lx, b1[0] * ly); setzeSchild(SCH.bild1, q[0], q[1]); }
          if (b2 && Z.linse) { q = zuPx(b2[0] * lx, b2[0] * ly); setzeSchild(SCH.bild2, q[0], q[1]); }
        }
      }
    }
    /* Schilder: weichen den Tafeln im Bild aus (hindernisse aus platz());
       liegt der Punkt selbst unter einer Tafel, bleibt das Schild weg */
    function zeigeSchilder() {
      var eng = breite < 640, belegt = [];
      Object.keys(SCH).forEach(function (k) {
        var s = SCH[k], text = eng || s.zuKurz ? s.kurz : s.lang, an = s.an && Z.hilfe && text !== "" && erlaubt(k);
        var grenzeL = 4, grenzeR = breite - 4, verdeckt = false;
        if (an) hindernisse.forEach(function (h) {
          if (s.y < h.o - 12 || s.y > h.u + 12) return;
          if (s.x >= h.l && s.x <= h.r) verdeckt = true;
          else if (h.r < s.x) grenzeL = Math.max(grenzeL, h.r + 4);
          else grenzeR = Math.min(grenzeR, h.l - 4);
        });
        an = an && !verdeckt;
        s.el.style.visibility = an ? "visible" : "hidden";
        if (!an) return;
        if (s.text.textContent !== text) { s.text.textContent = text; s.breite = 0; }
        s.el.style.transform = "translate(" + s.x.toFixed(1) + "px," + s.y.toFixed(1) + "px)";
        var w = s.breite || (s.breite = s.text.offsetWidth + 18), tw = w - 18, box;
        /* Fläche des Textes (Schild-Text sitzt 0,7rem über dem Punkt) */
        if (/ohne-punkt/.test(s.el.className)) box = { l: s.x - tw / 2, r: s.x + tw / 2, o: s.y - 11, u: s.y + 11 };
        else {
          var passtR = s.x + w < grenzeR, passtL = s.x - w > grenzeL;
          if (!passtR && !passtL && !s.zuKurz && s.kurz !== s.lang) s.zuKurz = true;   // passt nirgends: Kurztext
          var links = s.links ? passtL || !passtR : !passtR && passtL;
          s.el.classList.toggle("links", links);
          var l = links ? s.x - 12 - tw : s.x + 6;
          box = { l: l, r: l + tw, o: s.y - 21, u: s.y };
        }
        /* überdeckt es ein schon gesetztes Schild, bleibt es weg */
        if (belegt.some(function (b) { return box.l < b.r - 2 && box.r > b.l + 2 && box.o < b.u - 2 && box.u > b.o + 2; })) {
          s.el.style.visibility = "hidden"; return;
        }
        belegt.push(box);
      });
      hilfeEbene.classList.toggle("an", Z.hilfe);
      svg.style.display = erlaubt("kreise") ? "" : "none";
    }

    /* Größenvergleich: Kreisradius wie beim Horizont-Kreis aus dem
       Sehwinkel asin(R/r); Beschriftung an der ersten freien Stelle */
    var RING_WINKEL = [-90, -60, -120, -35, -145, -15, -165, 25, 155, 60, 120, 90];
    function zeigeVergleich() {
      var an = Z.vergleich && !fallModus();
      vergleichEbene.classList.toggle("an", an);
      if (!an) return;
      var stand = [Z.r.toFixed(3), Z.fall.masse, breite, hoehe, hindernisse.length, Z.hilfe, hilfeStand].join("|");
      if (!vergleichNeu && stand === vergleichStand) return;
      vergleichNeu = false; vergleichStand = stand;
      var rsKm = masseDaten().rsKm, cx = breite / 2, cy = hoehe / 2, pxProTan = hoehe / 2 / TAN;
      /* auch den sichtbaren Schildern ausweichen (Stand vom letzten Bild) */
      var frei = hindernisse.slice();
      if (Z.hilfe) Object.keys(SCH).forEach(function (k) {
        var s = SCH[k];
        if (!s.an || s.el.style.visibility !== "visible") return;
        var w = s.breite || 120, links = s.el.classList.contains("links"), mittig = /ohne-punkt/.test(s.el.className);
        var l = mittig ? s.x - w / 2 : links ? s.x - w : s.x - 6;
        frei.push({ l: l, r: l + w + 6, o: s.y - 30, u: s.y + 8 });
      });
      ringe.forEach(function (ring, j) {
        var R = REFERENZEN[j].r / rsKm, da = R < Z.r * 0.92;
        var rp = da ? Math.tan(Math.asin(R / Z.r)) * pxProTan : 0;
        da = da && rp > 4 && rp < Math.hypot(breite, hoehe) / 2;
        ring.kreis.style.display = da ? "" : "none";
        if (ring.text.textContent !== REFERENZEN[j].bild) ring.text.textContent = REFERENZEN[j].bild;
        if (!da) { ring.text.style.visibility = "hidden"; return; }
        ring.kreis.setAttribute("cx", cx); ring.kreis.setAttribute("cy", cy); ring.kreis.setAttribute("r", rp.toFixed(1));
        var w = ring.text.offsetWidth || 120, h = ring.text.offsetHeight || 24, ort = null;
        for (var i = 0; i < RING_WINKEL.length && !ort; i++) {
          var a = RING_WINKEL[i] * Math.PI / 180, x = cx + rp * Math.cos(a), y = cy + rp * Math.sin(a);
          /* Schild sitzt mittig über dem Punkt */
          var l = x - w / 2, r = x + w / 2, o = y - h - 4, u = y;
          if (l < 6 || r > breite - 6 || o < 6 || u > hoehe - 6) continue;
          var ok = frei.every(function (hd) { return r < hd.l || l > hd.r || u < hd.o || o > hd.u; });
          if (ok) { ort = [x, y]; frei.push({ l: l, r: r, o: o, u: u }); }
        }
        ring.text.style.visibility = ort ? "visible" : "hidden";
        if (ort) ring.text.style.transform = "translate(" + ort[0].toFixed(1) + "px," + ort[1].toFixed(1) + "px) translate(-50%, calc(-100% - 4px))";
      });
    }

    /* Galaxie: fest im Raum. Ihre Lage merkt sich galBasisAus (genau hinter
       dem Loch, von einer Kamera aus gesehen); der Regler dreht sie seitlich */
    function galBasisAus(kam) { Z.galBasis = { hinten: norm(mul(kam.pos, -1)), rechts: kam.rechts, oben: kam.oben }; }
    function galaxieRichtung() {
      if (!Z.galBasis) galBasisAus(kameraAus(Z.r, Z.hoehe, Z.dreh));
      var b = Z.galBasis, a = Z.versatz * Math.PI / 180;
      var richt = norm(add(mul(b.hinten, Math.cos(a)), mul(b.rechts, Math.sin(a))));
      var e1 = norm(cross(b.oben, richt)), e2 = cross(richt, e1);
      return { richt: richt, e1: e1, e2: e2 };
    }

    /* ----- Abstand im Steckbrief (in r_s und in km bei der gewählten Masse) ----- */
    function aktualisiereAnzeige() {
      var km = Z.r * masseDaten().rsKm;
      setze(sb3.dd, (Z.r < 10 ? zahl(Z.r, 1) : Math.round(Z.r)) + "&nbsp;r<sub>s</sub> · " + laengeHtml(km));
    }

    /* ----- Hineinfallen: Werte, Körpertafel, Gezeiten-Messleiste ----- */
    /* Zug als Gewicht mit Alltagsvergleich */
    function gewichtText(kg) {
      var w = kg < 0.001 ? "weniger als 1 g" : kg < 1 ? F.zahlHtml(Math.max(1, Math.round(kg * 1000))) + "&nbsp;g" :
        kg < 1000 ? F.zahlHtml(kg < 10 ? +kg.toFixed(1) : Math.round(kg)) + "&nbsp;kg" : zahl(kg / 1000, 1) + "&nbsp;t";
      /* größte Einheit, von der es mindestens etwa eine ist */
      var E = [[1000, "ein Kleinwagen", "Kleinwagen"], [75, "ein Erwachsener", "Erwachsene"], [18, "ein Kasten Wasser", "Kästen Wasser"],
        [1, "eine Flasche Wasser", "Flaschen Wasser"], [0.1, "eine Tafel Schokolade", "Tafeln Schokolade"]], wie = "";
      for (var i = 0; i < E.length && kg >= 0.02; i++) {
        if (kg / E[i][0] < 0.75) continue;
        var n = Math.round(kg / E[i][0]);
        wie = "so viel wie " + (n <= 1 ? E[i][1] : "etwa " + n + "&nbsp;" + E[i][2]);
        break;
      }
      return [w, wie];
    }
    var fallText = { zeit: 0 };
    function setze(e, html) { if (e._html !== html) { e._html = html; e.innerHTML = html; } }
    function zeigeFall(t, dt) {
      var tab = fallTabelle(), z = tab.zustand(Z.fall.r);
      if (!U.wenigBewegung) Z.fall.drehung += dt * 0.35;
      var mass = koerper ? koerper.zeige(z, Z.fall.drehung) : null;
      if (mass) {
        koerperMass.style.height = mass.px.toFixed(1) + "px";
        setze(koerperMassText, (mass.meter >= 1 ? F.zahlHtml(mass.meter) : String(+mass.meter.toPrecision(1)).replace(".", ",")) + "&nbsp;m");
        setze(koerperLaenge, "Länge " + (mass.laenge < 10 ? zahl(mass.laenge, 1) : F.zahlHtml(Math.round(mass.laenge))) + "&nbsp;m");
      }
      if (!Z.fall.zieht) fallRegler.value = String(Math.round(1000 * anteil(Z.fall.r)));
      if (t - fallText.zeit < 90) return;
      fallText.zeit = t;
      var amEnde = amEndeFall();
      setze(wAbstand, F.zahlHtml(z.r) + "&nbsp;r<sub>s</sub><small>" + laengeHtml(z.km) + "</small>");
      setze(wTempo, z.innen ? "–<small>innen steht nichts still</small>" : Math.round(z.beta * 100) + "&nbsp;%<small>der Lichtgeschw.</small>");
      setze(wUhr, F.zeit(z.tau) + "<small>seit dem Start</small>");
      /* Zweite Uhr: wie ein ferner Beobachter deine Uhr laufen sieht
         (friert am Horizont ein), darunter seine eigene Uhr */
      var faktor = z.langsamer < 10 ? zahl(z.langsamer, 1) : F.zahlHtml(Math.round(z.langsamer));
      setze(wFern, z.innen ? "steht still<small>man sieht dich nie hineinfallen</small>" :
        amEnde ? "steht still<small>deine Uhr friert am Horizont ein</small>" :
        faktor + "×&nbsp;langsamer<small>Uhr dort: " + F.zeit(z.fern) + " seit dem Start</small>");
      /* Messleiste: log. von 0,001 g bis zum Reißen (90 %), danach ganz rechts */
      meterZeiger.style.left = (z.stufe ? 100 : meterOrt(z.zugKg) * 100).toFixed(1) + "%";
      setze(meterText, z.stufe ? "Die Kraft war größer als etwa eine Tonne: <b>gerissen</b>" :
        (function (g) { return "Zug wie ein Gewicht von <b>" + g[0] + "</b> an den Füßen" + (g[1] ? "<small>" + g[1] + "</small>" : ""); })(gewichtText(z.zugKg)));
      var chip, st, lage = "ok";
      if (z.stufe === 2) { chip = "Spaghetti"; lage = "rot"; st = "Auch die Einzelteile reißen und werden zu langen, dünnen Fäden: längs gedehnt, quer gestaucht."; }
      else if (z.stufe === 1) { chip = "zerrissen"; lage = "rot"; st = "Dein Körper ist gerissen. Was näher am Loch ist, fällt schneller, darum fliegen die Teile auseinander."; }
      else if (z.innen && z.deltaG < 0.3) { chip = "hinter dem Horizont"; st = "Es gibt kein Zurück mehr: Selbst Licht fällt hier nur noch nach innen. Trotzdem spürst du noch nichts. Zerrissen wirst du in " + F.zeit(z.bisReissen) + "."; }
      else if (z.deltaG < 0.01) { chip = "schwerelos"; st = "Du spürst nichts: Im freien Fall bist du schwerelos, und die Gezeiten sind noch zu schwach."; }
      else if (z.deltaG < 0.3) { chip = "leichtes Ziehen"; st = "Füße und Kopf werden ganz leicht auseinandergezogen."; }
      else if (z.deltaG < 3) { chip = "unangenehm"; lage = "warn"; st = "Das Ziehen wird unangenehm, aber noch nicht gefährlich."; }
      else { chip = "lebensgefährlich"; lage = "warn"; st = "Gelenke und Wirbelsäule halten das nicht mehr lange aus."; }
      if (z.innen && !z.stufe && z.deltaG >= 0.3) st = "Hinter dem Horizont. " + st + " Zerrissen wirst du in " + F.zeit(z.bisReissen) + ".";
      if (amEnde && z.stufe) st += z.innen ? " Kurz danach erreichen die Reste die Mitte des Lochs. Was dort geschieht, kann keine heutige Theorie sagen." : " Die Reste erreichen den Horizont.";
      setze(kChip, chip);
      setze(koerperStatus, st);
      if (tKoerper.dataset.lage !== lage) tKoerper.dataset.lage = lage;
    }

    /* ----- Hauptschleife ----- */
    var tAlt = performance.now();
    function bild(t) {
      requestAnimationFrame(bild);
      /* der erste Zeitstempel kann vor dem Start liegen: nie negativ */
      var dtMs = Math.max(0, t - tAlt), dt = Math.min(0.05, dtMs / 1000);
      tAlt = t;
      if (!Z.sichtbar || document.hidden) return;
      messe(dtMs);

      var imFall = fallModus(), ansicht = ANSICHTEN[Z.ansicht];
      if (imFall && Z.fall.laeuft) {
        /* Zeitraffer: gleichmäßig in ln r, am Ende etwas langsamer;
           hinter dem Horizont schneller (dort ändert sich das Bild nicht) */
        var lr = Math.log(Z.fall.r), re = rEnde();
        /* innen: solange sich das Bild noch ändert (bis R_INNEN) gemächlich, danach zügig */
        Z.fall.r = Math.exp(lr - dt * (lr > 0 ? 0.24 * (0.4 + 0.6 * Math.min(1, lr / 3)) : lr > Math.log(R_INNEN) ? 0.32 : 0.9));
        if (Z.fall.r <= re) { Z.fall.r = re; Z.fall.laeuft = false; fallKnoepfe(); }
      }
      buehne.classList.toggle("loch-ist-innen", imFall && Z.fall.r < 1);
      if (imFall || ansicht.kamera) {
        /* nichts weiter: die Kamera folgt dem Fall */
      } else if (Z.flug) {
        var p = Math.min(1, (t - Z.flug.start) / Z.flug.dauer);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        var f = Z.flug;
        Z.r = Math.exp(Math.log(f.von.r) + (Math.log(f.nach.r) - Math.log(f.von.r)) * e);
        Z.hoehe = f.von.hoehe + (f.nach.hoehe - f.von.hoehe) * e;
        Z.dreh = f.von.dreh + (f.nach.dreh - f.von.dreh) * e;
        hilfeNeu = true;
        if (p >= 1) Z.flug = null;
      } else if (!ziehen) {
        Z.dreh += Z.drehV * dt; Z.drehV *= Math.exp(-dt * 3);
        if (!U.wenigBewegung && !Z.galaxie && t - Z.letzteEingabe > 6000) Z.dreh += dt * 0.025;
      }
      /* Zeit in r_s/c: Scheibe und Umlaufbahn laufen im selben Takt */
      var dZeit = U.wenigBewegung ? 0 : dt * ZEITFAKTOR * (Z.zeitraffer ? 5 : 1);
      Z.zeit += dZeit;

      /* Kamera und ihre Geschwindigkeit gegenüber ruhenden Beobachtern
         (Fall: β = √(1/r), Kreisbahn: β = √(0,5/(r − 1)), Rand: steht) */
      var kam, beta = 0, bRicht = [0, 0, 0], regen = 0;
      if (imFall) {
        /* Das Bild wird auch hinter dem Horizont gerechnet (bis R_INNEN, danach
           bleibt es stehen). Formel für den frei fallenden Beobachter im Shader (uRegen) */
        var rKam = Math.max(Z.fall.r, Z.linse ? R_INNEN : F.R_ENDE);
        kam = fallKamera(rKam, Z.fall.gier + blickAuto(), Z.fall.nick);
        regen = Z.linse ? Math.sqrt(1 / rKam) : 0;
      } else if (ansicht.kamera === "umlauf") {
        Z.phi -= Math.sqrt(0.5 / Math.pow(ansicht.r, 3)) * dZeit;
        var u = umlaufOrt(ansicht, Z.phi);
        kam = blickKamera(u.pos, Z.fall.gier, Z.fall.nick);
        beta = Z.linse ? Math.sqrt(0.5 / (ansicht.r - 1)) : 0; bRicht = u.t;
      } else if (ansicht.kamera === "rand") {
        var h0 = ansicht.hoehe * Math.PI / 180, w0 = ansicht.dreh * Math.PI / 180;
        kam = blickKamera([ansicht.r * Math.cos(h0) * Math.sin(w0), ansicht.r * Math.sin(h0), ansicht.r * Math.cos(h0) * Math.cos(w0)], Z.fall.gier, Z.fall.nick);
      } else kam = kameraAus(Z.r, Z.hoehe, Z.dreh);
      var gamma = 1 / Math.sqrt(1 - beta * beta);
      uniforms.uBeta.value.set(bRicht[0] * beta, bRicht[1] * beta, bRicht[2] * beta);
      uniforms.uGamma.value = gamma;
      uniforms.uRegen.value = regen;
      /* Glutfleck läuft mit dem Gas um (wie das Muster: Bahnwinkel nimmt ab) */
      var om = Math.sqrt(0.5 / Math.pow(FLECK_R, 3));
      uniforms.uFleck.value.set(FLECK_R, -((om * Z.zeit) % (2 * Math.PI)), ansicht.fleck ? 1 : 0);
      uniforms.uKamPos.value.fromArray(kam.pos);
      uniforms.uKamR.value.fromArray(kam.rechts);
      uniforms.uKamO.value.fromArray(kam.oben);
      uniforms.uKamV.value.fromArray(kam.vor);
      uniforms.uZeit.value = Z.zeit;
      uniforms.uScheibe.value = Z.scheibe ? 1 : 0;
      uniforms.uLinse.value = Z.linse ? 1 : 0;
      uniforms.uVerschiebung.value = Z.verschiebung ? 1 : 0;
      uniforms.uTemp.value = Z.temp;
      uniforms.uGalaxie.value = Z.galaxie ? 1 : 0;
      /* Belichtung: ohne Scheibe etwas heller; beim Hineinfallen wie eine
         Kamera mit Belichtungsautomatik, weil vorn alles blauverschoben ist */
      var bel = Z.scheibe ? 1.0 : 1.15, auto = imFall || !!ansicht.kamera;
      if (auto) {
        if (messZaehler++ % 10 === 0) {
          /* hellste 25 % des Messbilds sollen etwa bei 0,9 liegen */
          var aA = uniforms.uAufl.value.clone(), aP = uniforms.uPix.value;
          uniforms.uAufl.value.set(MESS_B, MESS_H); uniforms.uPix.value = 2 * uniforms.uTanH.value / MESS_H;
          uniforms.uMessen.value = 1;
          zeichne(rayMat, messZiel);
          uniforms.uMessen.value = 0; uniforms.uAufl.value.copy(aA); uniforms.uPix.value = aP;
          renderer.readRenderTargetPixels(messZiel, 0, 0, MESS_B, MESS_H, messPuffer);
          var lw = [];
          for (var mi = 0; mi < MESS_B * MESS_H; mi++) lw.push(messPuffer[mi * 4]);
          lw.sort(function (a, b) { return b - a; });
          var summe = 0, nOben = Math.round(lw.length / 4);
          for (mi = 0; mi < nOben; mi++) summe += lw[mi];
          var hell = Math.pow(2, summe / nOben / 255 * 24 - 16);
          var erstes = !Z.belZiel;
          Z.belZiel = Math.max(0.01, Math.min(2.5, 0.55 / Math.max(hell, 1e-4)));
          if (erstes) Z.autoBel = Z.belZiel;
        }
        Z.autoBel *= Math.pow((Z.belZiel || 1) / Z.autoBel, Math.min(1, dt * 3));
        bel = Z.autoBel;
      }
      if (auto) endMat.uniforms.uBelichtung.value = bel;
      else endMat.uniforms.uBelichtung.value += (bel - endMat.uniforms.uBelichtung.value) * Math.min(1, 1 - Math.exp(-dt * 4));
      uniforms.uBelichtung.value = endMat.uniforms.uBelichtung.value;
      if (Z.galaxie) {
        var g = galaxieRichtung();
        uniforms.uGalRicht.value.fromArray(g.richt);
        uniforms.uGalE1.value.fromArray(g.e1);
        uniforms.uGalE2.value.fromArray(g.e2);
      }

      /* Raytracing → HDR-Bild → Bloom → Bildschirm */
      zeichne(rayMat, zielHdr);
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
      zeichne(endMat, null);

      /* Schärfe des Event Horizon Telescope: Auflösung ≈ 20 µas bei einem
         Ring von 42 µas Durchmesser (M87*, 2019) → Gauß-Unschärfe mit
         Halbwertsbreite ≈ 0,95 Schattenradien, σ = HWB/2,355 ≈ 0,4 · r_Schatten */
      var unschaerfe = Z.eht && !imFall ? 0.4 * Math.tan(schattenWinkel(Z.r)) * hoehe / 2 / TAN : 0;
      if (Math.abs(unschaerfe - Z.unschaerfe) > 0.3 || (!unschaerfe && Z.unschaerfe)) {
        Z.unschaerfe = unschaerfe;
        cv.style.filter = unschaerfe ? "blur(" + unschaerfe.toFixed(1) + "px)" : "";
        buehne.classList.toggle("loch-eht", !!unschaerfe);
      }

      /* Beschriftungen: nur neu rechnen, wenn sich Blick oder Abstand
         geändert haben (die Drehung um die Achse ändert das Bild nicht) */
      if (imFall) { zeigeFall(t, dt); return; }
      var stand = [Z.r.toFixed(2), Z.hoehe.toFixed(3), Z.scheibe, Z.linse, Z.galaxie, Z.versatz, Z.verschiebung, breite, hoehe,
        Z.galBasis ? Z.galBasis.hinten.join() : ""].join("|");
      if (Z.hilfe && (hilfeNeu || stand !== hilfeStand) && t - hilfeZeit > 180) {
        hilfeStand = stand; hilfeNeu = false; hilfeZeit = t;
        berechneHilfe(kam);
      }
      zeigeSchilder();
      zeigeVergleich();
      aktualisiereAnzeige();
      if (ansicht.strahl) {
        /* Startpunkt: der Bogen über dem Loch (Rückseite der Scheibe) */
        if (!Z.strahl.gesetzt && !Z.flug) strahlBeispiel("rueck");
        var sStand = [stand, Z.strahl.nx.toFixed(4), Z.strahl.ny.toFixed(4)].join("|");
        if (Z.strahl.gesetzt && sStand !== strahlStand) { strahlStand = sStand; zeichneStrahl(kam); }
      }
    }

    /* Startansicht aus der Adresse (#scheibe, #linse …) */
    var erste = 0, hash = (location.hash || "").slice(1);
    ANSICHTEN.forEach(function (a, i) { if (a.id === hash) erste = i; });
    fliege(erste, true);
    aktualisiereSchalter();
    requestAnimationFrame(bild);
    /* für Tests (Konsole): Zustand, Ansicht wählen, Masse wählen */
    buehne._loch = { Z: Z, hdr: hdr, uniforms: uniforms, ende: endMat.uniforms, fliege: fliege, masse: waehleMasse };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('[data-universum="schwarzes-loch"]');
    if (b) start(b);
  });
})();
