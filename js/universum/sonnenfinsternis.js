
(function () {
  "use strict";

  var GRAD = Math.PI / 180;
  var R_ERDE = 6378.137;               // km, Äquatorradius
  var E2 = 0.00669438;                 // Quadrat der Exzentrizität des Ellipsoids
  var ABPL = Math.sqrt(1 - E2);        // b/a = 0,99664719
  var K_MOND = 0.272281;               // Mondradius in Erdradien (Wert der NASA für den Kernschatten)

  /* ---------------------------------------------------------------------
     Die Finsternisse: Besselsche Elemente von F. Espenak (NASA GSFC,
     eclipse.gsfc.nasa.gov/SEbeselm/…/SE<Jahr><Mon><Tag>Tbeselm.html),
     t0 in Stunden TDT, gültig t0 ± 3 h, dT = ΔT in s, jd = Julianisches
     Datum (TDT) der größten Finsternis. nasa: Kontrollwerte der NASA für
     die größte Finsternis (Breite, Länge, Dauer in s, Pfadbreite in km).
     Eine weitere Finsternis ist nur ein weiterer Eintrag (dazu Orte und
     Texte in ORTE_JE und TEXTE weiter unten).
     --------------------------------------------------------------------- */
  var FINSTERNISSE = [
    { id: "1999", tag: [1999, 8, 11], t0: 11, dT: 63.7, jd: 2451401.961216,
      x: [0.070042, 0.5443035, -0.0000406, -0.0000081], y: [0.502841, -0.1184929, -0.0001158, 0.0000017],
      d: [15.32734, -0.012035, -0.000003], l1: [0.542469, 0.0001168, -0.0000117], l2: [-0.003650, 0.0001163, -0.0000116],
      mu: [343.68741, 15.002982], tf1: 0.0046129, tf2: 0.0045900, nasa: null },
    { id: "2017", tag: [2017, 8, 21], t0: 18, dT: 68.4, jd: 2457987.268521,
      x: [-0.129576, 0.5406409, -0.0000293, -0.0000081], y: [0.485417, -0.1416394, -0.0000905, 0.0000021],
      d: [11.86697, -0.013622, -0.000002], l1: [0.542112, 0.0001241, -0.0000118], l2: [-0.004025, 0.0001235, -0.0000117],
      mu: [89.24545, 15.003937], tf1: 0.0046222, tf2: 0.0045992, nasa: [36.967, -87.672, 160.1, 114.7] },
    { id: "2024", tag: [2024, 4, 8], t0: 18, dT: 70.6, jd: 2460409.262835,
      x: [-0.318157, 0.5117105, 0.0000326, -0.0000085], y: [0.219747, 0.2709586, -0.0000594, -0.0000047],
      d: [7.58620, 0.014844, -0.000002], l1: [0.535813, 0.0000618, -0.0000128], l2: [-0.010274, 0.0000615, -0.0000127],
      mu: [89.59122, 15.004084], tf1: 0.0046683, tf2: 0.0046450, nasa: [25.287, -104.138, 268.1, 197.5] },
    { id: "2026", tag: [2026, 8, 12], t0: 18, dT: 71.4, jd: 2461265.241032,
      x: [0.475593, 0.5189288, -0.0000773, -0.0000088], y: [0.771161, -0.2301664, -0.0001245, 0.0000037],
      d: [14.79667, -0.012065, -0.000003], l1: [0.537954, 0.0000940, -0.0000121], l2: [-0.008142, 0.0000935, -0.0000121],
      mu: [88.74776, 15.003093], tf1: 0.0046141, tf2: 0.0045911, nasa: [65.225, -25.228, 138.2, 294.0] },
    { id: "2027", tag: [2027, 8, 2], t0: 10, dT: 71.7, jd: 2461619.922100,
      x: [-0.019645, 0.5447105, -0.0000444, -0.0000091], y: [0.160063, -0.2111569, -0.0001217, 0.0000037],
      d: [17.76247, -0.010181, -0.000004], l1: [0.530596, 0.0000138, -0.0000128], l2: [-0.015464, 0.0000137, -0.0000128],
      mu: [328.42249, 15.002093], tf1: 0.0046064, tf2: 0.0045834, nasa: [25.505, 33.183, 382.6, 257.7] },
    { id: "2028", tag: [2028, 7, 22], t0: 3, dT: 72.1, jd: 2461974.622673,
      x: [-0.154300, 0.5449941, -0.0000226, -0.0000095], y: [-0.586380, -0.1746077, -0.0001022, 0.0000029],
      d: [20.18231, -0.007974, -0.000005], l1: [0.535236, -0.0000859, -0.0000123], l2: [-0.010847, -0.0000854, -0.0000122],
      mu: [223.37866, 15.001018], tf1: 0.0046016, tf2: 0.0045786, nasa: [-15.573, 126.707, 309.7, 230.2] },
    { id: "2045", tag: [2045, 8, 12], t0: 18, dT: 88.3, jd: 2468205.237946,
      x: [0.240770, 0.5332154, -0.0000532, -0.0000085], y: [0.124136, -0.2388140, -0.0000965, 0.0000042],
      d: [14.67394, -0.012107, -0.000003], l1: [0.530942, -0.0000029, -0.0000128], l2: [-0.015120, -0.0000029, -0.0000128],
      mu: [88.76047, 15.003172], tf1: 0.0046137, tf2: 0.0045907, nasa: [25.915, -78.535, 365.7, 255.6] },
    { id: "2079", tag: [2079, 5, 1], t0: 11, dT: 155.2, jd: 2480519.951537,
      x: [-0.276832, 0.5302500, 0.0000660, -0.0000087], y: [0.869994, 0.2314249, -0.0001394, -0.0000040],
      d: [15.20186, 0.011980, -0.000003], l1: [0.534685, -0.0000680, -0.0000127], l2: [-0.011396, -0.0000677, -0.0000126],
      mu: [345.71423, 15.002513], tf1: 0.0046410, tf2: 0.0046179, nasa: null },
    { id: "2081", tag: [2081, 9, 3], t0: 9, dT: 160.5, jd: 2481375.880215,
      x: [0.094036, 0.5156432, -0.0000268, -0.0000087], y: [0.332623, -0.2740713, -0.0000606, 0.0000048],
      d: [7.22193, -0.014687, -0.000002], l1: [0.532073, -0.0000041, -0.0000129], l2: [-0.013995, -0.0000041, -0.0000128],
      mu: [315.18860, 15.004697], tf1: 0.0046341, tf2: 0.0046110, nasa: null }
  ];
  /* ---------------------------------------------------------------------
     Orte je Finsternis: Breite, Länge (Osten positiv), utc = Stunden vor der
     Weltzeit an diesem Tag (fest eingetragen, weil die Zeitzonen-Daten der
     Browser für ferne Jahre nicht überall gleich sind), kul = gezeichnete
     Kulisse (js/universum/finsternis-kulissen.js). Der erste Ort ist der, an
     dem die Seite einsteigt.
     Geprüft 2026-12-30 (dabei berichtigt): Sommerzeit in Ägypten 2027 (seit 2023 wieder eingeführt, also
     UTC+3); Marokko UTC+0 (seit Herbst 2026 ohne dauernde Sommerzeit, laut Zeitzonen-Datenbank 2026f); 2045, 2079 und 2081
     nach der heutigen Zeitrechnung (mit Sommerzeit).
     --------------------------------------------------------------------- */
  var FFM = { id: "frankfurt", name: "Frankfurt", land: "Deutschland", lat: 50.11, lon: 8.68, utc: 2, kul: { art: "stadt", motiv: "frankfurt" } };
  var NYC = { id: "newyork", name: "New York", land: "USA", lat: 40.70, lon: -74.00, utc: -4, kul: { art: "stadt", motiv: "newyork" } };
  var MADRID = { id: "madrid", name: "Madrid", land: "Spanien", lat: 40.42, lon: -3.70, utc: 2, kul: { art: "stadt", motiv: "madrid" } };
  var ORTE_JE = {
    "1999": [
      { id: "stuttgart", name: "Stuttgart", land: "Deutschland", lat: 48.775, lon: 9.18, utc: 2, kul: { art: "stadt", motiv: "stuttgart" } },
      { id: "muenchen", name: "München", land: "Deutschland", lat: 48.137, lon: 11.575, utc: 2, kul: { art: "stadt", motiv: "muenchen" } },
      { id: "gaisberg", name: "Gaisberg", land: "bei Salzburg, Österreich", lat: 47.805, lon: 13.112, utc: 2, kul: { art: "berg", schnee: 3.2, wald: [52, 84, 58], kreuz: "holz", gipfel: 7 } },
      { id: "plattensee", name: "Plattensee", land: "Ungarn", lat: 46.91, lon: 17.89, utc: 2, kul: { art: "see", huegel: 1.4 } },
      { id: "bukarest", name: "Bukarest", land: "Rumänien", lat: 44.43, lon: 26.10, utc: 3, kul: { art: "stadt", stil: "eu", hoch: 4.2 } },
      { id: "cornwall", name: "Cornwall", land: "England", lat: 50.12, lon: -5.53, utc: 1, kul: { art: "kueste", klippen: true, motiv: "leuchtturm", boden: "gras" } },
      FFM
    ],
    "2017": [
      { id: "grandteton", name: "Grand Teton", land: "Wyoming, USA", lat: 43.741, lon: -110.802, utc: -6, kul: { art: "berg", schnee: 2.2, wald: [44, 72, 52], steinmann: true, gipfel: 9 } },
      { id: "nashville", name: "Nashville", land: "Tennessee, USA", lat: 36.16, lon: -86.78, utc: -5, kul: { art: "stadt", stil: "us", zwillingsspitze: true, hoch: 6 } },
      { id: "salem", name: "Salem", land: "Oregon, USA", lat: 44.94, lon: -123.03, utc: -7, kul: { art: "land", stil: "us", nadel: true, hoch: 3 } },
      { id: "casper", name: "Casper", land: "Wyoming, USA", lat: 42.85, lon: -106.32, utc: -6, kul: { art: "land", stil: "us", steppe: true } },
      { id: "charleston", name: "Charleston", land: "South Carolina, USA", lat: 32.78, lon: -79.93, utc: -4, kul: { art: "kueste", ort: "bunt", palmen: true } },
      NYC
    ],
    "2024": [
      { id: "dallas", name: "Dallas", land: "Texas, USA", lat: 32.78, lon: -96.80, utc: -5, kul: { art: "stadt", motiv: "dallas" } },
      { id: "mazatlan", name: "Mazatlán", land: "Mexiko", lat: 23.24, lon: -106.41, utc: -7, kul: { art: "kueste", palmen: true, hochhaeuser: 4.2 } },
      { id: "indianapolis", name: "Indianapolis", land: "Indiana, USA", lat: 39.77, lon: -86.16, utc: -4, kul: { art: "stadt", stil: "us", hoch: 6 } },
      { id: "cleveland", name: "Cleveland", land: "Ohio, USA", lat: 41.50, lon: -81.69, utc: -4, kul: { art: "stadt", stil: "us", wasser: true, hoch: 6.5 } },
      { id: "whiteface", name: "Whiteface Mountain", land: "New York, USA", lat: 44.366, lon: -73.903, utc: -4, kul: { art: "berg", sanft: true, schnee: -4, wald: [50, 70, 58], waldBis: 1, gipfel: 5 } },
      NYC
    ],
    "2026": [
      { id: "picos", name: "Picos de Europa", land: "Spanien", lat: 43.19, lon: -4.85, utc: 2, kul: { art: "berg", schnee: 4.6, farbe: [156, 152, 146], kreuz: "holz", gipfel: 7 } },
      { id: "reykjavik", name: "Reykjavík", land: "Island", lat: 64.147, lon: -21.94, utc: 0, kul: { art: "stadt", motiv: "reykjavik" } },
      { id: "burgos", name: "Burgos", land: "Spanien", lat: 42.34, lon: -3.70, utc: 2, kul: { art: "land", stil: "eu", kathedrale: true, steppe: true } },
      { id: "valencia", name: "Valencia", land: "Spanien", lat: 39.47, lon: -0.376, utc: 2, kul: { art: "stadt", stil: "mittelmeer", palmen: true, hoch: 3 } },
      { id: "palma", name: "Palma", land: "Mallorca, Spanien", lat: 39.57, lon: 2.65, utc: 2, kul: { art: "kueste", motiv: "kathedrale", stil: "balearen", palmen: true } },
      MADRID, FFM
    ],
    "2027": [
      { id: "luxor", name: "Luxor", land: "Ägypten", lat: 25.687, lon: 32.640, utc: 3, kul: { art: "wueste", tempel: true } },
      { id: "cadiz", name: "Cádiz", land: "Spanien", lat: 36.527, lon: -6.288, utc: 2, kul: { art: "kueste", motiv: "kathedrale", palmen: true, flach: true } },
      { id: "gibraltar", name: "Gibraltar", land: "", lat: 36.14, lon: -5.35, utc: 2, kul: { art: "kueste", motiv: "felsen", palmen: true } },
      { id: "malaga", name: "Málaga", land: "Spanien", lat: 36.721, lon: -4.421, utc: 2, kul: { art: "kueste", hochhaeuser: 3, palmen: true, berge: 4, duerr: true } },
      { id: "tanger", name: "Tanger", land: "Marokko", lat: 35.78, lon: -5.81, utc: 0, kul: { art: "kueste", motiv: "minarett", palmen: true, flach: true, duerr: true } },
      { id: "bengasi", name: "Bengasi", land: "Libyen", lat: 32.12, lon: 20.07, utc: 2, kul: { art: "kueste", motiv: "minarett", palmen: true, flach: true, duerr: true } },
      { id: "dschidda", name: "Dschidda", land: "Saudi-Arabien", lat: 21.49, lon: 39.19, utc: 3, kul: { art: "stadt", stil: "orient", wasser: true, fontaene: true, palmen: true, hoch: 7 } },
      MADRID, FFM
    ],
    "2028": [
      { id: "sydney", name: "Sydney", land: "Australien", lat: -33.86, lon: 151.21, utc: 10, kul: { art: "stadt", motiv: "sydney" } },
      { id: "bluemountains", name: "Blue Mountains", land: "Australien", lat: -33.72, lon: 150.31, utc: 10, kul: { art: "berg", sanft: true, schnee: null, wald: [70, 98, 72], waldBis: 2, farbe: [190, 132, 86], fern: [128, 158, 204], vorn: [176, 122, 82], gipfel: 4 } },
      { id: "kimberley", name: "Kimberley", land: "Westaustralien", lat: -15.49, lon: 128.12, utc: 8, kul: { art: "outback", flaschenbaum: true, klippen: true } },
      { id: "tennantcreek", name: "Tennant Creek", land: "Australien", lat: -19.65, lon: 134.19, utc: 9.5, kul: { art: "outback" } },
      { id: "queenstown", name: "Queenstown", land: "Neuseeland", lat: -45.03, lon: 168.66, utc: 12, kul: { art: "berg", schnee: -1.5, see: true, gipfel: 6.5 } },
      { id: "dunedin", name: "Dunedin", land: "Neuseeland", lat: -45.87, lon: 170.50, utc: 12, kul: { art: "kueste", ort: "bunt", klippen: true, boden: "gras" } },
      { id: "melbourne", name: "Melbourne", land: "Australien", lat: -37.81, lon: 144.96, utc: 10, kul: { art: "stadt", stil: "us", wasser: true, hoch: 7 } }
    ],
    "2045": [
      { id: "orlando", name: "Orlando", land: "Florida, USA", lat: 28.54, lon: -81.38, utc: -4, kul: { art: "stadt", stil: "us", wasser: true, palmen: true, hoch: 5 } },
      { id: "nassau", name: "Nassau", land: "Bahamas", lat: 25.05, lon: -77.35, utc: -4, kul: { art: "kueste", palmen: true, ort: "bunt" } },
      { id: "miami", name: "Miami", land: "Florida, USA", lat: 25.76, lon: -80.19, utc: -4, kul: { art: "stadt", stil: "us", wasser: true, palmen: true, hoch: 8 } },
      { id: "tulsa", name: "Tulsa", land: "Oklahoma, USA", lat: 36.15, lon: -95.99, utc: -5, kul: { art: "stadt", stil: "us", hoch: 6 } },
      { id: "pikespeak", name: "Pikes Peak", land: "Colorado, USA", lat: 38.84, lon: -105.04, utc: -6, kul: { art: "berg", schnee: 3.6, farbe: [172, 134, 114], steinmann: true, gipfel: 5 } },
      { id: "saltlakecity", name: "Salt Lake City", land: "Utah, USA", lat: 40.76, lon: -111.89, utc: -6, kul: { art: "stadt", stil: "us", berge: 6, schnee: 5, hoch: 4.5 } },
      NYC
    ],
    "2079": [
      NYC,
      { id: "montauk", name: "Montauk", land: "Long Island, USA", lat: 41.05, lon: -71.95, utc: -4, kul: { art: "kueste", motiv: "leuchtturm", klippen: true, boden: "gras" } },
      { id: "boston", name: "Boston", land: "Massachusetts, USA", lat: 42.36, lon: -71.06, utc: -4, kul: { art: "stadt", stil: "us", wasser: true, hoch: 6.5 } },
      { id: "halifax", name: "Halifax", land: "Kanada", lat: 44.65, lon: -63.57, utc: -3, kul: { art: "kueste", ort: "bunt", nadel: true, motiv: "leuchtturm" } }
    ],
    "2081": [
      { id: "zugspitze", name: "Zugspitze", land: "Deutschland", lat: 47.421, lon: 10.985, utc: 2, kul: { art: "berg", schnee: 0.2, kreuz: "gold", gipfel: 7.5, farbe: [142, 138, 134] } },
      { id: "konstanz", name: "Konstanz", land: "am Bodensee", lat: 47.66, lon: 9.17, utc: 2, kul: { art: "see", alpen: 3.6, zwiebel: true } },
      { id: "zuerich", name: "Zürich", land: "Schweiz", lat: 47.37, lon: 8.54, utc: 2, kul: { art: "stadt", motiv: "zuerich" } },
      { id: "freiburg", name: "Freiburg", land: "Deutschland", lat: 47.99, lon: 7.85, utc: 2, kul: { art: "stadt", stil: "eu", huegel: 4.5, hoch: 2.4 } },
      { id: "innsbruck", name: "Innsbruck", land: "Österreich", lat: 47.27, lon: 11.39, utc: 2, kul: { art: "stadt", stil: "eu", berge: 12, schnee: 8, hoch: 2.4 } },
      { id: "paris", name: "Paris", land: "Frankreich", lat: 48.86, lon: 2.35, utc: 2, kul: { art: "stadt", motiv: "paris" } },
      { id: "istanbul", name: "Istanbul", land: "Türkei", lat: 41.01, lon: 28.98, utc: 3, kul: { art: "stadt", motiv: "istanbul" } },
      { id: "muenchen", name: "München", land: "Deutschland", lat: 48.137, lon: 11.575, utc: 2, kul: { art: "stadt", motiv: "muenchen" } },
      FFM
    ]
  };
  /* Datum, Gebiet und ein kurzer Steckbrief je Finsternis */
  var TEXTE = {
    "1999": ["11. August 1999", "Europa, von Cornwall bis zum Schwarzen Meer", "Die bisher letzte totale Finsternis über Deutschland. Der Kernschatten zog mittags über Saarbrücken, Karlsruhe, Stuttgart und München. Vielerorts verdeckten Wolken die Sonne, dunkel wurde es trotzdem. Frankfurt lag knapp nördlich des Streifens."],
    "2017": ["21. August 2017", "USA, von Oregon bis South Carolina", "Zum ersten Mal seit 1918 lief der Kernschatten von Küste zu Küste quer durch die USA. Am Fuß des Grand Teton stand die schwarze Sonne über einer der bekanntesten Bergketten des Landes."],
    "2024": ["8. April 2024", "Mexiko, USA, Kanada", "Von Mazatlán am Pazifik über Texas bis nach Neufundland. Im Streifen lagen mehrere Großstädte, darunter Dallas, Indianapolis und Cleveland. New York blieb mit 90 % bedeckter Sonne knapp daneben."],
    "2026": ["12. August 2026", "Grönland, Island, Spanien", "Die erste totale Finsternis in Westeuropa seit 1999. In Spanien stand die Sonne dabei schon tief im Westen, auf Mallorca nur gut zwei Grad über dem Meer. Madrid verfehlte der Schatten um wenige Kilometer."],
    "2027": ["2. August 2027", "Spanien, Nordafrika, Arabien", "Bei Luxor dauert die Totalität über sechs Minuten, so lange wie bei keiner anderen Finsternis bis zum Jahr 2114. Davor läuft der Schatten durch die Straße von Gibraltar und quer durch Nordafrika."],
    "2028": ["22. Juli 2028", "Australien, Neuseeland", "Der Kernschatten zieht mitten über Sydney: fast vier Minuten Dunkelheit über dem Hafen, an einem Winternachmittag um zwei Uhr. Am Abend erreicht er die Südinsel Neuseelands, die Sonne steht dort nur noch zehn Grad hoch."],
    "2045": ["12. August 2045", "USA, Karibik", "Bis zu sechs Minuten Totalität über Florida und den Bahamas. Der Streifen läuft von Kalifornien über Colorado bis in die Karibik und ist mehr als doppelt so breit wie 2017."],
    "2079": ["1. Mai 2079", "Nordosten der USA, Kanada, Grönland", "Sonnenaufgang mit schwarzer Sonne. In New York geht die Sonne schon angeknabbert auf und ist wenige Minuten später ganz verdeckt, kaum mehr als ein Grad über dem Horizont."],
    "2081": ["3. September 2081", "Mitteleuropa, Balkan, Türkei, Arabien", "Die nächste totale Finsternis über Deutschland. Der Streifen läuft über Paris, den Süden Baden-Württembergs und Bayerns, die Schweiz und Österreich. Am Bodensee und auf der Zugspitze dauert die Totalität fast vier Minuten."]
  };
  FINSTERNISSE.forEach(function (f) { f.orte = ORTE_JE[f.id]; f.datum = TEXTE[f.id][0]; f.wo = TEXTE[f.id][1]; f.text = TEXTE[f.id][2]; });

  var T_MIN = -3, T_MAX = 3;           // Gültigkeit in Stunden um t0
  /* Die gewählte Finsternis und was aus ihrem Datum folgt (setzt waehle()) */
  var B = null;
  var T_JH = 0;                        // Jahrhunderte seit J2000 zur größten Finsternis
  var RA_SONNE = 0;                    // Rektaszension der Sonne (Grad, Äquinoktium des Tages)
  var R_SONNE = 0;                     // scheinbarer Sonnenradius (rad), aus dem Abstand Erde–Sonne

  function poly(c, t) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * t + c[i]; return s; }

  /* Elemente zur Zeit t (Stunden nach 10:00 TDT) */
  function elemente(t) {
    var d = poly(B.d, t) * GRAD;
    return { t: t, x: poly(B.x, t), y: poly(B.y, t), d: d, sd: Math.sin(d), cd: Math.cos(d),
      mu: poly(B.mu, t), l1: poly(B.l1, t), l2: poly(B.l2, t) };
  }
  /* Ort auf dem Ellipsoid: Breite und Länge in Grad (Osten positiv) */
  function ort(lat, lon) {
    var u = Math.atan(ABPL * Math.tan(lat * GRAD));
    return { lat: lat, lon: lon, rs: ABPL * Math.sin(u), rc: Math.cos(u) };
  }
  /* Fläche der Sonnenscheibe (Radius 1), die ein Kreis vom Radius a im Abstand s verdeckt, als Anteil */
  function bedeckung(a, s) {
    if (s >= 1 + a) return 0;
    if (s <= Math.abs(a - 1)) return a >= 1 ? 1 : a * a;
    var k1 = Math.acos((s * s + 1 - a * a) / (2 * s)), k2 = Math.acos((s * s + a * a - 1) / (2 * s * a));
    var f = k1 + a * a * k2 - 0.5 * Math.sqrt(Math.max(0, (-s + 1 + a) * (s + 1 - a) * (s - 1 + a) * (s + 1 + a)));
    return f / Math.PI;
  }
  /* Lichtbrechung in der Luft (Sæmundsson): hebt Gestirne nahe am Horizont an, dort um gut ein halbes Grad.
     h = wahre Höhe in rad, Ergebnis in rad. */
  function refraktion(h) {
    var g = h / GRAD;
    if (g < -1.5) return 0;
    return 1.02 / Math.tan((g + 10.3 / (g + 5.11)) * GRAD) / 60 * GRAD;
  }
  /* Was der Ort o zur Zeit der Elemente e sieht */
  function lage(e, o) {
    var H = (e.mu + o.lon - 0.00417807 * B.dT) * GRAD;
    var sH = Math.sin(H), cH = Math.cos(H);
    var xi = o.rc * sH, eta = o.rs * e.cd - o.rc * cH * e.sd, zeta = o.rs * e.sd + o.rc * cH * e.cd;
    var u = e.x - xi, v = e.y - eta, m = Math.sqrt(u * u + v * v);
    var L1 = e.l1 - zeta * B.tf1, L2 = e.l2 - zeta * B.tf2;
    var rS = (L1 + L2) / 2, verh = (L1 - L2) / (L1 + L2), abst = m / rS;
    var phi = o.lat * GRAD, sp = Math.sin(phi), cp = Math.cos(phi);
    var sinh = sp * e.sd + cp * e.cd * cH;
    var bed = bedeckung(verh, abst), hw = Math.asin(Math.max(-1, Math.min(1, sinh)));
    /* Licht: Der Sonnenrand ist dunkler als die Mitte. Bleibt nur eine Sichel am Rand, zählt sie etwa halb. */
    var licht = (1 - bed) * (1 - 0.5 * Math.pow(bed, 4));
    return {
      u: u, v: v, m: m, L1: L1, L2: L2, zeta: zeta, H: H,
      groesse: (L1 - m) / (L1 + L2), verh: verh, abst: abst,
      P: Math.atan2(u, v),
      q: Math.atan2(sH, Math.tan(phi) * e.cd - e.sd * cH),
      hoehe: hw, hoeheS: hw + refraktion(hw),          // wahre Höhe und scheinbare (mit Lichtbrechung)
      az: Math.atan2(-sH * e.cd, cp * e.sd - sp * e.cd * cH),
      bedeckung: bed, licht: licht, total: m < -L2, teil: m < L1
    };
  }

  /* Punkt, an dem die Schattenachse die Erde trifft (Mitte der Totalität), oder null */
  function zentral(t) {
    var e = elemente(t);
    var r1 = Math.sqrt(1 - E2 * e.cd * e.cd), y1 = e.y / r1;
    var b2 = 1 - e.x * e.x - y1 * y1;
    if (b2 <= 0) return null;
    var bb = Math.sqrt(b2), sd1 = e.sd / r1, cd1 = ABPL * e.cd / r1;
    var sp1 = bb * sd1 + y1 * cd1;
    var H = Math.atan2(e.x, bb * cd1 - y1 * sd1);
    var lat = Math.atan(Math.tan(Math.asin(sp1)) / ABPL) / GRAD;
    var lon = H / GRAD - e.mu + 0.00417807 * B.dT;
    lon = ((lon + 540) % 360 + 360) % 360 - 180;
    return { t: t, lat: lat, lon: lon };
  }

  /* Nullstelle von f zwischen a und b (Vorzeichenwechsel vorausgesetzt) */
  function halbiere(f, a, b) {
    var fa = f(a);
    for (var i = 0; i < 46; i++) { var c = 0.5 * (a + b), fc = f(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; }
    return 0.5 * (a + b);
  }
  /* Zeit des kleinsten Abstands zur Schattenachse für den Ort o */
  function zeitMitte(o) {
    var a = T_MIN, b = T_MAX;
    for (var i = 0; i < 60; i++) {
      var c1 = a + (b - a) * 0.382, c2 = a + (b - a) * 0.618;
      if (lage(elemente(c1), o).m < lage(elemente(c2), o).m) b = c2; else a = c1;
    }
    return 0.5 * (a + b);
  }
  /* Ablauf am Ort: Kontakte k1 bis k4 (Stunden nach t0, null wenn es sie nicht gibt), Maximum */
  function ablauf(lat, lon) {
    var o = ort(lat, lon), tm = zeitMitte(o), lm = lage(elemente(tm), o);
    var r = { ort: o, max: tm, groesse: lm.groesse, bedeckung: lm.bedeckung, hoehe: lm.hoehe, verh: lm.verh,
      k1: null, k2: null, k3: null, k4: null, dauer: 0, teil: lm.m < lm.L1, total: lm.m < -lm.L2 };
    function f1(t) { var l = lage(elemente(t), o); return l.m - l.L1; }
    function f2(t) { var l = lage(elemente(t), o); return l.m + l.L2; }
    if (r.teil) {
      if (f1(T_MIN) > 0) r.k1 = halbiere(f1, T_MIN, tm);
      if (f1(T_MAX) > 0) r.k4 = halbiere(f1, tm, T_MAX);
    }
    if (r.total) {
      r.k2 = halbiere(f2, tm - 0.2, tm); r.k3 = halbiere(f2, tm, tm + 0.2);
      r.dauer = (r.k3 - r.k2) * 3600;
    }
    return r;
  }

  function vek(lat, lon) { var p = lat * GRAD, l = lon * GRAD; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; }
  function latlon(v) { return [Math.asin(v[2] / Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])) / GRAD, Math.atan2(v[1], v[0]) / GRAD]; }

  /* Pfad der Totalität: Mittellinie und beide Ränder, ein Punkt je Minute.
     Ränder numerisch: quer zur Mittellinie so weit gehen, bis der Ort gerade
     noch (zu irgendeiner Zeit) im Kernschatten liegt. */
  function pfad() {
    if (B.pfad) return B.pfad;
    var mitte = [], t, z;
    for (t = T_MIN; t <= T_MAX; t += 1 / 60) {
      z = zentral(t);
      if (z && lage(elemente(t), ort(z.lat, z.lon)).hoehe > 2 * GRAD) mitte.push(z);
    }
    function tiefe(v, t0) {            // größte Tiefe im Kernschatten um die Zeit t0 (> 0: total)
      var ll = latlon(v), o = ort(ll[0], ll[1]), a = t0 - 0.25, b = t0 + 0.25;
      function g(tt) { var l = lage(elemente(tt), o); return -l.L2 - l.m; }
      for (var i = 0; i < 30; i++) { var c1 = a + (b - a) * 0.382, c2 = a + (b - a) * 0.618; if (g(c1) > g(c2)) b = c2; else a = c1; }
      return g(0.5 * (a + b));
    }
    var nord = [], sued = [];
    for (var i = 0; i < mitte.length; i++) {
      var c = vek(mitte[i].lat, mitte[i].lon);
      var a = mitte[Math.max(0, i - 1)], b = mitte[Math.min(mitte.length - 1, i + 1)];
      var va = vek(a.lat, a.lon), vb = vek(b.lat, b.lon), tg = [vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]];
      var n = [c[1] * tg[2] - c[2] * tg[1], c[2] * tg[0] - c[0] * tg[2], c[0] * tg[1] - c[1] * tg[0]];
      var nl = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
      n = [n[0] / nl, n[1] / nl, n[2] / nl];
      [1, -1].forEach(function (vz) {
        var tm = mitte[i].t;
        function p(s) { var cs = Math.cos(s), sn = Math.sin(s) * vz; return [cs * c[0] + sn * n[0], cs * c[1] + sn * n[1], cs * c[2] + sn * n[2]]; }
        var s = halbiere(function (ss) { return tiefe(p(ss), tm); }, 0, 0.12);
        var ll = latlon(p(s));
        (vz > 0 ? nord : sued).push({ lat: ll[0], lon: ll[1], s: s });
      });
    }
    /* n zeigt links von der Zugrichtung; der Schatten zieht nach Osten, links ist also Norden */
    B.pfad = { mitte: mitte, nord: nord, sued: sued };
    return B.pfad;
  }
  /* Breite des Pfads (km) und Tempo des Schattens über Grund (km/s) zur Zeit t */
  function schatten(t) {
    var p = pfad(), i = Math.round((t - p.mitte[0].t) * 60);
    if (i < 1 || i >= p.mitte.length - 1) return null;
    var a = p.mitte[i - 1], b = p.mitte[i + 1], va = vek(a.lat, a.lon), vb = vek(b.lat, b.lon);
    var w = Math.acos(Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
    return { breite: (p.nord[i].s + p.sued[i].s) * R_ERDE, tempo: w * R_ERDE / 120, mitte: p.mitte[i] };
  }

  /* Richtung zur Sonne im erdfesten System (x: 0° Länge am Äquator, z: Nordpol) und Mond */
  function sonnenRichtung(e) {
    var l = -(e.mu - 0.00417807 * B.dT) * GRAD;
    return [e.cd * Math.cos(l), e.cd * Math.sin(l), e.sd];
  }
  /* Mondmittelpunkt in Erdradien, erdfest. Abstand von der Fundamentalebene aus dem Kernschattenkegel. */
  function mondOrt(e) {
    var z = (e.l2 + K_MOND / Math.cos(Math.atan(B.tf2))) / B.tf2;
    var k = sonnenRichtung(e), l = -(e.mu - 0.00417807 * B.dT) * GRAD;
    var ost = [-Math.sin(l), Math.cos(l), 0];
    var nordv = [-e.sd * Math.cos(l), -e.sd * Math.sin(l), e.cd];
    return { ort: [e.x * ost[0] + e.y * nordv[0] + z * k[0], e.x * ost[1] + e.y * nordv[1] + z * k[1], e.x * ost[2] + e.y * nordv[2] + z * k[2]],
      fuss: [e.x * ost[0] + e.y * nordv[0], e.x * ost[1] + e.y * nordv[1], e.x * ost[2] + e.y * nordv[2]], achse: k, abstand: z };
  }

  /* ----- Planeten: Näherungselemente des JPL (a, e, I, L, ϖ, Ω und Änderung je Jahrhundert) -----
     hell: Helligkeit nach Müller (Meeus, Astronomical Algorithms, Kap. 41):
     V = hell[0] + 5 lg(r·Δ) + hell[1]·i + hell[2]·i² + hell[3]·i³, Phasenwinkel i in Grad. */
  var PLANETEN = [
    { name: "Merkur", hell: [-0.42, 0.0380, -0.000273, 0.000002], el: [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593], rate: [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081] },
    { name: "Venus", hell: [-4.40, 0.0009, 0.000239, -0.00000065], el: [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], rate: [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418] },
    { name: "Mars", hell: [-1.52, 0.016, 0, 0], el: [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891], rate: [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343] },
    { name: "Jupiter", hell: [-9.40, 0.005, 0, 0], el: [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], rate: [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106] },
    { name: "Saturn", hell: [-8.88, 0, 0, 0], el: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], rate: [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794] }
  ];
  var ERDBAHN = { el: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0], rate: [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0] };
  function helio(p, T) {
    var a = p.el[0] + p.rate[0] * T, ex = p.el[1] + p.rate[1] * T, I = (p.el[2] + p.rate[2] * T) * GRAD;
    var L = p.el[3] + p.rate[3] * T, wq = p.el[4] + p.rate[4] * T, Om = (p.el[5] + p.rate[5] * T) * GRAD;
    var w = wq * GRAD - Om, M = ((L - wq) % 360) * GRAD, E = M;
    for (var i = 0; i < 12; i++) E = E - (E - ex * Math.sin(E) - M) / (1 - ex * Math.cos(E));
    var xs = a * (Math.cos(E) - ex), ys = a * Math.sqrt(1 - ex * ex) * Math.sin(E);
    var cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(Om), sO = Math.sin(Om), cI = Math.cos(I), sI = Math.sin(I);
    return [(cw * cO - sw * sO * cI) * xs + (-sw * cO - cw * sO * cI) * ys,
            (cw * sO + sw * cO * cI) * xs + (-sw * sO + cw * cO * cI) * ys,
            sw * sI * xs + cw * sI * ys];
  }
  /* Präzession in Näherung: J2000 → Äquinoktium des Tages (die Besselschen Elemente d und μ gelten für den Tag) */
  function praezession(ra, dek, T) {
    var j = T * 100, a = ra * GRAD, d = dek * GRAD;
    return { ra: ((ra + j * (0.0128123 + 0.0055675 * Math.sin(a) * Math.tan(d))) % 360 + 360) % 360, dek: dek + j * 0.0055675 * Math.cos(a) };
  }
  /* Rektaszension und Deklination (Grad, Äquinoktium des Tages) von der Erde aus, Abstand von der
     Erde (AE) und bei Planeten die Helligkeit (mag); ohne Planet: die Sonne */
  function planetOrt(p, T) {
    var e = helio(ERDBAHN, T), q = p ? helio(p, T) : [0, 0, 0];
    var x = q[0] - e[0], y = q[1] - e[1], z = q[2] - e[2], eps = 23.43928 * GRAD;
    var ye = y * Math.cos(eps) - z * Math.sin(eps), ze = y * Math.sin(eps) + z * Math.cos(eps);
    var r = praezession(((Math.atan2(ye, x) / GRAD) + 360) % 360, Math.atan2(ze, Math.sqrt(x * x + ye * ye)) / GRAD, T);
    r.abstand = Math.sqrt(x * x + y * y + z * z);
    if (p) {
      var rs = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]), re = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
      var i = Math.acos(Math.max(-1, Math.min(1, (rs * rs + r.abstand * r.abstand - re * re) / (2 * rs * r.abstand)))) / GRAD;
      r.mag = p.hell[0] + 5 * Math.log(rs * r.abstand) / Math.LN10 + p.hell[1] * i + p.hell[2] * i * i + p.hell[3] * i * i * i;
    }
    return r;
  }
  /* Finsternis wählen (Eintrag aus FINSTERNISSE oder seine id): setzt B und alles, was am Datum hängt */
  function waehle(f) {
    if (typeof f === "string") f = FINSTERNISSE.filter(function (q) { return q.id === f; })[0];
    B = f;
    T_JH = (f.jd - 2451545.0) / 36525;
    var s = planetOrt(null, T_JH);
    RA_SONNE = s.ra;
    R_SONNE = 959.63 / 3600 * GRAD / s.abstand;      // 959,63″ in 1 AE Abstand
    return f;
  }
  waehle("2027");

  /* Die hellsten Sterne: Name, Rektaszension (Stunden), Deklination (Grad, beides J2000), Helligkeit (mag), Farbe 0 blau … 1 rot */
  var STERNE = [
    ["Sirius", 6.7525, -16.716, -1.46, 0.2], ["Canopus", 6.3992, -52.696, -0.74, 0.4], ["Arktur", 14.2610, 19.182, -0.05, 0.8],
    ["Wega", 18.6156, 38.784, 0.03, 0.2], ["Capella", 5.2782, 45.998, 0.08, 0.6], ["Rigel", 5.2423, -8.202, 0.13, 0.1],
    ["Prokyon", 7.6550, 5.225, 0.34, 0.45], ["Beteigeuze", 5.9195, 7.407, 0.5, 1], ["Aldebaran", 4.5987, 16.509, 0.86, 0.9],
    ["Pollux", 7.7553, 28.026, 1.14, 0.75], ["Kastor", 7.5767, 31.888, 1.58, 0.25], ["Regulus", 10.1395, 11.967, 1.35, 0.15],
    ["Spica", 13.4199, -11.161, 0.97, 0.05], ["Atair", 19.8464, 8.868, 0.76, 0.3], ["Deneb", 20.6905, 45.280, 1.25, 0.25],
    ["Antares", 16.4901, -26.432, 1.06, 1], ["Bellatrix", 5.4189, 6.350, 1.64, 0.05], ["Elnath", 5.4382, 28.608, 1.65, 0.1],
    ["Alhena", 6.6285, 16.399, 1.93, 0.25], ["Dubhe", 11.0621, 61.751, 1.79, 0.7], ["Alkaid", 13.7923, 49.313, 1.86, 0.1],
    ["Alioth", 12.9005, 55.960, 1.77, 0.25], ["Mirfak", 3.4054, 49.861, 1.8, 0.5], ["Menkalinan", 5.9921, 44.947, 1.9, 0.25]
  ];
  /* Höhe und Azimut (rad) eines Gestirns (ra, dek in Grad, Äquinoktium des Tages) am Ort, wenn die Sonne den Stundenwinkel H hat */
  function horizont(ra, dek, lat, H) {
    var h = H + (RA_SONNE - ra) * GRAD, p = lat * GRAD, d = dek * GRAD;
    var sh = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h);
    return { hoehe: Math.asin(sh), az: Math.atan2(-Math.sin(h) * Math.cos(d), Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h)) };
  }

  var FinsternisPhysik = {
    FINSTERNISSE: FINSTERNISSE, waehle: waehle, aktuell: function () { return { B: B, T_JH: T_JH, RA_SONNE: RA_SONNE, R_SONNE: R_SONNE }; },
    R_ERDE: R_ERDE, elemente: elemente, ort: ort, lage: lage, bedeckung: bedeckung, refraktion: refraktion,
    zentral: zentral, ablauf: ablauf, pfad: pfad, schatten: schatten, sonnenRichtung: sonnenRichtung, mondOrt: mondOrt,
    PLANETEN: PLANETEN, planetOrt: planetOrt, praezession: praezession, STERNE: STERNE, horizont: horizont
  };
  if (typeof module !== "undefined" && module.exports) module.exports = FinsternisPhysik;
  if (typeof window === "undefined") return;
  window.FinsternisPhysik = FinsternisPhysik;
  var THREE = window.THREE, U = window.Universum3D;
  if (!THREE || !U) return;
  var F = null;                        // die gewählte Finsternis (Eintrag aus FINSTERNISSE)

  var K = window.FinsternisKulissen;
  if (!K) return;
  var TEMPI = [["auto", "Automatik"], ["1", "Echtzeit"], ["60", "60-fach"], ["600", "600-fach"]];
  var BLICKE = {
    boden: [["ort", "Vor Ort"], ["nah", "Sonne nah"], ["himmel", "Ganzer Himmel"], ["rund", "Rundblick"]],
    all: [["erde", "Erde"], ["folgen", "Schatten folgen"], ["mond", "Erde und Mond"]]
  };
  var FOV_ALL = 35 * GRAD;
  var N_OBJ = STERNE.length + PLANETEN.length;

  var VOLLBILD_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

  /* ---------------------------------------------------------------------
     Himmel am Boden. Für jeden Bildpunkt: Blickrichtung r (x Osten, y Norden,
     z oben) und der Versatz o zur Sonnenmitte in Sonnenradien (erste Achse
     in Richtung wachsenden Azimuts, zweite zum Zenit). Abbildung: bis etwa
     75° Bildwinkel wie eine gewöhnliche Kamera (gerader Horizont), darüber
     gleitend stereografisch (wie ein Fischauge, das Kreise rund lässt),
     damit auch ein Bildwinkel über 100° noch gut aussieht. Abstand von der
     Bildmitte = tan(θ/uProj) / uTanH mit uProj = 1 … 2 und
     uTanH = tan(Bildwinkel/(2·uProj)).
     Echt: Größe und Lage von Sonne und Mond, Randverdunkelung der Sonne.
     Gezeichnet: Korona, Protuberanzen, Mondrand-Relief, Himmelsfarben und
     die Kulisse des Orts (uKul Farbe mit Deckkraft, vormultipliziert;
     uKulLicht Fenster und Laternen; beides aus finsternis-kulissen.js).
     Unter dem Horizont liegt ein ebener Boden: fester Grund (zwei Farben,
     Körnung, Pflasterfugen) oder Wasser, das Himmel und Kulisse spiegelt.
     uRund = 1: kleines Bild „durch die Finsternisbrille“ (nur die Sonne).
     --------------------------------------------------------------------- */
  var BODEN_FS = [
    "precision highp float;",
    "#define N_OBJ " + N_OBJ,
    "#define ALT0 " + (K.ALT_MIN * GRAD).toFixed(7),
    "#define SPANNE " + ((K.ALT_MAX - K.ALT_MIN) * GRAD).toFixed(7),
    "varying vec2 vUv;",
    "uniform vec3 uVor, uRechts, uOben, uSonne, uEaz, uEup, uSonnenFarbe, uBodenA, uBodenB;",
    "uniform float uTanH, uProj, uSeite, uRs, uVerh, uKorona, uFilter, uTag, uTagK, uTotal, uDreh, uPix, uPixW, uGlanz, uRund;",
    "uniform float uWolken, uZeit, uBaender, uBodenArt, uFern; uniform vec2 uWolkenOrt, uBandRicht, uSchXi, uSchL; uniform vec4 uSchJ;",
    "uniform float uTief, uGegen, uKulAz, uKulAn, uWasserAn, uWasser, uAuge, uKorn, uFugen, uLampen, uScharf;",
    "uniform vec2 uMond, uGlanzOrt, uSonneAz, uKulRicht;",
    "uniform sampler2D uKul, uKulLicht;",
    "uniform vec4 uObj[N_OBJ]; uniform vec3 uObjFarbe[N_OBJ];",
    "float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }",
    "float rau(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);",
    "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }",
    "float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * rau(p); p = p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }",
    /* Anteil des Sonnenlichts im Abstand m (Erdradien) von der Schattenachse: dieselbe Rechnung wie lage() im Rechenkern */
    "float lichtBei(float m) {",
    "  float rs = 0.5 * (uSchL.x + uSchL.y), a = (uSchL.x - uSchL.y) / (uSchL.x + uSchL.y), s = max(m / rs, 1e-4), bed = 0.0;",
    "  if (s < 1.0 + a) {",
    "    if (s <= a - 1.0) bed = 1.0;",
    "    else {",
    "      float k1 = acos(clamp((s * s + 1.0 - a * a) / (2.0 * s), -1.0, 1.0)), k2 = acos(clamp((s * s + a * a - 1.0) / (2.0 * s * a), -1.0, 1.0));",
    "      bed = (k1 + a * a * k2 - 0.5 * sqrt(max(0.0, (-s + 1.0 + a) * (s + 1.0 - a) * (s - 1.0 + a) * (s + 1.0 + a)))) / 3.14159265;",
    "    }",
    "  }",
    "  return (1.0 - bed) * (1.0 - 0.5 * pow(bed, 4.0));",
    "}",
    /* Himmel ohne Sonnenscheibe. Bei tiefer Sonne (uTief) färbt sich der Horizont zur Sonne hin warm.
       Die Luft, die man in Richtung r sieht, liegt in etwa 9 km Höhe und damit bis zu 300 km entfernt, also an
       einer anderen Stelle im Mondschatten als man selbst: uSchJ rechnet den Weg am Boden (Osten, Norden) in
       die Fundamentalebene um. So kommt der Kernschatten kurz vor der Totalität als dunkle Wand aus dem
       Westen und zieht danach nach Osten ab, und am Horizont leuchtet die Luft außerhalb des Schattens. */
    "vec3 himmelFarbe(vec3 r, float aureole) {",
    "  float hh = clamp(r.z, 0.0, 1.0);",
    "  float nah = 0.5 + 0.5 * dot(normalize(r.xy + 1e-5), uSonneAz);",
    "  vec2 dv = r.xy / max(r.z, 0.03) * 0.00141 * uFern;",
    "  float li = lichtBei(length(uSchXi + vec2(dot(uSchJ.xy, dv), dot(uSchJ.zw, dv))));",
    "  float tagDort = pow(li + 0.0005, 0.33) * uTagK, mehr = max(tagDort - uTag, 0.0), tag = min(tagDort, uTag);",
    "  float aussen = smoothstep(0.0, 0.02, li);",
    "  vec3 zen = mix(vec3(0.11, 0.27, 0.63), vec3(0.10, 0.17, 0.42), uTief);",
    "  vec3 hor = mix(vec3(0.61, 0.75, 0.93), mix(vec3(0.56, 0.57, 0.70), vec3(1.0, 0.63, 0.33), pow(nah, 3.0)), uTief);",
    "  vec3 h = mix(hor, zen, pow(hh, 0.42));",
    /* zur Sonne hin ist der Himmel heller (Streuung nach vorn), am Horizont liegt ein heller Dunststreifen */
    "  float cs = max(dot(r, uSonne), 0.0);",
    "  h += vec3(1.0, 0.95, 0.86) * (0.09 * pow(cs, 10.0) + 0.045 * cs * cs) * (1.0 - 0.6 * uTief);",
    "  h = mix(h, vec3(0.83, 0.88, 0.95), exp(-hh * 16.0) * 0.32 * (1.0 - uTief));",
    "  h = (h + vec3(1.0, 0.96, 0.88) * aureole) * tag + h * vec3(1.2, 0.62, 0.30) * mehr * 0.55;",
    /* Totalität: Rundum am Horizont leuchtet es wie bei Sonnenuntergang, denn dort scheint die Sonne noch */
    "  vec3 ring = vec3(1.0, 0.56, 0.24) * exp(-hh * 10.0) * 0.55 + vec3(0.95, 0.80, 0.55) * exp(-hh * 4.0) * 0.16;",
    "  h += (ring * (0.30 + 0.70 * aussen) + vec3(0.016, 0.028, 0.070) * (1.0 - 0.4 * hh)) * uTotal;",
    /* Wolken (gezeichnet), nie vor der Sonne: flache Haufenwolken über dem Horizont, darüber dünne Schleier.
       Am Tag weiß mit grauer Unterseite, in der Totalität dunkel vor dem Horizontleuchten. Sie ziehen langsam (uZeit). */
    "  if (uWolken > 0.01 && r.z > 0.0) {",
    "    float tagW = tag + 0.5 * mehr, weg = length(r - uSonne);",
    "    vec2 zug = uWolkenOrt + vec2(0.0050, 0.0021) * uZeit;",
    "    vec2 w = r.xy / (r.z + 0.22);",
    "    float d1 = fbm(w * 0.55 + zug), d = d1 * 0.72 + fbm(w * 2.3 + zug.yx * 1.7) * 0.28;",
    "    float band = smoothstep(0.012, 0.07, r.z) * (1.0 - smoothstep(0.16, 0.46, r.z));",
    "    float dicht = smoothstep(0.60 - 0.16 * uWolken, 0.80 - 0.10 * uWolken, d) * band * smoothstep(0.16, 0.5, weg);",
    "    float licht = clamp((d1 - fbm((w + uSonneAz * 0.3) * 0.55 + zug)) * 3.2 + 0.55, 0.0, 1.0);",       // der Sonne zugewandte Seite heller
    "    vec3 hellW = mix(vec3(1.0, 0.99, 0.97), mix(vec3(0.80, 0.76, 0.80), vec3(1.0, 0.70, 0.45), pow(nah, 2.0)), uTief);",
    "    vec3 wf = mix(hellW, vec3(0.60, 0.64, 0.73), smoothstep(0.62, 0.9, d) * 0.6) * (0.74 + 0.34 * licht) * tagW + (vec3(0.30, 0.15, 0.07) * exp(-hh * 7.0) * (0.3 + 0.7 * aussen) + vec3(0.012, 0.016, 0.03)) * uTotal;",
    "    h = mix(h, wf, dicht * 0.9);",
    "    vec2 wc = r.xy / (r.z + 0.55);",
    "    float ci = fbm(vec2(wc.x * 1.2 + wc.y * 0.6, wc.y * 4.4 - wc.x * 1.1) + zug * 0.5 + 31.0) * (0.6 + 0.4 * fbm(wc * 0.7 + 3.0));",
    "    ci = smoothstep(0.40, 0.72, ci) * smoothstep(0.10, 0.32, r.z) * smoothstep(0.22, 0.6, weg) * 0.20 * uWolken;",
    "    h = mix(h, vec3(0.97, 0.98, 1.0) * tagW + vec3(0.02, 0.03, 0.06) * uTotal, ci);",
    "  }",
    "  return h;",
    "}",
    /* Licht auf Boden und Kulisse: Sonne (im Gegenlicht schwächer), Himmelslicht, in der Totalität der Schein vom Horizont */
    "vec3 beleuchte(vec3 alb, float gegen) {",
    "  vec3 sonne = uSonnenFarbe * uTag * (1.0 - 0.38 * gegen);",
    "  vec3 umgebung = vec3(0.55, 0.66, 0.86) * uTag * 0.22 + (vec3(1.0, 0.60, 0.32) * 0.07 + vec3(0.02, 0.03, 0.06)) * uTotal;",
    "  return alb * (sonne * 0.9 + umgebung);",
    "}",
    /* Kulisse in Blickrichtung r: Farbe (vormultipliziert) und Deckkraft, dazu ihre Lichter.
       Zwei Zählweisen des Azimuts, damit die Naht hinter dem Betrachter die Textur-Verkleinerung nicht stört. */
    "vec4 kulisse(vec3 r, out vec3 licht) {",
    "  float t = (atan(r.x, r.y) - uKulAz) / 6.2831853;",
    "  float ua = fract(t + 0.5), ub = fract(t) + 0.5;",
    "  float u = fwidth(ua) > 0.25 ? ub : ua;",
    "  float v = (asin(clamp(r.z, -1.0, 1.0)) - ALT0) / SPANNE;",
    "  vec2 uv = vec2(u, clamp(v, 0.004, 0.998));",
    "  float drin = step(v, 0.998) * step(0.0, v) * uKulAn;",
    "  licht = texture2D(uKulLicht, uv).rgb * drin;",
    "  return texture2D(uKul, uv) * drin;",
    "}",
    /* Muster der Wellenzahl k (je Meter) nur zeigen, solange ein Bildpunkt weniger als eine halbe Welle überdeckt (fp: Meter je Bildpunkt) */
    "float fein(float fp, float k) { return 1.0 - smoothstep(0.2, 0.6, fp * k); }",
    "void main() {",
    "  vec2 p = vUv * 2.0 - 1.0;",
    "  vec2 o; vec3 r; float vorn = 1.0;",
    "  if (uRund > 0.5) { o = p * 1.75; r = normalize(uSonne + (uEaz * o.x + uEup * o.y) * uRs); }",
    "  else {",
    "    vec2 q = vec2(p.x * uSeite, p.y) * uTanH;",
    "    float ql = length(q), th = uProj * atan(ql);",
    "    vec2 qd = q / max(ql, 1e-6);",
    "    r = normalize(cos(th) * uVor + sin(th) * (qd.x * uRechts + qd.y * uOben));",
    "    float cs = dot(r, uSonne);",
    "    vorn = step(0.02, cs);",
    "    o = vec2(dot(r, uEaz), dot(r, uEup)) / max(cs, 0.02) / uRs;",
    "  }",
    "  float rr = length(o) + (1.0 - vorn) * 1000.0;",
    "  vec2 om = o - uMond; float dm = length(om);",
    /* Mondrand: Berge und Täler, etwa ±1,5 Bogensekunden (gezeichnet) */
    "  float rm = uVerh * (1.0 + 0.0030 * (rau(om / max(dm, 1e-4) * 11.0 + 20.0) - 0.5));",
    "  float kante = uPix * 1.2;",
    "  float imMond = (1.0 - smoothstep(rm - kante, rm + kante, dm)) * vorn;",
    "  float inSonne = 1.0 - smoothstep(1.0 - kante, 1.0 + kante, rr);",
    "  float mu = sqrt(max(0.0, 1.0 - min(rr * rr, 1.0)));",
    /* Kulisse und Horizont: wo sie decken, ist von Sonne, Korona und Sternen nichts zu sehen */
    "  vec3 kLicht; vec4 k = kulisse(r, kLicht);",
    "  float deck = mix(k.a, smoothstep(0.30, 0.44, k.a) * max(k.a, 0.62), uScharf);",
    "  float fest = smoothstep(0.10, 0.20, k.a);",
    "  float unten = 1.0 - smoothstep(-uPixW, uPixW, r.z);",
    "  float frei = (1.0 - fest) * (1.0 - unten);",
    "  float photo = inSonne * (1.0 - imMond) * (0.4 + 0.6 * mu) * frei;",
    "  if (uFilter > 0.5) {",
    "    vec3 ff = vec3(1.0, 0.66, 0.24) * photo * 1.15;",
    "    if (uRund > 0.5 && length(p) > 1.0) discard;",
    "    gl_FragColor = vec4(ff, 1.0); return;",
    "  }",
    "  vec3 f = himmelFarbe(r, 0.30 * exp(-rr * uRs * 5.0) * vorn) * (1.0 - 0.6 * imMond * uTotal);",
    "  for (int i = 0; i < N_OBJ; i++) {",
    "    vec4 q = uObj[i];",
    "    if (q.w > 0.001) { float a = length(r - q.xyz) / uPixW; f += uObjFarbe[i] * q.w * exp(-a * a * 0.3) * (1.0 - imMond) * frei; }",
    "  }",
    /* Korona im System der Sonne (es.y zum Sonnennordpol): am Äquator weit, an den Polen feine Büschel */
    "  vec2 e = o / max(rr, 1e-4);",
    "  float cD = cos(uDreh), sD = sin(uDreh);",
    "  vec2 es = vec2(e.x * cD + e.y * sD, -e.x * sD + e.y * cD);",
    "  float aeq = abs(es.x);",
    "  float n1 = rau(es * 2.3 + 7.0), n2 = rau(es * 6.5 + vec2(rr * 0.25, 3.0)), n3 = rau(es * 17.0 + 31.0);",
    "  float strahl = (0.45 + 0.75 * pow(aeq, 1.6)) * (0.35 + 1.1 * n1 * n1) + 0.35 * n2 + 0.25 * n3 * (1.0 - aeq);",
    "  float kor = (0.55 * strahl / pow(rr, 2.3) + 0.9 / pow(rr, 9.0)) * smoothstep(0.98, 1.02, rr) * (1.0 - imMond) * uKorona * vorn;",
    "  f += vec3(0.90, 0.94, 1.0) * kor * frei;",
    /* Chromosphäre und Protuberanzen: rosa Saum direkt am Sonnenrand */
    "  float hoch = 0.012 + 0.07 * pow(rau(es * 8.0 + 50.0), 5.0);",
    "  float chromo = (1.0 - smoothstep(1.0 + hoch * 0.5, 1.0 + hoch, rr)) * step(1.0, rr) * (1.0 - imMond) * uKorona * vorn;",
    "  f += vec3(1.0, 0.22, 0.36) * chromo * 0.9 * frei;",
    "  f += uSonnenFarbe * photo * 3.0;",
    /* Boden: Punkt P auf der Ebene (m), nach vorn = zur Mitte der Kulisse. Je Bodenart (uBodenArt, Reihenfolge wie in
       finsternis-kulissen.js: Stein, Gras, Sand, Fels, Schnee, Erde, Steppe, Wasser) ein eigenes Muster. */
    "  float tz = max(-r.z, 0.002);",
    "  vec2 P = r.xy / tz * uAuge;",
    "  float dist = length(P), fwd = dot(P, uKulRicht), quer = dot(P, vec2(uKulRicht.y, -uKulRicht.x));",
    "  float fp = dist * uPixW / tz;",
    "  vec3 grund = mix(uBodenA, uBodenB, smoothstep(0.25, 0.75, fbm(P * uKorn)));",
    "  grund *= 0.86 + 0.28 * fbm(P * uKorn * 0.23 + 17.0);",
    "  grund *= 1.0 + (rau(P * 7.0) - 0.5) * 0.32 * fein(fp, 7.0);",
    "  grund *= 1.0 + (rau(P * 31.0) - 0.5) * 0.26 * fein(fp, 31.0);",
    "  vec2 pf = vec2(fwd, quer) / 0.8; float reihe = floor(pf.x);",          // Pflaster: Platten im Verband, jede etwas anders getönt
    "  float fuge = max(smoothstep(0.45, 0.5, abs(fract(pf.x) - 0.5)), smoothstep(0.45, 0.5, abs(fract(pf.y + 0.5 * reihe) - 0.5)));",
    "  grund *= 1.0 + ((hash(vec2(reihe, floor(pf.y + 0.5 * reihe))) - 0.5) * 0.2 - 0.34 * fuge) * uFugen * fein(fp, 2.5);",
    "  if (uBodenArt == 1.0 || uBodenArt == 6.0) {",                           // Gras, Steppe: Halme, dunkle Büschel, helle trockene Flecken
    "    grund *= 1.0 + (rau(vec2(quer * 34.0, fwd * 6.0)) - 0.5) * 0.5 * fein(fp, 34.0);",
    "    grund = mix(grund, grund * vec3(0.70, 0.86, 0.56), smoothstep(0.5, 0.8, fbm(P * 1.9 + 5.0)) * 0.55 * fein(fp, 2.0));",
    "    grund = mix(grund, grund * vec3(1.28, 1.2, 0.8), smoothstep(0.62, 0.85, fbm(P * 0.8 + 40.0)) * 0.35);",
    "  } else if (uBodenArt == 2.0) {",                                       // Sand: Rippeln
    "    grund *= 1.0 + 0.09 * sin(fwd * 9.0 + fbm(P * 0.7) * 10.0) * fein(fp, 1.6);",
    "  } else if (uBodenArt == 3.0 || uBodenArt == 5.0) {",                   // Fels, rote Erde: dunkle und helle Brocken
    "    grund = mix(grund, grund * 0.62, smoothstep(0.70, 0.80, rau(P * 4.0 + 3.0)) * fein(fp, 4.0));",
    "    grund = mix(grund, grund * 1.24, smoothstep(0.72, 0.84, rau(P * 2.3 + 20.0)) * 0.7 * fein(fp, 2.3));",
    "  } else if (uBodenArt == 4.0) {",                                       // Schnee: bläuliche Mulden
    "    grund = mix(grund, grund * vec3(0.80, 0.87, 1.0), smoothstep(0.4, 0.7, fbm(P * 0.5 + 8.0)) * 0.55);",
    "  }",
    "  grund = mix(grund, 0.5 * (uBodenA + uBodenB), 1.0 - exp(-dist * 0.012));",
    "  grund = mix(grund, vec3(0.62, 0.60, 0.56), uWasserAn * step(uWasser - 0.5, fwd));",      // Kante am Wasser
    "  vec3 bodenF = beleuchte(grund, 0.0);",
    /* Fliegende Schatten: kurz vor und nach der Totalität laufen schwache Lichtwellen über den Boden (hier verstärkt gezeichnet) */
    "  if (uBaender > 0.002) {",
    "    float bq = dot(P, uBandRicht), bl = dot(P, vec2(uBandRicht.y, -uBandRicht.x));",
    "    float wl = sin(bq * 6.0 - uZeit * 8.0 + 5.0 * rau(vec2(bl * 0.35, bq * 0.2 + uZeit * 0.6))) + 0.6 * sin(bq * 13.0 - uZeit * 14.0 + 6.0 * rau(vec2(bl * 0.6 + 7.0, uZeit * 0.8)));",
    "    bodenF *= 1.0 + uBaender * 0.19 * wl * fein(fp, 2.0);",
    "  }",
    /* zum Horizont hin verschwimmt der Boden im Dunst */
    "  bodenF = mix(bodenF, vec3(0.60, 0.72, 0.88) * uTag + vec3(0.42, 0.24, 0.11) * uTotal, 0.5 * (1.0 - exp(-dist * 0.0022)));",
    "  if (uWasserAn > 0.5) {",
    /* Wellen kippen den Spiegelstrahl: waagrechte Riefen, in jeder Entfernung gleich fein */
    "    vec2 e2 = normalize(r.xy + 1e-5); float ld = log(dist + 0.5);",
    "    float w1 = mix(rau(vec2(e2.x * 46.0, ld * 30.0 + uZeit * 0.4)), rau(vec2(e2.y * 46.0 + 9.0, ld * 30.0 + 4.0 + uZeit * 0.4)), e2.x * e2.x);",
    "    float w2 = mix(rau(vec2(e2.x * 150.0 + 3.0, ld * 95.0 + uZeit * 0.9)), rau(vec2(e2.y * 150.0, ld * 95.0 + 7.0 + uZeit * 0.9)), e2.x * e2.x);",
    "    float zs = tz + ((w1 - 0.5) * 0.045 + (w2 - 0.5) * 0.02) * smoothstep(0.0, 0.03, tz);",
    "    vec3 rs = normalize(vec3(r.xy, max(zs, 0.0006)));",
    "    vec3 sLicht; vec4 sk = kulisse(rs, sLicht);",
    "    float sNah = 0.5 + 0.5 * dot(e2, uSonneAz);",
    "    vec3 spiegel = himmelFarbe(rs, 0.0) * (1.0 - sk.a) + beleuchte(sk.rgb, sNah * sNah * uGegen) + sLicht * uLampen * 1.3;",
    "    float ds = length(rs - uSonne);",
    "    spiegel += uSonnenFarbe * uGlanz * (0.35 * exp(-ds * ds * 700.0) + 0.05 * exp(-ds * ds * 40.0));",
    "    float fres = 0.30 + 0.70 * pow(1.0 - tz, 4.0);",
    "    vec3 wasserF = mix(beleuchte(vec3(0.05, 0.13, 0.18), 0.0), spiegel, fres);",
    "    bodenF = mix(bodenF, wasserF, step(uWasser, fwd));",
    "  }",
    "  f = mix(f, bodenF, unten);",
    /* Kulisse darüber: ferne Schichten halb durchsichtig (Dunst), im Gegenlicht dunkler; dazu ihre Lichter */
    "  float kNah = 0.5 + 0.5 * dot(normalize(r.xy + 1e-5), uSonneAz);",
    "  f = mix(f, beleuchte(k.rgb / max(k.a, 0.004), kNah * kNah * uGegen), deck) + kLicht * uLampen;",
    /* Überstrahlung im Auge */
    "  vec2 g = o - uGlanzOrt;",
    "  f += uSonnenFarbe * uGlanz / (dot(g, g) + 0.02) * vorn * (1.0 - 0.7 * max(fest, unten));",
    /* helle Stellen laufen weich ins Weiß, die Bildecken sind eine Spur dunkler */
    "  f = mix(f, 1.0 - 0.25 * exp(-(f - 0.75) * 4.0), step(0.75, f));",
    "  f *= 1.0 - 0.06 * dot(p, p);",
    "  f += (hash(gl_FragCoord.xy) - 0.5) / 255.0;",
    "  gl_FragColor = vec4(min(f, 1.0), 1.0);",
    "}"
  ].join("\n");

  /* Kopf des Himmel-Shaders (Uniforms, Rauschen, lichtBei, himmelFarbe): Die 3D-Welt (finsternis-welt.js) rechnet
     damit ein kleines Rundumbild des Himmels, das sich in Glas und Wasser spiegelt. */
  var HIMMEL_KOPF = BODEN_FS.slice(0, BODEN_FS.indexOf("vec3 beleuchte(vec3 alb, float gegen)"));

  /* ---------------------------------------------------------------------
     Erde aus dem All: Tag und Nacht, dazu für jeden Punkt der Oberfläche
     dieselbe Rechnung wie im Rechenkern (ξ, η, ζ, Abstand zur Achse,
     Bedeckung der Sonne). Koordinaten three.js: y = Nordpol.
     --------------------------------------------------------------------- */
  var ERDE_VS = [
    "varying vec2 vUv; varying vec3 vN; varying vec3 vP;",
    "void main() { vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz;",
    "  gl_Position = projectionMatrix * viewMatrix * w; }"
  ].join("\n");
  var ERDE_FS = [
    "precision highp float;",
    "uniform sampler2D uBild, uPfad; uniform vec3 uSonne, uOst, uNord, uAtmo; uniform vec2 uXY, uL, uTf; uniform float uPfadAn;",
    "varying vec2 vUv; varying vec3 vN; varying vec3 vP;",
    "void main() {",
    "  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);",
    "  vec3 pk = normalize(vec3(N.x, N.y * 0.99664719, N.z));",       // geografische → geozentrische Breite
    "  vec3 P = vec3(pk.x, pk.y * 0.99664719, pk.z);",
    "  float zeta = dot(P, uSonne);",
    "  float m = length(uXY - vec2(dot(P, uOst), dot(P, uNord)));",
    "  float L1 = uL.x - zeta * uTf.x, L2 = uL.y - zeta * uTf.y;",
    "  float a = (L1 - L2) / (L1 + L2), s = m / (0.5 * (L1 + L2)), bed = 0.0;",
    "  if (zeta > -0.05 && s < 1.0 + a) {",
    "    if (s <= a - 1.0) bed = 1.0;",
    "    else {",
    "      float k1 = acos(clamp((s * s + 1.0 - a * a) / (2.0 * s), -1.0, 1.0)), k2 = acos(clamp((s * s + a * a - 1.0) / (2.0 * s * a), -1.0, 1.0));",
    "      bed = (k1 + a * a * k2 - 0.5 * sqrt(max(0.0, (-s + 1.0 + a) * (s + 1.0 - a) * (s - 1.0 + a) * (s + 1.0 + a)))) / 3.14159265;",
    "    }",
    "  }",
    "  float licht = (1.0 - bed) * (1.0 - 0.5 * pow(bed, 4.0));",
    "  vec3 tag = texture2D(uBild, vUv).rgb;",
    "  float c = dot(N, uSonne), hell = smoothstep(-0.10, 0.20, c);",
    "  vec3 nacht = tag * vec3(0.13, 0.16, 0.27) + vec3(0.004, 0.007, 0.016);",
    "  vec3 f = mix(nacht, tag * (0.56 + 0.40 * clamp(c, 0.0, 1.0)) * (0.05 + 0.95 * pow(licht, 0.6)), hell);",
    "  vec4 pf = texture2D(uPfad, vUv);",
    "  f = mix(f, pf.rgb, pf.a * uPfadAn);",
    "  float rand = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);",
    "  f += uAtmo * rand * (0.10 + 0.55 * hell);",
    "  gl_FragColor = vec4(f, 1.0);",
    "}"
  ].join("\n");

  /* ----- Kleine Helfer ----- */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function zahl(x, stellen) { return x.toFixed(stellen).replace(".", ","); }
  function tausender(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  function grenze(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function dauerText(s) {
    s = Math.max(0, Math.round(s));
    return s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60 < 10 ? "0" : "") + (s % 60) + " s";
  }
  /* Uhrzeit hh:mm:ss; utc = Stunden vor der Weltzeit (ohne Angabe: Weltzeit) */
  function uhrzeit(t, utc) {
    var s = Math.round((B.t0 + t + (utc || 0)) * 3600 - B.dT);
    s = ((s % 86400) + 86400) % 86400;
    function zz(n) { return (n < 10 ? "0" : "") + n; }
    return zz(Math.floor(s / 3600)) + ":" + zz(Math.floor(s / 60) % 60) + ":" + zz(s % 60);
  }
  function d3(v) { return new THREE.Vector3(v[0], v[2], -v[1]); }       // erdfest (z = Nord) → three.js (y = Nord)
  var ICON = {
    vollbild: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    foto: '<path d="M4 8h3.2l1.4-2h6.8l1.4 2H20v11H4z"/><circle cx="12" cy="13.2" r="3.3"/>',
    start: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
    pause: '<path d="M7 5v14M17 5v14"/>'
  };

  /* ---------------------------------------------------------------------
     Start
     --------------------------------------------------------------------- */
  function start(buehne) {
    var huelle = buehne.querySelector(".uni-leinwand");
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" }); }
    catch (f) { buehne.classList.add("uni-fehler"); return; }
    buehne.classList.add("uni-bereit", "flug-buehne", "fin-buehne");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.autoClear = false;
    renderer.setClearColor(U.farbe("himmel-all"), 1);
    var cv = renderer.domElement;
    cv.setAttribute("aria-hidden", "true");
    huelle.appendChild(cv);

    /* Rahmen > Raster (links Bühne, rechts Tafeln); Aussehen von den .flug-Klassen des Lichtflugs */
    var rahmen = el("div", "flug-rahmen fin-rahmen"), raster = el("div", "flug-raster");
    var links = el("div", "flug-links"), seite = el("div", "flug-seite");
    buehne.parentNode.insertBefore(rahmen, buehne);
    links.append(buehne); raster.append(links, seite); rahmen.append(raster);

    /* ----- Zustand ----- */
    var Z = {
      ansicht: "boden", t: 0, laeuft: false, tempo: "auto", neu: true,
      ort: null, abl: null, tA: T_MIN, tB: T_MAX,
      fov: 60 * GRAD, zFov: 60 * GRAD, dAz: 0, dAlt: 0, zdAz: 0, zdAlt: 0, blickBoden: "",
      fest: false, kAlt: 0.3, zkAlt: 0.3,          // fest: Kamera hält ihre Höhe über dem Horizont (Blick „Vor Ort“), sonst folgt sie der Sonne
      kul: null, kulNeu: true, kulAz: 0, welt3d: true,
      cAz: 0, cEl: 0.3, cDist: 3.4, zAz: 0, zEl: 0.3, zDist: 3.4, ziel: new THREE.Vector3(), zZiel: new THREE.Vector3(), blickAll: "erde",
      schilder: true, kulisse: true, brille: true, pfad: true, kegel: true, karte: true, b: 1, h: 1, wind: 0, temp: null, foto: false
    };
    var L = null;                       // Lage am Ort zur Zeit Z.t (jedes Bild neu)
    function neu() { Z.neu = true; }

    /* ----- Am Boden: Vollbild-Viereck mit dem Himmel-Shader ----- */
    var vollKamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), vollSzene = new THREE.Scene();
    var viereck = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    viereck.frustumCulled = false; vollSzene.add(viereck);
    function v3() { return new THREE.Vector3(); }
    function bodenUniforms() {
      var obj = [], farben = [];
      for (var i = 0; i < N_OBJ; i++) { obj.push(new THREE.Vector4()); farben.push(new THREE.Vector3(1, 1, 1)); }
      return { uVor: { value: v3() }, uRechts: { value: v3() }, uOben: { value: v3() }, uSonne: { value: v3() }, uEaz: { value: v3() }, uEup: { value: v3() },
        uTanH: { value: 0.1 }, uProj: { value: 2 }, uWolken: { value: 0 }, uWolkenOrt: { value: new THREE.Vector2() }, uSeite: { value: 1 }, uRs: { value: Math.tan(R_SONNE) }, uVerh: { value: 1 }, uKorona: { value: 0 }, uFilter: { value: 0 },
        uTag: { value: 1 }, uTotal: { value: 0 }, uDreh: { value: 0 }, uPix: { value: 0.01 }, uPixW: { value: 0.001 }, uGlanz: { value: 0 }, uRund: { value: 0 },
        uMond: { value: new THREE.Vector2() }, uGlanzOrt: { value: new THREE.Vector2() }, uObj: { value: obj }, uObjFarbe: { value: farben },
        uSonnenFarbe: { value: new THREE.Vector3(1, 0.98, 0.94) }, uBodenA: { value: v3() }, uBodenB: { value: v3() },
        uTief: { value: 0 }, uGegen: { value: 0 }, uKulAz: { value: 0 }, uKulAn: { value: 1 }, uWasserAn: { value: 0 }, uWasser: { value: 0 }, uAuge: { value: 1.7 },
        uKorn: { value: 1 }, uFugen: { value: 0 }, uLampen: { value: 0 }, uScharf: { value: 0 },
        uTagK: { value: 1 }, uZeit: { value: 0 }, uBaender: { value: 0 }, uBodenArt: { value: 0 }, uFern: { value: 1 },
        uBandRicht: { value: new THREE.Vector2(1, 0) }, uSchXi: { value: new THREE.Vector2(9, 9) }, uSchL: { value: new THREE.Vector2(0.54, -0.01) }, uSchJ: { value: new THREE.Vector4(1, 0, 0, 1) },
        uSonneAz: { value: new THREE.Vector2(0, 1) }, uKulRicht: { value: new THREE.Vector2(0, 1) }, uKul: { value: null }, uKulLicht: { value: null } };
    }
    var uB = bodenUniforms(), uK = bodenUniforms();       // großes Bild, kleines Bild „Finsternisbrille“
    uK.uRund.value = 1; uK.uFilter.value = 1;
    function bodenMat(u) { return new THREE.ShaderMaterial({ uniforms: u, vertexShader: VOLLBILD_VS, fragmentShader: BODEN_FS, depthTest: false, depthWrite: false, extensions: { derivatives: true } }); }
    var matB = bodenMat(uB), matK = bodenMat(uK);
    /* Gestirne: Sterne und Planeten mit Farbe und Helligkeit; Ort und Helligkeit der Planeten je Finsternis (stelleGestirne) */
    var gestirne = STERNE.map(function (s) {
      var k = s[4];
      return { name: s[0], ra0: s[1] * 15, dek0: s[2], mag: s[3], farbe: [0.75 + 0.25 * k, 0.86 + 0.06 * (1 - Math.abs(2 * k - 1)), 1 - 0.38 * k], schild: s[3] < 1.2 };
    }).concat(PLANETEN.map(function (p) {
      return { name: p.name, planet: p, farbe: p.name === "Mars" ? [1, 0.72, 0.5] : [1, 0.97, 0.88], schild: true };
    }));
    gestirne.forEach(function (g, i) { uB.uObjFarbe.value[i].set(g.farbe[0], g.farbe[1], g.farbe[2]); });
    function stelleGestirne() {
      gestirne.forEach(function (g) {
        var o = g.planet ? planetOrt(g.planet, T_JH) : praezession(g.ra0, g.dek0, T_JH);
        g.ra = o.ra; g.dek = o.dek;
        if (g.planet) g.mag = o.mag;
      });
    }

    /* ----- Kulisse des Orts: gezeichnetes Rundum-Panorama als zwei Texturen (Farbe, Lichter) ----- */
    var kulBreite = renderer.capabilities.maxTextureSize >= 8192 && Math.max(screen.width, screen.height) * dpr > 1500 ? 8192 : 4096;
    var kulF = document.createElement("canvas"), kulL = document.createElement("canvas");
    kulF.width = kulL.width = kulBreite; kulF.height = kulL.height = kulBreite / 8;
    function kulTextur(bild) {
      var t = new THREE.CanvasTexture(bild);
      t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return t;
    }
    var texF = kulTextur(kulF), texL = kulTextur(kulL);
    texF.premultiplyAlpha = true;
    uB.uKul.value = uK.uKul.value = texF; uB.uKulLicht.value = uK.uKulLicht.value = texL;
    /* Ort ohne eigene Kulisse (Klick auf die Erdkugel): Farbe der Erdkarte an der Stelle entscheidet */
    var erdProbe = null;
    function freieKulisse(o) {
      try {
        if (!erdProbe && erdBild.image && erdBild.image.width) {
          var c = document.createElement("canvas"); c.width = 720; c.height = 360;
          erdProbe = c.getContext("2d", { willReadFrequently: true });
          erdProbe.drawImage(erdBild.image, 0, 0, 720, 360);
        }
        if (erdProbe) {
          var d = erdProbe.getImageData(Math.floor((o.lon + 180) * 2) % 720, Math.min(359, Math.floor((90 - o.lat) * 2)), 1, 1).data;
          if (d[2] > d[0] + 8 && d[2] >= d[1] - 4) return { art: "meer" };
          if (d[0] > 185 && d[1] > 185 && d[2] > 185) return { art: "eis" };
          if (d[0] > d[1] && d[1] > d[2] && d[0] > 150) return { art: "wueste" };
          if (d[1] >= d[0]) return { art: "land", nadel: Math.abs(o.lat) > 48 };
          return { art: "land", steppe: true };
        }
      } catch (f) { /* ohne Erdbild: Hügelland */ }
      return { art: "land" };
    }
    /* Die Welt in 3D (finsternis-welt.js, finsternis-orte.js). Fehlt sie oder scheitert sie, bleibt die gemalte Kulisse. */
    var welt = null, weltDa = false, weltZeit = [], weltHinweis = null;
    try {
      if (window.FinsternisWelt && window.FinsternisOrte) welt = window.FinsternisWelt.baue({ renderer: renderer, uB: uB, himmelKopf: HIMMEL_KOPF, vollVS: VOLLBILD_VS,
        klein: Math.max(screen.width, screen.height) * dpr < 1500 || renderer.capabilities.maxTextureSize < 8192 });
    } catch (f) { welt = null; }
    if (!welt) Z.welt3d = false;
    function weltAus(grund) {
      Z.welt3d = false; Z.kulNeu = true; weltDa = false;
      if (weltSchalter) weltSchalter.setAttribute("aria-pressed", "false");
      if (grund && weltHinweis) { weltHinweis.textContent = grund; weltHinweis.hidden = false; }
      neu();
    }
    function maleKulisse() {
      var o = Z.ort, name = o.id || o.name, saat = 7, i;
      for (i = 0; i < name.length; i++) saat = (saat * 31 + name.charCodeAt(i)) % 100003;
      if (!o.kul) o.kul = freieKulisse(o);
      var sonneMitte = lage(elemente(Z.abl.max), Z.abl.ort).hoeheS / GRAD;
      weltDa = false; weltZeit = [];
      if (Z.welt3d && welt) {
        try { Z.kul = welt.setze(o.kul, saat, sonneMitte, Z.kulAz); weltDa = true; }
        catch (f) { if (window.console) console.error(f); Z.welt3d = false; }
      }
      if (!weltDa) Z.kul = K.male(kulF, kulL, o.kul, saat, sonneMitte);
      Z.kulNeu = false;
      texF.needsUpdate = texL.needsUpdate = true;
      [uB, uK].forEach(function (u) {
        u.uBodenA.value.fromArray(Z.kul.a); u.uBodenB.value.fromArray(Z.kul.b); u.uKorn.value = Z.kul.korn; u.uFugen.value = Z.kul.fugen;
        u.uBodenArt.value = Z.kul.art;
        u.uWasserAn.value = Z.kul.wasser >= 0 ? 1 : 0; u.uWasser.value = Z.kul.wasser > 0 ? Z.kul.wasser : -1e6; u.uAuge.value = Z.kul.auge;
        u.uKulAz.value = Z.kulAz; u.uKulRicht.value.set(Math.sin(Z.kulAz), Math.cos(Z.kulAz));
        /* Wolken je nach Ort: in der Wüste keine, sonst wenige bis einige (durch die Saat festgelegt) */
        u.uWolken.value = o.kul.art === "wueste" || o.kul.art === "eis" ? 0 : (o.kul.art === "outback" ? 0.25 : 0.35 + 0.65 * ((saat % 97) / 96));
        u.uWolkenOrt.value.set(saat % 53, saat % 41);
      });
    }
    /* Anteil der Sonne, der über der Kulisse steht (0 … 1): hinter einem Haus blendet sie nicht */
    function sonneFrei(az, hoehe) {
      if (!Z.kul) return 1;
      var x = (((az - Z.kulAz) / GRAD) % 360 + 540) % 360 - 180;
      return U.glatt(-0.3, 0.3, hoehe / GRAD - Z.kul.profil[Math.round((x + 180) * 2) % 720]);
    }

    /* ----- Aus dem All: Szene mit Erde, Mond, Schattenkegeln ----- */
    var szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(35, 1, 0.05, 8000);
    var S3 = v3(), OST3 = v3(), NORD3 = v3();
    (function () {
      var zf = U.zufall(2027), n = 1800, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) {
        var z = 2 * zf() - 1, w = 2 * Math.PI * zf(), q = Math.sqrt(1 - z * z), hell = 0.25 + 0.75 * Math.pow(zf(), 3);
        pos.set([4000 * q * Math.cos(w), 4000 * z, 4000 * q * Math.sin(w)], 3 * i);
        col.set([hell, hell, hell * (0.85 + 0.3 * zf())], 3 * i);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      szene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.6 * dpr, sizeAttenuation: false, vertexColors: true })));
    })();
    var sonnenFleck = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
      U.blickMaterial({ farbe: U.farbe("sonne-1"), farbe2: U.farbe("sonne-2"), potenz: 3.2, staerke: 2.6 }));
    sonnenFleck.scale.setScalar(420);
    szene.add(sonnenFleck);
    var erdBild = new THREE.TextureLoader().load(window.UNIVERSUM_ERDBILD || "", neu);
    erdBild.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    /* Pfad der Totalität als durchsichtiges Bild über der Erdkarte (Plattkarte wie das Erdbild) */
    var pfadBild = document.createElement("canvas");
    pfadBild.width = 4096; pfadBild.height = 2048;
    var pfadTex = new THREE.CanvasTexture(pfadBild);
    pfadTex.anisotropy = erdBild.anisotropy;
    function zeichnePfad() {
      var c = pfadBild.getContext("2d"), p = pfad(), W = pfadBild.width, H = pfadBild.height;
      var akzent = getComputedStyle(document.documentElement).getPropertyValue("--uni-labor").trim() || "#8fd0ff";
      function X(q) { return (q.lon + 180) / 360 * W; }
      function Y(q) { return (90 - q.lat) / 180 * H; }
      function linie(liste) { c.beginPath(); liste.forEach(function (q, i) { if (i && Math.abs(q.lon - liste[i - 1].lon) < 180) c.lineTo(X(q), Y(q)); else c.moveTo(X(q), Y(q)); }); }
      c.clearRect(0, 0, W, H);
      c.globalAlpha = 0.95; c.strokeStyle = akzent; c.lineWidth = 1.8; c.lineJoin = "round";
      linie(p.nord); c.stroke(); linie(p.sued); c.stroke();
      c.globalAlpha = 0.5; c.lineWidth = 1.2; c.setLineDash([8, 10]); linie(p.mitte); c.stroke(); c.setLineDash([]);
      pfadTex.needsUpdate = true;
    }
    var uE = { uBild: { value: erdBild }, uPfad: { value: pfadTex }, uSonne: { value: S3 }, uOst: { value: OST3 }, uNord: { value: NORD3 }, uAtmo: { value: U.farbe("atmo") },
      uXY: { value: new THREE.Vector2() }, uL: { value: new THREE.Vector2() }, uTf: { value: new THREE.Vector2() }, uPfadAn: { value: 1 } };
    szene.add(new THREE.Mesh(new THREE.SphereGeometry(1, 160, 80), new THREE.ShaderMaterial({ uniforms: uE, vertexShader: ERDE_VS, fragmentShader: ERDE_FS })));
    szene.add(new THREE.Mesh(new THREE.SphereGeometry(1.055, 96, 48), new THREE.ShaderMaterial({
      uniforms: { uSonne: { value: S3 }, uAtmo: { value: U.farbe("atmo") } },
      vertexShader: "varying vec3 vN; varying vec3 vP; void main() { vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: "uniform vec3 uSonne; uniform vec3 uAtmo; varying vec3 vN; varying vec3 vP; void main() { vec3 N = normalize(vN), V = normalize(cameraPosition - vP); float a = pow(clamp(-dot(N, V) / 0.32, 0.0, 1.0), 2.2); gl_FragColor = vec4(uAtmo, a * (0.08 + 0.6 * smoothstep(-0.35, 0.35, dot(N, uSonne)))); }",
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    var mond = new THREE.Mesh(new THREE.SphereGeometry(K_MOND, 64, 32), new THREE.ShaderMaterial({
      uniforms: { uSonne: { value: S3 }, uFarbe: { value: U.farbe("mond") } },
      vertexShader: "varying vec3 vN; void main() { vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 uSonne; uniform vec3 uFarbe; varying vec3 vN; void main() { float c = dot(normalize(vN), uSonne); gl_FragColor = vec4(uFarbe * (0.035 + 0.95 * smoothstep(-0.02, 0.3, c) * (0.35 + 0.65 * clamp(c, 0.0, 1.0))), 1.0); }" }));
    szene.add(mond);
    /* Schattenkegel vom Mond zur Fundamentalebene: Kernschatten läuft spitz zu, Halbschatten weitet sich */
    function kegel(unten, deck) {
      var m = new THREE.Mesh(new THREE.CylinderGeometry(K_MOND, unten, 1, 96, 1, true),
        new THREE.MeshBasicMaterial({ color: U.farbe("labor"), transparent: true, opacity: deck, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      szene.add(m);
      m.userData.deck = deck;
      return m;
    }
    var kernKegel = kegel(0.01, 0.16), halbKegel = kegel(0.5, 0.035);
    function formeKegel() {             // Radien in der Fundamentalebene hängen von der Finsternis ab
      [[kernKegel, Math.abs(B.l2[0])], [halbKegel, B.l1[0]]].forEach(function (p) {
        p[0].geometry.dispose();
        p[0].geometry = new THREE.CylinderGeometry(K_MOND, p[1], 1, 96, 1, true);
      });
    }
    var schildBox = el("div", "uni-schilder");
    buehne.append(schildBox);
    var schilderAll = new U.Beschriftungen(schildBox), schilderBoden = new U.Beschriftungen(schildBox);
    var sOrt = schilderAll.neu("", "fin-schild-ort"), sMond = schilderAll.neu("Mond"), sKern = schilderAll.neu("Kernschatten");
    var sOrte = [];
    gestirne.forEach(function (g) { if (g.schild) g.s = schilderBoden.neu(g.name, "fin-ohne-punkt"); });
    var hilf = v3(), Y_ACHSE = new THREE.Vector3(0, 1, 0);

    /* ----- Im Bild: Anzeige oben, Finsternisbrille, Ecke, Zeitleiste ----- */
    var hud = el("div", "flug-hud");
    var hudKopf = el("p", "flug-hud-kopf"), hudTitel = el("p", "flug-hud-titel"), hudZeile = el("p", "flug-hud-zeile"), hudZeile2 = el("p", "flug-hud-zeile");
    hud.append(hudKopf, hudTitel, hudZeile, hudZeile2);
    hud.setAttribute("aria-live", "off");
    var oben = el("div", "flug-oben"); oben.append(hud);
    var brille = el("div", "fin-brille");
    var brilleTitel = el("span", "fin-brille-titel", "Durch die Finsternisbrille"), brilleText = el("span", "fin-brille-text");
    brille.append(brilleTitel, brilleText);
    var ecken = el("div", "flug-ecken");
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild (Taste F)"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.vollbild + "</svg>";
    var fotoEcke = el("button", "spiel-ecke");
    fotoEcke.type = "button"; fotoEcke.title = "Bild speichern"; fotoEcke.setAttribute("aria-label", "Bild speichern");
    fotoEcke.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.foto + "</svg>";
    ecken.append(fotoEcke, vollEcke);
    var brett = el("div", "fin-brett");
    var bStart = el("button", "fin-start");
    bStart.type = "button";
    var zeitFeld = el("div", "fin-zeit"), zeitUhr = el("b"), zeitArt = el("small");
    zeitFeld.append(zeitUhr, zeitArt);
    var leiste = el("div", "fin-leiste"), phasen = el("div", "fin-phasen"), phTotal = el("i", "fin-ph-total"), phTeil = el("i", "fin-ph-teil");
    phasen.append(phTeil, phTotal);
    var rZeit = el("input");
    rZeit.type = "range"; rZeit.min = "0"; rZeit.max = "1"; rZeit.step = "0.0001"; rZeit.value = "0.5";
    rZeit.setAttribute("aria-label", "Zeit: Verlauf der Finsternis am gewählten Ort");
    leiste.append(phasen, rZeit);
    var wTempo = el("select", "fin-tempo");
    wTempo.setAttribute("aria-label", "Tempo des Zeitraffers");
    TEMPI.forEach(function (tp) { var o = el("option", null, tp[1]); o.value = tp[0]; wTempo.append(o); });
    var bGanz = el("button", "fin-ganz", "Von Anfang an");
    bGanz.type = "button";
    brett.append(bStart, zeitFeld, leiste, wTempo, bGanz);
    /* Lichtflecken unter einem Baum: Jede Lücke im Laub wirkt wie eine Lochkamera und wirft ein Bild der Sonne auf den
       Boden. Während der partiellen Phase sind das lauter Sicheln (kleines Bild neben der Finsternisbrille, Canvas 2D). */
    var sicheln = el("div", "fin-sicheln"), sichelCv = el("canvas");
    sicheln.append(sichelCv, el("span", "fin-brille-titel", "Lichtflecken unter einem Baum"));
    sicheln.hidden = true;
    buehne.append(oben, brille, sicheln, ecken, brett);
    /* Weltkarte oben rechts (js/universum/finsternis-karte.js): Standort, Pfad, Schatten zur eingestellten Zeit */
    var kartenBild = new Image(), karte = null, karteT = 1e9, karteNeu = true, karteZeit = 0;
    function freierOrt(lat, lon) {
      return { frei: true, name: zahl(Math.abs(lat), 1) + "° " + (lat >= 0 ? "N" : "S") + ", " + zahl(Math.abs(lon), 1) + "° " + (lon >= 0 ? "O" : "W"), lat: lat, lon: lon };
    }
    if (window.FinsternisKarte) {
      karte = window.FinsternisKarte.baue({ bild: kartenBild, beimWahl: function (q) {
        if (q.name) setzeOrt(q, true); else setzeOrt(freierOrt(q.lat, q.lon), false);
        if (Z.ansicht === "boden" && Z.abl.teil) setzeZeit(Z.abl.total ? Z.abl.k2 - 25 / 3600 : Z.abl.max);
        adresse();
      } });
      kartenBild.onload = function () { karte.neuesBild(); };
      kartenBild.src = window.UNIVERSUM_ERDBILD || "";
      buehne.append(karte.el);
    }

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
    function wahlKnopf(text) { var b = el("button", "uni-wahl-knopf", text); b.type = "button"; b.setAttribute("aria-pressed", "false"); return b; }
    function zurBuehne() {
      var r = buehne.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.4) buehne.scrollIntoView({ block: "start", behavior: U.wenigBewegung ? "auto" : "smooth" });
    }
    var tFin = tafel("Finsternis", true);
    var heute = new Date(), heuteZahl = heute.getFullYear() * 10000 + (heute.getMonth() + 1) * 100 + heute.getDate();
    function kommt(f) { return f.tag[0] * 10000 + f.tag[1] * 100 + f.tag[2] >= heuteZahl; }
    var finKnoepfe = [];
    [["Vergangen", false], ["Kommend", true]].forEach(function (gr) {
      var liste = FINSTERNISSE.filter(function (f) { return kommt(f) === gr[1]; });
      if (!liste.length) return;
      var reihe = el("div", "fin-jahre");
      liste.forEach(function (f) {
        var b = wahlKnopf(String(f.tag[0]));
        b.title = f.datum + ": " + f.wo; b._f = f;
        b.addEventListener("click", function () { if (F !== f) { setzeFinsternis(f); starteNeu(); adresse(); } zurBuehne(); });
        reihe.append(b); finKnoepfe.push(b);
      });
      tFin.append(el("p", "flug-klein", gr[0]), reihe);
    });
    var finDatum = el("p", "fin-datum"), finText = el("p", "flug-notiz");
    tFin.append(finDatum, finText);
    function wannText(f) {
      var tage = Math.round((Date.UTC(f.tag[0], f.tag[1] - 1, f.tag[2]) - Date.UTC(heute.getFullYear(), heute.getMonth(), heute.getDate())) / 864e5), a = Math.abs(tage);
      if (!tage) return "heute";
      var wie = a < 60 ? a + (a === 1 ? " Tag" : " Tagen") : a < 730 ? Math.round(a / 30.44) + " Monaten" : Math.round(a / 365.25) + " Jahren";
      return tage > 0 ? "in " + wie : "vor " + wie;
    }

    var tAnsicht = tafel("Ansicht", true);
    var ansichtWahl = el("div", "flug-modus");
    var bBoden = wahlKnopf("Am Boden"), bAll = wahlKnopf("Aus dem All");
    ansichtWahl.append(bBoden, bAll);
    var blickWahl = el("div", "fin-blicke");
    tAnsicht.append(ansichtWahl, el("p", "flug-klein", "Blick"), blickWahl);
    var ansichtNotiz = el("p", "flug-notiz"); tAnsicht.append(ansichtNotiz);

    var tOrt = tafel("Ort");
    var ortWahl = el("div", "flug-ziele");
    var ortKnoepfe = [];
    var ortText = el("p", "flug-notiz");
    tOrt.append(ortWahl, ortText);

    var tAblauf = tafel("Ablauf am Ort");
    var ablaufListe = el("div", "fin-ablauf");
    var SCHRITTE = [["k1", "Mond berührt die Sonne"], ["k2", "Totalität beginnt"], ["max", "Mitte"], ["k3", "Totalität endet"], ["k4", "Mond gibt die Sonne frei"]];
    var schrittKnoepfe = SCHRITTE.map(function (s) {
      var b = el("button", "fin-schritt"); b.type = "button";
      var z = el("span", null, s[1]), w = el("b");
      b.append(z, w); b._wert = w; b._id = s[0];
      b.addEventListener("click", function () { var t = Z.abl[s[0]]; if (t !== null) { setzeZeit(s[0] === "k2" ? t - 20 / 3600 : s[0] === "k3" ? t - 12 / 3600 : t); zurBuehne(); } });
      ablaufListe.append(b);
      return b;
    });
    var ablaufNotiz = el("p", "flug-notiz");
    tAblauf.append(ablaufListe, ablaufNotiz);

    var tWerte = tafel("Messwerte");
    var werte = el("dl", "flug-werte");
    function wert(name) { var z = el("div"), dd = el("dd"); z.append(el("dt", null, name), dd); werte.append(z); dd._zeile = z; return dd; }
    var wBed = wert("Sonne bedeckt"), wLicht = wert("Tageslicht"), wHoehe = wert("Sonne über dem Horizont"), wVerh = wert("Mond erscheint"),
      wTemp = wert("Abkühlung (geschätzt)"), wBreite = wert("Kernschatten am Boden"), wTempoS = wert("Tempo des Schattens"), wMond = wert("Abstand des Mondes");
    tWerte.append(werte);

    var tDar = tafel("Darstellung");
    function schalter(text, schluessel) {
      var b = el("button", "uni-schalter"); b.type = "button";
      b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      b.setAttribute("aria-pressed", Z[schluessel] ? "true" : "false");
      b.addEventListener("click", function () { Z[schluessel] = !Z[schluessel]; b.setAttribute("aria-pressed", Z[schluessel] ? "true" : "false"); neu(); });
      tDar.append(b);
      return b;
    }
    schalter("Beschriftungen", "schilder");
    schalter("Kulisse des Orts", "kulisse");
    var weltSchalter = welt ? schalter("Kulisse in 3D", "welt3d") : null;
    if (weltSchalter) {
      weltSchalter.addEventListener("click", function () { Z.kulNeu = true; Z.weltFest = true; if (weltHinweis) weltHinweis.hidden = true; neu(); });
      weltHinweis = el("p", "fin-hinweis"); weltHinweis.hidden = true; tDar.append(weltHinweis);
    }
    schalter("Schutzfilter beim Heranzoomen", "brille");
    schalter("Pfad der Totalität", "pfad");
    schalter("Schattenkegel", "kegel");
    schalter("Weltkarte", "karte").addEventListener("click", function () { if (karte) karte.el.hidden = !Z.karte; karteNeu = true; });

    function setze(e, text) { if (e._t !== text) { e._t = text; e.textContent = text; } }

    /* ----- Finsternis, Ort, Zeit, Ansicht ----- */
    function setzeFinsternis(f, o) {
      F = waehle(f);
      f.mitte = f.mitte || zentral((f.jd + 0.5 - Math.floor(f.jd + 0.5)) * 24 - f.t0) || { lat: 0, lon: 0 };
      stelleGestirne();
      uB.uRs.value = uK.uRs.value = Math.tan(R_SONNE);
      uE.uTf.value.set(B.tf1, B.tf2);
      zeichnePfad(); formeKegel();
      sOrte.forEach(function (s) { s.el.remove(); schilderAll.liste.splice(schilderAll.liste.indexOf(s), 1); });
      sOrte = f.orte.map(function (q) { var s = schilderAll.neu(q.name); s.welt.copy(d3(vek(q.lat, q.lon))).multiplyScalar(1.003); s.ort = q; return s; });
      ortWahl.textContent = "";
      ortKnoepfe = f.orte.map(function (q) {
        var b = wahlKnopf(q.name);
        b._ort = q;
        b.addEventListener("click", function () { setzeOrt(q, true); adresse(); zurBuehne(); });
        ortWahl.append(b);
        return b;
      });
      finKnoepfe.forEach(function (b) { b.setAttribute("aria-pressed", b._f === f ? "true" : "false"); });
      setze(finDatum, f.datum + " (" + wannText(f) + ")");
      setze(finText, f.wo + ". " + f.text);
      setze(ablaufNotiz, "Ein Klick springt zu dem Zeitpunkt. Bei „Totalität beginnt“ landest du 20 Sekunden davor." +
        (f.tag[0] > 2040 ? " Uhrzeiten nach der heutigen Zeitrechnung mit Sommerzeit." : ""));
      setzeOrt(o || f.orte[0], true);
      if (Z.ansicht === "all") setzeBlick(Z.blickAll === "mond" ? "mond" : "erde");
    }
    function setzeOrt(o, zurMitte) {
      Z.ort = o;
      Z.abl = ablauf(o.lat, o.lon);
      var a = Z.abl;
      Z.kulAz = lage(elemente(a.max), a.ort).az;       // die Kulisse steht unter der Sonne zur Mitte der Finsternis
      Z.kulNeu = true;
      Z.tA = grenze((a.k1 !== null ? a.k1 : a.max - 1.3) - 0.08, T_MIN, T_MAX);
      Z.tB = grenze((a.k4 !== null ? a.k4 : a.max + 1.3) + 0.08, T_MIN, T_MAX);
      if (!a.teil) { Z.tA = T_MIN; Z.tB = T_MAX; }
      if (zurMitte) Z.t = a.total ? a.max : grenze(a.max, Z.tA, Z.tB);
      Z.t = grenze(Z.t, Z.tA, Z.tB);
      ortKnoepfe.forEach(function (b) { b.setAttribute("aria-pressed", b._ort === o ? "true" : "false"); });
      var wo = o.land ? o.name + ", " + o.land : o.name;
      setze(ortText, !a.teil ? wo + ": Hier ist von der Finsternis nichts zu sehen. Im Bild aus dem All setzt ein Klick auf die Erde einen neuen Ort."
        : a.total ? wo + ": total für " + dauerText(a.dauer) + ". Im Bild aus dem All kannst du jeden anderen Ort anklicken."
        : wo + ": nur partiell, höchstens " + zahl(a.bedeckung * 100, 0) + " % der Sonnenscheibe bedeckt. Für die Korona musst du in den schmalen Streifen der Totalität.");
      schrittKnoepfe.forEach(function (b) {
        var t = a[b._id], da = t !== null && (b._id !== "max" || a.teil);
        b.hidden = !da && (b._id === "k2" || b._id === "k3");
        b.disabled = !da;
        setze(b._wert, da ? uhrzeit(t, o.utc) : "–");
      });
      var f = function (t) { return 100 * (t - Z.tA) / (Z.tB - Z.tA); };
      phTeil.style.left = (a.k1 !== null ? f(a.k1) : 0) + "%"; phTeil.style.width = (a.teil ? f(a.k4 !== null ? a.k4 : Z.tB) - (a.k1 !== null ? f(a.k1) : 0) : 0) + "%";
      phTotal.style.left = (a.total ? f(a.k2) : 0) + "%"; phTotal.style.width = (a.total ? Math.max(0.6, f(a.k3) - f(a.k2)) : 0) + "%";
      sOrt.el.querySelector(".uni-schild-text").textContent = o.name;
      sOrt.welt.copy(d3(vek(o.lat, o.lon))).multiplyScalar(1.003);
      setze(zeitArt, o.utc !== undefined ? "Ortszeit" : "Weltzeit");
      rechneTemperatur();
      if (karte) {
        karte.setze(F, o, F.orte, !a.teil ? o.name + ": keine Finsternis" : a.total ? o.name + ": total, " + dauerText(a.dauer) : o.name + ": partiell, " + zahl(a.bedeckung * 100, 0) + " %");
        karteNeu = true;
      }
      L = lage(elemente(Z.t), a.ort);
      if (Z.ansicht === "boden" && Z.blickBoden === "ort") setzeBlick("ort");      // Bildausschnitt an die Sonnenhöhe des neuen Orts anpassen
      neu();
    }
    function setzeZeit(t) { Z.t = grenze(t, Z.tA, Z.tB); neu(); }
    /* Abkühlung der Luft am Ort (Schätzung): Die Luft folgt dem fehlenden Sonnenlicht träge (Zeitkonstante 14 min),
       bei hoher Sonne und voller Bedeckung um bis zu 5,5 °C. Das ergibt 3 bis 5 °C bei hoher Sonne, den tiefsten Wert
       etwa zehn Minuten nach der Totalität, wie es bei Finsternissen gemessen wurde. Tabelle über die Zeit des Reglers. */
    function rechneTemperatur() {
      var n = 360, dt = (Z.tB - Z.tA) / n, d = 0, liste = new Float32Array(n + 1), i;
      for (i = 0; i <= n; i++) {
        var l = lage(elemente(Z.tA + i * dt), Z.abl.ort);
        d += (-5.5 * (1 - l.licht) * Math.pow(Math.max(0, Math.sin(l.hoehe)), 0.6) - d) * (1 - Math.exp(-dt * 60 / 14));
        liste[i] = d;
      }
      Z.temp = liste;
    }
    function abkuehlung() {
      if (!Z.temp) return 0;
      var x = grenze((Z.t - Z.tA) / (Z.tB - Z.tA), 0, 1) * (Z.temp.length - 1), i = Math.min(Z.temp.length - 2, Math.floor(x));
      return -(Z.temp[i] + (Z.temp[i + 1] - Z.temp[i]) * (x - i));
    }
    function setzeLauf(an) {
      if (an && Z.t >= Z.tB - 1e-6) Z.t = Z.tA;
      Z.laeuft = an;
      bStart.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (an ? ICON.pause : ICON.start) + "</svg>";
      bStart.title = an ? "Pause (Leertaste)" : "Abspielen (Leertaste)";
      bStart.setAttribute("aria-label", an ? "Pause" : "Abspielen");
      neu();
    }
    /* Automatik: weit weg von der Totalität schnell, um den Diamantring herum fast in Echtzeit */
    function rate() {
      if (Z.tempo !== "auto") return Number(Z.tempo);
      var a = Z.abl;
      if (!a.total) return 300;
      var s2 = (Z.t - a.k2) * 3600, s3 = (Z.t - a.k3) * 3600;
      if (s2 >= 0 && s3 <= 0) return grenze(Math.pow(Math.min(s2, -s3) / 5, 1.5), 4, 18);
      return grenze(Math.pow(Math.min(Math.abs(s2), Math.abs(s3)) / 7, 1.6), 4, 400);
    }
    function setzeBlick(id, sofort) {
      if (Z.ansicht === "boden") {
        if (id !== "nah" && id !== "himmel" && id !== "rund") id = "ort";
        var hS = L ? L.hoeheS : 0.6, warFest = Z.fest;
        Z.blickBoden = id;
        Z.zdAz = 0; Z.zdAlt = 0;
        Z.fest = id === "ort" || id === "rund";
        if (id === "rund") {
          /* Rundblick: Blick knapp über den Horizont, die Kamera dreht sich langsam im Kreis (bild()), bis man selbst zieht */
          Z.zFov = 78 * GRAD; Z.zkAlt = 14 * GRAD;
          if (!warFest) Z.kAlt = grenze(hS + Z.dAlt, -0.3, 1.553);
          Z.zdAz = Z.dAz;
        } else if (Z.fest) {
          /* Vor Ort: Horizont unten im Bild, die Sonne oben; die Kamera hält ihre Höhe, auch wenn die Sonne wandert */
          var steil = U.glatt(45 * GRAD, 80 * GRAD, hS), untenW = (16 - 6 * steil) * GRAD;       // bei sehr hoher Sonne weniger Boden, sonst wird das Bild zum Fischauge
          var schmal = U.glatt(900, 560, buehne.clientWidth || 1000);        // schmale Bühne: Sonne tiefer ins Bild, sonst liegt sie unter Anzeige und Karte
          Z.zFov = grenze(hS + untenW + (15 - 4 * steil + 12 * schmal) * GRAD, 64 * GRAD, 126 * GRAD);
          Z.zkAlt = Z.zFov / 2 - untenW;
          if (!warFest) Z.kAlt = grenze(hS + Z.dAlt, -0.3, 1.553);
        } else {
          if (warFest) Z.dAlt = Z.kAlt - hS;
          Z.zFov = id === "nah" ? 2.6 * GRAD : 140 * GRAD;
          if (id === "himmel") Z.zdAlt = Math.max(0, 55 * GRAD - hS);        // ganzer Himmel: Blick steil nach oben, Horizont als Ring
        }
        if (sofort || U.wenigBewegung) { Z.fov = Z.zFov; Z.dAz = Z.zdAz; Z.dAlt = Z.zdAlt; Z.kAlt = Z.zkAlt; }
      } else {
        Z.blickAll = id;
        if (id === "erde") { var v = d3(vek(F.mitte.lat * 0.8, F.mitte.lon)); Z.zAz = Math.atan2(v.x, v.z); Z.zEl = Math.asin(v.y); Z.zDist = 3.4; Z.zZiel.set(0, 0, 0); }
        else if (id === "mond") {
          var mo = mondOrt(elemente(0)), ax = d3(mo.achse), q = v3().crossVectors(ax, Y_ACHSE).normalize();
          Z.zAz = Math.atan2(q.x, q.z); Z.zEl = 0.12; Z.zZiel.copy(d3(mo.ort)).multiplyScalar(0.5);
          Z.zDist = 31 / (Math.tan(FOV_ALL / 2) * Math.min(Z.b / Z.h, 1.7));
        } else Z.zDist = 1.9;
        if (sofort || U.wenigBewegung) { Z.cAz = Z.zAz; Z.cEl = Z.zEl; Z.cDist = Z.zDist; Z.ziel.copy(Z.zZiel); }
      }
      zeigeBlick(); neu();
    }
    function zeigeBlick() {
      var aktiv = Z.ansicht === "boden" ? Z.blickBoden : Z.blickAll;
      Array.prototype.forEach.call(blickWahl.children, function (b) { b.setAttribute("aria-pressed", b._id === aktiv ? "true" : "false"); });
      blickWahl.classList.toggle("fin-blicke-4", blickWahl.children.length === 4);
    }
    function setzeAnsicht(a) {
      Z.ansicht = a;
      rahmen.setAttribute("data-ansicht", a);
      bBoden.setAttribute("aria-pressed", a === "boden" ? "true" : "false");
      bAll.setAttribute("aria-pressed", a === "all" ? "true" : "false");
      blickWahl.textContent = "";
      BLICKE[a].forEach(function (bl) {
        var b = wahlKnopf(bl[1]); b._id = bl[0];
        b.addEventListener("click", function () { setzeBlick(bl[0]); zurBuehne(); });
        blickWahl.append(b);
      });
      setze(ansichtNotiz, a === "boden"
        ? "Du stehst am gewählten Ort. Ziehen: umsehen, auch nach hinten. Mausrad oder zwei Finger: zoomen. Im Rundblick dreht sich das Bild von selbst."
        : "Du schwebst über der Erde. Ziehen dreht, Mausrad zoomt, ein Klick auf die Erde wählt einen neuen Ort.");
      schilderAll.liste.forEach(function (s) { s.alpha = 0; });
      schilderAll.aktualisiere(kamera, Z.b, Z.h);
      gestirne.forEach(function (g) { if (g.s) g.s.el.style.visibility = "hidden"; });
      zeigeBlick(); neu();
    }
    function adresse() {
      var teile = [Z.ansicht, "finsternis=" + F.id];
      if (Z.ort.id) teile.push("ort=" + Z.ort.id);
      try { history.replaceState(null, "", "#" + teile.join("&")); } catch (f) { /* file:// in manchen Browsern */ }
    }
    /* Einstieg bei einer Finsternis oder einem Ort: bei totaler Finsternis 25 s vor der Totalität, und die Zeit läuft
       (Diamantring, dann Korona); nicht bei „weniger Bewegung“ */
    function starteNeu() {
      var selbst = Z.ansicht === "boden" && Z.abl.total && !U.wenigBewegung;
      if (selbst) setzeZeit(Z.abl.k2 - 25 / 3600);
      wTempo.value = Z.tempo = "auto";
      setzeLauf(selbst);
      L = lage(elemente(Z.t), Z.abl.ort);
      if (Z.ansicht === "boden") setzeBlick(Z.blickBoden || "ort", true);
    }
    function liesAdresse() {
      var f = FINSTERNISSE.filter(kommt)[0] || FINSTERNISSE[FINSTERNISSE.length - 1];      // ohne Angabe: die nächste
      var ortId = null, ansicht = "boden", zeit = null, blick = null, fGewaehlt = false;
      /* ganz ohne Angabe: New York 2079 wie auf dem Titelbild der Übersicht, danach ist die Wahl frei */
      var titelStart = location.hash.replace(/^#/, "") === "";
      if (titelStart) { FINSTERNISSE.forEach(function (q) { if (q.id === "2079") f = q; }); ortId = "newyork"; }
      location.hash.replace(/^#/, "").split("&").forEach(function (teil) {
        var kv = teil.split("=");
        if (kv[0] === "boden" || kv[0] === "all") ansicht = kv[0];
        else if (kv[0] === "finsternis") FINSTERNISSE.forEach(function (q) { if (q.id === kv[1]) { f = q; fGewaehlt = true; } });
        else if (kv[0] === "ort") ortId = kv[1];
        else if (kv[0] === "blick") blick = kv[1];
        else if (kv[0] === "zeit") zeit = (kv[1] || "").split(":").map(Number);          // Weltzeit hh:mm oder hh:mm:ss
      });
      function ortIn(q) { return q.orte.filter(function (o) { return o.id === ortId; })[0] || null; }
      /* alte Adressen nennen nur den Ort: die Finsternis dazu suchen */
      if (ortId && !fGewaehlt && !ortIn(f)) f = FINSTERNISSE.filter(ortIn)[0] || f;
      Z.ansicht = ansicht;
      setzeFinsternis(f, ortId ? ortIn(f) : null);
      setzeAnsicht(ansicht);
      starteNeu();
      if (zeit && zeit.length >= 2 && !zeit.some(isNaN)) { setzeLauf(false); setzeZeit(zeit[0] + zeit[1] / 60 + (zeit[2] || 0) / 3600 + B.dT / 3600 - B.t0); }
      L = lage(elemente(Z.t), Z.abl.ort);
      setzeBlick(blick || (ansicht === "boden" ? "ort" : "erde"), true);
      if (titelStart) titelBlick();
    }
    /* Einstieg ohne Angabe in der Adresse: die Ansicht des Titelbilds (schwarze Sonne groß über der Skyline).
       Enger Bildwinkel, Kamera knapp über dem Horizont; am Hochkant-Bildschirm steht die Sonne mittig. */
    function titelBlick() {
      var hoch = buehne.clientHeight > buehne.clientWidth;
      Z.fest = true; Z.blickBoden = "";
      Z.fov = Z.zFov = (hoch ? 17 : 27) * GRAD;
      Z.kAlt = Z.zkAlt = (hoch ? 0 : 8) * GRAD;
      Z.dAz = Z.zdAz = hoch ? 0 : -6 * GRAD;
      neu();
    }

    /* ----- Größe ----- */
    function passeAn() {
      var b = buehne.clientWidth, h = buehne.clientHeight;
      if (!b || !h) return;
      Z.b = b; Z.h = h;
      renderer.setSize(b, h, false);
      cv.style.width = "100%"; cv.style.height = "100%";
      kamera.aspect = b / h; kamera.updateProjectionMatrix();
      neu();
    }
    if (window.ResizeObserver) new ResizeObserver(passeAn).observe(buehne); else window.addEventListener("resize", passeAn);

    /* ----- Zeichnen: am Boden ----- */
    /* Art der Abbildung: 1 = gewöhnliche Kamera (gerade Linien bleiben gerade), 2 = stereografisch */
    function projektion(fov) { return 1 + U.glatt(72 * GRAD, 112 * GRAD, fov); }
    function fuelleSonne(u, l) {
      var zw = l.P - l.q;
      u.uMond.value.set(-Math.sin(zw) * l.abst, Math.cos(zw) * l.abst);
      u.uVerh.value = l.verh;
    }
    /* Sonne am Himmel des Orts: Richtung s (mit Lichtbrechung), dazu die Achsen des Sonnenbilds */
    function sonnenAchsen(u, l) {
      var ch = Math.cos(l.hoeheS), s = [ch * Math.sin(l.az), ch * Math.cos(l.az), Math.sin(l.hoeheS)], eaz = [Math.cos(l.az), -Math.sin(l.az), 0];
      var eup = [eaz[1] * s[2] - eaz[2] * s[1], eaz[2] * s[0] - eaz[0] * s[2], eaz[0] * s[1] - eaz[1] * s[0]];
      u.uSonne.value.fromArray(s); u.uEaz.value.fromArray(eaz); u.uEup.value.fromArray(eup);
    }
    function zeichneBoden(l, e) {
      var hS = l.hoeheS, ueberHorizont = hS > -0.0047;                    // oberer Sonnenrand über dem Horizont
      if (Z.kulNeu) maleKulisse();
      var gefiltert = Z.brille && Z.fov < 6 * GRAD && l.licht > 0.002 && ueberHorizont;
      var kAz = l.az + Z.dAz, kAlt = grenze(Z.fest ? Z.kAlt : hS + Z.dAlt, -0.3, 1.553);
      var ca = Math.cos(kAlt), sa = Math.sin(kAlt), pk = projektion(Z.fov), tanH = Math.tan(Z.fov / (2 * pk)), seiteV = Z.b / Z.h;
      var vor = [ca * Math.sin(kAz), ca * Math.cos(kAz), sa], rechts = [Math.cos(kAz), -Math.sin(kAz), 0];
      var obenV = [rechts[1] * vor[2] - rechts[2] * vor[1], rechts[2] * vor[0] - rechts[0] * vor[2], rechts[0] * vor[1] - rechts[1] * vor[0]];
      uB.uVor.value.fromArray(vor); uB.uRechts.value.fromArray(rechts); uB.uOben.value.fromArray(obenV);
      sonnenAchsen(uB, l);
      uB.uTanH.value = tanH; uB.uProj.value = pk; uB.uSeite.value = seiteV;
      var pixel = 2 * pk * tanH / (Z.h * dpr);                                // Winkel eines Bildpunkts in der Bildmitte
      uB.uPixW.value = pixel * dpr * 1.1;
      uB.uPix.value = pixel / Math.tan(R_SONNE);
      uB.uScharf.value = U.glatt(1.0, 0.4, pixel / (2 * Math.PI / kulBreite));
      uB.uKulAn.value = Z.kulisse && !weltDa ? 1 : 0;
      fuelleSonne(uB, l);
      /* tiefe Sonne: Abendhimmel, rötliche Sonne, weniger Blendung */
      var rot = Math.pow(1 - U.glatt(0, 0.21, hS), 1.5), frei = Z.kulisse ? sonneFrei(l.az, hS) : 1;
      uB.uTief.value = 1 - U.glatt(0, 0.35, hS);
      uB.uGegen.value = Math.pow(Math.max(0, Math.cos(hS)), 1.5);
      uB.uSonneAz.value.set(Math.sin(l.az), Math.cos(l.az));
      uB.uSonnenFarbe.value.set(1, 0.98 - 0.42 * rot, 0.94 - 0.68 * rot);
      var tagK = U.glatt(-0.1, 0.12, l.hoehe) * (1 - 0.3 * rot), tag = Math.pow(l.licht + 0.0005, 0.33) * tagK;
      uB.uTag.value = tag; uB.uTagK.value = tagK;
      /* Lage im Mondschatten für den Himmel: eigener Abstand von der Schattenachse (ξ − x, η − y), Schattenradien am Ort
         und die Ableitung von (ξ, η) nach einem Schritt am Boden nach Osten und Norden (in Erdradien) */
      var sH = Math.sin(l.H), cH = Math.cos(l.H), sp = Math.sin(Z.ort.lat * GRAD), cp = Math.cos(Z.ort.lat * GRAD);
      uB.uSchXi.value.set(-l.u, -l.v); uB.uSchL.value.set(l.L1, l.L2);
      uB.uSchJ.value.set(cH, -sp * sH, sH * e.sd, cp * e.cd + sp * cH * e.sd);
      uB.uZeit.value = Z.wind;
      /* Fliegende Schatten: in der letzten Minute vor und der ersten nach der Totalität, Streifen parallel zur Sichel.
         Die Streifen sind Ebenen durch die Sonnenrichtung s und die Tangente T an die Sichel; quer dazu am Boden: (s × T).xy */
      var bandAn = Z.abl.total && !l.total && ueberHorizont ? U.glatt(0.009, 0.003, l.licht) * U.glatt(0.03, 0.12, hS) : 0;
      uB.uBaender.value = bandAn;
      if (bandAn > 0) {
        var zwB = l.P - l.q, tx = Math.cos(zwB), ty = Math.sin(zwB), S = uB.uSonne.value, A = uB.uEaz.value, Up = uB.uEup.value;
        var Tx = tx * A.x + ty * Up.x, Ty = tx * A.y + ty * Up.y, Tz = tx * A.z + ty * Up.z;
        var nx = S.y * Tz - S.z * Ty, ny = S.z * Tx - S.x * Tz, nl = Math.sqrt(nx * nx + ny * ny) || 1;
        uB.uBandRicht.value.set(nx / nl, ny / nl);
      }
      uB.uTotal.value = 1 - U.glatt(0, 0.02, l.licht);
      uB.uKorona.value = 1 - U.glatt(0, 0.004, l.licht);
      uB.uGlanz.value = ueberHorizont ? 6 * Math.sqrt(l.licht) * frei * (1 - 0.5 * rot) : 0;
      uB.uLampen.value = 1 - U.glatt(0.10, 0.27, tag);
      var w = l.bedeckung * l.bedeckung / Math.max(l.abst, 1e-6);
      uB.uGlanzOrt.value.set(-uB.uMond.value.x * w, -uB.uMond.value.y * w);
      uB.uDreh.value = -l.q - 0.19;
      uB.uFilter.value = gefiltert ? 1 : 0;
      /* Sterne und Planeten: sichtbar, sobald der Himmel dunkel genug für ihre Helligkeit ist */
      var grenzMag = 2.6 - 18 * (tag - 0.07);
      gestirne.forEach(function (g, i) {
        var hz = horizont(g.ra, g.dek, Z.ort.lat, l.H), q = uB.uObj.value[i];
        var staerke = hz.hoehe > 0.02 ? grenze((grenzMag - g.mag) / 0.8, 0, 1) : 0;
        var cg = Math.cos(hz.hoehe), d = [cg * Math.sin(hz.az), cg * Math.cos(hz.az), Math.sin(hz.hoehe)];
        q.set(d[0], d[1], d[2], gefiltert ? 0 : staerke * 0.95 * Math.pow(10, -0.16 * g.mag));
        if (!g.s) return;
        var zv = d[0] * vor[0] + d[1] * vor[1] + d[2] * vor[2], zeigen = false;
        var th = Math.acos(grenze(zv, -1, 1));
        if (Z.schilder && !gefiltert && staerke > 0.5 && th < pk * 1.45) {
          var rho = Math.tan(th / pk) / tanH / Math.max(1e-6, Math.sin(th));
          var x = (d[0] * rechts[0] + d[1] * rechts[1]) * rho / seiteV, y = (d[0] * obenV[0] + d[1] * obenV[1] + d[2] * obenV[2]) * rho;
          if (Math.abs(x) < 0.96 && Math.abs(y) < 0.9) {
            zeigen = true;
            g.s.el.style.transform = "translate(" + ((x * 0.5 + 0.5) * Z.b + 6).toFixed(1) + "px," + ((-y * 0.5 + 0.5) * Z.h).toFixed(1) + "px)";
            g.s.el.style.opacity = "1";
          }
        }
        g.s.el.style.visibility = zeigen ? "visible" : "hidden";
      });
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, Z.b, Z.h);
      viereck.material = matB;
      renderer.render(vollSzene, vollKamera);
      if (weltDa && Z.kulisse) {
        var t0 = performance.now();
        welt.zeichne({ b: Z.b, h: Z.h, dpr: dpr, pixel: pixel, lichtW: ueberHorizont ? Math.sqrt(l.licht) * (1 - 0.5 * rot) : 0, gefiltert: gefiltert });
        /* Schafft der Rechner die 3D-Welt nicht (über 0,2 s je Bild, gemessen an der Zeit bis zum nächsten Bild), zurück zur gemalten Kulisse */
        if (weltZeit.length < 24) { weltZeit.push(t0); if (weltZeit.length === 24 && (weltZeit[23] - weltZeit[8]) / 15 > 200 && !Z.weltFest) weltAus("Die 3D-Kulisse ist für dieses Gerät zu schwer. Du siehst die gemalte Kulisse."); }
      }
      return gefiltert;
    }
    /* kleines Bild: die Sonne durch den Schutzfilter, immer Zenit oben */
    function zeichneBrille(l) {
      var kr = brille.getBoundingClientRect(), br = cv.getBoundingClientRect();
      if (kr.width < 8) return;
      fuelleSonne(uK, l); sonnenAchsen(uK, l);
      uK.uKulAn.value = Z.ansicht === "boden" && Z.kulisse && !Z.kulNeu && !weltDa ? 1 : 0;
      uK.uPix.value = 3.5 / (kr.width * dpr);
      uK.uPixW.value = 3.5 * Math.tan(R_SONNE) / kr.width;
      renderer.setScissorTest(true);
      renderer.setViewport(kr.left - br.left, br.bottom - kr.bottom, kr.width, kr.height);
      renderer.setScissor(kr.left - br.left, br.bottom - kr.bottom, kr.width, kr.height);
      viereck.material = matK;
      renderer.render(vollSzene, vollKamera);
      renderer.setScissorTest(false);
    }

    /* ----- Zeichnen: aus dem All ----- */
    function zeichneAll(e) {
      var k = sonnenRichtung(e), lw = Math.atan2(k[1], k[0]);
      S3.copy(d3(k));
      OST3.copy(d3([-Math.sin(lw), Math.cos(lw), 0]));
      NORD3.copy(d3([-e.sd * Math.cos(lw), -e.sd * Math.sin(lw), e.cd]));
      uE.uXY.value.set(e.x, e.y); uE.uL.value.set(e.l1, e.l2);
      uE.uPfadAn.value = Z.pfad ? 1 : 0;
      var mo = mondOrt(e), fuss = d3(mo.fuss);
      mond.position.copy(d3(mo.ort));
      [kernKegel, halbKegel].forEach(function (kg) {
        kg.visible = Z.kegel && Z.cDist > 4;             // aus der Nähe stören die Kegel nur
        kg.material.opacity = kg.userData.deck * U.glatt(4, 9, Z.cDist);
        kg.scale.set(1, mo.abstand, 1);
        kg.position.copy(fuss).addScaledVector(S3, mo.abstand / 2);
        kg.quaternion.setFromUnitVectors(Y_ACHSE, S3);
      });
      var zc = zentral(e.t), p = pfad();
      if (Z.blickAll === "folgen") {
        var c = zc || (e.t < 0 ? p.mitte[0] : p.mitte[p.mitte.length - 1]), v = d3(vek(c.lat, c.lon));
        Z.zAz = Math.atan2(v.x, v.z); Z.zEl = Math.asin(v.y); Z.zZiel.set(0, 0, 0);
      }
      kamera.position.set(Math.cos(Z.cEl) * Math.sin(Z.cAz), Math.sin(Z.cEl), Math.cos(Z.cEl) * Math.cos(Z.cAz)).multiplyScalar(Z.cDist).add(Z.ziel);
      kamera.up.set(0, 1, 0);
      kamera.lookAt(Z.ziel);
      kamera.near = Math.max(0.02, (Z.cDist - 1.2) * 0.3); kamera.far = 9000;
      kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
      sonnenFleck.position.copy(S3).multiplyScalar(3000);
      sonnenFleck.quaternion.copy(kamera.quaternion);
      function vorn(s) { return hilf.copy(kamera.position).sub(s.welt).dot(s.welt) > 0.05 ? 1 : 0; }
      var an = Z.schilder ? 1 : 0, nahAn = U.glatt(3.0, 2.3, Z.cDist);
      sOrt.alpha = an * vorn(sOrt);
      sOrte.forEach(function (s) { s.alpha = s.ort === Z.ort ? 0 : an * nahAn * vorn(s); });
      sMond.welt.copy(mond.position); sMond.alpha = an * U.glatt(14, 30, Z.cDist);
      if (zc) { sKern.welt.copy(d3(vek(zc.lat, zc.lon))).multiplyScalar(1.003); sKern.alpha = an * vorn(sKern); }
      else sKern.alpha = 0;
      schilderAll.aktualisiere(kamera, Z.b, Z.h);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, Z.b, Z.h);
      renderer.clear();
      renderer.render(szene, kamera);
    }

    /* ----- Texte ----- */
    var letzterText = -1e9;
    function zeigeTexte(l, e, jetzt) {
      var a = Z.abl, o = Z.ort;
      rZeit.value = String((Z.t - Z.tA) / (Z.tB - Z.tA));
      setze(zeitUhr, uhrzeit(Z.t, o.utc));
      if (jetzt - letzterText < 90) { Z.neu = true; return; }
      letzterText = jetzt;
      setze(hudKopf, F.datum + " · " + o.name);
      var titel, zeile;
      var unterH = l.hoeheS < -0.0047, morgens = Math.sin(l.H) < 0;
      if (unterH) { titel = morgens ? "Die Sonne ist noch nicht aufgegangen" : "Die Sonne ist untergegangen"; zeile = !a.teil ? "Wähl einen anderen Ort." : morgens ? "Hier beginnt die Finsternis vor Sonnenaufgang. Lass die Zeit laufen." : "Hier geht die Sonne während der Finsternis unter."; }
      else if (l.total) { titel = "Totalität"; zeile = "Noch " + dauerText((a.k3 - Z.t) * 3600) + ". Die Korona ist zu sehen, ganz ohne Schutzfilter. Am Horizont leuchtet es ringsum."; }
      else if (l.licht < 0.003 && a.total) { titel = "Diamantring"; zeile = "Der letzte Rest Sonne blitzt zwischen den Mondbergen hindurch."; }
      else if (l.bedeckung > 0) {
        titel = "Partielle Phase"; zeile = "Der Mond bedeckt " + zahl(l.bedeckung * 100, l.bedeckung > 0.99 ? 1 : 0) + " % der Sonnenscheibe.";
        /* was man in diesem Moment um sich herum bemerkt */
        if (a.total && l.licht < 0.009) zeile += Z.t < a.max ? " Über den Boden huschen fliegende Schatten, im Westen wird der Himmel dunkel." : " Der Schatten zieht nach Osten ab, über den Boden huschen fliegende Schatten.";
        else if (l.licht < 0.08) zeile += " Das Licht ist fahl wie in der Dämmerung, Vögel werden still.";
        else if (l.licht < 0.3) zeile += " Das Licht wird fahl, die Schatten wirken seltsam scharf.";
        else if (l.bedeckung > 0.2) zeile += " Ohne Brille merkst du davon noch nichts.";
      }
      else if (!a.teil) { titel = "Keine Finsternis"; zeile = "Der Schatten des Mondes zieht an diesem Ort vorbei."; }
      else { titel = Z.t < a.max ? "Vor der Finsternis" : "Nach der Finsternis"; zeile = "Die Sonne scheint wie an jedem anderen Tag."; }
      setze(hudTitel, titel); setze(hudZeile, zeile);
      setze(hudZeile2, a.total && !l.total && Z.t < a.k2 ? "Totalität in " + dauerText((a.k2 - Z.t) * 3600) : "");
      setze(wBed, zahl(l.bedeckung * 100, l.bedeckung > 0.99 && l.bedeckung < 1 ? 2 : 0) + " %");
      setze(wLicht, unterH ? "Dämmerung" : l.total ? "wie in tiefer Dämmerung, helle Sterne sichtbar" : zahl(l.licht * 100, l.licht < 0.1 ? 1 : 0) + " % eines normalen Tages");
      setze(wHoehe, unterH ? "unter dem Horizont" : zahl(l.hoeheS / GRAD, l.hoeheS < 0.175 ? 1 : 0) + "°");
      setze(wVerh, zahl((l.verh - 1) * 100, 1) + " % größer als die Sonne");
      var kuehl = abkuehlung();
      setze(wTemp, kuehl < 0.25 ? "noch nicht spürbar" : "etwa " + zahl(Math.round(kuehl * 2) / 2, 1) + " °C kühler");
      var sch = schatten(Z.t);
      wBreite._zeile.hidden = wTempoS._zeile.hidden = !sch;
      if (sch) {
        setze(wBreite, tausender(sch.breite) + " km breit");
        setze(wTempoS, zahl(sch.tempo, 2) + " km/s (" + tausender(Math.round(sch.tempo * 360) * 10) + " km/h)");
      }
      setze(wMond, tausender(Math.round(mondOrt(e).abstand * R_ERDE / 100) * 100) + " km");
      var zeigeBrille = !unterH && !(Z.ansicht === "boden" && Z.gefiltert);
      brille.hidden = !zeigeBrille;
      setze(brilleTitel, Z.ansicht === "all" ? "Sonne über " + o.name : "Durch die Finsternisbrille");
      setze(brilleText, l.total ? "Totalität: Brille ab!" : "");
      sicheln.hidden = brille.hidden || l.bedeckung < 0.03 || l.total || l.licht < 0.0015 || l.hoeheS < 0.07;
      if (!sicheln.hidden) zeichneSicheln(l);
    }
    /* Sicheln: ein Stempel mit dem Bild der Sonne (Scheibe minus Mond), viele Male auf den schattigen Boden gesetzt.
       Blick von oben auf den Boden vor dir, die Sonne steht im Bild oben. Die Lochkamera vertauscht links und rechts;
       steht die Sonne tief, fällt das Licht schräg ein und die Bilder werden zu langen Ovalen (Faktor 1/sin Höhe). */
    var sichelOrte = (function () { var zf = U.zufall(77), liste = [], i; for (i = 0; i < 30; i++) liste.push([zf(), zf(), 0.55 + 0.9 * zf() * zf(), 0.4 + 0.6 * zf()]); return liste; })();
    var sichelStempel = document.createElement("canvas"), sichelAlt = "";
    sichelStempel.width = sichelStempel.height = 96;
    function zeichneSicheln(l) {
      var b = sichelCv.clientWidth;
      if (b < 8) return;
      var px = Math.round(b * dpr), zw = l.P - l.q, mx = -Math.sin(zw) * l.abst, my = Math.cos(zw) * l.abst, streck = 1 / Math.max(0.34, Math.sin(l.hoeheS));
      var g = Z.kul ? Z.kul.a : [0.4, 0.4, 0.4], schluessel = [px, mx.toFixed(2), my.toFixed(2), l.verh.toFixed(3), streck.toFixed(2), g[0]].join();
      if (schluessel === sichelAlt) return;
      sichelAlt = schluessel;
      var st = sichelStempel.getContext("2d"), R = 22;
      st.globalCompositeOperation = "source-over"; st.clearRect(0, 0, 96, 96);
      st.fillStyle = "#fff0cf"; st.beginPath(); st.arc(48, 48, R, 0, 6.2832); st.fill();
      st.globalCompositeOperation = "destination-out"; st.beginPath(); st.arc(48 - mx * R, 48 - my * R, R * l.verh, 0, 6.2832); st.fill();
      if (sichelCv.width !== px) sichelCv.width = sichelCv.height = px;
      var c = sichelCv.getContext("2d");
      c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
      c.fillStyle = "rgb(" + Math.round(g[0] * 96) + "," + Math.round(g[1] * 96) + "," + Math.round(g[2] * 96) + ")"; c.fillRect(0, 0, px, px);
      c.globalCompositeOperation = "lighter";
      sichelOrte.forEach(function (q) {
        var k = px * 0.062 * q[2] / R, w = 96 * k, h = 96 * k * streck;
        c.globalAlpha = q[3];
        c.drawImage(sichelStempel, q[0] * px - w / 2, q[1] * px - h / 2, w, h);
      });
      c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    }
    /* Bild speichern: das gezeichnete Bild mit einer Zeile Datum, Ort und Uhrzeit, als PNG */
    function foto() {
      var b = document.createElement("canvas"), o = Z.ort;
      b.width = cv.width; b.height = cv.height;
      var c = b.getContext("2d"), gr = Math.max(13, Math.round(b.height / 50));
      c.drawImage(cv, 0, 0);
      var text = F.datum + " · " + o.name + " · " + uhrzeit(Z.t, o.utc) + (o.utc !== undefined ? " Ortszeit" : " Weltzeit");
      c.font = "500 " + gr + "px Inter, system-ui, sans-serif"; c.textBaseline = "middle";
      c.fillStyle = "rgba(4,8,18,0.6)"; c.fillRect(0, 0, c.measureText(text).width + gr * 1.6, gr * 2.1);
      c.fillStyle = "rgba(255,255,255,0.94)"; c.fillText(text, gr * 0.8, gr * 1.1);
      b.toBlob(function (blob) {
        if (!blob) return;
        var a = el("a"), url = URL.createObjectURL(blob);
        a.href = url; a.download = "sonnenfinsternis-" + F.id + "-" + (o.id || "eigener-ort") + ".png";
        document.body.append(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      }, "image/png");
    }

    /* ----- Bildschleife: gezeichnet wird nur, wenn sich etwas ändert ----- */
    var vorher = 0;
    function bild(jetzt) {
      requestAnimationFrame(bild);
      var dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt;
      if (Z.laeuft) {
        Z.t += rate() * dt / 3600;
        if (Z.t >= Z.tB) { Z.t = Z.tB; setzeLauf(false); }
        Z.wind += dt;                    // Wolken, Wasser und fliegende Schatten bewegen sich nur, solange die Zeit läuft
        Z.neu = true;
      }
      if (Z.ansicht === "boden" && Z.blickBoden === "rund" && !U.wenigBewegung && !zieh) { Z.zdAz += dt * 0.075; Z.neu = true; }
      /* Blick gleitet zum Ziel */
      var k = U.wenigBewegung ? 1 : 1 - Math.exp(-dt * 5), ruhe = true;
      function gleite(von, zu, winkel) {
        var d = zu - von;
        if (winkel) d = Math.atan2(Math.sin(d), Math.cos(d));
        if (Math.abs(d) > 1e-4 * (Math.abs(zu) + 0.01)) ruhe = false;
        return von + d * k;
      }
      if (Z.ansicht === "boden") {
        Z.fov = Math.exp(gleite(Math.log(Z.fov), Math.log(Z.zFov)));
        Z.dAz = gleite(Z.dAz, Z.zdAz); Z.dAlt = gleite(Z.dAlt, Z.zdAlt); Z.kAlt = gleite(Z.kAlt, Z.zkAlt);
      } else {
        Z.cAz = gleite(Z.cAz, Z.zAz, true); Z.cEl = gleite(Z.cEl, Z.zEl);
        Z.cDist = Math.exp(gleite(Math.log(Z.cDist), Math.log(Z.zDist)));
        if (Z.ziel.distanceTo(Z.zZiel) > 1e-3) { ruhe = false; Z.ziel.lerp(Z.zZiel, k); }
      }
      if (!ruhe) Z.neu = true;
      if (!Z.neu) return;
      Z.neu = false;
      var e = elemente(Z.t);
      L = lage(e, Z.abl.ort);
      if (Z.ansicht === "boden") Z.gefiltert = zeichneBoden(L, e); else zeichneAll(e);
      zeigeTexte(L, e, jetzt);
      if (Z.foto) { Z.foto = false; foto(); Z.neu = true; }
      else if (!brille.hidden) zeichneBrille(L);
      if (karte && Z.karte && (karteNeu || Z.t !== karteT)) {
        if (jetzt - karteZeit > 45) { karte.zeichne(Z.t); karteT = Z.t; karteNeu = false; karteZeit = jetzt; } else Z.neu = true;
      }
    }

    /* ----- Eingaben ----- */
    var zeiger = {}, zieh = null;
    function zoome(f) {
      if (Z.ansicht === "boden") {
        var alt = Z.zFov;
        Z.zFov = grenze(Z.zFov * f, 1.3 * GRAD, 150 * GRAD); Z.blickBoden = "";
        if (Z.fest) Z.zkAlt = grenze(Z.zkAlt * Z.zFov / alt, -0.3, 1.553);          // Vor Ort: der Horizont bleibt beim Zoomen an seiner Stelle im Bild
      }
      else { Z.zDist = grenze(Z.zDist * f, 1.25, 220); if (Z.blickAll !== "folgen") Z.blickAll = ""; }
      zeigeBlick(); neu();
    }
    cv.addEventListener("pointerdown", function (ev) {
      zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      zieh = { x: ev.clientX, y: ev.clientY, weg: 0, d: 0 };
      try { cv.setPointerCapture(ev.pointerId); } catch (f) { /* ohne */ }
    });
    cv.addEventListener("pointermove", function (ev) {
      var p = zeiger[ev.pointerId];
      if (!p || !zieh) return;
      var ids = Object.keys(zeiger);
      if (ids.length >= 2) {
        p.x = ev.clientX; p.y = ev.clientY;
        var a = zeiger[ids[0]], b = zeiger[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (zieh.d) zoome(zieh.d / d);
        zieh.d = d; zieh.weg = 99;
        return;
      }
      var dx = ev.clientX - p.x, dy = ev.clientY - p.y;
      p.x = ev.clientX; p.y = ev.clientY;
      zieh.weg += Math.abs(dx) + Math.abs(dy);
      if (Z.ansicht === "boden") {
        var hS = L ? L.hoeheS : 0, jePx = 2 * projektion(Z.fov) * Math.tan(Z.fov / (2 * projektion(Z.fov))) / Z.h, alt = grenze(Z.fest ? Z.kAlt : hS + Z.dAlt, -0.3, 1.5);
        Z.zdAz = Z.dAz = Z.dAz - dx * jePx / Math.max(0.2, Math.cos(alt));
        if (Z.fest) Z.zkAlt = Z.kAlt = grenze(Z.kAlt + dy * jePx, -0.3, 1.553);
        else Z.zdAlt = Z.dAlt = grenze(Z.dAlt + dy * jePx, -0.3 - hS, 1.553 - hS);
        Z.blickBoden = "";
      } else {
        var je = Math.min(0.006, 0.9 * (Z.cDist - 1) / Z.h + 0.0006);
        Z.zAz = Z.cAz = Z.cAz - dx * je;
        Z.zEl = Z.cEl = grenze(Z.cEl + dy * je, -1.5, 1.5);
        Z.blickAll = "";
      }
      zeigeBlick(); neu();
    });
    function los(ev) {
      delete zeiger[ev.pointerId];
      if (zieh && zieh.weg < 6 && ev.type === "pointerup" && Z.ansicht === "all") klickErde(ev);
      if (!Object.keys(zeiger).length) zieh = null; else if (zieh) zieh.d = 0;
    }
    cv.addEventListener("pointerup", los);
    cv.addEventListener("pointercancel", los);
    /* Klick auf die Erdkugel: Schnitt des Sehstrahls mit der Kugel → neuer Ort */
    function klickErde(ev) {
      var r = cv.getBoundingClientRect();
      hilf.set((ev.clientX - r.left) / r.width * 2 - 1, -((ev.clientY - r.top) / r.height * 2 - 1), 0.5).unproject(kamera).sub(kamera.position).normalize();
      var bq = kamera.position.dot(hilf), cq = kamera.position.lengthSq() - 1, disk = bq * bq - cq;
      if (disk < 0) return;
      var s = -bq - Math.sqrt(disk);
      if (s < 0) return;
      var p = kamera.position.clone().addScaledVector(hilf, s), ll = latlon([p.x, -p.z, p.y]);
      setzeOrt(freierOrt(ll[0], ll[1]), false);
      adresse();
    }
    buehne.addEventListener("wheel", function (ev) { ev.preventDefault(); zoome(Math.exp(grenze(ev.deltaY, -120, 120) * 0.0022)); }, { passive: false });
    bStart.addEventListener("click", function () { setzeLauf(!Z.laeuft); });
    bGanz.addEventListener("click", function () {
      Z.t = Z.tA; wTempo.value = Z.tempo = "auto";
      setzeLauf(true);
    });
    rZeit.addEventListener("input", function () { setzeZeit(Z.tA + Number(rZeit.value) * (Z.tB - Z.tA)); });
    wTempo.addEventListener("change", function () { Z.tempo = wTempo.value; });
    bBoden.addEventListener("click", function () { setzeAnsicht("boden"); setzeBlick(Z.blickBoden || "ort", true); adresse(); zurBuehne(); });
    bAll.addEventListener("click", function () { setzeAnsicht("all"); setzeBlick(Z.blickAll || "erde", true); adresse(); zurBuehne(); });

    /* Vollbild: echter Vollbildmodus, sonst Ersatz per CSS (z. B. iPhone) */
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function ersatzVollbild(an) {
      rahmen.classList.toggle("spiel-vollbild", an);
      document.documentElement.classList.toggle("spiel-vollbild-offen", an);
      nachVollbild();
    }
    function vollbild() {
      if (echtesVollbild()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      if (rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      var anfrage = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
      if (!anfrage) { ersatzVollbild(true); return; }
      try { var v = anfrage.call(rahmen); if (v && v.catch) v.catch(function () { ersatzVollbild(true); }); } catch (f) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      rahmen.classList.toggle("flug-voll", echtesVollbild() || rahmen.classList.contains("spiel-vollbild"));
      passeAn();
    }
    vollEcke.addEventListener("click", vollbild);
    fotoEcke.addEventListener("click", function () { Z.foto = true; neu(); });
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false); });
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || /^(INPUT|SELECT|BUTTON)$/.test(ev.target.tagName) && ev.key === " ") return;
      var schritt = (ev.shiftKey ? 60 : 5) / 3600;
      if (ev.key === "f" || ev.key === "F") vollbild();
      else if (ev.key === " ") { ev.preventDefault(); setzeLauf(!Z.laeuft); }
      else if (ev.target.tagName === "INPUT" || ev.target.tagName === "SELECT") return;
      else if (ev.key === "ArrowRight") { ev.preventDefault(); setzeZeit(Z.t + schritt); }
      else if (ev.key === "ArrowLeft") { ev.preventDefault(); setzeZeit(Z.t - schritt); }
      else if (ev.key === "+" || ev.key === "=") zoome(0.8);
      else if (ev.key === "-") zoome(1.25);
    });

    passeAn();
    liesAdresse();
    requestAnimationFrame(bild);
    /* für Tests (Konsole): Zustand, Uniforms und die wichtigsten Befehle */
    buehne._fin = { Z: Z, uB: uB, uE: uE, kamera: kamera, lage: function () { return L; }, zeit: setzeZeit, ort: setzeOrt, orte: function () { return F.orte; },
      finsternis: function (id, ortId) { var f = FINSTERNISSE.filter(function (q) { return q.id === id; })[0]; setzeFinsternis(f, f.orte.filter(function (o) { return o.id === ortId; })[0]); },
      ansicht: setzeAnsicht, blick: setzeBlick, lauf: setzeLauf, neu: neu, kulisse: [kulF, kulL], karte: karte, welt: welt, weltAus: weltAus };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buehne = document.querySelector('.uni-buehne[data-universum="sonnenfinsternis"]');
    if (buehne) start(buehne);
  });
})();
