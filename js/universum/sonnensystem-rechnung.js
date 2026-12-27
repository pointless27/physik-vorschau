
(function (welt) {
  "use strict";
  var RAD = Math.PI / 180, TAG = 86400000, AE = 149597870.7;
  var SCHIEFE = 23.4392911 * RAD;                       // Neigung der Erdachse 2000
  function sin(x) { return Math.sin(x * RAD); }
  function cos(x) { return Math.cos(x * RAD); }

  /* Tage seit dem 1.1.2000, 12 Uhr. Die Atomzeit der Bahnformeln geht der
     Uhrzeit 69 s voraus, das wird mitgerechnet. */
  function tage(ms) { return (ms - Date.UTC(2000, 0, 1, 12)) / TAG + 69.184 / 86400; }

  /* ------------------------------------------------------------ Körper
     r = Radius am Äquator [km], platt = Abplattung, g = Schwerkraft an der
     Oberfläche [m/s²], pol = [Rektaszension, Deklination] des Nordpols [°],
     w = [W0, Wd] Nullmeridian [°, ° je Tag], el = Bahnelemente
     (a [AE], e, i, L, Perihel, Knoten [°], danach die Änderung je
     Jahrhundert). */
  var KEP = {
    /* Näherungen, falls die Datendatei fehlt */
    ceres: [2.7660, 0.0785, 10.586, 80.27, 73.64, 291.38, 9000.5, 1680.2],
    pluto: [39.482, 0.2488, 17.140, 110.30, 113.76, 14.86, 0, 90560],
    haumea: [43.18, 0.1951, 28.21, 122.16, 239.04, 218.2, 9000.5, 103650],
    makemake: [45.43, 0.1613, 28.98, 79.62, 294.83, 165.5, 9000.5, 111850],
    eris: [67.86, 0.4361, 44.04, 35.95, 151.64, 205.99, 9000.5, 204200],
    halley: [17.834, 0.96714, 162.26, 58.42, 111.33, 0, -5077.6, 27510]
  };
  /* Halley: Durchgänge durch den sonnennächsten Punkt */
  var HALLEY = ["1607-10-27", "1682-09-15", "1759-03-13", "1835-11-16", "1910-04-20", "1986-02-09", "2061-07-28", "2134-03-27"]
    .map(function (d) { return Date.parse(d + "T00:00:00Z"); });
  function NACH_ID_VORAB(id) { for (var i = 0; i < KOERPER.length; i++) if (KOERPER[i].id === id) return KOERPER[i]; return { name: id }; }
  var KOERPER = [
    { id: "sonne", name: "Sonne", art: "Stern", r: 695700, platt: 0, g: 274, pol: [286.13, 63.87], w: [84.176, 14.1844] },
    { id: "merkur", name: "Merkur", art: "Planet", r: 2439.7, platt: 0, g: 3.70, pol: [281.01, 61.41], w: [329.5469, 6.1385025],
      el: [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081] },
    { id: "venus", name: "Venus", art: "Planet", r: 6051.8, platt: 0, g: 8.87, pol: [272.76, 67.16], w: [160.20, -1.4813688],
      el: [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255, 0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418] },
    { id: "erde", name: "Erde", art: "Planet", r: 6378.1, platt: 0.00335, g: 9.81, pol: [0, 90], w: [190.147, 360.9856235],
      el: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0] },
    { id: "mond", name: "Mond", art: "Mond der Erde", um: "erde", r: 1737.4, platt: 0, g: 1.62, tage: 27.32 },
    { id: "mars", name: "Mars", art: "Planet", r: 3396.2, platt: 0.00589, g: 3.71, pol: [317.681, 52.887], w: [176.630, 350.89198226],
      el: [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343] },
    { id: "jupiter", name: "Jupiter", art: "Planet", r: 71492, platt: 0.06487, g: 24.79, pol: [268.057, 64.495], w: [284.95, 870.536],
      el: [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106] },
    { id: "io", name: "Io", art: "Mond des Jupiter", um: "jupiter", r: 1821.6, platt: 0, g: 1.80, tage: 1.769 },
    { id: "europa", name: "Europa", art: "Mond des Jupiter", um: "jupiter", r: 1560.8, platt: 0, g: 1.31, tage: 3.551 },
    { id: "ganymed", name: "Ganymed", art: "Mond des Jupiter", um: "jupiter", r: 2634.1, platt: 0, g: 1.43, tage: 7.155 },
    { id: "kallisto", name: "Kallisto", art: "Mond des Jupiter", um: "jupiter", r: 2410.3, platt: 0, g: 1.24, tage: 16.689 },
    { id: "saturn", name: "Saturn", art: "Planet", r: 60268, platt: 0.09796, g: 10.44, pol: [40.589, 83.537], w: [38.90, 810.7939024],
      el: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794] },
    { id: "uranus", name: "Uranus", art: "Planet", r: 25559, platt: 0.02293, g: 8.69, pol: [257.311, -15.175], w: [203.81, -501.1600928],
      el: [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503, -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589] },
    { id: "neptun", name: "Neptun", art: "Planet", r: 24764, platt: 0.0171, g: 11.15, pol: [299.36, 43.46], w: [249.978, 541.1397757],
      el: [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664] },
    /* Zwergplaneten und Halley: kep = [a (AE), e, i, Knoten, Perihel-Argument, mittlere Anomalie (°),
       Zeitpunkt dazu (Tage seit 1.1.2000, 12 Uhr), Umlauf (Tage)], Ekliptik 2000 (JPL Small-Body Database) */
    { id: "ceres", name: "Ceres", art: "Zwergplanet", r: 469.7, platt: 0.045, g: 0.28, pol: [291.418, 66.764], w: [170.650, 952.1532],
      kep: KEP.ceres },
    { id: "pluto", name: "Pluto", art: "Zwergplanet", r: 1188.3, platt: 0, g: 0.62, pol: [132.993, -6.163], w: [302.695, 56.3625225],
      kep: KEP.pluto },
    { id: "haumea", name: "Haumea", art: "Zwergplanet", r: 780, platt: 0.3, g: 0.40, tagH: 3.9155,
      kep: KEP.haumea },
    { id: "makemake", name: "Makemake", art: "Zwergplanet", r: 715, platt: 0.02, g: 0.5, tagH: 22.83,
      kep: KEP.makemake },
    { id: "eris", name: "Eris", art: "Zwergplanet", r: 1163, platt: 0, g: 0.82, tagH: 378.9,
      kep: KEP.eris },
    { id: "halley", name: "Halley", art: "Komet", r: 5.5, platt: 0.4, g: 0.0003, tagH: 52.8,
      kep: KEP.halley, durchgaenge: HALLEY }
  ];
  /* Alle weiteren Monde aus der erzeugten Datei. Je Mond:
     [id, Name, a (km), e, Perizentrum ω, mittlere Anomalie M, Neigung i, Knoten Ω (alle ° am 1.1.2000, 12 Uhr),
      n (° je Tag), ω-Drift, Ω-Drift (° je Jahr), Bezugsebene (Nummer in "ebenen"), Radius (km), GM (km³/s²),
      Gruppe, Entdeckungsjahr, Radius nur geschätzt (0/1), Schaukeln [Ausschlag, Phase, ° je Jahr] (nur Mimas, Tethys)]
     Die mittlere Anomalie ist so gesetzt, dass der Mond am 1.1.2027 dort steht, wo ihn JPL Horizons hat. */
  var DATEN = welt.SONNENSYSTEM_MONDE || { ebenen: [], monde: {} };
  /* genauere Bahnelemente der Zwergplaneten und Halleys aus derselben Datei */
  KOERPER.forEach(function (k) { if (k.kep && DATEN.kep && DATEN.kep[k.id]) k.kep = DATEN.kep[k.id]; });
  var KEPLER_MOND = {};
  var EBENEN = DATEN.ebenen.map(function (e) {
    /* e = [Rektaszension, Deklination] des Pols der Bezugsebene; Länge zählt ab der Stelle,
       an der die Ebene den Himmelsäquator nach Norden kreuzt. Ekliptik: null */
    if (!e) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    var z = vomAequator(e[0], e[1]), x = vomAequator(e[0] + 90, 0);
    return [x, kreuz(z, x), z];
  });
  Object.keys(DATEN.monde).forEach(function (planetId) {
    var planet = NACH_ID_VORAB(planetId), nachNeptun = KOERPER.length;
    DATEN.monde[planetId].forEach(function (m) {
      if (KOERPER.some(function (k) { return k.id === m[0]; })) return;      // Mond, Io, Europa, Ganymed, Kallisto: eigene Rechnung
      var k = { id: m[0], name: m[1], art: "Mond des " + planet.name, um: planetId, r: m[12], platt: 0,
        g: m[13] ? m[13] / (m[12] * m[12]) * 1000 : 0, tage: 360 / m[8], gruppe: m[14], jahr: m[15],
        geschaetzt: !!m[16],
        mond: { a: m[2], e: m[3], w: m[4], M: m[5], i: m[6], kn: m[7], n: m[8], dw: m[9], dkn: m[10], ebene: EBENEN[m[11]], lib: m[17] } };
      KEPLER_MOND[k.id] = k.mond;
      KOERPER.push(k);
    });
  });
  /* Raumsonden: Tabelle je Sonde { start (ms), t: [Tage seit 1.1.2000, 12 Uhr], p: [x, y, z, …] (km), v: [vx, vy, vz, …] (km/s) } */
  var SONDEN = welt.SONNENSYSTEM_SONDEN || {};
  [["voyager1", "Voyager 1", 1977], ["voyager2", "Voyager 2", 1977], ["pioneer10", "Pioneer 10", 1972], ["pioneer11", "Pioneer 11", 1973], ["newhorizons", "New Horizons", 2006]].forEach(function (s) {
    if (SONDEN[s[0]]) KOERPER.push({ id: s[0], name: s[1], art: "Raumsonde", sonde: true, r: 0.004, platt: 0, g: 0, jahr: s[2] });
  });

  var NACH_ID = {};
  KOERPER.forEach(function (k) { NACH_ID[k.id] = k; });

  /* ------------------------------------------------------------ Planeten */
  /* Bahnelemente zum Zeitpunkt; E = exzentrische Anomalie [rad] */
  function kepler(M, e) {
    M = M % (2 * Math.PI); if (M > Math.PI) M -= 2 * Math.PI; if (M < -Math.PI) M += 2 * Math.PI;
    var E = e < 0.8 ? M + e * Math.sin(M) : (M < 0 ? -1 : 1) * Math.PI * 0.9 * Math.pow(Math.abs(M) / Math.PI, 0.4), k;
    for (k = 0; k < 30; k++) {
      var dE = (M - E + e * Math.sin(E)) / (1 - e * Math.cos(E));
      E += dE; if (Math.abs(dE) < 1e-12) break;
    }
    return E;
  }
  function bahn(id, ms) {
    var K = NACH_ID[id], el = K.el, T = tage(ms) / 36525, w = [], k, M;
    if (el) {
      for (k = 0; k < 6; k++) w.push(el[k] + el[k + 6] * T);
      M = ((w[3] - w[4]) % 360) * RAD;
    } else {
      /* Kepler-Elemente: w = [a, e, i, L (unbenutzt), Länge des Perihels, Knoten] */
      el = K.kep;
      w = [el[0], el[1], el[2], 0, el[4] + el[3], el[3]];
      M = (el[5] + 360 / el[7] * (tage(ms) - el[6])) * RAD;
      if (K.durchgaenge) {                                            // Halley: zwischen zwei festen Durchgängen gleichmäßig
        var D = K.durchgaenge, j = 0;
        while (j < D.length - 2 && ms > D[j + 1]) j++;
        M = 2 * Math.PI * (ms - D[j]) / (D[j + 1] - D[j]);
      }
    }
    var e = w[1], E = kepler(M, e);
    var o = w[4] - w[5], n = w[5], i = w[2];
    return { a: w[0] * AE, e: e, E: E,
      /* die Ellipse liegt in der Ebene, die P (zum sonnennächsten Punkt) und Q aufspannen */
      P: [cos(o) * cos(n) - sin(o) * sin(n) * cos(i), cos(o) * sin(n) + sin(o) * cos(n) * cos(i), sin(o) * sin(i)],
      Q: [-sin(o) * cos(n) - cos(o) * sin(n) * cos(i), -sin(o) * sin(n) + cos(o) * cos(n) * cos(i), cos(o) * sin(i)] };
  }
  function bahnPunkt(w, E) {
    var x = w.a * (Math.cos(E) - w.e), y = w.a * Math.sqrt(1 - w.e * w.e) * Math.sin(E);
    return [w.P[0] * x + w.Q[0] * y, w.P[1] * x + w.Q[1] * y, w.P[2] * x + w.Q[2] * y];
  }
  function planet(id, ms) { var w = bahn(id, ms); return bahnPunkt(w, w.E); }

  /* ---------------------------------------------------------------- Mond
     Von der Erde aus gesehen. himmel-rechnung.js liefert die Länge bezogen
     auf den Frühlingspunkt des Tages; der wandert um 1,397° je Jahrhundert. */
  function mondVonErde(ms) {
    var T = tage(ms) / 36525, m = welt.HimmelRechnung.mond(T);
    var l = m.lon - 1.396971 * T, b = m.lat;
    return [m.km * cos(b) * cos(l), m.km * cos(b) * sin(l), m.km * sin(b)];
  }
  function erde(ms) {
    var s = planet("erde", ms), m = mondVonErde(ms);
    return [s[0] - m[0] / 82.30057, s[1] - m[1] / 82.30057, s[2] - m[2] / 82.30057];
  }

  /* -------------------------------------------------------------- Vektoren */
  function plus(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function minus(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mal(a, f) { return [a[0] * f, a[1] * f, a[2] * f]; }
  function punkt(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function laenge(a) { return Math.sqrt(punkt(a, a)); }
  function einheit(a) { return mal(a, 1 / laenge(a)); }
  /* Richtung aus Rektaszension und Deklination → Ekliptik 2000 */
  function vomAequator(ra, dec) {
    var x = cos(dec) * cos(ra), y = cos(dec) * sin(ra), z = sin(dec);
    return [x, y * Math.cos(SCHIEFE) + z * Math.sin(SCHIEFE), -y * Math.sin(SCHIEFE) + z * Math.cos(SCHIEFE)];
  }

  /* --------------------------------------------------------- Jupitermonde
     u = Winkel des Mondes in seiner Bahn, gezählt von der Stelle zwischen
     Jupiter und Erde (dort zieht er von uns aus gesehen vor Jupiter vorbei),
     in Laufrichtung. r in Jupiterradien. */
  var GALILEI = { io: 0, europa: 1, ganymed: 2, kallisto: 3 };
  function galilei(nr, ms) {
    var d = tage(ms);
    var V = 172.74 + 0.00111588 * d, M = 357.529 + 0.9856003 * d;
    var N = 20.020 + 0.0830853 * d + 0.329 * sin(V), J = 66.115 + 0.9025179 * d - 0.329 * sin(V);
    var A = 1.915 * sin(M) + 0.020 * sin(2 * M), B = 5.555 * sin(N) + 0.168 * sin(2 * N), K = J + A - B;
    var R = 1.00014 - 0.01671 * cos(M) - 0.00014 * cos(2 * M), r = 5.20872 - 0.25208 * cos(N) - 0.00611 * cos(2 * N);
    var delta = Math.sqrt(r * r + R * R - 2 * r * R * cos(K)), psi = Math.asin(R / delta * sin(K)) / RAD, zu = psi - B;
    var u1 = 163.8069 + 203.4058646 * d + zu, u2 = 358.4140 + 101.2916335 * d + zu,
        u3 = 5.7176 + 50.2345180 * d + zu, u4 = 224.8092 + 21.4879800 * d + zu;
    var G = 331.18 + 50.310482 * d, H = 87.45 + 21.569231 * d;
    if (nr === 0) return [u1 + 0.473 * sin(2 * (u1 - u2)), 5.9057 - 0.0244 * cos(2 * (u1 - u2))];
    if (nr === 1) return [u2 + 1.065 * sin(2 * (u2 - u3)), 9.3966 - 0.0882 * cos(2 * (u2 - u3))];
    if (nr === 2) return [u3 + 0.165 * sin(G), 14.9883 - 0.0216 * cos(G)];
    return [u4 + 0.843 * sin(H), 26.3627 - 0.1939 * cos(H)];
  }
  function galileiOrt(id, ms) {
    var jup = planet("jupiter", ms), pol = vomAequator(268.057, 64.495), zurErde = minus(erde(ms), jup);
    var e1 = einheit(minus(zurErde, mal(pol, punkt(zurErde, pol)))), e2 = kreuz(pol, e1);
    var ur = galilei(GALILEI[id], ms), a = ur[1] * 71492;
    return plus(jup, plus(mal(e1, a * cos(ur[0])), mal(e2, a * sin(ur[0]))));
  }

  /* --------------------------------------------- alle anderen Monde (JPL)
     Ellipse gegenüber dem Planeten, in derselben Form wie bahn(): a, e, E, P, Q */
  function mondBahn(id, ms) {
    var m = KEPLER_MOND[id], d = tage(ms), j = d / 365.25;
    var o = m.w + m.dw * j, n = m.kn + m.dkn * j, i = m.i, B = m.ebene;
    var p = [cos(o) * cos(n) - sin(o) * sin(n) * cos(i), cos(o) * sin(n) + sin(o) * cos(n) * cos(i), sin(o) * sin(i)];
    var q = [-sin(o) * cos(n) - cos(o) * sin(n) * cos(i), -sin(o) * sin(n) + cos(o) * cos(n) * cos(i), cos(o) * sin(i)];
    function drehe(v) { return [B[0][0] * v[0] + B[1][0] * v[1] + B[2][0] * v[2], B[0][1] * v[0] + B[1][1] * v[1] + B[2][1] * v[2], B[0][2] * v[0] + B[1][2] * v[1] + B[2][2] * v[2]]; }
    var M = m.M + m.n * d;
    if (m.lib) M += m.lib[0] * sin(m.lib[1] + m.lib[2] * j);         // Mimas und Tethys schaukeln um ihre mittlere Stellung
    return { a: m.a, e: m.e, E: kepler((M % 360) * RAD, m.e), P: drehe(p), Q: drehe(q) };
  }

  /* ------------------------------------------------------------ Raumsonden
     Zwischen zwei Zeilen der Tabelle: Kurve dritten Grades durch beide Orte
     mit beiden Geschwindigkeiten (Hermite). */
  function sonde(id, ms) {
    var S = SONDEN[id], t = tage(ms), T = S.t, n = T.length;
    if (ms < S.start) return null;
    if (t <= T[0]) return [S.p[0], S.p[1], S.p[2]];
    var k, out = [0, 0, 0];
    if (t >= T[n - 1]) {                                               // geradeaus weiter
      for (k = 0; k < 3; k++) out[k] = S.p[3 * (n - 1) + k] + S.v[3 * (n - 1) + k] * (t - T[n - 1]) * 86400;
      return out;
    }
    var lo = S.zuletzt || 0;
    if (!(T[lo] <= t && t < T[lo + 1])) { var a = 0, b = n - 1; while (b - a > 1) { var mi = (a + b) >> 1; if (T[mi] <= t) a = mi; else b = mi; } lo = a; S.zuletzt = lo; }
    var h = (T[lo + 1] - T[lo]) * 86400, u = (t - T[lo]) / (T[lo + 1] - T[lo]), u2 = u * u, u3 = u2 * u;
    var h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
    for (k = 0; k < 3; k++) out[k] = h00 * S.p[3 * lo + k] + h10 * h * S.v[3 * lo + k] + h01 * S.p[3 * lo + 3 + k] + h11 * h * S.v[3 * lo + 3 + k];
    return out;
  }

  /* ------------------------------------------------------------------ Ort */
  function ort(id, ms) {
    if (id === "sonne") return [0, 0, 0];
    if (id === "erde") return erde(ms);
    if (id === "mond") return plus(erde(ms), mondVonErde(ms));
    if (id in GALILEI) return galileiOrt(id, ms);
    if (KEPLER_MOND[id]) { var w = mondBahn(id, ms); return plus(ort(NACH_ID[id].um, ms), bahnPunkt(w, w.E)); }
    if (SONDEN[id]) return sonde(id, ms);
    return planet(id, ms);
  }

  /* -------------------------------------------------------------- Drehung
     pol = Nordpol, null = Richtung, in die der Nullmeridian am Äquator zeigt.
     Monde drehen sich gebunden: dieselbe Seite zeigt immer zum Planeten. */
  function achsen(id, ms) {
    var k = NACH_ID[id], pol, nul, hin;
    if (k.sonde) {                                                    // die Antenne (Pol) zeigt zur Erde
      pol = einheit(minus(erde(ms), ort(id, ms) || [1, 0, 0]));
      nul = einheit(kreuz(pol, Math.abs(pol[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
      return { pol: pol, null: nul };
    }
    if (k.um) {
      var um = NACH_ID[k.um];
      pol = k.um === "erde" ? [0, 0, 1] : um.pol ? vomAequator(um.pol[0], um.pol[1]) : [0, 0, 1];
      hin = minus(ort(k.um, ms), ort(id, ms));
      nul = einheit(minus(hin, mal(pol, punkt(hin, pol))));
      return { pol: pol, null: nul };
    }
    if (!k.pol) {                                                     // ohne IAU-Werte: Achse senkrecht auf der Bahn, gleichmäßige Drehung
      var b = bahn(id, ms), W0 = 360 * (tage(ms) * 24 / k.tagH % 1);
      pol = einheit(kreuz(b.P, b.Q));
      return { pol: pol, null: plus(mal(b.P, cos(W0)), mal(b.Q, sin(W0))) };
    }
    pol = vomAequator(k.pol[0], k.pol[1]);
    var W = k.w[0] + k.w[1] * tage(ms);
    /* Q = Stelle, an der der Äquator des Körpers den Himmelsäquator nach Norden kreuzt */
    var Q = vomAequator(k.pol[0] + 90, 0), quer = kreuz(pol, Q);
    nul = plus(mal(Q, cos(W)), mal(quer, sin(W)));
    return { pol: pol, null: nul };
  }

  welt.SonnensystemPhysik = { AE: AE, TAG: TAG, KOERPER: KOERPER, NACH_ID: NACH_ID, tage: tage, ort: ort, achsen: achsen,
    bahn: bahn, bahnPunkt: bahnPunkt, mondBahn: mondBahn, KEPLER_MOND: KEPLER_MOND, spur: function (id) { return SONDEN[id]; }, galilei: galilei, mondVonErde: mondVonErde,
    plus: plus, minus: minus, mal: mal, punkt: punkt, kreuz: kreuz, laenge: laenge, einheit: einheit, vomAequator: vomAequator };
})(typeof window !== "undefined" ? window : globalThis);
