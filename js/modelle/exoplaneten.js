/* =========================================================================
   Modelle der Themenseite „Exoplaneten“ (themen/astrophysik/exoplaneten.html)

   transitJagd: Ein Teleskop misst im Zeitraffer die Helligkeit eines Sterns.
   Links die Sternscheibe mit dem Planeten in echter Größe, rechts oben die
   laufenden Messungen, darunter alle Durchgänge übereinandergelegt
   (gefaltet mit der Umlaufzeit, in Zeitfenstern gemittelt). Die Delle
   taucht aus dem Rauschen auf, sobald Signal/Rauschen etwa 7 erreicht und
   mindestens drei Durchgänge gesehen sind (Kepler-Kriterium).

   PHYSIK (in Python nachgerechnet, Schritt 262 in _doku/stand.md):
   - Tiefe δ = k² mit k = R_Planet/R_Stern, lineare Randverdunkelung u = 0,6:
     δ(r) = k² · (1 − u(1 − μ)) / (1 − u/3), μ = √(1 − r²), Ein-/Austritt linear.
   - Zentraler Durchgang, Dauer D = P/π · (1 + k)/(a/R_Stern).
   - Rauschen 100 ppm je 30-min-Messung (heller Stern, Kepler-ähnlich),
     bei kürzerem Takt Δt: σ = 100 ppm · √(30 min/Δt). Gleich für alle Fälle.
   - Signal/Rauschen = √(Σ δ_i²)/σ über alle Messungen (angepasster Filter).
   Fälle: heißer Jupiter (1,2 R_J, P = 3,5 d, a/R = 9,70), Erde um die Sonne
   (k = 0,00916, a/R = 215), Erde um TRAPPIST-1 (R = 0,119 R☉, P = 6,1 d,
   a/R = 52,9).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische,
      wenigBewegung = I.wenigBewegung, zufall = I.zufall;

  var U = 0.6;                      // Randverdunkelung
  var SIGMA30 = 100e-6;             // Streuung je 30-min-Messung
  var MIN30 = 30 / 1440;            // 30 Minuten in Tagen
  var NB = 24;                      // Zeitfenster in der gefalteten Kurve
  var SCHWELLE = 7.1;               // Signal/Rauschen für eine Entdeckung

  function fall(name, k, P, aR, stern, sternText, ende, tc0, tempo, fenster, rpErde, delle, saat) {
    var D = P / Math.PI * (1 + k) / aR;
    var dt = Math.min(MIN30, D / 12);
    return { name: name, k: k, P: P, aR: aR, D: D, dt: dt,
      sigma: SIGMA30 * Math.sqrt(MIN30 / dt), v: 2 * Math.PI * aR / P,
      stern: stern, sternText: sternText, ende: ende, tc0: tc0, tempo: tempo,
      fenster: fenster, rp: rpErde, delle: delle, saat: saat,
      N: Math.floor(ende / dt) + 1 };
  }
  var FAELLE = [
    fall("Heißer Jupiter", 0.12059, 3.5, 9.702, "hr-g", "sonnenähnlicher Stern",
      30, 1.2, 1.0, 6, 13, "1,5 %", 11),
    fall("Zweite Erde", 0.009158, 365.25, 215.0, "hr-g", "sonnenähnlicher Stern",
      1461, 300, 36.5, 30, 1, "0,0084 %", 22),
    fall("Erde um roten Zwerg", 0.07696, 6.1, 52.86, "hr-m", "roter Zwerg (12 % des Sonnenradius)",
      30, 2.0, 1.0, 2, 1, "0,59 %", 33)
  ];

  // Abgedeckter Anteil des Sternlichts bei Abstand r (in Sternradien)
  function tiefe(f, r) {
    var k = f.k;
    r = Math.abs(r);
    if (r >= 1 + k) return 0;
    var rr = Math.min(r, 1);
    var mu = Math.sqrt(Math.max(0, 1 - rr * rr));
    var hell = (1 - U * (1 - mu)) / (1 - U / 3);
    var anteil = r <= 1 - k ? 1 : (1 + k - r) / (2 * k);
    return k * k * anteil * hell;
  }
  // Zeit seit der nächsten Transitmitte (−P/2 … P/2)
  function versatz(f, t) {
    var x = (t - f.tc0) / f.P;
    return (x - Math.round(x)) * f.P;
  }
  function durchgaenge(f, t) { return t < f.tc0 ? 0 : Math.floor((t - f.tc0) / f.P) + 1; }

  function transitJagd(fig) {
    var z = { fall: 0, t: 0, n: 0, spielt: false, entdeckt: -1 };
    var d = {};                                   // Messdaten des aktuellen Falls
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Fall:", "Planet und Stern wählen",
      FAELLE.map(function (f) { return f.name; }),
      function (i) { z.fall = i; markiere(wahl, i); neu(); });
    markiere(wahl, 0);

    var bild = leinwand(teil.buehne, "tj-buehne",
      "Sternscheibe mit Planet, laufende Helligkeitsmessungen und alle Durchgänge übereinandergelegt",
      function (b) { return b < 560 ? Math.round(b * 1.45) : begrenze(b * 0.6, 380, 520); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.t >= F().ende) neu();
      if (wenigBewegung) { bisZu(F().ende); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { neu(); });

    var werte = werteLeiste(teil.bedienung,
      [["t", "Messzeit"], ["n", "Durchgänge"], ["d", "Delle"], ["s", "Signal/Rauschen"]]);

    function F() { return FAELLE[z.fall]; }

    function neu() {
      var f = F();
      z.t = 0; z.n = 0; z.spielt = false; z.entdeckt = -1;
      d = { wert: new Float32Array(f.N), summe: new Float64Array(NB), zahl: new Float64Array(NB),
            acc: 0, zz: zufall(f.saat) };
      anzeigen(); malen();
    }
    function gauss() {
      var u1 = Math.max(1e-12, d.zz()), u2 = d.zz();
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }
    // Messungen bis zur Zeit t erzeugen
    function bisZu(t) {
      var f = F();
      z.t = Math.min(t, f.ende);
      var bis = Math.min(f.N, Math.floor(z.t / f.dt) + 1);
      var breite = 3 * f.D / NB;
      for (; z.n < bis; z.n++) {
        var ti = z.n * f.dt, dv = versatz(f, ti);
        var delta = tiefe(f, dv * f.v);
        var w = -delta + f.sigma * gauss();
        d.wert[z.n] = w;
        d.acc += delta * delta;
        var j = Math.floor((dv + 1.5 * f.D) / breite);
        if (j >= 0 && j < NB) { d.summe[j] += w; d.zahl[j] += 1; }
        if (z.entdeckt < 0 && delta > 0 && durchgaenge(f, ti) >= 3 &&
            Math.sqrt(d.acc) / f.sigma >= SCHWELLE) z.entdeckt = ti;
      }
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var f = F();
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      // Zeitraffer bremst während eines Durchgangs, damit man ihn sieht
      var nah = Math.abs(versatz(f, z.t)) < 1.5 * f.D;
      var tempo = nah ? Math.min(f.tempo, 3 * f.D / 1.5) : f.tempo;
      bisZu(z.t + dt * tempo);
      if (z.t >= f.ende) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function zeitText(t, nach) {               // nach = true: „nach 2,8 Jahren“
      if (F().ende > 100 && t >= 60) return zahl(t / 365.25, 2) + (nach ? " Jahren" : " Jahre");
      return zahl(t, 1) + (nach ? " Tagen" : " Tage");
    }

    function anzeigen() {
      var f = F();
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      var nT = durchgaenge(f, z.t), snr = Math.sqrt(d.acc) / f.sigma;
      werte.t.textContent = zeitText(z.t);
      werte.n.textContent = String(nT);
      werte.d.textContent = f.delle;
      werte.s.textContent = zahl(snr, 1);
      var minuten = Math.round(f.dt * 1440);
      var satz;
      if (z.t === 0) satz = "Drück auf „Abspielen“: Das Teleskop misst alle " + minuten + " Minuten die Helligkeit des Sterns.";
      else if (z.entdeckt >= 0) satz = "Entdeckt nach " + zeitText(z.entdeckt, true) + " Messzeit: Die Delle ragt klar aus dem Rauschen. Ein Planet mit " +
        zahl(f.rp, 0) + (f.rp === 1 ? " Erdradius" : " Erdradien") + ", der alle " + zahl(f.P, 1) + " Tage um seinen Stern läuft.";
      else if (Math.abs(versatz(f, z.t)) < 0.5 * f.D) satz = "Gerade zieht der Planet vor dem Stern vorbei. Der Zeitraffer bremst, damit du es siehst.";
      else if (nT === 0) satz = "Noch kein Durchgang. Die Punkte zittern nur, weil jede Messung ein wenig danebenliegt.";
      else if (snr < SCHWELLE) satz = nT + (nT === 1 ? " Durchgang" : " Durchgänge") + " übereinandergelegt, Signal/Rauschen erst " +
        zahl(snr, 1) + ". Die Delle könnte noch Zufall sein; ab etwa 7 gilt sie als echt.";
      else satz = "Die Delle ist deutlich. Sicher ist ein Planet aber erst, wenn sie sich im gleichen Takt wiederholt: mindestens drei Durchgänge.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* ---------------- Zeichnen ---------------- */
    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, f = F();
      var himmel = farbe("hr-himmel");
      c.fillStyle = rgba(himmel); c.fillRect(0, 0, b, h);
      c.font = "12px Inter, sans-serif";
      var schmal = b < 560;
      if (schmal) {
        stern(c, 0, 0, b, h * 0.26, f, true);
        laufend(c, 0, h * 0.27, b, h * 0.34, f);
        gefaltet(c, 0, h * 0.63, b, h * 0.37, f);
      } else {
        var L = Math.round(b * 0.3);
        stern(c, 0, 0, L, h, f);
        laufend(c, L, 0, b - L, h * 0.48, f);
        gefaltet(c, L, h * 0.5, b - L, h * 0.5, f);
      }
    }

    function stern(c, x, y, w, h, f, seitlich) {
      // seitlich (Handy): Stern links, Beschriftung rechts daneben
      var px = seitlich ? x + w * 0.24 : x + w / 2, py = y + (seitlich ? h * 0.52 : h * 0.45);
      var rs = seitlich ? Math.min(w * 0.18, h * 0.38) : Math.min(w * 0.4, h * 0.36);
      var tx = seitlich ? px + rs + 16 : px, ty = seitlich ? py - 22 : py + rs + 20;
      var sf = farbe(f.stern), himmel = farbe("hr-himmel");
      var g = c.createRadialGradient(px, py, 0, px, py, rs);
      g.addColorStop(0, rgba(sf)); g.addColorStop(0.65, rgba(mische(sf, himmel, 0.12)));
      g.addColorStop(1, rgba(mische(sf, himmel, 0.55)));
      c.fillStyle = g; c.beginPath(); c.arc(px, py, rs, 0, 2 * Math.PI); c.fill();
      var dv = versatz(f, z.t), r = dv * f.v;
      var text = farbe("hr-text-schwach");
      c.fillStyle = rgba(text); c.textAlign = seitlich ? "start" : "center";
      var zeilen = seitlich ? f.sternText.split(/ (?=\()/) : [f.sternText];
      zeilen.forEach(function (zl, i) { c.fillText(zl, tx, ty + 16 * i); });
      ty += 16 * zeilen.length;
      if (Math.abs(r) < 1 + 3 * f.k + 0.3) {
        var pr = Math.max(f.k * rs, 1.2), qx = px + r * rs;
        c.fillStyle = rgba(himmel);
        c.beginPath(); c.arc(qx, py, pr, 0, 2 * Math.PI); c.fill();
        if (pr < 4) {                              // winziger Planet: Hinweisstrich
          c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 1;
          c.beginPath(); c.moveTo(qx, py - 5); c.lineTo(qx, py - rs * 0.55); c.stroke();
          c.fillStyle = rgba(farbe("hr-titel")); c.textAlign = "center";
          c.fillText("Planet", qx, py - rs * 0.55 - 5);
          c.textAlign = seitlich ? "start" : "center";
        }
        c.fillStyle = rgba(text);
        c.fillText("Planet in echter Größe", tx, ty);
      } else {
        c.fillStyle = rgba(text);
        c.fillText("Planet nicht vor dem Stern", tx, ty);
      }
      c.textAlign = "start";
    }

    // Rahmen eines Diagramms; gibt die Abbildungsfunktionen zurück
    function rahmen(c, x, y, w, h, titel, t0, t1, lo, hi, xText) {
      var l = x + 54, r = x + w - 12, o = y + 24, u = y + h - 22;
      var linie = farbe("hr-linie"), text = farbe("hr-text-schwach");
      c.strokeStyle = rgba(linie); c.lineWidth = 1;
      c.beginPath(); c.moveTo(l, o); c.lineTo(l, u); c.lineTo(r, u); c.stroke();
      c.fillStyle = rgba(farbe("hr-titel")); c.fillText(titel, l, y + 15);
      var X = function (t) { return l + (t - t0) / (t1 - t0) * (r - l); };
      var Y = function (v) { return o + (hi - v) / (hi - lo) * (u - o); };
      // 100-%-Linie und Beschriftung
      c.strokeStyle = rgba(linie, 0.6); c.setLineDash([3, 4]);
      c.beginPath(); c.moveTo(l, Y(0)); c.lineTo(r, Y(0)); c.stroke(); c.setLineDash([]);
      c.fillStyle = rgba(text); c.textAlign = "end";
      c.fillText("100 %", l - 6, Y(0) + 4);
      c.fillText(prozent(lo), l - 6, u + 2);
      c.textAlign = "start";
      c.fillText(xText[0], l, u + 16);
      c.textAlign = "end"; c.fillText(xText[1], r, u + 16); c.textAlign = "start";
      return { X: X, Y: Y, l: l, r: r, o: o, u: u };
    }
    function prozent(v) {
      var p = 100 + v * 100, s = Math.abs(v) < 0.002 ? 3 : 1;
      return zahl(p, s) + " %";
    }

    function laufend(c, x, y, w, h, f) {
      var t1 = Math.max(z.t, f.fenster), t0 = t1 - f.fenster;
      var dc = tiefe(f, 0);
      var lo = -(1.3 * dc + 3 * f.sigma), hi = Math.max(3 * f.sigma, 0.12 * -lo);
      var k = rahmen(c, x, y, w, h, "Messungen der letzten " + f.fenster + " Tage", t0, t1, lo, hi,
        [zeitText(t0), zeitText(t1)]);
      // Bänder an den Durchgängen
      c.fillStyle = rgba(farbe("hr-linie"), 0.22);
      var m = Math.ceil((t0 - f.tc0) / f.P - 0.5);
      for (var tc = f.tc0 + m * f.P; tc - f.D / 2 < Math.min(t1, z.t); tc += f.P) {
        var a = Math.max(k.X(tc - f.D / 2), k.l), e = Math.min(k.X(tc + f.D / 2), k.r);
        if (e > a) c.fillRect(a, k.o, Math.max(e - a, 1.5), k.u - k.o);
      }
      c.fillStyle = rgba(farbe("hr-text"), 0.55);
      var i0 = Math.max(0, Math.floor(t0 / f.dt));
      for (var i = i0; i < z.n; i++) {
        var v = begrenze(d.wert[i], lo, hi);
        c.fillRect(k.X(i * f.dt) - 0.75, k.Y(v) - 0.75, 1.5, 1.5);
      }
    }

    function gefaltet(c, x, y, w, h, f) {
      var Dh = f.D * 24;
      var dc = tiefe(f, 0);
      var lo = -1.6 * dc, hi = 0.6 * dc;
      var k = rahmen(c, x, y, w, h, "Alle Durchgänge übereinandergelegt", -1.5 * f.D, 1.5 * f.D, lo, hi,
        ["−" + zahl(1.5 * Dh, 1) + " h", "+" + zahl(1.5 * Dh, 1) + " h"]);
      var breite = 3 * f.D / NB;
      // erwartete Delle, sobald entdeckt oder am Ende
      if (z.entdeckt >= 0 || z.t >= f.ende) {
        c.strokeStyle = rgba(farbe("hr-o")); c.lineWidth = 1.5; c.setLineDash([5, 4]);
        c.beginPath();
        for (var s = 0; s <= 200; s++) {
          var tt = -1.5 * f.D + 3 * f.D * s / 200;
          var yy = k.Y(-tiefe(f, tt * f.v));
          if (s === 0) c.moveTo(k.X(tt), yy); else c.lineTo(k.X(tt), yy);
        }
        c.stroke(); c.setLineDash([]);
      }
      var titel = farbe("hr-titel");
      c.strokeStyle = rgba(titel, 0.7); c.fillStyle = rgba(titel); c.lineWidth = 1.2;
      for (var j = 0; j < NB; j++) {
        if (!d.zahl[j]) continue;
        var mitte = -1.5 * f.D + (j + 0.5) * breite;
        var mw = d.summe[j] / d.zahl[j], fehler = f.sigma / Math.sqrt(d.zahl[j]);
        var px = k.X(mitte);
        var ya = k.Y(begrenze(mw + fehler, lo, hi)), yb = k.Y(begrenze(mw - fehler, lo, hi));
        c.beginPath(); c.moveTo(px, ya); c.lineTo(px, yb); c.stroke();
        c.beginPath(); c.arc(px, k.Y(begrenze(mw, lo, hi)), 3, 0, 2 * Math.PI); c.fill();
      }
      c.fillStyle = rgba(farbe("hr-text-schwach")); c.textAlign = "center";
      c.fillText("Mitte des Durchgangs", (k.l + k.r) / 2, k.u + 16); c.textAlign = "start";
    }

    neu();
  }

  I.modell("transitJagd", transitJagd);
})(window.Interaktiv);
