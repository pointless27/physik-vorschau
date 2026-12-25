/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/polarisation.html
   =========================================================================
   Modelle: wellenplatte.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/polarisation.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: WELLENPLATTE  (optik/polarisation)
     Jones-Rechnung wie auf der Seite: schnelle Achse waagerecht (x),
     Platte W = diag(1, e^{iΓ}) mit Γ = 0, π/2, π.
     Feld am festen Ort: E(t) = Re{ J e^{-iωt} }; Drehsinn aus
     S3 = 2 Im(Jx* Jy): S3 > 0 heißt rechts (δ = +π/2, Blick gegen die
     Ausbreitungsrichtung gegen den Uhrzeigersinn).
     Komplexe Zahlen als [re, im].
     ======================================================================= */
  function wellenplatte(fig) {
    var PLATTEN = ["keine", "λ/4", "λ/2"];
    var GAMMA = [0, Math.PI / 2, Math.PI];
    var EIN = ["0°", "20°", "45°", "70°", "90°", "−45°", "rechtszirkular"];
    var z = { p: 1, e: 2 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Polarisation vor und hinter einer Verzögerungsplatte, Blick gegen die Ausbreitungsrichtung",
      function (b) { return Math.round(begrenze(b * 0.5 + 12, 220, 312)); }, zeichne);

    var knP = auswahl(teil.bedienung, "Platte", "Art der Verzögerungsplatte", PLATTEN,
      function (i) { z.p = i; zeichne(); });
    var knE = auswahl(teil.bedienung, "Licht davor", "Polarisation des einfallenden Lichts", EIN,
      function (i) { z.e = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["vorher", "vor der Platte"], ["nachher", "hinter der Platte"]
    ]);

    function eingang(i) {
      if (i === 6) return [[1 / Math.SQRT2, 0], [0, 1 / Math.SQRT2]];
      var w = [0, 20, 45, 70, 90, -45][i] * Math.PI / 180;
      return [[Math.cos(w), 0], [Math.sin(w), 0]];
    }
    function mal(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }

    /* Beschreibung eines Jones-Vektors: linear (Winkel), zirkular oder elliptisch */
    function beschreibe(J) {
      var ax = J[0], ay = J[1];
      var S0 = ax[0] * ax[0] + ax[1] * ax[1] + ay[0] * ay[0] + ay[1] * ay[1];
      var S1 = ax[0] * ax[0] + ax[1] * ax[1] - ay[0] * ay[0] - ay[1] * ay[1];
      var re = ax[0] * ay[0] + ax[1] * ay[1];      // Re(Jx* Jy)
      var im = ax[0] * ay[1] - ax[1] * ay[0];      // Im(Jx* Jy)
      var S2 = 2 * re, S3 = 2 * im;
      var psi = 0.5 * Math.atan2(S2, S1) * 180 / Math.PI;
      var chi = 0.5 * Math.asin(begrenze(S3 / S0, -1, 1));
      var sinn = S3 > 0 ? "rechts" : "links";
      if (Math.abs(S3 / S0) < 1e-6) {
        var w = Math.round(psi);
        if (w === -90) w = 90;
        return "linear, " + (w > 0 ? "+" : (w < 0 ? "−" : "")) + Math.abs(w) + "°";
      }
      if (Math.abs(Math.abs(S3 / S0) - 1) < 1e-6) return "zirkular, " + sinn;
      var w2 = Math.round(psi);
      return "elliptisch, " + sinn + ", Achsen " + zahl(Math.tan(Math.abs(chi)), 2) + " : 1, große unter " +
        (w2 < 0 ? "−" : "") + Math.abs(w2) + "°";
    }

    function panel(g, cx, cy, r, J, titel, schmal) {
      s("line", { "class": "achse", x1: cx - r - 12, y1: cy, x2: cx + r + 12, y2: cy }, g);
      s("line", { "class": "achse", x1: cx, y1: cy - r - 12, x2: cx, y2: cy + r + 12 }, g);
      txt(g, cx, cy + r + 34, titel, "klein", "middle");
      var pts = [], n = 120;
      for (var k = 0; k <= n; k++) {
        var t = 2 * Math.PI * k / n;
        var c = Math.cos(t), sn = -Math.sin(t);          // e^{-it} = [cos t, −sin t]
        var ex = mal(J[0], [c, sn])[0], ey = mal(J[1], [c, sn])[0];
        pts.push([cx + r * ex, cy - r * ey]);
      }
      s("polyline", { "class": "kurve blau", points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "),
        fill: "none", style: "stroke-width:2" }, g);
      /* Drehsinn als Pfeil, nur wenn nicht linear */
      var ax = J[0], ay = J[1];
      var im = ax[0] * ay[1] - ax[1] * ay[0];
      if (Math.abs(im) > 1e-6) {
        var a = pts[8], b = pts[14];
        s("line", { "class": "kurve blau", x1: a[0], y1: a[1], x2: b[0], y2: b[1],
          "marker-end": "url(#" + fig.dataset.pfeilId + ")", style: "stroke-width:2" }, g);
      }
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knP, z.p); markiere(knE, z.e);
      f.leeren();
      if (!fig.dataset.pfeilId) fig.dataset.pfeilId = "pfeil-wp-" + I.neueNr();
      var defs = s("defs", null, f.svg);
      var mk = s("marker", { id: fig.dataset.pfeilId, viewBox: "0 0 10 10", refX: 8, refY: 5,
        markerWidth: 5, markerHeight: 5, orient: "auto" }, defs);
      s("path", { "class": "punkt blau", d: "M0 0L10 5L0 10z" }, mk);
      var g = s("g", null, f.svg);

      var Jein = eingang(z.e);
      var G = GAMMA[z.p];
      var Jaus = [Jein[0], mal(Jein[1], [Math.cos(G), Math.sin(G)])];

      var r = Math.min((B - 60) / 4 - 16, (H - 80) / 2);
      var cy = 30 + r + 12;
      txt(g, B / 2, 14, "schnelle Achse waagerecht, langsame senkrecht", "klein", "middle");
      panel(g, B * 0.25, cy, r, Jein, "vor der Platte");
      panel(g, B * 0.75, cy, r, Jaus, "hinter der Platte (" + PLATTEN[z.p] + ")");
      s("line", { "class": "hilfslinie", x1: B * 0.5, y1: 24, x2: B * 0.5, y2: H - 10 }, g);

      werte.vorher.textContent = beschreibe(Jein);
      werte.nachher.textContent = beschreibe(Jaus);

      var satz;
      var w = [0, 20, 45, 70, 90, -45][z.e];
      if (z.p === 0) satz = "Ohne Platte bleibt die Polarisation, wie sie ist.";
      else if (z.e === 6) satz = z.p === 1 ? "Die λ/4-Platte macht aus zirkularem Licht linear polarisiertes unter 45° zu den Achsen."
        : "Die λ/2-Platte kehrt den Drehsinn um: aus rechts- wird linkszirkular.";
      else if (w === 0 || w === 90) satz = "Das Licht schwingt genau längs einer Plattenachse. Es gibt nur eine Komponente, die Platte ändert nichts.";
      else if (z.p === 2) satz = "Die λ/2-Platte spiegelt die Schwingungsrichtung an der schnellen Achse: aus " + (w < 0 ? "−" : "") + Math.abs(w) + "° wird " + (w > 0 ? "−" : "") + Math.abs(w) + "°, eine Drehung um " + Math.abs(2 * w) + "°.";
      else if (Math.abs(w) === 45) satz = "Beide Komponenten sind gleich groß und um eine Viertelperiode verschoben: zirkular polarisiertes Licht.";
      else satz = "Die Komponenten sind verschieden groß und um eine Viertelperiode verschoben: eine Ellipse, deren Achsen auf den Plattenachsen liegen.";
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("wellenplatte", wellenplatte);
})(window.Interaktiv);
