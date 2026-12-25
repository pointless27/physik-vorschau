/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/standardmodell.html
   =========================================================================
   Modelle: hadronen.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/standardmodell.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, h = I.h, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche, geruest = I.geruest,
      knopf = I.knopf, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: HADRONEN  (kernphysik/standardmodell)
     Baukasten aus u, d, s und ihren Antiquarks (höchstens drei Teilchen).
     Erlaubt (farbneutral): qqq (Baryon), q̄q̄q̄ (Antibaryon), qq̄ (Meson).
     Zu jedem erlaubten Inhalt die Grundzustände mit Spin 1/2 bzw. 3/2
     (Baryonen) und Spin 0 bzw. 1 (Mesonen) mit Masse und Lebensdauer
     (PDG 2024; Lebensdauer kurzlebiger Resonanzen als ħ/Γ).
     Ladung Q, Baryonenzahl B und Strangeness S werden aus den Quarks
     berechnet: u +2/3, d −1/3, s −1/3 und S = −1 pro s, Antiquarks umgekehrt.
     ======================================================================= */
  var LADUNG = { u: 2, d: -1, s: -1 };            /* in Dritteln */
  var NAME_Q = { u: "u", d: "d", s: "s", U: "ū", D: "d̄", S: "s̄" };
  /* Baryonen: Schlüssel = sortierte Quarks */
  var BARYONEN = {
    uuu: [["Δ⁺⁺", 1232, "3/2", "5,6·10⁻²⁴ s"]],
    duu: [["Proton p", 938.27, "1/2", "länger als 10³⁴ Jahre"], ["Δ⁺", 1232, "3/2", "5,6·10⁻²⁴ s"]],
    ddu: [["Neutron n", 939.57, "1/2", "878 s (frei)"], ["Δ⁰", 1232, "3/2", "5,6·10⁻²⁴ s"]],
    ddd: [["Δ⁻", 1232, "3/2", "5,6·10⁻²⁴ s"]],
    suu: [["Σ⁺", 1189.4, "1/2", "8,0·10⁻¹¹ s"], ["Σ*⁺", 1382.8, "3/2", "1,8·10⁻²³ s"]],
    dsu: [["Λ", 1115.7, "1/2", "2,6·10⁻¹⁰ s"], ["Σ⁰", 1192.6, "1/2", "7,4·10⁻²⁰ s"], ["Σ*⁰", 1383.7, "3/2", "1,8·10⁻²³ s"]],
    dds: [["Σ⁻", 1197.4, "1/2", "1,5·10⁻¹⁰ s"], ["Σ*⁻", 1387.2, "3/2", "1,7·10⁻²³ s"]],
    ssu: [["Ξ⁰", 1314.9, "1/2", "2,9·10⁻¹⁰ s"], ["Ξ*⁰", 1531.8, "3/2", "7,2·10⁻²³ s"]],
    dss: [["Ξ⁻", 1321.7, "1/2", "1,6·10⁻¹⁰ s"], ["Ξ*⁻", 1535.0, "3/2", "6,6·10⁻²³ s"]],
    sss: [["Ω⁻", 1672.45, "3/2", "8,2·10⁻¹¹ s"]]
  };
  /* Mesonen: Schlüssel = Quark + Antiquark (Großbuchstabe) */
  var MISCH = [["π⁰", 134.98, "0", "8,4·10⁻¹⁷ s"], ["η", 547.9, "0", "5,0·10⁻¹⁹ s"], ["ρ⁰", 775, "1", "4,4·10⁻²⁴ s"],
    ["ω", 782.7, "1", "7,6·10⁻²³ s"]];
  var MESONEN = {
    uD: [["π⁺", 139.57, "0", "2,6·10⁻⁸ s"], ["ρ⁺", 775, "1", "4,4·10⁻²⁴ s"]],
    dU: [["π⁻", 139.57, "0", "2,6·10⁻⁸ s"], ["ρ⁻", 775, "1", "4,4·10⁻²⁴ s"]],
    uU: MISCH, dD: MISCH,
    sS: [["η′", 957.8, "0", "3,5·10⁻²¹ s"], ["φ", 1019.46, "1", "1,5·10⁻²² s"]],
    uS: [["K⁺", 493.68, "0", "1,2·10⁻⁸ s"], ["K*⁺", 891.7, "1", "1,3·10⁻²³ s"]],
    dS: [["K⁰", 497.61, "0", "9·10⁻¹¹ s bzw. 5·10⁻⁸ s"], ["K*⁰", 895.5, "1", "1,4·10⁻²³ s"]],
    sU: [["K⁻", 493.68, "0", "1,2·10⁻⁸ s"], ["K*⁻", 891.7, "1", "1,3·10⁻²³ s"]],
    sD: [["K̄⁰", 497.61, "0", "9·10⁻¹¹ s bzw. 5·10⁻⁸ s"], ["K̄*⁰", 895.5, "1", "1,4·10⁻²³ s"]]
  };
  var BEISPIELE = [["Proton", ["u", "u", "d"]], ["Neutron", ["u", "d", "d"]], ["Pion π⁺", ["u", "D"]],
    ["Ω⁻", ["s", "s", "s"]], ["Antiproton", ["U", "U", "D"]]];

  function drittel(n) {
    if (n === 0) return "0";
    if (n % 3 === 0) return (n > 0 ? "+" : "−") + Math.abs(n / 3);
    return (n > 0 ? "+" : "−") + Math.abs(n) + "/3";
  }

  function hadronen(fig) {
    var z = { inhalt: [], bsp: -1 };
    var teil = geruest(fig);
    var L = null;

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Beutel mit bis zu drei Quarks oder Antiquarks und daneben die Teilchen, die es mit diesem Inhalt gibt",
      function (b) { return b >= 560 ? 250 : 340; },
      function () { zeichne(); });

    var knB = auswahl(teil.bedienung, "Beispiele", "Beispiel-Teilchen laden",
      BEISPIELE.map(function (b) { return b[0]; }), function (i) {
        z.bsp = i; z.inhalt = BEISPIELE[i][1].slice(); zeichne();
      });
    var zeileQ = h("div", "ia-knoepfe"), zeileA = h("div", "ia-knoepfe");
    teil.knoepfe.append(zeileQ, zeileA);
    ["u", "d", "s"].forEach(function (q) {
      knopf(zeileQ, q + "-Quark", null, function () { hinzu(q); });
    });
    ["U", "D", "S"].forEach(function (q) {
      knopf(zeileA, "Anti-" + q.toLowerCase(), null, function () { hinzu(q); });
    });
    knopf(teil.knoepfe, "Beutel leeren", null, function () { z.inhalt = []; z.bsp = -1; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [["Q", "Ladung Q"], ["B", "Baryonenzahl B"], ["S", "Strangeness S"]]);

    function hinzu(q) {
      if (z.inhalt.length >= 3) z.inhalt.shift();
      z.inhalt.push(q); z.bsp = -1; zeichne();
    }
    function weg(i) { z.inhalt.splice(i, 1); z.bsp = -1; zeichne(); }

    /* Bestimmt Art und Teilchenliste */
    function deute() {
      var c = z.inhalt, q = c.filter(function (x) { return x === x.toLowerCase(); }),
          a = c.filter(function (x) { return x !== x.toLowerCase(); });
      if (c.length === 0) return { art: "leer" };
      if (q.length === 3 && a.length === 0) return { art: "baryon", liste: BARYONEN[q.slice().sort().join("")] };
      if (a.length === 3 && q.length === 0) return { art: "antibaryon", liste: BARYONEN[a.map(function (x) { return x.toLowerCase(); }).sort().join("")] };
      if (q.length === 1 && a.length === 1) return { art: "meson", liste: MESONEN[q[0] + a[0]] };
      return { art: "verboten", einzeln: c.length === 1 };
    }

    function farben(art, n) {
      if (art === "baryon") return ["rot", "grün", "blau"];
      if (art === "antibaryon") return ["antirot", "antigrün", "antiblau"];
      if (art === "meson") return z.inhalt.map(function (q) { return q === q.toLowerCase() ? "rot" : "antirot"; });
      var r = []; for (var i = 0; i < n; i++) r.push("?"); return r;
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knB, z.bsp);
      f.leeren();
      var breit = B >= 560, d = deute();
      var bx, by, bw, bh, ix, iy;
      if (breit) { bx = 10; by = 12; bw = Math.min(260, B * 0.4); bh = H - 24; ix = bx + bw + 28; iy = 34; }
      else { bx = 10; by = 10; bw = B - 20; bh = 140; ix = 14; iy = bh + 40; }
      /* Beutel */
      s("rect", { "class": "flaeche", x: bx, y: by, width: bw, height: bh, rx: 22 }, f.svg);
      s("rect", { "class": "kurve schwach", x: bx, y: by, width: bw, height: bh, rx: 22 }, f.svg);
      var n = z.inhalt.length, fb = farben(d.art, n), r = 24;
      if (n === 0) txt(f.svg, bx + bw / 2, by + bh / 2 + 4, "Beutel leer", "klein", "middle");
      z.inhalt.forEach(function (q, i) {
        var cx = bx + bw * (i + 1) / (n + 1), cy = by + bh / 2 - 8;
        var g = s("g", { tabindex: 0, role: "button", "aria-label": NAME_Q[q] + " herausnehmen", style: "cursor:pointer" }, f.svg);
        var anti = q !== q.toLowerCase();
        s("circle", { "class": "punkt " + (anti ? "kupfer" : "blau"), cx: cx, cy: cy, r: r }, g);
        txt(g, cx, cy + 6, NAME_Q[q], "auf-ball", "middle");
        txt(g, cx, cy + r + 18, fb[i], "klein", "middle");
        g.addEventListener("click", function () { weg(i); });
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); weg(i); } });
      });
      /* Werte */
      var qs = 0, b3 = 0, st = 0;
      z.inhalt.forEach(function (q) {
        var anti = q !== q.toLowerCase(), k = q.toLowerCase(), v = anti ? -1 : 1;
        qs += v * LADUNG[k]; b3 += v; if (k === "s") st -= v;
      });
      werte.Q.textContent = drittel(qs);
      werte.B.textContent = drittel(b3);
      werte.S.textContent = st === 0 ? "0" : (st > 0 ? "+" : "−") + Math.abs(st);
      /* Infotafel */
      var titel, zeilen = [], satz;
      if (d.art === "leer") {
        titel = "Lege Quarks in den Beutel";
        zeilen = ["drei Quarks: Baryon", "Quark und Antiquark: Meson", "drei Antiquarks: Antibaryon"];
        satz = "Der Beutel ist leer. Wähle Quarks oder ein Beispiel.";
      } else if (d.art === "verboten") {
        titel = "Gibt es nicht frei";
        zeilen = d.einzeln ? ["Ein einzelnes Quark trägt Farbe.", "Freie Quarks wurden nie beobachtet:", "Das Farbfeld lässt sie nicht los."]
          : ["Diese Mischung ist nicht farbneutral.", "Erlaubt sind nur drei Quarks,", "drei Antiquarks oder Quark + Antiquark."];
        satz = "Nicht farbneutral: Dieser Inhalt kommt in der Natur nicht als freies Teilchen vor.";
      } else {
        var art = { baryon: "Baryon", antibaryon: "Antibaryon", meson: "Meson" }[d.art];
        titel = art + ", Ladung " + drittel(qs);
        d.liste.forEach(function (t) {
          var nm = d.art === "antibaryon" ? "Anti-" + t[0] : t[0];
          zeilen.push(nm + ": " + zahl(t[1], t[1] < 1000 && t[1] % 1 ? (t[1] < 200 ? 2 : 1) : 0) + " MeV, Spin " + t[2]);
          zeilen.push("    lebt " + t[3]);
        });
        var erst = d.liste[0], mq = 0;
        z.inhalt.forEach(function (q) { mq += { u: 2.2, d: 4.7, s: 94 }[q.toLowerCase()]; });
        satz = (d.art === "antibaryon" ? "Anti-" + erst[0] : erst[0]) + " wiegt " + zahl(erst[1], 0) + " MeV/c², die Quarks darin zusammen nur " + zahl(mq, 0) + " MeV/c²: Der Rest ist Feld- und Bewegungsenergie. " +
          (d.art === "meson" ? "Mesonen sind alle instabil." :
            (d.liste.length > 1 ? "Mit parallelen Spins (Spin 3/2) ist dasselbe Quarktrio schwerer und lebt viel kürzer." : ""));
        if (d.liste === MISCH) satz = "uū und dd̄ mischen sich: Die beobachteten Teilchen π⁰, η, ρ⁰ und ω sind Überlagerungen beider Paare, beim η kommt ss̄ dazu.";
        if (d.liste === MESONEN.sS) satz = "Das φ ist fast reines ss̄. Im η′ (und im leichteren η) mischt sich ss̄ mit uū und dd̄.";
      }
      txt(f.svg, ix, iy, titel, "ia-titel", "start");
      zeilen.forEach(function (zl, i) {
        var t = txt(f.svg, ix + (zl.indexOf("    ") === 0 ? 14 : 0), iy + 24 + i * 18, zl.trim(), "klein", "start");
        return t;
      });
      teil.status.textContent = satz;
    }

    zeichne();
  }

  I.modell("hadronen", hadronen);
})(window.Interaktiv);
