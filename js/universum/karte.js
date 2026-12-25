
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D;
  if (!THREE || !U) return;
  var EIGENES_SKRIPT = document.currentScript && document.currentScript.src;

  /* ---------------------------------------------------------------------
     Rechenkern: Entfernung und Lichtlaufzeit aus der Rotverschiebung
     --------------------------------------------------------------------- */
  var H0 = 67.4, OM = 0.315, C_KMS = 299792.458, LJ_JE_MPC = 3.2616;   // Mio. Lichtjahre je Mpc
  var PC = 1e-6, AE = 4.84813681e-12;                                   // Parsec und Astronomische Einheit in Mpc
  var LJ = 1 / (LJ_JE_MPC * 1e6);                                       // Lichtjahr in Mpc
  var DZ = 0.002, Z_ENDE = 3.6, N_TAB = Math.round(Z_ENDE / DZ) + 1;
  var tabD = new Float64Array(N_TAB), tabT = new Float64Array(N_TAB);
  (function () {
    function E(z) { return Math.sqrt(OM * Math.pow(1 + z, 3) + 1 - OM); }
    var kD = C_KMS / H0, kT = 977.8 / H0;                // Mpc bzw. Mrd. Jahre
    for (var i = 1; i < N_TAB; i++) {
      var a = (i - 1) * DZ, b = i * DZ, m = (a + b) / 2;   // Simpson je Schritt
      tabD[i] = tabD[i - 1] + kD * DZ / 6 * (1 / E(a) + 4 / E(m) + 1 / E(b));
      tabT[i] = tabT[i - 1] + kT * DZ / 6 * (1 / ((1 + a) * E(a)) + 4 / ((1 + m) * E(m)) + 1 / ((1 + b) * E(b)));
    }
  })();
  function ausTab(tab, z) {
    var x = Math.max(0, Math.min(N_TAB - 1.0001, z / DZ)), i = Math.floor(x);
    return tab[i] + (tab[i + 1] - tab[i]) * (x - i);
  }
  function abstand(z) { return ausTab(tabD, z); }            // Mpc, heute
  function laufzeit(z) { return ausTab(tabT, z); }           // Mrd. Jahre
  function zAus(tab, wert) {                                 // Umkehrung durch Halbieren
    var a = 0, b = N_TAB - 1;
    if (wert >= tab[b]) return Z_ENDE;
    while (b - a > 1) { var m = (a + b) >> 1; if (tab[m] > wert) b = m; else a = m; }
    return (a + (wert - tab[a]) / (tab[b] - tab[a])) * DZ;
  }
  function ort(ra, dec, D) {
    var a = ra * Math.PI / 180, d = dec * Math.PI / 180;
    return new THREE.Vector3(D * Math.cos(d) * Math.cos(a), D * Math.sin(d), -D * Math.cos(d) * Math.sin(a));
  }
  /* jenseits der Tabelle (einzelne Rekord-Objekte): direkt integrieren, Simpson in ln(1+z) */
  function fern(z) {
    if (z <= Z_ENDE) return { D: abstand(z), t: laufzeit(z) };
    function E(x) { return Math.sqrt(OM * Math.pow(1 + x, 3) + 1 - OM); }
    var N = 400, u1 = Math.log(1 + z), h = u1 / N, sD = 0, sT = 0;
    for (var i = 0; i <= N; i++) {
      var x = Math.exp(i * h) - 1, g = i === 0 || i === N ? 1 : i % 2 ? 4 : 2;
      sD += g * (1 + x) / E(x); sT += g / E(x);
    }
    return { D: C_KMS / H0 * sD * h / 3, t: 977.8 / H0 * sT * h / 3 };
  }
  /* Lichtlaufzeit in Mrd. Jahren zu einem Abstand: in der Nähe einfach Strecke durch c */
  function lichtzeit(D) { return D < 5 ? D / LJ / 1e9 : laufzeit(zAus(tabD, D)); }
  window.KartePhysik = { abstand: abstand, laufzeit: laufzeit, zAusAbstand: function (D) { return zAus(tabD, D); },
    zAusLaufzeit: function (t) { return zAus(tabT, t); }, ort: ort, fern: fern, lichtzeit: lichtzeit };

  /* ---------------------------------------------------------------------
     Die vier Sorten (Farben: --uni-karte-<id> in css/teile/variablen.css).
     groesse = gezeichneter Durchmesser in Mpc (nicht maßstäblich, etwa ein
     Drittel des mittleren Abstands der Punkte dieser Sorte).
     --------------------------------------------------------------------- */
  /* Milchstraße: Richtung zum Zentrum (Sgr A*), galaktischer Nordpol, Abstand
     der Sonne vom Zentrum und Radius der Sternscheibe (Umriss) in Mpc */
  var MW_ZENTRUM = { ra: 266.405, dec: -28.936 }, MW_POL = { ra: 192.859, dec: 27.128 }, MW_R0 = 0.0082, MW_RAND = 0.01533;
  var MW_BLICK = { ra: 146.94, dec: 41.32 };   // Kamera steht 40° neben dem Pol, auf der Seite der Sonne
  var SORTEN = [
    { id: "bgs", name: "Helle Galaxien", bereich: "bis 6 Mrd. Lichtjahre", groesse: 3, groesseNah: 1.1, hell: 0.85, hellNah: 0.5 },
    { id: "lrg", name: "Rote Riesengalaxien", bereich: "6 bis 12 Mrd. Lichtjahre", groesse: 6, hell: 0.8 },
    { id: "elg", name: "Junge Galaxien voller neuer Sterne", bereich: "9 bis 15 Mrd. Lichtjahre", groesse: 5, hell: 0.7 },
    { id: "qso", name: "Quasare", bereich: "9 bis 23 Mrd. Lichtjahre", groesse: 15, hell: 1 }
  ];
  var DEC_STREIFEN = 1;           // Mitte des Streifens (Grad)

  /* Stationen: ziel = Bildmitte (ra, dec in Grad, z), abstand = Kamera-Abstand
     in Mpc, hoehe = Blickhöhe über der Äquatorebene (Grad), quer = Kamera
     schaut quer zur Sichtlinie von der Erde (zeigt die „Finger Gottes“). */
  var STATIONEN = [
    { id: "sonnensystem", knopf: "Sonnensystem", titel: "Zu Hause: das Sonnensystem",
      ziel: null, abstand: 75 * AE, hoehe: 38, ra: 270,
      text: "Die acht Planeten und Pluto stehen dort, wo sie heute wirklich sind. Die Linien sind ihre Bahnen. Das Licht der Sonne braucht gut acht Minuten bis zur Erde und über vier Stunden bis zum Neptun. Zoom weiter hinein, dann erscheinen Mars, Erde, Venus und Merkur. Die Punkte sind stark vergrößert: Im richtigen Maßstab wäre selbst die Sonne hier kleiner als ein Bildpunkt." },
    { id: "nachbarn", knopf: "Nachbarsterne", titel: "Die nächsten Sterne",
      ziel: null, abstand: 6.5 * PC, hoehe: 25, ra: 200,
      text: "Jeder Punkt ist ein Stern, dessen Entfernung gemessen wurde. Der nächste ist Proxima Centauri: 4,2 Lichtjahre, das ist 270 000-mal so weit wie von der Erde zur Sonne. Die meisten Nachbarn sind kleine rote Zwerge, die du ohne Teleskop nie sehen würdest. Die Farbe zeigt die Temperatur: Rot ist kühl, Blauweiß ist heiß. Klick einen Stern an, dann erfährst du mehr über ihn." },
    { id: "himmel", knopf: "Sichtbare Sterne", titel: "Alles, was du am Himmel siehst",
      ziel: null, abstand: 900 * PC, hoehe: 20, ra: 85,
      text: "Das sind die Sterne, die ein Mensch mit bloßem Auge sehen kann, an ihrem wirklichen Platz im Raum. Die großen Punkte sind Riesen und Überriesen, die tausendfach heller leuchten als die Sonne. Nur deshalb siehst du sie von so weit her. Die Sonne in der Mitte wäre schon aus 70 Lichtjahren Abstand nicht mehr zu erkennen." },
    { id: "milchstrasse", knopf: "Milchstraße", titel: "Die Milchstraße",
      ziel: { ra: 266.405, dec: -28.936, d: 0.0082 }, abstand: 0.052, blick: MW_BLICK,
      text: "Unsere Galaxie ist eine Scheibe aus einigen hundert Milliarden Sternen, 100 000 Lichtjahre breit. Der Kreis ist nur ihr Umriss, denn von innen lässt sie sich nicht fotografieren. Gemessen sind die Punkte: Der kleine helle Fleck bei „Sonne“ sind alle Sterne, die du am Himmel siehst. Die Ringe mit Punkt sind Kugelsternhaufen, Nebel und Nachbargalaxien. Im Zentrum sitzt das Schwarze Loch Sagittarius A* mit gut vier Millionen Sonnenmassen." },
    { id: "gruppe", knopf: "Lokale Gruppe", titel: "Die Lokale Gruppe",
      ziel: { ra: 10.68, dec: 41.27, d: 0.39 }, abstand: 1.7, hoehe: 28,
      text: "Die Milchstraße und die Andromedagalaxie sind die beiden Schwergewichte einer Gruppe von über 80 Galaxien. Fast alle anderen sind Zwerge. Andromeda ist 2,5 Millionen Lichtjahre entfernt und kommt mit 110 km/s näher. In einigen Milliarden Jahren könnten die beiden verschmelzen. Die Entfernungen stammen hier von Sternen bekannter Leuchtkraft, denn so nah taugt die Rotverschiebung nicht als Maß." },
    { id: "hier", knopf: "Nahe Galaxien", titel: "Du bist hier",
      ziel: null, abstand: 640, hoehe: 24, ra: 215,
      text: "In der Mitte sitzt die Milchstraße. Jeder Punkt um dich herum ist eine ganze Galaxie mit Milliarden Sternen. Knapp 200 000 sind es in diesem Bild, alle näher als 860 Millionen Lichtjahre, und keine ist ausgedacht: Ein Teleskop in Arizona hat von jeder das Licht zerlegt und daraus ihre Entfernung bestimmt. Die leeren Keile sind keine Löcher im All. Dort hat das Teleskop noch nicht gemessen, oder die Scheibe der Milchstraße versperrt den Blick." },
    { id: "netz", knopf: "Kosmisches Netz", titel: "Das kosmische Netz",
      ziel: { ra: 186, dec: 1, z: 0.125 }, abstand: 430, hoehe: 88,
      text: "Du schaust von oben auf einen dünnen Streifen. So zeigt sich das Muster: Die Galaxien sammeln sich in langen Fäden und an Knoten, wo sich Fäden treffen. Dazwischen liegen fast leere Blasen, viele über 100 Millionen Lichtjahre weit. Die Schwerkraft hat dieses Netz in 13,8 Milliarden Jahren aus winzigen Unebenheiten im jungen Universum gezogen." },
    { id: "wand", knopf: "Große Mauer", titel: "Die Sloan Great Wall",
      ziel: { ra: 192, dec: 1, z: 0.078 }, abstand: 250, hoehe: 84,
      
      text: "Das helle Band quer durchs Bild ist eine Kette aus Galaxienhaufen, etwa 1,4 Milliarden Lichtjahre lang und gut eine Milliarde Lichtjahre von dir entfernt. Als sie 2003 gefunden wurde, war sie die größte bekannte Struktur im Universum." },
    { id: "herkules", knopf: "Finger Gottes", titel: "Finger, die auf dich zeigen",
      ziel: { ra: 241.3, dec: 17.75, z: 0.0366 }, abstand: 85, hoehe: 12, quer: true,
      text: "Hier drängen sich hunderte Galaxien im Herkules-Haufen, 530 Millionen Lichtjahre entfernt. Er und seine Nachbarn sehen aus wie Striche, die alle in dieselbe Richtung zeigen: zu dir (die Milchstraße liegt rechts außerhalb des Bildes). Das ist ein Messeffekt: Die Entfernung steckt in der Rotverschiebung, und im Haufen rasen die Galaxien mit bis zu 1000 km/s umeinander. Diese Bewegung verfälscht ihre Entfernung um bis zu 50 Millionen Lichtjahre nach vorn oder hinten. Astronomen nennen solche Striche „Finger Gottes“." },
    { id: "faecher", knopf: "Ganzer Fächer", titel: "Der ganze Fächer",
      ziel: null, abstand: 17500, hoehe: 89, ra: 187,
      text: "Das ist der ganze Streifen, bis 23 Milliarden Lichtjahre weit. Vier Sorten von Objekten in vier Farben, jede für einen anderen Abstand. Nach außen werden die Punkte dünner. Dort gibt es nicht weniger Galaxien, das Teleskop sieht nur noch die hellsten. Wer nach außen schaut, schaut außerdem in die Vergangenheit: Die Ringe sagen, wie lange das Licht zu dir unterwegs war." },
    { id: "quasare", knopf: "Quasare", titel: "Ganz außen: Quasare",
      ziel: { ra: 190, dec: 1, z: 2.3 }, abstand: 2700, hoehe: 62,
      text: "Jeder violette Punkt ist ein Quasar: ein Schwarzes Loch mit Millionen bis Milliarden Sonnenmassen, das Gas verschlingt und dabei heller leuchtet als seine ganze Galaxie. Nur deshalb sieht man Quasare so weit draußen. Das Licht der fernsten war 12 Milliarden Jahre unterwegs. Es brach auf, als das Universum erst 1,8 Milliarden Jahre alt war." }
  ];
  /* Schilder an bekannten Strukturen (alle in den Daten nachgeprüft: an
     diesen Stellen liegt die Rotverschiebungs-Spitze des Haufens). */
  var SCHILDER = [
    { text: "Herkules-Haufen", ra: 241.3, dec: 17.75, z: 0.0366, von: 25, bis: 1100 },
    { text: "Leo-Haufen", ra: 176.15, dec: 19.84, z: 0.022, von: 25, bis: 1100 },
    { text: "Abell 119", ra: 14.07, dec: -1.25, z: 0.0442, von: 25, bis: 1100 },
    { text: "Sloan Great Wall", ra: 192, dec: 1, z: 0.078, von: 150, bis: 2600 }
  ];
  var RINGE = [0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];      // Lichtlaufzeit in Mrd. Jahren
  var RING_RA = 100;              // dort hat der Streifen eine Lücke: Platz für die Beschriftung
  var FOV = 50 * Math.PI / 180, A_MIN = 0.6 * AE, A_MAX = 45000;
  var RAD = Math.PI / 180, EKLIPTIK = 23.43928 * RAD;      // Schiefe der Ekliptik (J2000)
  var START_STATION = "hier";
  var ALTER = 13.8;               // Weltalter in Mrd. Jahren (mit diesen Werten 13,80)

  var PUNKT_VS = [
    "uniform float uPix; uniform float uGroesse; uniform float uMin; uniform float uMax;",
    "uniform float uHell; uniform float uRand; uniform float uStaerke; uniform float uAbstand;",
    "varying float vA;",
    "void main() {",
    "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
    "  gl_Position = projectionMatrix * mv;",
    "  float d = max(length(mv.xyz), 1e-3);",
    "  float s = uGroesse * uPix / d;",
    /* Dunst: was viel weiter weg ist als die Bildmitte, verblasst (sonst
       überstrahlt in Nahansichten der Hintergrund alles) */
    "  float a = uHell * uStaerke * (1.0 - 0.94 * smoothstep(2.5 * uAbstand, 8.0 * uAbstand, d));",
    "  if (s < uMin) { a *= pow(s / uMin, 1.15); s = uMin; }",
    "  s = min(s, uMax);",
    /* Einblenden von innen nach außen: Front bei uRand, dahinter dunkel */
    "  float r = length(position);",
    "  a *= 1.0 - smoothstep(uRand * 0.93, uRand, r);",
    "  a *= 1.0 + 2.5 * smoothstep(uRand * 0.8, uRand * 0.93, r) * step(uRand, 6.9e4);",
    "  vA = a;",
    "  gl_PointSize = s;",
    "}"
  ].join("\n");
  var PUNKT_FS = [
    "uniform vec3 uFarbe; varying float vA;",
    "void main() {",
    "  vec2 d = gl_PointCoord - 0.5;",
    "  float r2 = dot(d, d) * 4.0;",
    "  if (r2 > 1.0) discard;",
    "  gl_FragColor = vec4(uFarbe, vA * exp(-r2 * 2.6) * (1.0 - r2));",
    "}"
  ].join("\n");

  /* Marken mit fester Größe in Bildpunkten: Sterne (aForm 0, heller Kern),
     Planeten (1, Scheibe), Objekte (2, Ring mit Punkt). Blässe je Punkt in
     aAlpha; uDunst blendet aus, was weit hinter der Bildmitte liegt. */
  var MARKE_VS = [
    "attribute vec3 aFarbe; attribute float aPx; attribute float aAlpha; attribute float aForm;",
    "uniform float uDpr; uniform float uAlpha; uniform float uAbstand; uniform float uSkala; uniform float uDunst;",
    "varying vec3 vC; varying float vA; varying float vForm;",
    "void main() {",
    "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
    "  gl_Position = projectionMatrix * mv;",
    "  float d = length(mv.xyz);",
    "  vA = aAlpha * uAlpha * (1.0 - uDunst * smoothstep(3.0 * uAbstand, 9.0 * uAbstand, d));",
    "  vC = aFarbe; vForm = aForm;",
    "  gl_PointSize = max(1.5, aPx * uSkala) * uDpr;",
    "}"
  ].join("\n");
  var MARKE_FS = [
    "varying vec3 vC; varying float vA; varying float vForm;",
    "void main() {",
    "  float r = length(gl_PointCoord - 0.5) * 2.0;",
    "  if (r > 1.0) discard;",
    "  float f;",
    "  if (vForm < 0.5) f = min(1.0, exp(-r * r * 3.2) * (1.0 - r * r) * 1.7);",
    "  else if (vForm < 1.5) f = smoothstep(1.0, 0.78, r);",
    "  else f = smoothstep(0.56, 0.7, r) * smoothstep(1.0, 0.9, r) + smoothstep(0.3, 0.2, r);",
    "  gl_FragColor = vec4(vC, vA * f);",
    "}"
  ].join("\n");

  /* Sterne: Größe und Blässe nach der Helligkeit, die der Stern von der
     Kamera aus hätte, bezogen auf den Bildabstand uRef (mindestens 10 pc):
       m = M + 5 lg(d / uRef)
     Nah am Sonnensystem (uRef = 10 pc) ist das genau die scheinbare
     Helligkeit am Himmel, weiter draußen zählt die Leuchtkraft. Der Punkt
     ist ein weicher Fleck, sichtbar ist etwa die halbe Punktgröße. uNah = 1
     in der Ansicht der Nachbarsterne: dort bekommen auch die lichtschwachen
     Zwerge einen gut sichtbaren, anklickbaren Punkt, und die Sterne weit
     hinter dem betrachteten Raum (uAbstand) treten zurück. */
  var STERN_VS = [
    "attribute vec3 aFarbe; attribute float aM;",
    "uniform float uDpr; uniform float uAlpha; uniform float uRef; uniform float uSkala; uniform float uNah; uniform float uAbstand;",
    "varying vec3 vC; varying float vA; varying float vForm;",
    "void main() {",
    "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
    "  gl_Position = projectionMatrix * mv;",
    "  float d = max(length(mv.xyz), 1e-13);",
    "  float m = aM + 2.1715 * log(d / uRef);",
    "  float hinten = smoothstep(2.2, 3.6, d / uAbstand);",      // weit hinter dem betrachteten Raum
    "  float nah = uNah * (1.0 - hinten);",
    "  vA = uAlpha * clamp(1.0 - (m - 5.0) * 0.07, mix(0.3, 0.75, nah), 1.0) * (1.0 - 0.72 * uNah * hinten);",
    "  vC = aFarbe; vForm = 0.0;",
    "  gl_PointSize = clamp(4.0 + 1.25 * (5.0 - m), mix(2.4, 5.6, nah), 18.0) * uSkala * uDpr;",
    "}"
  ].join("\n");

  /* Spektralklasse → Temperatur (Hauptreihe, grob) und Art des Sterns */
  var KLASSEN = { O: [45000, 31000], B: [30000, 10000], A: [9700, 7400], F: [7200, 6050], G: [5920, 5340], K: [5280, 3900], M: [3850, 2350], L: [2200, 1300], T: [1250, 550], Y: [500, 300] };
  var LEUCHTKLASSEN = [["VII", "Weißer Zwerg"], ["VI", "Unterzwerg"], ["IV", "Unterriese"], ["V", "Hauptreihenstern"], ["III", "Riese"], ["II", "heller Riese"], ["I", "Überriese"]];
  function spektrum(sp) {
    var m = /^\s*(?:sd|d|g|c|k|esd)?([OBAFGKMLTY])\s*(\d(?:\.\d)?)?/.exec(sp || ""), aus = { klasse: "", T: 0, art: "" };
    if (/^\s*(D[ABCOQXZ]|WD)/.test(sp || "")) { aus.klasse = "D"; aus.art = "Weißer Zwerg"; return aus; }
    if (/^\s*W[NCRO]/.test(sp || "")) { aus.klasse = "O"; aus.T = 60000; aus.art = "Wolf-Rayet-Stern"; return aus; }
    if (/^\s*[CSN]\d|^\s*C-/.test(sp || "")) { aus.klasse = "M"; aus.T = 3000; aus.art = "Kohlenstoffstern"; return aus; }
    if (!m) return aus;
    var k = KLASSEN[m[1]], u = m[2] === undefined ? 5 : +m[2];
    aus.klasse = m[1]; aus.T = k[0] + (k[1] - k[0]) * u / 10;
    var rest = (sp || "").slice(m[0].length);
    for (var i = 0; i < LEUCHTKLASSEN.length; i++) if (rest.indexOf(LEUCHTKLASSEN[i][0]) >= 0) { aus.art = LEUCHTKLASSEN[i][1]; break; }
    if (m[1] === "L" || m[1] === "T" || m[1] === "Y") aus.art = "Brauner Zwerg";
    else if (m[1] === "M" && aus.art === "Hauptreihenstern") aus.art = "Roter Zwerg";
    return aus;
  }

  /* ---------------------------------------------------------------------
     Kleinkram
     --------------------------------------------------------------------- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function zahl(x, stellen) { return x.toFixed(stellen).replace(".", ","); }
  function tausender(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  function rund(x) {
    if (x >= 1000) { var p = Math.pow(10, Math.floor(Math.log10(x)) - 2); return tausender(Math.round(x / p) * p); }   // drei gültige Stellen
    return x >= 100 ? tausender(Math.round(x / 10) * 10) : x >= 10 ? zahl(x, 0) : x >= 1 ? zahl(x, 1).replace(/,0$/, "") : zahl(x, 2);
  }
  function mitEinheit(x, ein, mehr) { var t = rund(x); return t + " " + (t === "1" ? ein : mehr); }
  function streckeText(mpc) {                       // Mpc → Lichtjahre (oder AE) in Worten
    var lj = mpc / LJ;
    if (lj >= 1e9) return rund(lj / 1e9) + " Mrd. Lichtjahre";
    if (lj >= 1e6) return rund(lj / 1e6) + " Mio. Lichtjahre";
    if (lj >= 0.2) return mitEinheit(lj, "Lichtjahr", "Lichtjahre");
    return rund(mpc / AE) + " AE";
  }
  function zeitText(mrd) {
    var j = mrd * 1e9;
    if (j >= 1e9) return rund(j / 1e9) + " Mrd. Jahre";
    if (j >= 1e6) return rund(j / 1e6) + " Mio. Jahre";
    if (j >= 1) return mitEinheit(j, "Jahr", "Jahre");
    if (j * 365.25 >= 1) return mitEinheit(j * 365.25, "Tag", "Tage");
    if (j * 8766 >= 1) return mitEinheit(j * 8766, "Stunde", "Stunden");
    return mitEinheit(j * 525960, "Minute", "Minuten");
  }
  function weich(t) { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); }
  var VOLLBILD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

  /* Base64 → Bytes */
  function bytes(b64) {
    var s = atob(b64), n = s.length, a = new Uint8Array(n);
    for (var i = 0; i < n; i++) a[i] = s.charCodeAt(i);
    return a;
  }
  /* Block aus der Datendatei → Orte in Mpc (Float32Array, x y z je Galaxie) */
  function orte(block, nah) {
    var b = bytes(block.b64), n = block.n, pos = new Float32Array(3 * n), rad = Math.PI / 180;
    var schritt = nah ? 6 : 5, i, o, ra, dec, z, D, cd;
    for (i = 0; i < n; i++) {
      o = i * schritt;
      ra = (b[o] | (b[o + 1] << 8)) / 65535 * 360 * rad;
      if (nah) {
        dec = ((b[o + 2] | (b[o + 3] << 8)) / 65535 * 180 - 90) * rad;
        z = (b[o + 4] | (b[o + 5] << 8)) / 65535 * block.zMax;
      } else {
        z = block.zMin + (b[o + 2] | (b[o + 3] << 8)) / 65535 * (block.zMax - block.zMin);
        dec = (block.decMin + b[o + 4] / 255 * (block.decMax - block.decMin)) * rad;
      }
      D = abstand(z); cd = Math.cos(dec);
      pos[3 * i] = D * cd * Math.cos(ra); pos[3 * i + 1] = D * Math.sin(dec); pos[3 * i + 2] = -D * cd * Math.sin(ra);
    }
    return pos;
  }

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
    buehne.classList.add("uni-bereit", "flug-buehne", "karte-buehne");
    var wenig = U.wenigBewegung;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(U.farbe("himmel-all"), 1);
    huelle.appendChild(renderer.domElement);
    var cv = renderer.domElement;
    cv.setAttribute("aria-hidden", "true");

    /* ----- Aufbau: Rahmen > Raster (links Bühne, rechts Tafeln); die
       Grundformen teilt sich das Modell mit dem Flug (.flug-*) ----- */
    var rahmen = el("div", "flug-rahmen karte-rahmen"), raster = el("div", "flug-raster");
    var links = el("div", "flug-links"), seite = el("div", "flug-seite");
    buehne.parentNode.insertBefore(rahmen, buehne);
    links.append(buehne); raster.append(links, seite); rahmen.append(raster);

    /* ----- Zustand: Kamera kreist um „ziel“ ----- */
    var Z = {
      ziel: new THREE.Vector3(), logA: Math.log(640), az: 0, el: 0.4,
      station: 0, flug: null, tour: false, tourZeit: 0,
      ringe: true, schilder: true, drehen: !wenig, hell: 1,
      rand: 0, randZiel: 0, geladen: 0, anzahl: 0, fehler: false,
      sichtbar: true, neu: true, eingabe: -1e9, sorten: { bgs: true, lrg: true, elg: true, qso: true }
    };
    var szene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(FOV * 180 / Math.PI, 1, 0.5, 2e5);
    var gemeinsam = { uPix: { value: 800 }, uMin: { value: 1.4 * dpr }, uMax: { value: 4.5 * dpr }, uHell: { value: 1 }, uRand: { value: 0 }, uAbstand: { value: 1 } };
    var wolken = [];                 // { sorte, punkte, n }

    function neu() { Z.neu = true; }
    function fuegeHinzu(block, nah) {
      var s = SORTEN.filter(function (x) { return x.id === block.sorte; })[0];
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(orte(block, nah), 3));
      var mat = new THREE.ShaderMaterial({
        uniforms: { uPix: gemeinsam.uPix, uMin: gemeinsam.uMin, uMax: gemeinsam.uMax, uHell: gemeinsam.uHell, uRand: gemeinsam.uRand, uAbstand: gemeinsam.uAbstand,
          uGroesse: { value: nah ? s.groesseNah : s.groesse }, uStaerke: { value: nah ? s.hellNah : s.hell }, uFarbe: { value: U.farbe("karte-" + s.id) } },
        vertexShader: PUNKT_VS, fragmentShader: PUNKT_FS,
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending
      });
      var p = new THREE.Points(geo, mat);
      p.frustumCulled = false;
      p.visible = Z.sorten[s.id];
      szene.add(p);
      wolken.push({ sorte: s.id, punkte: p, n: block.n });
      Z.anzahl += block.n;
    }

    /* Ringe gleicher Lichtlaufzeit in der Ebene des Streifens */
    var ringGruppe = new THREE.Group(), ringe = [], ringMat;
    (function () {
      var mat = ringMat = new THREE.LineBasicMaterial({ color: U.farbe("text-schwach"), transparent: true, opacity: 0.2, depthTest: false });
      var sd = Math.sin(DEC_STREIFEN * Math.PI / 180), cd = Math.cos(DEC_STREIFEN * Math.PI / 180), N = 240;
      RINGE.forEach(function (t) {
        var D = abstand(zAus(tabT, t)), pkt = new Float32Array(3 * N);
        for (var i = 0; i < N; i++) {
          var w = i / N * 2 * Math.PI;
          pkt[3 * i] = D * cd * Math.cos(w); pkt[3 * i + 1] = D * sd; pkt[3 * i + 2] = D * cd * Math.sin(w);
        }
        var g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(pkt, 3));
        var l = new THREE.LineLoop(g, mat);
        l.frustumCulled = false;
        ringGruppe.add(l);
        ringe.push({ t: t, D: D });
      });
      szene.add(ringGruppe);
    })();

    /* =====================================================================
       Nahbereich: Milchstraße, Objekte, Sonnensystem, Sterne
       ===================================================================== */
    var OBJ = window.KARTE_OBJEKTE || {};
    ["planeten", "sonden", "zonen", "objekte"].forEach(function (k) { OBJ[k] = OBJ[k] || []; });
    ["arten", "sterne", "sternArten"].forEach(function (k) { OBJ[k] = OBJ[k] || {}; });
    var NULL = new THREE.Vector3(), uniDpr = { value: dpr };
    function markenPunkte(n, dunst) {
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3 * n), 3));
      g.setAttribute("aFarbe", new THREE.BufferAttribute(new Float32Array(3 * n), 3));
      g.setAttribute("aPx", new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(n).fill(1), 1));
      g.setAttribute("aForm", new THREE.BufferAttribute(new Float32Array(n), 1));
      var p = new THREE.Points(g, new THREE.ShaderMaterial({
        uniforms: { uDpr: uniDpr, uAbstand: gemeinsam.uAbstand, uAlpha: { value: 1 }, uSkala: { value: 1 }, uDunst: { value: dunst } },
        vertexShader: MARKE_VS, fragmentShader: MARKE_FS, transparent: true, depthTest: false, depthWrite: false
      }));
      p.frustumCulled = false;
      return p;
    }
    function setzeMarke(p, i, o, farbe, px, form) {
      var a = p.geometry.attributes;
      a.position.setXYZ(i, o.x, o.y, o.z); a.aFarbe.setXYZ(i, farbe.r, farbe.g, farbe.b); a.aPx.setX(i, px); a.aForm.setX(i, form);
    }
    function linie(punkte, mat, zu) {
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(punkte, 3));
      var l = zu ? new THREE.LineLoop(g, mat) : new THREE.Line(g, mat);
      l.frustumCulled = false; l.renderOrder = 1;
      return l;
    }
    function linienMat(farbe) { return new THREE.LineBasicMaterial({ color: farbe, transparent: true, opacity: 0, depthTest: false }); }

    /* ----- Milchstraße: Umriss der Sternscheibe und Bahn der Sonne um das
       Zentrum. Das ist eine Skizze, keine Messung (steht so im Schild). ----- */
    var mwMat = linienMat(U.farbe("text-schwach")), mwGruppe = new THREE.Group();
    var mwZentrum = ort(MW_ZENTRUM.ra, MW_ZENTRUM.dec, MW_R0), mwRand = new THREE.Vector3(), mwBahn = new THREE.Vector3();
    (function () {
      var n = ort(MW_POL.ra, MW_POL.dec, 1), e1 = mwZentrum.clone().normalize(), e2 = new THREE.Vector3().crossVectors(n, e1).normalize();
      function punkt(R, w, aus) { return aus.copy(mwZentrum).addScaledVector(e1, R * Math.cos(w)).addScaledVector(e2, R * Math.sin(w)); }
      [MW_RAND, MW_R0].forEach(function (R) {
        var N = 240, pkt = new Float32Array(3 * N), v = new THREE.Vector3();
        for (var i = 0; i < N; i++) { punkt(R, i / N * 2 * Math.PI, v); pkt[3 * i] = v.x; pkt[3 * i + 1] = v.y; pkt[3 * i + 2] = v.z; }
        mwGruppe.add(linie(pkt, mwMat, true));
      });
      punkt(MW_RAND, 0.5, mwRand); punkt(MW_R0, 1.9, mwBahn);
      szene.add(mwGruppe);
    })();

    /* ----- Objekte aus karte-objekte.js: Ort aus Richtung und Entfernung
       (lj, gemessen) oder Rotverschiebung (z, gerechnet wie die Galaxien) ----- */
    var objekte = OBJ.objekte.map(function (o, i) {
      var f = o.z !== undefined ? fern(o.z) : null, D = f ? f.D : o.lj * LJ;
      return { typ: "objekt", key: "o:" + o.id, id: o.id, name: o.name, daten: o, art: OBJ.arten[o.art] || {}, D: D, t: f ? f.t : null,
        welt: ort(o.ra, o.dec, D), w: o.w || 1, alpha: 0, nr: i };
    });
    var objPunkte = markenPunkte(Math.max(1, objekte.length), 0);
    objekte.forEach(function (o) { setzeMarke(objPunkte, o.nr, o.welt, U.farbe("karte-" + (o.art.farbe || "galaxie")), o.w >= 3 ? 13 : 11, 2); });
    objPunkte.renderOrder = 3;
    szene.add(objPunkte);

    /* ----- Sonnensystem: Kepler-Bahnen aus den Bahnelementen (JPL,
       „Approximate Positions of the Planets“, gültig 1800 bis 2050),
       Ort für das heutige Datum. Einheit der Gruppe: AE. -----
         M = L − ϖ,  E − e sin E = M,  x' = a (cos E − e),  y' = a √(1−e²) sin E
       dann Drehung um ω = ϖ − Ω, I, Ω in die Ekliptik und um die Schiefe
       der Ekliptik in Äquatorkoordinaten. Kontrolle gegen JPL Horizons für
       den 23.12.2026 und den 1.6.2040: Merkur bis Mars auf 0,0001 AE genau,
       Jupiter bis Pluto auf 0,003 bis 0,023 AE (am schlechtesten Saturn). */
    var JETZT = new Date(), T_JH = (JETZT.getTime() / 86400000 + 2440587.5 - 2451545) / 36525;
    var DATUM = JETZT.getDate() + "." + (JETZT.getMonth() + 1) + "." + JETZT.getFullYear();
    var COS_E = Math.cos(EKLIPTIK), SIN_E = Math.sin(EKLIPTIK);
    function elemente(e, T) { return { a: e[0] + e[6] * T, e: e[1] + e[7] * T, I: (e[2] + e[8] * T) * RAD, L: e[3] + e[9] * T, wq: e[4] + e[10] * T, Om: e[5] + e[11] * T }; }
    function ausEkliptik(xe, ye, ze, aus) { return aus.set(xe, SIN_E * ye + COS_E * ze, -(COS_E * ye - SIN_E * ze)); }
    function bahnPunkt(k, E, aus) {
      var w = (k.wq - k.Om) * RAD, O = k.Om * RAD, xp = k.a * (Math.cos(E) - k.e), yp = k.a * Math.sqrt(1 - k.e * k.e) * Math.sin(E);
      var cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(k.I), sI = Math.sin(k.I);
      return ausEkliptik((cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
        (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp, sw * sI * xp + cw * sI * yp, aus);
    }
    function anomalie(k) {
      var M = (((k.L - k.wq) % 360 + 540) % 360 - 180) * RAD, E = M + k.e * Math.sin(M);
      for (var i = 0; i < 8; i++) E -= (E - k.e * Math.sin(E) - M) / (1 - k.e * Math.cos(E));
      return E;
    }
    var sonnenGruppe = new THREE.Group(), koerper = [], bahnMat = [], zonen = [];
    sonnenGruppe.scale.setScalar(AE);
    var sonne = { typ: "sonne", key: "k:sonne", id: "sonne", name: "Sonne", daten: OBJ.sonne || {}, ae: new THREE.Vector3(), welt: new THREE.Vector3(), w: 9 };
    OBJ.planeten.forEach(function (p) {
      var k = elemente(p.el, T_JH), N = 256, pkt = new Float32Array(3 * N), v = new THREE.Vector3(), f = U.farbe(p.farbe), m = linienMat(f);
      for (var i = 0; i < N; i++) { bahnPunkt(k, i / N * 2 * Math.PI, v); pkt[3 * i] = v.x; pkt[3 * i + 1] = v.y; pkt[3 * i + 2] = v.z; }
      sonnenGruppe.add(linie(pkt, m, true));
      bahnMat.push(m);
      var ae = bahnPunkt(k, anomalie(k), new THREE.Vector3());
      koerper.push({ typ: "planet", key: "k:" + p.id, id: p.id, name: p.name, daten: p, ae: ae, welt: ae.clone().multiplyScalar(AE), farbe: f, px: p.px, w: p.w || 5 });
    });
    OBJ.sonden.forEach(function (p) {
      var r = p.r0 + p.rate * (JETZT.getTime() - Date.parse(p.t0)) / (365.25 * 86400000), ae = ort(p.ra, p.dec, r), f = U.farbe("voyager"), m = linienMat(f);
      sonnenGruppe.add(linie(new Float32Array([0, 0, 0, ae.x, ae.y, ae.z]), m, false));
      bahnMat.push(m);
      koerper.push({ typ: "sonde", key: "k:" + p.id, id: p.id, name: p.name, daten: p, ae: ae, welt: ae.clone().multiplyScalar(AE), farbe: f, px: 5, w: 4 });
    });
    var sonnenPunkte = markenPunkte(Math.max(1, koerper.length), 0);
    koerper.forEach(function (k, i) { setzeMarke(sonnenPunkte, i, k.ae, k.farbe, k.px, 1); });
    sonnenPunkte.renderOrder = 5;
    sonnenGruppe.add(sonnenPunkte);
    OBJ.zonen.forEach(function (zn, nr) {
      var N = 200, pkt = new Float32Array(3 * N), v = new THREE.Vector3(), m = linienMat(U.farbe("text-schwach"));
      for (var i = 0; i < N; i++) { var w = i / N * 2 * Math.PI; ausEkliptik(zn.r * Math.cos(w), zn.r * Math.sin(w), 0, v); pkt[3 * i] = v.x; pkt[3 * i + 1] = v.y; pkt[3 * i + 2] = v.z; }
      sonnenGruppe.add(linie(pkt, m, true));
      var wo = (zn.winkel === undefined ? 40 + 35 * nr : zn.winkel) * RAD;
      zonen.push({ name: zn.name, r: zn.r, mat: m, alpha: 0, welt: ausEkliptik(zn.r * Math.cos(wo), zn.r * Math.sin(wo), 0, new THREE.Vector3()).multiplyScalar(AE) });
    });
    szene.add(sonnenGruppe);
    var erde = koerper.filter(function (k) { return k.id === "erde"; })[0] || null;

    /* ----- Sterne (Einheit der Gruppe: pc). Die Sonne ist ein Stern wie die
       anderen (M = 4,83) und steht schon da, bevor der Katalog geladen ist. ----- */
    var sternUni = { uDpr: uniDpr, uAlpha: { value: 1 }, uRef: { value: 10 * PC }, uSkala: { value: 1 }, uNah: { value: 0 }, uAbstand: { value: 1 } };
    var sternMat = new THREE.ShaderMaterial({ uniforms: sternUni, vertexShader: STERN_VS, fragmentShader: MARKE_FS,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
    var sternGruppe = new THREE.Group(), ST = null;
    sternGruppe.scale.setScalar(PC);
    function sternFarbe(klasse) {
      var k = { L: "m", T: "m", Y: "m", D: "a", "": "f" }[klasse] || klasse.toLowerCase();
      return U.farbe("karte-stern-" + k);
    }
    function sternPunkte(n) {
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3 * n), 3));
      g.setAttribute("aFarbe", new THREE.BufferAttribute(new Float32Array(3 * n), 3));
      g.setAttribute("aM", new THREE.BufferAttribute(new Float32Array(n), 1));
      var p = new THREE.Points(g, sternMat);
      p.frustumCulled = false; p.renderOrder = 2;
      return p;
    }
    (function () {
      var p = sternPunkte(1), f = sternFarbe("G");
      p.geometry.attributes.aFarbe.setXYZ(0, f.r, f.g, f.b); p.geometry.attributes.aM.setX(0, 4.83);
      sternGruppe.add(p);
    })();
    szene.add(sternGruppe);
    var KATALOGNAME = /^(HD|HIP|HR|GJ|Gl|Gliese|LHS|LP|LTT|NLTT|BD|CD|CPD|TYC|2MASS|2MASSI?|WISE\w*|SDSS|UCAC\d?|Gaia|LSPM|SCR|DENIS\S*|ULAS|PM|TIC|TOI|GSC|UGPS|CWISE\w*|EGGR|WD|PSO|APMPM|SIPS|LEHPM|VVV|CFBDS\w*|SIMP|G|L|LSR|NSV|WT|GAT|SSSPM|EPIC|ASAS|RX|1RXS|IRAS|CCDM|ADS|WDS|SAO)[ +\-]?J?\d/;
    function baueSterne(daten) {
      var s = daten.s, n = s.length, P = sternPunkte(n), at = P.geometry.attributes, pos = at.position.array, fa = at.aFarbe.array;
      ST = { n: n, s: s, bilder: daten.bilder, pos: pos, M: at.aM.array, nennbar: [], ziele: {} };
      var cache = {}, rad = RAD;
      for (var i = 0; i < n; i++) {
        var e = s[i], d = e[2], a = e[0] * rad, dk = e[1] * rad, cd = Math.cos(dk), k = spektrum(e[4]).klasse, f = cache[k] || (cache[k] = sternFarbe(k));
        pos[3 * i] = d * cd * Math.cos(a); pos[3 * i + 1] = d * Math.sin(dk); pos[3 * i + 2] = -d * cd * Math.sin(a);
        fa[3 * i] = f.r; fa[3 * i + 1] = f.g; fa[3 * i + 2] = f.b;
        ST.M[i] = e[3] === null ? 14 : e[3] - 5 * Math.log10(d / 10);
        if (e[5] && (OBJ.sterne[e[5]] || !KATALOGNAME.test(e[5]))) ST.nennbar.push(i);
      }
      sternGruppe.add(P);
    }
    function sternZiel(i) {
      var z = ST.ziele[i], p = ST.pos;
      if (!z) z = ST.ziele[i] = { typ: "stern", key: "s:" + i, nr: i, name: ST.s[i][5] || "Stern ohne Namen", daten: ST.s[i],
        welt: new THREE.Vector3(p[3 * i] * PC, p[3 * i + 1] * PC, p[3 * i + 2] * PC), w: 1 };
      return z;
    }
    function galaxieZiel(wi, i) {
      var p = wolken[wi].punkte.geometry.attributes.position.array, v = new THREE.Vector3(p[3 * i], p[3 * i + 1], p[3 * i + 2]);
      return { typ: "galaxie", key: "g:" + wi + ":" + i, name: "Galaxie aus dem DESI-Katalog", sorte: wolken[wi].sorte, welt: v, w: 1 };
    }

    /* ----- Im Bild: Anzeige, Schilder, Maßstab, Hinweis, Vollbild ----- */
    var schildHuelle = el("div", "uni-schilder karte-schilder");
    var schilder = new U.Beschriftungen(schildHuelle);
    var sStruktur = SCHILDER.map(function (s) {
      var x = schilder.neu(s.text);
      x.welt.copy(ort(s.ra, s.dec, abstand(s.z)));
      return x;
    });
    var sRinge = ringe.map(function (r) {
      var x = schilder.neu(zeitText(r.t), "ohne-punkt karte-ring");
      x.welt.copy(ort(RING_RA, DEC_STREIFEN, r.D));
      return x;
    });
    var oben = el("div", "flug-oben"), hud = el("div", "flug-hud");
    var hudKopf = el("p", "flug-hud-kopf", "Echte Messdaten · DESI"), hudTitel = el("p", "flug-hud-titel"), hudZeile = el("p", "flug-hud-zeile");
    hud.append(hudKopf, hudTitel, hudZeile); oben.append(hud);
    var meldung = el("p", "flug-meldung", "Galaxien werden geladen …");
    var mass = el("div", "karte-mass"), massBalken = el("i"), massText = el("span");
    mass.append(massBalken, massText);
    var hinweis = el("p", "karte-hinweis", "Ziehen: drehen · Mausrad: zoomen · Umschalt + Ziehen: verschieben");
    var ecken = el("div", "flug-ecken"), vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = VOLLBILD_ICON;
    ecken.append(vollEcke);
    var zoomKn = el("div", "karte-zoom");
    function zoomKnopf(text, titel, faktor) {
      var b = el("button", "spiel-ecke", text);
      b.type = "button"; b.title = titel; b.setAttribute("aria-label", titel);
      b.addEventListener("click", function () { eingabe(); zoome(faktor); });
      zoomKn.append(b);
    }
    zoomKnopf("+", "Näher heran", 1 / 1.6); zoomKnopf("−", "Weiter weg", 1.6);
    /* Infokarte zum angeklickten Objekt */
    var info = el("aside", "karte-info"), infoZu = el("button", "karte-info-zu", "×");
    var infoArt = el("p", "karte-info-art"), infoName = el("p", "karte-info-name"), infoWerte = el("dl", "flug-werte"), infoText = el("p", "karte-info-text");
    var infoKnoepfe = el("div", "karte-info-knoepfe"), infoHin = el("button", "uni-wahl-knopf", "Hinfliegen"), infoMehr = el("a", "uni-wahl-knopf");
    info.hidden = true; info.setAttribute("aria-live", "polite");
    infoZu.type = "button"; infoZu.title = "Auswahl aufheben"; infoZu.setAttribute("aria-label", "Auswahl aufheben");
    infoHin.type = "button";
    infoKnoepfe.append(infoHin, infoMehr);
    info.append(infoZu, infoArt, infoName, infoWerte, infoText, infoKnoepfe);
    infoZu.addEventListener("click", function () { waehle(null); });
    infoHin.addEventListener("click", function () { if (Z.wahl) { beendeTour(); fliegeZu(Z.wahl); } });
    buehne.append(schildHuelle, oben, meldung, mass, hinweis, zoomKn, ecken, info);

    /* ----- Tafeln rechts ----- */
    /* Jede Tafel ist einklappbar (Wunsch des Betreibers 2026-12-23: nicht
       alles auf einmal zeigen). Der Titel ist ein Knopf; ist die Tafel zu,
       blendet die Klasse uni-tafel-zu alles außer dem Titel aus (CSS). */
    function tafel(titel, offen) {
      var t = el("section", "flug-tafel"), kopf = el("button", "flug-tafel-titel uni-klapp");
      kopf.type = "button";
      kopf.append(el("span", null, titel), el("i"));
      function setze(an) { kopf.setAttribute("aria-expanded", an ? "true" : "false"); t.classList.toggle("uni-tafel-zu", !an); }
      kopf.addEventListener("click", function () { setze(t.classList.contains("uni-tafel-zu")); });
      setze(!!offen);
      t.append(kopf);
      seite.append(t);
      return t;
    }
    var tStation = tafel("Station", true);
    var stTitel = el("p", "karte-station-titel"), stText = el("p", "karte-station-text");
    var stWahl = el("div", "flug-ziele");
    var stKnoepfe = STATIONEN.map(function (s, i) {
      var b = el("button", "uni-wahl-knopf", s.knopf);
      b.type = "button";
      b.addEventListener("click", function () { beendeTour(); fliege(i); zurBuehne(); });
      stWahl.append(b);
      return b;
    });
    var bTour = el("button", "uni-wahl-knopf flug-breit", "Rundflug durch alle Stationen");
    bTour.type = "button";
    bTour.addEventListener("click", function () { if (Z.tour) beendeTour(); else starteTour(); });
    tStation.append(stTitel, stText, stWahl, bTour);

    var tSuche = tafel("Objekt suchen");
    var suchFeld = el("input", "karte-suchfeld"), suchListe = el("div", "karte-treffer");
    suchFeld.type = "search"; suchFeld.placeholder = "Sirius, Jupiter, M 31, Krebsnebel …";
    suchFeld.setAttribute("aria-label", "Stern, Planet oder Objekt suchen"); suchFeld.autocomplete = "off";
    tSuche.append(suchFeld, suchListe, el("p", "flug-notiz", "Oder klick im Bild einen Punkt an. Doppelklick fliegt hin."));
    var suchIndex = null;
    function klein(t) { return String(t).toLowerCase().replace(/[\s.·\-]/g, ""); }
    function baueSuche() {
      suchIndex = [{ k: "sonne", z: sonne, rang: 0 }];
      koerper.forEach(function (k) { suchIndex.push({ k: klein(k.name), z: k, rang: 0 }); });
      objekte.forEach(function (o) { suchIndex.push({ k: klein(o.name + "|" + (o.daten.kat || "") + "|" + (o.daten.auch || "")), z: o, rang: 1 }); });
      if (ST) ST.s.forEach(function (e, i) { if (e[5]) suchIndex.push({ k: klein(e[5]), stern: i, rang: 2 + (e[3] === null ? 20 : e[3]) / 10 }); });
    }
    function suche() {
      var q = klein(suchFeld.value), treffer = [];
      suchListe.textContent = "";
      if (q.length < 2) return;
      if (!ST) ladeSterne();
      if (!suchIndex) baueSuche();
      suchIndex.forEach(function (e) { var i = e.k.indexOf(q); if (i >= 0) treffer.push({ e: e, r: e.rang + (i === 0 || e.k.charAt(i - 1) === "|" ? 0 : 5) }); });
      treffer.sort(function (a, b) { return a.r - b.r; });
      treffer.slice(0, 8).forEach(function (t) {
        var z = t.e.z || sternZiel(t.e.stern), b = el("button", "karte-treffer-knopf");
        b.type = "button";
        b.append(el("span", null, z.name), el("small", null, artText(z)));
        b.addEventListener("click", function () { beendeTour(); waehle(z); fliegeZu(z); zurBuehne(); });
        suchListe.append(b);
      });
      if (!treffer.length) suchListe.append(el("p", "flug-notiz", ST ? "Nichts gefunden." : "Die Sterne werden noch geladen …"));
    }
    suchFeld.addEventListener("input", suche);
    suchFeld.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter" && suchListe.firstChild && suchListe.firstChild.click) suchListe.firstChild.click();
    });

    var tSorten = tafel("Was die Farben bedeuten");
    function schalter(tafelEl, text, lies, setze, punktKlasse, klein) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      var t = el("span", "uni-schalter-text");
      if (punktKlasse) t.append(el("i", "karte-punkt " + punktKlasse));
      var w = el("span", "karte-schalter-worte");
      w.append(el("span", null, text));
      if (klein) w.append(el("small", null, klein));
      t.append(w);
      b.append(t, el("span", "uni-schalter-bahn"));
      b.addEventListener("click", function () { setze(!lies()); b.setAttribute("aria-pressed", lies() ? "true" : "false"); neu(); });
      b.setAttribute("aria-pressed", lies() ? "true" : "false");
      tafelEl.append(b);
      return b;
    }
    var sortenKlein = {};
    SORTEN.forEach(function (s) {
      var b = schalter(tSorten, s.name, function () { return Z.sorten[s.id]; }, function (an) {
        Z.sorten[s.id] = an;
        wolken.forEach(function (w) { if (w.sorte === s.id) w.punkte.visible = an; });
      }, "karte-punkt-" + s.id, s.bereich);
      sortenKlein[s.id] = b.querySelector("small");
    });
    tSorten.append(el("p", "flug-notiz", "Die Farbe sagt nur, zu welcher Sorte ein Punkt gehört. Wo viele Punkte übereinanderliegen, wird das Bild weiß."));

    var tWerte = tafel("Messwerte der Bildmitte");
    var werte = el("dl", "flug-werte");
    function wert(name) {
      var w = el("div"), dd = el("dd");
      w.append(el("dt", null, name), dd);
      werte.append(w);
      return dd;
    }
    var wAbstand = wert("Abstand heute"), wZeit = wert("Licht unterwegs"), wAlter = wert("Universum damals"),
      wZ = wert("Rotverschiebung z"), wBreite = wert("Bildbreite"), wAnzahl = wert("Galaxien geladen"), wSterne = wert("Sterne geladen");
    tWerte.append(werte);

    var tDar = tafel("Darstellung");
    schalter(tDar, "Ringe: so lange war das Licht unterwegs", function () { return Z.ringe; }, function (an) { Z.ringe = an; });
    schalter(tDar, "Beschriftungen", function () { return Z.schilder; }, function (an) { Z.schilder = an; });
    schalter(tDar, "Langsam weiterdrehen", function () { return Z.drehen; }, function (an) { Z.drehen = an; Z.eingabe = -1e9; });
    var rHell = el("label", "flug-regler"), rKopf = el("span", "flug-regler-kopf"), rEin = el("input");
    rKopf.append(el("span", "flug-regler-titel", "Helligkeit der Punkte"));
    rEin.type = "range"; rEin.min = "-1"; rEin.max = "1"; rEin.step = "0.05"; rEin.value = "0";
    rEin.addEventListener("input", function () { Z.hell = Math.pow(4, +rEin.value); neu(); });
    rHell.append(rKopf, rEin);
    tDar.append(rHell);

    var tHilfe = tafel("Bedienung");
    var hilfe = el("ul", "flug-tasten karte-tasten");
    [["Drehen", "Ziehen, Pfeiltasten"], ["Zoomen", "Mausrad, + und −, zwei Finger"], ["Verschieben", "Umschalt + Ziehen, W A S D"],
      ["Auswählen", "Klick, Doppelklick fliegt hin"], ["Stationen", "1 bis 9 und 0, Bild auf/ab"], ["Rundflug", "Leertaste"], ["Vollbild", "F"]].forEach(function (z) {
      var li = el("li");
      li.append(el("b", null, z[0]), el("kbd", null, z[1]));
      hilfe.append(li);
    });
    tHilfe.append(hilfe);

    function zurBuehne() {
      if (rahmen.classList.contains("flug-voll")) return;
      var r = buehne.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) buehne.scrollIntoView({ behavior: wenig ? "auto" : "smooth", block: "start" });
    }

    /* ----- Kamera ----- */
    var breite = 1, hoehe = 1, tmp = new THREE.Vector3(), rechts = new THREE.Vector3(), hoch = new THREE.Vector3(), vor = new THREE.Vector3();
    /* näher heran geht es nur in der Nähe des Ursprungs: sonst reicht die
       Genauigkeit der Grafikkarte (Float32) nicht, und das Bild zittert */
    function aMin() { return Math.max(A_MIN, Z.ziel.length() * 3e-4); }
    function setzeKamera() {
      var a = Math.max(Math.exp(Z.logA), Z.ziel.length() * 3e-4), ce = Math.cos(Z.el);
      kamera.position.set(Z.ziel.x + a * ce * Math.sin(Z.az), Z.ziel.y + a * Math.sin(Z.el), Z.ziel.z + a * ce * Math.cos(Z.az));
      kamera.near = a * 0.002; kamera.far = a + 2e5;
      kamera.lookAt(Z.ziel);
      kamera.updateProjectionMatrix();
      kamera.updateMatrixWorld();
      rechts.setFromMatrixColumn(kamera.matrixWorld, 0);
      hoch.setFromMatrixColumn(kamera.matrixWorld, 1);
      vor.setFromMatrixColumn(kamera.matrixWorld, 2).negate();
    }
    function mpcJePx() { return 2 * Math.exp(Z.logA) * Math.tan(FOV / 2) / hoehe; }
    function eingabe() { Z.eingabe = performance.now(); Z.flug = null; if (Z.tour) beendeTour(); neu(); }
    function drehe(dAz, dEl) {
      Z.az += dAz; Z.el = Math.max(-1.553, Math.min(1.553, Z.el + dEl)); neu();
    }
    function zoome(faktor, px, py) {
      var alt = Z.logA;
      Z.logA = Math.max(Math.log(aMin()), Math.min(Math.log(A_MAX), Z.logA + Math.log(faktor)));
      /* zum Mauszeiger hin zoomen: der Punkt unter dem Zeiger bleibt stehen */
      if (px !== undefined) {
        var k = (1 - Math.exp(Z.logA - alt)) * 2 * Math.exp(alt) * Math.tan(FOV / 2) / hoehe;
        Z.ziel.addScaledVector(rechts, (px - breite / 2) * k).addScaledVector(hoch, -(py - hoehe / 2) * k);
        begrenze();
      }
      neu();
    }
    function schiebe(dx, dy) {
      var k = mpcJePx();
      Z.ziel.addScaledVector(rechts, -dx * k).addScaledVector(hoch, dy * k);
      begrenze(); neu();
    }
    function begrenze() { var l = Z.ziel.length(); if (l > 8000) Z.ziel.multiplyScalar(8000 / l); }

    /* Kamerastellung einer Station: Ziel, Abstand, Winkel */
    function stellung(s) {
      var ziel = s.ziel ? ort(s.ziel.ra, s.ziel.dec, s.ziel.d !== undefined ? s.ziel.d : abstand(s.ziel.z)) : new THREE.Vector3();
      var ra = (s.ziel ? s.ziel.ra : s.ra) * RAD, az, hoch = (s.hoehe || 0) * RAD;
      if (s.blick) { az = Math.atan2(Math.cos(s.blick.ra * RAD), -Math.sin(s.blick.ra * RAD)); hoch = s.blick.dec * RAD; }   // Kamera steht in dieser Himmelsrichtung
      else if (s.quer) az = Math.atan2(Math.sin(ra), Math.cos(ra));  // Kamera quer zur Sichtlinie von der Erde
      else az = Math.atan2(-Math.cos(ra), Math.sin(ra));            // von oben: Erde unten, Blick nach außen oben
      return { ziel: ziel, logA: Math.log(s.abstand * Math.max(1, 0.82 * hoehe / Math.max(1, breite) * 1.6)), az: az, el: hoch };
    }
    function starteFlug(ziel, logA, az, hoch, sofort) {
      if (sofort || wenig) {
        Z.ziel.copy(ziel); Z.logA = logA; Z.az = az; Z.el = hoch; Z.flug = null;
      } else {
        var dAz = az - Z.az;
        dAz -= Math.round(dAz / (2 * Math.PI)) * 2 * Math.PI;
        var weg = ziel.distanceTo(Z.ziel), a0 = Math.exp(Z.logA), a1 = Math.exp(logA);
        /* weite Sprünge: unterwegs so weit herauszoomen, dass man den Weg sieht */
        var bogen = Math.max(0, Math.log(Math.max(1, weg * 1.1 / Math.sqrt(a0 * a1))));
        Z.flug = { t: 0, dauer: 2.6 + 0.5 * bogen + 0.2 * Math.abs(logA - Z.logA), z0: Z.ziel.clone(), z1: ziel, l0: Z.logA, l1: logA, bogen: bogen,
          az0: Z.az, dAz: dAz, el0: Z.el, el1: hoch };
      }
      if (Math.exp(logA) < 5) ladeSterne();
      Z.eingabe = performance.now();
      neu();
    }
    function fliege(i, sofort) {
      var e = stellung(STATIONEN[i]);
      Z.station = i;
      starteFlug(e.ziel, e.logA, e.az, e.el, sofort);
      zeigeStation();
      adresse();
    }
    /* zu einem angeklickten oder gesuchten Objekt: Blickwinkel bleibt, das
       Objekt kommt in die Mitte, die Sonne bleibt möglichst mit im Bild */
    function sichtAbstand(z) {
      var D = z.welt.length();
      if (z.typ === "sonne") return 6 * AE;
      if (z.typ === "planet") return Math.max(2.2 * AE, Math.min(1.3 * D, 60 * AE));
      if (z.typ === "sonde") return 2.6 * D;
      if (z.typ === "stern") return Math.max(3 * PC, 0.5 * D);
      if (z.typ === "galaxie") return Math.min(Math.exp(Z.logA), Math.max(25, 0.2 * D));
      return Math.max(1e-5, D * (D > 3000 ? 0.25 : 0.5));
    }
    function fliegeZu(z, sofort) {
      Z.station = -1;
      starteFlug(z.welt.clone(), Math.log(sichtAbstand(z)), Z.az, Z.el, sofort);
      zeigeStation();
    }
    function zeigeStation() {
      var s = Z.station >= 0 ? STATIONEN[Z.station] : null;
      stKnoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", i === Z.station ? "true" : "false"); });
      stTitel.textContent = s ? s.titel : "Freier Flug";
      stText.textContent = s ? s.text : "";
      hudTitel.textContent = s ? s.titel : "Freier Flug";
    }
    function starteTour() {
      Z.tour = true; Z.tourZeit = 0;
      bTour.textContent = "Rundflug anhalten"; bTour.setAttribute("aria-pressed", "true");
      fliege((Z.station + 1) % STATIONEN.length);
      zurBuehne();
    }
    function beendeTour() {
      if (!Z.tour) return;
      Z.tour = false;
      bTour.textContent = "Rundflug durch alle Stationen"; bTour.setAttribute("aria-pressed", "false");
    }

    /* ----- Finden und Auswählen -----
       Alles wird in JS auf den Bildschirm gerechnet (doppelte Genauigkeit):
       vp = Projektion × Blick; aufBild() liefert Bildpunkte und Tiefe. */
    var vp = new THREE.Matrix4(), me = vp.elements, bildPkt = { x: 0, y: 0, w: 0 };
    function ladeVP() { vp.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse); me = vp.elements; }
    function aufBild(x, y, z) {
      var w = me[3] * x + me[7] * y + me[11] * z + me[15];
      if (w <= 0) return false;
      var X = (me[0] * x + me[4] * y + me[8] * z + me[12]) / w, Y = (me[1] * x + me[5] * y + me[9] * z + me[13]) / w;
      if (X < -1 || X > 1 || Y < -1 || Y > 1) return false;
      bildPkt.x = (X * 0.5 + 0.5) * breite; bildPkt.y = (-Y * 0.5 + 0.5) * hoehe; bildPkt.w = w;
      return true;
    }
    /* nächstes Objekt am Bildpunkt (px, py). Rangfolge über den Bonus:
       Planeten vor Objekten vor Sternen; Galaxien nur, wenn sonst nichts da ist. */
    function finde(px, py, alles) {
      var bestD = 1e9, typ = "", nr = -1, wi = -1, tiefe = Infinity, i, n, p;
      function test(x, y, z, r, bonus) {
        if (!aufBild(x, y, z) || bildPkt.w > tiefe) return false;
        var d = Math.hypot(bildPkt.x - px, bildPkt.y - py);
        if (d > r || d - bonus >= bestD) return false;
        bestD = d - bonus;
        return true;
      }
      if (sonnenPunkte.visible) for (i = 0; i < koerper.length; i++) { p = koerper[i].welt; if (test(p.x, p.y, p.z, 14, 40)) { typ = "k"; nr = i; } }
      if (sternGruppe.visible && test(0, 0, 0, 13, 36)) typ = "sonne";
      for (i = 0; i < objekte.length; i++) {
        if (objekte[i].alpha < 0.4) continue;
        p = objekte[i].welt;
        if (test(p.x, p.y, p.z, 13, 24)) { typ = "o"; nr = i; }
      }
      if (ST && sternGruppe.visible) {
        p = ST.pos;
        for (i = 0, n = ST.n; i < n; i++) if (test(p[3 * i] * PC, p[3 * i + 1] * PC, p[3 * i + 2] * PC, 10, 10 - 0.35 * Math.min(14, ST.M[i]))) { typ = "s"; nr = i; }
      }
      if (alles && typ === "" && gemeinsam.uHell.value > 0.05) {
        tiefe = 8 * Math.exp(Z.logA);             // was im Dunst liegt, zählt nicht
        for (var k = 0; k < wolken.length; k++) {
          if (!wolken[k].punkte.visible) continue;
          p = wolken[k].punkte.geometry.attributes.position.array;
          for (i = 0, n = wolken[k].n; i < n; i++) if (test(p[3 * i], p[3 * i + 1], p[3 * i + 2], 8, 0)) { typ = "g"; nr = i; wi = k; }
        }
      }
      return typ === "k" ? koerper[nr] : typ === "sonne" ? sonne : typ === "o" ? objekte[nr] : typ === "s" ? sternZiel(nr) : typ === "g" ? galaxieZiel(wi, nr) : null;
    }
    function artText(z) {
      if (z.typ === "sonne") return "Stern";
      if (z.typ === "planet") return z.daten.art || "Planet";
      if (z.typ === "sonde") return "Raumsonde";
      if (z.typ === "objekt") return z.art.name || "Objekt";
      if (z.typ === "stern") { var sp = spektrum(z.daten[4]); return (sp.art || "Stern") + (z.daten[6] >= 0 ? " · " + ST.bilder[z.daten[6]] : ""); }
      return SORTEN.filter(function (x) { return x.id === z.sorte; })[0].name;
    }
    function waehle(z) { Z.wahl = z; zeigeInfo(); adresse(); neu(); }
    function zeile(name, wert) { var w = el("div"); w.append(el("dt", null, name), el("dd", null, wert)); infoWerte.append(w); }
    function kmText(mio) { return mio >= 1000 ? rund(mio / 1000) + " Mrd. km" : rund(mio) + " Mio. km"; }
    function leuchtText(L) { return L >= 1.5 ? rund(L) + "-mal Sonne" : L > 0.67 ? "wie die Sonne" : "1/" + rund(1 / L) + " der Sonne"; }
    function aufbruch(lj) {                       // wann das Licht losging, das heute ankommt
      if (lj < 150) return "vor " + rund(lj) + " Jahren";
      var stufe = lj < 1000 ? 10 : 100, jahr = Math.round((JETZT.getFullYear() - lj) / stufe) * stufe;
      return jahr > 0 ? "um das Jahr " + jahr : jahr === 0 ? "um die Zeitenwende" : "um " + tausender(-jahr) + " v. Chr.";
    }
    function zeigeInfo() {
      var z = Z.wahl;
      info.hidden = !z;
      if (!z) return;
      var D = z.welt.length(), d = z.daten, text = "", mehr = null, art = artText(z);
      infoWerte.textContent = "";
      if (z.typ === "stern") {
        var sp = spektrum(d[4]), sa = OBJ.sternArten[sp.art] || {};
        zeile("Entfernung", streckeText(D));
        zeile("Licht von heute brach auf", aufbruch(d[2] * 3.2616));
        if (d[3] !== null) {
          zeile("Helligkeit am Himmel", zahl(d[3], 1) + " mag, " + (d[3] <= 6 ? "bloßes Auge" : d[3] <= 9.5 ? "Fernglas" : "Teleskop"));
          zeile("Leuchtkraft (sichtbares Licht)", leuchtText(Math.pow(10, 0.4 * (4.83 - ST.M[z.nr]))));
        }
        if (d[4]) zeile("Spektralklasse", d[4]);
        if (sp.T) zeile("Temperatur der Oberfläche", "etwa " + tausender(Math.round(sp.T / 100) * 100) + " K");
        if (d[7]) zeile("Katalog", "HIP " + d[7]);
        text = OBJ.sterne[d[5]] || sa.text || "";
        mehr = sa.mehr || ["sternlicht", "Mehr dazu: Sternlicht"];
      } else if (z.typ === "galaxie") {
        var zz = zAus(tabD, D), t = laufzeit(zz), ra = (Math.atan2(-z.welt.z, z.welt.x) / RAD + 360) % 360, dec = Math.asin(z.welt.y / D) / RAD;
        zeile("Abstand heute", streckeText(D));
        zeile("Licht unterwegs", zeitText(t));
        zeile("Universum damals", zeitText(ALTER - t) + " alt");
        zeile("Rotverschiebung z", zahl(zz, zz < 0.1 ? 4 : 3));
        zeile("Richtung am Himmel", "α " + zahl(ra, 2) + "°, δ " + (dec >= 0 ? "+" : "−") + zahl(Math.abs(dec), 2) + "°");
        art += " · DESI";
        text = "Diese Galaxie hat keinen Eigennamen. Im Katalog steht sie mit ihrer Richtung am Himmel und ihrer Rotverschiebung. Daraus ist ihr Platz in dieser Karte berechnet.";
        mehr = ["entfernungen", "Mehr dazu: Entfernungen im All"];
      } else if (z.typ === "objekt") {
        zeile(z.t !== null ? "Abstand heute" : "Entfernung", streckeText(D));
        zeile("Licht unterwegs", zeitText(z.t !== null ? z.t : lichtzeit(D)));
        if (z.t !== null) { zeile("Rotverschiebung z", zahl(d.z, d.z < 0.1 ? 3 : 2)); zeile("Universum damals", zeitText(ALTER - z.t) + " alt"); }
        if (d.bild) zeile("Sternbild", d.bild);
        (d.werte || []).forEach(function (w) { zeile(w[0], w[1]); });
        if (d.kat) art += " · " + d.kat;
        text = (d.text ? d.text + " " : "") + (z.art.text || "");
        mehr = d.mehr || z.art.mehr || null;
      } else {
        var r = z.ae.length(), dE = erde ? z.ae.distanceTo(erde.ae) : 0;
        if (z.typ !== "sonne") zeile("Abstand zur Sonne", zahl(r, r < 10 ? 2 : 1) + " AE");
        if (erde && z !== erde) {
          zeile("Abstand zur Erde", zahl(dE, dE < 10 ? 2 : 1) + " AE = " + kmText(dE * 149.6));
          zeile(z.typ === "sonde" ? "Funksignal bis zur Erde" : "Licht bis zur Erde", zeitText(dE * AE / LJ / 1e9));
        }
        (d.werte || []).forEach(function (w) { zeile(w[0], w[1]); });
        art += " · Ort am " + DATUM;
        text = d.text || "";
        mehr = d.mehr || null;
      }
      infoArt.textContent = art;
      infoName.textContent = z.name;
      infoText.textContent = text;
      infoText.hidden = !text;
      infoMehr.hidden = !mehr;
      if (mehr) { infoMehr.href = "../astrophysik/" + mehr[0] + ".html"; infoMehr.textContent = mehr[1]; }
      info.scrollTop = 0;
    }

    /* ----- Eingaben ----- */
    var zeiger = {}, zweiAbstand = 0, zweiMitte = null;
    cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    cv.addEventListener("pointerdown", function (e) {
      zeiger[e.pointerId] = { x: e.clientX, y: e.clientY, schieben: e.shiftKey || e.button === 2 || e.button === 1, weg: 0, t0: performance.now(), taste: e.button };
      try { cv.setPointerCapture(e.pointerId); } catch (f) {}
      zweiAbstand = 0; zweiMitte = null;
      eingabe();
    });
    cv.addEventListener("pointermove", function (e) {
      var z = zeiger[e.pointerId];
      if (!z) {
        if (e.pointerType === "mouse") { Z.maus = { x: e.clientX, y: e.clientY }; Z.mausNeu = true; }
        return;
      }
      var ids = Object.keys(zeiger), dx = e.clientX - z.x, dy = e.clientY - z.y;
      z.x = e.clientX; z.y = e.clientY; z.weg += Math.abs(dx) + Math.abs(dy);
      Z.eingabe = performance.now();
      if (ids.length >= 2) {
        var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        var m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (zweiAbstand > 0 && d > 0) zoome(zweiAbstand / d);
        if (zweiMitte) schiebe(m.x - zweiMitte.x, m.y - zweiMitte.y);
        zweiAbstand = d; zweiMitte = m;
        return;
      }
      if (z.schieben) schiebe(dx, dy);
      else drehe(-dx * 0.0055, dy * 0.0055);
    });
    function stelle(e) { var r = cv.getBoundingClientRect(); setzeKamera(); ladeVP(); return finde(e.clientX - r.left, e.clientY - r.top, true); }
    function los(e) {
      var z = zeiger[e.pointerId];
      /* kurzer Druck ohne Ziehen = Klick: Objekt auswählen (oder Auswahl aufheben) */
      if (z && e.type === "pointerup" && z.weg < 6 && z.taste === 0 && performance.now() - z.t0 < 600 && Object.keys(zeiger).length === 1) waehle(stelle(e));
      delete zeiger[e.pointerId]; zweiAbstand = 0; zweiMitte = null;
    }
    cv.addEventListener("dblclick", function (e) { var z = Z.wahl || stelle(e); if (z) { beendeTour(); waehle(z); fliegeZu(z); } });
    cv.addEventListener("pointerleave", function () { Z.maus = null; if (Z.hover) { Z.hover = null; cv.style.cursor = ""; neu(); } });
    cv.addEventListener("pointerup", los);
    cv.addEventListener("pointercancel", los);
    cv.addEventListener("wheel", function (e) {
      e.preventDefault();
      var r = cv.getBoundingClientRect();
      eingabe();
      zoome(Math.exp(e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    var tasten = {};
    function tastenName(e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      return { w: "vor", s: "zurueck", a: "links", d: "rechts", ArrowLeft: "dl", ArrowRight: "dr", ArrowUp: "du", ArrowDown: "dd" }[k];
    }
    buehne.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var n = tastenName(e), k = e.key;
      if (n) { tasten[n] = true; eingabe(); }
      else if (k === "+" || k === "=") { eingabe(); zoome(1 / 1.4); }
      else if (k === "-") { eingabe(); zoome(1.4); }
      else if (k.length === 1 && k >= "1" && k <= "9" && +k <= STATIONEN.length) { beendeTour(); fliege(+k - 1); }
      else if (k === "0" && STATIONEN.length >= 10) { beendeTour(); fliege(9); }
      else if (k === "PageDown" || k === "PageUp") { beendeTour(); fliege((Math.max(0, Z.station) + (k === "PageDown" ? 1 : STATIONEN.length - 1)) % STATIONEN.length); }
      else if (k === " ") { if (!e.repeat) bTour.click(); }
      else if (k === "f" || k === "F") vollbild();
      else if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
      else if (k === "Escape" && Z.wahl) waehle(null);
      else return;
      e.preventDefault();
    });
    buehne.addEventListener("keyup", function (e) { var n = tastenName(e); if (n) tasten[n] = false; });
    buehne.addEventListener("blur", function () { tasten = {}; });
    function tastenSchritt(dt) {
      var t = tasten, bewegt = false, a = Math.exp(Z.logA);
      if (t.dl || t.dr) { drehe(((t.dl ? 1 : 0) - (t.dr ? 1 : 0)) * dt * 1.1, 0); bewegt = true; }
      if (t.du || t.dd) { drehe(0, ((t.du ? 1 : 0) - (t.dd ? 1 : 0)) * dt * 0.9); bewegt = true; }
      var v = (t.vor ? 1 : 0) - (t.zurueck ? 1 : 0), q = (t.rechts ? 1 : 0) - (t.links ? 1 : 0);
      if (v || q) {
        /* in der Bildebene der Karte fliegen: vorwärts = Blickrichtung ohne Höhenanteil (von oben: Bild-oben) */
        tmp.copy(Math.abs(Z.el) > 1.2 ? hoch : vor); tmp.y = 0;
        if (tmp.lengthSq() > 1e-6) Z.ziel.addScaledVector(tmp.normalize(), v * a * dt * 0.9);
        Z.ziel.addScaledVector(rechts, q * a * dt * 0.9);
        begrenze(); bewegt = true;
      }
      if (bewegt) { Z.eingabe = performance.now(); neu(); }
    }

    /* ----- Vollbild: der ganze Rahmen (wie beim Flug) ----- */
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

    /* ----- Adresse: #<station>, dazu &sofort ----- */
    function adresse() {
      if (!history.replaceState) return;
      if (Z.station >= 0) history.replaceState(null, "", "#" + STATIONEN[Z.station].id);
      else if (Z.wahl && Z.wahl.id) history.replaceState(null, "", "#" + Z.wahl.id);
    }
    var startZiel = null;            // Adresse #<id eines Planeten oder Objekts>: gleich dorthin
    function stationAusAdresse() {
      var teile = (location.hash || "").slice(1).split("&"), nr = -1, ersatz = 0;
      STATIONEN.forEach(function (s, i) { if (s.id === teile[0]) nr = i; if (s.id === START_STATION) ersatz = i; });
      if (nr < 0) { startZiel = [sonne].concat(koerper, objekte).filter(function (z) { return z.id === teile[0]; })[0] || null; nr = ersatz; }
      /* &sofort: ohne Einblenden und ohne Eigendrehung (Tests, Titelbild) */
      if (teile.indexOf("sofort") >= 0) { Z.sofort = true; Z.drehen = false; }
      return nr;
    }

    /* ----- Größe ----- */
    function groesseAnpassen() {
      breite = Math.max(1, buehne.clientWidth); hoehe = Math.max(1, buehne.clientHeight);
      renderer.setSize(breite, hoehe);
      kamera.aspect = breite / hoehe;
      gemeinsam.uPix.value = hoehe * dpr / (2 * Math.tan(FOV / 2));
      neu();
    }
    groesseAnpassen();
    if (window.ResizeObserver) new ResizeObserver(groesseAnpassen).observe(buehne);
    else window.addEventListener("resize", groesseAnpassen);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { Z.sichtbar = e[0].isIntersecting; neu(); }).observe(buehne);

    /* ----- Anzeige ----- */
    var MASS_STUFEN = [1, 2, 5];
    function zeigeWerte() {
      var D = Z.ziel.length(), a = Math.exp(Z.logA), z = zAus(tabD, D), t = lichtzeit(D);
      var nah = D < 0.02 * a;                      // die Bildmitte liegt praktisch bei dir
      wAbstand.textContent = nah ? "du bist die Bildmitte" : streckeText(D);
      wZeit.textContent = nah ? "–" : zeitText(t);
      wAlter.textContent = nah || t < 0.005 ? "13,8 Mrd. Jahre alt" : zeitText(ALTER - t) + " alt";
      wZ.textContent = D < 4 ? "–" : z < 0.1 ? zahl(z, 3) : zahl(z, 2);   // so nah überwiegt die Eigenbewegung
      var k = mpcJePx();
      wBreite.textContent = streckeText(k * breite);
      wAnzahl.textContent = Z.fehler ? "Laden gescheitert" : tausender(Z.anzahl) + (Z.geladen < 2 ? " …" : "");
      wSterne.textContent = ST ? tausender(ST.n) : sterneLaden ? "…" : "noch nicht";
      hudKopf.textContent = a < 3000 * AE ? "Sonnensystem · Stand " + DATUM
        : a < 0.05 ? (ST ? "Echte Messdaten · " + tausender(ST.n) + " Sterne" : "Sterne werden geladen …")
        : a < 3 ? "Milchstraße und Nachbarn"
        : "Echte Messdaten · DESI" + (Z.anzahl ? " · " + tausender(Z.anzahl) + " Galaxien" : "");
      hudZeile.textContent = nah ? "Bildmitte: " + (a > 0.25 ? "Milchstraße" : "Sonne") : "Bildmitte: " + streckeText(D) + " entfernt\nLicht von dort: " + zeitText(t) + " unterwegs";
      /* Maßstab: runde Länge, die etwa 130 px breit ist (in Lichtjahren, ganz nah in AE) */
      var inAE = 130 * k / LJ < 0.5, einheit = inAE ? AE : LJ, ziel = 130 * k / einheit;
      var p = Math.pow(10, Math.floor(Math.log10(ziel))), l = p;
      MASS_STUFEN.forEach(function (s) { if (s * p <= ziel) l = s * p; });
      massBalken.style.width = (l * einheit / k).toFixed(1) + "px";
      massText.textContent = inAE ? rund(l) + " AE" : l >= 1e9 ? rund(l / 1e9) + " Mrd. Lichtjahre" : l >= 1e6 ? rund(l / 1e6) + " Mio. Lichtjahre" : mitEinheit(l, "Lichtjahr", "Lichtjahre");
    }

    /* ----- Ebenen ein- und ausblenden, je nach Bildabstand a (Mpc) ----- */
    function zeigeEbenen() {
      var a = Math.exp(Z.logA), gross = Math.max(breite, hoehe);
      /* Galaxien von DESI: unter 1,5 Mpc verschwinden sie */
      var fernA = U.glatt(0.15, 1.5, a);
      gemeinsam.uHell.value = Z.hell * fernA;
      wolken.forEach(function (w) { w.punkte.visible = Z.sorten[w.sorte] && fernA > 0.01; });
      ringGruppe.visible = Z.ringe && a > 20;
      mwMat.opacity = 0.34 * U.band(a, 0.0015, 0.006, 0.4, 1.5);
      mwGruppe.visible = mwMat.opacity > 0.01;
      /* Sterne: ab einigen tausend Lichtjahren schrumpfen sie zu einem Fleck */
      var sa = (1 - 0.6 * U.glatt(0.004, 0.03, a)) * (1 - U.glatt(0.1, 0.4, a));
      /* in weiten Ansichten stehen Tausende Sterne auf einem Fleck: dort
         „kürzer belichten“ (5 Größenklassen), sonst brennt die Mitte aus */
      var dicht = U.glatt(6e-5, 6e-4, a);
      sternUni.uRef.value = Math.max(a, 10 * PC) / (1 + 9 * dicht);
      sternUni.uAbstand.value = a;
      sternUni.uNah.value = U.band(a, 0.05 * PC, 1 * PC, 15 * PC, 80 * PC);
      sternUni.uAlpha.value = sa * Math.min(1.6, Z.hell) * (1 - 0.4 * U.glatt(6e-5, 6e-4, a));
      sternUni.uSkala.value = 1 - 0.45 * U.glatt(0.002, 0.03, a);
      sternGruppe.visible = sa > 0.01;
      /* Sonnensystem */
      var pa = 1 - U.glatt(700 * AE, 4000 * AE, a), aePx = mpcJePx() / AE;
      sonnenPunkte.material.uniforms.uAlpha.value = pa;
      sonnenPunkte.visible = pa > 0.01;
      bahnMat.forEach(function (m) { m.opacity = 0.5 * pa; m.visible = pa > 0.01; });
      zonen.forEach(function (zn) {
        zn.alpha = U.band(zn.r / aePx, 25, 60, 1.2 * gross, 2.5 * gross);
        zn.mat.opacity = 0.3 * zn.alpha; zn.mat.visible = zn.alpha > 0.01;
      });
      sonnenGruppe.visible = a < 20 * PC;
      /* Objekte: nicht, wenn sie weit hinter der Bildmitte liegen, und nicht,
         wenn das Bild so weit ist, dass sie am Ursprung kleben würden */
      var at = objPunkte.geometry.attributes.aAlpha;
      objekte.forEach(function (o) {
        var dk = kamera.position.distanceTo(o.welt), reich = o.w >= 3 ? 30 : o.w === 2 ? 14 : 6;
        o.alpha = (1 - U.glatt(5 * a, 10 * a, dk)) * (1 - U.glatt(reich * o.D, 2 * reich * o.D, a));
        at.array[o.nr] = o.alpha;
      });
      at.needsUpdate = true;
    }

    /* ----- Etiketten: wenige Schilder aus einem Vorrat, die wichtigsten
       zuerst, keines über einem anderen ----- */
    var etiketten = {}, frei = [], kandidaten = [];
    function kandidat(key, text, welt, prio, klasse, fest) {
      if (!fest && ((Z.wahl && Z.wahl.key === key) || (Z.hover && Z.hover.key === key))) return;
      kandidaten.push({ key: key, text: text, welt: welt, prio: prio + (etiketten[key] ? 0.6 : 0), klasse: klasse || "", fest: !!fest });
    }
    function zeigeEtiketten() {
      var belegt = [], genutzt = {}, anzahl = 0, i, j, k, s, frei_;
      kandidaten.sort(function (p, q) { return q.prio - p.prio; });
      for (i = 0; i < kandidaten.length; i++) {
        k = kandidaten[i];
        if (genutzt[k.key] || !aufBild(k.welt.x, k.welt.y, k.welt.z)) continue;
        var x = bildPkt.x, y = bildPkt.y, w = 22 + k.text.length * 7.6, mitte = k.klasse.indexOf("ohne-punkt") >= 0;
        /* Text rechts vom Punkt; ist dort kein Platz, links davon. Ein Schild,
           das schon links steht, bleibt dort (sonst springt es hin und her). */
        var fix = k.klasse.indexOf("links") >= 0 || x > breite - 200, links = fix || !!(etiketten[k.key] && etiketten[k.key].immerLinks && !mitte), x0;
        for (var versuch = 0; versuch < 2; versuch++) {
          x0 = mitte ? x - w / 2 : links ? x - w : x - 6;
          for (j = 0, frei_ = true; frei_ && j < belegt.length; j++) if (x0 < belegt[j][0] + belegt[j][2] && x0 + w > belegt[j][0] && Math.abs(y - belegt[j][1]) < 18) frei_ = false;
          if (frei_ || k.fest || fix || mitte) break;
          if (versuch === 0) links = !links;
        }
        if (!k.fest) {
          if (anzahl >= 26 || !frei_) continue;
        }
        belegt.push([x0, y, w]); anzahl++;
        s = etiketten[k.key];
        if (!s) { s = etiketten[k.key] = frei.pop() || schilder.neu("", ""); }
        if (s.klasse !== k.klasse) {
          s.el.className = "uni-schild" + (k.klasse ? " " + k.klasse : ""); s.klasse = k.klasse;
          s.links = false; s.mitte = mitte;
        }
        s.immerLinks = links && !mitte;
        if (s.text !== k.text) { s.el.lastChild.textContent = k.text; s.text = k.text; }
        s.welt.copy(k.welt); s.alpha = 1; genutzt[k.key] = true;
      }
      for (var key in etiketten) if (!genutzt[key]) { etiketten[key].alpha = 0; frei.push(etiketten[key]); delete etiketten[key]; }
      kandidaten.length = 0;
    }
    /* Sterne mit Namen: die 40, die von der Kamera aus am hellsten wären;
       was innerhalb des betrachteten Raums liegt, hat Vorrang */
    var sternM = null, sternStufen = new Uint16Array(200);
    function sternEtiketten(a) {
      var p = ST.pos, liste = ST.nennbar, n = liste.length, ref = Math.max(a, 10 * PC), j, i, m, x, y, z, summe = 0, grenze = 99;
      if (!sternM || sternM.length < n) sternM = new Float32Array(n);
      sternStufen.fill(0);
      for (j = 0; j < n; j++) {
        i = liste[j]; x = p[3 * i] * PC; y = p[3 * i + 1] * PC; z = p[3 * i + 2] * PC;
        if (!aufBild(x, y, z)) { sternM[j] = 99; continue; }
        m = ST.M[i] + 5 * Math.log10(bildPkt.w / ref);
        if (Math.hypot(x - Z.ziel.x, y - Z.ziel.y, z - Z.ziel.z) < 0.9 * a) m -= 20;
        if (OBJ.sterne[ST.s[i][5]]) m -= 3;
        sternM[j] = m;
        sternStufen[Math.max(0, Math.min(199, Math.floor((m + 30) * 4)))]++;
      }
      /* im Sonnensystem sind die Sterne nur Hintergrund: dort wenige Namen */
      var hoechstens = a < 0.02 * PC ? 9 : 40;
      for (j = 0; j < 200 && summe < hoechstens; j++) { summe += sternStufen[j]; grenze = (j + 1) / 4 - 30; }
      grenze = Math.min(grenze, 9);
      for (j = 0; j < n; j++) if (sternM[j] <= grenze) kandidat("s:" + liste[j], ST.s[liste[j]][5], sternZiel(liste[j]).welt, Math.min(58, 48 - 2 * sternM[j]), "karte-nackt karte-stern");
    }
    function zeigeSchilder() {
      var a = Math.exp(Z.logA), an = Z.schilder ? 1 : 0, k = mpcJePx(), aePx = k / AE;
      SCHILDER.forEach(function (s, i) { sStruktur[i].alpha = an * U.band(a, s.von * 0.7, s.von, s.bis, s.bis * 1.4) * (Z.rand > s.z * 4400 ? 1 : 0); });
      /* Ring-Schilder: nur Ringe, die im Bild weder winzig noch riesig sind
         und genug Abstand zum vorigen beschrifteten haben */
      var letzter = -1e9;
      ringe.forEach(function (r, i) {
        var px = r.D / k, zeigen = Z.ringe && Z.schilder && px > 70 && px < 2.2 * Math.max(breite, hoehe) && px - letzter > 115 && Z.rand > r.D;
        if (zeigen) letzter = px;
        sRinge[i].alpha = zeigen ? 1 : 0;
      });
      /* du bist hier: je nach Maßstab die Milchstraße, die Sonne oder die Erde */
      var duOrt = a <= 500 * AE && erde ? erde.welt : NULL, duText = a > 0.25 ? "Milchstraße (du)" : duOrt === NULL ? "Sonne (du)" : "Erde (du)";
      if (!(Z.wahl && Z.wahl.welt.distanceTo(duOrt) < 1e-14)) kandidat("du", duText, duOrt, 100, "hier links", true);
      if (Z.wahl) kandidat("wahl", Z.wahl.name, Z.wahl.welt, 200, "karte-wahl", true);
      if (Z.hover && !(Z.wahl && Z.wahl.key === Z.hover.key)) kandidat("hover", Z.hover.name, Z.hover.welt, 190, "karte-hover", true);
      if (an) {
        if (duOrt !== NULL) kandidat("k:sonne", "Sonne", NULL, 90);
        if (sonnenPunkte.visible) koerper.forEach(function (p) { if (p.welt !== duOrt && p.ae.length() / aePx > 16) kandidat(p.key, p.name, p.welt, 60 + p.w, "karte-nackt"); });
        zonen.forEach(function (zn, nr) { if (zn.alpha > 0.5) kandidat("zone" + nr, zn.name, zn.welt, 40, "ohne-punkt karte-ring"); });
        if (mwMat.opacity > 0.15) {
          kandidat("mw-rand", "Rand der Sternscheibe (Umriss)", mwRand, 38, "ohne-punkt karte-ring");
          kandidat("mw-bahn", "Bahn der Sonne ums Zentrum", mwBahn, 22, "ohne-punkt karte-ring");
        }
        objekte.forEach(function (o) { if (o.alpha > 0.5) kandidat(o.key, o.name, o.welt, 30 + 8 * o.w - 2 * Math.log10(Math.max(1, kamera.position.distanceTo(o.welt) / a)), "karte-nackt"); });
        if (ST && sternGruppe.visible && a < 0.02) sternEtiketten(a);
      }
      zeigeEtiketten();
      schilder.aktualisiere(kamera, breite, hoehe);
    }

    /* ----- Bildschleife: gezeichnet wird nur, wenn sich etwas ändert ----- */
    var tAlt = performance.now(), zaehler = 0;
    function bild(jetzt) {
      requestAnimationFrame(bild);
      var dt = Math.min(0.05, (jetzt - tAlt) / 1000);
      tAlt = jetzt;
      if (!Z.sichtbar || document.hidden) return;
      tastenSchritt(dt);
      if (Z.flug) {
        var f = Z.flug;
        f.t = Math.min(1, f.t + dt / f.dauer);
        var u = weich(f.t);
        /* hineinzoomen: früh schwenken (solange das Bild noch weit ist), herauszoomen: spät */
        Z.ziel.lerpVectors(f.z0, f.z1, f.l1 < f.l0 - 2 ? weich(f.t / 0.6) : f.l1 > f.l0 + 2 ? weich((f.t - 0.4) / 0.6) : u);
        Z.logA = f.l0 + (f.l1 - f.l0) * u + f.bogen * Math.sin(Math.PI * u);
        Z.az = f.az0 + f.dAz * u; Z.el = f.el0 + (f.el1 - f.el0) * u;
        if (f.t >= 1) Z.flug = null;
        Z.neu = true;
      } else if (Z.tour) {
        Z.tourZeit += dt;
        if (Z.tourZeit > 11) { Z.tourZeit = 0; fliege((Z.station + 1) % STATIONEN.length); }
      }
      if (Z.rand < Z.randZiel) {
        /* Einblenden: die Front läuft gleichmäßig im Logarithmus nach außen */
        Z.rand = wenig || Z.sofort ? Z.randZiel : Math.min(Z.randZiel, Math.max(Z.rand, 8) * Math.exp(dt * 2.4));
        Z.neu = true;
      }
      if (!sterneLaden && Math.exp(Z.logA) < 5) ladeSterne();
      if (Z.mausNeu && Z.maus && !Z.flug) {
        Z.mausNeu = false;
        var re = cv.getBoundingClientRect(), h = finde(Z.maus.x - re.left, Z.maus.y - re.top, false);
        if ((h && h.key) !== (Z.hover && Z.hover.key)) { Z.hover = h; cv.style.cursor = h ? "pointer" : ""; Z.neu = true; }
      }
      var steht = Object.keys(zeiger).length === 0 && !Z.flug;
      if (Z.drehen && !wenig && steht && jetzt - Z.eingabe > 5000 && Z.geladen > 0) { Z.az += dt * 0.022; Z.neu = true; }
      if (!Z.neu) return;
      Z.neu = false;
      setzeKamera();
      ladeVP();
      gemeinsam.uRand.value = Z.rand >= 7.4e4 ? 1e9 : Z.rand;
      gemeinsam.uAbstand.value = Math.exp(Z.logA);
      zeigeEbenen();
      ringMat.opacity = 0.2 * Math.max(0.12, Math.min(1, (Math.abs(Z.el) - 0.12) / 0.3));   // von der Kante gesehen stören die Ringe
      renderer.render(szene, kamera);
      zeigeSchilder();
      if (zaehler++ % 6 === 0 || !Z.flug) zeigeWerte();
    }

    /* ----- Daten nachladen: erst die nahe Umgebung, dann der Streifen ----- */
    var sterneLaden = 0;             // 0 noch nicht, 1 läuft, 2 da
    function ladeSterne() {
      if (sterneLaden) return;
      sterneLaden = 1;
      ladeSkript("karte-daten-sterne.js", function () {
        baueSterne(window.KARTE_DATEN.sterne);
        sterneLaden = 2; suchIndex = null;
        if (suchFeld.value) suche();
        neu();
      }, "Die Sterndaten ließen sich nicht laden. Lade die Seite bitte neu.");
    }
    function ladeSkript(name, fertig, fehlerText) {
      var s = document.createElement("script");
      s.src = (EIGENES_SKRIPT || "../../js/universum/karte.js").replace(/karte\.js(\?.*)?$/, name);
      s.onload = function () { setTimeout(fertig, 30); };       // erst zeichnen lassen, dann auspacken
      s.onerror = function () {
        Z.fehler = !fehlerText; meldung.hidden = false;
        meldung.textContent = fehlerText || "Die Galaxiendaten ließen sich nicht laden. Lade die Seite bitte neu.";
        neu();
      };
      document.head.appendChild(s);
    }
    function zeigeAnzahl() {
      SORTEN.forEach(function (s) {
        var n = 0;
        wolken.forEach(function (w) { if (w.sorte === s.id) n += w.n; });
        if (n) sortenKlein[s.id].textContent = s.bereich + " · " + tausender(n) + " Punkte";
      });
    }
    ladeSkript("karte-daten-nah.js", function () {
      window.KARTE_DATEN.nah.forEach(function (b) { fuegeHinzu(b, true); b.b64 = null; });
      Z.geladen = 1; Z.randZiel = 320; meldung.hidden = true;
      zeigeAnzahl(); neu();
      ladeSkript("karte-daten-fern.js", function () {
        window.KARTE_DATEN.fern.forEach(function (b) { fuegeHinzu(b, false); b.b64 = null; });
        Z.geladen = 2; Z.randZiel = 7.5e4;
        zeigeAnzahl(); neu();
        ladeSterne();
      });
    });

    fliege(stationAusAdresse(), true);
    if (startZiel) { waehle(startZiel); fliegeZu(startZiel, true); adresse(); }
    requestAnimationFrame(bild);
    /* für Tests (Konsole) */
    buehne._karte = { Z: Z, fliege: fliege, wolken: wolken, kamera: kamera, neu: neu, stationen: STATIONEN,
      objekte: objekte, koerper: koerper, sonne: sonne, sterne: function () { return ST; }, sternZiel: sternZiel,
      finde: function (x, y) { setzeKamera(); ladeVP(); return finde(x, y, true); }, waehle: waehle, fliegeZu: fliegeZu,
      aufBild: function (v) { setzeKamera(); ladeVP(); return aufBild(v.x, v.y, v.z) ? { x: bildPkt.x, y: bildPkt.y } : null; } };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buehne = document.querySelector('.uni-buehne[data-universum="karte"]');
    if (buehne) start(buehne);
  });
})();
