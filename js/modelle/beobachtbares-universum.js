/* =========================================================================
   Modell der Seite „Wie groß ist das Universum, und wo ist sein Rand?“
   lichtrennen: Ein Lichtblitz fliegt auf die Milchstraße zu, während sich
   der Raum dehnt. Fall 0: das älteste Licht (Start 380 000 Jahre nach dem
   Urknall). Fall 1: heute losgeschickt, Startentfernung per Regler.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische,
      wenigBewegung = I.wenigBewegung;

  /* PHYSIK (flaches Universum, H0 = 67,4 km/s/Mpc, Omega_m = 0,315,
     Omega_r = 9,2e-5, Rest konstante Dunkle Energie). Einheiten: Milliarden
     Jahre und Milliarden Lichtjahre, also c = 1.
     Skalenfaktor a (heute 1), E(a) = H/H0:
       dt = TH · d(ln a) / E        Zeit
       dη = TH · d(ln a) / (a E)    mitbewegte Strecke des Lichts
     Abstand des Lichts   = a · (Start − zurückgelegtes η)
     Abstand des Startorts = a · Start (Start = heutige Entfernung)
     Grenze, ab der der Raum schneller ist als das Licht: TH / E */
  var TH = 14.5074, OM = 0.315, OR = 9.2e-5, OL = 1 - OM - OR;
  var LN0 = Math.log(1 / 1091), LN1 = 7, N = 12000, SCHRITT = (LN1 - LN0) / N;
  var tabT = new Float64Array(N + 1), tabEta = new Float64Array(N + 1);

  function E(a) { return Math.sqrt(OR / (a * a * a * a) + OM / (a * a * a) + OL); }

  (function tabelle() {
    tabT[0] = 0.00038;               // Alter bei z = 1090
    for (var i = 1; i <= N; i++) {    // Mittelpunktsregel
      var a = Math.exp(LN0 + (i - 0.5) * SCHRITT), e = E(a);
      tabT[i] = tabT[i - 1] + TH * SCHRITT / e;
      tabEta[i] = tabEta[i - 1] + TH * SCHRITT / (a * e);
    }
  })();

  /* Stelle in einer steigenden Tabelle (als Kommazahl) */
  function stelle(tab, wert) {
    var lo = 0, hi = N;
    if (wert <= tab[0]) return 0;
    if (wert >= tab[N]) return N;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (tab[m] <= wert) lo = m; else hi = m; }
    return lo + (wert - tab[lo]) / (tab[hi] - tab[lo]);
  }
  function lies(tab, s) { var i = Math.min(N - 1, Math.floor(s)); return tab[i] + (tab[i + 1] - tab[i]) * (s - i); }
  function skala(s) { return Math.exp(LN0 + s * SCHRITT); }

  var S_HEUTE = -LN0 / SCHRITT;
  var T_HEUTE = lies(tabT, S_HEUTE), ETA_HEUTE = lies(tabEta, S_HEUTE);

  /* Ein Rennen: Startstelle, heutige Entfernung des Startorts → Verlauf */
  function rennen(sStart, start) {
    var eta0 = lies(tabEta, sStart), ziel = eta0 + start;
    var kommtAn = ziel <= tabEta[N], sEnde, i, groesster = 0;
    function licht(s) { return skala(s) * (start - (lies(tabEta, s) - eta0)); }
    if (kommtAn) sEnde = stelle(tabEta, ziel);
    else for (sEnde = sStart; sEnde < N && licht(sEnde) < start * 1.6; sEnde += 5) { /* bis aus dem Bild */ }
    for (i = 0; i <= 400; i++) groesster = Math.max(groesster, licht(sStart + (sEnde - sStart) * i / 400));
    return {
      start: start, kommtAn: kommtAn, t0: lies(tabT, sStart), t1: lies(tabT, sEnde),
      breite: kommtAn ? groesster * 1.22 : start * 1.5,      // Bildausschnitt
      a0: skala(sStart), licht: licht
    };
  }

  function dauer(t) {                // t in Milliarden Jahren
    if (t < 0.001) return zahl(Math.round(t * 1e5) * 10, 0) + " 000 Jahre";
    if (t < 1) return zahl(t * 1000, t < 0.01 ? 1 : 0) + " Mio. Jahre";
    return zahl(t, 1) + " Mrd. Jahre";
  }
  function strecke(d) {
    if (d < 0.0005) return "0";
    return d < 1 ? zahl(d * 1000, 0) + " Mio. Lj" : (d < 100 ? zahl(d, 1) : I.tausender(Math.round(d))) + " Mrd. Lj";
  }

  function lichtrennen(fig) {
    var z = { fall: 0, u: 0, spielt: false, start: 10 };
    var lauf;
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Welches Licht?", "Lichtblitz wählen",
      ["Das älteste Licht", "Heute losgeschickt"], function (i) { z.fall = i; markiere(wahl, i); neu(); });
    markiere(wahl, 0);

    /* Galaxien gleichmäßig im Raum: eine je Zelle eines mitbewegten Gitters,
       zufällig versetzt. wurf() liefert zur Zelle immer dieselbe Zufallszahl. */
    var ZELLE = 0.75;                                // Mrd. Lj (heutige Größe)
    function wurf(i, k, n) {
      var q = Math.sin(i * 127.1 + k * 311.7 + n * 74.7) * 43758.5453;
      return q - Math.floor(q);
    }

    var bild = leinwand(teil.buehne, "lr-buehne",
      "Links die Milchstraße, rechts davon Galaxien, die vom wachsenden Raum nach außen getragen werden. Ein Lichtblitz fliegt auf die Milchstraße zu.",
      function (b) { return b < 560 ? Math.round(b * 0.95) : begrenze(b * 0.5, 320, 460); },
      function () { malen(); });

    var startRegler = regler(teil.regler, {
      name: "Startentfernung heute", min: 1, max: 25, schritt: 0.1, wert: z.start,
      anzeige: function (x) { return zahl(x, 1) + " Mrd. Lj"; }
    }, function (x) { z.start = x; neu(); });
    var zeitRegler = regler(teil.regler, {
      name: "Zeit", min: 0, max: 1000, schritt: 1, wert: 0,
      anzeige: function () { return lauf ? zeitText() : ""; }
    }, function (x) { z.u = x / 1000; z.spielt = false; zeigen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; zeigen(); return; }
      if (z.u >= 1) z.u = 0;
      if (wenigBewegung) { z.u = 1; zeigen(); return; }
      z.spielt = true; letzte = null; zeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { z.u = 0; z.spielt = false; zeigen(); });

    var werte = werteLeiste(teil.bedienung, [["licht", "Licht bis zu uns"], ["ort", "Startort bis zu uns"],
      ["tempo", "Tempo auf uns zu"], ["welle", "Wellenlänge"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.u = Math.min(1, z.u + dt / 14);              // ganzer Lauf in 14 s
      if (z.u >= 1) z.spielt = false;
      zeigen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    /* Anteil u (0 bis 1) → Zeit; beim ältesten Licht anfangs langsamer */
    function zeit() { return lauf.t0 + (lauf.t1 - lauf.t0) * Math.pow(z.u, z.fall === 0 ? 2 : 1); }
    function zeitText() {
      var t = zeit();
      return z.fall === 0 ? dauer(t) + " nach dem Urknall" : z.u === 0 ? "heute" : "in " + dauer(t - T_HEUTE) + "n";
    }

    function neu() {
      lauf = z.fall === 0 ? rennen(0, ETA_HEUTE) : rennen(S_HEUTE, z.start);
      z.u = 0; z.spielt = false;
      startRegler.input.closest("label").style.display = z.fall === 0 ? "none" : "";
      zeigen();
    }

    function stand() {
      var s = stelle(tabT, zeit()), a = skala(s);
      var licht = z.u >= 1 && lauf.kommtAn ? 0 : Math.max(0, lauf.licht(s));
      var grenze = TH / E(a);
      return { a: a, licht: licht, ort: a * lauf.start, grenze: grenze, netto: 1 - licht / grenze };
    }

    function zeigen() {
      var q = stand(), satz;
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      zeitRegler.setze(Math.round(z.u * 1000));
      werte.licht.textContent = strecke(q.licht);
      werte.ort.textContent = strecke(q.ort);
      werte.tempo.textContent = (q.netto < 0 ? "−" : "") + zahl(Math.abs(q.netto), Math.abs(q.netto) < 10 ? 2 : 0) + " c";
      werte.welle.textContent = zahl(q.a / lauf.a0, q.a / lauf.a0 < 100 ? 1 : 0) + "-fach";
      if (z.u >= 1) {
        satz = !lauf.kommtAn ? "Verloren: Der Abstand wächst jetzt immer schneller. Dieses Licht erreicht uns nie."
          : z.fall === 0 ? "Angekommen, nach 13,8 Milliarden Jahren. Der Startort ist jetzt 45 Milliarden Lichtjahre entfernt."
          : "Angekommen, in " + dauer(lauf.t1 - T_HEUTE) + "n. Der Startort ist dann " + strecke(q.ort) + " entfernt.";
      } else if (z.u === 0) {
        satz = z.fall === 0 ? "380 000 Jahre nach dem Urknall. Das Licht startet 41 Millionen Lichtjahre von uns entfernt."
          : "Heute fliegt ein Lichtblitz los, " + strecke(lauf.start) + " von uns entfernt. Kommt er an?";
      } else {
        satz = q.netto < 0 ? "Das Licht liegt außerhalb des gestrichelten Bogens: Der Raum trägt es schneller weg, als es fliegt."
          : "Das Licht liegt innerhalb des gestrichelten Bogens: Es kommt uns näher.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
      malen(q);
    }

    function malen(q) {
      if (!lauf) return;
      q = q || stand();
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      var x0 = schmal ? 34 : 64, y0 = h * 0.5, px = (b - x0 - 14) / lauf.breite;   // Pixel je Mrd. Lj
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), i;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);

      /* Glühendes Gas am Anfang, kühlt mit der Ausdehnung ab */
      var glut = begrenze(1 - Math.log(q.a * 1091) / Math.log(12), 0, 1);
      if (glut > 0) { c.fillStyle = rgba(farbe("hr-k"), 0.55 * glut); c.fillRect(0, 0, b, h); }

      /* Galaxien wachsen nicht mit, nur ihre Abstände */
      var sicht = begrenze((q.a - 0.06) / 0.06, 0, 1), blau = farbe("hr-a"), gelb = farbe("hr-g");
      if (sicht > 0) {
        var zp = ZELLE * q.a * px, kMax = Math.ceil(h / 2 / zp) + 1, iMax = Math.ceil((b - x0) / zp) + 1;
        for (i = -Math.ceil(x0 / zp) - 1; i <= iMax; i++) for (var k = -kMax; k <= kMax; k++) {
          var f = wurf(i, k, 3), gr = wurf(i, k, 4);
          c.fillStyle = rgba(mische(blau, gelb, f), sicht * (0.3 + 0.5 * f));
          c.beginPath();
          c.arc(x0 + (i + wurf(i, k, 1)) * zp, y0 + (k + wurf(i, k, 2)) * zp, 0.6 + 1.5 * gr * gr, 0, 2 * Math.PI);
          c.fill();
        }
      }

      /* Bogen: ab hier wächst der Abstand schneller als mit c */
      var rg = q.grenze * px;
      c.strokeStyle = rgba(farbe("hr-titel"), 0.9); c.lineWidth = 1.5;
      c.setLineDash([6, 5]);
      c.beginPath(); c.arc(x0, y0, rg, -Math.PI / 2, Math.PI / 2); c.stroke();
      c.setLineDash([]);

      /* Startort */
      var xs = x0 + q.ort * px;
      c.font = "12px Inter, sans-serif";
      if (xs < b - 8) {
        c.fillStyle = rgba(farbe("hr-m"));
        c.beginPath(); c.arc(xs, y0, 5, 0, 2 * Math.PI); c.fill();
        if (z.u > 0.02 || z.fall === 1) {
          c.textAlign = xs > b - 60 ? "right" : "center";
          c.fillText("Startort", xs > b - 60 ? b - 8 : xs, y0 + 40);
        }
      } else {
        c.fillStyle = rgba(farbe("hr-m")); c.textAlign = "right";
        c.fillText("Startort: " + strecke(q.ort) + " →", b - 10, y0 + 40);
      }

      /* Lichtblitz als Wellenzug, Streckung maßstäblich (gedämpft gezeichnet
         im ersten Fall, weil 1091-fach nicht ins Bild passt) */
      var dehn = q.a / lauf.a0, xl = x0 + q.licht * px;
      var lam = z.fall === 0 ? 5 + 27 * Math.log(dehn) / Math.log(1091) : Math.min(60, 7 * dehn);
      var alt = z.fall === 0 ? Math.log(dehn) / Math.log(1091) : begrenze(Math.log(dehn) / Math.log(8), 0, 1);
      var lf = alt < 0.5 ? mische(farbe(z.fall === 0 ? "hr-g" : "hr-b"), farbe("hr-k"), alt * 2)
        : mische(farbe("hr-k"), farbe("hr-m"), alt * 2 - 1);
      if (xl < b + 60 && !(z.u >= 1 && lauf.kommtAn)) {
        var schein = c.createRadialGradient(xl, y0, 0, xl, y0, 26);
        schein.addColorStop(0, rgba(lf, 0.75)); schein.addColorStop(1, rgba(lf, 0));
        c.fillStyle = schein; c.fillRect(xl - 26, y0 - 26, 52, 52);
        c.strokeStyle = rgba(lf); c.lineWidth = 2.2;
        c.beginPath();
        for (i = 0; i <= 3 * lam; i++) {
          var yy = y0 - 8 * Math.sin(2 * Math.PI * i / lam) * Math.sin(Math.PI * i / (3 * lam));
          if (i === 0) c.moveTo(xl, yy); else c.lineTo(xl + i, yy);
        }
        c.stroke();
        c.fillStyle = rgba(text); c.beginPath(); c.arc(xl, y0, 2.6, 0, 2 * Math.PI); c.fill();
      }

      /* Milchstraße, bei Ankunft mit Lichtring */
      if (z.u >= 1 && lauf.kommtAn) {
        for (i = 1; i <= 3; i++) {
          c.strokeStyle = rgba(lf, 0.8 / i); c.lineWidth = 2;
          c.beginPath(); c.arc(x0, y0, 7 + 8 * i, 0, 2 * Math.PI); c.stroke();
        }
      }
      c.fillStyle = rgba(farbe("hr-b"));
      c.beginPath(); c.arc(x0, y0, 6, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(text); c.textAlign = "left";
      c.fillText("Milchstraße", 8, y0 + (z.u >= 1 && lauf.kommtAn ? 48 : 24));

      /* Beschriftung des Bogens oben, Zeit, Maßstab */
      c.fillStyle = rgba(farbe("hr-titel"));
      c.fillText(schmal ? "– – Raum schneller als Licht" : "– – ab hier wächst der Abstand schneller als mit Lichtgeschwindigkeit", 12, h - 14);
      c.font = "600 15px Inter, sans-serif"; c.fillStyle = rgba(text);
      c.fillText(zeitText(), 12, 24);
      var stab = lauf.breite > 15 ? 5 : lauf.breite > 4 ? 1 : 0.2;
      c.strokeStyle = rgba(schwach); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(b - 14 - stab * px, 34); c.lineTo(b - 14, 34); c.stroke();
      c.font = "12px Inter, sans-serif"; c.fillStyle = rgba(schwach); c.textAlign = "right";
      if (!schmal || b > 420) c.fillText(strecke(stab).replace(",0", ""), b - 14, 24);
      else c.fillText(strecke(stab).replace(",0", ""), b - 14, 50);
      c.textAlign = "left";
    }

    neu();
  }

  I.modell("lichtrennen", lichtrennen);
})(window.Interaktiv);
