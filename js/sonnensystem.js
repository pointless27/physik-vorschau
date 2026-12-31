

(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var JAHR_IN_SEKUNDEN = 40;                          // 1 Erdjahr dauert im Modell 40 s
  var TAGE_PRO_SEKUNDE = 365.25 / JAHR_IN_SEKUNDEN;
  var GESAMT = 600;                                   // Breite der Übersicht in SVG-Einheiten
  var J2000 = Date.UTC(2000, 0, 1, 12);               // Bezugszeitpunkt der Bahndaten
  var ZEITLUPE = 0.15;                                // Zeitfaktor beim Hineinzoomen
  var GRAD = Math.PI / 180;

  var wenigBewegung = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------------------
     DATEN
     bahn    – Bahnradius im Modell (SVG-Einheiten, nicht maßstabsgetreu)
     radius  – Radius im Modell (2026-12-24 1,5- bis 2-mal so groß wie vorher,
               damit man sieht, dass man die Planeten anklicken kann)
     L0, Lr  – mittlere Länge zu J2000 [°] und ihre Änderung [° pro Jahrhundert]
               Abstände (2026-12-29): so gewählt, dass sich nie zwei Körper
               berühren, auch nicht Erdmond und Mars oder Saturnringe und
               Jupiter. Bei Änderungen nachrechnen (_doku/sonnensystem.md).
     zoom    – Breite des Bildausschnitts beim Hineinzoomen
     treffer – Radius der unsichtbaren Klickfläche
     ----------------------------------------------------------------------- */
  var KOERPER = [
    {
      id: "sonne", name: "Sonne", art: "Stern · Zentrum des Sonnensystems",
      farben: ["#ffd27a", "#e2780f"], radius: 19, bahn: 0, zoom: 86, treffer: 23,
      kurz: "Ein ganz gewöhnlicher Stern, für uns aber die Quelle von fast allem: Licht, Wärme und die Schwerkraft, die das ganze System zusammenhält.",
      daten: [
        ["Durchmesser", "1,39 Mio. km (109 × Erde)"],
        ["Masse", "99,86 % des Sonnensystems"],
        ["Oberfläche", "ca. 5 500 °C"],
        ["Kern", "ca. 15 Mio. °C"],
        ["Rotation", "ca. 25 Tage (am Äquator)"],
        ["Licht bis zur Erde", "8 min 20 s"]
      ],
      fakten: [
        "Jede Sekunde verwandelt die Sonne rund 4 Millionen Tonnen Masse in Energie: Einsteins E = mc² im größten Maßstab.",
        "In die Sonne würden etwa 1,3 Millionen Erden hineinpassen.",
        "Die Bögen am Rand sind Protuberanzen: Gas, das von Magnetfeldern gehalten wird und oft höher steht, als die Erde breit ist. Reißt so ein Bogen ab, schleudert die Sonne Milliarden Tonnen Gas ins All.",
        // Geprüft 2026-12-30 (nachgerechnet in Python): Schätzungen für die Diffusionszeit der Strahlung reichen von ~10 000 bis ~170 000 Jahren.
        "Das Sonnenlicht, das du siehst, ist an der Oberfläche gut 8 Minuten alt. Die Energie dafür hat sich aber vorher Zehntausende bis Hunderttausende Jahre vom Kern nach außen gearbeitet."
      ],
      themen: ["neutrinos", "voyager", "sonne", "weltraumwetter", "sternlicht", "milchstrasse", "sternentwicklung", "galaxien-kollision", "sternleichen", "schwarze-loecher", "ende-universum", "spaltung-fusion", "gravitation", "kepler", "relativistische-dynamik", "hohlraumstrahlung", "stoerungstheorie", "bohr", "zeeman", "alkaliatome", "mehrelektronen"]
    },
    {
      id: "merkur", name: "Merkur", art: "Planet · Nr. 1 von 8",
      farben: ["#bdb7b0", "#6f6a66"], radius: 4.2, bahn: 34,
      L0: 252.25032350, Lr: 149472.67411175, zoom: 39, treffer: 8,
      kurz: "Der kleinste und sonnennächste Planet, ein zerkraterter Gesteinsbrocken, nur etwa 40 % größer als unser Mond.",
      daten: [
        ["Durchmesser", "4 879 km"],
        ["Abstand zur Sonne", "57,9 Mio. km (0,39 AE)"],
        ["Umlaufzeit", "88 Tage"],
        ["Rotation", "58,6 Tage"],
        ["Temperatur", "−173 bis +427 °C"],
        ["Monde", "keine"]
      ],
      fakten: [
        "Ein Sonnentag (von Mittag bis Mittag) dauert auf Merkur 176 Erdtage, also genau zwei Merkurjahre.",
        "Seine Bahn dreht sich pro Jahrhundert um 43 Bogensekunden weiter, als Newtons Gravitationsgesetz erlaubt. Erst Einsteins Allgemeine Relativitätstheorie (1915) konnte das erklären.",
        "Obwohl er der Sonne am nächsten ist, ist Merkur nicht der heißeste Planet: Ohne Atmosphäre entweicht die Wärme nachts ungehindert ins All."
      ],
      themen: ["gravitation", "kepler"]
    },
    {
      id: "venus", name: "Venus", art: "Planet · Nr. 2 von 8",
      farben: ["#efd8a2", "#b98f48"], radius: 6.8, bahn: 50,
      L0: 181.97909950, Lr: 58517.81538729, zoom: 48, treffer: 9.5,
      kurz: "Fast genauso groß wie die Erde, doch unter einer dichten Wolkendecke aus CO₂ herrscht eine Hölle aus Hitze und Druck.",
      daten: [
        ["Durchmesser", "12 104 km"],
        ["Abstand zur Sonne", "108,2 Mio. km (0,72 AE)"],
        ["Umlaufzeit", "225 Tage"],
        ["Rotation", "243 Tage, rückwärts"],
        ["Temperatur", "ca. 465 °C"],
        ["Luftdruck", "ca. 92 × Erde"]
      ],
      fakten: [
        "Venus dreht sich so langsam, dass eine Umdrehung (243 Erdtage) länger dauert als ein Venusjahr (225 Erdtage).",
        "Sie rotiert rückwärts: Auf der Venus geht die Sonne im Westen auf und im Osten unter.",
        "Am Boden herrscht ein Druck wie auf der Erde in rund 900 m Wassertiefe, und mit etwa 465 °C ist es heißer als auf Merkur. Schuld ist ein extremer Treibhauseffekt."
      ],
      themen: ["gravitation", "kepler"]
    },
    {
      id: "erde", name: "Erde", art: "Planet · Nr. 3 von 8",
      farben: ["#4f95e8", "#1d4b94"], radius: 7.2, bahn: 72,
      L0: 100.46457166, Lr: 35999.37244981, zoom: 52, treffer: 10,
      kurz: "Unser Zuhause und bisher der einzige Ort im Universum, von dem wir sicher wissen, dass es dort Leben gibt.",
      daten: [
        ["Durchmesser", "12 742 km"],
        ["Abstand zur Sonne", "149,6 Mio. km (1 AE)"],
        ["Umlaufzeit", "365,25 Tage"],
        ["Rotation", "23 h 56 min"],
        ["Temperatur", "im Mittel ca. 15 °C"],
        ["Monde", "1"]
      ],
      fakten: [
        "Wir rasen mit knapp 30 km/s um die Sonne, das sind über 100 000 km/h. Spüren können wir das nicht, weil sich unsere Geschwindigkeit kaum ändert.",
        "Am Äquator bewegt sich der Boden durch die Erdrotation mit rund 1 670 km/h.",
        "Der mittlere Abstand Erde–Sonne ist so wichtig, dass er eine eigene Einheit hat: die Astronomische Einheit, 1 AE = 149 597 870,7 km."
      ],
      themen: ["erde-entstehung", "wasser-alter", "jahreszeiten", "schwerelos", "planetenentstehung", "gezeiten", "einschlaege", "weltraumwetter", "gravitation", "kepler", "impuls-schwerpunkt", "scheinkraefte", "erde-rast", "kopf-fuesse", "gps", "himmelsfarbe", "sternenstaub", "zeitdilatation", "auswahlregeln", "exoplaneten"]
    },
    {
      id: "mond", name: "Mond", art: "Begleiter der Erde",
      farben: ["#d6d6d6", "#8a8a8a"], radius: 2.1, bahn: 11.5, um: "erde",
      L0: 218.3164477, Lr: 481267.88123421, zoom: 32, treffer: 4.2,
      kurz: "Unser ständiger Begleiter: Er sorgt für Ebbe und Flut, bremst langsam die Erdrotation und ist der einzige andere Himmelskörper, den Menschen betreten haben.",
      daten: [
        ["Durchmesser", "3 474 km"],
        ["Abstand zur Erde", "384 400 km (Mittel)"],
        ["Umlauf um die Erde", "27,3 Tage"],
        ["Mondphasen-Zyklus", "29,5 Tage"],
        ["Schwerkraft", "1,62 m/s² (≈ ⅙ g)"],
        ["Temperatur", "−173 bis +127 °C"]
      ],
      fakten: [
        "Der Mond zeigt uns immer dieselbe Seite: Er dreht sich genau einmal um sich selbst, während er die Erde einmal umrundet (gebundene Rotation).",
        "Er entfernt sich jedes Jahr um etwa 3,8 cm von der Erde, gemessen mit Laserstrahlen, die an Spiegeln der Apollo-Missionen zurückgeworfen werden.",
        "Zwölf Menschen sind zwischen 1969 und 1972 auf dem Mond gelaufen. Einer von ihnen ließ dort einen Hammer und eine Feder fallen: Beide kamen gleichzeitig unten an.",
        "Im Modell siehst du die Mondphase: Die beleuchtete Seite zeigt zur Sonne, und die Stellung entspricht ungefähr der heutigen."
      ],
      themen: ["mond-in-stunden", "mond-sonne", "mondfinsternis", "planetenentstehung", "gezeiten", "einschlaege", "gravitation", "bewegung-1d", "impuls-schwerpunkt", "hammer-feder", "entfernungen"]
    },
    {
      id: "mars", name: "Mars", art: "Planet · Nr. 4 von 8",
      farben: ["#de7448", "#8f3418"], radius: 5.4, bahn: 93,
      L0: -4.55343205, Lr: 19140.30268499, zoom: 38, treffer: 9,
      kurz: "Der rote Planet: eine kalte Wüste mit dünner Atmosphäre und den höchsten Vulkanen und tiefsten Schluchten des Sonnensystems.",
      daten: [
        ["Durchmesser", "6 779 km"],
        ["Abstand zur Sonne", "227,9 Mio. km (1,52 AE)"],
        ["Umlaufzeit", "687 Tage"],
        ["Rotation", "24 h 37 min"],
        ["Temperatur", "im Mittel ca. −60 °C"],
        ["Monde", "2 (Phobos, Deimos)"]
      ],
      fakten: [
        "Seine Farbe verdankt er Eisenoxid im Staub: Der Mars ist im Grunde verrostet.",

        "Der Vulkan Olympus Mons ragt rund 22 km über seine Umgebung, etwa zweieinhalbmal so hoch wie der Mount Everest über dem Meer.",
        "Sonnenuntergänge auf dem Mars sind bläulich: Der feine Staub streut blaues Licht bevorzugt nach vorne, also in Richtung der Sonne."
      ],
      themen: ["himmelsfarbe", "gravitation", "kepler"]
    },
    {
      id: "guertel", name: "Asteroidengürtel", art: "Zwischen Mars und Jupiter",
      farben: ["#a39a8e", "#6d655b"], guertel: true, zoom: 330, treffer: 0,
      kurz: "Millionen Gesteinsbrocken, die sich nie zu einem Planeten zusammengefunden haben. Jupiters Schwerkraft hat sie dafür zu sehr durcheinandergewirbelt.",
      daten: [
        ["Lage", "ca. 2,2–3,2 AE"],
        ["Gesamtmasse", "ca. 3 % der Mondmasse"],
        ["Größtes Objekt", "Ceres, ca. 940 km"],
        ["Umlaufzeiten", "ca. 3–6 Jahre"]
      ],
      fakten: [
        // Geprüft 2026-12-30 (dabei berichtigt): Typische Abstände zwischen größeren Asteroiden – Angaben meist „rund eine Million km".
        "Anders als im Film ist der Gürtel ziemlich leer: Zwischen größeren Asteroiden liegen meist rund eine Million Kilometer. Raumsonden fliegen einfach hindurch.",
        // Geprüft 2026-12-30 (nachgerechnet in Python): Anteil von Ceres an der Gürtelmasse, Literaturwerte ca. 25–40 %.
        "Der Zwergplanet Ceres allein enthält rund ein Drittel der Masse des gesamten Gürtels.",
        "Schau genau hin: Im Modell kreisen die inneren Brocken schneller als die äußeren, genau wie es das dritte Keplersche Gesetz (T² ∝ a³) vorhersagt."
      ],
      themen: ["planetenentstehung", "einschlaege", "kepler", "gravitation"]
    },
    {
      id: "jupiter", name: "Jupiter", art: "Planet · Nr. 5 von 8",
      farben: ["#e2c29c", "#9c6f45"], radius: 20, bahn: 144,
      L0: 34.39644051, Lr: 3034.74612775, zoom: 124, treffer: 23,
      kurz: "Der Riese des Sonnensystems: ein Gasplanet ohne feste Oberfläche, mit Stürmen, die größer sind als die ganze Erde.",
      daten: [
        ["Durchmesser", "139 820 km (11 × Erde)"],
        ["Abstand zur Sonne", "778,5 Mio. km (5,2 AE)"],
        ["Umlaufzeit", "11,9 Jahre"],
        ["Rotation", "9 h 56 min"],
        ["Temperatur", "ca. −110 °C (Wolkenobergrenze)"],

        ["Monde", "115 bekannte (Stand Dezember 2026)"]
      ],
      fakten: [
        "Jupiter ist zweieinhalbmal so schwer wie alle anderen Planeten zusammen.",

        "Der Große Rote Fleck ist ein Wirbelsturm, in den die Erde hineinpassen würde. Er wird seit fast 200 Jahren beobachtet.",
        "Kein Planet dreht sich schneller: Ein Jupitertag dauert keine 10 Stunden."
      ],
      themen: ["eis-ozeane", "planetenentstehung", "gravitation", "kepler", "exoplaneten"]
    },
    {
      id: "saturn", name: "Saturn", art: "Planet · Nr. 6 von 8",
      farben: ["#ecd39d", "#a9844c"], radius: 13.5, bahn: 198,
      L0: 49.95424423, Lr: 1222.49362201, zoom: 118, treffer: 20,
      kurz: "Der Herr der Ringe: ein Gasriese, dessen Ringe aus unzähligen Eis- und Gesteinsbrocken bestehen.",
      daten: [
        ["Durchmesser", "116 460 km"],
        ["Abstand zur Sonne", "1,43 Mrd. km (9,5 AE)"],
        ["Umlaufzeit", "29,4 Jahre"],
        ["Rotation", "10 h 33 min"],
        ["Dichte", "0,69 g/cm³ (Wasser: 1)"],

        ["Monde", "293 bekannte (Stand Dezember 2026)"]
      ],
      fakten: [
        "Saturns mittlere Dichte ist kleiner als die von Wasser: In einer (sehr) großen Badewanne würde er schwimmen.",

        "Die Hauptringe spannen sich über rund 270 000 km, sind an vielen Stellen aber nur etwa zehn Meter dick.",
        "Am Nordpol dreht sich ein riesiger, sechseckiger Wolkenwirbel, das Saturn-Hexagon."
      ],
      themen: ["eis-ozeane", "gravitation", "kepler"]
    },
    {
      id: "uranus", name: "Uranus", art: "Planet · Nr. 7 von 8",
      farben: ["#a6e3e8", "#4f9fab"], radius: 11, bahn: 250,
      L0: 313.23810451, Lr: 428.48202785, zoom: 74, treffer: 14.5,
      kurz: "Ein Eisriese, der auf der Seite liegt: Seine Drehachse ist um 98° gekippt.",
      daten: [
        ["Durchmesser", "50 724 km"],
        ["Abstand zur Sonne", "2,87 Mrd. km (19,2 AE)"],
        ["Umlaufzeit", "84 Jahre"],
        ["Rotation", "17 h 14 min, rückwärts"],
        ["Temperatur", "bis −224 °C"],

        ["Monde", "29 bekannte (Stand Dezember 2026)"]
      ],
      fakten: [
        "Wegen der extremen Achsneigung herrscht an seinen Polen jeweils 42 Jahre lang Tag und danach 42 Jahre lang Nacht.",
        "Er war der erste Planet, der mit einem Teleskop entdeckt wurde: 1781 von Wilhelm Herschel.",
        "Mit bis zu −224 °C wurde in seiner Atmosphäre die tiefste Temperatur aller Planeten gemessen, kälter als beim weiter entfernten Neptun."
      ],
      themen: ["gravitation", "kepler"]
    },
    {
      id: "neptun", name: "Neptun", art: "Planet · Nr. 8 von 8",
      farben: ["#6684f2", "#26389c"], radius: 11, bahn: 281,
      L0: -55.12002969, Lr: 218.45945325, zoom: 76, treffer: 14.5,
      kurz: "Der äußerste Planet: ein tiefblauer Eisriese mit den schnellsten Winden im ganzen Sonnensystem.",
      daten: [
        ["Durchmesser", "49 244 km"],
        ["Abstand zur Sonne", "4,5 Mrd. km (30,1 AE)"],
        ["Umlaufzeit", "164,8 Jahre"],
        ["Rotation", "16 h 6 min"],
        ["Temperatur", "ca. −200 °C"],

        ["Monde", "16 bekannte (Stand Dezember 2026)"]
      ],
      fakten: [
        "Neptun wurde 1846 zuerst auf dem Papier entdeckt: Aus winzigen Störungen der Uranusbahn berechnete Urbain Le Verrier seine Position. Johann Gottfried Galle fand ihn dann am Teleskop fast genau an der vorhergesagten Stelle.",
        "Seit seiner Entdeckung hat Neptun die Sonne erst ein einziges Mal umrundet: 2011 war die erste Runde komplett.",
        "Auf Neptun wehen Stürme mit über 2 000 km/h, schneller als der Schall in der Erdatmosphäre."
      ],
      themen: ["gravitation", "kepler"]
    }
  ];

  /* Oberflächenbilder (bilder/sonnensystem/<id>.jpg): echte Karten von Solar System
     Scope (CC BY 4.0, Nennung in credits.html), einmalig mit
     werkzeuge/sonnensystem_bilder.py auf eine Kugel projiziert. Die Tag-Nacht-
     Grenze legt das Modell darüber (dreht sich mit der Richtung zur Sonne). */
  var BILDER = (document.currentScript && document.currentScript.src || "")
    .replace(/js\/sonnensystem\.js.*$/, "") + "bilder/sonnensystem/";
  var MIT_BILD = { merkur: 1, venus: 1, erde: 1, mond: 1, mars: 1, jupiter: 1, saturn: 1, uranus: 1, neptun: 1 };

  
  var SONNE_HALB = 1.25;

  /* Ringe, Drehung in Grad (dreht auch das Planetenbild mit).
     Saturn: zwei Bilder (hintere/vordere Hälfte), Breite = 2 · 2,35 Radien,
     Seitenverhältnis wie die Bilder (512 × 164 px).
     Uranus: dünne, blasse Linie [rx, ry, Breite, Farbe] in Vielfachen des Radius. */
  var RINGE = {
    saturn: { drehung: -22, bild: { breite: 4.7, hoehe: 4.7 * 164 / 512 } },
    uranus: { drehung: 80,  teile: [[1.7, 0.35, 0.035, "rgba(210,240,245,.32)"]] }
  };

  /* Große Monde, nur beim Heranzoomen sichtbar (2026-12-29). a = Bahnradius und
     r = Mondradius in SVG-Einheiten (nicht maßstabsgetreu, Reihenfolge stimmt),
     T = echte Umlaufzeit in Tagen (negativ = läuft rückwärts), L0 = Startwinkel
     (frei gewählt, nicht die heutige Stellung). kipp = Drehung der Bahnebene im
     Bild, flach = wie schmal die Kreisbahn schräg von der Seite aussieht.
     lupe = Zeitfaktor, damit man den schnellen Monden folgen kann. */
  var MONDE = {
    mars: { kipp: -20, flach: 0.32, lupe: 0.005, liste: [
      { name: "Phobos", a: 9.5, r: 0.6, T: 0.319, L0: 100, farbe: "#a8998c" },
      { name: "Deimos", a: 14, r: 0.45, T: 1.263, L0: 330, farbe: "#b8aa9a" }] },
    jupiter: { kipp: -3, flach: 0.3, lupe: 0.03, liste: [
      { name: "Io", a: 26, r: 1.6, T: 1.769, L0: 90, farbe: "#e8cf6a" },
      { name: "Europa", a: 32, r: 1.4, T: 3.551, L0: 230, farbe: "#d9cdb8" },
      { name: "Ganymed", a: 39, r: 2.1, T: 7.155, L0: 160, farbe: "#a89a88" },
      { name: "Kallisto", a: 48, r: 2, T: 16.689, L0: 20, farbe: "#857a6e" }] },
    saturn: { kipp: -22, flach: 164 / 512, lupe: 0.025, liste: [
      { name: "Enceladus", a: 35, r: 0.9, T: 1.370, L0: 300, farbe: "#f0f4f6" },
      { name: "Rhea", a: 40.5, r: 1.2, T: 4.518, L0: 170, farbe: "#c4bfb8" },
      { name: "Titan", a: 48, r: 2.1, T: 15.945, L0: 10, farbe: "#dfa64c" }] },
    uranus: { kipp: 80, flach: 0.206, lupe: 0.1, liste: [
      { name: "Titania", a: 23, r: 1, T: 8.706, L0: 40, farbe: "#b9aca2" },
      { name: "Oberon", a: 28.5, r: 1, T: 13.463, L0: 190, farbe: "#a3938a" }] },
    neptun: { kipp: -24, flach: 0.35, lupe: 0.08, liste: [
      { name: "Triton", a: 21, r: 1.4, T: -5.877, L0: 200, farbe: "#d8c6bd" }] }
  };

  /* -----------------------------------------------------------------------
     Hilfsfunktionen
     ----------------------------------------------------------------------- */
  function s(tag, attr, eltern) {
    var e = document.createElementNS(NS, tag);
    if (attr) Object.keys(attr).forEach(function (k) { e.setAttribute(k, attr[k]); });
    if (eltern) eltern.appendChild(e);
    return e;
  }

  function h(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function stopp(verlauf, offset, farbe, deckkraft) {
    s("stop", { offset: offset, "stop-color": farbe, "stop-opacity": deckkraft === undefined ? 1 : deckkraft }, verlauf);
  }

  /* Reproduzierbarer Zufall, damit der Gürtel bei jedem Laden gleich aussieht */
  function zufall(saat) {
    return function () {
      saat = (saat + 0x6D2B79F5) | 0;
      var t = Math.imul(saat ^ (saat >>> 15), 1 | saat);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function tageSeitJ2000(ms) { return (ms - J2000) / 86400000; }

  function findeThema(id) {
    if (typeof SITE === "undefined") return null;
    for (var g = 0; g < SITE.fachgebiete.length; g++) {
      var kap = SITE.fachgebiete[g].kapitel;
      for (var k = 0; k < kap.length; k++) {
        for (var t = 0; t < kap[k].themen.length; t++) {
          if (kap[k].themen[t].id === id) return kap[k].themen[t];
        }
      }
    }
    return null;
  }

  /* -----------------------------------------------------------------------
     Aufbau
     ----------------------------------------------------------------------- */
  function baue() {
    var behaelter = document.getElementById("sonnensystem");
    var info = document.getElementById("planet-info");
    var hero = behaelter && behaelter.closest(".hero");
    if (!behaelter || !info || !hero) return;

    var nachId = {};
    KOERPER.forEach(function (k) {
      nachId[k.id] = k;
      if (k.Lr !== undefined) k.Ltag = k.Lr / 36525;   // ° pro Tag
      k.pos = { x: 0, y: 0 };
    });

    var svg = s("svg", {
      "class": "sonnensystem",
      viewBox: (-GESAMT / 2) + " " + (-GESAMT / 2) + " " + GESAMT + " " + GESAMT,
      role: "group",
      "aria-label": "Interaktives Modell des Sonnensystems"
    });
    behaelter.insertBefore(svg, behaelter.firstChild);

    /* Leichte Neigung beim Überfahren mit der Maus (höchstens ±4°, Wunsch
       des Betreibers 2026-11-12). Nur mit Maus, nicht bei „weniger
       Bewegung“ und nur in der Übersicht – im Erkundungsmodus setzt das
       CSS die Neigung zurück (.hero.erkunden .sonnensystem). */
    var mitMaus = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (mitMaus && !wenigBewegung) {
      behaelter.addEventListener("pointermove", function (ev) {
        if (ev.pointerType !== "mouse") return;
        var r = behaelter.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;    // −0,5 … 0,5
        var y = (ev.clientY - r.top) / r.height - 0.5;
        behaelter.style.setProperty("--kipp-x", (-y * 8).toFixed(2) + "deg");
        behaelter.style.setProperty("--kipp-y", (x * 8).toFixed(2) + "deg");
      });
      behaelter.addEventListener("pointerleave", function () {
        behaelter.style.removeProperty("--kipp-x");
        behaelter.style.removeProperty("--kipp-y");
      });
    }

    /* --- Farbverläufe --- */
    var defs = s("defs", null, svg);
    var glut = s("radialGradient", { id: "ss-glut" }, defs);
    stopp(glut, 0, "#f6a73b", 0.5); stopp(glut, 0.4, "#f6a73b", 0.16); stopp(glut, 1, "#f6a73b", 0);
    var sonne = s("radialGradient", { id: "ss-sonne", cx: "45%", cy: "45%", r: "60%" }, defs);
    stopp(sonne, 0, "#f0912a"); stopp(sonne, 0.55, "#d9690f"); stopp(sonne, 1, "#8a2a04");
    var nacht = s("linearGradient", { id: "ss-nacht", x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    stopp(nacht, 0, "#000", 0); stopp(nacht, 0.3, "#000", 0.04); stopp(nacht, 0.46, "#000", 0.22);
    stopp(nacht, 0.54, "#000", 0.82); stopp(nacht, 0.66, "#000", 0.93); stopp(nacht, 1, "#000", 0.96);
    var luft = s("radialGradient", { id: "ss-luft" }, defs);               /* Lufthülle der Erde */
    stopp(luft, 0.9, "#7fb4ff", 0); stopp(luft, 0.93, "#7fb4ff", 0.32); stopp(luft, 1, "#7fb4ff", 0);

    KOERPER.forEach(function (k) {
      if (k.guertel || k.id === "sonne") return;
      var v = s("radialGradient", { id: "ss-farbe-" + k.id }, defs);
      stopp(v, 0, k.farben[0]); stopp(v, 0.68, k.farben[0]); stopp(v, 1, k.farben[1]);
      var clip = s("clipPath", { id: "ss-clip-" + k.id }, defs);
      s("circle", { r: k.radius }, clip);
    });

    /* --- Ebenen (Reihenfolge = Zeichenreihenfolge) --- */
    var ebeneGlut    = s("g", null, svg);
    var ebeneBahnen  = s("g", null, svg);
    var ebeneSpuren  = s("g", { "class": "spuren" }, svg);
    var ebeneGuertel = s("g", { "class": "guertel" }, svg);
    var ebeneTreffer = s("g", null, svg);
    var ebeneKoerper = s("g", null, svg);
    var namensschild = s("text", { "class": "koerper-name" }, svg);

    s("circle", { r: 54, fill: "url(#ss-glut)" }, ebeneGlut);

    /* --- Bahnen und ihre (breiteren, unsichtbaren) Klickflächen --- */
    var bahnElement = {};
    KOERPER.forEach(function (k) {
      if (!k.bahn || k.um) return;
      bahnElement[k.id] = s("circle", { "class": "bahn", r: k.bahn }, ebeneBahnen);
      s("circle", { "class": "bahn-treffer", r: k.bahn, "data-id": k.id }, ebeneTreffer);
    });

    /* --- Leuchtspur hinter jedem Planeten: zeigt, wohin er läuft. Kurze
       Bogenstücke, die nach hinten blasser werden; der Planet steht dabei
       bei Winkel 0, die ganze Spur wird mit ihm gedreht. --- */
    KOERPER.forEach(function (k) {
      if (!k.bahn || k.um) return;
      k.spur = s("g", null, ebeneSpuren);
      var stuecke = 16, bogen = 60 * GRAD / stuecke;
      for (var n = 0; n < stuecke; n++) {
        var von = n * bogen, bis = (n + 1) * bogen;
        s("path", {
          d: "M" + (k.bahn * Math.cos(von)).toFixed(3) + " " + (k.bahn * Math.sin(von)).toFixed(3) +
            "A" + k.bahn + " " + k.bahn + " 0 0 1 " + (k.bahn * Math.cos(bis)).toFixed(3) + " " + (k.bahn * Math.sin(bis)).toFixed(3),
          stroke: k.farben[0], "stroke-opacity": (0.85 * Math.pow(1 - n / stuecke, 1.6)).toFixed(3)
        }, k.spur);
      }
    });
    var mondBahnGruppe = s("g", null, ebeneBahnen);
    bahnElement.mond = s("circle", { "class": "bahn bahn-mond", r: nachId.mond.bahn }, mondBahnGruppe);
    var mondTrefferGruppe = s("g", null, ebeneTreffer);
    s("circle", { "class": "bahn-treffer bahn-treffer-mond", r: nachId.mond.bahn, "data-id": "mond" }, mondTrefferGruppe);

    /* --- Asteroidengürtel: Punkte als Null-Längen-Linien mit runden Enden --- */
    var rnd = zufall(20251110);
    var asteroiden = [];
    for (var i = 0; i < 320; i++) {
      var u = (rnd() + rnd() + rnd()) / 3;              // dichter in der Mitte
      var r = 102.5 + u * 17;
      var aAE = 2.2 + (r - 102.5) / 17 * 1.0;             // zugehörige große Halbachse in AE
      asteroiden.push({
        r: r,
        L0: rnd() * 360,
        Ltag: 360 / (365.25 * Math.pow(aAE, 1.5)),       // 3. Kepler-Gesetz: T = a^1,5 Jahre
        gross: rnd() < 0.12
      });
    }
    var pfadKlein = s("path", { "class": "asteroiden" }, ebeneGuertel);
    var pfadGross = s("path", { "class": "asteroiden asteroiden-gross" }, ebeneGuertel);
    bahnElement.guertel = ebeneGuertel;
    s("circle", {
      "class": "guertel-treffer", r: 111, "data-id": "guertel", tabindex: 0,
      role: "button", "aria-label": "Asteroidengürtel: Fakten anzeigen"
    }, ebeneTreffer);

    /* --- Himmelskörper --- */
    var sonneBild = null;
    /* Bild einfügen; lädt es nicht (Datei fehlt), wird es wieder entfernt,
       damit statt des Browser-Symbols „kaputtes Bild“ der Farbverlauf darunter
       zu sehen ist. */
    function bildMitErsatz(attr, eltern) {
      var bild = s("image", attr, eltern);
      bild.addEventListener("error", function () {
        if (bild.parentNode) bild.parentNode.removeChild(bild);
      });
      return bild;
    }

    function ringHaelfte(gruppe, k, hinten) {
      var ring = RINGE[k.id];
      if (!ring) return;
      var g = s("g", { transform: "rotate(" + ring.drehung + ")" }, gruppe);
      if (ring.bild) {
        var b = ring.bild.breite * k.radius, hb = ring.bild.hoehe * k.radius;
        bildMitErsatz({
          href: BILDER + k.id + "-ring-" + (hinten ? "hinten" : "vorne") + ".png",
          x: -b / 2, y: -hb / 2, width: b, height: hb
        }, g);
        /* Schatten des Planeten auf den Ringen: ein dunkler Streifen von der
           Sonne weg. Er liegt in der Ringebene, wird also genauso flach
           gedrückt wie die Ringe, und ist auf die (halbe) Ringfläche
           zugeschnitten. */
        var flach = hb / b, aussen = 2.27 * k.radius, innen = 1.24 * k.radius, seite = hinten ? 1 : 0;
        var clip = s("clipPath", { id: "ss-ring-" + (hinten ? "h" : "v") }, defs);
        /* die vordere Hälfte ragt etwas über die Mitte, sonst bleibt dort eine helle Naht */
        s("path", { d: "M" + -aussen + (hinten ? " 0" : " -0.05") + "V0A" + aussen + " " + aussen * flach + " 0 0 " + seite + " " + aussen + " 0" + (hinten ? "" : "V-0.05H" + innen + "V0") + "L" + innen +
          " 0A" + innen + " " + innen * flach + " 0 0 " + (1 - seite) + " " + -innen + " 0" + (hinten ? "" : "V-0.05") + "Z" }, clip);
        var huelle = s("g", { "clip-path": "url(#" + clip.id + ")" }, g);
        k.ringSchatten.push(s("rect", {
          x: 0, y: -0.96 * k.radius, width: 2.4 * k.radius, height: 1.92 * k.radius, fill: "#000", "fill-opacity": 0.78
        }, huelle));
        return;
      }
      ring.teile.forEach(function (t) {
        var rx = t[0] * k.radius, ry = t[1] * k.radius;
        s("path", {
          d: "M" + (-rx) + " 0A" + rx + " " + ry + " 0 0 " + (hinten ? 1 : 0) + " " + rx + " 0",
          fill: "none", stroke: t[3], "stroke-width": t[2] * k.radius
        }, g);
      });
    }

    /* Monde beim Heranzoomen: Jede Bahn besteht aus einer hinteren Hälfte
       (vor dem Planeten gezeichnet, also verdeckt) und einer vorderen. Die
       Monde selbst wechseln beim Umlauf zwischen den beiden Gruppen. */
    function mondBahnen(gruppe, k, hinten) {
      var system = MONDE[k.id];
      if (!system) return;
      var g = s("g", { "class": "monde", "data-id": k.id }, gruppe);
      var linien = s("g", { transform: "rotate(" + system.kipp + ")" }, g);
      system.liste.forEach(function (m) {
        s("path", { "class": "bahn", d: "M" + -m.a + " 0A" + m.a + " " + m.a * system.flach + " 0 0 " + (hinten ? 1 : 0) + " " + m.a + " 0" }, linien);
      });
      if (hinten) { system.hinten = g; return; }
      system.vorn = g;
      system.tag = 0;
      system.liste.forEach(function (m) {
        m.element = s("g", null, g);
        s("circle", { r: m.r, fill: m.farbe }, m.element);
        m.schatten = s("circle", { r: m.r, fill: "url(#ss-nacht)" }, m.element);
        m.istHinten = false;
      });
      /* Namen als eigene Ebene, damit kein Mond sie verdeckt */
      system.liste.forEach(function (m) {
        m.schild = s("text", { "class": "koerper-name mond-name", "text-anchor": "middle" }, g);
        m.schild.textContent = m.name;
      });
    }

    function zeichneMonde(k) {
      var system = MONDE[k.id];
      var proPixel = kamera.w / svgBreite, schrift = 12 * proPixel;
      var c = Math.cos(system.kipp * GRAD), sn = Math.sin(system.kipp * GRAD);
      var sonnenWinkel = Math.atan2(k.pos.y, k.pos.x) / GRAD;
      system.liste.forEach(function (m) {
        var w = (m.L0 + 360 / m.T * system.tag) * GRAD;
        var u = m.a * Math.cos(w), v = -m.a * system.flach * Math.sin(w);
        var x = u * c - v * sn, y = u * sn + v * c;
        var hinten = v < 0;
        if (hinten !== m.istHinten) {
          if (hinten) system.hinten.appendChild(m.element);
          else system.vorn.insertBefore(m.element, system.liste[0].schild);
          m.istHinten = hinten;
        }
        m.element.setAttribute("transform", "translate(" + x.toFixed(3) + " " + y.toFixed(3) + ")");
        m.schatten.setAttribute("transform", "rotate(" + sonnenWinkel.toFixed(2) + ")");

        m.x = x; m.y = y;
      });

      /* Name unter dem Mond. Ausgeblendet, wenn er auf dem Planeten, einem
         anderen Mond oder einem anderen Namen läge. */
      var belegt = [];
      system.liste.forEach(function (m) {
        var x = m.x, y = m.y;
        var ty = y + m.r + schrift * 1.05, halb = m.name.length * schrift * 0.31;
        var frei = Math.hypot(Math.max(0, Math.abs(x) - halb), ty - schrift * 0.35) > k.radius + schrift * 0.4;
        belegt.forEach(function (b) {
          if (Math.abs(b.x - x) < b.halb + halb && Math.abs(b.y - ty) < schrift) frei = false;
        });
        system.liste.forEach(function (n) {
          if (n !== m && Math.abs(n.x - x) < halb + n.r && Math.abs(n.y - ty + schrift * 0.35) < n.r + schrift * 0.5) frei = false;
        });
        if (frei) belegt.push({ x: x, y: ty, halb: halb });
        m.schild.setAttribute("x", x.toFixed(3));
        m.schild.setAttribute("y", ty.toFixed(3));
        m.schild.setAttribute("font-size", schrift.toFixed(3));
        m.schild.setAttribute("stroke-width", (3 * proPixel).toFixed(3));
        m.schild.style.opacity = frei ? 1 : 0;
      });
    }

    KOERPER.forEach(function (k) {
      if (k.guertel) return;
      var gruppe = s("g", { "class": "koerper" }, ebeneKoerper);
      k.element = gruppe;
      k.ringSchatten = [];

      if (k.id === "sonne") {
        /* Farbverlauf als Ersatz, darüber das Bild. Es ist größer als die
           Sonnenscheibe, weil am Rand noch Gaswolken (Protuberanzen) stehen. */
        s("circle", { r: k.radius * 0.99, fill: "url(#ss-sonne)" }, gruppe);
        var halb = SONNE_HALB * k.radius;
        sonneBild = bildMitErsatz({ href: BILDER + "sonne.webp", x: -halb, y: -halb, width: 2 * halb, height: 2 * halb }, gruppe);
      } else {
        mondBahnen(gruppe, k, true);
        ringHaelfte(gruppe, k, true);
        s("circle", { r: k.radius, fill: "url(#ss-farbe-" + k.id + ")" }, gruppe);
        if (MIT_BILD[k.id]) {
          var r = k.radius, dreh = RINGE[k.id] ? RINGE[k.id].drehung : 0;
          var oberflaeche = s("g", { "clip-path": "url(#ss-clip-" + k.id + ")" }, gruppe);
          bildMitErsatz({
            href: BILDER + k.id + ".jpg", x: -r, y: -r, width: 2 * r, height: 2 * r,
            transform: dreh ? "rotate(" + dreh + ")" : ""
          }, oberflaeche);
        }
        k.schatten = s("g", null, gruppe);
        s("circle", { r: k.radius, fill: "url(#ss-nacht)" }, k.schatten);
        if (k.id === "erde") s("circle", { r: k.radius * 1.08, fill: "url(#ss-luft)" }, gruppe);
        ringHaelfte(gruppe, k, false);
        mondBahnen(gruppe, k, false);
      }

      s("circle", {
        "class": "treffer", r: k.treffer, "data-id": k.id, tabindex: 0,
        role: "button", "aria-label": k.name + ": Fakten anzeigen"
      }, gruppe);
    });

    /* --- Hinweis unter der Grafik --- */
    /* „coarse“ = ungenauer Zeiger, also ein Finger: Handy oder Tablet */
    var mitFinger = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    behaelter.append(h("p", "sonnensystem-tipp", (mitFinger ? "Tippe" : "Klick") +
      " auf Sonne, Planeten, Mond oder Asteroidengürtel"));

    /* -------------------------------------------------------------------
       Zustand
       ------------------------------------------------------------------- */
    var tag = tageSeitJ2000(Date.now());
    var zeitFaktor = 1;
    var kamera = { x: 0, y: 0, w: GESAMT };
    var auswahl = null;
    var hover = null;
    var svgBreite = svg.clientWidth || 480;
    var letzteZeit = null;
    var laeuft = false;
    var sichtbar = true;

    /* Bewegte Sonne (js/sonne-nah.js): liegt als eigene Zeichenfläche über
       dem SVG, sobald die Sonne ausgewählt ist. Fehlt WebGL oder ist
       „weniger Bewegung“ eingestellt, bleibt das ruhende Bild. */
    var sonneNah = (typeof SonneNah !== "undefined" && !wenigBewegung) ? SonneNah.baue(behaelter) : null;
    var sonneDeck = 0;       // wie weit die bewegte Sonne eingeblendet ist (0 = aus, 1 = deckt ganz)
    var sonneRuhe = 1;       // Deckkraft des ruhenden Bilds darunter
    var sonneRuheGesetzt = 1;
    var sonneZeit = 0;       // Sekunden, seit sie eingeblendet wurde

    function zeichneSonneNah(dt) {
      if (!sonneNah) return;
      var an = !!auswahl && auswahl.id === "sonne" && sonneNah.bereit();
      if (an && sonneDeck === 0) sonneZeit = 0;
      /* erst einblenden, wenn die Kamera fast angekommen ist */
      var ziel = an && kamera.w < nachId.sonne.zoom * 1.6;
      /* Zwei Schritte nacheinander, damit nie etwas springt: Erst blendet
         die bewegte Sonne über dem ruhenden Bild ein, danach verblasst das
         ruhende Bild darunter (sonst stünden seine starren Gaswolken neben
         den bewegten). Beim Verlassen in umgekehrter Reihenfolge. Beide
         Werte bleiben am Ziel stehen, statt um es herum zu pendeln. */
      if (ziel) {
        sonneDeck = Math.min(1, sonneDeck + dt / 0.9);
        if (sonneDeck === 1) sonneRuhe = Math.max(0, sonneRuhe - dt / 0.7);
      } else {
        sonneRuhe = Math.min(1, sonneRuhe + dt / 0.15);
        if (sonneRuhe === 1) sonneDeck = Math.max(0, sonneDeck - dt * 3);
      }
      if (sonneDeck > 0) sonneZeit += dt;
      if (sonneBild && sonneRuhe !== sonneRuheGesetzt) {
        sonneBild.style.opacity = sonneRuhe.toFixed(3);
        sonneRuheGesetzt = sonneRuhe;
      }
      if (sonneDeck === 0 && !an) { sonneNah.zeichne(0, 0, 0, 0, 0); return; }

      /* Lage der Sonne (SVG-Mitte 0|0) in Pixeln, relativ zum Behälter */
      var a = svg.getBoundingClientRect(), b = behaelter.getBoundingClientRect();
      var proEinheit = a.width / kamera.w;
      var halb = sonneNah.halb * nachId.sonne.radius;
      /* Die Schärfe richtet sich nach der Größe am Ende des Heranzoomens,
         nicht nach der momentanen: So wird die Fläche nur einmal angelegt,
         und zwar schon beim Klick, solange sie noch nichts zeigt.
         Das Tempo wird erst gemessen, wenn die Kamera steht. */
      var endBreite = 2 * halb * a.width / nachId.sonne.zoom;
      if (sonneDeck === 0) { sonneNah.vorbereiten(endBreite); return; }
      var weich = sonneDeck * sonneDeck * (3 - 2 * sonneDeck);      // sanft an- und auslaufen
      var steht = ziel && sonneDeck === 1 && Math.abs(Math.log(kamera.w / nachId.sonne.zoom)) < 0.02;
      sonneNah.zeichne(sonneZeit,
        a.left - b.left + (kamera.w / 2 - kamera.x - halb) * proEinheit,
        a.top - b.top + (kamera.w / 2 - kamera.y - halb) * proEinheit,
        2 * halb * proEinheit, weich, endBreite, steht);
    }

    /* -------------------------------------------------------------------
       Bewegung und Zeichnen
       ------------------------------------------------------------------- */
    function aktualisierePositionen() {
      KOERPER.forEach(function (k) {
        if (k.guertel || !k.bahn) return;
        var w = (k.L0 + k.Ltag * tag) * GRAD;
        var basis = k.um ? nachId[k.um].pos : { x: 0, y: 0 };
        k.pos = { x: basis.x + k.bahn * Math.cos(w), y: basis.y - k.bahn * Math.sin(w) };
      });
    }

    function zeichne() {
      KOERPER.forEach(function (k) {
        if (!k.element) return;
        k.element.setAttribute("transform", "translate(" + k.pos.x.toFixed(3) + " " + k.pos.y.toFixed(3) + ")");
        if (k.schatten) {
          /* Nachtseite zeigt von der Sonne weg */
          var w = Math.atan2(k.pos.y, k.pos.x) / GRAD;
          k.schatten.setAttribute("transform", "rotate(" + w.toFixed(2) + ")");
          if (k.spur) k.spur.setAttribute("transform", "rotate(" + w.toFixed(2) + ")");
          k.ringSchatten.forEach(function (e) {
            /* Richtung im Bild → Richtung in der schräg gesehenen Ringebene */
            var bild = RINGE[k.id].bild, flach = bild.hoehe / bild.breite;
            var d = (w - RINGE[k.id].drehung) * GRAD;
            var inEbene = Math.atan2(Math.sin(d) / flach, Math.cos(d)) / GRAD;
            e.setAttribute("transform", "scale(1 " + flach.toFixed(4) + ") rotate(" + inEbene.toFixed(2) + ")");
          });
        }
      });

      if (auswahl && MONDE[auswahl.id]) zeichneMonde(auswahl);

      var erde = nachId.erde.pos;
      var verschiebung = "translate(" + erde.x.toFixed(3) + " " + erde.y.toFixed(3) + ")";
      mondBahnGruppe.setAttribute("transform", verschiebung);
      mondTrefferGruppe.setAttribute("transform", verschiebung);

      var klein = "", gross = "";
      asteroiden.forEach(function (a) {
        var w = (a.L0 + a.Ltag * tag) * GRAD;
        var stueck = "M" + (a.r * Math.cos(w)).toFixed(2) + " " + (-a.r * Math.sin(w)).toFixed(2) + "h0";
        if (a.gross) gross += stueck; else klein += stueck;
      });
      pfadKlein.setAttribute("d", klein);
      pfadGross.setAttribute("d", gross);

      svg.setAttribute("viewBox",
        (kamera.x - kamera.w / 2).toFixed(3) + " " + (kamera.y - kamera.w / 2).toFixed(3) + " " +
        kamera.w.toFixed(3) + " " + kamera.w.toFixed(3));

      /* Namensschild neben dem Körper unter der Maus (Größe bleibt in Pixeln gleich).
         Normalerweise rechts vom Körper; würde es dort über den Bildrand ragen
         (z. B. Neptun ganz rechts), kommt es auf die linke Seite. */
      if (hover) {
        var proPixel = kamera.w / svgBreite;
        var schrift = 13 * proPixel;
        var abstand = hover.guertel ? 0 : hover.radius + 5 * proPixel;
        var mitte = hover.guertel ? { x: 58, y: -99 } : hover.pos;
        namensschild.textContent = hover.name;
        namensschild.setAttribute("font-size", schrift.toFixed(3));
        namensschild.setAttribute("stroke-width", (3 * proPixel).toFixed(3));
        namensschild.style.display = "";
        var breite = 0;
        try { breite = namensschild.getComputedTextLength(); } catch (e) {}
        if (!breite) breite = hover.name.length * schrift * 0.6;   // Schätzung, falls Messen scheitert
        var rand = 6 * proPixel;
        var rechts = kamera.x + kamera.w / 2 - rand, links = kamera.x - kamera.w / 2 + rand;
        var oben = kamera.y - kamera.w / 2 + rand, unten = kamera.y + kamera.w / 2 - rand;
        var x = mitte.x + abstand;
        if (x + breite > rechts) x = mitte.x - abstand - breite;  // nach links ausweichen
        x = Math.max(links, Math.min(x, rechts - breite));
        var y = Math.max(oben + schrift * 0.8, Math.min(mitte.y + 4 * proPixel, unten));
        namensschild.setAttribute("x", x.toFixed(2));
        namensschild.setAttribute("y", y.toFixed(2));
      } else {
        namensschild.style.display = "none";
      }
    }

    function schritt(jetzt) {
      if (!laeuft) return;
      var dt = letzteZeit === null ? 0 : Math.min((jetzt - letzteZeit) / 1000, 0.1);
      letzteZeit = jetzt;

      /* Zeit: beim Hineinzoomen weich auf Zeitlupe abbremsen */
      var system = auswahl && MONDE[auswahl.id];
      var zielFaktor = system ? system.lupe : auswahl ? ZEITLUPE : 1;
      zeitFaktor += (zielFaktor - zeitFaktor) * (1 - Math.exp(-dt * 3));
      if (!wenigBewegung) tag += dt * TAGE_PRO_SEKUNDE * zeitFaktor;
      /* nie schneller als ihre Zeitlupe, sonst wirbeln die Monde beim Abbremsen */
      if (system && !wenigBewegung) system.tag += dt * TAGE_PRO_SEKUNDE * Math.min(zeitFaktor, system.lupe);

      aktualisierePositionen();

      /* Kamera folgt dem ausgewählten Körper (Zoom logarithmisch geglättet) */
      var ziel = auswahl && !auswahl.guertel ? auswahl.pos : { x: 0, y: 0 };
      var zielBreite = auswahl ? auswahl.zoom : GESAMT;
      var fPos = wenigBewegung ? 1 : 1 - Math.exp(-dt * 6);
      var fZoom = wenigBewegung ? 1 : 1 - Math.exp(-dt * 3.2);
      kamera.x += (ziel.x - kamera.x) * fPos;
      kamera.y += (ziel.y - kamera.y) * fPos;
      kamera.w = Math.exp(Math.log(kamera.w) + (Math.log(zielBreite) - Math.log(kamera.w)) * fZoom);

      zeichne();
      zeichneSonneNah(dt);
      requestAnimationFrame(schritt);
    }

    function starte() {
      if (laeuft || !sichtbar || document.hidden) return;
      laeuft = true;
      letzteZeit = null;
      requestAnimationFrame(schritt);
    }
    function stoppe() { laeuft = false; }

    /* -------------------------------------------------------------------
       Auswahl, Hover, Infokasten
       ------------------------------------------------------------------- */
    function setzeHover(k) {
      if (hover && bahnElement[hover.id]) bahnElement[hover.id].classList.remove("hover");
      if (hover && hover.element) hover.element.classList.remove("hover");
      hover = k;
      if (hover && hover.element) hover.element.classList.add("hover");
      if (hover && bahnElement[hover.id]) bahnElement[hover.id].classList.add("hover");
    }

    function markiereAuswahl() {
      Object.keys(bahnElement).forEach(function (id) {
        bahnElement[id].classList.toggle("aktiv", !!auswahl && auswahl.id === id);
      });
      /* Bei Planeten mit gezeigten Monden treten alle anderen Körper zurück,
         damit kein Mond durch Nachbarplaneten oder den Gürtel läuft */
      svg.classList.toggle("mit-monden", !!auswahl && !!MONDE[auswahl.id]);
      KOERPER.forEach(function (k) {
        if (k.element) k.element.classList.toggle("gewaehlt", k === auswahl);
      });
    }

    function mitUebergang(aenderung) {
      if (document.startViewTransition && !wenigBewegung) {
        document.startViewTransition(aenderung);
      } else {
        aenderung();
      }
    }

    function zeigeInfo(k) {
      info.innerHTML = "";

      var schliessen = h("button", "info-schliessen", "×");
      schliessen.type = "button";
      schliessen.setAttribute("aria-label", "Zurück zur Übersicht");
      schliessen.addEventListener("click", beende);

      var titel = h("h2");
      var punkt = h("span", "info-punkt");
      punkt.style.background = MIT_BILD[k.id]
        ? "url(\"" + BILDER + k.id + ".jpg\") center / cover"
        : k.id === "sonne"                 /* 125 %: nur die Scheibe, ohne den Rand des Bildes */
        ? "url(\"" + BILDER + "sonne.webp\") center / " + SONNE_HALB * 100 + "%"
        : "radial-gradient(circle at 35% 35%, " + k.farben[0] + ", " + k.farben[1] + ")";
      titel.append(punkt, document.createTextNode(k.name));

      var daten = h("dl", "info-daten");
      k.daten.forEach(function (paar) {
        var zelle = h("div", "kennzahl");
        zelle.append(h("dt", null, paar[0]), h("dd", null, paar[1]));
        daten.append(zelle);
      });

      var fakten = h("ul", "info-fakten");
      k.fakten.forEach(function (f) { fakten.append(h("li", null, f)); });

      info.append(schliessen, h("p", "oberzeile", k.art), titel, h("p", "info-kurz", k.kurz),
                  daten, h("h3", null, "Wusstest du?"), fakten);

      /* Verweise: zuerst das 3D-Modell (fliegt gleich zum gewählten Körper),
         dann Themenseiten – nur, wenn sie schon online sind */
      var ziele = [{
        titel: k.guertel ? "Sonnensystem in Echtzeit (3D-Modell)" : k.name + " aus der Nähe: Sonnensystem in Echtzeit (3D-Modell)",
        datei: "themen/universum/sonnensystem.html" + (k.guertel ? "" : "#" + k.id)
      }];
      (k.themen || []).forEach(function (id) {
        var t = findeThema(id);
        if (t && t.status === "online") ziele.push(t);
      });
      if (ziele.length > 0) {
        var kasten = h("div", "info-links");
        kasten.append(h("h3", null, "Mehr dazu"));
        var liste = h("ul");
        ziele.forEach(function (z) {
          var li = h("li");
          var a = h("a", null, z.titel);
          a.href = z.datei;
          li.append(a);
          liste.append(li);
        });
        kasten.append(liste);
        info.append(kasten);
      }

      /* Blättern */
      var n = KOERPER.length, i = KOERPER.indexOf(k);
      var vorher = KOERPER[(i - 1 + n) % n], nachher = KOERPER[(i + 1) % n];
      var nav = h("div", "info-nav");
      var zurueck = h("button", null, "← " + vorher.name);
      var weiter = h("button", null, nachher.name + " →");
      zurueck.type = weiter.type = "button";
      zurueck.addEventListener("click", function () { waehle(vorher.id); });
      weiter.addEventListener("click", function () { waehle(nachher.id); });
      nav.append(zurueck, weiter);
      info.append(nav);

      info.append(h("p", "info-fussnote",
        "Im Modell sind Größen und Abstände nicht maßstabsgetreu. Die Umlaufzeiten stehen aber im echten Verhältnis zueinander." +
        (MONDE[k.id] ? " Von den Monden siehst du nur die bekanntesten, ihre Stellung ist nicht die von heute." : "")));

      /* Einblend-Animation neu starten */
      info.classList.remove("neu");
      void info.offsetWidth;
      info.classList.add("neu");
    }

    function waehle(id) {
      var k = nachId[id];
      if (!k) return;
      if (auswahl === k) return;
      var warGeschlossen = !auswahl;
      var aenderung = function () {
        auswahl = k;
        hero.classList.add("erkunden");
        zeigeInfo(k);
        markiereAuswahl();
      };
      if (warGeschlossen) mitUebergang(aenderung); else aenderung();
    }

    function beende() {
      if (!auswahl) return;
      var vorher = auswahl;
      var fokusImKasten = info.contains(document.activeElement);
      mitUebergang(function () {
        auswahl = null;
        hero.classList.remove("erkunden");
        markiereAuswahl();
      });
      if (fokusImKasten) {
        var ziel = svg.querySelector('[data-id="' + vorher.id + '"][tabindex]');
        if (ziel) ziel.focus();
      }
    }

    function blaettere(richtung) {
      if (!auswahl) return;
      var n = KOERPER.length, i = KOERPER.indexOf(auswahl);
      waehle(KOERPER[(i + richtung + n) % n].id);
    }

    /* -------------------------------------------------------------------
       Ereignisse
       ------------------------------------------------------------------- */
    function idAus(ziel) {
      var e = ziel && ziel.closest ? ziel.closest("[data-id]") : null;
      return e ? e.getAttribute("data-id") : null;
    }

    svg.addEventListener("pointerover", function (ev) {
      var id = idAus(ev.target);
      setzeHover(id ? nachId[id] : null);
    });
    svg.addEventListener("pointerleave", function () { setzeHover(null); });
    svg.addEventListener("focusin", function (ev) {
      var id = idAus(ev.target);
      if (id) setzeHover(nachId[id]);
    });
    svg.addEventListener("focusout", function () { setzeHover(null); });

    /* Mit dem Finger trifft man kleine Planeten schlecht: In der Übersicht
       zählt deshalb der nächste Körper bis 16 Pixel neben dem Tipp. */
    function naechsterKoerper(ev) {
      var feld = svg.getBoundingClientRect(), proPixel = kamera.w / feld.width;
      var x = kamera.x - kamera.w / 2 + (ev.clientX - feld.left) * proPixel;
      var y = kamera.y - kamera.w / 2 + (ev.clientY - feld.top) * proPixel;
      var bester = null, abstand = 16 * proPixel;
      KOERPER.forEach(function (k) {
        if (k.guertel) return;
        var d = Math.hypot(k.pos.x - x, k.pos.y - y) - k.radius;
        if (d < abstand) { abstand = d; bester = k.id; }
      });
      return bester;
    }

    svg.addEventListener("click", function (ev) {
      var id = idAus(ev.target);
      if (mitFinger && !auswahl && !ev.target.classList.contains("treffer")) id = naechsterKoerper(ev) || id;
      if (id) waehle(id);
      else beende();
    });
    svg.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var id = idAus(ev.target);
      if (!id) return;
      ev.preventDefault();
      waehle(id);
    });
    document.addEventListener("keydown", function (ev) {
      if (!auswahl) return;
      var elementTyp = ev.target && ev.target.tagName;
      if (elementTyp === "INPUT" || elementTyp === "TEXTAREA") return;
      if (ev.key === "Escape") beende();
      else if (ev.key === "ArrowRight") blaettere(1);
      else if (ev.key === "ArrowLeft") blaettere(-1);
    });

    /* Größe merken (für pixelgenaue Beschriftung) */
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { svgBreite = svg.clientWidth || svgBreite; }).observe(svg);
    }

    /* Nur rechnen, wenn das Modell zu sehen ist */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (eintraege) {
        sichtbar = eintraege[0].isIntersecting;
        if (sichtbar) starte(); else stoppe();
      }).observe(svg);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stoppe(); else starte();
    });

    aktualisierePositionen();
    zeichne();
    starte();
  }

  document.addEventListener("DOMContentLoaded", baue);
})();
