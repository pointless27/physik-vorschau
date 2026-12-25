/* =========================================================================
   Modell der Themenseite „Dunkle Materie“ (themen/astrophysik/dunkle-materie)
   haloSchalter: Galaxie mit den Massen von NGC 3198. Die Dunkle Materie lässt
   sich während der Drehung ausschalten, die Punkte folgen der neuen Kraft.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  /* PHYSIK. Längen in kpc (1 kpc = 3262 Lichtjahre), Tempo in km/s,
     Zeit in Millionen Jahren, Massen in Sonnenmassen.
     Sichtbar: dünne Scheibe mit exponentiell fallender Dichte (Freeman 1970),
       v² = 2 G M/R_d · y² [I0(y) K0(y) − I1(y) K1(y)],  y = r/(2 R_d),
       Sterne 3,5e10 mit R_d = 3,7 kpc, Gas 1,45e10 mit R_d = 10 kpc.
     Halo: v² = V0² [1 − (rc/r) arctan(r/rc)], an die Messwerte angepasst.
     Messwerte: Karukes, Salucci, Gentile 2015 (NGC 3198). */
  var G = 4.30091e-6;                 // kpc (km/s)² / Sonnenmasse
  var KM_S = 1.02271e-3;              // 1 km/s in kpc pro Million Jahre
  var LJ = 3261.6;                    // Lichtjahre pro kpc
  var V0 = 148, RC = 7.75;            // Halo
  var R_RAND = 48.2;                  // äußerster Messpunkt
  var MESSUNG = [[2, 79, 7], [4, 118, 5.6], [6, 144.2, 4.3], [8, 150.3, 4.3], [10.1, 152.1, 4.3],
    [12.1, 156.2, 4.3], [14.1, 161, 4.3], [16.1, 155.3, 4.3], [18.1, 148.7, 4.3], [20.1, 149.1, 4.3],
    [24.1, 146.2, 4.3], [28.1, 147.3, 4.3], [32.2, 148.4, 4.3], [36.2, 149.9, 4.3], [40.2, 150, 4.6],
    [44.2, 149.8, 4.3], [48.2, 151.9, 7.7]];

  /* Modifizierte Besselfunktionen I_n und K_n über ihre Integraldarstellung */
  function besselI(n, x) {
    var s = 0, N = 200;
    for (var k = 0; k < N; k++) {
      var w = Math.PI * (k + 0.5) / N;
      s += Math.exp(x * (Math.cos(w) - 1)) * Math.cos(n * w);     // ohne den Faktor e^x
    }
    return s / N;
  }
  function besselK(n, x) {
    var s = 0, d = 0.02;
    for (var k = 0; k < 600; k++) {
      var e = x * (Math.cosh(k * d) - 1);
      if (e > 40) break;
      s += (k ? 1 : 0.5) * Math.exp(-e) * Math.cosh(n * k * d);   // ohne den Faktor e^(−x)
    }
    return s * d;
  }
  function scheibe(r, masse, rd) {
    var y = r / (2 * rd);
    return 2 * G * masse / rd * y * y * (besselI(0, y) * besselK(0, y) - besselI(1, y) * besselK(1, y));
  }

  /* Tabelle von v² der sichtbaren Materie, damit die Bahnrechnung schnell ist */
  var SCHRITT = 0.5, TAB = [0];
  for (var i = 1; i <= 600; i++) {
    TAB.push(scheibe(i * SCHRITT, 3.5e10, 3.7) + scheibe(i * SCHRITT, 1.45e10, 10));
  }
  function v2Sichtbar(r) {
    var x = r / SCHRITT, k = Math.floor(x);
    if (k >= 600) return TAB[600] * 600 / x;                      // weit draußen wie eine Punktmasse
    return TAB[k] + (TAB[k + 1] - TAB[k]) * (x - k);
  }
  function v2Halo(r) { return V0 * V0 * (1 - RC / r * Math.atan(r / RC)); }
  function v2(r, anteil) { return v2Sichtbar(r) + anteil * v2Halo(r); }
  var M_HALO = v2Halo(R_RAND) * R_RAND / G;                       // bis zum äußersten Messpunkt

  var ANZAHL = 1500, T_ENDE = 6000, NEIGUNG = 0.5;                // Blick schräg auf die Scheibe

  function haloSchalter(fig) {
    var z = { t: 0, anteil: 1, spielt: false, sicht: 54, aus: null };
    var teile, spuren;
    var teil = geruest(fig);

    function neu() {
      var w = zufall(3198);
      teile = [];
      for (var k = 0; k < ANZAHL; k++) {
        var r = 0.8 + 48 * Math.pow(w(), 1.15), a = 2 * Math.PI * w(), v = Math.sqrt(v2(r, 1));
        var vr = 8 * (w() - 0.5), vt = v + 8 * (w() - 0.5);
        teile.push({
          x: r * Math.cos(a), y: r * Math.sin(a),
          vx: vr * Math.cos(a) - vt * Math.sin(a), vy: vr * Math.sin(a) + vt * Math.cos(a),
          f: r < 7 ? (w() < 0.6 ? 0 : 1) : (w() < 0.25 ? 1 : w() < 0.5 ? 2 : 3),
          g: 0.7 + 0.8 * w()
        });
      }
      /* drei markierte Punkte mit Spur: innen, in der Mitte, am Rand */
      spuren = [7, 24, 45].map(function (r, k) {
        var a = [2.4, 0.6, 4.4][k], v = Math.sqrt(v2(r, 1));
        var p = { x: r * Math.cos(a), y: r * Math.sin(a), vx: -v * Math.sin(a), vy: v * Math.cos(a), spur: [] };
        teile.push(p);
        return p;
      });
      z.t = 0; z.sicht = 54; z.aus = null;
    }

    /* Ein Zeitschritt (Leapfrog): halber Stoß, Flug, halber Stoß */
    function stoss(p, dt) {
      var rr = p.x * p.x + p.y * p.y + 0.01, a = -v2(Math.sqrt(rr), z.anteil) / rr * KM_S * dt;
      p.vx += a * p.x; p.vy += a * p.y;
    }
    function rechne(dauer) {
      var n = Math.max(1, Math.ceil(dauer / 1.5)), dt = dauer / n;
      for (var s = 0; s < n; s++) {
        for (var k = 0; k < teile.length; k++) {
          var p = teile[k];
          stoss(p, dt / 2);
          p.x += p.vx * KM_S * dt; p.y += p.vy * KM_S * dt;
          stoss(p, dt / 2);
        }
        z.t += dt;
        if (Math.floor(z.t / 12) !== Math.floor((z.t - dt) / 12)) spuren.forEach(function (p) {
          p.spur.push([p.x, p.y]);
          if (p.spur.length > 70) p.spur.shift();
        });
      }
    }
    function radien() {
      return teile.map(function (p) { return Math.sqrt(p.x * p.x + p.y * p.y); }).sort(function (a, b) { return a - b; });
    }

    var dm = regler(teil.regler, {
      name: "Dunkle Materie", min: 0, max: 200, schritt: 5, wert: 100,
      anzeige: function (w) { return w === 0 ? "keine" : w === 100 ? "100 % (wie gemessen)" : w + " %"; }
    }, function (w) { stelle(w / 100); });

    function stelle(anteil) {
      z.anteil = anteil;
      if (anteil === 0 && z.aus === null) z.aus = z.t;
      if (anteil > 0) z.aus = null;
      anzeigen(); malen();
    }

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      starten();
    });
    var schalter = knopf(teil.knoepfe, "Dunkle Materie ausschalten", "haupt", function () {
      var an = z.anteil > 0;
      dm.setze(an ? 0 : 100);
      stelle(an ? 0 : 1);
      if (!z.spielt) starten();
    });
    knopf(teil.knoepfe, "Von vorn", null, function () {
      z.spielt = false; z.anteil = 1; dm.setze(100); neu(); anzeigen(); malen();
    });

    var werte = werteLeiste(teil.bedienung, [["t", "Vergangene Zeit"], ["m", "Dunkle Masse"],
      ["v", "Passendes Tempo am Rand"], ["weg", "Davongeflogen"]]);

    var bild = leinwand(teil.buehne, "hs-buehne",
      "Schräger Blick auf eine rotierende Galaxie in einer Wolke aus Dunkler Materie, daneben ein Diagramm der Umlaufgeschwindigkeiten",
      function (b) { return b < 560 ? Math.round(b * 1.45) : begrenze(b * 0.58, 380, 520); },
      function () { malen(); });

    var letzte = null;
    function starten() {
      if (z.t >= T_ENDE) neu();
      if (wenigBewegung) { rechne(1200); z.sicht = zielSicht(); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    }
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      rechne(dt * 110);                                           // 110 Millionen Jahre pro Sekunde
      z.sicht += (zielSicht() - z.sicht) * Math.min(1, dt * 0.8);
      if (z.t >= T_ENDE) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }
    function zielSicht() {
      var r = radien();
      return begrenze(r[Math.floor(r.length * 0.8)] * 1.25, 54, 190);
    }

    function anzeigen() {
      var weg = teile.filter(function (p) { return p.x * p.x + p.y * p.y > 3600; }).length / teile.length;
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      schalter.textContent = z.anteil > 0 ? "Dunkle Materie ausschalten" : "Wieder einschalten";
      werte.t.textContent = tausender(Math.round(z.t / 10) * 10) + " Mio. Jahre";
      werte.m.textContent = z.anteil === 0 ? "keine" : tausender(Math.round(z.anteil * M_HALO / 1e9 / 5) * 5) + " Mrd. Sonnen";
      werte.v.textContent = zahl(Math.sqrt(v2(R_RAND, z.anteil)), 0) + " km/s";
      werte.weg.textContent = zahl(100 * weg, 0) + " %";
      var satz;
      if (z.t === 0 && z.anteil === 1) satz = "Start: Lass die Galaxie laufen und schalte dann die Dunkle Materie aus.";
      else if (z.anteil === 0 && weg < 0.05) satz = "Ohne Dunkle Materie reicht die Anziehung außen nicht mehr. Die Punkte laufen fast geradeaus weiter.";
      else if (z.anteil === 0) satz = "Der Rand löst sich auf. Zusammen bleibt nur der innere Teil, wo genug Sterne und Gas sind.";
      else if (weg > 0.05) satz = "Was schon zu weit weg ist, kommt nur langsam zurück oder zieht große Ellipsen. Eine geordnete Scheibe wird daraus nicht mehr.";
      else if (z.anteil > 1.02) satz = "Zu viel Dunkle Materie: Alles wird stärker nach innen gezogen, die Bahnen werden enger und eiern.";
      else if (z.anteil < 0.98) satz = "Weniger Dunkle Materie als gemessen: Die äußeren Bahnen weiten sich.";
      else satz = "Mit der gemessenen Menge Dunkler Materie bleibt die Galaxie stabil. Außen dauert ein Umlauf rund 2 Milliarden Jahre.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var gb = schmal ? b : b * 0.62, gh = schmal ? h * 0.56 : h;
      galaxie(c, gb, gh);
      if (schmal) diagramm(c, 40, gh + 28, b - 54, h - gh - 62);
      else diagramm(c, gb + 40, 46, b - gb - 58, h - 96);
    }

    function galaxie(c, b, h) {
      var mx = b / 2, my = h * 0.5, s = Math.min(b * 0.5, h * 0.62) / z.sicht;
      c.save();
      c.beginPath(); c.rect(0, 0, b, h); c.clip();

      /* Halo: Helligkeit wie die Dichte entlang der Blickrichtung, ∝ 1/√(r² + rc²) */
      if (z.anteil > 0) {
        var rh = 53 * s, g = c.createRadialGradient(mx, my, 0, mx, my, rh), lila = farbe("hr-masse");
        for (var k = 0; k <= 10; k++) {
          var r = 53 * k / 10, d = RC / Math.sqrt(r * r + RC * RC) * (1 - Math.pow(k / 10, 3));
          g.addColorStop(k / 10, rgba(lila, begrenze(0.42 * z.anteil * d + 0.05 * z.anteil * (1 - k / 10), 0, 0.8)));
        }
        c.fillStyle = g;
        c.beginPath(); c.arc(mx, my, rh, 0, 2 * Math.PI); c.fill();
      }

      /* Leuchten der Mitte */
      var kern = c.createRadialGradient(mx, my, 0, mx, my, 9 * s);
      kern.addColorStop(0, rgba(farbe("hr-titel"), 0.75));
      kern.addColorStop(1, rgba(farbe("hr-titel"), 0));
      c.save();
      c.translate(0, my * (1 - NEIGUNG * 1.3)); c.scale(1, NEIGUNG * 1.3);
      c.fillStyle = kern;
      c.beginPath(); c.arc(mx, my, 9 * s, 0, 2 * Math.PI); c.fill();
      c.restore();

      var farben = ["hr-g", "hr-k", "hr-a", "hr-b"].map(function (n) { return rgba(farbe(n), 0.9); });
      for (var f = 0; f < 4; f++) {
        c.fillStyle = farben[f];
        teile.forEach(function (p) {
          if (p.f !== f) return;
          c.fillRect(mx + p.x * s - p.g / 2, my - p.y * s * NEIGUNG - p.g / 2, p.g * 1.3, p.g * 1.3);
        });
      }

      var weiss = farbe("hr-spur");
      spuren.forEach(function (p) {
        c.lineWidth = 1.4;
        for (var k = 1; k < p.spur.length; k++) {
          c.strokeStyle = rgba(weiss, 0.65 * k / p.spur.length);
          c.beginPath();
          c.moveTo(mx + p.spur[k - 1][0] * s, my - p.spur[k - 1][1] * s * NEIGUNG);
          c.lineTo(mx + p.spur[k][0] * s, my - p.spur[k][1] * s * NEIGUNG);
          c.stroke();
        }
        c.fillStyle = rgba(weiss);
        c.beginPath(); c.arc(mx + p.x * s, my - p.y * s * NEIGUNG, 3.2, 0, 2 * Math.PI); c.fill();
      });

      /* Maßstab und Beschriftung */
      var lj = z.sicht > 100 ? 200000 : 100000, l = lj / LJ * s;
      c.strokeStyle = rgba(farbe("hr-text-schwach")); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(14, h - 16); c.lineTo(14 + l, h - 16); c.stroke();
      c.font = "12px Inter, sans-serif"; c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.fillText(tausender(lj) + " Lichtjahre", 14, h - 23);
      c.fillStyle = rgba(farbe(z.anteil > 0 ? "hr-masse" : "hr-text-schwach"));
      c.fillText(z.anteil > 0 ? "lila: Dunkle Materie (in echt unsichtbar)" : "Dunkle Materie ausgeschaltet", 14, 22);
      c.restore();
    }

    function diagramm(c, x0, y0, b, h) {
      var VMAX = 240, RMAX = 52;
      function X(r) { return x0 + b * r / RMAX; }
      function Y(v) { return y0 + h * (1 - v / VMAX); }
      c.font = "11px Inter, sans-serif";
      c.lineWidth = 1;
      [0, 100, 200].forEach(function (v) {
        c.strokeStyle = rgba(farbe("hr-linie"));
        c.beginPath(); c.moveTo(x0, Y(v)); c.lineTo(x0 + b, Y(v)); c.stroke();
        c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "right";
        c.fillText(String(v), x0 - 6, Y(v) + 4);
      });
      c.textAlign = "center";
      [50000, 100000, 150000].forEach(function (lj) { c.fillText(tausender(lj), X(lj / LJ), y0 + h + 16); });
      c.fillText("Abstand in Lichtjahren", x0 + b / 2, y0 + h + 31);
      c.textAlign = "left"; c.fillStyle = rgba(farbe("hr-titel"));
      c.fillText("Tempo in km/s", x0 - 24, y0 - 12);

      /* Tempo der einzelnen Punkte */
      c.save();
      c.beginPath(); c.rect(x0, y0, b, h); c.clip();
      c.fillStyle = rgba(farbe("hr-a"), 0.5);
      teile.forEach(function (p) {
        var r = Math.sqrt(p.x * p.x + p.y * p.y);
        if (r < RMAX) c.fillRect(X(r) - 0.8, Y(Math.sqrt(p.vx * p.vx + p.vy * p.vy)) - 0.8, 1.6, 1.6);
      });
      /* passendes Tempo für eine Kreisbahn */
      c.strokeStyle = rgba(farbe("hr-m")); c.lineWidth = 2.5; c.beginPath();
      for (var r = 0.5; r <= RMAX; r += 0.5) c.lineTo(X(r), Y(Math.sqrt(v2(r, z.anteil))));
      c.stroke();
      c.restore();

      /* Messwerte mit Fehlerbalken */
      c.strokeStyle = rgba(farbe("hr-titel")); c.fillStyle = rgba(farbe("hr-titel")); c.lineWidth = 1.2;
      MESSUNG.forEach(function (m) {
        c.beginPath(); c.moveTo(X(m[0]), Y(m[1] - m[2])); c.lineTo(X(m[0]), Y(m[1] + m[2])); c.stroke();
        c.beginPath(); c.arc(X(m[0]), Y(m[1]), 2.3, 0, 2 * Math.PI); c.fill();
      });

      /* Legende */
      var lx = x0 + 8, ly = Y(228);
      c.beginPath(); c.arc(lx + 5, ly - 4, 2.3, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("hr-text")); c.fillText("gemessen", lx + 16, ly);
      c.strokeStyle = rgba(farbe("hr-m")); c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(lx + 78, ly - 4); c.lineTo(lx + 90, ly - 4); c.stroke();
      c.fillText("passt zur Kreisbahn", lx + 95, ly);
    }

    neu(); anzeigen(); malen();
  }

  I.modell("haloSchalter", haloSchalter);
})(window.Interaktiv);
