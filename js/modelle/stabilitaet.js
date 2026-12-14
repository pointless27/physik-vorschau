/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/dgl/stabilitaet.html
   =========================================================================
   Modelle: phasenportraet.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/stabilitaet.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, begrenze = I.begrenze;

  /* =======================================================================
     MODELL: PHASENPORTRAET  (dgl/stabilitaet)
     Sechs ebene Systeme x′ = f(x, v), v′ = g(x, v), per Auswahlknopf:
       Knoten   A = (−2 1 | 1 −2), Eigenwerte −1, −3
       Sattel   A = (0 1 | 1 0),   Eigenwerte ±1 (umgedrehtes Pendel)
       Strudel  A = (−0,3 1 | −1 −0,3), Eigenwerte −0,3 ± i
       Zentrum  A = (0 1 | −1 0),  Eigenwerte ±i
       Pendel mit Reibung  x′ = v, v′ = −sin x − 0,25 v
       Van der Pol         x′ = v, v′ = 0,8 (1 − x²) v − x
     Gezeichnet: Richtungsfeld (graue Pfeile), voreingestellte Bahnen (blau),
     Gleichgewichte (rot gefüllt = asymptotisch stabil, rot offen = sonst).
     Antippen oder Griff mit Pfeiltasten setzt einen Startpunkt; die Bahn
     von dort (RK4, Schritt 0,02) wird rot vorwärts gezeichnet.
     Gleicher Maßstab für x und v.
     ======================================================================= */
  function linear(a, b, c, d) {
    return function (p) { return [a * p[0] + b * p[1], c * p[0] + d * p[1]]; };
  }
  var SYSTEME = [
    { name: "Knoten", f: linear(-2, 1, 1, -2), xr: 3.2, T: 8,
      gg: [[0, 0, true]], eig: "−1 und −3",
      starts: [[-3, 1.8], [3, -1.8], [-3, -0.6], [3, 0.6], [-1, 2], [1, -2], [-2.5, -2], [2.5, 2]],
      text: "Stabiler Knoten: zwei negative reelle Eigenwerte. Alle Bahnen laufen ohne zu kreisen in den Ursprung, zuletzt fast alle längs der langsamen Eigenrichtung (1, 1). Asymptotisch stabil." },
    { name: "Sattel", f: linear(0, 1, 1, 0), xr: 3.2, T: 6,
      gg: [[0, 0, false]], eig: "+1 und −1",
      starts: [[-2.6, 2.4], [2.6, -2.4], [-2.6, 2.8], [2.6, -2.8], [-2.6, 2.0], [2.6, -2.0], [2.6, 2.2], [-2.6, -2.2], [2.2, 0.1], [-2.2, -0.1]],
      text: "Sattel: ein positiver und ein negativer Eigenwert. Nur Bahnen genau auf der Diagonale (−1, 1) kommen an; alle anderen werden längs (1, 1) weggetragen. Instabil, wie ein Pendel, das oben steht." },
    { name: "Strudel", f: linear(-0.3, 1, -1, -0.3), xr: 3.2, T: 14,
      gg: [[0, 0, true]], eig: "−0,3 ± i",
      starts: [[3, 0], [-3, 0], [0, 2], [0, -2]],
      text: "Stabiler Strudel: komplexe Eigenwerte mit negativem Realteil. Die Bahnen kreisen und ziehen sich dabei zusammen, wie bei einer gedämpften Schwingung. Asymptotisch stabil." },
    { name: "Zentrum", f: linear(0, 1, -1, 0), xr: 3.2, T: 6.3,
      gg: [[0, 0, false]], eig: "±i",
      starts: [[0.6, 0], [1.2, 0], [1.8, 0], [2.4, 0], [3.0, 0]],
      text: "Zentrum: rein imaginäre Eigenwerte. Jede Bahn ist ein geschlossener Kreis, nichts kommt näher, nichts entfernt sich. Stabil, aber nicht asymptotisch stabil." },
    { name: "Pendel mit Reibung", xr: 7.2, T: 25, pi: true,
      f: function (p) { return [p[1], -Math.sin(p[0]) - 0.25 * p[1]]; },
      gg: [[0, 0, true], [Math.PI, 0, false], [-Math.PI, 0, false], [2 * Math.PI, 0, true], [-2 * Math.PI, 0, true]],
      eig: "unten −0,13 ± 0,99 i, oben 0,88 und −1,13",
      starts: [[-7, 2.6], [-7, 3.2], [7, -2.6], [7, -3.2], [-2.5, 0], [2.5, 0], [-6.5, 1.2], [6.5, -1.2]],
      text: "Pendel mit Reibung (Ort x = Winkel, v = Winkelgeschwindigkeit): Unten (x = 0, ±2π) liegen stabile Strudel, oben (x = ±π) Sättel. Schnelle Bahnen überschlagen sich ein- oder mehrmals und fangen sich dann in einer der Mulden." },
    { name: "Van der Pol", xr: 5.2, T: 30,
      f: function (p) { return [p[1], 0.8 * (1 - p[0] * p[0]) * p[1] - p[0]]; },
      gg: [[0, 0, false]], eig: "0,4 ± 0,92 i",
      starts: [[0.1, 0], [4.8, 0], [-4.8, 1]],
      text: "Van-der-Pol-Oszillator: Nahe der Ruhelage wird die Schwingung angefacht (instabiler Strudel), weit draußen gedämpft. Alle Bahnen außer der Ruhelage laufen auf dieselbe geschlossene Kurve, einen Grenzzyklus mit Amplitude etwa 2." }
  ];

  function rk4(f, p, h) {
    var k1 = f(p), k2 = f([p[0] + h / 2 * k1[0], p[1] + h / 2 * k1[1]]),
        k3 = f([p[0] + h / 2 * k2[0], p[1] + h / 2 * k2[1]]),
        k4 = f([p[0] + h * k3[0], p[1] + h * k3[1]]);
    return [p[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
            p[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }
  function bahn(q, p0, vr) {
    var p = p0, liste = [p], n = Math.round(q.T / 0.02);
    for (var i = 0; i < n; i++) {
      p = rk4(q.f, p, 0.02);
      liste.push(p);
      if (Math.abs(p[0]) > 3 * q.xr || Math.abs(p[1]) > 3 * vr) break;
    }
    return liste;
  }

  function phasenportraet(fig) {
    var z = { g: 0, start: null };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Phasenporträt: Richtungsfeld, Bahnen und Gleichgewichte eines ebenen Systems. Antippen setzt einen Startpunkt.",
      function (b) { return Math.round(Math.min(b * 0.62, 420)); }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "System", "System wählen",
      SYSTEME.map(function (q) { return q.name; }), function (i) {
        z.g = i; z.start = null; markiere(knoepfe, i); zeichnen();
      });
    markiere(knoepfe, 0);
    var werte = werteLeiste(teil.bedienung, [["eig", "Eigenwerte im Gleichgewicht"], ["start", "Eigener Startpunkt"]]);
    var W = null;

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h, q = SYSTEME[z.g];
      Fl.leeren();
      var sk = B / (2 * q.xr), vr = H / 2 / sk;
      function X(x) { return B / 2 + x * sk; }
      function Y(v) { return H / 2 - v * sk; }
      W = { q: q, sk: sk, vr: vr, X: X, Y: Y };

      /* Achsen und Gitter */
      var schritt = q.pi ? Math.PI : 1, k;
      for (k = -Math.floor(q.xr / schritt); k * schritt <= q.xr; k++) {
        s("line", { "class": "gitter", x1: X(k * schritt), y1: 0, x2: X(k * schritt), y2: H }, Fl.svg);
      }
      for (k = -Math.floor(vr); k <= vr; k++) {
        s("line", { "class": "gitter", x1: 0, y1: Y(k), x2: B, y2: Y(k) }, Fl.svg);
      }
      s("line", { "class": "achse", x1: 0, y1: Y(0), x2: B, y2: Y(0) }, Fl.svg);
      s("line", { "class": "achse", x1: X(0), y1: 0, x2: X(0), y2: H }, Fl.svg);
      txt(Fl.svg, B - 6, Y(0) - 6, "x", "klein", "end");
      txt(Fl.svg, X(0) + 6, 14, "v", "klein");
      if (schritt > 1) {
        txt(Fl.svg, X(Math.PI), Y(0) + 14, "π", "klein", "middle");
        txt(Fl.svg, X(-Math.PI), Y(0) + 14, "−π", "klein", "middle");
      }

      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);
      var cp = s("clipPath", { id: "pp-clip-" + nr }, defs);
      s("rect", { x: 0, y: 0, width: B, height: H }, cp);
      var g = s("g", { "clip-path": "url(#pp-clip-" + nr + ")" }, Fl.svg);

      /* Richtungsfeld */
      var abst = Math.max(30, B / 18), nx = Math.floor(B / abst), ny = Math.floor(H / abst);
      var ox = (B - (nx - 1) * abst) / 2, oy = (H - (ny - 1) * abst) / 2, i, j;
      for (i = 0; i < nx; i++) {
        for (j = 0; j < ny; j++) {
          var px = ox + i * abst, py = oy + j * abst;
          var p = [(px - B / 2) / sk, (H / 2 - py) / sk], w = q.f(p);
          var l = Math.sqrt(w[0] * w[0] + w[1] * w[1]);
          if (l < 1e-9) continue;
          var L = abst * 0.32;
          I.pfeil(g, px - w[0] / l * L, py + w[1] / l * L, px + w[0] / l * L, py - w[1] / l * L, "duenn");
        }
      }

      /* voreingestellte Bahnen */
      q.starts.forEach(function (p0) {
        var b = bahn(q, p0, vr).map(function (p) { return [X(p[0]), Y(p[1])]; });
        s("polyline", { "class": "kurve blau duenn", points: I.linienzug(b) }, g);
      });

      /* eigene Bahn */
      var info = "Tippe ins Bild";
      if (z.start) {
        var e = bahn(q, z.start, vr);
        s("polyline", { "class": "kurve kupfer", points: I.linienzug(e.map(function (p) { return [X(p[0]), Y(p[1])]; })) }, g);
        var ende = e[e.length - 1], vor = e[Math.max(0, e.length - 6)];
        I.pfeil(g, X(vor[0]), Y(vor[1]), X(ende[0]), Y(ende[1]), "kupfer");
        info = "(" + zahl(z.start[0], 2) + "; " + zahl(z.start[1], 2) + ")";
      }

      /* Gleichgewichte */
      q.gg.forEach(function (p) {
        if (Math.abs(p[0]) > q.xr) return;
        if (p[2]) s("circle", { "class": "punkt kupfer", cx: X(p[0]), cy: Y(p[1]), r: 5 }, g);
        else s("circle", { "class": "kurve kupfer", cx: X(p[0]), cy: Y(p[1]), r: 5, style: "fill: var(--flaeche)" }, g);
      });

      werte.eig.textContent = q.eig;
      werte.start.textContent = info;
      teil.status.textContent = q.text;
      zeichneGriff();
    }

    /* Griff für die Tastatur */
    function zeichneGriff() {
      var p = z.start || [0.5, 0.5];
      var griff = s("circle", { "class": "griff kupfer", cx: W.X(p[0]), cy: W.Y(p[1]), r: 12, tabindex: 0,
        role: "button", "aria-label": "Startpunkt. Pfeiltasten verschieben ihn." }, flaeche.svg);
      if (!z.start) {
        griff.setAttribute("opacity", "0");
        griff.addEventListener("focus", function () { griff.setAttribute("opacity", "1"); });
        griff.addEventListener("blur", function () { griff.setAttribute("opacity", "0"); });
      }
      griff.addEventListener("keydown", function (ev) {
        var d = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.2], ArrowDown: [0, -0.2] }[ev.key];
        if (!d) return;
        ev.preventDefault();
        setze(p[0] + d[0], p[1] + d[1]);
        var neu = flaeche.svg.querySelector(".griff");
        if (neu) neu.focus();
      });
    }

    function setze(x, v) {
      x = Math.round(begrenze(x, -W.q.xr, W.q.xr) * 100) / 100;
      v = Math.round(begrenze(v, -W.vr, W.vr) * 100) / 100;
      z.start = [x, v];
      zeichnen();
    }

    flaeche.svg.addEventListener("click", function (ev) {
      if (!W) return;
      var r = flaeche.svg.getBoundingClientRect();
      var px = (ev.clientX - r.left) * flaeche.b / r.width, py = (ev.clientY - r.top) * flaeche.h / r.height;
      setze((px - flaeche.b / 2) / W.sk, (flaeche.h / 2 - py) / W.sk);
    });

    zeichnen();
  }

  I.modell("phasenportraet", phasenportraet);
})(window.Interaktiv);
