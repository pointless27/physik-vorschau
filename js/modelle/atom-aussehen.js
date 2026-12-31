/* =========================================================================
   Modell der Seite themen/alltag/atom-aussehen.html
   elektronWolke: Punktwolke des Elektrons im Wasserstoffatom. Jede „Messung“
   würfelt einen Ort aus der echten Aufenthaltswahrscheinlichkeit |ψ|².

   PHYSIK (Abstände in Bohrschen Radien a0 = 52,9 pm, nicht normiert, weil
   nur das Verhältnis zum Höchstwert gebraucht wird):
     1s          exp(-2r)                       Höchstwert 1 bei r = 0
     2s          (2 - r)² exp(-r)               Höchstwert 4 bei r = 0
     2p (m = 0)  z² exp(-r)                     Höchstwert 4/e² auf der Achse bei r = 2
     3d (m = 0)  (3z² - r²)² exp(-2r/3)         Höchstwert 4·6⁴/e⁴ auf der Achse bei r = 6
   Mittlere Abstände (Lehrbuch, in Python nachgerechnet): 1,5 · 6 · 5 · 10,5 a0.
   Verfahren: Verwerfungsmethode in Kugelkoordinaten. Abstand r gleichmäßig
   aus 0 … 1,5 L und Richtung gleichmäßig auf der Kugel gewürfelt; ein Ort wird
   mit der Wahrscheinlichkeit r²·|ψ|² / Höchstwert angenommen (der Faktor r²
   gleicht aus, dass so gewürfelte Orte nahe am Kern dichter liegen). Das
   trifft rund hundertmal öfter als Würfeln im Würfel (wichtig am Handy).
   L ist die halbe Kantenlänge des gezeigten Ausschnitts.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, knopf = I.knopf, werteLeiste = I.werteLeiste, geruest = I.geruest,
      tausender = I.tausender, auswahl = I.auswahl, markiere = I.markiere,
      leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba, begrenze = I.begrenze;

  var A0 = 52.918;                         // Bohrscher Radius in pm
  var GRENZE = 40000;                      // so viele Punkte höchstens
  var ZUSTAENDE = [
    { name: "1s", L: 6, max: 1, balken: 100, mittel: 1.5,
      f: function (x, y, z, r) { return Math.exp(-2 * r); } },
    { name: "2s", L: 16, max: 4, balken: 500, mittel: 6,
      f: function (x, y, z, r) { return (2 - r) * (2 - r) * Math.exp(-r); } },
    { name: "2p", L: 16, max: 4 * Math.exp(-2), balken: 500, mittel: 5,
      f: function (x, y, z, r) { return z * z * Math.exp(-r); } },
    { name: "3d", L: 28, max: 4 * 1296 * Math.exp(-4), balken: 1000, mittel: 10.5,
      f: function (x, y, z, r) { var q = 3 * z * z - r * r; return q * q * Math.exp(-2 * r / 3); } }
  ];

  // Höchstwert von r²·|ψ|² je Zustand (Raster, mit 2 % Sicherheit)
  ZUSTAENDE.forEach(function (s) {
    var m = 0, R = 1.5 * s.L;
    for (var r = 0; r <= R; r += 0.01) {
      for (var c = 0; c <= 1.0001; c += 0.02) {
        var w = r * r * s.f(0, 0, r * c, r);
        if (w > m) m = w;
      }
    }
    s.wmax = 1.02 * m;
  });

  function elektronWolke(fig) {
    var z = { zustand: 0, scheibe: false, punkte: [], summeR: 0, letzter: null };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Zustand:", "Zustand des Elektrons wählen",
      ZUSTAENDE.map(function (s) { return s.name; }),
      function (i) { z.zustand = i; markiere(wahl, i); leeren(); });
    markiere(wahl, 0);

    var sicht = auswahl(teil.bedienung, "Ansicht:", "Ganze Wolke oder dünne Scheibe durch die Mitte",
      ["Ganze Wolke", "Dünne Scheibe"],
      function (i) { z.scheibe = i === 1; markiere(sicht, i); anzeigen(); malen(); });
    markiere(sicht, 0);

    var bild = leinwand(teil.buehne, "aw-buehne",
      "Dunkle Fläche mit dem Atomkern in der Mitte. Jede Messung setzt einen hellen Punkt dorthin, wo das Elektron gefunden wurde.",
      function (b) { return b < 560 ? Math.round(b * 0.95) : begrenze(b * 0.58, 360, 480); },
      function () { malen(); });
    bild.huelle.style.marginTop = "0.9rem";

    knopf(teil.knoepfe, "Elektron messen", "haupt", function () { messen(1); });
    knopf(teil.knoepfe, "100 Messungen", null, function () { messen(100); });
    knopf(teil.knoepfe, "10 000 Messungen", null, function () { messen(10000); });
    knopf(teil.knoepfe, "Leeren", null, leeren);

    var werte = werteLeiste(teil.bedienung,
      [["n", "Messungen"], ["r", "Abstand der letzten Messung"], ["m", "Mittlerer Abstand"]]);

    function leeren() {
      z.punkte = []; z.summeR = 0; z.letzter = null;
      anzeigen(); malen();
    }

    function messen(anzahl) {
      var s = ZUSTAENDE[z.zustand], R = 1.5 * s.L, n = 0;
      while (n < anzahl && z.punkte.length / 3 < GRENZE) {
        var r = R * Math.random(), c = 2 * Math.random() - 1, h = r * c;
        if (Math.random() * s.wmax > r * r * s.f(0, 0, h, r)) continue;
        var q = r * Math.sqrt(1 - c * c), phi = 2 * Math.PI * Math.random();
        var x = q * Math.cos(phi), y = q * Math.sin(phi);
        z.punkte.push(x, y, h);
        z.summeR += r; z.letzter = r; n++;
      }
      anzeigen(); malen();
    }

    function pm(r) {                        // Abstand in a0 → Text in Pikometern
      var w = r * A0;
      return (w < 100 ? zahl(w, 0) : tausender(Math.round(w))) + " pm";
    }

    function anzeigen() {
      var s = ZUSTAENDE[z.zustand], n = z.punkte.length / 3;
      werte.n.textContent = tausender(n);
      werte.r.textContent = z.letzter === null ? "noch keine" : pm(z.letzter);
      werte.m.textContent = n === 0 ? "noch keiner" : pm(z.summeR / n) + " (erwartet " + pm(s.mittel) + ")";
      var satz;
      if (n === 0) satz = "Noch keine Messung. Drück auf „Elektron messen“.";
      else if (n >= GRENZE) satz = "Die Bühne ist voll. Mit „Leeren“ fängst du neu an.";
      else if (n < 20) satz = "Jede Messung findet das Elektron an genau einem Ort. Wo der nächste Punkt landet, kann niemand vorhersagen.";
      else if (z.scheibe && z.zustand > 0) satz = "Die Scheibe durch die Mitte zeigt die Lücken: Dort wird das Elektron nie gefunden.";
      else if (z.scheibe) satz = "Die Scheibe durch die Mitte: am dichtesten direkt am Kern, nach außen immer dünner.";
      else if (n < 1000) satz = "Aus den einzelnen Treffern wächst ein Muster. Es ist dort dicht, wo das Elektron oft gefunden wird.";
      else satz = "Das ist die Wolke: kein verschmiertes Elektron, sondern die Karte seiner Fundorte.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, s = ZUSTAENDE[z.zustand];
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var mx = b / 2, my = h / 2, ma = (Math.min(b, h) / 2 - 8) / s.L;   // Pixel je a0
      var dicke = s.L * 0.07;                                             // halbe Dicke der Scheibe
      var n = z.punkte.length / 3, p = z.punkte;
      var alpha = z.scheibe ? 0.9 : n > 12000 ? 0.3 : n > 3000 ? 0.45 : n > 300 ? 0.7 : 0.95;
      var gr = n > 300 ? 1.6 : 3;
      c.fillStyle = rgba(farbe("stern-elektron"), alpha);
      for (var i = 0; i < p.length; i += 3) {
        if (z.scheibe && Math.abs(p[i + 1]) > dicke) continue;
        c.fillRect(mx + p[i] * ma - gr / 2, my - p[i + 2] * ma - gr / 2, gr, gr);
      }
      // letzter Treffer hervorgehoben, solange es wenige sind
      if (n > 0 && n <= 300 && !(z.scheibe && Math.abs(p[p.length - 2]) > dicke)) {
        c.strokeStyle = rgba(farbe("hr-text"));
        c.lineWidth = 1;
        c.beginPath();
        c.arc(mx + p[p.length - 3] * ma, my - p[p.length - 1] * ma, 6, 0, 2 * Math.PI);
        c.stroke();
      }
      // Kern (viel zu groß gezeichnet, in Wahrheit unsichtbar klein)
      c.fillStyle = rgba(farbe("hr-titel"));
      c.beginPath(); c.arc(mx, my, 2.5, 0, 2 * Math.PI); c.fill();
      // Maßstab
      var lang = s.balken / A0 * ma, x0 = 14, y0 = h - 16;
      c.strokeStyle = rgba(farbe("hr-text"));
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x0, y0 - 4); c.lineTo(x0, y0); c.lineTo(x0 + lang, y0); c.lineTo(x0 + lang, y0 - 4);
      c.stroke();
      c.fillStyle = rgba(farbe("hr-text"));
      c.font = "12px Inter, sans-serif";
      c.textAlign = "left";
      c.fillText(zahl(s.balken / 1000, 1) + " nm", x0, y0 - 9);
      c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.textAlign = "right";
      c.fillText("Zustand " + s.name + (z.scheibe ? ", Scheibe" : ", von der Seite"), b - 12, 20);
      c.textAlign = "left";
      if (n <= 300) {
        c.fillStyle = rgba(farbe("hr-titel"));
        c.fillText("Kern", mx + 7, my + 15);
      }
    }

    anzeigen(); malen();
  }

  I.modell("elektronWolke", elektronWolke);
})(window.Interaktiv);
