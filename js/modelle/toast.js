/* =========================================================================
   TOAST VOM TISCH (themen/alltag/toast.html)
   =========================================================================
   Seitenansicht: Ein Toast kippt über die Tischkante, fällt und dreht sich.
   Einstellbar ist nur die Tischhöhe, denn sie entscheidet (Aussage der Seite).
   PHYSIK (dieselben Zahlen wie im Rechenkasten der Seite, Scheibe 10 cm lang,
   Schwerpunkt 1 mm über der Kante, mittlere Reibung):
     - Beim Ablösen ist der Toast um A0 = 54° gekippt, dreht sich mit
       OMEGA = 424°/s und fällt schon mit U = 0,39 m/s.
     - Danach ändert nichts mehr die Drehung: Winkel = A0 + OMEGA · t.
     - Fallstrecke des Schwerpunkts bis zur ersten Bodenberührung: s = h − 4 cm
       (er startet etwa auf Kantenhöhe und ist bei der Landung knapp über dem
       Boden). Aus s = U t + g t²/2 folgt die Fallzeit t.
     - Zwischen 90° und 270° trifft die Butterseite zuerst auf.
   Nachgerechnet (Python): 45 cm → 161°, 75 cm → 199°, 1 m → 226°,
   1,2 m → 244°, 2,9 m → 361°; Butter wieder oben ab 1,51 m. Passt zu den
   Werten im Text (160°, 200°, 225°, 240°, volle Drehung bei 2,9 m).
   Das Kippen an der Kante (erste Viertelsekunde) ist nur gezeichnet, nicht
   gerechnet: Der Winkel wächst dort gleichmäßig beschleunigt bis 54°.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, regler = I.regler, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, zeichenflaeche = I.zeichenflaeche, maennchen = I.maennchen,
      abspieler = I.abspieler, G = 9.81;

  var A0 = 54, OMEGA = 424, U = 0.39;     // Grad, Grad/s, m/s beim Ablösen
  var T_KIPP = 0.25;                      // Dauer des Kippens an der Kante (s)
  var TISCHE = [["Couchtisch", 0.45], ["Esstisch", 0.75], ["Theke", 1.0], ["Riesentisch", 2.9]];

  /* Fallzeit vom Ablösen bis zum Boden: positive Lösung von g t²/2 + U t − s = 0 */
  function fallzeit(h) {
    var weg = Math.max(0.02, h - 0.04);
    return (-U + Math.sqrt(U * U + 2 * G * weg)) / G;
  }
  function drehung(h) { return A0 + OMEGA * fallzeit(h); }
  /* true = Butter unten */
  function butterUnten(grad) { var w = grad % 360; return w > 90 && w < 270; }

  function toastFall(fig) {
    var z = { h: 0.75, t: 0 };            // Tischhöhe in m, Zeit seit dem Kippen in s
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Tisch:", "Einen Tisch wählen",
      TISCHE.map(function (x) { return x[0]; }), function (i) { setzeHoehe(TISCHE[i][1]); });

    var flaeche = zeichenflaeche(teil.buehne, "tf-buehne",
      "Seitenansicht: ein Toast fällt von einem Tisch und dreht sich dabei",
      function (b) { return b < 560 ? Math.round(b * 0.95) : Math.min(430, Math.round(b * 0.55)); },
      function () { zeichne(); });

    var hoehe = regler(teil.regler, { name: "Tischhöhe", min: 0.3, max: 3.2, schritt: 0.05, wert: z.h,
      anzeige: function (w) { return zahl(w, 2) + " m"; } }, function (w) { setzeHoehe(w, true); });

    var los = knopf(teil.knoepfe, "▶ Fallen lassen", "haupt", function () {});
    var spieler = abspieler({ knopf: los, text: "▶ Fallen lassen", faktor: 0.5, vonVorn: true,
      hole: function () { return z.t; }, ende: function () { return T_KIPP + fallzeit(z.h); },
      setze: function (t) { z.t = t; zeichne(); anzeigen(); } });

    var werte = werteLeiste(teil.bedienung, [["t", "Fallzeit"], ["w", "Drehung bis zum Boden"], ["e", "Unten liegt"]]);

    function setzeHoehe(h, vomRegler) {
      spieler.stopp();
      z.h = h; z.t = 0;
      if (!vomRegler) hoehe.setze(h);
      var treffer = -1;
      TISCHE.forEach(function (x, i) { if (Math.abs(x[1] - h) < 0.001) treffer = i; });
      markiere(wahl, treffer);
      zeichne(); anzeigen();
    }

    /* Lage des Toasts zur Zeit t: Winkel (Grad) und Schwerpunkt (m; x nach
       rechts ab Tischkante, y nach unten ab Tischplatte) */
    function lage(t) {
      if (t <= T_KIPP) {
        var a = A0 * (t / T_KIPP) * (t / T_KIPP), r = 0.02 * (t / T_KIPP);   // rutscht dabei 2 cm hinaus
        var w = a * Math.PI / 180;
        return { grad: a, x: r * Math.cos(w), y: r * Math.sin(w) };
      }
      var f = t - T_KIPP, w0 = A0 * Math.PI / 180;
      return { grad: A0 + OMEGA * f, x: 0.02 * Math.cos(w0) + 0.12 * f, y: 0.02 * Math.sin(w0) + U * f + G * f * f / 2 };
    }

    function zeichne() {
      flaeche.leeren();
      var svg = flaeche.svg, b = flaeche.b, hoch = flaeche.h;
      var boden = hoch - 26, m = (boden - 22) / 3.4;      // Pixel pro Meter (Bühne zeigt 3,4 m)
      var kante = Math.max(120, b * 0.42);                // x der Tischkante
      var platte = boden - z.h * m;
      /* Boden, Tisch, Mensch zum Vergleich */
      s("line", { "class": "achse", x1: 8, y1: boden, x2: b - 8, y2: boden }, svg);
      s("path", { "class": "tf-tisch", d: "M" + (kante - 96) + " " + platte + "H" + kante +
        "M" + (kante - 84) + " " + platte + "V" + boden + "M" + (kante - 12) + " " + platte + "V" + boden }, svg);
      maennchen(svg, kante - 150 > 30 ? kante - 150 : 30, boden, 1.75 * m, 1, 0.45);
      txt(svg, (kante - 150 > 30 ? kante - 150 : 30), boden + 17, "1,75 m", "klein", "middle");
      txt(svg, kante - 48, boden + 17, zahl(z.h, 2) + " m", "klein", "middle");

      /* Toast, 2,5-fach vergrößert gezeichnet, Butterseite rot */
      var gross = 2.5, lang = 0.10 * m * gross, dick = 0.015 * m * gross;
      function toast(t, blass) {
        var p = lage(t);
        var g = s("g", { transform: "translate(" + (kante + p.x * m).toFixed(1) + " " +
          (platte - dick / 2 + p.y * m).toFixed(1) + ") rotate(" + p.grad.toFixed(1) + ")" }, svg);
        s("rect", { "class": blass ? "tf-toast blass" : "tf-toast", x: -lang / 2, y: -dick / 2, width: lang, height: dick, rx: 1.5 }, g);
        s("line", { "class": blass ? "tf-butter blass" : "tf-butter", x1: -lang / 2 + 1, y1: -dick / 2, x2: lang / 2 - 1, y2: -dick / 2 }, g);
      }
      /* Spur: blasse Bilder alle 0,06 s bis zur aktuellen Zeit */
      for (var ts = T_KIPP; ts < z.t - 0.03; ts += 0.06) toast(ts, true);
      toast(z.t, false);

      var ende = T_KIPP + fallzeit(z.h);
      if (z.t >= ende - 1e-6) {
        var unten = butterUnten(drehung(z.h));
        txt(svg, Math.min(b - 12, kante + 150), platte + (z.h * m) / 2 + 4,
          unten ? "Butter unten" : "Butter oben", unten ? "kupfer" : "blau", "end");
      }
      txt(svg, b - 10, 16, "Toast 2,5-fach vergrößert", "klein", "end");
    }

    function anzeigen() {
      var tf = fallzeit(z.h), grad = drehung(z.h), unten = butterUnten(grad);
      werte.t.textContent = zahl(tf, 2) + " s";
      werte.w.textContent = zahl(grad, 0) + "°";
      werte.e.textContent = unten ? "die Butterseite" : "die trockene Seite";
      var fertig = z.t >= T_KIPP + tf - 1e-6;
      var satz = !fertig && z.t === 0 ? "Stell die Tischhöhe ein und lass den Toast fallen."
        : !fertig ? "Seit dem Ablösen ändert nichts mehr seine Drehung."
        : unten ? "Gelandet nach " + zahl(grad, 0) + "° Drehung: Die Butter liegt unten. Für die volle Drehung fehlt Fallhöhe."
        : grad < 360 ? "Gelandet nach " + zahl(grad, 0) + "° Drehung: Er hat fast eine ganze Runde geschafft, die Butter bleibt oben."
        : "Gelandet nach " + zahl(grad, 0) + "° Drehung, einer vollen Runde: Die Butter liegt wieder oben.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    setzeHoehe(0.75);
  }

  I.modell("toastFall", toastFall);
})(window.Interaktiv);
