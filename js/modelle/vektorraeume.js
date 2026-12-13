/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/vektorraeume.html
   =========================================================================
   Modelle: koordinaten.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/vektorraeume.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest;

  /* =======================================================================
     MODELL: KOORDINATEN  (lineare-algebra/vektorraeume)
     Ein fester Vektor v = (2; 1,4) der Ebene wird in einer Basis
     (b₁, b₂) dargestellt: v = λ₁ b₁ + λ₂ b₂.
       b₁ = (1; 0) fest,  b₂ = L (cos θ; sin θ), Regler θ (0°–180°) und L.
     Lösung des 2×2-Systems:
       λ₂ = v_y / (L sin θ),  λ₁ = v_x − λ₂ L cos θ.
     Für sin θ = 0 sind b₁, b₂ linear abhängig, v ist nicht darstellbar.
     Gezeichnet: schiefes Koordinatengitter der ganzzahligen
     Kombinationen (grau), λ₁ b₁ (blau) ab dem Ursprung, daran λ₂ b₂ (rot),
     v schwarz. Große Koeffizienten werden am Bühnenrand abgeschnitten
     (clipPath).
     ======================================================================= */
  var V = [2, 1.4];

  function koordinaten(fig) {
    var z = { theta: 60, L: 1 };
    var teil = geruest(fig);
    var nr = I.neueNr();
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Ebene mit einem schwarzen Pfeil v und zwei Basisvektoren b1 und b2; der Weg zur Spitze von v führt erst ein Vielfaches von b1 entlang (blau), dann ein Vielfaches von b2 (rot); im Hintergrund das schiefe Koordinatengitter der Basis",
      function (b) { return Math.min(b * 0.62, 340); }, zeichnen);
    regler(teil.regler, { name: "Winkel von b₂ gegen b₁", min: 0, max: 180, schritt: 5, wert: z.theta,
      anzeige: function (w) { return zahl(w, 0) + "°"; } }, function (w) { z.theta = w; zeichnen(); });
    regler(teil.regler, { name: "Länge von b₂", min: 0.5, max: 2, schritt: 0.1, wert: z.L,
      anzeige: function (w) { return zahl(w, 1); } }, function (w) { z.L = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["l1", "Koordinate λ₁"], ["l2", "Koordinate λ₂"], ["basis", "Basis?"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var S = Math.min(B / 5.6, H / 3.9);
      var ox = Math.round(B / 2 - 1.3 * S), oy = Math.round(H - 1.0 * S);
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }
      var defs = s("defs", null, Fl.svg);
      var clip = s("clipPath", { id: "koord-clip-" + nr }, defs);
      s("rect", { x: 2, y: 2, width: B - 4, height: H - 4 }, clip);
      var g = s("g", { "clip-path": "url(#koord-clip-" + nr + ")" }, Fl.svg);

      var th = z.theta * Math.PI / 180;
      var b1 = [1, 0], b2 = [z.L * Math.cos(th), z.L * Math.sin(th)];
      var sn = Math.sin(th);
      var abh = Math.abs(sn) < 1e-9;

      /* Achsen */
      s("line", { "class": "hilfslinie", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, g);
      s("line", { "class": "hilfslinie", x1: X(0), y1: 0, x2: X(0), y2: H }, g);

      /* schiefes Gitter m b₁ + n b₂ */
      var k;
      if (!abh) {
        for (k = -12; k <= 12; k++) {
          /* Linien parallel zu b₁ durch k b₂ */
          var px = k * b2[0], py = k * b2[1];
          s("line", { "class": "gitter bild", x1: X(px - 30), y1: Y(py), x2: X(px + 30), y2: Y(py) }, g);
          /* Linien parallel zu b₂ durch k b₁ */
          s("line", { "class": "gitter bild", x1: X(k - 30 * b2[0]), y1: Y(-30 * b2[1]), x2: X(k + 30 * b2[0]), y2: Y(30 * b2[1]) }, g);
        }
      } else {
        s("line", { "class": "hilfslinie kupfer", x1: X(-30), y1: Y(0), x2: X(30), y2: Y(0) }, g);
      }

      /* Basisvektoren */
      pfeil(g, X(0), Y(0), X(b1[0]), Y(b1[1]), "blau");
      pfeil(g, X(0), Y(0), X(b2[0]), Y(b2[1]), "kupfer");
      txt(g, X(b1[0]) - 4, Y(b1[1]) + 16, "b₁", "blau halo", "middle");
      txt(g, X(b2[0] * 1.12) - 10, Y(b2[1] * 1.12) - 2, "b₂", "kupfer halo", "end");

      /* Zielvektor */
      pfeil(g, X(0), Y(0), X(V[0]), Y(V[1]));
      txt(g, X(V[0]) + 8, Y(V[1]) - 6, "v", "halo");

      var l1, l2;
      if (!abh) {
        l2 = V[1] / (z.L * sn);
        l1 = V[0] - l2 * z.L * Math.cos(th);
        var ax = l1 * b1[0], ay = 0;
        s("line", { "class": "kurve blau", x1: X(0), y1: Y(0), x2: X(ax), y2: Y(ay) }, g);
        pfeil(g, X(ax * 0.98), Y(ay), X(ax), Y(ay), "blau");
        s("line", { "class": "kurve kupfer", x1: X(ax), y1: Y(ay), x2: X(V[0]), y2: Y(V[1]) }, g);
        s("circle", { "class": "punkt", cx: X(V[0]), cy: Y(V[1]), r: 3.5 }, g);
        txt(g, X(ax / 2), Y(0) + 16, "λ₁ b₁", "blau klein halo", "middle");
        txt(g, X((ax + V[0]) / 2) + 8, Y(V[1] / 2), "λ₂ b₂", "kupfer klein halo", "start");
      }
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, g);

      if (abh) {
        werte.l1.textContent = "–";
        werte.l2.textContent = "–";
        werte.basis.textContent = "nein, abhängig";
        teil.status.textContent = "b₂ liegt auf der Geraden von b₁: Die beiden sind linear abhängig und spannen nur diese Gerade auf (rot gestrichelt). v liegt nicht darauf und lässt sich nicht darstellen.";
      } else {
        werte.l1.textContent = zahl(l1, 2);
        werte.l2.textContent = zahl(l2, 2);
        werte.basis.textContent = "ja";
        var gross = Math.max(Math.abs(l1), Math.abs(l2));
        teil.status.textContent = gross > 6
          ? "Fast parallel: Die Basis ist noch eine, aber die Koordinaten werden riesig und heben sich fast auf. Bei 0° oder 180° bricht die Darstellung zusammen."
          : "v = " + zahl(l1, 2) + " · b₁ " + (l2 < 0 ? "− " : "+ ") + zahl(Math.abs(l2), 2) + " · b₂. Zu jeder Basis gehören andere Koordinaten, der Pfeil v bleibt derselbe.";
      }
    }
    zeichnen();
  }

  I.modell("koordinaten", koordinaten);
})(window.Interaktiv);
