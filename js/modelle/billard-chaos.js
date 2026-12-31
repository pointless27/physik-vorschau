/* =========================================================================
   Modell der Seite alltag/billard-chaos: "billardchaos"
   Zwei fast gleiche Stöße auf demselben Tisch mit 15 festen Kugeln.
   Blau und Rot starten am selben Ort, Rot um einen winzigen Winkel gedreht.
   Oben der Tisch, unten der Abstand der beiden Bahnen bei jedem Kugelstoß
   (logarithmisch). Beschreibung: _doku/modelle.md
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  /* PHYSIK: Tisch 2,54 m × 1,27 m (Spielfläche eines großen Pooltischs),
     Kugelradius 2,86 cm. Die laufende Kugel prallt elastisch an festen
     Kugeln gleicher Größe und an den Banden ab, ohne Reibung und Drall.
     Gerechnet wird ihr Mittelpunkt: Er wird an Kreisen mit dem doppelten
     Radius gespiegelt (exakter Schnitt Gerade/Kreis, kein Zeitschritt).
     Ein Winkelfehler wächst je Kugelstoß etwa um l/(R·cos φ), l = Weg seit
     dem letzten Stoß, φ = Auftreffwinkel. In Python gegengerechnet. */
  var TB = 2.54, TH = 1.27, KR = 0.0286;

  function bahn(kugeln, x, y, w, sMax) {
    var dx = Math.cos(w), dy = Math.sin(w), s = 0, pts = [{ x: x, y: y, s: 0, k: -1 }];
    var rr = 4 * KR * KR, i, t, tk, nr, px, py, bq, cq, dis, nx, ny, sk;
    while (s < sMax && pts.length < 400) {
      t = Infinity; nr = -2;                       // -2 Bande links/rechts, -3 oben/unten
      if (dx > 0) t = (TB - KR - x) / dx; else if (dx < 0) t = (KR - x) / dx;
      if (dy > 0) { tk = (TH - KR - y) / dy; if (tk < t) { t = tk; nr = -3; } }
      else if (dy < 0) { tk = (KR - y) / dy; if (tk < t) { t = tk; nr = -3; } }
      for (i = 0; i < kugeln.length; i++) {
        px = x - kugeln[i][0]; py = y - kugeln[i][1];
        bq = px * dx + py * dy;
        if (bq >= 0) continue;                     // Kugel liegt hinter der Bahn
        cq = px * px + py * py - rr;
        dis = bq * bq - cq;
        if (dis <= 0) continue;
        tk = -bq - Math.sqrt(dis);
        if (tk > 1e-12 && tk < t) { t = tk; nr = i; }
      }
      x += t * dx; y += t * dy; s += t;
      if (nr === -2) dx = -dx;
      else if (nr === -3) dy = -dy;
      else {
        nx = (x - kugeln[nr][0]) / (2 * KR); ny = (y - kugeln[nr][1]) / (2 * KR);
        sk = dx * nx + dy * ny;
        dx -= 2 * sk * nx; dy -= 2 * sk * ny;
        sk = Math.sqrt(dx * dx + dy * dy); dx /= sk; dy /= sk;
      }
      pts.push({ x: x, y: y, s: s, k: nr });
    }
    return pts;
  }

  /* Ort auf einer Bahn nach der Wegstrecke s */
  function ort(pts, s) {
    var i = 1;
    while (i < pts.length - 1 && pts[i].s < s) i++;
    var a = pts[i - 1], b = pts[i], u = b.s > a.s ? (s - a.s) / (b.s - a.s) : 0;
    if (u > 1) u = 1;
    return { x: a.x + u * (b.x - a.x), y: a.y + u * (b.y - a.y), i: i };
  }

  /* Zwei Bahnen vergleichen: Abstand bei jedem Kugelstoß der blauen Bahn,
     Zahl der gemeinsamen Kugelstöße, Ende der Vorführung */
  function vergleich(kugeln, start, w, dw) {
    var blau = bahn(kugeln, start[0], start[1], w, 45),
        rot = bahn(kugeln, start[0], start[1], w + dw, 45);
    var kb = blau.filter(function (p) { return p.k >= 0; }),
        kr = rot.filter(function (p) { return p.k >= 0; });
    var gleich = 0;
    while (gleich < kb.length && gleich < kr.length && kb[gleich].k === kr[gleich].k) gleich++;
    var sEnde = 40, s, a, b;
    for (s = 0; s < 40; s += 0.01) {
      a = ort(blau, s); b = ort(rot, s);
      if (Math.hypot(a.x - b.x, a.y - b.y) > 0.35) { sEnde = s + 1.2; break; }
    }
    var stoesse = [];
    kb.forEach(function (p) {
      if (p.s > sEnde) return;
      var q = ort(rot, p.s);
      stoesse.push({ s: p.s, d: Math.hypot(p.x - q.x, p.y - q.y) });
    });
    return { blau: blau, rot: rot, gleich: gleich, sEnde: sEnde, stoesse: stoesse };
  }

  /* Anordnung der 15 festen Kugeln (Meter, zufällig gestreut, von Hand
     geprüft) und drei Startrichtungen, bei denen jede Stufe des
     Winkelunterschieds später auseinanderläuft als die vorige
     (gemeinsame Kugelstöße 1, 3, 5, 7). */
  var KUGELN = [[0.75, 1.06], [1.22, 0.34], [1.95, 0.67], [1.29, 0.89], [2.09, 0.37],
                [1.89, 0.18], [2.26, 0.95], [0.95, 0.65], [1.45, 0.43], [2.29, 0.69],
                [1.95, 1.02], [0.85, 0.41], [1.67, 0.64], [1.0, 0.21], [2.38, 0.35]];
  var START = [0.30, 0.635];
  var GRAD = Math.PI / 180;
  var RICHTUNGEN = [-35 * GRAD, -2 * GRAD, 13 * GRAD];
  var STUFEN = [1, 1e-3, 1e-6, 1e-9];                 // Winkelunterschied in Grad
  var STUFEN_NAMEN = ["1 Grad", "1 Tausendstel", "1 Millionstel", "1 Milliardstel"];
  var STUFEN_TEXT = ["ein Grad", "ein tausendstel Grad", "ein millionstel Grad", "ein milliardstel Grad"];
  var TEMPO = 1.4;                                    // Meter Bahn je Sekunde Vorführung

  /* Länge mit passender Einheit, zwei geltende Ziffern */
  function laenge(d) {
    var e = [[1e-9, 1e12, "pm"], [1e-6, 1e9, "nm"], [1e-3, 1e6, "µm"], [1e-2, 1e3, "mm"], [1, 100, "cm"]], i, v;
    for (i = 0; i < e.length; i++) if (d < e[i][0]) { v = d * e[i][1]; return zahl(v, v < 10 ? 1 : 0) + " " + e[i][2]; }
    return zahl(d, 2) + " m";
  }
  function vergleichsgroesse(d) {
    return d < 1e-10 ? "weniger als ein Atom breit ist"
      : d < 1e-7 ? "kleiner als ein Virus"
      : d < 5e-5 ? "dünner als ein Haar"
      : d < 2 * KR ? "weniger als eine Kugelbreite"
      : "mehr als eine Kugelbreite";
  }

  function billardchaos(fig) {
    var z = { s: 0, spielt: false, stufe: 2, richtung: 0, v: null };
    var teil = geruest(fig);

    var wahlS = auswahl(teil.bedienung, "Unterschied im Startwinkel:", "Unterschied im Startwinkel wählen",
      STUFEN_NAMEN, function (i) { z.stufe = i; markiere(wahlS, i); neu(); });
    markiere(wahlS, z.stufe);
    var wahlR = auswahl(teil.bedienung, "Stoß:", "Startrichtung wählen",
      ["A", "B", "C"], function (i) { z.richtung = i; markiere(wahlR, i); neu(); });
    markiere(wahlR, 0);

    var bild = leinwand(teil.buehne, "bc-buehne",
      "Billardtisch von oben mit 15 festen Kugeln und zwei fast gleichen Bahnen in Blau und Rot, darunter ein Diagramm: Abstand der beiden Bahnen bei jedem Kugelstoß",
      function (b) { return (b - 16) * TH / TB + 16 + (b < 560 ? 190 : 210); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Stoßen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.s >= z.v.sEnde) z.s = 0;
      if (wenigBewegung) { z.s = z.v.sEnde; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { z.s = 0; z.spielt = false; anzeigen(); malen(); });

    var werte = werteLeiste(teil.bedienung, [["n", "Stöße an Kugeln"], ["d", "Abstand der Bahnen"], ["g", "Gleiche Kugeln getroffen"]]);

    function neu() {
      z.v = vergleich(KUGELN, START, RICHTUNGEN[z.richtung], STUFEN[z.stufe] * GRAD);
      z.s = 0; z.spielt = false;
      anzeigen(); malen();
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.s = Math.min(z.v.sEnde, z.s + dt * TEMPO);
      if (z.s >= z.v.sEnde) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function stoesseBisher() {
      var n = 0;
      while (n < z.v.stoesse.length && z.v.stoesse[n].s <= z.s) n++;
      return n;
    }

    function anzeigen() {
      var v = z.v, n = stoesseBisher(), a = ort(v.blau, z.s), b = ort(v.rot, z.s),
          d = Math.hypot(a.x - b.x, a.y - b.y), fertig = z.s >= v.sEnde;
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Stoßen";
      werte.n.textContent = String(n);
      werte.d.textContent = z.s === 0 ? "0" : laenge(d);
      werte.g.textContent = fertig ? String(v.gleich) : "…";
      var satz;
      if (z.s === 0) {
        satz = "Blau und Rot starten am selben Ort. Rot ist um " + STUFEN_TEXT[z.stufe] + " gedreht. Drück auf „Stoßen“.";
      } else if (fertig) {
        satz = "Die ersten " + v.gleich + " Kugeln haben beide gemeinsam getroffen, danach geht jede Bahn ihren eigenen Weg."
          + (v.gleich === 1 ? "" : " Im Diagramm wächst der Abstand von Stoß zu Stoß um einen ähnlichen Faktor.");
        if (v.gleich === 1) satz = "Nur die erste Kugel haben beide gemeinsam getroffen, danach geht jede Bahn ihren eigenen Weg.";
      } else if (d < 2 * KR) {
        satz = "Nach " + n + (n === 1 ? " Stoß" : " Stößen") + " liegen die Bahnen " + laenge(d) + " auseinander, "
          + (d < 1e-10 ? "ein Abstand, der " + vergleichsgroesse(d) : vergleichsgroesse(d)) + ".";
      } else {
        satz = "Jetzt liegen die Bahnen mehr als eine Kugelbreite auseinander. Die nächste Kugel trifft nur noch eine von beiden so wie geplant.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function weg(c, pts, sBis, f, x0, y0) {
      var i, p;
      c.beginPath();
      c.moveTo(x0 + pts[0].x * f, y0 + (TH - pts[0].y) * f);
      for (i = 1; i < pts.length && pts[i].s <= sBis; i++) c.lineTo(x0 + pts[i].x * f, y0 + (TH - pts[i].y) * f);
      p = ort(pts, sBis);
      c.lineTo(x0 + p.x * f, y0 + (TH - p.y) * f);
      c.stroke();
      return p;
    }

    function malen() {
      if (!z.v) return;
      var c = bild.ctx, b = bild.b, h = bild.h, v = z.v, i, p, q;
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie"),
          gelb = farbe("hr-titel"), blau = farbe("hr-b"), rot = farbe("hr-m");
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);

      /* Tisch */
      var x0 = 8, y0 = 8, f = (b - 16) / TB, th = TH * f;
      c.lineWidth = 1.5;
      c.strokeStyle = rgba(schwach, 0.7);
      c.strokeRect(x0, y0, TB * f, th);
      c.lineWidth = 1;
      for (i = 0; i < KUGELN.length; i++) {
        c.beginPath();
        c.arc(x0 + KUGELN[i][0] * f, y0 + (TH - KUGELN[i][1]) * f, KR * f, 0, 2 * Math.PI);
        c.fillStyle = rgba(schwach, 0.28); c.fill();
        c.strokeStyle = rgba(text, 0.75); c.stroke();
      }
      c.beginPath(); c.arc(x0 + START[0] * f, y0 + (TH - START[1]) * f, 3, 0, 2 * Math.PI);
      c.fillStyle = rgba(gelb); c.fill();
      if (z.s === 0) {
        c.font = "11px Inter, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
        c.fillText("Start", x0 + START[0] * f - 12, y0 + (TH - START[1]) * f - (KR * f + 12));
      }
      c.lineJoin = "round";
      c.lineWidth = 3.2; c.strokeStyle = rgba(blau, 0.9);
      p = weg(c, v.blau, z.s, f, x0, y0);
      c.lineWidth = 1.3; c.strokeStyle = rgba(rot);
      q = weg(c, v.rot, z.s, f, x0, y0);
      c.beginPath(); c.arc(x0 + p.x * f, y0 + (TH - p.y) * f, KR * f, 0, 2 * Math.PI);
      c.fillStyle = rgba(blau); c.fill();
      c.beginPath(); c.arc(x0 + q.x * f, y0 + (TH - q.y) * f, KR * f * 0.62, 0, 2 * Math.PI);
      c.fillStyle = rgba(rot); c.fill();

      /* Diagramm: Abstand der Bahnen bei jedem Kugelstoß, logarithmisch */
      var schmal = b < 560;
      var dl = 58, dr = b - (schmal ? 14 : 150), dt = y0 + th + 40, du = h - 34;
      var LMIN = -12, LMAX = 1;
      function yVon(d) { return du - (begrenze(Math.log(Math.max(d, 1e-13)) / Math.LN10, LMIN, LMAX) - LMIN) / (LMAX - LMIN) * (du - dt); }
      var nMax = Math.max(8, v.stoesse.length);
      function xVon(n) { return dl + (n - 0.5) / nMax * (dr - dl); }
      c.font = "600 12px Inter, sans-serif";
      c.fillStyle = rgba(gelb); c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillText("Abstand der beiden Bahnen", x0, dt - 16);
      c.font = "11px Inter, sans-serif";
      c.textAlign = "right"; c.textBaseline = "middle";
      [[0, "1 m"], [-3, "1 mm"], [-6, "1 µm"], [-9, "1 nm"], [-12, "1 pm"]].forEach(function (m) {
        var y = yVon(Math.pow(10, m[0]));
        c.strokeStyle = rgba(linie); c.beginPath(); c.moveTo(dl, y); c.lineTo(dr, y); c.stroke();
        c.fillStyle = rgba(schwach); c.fillText(m[1], dl - 8, y);
      });
      /* Marken: Atom und Kugeldurchmesser */
      c.setLineDash([4, 4]);
      [[2 * KR, "Kugelbreite"], [1e-10, "Atom"]].forEach(function (m) {
        var y = yVon(m[0]);
        c.strokeStyle = rgba(gelb, 0.6); c.beginPath(); c.moveTo(dl, y); c.lineTo(dr, y); c.stroke();
        c.fillStyle = rgba(gelb);
        if (schmal) { c.textAlign = "right"; c.textBaseline = "bottom"; c.fillText(m[1], dr, y - 2); }
        else { c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(m[1], dr + 8, y); }
      });
      c.setLineDash([]);
      c.textAlign = "center"; c.textBaseline = "top"; c.fillStyle = rgba(schwach);
      for (i = 1; i <= nMax; i++) c.fillText(String(i), xVon(i), du + 6);
      c.textAlign = "right";
      c.fillText("Stoß", dl - 8, du + 6);

      var n = stoesseBisher();
      if (n > 0) {
        c.strokeStyle = rgba(text, 0.55); c.lineWidth = 1.5;
        c.beginPath();
        for (i = 0; i < n; i++) {
          if (i === 0) c.moveTo(xVon(1), yVon(v.stoesse[0].d)); else c.lineTo(xVon(i + 1), yVon(v.stoesse[i].d));
        }
        c.stroke();
        for (i = 0; i < n; i++) {
          c.beginPath(); c.arc(xVon(i + 1), yVon(v.stoesse[i].d), 4.5, 0, 2 * Math.PI);
          c.fillStyle = rgba(i < v.gleich ? text : rot); c.fill();
        }
      }
      c.lineWidth = 1;
    }

    neu();
  }

  I.modell("billardchaos", billardchaos);
})(window.Interaktiv);
