/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/festkoerper/phononen.html
   =========================================================================
   Modelle: zweiatomkette.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/phononen.js"></script>
   Bausteine (zeichenflaeche, regler, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      abspieler = I.abspieler, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, werteLeiste = I.werteLeiste, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: ZWEIATOMKETTE  (festkoerper/phononen)
     Lineare Kette mit zwei Atomen je Zelle (Gitterkonstante a), nur
     Nachbarfedern f. Einheiten: f = 1, leichte Masse m₂ = 1, a = 1, also
     ω in √(f/m₂) und k in π/a. Schwere Masse m₁ = M · m₂.
       ω² = f(1/m₁ + 1/m₂) ∓ f √((1/m₁ + 1/m₂)² − 4 sin²(ka/2)/(m₁m₂))
     Auslenkungen: Eigenvektor der massengewichteten Matrix
       D = [[2f/m₁, −f(1 + e^{−ika})/√(m₁m₂)], [konj., 2f/m₂]],
     u_s = Re(u₀ e^{i(ska − ωt)}) für das schwere Atom bei x = s·a,
     v_s = Re(v₀ e^{i(ska − ωt)}) für das leichte bei x = (s + ½)a.
     Gezeichnet werden die Auslenkungen quer zur Kette (gleiche Gleichungen
     wie längs, nur mit anderer Federkonstante), damit man sie sieht.
     ======================================================================= */
  function zweiatomkette(fig) {
    var MASSEN = [1, 2, 4];
    var NAMEN = ["gleich", "1 : 2", "1 : 4"];
    var ZELLEN = 12;
    var z = { fall: 1, zweig: 0, k: 0.4, t: 0 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Oben eine Kette aus abwechselnd schweren blauen und leichten roten Atomen, deren Auslenkung eine Welle bildet; unten die Dispersionskurven ω(k) des akustischen und des optischen Zweigs mit einem Punkt beim gewählten k",
      function (b) { return Math.round(begrenze(b * 0.62, 300, 380)); }, zeichne);

    var knM = auswahl(teil.bedienung, "Massen leicht : schwer", "Verhältnis der beiden Atommassen",
      NAMEN, function (i) { z.fall = i; zeichne(); });
    var knZ = auswahl(teil.bedienung, "Zweig", "akustischer oder optischer Zweig",
      ["akustisch", "optisch"], function (i) { z.zweig = i; zeichne(); });
    var rk = regler(teil.regler, {
      name: "Wellenzahl k", min: 0, max: 1, schritt: 0.01, wert: z.k,
      anzeige: function (v) { return zahl(v, 2) + " π/a"; }
    }, function (v) { z.k = v; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["w", "Frequenz ω in √(f/m₂), m₂ leicht"], ["vg", "Gruppengeschw. in a√(f/m₂)"], ["amp", "Amplitude schwer : leicht"]
    ]);
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    var ab = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 1,
      hole: function () { return z.t; },
      setze: function (t) { z.t = t; zeichne(); },
      ende: function () { return 40; }
    });
    void ab; void rk;

    function omega(k, M, zweig) {             // k in π/a
      var m1 = M, m2 = 1, sum = 1 / m1 + 1 / m2;
      var sn = Math.sin(k * Math.PI / 2);
      var w = Math.sqrt(Math.max(0, sum * sum - 4 * sn * sn / (m1 * m2)));
      return Math.sqrt(Math.max(0, sum + (zweig ? w : -w)));
    }

    function eigen(k, M, zweig) {             // liefert {ur, ui, vr, vi}, max. Betrag 1
      var m1 = M, m2 = 1, ka = k * Math.PI;
      var l = omega(k, M, zweig); l = l * l;
      var d11 = 2 / m1, d22 = 2 / m2, r = Math.sqrt(m1 * m2);
      var d12r = -(1 + Math.cos(ka)) / r, d12i = Math.sin(ka) / r;   // −(1 + e^{−ika})/√(m₁m₂)
      // Kandidat A: (d12, l − d11); Kandidat B: (l − d22, d21) mit d21 = konj(d12)
      var a1r = d12r, a1i = d12i, a2r = l - d11, a2i = 0;
      var b1r = l - d22, b1i = 0, b2r = d12r, b2i = -d12i;
      var na = a1r * a1r + a1i * a1i + a2r * a2r, nb = b1r * b1r + b2r * b2r + b2i * b2i;
      var e1r, e1i, e2r, e2i;
      if (na >= nb) { e1r = a1r; e1i = a1i; e2r = a2r; e2i = a2i; }
      else { e1r = b1r; e1i = b1i; e2r = b2r; e2i = b2i; }
      if (na < 1e-12 && nb < 1e-12) { e1r = 1; e1i = 0; e2r = 1; e2i = 0; }   // k = 0, akustisch
      var ur = e1r / Math.sqrt(m1), ui = e1i / Math.sqrt(m1);
      var vr = e2r / Math.sqrt(m2), vi = e2i / Math.sqrt(m2);
      var nu = Math.hypot(ur, ui), nv = Math.hypot(vr, vi), n = Math.max(nu, nv) || 1;
      // Phase so drehen, dass u reell und positiv ist (falls u ≠ 0)
      var ph = nu > 1e-9 ? Math.atan2(ui, ur) : Math.atan2(vi, vr);
      var c = Math.cos(-ph), sn = Math.sin(-ph);
      return { ur: (ur * c - ui * sn) / n, ui: (ur * sn + ui * c) / n,
               vr: (vr * c - vi * sn) / n, vi: (vr * sn + vi * c) / n, au: nu / n, av: nv / n };
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var M = MASSEN[z.fall], k = z.k, zw = z.zweig;
      markiere(knM, z.fall); markiere(knZ, z.zweig);
      f.leeren();
      var g = s("g", null, f.svg);

      /* ---------- Kette oben ---------- */
      var hKette = 110, yK = 58;
      var li = 22, re = B - 22, zelle = (re - li) / ZELLEN;
      var amp = Math.min(30, zelle * 0.9);
      var w = omega(k, M, zw), e = eigen(k, M, zw);
      var phase = 2 * Math.PI * 0.55 * w * z.t;             // schnellster Zweig ≈ 1 Umlauf je Sekunde
      var pos = [];
      for (var sIdx = 0; sIdx <= ZELLEN; sIdx++) {
        var arg = sIdx * k * Math.PI - phase, ca = Math.cos(arg), sa = Math.sin(arg);
        var u = e.ur * ca - e.ui * sa, v = e.vr * ca - e.vi * sa;
        pos.push({ x: li + sIdx * zelle, y: yK - amp * u, schwer: true });
        if (sIdx < ZELLEN) pos.push({ x: li + (sIdx + 0.5) * zelle, y: yK - amp * v, schwer: false });
      }
      s("line", { "class": "hilfslinie", x1: li - 10, y1: yK, x2: re + 10, y2: yK }, g);
      s("polyline", { "class": "kurve schwach", points: linienzug(pos.map(function (p) { return [p.x, p.y]; })) }, g);
      var rS = 4 + 2 * Math.sqrt(M), rL = 5;
      pos.forEach(function (p) {
        s("circle", { "class": p.schwer ? "ball blau" : "ball", cx: p.x, cy: p.y, r: p.schwer ? rS : rL }, g);
      });

      /* ---------- Dispersion unten ---------- */
      var ob = hKette + 22, un = H - 30, dl = 48, dr = B - 18;
      var WMAX = 2.1;
      var X = function (kk) { return dl + kk * (dr - dl); };
      var Y = function (ww) { return un - ww / WMAX * (un - ob); };
      // Lücke
      var wa = omega(1, M, 0), wo = omega(1, M, 1);
      if (wo - wa > 0.01) {
        s("rect", { "class": "flaeche kupfer", x: dl, y: Y(wo), width: dr - dl, height: Y(wa) - Y(wo) }, g);
        txt(g, X(0.5), (Y(wo) + Y(wa)) / 2 + 4, "Lücke", "klein kupfer halo", "middle");
      }
      s("line", { "class": "achse", x1: dl, y1: un, x2: dr, y2: un }, g);
      s("line", { "class": "achse", x1: dl, y1: un, x2: dl, y2: ob - 6 }, g);
      s("line", { "class": "hilfslinie", x1: dr, y1: un, x2: dr, y2: ob }, g);
      txt(g, dl, un + 15, "0", "klein", "middle");
      txt(g, dr, un + 15, "π/a", "klein", "middle");
      txt(g, (dl + dr) / 2, un + 15, "k", "klein", "middle");
      [0, 1, 2].forEach(function (ww) {
        s("line", { "class": "achse", x1: dl - 4, y1: Y(ww), x2: dl, y2: Y(ww) }, g);
        txt(g, dl - 7, Y(ww) + 4, String(ww), "klein", "end");
      });
      txt(g, dl + 6, ob + 4, "ω", "klein", "start");
      [0, 1].forEach(function (zz) {
        var pkt = [];
        for (var i = 0; i <= 80; i++) pkt.push([X(i / 80), Y(omega(i / 80, M, zz))]);
        s("polyline", { "class": "kurve " + (zz === zw ? "blau" : "schwach"), points: linienzug(pkt) }, g);
      });
      txt(g, X(0.98), Y(omega(1, M, 0)) + 16, "akustisch", "klein halo", "end");
      txt(g, X(0.02), Y(omega(0, M, 1)) - 7, "optisch", "klein halo", "start");
      s("circle", { "class": "punkt kupfer", cx: X(k), cy: Y(w), r: 5 }, g);

      /* ---------- Kennzahlen und Text ---------- */
      var dk = 0.005, k1 = Math.max(0, k - dk), k2 = Math.min(1, k + dk);
      var vg = (omega(k2, M, zw) - omega(k1, M, zw)) / ((k2 - k1) * Math.PI);
      werte.w.textContent = zahl(w, 2);
      werte.vg.textContent = zahl(Math.abs(vg) < 0.005 ? 0 : vg, 2);
      var gleich = (e.ur * e.vr + e.ui * e.vi) >= 0;
      werte.amp.textContent = (e.av < 1e-3 ? "nur schwer" : e.au < 1e-3 ? "nur leicht" :
        zahl(e.au / e.av, 2) + " : 1");

      var satz;
      if (M === 1) {
        satz = "Gleiche Massen: Die Kette ist in Wahrheit einatomig mit dem Atomabstand a/2. Der optische Zweig ist nur der zurückgefaltete akustische, deshalb gibt es keine Lücke.";
      } else if (zw === 0 && k < 0.05) {
        satz = "Akustischer Zweig bei kleinem k: Beide Atome schwingen gleichsinnig mit gleicher Amplitude, die Welle ist lang und schwingt langsam. Das ist Schall, ω wächst linear mit k.";
      } else if (zw === 1 && k < 0.05) {
        satz = "Optischer Zweig bei kleinem k: Die beiden Atome jeder Zelle schwingen gegeneinander, der Schwerpunkt ruht. Sind sie entgegengesetzt geladen, entsteht ein schwingender Dipol, an den Infrarotlicht ankoppelt.";
      } else if (k > 0.995) {
        satz = zw === 0 ? "Zonenrand, akustischer Zweig: Nur die schweren Atome bewegen sich, benachbarte gegenphasig; die leichten ruhen. Es ist eine stehende Welle, die Gruppengeschwindigkeit ist null."
                        : "Zonenrand, optischer Zweig: Nur die leichten Atome bewegen sich, die schweren ruhen. Zwischen den beiden Frequenzen liegt die Lücke: Dort gibt es keine Schwingung der Kette.";
      } else {
        satz = (zw === 0 ? "Akustischer Zweig: " : "Optischer Zweig: ") + "Nachbaratome in einer Zelle schwingen " +
          (gleich ? "überwiegend gleichsinnig" : "überwiegend gegeneinander") + ". Die Welle läuft mit k = " + zahl(k, 2) +
          " π/a, ihre Wellenlänge ist " + zahl(2 / k, 1) + " a.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("zweiatomkette", zweiatomkette);
})(window.Interaktiv);
