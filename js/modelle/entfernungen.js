

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  var LJ_PRO_PC = 3.26156;
  var AE_PRO_LJ = 63241.08;
  var BOGENSEK = Math.PI / 180 / 3600;      // 1″ in rad
  var SIGMA_END = 20e-6;                    // Gaia-Endgenauigkeit in ″
  var SIGMA_PUNKT = 50e-6;                  // Streuung einer Einzelmessung in ″
  var BETA = 40 * Math.PI / 180;            // ekliptikale Breite des Sterns
  var PRO_JAHR = 20, JAHRE = 3, N = PRO_JAHR * JAHRE;
  var T_ENDE = JAHRE;                       // Modellzeit in Jahren
  var LOG_MIN = 0, LOG_MAX = 10;            // Entfernungsachse: 10^0 bis 10^10 Lj

  var BEISPIELE = [
    ["Proxima Centauri", 4.25],
    ["Plejaden", 444],
    ["Milchstraßen-Zentrum", 26700],
    ["Andromeda", 2.5e6],
    ["Virgo-Haufen", 5.4e7],
    ["ferne Supernova", 8e9]
  ];

  // Sprossen der Leiter: Name, von, bis (Lj), Farbe
  var SPROSSEN = [
    ["Parallaxe", 1, 3.3e4, "hr-spur-glanz"],
    ["Cepheiden", 300, 1.3e8, "hr-titel"],
    ["Supernova Ia", 1e7, 1e10, "hr-masse"],
    ["Rotverschiebung", 3e8, 1e10, "hr-m"]
  ];

  function grossZahl(x) {
    if (x < 1e6) return tausender(Math.round(x));
    if (x < 1e9) return zahl(x / 1e6, x < 1e7 ? 1 : 0) + " Mio.";
    if (x < 1e12) return zahl(x / 1e9, x < 1e10 ? 1 : 0) + " Mrd.";
    return zahl(x / 1e12, x < 1e13 ? 1 : 0) + " Bio.";
  }

  function rund2(x) {                     // auf zwei gültige Stellen
    var e = Math.pow(10, Math.floor(Math.log10(x)) - 1);
    return Math.round(x / e) * e;
  }

  function lj(x) {
    return (x < 10 ? zahl(x, 2) : x < 100 ? zahl(x, 1) : grossZahl(x)) + " Lj";
  }

  function winkel(p) {                     // p in ″ → Text
    if (p >= 0.1) return zahl(p, p < 10 ? 2 : 1) + "″";
    if (p >= 1e-3) return zahl(p * 1e3, p < 1e-2 ? 2 : p < 0.1 ? 1 : 0) + " mas";
    if (p < 1e-8) return "unter 0,01 µas";
    return zahl(p * 1e6, p < 1e-5 ? 2 : p < 1e-4 ? 1 : 0) + " µas";
  }

  function bildbreite(w) {                 // Bildbreite in ″ → Text
    if (w >= 1) return zahl(w, 0) + " Bogensekunden";
    if (w >= 1e-3) return zahl(w * 1e3, 0) + " tausendstel Bogensekunden";
    return zahl(w * 1e6, 0) + " millionstel Bogensekunden";
  }

  function parallaxeLeiter(fig) {
    var z = { log: Math.log10(4.25), t: T_ENDE, spielt: false };
    var teil = geruest(fig);

    // Messrauschen einmal würfeln (in Einheiten von σ), damit das Bild beim
    // Verschieben des Sterns ruhig bleibt
    var rnd = zufall(20261221), RAUSCH = [], HINTERGRUND = [];
    function gauss() {
      var u = Math.max(rnd(), 1e-9), v = rnd();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    for (var k = 0; k < N; k++) RAUSCH.push([gauss(), gauss()]);
    for (k = 0; k < 26; k++) {
      var w = 2 * Math.PI * rnd(), r = Math.sqrt(rnd()) * 0.92;
      HINTERGRUND.push([r * Math.cos(w), r * Math.sin(w), 0.6 + 1.2 * rnd()]);
    }

    var wahl = auswahl(teil.bedienung, "Beispiel:", "Stern oder Galaxie wählen",
      BEISPIELE.map(function (e) { return e[0]; }), function (i) {
        z.log = Math.log10(BEISPIELE[i][1]);
        schieber.setze(z.log);
        markiere(wahl, i); neu();
      });
    markiere(wahl, 0);

    var schieber = regler(teil.regler, {
      name: "Entfernung", min: LOG_MIN, max: LOG_MAX, schritt: 0.001, wert: z.log,
      anzeige: function (x) { return lj(Math.pow(10, x)); }
    }, function (x) { z.log = x; markiere(wahl, -1); neu(); });

    var bild = leinwand(teil.buehne, "pl-buehne",
      "Links die Erde auf ihrer Bahn um die Sonne mit der Blicklinie zum Stern, rechts die gemessenen Positionen des Sterns im Teleskop, unten die Reichweiten der Messmethoden",
      function (b) { return b < 600 ? Math.round(b * 1.6 + 110) : Math.round(begrenze(b * 0.62, 400, 560)); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Ein Messjahr nach dem anderen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      z.t = 0;
      if (wenigBewegung) { z.t = T_ENDE; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });

    var werte = werteLeiste(teil.bedienung, [["d", "Entfernung"], ["p", "Parallaxe"],
      ["m", "So klein wie eine Euromünze aus"], ["g", "Genauigkeit der Entfernung"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.t = Math.min(T_ENDE, z.t + dt / 4);   // 1 Jahr in 4 Sekunden
      if (z.t >= T_ENDE) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function neu() { anzeigen(); malen(); }

    function groessen() {
      var d = Math.pow(10, z.log);
      var p = LJ_PRO_PC / d;               // ″
      return { d: d, p: p, rel: SIGMA_END / p };
    }

    function aktiveSprossen(d) {
      return SPROSSEN.filter(function (s) { return d >= s[1] && d <= s[2]; })
        .map(function (s) { return s[0]; });
    }

    function anzeigen() {
      var g = groessen();
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Drei Messjahre abspielen";
      werte.d.textContent = lj(g.d) + " = " + (g.d / LJ_PRO_PC < 10 ? zahl(g.d / LJ_PRO_PC, 2) : grossZahl(g.d / LJ_PRO_PC < 1000 ? g.d / LJ_PRO_PC : rund2(g.d / LJ_PRO_PC))) + " pc";
      werte.p.textContent = winkel(g.p);
      var D = 0.02325 / (g.p * BOGENSEK);  // m
      werte.m.textContent = D < 1e6 ? zahl(D / 1000, D < 1e4 ? 1 : 0) + " km"
        : D < 1e9 ? tausender(Math.round(D / 1000)) + " km"
        : grossZahl(D / 1000) + " km";
      werte.g.textContent = g.rel < 0.001 ? "besser als 0,1 %"
        : g.rel < 1 ? "± " + zahl(g.rel * 100, g.rel < 0.1 ? 1 : 0) + " %"
        : "keine";
      var andere = aktiveSprossen(g.d).filter(function (n) { return n !== "Parallaxe"; });
      var satz;
      if (z.t === 0) satz = "Die Messung beginnt: Gaia peilt den Stern etwa 20-mal im Jahr an.";
      else if (g.rel < 0.01) satz = "Riesige Parallaxe: Die Messpunkte liegen sauber auf einer Ellipse. Ihre Breite liefert die Entfernung auf besser als ein Prozent.";
      else if (g.rel < 0.2) satz = "Die Ellipse ist noch klar zu erkennen. Aus ihrer Breite folgt die Entfernung auf etwa " + zahl(g.rel * 100, 0) + " Prozent genau.";
      else if (g.rel < 1) satz = "Grenzbereich: Die Ellipse versinkt im Messrauschen. " + (andere.length ? "Jetzt übernehmen " + andere.join(" und ") + "." : "");
      else satz = "Die Parallaxe ist kleiner als der Messfehler, die Punkte bilden nur noch einen Fleck. " +
        (andere.length ? "Hier misst man mit " + andere.join(" und ") + "." : "");
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var breit = b >= 600;
      var g = groessen();
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      c.font = "12px Inter, sans-serif";
      c.textBaseline = "alphabetic";

      var leiterH = 104, obenH = h - leiterH;
      var draufsicht, tele;
      if (breit) {
        draufsicht = { x: 0, y: 0, b: b * 0.42, h: obenH };
        var rT = Math.min(b * 0.25, obenH / 2 - 34);
        tele = { x: b * 0.71, y: obenH / 2 + 4, r: rT };
      } else {
        var hD = Math.round(b * 0.75);
        draufsicht = { x: 0, y: 0, b: b, h: hD };
        var rT2 = Math.min(b * 0.4, (obenH - hD) / 2 - 30);
        tele = { x: b / 2, y: hD + (obenH - hD) / 2 + 2, r: rT2 };
      }
      maleDraufsicht(c, draufsicht, g);
      maleTeleskop(c, tele, g);
      maleLeiter(c, 0, obenH, b, leiterH, g);
    }

    function stern(c, x, y, r, f) {
      var v = c.createRadialGradient(x, y, 0, x, y, r * 3);
      v.addColorStop(0, rgba(f, 1));
      v.addColorStop(0.35, rgba(f, 0.45));
      v.addColorStop(1, rgba(f, 0));
      c.fillStyle = v;
      c.beginPath(); c.arc(x, y, r * 3, 0, 2 * Math.PI); c.fill();
    }

    function maleDraufsicht(c, f, g) {
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie");
      var mx = f.x + f.b / 2;
      var R = Math.min(f.b * 0.24, f.h * 0.17);
      var sonneY = f.y + f.h - R - 30;
      var sternY = f.y + f.h * 0.3;
      var hintergrundY = f.y + 30;
      // Hintergrundsterne
      var r0 = zufall(7);
      for (var i = 0; i < 18; i++) {
        stern(c, f.x + 14 + (f.b - 28) * (i + 0.5) / 18 + (r0() - 0.5) * 8, hintergrundY + (r0() - 0.5) * 10, 0.9, schwach);
      }
      c.fillStyle = rgba(schwach);
      c.textAlign = "left";
      c.fillText("ferne Hintergrundsterne", f.x + 12, hintergrundY - 12);
      // Erdbahn und Sonne
      c.strokeStyle = rgba(linie); c.lineWidth = 1;
      c.beginPath(); c.arc(mx, sonneY, R, 0, 2 * Math.PI); c.stroke();
      stern(c, mx, sonneY, 5, farbe("hr-g"));
      // Erde
      var th = 2 * Math.PI * z.t;
      var ex = mx + R * Math.cos(th), ey = sonneY - R * Math.sin(th) * 0.999;
      // Blicklinie durch den Stern bis zum Hintergrund
      var kx = (mx - ex) / (sternY - ey);
      var hx = ex + kx * (hintergrundY - ey);
      c.strokeStyle = rgba(farbe("hr-m"), 0.75); c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hintergrundY); c.stroke();
      c.setLineDash([]);
      // Bereich, den die Blicklinie im Jahr überstreicht
      var span = Math.abs(R * (hintergrundY - sternY) / (sternY - sonneY));
      c.strokeStyle = rgba(farbe("hr-m"), 0.9); c.lineWidth = 2;
      c.beginPath(); c.moveTo(mx - span, hintergrundY + 12); c.lineTo(mx + span, hintergrundY + 12); c.stroke();
      c.lineWidth = 1;
      stern(c, mx, sternY, 3.2, text);
      c.fillStyle = rgba(farbe("hr-spur-glanz"));
      c.beginPath(); c.arc(ex, ey, 4.5, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(text);
      c.textAlign = "left";
      c.fillText("Stern", mx + 10, sternY + 4);
      c.fillText("Erde", ex + 8, ey - 6);
      c.fillStyle = rgba(schwach);
      c.textAlign = "center";
      c.fillText("Sonne", mx, sonneY + 18);
      var naeher = g.d * AE_PRO_LJ / ((sonneY - sternY) / R);
      c.fillText("nicht maßstäblich: in Wirklichkeit", mx, f.y + f.h - 22);
      c.fillText(grossZahl(rund2(naeher)) + "-mal weiter weg", mx, f.y + f.h - 7);
    }

    function feldbreite(p) {               // 1-2-5-Stufen, Ellipse passt ins Bild
      var soll = Math.max(2.5 * p, 6 * SIGMA_PUNKT);
      var e = Math.floor(Math.log10(soll));
      var stufen = [1, 2, 5, 10];
      for (var i = 0; i < stufen.length; i++) {
        var w = stufen[i] * Math.pow(10, e);
        if (w >= soll * 0.9999) return w;
      }
      return 10 * Math.pow(10, e);
    }

    function maleTeleskop(c, f, g) {
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach");
      var W = feldbreite(g.p);
      var s = 2 * f.r / W;                  // px pro Bogensekunde
      c.save();
      c.beginPath(); c.arc(f.x, f.y, f.r, 0, 2 * Math.PI);
      c.fillStyle = rgba(farbe("hr-loch"), 0.55); c.fill();
      c.clip();
      HINTERGRUND.forEach(function (q) { stern(c, f.x + q[0] * f.r, f.y + q[1] * f.r, q[2], schwach); });
      // wahre Bahn (gestrichelt)
      c.strokeStyle = rgba(text, 0.35); c.setLineDash([3, 4]);
      c.beginPath();
      c.ellipse(f.x, f.y, Math.max(g.p * s, 0.5), Math.max(g.p * Math.sin(BETA) * s, 0.5), 0, 0, 2 * Math.PI);
      c.stroke(); c.setLineDash([]);
      // Messpunkte
      var rot = farbe("hr-m");
      for (var k = 0; k < N; k++) {
        var tk = (k + 0.5) / PRO_JAHR;
        if (tk > z.t) break;
        var thk = 2 * Math.PI * tk;
        var x = -g.p * Math.cos(thk) + SIGMA_PUNKT * RAUSCH[k][0];
        var y = -g.p * Math.sin(BETA) * Math.sin(thk) + SIGMA_PUNKT * RAUSCH[k][1];
        c.fillStyle = rgba(rot, 0.85);
        c.beginPath(); c.arc(f.x + x * s, f.y + y * s, 2.6, 0, 2 * Math.PI); c.fill();
      }
      // wahre Position jetzt
      var th = 2 * Math.PI * z.t;
      stern(c, f.x - g.p * Math.cos(th) * s, f.y - g.p * Math.sin(BETA) * Math.sin(th) * s, 2.4, text);
      c.restore();
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.beginPath(); c.arc(f.x, f.y, f.r, 0, 2 * Math.PI); c.stroke();
      c.fillStyle = rgba(farbe("hr-titel"));
      c.textAlign = "center";
      c.fillText("Blick durchs Teleskop", f.x, f.y - f.r - 12);
      c.fillStyle = rgba(schwach);
      c.fillText("Bildbreite: " + bildbreite(W), f.x, f.y + f.r + 17);
    }

    function maleLeiter(c, x0, y0, b, hh, g) {
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie");
      var links = 16, rechts = b - 16;
      function px(d) { return links + (Math.log10(d) - LOG_MIN) / (LOG_MAX - LOG_MIN) * (rechts - links); }
      c.strokeStyle = rgba(linie);
      c.beginPath(); c.moveTo(links, y0 + 2); c.lineTo(rechts, y0 + 2); c.stroke();
      var zeile = 13;
      SPROSSEN.forEach(function (sp, i) {
        var y = y0 + 12 + i * zeile;
        var an = g.d >= sp[1] && g.d <= sp[2];
        var f = farbe(sp[3]);
        var a = px(Math.max(sp[1], 1)), e = px(sp[2]);
        c.fillStyle = rgba(f, an ? 0.95 : 0.3);
        c.fillRect(a, y, e - a, 6);
        c.fillStyle = rgba(an ? text : schwach);
        c.textAlign = e > b * 0.75 ? "right" : "left";
        c.fillText(sp[0], e > b * 0.75 ? a - 6 : e + 6, y + 7);
      });
      // Achse
      var ay = y0 + 12 + SPROSSEN.length * zeile + 8;
      c.strokeStyle = rgba(schwach, 0.6);
      c.beginPath(); c.moveTo(links, ay); c.lineTo(rechts, ay); c.stroke();
      c.fillStyle = rgba(schwach);
      c.textAlign = "center";
      var marken = b >= 600 ? [[1, "1 Lj"], [100, "100"], [1e4, "10 000"], [1e6, "1 Mio."], [1e8, "100 Mio."], [1e10, "10 Mrd. Lj"]]
        : [[1, "1 Lj"], [1e4, "10 000"], [1e7, "10 Mio."], [1e10, "10 Mrd."]];
      marken.forEach(function (m, i) {
        var x = px(m[0]);
        c.beginPath(); c.moveTo(x, ay - 3); c.lineTo(x, ay + 3); c.stroke();
        c.textAlign = i === 0 ? "left" : i === marken.length - 1 ? "right" : "center";
        c.fillText(m[1], i === 0 ? x - 2 : i === marken.length - 1 ? x + 2 : x, ay + 17);
      });
      // aktuelle Entfernung
      var xm = px(g.d);
      c.strokeStyle = rgba(text); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(xm, y0 + 6); c.lineTo(xm, ay + 3); c.stroke();
      c.lineWidth = 1;
      c.fillStyle = rgba(text);
      c.beginPath(); c.moveTo(xm - 5, y0 + 4); c.lineTo(xm + 5, y0 + 4); c.lineTo(xm, y0 + 10); c.fill();
    }

    anzeigen(); malen();
  }

  I.modell("parallaxeLeiter", parallaxeLeiter);
})(window.Interaktiv);
