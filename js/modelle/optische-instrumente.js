/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/optische-instrumente.html
   =========================================================================
   Modelle: fernrohrbau.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: FERNROHRBAU
     Kepler-Fernrohr aus zwei dünnen Sammellinsen, Mond weit weg:
       Zwischenbild bei f1 hinter dem Objektiv, V = −f1/f2,
       scharf für ein entspanntes Auge bei Abstand d = f1 + f2.
     Unschärfe: Lichtbündel hinter dem Okular mit Brechwert
       D = 1/f2 − 1/(d − f1)  [1/m], Streukreis = Pupille · |D| (Bogenmaß),
       Pupille = min(5 mm, 40 mm/|V|) (Objektiv 40 mm). Das Auge gleicht hier
       nichts aus. Mond am Himmel 0,52°, Bildfeld des Okulars 50°.
     Probe: f1 = 100 cm, f2 = 5 cm → V = −20, d = 105 cm, Mond 10,4° groß.
     Die Strahlen sind quer stark überhöht gezeichnet.
     ======================================================================= */
  function fernrohrbau(fig) {
    var z = { f1: 60, f2: 5, d: 40 }, FELD = 50, MOND = 0.52;
    var mond = new Image(), da = false;
    mond.onload = function () { da = true; zeichne(); };

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Stell den Mond scharf und vergrößere ihn mindestens 25-fach.");
    var flaeche = zeichenflaeche(teil.buehne, null, "Strahlengang durch zwei Linsen", function () { return 150; }, zeichne);
    var bild = I.leinwand(teil.buehne, null, "Blick durch das Fernrohr auf den Mond", function (b) { return Math.min(b * 0.8, 290); }, zeichne);
    var cm = function (v) { return zahl(v, 0) + " cm"; };
    regler(teil.regler, { name: "Brennweite vordere Linse", min: 20, max: 100, schritt: 5, wert: z.f1, anzeige: cm }, function (v) { z.f1 = v; neu(); });
    regler(teil.regler, { name: "Brennweite hintere Linse", min: 2, max: 10, schritt: 1, wert: z.f2, anzeige: cm }, function (v) { z.f2 = v; neu(); });
    regler(teil.regler, { name: "Abstand der Linsen", min: 20, max: 110, schritt: 0.5, wert: z.d, anzeige: function (v) { return zahl(v, 1) + " cm"; } }, function (v) { z.d = v; neu(); });
    var werte = werteLeiste(teil.bedienung, [["V", "Vergrößerung"], ["gr", "Mond so groß wie"], ["sch", "Schärfe"]]);

    function brech() { var a = (z.d - z.f1) / 100; return Math.abs(a) < 0.001 ? 1000 : 1 / (z.f2 / 100) - 1 / a; }
    function unscharf() {                                    // Streukreis-Durchmesser in Grad
      return Math.min(5, 40 / (z.f1 / z.f2)) / 1000 * Math.abs(brech()) * 180 / Math.PI;
    }
    function scharf() { return unscharf() < 0.12; }
    function neu() {
      zeichne();
      var V = z.f1 / z.f2;
      if (scharf() && V >= 25) aufgabe.geschafft("Scharf und " + zahl(V, 0) + "-fach vergrößert. Der Abstand ist genau die Summe der beiden Brennweiten. Dass der Mond auf dem Kopf steht, stört Astronomen nicht. In Ferngläsern drehen Prismen das Bild wieder um.");
      else if (scharf()) aufgabe.hinweis("Scharf, aber nur " + zahl(V, 0) + "-fach. Mit welchen Linsen wird der Mond größer?");
      else if (V >= 25) aufgabe.hinweis("Groß genug. Jetzt fehlt der richtige Abstand.");
      else aufgabe.hinweis("");
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h, g = f.svg;
      if (!B || !bild || !werte) return;
      f.leeren();
      var x0 = 40, m = (B - x0 - 76) / 110, y = 74, X = function (c) { return x0 + c * m; }, hoch = 34;
      s("line", { "class": "hilfslinie", x1: 0, y1: y, x2: B, y2: y }, g);
      /* Strahlen: Höhe an der Okularlinse, dann Brechung */
      [-1, -0.5, 0.5, 1].forEach(function (u) {
        var h1 = u * hoch, st = -h1 / z.f1, h2 = h1 + st * z.d, st2 = st - h2 / z.f2, xe = B - 8, lang = (xe - X(z.d)) / m;
        /* begrenzen, damit nichts aus dem Bild läuft */
        var h3 = h2 + st2 * lang;
        if (Math.abs(h3) > 60) { lang *= (60 * Math.sign(h3) - h2) / (h3 - h2); h3 = h2 + st2 * lang; }
        s("polyline", { "class": "kurve kupfer duenn", points: linienzug([[0, y + h1], [X(0), y + h1], [X(z.d), y + h2], [X(z.d) + lang * m, y + h3]]) }, g);
      });
      linse(X(0), 44); linse(X(z.d), 26);
      function linse(x, r) {
        s("path", { "class": "kurve blau", d: "M" + x + " " + (y - r) + "Q" + (x + 12) + " " + y + " " + x + " " + (y + r) + "Q" + (x - 12) + " " + y + " " + x + " " + (y - r) }, g);
      }
      if (z.f1 < 110) {
        s("circle", { "class": "punkt", cx: X(z.f1), cy: y, r: 4 }, g);
        txt(g, X(z.f1), y + 58, "Zwischenbild", "klein", "middle");
        s("line", { "class": "hilfslinie", x1: X(z.f1), y1: y + 4, x2: X(z.f1), y2: y + 44 }, g);
      }
      txt(g, 4, 16, "vom Mond", "klein kupfer");
      txt(g, B - 4, 16, "ins Auge", "klein kupfer", "end");
      txt(g, X(0), y + 74, "vordere Linse", "klein", B < 560 ? "start" : "middle").setAttribute("x", B < 560 ? 2 : X(0) + 6);

      /* Blick durchs Okular */
      var c = bild.ctx, W = bild.b, Hb = bild.h, R = Hb / 2 - 4, mx = W < 480 ? W / 2 + 34 : W / 2, pg = R / (FELD / 2), V = z.f1 / z.f2;
      c.clearRect(0, 0, W, Hb);
      c.save(); c.beginPath(); c.arc(mx, Hb / 2, R, 0, 7); c.clip();
      c.fillStyle = "#05070d"; c.fillRect(0, 0, W, Hb);
      var gr = MOND * V * pg, un = unscharf() * pg / 2;       // Durchmesser des Mondes, Radius des Streukreises (px)
      if (da) {
        var n = un < 0.4 ? 1 : un > 2.5 * R ? 0 : 48;
        for (var i = 0; i < n; i++) {
          var r = un * Math.sqrt((i + 0.5) / n), w = i * 2.39996;
          if (n > 1) { c.globalAlpha = 1 / (i + 1); c.fillStyle = "#05070d"; c.fillRect(0, 0, W, Hb); }
          c.save(); c.translate(mx + r * Math.cos(w), Hb / 2 + r * Math.sin(w)); c.rotate(Math.PI);
          c.beginPath(); c.arc(0, 0, gr / 2, 0, 7); c.clip();
          c.drawImage(mond, -gr / 2, -gr / 2, gr, gr); c.restore();
        }
        c.globalAlpha = 1;
      }
      c.restore();
      var text = I.farbe("text");
      c.strokeStyle = I.rgba(text, 0.5); c.lineWidth = 2; c.beginPath(); c.arc(mx, Hb / 2, R, 0, 7); c.stroke();
      /* Vergleich ohne Fernrohr, im selben Maßstab */
      var vx = W < 480 ? 26 : mx - R - 60, vd = Math.max(MOND * pg, 2.5);
      c.fillStyle = "#05070d"; c.beginPath(); c.arc(vx, 40, 22, 0, 7); c.fill();
      c.fillStyle = "#e9e6da"; c.beginPath(); c.arc(vx, 40, vd / 2, 0, 7); c.fill();
      c.fillStyle = I.rgba(text, 0.9); c.font = "13px Inter, sans-serif"; c.textAlign = "center";
      c.fillText("ohne", vx, 80); c.fillText(W < 480 ? "Rohr" : "Fernrohr", vx, 96);

      werte.V.textContent = zahl(V, 0) + "-fach, auf dem Kopf";
      werte.gr.textContent = zahl(MOND * V, 1) + "° am Himmel";
      werte.sch.textContent = scharf() ? "scharf" : unscharf() < 1.5 ? "fast scharf" : "verschwommen";
      var satz = scharf() ? "Das Licht verlässt die hintere Linse parallel. Dein Auge sieht den Mond scharf und ganz entspannt."
        : z.d < z.f1 ? "Die hintere Linse steht noch vor dem Zwischenbild. Zieh die Linsen weiter auseinander."
        : z.d < z.f1 + z.f2 ? "Das Licht läuft hinter der zweiten Linse noch auseinander. Etwas mehr Abstand."
        : "Das Licht läuft hinter der zweiten Linse zusammen. Etwas weniger Abstand.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* ROOT = Weg zur Hauptebene; das Modell steht auch auf „Zum Spielen“, eine Ebene höher */
    mond.src = (window.Seite ? Seite.ROOT : "../../") + "bilder/sonnensystem/mond.jpg";
    zeichne();
    if ("MutationObserver" in window) new MutationObserver(function () { setTimeout(zeichne, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  I.modell("fernrohrbau", fernrohrbau);
})(window.Interaktiv);
