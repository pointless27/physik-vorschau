/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/schwingungen-wellen/erzwungene-schwingung.html
   =========================================================================
   Modelle: schaukel.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere,
      pfeil = I.pfeil, linienzug = I.linienzug, werteLeiste = I.werteLeiste,
      wenigBewegung = I.wenigBewegung;

  /* =======================================================================
     MODELL: SCHAUKEL
     Gleichung der Seite für den Winkel φ (kleine Winkel):
       φ'' + 2γ φ' + ω0² φ = ω0² φs cos θ,   θ' = ω (Takt des Schiebens)
     Seillänge L = 2,5 m, g = 9,81 m/s²: ω0 = √(g/L) = 1,981 1/s,
     T0 = 3,17 s, also 18,9 Schwingungen pro Minute.
     φs = 4° ist die Auslenkung bei ganz langsamem Schieben.
     Güte Q = ω0/(2γ) = 10 oder 4. Eingeschwungen gilt
       A = φs / √((1 − u²)² + (u/Q)²),   u = ω/ω0   (höchstens rund 40°).
     Vereinfacht: Die Kraft ist ein Kosinus (Schieben und Ziehen), und die
     Näherung für kleine Winkel gilt bis 40° (Schwingungsdauer dort in echt
     3 % länger).
     Gerechnet wird die exakte Lösung: stationärer Teil + abklingender Teil.
     ======================================================================= */
  function schaukel(fig) {
    var W0 = Math.sqrt(9.81 / 2.5), RUHE = 4, GUETE = [10, 4], RAFFER = 3;
    var MIN = 9, MAX = 30, GRADMAX = 45, EIGEN = W0 * 60 / (2 * Math.PI);
    var FARBE = ["blau", "kupfer"];
    var z = { takt: 12, art: 0, theta: 0, phi: 0, tempo: 0, hoch: 0, laeuft: false, ruhig: false, kurve: false, punkte: [[], []] };
    var letzte = null;

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Finde den Takt, bei dem die Schaukel am höchsten schwingt.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Eine Schaukel, die im einstellbaren Takt angeschoben wird, und ein Diagramm mit dem Ausschlag für jeden ausprobierten Takt",
      function (b) { return b < 600 ? 380 : 290; }, zeichne);

    var arten = auswahl(teil.bedienung, "Bremsung", "Wie stark die Schaukel gebremst wird", ["wenig Reibung", "viel Reibung"], function (i) {
      z.art = i; z.ruhig = false; markiere(arten, i); zeichne();
    });
    markiere(arten, 0);
    var rTakt = regler(teil.regler, {
      name: "Takt beim Schieben", min: MIN, max: MAX, schritt: 0.5, wert: z.takt,
      anzeige: function (v) { return zahl(v, 1) + "-mal pro Minute"; }
    }, function (v) { z.takt = v; z.ruhig = false; zeichne(); });

    var los = knopf(teil.knoepfe, "▶ Anschieben", "haupt", function () {
      if (z.laeuft) { z.laeuft = false; zeichne(); return; }
      if (wenigBewegung) { spule(); return; }
      z.laeuft = true; letzte = null; zeichne();
      requestAnimationFrame(schritt);
    });
    knopf(teil.knoepfe, "Vorspulen", null, spule);
    var kurvenKnopf = knopf(teil.knoepfe, "Ganze Kurve zeigen", null, function () { z.kurve = !z.kurve; zeichne(); });
    knopf(teil.knoepfe, "Von vorn", null, function () {
      z.theta = z.phi = z.tempo = z.hoch = 0;
      z.laeuft = z.ruhig = z.kurve = false;
      z.punkte = [[], []];
      aufgabe.zurueck();
      zeichne();
    });
    var werte = werteLeiste(teil.bedienung, [["jetzt", "Ausschlag jetzt"], ["best", "Dein höchster Ausschlag"]]);

    function omega() { return z.takt * 2 * Math.PI / 60; }
    function ausschlag(takt, art) {
      var u = takt / EIGEN;
      return RUHE / Math.sqrt(Math.pow(1 - u * u, 2) + Math.pow(u / GUETE[art], 2));
    }
    /* stationärer Teil: Winkel und Winkelgeschwindigkeit bei der Phase theta */
    function stationaer(theta) {
      var u = omega() / W0, d = Math.atan2(u / GUETE[z.art], 1 - u * u), a = ausschlag(z.takt, z.art);
      return [a * Math.cos(theta - d), -a * omega() * Math.sin(theta - d)];
    }
    function weiter(dt) {
      var g = W0 / (2 * GUETE[z.art]), wd = Math.sqrt(W0 * W0 - g * g);
      var p = stationaer(z.theta), x = z.phi - p[0], v = z.tempo - p[1];
      var b = (v + g * x) / wd, e = Math.exp(-g * dt), c = Math.cos(wd * dt), si = Math.sin(wd * dt);
      var x1 = e * (x * c + b * si), v1 = -g * x1 + e * wd * (b * c - x * si);
      z.theta = (z.theta + omega() * dt) % (2 * Math.PI);
      p = stationaer(z.theta);
      var vorher = z.tempo;
      z.phi = p[0] + x1; z.tempo = p[1] + v1;
      if (vorher * z.tempo <= 0 && !z.ruhig) z.hoch = Math.abs(z.phi);        // Umkehrpunkt
      /* eingeschwungen, sobald der Rest unter 1,2° liegt */
      if (!z.ruhig && Math.sqrt(x1 * x1 + Math.pow((v1 + g * x1) / wd, 2)) < 1.2) messen();
    }
    function messen() {
      z.ruhig = true;
      z.hoch = ausschlag(z.takt, z.art);
      var liste = z.punkte[z.art];
      if (!liste.some(function (p) { return p[0] === z.takt; })) liste.push([z.takt, z.hoch]);
      if (Math.abs(z.takt / EIGEN - 1) < 0.035) {
        aufgabe.geschafft("Das ist die Eigenfrequenz: Rund 19-mal pro Minute würde die Schaukel auch ohne dich schwingen. Jetzt hilft jeder Schub der Bewegung, und viele kleine Schübe ergeben einen großen Ausschlag.");
      } else {
        aufgabe.hinweis("Bei diesem Takt sind es " + zahl(z.hoch, 0) + "°. Mit einem anderen Takt geht es höher.");
      }
    }
    function schritt(jetzt) {
      if (!z.laeuft) return;
      var dt = letzte === null ? 0.016 : Math.min((jetzt - letzte) / 1000, 0.05);
      letzte = jetzt;
      weiter(dt * RAFFER);
      if (!fig.offsetParent) { z.laeuft = false; zeichne(); return; }   // anderer Reiter offen
      zeichne();
      requestAnimationFrame(schritt);
    }
    function spule() {
      for (var i = 0; i < 6000 && !z.ruhig; i++) weiter(0.02);
      /* bis zum nächsten Umkehrpunkt, damit der volle Ausschlag zu sehen ist */
      for (i = 0; i < 400; i++) { var v = z.tempo; weiter(0.01); if (v * z.tempo <= 0) break; }
      zeichne();
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h, schmal = B < 600;
      if (!B) return;
      f.leeren();
      var bB = schmal ? B : B * 0.52, bH = schmal ? 210 : H;
      malSchaukel(f.svg, bB, bH);
      malDiagramm(f.svg, schmal ? 40 : bB + 46, schmal ? bH + 22 : 30, B - 14, H - 40);

      los.textContent = z.laeuft ? "❚❚ Anhalten" : "▶ Anschieben";
      kurvenKnopf.textContent = z.kurve ? "Kurve ausblenden" : "Ganze Kurve zeigen";
      werte.jetzt.textContent = zahl(z.hoch, 0) + "°";
      var alle = z.punkte[0].concat(z.punkte[1]).map(function (p) { return p[1]; });
      werte.best.textContent = alle.length ? zahl(Math.max.apply(null, alle), 0) + "°" : "noch keiner";

      var u = z.takt / EIGEN, satz;
      if (!z.laeuft && !z.ruhig && z.hoch === 0) satz = "Stell einen Takt ein und drück auf „Anschieben“. Der rote Pfeil zeigt, wohin gerade geschoben wird.";
      else if (u < 0.965) satz = "Du schiebst langsamer, als die Schaukel von allein schwingt. Oft zeigt der rote Pfeil gegen die Bewegung und bremst.";
      else if (u > 1.035) satz = "Du schiebst schneller, als die Schaukel von allein schwingt. Oft zeigt der rote Pfeil gegen die Bewegung und bremst.";
      else satz = z.ruhig ? "Resonanz: Du schiebst immer in die Richtung, in die sich die Schaukel gerade bewegt. Höher geht es nicht, weil die Reibung jetzt so viel Energie wegnimmt, wie du hineinsteckst."
        : "Dein Takt passt. Mit jedem Schub kommt etwas Energie dazu, der Ausschlag wächst.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malSchaukel(svg, B, H) {
      var g = s("g", null, svg), ox = B / 2, oy = 22, L = Math.min(H - 62, B * 0.56), boden = oy + L + 26;
      s("line", { "class": "achse", x1: 8, y1: boden, x2: B - 8, y2: boden }, g);
      s("path", { "class": "kurve schwach", d: "M" + (ox - 62) + " " + boden + "L" + (ox - 24) + " " + oy + "H" + (ox + 24) + "L" + (ox + 62) + " " + boden }, g);
      s("line", { "class": "hilfslinie", x1: ox, y1: oy, x2: ox, y2: oy + L }, g);
      /* größter Ausschlag als Bogen */
      var a = z.hoch * Math.PI / 180;
      if (a > 0.02) s("path", { "class": "hilfslinie blau", d: "M" + (ox - L * Math.sin(a)).toFixed(1) + " " + (oy + L * Math.cos(a)).toFixed(1) +
        "A" + L + " " + L + " 0 0 0 " + (ox + L * Math.sin(a)).toFixed(1) + " " + (oy + L * Math.cos(a)).toFixed(1) }, g);
      /* Schaukel mit Kind, um den Aufhängepunkt gedreht */
      var k = s("g", { transform: "rotate(" + (-z.phi).toFixed(2) + " " + ox + " " + oy + ")" }, g), y = oy + L;
      s("line", { "class": "achse", x1: ox, y1: oy, x2: ox, y2: y }, k);
      s("line", { "class": "kurve", x1: ox - 13, y1: y, x2: ox + 13, y2: y }, k);
      s("path", { "class": "kurve blau", d: "M" + (ox - 5) + " " + (y - 3) + "V" + (y - 27) + "M" + (ox - 5) + " " + (y - 20) + "L" + ox + " " + (y - 25) +
        "M" + (ox - 5) + " " + (y - 4) + "H" + (ox + 13) + "L" + (ox + 19) + " " + (y + 11) }, k);
      s("circle", { "class": "ball blau", cx: ox - 5, cy: y - 35, r: 8 }, k);
      s("circle", { "class": "punkt", cx: ox, cy: oy, r: 3 }, g);
      /* Kraft: waagerechter Pfeil am Sitz */
      if (z.laeuft || z.hoch > 0) {
        var w = z.phi * Math.PI / 180, kx = ox + L * Math.sin(w), ky = oy + L * Math.cos(w), F = 52 * Math.cos(z.theta);
        pfeil(g, kx, ky + 7, kx + F, ky + 7, "kupfer");
      }
      txt(g, 8, 16, zahl(z.hoch, 0) + "° Ausschlag", "klein");
    }

    function malDiagramm(svg, l, o, r, u) {
      var g = s("g", null, svg);
      var X = function (t) { return l + (t - MIN) / (MAX - MIN) * (r - l); };
      var Y = function (a) { return u - a / GRADMAX * (u - o); };
      [0, 20, 40].forEach(function (a) {
        s("line", { "class": a ? "gitter" : "achse", x1: l, y1: Y(a), x2: r, y2: Y(a) }, g);
        txt(g, l - 6, Y(a) + 4, a + "°", "klein", "end");
      });
      [10, 15, 20, 25, 30].forEach(function (t) {
        s("line", { "class": "achse", x1: X(t), y1: u, x2: X(t), y2: u + 4 }, g);
        txt(g, X(t), u + 16, String(t), "klein", "middle");
      });
      txt(g, l - 6, o - 8, "Ausschlag", "klein");
      txt(g, r, u + 32, "Schübe pro Minute", "klein", "end");
      if (z.kurve) [0, 1].forEach(function (art) {
        var p = [];
        for (var t = MIN; t <= MAX + 0.001; t += 0.1) p.push([X(t), Y(ausschlag(t, art))]);
        s("polyline", { "class": "kurve duenn " + FARBE[art], points: linienzug(p) }, g);
      });
      if (z.kurve) {
        txt(g, X(20.4), Y(35), "wenig Reibung", "klein blau");
        txt(g, X(22.3), Y(12.5), "viel Reibung", "klein kupfer");
      }
      s("line", { "class": "hilfslinie", x1: X(z.takt), y1: o, x2: X(z.takt), y2: u }, g);
      z.punkte.forEach(function (liste, art) {
        liste.forEach(function (p) { s("circle", { "class": "punkt " + FARBE[art], cx: X(p[0]), cy: Y(p[1]), r: 4.5 }, g); });
      });
      if (z.hoch > 0 && !z.ruhig) s("circle", { "class": "kurve duenn " + FARBE[z.art], cx: X(z.takt), cy: Y(Math.min(z.hoch, GRADMAX)), r: 5 }, g);
      if (!z.punkte[0].length && !z.punkte[1].length && !z.kurve) {
        txt(g, (l + r) / 2, (o + u) / 2 - 8, "Hier sammelt sich für jeden", "klein halo", "middle");
        txt(g, (l + r) / 2, (o + u) / 2 + 8, "Takt ein Messpunkt.", "klein halo", "middle");
      }
    }

    zeichne();
  }

  I.modell("schaukel", schaukel);
})(window.Interaktiv);
