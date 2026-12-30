/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/elektrodynamik/strom-widerstand.html
   =========================================================================
   Modelle: elektronenkriechen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: ELEKTRONENKRIECHEN
     Gleichstrom in einem Kupferkabel, 5 m vom Schalter zur Lampe.
     Driftgeschwindigkeit v = I/(n A e), n = 8,5·10²⁸ 1/m³, e = 1,602·10⁻¹⁹ C.
     Probe: 1 A, 1,5 mm² → 0,049 mm/s = 18 cm pro Stunde.
     Signal im Kabel etwa 2/3 c = 2·10⁸ m/s → 25 ns für 5 m.
     Zeitraffer: 1 s im Bild = 2 h. Die Lupe ist ein Sinnbild: Das wilde
     Zittern (in echt über 1000 km/s) und die Drift stehen nicht im
     richtigen Verhältnis.
     ======================================================================= */
  function elektronenkriechen(fig) {
    var N = 8.5e28, E = 1.602e-19, WEG = 5, RAFFER = 2 * 3600, DICKEN = [0.75, 1.5, 2.5];
    var z = { I: 0.5, d: 1, t: 0, zu: false }, zuf = I.zufall(7), i;
    var elek = [];
    for (i = 0; i < 26; i++) elek.push([zuf(), 0.12 + 0.76 * zuf(), 0, 0]);

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Bring ein Elektron in weniger als 24 Stunden vom Schalter bis zur Lampe.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Ein Kabel vom Schalter zur Lampe, darunter eine Lupe mit Elektronen zwischen Kupferatomen",
      function (b) { return b < 560 ? 290 : 300; }, zeichne);
    var dicken = auswahl(teil.bedienung, "Kabel", "Querschnitt des Kabels", ["0,75 mm²", "1,5 mm²", "2,5 mm²"], function (k) { z.d = k; neu(); });
    regler(teil.regler, { name: "Stromstärke", min: 0.1, max: 10, schritt: 0.1, wert: z.I,
      anzeige: function (v) { return zahl(v, 1) + " A"; } }, function (v) { z.I = v; neu(); });
    var los = knopf(teil.knoepfe, "▶ Einschalten", "haupt", function () {
      if (z.zu) { neu(); return; }
      z.zu = true; z.t = 0;
      if (I.wenigBewegung) { z.t = Math.min(ankunft(), 72 * 3600); fertig(); zeichne(); return; }
      lauf.start(); zeichne();
    });
    var werte = werteLeiste(teil.bedienung, [["v", "Elektron kriecht"], ["an", "Elektron an der Lampe"], ["sig", "Signal an der Lampe"]]);
    var lauf = I.schleife(fig, function (dt) {
      z.t += dt * RAFFER;
      elek.forEach(function (e) {
        e[2] += (zuf() - 0.5) * 0.9 - e[2] * 0.3; e[3] += (zuf() - 0.5) * 0.9 - e[3] * 0.3;
        e[0] = (e[0] + (e[2] * 0.25 + 0.015 + 0.03 * tempo() / 1e-4) * dt + 1) % 1;
        e[1] = begrenze(e[1] + e[3] * dt * 0.8, 0.08, 0.92);
      });
      var ende = z.t >= Math.min(ankunft(), 72 * 3600);
      if (ende) { z.t = Math.min(ankunft(), 72 * 3600); fertig(); }
      zeichne();
      return !ende;
    });

    function tempo() { return z.I / (N * DICKEN[z.d] * 1e-6 * E); }
    function ankunft() { return WEG / tempo(); }
    function neu() { lauf.stopp(); z.zu = false; z.t = 0; zeichne(); }
    function dauer(t) {
      if (t < 3600) return zahl(t / 60, 0) + " Minuten";
      return t < 48 * 3600 ? zahl(t / 3600, 1) + " Stunden" : zahl(t / 86400, 1) + " Tage";
    }
    function fertig() {
      if (ankunft() < 86400) aufgabe.geschafft("Angekommen nach " + dauer(ankunft()) + ". Die Lampe leuchtet trotzdem sofort, denn im Kabel stehen überall schon Elektronen bereit, und alle setzen sich fast gleichzeitig in Bewegung.");
      else aufgabe.hinweis("Dieses Elektron braucht " + dauer(ankunft()) + ". Mehr Strom oder ein dünneres Kabel macht es schneller.");
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h, g = f.svg;
      if (!B) return;
      markiere(dicken, z.d); los.textContent = z.zu ? "↺ Ausschalten" : "▶ Einschalten";
      f.leeren();
      var y = 66, a = 44, b = B - 52, dk = [7, 10, 13][z.d], u = Math.min(z.t / ankunft(), 1), X = function (w) { return a + w * (b - a); }, k;
      s("rect", { "class": "flaeche", x: a, y: y - dk / 2, width: b - a, height: dk }, g);
      s("line", { "class": "kurve duenn", x1: a, y1: y - dk / 2, x2: b, y2: y - dk / 2 }, g);
      s("line", { "class": "kurve duenn", x1: a, y1: y + dk / 2, x2: b, y2: y + dk / 2 }, g);
      /* Schalter */
      s("circle", { "class": "punkt", cx: 12, cy: y, r: 3.5 }, g);
      s("circle", { "class": "punkt", cx: a - 6, cy: y, r: 3.5 }, g);
      s("line", { "class": "kurve", x1: 12, y1: y, x2: z.zu ? a - 6 : a - 12, y2: z.zu ? y : y - 18 }, g);
      txt(g, 4, y + 24, "Schalter", "klein");
      /* Lampe */
      s("circle", { "class": z.zu ? "ball" : "kurve", cx: b + 22, cy: y, r: 16 }, g);
      s("path", { "class": "kurve duenn", d: "M" + (b + 11) + " " + (y - 11) + "l22 22m0 -22l-22 22" }, g);
      if (z.zu) for (k = 0; k < 8; k++) {
        var w = k * Math.PI / 4 + 0.39;
        s("line", { "class": "kurve kupfer duenn", x1: b + 22 + 20 * Math.cos(w), y1: y + 20 * Math.sin(w), x2: b + 22 + 28 * Math.cos(w), y2: y + 28 * Math.sin(w) }, g);
      }
      txt(g, B - 4, y + 42, "Lampe", "klein", "end");
      for (k = 1; k < 5; k++) { s("line", { "class": "achse", x1: X(k / 5), y1: y + dk / 2 + 5, x2: X(k / 5), y2: y + dk / 2 + 10 }, g); txt(g, X(k / 5), y + 30, k + " m", "klein halo", "middle"); }
      var xe = X(u);
      s("circle", { "class": "punkt blau", cx: xe, cy: y, r: 6 }, g);
      txt(g, begrenze(xe, 66, B - 80), y - 24, "dieses Elektron", "klein blau", "middle");
      txt(g, B / 2, 14, z.zu ? "nach " + dauer(z.t) : "Zeitraffer: 1 Sekunde = 2 Stunden", "klein", "middle");

      /* Lupe */
      var ly = y + 62, lh = H - ly - 26, lx = 10, lb = B - 20;
      var keil = s("path", { "class": "hilfslinie", d: "M" + xe + " " + (y + 8) + "L" + lx + " " + ly + "M" + xe + " " + (y + 8) + "L" + (lx + lb) + " " + ly }, g);
      g.insertBefore(keil, g.firstChild);
      s("rect", { "class": "flaeche", x: lx, y: ly, width: lb, height: lh, rx: 6 }, g);
      var sp = Math.round(lb / 52), ri = 9;
      for (var r = 0; r < 3; r++) for (k = 0; k < sp; k++) s("circle", { "class": "ball blass", cx: lx + (k + 0.5) * lb / sp, cy: ly + (r + 0.5) * lh / 3, r: ri }, g);
      elek.forEach(function (e, n) {
        s("circle", { "class": "punkt blau", cx: lx + 6 + e[0] * (lb - 12), cy: ly + e[1] * lh, r: n ? 3.5 : 6 }, g);
      });
      txt(g, B / 2, H - 6, "stark vergrößert: Elektronen zwischen Kupferatomen", "klein", "middle");

      werte.v.textContent = zahl(tempo() * 3600 * 100, 0) + " cm pro Stunde";
      werte.an.textContent = "nach " + dauer(ankunft());
      werte.sig.textContent = "nach 0,000 000 025 s";
      var satz = !z.zu ? "Wie lange braucht das blaue Elektron bis zur Lampe? Schalte ein und sieh zu."
        : z.t >= ankunft() ? "Das Elektron ist da. Das Signal war " + I.tausender(Math.pow(10, Math.round(Math.log(ankunft() / 25e-9) / Math.LN10)) / 1e9) + " Milliarden Mal schneller."
        : !lauf.laeuft && z.t > 0 ? "Nach drei Tagen ist das Elektron immer noch unterwegs, erst " + zahl(u * WEG, 1) + " m weit."
        : "Die Lampe leuchtet sofort. Das Elektron ist noch lange unterwegs.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("elektronenkriechen", elektronenkriechen);
})(window.Interaktiv);
