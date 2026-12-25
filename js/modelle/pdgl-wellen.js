/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/pdgl-wellen.html
   =========================================================================
   Modelle: dalembert.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/pdgl-wellen.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      abspieler = I.abspieler, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: DALEMBERT  (pdgl/pdgl-wellen)
     Wellengleichung u_tt = c² u_xx mit c = 1, Lösung nach d'Alembert.
     Dreieck g(x) = max(0, 1 − |x|) (Höhe 1, halbe Breite 1).
     Fall 0, gezupft:      u0 = g, u1 = 0
                           u = ½ g(x − t) + ½ g(x + t)
     Fall 1, angeschlagen: u0 = 0, u1 = 1 auf |x| < A (A = 0,5)
                           u = Φ(x + t) − Φ(x − t),  Φ(y) = ½ ∫_0^y u1
                           (Teilwellen: Stufe +Φ(x + t) nach links,
                           −Φ(x − t) nach rechts; Plateau der Höhe A)
     Fall 2, festes Ende:  Wand bei x = W = 2, Saite links davon.
                           Einfallender Puls g(x + 3 − t) läuft nach rechts,
                           Spiegelwelle −g(2W − x + 3 − t) (ungerade
                           Fortsetzung) läuft nach links; Summe ist 0 bei W.
     Fall 3, freies Ende:  wie 2, Spiegelwelle mit + (gerade Fortsetzung),
                           u_x = 0 bei W.
     ======================================================================= */
  function dalembert(fig) {
    var FAELLE = ["gezupft", "angeschlagen", "festes Ende", "freies Ende"];
    var TMAX = 8, A = 0.5, W = 2;
    var z = { fall: 0, t: 1.5 };
    var teil = geruest(fig);

    function g(x) { return Math.max(0, 1 - Math.abs(x)); }
    function phi(y) { return 0.5 * begrenze(y, -A, A); }

    function teile(x, t) {          // [rechtslaufend, linkslaufend]
      if (z.fall === 0) return [0.5 * g(x - t), 0.5 * g(x + t)];
      if (z.fall === 1) return [-phi(x - t), phi(x + t)];
      var sg = z.fall === 2 ? -1 : 1;
      return [g(x + 3 - t), sg * g(2 * W - x + 3 - t)];
    }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Auslenkung einer Saite nach der Formel von d'Alembert, zerlegt in eine nach rechts und eine nach links laufende Teilwelle",
      function (b) { return Math.round(begrenze(b * 0.36, 190, 250)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Fall", "Anfangszustand bzw. Ende der Saite",
      FAELLE, function (i) {
        z.fall = i; ab.stopp();
        z.t = i >= 2 ? 4.8 : 1.5;              // bei den Enden gleich die Reflexion zeigen
        rt.setze(z.t); zeichne();
      });
    var rt = regler(teil.regler, {
      name: "Zeit t (Einheiten: Länge/c)", min: 0, max: TMAX, schritt: 0.02, wert: z.t,
      anzeige: function (v) { return zahl(v, 2); }
    }, function (v) { ab.stopp(); z.t = v; zeichne(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    var ab = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 1.2,
      hole: function () { return z.t >= TMAX - 1e-6 ? 0 : z.t; },
      setze: function (t) { z.t = t; rt.setze(t); zeichne(); },
      ende: function () { return TMAX; }
    });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knoepfe, z.fall);
      f.leeren();
      var gr = s("g", null, f.svg);
      var wand = z.fall >= 2;
      var XMIN = wand ? -5 : -6, XMAX = wand ? 4 : 6;
      var links = 16, rechts = B - 16;
      var X = function (x) { return links + (x - XMIN) / (XMAX - XMIN) * (rechts - links); };
      var LAGE = [[0.82, 0.66], [0.62, 0.62], [0.5, 0.36], [0.84, 0.36]];   // Nulllinie, Maßstab je Fall
      var y0 = H * LAGE[z.fall][0], ska = H * LAGE[z.fall][1];
      var Y = function (u) { return y0 - u * ska; };
      var t = z.t, n = 480, i, x;

      s("line", { "class": "hilfslinie", x1: links, y1: y0, x2: rechts, y2: y0 }, gr);

      var pr = [], pl = [], pu = [], spiegel = [];
      for (i = 0; i <= n; i++) {
        x = XMIN + (XMAX - XMIN) * i / n;
        var tt = teile(x, t);
        if (!wand) {
          pr.push([X(x), Y(tt[0])]); pl.push([X(x), Y(tt[1])]);
          pu.push([X(x), Y(tt[0] + tt[1])]);
        } else if (x <= W) {
          pr.push([X(x), Y(tt[0])]); pl.push([X(x), Y(tt[1])]);
          pu.push([X(x), Y(tt[0] + tt[1])]);
        } else {
          // hinter der Wand: gedachte Teilwellen (gestrichelt)
          spiegel.push([X(x), Y(tt[1])]);
        }
      }
      if (wand) {
        // hinter der Wand läuft die Spiegelwelle heran, der einfallende Puls läuft hinaus
        var ein = [];
        for (i = 0; i <= 120; i++) {
          x = W + (XMAX - W) * i / 120;
          ein.push([X(x), Y(teile(x, t)[0])]);
        }
        s("polyline", { "class": "figur vorher", points: linienzug(ein) }, gr);
        s("polyline", { "class": "figur vorher", points: linienzug(spiegel) }, gr);
        s("line", { "class": "kurve kupfer", x1: X(W), y1: 8, x2: X(W), y2: H - 8 }, gr);
        txt(gr, X(W) + 6, 20, "Spiegelwelle", "klein halo");
      }
      s("polyline", { "class": "kurve schwach", fill: "none", points: linienzug(pr) }, gr);
      s("polyline", { "class": "kurve schwach", fill: "none", points: linienzug(pl) }, gr);
      s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(pu) }, gr);
      if (wand) s("circle", { "class": "punkt kupfer", cx: X(W), cy: Y(teile(W, t)[0] + teile(W, t)[1]).toFixed(1), r: 4 }, gr);

      var satz;
      if (z.fall === 0) {
        // die Dreiecke belegen t − 1 ≤ |x| ≤ t + 1, zu sehen ist |x| ≤ 6
        satz = t === 0 ? "Die beiden halbhohen Dreiecke liegen genau übereinander." :
          t < 1 ? "Die beiden halbhohen Dreiecke liegen noch teilweise übereinander." :
          t < XMAX + 1 ? "Zwei halbhohe Dreiecke laufen mit c auseinander, dazwischen ist die Saite in Ruhe." :
          "Beide Dreiecke haben den gezeigten Ausschnitt verlassen, die Saite ist hier wieder in Ruhe.";
      } else if (z.fall === 1) {
        satz = "Das Mittelstück hat zu Beginn nur Geschwindigkeit. Zwei gegenläufige Stufen (grau) bilden ein Trapez, das sich mit c verbreitert. " + (t < A ?
          "Noch hebt sich die Mitte, bis sie bei t = " + zahl(A, 1) + " die Höhe " + zahl(A, 1) + " erreicht." :
          "Seine Höhe bleibt jetzt " + zahl(A, 1) + ", die Saite bleibt angehoben.");
      } else if (z.fall === 2) {
        satz = "Festes Ende: Hinter der Wand läuft ein umgedrehter Spiegelpuls heran. Am Ende (roter Punkt) heben sich beide auf, und der Puls kommt umgedreht zurück.";
      } else {
        satz = "Freies Ende: Der Spiegelpuls ist aufrecht. Am Ende (roter Punkt) addieren sich beide kurz zur doppelten Höhe, und der Puls kommt aufrecht zurück.";
      }
      teil.status.textContent = "t = " + zahl(t, 2) + ". " + satz;
    }

    zeichne();
  }

  I.modell("dalembert", dalembert);
})(window.Interaktiv);
