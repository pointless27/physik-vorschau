/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/dgl/dgl-hoeherer-ordnung.html
   =========================================================================
   Modelle: wurzelbild.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/dgl-hoeherer-ordnung.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, regler = I.regler;

  /* =======================================================================
     MODELL: WURZELBILD  (dgl/dgl-hoeherer-ordnung)
     Gedämpfter Oszillator y″ + 2γ y′ + y = 0 (ω₀ = 1, Zeit in 1/ω₀).
     Links die Nullstellen λ = −γ ± √(γ² − 1) des charakteristischen
     Polynoms λ² + 2γλ + 1 in der komplexen Ebene (Einheitskreis
     gestrichelt), rechts die Lösung mit y(0) = 1, y′(0) = 0, exakt:
       γ < 1: y = e^{−γt}(cos ω_d t + (γ/ω_d) sin ω_d t), ω_d = √(1 − γ²)
       γ = 1: y = (1 + t) e^{−t}
       γ > 1: y = (λ₂ e^{λ₁t} − λ₁ e^{λ₂t}) / (λ₂ − λ₁)
     Regler γ = −0,3 … 2 (negativ: Anfachung, Nullstellen rechts).
     ======================================================================= */
  function loesung(g, t) {
    if (Math.abs(g - 1) < 1e-9) return (1 + t) * Math.exp(-t);
    if (g < 1) {
      var wd = Math.sqrt(1 - g * g);
      return Math.exp(-g * t) * (Math.cos(wd * t) + g / wd * Math.sin(wd * t));
    }
    var r = Math.sqrt(g * g - 1), l1 = -g + r, l2 = -g - r;
    return (l2 * Math.exp(l1 * t) - l1 * Math.exp(l2 * t)) / (l2 - l1);
  }

  function wurzelbild(fig) {
    var z = { g: 0.2 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Links die zwei Nullstellen des charakteristischen Polynoms in der komplexen Ebene, rechts die zugehörige Lösung über der Zeit.",
      function (b) { return b >= 520 ? Math.round(Math.min(b * 0.42, 290)) : Math.round(b * 1.12); },
      zeichnen);
    regler(teil.regler, { name: "Dämpfung γ (in Einheiten von ω₀)", min: -0.3, max: 2, schritt: 0.05,
      wert: z.g, anzeige: function (w) { return zahl(w, 2); } },
      function (w) { z.g = Math.round(w * 100) / 100; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["l1", "Nullstelle λ₁"], ["l2", "Nullstelle λ₂"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h, g = z.g;
      Fl.leeren();
      var breit = B >= 520;
      /* Bereiche: Ebene links (bzw. oben), Zeitverlauf rechts (bzw. unten) */
      var eb, zt;
      if (breit) {
        var q = H - 16;
        eb = { x: 8, y: 8, b: q, h: q };
        zt = { x: q + 46, y: 14, b: B - q - 60, h: H - 46 };
      } else {
        var q2 = Math.round(B * 0.55);
        eb = { x: (B - q2) / 2, y: 8, b: q2, h: q2 };
        zt = { x: 36, y: q2 + 30, b: B - 50, h: H - q2 - 62 };
      }
      var nr = I.neueNr();
      var defs = s("defs", null, Fl.svg);

      /* --- komplexe Ebene: Re −4 … 1, Im −2,5 … 2,5 --- */
      var sk = eb.b / 5;
      function RX(re) { return eb.x + (re + 4) * sk; }
      function IY(im) { return eb.y + (2.5 - im) * sk; }
      var k;
      for (k = -4; k <= 1; k++) s("line", { "class": "gitter", x1: RX(k), y1: eb.y, x2: RX(k), y2: eb.y + eb.h }, Fl.svg);
      for (k = -2; k <= 2; k++) s("line", { "class": "gitter", x1: eb.x, y1: IY(k), x2: eb.x + eb.b, y2: IY(k) }, Fl.svg);
      s("line", { "class": "achse", x1: eb.x, y1: IY(0), x2: eb.x + eb.b, y2: IY(0) }, Fl.svg);
      s("line", { "class": "achse", x1: RX(0), y1: eb.y, x2: RX(0), y2: eb.y + eb.h }, Fl.svg);
      s("circle", { "class": "hilfslinie", cx: RX(0), cy: IY(0), r: sk, fill: "none" }, Fl.svg);
      txt(Fl.svg, eb.x + eb.b - 4, IY(0) - 6, "Re λ", "klein", "end");
      txt(Fl.svg, RX(0) - 5, eb.y + 12, "Im λ", "klein", "end");
      txt(Fl.svg, RX(-1) - 3, IY(0) + 14, "−1", "klein", "end");
      txt(Fl.svg, RX(0) + 4, IY(1) - 3, "i", "klein");
      /* rechte Halbebene: Anfachung */
      s("rect", { "class": "flaeche kupfer", x: RX(0), y: eb.y, width: sk, height: eb.h }, Fl.svg);

      var l1, l2, komplex = g < 1 && Math.abs(g - 1) > 1e-9;
      if (komplex) {
        var wd = Math.sqrt(1 - g * g);
        l1 = [-g, wd]; l2 = [-g, -wd];
      } else {
        var r = Math.sqrt(Math.max(g * g - 1, 0));
        l1 = [-g + r, 0]; l2 = [-g - r, 0];
      }
      [l1, l2].forEach(function (l) {
        if (l[0] < -4.2) return;
        s("circle", { "class": "punkt kupfer", cx: RX(l[0]), cy: IY(l[1]), r: 5 }, Fl.svg);
      });
      if (!komplex && l2[0] < -4) {
        txt(Fl.svg, eb.x + 4, IY(0) + 26, "λ₂ weiter links", "klein kupfer");
      }

      /* --- Zeitverlauf: t 0 … 20, y −2 … 2 --- */
      var T = 20, Ymax = 2;
      function TX(t) { return zt.x + t / T * zt.b; }
      function TY(y) { return zt.y + (Ymax - y) / (2 * Ymax) * zt.h; }
      for (k = 0; k <= T; k += 5) {
        s("line", { "class": "gitter", x1: TX(k), y1: zt.y, x2: TX(k), y2: zt.y + zt.h }, Fl.svg);
        txt(Fl.svg, TX(k), zt.y + zt.h + 14, String(k), "klein", "middle");
      }
      [-1, 0, 1].forEach(function (w) {
        s("line", { "class": w === 0 ? "achse" : "gitter", x1: zt.x, y1: TY(w), x2: zt.x + zt.b, y2: TY(w) }, Fl.svg);
        txt(Fl.svg, zt.x - 6, TY(w) + 4, zahl(w, 0), "klein", "end");
      });
      txt(Fl.svg, zt.x + zt.b, TY(0) - 6, "ω₀t", "klein", "end");
      txt(Fl.svg, zt.x + 4, zt.y + 10, "y", "klein");
      var cp = s("clipPath", { id: "wb-clip-" + nr }, defs);
      s("rect", { x: zt.x, y: zt.y, width: zt.b, height: zt.h }, cp);
      var gz = s("g", { "clip-path": "url(#wb-clip-" + nr + ")" }, Fl.svg);
      var pkt = [], env1 = [], env2 = [], i, n = 400;
      for (i = 0; i <= n; i++) {
        var t = T * i / n;
        pkt.push([TX(t), TY(Math.max(-50, Math.min(50, loesung(g, t))))]);
        if (komplex) {
          var e = Math.min(50, Math.exp(-g * t) / Math.sqrt(1 - g * g));
          env1.push([TX(t), TY(e)]); env2.push([TX(t), TY(-e)]);
        }
      }
      if (komplex) {
        s("polyline", { "class": "hilfslinie", fill: "none", points: I.linienzug(env1) }, gz);
        s("polyline", { "class": "hilfslinie", fill: "none", points: I.linienzug(env2) }, gz);
      }
      s("polyline", { "class": "kurve blau", points: I.linienzug(pkt) }, gz);

      /* --- Werte und Status --- */
      function zk(l) {
        if (Math.abs(l[1]) < 1e-9) return zahl(l[0], 2);
        return zahl(l[0], 2) + (l[1] > 0 ? " + " : " − ") + zahl(Math.abs(l[1]), 2) + " i";
      }
      werte.l1.textContent = zk(l1);
      werte.l2.textContent = zk(l2);
      var st;
      if (g < 0) st = "Negative Dämpfung (Anfachung): Die Nullstellen liegen rechts der imaginären Achse, die Schwingung wächst wie e^(" + zahl(-g, 2) + " t).";
      else if (g === 0) st = "Ohne Dämpfung: Die Nullstellen ±i liegen auf der imaginären Achse. Die Lösung cos t schwingt ewig mit gleicher Amplitude.";
      else if (komplex) st = "Schwingfall: konjugiert komplexe Nullstellen auf dem Einheitskreis. Der Realteil −" + zahl(g, 2) + " gibt das Abklingen (gestrichelte Hüllkurve), der Imaginärteil " + zahl(Math.sqrt(1 - g * g), 2) + " die Kreisfrequenz.";
      else if (Math.abs(g - 1) < 1e-9) st = "Aperiodischer Grenzfall: doppelte Nullstelle bei −1. Zur Lösung gehört (1 + t)e^(−t); schneller kommt man ohne Überschwingen nicht zur Ruhe.";
      else st = "Kriechfall: zwei reelle Nullstellen. Die Lösung schwingt nicht; die Nullstelle nahe 0 (bei " + zahl(l1[0], 2) + ") bestimmt, wie langsam sie zurückkriecht.";
      teil.status.textContent = st;
    }

    zeichnen();
  }

  I.modell("wurzelbild", wurzelbild);
})(window.Interaktiv);
