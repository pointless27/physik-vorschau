/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/sonne.html
   =========================================================================
   Modelle: photonenreise (neu 2026-12-19).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/sonne.js"></script>
   Bausteine (leinwand, regler, knopf …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var h = I.h, zahl = I.zahl, begrenze = I.begrenze, regler = I.regler, knopf = I.knopf,
      werteLeiste = I.werteLeiste, abspieler = I.abspieler, geruest = I.geruest,
      tausender = I.tausender, auswahl = I.auswahl, markiere = I.markiere,
      leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba, mische = I.mische,
      zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  
  var C = 2.998e8, R_SONNE = 6.957e8, AE = 1.496e11, JAHR = 3.156e7, TAG = 86400, LJ = 9.461e15;
  var R_ERDE = 6.371e6;
  var X_KONV = 0.713;
  var T_STRAHL = 1.7e5 * JAHR;
  var T_KONV = 25 * TAG;                                // Geprüft 2026-12-30 (nachgerechnet in Python): „einige Wochen“
  var T_FLUG = (AE - R_SONNE - R_ERDE) / C;             // 497 s = 8 min 17 s
  var P_A = 780, P_B = 900;

  /* x = r/R, ρ in g/cm³, κ in cm²/g (vor der Eichung), T in K */
  var TAB = [
    [0.00, 152, 1.3, 1.57e7], [0.05, 124, 1.4, 1.49e7], [0.10, 86, 1.6, 1.31e7],
    [0.15, 56, 2.0, 1.12e7], [0.20, 35, 2.6, 9.4e6], [0.25, 21, 3.3, 8.0e6],
    [0.30, 13, 4.3, 6.9e6], [0.40, 4.4, 6.8, 5.3e6], [0.50, 1.5, 10, 4.1e6],
    [0.60, 0.52, 15, 3.1e6], [0.713, 0.19, 20, 2.2e6]
  ];
  var T_HUELLE = [[0.713, 2.2e6], [0.8, 1.25e6], [0.9, 5.5e5], [0.95, 2.5e5], [0.98, 9e4], [0.995, 2.5e4], [1, 5772]];

  function lg(x) { return Math.log(x) / Math.LN10; }
  function glatt(a, b, x) { var t = begrenze((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function interp(tab, x, spalte, logwert) {
    if (x <= tab[0][0]) return tab[0][spalte];
    for (var j = 1; j < tab.length; j++) {
      if (x <= tab[j][0]) {
        var u = (x - tab[j - 1][0]) / (tab[j][0] - tab[j - 1][0]);
        var a = tab[j - 1][spalte], b = tab[j][spalte];
        return logwert ? Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u) : a + (b - a) * u;
      }
    }
    return tab[tab.length - 1][spalte];
  }
  function temperatur(x) { return x <= X_KONV ? interp(TAB, x, 3, true) : interp(T_HUELLE, x, 1, true); }

  /* ---------- Irrfahrt: t(x), N(x) auf einem Gitter, geeicht ---------- */
  var GITTER = (function () {
    var n = 1400, xs = [], ls = [], ts = [0], ns = [0], i, faktor;
    for (i = 0; i <= n; i++) {
      var x = X_KONV * Math.pow(i / n, 1.5);            // fein im Zentrum
      xs.push(x);
      ls.push(0.01 / (interp(TAB, x, 2, true) * interp(TAB, x, 1, true)));   // l in m
    }
    function summen() {
      for (var k = 1; k <= n; k++) {
        var r0 = xs[k - 1] * R_SONNE, r1 = xs[k] * R_SONNE, rm = (r0 + r1) / 2, lm = (ls[k - 1] + ls[k]) / 2;
        ts[k] = ts[k - 1] + rm * (r1 - r0) / (lm * C);
        ns[k] = ns[k - 1] + rm * (r1 - r0) / (lm * lm);
      }
    }
    summen();
    faktor = ts[n] / T_STRAHL;                          // < 1: Weglängen kürzer machen
    for (i = 0; i <= n; i++) ls[i] *= faktor;
    summen();
    return { x: xs, l: ls, t: ts, n: ns, anz: n };
  })();
  var L0 = GITTER.l[0];                                 // Weglänge im Zentrum
  var T_START = L0 / C;                                 // Dauer des ersten Schritts

  /* Netto-Abstand x (Bruchteil des Radius) und Zahl der Stöße nach der Zeit t */
  function irrfahrt(t) {
    var G = GITTER, k;
    if (t <= G.t[1]) {
      var r = Math.min(Math.sqrt(2 * L0 * C * t), C * t);   // nie weiter als der Weg selbst
      return { x: r / R_SONNE, n: C * t / L0, l: L0 };
    }
    var lo = 1, hi = G.anz;
    while (hi - lo > 1) { k = (lo + hi) >> 1; if (G.t[k] < t) lo = k; else hi = k; }
    var u = (t - G.t[lo]) / (G.t[hi] - G.t[lo]);
    return {
      x: G.x[lo] + (G.x[hi] - G.x[lo]) * u,
      n: G.n[lo] + (G.n[hi] - G.n[lo]) * u,
      l: G.l[lo] + (G.l[hi] - G.l[lo]) * u
    };
  }
  var N_STRAHL = GITTER.n[GITTER.anz];

  /* Zustand aus dem Reglerwert p */
  function zustand(p) {
    var z = { p: p };
    if (p <= P_A) {
      var lt = lg(T_START) + (lg(T_STRAHL) - lg(T_START)) * p / P_A;
      z.phase = "A"; z.t = Math.pow(10, lt);
      var f = irrfahrt(z.t);
      z.x = f.x; z.n = f.n; z.l = f.l; z.weg = C * z.t; z.flug = 0;
    } else if (p <= P_B) {
      var u = (p - P_A) / (P_B - P_A);
      z.phase = "B"; z.t = T_STRAHL + u * T_KONV;
      z.x = X_KONV + (1 - X_KONV) * Math.pow(u, 1.6);   // tief unten langsam
      z.n = N_STRAHL; z.l = GITTER.l[GITTER.anz]; z.weg = C * T_STRAHL; z.flug = 0; z.u = u;
    } else {
      var v = (p - P_B) / (1000 - P_B);
      z.phase = "C"; z.flug = v * T_FLUG; z.t = T_STRAHL + T_KONV + z.flug;
      z.x = 1 + C * z.flug / R_SONNE; z.n = N_STRAHL; z.l = 0; z.weg = C * T_STRAHL + C * z.flug; z.u = v;
    }
    z.T = temperatur(Math.min(z.x, 1));
    return z;
  }
  function pVonX(x) {                                   // Sprungknöpfe
    var t, lo = 0, hi = P_A;
    for (var k = 0; k < 50; k++) {
      var m = (lo + hi) / 2;
      t = zustand(m).x;
      if (t < x) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  }

  /* ---------- Weg in der Sonne (Weltkoordinaten in m) ---------- */
  var WEG = (function () {
    var r = zufall(4207), liste = [], K = 1500, x = 0, y = 0, w = 0;
    function gauss() { var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    for (var k = 0; k <= K; k++) {
      var p = P_B * k / K, z = zustand(p), D = z.x * R_SONNE;
      if (k === 0) { liste.push([0, 0, 0, p]); continue; }
      /* Schritt proportional zum Abstand, dazu ein Zug in Richtung des
         Keils (Winkel 0 = nach rechts), damit der Weg im Schnitt bleibt */
      var nx = x + D * 0.16 * gauss(), ny = y + D * 0.16 * gauss();
      var a = Math.atan2(ny, nx), d = Math.sqrt(nx * nx + ny * ny) || 1;
      var soll = D * (0.86 + 0.28 * r());
      if (z.phase === "B") {                            // Konvektion: ruhig nach oben
        liste.push([Math.cos(w) * D + 0 * nx, Math.sin(w) * D, D, p]);
        x = Math.cos(w) * D; y = Math.sin(w) * D;
        continue;
      }
      a = begrenze(a, -0.62, 0.62);
      if (D > 0.02 * R_SONNE) a = a * 0.9;
      w = a;
      x = Math.cos(a) * soll; y = Math.sin(a) * soll;
      liste.push([x, y, D, p]);
      void d;
    }
    return liste;
  })();
  function wegPunkt(p) {
    var K = WEG.length - 1, f = begrenze(p / P_B, 0, 1) * K, i = Math.floor(f), u = f - i;
    if (i >= K) return [WEG[K][0], WEG[K][1]];
    return [WEG[i][0] + (WEG[i + 1][0] - WEG[i][0]) * u, WEG[i][1] + (WEG[i + 1][1] - WEG[i][1]) * u, i, u];
  }

  /* Körnung der Sonnenoberfläche und Hintergrundsterne */
  var KOERNER = (function () {
    var r = zufall(77), l = [];
    for (var j = 0; j < 260; j++) { var rr = Math.sqrt(r()), a = r() * 2 * Math.PI; l.push([rr * Math.cos(a), rr * Math.sin(a), 0.4 + r() * 0.6]); }
    return l;
  })();
  var HIMMEL = (function () {
    var r = zufall(911), l = [];
    for (var j = 0; j < 160; j++) l.push([r(), r(), 0.3 + Math.pow(r(), 3) * 1.1, 0.15 + r() * 0.5]);
    return l;
  })();

  /* ---------- Texte ---------- */
  var HOCH = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function hoch(n) { return String(n).split("").map(function (c) { return HOCH[c]; }).join(""); }
  function wissen(x, st) {                              // „6 · 10⁻¹⁴“
    var e = Math.floor(lg(x)), m = x / Math.pow(10, e);
    if (m >= 9.95) { m = 1; e += 1; }
    return zahl(m, st === undefined ? 0 : st) + " · 10" + hoch(e);
  }
  function zeitText(t) {
    if (t < 1e-9) return wissen(t) + " s";
    if (t < 1e-6) return zahl(t * 1e9, 0) + " Milliardstel s";
    if (t < 1e-3) return zahl(t * 1e6, 0) + " Millionstel s";
    if (t < 1) return zahl(t * 1e3, 0) + " Tausendstel s";
    if (t < 60) return zahl(t, t < 10 ? 1 : 0) + " s";
    if (t < 3600) { var ts = Math.round(t); return Math.floor(ts / 60) + " min " + (ts % 60) + " s"; }
    if (t < 86400) return zahl(t / 3600, 1) + " Stunden";
    if (t < JAHR) return zahl(t / 86400, 0) + " Tage";
    var j = t / JAHR;
    if (j < 10) return zahl(j, 1) + " Jahre";
    if (j < 1000) return tausender(j) + " Jahre";
    return tausender(Math.round(j / 100) * 100) + " Jahre";
  }
  function laengeText(m) {
    if (m < 1e-6) return zahl(m * 1e9, 0) + " nm";
    if (m < 1e-3) return zahl(m * 1e6, m < 1e-5 ? 1 : 0) + " µm";
    if (m < 1) return zahl(m * 1e3, m < 1e-2 ? 2 : 1) + " mm";
    if (m < 1000) return zahl(m, m < 10 ? 1 : 0) + " m";
    if (m < 1e9) return tausender(m / 1000) + " km";
    if (m < 1e12) return zahl(m / 1e9, m < 1e10 ? 1 : 0) + " Mio. km";
    if (m < 0.1 * LJ) return zahl(m / 1e12, 0) + " Mrd. km";
    var lj = m / LJ;
    if (lj < 10) return zahl(lj, 1) + " Lichtjahre";
    return tausender(lj < 1000 ? lj : Math.round(lj / 100) * 100) + " Lichtjahre";
  }
  function anzahlText(n) {
    if (n < 1e6) return tausender(n);
    var namen = [[1e24, "Quadrillionen"], [1e21, "Trilliarden"], [1e18, "Trillionen"], [1e15, "Billiarden"], [1e12, "Billionen"], [1e9, "Milliarden"], [1e6, "Millionen"]];
    if (n >= 1e27) return wissen(n);
    for (var j = 0; j < namen.length; j++) if (n >= namen[j][0]) {
      var v = n / namen[j][0];
      return zahl(v, v < 10 ? 1 : 0) + " " + namen[j][1];
    }
    return tausender(n);
  }
  function tempText(T) {
    if (T > 1e6) return zahl(T / 1e6, 1) + " Mio. °C";
    if (T > 1e4) return tausender(Math.round(T / 1000) * 1000) + " °C";
    return tausender(Math.round((T - 273) / 100) * 100) + " °C";
  }
  function reiseZeit(z) {
    if (z.phase === "A") return zeitText(z.t);
    if (z.phase === "B") return z.t - T_STRAHL < 1 ? zeitText(T_STRAHL) : zeitText(T_STRAHL) + " + " + zeitText(z.t - T_STRAHL);
    return zeitText(T_STRAHL) + " + " + zeitText(T_KONV) + (z.flug >= 1 ? " + " + zeitText(z.flug) : "");
  }
  function lichtText(T, phase) {
    if (phase === "C") return "sichtbar, gelb-weiß";
    var lam = 2.898e-3 / T;                            // Wien, m
    if (lam < 1e-8) return "Röntgen (" + zahl(lam * 1e9, 1) + " nm)";
    if (lam < 4e-7) return "Ultraviolett (" + zahl(lam * 1e9, 0) + " nm)";
    return "sichtbar (" + zahl(lam * 1e9, 0) + " nm)";
  }
  function satz(z) {
    if (z.phase === "A") {
      if (z.x * R_SONNE < 1e-2) return "Im Sonnenkern: 15 Millionen Grad, das Gas 150-mal so dicht wie Wasser. Eben ist bei einer Fusion Energie frei geworden. Das Photon kommt keinen Zehntelmillimeter weit, dann stößt es gegen ein Elektron und fliegt in eine zufällige Richtung weiter.";
      if (z.x < 0.02) return "Immer noch mitten im Kern. Für den zehnfachen Abstand braucht das Photon hundertmal so viele Stöße. Der Zeitraffer läuft schon Millionen Mal schneller als am Anfang.";
      if (z.x < 0.2) return "Auf dem Weg durch den Kern. Ringsum läuft noch die Fusion. Die Energie ist schon Hunderte bis Zehntausende Jahre unterwegs, als Röntgenlicht.";
      if (z.x < 0.25) return "Am Rand des Kerns. Hier wird kaum noch fusioniert. Die Energie ist schon Zehntausende Jahre unterwegs, als Röntgenlicht.";
      return "In der Strahlungszone. Das Gas wird nach außen dünner und kühler, die Schritte werden länger, das Licht weicher. Am Ziel der Irrfahrt ist der Zickzack-Weg länger, als die Milchstraße breit ist.";
    }
    if (z.phase === "B") return "In der Konvektionszone brodelt das Gas wie Suppe im Topf. Die Energie reitet in einer heißen Gasblase nach oben. Nach der jahrtausendelangen Irrfahrt geht das in wenigen Wochen.";
    if (z.u < 0.04) return "Raus! An der Oberfläche wird das Gas durchsichtig, das Licht fliegt geradeaus. Gerade noch 5500 Grad heiß, aus dem Röntgenlicht ist sichtbares Licht geworden.";
    if (z.u < 1) return "Unterwegs mit 300 000 Kilometern pro Sekunde. Für die 150 Millionen Kilometer zur Erde braucht das Licht nur gut acht Minuten.";
    return "Angekommen. Das Sonnenlicht in deinen Augen trägt Energie, die im Kern frei wurde, als in Europa noch Neandertaler lebten.";
  }

  function photonenreise(fig) {
    var z0 = { p: 0 };
    var teil = geruest(fig);
    var STATIONEN = [["Im Kern", 230], ["Strahlungszone", pVonX(0.45)], ["Konvektionszone", P_A + 40], ["Ins Freie", P_B + 3], ["Erde", 1000]];
    var ziel = auswahl(teil.bedienung, "Springe zu:", "Zu einer Station der Reise springen",
      STATIONEN.map(function (q) { return q[0]; }), function (i) { fahre(STATIONEN[i][1]); });
    var bild = leinwand(teil.buehne, "pr-buehne", "Reise der Energie vom Sonnenkern zur Erde",
      function (b) { return b < 560 ? Math.round(b * 1.75) : begrenze(b * 0.6, 380, 520); }, function () { malen(jetzt()); });

    var reg = regler(teil.regler, {
      name: "Reise (der Zeitraffer wird immer schneller)", min: 0, max: 1000, schritt: 1, wert: 0,
      anzeige: function (p) { return reiseZeit(zustand(p)); }
    }, function (p) { stopp(); z0.p = p; zeigen(); });
    var los = knopf(teil.knoepfe, "", "haupt");
    var spieler = abspieler({
      knopf: los, text: "▶ Reise abspielen", faktor: 26,
      hole: function () { return z0.p; },
      setze: function (p) { z0.p = p; zeigen(); },
      ende: function () { return 1000; }
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { stopp(); z0.p = 0; zeigen(); });

    var werte = werteLeiste(teil.bedienung, [
      ["t", "Unterwegs seit"], ["r", "Abstand vom Zentrum"], ["n", "Zusammenstöße"],
      ["weg", "Zickzack-Weg zusammen"], ["T", "Temperatur hier"], ["licht", "Licht ist hier"]
    ]);

    var fahrt = null;
    function stopp() { if (fahrt) { cancelAnimationFrame(fahrt); fahrt = null; } spieler.stopp(); }
    function fahre(pZiel) {
      stopp();
      if (wenigBewegung) { z0.p = pZiel; zeigen(); return; }
      var p0 = z0.p, t0 = null, dauer = 700 + Math.abs(pZiel - p0) * 1.4;
      function schritt(j) {
        if (t0 === null) t0 = j;
        var u = begrenze((j - t0) / dauer, 0, 1), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        z0.p = p0 + (pZiel - p0) * e;
        zeigen();
        fahrt = u < 1 ? requestAnimationFrame(schritt) : null;
      }
      fahrt = requestAnimationFrame(schritt);
    }
    function jetzt() { return wenigBewegung ? 0 : performance.now() / 1000; }

    function zeigen() {
      var z = zustand(z0.p);
      reg.setze(Math.round(z0.p));
      werte.t.textContent = reiseZeit(z);
      var r = z.x * R_SONNE;
      werte.r.textContent = z.phase === "C" ? laengeText(C * z.flug) + " über der Oberfläche"
        : laengeText(r) + (z.x > 0.005 ? " (" + zahl(z.x * 100, 0) + " % des Radius)" : "");
      werte.n.textContent = anzahlText(z.n);
      werte.weg.textContent = laengeText(z.weg);
      werte.T.textContent = z.phase === "C" ? "Weltraum" : tempText(z.T);
      werte.licht.textContent = lichtText(z.T, z.phase);
      var s = satz(z);
      if (teil.status.textContent !== s) teil.status.textContent = s;
      var st = z.x < 0.25 ? 0 : z.phase === "A" ? 1 : z.phase === "B" ? 2 : z.p < 999 ? 3 : 4;
      markiere(ziel, st);
      bild.canvas.setAttribute("aria-label", "Reise der Energie aus dem Sonnenkern: " + reiseZeit(z) + " unterwegs, " +
        werte.r.textContent + (z.phase === "C" ? ", " : " vom Zentrum, ") + werte.n.textContent + " Zusammenstöße.");
      malen(jetzt());
    }

    /* ---------- Lupe: Zickzack im echten Maßstab ---------- */
    var lupe = { pfad: [[0, 0]], seg: 0, u: 0, letzte: null, zufall: zufall(31), kx: 0, ky: 0 };
    function neuerSchritt() {
      var r = lupe.zufall, a = r() * 2 * Math.PI, len = begrenze(-Math.log(r() || 1e-6), 0.25, 3.2);
      var e = lupe.pfad[lupe.pfad.length - 1];
      lupe.pfad.push([e[0] + Math.cos(a) * len, e[1] + Math.sin(a) * len]);
      if (lupe.pfad.length > 40) { lupe.pfad.shift(); lupe.seg = Math.max(0, lupe.seg - 1); }
    }
    for (var q = 0; q < 14; q++) neuerSchritt();
    lupe.seg = 12;
    function lupeWeiter(t) {
      if (lupe.letzte === null) lupe.letzte = t;
      var dt = Math.min(t - lupe.letzte, 0.1); lupe.letzte = t;
      lupe.u += dt * 3.2;
      while (lupe.u >= 1) { lupe.u -= 1; lupe.seg += 1; if (lupe.seg >= lupe.pfad.length - 1) neuerSchritt(); }
    }
    function lupePos() {
      var a = lupe.pfad[lupe.seg], b = lupe.pfad[lupe.seg + 1] || a;
      return [a[0] + (b[0] - a[0]) * lupe.u, a[1] + (b[1] - a[1]) * lupe.u];
    }

    /* ---------- Zeichnen ---------- */
    function malen(t) {
      var c = bild.ctx, B = bild.b, H = bild.h, schmal = B < 560;
      var z = zustand(z0.p);
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), titel = farbe("hr-titel");
      c.save();
      c.clearRect(0, 0, B, H);
      rund(c, 0, 0, B, H, 12); c.fillStyle = rgba(himmel); c.fill();
      c.save(); rund(c, 0, 0, B, H, 12); c.clip();

      /* Aufteilung: links/oben die Sonne, rechts/unten die Lupe */
      var mB = schmal ? B : B * 0.6, mH = schmal ? Math.round(B * 0.95) : H;
      c.save(); c.beginPath(); c.rect(0, 0, mB, mH); c.clip();
      sonnenbild(c, z, mB, mH, schmal, t, text, schwach, titel, himmel);
      c.restore();
      if (!schmal) {
        c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
        c.beginPath(); c.moveTo(mB + 0.5, 16); c.lineTo(mB + 0.5, H - 16); c.stroke();
        lupenbild(c, z, mB, 0, B - mB, H, t, text, schwach, titel, himmel, false);
      } else {
        lupenbild(c, z, 0, mH, B, H - mH, t, text, schwach, titel, himmel, true);
      }
      c.restore(); c.restore();
    }

    function sonnenbild(c, z, W, H, schmal, t, text, schwach, titel, himmel) {
      var R = R_SONNE, cxP = W * 0.5, cyP = H * 0.52;
      var D = Math.max(z.x * R, L0 * 1.5);
      var breite, mitteX = 0;                              // Bildbreite in m, Weltmitte
      var voll = 2.55 * R * Math.max(1, W / H);
      if (z.phase === "C") {
        var u = glatt(0, 0.3, z.u);
        breite = Math.exp(Math.log(voll) + (Math.log(AE * 1.3) - Math.log(voll)) * u);
        mitteX = AE * 0.5 * u;
      } else {
        breite = Math.min(Math.max(3.6 * D * (W / Math.min(W, H)), 9 * L0), voll);
        if (breite > voll * 0.98) breite = voll;
      }
      var k = W / breite;                                  // Pixel pro Meter
      function px(x) { return cxP + (x - mitteX) * k; }
      function py(y) { return cyP + y * k; }
      var Rp = R * k, sx = px(0), sy = py(0);

      /* Himmel nur, wenn man außerhalb der Sonne etwas sieht */
      var draussen = Rp < Math.hypot(W, H);
      if (draussen) HIMMEL.forEach(function (s) {
        c.fillStyle = rgba(farbe("hr-spur"), s[3]);
        c.beginPath(); c.arc(s[0] * W, s[1] * H, s[2], 0, 2 * Math.PI); c.fill();
      });

      var glut = farbe("stern-glut"), gelb = farbe("hr-g"), orange = farbe("hr-k"), rot = farbe("hr-m");
      function innenfarbe(x) {
        return x < 0.25 ? mische(glut, gelb, glatt(0, 0.25, x)) :
          x < 0.6 ? mische(gelb, orange, glatt(0.25, 0.6, x)) :
          x < X_KONV ? mische(orange, rot, glatt(0.6, X_KONV, x)) : mische(rot, orange, glatt(X_KONV, 1, x) * 0.6);
      }

      if (Rp > 6 * Math.max(W, H)) {
        /* tief im Inneren: leuchtendes Plasma, mit Körnung im Bildmaßstab */
        c.fillStyle = rgba(mische(himmel, farbe("hr-k"), 0.3)); c.fillRect(0, 0, W, H);
        plasmaKoerner(c, W, H, k, t);
        var gP = c.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.75);
        gP.addColorStop(0, rgba(glut, 0.2)); gP.addColorStop(1, rgba(glut, 0));
        c.fillStyle = gP; c.fillRect(0, 0, W, H);
      } else {
        /* die aufgeschnittene Sonne */
        var korona = c.createRadialGradient(sx, sy, Rp * 0.95, sx, sy, Rp * 1.9 + 6);
        korona.addColorStop(0, rgba(gelb, 0.35)); korona.addColorStop(0.25, rgba(orange, 0.12)); korona.addColorStop(1, rgba(orange, 0));
        c.fillStyle = korona; c.beginPath(); c.arc(sx, sy, Rp * 1.9 + 6, 0, 2 * Math.PI); c.fill();
        var keil = 0.95, rr = Math.max(Rp, 2);
        /* Oberfläche mit Randverdunkelung */
        var gO = c.createRadialGradient(sx, sy, 0, sx, sy, rr);
        gO.addColorStop(0, rgba(mische(farbe("hr-f"), gelb, 0.35)));
        gO.addColorStop(0.75, rgba(mische(gelb, orange, 0.45)));
        gO.addColorStop(1, rgba(mische(orange, rot, 0.4)));
        c.fillStyle = gO;
        c.beginPath();
        if (rr > 20) { c.moveTo(sx, sy); c.arc(sx, sy, rr, keil, 2 * Math.PI - keil); c.closePath(); }
        else c.arc(sx, sy, rr, 0, 2 * Math.PI);
        c.fill();
        if (rr > 40) {
          c.save(); c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, rr, keil, 2 * Math.PI - keil); c.closePath(); c.clip();
          KOERNER.forEach(function (g) {
            var gx = sx + g[0] * rr, gy = sy + g[1] * rr, rand = Math.hypot(g[0], g[1]);
            c.fillStyle = rgba(farbe("hr-f"), 0.13 * g[2] * (1 - rand * 0.7));
            c.beginPath(); c.arc(gx, gy, rr * 0.035 * (1 - rand * 0.5), 0, 2 * Math.PI); c.fill();
          });
          c.restore();
          /* Innen-Schnitt */
          var gI = c.createRadialGradient(sx, sy, 0, sx, sy, rr);
          [0, 0.12, 0.25, 0.4, 0.6, X_KONV - 0.01, X_KONV + 0.01, 0.9, 1].forEach(function (x) { gI.addColorStop(x, rgba(innenfarbe(x))); });
          c.fillStyle = gI;
          c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, rr, -keil, keil); c.closePath(); c.fill();
          c.strokeStyle = rgba(mische(rot, [0, 0, 0, 1], 0.55), 0.7); c.lineWidth = 2;
          c.beginPath(); c.moveTo(sx + rr * Math.cos(keil), sy + rr * Math.sin(keil)); c.lineTo(sx, sy);
          c.lineTo(sx + rr * Math.cos(-keil), sy + rr * Math.sin(-keil)); c.stroke();
          /* Konvektionszellen, die sich drehen */
          konvektion(c, sx, sy, rr, keil, t, z);
          /* Grenzen und Schilder */
          c.save(); c.setLineDash([3, 4]); c.strokeStyle = rgba(farbe("hr-spur"), 0.45); c.lineWidth = 1;
          [0.25, X_KONV].forEach(function (x) { c.beginPath(); c.arc(sx, sy, rr * x, -keil, keil); c.stroke(); });
          c.restore();
          if (rr > 90) {
            var f2 = schmal ? "600 11px" : "600 12px";
            schrift(c, f2, rgba(text), "Kern", sx + rr * 0.11, sy + rr * 0.04 + 4, "center", himmel);
            schrift(c, f2, rgba(text), "Strahlungszone", sx + rr * 0.48 * Math.cos(-0.55), sy + rr * 0.48 * Math.sin(-0.55), "center", himmel);
            schrift(c, f2, rgba(text), schmal ? "Konvektion" : "Konvektionszone", sx + rr * 0.86 * Math.cos(0.62), sy + rr * 0.86 * Math.sin(0.62) + 4, "center", himmel);
          }
        } else if (z.phase !== "C") {
          c.fillStyle = rgba(innenfarbe(0)); c.beginPath(); c.arc(sx, sy, rr, 0, 2 * Math.PI); c.fill();
        }
      }

      /* Weg der Irrfahrt */
      if (z.phase !== "C" || z.u < 0.3) {
        var wp = wegPunkt(Math.min(z.p, P_B)), iMax = wp.length > 2 ? wp[2] : WEG.length - 1;
        c.lineJoin = "round"; c.lineCap = "round";
        [[5, 0.14], [1.4, 0.9]].forEach(function (stil) {
          c.strokeStyle = rgba(farbe("stern-elektron"), stil[1]); c.lineWidth = stil[0];
          c.beginPath(); c.moveTo(sx, sy);
          var gestartet = false;
          for (var i = 1; i <= iMax; i++) {
            var P = WEG[i];
            if (P[2] * k < 0.25) continue;                 // winzige Schritte am Anfang: im Startpunkt
            if (!gestartet) { c.lineTo(px(P[0]) - 0, py(P[1])); gestartet = true; }
            else c.lineTo(px(P[0]), py(P[1]));
          }
          c.lineTo(px(wp[0]), py(wp[1]));
          c.stroke();
        });
        c.fillStyle = rgba(farbe("hr-spur"), 0.9);
        c.beginPath(); c.arc(sx, sy, 2.2, 0, 2 * Math.PI); c.fill();
      }

      /* Photon bzw. Lichtstrahl */
      var ph;
      if (z.phase === "C") {
        var wE = Math.atan2(WEG[WEG.length - 1][1], WEG[WEG.length - 1][0]);
        /* der Strahl läuft nach rechts zur Erde */
        var ax = R * Math.cos(wE) * 0, ay = 0;
        var px0 = px(Math.max(R, ax)), lx = px(R + C * z.flug);
        c.strokeStyle = rgba(farbe("hr-g"), 0.8); c.lineWidth = 2;
        c.beginPath(); c.moveTo(px0, py(ay)); c.lineTo(lx, py(ay)); c.stroke();
        ph = [lx, py(ay)];
        /* Erde */
        var ex = px(AE), ey = py(0), er = Math.max(R_ERDE * k, 3);
        if (ex < W + 20) {
          var bl = farbe("hr-b");
          var gE = c.createRadialGradient(ex - er * 0.3, ey - er * 0.3, er * 0.1, ex, ey, er);
          gE.addColorStop(0, rgba(mische(bl, [255, 255, 255, 1], 0.4))); gE.addColorStop(1, rgba(mische(bl, [0, 0, 0, 1], 0.3)));
          c.fillStyle = gE; c.beginPath(); c.arc(ex, ey, er, 0, 2 * Math.PI); c.fill();
          schrift(c, "600 12px", rgba(text), "Erde", ex, ey + er + 16, "center", himmel);
        }
        if (Rp < 30) {
          if (Rp < 3) { c.fillStyle = rgba(gelb); c.beginPath(); c.arc(sx, sy, 3, 0, 2 * Math.PI); c.fill(); }
          schrift(c, "600 12px", rgba(text), "Sonne", sx, sy + Math.max(Rp, 3) + 16, "center", himmel);
        }
        if (z.u > 0.3 && z.u < 1) {
          var rest = AE - R - C * z.flug;
          schrift(c, "500 12px", rgba(schwach), "noch " + laengeText(Math.max(rest, 0)), (lx + ex) / 2, ey - 14, "center", himmel);
        }
      } else {
        var wp2 = wegPunkt(Math.min(z.p, P_B));
        ph = [px(wp2[0]), py(wp2[1])];
      }
      var gl = c.createRadialGradient(ph[0], ph[1], 0, ph[0], ph[1], 14);
      var pf = z.phase === "C" ? farbe("hr-f") : farbe("stern-elektron");
      gl.addColorStop(0, rgba([255, 255, 255, 1], 1)); gl.addColorStop(0.25, rgba(pf, 0.8)); gl.addColorStop(1, rgba(pf, 0));
      c.fillStyle = gl; c.beginPath(); c.arc(ph[0], ph[1], 14, 0, 2 * Math.PI); c.fill();

      /* Maßstab und Titel */
      massstab(c, k, 16, H - 18, W * 0.3, text, himmel);
      var kopf = z.phase === "A" ? "Ausschnitt " + laengeText(breite) + " breit" : z.phase === "B" ? "Die Sonne aufgeschnitten" : "Unterwegs zur Erde";
      schrift(c, schmal ? "700 14px" : "700 16px", rgba(titel), reiseZeit(z), 16, schmal ? 26 : 30, "left", himmel);
      schrift(c, schmal ? "500 12px" : "500 13px", rgba(text), kopf, 16, schmal ? 44 : 50, "left", himmel);
    }

    function plasmaKoerner(c, W, H, k, t) {
      /* große, weiche Glutflecken, die langsam wabern */
      var rz = zufall(555);
      for (var b = 0; b < 16; b++) {
        var bx = rz() * W, by = rz() * H, br = (0.12 + rz() * 0.22) * Math.max(W, H), ph = rz() * 6.3;
        bx += Math.sin(t * 0.21 + ph) * W * 0.04; by += Math.cos(t * 0.17 + ph) * H * 0.04;
        var gb = c.createRadialGradient(bx, by, 0, bx, by, br);
        var fb = b % 3 ? farbe("hr-g") : farbe("stern-glut");
        gb.addColorStop(0, rgba(fb, 0.16)); gb.addColorStop(1, rgba(fb, 0));
        c.fillStyle = gb; c.fillRect(bx - br, by - br, 2 * br, 2 * br);
      }
      /* Körnung, die beim Zoomen nicht springt: pro Zehnerstufe ein Muster,
         zwei Stufen überblendet */
      var lgB = lg(W / k), stufe = Math.floor(lgB), rest = lgB - stufe;
      [[stufe, 1 - rest], [stufe + 1, rest]].forEach(function (st) {
        var r = zufall(1000 + st[0] * 7 + 3), zelle = Math.pow(10, st[0]) / 9 * k;   // Pixel je Zelle
        var n = 90;
        for (var j = 0; j < n; j++) {
          var x = r() * W, y = r() * H, gr = 0.6 + r() * 1.4;
          c.fillStyle = rgba(farbe(j % 3 ? "stern-elektron" : "stern-glut"), 0.18 * st[1]);
          c.beginPath(); c.arc(x, y, gr * Math.min(Math.max(zelle / 30, 0.6), 1.6), 0, 2 * Math.PI); c.fill();
        }
      });
    }

    function konvektion(c, sx, sy, rr, keil, t, z) {
      var r0 = rr * X_KONV, r1 = rr, mitte = (r0 + r1) / 2, halb = (r1 - r0) / 2 * 0.72;
      var anz = 5;
      c.save();
      c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, rr * 0.999, -keil, keil); c.closePath(); c.clip();
      for (var j = 0; j < anz; j++) {
        var w = -keil + (j + 0.5) * 2 * keil / anz, dreh = j % 2 ? 1 : -1;
        var bw = halb * 1.1 / mitte;
        /* Bahn einer Gasblase in der Zelle */
        c.strokeStyle = rgba(farbe("hr-f"), 0.22); c.lineWidth = 1.2;
        c.beginPath();
        for (var i = 0; i <= 40; i++) {
          var a = 2 * Math.PI * i / 40, r = mitte + halb * Math.cos(a), ww = w + bw * Math.sin(a);
          var x = sx + r * Math.cos(ww), y = sy + r * Math.sin(ww);
          if (i) c.lineTo(x, y); else c.moveTo(x, y);
        }
        c.stroke();
        for (var b = 0; b < 3; b++) {
          var ph = dreh * t * 0.5 + b * 2.1 + j;
          var rB = mitte + halb * Math.cos(ph), wB = w + bw * Math.sin(ph);
          var heiss = (Math.cos(ph) * dreh + 1) / 2;
          c.fillStyle = rgba(mische(farbe("hr-m"), farbe("hr-f"), 0.35 + 0.5 * heiss), 0.85);
          c.beginPath(); c.arc(sx + rB * Math.cos(wB), sy + rB * Math.sin(wB), Math.max(rr * 0.018, 1.5), 0, 2 * Math.PI); c.fill();
        }
      }
      c.restore();
      void z;
    }

    function massstab(c, k, x, y, maxPx, text, himmel) {
      var m = maxPx / k, e = Math.floor(lg(m)), stufen = [5, 2, 1], L = 0;
      for (var j = 0; j < stufen.length; j++) { L = stufen[j] * Math.pow(10, e); if (L * k <= maxPx) break; }
      var b = L * k;
      c.strokeStyle = rgba(text, 0.9); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x, y - 5); c.lineTo(x, y); c.lineTo(x + b, y); c.lineTo(x + b, y - 5); c.stroke();
      schrift(c, "600 11px", rgba(text), laengeText(L), x + b + 8, y, "left", himmel);
    }

    function lupenbild(c, z, x0, y0, W, H, t, text, schwach, titel, himmel, schmal) {
      var rl = schmal ? Math.min(W * 0.3, H * 0.3) : Math.min(W * 0.4, H * 0.33);
      var lx = x0 + W / 2, ly = schmal ? y0 + 22 + rl : y0 + H * 0.42;
      if (!wenigBewegung && z.phase === "A") lupeWeiter(t);
      c.save();
      c.beginPath(); c.arc(lx, ly, rl, 0, 2 * Math.PI); c.clip();
      var hint = z.phase === "C" ? farbe("hr-himmel") : mische(farbe("hr-himmel"), farbe("hr-k"), z.phase === "B" ? 0.28 : 0.18);
      c.fillStyle = rgba(hint); c.fillRect(lx - rl, ly - rl, 2 * rl, 2 * rl);
      var zeile1, zeile2, zeile3;
      if (z.phase === "A") {
        var einheit = rl / 4.2;                            // Pixel pro Weglänge l
        var pos = lupePos();
        lupe.kx += (pos[0] - lupe.kx) * 0.08; lupe.ky += (pos[1] - lupe.ky) * 0.08;
        var ox = lx - lupe.kx * einheit, oy = ly - lupe.ky * einheit;
        /* Teilchen: Elektronen und Kerne auf festen Plätzen (gekachelt) */
        var i0 = Math.floor((lupe.kx - 5)), i1 = Math.ceil(lupe.kx + 5), j0 = Math.floor(lupe.ky - 5), j1 = Math.ceil(lupe.ky + 5);
        for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
          var r = zufall(((i * 73856093) ^ (j * 19349663)) >>> 0);
          for (var q = 0; q < 2; q++) {
            var wx = i + r(), wy = j + r(), kern = r() < 0.4;
            var zit = wenigBewegung ? 0 : 0.05 * Math.sin(t * 7 + i * 3 + j * 5 + q);
            c.fillStyle = rgba(farbe(kern ? "hr-k" : "stern-elektron"), kern ? 0.75 : 0.55);
            c.beginPath(); c.arc(ox + (wx + zit) * einheit, oy + (wy - zit) * einheit, kern ? 3.2 : 1.7, 0, 2 * Math.PI); c.fill();
          }
        }
        /* Weg mit Stößen */
        c.lineJoin = "round"; c.lineCap = "round";
        var n = lupe.seg;
        for (var s = Math.max(0, n - 12); s <= n; s++) {
          var a = lupe.pfad[s], b = s === n ? pos : lupe.pfad[s + 1];
          var alt = (n - s) / 12;
          c.strokeStyle = rgba(farbe("stern-elektron"), 0.95 * (1 - alt));
          c.lineWidth = 1.8;
          c.beginPath(); c.moveTo(ox + a[0] * einheit, oy + a[1] * einheit); c.lineTo(ox + b[0] * einheit, oy + b[1] * einheit); c.stroke();
          if (s > 0) {
            var blitz = s === n ? Math.max(0, 1 - lupe.u * 3) : 0;
            c.fillStyle = rgba(farbe("hr-f"), 0.35 * (1 - alt) + blitz * 0.6);
            c.beginPath(); c.arc(ox + a[0] * einheit, oy + a[1] * einheit, 2.6 + blitz * 5, 0, 2 * Math.PI); c.fill();
          }
        }
        var gl = c.createRadialGradient(lx + (pos[0] - lupe.kx) * einheit, ly + (pos[1] - lupe.ky) * einheit, 0,
          lx + (pos[0] - lupe.kx) * einheit, ly + (pos[1] - lupe.ky) * einheit, 12);
        gl.addColorStop(0, "rgba(255,255,255,1)"); gl.addColorStop(0.3, rgba(farbe("stern-elektron"), 0.8)); gl.addColorStop(1, rgba(farbe("stern-elektron"), 0));
        c.fillStyle = gl; c.beginPath(); c.arc(lx + (pos[0] - lupe.kx) * einheit, ly + (pos[1] - lupe.ky) * einheit, 12, 0, 2 * Math.PI); c.fill();
        zeile1 = "Lupe: " + laengeText(z.l * 8.4) + " breit";
        zeile2 = "ein Schritt: im Mittel " + laengeText(z.l) + ", " + zeitText(z.l / C);
        zeile3 = "orange: Atomkerne, blau: Elektronen";
      } else if (z.phase === "B") {
        /* aufsteigende heiße Blasen, absinkendes kühles Gas */
        for (var sp = -2; sp <= 2; sp++) {
          var heiss = sp % 2 === 0, xs = lx + sp * rl * 0.42;
          var g2 = c.createLinearGradient(xs - rl * 0.25, 0, xs + rl * 0.25, 0);
          var fb = heiss ? mische(farbe("hr-g"), farbe("hr-k"), 0.3) : mische(farbe("hr-m"), farbe("hr-himmel"), 0.5);
          g2.addColorStop(0, rgba(fb, 0)); g2.addColorStop(0.5, rgba(fb, heiss ? 0.55 : 0.4)); g2.addColorStop(1, rgba(fb, 0));
          c.fillStyle = g2; c.fillRect(xs - rl * 0.25, ly - rl, rl * 0.5, 2 * rl);
          for (var bq = 0; bq < 5; bq++) {
            var ph = ((t * (heiss ? 0.22 : 0.14) + bq / 5) % 1);
            var yy = heiss ? ly + rl - ph * 2 * rl : ly - rl + ph * 2 * rl;
            c.fillStyle = rgba(heiss ? farbe("hr-f") : farbe("hr-k"), heiss ? 0.8 : 0.5);
            c.beginPath(); c.arc(xs + Math.sin(ph * 6 + bq) * rl * 0.05, yy, heiss ? 4 : 3, 0, 2 * Math.PI); c.fill();
          }
        }
        zeile1 = "Lupe: rund 2000 km breit";
        zeile2 = "hell: heißes Gas steigt auf, dunkel: kühles sinkt";
        zeile3 = "die Energie reist jetzt im Gas mit";
      } else {
        for (var sl = 0; sl < 3; sl++) {
          var ph2 = wenigBewegung ? 0.5 : (t * 0.9 + sl / 3) % 1;
          var yy2 = ly + (sl - 1) * rl * 0.4, xx = lx - rl + ph2 * 2 * rl;
          var gS = c.createLinearGradient(xx - rl * 0.8, 0, xx, 0);
          gS.addColorStop(0, rgba(farbe("hr-g"), 0)); gS.addColorStop(1, rgba(farbe("hr-g"), 0.9));
          c.strokeStyle = gS; c.lineWidth = 2.2;
          c.beginPath(); c.moveTo(xx - rl * 0.8, yy2); c.lineTo(xx, yy2); c.stroke();
          c.fillStyle = "rgba(255,255,255,0.95)"; c.beginPath(); c.arc(xx, yy2, 2.6, 0, 2 * Math.PI); c.fill();
        }
        zeile1 = "Lupe: freier Flug";
        zeile2 = "keine Stöße mehr, nur noch geradeaus";
        zeile3 = "300 000 km in jeder Sekunde";
      }
      c.restore();
      /* Rand der Lupe */
      c.strokeStyle = rgba(farbe("hr-spur"), 0.55); c.lineWidth = 2;
      c.beginPath(); c.arc(lx, ly, rl, 0, 2 * Math.PI); c.stroke();
      var ty = ly + rl + 22;
      schrift(c, "700 13px", rgba(titel), zeile1, lx, ty, "center", himmel);
      schrift(c, "500 12px", rgba(text), zeile2, lx, ty + 18, "center", himmel);
      schrift(c, "500 11px", rgba(schwach), zeile3, lx, ty + 34, "center", himmel);
      if (!schmal) schrift(c, "600 12px", rgba(schwach), "DIE LUPE", lx, y0 + 30, "center", himmel);
    }

    /* Bewegung der Lupe und der Konvektion: nur, solange man die Grafik sieht */
    var sichtbar = false, laeuft = false;
    function schleife() {
      if (!sichtbar || wenigBewegung) { laeuft = false; return; }
      malen(jetzt());
      requestAnimationFrame(schleife);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        sichtbar = e[0].isIntersecting;
        if (sichtbar && !laeuft && !wenigBewegung) { laeuft = true; requestAnimationFrame(schleife); }
      }).observe(bild.canvas);
    }

    zeigen();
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
      c.lineJoin = "round";
      c.lineWidth = 3.5;
      c.strokeStyle = rgba(rand, 0.9);
      c.strokeText(inhalt, x, y);
    }
    c.fillStyle = farbeText;
    c.fillText(inhalt, x, y);
  }

  I.modell("photonenreise", photonenreise);
})(window.Interaktiv);
