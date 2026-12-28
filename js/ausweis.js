
(function () {
  "use strict";

  var TAG_MS = 86400000;            // Millisekunden pro Tag
  var ERD_JAHR = 365.256;           // Tage
  var NORM_G = 9.80665;             // m/s², damit rechnet eine Waage

  /* Wählbare Himmelskörper für das Gewicht: Fallbeschleunigung in m/s² (NASA
     Planetary Fact Sheets; bei den Gasplaneten am Äquator in der Höhe mit
     1 bar Druck, mit der Drehung des Planeten). art = „dem“/„der“, satz =
     Erklärung unter der Karte. Die Erde zählt genau 1. */
  var ORTE = {
    mond:    { name: "Mond", art: "dem", g: 1.62,
      satz: "Der Mond hat nur ein Einundachtzigstel der Erdmasse. An seiner Oberfläche zieht er dich nur ein Sechstel so stark an wie die Erde. Deshalb konnten die Astronauten dort trotz ihrer schweren Anzüge weit springen." },
    merkur:  { name: "Merkur", art: "dem", g: 3.70,
      satz: "Merkur ist der kleinste Planet und hat nur 5,5 Prozent der Erdmasse. Er zieht dich deshalb nur gut ein Drittel so stark an wie die Erde." },
    venus:   { name: "Venus", art: "der", g: 8.87,
      satz: "Die Venus ist fast so groß und so schwer wie die Erde (82 Prozent der Masse, 95 Prozent des Durchmessers). Die Waage zeigt deshalb fast dasselbe wie zu Hause." },
    erde:    { name: "Erde", art: "der", g: NORM_G,
      satz: "Hier bist du zu Hause, die Waage zeigt dein gewohntes Gewicht. Wähle oben einen anderen Planeten, dann ändert sich die Zahl." },
    mars:    { name: "Mars", art: "dem", g: 3.71,
      satz: "Der Mars hat nur ein Zehntel der Erdmasse und gut den halben Durchmesser. An seiner Oberfläche zieht er dich deshalb nur 0,38-mal so stark an wie die Erde. Ein Sprung ginge dort gut zweieinhalbmal so hoch." },
    jupiter: { name: "Jupiter", art: "dem", g: 23.12,
      satz: "Jupiter hat 318-mal so viel Masse wie die Erde, ist aber auch elfmal so breit. An seiner Wolkenobergrenze bist du deshalb viel weiter vom Mittelpunkt entfernt, und er zieht dort nur etwa zweieinhalbmal so stark wie die Erde. Weil er sich sehr schnell dreht, bleibt am Äquator das 2,36-Fache. Das Aufstehen wäre so anstrengend, als hättest du dich selbst noch einmal auf den Schultern." },
    saturn:  { name: "Saturn", art: "dem", g: 8.96,
      satz: "Saturn hat 95-mal so viel Masse wie die Erde, ist aber auch gut neunmal so breit. An seiner Wolkenobergrenze zieht er deshalb kaum stärker als die Erde, und seine schnelle Drehung nimmt am Äquator noch etwas weg. Die Waage zeigt dort sogar weniger als zu Hause." },
    uranus:  { name: "Uranus", art: "dem", g: 8.69,
      satz: "Uranus hat 14,5-mal so viel Masse wie die Erde und den vierfachen Durchmesser. Beides hebt sich fast auf, an der Wolkenobergrenze zeigt die Waage etwas weniger als zu Hause." },
    neptun:  { name: "Neptun", art: "dem", g: 11.00,
      satz: "Neptun hat 17-mal so viel Masse wie die Erde und knapp den vierfachen Durchmesser. An seiner Wolkenobergrenze zieht er deshalb nur wenig stärker als die Erde." }
  };
  function faktor(ort) { return ORTE[ort].g / NORM_G; }
  var ERDBAHN_KM = 939.9e6;         // Kilometer pro Umlauf
  var SUED_GRENZE = -35;            // Sterne südlicher als diese Deklination
                                    // kommen in Mitteleuropa nicht (gut) über den Horizont
  var WOCHENTAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli",
    "August", "September", "Oktober", "November", "Dezember"];

  /* ---------- kleine Helfer ---------- */
  function $(id) { return document.getElementById(id); }

  /* Zahl deutsch schreiben, mit fester Zahl an Nachkommastellen */
  function zahl(x, stellen) {
    return x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
  }
  function datumLang(d) { return d.getDate() + ". " + MONATE[d.getMonth()] + " " + d.getFullYear(); }
  function datumKurz(d) { return d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear(); }

  /* ---------- Rechnung ---------- */

  /* Geburtstagsstern: Sein Licht ist ungefähr so lange unterwegs, wie du
     lebst. Unter allen Sternen, die höchstens ein Lichtjahr danebenliegen,
     gewinnt der hellste; Sterne, die man von Mitteleuropa aus sieht, gehen
     vor. Gibt es keinen, nimmt die Seite den nächstgelegenen. */
  function findeStern(alter) {
    var sterne = window.AUSWEIS_STERNE || [];
    if (!sterne.length || alter < sterne[0][0] - 1) return null;
    var nah = sterne.filter(function (s) { return Math.abs(s[0] - alter) <= 1; });
    var wahl;
    if (nah.length) {
      var sichtbar = nah.filter(function (s) { return s[4] >= SUED_GRENZE; });
      wahl = (sichtbar.length ? sichtbar : nah).reduce(function (a, b) { return b[1] < a[1] ? b : a; });
    } else {
      wahl = sterne.reduce(function (a, b) {
        return Math.abs(b[0] - alter) < Math.abs(a[0] - alter) ? b : a;
      });
    }
    return { lj: wahl[0], mag: wahl[1], name: wahl[2], bild: wahl[3], sued: wahl[4] < SUED_GRENZE };
  }

  /* alterOrt = Planet für das Alter, gewichtOrt = Himmelskörper für das Gewicht */
  function rechne(geburt, kg, heute, alterOrt, gewichtOrt) {
    var tage = (heute - geburt) / TAG_MS;
    var jahre = tage / ERD_JAHR;
    var umlauf = planet(alterOrt).tage;
    var dortJahre = tage / umlauf;
    var naechster = Math.floor(dortJahre) + 1;       // der wievielte Geburtstag dort kommt
    return {
      tage: tage,
      jahre: jahre,
      dortJahre: dortJahre,
      dortNr: naechster,
      dortTag: new Date(geburt.getTime() + naechster * umlauf * TAG_MS),
      dortKg: kg ? kg * faktor(gewichtOrt) : null,
      km: jahre * ERDBAHN_KM,
      stern: findeStern(jahre)
    };
  }

  function kmText(km) {
    if (km >= 1e9) return zahl(km / 1e9, km >= 1e10 ? 1 : 2) + " Mrd. km";
    return zahl(km / 1e6, 0) + " Mio. km";
  }

  /* Wann ist das Licht des Sterns aufgebrochen, verglichen mit der Geburt? */
  function sternSatz(e, heute) {
    var s = e.stern;
    var jahr = Math.floor(heute.getFullYear() + (heute.getMonth() + 0.5) / 12 - s.lj);
    var abstand = s.lj - e.jahre;                    // > 0: vor der Geburt aufgebrochen
    var wann;
    if (Math.abs(abstand) < 0.5) wann = "ziemlich genau zu deiner Geburt";
    else if (abstand > 0) wann = "etwa " + jahrWort(abstand) + " vor deiner Geburt";
    else wann = "als du etwa " + jahrWort(-abstand) + " alt warst";
    return "Sein Licht braucht " + zahl(s.lj, 1) + " Jahre bis zu uns. Was du heute von ihm siehst, ist um " +
      jahr + " aufgebrochen, " + wann + ".";
  }
  function jahrWort(x) {
    var n = Math.round(x);
    if (n < 1) return "ein halbes Jahr";
    return n === 1 ? "ein Jahr" : n + " Jahre";
  }

  /* ---------- Farben des Posters (aus css/teile/variablen.css) ----------
     Jede Farbwelt setzt dieselben Variablen --ausweis-* neu (Auswahl über
     data-ausweis-stil an der Zeichenfläche). Was sich außer den Farben
     unterscheidet, steht hier: nebel = Stärke der gerechneten Nebel im
     Hintergrund, staub = feine Sterne im Hintergrund, hell = helles Papier
     (dann kein Leuchten, das auf Weiß ausbrennt), bunt = Sterne der Karte in
     ihrer echten Farbe. */
  var STILE = {
    mitternacht: { nebel: 1, staub: 1, hell: false, bunt: true },
    gold:        { nebel: 0, staub: 0.35, hell: false, bunt: false },
    papier:      { nebel: 0, staub: 0, hell: true, bunt: true }
  };
  function farben(element) {
    var stil = getComputedStyle(element);
    function f(name) { return stil.getPropertyValue(name).trim(); }
    return {
      himmel: [f("--ausweis-himmel-1"), f("--ausweis-himmel-2"), f("--ausweis-himmel-3"),
        f("--ausweis-himmel-4"), f("--ausweis-himmel-5")],
      nebelBlau: f("--ausweis-nebel-blau"), nebelRosa: f("--ausweis-nebel-rosa"),
      nebelTuerkis: f("--ausweis-nebel-tuerkis"), nebelHell: f("--ausweis-nebel-hell"),
      text: f("--ausweis-text"), schwach: f("--ausweis-text-schwach"), linie: f("--ausweis-linie"),
      bahn: f("--ausweis-bahn"), gold: f("--ausweis-gold"), sonne: f("--ausweis-sonne"),
      karteMitte: f("--ausweis-karte-mitte"), karteRand: f("--ausweis-karte-rand"),
      karteLinie: f("--ausweis-karte-linie"), karteSchrift: f("--ausweis-karte-schrift"),
      karteGold: f("--ausweis-karte-gold"), karteStern: f("--ausweis-karte-stern"), milch: f("--ausweis-milch"),
      titel: f("--schrift-titel"), schrift: f("--schrift-text")
    };
  }

  /* Farbe (#rrggbb) in drei Zahlen 0–255 zerlegen */
  function rgb(farbe) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(farbe);
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }
  function durch(farbe, alpha) { return "rgba(" + rgb(farbe).join(",") + "," + alpha + ")"; }

  /* ---------- Zufall mit festem Startwert ----------
     Der Himmel der Karte ist gewürfelt, aber aus dem Geburtsdatum: Dieselbe
     Eingabe gibt immer dasselbe Bild, ein anderer Geburtstag einen anderen
     Himmel. (Verfahren „mulberry32“, gemeinfrei.) */
  function zufall(start) {
    var a = start >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Wolkiges Rauschen: Zufallswerte auf einem Gitter, dazwischen weich
     überblendet, in mehreren Größen übereinandergelegt. Ergebnis 0 bis 1. */
  function wolken(rnd) {
    var werte = new Float32Array(4096);
    for (var i = 0; i < 4096; i++) werte[i] = rnd();
    function eins(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      var a = werte[((xi & 63) << 6) | (yi & 63)], b = werte[(((xi + 1) & 63) << 6) | (yi & 63)];
      var c = werte[((xi & 63) << 6) | ((yi + 1) & 63)], d = werte[(((xi + 1) & 63) << 6) | ((yi + 1) & 63)];
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    }
    return function (x, y) {
      var summe = 0, staerke = 0.5, k;
      for (k = 0; k < 5; k++) { summe += staerke * eins(x, y); x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; staerke *= 0.5; }
      return summe / 0.96875;
    };
  }
  function stufe(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  /* ---------- Maße des Posters ----------
     Das Poster ist immer BREIT Punkte breit; die Höhe hängt vom Format ab
     (50 × 70 cm hat das Verhältnis 5 : 7, DIN A4 bis A0 hat 1 : 1,414).
     Gezeichnet wird mit einem Vergrößerungsfaktor: VORSCHAU für den
     Bildschirm, DRUCK für die Poster-Datei (4000 Bildpunkte breit, das sind
     bei 50 cm Breite gut 200 Punkte pro Zoll). */
  var BREIT = 1000;
  var FORMATE = { poster: 1400, din: 1414 };
  var VORSCHAU = 1.5, DRUCK = [4, 3, 2];      // DRUCK: der Reihe nach probieren, falls dem Gerät der Speicher fehlt
  var KARTE_R = 262;                          // Radius der Himmelskarte

  /* ---------- Hintergrund ----------
     Verlauf, in der Farbwelt „Mitternacht“ dazu gerechnete Nebel (kein Foto)
     und feiner Sternenstaub. Der Zufall dafür kommt aus dem Geburtsdatum.
     Die Nebel werden in halber Punktgröße gerechnet und weich vergrößert,
     deshalb kostet die große Poster-Datei kaum mehr Rechenzeit. */
  function maleGrund(ctx, H, F, stil, start) {
    var B = BREIT, i, g, rnd = zufall(start);
    g = ctx.createLinearGradient(0, 0, B * 0.6, H);
    g.addColorStop(0, F.himmel[0]); g.addColorStop(0.3, F.himmel[1]); g.addColorStop(0.55, F.himmel[2]);
    g.addColorStop(0.8, F.himmel[3]); g.addColorStop(1, F.himmel[4]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, B, H);

    var schraeg = -0.9 + (rnd() - 0.5) * 0.3, cs = Math.cos(schraeg), sn = Math.sin(schraeg);
    var versatz = (rnd() - 0.5) * 0.15 * H;
    if (stil.nebel > 0) {
      var nb = Math.ceil(B / 2), nh = Math.ceil(H / 2);
      var klein = document.createElement("canvas");
      klein.width = nb; klein.height = nh;
      var kctx = klein.getContext("2d"), bild = kctx.createImageData(nb, nh), d = bild.data;
      var w1 = wolken(rnd), w2 = wolken(rnd), w3 = wolken(rnd);
      var blau = rgb(F.nebelBlau), rosa = rgb(F.nebelRosa), tuerkis = rgb(F.nebelTuerkis), hell = rgb(F.nebelHell);
      var massstab = 330;
      for (var y = 0; y < nh; y++) {
        for (var x = 0; x < nb; x++) {
          var lx = x * 2, ly = y * 2;
          var px = lx / massstab, py = ly / massstab;
          var q = w2(px * 0.9 + 3, py * 0.9 + 7);                       // verbiegt die Wolken
          var n = w1(px + 1.6 * q, py + 1.6 * q + 2);
          var staub = w3(px * 1.9 + 9, py * 1.9 + 1);
          var quer = (-(lx - B / 2) * sn + (ly - H / 2) * cs - versatz) / (0.3 * H);
          var band = Math.exp(-quer * quer);
          var a = stufe(0.36, 0.78, n) * (0.22 + 0.78 * band) * (1 - 0.7 * stufe(0.5, 0.72, staub));
          var mr = stufe(0.38, 0.62, q), mt = stufe(0.62, 0.8, staub) * 0.6, glanz = a * a * a;
          var o = 4 * (y * nb + x);
          for (var kanal = 0; kanal < 3; kanal++) {
            var v = blau[kanal] + (rosa[kanal] - blau[kanal]) * mr;
            v += (tuerkis[kanal] - v) * mt;
            v += (hell[kanal] - v) * glanz;
            d[o + kanal] = v;
          }
          d[o + 3] = 255 * Math.min(1, a * 0.8 * stil.nebel);
        }
      }
      kctx.putImageData(bild, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.drawImage(klein, 0, 0, B, H);
      ctx.restore();
    }
    if (stil.staub > 0) {
      var sternFarben = ["255,255,255", "214,228,255", "190,208,255", "255,238,214", "255,214,180"];
      var anzahl = Math.round(B * H / 520 * stil.staub);
      for (i = 0; i < anzahl; i++) {
        var sx = rnd() * B, sy = rnd() * H;
        var qq = (-(sx - B / 2) * sn + (sy - H / 2) * cs - versatz) / (0.3 * H);
        if (rnd() > 0.3 + 0.7 * Math.exp(-qq * qq)) continue;
        var gross = Math.pow(rnd(), 9);
        ctx.fillStyle = "rgba(" + sternFarben[Math.floor(rnd() * 5)] + "," + Math.min(1, 0.2 + 0.45 * rnd() + gross).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(sx, sy, 0.28 + 0.8 * gross, 0, 2 * Math.PI); ctx.fill();
      }
    }
    if (!stil.hell) {
      /* Ränder abdunkeln, unten kräftiger (dort steht die meiste Schrift) */
      g = ctx.createRadialGradient(B / 2, H * 0.4, B * 0.3, B / 2, H * 0.4, H * 0.75);
      g.addColorStop(0, "rgba(2,3,12,0)"); g.addColorStop(1, "rgba(2,3,12,0.7)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, B, H);
      g = ctx.createLinearGradient(0, H * 0.62, 0, H);
      g.addColorStop(0, "rgba(2,3,12,0)"); g.addColorStop(0.3, "rgba(2,3,12,0.5)"); g.addColorStop(1, "rgba(2,3,12,0.7)");
      ctx.fillStyle = g; ctx.fillRect(0, H * 0.62, B, H * 0.38);
    }
  }

  /* ---------- Der echte Himmel der Geburt ----------
     Gerechnet mit js/himmel-rechnung.js (dieselbe Rechnung wie „Himmel heute
     Abend“), Sterne und Sternbilder aus js/himmel-katalog.js.
     Die Karte zeigt den ganzen Himmel über dem Ort: Mitte = senkrecht über
     dir, Rand = Horizont, Norden oben. Weil man nach oben schaut und nicht
     auf eine Landkarte, liegt Osten links. Abbildung „stereografisch“: Sie
     verzerrt die Figuren der Sternbilder nicht.
     Ergebnis: Orte in Einheiten des Kartenradius (x nach rechts, y nach unten). */
  var RAD = Math.PI / 180;
  function aufKarte(h, az) {
    var r = Math.tan((90 - h) / 2 * RAD);
    return [-r * Math.sin(az * RAD), -r * Math.cos(az * RAD)];
  }
  var himmelLager = null;
  function rechneHimmel(ms, ort) {
    var R = window.HimmelRechnung, K = window.HIMMEL_KATALOG;
    if (!R || !K) return null;
    var schluessel = ms + ":" + ort.lat + ":" + ort.lon;
    if (himmelLager && himmelLager.schluessel === schluessel) return himmelLager;
    var T = R.jahrhunderte(ms), sz = R.sternzeit(ms, ort), N = K.s.length, i;
    var pos = new Float32Array(2 * N);
    for (i = 0; i < N; i++) {
      var o = R.horizont(R.vonJ2000(K.s[i][0], K.s[i][1], T), sz, ort.lat);
      if (o.h < -0.6) { pos[2 * i] = NaN; continue; }
      var p = aufKarte(o.h, o.az);
      pos[2 * i] = p[0]; pos[2 * i + 1] = p[1];
    }
    function koerper(id, name) {
      var s = R.stand(id, ms, ort), q = aufKarte(Math.max(s.h, -80), s.az);
      return { id: id, name: name, h: s.h, x: q[0], y: q[1], mag: s.mag };
    }
    himmelLager = { schluessel: schluessel, ms: ms, ort: ort, pos: pos, sz: sz,
      planeten: [["merkur", "Merkur"], ["venus", "Venus"], ["mars", "Mars"], ["jupiter", "Jupiter"], ["saturn", "Saturn"]]
        .map(function (n) { return koerper(n[0], n[1]); }),
      mond: koerper("mond", "Mond"), sonne: koerper("sonne", "Sonne"), phase: R.phase(ms), scheiben: {} };
    return himmelLager;
  }

  /* Die Milchstraße aus dem Katalog (ein kleines Bild in galaktischen
     Koordinaten) einmal in Zahlen umwandeln */
  var milch = null;
  function ladeMilch(fertig) {
    var K = window.HIMMEL_KATALOG;
    if (!K || !K.milch) return;
    var b = new Image();
    b.onload = function () {
      var c = document.createElement("canvas"), x;
      c.width = b.width; c.height = b.height;
      x = c.getContext("2d"); x.drawImage(b, 0, 0);
      milch = { b: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
      fertig();
    };
    b.src = K.milch;
  }
  function vektor(ra, dec) { return [Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD)]; }
  function mal(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  /* Achsen der Milchstraße am Himmel: G3 = galaktischer Nordpol, G1 = Richtung Zentrum */
  var G3 = vektor(192.85948, 27.12825), G1 = vektor(266.40499, -28.93617);
  var G2 = [G3[1] * G1[2] - G3[2] * G1[1], G3[2] * G1[0] - G3[0] * G1[2], G3[0] * G1[1] - G3[1] * G1[0]];

  /* Grund der Himmelskarte: dunkle Scheibe, zum Horizont etwas heller, darin
     die Milchstraße dort, wo sie in diesem Moment wirklich stand. Punkt für
     Punkt gerechnet (n × n Punkte), danach weich vergrößert. */
  function baueScheibe(himmel, F, n) {
    var schluessel = n + F.karteMitte + F.karteRand + F.milch + (milch ? 1 : 0);
    if (himmel.scheiben[schluessel]) return himmel.scheiben[schluessel];
    var c = document.createElement("canvas");
    c.width = c.height = n;
    var ctx = c.getContext("2d"), bild = ctx.createImageData(n, n), d = bild.data;
    var s = himmel.sz * RAD, b = himmel.ort.lat * RAD;
    /* Matrix vom Himmel (Frühlingspunkt, Pol) zum Beobachter (Ost, Nord, oben) */
    var E = [[-Math.sin(s), Math.cos(s), 0], [-Math.sin(b) * Math.cos(s), -Math.sin(b) * Math.sin(s), Math.cos(b)],
      [Math.cos(b) * Math.cos(s), Math.cos(b) * Math.sin(s), Math.sin(b)]];
    function dreh(v) { return [mal(E[0], v), mal(E[1], v), mal(E[2], v)]; }
    var g1 = dreh(G1), g2 = dreh(G2), g3 = dreh(G3);
    var mitte = rgb(F.karteMitte), rand = rgb(F.karteRand), ton = rgb(F.milch), mw = milch, p = 0;
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++, p += 4) {
        var u = (x + 0.5) / n * 2.04 - 1.02, v = (y + 0.5) / n * 2.04 - 1.02, r = Math.sqrt(u * u + v * v);
        var t = Math.pow(Math.min(1, r), 2.2);
        var r0 = mitte[0] + (rand[0] - mitte[0]) * t, r1 = mitte[1] + (rand[1] - mitte[1]) * t, r2 = mitte[2] + (rand[2] - mitte[2]) * t;
        if (mw) {
          var h = Math.PI / 2 - 2 * Math.atan(r), az = Math.atan2(-u, -v);
          var o = Math.sin(az) * Math.cos(h), no = Math.cos(az) * Math.cos(h), ob = Math.sin(h);
          var gb = Math.asin(Math.max(-1, Math.min(1, o * g3[0] + no * g3[1] + ob * g3[2]))) / RAD;
          var my = (187.5 - 3.62 * gb) / 2 - 0.5;
          if (my > 0 && my < mw.h - 1) {
            var gl = Math.atan2(o * g2[0] + no * g2[1] + ob * g2[2], o * g1[0] + no * g1[1] + ob * g1[2]) / RAD;
            var mx = (650 - 3.556 * gl) / 2 - 0.5; if (mx < 0) mx += mw.b; if (mx >= mw.b) mx -= mw.b;
            var ix = mx | 0, iy = my | 0, fx = mx - ix, fy = my - iy, jx = (ix + 1) % mw.b;
            var A = 4 * (iy * mw.b + ix), Bb = 4 * (iy * mw.b + jx), Cc = A + 4 * mw.b, Dd = Bb + 4 * mw.b, m = mw.d;
            var licht = ((m[A] + m[A + 1] + m[A + 2]) * (1 - fx) * (1 - fy) + (m[Bb] + m[Bb + 1] + m[Bb + 2]) * fx * (1 - fy) +
              (m[Cc] + m[Cc + 1] + m[Cc + 2]) * (1 - fx) * fy + (m[Dd] + m[Dd + 1] + m[Dd + 2]) * fx * fy) / 765;
            licht = 1.5 * licht / (1 + 1.1 * licht);                 // helle Stellen dämpfen, sonst brennt das Zentrum aus
            r0 += ton[0] * licht; r1 += ton[1] * licht; r2 += ton[2] * licht;
          }
        }
        var rausch = ((x * 7 + y * 13 + (x * y) % 5) % 8) / 8;        // gegen sichtbare Farbstufen
        d[p] = r0 + rausch; d[p + 1] = r1 + rausch; d[p + 2] = r2 + rausch; d[p + 3] = 255;
      }
    }
    ctx.putImageData(bild, 0, 0);
    himmel.scheiben[schluessel] = c;
    return c;
  }

  /* Farbe eines Sterns nach seiner Temperatur (Spektralklasse O bis M) */
  var STERN_FARBEN = ["#a9c4ff", "#bfd2ff", "#e6edff", "#fdfbff", "#fff3d6", "#ffdfb4", "#ffc797"];
  var PLANET_FARBEN = { merkur: "#d6cfc6", venus: "#fff6d8", mars: "#ff9d70", jupiter: "#ffe6ba", saturn: "#f1dba4" };

  /* Vierzackiger Stern (Zierde und Markierung) */
  function zacken(ctx, x, y, r) {
    ctx.beginPath();
    for (var k = 0; k < 8; k++) {
      var w = k * Math.PI / 4, l = k % 2 ? r * 0.28 : r;
      ctx[k ? "lineTo" : "moveTo"](x + l * Math.sin(w), y - l * Math.cos(w));
    }
    ctx.closePath(); ctx.fill();
  }

  /* Mond mit der Phase des Tages. zurSonne = Richtung zur Sonne im Bild. */
  function zeichneMond(ctx, x, y, r, phase, zurSonne) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * Math.PI); ctx.fillStyle = "#1a2036"; ctx.fill();
    ctx.rotate(zurSonne);
    var c = Math.abs(Math.cos(phase.winkel * RAD));
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
    ctx.ellipse(0, 0, r * c, r, 0, Math.PI / 2, phase.hell < 0.5 ? -Math.PI / 2 : 1.5 * Math.PI, phase.hell < 0.5);
    ctx.closePath();
    ctx.save(); ctx.clip();
    if (bilder.mond) { ctx.rotate(-zurSonne); ctx.drawImage(bilder.mond, -r, -r, 2 * r, 2 * r); }
    else { ctx.fillStyle = "#e9e6dc"; ctx.fillRect(-r, -r, 2 * r, 2 * r); }
    ctx.restore();
    ctx.restore();
  }

  /* Die Himmelskarte: Scheibe, Sternbilder, Sterne, Mond und Planeten,
     Beschriftung, außen ein Ring mit Gradstrichen und Himmelsrichtungen.
     stern = Stern mit goldenem Ring (name, zusatz für die Beschriftung; nur
     wenn er über dem Horizont stand),
     fein = Kantenlänge der gerechneten Scheibe in Punkten, namen = Namen
     der Sternbilder dazuschreiben. */
  function zeichneKarte(ctx, F, stil, cx, cy, R, himmel, stern, fein, namen) {
    var K = window.HIMMEL_KATALOG, pos = himmel.pos, N = K.s.length, i, k, g;
    var belegt = [];                                  // schon beschriftete Flächen
    /* Text nur setzen, wenn der Platz frei ist und in der Scheibe liegt */
    function schild(text, x, y, schriftart, farbe, wo, muss) {
      ctx.font = schriftart;
      var b = ctx.measureText(text).width, h = parseFloat(/(\d+(\.\d+)?)px/.exec(schriftart)[1]);
      var links = wo === "mitte" ? x - b / 2 : x, oben = y - h * 0.8, e, q;
      var ecken = [[links, oben], [links + b, oben], [links, oben + h], [links + b, oben + h]];
      for (e = 0; e < 4; e++) if (Math.pow(ecken[e][0] - cx, 2) + Math.pow(ecken[e][1] - cy, 2) > Math.pow(R - 5, 2)) return false;
      for (e = 0; e < belegt.length && !muss; e++) {
        q = belegt[e];
        if (links < q[0] + q[2] + q[4] && links + b + q[4] > q[0] && oben < q[1] + q[3] + q[4] * 0.6 && oben + h + q[4] * 0.6 > q[1]) return false;
      }
      belegt.push([links, oben, b, h, 9]);          // 9 = Abstand, den andere Schrift halten muss
      ctx.fillStyle = farbe; ctx.textAlign = "left";
      ctx.fillText(text, links, y);
      return true;
    }
    /* rechts neben einen Punkt schreiben, wenn dort kein Platz ist: links, darüber, darunter */
    function nebenan(text, x, y, abstand, schriftart, farbe) {
      ctx.font = schriftart;
      var b = ctx.measureText(text).width;
      return schild(text, x + abstand, y + 3.5, schriftart, farbe) || schild(text, x - abstand - b, y + 3.5, schriftart, farbe) ||
        schild(text, x, y - abstand - 2, schriftart, farbe, "mitte") || schild(text, x, y + abstand + 10, schriftart, farbe, "mitte");
    }

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(baueScheibe(himmel, F, fein), cx - R * 1.02, cy - R * 1.02, R * 2.04, R * 2.04);

    /* Sternbilder: feine Linien zwischen den Sternen */
    ctx.strokeStyle = F.karteLinie; ctx.lineWidth = 0.7; ctx.lineJoin = "round";
    ctx.beginPath();
    K.linien.forEach(function (bild) {
      bild[2].forEach(function (zug) {
        for (k = 1; k < zug.length; k++) {
          var a = zug[k - 1], b = zug[k];
          if (isNaN(pos[2 * a]) || isNaN(pos[2 * b])) continue;
          ctx.moveTo(cx + R * pos[2 * a], cy + R * pos[2 * a + 1]);
          ctx.lineTo(cx + R * pos[2 * b], cy + R * pos[2 * b + 1]);
        }
      });
    });
    ctx.stroke();

    /* Sterne: je heller, desto größer; die hellsten mit Schein und Strahlen */
    for (i = N - 1; i >= 0; i--) {
      var s = K.s[i], mag = s[2];
      if (mag > 5.8 || isNaN(pos[2 * i])) continue;
      var x = cx + R * pos[2 * i], y = cy + R * pos[2 * i + 1];
      var r = (0.42 + 3.3 * Math.exp(-0.5 * (mag + 1.5))) * R / 290;
      var farbe = stil.bunt ? STERN_FARBEN[s[3]] || STERN_FARBEN[3] : F.karteStern;
      if (mag < 1.6) {
        g = ctx.createRadialGradient(x, y, 0, x, y, r * 5.5);
        g.addColorStop(0, durch(farbe, 0.4)); g.addColorStop(0.3, durch(farbe, 0.12)); g.addColorStop(1, durch(farbe, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 5.5, 0, 2 * Math.PI); ctx.fill();
        var lang = r * 6.5;
        for (k = 0; k < 2; k++) {
          g = k ? ctx.createLinearGradient(x, y - lang, x, y + lang) : ctx.createLinearGradient(x - lang, y, x + lang, y);
          g.addColorStop(0, durch(farbe, 0)); g.addColorStop(0.5, durch(farbe, 0.75)); g.addColorStop(1, durch(farbe, 0));
          ctx.fillStyle = g;
          if (k) ctx.fillRect(x - 0.3, y - lang, 0.6, 2 * lang); else ctx.fillRect(x - lang, y - 0.3, 2 * lang, 0.6);
        }
      }
      ctx.globalAlpha = Math.max(0.5, Math.min(1, 1.35 - 0.15 * mag));
      ctx.fillStyle = farbe;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = 1;
    }

    /* Mond, Planeten, Sonne (wenn sie über dem Horizont standen) */
    var klein = "500 10px " + F.schrift, kursiv = "italic 500 11px " + F.schrift;
    var m = himmel.mond, so = himmel.sonne;
    if (so.h > 0) {
      var sx = cx + R * so.x, sy = cy + R * so.y;
      g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 34);
      g.addColorStop(0, durch(F.sonne, 0.55)); g.addColorStop(1, durch(F.sonne, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 34, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = F.sonne; ctx.beginPath(); ctx.arc(sx, sy, 7, 0, 2 * Math.PI); ctx.fill();
      nebenan("Sonne", sx, sy, 12, kursiv, F.karteGold);
    }
    if (m.h > 0) {
      var mx = cx + R * m.x, my = cy + R * m.y;
      zeichneMond(ctx, mx, my, 9, himmel.phase, Math.atan2(so.y - m.y, so.x - m.x));
      belegt.push([mx - 10, my - 10, 20, 20, 1]);
      nebenan("Mond", mx, my, 13, kursiv, F.karteGold);
    }
    himmel.planeten.forEach(function (p) {
      if (p.h <= 0) return;
      var px = cx + R * p.x, py = cy + R * p.y;
      ctx.fillStyle = PLANET_FARBEN[p.id];
      ctx.beginPath(); ctx.arc(px, py, 3.1, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = F.karteGold; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(px, py, 5.6, 0, 2 * Math.PI); ctx.stroke();
      belegt.push([px - 6, py - 6, 12, 12, 1]);
      nebenan(p.name, px, py, 9, kursiv, F.karteGold);
    });

    /* Geburtstagsstern: goldener Ring mit vier Strichen */
    var treffer = false;
    if (stern) {
      for (i = 0; i < N; i++) if (K.s[i][6] === stern.name) break;
      if (i < N && !isNaN(pos[2 * i]) && pos[2 * i] * pos[2 * i] + pos[2 * i + 1] * pos[2 * i + 1] < 0.93) {
        var gx = cx + R * pos[2 * i], gy = cy + R * pos[2 * i + 1];
        ctx.strokeStyle = F.karteGold; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(gx, gy, 8, 0, 2 * Math.PI);
        for (k = 0; k < 4; k++) {
          var w = k * Math.PI / 2;
          ctx.moveTo(gx + 8 * Math.cos(w), gy + 8 * Math.sin(w)); ctx.lineTo(gx + 13 * Math.cos(w), gy + 13 * Math.sin(w));
        }
        ctx.stroke();
        belegt.push([gx - 13, gy - 13, 26, 26, 1]);
        treffer = true;
        if (!nebenan(stern.name + stern.zusatz, gx, gy, 17, "italic 600 11.5px " + F.schrift, F.karteGold))
          nebenan(stern.name, gx, gy, 17, "italic 600 11.5px " + F.schrift, F.karteGold);
      }
    }

    /* Namen: erst die hellsten Sterne, dann die Sternbilder */
    for (i = 0; i < N && K.s[i][2] < 1.6; i++) {
      if (!K.s[i][6] || isNaN(pos[2 * i]) || (stern && K.s[i][6] === stern.name)) continue;
      nebenan(K.s[i][6], cx + R * pos[2 * i], cy + R * pos[2 * i + 1], 7, klein, F.karteSchrift);
    }
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = "1.6px";
    K.linien.forEach(function (bild) {
      var sx2 = 0, sy2 = 0, n = 0, alle = 0;
      bild[2].forEach(function (zug) {
        zug.forEach(function (j) {
          alle++;
          if (!isNaN(pos[2 * j])) { sx2 += pos[2 * j]; sy2 += pos[2 * j + 1]; n++; }
        });
      });
      if (n < alle * 0.75) return;                    // halb untergegangene Sternbilder nicht benennen
      if (namen) schild(bild[0].toUpperCase(), cx + R * sx2 / n, cy + R * sy2 / n + 3, "500 7.5px " + F.schrift, F.karteSchrift, "mitte");
    });
    ctx.restore();
    ctx.restore();

    /* Ring: zwei goldene Kreise, dazwischen Gradstriche, außen N, O, S, W */
    ctx.strokeStyle = F.gold;
    ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
    ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(cx, cy, R + 13, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath();
    for (k = 0; k < 120; k++) {
      var wk = k * 3 * RAD, lang2 = k % 10 === 0 ? 13 : k % 5 === 0 ? 8.5 : 4.5;
      ctx.moveTo(cx + R * Math.sin(wk), cy - R * Math.cos(wk));
      ctx.lineTo(cx + (R + lang2) * Math.sin(wk), cy - (R + lang2) * Math.cos(wk));
    }
    ctx.lineWidth = 0.7; ctx.stroke();
    ctx.fillStyle = F.gold; ctx.textAlign = "center";
    [["N", 0, -1], ["O", -1, 0], ["S", 0, 1], ["W", 1, 0]].forEach(function (r4) {
      schreib(ctx, r4[0], cx + r4[1] * (R + 28), cy + r4[2] * (R + 28) + 5.5, 600, 15, F.titel);
    });
    ctx.textAlign = "left";
    return treffer;
  }

  /* ---------- Sonnensystem ----------
     Wo standen die Planeten an einem Tag? Bahnelemente von E. M. Standish
     (JPL, ssd.jpl.nasa.gov/planets/approx_pos.html, gültig 1800–2050,
     dieselben Zahlen wie in js/himmel-rechnung.js): mittlere Länge L und
     Länge des Perihels (jeweils Wert für das Jahr 2000 und Änderung je
     Jahrhundert, in Grad), dazu die Exzentrizität e. Die Neigung der Bahnen
     (höchstens 7°) spielt für das Bild keine Rolle.
     tage = Umlaufzeit in Tagen (NASA Planetary Fact Sheets), für das Alter
     auf jedem Planeten im Fuß der Karte.
     Auf der Karte: r = Bahnradius, g = Größe des Planeten in Punkten. Beides
     ist NICHT maßstäblich (sonst wären die inneren Planeten unsichtbar),
     Reihenfolge und Richtung von der Sonne aus stimmen. */
  var PLANETEN = [
    { id: "merkur", name: "Merkur", tage: 87.969,  e: 0.20563593, L: [252.25032350, 149472.67411175], p: [77.45779628, 0.16047689],   r: 46,  g: 6 },
    { id: "venus", name: "Venus", tage: 224.701,   e: 0.00677672, L: [181.97909950, 58517.81538729],  p: [131.60246718, 0.00268329],  r: 68,  g: 9 },
    { id: "erde", name: "Erde", tage: 365.256,    e: 0.01671123, L: [100.46457166, 35999.37244981],  p: [102.93768193, 0.32327364],  r: 92,  g: 9.5 },
    { id: "mars", name: "Mars", tage: 686.98,    e: 0.09339410, L: [-4.55343205, 19140.30268499],   p: [-23.94362959, 0.44441088],  r: 116, g: 7.5 },
    { id: "jupiter", name: "Jupiter", tage: 4332.589, e: 0.04838624, L: [34.39644051, 3034.74612775],    p: [14.72847983, 0.21252668],   r: 146, g: 19 },
    { id: "saturn", name: "Saturn", tage: 10759.22,  e: 0.05386179, L: [49.95424423, 1222.49362201],    p: [92.59887831, -0.41897216],  r: 180, g: 15 },
    { id: "uranus", name: "Uranus", tage: 30685.4,  e: 0.04725744, L: [313.23810451, 428.48202785],    p: [170.95427630, 0.40805281],  r: 208, g: 11.5 },
    { id: "neptun", name: "Neptun", tage: 60189,  e: 0.00859048, L: [-55.12002969, 218.45945325],    p: [44.96476227, -0.32241464],  r: 234, g: 11 }
  ];
    var SONNE_G = 11;                 // Größe der Sonne in Punkten

  function planet(id) { return PLANETEN.filter(function (p) { return p.id === id; })[0]; }

  /* Länge eines Planeten auf seiner Bahn (Grad, von der Sonne aus gesehen) */
  function bahnLaenge(p, datum) {
    var T = (datum.getTime() / TAG_MS + 2440587.5 - 2451545.0) / 36525;     // Jahrhunderte seit 2000
    var peri = p.p[0] + p.p[1] * T;
    var M = ((p.L[0] + p.L[1] * T - peri) % 360) * Math.PI / 180;
    var E = M, k;
    for (k = 0; k < 8; k++) E += (M - E + p.e * Math.sin(E)) / (1 - p.e * Math.cos(E));   // Kepler-Gleichung
    var wahr = 2 * Math.atan2(Math.sqrt(1 + p.e) * Math.sin(E / 2), Math.sqrt(1 - p.e) * Math.cos(E / 2));
    return ((wahr * 180 / Math.PI + peri) % 360 + 360) % 360;
  }

  /* Planetenbilder (js/ausweis-bilder.js) laden; fertig() nach jedem Bild */
  var bilder = {};
  function ladeBilder(fertig) {
    var quelle = window.AUSWEIS_BILDER || {};
    Object.keys(quelle).forEach(function (name) {
      var b = new Image();
      b.onload = function () { bilder[name] = b; fertig(); };
      b.src = quelle[name];
    });
  }

  /* Saturnring: halbe Ellipsen in mehreren Streifen, hinten = obere Hälfte */
  function zeichneRing(ctx, x, y, g, vorne) {
    var streifen = [[2.27, 2.03, "rgba(196,178,150,0.55)"], [1.95, 1.53, "rgba(226,208,172,0.85)"], [1.5, 1.24, "rgba(150,135,115,0.45)"]];
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-0.3);
    streifen.forEach(function (s) {
      ctx.beginPath();
      ctx.ellipse(0, 0, g * s[0], g * s[0] * 0.3, 0, vorne ? 0 : Math.PI, vorne ? Math.PI : 2 * Math.PI, false);
      ctx.ellipse(0, 0, g * s[1], g * s[1] * 0.3, 0, vorne ? Math.PI : 2 * Math.PI, vorne ? 0 : Math.PI, true);
      ctx.closePath();
      ctx.fillStyle = s[2]; ctx.fill();
    });
    ctx.restore();
  }

  function zeichnePlanet(ctx, p, x, y, g, mx, my) {
    var dx = x - mx, dy = y - my, lang = Math.sqrt(dx * dx + dy * dy) || 1, grad;
    dx /= lang; dy /= lang;
    if (p.id === "saturn") zeichneRing(ctx, x, y, g, false);
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, g, 0, 2 * Math.PI); ctx.clip();
    if (bilder[p.id]) ctx.drawImage(bilder[p.id], x - g * 1.03, y - g * 1.03, g * 2.06, g * 2.06);
    else { ctx.fillStyle = "#8e96b8"; ctx.fill(); }
    /* Nachtseite: Schatten auf der Seite, die von der Sonne wegzeigt */
    grad = ctx.createLinearGradient(x - dx * g, y - dy * g, x + dx * g, y + dy * g);
    grad.addColorStop(0, "rgba(2,3,14,0)"); grad.addColorStop(0.42, "rgba(2,3,14,0.12)");
    grad.addColorStop(0.7, "rgba(2,3,14,0.72)"); grad.addColorStop(1, "rgba(2,3,14,0.94)");
    ctx.fillStyle = grad; ctx.fillRect(x - g, y - g, 2 * g, 2 * g);
    ctx.restore();
    if (p.id === "saturn") zeichneRing(ctx, x, y, g, true);
  }

  /* Das Sonnensystem des Geburtstags, schräg von oben gesehen, über die
     ganze Breite des Posters. mx/my = Sonne, ms = Größe, neigung = wie flach
     man auf die Bahnen schaut. Die vordere Hälfte jeder Bahn ist kräftiger
     gezeichnet als die hintere (Tiefe), hinter jedem Planeten liegt ein
     Schweif auf dem Stück Bahn, das er zuletzt durchlaufen hat (alle
     Planeten laufen gegen den Uhrzeigersinn), zwischen Mars und Jupiter der
     Asteroidengürtel. start = Zufallszahl für den Gürtel, obenGrenze = höher
     und untenGrenze = tiefer darf kein Name stehen (dort steht andere Schrift). */
  var PLANET_TON = { merkur: "#b9b2a8", venus: "#e8cf9a", erde: "#7fb2ff", mars: "#ff8a5c", jupiter: "#e6c39a",
    saturn: "#ecd9a6", uranus: "#9fe3e6", neptun: "#6f8dff" };
  function zeichneSystem(ctx, F, stil, mx, my, ms, neigung, datum, start, obenGrenze, untenGrenze) {
    var g, k, sg = SONNE_G * Math.pow(ms, 0.8), rnd = zufall(start + 77);
    function ort(r, w) { return [mx + r * ms * Math.cos(w), my - r * ms * neigung * Math.sin(w)]; }
    /* Schein der Sonne über das innere System */
    if (!stil.hell) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(mx, my); ctx.scale(1, 0.55);
      g = ctx.createRadialGradient(0, 0, 0, 0, 0, 190 * ms);
      g.addColorStop(0, "rgba(255,206,120,0.6)"); g.addColorStop(0.1, "rgba(255,160,70,0.3)");
      g.addColorStop(0.4, "rgba(255,120,70,0.07)"); g.addColorStop(1, "rgba(255,120,80,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 190 * ms, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
    }
    /* Bahnen: hinten (obere Hälfte) zart, vorn kräftiger */
    PLANETEN.forEach(function (p) {
      var farbe = p.id === "erde" ? F.gold : F.bahn;
      ctx.strokeStyle = farbe;
      ctx.globalAlpha = p.id === "erde" ? 0.5 : 0.55; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.ellipse(mx, my, p.r * ms, p.r * ms * neigung, 0, Math.PI, 2 * Math.PI); ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = p.id === "erde" ? 1.1 : 0.9;
      ctx.beginPath(); ctx.ellipse(mx, my, p.r * ms, p.r * ms * neigung, 0, 0, Math.PI); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    /* Asteroidengürtel: viele kleine Punkte zwischen Mars und Jupiter */
    for (k = 0; k < 420; k++) {
      var q = ort(126 + 10 * (rnd() + rnd() - 1), rnd() * 2 * Math.PI);
      ctx.fillStyle = durch(F.gold, (0.18 + 0.4 * rnd()) * (q[1] > my ? 1 : 0.6));
      ctx.beginPath(); ctx.arc(q[0], q[1], 0.35 + 0.55 * rnd(), 0, 2 * Math.PI); ctx.fill();
    }
    /* Sonne und Planeten von hinten nach vorn */
    var koerper = PLANETEN.map(function (p) {
      var w = bahnLaenge(p, datum) * Math.PI / 180, o = ort(p.r, w);
      return { p: p, w: w, x: o[0], y: o[1], g: p.g * Math.pow(ms, 0.8) };
    });
    /* Schweife: 34 kurze Stücke, zum Planeten hin kräftiger und breiter */
    ctx.lineCap = "round";
    koerper.forEach(function (c) {
      var lang = 0.95 - 0.0022 * c.p.r, teile = 34;                    // innen längere Bögen als außen
      for (k = 0; k < teile; k++) {
        var a = ort(c.p.r, c.w - lang * (1 - k / teile)), b = ort(c.p.r, c.w - lang * (1 - (k + 1) / teile));
        ctx.strokeStyle = durch(PLANET_TON[c.p.id], (stil.hell ? 0.75 : 0.6) * Math.pow((k + 1) / teile, 1.6));
        ctx.lineWidth = 0.8 + 2.2 * (k + 1) / teile * Math.min(1, c.g / 14);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    });
    ctx.lineCap = "butt";
    var alle = koerper.concat([{ sonne: true, y: my }]);
    alle.sort(function (a, b) { return a.y - b.y; });
    alle.forEach(function (c) {
      if (c.sonne) {
        if (bilder.sonne) ctx.drawImage(bilder.sonne, mx - sg * 1.25, my - sg * 1.25, sg * 2.5, sg * 2.5);
        else { ctx.fillStyle = F.sonne; ctx.beginPath(); ctx.arc(mx, my, sg, 0, 2 * Math.PI); ctx.fill(); }
        if (!stil.hell) {                                               // heller Kern
          ctx.save(); ctx.globalCompositeOperation = "lighter";
          g = ctx.createRadialGradient(mx, my, 0, mx, my, sg * 1.7);
          g.addColorStop(0, "rgba(255,244,214,0.55)"); g.addColorStop(0.55, "rgba(255,200,120,0.2)"); g.addColorStop(1, "rgba(255,170,90,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, sg * 1.7, 0, 2 * Math.PI); ctx.fill();
          ctx.restore();
        }
        return;
      }
      if (!stil.hell) {                                                 // zarter Lichthof in der Farbe des Planeten
        g = ctx.createRadialGradient(c.x, c.y, c.g * 0.8, c.x, c.y, c.g * 2.4);
        g.addColorStop(0, durch(PLANET_TON[c.p.id], 0.3)); g.addColorStop(1, durch(PLANET_TON[c.p.id], 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, c.g * 2.4, 0, 2 * Math.PI); ctx.fill();
      }
      zeichnePlanet(ctx, c.p, c.x, c.y, c.g, mx, my);
    });
    /* Namen unter den Planeten (zuletzt, damit nichts die Schrift verdeckt);
       steht schon ein Name an der Stelle, kommt der nächste über seinen Planeten */
    var belegt = [];
    ctx.textAlign = "center";
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = "1.4px";
    koerper.slice().sort(function (a, b) { return b.g - a.g; }).forEach(function (c) {
      var erde = c.p.id === "erde", text = c.p.name.toUpperCase(), halb = text.length * 4.2;
      if (erde) {
        ctx.strokeStyle = F.gold; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(c.x, c.y, c.g + 4, 0, 2 * Math.PI); ctx.stroke();
      }
      var extra = (c.p.id === "saturn" ? c.g * 0.5 : 0) + (erde ? 4 : 0);
      var unten = c.y + c.g + extra + 13, oben = c.y - c.g - extra - 6, y = unten, e2;
      function frei(yy) {
        if (Math.abs(c.x - mx) < halb + sg && Math.abs(yy - 4 - my) < sg + 6) return false;       // nicht über die Sonne
        for (e2 = 0; e2 < belegt.length; e2++) if (Math.abs(belegt[e2][0] - c.x) < belegt[e2][2] + halb + 4 && Math.abs(belegt[e2][1] - yy) < 11) return false;
        for (e2 = 0; e2 < koerper.length; e2++) {
          var o = koerper[e2];
          if (o !== c && Math.abs(o.x - c.x) < halb + o.g && Math.abs(o.y - (yy - 4)) < o.g + 6) return false;
        }
        return true;
      }
      if (unten > untenGrenze || !frei(unten)) { if (oben > obenGrenze && frei(oben)) y = oben; else return; }
      belegt.push([c.x, y, halb]);
      ctx.fillStyle = erde ? F.gold : F.schwach;
      schreib(ctx, text, c.x, y, erde ? 600 : 500, 9, F.schrift);
    });
    ctx.restore();
    ctx.textAlign = "left";
  }

  /* ---------- Schrift ---------- */

  /* Text schreiben und so weit verkleinern, dass er in die Breite passt */
  function schreib(ctx, text, x, y, gewicht, groesse, familie, breite) {
    var g = groesse;
    do {
      ctx.font = gewicht + " " + g + "px " + familie;
      g -= 1;
    } while (breite && ctx.measureText(text).width > breite && g > 7);
    ctx.fillText(text, x, y);
  }
  /* Kleine goldene Überschrift in Großbuchstaben, gesperrt */
  function etikett(ctx, F, text, x, y, groesse, breite, sperrung) {
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = (sperrung || 1.8) + "px";
    ctx.fillStyle = F.gold;
    schreib(ctx, text.toUpperCase(), x, y, 600, groesse, F.schrift, breite);
    ctx.restore();
  }
  /* Feine Linie, die zu beiden Enden ausläuft, mit einem Stern in der Mitte */
  function zierlinie(ctx, F, y, halb, ohneStern) {
    var g = ctx.createLinearGradient(BREIT / 2 - halb, 0, BREIT / 2 + halb, 0);
    g.addColorStop(0, durch(F.gold, 0)); g.addColorStop(0.25, durch(F.gold, 0.8));
    g.addColorStop(0.75, durch(F.gold, 0.8)); g.addColorStop(1, durch(F.gold, 0));
    ctx.fillStyle = g;
    if (ohneStern) { ctx.fillRect(BREIT / 2 - halb, y - 0.4, 2 * halb, 0.8); return; }
    ctx.fillRect(BREIT / 2 - halb, y - 0.4, halb - 14, 0.8);
    ctx.fillRect(BREIT / 2 + 14, y - 0.4, halb - 14, 0.8);
    ctx.fillStyle = F.gold;
    zacken(ctx, BREIT / 2, y, 7);
  }

  /* Eine der vier Angaben: Überschrift, großer Wert, Zeile darunter (mittig) */
  function zeichneAngabe(ctx, F, x, y, breite, titel, wert, zusatz) {
    ctx.textAlign = "center";
    etikett(ctx, F, titel, x, y, 11, breite, 1.4);
    ctx.fillStyle = F.text;
    schreib(ctx, wert, x, y + 40, 600, 31, F.titel, breite);
    ctx.fillStyle = F.schwach;
    schreib(ctx, zusatz, x, y + 62, 400, 13, F.schrift, breite);
    ctx.textAlign = "left";
  }

  /* ---------- Das ganze Poster ----------
     d = alles, was darauf steht (siehe neu() in start). S = Vergrößerung,
     grund = fertig gezeichneter Hintergrund (nur in der Vorschau, sonst wird
     er direkt gemalt). */
  function zeichne(canvas, d, S, grund) {
    var B = BREIT, H = d.H, e = d.e, g, i;
    var mehr = H - 1400;                              // DIN ist etwas höher: Luft verteilen
    if (canvas.width !== Math.round(B * S) || canvas.height !== Math.round(H * S)) { canvas.width = Math.round(B * S); canvas.height = Math.round(H * S); }
    var ctx = canvas.getContext("2d");
    var F = d.F, stil = d.stil;
    ctx.setTransform(S, 0, 0, S, 0, 0);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    if (grund) ctx.drawImage(grund, 0, 0, B, H); else maleGrund(ctx, H, F, stil, d.start);

    /* Rahmen: zwei feine Linien, in den Ecken je ein Stern */
    ctx.strokeStyle = F.gold;
    ctx.lineWidth = 1.4; ctx.strokeRect(24, 24, B - 48, H - 48);
    ctx.lineWidth = 0.6; ctx.strokeRect(32, 32, B - 64, H - 64);
    ctx.fillStyle = F.gold;
    [[48, 48], [B - 48, 48], [48, H - 48], [B - 48, H - 48]].forEach(function (p) { zacken(ctx, p[0], p[1], 6.5); });

    /* Kopf: Titel, Name, Zeile zur Geburt */
    ctx.textAlign = "center";
    etikett(ctx, F, d.kopf || d.anlass.kopf, B / 2 + 3, 88, 15, B - 260, 7);
    zierlinie(ctx, F, 106, 150);
    ctx.fillStyle = F.text;
    schreib(ctx, d.name || "Erdling", B / 2, 164, 700, 56, F.titel, B - 200);
    ctx.fillStyle = F.schwach;
    schreib(ctx, d.zeigeDatum ? d.anlass.mit + datumLang(d.geburt) : d.anlass.ohne, B / 2, 196, "italic 400", 18, F.schrift);
    if (d.beispiel) {
      ctx.textAlign = "right";
      etikett(ctx, F, "Beispiel", B - 66, 70, 12, 0, 2.5);
    }

    /* Himmelskarte */
    var cy = 510 + mehr * 0.4;
    var markiert = false, marke = markierung(d);
    if (!stil.hell) {                                 // zarter Lichthof um die Karte
      g = ctx.createRadialGradient(B / 2, cy, KARTE_R, B / 2, cy, KARTE_R + 90);
      g.addColorStop(0, durch(F.milch, 0.3)); g.addColorStop(0.3, durch(F.milch, 0.1)); g.addColorStop(1, durch(F.milch, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(B / 2, cy, KARTE_R + 90, 0, 2 * Math.PI); ctx.fill();
    }
    if (d.himmel) markiert = zeichneKarte(ctx, F, stil, B / 2, cy, KARTE_R, d.himmel, marke, S > 2 ? 900 : 520, d.bildNamen);
    ctx.textAlign = "center";
    var uy = cy + KARTE_R + 62;
    etikett(ctx, F, "Der Himmel über " + (d.ort.name || "Mitteleuropa"), B / 2, uy, 14, B - 240, 3);
    ctx.fillStyle = F.schwach;
    var wo = zahl(Math.abs(d.ort.lat), 2) + "° " + (d.ort.lat < 0 ? "S" : "N") + " · " + zahl(Math.abs(d.ort.lon), 2) + "° " + (d.ort.lon < 0 ? "W" : "O");
    schreib(ctx, (d.zeigeDatum ? datumLang(d.geburt) + ", " : (d.anlass !== ANLAESSE.geburt ? "an diesem Tag, " : d.uhrGewaehlt ? "bei deiner Geburt, " : "am Abend deiner Geburt, ")) + d.uhr + " Uhr · " + wo,
      B / 2, uy + 25, "italic 400", 15, F.schrift, B - 240);

    /* links und rechts unter der Karte: Mond und Wochentag der Geburt */
    var my0 = cy + 132;
    if (d.himmel) {
      var ph = d.himmel.phase, zu = ph.winkel < 180;
      ctx.textAlign = "center";
      etikett(ctx, F, d.anlass.bes + " Mond", 138, my0, 11, 170, 1.8);
      /* zunehmend ist bei uns die rechte Seite hell, südlich des Äquators die linke */
      zeichneMond(ctx, 138, my0 + 36, 21, ph, (zu ? 0 : Math.PI) + (d.ort.lat < 0 ? Math.PI : 0));
      ctx.strokeStyle = durch(F.gold, 0.7); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(138, my0 + 36, 25.5, 0, 2 * Math.PI); ctx.stroke();
      ctx.fillStyle = F.text;
      var mittig = ph.hell < 0.03 || ph.hell > 0.97, wie = zu ? "zunehmend" : "abnehmend";
      schreib(ctx, ph.hell < 0.03 ? "Neumond" : ph.hell > 0.97 ? "Vollmond" : ph.hell > 0.43 && ph.hell < 0.57 ? "Halbmond"
        : ph.hell < 0.5 ? "Mondsichel" : "Dreiviertelmond", 138, my0 + 86, 600, 19, F.titel, 170);
      ctx.fillStyle = F.schwach;
      schreib(ctx, mittig ? zahl(ph.hell * 100, 0) + " % beleuchtet" : wie + ", " + zahl(ph.hell * 100, 0) + " % hell", 138, my0 + 106, 400, 13, F.schrift, 170);
    }
    ctx.textAlign = "center";
    etikett(ctx, F, d.anlass.bes + " Wochentag", B - 138, my0, 11, 170, 1.8);
    ctx.strokeStyle = durch(F.gold, 0.7); ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(B - 138, my0 + 36, 25.5, 0, 2 * Math.PI); ctx.stroke();
    ctx.fillStyle = F.gold;
    schreib(ctx, WOCHENTAGE[d.geburt.getDay()].slice(0, 2), B - 138, my0 + 43.5, 600, 21, F.titel);
    ctx.fillStyle = F.text;
    schreib(ctx, WOCHENTAGE[d.geburt.getDay()], B - 138, my0 + 86, 600, 19, F.titel, 170);
    ctx.fillStyle = F.schwach;
    var tagNr = Math.round((d.geburt - new Date(d.geburt.getFullYear(), 0, 1, 12)) / TAG_MS) + 1;
    schreib(ctx, "der " + tagNr + ". Tag des Jahres", B - 138, my0 + 106, 400, 13, F.schrift, 170);
    ctx.textAlign = "left";

    /* vier Angaben */
    var ay = 910 + mehr * 0.7;
    zierlinie(ctx, F, ay - 28, 400, true);
    var spalte = (B - 120) / 4;
    var angaben = d.felder.map(function (id) { return ANGABEN[id].feld(d); });
    angaben.forEach(function (a, n) {
      zeichneAngabe(ctx, F, 60 + spalte * (n + 0.5), ay, spalte - 22, a[0], a[1], a[2]);
      if (n) { ctx.fillStyle = durch(F.gold, 0.35); ctx.fillRect(60 + spalte * n, ay - 10, 0.8, 76); }
    });
    zierlinie(ctx, F, ay + 88, 400, true);

    /* Sonnensystem des Geburtstags über die ganze Breite */
    var by = ay + 112;
    ctx.textAlign = "center";
    etikett(ctx, F, "Das Sonnensystem an " + d.anlass.tag, B / 2, by, 11, 600, 2.2);
    ctx.textAlign = "left";
    zeichneSystem(ctx, F, stil, B / 2, by + 104, 1.42, 0.25, d.geburt, d.start, by + 14, by + 198);

    /* Alter auf jedem Planeten: acht Spalten */
    var ry = by + 204, breit = (B - 140) / 8;
    zierlinie(ctx, F, ry, 400, true);
    ctx.textAlign = "center";
    var erster = d.zeile === "erster";
    etikett(ctx, F, erster ? (d.anlass.bes === "Der" ? "Erster" : d.anlass.bes + " erster") + " " + d.anlass.fest + " auf jedem Planeten"
      : d.anlass.bes === "Dein" ? "Dein Alter auf jedem Planeten, in seinen Jahren" : "So viele Jahre ist es her, auf jedem Planeten", B / 2, ry + 21, 10, 600, 2);
    ctx.textAlign = "left";
    /* je Spalte mittig: oben kleiner Planet und Name, darunter der Wert */
    PLANETEN.forEach(function (p, n) {
      var mitte = 70 + (n + 0.5) * breit, r = p.id === "saturn" ? 6.5 : 7.5;
      ctx.font = "400 12.5px " + F.schrift;
      var luft = p.id === "saturn" ? 15 : 7;          // der Ring braucht Platz
      var links = mitte - (2 * r + luft + ctx.measureText(p.name).width) / 2;
      zeichnePlanet(ctx, p, links + r, ry + 41, r, links - 300, ry - 160);
      ctx.fillStyle = F.schwach; ctx.textAlign = "left";
      ctx.fillText(p.name, links + 2 * r + luft, ry + 45.5);
      var wert = e.tage / p.tage;
      ctx.fillStyle = F.text; ctx.textAlign = "center";
      if (erster) schreib(ctx, datumKurz(new Date(d.geburt.getTime() + p.tage * TAG_MS)), mitte, ry + 66, 600, 15.5, F.titel, breit - 12);
      else schreib(ctx, zahl(wert, wert >= 100 ? 0 : wert >= 10 ? 1 : 2), mitte, ry + 67, 600, 18, F.titel, breit - 12);
      ctx.textAlign = "left";
    });

    /* Fuß: Widmung, Ausstellungstag, Name der Seite */
    ctx.textAlign = "center";
    if (d.widmung) {
      ctx.fillStyle = F.text;
      schreib(ctx, d.widmung, B / 2, H - 76, "italic 500", 19, F.schrift, B - 220);
    }
    ctx.fillStyle = F.gold;
    schreib(ctx, "Astrophysikus", B / 2, H - 47, 700, 16, F.titel);
    ctx.fillStyle = F.schwach;
    ctx.textAlign = "left";
    var stand = momentaufnahme(d);
    schreib(ctx, stand ? "Stand: " + datumLang(d.heute) : "Sternkarte: Norden oben, Osten links", 70, H - 47, 400, 12.5, F.schrift);
    ctx.textAlign = "right";
    schreib(ctx, markiert ? marke.fuss : stand ? "Sternkarte: Norden oben, Osten links" : "", B - 70, H - 47, 400, 12.5, F.schrift);
    ctx.textAlign = "left";
  }

  /* ---------- Die Angaben zum Auswählen ----------
     Vier Felder unter der Sternkarte, jedes frei belegbar (Auswahl in der
     Seite). fest = true: gilt für immer (hängt nur von Geburtstag, Ort und
     Gewicht ab). fest = false: Momentaufnahme, ändert sich mit jedem Tag;
     dann steht im Fuß des Posters „Stand: …“.
     feld(d) liefert [Überschrift, großer Wert, Zeile darunter],
     text(d) liefert [Überschrift, Absatz] für die Erklärung unter dem Poster.
     d = alles zum Poster (siehe sammle() in start). */
  function uhrText(ms) {
    var o = window.HimmelRechnung.ortszeit(ms);
    return o.std + ":" + ("0" + o.min).slice(-2);
  }
  /* Sonnenaufgang, Sonnenuntergang und Minuten Tageslicht am Geburtstag:
     Höhe der Sonne Minute für Minute (Oberkante der Sonne am Horizont). */
  function sonnenTag(d) {
    var HR = window.HimmelRechnung, h = d.himmel;
    if (!HR || !h) return null;
    if (h.tag) return h.tag;
    HR.setzeZone(d.ort.zone);
    var g = d.geburt, t0 = HR.zeitpunkt(g.getFullYear(), g.getMonth() + 1, g.getDate(), 0), k;
    var auf = null, unter = null, hell = 0, vor = HR.stand("sonne", t0, d.ort).h > -0.27;
    for (k = 1; k <= 1440; k++) {
      var da = HR.stand("sonne", t0 + k * 60000, d.ort).h > -0.27;
      if (da) hell++;
      if (da && !vor && auf === null) auf = t0 + k * 60000;
      if (!da && vor) unter = t0 + k * 60000;
      vor = da;
    }
    h.tag = { auf: auf, unter: unter, minuten: hell };
    return h.tag;
  }
  /* Der helle Stern, der dem Punkt senkrecht über dir am nächsten stand */
  function zenitStern(d) {
    var K = window.HIMMEL_KATALOG, h = d.himmel, i, best = -1, klein = 9;
    if (!K || !h) return null;
    if (h.zenit) return h.zenit;
    for (i = 0; i < K.s.length && K.s[i][2] <= 3.2; i++) {
      if (!K.s[i][6] || isNaN(h.pos[2 * i])) continue;
      var r2 = h.pos[2 * i] * h.pos[2 * i] + h.pos[2 * i + 1] * h.pos[2 * i + 1];
      if (r2 < klein) { klein = r2; best = i; }
    }
    if (best < 0) return null;
    h.zenit = { name: K.s[best][6], bild: K.bilder[K.s[best][5]], grad: 2 * Math.atan(Math.sqrt(klein)) / RAD, lj: K.s[best][4] };
    return h.zenit;
  }
  /* Sternbild, vor dem die Sonne stand: Länge der Sonne auf ihrer Bahn am
     Himmel (bezogen auf das Jahr 2000), ab der das Sternbild beginnt.
     Geprüft 2026-12-28 mit der Bibliothek Astronomy Engine (Sternbildgrenzen
     der IAU, nur zum Nachrechnen benutzt): Sonnenbahn in Schritten von 0,01°
     abgetastet, Werte unten auf 0,01° übernommen. */
  var SONNEN_BILDER = [[28.69, "Widder"], [53.42, "Stier"], [90.15, "Zwillinge"], [117.99, "Krebs"], [138.04, "Löwe"],
    [173.86, "Jungfrau"], [217.82, "Waage"], [241.05, "Skorpion"], [247.64, "Schlangenträger"], [266.24, "Schütze"],
    [299.66, "Steinbock"], [327.49, "Wassermann"], [351.66, "Fische"]];
  function sonnenBild(d) {
    var HR = window.HimmelRechnung;
    if (!HR || !d.himmel) return null;
    var T = HR.jahrhunderte(d.himmel.ms), lon = HR.rund(HR.sonne(T).lon - 1.39697 * T), name = "Fische";
    SONNEN_BILDER.forEach(function (b) { if (lon >= b[0]) name = b[1]; });
    return name;
  }
  function aufDem(ort) { return "auf " + ORTE[ort].art + " " + ORTE[ort].name; }

  /* ---------- Anlässe ----------
     Das Poster gibt es nicht nur zur Geburt, sondern für jeden besonderen
     Tag. Der Anlass ändert nur die Wörter: kopf = Zeile ganz oben, mit =
     Zeile unter dem Namen (vor dem Datum), ohne = dieselbe Zeile ohne Datum,
     tag = „an …“, bes = Dein/Euer/Der, fest = wie der Jahrestag heißt,
     name/datum/ort = Beschriftung der Eingabefelder, bsp = Beispiel,
     sprueche = Vorschläge für die Widmung (selbst geschrieben). */
  var ANLAESSE = {
    geburt: { kopf: "Kosmischer Ausweis", mit: "geboren am ", ohne: "geboren unter diesem Himmel", tag: "deinem Geburtstag", bes: "Dein", fest: "Geburtstag",
      name: "Name auf dem Poster", datum: "Geburtsdatum", ort: "Geburtsort (nächste Stadt)", bsp: ["Mia", "Für Mia, zum Geburtstag"], platz: "z. B. Mia",
      sprueche: ["Unter diesem Himmel hat alles angefangen.", "An diesem Tag bekam die Erde einen Menschen mehr zum Staunen.",
        "Willkommen auf der Erde, dem einzigen Planeten mit Geburtstagskuchen.", "Seit diesem Tag ist das Universum um dich reicher.",
        "Du bist aus Sternenstaub gemacht, und das hier waren deine Sterne."] },
    liebe: { kopf: "Unser Sternenhimmel", mit: "zusammen seit ", ohne: "unter diesem Himmel fing es an", tag: "eurem Tag", bes: "Euer", fest: "Jahrestag",
      name: "Eure Namen", datum: "Euer Datum", ort: "Ort (nächste Stadt)", bsp: ["Anna & Ben", "Unter diesem Himmel fing alles an."], platz: "z. B. Anna & Ben",
      sprueche: ["Unter diesem Himmel fing alles an.", "Die Sterne standen gut für uns.", "Seit diesem Abend dreht sich die Welt ein bisschen anders.",
        "Ein Augenblick im Universum, der nur uns gehört.", "13,8 Milliarden Jahre hat das Universum auf diesen Abend gewartet.",
        "Von allen Orten im Universum waren wir am selben."] },
    hochzeit: { kopf: "Unser Sternenhimmel", mit: "verheiratet seit ", ohne: "unter diesem Himmel haben wir Ja gesagt", tag: "eurem Hochzeitstag", bes: "Euer", fest: "Hochzeitstag",
      name: "Eure Namen", datum: "Hochzeitsdatum", ort: "Ort (nächste Stadt)", bsp: ["Anna & Ben", "Unter diesem Himmel haben wir Ja gesagt."], platz: "z. B. Anna & Ben",
      sprueche: ["Unter diesem Himmel haben wir Ja gesagt.", "Die Sterne standen gut für uns.", "Zwei Menschen, ein Himmel, ein Ja.",
        "Ein Augenblick im Universum, der nur uns gehört.", "Seit diesem Tag kreisen wir gemeinsam um die Sonne."] },
    ereignis: { kopf: "Ein Tag im Universum", mit: "am ", ohne: "unter diesem Himmel", tag: "diesem Tag", bes: "Der", fest: "Jahrestag",
      name: "Überschrift (Name oder Ereignis)", datum: "Datum", ort: "Ort (nächste Stadt)", bsp: ["Unser Abschlussball", "Ein Tag, den wir nicht vergessen."], platz: "z. B. Unser Abschlussball",
      sprueche: ["Ein Tag, den wir nicht vergessen.", "So stand der Himmel, als es passiert ist.", "Manche Tage verdienen ihren eigenen Himmel.",
        "Ein Augenblick im Universum, festgehalten für immer."] }
  };

  var ANGABEN = {
    geburtstag: { name: "Erster Geburtstag auf dem gewählten Planeten", fest: true,
      feld: function (d) {
        var t = planet(d.alterOrt).tage, tag = new Date(d.geburt.getTime() + t * TAG_MS);
        return ["1. " + d.anlass.fest + " " + aufDem(d.alterOrt), datumKurz(tag), "ein Jahr dauert dort " + zahl(t, 0) + " Tage"];
      },
      text: function (d) {
        var p = planet(d.alterOrt), o = ORTE[d.alterOrt], tag = new Date(d.geburt.getTime() + p.tage * TAG_MS);
        return ["Dein erster Geburtstag " + aufDem(d.alterOrt) + " war am " + datumLang(tag),
          (o.art === "der" ? "Die " : "Der ") + o.name + " braucht für eine Runde um die Sonne " + zahl(p.tage, p.tage < 1000 ? 2 : 0) +
          " Tage, das sind " + zahl(p.tage / ERD_JAHR, 2) + " Erdjahre. So lange dauert es, bis " + (o.art === "der" ? "sie" : "er") +
          " wieder dort steht, wo " + (o.art === "der" ? "sie" : "er") + " bei deiner Geburt stand. " +
          (tag > d.heute ? "Dieser Tag liegt noch vor dir." : "An diesem Tag hattest du dort dein erstes Jahr voll.")];
      } },
    gewicht: { name: "Gewicht auf dem gewählten Himmelskörper", fest: true,
      feld: function (d) {
        var fach = zahl(faktor(d.gewichtOrt), 2), kg = d.e.dortKg;
        return ["Gewicht " + aufDem(d.gewichtOrt), kg ? zahl(kg, kg < 20 ? 1 : 0) + " kg" : "× " + fach,
          d.gewichtOrt === "erde" ? "wie zu Hause" : kg ? fach + "-mal so viel wie zu Hause" : "mal dein Gewicht von zu Hause"];
      },
      text: function (d) {
        var go = ORTE[d.gewichtOrt], kg = d.e.dortKg;
        return [kg ? "Auf " + go.art + " " + go.name + " zeigt die Waage " + zahl(kg, kg < 20 ? 1 : 0) + " kg"
          : "Auf " + go.art + " " + go.name + " zeigt die Waage das " + zahl(faktor(d.gewichtOrt), 2) + "-Fache",
          go.satz + (d.gewichtOrt === "erde" ? "" : " An dir selbst ändert sich dabei nichts, deine Masse bleibt gleich.")];
      } },
    zenit: { name: "Der Stern über dir", fest: true,
      feld: function (d) {
        var z = zenitStern(d);
        return [d.anlass.bes === "Dein" ? "Der Stern über dir" : d.anlass.bes === "Euer" ? "Der Stern über euch" : "Der Stern im Zenit", z ? z.name : "–", z ? z.bild + " · " + (z.lj ? zahl(z.lj, z.lj < 100 ? 1 : 0) + " Lichtjahre" : "hoch am Himmel") : ""];
      },
      text: function (d) {
        var z = zenitStern(d);
        if (!z) return null;
        return ["Über dir stand " + z.name,
          "Von allen hellen Sternen stand " + z.name + " im Sternbild " + z.bild + " dem Punkt senkrecht über dir am nächsten, " +
          zahl(z.grad, 0) + " Grad daneben. Auf der Karte trägt er einen goldenen Ring." +
          (z.lj ? " Sein Licht war damals schon " + zahl(z.lj, z.lj < 100 ? 1 : 0) + " Jahre unterwegs." : "")];
      } },
    sonnenbild: { name: "Sternbild hinter der Sonne", fest: true,
      feld: function (d) { return ["Sonne im Sternbild", sonnenBild(d) || "–", "dort stand sie an " + d.anlass.tag]; },
      text: function (d) {
        var b = sonnenBild(d);
        if (!b) return null;
        return ["Die Sonne stand im Sternbild " + b,
          "Von der Erde aus gesehen wandert die Sonne in einem Jahr einmal durch dreizehn Sternbilder. An deinem Geburtstag stand sie vor " +
          "dem Sternbild " + b + ". Das ist das echte Sternbild am Himmel. Die Tierkreiszeichen der Horoskope sind vor über 2000 Jahren " +
          "festgelegt worden und liegen inzwischen etwa ein Sternbild daneben, weil die Erdachse langsam taumelt."];
      } },
    tageslicht: { name: "Tageslicht am Geburtstag", fest: true,
      feld: function (d) {
        var t = sonnenTag(d);
        if (!t) return ["Tageslicht an diesem Tag", "–", ""];
        return ["Tageslicht an diesem Tag", Math.floor(t.minuten / 60) + " h " + (t.minuten % 60) + " min",
          t.auf && t.unter ? "Sonne von " + uhrText(t.auf) + " bis " + uhrText(t.unter) + " Uhr" : t.minuten ? "die Sonne ging nicht unter" : "die Sonne ging nicht auf"];
      },
      text: function (d) {
        var t = sonnenTag(d);
        if (!t) return null;
        return ["An deinem Geburtstag war es " + Math.floor(t.minuten / 60) + " Stunden und " + (t.minuten % 60) + " Minuten hell",
          (t.auf && t.unter ? "Über " + (d.ort.name || "der Mitte Deutschlands") + " ging die Sonne um " + uhrText(t.auf) + " Uhr auf und um " +
            uhrText(t.unter) + " Uhr unter. " : "") +
          "Wie lang ein Tag ist, hängt vom Datum und vom Ort ab, weil die Erdachse schief steht. Im Sommer ist die eigene Hälfte der Erde " +
          "zur Sonne geneigt, im Winter von ihr weg."];
      } },
    mondweg: { name: "Entfernung zum Mond", fest: true,
      feld: function (d) {
        var HR = window.HimmelRechnung, km = HR && d.himmel ? HR.mond(HR.jahrhunderte(d.himmel.ms)).km : 0;
        return ["Entfernung zum Mond", km ? zahl(Math.round(km / 100) * 100, 0) + " km" : "–", "an " + d.anlass.tag];
      },
      text: function (d) {
        var HR = window.HimmelRechnung;
        if (!HR || !d.himmel) return null;
        var km = HR.mond(HR.jahrhunderte(d.himmel.ms)).km;
        return ["Der Mond war " + zahl(Math.round(km / 100) * 100, 0) + " km entfernt",
          "Die Bahn des Mondes ist kein Kreis. Sein Abstand zur Erde schwankt in jedem Monat zwischen etwa 356 000 und 407 000 km. " +
          "Das Licht braucht für diese Strecke gut eine Sekunde."];
      } },
    sonnenweg: { name: "Entfernung zur Sonne", fest: true,
      feld: function (d) {
        var HR = window.HimmelRechnung, ae = HR && d.himmel ? HR.sonne(HR.jahrhunderte(d.himmel.ms)).d : 0, sek = ae * 499.005;
        return ["Entfernung zur Sonne", ae ? zahl(ae * 149.5979, 1) + " Mio. km" : "–",
          ae ? "ihr Licht brauchte " + Math.floor(sek / 60) + " min " + Math.round(sek % 60) + " s" : ""];
      },
      text: function (d) {
        var HR = window.HimmelRechnung;
        if (!HR || !d.himmel) return null;
        var ae = HR.sonne(HR.jahrhunderte(d.himmel.ms)).d;
        return ["Die Sonne war " + zahl(ae * 149.5979, 1) + " Millionen km entfernt",
          "Die Erdbahn ist leicht oval. Anfang Januar ist die Erde der Sonne am nächsten (147,1 Millionen km), Anfang Juli am fernsten " +
          "(152,1 Millionen km). Mit den Jahreszeiten hat das nichts zu tun, die kommen von der schiefen Erdachse."];
      } },
    drehung: { name: "Tempo der Erddrehung am Geburtsort", fest: true,
      feld: function (d) {
        var v = 1674.4 * Math.cos(d.ort.lat * RAD);
        return ["Tempo der Erddrehung", zahl(Math.round(v / 10) * 10, 0) + " km/h", "so schnell dreht sich " + (d.ort.name || "Mitteleuropa") + " mit"];
      },
      text: function (d) {
        var v = 1674.4 * Math.cos(d.ort.lat * RAD);
        return ["Dein Geburtsort dreht sich mit " + zahl(Math.round(v / 10) * 10, 0) + " km/h",
          "Die Erde dreht sich in 23 Stunden und 56 Minuten einmal um sich selbst. Am Äquator sind das 1674 km/h, zu den Polen hin wird der " +
          "Kreis kleiner und das Tempo geringer. Zu spüren ist davon nichts, weil sich Boden und Luft gleich schnell mitdrehen."];
      } },
    alter: { name: "Alter auf dem gewählten Planeten (Stand heute)", fest: false,
      feld: function (d) {
        var e = d.e;
        return [(d.anlass.bes === "Dein" ? "Alter " : "Jahre seither ") + aufDem(d.alterOrt), zahl(e.dortJahre, e.dortJahre < 10 ? 2 : 1) + " Jahre", "nächster " + d.anlass.fest + " " + datumKurz(e.dortTag)];
      },
      text: function (d) {
        var e = d.e, ao = ORTE[d.alterOrt], umlauf = planet(d.alterOrt).tage;
        return ["Auf " + ao.art + " " + ao.name + " bist du " + zahl(e.dortJahre, e.dortJahre < 10 ? 2 : 1) + " Jahre alt",
          "Du lebst seit " + zahl(Math.floor(e.tage), 0) + " Tagen. " + (ao.art === "der" ? "Die " : "Der ") + ao.name + " braucht für eine Runde um die Sonne " +
          zahl(umlauf, umlauf < 1000 ? 2 : 0) + " Tage" +
          (umlauf > 366 ? ", weil " + (ao.art === "der" ? "sie" : "er") + " weiter außen kreist und dort langsamer unterwegs ist"
            : umlauf < 365 ? ", weil " + (ao.art === "der" ? "sie" : "er") + " näher an der Sonne kreist und dort schneller unterwegs ist" : "") +
          ". Deinen " + e.dortNr + ". Geburtstag auf " + ao.art + " " + ao.name + " feierst du am " + datumLang(e.dortTag) + "."];
      } },
    stern: { name: "Geburtstagsstern (Stand heute)", fest: false,
      feld: function (d) {
        var s = d.e.stern;
        return [d.anlass.bes === "Dein" ? "Geburtstagsstern" : "Stern dieses Tages", s ? s.name : "noch keiner", s ? s.bild + " · " + zahl(s.lj, 1) + " Lichtjahre" : "Alpha Centauri: 4,4 Lichtjahre"];
      },
      text: function (d) {
        var e = d.e, s = e.stern;
        if (s) return ["Dein Geburtstagsstern ist " + s.name,
          s.name + " steht im Sternbild " + s.bild + ". " + sternSatz(e, d.heute) +
          (s.sued ? " Von Mitteleuropa aus kommt er leider nicht über den Horizont, dafür musst du in den Süden reisen."
            : s.mag <= 2.5 ? " Er gehört zu den hellen Sternen und ist auch am Stadthimmel zu finden."
            : " Unter einem dunklen Himmel siehst du ihn mit bloßem Auge.") +
          " Weil du älter wirst, wechselt dein Geburtstagsstern alle paar Jahre."];
        var rest = (window.AUSWEIS_STERNE[0][0] - e.jahre);
        return ["Dein Geburtstagsstern kommt noch",
          "Der nächste helle Stern, Alpha Centauri, ist 4,4 Lichtjahre entfernt. Sein Licht von deinem Geburtstag ist " +
          "noch unterwegs und kommt in " + (Math.round(rest) < 1 ? "wenigen Monaten"
            : Math.round(rest) === 1 ? "etwa einem Jahr" : "etwa " + Math.round(rest) + " Jahren") + " an."];
      } },
    reise: { name: "Reise um die Sonne (Stand heute)", fest: false,
      feld: function (d) { return ["Reise um die Sonne", kmText(d.e.km), "mit 107 000 km/h, unbemerkt"]; },
      text: function (d) {
        var e = d.e;
        return ["Du bist " + kmText(e.km).replace("Mrd.", "Milliarden").replace("Mio.", "Millionen") + " gereist",
          "Die Erde legt auf ihrer Bahn um die Sonne in jedem Jahr 939,9 Millionen Kilometer zurück, knapp 30 Kilometer " +
          "in jeder Sekunde. Du bist bei jeder dieser " + zahl(e.jahre, 1) + " Runden dabei gewesen. Zu spüren ist davon " +
          "nichts, weil sich alles um dich herum genauso schnell mitbewegt."];
      } },
    tage: { name: "Tage auf der Erde (Stand heute)", fest: false,
      feld: function (d) { return [d.anlass.bes === "Dein" ? "Tage auf der Erde" : "Tage seither", zahl(Math.floor(d.e.tage), 0), "so oft hat sich die Erde seitdem gedreht"]; },
      text: function (d) {
        return ["Du lebst seit " + zahl(Math.floor(d.e.tage), 0) + " Tagen",
          "So oft ist seit deiner Geburt die Sonne aufgegangen. In dieser Zeit hat sich die Erde ebenso oft um sich selbst gedreht und " +
          zahl(d.e.jahre, 1) + " Runden um die Sonne geschafft."];
      } }
  };
  /* Vorgaben für die vier Felder und die Planetenzeile */
  var VORGABEN = {
    fest:  { felder: ["geburtstag", "gewicht", "zenit", "sonnenbild"], zeile: "erster" },
    heute: { felder: ["alter", "gewicht", "stern", "reise"], zeile: "alter" }
  };
  /* Ist auf dem Poster etwas, das nur heute stimmt? */
  function momentaufnahme(d) {
    return d.zeile === "alter" || d.felder.some(function (id) { return !ANGABEN[id].fest; });
  }
  /* Welcher Stern bekommt auf der Karte den goldenen Ring? */
  function markierung(d) {
    if (d.felder.indexOf("stern") >= 0 && d.e.stern) return { name: d.e.stern.name, zusatz: d.anlass.bes === "Dein" ? ", dein Geburtstagsstern" : ", Stern dieses Tages", fuss: d.anlass.bes === "Dein" ? "Goldener Ring: dein Geburtstagsstern" : "Goldener Ring: Stern dieses Tages" };
    var z = d.felder.indexOf("zenit") >= 0 && zenitStern(d);
    return z ? { name: z.name, zusatz: d.anlass.bes === "Euer" ? ", der Stern über euch" : d.anlass.bes === "Dein" ? ", der Stern über dir" : ", der Stern im Zenit", fuss: "Goldener Ring: der Stern im Zenit" } : null;
  }

  /* ---------- Text unter dem Poster ---------- */
  function absatz(ziel, titel, text) {
    var d = document.createElement("div");
    d.className = "ka-punkt";
    var h = document.createElement("h3");
    h.textContent = titel;
    var p = document.createElement("p");
    p.textContent = text;
    d.append(h, p);
    ziel.append(d);
  }

  function schreibErgebnis(ziel, d) {
    ziel.textContent = "";
    /* Die Erklärtexte sind für die Geburt geschrieben; bei anderen Anlässen entfallen sie */
    if (!d.echt || d.anlass !== ANLAESSE.geburt) return;
    var h = document.createElement("h2");
    h.textContent = "Was auf deinem Poster steht";
    ziel.append(h);
    var liste = document.createElement("div");
    liste.className = "ka-punkte";
    ziel.append(liste);
    var schon = {};
    d.felder.forEach(function (id) {
      if (schon[id]) return;
      schon[id] = true;
      var t = ANGABEN[id].text(d);
      if (t) absatz(liste, t[0], t[1]);
    });
    var e = d.e, merkur = e.tage / PLANETEN[0].tage, neptun = e.tage / PLANETEN[7].tage;
    if (d.zeile === "alter") {
      absatz(liste, "Auf dem Merkur wärst du schon " + zahl(merkur, 0),
        "Unten auf dem Poster steht dein Alter in den Jahren jedes Planeten. Je näher ein Planet an der Sonne " +
        "kreist, desto kürzer ist sein Weg und desto schneller ist er unterwegs. Merkur schafft eine Runde in 88 Tagen, " +
        "Neptun braucht dafür 165 Erdjahre. " + (neptun < 1
          ? "Dort hast du deshalb erst " + zahl(neptun * 100, 0) + " Prozent deines ersten Jahres hinter dir."
          : "Dort bist du deshalb erst " + zahl(neptun, 2) + " Jahre alt."));
    } else {
      absatz(liste, "Dein erster Geburtstag auf dem Neptun ist im Jahr " + new Date(d.geburt.getTime() + PLANETEN[7].tage * TAG_MS).getFullYear(),
        "Unten auf dem Poster steht der Tag, an dem jeder Planet seit deiner Geburt zum ersten Mal einmal um die Sonne gelaufen ist. " +
        "Je näher ein Planet an der Sonne kreist, desto kürzer ist sein Weg und desto schneller ist er unterwegs. Merkur schafft " +
        "eine Runde in 88 Tagen, Neptun braucht dafür 165 Erdjahre.");
    }
  }

  /* ---------- Start ---------- */
  /* Angaben des Beispiel-Posters, erfunden */
  var BEISPIEL = { kg: 65, geburt: new Date(1998, 7, 12, 12) };
  var MITTE = { name: "", lat: 50.5, lon: 10, zone: "Europe/Berlin" };       // ohne Ort: Mitte Deutschlands

  function start() {
    var canvas = $("ka-bild");
    if (!canvas) return;
    var HR = window.HimmelRechnung;
    var feldDatum = $("ka-datum"), feldGewicht = $("ka-gewicht"), feldName = $("ka-name");
    var feldUhr = $("ka-uhr"), wahlOrt = $("ka-ort"), feldWidmung = $("ka-widmung");
    var wahlAlter = $("ka-alter-ort"), wahlGewicht = $("ka-gewicht-ort"), wahlFormat = $("ka-format"), hakenDatum = $("ka-zeige-datum");
    var feldKopf = $("ka-kopf"), hakenNamen = $("ka-bild-namen"), feldOrtName = $("ka-ort-name"), feldBreite = $("ka-breite"), feldLaenge = $("ka-laenge");
    var fehler = $("ka-fehler"), ergebnis = $("ka-ergebnis"), meldung = $("ka-meldung");
    var knopfPoster = $("ka-poster"), knopfSpeichern = $("ka-speichern"), knopfTeilen = $("ka-teilen"), knopfDrucken = $("ka-drucken");
    var heute = new Date();
    heute.setHours(12, 0, 0, 0);
    /* spätestes Geburtsdatum: heute (JJJJ-MM-TT in Ortszeit) */
    feldDatum.max = heute.getFullYear() + "-" + ("0" + (heute.getMonth() + 1)).slice(-2) + "-" + ("0" + heute.getDate()).slice(-2);

    /* Liste der Orte füllen (dieselben Städte wie bei „Himmel heute Abend“) */
    var orte = HR ? HR.ORTE.concat(HR.WELT) : [];
    function gruppe(titel, liste) {
      var g = document.createElement("optgroup");
      g.label = titel;
      liste.forEach(function (o) { var w = document.createElement("option"); w.value = o.name; w.textContent = o.name; g.append(w); });
      wahlOrt.append(g);
    }
    if (HR) { gruppe("Deutschland, Österreich, Schweiz", HR.ORTE); gruppe("Weite Welt", HR.WELT); }
    var eigen = document.createElement("option");
    eigen.value = "__eigen"; eigen.textContent = "Anderer Ort (Koordinaten eingeben)";
    wahlOrt.insertBefore(eigen, wahlOrt.children[1] || null);

    /* Die vier Felder: Auswahllisten füllen (erst die zeitlosen Angaben, dann
       die Momentaufnahmen). Die Liste „Vorgabe“ setzt alle auf einmal. */
    var wahlVorgabe = $("ka-vorgabe"), wahlZeile = $("ka-zeile"), wahlAnlass = $("ka-anlass"), wahlSpruch = $("ka-spruch");
    var wahlFelder = [1, 2, 3, 4].map(function (n) { return $("ka-feld-" + n); });
    wahlFelder.forEach(function (w) {
      [["Gilt für immer", true], ["Stand von heute", false]].forEach(function (g) {
        var gr = document.createElement("optgroup");
        gr.label = g[0];
        Object.keys(ANGABEN).forEach(function (id) {
          if (ANGABEN[id].fest !== g[1]) return;
          var o = document.createElement("option");
          o.value = id; o.textContent = ANGABEN[id].name.replace(" (Stand heute)", "");
          gr.append(o);
        });
        w.append(gr);
      });
    });
    function setzeVorgabe() {
      var v = VORGABEN[wahlVorgabe.value];
      if (!v) return;
      /* das Gewicht passt nur zu einer Person: bei anderen Anlässen etwas anderes */
      var ersatz = wahlAnlass.value === "geburt" ? "gewicht" : wahlVorgabe.value === "fest" ? "tageslicht" : "tage";
      wahlFelder.forEach(function (w, n) { w.value = v.felder[n] === "gewicht" ? ersatz : v.felder[n]; });
      wahlZeile.value = v.zeile;
    }
    /* Anlass: Beschriftung der Felder und die Liste der Sprüche anpassen */
    function setzeAnlass() {
      var a = ANLAESSE[wahlAnlass.value] || ANLAESSE.geburt;
      $("ka-name-titel").textContent = a.name; $("ka-datum-titel").textContent = a.datum; $("ka-ort-titel").textContent = a.ort;
      feldName.placeholder = a.platz;
      wahlSpruch.textContent = "";
      ["Spruch aussuchen …"].concat(a.sprueche).forEach(function (t, n) {
        var o = document.createElement("option");
        o.value = n ? t : ""; o.textContent = t;
        wahlSpruch.append(o);
      });
      setzeVorgabe();
    }
    setzeAnlass();
    wahlAnlass.addEventListener("input", function () { setzeAnlass(); neu(); });
    /* Ein gewählter Spruch kommt ins Feld „Widmung“ und lässt sich dort noch ändern */
    wahlSpruch.addEventListener("input", function () { if (wahlSpruch.value) { feldWidmung.value = wahlSpruch.value; neu(); } });
    wahlVorgabe.addEventListener("input", function () { setzeVorgabe(); neu(); });
    wahlFelder.concat([wahlZeile]).forEach(function (w) {
      w.addEventListener("input", function () { wahlVorgabe.value = "eigen"; neu(); });
    });

    function lies() {
      var text = "";
      var geburt = null, kg = null, std = 22, min = 0, uhrGewaehlt = false;
      var teile = /^(\d{4})-(\d{2})-(\d{2})$/.exec(feldDatum.value);
      if (teile) {
        geburt = new Date(+teile[1], +teile[2] - 1, +teile[3], 12);
        if (geburt > heute) { geburt = null; text = "Das Geburtsdatum liegt in der Zukunft."; }
        else if (+teile[1] < 1900) { geburt = null; text = "Bitte ein Geburtsjahr ab 1900 eingeben."; }
      }
      var roh = feldGewicht.value.trim().replace(",", ".");
      if (roh) {
        kg = Number(roh);
        if (!isFinite(kg) || kg < 1 || kg > 500) { kg = null; text = "Das Gewicht bitte als Zahl zwischen 1 und 500 kg eingeben."; }
      }
      var uhr = /^(\d{1,2}):(\d{2})/.exec(feldUhr.value);
      if (uhr && +uhr[1] < 24 && +uhr[2] < 60) { std = +uhr[1]; min = +uhr[2]; uhrGewaehlt = true; }
      /* Ort: aus der Liste oder eigene Koordinaten. Für die Uhrzeit gilt beim
         eigenen Ort die Zeitzone der nächstgelegenen Stadt aus der Liste. */
      var ort = orte.filter(function (o) { return o.name === wahlOrt.value; })[0] || MITTE;
      $("ka-eigen").hidden = wahlOrt.value !== "__eigen";
      if (wahlOrt.value === "__eigen") {
        var lat = Number(feldBreite.value.trim().replace(",", ".")), lon = Number(feldLaenge.value.trim().replace(",", "."));
        if (feldBreite.value.trim() && feldLaenge.value.trim() && isFinite(lat) && isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
          var nah = orte.reduce(function (a, b) {
            function weit(o) { return Math.pow(o.lat - lat, 2) + Math.pow((o.lon - lon) * Math.cos(lat * RAD), 2); }
            return weit(b) < weit(a) ? b : a;
          }, MITTE);
          ort = { name: feldOrtName.value.trim().replace(/\s+/g, " ") || "diesem Ort", lat: lat, lon: lon, zone: nah.zone };
        } else if (feldBreite.value.trim() || feldLaenge.value.trim()) {
          text = "Breite bitte zwischen −90 und 90, Länge zwischen −180 und 180 eingeben (Osten ist plus).";
        }
      }
      fehler.textContent = text;
      fehler.hidden = !text;
      var stilName = "mitternacht";
      Array.prototype.forEach.call(document.querySelectorAll('input[name="ka-stil"]'), function (r) { if (r.checked && STILE[r.value]) stilName = r.value; });
      return { geburt: geburt, kg: kg, std: std, min: min, uhrGewaehlt: uhrGewaehlt,
        ort: ort, kopf: feldKopf.value.trim().replace(/\s+/g, " "), bildNamen: hakenNamen.checked,
        alterOrt: planet(wahlAlter.value) ? wahlAlter.value : "mars",
        gewichtOrt: ORTE[wahlGewicht.value] ? wahlGewicht.value : "jupiter",
        name: feldName.value.trim().replace(/\s+/g, " "), widmung: feldWidmung.value.trim().replace(/\s+/g, " "),
        stilName: stilName, H: FORMATE[wahlFormat.value] || FORMATE.poster, zeigeDatum: hakenDatum.checked,
        felder: wahlFelder.map(function (w, n) { return ANGABEN[w.value] ? w.value : VORGABEN.fest.felder[n]; }),
        zeile: wahlZeile.value === "alter" ? "alter" : "erster", anlass: ANLAESSE[wahlAnlass.value] || ANLAESSE.geburt };
    }

    /* Alles, was auf dem Poster steht, aus den Eingaben zusammenstellen */
    var stand = null, grundLager = null;
    function sammle() {
      var ein = lies();
      var e = ein.geburt ? rechne(ein.geburt, ein.kg, heute, ein.alterOrt, ein.gewichtOrt) : null;
      /* Ohne Geburtsdatum zeigt das Poster ein Beispiel, damit man sieht, was
         man bekommt. Eigene Angaben (Name, Ort, Gewicht) gelten auch darin schon. */
      var bsp = e ? null : rechne(BEISPIEL.geburt, ein.kg || BEISPIEL.kg, heute, ein.alterOrt, ein.gewichtOrt);
      var geburt = ein.geburt || BEISPIEL.geburt;
      canvas.setAttribute("data-ausweis-stil", ein.stilName);
      var himmel = null;
      if (HR) {
        /* Uhrzeit am Geburtsort (mit der Zeitzone und Sommerzeit von damals) in einen Zeitpunkt umrechnen */
        HR.setzeZone(ein.ort.zone);
        himmel = rechneHimmel(HR.zeitpunkt(geburt.getFullYear(), geburt.getMonth() + 1, geburt.getDate(), ein.std) + ein.min * 60000, ein.ort);
      }
      return { e: e || bsp, echt: !!e, beispiel: !e, ein: ein, geburt: geburt, heute: heute, H: ein.H,
        name: ein.name || (e ? "" : ein.anlass.bsp[0]), widmung: ein.widmung || (e ? "" : ein.anlass.bsp[1]), anlass: ein.anlass,
        ort: ein.ort, kopf: ein.kopf, bildNamen: ein.bildNamen, uhr: ("0" + ein.std).slice(-2) + ":" + ("0" + ein.min).slice(-2), uhrGewaehlt: ein.uhrGewaehlt,
        alterOrt: ein.alterOrt, gewichtOrt: ein.gewichtOrt, zeigeDatum: ein.zeigeDatum, himmel: himmel,
        felder: ein.felder, zeile: ein.zeile,
        F: farben(canvas), stil: STILE[ein.stilName], stilName: ein.stilName,
        start: geburt.getFullYear() * 10000 + (geburt.getMonth() + 1) * 100 + geburt.getDate() };
    }

    function neu() {
      var d = stand = sammle(), e = d.echt ? d.e : null;
      $("ka-karte-titel").textContent = e ? "Dein Poster" : "So sieht ein Poster aus";
      /* Hintergrund aufheben, solange sich Farbwelt, Format und Datum nicht ändern */
      var schluessel = d.stilName + ":" + d.H + ":" + d.start;
      if (!grundLager || grundLager.schluessel !== schluessel) {
        var c = document.createElement("canvas");
        c.width = Math.round(BREIT * VORSCHAU); c.height = Math.round(d.H * VORSCHAU);
        var x = c.getContext("2d");
        x.scale(VORSCHAU, VORSCHAU);
        maleGrund(x, d.H, d.F, d.stil, d.start);
        grundLager = { schluessel: schluessel, bild: c };
      }
      zeichne(canvas, d, VORSCHAU, grundLager.bild);
      schreibErgebnis(ergebnis, d);
      knopfPoster.disabled = knopfSpeichern.disabled = knopfTeilen.disabled = knopfDrucken.disabled = !e;
      meldung.textContent = "";
      canvas.setAttribute("aria-label", e
        ? d.anlass.kopf + (d.name ? ", " + d.name : "") + " als Poster mit der Sternkarte des Himmels über " + (d.ort.name || "Mitteleuropa") +
          ": Alter auf " + ORTE[d.alterOrt].art + " " + ORTE[d.alterOrt].name + " " + zahl(e.dortJahre, 1) +
          " Jahre" + (e.dortKg ? ", Gewicht auf " + ORTE[d.gewichtOrt].art + " " + ORTE[d.gewichtOrt].name + " " + zahl(e.dortKg, 0) + " Kilogramm" : "") +
          (e.stern ? ", Geburtstagsstern " + e.stern.name : "") + ", Reise um die Sonne " + kmText(e.km)
        : "Kosmischer Ausweis als Poster, Beispiel");
    }

    [feldDatum, feldGewicht, feldName, feldUhr, wahlOrt, feldWidmung, wahlAlter, wahlGewicht, wahlFormat, hakenDatum,
      feldKopf, hakenNamen, feldOrtName, feldBreite, feldLaenge].forEach(function (f) {
      f.addEventListener("input", neu);
    });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="ka-stil"]'), function (r) { r.addEventListener("change", neu); });

    /* Das Poster benutzt die Schriften der Seite. Sind sie noch nicht geladen,
       zeichnet der Browser mit einer Ersatzschrift; deshalb danach noch einmal. */
    neu();
    ladeBilder(neu);
    ladeMilch(neu);
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('700 40px "Fraunces"'), document.fonts.load('600 20px "Fraunces"'), document.fonts.load('600 20px "Literata"'),
        document.fonts.load('400 20px "Literata"'), document.fonts.load('italic 400 20px "Literata"')]).then(neu, function () {});
    }

    /* ----- Speichern und Teilen: Die Datei entsteht erst jetzt -----
       stufen = Vergrößerungen, die der Reihe nach probiert werden. JPEG statt
       PNG: Der Sternenhimmel wäre als PNG über 30 MB groß. */
    function alsDatei(stufen, name, fertig) {
      var d = stand, n = 0;
      function versuch() {
        var S = stufen[n++], gross = document.createElement("canvas"), ok = true;
        try { zeichne(gross, d, S, null); } catch (x) { ok = false; }
        if (!ok || !gross.width) { weiter(); return; }
        gross.toBlob(function (blob) {
          if (blob && blob.size > 20000) fertig(new File([blob], name, { type: "image/jpeg" }), gross.width, gross.height);
          else weiter();
          gross.width = gross.height = 1;             // Speicher gleich wieder freigeben
        }, "image/jpeg", 0.95);
      }
      function weiter() { if (n < stufen.length) versuch(); else fertig(null); }
      versuch();
    }
    function lade(datei) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(datei);
      a.download = datei.name;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }

    knopfPoster.addEventListener("click", function () {
      meldung.textContent = "Die Poster-Datei wird gerechnet, das dauert ein paar Sekunden.";
      knopfPoster.disabled = true;
      /* erst die Meldung zeigen lassen, dann rechnen */
      setTimeout(function () {
        alsDatei(DRUCK, "kosmischer-ausweis-poster.jpg", function (datei, b, h) {
          knopfPoster.disabled = false;
          if (!datei) { meldung.textContent = "Die große Datei hat auf diesem Gerät nicht geklappt. Nimm „Bild zum Teilen“ oder probiere es am PC."; return; }
          lade(datei);
          meldung.textContent = "Gespeichert: " + zahl(b, 0) + " × " + zahl(h, 0) + " Bildpunkte, " +
            zahl(datei.size / 1048576, 1) + " MB. Das reicht für einen scharfen Druck bis " + (b >= 4000 ? "50 × 70 cm." : b >= 3000 ? "40 × 56 cm." : "A3.");
        });
      }, 60);
    });
    /* ----- Vollbild: das Poster über der ganzen Seite -----
       Das Bild wird dafür doppelt so fein gezeichnet wie die Vorschau.
       Antippen schaltet zwischen „ganz zu sehen“ und „groß zum Verschieben“. */
    var voll = $("ka-voll"), vollBild = $("ka-voll-bild");
    function zeigeVoll() {
      if (!voll || !voll.showModal) return;
      var gross = document.createElement("canvas");
      zeichne(gross, stand, 2.4, null);
      gross.toBlob(function (blob) {
        if (!blob) return;
        if (vollBild.src) URL.revokeObjectURL(vollBild.src);
        vollBild.src = URL.createObjectURL(blob);
        voll.classList.remove("ka-voll-gross");
        voll.showModal();
        gross.width = gross.height = 1;
      }, "image/jpeg", 0.92);
    }
    $("ka-vollbild").addEventListener("click", zeigeVoll);
    canvas.addEventListener("click", zeigeVoll);
    $("ka-voll-zu").addEventListener("click", function () { voll.close(); });
    vollBild.addEventListener("click", function () { voll.classList.toggle("ka-voll-gross"); });

    knopfSpeichern.addEventListener("click", function () {
      alsDatei([VORSCHAU], "kosmischer-ausweis.jpg", function (datei) { if (datei) lade(datei); });
    });

    /* „Drucken“: Im Druck bleibt nur das Poster übrig (Regeln am Ende des
       Abschnitts „Kosmischer Ausweis“ in css/teile/werkzeuge.css). */
    knopfDrucken.addEventListener("click", function () { window.print(); });

    /* „Teilen“ öffnet das Teilen-Menü des Geräts (vor allem am Handy). Der
       Knopf erscheint nur, wenn der Browser Bilder teilen kann. */
    var probe;
    try { probe = new File([""], "probe.jpg", { type: "image/jpeg" }); } catch (x) { probe = null; }
    if (probe && navigator.canShare && navigator.canShare({ files: [probe] })) {
      knopfTeilen.hidden = false;
      knopfTeilen.addEventListener("click", function () {
        alsDatei([VORSCHAU], "kosmischer-ausweis.jpg", function (datei) {
          if (datei) navigator.share({ files: [datei], title: "Mein kosmischer Ausweis" }).catch(function () {});
        });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
