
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

  /* ---------- Farben der Karte (aus css/teile/variablen.css) ---------- */
  function farben() {
    var stil = getComputedStyle(document.documentElement);
    function f(name) { return stil.getPropertyValue(name).trim(); }
    return {
      himmel: [f("--ausweis-himmel-1"), f("--ausweis-himmel-2"), f("--ausweis-himmel-3"),
        f("--ausweis-himmel-4"), f("--ausweis-himmel-5")],
      nebelBlau: f("--ausweis-nebel-blau"), nebelRosa: f("--ausweis-nebel-rosa"),
      nebelTuerkis: f("--ausweis-nebel-tuerkis"), nebelHell: f("--ausweis-nebel-hell"),
      feld: f("--ausweis-feld"), feldRand: f("--ausweis-feld-rand"), text: f("--ausweis-text"),
      schwach: f("--ausweis-text-schwach"), linie: f("--ausweis-linie"), bahn: f("--ausweis-bahn"),
      akzent: f("--ausweis-akzent"), gold: f("--ausweis-gold"), sonne: f("--ausweis-sonne"),
      titel: f("--schrift-titel"), schrift: f("--schrift-text"), mono: f("--schrift-mono")
    };
  }

  /* Farbe (#rrggbb) in drei Zahlen 0–255 zerlegen */
  function rgb(farbe) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(farbe);
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }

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

  /* ---------- Maße der Karte ----------
     Zwei Formate, Maße in Punkten der Karte (das fertige Bild hat SCHARF-mal
     so viele Pixel): quer wie eine echte Ausweiskarte (breite Fenster) und
     hochkant fürs Handy. mx/my = Sonne, ms = Größe des Sonnensystems,
     ty = Zeile unter dem Sonnensystem, nx/ny/ng = Name, x1/x2/y1/y2/breit =
     die vier Felder, k = Schriftgröße der Felder, zy = Fuß,
     gx/gy/gr = große Galaxie, g2 = kleine Galaxie (x, y, Radius). */
  var SCHARF = 2;
  var QUER = { B: 1200, H: 756, mx: 270, my: 316, ms: 1, tx: 270, ty: 514,
    nx: 536, ny: 152, ng: 50, x1: 536, x2: 845, breit: 295, y1: 232, y2: 370, k: 1, zy: 556,
    gx: 1062, gy: 118, gr: 215, g2: [474, 158, 30] };
  var HOCH = { B: 1080, H: 1350, mx: 540, my: 376, ms: 1.75, tx: 540, ty: 678,
    nx: 60, ny: 716, ng: 64, x1: 60, x2: 550, breit: 470, y1: 810, y2: 985, k: 1.3, zy: 1158,
    gx: 900, gy: 150, gr: 230, g2: [120, 640, 40] };

  /* ---------- Hintergrund: Nachthimmel mit Nebeln, Sternen, Galaxien ----------
     Alles gerechnet, kein Foto. Der Himmel wird einmal je Format und
     Geburtsdatum gezeichnet und dann aufgehoben (himmelLager), damit die
     Karte beim Tippen nicht ruckelt. */
  var himmelLager = {};

  /* Spiralgalaxie, Punkt für Punkt gerechnet: Helligkeit aus zwei
     Spiralarmen (logarithmische Spirale), nach außen schwächer, mit Wolken
     aufgeraut; in der Mitte ein heller, gelblicher Kern. Danach wird das
     Bild gedreht und flach gedrückt, als sähe man schräg auf die Scheibe. */
  function zeichneGalaxie(ctx, rnd, x, y, R, drehung, neigung, F) {
    var n = Math.max(48, Math.round(R * 1.4)), i, j, k;
    var klein = document.createElement("canvas");
    klein.width = klein.height = n;
    var kctx = klein.getContext("2d"), bild = kctx.createImageData(n, n), d = bild.data;
    var w = wolken(rnd), blau = rgb(F.nebelBlau), rosa = rgb(F.nebelRosa);
    var arme = [200, 216, 255], kern = [255, 236, 204];
    var phase = rnd() * 6.283;
    for (j = 0; j < n; j++) {
      for (i = 0; i < n; i++) {
        var u = (i + 0.5) / n * 2 - 1, v = (j + 0.5) / n * 2 - 1, r = Math.sqrt(u * u + v * v);
        var o = 4 * (j * n + i);
        if (r >= 1) { d[o + 3] = 0; continue; }
        var winkel = Math.atan2(v, u);
        var rau = w(u * 5 + 20, v * 5 + 20), fein = w(u * 14 + 3, v * 14 + 40);
        var welle = Math.cos(2 * (winkel - 2.7 * Math.log(r + 0.06) + phase) + (rau - 0.5) * 2.2);
        var arm = Math.pow(0.5 + 0.5 * welle, 2.6);
        var scheibe = Math.exp(-r / 0.5) * (1 - stufe(0.7, 1, r));
        var hell = scheibe * (0.16 + 1.5 * arm * (0.45 + 1.1 * fein));
        var mitte = Math.exp(-r * r / 0.012) + 0.5 * Math.exp(-r / 0.11);
        var knoten = arm * stufe(0.66, 0.82, fein);                      // rosa Sternentstehungsgebiete
        var blauAnteil = stufe(0.25, 0.8, r) * 0.55;
        var gesamt = Math.min(1, hell + mitte);
        var mk = mitte / (hell + mitte + 1e-6);
        for (k = 0; k < 3; k++) {
          var f = arme[k] + (blau[k] - arme[k]) * blauAnteil;
          f += (rosa[k] - f) * knoten * 0.45;
          f += (kern[k] - f) * mk;
          d[o + k] = f;
        }
        d[o + 3] = 255 * gesamt;
      }
    }
    kctx.putImageData(bild, 0, 0);
    ctx.save();
    ctx.translate(x, y); ctx.rotate(drehung); ctx.scale(1, neigung);
    ctx.globalCompositeOperation = "screen";
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(klein, -R, -R, 2 * R, 2 * R);
    ctx.restore();
    /* einzelne helle Sterne in den Armen (rund, deshalb von Hand gedreht) */
    var cs = Math.cos(drehung), sn = Math.sin(drehung);
    for (i = 0; i < Math.round(R * 1.6); i++) {
      var t = 0.1 + 0.62 * Math.pow(rnd(), 0.8), arm2 = i % 2;
      var wi = arm2 * Math.PI + 2.7 * Math.log(t + 0.06) - phase + (rnd() - 0.5) * 0.7;
      var gx = R * t * Math.cos(wi), gy = R * t * Math.sin(wi) * neigung;
      ctx.fillStyle = "rgba(" + (rnd() < 0.15 ? "255,190,225" : "225,235,255") + "," + (0.25 + 0.55 * rnd()).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(x + gx * cs - gy * sn, y + gx * sn + gy * cs, 0.3 + 0.5 * rnd(), 0, 2 * Math.PI); ctx.fill();
    }
  }

  function baueHimmel(L, F, start) {
    var schluessel = L.B + "x" + L.H + ":" + start;
    if (himmelLager[schluessel]) return himmelLager[schluessel];
    himmelLager = {};                                  // nur den neuesten Himmel aufheben
    var B = L.B, H = L.H, i, g;
    var c = document.createElement("canvas");
    c.width = B * SCHARF; c.height = H * SCHARF;
    var ctx = c.getContext("2d");
    ctx.scale(SCHARF, SCHARF);
    var rnd = zufall(start);

    /* 1. Grundverlauf: Mitternachtsblau, schräg über die Karte */
    g = ctx.createLinearGradient(0, 0, B, H);
    g.addColorStop(0, F.himmel[0]); g.addColorStop(0.3, F.himmel[1]); g.addColorStop(0.55, F.himmel[2]);
    g.addColorStop(0.8, F.himmel[3]); g.addColorStop(1, F.himmel[4]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, B, H);

    /* 2. Nebel: in Viertel-Auflösung gerechnet und weich vergrößert. Ein
       helles Band zieht wie die Milchstraße schräg durchs Bild. */
    var nb = Math.ceil(B / 2), nh = Math.ceil(H / 2);
    var klein = document.createElement("canvas");
    klein.width = nb; klein.height = nh;
    var kctx = klein.getContext("2d"), bild = kctx.createImageData(nb, nh), d = bild.data;
    var w1 = wolken(rnd), w2 = wolken(rnd), w3 = wolken(rnd);
    var blau = rgb(F.nebelBlau), rosa = rgb(F.nebelRosa), tuerkis = rgb(F.nebelTuerkis), hell = rgb(F.nebelHell);
    var schraeg = -0.5 + (rnd() - 0.5) * 0.25, cs = Math.cos(schraeg), sn = Math.sin(schraeg);
    var versatz = (rnd() - 0.5) * 0.2 * H, massstab = 300;
    for (var y = 0; y < nh; y++) {
      for (var x = 0; x < nb; x++) {
        var lx = x * 2, ly = y * 2;
        var px = lx / massstab, py = ly / massstab;
        var q = w2(px * 0.9 + 3, py * 0.9 + 7);                       // verbiegt die Wolken
        var n = w1(px + 1.6 * q, py + 1.6 * q + 2);
        var staub = w3(px * 1.9 + 9, py * 1.9 + 1);
        var quer = (-(lx - B / 2) * sn + (ly - H / 2) * cs - versatz) / (0.34 * H);
        var band = Math.exp(-quer * quer);
        var a = stufe(0.36, 0.78, n) * (0.25 + 0.75 * band) * (1 - 0.7 * stufe(0.5, 0.72, staub));
        var mr = stufe(0.38, 0.62, q), mt = stufe(0.62, 0.8, staub) * 0.6, glanz = a * a * a;
        var o = 4 * (y * nb + x);
        for (var kanal = 0; kanal < 3; kanal++) {
          var v = blau[kanal] + (rosa[kanal] - blau[kanal]) * mr;
          v += (tuerkis[kanal] - v) * mt;
          v += (hell[kanal] - v) * glanz;
          d[o + kanal] = v;
        }
        d[o + 3] = 255 * Math.min(1, a * 0.85);
      }
    }
    kctx.putImageData(bild, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(klein, 0, 0, B, H);
    ctx.restore();

    /* 3. Galaxien */
    zeichneGalaxie(ctx, rnd, L.gx, L.gy, L.gr, -0.45 + (rnd() - 0.5) * 0.3, 0.46, F);
    zeichneGalaxie(ctx, rnd, L.g2[0], L.g2[1], L.g2[2], 0.6, 0.36, F);

    /* 4. Sterne: viele kleine, im Band dichter; wenige helle mit Strahlen */
    var sternFarben = ["255,255,255", "214,228,255", "190,208,255", "255,238,214", "255,214,180"];
    var anzahl = Math.round(B * H / 420);
    for (i = 0; i < anzahl; i++) {
      var sx = rnd() * B, sy = rnd() * H;
      var qq = (-(sx - B / 2) * sn + (sy - H / 2) * cs - versatz) / (0.34 * H);
      if (rnd() > 0.3 + 0.7 * Math.exp(-qq * qq)) continue;
      var gross = Math.pow(rnd(), 7);
      ctx.fillStyle = "rgba(" + sternFarben[Math.floor(rnd() * 5)] + "," + Math.min(1, 0.3 + 0.6 * rnd() + gross).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(sx, sy, 0.3 + 1.0 * gross, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (i = 0; i < Math.round(B * H / 30000); i++) {
      var hx = 30 + rnd() * (B - 60), hy = 30 + rnd() * (H - 60), hr = 1.1 + 1.5 * rnd();
      /* nicht dort, wo Schrift steht (Kopfzeile, Name und Felder, Fuß), und
         nicht mitten im Sonnensystem */
      var ex = (hx - L.mx) / (255 * L.ms), ey = (hy - L.my) / (255 * L.ms * NEIGUNG);
      if (hy < 115 || hy > L.zy - 12 || (hx > L.x1 - 14 && hy > L.ny - 34) || ex * ex + ey * ey < 1) continue;
      var hf = sternFarben[Math.floor(rnd() * 5)];
      g = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr * 9);
      g.addColorStop(0, "rgba(" + hf + ",0.55)"); g.addColorStop(0.15, "rgba(" + hf + ",0.18)"); g.addColorStop(1, "rgba(" + hf + ",0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, hr * 9, 0, 2 * Math.PI); ctx.fill();
      for (var s = 0; s < 2; s++) {                                    // zwei gekreuzte Strahlen
        var lang = hr * 13;
        g = s ? ctx.createLinearGradient(hx, hy - lang, hx, hy + lang) : ctx.createLinearGradient(hx - lang, hy, hx + lang, hy);
        g.addColorStop(0, "rgba(" + hf + ",0)"); g.addColorStop(0.5, "rgba(" + hf + ",0.8)"); g.addColorStop(1, "rgba(" + hf + ",0)");
        ctx.fillStyle = g;
        if (s) ctx.fillRect(hx - 0.45, hy - lang, 0.9, 2 * lang); else ctx.fillRect(hx - lang, hy - 0.45, 2 * lang, 0.9);
      }
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.restore();

    /* 5. Ränder abdunkeln, unten kräftiger (dort stehen die Schriftzeilen) */
    g = ctx.createRadialGradient(B / 2, H * 0.45, Math.min(B, H) * 0.35, B / 2, H * 0.45, Math.max(B, H) * 0.75);
    g.addColorStop(0, "rgba(2,4,16,0)"); g.addColorStop(1, "rgba(2,4,16,0.62)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, B, H);
    g = ctx.createLinearGradient(0, L.zy - 60, 0, H);
    g.addColorStop(0, "rgba(2,4,16,0)"); g.addColorStop(0.45, "rgba(2,4,16,0.55)"); g.addColorStop(1, "rgba(2,4,16,0.72)");
    ctx.fillStyle = g; ctx.fillRect(0, L.zy - 60, B, H - L.zy + 60);

    himmelLager[schluessel] = c;
    return c;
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
  var NEIGUNG = 0.62;               // so flach schaut man auf die Bahnebene
  var SONNE_G = 23;                 // Größe der Sonne in Punkten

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

  function zeichneSystem(ctx, F, L, datum) {
    var mx = L.mx, my = L.my, ms = L.ms, g;
    /* Schein der Sonne */
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    g = ctx.createRadialGradient(mx, my, 0, mx, my, 150 * ms);
    g.addColorStop(0, "rgba(255,196,110,0.55)"); g.addColorStop(0.18, "rgba(255,150,70,0.22)");
    g.addColorStop(0.5, "rgba(255,120,80,0.06)"); g.addColorStop(1, "rgba(255,120,80,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, 150 * ms, 0, 2 * Math.PI); ctx.fill();
    ctx.restore();
    /* Bahnen */
    ctx.lineWidth = 1;
    PLANETEN.forEach(function (p) {
      ctx.strokeStyle = p.id === "erde" ? F.gold : F.bahn;
      ctx.globalAlpha = p.id === "erde" ? 0.75 : 1;
      ctx.beginPath(); ctx.ellipse(mx, my, p.r * ms, p.r * ms * NEIGUNG, 0, 0, 2 * Math.PI); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    /* Sonne und Planeten von hinten nach vorn */
    var koerper = PLANETEN.map(function (p) {
      var w = bahnLaenge(p, datum) * Math.PI / 180;
      return { p: p, x: mx + p.r * ms * Math.cos(w), y: my - p.r * ms * NEIGUNG * Math.sin(w), g: p.g * Math.pow(ms, 0.8) };
    });
    koerper.push({ sonne: true, y: my });
    koerper.sort(function (a, b) { return a.y - b.y; });
    koerper.forEach(function (k) {
      if (k.sonne) {
        var sg = SONNE_G * Math.pow(ms, 0.8);
        if (bilder.sonne) ctx.drawImage(bilder.sonne, mx - sg * 1.25, my - sg * 1.25, sg * 2.5, sg * 2.5);
        else { ctx.fillStyle = F.sonne; ctx.beginPath(); ctx.arc(mx, my, sg, 0, 2 * Math.PI); ctx.fill(); }
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        g = ctx.createRadialGradient(mx, my, 0, mx, my, sg * 1.5);
        g.addColorStop(0, "rgba(255,244,214,0.7)"); g.addColorStop(0.6, "rgba(255,200,120,0.25)"); g.addColorStop(1, "rgba(255,170,90,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, sg * 1.5, 0, 2 * Math.PI); ctx.fill();
        ctx.restore();
        return;
      }
      zeichnePlanet(ctx, k.p, k.x, k.y, k.g, mx, my);
      if (k.p.id === "erde") {                                         // Erde markieren
        ctx.strokeStyle = F.gold; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(k.x, k.y, k.g + 5, 0, 2 * Math.PI); ctx.stroke();
        ctx.fillStyle = F.gold; ctx.textAlign = "center";
        ctx.save();
        if ("letterSpacing" in ctx) ctx.letterSpacing = "2px";
        schreib(ctx, "ERDE", k.x, k.y + k.g + 22 * Math.sqrt(ms), 600, Math.round(12 * Math.sqrt(ms)), F.schrift);
        ctx.restore();
        ctx.textAlign = "left";
      }
    });
  }

  /* ---------- Schrift und Flächen ---------- */

  /* Text schreiben und so weit verkleinern, dass er in die Breite passt */
  function schreib(ctx, text, x, y, gewicht, groesse, familie, breite) {
    var g = groesse;
    do {
      ctx.font = gewicht + " " + g + "px " + familie;
      g -= 2;
    } while (breite && ctx.measureText(text).width > breite && g > 9);
    ctx.fillText(text, x, y);
  }

  function rundesRechteck(ctx, x, y, b, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + b, y, x + b, y + h, r);
    ctx.arcTo(x + b, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + b, y, r);
    ctx.closePath();
  }

  /* Ein Feld der Karte: dunkle, halb durchsichtige Fläche, darin kleine
     Überschrift, großer Wert und eine Zeile darunter */
  function zeichneFeld(ctx, F, L, x, y, titel, wert, zusatz) {
    var k = L.k, b = L.breit, rand = 18 * k, innen = b - 2 * rand;
    rundesRechteck(ctx, x, y, b, 124 * k, 14 * k);
    ctx.fillStyle = F.feld; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = F.feldRand; ctx.stroke();
    ctx.fillStyle = F.gold;
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = (1.5 * k) + "px";
    schreib(ctx, titel.toUpperCase(), x + rand, y + 31 * k, 600, Math.round(15 * k), F.schrift, innen);
    ctx.restore();
    ctx.fillStyle = F.text;
    schreib(ctx, wert, x + rand, y + 77 * k, 600, Math.round(40 * k), F.titel, innen);
    ctx.fillStyle = F.schwach;
    schreib(ctx, zusatz, x + rand, y + 105 * k, 400, Math.round(18 * k), F.schrift, innen);
  }

  /* beispiel = true schreibt „BEISPIEL“ in die Kopfzeile */
  function zeichne(canvas, L, e, name, heute, geburt, alterOrt, gewichtOrt, beispiel) {
    var B = L.B, H = L.H, g;
    if (canvas.width !== B * SCHARF || canvas.height !== H * SCHARF) { canvas.width = B * SCHARF; canvas.height = H * SCHARF; }
    var ctx = canvas.getContext("2d");
    var F = farben();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(SCHARF, SCHARF);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";

    /* Karte mit runden Ecken; alles Weitere bleibt innerhalb */
    ctx.save();
    rundesRechteck(ctx, 2, 2, B - 4, H - 4, 34);
    ctx.clip();

    /* Himmel: aus dem Geburtsdatum gewürfelt (ohne Datum ein fester) */
    var start = geburt ? geburt.getFullYear() * 10000 + (geburt.getMonth() + 1) * 100 + geburt.getDate() : 20261227;
    ctx.drawImage(baueHimmel(L, F, start), 0, 0, B, H);

    /* Sonnensystem, wie es am Geburtstag stand (ohne Datum: heute) */
    zeichneSystem(ctx, F, L, geburt || heute);
    ctx.textAlign = "center";
    ctx.fillStyle = F.schwach;
    schreib(ctx, geburt ? "So standen die Planeten an deinem Geburtstag" : "So stehen die Planeten heute",
      L.tx, L.ty, "italic 400", Math.round(17 * Math.sqrt(L.ms)), F.schrift);
    ctx.textAlign = "left";

    /* Kopfzeile */
    ctx.fillStyle = F.gold;
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = "6px";
    schreib(ctx, "KOSMISCHER AUSWEIS", 60, 84, 700, 32, F.titel);
    if (beispiel) {
      if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
      ctx.textAlign = "right";
      ctx.fillStyle = F.text;
      schreib(ctx, "BEISPIEL", B - 60, 84, 700, 24, F.schrift);
    }
    ctx.restore();
    g = ctx.createLinearGradient(60, 0, B - 60, 0);
    g.addColorStop(0, F.gold); g.addColorStop(0.55, F.akzent); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(60, 104, B - 120, 1.5);

    /* Name und vier Felder */
    ctx.fillStyle = F.gold;
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = (1.5 * L.k) + "px";
    schreib(ctx, "NAME", L.nx, L.ny, 600, Math.round(15 * L.k), F.schrift);
    ctx.restore();
    ctx.fillStyle = F.text;
    schreib(ctx, name || "Erdling", L.nx, L.ny + L.ng * 1.08, 700, L.ng, F.titel, B - 60 - L.nx);

    var strich = "–";
    var s = e && e.stern;
    var f = faktor(gewichtOrt), mal = zahl(f, 2);
    zeichneFeld(ctx, F, L, L.x1, L.y1, "Alter auf " + ORTE[alterOrt].art + " " + ORTE[alterOrt].name,
      e ? zahl(e.dortJahre, e.dortJahre < 10 ? 2 : 1) + " Jahre" : strich,
      e ? "nächster Geburtstag " + datumKurz(e.dortTag) : "ein Jahr dauert dort " + zahl(planet(alterOrt).tage, 0) + " Tage");
    zeichneFeld(ctx, F, L, L.x2, L.y1, "Gewicht auf " + ORTE[gewichtOrt].art + " " + ORTE[gewichtOrt].name,
      e && e.dortKg ? zahl(e.dortKg, e.dortKg < 20 ? 1 : 0) + " kg" : "× " + mal,
      gewichtOrt === "erde" ? "wie zu Hause" : e && e.dortKg ? mal + "-mal so viel wie zu Hause" : "mal dein Gewicht von zu Hause");
    zeichneFeld(ctx, F, L, L.x1, L.y2, "Geburtstagsstern",
      e ? (s ? s.name : "noch keiner") : strich,
      e ? (s ? s.bild + " · " + zahl(s.lj, 1) + " Lichtjahre" : "Alpha Centauri: 4,4 Lichtjahre")
        : "sein Licht ist so alt wie du");
    zeichneFeld(ctx, F, L, L.x2, L.y2, "Reise um die Sonne",
      e ? kmText(e.km) : strich,
      "mit 107 000 km/h, unbemerkt");

    /* Fuß: dein Alter auf allen acht Planeten (ohne Datum: Länge eines
       Jahres dort), darunter der Ausstellungstag */
    var zy = L.zy, breit = (B - 120) / 8, kf = L.k === 1 ? 1 : 1.12;
    ctx.fillStyle = F.linie;
    ctx.fillRect(60, zy, B - 120, 1);
    ctx.fillStyle = F.gold;
    ctx.save();
    if ("letterSpacing" in ctx) ctx.letterSpacing = (1.5 * kf) + "px";
    schreib(ctx, e ? "DEIN ALTER AUF JEDEM PLANETEN, IN SEINEN JAHREN" : "SO LANGE DAUERT EIN JAHR, IN ERDJAHREN",
      60, zy + 30 * kf, 600, Math.round(15 * kf), F.schrift, B - 120);
    ctx.restore();
    PLANETEN.forEach(function (p, i) {
      var x = 60 + i * breit, y = zy + 68 * kf, g = (p.id === "saturn" ? 9.5 : 12) * kf;
      zeichnePlanet(ctx, p, x + 14 * kf, y, g, x - 400, y - 250);
      var wert = e ? e.tage / p.tage : p.tage / ERD_JAHR;
      ctx.fillStyle = F.schwach;
      schreib(ctx, p.name, x + 36 * kf, y - 4 * kf, 400, Math.round(14 * kf), F.schrift, breit - 40 * kf);
      ctx.fillStyle = F.text;
      schreib(ctx, zahl(wert, wert >= 100 ? 0 : wert >= 10 ? 1 : 2), x + 36 * kf, y + 18 * kf, 600, Math.round(21 * kf), F.titel, breit - 40 * kf);
    });
    ctx.fillStyle = F.schwach;
    schreib(ctx, "Ausgestellt am " + datumLang(heute), 60, H - 44, 400, Math.round(19 * L.k), F.schrift);
    ctx.textAlign = "right";
    ctx.fillStyle = F.gold;
    schreib(ctx, "Astrophysikus", B - 60, H - 44, 700, Math.round(26 * L.k), F.titel);
    ctx.textAlign = "left";
    ctx.restore();

    /* Rand: feine Linie, die von Gold nach Lila läuft */
    g = ctx.createLinearGradient(0, 0, B, H);
    g.addColorStop(0, F.gold); g.addColorStop(0.5, F.akzent); g.addColorStop(1, F.gold);
    rundesRechteck(ctx, 2.5, 2.5, B - 5, H - 5, 34);
    ctx.lineWidth = 2.5; ctx.strokeStyle = g; ctx.stroke();
    rundesRechteck(ctx, 13, 13, B - 26, H - 26, 25);
    ctx.lineWidth = 1; ctx.strokeStyle = F.feldRand; ctx.stroke();
  }

  /* ---------- Text unter der Karte ---------- */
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

  function schreibErgebnis(ziel, e, heute, alterOrt, gewichtOrt) {
    ziel.textContent = "";
    if (!e) return;
    var h = document.createElement("h2");
    h.textContent = "Was auf deiner Karte steht";
    ziel.append(h);
    var liste = document.createElement("div");
    liste.className = "ka-punkte";
    ziel.append(liste);

    var ao = ORTE[alterOrt], go = ORTE[gewichtOrt], umlauf = planet(alterOrt).tage;
    var artikel = ao.art === "der" ? "Die " : "Der ";
    absatz(liste, "Auf " + ao.art + " " + ao.name + " bist du " + zahl(e.dortJahre, e.dortJahre < 10 ? 2 : 1) + " Jahre alt",
      "Du lebst seit " + zahl(Math.floor(e.tage), 0) + " Tagen. " + artikel + ao.name + " braucht für eine Runde um die Sonne " +
      zahl(umlauf, umlauf < 1000 ? 2 : 0) + " Tage" +
      (umlauf > 366 ? ", weil " + (ao.art === "der" ? "sie" : "er") + " weiter außen kreist und dort langsamer unterwegs ist"
        : umlauf < 365 ? ", weil " + (ao.art === "der" ? "sie" : "er") + " näher an der Sonne kreist und dort schneller unterwegs ist" : "") +
      ". Deinen " + e.dortNr + ". Geburtstag auf " + ao.art + " " + ao.name + " feierst du am " + datumLang(e.dortTag) + ".");

    absatz(liste, e.dortKg
      ? "Auf " + go.art + " " + go.name + " zeigt die Waage " + zahl(e.dortKg, e.dortKg < 20 ? 1 : 0) + " kg"
      : "Auf " + go.art + " " + go.name + " zeigt die Waage das " + zahl(faktor(gewichtOrt), 2) + "-Fache",
      go.satz + (gewichtOrt === "erde" ? "" : " An dir selbst ändert sich dabei nichts, deine Masse bleibt gleich."));

    var s = e.stern;
    if (s) {
      absatz(liste, "Dein Geburtstagsstern ist " + s.name,
        s.name + " steht im Sternbild " + s.bild + ". " + sternSatz(e, heute) +
        (s.sued ? " Von Mitteleuropa aus kommt er leider nicht über den Horizont, dafür musst du in den Süden reisen."
          : s.mag <= 2.5 ? " Er gehört zu den hellen Sternen und ist auch am Stadthimmel zu finden."
          : " Unter einem dunklen Himmel siehst du ihn mit bloßem Auge."));
    } else {
      var rest = (window.AUSWEIS_STERNE[0][0] - e.jahre);
      absatz(liste, "Dein Geburtstagsstern kommt noch",
        "Der nächste helle Stern, Alpha Centauri, ist 4,4 Lichtjahre entfernt. Sein Licht von deinem Geburtstag ist " +
        "noch unterwegs und kommt in " + (Math.round(rest) < 1 ? "wenigen Monaten"
          : Math.round(rest) === 1 ? "etwa einem Jahr" : "etwa " + Math.round(rest) + " Jahren") + " an.");
    }

    var merkur = e.tage / PLANETEN[0].tage, neptun = e.tage / PLANETEN[7].tage;
    absatz(liste, "Auf dem Merkur wärst du schon " + zahl(merkur, 0),
      "Unten auf der Karte steht dein Alter in den Jahren jedes Planeten. Je näher ein Planet an der Sonne " +
      "kreist, desto kürzer ist sein Weg und desto schneller ist er unterwegs. Merkur schafft eine Runde in 88 Tagen, " +
      "Neptun braucht dafür 165 Erdjahre. " + (neptun < 1
        ? "Dort hast du deshalb erst " + zahl(neptun * 100, 0) + " Prozent deines ersten Jahres hinter dir."
        : "Dort bist du deshalb erst " + zahl(neptun, 2) + " Jahre alt."));

    absatz(liste, "Du bist " + kmText(e.km).replace("Mrd.", "Milliarden").replace("Mio.", "Millionen") + " gereist",
      "Die Erde legt auf ihrer Bahn um die Sonne in jedem Jahr 939,9 Millionen Kilometer zurück, knapp 30 Kilometer " +
      "in jeder Sekunde. Du bist bei jeder dieser " + zahl(e.jahre, 1) + " Runden dabei gewesen. Zu spüren ist davon " +
      "nichts, weil sich alles um dich herum genauso schnell mitbewegt.");
  }

  /* ---------- Start ---------- */
  /* Angaben der Beispielkarte, erfunden */
  var BEISPIEL = { name: "Mia", kg: 65, geburt: new Date(1998, 7, 12, 12) };

  function start() {
    var canvas = $("ka-bild");
    if (!canvas) return;
    var feldDatum = $("ka-datum"), feldGewicht = $("ka-gewicht"), feldName = $("ka-name");
    var wahlAlter = $("ka-alter-ort"), wahlGewicht = $("ka-gewicht-ort");
    var fehler = $("ka-fehler"), ergebnis = $("ka-ergebnis");
    var knopfSpeichern = $("ka-speichern"), knopfTeilen = $("ka-teilen"), knopfDrucken = $("ka-drucken");
    var heute = new Date();
    heute.setHours(12, 0, 0, 0);
    /* spätestes Geburtsdatum: heute (JJJJ-MM-TT in Ortszeit) */
    feldDatum.max = heute.getFullYear() + "-" + ("0" + (heute.getMonth() + 1)).slice(-2) + "-" + ("0" + heute.getDate()).slice(-2);

    /* unter 52rem Fensterbreite (Handy-Layout der Website) die Karte hochkant */
    var schmal = window.matchMedia("(max-width: 52rem)");

    var format = QUER, druckt = false;
    window.addEventListener("beforeprint", function () { druckt = true; });
    window.addEventListener("afterprint", function () { druckt = false; neu(); });

    function lies() {
      var meldung = "";
      var geburt = null, kg = null;
      var teile = /^(\d{4})-(\d{2})-(\d{2})$/.exec(feldDatum.value);
      if (teile) {
        geburt = new Date(+teile[1], +teile[2] - 1, +teile[3], 12);
        if (geburt > heute) { geburt = null; meldung = "Das Geburtsdatum liegt in der Zukunft."; }
        else if (+teile[1] < 1900) { geburt = null; meldung = "Bitte ein Geburtsjahr ab 1900 eingeben."; }
      }
      var roh = feldGewicht.value.trim().replace(",", ".");
      if (roh) {
        kg = Number(roh);
        if (!isFinite(kg) || kg < 1 || kg > 500) { kg = null; meldung = "Das Gewicht bitte als Zahl zwischen 1 und 500 kg eingeben."; }
      }
      fehler.textContent = meldung;
      fehler.hidden = !meldung;
      return { geburt: geburt, kg: kg, alterOrt: planet(wahlAlter.value) ? wahlAlter.value : "mars",
        gewichtOrt: ORTE[wahlGewicht.value] ? wahlGewicht.value : "jupiter", name: feldName.value.trim().replace(/\s+/g, " ") };
    }

    function neu() {
      var ein = lies();
      var e = ein.geburt ? rechne(ein.geburt, ein.kg, heute, ein.alterOrt, ein.gewichtOrt) : null;
      /* Ohne Geburtsdatum zeigt die Karte ein Beispiel, damit man sieht, was
         man bekommt. Eigene Angaben (Name, Gewicht) gelten auch darin schon. */
      var bsp = e ? null : rechne(BEISPIEL.geburt, ein.kg || BEISPIEL.kg, heute, ein.alterOrt, ein.gewichtOrt);
      $("ka-karte-titel").textContent = e ? "Deine Karte" : "So sieht eine Karte aus";
      /* Beim Drucken meldet der Browser ein schmales Fenster (Papierbreite).
         Die Karte soll dann so bleiben, wie sie auf dem Bildschirm war. */
      if (!druckt) format = schmal.matches ? HOCH : QUER;
      zeichne(canvas, format, e || bsp, ein.name || (e ? "" : BEISPIEL.name), heute, ein.geburt || BEISPIEL.geburt, ein.alterOrt, ein.gewichtOrt, !e);
      schreibErgebnis(ergebnis, e, heute, ein.alterOrt, ein.gewichtOrt);
      knopfSpeichern.disabled = knopfTeilen.disabled = knopfDrucken.disabled = !e;
      canvas.setAttribute("aria-label", e
        ? "Kosmischer Ausweis" + (ein.name ? " von " + ein.name : "") + ": Alter auf " + ORTE[ein.alterOrt].art + " " + ORTE[ein.alterOrt].name + " " + zahl(e.dortJahre, 1) +
          " Jahre" + (e.dortKg ? ", Gewicht auf " + ORTE[ein.gewichtOrt].art + " " + ORTE[ein.gewichtOrt].name + " " + zahl(e.dortKg, 0) + " Kilogramm" : "") +
          (e.stern ? ", Geburtstagsstern " + e.stern.name : "") + ", Reise um die Sonne " + kmText(e.km)
        : "Kosmischer Ausweis, Beispiel");
    }

    [feldDatum, feldGewicht, feldName, wahlAlter, wahlGewicht].forEach(function (f) { f.addEventListener("input", neu); });

    /* Die Karte benutzt die Schriften der Seite. Sind sie noch nicht geladen,
       zeichnet der Browser mit einer Ersatzschrift; deshalb danach noch einmal. */
    neu();
    ladeBilder(neu);
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('700 40px "Fraunces"'), document.fonts.load('600 20px "Literata"'),
        document.fonts.load('400 20px "Literata"')]).then(neu, function () {});
    }
    if (schmal.addEventListener) schmal.addEventListener("change", neu);
    /* Wechsel zwischen Hell und Dunkel: Karte neu zeichnen */
    new MutationObserver(neu).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    /* ----- Speichern und Teilen: Das Bild entsteht erst jetzt als Datei ----- */
    function alsDatei(fertig) {
      /* JPEG: Der Sternenhimmel wäre als PNG rund 5 MB groß, so ist es unter 1 MB.
         JPEG kennt keine Durchsichtigkeit, deshalb erst dunkel unterlegen. */
      var kopie = document.createElement("canvas");
      kopie.width = canvas.width; kopie.height = canvas.height;
      var k = kopie.getContext("2d");
      k.fillStyle = farben().himmel[0];
      k.fillRect(0, 0, kopie.width, kopie.height);
      k.drawImage(canvas, 0, 0);
      kopie.toBlob(function (blob) {
        if (blob) fertig(new File([blob], "kosmischer-ausweis.jpg", { type: "image/jpeg" }));
      }, "image/jpeg", 0.93);
    }

    knopfSpeichern.addEventListener("click", function () {
      alsDatei(function (datei) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(datei);
        a.download = datei.name;
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      });
    });

    /* „Drucken“: Im Druck bleibt nur die Karte übrig (Regeln am Ende des
       Abschnitts „Kosmischer Ausweis“ in css/teile/werkzeuge.css). */
    knopfDrucken.addEventListener("click", function () { druckt = true; window.print(); });

    /* „Teilen“ öffnet das Teilen-Menü des Geräts (vor allem am Handy). Der
       Knopf erscheint nur, wenn der Browser Bilder teilen kann. */
    var probe;
    try { probe = new File([""], "probe.jpg", { type: "image/jpeg" }); } catch (x) { probe = null; }
    if (probe && navigator.canShare && navigator.canShare({ files: [probe] })) {
      knopfTeilen.hidden = false;
      knopfTeilen.addEventListener("click", function () {
        alsDatei(function (datei) {
          navigator.share({ files: [datei], title: "Mein kosmischer Ausweis" }).catch(function () {});
        });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
