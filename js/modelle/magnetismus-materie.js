/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/elektrodynamik/magnetismus-materie.html
   =========================================================================
   Modelle: eisenmagnet.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: EISENMAGNET
     Gitter aus 44 × 26 kleinen Magneten, jeder zeigt nach rechts oder links
     (Ising-Modell mit eingefrorener Unordnung, Metropolis-Schritte):
       E = −Σ s_i s_j − Σ (h_i + F) s_i ,  h_i zufällig in ±2,7 (Fehler im Stahl).
     Temperatur in Modell-Einheiten 2,27 · T/T_C mit T_C = 1043 K (Eisen).
     Spulenstrom 10 A ↔ F = 3. Die Zahlen für Feld und Magnetisierung sind
     ein Sinnbild, die Curie-Temperatur ist echt. Echte Bezirke bestehen
     aus viel mehr Atomen als ein Kästchen.
     Probe: kalt, Strom voll auf und wieder aus → etwa 80 bis 100 % bleiben;
     über 770 °C → um 0.
     ======================================================================= */
  function eisenmagnet(fig) {
    var NX = 44, NY = 26, D = 2.7, zuf = I.zufall(20), sp, un, z = { I: 0, soll: 0, C: 20, rest: 0, spur: [] };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Mach aus dem Eisen einen Magneten, der auch ohne Strom einer bleibt.");
    var bild = I.leinwand(teil.buehne, null, "Ein Stück Eisen aus vielen kleinen Magneten, die nach links oder rechts zeigen, und daneben die Magnetisierung in Abhängigkeit vom Strom",
      function (b) { return b < 560 ? b * 0.56 + 210 : b * 0.56 * NY / NX + 48; }, zeichne);
    var strom = regler(teil.regler, { name: "Strom in der Spule", min: -10, max: 10, schritt: 0.5, wert: 0,
      anzeige: function (v) { return zahl(v, 1) + " A"; } }, function (v) { z.soll = v; an(); });
    var waerme = regler(teil.regler, { name: "Temperatur", min: 20, max: 1000, schritt: 10, wert: 20,
      anzeige: function (v) { return zahl(v, 0) + " °C"; } }, function (v) { z.C = v; an(); });
    knopf(teil.knoepfe, "Strom aus", "haupt", function () { strom.setze(0); z.soll = 0; an(); });
    knopf(teil.knoepfe, "Neues Stück Eisen", null, function () { neu(); zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["M", "Magnetisch zu"], ["n", "Zeigen nach rechts"]]);
    var lauf = I.schleife(fig, function (dt) {
      var da = z.I === z.soll;
      if (da) z.rest -= dt; else z.I += begrenze(z.soll - z.I, -dt * 8, dt * 8);   // Strom fährt langsam hoch
      durchlauf(); durchlauf(); merke(); if (z.rest <= 0) pruefe(); zeichne();
      return z.rest > 0;
    });

    function neu() {
      sp = []; un = []; z.spur = []; z.I = z.soll = 0; z.C = 20;
      if (lauf) lauf.stopp();
      strom.setze(0); waerme.setze(20);
      for (var i = 0; i < NX * NY; i++) { un.push((zuf() * 2 - 1) * D); sp.push(zuf() < 0.5 ? 1 : -1); }
      for (i = 0; i < 60; i++) durchlauf();
      /* leicht rechts/links-lastige Stücke ausgleichen, damit es unmagnetisch beginnt */
      if (Math.abs(M()) > 0.08) { neu.n = (neu.n || 0) + 1; if (neu.n < 30) { neu(); return; } }
      neu.n = 0; merke();
    }
    function an() {
      if (I.wenigBewegung) { for (var i = 0; i < 40; i++) { z.I += (z.soll - z.I) / (40 - i); durchlauf(); durchlauf(); merke(); }
        z.I = z.soll; for (i = 0; i < 60; i++) durchlauf(); merke(); z.rest = 0; pruefe(); zeichne(); return; }
      z.rest = 1; lauf.start();
    }
    function durchlauf() {
      var T = 2.27 * (z.C + 273) / 1043, F = z.I * 0.3;
      for (var n = NX * NY; n--;) {
        var i = (zuf() * NX * NY) | 0, x = i % NX, y = (i / NX) | 0;
        var S = sp[y * NX + (x + 1) % NX] + sp[y * NX + (x + NX - 1) % NX] + sp[((y + 1) % NY) * NX + x] + sp[((y + NY - 1) % NY) * NX + x];
        var d = 2 * sp[i] * (S + un[i] + F);
        if (d <= 0 || zuf() < Math.exp(-d / T)) sp[i] = -sp[i];
      }
    }
    function M() { var m = 0; for (var i = 0; i < sp.length; i++) m += sp[i]; return m / sp.length; }
    function merke() {
      z.spur.push([z.I, M()]);
      if (z.spur.length > 900) z.spur.shift();
    }
    function pruefe() {
      var m = Math.abs(M());
      if (z.C > 770 && m < 0.35) {
        if (aufgabe.fertig) aufgabe.geschafft("Und schon ist er wieder weg: Über 770 °C, der Curie-Temperatur von Eisen, zappeln die kleinen Magnete zu wild, um sich aneinander auszurichten.");
        else aufgabe.hinweis("So heiß bleibt Eisen nicht magnetisch. Kühl es erst ab.");
      } else if (z.soll === 0 && m > 0.4) aufgabe.geschafft("Der Strom ist aus, und trotzdem zeigen die meisten kleinen Magnete noch in dieselbe Richtung. So entsteht ein Dauermagnet. Findest du auch zwei Wege, ihn wieder loszuwerden?");
      else if (z.soll !== 0 && m > 0.4) aufgabe.hinweis("Jetzt ist das Eisen magnetisch. Bleibt es das auch ohne Strom?");
    }

    function zeichne() {
      if (!bild || !sp || !bild.b) return;
      var c = bild.ctx, B = bild.b, H = bild.h, eng = B < 560, i;
      var b = eng ? B - 20 : B * 0.56, k = b / NX, h = k * NY, x0 = 10, y0 = eng ? 26 : 30;
      var blau = I.farbe("akzent"), rot = I.farbe("akzent-2"), text = I.farbe("text"), m = M();
      c.clearRect(0, 0, B, H);
      c.font = "13px Inter, sans-serif"; c.textBaseline = "alphabetic";
      for (i = 0; i < sp.length; i++) {
        c.fillStyle = I.rgba(sp[i] > 0 ? blau : rot, sp[i] > 0 ? 0.85 : 0.8);
        c.fillRect(x0 + (i % NX) * k, y0 + ((i / NX) | 0) * k, k + 0.4, k + 0.4);
      }
      /* Spule um das Eisen */
      c.strokeStyle = I.rgba(text, z.I ? 0.85 : 0.35); c.lineWidth = 2;
      for (i = 1; i < 9; i++) {
        var xs = x0 + b * i / 9;
        c.beginPath(); c.moveTo(xs - 5, y0 - 6); c.lineTo(xs + 5, y0 + h + 6); c.stroke();
      }
      c.fillStyle = I.rgba(blau, 1); c.textAlign = "left"; c.fillText("■ zeigt nach rechts →", x0, y0 - 12);
      c.fillStyle = I.rgba(rot, 1); c.textAlign = "right"; c.fillText("← nach links ■", x0 + b, y0 - 12);

      /* Diagramm M über I */
      var dx = eng ? 34 : x0 + b + 40, db = B - dx - 14, dy = eng ? y0 + h + 34 : y0 + 6, dh = eng ? H - dy - 24 : h - 24;
      var X = function (a) { return dx + (a + 10) / 20 * db; }, Y = function (a) { return dy + (1 - a) / 2 * dh; };
      c.strokeStyle = I.rgba(text, 0.35); c.lineWidth = 1;
      c.beginPath(); c.moveTo(X(-10), Y(0)); c.lineTo(X(10), Y(0)); c.moveTo(X(0), Y(1)); c.lineTo(X(0), Y(-1)); c.stroke();
      c.fillStyle = I.rgba(text, 0.85); c.textAlign = "center";
      c.fillText("Magnetisierung", X(0), Y(1) - 7);
      c.textAlign = "right"; c.fillText("Strom →", X(10), Y(-1) + 18); c.textAlign = "left"; c.fillText("−10 A", X(-10), Y(-1) + 18);
      c.strokeStyle = I.rgba(blau, 1); c.lineWidth = 2; c.lineJoin = "round"; c.beginPath();
      z.spur.forEach(function (p, n) { c[n ? "lineTo" : "moveTo"](X(p[0]), Y(p[1])); });
      c.stroke();
      c.fillStyle = I.rgba(rot, 1); c.beginPath(); c.arc(X(z.I), Y(m), 5.5, 0, 7); c.fill();

      werte.M.textContent = zahl(Math.abs(m) * 100, 0) + " %";
      werte.n.textContent = zahl((1 + m) * 50, 0) + " %";
      var satz = z.C > 770 ? "Über 770 °C ordnen sich die kleinen Magnete nicht mehr von selbst an."
        : z.I !== 0 ? "Das Feld der Spule dreht ganze Bereiche um. Die Grenzen zwischen Blau und Rot wandern."
        : Math.abs(m) > 0.4 ? "Der Strom ist aus, das Eisen bleibt magnetisch."
        : "Jedes Kästchen ist ein kleiner Magnet. In Bereichen zeigen sie in dieselbe Richtung, zusammen heben sie sich fast auf.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    neu(); zeichne();
    if ("MutationObserver" in window) new MutationObserver(function () { setTimeout(zeichne, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  I.modell("eisenmagnet", eisenmagnet);
})(window.Interaktiv);
