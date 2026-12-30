/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/polarisation.html
   =========================================================================
   Modelle: wellenplatte, polfilter.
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

  /* =======================================================================
     MODELL: POLFILTER  (optik/polarisation, Verstehen)
     Ideale Filter, unpolarisiertes Licht I₀:
       hinter Filter 1 (0°)  I₀/2, danach Malus  I' = I cos²(Δα).
     Filter hinten bei α, auf Wunsch einer dazwischen bei β:
       I = I₀/2 · cos²β · cos²(α − β).   Probe: α = 90°, β = 45° → I₀/8.
     ======================================================================= */
  function polfilter(fig) {
    var z = { a: 0, b: 45, mitte: false };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Dreh den hinteren Filter, bis alles dunkel ist. Hol dann wieder Licht zurück, ohne ihn anzufassen.");
    var flaeche = zeichenflaeche(teil.buehne, null, "Licht läuft durch zwei oder drei drehbare Polfilter auf einen Schirm",
      function (b) { return b < 560 ? 180 : 240; }, zeichne);
    var wahl = auswahl(teil.bedienung, "Dazwischen", "Dritter Filter in der Mitte", ["nichts", "dritter Filter"], function (i) { z.mitte = i === 1; neu(); });
    I.regler(teil.regler, { name: "Hinterer Filter", min: 0, max: 180, schritt: 5, wert: 0, anzeige: function (v) { return v + "°"; } }, function (v) { z.a = v; neu(); });
    I.regler(teil.regler, { name: "Mittlerer Filter", min: 0, max: 180, schritt: 5, wert: 45, anzeige: function (v) { return v + "°"; } }, function (v) { z.b = v; neu(); });
    var werte = werteLeiste(teil.bedienung, [["I1", "Nach dem ersten Filter"], ["I", "Auf dem Schirm"]]);

    function c2(g) { return Math.pow(Math.cos(g * Math.PI / 180), 2); }
    function hell() { return 0.5 * (z.mitte ? c2(z.b) * c2(z.a - z.b) : c2(z.a)); }
    function neu() {
      zeichne();
      var h = hell();
      if (z.a === 90 && z.mitte && h > 0.02) aufgabe.geschafft("Ein Filter mehr, und es wird heller: " + zahl(h * 100, 1) + " Prozent kommen an. Der mittlere Filter dreht die Schwingungsrichtung, und so passt wieder ein Teil durch den letzten. " +
        (h > 0.124 ? "Mehr geht mit drei Filtern nicht." : "Bei welchem Winkel wird es am hellsten?"));
      else if (h < 0.0005) aufgabe.hinweis(z.mitte ? "Dunkel. Dreh jetzt den mittleren Filter." : "Dunkel. Und nun Licht zurückholen, ohne den hinteren Filter zu drehen.");
      else aufgabe.hinweis("");
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h, g = f.svg, i;
      if (!B || !werte) return;
      markiere(wahl, z.mitte ? 1 : 0);
      f.leeren();
      var y = H / 2 - 4, r = B < 560 ? B * 0.085 : 62, xs = [B * 0.2, B * 0.46, B * 0.72], xE = B - 24;
      var stufen = [[0, xs[0], 1, null], [xs[0], z.mitte ? xs[1] : xs[2], 0.5, 0]];
      if (z.mitte) stufen.push([xs[1], xs[2], 0.5 * c2(z.b), z.b]);
      stufen.push([xs[2], xE, hell(), z.a]);
      stufen.forEach(function (t) {
        s("rect", { "class": "strahlband", x: t[0], y: y - 11, width: t[1] - t[0], height: 22, "fill-opacity": (0.95 * Math.sqrt(t[2])).toFixed(3) }, g);
      });
      /* Schwingungsrichtung: Doppelstriche im Strahl, Länge ~ Amplitude */
      stufen.forEach(function (t, k) {
        var frei0 = k ? t[0] + r : 0, frei1 = t[1] - (t[1] === xE ? 0 : r), x = (frei0 + frei1) / 2, L = Math.min(r * 0.6, (frei1 - frei0) / 2 - 2), a;
        if (t[2] < 0.001) return;
        if (t[3] === null) for (a = 0; a < 180; a += 45) strich(x, a, L);
        else strich(x, t[3], L * Math.sqrt(t[2] * 2));
      });
      function strich(x, a, L) {
        var w = a * Math.PI / 180, dx = L * Math.sin(w), dy = -L * Math.cos(w);
        s("line", { "class": "kurve", x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy }, g);
      }
      filter(xs[0], 0, "0°"); if (z.mitte) filter(xs[1], z.b, z.b + "°"); filter(xs[2], z.a, z.a + "°");
      function filter(x, a, name) {
        s("circle", { "class": "flaeche", cx: x, cy: y, r: r }, g);
        var gr = s("g", { transform: "rotate(" + a + " " + x + " " + y + ")" }, g), n = 4;
        for (i = -n; i <= n; i++) { var o = i * r / (n + 1), q = Math.sqrt(r * r - o * o); s("line", { "class": "kurve blau duenn", x1: x + o, y1: y - q, x2: x + o, y2: y + q }, gr); }
        s("circle", { "class": "kurve blau", cx: x, cy: y, r: r }, g);
        s("path", { "class": "punkt blau", d: "M" + (x - 6) + " " + (y - r - 11) + "h12l-6 9z" }, gr);
        txt(g, x, y + r + 32, name, "klein", "middle");
      }
      s("rect", { "class": "kurve", x: xE, y: y - r, width: 14, height: 2 * r }, g);
      s("rect", { "class": "strahlband", x: xE + 1, y: y - r + 1, width: 12, height: 2 * r - 2, "fill-opacity": Math.sqrt(2 * hell()).toFixed(3) }, g);
      txt(g, B - 2, y + r + 32, "Schirm", "klein", "end");
      txt(g, 2, y + r + 32, "Lampe", "klein");
      werte.I1.textContent = "50 % des Lichts";
      werte.I.textContent = zahl(hell() * 100, 1) + " %";
      var satz = hell() < 0.0005 ? "Die Filter sind gekreuzt. Hinten kommt nichts mehr an."
        : z.mitte && Math.abs(c2(z.a)) < 0.001 ? "Zwischen zwei gekreuzten Filtern sitzt ein dritter, und trotzdem ist es hell."
        : "Die Striche zeigen, in welche Richtung das Licht schwingt. Nach jedem Filter gilt nur noch dessen Richtung.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("polfilter", polfilter);
})(window.Interaktiv);
