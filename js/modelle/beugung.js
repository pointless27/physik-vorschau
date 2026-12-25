/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/beugung.html
   =========================================================================
   Modelle: gitter.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/beugung.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: GITTER  (optik/beugung)
     N Spalte der Breite b im Abstand d, Fraunhofer, senkrechter Einfall.
     Aufgetragen über u = d sinθ / λ (Ordnung), normiert auf N²·I_s:
       I/(N² I_s) = sinc²(π u b/d) · [sin(N π u) / (N sin(π u))]²
     Bei N = 1 bleibt nur die Einzelspalt-Funktion (Achse dann in
     Einheiten von λ/d mit demselben b).
     ======================================================================= */
  function gitter(fig) {
    var einfach = fig.hasAttribute("data-einfach");   // Fassung für „Verstehen“: Alltagsnamen, weniger Knöpfe
    var ANZAHL = [1, 2, 3, 5, 10, 30];
    var VERH = [2, 3, 5];
    var z = { n: 3, v: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Beugungsintensität hinter N Spalten über dem Beugungswinkel",
      function (b) { return Math.round(begrenze(b * 0.45, 210, 280)); }, zeichne);

    var knN = auswahl(teil.bedienung, einfach ? "Spalte" : "Spalte N", "Anzahl der Spalte",
      ANZAHL.map(String), function (i) { z.n = i; zeichne(); });
    var knV = einfach ? [] : auswahl(teil.bedienung, "Abstand d", "Spaltabstand in Spaltbreiten",
      VERH.map(function (v) { return v + " b"; }), function (i) { z.v = i; zeichne(); });
    var werte = einfach ? { haupt: {}, neben: {}, breite: {} } : werteLeiste(teil.bedienung, [
      ["haupt", "Hauptmaxima bei"], ["neben", "Nebenmaxima dazwischen"], ["breite", "Breite eines Hauptmaximums"]
    ]);

    function sinc2(x) { return Math.abs(x) < 1e-9 ? 1 : Math.pow(Math.sin(x) / x, 2); }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var N = ANZAHL[z.n], dv = VERH[z.v];
      markiere(knN, z.n); markiere(knV, z.v);
      f.leeren();
      var g = s("g", null, f.svg);
      var li = 14, re = B - 14, ob = 14, un = H - 28;
      var umax = 3.6;
      function X(u) { return li + (u + umax) / (2 * umax) * (re - li); }
      function Y(v) { return un - v * (un - ob); }

      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      for (var m = -3; m <= 3; m++) {
        s("line", { "class": "achse", x1: X(m), y1: un, x2: X(m), y2: un + 4 }, g);
        if (!einfach) txt(g, X(m), un + 17, m === 0 ? "0" : (m > 0 ? "" : "−") + Math.abs(m) + (B > 420 ? " λ/d" : ""), "klein", "middle");
      }

      var n = Math.max(1200, Math.round((re - li) * 4));
      var pk = [], ph = [];
      for (var i = 0; i <= n; i++) {
        var u = -umax + 2 * umax * i / n;
        var huelle = sinc2(Math.PI * u / dv);
        var sn = Math.sin(Math.PI * u);
        var fak = Math.abs(sn) < 1e-9 ? 1 : Math.pow(Math.sin(N * Math.PI * u) / (N * sn), 2);
        pk.push(X(u).toFixed(1) + "," + Y(huelle * fak).toFixed(1));
        ph.push(X(u).toFixed(1) + "," + Y(huelle).toFixed(1));
      }
      if (N > 1) s("polyline", { "class": "kurve kupfer", points: ph.join(" "), fill: "none", style: "stroke-dasharray:5 4" }, g);
      s("polyline", { "class": "kurve blau", points: pk.join(" "), fill: "none", style: "stroke-width:1.6" }, g);
      if (einfach) {
        txt(g, X(0), un + 17, "geradeaus", "klein", "middle");
        txt(g, li, un + 17, "← links", "klein");
        txt(g, re, un + 17, "rechts →", "klein", "end");
      }
      if (N > 1) txt(g, re, ob + 10, einfach ? "zum Vergleich: ein Spalt" : "Hüllkurve: ein Spalt", "klein kupfer halo", "end");

      if (N === 1) {
        werte.haupt.textContent = "nur eins, θ = 0";
        werte.neben.textContent = "–";
        werte.breite.textContent = "sin θ = ± λ/b";
      } else {
        werte.haupt.textContent = "d sin θ = m λ";
        werte.neben.textContent = String(N - 2);
        werte.breite.textContent = "sin θ = ± λ/(" + N + " d)";
      }

      var satz;
      if (N === 1) {
        satz = "Ein einzelner Spalt der Breite b: breites Hauptmaximum bis sin θ = ±λ/b, außen schwache Nebenmaxima.";
      } else if (N === 2) {
        satz = "Doppelspalt: Kosinusförmige Streifen im Abstand λ/d, ihre Höhe folgt der Einzelspalt-Hüllkurve.";
      } else {
        satz = N + " Spalte: Die Hauptmaxima bei d sin θ = m λ bleiben an derselben Stelle, sind aber " +
          zahl(N / 2, N % 2 ? 1 : 0) + "-mal schmaler als beim Doppelspalt; " +
          (N === 3 ? "dazwischen liegt 1 kleines Nebenmaximum." : "dazwischen liegen " + (N - 2) + " kleine Nebenmaxima.");
      }
      var fehlt = [];
      for (var k = 1; k <= 3; k++) if (k % dv === 0) fehlt.push(k);
      if (N > 1 && fehlt.length) satz += " Die " + fehlt.join(". und ") + ". Ordnung fehlt, weil dort die Einzelspalt-Hüllkurve null ist.";
      if (einfach) {
        satz = N === 1 ? "Ein einziger Spalt gibt ein breites, verwaschenes Licht."
          : N === 2 ? "Zwei Spalte: Aus dem breiten Licht werden Streifen, hell und dunkel im Wechsel."
          : N < 10 ? "Mehr Spalte: Die hellen Stellen bleiben am selben Ort, werden aber schmaler."
          : "Viele Spalte: Übrig bleiben scharfe Linien. Weil jede Farbe ihre Linien an anderen Stellen hat, trennt ein Gitter die Farben.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("gitter", gitter);
})(window.Interaktiv);
