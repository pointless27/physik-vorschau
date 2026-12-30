/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/elektrodynamik/magnetfeld.html
   =========================================================================
   Modelle: teilchenschleuder.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      abspieler = I.abspieler, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, pfeil = I.pfeil, linienzug = I.linienzug,
      werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: TEILCHENSCHLEUDER
     Ein Teilchen startet nach rechts in ein gleichmäßiges Magnetfeld
     senkrecht zur Zeichenebene. Aus F = q v × B folgt ein Kreis:
       R = m v / (|q| B),   T = 2π m / (|q| B)   (unabhängig von v)
     Elektron und Positron: m = 9,109·10⁻³¹ kg, |q| = 1,602·10⁻¹⁹ C.
     Probe: v = 10⁷ m/s, B = 1 mT → R = 5,69 cm, T = 35,7 ns.
     Bis 3·10⁷ m/s = 0,1 c macht die Relativitätstheorie nur 0,5 % aus.
     Drehsinn: B in die Seite hinein, positive Ladung → nach oben (wie
     Abb. 2 der Seite). Längen in cm, Zeiten in ns, y nach oben.
     Ziel bei (8 | 8) cm vom Start: Der Kreis, der am Start waagerecht
     losläuft, geht nur für R = (8² + 8²)/(2 · 8) = 8 cm hindurch.
     ======================================================================= */
  function teilchenschleuder(fig) {
    var M = 9.109e-31, E = 1.602e-19;
    var LADUNG = [-1, 1, 0], NAMEN = ["Elektron (−)", "Positron (+)", "Neutron (0)"];
    var ZX = 8, ZY = 8, ZR = 1;                          // Ziel: Ort und Radius in cm
    var BREITE = 40, STARTX = 15;                        // Bühne 40 cm breit
    var z = { art: 0, feld: 0, v: 10, B: 1, t: 0, alte: [], treffer: false, fertig: false };

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Lenke das Teilchen in den roten Ring.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Bahn eines Teilchens im Magnetfeld, abhängig von Ladung, Tempo und Feld",
      function (b) { return Math.round(b * 0.64); }, zeichne);

    var arten = auswahl(teil.bedienung, "Teilchen", "Welches Teilchen fliegt", NAMEN, function (i) { z.art = i; neu(); });
    var felder = auswahl(teil.bedienung, "Magnetfeld", "Richtung des Magnetfelds", ["in die Seite hinein", "auf dich zu"], function (i) { z.feld = i; neu(); });
    regler(teil.regler, {
      name: "Tempo", min: 4, max: 30, schritt: 0.5, wert: z.v,
      anzeige: function (v) { return I.tausender(v * 1000) + " km/s"; }
    }, function (v) { z.v = v; neu(); });
    regler(teil.regler, {
      name: "Stärke des Magnetfelds", min: 0, max: 3, schritt: 0.05, wert: z.B,
      anzeige: function (v) { return zahl(v, 2) + " mT"; }
    }, function (v) { z.B = v; neu(); });

    var los = knopf(teil.knoepfe, "▶ Abfeuern", "haupt", function () {});
    var ab = abspieler({
      knopf: los, text: "▶ Abfeuern", faktor: 9, vonVorn: true,   // 9 ns je Sekunde
      hole: function () { return z.t; },
      setze: function (t) { if (t === 0) merke(); z.t = t; z.fertig = false; zeichne(); },
      ende: function () { return bahn().ende; },
      amEnde: function () { z.fertig = true; pruefe(); zeichne(); }
    });
    knopf(teil.knoepfe, "Spuren löschen", null, function () { z.alte = []; ab.stopp(); z.t = 0; z.fertig = false; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["R", "Radius des Kreises"], ["T", "Zeit für eine Runde"]]);

    /* alte Bahn aufheben, neue vorbereiten */
    function merke() {
      if (z.t > 0) { z.alte.push(z.spur); if (z.alte.length > 3) z.alte.shift(); }
    }
    function neu() {
      ab.stopp();
      merke();
      z.t = 0; z.fertig = false;
      zeichne();
    }
    function hoehe() { return flaeche.h / (flaeche.b / BREITE); }

    function bahn() {
      var q = LADUNG[z.art], vcm = z.v * 0.1;            // 10⁶ m/s = 0,1 cm/ns
      var gerade = q === 0 || z.B === 0;
      var R = gerade ? Infinity : M * z.v * 1e6 / (E * z.B * 1e-3) * 100;
      var sinn = q * (z.feld === 0 ? 1 : -1);            // +1 nach oben, −1 nach unten
      function ort(t) {
        if (gerade) return [vcm * t, 0, 1, 0];
        var w = vcm * t / R;
        return [R * Math.sin(w), sinn * R * (1 - Math.cos(w)), Math.cos(w), sinn * Math.sin(w)];
      }
      /* Ende: Treffer, Bildrand oder eine volle Runde */
      var T = gerade ? 1e9 : 2 * Math.PI * R / vcm, hh = hoehe() / 2 + 1, t = 0, dt = 0.1 / vcm, p, art = "runde";
      for (t = dt; t < T; t += dt) {
        p = ort(t);
        if (Math.hypot(p[0] - ZX, p[1] - ZY) < ZR * 0.6) { art = "treffer"; break; }
        if (Math.abs(p[1]) > hh || p[0] > BREITE - STARTX + 1 || p[0] < -STARTX - 1) { art = "raus"; break; }
      }
      return { R: R, T: gerade ? Infinity : T, ort: ort, ende: Math.min(t, T), art: art, sinn: gerade ? 0 : sinn };
    }

    function pruefe() {
      var b = bahn();
      if (b.art === "treffer") {
        aufgabe.geschafft("Getroffen, der Kreis hat rund 8 cm Radius. Probier ein doppelt so schnelles Teilchen: Mit doppelt so starkem Feld trifft es wieder. Es zählt nur das Verhältnis von Tempo zu Feld.");
      } else if (b.sinn === 0) aufgabe.hinweis("Ohne Ladung oder ohne Magnetfeld fliegt das Teilchen geradeaus.");
      else if (b.sinn < 0) aufgabe.hinweis("Falsche Seite. Dreh das Magnetfeld um oder nimm die andere Ladung.");
      else aufgabe.hinweis(b.R > 8 ? "Der Kreis ist zu weit. Nimm ein stärkeres Feld oder ein langsameres Teilchen."
        : "Der Kreis ist zu eng. Nimm ein schwächeres Feld oder ein schnelleres Teilchen.");
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var b = bahn(), u = B / BREITE, x0 = STARTX * u, y0 = H / 2;
      var P = function (p) { return [x0 + p[0] * u, y0 - p[1] * u]; };
      markiere(arten, z.art); markiere(felder, z.feld);
      f.leeren();

      /* Feldzeichen: Kreuz = weg von dir, Punkt = auf dich zu; Größe wie B */
      var g = s("g", null, f.svg), gr = 1.4 + 1.5 * z.B, i, j;
      if (z.B > 0) for (i = 2; i < BREITE; i += 4) for (j = -10; j <= 10; j += 4) {
        var x = i * u, y = y0 - j * u;
        if (y < 6 || y > H - 6) continue;
        if (z.feld === 0) s("path", { "class": "kurve schwach", d: "M" + (x - gr) + " " + (y - gr) + "L" + (x + gr) + " " + (y + gr) + "M" + (x - gr) + " " + (y + gr) + "L" + (x + gr) + " " + (y - gr) }, g);
        else s("circle", { "class": "punkt weg", cx: x, cy: y, r: gr }, g);
      }

      /* Ziel */
      var zp = P([ZX, ZY]);
      s("circle", { "class": "kurve kupfer", cx: zp[0], cy: zp[1], r: Math.max(ZR * u, 8) }, f.svg);
      txt(f.svg, zp[0] + Math.max(ZR * u, 8) + 6, zp[1] + 4, "Ziel", "klein halo");

      /* frühere Bahnen, aktuelle Bahn */
      z.alte.forEach(function (sp) { s("polyline", { "class": "kurve schwach", points: linienzug(sp.map(P)) }, f.svg); });
      z.spur = [];
      var n = Math.max(2, Math.ceil(z.t * z.v * 0.1 / 0.3));
      for (i = 0; i <= n; i++) z.spur.push(b.ort(z.t * i / n).slice(0, 2));
      if (z.t > 0) s("polyline", { "class": "kurve blau", points: linienzug(z.spur.map(P)) }, f.svg);

      /* Kanone */
      s("rect", { "class": "punkt", x: x0 - 26, y: y0 - 6, width: 20, height: 12, rx: 2 }, f.svg);

      /* Teilchen mit Tempo (blau) und Kraft (rot) */
      var o = b.ort(z.t), p = P(o), lv = 18 + 1.4 * z.v, lF = b.sinn === 0 ? 0 : 10 + 1.1 * z.v * z.B;
      pfeil(f.svg, p[0], p[1], p[0] + lv * o[2], p[1] - lv * o[3], "blau");
      if (lF) pfeil(f.svg, p[0], p[1], p[0] - Math.min(lF, 80) * b.sinn * o[3], p[1] - Math.min(lF, 80) * b.sinn * o[2], "kupfer");
      s("circle", { "class": "ball blau", cx: p[0], cy: p[1], r: 9 }, f.svg);
      var zeichen = ["−", "+", ""][z.art];
      if (zeichen) s("path", { "class": "schaltzeichen", d: "M" + (p[0] - 4) + " " + p[1] + "h8" + (z.art === 1 ? "M" + p[0] + " " + (p[1] - 4) + "v8" : "") }, f.svg);

      /* Maßstab */
      s("path", { "class": "achse", d: "M" + (B - 12 - 5 * u) + " " + (H - 12) + "v4h" + (5 * u) + "v-4" }, f.svg);
      txt(f.svg, B - 12 - 2.5 * u, H - 14, "5 cm", "klein halo", "middle");

      werte.R.textContent = b.sinn ? zahl(b.R, 1) + " cm" : "kein Kreis";
      werte.T.textContent = b.sinn ? zahl(b.T, 0) + " Milliardstel s" : "keine";
      var satz;
      if (!b.sinn) satz = z.art === 2 ? "Das Neutron hat keine Ladung. Das Magnetfeld lässt es kalt, es fliegt geradeaus."
        : "Ohne Magnetfeld wirkt keine Kraft, das Teilchen fliegt geradeaus.";
      else if (z.t === 0) satz = "Der blaue Pfeil zeigt, wohin das Teilchen fliegt, der rote, wohin das Magnetfeld es drückt. Drück auf „Abfeuern“.";
      else if (z.fertig && b.art === "runde") satz = "Einmal herum. Das Teilchen ist noch genauso schnell wie am Anfang, nur seine Richtung hat sich geändert.";
      else satz = "Die Kraft (rot) steht immer senkrecht zur Flugrichtung (blau). Deshalb biegt sie die Bahn, macht das Teilchen aber nicht schneller.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("teilchenschleuder", teilchenschleuder);
})(window.Interaktiv);
