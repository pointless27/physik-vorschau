/* =========================================================================
   Modelle der Themenseite „Gezeiten“ (themen/astrophysik/gezeiten.html)
   mondflucht: Erde und Mond im Zeitraffer von der Mondgeburt bis in
   5 Mrd. Jahren (Mondbahn maßstäblich, Mond am Himmel, Zeitachse).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  /* PHYSIK (alles in SI, Zeiten t in Jahren, t < 0 Vergangenheit)
     Drehimpuls Erde + Mondbahn erhalten (ohne Neigungen, Mondrotation):
       L = J ω + μ √(G (M+m) a),  J = 0,3307 M R² = 8,03 · 10³⁷ kg m²
       → ω(a) = (L − μ √(G (M+m) a)) / J
     Bremse der Sonnengezeiten grob als konstanter Zusatz: ω −= K · t,
       K = 2,57 · 10⁻²³ rad/s² so gewählt, dass vor 620 Mio. Jahren der
       Sonnentag 21,9 h beträgt (Williams 2000, a = 58,16 Erdradien).
     Abstand Vergangenheit: a^β linear in t (gemittelte Gezeitenreibung),
       β = 4,03 so, dass a(−4,5 Mrd.) = 3,8 R_E und a(−620 Mio.) = 58,16 R_E.
       Mittlere Rate heute in diesem Gesetz 2,1 cm/Jahr.
     Abstand Zukunft: konstanter Gezeiten-Phasenwinkel, da/dt ∝ a^(−11/2)
       mit heutiger Rate 3,8 cm/Jahr → a = a0 (1 + t/T_F)^(2/13),
       T_F = (2/13) a0 / (3,8 cm/Jahr) = 1,556 Mrd. Jahre.
     Nachgerechnet in Python (Sitzung 2026-12-21): heute 24,00 h und
     27,29 d; vor 620 Mio. 21,9 h, 400 Tage im Jahr; Mondgeburt 5,1 h,
     Monat 10 h; in 5 Mrd. Jahren 64 h, 38 Tage.
     Totale Finsternis möglich, solange Mond im erdnächsten Punkt (vom
     Boden aus) größer als Sonne im sonnenfernsten: a < 1,0632 a0. */
  var G = 6.674e-11, ME = 5.972e24, MM = 7.342e22, RE = 6.371e6;
  var A0 = 3.844e8, J = 8.034e37, JAHR = 3.15581e7, RM = 1.7374e6;
  var MU = ME * MM / (ME + MM), GM = G * (ME + MM);
  var W0 = 2 * Math.PI / 86164.1;
  var L = J * W0 + MU * Math.sqrt(GM * A0);
  var BETA = 4.0286, AS = 3.8 * RE, K_SONNE = 2.574e-23;
  var T_F = (2 / 13) * A0 / 0.038;
  var GRENZE_FINSTERNIS = 1.0632 * A0;
  var WINKEL_SONNE = 0.533;                       // Grad
  var A_MAX = 76;                                 // Erdradien, Bildrand

  /* Zeitachse: gedehnt am Anfang (u = Position 0 … 1) */
  var KU = [0, 0.06, 0.15, 0.62, 1];
  var KT = [-4.5e9, -4.49e9, -4.4e9, 0, 5e9];
  function zeitAus(u) {
    for (var i = 1; i < KU.length; i++) {
      if (u <= KU[i]) return KT[i - 1] + (KT[i] - KT[i - 1]) * (u - KU[i - 1]) / (KU[i] - KU[i - 1]);
    }
    return KT[KT.length - 1];
  }
  function uAus(t) {
    for (var i = 1; i < KT.length; i++) {
      if (t <= KT[i]) return KU[i - 1] + (KU[i] - KU[i - 1]) * (t - KT[i - 1]) / (KT[i] - KT[i - 1]);
    }
    return 1;
  }

  function abstand(t) {
    if (t <= 0) {
      var p = Math.pow(AS, BETA) + (Math.pow(A0, BETA) - Math.pow(AS, BETA)) * (t + 4.5e9) / 4.5e9;
      return Math.pow(p, 1 / BETA);
    }
    return A0 * Math.pow(1 + t / T_F, 2 / 13);
  }
  function tagStunden(t, a) {
    var w = (L - MU * Math.sqrt(GM * a)) / J - K_SONNE * t * JAHR;
    return 2 * Math.PI / (w - 2 * Math.PI / JAHR) / 3600;
  }
  function monatTage(a) { return 2 * Math.PI / Math.sqrt(GM / (a * a * a)) / 86400; }
  function mondWinkel(a) { return 2 * Math.atan(RM / (a - RE)); }

  var STATIONEN = [
    ["Mondgeburt", -4.5e9], ["vor 3,5 Mrd.", -3.5e9], ["vor 620 Mio.", -620e6],
    ["Dinosaurier", -66e6], ["heute", 0], ["+1 Mrd.", 1e9], ["+5 Mrd.", 5e9]
  ];
  var MARKEN = [[-4.5e9, "Mondgeburt", 1], [-4e9, "vor 4 Mrd.", 0], [-2e9, "vor 2 Mrd.", 1],
    [0, "heute", 1], [2e9, "+2 Mrd.", 0], [5e9, "+5 Mrd.", 1]];

  function zeitText(t) {
    var b = Math.abs(t);
    if (b < 1e6) return "heute";
    var s = b >= 1e9 ? zahl(b / 1e9, b >= 4.4e9 && b < 4.5e9 ? 2 : 1) + " Mrd." : zahl(b / 1e6, 0) + " Mio.";
    return (t < 0 ? "vor " : "in ") + s + " Jahren";
  }
  function dauerText(stunden) {
    if (stunden >= 48) return zahl(stunden, 0) + " h";
    var hh = Math.floor(stunden), mm = Math.round((stunden - hh) * 60);
    if (mm === 60) { hh += 1; mm = 0; }
    return hh + " h " + mm + " min";
  }

  function mondflucht(fig) {
    var z = { u: uAus(0), phi: 0.6, spielt: false };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Station:", "Zeitpunkt wählen",
      STATIONEN.map(function (s) { return s[0]; }), function (i) {
        z.spielt = false; z.u = uAus(STATIONEN[i][1]); markiere(wahl, i); anzeigen(); malen();
      });
    markiere(wahl, 4);

    var bild = leinwand(teil.buehne, "mf-buehne",
      "Erde und Mond im Zeitraffer: links die Mondbahn im Maßstab, rechts der Mond am Himmel neben der Sonne, unten die Zeitachse",
      function (b) { return b < 560 ? Math.round(b * 1.3) : begrenze(b * 0.56, 360, 500); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.u >= 1) z.u = 0;
      markiere(wahl, -1);
      if (wenigBewegung) { z.u = 1; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () {
      z.u = 0; z.spielt = false; markiere(wahl, 0); anzeigen(); malen();
    });

    var werte = werteLeiste(teil.bedienung, [["t", "Zeit"], ["a", "Abstand"], ["tag", "Tag"],
      ["monat", "Monat"], ["jahr", "Tage im Jahr"], ["gross", "Mond am Himmel"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.u = Math.min(1, z.u + dt / 26);
      var monat = monatTage(abstand(zeitAus(z.u)));
      z.phi += dt * 2 * Math.PI * Math.min(1.5, 0.2 * 27.3 / monat);
      if (z.u >= 1) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function anzeigen() {
      var t = zeitAus(z.u), a = abstand(t), tag = tagStunden(t, a), monat = monatTage(a);
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      werte.t.textContent = zeitText(t);
      werte.a.textContent = tausender(Math.round(a / 1e5) * 100) + " km";
      werte.tag.textContent = dauerText(tag);
      werte.monat.textContent = monat < 1 ? zahl(monat * 24, 0) + " h" : zahl(monat, 1) + " Tage";
      werte.jahr.textContent = tausender(Math.round(365.256 * 24 / tag));
      werte.gross.textContent = zahl(mondWinkel(a) / mondWinkel(A0), 2) + " × heute";
      var satz;
      if (t < -4.49e9) satz = "Kurz nach dem Zusammenstoß: Der Mond kreist dicht über der Erde, die sich in wenigen Stunden dreht. Seine Gezeiten heben Flutberge im glühenden Gestein, und er weicht rasch zurück.";
      else if (t < -4.0e9) satz = "Je weiter der Mond weg ist, desto schwächer wird die Bremse. Sein Rückzug verlangsamt sich schnell.";
      else if (t < -1.0e9) satz = "Die ersten Lebewesen im Meer erleben kürzere Tage, einen größeren Mond und kräftigere Gezeiten als wir.";
      else if (t < -2.5e8) satz = "Gezeitensedimente aus Australien (vor 620 Mio. Jahren) und Korallen aus dem Devon zählen rund 400 Tage im Jahr.";
      else if (t < -1e6) satz = "Zeit der Dinosaurier: Der Tag dauert schon fast 24 Stunden.";
      else if (t <= 1e6) satz = "Heute entfernt sich der Mond um 3,8 cm pro Jahr, schneller als im Mittel der letzten 620 Millionen Jahre. Für die Zukunft rechnet das Modell mit dieser Rate.";
      else if (a < GRENZE_FINSTERNIS) satz = "Die Tage werden länger, der Mond am Himmel kleiner. Noch kann er die Sonne ganz verdecken.";
      else if (t < 4.5e9) satz = "Der Mond ist zu klein geworden, um die Sonne ganz zu verdecken: keine totalen Sonnenfinsternisse mehr, nur noch ringförmige.";
      else satz = "In rund 5 Milliarden Jahren bläht sich die Sonne zum Roten Riesen auf. Den Endzustand (Tag gleich Monat, 47 heutige Tage) erreichen Erde und Mond nicht mehr.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var t = zeitAus(z.u), a = abstand(t), aR = a / RE;
      var hell = rgba(farbe("hr-text")), schwach = rgba(farbe("hr-text-schwach")),
          linie = farbe("hr-linie"), titel = rgba(farbe("hr-titel"));
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      c.font = "12px Inter, sans-serif";
      c.textBaseline = "alphabetic";

      var schmal = b < 560, zeitH = 60, obenH = h - zeitH;
      var bahn, himmel;
      if (schmal) {
        bahn = { x: 0, y: 0, w: b, h: obenH * 0.56 };
        himmel = { x: 0, y: obenH * 0.56, w: b, h: obenH * 0.44 };
      } else {
        bahn = { x: 0, y: 0, w: b * 0.56, h: obenH };
        himmel = { x: b * 0.56, y: 0, w: b * 0.44, h: obenH };
      }

      /* --- Mondbahn im Maßstab --- */
      var cx = bahn.x + bahn.w / 2, cy = bahn.y + bahn.h / 2 + 6;
      var s = (Math.min(bahn.w, bahn.h) / 2 - 20) / A_MAX;
      c.strokeStyle = rgba(linie, 0.9); c.lineWidth = 1;
      c.setLineDash([4, 4]);
      c.beginPath(); c.arc(cx, cy, (A0 / RE) * s, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([]);
      c.strokeStyle = rgba(farbe("hr-text-schwach"), 0.8);
      c.beginPath(); c.arc(cx, cy, aR * s, 0, 2 * Math.PI); c.stroke();
      var rE = Math.max(3.5, s);
      c.fillStyle = rgba(farbe("hr-b"), 0.25);
      c.beginPath(); c.arc(cx, cy, rE * 2.2, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-b"));
      c.beginPath(); c.arc(cx, cy, rE, 0, 2 * Math.PI); c.fill();
      var mx = cx + aR * s * Math.cos(z.phi), my = cy - aR * s * Math.sin(z.phi);
      c.fillStyle = hell;
      c.beginPath(); c.arc(mx, my, Math.max(2.8, 0.273 * s), 0, 2 * Math.PI); c.fill();
      c.fillStyle = schwach;
      c.textAlign = "left";
      c.fillText("Mondbahn im Maßstab", bahn.x + 12, bahn.y + 18);
      c.textAlign = "center";
      c.fillText("gestrichelt: heute", cx, cy + (A0 / RE) * s + 16);
      c.fillText("Erde", cx, cy + rE + 16);

      /* --- Mond am Himmel --- */
      c.save();
      c.beginPath(); c.rect(himmel.x, himmel.y, himmel.w, himmel.h); c.clip();
      c.strokeStyle = rgba(linie);
      c.beginPath();
      if (schmal) { c.moveTo(himmel.x + 10, himmel.y + 0.5); c.lineTo(himmel.x + himmel.w - 10, himmel.y + 0.5); }
      else { c.moveTo(himmel.x + 0.5, himmel.y + 10); c.lineTo(himmel.x + 0.5, himmel.y + himmel.h - 10); }
      c.stroke();
      var r0 = Math.max(10, Math.min(himmel.w, himmel.h) * 0.08);
      var sx = himmel.x + himmel.w * 0.24, sy = himmel.y + himmel.h * 0.3;
      var mxH = himmel.x + himmel.w * 0.64, myH = himmel.y + himmel.h * 0.46;
      var rS = r0 * WINKEL_SONNE / (mondWinkel(A0) * 180 / Math.PI);
      var rM = r0 * mondWinkel(a) / mondWinkel(A0);
      var myM = rM > 1.5 * r0 ? Math.max(myH, sy + 3 * rS + rM) : myH;   // großer Mond geht über dem Horizont auf
      c.fillStyle = rgba(farbe("hr-g"), 0.06);
      c.beginPath(); c.arc(sx, sy, rS * 2.4, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-g"));
      c.beginPath(); c.arc(sx, sy, rS, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-text"), 0.92);
      c.beginPath(); c.arc(mxH, myM, rM, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = titel; c.setLineDash([3, 3]);
      c.beginPath(); c.arc(mxH, myH, r0, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([]);
      var boden = himmel.y + himmel.h * 0.8;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(himmel.x + 1, boden, himmel.w, himmel.h);
      c.strokeStyle = rgba(linie);
      c.beginPath(); c.moveTo(himmel.x + 10, boden); c.lineTo(himmel.x + himmel.w - 10, boden); c.stroke();
      c.fillStyle = schwach; c.textAlign = "left";
      c.fillText("Am Himmel", himmel.x + 14, himmel.y + 20);
      c.textAlign = "center";
      c.fillText("Sonne", sx, boden + 18);
      c.fillText("Mond", mxH, boden + 18);
      c.textAlign = "right";
      c.fillText("gestrichelt: Mond heute", himmel.x + himmel.w - 14, himmel.y + 20);
      c.restore();

      /* --- Zeitachse --- */
      var x0 = 18, x1 = b - 18, y0 = h - 36;
      function xu(u) { return x0 + (x1 - x0) * u; }
      c.strokeStyle = rgba(linie); c.lineWidth = 2;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.stroke();
      c.strokeStyle = titel;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(xu(z.u), y0); c.stroke();
      c.lineWidth = 1;
      c.fillStyle = schwach;
      MARKEN.forEach(function (m) {
        if (schmal && !m[2]) return;
        var u = uAus(m[0]), x = xu(u);
        c.strokeStyle = rgba(linie);
        c.beginPath(); c.moveTo(x, y0 - 5); c.lineTo(x, y0 + 5); c.stroke();
        c.textAlign = u === 0 ? "left" : u === 1 ? "right" : "center";
        c.fillText(m[1], u === 0 ? x - 2 : u === 1 ? x + 2 : x, y0 + 22);
      });
      c.textAlign = "left";
      c.fillText("Zeitachse am Anfang gedehnt", x0, y0 - 12);
      c.fillStyle = titel;
      c.beginPath(); c.arc(xu(z.u), y0, 6, 0, 2 * Math.PI); c.fill();
    }

    anzeigen(); malen();
  }

  I.modell("mondflucht", mondflucht);
})(window.Interaktiv);
