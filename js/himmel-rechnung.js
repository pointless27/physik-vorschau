
(function (welt) {
  "use strict";
  var RAD = Math.PI / 180, TAG = 86400000;
  function sin(x) { return Math.sin(x * RAD); }
  function cos(x) { return Math.cos(x * RAD); }
  function rund(x) { x %= 360; return x < 0 ? x + 360 : x; }              // 0 … 360
  function halb(x) { x = rund(x); return x > 180 ? x - 360 : x; }         // −180 … 180
  function klemme(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* ms = Zeitpunkt wie Date.now(). Tage seit dem 1.1.2000, 12 Uhr. */
  function tage(ms) { return (ms - Date.UTC(2000, 0, 1, 12)) / TAG; }
  /* Jahrhunderte in gleichmäßiger Zeit: Die Erddrehung geht etwa 70 s nach. */
  function jahrhunderte(ms) { return (tage(ms) + 70 / 86400) / 36525; }

  /* ---------------------------------------------------------------- Sonne */
  function sonne(T) {
    var L = 280.46646 + 36000.76983 * T, M = 357.52911 + 35999.05029 * T, e = 0.016708634 - 0.000042037 * T;
    var C = (1.914602 - 0.004817 * T) * sin(M) + 0.019993 * sin(2 * M) + 0.000289 * sin(3 * M);
    return { lon: rund(L + C - 0.00569), lat: 0, d: 1.000001018 * (1 - e * e) / (1 + e * cos(M + C)) };
  }

  /* ----------------------------------------------------------------- Mond
     Je Zeile: Vielfache von D (Abstand Mond–Sonne), M (Sonne), M' (Mond),
     F (Abstand vom Bahnknoten), dann die Stärke in Millionstel Grad. */
  var MOND_L = [
    [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116],
    [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758],
    [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
    [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861]];
  var MOND_B = [
    [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413],
    [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822],
    [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324], [2, 0, 1, 1, 4200]];
  var MOND_R = [
    [0, 0, 1, 0, -20905355], [2, 0, -1, 0, -3699111], [2, 0, 0, 0, -2955968], [0, 0, 2, 0, -569925], [0, 1, 0, 0, 48888],
    [2, 0, -2, 0, 246158], [2, -1, 0, 0, -204586], [2, 0, 1, 0, -170733], [2, -1, -1, 0, -152138], [0, 1, -1, 0, -129620],
    [1, 0, 0, 0, 108743], [0, 1, 1, 0, 104755]];
  function mond(T) {
    var D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T,
        N = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
    function summe(liste, f) {
      return liste.reduce(function (s, g) { return s + g[4] * f(g[0] * D + g[1] * M + g[2] * N + g[3] * F); }, 0);
    }
    return { lon: rund(218.3164477 + 481267.88123421 * T + summe(MOND_L, sin) / 1e6), lat: summe(MOND_B, sin) / 1e6,
      km: 385000.56 + summe(MOND_R, cos) / 1000 };
  }

  /* -------------------------------------------------------------- Planeten
     a [AE], e, i [°], L [°], Perihel [°], Knoten [°]; darunter die Änderung
     je Jahrhundert. */
  var BAHN = {
    merkur:  [[0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
    venus:   [[0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]],
    erde:    [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]],
    mars:    [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
    jupiter: [[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
    saturn:  [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
    uranus:  [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
    neptun:  [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]]
  };
  function umSonne(name, T) {                                    // x, y, z in AE, Ekliptik 2000
    var b = BAHN[name], w = b[0].map(function (x, k) { return x + b[1][k] * T; });
    var a = w[0], e = w[1], M = halb(w[3] - w[4]), E = M + e / RAD * sin(M), k;
    for (k = 0; k < 6; k++) E += (M - E + e / RAD * sin(E)) / (1 - e * cos(E));       // Kepler-Gleichung
    var x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), o = w[4] - w[5], n = w[5], i = w[2];
    return [(cos(o) * cos(n) - sin(o) * sin(n) * cos(i)) * x + (-sin(o) * cos(n) - cos(o) * sin(n) * cos(i)) * y,
      (cos(o) * sin(n) + sin(o) * cos(n) * cos(i)) * x + (-sin(o) * sin(n) + cos(o) * cos(n) * cos(i)) * y,
      sin(o) * sin(i) * x + cos(o) * sin(i) * y];
  }
  function laenge(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }
  function planet(name, T) {
    var erde = umSonne("erde", T), p = umSonne(name, T);
    function von() { return p.map(function (x, k) { return x - erde[k]; }); }
    var g = von(), d = laenge(g);
    p = umSonne(name, T - d * 0.0057755 / 36525);                // Licht braucht 8,3 min je AE
    g = von(); d = laenge(g);
    var r = laenge(p), R = laenge(erde);
    var phase = Math.acos(klemme((r * r + d * d - R * R) / (2 * r * d), -1, 1)) / RAD;
    /* + 1,397° je Jahrhundert: Die Erdachse taumelt, der Nullpunkt wandert */
    var lon = rund(Math.atan2(g[1], g[0]) / RAD + 1.39697 * T), lat = Math.asin(g[2] / d) / RAD;
    return { lon: lon, lat: lat, d: d, r: r, phase: phase, mag: helligkeit(name, r, d, phase, lon, lat, T) };
  }
  /* Saturn: Sinus des Winkels, unter dem wir auf die Ringe schauen
     (positiv: Wir sehen ihre Nordseite) */
  function ringSinus(lon, lat, T) {
    var ni = 28.075216 - 0.012998 * T, kn = 169.50847 + 1.394681 * T;
    return sin(ni) * cos(lat) * sin(lon - kn) - cos(ni) * sin(lat);
  }
  function helligkeit(name, r, d, i, lon, lat, T) {
    var m = 5 * Math.log(r * d) / Math.LN10;
    if (name === "merkur") return m - 0.42 + 0.0380 * i - 0.000273 * i * i + 0.000002 * i * i * i;
    if (name === "venus") return m - 4.40 + 0.0009 * i + 0.000239 * i * i - 0.00000065 * i * i * i;
    if (name === "mars") return m - 1.52 + 0.016 * i;
    if (name === "jupiter") return m - 9.40 + 0.005 * i;
    if (name === "uranus") return m - 7.19;
    if (name === "neptun") return m - 6.87;
    var sB = Math.abs(ringSinus(lon, lat, T));
    return m - 8.88 + 0.044 * i - 2.60 * sB + 1.25 * sB * sB;
  }

  /* Die vier großen Jupitermonde (Meeus, Kap. 44, einfaches Verfahren).
     Liefert je Mond x (nach Westen) und y (nach Norden, gemessen an der Achse
     des Jupiter) in Jupiterradien; vorn = zwischen Jupiter und uns. */
  function jupiterMonde(ms) {
    var d = tage(ms), V = 172.74 + 0.00111588 * d, M = 357.529 + 0.9856003 * d;
    var N = 20.020 + 0.0830853 * d + 0.329 * sin(V), J = 66.115 + 0.9025179 * d - 0.329 * sin(V);
    var A = 1.915 * sin(M) + 0.020 * sin(2 * M), B = 5.555 * sin(N) + 0.168 * sin(2 * N), K = J + A - B;
    var R = 1.00014 - 0.01671 * cos(M) - 0.00014 * cos(2 * M), r = 5.20872 - 0.25208 * cos(N) - 0.00611 * cos(2 * N);
    var D = Math.sqrt(r * r + R * R - 2 * r * R * cos(K)), psi = Math.asin(R / D * sin(K)) / RAD, t = d - D / 173;
    var lam = 34.35 + 0.083091 * d + 0.329 * sin(V) + B;
    var DE = 3.12 * sin(lam + 42.8) - 2.22 * sin(psi) * cos(lam + 22) - 1.30 * (r - D) / D * sin(lam - 100.5);
    var u1 = 163.8069 + 203.4058646 * t + psi - B, u2 = 358.4140 + 101.2916335 * t + psi - B,
        u3 = 5.7176 + 50.2345180 * t + psi - B, u4 = 224.8092 + 21.4879800 * t + psi - B;
    var G = 331.18 + 50.310482 * t, H = 87.45 + 21.569231 * t;
    return [["Io", u1 + 0.473 * sin(2 * (u1 - u2)), 5.9057 - 0.0244 * cos(2 * (u1 - u2))],
      ["Europa", u2 + 1.065 * sin(2 * (u2 - u3)), 9.3966 - 0.0882 * cos(2 * (u2 - u3))],
      ["Ganymed", u3 + 0.165 * sin(G), 14.9883 - 0.0216 * cos(G)],
      ["Kallisto", u4 + 0.843 * sin(H), 26.3627 - 0.1939 * cos(H)]].map(function (m) {
      return { name: m[0], x: m[2] * sin(m[1]), y: -m[2] * cos(m[1]) * sin(DE), vorn: cos(m[1]) > 0 };
    });
  }

  /* --------------------------------------------- vom Weltall an den Himmel */
  function schiefe(T) { return 23.4392911 - 0.0130042 * T; }
  function aequator(p, T) {
    var e = schiefe(T);
    return { ra: rund(Math.atan2(sin(p.lon) * cos(e) - Math.tan(p.lat * RAD) * sin(e), cos(p.lon)) / RAD),
      dec: Math.asin(sin(p.lat) * cos(e) + cos(p.lat) * sin(e) * sin(p.lon)) / RAD };
  }
  /* Sternzeit am Ort: welche Rektaszension gerade im Süden steht */
  function sternzeit(ms, ort) { return rund(280.46061837 + 360.98564736629 * tage(ms) + ort.lon); }
  function horizont(q, sz, breite) {
    var H = sz - q.ra, sh = sin(breite) * sin(q.dec) + cos(breite) * cos(q.dec) * cos(H);
    return { h: Math.asin(klemme(sh, -1, 1)) / RAD,
      az: rund(Math.atan2(-cos(q.dec) * sin(H), sin(q.dec) * cos(breite) - cos(q.dec) * sin(breite) * cos(H)) / RAD) };
  }
  /* Die Luft hebt alles am Horizont um gut ein halbes Grad an. */
  function gehoben(h) { return h < -1.5 ? h : h + 0.017 / Math.tan((h + 10.3 / (h + 5.11)) * RAD); }

  /* Ein Körper am Himmel. Liefert az, h und (Mond, Planeten) mag, lon … */
  function stand(name, ms, ort) {
    var T = jahrhunderte(ms), p = name === "sonne" ? sonne(T) : name === "mond" ? mond(T) : planet(name, T);
    var o = horizont(aequator(p, T), sternzeit(ms, ort), ort.lat);
    /* Der Mond ist so nah, dass er vom Boden aus tiefer steht als vom Erdmittelpunkt */
    if (name === "mond") o.h -= Math.asin(6371 / p.km * cos(o.h)) / RAD;
    p.az = o.az; p.h = gehoben(o.h);
    return p;
  }
  /* Rektaszension und Deklination von 2000 (Sterne) auf das heutige Datum */
  function vonJ2000(ra, dec, T) {
    var e = schiefe(0), lat = Math.asin(sin(dec) * cos(e) - cos(dec) * sin(e) * sin(ra)) / RAD;
    var lon = Math.atan2(sin(ra) * cos(e) + Math.tan(dec * RAD) * sin(e), cos(ra)) / RAD;
    return aequator({ lon: lon + 1.39697 * T, lat: lat }, T);
  }
  /* Winkel zwischen zwei Punkten am Himmel (h/az oder lat/lon) */
  function abstand(h1, a1, h2, a2) {
    return Math.acos(klemme(sin(h1) * sin(h2) + cos(h1) * cos(h2) * cos(a1 - a2), -1, 1)) / RAD;
  }
  /* Richtung von Punkt 1 zu Punkt 2, gemessen von „oben“ nach rechts */
  function richtung(h1, a1, h2, a2) {
    return Math.atan2(cos(h2) * sin(a2 - a1), cos(h1) * sin(h2) - sin(h1) * cos(h2) * cos(a2 - a1)) / RAD;
  }

  /* ------------------------------------------------------------ Mondphase */
  /* winkel: 0 Neumond, 90 erstes Viertel, 180 Vollmond, 270 letztes Viertel */
  function phase(ms) {
    var T = jahrhunderte(ms), m = mond(T), s = sonne(T);
    var w = rund(m.lon - s.lon), voll = Math.acos(klemme(cos(m.lat) * cos(w), -1, 1)) / RAD;
    return { winkel: w, hell: (1 - cos(voll)) / 2 };
  }
  /* Nächster Zeitpunkt, an dem der Phasenwinkel ziel erreicht wird */
  function naechstePhase(ziel, ab) {
    var t = ab + rund(ziel - phase(ab).winkel) / 12.1907 * TAG, k;
    for (k = 0; k < 6; k++) t += halb(ziel - phase(t).winkel) / 12.1907 * TAG;
    return t < ab ? naechstePhase(ziel, ab + 5 * TAG) : t;
  }

  /* ------------------------------------------------------- Uhrzeit am Ort
     setzeZone legt fest, wessen Uhr gilt (am Anfang Berlin). So stimmt die
     Anzeige auch, wenn der Rechner auf eine andere Zeitzone eingestellt ist. */
  var teile;
  function setzeZone(zone) {
    teile = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hourCycle: "h23",
      year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  }
  setzeZone("Europe/Berlin");
  function ortszeit(ms) {
    var o = {};
    teile.formatToParts(new Date(ms)).forEach(function (t) { o[t.type] = +t.value; });
    return { j: o.year, m: o.month, t: o.day, std: o.hour, min: o.minute, sek: o.second };
  }
  /* Zeitpunkt zu einer Uhrzeit am Ort; tag darf überlaufen (32. = 1.) */
  function zeitpunkt(j, m, tag, std) {
    var soll = Date.UTC(j, m - 1, tag, std), ms = soll, k, o;
    for (k = 0; k < 2; k++) {
      o = ortszeit(ms);
      ms += soll - Date.UTC(o.j, o.m - 1, o.t, o.std, o.min, o.sek);
    }
    return ms;
  }

  /* ------------------------------------------------------------ eine Nacht
     Von Mittag (Ortszeit) bis zum nächsten Mittag, alle 5 Minuten. */
  var SCHRITT = 5 * 60000, PLANETEN = ["merkur", "venus", "mars", "jupiter", "saturn"];
  function kreuzung(reihe, zeiten, wert, rauf, ab) {             // erste Stelle, an der die Höhe wert kreuzt
    for (var k = ab || 1; k < reihe.length; k++) {
      var a = reihe[k - 1] - wert, b = reihe[k] - wert;
      if (rauf ? a < 0 && b >= 0 : a >= 0 && b < 0) return zeiten[k - 1] + (zeiten[k] - zeiten[k - 1]) * a / (a - b);
    }
    return null;
  }
  /* Wie dunkel muss es sein, damit ein Punkt der Helligkeit mag auffällt?
     Höchste erlaubte Sonnenhöhe in Grad (Faustregel, keine Messung). */
  function sonnenGrenze(mag) { return klemme(-7.5 - 1.5 * mag, -12, -3); }
  function mindestHoehe(mag) { return mag < -1 ? 4 : mag < 1 ? 5 : 6; }

  function nacht(j, m, t, ort, schritt) {
    var s = schritt || SCHRITT, von = zeitpunkt(j, m, t, 12), bis = zeitpunkt(j, m, t + 1, 12);
    var n = { j: j, m: m, t: t, ort: ort, zeiten: [], sonne: [], von: von, bis: bis }, z;
    for (z = von; z <= bis; z += s) { n.zeiten.push(z); n.sonne.push(stand("sonne", z, ort).h); }
    n.unter = kreuzung(n.sonne, n.zeiten, -0.27, false);         // oberer Sonnenrand am Horizont
    n.auf = kreuzung(n.sonne, n.zeiten, -0.27, true);
    n.dunkel = kreuzung(n.sonne, n.zeiten, -6, false);           // Ende der bürgerlichen Dämmerung
    n.hell = kreuzung(n.sonne, n.zeiten, -6, true);
    /* Hoher Norden und Süden: Die Sonne geht wochenlang nicht unter oder nicht
       auf. Dann gelten 18 und 6 Uhr als Grenzen, und polar sagt, was los ist. */
    if (!n.unter || !n.auf) {
      n.polar = n.sonne[Math.round(n.sonne.length / 2)] > -0.27 ? "tag" : n.sonne[0] < -0.27 ? "nacht" : null;
      n.unter = n.unter || von + 6 * 3600000; n.auf = n.auf || von + 18 * 3600000;
    }
    return n;
  }
  /* Wann ist ein Planet in dieser Nacht mit bloßem Auge zu sehen?
     Liefert null oder { von, bis, beste, abends, … } */
  function sicht(name, n) {
    var mitte = stand(name, (n.von + n.bis) / 2, n.ort), g = sonnenGrenze(mitte.mag), hMin = mindestHoehe(mitte.mag);
    var gern = Math.min(g, -6);                                  // die beste Zeit liegt nicht mehr in der hellen Dämmerung
    var von = null, bis = null, beste = null, hoch = -90, abend = null, abendHoch = -90, spaet = n.von + 11.5 * 3600000;
    n.zeiten.forEach(function (z, k) {
      if (n.sonne[k] > g) return;
      var h = stand(name, z, n.ort).h;
      if (h < hMin) return;
      if (von === null) von = z;
      bis = z;
      if (beste !== null && n.sonne[k] > gern) return;
      if (h > hoch || n.sonne[k - 1] > gern) { hoch = h; beste = z; }
      if (z <= spaet && h > abendHoch || (z <= spaet && n.sonne[k - 1] > gern)) { abendHoch = h; abend = z; }       // vor 23:30 Uhr
    });
    if (von === null || bis - von < 10 * 60000) return null;
    var frueh = abend !== null && (abendHoch > 10 || abendHoch > hoch - 3);
    return { name: name, von: von, bis: bis, beste: frueh ? abend : beste, hoch: hoch, abends: abend !== null, mag: mitte.mag };
  }
  function mondLauf(n) {
    var h = n.zeiten.map(function (z) { return stand("mond", z, n.ort).h; });
    var hoch = -90, beste = null;
    [-6, -0.3].forEach(function (g) {                            // möglichst im Dunkeln, sonst in der Dämmerung
      if (hoch > 3) return;
      h.forEach(function (x, k) { if (n.sonne[k] < g && x > hoch) { hoch = x; beste = n.zeiten[k]; } });
    });
    return { auf: kreuzung(h, n.zeiten, -0.27, true), unter: kreuzung(h, n.zeiten, -0.27, false), beste: beste, hoch: hoch, h: h };
  }

  /* ------------------------------------------------------- Sternschnuppen
     sl  = Sonnenlänge des Maximums (J2000): So bleibt der Termin jedes Jahr richtig
     ra, dec = Ausstrahlungspunkt;  zhr = Zahl pro Stunde unter Idealbedingungen
     r   = wie viele schwache auf eine helle kommen
     b   = wie schnell die Zahl neben dem Maximum fällt (10^(−b · Grad)) */

  var STROEME = [
    { id: "quadrantiden", name: "Quadrantiden", sl: 283.15, ra: 230, dec: 49, zhr: 80, r: 2.1, b: 1.8, von: [12, 28], bis: [1, 12], bild: "Bärenhüter" },
    { id: "lyriden", name: "Lyriden", sl: 32.32, ra: 271, dec: 34, zhr: 18, r: 2.1, b: 0.22, von: [4, 14], bis: [4, 30], bild: "Leier" },
    { id: "eta-aquariiden", name: "Eta-Aquariiden", sl: 45.5, ra: 338, dec: -1, zhr: 50, r: 2.4, b: 0.08, von: [4, 19], bis: [5, 28], bild: "Wassermann" },
    { id: "delta-aquariiden", name: "Südliche Delta-Aquariiden", sl: 128, ra: 340, dec: -16, zhr: 25, r: 2.5, b: 0.09, von: [7, 12], bis: [8, 23], bild: "Wassermann" },
    { id: "perseiden", name: "Perseiden", sl: 140, ra: 48, dec: 58, zhr: 110, r: 2.2, b: 0.2, von: [7, 17], bis: [8, 24], bild: "Perseus" },
    { id: "orioniden", name: "Orioniden", sl: 208, ra: 95, dec: 16, zhr: 20, r: 2.5, b: 0.12, von: [10, 2], bis: [11, 7], bild: "Orion" },
    { id: "leoniden", name: "Leoniden", sl: 235.27, ra: 152, dec: 22, zhr: 15, r: 2.5, b: 0.39, von: [11, 6], bis: [11, 30], bild: "Löwe" },
    { id: "geminiden", name: "Geminiden", sl: 262.2, ra: 112, dec: 33, zhr: 150, r: 2.6, b: 0.39, von: [12, 4], bis: [12, 20], bild: "Zwillinge" },
    { id: "ursiden", name: "Ursiden", sl: 270.7, ra: 217, dec: 76, zhr: 10, r: 2.8, b: 0.61, von: [12, 17], bis: [12, 26], bild: "Kleiner Bär" }
  ];
  function sonnenLaenge2000(ms) { var T = jahrhunderte(ms); return rund(sonne(T).lon - 1.39697 * T); }
  function maximum(strom, ab) {                                   // nächstes Maximum nach ab
    var t = ab + rund(strom.sl - sonnenLaenge2000(ab)) / 0.98565 * TAG, k;
    for (k = 0; k < 5; k++) t += halb(strom.sl - sonnenLaenge2000(t)) / 0.98565 * TAG;
    return t;
  }
  /* Erwartete Zahl pro Stunde. grenze = schwächste sichtbare Sterne
     (6,5 ganz dunkel, 5 Stadtrand); der Mond hellt auf (Schätzung). */
  function rate(strom, ms, ort, grenze) {
    var o = horizont({ ra: strom.ra, dec: strom.dec }, sternzeit(ms, ort), ort.lat);
    if (o.h <= 0) return 0;
    var m = stand("mond", ms, ort), sicht = grenze;
    if (m.h > 0) sicht -= 2.3 * Math.pow(phase(ms).hell, 1.5) * (grenze - 3.5) / 3;
    return strom.zhr * Math.pow(10, -strom.b * Math.abs(halb(sonnenLaenge2000(ms) - strom.sl))) *
      sin(o.h) * Math.pow(strom.r, sicht - 6.5);
  }
  /* Beste Nacht rund um das nächste Maximum */
  function besteNacht(strom, ab, ort, nochmal) {
    var max = maximum(strom, ab - 1.5 * TAG), bester = null, k;
    for (k = -1; k <= 1; k++) {
      var d = ortszeit(max + k * TAG), n = nacht(d.j, d.m, d.t, ort, 30 * 60000);
      if (n.bis < ab || (n.auf && n.auf < ab)) continue;
      n.zeiten.forEach(function (z, i) {
        if (n.sonne[i] > -11 || z < ab) return;
        var zahl = rate(strom, z, ort, 6.5);
        if (!bester || zahl > bester.dunkel) bester = { strom: strom, nacht: d, zeit: z, dunkel: zahl, max: max };
      });
    }
    if (!bester) return nochmal ? null : besteNacht(strom, ab + 300 * TAG, ort, true);      // null: Dort wird es dann nie dunkel
    bester.rand = rate(strom, bester.zeit, ort, 5);
    bester.mond = stand("mond", bester.zeit, ort).h > 0 ? phase(bester.zeit).hell : 0;
    bester.punkt = horizont({ ra: strom.ra, dec: strom.dec }, sternzeit(bester.zeit, ort), ort.lat);
    return bester;
  }

  /* ------------------------------------------------------------- Orte
     Städte zum Auswählen: Name, Breite, Länge (Grad), dazu die Zeitzone.
     Benutzt von js/himmel.js und js/ausweis.js. */
  var ORTE = [["Aachen", 50.78, 6.08], ["Augsburg", 48.37, 10.90], ["Basel", 47.56, 7.59], ["Berlin", 52.52, 13.40], ["Bern", 46.95, 7.45],
    ["Bielefeld", 52.02, 8.53], ["Bremen", 53.08, 8.80], ["Dortmund", 51.51, 7.47], ["Dresden", 51.05, 13.74], ["Düsseldorf", 51.23, 6.78],
    ["Erfurt", 50.98, 11.03], ["Essen", 51.46, 7.01], ["Flensburg", 54.78, 9.44], ["Frankfurt am Main", 50.11, 8.68], ["Freiburg", 48.00, 7.85],
    ["Göttingen", 51.53, 9.93], ["Graz", 47.07, 15.44], ["Hamburg", 53.55, 9.99], ["Hannover", 52.37, 9.73], ["Heidelberg", 49.40, 8.69],
    ["Innsbruck", 47.27, 11.39], ["Karlsruhe", 49.01, 8.40], ["Kassel", 51.31, 9.48], ["Kiel", 54.32, 10.14], ["Koblenz", 50.36, 7.59],
    ["Köln", 50.94, 6.96], ["Konstanz", 47.66, 9.18], ["Leipzig", 51.34, 12.37], ["Linz", 48.31, 14.29], ["Lübeck", 53.87, 10.69],
    ["Magdeburg", 52.13, 11.63], ["Mainz", 50.00, 8.27], ["München", 48.14, 11.58], ["Münster", 51.96, 7.63], ["Nürnberg", 49.45, 11.08],
    ["Osnabrück", 52.28, 8.05], ["Passau", 48.57, 13.46], ["Potsdam", 52.40, 13.06], ["Regensburg", 49.02, 12.10], ["Rostock", 54.09, 12.10],
    ["Saarbrücken", 49.23, 7.00], ["Salzburg", 47.81, 13.04], ["Stuttgart", 48.78, 9.18], ["Trier", 49.76, 6.64], ["Ulm", 48.40, 9.99],
    ["Wien", 48.21, 16.37], ["Würzburg", 49.79, 9.95], ["Zürich", 47.38, 8.54]]
    .map(function (o) { return { name: o[0], lat: o[1], lon: o[2], zone: "Europe/Berlin" }; });
  /* Weite Welt: anderer Himmel, andere Uhrzeit */
  var WELT = [["Athen", 37.98, 23.73, "Europe/Athens"], ["Auckland", -36.85, 174.76, "Pacific/Auckland"], ["Honolulu", 21.31, -157.86, "Pacific/Honolulu"],
    ["Kairo", 30.04, 31.24, "Africa/Cairo"], ["Kapstadt", -33.92, 18.42, "Africa/Johannesburg"], ["Lissabon", 38.72, -9.14, "Europe/Lisbon"], ["London", 51.51, -0.13, "Europe/London"],
    ["Los Angeles", 34.05, -118.24, "America/Los_Angeles"], ["Madrid", 40.42, -3.70, "Europe/Madrid"], ["Mumbai", 19.08, 72.88, "Asia/Kolkata"], ["Nairobi", -1.29, 36.82, "Africa/Nairobi"],
    ["New York", 40.71, -74.01, "America/New_York"], ["Paris", 48.86, 2.35, "Europe/Paris"], ["Quito", -0.18, -78.47, "America/Guayaquil"], ["Reykjavík", 64.15, -21.94, "Atlantic/Reykjavik"],
    ["Rio de Janeiro", -22.91, -43.17, "America/Sao_Paulo"], ["Rom", 41.90, 12.50, "Europe/Rome"], ["Singapur", 1.35, 103.82, "Asia/Singapore"], ["Sydney", -33.87, 151.21, "Australia/Sydney"],
    ["Tokio", 35.68, 139.69, "Asia/Tokyo"], ["Tromsø", 69.65, 18.96, "Europe/Oslo"]]
    .map(function (o) { return { name: o[0], lat: o[1], lon: o[2], zone: o[3], welt: true }; });

  welt.HimmelRechnung = { ORTE: ORTE, WELT: WELT, TAG: TAG, PLANETEN: PLANETEN, FERNE: ["uranus", "neptun"], jupiterMonde: jupiterMonde, ringSinus: ringSinus, setzeZone: setzeZone, STROEME: STROEME, stand: stand, planet: planet, mond: mond, sonne: sonne,
    aequator: aequator, horizont: horizont, sternzeit: sternzeit, vonJ2000: vonJ2000, jahrhunderte: jahrhunderte,
    abstand: abstand, richtung: richtung, phase: phase, naechstePhase: naechstePhase, ortszeit: ortszeit, zeitpunkt: zeitpunkt,
    nacht: nacht, sicht: sicht, sonnenGrenze: sonnenGrenze, mondLauf: mondLauf, maximum: maximum, besteNacht: besteNacht, rund: rund, halb: halb, klemme: klemme };
})(typeof window !== "undefined" ? window : globalThis);
