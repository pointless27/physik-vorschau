/* =========================================================================
   MODELL ZUR SEITE themen/astrophysik/fruehes-universum.html
   urknallOfen: die ersten Minuten im Zeitraffer. 64 Kernbausteine in einem
   mitwachsenden Ausschnitt; wie viele davon Neutron, Proton oder Helium sind,
   kommt aus der unten gerechneten Urknall-Nukleosynthese. Bahnen, Licht
   und Elektronen sind nur Anschauung.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

/* PHYSIK (Urknall-Nukleosynthese mit sechs Teilchensorten)
     Temperatur T in MeV (1 MeV entspricht 11,6045 Mrd. K), T9 in Mrd. K.
     Expansion: H = √(8πGρ/3) mit Photonen, Elektronen/Positronen (numerisch,
     mit Masse) und drei Neutrinosorten; T(a) aus der Entropieerhaltung.
     n ↔ p: Born-Raten (sechs schwache Prozesse), geeicht an der
     Lebensdauer des freien Neutrons (878,4 s).
     Kernreaktionen: Raten-Fits aus Smith, Kawano & Malaney (1993),
     N_A⟨σv⟩ in cm³/(mol·s); Rückreaktionen aus dem detaillierten Gleichgewicht.
     Geprüft: Helium-4 24,3 % (genaue Rechnungen 24,7 %), Deuterium je
     Wasserstoffkern 2,8 · 10⁻⁵ (gemessen 2,5 · 10⁻⁵).
     Geprüft 2026-12-30 (nachgerechnet in Python): Raten-Fits aus dem Gedächtnis eingetragen, nur über das Ergebnis geprüft. */
  var MEV_T9 = 11.6045, ME = 0.51100, QNP = 1.29333, TAU_N = 878.4;
  var RHO_B0 = 4.21e-31;                 // heutige Dichte normaler Materie, g/cm³ (Ω_b h² = 0,0224)
  var T0 = 2.7255 / 1e9 / MEV_T9;        // heutige Strahlungstemperatur in MeV

  function simpson(f, a, b, n) {
    var h = (b - a) / n, s = f(a) + f(b);
    for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }
  function fermi(x) { return x > 500 ? 0 : 1 / (Math.exp(x) + 1); }

  // Elektronen + Positronen: Energiedichte und Druck in MeV⁴ (ħ = c = 1)
  function elektronen(T) {
    var m = ME / T, k = 2 / (Math.PI * Math.PI) * Math.pow(T, 4);
    var rho = simpson(function (q) { var e = Math.sqrt(q * q + m * m); return q * q * e * fermi(e); }, 0, 30, 120);
    var p = simpson(function (q) { var e = Math.sqrt(q * q + m * m); return e ? q * q * q * q / (3 * e) * fermi(e) : 0; }, 0, 30, 120);
    return { rho: k * rho, p: k * p };
  }

  // schwache Raten n→p und p→n in 1/s (T Photonen, Tn Neutrinos)
  var LAMBDA0 = 0;
  function schwach(T, Tn) {
    var q = QNP / ME, z = ME / T, zn = ME / Tn;
    function kern(e) { return e * Math.sqrt(Math.max(0, e * e - 1)); }
    if (!LAMBDA0) LAMBDA0 = simpson(function (e) { return kern(e) * (q - e) * (q - e); }, 1, q, 400);
    // Substitution e = 1 + u² glättet die Wurzel am unteren Rand
    function integral(f, a, b) {
      var u1 = Math.sqrt(a - 1), u2 = Math.sqrt(b - 1);
      return simpson(function (u) { return f(1 + u * u) * 2 * u; }, u1, u2, 160);
    }
    var oben = q + 40 * Math.max(T, Tn) / ME;
    var np = integral(function (e) { return kern(e) * (e + q) * (e + q) * fermi(e * z) * (1 - fermi((e + q) * zn)); }, 1, oben)
      + integral(function (e) { return kern(e) * (e - q) * (e - q) * fermi((e - q) * zn) * (1 - fermi(e * z)); }, q, oben)
      + integral(function (e) { return kern(e) * (q - e) * (q - e) * (1 - fermi(e * z)) * (1 - fermi((q - e) * zn)); }, 1, q);
    var pn = integral(function (e) { return kern(e) * (e + q) * (e + q) * (1 - fermi(e * z)) * fermi((e + q) * zn); }, 1, oben)
      + integral(function (e) { return kern(e) * (e - q) * (e - q) * (1 - fermi((e - q) * zn)) * fermi(e * z); }, q, oben)
      + integral(function (e) { return kern(e) * (q - e) * (q - e) * fermi(e * z) * fermi((q - e) * zn); }, 1, q);
    return { np: np / LAMBDA0 / TAU_N, pn: pn / LAMBDA0 / TAU_N };
  }

  // Kernreaktionen: [Edukte, Produkte, Rate(T9), Rückfaktor(T9)]
  // Reihenfolge der Sorten: 0 n, 1 p, 2 D, 3 T, 4 ³He, 5 ⁴He; −1 = Photon
  function hoch(x, e) { return Math.pow(x, e); }
  function reihe(t, c) {
    var u = hoch(t, 1 / 3);
    return 1 + u * (c[0] + u * (c[1] + u * (c[2] + u * (c[3] + u * c[4]))));
  }
  var REAKTIONEN = [
    [[0, 1], [2, -1], function (t) {
      var w = Math.sqrt(t);
      return 4.742e4 * (1 + w * (-0.8504 + w * (0.4895 + w * (-0.09623 + w * (8.471e-3 - w * 2.8e-4)))));
    }, function (t) { return 4.71e9 * hoch(t, 1.5) * Math.exp(-25.82 / t); }],
    [[2, 1], [4, -1], function (t) {
      return 2.65e3 * hoch(t, -2 / 3) * Math.exp(-3.720 / hoch(t, 1 / 3)) * reihe(t, [0.112, 1.99, 1.56, 0.162, 0.324]);
    }, function (t) { return 1.63e10 * hoch(t, 1.5) * Math.exp(-63.750 / t); }],
    [[2, 2], [4, 0], function (t) {
      return 3.95e8 * hoch(t, -2 / 3) * Math.exp(-4.259 / hoch(t, 1 / 3)) * reihe(t, [0.098, 0.765, 0.525, 9.61e-3, 0.0167]);
    }, function (t) { return 1.73 * Math.exp(-37.935 / t); }],
    [[2, 2], [3, 1], function (t) {
      return 4.17e8 * hoch(t, -2 / 3) * Math.exp(-4.258 / hoch(t, 1 / 3)) * reihe(t, [0.098, 0.518, 0.355, -0.010, -0.018]);
    }, function (t) { return 1.73 * Math.exp(-46.798 / t); }],
    [[4, 0], [3, 1], function (t) { return 7.21e8 * (1 - 0.508 * Math.sqrt(t) + 0.228 * t); },
      function (t) { return 1.002 * Math.exp(-8.864 / t); }],
    [[3, 2], [5, 0], function (t) {
      return 1.063e11 * hoch(t, -2 / 3) * Math.exp(-4.559 / hoch(t, 1 / 3) - hoch(t / 0.0754, 2)) * reihe(t, [0.092, -0.375, -0.242, 33.82, 55.42])
        + 8.047e8 * hoch(t, -2 / 3) * Math.exp(-0.4857 / t);
    }, function (t) { return 5.54 * Math.exp(-204.127 / t); }],
    [[4, 2], [5, 1], function (t) {
      return 5.021e10 * hoch(t, -2 / 3) * Math.exp(-7.144 / hoch(t, 1 / 3) - hoch(t / 0.270, 2)) * reihe(t, [0.058, 0.603, 0.245, 6.97, 7.19])
        + 5.212e8 / Math.sqrt(t) * Math.exp(-1.762 / t);
    }, function (t) { return 5.55 * Math.exp(-212.980 / t); }]
  ];

  // Gleichungssystem A·x = b (Gauß mit Pivotsuche), n = 6
  function loese(A, b) {
    var n = b.length, i, j, k;
    for (i = 0; i < n; i++) {
      var p = i;
      for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      var r = A[i]; A[i] = A[p]; A[p] = r;
      var s = b[i]; b[i] = b[p]; b[p] = s;
      for (j = i + 1; j < n; j++) {
        var f = A[j][i] / A[i][i];
        if (!f) continue;
        for (k = i; k < n; k++) A[j][k] -= f * A[i][k];
        b[j] -= f * b[i];
      }
    }
    for (i = n - 1; i >= 0; i--) {
      for (j = i + 1; j < n; j++) b[i] -= A[i][j] * b[j];
      b[i] /= A[i][i];
    }
    return b;
  }

  /* Hintergrund: Temperatur, Expansionsrate und schwache Raten für N + 1
     Zeitpunkte. Hängt nicht von den Schaltern ab und wird nur einmal
     gerechnet, auf GROB Stützstellen, dazwischen logarithmisch interpoliert. */
  var N = 1500, GROB = 100, T_AN = 8, T_AUS = 0.012;
  var DLN = Math.log(T_AN / T_AUS) / N;
  var RHO_EINHEIT = 2.3201e5;            // 1 MeV⁴ (ħ = c = 1) in g/cm³
  var hintergrund = null;

  function baueHintergrund() {
    var grob = [], s0 = null, T = T_AN, el, i, k, schritt = N / GROB;
    function entropie(x, Tn) {
      el = elektronen(x);
      return (4 / 45 * Math.PI * Math.PI * hoch(x, 4) + el.rho + el.p) / x / hoch(Tn, 3);
    }
    for (i = 0; i <= GROB; i++) {
      var Tn = T_AN * Math.exp(-i * schritt * DLN);
      if (s0 === null) s0 = entropie(T, Tn);
      else {
        T *= Math.exp(-schritt * DLN);
        for (k = 0; k < 5; k++) T *= hoch(s0 / entropie(T, Tn), 1 / 3);
        entropie(T, Tn);
      }
      var licht = Math.PI * Math.PI / 15 * hoch(T, 4);
      var rho = licht + el.rho + 7 / 8 * 3 * Math.PI * Math.PI / 15 * hoch(Tn, 4);
      var w = schwach(T, Tn);
      grob.push({
        T: T, np: w.np, pn: Math.max(w.pn, 1e-300), e: Math.max(el.rho / licht, 1e-300),
        H: Math.sqrt(8 * Math.PI * 6.6743e-8 / 3 * rho * RHO_EINHEIT)
      });
    }
    hintergrund = [];
    for (i = 0; i <= N; i++) {
      var g = Math.min(GROB - 1, Math.floor(i / schritt)), u = i / schritt - g, q = {};
      ["T", "np", "pn", "e", "H"].forEach(function (s) {
        q[s] = Math.exp((1 - u) * Math.log(grob[g][s]) + u * Math.log(grob[g + 1][s]));
      });
      q.Tn = T_AN * Math.exp(-i * DLN);
      hintergrund.push(q);
    }
  }

  /* Rechnet den ganzen Verlauf durch. dichte: Faktor auf die normale Materie,
     tempo: Faktor auf die Expansionsrate. Ergebnis: Liste
     {t (s), T9, e (Elektronen je Licht, Energie), rhoB (g/cm³), Massenanteile n, p, d, t3, he3, he4}. */
  function rechne(dichte, tempo) {
    if (!hintergrund) baueHintergrund();
    var liste = [], y = null, zeit = 0, alt = 0;
    for (var i = 0; i <= N; i++) {
      var q = hintergrund[i], H = tempo * q.H, t9 = q.T * MEV_T9;
      var rhoB = dichte * RHO_B0 * hoch(q.Tn / (T0 * hoch(4 / 11, 1 / 3)), 3);
      if (!y) {
        zeit = 1 / (2 * H);
        var xn = q.pn / (q.pn + q.np);   // Start im Gleichgewicht
        y = [xn, 1 - xn, 0, 0, 0, 0];
      } else {
        var dt = DLN * 2 / (H + alt);
        zeit += dt;
        y = schritt(y, dt, t9, rhoB, q);
      }
      alt = H;
      liste.push({ t: zeit, T9: t9, e: q.e, rhoB: rhoB, n: y[0], p: y[1], d: 2 * y[2], t3: 3 * y[3], he3: 3 * y[4], he4: 4 * y[5] });
    }
    return liste;
  }

  // ein implizites Euler-Schrittchen (Newton), y in mol/g
  function schritt(y0, dt, t9, rhoB, w) {
    var y = y0.slice(), it, i, j;
    var raten = REAKTIONEN.map(function (r) {
      var v = r[2](t9);
      return [v * rhoB, v * r[3](t9) * (r[1][1] < 0 ? 1 : rhoB)];
    });
    for (it = 0; it < 6; it++) {
      var F = [], J = [];
      for (i = 0; i < 6; i++) { F[i] = y0[i] - y[i]; J[i] = [0, 0, 0, 0, 0, 0]; J[i][i] = 1; }
      var fluss = function (von, nach, wert, abl) {        // Umsatz und Ableitungen eintragen
        von.forEach(function (s) { if (s >= 0) { F[s] -= dt * wert; abl.forEach(function (a) { J[s][a[0]] += dt * a[1]; }); } });
        nach.forEach(function (s) { if (s >= 0) { F[s] += dt * wert; abl.forEach(function (a) { J[s][a[0]] -= dt * a[1]; }); } });
      };
      fluss([0], [1], w.np * y[0], [[0, w.np]]);
      fluss([1], [0], w.pn * y[1], [[1, w.pn]]);
      for (j = 0; j < REAKTIONEN.length; j++) {
        var r = REAKTIONEN[j], a = r[0][0], b = r[0][1], c = r[1][0], d = r[1][1];
        var f = a === b ? 0.5 : 1;                          // gleiche Teilchen nicht doppelt zählen
        var kv = raten[j][0] * f, kr = raten[j][1] * f;
        fluss(r[0], r[1], kv * y[a] * y[b], [[a, kv * y[b]], [b, kv * y[a]]]);
        if (d < 0) fluss(r[1], r[0], kr * y[c], [[c, kr]]);
        else fluss(r[1], r[0], kr * y[c] * y[d], [[c, kr * y[d]], [d, kr * y[c]]]);
      }
      var dy = loese(J, F), gross = 0;
      for (i = 0; i < 6; i++) { y[i] = y[i] + dy[i]; gross = Math.max(gross, Math.abs(dy[i])); }
      if (gross < 1e-13) break;
    }
    for (i = 0; i < 6; i++) y[i] = Math.max(y[i], 1e-30);
    return y;
  }

  /* ---------------------------------------------------------------------
     DARSTELLUNG
     --------------------------------------------------------------------- */
  var ANZAHL = 64;                       // Kernbausteine auf der Bühne
  var T9_SONNE = 0.0157;                 // Sonnenmitte: 15,7 Mio. K
  var TEMPI = [0.1, 1 / 3, 1, 3, 10];
  var DICHTEN = [0.01, 0.1, 1, 10, 100];
  var Y_ECHT = 0.245, D_ECHT = 2.5e-5;   // gemessen (Particle Data Group 2025)

  function zeitText(t) {
    if (t < 1) return zahl(t, 2) + " s";
    if (t < 100) return zahl(t, t < 10 ? 1 : 0) + " s";
    if (t < 6000) return zahl(t / 60, t < 600 ? 1 : 0) + " min";
    return zahl(t / 3600, 1) + " h";
  }
  function gradText(t9) {
    return t9 >= 1 ? zahl(t9, t9 < 10 ? 1 : 0) + " Mrd. °C" : tausender(Math.round(t9 * 100) * 10) + " Mio. °C";
  }

  function urknallOfen(fig) {
    var z = { stelle: 0, spielt: false, tempo: 2, dichte: 2 };
    var verlauf = null, wuerfel = zufall(7);
    var baustein = [], funken = [], blitze = [], paare = [];
    var teil = geruest(fig);

    var wahlTempo = auswahl(teil.bedienung, "Das Universum dehnt sich aus:", "Tempo der Ausdehnung wählen",
      ["10× langsamer", "3× langsamer", "wie in echt", "3× schneller", "10× schneller"],
      function (i) { z.tempo = i; markiere(wahlTempo, i); neuStarten(); });
    var wahlDichte = auswahl(teil.bedienung, "Normale Materie:", "Menge der normalen Materie wählen",
      ["100× weniger", "10× weniger", "wie in echt", "10× mehr", "100× mehr"],
      function (i) { z.dichte = i; markiere(wahlDichte, i); neuStarten(); });
    markiere(wahlTempo, 2); markiere(wahlDichte, 2);

    var bild = leinwand(teil.buehne, "uo-buehne",
      "Ausschnitt des frühen Universums mit Protonen, Neutronen und Heliumkernen, darunter der Verlauf der Massenanteile",
      function (b) { return b < 560 ? Math.round(b * 1.25) : begrenze(b * 0.72, 420, 600); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.stelle >= N) aufAnfang();
      if (wenigBewegung) { z.stelle = N; angleichen(false); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { aufAnfang(); z.spielt = false; anzeigen(); malen(); });

    var werte = werteLeiste(teil.bedienung, [["t", "Zeit seit dem Urknall"], ["T", "Temperatur"],
      ["np", "Protonen je Neutron"], ["he", "Helium (Masse)"]]);

    function neuStarten() {
      var lief = z.spielt;
      verlauf = rechne(DICHTEN[z.dichte], TEMPI[z.tempo]);
      aufAnfang(); z.spielt = lief; anzeigen(); malen();
    }

    // alle Bausteine neu verteilen (Orte als Anteil der Bühne, 0 bis 1)
    function aufAnfang() {
      var i;
      wuerfel = zufall(7);
      z.stelle = 0; baustein = []; funken = []; blitze = []; paare = [];
      for (i = 0; i < ANZAHL; i++) {
        var w = wuerfel() * 2 * Math.PI;
        baustein.push({ x: 0.04 + 0.92 * wuerfel(), y: 0.06 + 0.88 * wuerfel(), vx: Math.cos(w), vy: Math.sin(w), art: "p", kern: null });
      }
      for (i = 0; i < 90; i++) {
        funken.push({ x: wuerfel(), y: wuerfel(), w: wuerfel() * 2 * Math.PI, rang: wuerfel(), licht: i < 40, plus: i % 2 });
      }
      kerne = [];
      angleichen(false);
    }
    var kerne = [];

    function jetzt() { return verlauf[Math.min(N, Math.floor(z.stelle))]; }

    /* Bringt die 64 Bausteine auf den gerechneten Stand: erst Neutronen in
       Protonen umwandeln (oder umgekehrt), dann Heliumkerne bilden. */
    function angleichen(mitBlitz) {
      var j = jetzt();
      var neutronen = Math.round(ANZAHL * (j.n + j.d / 2 + j.t3 * 2 / 3 + j.he3 / 3 + j.he4 / 2));
      var helium = Math.round(ANZAHL * j.he4 / 4);
      neutronen = Math.max(neutronen, 2 * helium);
      var frei = function (art) { return baustein.filter(function (b) { return b.art === art && !b.kern; }); };
      var anzahl = function () { return baustein.filter(function (b) { return b.art === "n"; }).length; };
      var k, b;
      for (k = anzahl(); k > neutronen; k--) {
        var ns = frei("n"); if (!ns.length) break;
        b = ns[Math.floor(wuerfel() * ns.length)]; b.art = "p";
        if (mitBlitz) blitze.push({ b: b, alter: 0, art: "zerfall" });
      }
      for (k = anzahl(); k < neutronen; k++) {
        var ps = frei("p"); if (!ps.length) break;
        b = ps[Math.floor(wuerfel() * ps.length)]; b.art = "n";
      }
      while (kerne.length < helium) {
        var n = frei("n"), p = frei("p");
        if (n.length < 2 || p.length < 2) break;
        var mitte = n[0];
        var nah = function (liste) {
          return liste.filter(function (q) { return q !== mitte; }).sort(function (q, r) { return abstand(q, mitte) - abstand(r, mitte); });
        };
        var pn = nah(p), kern = { teile: [mitte, nah(n)[0], pn[0], pn[1]], x: 0, y: 0, vx: mitte.vx, vy: mitte.vy, alter: mitBlitz ? 0 : 9 };
        kern.teile.forEach(function (q) { q.kern = kern; kern.x += q.x / 4; kern.y += q.y / 4; });
        kerne.push(kern);
        if (mitBlitz) blitze.push({ b: kern, alter: -0.35, art: "fusion" });
      }
      paare = paare.filter(function (q) { return !q.a.kern && !q.b.kern && q.a.art !== q.b.art; });
    }
    function abstand(a, b) { return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y); }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      vorwaerts(dt);
      if (z.stelle >= N) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    // ein Bildschritt: ganze Fahrt etwa 25 s, gebremst, während die Kerne entstehen
    function vorwaerts(dt) {
      var t9 = jetzt().T9, bremse = t9 > 0.55 && t9 < 1.15 ? 0.4 : t9 > 1.15 && t9 < 4 ? 1.1 : 1;
      z.stelle = Math.min(N, z.stelle + dt * 80 * bremse);
      angleichen(true);
      var lauf = dt * (0.05 + 0.05 * begrenze(Math.log(t9 / 0.2) / 6, 0, 1));
      function wandern(q) {
        q.x += q.vx * lauf; q.y += q.vy * lauf;
        if (q.x < 0.03) q.vx = Math.abs(q.vx); if (q.x > 0.97) q.vx = -Math.abs(q.vx);
        if (q.y < 0.05) q.vy = Math.abs(q.vy); if (q.y > 0.95) q.vy = -Math.abs(q.vy);
      }
      baustein.forEach(function (q) { if (!q.kern) wandern(q); });
      kerne.forEach(function (q) { q.alter += dt; wandern(q); });
      funken.forEach(function (q) {
        var v = dt * (q.licht ? 0.9 : 0.35);
        q.x = (q.x + Math.cos(q.w) * v + 1) % 1; q.y = (q.y + Math.sin(q.w) * v + 1) % 1;
      });
      // kurzlebiges Deuterium: Paare, die das Licht gleich wieder zerlegt
      if (jetzt().T9 > 0.95 && jetzt().T9 < 12 && paare.length < 3 && wuerfel() < dt * 2.5) {
        var n = baustein.filter(function (q) { return q.art === "n" && !q.kern && !paare.some(function (r) { return r.a === q; }); });
        var p = baustein.filter(function (q) { return q.art === "p" && !q.kern && !paare.some(function (r) { return r.b === q; }); });
        if (n.length && p.length) {
          var a = n[Math.floor(wuerfel() * n.length)];
          p.sort(function (q, r) { return abstand(q, a) - abstand(r, a); });
          paare.push({ a: a, b: p[0], alter: 0 });
        }
      }
      paare = paare.filter(function (q) {
        q.alter += dt;
        if (q.alter < 0.8) {
          var mx = (q.a.x + q.b.x) / 2, my = (q.a.y + q.b.y) / 2, s = Math.min(1, dt * 7);
          var d = 0.5 * 2.1 * radius() / bild.b, hoehe = d * bild.b / feld();
          var w = Math.atan2(q.b.y - q.a.y, q.b.x - q.a.x);
          q.a.x += (mx - d * Math.cos(w) - q.a.x) * s; q.a.y += (my - hoehe * Math.sin(w) - q.a.y) * s;
          q.b.x += (mx + d * Math.cos(w) - q.b.x) * s; q.b.y += (my + hoehe * Math.sin(w) - q.b.y) * s;
          return true;
        }
        blitze.push({ b: { x: (q.a.x + q.b.x) / 2, y: (q.a.y + q.b.y) / 2 }, alter: 0, art: "bruch" });
        var r = wuerfel() * 2 * Math.PI;
        q.a.vx = Math.cos(r); q.a.vy = Math.sin(r); q.b.vx = -q.a.vx; q.b.vy = -q.a.vy;
        return false;
      });
      blitze = blitze.filter(function (q) { q.alter += dt; return q.alter < 0.6; });
    }

    function fazit() {
      var e = verlauf[N], y = e.he4, d = e.d / 2 / e.p, prozent = zahl(y * 100, y < 0.1 ? 1 : 0);
      if (z.tempo === 2 && z.dichte === 2) {
        return "Fertig: " + prozent + " % Helium, der Rest fast nur Wasserstoff. Das passt zu den 24,5 %, die man in fast unberührtem Gas misst.";
      }
      var satz = "Fertig: " + prozent + " % Helium. ";
      if (z.dichte < 2 && z.tempo >= 2 && y < 0.2) satz += "Protonen und Neutronen trafen sich zu selten, die meisten Neutronen fanden keinen Partner und zerfallen. ";
      else if (z.tempo < 2) satz += "Die Neutronen hatten Zeit, sich in Protonen umzuwandeln, bevor Kerne halten konnten. ";
      else if (z.tempo > 2) satz += y > 0.28 ? "Die Temperatur fiel so schnell, dass viel mehr Neutronen übrig blieben. Sterne hätten entsprechend weniger Wasserstoff zum Verbrennen. "
        : "Es blieben viel mehr Neutronen übrig, aber sie trafen zu selten auf Protonen. ";
      else if (Math.abs(y - Y_ECHT) < 0.03) satz += "Beim Helium fällt der Unterschied kaum auf, beim Deuterium schon: ";
      if (d < D_ECHT / 2) return satz + (d < D_ECHT / 1000 ? "Deuterium gäbe es praktisch keines." : "Deuterium bliebe " + tausender(Math.round(D_ECHT / d)) + "-mal weniger als gemessen.");
      if (d > D_ECHT * 2) return satz + "Deuterium bliebe " + tausender(Math.round(d / D_ECHT)) + "-mal mehr als gemessen.";
      return satz + "Gemessen sind 24,5 %.";
    }

    function anzeigen() {
      var j = jetzt(), neutr = j.n + j.d / 2 + j.t3 * 2 / 3 + j.he3 / 3 + j.he4 / 2;
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      werte.t.textContent = zeitText(j.t);
      werte.T.textContent = gradText(j.T9);
      werte.np.textContent = zahl((1 - neutr) / neutr, neutr > 0.09 ? 1 : 0);
      werte.he.textContent = zahl(j.he4 * 100, 1) + " %";
      var satz = z.stelle === 0 ? "Start bei 90 Milliarden Grad. Drück auf „Abspielen“."
        : z.stelle >= N ? fazit()
        : j.T9 > 10 ? "Protonen und Neutronen verwandeln sich ständig ineinander. Dazwischen schwirren Elektronen und Positronen, etwa so viele wie Lichtteilchen."
        : j.T9 > 4 ? "Die Umwandlung schläft ein. Elektronen und Positronen vernichten sich gegenseitig zu Licht."
        : j.he4 < 0.01 && j.T9 > 0.85 ? "Warten auf Abkühlung: Jedes Paar aus Proton und Neutron wird sofort wieder zerschossen. Nebenbei zerfallen Neutronen."
        : j.n > 0.004 && j.T9 > 0.4 && (z.dichte === 0 || z.dichte === 1 && z.tempo === 4) ? "Jetzt würden die Paare halten, aber die Kernbausteine treffen sich kaum noch."
        : j.n > 0.004 && j.T9 > 0.4 ? "Jetzt halten die Paare. In wenigen Minuten landen fast alle Neutronen in Heliumkernen."
        : "Zu kalt und zu dünn: Die Fusion ist vorbei, die Mischung bleibt stehen.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function feld() { return Math.round(bild.h * (bild.b < 560 ? 0.62 : 0.64)); }   // Höhe der Teilchen-Bühne
    function radius() { return begrenze(bild.b / 95, 4.6, 8); }

    function malen() {
      if (!verlauf) return;
      var c = bild.ctx, b = bild.b, hh = feld(), r = radius(), j = jetzt();
      c.fillStyle = rgba(farbe("hr-himmel")); c.fillRect(0, 0, b, bild.h);
      c.save();
      c.beginPath(); c.rect(0, 0, b, hh); c.clip();
      // Glut: bläulich weiß, gelb, orange, rot, dunkel (Anschauung, echtes Licht wäre Gammastrahlung)
      var heiss = begrenze(Math.log(j.T9 / 0.2) / Math.log(93 / 0.2), 0, 1);
      var stufen = [farbe("hr-m"), farbe("hr-k"), farbe("hr-g"), farbe("hr-a")], s = heiss * 2.999, i0 = Math.floor(s);
      var glut = mische(stufen[i0], stufen[i0 + 1], s - i0);
      var g = c.createRadialGradient(b / 2, hh / 2, 0, b / 2, hh / 2, Math.max(b, hh) * 0.62);
      g.addColorStop(0, rgba(glut, 0.06 + 0.64 * heiss)); g.addColorStop(1, rgba(glut, 0.02 + 0.3 * heiss));
      c.fillStyle = g; c.fillRect(0, 0, b, hh);

      // Licht (Striche) und Elektronen/Positronen (Punkte); e = 1,75 heißt: voll vorhanden
      var anteilE = j.e / 1.75, cE = farbe("stern-elektron"), cP = farbe("hr-k"), cL = farbe("hr-f");
      c.lineWidth = 1.2;
      funken.forEach(function (q) {
        var x = q.x * b, y = q.y * hh;
        if (q.licht) {
          var l = 5 + 9 * (1 - heiss);
          c.strokeStyle = rgba(cL, 0.16 + 0.5 * heiss);
          c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * Math.cos(q.w), y - l * Math.sin(q.w)); c.stroke();
        } else if (q.rang < anteilE) {
          c.fillStyle = rgba(q.plus ? cP : cE, 0.95);
          c.beginPath(); c.arc(x, y, Math.max(1.6, r * 0.28), 0, 7); c.fill();
        }
      });

      // Kernbausteine
      var fN = farbe("stern-n"), fP = farbe("stern-nebel-2"), rand = farbe("hr-himmel");
      function kugel(x, y, art) {
        c.fillStyle = rgba(art === "n" ? fN : fP);
        c.strokeStyle = rgba(rand, 0.9); c.lineWidth = 1;
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
      }
      paare.forEach(function (q) {
        c.strokeStyle = rgba(farbe("hr-text"), 0.8 * Math.min(1, q.alter * 4)); c.lineWidth = 1.5;
        c.beginPath(); c.arc((q.a.x + q.b.x) / 2 * b, (q.a.y + q.b.y) / 2 * hh, r * 2.6, 0, 7); c.stroke();
      });
      baustein.forEach(function (q) { if (!q.kern) kugel(q.x * b, q.y * hh, q.art); });
      kerne.forEach(function (k) {
        var x = k.x * b, y = k.y * hh, u = begrenze(k.alter / 0.35, 0, 1), he = farbe("stern-he");
        var schein = c.createRadialGradient(x, y, r, x, y, r * 4);
        schein.addColorStop(0, rgba(he, 0.55 * u)); schein.addColorStop(1, rgba(he, 0));
        c.fillStyle = schein; c.beginPath(); c.arc(x, y, r * 4, 0, 7); c.fill();
        k.teile.forEach(function (q, i) {
          var w = Math.PI / 4 + i * Math.PI / 2 + (i === 1 ? Math.PI / 2 : i === 2 ? -Math.PI / 2 : 0);
          kugel((q.x + (k.x - q.x) * u) * b + u * r * 1.05 * Math.cos(w), (q.y + (k.y - q.y) * u) * hh + u * r * 1.05 * Math.sin(w), q.art);
        });
      });
      blitze.forEach(function (q) {
        if (q.alter < 0) return;
        var u = q.alter / 0.6, f = farbe(q.art === "fusion" ? "stern-he" : q.art === "bruch" ? "hr-text" : "stern-elektron");
        c.strokeStyle = rgba(f, 1 - u); c.lineWidth = q.art === "fusion" ? 3 : 1.6;
        c.beginPath(); c.arc(q.b.x * b, q.b.y * hh, r * (1.4 + (q.art === "fusion" ? 6 : 3) * u), 0, 7); c.stroke();
      });

      // Schilder in der Bühne
      var klein = b < 560;
      function schild(x, y, t, stil, f, anker) {
        c.font = stil + " Inter, sans-serif"; c.textAlign = anker || "left"; c.textBaseline = "alphabetic";
        c.lineWidth = 4; c.lineJoin = "round"; c.strokeStyle = rgba(rand, 0.75);
        c.strokeText(t, x, y); c.fillStyle = rgba(f); c.fillText(t, x, y);
      }
      schild(14, klein ? 28 : 34, zeitText(j.t), "600 " + (klein ? 20 : 26) + "px", farbe("hr-text"));
      var fach = j.T9 / T9_SONNE;
      schild(14, klein ? 45 : 54, tausender(fach >= 100 ? Math.round(fach / 10) * 10 : Math.round(fach)) + "-mal so heiß wie die Sonnenmitte", (klein ? 11 : 12.5) + "px", farbe("hr-text"));
      c.restore();

      // Verlauf: Massenanteile über der Zeit (logarithmisch), wächst mit
      var x0 = klein ? 42 : 46, x1 = b - 14, y0 = hh + 26, y1 = bild.h - 24;
      var lt0 = Math.log10(verlauf[0].t), lt1 = Math.log10(verlauf[N].t);
      function px(t) { return x0 + (Math.log10(t) - lt0) / (lt1 - lt0) * (x1 - x0); }
      function py(v) { return y1 - v * (y1 - y0); }
      var bis = Math.min(N, Math.floor(z.stelle)), i;
      function band(unten, oben, f) {
        c.beginPath();
        for (i = 0; i <= bis; i += 5) c.lineTo(px(verlauf[i].t), py(oben(verlauf[i])));
        c.lineTo(px(verlauf[bis].t), py(oben(verlauf[bis])));
        c.lineTo(px(verlauf[bis].t), py(unten(verlauf[bis])));
        for (i = bis - bis % 5; i >= 0; i -= 5) c.lineTo(px(verlauf[i].t), py(unten(verlauf[i])));
        c.closePath(); c.fillStyle = rgba(f, 0.78); c.fill();
      }
      var he = function (v) { return v.he4; }, hn = function (v) { return v.he4 + v.n; };
      band(function () { return 0; }, he, farbe("stern-he"));
      band(he, hn, fN);
      band(hn, function () { return 1; }, fP);
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
      var schwach2 = farbe("hr-text-schwach");
      c.font = "11px Inter, sans-serif"; c.fillStyle = rgba(schwach2); c.textAlign = "right"; c.textBaseline = "middle";
      ["0 %", "50 %", "100 %"].forEach(function (t, k) { c.fillText(t, x0 - 5, py(k / 2)); });
      c.textAlign = "center"; c.textBaseline = "alphabetic";
      [[0.1, "0,1 s"], [1, "1 s"], [10, "10 s"], [60, "1 min"], [300, "5 min"], [3600, "1 h"], [36000, "10 h"]].forEach(function (m) {
        var x = px(m[0]); if (x < x0 + 8 || x > x1 - 8) return;
        c.fillText(m[1], x, y1 + 15);
        c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y1 + 4); c.stroke();
      });
      c.textAlign = "left";
      var lx = x0;
      [["Proton", fP], ["Neutron", fN], ["Helium", farbe("stern-he")]].forEach(function (m) {
        c.fillStyle = rgba(m[1]); c.beginPath(); c.arc(lx + 5, hh + 13, 4.5, 0, 7); c.fill();
        c.fillStyle = rgba(farbe("hr-text")); c.fillText(m[0], lx + 14, hh + 17); lx += 24 + c.measureText(m[0]).width;
      });
      c.textAlign = "right"; c.fillStyle = rgba(schwach2);
      var titel = klein ? "Massenanteil" : "Anteil an der Masse, Zeit gestaucht";
      if (x1 - c.measureText(titel).width > lx) c.fillText(titel, x1, hh + 17);
      // gemessener Heliumanteil als Marke
      c.strokeStyle = rgba(farbe("hr-text")); c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(x0, py(Y_ECHT)); c.lineTo(x1, py(Y_ECHT)); c.stroke(); c.setLineDash([]);
      schild(x0 + 6, py(Y_ECHT) - 5, "gemessen: 24,5 % Helium", "11px", farbe("hr-text"));
    }

    neuStarten();
  }

  I.modell("urknallOfen", urknallOfen);
})(window.Interaktiv);
