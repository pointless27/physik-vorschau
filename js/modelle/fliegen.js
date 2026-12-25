

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var FORMEN = [
    { name: "Gewölbt",     mx: -0.08, my: 0.07,  abriss: 15 },
    { name: "Symmetrisch", mx: -0.10, my: 0,     abriss: 15 },
    { name: "Flach",       mx: 0,     my: 0,     abriss: 10 },
    { name: "Umgedreht",   mx: -0.08, my: -0.07, abriss: 15 }
  ];
  var GRAD = Math.PI / 180;
  var X_START = -7;            // dort beginnen alle Stromlinien (Zeit 0)
  var PULS_ABSTAND = 2.2;      // Abstand der Rauchstöße
  var PULSE = 4;
  var TEMPO = 2.4;             // Zeiteinheiten pro Sekunde

  /* Zirkulation Γ einer Form beim Winkel a (Grad), mit geschätztem Einbruch
     nach dem Abriss */
  function zirkulation(form, a) {
    var R = Math.hypot(1 - form.mx, form.my), beta = Math.asin(form.my / R);
    var voll = function (w) { return 4 * Math.PI * R * Math.sin(w * GRAD + beta); };
    if (a <= form.abriss) return voll(a);
    var u = (a - form.abriss) / 2;
    return voll(form.abriss) * (1 - 0.4 * (1 - Math.exp(-u * u)));
  }
  var G_HOECHST = zirkulation(FORMEN[0], 15);

  /* Strömung für eine Form und einen Winkel: liefert Stromlinien als
     Listen [x, y, t] in Bildkoordinaten (Anströmung waagerecht von links) */
  function stroemung(form, a) {
    var mx = form.mx, my = form.my;
    var R = Math.hypot(1 - mx, my);
    var al = a * GRAD, ca = Math.cos(al), sa = Math.sin(al);
    var G = zirkulation(form, a);

    function vZeta(x, y) {                 // dζ/dt = konj(W') / |z'|²
      var dx = x - mx, dy = y - my, n = dx * dx + dy * dy;
      var p = dx * dx - dy * dy, q = 2 * dx * dy, n2 = p * p + q * q;
      var wr = ca - R * R * (ca * p + sa * q) / n2 + G / (2 * Math.PI * n) * dy;
      var wi = -sa - R * R * (sa * p - ca * q) / n2 + G / (2 * Math.PI * n) * dx;
      var zp = x * x - y * y, zq = 2 * x * y, zn = zp * zp + zq * zq;
      var ar = 1 - zp / zn, ai = zq / zn, betr = ar * ar + ai * ai;
      if (betr < 1e-9) betr = 1e-9;
      return [wr / betr, -wi / betr];
    }
    function bild(x, y) {                  // Z = (ζ + 1/ζ) e^(−iα)
      var n = x * x + y * y, zr = x + x / n, zi = y - y / n;
      return [zr * ca + zi * sa, -zr * sa + zi * ca];
    }
    function zurueck(X, Y) {               // Bildpunkt → ζ außerhalb des Kreises
      var zr = X * ca - Y * sa, zi = X * sa + Y * ca;
      var ur = zr * zr - zi * zi - 4, ui = 2 * zr * zi;
      var bu = Math.hypot(ur, ui);
      var sr = Math.sqrt((bu + ur) / 2), si = Math.sqrt(Math.max(0, (bu - ur) / 2));
      if (ui < 0) si = -si;
      var a1 = [(zr + sr) / 2, (zi + si) / 2], a2 = [(zr - sr) / 2, (zi - si) / 2];
      return Math.hypot(a1[0] - mx, a1[1] - my) > Math.hypot(a2[0] - mx, a2[1] - my) ? a1 : a2;
    }
    function linie(y0) {
      var ze = zurueck(X_START, y0), x = ze[0], y = ze[1], t = 0, aus = [];
      for (var i = 0; i < 1400; i++) {
        var B = bild(x, y);
        aus.push([B[0], B[1], t]);
        if (B[0] > 7.5) break;
        var k1 = vZeta(x, y);
        var dt = Math.min(0.06 / Math.max(Math.hypot(k1[0], k1[1]), 1e-6), 0.12);
        var k2 = vZeta(x + 0.5 * dt * k1[0], y + 0.5 * dt * k1[1]);
        var k3 = vZeta(x + 0.5 * dt * k2[0], y + 0.5 * dt * k2[1]);
        var k4 = vZeta(x + dt * k3[0], y + dt * k3[1]);
        x += dt * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6;
        y += dt * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6;
        t += dt;
        var dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
        if (d < R * 1.0005) { x = mx + dx / d * R * 1.0005; y = my + dy / d * R * 1.0005; }
      }
      return aus;
    }

    var umriss = [], beta = Math.asin(my / R), mitte = 0, anz = 0;
    for (var k = 0; k <= 120; k++) {
      var w = -beta + 2 * Math.PI * k / 120;
      var pkt = bild(mx + R * Math.cos(w), my + R * Math.sin(w));
      umriss.push(pkt);
      if (Math.abs(pkt[0]) < 0.25) { mitte += pkt[1]; anz++; }
    }
    mitte = anz ? mitte / anz : 0;

    var linien = [];
    for (var j = 0; j < 37; j++) {
      var l = linie(-3.42 + j * 0.19);
      var naechster = l[0], best = 1e9;
      for (var m = 0; m < l.length; m++) {
        if (Math.abs(l[m][0]) < best) { best = Math.abs(l[m][0]); naechster = l[m]; }
      }
      linien.push({ pkt: l, oben: naechster[1] > mitte, sichtbar: j % 2 === 0, zeiger: 0 });
    }
    return {
      linien: linien, umriss: umriss, G: G,
      vorn: bild(mx - Math.sqrt(R * R - my * my), 0), hinten: [2 * ca, -2 * sa],
      abgerissen: a > form.abriss
    };
  }

  /* Ort auf einer Stromlinie zur Zeit t (linear zwischen den Stützstellen) */
  function ortBei(l, t) {
    var p = l.pkt;
    if (t <= p[0][2] || t >= p[p.length - 1][2]) return null;
    var lo = 0, hi = p.length - 1;
    while (hi - lo > 1) { var mi = (lo + hi) >> 1; if (p[mi][2] <= t) lo = mi; else hi = mi; }
    var u = (t - p[lo][2]) / (p[hi][2] - p[lo][2]);
    return [p[lo][0] + u * (p[hi][0] - p[lo][0]), p[lo][1] + u * (p[hi][1] - p[lo][1])];
  }

  function fluegelWind(fig) {
    var z = { winkel: 6, form: 0, tau: 0, spielt: false, rauch: false };
    var teil = geruest(fig);
    var feld = stroemung(FORMEN[0], z.winkel);

    var wahl = auswahl(teil.bedienung, "Flügel:", "Form des Flügels wählen",
      FORMEN.map(function (f) { return f.name; }),
      function (i) { z.form = i; markiere(wahl, i); rechnen(); });
    markiere(wahl, 0);

    var bild = leinwand(teil.buehne, "fw-buehne",
      "Flügel im Schnitt mit den Stromlinien der Luft, die von links kommt",
      function (b) { return Math.round(b / breiteWelt(b) * 6.4); },
      function () { malen(); });

    regler(teil.regler, {
      name: "Anstellwinkel", min: -5, max: 20, schritt: 1, wert: z.winkel,
      anzeige: function (w) { return zahl(w, 0) + "°"; }
    }, function (w) { z.winkel = w; rechnen(); });

    var los = knopf(teil.knoepfe, "▶ Rauch starten", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      z.rauch = true;
      if (z.tau >= tauEnde()) z.tau = 0;
      if (wenigBewegung) { z.tau = PULS_ABSTAND * 2.6; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });

    var werte = werteLeiste(teil.bedienung, [["a", "Auftrieb"], ["s", "Strömung"]]);

    function breiteWelt(b) { return b < 560 ? 8.8 : 11.5; }
    function linksWelt(b) { return b < 560 ? -4.2 : -5.5; }
    function tauEnde() { return breiteWelt(bild.b) + (PULSE - 1) * PULS_ABSTAND + 1.5; }

    function rechnen() {
      feld = stroemung(FORMEN[z.form], z.winkel);
      anzeigen(); malen();
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.tau += dt * TEMPO;
      if (z.tau >= tauEnde()) { z.tau = tauEnde(); z.spielt = false; }
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Rauch starten";
      var anteil = 100 * feld.G / G_HOECHST;
      if (Math.abs(anteil) < 0.5) anteil = 0;
      werte.a.textContent = zahl(anteil, 0) + " %";
      werte.s.textContent = feld.abgerissen ? "abgerissen" : "liegt an";
      var satz;
      if (feld.abgerissen) satz = "Strömungsabriss: Die Luft folgt der Oberseite nicht mehr, der Auftrieb bricht ein.";
      else if (anteil === 0) satz = "Kein Auftrieb: Der Flügel lenkt die Luft weder nach unten noch nach oben.";
      else if (anteil < 0) satz = "Abtrieb: Der Flügel lenkt die Luft nach oben und wird selbst nach unten gedrückt.";
      else if (z.form === 3) satz = "Auch der umgedrehte Flügel lenkt Luft nach unten. Er braucht dafür nur mehr Winkel.";
      else if (z.form === 2) satz = "Ein flaches Blatt trägt, sobald es schräg im Wind steht. So fliegt ein Papierflieger.";
      else satz = "Der Flügel lenkt die Luft nach unten und wird selbst nach oben gedrückt.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var s = b / breiteWelt(b), x0 = -linksWelt(b) * s, y0 = h / 2 + 0.25 * s;
      function X(x) { return x0 + x * s; }
      function Y(y) { return y0 - y * s; }
      var schwach = farbe("hr-text-schwach"), hell = farbe("hr-text");
      var blau = farbe("hr-b"), rot = farbe("hr-k"), gelb = farbe("hr-titel"), himmel = farbe("hr-himmel");

      c.fillStyle = rgba(himmel);
      c.fillRect(0, 0, b, h);

      // Stromlinien
      c.lineWidth = 1.2; c.lineJoin = "round";
      c.strokeStyle = rgba(schwach, 0.6);
      feld.linien.forEach(function (l) {
        if (!l.sichtbar) return;
        c.beginPath();
        for (var i = 0; i < l.pkt.length; i++) {
          var p = l.pkt[i];
          if (i === 0) c.moveTo(X(p[0]), Y(p[1])); else c.lineTo(X(p[0]), Y(p[1]));
        }
        c.stroke();
      });

      // Rauchstöße
      if (z.rauch) {
        var versatz = linksWelt(b) - X_START;
        var r = b < 560 ? 3 : 3.6;
        for (var k = 0; k < PULSE; k++) {
          var T = z.tau + versatz - k * PULS_ABSTAND;
          if (T <= 0) continue;
          for (var i = 0; i < feld.linien.length; i++) {
            var l = feld.linien[i], o = ortBei(l, T);
            if (!o) continue;
            c.fillStyle = rgba(l.oben ? blau : rot);
            c.beginPath(); c.arc(X(o[0]), Y(o[1]), r, 0, 2 * Math.PI); c.fill();
          }
        }
      }

      // Wirbelgebiet nach dem Abriss (Skizze)
      if (feld.abgerissen) {
        var v = feld.vorn, hi = feld.hinten;
        var ax = v[0] + 0.12 * (hi[0] - v[0]), ay = v[1] + 0.12 * (hi[1] - v[1]) + 0.25;
        var ex = linksWelt(b) + breiteWelt(b) + 0.5, oben = v[1] + 0.75;
        c.fillStyle = rgba(himmel, 0.82);
        c.beginPath();
        c.moveTo(X(ax), Y(ay));
        c.bezierCurveTo(X(ax + 0.9), Y(oben + 0.25), X(hi[0]), Y(oben + 0.2), X(ex), Y(oben - 0.15));
        c.lineTo(X(ex), Y(hi[1] - 0.25));
        c.bezierCurveTo(X(hi[0] + 1.2), Y(hi[1] - 0.2), X(hi[0] + 0.4), Y(hi[1] - 0.05), X(hi[0]), Y(hi[1]));
        c.closePath(); c.fill();
        c.strokeStyle = rgba(schwach, 0.75); c.lineWidth = 1.3;
        var wirbel = [[0.30, 0.50, 0.26], [0.55, 0.35, 0.33], [0.78, 0.55, 0.3], [0.97, 0.3, 0.36], [1.22, 0.55, 0.3], [1.45, 0.3, 0.3], [1.7, 0.6, 0.3], [1.95, 0.35, 0.3]];
        var sehne = hi[0] - v[0];
        wirbel.forEach(function (wi, n) {
          var wx = v[0] + wi[0] * sehne;
          var unten = wi[0] <= 1 ? v[1] + (hi[1] - v[1]) * wi[0] + 0.15 : hi[1] - 0.1;
          var wy = unten + (oben - unten) * wi[1];
          c.beginPath();
          c.arc(X(wx), Y(wy), wi[2] * s * 0.55, n % 2 ? 0.4 : 3.5, (n % 2 ? 0.4 : 3.5) + 4.6, n % 2 === 1);
          c.stroke();
        });
        c.fillStyle = rgba(schwach);
        c.font = "12px Inter, sans-serif"; c.textAlign = "left";
        c.fillText("Wirbel (Skizze)", Math.min(X(hi[0] + 0.5), b - 104), Y(oben + 0.45));
      }

      // Flügel
      c.fillStyle = rgba(hell);
      c.strokeStyle = rgba(hell); c.lineWidth = 2;
      c.beginPath();
      feld.umriss.forEach(function (p, i) {
        if (i === 0) c.moveTo(X(p[0]), Y(p[1])); else c.lineTo(X(p[0]), Y(p[1]));
      });
      c.closePath(); c.fill(); c.stroke();

      // Pfeil für den Auftrieb
      var anteil = feld.G / G_HOECHST;
      if (Math.abs(anteil) > 0.02) {
        var fx = X(-0.6), fy = Y(feld.umriss.length ? 0.05 : 0), lang = anteil * 2.5 * s;
        var ziel = fy - lang, ri = lang > 0 ? 1 : -1;
        c.strokeStyle = rgba(gelb); c.fillStyle = rgba(gelb); c.lineWidth = 3; c.lineCap = "round";
        c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx, ziel + ri * 6); c.stroke();
        c.beginPath(); c.moveTo(fx, ziel); c.lineTo(fx - 6, ziel + ri * 10); c.lineTo(fx + 6, ziel + ri * 10); c.closePath(); c.fill();
        c.font = "600 13px Inter, sans-serif"; c.textAlign = "left";
        c.fillText(anteil > 0 ? "Auftrieb" : "Abtrieb", fx + 10, anteil > 0 ? Math.max(ziel + 12, 16) : Math.min(ziel - 2, h - 8));
      }

      c.fillStyle = rgba(schwach);
      c.font = "12px Inter, sans-serif"; c.textAlign = "left";
      c.fillText("Luft kommt von links →", 10, h - 10);
    }

    anzeigen(); malen();
  }

  I.modell("fluegelWind", fluegelWind);
})(window.Interaktiv);
