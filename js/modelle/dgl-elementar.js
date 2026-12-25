/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/dgl/dgl-elementar.html
   =========================================================================
   Modelle: richtungsfeld.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/dgl-elementar.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, knopf = I.knopf,
      auswahl = I.auswahl, markiere = I.markiere, begrenze = I.begrenze;

  /* =======================================================================
     MODELL: RICHTUNGSFELD  (dgl/dgl-elementar)
     Vier skalare Gleichungen y' = f(t, y). Kleine Striche zeigen die
     Steigung. Ein Klick (oder der Griff mit den Pfeiltasten) legt den
     Startpunkt (t₀, y₀) fest; die Lösung wird mit dem klassischen
     Runge-Kutta-Verfahren (Schrittweite an die Steigung angepasst)
     vorwärts und rückwärts gezeichnet, bis sie das Bild verlässt. Wächst
     |y| innerhalb des Zeitfensters über 10⁴, wird das als Blow-up
     gemeldet (Zeitpunkt auf etwa 0,01 genau). Frühere Kurven bleiben
     dünn stehen (höchstens fünf).
     ======================================================================= */
  var GLEICHUNGEN = [
    { name: "y′ = 1 − y²", f: function (t, y) { return 1 - y * y; },
      t0: -3, t1: 3, y0: -2.5, y1: 2.5, gleich: [-1, 1],
      start: [[-3, 0], [-1.5, 2.4], [0.5, -1.3]],
      text: "Die Gleichgewichte y = ±1 (gestrichelt) sind Lösungen. Zwischen ihnen und darüber laufen die Lösungen auf y = 1 zu; unterhalb von −1 fallen sie und verschwinden in endlicher Zeit nach −∞. Für den Fallschirmspringer ist nur y ≥ 0 sinnvoll." },
    { name: "y′ = 1 + y²", f: function (t, y) { return 1 + y * y; },
      t0: -3, t1: 3, y0: -2.5, y1: 2.5, gleich: [],
      start: [[0, 0], [-2, 0], [2, 0]],
      text: "Die Steigung ist überall mindestens 1 und wächst mit y. Jede Lösung ist ein verschobener Tangens und lebt nur ein Zeitintervall der Länge π: Nach oben und unten läuft sie in endlicher Zeit ins Unendliche." },
    { name: "y′ = cos t − y", f: function (t, y) { return Math.cos(t) - y; },
      t0: 0, t1: 12, y0: -2.5, y1: 2.5, gleich: [], linear: true,
      start: [[0, 2.2], [0, -2.2], [0, 0]],
      text: "Eine lineare Gleichung mit Antrieb cos t. Der Anteil des Anfangswerts klingt wie e^(−t) ab, danach folgen alle Lösungen derselben Schwingung (cos t + sin t)/2. Linear heißt auch: kein Blow-up." },
    { name: "y′ = t − y²", f: function (t, y) { return t - y * y; },
      t0: -3, t1: 6, y0: -3.5, y1: 3.5, gleich: [],
      start: [[2, 3], [0, 1.5], [4, -1.5], [0.5, -1.2]],
      text: "Für diese Riccati-Gleichung gibt es keine Formel aus elementaren Funktionen. Auf der gestrichelten Kurve y² = t ist die Steigung null. Die meisten Lösungen schmiegen sich an den oberen Ast y = √t; wer deutlich unter den unteren Ast gerät, fällt in endlicher Zeit nach −∞." }
  ];

  function richtungsfeld(fig) {
    var z = { g: 0, start: null, alte: [] };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Richtungsfeld einer Differentialgleichung mit Lösungskurven. Antippen setzt einen Startpunkt.",
      function (b) { return Math.round(Math.min(b, 620) * 0.62); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Gleichung", "Gleichung wählen",
      GLEICHUNGEN.map(function (q) { return q.name; }), function (i) {
        z.g = i; z.alte = []; z.start = null; markiere(knoepfe, i); zeichnen();
      });
    markiere(knoepfe, 0);
    knopf(teil.knoepfe, "Kurven löschen", null, function () { z.alte = []; z.start = null; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["start", "Startpunkt (t; y)"], ["steigung", "Steigung y′ dort"], ["leben", "Lösung im Bild"]]);

    var W = null;   /* aktuelle Weltabbildung */

    /* Lösung durch (t0, y0) in eine Richtung (r = ±1); liefert Punkte und
       ggf. die Blow-up-Zeit */
    function loese(q, t0, y0, r) {
      var pts = [[t0, y0]], t = t0, y = y0, bu = null, raus = null;
      var spanne = q.y1 - q.y0, grenze = 1e4, hMax = (q.t1 - q.t0) / 600;
      for (var n = 0; n < 40000; n++) {
        var fy = Math.abs(q.f(t, y));
        var h = r * Math.min(hMax, 0.004 * Math.max(spanne, Math.abs(y)) / (fy + 1e-9));
        if (Math.abs(h) < 1e-7) h = r * 1e-7;
        var k1 = q.f(t, y), k2 = q.f(t + h / 2, y + h * k1 / 2),
            k3 = q.f(t + h / 2, y + h * k2 / 2), k4 = q.f(t + h, y + h * k3);
        y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; t += h;
        /* lineare Gleichungen haben keinen Blow-up, dort wird nur abgebrochen */
        if (q.linear && Math.abs(y) > grenze) break;
        if (!isFinite(y) || Math.abs(y) > grenze) { bu = { t: t, oben: y > 0 }; break; }
        if ((r > 0 && t > q.t1) || (r < 0 && t < q.t0)) break;
        if (!raus && (y > q.y1 || y < q.y0)) raus = { t: t, oben: y > q.y1 };   /* erstes Verlassen oben oder unten */
        if (y < q.y0 - spanne || y > q.y1 + spanne) {
          /* weit außerhalb: weiterrechnen nur, um einen Blow-up zu erkennen */
          continue;
        }
        pts.push([t, y]);
      }
      return { pts: pts, bu: bu, raus: raus };
    }

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h, q = GLEICHUNGEN[z.g];
      Fl.leeren();
      var L = 34, R = B - 10, O = 10, U = H - 26;
      function X(t) { return L + (t - q.t0) / (q.t1 - q.t0) * (R - L); }
      function Y(y) { return U - (y - q.y0) / (q.y1 - q.y0) * (U - O); }
      W = { L: L, R: R, O: O, U: U, q: q };

      var k, schritt = (q.t1 - q.t0) > 8 ? 2 : 1;
      for (k = Math.ceil(q.t0); k <= q.t1; k += schritt) {
        s("line", { "class": "gitter", x1: X(k), y1: O, x2: X(k), y2: U }, Fl.svg);
        txt(Fl.svg, X(k), U + 16, zahl(k, 0), "klein", "middle");
      }
      for (k = Math.ceil(q.y0); k <= q.y1; k++) {
        s("line", { "class": "gitter", x1: L, y1: Y(k), x2: R, y2: Y(k) }, Fl.svg);
        txt(Fl.svg, L - 6, Y(k) + 4, zahl(k, 0), "klein", "end");
      }
      if (q.t0 <= 0) s("line", { "class": "achse", x1: X(0), y1: O, x2: X(0), y2: U }, Fl.svg);
      s("line", { "class": "achse", x1: L, y1: Y(0), x2: R, y2: Y(0) }, Fl.svg);
      txt(Fl.svg, R - 2, Y(0) - 6, "t", "klein", "end");
      txt(Fl.svg, (q.t0 <= 0 ? X(0) : L) + 6, O + 12, "y", "klein");

      /* Richtungsfeld: Striche gleicher Länge in Pixeln */
      var nx = Math.max(10, Math.round((R - L) / 30)), ny = Math.max(8, Math.round((U - O) / 30));
      var sx = (R - L) / (q.t1 - q.t0), sy = (U - O) / (q.y1 - q.y0), lang = 9;
      for (var i = 0; i < nx; i++) {
        for (var j = 0; j < ny; j++) {
          var t = q.t0 + (i + 0.5) * (q.t1 - q.t0) / nx, y = q.y0 + (j + 0.5) * (q.y1 - q.y0) / ny;
          var dx = sx, dy = -q.f(t, y) * sy, l = Math.sqrt(dx * dx + dy * dy);
          dx *= lang / 2 / l; dy *= lang / 2 / l;
          s("line", { "class": "kurve schwach", x1: X(t) - dx, y1: Y(y) - dy, x2: X(t) + dx, y2: Y(y) + dy }, Fl.svg);
        }
      }

      /* Hilfslinien: Gleichgewichte bzw. Kurve y² = t */
      q.gleich.forEach(function (c) {
        s("line", { "class": "hilfslinie", x1: L, y1: Y(c), x2: R, y2: Y(c) }, Fl.svg);
      });
      if (z.g === 3) {
        var oben = [], unten = [];
        for (var tt = 0; tt <= q.t1 + 1e-9; tt += (q.t1) / 80) {
          oben.push([X(tt), Y(Math.sqrt(tt))]); unten.push([X(tt), Y(-Math.sqrt(tt))]);
        }
        s("polyline", { "class": "hilfslinie", points: I.linienzug(oben) }, Fl.svg);
        s("polyline", { "class": "hilfslinie", points: I.linienzug(unten) }, Fl.svg);
        txt(Fl.svg, X(q.t1) - 4, Y(Math.sqrt(q.t1)) - 8, "y′ = 0", "klein halo", "end");
      }

      /* Zeichenbereich für Kurven begrenzen */
      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var cp = s("clipPath", { id: "rf-clip-" + nr }, defs);
      s("rect", { x: L, y: O, width: R - L, height: U - O }, cp);
      var g = s("g", { "clip-path": "url(#rf-clip-" + nr + ")" }, Fl.svg);

      function kurve(p, klasse) {
        var vor = loese(q, p[0], p[1], 1), rueck = loese(q, p[0], p[1], -1);
        var punkte = rueck.pts.slice(1).reverse().concat(vor.pts).map(function (a) {
          return [X(a[0]), begrenze(Y(a[1]), O - 400, U + 400)];
        });
        s("polyline", { "class": klasse, points: I.linienzug(punkte) }, g);
        return { vor: vor, rueck: rueck };
      }

      var liste = z.start ? z.alte : q.start;
      liste.forEach(function (p) { kurve(p, "kurve blau duenn"); });

      if (!z.start) {
        werte.start.textContent = "antippen";
        werte.steigung.textContent = "–";
        werte.leben.textContent = "–";
        teil.status.textContent = q.text + " Tippe ins Feld, um eine eigene Lösung zu zeichnen.";
        zeichneGriff(null);
        return;
      }
      var p = z.start, e = kurve(p, "kurve kupfer");
      s("circle", { "class": "punkt kupfer", cx: X(p[0]), cy: Y(p[1]), r: 4 }, Fl.svg);
      werte.start.textContent = "(" + zahl(p[0], 2) + "; " + zahl(p[1], 2) + ")";
      werte.steigung.textContent = zahl(q.f(p[0], p[1]), 2);
      function ende(x, r) {
        if (x.bu) return (x.bu.oben ? "+∞" : "−∞") + " bei t ≈ " + zahl(x.bu.t, 2);
        if (x.raus) return "verlässt das Bild " + (x.raus.oben ? "oben" : "unten") + " bei t ≈ " + zahl(x.raus.t, 2);
        return r > 0 ? "bis zum rechten Rand" : "bis zum linken Rand";
      }
      function grenzzeit(x) { var g = x.bu || x.raus; return g ? zahl(g.t, 2) : "Rand"; }
      var a = grenzzeit(e.rueck), b = grenzzeit(e.vor);
      werte.leben.textContent = a + " bis " + b;
      var satz = "Vorwärts: " + ende(e.vor, 1) + ". Rückwärts: " + ende(e.rueck, -1) + ".";
      if (e.vor.bu || e.rueck.bu) satz += " Die Lösung existiert nur auf einem begrenzten Zeitintervall (Blow-up).";
      teil.status.textContent = satz + " " + q.text;
      zeichneGriff(p);
    }

    /* Griff für die Tastatur: Pfeiltasten verschieben den Startpunkt */
    var griff = null;
    function zeichneGriff(p) {
      var q = W.q;
      var t = p ? p[0] : (q.t0 + q.t1) / 2, y = p ? p[1] : 0;
      var x = W.L + (t - q.t0) / (q.t1 - q.t0) * (W.R - W.L);
      var yy = W.U - (y - q.y0) / (q.y1 - q.y0) * (W.U - W.O);
      griff = s("circle", { "class": "griff kupfer", cx: x, cy: yy, r: 12, tabindex: 0, role: "button",
        "aria-label": "Startpunkt. Pfeiltasten verschieben ihn." }, flaeche.svg);
      if (!p) {
        griff.setAttribute("opacity", "0");
        griff.addEventListener("focus", function () { griff.setAttribute("opacity", "1"); });
        griff.addEventListener("blur", function () { griff.setAttribute("opacity", "0"); });
      }
      griff.addEventListener("keydown", function (ev) {
        var d = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, 0.25], ArrowDown: [0, -0.25] }[ev.key];
        if (!d) return;
        ev.preventDefault();
        setze(t + d[0], y + d[1]);
        var neu = flaeche.svg.querySelector(".griff");
        if (neu) neu.focus();
      });
    }

    function setze(t, y) {
      var q = GLEICHUNGEN[z.g];
      t = Math.round(begrenze(t, q.t0, q.t1) * 100) / 100;
      y = Math.round(begrenze(y, q.y0, q.y1) * 100) / 100;
      if (z.start) { z.alte.push(z.start); if (z.alte.length > 5) z.alte.shift(); }
      z.start = [t, y];
      zeichnen();
    }

    flaeche.svg.addEventListener("click", function (ev) {
      if (!W) return;
      var r = flaeche.svg.getBoundingClientRect();
      var px = (ev.clientX - r.left) * flaeche.b / r.width, py = (ev.clientY - r.top) * flaeche.h / r.height;
      if (px < W.L || px > W.R || py < W.O || py > W.U) return;
      var q = W.q;
      setze(q.t0 + (px - W.L) / (W.R - W.L) * (q.t1 - q.t0), q.y0 + (W.U - py) / (W.U - W.O) * (q.y1 - q.y0));
    });

    zeichnen();
  }

  I.modell("richtungsfeld", richtungsfeld);
})(window.Interaktiv);
