/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/spektralsatz.html
   =========================================================================
   Modelle: hauptachsen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/spektralsatz.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, linienzug = I.linienzug, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, werteLeiste = I.werteLeiste,
      geruest = I.geruest, regler = I.regler;

  /* =======================================================================
     MODELL: HAUPTACHSEN  (lineare-algebra/spektralsatz)
     Symmetrische Matrix A = (a b | b c). Eigenwerte
       λ₁,₂ = (a + c)/2 ± √(((a − c)/2)² + b²),  λ₁ ≥ λ₂,
     Eigenrichtung zu λ₁ unter dem Winkel θ = ½ atan2(2b, a − c),
     die zu λ₂ senkrecht dazu. In diesen Koordinaten (u, v) ist
       xᵀAx = λ₁u² + λ₂v².
     Gezeichnet: die Menge xᵀAx = 1 (Ellipse, Hyperbel, zwei Geraden
     oder leer), die Hauptachsen gestrichelt, Halbachsen 1/√λ als rote
     Pfeile (nur für positive Eigenwerte).
     ======================================================================= */
  var EPS = 1e-3, R = 2.4;   /* halbe Breite des sichtbaren Bereichs (Weltkoordinaten) */

  function hauptachsen(fig) {
    var z = { a: 2, b: 0.8, c: 1 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Koordinatenebene mit der Kurve x transponiert A x gleich 1 und den beiden senkrechten Hauptachsen der symmetrischen Matrix A",
      function (b) { return Math.min(Math.round(b * 0.62), 360); }, zeichnen);
    function rg(name, schluessel, min, max) {
      regler(teil.regler, { name: name, min: min, max: max, schritt: 0.1, wert: z[schluessel],
        anzeige: function (w) { return schluessel + " = " + zahl(w, 1); } },
        function (w) { z[schluessel] = Math.round(w * 10) / 10; zeichnen(); });
    }
    rg("Eintrag oben links", "a", -1, 3);
    rg("Eintrag neben der Diagonale", "b", -2, 2);
    rg("Eintrag unten rechts", "c", -1, 3);
    var werte = werteLeiste(teil.bedienung,
      [["lam", "Eigenwerte λ₁, λ₂"], ["theta", "Winkel der Hauptachse 1"], ["form", "Form der Kurve"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var m = (B < 480) ? 4 : 10;
      var skala = (Math.min(B, H) / 2 - m) / R;
      var x0 = B / 2, y0 = H / 2;
      var xr = (B / 2) / skala, yr = (H / 2) / skala;   /* sichtbare Halbbreiten */
      function X(x) { return Math.round((x0 + x * skala) * 10) / 10; }
      function Y(y) { return Math.round((y0 - y * skala) * 10) / 10; }

      var defs = s("defs", {}, Fl.svg);
      var cp = s("clipPath", { id: "clip-hauptachsen" }, defs);
      s("rect", { x: 0, y: 0, width: B, height: H }, cp);

      /* Gitter und Achsen */
      var k;
      for (k = -Math.floor(xr); k <= Math.floor(xr); k++) {
        if (k !== 0) s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, Fl.svg);
      }
      for (k = -Math.floor(yr); k <= Math.floor(yr); k++) {
        if (k !== 0) s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      }
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);
      txt(Fl.svg, B - 8, Y(0) - 6, "x", "klein", "end");
      txt(Fl.svg, X(0) + 6, 14, "y", "klein", "start");

      /* Eigenwerte und Hauptachsen */
      var a = z.a, b = z.b, c = z.c;
      var mitte = (a + c) / 2, w = Math.sqrt((a - c) * (a - c) / 4 + b * b);
      var l1 = mitte + w, l2 = mitte - w;
      var th = (Math.abs(b) < 1e-12 && Math.abs(a - c) < 1e-12) ? 0 : 0.5 * Math.atan2(2 * b, a - c);
      var e1 = [Math.cos(th), Math.sin(th)], e2 = [-Math.sin(th), Math.cos(th)];
      var L = 2 * R + 2;
      s("line", { "class": "hilfslinie", x1: X(-L * e1[0]), y1: Y(-L * e1[1]), x2: X(L * e1[0]), y2: Y(L * e1[1]) }, Fl.svg);
      s("line", { "class": "hilfslinie", x1: X(-L * e2[0]), y1: Y(-L * e2[1]), x2: X(L * e2[0]), y2: Y(L * e2[1]) }, Fl.svg);

      /* Kurve xᵀAx = 1 */
      function punkt(u, v) { return [X(u * e1[0] + v * e2[0]), Y(u * e1[1] + v * e2[1])]; }
      function kurve(pkt) {
        s("polyline", { "class": "kurve blau", fill: "none", "clip-path": "url(#clip-hauptachsen)",
          points: linienzug(pkt) }, Fl.svg);
      }
      var form, i, t, pkt, smax, sg;
      if (l2 > EPS) {
        form = "Ellipse";
        pkt = [];
        for (i = 0; i <= 240; i++) {
          t = 2 * Math.PI * i / 240;
          pkt.push(punkt(Math.cos(t) / Math.sqrt(l1), Math.sin(t) / Math.sqrt(l2)));
        }
        kurve(pkt);
      } else if (l1 > EPS && l2 < -EPS) {
        form = "Hyperbel";
        smax = Math.log(2 * (R + 3) * Math.sqrt(Math.max(l1, -l2)) + 2) + 1;
        [-1, 1].forEach(function (zweig) {
          pkt = [];
          for (i = 0; i <= 160; i++) {
            sg = -smax + 2 * smax * i / 160;
            pkt.push(punkt(zweig * Math.cosh(sg) / Math.sqrt(l1), Math.sinh(sg) / Math.sqrt(-l2)));
          }
          kurve(pkt);
        });
      } else if (l1 > EPS) {
        form = "zwei parallele Geraden";
        [-1, 1].forEach(function (zweig) {
          kurve([punkt(zweig / Math.sqrt(l1), -L), punkt(zweig / Math.sqrt(l1), L)]);
        });
      } else {
        form = "leer";
      }

      /* Halbachsen */
      if (l1 > EPS) {
        var h1 = 1 / Math.sqrt(l1);
        pfeil(Fl.svg, X(0), Y(0), X(h1 * e1[0]), Y(h1 * e1[1]), "kupfer");
      }
      if (l2 > EPS) {
        var h2 = 1 / Math.sqrt(l2);
        pfeil(Fl.svg, X(0), Y(0), X(h2 * e2[0]), Y(h2 * e2[1]), "kupfer");
      }
      /* Schilder an den Hauptachsen, am Rand des Kreises vom Radius 0,85 R */
      var rs = 0.85 * Math.min(xr, yr);
      var p1 = e1[1] < -0.05 || (Math.abs(e1[1]) <= 0.05 && e1[0] < 0) ? -1 : 1;
      var p2 = e2[1] < -0.05 || (Math.abs(e2[1]) <= 0.05 && e2[0] < 0) ? -1 : 1;
      txt(Fl.svg, X(p1 * rs * e1[0]), Y(p1 * rs * e1[1]) - 6, "Achse 1", "klein halo", "middle");
      txt(Fl.svg, X(p2 * rs * e2[0]), Y(p2 * rs * e2[1]) - 6, "Achse 2", "klein halo", "middle");

      /* Werte */
      var grad = th * 180 / Math.PI;
      /* sehr kleine Eigenwerte mit vier Stellen, sonst stünde dort 0,00 */
      function ew(l) { return zahl(l, Math.abs(l) > EPS && Math.abs(l) < 0.005 ? 4 : 2); }
      werte.lam.textContent = ew(l1) + " und " + ew(l2);
      werte.theta.textContent = zahl(grad, 1) + "°";
      werte.form.textContent = form;

      var st;
      if (form === "Ellipse" && Math.abs(l1 - l2) < 1e-6) {
        st = "Beide Eigenwerte sind gleich und positiv: Die Kurve ist ein Kreis mit dem Radius " + zahl(1 / Math.sqrt(l1), 2) +
          ". Hier ist jede Richtung eine Eigenrichtung, die eingezeichneten Achsen sind nur eine mögliche Wahl.";
      } else if (form === "Ellipse") {
        st = "Beide Eigenwerte positiv: Die Matrix ist positiv definit, die Kurve eine Ellipse mit den Halbachsen " +
          zahl(1 / Math.sqrt(l1), 2) + " und " + zahl(1 / Math.sqrt(l2), 2) + ". Die längere liegt beim kleineren Eigenwert.";
      } else if (form === "Hyperbel") {
        st = "Ein Eigenwert positiv, einer negativ: Die Matrix ist indefinit, aus der Ellipse wird eine Hyperbel. Ihre Scheitel liegen auf Achse 1; längs Achse 2 ist xᵀAx negativ, dort trifft die Kurve nie auf.";
      } else if (form === "zwei parallele Geraden") {
        st = "Ein Eigenwert ist null: Längs Achse 2 ändert sich xᵀAx gar nicht, die Ellipse ist zu zwei Geraden auseinandergezogen.";
      } else {
        st = "Kein Eigenwert positiv: xᵀAx ist nirgends gleich 1, die Kurve ist leer.";
      }
      if (Math.abs(b) < 1e-9) st += " Mit b = 0 ist die Matrix schon diagonal, die Hauptachsen sind die Koordinatenachsen.";
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("hauptachsen", hauptachsen);
})(window.Interaktiv);
