/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/funktionentheorie/holomorphie.html
   =========================================================================
   Modelle: netzbild.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/holomorphie.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug, begrenze = I.begrenze;

  /* =======================================================================
     MODELL: NETZBILD  (funktionentheorie/holomorphie)
     Links ein Rechteck der z-Ebene mit Gitter (waagrechte Linien blau,
     senkrechte rot) und einem verschiebbaren Punkt z₀ mit kleinem F,
     rechts das exakte Bild unter f. Funktionen: z², eᶻ, 1/z, z̄.
     Wertanzeige: z₀, f′(z₀) und die Drehstreckung (|f′|, arg f′);
     bei z̄ gibt es keine komplexe Ableitung (Spiegelung).
     ======================================================================= */
  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }

  var FUNKTIONEN = [
    { name: "z²", f: function (z) { return mul(z, z); },
      d: function (z) { return [2 * z[0], 2 * z[1]]; },
      bereich: [0, 1.6, 0, 1.6], bild: [0, 2.5, 2.8], start: [0.8, 0.5] },
    { name: "eᶻ", f: function (z) { var r = Math.exp(z[0]); return [r * Math.cos(z[1]), r * Math.sin(z[1])]; },
      d: function (z) { var r = Math.exp(z[0]); return [r * Math.cos(z[1]), r * Math.sin(z[1])]; },
      bereich: [-1, 1, -1.2, 1.2], bild: [1.3, 0, 2.75], start: [0.3, 0.4] },
    { name: "1/z", f: function (z) { var n = z[0] * z[0] + z[1] * z[1]; return [z[0] / n, -z[1] / n]; },
      d: function (z) { var q = mul(z, z), n = q[0] * q[0] + q[1] * q[1]; return [-q[0] / n, q[1] / n]; },
      bereich: [0.4, 1.6, -0.6, 0.6], bild: [1.3, 0, 1.42], start: [0.9, 0.3] },
    { name: "z̄ (Spiegelung)", f: function (z) { return [z[0], -z[1]]; }, d: null,
      bereich: [0, 1.6, 0, 1.6], bild: [0.8, -0.8, 0.95], start: [0.8, 0.5] }
  ];

  /* Umriss eines kleinen F in Einheiten (Ursprung in der Mitte) */
  var F_UMRISS = [[0.3, 0.15], [0.44, 0.15], [0.44, 0.45], [0.66, 0.45], [0.66, 0.58], [0.44, 0.58],
    [0.44, 0.72], [0.72, 0.72], [0.72, 0.85], [0.3, 0.85]].map(function (p) { return [p[0] - 0.5, p[1] - 0.5]; });

  function netzbild(fig) {
    var z = { k: 0, z0: FUNKTIONEN[0].start.slice() };
    var teil = geruest(fig);
    var lage = null;
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Links ein Gitter in der z-Ebene mit einem verschiebbaren Punkt und einem kleinen Buchstaben F, rechts das Bild von Gitter und Buchstabe unter der gewählten komplexen Funktion.",
      function (b) {
        if (b >= 560) return Math.min((b - 70) / 2, 330) + 36;
        return 2 * Math.min(b - 16, 330) + 64;
      }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Funktion", "Funktion wählen",
      FUNKTIONEN.map(function (f) { return f.name; }),
      function (i) { z.k = i; z.z0 = FUNKTIONEN[i].start.slice(); markiere(knoepfe, i); zeichnen(); });
    markiere(knoepfe, 0);
    var werte = werteLeiste(teil.bedienung, [["z0", "Punkt z₀"], ["abl", "Ableitung f′(z₀)"], ["dreh", "Drehstreckung"]]);

    /* Punkt z₀ per Tippen/Ziehen im linken Feld */
    var zieht = false;
    function ausEreignis(e) {
      if (!lage) return false;
      var q = flaeche.svg.getBoundingClientRect();
      var px = (e.clientX - q.left) * flaeche.b / q.width, py = (e.clientY - q.top) * flaeche.h / q.height;
      if (px < lage.x0 - 10 || px > lage.x0 + lage.P + 10 || py < lage.y0 - 10 || py > lage.y0 + lage.P + 10) return false;
      var B = FUNKTIONEN[z.k].bereich;
      var x = lage.inX(px), y = lage.inY(py);
      z.z0 = [Math.round(begrenze(x, B[0], B[1]) * 100) / 100, Math.round(begrenze(y, B[2], B[3]) * 100) / 100];
      zeichnen();
      return true;
    }
    flaeche.svg.classList.add("neu-beim-ziehen");   // Finger auf dem Griff: siehe zeichenflaeche() in interaktiv.js
    flaeche.svg.addEventListener("pointerdown", function (e) {
      if (ausEreignis(e) === true) {
        zieht = true;
        if (flaeche.svg.setPointerCapture) flaeche.svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      }
    });
    flaeche.svg.addEventListener("pointermove", function (e) { if (zieht) ausEreignis(e); });
    function los() { zieht = false; }
    flaeche.svg.addEventListener("pointerup", los);
    flaeche.svg.addEventListener("pointercancel", los);

    function zk(w) {
      var re = Math.abs(w[0]) < 0.005 ? 0 : w[0], im = Math.abs(w[1]) < 0.005 ? 0 : w[1];
      if (im === 0) return zahl(re, 2);
      if (re === 0) return (im < 0 ? "−" : "") + zahl(Math.abs(im), 2) + " i";
      return zahl(re, 2) + (im > 0 ? " + " : " − ") + zahl(Math.abs(im), 2) + " i";
    }

    function zeichnen() {
      var Fl = flaeche, Bb = Fl.b, fn = FUNKTIONEN[z.k], B = fn.bereich;
      Fl.leeren();
      var breit = Bb >= 560, P, xl, yl, xr, yr;
      if (breit) { P = Math.min((Bb - 70) / 2, 330); xl = (Bb - 2 * P - 54) / 2; yl = 26; xr = xl + P + 54; yr = 26; }
      else { P = Math.min(Bb - 16, 330); xl = (Bb - P) / 2; yl = 24; xr = xl; yr = P + 56; }

      /* linkes Feld: quadratischer Rahmen um das Rechteck */
      var mx = (B[0] + B[1]) / 2, my = (B[2] + B[3]) / 2;
      var hl = Math.max(B[1] - B[0], B[3] - B[2]) / 2 * 1.12;
      var SL = P / (2 * hl);
      function LX(x) { return xl + P / 2 + (x - mx) * SL; }
      function LY(y) { return yl + P / 2 - (y - my) * SL; }
      lage = { x0: xl, y0: yl, P: P,
        inX: function (px) { return mx + (px - xl - P / 2) / SL; },
        inY: function (py) { return my - (py - yl - P / 2) / SL; } };
      /* rechtes Feld */
      var cx = fn.bild[0], cy = fn.bild[1], hr = fn.bild[2], SR = P / (2 * hr);
      function RX(u) { return xr + P / 2 + (u - cx) * SR; }
      function RY(v) { return yr + P / 2 - (v - cy) * SR; }

      var nr = I.neueNr(), defs = s("defs", null, Fl.svg);
      [["l", xl, yl], ["r", xr, yr]].forEach(function (a) {
        var cp = s("clipPath", { id: "nb-" + a[0] + nr }, defs);
        s("rect", { x: a[1], y: a[2], width: P, height: P }, cp);
        s("rect", { "class": "gitter", x: a[1], y: a[2], width: P, height: P, fill: "none" }, Fl.svg);
      });
      var gl = s("g", { "clip-path": "url(#nb-l" + nr + ")" }, Fl.svg);
      var gr = s("g", { "clip-path": "url(#nb-r" + nr + ")" }, Fl.svg);

      /* Achsen, wo sichtbar */
      s("line", { "class": "achse", x1: xl, y1: LY(0), x2: xl + P, y2: LY(0) }, gl);
      s("line", { "class": "achse", x1: LX(0), y1: yl, x2: LX(0), y2: yl + P }, gl);
      s("line", { "class": "achse", x1: xr, y1: RY(0), x2: xr + P, y2: RY(0) }, gr);
      s("line", { "class": "achse", x1: RX(0), y1: yr, x2: RX(0), y2: yr + P }, gr);

      /* Gitter und Bild: 9 Linien je Richtung */
      var n = 8, m = 80, i, j;
      for (i = 0; i <= n; i++) {
        var y = B[2] + (B[3] - B[2]) * i / n, x = B[0] + (B[1] - B[0]) * i / n;
        var wa = [], wb = [], sa = [], sb = [];
        for (j = 0; j <= m; j++) {
          var xx = B[0] + (B[1] - B[0]) * j / m, yy = B[2] + (B[3] - B[2]) * j / m;
          wa.push([LX(xx), LY(y)]);
          var w1 = fn.f([xx, y]); wb.push([RX(w1[0]), RY(w1[1])]);
          sa.push([LX(x), LY(yy)]);
          var w2 = fn.f([x, yy]); sb.push([RX(w2[0]), RY(w2[1])]);
        }
        s("polyline", { "class": "kurve blau duenn", points: linienzug(wa) }, gl);
        s("polyline", { "class": "kurve blau duenn", points: linienzug(wb) }, gr);
        s("polyline", { "class": "kurve kupfer duenn", points: linienzug(sa) }, gl);
        s("polyline", { "class": "kurve kupfer duenn", points: linienzug(sb) }, gr);
      }

      /* kleines F um z₀ (Kanten fein unterteilt, damit das Bild exakt ist) */
      var gr0 = 0.4 * hl, z0 = z.z0;
      var links = [], rechts = [];
      for (i = 0; i < F_UMRISS.length; i++) {
        var p = F_UMRISS[i], q = F_UMRISS[(i + 1) % F_UMRISS.length];
        for (j = 0; j < 6; j++) {
          var px = z0[0] + gr0 * (p[0] + (q[0] - p[0]) * j / 6), py = z0[1] + gr0 * (p[1] + (q[1] - p[1]) * j / 6);
          links.push([LX(px), LY(py)]);
          var w = fn.f([px, py]); rechts.push([RX(w[0]), RY(w[1])]);
        }
      }
      s("polygon", { "class": "figur", points: linienzug(links) }, Fl.svg);
      s("polygon", { "class": "figur", points: linienzug(rechts) }, gr);
      var w0 = fn.f(z0);
      s("circle", { "class": "griff", cx: LX(z0[0]), cy: LY(z0[1]), r: 15 }, Fl.svg);
      s("circle", { "class": "punkt", cx: LX(z0[0]), cy: LY(z0[1]), r: 3.5 }, Fl.svg);
      s("circle", { "class": "punkt", cx: RX(w0[0]), cy: RY(w0[1]), r: 3.5 }, gr);

      /* Beschriftung */
      txt(Fl.svg, xl + 4, yl - 8, "z-Ebene: Punkt ziehen", "klein");
      txt(Fl.svg, xr + 4, yr - 8, "Bild w = " + fn.name.split(" ")[0], "klein");
      if (breit) {
        I.pfeil(Fl.svg, xl + P + 10, yl + P / 2, xr - 10, yl + P / 2);
        txt(Fl.svg, (xl + P + xr) / 2, yl + P / 2 - 8, "f", "halo", "middle");
      }

      /* Werte und Status */
      werte.z0.textContent = zk(z0);
      var st;
      if (!fn.d) {
        werte.abl.textContent = "existiert nicht";
        werte.dreh.textContent = "Spiegelung";
        st = "Die Spiegelung erhält die rechten Winkel des Gitters, aber das F ist seitenverkehrt. Eine Spiegelung ist keine Drehstreckung, deshalb ist z̄ nirgends komplex differenzierbar.";
      } else {
        var d = fn.d(z0), betrag = Math.hypot(d[0], d[1]);
        werte.abl.textContent = zk(d);
        if (betrag < 0.02) {
          werte.dreh.textContent = "keine (f′ = 0)";
          st = "Hier ist f′(z₀) = 0: Das F wird zusammengequetscht, und Winkel am Punkt verdoppeln sich. Aus dem rechten Winkel zwischen den beiden Achsen wird eine gerade Linie. An dieser einen Stelle ist z² nicht winkeltreu.";
        } else {
          var grad = Math.atan2(d[1], d[0]) * 180 / Math.PI;
          werte.dreh.textContent = "× " + zahl(betrag, 2) + ", " + zahl(grad, 0) + "°";
          if (z.k === 0) st = "Das F wird um " + zahl(grad, 0) + "° gedreht und um den Faktor " + zahl(betrag, 2) + " gestreckt" + (betrag < 1 ? ". Exakt gilt das nur für ein winziges F, so nah an 0 wird dieses hier sichtbar verzerrt." : ", aber kaum verzerrt.") + " Die Gitterlinien werden zu Parabeln, die sich weiter rechtwinklig kreuzen. Ziehe den Punkt in die Ecke bei 0.";
          else if (z.k === 1) st = "eᶻ streckt um eˣ = " + zahl(betrag, 2) + " und dreht um y (hier " + zahl(grad, 0) + "°). Waagrechte Linien werden zu Strahlen, senkrechte zu Kreisbögen; beide Scharen kreuzen sich rechtwinklig.";
          else st = "1/z macht aus Geraden, die nicht durch 0 gehen, Bögen von Kreisen durch den Nullpunkt. Das F wird um den Faktor 1/|z₀|² = " + zahl(betrag, 2) + " gestreckt und um " + zahl(grad, 0) + "° gedreht; es bleibt lesbar, nicht gespiegelt.";
        }
      }
      teil.status.textContent = st;
    }

    zeichnen();
  }

  I.modell("netzbild", netzbild);
})(window.Interaktiv);
