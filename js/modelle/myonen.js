/* =========================================================================
   MYONENREGEN (themen/alltag/myonen.html)
   =========================================================================
   Eine Hand (100 cm²) liegt flach, Myonen fliegen hindurch.
   PHYSIK:
     - Fluss am Boden: 1 Myon pro cm² und Minute → RATE = 100/60 pro Sekunde.
     - Die Abstände zwischen zwei Myonen sind exponentiell verteilt
       (zufällig und unabhängig, wie beim radioaktiven Zerfall).
     - Richtung: Intensität ~ cos²θ. Durch eine waagerechte Fläche kommt noch
       ein Faktor cos θ dazu, also ist cos θ = u^(1/4) mit u gleichverteilt.
     - Ohne Zeitdehnung kämen statt 63 % (6 GeV beim Start, 2 GeV Verlust in
       der Luft) nur e^(−15000/659) = 1,3 · 10⁻¹⁰ an. Der Fluss wäre um
       OHNE = 2,0 · 10⁻¹⁰ kleiner: ein Myon in rund 90 Jahren.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, tausender = I.tausender,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba,
      zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  var RATE = 100 / 60;                    // Myonen pro Sekunde durch die Hand
  var OHNE = 2.04e-10;                    // Faktor ohne Zeitdehnung

  /* Hand von oben als Vereinigung dicker Striche: x1, y1, x2, y2, Breite (cm) */
  var HAND = [
    [-2.6, 1.2, -2.6, -2.6, 3.4], [0, 1.6, 0, -2.8, 4.2], [2.4, 1.2, 2.4, -2.6, 3.4],
    [-3.4, 2, -4.3, 7.0, 1.7], [-1.2, 2, -1.5, 8.6, 1.8], [1.1, 2, 1.3, 8.9, 1.8], [3.2, 2, 3.9, 7.9, 1.7],
    [3.2, -2.4, 6.6, 1.6, 2.0]
  ];
  function inHand(x, y) {
    return HAND.some(function (s) {
      var dx = s[2] - s[0], dy = s[3] - s[1];
      var u = begrenze(((x - s[0]) * dx + (y - s[1]) * dy) / (dx * dx + dy * dy), 0, 1);
      return Math.hypot(x - s[0] - u * dx, y - s[1] - u * dy) < s[4] / 2;
    });
  }

  function myonenRegen(fig) {
    var z = { spielt: false, t: 0, n: 0, dehnung: true, schnell: false, naechstes: 0 };
    var wuerfel = zufall(7);
    var spuren = [], punkte = [];
    var teil = geruest(fig);

    var wahlUhr = auswahl(teil.bedienung, "Zeitdehnung:", "Zeitdehnung ein- oder ausschalten",
      ["An (echt)", "Aus"], function (i) { z.dehnung = i === 0; markiere(wahlUhr, i); vonVorn(); });
    var wahlTempo = auswahl(teil.bedienung, "Tempo:", "Tempo wählen",
      ["Echtzeit", "100-mal schneller"], function (i) { z.schnell = i === 1; markiere(wahlTempo, i); anzeigen(); });
    markiere(wahlUhr, 0); markiere(wahlTempo, 0);

    var bild = leinwand(teil.buehne, "mr-buehne", "Eine flache Hand, durch die Myonen als helle Linien fliegen",
      function (b) { return b < 560 ? Math.round(b * 0.95) : begrenze(b * 0.55, 330, 480); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (wenigBewegung) { vorspulen(z.schnell ? 6000 : 60); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, vonVorn);

    var werte = werteLeiste(teil.bedienung, [["t", "Vergangene Zeit"], ["n", "Myonen durch die Hand"], ["e", "Im Mittel zu erwarten"]]);

    function rate() { return RATE * (z.dehnung ? 1 : OHNE); }
    function wuerfleAbstand() { return -Math.log(1 - wuerfel()) / rate(); }
    function vonVorn() {
      z.t = 0; z.n = 0; spuren = []; punkte = [];
      z.naechstes = wuerfleAbstand();
      anzeigen(); malen();
    }

    function neuesMyon() {
      var x, y;
      do { x = -6 + 14 * wuerfel(); y = -6 + 17 * wuerfel(); } while (!inHand(x, y));
      var cos = Math.pow(wuerfel(), 0.25), tan = Math.sqrt(1 - cos * cos) / cos, w = 2 * Math.PI * wuerfel();
      z.n++;
      spuren.push({ x: x, y: y, dx: tan * Math.cos(w), dy: tan * Math.sin(w), alter: 0 });
      punkte.push([x, y]);
      if (punkte.length > 1500) punkte.shift();
      if (spuren.length > 60) spuren.shift();
    }
    function vorspulen(dt) {
      z.t += dt;
      while (z.naechstes <= z.t) { neuesMyon(); z.naechstes += wuerfleAbstand(); }
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.1);
      letzte = j;
      spuren.forEach(function (s) { s.alter += dt; });
      spuren = spuren.filter(function (s) { return s.alter < 0.9; });
      vorspulen(dt * (z.schnell ? 100 : 1));
      anzeigen(); malen();
      requestAnimationFrame(takt);
    }

    function dauer(s) {
      return s < 120 ? zahl(s, 0) + " s" : s < 7200 ? zahl(s / 60, 0) + " min" : zahl(s / 3600, 1) + " h";
    }
    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      werte.t.textContent = dauer(z.t);
      werte.n.textContent = tausender(z.n);
      werte.e.textContent = z.dehnung ? tausender(Math.round(RATE * z.t)) : "1 in rund 90 Jahren";
      var satz = z.t === 0 && !z.spielt ? "Drück auf „Abspielen“."
        : z.dehnung ? "Die Myonen kommen unregelmäßig, im Mittel aber 1,7 pro Sekunde."
        : z.n > 0 ? "Ein Myon ist da. Das war außerordentliches Glück."
        : z.schnell ? "Ohne Zeitdehnung zerfallen sie unterwegs. Auch bei hundertfachem Tempo würdest du im Mittel fast ein Jahr auf das erste warten."
        : "Ohne Zeitdehnung zerfallen sie unterwegs. Im Mittel käme alle 90 Jahre eines an.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      /* Schrägbild: 1 cm = m Pixel, die Tiefe y wird verkürzt, die Höhe geht nach oben */
      var m = Math.min(b / 24, h / 15), mx = b / 2 - 0.8 * m, my = h * 0.66;
      function X(x, y) { return mx + (x + 0.35 * (y - 2)) * m; }
      function Y(y, hoch) { return my - (0.5 * (y - 2) + (hoch || 0)) * m; }

      function linie(s, von, bis, breite, alpha) {
        c.strokeStyle = rgba(farbe("hr-titel"), alpha);
        c.lineWidth = breite;
        c.beginPath();
        c.moveTo(X(s.x + s.dx * von, s.y + s.dy * von), Y(s.y + s.dy * von, von));
        c.lineTo(X(s.x + s.dx * bis, s.y + s.dy * bis), Y(s.y + s.dy * bis, bis));
        c.stroke();
      }
      c.lineCap = "round";
      spuren.forEach(function (s) { linie(s, 0, -14, 1.2, 0.45 * (1 - s.alter / 0.9)); });   // unter der Hand

      c.save();
      c.transform(m, 0, 0.35 * m, -0.5 * m, mx - 0.7 * m, my + m);   // Hand-Ebene (cm → Pixel)
      [["hr-linie", 0.35, null], ["mr-hand", 0, null]].forEach(function (lage) {
        c.strokeStyle = rgba(farbe(lage[0]));
        HAND.forEach(function (s) {
          c.lineWidth = s[4] + lage[1];
          c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); c.stroke();
        });
      });
      c.restore();

      c.fillStyle = rgba(farbe("hr-titel"), 0.75);
      punkte.forEach(function (p) {
        c.beginPath(); c.arc(X(p[0], p[1]), Y(p[1]), 1.7, 0, 2 * Math.PI); c.fill();
      });
      spuren.forEach(function (s) {
        var a = 1 - s.alter / 0.9;
        linie(s, 0, 26, 2, a);
        c.fillStyle = rgba(farbe("hr-spur"), a);
        c.beginPath(); c.arc(X(s.x, s.y), Y(s.y), 2 + 5 * (1 - a), 0, 2 * Math.PI); c.fill();
      });

      c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.font = "12px Inter, sans-serif";
      c.fillText(z.dehnung ? "Myonen mit Zeitdehnung" : "ohne Zeitdehnung", 12, 20);
    }

    vonVorn();
  }

  I.modell("myonenRegen", myonenRegen);
})(window.Interaktiv);
