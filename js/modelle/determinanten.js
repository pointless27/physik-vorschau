/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/determinanten.html
   =========================================================================
   Modelle: parallelogramm.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/determinanten.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      linienzug = I.linienzug, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: PARALLELOGRAMM  (lineare-algebra/determinanten)
     Zwei Spalten a = (1,5; 0,3) (blau) und b (rot) spannen ein
     Parallelogramm auf; det(a, b) = a_x b_y − a_y b_x ist seine Fläche
     mit Vorzeichen. Ausgangswert b₀ = (0,5; 1,5), det = 2,1.
     Drei Umformungen, je ein Regler:
       Addieren:  b = b₀ + λ a      (λ −1,5 … 1,5)  det bleibt 2,1
       Strecken:  b = s b₀          (s −1 … 2)      det = 2,1 · s
       Drehen:    b = |b₀| (cos θ, sin θ)  (θ 0 … 360°)  det = |a||b| sin(θ − θ_a)
     Ist det negativ, wird die Fläche rot getönt (Orientierung umgekehrt).
     Das Ausgangs-Parallelogramm bleibt gestrichelt zum Vergleich stehen.
     ======================================================================= */
  var AX = 1.5, AY = 0.3, B0X = 0.5, B0Y = 1.5;
  var XMIN = -2.4, XMAX = 4.7, YMIN = -1.9, YMAX = 3.5;
  var MODI = ["Addieren", "Strecken", "Drehen"];

  function parallelogramm(fig) {
    var b0betrag = Math.sqrt(B0X * B0X + B0Y * B0Y);
    var theta0 = Math.atan2(B0Y, B0X) * 180 / Math.PI;
    var z = { modus: 0, lambda: 0, faktor: 1, winkel: Math.round(theta0) };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Koordinatenebene mit einem Parallelogramm aus den Spaltenvektoren a (blau) und b (rot); seine Fläche mit Vorzeichen ist die Determinante",
      function (b) { return Math.min(Math.round(b * 0.66), 340); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Umformung", "Umformung der zweiten Spalte wählen",
      MODI, function (i) { z.modus = i; zeigeRegler(); zeichnen(); });
    var rl = [
      regler(teil.bedienung, { name: "b ersetzen durch b + λ · a", min: -1.5, max: 1.5, schritt: 0.05, wert: 0,
        anzeige: function (w) { return "λ = " + zahl(w, 2); } },
        function (w) { z.lambda = w; zeichnen(); }),
      regler(teil.bedienung, { name: "b mit einer Zahl strecken", min: -1, max: 2, schritt: 0.05, wert: 1,
        anzeige: function (w) { return "Faktor " + zahl(w, 2); } },
        function (w) { z.faktor = w; zeichnen(); }),
      regler(teil.bedienung, { name: "Richtung von b", min: 0, max: 360, schritt: 1, wert: z.winkel,
        anzeige: function (w) { return zahl(w, 0) + "°"; } },
        function (w) { z.winkel = w; zeichnen(); })
    ];
    var werte = werteLeiste(teil.bedienung, [["b", "Spalte b"], ["det", "det(a, b)"], ["lage", "Orientierung"]]);

    function zeigeRegler() {
      rl.forEach(function (r, i) {
        r.input.parentNode.style.display = i === z.modus ? "" : "none";
      });
    }

    function spalteB() {
      if (z.modus === 0) return [B0X + z.lambda * AX, B0Y + z.lambda * AY];
      if (z.modus === 1) return [z.faktor * B0X, z.faktor * B0Y];
      var t = z.winkel * Math.PI / 180;
      return [b0betrag * Math.cos(t), b0betrag * Math.sin(t)];
    }

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      markiere(knoepfe, z.modus);
      var S = Math.min(B / (XMAX - XMIN), H / (YMAX - YMIN));
      var ox = (B - S * (XMAX - XMIN)) / 2 - XMIN * S;
      var oy = H - ((H - S * (YMAX - YMIN)) / 2 - YMIN * S);
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }
      function P(p) { return [X(p[0]), Y(p[1])]; }

      var k;
      for (k = Math.ceil(XMIN); k <= XMAX; k++)
        s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, Fl.svg);
      for (k = Math.ceil(YMIN); k <= YMAX; k++)
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);

      var b = spalteB();
      var det = AX * b[1] - AY * b[0];
      if (Math.abs(det) < 1e-9) det = 0;

      /* Ausgangs-Parallelogramm gestrichelt */
      s("polygon", { "class": "hilfslinie", points: linienzug([[0, 0], [AX, AY], [AX + B0X, AY + B0Y], [B0X, B0Y]].map(P)) }, Fl.svg);
      /* aktuelles Parallelogramm, rot getönt bei negativer Orientierung */
      s("polygon", { "class": det < 0 ? "flaeche kupfer" : "flaeche",
        points: linienzug([[0, 0], [AX, AY], [AX + b[0], AY + b[1]], b].map(P)) }, Fl.svg);
      s("polygon", { "class": "kurve duenn", fill: "none",
        points: linienzug([[0, 0], [AX, AY], [AX + b[0], AY + b[1]], b].map(P)) }, Fl.svg);

      /* Hilfslinie: Richtung von a durch die Spitze von b (Scherung) */
      if (z.modus === 0) {
        s("line", { "class": "hilfslinie blau", x1: X(B0X - 3 * AX), y1: Y(B0Y - 3 * AY),
          x2: X(B0X + 3 * AX), y2: Y(B0Y + 3 * AY) }, Fl.svg);
      }

      pfeil(Fl.svg, X(0), Y(0), X(AX), Y(AY), "blau");
      if (Math.abs(b[0]) + Math.abs(b[1]) > 1e-6) pfeil(Fl.svg, X(0), Y(0), X(b[0]), Y(b[1]), "kupfer");
      txt(Fl.svg, X(AX) + 6, Y(AY) + 16, "a", "blau halo", "start");
      txt(Fl.svg, X(b[0]) + (b[0] < 0 ? -8 : 8), Y(b[1]) - 6, "b", "kupfer halo", b[0] < 0 ? "end" : "start");
      var mx = (AX + b[0]) / 2, my = (AY + b[1]) / 2;
      if (Math.abs(det) > 0.25) txt(Fl.svg, X(mx), Y(my) + 4, zahl(det, 2), "klein halo", "middle");
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, Fl.svg);

      werte.b.textContent = "(" + zahl(b[0], 2) + "; " + zahl(b[1], 2) + ")";
      werte.det.textContent = zahl(det, 2);
      werte.lage.textContent = det > 0 ? "wie e₁, e₂" : (det < 0 ? "umgekehrt" : "flach");

      var st;
      if (z.modus === 0) {
        st = "Die Spitze von b gleitet parallel zu a (blau gestrichelt). Grundseite a und Höhe bleiben gleich, also auch die Fläche: det = 2,10 für jedes λ. So rechnet das Gauß-Verfahren, ohne die Determinante zu ändern.";
      } else if (z.modus === 1) {
        st = det === 0 ? "Faktor 0: b ist der Nullvektor, das Parallelogramm ist flach, die Determinante null."
          : (det < 0 ? "Ein negativer Faktor dreht b um: Die Fläche hat denselben Betrag wie bei positivem Faktor, aber die Reihenfolge a, b läuft jetzt im Uhrzeigersinn. Die Determinante ist negativ."
          : "Die Determinante wächst proportional zum Faktor: Sie ist linear in jeder Spalte. Faktor 2 gibt die doppelte Fläche.");
      } else {
        st = Math.abs(det) < 0.05 ? "b liegt (fast) auf der Geraden durch a: Die Spalten sind (fast) linear abhängig, das Parallelogramm ist (fast) flach und die Determinante ungefähr null."
          : (det < 0 ? "b liegt rechts von a, im Uhrzeigersinn: Die Determinante ist negativ. Vertauschst du a und b, wird sie wieder positiv."
          : "b liegt links von a, gegen den Uhrzeigersinn wie e₂ links von e₁: Die Determinante ist positiv und am größten, wenn b senkrecht auf a steht.");
      }
      teil.status.textContent = st;
    }
    zeigeRegler();
    zeichnen();
  }

  I.modell("parallelogramm", parallelogramm);
})(window.Interaktiv);
