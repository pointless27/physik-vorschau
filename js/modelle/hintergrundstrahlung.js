/* =========================================================================
   Modell der Seite „Das Nachglühen des Urknalls: die Hintergrundstrahlung“

   nebelLichtet: Zeitraffer von 10 000 Jahren nach dem Urknall bis heute.
   Oben eine Teilchen-Lupe: Lichtteilchen stoßen an freie Elektronen, bis
   diese in Atomen gebunden sind. Unten das Planck-Spektrum des Glühens.

   PHYSIK (Tabelle TAB, berechnet mit CAMB für die Werte von Planck 2018:
   H0 = 67,4, Omega_b h² = 0,0224, Omega_c h² = 0,120, tau = 0,054):
     Temperatur          T = 2,7255 K · (1 + z)
     Anteil freier e⁻    x (pro Wasserstoffkern, wegen Helium bis 1,16)
     freie Weglänge      l = 1 / (n_e · sigma_Thomson), in Lichtjahren
   MASSSTAB: Die Bühne ist so breit wie die Strecke c · t, die Licht seit
   dem Urknall in einem ruhenden Raum geschafft hätte. Die Flugstrecke bis
   zum nächsten Stoß ist im selben Maßstab gezeichnet (l / ct · Breite).
   Zahl und Größe der Teilchen sind nur Symbole.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  var T0 = 2.7255, WIEN = 2.897772e-3, C2 = 1.438777e-2;   // K, m K, m K

  /* [lg(Alter in Jahren), lg(1 + z), Anteil x, lg(freie Weglänge in Lj)] */
  var TAB = [
    [4, 3.9132, 1.164, 1.117], [4.2, 3.8071, 1.16, 1.437], [4.4, 3.6997, 1.082, 1.789], [4.6, 3.5909, 1.082, 2.115],
    [4.8, 3.4805, 1.082, 2.447], [5, 3.3684, 1.067, 2.789], [5.1, 3.3116, 1.044, 2.969], [5.2, 3.2543, 1.003, 3.159],
    [5.25, 3.2254, 0.9989, 3.247], [5.3, 3.1965, 0.9895, 3.338], [5.325, 3.1820, 0.9689, 3.390], [5.35, 3.1674, 0.9223, 3.455],
    [5.375, 3.1528, 0.8444, 3.538], [5.4, 3.1382, 0.7438, 3.637], [5.425, 3.1235, 0.6325, 3.751], [5.45, 3.1089, 0.5208, 3.879],
    [5.475, 3.0941, 0.4158, 4.022], [5.5, 3.0794, 0.3215, 4.177], [5.525, 3.0646, 0.241, 4.347], [5.55, 3.0498, 0.1749, 4.531],
    [5.575, 3.0350, 0.1229, 4.728], [5.6, 3.0201, 0.08398, 4.939], [5.625, 3.0052, 0.05582, 5.161], [5.65, 2.9902, 0.03638, 5.392],
    [5.675, 2.9753, 0.02339, 5.628], [5.7, 2.9603, 0.01498, 5.866], [5.725, 2.9453, 0.009735, 6.099], [5.75, 2.9302, 0.00649, 6.320],
    [5.775, 2.9151, 0.004531, 6.522], [5.8, 2.9000, 0.003323, 6.701], [5.825, 2.8848, 0.002564, 6.859], [5.9, 2.8392, 0.001482, 7.234],
    [6, 2.7779, 0.0009601, 7.606], [6.2, 2.6541, 0.0005933, 8.187], [6.5, 2.4653, 0.0004072, 8.917], [7, 2.1442, 0.0002969, 10.017],
    [7.5, 1.8176, 0.0002492, 11.073], [8, 1.4877, 0.0002217, 12.114], [8.4, 1.2225, 0.0002068, 12.940], [8.6, 1.0896, 0.0002013, 13.350],
    [8.7, 1.0231, 0.0005683, 13.102], [8.75, 0.9898, 0.01077, 11.927], [8.8, 0.9565, 0.1784, 10.803], [8.85, 0.9232, 0.8015, 10.249],
    [8.9, 0.8899, 1.048, 10.232], [9, 0.8232, 1.081, 10.419], [9.3, 0.6224, 1.15, 10.995], [9.6, 0.4184, 1.164, 11.601],
    [9.9, 0.2021, 1.164, 12.250], [10.05, 0.0809, 1.164, 12.614], [10.14, 0, 1.164, 12.857]
  ];
  var LG_START = TAB[0][0], LG_ENDE = TAB[TAB.length - 1][0];
  var STATIONEN = [4, Math.log10(3.72e5), Math.log10(3e6), LG_ENDE];

  /* Werte zur Zeit lg t: zwischen den Tabellenzeilen geradlinig */
  function zustand(lgt) {
    var i = 1;
    while (i < TAB.length - 1 && TAB[i][0] < lgt) i++;
    var a = TAB[i - 1], b = TAB[i], u = begrenze((lgt - a[0]) / (b[0] - a[0]), 0, 1);
    function m(k) { return a[k] + (b[k] - a[k]) * u; }
    var dehnung = Math.pow(10, m(1));
    return {
      alter: Math.pow(10, lgt), dehnung: dehnung, T: T0 * dehnung,
      frei: Math.min(1, m(2)), weg: Math.pow(10, m(3))
    };
  }

  /* Farbe eines glühenden Körpers (Stützfarben der Sterne) */
  var STUETZEN = [[20000, "hr-b"], [9000, "hr-a"], [6800, "hr-f"], [5000, "hr-g"], [3000, "hr-k"], [1500, "hr-m"]];
  function glutFarbe(T) {
    if (T >= STUETZEN[0][0]) return farbe(STUETZEN[0][1]);
    for (var j = 1; j < STUETZEN.length; j++) {
      if (T >= STUETZEN[j][0]) {
        var u = Math.log(STUETZEN[j - 1][0] / T) / Math.log(STUETZEN[j - 1][0] / STUETZEN[j][0]);
        return mische(farbe(STUETZEN[j - 1][1]), farbe(STUETZEN[j][1]), u);
      }
    }
    return farbe("hr-m");
  }
  /* Sichtbarkeit fürs Auge: unter etwa 800 K glüht nichts mehr sichtbar */
  function helligkeit(T) { return Math.pow(begrenze((T - 800) / 2200, 0, 1), 0.8); }

  function alterText(a) {
    if (a < 1e6) return tausender(Math.round(a / 1000) * 1000) + " Jahre";
    if (a < 1e9) return zahl(a / 1e6, a < 1e7 ? 1 : 0) + " Mio. Jahre";
    return zahl(a / 1e9, 1) + " Mrd. Jahre";
  }
  function wegText(l) {
    if (l < 100) return zahl(l, 0) + " Lj";
    if (l < 1e6) return tausender(+l.toPrecision(2)) + " Lj";
    if (l < 1e9) return zahl(l / 1e6, l < 1e7 ? 1 : 0) + " Mio. Lj";
    if (l < 1e12) return zahl(l / 1e9, l < 1e10 ? 1 : 0) + " Mrd. Lj";
    return zahl(l / 1e12, l < 1e13 ? 1 : 0) + " Bio. Lj";
  }
  function temperaturText(T) {
    return T < 100 ? zahl(T, 1) + " K" : tausender(+T.toPrecision(3)) + " K";
  }
  function wellenText(lam) {
    if (lam < 1e-6) return zahl(lam * 1e9, 0) + " nm";
    if (lam < 1e-4) return zahl(lam * 1e6, 1) + " µm";
    return zahl(lam * 1e3, 2) + " mm";
  }

  function nebelLichtet(fig) {
    var z = { lgt: LG_START, spielt: false };
    var teil = geruest(fig), wuerfel = zufall(11);
    var ANZAHL = 64, N_LICHT = 16, SPUR = 46;

    var wahl = auswahl(teil.bedienung, "Springe zu:", "Zeitpunkt wählen",
      ["10 000 Jahre", "Aufklaren", "3 Mio. Jahre", "Heute"], function (i) {
        z.spielt = false; setzeZeit(STATIONEN[i]); vorlauf(); alles();
      });

    var bild = leinwand(teil.buehne, "nl-buehne",
      "Oben Protonen, Elektronen und Lichtteilchen im jungen Universum, unten das Spektrum des Glühens",
      function (b) { return b < 560 ? Math.round(b * 1.25) : begrenze(b * 0.66, 400, 560); },
      function () { malen(); });

    var zeit = regler(teil.regler, {
      name: "Alter des Universums", min: LG_START, max: LG_ENDE, schritt: 0.005, wert: LG_START,
      anzeige: function (w) { return alterText(Math.pow(10, w)); }
    }, function (w) { z.spielt = false; z.lgt = w; vorlauf(); alles(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.lgt >= LG_ENDE - 0.001) { setzeZeit(LG_START); vorlauf(); }
      if (wenigBewegung) { setzeZeit(LG_ENDE); vorlauf(); alles(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () {
      z.spielt = false; setzeZeit(LG_START); vorlauf(); alles();
    });

    var werte = werteLeiste(teil.bedienung, [
      ["T", "Temperatur"], ["g", "Abstände im All"], ["x", "Freie Elektronen"],
      ["l", "Licht fliegt bis zum nächsten Stoß"], ["w", "Stärkste Wellenlänge"]]);

    function setzeZeit(w) { z.lgt = w; zeit.setze(w); }

    /* Teilchen: Lage in Bruchteilen der Bühne. Jedes Elektron hat eine
       Schwelle: Ist der freie Anteil kleiner, sitzt es an seinem Proton. */
    var paare = [], licht = [], galaxien = [], i;
    for (i = 0; i < ANZAHL; i++) {
      paare.push({
        px: wuerfel(), py: wuerfel(), ex: wuerfel(), ey: wuerfel(),
        ew: wuerfel() * 6.283, schwelle: (i + 0.5) / ANZAHL, bund: 0, dreh: wuerfel() * 6.283
      });
    }
    for (i = 0; i < N_LICHT; i++) {
      licht.push({ x: wuerfel(), y: wuerfel(), w: wuerfel() * 6.283, spur: [] });
    }
    for (i = 0; i < 46; i++) {
      galaxien.push([wuerfel(), wuerfel(), 0.6 + wuerfel() * 1.6, wuerfel() * 3.14, 8.1 + wuerfel() * 1.1, wuerfel()]);
    }

    /* Ein Zeitschritt der Teilchen (dt in Sekunden Bildschirmzeit) */
    function bewege(dt, s) {
      var tempo = 0.24;                                   // Bühnenbreiten pro Sekunde
      var weg = s.weg / s.alter;                          // freie Weglänge / Bühnenbreite
      var seite = buehnenHoehe() / bild.b;                // Höhe in Bühnenbreiten
      paare.forEach(function (p) {
        var ziel = s.frei < p.schwelle ? 1 : 0;
        p.bund += begrenze(ziel - p.bund, -dt * 2.5, dt * 2.5);
        p.dreh += dt * 2.2;
        p.ew += (wuerfel() - 0.5) * dt * 6;
        p.ex = (p.ex + Math.cos(p.ew) * dt * 0.05 + 1) % 1;
        p.ey = (p.ey + Math.sin(p.ew) * dt * 0.05 + 1) % 1;
      });
      licht.forEach(function (l) {
        var rest = tempo * dt, schritte = 0;
        while (rest > 0 && schritte < 40) {
          /* Strecke bis zum nächsten Stoß ist exponentialverteilt */
          var bis = -Math.log(1 - wuerfel()) * weg, d = Math.min(rest, bis);
          l.x += Math.cos(l.w) * d; l.y += Math.sin(l.w) * d / seite;
          if (bis < rest) { l.w = wuerfel() * 6.283; l.spur.push([l.x, l.y]); }
          rest -= d; schritte++;
        }
        l.spur.push([l.x, l.y]);
        if (l.x < -0.03 || l.x > 1.03 || l.y < -0.05 || l.y > 1.05) {
          l.x = begrenze(l.x, 0, 1) > 0.5 ? 0 : 1; l.y = wuerfel();
          l.w = (l.x === 0 ? 0 : Math.PI) + (wuerfel() - 0.5) * 1.6; l.spur = [];
        }
        if (l.spur.length > SPUR) l.spur.splice(0, l.spur.length - SPUR);
      });
    }
    /* Nach einem Sprung: Teilchen schon einmal laufen lassen, damit das
       Standbild die richtigen Spuren zeigt */
    function vorlauf() {
      var s = zustand(z.lgt);
      licht.forEach(function (l) { l.spur = []; });
      for (var k = 0; k < 40; k++) bewege(0.033, s);
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      /* Rund um das Aufklaren läuft die Zeit viel langsamer */
      var nah = Math.exp(-Math.pow((z.lgt - 5.6) / 0.22, 2));
      setzeZeit(Math.min(LG_ENDE, z.lgt + dt * (0.42 - 0.36 * nah)));
      if (z.lgt >= LG_ENDE) z.spielt = false;
      bewege(dt, zustand(z.lgt));
      alles();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function satz(s) {
      if (s.alter < 1.9e5) return "Undurchsichtiger Nebel: Die Lichtteilchen stoßen so oft an freie Elektronen, dass sie kaum vom Fleck kommen.";
      if (s.alter < 3.3e5) return "Die ersten Atome entstehen. Freie Elektronen werden seltener, und das Licht kommt zwischen zwei Stößen weiter.";
      if (s.alter < 5.2e5) return "Es klart auf: Die meisten Elektronen sind gebunden, und die Lichtteilchen fliegen los. Genau dieses Licht empfangen wir heute.";
      if (s.alter < 3e6) return "Das Licht fliegt frei. Mit dem Raum werden die Wellen länger, das Glühen wird rot und dunkler.";
      if (s.alter < 1.5e8) return "Dunkles Zeitalter: Das Glühen liegt jetzt ganz im Infraroten, und Sterne gibt es noch nicht.";
      if (s.alter < 1.2e9) return "Die ersten Sterne und Galaxien leuchten. Ihr Licht zerlegt die Atome wieder, aber das Gas ist inzwischen viel zu dünn für einen neuen Nebel.";
      if (z.lgt < LG_ENDE - 0.01) return "Galaxien wachsen, die alte Strahlung kühlt weiter ab.";
      return "Heute: Das Glühen von damals ist Mikrowellenstrahlung mit 2,7 Kelvin und füllt den ganzen Raum.";
    }

    function anzeigen() {
      var s = zustand(z.lgt);
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      werte.T.textContent = temperaturText(s.T);
      werte.g.textContent = s.dehnung < 1.005 ? "wie heute"
        : (s.dehnung < 10 ? zahl(s.dehnung, 1) : tausender(+s.dehnung.toPrecision(3))) + "-mal kleiner";
      werte.x.textContent = s.frei > 0.995 ? "alle" : s.frei < 0.01 ? zahl(s.frei * 100, 2) + " %" : zahl(s.frei * 100, 0) + " %";
      werte.l.textContent = wegText(s.weg);
      werte.w.textContent = wellenText(WIEN / s.T);
      var text = satz(s);
      if (teil.status.textContent !== text) teil.status.textContent = text;
      var aktiv = -1;
      STATIONEN.forEach(function (w, k) { if (Math.abs(w - z.lgt) < 0.004) aktiv = k; });
      markiere(wahl, aktiv);
    }

    function buehnenHoehe() { return Math.round(bild.h * 0.66); }

    function malen() {
      if (!bild) return;
      var c = bild.ctx, b = bild.b, h = bild.h, H = buehnenHoehe(), s = zustand(z.lgt);
      var himmel = farbe("hr-himmel"), glut = glutFarbe(s.T), hell = helligkeit(s.T);
      c.fillStyle = rgba(himmel); c.fillRect(0, 0, b, h);

      /* Glühen und Nebel */
      c.save();
      c.beginPath(); c.rect(0, 0, b, H); c.clip();
      c.fillStyle = rgba(glut, 0.42 * hell); c.fillRect(0, 0, b, H);
      var dicht = begrenze(1 - s.weg / s.alter / 0.35, 0, 1);
      if (dicht > 0) {
        for (var k = 0; k < 12; k++) {
          var p0 = paare[k], r0 = b * 0.24, gx = p0.px * b, gy = p0.py * H;
          var v = c.createRadialGradient(gx, gy, 0, gx, gy, r0);
          v.addColorStop(0, rgba(glut, 0.3 * dicht * hell)); v.addColorStop(1, rgba(glut, 0));
          c.fillStyle = v; c.fillRect(gx - r0, gy - r0, 2 * r0, 2 * r0);
        }
      }

      /* Galaxien ab gut 100 Millionen Jahren */
      galaxien.forEach(function (g) {
        var a = begrenze((z.lgt - g[4]) / 0.5, 0, 1);
        if (!a) return;
        c.save(); c.translate(g[0] * b, g[1] * H); c.rotate(g[3]); c.scale(1, 0.45);
        var rr = g[2] * (3 + 4 * a), f = farbe(g[5] < 0.5 ? "hr-a" : "hr-g");
        var q = c.createRadialGradient(0, 0, 0, 0, 0, rr);
        q.addColorStop(0, rgba(f, 0.9 * a)); q.addColorStop(1, rgba(f, 0));
        c.fillStyle = q; c.beginPath(); c.arc(0, 0, rr, 0, 6.283); c.fill(); c.restore();
      });

      /* Protonen und Elektronen */
      var klein = b < 560 ? 0.8 : 1, blass = 1 - 0.55 * begrenze((z.lgt - 6.5) / 2, 0, 1);
      var rot = farbe("stern-nebel-2"), blau = farbe("stern-h"), rand = farbe("hr-himmel");
      paare.forEach(function (p) {
        var x = p.px * b, y = p.py * H, bahn = 10 * klein, u = p.bund * p.bund * (3 - 2 * p.bund);
        var ex = p.ex * b * (1 - u) + (x + bahn * Math.cos(p.dreh)) * u;
        var ey = p.ey * H * (1 - u) + (y + bahn * Math.sin(p.dreh)) * u;
        if (u > 0.6) {
          c.strokeStyle = rgba(farbe("hr-text"), 0.4 * blass); c.lineWidth = 1;
          c.beginPath(); c.arc(x, y, bahn, 0, 6.283); c.stroke();
        }
        c.lineWidth = 1; c.strokeStyle = rgba(rand, 0.7 * blass);
        c.fillStyle = rgba(rot, blass); c.beginPath(); c.arc(x, y, 4.2 * klein, 0, 6.283); c.fill(); c.stroke();
        c.fillStyle = rgba(blau, blass); c.beginPath(); c.arc(ex, ey, 3 * klein, 0, 6.283); c.fill();
        c.strokeStyle = rgba(farbe("hr-text"), 0.85 * blass); c.stroke();
      });

      /* Lichtteilchen mit Spur: dunkler Saum, damit sie auch im Glühen auffallen */
      var gelb = farbe("stern-glut");
      c.lineJoin = c.lineCap = "round";
      licht.forEach(function (l) {
        if (l.spur.length > 1) {
          c.beginPath();
          l.spur.forEach(function (q, k) { c[k ? "lineTo" : "moveTo"](q[0] * b, q[1] * H); });
          c.strokeStyle = rgba(rand, 0.55); c.lineWidth = 4; c.stroke();
          c.strokeStyle = rgba(gelb, 0.95); c.lineWidth = 1.8; c.stroke();
        }
        c.fillStyle = rgba(rand, 0.7); c.beginPath(); c.arc(l.x * b, l.y * H, 5, 0, 6.283); c.fill();
        c.fillStyle = rgba(gelb); c.beginPath(); c.arc(l.x * b, l.y * H, 3.4, 0, 6.283); c.fill();
      });

      /* Schild mit Alter und Bildbreite */
      var breit = "Bildbreite: " + wegText(s.alter).replace("Lj", "Lichtjahre");
      c.font = "600 15px Inter, sans-serif";
      var t1 = alterText(s.alter), w1 = c.measureText(t1).width;
      c.font = "12px Inter, sans-serif";
      var w2 = Math.max(w1, c.measureText(breit).width);
      c.fillStyle = rgba(rand, 0.72); c.fillRect(8, 8, w2 + 20, 46);
      c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-titel"));
      c.font = "600 15px Inter, sans-serif"; c.fillText(t1, 18, 28);
      c.fillStyle = rgba(farbe("hr-text")); c.font = "12px Inter, sans-serif"; c.fillText(breit, 18, 46);
      c.restore();

      malSpektrum(c, b, H, h, s, glut, hell);
    }

    /* Spektrum: Wellenlänge logarithmisch von 30 nm bis 2 cm */
    function malSpektrum(c, b, oben, unten, s, glut, hell) {
      var L0 = Math.log10(3e-8), L1 = Math.log10(2e-2), r = 16;
      var boden = unten - 24, dach = oben + 30, text = farbe("hr-text"), schwach = farbe("hr-text-schwach");
      function X(lam) { return r + (Math.log10(lam) - L0) / (L1 - L0) * (b - 2 * r); }
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, oben + 0.5); c.lineTo(b, oben + 0.5); c.stroke();
      /* sichtbarer Bereich 400 bis 700 nm */
      var x4 = X(4e-7), x7 = X(7e-7), v = c.createLinearGradient(x4, 0, x7, 0);
      for (var k = 1; k <= 8; k++) v.addColorStop((k - 1) / 7, rgba(farbe("spektrum-" + k), 0.75));
      c.fillStyle = v; c.fillRect(x4, dach - 6, x7 - x4, boden - dach + 6);
      /* Planck-Kurve, auf Höhe 1 normiert */
      function planck(lam) { return Math.pow(lam, -5) / (Math.exp(Math.min(600, C2 / (lam * s.T))) - 1); }
      var spitze = WIEN / s.T, hoch = planck(spitze);
      c.beginPath();
      for (var x = r; x <= b - r; x += 1.5) {
        var lam = Math.pow(10, L0 + (x - r) / (b - 2 * r) * (L1 - L0));
        var y = boden - (boden - dach) * planck(lam) / hoch;
        c[x === r ? "moveTo" : "lineTo"](x, y);
      }
      c.strokeStyle = rgba(mische(farbe("hr-text"), glut, hell)); c.lineWidth = 2.4; c.stroke();
      c.strokeStyle = rgba(schwach); c.lineWidth = 1;
      c.beginPath(); c.moveTo(r, boden + 0.5); c.lineTo(b - r, boden + 0.5); c.stroke();
      c.font = "11px Inter, sans-serif"; c.textAlign = "center"; c.fillStyle = rgba(schwach);
      [[1e-7, "100 nm"], [1e-6, "1 µm"], [1e-5, "10 µm"], [1e-4, "0,1 mm"], [1e-3, "1 mm"], [1e-2, "1 cm"]].forEach(function (m) {
        var xx = X(m[0]);
        c.beginPath(); c.moveTo(xx, boden); c.lineTo(xx, boden + 4); c.stroke();
        if (xx < b - 18) c.fillText(m[1], xx, boden + 17);
      });
      var name = spitze < 4e-7 ? "Ultraviolett" : spitze < 7e-7 ? "sichtbares Licht" : spitze < 3e-4 ? "Infrarot" : "Mikrowellen";
      c.font = "600 12px Inter, sans-serif"; c.fillStyle = rgba(text);
      c.fillText(name, begrenze(X(spitze), 52, b - 52), dach - 12);
    }

    function alles() { anzeigen(); malen(); }
    vorlauf(); alles();
  }

  I.modell("nebelLichtet", nebelLichtet);
})(window.Interaktiv);
