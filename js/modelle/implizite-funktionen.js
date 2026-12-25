/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/analysis/implizite-funktionen.html
   =========================================================================
   Modelle: aufloesung.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/implizite-funktionen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, pfeil = I.pfeil,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, auswahl = I.auswahl,
      markiere = I.markiere, werteLeiste = I.werteLeiste, geruest = I.geruest,
      linienzug = I.linienzug;

  /* =======================================================================
     MODELL: AUFLOESUNG  (analysis/implizite-funktionen)
     Höhenlinien f(x, p) = p² + (x² − 1)² = c der Doppelmulde (wie
     Aufgabe 6 der Seite). Drei Energien: 0,5 (zwei Ovale), 1 (Separatrix,
     Acht mit Kreuzung im Ursprung), 1,6 (ein Oval um beide Mulden).
     Die Kurve wird als geschlossener Weg aus Ästen p = ±√(c − (x² − 1)²)
     aufgebaut; der Regler wählt den Bruchteil der Bogenlänge.
     Blau: der Ast, auf dem der Punkt liegt; er ist der größte Bogen, der
     ein Graph p = g(x) ist (Ende bei p = 0: senkrechte Tangente oder
     Kreuzung). Darunter sein x-Intervall. ∇f = (4x(x² − 1), 2p) rot.
     ======================================================================= */
  var XA = -1.75, XB = 1.75, PA = -1.4, PB = 1.4;
  var STUFEN = [0.5, 1, 1.6];
  var NAMEN = ["Energie 0,5", "Energie 1", "Energie 1,6"];
  var N = 60;

  function astPunkte(c, x1, x2, vz) {
    var pts = [];
    for (var i = 0; i <= N; i++) {
      var x = x1 + (x2 - x1) * (1 - Math.cos(Math.PI * i / N)) / 2;
      var q = c - (x * x - 1) * (x * x - 1);
      pts.push([x, vz * Math.sqrt(Math.max(q, 0))]);
    }
    return pts;
  }

  /* Weg aus Ästen: [{pts, lo, hi}], der Reihe nach durchlaufen */
  function weg(c) {
    var aeste = [];
    function ast(x1, x2, vz) {
      aeste.push({ pts: astPunkte(c, x1, x2, vz), lo: Math.min(x1, x2), hi: Math.max(x1, x2) });
    }
    if (c < 1) {
      var a = Math.sqrt(1 - Math.sqrt(c)), b = Math.sqrt(1 + Math.sqrt(c));
      ast(a, b, 1); ast(b, a, -1); ast(-a, -b, 1); ast(-b, -a, -1);
    } else if (c === 1) {
      var w = Math.SQRT2;
      ast(0, w, 1); ast(w, 0, -1); ast(0, -w, 1); ast(-w, 0, -1);
    } else {
      var r = Math.sqrt(1 + Math.sqrt(c));
      ast(-r, r, 1); ast(r, -r, -1);
    }
    /* Bogenlängen */
    var gesamt = 0;
    aeste.forEach(function (A) {
      A.l = [0];
      for (var i = 1; i < A.pts.length; i++) {
        var dx = A.pts[i][0] - A.pts[i - 1][0], dp = A.pts[i][1] - A.pts[i - 1][1];
        A.l.push(A.l[i - 1] + Math.sqrt(dx * dx + dp * dp));
      }
      A.start = gesamt;
      gesamt += A.l[A.l.length - 1];
    });
    return { aeste: aeste, gesamt: gesamt };
  }

  function punktAuf(W, anteil) {
    var ziel = anteil * W.gesamt;
    for (var k = 0; k < W.aeste.length; k++) {
      var A = W.aeste[k], L = A.l[A.l.length - 1];
      if (ziel <= A.start + L || k === W.aeste.length - 1) {
        var t = Math.min(Math.max(ziel - A.start, 0), L);
        for (var i = 1; i < A.l.length; i++) {
          if (A.l[i] >= t) {
            var u = (t - A.l[i - 1]) / Math.max(A.l[i] - A.l[i - 1], 1e-12);
            return { ast: A, x: A.pts[i - 1][0] + u * (A.pts[i][0] - A.pts[i - 1][0]),
                     p: A.pts[i - 1][1] + u * (A.pts[i][1] - A.pts[i - 1][1]) };
          }
        }
        return { ast: A, x: A.pts[A.pts.length - 1][0], p: A.pts[A.pts.length - 1][1] };
      }
    }
  }

  function aufloesung(fig) {
    var z = { stufe: 1, anteil: 0.06 };
    var wege = STUFEN.map(weg);
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Höhenlinien der Energie einer Doppelmulde in der Ebene aus Ort x und Impuls p; ein roter Punkt auf der gewählten Höhenlinie, blau das Kurvenstück um den Punkt, das ein Graph über der x-Achse ist, darunter sein Definitionsbereich",
      function (b) {
        var S = (b - 16) / (XB - XA);
        return Math.round((PB - PA) * S + 62);
      }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Energie", "Energie der Höhenlinie wählen", NAMEN, function (i) {
      z.stufe = i; markiere(knoepfe, i); zeichnen();
    });
    markiere(knoepfe, z.stufe);
    regler(teil.regler, { name: "Lage auf der Kurve", min: 0, max: 1000, schritt: 1, wert: z.anteil * 1000,
      anzeige: function (v) { return zahl(v / 10, 0) + " %"; } }, function (v) { z.anteil = v / 1000; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["xp", "Punkt (x, p)"],
      ["fp", "∂f/∂p = 2p"], ["st", "Steigung g′(x)"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b;
      Fl.leeren();
      var S = (B - 16) / (XB - XA);
      var ox = 8 - XA * S, oy = 6 + PB * S;
      function X(x) { return ox + x * S; }
      function Y(p) { return oy - p * S; }
      var g = s("g", null, Fl.svg);

      /* Achsen */
      s("line", { "class": "achse", x1: X(XA), y1: Y(0), x2: X(XB), y2: Y(0) }, g);
      s("line", { "class": "achse", x1: X(0), y1: Y(PA), x2: X(0), y2: Y(PB) }, g);
      txt(g, X(XB) - 4, Y(0) - 6, "x", "klein", "end");
      txt(g, X(0) + 6, Y(PB) + 12, "p", "klein");

      /* alle Höhenlinien schwach, die gewählte dunkel */
      wege.forEach(function (W, k) {
        W.aeste.forEach(function (A) {
          s("polyline", { "class": k === z.stufe ? "kurve duenn" : "kurve schwach",
            points: linienzug(A.pts.map(function (q) { return [X(q[0]), Y(q[1])]; })) }, g);
        });
      });
      /* Gleichgewichte */
      [[-1, 0], [1, 0], [0, 0]].forEach(function (q) {
        s("circle", { "class": "punkt", cx: X(q[0]), cy: Y(q[1]), r: 2.5 }, g);
      });

      var c = STUFEN[z.stufe], W = wege[z.stufe];
      var P = punktAuf(W, z.anteil), A = P.ast;
      /* nahe p = 0 auf das Ende des Astes einrasten, damit Werte und Status zusammenpassen */
      if (Math.abs(P.p) < 0.035) {
        P.x = Math.abs(P.x - A.lo) < Math.abs(P.x - A.hi) ? A.lo : A.hi;
        P.p = 0;
      }

      /* der Ast als Graph */
      s("polyline", { "class": "kurve blau", points: linienzug(A.pts.map(function (q) { return [X(q[0]), Y(q[1])]; })) }, g);

      /* Definitionsbereich darunter */
      var yb = Y(PA) + 26;
      s("line", { "class": "achse", x1: X(XA), y1: yb, x2: X(XB), y2: yb }, g);
      [-1, 0, 1].forEach(function (t) {
        s("line", { "class": "achse", x1: X(t), y1: yb - 3, x2: X(t), y2: yb + 3 }, g);
        txt(g, X(t), yb + 16, zahl(t, 0), "klein", "middle");
      });
      s("line", { "class": "kurve blau", x1: X(A.lo), y1: yb, x2: X(A.hi), y2: yb, "stroke-width": 5 }, g);
      txt(g, X(XA) + 2, yb - 8, "x-Bereich von g", "blau klein");

      /* Gradient und Tangente */
      var fx = 4 * P.x * (P.x * P.x - 1), fp = 2 * P.p;
      var px = X(P.x), py = Y(P.p);
      var gl = Math.sqrt(fx * fx + fp * fp);
      if (gl > 1e-3) {
        var tx = -fp / gl, tp = fx / gl, lang = 0.45 * S;
        s("line", { "class": "hilfslinie", x1: px - tx * lang, y1: py + tp * lang, x2: px + tx * lang, y2: py - tp * lang }, g);
        var k = 0.16 * S;
        pfeil(g, px, py, px + fx * k, py - fp * k, "kupfer");
      }
      s("circle", { "class": "punkt kupfer", cx: px, cy: py, r: 4.5 }, g);

      /* Werte und Status */
      var senkrecht = Math.abs(P.p) < 0.035;
      var kreuzung = c === 1 && Math.abs(P.x) < 0.04 && senkrecht;
      werte.xp.textContent = "(" + zahl(P.x, 2) + "; " + zahl(P.p, 2) + ")";
      werte.fp.textContent = zahl(fp, 2);
      werte.st.textContent = senkrecht ? "keine" : zahl(-fx / fp, 2);

      var bewegung = z.stufe === 0 ? "Bei Energie 0,5 pendelt das Teilchen in einer Mulde; jede Mulde gibt ein Oval. "
        : z.stufe === 1 ? "Energie 1 ist die Höhe des Buckels: Die Höhenlinie ist die Separatrix, eine Acht. "
        : "Bei Energie 1,6 schwingt das Teilchen über beide Mulden; ein einziges Oval. ";
      var st;
      if (kreuzung) {
        st = "Kreuzungspunkt: Hier ist der Gradient null. Weder nach p noch nach x lässt sich auflösen, die Höhenlinie ist an dieser Stelle keine glatte Kurve.";
      } else if (senkrecht) {
        st = "Senkrechte Tangente: ∂f/∂p = 0, nach p lässt sich hier nicht auflösen. Wohl aber nach x, denn ∂f/∂x = " + zahl(fx, 2) + " ist nicht null. Physikalisch ist das ein Umkehrpunkt der Bewegung.";
      } else {
        st = "∂f/∂p ist nicht null: Nahe dem Punkt ist die Höhenlinie ein Graph p = g(x) mit Steigung " + zahl(-fx / fp, 2) +
          ". Das blaue Stück reicht bis zu den Stellen mit p = 0, " +
          (c === 1 && (A.lo === 0 || A.hi === 0) ? "auf einer Seite bis zur Kreuzung im Ursprung." : "wo die Tangente senkrecht steht.");
      }
      teil.status.textContent = bewegung + st;
    }
    zeichnen();
  }

  I.modell("aufloesung", aufloesung);
})(window.Interaktiv);
