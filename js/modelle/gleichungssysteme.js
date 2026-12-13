/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/gleichungssysteme.html
   =========================================================================
   Modelle: elimination.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/gleichungssysteme.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere;

  /* =======================================================================
     MODELL: ELIMINATION  (lineare-algebra/gleichungssysteme)
     Zwei Gleichungen in zwei Unbekannten als Geraden
       Zeile 1:  a1 x + b1 y = c1   (blau)
       Zeile 2:  a2 x + b2 y = c2   (rot)
     Der Regler zieht das λ-fache von Zeile 1 von Zeile 2 ab:
       neue Zeile 2:  (a2 − λ a1) x + (b2 − λ b1) y = c2 − λ c1.
     In allen drei Fällen ist a2 = 2 a1, also ist x bei λ = 2 eliminiert.
     - eine Lösung: Die rote Gerade dreht sich um den Schnittpunkt (1; 2)
       und liegt bei λ = 2 waagerecht (y = 2).
     - parallel: Die rote Gerade bleibt parallel und läuft für λ → 2 ins
       Unendliche; bei λ = 2 bleibt 0 = −4 (Widerspruch).
     - gleich: Die rote Gerade bleibt dieselbe; bei λ = 2 bleibt 0 = 0,
       die Zeile stellt keine Bedingung mehr.
     Die blasse gestrichelte Gerade ist die ursprüngliche Zeile 2.
     ======================================================================= */
  var FAELLE = [
    { name: "eine Lösung", z1: [1, 1, 3], z2: [2, -1, 0], punkt: [1, 2] },
    { name: "parallel", z1: [1, 1, 3], z2: [2, 2, 2], punkt: null },
    { name: "gleich", z1: [1, 1, 3], z2: [2, 2, 6], punkt: null }
  ];
  var XMIN = -1, XMAX = 4.6, YMIN = -1.2, YMAX = 4.2;

  function elimination(fig) {
    var z = { fall: 0, lambda: 0 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Koordinatenebene mit zwei Geraden: Zeile 1 blau, Zeile 2 rot. Beim Abziehen eines Vielfachen von Zeile 1 dreht sich die rote Gerade um den gemeinsamen Punkt",
      function (b) { return Math.min(Math.round(b * 0.62), 340); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "System", "Gleichungssystem wählen",
      FAELLE.map(function (f) { return f.name; }),
      function (i) { z.fall = i; zeichnen(); });
    var rl = regler(teil.bedienung,
      { name: "Abziehen: λ · Zeile 1", min: 0, max: 2, schritt: 0.05, wert: 0,
        anzeige: function (w) { return "λ = " + zahl(w, 2); } },
      function (w) { z.lambda = w; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["z1", "Zeile 1"], ["z2", "Zeile 2 neu"]]);

    /* Gleichung a x + b y = c als lesbarer Text */
    function gleichung(a, b, c) {
      function k(w) { return Math.abs(w) < 1e-9 ? 0 : w; }
      a = k(a); b = k(b); c = k(c);
      var t = "";
      function glied(w, v) {
        if (w === 0) return;
        var betrag = Math.abs(w), vz = w < 0 ? "−" : "+";
        var zahlteil = Math.abs(betrag - 1) < 1e-9 ? "" : zahl(betrag, 2).replace(/,00$/, "").replace(/(,\d)0$/, "$1");
        if (t === "") t = (w < 0 ? "−" : "") + zahlteil + v;
        else t += " " + vz + " " + zahlteil + v;
      }
      glied(a, "x"); glied(b, "y");
      if (t === "") t = "0";
      return t + " = " + (c < 0 ? "−" : "") + zahl(Math.abs(c), 2).replace(/,00$/, "").replace(/(,\d)0$/, "$1");
    }

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      markiere(knoepfe, z.fall);
      var f = FAELLE[z.fall], L = z.lambda;
      var S = Math.min(B / (XMAX - XMIN), H / (YMAX - YMIN));
      var ox = (B - S * (XMAX - XMIN)) / 2 - XMIN * S;
      var oy = H - ((H - S * (YMAX - YMIN)) / 2 - YMIN * S);
      function X(x) { return Math.round((ox + x * S) * 10) / 10; }
      function Y(y) { return Math.round((oy - y * S) * 10) / 10; }

      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var clip = s("clipPath", { id: "elim-clip-" + nr }, defs);
      s("rect", { x: 2, y: 2, width: B - 4, height: H - 4 }, clip);
      var g = s("g", { "clip-path": "url(#elim-clip-" + nr + ")" }, Fl.svg);

      /* Gitter und Achsen */
      var k;
      for (k = Math.ceil(XMIN); k <= XMAX; k++)
        s("line", { "class": "gitter", x1: X(k), y1: 0, x2: X(k), y2: H }, g);
      for (k = Math.ceil(YMIN); k <= YMAX; k++)
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, g);
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, g);
      txt(g, B - 8, Y(0) + 16, "x", "klein", "end");
      txt(g, X(0) + 8, 14, "y", "klein", "start");
      for (k = 1; k <= 4; k++) {
        if (k <= XMAX - 0.3) txt(g, X(k), Y(0) + 15, String(k), "klein halo", "middle");
        if (k <= YMAX - 0.3) txt(g, X(0) - 6, Y(k) + 4, String(k), "klein halo", "end");
      }

      /* Gerade a x + b y = c durch den sichtbaren Bereich */
      function gerade(a, b, c, klasse) {
        var gr = 50, p, q;
        if (Math.abs(a) + Math.abs(b) < 1e-9) return null;
        if (Math.abs(b) >= Math.abs(a)) {
          p = [-gr, (c + a * gr) / b]; q = [gr, (c - a * gr) / b];
        } else {
          p = [(c + b * gr) / a, -gr]; q = [(c - b * gr) / a, gr];
        }
        return s("line", { "class": klasse, x1: X(p[0]), y1: Y(p[1]), x2: X(q[0]), y2: Y(q[1]) }, g);
      }

      var a1 = f.z1[0], b1 = f.z1[1], c1 = f.z1[2];
      var a2 = f.z2[0] - L * a1, b2 = f.z2[1] - L * b1, c2 = f.z2[2] - L * c1;

      /* ursprüngliche Zeile 2 blass */
      if (L > 0.001) gerade(f.z2[0], f.z2[1], f.z2[2], "hilfslinie kupfer");
      gerade(a1, b1, c1, "kurve blau");
      var leer = Math.abs(a2) + Math.abs(b2) < 1e-9;
      if (!leer) {
        var rot = gerade(a2, b2, c2, z.fall === 2 ? "hilfslinie kupfer" : "kurve kupfer");
        /* bei gleichen Geraden gestrichelt und kräftig, damit Blau darunter sichtbar bleibt */
        if (z.fall === 2) rot.setAttribute("style", "stroke-width:2.5");
      }

      if (f.punkt) {
        s("circle", { "class": "punkt", cx: X(f.punkt[0]), cy: Y(f.punkt[1]), r: 4.5 }, g);
        txt(g, X(f.punkt[0]) + 10, Y(f.punkt[1]) - 8, "(1; 2)", "klein halo", "start");
      }
      txt(g, X(-0.35) + 8, Y(3.35), "Zeile 1", "blau klein halo", "start");

      werte.z1.textContent = gleichung(a1, b1, c1);
      werte.z2.textContent = gleichung(a2, b2, c2);

      var st;
      if (z.fall === 0) {
        st = leer ? "" : (Math.abs(a2) < 1e-9
          ? "x ist eliminiert: Zeile 2 heißt jetzt −3y = −6, also y = 2. Die rote Gerade liegt waagerecht und geht weiter durch den Schnittpunkt (1; 2). Einsetzen in Zeile 1 gibt x = 1."
          : "Die rote Gerade dreht sich um den Schnittpunkt (1; 2). Jeder Punkt, der beide ursprünglichen Gleichungen erfüllt, erfüllt auch die neue Zeile 2, deshalb bleibt der Schnittpunkt fest.");
      } else if (z.fall === 1) {
        st = leer
          ? "x ist eliminiert, und y gleich mit: Übrig bleibt 0 = −4. Das ist ein Widerspruch, das System hat keine Lösung. Der Rang der Matrix ist 1, mit rechter Seite aber 2."
          : "Die Geraden sind parallel. Beim Abziehen bleibt die rote Gerade parallel und wandert nach außen; für λ → 2 läuft sie ins Unendliche.";
      } else {
        st = leer
          ? "Übrig bleibt 0 = 0: Zeile 2 stellt keine Bedingung mehr, sie war doppelt. Rang 1, eine Unbekannte ist frei, alle Punkte der blauen Geraden sind Lösungen."
          : "Zeile 2 ist das Doppelte von Zeile 1. Abziehen ändert nur den Faktor, die Gerade bleibt dieselbe.";
      }
      teil.status.textContent = st;
    }
    zeichnen();
    rl.auffrischen();
  }

  I.modell("elimination", elimination);
})(window.Interaktiv);
