/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/sternenstaub.html
   =========================================================================
   Modelle: neutronenfang (neu 2026-12-19).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/sternenstaub.js"></script>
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

  /* =======================================================================
     MODELL: NEUTRONENFANG – s- und r-Prozess auf der Nuklidkarte  (sternenstaub)
     Kernmassen nach der Weizsäcker-Formel (ohne Schalen):
       B = aV A − aS A^(2/3) − aC Z(Z−1)/A^(1/3) − aA (N−Z)²/A ± δ
     Stabile Kerne: Tabelle ECHT mit den wirklichen stabilen Isotopen.
     s-Prozess: Einfang (N+1); ist der Kern instabil, Betazerfall entlang
       der Isobare bis zum stabilen Kern. Wartezeit je Einfang rund 130 a
       (n = 10⁷ cm⁻³, σ = 100 mb, 30 keV), bei magischem N (50, 82, 126)
       15-mal länger (kleiner Querschnitt) → Gipfel bei A ≈ 88, 138, 208.
     r-Prozess: Weg dort, wo S₂ₙ/2 ≈ 2,5 MeV, an den magischen Zahlen
       senkrecht (Wartepunkte N = 50: Z 27–31, N = 82: Z 43–48,
       N = 126: Z 64–71). Betazerfallszeit je Stufe 12 ms, an Wartepunkten
       120 ms. Nach dem Ende des Neutronenregens (Zeitpunkt je Kern
       zufällig 0,2 … 2,8 s) Zerfall entlang der Isobare zur Stabilität
       → Gipfel bei A ≈ 80, 130, 195.
     Geprüft 2026-12-30 (nachgerechnet in Python): alle Zeitskalen sind Größenordnungen; Wartepunkt-Bereiche
     und der Verlauf des r-Wegs sind schematisch.
     ======================================================================= */
  var AV = 15.75, AS = 17.8, AC = 0.711, AA = 23.7, AP = 11.18;
  var Z_MIN = 26, Z_MAX = 94, N_MIN = 26, N_MAX = 182;
  var MAGISCH = [50, 82, 126];
  var NAMEN = ("H Wasserstoff;He Helium;Li Lithium;Be Beryllium;B Bor;C Kohlenstoff;N Stickstoff;O Sauerstoff;F Fluor;Ne Neon;" +
    "Na Natrium;Mg Magnesium;Al Aluminium;Si Silizium;P Phosphor;S Schwefel;Cl Chlor;Ar Argon;K Kalium;Ca Calcium;" +
    "Sc Scandium;Ti Titan;V Vanadium;Cr Chrom;Mn Mangan;Fe Eisen;Co Cobalt;Ni Nickel;Cu Kupfer;Zn Zink;" +
    "Ga Gallium;Ge Germanium;As Arsen;Se Selen;Br Brom;Kr Krypton;Rb Rubidium;Sr Strontium;Y Yttrium;Zr Zirconium;" +
    "Nb Niob;Mo Molybdän;Tc Technetium;Ru Ruthenium;Rh Rhodium;Pd Palladium;Ag Silber;Cd Cadmium;In Indium;Sn Zinn;" +
    "Sb Antimon;Te Tellur;I Iod;Xe Xenon;Cs Caesium;Ba Barium;La Lanthan;Ce Cer;Pr Praseodym;Nd Neodym;" +
    "Pm Promethium;Sm Samarium;Eu Europium;Gd Gadolinium;Tb Terbium;Dy Dysprosium;Ho Holmium;Er Erbium;Tm Thulium;Yb Ytterbium;" +
    "Lu Lutetium;Hf Hafnium;Ta Tantal;W Wolfram;Re Rhenium;Os Osmium;Ir Iridium;Pt Platin;Au Gold;Hg Quecksilber;" +
    "Tl Thallium;Pb Blei;Bi Bismut;Po Polonium;At Astat;Rn Radon;Fr Francium;Ra Radium;Ac Actinium;Th Thorium;" +
    "Pa Protactinium;U Uran;Np Neptunium;Pu Plutonium").split(";").map(function (t) { var i = t.indexOf(" "); return [t.slice(0, i), t.slice(i + 1)]; });
  function name(Z) { return NAMEN[Z - 1] ? NAMEN[Z - 1][1] : "Element " + Z; }

  function bindung(Z, N) {
    var A = Z + N, d = 0;
    if (Z % 2 === 0 && N % 2 === 0) d = AP / Math.sqrt(A);
    else if (Z % 2 === 1 && N % 2 === 1) d = -AP / Math.sqrt(A);
    return AV * A - AS * Math.pow(A, 2 / 3) - AC * Z * (Z - 1) / Math.pow(A, 1 / 3) - AA * (N - Z) * (N - Z) / A + d;
  }
  function masse(Z, A) { return Z * 938.783 + (A - Z) * 939.565 - bindung(Z, A - Z); }

  /* ---------- stabile Kerne ---------- */
  var STABIL = {}, ISOBARE = {};
  (function () {
    /* Massenzahlen der stabilen (oder fast ewig lebenden) Isotope je Element */
    var ECHT = {
      26: [54, 56, 57, 58], 27: [59], 28: [58, 60, 61, 62, 64], 29: [63, 65], 30: [64, 66, 67, 68, 70],
      31: [69, 71], 32: [70, 72, 73, 74, 76], 33: [75], 34: [74, 76, 77, 78, 80, 82], 35: [79, 81],
      36: [78, 80, 82, 83, 84, 86], 37: [85, 87], 38: [84, 86, 87, 88], 39: [89], 40: [90, 91, 92, 94, 96],
      41: [93], 42: [92, 94, 95, 96, 97, 98, 100], 44: [96, 98, 99, 100, 101, 102, 104], 45: [103],
      46: [102, 104, 105, 106, 108, 110], 47: [107, 109], 48: [106, 108, 110, 111, 112, 113, 114, 116],
      49: [113, 115], 50: [112, 114, 115, 116, 117, 118, 119, 120, 122, 124], 51: [121, 123],
      52: [120, 122, 123, 124, 125, 126, 128, 130], 53: [127], 54: [124, 126, 128, 129, 130, 131, 132, 134, 136],
      55: [133], 56: [130, 132, 134, 135, 136, 137, 138], 57: [139], 58: [136, 138, 140, 142], 59: [141],
      60: [142, 143, 144, 145, 146, 148, 150], 62: [144, 147, 148, 149, 150, 152, 154], 63: [151, 153],
      64: [152, 154, 155, 156, 157, 158, 160], 65: [159], 66: [156, 158, 160, 161, 162, 163, 164], 67: [165],
      68: [162, 164, 166, 167, 168, 170], 69: [169], 70: [168, 170, 171, 172, 173, 174, 176], 71: [175],
      72: [174, 176, 177, 178, 179, 180], 73: [181], 74: [180, 182, 183, 184, 186], 75: [185, 187],
      76: [184, 186, 187, 188, 189, 190, 192], 77: [191, 193], 78: [190, 192, 194, 195, 196, 198], 79: [197],
      80: [196, 198, 199, 200, 201, 202, 204], 81: [203, 205], 82: [204, 206, 207, 208], 83: [209],
      90: [232], 92: [235, 238]
    };
    Object.keys(ECHT).forEach(function (z) { ECHT[z].forEach(function (A) { STABIL[z + "," + (A - z)] = true; }); });
    Object.keys(STABIL).forEach(function (k) {
      var p = k.split(","), a = +p[0] + +p[1];
      (ISOBARE[a] = ISOBARE[a] || []).push(+p[0]);
    });
    Object.keys(ISOBARE).forEach(function (a) { ISOBARE[a].sort(function (x, y) { return x - y; }); });
  })();
  function stabil(Z, N) { return !!STABIL[Z + "," + N]; }
  /* stabiler Endkern beim Betazerfall (Z wächst, A bleibt) */
  function zielZ(Z, A) {
    var l = ISOBARE[A];
    if (!l) return null;
    for (var j = 0; j < l.length; j++) if (l[j] >= Z) return l[j];
    return null;
  }

  /* Grenzen der Karte: neutronenreich bis zur Abbruchkante (S_n > 0) */
  var KARTE = (function () {
    var l = [];
    for (var Z = Z_MIN; Z <= Z_MAX; Z++) {
      var nLo = Z, n;
      for (n = Z; n < 3 * Z; n++) if (stabil(Z, n)) { nLo = n; break; }
      if (Z >= 84) nLo = Math.round(Z * 1.45);
      var nHi = nLo;
      while (bindung(Z, nHi + 1) - bindung(Z, nHi) > 0 && nHi < N_MAX) nHi++;
      l.push([Z, Math.max(nLo - 5, N_MIN), nHi]);
    }
    return l;
  })();

  /* ---------- s-Weg ---------- */
  var S_WEG = (function () {
    var Z = 26, N = 30, weg = [[Z, N, "start"]], schutz = 0;
    while (schutz++ < 400) {
      N += 1; weg.push([Z, N, "n"]);
      if (Z === 83 && N === 127) {                       // Bi-210 → Po-210 → α → Pb-206
        weg.push([84, 126, "b"]); weg.push([82, 124, "a"]);
        break;
      }
      while (!stabil(Z, N)) {
        var zz = zielZ(Z, Z + N);
        if (zz === null || zz <= Z) break;
        Z += 1; N -= 1; weg.push([Z, N, "b"]);
      }
    }
    return weg;
  })();

  /* ---------- r-Weg ---------- */
  var FENSTER = [[50, 27, 31], [82, 43, 48], [126, 64, 71]];
  var R_WEG = (function () {
    var l = [], vor = 0;
    for (var Z = Z_MIN; Z <= 92; Z++) {
      var N = Z;
      while ((bindung(Z, N + 2) - bindung(Z, N)) / 2 > 2.5) N++;
      FENSTER.forEach(function (f) { if (Z >= f[1] && Z <= f[2]) N = f[0]; });
      N = Math.max(N, vor);
      vor = N;
      var warte = FENSTER.some(function (f) { return Z >= f[1] && Z <= f[2]; });
      l.push([Z, N, warte]);
    }
    return l;
  })();

  /* ---------- Teilchen ---------- */
  var ANZ = 520, S_ZEIT = 40000, R_FLUT = 2.8, R_ZEIT = 5.2, R_ZERFALL = 0.11;
  function erzeugeS() {
    var r = zufall(808), tl = [];
    for (var i = 0; i < ANZ; i++) {
      var t = 0, zeiten = [0];
      for (var k = 1; k < S_WEG.length; k++) {
        var vor = S_WEG[k - 1], art = S_WEG[k][2];
        var tau = 0;
        if (art === "n") {
          tau = 130 * (MAGISCH.indexOf(vor[1]) >= 0 ? 15 : 1) * (vor[0] < 30 ? 2.5 : 1);
          tau *= (i === 0 ? 1 : -Math.log(r() || 1e-9));
        } else tau = 0.5;                               // Zerfälle: Minuten bis Tage
        t += tau; zeiten.push(t);
      }
      var ende = i === 0 ? 1e9 : -Math.log(r() || 1e-9) * 9000;
      tl.push({ zeiten: zeiten, ende: ende });
    }
    return tl;
  }
  function erzeugeR() {
    var r = zufall(4242), tl = [];
    for (var i = 0; i < ANZ; i++) {
      var t = 0.02 + r() * 0.03, zeiten = [t];
      for (var k = 1; k < R_WEG.length; k++) {
        var tau = R_WEG[k - 1][2] ? 0.12 : 0.012;
        t += tau * (i === 0 ? 1 : -Math.log(r() || 1e-9)); zeiten.push(t);
      }
      var ende = 0.2 + r() * (R_FLUT - 0.2);
      tl.push({ zeiten: zeiten, ende: ende });
    }
    /* der verfolgte Kern endet bei N = 126, Z = 71 (→ Gold-197) */
    var z0 = tl[0].zeiten, k71 = 71 - Z_MIN;
    tl[0].ende = (z0[k71] + z0[k71 + 1]) / 2;
    return tl;
  }
  var TEILCHEN = { s: erzeugeS(), r: erzeugeR() };

  function suche(z, t) {                                 // letzter Index mit zeiten[k] ≤ t
    var lo = 0, hi = z.length - 1;
    if (t < z[0]) return -1;
    if (t >= z[hi]) return hi;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (z[m] <= t) lo = m; else hi = m; }
    return lo;
  }
  /* Zustand eines Teilchens: {Z, N, art: "warten"|"fertig"|"zerfall"|"neu", u} */
  function lageS(p, t) {
    var tt = Math.min(t, p.ende), k = suche(p.zeiten, tt);
    if (k < 0) k = 0;
    var fertig = t >= p.ende || k === S_WEG.length - 1;
    if (fertig) while (k < S_WEG.length - 1 && !stabil(S_WEG[k][0], S_WEG[k][1])) k++;   // Zerfall zu Ende führen
    var e = S_WEG[k];
    return { Z: e[0], N: e[1], fertig: fertig, k: k, art: e[2] };
  }
  function lageR(p, t) {
    if (t < p.zeiten[0]) return { Z: 26, N: 30, fertig: false, neu: true };
    var tf = Math.min(t, p.ende), k = Math.max(0, suche(p.zeiten, tf));
    var e = R_WEG[k], Z = e[0], N = e[1];
    if (t <= p.ende) {
      /* kurz nach einem Zerfall: die Neutronen werden nachgeschluckt */
      var seit = tf - p.zeiten[k], nn = N;
      if (k > 0 && seit < 0.006) nn = R_WEG[k - 1][1] - 1 + Math.round((N - R_WEG[k - 1][1] + 1) * seit / 0.006);
      return { Z: Z, N: nn, fertig: false, k: k };
    }
    /* Ausfrieren: Betazerfälle entlang der Isobare */
    var A = Z + N, zz = zielZ(Z, A);
    if (zz === null) return { Z: Z, N: N, fertig: true, verloren: true, A: A };
    var schritte = Math.floor((t - p.ende) / R_ZERFALL);
    var Zn = Math.min(Z + schritte, zz);
    return { Z: Zn, N: A - Zn, fertig: Zn === zz, A: A, k: k, zerfall: Zn < zz };
  }

  function neutronenfang(fig) {
    var z0 = { u: 0, modus: "s" };
    var teil = geruest(fig);
    var wahl = auswahl(teil.bedienung, "Prozess:", "Langsamen oder schnellen Neutroneneinfang wählen",
      ["Langsam (Roter Riese)", "Schnell (Neutronensterne)"], function (i) { stopp(); z0.modus = i ? "r" : "s"; z0.u = 0; zeigen(); });
    var bild = leinwand(teil.buehne, "nf-buehne", "Nuklidkarte mit Atomkernen, die Neutronen einfangen",
      function (b) { return b < 560 ? Math.round(b * 1.3) : begrenze(b * 0.7, 420, 600); }, function () { malen(jetzt()); });
    var reg = regler(teil.regler, {
      name: "Zeit", min: 0, max: 1000, schritt: 1, wert: 0,
      anzeige: function (u) { return zeitText(zeitVon(u)); }
    }, function (u) { stopp(); z0.u = u; zeigen(); });
    var los = knopf(teil.knoepfe, "", "haupt");
    var spieler = abspieler({
      knopf: los, text: "▶ Abspielen", faktor: 38,
      hole: function () { return z0.u; },
      setze: function (u) { z0.u = u; zeigen(); },
      ende: function () { return 1000; }
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { stopp(); z0.u = 0; zeigen(); });
    var werte = werteLeiste(teil.bedienung, [
      ["t", "Vergangene Zeit"], ["dichte", "Freie Neutronen"], ["takt", "Ein Neutron trifft einen Kern"],
      ["kern", "Der verfolgte Kern"], ["schwer", "Schwerstes Element bisher"], ["fertig", "Fertige stabile Kerne"]
    ]);
    function stopp() { spieler.stopp(); }
    function jetzt() { return wenigBewegung ? 0 : performance.now() / 1000; }
    function zeitVon(u) { return z0.modus === "s" ? u / 1000 * S_ZEIT : u / 1000 * R_ZEIT; }
    function zeitText(t) {
      if (z0.modus === "s") return t < 1 ? "0 Jahre" : tausender(t < 1000 ? Math.round(t) : Math.round(t / 100) * 100) + " Jahre";
      return zahl(t, 2) + " s";
    }

    var cache = { lagen: null };
    function rechne() {
      var t = zeitVon(z0.u), tl = TEILCHEN[z0.modus], lagen = [], i;
      for (i = 0; i < tl.length; i++) lagen.push(z0.modus === "s" ? lageS(tl[i], t) : lageR(tl[i], t));
      cache = { t: t, lagen: lagen };
      return cache;
    }

    function zeigen() {
      var c = rechne(), t = c.t, l = c.lagen, s = z0.modus === "s";
      reg.setze(Math.round(z0.u));
      markiere(wahl, s ? 0 : 1);
      werte.t.textContent = zeitText(t);
      var flut = !s && t < R_FLUT;
      werte.dichte.textContent = s ? "rund 10 Millionen pro cm³" : flut ? "rund 10²⁴ pro cm³" : "aufgebraucht";
      werte.takt.textContent = s ? "alle rund 100 Jahre" : flut ? "alle paar Hundertmillionstel s" : "keine mehr";
      var t0 = l[0], A0 = t0.Z + t0.N;
      werte.kern.textContent = name(t0.Z) + "-" + A0 + (stabil(t0.Z, t0.N) ? " (stabil)" : " (instabil)");
      var zmax = 0, fertig = 0, schwer = 0;
      l.forEach(function (q) {
        if (q.verloren) schwer++;
        else if (q.fertig) { fertig++; if (q.Z > zmax) zmax = q.Z; }
      });
      werte.schwer.textContent = zmax ? name(zmax) : "noch keins";
      werte.fertig.textContent = fertig + " von " + l.length + (schwer ? " (" + schwer + " zu schwer)" : "");
      var satz = statusSatz(s, t, l, fertig + schwer);
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
      bild.canvas.setAttribute("aria-label", "Nuklidkarte, " + (s ? "langsamer" : "schneller") + " Neutroneneinfang nach " +
        zeitText(t) + ": " + fertig + " stabile Kerne fertig, schwerstes Element " + werte.schwer.textContent + ".");
      malen(jetzt());
    }
    function statusSatz(s, t, l, fertig) {
      if (s) {
        if (t < 1) return "Im Inneren eines alten Roten Riesen: Eisenkerne treiben in einem dünnen Neutronennebel. Spiel ab und schau dem hellen Kern zu, wie er Schritt für Schritt wächst.";
        if (t < 30000) return "Langsamer Neutroneneinfang: Alle Jahrzehnte bis Jahrhunderte schluckt ein Kern ein Neutron. Wird er instabil, zerfällt er, bevor das nächste kommt, und rückt ein Element weiter. Der Weg bleibt dicht bei den stabilen Kernen. An den magischen Neutronenzahlen stockt er, weil diese Kerne Neutronen kaum einfangen.";
        return "Der Weg endet bei Blei und Bismut: Bismut-210 wird zu Polonium, und das zerfällt unter Aussendung eines Heliumkerns zurück zu Blei. Die Gipfel unten liegen bei Strontium, Barium und Blei.";
      }
      if (t < 0.05) return "Zwei Neutronensterne sind verschmolzen. In der herausgeschleuderten Materie prasseln 10²⁴ Neutronen pro Kubikzentimeter auf jeden Eisenkern. Spiel ab!";
      if (t < R_FLUT) return "Schneller Neutroneneinfang: Die Kerne schlucken Neutronen, bis sie fast auseinanderfallen, weit rechts der stabilen Kerne. Zerfällt einer, frisst er sofort nach. An den magischen Zahlen 50, 82 und 126 stauen sie sich.";
      if (fertig < l.length * 0.9) return "Der Neutronenregen ist vorbei. Die extrem neutronenreichen Kerne zerfallen schräg nach links oben zurück zu stabilen Kernen. Aus den Staus an den magischen Zahlen werden die Gipfel bei A = 80, 130 und 195.";
      return "Fertig: Selen, Tellur und Xenon, Platin und Gold. In Wirklichkeit dauern die letzten Zerfälle Stunden, Tage oder noch länger. Der hell verfolgte Kern ist als Gold-197 gelandet. Kerne, die schwerer als Bismut wurden, spalten sich oder zerfallen weiter; nur Thorium und Uran halten Milliarden Jahre.";
    }

    /* ---------- Zeichnen ---------- */
    var hinten = null;                                  // zwischengespeicherte Karte
    function geometrie() {
      var B = bild.b, H = bild.h, schmal = B < 560;
      var links = schmal ? 30 : 58, rechts = schmal ? 10 : 18, oben = schmal ? 62 : 50, fuss = schmal ? 36 : 22;
      var histH = schmal ? 96 : 118, unten = histH + (schmal ? 62 : 70);
      var kw = (B - links - rechts) / (N_MAX - N_MIN + 1), kh = (H - oben - unten) / (Z_MAX - Z_MIN + 1);
      return { B: B, H: H, schmal: schmal, links: links, oben: oben, kw: kw, kh: kh, histY: H - histH - fuss, histH: histH, fuss: fuss,
        x: function (N) { return links + (N - N_MIN) * kw; }, y: function (Z) { return oben + (Z_MAX - Z) * kh; } };
    }
    function karteMalen(g) {
      var k = document.createElement("canvas"), dpr = bild.dpr || 1;
      k.width = Math.round(g.B * dpr); k.height = Math.round(g.H * dpr);
      var c = k.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie");
      rund(c, 0, 0, g.B, g.H, 12); c.fillStyle = rgba(himmel); c.fill();
      /* Kästchen */
      KARTE.forEach(function (e) {
        for (var N = e[1]; N <= e[2]; N++) {
          var st = stabil(e[0], N);
          c.fillStyle = st ? rgba(farbe("hr-a"), 0.62) : rgba(text, 0.055);
          c.fillRect(g.x(N) + 0.3, g.y(e[0]) + 0.3, Math.max(g.kw - 0.6, 0.8), Math.max(g.kh - 0.6, 0.8));
        }
      });
      /* magische Zahlen */
      MAGISCH.forEach(function (n) {
        c.setLineDash([3, 4]); c.lineWidth = 1; c.strokeStyle = rgba(farbe("hr-titel"), 0.45);
        c.beginPath(); c.moveTo(g.x(n + 0.5), g.oben - 6); c.lineTo(g.x(n + 0.5), g.y(Z_MIN - 1)); c.stroke();
        c.setLineDash([]);
        schrift(c, "600 11px", rgba(farbe("hr-titel"), 0.9), (g.schmal ? "" : "N = ") + n, g.x(n + 0.5), g.oben - 10, "center", himmel);
      });

      /* Wege, schwach */
      function linieWeg(weg, f) {
        c.strokeStyle = f; c.lineWidth = 1.2; c.beginPath();
        weg.forEach(function (e, i) { var x = g.x(e[1] + 0.5), y = g.y(e[0] - 0.5); if (i) c.lineTo(x, y); else c.moveTo(x, y); });
        c.stroke();
      }
      if (z0.modus === "s") linieWeg(S_WEG, rgba(farbe("stern-si"), 0.3));
      else linieWeg(R_WEG, rgba(farbe("stern-he"), 0.35));
      /* Achsen */
      [[26, "Eisen"], [47, "Silber"], [56, "Barium"], [79, "Gold"], [92, "Uran"]].forEach(function (p) {
        var y = g.y(p[0] - 0.5) + 4;
        schrift(c, "600 11px", rgba(schwach), g.schmal ? NAMEN[p[0] - 1][0] : p[1], g.links - 6, y, "right", himmel);
      });
      schrift(c, "500 11px", rgba(schwach), "Neutronen →", g.x(N_MAX + 1), g.y(Z_MIN - 1) + 14, "right", himmel);
      schrift(c, "500 11px", rgba(schwach), "↑ Protonen", 8, g.schmal ? 38 : g.oben - 10, "left", himmel);
      /* Histogramm-Rahmen */
      c.strokeStyle = rgba(linie); c.lineWidth = 1;
      c.beginPath(); c.moveTo(g.links, g.histY + g.histH); c.lineTo(g.x(N_MAX + 1), g.histY + g.histH); c.stroke();
      [60, 100, 150, 200].forEach(function (A) {
        var x = histX(g, A);
        schrift(c, "500 10px", rgba(schwach), String(A), x, g.histY + g.histH + 13, "center", null);
      });
      schrift(c, "500 11px", rgba(schwach), "Massenzahl A", g.x(N_MAX + 1), g.histY + g.histH + (g.schmal ? 28 : 13), "right", himmel);
      schrift(c, "600 11px", rgba(schwach), "Was entstanden ist (Häufigkeit)", g.x(N_MAX + 1), g.histY + 4, "right", himmel);
      return k;
    }
    function histX(g, A) { return g.links + (A - 56) / (250 - 56) * (g.x(N_MAX + 1) - g.links); }

    var schluessel = "";
    function malen(zeit) {
      var c = bild.ctx, g = geometrie();
      var sch = g.B + "x" + g.H + document.documentElement.getAttribute("data-theme") + z0.modus;
      if (!hinten || sch !== schluessel) { hinten = karteMalen(g); schluessel = sch; }
      c.save();
      c.clearRect(0, 0, g.B, g.H);
      c.drawImage(hinten, 0, 0, g.B, g.H);
      var d = cache.lagen ? cache : rechne(), s = z0.modus === "s", t = d.t;
      var himmel = farbe("hr-himmel"), titel = farbe("hr-titel"), text = farbe("hr-text");
      var fs = farbe(s ? "stern-si" : "stern-he"), fz = farbe("stern-sn-2"), weiss = [255, 255, 255, 1];

      /* Neutronenregen beim r-Prozess */
      if (!s && t < R_FLUT) {
        var rr = zufall(9), dichte = g.schmal ? 70 : 140, ph = wenigBewegung ? 0 : zeit;
        c.fillStyle = rgba(farbe("stern-n"), 0.5);
        for (var j = 0; j < dichte; j++) {
          var x0 = rr() * g.B, y0 = rr() * g.histY, v = 60 + rr() * 80;
          var x = (x0 + ph * v) % g.B, y = (y0 + ph * v * 0.35) % g.histY;
          c.fillRect(x, y, 1.6, 1.6);
        }
      }

      /* Kerne */
      var anz = {};
      c.globalCompositeOperation = "lighter";
      var r0 = Math.max(Math.min(g.kw, g.kh) * 0.9, 1.6);
      d.lagen.forEach(function (q, i) {
        if (i === 0 || q.verloren) return;
        var key = q.Z + "," + q.N;
        anz[key] = (anz[key] || 0) + 1;
      });
      Object.keys(anz).forEach(function (key) {
        var p = key.split(","), Z = +p[0], N = +p[1], n = anz[key];
        var x = g.x(N + 0.5), y = g.y(Z - 0.5), st = stabil(Z, N);
        var col = st ? mische(fs, weiss, 0.35) : s ? fs : fz;
        if (!s && t < R_FLUT && !st) col = fs;
        var rad = r0 * (1 + Math.min(Math.sqrt(n) * 0.3, 1.8)) * 1.6;
        var gr = c.createRadialGradient(x, y, 0, x, y, rad);
        gr.addColorStop(0, rgba(mische(col, weiss, Math.min(n / 40, 0.6)), Math.min(0.45 + n * 0.04, 0.95)));
        gr.addColorStop(0.4, rgba(col, Math.min(0.25 + n * 0.02, 0.6))); gr.addColorStop(1, rgba(col, 0));
        c.fillStyle = gr; c.beginPath(); c.arc(x, y, rad, 0, 2 * Math.PI); c.fill();
      });
      c.globalCompositeOperation = "source-over";

      /* verfolgter Kern mit Spur */
      var t0 = d.lagen[0];
      c.lineJoin = "round"; c.lineCap = "round";
      c.strokeStyle = rgba(weiss, 0.85); c.lineWidth = 1.8;
      c.beginPath();
      if (s) {
        for (var k2 = 0; k2 <= t0.k; k2++) {
          var e = S_WEG[k2], xx = g.x(e[1] + 0.5), yy = g.y(e[0] - 0.5);
          if (k2) c.lineTo(xx, yy); else c.moveTo(xx, yy);
        }
      } else if (t >= TEILCHEN.r[0].zeiten[0]) {
        var kmax = t0.k === undefined ? 0 : t0.k;
        c.moveTo(g.x(30.5), g.y(25.5));
        for (var k3 = 0; k3 <= kmax; k3++) c.lineTo(g.x(R_WEG[k3][1] + 0.5), g.y(R_WEG[k3][0] - 0.5));
        if (t > TEILCHEN.r[0].ende) c.lineTo(g.x(t0.N + 0.5), g.y(t0.Z - 0.5));
      }
      c.stroke();
      var tx = g.x(t0.N + 0.5), ty = g.y(t0.Z - 0.5);
      var gl = c.createRadialGradient(tx, ty, 0, tx, ty, 13);
      gl.addColorStop(0, "rgba(255,255,255,1)"); gl.addColorStop(0.35, rgba(fs, 0.8)); gl.addColorStop(1, rgba(fs, 0));
      c.fillStyle = gl; c.beginPath(); c.arc(tx, ty, 13, 0, 2 * Math.PI); c.fill();
      var etikett = name(t0.Z) + "-" + (t0.Z + t0.N);
      var ex = tx + 14, an = "left";
      if (ex > g.B - 120) { ex = tx - 14; an = "right"; }
      schrift(c, "700 12px", rgba(text), etikett, ex, ty - 8, an, himmel);

      /* Histogramm */
      var hist = {}, maxH = 1;
      d.lagen.forEach(function (q) {
        if (!q.fertig || q.verloren) return;
        var A = q.Z + q.N; hist[A] = (hist[A] || 0) + 1; if (hist[A] > maxH) maxH = hist[A];
      });
      var bw = Math.max((histX(g, 250) - histX(g, 56)) / 194, 1);
      Object.keys(hist).forEach(function (A) {
        var hh = Math.sqrt(hist[A] / Math.max(maxH, 12)) * (g.histH - 22);
        var x = histX(g, +A) - bw / 2;
        var gb = c.createLinearGradient(0, g.histY + g.histH - hh, 0, g.histY + g.histH);
        gb.addColorStop(0, rgba(mische(fs, weiss, 0.3), 0.95)); gb.addColorStop(1, rgba(fs, 0.35));
        c.fillStyle = gb; c.fillRect(x, g.histY + g.histH - hh, Math.max(bw - 0.4, 1), hh);
      });
      var GIPFEL = s ? [[88, "Strontium"], [138, "Barium"], [208, "Blei"]] : [[80, "Selen"], [130, "Tellur, Xenon"], [195, "Platin, Gold"]];
      GIPFEL.forEach(function (p) {
        var summe = 0;
        for (var a = p[0] - 4; a <= p[0] + 4; a++) summe += hist[a] || 0;
        if (summe < 6) return;
        var spitze = 0;
        for (var b = p[0] - 4; b <= p[0] + 4; b++) spitze = Math.max(spitze, hist[b] || 0);
        var hh2 = Math.sqrt(spitze / Math.max(maxH, 12)) * (g.histH - 22);
        schrift(c, "700 11px", rgba(titel), p[1], histX(g, p[0]), g.histY + g.histH - hh2 - 6, "center", himmel);
      });

      /* Kopf */
      schrift(c, g.schmal ? "700 14px" : "700 16px", rgba(titel), s ? "Langsam: s-Prozess" : "Schnell: r-Prozess", g.B - 14, g.schmal ? 22 : 26, "right", himmel);
      schrift(c, "500 12px", rgba(text), zeitText(t), g.B - 14, g.schmal ? 38 : 44, "right", himmel);
      c.restore();
    }

    /* Bewegung des Neutronenregens nur, solange man die Grafik sieht */
    var sichtbar = false, laeuft = false;
    function schleife() {
      if (!sichtbar || wenigBewegung || z0.modus === "s" || zeitVon(z0.u) >= R_FLUT) { laeuft = false; return; }
      malen(jetzt());
      requestAnimationFrame(schleife);
    }
    function wecken() { if (sichtbar && !laeuft && !wenigBewegung) { laeuft = true; requestAnimationFrame(schleife); } }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; wecken(); }).observe(bild.canvas);
    }
    var altZeigen = zeigen;
    zeigen = function () { altZeigen(); wecken(); };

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

  I.modell("neutronenfang", neutronenfang);
})(window.Interaktiv);
