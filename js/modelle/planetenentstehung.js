/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/planetenentstehung.html
   =========================================================================
   Modelle: mondgeburt (neu 2026-12-19).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/planetenentstehung.js"></script>
   Bausteine (leinwand, regler, knopf …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  /* =======================================================================
     MODELL: MONDGEBURT – aus der Trümmerscheibe nach dem Theia-Stoß
     wächst der Mond (N-Körper-Rechnung, eben).
     Einheiten: G = 1, Erdmasse = 1, Erdradius R_E = 1.
       Zeiteinheit √(R_E³/(G M_E)) = 805,5 s, Umlauf an der Oberfläche 2π.
     Bewegung: Erde fest in der Mitte, jeder Brocken zieht jeden an
       (Leapfrog „Kick-Drift-Kick“, Schritt 0,02, kleine Glättung).
     Verschmelzen (wie Canup/Ida): zwei Brocken berühren sich
       (Abstand < R₁ + R₂, Radius aus Mondgestein-Dichte: R = (m/0,606)^(1/3))
       UND sie wären als Paar gegen die Gezeiten der Erde gebunden:
       R₁ + R₂ < Hill-Radius r_H = r · ((m₁ + m₂)/3)^(1/3).
       Für gleich große Brocken folgt daraus r > 2,7 R_E: die Roche-Grenze
       (für flüssiges Mondgestein 2,9 R_E, als gestrichelter Kreis gezeichnet).
       Innerhalb fliegen die Brocken durcheinander hindurch.
     Start: 200 gleiche Brocken, Bahnradien gleichverteilt im Logarithmus
       zwischen 1,2 und 6 R_E, Exzentrizität bis 0,1, Gesamtmasse wählbar.
     Wer unter 1 R_E kommt, stürzt auf die Erde; über 80 R_E gilt als entkommen.
     Nachgerechnet in Python (Saat 1–3): je nach Wurf ein Mond von 0,2 bis
     1,2 Mondmassen bei 2,5 bis 7 R_E, manchmal zwei.
     ======================================================================= */
  var ML = 0.0123, RHO = 0.606, ZE = 805.5, DT = 0.02, T_ENDE = 1400;
  var ROCHE = 2.9, N0 = 200, HEUTE = 60.3;

  function mondgeburt(fig) {
    var z0 = { masse: 1, saat: 1, weit: false, spielt: false, rechnet: false };
    var MASSEN = [1.5, 2.5, 4];
    var teil = geruest(fig);
    var wahlM = auswahl(teil.bedienung, "Scheibe:", "Masse der Trümmerscheibe",
      ["1,5 Mondmassen", "2,5 Mondmassen", "4 Mondmassen"], function (i) { z0.masse = i; start(); });
    var wahlA = auswahl(teil.bedienung, "Ansicht:", "Ausschnitt wählen",
      ["Nah", "Mit heutiger Mondbahn"], function (i) { z0.weit = i === 1; zeigen(); });
    var bild = leinwand(teil.buehne, "mg-buehne", "Trümmerscheibe um die junge Erde",
      function (b) { return b < 560 ? Math.round(b * 1.05) : begrenze(b * 0.64, 380, 560); }, function () { malen(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z0.rechnet) return;
      if (z0.spielt) { z0.spielt = false; anzeigen(); return; }
      if (s.t >= T_ENDE) start();
      if (wenigBewegung) { bisZumEnde(); return; }
      z0.spielt = true; anzeigen(); letzte = null; requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Neu würfeln", null, function () { z0.saat++; start(); });
    knopf(teil.knoepfe, "Von vorn", null, function () { start(); });
    var werte = werteLeiste(teil.bedienung, [
      ["t", "Zeit seit dem Zusammenstoß"], ["n", "Brocken in der Scheibe"],
      ["m", "Größter Brocken"], ["r", "Sein Abstand und Umlauf"],
      ["e", "Auf die Erde gestürzt"]
    ]);

    /* ---------- Zustand der Rechnung ---------- */
    var s = null, letzte = null, blitze = [];
    function start() {
      z0.spielt = false; z0.rechnet = false; blitze = [];
      var r = zufall(1000 + z0.saat * 7919 + z0.masse * 31);
      var md = MASSEN[z0.masse] * ML;
      s = { t: 0, n: N0, x: [], y: [], vx: [], vy: [], m: [], ax: [], ay: [], spur: [],
            erde: 0, weg: 0, start: md, stoesse: 0 };
      for (var i = 0; i < N0; i++) {
        var a = 1.2 * Math.pow(5, r()), e = r() * 0.1, M = r() * 2 * Math.PI, w = r() * 2 * Math.PI;
        var rr = a * (1 - e * Math.cos(M)), th = M + w, vk = Math.sqrt(2 / rr - 1 / a);
        s.x.push(rr * Math.cos(th)); s.y.push(rr * Math.sin(th));
        s.vx.push(-Math.sin(th) * vk); s.vy.push(Math.cos(th) * vk);
        s.m.push(md / N0); s.ax.push(0); s.ay.push(0); s.spur.push([]);
      }
      kraefte();
      zeigen();
    }

    /* Beschleunigungen; liefert Liste der Paare, die verschmelzen */
    function kraefte() {
      var n = s.n, x = s.x, y = s.y, m = s.m, ax = s.ax, ay = s.ay, paare = null;
      var R = new Array(n), rr = new Array(n), i, j;
      for (i = 0; i < n; i++) {
        var r2 = x[i] * x[i] + y[i] * y[i], r1 = Math.sqrt(r2), q = 1 / (r2 * r1);
        ax[i] = -x[i] * q; ay[i] = -y[i] * q;
        R[i] = Math.cbrt(m[i] / RHO); rr[i] = r1;
      }
      for (i = 0; i < n; i++) {
        var xi = x[i], yi = y[i], mi = m[i], Ri = R[i];
        for (j = i + 1; j < n; j++) {
          var dx = x[j] - xi, dy = y[j] - yi, d2 = dx * dx + dy * dy + 1e-6;
          var f = 1 / (d2 * Math.sqrt(d2));
          ax[i] += m[j] * dx * f; ay[i] += m[j] * dy * f;
          ax[j] -= mi * dx * f; ay[j] -= mi * dy * f;
          var ss = Ri + R[j];
          if (d2 < ss * ss) {
            var rH = 0.5 * (rr[i] + rr[j]) * Math.cbrt((mi + m[j]) / 3);
            if (ss < rH) { (paare || (paare = [])).push(i, j); }
          }
        }
      }
      return paare;
    }

    function verschmelzen(paare) {
      var weg = {}, k;
      for (k = 0; k < paare.length; k += 2) {
        var i = paare[k], j = paare[k + 1];
        if (weg[i] || weg[j]) continue;
        var mi = s.m[i], mj = s.m[j], mm = mi + mj;
        if (mj > mi) { s.spur[i] = s.spur[j]; }
        s.x[i] = (mi * s.x[i] + mj * s.x[j]) / mm; s.y[i] = (mi * s.y[i] + mj * s.y[j]) / mm;
        s.vx[i] = (mi * s.vx[i] + mj * s.vx[j]) / mm; s.vy[i] = (mi * s.vy[i] + mj * s.vy[j]) / mm;
        s.m[i] = mm; weg[j] = true; s.stoesse++;
        blitze.push({ x: s.x[i], y: s.y[i], alter: 0, staerke: Math.min(1, 0.35 + 14 * Math.min(mi, mj) / ML) });
      }
      entferne(function (i) { return weg[i]; });
    }
    function entferne(raus) {
      var felder = ["x", "y", "vx", "vy", "m", "ax", "ay", "spur"], j = 0;
      for (var i = 0; i < s.n; i++) {
        if (raus(i)) continue;
        if (j !== i) felder.forEach(function (f) { s[f][j] = s[f][i]; });
        j++;
      }
      felder.forEach(function (f) { s[f].length = j; });
      s.n = j;
    }

    function schritt() {
      var n = s.n, i, h = 0.5 * DT;
      for (i = 0; i < n; i++) {
        s.vx[i] += h * s.ax[i]; s.vy[i] += h * s.ay[i];
        s.x[i] += DT * s.vx[i]; s.y[i] += DT * s.vy[i];
      }
      var paare = kraefte();
      if (paare) { verschmelzen(paare); kraefte(); }
      for (i = 0; i < s.n; i++) { s.vx[i] += h * s.ax[i]; s.vy[i] += h * s.ay[i]; }
      /* Absturz auf die Erde, Flucht */
      var raus = false;
      for (i = 0; i < s.n; i++) {
        var r2 = s.x[i] * s.x[i] + s.y[i] * s.y[i];
        if (r2 < 1) { s.erde += s.m[i]; raus = true; s.m[i] = -1; }
        else if (r2 > 6400) { s.weg += s.m[i]; raus = true; s.m[i] = -1; }
      }
      if (raus) { entferne(function (k) { return s.m[k] < 0; }); kraefte(); }
      s.t += DT;
    }
    function spurenMerken() {
      for (var i = 0; i < s.n; i++) {
        if (s.m[i] < 0.08 * ML) continue;
        var sp = s.spur[i];
        sp.push([s.x[i], s.y[i]]);
        if (sp.length > 70) sp.shift();
      }
    }

    function takt(j) {
      if (!z0.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      var ziel = Math.round(dt * 22 / DT), t0 = performance.now();
      for (var k = 0; k < ziel && s.t < T_ENDE; k++) {
        schritt();
        if (k % 4 === 0) spurenMerken();
        if (performance.now() - t0 > 22) break;
      }
      blitze.forEach(function (b) { b.alter += dt; });
      blitze = blitze.filter(function (b) { return b.alter < 0.7; });
      if (s.t >= T_ENDE) z0.spielt = false;
      zeigen();
      if (z0.spielt) requestAnimationFrame(takt);
    }
    /* Reduzierte Bewegung: in Häppchen bis zum Ende rechnen, dann zeigen */
    function bisZumEnde() {
      z0.rechnet = true; los.textContent = "… rechnet";
      (function stueck() {
        var t0 = performance.now();
        while (s.t < T_ENDE && performance.now() - t0 < 40) { schritt(); }
        if (s.t < T_ENDE) { setTimeout(stueck, 0); return; }
        z0.rechnet = false; blitze = []; zeigen();
      })();
    }

    function anzeigen() {
      if (!z0.rechnet) los.textContent = z0.spielt ? "❚❚ Anhalten" : (s && s.t >= T_ENDE ? "▶ Noch einmal" : "▶ Abspielen");
    }
    function zeitText(t) {
      var h = t * ZE / 3600;
      return h < 48 ? zahl(h, 0) + " Stunden" : zahl(h / 24, 1) + " Tage";
    }
    function groesste() {
      var a = -1, b = -1;
      for (var i = 0; i < s.n; i++) {
        if (a < 0 || s.m[i] > s.m[a]) { b = a; a = i; }
        else if (b < 0 || s.m[i] > s.m[b]) b = i;
      }
      return [a, b];
    }
    function bahn(i) {
      var r = Math.hypot(s.x[i], s.y[i]), v2 = s.vx[i] * s.vx[i] + s.vy[i] * s.vy[i];
      var a = 1 / (2 / r - v2);
      return { r: r, a: a, P: a > 0 ? 2 * Math.PI * Math.pow(a, 1.5) * ZE / 3600 : Infinity };
    }

    function zeigen() {
      markiere(wahlM, z0.masse); markiere(wahlA, z0.weit ? 1 : 0);
      anzeigen();
      var g = groesste(), i = g[0], mGross = s.m[i] / ML, b = bahn(i);
      var zweiter = g[1] >= 0 && s.m[g[1]] > 0.3 * ML;
      werte.t.textContent = zeitText(s.t);
      werte.n.textContent = String(s.n);
      werte.m.textContent = zahl(mGross, mGross < 0.1 ? 3 : 2) + " Mondmassen";
      var abst = isFinite(b.P) ? b.a : b.r;                               // mittlerer Abstand, passt zur Umlaufzeit
      werte.r.textContent = (isFinite(b.P) ? "im Mittel " : "") + zahl(abst, 1) + " Erdradien (" + tausender(Math.round(abst * 6371 / 100) * 100) + " km), " +
        (isFinite(b.P) ? zahl(b.P, 0) + " h" : "entkommt");
      werte.e.textContent = zahl(s.erde / ML, 2) + " Mondmassen";
      var satz;
      if (s.t === 0) {
        satz = "Kurz nach dem Zusammenstoß mit Theia: " + N0 + " glühende Brocken mit zusammen " +
          zahl(s.start / ML, 1) + " Mondmassen kreisen um die junge Erde, die selbst noch glüht. Drück auf „Abspielen“.";
      } else if (s.t < T_ENDE && mGross < 0.3) {
        satz = "Außerhalb der Roche-Grenze kleben die Brocken zusammen, jeder Lichtblitz ist ein Zusammenstoß. Innerhalb der Grenze ziehen die Gezeiten der Erde fast jeden Klumpen wieder auseinander: Dort fliegen die Brocken meist nur aneinander vorbei, viele stürzen auf die Erde.";
      } else if (s.t < T_ENDE) {
        satz = "Ein Mondkeim mit " + zahl(mGross, 2) + " Mondmassen wächst im Mittel " + zahl(abst, 1) +
          " Erdradien von der Erde entfernt. Er sammelt alles ein, was seine Bahn kreuzt, und schleudert andere Brocken hinaus oder auf die Erde.";
      } else if (mGross < 0.3) {
        satz = "Diesmal ist kein richtiger Mond entstanden, nur kleine Brocken mit höchstens " + zahl(mGross, 2) +
          " Mondmassen. Die Scheibe war zu leicht oder lag zu dicht an der Erde. Probier eine schwerere Scheibe.";
      } else {
        satz = "Fertig: Ein Mond mit " + zahl(mGross, 2) + " Mondmassen kreist im Mittel " + zahl(abst, 1) +
          " Erdradien von der Erde entfernt, einmal herum in " + (isFinite(b.P) ? zahl(b.P, 0) : "–") +
          " Stunden. Heute ist der Mond 60 Erdradien weit weg und braucht 27 Tage. " +
          (zweiter ? "Diesmal sind sogar zwei große Monde entstanden. Ihre Bahnen würden sich später stören, bis sie zusammenstoßen oder einer verloren geht." :
            zahl(s.erde / ML, 1) + " Mondmassen sind auf die Erde zurückgestürzt.");
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
      bild.canvas.setAttribute("aria-label", "Trümmerscheibe um die junge Erde, von oben. " + satz);
      malen();
    }

    /* ---------- Zeichnen ---------- */
    var sterne = (function () { var r = zufall(31), l = []; for (var i = 0; i < 240; i++) l.push([r(), r(), r()]); return l; })();
    function malen() {
      if (!s) return;
      var c = bild.ctx, B = bild.b, H = bild.h, schmal = B < 560;
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), titel = farbe("hr-titel");
      var glut = farbe("stern-glut"), heiss = farbe("stern-co"), gold = farbe("stern-he"), kuehl = farbe("stern-fe"), blau = farbe("stern-sn-3");
      c.save();
      c.clearRect(0, 0, B, H);
      rund(c, 0, 0, B, H, 12); c.fillStyle = rgba(himmel); c.fill(); c.clip();
      sterne.forEach(function (p) { c.fillStyle = rgba(text, 0.1 + p[2] * 0.3); c.fillRect(p[0] * B, p[1] * H, 1.2, 1.2); });

      var sicht = z0.weit ? HEUTE * 1.08 : (schmal ? 8.5 : 10.5);
      var k = Math.min(B, H) / 2 / sicht, cx = B / 2, cy = H / 2;
      function X(x) { return cx + x * k; } function Y(y) { return cy - y * k; }

      /* Abkühlen: Farbe der Brocken von glühend zu grau */
      var abk = begrenze(s.t / T_ENDE, 0, 1);
      var brockenFarbe = mische(mische(gold, heiss, 0.3), kuehl, abk * 0.75);

      /* Roche-Grenze und heutige Mondbahn */
      kreisLinie(c, cx, cy, ROCHE * k, rgba(blau, 0.7), [4, 5]);
      if (z0.weit) kreisLinie(c, cx, cy, HEUTE * k, rgba(text, 0.45), [2, 6]);

      /* Spuren der größeren Körper */
      c.lineCap = "round"; c.lineJoin = "round";
      for (var i = 0; i < s.n; i++) {
        var sp = s.spur[i];
        if (s.m[i] < 0.08 * ML || sp.length < 2) continue;
        c.strokeStyle = rgba(brockenFarbe, 0.35); c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(X(sp[0][0]), Y(sp[0][1]));
        for (var q = 1; q < sp.length; q++) c.lineTo(X(sp[q][0]), Y(sp[q][1]));
        c.lineTo(X(s.x[i]), Y(s.y[i]));
        c.stroke();
      }

      /* Die glühende Erde */
      var er = Math.max(k, 3);
      var hof = c.createRadialGradient(cx, cy, er * 0.9, cx, cy, er * 2.4);
      hof.addColorStop(0, rgba(heiss, 0.45 * (1 - 0.5 * abk))); hof.addColorStop(1, rgba(heiss, 0));
      c.fillStyle = hof; c.beginPath(); c.arc(cx, cy, er * 2.4, 0, 2 * Math.PI); c.fill();
      var kug = c.createRadialGradient(cx - er * 0.3, cy - er * 0.3, er * 0.1, cx, cy, er);
      kug.addColorStop(0, rgba(glut)); kug.addColorStop(0.55, rgba(heiss)); kug.addColorStop(1, rgba(mische(heiss, [90, 20, 10, 1], 0.6)));
      c.fillStyle = kug; c.beginPath(); c.arc(cx, cy, er, 0, 2 * Math.PI); c.fill();

      /* Brocken mit Leuchten */
      c.globalCompositeOperation = "lighter";
      for (i = 0; i < s.n; i++) {
        var rp = Math.cbrt(s.m[i] / RHO) * k, px = X(s.x[i]), py = Y(s.y[i]);
        var gr = Math.max(rp * 2.6, z0.weit ? 2.5 : 4);
        var gl = c.createRadialGradient(px, py, 0, px, py, gr);
        gl.addColorStop(0, rgba(brockenFarbe, 0.55)); gl.addColorStop(1, rgba(brockenFarbe, 0));
        c.fillStyle = gl; c.beginPath(); c.arc(px, py, gr, 0, 2 * Math.PI); c.fill();
      }
      blitze.forEach(function (b) {
        var u = 1 - b.alter / 0.7, rad = (6 + 22 * b.staerke) * (0.6 + 0.4 * u);
        var g2 = c.createRadialGradient(X(b.x), Y(b.y), 0, X(b.x), Y(b.y), rad);
        g2.addColorStop(0, rgba([255, 255, 255, 1], 0.9 * u)); g2.addColorStop(0.3, rgba(gold, 0.6 * u)); g2.addColorStop(1, rgba(heiss, 0));
        c.fillStyle = g2; c.beginPath(); c.arc(X(b.x), Y(b.y), rad, 0, 2 * Math.PI); c.fill();
      });
      c.globalCompositeOperation = "source-over";
      for (i = 0; i < s.n; i++) {
        var rk = Math.max(Math.cbrt(s.m[i] / RHO) * k, z0.weit ? 0.9 : 1.3);
        c.fillStyle = rgba(mische(brockenFarbe, [255, 255, 255, 1], 0.35));
        c.beginPath(); c.arc(X(s.x[i]), Y(s.y[i]), rk, 0, 2 * Math.PI); c.fill();
      }

      /* Beschriftungen */
      var g = groesste(), gi = g[0];
      if (s.m[gi] > 0.3 * ML) {
        var mx = X(s.x[gi]), my = Y(s.y[gi]), mr = Math.max(Math.cbrt(s.m[gi] / RHO) * k, 2);
        schrift(c, "600 12px", rgba(text), "Mond", mx + mr + 6, my - mr - 4, "left", himmel);
      }
      if (g[1] >= 0 && s.m[g[1]] > 0.3 * ML) {
        var nx = X(s.x[g[1]]), ny = Y(s.y[g[1]]), nr = Math.max(Math.cbrt(s.m[g[1]] / RHO) * k, 2);
        schrift(c, "600 12px", rgba(text), "zweiter Mond", nx + nr + 6, ny + nr + 12, "left", himmel);
      }
      var w = -0.75;
      schrift(c, "600 11px", rgba(blau), "Roche-Grenze", cx + ROCHE * k * Math.cos(w) + 6, cy - ROCHE * k * Math.sin(w) + 12, "left", himmel);
      if (z0.weit) {
        schrift(c, "500 11px", rgba(text, 0.85), "heutige Mondbahn: 60 Erdradien", cx, cy - HEUTE * k - 6, "center", himmel);
      } else {
        schrift(c, "600 11px", rgba(text, 0.9), "Erde", cx, cy + er + 14, "center", himmel);
      }
      /* Maßstab: 1 bzw. 10 Erdradien */
      var me = z0.weit ? 10 : 1, ly = H - 16, lx = 16;
      c.strokeStyle = rgba(text, 0.7); c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx, ly); c.lineTo(lx + me * k, ly); c.lineTo(lx + me * k, ly - 4); c.stroke();
      schrift(c, "500 11px", rgba(schwach), (me === 1 ? "1 Erdradius = 6371 km" : "10 Erdradien = 63 710 km"), lx + me * k + 8, ly, "left", himmel);
      schrift(c, schmal ? "700 14px" : "700 16px", rgba(titel), zeitText(s.t) + " nach dem Stoß", B - 14, schmal ? 22 : 26, "right", himmel);
      c.restore();
    }

    start();
  }

  function kreisLinie(c, x, y, r, f, strich) {
    c.save(); c.setLineDash(strich); c.strokeStyle = f; c.lineWidth = 1.2;
    c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.stroke(); c.restore();
  }
  function rund(c, x, y, b, h2, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + b - r, y); c.quadraticCurveTo(x + b, y, x + b, y + r);
    c.lineTo(x + b, y + h2 - r); c.quadraticCurveTo(x + b, y + h2, x + b - r, y + h2);
    c.lineTo(x + r, y + h2); c.quadraticCurveTo(x, y + h2, x, y + h2 - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function schrift(c, art, farbeText, inhalt, x, y, anker, rand) {
    c.font = art + " Inter, system-ui, sans-serif";
    c.textAlign = anker || "left";
    c.textBaseline = "alphabetic";
    if (rand) {
      c.lineJoin = "round"; c.lineWidth = 3.5; c.strokeStyle = rgba(rand, 0.9);
      c.strokeText(inhalt, x, y);
    }
    c.fillStyle = farbeText;
    c.fillText(inhalt, x, y);
  }

  I.modell("mondgeburt", mondgeburt);
})(window.Interaktiv);
