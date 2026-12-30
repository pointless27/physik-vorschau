/* =========================================================================
   Modell der Themenseite „Sonnenstürme und Polarlichter“ (weltraumwetter)
   sonnensturm: Eine Plasmawolke fliegt im Zeitraffer von der Sonne zur Erde,
   kurz vor der Ankunft zoomt die Kamera über drei Zehnerpotenzen auf die
   Magnetosphäre; unten ein Band mit der magnetischen Breite europäischer
   Städte, auf dem das Polarlichtoval nach Süden wandert.
   Aus vorlagen/modell-geruest.js. Details: _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  /* PHYSIK (alle Werte in Python nachgerechnet, siehe Seite):
     Laufzeit t = d / v mit d = 1,496 · 10^8 km (konstantes Tempo, keine Abbremsung).
     L1 liegt 1,5 · 10^6 km vor der Erde.
     Magnetopause aus dem Druckgleichgewicht (2 B0)^2/(2 mu0) (RE/r)^6 = n mp v^2,
       r/RE = (2 B0^2 / (mu0 n mp v^2))^(1/6), B0 = 31 µT → ruhig (n = 5, v = 400) 10,2 RE.
     Polarlichtgrenze: vereinfachte Faustformel (eigene Anpassung an historische Stürme):
       E = v · Bt · sin^2(θ/2) · 10^-3 [mV/m] + min(0,5 · sqrt(n v^2 / (5 · 400^2)); 1,5),
       Bt = sqrt(By^2 + Bz^2) mit By = 5 nT, θ = Uhrzeigerwinkel atan2(|By|, Bz),
       λ = 67° − 8° · ln(1 + E / 2 mV/m)  (magnetische Breite des Oval-Südrands).
       Kp = (66,5° − λ) / 2,05° (NOAA-Tabelle), oberhalb 9 abgeschnitten.
       Ergibt: ruhig 62,5° (Kp 2), Kp 5 bei 500 km/s und −10 nT, Mai 2024 44°,
       Halloween 2003 40°, Carrington (−90 nT angenommen) 29,5°.
       // Geprüft 2026-12-30 (nachgerechnet in Python): Faustformel nur grob an historische Stürme angepasst
     Sichtbar am Nordhorizont bis 5° südlich der Grenze. */
  var AU = 1.496e8, R_SONNE = 6.96e5, R_ERDE = 6371, L1 = 1.5e6;
  var B0 = 3.1e-5, MU0 = 4e-7 * Math.PI, MP = 1.6726e-27;
  var RUHIG = { v: 400, n: 5, bz: 0 };
  var STURMDAUER = 12;                      // Stunden nach der Ankunft
  var STAEDTE = [["Tromsø", 67.5], ["Oslo", 59.7], ["Hamburg", 53.7],
                 ["München", 48.2], ["Rom", 42.0], ["Teneriffa", 33.1]];
  var BEISPIELE = [
    { name: "Kleiner Sturm", v: 500, n: 10, bz: -10 },
    { name: "Mai 2024", v: 750, n: 30, bz: -40 },
    { name: "Halloween 2003", v: 1900, n: 10, bz: -30 },
    { name: "Carrington 1859", v: 2360, n: 20, bz: -90 },
    { name: "Schnell, Feld nach Norden", v: 1500, n: 15, bz: 30 }
  ];

  function magnetopause(p) {
    var druck = p.n * 1e6 * MP * Math.pow(p.v * 1e3, 2);
    return Math.pow(2 * B0 * B0 / (MU0 * druck), 1 / 6);
  }
  function grenze(p) {
    var by = 5, bt = Math.sqrt(by * by + p.bz * p.bz), th = Math.atan2(by, p.bz);
    var e = p.v * bt * Math.pow(Math.sin(th / 2), 2) * 1e-3 +
            Math.min(0.5 * Math.sqrt(p.n * p.v * p.v / (5 * 400 * 400)), 1.5);   // Druckterm gedeckelt: Druck allein macht keinen Sturm
    return 67 - 8 * Math.log(1 + e / 2);
  }
  function glatt(u) { u = begrenze(u, 0, 1); return u * u * (3 - 2 * u); }

  function sonnensturm(fig) {
    var p = { v: 750, n: 30, bz: -40 };
    var z = { t: 0, phase: "start", u: 0, spielt: false };
    var teil = geruest(fig);
    var rnd = zufall(11), sterne = [], teilchen = [];
    for (var i = 0; i < 90; i++) sterne.push([rnd(), rnd(), 0.3 + 0.7 * rnd()]);
    for (i = 0; i < 260; i++) teilchen.push([-45 + 70 * rnd(), -30 + 60 * rnd()]);

    var wahl = auswahl(teil.bedienung, "Sturm:", "Sonnensturm wählen",
      BEISPIELE.map(function (b) { return b.name; }), function (i) {
        p = { v: BEISPIELE[i].v, n: BEISPIELE[i].n, bz: BEISPIELE[i].bz };
        rv.setze(p.v); rb.setze(p.bz); markiere(wahl, i); vonVorn();
      });
    markiere(wahl, 1);
    var rv = regler(teil.regler, { name: "Tempo der Wolke", min: 300, max: 3000, schritt: 50, wert: p.v,
      anzeige: function (w) { return tausender(w) + " km/s"; } },
      function (w) { p.v = w; markiere(wahl, -1); vonVorn(); });
    var rb = regler(teil.regler, { name: "Magnetfeld der Wolke", min: -100, max: 40, schritt: 5, wert: p.bz,
      anzeige: function (w) { return w < 0 ? zahl(-w, 0) + " nT nach Süden" : w > 0 ? zahl(w, 0) + " nT nach Norden" : "quer (0 nT)"; } },
      function (w) { p.bz = w; markiere(wahl, -1); vonVorn(); });

    var bild = leinwand(teil.buehne, "sw-buehne",
      "Zeitraffer eines Sonnensturms: Plasmawolke zwischen Sonne und Erde, danach die Magnetosphäre der Erde und ein Band mit europäischen Städten, über denen das Polarlicht steht",
      function (b) { return hauptHoehe(b) + 92; }, function () { malen(); });
    function hauptHoehe(b) { return b < 560 ? Math.round(b * 0.8) : Math.round(begrenze(b * 0.5, 300, 420)); }

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.phase === "ende") vonVorn();
      if (wenigBewegung) { z.phase = "ende"; z.u = 1; z.t = ankunft() + STURMDAUER; anzeigen(); malen(); return; }
      if (z.phase === "start") z.phase = "flug";
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, vonVorn);

    var werte = werteLeiste(teil.bedienung, [["lauf", "Seit dem Ausbruch"], ["mp", "Magnetopause"],
      ["kp", "Kp-Index"], ["gr", "Polarlicht bis"]]);

    function ankunft() { return AU / (p.v * 3600); }
    function zeitL1() { return (AU - L1) / (p.v * 3600); }
    function vonVorn() { z.t = 0; z.u = 0; z.phase = "start"; z.spielt = false; anzeigen(); malen(); }

    /* Zustand der Magnetosphäre zur Zeit t: vor der Ankunft ruhig, danach
       springt die Magnetopause in Minuten nach innen, das Oval wandert in
       rund drei Stunden nach Süden. */
    function zustand() {
      var ta = ankunft(), rq = magnetopause(RUHIG), lq = grenze(RUHIG);
      if (z.t < ta) return { r: rq, lam: lq, sturm: false };
      var dt = z.t - ta;
      return { r: rq + (magnetopause(p) - rq) * (1 - Math.exp(-dt / 0.15)),
               lam: lq + (grenze(p) - lq) * (1 - Math.exp(-dt / 1.0)), sturm: true };
    }
    function kpAus(lam) { return (66.5 - lam) / 2.05; }
    function suedlichste(lam, rand) {
      var name = null;
      STAEDTE.forEach(function (s) { if (s[1] >= lam - rand) name = s[0]; });
      return name;
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      if (z.phase === "flug") {
        z.t += dt * 8;                                  // 1 s = 8 Stunden
        if (z.t >= zeitL1()) { z.t = zeitL1(); z.phase = "zoom"; z.u = 0; }
      } else if (z.phase === "zoom") {
        z.u = Math.min(1, z.u + dt / 2.4);
        z.t = zeitL1() + (ankunft() - zeitL1()) * z.u;
        if (z.u >= 1) z.phase = "sturm";
      } else if (z.phase === "sturm") {
        z.t += dt * 4;                                  // 1 s = 4 Stunden
        if (z.t >= ankunft() + STURMDAUER) { z.t = ankunft() + STURMDAUER; z.phase = "ende"; z.spielt = false; }
      }
      bewegeTeilchen(dt);
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function bewegeTeilchen(dt) {
      var tempo = (z.t >= ankunft() ? p.v : RUHIG.v) / 400 * 5;   // Erdradien pro Sekunde (Bild)
      teilchen.forEach(function (q) {
        q[0] += tempo * dt;
        if (q[0] > 28) { q[0] -= 73; q[1] = -30 + 60 * rnd(); }
      });
    }

    function stunden(t) {
      if (t < 1) return zahl(t * 60, 0) + " min";
      if (t < 48) return zahl(t, 1) + " h";
      return zahl(Math.floor(t / 24), 0) + " d " + zahl(Math.floor(t % 24), 0) + " h";
    }

    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      var zs = zustand(), kp = kpAus(zs.lam), ta = ankunft();
      werte.lauf.textContent = stunden(z.t);
      werte.mp.textContent = zahl(zs.r, 1) + " Erdradien";
      werte.kp.textContent = kp > 9.4 ? "9 (Skala voll)" : zahl(begrenze(Math.round(kp), 0, 9), 0);
      var ueber = suedlichste(zs.lam, 0);
      werte.gr.textContent = zahl(zs.lam, 0) + "°" + (ueber ? " (" + ueber + ")" : "");
      var satz;
      if (z.phase === "start") {
        satz = "Ausbruch! Mit " + tausender(p.v) + " km/s braucht die Wolke " + stunden(ta) +
          " bis zur Erde. Drück auf „Abspielen“.";
      } else if (z.phase === "flug") {
        satz = z.t < 0.14 ? "Gut 8 Minuten nach dem Ausbruch ist der Lichtblitz bei der Erde. Die Wolke ist noch ganz nah an der Sonne."
          : "Die Wolke ist unterwegs, noch " + stunden(ta - z.t) + " bis zur Erde. Wohin ihr Magnetfeld zeigt, weiß noch niemand.";
      } else if (z.phase === "zoom") {
        satz = "Die Wolke passiert die Messsonden bei L1: noch " + stunden(ta - z.t) +
          ". Erst jetzt ist klar, dass ihr Feld " + (p.bz < 0 ? "nach Süden zeigt" + (kpAus(grenze(p)) >= 5 ? ". Das wird ein Sturm!" : ", aber nur schwach.") : p.bz > 0 ? "nach Norden zeigt." : "quer steht.");
      } else {
        var ende = z.phase === "ende", sued = p.bz <= -5;
        var horizont = suedlichste(zs.lam, 5);
        if (!sued) {
          satz = "Die Wolke drückt die Magnetopause auf " + zahl(zs.r, 1) + " Erdradien zusammen, " +
            (p.bz === 0 ? "ihr Feld steht quer und koppelt nur teilweise an. " : "aber ihr Feld koppelt kaum an. ") +
            (zs.lam - 5 > 53.7 ? "Das Polarlicht bleibt im hohen Norden" + (horizont ? " (bis " + horizont + ")." : ".")
              : horizont === ueber ? "Polarlicht steht über " + horizont + "." : "Am Nordhorizont ist Polarlicht bis " + horizont + " zu sehen.");
        } else {
          satz = "Das Feld zeigt nach Süden und koppelt an. " +
            (ueber ? "Polarlicht über " + ueber : "Polarlicht über dem Nordmeer") +
            (horizont && horizont !== ueber ? ", am Nordhorizont bis " + horizont + "." : ".");
          if (zs.r < 6.6) satz += " Die Magnetopause liegt innerhalb der Bahn der geostationären Satelliten!";
        }
        if (ende) satz = "Zwölf Stunden nach dem Aufprall: " + satz;
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, hg = hauptHoehe(b);
      var himmel = farbe("hr-himmel"), txt = farbe("hr-text"), txt2 = farbe("hr-text-schwach"),
          linie = farbe("hr-linie"), gelb = farbe("hr-titel"), glanz = farbe("hr-spur-glanz"),
          gruen = farbe("hr-leben"), rot = farbe("hr-m"), wolke = farbe("hr-k"), erdblau = farbe("hr-b");
      c.fillStyle = rgba(himmel); c.fillRect(0, 0, b, bild.h);
      c.save();
      c.beginPath(); c.rect(0, 0, b, hg); c.clip();
      sterne.forEach(function (s) {
        c.fillStyle = rgba(txt, 0.25 * s[2]); c.fillRect(s[0] * b, s[1] * hg, 1.2, 1.2);
      });

      /* Kamera: Maßstab s (km pro Pixel) und Bildort der Erde */
      var w = glatt(z.u);
      var sA = 1.12 * AU / b, sC = 34 * R_ERDE / b;
      var s = Math.exp(Math.log(sA) * (1 - w) + Math.log(sC) * w);
      var ex = b * (0.93 + (0.64 - 0.93) * w), ey = hg / 2;
      function px(xkm) { return ex + (xkm - AU) / s; }
      c.font = "12px Inter, sans-serif";

      /* Sonne */
      var sx = px(0), sr = Math.max(R_SONNE / s, 16);
      if (sx + sr * 3 > 0) {
        var gl = c.createRadialGradient(sx, ey, sr * 0.6, sx, ey, sr * 3);
        gl.addColorStop(0, rgba(gelb, 0.55)); gl.addColorStop(1, rgba(gelb, 0));
        c.fillStyle = gl; c.beginPath(); c.arc(sx, ey, sr * 3, 0, 2 * Math.PI); c.fill();
        c.fillStyle = rgba(gelb); c.beginPath(); c.arc(sx, ey, sr, 0, 2 * Math.PI); c.fill();
      }
      /* Wolke (nur bis zur Ankunft als Bogen um die Sonne) */
      var ta = ankunft();
      if (z.phase !== "start" && z.t < ta) {
        var rf = Math.max(p.v * z.t * 3600, R_SONNE), rfp = rf / s, dicke = Math.max(rfp * 0.2, 6);
        if (rfp > sr) {
          var innen = Math.max(rfp - dicke, sr), fuell = c.createRadialGradient(sx, ey, innen, sx, ey, rfp);
          fuell.addColorStop(0, rgba(wolke, 0)); fuell.addColorStop(1, rgba(wolke, 0.34 * (1 - 0.6 * w)));
          c.fillStyle = fuell; c.strokeStyle = rgba(wolke, 0.9); c.lineWidth = 2;
          c.beginPath(); c.arc(sx, ey, rfp, -0.5, 0.5); c.arc(sx, ey, Math.max(rfp - dicke, sr), 0.5, -0.5, true);
          c.closePath(); c.fill();
          c.beginPath(); c.arc(sx, ey, rfp, -0.5, 0.5); c.stroke();
          if (w < 0.3) { c.fillStyle = rgba(wolke, 1 - w * 3); c.textAlign = "center";
            c.fillText("Plasmawolke", Math.min(sx + rfp - dicke / 2, ex - 40), ey - Math.min(rfp * 0.5, hg * 0.4) - 8); }
        }
      }
      /* Blitz in den ersten Minuten */
      if (z.phase === "flug" && z.t < 0.3) {
        c.fillStyle = rgba(txt, 0.9 * (1 - z.t / 0.3));
        c.beginPath(); c.arc(sx + sr * 0.7, ey - sr * 0.5, 5, 0, 2 * Math.PI); c.fill();
      }

      /* Magnetosphäre (blendet beim Zoom ein) */
      var re = R_ERDE / s, zs = zustand();
      if (w > 0.02) {
        c.globalAlpha = w;
        var rmp = zs.r;
        function form(rn, ex2, thMax) {
          c.beginPath();
          for (var g = -thMax; g <= thMax; g += 2) {
            var th = g * Math.PI / 180, r = rn * Math.pow(2 / (1 + Math.cos(th)), ex2);
            var x = ex - r * Math.cos(th) * re, y = ey - r * Math.sin(th) * re;
            if (g === -thMax) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.stroke();
        }
        /* Sonnenwind-Teilchen, um die Magnetopause herumgelenkt */
        var front = z.t >= ta ? 1e9 : (p.v * z.t * 3600 - AU) / R_ERDE;
        var fWolke = rgba(wolke, 0.8), fWind = rgba(txt2, 0.5);
        teilchen.forEach(function (q) {
          c.fillStyle = q[0] < front ? fWolke : fWind;
          var x = q[0], y = q[1], r = Math.sqrt(x * x + y * y), th = Math.atan2(Math.abs(y), -x);
          var rg = 1.08 * rmp * Math.pow(2 / (1 + Math.cos(Math.min(th, 2.6))), 0.58);
          if (r < rg) { var f = rg / Math.max(r, 0.1); x *= f; y *= f; }
          c.fillRect(ex + x * re - 1, ey + y * re - 1, 2, 2);
        });
        c.lineWidth = 1.5;
        c.strokeStyle = rgba(wolke, 0.55); c.setLineDash([5, 5]);
        form(1.3 * rmp, 0.45, 124);
        c.setLineDash([]);
        c.strokeStyle = rgba(glanz, 0.95); c.lineWidth = 2;
        form(rmp, 0.58, 150);
        /* Feldlinien: Dipol innen, Schweif außen */
        c.strokeStyle = rgba(glanz, 0.4); c.lineWidth = 1;
        [2, 3, 4.5, 6].forEach(function (L) {
          if (L > 0.85 * rmp) return;
          [-1, 1].forEach(function (sg) {
            c.beginPath();
            var neu = true;
            for (var g = -80; g <= 80; g += 2) {
              var la = g * Math.PI / 180, r = L * Math.pow(Math.cos(la), 2);
              if (r < 1) { neu = true; continue; }
              var x = ex + sg * r * Math.cos(la) * re, y = ey - r * Math.sin(la) * re;
              if (neu) c.moveTo(x, y); else c.lineTo(x, y);
              neu = false;
            }
            c.stroke();
          });
        });
        [[66, 0.45], [72, 0.65], [78, 0.85]].forEach(function (a) {
          [-1, 1].forEach(function (sg) {
            var xa = Math.cos(a[0] * Math.PI / 180), ya = Math.sin(a[0] * Math.PI / 180);
            c.beginPath();
            for (var k = 0; k <= 60; k++) {
              var sx2 = k * 0.6, yy = ya + (a[1] * rmp * 1.25 - ya) * (1 - Math.exp(-sx2 / (rmp * 0.5)));
              var x = ex + (xa + sx2) * re, y = ey - sg * yy * re;
              if (k === 0) c.moveTo(x, y); else c.lineTo(x, y);
            }
            c.stroke();
          });
        });
        /* Bahn der geostationären Satelliten */
        c.strokeStyle = rgba(txt2, 0.6); c.setLineDash([2, 4]);
        c.beginPath(); c.arc(ex, ey, 6.6 * re, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]);
        c.globalAlpha = 1;
      }
      /* Erde mit Polarlichtovalen */
      var er = Math.max(re, 4);
      c.fillStyle = rgba(erdblau); c.beginPath(); c.arc(ex, ey, er, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(himmel, 0.45); c.beginPath(); c.arc(ex, ey, er, -Math.PI / 2, Math.PI / 2); c.fill();
      if (er > 8) {
        var la = zs.lam * Math.PI / 180, stark = begrenze((66 - zs.lam) / 20, 0.25, 1);
        [-1, 1].forEach(function (sg) {
          var oy = ey + sg * er * Math.sin(la), orx = er * Math.cos(la), ory = Math.max(1.5, orx * 0.28);
          if (zs.lam < 52) {
            c.strokeStyle = rgba(rot, 0.45 * stark); c.lineWidth = 5;
            c.beginPath(); c.ellipse(ex, oy - sg * 3, orx, ory, 0, 0, 2 * Math.PI); c.stroke();
          }
          c.strokeStyle = rgba(gruen, 0.55 + 0.45 * stark); c.lineWidth = 2.5;
          c.beginPath(); c.ellipse(ex, oy, orx, ory, 0, 0, 2 * Math.PI); c.stroke();
        });
      }
      /* Beschriftungen */
      c.textAlign = "center";
      if (w < 0.25) {
        c.fillStyle = rgba(txt, 1 - w * 4);
        c.fillText("Sonne", Math.max(sx + sr + 6, 26), ey + sr + 22);
        c.fillText("Erde", ex, ey + 22);
        c.fillStyle = rgba(txt2, 1 - w * 4);
        c.fillText("150 Mio. km", (Math.max(sx, 0) + ex) / 2, hg - 14);
      }
      if (w > 0.75) {
        c.globalAlpha = (w - 0.75) * 4;
        c.fillStyle = rgba(txt);
        c.fillText("Erde", ex, ey + er + 16);
        c.fillStyle = rgba(glanz);
        var nx = ex - zs.r * re;
        c.textAlign = "right"; c.fillText("Magnetopause", nx - 6, ey - 8);
        c.fillStyle = rgba(txt2); c.textAlign = "left";
        var gx = ex + 6.6 * re * 0.7, gy = ey - 6.6 * re * 0.7 - 6;
        if (gy > 14) c.fillText("geostationäre Satelliten", Math.min(gx, b - 150), gy);
        c.fillStyle = rgba(wolke, 0.9); c.textAlign = "right";
        c.fillText("Bugstoßwelle", ex - 1.3 * zs.r * re - 6, ey + 26);
        c.globalAlpha = 1;
      }
      c.restore();

      /* Band: Polarlicht über Europa */
      var y0 = hg, xl = 14, xr = b - 14;
      function bx(l) { return xl + (72 - l) / (72 - 28) * (xr - xl); }
      c.fillStyle = rgba(linie); c.fillRect(0, y0, b, 1);
      c.font = "11px Inter, sans-serif"; c.textAlign = "left"; c.fillStyle = rgba(txt2);
      c.fillText("Polarlicht über Europa (magnetische Breite, Norden links)", xl, y0 + 15);
      var by0 = y0 + 46, bh = 12, gx2 = bx(Math.max(zs.lam, 28)), hx = bx(Math.max(zs.lam - 5, 28));
      var gr = c.createLinearGradient(bx(72), 0, gx2, 0);
      gr.addColorStop(0, rgba(gruen, 0.85)); gr.addColorStop(1, rgba(gruen, 0.65));
      c.fillStyle = gr; c.fillRect(bx(72), by0, gx2 - bx(72), bh);
      if (zs.lam < 52) { c.fillStyle = rgba(rot, 0.5); c.fillRect(bx(72), by0, gx2 - bx(72), 3); }
      c.fillStyle = rgba(gruen, 0.22); c.fillRect(gx2, by0, hx - gx2, bh);
      c.strokeStyle = rgba(linie); c.lineWidth = 1; c.strokeRect(bx(72), by0, xr - bx(72), bh);
      c.font = "12px Inter, sans-serif"; c.textAlign = "center";
      STAEDTE.forEach(function (st, k) {
        var x = bx(st[1]), oben = k % 2 === 0;
        var drueber = st[1] >= zs.lam, horiz = !drueber && st[1] >= zs.lam - 5;
        c.fillStyle = drueber ? rgba(gruen) : horiz ? rgba(gruen, 0.7) : rgba(txt2, 0.85);
        c.fillRect(x - 0.75, by0 - 4, 1.5, bh + 8);
        c.font = (drueber ? "600 " : "") + "12px Inter, sans-serif";
        c.fillText(st[0], begrenze(x, 28, b - 30), oben ? by0 - 8 : by0 + bh + 18);
      });
    }

    anzeigen(); malen();
  }

  I.modell("sonnensturm", sonnensturm);
})(window.Interaktiv);
