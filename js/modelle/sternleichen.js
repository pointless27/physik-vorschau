/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/sternleichen.html
   =========================================================================
   Modelle: sonnenpresse (seit 2026-12-18 als Canvas-Modell neu gebaut).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/sternleichen.js"></script>
   Bausteine (leinwand, regler, knopf …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var G = I.G, h = I.h, zahl = I.zahl, begrenze = I.begrenze,
      regler = I.regler, knopf = I.knopf, werteLeiste = I.werteLeiste, abspieler = I.abspieler,
      geruest = I.geruest, tausender = I.tausender, auswahl = I.auswahl, markiere = I.markiere,
      leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  /* =======================================================================
     MODELL: SONNENPRESSE – die Sonne zusammendrücken          (sternleichen)
     Gedankenexperiment: Masse fest 1 M☉, Radius R logarithmisch von
     696 000 km bis unter den Schwarzschild-Radius.
       ρ = M / (4/3 π R³),  g = G M / R²,  v_Flucht = √(2 G M / R),
       R_S = 2 G M / c² = 2,95 km,  Uhrengang an der Oberfläche √(1 − R_S/R).
     Elektronen (μ_e = 2 Nukleonen je Elektron, Kohlenstoff/Sauerstoff):
       n_e = ρ / (2 m_u),  p_F = ħ (3π² n_e)^(1/3),  x = p_F / (m_e c),
       v_F / c = x / √(1 + x²)   (mittlere Dichte, schematisch).
     Bild: Kamera zoomt in Zehnerstufen mit. Kompakte Körper erscheinen
     wegen der Lichtablenkung größer: scheinbarer Radius R / √(1 − R_S/R)
     bis 1,5 R_S, darunter der Schatten 2,6 R_S (√27/2). Hintergrundsterne
     werden wie von einer Punktmasse abgelenkt (Gravitationslinse,
     Kamera im Abstand d = 12 · scheinbarer Radius).
     Rechts oben die „Teilchen-Lupe“: schematisch, was im Inneren passiert.
     ======================================================================= */
  var GK = 6.674e-11, C = 2.998e8, MS = 1.989e30, JAHR = 3.156e7;
  var HQ = 1.0546e-34, ME = 9.109e-31, MU = 1.6605e-27;
  var RS = 2 * GK * MS / (C * C);                      // 2954 m
  var R_SONNE = 6.957e8, R_ERDE = 6.371e6, R_JUPITER = 6.99e7, HALBMARATHON = 21098;
  var R_WZ = 5.56e6;    // kalter Weißer Zwerg mit 1 M☉ (Nauenberg 1972, μ_e = 2)
  var R_NS = 1.2e4;
  var LMAX = Math.log(R_SONNE) / Math.LN10, LMIN = Math.log(RS) / Math.LN10 - 0.12;

  /* Bereiche auf der Skala (von groß nach klein) */
  var BEREICHE = [
    { bis: 2e7, name: "Stern aus heißem Gas" },
    { bis: 1.5e6, name: "Weißer Zwerg" },
    { bis: 1.5e4, name: "kein Halt: Elektronen werden eingefangen" },
    { bis: 8e3, name: "Neutronenstern" },
    { bis: RS * 1.0001, name: "kein Halt mehr: Kollaps" },
    { bis: 0, name: "Schwarzes Loch" }
  ];
  var ZIELE = [
    ["Sonne", R_SONNE], ["Weißer Zwerg", R_WZ], ["Neutronenstern", R_NS], ["Schwarzes Loch", RS * 0.92]
  ];

  function lg(x) { return Math.log(x) / Math.LN10; }
  function glatt(a, b, x) { var t = begrenze((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  var WEISS = [255, 255, 255, 1], SCHWARZ = [0, 0, 0, 1];

  /* Hintergrundsterne */
  var HIMMEL = (function () {
    var r = zufall(1967), liste = [];
    for (var j = 0; j < 480; j++) {
      var hell = Math.pow(r(), 3);
      liste.push([r(), r(), 0.35 + hell * 1.25, 0.22 + hell * 0.78]);
    }
    return liste;
  })();

  function sonnenpresse(fig) {
    var z = { w: 0 };
    var teil = geruest(fig);
    var ziel = auswahl(teil.bedienung, "Springe zu:", "Zu einer Sternleiche springen",
      ZIELE.map(function (q) { return q[0]; }), function (i) { fahre(wVon(ZIELE[i][1])); });
    var bild = leinwand(teil.buehne, "sp-buehne",
      "Eine Kugel mit der Masse der Sonne wird zusammengedrückt",
      function (b) { return b < 520 ? Math.round(b * 1.12) : begrenze(b * 0.6, 360, 500); }, malen);

    function radiusVon(w) { return Math.pow(10, LMAX - (LMAX - LMIN) * w / 1000); }
    function wVon(r) { return begrenze((LMAX - lg(r)) / (LMAX - LMIN) * 1000, 0, 1000); }
    function radius() { return radiusVon(z.w); }

    var reg = regler(teil.regler, {
      name: "Radius der Kugel (Masse immer 1 Sonnenmasse)", min: 0, max: 1000, schritt: 1, wert: 0,
      anzeige: function (w) { return kmText(radiusVon(w)); }
    }, function (w) { stopp(); z.w = w; zeigen(); });
    var los = knopf(teil.knoepfe, "", "haupt");
    var spieler = abspieler({
      knopf: los, text: "▶ Zusammenpressen", faktor: 80,
      hole: function () { return z.w; },
      setze: function (w) { z.w = w; zeigen(); },
      ende: function () { return 1000; }
    });
    knopf(teil.knoepfe, "Zurück zur Sonne", null, function () { fahre(0); });

    var werte = werteLeiste(teil.bedienung, [
      ["r", "Radius"], ["loeffel", "Ein Teelöffel wiegt"], ["g", "Schwerkraft (Erde = 1)"],
      ["v", "Fluchtgeschwindigkeit"], ["e", "Elektronen-Tempo"], ["uhr", "Uhren gehen langsamer um"]
    ]);

    /* sanfte Fahrt zu einem Ziel (Sprungknöpfe) */
    var fahrt = null;
    function stopp() { if (fahrt) { cancelAnimationFrame(fahrt); fahrt = null; } spieler.stopp(); }
    function fahre(wZiel) {
      stopp();
      if (wenigBewegung) { z.w = wZiel; zeigen(); return; }
      var w0 = z.w, t0 = null, dauer = 900 + Math.abs(wZiel - w0) * 1.2;
      function schritt(jetzt) {
        if (t0 === null) t0 = jetzt;
        var u = begrenze((jetzt - t0) / dauer, 0, 1), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        z.w = w0 + (wZiel - w0) * e;
        zeigen();
        fahrt = u < 1 ? requestAnimationFrame(schritt) : null;
      }
      fahrt = requestAnimationFrame(schritt);
    }

    /* ---------- Physik ---------- */
    function physik(R) {
      var Reff = Math.max(R, RS);
      var rho = MS / (4 / 3 * Math.PI * Reff * Reff * Reff);
      var ne = rho / (2 * MU);
      var x = HQ * Math.pow(3 * Math.PI * Math.PI * ne, 1 / 3) / (ME * C);
      return {
        R: R, rho: rho, x: x, ve: x / Math.sqrt(1 + x * x),
        g: GK * MS / (Reff * Reff) / G,
        v: Math.min(Math.sqrt(2 * GK * MS / Reff), C),
        loch: R <= RS * 1.0001,
        /* scheinbarer Radius (Lichtablenkung) */
        rs: R >= 1.5 * RS ? R / Math.sqrt(1 - RS / R) : 1.5 * Math.sqrt(3) * RS
      };
    }
    /* Kamera mit Haltepunkten: Bei Sonne, Weißem Zwerg, Neutronenstern und
       Schwarzem Loch füllt der Körper die Hälfte des Bildes. Dazwischen bleibt
       die Kamera zunächst stehen (der Körper schrumpft sichtbar) und zoomt
       erst in der zweiten Hälfte der Strecke nach. */
    var ANKER = [R_SONNE, R_WZ, R_NS, RS].map(function (r) { return [r, physik(r * 1.0002).rs / 0.5]; });
    function kamera(R) {
      if (R >= ANKER[0][0]) return ANKER[0][1];
      for (var j = 0; j < ANKER.length - 1; j++) {
        var a = ANKER[j], b = ANKER[j + 1];
        if (R <= a[0] && R >= b[0]) {
          var s2 = (lg(a[0]) - lg(R)) / (lg(a[0]) - lg(b[0]));
          return Math.pow(10, lg(a[1]) + (lg(b[1]) - lg(a[1])) * glatt(0.5, 1, s2));
        }
      }
      return ANKER[ANKER.length - 1][1];
    }
    function bereich(R) {
      for (var j = 0; j < BEREICHE.length; j++) if (R > BEREICHE[j].bis) return j;
      return BEREICHE.length - 1;
    }

    /* ---------- Texte ---------- */
    function kmText(r) {
      if (r <= RS * 1.0001) return "unter 2,95 km (hinter dem Horizont)";
      return r >= 1e5 ? tausender(r / 1000) + " km" : r >= 1e4 ? zahl(r / 1000, 1) + " km" : zahl(r / 1000, 2) + " km";
    }
    function gross(x) {
      if (x < 10) return zahl(x, 1);
      if (x < 1e6) return tausender(x < 1e4 ? x : Math.round(x / 100) * 100);
      if (x < 1e9) return zahl(x / 1e6, x < 1e7 ? 1 : 0) + " Mio.";
      if (x < 1e12) return zahl(x / 1e9, x < 1e10 ? 1 : 0) + " Mrd.";
      if (x < 1e15) return zahl(x / 1e12, x < 1e13 ? 1 : 0) + " Bio.";
      return zahl(x / 1e15, x < 1e16 ? 1 : 0) + " Brd.";
    }
    function teeloeffel(kg) {                          // Masse von 5 cm³
      if (kg < 1) return zahl(kg * 1000, 0) + " g";
      if (kg < 1000) return zahl(kg, kg < 10 ? 1 : 0) + " kg";
      return gross(kg / 1000) + " t";
    }
    function uhrText(r) {
      if (r <= RS * 1.0001) return "stehen still";
      var f = 1 - Math.sqrt(1 - RS / r);
      if (f >= 0.01) return zahl(f * 100, 0) + " %";
      var sek = f * JAHR;
      if (sek < 120) return zahl(sek, 0) + " s pro Jahr";
      if (sek < 7200) return zahl(sek / 60, 0) + " min pro Jahr";
      if (sek < 2 * 86400) return zahl(sek / 3600, 1) + " h pro Jahr";
      return zahl(sek / 86400, 1) + " Tage pro Jahr";
    }
    function satz(p) {
      var R = p.R;
      if (R >= 4e8) return "Ein ganz normaler Stern wie die Sonne: Der Druck des heißen Gases trägt das Gewicht, die Kernfusion hält das Gas heiß. Drück die Sonne zusammen!";
      if (R >= 2e7) return "Kleiner als die Sonne: Halten könnte sich die Kugel so nur, wenn ihr Gas noch heißer wäre. Ohne Fusion schrumpft sie weiter, bis sich die Elektronen gegenseitig im Weg stehen.";
      if (R >= 1.5e6) return "Ungefähr die Größe der Erde: ein Weißer Zwerg. Mit einer Sonnenmasse ist er im Gleichgewicht bei etwa 5600 km Radius. Ihn hält allein das Gedränge der Elektronen, und die sind schon " +
        zahl(p.ve * 100, 0) + " % so schnell wie das Licht.";
      if (R >= 1.5e4) return "Diese Größe hat keine Sternleiche. Die Elektronen sind fast lichtschnell, ihr Druck wächst nicht mehr schnell genug mit. Sie werden in die Protonen gepresst und machen daraus Neutronen. Ein Kern in diesem Zustand stürzt in Sekundenbruchteilen weiter.";
      if (R >= 8e3) return "Ein Neutronenstern: Der ganze Stern ist ungefähr so dicht wie ein Atomkern, eine Stadt voller Neutronen. Die Kernkräfte halten ihn. Wegen der Lichtablenkung sieht er größer aus, als er ist, und die Sterne dahinter erscheinen zu einem Ring verzerrt.";
      if (!p.loch) return "Hier hält auch die Kernmaterie nicht mehr: Kein Druck kann den Kollaps aufhalten. Die Fluchtgeschwindigkeit liegt schon bei " +
        (p.v > 0.995 * C ? "über 99" : zahl(p.v / C * 100, 0)) + " % der Lichtgeschwindigkeit.";
      return "Ein Schwarzes Loch: Bei 2,95 km Radius erreicht die Fluchtgeschwindigkeit die Lichtgeschwindigkeit. Nichts kommt mehr heraus, auch kein Licht. Diese Grenze heißt Ereignishorizont. Was dahinter passiert, sieht niemand.";
    }

    function zeigen() {
      var p = physik(radius());
      reg.setze(Math.round(z.w));
      werte.r.textContent = kmText(p.R);
      werte.loeffel.textContent = p.loch ? "unbekannt" : teeloeffel(p.rho * 5e-6);
      werte.g.textContent = p.loch ? "unendlich" : gross(p.g);
      werte.v.textContent = p.v > 0.01 * C ? (p.v > 0.995 * C && !p.loch ? "über 99" : zahl(p.v / C * 100, p.loch ? 0 : 1)) + " % von c"
                                          : tausender(p.v / 1000) + " km/s";
      werte.e.textContent = p.loch ? "–" : bereich(p.R) >= 3 ? "Elektronen eingefangen" : (p.ve > 0.995 ? "über 99" : zahl(p.ve * 100, p.ve < 0.1 ? 1 : 0)) + " % von c";
      werte.uhr.textContent = uhrText(p.R);
      var s2 = satz(p);
      if (teil.status.textContent !== s2) teil.status.textContent = s2;
      var b = bereich(p.R);
      markiere(ziel, b === 0 && p.R > 3e8 ? 0 : b === 1 ? 1 : b === 3 ? 2 : b === 5 ? 3 : -1);
      malen();
    }

    /* ---------- Bild ---------- */
    function malen() {
      var c = bild.ctx, B = bild.b, H = bild.h, schmal = B < 520;
      var p = physik(radius()), R = p.R;
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"),
          titel = farbe("hr-titel"), linie = farbe("hr-linie");
      c.save();
      c.clearRect(0, 0, B, H);
      rund(c, 0, 0, B, H, 12);
      c.fillStyle = rgba(himmel); c.fill();
      c.save(); rund(c, 0, 0, B, H, 12); c.clip();

      var skalaH = schmal ? 62 : 66;                       // Band unten für die Skala
      var mitErde = !p.loch && R < 3e7 && R > 1e5;
      var cx = schmal || mitErde ? B * 0.5 : B * 0.42, cy = schmal ? (H - skalaH) * 0.64 : (H - skalaH) * 0.53;
      var v = kamera(R);                                   // so viele Meter entsprechen …
      var k = Math.min((H - skalaH) * 0.42, B * 0.4) / v;  // … dieser Pixelzahl
      var rApp = p.rs * k;

      /* Himmel mit Gravitationslinse */
      var dKam = 12 * p.rs;
      var eins = Math.sqrt(2 * RS * dKam) * k;            // Einstein-Radius in Pixeln
      HIMMEL.forEach(function (st) {
        var x = st[0] * B, y = st[1] * (H - skalaH);
        var dx = x - cx, dy = y - cy, beta = Math.sqrt(dx * dx + dy * dy) || 0.01;
        if (eins < 0.3) { punkt(x, y, st[2], st[3]); return; }
        var wurzel = Math.sqrt(beta * beta + 4 * eins * eins);
        [(beta + wurzel) / 2, (beta - wurzel) / 2].forEach(function (th, m) {
          var ath = Math.abs(th);
          if (ath < rApp * 1.01) return;
          var mu = Math.min(1 / Math.abs(1 - Math.pow(eins / ath, 4)), 9);
          punkt(cx + dx / beta * th, cy + dy / beta * th, st[2] * Math.min(Math.sqrt(mu), 2.4),
            Math.min(1, st[3] * Math.sqrt(mu) * (m ? 0.75 : 1)));
        });
      });
      function punkt(x, y, r, a) {
        if (x < -3 || y < -3 || x > B + 3 || y > H - skalaH + 3) return;
        c.fillStyle = rgba(WEISS, a);
        c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
      }
      if (eins > rApp * 1.05 && eins < Math.max(B, H)) {
        var gE = c.createRadialGradient(cx, cy, eins * 0.92, cx, cy, eins * 1.08);
        gE.addColorStop(0, rgba(farbe("hr-a"), 0));
        gE.addColorStop(0.5, rgba(farbe("hr-a"), 0.07));
        gE.addColorStop(1, rgba(farbe("hr-a"), 0));
        c.fillStyle = gE;
        c.beginPath(); c.arc(cx, cy, eins * 1.08, 0, 2 * Math.PI); c.fill();
      }

      /* Vergleiche im gleichen Maßstab */
      c.setLineDash([3, 5]); c.lineWidth = 1.2;
      var rSo = R_SONNE * k;
      if (R < R_SONNE * 0.97 && rSo > 8 && rSo < 3 * Math.max(B, H)) {
        c.strokeStyle = rgba(titel, 0.75);
        c.beginPath(); c.arc(cx, cy, rSo, 0, 2 * Math.PI); c.stroke();
        var w = -2.4, sx = cx + rSo * Math.cos(w), sy = cy + rSo * Math.sin(w);
        if (sx > 60 && sy > 50) schrift(c, "600 11px", rgba(titel), "Sonne heute", sx - 6, sy - 6, "right", himmel);
        else if (rSo > Math.max(B, H) * 0.7) schrift(c, "600 11px", rgba(titel), "Rand der Sonne heute", 16, H - skalaH - 10, "left", himmel);
      }
      var rRS = RS * k;
      if (!p.loch && rRS > 4 && rRS < rApp * 0.98) {
        c.strokeStyle = rgba(farbe("stern-ring"), 0.85);
        c.beginPath(); c.arc(cx, cy, rRS, 0, 2 * Math.PI); c.stroke();
      }
      c.setLineDash([]);
      var rE = R_ERDE * k;
      var ex = cx - Math.max(rApp, 4) - rE - (schmal ? 20 : 34), ey = cy;
      if (rE > 3 && rE < (H - skalaH) * 0.45 && !p.loch && ex - rE > 4) {
        var bl = farbe("hr-b");
        var gEr = c.createRadialGradient(ex - rE * 0.3, ey - rE * 0.3, rE * 0.1, ex, ey, rE);
        gEr.addColorStop(0, rgba(mische(bl, WEISS, 0.45)));
        gEr.addColorStop(1, rgba(mische(bl, SCHWARZ, 0.45)));
        c.fillStyle = gEr;
        c.beginPath(); c.arc(ex, ey, rE, 0, 2 * Math.PI); c.fill();
        schrift(c, "600 11px", rgba(schwach), "Erde", ex, ey + rE + 15, "center", himmel);
      }
      var lHM = HALBMARATHON * k;
      if (lHM > 30 && lHM < B * 0.7) {
        var yb = cy + Math.max(rApp, 10) + 34, xb = cx - lHM / 2;
        if (yb + 22 > H - skalaH) yb = cy - Math.max(rApp, 10) - 34;
        c.strokeStyle = rgba(farbe("stern-co"), 0.95); c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(xb, yb); c.lineTo(xb + lHM, yb); c.stroke();
        c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(xb, yb - 5); c.lineTo(xb, yb + 5); c.moveTo(xb + lHM, yb - 5); c.lineTo(xb + lHM, yb + 5); c.stroke();
        schrift(c, "600 11px", rgba(farbe("stern-co")), "Halbmarathon, 21 km", cx, yb + 17, "center", himmel);
      }

      /* der Körper selbst */
      if (p.loch) loch(c, cx, cy, RS * k);
      else koerper(c, cx, cy, rApp, p);

      /* Teilchen-Lupe */
      lupe(c, p, B, H, schmal, skalaH, text, schwach, himmel);

      /* Kopf: Radius und Bereich */
      var be = BEREICHE[bereich(R)].name;
      schrift(c, schmal ? "700 15px" : "700 17px", rgba(titel), kmText(R), 16, schmal ? 26 : 32, "left", himmel);
      schrift(c, schmal ? "500 12px" : "500 13px", rgba(text), be, 16, schmal ? 44 : 52, "left", himmel);

      /* Skala unten */
      skala(c, R, B, H, skalaH, schmal, text, schwach, himmel, linie);
      c.restore();
      c.restore();
      bild.canvas.setAttribute("aria-label", "Kugel mit einer Sonnenmasse, Radius " + kmText(R) + ": " + be + ".");
    }

    function koerper(c, cx, cy, r, p) {
      var R = p.R, col, rr = Math.max(r, 1.8);
      if (R > 2e7) {
        var T = Math.min(5772 * Math.pow(R_SONNE / R, 0.35), 30000);
        col = T > 9000 ? mische(farbe("hr-a"), farbe("hr-b"), glatt(9000, 30000, T)) :
              mische(farbe("hr-g"), farbe("hr-a"), glatt(5772, 9000, T));
      } else if (R > 1.5e4) col = mische(farbe("hr-a"), farbe("hr-b"), 0.35);
      else col = farbe("stern-n");
      var hof = rr < 8 ? 18 : rr * 2.3;
      var gH = c.createRadialGradient(cx, cy, rr * 0.6, cx, cy, hof);
      gH.addColorStop(0, rgba(mische(col, WEISS, 0.3), 0.6));
      gH.addColorStop(0.4, rgba(col, 0.16));
      gH.addColorStop(1, rgba(col, 0));
      c.fillStyle = gH;
      c.beginPath(); c.arc(cx, cy, hof, 0, 2 * Math.PI); c.fill();
      var gS = c.createRadialGradient(cx - rr * 0.22, cy - rr * 0.22, rr * 0.05, cx, cy, rr);
      gS.addColorStop(0, rgba(mische(col, WEISS, 0.75)));
      gS.addColorStop(0.6, rgba(mische(col, WEISS, 0.15)));
      gS.addColorStop(0.92, rgba(col));
      gS.addColorStop(1, rgba(mische(col, SCHWARZ, R > 2e7 ? 0.4 : 0.15)));
      c.fillStyle = gS;
      c.beginPath(); c.arc(cx, cy, rr, 0, 2 * Math.PI); c.fill();
      if (R > 2e7 && rr > 16) {                         // Granulation des Gasballs
        c.save();
        c.beginPath(); c.arc(cx, cy, rr, 0, 2 * Math.PI); c.clip();
        var zr = zufall(5772);
        for (var j = 0; j < 80; j++) {
          var w = zr() * 2 * Math.PI, d = Math.sqrt(zr()) * rr, gr = rr * (0.05 + zr() * 0.05), hell = zr() < 0.5;
          var x = cx + d * Math.cos(w), y = cy + d * Math.sin(w);
          var gZ = c.createRadialGradient(x, y, 0, x, y, gr);
          gZ.addColorStop(0, rgba(hell ? WEISS : SCHWARZ, 0.09));
          gZ.addColorStop(1, rgba(hell ? WEISS : SCHWARZ, 0));
          c.fillStyle = gZ;
          c.beginPath(); c.arc(x, y, gr, 0, 2 * Math.PI); c.fill();
        }
        c.restore();
      }
    }

    function loch(c, cx, cy, rs) {
      var ring = farbe("stern-ring"), rsch = 2.6 * rs;
      var g = c.createRadialGradient(cx, cy, rsch * 0.95, cx, cy, rsch * 1.7);
      g.addColorStop(0, rgba(ring, 0.55));
      g.addColorStop(0.15, rgba(ring, 0.16));
      g.addColorStop(1, rgba(ring, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, rsch * 1.7, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("loch"));
      c.beginPath(); c.arc(cx, cy, rsch, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = rgba(mische(ring, WEISS, 0.4), 0.95);
      c.lineWidth = Math.max(1.3, rsch * 0.03);
      c.beginPath(); c.arc(cx, cy, rsch * 1.01, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([2, 4]);
      c.strokeStyle = rgba(farbe("hr-text-schwach"), 0.8);
      c.lineWidth = 1;
      c.beginPath(); c.arc(cx, cy, rs, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([]);
      schrift(c, "600 11px", rgba(farbe("hr-text-schwach")), "Ereignishorizont", cx, cy + rs - 6, "center", null);
      schrift(c, "600 11px", rgba(mische(ring, WEISS, 0.3)), "Schatten", cx + rsch * 0.72 + 8, cy - rsch * 0.72 - 6, "left", farbe("hr-himmel"));
    }

    /* Teilchen-Lupe: schematischer Blick in die Materie */
    function lupe(c, p, B, H, schmal, skalaH, text, schwach, himmel) {
      var rl = schmal ? Math.min(B * 0.16, 56) : Math.min((H - skalaH) * 0.2, 78);
      var lx = B - rl - (schmal ? 14 : 24), ly = rl + (schmal ? 62 : 42);
      schrift(c, "700 11px", rgba(schwach), "TEILCHEN-LUPE", lx, ly - rl - 10, "center", himmel);
      c.save();
      c.beginPath(); c.arc(lx, ly, rl, 0, 2 * Math.PI);
      c.fillStyle = rgba(mische(himmel, SCHWARZ, 0.35)); c.fill();
      c.clip();
      var be = bereich(p.R), zr = zufall(42), j, x, y;
      var kern = farbe("stern-co"), el = farbe("stern-elektron"), neu = farbe("stern-n"), pr = farbe("hr-m");
      function teilchen(x2, y2, r2, f) {
        var g = c.createRadialGradient(x2 - r2 * 0.35, y2 - r2 * 0.35, 0, x2, y2, r2);
        g.addColorStop(0, rgba(mische(f, WEISS, 0.55)));
        g.addColorStop(1, rgba(mische(f, SCHWARZ, 0.25)));
        c.fillStyle = g;
        c.beginPath(); c.arc(x2, y2, r2, 0, 2 * Math.PI); c.fill();
      }
      function pfeilchen(x2, y2, w, l) {
        c.strokeStyle = rgba(el, 0.85); c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + l * Math.cos(w), y2 + l * Math.sin(w)); c.stroke();
        var ex = x2 + l * Math.cos(w), ey = y2 + l * Math.sin(w);
        c.beginPath(); c.moveTo(ex, ey);
        c.lineTo(ex - 3.5 * Math.cos(w - 0.5), ey - 3.5 * Math.sin(w - 0.5));
        c.lineTo(ex - 3.5 * Math.cos(w + 0.5), ey - 3.5 * Math.sin(w + 0.5));
        c.closePath(); c.fillStyle = rgba(el, 0.85); c.fill();
      }
      if (p.loch) {
        c.fillStyle = rgba(farbe("loch")); c.fill();
        c.restore();
        c.strokeStyle = rgba(farbe("stern-ring"), 0.8); c.lineWidth = 1.5;
        c.beginPath(); c.arc(lx, ly, rl, 0, 2 * Math.PI); c.stroke();
        schrift(c, "600 11px", rgba(text), "nichts zu sehen", lx, ly + 4, "center", null);
        unterschrift("Kein Licht dringt heraus");
        return;
      }
      if (be === 0) {
        /* heißes Gas: wenige Kerne, Elektronen fliegen frei */
        for (j = 0; j < 14; j++) {
          x = lx + (zr() * 2 - 1) * rl; y = ly + (zr() * 2 - 1) * rl;
          teilchen(x, y, rl * 0.075, pr);
        }
        for (j = 0; j < 22; j++) {
          x = lx + (zr() * 2 - 1) * rl; y = ly + (zr() * 2 - 1) * rl;
          var w0 = zr() * 2 * Math.PI;
          c.fillStyle = rgba(el); c.beginPath(); c.arc(x, y, 1.6, 0, 2 * Math.PI); c.fill();
          pfeilchen(x, y, w0, rl * 0.12);
        }
      } else if (be <= 2) {
        /* entartet: Kerngitter, Elektronen dicht und schnell */
        var a = rl * 0.34, eingefangen = be === 2 ? glatt(2.5e6, 4e4, p.R) : 0;
        for (var ix = -3; ix <= 3; ix++) for (var iy = -3; iy <= 3; iy++) {
          x = lx + ix * a + (iy % 2 ? a / 2 : 0); y = ly + iy * a * 0.87;
          teilchen(x, y, rl * 0.075, zr() < eingefangen ? neu : kern);
        }
        var anz = Math.round(36 * (1 - 0.8 * eingefangen)), lang = rl * (0.06 + 0.3 * p.ve);
        for (j = 0; j < anz; j++) {
          x = lx + (zr() * 2 - 1) * rl; y = ly + (zr() * 2 - 1) * rl;
          c.fillStyle = rgba(el); c.beginPath(); c.arc(x, y, 1.5, 0, 2 * Math.PI); c.fill();
          pfeilchen(x, y, zr() * 2 * Math.PI, lang);
        }
      } else {
        /* Neutronen dicht gepackt, wenige Protonen */
        var a2 = rl * 0.2;
        for (var jx = -6; jx <= 6; jx++) for (var jy = -6; jy <= 6; jy++) {
          x = lx + jx * a2 + (jy % 2 ? a2 / 2 : 0); y = ly + jy * a2 * 0.87;
          teilchen(x, y, a2 * 0.52, zr() < 0.08 ? pr : neu);
        }
      }
      c.restore();
      c.strokeStyle = rgba(schwach, 0.7); c.lineWidth = 1.2;
      c.beginPath(); c.arc(lx, ly, rl, 0, 2 * Math.PI); c.stroke();
      unterschrift(be === 0 ? "heißes Gas" : be === 1 ? "Elektronen " + zahl(p.ve * 100, 0) + " % von c" :
        be === 2 ? "Elektronen werden eingefangen" : "Neutronen, dicht an dicht");
      function unterschrift(t) { schrift(c, "500 11px", rgba(text), t, lx, ly + rl + 16, "center", himmel); }
    }

    /* Skala der Radien unten, mit Bereichen und Marken */
    function skala(c, R, B, H, skalaH, schmal, text, schwach, himmel, linie) {
      var xl = 18, xr = B - 18, y = H - skalaH + 32;
      var X = function (r) { return xl + (lg(R_SONNE) - lg(r)) / (lg(R_SONNE) - LMIN) * (xr - xl); };
      c.fillStyle = rgba(mische(himmel, SCHWARZ, 0.3));
      c.fillRect(0, H - skalaH, B, skalaH);
      c.strokeStyle = rgba(linie, 2); c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, H - skalaH + 0.5); c.lineTo(B, H - skalaH + 0.5); c.stroke();
      /* Bänder der stabilen Sternleichen */
      [[1.2e7, 3e6, "hr-a", "WEISSE ZWERGE"], [1.4e4, 1.0e4, "stern-n", schmal ? "" : "NEUTRONENSTERNE"], [RS, Math.pow(10, LMIN), "stern-ring", ""]]
        .forEach(function (b) {
          var x1 = X(b[0]), x2 = X(b[1]);
          c.fillStyle = rgba(farbe(b[2]), 0.5);
          c.fillRect(x1, y - 4, Math.max(x2 - x1, 3), 8);
          if (b[3]) schrift(c, "700 10px", rgba(mische(farbe(b[2]), WEISS, 0.3), 0.95), b[3], (x1 + x2) / 2, y - 12, "center", null);
        });
      c.strokeStyle = rgba(schwach, 0.8); c.lineWidth = 1;
      c.beginPath(); c.moveTo(xl, y); c.lineTo(xr, y); c.stroke();
      var marken = [[R_SONNE, "Sonne"], [R_JUPITER, "Jupiter"], [R_ERDE, "Erde"], [R_NS, "12 km"], [RS, "2,95 km"]];
      if (schmal) marken = [[R_SONNE, "Sonne"], [R_ERDE, "Erde"], [RS, "2,95 km"]];
      marken.forEach(function (m, j) {
        var x = X(m[0]);
        c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y + 6); c.stroke();
        var anker = j === 0 ? "left" : j === marken.length - 1 ? "right" : "center";
        schrift(c, "500 11px", rgba(schwach), m[1], anker === "left" ? x - 2 : anker === "right" ? x + 2 : x, y + 21, anker, null);
      });
      /* Zeiger */
      var xz = X(Math.max(R, Math.pow(10, LMIN)));
      c.fillStyle = rgba(farbe("hr-titel"));
      c.beginPath(); c.moveTo(xz, y - 7); c.lineTo(xz - 6, y - 17); c.lineTo(xz + 6, y - 17); c.closePath(); c.fill();
      c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 2;
      c.beginPath(); c.moveTo(xz, y - 7); c.lineTo(xz, y + 7); c.stroke();
      schrift(c, "700 10px", rgba(schwach), "RADIUS", xl, y - 12, "left", null);
      for (var e = 8; e >= 3; e--) {
        var xe = X(Math.pow(10, e));
        c.strokeStyle = rgba(schwach, 0.5);
        c.beginPath(); c.moveTo(xe, y - 3); c.lineTo(xe, y + 3); c.stroke();
      }
      void text;
    }

    /* Ziehen auf der Skala */
    var ziehen = false;
    function ausZeiger(ev) {
      var r = bild.canvas.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      var skalaH = bild.b < 520 ? 62 : 66;
      return { x: x, imBand: y > bild.h - skalaH };
    }
    function setzeAusX(x) {
      var xl = 18, xr = bild.b - 18;
      var lr = lg(R_SONNE) - (x - xl) / (xr - xl) * (lg(R_SONNE) - LMIN);
      stopp();
      z.w = wVon(Math.pow(10, lr));
      zeigen();
    }
    bild.canvas.addEventListener("pointerdown", function (ev) {
      var q = ausZeiger(ev);
      if (!q.imBand) return;
      ziehen = true;
      bild.canvas.setPointerCapture(ev.pointerId);
      setzeAusX(q.x);
    });
    bild.canvas.addEventListener("pointermove", function (ev) { if (ziehen) setzeAusX(ausZeiger(ev).x); });
    bild.canvas.addEventListener("pointerup", function () { ziehen = false; });
    bild.canvas.addEventListener("pointercancel", function () { ziehen = false; });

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

  I.modell("sonnenpresse", sonnenpresse);
})(window.Interaktiv);
