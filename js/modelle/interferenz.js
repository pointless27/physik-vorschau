/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/optik/interferenz.html
   =========================================================================
   Modelle: airy, seifenhaut.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/interferenz.js"></script>
   Bausteine (zeichenflaeche, auswahl …) kommen aus js/interaktiv.js über
   das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: AIRY  (optik/interferenz)
     Fabry-Pérot ohne Absorption, Reflexionsgrad R je Spiegelfläche.
       Finesse-Koeffizient  F = 4R/(1 − R)²
       Airy                 I_t/I_e = 1/(1 + F sin²(δ/2)),  I_r/I_e = 1 − I_t/I_e
       Finesse (exakt)      𝓕 = π / (2 arcsin((1 − R)/(2√R)))
     Aufgetragen über die Umlaufphase δ von −π bis 5π (drei Maxima).
     ======================================================================= */
  function airy(fig) {
    var STUFEN = [
      { name: "4 % (Glas)", R: 0.04 },
      { name: "30 %", R: 0.30 },
      { name: "70 %", R: 0.70 },
      { name: "90 %", R: 0.90 },
      { name: "99 %", R: 0.99 }
    ];
    var z = { stufe: 2 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Durchgelassene und reflektierte Intensität eines Fabry-Pérot-Etalons über der Umlaufphase",
      function (b) { return Math.round(begrenze(b * 0.5, 220, 300)); }, zeichne);

    var knoepfe = auswahl(teil.bedienung, "Reflexionsgrad R", "Reflexionsgrad der beiden Flächen",
      STUFEN.map(function (st) { return st.name; }), function (i) { z.stufe = i; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["fin", "Finesse"], ["min", "Durchlass im Minimum"], ["breite", "Breite der Maxima"]
    ]);

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var R = STUFEN[z.stufe].R;
      var F = 4 * R / ((1 - R) * (1 - R));
      /* Für (1 − R)/(2√R) ≥ 1 sinkt der Durchlass nie auf die Hälfte: keine Halbwertsbreite */
      var arg = (1 - R) / (2 * Math.sqrt(R));
      var fin = arg < 1 ? Math.PI / (2 * Math.asin(arg)) : null;
      var tmin = 1 / (1 + F);

      markiere(knoepfe, z.stufe);
      f.leeren();
      var g = s("g", null, f.svg);
      var li = 34, re = B - 12, ob = 14, un = H - 30;
      var d0 = -Math.PI, d1 = 5 * Math.PI;
      function X(d) { return li + (d - d0) / (d1 - d0) * (re - li); }
      function Y(v) { return un - v * (un - ob); }

      /* Achsen und Teilung */
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: ob, x2: li, y2: un }, g);
      [0, 0.5, 1].forEach(function (v) {
        s("line", { "class": "hilfslinie", x1: li, y1: Y(v), x2: re, y2: Y(v) }, g);
        txt(g, li - 5, Y(v) + 4, zahl(v, v === 0.5 ? 1 : 0), "klein", "end");
      });
      ["0", "2π", "4π"].forEach(function (nm, i) {
        var x = X(2 * Math.PI * i);
        s("line", { "class": "achse", x1: x, y1: un, x2: x, y2: un + 4 }, g);
        txt(g, x, un + 17, "δ = " + nm, "klein", "middle");
      });

      /* Kurven */
      /* n durch 6 teilbar: Dann liegt bei δ = 0, 2π und 4π je ein Punkt genau auf der Spitze */
      var n = 6 * Math.ceil(Math.max(400, (re - li) * 2) / 6);
      var pt = [], pr = [];
      for (var i = 0; i <= n; i++) {
        var d = d0 + (d1 - d0) * i / n;
        var sn = Math.sin(d / 2);
        var It = 1 / (1 + F * sn * sn);
        pt.push(X(d).toFixed(1) + "," + Y(It).toFixed(1));
        pr.push(X(d).toFixed(1) + "," + Y(1 - It).toFixed(1));
      }
      s("polyline", { "class": "kurve kupfer", points: pr.join(" "), fill: "none" }, g);
      s("polyline", { "class": "kurve blau", points: pt.join(" "), fill: "none" }, g);
      /* bei schwacher Spiegelung bleibt die rote Kurve unten: Wort dort statt oben */
      txt(g, X(Math.PI), tmin > 0.5 ? Y(1 - tmin) - 8 : Y(1) + 14, "reflektiert", "klein kupfer halo", "middle");
      if (tmin > 0.5) txt(g, X(Math.PI), Y(tmin) + 18, "durchgelassen", "klein blau halo", "middle");
      else txt(g, X(2 * Math.PI) + 8, Y(1) + 14, "durchgelassen", "klein blau halo", "start");

      var p = 100 * tmin;
      werte.min.textContent = zahl(p, p < 0.01 ? 3 : p < 1 ? 2 : 0) + " %";
      if (fin === null) {
        werte.fin.textContent = "–";
        werte.breite.textContent = "nie unter 50 %";
      } else {
        var breite = 100 / fin;   /* Halbwertsbreite in Prozent des Abstands 2π */
        werte.fin.textContent = zahl(fin, fin < 10 ? 1 : 0);
        werte.breite.textContent = zahl(breite, breite < 10 ? 1 : 0) + " % des Abstands";
      }

      var satz = "R = " + zahl(100 * R, 0) + " %. ";
      if (R < 0.1) {
        satz += "Bei so schwacher Spiegelung interferieren praktisch nur zwei Teilstrahlen: Die Kurve ist eine flache Kosinuswelle, der Durchlass schwankt nur zwischen " +
          zahl(100 * tmin, 0) + " und 100 %.";
      } else if (R < 0.8) {
        satz += "Die Maxima werden schmaler; zwischen ihnen lässt das Etalon nur noch " + zahl(100 * tmin, 0) + " % durch.";
      } else {
        satz += "Nur in schmalen Spitzen (Finesse " + zahl(fin, 0) + ") geht alles Licht hindurch, dazwischen wird fast alles reflektiert. So arbeitet ein Etalon als Frequenzfilter.";
      }
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("airy", airy);

  /* =======================================================================
     MODELL: SEIFENHAUT  (optik/interferenz, Verstehen)
     Seifenhaut (n = 1,33) in Luft, weißes Licht im Spiegelwinkel.
       Phase δ = 4π n d cos ϑ₂/λ,  sin ϑ₂ = sin ϑ/n;  der Sprung um λ/2 an der
       Vorderseite steckt in   R(λ) ∝ sin²(δ/2)   (zwei Strahlen, dünn).
     Probe: senkrecht, d = 100 nm → stärkste Reflexion bei 4 n d = 532 nm
     (grün); d → 0: schwarz.
     Farbe: Spektrum 380–730 nm mit gleich starkem Licht, Augenkurven als
     Gauß-Näherung (Wyman, Sloan, Shirley 2013), dann sRGB. Für die Anzeige
     aufgehellt (echte Haut spiegelt nur bis etwa 8 %).
     Im Ring wird die Haut nach unten dicker: d(y) = d · (1 + 0,7 y).
     ======================================================================= */
  function seifenhaut(fig) {
    var N = 1.33, z = { d: 400, w: 0 };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Mach die Seifenhaut in der Mitte so dünn, dass sie im Spiegellicht verschwindet.");
    var bild = I.leinwand(teil.buehne, null, "Eine bunte Seifenhaut in einem Ring, daneben die Lichtwellen von Vorderseite und Rückseite",
      function (b) { return b < 560 ? 450 : 290; }, zeichne);
    var dicke = I.regler(teil.regler, { name: "Dicke in der Mitte", min: 5, max: 1000, schritt: 5, wert: z.d,
      anzeige: function (v) { return zahl(v, 0) + " nm"; } }, function (v) { lauf.stopp(); z.d = v; neu(); });
    I.regler(teil.regler, { name: "Blickwinkel", min: 0, max: 75, schritt: 5, wert: 0,
      anzeige: function (v) { return v === 0 ? "senkrecht" : v + "° schräg"; } }, function (v) { z.w = v; neu(); });
    var los = I.knopf(teil.knoepfe, "▶ Abtropfen lassen", "haupt", function () {
      if (lauf.laeuft) { lauf.stopp(); return; }
      if (z.d < 20) z.d = 1000;
      if (I.wenigBewegung) { z.d = 10; dicke.setze(10); neu(); return; }
      lauf.start();
    });
    var lauf = I.schleife(fig, function (dt) {
      z.d = Math.max(5, z.d * Math.exp(-dt * 0.35) - dt * 6);
      dicke.setze(Math.round(z.d / 5) * 5); neu();
      return z.d > 5;
    }, function (an) { los.textContent = an ? "❚❚ Anhalten" : "▶ Abtropfen lassen"; });
    var werte = werteLeiste(teil.bedienung, [["d", "Verglichen mit einem Haar"], ["lam", "Am stärksten gespiegelt"]]);

    /* ----- Farbe ----- */
    function glocke(l, m, a, b) { var t = (l - m) / (l < m ? a : b); return Math.exp(-t * t / 2); }
    var KURVE = [], summe = [0, 0, 0];
    for (var l = 380; l <= 730; l += 10) {
      var k = [l, 1.056 * glocke(l, 599.8, 37.9, 31) + 0.362 * glocke(l, 442, 16, 26.7) - 0.065 * glocke(l, 501.1, 20.4, 26.2),
        0.821 * glocke(l, 568.8, 46.9, 40.5) + 0.286 * glocke(l, 530.9, 16.3, 31.1),
        1.217 * glocke(l, 437, 11.8, 36) + 0.681 * glocke(l, 459, 26, 13.8)];
      KURVE.push(k); for (var q = 0; q < 3; q++) summe[q] += k[q + 1];
    }
    var WEISS = [0.9505, 1, 1.089];
    function rgb(teilAus) {
      var X = [0, 0, 0];
      KURVE.forEach(function (k) { var r = teilAus(k[0]); for (var q = 0; q < 3; q++) X[q] += r * k[q + 1]; });
      for (var q = 0; q < 3; q++) X[q] *= WEISS[q] / summe[q];
      return [3.2406 * X[0] - 1.5372 * X[1] - 0.4986 * X[2], -0.9689 * X[0] + 1.8758 * X[1] + 0.0415 * X[2], 0.0557 * X[0] - 0.204 * X[1] + 1.057 * X[2]]
        .map(function (v) { v = begrenze(v, 0, 1); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); });
    }
    function gang() { return 2 * N * Math.sqrt(1 - Math.pow(Math.sin(z.w * Math.PI / 180) / N, 2)); }   // Umweg je nm Dicke
    function staerke(d, l) { return Math.pow(Math.sin(Math.PI * gang() * d / l), 2); }
    function hautfarbe(d) { return rgb(function (l) { return staerke(d, l); }); }
    function css(f) { return "rgb(" + f.map(Math.round).join(",") + ")"; }
    function spektral(l) {
      var f = rgb(function (x) { return Math.abs(x - l) < 6 ? 6 : 0; }), m = Math.max(f[0], f[1], f[2], 1);
      return css(f.map(function (v) { return v * 235 / m; }));
    }
    function staerkste() {
      var best = null, u = gang() * z.d;
      for (var m = 0; m < 6; m++) { var l = u / (m + 0.5); if (l >= 400 && l <= 700 && (!best || Math.abs(l - 550) < Math.abs(best - 550))) best = l; }
      return best;
    }

    function neu() {
      zeichne();
      if (z.d <= 20) aufgabe.geschafft("Schwarz. Der Umweg durch die Haut ist fast null, aber das vorne gespiegelte Licht schwingt genau entgegengesetzt. Beide Wellen löschen sich für alle Farben aus. Eine Seifenblase mit schwarzen Flecken platzt meist gleich.");
      else if (z.d < 60) aufgabe.hinweis("Schon ganz blass. Noch etwas dünner.");
    }

    function zeichne() {
      if (!bild || !bild.b || !KURVE.length || !WEISS || !werte) return;
      var c = bild.ctx, B = bild.b, H = bild.h, eng = B < 560, text = I.farbe("text"), i;
      var R = eng ? 100 : 122, mx = eng ? B / 2 : 20 + R, my = eng ? R + 14 : H / 2;
      c.clearRect(0, 0, B, H); c.font = "13px Inter, sans-serif"; c.textBaseline = "alphabetic";
      /* Ring */
      c.save(); c.beginPath(); c.arc(mx, my, R, 0, 7); c.clip();
      for (i = -R; i < R; i += 1) { c.fillStyle = css(hautfarbe(z.d * (1 + 0.7 * i / R))); c.fillRect(mx - R, my + i, 2 * R, 1.6); }
      c.restore();
      c.strokeStyle = I.rgba(text, 0.7); c.lineWidth = 4; c.beginPath(); c.arc(mx, my, R + 2, 0, 7); c.stroke();
      c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.arc(mx, my, 9, 0, 7); c.stroke();
      c.strokeStyle = "#111"; c.lineWidth = 1; c.beginPath(); c.arc(mx, my, 11, 0, 7); c.stroke();
      c.beginPath(); c.arc(mx, my, 7, 0, 7); c.stroke();

      /* Spektrum: wie stark jede Farbe gespiegelt wird */
      var x = eng ? 14 : mx + R + 40, b = B - x - 14, y = eng ? 2 * R + 60 : 44, h = eng ? H - y - 34 : H - 100, n = 70;
      c.fillStyle = I.rgba(text, 0.9); c.textAlign = "left";
      c.fillText("So stark spiegelt der Punkt in der Mitte jede Farbe", x, y - 14, b);
      for (i = 0; i < n; i++) {
        var l = 400 + 300 * (i + 0.5) / n, a = staerke(z.d, l);
        c.fillStyle = spektral(l);
        c.globalAlpha = 0.16; c.fillRect(x + i * b / n, y, b / n + 0.5, h);
        c.globalAlpha = 1; c.fillRect(x + i * b / n, y + h * (1 - a), b / n + 0.5, h * a);
      }
      c.fillStyle = I.rgba(text, 0.9);
      [400, 500, 600, 700].forEach(function (l, k) { c.textAlign = k === 0 ? "left" : k === 3 ? "right" : "center"; c.fillText(l + " nm", x + (l - 400) / 300 * b, y + h + 18); });

      var st = staerkste();
      werte.d.textContent = I.tausender(Math.round(70000 / z.d / (z.d > 100 ? 10 : 100)) * (z.d > 100 ? 10 : 100)) + "-mal dünner";
      werte.lam.textContent = z.d < 20 ? "gar nichts" : st ? zahl(st, 0) + " nm" : gang() * z.d * 2 < 400 ? "Blau, aber schwach" : "alles ähnlich";
      var satz = z.d <= 20 ? "Die Haut ist noch da, sie spiegelt nur kein Licht mehr."
        : z.d > 650 ? "Bei dicker Haut werden mehrere Farben zugleich verstärkt. Zusammen sehen sie blass aus."
        : z.w >= 40 ? "Schräg gesehen ist der Umweg in der Haut kürzer. Dieselbe Haut zeigt eine andere Farbe."
        : "Was in der Mitte ausgelöscht wird, fehlt im weißen Licht. Der Rest ergibt die Farbe, die du siehst.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne();
    if ("MutationObserver" in window) new MutationObserver(function () { setTimeout(zeichne, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  I.modell("seifenhaut", seifenhaut);
})(window.Interaktiv);
