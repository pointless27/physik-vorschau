/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/pdgl/fourier-methode.html
   =========================================================================
   Modelle: dreigleichungen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/fourier-methode.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere,
      linienzug = I.linienzug;

  /* Schnelle Fouriertransformation (radix 2, an Ort und Stelle).
     richtung = −1: Hintransformation Σ u e^{−ikx}, +1: Rücktransformation
     (ohne Faktor 1/N, den ergänzt der Aufrufer). */
  function fft(re, im, richtung) {
    var n = re.length, i, j, k, m, t;
    for (i = 1, j = 0; i < n; i++) {
      var bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (m = 2; m <= n; m <<= 1) {
      var w = richtung * 2 * Math.PI / m, wr = Math.cos(w), wi = Math.sin(w);
      for (i = 0; i < n; i += m) {
        var cr = 1, ci = 0;
        for (k = 0; k < m / 2; k++) {
          var a = i + k, b = a + m / 2;
          var xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi;
          re[a] += xr; im[a] += xi;
          t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }

  /* =======================================================================
     MODELL: DREIGLEICHUNGEN  (pdgl/fourier-methode)
     Dieselbe Anfangsform, drei Gleichungen, gelöst exakt im Spektrum
     auf dem periodischen Gitter x ∈ [−128, 128), N = 4096 (dimensionslos;
     so weit, dass die kurzen Wellen des Rechtecks nicht am anderen Rand
     wieder ins Bild laufen):
       Wärme       u_t = u_xx:          û(k, t) = û₀ e^{−k² t},      t ≤ 4
       Welle       u_tt = u_xx, u_t=0:  û(k, t) = û₀ cos(k t),       t ≤ 8
       Schrödinger iψ_t = −ψ_xx/2:      ψ̂(k, t) = ψ̂₀ e^{−i k² t/2}, t ≤ 3
     Anfang: Gauß e^{−x²/2} oder Rechteck (Höhe 1, |x| < 1,5); bei
     Schrödinger mal e^{i k₀ x} mit k₀ = 1,5, damit das Paket läuft.
     Oben u (bzw. |ψ| blau, Re ψ grau) für |x| ≤ 12, Anfang gestrichelt;
     unten |û(k)| für |k| ≤ 8, relativ zum größten Wert am Anfang.
     ======================================================================= */
  function dreigleichungen(fig) {
    var N = 4096, LH = 128, DX = 2 * LH / N, K0 = 1.5;
    var GLEICHUNGEN = ["Wärmeleitung", "Wellengleichung", "Schrödinger (frei)"];
    var TMAX = [4, 8, 3];
    var z = { gl: 0, form: 0, anteil: 0.35 };
    var teil = geruest(fig);
    var xs = [], ks = [], i;
    for (i = 0; i < N; i++) {
      xs.push(-LH + i * DX);
      ks.push(2 * Math.PI / (2 * LH) * (i < N / 2 ? i : i - N));
    }

    function anfang() {
      var re = [], im = [];
      for (var j = 0; j < N; j++) {
        var x = xs[j];
        var a = z.form === 0 ? Math.exp(-x * x / 2) : (Math.abs(x) < 1.5 ? 1 : 0);
        if (z.gl === 2) { re.push(a * Math.cos(K0 * x)); im.push(a * Math.sin(K0 * x)); }
        else { re.push(a); im.push(0); }
      }
      return { re: re, im: im };
    }
    function zeit() { return z.anteil * TMAX[z.gl]; }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Oben die Lösung im Ort mit der Anfangsform gestrichelt, unten der Betrag des Spektrums mit dem Anfangsspektrum gestrichelt",
      function (b) { return Math.round(begrenze(b * 0.62, 300, 380)); }, zeichne);

    var knopfGl = auswahl(teil.bedienung, "Gleichung", "Welche Gleichung gelöst wird",
      GLEICHUNGEN, function (j) { z.gl = j; zeichne(); });
    var knopfForm = auswahl(teil.bedienung, "Anfang", "Form zur Zeit null",
      ["Gaußbuckel", "Rechteck"], function (j) { z.form = j; zeichne(); });
    regler(teil.regler, {
      name: "Zeit", min: 0, max: 1, schritt: 0.01, wert: z.anteil,
      anzeige: function (v) { return "t = " + zahl(v * TMAX[z.gl], 2); }
    }, function (v) { z.anteil = v; zeichne(); });

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knopfGl, z.gl);
      markiere(knopfForm, z.form);
      var reg = teil.regler.querySelector("output");
      if (reg) reg.textContent = "t = " + zahl(zeit(), 2);
      f.leeren();
      var g = s("g", null, f.svg);
      var t = zeit(), j;

      // Spektren
      var a0 = anfang(), spRe = a0.re.slice(), spIm = a0.im.slice();
      fft(spRe, spIm, -1);
      var re = [], im = [], betrag0 = [], betrag = [];
      for (j = 0; j < N; j++) {
        var k = ks[j], fr = 1, fi = 0;
        if (z.gl === 0) fr = Math.exp(-k * k * t);
        else if (z.gl === 1) fr = Math.cos(k * t);
        else { fr = Math.cos(k * k * t / 2); fi = -Math.sin(k * k * t / 2); }
        re.push(spRe[j] * fr - spIm[j] * fi);
        im.push(spRe[j] * fi + spIm[j] * fr);
        betrag0.push(Math.hypot(spRe[j], spIm[j]));
        betrag.push(Math.hypot(re[j], im[j]));
      }
      fft(re, im, 1);
      for (j = 0; j < N; j++) { re[j] /= N; im[j] /= N; }

      // ---- oben: Ort ----
      var links = 14, rechts = B - 14, hO = H * 0.58;
      var X = function (x) { return links + (x + 12) / 24 * (rechts - links); };
      var umin = z.gl === 1 ? -0.15 : (z.gl === 2 ? -1.15 : -0.12), umax = 1.15;
      var Y = function (u) { return 18 + (umax - u) / (umax - umin) * (hO - 30); };
      s("line", { "class": "achse", x1: links, y1: Y(0), x2: rechts, y2: Y(0) }, g);
      s("line", { "class": "hilfslinie", x1: X(0), y1: Y(umax), x2: X(0), y2: Y(umin) }, g);
      txt(g, X(0) + 4, Y(1) - 3, "1", "klein");
      s("line", { "class": "hilfslinie", x1: X(-0.3), y1: Y(1), x2: X(0.3), y2: Y(1) }, g);
      txt(g, rechts, Y(0) + 15, "x", "klein", "end");
      var p0 = [], pB = [], pR = [], hoch = 0, m0 = 0, m1 = 0, m2 = 0;
      for (j = 0; j < N; j++) {
        var x = xs[j];
        var b = Math.hypot(re[j], im[j]);
        var w = z.gl === 2 ? b : re[j];
        if (w > hoch) hoch = w;
        m0 += b * b; m1 += b * b * x; m2 += b * b * x * x;
        if (x < -12 || x > 12) continue;
        p0.push([X(x), Y(z.gl === 2 ? Math.hypot(a0.re[j], a0.im[j]) : a0.re[j])]);
        pB.push([X(x), Y(w)]);
        if (z.gl === 2) pR.push([X(x), Y(re[j])]);
      }
      s("polyline", { "class": "figur vorher", points: linienzug(p0) }, g);
      if (z.gl === 2) s("polyline", { "class": "kurve schwach", fill: "none", points: linienzug(pR) }, g);
      s("polyline", { "class": "kurve blau", fill: "none", points: linienzug(pB) }, g);
      txt(g, links, 12, z.gl === 2 ? "Ort: |ψ| (blau), Re ψ (grau)" : "Ort: u(x, t)", "klein");

      // ---- unten: Spektrum ----
      var y0 = H - 22, hU = H - hO - 44, kmax = 8, max0 = 0;
      for (j = 0; j < N; j++) if (betrag0[j] > max0) max0 = betrag0[j];
      var XK = function (k) { return links + (k + kmax) / (2 * kmax) * (rechts - links); };
      var YK = function (v) { return y0 - v / max0 * hU; };
      s("line", { "class": "achse", x1: links, y1: y0, x2: rechts, y2: y0 }, g);
      s("line", { "class": "hilfslinie", x1: XK(0), y1: y0, x2: XK(0), y2: y0 - hU - 4 }, g);
      txt(g, rechts, y0 + 15, "k", "klein", "end");
      txt(g, XK(0), y0 + 15, "0", "klein", "middle");
      txt(g, links, y0 - hU - 8, "Spektrum |û(k)|", "klein");
      var q0 = [], q = [], reihe = [];
      for (j = N / 2; j < N; j++) reihe.push(j);
      for (j = 0; j < N / 2; j++) reihe.push(j);
      reihe.forEach(function (jj) {
        var kk = ks[jj];
        if (kk < -kmax || kk > kmax) return;
        q0.push([XK(kk), YK(betrag0[jj])]);
        q.push([XK(kk), YK(betrag[jj])]);
      });
      s("polyline", { "class": "figur vorher", points: linienzug(q0) }, g);
      s("polyline", { "class": "kurve kupfer", fill: "none", points: linienzug(q) }, g);

      // ---- Status ----
      var satz;
      if (z.gl === 0) {
        satz = "t = " + zahl(t, 2) + ": Höhe " + zahl(100 * hoch, 0) + " % des Anfangs. Jede Welle klingt mit e^(−k²t) ab, die kurzen zuerst; das Spektrum wird schmal, die Form breit und glatt.";
        if (z.form === 1) satz += " Die Ecken des Rechtecks verschwinden sofort.";
      } else if (z.gl === 1) {
        satz = "t = " + zahl(t, 2) + ": Alle Wellen laufen gleich schnell. Die Form teilt sich in zwei halbe Kopien, die unverändert nach links und rechts laufen; das Spektrum bekommt Streifen, weil es die Summe zweier verschobener Kopien beschreibt.";
      } else {
        var sig = Math.sqrt(Math.max(0, m2 / m0 - (m1 / m0) * (m1 / m0)));
        satz = "t = " + zahl(t, 2) + ": Der Betrag des Spektrums bleibt exakt gleich, nur die Phasen laufen auseinander. Das Paket läuft mit der Gruppengeschwindigkeit k₀ = 1,5 und zerfließt. " +
          (z.form === 0 ? "Breite von |ψ|² jetzt " + zahl(sig, 2) + " (Anfang 0,71)." :
            "Die scharfen Kanten enthalten sehr kurze Wellen, die weit vorauslaufen.");
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("dreigleichungen", dreigleichungen);
})(window.Interaktiv);
