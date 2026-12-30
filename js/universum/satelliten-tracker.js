/* =========================================================================
   INTERAKTIVES UNIVERSUM – Satelliten-Tracker: echte Satelliten und ein
   Probekörper
   =========================================================================
   Seite: themen/universum/satelliten-tracker.html. Braucht three.js,
   drei-bausteine.js (Farben, Schilder, Sterne), erde-bild.js (NASA-Bild)
   und für echte Satelliten extern/satellite/satellite.min.js (SGP4, MIT).
   Aussehen: css/teile/universum.css, Abschnitt „Satelliten-Tracker“.
   Doku: _doku/universum.md.

   ZWEI ARTEN VON OBJEKTEN (Wunsch des Betreibers 2026-12-22)
   -------------------------------------------------------------------------
   1. Echte Satelliten: Bahndaten von CelesTrak, Ort mit SGP4 gerechnet.
      An ihnen lässt sich nichts verstellen, sie zeigen nur, was ist.
   2. Der Probekörper: ausgedacht, mit drei Reglern (Starthöhe, Neigung,
      Startgeschwindigkeit). Er wird waagerecht losgeschickt wie Newtons
      Kanonenkugel und fliegt eine reine Kepler-Bahn: Kreis, Ellipse,
      Absturz oder Flucht.

   WAS FÜR DEN PROBEKÖRPER GERECHNET WIRD (Kepler um eine kugelförmige Erde)
   -------------------------------------------------------------------------
   Start             Abstand r₀ = R + h (R = 6378,137 km), Geschwindigkeit
                     v₀ = f · √(GM/r₀) waagerecht (f = 1: Kreisbahn),
                     GM = 3,986004418 · 10¹⁴ m³/s²
   Große Halbachse   1/a = 2/r₀ − v₀²/GM  (Energiesatz, „Vis-viva“)
   Exzentrizität     e = |f² − 1|. f < 1: Start im höchsten Punkt,
                     1 < f < √2: Start im tiefsten Punkt, f ≥ √2: Hyperbel
   Umlaufzeit        T = 2π · √(a³/GM)  (3. Keplersches Gesetz)
   Ort auf der Bahn  Kepler-Gleichung E − e·sin E = M mit M = 2π t/T,
                     gelöst mit dem Newton-Verfahren (Hyperbel:
                     e·sinh H − H = M)
   Geschwindigkeit   v = √(GM · (2/r − 1/a))
   Absturz           Taucht die Ellipse unter 100 km, verglüht der Körper
                     dort (Zeitpunkt aus der Kepler-Gleichung)
   Abplattung (J₂)   dreht die Bahnebene: dΩ/dt = −3/2 · J₂ · (R/p)² · n ·
                     cos i, und die Ellipse in ihrer Ebene:
                     dω/dt = 3/4 · J₂ · (R/p)² · n · (5 cos² i − 1),
                     p = a(1 − e²), J₂ = 1,08263 · 10⁻³. Sonst gäbe es an
                     einem Ort monatelang keinen sichtbaren Überflug.
   Erddrehung        Sternzeit θ(t), ein Sterntag = 86 164,09 s
   Sichtbereich      Winkelradius λ₀ = arccos(R/r) um den Punkt unter dem
                     Satelliten
   Sonne             Näherungsformeln des Astronomical Almanac (auf etwa
                     0,01° genau), Erdschatten als Zylinder
   Mit bloßem Auge   mindestens 10° hoch, im Sonnenlicht, Sonne am Standort
                     mindestens 6° unter dem Horizont, höchstens 2000 km
                     hoch. Bei echten Satelliten zusätzlich: steht in der
                     Liste der hellsten Objekte („visual“).

   Geprüft mit Python (2026-12-22): Kreis h = 420 km, i = 51,6°:
   T = 92,97 min, v = 7,657 km/s, 15,49 Umläufe je Tag, Sichtbereich
   2254 km, Schwerkraft 8,62 m/s² (88 %), Knotendrift −4,95° je Tag.
   Geostationär: h = 35 786 km gibt T = ein Sterntag. Ellipsen, Abstürze und
   Hyperbel gegen eine numerische Integration (Runge-Kutta): Abweichung
   unter 1 cm, Absturzzeiten auf 0,1 s gleich.

   WEGGELASSEN beim Probekörper (steht auch auf der Seite): Luftreibung,
   alle übrigen Folgen der Abplattung, Lichtbrechung am Horizont,
   Halbschatten, Anziehung von Mond und Sonne.

   ECHTE SATELLITEN
   -------------------------------------------------------------------------
   Die Seite holt Listen mit Bahndaten von CelesTrak (gp.php?GROUP=…,
   Format CSV, weil das alte Zwei-Zeilen-Format keine sechsstelligen
   Katalognummern kennt) und rechnet daraus mit SGP4 den echten Ort. Das ist
   die EINZIGE Stelle der Website mit fetch() und einem fremden Server
   (steht in datenschutz.html). Nach dem Klick auf „Echte Satelliten
   laden“ kommen zwei kleine Listen (Raumstationen, die hellsten), weitere,
   wenn du sie einblendest (GRUPPEN), darunter auch Trümmer und frisch Gestartetes. Farbe der Punkte nach Bahn: ARTEN.
   Ablauf in ladeGruppe(): gespeicherte Liste nehmen, wenn sie jünger als
   drei Stunden ist, sonst fetch(). Kleine Listen liegen im localStorage
   (sat-gp-<liste>), große in der IndexedDB „sat-daten“, die Abrufzeiten in
   sat-geholt. Schlägt der Abruf fehl, gelten gespeicherte Daten (höchstens
   14 Tage alt), sonst bleibt nur der Probekörper, und die Tafel sagt, was
   gilt. Regeln von CelesTrak (celestrak.org/usage-policy.php, gelesen
   2026-12-22): Daten ändern sich alle 2 Stunden, jeden Stand nur einmal
   holen; wer vorher wieder fragt, bekommt 403. Nach einer Absage nicht
   weiterfragen, sonst sperrt CelesTrak die IP-Adresse. Deshalb merkt sich
   die Seite nach jedem Fehlschlag eine Pause (sat-pause).
   Ohne Klick geht nichts an CelesTrak (LIVE_OHNE_FRAGEN = false, Datenschutz).
   Wer vorher schon „ISS“ oder eine Liste antippt, bekommt sofort die Rückfrage
   mit passendem Knopf („Laden und ISS zeigen“, frageNach(), wunsch).
   Die Erlaubnis gilt nur, bis die Seite neu geladen wird (abrufErlaubt), sie
   wird nicht gespeichert. Der Standort geht nie an einen Server.
   Alle eingeblendeten Satelliten sind Punkte (wolke): je Bild rechnet SGP4
   nur ein Sechstel neu, der Rest wird geradeaus weitergeschoben.
   Für echte Satelliten ist die Erde ein Ellipsoid (WGS84) und die Uhr die
   echte Uhr; der Zeitraffer rechnet von dort aus voraus (Vorhersage).

   ERWEITERUNGEN (Schritt 288): Vollbild (F), Mitfliegen (M, Kamera hinter dem
   Satelliten, mitfliegen()), Himmelskarte für den Standort (zeichneHimmel())
   und die Liste kommender Überflüge (planSchritt()). Alles rechnet aus
   denselben Bahndaten, es kommt kein weiterer Server dazu.

   Start über die Adresse: #sat=25544 wählt einen Satelliten nach
   Katalognummer, #probe&h=800&i=30&v=120 den Probekörper (v in Prozent der
   Kreisbahn-Geschwindigkeit; alte Kürzel #polar, #gps, #geo),
   #zeit=2026-06-21T19:30Z die Startzeit, #ort=muenchen den Standort,
   #live=aus schaltet den Abruf ab (mehrere mit & verbinden).
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D;
  var SGP = typeof window !== "undefined" ? window.satellite : null;   // satellite.js (SGP4), kann fehlen

  /* =====================================================================
     1. PHYSIK (ohne three.js, damit sie sich einzeln testen lässt)
     ===================================================================== */
  var PI = Math.PI, PI2 = 2 * Math.PI, GRAD = Math.PI / 180;
  var MU = 3.986004418e14;        // G · Erdmasse in m³/s²
  var R_ERDE = 6378137;           // Äquatorradius in m
  var STERNTAG = 86164.0905;      // eine Erddrehung gegenüber den Sternen in s
  var W_ERDE = PI2 / STERNTAG;    // Winkelgeschwindigkeit der Erde
  var G_BODEN = MU / (R_ERDE * R_ERDE);
  var J2 = 1.08263e-3;            // Abplattung der Erde (zweite zonale Harmonische)
  var E2 = 6.69437999014e-3;      // Exzentrizität² des Erdellipsoids (WGS84), für den Standort

  var H_MIN = 200, H_MAX = 36000;  // Grenzen des Reglers in km
  var H_GEO = 35786;               // geostationäre Höhe in km
  var H_AUGE = 2000;
  var H_LUFT = 100;                // km: darunter gilt der Probekörper als verglüht (Kármán-Linie)
  var HOEHE_MIN = 10 * GRAD;
  var DAEMMERUNG = -6 * GRAD;      // Ende der bürgerlichen Dämmerung

  /* Was aus großer Halbachse a (m), Exzentrizität e und Neigung i (rad)
     folgt. Gilt für echte Satelliten und für den Probekörper.
     e < 1: Ellipse (e = 0 Kreis). e > 1: Hyperbel, dann ist a negativ. */
  function bahnAusElementen(a, e, i) {
    var gebunden = e < 1;
    var n = Math.sqrt(MU / Math.abs(a * a * a));    // mittlere Winkelgeschwindigkeit
    var T = gebunden ? PI2 / n : Infinity;
    var rp = a * (1 - e), ra = gebunden ? a * (1 + e) : Infinity;   // erdnächster, erdfernster Punkt
    var p = a * (1 - e * e);
    /* Die Abplattung der Erde (J₂) dreht die Bahnebene (Knoten) und die
       Ellipse in ihrer Ebene (Perigäum), beides in rad/s */
    var k = gebunden ? 1.5 * J2 * (R_ERDE / p) * (R_ERDE / p) * n : 0;
    var si = Math.sin(i);
    return {
      a: a, e: e, i: i, iGrad: i / GRAD, n: n, T: T, rp: rp, ra: ra, gebunden: gebunden,
      aR: a / R_ERDE,
      hKm: ((gebunden ? a : rp) - R_ERDE) / 1000,   // mittlere Höhe
      hPeriKm: (rp - R_ERDE) / 1000, hApoKm: (ra - R_ERDE) / 1000,
      umlaeufeTag: 86400 / T,
      versatz: 360 * T / STERNTAG,
      lam0: gebunden ? Math.acos(Math.min(1, R_ERDE / ra)) : PI / 2,   // größter Sichtkreis (im fernsten Punkt)
      knotenDrift: -k * Math.cos(i),
      periDrift: k * (2 - 2.5 * si * si)
    };
  }

  /* Probekörper: in der Höhe hKm waagerecht losgeschickt, mit dem f-fachen
     der Kreisbahn-Geschwindigkeit dieser Höhe (Newtons Kanonenkugel).
     f = 1 Kreis, f < 1 Ellipse nach unten (Start im höchsten Punkt, taucht
     sie unter H_LUFT, ist es ein Absturz), 1 < f < √2 Ellipse nach oben
     (Start im tiefsten Punkt), f ≥ √2 Flucht auf einer Hyperbel.
     Aus der Energie: 1/a = 2/r₀ − v₀²/μ, und e = |f² − 1|. */
  function bahnWerte(hKm, iGrad, f) {
    if (f === undefined) f = 1;
    var r0 = R_ERDE + hKm * 1000, vK = Math.sqrt(MU / r0);
    var q = f * f;                                   // = r₀·v₀²/μ
    if (Math.abs(q - 2) < 1e-6) q = 2 + 1e-6;        // genau die Parabel: einen Hauch darüber
    var B = bahnAusElementen(r0 / (2 - q), Math.abs(q - 1), iGrad * GRAD);
    B.probe = true; B.h0Km = hKm; B.f = f; B.r0 = r0;
    B.vKreis = vK; B.vFlucht = vK * Math.SQRT2; B.v0 = f * vK;
    B.startApo = q < 1;
    B.M0 = B.startApo ? PI : 0;
    B.art = q >= 2 ? "flucht" : B.hPeriKm < H_LUFT ? "absturz" : B.e < 0.002 ? "kreis" : "ellipse";
    if (B.art === "absturz" || B.art === "flucht") { B.knotenDrift = 0; B.periDrift = 0; }
    if (B.art === "absturz") {
      /* Zeit vom Start (höchster Punkt, M = π) bis zur Höhe H_LUFT: r = a(1 − e·cos E) */
      var E = PI2 - Math.acos(Math.max(-1, Math.min(1, (1 - (R_ERDE + H_LUFT * 1000) / B.a) / B.e)));
      B.tEnde = (E - B.e * Math.sin(E) - PI) / B.n;
    }
    /* nur für die Kreisbahn sinnvoll: längster Überflug durch den Zenit */
    var rel = B.n - W_ERDE * Math.cos(B.i);
    B.ueberflugMax = B.art === "kreis" ? (rel > 1e-7 ? 2 * B.lam0 / rel : Infinity) : NaN;
    B.knoten = 0; B.peri = 0; B.ms0 = 0;
    return B;
  }

  /* Tage seit dem 1.1.2000, 12 Uhr Weltzeit (ms = Millisekunden seit 1970) */
  function tageSeit2000(ms) { return ms / 86400000 - 10957.5; }

  /* Richtung zur Sonne im raumfesten System (x zum Frühlingspunkt, z nach
     Norden), Einheitsvektor. Näherung des Astronomical Almanac. */
  function sonneRichtung(ms, aus) {
    var d = tageSeit2000(ms);
    var L = (280.460 + 0.9856474 * d) * GRAD;       // mittlere Länge
    var g = (357.528 + 0.9856003 * d) * GRAD;       // mittlere Anomalie
    var lam = L + (1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * GRAD;
    var eps = (23.439 - 4e-7 * d) * GRAD;           // Schiefe der Erdachse
    aus = aus || [0, 0, 0];
    aus[0] = Math.cos(lam);
    aus[1] = Math.cos(eps) * Math.sin(lam);
    aus[2] = Math.sin(eps) * Math.sin(lam);
    return aus;
  }

  /* Sternzeit von Greenwich: um diesen Winkel ist die Erde gedreht */
  function sternzeit(ms) {
    var w = (280.46061837 + 360.98564736629 * tageSeit2000(ms)) % 360;
    return (w < 0 ? w + 360 : w) * GRAD;
  }

  /* Ort r des Satelliten (in Erdradien) und Flugrichtung v (Einheitsvektor)
     zur Zeit ms. Echte Satelliten: SGP4 aus B.satrec. Probekörper: Kepler-
     Bahn aus B.knoten (Ω), B.peri (ω) und B.M0, alle zur Zeit B.ms0.
     Nebenbei: satOrt.kmProS = Geschwindigkeit, satOrt.vorbei = verglüht. */
  function satOrt(B, ms, r, v) {
    var k;
    satOrt.vorbei = false;
    satOrt.fehler = false;
    if (B.satrec) {
      /* SGP4 liefert km und km/s, Zeit in Minuten seit der Messung */
      var pv = SGP.sgp4(B.satrec, (ms - B.epoche) / 60000);
      var p = pv && pv.position, w = pv && pv.velocity;
      if (!p || !w || !(p.x === p.x)) {       // SGP4 kommt mit dieser Zeit nicht zurecht (etwa: längst abgestürzt)
        satOrt.fehler = true;
        r[0] = 0; r[1] = 0; r[2] = 1e-6;
        if (v) { v[0] = 1; v[1] = 0; v[2] = 0; }
        return 0;
      }
      r[0] = p.x * 1000 / R_ERDE; r[1] = p.y * 1000 / R_ERDE; r[2] = p.z * 1000 / R_ERDE;
      var wb = Math.sqrt(w.x * w.x + w.y * w.y + w.z * w.z);
      satOrt.kmProS = wb;
      if (v) { v[0] = w.x / wb; v[1] = w.y / wb; v[2] = w.z / wb; }
      return 0;
    }
    var dt = (ms - B.ms0) / 1000, gedreht = 0, e = B.e;
    if (B.art === "absturz" || B.art === "flucht") {     // Bahnen mit Anfang (und Ende)
      if (dt < 0) dt = 0;
      if (B.art === "absturz" && dt >= B.tEnde) {        // unten angekommen: bleibt dort und dreht mit der Erde mit
        gedreht = W_ERDE * (dt - B.tEnde); dt = B.tEnde; satOrt.vorbei = true;
      }
    }
    var M = B.M0 + B.n * dt, x, y, vx, vy, d;
    if (B.gebunden) {
      /* Kepler-Gleichung E − e·sin E = M nach Newton lösen */
      M -= PI2 * Math.floor((M + PI) / PI2);             // nach −π … π
      var E = e < 0.8 ? M + e * Math.sin(M) : (M < 0 ? -PI : PI) * 0.999;
      for (k = 0; k < 30; k++) {
        d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
        E -= d;
        if (Math.abs(d) < 1e-13) break;
      }
      var w1 = Math.sqrt(1 - e * e);
      x = Math.cos(E) - e; y = w1 * Math.sin(E);         // in Einheiten von a, x zum erdnächsten Punkt
      vx = -Math.sin(E); vy = w1 * Math.cos(E);
    } else {
      /* Hyperbel: e·sinh H − H = M */
      var H = Math.log(2 * M / e + 1.8);
      if (!(H > 0)) H = M / (e - 1);
      for (k = 0; k < 50; k++) {
        d = (e * (Math.exp(H) - Math.exp(-H)) / 2 - H - M) / (e * (Math.exp(H) + Math.exp(-H)) / 2 - 1);
        H -= d;
        if (Math.abs(d) < 1e-13) break;
      }
      var sh = (Math.exp(H) - Math.exp(-H)) / 2, ch = (Math.exp(H) + Math.exp(-H)) / 2, w2 = Math.sqrt(e * e - 1);
      x = e - ch; y = w2 * sh;                           // in Einheiten von |a|
      vx = -sh; vy = w2 * ch;
    }
    var kn = B.knoten + B.knotenDrift * dt + gedreht, om = B.peri + B.periDrift * dt;
    var cO = Math.cos(kn), sO = Math.sin(kn), co = Math.cos(om), so = Math.sin(om);
    var ci = Math.cos(B.i), si = Math.sin(B.i), s = Math.abs(B.aR);
    var Px = cO * co - sO * so * ci, Py = sO * co + cO * so * ci, Pz = so * si;      // zum erdnächsten Punkt
    var Qx = -cO * so - sO * co * ci, Qy = -sO * so + cO * co * ci, Qz = co * si;    // 90° weiter in Flugrichtung
    r[0] = s * (x * Px + y * Qx); r[1] = s * (x * Py + y * Qy); r[2] = s * (x * Pz + y * Qz);
    var rm = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) * R_ERDE;
    satOrt.kmProS = satOrt.vorbei ? 0 : Math.sqrt(MU * (2 / rm - 1 / B.a)) / 1000;  // Vis-viva-Gleichung
    if (v) {
      var vb = Math.sqrt(vx * vx + vy * vy);
      v[0] = (vx * Px + vy * Qx) / vb; v[1] = (vx * Py + vy * Qy) / vb; v[2] = (vx * Pz + vy * Qz) / vb;
    }
    return 0;
  }

  /* Standort (Breite, Länge in Grad) im raumfesten System: oben = Richtung
     senkrecht nach oben (Einheitsvektor), platz = Ort in Erdradien. Die Erde
     ist hier ein Ellipsoid: an den Polen liegt der Boden 21 km näher am
     Mittelpunkt, und „oben“ zeigt nicht genau vom Mittelpunkt weg. */
  function ortVektor(ort, theta, oben, platz, ellipsoid) {
    var L = ort.laenge * GRAD + theta, cb = Math.cos(ort.breite * GRAD), sb = Math.sin(ort.breite * GRAD);
    oben[0] = cb * Math.cos(L); oben[1] = cb * Math.sin(L); oben[2] = sb;
    if (platz) {
      var e2 = ellipsoid ? E2 : 0;              // gerechnete Kreisbahn: Erde als Kugel
      var N = 1 / Math.sqrt(1 - e2 * sb * sb);
      platz[0] = N * oben[0]; platz[1] = N * oben[1]; platz[2] = N * (1 - e2) * sb;
    }
    return oben;
  }

  /* Eine Bahn mit Neigung i durch den Punkt r legen (die Flugrichtung v
     entscheidet, ob es dort gerade nach Norden oder nach Süden geht).
     Liefert Knotenwinkel Ω und Bahnwinkel u. Liegt der Punkt weiter vom
     Äquator weg, als die Bahn je kommt, beginnt sie an ihrem nördlichsten
     oder südlichsten Punkt auf demselben Längengrad. */
  function bahnDurch(r, v, i) {
    var rb = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]), alpha = Math.atan2(r[1], r[0]);
    var si = Math.sin(i);
    if (si < 1e-6) return { knoten: 0, u: Math.cos(i) > 0 ? alpha : -alpha };
    var u = Math.asin(Math.max(-1, Math.min(1, r[2] / rb / si)));
    if (v && v[2] < 0) u = PI - u;
    return { knoten: alpha - Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)), u: u };
  }

  /* Bahndaten-Liste von CelesTrak lesen (Format CSV, erste Zeile = Namen der
     Spalten). Liefert eine Liste von Einträgen { OBJECT_NAME: …, … } oder
     null, wenn das keine solche Liste ist. */
  var CSV_PFLICHT = ["OBJECT_NAME", "OBJECT_ID", "EPOCH", "MEAN_MOTION", "ECCENTRICITY", "INCLINATION",
    "RA_OF_ASC_NODE", "ARG_OF_PERICENTER", "MEAN_ANOMALY", "NORAD_CAT_ID", "BSTAR"];
  function leseCsv(text) {
    var zeilen = String(text || "").split(/\r?\n/);
    var kopf = zeilen[0].split(","), k, j, liste = [];
    for (k = 0; k < CSV_PFLICHT.length; k++) if (kopf.indexOf(CSV_PFLICHT[k]) < 0) return null;
    for (k = 1; k < zeilen.length; k++) {
      if (!zeilen[k]) continue;
      var f = zeilen[k].split(","), o = {};
      if (f.length !== kopf.length) continue;
      for (j = 0; j < kopf.length; j++) o[kopf[j]] = f[j];
      if (+o.MEAN_MOTION > 0 && +o.NORAD_CAT_ID > 0 && +o.ECCENTRICITY >= 0 && +o.ECCENTRICITY < 1) liste.push(o);
    }
    return liste.length ? liste : null;
  }
  function epocheMs(text) {                 // „2026-12-22T09:56:42.432864“ (Weltzeit) → ms seit 1970
    var m = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(\.\d+)?/.exec(text || "");
    return m ? Date.parse(m[1] + "Z") + (m[2] ? parseFloat(m[2]) * 1000 : 0) : NaN;
  }
  /* Bahn eines echten Satelliten aus einem Eintrag der Liste. Liefert null,
     wenn der Eintrag nicht taugt oder satellite.js fehlt. */
  function bahnAusOmm(o) {
    if (!SGP || !SGP.json2satrec) return null;
    var rec;
    try { rec = SGP.json2satrec(o); } catch (f) { return null; }
    if (!rec || rec.error) return null;
    var n = rec.no / 60;                                  // mittlere Bewegung in rad/s
    var B = bahnAusElementen(Math.pow(MU / (n * n), 1 / 3), rec.ecco, rec.inclo);
    B.satrec = rec;
    B.epoche = epocheMs(o.EPOCH);                         // Zeitpunkt der Messung
    if (!(B.epoche === B.epoche)) return null;
    B.ms0 = B.epoche;
    var r = [0, 0, 0];
    satOrt(B, B.epoche, r);
    return satOrt.fehler || !(r[0] === r[0]) ? null : B;
  }

  function skalar(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  /* Erdschatten als Zylinder hinter der Erde (r in Erdradien, s zur Sonne) */
  function imSchatten(r, s) {
    var d = skalar(r, s);
    return d < 0 && skalar(r, r) - d * d < 1;
  }

  /* Was sieht jemand am Standort? Höhe über dem Horizont, Entfernung,
     Himmelsrichtung, Sonnenstand, Licht oder Schatten. */
  var lageR = [0, 0, 0], lageO = [0, 0, 0], lageP = [0, 0, 0];
  function lage(B, ort, ms, sonne) {
    var theta = sternzeit(ms);
    satOrt(B, ms, lageR);
    ortVektor(ort, theta, lageO, lageP, !!B.satrec);
    var dx = lageR[0] - lageP[0], dy = lageR[1] - lageP[1], dz = lageR[2] - lageP[2];
    var abstand = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var hoehe = Math.asin((dx * lageO[0] + dy * lageO[1] + dz * lageO[2]) / abstand);
    /* Ost und Nord am Standort */
    var L = ort.laenge * GRAD + theta, sb = Math.sin(ort.breite * GRAD), cb = Math.cos(ort.breite * GRAD);
    var ost = -dx * Math.sin(L) + dy * Math.cos(L);
    var nord = -dx * sb * Math.cos(L) - dy * sb * Math.sin(L) + dz * cb;
    var az = Math.atan2(ost, nord);
    var sonnenHoehe = Math.asin(skalar(sonne, lageO));
    var imLicht = !imSchatten(lageR, sonne);
    /* günstig = hoch genug, selbst im Sonnenlicht, am Boden schon dunkel.
       sichtbar = dazu nah genug und groß genug für das bloße Auge (B.auge) */
    var guenstig = hoehe >= HOEHE_MIN && imLicht && sonnenHoehe <= DAEMMERUNG;
    var hKm = (Math.sqrt(skalar(lageR, lageR)) - 1) * R_ERDE / 1000;
    return {
      hoehe: hoehe, abstandKm: abstand * R_ERDE / 1000, azimut: az < 0 ? az + PI2 : az,
      sonnenHoehe: sonnenHoehe, imLicht: imLicht, guenstig: guenstig, hKm: hKm,
      sichtbar: guenstig && hKm <= H_AUGE && B.auge !== false
    };
  }

  /* Kommt der Satellit an diesem Standort überhaupt je über den Horizont? */
  function jeUeberHorizont(B, ort) {
    var iEff = B.i > PI / 2 ? PI - B.i : B.i;
    return Math.abs(ort.breite) * GRAD <= iEff + B.lam0 + 0.01;
  }

  /* Nächster Überflug, den man mit bloßem Auge sieht (ab msStart, höchstens
     tage Tage weit). Liefert null oder { aufgang, beginn, ende, maxHoehe }
     (Zeiten in ms). Grob in 20-s-Schritten suchen, dann auf 2 s verfeinern.
     Überflüge, die kürzer als eine Minute zu sehen sind, zählen nicht. */
  function naechsterUeberflug(B, ort, msStart, tage) {
    if (B.hPeriKm > H_AUGE || !B.gebunden || B.art === "absturz" || !jeUeberHorizont(B, ort)) return null;
    var r = [0, 0, 0], o = [0, 0, 0], q = [0, 0, 0], sonne = [0, 0, 0];
    var ende = msStart + tage * 86400000;
    var NAH2 = Math.pow(1 + H_AUGE * 1000 / R_ERDE, 2);   // weiter weg ist er zu schwach
    function zustand(ms) {
      satOrt(B, ms, r);
      ortVektor(ort, sternzeit(ms), o, q, !!B.satrec);
      var dx = r[0] - q[0], dy = r[1] - q[1], dz = r[2] - q[2];
      var c = dx * o[0] + dy * o[1] + dz * o[2];
      if (c < 0) return -1;                               // unter dem Horizont
      sonneRichtung(ms, sonne);
      var h = Math.asin(c / Math.sqrt(dx * dx + dy * dy + dz * dz));
      zustand.hoehe = h;
      if (h >= HOEHE_MIN && skalar(r, r) <= NAH2 && !imSchatten(r, sonne) && Math.asin(skalar(sonne, o)) <= DAEMMERUNG) return 1;
      return 0;                                           // über dem Horizont, aber nicht zu sehen
    }
    for (var ms = msStart; ms < ende; ms += 20000) {
      /* Steht die Sonne höher als 3,4° unter dem Horizont, dauert es noch über
         zehn Minuten bis zur Dunkelheit (sie sinkt höchstens 0,25° je Minute
         und muss auf −6°). Diese Schritte überspringen, das spart die Hälfte. */
      if (Math.asin(skalar(sonneRichtung(ms, sonne), ortVektor(ort, sternzeit(ms), o))) > DAEMMERUNG + 2.6 * GRAD) {
        ms += 580000;
        continue;
      }
      if (zustand(ms) !== 1) continue;
      var beginn = ms, schluss = ms, maxH = zustand.hoehe, t;
      for (t = ms - 2000; t > ms - 3600000 && zustand(t) === 1; t -= 2000) { beginn = t; maxH = Math.max(maxH, zustand.hoehe); }
      for (t = ms + 2000; t < ms + 3600000 && zustand(t) === 1; t += 2000) { schluss = t; maxH = Math.max(maxH, zustand.hoehe); }
      if (schluss - beginn < 60000) { ms = schluss; continue; }   // kürzer als eine Minute lohnt nicht
      var aufgang = beginn;
      for (t = beginn - 2000; t > beginn - 3600000 && zustand(t) >= 0; t -= 2000) aufgang = t;
      return { aufgang: aufgang, beginn: beginn, ende: schluss, maxHoehe: maxH };
    }
    return null;
  }

  /* Für Tests (werkzeuge, Konsole) */
  window.SatellitenPhysik = {
    MU: MU, R_ERDE: R_ERDE, STERNTAG: STERNTAG, bahnWerte: bahnWerte,
    sonneRichtung: sonneRichtung, sternzeit: sternzeit, satOrt: satOrt,
    ortVektor: ortVektor, imSchatten: imSchatten, lage: lage,
    naechsterUeberflug: naechsterUeberflug, jeUeberHorizont: jeUeberHorizont,
    bahnDurch: bahnDurch, bahnAusElementen: bahnAusElementen, leseCsv: leseCsv, bahnAusOmm: bahnAusOmm
  };

  /* =====================================================================
     2. FESTE DATEN
     ===================================================================== */
  /* Listen von CelesTrak (gp.php?GROUP=…). start: kommt mit dem ersten Klick auf „Echte Satelliten laden“.
     gross: erst nach Klick, weil die Liste groß ist. */
  var GRUPPEN = [
    { id: "stations", name: "Raumstationen", start: true,
      text: "Die ISS, die chinesische Station Tiangong und alles, was gerade an ihnen hängt oder zu ihnen unterwegs ist." },
    { id: "visual", name: "Die hellsten", start: true,
      text: "Die rund 150 hellsten Objekte am Nachthimmel. Viele davon sind ausgebrannte Raketenstufen." },
    { id: "gnss", name: "Navigation",
      text: "Navigationssatelliten: GPS (USA), Galileo (Europa), GLONASS (Russland), Beidou (China) und ihre Helfer." },
    { id: "weather", name: "Wetter",
      text: "Wettersatelliten, auf Bahnen über die Pole und auf der geostationären Bahn." },
    { id: "resource", name: "Erdbeobachtung",
      text: "Satelliten, die Land, Meere und Eis beobachten." },
    { id: "science", name: "Forschung",
      text: "Weltraumteleskope und Forschungssatelliten." },
    { id: "geo", name: "Geostationär",
      text: "Alles auf der geostationären Bahn in 35 786 km Höhe, vor allem Fernsehen und Kommunikation." },
    { id: "last-30-days", name: "Frisch gestartet",
      text: "Alles, was in den letzten 30 Tagen gestartet ist, samt ausgebrannter Raketenstufen." },
    { id: "fengyun-1c-debris", name: "Trümmer Fengyun-1C", truemmer: true,
      text: "Trümmer des Wettersatelliten Fengyun-1C. China hat ihn am 11. Januar 2007 in rund 850 km Höhe mit einer Rakete zerstört." },
    { id: "cosmos-2251-debris", name: "Trümmer Cosmos 2251", truemmer: true,
      text: "Trümmer des russischen Satelliten Cosmos 2251. Er stieß am 10. Februar 2009 in rund 790 km Höhe mit Iridium 33 zusammen." },
    { id: "iridium-33-debris", name: "Trümmer Iridium 33", truemmer: true,
      text: "Trümmer des Telefonsatelliten Iridium 33, der andere Teil des Zusammenstoßes vom 10. Februar 2009." },
    { id: "starlink", name: "Starlink", gross: true,
      text: "Die Internet-Satelliten von SpaceX, mehr als 10 000 Stück. Lädt etwa 0,6 MB." },
    { id: "active", name: "Alle aktiven", gross: true,
      text: "Alle Satelliten, die gerade in Betrieb sind, mehr als 16 000 Stück. Lädt etwa 1 MB." }
  ];
  /* Farbe der Punkte nach der Bahn (artVon). Trümmer und Raketenstufen
     erkennt der Tracker am Namen (DEB, R/B) oder an der Liste. */
  var ARTEN = [
    { farbe: "bahn-niedrig", name: "unter 2000\u00a0km" },
    { farbe: "bahn-mittel", name: "mittelhoch" },
    { farbe: "bahn-geo", name: "um 36\u00a0000\u00a0km" },
    { farbe: "bahn-ellipse", name: "gestreckte Ellipse" },
    { farbe: "bahn-schrott", name: "Trümmer, Raketenstufen" }
  ];
  function artVon(sat) {
    if (/ DEB\b|R\/B/.test(sat.name) || sat.gruppen.some(function (g) { return g.truemmer; })) return 4;
    var b = sat.bahn;
    if (b.e > 0.25) return 3;
    return b.hKm >= 35000 ? 2 : b.hKm >= 2000 ? 1 : 0;
  }
  /* Schnellwahl: Name in der Liste von CelesTrak → Knopf, kurzer und langer Name */
  /* liste: die Liste (GRUPPEN), in der das Objekt steht */
  var SCHNELL = [
    { nr: 25544, liste: "stations", knopf: "ISS", lang: "Internationale Raumstation (ISS)" },
    { nr: 48274, liste: "stations", knopf: "Tiangong", lang: "Raumstation Tiangong (Kernmodul Tianhe)" },
    { nr: 20580, liste: "visual", knopf: "Hubble", lang: "Hubble-Weltraumteleskop" }
  ];
  /* Kurze Steckbriefe nach dem Namen in der Liste (der erste Treffer gilt).
     Geprüft 2026-12-30 (dabei berichtigt): aus dem Gedächtnis geschrieben, Zahlen nicht einzeln im Original
     nachgelesen (Startjahre, Höhen, Maße). */
  var MUSTER = [
    [/^ISS \(ZARYA\)/, "Internationale Raumstation. Seit November 2000 leben ständig Menschen an Bord. Sie ist 109 m breit, wiegt rund 420 t und ist am Abendhimmel oft heller als jeder Stern."],
    [/^ISS \(|^POISK$/, "Modul der Internationalen Raumstation. Es fliegt fest verbunden mit ihr, deshalb fast auf derselben Bahn."],
    [/^CSS \(TIANHE\)/, "Kernmodul Tianhe der chinesischen Raumstation Tiangong („Himmelspalast“), gestartet im April 2021. Meist leben drei Menschen an Bord."],
    [/^CSS \(/, "Labormodul der chinesischen Raumstation Tiangong."],
    [/^PROGRESS/, "Unbemannter russischer Frachter für die ISS."],
    [/^SOYUZ/, "Russisches Raumschiff für bis zu drei Menschen. Es bringt Besatzungen zur ISS und bleibt dort als Rettungsboot angedockt."],
    [/^CREW DRAGON/, "Raumschiff von SpaceX für bis zu vier Menschen, angedockt an der ISS oder unterwegs dorthin."],
    [/DRAGON/, "Frachter von SpaceX für die ISS."],
    [/^CYGNUS|^HTV/, "Unbemannter Frachter für die ISS."],
    [/^TIANZHOU/, "Unbemannter Frachter für die Station Tiangong."],
    [/^SHENZHOU|^SZ-\d+$/, "Chinesisches Raumschiff für drei Menschen, Zubringer der Station Tiangong."],
    [/^HST$/, "Hubble-Weltraumteleskop, gestartet im April 1990. Sein Spiegel misst 2,4 m. Über der Lufthülle stört kein Flimmern, deshalb sind seine Bilder so scharf."],
    [/R\/B/, "Ausgebrannte Raketenstufe (R/B steht für „rocket body“). Solche Stufen sind groß und taumeln oft, deshalb blinken sie beim Überflug."],
    [/^FENGYUN 1C DEB/, "Trümmerteil des Wettersatelliten Fengyun-1C. China hat ihn am 11. Januar 2007 mit einer Rakete zerstört, gut 3000 erfasste Bruchstücke waren die Folge."],
    [/^(COSMOS 2251|IRIDIUM 33) DEB/, "Trümmerteil vom Zusammenstoß der Satelliten Iridium 33 und Cosmos 2251 am 10. Februar 2009 in rund 790 km Höhe."],
    [/ DEB\b/, "Trümmerteil eines Satelliten oder einer Rakete."],
    [/^STARLINK/, "Internet-Satellit von SpaceX. Tausende davon fliegen in rund 500 km Höhe und reichen das Signal untereinander und zum Boden weiter."],
    [/^ONEWEB/, "Internet-Satellit von OneWeb auf einer Bahn über die Pole, rund 1200 km hoch."],
    [/^KUIPER/, "Internet-Satellit von Amazon."],
    [/^IRIDIUM/, "Satellit des Telefonnetzes Iridium, das auch mitten auf dem Ozean funktioniert."],
    [/^GPS |^NAVSTAR/, "Navigationssatellit des amerikanischen GPS, rund 20 200 km hoch. Er umrundet die Erde genau zweimal pro Sterntag."],
    [/GALILEO/, "Navigationssatellit des europäischen Systems Galileo, rund 23 200 km hoch."],
    [/^BEIDOU/, "Navigationssatellit des chinesischen Systems Beidou."],
    [/^QZS/, "Japanischer Navigationssatellit, der GPS über Japan ergänzt."],
    [/^METEOSAT|^MTG/, "Europäischer Wettersatellit auf der geostationären Bahn. Von dort stammen die Wolkenfilme im Wetterbericht."],
    [/^GOES|^EWS-G/, "Geostationärer Wettersatellit der USA."],
    [/^NOAA/, "Wettersatellit der USA auf einer Bahn über die Pole."],
    [/^METOP/, "Europäischer Wettersatellit auf einer Bahn über die Pole."],
    [/^FENGYUN 1C$/, "Das größte erfasste Stück des Wettersatelliten Fengyun-1C, den China am 11. Januar 2007 zerstört hat."],
    [/^FENGYUN/, "Chinesischer Wettersatellit."],
    [/^HIMAWARI/, "Japanischer Wettersatellit auf der geostationären Bahn."],
    [/^METEOR/, "Russischer Wettersatellit."],
    [/^DMSP/, "Militärischer Wettersatellit der USA."],
    [/^SENTINEL/, "Erdbeobachter des europäischen Programms Copernicus. Seine Daten sind für alle frei."],
    [/^LANDSAT/, "Erdbeobachter der USA. Die Landsat-Reihe fotografiert die Erde seit 1972 ohne Lücke."],
    [/^TERRA$/, "Erdbeobachter der NASA, gestartet 1999."],
    [/^AQUA$/, "Erdbeobachter der NASA für den Wasserkreislauf, gestartet 2002."],
    [/^ENVISAT/, "Europäischer Umweltsatellit, acht Tonnen schwer. Seit April 2012 antwortet er nicht mehr und kreist als eines der größten Trümmerteile um die Erde."],
    [/^TERRASAR|^TANDEM-X/, "Deutscher Radarsatellit. TerraSAR-X und TanDEM-X fliegen dicht nebeneinander und vermessen so das Relief der Erde."],
    [/^YAOGAN|^GAOFEN/, "Chinesischer Erdbeobachter."],
    [/^WORLDVIEW|^GEOEYE|^PLEIADES|^SPOT /, "Kommerzieller Erdbeobachter mit sehr scharfer Kamera."],
    [/^SKYSAT|^FLOCK|^LEMUR|^ICEYE/, "Kleiner kommerzieller Erdbeobachter aus einer ganzen Flotte."],
    [/^CXO/, "Röntgenteleskop Chandra der NASA, gestartet 1999. Seine gestreckte Ellipse führt es weit über die Strahlungsgürtel der Erde hinaus."],
    [/^XMM/, "Röntgenteleskop XMM-Newton der ESA, gestartet 1999, auf einer gestreckten Ellipse mit 48 Stunden Umlaufzeit."],
    [/^SDO$/, "Sonnenobservatorium der NASA, gestartet 2010. Es fotografiert die Sonne rund um die Uhr."],
    [/^FGRST/, "Gammastrahlen-Teleskop Fermi der NASA, gestartet 2008."],
    [/^AJISAI/, "Japanischer Spiegelball von gut zwei Metern Durchmesser, gestartet 1986. Er dient als Ziel für Laser, mit denen man die Erde vermisst, und funkelt beim Überflug."],
    [/^SWARM/, "Einer von drei ESA-Satelliten, die das Magnetfeld der Erde vermessen."],
    [/^MMS /, "Einer von vier NASA-Satelliten, die in enger Formation das Magnetfeld der Erde untersuchen."],
    [/^CRYOSAT/, "ESA-Satellit, der die Dicke des Eises an den Polen misst."],
    [/^NUSTAR|^IXPE|^HXMT|^ASTROSAT/, "Röntgenteleskop im All."],
    [/^(INTELSAT|EUTELSAT|SES|ASTRA|TURKSAT|ARABSAT|HOTBIRD|ECHOSTAR|DIRECTV|INMARSAT|ZHONGXING|ASIASAT|TELSTAR|GALAXY|ANIK|AMAZONAS|HISPASAT|NILESAT|BADR)/, "Kommunikations- oder Fernsehsatellit auf der geostationären Bahn. Von der Erde aus steht er immer an derselben Stelle am Himmel, deshalb genügt eine fest ausgerichtete Schüssel."],
    [/^COSMOS/, "Russischer Satellit. Unter dem Namen Kosmos laufen seit 1962 staatliche und militärische Satelliten aller Art."]
  ];
  var ORTE = [
    { id: "frankfurt", name: "Frankfurt am Main", breite: 50.11, laenge: 8.68 },
    { id: "hamburg", name: "Hamburg", breite: 53.55, laenge: 9.99 },
    { id: "berlin", name: "Berlin", breite: 52.52, laenge: 13.40 },
    { id: "muenchen", name: "München", breite: 48.14, laenge: 11.58 },
    { id: "wien", name: "Wien", breite: 48.21, laenge: 16.37 },
    { id: "zuerich", name: "Zürich", breite: 47.37, laenge: 8.54 },
    { id: "reykjavik", name: "Reykjavík", breite: 64.15, laenge: -21.94 },
    { id: "nordkap", name: "Nordkap", breite: 71.17, laenge: 25.78 },
    { id: "quito", name: "Quito (am Äquator)", breite: -0.18, laenge: -78.47 },
    { id: "kapstadt", name: "Kapstadt", breite: -33.92, laenge: 18.42 },
    { id: "sydney", name: "Sydney", breite: -33.87, laenge: 151.21 }
  ];
  var TEMPI = [
    { faktor: 1, text: "Echtzeit" },
    { faktor: 10, text: "10×" },
    { faktor: 60, text: "1 min/s" },
    { faktor: 600, text: "10 min/s" }
  ];
  var MONATE = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."];
  var RICHTUNGEN = ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"];
  var RICHTUNG_KURZ = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];

  /* Live-Daten der ISS (siehe Kopf der Datei) */
  var GP_ADRESSE = "https://celestrak.org/NORAD/elements/gp.php?FORMAT=CSV&GROUP=";   // + Name der Liste
  var TLE_FRISCH = 3 * 3600e3;             // so lange wird nicht neu gefragt (ms)
  var TLE_HALTBAR = 14 * 86400e3;          // ältere Bahndaten taugen nicht mehr (ms)
  /* Pause nach einem Fehlschlag: Netz weg 2 min, Server überlastet 15 min, Absage 2 h */
  var PAUSE_NETZ = 2 * 60e3, PAUSE_SERVER = 15 * 60e3, PAUSE_ABSAGE = 2 * 3600e3;
  var LIVE_OHNE_FRAGEN = false;            // false: erst nach einem Klick auf „Echte Satelliten laden“ abrufen
  var SUCH_TAGE_LIVE = 10, SUCH_TAGE = 60; // so weit voraus wird nach Überflügen gesucht
  var WOCHENTAGE = ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."];

  var SPUR_ZURUECK = 3, SPUR_VOR = 1;      // gezeichnete Bodenspur in Umläufen (höchstens je 4 Stunden)
  var SPUR_T_MAX = 4 * 3600;
  var SPUR_JE_UMLAUF = 180;                // Stützpunkte je Umlauf
  var SPUR_N = (SPUR_ZURUECK + SPUR_VOR) * SPUR_JE_UMLAUF + 3;
  var KREIS_N = 97;                        // Punkte des Sichtkreises (erster = letzter)
  var BAHN_N = 257;                        // Punkte des Bahnrings

  /* =====================================================================
     3. KLEINE HELFER
     ===================================================================== */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function cssFarbe(name) {
    return getComputedStyle(document.documentElement).getPropertyValue("--uni-" + name).trim() || "#ffffff";
  }
  /* Zahl mit Komma und schmalen Tausender-Lücken */
  function zahl(x, stellen) {
    var t = Math.abs(x).toFixed(stellen || 0).split(".");
    t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    return (x < 0 ? "−" : "") + t[0] + (t[1] ? "," + t[1] : "");
  }
  function zwei(n) { return (n < 10 ? "0" : "") + n; }
  function dauerText(sek) {
    if (!isFinite(sek)) return "dauerhaft";
    if (sek < 90) return Math.round(sek) + "\u00a0s";
    if (sek < 6000) {
      var s = Math.round(sek);
      return Math.floor(s / 60) + "\u00a0min " + zwei(s % 60) + "\u00a0s";
    }
    var m = Math.round(sek / 60);
    if (m < 2880) return Math.floor(m / 60) + "\u00a0h " + zwei(m % 60) + "\u00a0min";
    return zahl(sek / 86400, 1) + "\u00a0Tage";
  }
  function dauerKurz(sek) {      // für „in 3 h 12 min“
    if (sek < 90) return "wenigen Sekunden";
    var m = Math.round(sek / 60);
    if (m < 60) return m + "\u00a0min";
    if (m < 2880) return Math.floor(m / 60) + "\u00a0h " + (m % 60) + "\u00a0min";
    return zahl(sek / 86400, 1) + "\u00a0Tagen";
  }
  function winkelNah(von, nach) {     // kürzester Weg von einem Winkel zum anderen
    var d = (nach - von) % PI2;
    if (d > PI) d -= PI2;
    if (d < -PI) d += PI2;
    return d;
  }
  function klemme(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function speicherLies(name) {            // localStorage kann gesperrt sein, dann gibt es eben nichts
    try { return JSON.parse(window.localStorage.getItem(name)); } catch (e) { return null; }
  }
  function speicherSchreib(name, wert) {
    try { window.localStorage.setItem(name, JSON.stringify(wert)); } catch (e) { /* dann ohne */ }
  }
  function tagUhr(ms) {                    // „22. Dez., 09:14 Uhr“ in der Zeitzone des Geräts
    var d = new Date(ms);
    return d.getDate() + ". " + MONATE[d.getMonth()] + ", " + zwei(d.getHours()) + ":" + zwei(d.getMinutes()) + "\u00a0Uhr";
  }
  function ortText(ort) {
    return zahl(Math.abs(ort.breite), 1) + "°\u00a0" + (ort.breite >= 0 ? "N" : "S") + ", " +
      zahl(Math.abs(ort.laenge), 1) + "°\u00a0" + (ort.laenge >= 0 ? "O" : "W");
  }
  /* Höhe ↔ Reglerstellung (logarithmisch, weil 200 km und 36 000 km auf
     einen Regler sollen) */
  function hoeheAusRegler(s) {
    var h = H_MIN * Math.pow(H_MAX / H_MIN, s / 1000);
    var schritt = h < 1000 ? 5 : h < 10000 ? 50 : 100;
    h = Math.round(h / schritt) * schritt;
    if (Math.abs(h - H_GEO) < 450) h = H_GEO;       // rastet auf der geostationären Höhe ein
    return klemme(h, H_MIN, H_MAX);
  }
  function reglerAusHoehe(h) { return 1000 * Math.log(h / H_MIN) / Math.log(H_MAX / H_MIN); }

  /* =====================================================================
     4. START: Oberfläche bauen
     ===================================================================== */
  function start(buehne) {
    var wenigBewegung = U ? U.wenigBewegung :
      !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    /* ----- Zustand ----- */
    var Z = {
      ms: Date.now(),            // Modellzeit
      laeuft: !wenigBewegung,
      tempo: 60,
      ort: { id: "frankfurt", name: "Frankfurt am Main", breite: 50.11, laenge: 8.68 },
      fest: false,               // Ansicht dreht mit der Erde mit
      az: 0, el: 0.4, d: 3.3, dZiel: 3.3, flug: null,
      sichtbar: true,
      ueberflug: undefined,      // undefined = noch nicht gesucht, null = keiner
      suchZeit: 0,
      mit: false, mitMix: 0,     // Mitfliegen: Kamera hinter dem Satelliten (mitMix 0 … 1 blendet über)
      mitAz: 0, mitEl: 0, mitC: 0.5,   // Drehung um den Satelliten, Abstand in Erdradien
      echt: false                // true: Modellzeit = echte Uhr (nur bei echten Satelliten)
    };
    /* Echte Satelliten: je Liste von CelesTrak ein Eintrag. zustand: „aus“,
       „fragen“, „laedt“, „an“ (frisch), „alt“ (Abruf gescheitert, gespeicherte
       Daten), „fehler“ (nichts da). an: Punkte dieser Liste werden gezeigt. */
    var gruppen = GRUPPEN.map(function (g) {
      return { id: g.id, name: g.name, text: g.text, gross: !!g.gross, start: !!g.start, truemmer: !!g.truemmer,
        zustand: "aus", grund: "", sats: [], geholt: 0, an: !!g.start };
    });
    var nachNr = {}, anzahlSats = 0;       // alle geladenen Satelliten nach Katalognummer
    var zeiten = speicherLies("sat-geholt") || {};   // wann welche Liste zuletzt geholt wurde
    /* Was angetippt wurde, bevor seine Bahndaten da sind: { name, nr oder g }.
       Nach dem Laden wählt nachLaden() den Satelliten (nr) von selbst. */
    var wunsch = null;
    var abrufErlaubt = LIVE_OHNE_FRAGEN;      // wird mit dem Klick auf „Echte Satelliten laden“ wahr
    var liveErlaubt = !!(SGP && SGP.json2satrec), zeitVorgabe = false, angefasst = false, startErledigt = false;
    /* Die Punktwolke: alle Satelliten der eingeblendeten Listen */
    var wolke = { n: 0, sats: [], r: new Float32Array(0), v: new Float32Array(0), t: new Float64Array(0),
      hell: new Float32Array(0), art: new Float32Array(0), pos: new Float32Array(0), zeiger: 0, ms: 0, alle: true, marke: 0 };

    /* Gewählt ist entweder ein echter Satellit (auswahl) oder der Probekörper
       (auswahl = null). B ist immer die Bahn des gewählten Objekts. */
    var auswahl = null;
    var probe = { h: 420, i: 51.6, f: 1 };           // Regler des Probekörpers: Höhe km, Neigung °, Tempo/Kreisbahn-Tempo
    var B = bahnWerte(probe.h, probe.i, probe.f);
    B.ms0 = Z.ms;

    var gemerkt = speicherLies("sat-ort");
    if (gemerkt && typeof gemerkt.breite === "number" && typeof gemerkt.laenge === "number") {
      Z.ort = { id: String(gemerkt.id || "eigen"), name: String(gemerkt.name || "Eigener Standort"),
        breite: klemme(gemerkt.breite, -89.9, 89.9), laenge: klemme(gemerkt.laenge, -180, 180) };
    }

    /* Adresse auswerten: #sat=25544 (Katalognummer), #probe&h=800&i=30&v=120
       (v in Prozent der Kreisbahn-Geschwindigkeit), &zeit=…, &ort=…, &live=aus.
       Alte Kürzel: #iss, #polar, #gps, #geo. */
    var startNr = 25544, startProbe = false;
    (location.hash || "").replace(/^#/, "").split("&").forEach(function (teil) {
      var kv = teil.split("="), zahlWert = parseFloat(kv[1]);
      if (kv[0] === "zeit" && kv[1]) {
        var z = Date.parse(decodeURIComponent(kv[1]));
        if (!isNaN(z)) { Z.ms = z; zeitVorgabe = true; }
      } else if (kv[0] === "live") {
        if (kv[1] === "aus") liveErlaubt = false;
      } else if (kv[0] === "ort" && kv[1]) {
        ORTE.forEach(function (o) { if (o.id === kv[1]) Z.ort = { id: o.id, name: o.name, breite: o.breite, laenge: o.laenge }; });
      } else if (kv[0] === "sat" && zahlWert > 0) startNr = Math.round(zahlWert);
      else if (kv[0] === "probe") startProbe = true;
      else if (kv[0] === "h" && zahlWert >= H_MIN && zahlWert <= H_MAX) { probe.h = zahlWert; startProbe = true; }
      else if (kv[0] === "i" && zahlWert >= 0 && zahlWert <= 110) { probe.i = zahlWert; startProbe = true; }
      else if (kv[0] === "v" && zahlWert >= 50 && zahlWert <= 150) { probe.f = zahlWert / 100; startProbe = true; }
      else if (kv[0] === "polar") { probe.h = 786; probe.i = 98.6; startProbe = true; }
      else if (kv[0] === "gps") { probe.h = 20180; probe.i = 55; startProbe = true; }
      else if (kv[0] === "geo") { probe.h = H_GEO; probe.i = 0; startProbe = true; }
    });

    /* Probekörper beim Laden so legen, dass er bald über dem Standort steht
       (Kreisbahn: in einer Viertelstunde, sonst startet er genau dort) */
    function legeBahnUeberOrt() {
      var inSekunden = B.art === "kreis" && B.T < 20000 ? 900 : 0;
      var msZiel = Z.ms + inSekunden * 1000;
      var sinU = B.i > 1e-6 ? Math.sin(Z.ort.breite * GRAD) / Math.sin(B.i) : 0;
      var u = Math.asin(klemme(sinU, -1, 1));
      var alpha = Math.atan2(Math.cos(B.i) * Math.sin(u), Math.cos(u));
      B.knoten = Z.ort.laenge * GRAD + sternzeit(msZiel) - alpha - B.knotenDrift * inSekunden;
      B.peri = u - B.n * inSekunden - (B.startApo ? PI : 0);
      B.ms0 = Z.ms;
      if (B.art === "kreis") {
        /* so tun, als wäre er schon drei Umläufe unterwegs, dann ist die Bodenspur gleich da */
        var vorher = 3 * B.T;
        B.ms0 -= vorher * 1000;
        B.knoten -= B.knotenDrift * vorher;
        B.peri -= B.periDrift * vorher;
      }
    }
    /* Probekörper (neu) losschicken: über dem Punkt, über dem das gewählte
       Objekt gerade ist, waagerecht, mit den drei Reglerwerten */
    function setzeProbe(hKm, iGrad, f) {
      var r = [0, 0, 0], v = [0, 0, 0];
      satOrt(B, Z.ms, r, v);
      var ohneOrt = satOrt.fehler;
      probe.h = hKm; probe.i = iGrad; probe.f = f;
      if (auswahl && Z.tempo === 1) Z.tempo = 60;      // der Probekörper läuft im Zeitraffer
      B = bahnWerte(hKm, iGrad, f);
      if (ohneOrt) legeBahnUeberOrt();
      else {
        var e = bahnDurch(r, v, B.i);
        B.knoten = e.knoten; B.peri = e.u - (B.startApo ? PI : 0); B.ms0 = Z.ms;
      }
      auswahl = null;
      Z.echt = false;
      angefasst = true;
      Z.ueberflug = undefined;
      Z.dZiel = passAbstand();
      spur.B = null;
      zeigeAuswahl();
      zeigeLauf();
      zeigeQuelle();
    }
    function waehleProbe() {
      angefasst = true;
      wunsch = null;
      zeigeQuelle();
      if (auswahl) setzeProbe(probe.h, probe.i, probe.f);
      zeigeReiter("info");                             // dort sind die Regler
      blickAufSat();
    }

    /* ----- Rahmen: links Bühne, rechts Karte und Tafeln ----- */
    var rahmen = el("div", "sat-rahmen");
    buehne.parentNode.insertBefore(rahmen, buehne);
    var raster = el("div", "sat-raster");
    var links = el("div", "sat-links");
    var seite = el("aside", "sat-seite");
    seite.setAttribute("aria-label", "Bodenspur, Bahn und Messwerte");
    raster.append(links, seite);
    rahmen.appendChild(raster);
    links.appendChild(buehne);
    buehne.classList.add("sat-buehne");

    /* Anzeige im Bild */
    var schilderEbene = el("div", "uni-schilder");
    var hud = el("div", "sat-hud");
    var hudKopf = el("p", "sat-hud-kopf", "Berechnete Bahn · keine Live-Position");
    var hudTitel = el("p", "sat-hud-titel");
    var hudZeit = el("p", "sat-hud-zeile");
    var hudLicht = el("p", "sat-hud-zeile sat-hud-licht");
    hud.append(hudKopf, hudTitel, hudZeit, hudLicht);
    hud.setAttribute("aria-live", "off");

    var dock = el("div", "sat-dock");
    var bLauf = el("button", "sat-knopf sat-lauf");
    bLauf.type = "button";
    var tempoGruppe = el("div", "sat-tempo");
    tempoGruppe.setAttribute("role", "group");
    tempoGruppe.setAttribute("aria-label", "Zeitraffer");
    var tempoKnoepfe = TEMPI.map(function (t) {
      var b = el("button", "uni-wahl-knopf", t.text);
      b.type = "button";
      b.addEventListener("click", function () { setzeTempo(t.faktor); });
      tempoGruppe.appendChild(b);
      return b;
    });
    var bFest = el("button", "uni-schalter sat-fest");
    bFest.type = "button";
    var festText = el("span", "uni-schalter-text", "Erde fest");
    festText.appendChild(el("span", "sat-lang", "halten"));
    bFest.append(festText, el("span", "uni-schalter-bahn"));
    bFest.title = "Die Ansicht dreht sich mit der Erde mit. Dann wandert die Bahn, nicht die Erde.";
    var bAnsicht = el("button", "sat-knopf sat-blick");
    bAnsicht.append(el("span", "sat-lang", "Zum "), "Standort");          // schmal nur „Standort“
    bAnsicht.type = "button";
    bAnsicht.title = "Blick wieder auf deinen Standort";
    var bZumSat = el("button", "sat-knopf sat-blick");
    bZumSat.append(el("span", "sat-lang", "Zum Satelliten"), el("span", "sat-kurz", "Satellit"));
    bZumSat.type = "button";
    bZumSat.title = "Blick dorthin, wo der Satellit gerade fliegt";
    var bJetzt = el("button", "sat-knopf sat-jetzt", "Jetzt");
    bJetzt.type = "button";
    bJetzt.title = "Zurück zur echten Uhrzeit und zur echten Position";
    bJetzt.hidden = true;
    var bMit = el("button", "sat-knopf sat-blick sat-mit", "Mitfliegen");
    bMit.type = "button";
    bMit.title = "Die Kamera fliegt hinter dem gewählten Satelliten her (Taste M)";
    dock.append(bLauf, tempoGruppe, bJetzt, bFest, bAnsicht, bZumSat, bMit);
    var ecken = el("div", "sat-ecken");
    var bTafeln = el("button", "sat-knopf sat-tafeln-knopf", "Tafeln");
    bTafeln.type = "button";
    bTafeln.title = "Karte und Tafeln ein- oder ausblenden";
    var bVoll = el("button", "spiel-ecke");
    bVoll.type = "button";
    bVoll.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    ecken.append(bTafeln, bVoll);
    var grob = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var hinweis = el("p", "sat-hinweis", grob ?
      "Wischen dreht die Erde · zwei Finger zoomen · Tippen setzt deinen Standort" :
      "Ziehen dreht die Erde · Mausrad zoomt · Klick wählt einen Satelliten oder setzt deinen Standort");
    buehne.append(schilderEbene, hud, hinweis, dock, ecken);

    /* Karte der Bodenspur */
    var kartenTafel = el("section", "sat-tafel sat-karten-tafel");
    kartenTafel.appendChild(el("h2", "sat-tafel-titel", "Bodenspur"));
    var kartenHuelle = el("div", "sat-karte");
    var karte = el("canvas");
    karte.setAttribute("role", "img");
    karte.setAttribute("aria-label", "Weltkarte mit der Bodenspur des Satelliten, dem Sichtbereich, der Nachtseite der Erde und deinem Standort. Ein Klick setzt den Standort.");
    kartenHuelle.appendChild(karte);
    var legende = el("p", "sat-legende");
    legende.innerHTML = '<span><i class="sat-l-spur"></i>bisheriger Weg</span>' +
      '<span><i class="sat-l-vor"></i>kommender Weg</span>' +
      '<span><i class="sat-l-kreis"></i>von hier aus über dem Horizont</span>';
    kartenTafel.append(kartenHuelle, legende);

    /* Tafel „Satelliten“: Schnellwahl, Listen zum Einblenden, Suche */
    var wahlTafel = el("section", "sat-tafel");
    var vorwahlReihe = el("div", "sat-vorwahl");
    vorwahlReihe.setAttribute("role", "group");
    vorwahlReihe.setAttribute("aria-label", "Schnellwahl");
    var schnellKnoepfe = SCHNELL.map(function (s) {
      var b = el("button", "uni-wahl-knopf", s.knopf);
      b.type = "button";
      b.title = s.lang;
      b.addEventListener("click", function () { waehleNr(s.nr, s.knopf, s.liste); });
      vorwahlReihe.appendChild(b);
      return b;
    });
    var bProbe = el("button", "uni-wahl-knopf", "Probekörper");
    bProbe.type = "button";
    bProbe.title = "Ein ausgedachter Körper. Höhe, Neigung und Geschwindigkeit stellst du selbst ein.";
    vorwahlReihe.appendChild(bProbe);
    var quelle = el("div", "sat-quelle");
    var quelleText = el("p", "sat-quelle-text");
    quelleText.setAttribute("aria-live", "polite");
    var bQuelle = el("button", "sat-knopf sat-quelle-knopf");
    bQuelle.type = "button";
    bQuelle.hidden = true;
    quelle.append(quelleText, bQuelle);
    var gruppenReihe = el("div", "sat-gruppen");
    gruppenReihe.setAttribute("role", "group");
    gruppenReihe.setAttribute("aria-label", "Listen echter Satelliten ein- und ausblenden");
    var gruppenKnoepfe = gruppen.map(function (g) {
      var b = el("button", "sat-chip");
      b.type = "button";
      b.title = g.text;
      b.append(el("span", "sat-chip-name", g.name), el("span", "sat-chip-zahl"));
      b.addEventListener("click", function () { schalteGruppe(g); });
      gruppenReihe.appendChild(b);
      return b;
    });
    var suche = el("input", "sat-suche");
    suche.type = "search";
    suche.placeholder = "Name oder Katalognummer suchen";
    suche.setAttribute("aria-label", "Satellit suchen");
    suche.autocomplete = "off";
    suche.spellcheck = false;
    var treffer = el("div", "sat-treffer");
    treffer.setAttribute("role", "group");
    treffer.setAttribute("aria-label", "Gefundene Satelliten");
    var trefferMehr = el("p", "sat-ort-zeile");
    var artListe = el("p", "sat-legende sat-arten");
    var artZeilen = ARTEN.map(function (a) {
      var z = el("span"), punkt = el("i", "sat-l-punkt");
      punkt.style.background = "var(--uni-" + a.farbe + ")";
      z.append(punkt, a.name + " ", el("b"));
      z.hidden = true;
      artListe.appendChild(z);
      return z;
    });
    wahlTafel.append(vorwahlReihe, quelle, gruppenReihe, artListe, suche, treffer, trefferMehr);

    /* Tafel „Ausgewählt“: Steckbrief und Messwerte. Die drei Regler gibt es
       nur beim Probekörper, echte Bahnen lassen sich nicht verstellen. */
    var infoTafel = el("section", "sat-tafel");
    var infoName = el("p", "sat-info-name");
    var infoText = el("p", "sat-ort-zeile sat-info-text");
    infoText.setAttribute("aria-live", "polite");
    var reglerKasten = el("div", "sat-probe-regler");
    function regler(titel, min, max, schritt) {
      var zeile = el("label", "sat-regler");
      var kopf = el("span", "sat-regler-kopf");
      var wert = el("output", "sat-regler-wert");
      kopf.append(el("span", "sat-regler-titel", titel), wert);
      var r = el("input", "loch-regler");
      r.type = "range"; r.min = min; r.max = max; r.step = schritt;
      var hilfe = el("span", "sat-regler-hilfe");
      zeile.append(kopf, r, hilfe);
      reglerKasten.appendChild(zeile);
      return { r: r, wert: wert, hilfe: hilfe };
    }
    var rHoehe = regler("Starthöhe über dem Boden", 0, 1000, 1);
    var rNeigung = regler("Neigung gegen den Äquator", 0, 110, 0.1);
    var rTempo = regler("Startgeschwindigkeit", 50, 150, 0.5);
    var bNeu = el("button", "sat-knopf sat-neu", "Noch einmal losschicken");
    bNeu.type = "button";
    bNeu.title = "Schickt den Probekörper von dort, wo er gerade ist, neu los";
    reglerKasten.appendChild(bNeu);
    var werteListe = el("dl", "sat-werte");
    function wert(titel) {
      var zeile = el("div"), dd = el("dd");
      zeile.append(el("dt", "", titel), dd);
      werteListe.appendChild(zeile);
      return dd;
    }
    var wHoehe = wert("Höhe gerade"), wV = wert("Geschwindigkeit gerade"),
      wPeri = wert("Höhe in diesem Umlauf"), wNeig = wert("Neigung gegen den Äquator"),
      wT = wert("Umlaufzeit"), wN = wert("Umläufe pro Tag"), wSicht = wert("Sichtbereich am Boden"),
      wG = wert("Schwerkraft dort oben"), wDrift = wert("Bahnebene dreht sich"),
      wStart = wert("Gestartet"), wNr = wert("Katalognummer");
    infoTafel.append(infoName, infoText, reglerKasten, werteListe);

    /* Tafel „Dein Standort“ */
    var ortTafel = el("section", "sat-tafel");
    ortTafel.appendChild(el("h2", "sat-tafel-titel", "Dein Standort"));
    var ortWahl = el("select", "sat-ort-wahl");
    ortWahl.setAttribute("aria-label", "Standort wählen");
    ORTE.forEach(function (o) {
      var opt = el("option", "", o.name);
      opt.value = o.id;
      ortWahl.appendChild(opt);
    });
    var ortEigen = el("option", "", "Eigener Standort");
    ortEigen.value = "eigen"; ortEigen.hidden = true;
    ortWahl.appendChild(ortEigen);
    var urteil = el("p", "sat-urteil");
    urteil.setAttribute("aria-live", "polite");
    var urteilMehr = el("p", "sat-ort-zeile");
    var ortSonne = el("p", "sat-ort-zeile");
    var naechster = el("p", "sat-ort-zeile sat-naechster");
    var bSprung = el("button", "sat-knopf sat-sprung", "Zum nächsten sichtbaren Überflug");
    bSprung.type = "button";
    var bHier = el("button", "sat-knopf sat-hier", "Meinen Standort verwenden");
    bHier.type = "button";
    bHier.title = "Fragt deinen Browser nach dem Standort. Er bleibt auf deinem Gerät.";
    bHier.hidden = !navigator.geolocation;
    var hierText = el("p", "sat-ort-zeile");
    ortTafel.append(ortWahl, bHier, hierText, urteil, urteilMehr, ortSonne, naechster, bSprung);

    /* „Himmel über dir“: der Himmel am Standort als Kreis, Mitte = Zenit */
    var himmelTafel = el("section", "sat-tafel");
    himmelTafel.appendChild(el("h2", "sat-tafel-titel", "Himmel über dir"));
    var himmel = el("canvas", "sat-himmel");
    himmel.setAttribute("role", "img");
    himmel.setAttribute("aria-label", "Himmelskarte für deinen Standort: Mitte senkrecht über dir, Rand der Horizont, Norden oben, Osten links. Jeder Punkt ist ein Satellit über deinem Horizont.");
    var himmelText = el("p", "sat-ort-zeile");
    var himmelHilfe = el("p", "sat-ort-zeile", "Die Mitte ist senkrecht über dir, der Rand ist der Horizont. Osten liegt links, weil du nach oben schaust. Ein Klick wählt einen Satelliten.");
    himmelTafel.append(himmel, himmelText, himmelHilfe);

    /* „Sichtbare Überflüge“: Liste zum Anklicken */
    var planTafel = el("section", "sat-tafel");
    planTafel.appendChild(el("h2", "sat-tafel-titel", "Sichtbare Überflüge"));
    var planWahl = el("div", "sat-plan-wahl");
    planWahl.setAttribute("role", "group");
    planWahl.setAttribute("aria-label", "Welche Überflüge");
    var bPlanAlle = el("button", "uni-wahl-knopf", "Alle hellen, 24 Stunden");
    var bPlanEins = el("button", "uni-wahl-knopf");
    bPlanAlle.type = bPlanEins.type = "button";
    planWahl.append(bPlanAlle, bPlanEins);
    var planText = el("p", "sat-ort-zeile");
    planText.setAttribute("aria-live", "polite");
    var planListe = el("div", "sat-plan");
    planTafel.append(planWahl, planText, planListe);

    /* Drei Reiter unter der Karte, damit die Seitenleiste kurz bleibt */
    var REITER = [
      { id: "liste", text: "Satelliten", tafeln: [wahlTafel] },
      { id: "info", text: "Ausgewählt", tafeln: [infoTafel] },
      { id: "himmel", text: "Dein Himmel", tafeln: [ortTafel, himmelTafel, planTafel] }
    ];
    var reiterReihe = el("div", "sat-reiter"), reiterJetzt = "";
    reiterReihe.setAttribute("role", "tablist");
    reiterReihe.setAttribute("aria-label", "Tafeln");
    seite.append(kartenTafel, reiterReihe);
    REITER.forEach(function (R, k) {
      R.knopf = el("button", "sat-reiter-knopf", R.text);
      R.knopf.type = "button";
      R.knopf.id = "sat-reiter-" + R.id;
      R.knopf.setAttribute("role", "tab");
      R.knopf.setAttribute("aria-controls", "sat-feld-" + R.id);
      R.feld = el("div", "sat-feld");
      R.feld.id = "sat-feld-" + R.id;
      R.feld.setAttribute("role", "tabpanel");
      R.feld.setAttribute("aria-labelledby", R.knopf.id);
      R.feld.append.apply(R.feld, R.tafeln);
      R.knopf.addEventListener("click", function () { zeigeReiter(R.id); });
      R.knopf.addEventListener("keydown", function (ev) {     // Pfeiltasten wechseln den Reiter
        var schritt = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? 2 : 0;
        if (!schritt) return;
        var ziel = REITER[(k + schritt) % 3];
        zeigeReiter(ziel.id);
        ziel.knopf.focus();
        ev.preventDefault();
      });
      reiterReihe.appendChild(R.knopf);
      seite.appendChild(R.feld);
    });
    function zeigeReiter(id) {
      reiterJetzt = id;
      REITER.forEach(function (R) {
        var an = R.id === id;
        R.knopf.setAttribute("aria-selected", an ? "true" : "false");
        R.knopf.tabIndex = an ? 0 : -1;
        R.feld.hidden = !an;
      });
    }
    zeigeReiter("liste");

    /* ----- Texte nur neu setzen, wenn sie sich ändern ----- */
    var altText = {};
    function setze(e, text, schluessel) {
      if (altText[schluessel] !== text) { altText[schluessel] = text; e.textContent = text; }
    }

    /* =================================================================
       5. AUSWAHL: Steckbrief, Messwerte, Regler des Probekörpers
       ================================================================= */
    function schnell(sat) {
      for (var k = 0; k < SCHNELL.length; k++) if (SCHNELL[k].nr === sat.nr) return SCHNELL[k];
      return null;
    }
    function satName() {            // langer Name für Überschriften
      if (!auswahl) return "Probekörper";
      var s = schnell(auswahl);
      return s ? s.lang : auswahl.name;
    }
    function schildName() {         // kurzer Name für die Schilder im Bild
      if (!auswahl) return "Probekörper";
      var s = schnell(auswahl);
      return s ? s.knopf : auswahl.name;
    }
    function beschreibe(sat) {
      var k;
      if (/^COSMOS/.test(sat.name) && sat.gruppen.some(function (g) { return g.id === "gnss"; })) {
        return "Navigationssatellit des russischen Systems GLONASS.";
      }
      for (k = 0; k < MUSTER.length; k++) if (MUSTER[k][0].test(sat.name)) return MUSTER[k][1];
      return "Echter Satellit aus der Liste „" + sat.gruppen[0].name + "“ von CelesTrak.";
    }
    function umlaufend() { return B.gebunden && B.art !== "absturz"; }

    /* alles, was sich nur beim Wechseln oder Verstellen ändert */
    function zeigeAuswahl() {
      var echt = !!auswahl, k;
      reglerKasten.hidden = echt;
      schnellKnoepfe.forEach(function (b, j) { b.setAttribute("aria-pressed", echt && auswahl.nr === SCHNELL[j].nr ? "true" : "false"); });
      bProbe.setAttribute("aria-pressed", echt ? "false" : "true");
      infoName.textContent = satName();
      [wNeig, wStart, wNr].forEach(function (dd) { dd.parentNode.hidden = !echt; });
      [wT, wN, wDrift].forEach(function (dd) { dd.parentNode.hidden = !umlaufend(); });
      if (echt) {
        setze(infoText, beschreibe(auswahl), "infoText");
        wNeig.textContent = zahl(B.iGrad, 1) + "°";
        var m = /^(\d{4})-(\d{3})/.exec(auswahl.kenn || "");
        wStart.textContent = m ? m[1] + " (" + (+m[2]) + ". Start des Jahres)" : "unbekannt";
        wNr.textContent = auswahl.nr + (auswahl.name !== satName() ? " · " + auswahl.name : "");
      } else {
        rHoehe.r.value = reglerAusHoehe(probe.h).toFixed(0);
        rNeigung.r.value = probe.i;
        rTempo.r.value = probe.f * 100;
        rHoehe.wert.textContent = zahl(probe.h) + "\u00a0km";
        rNeigung.wert.textContent = zahl(probe.i, 1) + "°";
        rTempo.wert.textContent = zahl(B.v0 / 1000, 2) + "\u00a0km/s";
        rHoehe.r.setAttribute("aria-valuetext", zahl(probe.h) + " Kilometer");
        rTempo.r.setAttribute("aria-valuetext", zahl(B.v0 / 1000, 2) + " Kilometer pro Sekunde");
        var iEff = probe.i > 90 ? 180 - probe.i : probe.i;
        rNeigung.hilfe.textContent = probe.i < 0.05 ? "Bleibt immer über dem Äquator." :
          "Überfliegt alles zwischen " + zahl(iEff, 1) + "° Nord und " + zahl(iEff, 1) + "° Süd" +
          (probe.i > 90 ? ", gegen die Erddrehung." : ".");
        rHoehe.hilfe.textContent = probe.h < 300 ? "So tief bremst die dünne Luft stark, lange hält sich hier nichts." :
          probe.h === H_GEO ? "Genau hier dauert ein Umlauf auf der Kreisbahn so lang wie eine Erddrehung." :
          "Erdradius zum Vergleich: 6378 km.";
        rTempo.hilfe.textContent = zahl(probe.f * 100, (probe.f * 200) % 1 > 1e-6 ? 1 : 0) + "\u00a0% der Kreisbahn-Geschwindigkeit dieser Höhe (" +
          zahl(B.vKreis / 1000, 2) + "\u00a0km/s). Ab " + zahl(B.vFlucht / 1000, 2) + "\u00a0km/s entkommt der Körper der Erde.";
      }
      if (!echt) {
        var peri = zahl(Math.round(B.hPeriKm)) + "\u00a0km", apo = zahl(Math.round(B.hApoKm)) + "\u00a0km";
        wPeri.textContent = B.art === "absturz" ? "Start in " + apo + ", dann Absturz" :
          B.art === "flucht" ? "ab " + peri + ", nach oben offen" :
          B.art === "kreis" ? "immer " + peri : peri + " bis " + apo;
      }
      if (umlaufend()) {
        wT.textContent = dauerText(B.T);
        wN.textContent = zahl(B.umlaeufeTag, B.umlaeufeTag < 3 ? 2 : 1);
        var drift = B.knotenDrift / GRAD * 86400;          // Grad je Tag
        wDrift.textContent = Math.abs(drift) < 0.05 ? "praktisch nicht" :
          zahl(Math.abs(drift), Math.abs(drift) < 2 ? 2 : 1) + "° am Tag nach " + (drift < 0 ? "Westen" : "Osten");
      }
      setze(hudTitel, satName(), "titel");
      setze(bPlanEins, "Nur " + schildName() + ", 10 Tage", "planEins");
      for (k = 0; k < treffer.children.length; k++) {
        if (treffer.children[k]._sat === auswahl) treffer.children[k].setAttribute("aria-current", "true");
        else treffer.children[k].removeAttribute("aria-current");
      }
    }
    /* alles, was sich laufend ändert */
    function zeigeWerte() {
      var rb = Math.sqrt(skalar(jetzt.r, jetzt.r)), rm = rb * R_ERDE;
      setze(wHoehe, zahl(Math.round(jetzt.hoeheKm)) + "\u00a0km", "wHoehe");
      setze(wV, jetzt.vorbei ? "verglüht" : zahl(jetzt.kmProS, 2) + "\u00a0km/s (" + zahl(Math.round(jetzt.kmProS * 360) * 10) + "\u00a0km/h)", "wV");
      var lam = Math.acos(Math.min(1, 1 / rb));
      setze(wSicht, zahl(Math.round(lam * R_ERDE / 1e4) * 10) + "\u00a0km Umkreis (" +
        zahl((1 - Math.cos(lam)) * 50, 1) + "\u00a0% der Erde)", "wSicht");
      var g = MU / (rm * rm);
      setze(wG, zahl(g, 2) + "\u00a0m/s² (" + zahl(g / G_BODEN * 100, g < 0.5 ? 1 : 0) + "\u00a0% vom Boden)", "wG");
      if (auswahl) {
        var sp = hoehenSpanne();
        setze(wPeri, isFinite(sp.tief) ? zahl(Math.round(sp.tief)) + " bis " + zahl(Math.round(sp.hoch)) + "\u00a0km" : "unbekannt", "wPeri");
        return;
      }
      altText.wPeri = "";
      var text;
      if (B.art === "kreis") text = "Kreisbahn. Der Körper fällt ständig um die Erde herum, und der Boden krümmt sich genauso schnell unter ihm weg.";
      else if (B.art === "ellipse") text = B.startApo ?
        "Ellipse. Für einen Kreis ist der Körper zu langsam. Er sinkt bis auf " + zahl(Math.round(B.hPeriKm)) + "\u00a0km, wird dabei schneller und steigt wieder zum Startpunkt." :
        "Ellipse. Für einen Kreis ist der Körper zu schnell. Er steigt bis auf " + zahl(Math.round(B.hApoKm)) + "\u00a0km, wird dabei langsamer und fällt wieder zum Startpunkt zurück.";
      else if (B.art === "flucht") text = "Flucht. Der Körper ist schneller als die Fluchtgeschwindigkeit. Er verlässt die Erde und kommt nicht zurück.";
      else if (jetzt.vorbei) text = "Verglüht. Schick den Körper noch einmal los und gib ihm mehr Geschwindigkeit.";
      else text = "Absturz. Für diese Höhe ist der Körper zu langsam. In " + dauerKurz(B.tEnde - (Z.ms - B.ms0) / 1000) + " taucht er in 100\u00a0km Höhe in die dichte Luft ein und verglüht.";
      setze(infoText, text, "infoText");
    }
    function zeigeLauf() {
      bLauf.textContent = Z.laeuft ? "Pause" : "Start";
      bLauf.setAttribute("aria-pressed", Z.laeuft ? "true" : "false");
      bLauf.title = Z.laeuft ? "Zeit anhalten (Leertaste)" : "Zeit laufen lassen (Leertaste)";
      tempoKnoepfe.forEach(function (b, k) { b.setAttribute("aria-pressed", TEMPI[k].faktor === Z.tempo ? "true" : "false"); });
      bFest.setAttribute("aria-pressed", Z.fest ? "true" : "false");
      bMit.setAttribute("aria-pressed", Z.mit ? "true" : "false");
      bJetzt.hidden = !(B.satrec && !Z.echt);
      var kopf = B.satrec ? (Z.echt ? "Live · echte Bahndaten" : "Vorhersage · echte Bahndaten") :
        "Probekörper · gerechnete Bahn";
      setze(hudKopf, kopf, "kopf");
      hud.classList.toggle("sat-hud-live", !!B.satrec && Z.echt);
    }
    function setzeTempo(f) {
      Z.tempo = f;
      if (f !== 1) Z.echt = false;          // Zeitraffer läuft der echten Uhr davon
      zeigeLauf();
    }

    /* ----- Woher die Bahn kommt ----- */
    function zeigeQuelle() {
      var text, knopf = "", warn = false, laedt = null, fehler = null, fragen = false;
      gruppen.forEach(function (g) {
        if (g.zustand === "laedt") laedt = g;
        if (g.zustand === "fehler" && g.an) fehler = g;
        /* abgewählte Listen zählen nur, solange noch gar nichts geladen ist */
        if (!abrufErlaubt && g.zustand === "fragen" && (g.an || !anzahlSats)) fragen = true;
      });
      if (fragen) {
        text = (wunsch ? "Für „" + wunsch.name + "“" : "Für echte Satelliten") + " holt dein Browser aktuelle Bahndaten bei CelesTrak in den USA. Dabei erfährt dieser Server deine IP-Adresse. Ohne deinen Klick passiert das nicht.";
        knopf = wunsch ? "Laden und „" + wunsch.name + "“ zeigen" : "Echte Satelliten laden";
      } else if (auswahl) {
        var alter = (Date.now() - B.epoche) / 86400000;
        var veraltet = auswahl.gruppen.every(function (g) { return g.zustand === "alt"; });
        if (veraltet && !abrufErlaubt) {
          text = "Es gelten die gespeicherten Bahndaten vom " + tagUhr(B.epoche) +
            ". Neue holt dein Browser erst nach deinem Klick bei CelesTrak in den USA, dabei erfährt dieser Server deine IP-Adresse.";
          knopf = "Neue Bahndaten laden";
        } else if (veraltet) {
          text = "Der Abruf neuer Bahndaten hat nicht geklappt. Es gelten die gespeicherten vom " + tagUhr(B.epoche) +
            " (" + (alter < 1.5 ? Math.max(1, Math.round(alter * 24)) + " Stunden" : zahl(alter, 0) + " Tage") + " alt)." +
            (alter > 2 ? " Die Position kann um einige Kilometer abweichen." : "") +
            (auswahl.gruppen[0].grund ? " " + auswahl.gruppen[0].grund : "");
          knopf = "Noch einmal versuchen"; warn = true;
        } else {
          text = "Echter Satellit. Bahndaten von CelesTrak, gemessen am " + tagUhr(B.epoche) + ". Die Position rechnet dein Browser daraus selbst.";
        }
      } else if (!liveErlaubt) {
        text = "Der Probekörper ist ausgedacht. Echte Satelliten sind hier abgeschaltet.";
      } else if (!anzahlSats && fehler) {
        text = "Keine Live-Daten: " + fehler.grund + " Bis dahin gibt es nur den Probekörper.";
        knopf = "Noch einmal versuchen"; warn = true;
      } else if (!anzahlSats && laedt) {
        text = "Hole die Bahndaten echter Satelliten von CelesTrak …";
      } else {
        text = "Der Probekörper ist ausgedacht, seine Bahn folgt allein aus deinen drei Reglern." +
          (anzahlSats ? " Für einen echten Satelliten klick einen Punkt an oder such einen Namen." : "");
      }
      if (anzahlSats && laedt) text += " Hole gerade die Liste „" + laedt.name + "“ …";
      else if (anzahlSats && fehler && !warn) {
        text += " Die Liste „" + fehler.name + "“ ließ sich nicht laden: " + fehler.grund;
        knopf = "Noch einmal versuchen"; warn = true;
      }
      setze(quelleText, text, "quelle");
      bQuelle.hidden = !knopf;
      if (knopf) bQuelle.textContent = knopf;
      quelle.classList.toggle("sat-quelle-live", !!auswahl && !warn);
      quelle.classList.toggle("sat-quelle-warn", warn);
      quelle.classList.toggle("sat-quelle-frage", fragen && !!wunsch);
    }
    function zeigeGruppen() {
      gruppen.forEach(function (g, k) {
        var b = gruppenKnoepfe[k];
        b.setAttribute("aria-pressed", g.an ? "true" : "false");
        /* vorgemerkt, aber noch nicht geladen: gestrichelt statt ausgefüllt */
        b.classList.toggle("sat-chip-wartet", g.an && !g.sats.length);
        b.lastChild.textContent = g.zustand === "laedt" ? "…" : g.sats.length ? zahl(g.sats.length) : "";
      });
    }

    /* ----- Zwischenspeicher: kleine Listen im localStorage, große in der
       IndexedDB (der localStorage fasst nur etwa 5 MB) ----- */
    var dbWarten = null, db;
    function dbAuf(fertig) {
      if (db !== undefined) { fertig(db); return; }
      if (dbWarten) { dbWarten.push(fertig); return; }
      dbWarten = [fertig];
      function los(wert) { db = wert; var w = dbWarten; dbWarten = null; w.forEach(function (f) { f(db); }); }
      try {
        var a = window.indexedDB.open("sat-daten", 1);
        a.onupgradeneeded = function () { a.result.createObjectStore("listen"); };
        a.onsuccess = function () { los(a.result); };
        a.onerror = function () { los(null); };
      } catch (f) { los(null); }
    }
    function lagerLies(id, fertig) {          // fertig(Text der Liste oder null)
      var klein = speicherLies("sat-gp-" + id);
      if (typeof klein === "string") { fertig(klein); return; }
      dbAuf(function (d) {
        if (!d) { fertig(null); return; }
        try {
          var a = d.transaction("listen").objectStore("listen").get(id);
          a.onsuccess = function () { fertig(typeof a.result === "string" ? a.result : null); };
          a.onerror = function () { fertig(null); };
        } catch (f) { fertig(null); }
      });
    }
    function lagerSchreib(id, text) {
      if (text.length < 300000) { speicherSchreib("sat-gp-" + id, text); return; }
      dbAuf(function (d) {
        if (!d) return;
        try { d.transaction("listen", "readwrite").objectStore("listen").put(text, id); } catch (f) { /* dann ohne */ }
      });
    }
    function merkeZeit(g, ms) {
      g.geholt = ms; zeiten[g.id] = ms;
      speicherSchreib("sat-geholt", zeiten);
    }

    /* ----- Listen laden ----- */
    function bahnVon(sat) {                   // Bahn erst rechnen, wenn sie gebraucht wird
      if (!sat.bahn && !sat.kaputt) {
        sat.bahn = bahnAusOmm(sat.o);
        if (!sat.bahn) sat.kaputt = true;
      }
      return sat.bahn;
    }
    /* Text einer Liste übernehmen. Liefert true, wenn sie brauchbar ist. */
    function nimmListe(g, text, geholt) {
      var liste = leseCsv(text), sats = [], heute = Date.now(), k;
      if (!liste) return false;
      for (k = 0; k < liste.length; k++) {
        var o = liste[k], nr = +o.NORAD_CAT_ID, ep = epocheMs(o.EPOCH);
        if (!(Math.abs(heute - ep) < TLE_HALTBAR)) continue;        // zu alt, taugt nicht mehr
        var sat = nachNr[nr];
        if (!sat) {
          sat = nachNr[nr] = { nr: nr, name: o.OBJECT_NAME, kenn: o.OBJECT_ID, o: o, ep: ep, bahn: null, gruppen: [], marke: 0 };
          anzahlSats++;
        } else if (ep > sat.ep) { sat.o = o; sat.ep = ep; sat.bahn = null; sat.kaputt = false; }
        if (sat.gruppen.indexOf(g) < 0) sat.gruppen.push(g);
        if (g.id === "visual") sat.hell = true;                     // in der Liste der hellsten: mit bloßem Auge zu sehen
        sats.push(sat);
      }
      if (!sats.length) return false;
      g.sats = sats; g.geholt = geholt;
      if (auswahl) {
        if (!auswahl.bahn && bahnVon(auswahl)) { B = auswahl.bahn; spur.B = null; Z.ueberflug = undefined; }
        B.auge = !!auswahl.hell;
      }
      return true;
    }
    function ladeGruppe(g, erzwingen, danach) {
      if (g.zustand === "laedt") return;
      function ende(zustand, grund) {
        g.zustand = zustand; g.grund = grund || "";
        baueWolke();
        nachLaden();
        zeigeGruppen();
        if (auswahl) zeigeAuswahl();
        zeigeQuelle();
        trefferNeu();
        if (danach) danach();
      }
      if (!liveErlaubt) { ende("aus"); return; }
      g.zustand = "laedt";
      zeigeGruppen();
      zeigeQuelle();
      lagerLies(g.id, function (text) {
        var ausLager = !!text && nimmListe(g, text, +zeiten[g.id] || 0);
        if (ausLager && !erzwingen && Math.abs(Date.now() - g.geholt) < TLE_FRISCH) { ende("an"); return; }
        if (!abrufErlaubt) { ende(ausLager ? "alt" : "fragen"); return; }
        if (!window.fetch) { ende(ausLager ? "alt" : "fehler", "Dein Browser kann den Abruf nicht."); return; }
        var pause = +speicherLies("sat-pause") || 0;
        if (Date.now() < pause) {               // nach einem Fehlschlag nicht gleich wieder fragen
          var p = new Date(pause);
          ende(ausLager ? "alt" : "fehler", "CelesTrak war eben nicht erreichbar. Der nächste Versuch geht ab " +
            zwei(p.getHours()) + ":" + zwei(p.getMinutes()) + "\u00a0Uhr.");
          return;
        }
        var abbruch = window.AbortController ? new AbortController() : null;
        var wecker = setTimeout(function () { if (abbruch) abbruch.abort(); }, g.gross ? 40000 : 12000);
        window.fetch(GP_ADRESSE + g.id, { signal: abbruch ? abbruch.signal : undefined, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" })
          .then(function (antwort) {
            if (!antwort.ok) { var f = new Error("absage"); f.status = antwort.status; throw f; }
            return antwort.text();
          })
          .then(function (neu) {
            clearTimeout(wecker);
            if (!nimmListe(g, neu, Date.now())) throw new Error("unlesbar");
            lagerSchreib(g.id, neu);
            merkeZeit(g, Date.now());
            ende("an");
          })
          .catch(function (f) {
            clearTimeout(wecker);
            var status = f && f.status, unlesbar = f && f.message === "unlesbar";
            if (status === 403 && ausLager) {
              /* „seit deinem letzten Abruf nichts Neues“: die gespeicherten Daten sind die aktuellen */
              merkeZeit(g, Date.now());
              ende("an");
              return;
            }
            speicherSchreib("sat-pause", Date.now() + (status === 500 || status === 503 ? PAUSE_SERVER : status || unlesbar ? PAUSE_ABSAGE : PAUSE_NETZ));
            ende(ausLager ? "alt" : "fehler", unlesbar ? "CelesTrak hat keine brauchbaren Bahndaten geliefert." :
              status === 403 ? "CelesTrak gibt die Bahndaten gerade nicht heraus, vermutlich wurden sie aus deinem Netz eben schon abgerufen." :
              status ? "CelesTrak hat den Abruf abgelehnt (Antwort " + status + ")." :
              "CelesTrak ist gerade nicht erreichbar.");
          });
      });
    }
    /* Beim ersten Mal von selbst den Satelliten aus der Adresse wählen (sonst
       die ISS), außer du hast schon selbst etwas gewählt oder verstellt */
    function nachLaden() {
      if (wunsch && wunsch.nr && nachNr[wunsch.nr]) {
        var nr = wunsch.nr;
        wunsch = null; startErledigt = true;
        waehleSat(nachNr[nr], true);
        return;
      }
      if (startErledigt || angefasst || startProbe || !nachNr[startNr]) return;
      startErledigt = true;
      waehleSat(nachNr[startNr], false, zeitVorgabe);
      blickAufSat(true);                      // gleich beim Öffnen auf den Satelliten schauen, ohne Kameraflug
    }
    /* Etwas wurde angetippt, dessen Bahndaten fehlen: die Rückfrage nennt es
       beim Namen und rückt ins Bild. Abgerufen wird erst mit dem Knopf dort. */
    function frageNach(w) {
      wunsch = w;
      zeigeGruppen();
      zeigeQuelle();
      quelle.classList.remove("sat-quelle-blinkt");
      void quelle.offsetWidth;                // damit die Hervorhebung jedes Mal neu läuft
      quelle.classList.add("sat-quelle-blinkt");
      quelle.scrollIntoView({ block: "nearest" });
      bQuelle.focus({ preventScroll: true });
    }
    function schalteGruppe(g) {
      if (g.an && !abrufErlaubt && g.zustand === "fragen" && !(wunsch && wunsch.g === g)) {
        frageNach({ name: g.name, g: g });    // vorgemerkt, aber leer: erst fragen, beim zweiten Tippen abwählen
        return;
      }
      g.an = !g.an;
      if (wunsch && wunsch.g === g) { wunsch = null; zeigeQuelle(); }
      if (g.an && !abrufErlaubt && g.zustand === "fragen") { frageNach({ name: g.name, g: g }); return; }
      if (g.an && !abrufErlaubt && g.zustand === "aus" && liveErlaubt) {
        ladeGruppe(g, false, function () {    // erst im Zwischenspeicher nachsehen
          if (g.an && g.zustand === "fragen") frageNach({ name: g.name, g: g });
        });
        return;
      }
      if (g.an && (g.zustand === "aus" || g.zustand === "fehler" || g.zustand === "alt" || g.zustand === "fragen")) { ladeGruppe(g, false); return; }
      baueWolke();
      zeigeGruppen();
      trefferNeu();
    }

    /* ----- Punktwolke: alle Satelliten der eingeblendeten Listen ----- */
    function baueWolke() {
      var marke = ++wolke.marke, sats = [];
      gruppen.forEach(function (g) {
        if (!g.an) return;
        for (var k = 0; k < g.sats.length; k++) {
          var s = g.sats[k];
          if (s.marke !== marke) { s.marke = marke; if (bahnVon(s)) sats.push(s); }
        }
      });
      var n = sats.length;
      if (wolke.hell.length < n) {
        wolke.r = new Float32Array(3 * n); wolke.v = new Float32Array(3 * n); wolke.pos = new Float32Array(3 * n);
        wolke.t = new Float64Array(n); wolke.hell = new Float32Array(n); wolke.art = new Float32Array(n);
      }
      var je = [0, 0, 0, 0, 0];
      sats.forEach(function (s, k) { je[wolke.art[k] = artVon(s)]++; });
      artZeilen.forEach(function (z, k) { z.hidden = !je[k]; z.lastChild.textContent = zahl(je[k]); });
      wolke.sats = sats; wolke.n = n; wolke.zeiger = 0; wolke.alle = true;
      if (drei) drei.wolkeNeu();
    }
    /* Je Bild nur einen Teil neu mit SGP4 rechnen, den Rest geradeaus
       weiterschieben. Das reicht für eine Zehntelsekunde locker und hält
       auch 17 000 Satelliten flüssig. */
    var wolkeR = [0, 0, 0];
    function rechneWolke(ms) {
      var n = wolke.n, k, j, R_KM = R_ERDE / 1000;
      if (!n) return;
      if (ms === wolke.ms && !wolke.alle) return;                  // die Zeit steht
      var alle = wolke.alle || Math.abs(ms - wolke.ms) > 200000;
      var zahlNeu = alle ? n : Math.min(n, Math.max(400, Math.ceil(n / 6)));
      for (j = 0; j < zahlNeu; j++) {
        k = (wolke.zeiger + j) % n;
        var b = wolke.sats[k].bahn, pv = SGP.sgp4(b.satrec, (ms - b.epoche) / 60000);
        var p = pv && pv.position, w = pv && pv.velocity;
        wolke.t[k] = ms;
        if (!p || !w || !(p.x === p.x)) {        // abgestürzt oder Daten unbrauchbar: verstecken
          wolke.r[3 * k] = wolke.r[3 * k + 1] = wolke.r[3 * k + 2] = 0;
          wolke.v[3 * k] = wolke.v[3 * k + 1] = wolke.v[3 * k + 2] = 0;
          wolke.hell[k] = 0;
          continue;
        }
        wolkeR[0] = wolke.r[3 * k] = p.x / R_KM; wolkeR[1] = wolke.r[3 * k + 1] = p.y / R_KM; wolkeR[2] = wolke.r[3 * k + 2] = p.z / R_KM;
        wolke.v[3 * k] = w.x / R_KM; wolke.v[3 * k + 1] = w.y / R_KM; wolke.v[3 * k + 2] = w.z / R_KM;
        wolke.hell[k] = imSchatten(wolkeR, jetzt.sonne) ? 0.42 : 1;
      }
      wolke.zeiger = (wolke.zeiger + zahlNeu) % n;
      for (k = 0; k < n; k++) {
        var d = (ms - wolke.t[k]) / 1000;
        /* raumfeste Achsen (x, y, z) → three.js (x, z, −y) */
        wolke.pos[3 * k] = wolke.r[3 * k] + wolke.v[3 * k] * d;
        wolke.pos[3 * k + 1] = wolke.r[3 * k + 2] + wolke.v[3 * k + 2] * d;
        wolke.pos[3 * k + 2] = -(wolke.r[3 * k + 1] + wolke.v[3 * k + 1] * d);
      }
      wolke.ms = ms; wolke.alle = false;
    }

    /* ----- Suche ----- */
    var TREFFER_MAX = 60;
    function trefferNeu() {
      var q = suche.value.trim().toUpperCase(), gesamt = 0, k;
      treffer.textContent = "";
      if (q && !anzahlSats && liveErlaubt) {
        trefferMehr.textContent = "Die Suche braucht die Bahndaten echter Satelliten. Lade sie zuerst mit dem Knopf weiter oben.";
        return;
      }
      if (!q && wolke.n > 400) {
        trefferMehr.textContent = zahl(wolke.n) + " Objekte eingeblendet. Tippe einen Namen, zum Beispiel NOAA oder METEOSAT.";
        return;
      }
      for (k = 0; k < wolke.n; k++) {
        var s = wolke.sats[k], sn = schnell(s);
        if (q && s.name.indexOf(q) < 0 && String(s.nr) !== q && !(sn && sn.lang.toUpperCase().indexOf(q) >= 0)) continue;
        gesamt++;
        if (gesamt > TREFFER_MAX) continue;
        var b = el("button", "sat-treffer-knopf", s.name);
        b.type = "button";
        b._sat = s;
        if (s === auswahl) b.setAttribute("aria-current", "true");
        treffer.appendChild(b);
      }
      trefferMehr.textContent = gesamt > TREFFER_MAX ? "… und " + zahl(gesamt - TREFFER_MAX) + " weitere. Tippe einen Namen, um sie zu finden." :
        gesamt || !wolke.n ? "" : "Nichts gefunden.";
    }

    /* ----- Auswählen ----- */
    function waehleSat(sat, blick, zeitLassen) {
      var b = bahnVon(sat);
      if (!b) return;
      var warProbe = !auswahl;
      auswahl = sat; B = b;
      wunsch = null;
      B.auge = !!sat.hell;
      if (warProbe && !zeitLassen) {            // vom Probekörper zu einem echten Satelliten: zurück in die Gegenwart
        Z.echt = true; Z.ms = Date.now(); Z.tempo = 1; Z.laeuft = true;
      }
      Z.ueberflug = undefined;
      Z.dZiel = passAbstand();
      spur.B = null;
      zeigeAuswahl();
      zeigeLauf();
      zeigeQuelle();
      if (blick) blickAufSat();
    }
    function waehleNr(nr, name, liste) {
      angefasst = true;
      if (nachNr[nr]) { waehleSat(nachNr[nr], true); return; }
      var g = gruppen.filter(function (x) { return x.id === liste; })[0];
      if (liveErlaubt && g && !g.sats.length) {
        /* Noch nicht geladen: Wunsch merken, nachLaden() wählt ihn dann. Seine
           Liste muss dafür eingeblendet sein, auch wenn sie abgewählt war. */
        g.an = true;
        wunsch = { name: name, nr: nr };
        if (!abrufErlaubt && g.zustand === "fragen") frageNach(wunsch);
        else ladeGruppe(g, false, function () { if (wunsch && g.zustand === "fragen") frageNach(wunsch); });
        return;
      }
      altText.quelle = "";
      quelleText.textContent = (name || "Dieser Satellit") + " ist gerade nicht geladen, die Bahndaten fehlen.";
    }
    function setzeOrt(breite, laenge, id, name) {
      Z.ort = { id: id || "eigen", name: name || "Eigener Standort", breite: klemme(breite, -89.9, 89.9), laenge: ((laenge + 540) % 360) - 180 };
      ortEigen.hidden = Z.ort.id !== "eigen";
      if (Z.ort.id === "eigen") ortEigen.textContent = "Eigener Standort (" + ortText(Z.ort) + ")";
      ortWahl.value = Z.ort.id;
      Z.ueberflug = undefined;
      speicherSchreib("sat-ort", Z.ort);     // nur in deinem Browser, damit er beim nächsten Besuch stimmt
    }

    /* =================================================================
       6. BODENSPUR UND SICHTKREIS (für Karte und Globus gemeinsam)
       ================================================================= */
    var spur = {
      n: 0,
      breite: new Float32Array(SPUR_N), laenge: new Float32Array(SPUR_N),
      rel: new Float32Array(SPUR_N),              // Zeit in Umläufen, 0 = jetzt
      xyz: new Float32Array(SPUR_N * 3),          // erdfest, in three.js-Achsen
      t: new Float64Array(SPUR_N),                // Zeitpunkt je Stützpunkt
      B: null, k0: 0                              // wofür die Spur zuletzt gerechnet wurde
    };
    var kreis = {
      breite: new Float32Array(KREIS_N), laenge: new Float32Array(KREIS_N),
      xyz: new Float32Array(KREIS_N * 3)          // raumfest, in three.js-Achsen
    };
    var jetzt = {                                 // alles zum aktuellen Bild
      r: [0, 0, 0], v: [0, 0, 0], sonne: [0, 0, 0], theta: 0, u: 0,
      breite: 0, laenge: 0, lage: null, sonneLaenge: 0, sonneBreite: 0
    };
    var hilfR = [0, 0, 0];

    /* Höhe (km) eines Punktes r über dem Erdellipsoid, dazu die Breite, wie
       sie auf Karten steht (als ueberEllipsoid.breite). Wenige Schritte
       genügen, bei 400 km auf unter 0,01° und 0,1 km genau. */
    function ueberEllipsoid(r) {
      var rb = Math.sqrt(skalar(r, r)), rho = Math.sqrt(r[0] * r[0] + r[1] * r[1]);
      var phi = Math.atan2(r[2], rho * (1 - E2 / rb)), sp, Nk;
      for (var k = 0; k < 3; k++) {
        sp = Math.sin(phi); Nk = 1 / Math.sqrt(1 - E2 * sp * sp);
        phi = Math.atan2(r[2] + Nk * E2 * sp, rho);
      }
      sp = Math.sin(phi); Nk = 1 / Math.sqrt(1 - E2 * sp * sp);
      ueberEllipsoid.breite = phi / GRAD;
      return (Math.abs(phi) < 1.2 ? rho / Math.cos(phi) - Nk : r[2] / sp - Nk * (1 - E2)) * R_ERDE / 1000;
    }
    /* Tiefste und höchste Höhe eines echten Satelliten im laufenden Umlauf.
       Aus den Bahndaten allein (große Halbachse, Exzentrizität) käme nur
       ein Mittelwert über einer Kugel heraus, der zur Höhe „gerade“ nicht
       passt. Darum einen Umlauf abtasten. */
    var spanne = { B: null, ms: 0, tief: 0, hoch: 0 };
    function hoehenSpanne() {
      if (spanne.B === B && Math.abs(Z.ms - spanne.ms) < B.T * 250) return spanne;
      var tief = Infinity, hoch = -Infinity, n = 120;
      for (var k = 0; k < n; k++) {
        satOrt(B, Z.ms + (k / n - 0.5) * B.T * 1000, hilfR);
        if (satOrt.fehler) continue;
        var h = ueberEllipsoid(hilfR);
        if (h < tief) tief = h;
        if (h > hoch) hoch = h;
      }
      spanne.B = B; spanne.ms = Z.ms; spanne.tief = tief; spanne.hoch = hoch;
      return spanne;
    }

    function rechne() {
      var ms = Z.ms, k;
      jetzt.theta = sternzeit(ms);
      sonneRichtung(ms, jetzt.sonne);
      satOrt(B, ms, jetzt.r, jetzt.v);
      if (satOrt.fehler) { B.kaputt = true; return false; }
      jetzt.kmProS = satOrt.kmProS; jetzt.vorbei = satOrt.vorbei;
      var rb = Math.sqrt(skalar(jetzt.r, jetzt.r));          // Abstand vom Erdmittelpunkt in Erdradien
      jetzt.breite = Math.asin(jetzt.r[2] / rb) / GRAD;
      jetzt.laenge = ((Math.atan2(jetzt.r[1], jetzt.r[0]) - jetzt.theta) / GRAD + 720 + 180) % 360 - 180;
      jetzt.hoeheKm = (rb - 1) * R_ERDE / 1000;
      if (B.satrec) {                    // echte Bahn: Breite und Höhe über dem Ellipsoid (so stehen sie auch auf Karten)
        jetzt.hoeheKm = ueberEllipsoid(jetzt.r);
        jetzt.breite = ueberEllipsoid.breite;
      }
      jetzt.sonneBreite = Math.asin(jetzt.sonne[2]) / GRAD;
      jetzt.sonneLaenge = ((Math.atan2(jetzt.sonne[1], jetzt.sonne[0]) - jetzt.theta) / GRAD + 720 + 180) % 360 - 180;
      jetzt.lage = lage(B, Z.ort, ms, jetzt.sonne);

      /* Bodenspur auf einem festen Zeitraster, damit die Punkte nicht
         wandern. Ein „Umlauf“ der Spur ist höchstens SPUR_T_MAX lang (sonst
         wäre sie bei hohen Bahnen tagelang). Neu gerechnet wird nur, wenn
         das Raster weiterrückt oder die Bahn wechselt. */
      var spurT = umlaufend() ? Math.min(B.T, SPUR_T_MAX) : B.art === "absturz" ? Math.max(900, B.tEnde) : SPUR_T_MAX / 2;
      var dt = spurT / SPUR_JE_UMLAUF * 1000;                    // ms je Stützpunkt
      var k0 = Math.floor((ms - B.ms0) / dt) - SPUR_ZURUECK * SPUR_JE_UMLAUF;
      if (spur.B !== B || spur.k0 !== k0) {
        spur.B = B; spur.k0 = k0;
        spur.n = (SPUR_ZURUECK + SPUR_VOR) * SPUR_JE_UMLAUF + 2;
        for (k = 0; k < spur.n; k++) {
          var t = B.ms0 + (k0 + k) * dt;
          if (B.probe && t < B.ms0) t = B.ms0;                   // der Probekörper hat vor dem Start keinen Weg
          satOrt(B, t, hilfR);
          var th = sternzeit(t);
          var lon = Math.atan2(hilfR[1], hilfR[0]) - th, lat = Math.asin(hilfR[2] / Math.sqrt(skalar(hilfR, hilfR)));
          spur.t[k] = t;
          spur.breite[k] = lat / GRAD;
          spur.laenge[k] = ((lon / GRAD) % 360 + 540) % 360 - 180;
          var cb = Math.cos(lat);
          spur.xyz[3 * k] = cb * Math.cos(lon);
          spur.xyz[3 * k + 1] = Math.sin(lat);
          spur.xyz[3 * k + 2] = -cb * Math.sin(lon);
        }
      }
      for (k = 0; k < spur.n; k++) spur.rel[k] = (spur.t[k] - ms) / (spurT * 1000);

      /* Sichtkreis: alle Punkte im Winkelabstand λ₀ vom Punkt unter dem Satelliten */
      var sx = jetzt.r[0] / rb, sy = jetzt.r[1] / rb, sz = jetzt.r[2] / rb;
      /* zwei Richtungen senkrecht dazu: Flugrichtung und Bahnnormale */
      var vx = jetzt.v[0], vy = jetzt.v[1], vz = jetzt.v[2];
      /* bei echten Bahnen steht die Flugrichtung nicht ganz senkrecht auf dem Ort: geradeziehen */
      var schief = vx * sx + vy * sy + vz * sz;
      vx -= schief * sx; vy -= schief * sy; vz -= schief * sz;
      var vb = Math.sqrt(vx * vx + vy * vy + vz * vz);
      vx /= vb; vy /= vb; vz /= vb;
      var nx = sy * vz - sz * vy, ny = sz * vx - sx * vz, nz = sx * vy - sy * vx;
      var c0 = 1 / rb, s0 = Math.sqrt(1 - c0 * c0);          // cos λ₀ = R/r
      for (k = 0; k < KREIS_N; k++) {
        var w = PI2 * k / (KREIS_N - 1), cw = Math.cos(w) * s0, sw = Math.sin(w) * s0;
        var x = sx * c0 + vx * cw + nx * sw, y = sy * c0 + vy * cw + ny * sw, zz = sz * c0 + vz * cw + nz * sw;
        kreis.breite[k] = Math.asin(klemme(zz, -1, 1)) / GRAD;
        kreis.laenge[k] = ((Math.atan2(y, x) - jetzt.theta) / GRAD % 360 + 540) % 360 - 180;
        kreis.xyz[3 * k] = x; kreis.xyz[3 * k + 1] = zz; kreis.xyz[3 * k + 2] = -y;
      }
      return true;
    }

    /* =================================================================
       7. KARTE (Canvas 2D)
       ================================================================= */
    var kctx = karte.getContext("2d");
    var kartenBild = new Image(), kartenGrund = null, kW = 0, kH = 0, kDpr = 1;
    var F = {
      spur: cssFarbe("kupfer"), kreis: cssFarbe("labor"), text: cssFarbe("text"),
      schwach: cssFarbe("text-schwach"), sichtbar: cssFarbe("sichtbar"), sonne: cssFarbe("sonne-2"),
      himmel: cssFarbe("himmel-all"), tief: cssFarbe("tief"),
      tag: cssFarbe("tag-zenit"), arten: ARTEN.map(function (a) { return cssFarbe(a.farbe); })
    };
    function baueKartenGrund() {
      kDpr = Math.min(window.devicePixelRatio || 1, 2);
      var b = Math.max(1, Math.round(kartenHuelle.clientWidth * kDpr));
      kW = b; kH = Math.round(b / 2);
      karte.width = kW; karte.height = kH;
      kartenGrund = document.createElement("canvas");
      kartenGrund.width = kW; kartenGrund.height = kH;
      var c = kartenGrund.getContext("2d");
      c.fillStyle = F.tief; c.fillRect(0, 0, kW, kH);
      if (kartenBild.complete && kartenBild.naturalWidth) {
        c.drawImage(kartenBild, 0, 0, kW, kH);
        c.fillStyle = "rgba(6, 10, 24, 0.28)";           // etwas abdunkeln, damit die Linien herausstechen
        c.fillRect(0, 0, kW, kH);
      }
      /* Gradnetz alle 30° */
      c.strokeStyle = "rgba(232, 236, 246, 0.09)"; c.lineWidth = 1;
      c.beginPath();
      for (var g = 30; g < 360; g += 30) { c.moveTo(Math.round(g / 360 * kW) + 0.5, 0); c.lineTo(Math.round(g / 360 * kW) + 0.5, kH); }
      for (g = 30; g < 180; g += 30) { c.moveTo(0, Math.round(g / 180 * kH) + 0.5); c.lineTo(kW, Math.round(g / 180 * kH) + 0.5); }
      c.stroke();
    }
    kartenBild.onload = baueKartenGrund;
    if (window.UNIVERSUM_ERDBILD) kartenBild.src = window.UNIVERSUM_ERDBILD;
    function kx(laenge) { return (laenge + 180) / 360 * kW; }
    function ky(breite) { return (90 - breite) / 180 * kH; }

    /* Linienzug auf der Karte, bricht am Kartenrand (±180°) ab */
    function kartenLinie(laengen, breiten, von, bis) {
      kctx.beginPath();
      var offen = false;
      for (var k = von; k < bis; k++) {
        if (offen && Math.abs(laengen[k] - laengen[k - 1]) > 180) offen = false;
        if (offen) kctx.lineTo(kx(laengen[k]), ky(breiten[k]));
        else { kctx.moveTo(kx(laengen[k]), ky(breiten[k])); offen = true; }
      }
      kctx.stroke();
    }
    function zeichneKarte() {
      if (!kartenGrund || !kW) return;
      var c = kctx, p = kDpr, k;
      c.setLineDash([]);
      c.globalAlpha = 1;
      c.drawImage(kartenGrund, 0, 0);

      /* Nachtseite: Grenze tan φ = −cos(λ − λ_Sonne) / tan δ */
      var dek = jetzt.sonneBreite * GRAD;
      if (Math.abs(dek) < 0.002) dek = dek < 0 ? -0.002 : 0.002;
      c.beginPath();
      for (var x = 0; x <= kW; x += 3) {
        var lon = x / kW * 360 - 180;
        var lat = Math.atan(-Math.cos((lon - jetzt.sonneLaenge) * GRAD) / Math.tan(dek)) / GRAD;
        if (x === 0) c.moveTo(0, ky(lat)); else c.lineTo(x, ky(lat));
      }
      var rand = dek > 0 ? kH : 0;                    // Nacht liegt zum dunklen Pol hin
      c.lineTo(kW, rand); c.lineTo(0, rand); c.closePath();
      c.fillStyle = "rgba(2, 4, 12, 0.58)";
      c.fill();

      /* Sonne im Zenit */
      c.fillStyle = F.sonne;
      c.beginPath(); c.arc(kx(jetzt.sonneLaenge), ky(jetzt.sonneBreite), 4.5 * p, 0, PI2); c.fill();
      c.globalAlpha = 0.35;
      c.beginPath(); c.arc(kx(jetzt.sonneLaenge), ky(jetzt.sonneBreite), 8 * p, 0, PI2); c.fill();
      c.globalAlpha = 1;

      /* Breitengrenzen der Bahn */
      var iEff = B.iGrad > 90 ? 180 - B.iGrad : B.iGrad;
      if (iEff > 0.5 && iEff < 89.5) {
        c.strokeStyle = "rgba(232, 236, 246, 0.3)"; c.lineWidth = p; c.setLineDash([2 * p, 5 * p]);
        c.beginPath();
        c.moveTo(0, ky(iEff)); c.lineTo(kW, ky(iEff));
        c.moveTo(0, ky(-iEff)); c.lineTo(kW, ky(-iEff));
        c.stroke(); c.setLineDash([]);
      }

      /* Bodenspur: Vergangenheit verblasst, Zukunft gestrichelt */
      c.strokeStyle = F.spur; c.lineJoin = "round"; c.lineCap = "round";
      var stueck = 15, jetztK = 0;
      while (jetztK < spur.n && spur.rel[jetztK] < 0) jetztK++;
      c.lineWidth = 2 * p;
      for (k = 0; k < jetztK; k += stueck) {
        var alter = -spur.rel[Math.min(jetztK - 1, k + stueck)];
        c.globalAlpha = Math.pow(klemme(1 - alter / SPUR_ZURUECK, 0, 1), 1.4) * 0.95 + 0.05;
        kartenLinie(spur.laenge, spur.breite, Math.max(1, k) - 1, Math.min(jetztK, k + stueck + 1));
      }
      c.globalAlpha = 0.55; c.lineWidth = 1.5 * p; c.setLineDash([4 * p, 5 * p]);
      kartenLinie(spur.laenge, spur.breite, Math.max(0, jetztK - 1), spur.n);
      c.setLineDash([]); c.globalAlpha = 1;

      /* Sichtkreis */
      c.strokeStyle = F.kreis; c.lineWidth = 1.5 * p; c.globalAlpha = 0.9;
      kartenLinie(kreis.laenge, kreis.breite, 0, KREIS_N);
      c.globalAlpha = 1;

      /* alle eingeblendeten Satelliten als Punkte (wolke.pos: raumfest, in three.js-Achsen) */
      if (wolke.n) {
        var g = (wolke.n > 3000 ? 1.4 : wolke.n > 400 ? 2 : 2.6) * p, P = wolke.pos;
        c.globalAlpha = wolke.n > 3000 ? 0.5 : 0.85;
        var artAlt = -1;
        for (k = 0; k < wolke.n; k++) {
          var px = P[3 * k], py = P[3 * k + 1], pz = P[3 * k + 2], pr = Math.sqrt(px * px + py * py + pz * pz);
          if (!(pr > 0.5)) continue;                        // versteckt
          var plo = ((Math.atan2(-pz, px) - jetzt.theta) / GRAD % 360 + 540) % 360 - 180;
          if (wolke.art[k] !== artAlt) { artAlt = wolke.art[k]; c.fillStyle = F.arten[artAlt]; }
          c.fillRect(kx(plo) - g / 2, ky(Math.asin(py / pr) / GRAD) - g / 2, g, g);
        }
        c.globalAlpha = 1;
      }

      /* Standort */
      var ox = kx(Z.ort.laenge), oy = ky(Z.ort.breite), sicht = jetzt.lage.sichtbar;
      c.strokeStyle = sicht ? F.sichtbar : F.text; c.lineWidth = 1.5 * p;
      c.beginPath(); c.arc(ox, oy, 5 * p, 0, PI2); c.stroke();
      c.fillStyle = sicht ? F.sichtbar : F.text;
      c.beginPath(); c.arc(ox, oy, 1.6 * p, 0, PI2); c.fill();

      /* Satellit */
      var sx = kx(jetzt.laenge), sy = ky(jetzt.breite);
      c.fillStyle = F.himmel;
      c.beginPath(); c.arc(sx, sy, 6 * p, 0, PI2); c.fill();
      c.fillStyle = jetzt.lage.imLicht ? F.text : F.schwach;
      c.beginPath(); c.arc(sx, sy, 4 * p, 0, PI2); c.fill();
      c.font = "500 " + Math.round(11 * p) + "px ui-monospace, Consolas, monospace";
      c.textBaseline = "middle";
      var name = schildName(), breiteText = c.measureText(name).width;
      var tx = sx + 9 * p + breiteText > kW ? sx - 9 * p - breiteText : sx + 9 * p;
      c.fillStyle = "rgba(3, 4, 10, 0.7)";
      c.fillRect(tx - 2 * p, sy - 7 * p, breiteText + 4 * p, 14 * p);
      c.fillStyle = F.text;
      c.fillText(name, tx, sy);
    }
    /* Klick auf die Karte setzt den Standort. Nur ohne 3D-Ansicht wählt er
       auch Satelliten (sonst träfe man bei vielen Punkten nie mehr den Boden). */
    karte.addEventListener("click", function (ev) {
      var r = karte.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      if (!drei && wolke.n && wolke.n <= 2000) {
        var best = -1, bestD = 64, P = wolke.pos;
        for (var k = 0; k < wolke.n; k++) {
          var px = P[3 * k], py = P[3 * k + 1], pz = P[3 * k + 2], pr = Math.sqrt(px * px + py * py + pz * pz);
          if (!(pr > 0.5)) continue;
          var plo = ((Math.atan2(-pz, px) - jetzt.theta) / GRAD % 360 + 540) % 360 - 180;
          var dx = (plo + 180) / 360 * r.width - x, dy = (90 - Math.asin(py / pr) / GRAD) / 180 * r.height - y;
          if (dx * dx + dy * dy < bestD) { bestD = dx * dx + dy * dy; best = k; }
        }
        if (best >= 0) { angefasst = true; waehleSat(wolke.sats[best], false); return; }
      }
      setzeOrt(90 - y / r.height * 180, x / r.width * 360 - 180);
      blickAufOrt(false);
    });

    /* =================================================================
       8. GLOBUS (three.js)
       ================================================================= */
    var drei = null;
    var FOV = 40, TAN = Math.tan(FOV * PI / 360);
    var bBreite = 1, bHoehe = 1;
    /* Abstand der Kamera, bei dem Erde und Bahn ins Bild passen */
    function passAbstand() {
      /* so weit reicht, was man von der Bahn sehen soll (in Erdradien) */
      var weite = umlaufend() ? Math.min(12, B.ra / R_ERDE) : B.art === "absturz" ? B.r0 / R_ERDE : 8;
      var rSicht = Math.max(1.16, weite * 1.1);
      var seitlich = Math.min(1, bBreite / bHoehe);
      return klemme(rSicht / (TAN * seitlich), 2.2, 60);
    }

    function bauDrei() {
      if (!THREE || !U) return null;
      var huelle = buehne.querySelector(".uni-leinwand");
      var renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch (e) { return null; }
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      huelle.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");
      var leinwand = renderer.domElement;

      var szene = new THREE.Scene();
      szene.background = U.farbe("himmel-all");
      var kamera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 4000);
      var sonnenLicht = new THREE.DirectionalLight(0xffffff, 3);
      szene.add(sonnenLicht, new THREE.AmbientLight(0x8fa4c8, 0.5));
      var S3 = new THREE.Vector3(1, 0, 0);              // Richtung zur Sonne in three.js-Achsen
      var aufloesung = new THREE.Vector2(1, 1);

      /* Raumfest (x, y, z) → three.js (x, z, −y): y zeigt dort nach Norden */
      function nach3(a, ziel) { return ziel.set(a[0], a[2], -a[1]); }

      /* ----- Sterne ----- */
      (function () {
        var n = 2200, w = U.punkteWolke(n, { fest: true }), r = U.zufall(77);
        var farben = ["stern-m", "stern-k", "stern-g", "stern-f", "stern-a", "stern-a"].map(function (f) { return U.farbe(f); });
        for (var k = 0; k < n; k++) {
          var zz = 2 * r() - 1, w1 = PI2 * r(), rr = Math.sqrt(1 - zz * zz);
          w.userData.setze(1500 * rr * Math.cos(w1), 1500 * zz, 1500 * rr * Math.sin(w1),
            farben[Math.floor(r() * farben.length)].lerp(new THREE.Color(1, 1, 1), 0.5),
            0.9 + Math.pow(r(), 6) * 2.4, r());
        }
        w.userData.fertig();
        w.material.uniforms.uDpr.value = dpr;
        w.material.uniforms.uAlpha.value = 0.8;
        szene.add(w);
      })();

      /* ----- Sonne als ferner Leuchtfleck ----- */
      var sonnenFleck = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
        U.blickMaterial({ farbe: U.farbe("sonne-1"), farbe2: U.farbe("sonne-2"), potenz: 3.2, staerke: 2.6 }));
      sonnenFleck.scale.setScalar(260);
      szene.add(sonnenFleck);

      /* ----- Erde: Tag und Nacht aus der Sonnenrichtung ----- */
      var erdGruppe = new THREE.Group();
      szene.add(erdGruppe);
      var bild = new THREE.TextureLoader().load(window.UNIVERSUM_ERDBILD || "");
      bild.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      var erdMat = new THREE.ShaderMaterial({
        uniforms: { uBild: { value: bild }, uSonne: { value: S3 }, uAtmo: { value: U.farbe("atmo") } },
        vertexShader: [
          "varying vec2 vUv; varying vec3 vN; varying vec3 vP;",
          "void main() {",
          "  vUv = uv;",
          "  vN = normalize(mat3(modelMatrix) * normal);",
          "  vec4 welt = modelMatrix * vec4(position, 1.0);",
          "  vP = welt.xyz;",
          "  gl_Position = projectionMatrix * viewMatrix * welt;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform sampler2D uBild; uniform vec3 uSonne; uniform vec3 uAtmo;",
          "varying vec2 vUv; varying vec3 vN; varying vec3 vP;",
          "void main() {",
          "  vec3 N = normalize(vN);",
          "  vec3 V = normalize(cameraPosition - vP);",
          "  vec3 tag = texture2D(uBild, vUv).rgb;",
          "  float c = dot(N, uSonne);",                               // Kosinus des Sonnenstands
          "  float hell = smoothstep(-0.10, 0.20, c);",                // weiche Dämmerung
          "  vec3 nacht = tag * vec3(0.13, 0.16, 0.27) + vec3(0.004, 0.007, 0.016);",
          "  vec3 f = mix(nacht, tag * (0.62 + 0.55 * clamp(c, 0.0, 1.0)), hell);",
          "  float rand = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);",
          "  f += uAtmo * rand * (0.10 + 0.55 * hell);",              // Lufthülle am Rand
          "  gl_FragColor = vec4(f, 1.0);",
          "}"
        ].join("\n")
      });
      erdGruppe.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 64), erdMat));

      /* Lufthülle als dünner Schein um die Kugel (Rückseite einer größeren Kugel) */
      var huelleMat = new THREE.ShaderMaterial({
        uniforms: { uSonne: { value: S3 }, uAtmo: { value: U.farbe("atmo") } },
        vertexShader: [
          "varying vec3 vN; varying vec3 vP;",
          "void main() {",
          "  vN = normalize(mat3(modelMatrix) * normal);",
          "  vec4 welt = modelMatrix * vec4(position, 1.0);",
          "  vP = welt.xyz;",
          "  gl_Position = projectionMatrix * viewMatrix * welt;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform vec3 uSonne; uniform vec3 uAtmo;",
          "varying vec3 vN; varying vec3 vP;",
          "void main() {",
          "  vec3 N = normalize(vN);",
          "  vec3 V = normalize(cameraPosition - vP);",
          "  float a = pow(clamp(-dot(N, V) / 0.32, 0.0, 1.0), 2.2);",
          "  float hell = smoothstep(-0.35, 0.35, dot(N, uSonne));",
          "  gl_FragColor = vec4(uAtmo, a * (0.08 + 0.6 * hell));",
          "}"
        ].join("\n"),
        side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
      });
      szene.add(new THREE.Mesh(new THREE.SphereGeometry(1.055, 96, 48), huelleMat));

      /* ----- Linien mit fester Breite in Pixeln -----
         WebGL zeichnet Linien nur 1 Pixel breit. Darum wird jeder Punkt
         doppelt angelegt und im Shader quer zur Linie auseinandergeschoben.
         opt.spur: Wert je Punkt = Zeit in Umläufen (Vergangenheit verblasst,
         Zukunft gestrichelt), sonst = Deckkraft.
         opt.boden: Linie liegt auf der Erdkugel und blendet zum Rand der
         Kugel hin aus (dort sähe man sie fast von der Seite, sie würde zu
         einem hellen Klecks). */
      function dickeLinie(maxN, opt) {
        var n2 = maxN * 2, k;
        var pos = new Float32Array(n2 * 3), vor = new Float32Array(n2 * 3), nach = new Float32Array(n2 * 3);
        var seite = new Float32Array(n2), wert = new Float32Array(n2);
        var index = new Uint16Array((maxN - 1) * 6);
        for (k = 0; k < maxN; k++) { seite[2 * k] = -1; seite[2 * k + 1] = 1; wert[2 * k] = wert[2 * k + 1] = 1; }
        for (k = 0; k < maxN - 1; k++) index.set([2 * k, 2 * k + 1, 2 * k + 2, 2 * k + 1, 2 * k + 3, 2 * k + 2], 6 * k);
        var geo = new THREE.BufferGeometry();
        geo.setIndex(new THREE.BufferAttribute(index, 1));
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        geo.setAttribute("aVor", new THREE.BufferAttribute(vor, 3));
        geo.setAttribute("aNach", new THREE.BufferAttribute(nach, 3));
        geo.setAttribute("aSeite", new THREE.BufferAttribute(seite, 1));
        geo.setAttribute("aWert", new THREE.BufferAttribute(wert, 1));
        var mat = new THREE.ShaderMaterial({
          uniforms: {
            uFarbe: { value: opt.farbe }, uBreite: { value: (opt.breite || 2) * dpr },
            uAufl: { value: aufloesung }, uAlpha: { value: opt.alpha === undefined ? 1 : opt.alpha }
          },
          defines: (function () { var d = {}; if (opt.spur) d.SPUR = ""; if (opt.boden) d.BODEN = ""; return d; })(),
          vertexShader: [
            "attribute vec3 aVor; attribute vec3 aNach; attribute float aSeite; attribute float aWert;",
            "uniform vec2 uAufl; uniform float uBreite;",
            "varying float vWert; varying float vSeite; varying float vRand;",
            "void main() {",
            "  mat4 m = projectionMatrix * modelViewMatrix;",
            "  vRand = 1.0;",
            "#ifdef BODEN",
            "  vec3 welt = (modelMatrix * vec4(position, 1.0)).xyz;",
            "  vRand = smoothstep(0.02, 0.16, dot(normalize(welt), normalize(cameraPosition - welt)));",
            "#endif",
            "  vec4 p = m * vec4(position, 1.0);",
            "  vec4 a = m * vec4(aVor, 1.0);",
            "  vec4 b = m * vec4(aNach, 1.0);",
            "  vec2 pp = p.xy / p.w;",                                 // Nachbarn hinter der Kamera (Mitfliegen) zählen nicht
            "  vec2 r = ((b.w > 0.01 ? b.xy / b.w : pp) - (a.w > 0.01 ? a.xy / a.w : pp)) * uAufl;",   // Richtung der Linie auf dem Bildschirm
            "  float l = length(r);",
            "  r = l > 1e-6 ? r / l : vec2(1.0, 0.0);",
            "  p.xy += vec2(-r.y, r.x) * aSeite * uBreite / uAufl * p.w;",
            "  gl_Position = p;",
            "  vWert = aWert; vSeite = aSeite;",
            "}"
          ].join("\n"),
          fragmentShader: [
            "uniform vec3 uFarbe; uniform float uAlpha;",
            "varying float vWert; varying float vSeite; varying float vRand;",
            "void main() {",
            "  float a = uAlpha * vRand * (1.0 - smoothstep(0.55, 1.0, abs(vSeite)));",
            "#ifdef SPUR",
            "  if (vWert <= 0.0) a *= pow(clamp(1.0 + vWert / " + SPUR_ZURUECK.toFixed(1) + ", 0.0, 1.0), 1.4);",
            "  else a *= 0.6 * step(0.5, fract(vWert * 45.0)) * clamp(1.15 - vWert, 0.0, 1.0);",
            "#else",
            "  a *= vWert;",
            "#endif",
            "  if (a < 0.004) discard;",
            "  gl_FragColor = vec4(uFarbe, a);",
            "}"
          ].join("\n"),
          transparent: true, depthWrite: false, side: THREE.DoubleSide
        });
        var linie = new THREE.Mesh(geo, mat);
        linie.frustumCulled = false;
        /* setze(p, n, radius, geschlossen, werte): p = n Punkte (x, y, z …),
           jeder wird auf die Länge radius gebracht (0 = lassen) */
        linie.userData.setze = function (p, n, radius, geschlossen, werte) {
          var j, c, q;
          for (j = 0; j < n; j++) {
            var f = 1;
            if (radius) f = radius / Math.sqrt(p[3 * j] * p[3 * j] + p[3 * j + 1] * p[3 * j + 1] + p[3 * j + 2] * p[3 * j + 2]);
            for (c = 0; c < 3; c++) pos[6 * j + c] = pos[6 * j + 3 + c] = p[3 * j + c] * f;
            if (werte) wert[2 * j] = wert[2 * j + 1] = werte[j];
          }
          for (j = 0; j < n; j++) {
            var jv = j > 0 ? j - 1 : (geschlossen ? n - 2 : 0);
            var jn = j < n - 1 ? j + 1 : (geschlossen ? 1 : n - 1);
            for (c = 0; c < 3; c++) {
              q = pos[6 * jv + c]; vor[6 * j + c] = vor[6 * j + 3 + c] = q;
              q = pos[6 * jn + c]; nach[6 * j + c] = nach[6 * j + 3 + c] = q;
            }
          }
          geo.attributes.position.needsUpdate = true;
          geo.attributes.aVor.needsUpdate = true;
          geo.attributes.aNach.needsUpdate = true;
          if (werte) geo.attributes.aWert.needsUpdate = true;
          geo.setDrawRange(0, Math.max(0, n - 1) * 6);
        };
        return linie;
      }

      /* Äquator (erdfest, blass) */
      var aequator = dickeLinie(129, { farbe: U.farbe("text"), breite: 1, alpha: 0.2, boden: true });
      (function () {
        var p = new Float32Array(129 * 3);
        for (var k = 0; k < 129; k++) { p[3 * k] = Math.cos(PI2 * k / 128); p[3 * k + 2] = Math.sin(PI2 * k / 128); }
        aequator.userData.setze(p, 129, 1.002, true);
      })();
      erdGruppe.add(aequator);

      /* Bodenspur (erdfest) */
      var spurLinie = dickeLinie(SPUR_N, { farbe: U.farbe("kupfer"), breite: 2.4, spur: true, boden: true });
      erdGruppe.add(spurLinie);

      /* Bahnring (raumfest): im Erdschatten blasser */
      var bahnLinie = dickeLinie(BAHN_N, { farbe: U.farbe("linie-bahn"), breite: 1.6, alpha: 0.85 });
      szene.add(bahnLinie);
      var bahnP = new Float32Array(BAHN_N * 3), bahnW = new Float32Array(BAHN_N);
      function zeichneBahnring() {
        var k, r = hilfR, dt = (Z.ms - B.ms0) / 1000, e = B.e, t, E0 = 0, M0 = 0, hMax = 0, d;
        if (B.art === "flucht") {
          /* bis 14 Erdradien hinaus: r = |a|·(e·cosh H − 1) */
          var ch = (14 / Math.abs(B.aR) + 1) / e;
          hMax = Math.log(ch + Math.sqrt(ch * ch - 1));
        } else if (B.art !== "absturz") {
          /* wo auf der Ellipse ist er gerade? Kepler-Gleichung E − e·sin E = M */
          M0 = (B.satrec ? B.satrec.mo : B.M0) + B.n * dt;
          M0 -= PI2 * Math.floor((M0 + PI) / PI2);
          E0 = e < 0.8 ? M0 + e * Math.sin(M0) : (M0 < 0 ? -PI : PI) * 0.999;
          for (k = 0; k < 30; k++) {
            d = (E0 - e * Math.sin(E0) - M0) / (1 - e * Math.cos(E0));
            E0 -= d;
            if (Math.abs(d) < 1e-12) break;
          }
        }
        for (k = 0; k < BAHN_N; k++) {
          var s = k / (BAHN_N - 1);
          if (B.art === "absturz") t = s * B.tEnde;                 // vom Start bis zum Verglühen
          else if (B.art === "flucht") {                             // vom Start bis weit hinaus
            var H = s * hMax;
            t = (e * (Math.exp(H) - Math.exp(-H)) / 2 - H) / B.n;
          } else {
            /* ein Umlauf um den jetzigen Punkt herum, die Naht liegt gegenüber.
               Gleichmäßig im Winkel E statt in der Zeit, damit die Linie auch
               am schnellen, erdnahen Ende glatt bleibt. */
            var E = E0 + (s - 0.5) * PI2;
            t = dt + (E - e * Math.sin(E) - M0) / B.n;
          }
          satOrt(B, B.ms0 + t * 1000, r);
          bahnP[3 * k] = r[0]; bahnP[3 * k + 1] = r[2]; bahnP[3 * k + 2] = -r[1];
          bahnW[k] = imSchatten(r, jetzt.sonne) ? 0.32 : 1;
        }
        bahnLinie.userData.setze(bahnP, BAHN_N, 0, false, bahnW);
      }

      /* Sichtkreis am Boden und Sichtkegel vom Satelliten dorthin */
      var kreisLinie = dickeLinie(KREIS_N, { farbe: U.farbe("labor"), breite: 1.6, alpha: 0.9, boden: true });
      szene.add(kreisLinie);
      var kegelPos = new Float32Array((KREIS_N + 1) * 3), kegelIndex = [];
      for (var kk = 1; kk < KREIS_N; kk++) kegelIndex.push(0, kk, kk + 1);
      var kegelGeo = new THREE.BufferGeometry();
      kegelGeo.setAttribute("position", new THREE.BufferAttribute(kegelPos, 3));
      kegelGeo.setIndex(kegelIndex);
      var kegel = new THREE.Mesh(kegelGeo, new THREE.MeshBasicMaterial({
        color: U.farbe("labor"), transparent: true, opacity: 0.1, side: THREE.DoubleSide,
        depthWrite: false, blending: THREE.AdditiveBlending
      }));
      kegel.frustumCulled = false;
      szene.add(kegel);

      /* Sichtlinie Standort → Satellit */
      var sichtLinie = dickeLinie(2, { farbe: U.farbe("sichtbar"), breite: 1.6, alpha: 1 });
      szene.add(sichtLinie);
      var sichtP = new Float32Array(6);
      var farbeSichtbar = U.farbe("sichtbar"), farbeBlass = U.farbe("text");

      /* ----- Raumstation, stark vergrößert -----
         Achsen der Gruppe: x = Flugrichtung, y = quer zur Bahn (dort liegt
         wie bei der echten ISS der lange Gitterträger), z = von der Erde weg */
      var station = new THREE.Group();
      (function () {
        var hell = new THREE.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.6, metalness: 0.1, emissive: 0x6c7280 });
        var blau = new THREE.MeshStandardMaterial({ color: 0x4f7fd0, roughness: 0.4, metalness: 0.3, emissive: 0x1c3566 });
        station.userData.mats = [hell, blau];
        function kasten(lx, ly, lz, x, y, z, mat) {
          var m = new THREE.Mesh(new THREE.BoxGeometry(lx, ly, lz), mat);
          m.position.set(x, y, z);
          station.add(m);
        }
        kasten(0.034, 1.0, 0.034, 0, 0, 0, hell);                            // Gitterträger
        [-0.455, -0.335, 0.335, 0.455].forEach(function (y) {               // acht Solarflügel
          kasten(0.34, 0.095, 0.007, 0.2, y, 0, blau);
          kasten(0.34, 0.095, 0.007, -0.2, y, 0, blau);
        });
        kasten(0.2, 0.06, 0.006, -0.125, 0.14, 0.01, hell);                 // Radiatoren
        kasten(0.2, 0.06, 0.006, -0.125, -0.14, 0.01, hell);
        var rohr = new THREE.CylinderGeometry(0.04, 0.04, 0.5, 18);
        rohr.rotateZ(PI / 2);
        var m1 = new THREE.Mesh(rohr, hell);                                 // Module in Flugrichtung
        m1.position.set(0.03, 0, -0.05);
        var quer = new THREE.CylinderGeometry(0.036, 0.036, 0.26, 18);
        var m2 = new THREE.Mesh(quer, hell);                                 // Labore quer dazu
        m2.position.set(0.2, 0, -0.05);
        station.add(m1, m2);
      })();
      /* Jeder andere echte Satellit: ein Kasten mit zwei Solarflügeln (wie er
         wirklich aussieht, verraten die Bahndaten nicht) */
      var satModell = new THREE.Group();
      (function () {
        var hell = station.userData.mats[0], blau = station.userData.mats[1];
        var rumpf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.2), hell);
        var links = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 0.008), blau);
        var rechts = links.clone();
        links.position.y = -0.25; rechts.position.y = 0.25;
        satModell.add(rumpf, links, rechts);
      })();
      /* Der Probekörper: eine schlichte Kugel */
      var kugelMat = new THREE.MeshStandardMaterial({ color: U.farbe("kupfer"), roughness: 0.55, metalness: 0.1, emissive: U.farbe("kupfer").multiplyScalar(0.35) });
      var kugel = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 16), kugelMat);
      station.userData.mats.push(kugelMat);
      var modelle = new THREE.Group();
      modelle.add(station, satModell, kugel);
      szene.add(modelle);

      /* ----- Punktwolke: alle eingeblendeten Satelliten -----
         Feste Größe in Pixeln, im Erdschatten dunkler (aHell). */
      var wolkeGeo = new THREE.BufferGeometry();
      var wolkeMat = new THREE.ShaderMaterial({
        uniforms: { uFarben: { value: ARTEN.map(function (a) { return U.farbe(a.farbe); }) }, uGroesse: { value: 5 * dpr } },
        vertexShader: [
          "attribute float aHell; attribute float aArt; uniform float uGroesse; uniform vec3 uFarben[5]; varying vec3 vFarbe;",
          "void main() {",
          "  vFarbe = uFarben[int(aArt + 0.5)] * aHell;",
          "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
          "  gl_PointSize = uGroesse;",
          "  if (aHell <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);",     // versteckt: aus dem Bild schieben
          "}"
        ].join("\n"),
        fragmentShader: [
          "varying vec3 vFarbe;",
          "void main() {",
          "  float d = length(gl_PointCoord - 0.5) * 2.0;",
          "  float a = 1.0 - smoothstep(0.55, 1.0, d);",
          "  if (a < 0.02) discard;",
          "  gl_FragColor = vec4(vFarbe, a);",
          "}"
        ].join("\n"),
        transparent: true, depthWrite: false
      });
      var wolkePunkte = new THREE.Points(wolkeGeo, wolkeMat);
      wolkePunkte.frustumCulled = false;
      szene.add(wolkePunkte);
      function wolkeNeu() {
        wolkeGeo.dispose();
        wolkeGeo.setAttribute("position", new THREE.BufferAttribute(wolke.pos, 3));
        wolkeGeo.setAttribute("aHell", new THREE.BufferAttribute(wolke.hell, 1));
        wolkeGeo.setAttribute("aArt", new THREE.BufferAttribute(wolke.art, 1));
        wolkeGeo.setDrawRange(0, wolke.n);
        wolkeMat.uniforms.uGroesse.value = (wolke.n > 3000 ? 2.8 : wolke.n > 400 ? 3.8 : 5.4) * dpr;
        schwebt = null;
      }
      /* Welcher Punkt der Wolke liegt am Zeiger? Alle Punkte auf den Bildschirm
         rechnen und den nächsten nehmen, der nicht hinter der Erde steckt. */
      var pickM = new THREE.Matrix4(), pickV = new THREE.Vector3();
      var schwebt = null, schwebOrt = null;     // Satellit unter dem Mauszeiger, letzte Mausposition
      function punktBei(ev, radius) {
        if (!wolke.n) return -1;
        var re = leinwand.getBoundingClientRect(), zx = ev.clientX - re.left, zy = ev.clientY - re.top;
        pickM.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse);
        var m = pickM.elements, P = wolke.pos, best = -1, bestD = radius * radius;
        for (var k = 0; k < wolke.n; k++) {
          if (!(wolke.hell[k] > 0)) continue;
          var x = P[3 * k], y = P[3 * k + 1], z = P[3 * k + 2];
          var w = m[3] * x + m[7] * y + m[11] * z + m[15];
          if (w <= 0) continue;
          var sx = ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * re.width - zx;
          if (sx > radius || sx < -radius) continue;
          var sy = (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5) * re.height - zy;
          var d = sx * sx + sy * sy;
          if (d < bestD && !verdeckt(pickV.set(x, y, z))) { bestD = d; best = k; }
        }
        return best;
      }

      /* ----- Schilder ----- */
      var schilder = new U.Beschriftungen(schilderEbene);
      var schildSat = schilder.neu("ISS", "sat-schild-sat");
      var schildSchwebt = schilder.neu("", "sat-schild-schwebt");
      var schildSchwebtText = schildSchwebt.el.querySelector(".uni-schild-text");
      var schildOrt = schilder.neu("Du", "sat-schild-ort");
      var schildSatText = schildSat.el.querySelector(".uni-schild-text");
      var satNameAlt = "";

      /* ----- Größe ----- */
      function groesse() {
        bBreite = Math.max(1, buehne.clientWidth); bHoehe = Math.max(1, buehne.clientHeight);
        renderer.setSize(bBreite, bHoehe);
        kamera.aspect = bBreite / bHoehe;
        kamera.updateProjectionMatrix();
        aufloesung.set(bBreite * dpr, bHoehe * dpr);
      }
      groesse();
      if (window.ResizeObserver) new ResizeObserver(function () { groesse(); Z.dZiel = passAbstand(); }).observe(buehne);
      else window.addEventListener("resize", groesse);

      /* ----- Bedienung: ziehen, zoomen, klicken ----- */
      var zeiger = {}, zeigerZahl = 0, zugStart = null, kniffAlt = 0;
      function strahlAufErde(ev) {      // Klickpunkt → Punkt auf der Erdkugel (oder null)
        var r = leinwand.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width * 2 - 1, y = 1 - (ev.clientY - r.top) / r.height * 2;
        var p = new THREE.Vector3(x, y, 0.5).unproject(kamera).sub(kamera.position).normalize();
        var b = kamera.position.dot(p), c = kamera.position.lengthSq() - 1, D = b * b - c;
        if (D < 0) return null;
        return kamera.position.clone().addScaledVector(p, -b - Math.sqrt(D));
      }
      leinwand.addEventListener("pointerdown", function (ev) {
        zeiger[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
        zeigerZahl = Object.keys(zeiger).length;
        if (leinwand.setPointerCapture) leinwand.setPointerCapture(ev.pointerId);
        zugStart = zeigerZahl === 1 ? { x: ev.clientX, y: ev.clientY, t: performance.now(), weg: 0 } : null;
        kniffAlt = 0;
        Z.flug = null;
      });
      leinwand.addEventListener("pointermove", function (ev) {
        var z = zeiger[ev.pointerId];
        if (!z) {                              // nichts gedrückt: nur merken, wo die Maus ist
          if (ev.pointerType === "mouse") schwebOrt = { clientX: ev.clientX, clientY: ev.clientY };
          return;
        }
        var dx = ev.clientX - z.x, dy = ev.clientY - z.y;
        z.x = ev.clientX; z.y = ev.clientY;
        if (zeigerZahl === 1) {
          if (zugStart) zugStart.weg += Math.abs(dx) + Math.abs(dy);
          /* so drehen, dass die Oberfläche etwa unter dem Zeiger bleibt */
          var k = Math.max(0.0012, 2 * TAN * (Z.d - 1) / bHoehe);
          if (Z.mit) { Z.mitAz += dx * 0.006; Z.mitEl += dy * 0.006; }
          else { Z.az -= dx * k; Z.el = klemme(Z.el + dy * k, -1.5, 1.5); }
        } else if (zeigerZahl === 2) {
          var ids = Object.keys(zeiger), a = zeiger[ids[0]], b = zeiger[ids[1]];
          var abstand = Math.hypot(a.x - b.x, a.y - b.y);
          if (kniffAlt > 0) { zoome(kniffAlt / abstand); if (!Z.mit) Z.d = Z.dZiel; }
          kniffAlt = abstand;
        }
      });
      function zeigerEnde(ev) {
        if (!zeiger[ev.pointerId]) return;
        delete zeiger[ev.pointerId];
        zeigerZahl = Object.keys(zeiger).length;
        kniffAlt = 0;
        if (zugStart && ev.type === "pointerup" && zugStart.weg < 6 && performance.now() - zugStart.t < 500) {
          /* erst schauen, ob ein Satellit getroffen ist, sonst gilt der Klick dem Boden */
          var treffer = punktBei(ev, ev.pointerType === "mouse" ? 13 : 18);   // etwas großzügiger als das Schild beim Überfahren
          var p = treffer < 0 ? strahlAufErde(ev) : null;
          if (treffer >= 0) { angefasst = true; waehleSat(wolke.sats[treffer], false); if (reiterJetzt === "liste") zeigeReiter("info"); }
          if (p) setzeOrt(Math.asin(klemme(p.y, -1, 1)) / GRAD, (Math.atan2(-p.z, p.x) - jetzt.theta) / GRAD);
        }
        zugStart = null;
      }
      leinwand.addEventListener("pointerup", zeigerEnde);
      leinwand.addEventListener("pointercancel", zeigerEnde);
      leinwand.addEventListener("pointerleave", function () { schwebOrt = null; schwebt = null; leinwand.style.cursor = ""; });
      leinwand.addEventListener("wheel", function (ev) {
        ev.preventDefault();
        var schritt = ev.deltaMode === 1 ? ev.deltaY * 30 : ev.deltaY;
        zoome(Math.exp(schritt * 0.0012));
      }, { passive: false });

      var q = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
      var basis = new THREE.Matrix4(), satPos = new THREE.Vector3(), ortPos = new THREE.Vector3();
      var lichtStaerke = 1;

      /* Verdeckt die Erdkugel den Punkt p (von der Kamera aus)? */
      function verdeckt(p) {
        v1.copy(p).sub(kamera.position);
        var l = v1.length();
        v1.divideScalar(l);
        var b = kamera.position.dot(v1), D = b * b - (kamera.position.lengthSq() - 1);
        if (D <= 0) return false;
        var t = -b - Math.sqrt(D);
        return t > 0 && t < l - 0.01;
      }

      /* Mitfliegen: Kamera schräg hinter und über dem Satelliten, Blick nach
         vorn. Der Horizont liegt um den Winkel arccos(R/r) unter der
         Waagerechten. Die Kamera schaut 8° steiler nach unten, dann steht er
         bei jeder Bahnhöhe knapp über der Bildmitte. m = 0 … 1 blendet vom
         gewöhnlichen Blick auf den Globus dorthin über. */
      var hoch = new THREE.Vector3(), vorn = new THREE.Vector3(), rechts = new THREE.Vector3();
      var kamera2 = new THREE.PerspectiveCamera(), drehung = new THREE.Quaternion();
      function mitfliegen(m) {
        nach3(jetzt.r, satPos);
        var rb = satPos.length();
        hoch.copy(satPos).divideScalar(rb);
        nach3(jetzt.v, vorn).addScaledVector(hoch, -vorn.dot(hoch)).normalize();
        rechts.crossVectors(vorn, hoch);
        vorn.multiplyScalar(Math.cos(Z.mitAz)).addScaledVector(rechts, Math.sin(Z.mitAz));
        var senkung = Math.acos(Math.min(1, 1 / rb)) + 8 * GRAD;
        Z.mitEl = klemme(Z.mitEl, 3 * GRAD - senkung, 88 * GRAD - senkung);
        var w = senkung + Z.mitEl;
        kamera2.position.copy(satPos).addScaledVector(hoch, Z.mitC * Math.sin(w)).addScaledVector(vorn, -Z.mitC * Math.cos(w));
        kamera2.up.copy(hoch);
        kamera2.lookAt(satPos);
        /* Ort: Richtung und Abstand vom Erdmittelpunkt getrennt überblenden, sonst ginge der Flug durch die Erde */
        var d0 = kamera.position.length(), d1 = kamera2.position.length();
        v1.copy(kamera.position).divideScalar(d0);
        v2.copy(kamera2.position).divideScalar(d1);
        drehung.setFromUnitVectors(v1, v2);
        v1.applyQuaternion(q.identity().slerp(drehung, m));
        kamera.position.copy(v1).multiplyScalar(d0 + (d1 - d0) * m);
        kamera.quaternion.slerp(kamera2.quaternion, m);
      }

      return {
        wolkeNeu: wolkeNeu,
        zeichne: function (dt) {
          /* Kamera */
          var A = Z.az + (Z.fest ? jetzt.theta : 0);
          kamera.position.set(Z.d * Math.cos(Z.el) * Math.cos(A), Z.d * Math.sin(Z.el), -Z.d * Math.cos(Z.el) * Math.sin(A));
          kamera.up.set(0, 1, 0);
          kamera.lookAt(0, 0, 0);
          var mit = Z.mitMix * Z.mitMix * (3 - 2 * Z.mitMix);     // weich anfahren und bremsen
          if (mit > 0) mitfliegen(mit);
          kamera.updateMatrixWorld();

          /* Sonne, Erde */
          nach3(jetzt.sonne, S3);
          sonnenLicht.position.copy(S3);
          sonnenFleck.position.copy(S3).multiplyScalar(1400);
          sonnenFleck.quaternion.copy(kamera.quaternion);
          erdGruppe.rotation.y = jetzt.theta;

          /* Linien */
          spurLinie.userData.setze(spur.xyz, spur.n, 1.004, false, spur.rel);
          zeichneBahnring();
          kreisLinie.userData.setze(kreis.xyz, KREIS_N, 1.006, true);
          nach3(jetzt.r, satPos);
          kegelPos[0] = satPos.x; kegelPos[1] = satPos.y; kegelPos[2] = satPos.z;
          kegelPos.set(kreis.xyz, 3);
          kegelGeo.attributes.position.needsUpdate = true;

          /* Station: Größe wächst mit dem Abstand der Kamera, sonst wäre sie
             unsichtbar (in echt 109 m, also 0,000017 Erdradien) */
          nach3(jetzt.v, v1);
          v3.copy(satPos).normalize();
          v2.crossVectors(v3, v1).normalize();                // Bahnnormale
          basis.makeBasis(v1, v2, v3);
          modelle.quaternion.setFromRotationMatrix(basis);
          modelle.position.copy(satPos);
          modelle.scale.setScalar(0.03 * Z.d * (1 - mit) + 0.16 * Z.mitC * mit);
          kegel.material.opacity = 0.1 * (1 - mit);           // aus der Nähe stört der Sichtkegel
          station.visible = !!auswahl && auswahl.nr === 25544;
          satModell.visible = !!auswahl && !station.visible;
          kugel.visible = !auswahl && !jetzt.vorbei;
          lichtStaerke += ((jetzt.lage.imLicht ? 1 : 0.06) - lichtStaerke) * Math.min(1, dt * 6 + (dt === 0 ? 1 : 0));
          sonnenLicht.intensity = 3 * lichtStaerke * (1 - 0.5 * mit);    // von Nahem sanfter, sonst ist das Modell überstrahlt
          station.userData.mats.forEach(function (m) { m.emissiveIntensity = (0.25 + 0.75 * lichtStaerke) * (1 - 0.8 * mit); });

          /* Punktwolke: neue Orte hochladen */
          if (wolke.n) {
            wolkeGeo.attributes.position.needsUpdate = true;
            wolkeGeo.attributes.aHell.needsUpdate = true;
          }

          /* Standort und Sichtlinie */
          ortVektor(Z.ort, jetzt.theta, hilfR);
          nach3(hilfR, ortPos);
          var ueber = jetzt.lage.hoehe > 0;
          sichtLinie.visible = ueber;
          if (ueber) {
            sichtP[0] = ortPos.x * 1.004; sichtP[1] = ortPos.y * 1.004; sichtP[2] = ortPos.z * 1.004;
            sichtP[3] = satPos.x; sichtP[4] = satPos.y; sichtP[5] = satPos.z;
            sichtLinie.userData.setze(sichtP, 2, 0, false);
            sichtLinie.material.uniforms.uFarbe.value = jetzt.lage.sichtbar ? farbeSichtbar : farbeBlass;
            sichtLinie.material.uniforms.uAlpha.value = jetzt.lage.sichtbar ? 1 : 0.35;
          }

          renderer.render(szene, kamera);

          /* Schilder */
          /* Satellit unter dem Mauszeiger: Namensschild und Hand-Zeiger */
          if (schwebOrt) {
            var kS = punktBei(schwebOrt, 10);
            schwebt = kS >= 0 ? { k: kS, sat: wolke.sats[kS] } : null;
            leinwand.style.cursor = schwebt ? "pointer" : "";
            schwebOrt = null;
          }
          if (schwebt && wolke.sats[schwebt.k] === schwebt.sat && schwebt.sat !== auswahl) {
            if (schildSchwebt.name !== schwebt.sat.name) { schildSchwebt.name = schwebt.sat.name; schildSchwebtText.textContent = schwebt.sat.name; }
            schildSchwebt.welt.set(wolke.pos[3 * schwebt.k], wolke.pos[3 * schwebt.k + 1], wolke.pos[3 * schwebt.k + 2]);
            schildSchwebt.alpha = 1;
          } else schildSchwebt.alpha = 0;

          var name = jetzt.vorbei ? "verglüht" : schildName();
          if (name !== satNameAlt) { schildSatText.textContent = name; satNameAlt = name; }
          schildSat.welt.copy(satPos);
          schildSat.alpha = verdeckt(satPos) ? 0 : 1;
          schildOrt.welt.copy(ortPos);
          schildOrt.alpha = ortPos.dot(kamera.position) > 1.0 ? 1 : 0;
          schildOrt.el.classList.toggle("sat-sichtbar", jetzt.lage.sichtbar);
          schilder.aktualisiere(kamera, bBreite, bHoehe);
        }
      };
    }

    /* Blick auf den Standort drehen (weich oder sofort) */
    function zoome(faktor) {
      if (Z.mit) Z.mitC = klemme(Z.mitC * faktor, 0.15, 4);
      else Z.dZiel = klemme(Z.dZiel * faktor, 1.35, 60);
    }
    function setzeMit(an) {
      if (Z.mit === an) return;
      Z.mit = an;
      if (an) { Z.mitAz = 0; Z.mitEl = 0; Z.mitC = 0.5; Z.flug = null; }
      else if (Z.mitMix > 0) blickAufSat(true);      // von dort, wo der Satellit gerade ist, zurück zum Globus
      if (wenigBewegung) Z.mitMix = an ? 1 : 0;
      zeigeLauf();
    }
    function blickAufOrt(weit) {
      setzeMit(false);
      var az = Z.ort.laenge * GRAD + (Z.fest ? 0 : sternzeit(Z.ms));
      var elv = klemme(Z.ort.breite * GRAD * 0.6, -1.2, 1.2);
      if (weit) Z.dZiel = passAbstand();
      if (wenigBewegung) { Z.az = az; Z.el = elv; Z.flug = null; if (weit) Z.d = Z.dZiel; }
      else Z.flug = { az: az, el: elv };
    }

    function blickAufSat(sofort) {
      if (Z.mit) return;                             // beim Mitfliegen ist er schon im Bild
      var r = [0, 0, 0];
      satOrt(B, Z.ms, r);
      var az = Math.atan2(r[1], r[0]) - (Z.fest ? sternzeit(Z.ms) : 0);
      var elv = klemme(Math.asin(r[2] / Math.sqrt(skalar(r, r))) * 0.75, -1.2, 1.2);
      Z.dZiel = passAbstand();
      if (wenigBewegung || sofort === true) { Z.az = az; Z.el = elv; Z.flug = null; Z.d = Z.dZiel; }
      else Z.flug = { az: az, el: elv };
    }

    /* =================================================================
       9. STANDORT-TAFEL: Urteil und nächster Überflug
       ================================================================= */
    function uhr(stunden) {          // 0…24 → „21:40“
      var m = Math.round(((stunden % 24) + 24) % 24 * 60) % 1440;
      return zwei(Math.floor(m / 60)) + ":" + zwei(m % 60);
    }
    function sonnenzeit(ms) {        // wahre Sonnenzeit am Standort in Stunden
      var s = sonneRichtung(ms), ra = Math.atan2(s[1], s[0]);
      var stundenwinkel = sternzeit(ms) + Z.ort.laenge * GRAD - ra;
      return 12 + stundenwinkel / GRAD / 15;
    }
    function zeigeOrt() {
      var L = jetzt.lage, klasse, text, mehr = "";
      var hoeheGrad = L.hoehe / GRAD, sonneGrad = L.sonnenHoehe / GRAD;
      var richtung = RICHTUNGEN[Math.round(L.azimut / (PI / 4)) % 8];
      if (jetzt.vorbei) {
        klasse = "nein"; text = "Der Probekörper ist verglüht";
      } else if (!jeUeberHorizont(B, Z.ort)) {
        klasse = "nein"; text = "Kommt hier nie über den Horizont";
        mehr = "Dein Standort liegt zu weit von der Bahn entfernt." + (auswahl ? "" : " Mehr Neigung oder mehr Höhe hilft.");
      } else if (L.hoehe <= 0) {
        klasse = "nein"; text = "Gerade unter dem Horizont";
        mehr = "Die Erdkugel ist im Weg.";
      } else {
        mehr = zahl(Math.max(0, hoeheGrad), 0) + "° hoch im " + richtung + ", " +
          zahl(Math.round(L.abstandKm / 10) * 10) + "\u00a0km entfernt.";
        if (L.sichtbar) { klasse = "gut"; text = "Jetzt mit bloßem Auge zu sehen"; }
        else if (L.hKm > H_AUGE) { klasse = "fast"; text = "Über dem Horizont, aber zu weit weg für das bloße Auge"; }
        else if (L.guenstig) { klasse = "fast"; text = "Günstig beleuchtet, aber zu lichtschwach für das bloße Auge"; }
        else if (sonneGrad > 0) { klasse = "fast"; text = "Über dem Horizont, aber es ist Tag"; }
        else if (L.sonnenHoehe > DAEMMERUNG) { klasse = "fast"; text = "Über dem Horizont, aber der Himmel ist noch zu hell"; }
        else if (!L.imLicht) { klasse = "fast"; text = "Über dem Horizont, aber im Erdschatten"; }
        else { klasse = "fast"; text = "Noch zu tief am Horizont"; }
      }
      if (altText.urteilKlasse !== klasse) {
        REITER[2].knopf.classList.toggle("sat-reiter-gut", klasse === "gut");     // grüner Punkt am Reiter
        altText.urteilKlasse = klasse; urteil.className = "sat-urteil sat-urteil-" + klasse; }
      setze(urteil, text, "urteil");
      setze(urteilMehr, mehr, "urteilMehr");
      setze(ortSonne, "Bei dir ist es " + uhr(sonnenzeit(Z.ms)) + "\u00a0Uhr Sonnenzeit, die Sonne steht " +
        zahl(Math.abs(sonneGrad), 0) + "° " + (sonneGrad >= 0 ? "über" : "unter") + " dem Horizont.", "ortSonne");

      /* nächster sichtbarer Überflug (Suche nur, wenn nötig) */
      var jetztMs = performance.now();
      if (Z.ueberflug === undefined && jetztMs - Z.suchZeit > 250) {
        Z.ueberflug = naechsterUeberflug(B, Z.ort, Z.ms, B.satrec ? SUCH_TAGE_LIVE : SUCH_TAGE);
        if (Z.ueberflug) {                   // wo er auftaucht und wo er verschwindet
          Z.ueberflug.von = RICHTUNGEN[Math.round(lage(B, Z.ort, Z.ueberflug.beginn, sonneRichtung(Z.ueberflug.beginn)).azimut / (PI / 4)) % 8];
          Z.ueberflug.nach = RICHTUNGEN[Math.round(lage(B, Z.ort, Z.ueberflug.ende, sonneRichtung(Z.ueberflug.ende)).azimut / (PI / 4)) % 8];
        }
        Z.suchZeit = jetztMs;
      } else if (Z.ueberflug && Z.ms > Z.ueberflug.ende) Z.ueberflug = undefined;
      var t = "", hell = B.auge !== false;        // hell genug für das bloße Auge?
      var sorte = hell ? "sichtbaren Überflug" : "Überflug mit günstigem Licht";
      if (!umlaufend()) t = "";
      else if (B.hPeriKm > H_AUGE) t = "So hohe Satelliten siehst du nur im Fernglas oder Teleskop.";
      else if (Z.ueberflug === undefined) t = "Suche den nächsten " + sorte + " …";
      else if (Z.ueberflug === null) t = "In den nächsten " + (B.satrec ? SUCH_TAGE_LIVE : SUCH_TAGE) + " Tagen gibt es hier keinen " + sorte + ".";
      else if (Z.ms >= Z.ueberflug.beginn) t = "Der Überflug läuft, noch " + dauerKurz((Z.ueberflug.ende - Z.ms) / 1000) + ".";
      else {
        var f = Z.ueberflug, wann;
        if (B.satrec) {
          /* echte Bahndaten: echte Uhrzeit in der Zeitzone deines Geräts */
          var d0 = new Date(Z.ms), d1 = new Date(f.beginn);
          var tage = Math.round((new Date(d1.getFullYear(), d1.getMonth(), d1.getDate()) - new Date(d0.getFullYear(), d0.getMonth(), d0.getDate())) / 86400000);
          wann = (tage === 0 ? "heute" : tage === 1 ? "morgen" : "am " + WOCHENTAGE[d1.getDay()] + " " + d1.getDate() + ". " + MONATE[d1.getMonth()]) +
            " um " + zwei(d1.getHours()) + ":" + zwei(d1.getMinutes()) + "\u00a0Uhr deiner Zeit (in " + dauerKurz((f.beginn - Z.ms) / 1000) + ")";
        } else {
          wann = "in " + dauerKurz((f.beginn - Z.ms) / 1000) + ": um " + uhr(sonnenzeit(f.beginn)) + "\u00a0Uhr Sonnenzeit";
        }
        var lang = (f.ende - f.beginn) / 1000;
        t = (B.satrec ? "Nächster " + (hell ? "sichtbarer Überflug" : sorte) + " " : "Im Modell: nächster sichtbarer Überflug ") + wann + ", bis " + zahl(f.maxHoehe / GRAD, 0) + "° hoch, " +
          (lang < 90 ? "eine Minute" : dauerKurz(lang)) + " lang, " +
          (f.von === f.nach ? "im " + f.von : "von " + f.von + " nach " + f.nach) + "." +
          (hell ? "" : " Dafür brauchst du ein Fernglas und musst genau wissen, wohin du schaust.") +
          (B.satrec && f.beginn - Date.now() > 4 * 86400000 ? " So weit voraus kann sich die Uhrzeit noch um Minuten verschieben." : "");
      }
      setze(naechster, t, "naechster");
      var kannSpringen = !!Z.ueberflug && Z.ms < Z.ueberflug.beginn;
      if (bSprung.disabled === kannSpringen) bSprung.disabled = !kannSpringen;
    }
    /* Mitten in einen Überflug springen: kurz vor dem Aufgang, zehnfaches Tempo */
    function springeZu(u, sat) {
      if (sat && sat !== auswahl) { angefasst = true; waehleSat(sat, false, true); }
      Z.ms = u.aufgang - 40000;
      Z.echt = false;
      Z.laeuft = true;
      Z.ueberflug = undefined;
      setzeTempo(10);
      blickAufOrt(true);
    }

    /* ----- Himmel am Standort: Azimut und Höhe → Punkt im Kreis -----
       Norden oben, Osten links (Blick nach oben), Mitte = Zenit. */
    var hctx = himmel.getContext("2d"), himmelPunkte = [];
    function zeichneHimmel() {
      var p = Math.min(window.devicePixelRatio || 1, 2), breit = himmel.clientWidth, W = Math.round(breit * p), k;
      if (!W) return;
      if (himmel.width !== W) { himmel.width = W; himmel.height = W; }
      var c = hctx, mitte = W / 2, R = mitte - 17 * p;
      function hx(az, h) { return mitte - Math.sin(az) * (1 - h / (PI / 2)) * R; }
      function hy(az, h) { return mitte - Math.cos(az) * (1 - h / (PI / 2)) * R; }
      c.clearRect(0, 0, W, W);
      /* Himmel: nachts dunkel, am Tag blau */
      var sonneH = jetzt.lage.sonnenHoehe;
      c.beginPath(); c.arc(mitte, mitte, R, 0, PI2);
      c.fillStyle = F.himmel; c.fill();
      c.globalAlpha = 0.6 * klemme((sonneH / GRAD + 12) / 14, 0, 1);
      c.fillStyle = F.tag; c.fill();
      c.globalAlpha = 1;
      c.strokeStyle = "rgba(232, 236, 246, 0.16)"; c.lineWidth = p;
      [1, 2 / 3, 1 / 3].forEach(function (f) { c.beginPath(); c.arc(mitte, mitte, R * f, 0, PI2); c.stroke(); });
      c.beginPath(); c.moveTo(mitte - R, mitte); c.lineTo(mitte + R, mitte); c.moveTo(mitte, mitte - R); c.lineTo(mitte, mitte + R); c.stroke();
      c.font = "500 " + Math.round(11 * p) + "px ui-monospace, Consolas, monospace";
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = F.schwach;
      [["N", 0], ["O", 1], ["S", 2], ["W", 3]].forEach(function (x) {
        var w = x[1] * PI / 2;
        c.fillText(x[0], mitte - Math.sin(w) * (R + 9 * p), mitte - Math.cos(w) * (R + 9 * p));
      });
      c.textAlign = "left";
      c.fillText("30°", mitte + 3 * p, mitte - R * 2 / 3 + 8 * p); c.fillText("60°", mitte + 3 * p, mitte - R / 3 + 8 * p);

      /* Standort: Richtungen nach oben, Osten, Norden (raumfest) */
      var oben = [0, 0, 0], platz = [0, 0, 0];
      ortVektor(Z.ort, jetzt.theta, oben, platz, true);
      var L = Z.ort.laenge * GRAD + jetzt.theta, sL = Math.sin(L), cL = Math.cos(L);
      var sb = Math.sin(Z.ort.breite * GRAD), cb = Math.cos(Z.ort.breite * GRAD);
      if (sonneH > 0) {
        var S = jetzt.sonne, sAz = Math.atan2(-S[0] * sL + S[1] * cL, -S[0] * sb * cL - S[1] * sb * sL + S[2] * cb);
        c.fillStyle = F.sonne; c.beginPath(); c.arc(hx(sAz, sonneH), hy(sAz, sonneH), 6 * p, 0, PI2); c.fill();
      }
      /* alle eingeblendeten Satelliten über dem Horizont (wolke.pos: x, z, −y) */
      var P = wolke.pos, dunkel = sonneH <= DAEMMERUNG, ueber = 0, zuSehen = 0, viele = wolke.n > 3000;
      himmelPunkte.length = 0;
      for (k = 0; k < wolke.n; k++) {
        if (!(wolke.hell[k] > 0)) continue;
        var x = P[3 * k], y = -P[3 * k + 2], z = P[3 * k + 1];
        var dx = x - platz[0], dy = y - platz[1], dz = z - platz[2];
        var auf = dx * oben[0] + dy * oben[1] + dz * oben[2];
        if (auf <= 0) continue;
        var h = Math.asin(auf / Math.sqrt(dx * dx + dy * dy + dz * dz));
        var az = Math.atan2(-dx * sL + dy * cL, -dx * sb * cL - dy * sb * sL + dz * cb);
        var s = wolke.sats[k], px = hx(az, h), py = hy(az, h);
        ueber++;
        himmelPunkte.push(px / p, py / p, k);
        var gut = dunkel && s.hell && h >= HOEHE_MIN && wolke.hell[k] === 1 && Math.sqrt(x * x + y * y + z * z) <= 1 + H_AUGE * 1000 / R_ERDE;
        if (gut) zuSehen++;
        if (s === auswahl) continue;                  // kommt zum Schluss, größer und mit Namen
        var g = (gut ? 3.2 : viele ? 1.2 : 2) * p;
        c.fillStyle = gut ? F.sichtbar : F.arten[wolke.art[k]];
        c.globalAlpha = gut ? 1 : wolke.hell[k] === 1 ? 0.85 : 0.45;
        c.beginPath(); c.arc(px, py, g, 0, PI2); c.fill();
      }
      c.globalAlpha = 1;

      /* Weg des gewählten: der laufende Überflug, sonst gestrichelt der nächste sichtbare */
      var oben2 = jetzt.lage.hoehe > 0, von, bis, u = Z.ueberflug;
      if (oben2) { var halb = umlaufend() ? Math.min(B.T / 2, 6 * 3600) * 1000 : 3600e3; von = Z.ms - halb; bis = Z.ms + halb; }
      else if (u) { von = u.aufgang; bis = u.ende + 900e3; }
      if (von) {
        c.strokeStyle = F.spur; c.lineWidth = 1.8 * p; c.setLineDash(oben2 ? [] : [4 * p, 4 * p]);
        /* von der Mitte aus nach beiden Seiten, bis er untergeht: nur dieser eine Bogen */
        var start0 = oben2 ? Z.ms : (u.beginn + u.ende) / 2, schritt = (bis - von) / 240, pass;
        for (pass = -1; pass <= 1; pass += 2) {
          c.beginPath();
          for (var t = start0, erst = true; t >= von && t <= bis; t += pass * schritt) {
            var l = lage(B, Z.ort, t, jetzt.sonne);
            if (l.hoehe < 0) break;
            if (erst) c.moveTo(hx(l.azimut, l.hoehe), hy(l.azimut, l.hoehe)); else c.lineTo(hx(l.azimut, l.hoehe), hy(l.azimut, l.hoehe));
            erst = false;
          }
          c.stroke();
        }
        c.setLineDash([]);
      }
      if (oben2 && !jetzt.vorbei) {
        var ax = hx(jetzt.lage.azimut, jetzt.lage.hoehe), ay = hy(jetzt.lage.azimut, jetzt.lage.hoehe), name = schildName();
        c.fillStyle = jetzt.lage.sichtbar ? F.sichtbar : F.text;
        c.beginPath(); c.arc(ax, ay, 5 * p, 0, PI2); c.fill();
        var nb = c.measureText(name).width, nx = ax + 9 * p + nb > W ? ax - 9 * p - nb : ax + 9 * p;
        c.fillStyle = "rgba(3, 4, 10, 0.7)"; c.fillRect(nx - 2 * p, ay - 7 * p, nb + 4 * p, 14 * p);
        c.fillStyle = F.text; c.fillText(name, nx, ay);
      }
      setze(himmelText, !wolke.n ? "Gerade sind keine echten Satelliten eingeblendet." :
        zahl(ueber) + " von " + zahl(wolke.n) + " eingeblendeten Objekten stehen gerade über deinem Horizont. " +
        (zuSehen ? (zuSehen === 1 ? "Einen davon" : zahl(zuSehen) + " davon") + " könntest du mit bloßem Auge sehen (grün)." :
          dunkel ? "Mit bloßem Auge zu sehen ist davon gerade keiner." : "Der Himmel ist gerade zu hell, um einen davon zu sehen."), "himmelText");
    }
    himmel.addEventListener("click", function (ev) {
      var r = himmel.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, best = -1, bestD = 196;
      for (var j = 0; j < himmelPunkte.length; j += 3) {
        var d = Math.pow(himmelPunkte[j] - x, 2) + Math.pow(himmelPunkte[j + 1] - y, 2);
        if (d < bestD) { bestD = d; best = himmelPunkte[j + 2]; }
      }
      if (best >= 0 && wolke.sats[best]) { angefasst = true; waehleSat(wolke.sats[best], false); }
    });

    /* ----- Liste der Überflüge -----
       Die Suche ist in Aufträge zerlegt (ein Satellit bzw. ein Tag je
       Auftrag) und rechnet je Bild höchstens 8 ms, damit nichts ruckelt. */
    var PLAN_HOCH = 30 * GRAD;             // in der Liste aller hellen: nur Überflüge, die mindestens so hoch steigen
    var plan = { art: "alle", kenn: "", von: 0, bis: 0, liste: [], auftraege: [], gesamt: 0, fertig: false };
    function planKennung() {
      var o = Z.ort.breite + "," + Z.ort.laenge;
      if (plan.art === "eins") return "eins " + o + " " + (auswahl ? auswahl.nr + " " + auswahl.ep : ["probe", probe.h, probe.i, probe.f, B.ms0].join(" "));
      return "alle " + o + " " + gruppen.map(function (g) { return g.id === "visual" ? g.geholt : ""; }).join("");
    }
    function planNeu(kenn) {
      var k, nr, tag = 86400e3;
      plan.kenn = kenn; plan.von = Z.ms; plan.bis = Z.ms + (plan.art === "eins" ? 10 : 1) * tag;
      plan.liste = []; plan.auftraege = []; plan.fertig = false;
      if (plan.art === "eins") {
        if (umlaufend() && B.hPeriKm <= H_AUGE) for (k = 0; k < 10; k++) plan.auftraege.push({ sat: auswahl, von: Z.ms + k * tag, bis: Z.ms + (k + 1) * tag });
      } else for (nr in nachNr) if (nachNr[nr].hell) plan.auftraege.push({ sat: nachNr[nr], von: plan.von, bis: plan.bis });
      plan.gesamt = plan.auftraege.length;
      planListe.textContent = "";
      bPlanAlle.setAttribute("aria-pressed", plan.art === "alle" ? "true" : "false");
      bPlanEins.setAttribute("aria-pressed", plan.art === "eins" ? "true" : "false");
    }
    function himmelsRichtung(b, ms) { return RICHTUNG_KURZ[Math.round(lage(b, Z.ort, ms, sonneRichtung(ms)).azimut / (PI / 4)) % 8]; }
    function planSchritt() {
      var kenn = planKennung();
      if (kenn !== plan.kenn || Z.ms < plan.von - 60000 || Z.ms > plan.bis || (Z.echt && Z.ms > plan.von + 3 * 3600e3)) planNeu(kenn);
      if (plan.fertig) { planVorbei(); return; }
      var stopp = performance.now() + 8;
      while (plan.auftraege.length && performance.now() < stopp) {
        var a = plan.auftraege.shift(), b = a.sat ? bahnVon(a.sat) : B, t = a.von, u;
        while (b && t < a.bis && (u = naechsterUeberflug(b, Z.ort, t, (a.bis - t) / 86400e3))) {
          t = u.ende + 120000;
          var letzter = plan.liste[plan.liste.length - 1];
          if (letzter && letzter.sat === a.sat && Math.abs(letzter.u.beginn - u.beginn) < 600000) continue;   // an der Tagesgrenze doppelt gefunden
          if (plan.art === "alle" && u.maxHoehe < PLAN_HOCH) continue;
          plan.liste.push({ sat: a.sat, u: u, von: himmelsRichtung(b, u.beginn), nach: himmelsRichtung(b, u.ende) });
        }
      }
      if (plan.auftraege.length) {
        setze(planText, "Rechne die Überflüge aus … " + Math.round(100 - 100 * plan.auftraege.length / plan.gesamt) + "\u00a0%", "planText");
        return;
      }
      plan.fertig = true;
      zeigePlan();
    }
    function zeigePlan() {
      plan.liste.sort(function (a, b) { return a.u.beginn - b.u.beginn; });
      var n = plan.liste.length, tagAlt = -1;
      planListe.textContent = "";
      plan.liste.forEach(function (e) {
        var d = new Date(e.u.beginn), sn = e.sat && schnell(e.sat);
        if (d.getDate() !== tagAlt) {
          tagAlt = d.getDate();
          planListe.appendChild(el("p", "sat-plan-tag", WOCHENTAGE[d.getDay()] + " " + d.getDate() + ". " + MONATE[d.getMonth()]));
        }
        var b = el("button", "sat-plan-knopf");
        b.type = "button";
        b.title = "Zu diesem Überflug springen";
        b.append(el("span", "sat-plan-zeit", zwei(d.getHours()) + ":" + zwei(d.getMinutes())),
          el("span", "sat-plan-name", e.sat ? (sn ? sn.knopf : e.sat.name) : "Probekörper"),
          el("span", "sat-plan-weg", e.von + " → " + e.nach),
          el("span", "sat-plan-hoehe", zahl(e.u.maxHoehe / GRAD) + "°"));
        b.addEventListener("click", function () { springeZu(e.u, e.sat); });
        e.knopf = b;
        planListe.appendChild(b);
      });
      var hell = plan.art === "alle" || B.auge !== false;
      setze(planText, plan.art === "alle" ?
        (!plan.gesamt ? "Dafür fehlt die Liste „Die hellsten“, sie ist gerade nicht geladen." :
          !n ? "In den nächsten 24 Stunden steigt hier keiner der hellen Satelliten hoch genug." :
          zahl(n) + " Überflüge, die mindestens 30° hoch steigen. Rechts steht die größte Höhe über dem Horizont. Ein Klick springt hin.") :
        !plan.gesamt ? "Dieses Objekt ist mit bloßem Auge nie zu sehen." :
        !n ? "In den nächsten zehn Tagen gibt es hier keinen " + (hell ? "sichtbaren Überflug." : "Überflug mit günstigem Licht.") :
        zahl(n) + (n === 1 ? " Überflug" : " Überflüge") + " in zehn Tagen" + (hell ? "." : ", bei denen das Licht günstig ist. Zu sehen ist er nur im Fernglas.") + " Ein Klick springt hin.", "planText");
      planVorbei();
    }
    function planVorbei() {                 // Vergangenes blass, Laufendes grün
      plan.liste.forEach(function (e) {
        var z = Z.ms > e.u.ende ? "vorbei" : Z.ms >= e.u.beginn ? "laeuft" : "";
        if (e.stand !== z) { e.stand = z; e.knopf.setAttribute("data-stand", z); }
      });
    }
    bPlanAlle.addEventListener("click", function () { plan.art = "alle"; });
    bPlanEins.addEventListener("click", function () { plan.art = "eins"; });

    function zeigeZeit() {
      var d = new Date(Z.ms);               // Datum und Uhrzeit in der Zeitzone deines Geräts
      setze(hudZeit, d.getDate() + ". " + MONATE[d.getMonth()] + " " + d.getFullYear() + " · " +
        zwei(d.getHours()) + ":" + zwei(d.getMinutes()) + (Z.tempo === 1 ? ":" + zwei(d.getSeconds()) : "") + " Uhr", "zeit");
      setze(hudLicht, "über " + zahl(Math.abs(jetzt.breite), 1) + "°\u00a0" + (jetzt.breite >= 0 ? "N" : "S") + ", " +
        zahl(Math.abs(jetzt.laenge), 1) + "°\u00a0" + (jetzt.laenge >= 0 ? "O" : "W") +
        " · " + zahl(jetzt.hoeheKm, 0) + "\u00a0km hoch" +
        (jetzt.lage.imLicht ? " · im Sonnenlicht" : " · im Erdschatten"), "licht");
    }

    /* =================================================================
       10. EREIGNISSE
       ================================================================= */
    function laufUmschalten() {
      Z.laeuft = !Z.laeuft;
      if (!Z.laeuft) Z.echt = false;        // angehalten ist nicht mehr live
      zeigeLauf();
    }
    bLauf.addEventListener("click", laufUmschalten);
    bJetzt.addEventListener("click", function () {      // zurück zur echten Uhr
      Z.echt = true; Z.ms = Date.now(); Z.tempo = 1; Z.laeuft = true;
      Z.ueberflug = undefined;
      zeigeLauf();
      blickAufSat();
    });
    bZumSat.addEventListener("click", function () { setzeMit(false); blickAufSat(); });
    bMit.addEventListener("click", function () { setzeMit(!Z.mit); });

    /* ----- Vollbild: der ganze Rahmen, damit Karte und Tafeln dabei sind.
       Kann der Browser das nicht (iPhone), füllt der Rahmen per CSS das
       Fenster (.spiel-vollbild, wie bei den anderen Modellen). ----- */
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
      try {
        var v = anfrage.call(rahmen);
        if (v && v.catch) v.catch(function () { ersatzVollbild(true); });
      } catch (f) { ersatzVollbild(true); }
    }
    function zeigeTafeln(an) {
      rahmen.classList.toggle("sat-ohne-tafeln", !an);
      bTafeln.setAttribute("aria-pressed", an ? "true" : "false");
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      if (an === rahmen.classList.contains("sat-voll")) return;
      rahmen.classList.toggle("sat-voll", an);
      bVoll.classList.toggle("an", an);
      bVoll.title = an ? "Vollbild beenden (Taste F oder Esc)" : "Vollbild (Taste F)";
      bVoll.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      zeigeTafeln(!an || window.innerWidth >= 960);      // auf dem Handy erst einmal nur der Globus
      if (an) { try { buehne.focus({ preventScroll: true }); } catch (f) { /* dann ohne */ } }
      else rahmen.scrollIntoView({ block: "nearest" });
    }
    bVoll.title = "Vollbild (Taste F)";
    bVoll.setAttribute("aria-label", "Vollbild");
    bVoll.addEventListener("click", vollbild);
    bTafeln.addEventListener("click", function () { zeigeTafeln(rahmen.classList.contains("sat-ohne-tafeln")); });
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
    });
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || /^(INPUT|SELECT)$/.test(ev.target.tagName) && ev.target.type !== "range") return;
      if (ev.key === "f" || ev.key === "F") vollbild();
      else if ((ev.key === "m" || ev.key === "M") && drei) setzeMit(!Z.mit);
    });
    bQuelle.addEventListener("click", function () {     // alles noch einmal holen, was fehlt oder veraltet ist
      if (!abrufErlaubt && !anzahlSats) {
        if (!gruppen.some(function (g) { return g.an; })) gruppen.forEach(function (g) { g.an = g.start; });
        /* ohne besonderen Wunsch zeigt der erste Klick die ISS, auch wenn vorher der Probekörper gewählt war */
        if (!wunsch) wunsch = { name: "ISS", nr: startNr };
      }
      abrufErlaubt = true;
      zeigeQuelle();
      gruppen.forEach(function (g) {
        if (g.an && (g.zustand === "fehler" || g.zustand === "alt" || g.zustand === "fragen")) ladeGruppe(g, true);
      });
    });
    bProbe.addEventListener("click", waehleProbe);
    bNeu.addEventListener("click", function () { setzeProbe(probe.h, probe.i, probe.f); blickAufSat(); });
    suche.addEventListener("input", trefferNeu);
    treffer.addEventListener("click", function (ev) {
      var sat = ev.target && ev.target._sat;
      if (sat) { angefasst = true; waehleSat(sat, true); }
    });
    bHier.addEventListener("click", function () {
      hierText.textContent = "Frage deinen Browser nach dem Standort …";
      navigator.geolocation.getCurrentPosition(function (p) {
        /* auf 0,01° gerundet (etwa 1 km), genauer braucht es der Himmel nicht */
        setzeOrt(Math.round(p.coords.latitude * 100) / 100, Math.round(p.coords.longitude * 100) / 100);
        hierText.textContent = "Übernommen. Der Standort bleibt in deinem Browser.";
        blickAufOrt(false);
      }, function () {
        hierText.textContent = "Dein Browser gibt den Standort nicht frei. Wähle eine Stadt oder klicke auf die Karte.";
      }, { maximumAge: 600000, timeout: 15000 });
    });
    bFest.addEventListener("click", function () {
      var theta = sternzeit(Z.ms);
      Z.fest = !Z.fest;
      Z.az += Z.fest ? -theta : theta;          // Blick bleibt beim Umschalten stehen
      if (Z.flug) Z.flug = null;
      zeigeLauf();
    });
    bAnsicht.addEventListener("click", function () { blickAufOrt(true); });
    function reglerGelesen() {
      var f = +rTempo.r.value;
      if (Math.abs(f - 100) <= 1) f = 100;              // rastet bei der Kreisbahn ein
      setzeProbe(hoeheAusRegler(+rHoehe.r.value), Math.round(+rNeigung.r.value * 10) / 10, f / 100);
    }
    [rHoehe, rNeigung, rTempo].forEach(function (x) { x.r.addEventListener("input", reglerGelesen); });
    ortWahl.addEventListener("change", function () {
      ORTE.forEach(function (o) { if (o.id === ortWahl.value) setzeOrt(o.breite, o.laenge, o.id, o.name); });
      blickAufOrt(false);
    });
    bSprung.addEventListener("click", function () {
      if (Z.ueberflug) springeZu(Z.ueberflug);
    });
    buehne.addEventListener("keydown", function (ev) {
      var t = ev.key, genutzt = true;
      if (ev.target !== buehne) return;
      function drehe(quer, auf) {
        if (Z.mit) { Z.mitAz -= quer; Z.mitEl += auf; }
        else { Z.az += quer; Z.el = klemme(Z.el + auf, -1.5, 1.5); }
      }
      if (t === "ArrowLeft") drehe(-0.12, 0);
      else if (t === "ArrowRight") drehe(0.12, 0);
      else if (t === "ArrowUp") drehe(0, 0.1);
      else if (t === "ArrowDown") drehe(0, -0.1);
      else if (t === "+" || t === "=") zoome(1 / 1.15);
      else if (t === "-") zoome(1.15);
      else if (t === " ") laufUmschalten();
      else genutzt = false;
      if (genutzt) { ev.preventDefault(); Z.flug = null; }
    });

    /* =================================================================
       11. LOS
       ================================================================= */
    drei = bauDrei();
    if (drei) buehne.classList.add("uni-bereit");
    else buehne.classList.add("sat-ohne-3d");

    B = bahnWerte(probe.h, probe.i, probe.f);      // jetzt mit den Werten aus der Adresse
    legeBahnUeberOrt();
    if (B.T > 20000 && umlaufend()) Z.tempo = 600;
    ortWahl.value = Z.ort.id;
    Z.dZiel = Z.d = passAbstand();
    Z.az = Z.ort.laenge * GRAD + sternzeit(Z.ms) - 0.25;
    Z.el = klemme(Z.ort.breite * GRAD * 0.6, -1.2, 1.2);
    zeigeAuswahl();
    zeigeLauf();
    zeigeGruppen();
    zeigeQuelle();
    trefferNeu();
    /* Echte Satelliten holen. Ist die ISS (oder der Satellit aus der Adresse)
       dabei, wird sie von selbst gewählt (nachLaden). */
    gruppen.forEach(function (g) { if (g.start) ladeGruppe(g, false); });

    if (window.ResizeObserver) new ResizeObserver(baueKartenGrund).observe(kartenHuelle);
    else window.addEventListener("resize", baueKartenGrund);
    baueKartenGrund();
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (e) { Z.sichtbar = e[0].isIntersecting; }, { rootMargin: "300px" }).observe(rahmen);
    }

    var tAlt = performance.now(), textZeit = 0, himmelZeit = 0, erstesBild = true;
    function bild(t) {
      requestAnimationFrame(bild);
      var dt = Math.min(0.05, Math.max(0, t - tAlt) / 1000);
      tAlt = t;
      if ((!Z.sichtbar || document.hidden) && !erstesBild) return;
      if (B.kaputt) {                        // SGP4 kommt mit dieser Zeit nicht zurecht: zurück zum Probekörper
        var weg = auswahl, wegName = satName();
        if (weg) { weg.kaputt = true; weg.bahn = null; }
        auswahl = null;
        B = bahnWerte(probe.h, probe.i, probe.f);
        Z.echt = false;
        legeBahnUeberOrt();
        spur.B = null; Z.ueberflug = undefined;
        baueWolke();
        zeigeAuswahl(); zeigeLauf(); zeigeQuelle(); trefferNeu();
        altText.quelle = "";
        quelleText.textContent = "Die Bahndaten von " + wegName + " passen nicht zu dieser Zeit. Zurück zum Probekörper.";
      }
      if (Z.echt) Z.ms = Date.now();
      else if (Z.laeuft) Z.ms += dt * 1000 * Z.tempo;

      /* Kamera: Flug zum Standort, weiches Zoomen */
      if (Z.flug) {
        var f = Math.min(1, dt * 3.5), da = winkelNah(Z.az, Z.flug.az), de = Z.flug.el - Z.el;
        Z.az += da * f; Z.el += de * f;
        if (Math.abs(da) < 0.002 && Math.abs(de) < 0.002) Z.flug = null;
      }
      Z.mitMix = klemme(Z.mitMix + (Z.mit ? dt : -dt) / 1.6, 0, 1);
      Z.d += (Z.dZiel - Z.d) * (wenigBewegung ? 1 : Math.min(1, dt * 5));

      if (!rechne()) return;                 // Bahn unbrauchbar, das nächste Bild schaltet um
      rechneWolke(Z.ms);
      if (drei) drei.zeichne(erstesBild ? 0 : dt);
      zeichneKarte();
      if (t - textZeit > 120 || erstesBild) { textZeit = t; zeigeZeit(); zeigeWerte(); zeigeOrt(); }
      if (reiterJetzt === "himmel") {
        planSchritt();
        if (t - himmelZeit > 200) { himmelZeit = t; zeichneHimmel(); }
      }
      erstesBild = false;
    }
    requestAnimationFrame(bild);

    /* Für Tests: Zustand von außen lesen und setzen */
    buehne._sat = {
      Z: Z, bahn: function () { return B; }, jetzt: jetzt, auswahl: function () { return auswahl; },
      setzeProbe: setzeProbe, setzeOrt: setzeOrt, waehleNr: waehleNr, waehleProbe: waehleProbe,
      gruppen: gruppen, schalteGruppe: schalteGruppe, wolke: wolke, nachNr: nachNr, plan: plan, zeigeReiter: zeigeReiter, setzeMit: setzeMit, springeZu: springeZu
    };
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("DOMContentLoaded", function () {
      var b = document.querySelector('[data-universum="satelliten-tracker"]');
      if (b) start(b);
    });
  }
})();
