/* =========================================================================
   TEILCHENKASTEN (Interaktives Universum, 2D-Canvas, ohne three.js)
   =========================================================================
   Ein paar hundert Teilchen in einem Kasten mit Kolben. Je zwei Teilchen
   ziehen sich auf mittlere Entfernung an und stoßen sich ab, wenn sie sich
   zu nahe kommen (Lennard-Jones-Potential):
       V(r) = 4ε·[(σ/r)¹² − (σ/r)⁶],  abgeschnitten bei 2,5 σ
   Gerechnet wird in Modelleinheiten (σ = ε = Masse = 1) mit dem
   Velocity-Verlet-Verfahren, Zeitschritt 0,01. Nachbarn über ein Zellgitter.
   Dazu eine schwache Schwerkraft nach unten (damit Kristall und Flüssigkeit
   am Boden liegen) und ein Wärmebad (Berendsen-Thermostat), das die
   Temperatur auf den Wert des Reglers zieht.

   Anzeige in Kelvin mit den Werten von Argon (ε/k = 120 K). Achtung: Die
   Welt ist flach. In zwei Dimensionen schmilzt und siedet der Stoff bei
   deutlich tieferen Temperaturen als echtes Argon (84 K und 87 K), und der
   flüssige Bereich ist schmal. Das steht auch im Lesetext.

   Welcher Zustand vorliegt, wird laufend gemessen:
     dicht  = Anteil der Teilchen mit mindestens 3 Nachbarn (näher als 1,5 σ)
     wander = wie weit ein dicht gepacktes Teilchen in FENSTER Zeiteinheiten
              kommt (Median des Abstandsquadrats). Im Kristall bleibt jedes
              an seinem Platz, in der Flüssigkeit wandert es.
   Die Sechseck-Ordnung ψ6 taugt dafür nicht: Auch die Flüssigkeit ist in
   der flachen Welt im Kleinen fast sechseckig gepackt (ausprobiert).
   Grenzen (ausprobiert, siehe _doku/universum.md): Gas bei dicht < DICHT_GAS
   oder über T_KRITISCH, Kristall bei wander < WANDER_FEST, sonst Flüssigkeit.

   Bedienung im Bild (Schritt 358): Wer im Kasten gedrückt hält, heizt oder
   kühlt genau dort (Brenner, das Wärmebad ruht so lange) oder wählt das
   verfolgte Teilchen. Der Kolben lässt sich am Griff ziehen. Vollbild über
   den Knopf oben rechts oder Taste F (echtes Vollbild, sonst Ersatz mit
   .spiel-vollbild wie beim Lichtflug). Schwerkraft abschaltbar: Die
   Flüssigkeit zieht sich dann zu einem runden Tropfen zusammen.
   Zum Hinsehen: Bindungslinien zwischen nahen Nachbarn, Leuchten und kurze
   Schweife schneller Teilchen (eigene Zeichenebene, die langsam verblasst),
   Funken am Kolben, glühende Wände beim Heizen, Tempo-Verteilung mit
   Maxwell-Kurve (nur im breiten Bild).

   Test-Zugang: document.querySelector(".tisch-buehne")._kasten
   ========================================================================= */
(function () {
  "use strict";

  var DT = 0.01, RC = 2.5, RC2 = RC * RC, G = 0.015, TAU = 0.5;
  var BRENNER_R = 3.2, BRENNER_R2 = BRENNER_R * BRENNER_R;   // Reichweite des Brenners in σ
  var BINDUNG2 = 1.35 * 1.35;                                 // näher als 1,35 σ: Bindungslinie
  var VOLL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var K_ARGON = 120;                    // Kelvin je Modelleinheit der Temperatur
  var FENSTER = 5, WANDER_FEST = 0.3, DICHT_GAS = 0.4, T_KRITISCH = 0.72;

  function baue(buehne) {
    var T = window.Tisch.baue(buehne);
    if (!T) return;
    var el = window.Seite.el, ctx = T.ctx, zahl = T.zahl;
    var F = { text: T.farbe("text"), schwach: T.farbe("text-schwach"), linie: T.farbe("linie"),
              blau: T.farbe("blau"), kupfer: T.farbe("kupfer"), gefahr: T.farbe("gefahr"),
              flaeche: T.farbe("labor-flaeche"), gruen: T.farbe("sichtbar") };
    T.rahmen.classList.add("kasten-rahmen");

    var schmal = window.innerWidth < 640;
    var N = schmal ? 220 : 320;
    /* Kasten: Fläche so, dass das Gas bei offenem Kolben dünn ist */
    var seiten = Math.max(0.75, Math.min(1.7, T.b / Math.max(1, T.h - 90)));
    var LX = Math.round(Math.sqrt(N * 4.4 * seiten)), LY = Math.round(N * 4.4 / LX);
    var LY_MIN = Math.ceil(N / (0.78 * LX));

    var x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N),
        ax = new Float64Array(N), ay = new Float64Array(N), nachbarn = new Uint8Array(N),
        merkX = new Float64Array(N), merkY = new Float64Array(N), abst = new Float64Array(N);
    var NX = Math.max(1, Math.floor(LX / RC)), NY = Math.max(1, Math.floor(LY / RC));
    var kopf = new Int32Array(NX * NY), weiter = new Int32Array(N);

    var Z = {
      soll: 0.15,          // Temperatur des Wärmebads (Modelleinheiten)
      bad: true,           // Wärmebad an
      kolben: LY, kolbenZiel: LY, vKolben: 0,
      temp: 0.15, druck: 0, dicht: 1, wander: 0, merkZeit: 0, zustand: "kristall", seit: 0,
      spur: true, zeit: 0,
      g: G,                // Schwerkraft (0 = schwerelos)
      gAusZeit: 0,         // seit wann schwerelos
      badAusTemp: Infinity,   // Temperatur, als das Wärmebad ausging (Aufgabe 5)
      tempo: 1,            // 0 Pause, 0.25 Zeitlupe, 1 normal
      bindungen: true,
      geschafft: [false, false, false, false, false]
    };
    /* Werkzeug im Bild: heizen, kuehlen oder wahl (Teilchen verfolgen) */
    var W = { art: "heizen", aktiv: false, x: 0, y: 0, benutzt: false };
    var funken = [], wellen = [], wandGlut = 0;
    var spur = [], SPUR_MAX = 260, MARK = Math.floor(N * 0.42);   // verfolgtes Teilchen, mitten im Kristall

    function gauss() {
      var u = 1 - Math.random(), v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v);
    }
    function start() {
      /* Sechseck-Gitter am Boden, Abstand nahe am Minimum des Potentials */
      var a = 1.12, zeile = Math.floor((LX - 1.2) / a), i = 0;
      for (var r = 0; i < N; r++) {
        for (var s = 0; s < zeile && i < N; s++, i++) {
          x[i] = 0.9 + a * (s + (r % 2 ? 0.5 : 0));
          y[i] = 0.9 + a * 0.866 * r;
          vx[i] = gauss() * Math.sqrt(Z.soll);
          vy[i] = gauss() * Math.sqrt(Z.soll);
        }
      }
      Z.kolben = Z.kolbenZiel = LY; Z.zeit = 0; Z.druck = 0;
      spur.length = 0;
      Z.wander = 0; Z.zustand = "kristall"; Z.seit = 0;
      merke();
      kraefte();
      messe();
    }

    function kraefte() {
      var i, j, c, cx, cy;
      for (i = 0; i < N; i++) { ax[i] = 0; ay[i] = -Z.g; }
      kopf.fill(-1);
      for (i = 0; i < N; i++) {
        cx = Math.min(NX - 1, Math.max(0, Math.floor(x[i] / LX * NX)));
        cy = Math.min(NY - 1, Math.max(0, Math.floor(y[i] / LY * NY)));
        c = cy * NX + cx;
        weiter[i] = kopf[c]; kopf[c] = i;
      }
      for (cy = 0; cy < NY; cy++) for (cx = 0; cx < NX; cx++) {
        for (i = kopf[cy * NX + cx]; i >= 0; i = weiter[i]) {
          /* eigene Zelle (nur j hinter i) und vier der acht Nachbarzellen: jedes Paar genau einmal */
          for (var n = 0; n < 5; n++) {
            var ox = cx + (n === 0 ? 0 : n === 1 ? 1 : n - 3), oy = cy + (n < 2 ? 0 : 1);
            if (ox < 0 || ox >= NX || oy >= NY) continue;
            for (j = n === 0 ? weiter[i] : kopf[oy * NX + ox]; j >= 0; j = weiter[j]) {
              var dx = x[i] - x[j], dy = y[i] - y[j], r2 = dx * dx + dy * dy;
              if (r2 >= RC2) continue;
              if (r2 < 0.64) r2 = 0.64;            // Notbremse gegen riesige Kräfte
              var i2 = 1 / r2, i6 = i2 * i2 * i2, f = 24 * i6 * (2 * i6 - 1) * i2;
              ax[i] += f * dx; ay[i] += f * dy;
              ax[j] -= f * dx; ay[j] -= f * dy;
            }
          }
        }
      }
    }

    var impuls = 0;
    function schritt() {
      var i, h = 0.5 * DT;
      /* Kolben fährt mit begrenztem Tempo zum Ziel */
      var weg = Z.kolbenZiel - Z.kolben;
      Z.vKolben = Math.max(-0.6, Math.min(0.6, weg / DT));
      Z.kolben += Z.vKolben * DT;
      var oben = Z.kolben - 0.5;
      for (i = 0; i < N; i++) {
        vx[i] += ax[i] * h; vy[i] += ay[i] * h;
        x[i] += vx[i] * DT; y[i] += vy[i] * DT;
        if (x[i] < 0.5) { x[i] = 1 - x[i]; vx[i] = Math.abs(vx[i]); }
        else if (x[i] > LX - 0.5) { x[i] = 2 * (LX - 0.5) - x[i]; vx[i] = -Math.abs(vx[i]); }
        if (y[i] < 0.5) { y[i] = 1 - y[i]; vy[i] = Math.abs(vy[i]); }
        else if (y[i] > oben) {
          /* Stoß mit dem bewegten Kolben: Ein Kolben, der hereinfährt, macht die Teilchen schneller */
          y[i] = Math.max(0.5, 2 * oben - y[i]);
          if (vy[i] > Z.vKolben) {
            if (vy[i] - Z.vKolben > 1.1 && funken.length < 40) funken.push({ x: x[i], t: 0 });
            impuls += 2 * (vy[i] - Z.vKolben); vy[i] = 2 * Z.vKolben - vy[i];
          }
        }
      }
      kraefte();
      /* Brenner: nur die Teilchen unter dem Finger bekommen zufällige Stöße (heizen)
         oder werden gebremst (kühlen). Das Wärmebad ruht so lange. */
      var brenner = W.aktiv && W.art !== "wahl";
      var e = 0;
      for (i = 0; i < N; i++) {
        vx[i] += ax[i] * h; vy[i] += ay[i] * h;
        if (brenner) {
          var bx = x[i] - W.x, by = y[i] - W.y;
          if (bx * bx + by * by < BRENNER_R2) {
            if (W.art === "heizen") { vx[i] += gauss() * 0.08; vy[i] += gauss() * 0.08; }
            else { vx[i] *= 0.95; vy[i] *= 0.95; }
          }
        }
        var v2 = vx[i] * vx[i] + vy[i] * vy[i];
        if (v2 > 36) { var k = 6 / Math.sqrt(v2); vx[i] *= k; vy[i] *= k; v2 = 36; }
        e += v2;
      }
      Z.temp = e / (2 * N);                       // 2D: mittlere Bewegungsenergie je Teilchen = kT
      if (brenner) Z.badAusTemp = Z.temp;
      if (Z.bad && !brenner && Z.temp > 1e-6) {
        var l = Math.sqrt(1 + DT / TAU * (Z.soll / Z.temp - 1));
        for (i = 0; i < N; i++) { vx[i] *= l; vy[i] *= l; }
      }
      Z.zeit += DT;
    }

    /* Zustand messen: Nachbarn zählen und nachsehen, wie weit die Teilchen gewandert sind */
    function merke() {
      for (var i = 0; i < N; i++) { merkX[i] = x[i]; merkY[i] = y[i]; }
      Z.merkZeit = Z.zeit;
    }
    function messe() {
      var i, j, dichtN = 0;
      for (i = 0; i < N; i++) {
        var n = 0;
        for (j = 0; j < N; j++) {
          if (j === i) continue;
          var dx = x[j] - x[i], dy = y[j] - y[i];
          if (dx > 1.5 || dx < -1.5 || dy > 1.5 || dy < -1.5) continue;
          if (dx * dx + dy * dy < 2.25) n++;
        }
        nachbarn[i] = n;
        if (n >= 3) dichtN++;
      }
      Z.dicht = dichtN / N;
      if (Z.zeit - Z.merkZeit >= FENSTER) {
        var k = 0;
        for (i = 0; i < N; i++) {
          if (nachbarn[i] < 3) continue;
          var ex = x[i] - merkX[i], ey = y[i] - merkY[i];
          abst[k++] = ex * ex + ey * ey;
        }
        if (k > 4) {
          var teil = Array.prototype.slice.call(abst, 0, k).sort(function (a, b) { return a - b; });
          Z.wander = teil[k >> 1];
        }
        merke();
      }
      var neu = (Z.dicht < DICHT_GAS || Z.temp > T_KRITISCH) ? "gas" : (Z.wander < WANDER_FEST ? "kristall" : "fluessig");
      if (neu !== Z.zustand) { Z.zustand = neu; Z.seit = Z.zeit; }
    }

    /* ===================== Bedienung ===================== */
    var tTemp = T.tafel("Wärme");
    var rTemp = T.regel(tTemp, "Temperatur", 10, 160, 1, Math.round(Z.soll * K_ARGON),
      function (v) { return zahl(v) + " K"; }, function (v) { Z.soll = v / K_ARGON; });
    var reihe = el("div", "tisch-reihe");
    tTemp.append(reihe);
    function aendere(d) {
      var v = Math.max(10, Math.min(160, Math.round(Z.soll * K_ARGON) + d));
      Z.soll = v / K_ARGON; rTemp.setze(v);
    }
    T.knopf(reihe, "− kühlen", function () { aendere(-10); });
    T.knopf(reihe, "heizen +", function () { aendere(10); });
    var badSchalter = T.schalter(tTemp, "Heizung und Kühlung an", true, setzeBad);
    function setzeBad(an) { Z.bad = an; Z.badAusTemp = an ? Infinity : Z.temp; }

    var tKolben = T.tafel("Kolben");
    var rKolben = T.regel(tKolben, "Platz im Kasten", 0, 100, 1, 100,
      function (v) { return zahl(v) + " %"; },
      function (v) { Z.kolbenZiel = LY_MIN + (LY - LY_MIN) * v / 100; });
    tKolben.append(el("p", "tisch-klein", "Du kannst den Kolben auch am Griff im Bild ziehen. Ohne Heizung und Kühlung wird das Gas dabei von allein heißer."));
    var gSchalter = T.schalter(tKolben, "Schwerkraft", true, setzeSchwerkraft);
    function setzeSchwerkraft(an) {
      Z.g = an ? G : 0;
      if (!an) {
        Z.gAusZeit = Z.zeit;
        /* kleiner Stups nach oben, damit sich der Stoff sichtbar vom Boden löst */
        for (var i = 0; i < N; i++) vy[i] += 0.12;
      }
    }

    var tBild = T.tafel("Im Bild gedrückt halten");
    var wWahl = T.wahl(tBild, [{ id: "heizen", name: "Heizen" }, { id: "kuehlen", name: "Kühlen" }, { id: "wahl", name: "Teilchen verfolgen" }],
      function (id) { W.art = id; T.canvas.style.cursor = id === "wahl" ? "pointer" : "crosshair"; });
    wWahl.setze("heizen");
    tBild.append(el("p", "spiel-tafel-titel kasten-zwischentitel", "Tempo"));
    var tempoWahl = T.wahl(tBild, [{ id: "0", name: "Pause" }, { id: "0.25", name: "Zeitlupe" }, { id: "1", name: "Normal" }],
      function (id) { Z.tempo = +id; });
    tempoWahl.setze("1");
    function setzeTempo(v) { Z.tempo = v; tempoWahl.setze(String(v)); }
    var bSchalter = T.schalter(tBild, "Bindungen zeigen", true, function (an) { Z.bindungen = an; baueSprites(radius()); });

    var tAufgabe = T.tafel("Aufgaben");
    var AUFGABEN = ["Schmilz den Kristall.", "Lass die Flüssigkeit verdampfen.", "Mach aus dem Gas wieder einen Kristall.",
      "Schalte die Schwerkraft aus und lass bei etwa 45 Kelvin einen Tropfen schweben.",
      "Schalte Heizung und Kühlung aus und mach das Gas nur mit dem Kolben um 30 Kelvin heißer."];
    var zeilen = AUFGABEN.map(function (t) {
      var p = el("p", "tisch-aufgabe", t);
      tAufgabe.append(p);
      return p;
    });
    var neuReihe = el("div", "tisch-reihe");
    tAufgabe.append(neuReihe);
    T.knopf(neuReihe, "Von vorn", function () {
      Z.soll = 0.15; rTemp.setze(18); rKolben.setze(100); setzeBad(true); badSchalter.setze(true);
      Z.g = G; gSchalter.setze(true); setzeTempo(1);
      Z.geschafft = [false, false, false, false, false];
      funken.length = 0; wellen.length = 0;
      start(); zeigeAufgaben();
    });
    function zeigeAufgaben() {
      zeilen.forEach(function (p, i) {
        p.classList.toggle("geschafft", Z.geschafft[i]);
        p.textContent = (Z.geschafft[i] ? "✓ " : (i + 1) + ". ") + AUFGABEN[i];
      });
    }
    function pruefeAufgaben() {
      if (Z.zeit - Z.seit < 3) return;                 // Zustand muss eine Weile halten
      var g = Z.geschafft, alt = g.join();
      if (!g[0] && Z.zustand === "fluessig") g[0] = true;
      if (g[0] && !g[1] && Z.zustand === "gas") g[1] = true;
      if (g[1] && !g[2] && Z.zustand === "kristall") g[2] = true;
      if (!g[3] && Z.g === 0 && Z.zustand === "fluessig" && Z.dicht >= 0.8 && Z.zeit - Z.gAusZeit > 3) g[3] = true;
      if (g.join() !== alt) { zeigeAufgaben(); if (!T.ruhig) wellen.push({ t: 0 }); }
    }
    /* Aufgabe 5 braucht keinen ruhigen Zustand: Es zählt nur, wie heiß der Kolben das Gas gemacht hat */
    function pruefeKolbenHeizung() {
      if (Z.geschafft[4] || Z.bad || Z.kolben > LY - 0.5) return;
      if ((Z.temp - Z.badAusTemp) * K_ARGON >= 30) { Z.geschafft[4] = true; zeigeAufgaben(); if (!T.ruhig) wellen.push({ t: 0 }); }
    }
    zeigeAufgaben();

    /* ===================== Zeichnen ===================== */
    /* Farbe nach Tempo: langsam blau, schnell orange */
    function mische(a, b, t) { return Math.round(a + (b - a) * t); }
    function rgb(f) {
      var c = document.createElement("canvas").getContext("2d");
      c.fillStyle = f; c.fillRect(0, 0, 1, 1);
      return c.getImageData(0, 0, 1, 1).data;
    }
    function rgba(f, alpha) { return "rgba(" + f[0] + "," + f[1] + "," + f[2] + "," + alpha + ")"; }
    var kalt = rgb(F.blau), warm = rgb(F.text), heiss = rgb(F.kupfer), grau = rgb(F.schwach), gruen = rgb(F.gruen);
    var PALETTE = [], PAL_RGB = [];
    for (var p = 0; p < 16; p++) {
      var t = p / 15, a = t < 0.5 ? kalt : warm, b = t < 0.5 ? warm : heiss, u = t < 0.5 ? t * 2 : t * 2 - 1;
      PAL_RGB.push([mische(a[0], b[0], u), mische(a[1], b[1], u), mische(a[2], b[2], u)]);
      PALETTE.push("rgb(" + PAL_RGB[p].join(",") + ")");
    }
    var TEXTE = {
      kristall: ["Kristall", "Jedes Teilchen zittert an seinem festen Platz."],
      fluessig: ["Flüssigkeit", "Dicht gepackt, aber die Teilchen wandern umher."],
      gas: ["Gas", "Die Teilchen fliegen frei und stoßen nur selten zusammen."]
    };

    /* Wo der Kasten im Bild liegt. Breites Bild: rechts neben der Texttafel. Schmales Bild: darunter. */
    var GEO = { x0: 0, yB: 0, m: 1, oben: 0, breit: false };
    function geometrie() {
      var b = T.b, h = T.h, breit = b >= 900;
      var links = breit ? 400 : 14, rechts = breit ? 66 : 14, oben = breit ? 30 : 96, unten = 62;
      var m = Math.max(1, Math.min((b - links - rechts) / LX, (h - oben - unten) / LY));
      oben += Math.max(0, (h - oben - unten - LY * m) / 2);
      GEO.m = m; GEO.breit = breit; GEO.oben = oben;
      GEO.x0 = links + (b - links - rechts - LX * m) / 2;
      GEO.yB = oben + LY * m;                                   // Boden des Kastens
    }

    /* Teilchen als fertige Bildchen (eins je Farbstufe): Kugel mit Glanzpunkt,
       schnelle Teilchen mit Lichthof. Sie liegen auf einer eigenen Ebene, die
       von Bild zu Bild etwas verblasst. So ziehen schnelle Teilchen einen
       kurzen Schweif. */
    var ebene = document.createElement("canvas"), ectx = ebene.getContext("2d");
    var sprites = [], spriteHalb = 1;
    function baueSprites(r) {
      sprites = [];
      spriteHalb = Math.ceil(r * 2.8);
      var px = Math.ceil(2 * spriteHalb * T.dpr), h = spriteHalb;
      for (var e = 0; e < 16; e++) {
        var c = document.createElement("canvas");
        c.width = c.height = px;
        var k = c.getContext("2d"), f = PAL_RGB[e], glut = Math.max(0, (e - 8) / 7);
        k.setTransform(T.dpr, 0, 0, T.dpr, 0, 0);
        if (glut > 0 && !T.ruhig) {
          var hof = k.createRadialGradient(h, h, r * 0.6, h, h, h);
          hof.addColorStop(0, rgba(f, 0.4 * glut)); hof.addColorStop(1, rgba(f, 0));
          k.fillStyle = hof; k.fillRect(0, 0, 2 * h, 2 * h);
        }
        var kugel = k.createRadialGradient(h - r * 0.3, h - r * 0.35, r * 0.1, h, h, r);
        kugel.addColorStop(0, "rgb(" + mische(f[0], 255, 0.55) + "," + mische(f[1], 255, 0.55) + "," + mische(f[2], 255, 0.55) + ")");
        kugel.addColorStop(1, PALETTE[e]);
        k.fillStyle = kugel;
        k.beginPath(); k.arc(h, h, r, 0, 6.2832); k.fill();
        sprites.push(c);
      }
    }
    function radius() { return Math.max(1.6, (Z.bindungen ? 0.34 : 0.46) * GEO.m); }
    function beiGroesse() {
      geometrie();
      ebene.width = T.canvas.width; ebene.height = T.canvas.height;
      ectx.setTransform(T.dpr, 0, 0, T.dpr, 0, 0);
      baueSprites(radius());
      zeichne();
    }

    var HIST_N = 22, HIST_DV = 0.15, hist = new Float64Array(HIST_N), histZahl = new Float64Array(HIST_N);

    function zeichne() {
      var b = T.b, h = T.h, m = GEO.m, x0 = GEO.x0, yB = GEO.yB, oben = GEO.oben, i, j;
      var bK = LX * m, yK = yB - Z.kolben * m, brenner = W.aktiv && W.art !== "wahl";
      ctx.clearRect(0, 0, b, h);
      /* Kasten */
      ctx.fillStyle = F.flaeche;
      ctx.fillRect(x0, yK, bK, Z.kolben * m);
      /* Wände: glühen orange, solange die Heizung heizt, und blau, solange sie kühlt */
      var ziel = (Z.bad && !brenner) ? Math.max(-1, Math.min(1, (Z.soll - Z.temp) / 0.25)) : 0;
      wandGlut += 0.08 * (ziel - wandGlut);
      var glut = T.ruhig ? 0 : Math.abs(wandGlut), wf = wandGlut > 0 ? heiss : kalt;
      ctx.strokeStyle = "rgb(" + mische(grau[0], wf[0], glut) + "," + mische(grau[1], wf[1], glut) + "," + mische(grau[2], wf[2], glut) + ")";
      ctx.lineWidth = 1.5 + 2.5 * glut;
      if (glut > 0.05) { ctx.shadowColor = rgba(wf, 0.9); ctx.shadowBlur = 22 * glut; }
      ctx.beginPath(); ctx.moveTo(x0, yB - LY * m); ctx.lineTo(x0, yB); ctx.lineTo(x0 + bK, yB); ctx.lineTo(x0 + bK, yB - LY * m); ctx.stroke();
      ctx.shadowBlur = 0;

      /* Bindungen: eine Linie zwischen je zwei Teilchen, die dicht beieinander sitzen.
         Das Zellgitter stammt aus der letzten Kraftberechnung. Damit man die
         Linien sieht, sind die Kugeln dann kleiner gezeichnet (radius()). */
      if (Z.bindungen) {
        ctx.strokeStyle = rgba(kalt, 0.5); ctx.lineWidth = Math.max(1, m * 0.13);
        ctx.beginPath();
        for (var cy = 0; cy < NY; cy++) for (var cx = 0; cx < NX; cx++) {
          for (i = kopf[cy * NX + cx]; i >= 0; i = weiter[i]) {
            for (var n = 0; n < 5; n++) {
              var ox = cx + (n === 0 ? 0 : n === 1 ? 1 : n - 3), oy = cy + (n < 2 ? 0 : 1);
              if (ox < 0 || ox >= NX || oy >= NY) continue;
              for (j = n === 0 ? weiter[i] : kopf[oy * NX + ox]; j >= 0; j = weiter[j]) {
                var dx = x[i] - x[j], dy = y[i] - y[j];
                if (dx * dx + dy * dy > BINDUNG2) continue;
                ctx.moveTo(x0 + x[i] * m, yB - y[i] * m); ctx.lineTo(x0 + x[j] * m, yB - y[j] * m);
              }
            }
          }
        }
        ctx.stroke();
      }

      /* Teilchen auf die Ebene: altes Bild abschwächen, neue Lage darüber */
      if (T.ruhig) ectx.clearRect(0, 0, b, h);
      else {
        ectx.globalCompositeOperation = "destination-out";
        ectx.fillStyle = "rgba(0,0,0,0.42)"; ectx.fillRect(0, 0, b, h);
        ectx.globalCompositeOperation = "source-over";
      }
      var gr = 2 * spriteHalb;
      histZahl.fill(0);
      for (i = 0; i < N; i++) {
        var v = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i]);
        ectx.drawImage(sprites[Math.min(15, Math.floor(v / 2.2 * 16))], x0 + x[i] * m - spriteHalb, yB - y[i] * m - spriteHalb, gr, gr);
        var fach = Math.floor(v / HIST_DV);
        if (fach < HIST_N) histZahl[fach]++;
      }
      for (i = 0; i < HIST_N; i++) hist[i] += 0.08 * (histZahl[i] - hist[i]);
      ctx.drawImage(ebene, 0, 0, b, h);

      /* Brenner unter dem Finger */
      if (brenner) {
        var fx = x0 + W.x * m, fy = yB - W.y * m, fr = BRENNER_R * m, ff = W.art === "heizen" ? heiss : kalt;
        var schein = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
        schein.addColorStop(0, rgba(ff, 0.42)); schein.addColorStop(1, rgba(ff, 0));
        ctx.save();
        ctx.beginPath(); ctx.rect(x0, yK, bK, Z.kolben * m); ctx.clip();
        ctx.fillStyle = schein; ctx.fillRect(fx - fr, fy - fr, 2 * fr, 2 * fr);
        ctx.strokeStyle = rgba(ff, 0.8); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 6.2832); ctx.stroke();
        ctx.restore();
      }

      /* Kolben mit Stange, dazu Funken, wo schnelle Teilchen dagegenprallen */
      ctx.fillStyle = F.schwach;
      ctx.fillRect(x0, yK - 6, bK, 6);
      if (yK - 6 > oben - 14) ctx.fillRect(x0 + bK / 2 - 2, oben - 14, 4, yK - 6 - (oben - 14));
      if (!T.ruhig) {
        for (i = funken.length - 1; i >= 0; i--) {
          var fu = funken[i];
          fu.t += 0.07;
          if (fu.t >= 1) { funken.splice(i, 1); continue; }
          ctx.fillStyle = rgba(heiss, 0.9 * (1 - fu.t));
          ctx.fillRect(x0 + fu.x * m - 5 - 6 * fu.t, yK - 6, 10 + 12 * fu.t, 6);
        }
      } else funken.length = 0;
      /* Ziel des Kolbens, solange er noch fährt */
      if (Math.abs(Z.kolbenZiel - Z.kolben) > 0.05) {
        var yZ = yB - Z.kolbenZiel * m - 3;
        ctx.strokeStyle = F.schwach; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(x0, yZ); ctx.lineTo(x0 + bK, yZ); ctx.stroke();
        ctx.setLineDash([]);
      }
      /* Griff (HTML-Element über dem Bild) fährt mit dem Kolben mit */
      var gx = Math.round(x0 + bK / 2), gy = Math.round(yK - 3);
      if (gx !== griffX || gy !== griffY) { griffX = gx; griffY = gy; griff.style.transform = "translate(" + gx + "px," + gy + "px) translate(-50%,-50%)"; }

      /* Spur und Kreis des verfolgten Teilchens */
      var r = radius();
      if (Z.spur && spur.length > 2) {
        ctx.strokeStyle = F.text; ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
        ctx.beginPath();
        for (var s = 0; s < spur.length; s += 2) {
          if (s === 0) ctx.moveTo(x0 + spur[s] * m, yB - spur[s + 1] * m); else ctx.lineTo(x0 + spur[s] * m, yB - spur[s + 1] * m);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      if (Z.spur) {
        ctx.strokeStyle = F.text; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x0 + x[MARK] * m, yB - y[MARK] * m, r + 2.5, 0, 6.2832); ctx.stroke();
      }

      /* Hinweis im freien Raum, bis das Werkzeug zum ersten Mal benutzt wurde */
      if (!W.benutzt && Z.kolben * m > 150 && Z.zustand === "kristall") {
        ctx.font = "500 13px Inter, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillStyle = F.schwach;
        var yH = yK + Math.min(70, Z.kolben * m * 0.3);
        ctx.fillText("Halte im Kasten gedrückt:", x0 + bK / 2, yH);
        ctx.fillText("Genau dort wird geheizt.", x0 + bK / 2, yH + 19);
      }

      /* Ring, wenn eine Aufgabe geschafft ist */
      for (i = wellen.length - 1; i >= 0; i--) {
        var w = wellen[i];
        w.t += 0.022;
        if (w.t >= 1) { wellen.splice(i, 1); continue; }
        ctx.strokeStyle = rgba(gruen, 0.9 * (1 - w.t)); ctx.lineWidth = 3 + 10 * (1 - w.t);
        ctx.strokeRect(x0 - 30 * w.t, yB - LY * m - 30 * w.t, bK + 60 * w.t, LY * m + 60 * w.t);
      }

      /* Anzeigen unter dem Kasten */
      var bb = Math.min(bK * 0.46, 220);
      ctx.font = "500 12px Inter, sans-serif"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = F.schwach; ctx.textAlign = "left";
      ctx.fillText("Druck auf den Kolben", x0, yB + 24);
      ctx.fillStyle = F.linie; ctx.fillRect(x0, yB + 31, bb, 8);
      ctx.fillStyle = F.kupfer; ctx.fillRect(x0, yB + 31, bb * Math.min(1, Z.druck / 0.8), 8);
      ctx.textAlign = "right"; ctx.fillStyle = F.schwach;
      ctx.fillText("gemessene Temperatur", x0 + bK, yB + 24);
      ctx.font = "600 15px Inter, sans-serif"; ctx.fillStyle = F.text;
      ctx.fillText(zahl(Z.temp * K_ARGON) + " K", x0 + bK, yB + 44);

      if (GEO.breit && h >= 430) zeichneVerteilung(24, Math.max(170, Math.round(h * 0.38)), 330, 120);

      var tx = TEXTE[Z.zustand];
      if (Z.tempo === 0) { T.titel("Pause"); T.zeile("Die Zeit steht. Sieh dir in Ruhe an, wie die Teilchen liegen."); }
      else if (brenner && W.art === "heizen") { T.titel("Brenner"); T.zeile("Die Wärme breitet sich von Teilchen zu Teilchen aus."); }
      else if (brenner) { T.titel("Kältespitze"); T.zeile("Unter dem Finger kommen die Teilchen zur Ruhe und ordnen sich."); }
      else if (Z.zustand === "gas" && Z.dicht >= DICHT_GAS) { T.titel("Dichtes, heißes Gas"); T.zeile("Zu heiß, um flüssig zu werden, egal wie fest du drückst."); }
      else if (Z.zustand === "fluessig" && Z.g === 0 && Z.dicht >= 0.8) { T.titel("Schwebender Tropfen"); T.zeile("Ohne Schwerkraft zieht sich die Flüssigkeit von selbst zusammen."); }
      else if (Z.zustand === "fluessig" && Z.dicht < 0.8) { T.titel("Flüssigkeit und Dampf"); T.zeile("Die schnellsten Teilchen reißen sich los und fliegen als Gas davon."); }
      else { T.titel(tx[0]); T.zeile(tx[1]); }
    }

    /* Tempo-Verteilung: Balken = gezählte Teilchen je Tempo-Fach (über die Zeit
       geglättet), Linie = Maxwell-Verteilung in zwei Dimensionen für die
       gemessene Temperatur, f(v) = (v/T)·exp(−v²/2T). */
    function zeichneVerteilung(x0, y0, breite, hoehe) {
      var temp = Math.max(0.02, Z.temp), fb = breite / HIST_N, i;
      var spitze = Math.max(0.75, 0.607 / Math.sqrt(temp)) * 1.2;      // höchster Wert der Kurve, mit Luft
      ctx.font = "500 12px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = F.schwach;
      ctx.fillText("So schnell sind die Teilchen gerade", x0, y0 - 10);
      for (i = 0; i < HIST_N; i++) {
        var wert = hist[i] / (N * HIST_DV), bh = Math.min(hoehe, hoehe * wert / spitze);
        ctx.fillStyle = PALETTE[Math.min(15, Math.floor((i + 0.5) * HIST_DV / 2.2 * 16))];
        ctx.fillRect(x0 + i * fb + 1, y0 + hoehe - bh, fb - 2, bh);
      }
      ctx.strokeStyle = F.text; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.8;
      ctx.beginPath();
      for (i = 0; i <= 66; i++) {
        var v = i / 66 * HIST_N * HIST_DV, f = v / temp * Math.exp(-v * v / (2 * temp));
        var px = x0 + i / 66 * breite, py = y0 + hoehe - Math.min(hoehe, hoehe * f / spitze);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = F.linie; ctx.fillRect(x0, y0 + hoehe, breite, 1);
      ctx.fillStyle = F.schwach;
      ctx.fillText("langsam", x0, y0 + hoehe + 17);
      ctx.textAlign = "right"; ctx.fillText("schnell", x0 + breite, y0 + hoehe + 17);
      ctx.textAlign = "left";
      ctx.fillText("Linie: was die Theorie für " + zahl(Z.temp * K_ARGON) + " K vorhersagt", x0, y0 + hoehe + 38);
    }

    /* ===================== Bedienung im Bild ===================== */
    /* Griff am Kolben */
    var griff = el("div", "kasten-griff"), griffX = -1, griffY = -1;
    griff.setAttribute("aria-hidden", "true");
    griff.title = "Kolben ziehen";
    buehne.append(griff);
    (function () {
      var startY = 0, startZiel = 0, zieht = false;
      griff.addEventListener("pointerdown", function (ev) {
        zieht = true; startY = ev.clientY; startZiel = Z.kolben;
        try { griff.setPointerCapture(ev.pointerId); } catch (e) { /* alter Browser */ }
        griff.classList.add("zieht");
        ev.preventDefault();
      });
      griff.addEventListener("pointermove", function (ev) {
        if (!zieht) return;
        Z.kolbenZiel = Math.max(LY_MIN, Math.min(LY, startZiel - (ev.clientY - startY) / GEO.m));
        rKolben.setze(Math.round((Z.kolbenZiel - LY_MIN) / (LY - LY_MIN) * 100));
      });
      function ende() { zieht = false; griff.classList.remove("zieht"); }
      griff.addEventListener("pointerup", ende);
      griff.addEventListener("pointercancel", ende);
    })();

    /* Brenner, Kältespitze und Teilchenwahl: im Kasten gedrückt halten */
    function ort(ev) {
      var k = T.canvas.getBoundingClientRect();
      W.x = (ev.clientX - k.left - GEO.x0) / GEO.m;
      W.y = (GEO.yB - (ev.clientY - k.top)) / GEO.m;
      return W.x >= 0 && W.x <= LX && W.y >= 0 && W.y <= Z.kolben;
    }
    T.canvas.style.cursor = "crosshair";
    T.canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button > 0 || !ort(ev)) return;
      W.benutzt = true;
      if (W.art === "wahl") {
        var best = 1e9;
        for (var i = 0; i < N; i++) {
          var d = (x[i] - W.x) * (x[i] - W.x) + (y[i] - W.y) * (y[i] - W.y);
          if (d < best) { best = d; MARK = i; }
        }
        spur.length = 0;
        return;
      }
      W.aktiv = true;
      try { T.canvas.setPointerCapture(ev.pointerId); } catch (e) { /* alter Browser */ }
    });
    T.canvas.addEventListener("pointermove", function (ev) { if (W.aktiv) ort(ev); });
    function loslassen() { W.aktiv = false; }
    T.canvas.addEventListener("pointerup", loslassen);
    T.canvas.addEventListener("pointercancel", loslassen);
    T.canvas.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
    T.beiPause(loslassen);

    /* ----- Vollbild: der ganze Rahmen (echtes Vollbild, sonst Ersatz, z. B. iPhone) ----- */
    var rahmen = T.rahmen;
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild (Taste F)"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = VOLL_ICON;
    buehne.append(vollEcke);
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function ersatzVollbild(an) {
      rahmen.classList.toggle("spiel-vollbild", an);
      document.documentElement.classList.toggle("spiel-vollbild-offen", an);
      nachVollbild();
    }
    function vollbild() {
      if (echtesVollbild()) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if (rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      var anfrage = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
      if (!anfrage) { ersatzVollbild(true); return; }
      try {
        var antwort = anfrage.call(rahmen);
        if (antwort && antwort.catch) antwort.catch(function () { ersatzVollbild(true); });
      } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      rahmen.classList.toggle("kasten-voll", an);
      vollEcke.title = an ? "Vollbild beenden (Taste F)" : "Vollbild (Taste F)";
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.classList.toggle("an", an);
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ----- Tasten (nur, wenn das Modell den Fokus hat und man nicht gerade einen Regler bedient) ----- */
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var k = ev.key, imBild = ev.target === buehne;
      if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      if (ev.target.tagName === "INPUT") return;
      if (k === "f" || k === "F") { vollbild(); ev.preventDefault(); }
      else if (imBild && k === " ") { setzeTempo(Z.tempo === 0 ? 1 : 0); ev.preventDefault(); }
      else if (imBild && k === "ArrowUp") { aendere(5); ev.preventDefault(); }
      else if (imBild && k === "ArrowDown") { aendere(-5); ev.preventDefault(); }
    });

    /* ===================== Ablauf ===================== */
    var messZeit = 0, bildZeit = 0, impulsZeit = 0;
    var SCHRITTE = schmal ? 6 : 8;
    function rechne(n) {
      for (var i = 0; i < n; i++) {
        schritt();
        if (Z.spur && Math.round(Z.zeit / DT) % 4 === 0) {
          spur.push(x[MARK], y[MARK]);
          if (spur.length > 2 * SPUR_MAX) spur.splice(0, 2);
        }
      }
      impulsZeit += n * DT;
      if (impulsZeit >= 1) {
        /* Druck = Impuls je Zeit und Kolbenlänge, geglättet */
        Z.druck += 0.5 * (impuls / (impulsZeit * LX) - Z.druck);
        impuls = 0; impulsZeit = 0;
      }
    }
    T.schleife(function (dt) {
      if (Z.tempo > 0) rechne(Z.tempo < 1 ? 2 : SCHRITTE);
      messZeit += dt;
      if (messZeit > 0.4) { messZeit = 0; messe(); pruefeAufgaben(); pruefeKolbenHeizung(); }
      /* bei „wenig Bewegung“ nur zwei Bilder pro Sekunde */
      bildZeit += dt;
      if (!T.ruhig || bildZeit > 0.5) { bildZeit = 0; zeichne(); }
    });
    T.beiGroesse = beiGroesse;

    start();
    beiGroesse();
    buehne.setAttribute("aria-label", "Teilchenkasten: Teilchen, die sich anziehen und abstoßen, in einem Kasten mit Kolben. Bedienung über die Knöpfe und Regler darunter. Tasten im Bild: Pfeil hoch und runter für die Temperatur, Leertaste für Pause, F für Vollbild.");
    buehne._kasten = { z: Z, w: W, geo: GEO, rechne: rechne, messe: messe, pruefeAufgaben: pruefeAufgaben, pruefeKolbenHeizung: pruefeKolbenHeizung,
      setzeSchwerkraft: setzeSchwerkraft, setzeBad: setzeBad, vollbild: vollbild, N: N, LX: LX, LY: LY, LY_MIN: LY_MIN };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('[data-universum="kasten"]');
    if (b && window.Tisch) baue(b);
  });
})();
