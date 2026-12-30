/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/schwingungen-wellen/gekoppelte-schwingungen.html
   =========================================================================
   Modelle: pendeltausch.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: PENDELTAUSCH
     Zwei gleiche Pendel (L = 1 m, ω1 = √(g/L) = 3,13 1/s), dazwischen eine
     schwache Feder. Normalmoden wie auf der Seite:
       Gleichtakt q1 = (φ1 + φ2)/2 mit ω1, Gegentakt q2 = (φ1 − φ2)/2 mit
       ω2 = ω1 (1 + p),  p = 5 % … 25 %.
     Energie wandert mit T_S = 2π/(ω2 − ω1) hin und zurück (40 s … 8 s).
     Kleine Winkel, keine Reibung. Zeit läuft doppelt so schnell.
     Energie je Pendel vereinfacht: ½(φ'² + ω1²φ²), der kleine Anteil in der
     Feder fehlt, deshalb gezeigt als Anteil an der Summe beider.
     ======================================================================= */
  function pendeltausch(fig) {
    var W1 = Math.sqrt(9.81), WEIT = 16 * Math.PI / 180, ENDE = 40;
    var STARTS = [[1, 0], [1, 1], [1, -1]], z = { start: 0, p: 12, t: 0 };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Finde einen Start, bei dem keine Energie hin und her wandert.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Zwei durch eine Feder verbundene Pendel, ihre Energie als Balken und ihr Ausschlag im Verlauf der Zeit",
      function (b) { return b < 560 ? 380 : 350; }, zeichne);
    var starts = auswahl(teil.bedienung, "Start", "Wie die Pendel losgelassen werden",
      ["nur das linke", "beide zur selben Seite", "gegeneinander"], function (i) { z.start = i; neu(); });
    regler(teil.regler, { name: "Stärke der Feder", min: 5, max: 25, schritt: 1, wert: z.p,
      anzeige: function (v) { return v < 10 ? "schwach" : v < 18 ? "mittel" : "stark"; } }, function (v) { z.p = v; neu(); });
    var los = knopf(teil.knoepfe, "▶ Loslassen", "haupt", function () {});
    var ab = I.abspieler({ knopf: los, text: "▶ Loslassen", faktor: 2,
      hole: function () { return z.t; }, setze: function (t) { z.t = t; zeichne(); }, ende: function () { return ENDE; },
      amEnde: function () {
        if (z.start) aufgabe.geschafft("Das ist eine der zwei Normalmoden. Beide Pendel behalten ihre Energie. " +
          (z.start === 1 ? "Die Feder bleibt immer gleich lang und tut nichts. Es gibt noch eine zweite Mode, findest du sie?" : "Die Feder zieht und drückt bei jedem Schwung mit, deshalb geht es etwas schneller. Es gibt noch eine zweite Mode, findest du sie?"));
        else aufgabe.hinweis("Hier ist die Energie gewandert. Probier einen anderen Start.");
      } });
    var werte = werteLeiste(teil.bedienung, [["tausch", "Energie einmal hin und zurück"], ["takt", "Takt der Pendel"]]);

    function neu() { ab.stopp(); z.t = 0; zeichne(); }
    function lage(t) {
      var a = STARTS[z.start], q1 = (a[0] + a[1]) / 2, q2 = (a[0] - a[1]) / 2, w2 = W1 * (1 + z.p / 100);
      var x1 = q1 * Math.cos(W1 * t), x2 = q2 * Math.cos(w2 * t), v1 = -q1 * W1 * Math.sin(W1 * t), v2 = -q2 * w2 * Math.sin(w2 * t);
      return [x1 + x2, x1 - x2, v1 + v2, v1 - v2];
    }
    function anteil(t) {
      /* langsam veränderlicher Anteil des linken Pendels aus den Hüllkurven */
      if (z.start) return 0.5;
      var d = W1 * z.p / 100 * t / 2;
      return Math.pow(Math.cos(d), 2);
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(starts, z.start);
      f.leeren();
      var hD = 74, hP = H - 2 * hD - 34, L = hP - 40, oy = 12, ab2 = Math.min(B * 0.17, 90), ox = [B / 2 - ab2, B / 2 + ab2];
      var p = lage(z.t), g = f.svg, enden = [], E = anteil(z.t);
      s("line", { "class": "achse", x1: ox[0] - 30, y1: oy, x2: ox[1] + 30, y2: oy }, g);
      [0, 1].forEach(function (i) {
        var w = p[i] * WEIT * 1.3, x = ox[i] + L * Math.sin(w), y = oy + L * Math.cos(w), F = i ? "kupfer" : "blau";
        enden.push([ox[i] + 0.55 * L * Math.sin(w), oy + 0.55 * L * Math.cos(w)]);
        s("line", { "class": "kurve duenn", x1: ox[i], y1: oy, x2: x, y2: y }, g);
        s("circle", { "class": "ball" + (i ? "" : " blau"), cx: x, cy: y, r: 13 }, g);
        /* Energiebalken außen */
        var e = i ? 1 - E : E, bx = i ? B - 30 : 14, hB = L;
        s("rect", { "class": "kurve schwach", x: bx, y: oy + 4, width: 16, height: hB }, g);
        s("rect", { "class": "punkt " + F, x: bx, y: oy + 4 + hB * (1 - e), width: 16, height: hB * e }, g);
        txt(g, bx + 8, oy + hB + 20, "Energie", "klein " + F, i ? "end" : "start").setAttribute("x", i ? B - 8 : 8);
      });
      /* Feder als Zickzack */
      var a = enden[0], b = enden[1], n = 14, pkt = [a];
      for (var i = 1; i < n; i++) pkt.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n + (i > 1 && i < n - 1 ? (i % 2 ? 5 : -5) : 0)]);
      pkt.push(b);
      s("polyline", { "class": "kurve duenn", points: linienzug(pkt) }, g);
      /* Zeitverläufe */
      [0, 1].forEach(function (k) {
        var ym = H - 26 - hD / 2 - (1 - k) * (hD + 4), pu = [], N = Math.ceil(z.t * 14);
        s("line", { "class": "achse", x1: 10, y1: ym, x2: B - 10, y2: ym }, g);
        for (var j = 0; j <= N; j++) { var t = z.t * j / Math.max(N, 1); pu.push([10 + t / ENDE * (B - 20), ym - lage(t)[k] * (hD / 2 - 6)]); }
        s("polyline", { "class": "kurve duenn " + (k ? "kupfer" : "blau"), points: linienzug(pu) }, g);
      });
      [0, 10, 20, 30, 40].forEach(function (t) { txt(g, 10 + t / ENDE * (B - 20), H - 6, t + " s", "klein", t === 0 ? "start" : t === 40 ? "end" : "middle"); });

      var TS = 2 * Math.PI / (W1 * z.p / 100);
      werte.tausch.textContent = z.start ? "wandert nicht" : zahl(TS, 0) + " s";
      werte.takt.textContent = zahl(2 * Math.PI / (W1 * [1 + z.p / 200, 1, 1 + z.p / 100][z.start]), 2) + " s je Schwung";
      var satz = z.start === 1 ? "Beide Pendel laufen im Gleichtakt. Die Feder wird nie gedehnt, sie könnte genauso gut fehlen."
        : z.start === 2 ? "Die Pendel laufen gegeneinander. Die Feder hilft beim Zurückziehen, der Takt ist etwas schneller als allein."
        : z.t === 0 ? "Das linke Pendel ist ausgelenkt, das rechte hängt still. Drück auf „Loslassen“."
        : E > 0.85 ? "Gerade steckt fast die ganze Energie im linken Pendel." : E < 0.15 ? "Jetzt schwingt fast nur noch das rechte. Die Energie ist durch die Feder hinübergewandert." : "Die Energie wandert durch die Feder von einem Pendel zum anderen.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("pendeltausch", pendeltausch);
})(window.Interaktiv);
