/* =========================================================================
   ENERGIE-LEITER: die Bilder der Sprossen (themen/energie-leiter.html)
   =========================================================================
   Je Sprosse eine kleine Zeichnung, von Hand als SVG gebaut (eigenes Werk,
   keine fremden Bilder). Zeichenfläche 96 × 96, das Bild sitzt in einem
   runden Rahmen, deshalb alles Wichtige im Kreis um die Mitte (Radius 42).

   Farben stehen NICHT hier, sondern als Klassen in css/teile/werkzeuge.css
   (Abschnitt Energie-Leiter, Werte --el-* in variablen.css):
     f… = Füllfarbe, s… = Strichfarbe, n = ohne Füllung, du = dünner Strich,
     di = dicker Strich, ha = halb durchsichtig, pu = gepunktet.
     Farbkürzel: w weiß, g grau, d dunkel, s schwarz, ro rot, or orange,
     ge gelb, gr grün, bl blau, hb hellblau, vi violett, br braun, he haut.

   Neues Bild: Eintrag in B anlegen, in js/energie-leiter.js bei der Sprosse
   bild: "<name>" eintragen. Ergebnis: window.EL_BILDER[name] = SVG-Text.
   ========================================================================= */
(function () {
  "use strict";

  /* ----- kurze Schreibweisen ----- */
  function c(x, y, r, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + k + '"/>'; }
  function e(x, y, rx, ry, k, dreh) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + k + '"' +
      (dreh ? ' transform="rotate(' + dreh + " " + x + " " + y + ')"' : "") + "/>";
  }
  function r(x, y, w, h, rund, k) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rund + '" class="' + k + '"/>';
  }
  function p(d, k) { return '<path d="' + d + '" class="' + k + '"/>'; }
  function l(x1, y1, x2, y2, k) { return p("M" + x1 + " " + y1 + "L" + x2 + " " + y2, "n " + k); }
  function t(x, y, text, k, gr) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + gr + '" text-anchor="middle" class="' + k + '">' + text + "</text>";
  }
  function g(inhalt, transform) { return '<g transform="' + transform + '">' + inhalt + "</g>"; }

  /* Zackenstern (Explosion): n Spitzen, außen ra, innen ri */
  function stern(x, y, ra, ri, n, k) {
    var d = "";
    for (var i = 0; i < 2 * n; i++) {
      var w = Math.PI * i / n - Math.PI / 2, rr = i % 2 ? ri : ra;
      d += (i ? "L" : "M") + (x + rr * Math.cos(w)).toFixed(1) + " " + (y + rr * Math.sin(w)).toFixed(1);
    }
    return p(d + "z", k);
  }
  /* Erde: blaue Kugel mit zwei Kontinenten (gezeichnet für Radius 30) */
  function erde(x, y, rad) {
    return g(c(0, 0, 30, "fbl") +
      p("M-20 -16q8 -8 18 -6q4 6 -2 10q-2 8 -10 8q-8 -2 -6 -12z", "fgr") +
      p("M4 4q10 -6 16 2q2 10 -6 16q-8 2 -10 -6q-4 -6 0 -12z", "fgr") +
      p("M-14 16q6 -2 8 4q-2 6 -8 4z", "fgr") +
      p("M-18 -20a28 28 0 0 1 20 -9", "n sw du ha"),
      "translate(" + x + " " + y + ") scale(" + (rad / 30).toFixed(3) + ")");
  }
  /* Sonne: gelbe Scheibe, auf Wunsch mit Strahlen */
  function sonne(x, y, rad, strahlen) {
    var s = "";
    if (strahlen) {
      for (var i = 0; i < 12; i++) {
        var w = Math.PI * i / 6, a = rad + 4, b = rad + (i % 2 ? 9 : 13);
        s += l((x + a * Math.cos(w)).toFixed(1), (y + a * Math.sin(w)).toFixed(1),
               (x + b * Math.cos(w)).toFixed(1), (y + b * Math.sin(w)).toFixed(1), "sge");
      }
    }
    return s + c(x, y, rad, "fge") + c(x - rad * 0.3, y - rad * 0.3, rad * 0.35, "fw ha");
  }
  /* Punkte auf einem Kreis (Teilchen, die nach außen fliegen) */
  function kranz(x, y, rad, n, gr, k, versatz) {
    var s = "";
    for (var i = 0; i < n; i++) {
      var w = 2 * Math.PI * i / n + (versatz || 0);
      s += c((x + rad * Math.cos(w)).toFixed(1), (y + rad * Math.sin(w)).toFixed(1), gr, k);
    }
    return s;
  }

  var B = {};

  B.wlan = r(24, 60, 48, 14, 4, "fg") + l(34, 60, 29, 42, "sg") + c(33, 67, 2, "fgr") + c(41, 67, 2, "fgr") +
    c(56, 52, 3, "fhb") + p("M47 46a12 12 0 0 1 18 0", "n shb") + p("M41 39a21 21 0 0 1 30 0", "n shb") +
    p("M35 32a30 30 0 0 1 42 0", "n shb");

  B.urknall = e(48, 48, 38, 23, "fbl") + c(30, 44, 7, "for") + c(50, 56, 8, "fge") + c(62, 40, 6, "fro") +
    c(42, 36, 4, "fhb") + c(70, 54, 5, "for") + c(24, 54, 3, "fge") + c(54, 32, 3, "fge") + c(36, 60, 4, "fhb") +
    c(76, 44, 3, "fhb") + e(48, 48, 38, 23, "n sw du");

  B.molekuel = p("M10 44l10 -2M8 56l11 -1M14 68l9 -4", "n sg") + c(40, 54, 14, "fbl") + c(62, 44, 14, "fhb") +
    c(35, 49, 4, "fw ha") + c(57, 39, 4, "fw ha");

  B.gruen = p("M8 48q6 -18 12 0t12 0t12 0t12 0t12 0", "n sgr di") + p("M68 37l16 11l-16 11z", "fgr");

  B.ionisieren = c(42, 56, 24, "n sg du pu") + c(42, 56, 9, "fro") + t(42, 60.5, "+", "fw", 13) +
    l(60, 38, 70, 28, "sge") + c(76, 22, 6, "fbl") + p("M56 26l4 4M72 40l4 3", "n sge du");

  B.roentgen = r(22, 14, 52, 68, 6, "fd sg") +
    g(l(48, 30, 48, 66, "sw di") + c(43, 28, 6, "fw") + c(53, 28, 6, "fw") + c(43, 68, 6, "fw") + c(53, 68, 6, "fw"),
      "rotate(35 48 48)");

  B.elektron = c(48, 48, 26, "fbl") + c(38, 38, 7, "fw ha") + t(48, 57, "e⁻", "fw", 24);

  B.fusion = stern(48, 48, 26, 12, 10, "fge") + c(48, 48, 9, "fw") + c(14, 48, 8, "fbl") + c(82, 48, 8, "fro") +
    p("M24 48h6M72 48h-6", "n sw");

  B.spaltung = stern(48, 48, 14, 6, 8, "fge") +
    c(30, 52, 16, "for") + c(25, 47, 4, "fro") + c(34, 56, 4, "fbl") + c(34, 45, 4, "fbl") + c(25, 57, 4, "fro") +
    c(66, 44, 16, "for") + c(61, 39, 4, "fro") + c(71, 48, 4, "fbl") + c(70, 38, 4, "fbl") + c(62, 50, 4, "fro") +
    c(46, 18, 4, "fw") + c(54, 78, 4, "fw") + c(80, 70, 4, "fw") + p("M46 26v6M53 70l-1 -6M74 65l-5 -4", "n sw du");

  B.proton = c(48, 48, 30, "fd svi") + p("M36 40L60 40L48 62z", "n sg du") + c(36, 40, 8, "fro") +
    c(60, 40, 8, "fgr") + c(48, 62, 8, "fbl");

  B.higgs = e(48, 48, 38, 12, "n svi du", 30) + e(48, 48, 38, 12, "n svi du", -30) + c(48, 48, 16, "fge") +
    t(48, 55, "H", "fd", 20);

  B.muecke = e(60, 34, 16, 6, "fhb ha", -35) + e(68, 42, 16, 6, "fhb ha", -15) + e(52, 54, 16, 5, "fg", -18) +
    c(34, 60, 5, "fg") + l(30, 62, 16, 70, "sg du") + p("M46 58l-8 18M54 57l0 20M62 53l10 20", "n sg du") + c(32, 59, 1.5, "fro");

  B.lhc = c(48, 48, 30, "n sbl di") + p("M22 33A30 30 0 0 1 48 18", "n sge di") + c(48, 18, 6, "fge") +
    t(48, 53, "LHC", "fg", 14);

  B.taste = r(40, 8, 16, 34, 8, "fhe") + r(44, 12, 8, 7, 3, "fw ha") + r(24, 54, 48, 24, 6, "fg") +
    r(28, 44, 40, 24, 5, "fw") + t(48, 62, "A", "fd", 16);

  B.apfel = g(p("M48 42c-8 -8 -24 -4 -24 14c0 16 12 26 24 22c12 4 24 -6 24 -22c0 -18 -16 -22 -24 -14z", "fro") +
    l(48, 42, 50, 31, "sbr") + p("M51 33q9 -10 18 -4q-8 8 -18 4z", "fgr") + e(36, 54, 4, 7, "fw ha", 20), "translate(-8 2)") +
    p("M80 66V34M73 42l7 -9l7 9", "n sw");

  B.kosmisch = c(70, 18, 1.5, "fw") + c(82, 36, 1.5, "fw") + c(14, 44, 1.5, "fw") + c(60, 30, 1.2, "fw") +
    l(20, 10, 46, 40, "sge di") + stern(46, 40, 8, 3.5, 8, "fw") +
    p("M46 40L32 80M46 40L46 84M46 40L60 80M40 58l-12 14M52 58l12 14M46 62l-6 18M46 62l6 18", "n shb du");

  B.tennis = p("M6 36h16M2 48h18M6 60h16", "n sg") + c(56, 48, 24, "fge") + p("M40 30q14 18 0 36", "n sw") +
    p("M72 30q-14 18 0 36", "n sw");

  B.laeufer = l(14, 82, 82, 82, "sg du") + c(60, 20, 8, "fhe") + l(55, 31, 44, 54, "sge di") +
    p("M53 36l13 8l8 -7M53 36l-13 1l-7 10", "n she") + p("M44 54l15 8l-3 18M44 54l-11 9l-14 2", "n sw");

  B.akku = r(30, 10, 36, 76, 7, "fd sw") + r(45, 28, 6, 4, 1, "fgr") + r(40, 32, 16, 32, 3, "n sgr") +
    r(43, 35, 10, 26, 1, "fgr") + c(48, 76, 2.5, "fg");

  B.auto = p("M2 40h12M0 50h10", "n sg") +
    p("M14 62v-9q2 -4 10 -5l8 -10q2 -3 8 -3h16q5 0 9 4l8 9q10 1 11 8v6z", "fro") +
    p("M35 47l6 -8h11v8zM56 39h7l7 8h-14z", "fhb") + c(30, 63, 8, "fd sg") + c(68, 63, 8, "fd sg") +
    c(30, 63, 2, "fg") + c(68, 63, 2, "fg");

  B.schoko = g(r(26, 32, 52, 30, 3, "fbr") + p("M52 32v30M65 32v30M40 47h38", "n sd du") + r(18, 28, 24, 38, 2, "fro") +
    p("M42 28l4 5l-4 5l4 5l-4 5l4 5l-4 5l4 4l-4 4z", "fro") + r(22, 40, 14, 14, 2, "fw ha"), "rotate(-18 48 48)");

  B.kwh = r(20, 18, 56, 60, 7, "fg") + r(28, 28, 40, 18, 3, "fd") + t(48, 41, "1 kWh", "fgr", 11) +
    l(28, 56, 68, 56, "sd du") + r(50, 53, 8, 6, 1, "fro") + p("M49 60l-5 8h4l-2 7l7 -9h-4l3 -6z", "fge");

  B.essen = c(48, 50, 25, "fw") + c(48, 50, 17, "n sg du") + c(42, 46, 7, "fgr") + c(54, 46, 6, "for") + e(48, 57, 9, 5, "fbr") +
    p("M12 28v46M7 28v10q0 5 5 5t5 -5v-10", "n sg") + p("M84 28q-6 8 -6 22h6z", "fg") + l(84, 28, 84, 74, "sg");

  B.benzin = r(34, 20, 18, 12, 4, "n sro") + p("M28 30h26l14 12v36h-40z", "fro") + l(60, 32, 70, 23, "sg di") +
    p("M36 50l24 20M60 50l-24 20", "n sd du") + p("M80 30q7 9 0 14q-7 -5 0 -14z", "for");

  B.blitz = c(34, 36, 12, "fg") + c(52, 30, 15, "fg") + c(66, 40, 10, "fg") + r(24, 36, 52, 14, 7, "fg") +
    p("M50 50l-12 18h9l-5 18l17 -24h-9l6 -12z", "fge");

  B.haus = p("M24 46l24 -22l24 22v32h-48z", "fg") + p("M16 50l32 -30l32 30", "n sro di") + r(28, 62, 10, 16, 1, "fd") +
    p("M56 44l-9 14h7l-3 13l12 -17h-7l4 -10z", "fge");

  B.iss = l(12, 48, 84, 48, "sg") + r(10, 26, 10, 44, 1, "fbl") + r(24, 26, 10, 44, 1, "fbl") + r(62, 26, 10, 44, 1, "fbl") +
    r(76, 26, 10, 44, 1, "fbl") + p("M10 37h10M10 48h10M10 59h10M24 37h10M24 48h10M24 59h10M62 37h10M62 48h10M62 59h10M76 37h10M76 48h10M76 59h10", "n sd du") +
    r(44, 26, 8, 44, 3, "fw") + r(38, 42, 20, 12, 4, "fw") + c(48, 48, 3, "fg");

  B.kraftwerk = c(38, 26, 8, "fw") + c(48, 19, 10, "fw") + c(57, 27, 7, "fw") +
    p("M24 78q8 -24 2 -42h32q-6 18 2 42z", "fg") + p("M62 78v-14a8 8 0 0 1 16 0v14z", "fhb") + l(14, 78, 82, 78, "sg");

  B.klammer = g(p("M38 30v34a11 11 0 0 0 22 0V28a8 8 0 0 0 -16 0v34a3.5 3.5 0 0 0 7 0V36", "n sg"), "rotate(28 48 48)") +
    stern(72, 26, 9, 3, 4, "fge") + stern(22, 66, 6, 2, 4, "fge");

  B.mast = p("M4 38q20 8 22 -6M70 32q2 14 22 6M8 50q18 6 22 -6M66 44q4 12 22 6", "n shb du") +
    p("M48 12L36 82M48 12l12 70M39 62h18M42 48h12M38 74l18 -12M58 74l-18 -12M41 60l12 -12M55 60l-12 -12", "n sg") +
    l(26, 32, 70, 32, "sg") + l(30, 44, 66, 44, "sg");

  B.erdbeben = p("M8 40h12l4 -10l6 26l6 -42l6 52l6 -38l5 18l4 -6h31", "n sro") + r(12, 64, 72, 14, 2, "fbr") +
    p("M46 64l5 5l-5 3l4 6", "n sd");

  B.menschheit = erde(46, 46, 30) + c(34, 38, 1.8, "fge") + c(40, 34, 1.8, "fge") + c(56, 56, 1.8, "fge") +
    c(62, 62, 1.8, "fge") + c(54, 64, 1.8, "fge") + c(30, 44, 1.8, "fge") + c(70, 72, 13, "fge") +
    p("M72 63l-7 10h5l-3 8l9 -11h-5l3 -7z", "fd");

  B.sonnenlicht = c(16, 16, 20, "fge") + p("M34 28l12 10M28 36l12 10M40 22l12 10", "n sge") + erde(62, 62, 22);

  B.asteroid = p("M12 10q34 10 50 40l-18 12q-10 -32 -32 -52z", "for") + p("M22 18q24 12 36 34l-10 6q-8 -22 -26 -40z", "fge") +
    p("M46 50l14 -6l14 8l4 14l-10 12l-16 -2l-10 -12z", "fg") + c(58, 58, 4, "fd ha") + c(68, 66, 3, "fd ha") + c(54, 70, 2.5, "fd ha");

  B.flare = c(48, 104, 56, "fge") + p("M32 52q-6 -36 16 -34t12 32", "n sor di") + p("M38 50q-2 -22 10 -22t8 20", "n sro") +
    stern(64, 22, 9, 3, 4, "fw") + c(20, 30, 2, "for") + c(78, 40, 2, "for") + c(30, 16, 1.5, "for");

  B.sonne = sonne(48, 48, 22, true) + t(48, 54, "1 s", "fd", 15);

  B.drehung = l(38, 10, 58, 86, "sg du") + erde(48, 48, 24) + p("M14 44a34 11 0 0 0 68 2", "n sw") +
    p("M82 46l-10 2M82 46l-3 -10", "n sw");

  B.zerlegen = erde(48, 48, 30) + p("M50 16l-8 20l14 12l-12 14l8 22M18 42l24 -6M56 48l24 -8M44 62l-22 8", "n sx di") +
    c(84, 22, 3, "fbr") + c(12, 24, 2.5, "fbr") + c(86, 70, 2.5, "fbr") + c(14, 78, 3, "fbr");

  B.bahn = e(48, 48, 40, 22, "n sg du pu") + sonne(48, 48, 10, false) + c(82, 59, 7, "fbl") + c(80, 57, 3, "fgr") +
    p("M70 68l8 -2M70 68l5 6", "n sw du");

  B.magnetar = p("M48 38C2 -18 2 114 48 58", "n svi") + p("M48 38C94 -18 94 114 48 58", "n svi") +
    p("M48 42C24 14 24 82 48 54", "n svi du") + p("M48 42C72 14 72 82 48 54", "n svi du") +
    p("M48 30L44 8M48 66L52 88", "n sge di") + stern(48, 48, 15, 7, 8, "fge") + c(48, 48, 8, "fhb");

  B.supernova = stern(48, 48, 42, 16, 12, "for") + stern(48, 48, 28, 11, 12, "fge") + c(48, 48, 8, "fw");

  B.leben = sonne(48, 48, 17, false) + p("M48 12a36 36 0 1 1 -31 18", "n sw") + p("M17 30l-1 -11M17 30l11 0", "n sw") +
    p("M48 4v6M92 48h-6M48 92v-6", "n sg du");

  B.neutrinos = kranz(48, 48, 24, 10, 2.6, "fhb", 0) + kranz(48, 48, 36, 14, 2.2, "fw", 0.2) + kranz(48, 48, 42, 10, 1.6, "fhb", 0.5) +
    c(48, 48, 15, "fvi ha") + c(48, 48, 10, "fw") + t(48, 53, "ν", "fd", 15);

  B.sonnenmasse = sonne(48, 36, 15, true) + t(48, 82, "E = mc²", "fw", 14);

  B.loecher = c(48, 48, 41, "n svi du pu") + c(48, 48, 32, "n svi du") + p("M20 36a30 30 0 0 1 40 -16", "n svi") +
    p("M76 60a30 30 0 0 1 -40 16", "n svi") + c(34, 42, 12, "fs sor") + c(62, 54, 12, "fs sor");

  window.EL_BILDER = B;
})();
