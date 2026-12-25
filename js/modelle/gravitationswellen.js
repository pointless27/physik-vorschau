/* =========================================================================
   Modell der Seite Gravitationswellen: „wellenohr“
   Zwei Schwarze Löcher oder Neutronensterne umkreisen sich, senden
   Gravitationswellen aus und verschmelzen. Zwei Arten, das zu erleben:
     Zeitlupe  die letzten fünf Umläufe, mit den Wellen im Raum ringsum
               (Abstände, Körper und Wellenlänge im selben Maßstab)
     Anhören   das Signal in Echtzeit als Ton (Web Audio)

   PHYSIK (vereinfachte Rechnung, in Python geprüft)
   Gerechnet wird in Vielfachen von M = G(m1+m2)/c² (Länge) bzw. M/c (Zeit).
     x = π·M·f            dimensionslose Frequenz der Welle
     Abstand   a/M = x^(−2/3)                       (drittes Kepler-Gesetz)
     Restzeit  τ/M = 5/(256·ν) · x^(−8/3)           (Quadrupolformel)
     Restphase φ   = 1/(16·ν) · x^(−5/3)            ν = m1·m2/(m1+m2)²
   Diese Newton-Näherung gilt bis kurz vor dem Verschmelzen. Sie wird bis
   a = 3M (Schwarze Löcher) bzw. bis zur Berührung (Neutronensterne)
   benutzt, danach klingt das neue Schwarze Loch mit seiner Eigenfrequenz
   aus (Näherungsformeln von Berti u. a. 2006, Endspin nach Barausse/Rezzolla).
   Probe GW150914: 36 + 29 M☉ → 175 Hz beim Verschmelzen, 253 Hz im
   Ausklang, h = 1,1·10⁻²¹ (gemessen: 150 Hz, rund 250 Hz, 1,0·10⁻²¹).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var KM_SONNE = 1.4767;                  // G·M☉/c² in km
  var S_SONNE = 4.9255e-6;                // G·M☉/c³ in s
  var KM_MEGAPARSEC = 3.0857e19;
  var R_NEUTRONENSTERN = 12;              // km
  var GRENZE = 2.3;                       // darunter Neutronenstern (Sonnenmassen)
  var UMLAEUFE = 5;                       // so viele zeigt die Zeitlupe
  var AUSRICHTUNG = 0.4;                  // mittlere Empfindlichkeit für Lage und Richtung

  /* z = Rotverschiebung: Sie dehnt das Signal, der Ton kommt tiefer an. */
  var PAARE = [
    { name: "Das erste Signal (2015)", m1: 36, m2: 29, z: 0.09, mpc: 410, weit: "1,3 Mrd. Lichtjahre" },
    { name: "Neutronensterne (2017)", m1: 1.46, m2: 1.27, z: 0.01, mpc: 40, weit: "130 Mio. Lichtjahre" },

    { name: "Schwergewichte (2023)", m1: 137, m2: 103, z: 0.39, mpc: 2200, weit: "rund 5 Mrd. Lichtjahre" }
  ];

  /* Alles, was zu einem Paar gehört: Phase, Stärke und Abstand zu jeder Zeit.
     t in Sekunden, t = 0 ist der Moment der Verschmelzung. */
  function berechne(m1, m2, rot) {
    var m = m1 + m2, nu = m1 * m2 / (m * m);
    var M = m * S_SONNE * (1 + rot);
    var stern1 = m1 < GRENZE, stern2 = m2 < GRENZE;
    var r1 = stern1 ? R_NEUTRONENSTERN / (KM_SONNE * m) : 2 * m1 / m;
    var r2 = stern2 ? R_NEUTRONENSTERN / (KM_SONNE * m) : 2 * m2 / m;
    var aEnde = Math.max(3, r1 + r2);
    var xEnde = Math.pow(aEnde, -1.5);
    var tauEnde = 5 / (256 * nu) * M * Math.pow(xEnde, -8 / 3);
    var phiEnde = Math.pow(xEnde, -5 / 3) / (16 * nu);
    var fEnde = xEnde / (Math.PI * M);

    var spin = 3.4641 * nu - 3.5171 * nu * nu + 2.5763 * nu * nu * nu;
    var rest = 1 - 0.048 * 16 * nu * nu;  // Masse nach der Verschmelzung (Anteil)
    var fAus, tauAus;
    if (stern1 && stern2) {               // Ausklang wurde noch nie gemessen: rasch ausblenden
      fAus = fEnde; tauAus = 0.0008;
    } else {
      fAus = (1.5251 - 1.1568 * Math.pow(1 - spin, 0.1292)) / (2 * Math.PI * rest * M);
      tauAus = (0.7 + 1.4187 * Math.pow(1 - spin, -0.499)) / (Math.PI * fAus);
    }
    var tauWechsel = 10 * M;

    function xBei(t) { return Math.pow(5 * M / (256 * nu * (tauEnde - t)), 3 / 8); }
    return {
      m: m, nu: nu, M: M, r1: r1, r2: r2, stern1: stern1, stern2: stern2,
      aEnde: aEnde, spin: spin, rest: rest, tauAus: tauAus,
      fHoch: Math.max(fEnde, fAus),
      phase: function (t) {
        if (t < 0) return phiEnde - Math.pow(xBei(t), -5 / 3) / (16 * nu);
        return 2 * Math.PI * (fAus * t - (fAus - fEnde) * tauWechsel * (1 - Math.exp(-t / tauWechsel)));
      },
      frequenz: function (t) {
        if (t < 0) return xBei(t) / (Math.PI * M);
        return fAus - (fAus - fEnde) * Math.exp(-t / tauWechsel);
      },
      staerke: function (t) {             // 1 = beim Verschmelzen
        return t < 0 ? aEnde * Math.pow(xBei(t), 2 / 3) : Math.exp(-t / tauAus);
      },
      abstand: function (t) { return t < 0 ? Math.pow(xBei(t), -2 / 3) : 0; },
      /* Startzeiten: soundsoviel Phase bzw. ab einer Frequenz */
      startPhase: function (phi) {
        var x = Math.pow(16 * nu * (phiEnde + phi), -3 / 5);
        return tauEnde - 5 / (256 * nu) * M * Math.pow(x, -8 / 3);
      },
      startFrequenz: function (f) {
        return tauEnde - 5 / (256 * nu) * M * Math.pow(Math.PI * M * f, -8 / 3);
      }
    };
  }

  function wellenohr(fig) {
    var z = { paar: 0, m1: 36, m2: 29, art: "lupe", t: 0, spielt: false, hoeher: false };
    var p, von, bis, zeitlupe;
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Gemessen:", "Gemessenes Paar wählen",
      PAARE.map(function (q) { return q.name; }), function (i) {
        z.paar = i; z.m1 = PAARE[i].m1; z.m2 = PAARE[i].m2;
        r1.setze(Math.log10(z.m1)); r2.setze(Math.log10(z.m2));
        markiere(wahl, i); neu();
      });
    markiere(wahl, 0);
    var tonwahl = auswahl(teil.bedienung, "Tonhöhe:", "Tonhöhe wählen",
      ["echt", "4-mal so hoch"], function (i) {
        z.hoeher = i === 1; markiere(tonwahl, i);
        if (z.art === "ohr" && z.spielt) { halt(); anhoeren(); }
      });
    markiere(tonwahl, 0);

    var bild = leinwand(teil.buehne, "wo-buehne",
      "Zwei Körper umkreisen sich, von ihnen laufen spiralförmige Gravitationswellen nach außen. Darunter das Signal, das auf der Erde ankommt.",
      function (b) { return b < 560 ? Math.round(b * 1.25) : begrenze(b * 0.68, 400, 560); },
      function () { malen(); });

    function masseText(w) {
      var m = runde(Math.pow(10, w));
      return zahl(m, m < 10 ? 1 : 0) + ", " + (m < GRENZE ? "Neutronenstern" : "Schwarzes Loch");
    }
    function runde(m) { return m < 10 ? Math.round(m * 10) / 10 : Math.round(m); }
    function masseRegler(name, feld) {
      return regler(teil.regler, { name: name, min: 0.08, max: 2.18, schritt: 0.001,
        wert: Math.log10(z[feld]), anzeige: masseText }, function (w) {
        z[feld] = runde(Math.pow(10, w)); markiere(wahl, -1); neu();
      });
    }
    var r1 = masseRegler("Sonnenmassen 1", "m1"), r2 = masseRegler("Sonnenmassen 2", "m2");
    var rt = regler(teil.regler, { name: "Zeitpunkt", min: 0, max: 1, schritt: 0.002, wert: 0,
      anzeige: function () { return p ? zeitText(z.t) : ""; } }, function (w) {
      halt();
      if (z.art !== "lupe") lupeEinstellen();
      z.t = w >= 1 ? bis : von + w * (bis - von); anzeigen(); malen();
    });

    var los = knopf(teil.knoepfe, "▶ Zeitlupe", "haupt", function () {
      if (z.spielt && z.art === "lupe") { halt(); anzeigen(); return; }
      halt();
      if (z.art !== "lupe" || z.t >= bis) { lupeEinstellen(); }
      if (wenigBewegung) { z.t = 45 * p.M; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    var hoer = knopf(teil.knoepfe, "▶ Anhören", "haupt", function () {
      if (z.spielt && z.art === "ohr") { halt(); anzeigen(); return; }
      halt(); anhoeren();
    });

    var werte = werteLeiste(teil.bedienung, [["f", "Tonhöhe"], ["a", "Abstand"], ["n", "Umläufe je Sekunde (bei uns gemessen)"],
      ["v", "Tempo zueinander"], ["l", "Messarm (4 km)"]]);

    /* --- Ton ------------------------------------------------------------ */
    var ton = null, quelle = null, tonStart = 0;
    function anhoeren() {
      z.art = "ohr";
      von = p.stern1 && p.stern2 ? -8 : p.startFrequenz(20);
      von = begrenze(von, -8, -0.05);
      bis = Math.max(80 * p.M, 0.02);
      z.t = von; z.spielt = true;
      var Klasse = window.AudioContext || window.webkitAudioContext;
      if (Klasse) {
        ton = ton || new Klasse();
        if (ton.state === "suspended") ton.resume();
        var rate = ton.sampleRate, n = Math.ceil((bis - von) * rate), k = z.hoeher ? 4 : 1;
        var puffer = ton.createBuffer(1, n, rate), daten = puffer.getChannelData(0);
        var blende = Math.min(0.03, (bis - von) / 6) * rate;
        for (var i = 0; i < n; i++) {
          var t = von + i / rate;
          daten[i] = 0.7 * p.staerke(t) * Math.cos(k * p.phase(t)) *
            Math.min(1, i / blende, (n - i) / (0.005 * rate));
        }
        quelle = ton.createBufferSource();
        quelle.buffer = puffer; quelle.connect(ton.destination);
        tonStart = ton.currentTime + 0.06;
        quelle.start(tonStart);
      } else {
        ton = null;
      }
      letzte = null; anzeigen();
      if (wenigBewegung) { z.spielt = false; z.t = bis; anzeigen(); malen(); return; }
      requestAnimationFrame(takt);
    }
    function halt() {
      z.spielt = false;
      if (quelle) { try { quelle.stop(); } catch (e) { /* war schon zu Ende */ } quelle = null; }
    }

    /* --- Ablauf --------------------------------------------------------- */
    function lupeEinstellen() {
      z.art = "lupe";
      von = p.startPhase(UMLAEUFE * 4 * Math.PI);
      bis = 150 * p.M;
      /* So langsam, dass die Wellen höchstens viermal je Sekunde wechseln */
      zeitlupe = p.fHoch / 4;
      z.t = von;
    }
    function neu() {
      halt();
      p = berechne(z.m1, z.m2, PAARE[z.paar].z);
      lupeEinstellen(); anzeigen(); malen();
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      if (z.art === "lupe") z.t = Math.min(bis, z.t + dt / zeitlupe);
      else if (ton) z.t = begrenze(von + ton.currentTime - tonStart, von, bis);
      else z.t = Math.min(bis, z.t + dt);
      if (z.t >= bis) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    /* --- Zahlen --------------------------------------------------------- */
    function zeitText(t) {
      var b = Math.abs(t), wort = t < 0 ? " vorher" : " danach";
      if (b < 1e-6) return "Verschmelzung";
      return (b >= 1 ? zahl(b, 1) + " s" : zahl(b * 1000, b < 0.01 ? 1 : 0) + " ms") + wort;
    }
    function hochzahl(n) {
      return String(n).replace("-", "⁻").replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; });
    }
    function art() {
      if (p.stern1 && p.stern2) return "Zwei Neutronensterne";
      return p.stern1 || p.stern2 ? "Ein Schwarzes Loch und ein Neutronenstern" : "Zwei Schwarze Löcher";
    }
    function anzeigen() {
      los.textContent = z.spielt && z.art === "lupe" ? "❚❚ Anhalten" : "▶ Zeitlupe";
      hoer.textContent = z.spielt && z.art === "ohr" ? "❚❚ Anhalten" : "▶ Anhören (Echtzeit)";
      var f = p.frequenz(z.t), a = p.abstand(z.t), vorher = z.t < 0;
      var stumm = p.staerke(z.t) < 0.02;
      werte.f.textContent = stumm ? "still" : tausender(Math.round(f)) + " Hz";
      werte.a.textContent = vorher ? tausender(Math.round(a * KM_SONNE * p.m)) + " km" : "verschmolzen";
      werte.n.textContent = vorher ? zahl(f / 2, f < 40 ? 1 : 0) : "–";
      werte.v.textContent = vorher ? Math.round(100 / Math.sqrt(a)) + " % Licht" : "–";
      var d = AUSRICHTUNG * 4 * p.nu * p.m * (1 + PAARE[z.paar].z) * KM_SONNE /
        (PAARE[z.paar].mpc * KM_MEGAPARSEC) / p.aEnde * p.staerke(z.t) * 4000;
      var e = Math.floor(Math.log10(d));
      werte.l.textContent = stumm ? "fast nichts" : zahl(d / Math.pow(10, e), 1) + " · 10" + hochzahl(e) + " m";
      if (z.art === "lupe") rt.setze((z.t - von) / (bis - von)); else rt.auffrischen();

      var satz;
      if (z.art === "ohr") {
        satz = z.spielt ? "Du hörst das Signal, wie es bei uns ankommt. Für das Auge kreist das Paar viel zu schnell."
          : "Das war das Signal in Echtzeit. Nichts gehört? Sehr tiefe Töne schaffen kleine Lautsprecher nicht: Nimm Kopfhörer oder „4-mal so hoch“.";
      } else if (z.t <= von) {
        satz = art() + ", " + PAARE[z.paar].weit + " entfernt, fünf Umläufe vor dem Ende.";
      } else if (z.t < 0) {
        satz = a > 1.7 * p.aEnde ? "Das Paar verliert Energie an die Wellen, rückt zusammen und kreist dadurch schneller."
          : "Jetzt geht alles ganz schnell: Die Wellen folgen immer dichter aufeinander.";
      } else if (z.t < bis) {
        satz = p.stern1 && p.stern2 ? "Die Sterne berühren sich. Was danach geschieht, hat noch kein Detektor gemessen."
          : "Verschmolzen. Das neue Schwarze Loch zittert kurz nach, die letzten Wellen laufen hinaus.";
      } else {
        satz = p.stern1 && p.stern2 ? "Das Signal ist vorbei. Das Leuchten der Trümmer beginnt erst."
          : "Übrig bleibt ein Schwarzes Loch mit " + zahl(p.rest * p.m, p.m < 20 ? 1 : 0) +
            " Sonnenmassen. " + zahl((1 - p.rest) * p.m, 1) + " Sonnenmassen sind als Wellen davongelaufen.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* --- Zeichnen ------------------------------------------------------- */
    var feld = document.createElement("canvas"), feldBild = null;
    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var streifen = b < 560 ? 104 : 120, hoch = h - streifen;
      var halb = b < 560 ? 42 : 58;                      // halbe Bildbreite in M
      var s = b / 2 / halb, mx = b / 2, my = hoch / 2;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      if (z.art === "lupe") { maleWellen(c, b, hoch, s); maleKoerper(c, mx, my, s); }
      else maleSchleier(c, mx, my, s);
      maleMassstab(c, s, hoch);
      maleRing(c, b);
      maleSignal(c, b, hoch, streifen);
    }

    /* Wellen im Raum: An jedem Ort im Abstand r kommt an, was das Paar vor
       der Zeit r/c ausgesandt hat. Daraus entsteht die Spirale. */
    function maleWellen(c, b, hoch, s) {
      var stufe = 4, gb = Math.ceil(b / stufe), gh = Math.ceil(hoch / stufe);
      if (feld.width !== gb || feld.height !== gh || !feldBild) {
        feld.width = gb; feld.height = gh;
        feldBild = feld.getContext("2d").createImageData(gb, gh);
      }
      var n = Math.ceil(Math.hypot(b, hoch) / 2 / s) + 3;
      var ph = new Float64Array(2 * n), st = new Float64Array(2 * n);
      for (var i = 0; i < 2 * n; i++) {
        var r = i / 2, t = z.t - r * p.M;
        ph[i] = p.phase(t);
        var innen = Math.max(p.abstand(t) * 0.75, 2.5);
        var rand = begrenze((r - innen) / (innen + 2), 0, 1);
        st[i] = p.staerke(t) * rand * 1.5 / Math.sqrt(1 + r / 12);
      }
      var grund = farbe("hr-himmel"), plus = farbe("hr-b"), minus = farbe("hr-m"), d = feldBild.data, k = 0;
      for (var y = 0; y < gh; y++) {
        var dy = ((y + 0.5) * stufe - hoch / 2) / s;
        for (var x = 0; x < gb; x++) {
          var dx = ((x + 0.5) * stufe - b / 2) / s;
          var q = Math.sqrt(dx * dx + dy * dy) * 2, j = q | 0, u = q - j;
          var w = (st[j] * (1 - u) + st[j + 1] * u) *
            Math.cos(ph[j] * (1 - u) + ph[j + 1] * u - 2 * Math.atan2(dy, dx));
          var f = w > 0 ? plus : minus;
          var g = Math.min(0.85, Math.abs(w));
          d[k++] = grund[0] + (f[0] - grund[0]) * g;
          d[k++] = grund[1] + (f[1] - grund[1]) * g;
          d[k++] = grund[2] + (f[2] - grund[2]) * g;
          d[k++] = 255;
        }
      }
      feld.getContext("2d").putImageData(feldBild, 0, 0);
      c.imageSmoothingEnabled = true;
      c.drawImage(feld, 0, 0, gb * stufe, gh * stufe);
    }

    function kugel(c, x, y, r, stern, quetsch, winkel) {
      r = Math.max(r, 2.5);
      c.beginPath();
      c.ellipse(x, y, r * (1 + quetsch), r * (1 - quetsch), winkel, 0, 2 * Math.PI);
      c.fillStyle = rgba(farbe(stern ? "stern-n" : "hr-loch"));
      c.fill();
      c.lineWidth = 1.6;
      c.strokeStyle = rgba(farbe(stern ? "hr-spur" : "stern-ring"));
      c.stroke();
    }
    function maleKoerper(c, mx, my, s) {
      var w = p.phase(z.t) / 2;
      if (z.t >= 0) {
        var beide = p.stern1 && p.stern2;
        var r = beide ? Math.max(p.r1, p.r2) * 1.2 : p.rest * (1 + Math.sqrt(1 - p.spin * p.spin));
        kugel(c, mx, my, r * s, beide, 0.22 * p.staerke(z.t), w);
        return;
      }
      var u1 = z.m2 / p.m, u2 = z.m1 / p.m;
      /* Spur des letzten halben Umlaufs */
      c.lineWidth = 1.5; c.strokeStyle = rgba(farbe("hr-spur"), 0.45);
      [u1, -u2].forEach(function (u) {
        c.beginPath();
        var dauer = 1 / p.frequenz(z.t);
        for (var i = 0; i <= 40; i++) {
          var t = z.t - dauer * i / 40, a = p.abstand(t) * u * s, wi = p.phase(t) / 2;
          c.lineTo(mx + a * Math.cos(wi), my + a * Math.sin(wi));
        }
        c.stroke();
      });
      var ab = p.abstand(z.t) * s;
      kugel(c, mx + ab * u1 * Math.cos(w), my + ab * u1 * Math.sin(w), p.r1 * s, p.stern1, 0, 0);
      kugel(c, mx - ab * u2 * Math.cos(w), my - ab * u2 * Math.sin(w), p.r2 * s, p.stern2, 0, 0);
    }
    /* Beim Anhören: nur ein verwischter Ring, kein Flackern */
    function maleSchleier(c, mx, my, s) {
      if (z.t >= 0) {
        kugel(c, mx, my, Math.max(p.r1, p.r2) * 1.6 * s, p.stern1 && p.stern2, 0, 0);
        return;
      }
      var a = Math.min(p.abstand(z.t) * s, my * 0.92);
      [[z.m2 / p.m, p.r1], [z.m1 / p.m, p.r2]].forEach(function (q) {
        c.beginPath(); c.arc(mx, my, a * q[0], 0, 2 * Math.PI);
        c.lineWidth = Math.max(5, 2 * q[1] * s);
        c.strokeStyle = rgba(farbe("stern-ring"), 0.28); c.stroke();
      });
    }

    function schrift(c, gross) { c.font = (gross || 12) + "px Inter, sans-serif"; }
    function maleMassstab(c, s, hoch) {
      var km = KM_SONNE * p.m, roh = 130 / s * km;       // 130 Pixel in km
      var pot = Math.pow(10, Math.floor(Math.log10(roh))), v = roh / pot;
      var w = (v >= 5 ? 5 : v >= 2 ? 2 : 1) * pot, l = w / km * s;
      c.strokeStyle = c.fillStyle = rgba(farbe("hr-text")); c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(14, hoch - 20); c.lineTo(14, hoch - 14); c.lineTo(14 + l, hoch - 14); c.lineTo(14 + l, hoch - 20);
      c.stroke();
      schrift(c); c.textAlign = "left";
      c.fillText(tausender(w) + " km", 14, hoch - 26);
    }

    /* Was die Welle mit einem Ring aus frei schwebenden Teilchen macht */
    function maleRing(c, b) {
      var r = b < 560 ? 22 : 34, x = b - r * 1.5 - 14, y = r * 1.5 + 12;
      var g = z.art === "ohr" ? 0 : 0.4 * p.staerke(z.t) * Math.cos(p.phase(z.t));
      c.fillStyle = rgba(farbe("hr-himmel"), 0.72);
      c.fillRect(x - r * 1.5 - 4, y - r * 1.5 - 4, r * 3 + 8, r * 3 + (b < 560 ? 26 : 42));
      c.fillStyle = rgba(farbe("hr-titel"));
      for (var i = 0; i < 20; i++) {
        var w = 2 * Math.PI * i / 20;
        c.beginPath();
        c.arc(x + r * (1 + g) * Math.cos(w), y + r * (1 - g) * Math.sin(w), b < 560 ? 1.7 : 2.3, 0, 2 * Math.PI);
        c.fill();
      }
      c.fillStyle = rgba(farbe("hr-text")); c.textAlign = "center"; schrift(c, 11);
      c.fillText("Teilchenring", x, y + r * 1.5 + 12);
      if (b >= 560) { c.fillStyle = rgba(farbe("hr-text-schwach")); c.fillText("stark übertrieben", x, y + r * 1.5 + 27); }
    }

    /* Das Signal, das bei uns ankommt */
    function maleSignal(c, b, oben, hoehe) {
      var l = 14, br = b - 28, m = oben + hoehe / 2 + 4, amp = hoehe / 2 - 26;
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, oben, b, hoehe);
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, oben + 0.5); c.lineTo(b, oben + 0.5);
      c.moveTo(l, m); c.lineTo(l + br, m); c.stroke();
      function xBei(t) { return l + br * (t - von) / (bis - von); }
      var proPixel = (bis - von) / br, jetzt = xBei(z.t);
      function teilkurve(a, e, deckung) {
        if (e <= a) return;
        c.save(); c.beginPath(); c.rect(a, oben, e - a, hoehe); c.clip();
        c.strokeStyle = c.fillStyle = rgba(farbe("hr-titel"), deckung); c.lineWidth = 1.6;
        /* zu dichte Schwingungen als gefülltes Band */
        c.beginPath();
        for (var x = 0; x <= br; x++) {
          var t = von + x * proPixel;
          if (p.frequenz(t) * proPixel > 0.2) { var q = amp * p.staerke(t); c.rect(l + x, m - q, 1, 2 * q); }
        }
        c.fill();
        c.beginPath();
        for (var i = 0; i <= 4 * br; i++) {
          var u = von + i / 4 * proPixel;
          if (p.frequenz(u) * proPixel <= 0.2) c.lineTo(l + i / 4, m - amp * p.staerke(u) * Math.cos(p.phase(u)));
        }
        c.stroke(); c.restore();
      }
      teilkurve(jetzt, b, 0.28);
      teilkurve(0, jetzt, 1);
      c.strokeStyle = rgba(farbe("hr-text"), 0.8); c.lineWidth = 1;
      c.beginPath(); c.moveTo(jetzt, oben + 22); c.lineTo(jetzt, oben + hoehe - 18); c.stroke();
      schrift(c, 11); c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.textAlign = "left";
      c.fillText("So kommt die Welle bei uns an", l, oben + 15);
      c.fillText(zeitText(von), l, oben + hoehe - 6);
      c.textAlign = "right";
      c.fillText(z.art === "ohr" ? "Echtzeit" : Math.round(zeitlupe) + "-fach verlangsamt", l + br, oben + 15);
      c.textAlign = "center";
      c.fillText("Verschmelzung", Math.min(xBei(0), b - 52), oben + hoehe - 6);
    }

    neu();
  }

  I.modell("wellenohr", wellenohr);
})(window.Interaktiv);
