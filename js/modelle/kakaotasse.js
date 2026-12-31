/* =========================================================================
   MODELL DER SEITE themen/alltag/kakaotasse.html
   kakaoklopfen: Tasse mit Bläschen, Klopfen spielt den Ton der
   Flüssigkeitssäule (Web Audio), daneben Tonhöhe gegen Zeit.

   PHYSIK (alles in Python nachgerechnet, siehe _doku/stand.md Schritt 418):
   Schallgeschwindigkeit im Gemisch (Wood-Formel), x = Volumenanteil Luft:
     ρ = (1 − x) ρ_W + x ρ_L,   κ = (1 − x)/(ρ_W c_W²) + x/(γ p),
     c = 1/√(ρ κ)
   mit ρ_W = 1000 kg/m³, c_W = 1480 m/s, ρ_L = 1,2 kg/m³, γ = 1,4,
   p = 101 325 Pa (wie Crawford, Am. J. Phys. 50, 398, 1982, adiabatisch).
   Ton der Säule (Boden fest, Oberfläche frei): f = c/(4h).
   Annahme des Modells (keine Messung): Der Luftanteil klingt nach dem
   Rühren mit exp(−t/10 s) ab; nach rund einer Minute ist der Ton oben
   (Crawford: „about a minute“).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  var RHO_W = 1000, C_W = 1480, RHO_L = 1.2, GAMMA = 1.4, DRUCK = 101325;
  var TAU = 10;            // s, Abklingzeit des Luftanteils (Modellannahme)
  var T_ENDE = 60;         // s, so lange wird geklopft
  var TAKT = 0.5;          // s zwischen zwei Schlägen
  var X_MAX = 1.0;         // % größter Luftanteil am Regler
  var F_MIN = 150, F_MAX = 7000;   // Hz, Achse des Diagramms
  var GEFAESSE = [
    { name: "Tasse (8 cm)", h: 0.08, breit: 0.78 },
    { name: "Hohes Glas (16 cm)", h: 0.16, breit: 0.46 }
  ];

  function tempo(x) {      // x als Anteil 0 … 1, Ergebnis in m/s
    var rho = (1 - x) * RHO_W + x * RHO_L;
    var kappa = (1 - x) / (RHO_W * C_W * C_W) + x / (GAMMA * DRUCK);
    return 1 / Math.sqrt(rho * kappa);
  }

  function kakaoklopfen(fig) {
    var z = { x0: 0.4, gefaess: 0, t: 0, geruehrt: false, spielt: false, punkte: [], schlag: -9 };
    var teil = geruest(fig);
    var wuerfel = zufall(7), blasen = [], i;
    for (i = 0; i < 150; i++) blasen.push({ u: wuerfel(), v: wuerfel(), tempo: 0.05 + 0.09 * wuerfel(), r: 1.1 + 1.6 * wuerfel() });

    var bild = leinwand(teil.buehne, "kk-buehne",
      "Tasse im Schnitt mit aufsteigenden Bläschen, daneben ein Diagramm der Tonhöhe gegen die Zeit seit dem Umrühren",
      function (b) { return b < 560 ? 470 : begrenze(b * 0.5, 300, 400); },
      function () { malen(); });

    var wahl = auswahl(teil.bedienung, "Gefäß:", "Gefäß wählen",
      GEFAESSE.map(function (g) { return g.name; }),
      function (k) { z.gefaess = k; markiere(wahl, k); klar(); });
    markiere(wahl, 0);

    regler(teil.regler, { name: "Luftanteil direkt nach dem Rühren", min: 0.05, max: X_MAX, schritt: 0.05, wert: z.x0,
      anzeige: function (v) { return zahl(v, 2) + " %"; } },
      function (v) { z.x0 = v; klar(); });

    var los = knopf(teil.knoepfe, "▶ Einrühren und klopfen", "haupt", function () {
      if (z.spielt) { halt(); anzeigen(); return; }
      z.geruehrt = true; z.t = 0; z.punkte = []; z.spielt = true;
      naechster = 0; letzte = null; anzeigen();
      if (wenigBewegung) { uhr = setInterval(function () { weiter(TAKT); }, TAKT * 1000); weiter(0); }
      else requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Einmal klopfen", null, function () { klopfen(); anzeigen(); malen(); });
    knopf(teil.knoepfe, "Klares Wasser", null, klar);

    var werte = werteLeiste(teil.bedienung, [["t", "Zeit seit dem Rühren"], ["x", "Luftanteil"],
      ["c", "Schallgeschwindigkeit"], ["f", "Ton der Flüssigkeit"]]);

    var letzte = null, naechster = 0, uhr = null, ton = null;

    function anteil() { return z.geruehrt ? z.x0 / 100 * Math.exp(-z.t / TAU) : 0; }
    function frequenz(x) { return tempo(x) / (4 * GEFAESSE[z.gefaess].h); }

    function halt() {
      z.spielt = false;
      if (uhr) { clearInterval(uhr); uhr = null; }
    }
    function klar() {
      halt();
      z.geruehrt = false; z.t = 0; z.punkte = [];
      anzeigen(); malen();
    }

    /* --- Ton: kurzer, gedämpfter Schlag mit der Frequenz der Säule ------- */
    function klang(f) {
      var Klasse = window.AudioContext || window.webkitAudioContext;
      if (!Klasse) return;
      try {
        ton = ton || new Klasse();
        if (ton.state === "suspended") ton.resume();
        var t0 = ton.currentTime + 0.02;
        var laut = f > 2500 ? 0.22 : f > 1200 ? 0.32 : 0.45;   // hohe Töne leiser, sie stechen sonst
        /* Grundton und der nächste Oberton der Viertelwelle (3 f) */
        [[1, 1, 0.22], [3, 0.18, 0.09]].forEach(function (o) {
          if (f * o[0] > 14000) return;
          var osz = ton.createOscillator(), g = ton.createGain();
          osz.type = "sine";
          osz.frequency.value = f * o[0];
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(laut * o[1], t0 + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + o[2]);
          osz.connect(g); g.connect(ton.destination);
          osz.start(t0); osz.stop(t0 + o[2] + 0.02);
        });
      } catch (e) { ton = null; }
    }

    function klopfen() {
      var f = frequenz(anteil());
      klang(f);
      if (z.geruehrt) z.punkte.push({ t: z.t, f: f });
      z.schlag = Date.now();
    }

    /* --- Ablauf ----------------------------------------------------------- */
    function weiter(dt) {
      z.t = Math.min(T_ENDE, z.t + dt);
      if (z.t >= naechster - 1e-6) { klopfen(); naechster += TAKT; }
      if (z.t >= T_ENDE) halt();
      anzeigen(); malen();
    }
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0 : Math.min((j - letzte) / 1000, 0.1);
      letzte = j;
      weiter(dt);
      if (z.spielt) requestAnimationFrame(takt);
    }

    function anzeigen() {
      var x = anteil(), c = tempo(x), f = frequenz(x), f0 = frequenz(0);
      var okt = Math.log(f0 / f) / Math.LN2;
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Einrühren und klopfen";
      werte.t.textContent = z.geruehrt ? zahl(z.t, 0) + " s" : "noch nicht gerührt";
      werte.x.textContent = x * 100 >= 0.1 ? zahl(x * 100, 2) + " %" : x > 0 ? zahl(x * 100, 3) + " %" : "0 %";
      werte.c.textContent = tausender(Math.round(c)) + " m/s";
      werte.f.textContent = tausender(Math.round(f / 10) * 10) + " Hz" +
        (okt >= 0.05 ? " (" + zahl(okt, 1) + " Oktaven tiefer)" : "");
      var satz = !z.geruehrt ? "Klares Wasser ohne Bläschen: Jeder Schlag klingt gleich hoch. Drück auf „Einrühren und klopfen“."
        : c < 343 ? "Der Schall läuft in der Tasse gerade langsamer als in Luft (343 m/s). Der Ton liegt weit unter dem von klarem Wasser."
        : okt >= 0.3 ? "Die Bläschen steigen auf und platzen. Mit jedem Schlag ist die Flüssigkeit etwas steifer und der Ton höher."
        : "Fast alle Bläschen sind weg. Der Ton ist wieder beim klaren Wasser angekommen.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* --- Zeichnen --------------------------------------------------------- */
    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, schmal = b < 560;
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie"),
          gelb = farbe("hr-titel"), blau = farbe("hr-b"), hell = farbe("hr-a");
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      c.lineJoin = "round"; c.lineCap = "round";

      /* Flächen: Gefäß (links oder oben), Diagramm (rechts oder unten) */
      var gx = 0, gy = 0, gb = schmal ? b : Math.round(b * 0.34), gh = schmal ? 210 : h;
      var dx = schmal ? 0 : gb, dy = schmal ? gh : 0, db = b - dx, dh = h - dy;

      /* ---- Gefäß im Schnitt ---- */
      var g = GEFAESSE[z.gefaess], x = anteil();
      var innenH = (gh - 74) * (g.h / 0.16) + (g.h < 0.1 ? 26 : 0);
      innenH = Math.min(innenH, gh - 74);
      var innenB = Math.min(gb - 60, 190) * g.breit;
      var boden = schmal ? gy + gh - 34 : Math.round(gy + gh / 2 + (innenH + 14) / 2), links = gx + gb / 2 - innenB / 2, rechts = links + innenB;
      var spiegel = boden - innenH, rand = spiegel - 14, wand = 5;

      /* Flüssigkeit, mit Bläschen trüber */
      c.fillStyle = rgba(I.mische(blau, hell, Math.min(1, x * 100 / X_MAX) * 0.45), 0.34);
      c.fillRect(links, spiegel, innenB, innenH);
      /* Bläschen (stark vergrößert gezeichnet) */
      var n = Math.round(blasen.length * Math.min(1, x * 100 / X_MAX));
      c.strokeStyle = rgba(hell, 0.85); c.lineWidth = 1;
      for (var k = 0; k < n; k++) {
        var bl = blasen[k];
        var v = (bl.v + z.t * bl.tempo) % 1;
        var bx = links + 5 + bl.u * (innenB - 10), by = boden - 4 - v * (innenH - 8);
        c.beginPath(); c.arc(bx, by, bl.r, 0, 2 * Math.PI); c.stroke();
      }
      /* stehende Welle: Druckschwankung, am Boden am größten, oben null */
      c.strokeStyle = rgba(gelb, 0.9); c.lineWidth = 1.6;
      var mitte = (links + rechts) / 2, weite = innenB * 0.3;
      [-1, 1].forEach(function (s) {
        c.beginPath();
        for (var q = 0; q <= 24; q++) {
          var u = q / 24, yy = boden - u * innenH, xx = mitte + s * weite * Math.cos(u * Math.PI / 2);
          if (q === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy);
        }
        c.stroke();
      });
      /* Wand */
      c.strokeStyle = rgba(text); c.lineWidth = wand;
      c.beginPath();
      c.moveTo(links - wand / 2, rand); c.lineTo(links - wand / 2, boden + wand / 2);
      c.lineTo(rechts + wand / 2, boden + wand / 2); c.lineTo(rechts + wand / 2, rand);
      c.stroke();
      /* Spiegel */
      c.strokeStyle = rgba(hell, 0.9); c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(links, spiegel); c.lineTo(rechts, spiegel); c.stroke();
      /* Schlag: kurze Bögen unter dem Boden */
      if (!wenigBewegung && Date.now() - z.schlag < 160) {
        c.strokeStyle = rgba(gelb, 0.9); c.lineWidth = 1.6;
        [9, 16].forEach(function (r) {
          c.beginPath(); c.arc(mitte, boden + wand, r, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
        });
      }
      /* Maß der Füllhöhe */
      c.strokeStyle = rgba(schwach); c.lineWidth = 1;
      var mx = rechts + 16;
      c.beginPath(); c.moveTo(mx, spiegel); c.lineTo(mx, boden);
      c.moveTo(mx - 4, spiegel); c.lineTo(mx + 4, spiegel); c.moveTo(mx - 4, boden); c.lineTo(mx + 4, boden); c.stroke();
      c.fillStyle = rgba(schwach); c.font = "12px Inter, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText(zahl(g.h * 100, 0) + " cm", mx + 8, (spiegel + boden) / 2);
      c.textAlign = "center"; c.textBaseline = "alphabetic";
      c.fillStyle = rgba(gelb);
      c.fillText("stehende Schallwelle", gx + gb / 2, boden + 25);
      c.fillStyle = rgba(schwach);
      c.fillText(x > 0 ? "Bläschen stark vergrößert" : "ohne Bläschen", gx + gb / 2, Math.max(16, rand - 12));

      /* ---- Diagramm Tonhöhe gegen Zeit ---- */
      var px0 = dx + 58, px1 = dx + db - 18, py0 = dy + 30, py1 = dy + dh - 40;
      function X(t) { return px0 + (px1 - px0) * t / T_ENDE; }
      function Y(f) { return py1 - (py1 - py0) * Math.log(f / F_MIN) / Math.log(F_MAX / F_MIN); }
      c.font = "12px Inter, sans-serif";
      c.lineWidth = 1;
      [200, 500, 1000, 2000, 5000].forEach(function (f) {
        c.strokeStyle = rgba(linie);
        c.beginPath(); c.moveTo(px0, Y(f)); c.lineTo(px1, Y(f)); c.stroke();
        c.fillStyle = rgba(schwach); c.textAlign = "right"; c.textBaseline = "middle";
        c.fillText(tausender(f), px0 - 7, Y(f));
      });
      [0, 15, 30, 45, 60].forEach(function (t) {
        c.strokeStyle = rgba(linie);
        c.beginPath(); c.moveTo(X(t), py0); c.lineTo(X(t), py1); c.stroke();
        c.fillStyle = rgba(schwach); c.textAlign = "center"; c.textBaseline = "top";
        c.fillText(t + " s", X(t), py1 + 6);
      });
      c.textBaseline = "alphabetic";
      c.fillStyle = rgba(gelb); c.textAlign = "left";
      c.fillText("Tonhöhe in Hz", dx + 12, dy + 18);
      c.textAlign = "right";
      c.fillText("Zeit seit dem Rühren", px1, dy + dh - 8);

      /* Ton ohne Bläschen */
      var f0 = frequenz(0);
      c.strokeStyle = rgba(text, 0.7); c.setLineDash([5, 5]);
      c.beginPath(); c.moveTo(px0, Y(f0)); c.lineTo(px1, Y(f0)); c.stroke();
      c.setLineDash([]);
      c.fillStyle = rgba(text); c.textAlign = "right";
      c.fillText("klares Wasser", px1 - 4, Y(f0) - 6);
      /* Ton, bei dem der Schall so schnell ist wie in Luft */
      var fl = 343 / (4 * g.h);
      c.strokeStyle = rgba(schwach, 0.8); c.setLineDash([2, 5]);
      c.beginPath(); c.moveTo(px0, Y(fl)); c.lineTo(px1, Y(fl)); c.stroke();
      c.setLineDash([]);
      c.fillStyle = rgba(schwach);
      c.fillText("Schall so schnell wie in Luft", px1 - 4, Y(fl) + 15);

      /* erwarteter Verlauf (blass) und die Schläge */
      c.strokeStyle = rgba(blau, 0.55); c.lineWidth = 1.5;
      c.beginPath();
      for (var s = 0; s <= 120; s++) {
        var t = s / 120 * T_ENDE, ff = frequenz(z.x0 / 100 * Math.exp(-t / TAU));
        if (s === 0) c.moveTo(X(t), Y(ff)); else c.lineTo(X(t), Y(ff));
      }
      c.stroke();
      c.fillStyle = rgba(gelb);
      z.punkte.forEach(function (p) {
        c.beginPath(); c.arc(X(p.t), Y(p.f), 3, 0, 2 * Math.PI); c.fill();
      });
    }


    anzeigen(); malen();
  }

  I.modell("kakaoklopfen", kakaoklopfen);
})(window.Interaktiv);
