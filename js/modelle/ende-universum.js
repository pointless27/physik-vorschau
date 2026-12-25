/* =========================================================================
   Modell der Seite „Wie das Universum endet“ (themen/astrophysik/ende-universum.html)

   endzeit: Zeitraffer bis ans Ende des Universums, zwei Fälle.

   Fall 0 „Ewige Ausdehnung“: x = log10(Zeit ab heute in Jahren), 9 … 106.
     - Skalenfaktor (flaches Universum, Ω_m = 0,315, H0 = 67,4 km/s/Mpc):
       a = (Ω_m/Ω_Λ)^(1/3) · sinh^(2/3)(1,5 √Ω_Λ H0 t), daraus Hintergrundstrahlung
       T = 2,725 K / a, nach unten begrenzt durch die Horizonttemperatur
       ħH/(2πk) = 2,2e-30 K.
     - Sterne: Massen nach Kroupa (0,08 … 2 Sonnenmassen), Lebensdauer
       1e10 a · M^(-2,8) (Sonne 1e10, kleinste Rote Zwerge 1,2e13 Jahre).
     - Weißer Zwerg mit 0,6 Sonnenmassen bei Protonenzerfall (Annahme 1e37 a):
       M = M0 exp(-t/1e37 a), Radius nach R ∝ M^(1/3) / (1 + (M/M_m)^(2/3)),
       Leistung M c²/1e37 a = 340 W am Anfang.
     - Schwarze Löcher: Lebensdauer 2,1e67 a · M³, M(t) = M0 (1 - t/T)^(1/3).
   Fall 1 „Großer Riss“: y = log10(Sekunden bis zum Riss), 16,85 … -18, w = -1,5.
     - gebundenes System mit Umlaufzeit P zerreißt bei t = 0,281 P
       (Caldwell, Kamionkowski, Weinberg 2003), danach Abstand ∝ t^(-4/3)
       wie der Skalenfaktor.
   Nur schematisch: Lage und Zahl der Sterne, Verlauf der Galaxien-
   Verschmelzung (Zeitraum 3,5 bis 10 Mrd. Jahre nach arXiv 2612.10982), Zeitpunkte der Blitze durch Braune Zwerge, Größen der Bilder.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  var JAHR = 3.15576e7;                    // Sekunden
  var T_E = 17.53;                         // Mrd. Jahre: 1/(H0 √Ω_Λ)
  var ALTER = 13.79;                       // Mrd. Jahre
  var REISS = 0.2807;                      // √(2·3,5)/(6π·0,5)

  /* Fahrplan der Zeitreise: [von, bis, Sekunden]. In ruhigen Zeiten schneller. */
  var PLAN = [
    [[9, 14.2, 13], [14.2, 18.5, 5], [18.5, 21, 5], [21, 33, 3], [33, 40, 7],
     [40, 66, 5], [66, 72, 4], [72, 88, 3], [88, 101.4, 8], [101.4, 106, 3]],
    [[16.85, 14.3, 9], [14.3, 9.7, 3], [9.7, 5.7, 10], [5.7, 3.7, 2], [3.7, 1.9, 7],
     [1.9, -14.8, 4], [-14.8, -18, 6]]
  ];

  function dauer(plan) { return plan.reduce(function (s, p) { return s + p[2]; }, 0); }
  function ort(plan, s) {
    for (var i = 0; i < plan.length; i++) {
      var p = plan[i];
      if (s <= p[2] || i === plan.length - 1) return p[0] + (p[1] - p[0]) * begrenze(s / p[2], 0, 1);
      s -= p[2];
    }
  }
  function tempo(plan, s) {
    for (var i = 0; i < plan.length; i++) {
      if (s < plan[i][2]) return Math.abs(plan[i][1] - plan[i][0]) / plan[i][2];
      s -= plan[i][2];
    }
    return 0;
  }

  function glatt(x, a, b) { var u = begrenze((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }
  /* sichtbar zwischen a und d, dazwischen weich ein- und ausgeblendet */
  function fenster(x, a, b, c, d) { return glatt(x, a, b) * (1 - glatt(x, c, d)); }

  function lgA(x) {                         // log10 des Skalenfaktors nach 10^x Jahren
    var u = 1.5 * (ALTER + Math.pow(10, Math.min(x, 200) - 9)) / T_E;
    var lgSinh = u > 20 ? (u - Math.LN2) / Math.LN10 : Math.log(Math.sinh(u)) / Math.LN10;
    return (Math.log(0.315 / 0.685) / Math.LN10) / 3 + lgSinh * 2 / 3;
  }

  /* Zehnerpotenzen stehen im Text als „10^25“; setzeText macht daraus <sup> */
  function setzeText(el, t) {
    if (el.dataset.text === t) return;
    el.dataset.text = t; el.textContent = "";
    t.split(/\^(−?\d+)/).forEach(function (stueck, i) {
      if (i % 2) { var s = document.createElement("sup"); s.textContent = stueck; el.append(s); }
      else if (stueck) el.append(stueck);
    });
  }
  function hoch(n) { return "^" + String(n).replace("-", "−"); }

  var STUFEN = [[1e12, "Billion", "Billionen"], [1e9, "Milliarde", "Milliarden"], [1e6, "Million", "Millionen"], [1e3, "Tausend", "Tausend"]];
  function rund(v) { return v < 10 ? zahl(v, v < 9.95 && Math.abs(v - Math.round(v)) > 0.05 ? 1 : 0) : String(v < 100 ? Math.round(v) : Math.round(v / 10) * 10); }
  function worte(v) {
    for (var i = 0; i < STUFEN.length; i++) {
      if (v >= STUFEN[i][0]) {
        var r = rund(v / STUFEN[i][0]);
        return r + " " + (r === "1" ? STUFEN[i][1] : STUFEN[i][2]);
      }
    }
    return rund(v);
  }
  function zeitWort(x) {                    // „in …“ ab heute
    if (x < 14.95) return worte(Math.pow(10, x)) + " Jahre";
    return "10" + hoch(Math.round(x)) + " Jahre";
  }
  function restWort(y) {                    // Zeit bis zum Riss
    var s = Math.pow(10, y);
    if (s >= 2 * JAHR) return worte(s / JAHR) + " Jahre";
    if (s >= 2 * 86400) return rund(s / 86400) + " Tage";
    if (s >= 7200) return rund(s / 3600) + " Stunden";
    if (s >= 120) return rund(s / 60) + " Minuten";
    if (s >= 1) return rund(s) + " Sekunden";
    return "10" + hoch(Math.round(y)) + " Sekunden";
  }

  /* ---- feste Zufallsbilder ---- */
  var w = zufall(20261222);
  function gauss() { return Math.sqrt(-2 * Math.log(1 - w() * 0.9999)) * Math.cos(2 * Math.PI * w()); }
  function masse() {                        // Kroupa: M^-1,3 bis 0,5, dann M^-2,3
    for (;;) {
      var m = 0.08 * Math.pow(2 / 0.08, w());   // log-gleichverteilt, dann verwerfen
      var g = m < 0.5 ? Math.pow(m / 0.08, -0.3) : Math.pow(0.5 / 0.08, -0.3) * Math.pow(m / 0.5, -1.3);
      if (w() < g) return m;
    }
  }

  var STERNE = [], i;
  for (i = 0; i < 1000; i++) {
    var arm = i % 2, r = 0.06 + 0.94 * Math.pow(w(), 0.75), phi = arm * Math.PI + 4.2 * Math.log(r + 0.25) + gauss() * 0.3;
    var bauch = w() < 0.22;
    if (bauch) { r = Math.abs(gauss()) * 0.11; phi = 2 * Math.PI * w(); }
    var m = masse(), lebt = 10 - 2.8 * Math.log(m) / Math.LN10;
    var spaeter = w() < 0.18, geburt = spaeter ? 9 + 4.6 * w() : 0;
    if (!spaeter && m > 1) { lebt = 9 + w() * 0.9; }                // schon halb verbraucht
    var ende = spaeter ? Math.log(Math.pow(10, geburt) + Math.pow(10, lebt)) / Math.LN10 : lebt;
    STERNE.push({
      zwei: i % 5 < 2,                                              // gehört zu Andromeda
      sx: r * Math.cos(phi), sy: r * Math.sin(phi), r: r,
      ex: gauss() * 0.3, ey: gauss() * 0.24, m: m, geburt: geburt, ende: ende,
      flucht: 18.7 + 1.5 * w(), bleibt: w() < 0.07, winkel: 2 * Math.PI * w()
    });
  }
  /* Drei späte Rote Zwerge (0,08 Sonnenmassen) aus dem letzten Gas: So erlischt
     der letzte Stern nach rund 100 Billionen Jahren (10^14) wie im Text. */
  [13.55, 13.75, 13.94].forEach(function (geb, k) {
    var s = STERNE[k * 7 + 1], lebt = 10 - 2.8 * Math.log(0.08) / Math.LN10;
    s.m = 0.08; s.geburt = geb;
    s.ende = Math.log(Math.pow(10, geb) + Math.pow(10, lebt)) / Math.LN10;
  });
  var START = STERNE.filter(function (s) { return s.geburt <= 9 && s.ende > 9; }).length;
  function leuchtende(x) {
    var n = 0;
    STERNE.forEach(function (s) { if (s.geburt <= x && s.ende > x) n++; });
    return n / START;
  }

  var FERNE = [];
  for (i = 0; i < 46; i++) FERNE.push({ r: 0.5 + 1.5 * Math.sqrt(w()), w: 2 * Math.PI * w(), g: 2.5 + 4 * w(), n: 0.35 + 0.6 * w(), d: Math.PI * w(), art: w() });
  var BLITZE = [];
  for (i = 0; i < 12; i++) BLITZE.push({ x: 14.4 + i * 0.36, ex: gauss() * 0.28, ey: gauss() * 0.22 });
  var FUNKEN = [];
  for (i = 0; i < 240; i++) FUNKEN.push({ a: 2 * Math.PI * w(), r: Math.sqrt(w()), t: w() });
  var SCHERBEN = [];
  for (i = 0; i < 520; i++) {
    var rr = Math.sqrt((i + 0.5) / 520), ww = i * 2.39996;
    var land = Math.sin(ww * 2 + rr * 5) + Math.sin(rr * 9 - ww * 3) + 0.4 * Math.cos(ww * 5) > 0.75;
    SCHERBEN.push({ x: rr * Math.cos(ww), y: rr * Math.sin(ww), r: rr, land: land, v: 0.75 + 0.5 * w(), g: 0.8 + 0.5 * w() });
  }
  var PLANETEN = [                          // Name, Abstand AE, Umlaufzeit in Jahren, Farbe, Größe
    ["Merkur", 0.387, 0.241, "stern-fe", 2.4], ["Venus", 0.723, 0.615, "hr-g", 3.4],
    ["Erde", 1, 1, "hr-b", 3.6], ["Mars", 1.524, 1.881, "hr-m", 2.8],
    ["Jupiter", 5.203, 11.86, "hr-k", 7], ["Saturn", 9.537, 29.45, "stern-he", 6],
    ["Uranus", 19.19, 84.0, "stern-nebel-1", 4.8], ["Neptun", 30.07, 164.8, "stern-h", 4.8]
  ].map(function (p, k) {
    return { name: p[0], a: p[1], yd: Math.log(REISS * p[2] * JAHR) / Math.LN10, farbe: p[3], g: p[4], w: 0.9 + k * 2.1 };
  });
  var Y_ERDE = Math.log(REISS * 84.4 * 60) / Math.LN10;     // Umlauf knapp über dem Boden: 84 min
  var Y_ATOM = Math.log(REISS * 1.52e-16) / Math.LN10;      // Elektron im Wasserstoffatom

  function weg(yd, y) { return y >= yd ? 1 : Math.pow(10, (yd - y) * 4 / 3); }   // Abstand ∝ a

  var LOECHER = [
    { m: 10, name: "10 Sonnenmassen", kurz: "10", g: 0.055 },
    { m: 1e8, name: "100 Millionen", kurz: "100 Mio.", g: 0.1 },
    { m: 1e11, name: "100 Milliarden", kurz: "100 Mrd.", g: 0.165 }
  ];
  LOECHER.forEach(function (l) { l.x = Math.log(2.1e67) / Math.LN10 + 3 * Math.log(l.m) / Math.LN10; });

  function sternFarbe(m) {
    return farbe(m > 1.4 ? "hr-a" : m > 1.05 ? "hr-f" : m > 0.8 ? "hr-g" : m > 0.5 ? "hr-k" : "hr-m");
  }

  /* ===================================================================== */
  function endzeit(fig) {
    var z = { fall: 0, s: 0, spielt: false, zerfall: true };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Ende:", "Ende des Universums wählen",
      ["Ewige Ausdehnung", "Großer Riss"], function (i) { z.fall = i; z.s = 0; z.spielt = false; markiere(wahl, i); alles(); });
    markiere(wahl, 0);
    var protonen = auswahl(teil.bedienung, "Protonen:", "Zerfallen Protonen?",
      ["zerfallen", "halten ewig"], function (i) { z.zerfall = i === 0; markiere(protonen, i); alles(); });
    markiere(protonen, 0);

    var bild = leinwand(teil.buehne, "eu-buehne",
      "Zeitraffer bis zum Ende des Universums: Sterne verlöschen, Galaxien lösen sich auf, Schwarze Löcher verdampfen",
      function (b) { return b < 560 ? Math.round(b * 1.12) : begrenze(b * 0.62, 380, 540); },
      function () { malen(); });

    var schieber = regler(teil.regler, {
      name: "Zeit", min: 0, max: 1000, schritt: 1, wert: 0,
      anzeige: function () { return zeitText(); }
    }, function (v) { z.s = v / 1000 * dauer(PLAN[z.fall]); z.spielt = false; anzeigen(); malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      var ende = dauer(PLAN[z.fall]);
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.s >= ende) z.s = 0;
      if (wenigBewegung) { z.s = ende; alles(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { z.s = 0; z.spielt = false; alles(); });

    var werte = werteLeiste(teil.bedienung, [["t", "Zeit ab heute"], ["k", "Hintergrundstrahlung"], ["n", "Sterne, die leuchten"], ["v", "Zeitraffer"]]);
    var riss = werteLeiste(teil.bedienung, [["t", "Zeit bis zum Riss"], ["k", "Hintergrundstrahlung"], ["n", "Abstand ferner Galaxien"], ["v", "Zeitraffer"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      var ende = dauer(PLAN[z.fall]);
      z.s = Math.min(ende, z.s + dt);
      if (z.s >= ende) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function wo() { return ort(PLAN[z.fall], z.s); }
    function zeitText() {
      if (!schieber && z.s === 0 && z.fall === 0) return "in 1 Milliarde Jahren";
      var x = wo();
      if (z.fall === 1) return "noch " + restWort(x).replace("^", " hoch ");
      return x < 14.95 ? "in " + worte(Math.pow(10, x)) + " Jahren" : "in 10 hoch " + Math.round(x) + " Jahren";
    }
    function kelvin(lgT) {
      if (lgT > -2) return zahl(Math.pow(10, lgT), lgT > 0 ? 1 : 2) + " K";
      return "10" + hoch(Math.round(lgT)) + " K";
    }

    /* ---- Text ---- */
    function satz() {
      var x = wo(), am = z.s === 0;
      if (z.fall === 0) {
        if (am) return "Unsere Milchstraße (links) und Andromeda in einer Milliarde Jahren. Drück auf „Abspielen“.";
        if (x < 9.57) return "Die Sonne wird heller, auf der Erde sind die Ozeane verdampft. Im Hintergrund entfernen sich die fernen Galaxien.";
        if (x < 10.1) return "Milchstraße und Andromeda verschmelzen. Etwa zur selben Zeit bläht sich die Sonne zum Roten Riesen auf und endet als Weißer Zwerg.";
        if (x < 11.3) return "Die Ausdehnung trägt alle fremden Galaxien fort. Ihr Licht wird röter und schwächer, bis der Himmel leer ist.";
        if (x < 12.6) return "Gelbe und orange Sterne sind verloschen. Fast nur Rote Zwerge leuchten noch.";
        if (x < 14.05) return "Das Gas für neue Sterne geht aus. Die letzten Roten Zwerge verbrauchen ihren Wasserstoff.";
        if (x < 18.6) return "Sternleichen treiben durch die dunkle Galaxie. Ab und zu stoßen zwei Braune Zwerge zusammen und zünden einen neuen Roten Zwerg.";
        if (x < 20.6) return "Die Galaxie löst sich auf: Begegnungen schleudern die meisten Sternleichen hinaus, der Rest fällt ins Schwarze Loch in der Mitte.";
        if (!z.zerfall && x < 40) return "Ein erkalteter Weißer Zwerg, allein in seinem Horizont. Ohne Protonenzerfall bleibt er, wie er ist.";
        if (x < 35) return "Ein erkalteter Weißer Zwerg. Die Blitze sind zerfallende Protonen. Sie heizen ihn mit 340 Watt, so stark wie ein Küchenmixer.";
        if (x < 38.6) return "Die Protonen werden weniger. Der Zwerg verliert Masse und bläht sich dabei zuerst auf, weil die Schwerkraft nachlässt.";
        if (x < 40) return "Der letzte Rest zerstrahlt. Feste Materie gibt es nicht mehr.";
        if (x < 69.5) return z.zerfall ? "Nur Schwarze Löcher sind übrig. Sie strahlen so schwach, dass man ihnen nichts ansieht." : "Schwarze Löcher und kalte Sternleichen sind übrig. An den Löchern ändert sich lange nichts Sichtbares.";
        if (x < 71.5) return "Die leichten Schwarzen Löcher aus Sternen verdampfen. Am Ende wird jedes heiß und verschwindet in einem Blitz.";
        if (x < 90.5) return "Jetzt gibt es nur noch die Riesen aus den Zentren der Galaxien.";
        if (x < 93) return "Das Schwarze Loch aus Milchstraße und Andromeda verdampft (hier mit 100 Millionen Sonnenmassen angenommen).";
        if (x < 99.6) return "Ein letztes Schwarzes Loch mit 100 Milliarden Sonnenmassen hält noch durch.";
        if (x < 101.6) return "Nach 10^100 Jahren verdampft das letzte Schwarze Loch. Sein Blitz ist das letzte helle Ereignis.";
        return z.zerfall ? "Es bleiben Strahlung, Neutrinos und einzelne Elektronen und Positronen, unvorstellbar weit voneinander entfernt."
          : "Es bleiben Strahlung und kalte Kugeln aus Materie. Nach etwa 10^1500 Jahren wären sie zu Eisen geworden.";
      }
      if (am) return "Angenommen, die Dunkle Energie wird immer dichter (w = −1,5). Dann bleiben ab heute 23 Milliarden Jahre. Hier sind noch gut zwei Milliarden übrig.";
      if (x > 15.65) return "Der Raum dehnt sich immer schneller. Rund eine Milliarde Jahre vor dem Ende sind alle Galaxienhaufen zerrissen.";
      if (x > 14.3) return "Rund 60 Millionen Jahre vor dem Ende löst sich die Milchstraße auf, außen zuerst.";
      if (x > 9.4) return "Einzelne Sterne treiben mit ihren Planeten durch die Leere. Noch hält das Sonnensystem.";
      if (x > 7.0) return "Ein Planet nach dem anderen reißt sich los, Neptun zuerst.";
      if (x > 5.7) return "Gut drei Monate vor dem Ende hat die Sonne auch die Erde verloren.";
      if (x > Y_ERDE) return "Die Erde treibt allein. Ihre eigene Schwerkraft hält sie noch zusammen.";
      if (x > 1.9) return "Knapp 24 Minuten vor dem Ende gewinnt die Dunkle Energie auch gegen die Schwerkraft der Erde. Sie zerfällt in Trümmer.";
      if (x > -14.8) return "Trümmer, Steine, Staubkörner: Alles wird in immer kleinere Stücke gerissen.";
      if (x > Y_ATOM) return "Ein einzelnes Wasserstoffatom, gehalten von der elektrischen Anziehung.";
      return "Auch das Atom ist zerrissen. Einen Augenblick später wird der Abstand zwischen allen Dingen unendlich groß.";
    }

    function anzeigen() {
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      schieber.setze(Math.round(z.s / dauer(PLAN[z.fall]) * 1000));
      protonen[0].parentNode.style.display = z.fall ? "none" : "";
      werte.t.closest("dl").style.display = z.fall ? "none" : "";
      riss.t.closest("dl").style.display = z.fall ? "" : "none";
      var x = wo(), feld = z.fall ? riss : werte, v = tempo(PLAN[z.fall], z.s);
      var faktor = Math.pow(10, v);
      setzeText(feld.v, !v ? "am Ziel" : "je Sekunde " + (z.fall ? "÷ " : "× ") + (faktor < 1000 ? rund(faktor) : "10" + hoch(Math.round(v))));
      if (z.fall === 0) {
        setzeText(feld.t, zeitWort(x));
        setzeText(feld.k, kelvin(Math.max(Math.log(2.725) / Math.LN10 - lgA(x), -29.66)));
        var n = leuchtende(x) * 100;
        setzeText(feld.n, n === 0 ? "keine" : n < 1 ? "unter 1 %" : zahl(Math.min(n, 100), 0) + " %");
      } else {
        var lga = -4 / 3 * Math.log(0.75 * Math.pow(10, x) / (T_E * 1e9 * JAHR)) / Math.LN10;
        setzeText(feld.t, restWort(x));
        setzeText(feld.k, kelvin(Math.log(2.725) / Math.LN10 - lga));
        setzeText(feld.n, "× " + (lga < 3 ? rund(Math.pow(10, lga)) : "10" + hoch(Math.round(lga))));
      }
      var t = satz();
      setzeText(teil.status, t);
    }
    function alles() { anzeigen(); malen(); }

    /* ---- Zeichnen ---- */
    function punkt(c, x, y, r, f, a) {
      if (a <= 0.004) return;
      c.fillStyle = rgba(f, a);
      c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    }
    function glanz(c, x, y, r, f, a) {
      if (a <= 0.004 || r <= 0) return;
      var g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(f, a)); g.addColorStop(0.35, rgba(f, a * 0.35)); g.addColorStop(1, rgba(f, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    }
    function schrift(c, t, x, y, gr, f, a, anker, fett) {
      if (a <= 0.004) return;
      var normal = (fett ? "600 " : "") + gr + "px Inter, sans-serif";
      var klein = (fett ? "600 " : "") + gr * 0.78 + "px Inter, sans-serif";
      c.fillStyle = rgba(f, a);
      // „10^25 s“: Exponent kleiner und höher gesetzt
      var teile = t.split(/\^(−?\d+)/), breite = 0, breiten = teile.map(function (s, i) {
        c.font = i % 2 ? klein : normal;
        var w = c.measureText(s).width; breite += w; return w;
      });
      x -= anker === "center" ? breite / 2 : anker === "right" ? breite : 0;
      c.textAlign = "left";
      teile.forEach(function (s, i) {
        c.font = i % 2 ? klein : normal;
        c.fillText(s, x, i % 2 ? y - gr * 0.38 : y);
        x += breiten[i];
      });
    }

    function ferne(c, mx, my, R, a, sicht) {
      var blau = farbe("hr-a"), rot = farbe("hr-m");
      FERNE.forEach(function (g) {
        var d = g.r * R * 1.05 * a;
        if (d > R * 4) return;
        c.save();
        c.translate(mx + d * Math.cos(g.w), my + d * Math.sin(g.w));
        c.rotate(g.d); c.scale(1, g.n);
        glanz(c, 0, 0, g.g * 1.7, mische(g.art < 0.5 ? blau : farbe("hr-g"), rot, begrenze((a - 1) / 2.5, 0, 1)), sicht * begrenze(1.5 / (a * a), 0, 0.9));
        c.restore();
      });
    }

    function galaxie(c, mx, my, R, x, sicht) {
      var misch = glatt(x, 9.55, 10.0), hell = farbe("hr-text"), eng = bild.b < 560;
      var ax = -0.42, ay = 0.16, bx = 0.62, by = -0.34, n = eng ? 620 : STERNE.length;
      var kern = 1 - glatt(x, 10.5, 13.6), gross = R * (0.62 + 0.2 * misch);
      glanz(c, mx + (ax * (1 - misch)) * R, my + ay * (1 - misch) * R, R * (0.16 + 0.3 * misch), farbe("hr-g"), 0.5 * kern * sicht);
      glanz(c, mx + (bx * (1 - misch)) * R, my + by * (1 - misch) * R, R * 0.19, farbe("hr-g"), 0.5 * kern * (1 - misch) * sicht);
      for (var i = 0; i < n; i++) {
        var s = STERNE[i];
        if (s.geburt > x) continue;
        var kx = s.zwei ? bx : ax, ky = s.zwei ? by : ay, k = s.zwei ? 0.62 : 0.5;
        var sx = kx + k * s.sx, sy = ky + k * (s.zwei ? 0.55 : 0.78) * s.sy;
        // beim Verschmelzen wirbeln die Sterne durcheinander
        var dreh = Math.sin(misch * Math.PI) * 1.4;
        var px = (sx * (1 - misch) + s.ex * misch), py = (sy * (1 - misch) + s.ey * misch);
        var qx = px * Math.cos(dreh) - py * Math.sin(dreh), qy = px * Math.sin(dreh) + py * Math.cos(dreh);
        var sichtbar = sicht;
        if (x > s.flucht) {
          var u = (x - s.flucht) / 1.1;
          if (s.bleibt) { qx *= Math.max(0, 1 - u); qy *= Math.max(0, 1 - u); if (u > 1) continue; }
          else { qx += Math.cos(s.winkel) * u * u * 2.4; qy += Math.sin(s.winkel) * u * u * 2.4; }
        }
        var lx = mx + qx * gross / 0.62, ly = my + qy * gross / 0.62;
        if (s.ende > x) punkt(c, lx, ly, begrenze(0.75 + s.m * 0.9, 0.9, 2.1), sternFarbe(s.m), 0.92 * sichtbar);
        else {
          var kalt = glatt(x, s.ende, s.ende + 2);
          punkt(c, lx, ly, 0.95, mische(farbe("hr-a"), hell, kalt), (0.75 - 0.5 * kalt) * sichtbar);
        }
      }
      BLITZE.forEach(function (b) {
        var a = fenster(x, b.x - 0.05, b.x, b.x + 0.12, b.x + 0.4) * sicht;
        if (a > 0) { glanz(c, mx + b.ex * gross / 0.62, my + b.ey * gross / 0.62, 16, farbe("hr-m"), a); punkt(c, mx + b.ex * gross / 0.62, my + b.ey * gross / 0.62, 1.8, farbe("hr-k"), a); }
      });
      if (x > 11) loch(c, mx, my, R * 0.022 * (1 + 0.5 * glatt(x, 19, 20.5)), glatt(x, 13.5, 15) * sicht, 0.55);
      var tx = 1 - glatt(x, 9.5, 9.7);
      schrift(c, "Milchstraße", mx + ax * R, my + (ay + 0.5) * R, 12, farbe("hr-text-schwach"), tx * sicht, "center");
      schrift(c, "Andromeda", mx + bx * R, my + (by + 0.46) * R, 12, farbe("hr-text-schwach"), tx * sicht, "center");
    }

    function loch(c, x, y, r, a, ring) {
      if (a <= 0.004 || r < 0.3) return;
      glanz(c, x, y, r * 1.9, farbe("stern-ring"), 0.35 * a * ring);
      punkt(c, x, y, r, farbe("hr-loch"), a);
      c.strokeStyle = rgba(farbe("stern-ring"), a * ring);
      c.lineWidth = Math.max(1, r * 0.05);
      c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.stroke();
    }

    /* Radius eines kalten Himmelskörpers (Sonnenmassen), grob nach Zapolsky/Salpeter */
    function kalterRadius(m) { var mm = 0.002; return Math.pow(m, 1 / 3) / (1 + Math.pow(m / mm, 2 / 3)); }

    function zwerg(c, mx, my, R, x, sicht) {
      if (sicht <= 0.004) return;
      var rest = z.zerfall ? Math.exp(-Math.pow(10, Math.min(x, 41) - 37)) : 1;
      var r = R * 0.15 * kalterRadius(0.6 * rest) / kalterRadius(0.6);
      if (r < 0.4) return;
      var g = c.createRadialGradient(mx - r * 0.35, my - r * 0.4, r * 0.1, mx, my, r);
      var ton = farbe("stern-fe"), nacht = farbe("hr-himmel"), dicht = begrenze(0.3 + rest, 0, 1);
      g.addColorStop(0, rgba(mische(nacht, ton, 0.62), sicht * dicht));
      g.addColorStop(1, rgba(mische(nacht, ton, 0.2), sicht * dicht));
      c.fillStyle = g;
      c.beginPath(); c.arc(mx, my, r, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = rgba(ton, 0.45 * sicht); c.lineWidth = 1; c.stroke();
      if (z.zerfall) {
        FUNKEN.forEach(function (f, i) {
          var u = z.s * 1.6 + f.t; u -= Math.floor(u);
          if ((i * 7 + Math.floor(z.s * 1.6 + f.t) * 31) % 240 > 46 * Math.pow(rest, 0.4) + 2) return;
          glanz(c, mx + f.r * r * Math.cos(f.a), my + f.r * r * Math.sin(f.a), 3 + 5 * u, farbe("stern-glut"), sicht * (1 - u));
        });
      }
      var eng = bild.b < 560;
      schrift(c, "Weißer Zwerg, 0,6 Sonnenmassen am Anfang", mx, my + R * 0.62, eng ? 11 : 12, farbe("hr-text-schwach"), sicht, "center");
      if (z.zerfall) {
        var watt = 340 * rest;
        schrift(c, "leuchtet mit " + (watt >= 1 ? zahl(watt, 0) + " Watt" : "weniger als 1 Watt"), mx, my + R * 0.62 + 17, eng ? 11 : 12, farbe("hr-titel"), sicht, "center");
      }
    }

    function loecher(c, mx, my, R, x, sicht) {
      if (sicht <= 0.004) return;
      var b = bild.b, eng = b < 560, orte = eng ? [0.14, 0.41, 0.76] : [0.2, 0.44, 0.76];
      LOECHER.forEach(function (l, i) {
        var px = b * orte[i], py = my, m = x >= l.x ? 0 : Math.pow(1 - Math.pow(10, x - l.x), 1 / 3);
        var r = Math.min(b * 0.9, R * 2.1) * l.g;
        if (m > 0) {
          glanz(c, px, py, r * m * 1.5 + 14, farbe("stern-glut"), sicht * 0.9 * glatt(x, l.x - 0.25, l.x));
          loch(c, px, py, r * m, sicht, 0.9);
        }
        var u = (x - l.x) / 1.3;
        if (u >= 0 && u < 1) {
          glanz(c, px, py, R * (0.25 + 1.3 * Math.sqrt(u)), farbe("stern-sn-1"), sicht * (1 - u) * (1 - u));
          punkt(c, px, py, 4 * (1 - u), farbe("stern-sn-1"), sicht * (1 - u));
        }
        var a = sicht * (1 - glatt(x, l.x - 0.1, l.x + 0.5));
        schrift(c, eng ? l.kurz : l.name, px, my + R * 0.66, eng ? 11 : 12, farbe("hr-text-schwach"), a, "center");
        if (!eng) schrift(c, i ? "Sonnenmassen" : "", px, my + R * 0.66 + 16, 12, farbe("hr-text-schwach"), a, "center");
      });
      if (eng) schrift(c, "Sonnenmassen", mx, my + R * 0.66 + 16, 11, farbe("hr-text-schwach"), sicht * (1 - glatt(x, 99.6, 100.6)), "center");
    }

    function leere(c, mx, my, R, a) {        // letzte Strahlung: Wellen, fast so lang wie das Bild
      if (a <= 0.004) return;
      c.lineWidth = 1.2;
      for (var k = 0; k < 3; k++) {
        c.strokeStyle = rgba(farbe(k === 1 ? "hr-m" : "hr-spur-glanz"), 0.3 * a);
        c.beginPath();
        for (var px = 0; px <= bild.b; px += 6) {
          var y = my + (k - 1) * R * 0.5 + R * 0.12 * Math.sin(px / bild.b * (3.2 + k) + k * 2 + z.s * 0.25);
          if (px) c.lineTo(px, y); else c.moveTo(px, y);
        }
        c.stroke();
      }
    }

    function sonnensystem(c, mx, my, R, y, sicht) {
      if (sicht <= 0.004) return;
      glanz(c, mx, my, R * 0.16, farbe("hr-titel"), sicht);
      punkt(c, mx, my, R * 0.035, farbe("stern-glut"), sicht);
      PLANETEN.forEach(function (p) {
        var r0 = R * (0.12 + 0.86 * Math.pow(p.a / 30.07, 0.42));
        var frei = weg(p.yd, y), d = r0 * frei, wk = p.w + (10.5 - Math.max(y, p.yd)) * 1.6 / Math.pow(p.a, 0.35);
        if (frei <= 1) {
          c.strokeStyle = rgba(farbe("hr-linie"), 1.3 * sicht); c.lineWidth = 1;
          c.beginPath(); c.arc(mx, my, r0, 0, 2 * Math.PI); c.stroke();
        }
        if (d > R * 6) return;
        var px = mx + d * Math.cos(wk), py = my + d * Math.sin(wk);
        if (frei > 1) {
          c.strokeStyle = rgba(farbe(p.farbe), 0.4 * sicht); c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(mx + r0 * Math.cos(wk), my + r0 * Math.sin(wk)); c.lineTo(px, py); c.stroke();
        }
        punkt(c, px, py, p.g, farbe(p.farbe), sicht);
        if (p.a > 4 || p.name === "Erde") schrift(c, p.name, px + p.g + 4, py + 4, 11, farbe("hr-text-schwach"), sicht);
      });
    }

    function erde(c, mx, my, R, y, sicht) {
      if (sicht <= 0.004) return;
      var f = weg(Y_ERDE, y), r = R * 0.46, offen = begrenze((f - 1) / 2.5, 0, 1);
      glanz(c, mx, my, r * 1.25, farbe("hr-b"), 0.35 * sicht * (1 - offen));
      if (f > 1) glanz(c, mx, my, r * (0.9 + 0.5 * offen), farbe("hr-m"), sicht * 0.9 * (1 - glatt(y, 2.6, 1.9)) );
      c.save();
      if (f <= 1) { c.beginPath(); c.arc(mx, my, r, 0, 2 * Math.PI); c.clip(); }
      SCHERBEN.forEach(function (s) {
        var d = 1 + (f - 1) * s.v, px = mx + s.x * r * d, py = my + s.y * r * d;
        if (Math.abs(px - mx) > bild.b || Math.abs(py - my) > bild.h) return;
        var grund = s.land ? farbe("hr-leben") : farbe("hr-b");
        var ton = mische(mische(grund, farbe("hr-himmel"), 0.25 + 0.3 * s.r * (s.x + s.y > 0 ? 1 : 0)), farbe("stern-co"), offen * (1 - s.r) );
        punkt(c, px, py, r * 0.062 * s.g * (1 - 0.35 * offen), ton, sicht);
      });
      c.restore();
    }

    function truemmer(c, mx, my, R, y, sicht) {
      if (sicht <= 0.004) return;
      c.lineWidth = 1.3;
      FUNKEN.forEach(function (f, i) {
        var u = f.t + z.s * 0.9; u -= Math.floor(u);
        var d = R * 0.08 + u * u * R * 2.2, l = 3 + u * 26;
        c.strokeStyle = rgba(farbe(i % 3 ? "stern-fe" : "stern-co"), sicht * 0.75 * Math.min(1, u * 5) * (1 - u * 0.4));
        c.beginPath();
        c.moveTo(mx + d * Math.cos(f.a), my + d * Math.sin(f.a));
        c.lineTo(mx + (d + l) * Math.cos(f.a), my + (d + l) * Math.sin(f.a));
        c.stroke();
      });
    }

    function atom(c, mx, my, R, y, sicht) {
      if (sicht <= 0.004) return;
      var f = weg(Y_ATOM, y), r = R * 0.55;
      glanz(c, mx, my, r * 1.1 * Math.min(f, 4), farbe("stern-elektron"), 0.35 * sicht / f);
      FUNKEN.forEach(function (p) {
        var d = r * (0.12 + 0.88 * Math.pow(p.r, 1.6)) * f, wk = p.a + z.s * (y > Y_ATOM ? 0.8 : 0) * (p.t > 0.5 ? 1 : -1);
        if (d < R * 4) punkt(c, mx + d * Math.cos(wk), my + d * Math.sin(wk), 1.4, farbe("stern-elektron"), sicht * 0.8);
      });
      glanz(c, mx, my, 14, farbe("hr-m"), sicht);
      punkt(c, mx, my, 4, farbe("stern-sn-2"), sicht);
      schrift(c, "Wasserstoffatom", mx, my + R * 0.78, 12, farbe("hr-text-schwach"), sicht * (f > 1 ? 0 : 1), "center");
    }

    /* Zeitleiste unten: Epochen über der Zehnerpotenz */
    function leiste(c, b, h, x) {
      var l = 14, r = b - 14, y = h - 34, eng = b < 560;
      var teile = z.fall === 0
        ? [[9, 14, "hr-titel", ""], [14, 40, "stern-fe", eng ? "Leichen" : "Sternleichen"], [40, 100, "stern-one", "Schwarze Löcher"], [100, 106, "hr-linie", ""]]
        : [[17, 14.9, "hr-titel", ""], [14.9, 6.3, "hr-k", eng ? "Planeten" : "Planetensysteme"], [6.3, 3.15, "hr-b", ""], [3.15, -16.4, "stern-fe", "Trümmer und Atome"], [-16.4, -18, "hr-m", ""]];
      var von = teile[0][0], bis = teile[teile.length - 1][1];
      function p(v) { return l + (r - l) * (v - von) / (bis - von); }
      teile.forEach(function (t) {
        c.fillStyle = rgba(farbe(t[2]), t[2] === "hr-linie" ? 1 : 0.7);
        c.fillRect(p(t[0]) + 0.5, y, p(t[1]) - p(t[0]) - 1, 6);
        if (t[3]) schrift(c, t[3], (p(t[0]) + p(t[1])) / 2 + (t[3] === "Leichen" ? 9 : 0), y - 7, 11, farbe("hr-text-schwach"), 1, "center");
      });
      if (z.fall === 0) schrift(c, eng ? "Sterne" : "Sternenzeit", l, y - 7, 11, farbe("hr-titel"), 1);
      (z.fall === 0 ? (eng ? [20, 40, 60, 80, 100] : [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]).map(function (v) { return [v, "10" + hoch(v)]; })
        : [[16.5, eng ? "" : "1 Mrd. J."], [7.5, "1 Jahr"], [eng ? 3.56 : 4.94, eng ? "1 h" : "1 Tag"], [0, "1 s"], [-9, "10^−9 s"], [-15, eng ? "" : "10^−15 s"]])
        .forEach(function (t) {
          if (!t[1]) return;
          c.fillStyle = rgba(farbe("hr-text-schwach"), 0.7); c.fillRect(p(t[0]), y + 6, 1, 4);
          schrift(c, t[1], p(t[0]), y + 22, 10.5, farbe("hr-text-schwach"), 1, "center");
        });
      var m = begrenze(p(x), l, r);
      c.fillStyle = rgba(farbe("hr-text"));
      c.fillRect(m - 1.2, y - 4, 2.4, 14);
      punkt(c, m, y - 5, 3.6, farbe("hr-text"), 1);
    }

    function kopf(c, b, x) {
      var gr = b < 560 ? 26 : 34, hell = farbe("hr-text"), y = gr + 10, sek = z.fall === 1, wort;
      if (sek) {
        schrift(c, "noch", 16, 22, 12, farbe("hr-text-schwach"), 1);
        schrift(c, restWort(x), 16, y + 14, gr * 0.8, hell, 1, "left", true);
        return;
      }
      c.textAlign = "left"; c.fillStyle = rgba(hell); c.font = "600 " + gr + "px Inter, sans-serif";
      c.fillText("10", 16, y + 4);
      var br = c.measureText("10").width;
      c.font = "600 " + Math.round(gr * 0.62) + "px Inter, sans-serif";
      var exp = x < 21 ? zahl(x, 1) : String(Math.round(x));
      c.fillText(exp, 18 + br, y + 4 - gr * 0.42);
      var be = c.measureText(exp).width;
      schrift(c, "Jahre ab heute", 24 + br + be, y + 4, 13, farbe("hr-text-schwach"), 1);
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, x = wo();
      if (!b) return;
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, 0, b, h);
      c.save(); c.beginPath(); c.rect(0, 0, b, h - 52); c.clip();
      var mx = b / 2, my = (h - 52) * 0.54, R = Math.min(b * 0.5, (h - 52) * 0.56);
      if (z.fall === 0) {
        if (x < 12) ferne(c, mx, my, R, Math.pow(10, lgA(x)), 1);
        if (x < 22) galaxie(c, mx, my, R, x, 1 - glatt(x, 20.8, 21.8));
        zwerg(c, mx, my, R, x, fenster(x, 21.2, 23, 39.2, 40));
        loecher(c, mx, my, R, x, fenster(x, 39.4, 40.4, 102, 103));
        leere(c, mx, my, R, glatt(x, 101.6, 103.5));
      } else {
        // Galaxie: flache Rotationskurve, P = 225 Mio. Jahre · r / 8,2 kpc, Scheibenrand 15 kpc
        var g = 1 - glatt(-x, -15, -14.1);
        if (g > 0) {
          ferne(c, mx, my, R, Math.pow(10, (16.85 - x) * 4 / 3), g);
          glanz(c, mx, my, R * 0.24, farbe("hr-g"), 0.55 * g * (1 - glatt(-x, -15.2, -14.6)));
          STERNE.forEach(function (s) {
            var yd = Math.log(REISS * 225e6 * JAHR * Math.max(s.r, 0.06) * 15 / 8.2) / Math.LN10, f = weg(yd, x);
            if (f > 12) return;
            punkt(c, mx + s.sx * R * 0.95 * f, my + s.sy * R * 0.72 * f, begrenze(0.75 + s.m * 0.9, 0.9, 2.1), sternFarbe(s.m), 0.92 * g);
          });
        }
        sonnensystem(c, mx, my, R, x, fenster(-x, -13.2, -11.5, -5.7, -5.1));
        erde(c, mx, my, R, x, fenster(-x, -5.4, -4.6, -2.0, -1.5));
        truemmer(c, mx, my, R, x, fenster(-x, -2.3, -1.2, 13.4, 14.6));
        atom(c, mx, my, R, x, fenster(-x, 14.0, 15, 30, 31));
      }
      c.restore();
      kopf(c, b, x);
      leiste(c, b, h, x);
    }

    alles();
  }

  I.modell("endzeit", endzeit);
})(window.Interaktiv);
