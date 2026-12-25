/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/relativitaet/lorentz.html
   =========================================================================
   Modelle: minkowski.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/lorentz.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   Achtung: Das Modell „lorentz“ gehört zur Seite optik/dispersion
   (Lorentz-Oszillator), deshalb heißt dieses Modell „minkowski“.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      linienzug = I.linienzug, zeichenflaeche = I.zeichenflaeche,
      regler = I.regler, knopf = I.knopf, abspieler = I.abspieler,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere,
      werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: MINKOWSKI-DIAGRAMM MIT RAKETE  (relativitaet/lorentz)
     Einheiten: Länge 1 = rund 300 m, Zeit ct = 1 entspricht 1 µs
     (c · 1 µs = 299,8 m). Die Rakete ist in ihrem Ruhesystem 2 Einheiten
     (600 m) lang: Heck bei x′ = −1, Spitze bei x′ = +1. Ihre Mitte fliegt
     bei t = t′ = 0 an der Station (x = 0) vorbei, genau dann blitzt dort
     eine Lampe (Ereignis O). Das Licht erreicht
       in der Rakete:   Heck (−1 | 1) und Spitze (1 | 1), also gleichzeitig,
       auf der Station: ct_A = γ(1 − β) und ct_B = γ(1 + β).
     Boost mit Rapidität χ (tanh χ = β), Koordinaten als [x, ct]:
       x′ = x cosh χ − ct sinh χ,   ct′ = ct cosh χ − x sinh χ.
     Alles wird in Stationskoordinaten aufgestellt und dann mit der
     Rapidität chiD der gewählten Sicht umgerechnet (0 = Station,
     χ = Rakete). Beim Umschalten läuft chiD stetig von einem Wert zum
     anderen: Das ist der Boost, jedes Ereignis gleitet dabei auf seiner
     Hyperbel ct² − x² = konst. (Ereignisse auf einer Lichtlinie bleiben dort).
     Die Momentaufnahme oben zeigt die waagerechte Linie „jetzt“ der
     gewählten Sicht: Rakete mit Länge 2/γ_r (γ_r aus der Relativ-
     geschwindigkeit zur Sicht), Station, Lichtpulse bei x = ±ct.
     ======================================================================= */
  function minkowski(fig) {
    var BETAS = [0.1, 0.3, 0.6, 0.8];
    var XMAX = 3.6, CTMIN = -0.6, CTMAX = 3.8;          // Bildausschnitt in Einheiten
    var TMIN = -0.5, TMAX = 3.3;                         // Zeit-Regler (in der gewählten Sicht);
                                                         // oben Platz für die Achsennamen lassen
    var STREIFEN = 76;                                   // Höhe der Momentaufnahme in px
    var z = { b: 2, sicht: 0, chiD: 0, t: 1.2 };
    var teil = geruest(fig);
    var w = null, animNr = 0;

    function chi() { var b = BETAS[z.b]; return 0.5 * Math.log((1 + b) / (1 - b)); }

    /* Boost um die Rapidität a, Punkt bzw. Richtung p = [x, ct] */
    function boost(a, p) {
      var ch = Math.cosh(a), sh = Math.sinh(a);
      return [ch * p[0] - sh * p[1], ch * p[1] - sh * p[0]];
    }
    /* Raketenkoordinaten [x′, ct′] → Stationskoordinaten */
    function ausRakete(p) { return boost(-chi(), p); }

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Oben eine Momentaufnahme von Rakete, Raumstation und Lichtpulsen, darunter das Minkowski-Diagramm mit den Achsen der Station und der Rakete",
      function (b) { return mass(b).H; }, aufbau);

    function mass(b) {
      var k = Math.min((b - 16) / (2 * XMAX), 70);
      var y0 = STREIFEN + 8;
      var oy = y0 + CTMAX * k;
      return { k: k, ox: b / 2, oy: oy, y0: y0, y1: oy - CTMIN * k, H: oy - CTMIN * k + 22 };
    }
    function aufbau() { w = mass(flaeche.b); zeichne(); }

    var knTempo = auswahl(teil.bedienung, "Tempo der Rakete", "Geschwindigkeit der Rakete gegenüber der Station",
      BETAS.map(function (b) { return zahl(b, 1) + " c"; }), function (i) {
        z.b = i; animNr++;
        z.chiD = z.sicht === 1 ? chi() : 0;
        zeichne();
      });
    var knSicht = auswahl(teil.bedienung, "Sicht", "Aus welchem System das Diagramm gezeichnet wird",
      ["von der Station", "aus der Rakete"], function (i) {
        if (i === z.sicht) return;
        z.sicht = i;
        dreheUm(i === 1 ? chi() : 0);
      });
    var rt = regler(teil.regler, {
      name: "Zeit t (in der gewählten Sicht)", min: TMIN, max: TMAX, schritt: 0.01, wert: z.t,
      anzeige: function (v) { return zahl(v, 2) + " µs"; }
    }, function (v) { z.t = v; zeichne(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 0.9,
      hole: function () { return z.t - TMIN; },
      setze: function (u) { z.t = TMIN + u; rt.setze(z.t); zeichne(); },
      ende: function () { return TMAX - TMIN; }
    });
    var werte = werteLeiste(teil.bedienung, [
      ["g", "Lorentzfaktor γ"],
      ["st", "Licht an Heck | Spitze, Stationszeit"],
      ["ra", "Licht an Heck | Spitze, Raketenzeit"]
    ]);

    /* Boost als Animation: chiD läuft weich zum Zielwert */
    function dreheUm(ziel) {
      var nr = ++animNr, start = z.chiD, t0 = null, DAUER = 1600;
      if (I.wenigBewegung || Math.abs(ziel - start) < 1e-9) { z.chiD = ziel; zeichne(); return; }
      function schritt(jetzt) {
        if (nr !== animNr) return;
        if (t0 === null) t0 = jetzt;
        var u = begrenze((jetzt - t0) / DAUER, 0, 1);
        u = u * u * (3 - 2 * u);
        z.chiD = start + (ziel - start) * u;
        zeichne(u < 1);
        if (u < 1) requestAnimationFrame(schritt);
      }
      requestAnimationFrame(schritt);
    }

    function zeichne(laeuft) {
      if (!w) return;
      var f = flaeche, k = w.k, ox = w.ox, oy = w.oy;
      var b = BETAS[z.b], g = 1 / Math.sqrt(1 - b * b), c = chi(), d = z.chiD;
      var farbeSicht = z.sicht === 0 ? "blau" : "kupfer";   // Farbe der gewählten Sicht
      markiere(knTempo, z.b);
      markiere(knSicht, z.sicht);
      f.leeren();
      var wurzel = s("g", null, f.svg);

      function X(x) { return ox + k * x; }
      function Y(ct) { return oy - k * ct; }
      function zeig(p) { var q = boost(d, p); return [X(q[0]), Y(q[1])]; }   // Stationskoord. → Bildschirm
      function drin(q) {
        return q[0] >= -XMAX - 1e-6 && q[0] <= XMAX + 1e-6 && q[1] >= CTMIN - 1e-6 && q[1] <= CTMAX + 1e-6;
      }

      /* ---------- Momentaufnahme ---------- */
      var ys = 44;
      var br = Math.tanh(c - d), gr = Math.cosh(c - d);   // Rakete relativ zur Sicht
      var bs = Math.tanh(-d);                             // Station relativ zur Sicht
      var T = z.t;
      txt(wurzel, 8, 14, "Momentaufnahme: jetzt für " + (z.sicht === 0 ? "die Station" : "die Rakete"), "ia-titel");
      s("line", { "class": "hilfslinie", x1: X(-XMAX), y1: ys, x2: X(XMAX), y2: ys }, wurzel);
      var mitte = br * T, halb = 1 / gr;
      var xT = X(mitte - halb), xN = X(mitte + halb), n = Math.min((xN - xT) * 0.28, 16);
      s("path", { "class": "figur", d:
        "M" + xT.toFixed(1) + " " + (ys - 5) + "L" + (xN - n).toFixed(1) + " " + (ys - 5) +
        "L" + xN.toFixed(1) + " " + ys + "L" + (xN - n).toFixed(1) + " " + (ys + 5) +
        "L" + xT.toFixed(1) + " " + (ys + 5) + "Z" +
        "M" + xT.toFixed(1) + " " + (ys - 5) + "l8 0l-8 -6Z" +
        "M" + xT.toFixed(1) + " " + (ys + 5) + "l8 0l-8 6Z" }, wurzel);
      txt(wurzel, X(mitte), ys - 14, "Rakete", "klein kupfer halo", "middle");
      /* Licht: Ankunftszeiten an Heck und Spitze in der gewählten Sicht */
      var A = ausRakete([-1, 1]), B = ausRakete([1, 1]);
      var Ad = boost(d, A), Bd = boost(d, B);
      if (T >= 0 && T < Ad[1]) s("circle", { "class": "punkt", cx: X(-T), cy: ys, r: 3.2 }, wurzel);
      if (T >= 0 && T < Bd[1]) s("circle", { "class": "punkt", cx: X(T), cy: ys, r: 3.2 }, wurzel);
      if (T >= Ad[1]) s("circle", { "class": "kurve duenn", cx: xT, cy: ys, r: 8 }, wurzel);
      if (T >= Bd[1]) s("circle", { "class": "kurve duenn", cx: xN, cy: ys, r: 8 }, wurzel);
      if (T >= 0 && T < 0.15) s("circle", { "class": "kurve duenn", cx: X(mitte), cy: ys, r: 7 }, wurzel);
      var xs = X(bs * T);
      s("circle", { "class": "punkt blau", cx: xs, cy: ys, r: 4.5 }, wurzel);
      txt(wurzel, xs, ys + 20, "Station", "klein blau halo", "middle");

      /* ---------- Minkowski-Diagramm ---------- */
      var clipId = "mk-clip-" + I.neueNr();
      var defs = s("defs", null, wurzel);
      var cp = s("clipPath", { id: clipId }, defs);
      s("rect", { x: X(-XMAX), y: Y(CTMAX), width: 2 * XMAX * k, height: (CTMAX - CTMIN) * k }, cp);
      var bild = s("g", { "clip-path": "url(#" + clipId + ")" }, wurzel);

      function linie(p, r, klasse, lang) {     // Gerade durch p mit Richtung r (Stationskoord.)
        var L = lang || 12;
        var a = zeig([p[0] - L * r[0], p[1] - L * r[1]]), e = zeig([p[0] + L * r[0], p[1] + L * r[1]]);
        return s("line", { "class": klasse, x1: a[0], y1: a[1], x2: e[0], y2: e[1] }, bild);
      }
      function strecke(p, q, klasse) {
        var a = zeig(p), e = zeig(q);
        return s("line", { "class": klasse, x1: a[0], y1: a[1], x2: e[0], y2: e[1] }, bild);
      }

      /* Weltröhre der Rakete (Heck x′ = −1 bis Spitze x′ = +1) */
      var ecken = [[-1, -12], [1, -12], [1, 12], [-1, 12]].map(function (p) { return zeig(ausRakete(p)); });
      s("polygon", { "class": "flaeche kupfer", points: linienzug(ecken) }, bild);

      /* Eichhyperbeln s² = ±1 (bleiben beim Boost an ihrem Platz) */
      var zeitartig = [], rechts = [], links = [], i, u;
      for (i = 0; i <= 80; i++) {
        u = -2.2 + 4.4 * i / 80;
        zeitartig.push([X(Math.sinh(u)), Y(Math.cosh(u))]);
        rechts.push([X(Math.cosh(u)), Y(Math.sinh(u))]);
        links.push([X(-Math.cosh(u)), Y(Math.sinh(u))]);
      }
      [zeitartig, rechts, links].forEach(function (pp) {
        s("polyline", { "class": "spur", points: linienzug(pp) }, bild);
      });

      /* Lichtlinien durch O */
      linie([0, 0], [1, 1], "hilfslinie");
      linie([0, 0], [1, -1], "hilfslinie");

      /* Achsen: Station blau, Rakete rot */
      linie([0, 0], [0, 1], "kurve blau duenn");
      linie([0, 0], [1, 0], "kurve blau duenn");
      linie([0, 0], ausRakete([0, 1]), "kurve kupfer duenn");
      linie([0, 0], ausRakete([1, 0]), "kurve kupfer duenn");

      /* Gleichzeitigkeit: Linie ct′ = 1 der Rakete, waagerechte Stücke der Station */
      linie(A, ausRakete([1, 0]), "hilfslinie kupfer");
      strecke([0, A[1]], A, "hilfslinie blau");
      strecke([0, B[1]], B, "hilfslinie blau");

      /* Jetzt-Linie der gewählten Sicht */
      s("line", { "class": "kurve duenn " + farbeSicht, x1: X(-XMAX), y1: Y(T), x2: X(XMAX), y2: Y(T) }, bild);

      /* Lichtwege bis jetzt */
      [Ad, Bd].forEach(function (E) {
        var bis = Math.min(T, E[1]);
        if (bis > 0) s("line", { "class": "kurve", x1: X(0), y1: Y(0), x2: X(E[0] * bis / E[1]), y2: Y(bis) }, bild);
      });

      /* Teilstriche 1, 2, 3 auf allen vier Achsen */
      var marken = [
        { r: [0, 1], farbe: "blau", art: "zeit", rak: false },
        { r: [1, 0], farbe: "blau", art: "ort", rak: false },
        { r: [0, 1], farbe: "kupfer", art: "zeit", rak: true },
        { r: [1, 0], farbe: "kupfer", art: "ort", rak: true }
      ];
      marken.forEach(function (m) {
        for (var j = -3; j <= 3; j++) {
          if (!j || (m.art === "zeit" && j < 0)) continue;
          var p = [m.r[0] * j, m.r[1] * j];
          if (m.rak) p = ausRakete(p);
          var q = boost(d, p);
          if (!drin(q)) continue;
          if (m.art === "zeit" && q[1] > CTMAX - 0.35) continue;   // dort steht der Achsenname
          var sp = [X(q[0]), Y(q[1])];
          s("circle", { "class": "punkt " + m.farbe, cx: sp[0], cy: sp[1], r: 2.3 }, wurzel);
          if (j < 0) continue;
          if (m.art === "zeit") {
            txt(wurzel, sp[0] + (m.rak ? 7 : -7), sp[1] + 4, String(j), "klein halo " + m.farbe, m.rak ? "start" : "end");
          } else {
            txt(wurzel, sp[0], sp[1] + (m.rak ? -7 : 15), String(j), "klein halo " + m.farbe, "middle");
          }
        }
      });

      /* Achsennamen am Bildrand */
      function randpunkt(r) {                 // r: Richtung in Sicht-Koordinaten, Start im Ursprung
        var tm = 1e9, ra = 0.14;
        if (r[0] > 1e-9) tm = Math.min(tm, (XMAX - ra) / r[0]);
        if (r[0] < -1e-9) tm = Math.min(tm, (-XMAX + ra) / r[0]);
        if (r[1] > 1e-9) tm = Math.min(tm, (CTMAX - 0.22) / r[1]);
        if (r[1] < -1e-9) tm = Math.min(tm, (CTMIN + ra) / r[1]);
        return [X(r[0] * tm), Y(r[1] * tm)];
      }
      var pz = randpunkt(boost(d, [0, 1])), px = randpunkt(boost(d, [1, 0]));
      var rz = randpunkt(boost(d, ausRakete([0, 1]))), rx = randpunkt(boost(d, ausRakete([1, 0])));
      txt(wurzel, pz[0] - 7, pz[1] + 4, "ct", "blau halo", "end");
      txt(wurzel, px[0], px[1] + 16, "x", "blau halo", "end");
      txt(wurzel, rz[0] + 7, rz[1] + 4, "ct′", "kupfer halo", "start");
      txt(wurzel, rx[0], rx[1] - 8, "x′", "kupfer halo", "end");

      /* Ereignisse */
      var o = zeig([0, 0]), pa = zeig(A), pb = zeig(B);
      s("circle", { "class": "punkt", cx: o[0], cy: o[1], r: 4 }, wurzel);
      txt(wurzel, o[0] + 6, o[1] + 15, "Blitz", "klein halo", "start");
      [[pa, Ad, "Heck", "end", -8], [pb, Bd, "Spitze", "start", 8]].forEach(function (e) {
        var schon = T >= e[1][1] - 1e-9;
        s("circle", { "class": schon ? "punkt" : "kurve duenn", cx: e[0][0], cy: e[0][1], r: 4.2 }, wurzel);
        txt(wurzel, e[0][0] + e[4], e[0][1] + 4, e[2], "klein halo", e[3]);
      });
      txt(wurzel, X(-XMAX) + 4, Y(T) - 5, "jetzt", "klein halo " + farbeSicht, "start");

      /* ---------- Werte und Text ---------- */
      var tA = g * (1 - b), tB = g * (1 + b);
      werte.g.textContent = zahl(g, 3);
      werte.st.textContent = zahl(tA, 2) + " | " + zahl(tB, 2) + " µs";
      werte.ra.textContent = "1,00 | 1,00 µs";
      if (laeuft) return;
      var bt = zahl(b, 1) + " c";
      var satz;
      if (z.sicht === 0) {
        satz = "Von der Station aus fliegt die Rakete mit " + bt + " nach rechts. " +
          "Ihre Achsen ct′ und x′ (rot) sind um denselben Winkel zur Lichtlinie hin gekippt. " +
          "Das Licht aus der Raketenmitte erreicht das Heck nach " + zahl(tA, 2) + " µs und die Spitze erst nach " +
          zahl(tB, 2) + " µs, weil das Heck dem Licht entgegenkommt und die Spitze davonfliegt. " +
          "Für die Station ist die Rakete nur " + zahl(600 / g, 0) + " m lang statt 600 m.";
      } else {
        satz = "In der Rakete ist alles symmetrisch: Das Licht braucht zum Heck und zur Spitze je 1,00 µs. " +
          "Beide Ankünfte liegen auf der waagerechten Linie ct′ = 1, sie sind gleichzeitig. " +
          "Jetzt fliegt die Station mit " + bt + " nach links, und ihre Achsen (blau) sind gekippt. " +
          "Die Ereignisse sind dieselben geblieben, der Boost hat nur ihre Koordinaten umgerechnet.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    aufbau();
  }

  I.modell("minkowski", minkowski);
})(window.Interaktiv);
