/* =========================================================================
   Modell der Seite „Fahrrad ohne Fahrer“ (themen/alltag/fahrrad.html)
   fahrradSchubs: ein rollendes Fahrrad ohne Fahrer bekommt einen Schubs.

   PHYSIK: linearisierte Whipple-Gleichungen (Meijaard, Papadopoulos, Ruina,
   Schwab 2007) für Neigung phi und Lenkwinkel delta:
       M q'' + v C1 q' + (g K0 + v² K2) q = 0,   q = (phi, delta)
   Die Matrizen baut matrizen() aus Maßen und Massen der vier Teile
   (Hinterrad, Rahmen, Lenker mit Gabel, Vorderrad). Kontrolle in Python:
   Vergleichsrad der Arbeit 2007 stabil von 4,29 bis 6,02 m/s.
   Räder:
     normal   Batavus ohne Fahrer, 19,2 kg (Massen und Trägheitsmomente aus
              Kooijman, Schwab, Meijaard 2008), Nachlauf 7 cm (übliche Gabel,
              Annahme)                              stabil 4,10 bis 5,65 m/s
     gedreht  dasselbe Rad mit umgedrehter Gabel, Nachlauf 19 cm (so wurde es
              im Versuch benutzt)                   stabil 3,99 bis 7,89 m/s
     ohneKreisel  wie normal, Drehimpuls der Räder null         nie stabil
     delft    Zwei-Massen-Rad (Kooijman u. a., Science 2011, theoretische
              Werte), kein Kreisel, kein Nachlauf   stabil ab 2,85 m/s
     fest     wie normal, Lenker blockiert: umgekehrtes Pendel  nie stabil
   Ab KIPPT Grad gelten die linearen Gleichungen nicht mehr, dann fällt das
   Rad als Pendel um.
   Achsen: x nach vorn, y nach rechts, h nach oben; rechts ist positiv.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var G = 9.81, GRAD = 180 / Math.PI;
  var DT = 0.001;                 // Rechenschritt in s
  var KIPPT = 45 / GRAD;          // ab hier nur noch freier Fall zur Seite
  var LIEGT = 82 / GRAD;          // so liegt das Rad am Boden
  var SCHUBS = 0.35;              // Kippgeschwindigkeit nach dem Schubs in 1/s
  var DAUER = 8;                  // Zeitfenster der Kurve in s

  /* Maße in m, Massen in kg, Trägheitsmomente in kg m²; hoch = Höhe über dem Boden */
  function batavus(nachlauf, kreisel) {
    return {
      w: 1.01, c: nachlauf, lam: 21 / GRAD, kreisel: kreisel,
      R: { r: 0.35, m: 2.56, xx: 0.078, yy: 0.156 },
      B: { x: 0.32, hoch: 0.627, m: 12.06, xx: 0.8155, xz: 0.0327, zz: 1.0825 },
      H: { x: 0.907, hoch: 0.8, m: 2.54, xx: 0.086, xz: -0.0311, zz: 0.0169 },
      F: { r: 0.3485, m: 2.05, xx: 0.081, yy: 0.162 }
    };
  }
  var DELFT = {
    w: 1, c: 0, lam: 5 / GRAD, kreisel: 0, delft: true,
    R: { r: 0.05, m: 0, xx: 0, yy: 0 },
    B: { x: 1.2, hoch: 0.4, m: 10, xx: 0, xz: 0, zz: 0 },
    H: { x: 1.02, hoch: 0.2, m: 1, xx: 0, xz: 0, zz: 0 },
    F: { r: 0.05, m: 0, xx: 0, yy: 0 }
  };
  var RAEDER = [
    { name: "Normales Rad", rad: batavus(0.07, 1), stabil: "15 bis 20 km/h", bis: 20 },
    { name: "Lenker fest", rad: batavus(0.07, 1), fest: true, stabil: "bei keinem Tempo" },
    { name: "Gabel umgedreht", rad: batavus(0.19, 1), stabil: "15 bis 28 km/h", bis: 28 },
    { name: "Räder ohne Kreisel", rad: batavus(0.07, 0), stabil: "bei keinem Tempo" },
    { name: "Delfter Rad", rad: DELFT, stabil: "ab 11 km/h" }
  ];

  /* Matrizen der Whipple-Gleichungen (Bezeichnungen wie in der Arbeit 2007,
     dort zeigt z nach unten, deshalb das Minus vor den Höhen) */
  function matrizen(p) {
    var R = p.R, B = p.B, H = p.H, F = p.F, w = p.w, c = p.c;
    var zB = -B.hoch, zH = -H.hoch;
    var mT = R.m + B.m + H.m + F.m;
    var xT = (B.x * B.m + H.x * H.m + w * F.m) / mT;
    var zT = (-R.r * R.m + zB * B.m + zH * H.m - F.r * F.m) / mT;
    var Txx = R.xx + B.xx + H.xx + F.xx + R.m * R.r * R.r + B.m * zB * zB + H.m * zH * zH + F.m * F.r * F.r;
    var Txz = B.xz + H.xz - B.m * B.x * zB - H.m * H.x * zH + F.m * w * F.r;
    var Tzz = R.xx + B.zz + H.zz + F.xx + B.m * B.x * B.x + H.m * H.x * H.x + F.m * w * w;
    var mA = H.m + F.m;
    var xA = (H.x * H.m + w * F.m) / mA, zA = (zH * H.m - F.r * F.m) / mA;
    var Axx = H.xx + F.xx + H.m * (zH - zA) * (zH - zA) + F.m * (F.r + zA) * (F.r + zA);
    var Axz = H.xz - H.m * (H.x - xA) * (zH - zA) + F.m * (w - xA) * (F.r + zA);
    var Azz = H.zz + F.xx + H.m * (H.x - xA) * (H.x - xA) + F.m * (w - xA) * (w - xA);
    var s = Math.sin(p.lam), k = Math.cos(p.lam);
    var uA = (xA - w - c) * k - zA * s;
    var All = mA * uA * uA + Axx * s * s + 2 * Axz * s * k + Azz * k * k;
    var Alx = -mA * uA * zA + Axx * s + Axz * k;
    var Alz = mA * uA * xA + Axz * s + Azz * k;
    var mu = c / w * k;
    var SF = p.kreisel * F.yy / F.r, ST = p.kreisel * R.yy / R.r + SF;
    var SA = mA * uA + mu * mT * xT;
    return {
      M: [Txx, Alx + mu * Txz, Alx + mu * Txz, All + 2 * mu * Alz + mu * mu * Tzz],
      C1: [0, mu * ST + SF * k + Txz / w * k - mu * mT * zT, -(mu * ST + SF * k), Alz / w * k + mu * (SA + Tzz / w * k)],
      K0: [mT * zT, -SA, -SA, -SA * s],
      K2: [0, (ST - mT * zT) / w * k, 0, (SA + SF * s) / w * k]
    };
  }

  /* Beschleunigungen von Neigung und Lenkwinkel */
  function beschleunigung(m, v, phi, del, dphi, ddel) {
    var a = -(v * (m.C1[0] * dphi + m.C1[1] * ddel) + (G * m.K0[0] + v * v * m.K2[0]) * phi + (G * m.K0[1] + v * v * m.K2[1]) * del);
    var b = -(v * (m.C1[2] * dphi + m.C1[3] * ddel) + (G * m.K0[2] + v * v * m.K2[2]) * phi + (G * m.K0[3] + v * v * m.K2[3]) * del);
    var det = m.M[0] * m.M[3] - m.M[1] * m.M[2];
    return [(m.M[3] * a - m.M[1] * b) / det, (m.M[0] * b - m.M[2] * a) / det];
  }

  function fahrradSchubs(fig) {
    var z = { art: 0, tempo: 18, spielt: false };
    var m, s, verlauf, letzterSchubs, groesste;

    function neu() {
      m = matrizen(RAEDER[z.art].rad);
      /* Kein Start ist perfekt: 0,3° Neigung */
      s = { t: 0, phi: 0.3 / GRAD, del: 0, dphi: 0, ddel: 0, psi: 0, x: 0, y: 0, kamera: 0, gefallen: null, liegt: false };
      verlauf = [{ t: 0, phi: s.phi, del: 0 }];
      s.spur = []; s.x0 = 0;
      letzterSchubs = null; groesste = 0;
    }
    neu();

    function schritt() {
      var v = z.tempo / 3.6, p = RAEDER[z.art].rad;
      if (s.liegt) return;
      if (s.gefallen === null && Math.abs(s.phi) > KIPPT) { s.gefallen = s.t; s.ddel = 0; }
      if (RAEDER[z.art].fest || s.gefallen !== null) {
        s.dphi += DT * (-m.K0[0] * G / m.M[0]) * Math.sin(s.phi);
        s.phi += DT * s.dphi;
        if (Math.abs(s.phi) >= LIEGT) { s.phi = LIEGT * Math.sign(s.phi); s.liegt = true; }
      } else {
        var h = DT / 2;
        var a1 = beschleunigung(m, v, s.phi, s.del, s.dphi, s.ddel);
        var a2 = beschleunigung(m, v, s.phi + h * s.dphi, s.del + h * s.ddel, s.dphi + h * a1[0], s.ddel + h * a1[1]);
        s.phi += DT * (s.dphi + h * a1[0]); s.del += DT * (s.ddel + h * a1[1]);
        s.dphi += DT * a2[0]; s.ddel += DT * a2[1];
        if (Math.abs(s.del) > 1.2) { s.del = 1.2 * Math.sign(s.del); s.ddel = 0; }
      }
      /* Kurvenfahrt: Das Hinterrad rollt, wohin der Rahmen zeigt */
      s.psi += DT * (v * s.del + p.c * s.ddel) * Math.cos(p.lam) / p.w;
      s.x0 += DT * v;
      s.x += DT * v * Math.cos(s.psi); s.y += DT * v * Math.sin(s.psi);
      s.kamera += DT * 1.2 * (s.psi - s.kamera);
      s.t += DT;
      if (letzterSchubs !== null) groesste = Math.max(groesste, Math.abs(s.phi));
    }

    function vor(dt) {
      var n = Math.round(dt / DT);
      for (var i = 0; i < n && !s.liegt; i++) {
        schritt();
        if (Math.round(s.t / DT) % 20 === 0) {
          verlauf.push({ t: s.t, phi: s.phi, del: s.del });
          var p = RAEDER[z.art].rad;
          s.spur.push([s.x, s.y, s.x + p.w * Math.cos(s.psi), s.y + p.w * Math.sin(s.psi)]);
          if (s.spur.length > 500) s.spur.shift();
        }
      }
      while (verlauf.length && verlauf[0].t < s.t - DAUER - 0.1) verlauf.shift();
    }

    function schubs(richtung) {
      if (s.liegt || s.gefallen !== null) neu();
      /* Stoß gegen den Rahmen: wirkt nur auf die Neigung, der Lenker reagiert über M */
      var det = m.M[0] * m.M[3] - m.M[1] * m.M[2], stoss = richtung * SCHUBS * m.M[0];
      if (RAEDER[z.art].fest) s.dphi += richtung * SCHUBS;
      else { s.dphi += m.M[3] * stoss / det; s.ddel -= m.M[2] * stoss / det; }
      letzterSchubs = s.t; groesste = 0;
      if (wenigBewegung) { vor(DAUER - 1); anzeigen(); malen(); return; }
      starten();
    }

    var teil = geruest(fig);
    var wahl = auswahl(teil.bedienung, "Fahrrad:", "Fahrrad wählen",
      RAEDER.map(function (r) { return r.name; }), function (i) {
        z.art = i; markiere(wahl, i); neu(); anzeigen(); malen();
      });
    markiere(wahl, 0);

    var bild = leinwand(teil.buehne, "fs-buehne",
      "Rollendes Fahrrad ohne Fahrer von schräg hinten, darunter Neigung und Lenkwinkel gegen die Zeit",
      function (b) { return b < 560 ? Math.round(b * 1.2) : begrenze(b * 0.72, 420, 560); },
      function () { malen(); });

    regler(teil.regler, {
      name: "Tempo", min: 0, max: 36, schritt: 1, wert: z.tempo,
      anzeige: function (w) { return zahl(w, 0) + " km/h"; }
    }, function (w) { z.tempo = w; anzeigen(); malen(); });

    var letzte = null;
    function starten() {
      if (z.spielt) return;
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    }
    knopf(teil.knoepfe, "Schubs nach rechts", "haupt", function () { schubs(1); });
    knopf(teil.knoepfe, "Schubs nach links", null, function () { schubs(-1); });
    var los = knopf(teil.knoepfe, "▶ Losrollen", null, function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (s.liegt) neu();
      if (wenigBewegung) { vor(DAUER); anzeigen(); malen(); return; }
      starten();
    });
    knopf(teil.knoepfe, "Neu aufstellen", null, function () { z.spielt = false; neu(); anzeigen(); malen(); });

    var werte = werteLeiste(teil.bedienung, [["phi", "Neigung"], ["del", "Lenker"], ["max", "Größte Neigung nach dem Schubs"], ["stabil", "Hält sich selbst"]]);

    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      vor(dt);
      if (s.liegt) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function seite(w) {
      var g = Math.abs(w * GRAD);
      return zahl(g, g < 10 ? 1 : 0) + "°" + (g < 0.05 ? "" : w > 0 ? " rechts" : " links");
    }

    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Losrollen";
      werte.phi.textContent = seite(s.phi);
      werte.del.textContent = RAEDER[z.art].fest ? "blockiert" : seite(s.del);
      werte.max.textContent = letzterSchubs === null ? "noch kein Schubs" : s.liegt ? "umgefallen" : zahl(groesste * GRAD, 0) + "°";
      werte.stabil.textContent = RAEDER[z.art].stabil;
      var satz, ruhig = Math.abs(s.phi) + Math.abs(s.dphi) / 4;
      if (s.liegt) satz = "Umgefallen, " + zahl(s.t - (letzterSchubs === null ? 0 : letzterSchubs), 1) + " Sekunden nach dem " + (letzterSchubs === null ? "Start." : "Schubs.");
      else if (s.t === 0) satz = "Gib dem Rad einen Schubs und achte auf den roten Lenker.";
      else if (s.gefallen !== null) satz = "Zu weit gekippt, jetzt fällt es.";
      else if (z.tempo === 0) satz = "Das Rad steht und kippt.";
      else if (letzterSchubs === null) satz = "Das Rad rollt. Gib ihm einen Schubs.";
      else if (s.t - letzterSchubs < 1.2) satz = RAEDER[z.art].fest ? "Der Lenker ist blockiert, nichts fängt das Rad auf." : s.del * s.phi > 0 ? "Das Rad kippt, und der Lenker dreht sich zur selben Seite."
        : "Das Rad kippt. Jetzt muss der Lenker schnell zur selben Seite.";
      else if (ruhig * GRAD < 3) satz = "Es hat sich aufgerichtet. Die Fahrtrichtung ist jetzt eine andere.";
      else if (z.tempo > RAEDER[z.art].bis) satz = "Es liegt in einer Kurve, die langsam enger wird.";
      else satz = "Das Rad pendelt und lenkt dabei ständig nach.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* ---------- Zeichnen ---------- */
    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var kurveH = b < 560 ? 120 : 130, hB = h - kurveH;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      szene(c, b, hB);
      kurven(c, b, hB, kurveH);
    }

    function szene(c, b, h) {
      var p = RAEDER[z.art].rad, blau = farbe("hr-b"), rot = farbe("stern-nebel-2"),
          hell = farbe("hr-text"), linie = farbe("hr-text-schwach");
      /* Kamera: folgt der Fahrtrichtung verzögert, schaut von hinten rechts aufs Rad */
      var blick = s.kamera - 0.42, abstand = 4.2, augeH = 1.45, zielH = 0.42;
      var mx = s.x + 0.5 * Math.cos(s.psi), my = s.y + 0.5 * Math.sin(s.psi);
      var vx = Math.cos(blick), vy = Math.sin(blick);
      var ax = mx - abstand * vx, ay = my - abstand * vy;
      var neig = Math.atan2(augeH - zielH, abstand), cn = Math.cos(neig), sn = Math.sin(neig);
      var f0 = Math.min(h * 2.15, b * 1.75);
      function tiefe(X, Y, H) { return ((X - ax) * vx + (Y - ay) * vy) * cn - (H - augeH) * sn; }
      function proj(X, Y, H) {
        var rechts = -(X - ax) * vy + (Y - ay) * vx;
        var vorn = (X - ax) * vx + (Y - ay) * vy;
        var d = vorn * cn - (H - augeH) * sn, o = vorn * sn + (H - augeH) * cn;
        return [b / 2 + f0 * rechts / d, h * 0.52 - f0 * o / d];
      }
      function strecke(P, Q) {
        if (tiefe(P[0], P[1], P[2]) < 0.4 || tiefe(Q[0], Q[1], Q[2]) < 0.4) return;
        var u = proj(P[0], P[1], P[2]), w = proj(Q[0], Q[1], Q[2]);
        c.moveTo(u[0], u[1]); c.lineTo(w[0], w[1]);
      }
      c.save();
      c.beginPath(); c.rect(0, 0, b, h); c.clip();
      /* Boden: Gitter mit 1 m Maschenweite, wird nach außen blasser */
      c.lineWidth = 1;
      var gx = Math.floor(mx), gy = Math.floor(my), N = 11;
      for (var i = -N; i <= N; i++) {
        for (var j = -N; j < N; j++) {
          var ab = Math.hypot(i, j) / N;
          if (ab > 1) continue;
          c.strokeStyle = rgba(linie, 0.55 * (1 - ab));
          c.beginPath();
          strecke([gx + i, gy + j, 0], [gx + i, gy + j + 1, 0]);
          strecke([gx + j, gy + i, 0], [gx + j + 1, gy + i, 0]);
          c.stroke();
        }
      }
      /* Spuren der Räder */
      [[0, blau], [2, rot]].forEach(function (sp) {
        c.strokeStyle = rgba(sp[1], 0.6); c.lineWidth = 1.5; c.beginPath();
        for (var n = 1; n < s.spur.length; n++) {
          strecke([s.spur[n - 1][sp[0]], s.spur[n - 1][sp[0] + 1], 0], [s.spur[n][sp[0]], s.spur[n][sp[0] + 1], 0]);
        }
        c.stroke();
      });

      /* Punkt des Rades (x nach vorn, y nach rechts, hoch) in den Raum:
         vorn = true dreht ihn vorher mit dem Lenker um die schräge Lenkachse */
      var cl = Math.cos(p.lam), sl = Math.sin(p.lam), cd = Math.cos(s.del), sd = Math.sin(s.del);
      var cp = Math.cos(s.phi), sp = Math.sin(s.phi), cs = Math.cos(s.psi), ss = Math.sin(s.psi);
      function ort(x, y, ho, vorn) {
        if (vorn) {
          var dx = x - p.w - p.c, u = dx * cl + ho * sl, q = -dx * sl + ho * cl;
          var u2 = u * cd - y * sd;
          y = u * sd + y * cd;
          x = p.w + p.c + u2 * cl - q * sl; ho = u2 * sl + q * cl;
        }
        var y2 = y * cp + ho * sp, h2 = ho * cp - y * sp;
        return [s.x + x * cs - y2 * ss, s.y + x * ss + y2 * cs, h2];
      }
      function zug(punkte, vorn, f, breite) {
        c.strokeStyle = rgba(f); c.lineWidth = breite; c.lineJoin = "round"; c.lineCap = "round";
        c.beginPath();
        for (var n = 1; n < punkte.length; n++) {
          strecke(ort(punkte[n - 1][0], punkte[n - 1][1], punkte[n - 1][2], vorn), ort(punkte[n][0], punkte[n][1], punkte[n][2], vorn));
        }
        c.stroke();
      }
      function rad(mx, r, vorn, f) {
        var k = [], n;
        for (n = 0; n <= 40; n++) k.push([mx + r * Math.cos(n * Math.PI / 20), 0, r + r * Math.sin(n * Math.PI / 20)]);
        zug(k, vorn, f, 3);
        var w = s.x0 / r;                       // gerollter Weg durch Radius
        for (n = 0; n < 6; n++) {
          var a = -w + n * Math.PI / 3;
          zug([[mx, 0, r], [mx + r * Math.cos(a), 0, r + r * Math.sin(a)]], vorn, blass(f, 0.45), 1);
        }
      }
      function blass(f, al) { return [f[0], f[1], f[2], al]; }
      function kugel(x, ho, r, vorn, f) {
        var o = ort(x, 0, ho, vorn), t = tiefe(o[0], o[1], o[2]), q = proj(o[0], o[1], o[2]);
        if (t < 0.4) return;
        c.fillStyle = rgba(f); c.beginPath(); c.arc(q[0], q[1], r * f0 / t, 0, 2 * Math.PI); c.fill();
      }

      var xSchwer, hSchwer;
      if (p.delft) {
        rad(0, 0.05, false, blau); rad(p.w, 0.05, true, rot);
        zug([[0, 0, 0.05], [0.15, 0, 0.32], [0.93, 0, 0.34], [1.2, 0, 0.4]], false, blau, 4);
        zug([[p.w, 0, 0.05], [1.02, 0, 0.2], [0.97, 0, 0.36]], true, rot, 4);
        kugel(1.2, 0.4, 0.09, false, blau); kugel(1.02, 0.2, 0.045, true, rot);
        xSchwer = (10 * 1.2 + 1.02) / 11; hSchwer = (10 * 0.4 + 0.2) / 11;
      } else {
        var achse = function (ho) { return p.w + p.c - ho * Math.tan(p.lam); };
        rad(0, p.R.r, false, blau); rad(p.w, p.F.r, true, rot);
        var tret = [0.44, 0, 0.29], sattel = [0.24, 0, 0.86], ob = [achse(0.86), 0, 0.86], un = [achse(0.7), 0, 0.7];
        zug([[0, 0, 0.35], tret, sattel, [0, 0, 0.35]], false, blau, 3.5);
        zug([sattel, ob, un, tret], false, blau, 3.5);
        zug([sattel, [0.21, 0, 0.95]], false, blau, 3.5);
        zug([[0.08, 0, 0.96], [0.33, 0, 0.95]], false, blau, 6);
        zug([[p.w, 0, p.F.r], [achse(0.68), 0, 0.68], [achse(1), 0, 1]], true, rot, 3.5);
        zug([[achse(1) - 0.16, -0.29, 0.98], [achse(1), -0.12, 1], [achse(1), 0.12, 1], [achse(1) - 0.16, 0.29, 0.98]], true, rot, 4);
        xSchwer = 0.429; hSchwer = 0.583;
      }
      /* Schwerpunkt und Lot auf den Boden */
      var o = ort(xSchwer, 0, hSchwer, false), oben = proj(o[0], o[1], o[2]), fuss = proj(o[0], o[1], 0);
      c.strokeStyle = rgba(farbe("hr-titel"), 0.8); c.lineWidth = 1.5; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(oben[0], oben[1]); c.lineTo(fuss[0], fuss[1]); c.stroke(); c.setLineDash([]);
      c.fillStyle = rgba(farbe("hr-titel"));
      c.beginPath(); c.arc(oben[0], oben[1], 5, 0, 2 * Math.PI); c.fill();
      c.beginPath(); c.ellipse(fuss[0], fuss[1], 5, 2.5, 0, 0, 2 * Math.PI); c.fill();
      c.restore();

      c.font = "12px Inter, sans-serif"; c.textAlign = "left";
      c.fillStyle = rgba(farbe("hr-titel")); c.fillText("● Schwerpunkt", 14, 24);
      c.textAlign = "right"; c.fillStyle = rgba(hell);
      c.fillText(RAEDER[z.art].name + ", " + zahl(z.tempo, 0) + " km/h", b - 14, 24);
      c.textAlign = "left";
    }

    function kurven(c, b, oben, h) {
      var links = 44, rechts = b - 14, mitte = oben + h / 2 + 4, hoch = h / 2 - 20, MAX = 30;
      var bis = Math.max(DAUER, s.t), von = bis - DAUER;
      function px(t) { return links + (rechts - links) * (t - von) / DAUER; }
      function py(w) { return mitte - hoch * begrenze(w * GRAD / MAX, -1, 1); }
      c.font = "11px Inter, sans-serif"; c.lineWidth = 1;
      c.strokeStyle = rgba(farbe("hr-linie")); c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.textAlign = "right";
      [-MAX, 0, MAX].forEach(function (w) {
        c.beginPath(); c.moveTo(links, py(w / GRAD)); c.lineTo(rechts, py(w / GRAD)); c.stroke();
        c.fillText(zahl(Math.abs(w), 0) + "°", links - 6, py(w / GRAD) + 4);
      });
      if (letzterSchubs !== null && letzterSchubs >= von) {
        c.setLineDash([3, 3]); c.strokeStyle = rgba(farbe("hr-text-schwach"));
        c.beginPath(); c.moveTo(px(letzterSchubs), mitte - hoch); c.lineTo(px(letzterSchubs), mitte + hoch); c.stroke(); c.setLineDash([]);
      }
      [["phi", "hr-b"], ["del", "stern-nebel-2"]].forEach(function (k) {
        c.strokeStyle = rgba(farbe(k[1])); c.lineWidth = 2; c.beginPath();
        var erster = true;
        verlauf.forEach(function (v) {
          if (v.t < von) return;
          if (erster) c.moveTo(px(v.t), py(v[k[0]])); else c.lineTo(px(v.t), py(v[k[0]]));
          erster = false;
        });
        c.stroke();
      });
      c.textAlign = "left";
      c.fillStyle = rgba(farbe("hr-b")); c.fillText("Neigung", links, oben + 8);
      c.fillStyle = rgba(farbe("stern-nebel-2")); c.fillText("Lenkwinkel", links + 58, oben + 8);
      c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "right";
      c.fillText(b < 560 ? "letzte 8 s" : "rechts oben, links unten, letzte 8 s", rechts, oben + 8);
      c.textAlign = "left";
    }

    anzeigen(); malen();
  }

  I.modell("fahrradSchubs", fahrradSchubs);
})(window.Interaktiv);
