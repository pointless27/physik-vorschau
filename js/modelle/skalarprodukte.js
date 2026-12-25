/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/skalarprodukte.html
   =========================================================================
   Modelle: zerlegen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/skalarprodukte.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, werteLeiste = I.werteLeiste,
      geruest = I.geruest, regler = I.regler, saeulen = I.saeulen;

  /* =======================================================================
     MODELL: ZERLEGEN  (lineare-algebra/skalarprodukte)
     Gezupfte Saite der Länge 1, an der Stelle p auf die Höhe 1 gezogen
     (Dreieck). Ihre Koordinaten in der Orthogonalbasis sin(nπx) sind
       b_n = ⟨f, sin(nπx)⟩ / ⟨sin, sin⟩ = 2 sin(nπp) / (n²π² p(1 − p)).
     Oben: Dreieck (grau) und Teilsumme der ersten N Glieder (rot).
     Unten: Säulen b_1 … b_10, die ersten N blau, der Rest grau.
     Energieanteil der ersten N Schwingungsformen über Parseval:
       Σ n² b_n² = 2 / (π² p(1 − p)).
     ======================================================================= */
  var NMAX = 10;

  function koeff(n, p) {
    return 2 * Math.sin(n * Math.PI * p) / (n * n * Math.PI * Math.PI * p * (1 - p));
  }

  function zerlegen(fig) {
    var z = { p: 0.2, N: 3 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Oben die dreieckige Form einer gezupften Saite und ihre Näherung aus N Sinusformen, unten Säulen der Anteile b1 bis b10",
      function (b) { return Math.min(b * 0.62, 330); }, zeichnen);
    regler(teil.regler, { name: "Zupfstelle", min: 0.1, max: 0.5, schritt: 0.05, wert: z.p,
      anzeige: function (w) { return "p = " + zahl(w, 2) + " L"; } },
      function (w) { z.p = Math.round(w * 100) / 100; zeichnen(); });
    regler(teil.regler, { name: "Anzahl der Sinusformen", min: 1, max: NMAX, schritt: 1, wert: z.N,
      anzeige: function (w) { return "N = " + zahl(w, 0); } },
      function (w) { z.N = Math.round(w); zeichnen(); });
    var werte = werteLeiste(teil.bedienung,
      [["b1", "Anteil des Grundtons b₁"], ["energie", "Energie in den ersten N"], ["fehlt", "fehlende Formen bis n = 10"]]);

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var p = z.p, N = z.N, n, k;
      var rand = 18, hOben = H * 0.52;
      /* oberes Feld: x von 0 bis 1, y von −0,25 bis 1,15 */
      function X(x) { return Math.round((rand + x * (B - 2 * rand)) * 10) / 10; }
      function Y(y) { return Math.round((hOben - 8 - (y + 0.2) / 1.35 * (hOben - 22)) * 10) / 10; }
      s("line", { "class": "achse", x1: X(0), y1: Y(0), x2: X(1), y2: Y(0) }, Fl.svg);
      s("circle", { "class": "punkt", cx: X(0), cy: Y(0), r: 3 }, Fl.svg);
      s("circle", { "class": "punkt", cx: X(1), cy: Y(0), r: 3 }, Fl.svg);
      s("polyline", { "class": "kurve schwach", fill: "none",
        points: linienzug([[X(0), Y(0)], [X(p), Y(1)], [X(1), Y(0)]]) }, Fl.svg);
      var b = [], pkt = [], x, y;
      for (n = 1; n <= NMAX; n++) b.push(koeff(n, p));
      for (k = 0; k <= 200; k++) {
        x = k / 200; y = 0;
        for (n = 1; n <= N; n++) y += b[n - 1] * Math.sin(n * Math.PI * x);
        pkt.push([X(x), Y(y)]);
      }
      s("polyline", { "class": "kurve kupfer", fill: "none", points: linienzug(pkt) }, Fl.svg);
      txt(Fl.svg, X(p), Y(1) - 8, "gezupft bei p", "klein halo", "middle");

      /* unteres Feld: Säulen */
      var yNull = hOben + (H - hOben) * 0.55, skala = (H - hOben) * 0.5 / 0.85;
      var spalte = (B - 2 * rand) / NMAX;
      var liste = b.map(function (wert, i) {
        return { name: String(i + 1), wert: wert, klasse: i < N ? "" : "grau" };
      });
      saeulen(Fl.svg, rand, yNull, spalte, skala, liste, H - 4);

      /* Werte */
      var gesamt = 2 / (Math.PI * Math.PI * p * (1 - p)), teilE = 0, fehlt = [];
      for (n = 1; n <= NMAX; n++) {
        if (n <= N) teilE += n * n * b[n - 1] * b[n - 1];
        if (Math.abs(b[n - 1]) < 1e-9) fehlt.push(n);
      }
      werte.b1.textContent = zahl(b[0], 3) + " h";
      werte.energie.textContent = zahl(100 * teilE / gesamt, 1) + " %";
      werte.fehlt.textContent = fehlt.length ? fehlt.join(", ") : "keine";

      var st;
      if (fehlt.length) {
        st = "Gezupft bei " + zahl(p, 2) + " L: Dort " + (fehlt.length > 1 ? "haben die Schwingungsformen " + fehlt.join(", ") : "hat die " + fehlt[0] + ". Schwingungsform") +
          " einen Knoten. Das Skalarprodukt der Saitenform mit " + (fehlt.length > 1 ? "ihnen ist null, sie fehlen" : "ihr ist null, sie fehlt") + " im Klang.";
      } else {
        st = "Bei p = " + zahl(p, 2) + " L fehlt bis zur 10. Schwingungsform keine. Jede Säule ist bis auf einen festen Faktor das Skalarprodukt der Saitenform mit einer Sinusform.";
      }
      if (N >= 6 && N * p > 0.99) st += " Mit " + N + " Gliedern liegt die rote Kurve fast auf dem Dreieck; nur die Spitze rundet sie ab.";
      teil.status.textContent = st;
    }
    zeichnen();
  }

  I.modell("zerlegen", zerlegen);
})(window.Interaktiv);
