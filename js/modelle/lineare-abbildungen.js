/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/lineare-abbildungen.html
   =========================================================================
   Modelle: abbildung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/lineare-abbildungen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      linienzug = I.linienzug, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: ABBILDUNG  (lineare-algebra/lineare-abbildungen)
     Eine lineare Abbildung der Ebene, gegeben durch ihre 2×2-Matrix
     A = (a b; c d). Ihre Spalten sind die Bilder der Basisvektoren:
       f(e₁) = (a; c) blau,  f(e₂) = (b; d) rot.
     Gezeichnet: das Gitter und ein Buchstabe „F“ vorher (blass) und
     nachher (kräftig). Der Buchstabe zeigt, ob die Abbildung die
     Orientierung umdreht (Spiegelung). Bei Rang 1 (Projektion) wird der
     Kern als rot gestrichelte Gerade eingezeichnet.
     Fünf feste Fälle zur Auswahl, keine Regler: So bleibt jeder Fall
     ein typischer Vertreter.
     ======================================================================= */
  var C30 = Math.cos(Math.PI / 6), S30 = Math.sin(Math.PI / 6);
  var FAELLE = [
    { name: "Drehung", A: [[C30, -S30], [S30, C30]],
      text: "Drehung um 30°: Die Bilder von e₁ und e₂ sind die beiden Spalten der Matrix. Längen und Winkel bleiben erhalten, nichts geht verloren (Kern nur der Nullvektor, Rang 2)." },
    { name: "Spiegelung", A: [[0, 1], [1, 0]],
      text: "Spiegelung an der Diagonale: e₁ und e₂ tauschen die Plätze, deshalb sind auch die Spalten vertauscht. Das F ist seitenverkehrt, die Abbildung dreht die Orientierung um." },
    { name: "Scherung", A: [[1, 1], [0, 1]],
      text: "Scherung: e₁ bleibt, e₂ kippt nach rechts. Quadrate werden zu Parallelogrammen mit derselben Fläche; Geraden bleiben Geraden und Parallelen bleiben parallel." },
    { name: "Streckung", A: [[1.5, 0], [0, 0.6]],
      text: "Streckung: in x-Richtung um 1,5, in y-Richtung um 0,6. Eine Diagonalmatrix streckt nur entlang der Achsen; die Basisvektoren behalten ihre Richtung." },
    { name: "Projektion", A: [[1, 0.5], [0, 0]],
      text: "Schatten auf die x-Achse: Alles, was auf der rot gestrichelten Geraden liegt, fällt auf den Nullpunkt (der Kern). Die ganze Ebene landet auf einer Geraden, Rang 1. Dimension von Kern und Bild zusammen: 1 + 1 = 2." }
  ];

  /* Buchstabe F als Linienzug (Einheiten des Gitters) */
  var FORM = [[0.3, 0.2], [0.3, 1.8], [1.3, 1.8], [1.3, 1.5], [0.65, 1.5],
              [0.65, 1.15], [1.1, 1.15], [1.1, 0.85], [0.65, 0.85], [0.65, 0.2], [0.3, 0.2]];

  function abbildung(fig) {
    var z = { fall: 0 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Gitter der Ebene mit einem Buchstaben F, blass vor und kräftig nach der linearen Abbildung; die Bilder der Basisvektoren e1 (blau) und e2 (rot) sind als Pfeile eingezeichnet",
      function (b) { return Math.min(b * 0.6, 330); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Abbildung", "Lineare Abbildung wählen",
      FAELLE.map(function (f) { return f.name; }),
      function (i) { z.fall = i; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["matrix", "Matrix (Spalten)"], ["rang", "Rang"], ["kern", "Kern"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      markiere(knoepfe, z.fall);
      var A = FAELLE[z.fall].A;
      var S = Math.min(B / 6.2, H / 3.6);
      var ox = Math.round(B / 2 - 0.4 * S), oy = Math.round(H - 1.0 * S);
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }
      function f(p) { return [A[0][0] * p[0] + A[0][1] * p[1], A[1][0] * p[0] + A[1][1] * p[1]]; }
      function P(p) { return [X(p[0]), Y(p[1])]; }

      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var clip = s("clipPath", { id: "abb-clip-" + nr }, defs);
      s("rect", { x: 2, y: 2, width: B - 4, height: H - 4 }, clip);
      var g = s("g", { "clip-path": "url(#abb-clip-" + nr + ")" }, Fl.svg);

      /* Achsen */
      s("line", { "class": "hilfslinie", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, g);
      s("line", { "class": "hilfslinie", x1: X(0), y1: 0, x2: X(0), y2: H }, g);

      /* Bildgitter: Bilder der Geraden x = k und y = k */
      var k;
      for (k = -8; k <= 8; k++) {
        var p1 = f([k, -8]), p2 = f([k, 8]), q1 = f([-8, k]), q2 = f([8, k]);
        s("line", { "class": "gitter bild", x1: X(p1[0]), y1: Y(p1[1]), x2: X(p2[0]), y2: Y(p2[1]) }, g);
        s("line", { "class": "gitter bild", x1: X(q1[0]), y1: Y(q1[1]), x2: X(q2[0]), y2: Y(q2[1]) }, g);
      }

      /* Kern bei Rang 1 */
      var det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
      var rang = Math.abs(det) > 1e-9 ? 2 : 1;
      if (rang === 1) {
        /* Kern: Vektor (−b, a) aus der ersten Zeile (a b) */
        var kx = -A[0][1], ky = A[0][0], kl = Math.sqrt(kx * kx + ky * ky);
        kx /= kl; ky /= kl;
        s("line", { "class": "hilfslinie kupfer", x1: X(-8 * kx), y1: Y(-8 * ky), x2: X(8 * kx), y2: Y(8 * ky) }, g);
        txt(g, X(1.55 * kx) - 8, Y(1.55 * ky), "Kern", "kupfer klein halo", "end");
      }

      /* Urbild-F blass, Bild-F kräftig */
      s("polyline", { "class": "kurve schwach", points: linienzug(FORM.map(P)) }, g);
      s("polygon", { "class": "flaeche", points: linienzug(FORM.map(function (p) { return P(f(p)); })) }, g);
      s("polyline", { "class": "kurve", points: linienzug(FORM.map(function (p) { return P(f(p)); })) }, g);

      /* Basisvektoren vorher (dünn) und ihre Bilder */
      s("line", { "class": "kurve blau duenn schwach", x1: X(0), y1: Y(0), x2: X(1), y2: Y(0) }, g);
      s("line", { "class": "kurve kupfer duenn schwach", x1: X(0), y1: Y(0), x2: X(0), y2: Y(1) }, g);
      var b1 = f([1, 0]), b2 = f([0, 1]);
      pfeil(g, X(0), Y(0), X(b1[0]), Y(b1[1]), "blau");
      if (Math.abs(b2[0]) + Math.abs(b2[1]) > 1e-9) pfeil(g, X(0), Y(0), X(b2[0]), Y(b2[1]), "kupfer");
      txt(g, X(b1[0]) + 6, Y(b1[1]) + 16, "f(e₁)", "blau halo", "start");
      txt(g, X(b2[0]) + 6, Y(b2[1]) - 8, "f(e₂)", "kupfer halo", "start");
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, g);

      function eintrag(w) { return zahl(Math.abs(w) < 1e-9 ? 0 : w, 2).replace(/,00$/, ""); }
      werte.matrix.textContent = "(" + eintrag(A[0][0]) + "; " + eintrag(A[1][0]) + ") | (" +
        eintrag(A[0][1]) + "; " + eintrag(A[1][1]) + ")";
      werte.rang.textContent = String(rang);
      werte.kern.textContent = rang === 2 ? "nur 0" : "Gerade";
      teil.status.textContent = FAELLE[z.fall].text;
    }
    zeichnen();
  }

  I.modell("abbildung", abbildung);
})(window.Interaktiv);
