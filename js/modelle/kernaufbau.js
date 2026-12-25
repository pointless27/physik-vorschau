/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/kernaufbau.html
   =========================================================================
   Modelle: rutherford.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/kernaufbau.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: RUTHERFORD  (kernphysik/kernaufbau)
     Alphateilchen (z = 2) als paralleler Strahl auf einen Kern, gerechnet
     im Schwerpunktsystem (Kern fest im Bild, E_cm = E·A/(A + 4,0026)).
       d   = 2 Z · 1,44 MeV fm / E_cm        (kleinster Abstand, b = 0)
       a0  = d/2
       Bahn: 1/r = sin φ / b − (a0/b²)(1 + cos φ),  φ von π bis 2 arctan(a0/b)
       r_min = a0 (1 + 1/sin(θ/2)),  tan(θ/2) = a0/b
     Berührabstand nach Eisberg/Porter: D = 1,5 fm · A^(1/3) + 2 fm,
     Kernradius im Bild R = 1,2 fm · A^(1/3).
     Bahnen mit r_min < D werden rot: bis zur Berührung durchgezogen, danach
     gestrichelt (so liefe die reine Coulomb-Bahn weiter).
     ======================================================================= */
  function rutherford(fig) {
    var KERNE = [
      { name: "Gold", Z: 79, A: 197 },
      { name: "Silber", Z: 47, A: 108 },
      { name: "Aluminium", Z: 13, A: 27 }
    ];
    var E2 = 1.44;                     // e²/(4π ε0) in MeV fm
    var z = { k: 0, E: 7.7 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Bahnen von Alphateilchen, die an einem Atomkern vorbeifliegen und von ihm abgelenkt werden",
      function (b) { return Math.round(begrenze(b * 0.62, 250, 400)); }, zeichne);

    var knK = auswahl(teil.bedienung, "Kern", "Zielkern wählen",
      KERNE.map(function (k) { return k.name; }), function (i) { z.k = i; zeichne(); });
    regler(teil.regler, {
      name: "Energie der Alphateilchen", min: 2, max: 40, schritt: 0.1, wert: z.E,
      anzeige: function (w) { return zahl(w, 1) + " MeV"; }
    }, function (w) { z.E = w; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["d", "Kleinster Abstand (frontal)"], ["D", "Reichweite der Kernkraft"], ["g", "Abweichung von Rutherford ab"]
    ]);

    function groessen() {
      var k = KERNE[z.k];
      var Ecm = z.E * k.A / (k.A + 4.0026);
      var d = 2 * k.Z * E2 / Ecm;
      return {
        k: k, d: d, a0: d / 2,
        R: 1.2 * Math.pow(k.A, 1 / 3),
        D: 1.5 * Math.pow(k.A, 1 / 3) + 2,
        /* fester Maßstab je Kern: Bildbreite = 6,5 · d bei 5 MeV */
        breite: 6.5 * 2 * k.Z * E2 / 5
      };
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knK, z.k);
      f.leeren();
      var g = s("g", null, f.svg);
      var w = groessen();
      var m = B / w.breite;                       // Pixel pro fm
      var x0 = B * 0.6, y0 = H / 2;
      function P(x, y) { return (x0 + x * m).toFixed(1) + "," + (y0 - y * m).toFixed(1); }

      /* Reichweite der Kernkraft und Kern */
      s("circle", { "class": "hilfslinie kupfer", cx: x0, cy: y0, r: w.D * m }, g);
      s("circle", { "class": "ball", cx: x0, cy: y0, r: Math.max(2.5, w.R * m) }, g);

      /* Strahl: Stoßparameter symmetrisch, ohne b = 0 */
      var bmax = (H / 2 - 6) / m, anz = 9, db = bmax / anz;
      var phiMax = Math.PI;
      var rGrenze = 2 * Math.sqrt(B * B + H * H) / m;
      var beruehrt = 0;
      for (var k = 0; k < anz; k++) {
        var b = (k + 0.5) * db;
        var phiAus = 2 * Math.atan(w.a0 / b);
        var theta = phiAus;
        var rmin = w.a0 * (1 + 1 / Math.sin(theta / 2));
        var trifft = rmin < w.D;
        if (trifft) beruehrt++;
        [1, -1].forEach(function (vz) {
          var vorher = [], nachher = [], kontakt = null, n = 260;
          for (var i = 1; i < n; i++) {
            /* dichter am Umkehrpunkt abtasten */
            var t = i / n;
            var phi = phiMax - (phiMax - phiAus) * t;
            var u = Math.sin(phi) / b - (w.a0 / (b * b)) * (1 + Math.cos(phi));
            if (u <= 0) continue;
            var r = 1 / u;
            if (r > rGrenze) continue;
            var x = r * Math.cos(phi), y = vz * r * Math.sin(phi);
            if (trifft && !kontakt && r < w.D) kontakt = [x, y];
            (kontakt ? nachher : vorher).push(P(x, y));
          }
          /* Einlauf von links bis zum ersten Bahnpunkt */
          vorher.unshift(P(-x0 / m - 5, vz * b));
          s("polyline", { "class": trifft ? "kurve kupfer duenn" : "kurve blau duenn", points: vorher.join(" "), fill: "none" }, g);
          if (trifft && nachher.length > 1) {
            nachher.unshift(vorher[vorher.length - 1]);
            s("polyline", { "class": "hilfslinie kupfer", points: nachher.join(" "), fill: "none" }, g);
          }
          if (kontakt) {
            var pk = P(kontakt[0], kontakt[1]).split(",");
            s("circle", { "class": "punkt kupfer", cx: pk[0], cy: pk[1], r: 2.5 }, g);
          }
        });
      }

      /* Maßstab unten links */
      var schritte = [1, 2, 5, 10, 20, 50, 100];
      var lfm = schritte[0];
      for (var j = 0; j < schritte.length; j++) if (schritte[j] * m <= B * 0.22) lfm = schritte[j];
      var yS = H - 12;
      s("line", { "class": "achse", x1: 12, y1: yS, x2: 12 + lfm * m, y2: yS }, g);
      s("line", { "class": "achse", x1: 12, y1: yS - 4, x2: 12, y2: yS + 4 }, g);
      s("line", { "class": "achse", x1: 12 + lfm * m, y1: yS - 4, x2: 12 + lfm * m, y2: yS + 4 }, g);
      txt(g, 12 + lfm * m + 6, yS + 4, lfm + " fm", "klein halo", "start");
      txt(g, 12, 16, "Alphateilchen", "klein blau halo", "start");
      txt(g, x0, y0 + Math.max(w.D * m, 8) + 14, w.k.name + "kern", "klein halo", "middle");

      /* Kennzahlen */
      werte.d.textContent = zahl(w.d, 1) + " fm";
      werte.D.textContent = zahl(w.D, 1) + " fm";
      var satz;
      if (w.d >= w.D) {
        werte.g.textContent = "nie";
        satz = "Selbst beim Frontalstoß kehrt das Alphateilchen " + zahl(w.d, 1) + " fm vor dem Kernmittelpunkt um, weiter weg als die " +
          "Kernkraft reicht. Alle Winkel folgen der Rutherford-Formel; man sieht nur eine Punktladung.";
      } else {
        var thg = 2 * Math.asin(w.d / (2 * w.D - w.d)) * 180 / Math.PI;
        werte.g.textContent = zahl(thg, 0) + "°";
        satz = (beruehrt ? "Teilchen mit kleinem Stoßparameter erreichen die Kernkraft (rot). Wer" :
          "Nur Teilchen, die noch genauer auf die Mitte zielen als die gezeichneten Bahnen, erreichen die Kernkraft. Wer") + " stärker als " + zahl(thg, 0) +
          "° abgelenkt würde, wird verschluckt oder anders gestreut. Aus der Energie, bei der das beginnt, folgt die Größe des Kerns.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("rutherford", rutherford);
})(window.Interaktiv);
