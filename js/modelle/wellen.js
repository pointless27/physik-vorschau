/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/schwingungen-wellen/wellen.html
   =========================================================================
   Modelle: seilwelle.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: SEILWELLE
     Seil von 10 m, Wellengleichung ξ_tt + 2γ ξ_t = v² ξ_xx mit γ = 0,12 1/s,
     Leapfrog mit dx = 5 cm, dt = 5 ms (Courant-Zahl höchstens 0,8).
     Linkes Ende: Hand (ziehen, ein Ruck oder Sinus im Takt). Rechtes Ende:
     fest (ξ = 0), lose (ξ_x = 0) oder endlos (Mur-Rand schluckt die Welle).
     Wellenlänge im Takt: λ = v/f. Zeit läuft in echt.
     ======================================================================= */
  function seilwelle(fig) {
    var N = 200, DX = 0.05, DT = 0.005, LANG = 10, AMP = 0.5;
    var alt, jetzt, neuF, z = { v: 4, f: 1, rand: 2, takt: false, ruck: -1, hand: 0, zieht: false, t: 0, phase: 0, seit: 0 };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Mach eine Welle mit genau 2 Metern Wellenlänge.");
    var bild, griff;
    var flaeche = zeichenflaeche(teil.buehne, null, "Ein langes Seil, an dessen linkem Ende du wackeln kannst",
      function (b) { return b < 560 ? 210 : 250; }, aufbau);
    var raender = auswahl(teil.bedienung, "Rechtes Ende", "Wie das rechte Seilende befestigt ist", ["festgebunden", "lose", "endlos lang"], function (i) { z.rand = i; markiere(raender, i); start(); });
    markiere(raender, z.rand);
    regler(teil.regler, { name: "Takt der Hand", min: 0.5, max: 3, schritt: 0.1, wert: z.f,
      anzeige: function (v) { return zahl(v, 1) + "-mal pro Sekunde"; } }, function (v) { z.f = v; z.seit = 0; zeichne(); });
    regler(teil.regler, { name: "Tempo der Welle (Spannung)", min: 2, max: 8, schritt: 0.5, wert: z.v,
      anzeige: function (v) { return zahl(v, 1) + " m/s"; } }, function (v) { z.v = v; z.seit = 0; zeichne(); });
    var im = knopf(teil.knoepfe, "▶ Im Takt wackeln", "haupt", function () { z.takt = !z.takt; z.phase = 0; z.seit = 0; start(); });
    knopf(teil.knoepfe, "Ein Ruck", null, function () { z.takt = false; z.ruck = 0; start(); });
    knopf(teil.knoepfe, "Seil beruhigen", null, function () { ruhe(); zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["lam", "Wellenlänge"], ["punkt", "Roter Punkt"]]);
    var lauf = I.schleife(fig, function (dt) {
      weiter(dt); zeichne();
      if (!z.takt && !z.zieht && z.ruck < 0 && still()) { ruhe(); zeichne(); return false; }
    });

    function start() {
      if (I.wenigBewegung) {              // ein Standbild nach kurzer Zeit
        if (z.takt || z.ruck >= 0) for (var i = 0; i < (z.takt ? LANG / z.v + 0.3 : 1.2) * 50; i++) weiter(0.02);
        zeichne(); return;
      }
      lauf.start();
    }
    function ruhe() {
      alt = new Float64Array(N + 1); jetzt = new Float64Array(N + 1); neuF = new Float64Array(N + 1);
      z.takt = false; z.ruck = -1; z.hand = 0; z.seit = 0;
    }
    function still() { for (var i = 0; i <= N; i++) if (Math.abs(jetzt[i]) > 0.012) return false; return true; }
    function weiter(dt) {
      z.rest = (z.rest || 0) + dt;
      while (z.rest >= DT) {
        z.rest -= DT;
        var C = z.v * DT / DX, C2 = C * C, d = 0.12 * DT, i, h = alt;
        if (z.takt) {
          z.phase += 2 * Math.PI * z.f * DT; z.seit += DT;
          z.hand += (AMP * 0.8 * Math.sin(z.phase) - z.hand) * 0.25;
        } else if (z.ruck >= 0) {
          z.ruck += DT;
          z.hand = AMP * Math.pow(Math.sin(Math.PI * Math.min(z.ruck / 0.35, 1)), 2);
          if (z.ruck >= 0.35) { z.ruck = -1; z.hand = 0; }
        } else if (!z.zieht) z.hand *= 0.97;
        for (i = 1; i < N; i++) neuF[i] = (2 * jetzt[i] - (1 - d) * alt[i] + C2 * (jetzt[i + 1] - 2 * jetzt[i] + jetzt[i - 1])) / (1 + d);
        neuF[0] = z.hand;
        neuF[N] = z.rand === 0 ? 0 : z.rand === 1
          ? (2 * jetzt[N] - (1 - d) * alt[N] + 2 * C2 * (jetzt[N - 1] - jetzt[N])) / (1 + d)
          : jetzt[N - 1] + (C - 1) / (C + 1) * (neuF[N - 1] - jetzt[N]);
        alt = jetzt; jetzt = neuF; neuF = h;
      }
      if (z.takt && z.seit > 0.9 * LANG / z.v) {
        var l = z.v / z.f;
        if (Math.abs(l - 2) < 0.06) aufgabe.geschafft("Zwei Meter: Tempo geteilt durch Takt. Schneller wackeln macht die Welle kürzer, ein strafferes Seil macht sie länger. Schneller laufen lässt sie nur das Seil, nicht deine Hand.");
        else aufgabe.hinweis("Diese Welle ist " + zahl(l, 1) + " m lang.");
      }
    }

    function aufbau() {
      var f = flaeche;
      if (!f.b || !raender) return;
      f.leeren();
      bild = s("g", null, f.svg);
      griff = s("circle", { "class": "griff", r: 20, tabindex: 0, role: "slider", "aria-label": "Hand am Seil, mit den Pfeiltasten auf und ab" }, f.svg);
      griff.addEventListener("pointerdown", function (e) {
        z.zieht = true; z.takt = false; z.ruck = -1;
        if (griff.setPointerCapture) griff.setPointerCapture(e.pointerId);
        griff.classList.add("zieht"); e.preventDefault(); lauf.start();
      });
      griff.addEventListener("pointermove", function (e) {
        if (!z.zieht) return;
        var r = f.svg.getBoundingClientRect();
        z.hand = begrenze((f.h / 2 - (e.clientY - r.top) * f.h / r.height) / hoch(), -0.9, 0.9);
      });
      function weg() { z.zieht = false; griff.classList.remove("zieht"); }
      griff.addEventListener("pointerup", weg);
      griff.addEventListener("pointercancel", weg);
      griff.addEventListener("keydown", function (e) {
        var d = { ArrowUp: 0.3, ArrowDown: -0.3 }[e.key];
        if (!d) return;
        e.preventDefault(); z.takt = false; z.hand = begrenze(z.hand + d, -0.8, 0.8); lauf.start();
      });
      zeichne();
    }
    function hoch() { return flaeche.h * 0.42; }

    function zeichne() {
      if (!bild) return;
      var f = flaeche, B = f.b, H = f.h, l = 26, r = B - (z.rand === 2 ? 0 : 20), y0 = H / 2 - 6, k = hoch(), i;
      var X = function (m) { return l + m / LANG * (r - l); }, Y = function (a) { return y0 - a * k; };
      while (bild.firstChild) bild.removeChild(bild.firstChild);
      im.textContent = z.takt ? "❚❚ Aufhören" : "▶ Im Takt wackeln";
      s("line", { "class": "hilfslinie", x1: l, y1: y0, x2: r, y2: y0 }, bild);
      for (i = 0; i <= LANG; i += 2) {
        s("line", { "class": "achse", x1: X(i), y1: H - 22, x2: X(i), y2: H - 17 }, bild);
        txt(bild, X(i), H - 4, i + " m", "klein", i === LANG ? "end" : "middle");
      }
      s("line", { "class": "achse", x1: l, y1: H - 22, x2: r, y2: H - 22 }, bild);
      if (z.rand === 0) s("rect", { "class": "flaeche", x: r, y: 10, width: 20, height: H - 42 }, bild);
      if (z.rand === 1) s("line", { "class": "kurve", x1: r + 4, y1: 10, x2: r + 4, y2: H - 32 }, bild);
      var p = [];
      for (i = 0; i <= N; i++) p.push([X(i * DX), Y(jetzt[i])]);
      s("polyline", { "class": "kurve blau", points: linienzug(p) }, bild);
      if (z.rand === 1) s("circle", { "class": "kurve", cx: r + 4, cy: Y(jetzt[N]), r: 5 }, bild);
      s("line", { "class": "hilfslinie kupfer", x1: X(5), y1: Y(0.8), x2: X(5), y2: Y(-0.8) }, bild);
      s("circle", { "class": "punkt kupfer", cx: X(5), cy: Y(jetzt[N / 2]), r: 6 }, bild);
      s("circle", { "class": "punkt blau", cx: l, cy: Y(jetzt[0]), r: 7 }, bild);
      griff.setAttribute("cx", l); griff.setAttribute("cy", Y(jetzt[0]));
      griff.setAttribute("aria-valuetext", zahl(jetzt[0] * 100, 0) + " Zentimeter");
      var lam = z.v / z.f;
      if (z.takt && z.rand === 2 && lam < 8) {
        s("path", { "class": "kurve schwach", d: "M" + X(10 - lam) + " 6v8M" + X(10 - lam) + " 10H" + X(10) + "M" + X(10) + " 6v8" }, bild);
        txt(bild, Math.min((X(10 - lam) + X(10)) / 2, B - 54), 26, "eine Wellenlänge", "klein halo", "middle");
      }
      werte.lam.textContent = z.takt ? zahl(lam, 1) + " m" : "nur im Takt";
      werte.punkt.textContent = "geht nur auf und ab";
      var satz = z.takt ? (z.rand === 2 ? "Die Welle läuft nach rechts, der rote Punkt bleibt an seinem Platz und geht nur auf und ab."
          : "Die Welle kommt vom Ende zurück und überlagert sich mit sich selbst. Bei manchen Takten entsteht eine stehende Welle.")
        : z.rand === 0 ? "Ein Ruck kommt vom festgebundenen Ende kopfüber zurück."
        : z.rand === 1 ? "Der Ring gleitet reibungsfrei an der Stange. Ein Ruck kommt vom losen Ende aufrecht zurück." : "Zieh die Hand links auf und ab, gib dem Seil einen Ruck oder wackle im Takt.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    ruhe(); aufbau();
  }

  I.modell("seilwelle", seilwelle);
})(window.Interaktiv);
