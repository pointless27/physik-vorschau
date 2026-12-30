/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/elektrodynamik/coulomb.html
   =========================================================================
   Modelle: ladungstisch.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze,
      zeichenflaeche = I.zeichenflaeche, knopf = I.knopf, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, pfeil = I.pfeil,
      linienzug = I.linienzug, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: LADUNGSTISCH
     Kleine Kugeln mit je +10 nC oder −10 nC, mit dem Finger verschiebbar.
     Längen in cm (Bühne 30 cm breit, Ursprung in der Mitte, y nach oben).
       Kraft:  F = k Q1 Q2 / r²,  k = 8,988·10⁹ N m²/C²
               für 10 nC: F = 8988 µN / (r in cm)²   (12 cm: 62 µN)
       Feld:   Summe der Punktladungsfelder, Feldlinien per RK2 verfolgt.
     Von jeder Plusladung gehen 12 Linien aus (gleiche Winkel). Kommen an
     einer Minusladung weniger an, werden die fehlenden rückwärts gerechnet.
     Pfeillänge ~ √F, sonst passen nahe Ladungen nicht ins Bild; damit ist
     der Pfeil genau umgekehrt proportional zum Abstand.
     ======================================================================= */
  function ladungstisch(fig) {
    var BREITE = 30, KF = 8988, LINIEN = 12, HOECHSTENS = 6, NAH = 3;
    var SZENEN = [
      [[-6, 0, 1], [6, 0, -1]],
      [[-6, 0, 1], [6, 0, 1]],
      [[-5, 4, 1], [5, 4, -1], [-5, -4, -1], [5, -4, 1]]
    ];
    var z = { szene: 0, q: [], wahl: 0 };
    var w, linien, oben, griffe = [];

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Mach die Kraft zwischen den zwei Kugeln viermal so groß wie am Anfang.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Verschiebbare Ladungen mit ihren Feldlinien und den Kräften zwischen ihnen",
      function (b) { return Math.round(b < 560 ? b * 0.8 : b * 0.52); }, aufbau);

    var szenen = auswahl(teil.bedienung, "Anfang", "Welche Ladungen am Anfang da sind",
      ["Plus und Minus", "zweimal Plus", "vier Ladungen"], lade);
    var plus = knopf(teil.knoepfe, "Plus dazu", null, function () { dazu(1); });
    var minus = knopf(teil.knoepfe, "Minus dazu", null, function () { dazu(-1); });
    var weg = knopf(teil.knoepfe, "Gewählte weg", null, function () {
      if (z.q.length < 2) return;
      z.q.splice(z.wahl, 1); z.wahl = 0; z.szene = -1; aufbau();
    });
    knopf(teil.knoepfe, "Zurücksetzen", null, function () { aufgabe.zurueck(); lade(Math.max(0, z.szene)); });
    var werte = werteLeiste(teil.bedienung, [["r", "Abstand zur nächsten Kugel"], ["F", "Kraft auf die gewählte Kugel"], ["mal", "Verglichen mit 12 cm Abstand"]]);

    function lade(i) {
      z.szene = i; z.wahl = 0;
      z.q = SZENEN[i].map(function (p) { return p.slice(); });
      aufbau();
    }
    function dazu(q) {
      if (z.q.length >= HOECHSTENS) return;
      /* freiester Platz auf einem groben Raster */
      var best = null, weit = -1, x, y;
      for (x = -12; x <= 12; x += 3) for (y = -6; y <= 6; y += 3) {
        var d = Math.min.apply(null, z.q.map(function (p) { return Math.hypot(p[0] - x, p[1] - y); }).concat([15 - Math.abs(x), 2 * (w.hh - Math.abs(y))]));
        if (d > weit) { weit = d; best = [x, y, q]; }
      }
      z.q.push(best); z.wahl = z.q.length - 1; z.szene = -1;
      aufbau();
    }

    function X(x) { return w.ox + x * w.u; }
    function Y(y) { return w.oy - y * w.u; }

    function aufbau() {
      var f = flaeche;
      if (!f.b || !z.q.length) return;
      w = { u: f.b / BREITE, ox: f.b / 2, oy: f.h / 2, hh: f.h / 2 / (f.b / BREITE) };
      f.leeren();
      linien = s("g", null, f.svg);
      oben = s("g", null, f.svg);
      griffe = z.q.map(function (p, i) {
        p[0] = begrenze(p[0], -BREITE / 2 + 1.5, BREITE / 2 - 1.5);
        p[1] = begrenze(p[1], -w.hh + 1.5, w.hh - 1.5);
        var c = s("circle", { "class": "griff" + (p[2] > 0 ? " kupfer" : ""), r: 20, tabindex: 0, role: "slider",
          "aria-label": (p[2] > 0 ? "Plusladung " : "Minusladung ") + (i + 1) + ", mit den Pfeiltasten verschieben" }, f.svg);
        var aktiv = false;
        c.addEventListener("pointerdown", function (e) {
          aktiv = true;
          c.classList.add("zieht");
          if (c.setPointerCapture) c.setPointerCapture(e.pointerId);
          e.preventDefault();
          z.wahl = i; zeichne();
        });
        c.addEventListener("pointermove", function (e) {
          if (!aktiv) return;
          var r = f.svg.getBoundingClientRect();
          setze(i, ((e.clientX - r.left) * f.b / r.width - w.ox) / w.u, (w.oy - (e.clientY - r.top) * f.h / r.height) / w.u);
        });
        function los() { if (!aktiv) return; aktiv = false; c.classList.remove("zieht"); pruefe(); }
        c.addEventListener("pointerup", los);
        c.addEventListener("pointercancel", los);
        c.addEventListener("focus", function () { if (z.wahl !== i) { z.wahl = i; zeichne(); } });
        c.addEventListener("keydown", function (e) {
          var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
          if (!d) return;
          e.preventDefault();
          setze(i, z.q[i][0] + d[0] * 0.5, z.q[i][1] + d[1] * 0.5);
          pruefe();
        });
        return c;
      });
      zeichne();
    }

    function setze(i, x, y) {
      x = begrenze(x, -BREITE / 2 + 1.5, BREITE / 2 - 1.5);
      y = begrenze(y, -w.hh + 1.5, w.hh - 1.5);
      /* Kugeln stoßen aneinander: Mindestabstand NAH. Klappt das nicht, bleibt sie stehen */
      function frei() { return z.q.every(function (p, k) { return k === i || Math.hypot(p[0] - x, p[1] - y) >= NAH - 0.001; }); }
      z.q.forEach(function (p, k) {
        var d = Math.hypot(x - p[0], y - p[1]);
        if (k !== i && d < NAH && d > 0) { x = p[0] + (x - p[0]) * NAH / d; y = p[1] + (y - p[1]) * NAH / d; }
      });
      if (!frei() || Math.abs(x) > BREITE / 2 - 1 || Math.abs(y) > w.hh - 1) return;
      z.q[i][0] = x; z.q[i][1] = y;
      zeichne();
    }

    function kraft(i) {
      var a = z.q[i], F = [0, 0];
      z.q.forEach(function (p, k) {
        if (k === i) return;
        var dx = a[0] - p[0], dy = a[1] - p[1], r = Math.hypot(dx, dy), c = KF * a[2] * p[2] / (r * r * r);
        F[0] += c * dx; F[1] += c * dy;
      });
      return F;
    }
    function naechster(i) {
      return Math.min.apply(null, z.q.filter(function (p, k) { return k !== i; }).map(function (p) { return Math.hypot(p[0] - z.q[i][0], p[1] - z.q[i][1]); }));
    }
    function pruefe() {
      if (z.q.length !== 2) return;
      var mal = Math.hypot.apply(null, kraft(0)) / (KF / 144);
      if (mal > 3.6 && mal < 4.5) aufgabe.geschafft("Geschafft mit rund 6 cm, dem halben Abstand. Halber Abstand heißt vierfache Kraft, ein Drittel des Abstands wäre schon die neunfache.");
      else aufgabe.hinweis("Jetzt ist die Kraft " + zahl(mal, 1) + "-mal so groß wie am Anfang.");
    }

    /* Feldrichtung als Einheitsvektor */
    function richtung(x, y) {
      var ex = 0, ey = 0;
      for (var k = 0; k < z.q.length; k++) {
        var dx = x - z.q[k][0], dy = y - z.q[k][1], r2 = dx * dx + dy * dy, c = z.q[k][2] / (r2 * Math.sqrt(r2));
        ex += c * dx; ey += c * dy;
      }
      var e = Math.hypot(ex, ey);
      return e < 1e-9 ? null : [ex / e, ey / e];
    }
    /* Linie ab Ladung i unter dem Winkel w0; sinn +1 mit dem Feld, −1 dagegen */
    function linie(i, w0, sinn) {
      var h = 0.25, x = z.q[i][0] + 0.9 * Math.cos(w0), y = z.q[i][1] + 0.9 * Math.sin(w0), p = [[x, y]], ziel = -1;
      for (var n = 0; n < 700; n++) {
        var a = richtung(x, y);
        if (!a) break;
        var b = richtung(x + sinn * a[0] * h / 2, y + sinn * a[1] * h / 2);
        if (!b) break;
        x += sinn * b[0] * h; y += sinn * b[1] * h;
        p.push([x, y]);
        if (Math.abs(x) > 40 || Math.abs(y) > 40) break;
        for (var k = 0; k < z.q.length; k++) {
          if (z.q[k][2] === -sinn && Math.hypot(x - z.q[k][0], y - z.q[k][1]) < 0.9) ziel = k;
        }
        if (ziel >= 0) break;
      }
      return { p: p, ziel: ziel, winkel: ziel >= 0 ? Math.atan2(y - z.q[ziel][1], x - z.q[ziel][0]) : 0 };
    }
    function male(l) {
      s("polyline", { "class": "kurve blau duenn", points: linienzug(l.p.map(function (p) { return [X(p[0]), Y(p[1])]; })) }, linien);
      /* Pfeilspitze 3 cm hinter der Ladung, in Feldrichtung */
      var i = Math.min(12, Math.floor(l.p.length / 2)), a = l.p[i], d = a && richtung(a[0], a[1]);
      if (!d || l.p.length < 6) return;
      var x = X(a[0]), y = Y(a[1]), c = d[0], e = -d[1];
      s("path", { "class": "punkt blau", d: "M" + (x + 5 * c).toFixed(1) + " " + (y + 5 * e).toFixed(1) +
        "L" + (x - 4 * c - 3.6 * e).toFixed(1) + " " + (y - 4 * e + 3.6 * c).toFixed(1) +
        "L" + (x - 4 * c + 3.6 * e).toFixed(1) + " " + (y - 4 * e - 3.6 * c).toFixed(1) + "z" }, linien);
    }

    function zeichne() {
      while (linien.firstChild) linien.removeChild(linien.firstChild);
      while (oben.firstChild) oben.removeChild(oben.firstChild);
      markiere(szenen, z.szene);
      var an = z.q.map(function () { return []; });
      z.q.forEach(function (p, i) {
        if (p[2] < 0) return;
        for (var k = 0; k < LINIEN; k++) {
          var l = linie(i, (k + 0.5) * 2 * Math.PI / LINIEN, 1);
          if (l.ziel >= 0) an[l.ziel].push(l.winkel);
          male(l);
        }
      });
      z.q.forEach(function (p, i) {
        if (p[2] > 0) return;
        /* fehlende Linien gleichmäßig in die größten Lücken setzen */
        var win = an[i].sort(function (a, b) { return a - b; }), fehlt = LINIEN - win.length;
        if (!win.length) {
          for (var n = 0; n < LINIEN; n++) male(linie(i, (n + 0.5) * 2 * Math.PI / LINIEN, -1));
          return;
        }
        var luecken = win.map(function (a, k) {
          return { von: a, d: (k + 1 < win.length ? win[k + 1] : win[0] + 2 * Math.PI) - a, zahl: 0 };
        });
        for (; fehlt > 0; fehlt--) {
          luecken.reduce(function (a, b) { return b.d / (b.zahl + 1) > a.d / (a.zahl + 1) + 1e-6 ? b : a; }).zahl++;
        }
        luecken.forEach(function (l) {
          for (var n = 1; n <= l.zahl; n++) male(linie(i, l.von + l.d * n / (l.zahl + 1), -1));
        });
      });

      z.q.forEach(function (p, i) {
        var x = X(p[0]), y = Y(p[1]), F = kraft(i), b = Math.hypot(F[0], F[1]);
        if (b > 0.5) {
          var l = 14 + Math.min(3.6 * Math.sqrt(b), 110), c = F[0] / b, e = -F[1] / b;
          pfeil(oben, x + 14 * c, y + 14 * e, x + l * c, y + l * e, "text");
        }
        s("circle", { "class": "ball" + (p[2] < 0 ? " blau" : "") + (i === z.wahl ? " zentrum" : ""), cx: x, cy: y, r: 13 }, oben);
        s("path", { "class": "schaltzeichen", d: "M" + (x - 5) + " " + y + "h10" + (p[2] > 0 ? "M" + x + " " + (y - 5) + "v10" : "") }, oben);
        griffe[i].setAttribute("cx", x);
        griffe[i].setAttribute("cy", y);
        griffe[i].setAttribute("aria-valuetext", zahl(p[0], 1) + " und " + zahl(p[1], 1) + " Zentimeter von der Mitte, Kraft " + zahl(b, 0) + " Mikronewton");
      });

      plus.disabled = minus.disabled = z.q.length >= HOECHSTENS;
      weg.disabled = z.q.length < 2;
      var allein = z.q.length < 2, K = Math.hypot.apply(null, kraft(z.wahl));
      werte.r.textContent = allein ? "keine da" : zahl(naechster(z.wahl), 1) + " cm";
      werte.F.textContent = zahl(K, 0) + " µN";
      werte.mal.textContent = z.q.length === 2 ? zahl(K / (KF / 144), 1) + "-fach" : "nur bei zwei Kugeln";
      var satz;
      if (allein) satz = "Eine Kugel allein spürt keine Kraft. Ihr Feld ist trotzdem da, es zeigt in alle Richtungen gleich stark.";
      else if (z.q.length === 2) satz = z.q[0][2] === z.q[1][2]
        ? "Gleiche Ladungen stoßen sich ab. Die Feldlinien weichen einander aus, genau in der Mitte hebt sich das Feld auf."
        : "Plus und Minus ziehen sich an. Beide Kräfte sind immer gleich groß, und die Feldlinien laufen von Plus nach Minus.";
      else satz = "Jede Kugel spürt alle anderen zugleich. Der Pfeil zeigt die Summe dieser Kräfte.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    lade(0);
  }

  I.modell("ladungstisch", ladungstisch);
})(window.Interaktiv);
