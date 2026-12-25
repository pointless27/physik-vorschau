/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/eigenwerte.html
   =========================================================================
   Modelle: eigenrichtung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/eigenwerte.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      linienzug = I.linienzug, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: EIGENRICHTUNG  (lineare-algebra/eigenwerte)
     Ein Einheitsvektor x (blau) mit Winkel φ und sein Bild Ax (rot).
     Dünn eingezeichnet: das Bild des Einheitskreises (eine Ellipse bzw.
     bei der Drehung wieder ein Kreis). Liegen x und Ax auf einer Geraden
     (x × Ax = 0, Regler in ganzen Grad), ist x ein Eigenvektor; dann wird die Gerade
     gestrichelt gezeigt und λ = x · Ax angezeigt.
     Fünf Matrizen, Eigenrichtungen auf ganzen Gradzahlen:
       symmetrisch  (1,25 0,75; 0,75 1,25)  λ = 2 bei 45°, λ = 0,5 bei 135°
       schief       (1,5 1; 0 0,5)          λ = 1,5 bei 0°, λ = 0,5 bei 135°
       umklappen    (0,5 1,5; 1,5 0,5)      λ = 2 bei 45°, λ = −1 bei 135°
       Scherung     (1 0,8; 0 1)            λ = 1 nur bei 0°
       Drehung      Drehung um 60°          keine reelle Eigenrichtung
     ======================================================================= */
  var C60 = Math.cos(Math.PI / 3), S60 = Math.sin(Math.PI / 3);
  var MATRIZEN = [
    { name: "Symmetrisch", m: [[1.25, 0.75], [0.75, 1.25]], text: "(1,25 0,75 | 0,75 1,25)" },
    { name: "Schief", m: [[1.5, 1], [0, 0.5]], text: "(1,5 1 | 0 0,5)" },
    { name: "Umklappen", m: [[0.5, 1.5], [1.5, 0.5]], text: "(0,5 1,5 | 1,5 0,5)" },
    { name: "Scherung", m: [[1, 0.8], [0, 1]], text: "(1 0,8 | 0 1)" },
    { name: "Drehung", m: [[C60, -S60], [S60, C60]], text: "Drehung um 60°" }
  ];
  var GRENZE = 2.35;

  function eigenrichtung(fig) {
    var z = { nr: 0, phi: 20 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Koordinatenebene mit einem Einheitsvektor x (blau), seinem Bild A x (rot) und dem Bild des Einheitskreises",
      function (b) { return Math.min(b, 360); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Matrix", "Matrix A wählen",
      MATRIZEN.map(function (m) { return m.name; }),
      function (i) { z.nr = i; zeichnen(); });
    regler(teil.bedienung, { name: "Richtung von x", min: 0, max: 180, schritt: 1, wert: z.phi,
      anzeige: function (w) { return "φ = " + zahl(w, 0) + "°"; } },
      function (w) { z.phi = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung,
      [["matrix", "A"], ["bild", "A x"], ["winkel", "Winkel zwischen x und A x"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      markiere(knoepfe, z.nr);
      var S = Math.min(B, H) / (2 * GRENZE);
      var ox = B / 2, oy = H / 2;
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }
      function P(p) { return [X(p[0]), Y(p[1])]; }
      var M = MATRIZEN[z.nr].m;
      function bild(v) { return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]]; }

      var k;
      for (k = -2; k <= 2; k++) {
        s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, Fl.svg);
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      }
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);

      /* Einheitskreis und sein Bild */
      var kreis = [], ellipse = [], t;
      for (k = 0; k <= 120; k++) {
        t = 2 * Math.PI * k / 120;
        kreis.push(P([Math.cos(t), Math.sin(t)]));
        ellipse.push(P(bild([Math.cos(t), Math.sin(t)])));
      }
      s("polyline", { "class": "hilfslinie", fill: "none", points: linienzug(kreis) }, Fl.svg);
      s("polyline", { "class": "kurve kupfer duenn", fill: "none", points: linienzug(ellipse) }, Fl.svg);

      var phi = z.phi * Math.PI / 180;
      var x = [Math.cos(phi), Math.sin(phi)];
      var ax = bild(x);
      var kreuz = x[0] * ax[1] - x[1] * ax[0];
      var punkt = x[0] * ax[0] + x[1] * ax[1];
      var laenge = Math.sqrt(ax[0] * ax[0] + ax[1] * ax[1]);
      var eigen = Math.abs(kreuz) < 1e-6;  /* Eigenrichtungen liegen auf ganzen Gradzahlen */
      var winkel = Math.atan2(kreuz, punkt) * 180 / Math.PI;

      /* Gerade durch x, gestrichelt, wenn x ein Eigenvektor ist */
      if (eigen) {
        s("line", { "class": "hilfslinie blau", x1: X(-GRENZE * 0.98 * x[0]), y1: Y(-GRENZE * 0.98 * x[1]),
          x2: X(GRENZE * 0.98 * x[0]), y2: Y(GRENZE * 0.98 * x[1]) }, Fl.svg);
      }
      if (laenge > 1e-6) pfeil(Fl.svg, X(0), Y(0), X(ax[0]), Y(ax[1]), "kupfer");
      pfeil(Fl.svg, X(0), Y(0), X(x[0]), Y(x[1]), "blau");
      /* liegen beide Spitzen fast aufeinander, Schilder nach oben und unten versetzen */
      var nah = Math.sqrt(Math.pow(ax[0] - x[0], 2) + Math.pow(ax[1] - x[1], 2)) * S < 16;
      function schild(v, text, klasse, dy) {
        var l = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1;
        var px = X(v[0]) + 13 * v[0] / l, py = Y(v[1]) - 13 * v[1] / l + 4 + (nah ? dy : 0);
        txt(Fl.svg, px, py, text, klasse + " halo", "middle");
      }
      schild(x, "x", "blau", 13);
      if (laenge > 0.15) schild(ax, "Ax", "kupfer", -10);
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, Fl.svg);

      werte.matrix.textContent = MATRIZEN[z.nr].text;
      werte.bild.textContent = "(" + zahl(ax[0], 2) + "; " + zahl(ax[1], 2) + ")";
      werte.winkel.textContent = !eigen && Math.abs(winkel) < 1 ? "unter 1°" : zahl(Math.abs(winkel), 0) + "°";

      var st;
      if (eigen) {
        var lam = punkt;
        st = "Treffer: A x liegt auf derselben Geraden wie x, also ist x ein Eigenvektor mit λ = " + zahl(lam, 2) + ". " +
          (lam < 0 ? "Das negative Vorzeichen heißt: Die Matrix klappt diese Richtung um" +
              (Math.abs(lam + 1) < 1e-6 ? ", ohne die Länge zu ändern." : " und ändert die Länge um den Faktor " + zahl(-lam, 2) + ".") :
            (Math.abs(lam - 1) < 1e-6 ? "Diese Richtung bleibt ganz unverändert." :
            (lam < 1 ? "In dieser Richtung staucht die Matrix nur." : "In dieser Richtung streckt die Matrix nur, ohne zu drehen.")));
      } else if (z.nr === 4) {
        st = "Die Drehung dreht jeden Vektor um 60°, egal wohin x zeigt. Es gibt keine reelle Eigenrichtung; die Eigenwerte sind komplex.";
      } else if (z.nr === 3) {
        st = "Bei der Scherung gibt es nur eine einzige Eigenrichtung. Suche sie: Dort bleibt x ganz unverändert (λ = 1).";
      } else {
        st = "A x zeigt in eine andere Richtung als x. Drehe x weiter, bis beide Pfeile auf einer Geraden liegen.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("eigenrichtung", eigenrichtung);
})(window.Interaktiv);
