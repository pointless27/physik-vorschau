/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/reflexion-brechung.html
   =========================================================================
   Modelle: grenzflaeche.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/reflexion-brechung.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, pfeil = I.pfeil,
      werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: GRENZFLAECHE  (optik/reflexion-brechung)
     Ein Strahl fällt aus Stoff 1 (oben, n1) unter dem Einfallswinkel α auf
     die waagerechte Grenzfläche zu Stoff 2 (unten, n2).
       Brechung:   n1 sin α = n2 sin β
       Grenzwinkel (nur n1 > n2): sin α_G = n2/n1, darüber R = 1
       Fresnel (nichtmagnetisch, Konvention der Seite):
         r_s = (n1 cos α − n2 cos β)/(n1 cos α + n2 cos β)
         r_p = (n2 cos α − n1 cos β)/(n2 cos α + n1 cos β)
         R_s = r_s², R_p = r_p², unpolarisiert R = (R_s + R_p)/2, T = 1 − R
     Die Strichstärke der Strahlen folgt R bzw. T.
     ======================================================================= */
  function grenzflaeche(fig) {
    var PAARE = [
      { name: "Luft → Wasser", oben: "Luft", unten: "Wasser", n1: 1.00, n2: 1.333 },
      { name: "Luft → Glas",   oben: "Luft", unten: "Glas",   n1: 1.00, n2: 1.50 },
      { name: "Wasser → Luft", oben: "Wasser", unten: "Luft", n1: 1.333, n2: 1.00 },
      { name: "Glas → Luft",   oben: "Glas", unten: "Luft",   n1: 1.50, n2: 1.00 }
    ];
    var z = { paar: 0, alpha: 40 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Lichtstrahl an einer Grenzfläche zweier Stoffe mit reflektiertem und gebrochenem Strahl",
      function (b) { return Math.round(begrenze(b * 0.56, 230, 330)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Übergang", "Welche Stoffe grenzen aneinander",
      PAARE.map(function (p) { return p.name; }), function (i) { z.paar = i; zeichne(); });
    regler(teil.regler, {
      name: "Einfallswinkel α", min: 0, max: 89, schritt: 0.5, wert: z.alpha,
      anzeige: function (v) { return zahl(v, 1) + "°"; }
    }, function (v) { z.alpha = v; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["beta", "Brechungswinkel β"], ["R", "reflektiert (unpolarisiert)"],
      ["Rs", "reflektiert, s-Pol."], ["Rp", "reflektiert, p-Pol."]
    ]);

    function prozent(x) {
      var p = 100 * x;
      return zahl(p, p < 10 ? 1 : 0) + " %";
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var p = PAARE[z.paar], n1 = p.n1, n2 = p.n2;
      var a = z.alpha * Math.PI / 180;
      var sb = n1 / n2 * Math.sin(a);
      var total = sb >= 1;
      var b = total ? Math.PI / 2 : Math.asin(sb);
      var ca = Math.cos(a), cb = Math.cos(b);
      var Rs = 1, Rp = 1;
      if (!total) {
        var rs = (n1 * ca - n2 * cb) / (n1 * ca + n2 * cb);
        var rp = (n2 * ca - n1 * cb) / (n2 * ca + n1 * cb);
        Rs = rs * rs; Rp = rp * rp;
      }
      var R = (Rs + Rp) / 2, T = 1 - R;
      var grenz = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
      var brewster = Math.atan(n2 / n1) * 180 / Math.PI;

      markiere(knoepfe, z.paar);
      f.leeren();
      var g = s("g", null, f.svg);
      var px = B / 2, py = H / 2;
      var L = Math.min(B / 2 - 20, H / 2 - 14);

      /* der optisch dichtere Stoff ist kräftiger getönt */
      var dicht1 = n1 > n2;
      s("rect", { "class": "flaeche", x: 0, y: 0, width: B, height: py,
        style: "opacity:" + (dicht1 ? 1 : 0.25) }, g);
      s("rect", { "class": "flaeche", x: 0, y: py, width: B, height: H - py,
        style: "opacity:" + (dicht1 ? 0.25 : 1) }, g);
      s("line", { "class": "achse", x1: 0, y1: py, x2: B, y2: py }, g);
      s("line", { "class": "hilfslinie", x1: px, y1: 8, x2: px, y2: H - 8 }, g);
      txt(g, 10, 18, p.oben + ", n = " + zahl(n1, 2), "klein halo");
      txt(g, 10, H - 10, p.unten + ", n = " + zahl(n2, 2), "klein halo");

      /* einfallender Strahl */
      var ex = px - L * Math.sin(a), ey = py - L * Math.cos(a);
      s("line", { "class": "kurve blau", x1: ex.toFixed(1), y1: ey.toFixed(1), x2: px, y2: py }, g);
      pfeil(g, ex + 0.35 * (px - ex), ey + 0.35 * (py - ey), ex + 0.55 * (px - ex), ey + 0.55 * (py - ey), "blau");

      /* reflektierter Strahl, Stärke nach R */
      var rx = px + L * Math.sin(a), ry = py - L * Math.cos(a);
      var dickeR = 0.6 + 3.4 * R;
      s("line", { "class": "kurve blau", x1: px, y1: py, x2: rx.toFixed(1), y2: ry.toFixed(1),
        style: "stroke-width:" + dickeR.toFixed(2) + "px;opacity:" + (0.3 + 0.7 * Math.sqrt(R)).toFixed(2) }, g);
      if (R > 0.005) pfeil(g, px + 0.45 * (rx - px), py + 0.45 * (ry - py), px + 0.65 * (rx - px), py + 0.65 * (ry - py), "blau");

      /* gebrochener Strahl, Stärke nach T */
      if (!total) {
        var tx = px + L * Math.sin(b), ty = py + L * Math.cos(b);
        s("line", { "class": "kurve blau", x1: px, y1: py, x2: tx.toFixed(1), y2: ty.toFixed(1),
          style: "stroke-width:" + (0.6 + 3.4 * T).toFixed(2) + "px;opacity:" + (0.3 + 0.7 * Math.sqrt(T)).toFixed(2) }, g);
        pfeil(g, px + 0.45 * (tx - px), py + 0.45 * (ty - py), px + 0.65 * (tx - px), py + 0.65 * (ty - py), "blau");
      }

      /* Winkelbögen */
      var rb = 30;
      if (z.alpha > 3) {
        bogen(g, px, py, rb, -Math.PI / 2, -Math.PI / 2 - a);
        txt(g, px - (rb + 12) * Math.sin(a / 2), py - (rb + 12) * Math.cos(a / 2) + 4, "α", "klein halo", "middle");
      }
      if (!total && b > 0.05) {
        bogen(g, px, py, rb + 6, Math.PI / 2, Math.PI / 2 - b);
        txt(g, px + (rb + 18) * Math.sin(b / 2), py + (rb + 18) * Math.cos(b / 2) + 4, "β", "klein halo", "middle");
      }
      if (total) txt(g, B - 10, py + 22, "Totalreflexion", "klein halo", "end");

      werte.beta.textContent = total ? "keiner" : zahl(b * 180 / Math.PI, 1) + "°";
      werte.R.textContent = prozent(R);
      werte.Rs.textContent = prozent(Rs);
      werte.Rp.textContent = prozent(Rp);

      var satz = "α = " + zahl(z.alpha, 1) + "°. ";
      if (total) {
        satz += "Der Einfallswinkel liegt über dem Grenzwinkel von " + zahl(grenz, 1) +
          "°. Es tritt kein Licht in den dünneren Stoff über, alles wird reflektiert.";
      } else {
        satz += (z.alpha === 0 ? "Der Strahl geht senkrecht durch und knickt nicht. " :
          "Der Strahl knickt " + (n2 > n1 ? "zum Lot hin" : "vom Lot weg") + " auf β = " +
          zahl(b * 180 / Math.PI, 1) + "°. ") + prozent(R) + " des unpolarisierten Lichts werden reflektiert.";
        if (Math.abs(z.alpha - brewster) < 1.5) {
          satz += " Nahe dem Brewster-Winkel (" + zahl(brewster, 1) + "°) wird p-polarisiertes Licht fast gar nicht reflektiert.";
        } else if (grenz !== null) {
          satz += " Ab " + zahl(grenz, 1) + "° setzt Totalreflexion ein.";
        }
      }
      teil.status.textContent = satz;
    }

    /* Kreisbogen um (cx, cy) von Richtung w1 nach w2 (Bogenmaß, SVG-Winkel:
       0 = rechts, π/2 = unten) */
    function bogen(g, cx, cy, rad, w1, w2) {
      var x1 = cx + rad * Math.cos(w1), y1 = cy + rad * Math.sin(w1);
      var x2 = cx + rad * Math.cos(w2), y2 = cy + rad * Math.sin(w2);
      var sweep = w2 > w1 ? 1 : 0;
      s("path", { "class": "kurve duenn", fill: "none",
        d: "M" + x1.toFixed(1) + " " + y1.toFixed(1) + "A" + rad + " " + rad + " 0 0 " + sweep + " " +
           x2.toFixed(1) + " " + y2.toFixed(1) }, g);
    }

    zeichne();
  }

  I.modell("grenzflaeche", grenzflaeche);
})(window.Interaktiv);
