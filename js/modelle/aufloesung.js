/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/aufloesung.html
   =========================================================================
   Modelle: zweipunkte.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/aufloesung.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* Feld eines Punktes hinter einer Kreisöffnung: 2 J1(x)/x.
     J1 über die Integraldarstellung J1(x) = (1/π) ∫0^π cos(τ − x sin τ) dτ,
     einmal als Tabelle (x von 0 bis 40 in Schritten 0,02), danach linear
     interpoliert. */
  var TAB_SCHRITT = 0.02, TAB_MAX = 40, TAB = null;
  function baueTabelle() {
    var n = Math.round(TAB_MAX / TAB_SCHRITT), t = new Float64Array(n + 2);
    var K = 200;
    t[0] = 1;
    for (var i = 1; i <= n + 1; i++) {
      var x = i * TAB_SCHRITT, sum = 0;
      for (var k = 0; k < K; k++) {
        var tau = (k + 0.5) * Math.PI / K;
        sum += Math.cos(tau - x * Math.sin(tau));
      }
      var j1 = sum / K;              // (1/π)·(π/K)·Σ
      t[i] = 2 * j1 / x;
    }
    TAB = t;
  }
  function airyFeld(x) {             // x = π D sinθ / λ, gerade Funktion
    if (!TAB) baueTabelle();
    x = Math.abs(x);
    if (x >= TAB_MAX) return 0;
    var p = x / TAB_SCHRITT, i = Math.floor(p), r = p - i;
    return TAB[i] * (1 - r) + TAB[i + 1] * r;
  }

  /* =======================================================================
     MODELL: ZWEIPUNKTE  (optik/aufloesung)
     Zwei gleich helle Punkte im Winkelabstand a (in Einheiten von λ/D),
     bei u = ±a/2. Feld je Punkt: A(π r), r = Abstand in λ/D.
       inkohärent:       I = A1² + A2²
       kohärent gleich:  I = (A1 + A2)²
       kohärent gegen:   I = (A1 − A2)²
     ======================================================================= */
  function zweipunkte(fig) {
    var ABST = [0.6, 0.95, 1.22, 1.6, 2.2];
    var ABST_TEXT = ["0,6", "0,95", "1,22", "1,6", "2,2"];
    var ART = ["inkohärent", "kohärent, gleichphasig", "kohärent, gegenphasig"];
    var z = { a: 2, art: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Bild zweier Lichtpunkte hinter einer runden Öffnung und Intensität entlang ihrer Verbindungslinie",
      function (b) { return Math.round(Math.min(3 * (b - 28) / 6.4 + 215, 540)); }, zeichne);

    var knA = auswahl(teil.bedienung, "Abstand in λ/D", "Abstand der beiden Punkte in Einheiten von Wellenlänge durch Öffnungsdurchmesser",
      ABST_TEXT, function (i) { z.a = i; zeichne(); });
    var knL = auswahl(teil.bedienung, "Licht", "Art des Lichts", ART,
      function (i) { z.art = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["mitte", "Mitte im Vergleich zum Gipfel"], ["getrennt", "zwei Punkte erkennbar?"]
    ]);

    function intens(u, v, a, art) {      // u, v in λ/D
      var r1 = Math.sqrt((u + a / 2) * (u + a / 2) + v * v);
      var r2 = Math.sqrt((u - a / 2) * (u - a / 2) + v * v);
      var A1 = airyFeld(Math.PI * r1), A2 = airyFeld(Math.PI * r2);
      if (art === 0) return A1 * A1 + A2 * A2;
      if (art === 1) return (A1 + A2) * (A1 + A2);
      return (A1 - A2) * (A1 - A2);
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var a = ABST[z.a], art = z.art;
      markiere(knA, z.a); markiere(knL, z.art);
      f.leeren();
      var g = s("g", null, f.svg);

      var li = 14, re = B - 14;
      var umax = 3.2;
      var sk = (re - li) / (2 * umax);          // Pixel pro λ/D
      var cx = (li + re) / 2;
      function X(u) { return cx + u * sk; }

      /* Profil zuerst berechnen (für Normierung) */
      var n = Math.max(400, Math.round((re - li) * 2));
      var prof = [], i1 = [], i2 = [], imax = 0;
      for (var i = 0; i <= n; i++) {
        var u = -umax + 2 * umax * i / n;
        var w = intens(u, 0, a, art);
        prof.push([u, w]);
        var e1 = airyFeld(Math.PI * Math.abs(u + a / 2)), e2 = airyFeld(Math.PI * Math.abs(u - a / 2));
        i1.push(e1 * e1); i2.push(e2 * e2);
        if (w > imax) imax = w;
      }

      /* Bild oben: Raster aus kleinen Rechtecken */
      var bildH = Math.round(H - 215);
      var zelle = B < 420 ? 3 : 4;
      var spalten = Math.floor((re - li) / zelle), zeilen = Math.floor(bildH / zelle);
      var x0 = cx - spalten * zelle / 2, y0 = 8;
      var bild = s("g", null, g);
      for (var zi = 0; zi < zeilen; zi++) {
        var vv = (zi + 0.5 - zeilen / 2) * zelle / sk;
        for (var sp = 0; sp < spalten; sp++) {
          var uu = (x0 + (sp + 0.5) * zelle - cx) / sk;
          var wert = intens(uu, vv, a, art) / imax;
          if (wert < 0.01) continue;
          var op = 0.95 * Math.pow(wert, 0.8);
          s("rect", { "class": "flaeche", x: (x0 + sp * zelle).toFixed(1), y: (y0 + zi * zelle).toFixed(1),
            width: zelle + 0.3, height: zelle + 0.3, style: "fill-opacity:" + op.toFixed(2) }, bild);
        }
      }

      /* Profil unten */
      var ob = y0 + bildH + 28, un = H - 30;
      function Y(v) { return un - v / imax * (un - ob); }
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      for (var m = -3; m <= 3; m++) {
        s("line", { "class": "achse", x1: X(m), y1: un, x2: X(m), y2: un + 4 }, g);
        txt(g, X(m), un + 17, m === 0 ? "0" : (m < 0 ? "−" : "") + Math.abs(m), "klein", "middle");
      }
      var p1 = [], p2 = [], ps = [];
      for (i = 0; i <= n; i++) {
        p1.push(X(prof[i][0]).toFixed(1) + "," + Y(i1[i]).toFixed(1));
        p2.push(X(prof[i][0]).toFixed(1) + "," + Y(i2[i]).toFixed(1));
        ps.push(X(prof[i][0]).toFixed(1) + "," + Y(prof[i][1]).toFixed(1));
      }
      s("polyline", { "class": "kurve schwach", points: p1.join(" "), fill: "none" }, g);
      s("polyline", { "class": "kurve schwach", points: p2.join(" "), fill: "none" }, g);
      s("polyline", { "class": "kurve blau", points: ps.join(" "), fill: "none", style: "stroke-width:1.8" }, g);
      /* Lage der Punkte markieren */
      [-a / 2, a / 2].forEach(function (q) {
        s("line", { "class": "hilfslinie", x1: X(q), y1: ob - 6, x2: X(q), y2: un }, g);
      });
      txt(g, li, ob - 12, "Intensität über dem Winkel in λ/D", "klein", "start");

      /* Kennzahlen: Mitte gegen Gipfel */
      var mitte = intens(0, 0, a, art);
      var verh = mitte / imax;
      werte.mitte.textContent = zahl(100 * verh, 1) + " %";
      var getrennt;
      if (art === 2) getrennt = "ja, dunkle Linie";
      else if (verh > 0.999) getrennt = "nein";
      else if (verh > 0.95) getrennt = "kaum";
      else getrennt = "ja";
      werte.getrennt.textContent = getrennt;

      var satz;
      if (art === 0) {
        if (z.a === 0) satz = "Die beiden Scheibchen überlappen fast ganz. Es entsteht ein einziger, etwas längerer Fleck ohne Senke.";
        else if (z.a === 1) satz = "Sparrow-Abstand: Die Senke ist gerade verschwunden, die Kuppe in der Mitte ist flach. Der Fleck ist nicht mehr rund, man ahnt zwei Punkte.";
        else if (z.a === 2) satz = "Rayleigh-Abstand: Das Maximum des einen Scheibchens liegt im ersten Minimum des anderen. Die Mitte fällt auf 73,5 % ab, man erkennt zwei Punkte.";
        else satz = "Die Scheibchen sind deutlich getrennt, die Senke zwischen ihnen ist tief.";
      } else if (art === 1) {
        satz = "Gleichphasig kohärent addieren sich die Felder. In der Mitte verstärken sie sich, darum " +
          (verh > 0.999 ? "ist die Mitte am hellsten und die Punkte verschmelzen, obwohl sie inkohärent bei diesem Abstand " +
            (a >= 1.5 ? "klar getrennt wären." : a >= 1.2 ? "gerade getrennt wären." : (a >= 0.95 ? "gerade unterscheidbar wären." : "auch nicht getrennt wären.")) :
            "ist die Senke weniger tief als bei inkohärentem Licht.");
      } else {
        satz = "Gegenphasig kohärent löschen sich die Felder in der Mitte immer aus. Eine dunkle Linie trennt die Punkte bei jedem Abstand" +
          (a < 1.5 ? "; die beiden hellen Stellen liegen aber weiter außen als die Punkte selbst. Den wahren Abstand kann man so nicht ablesen." : ".");
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("zweipunkte", zweipunkte);
})(window.Interaktiv);
