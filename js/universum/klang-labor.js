
(function () {
  "use strict";

  var F0 = 27.3;                       // Hz je Einheit (m² + n²)
  var MODEN = [[0, 2], [2, 2], [0, 4], [2, 4], [4, 4], [0, 6], [2, 6], [4, 6], [6, 6]].map(function (p) {
    return { m: p[0], n: p[1], f: F0 * (p[0] * p[0] + p[1] * p[1]), c: 0, gefunden: false, zeit: 0 };
  });
  var BREITE = 0.018;                  // halbe Resonanzbreite als Anteil des Eigentons
  var F_MIN = 80, F_MAX = 2200;        // Bereich des Tonreglers der Platte
  var GUETE = 350;                     // Güte des Glases
  var FD_MIN = 400, FD_MAX = 1000;     // Bereich des Lautsprechers am Glas
  var SPUR_N = 360;                    // Fächer des Tonbands
  var VOLL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

  function phi(k, x, y) {
    var a = Math.cos(k.m * Math.PI * x) * Math.cos(k.n * Math.PI * y);
    if (k.m === k.n) return a;
    return 0.5 * (a + Math.cos(k.n * Math.PI * x) * Math.cos(k.m * Math.PI * y));
  }

  function baue(buehne) {
    var T = window.Tisch.baue(buehne);
    if (!T) return;
    buehne.classList.add("klang-buehne");
    T.rahmen.classList.add("klang-rahmen");
    var el = window.Seite.el, ctx = T.ctx, zahl = T.zahl;
    var F = { text: T.farbe("text"), schwach: T.farbe("text-schwach"), linie: T.farbe("linie"),
              blau: T.farbe("blau"), kupfer: T.farbe("kupfer"), sand: T.farbe("sand"),
              gefahr: T.farbe("gefahr"), ok: T.farbe("sichtbar"), flaeche: T.farbe("labor-flaeche") };

    var Z = {
      station: "sand",
      /* Sand */
      f: 300, staerke: 0, fahrt: false, gefunden: 0,
      /* Glas */
      f0: 0, fd: 500, laut: 100, an: false, ar: 0, ai: 0, klang: 0, kaputt: false,
      geklopft: false, zerbrochen: 0, bestLaut: null, aufgabeGeschafft: false, phase: 0,
      /* Schau */
      farbig: false, schau: false, schauZeit: 0, schauNr: 0, fund: 0, fundHz: 0,
      riss: 0, lupe: 0, blitz: 0, welle: -1
    };

    /* ===================== Ton ===================== */
    var ac = null, osz = null, verst = null, hoerbar = false;
    function tonBereit() {
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ac = new AC();
        osz = ac.createOscillator();
        verst = ac.createGain();
        verst.gain.value = 0;
        osz.connect(verst); verst.connect(ac.destination);
        osz.start();
      }
      if (ac.state === "suspended") ac.resume();
      return true;
    }
    function setzeTon() {
      if (!ac) return;
      var f, laut;
      if (Z.station === "sand") { f = Z.f; laut = 0.07; }
      else { f = Z.fd; laut = Z.an && !Z.kaputt ? 0.02 + 0.1 * (Z.laut - 80) / 50 : 0; }
      /* Beim Selbstsingen schweigt der eigene Ton, sonst pfeift es zurück */
      if (mik.an) laut = 0;
      osz.frequency.setTargetAtTime(f, ac.currentTime, 0.02);
      verst.gain.setTargetAtTime(hoerbar ? laut : 0, ac.currentTime, 0.04);
    }
    function stumm() { if (ac) verst.gain.setTargetAtTime(0, ac.currentTime, 0.03); }
    function ping(f, leiser) {
      if (!ac || !hoerbar) return;
      var t = ac.currentTime;
      [[1, 0.22], [2.32, 0.05]].forEach(function (p) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = f * p[0];
        g.gain.setValueAtTime(p[1] * (leiser || 1), t);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 1.5 / p[0]);
        o.connect(g); g.connect(ac.destination);
        o.start(t); o.stop(t + 1.6);
      });
    }
    function klirr() {
      if (!ac || !hoerbar) return;
      var n = Math.floor(ac.sampleRate * 0.5), puffer = ac.createBuffer(1, n, ac.sampleRate), d = puffer.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      var q = ac.createBufferSource(), hp = ac.createBiquadFilter(), g = ac.createGain();
      q.buffer = puffer; hp.type = "highpass"; hp.frequency.value = 2500; g.gain.value = 0.35;
      q.connect(hp); hp.connect(g); g.connect(ac.destination);
      q.start();
    }
    T.beiPause(stumm);

    /* ===================== Selbst singen (Mikrofon) =====================
       Die Tonhöhe kommt aus der Autokorrelation: Das Signal wird gegen sich
       selbst verschoben. Bei einer Verschiebung um genau eine Periode passt
       es wieder auf sich, die Korrelation hat dort ihren ersten Gipfel. */
    var mik = { an: false, strom: null, quelle: null, analyse: null, puffer: null, werte: null, f: 0, roh: 0, still: 9, pegel: 0 };
    var mikGeht = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia &&
                     window.AnalyserNode && AnalyserNode.prototype.getFloatTimeDomainData);
    function mikroAn(fertig) {
      if (!mikGeht || !tonBereit()) { fertig(false); return; }
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
        .then(function (strom) {
          mik.strom = strom;
          mik.quelle = ac.createMediaStreamSource(strom);
          mik.analyse = ac.createAnalyser();
          mik.analyse.fftSize = 2048;
          mik.puffer = new Float32Array(2048);
          mik.werte = new Float32Array(1100);
          mik.quelle.connect(mik.analyse);          // nicht an den Lautsprecher!
          mik.an = true; mik.f = 0; mik.still = 9;
          fertig(true);
        }, function () { fertig(false); });
    }
    function mikroAus() {
      if (mik.strom) mik.strom.getTracks().forEach(function (s) { s.stop(); });
      if (mik.quelle) mik.quelle.disconnect();
      mik.an = false; mik.strom = mik.quelle = mik.analyse = null; mik.f = 0; mik.still = 9;
    }
    /* Grundton in einem Stück Signal p (Abtastrate sr), 0 = kein klarer Ton */
    function tonhoehe(p, sr, werte) {
      var n = p.length, i, lag, rms = 0;
      for (i = 0; i < n; i++) rms += p[i] * p[i];
      rms = Math.sqrt(rms / n);
      mik.pegel = rms;
      if (rms < 0.01) return 0;
      var lagMin = Math.max(2, Math.floor(sr / 1200)), lagMax = Math.min(n >> 1, werte.length - 2, Math.ceil(sr / 75));
      var max = 0;
      for (lag = lagMin - 1; lag <= lagMax + 1; lag++) {
        var s = 0, e = 0, m = n - lag;
        for (i = 0; i < m; i++) { var a = p[i], b = p[i + lag]; s += a * b; e += a * a + b * b; }
        werte[lag] = e > 0 ? 2 * s / e : 0;
        if (lag >= lagMin && lag <= lagMax && werte[lag] > max) max = werte[lag];
      }
      if (max < 0.8) return 0;
      /* der ERSTE Gipfel, der fast so hoch ist wie der höchste (sonst
         erwischt man leicht die doppelte Periode, also die Oktave darunter) */
      for (lag = lagMin; lag <= lagMax; lag++) {
        if (werte[lag] >= 0.93 * max && werte[lag] >= werte[lag - 1] && werte[lag] >= werte[lag + 1]) {
          var l = werte[lag - 1], r = werte[lag + 1], nenner = l - 2 * werte[lag] + r;
          var fein = nenner ? 0.5 * (l - r) / nenner : 0;       // Parabel durch drei Punkte
          return sr / (lag + fein);
        }
      }
      return 0;
    }
    function hoere(dt) {
      mik.analyse.getFloatTimeDomainData(mik.puffer);
      var f = tonhoehe(mik.puffer, ac.sampleRate, mik.werte);
      if (!f) { mik.still += dt; return; }
      /* glätten, aber Sprünge (neuer Ton) sofort übernehmen */
      mik.f = mik.f && Math.abs(f / mik.f - 1) < 0.05 ? mik.f + 0.4 * (f - mik.f) : f;
      mik.roh = f; mik.still = 0;
    }
    function singt() { return mik.an && mik.still < 0.25 && mik.f > 0; }

    /* ===================== Tonband =====================
       Merkt sich für jeden Ton, wie stark Platte oder Glas dort schon
       geschwungen haben. Platte: Tonhöhe logarithmisch, Glas: linear. */
    var spur = { sand: new Float32Array(SPUR_N), glas: new Float32Array(SPUR_N) };
    var besucht = { sand: new Uint8Array(SPUR_N), glas: new Uint8Array(SPUR_N) };
    var letztesFach = { sand: -1, glas: -1 }, spurGeo = null, benutzt = false;
    function spurU(st, f) {
      return st === "sand" ? Math.log(f / F_MIN) / Math.log(F_MAX / F_MIN) : (f - FD_MIN) / (FD_MAX - FD_MIN);
    }
    function spurF(st, u) {
      u = Math.max(0, Math.min(1, u));
      return st === "sand" ? F_MIN * Math.pow(F_MAX / F_MIN, u) : FD_MIN + u * (FD_MAX - FD_MIN);
    }
    function schreibeSpur(st, f, wert) {
      var fach = Math.max(0, Math.min(SPUR_N - 1, Math.floor(spurU(st, f) * SPUR_N)));
      var von = letztesFach[st], i;
      /* beim langsamen Durchfahren keine Lücken lassen */
      if (von < 0 || Math.abs(von - fach) > 6) von = fach;
      for (i = Math.min(von, fach); i <= Math.max(von, fach); i++) besucht[st][i] = 1;
      if (wert > spur[st][fach]) spur[st][fach] = wert;
      letztesFach[st] = fach;
    }

    /* ===================== Sandmuster ===================== */
    var KOERNER = window.innerWidth < 640 ? 9000 : 22000;
    var sx = new Float32Array(KOERNER), sy = new Float32Array(KOERNER);
    function streue() {
      for (var i = 0; i < KOERNER; i++) { sx[i] = Math.random(); sy[i] = Math.random(); }
    }
    streue();
    var aktiv = [];
    function plattenAntwort() {
      aktiv.length = 0;
      var s = 0;
      MODEN.forEach(function (k) {
        var d = (Z.f - k.f) / (BREITE * k.f);
        k.c = 1 / (1 + d * d);
        if (k.c > 0.02) aktiv.push(k);
        if (k.c > s) s = k.c;
      });
      Z.staerke = s;
    }
    function sandSchritt(anzahl) {
      if (!aktiv.length) return;
      var weite = 0.016;
      for (var runde = 0; runde < anzahl; runde++) {
        for (var i = 0; i < KOERNER; i++) {
          var x = sx[i], y = sy[i], w = 0;
          for (var j = 0; j < aktiv.length; j++) w += aktiv[j].c * phi(aktiv[j], x, y);
          w = Math.abs(w);
          if (w < 0.004) continue;
          var s = weite * Math.min(1, w * 1.6), wi = Math.random() * 6.2832;
          x += s * Math.cos(wi); y += s * Math.sin(wi);
          /* am Rand zurückprallen (echter Sand fiele herunter) */
          if (x < 0) x = -x; else if (x > 1) x = 2 - x;
          if (y < 0) y = -y; else if (y > 1) y = 2 - y;
          sx[i] = x; sy[i] = y;
        }
      }
    }
    function pruefeFund(dt) {
      MODEN.forEach(function (k, i) {
        if (k.c > 0.6) k.zeit += dt; else k.zeit = 0;
        if (!k.gefunden && k.zeit > 1.0) {
          k.gefunden = true;
          Z.gefunden++;
          Z.fund = 2.6; Z.fundHz = k.f;
          ping(1320, 0.5);
          zeigeKachel(i);
          zeigeAufgabeSand();
        }
      });
    }
    /* Eine Hand voll Sand dorthin werfen, wo geklickt wurde */
    function handvoll(x, y) {
      for (var j = 0; j < 500; j++) {
        var i = Math.floor(Math.random() * KOERNER), r = 0.045 * Math.sqrt(-2 * Math.log(1 - Math.random())), w = Math.random() * 6.2832;
        sx[i] = Math.max(0, Math.min(1, x + r * Math.cos(w)));
        sy[i] = Math.max(0, Math.min(1, y + r * Math.sin(w)));
      }
    }
    function setzeF(f, vomRegler) {
      Z.f = Math.max(F_MIN, Math.min(F_MAX, f));
      plattenAntwort();
      if (!vomRegler) {
        rF.setze(Math.round(1000 * Math.log(Z.f / F_MIN) / Math.log(F_MAX / F_MIN)));
        rF.box.querySelector("b").textContent = zahl(Z.f) + " Hz";   // genauer Wert statt der Reglerstufe
      }
      setzeTon();
      if (T.ruhig) sandSchritt(150);
    }

    /* ===================== Weinglas ===================== */
    var scherben = [], risse = [];
    function neuesGlas() {
      Z.f0 = Math.round(520 + Math.random() * 360);
      Z.ar = Z.ai = Z.klang = 0;
      Z.kaputt = false; Z.geklopft = false; Z.an = false;
      Z.riss = 0; Z.lupe = 0; Z.blitz = 0; Z.welle = -1;
      scherben.length = 0;
      spur.glas.fill(0); besucht.glas.fill(0); letztesFach.glas = -1;
      /* Haarrisse, die kurz vor dem Bruch sichtbar werden: Startpunkt und Zickzack */
      risse = [];
      for (var q = 0; q < 7; q++) {
        var weg = [], wx = 0, wy = 0;
        for (var p = 0; p < 6; p++) { wx += (Math.random() - 0.5) * 0.26; wy += 0.05 + Math.random() * 0.1; weg.push([wx, wy]); }
        risse.push({ t: 0.55 + 0.45 * Math.random(), seite: (Math.random() * 2 - 1) * 0.8, weg: weg });
      }
      if (lautKnopf && !mik.an) lautKnopf.textContent = "Lautsprecher einschalten";
      setzeTon();
    }
    function kraft() { return Math.pow(10, (Z.laut - 100) / 20); }
    function auslenkung() { return Math.sqrt(Z.ar * Z.ar + Z.ai * Z.ai); }
    function glasSchritt(dt) {
      if (Z.kaputt) return;
      var g = Math.PI * Z.f0 / GUETE, dw = 2 * Math.PI * (Z.f0 - Z.fd), k = Z.an ? kraft() : 0;
      /* kleine Teilschritte, damit die Drehung im Zeigerbild stabil bleibt */
      var n = Math.max(1, Math.ceil(dt * (Math.abs(dw) + g) / 0.2)), h = dt / n;
      for (var i = 0; i < n; i++) {
        var dr = -g * Z.ar + dw * Z.ai + g * k, di = -g * Z.ai - dw * Z.ar;
        Z.ar += dr * h; Z.ai += di * h;
      }
      Z.klang *= Math.exp(-g * dt);
      if (auslenkung() >= 1) zerbrich();
    }
    function zerbrich() {
      Z.kaputt = true;
      Z.zerbrochen++;
      Z.bruchLaut = Z.laut;
      Z.bruchAbstand = Math.abs(Z.fd - Z.f0);
      if (Z.bestLaut === null || Z.laut < Z.bestLaut) Z.bestLaut = Z.laut;
      if (Z.laut <= 105) Z.aufgabeGeschafft = true;
      Z.an = false;
      if (!mik.an) lautKnopf.textContent = "Lautsprecher einschalten";
      klirr(); setzeTon();
      spur.glas[Math.max(0, Math.min(SPUR_N - 1, Math.floor(spurU("glas", Z.fd) * SPUR_N)))] = 1;
      /* Zeitlupe, Lichtblitz und Druckwelle; bei „wenig Bewegung“ liegen
         die Scherben sofort auf dem Tisch */
      if (!T.ruhig) { Z.lupe = 1.7; Z.blitz = 1; Z.welle = 0; }
      for (var i = 0; i < 190; i++) {
        var t = Math.random(), seite = Math.random() * 2 - 1, klein = i >= 80;
        var tempo = klein ? 1.7 : 1, ecken = [], ne = 3 + Math.floor(Math.random() * 3);
        for (var e = 0; e < ne; e++) ecken.push([e * 6.2832 / ne + Math.random() * 0.7, 0.55 + 0.45 * Math.random()]);
        scherben.push({ t: t, seite: seite, x: 0, y: 0, neu: true, liegt: T.ruhig, klein: klein, ecken: ecken,
          vx: tempo * seite * (120 + 300 * Math.random()), vy: tempo * (-80 - 300 * Math.random()),
          w: Math.random() * 6.3, dw: (Math.random() - 0.5) * 16, r: klein ? 1 + Math.random() * 1.6 : 4 + Math.random() * 10 });
      }
      zeigeAufgabeGlas();
    }
    function klopfe() {
      if (Z.kaputt) return;
      Z.klang = 0.45; Z.geklopft = true;
      ping(Z.f0);
    }

    /* ===================== Bedienung ===================== */
    var tStation = T.tafel("Versuch", "tisch-schmal");
    var stationWahl = T.wahl(tStation, [{ id: "sand", name: "Sandmuster" }, { id: "glas", name: "Weinglas" }], setzeStation);
    var tonSchalter = T.schalter(tStation, "Ton hörbar", false, function (an) {
      hoerbar = an && tonBereit();
      if (an && !hoerbar) tonSchalter.setze(false);
      setzeTon();
    });
    tStation.append(el("p", "tisch-klein", "Stell dein Gerät vorher leise. Hohe Töne sind schnell unangenehm."));
    var mikSchalter = null, mikHinweis = null;
    if (mikGeht) {
      mikSchalter = T.schalter(tStation, "Selbst singen", false, function (an) {
        if (!an) { mikroAus(); nachMikro(); return; }
        mikroAn(function (ok) {
          if (!ok) mikSchalter.setze(false);
          mikHinweis.textContent = ok
            ? "Sing oder pfeif einen gleichmäßigen Ton. Dein Mikrofon wird nur hier im Browser ausgewertet."
            : "Das Mikrofon ist nicht freigegeben. Erlaube es im Browser und schalte noch einmal ein.";
          nachMikro();
        });
      });
      mikHinweis = el("p", "tisch-klein", "Treib den Versuch mit deiner Stimme an. Dafür fragt der Browser nach dem Mikrofon.");
      tStation.append(mikHinweis);
    }
    function nachMikro() {
      stoppeAuto();
      if (!mik.an && Z.an) { Z.an = false; }
      lautKnopf.disabled = mik.an;
      lautKnopf.textContent = mik.an ? "Sing, statt zu schalten" : "Lautsprecher einschalten";
      setzeTon();
    }
    var tasten = el("p", "tisch-klein nur-maus", "Tasten: Pfeile links und rechts ändern den Ton, Leertaste startet und stoppt, F schaltet das Vollbild.");
    tStation.append(tasten);
    function stoppeAuto() {
      Z.fahrt = false; fahrtKnopf.textContent = "Langsam hochfahren";
      if (Z.schau) { Z.schau = false; schauKnopf.textContent = "Vorführung starten"; }
    }

    /* --- Tafeln der Platte --- */
    var tSand = T.tafel("Ton der Platte");
    var rF = T.regel(tSand, "Tonhöhe", 0, 1000, 1, 0, function (u) {
      return zahl(F_MIN * Math.pow(F_MAX / F_MIN, u / 1000)) + " Hz";
    }, function (u) { stoppeAuto(); setzeF(F_MIN * Math.pow(F_MAX / F_MIN, u / 1000), true); });
    var feinSand = el("div", "tisch-reihe");
    tSand.append(feinSand);
    T.knopf(feinSand, "− tiefer", function () { stoppeAuto(); setzeF(Z.f / 1.004); });
    T.knopf(feinSand, "höher +", function () { stoppeAuto(); setzeF(Z.f * 1.004); });
    function schalteFahrt() {
      var an = !Z.fahrt;
      stoppeAuto();
      Z.fahrt = an;
      fahrtKnopf.textContent = Z.fahrt ? "Anhalten" : "Langsam hochfahren";
      if (Z.fahrt && Z.f > F_MAX * 0.98) setzeF(F_MIN);
    }
    var fahrtKnopf = T.knopf(feinSand, "Langsam hochfahren", schalteFahrt);
    T.knopf(feinSand, "Sand neu streuen", function () { streue(); if (T.ruhig) sandSchritt(150); });
    T.schalter(tSand, "Schwingung einfärben", false, function (an) { Z.farbig = an; });
    tSand.append(el("p", "tisch-klein", "Blau hebt sich die Platte gerade, rot senkt sie sich, stark verlangsamt. Dazwischen liegen die ruhigen Linien."));

    var tMuster = T.tafel("Deine Muster", "tisch-breit");
    var aufgabeSand = el("p", "tisch-aufgabe");
    var kacheln = el("div", "klang-kacheln");
    tMuster.append(aufgabeSand, kacheln);
    var kachelKnoepfe = MODEN.map(function (k) {
      var b = el("button", "klang-kachel");
      b.type = "button"; b.disabled = true;
      b.setAttribute("aria-label", "Noch nicht gefundenes Muster");
      b.append(el("span", "klang-kachel-frage", "?"));
      b.addEventListener("click", function () { stoppeAuto(); setzeF(k.f); });
      kacheln.append(b);
      return b;
    });
    function zeigeKachel(i) {
      var k = MODEN[i], b = kachelKnoepfe[i], n = 56;
      var c = document.createElement("canvas");
      c.width = c.height = n;
      var x = c.getContext("2d"), bild = x.createImageData(n, n);
      var rgb = farbZahlen(F.sand);
      for (var py = 0; py < n; py++) for (var px = 0; px < n; px++) {
        var w = Math.abs(phi(k, (px + 0.5) / n, (py + 0.5) / n));
        var a = w < 0.16 ? 255 * (1 - w / 0.16) : 0, o = 4 * (py * n + px);
        bild.data[o] = rgb[0]; bild.data[o + 1] = rgb[1]; bild.data[o + 2] = rgb[2]; bild.data[o + 3] = a;
      }
      x.putImageData(bild, 0, 0);
      b.textContent = "";
      b.append(c, el("span", "klang-kachel-ton", zahl(k.f) + " Hz"));
      b.disabled = false;
      b.classList.add("gefunden", "neu");
      b.setAttribute("aria-label", "Muster bei " + zahl(k.f) + " Hertz einstellen");
    }
    function farbZahlen(f) {
      var c = document.createElement("canvas").getContext("2d");
      c.fillStyle = f; c.fillRect(0, 0, 1, 1);
      return c.getImageData(0, 0, 1, 1).data;
    }
    /* Belohnung für alle neun: die Platte spielt die Muster der Reihe nach */
    var schauKnopf = T.knopf(tMuster, "Vorführung starten", function () {
      var an = !Z.schau;
      stoppeAuto();
      Z.schau = an;
      schauKnopf.textContent = an ? "Vorführung anhalten" : "Vorführung starten";
      if (an) { Z.schauNr = -1; Z.schauZeit = 0; }
    });
    schauKnopf.classList.add("klang-schau");
    schauKnopf.hidden = true;
    function zeigeAufgabeSand() {
      schauKnopf.hidden = Z.gefunden !== MODEN.length;
      aufgabeSand.classList.toggle("geschafft", Z.gefunden === MODEN.length);
      aufgabeSand.textContent = Z.gefunden === MODEN.length
        ? "Alle neun gefunden. Je höher der Ton, desto feiner das Muster. Zur Belohnung spielt dir die Platte alle vor."
        : "Aufgabe: Finde alle neun Muster. Bisher " + Z.gefunden + " von " + MODEN.length + ".";
    }
    zeigeAufgabeSand();

    /* --- Tafeln des Glases --- */
    var tGlas = T.tafel("Lautsprecher");
    var rFd = T.regel(tGlas, "Tonhöhe", FD_MIN, FD_MAX, 1, Z.fd, function (v) { return zahl(v) + " Hz"; },
      function (v) { Z.fd = v; setzeTon(); });
    function setzeFd(f) { Z.fd = Math.max(FD_MIN, Math.min(FD_MAX, f)); rFd.setze(Math.round(Z.fd)); setzeTon(); }
    var feinGlas = el("div", "tisch-reihe");
    tGlas.append(feinGlas);
    T.knopf(feinGlas, "− 1 Hz", function () { setzeFd(Math.round(Z.fd) - 1); });
    T.knopf(feinGlas, "+ 1 Hz", function () { setzeFd(Math.round(Z.fd) + 1); });
    var rLaut = T.regel(tGlas, "Lautstärke am Glas", 80, 130, 1, Z.laut, function (v) { return zahl(v) + " dB"; },
      function (v) { Z.laut = v; setzeTon(); });
    var tGlas2 = T.tafel("Glas");
    var knopfReihe = el("div", "tisch-reihe");
    tGlas2.append(knopfReihe);
    T.knopf(knopfReihe, "Glas antippen", klopfe);
    function schalteLaut() {
      if (Z.kaputt || mik.an) return;
      Z.an = !Z.an;
      lautKnopf.textContent = Z.an ? "Lautsprecher ausschalten" : "Lautsprecher einschalten";
      setzeTon();
    }
    var lautKnopf = T.knopf(knopfReihe, "Lautsprecher einschalten", schalteLaut);
    T.knopf(knopfReihe, "Neues Glas", function () { neuesGlas(); if (mik.an) nachMikro(); });
    var aufgabeGlas = el("p", "tisch-aufgabe");
    tGlas2.append(aufgabeGlas);
    function zeigeAufgabeGlas() {
      aufgabeGlas.classList.toggle("geschafft", Z.aufgabeGeschafft);
      if (Z.aufgabeGeschafft) {
        aufgabeGlas.textContent = "Geschafft mit " + zahl(Z.bestLaut) + " dB. Je genauer der Ton sitzt, desto weniger Lautstärke brauchst du.";
      } else if (Z.zerbrochen) {
        aufgabeGlas.textContent = "Aufgabe: Schaffst du es mit höchstens 105 dB? Bisher leisester Versuch: " + zahl(Z.bestLaut) + " dB.";
      } else {
        aufgabeGlas.textContent = "Aufgabe: Bring das Glas zum Zerspringen. Tipp es an, um seinen Ton zu erfahren.";
      }
    }

    function setzeStation(id) {
      Z.station = id === "glas" ? "glas" : "sand";
      stationWahl.setze(Z.station);
      var sand = Z.station === "sand";
      tSand.hidden = tMuster.hidden = !sand;
      tGlas.hidden = tGlas2.hidden = sand;
      stoppeAuto();
      if (mik.an) Z.an = false;
      buehne.setAttribute("aria-label", sand
        ? "Klang-Labor, Sandmuster: Sand auf einer schwingenden Platte. Bedienung über die Knöpfe und Regler daneben oder darunter."
        : "Klang-Labor, Weinglas: Ein Lautsprecher beschallt ein Weinglas. Bedienung über die Knöpfe und Regler daneben oder darunter.");
      try { history.replaceState(null, "", "#" + Z.station); } catch (e) { /* unter file:// egal */ }
      setzeTon();
    }

    /* ===================== Zeichnen ===================== */
    var schmalBild = false;

    /* Tonband: Kurve der bisher gemessenen Stärke, Zeiger am eingestellten Ton.
       grenze > 0 zeichnet die Bruchlinie (Glas). */
    function zeichneSpur(st, x, y, b, h, f, wert, grenze) {
      var daten = spur[st], war = besucht[st], hoch = grenze ? 1.12 : 1, i, u;
      spurGeo = { x: x, y: y, b: b, h: h };
      ctx.fillStyle = F.flaeche;
      ctx.fillRect(x, y, b, h);
      /* schon abgesuchte Töne: dünne Linie am Boden */
      ctx.fillStyle = F.blau; ctx.globalAlpha = 0.55;
      for (i = 0; i < SPUR_N; i++) if (war[i]) ctx.fillRect(x + b * i / SPUR_N, y + h - 2, b / SPUR_N + 0.6, 2);
      /* gemessene Stärke */
      ctx.fillStyle = F.kupfer; ctx.globalAlpha = 0.9;
      for (i = 0; i < SPUR_N; i++) {
        if (daten[i] < 0.02) continue;
        var hh = (h - 3) * Math.min(1, daten[i] / hoch);
        ctx.fillRect(x + b * i / SPUR_N, y + h - 2 - hh, Math.max(1.5, b / SPUR_N + 0.6), hh);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, b - 1, h - 1);
      ctx.font = "500 11px Inter, sans-serif"; ctx.textBaseline = "alphabetic";
      if (grenze) {
        var gy = Math.round(y + h - 2 - (h - 3) / hoch) + 0.5;
        ctx.strokeStyle = F.gefahr; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + b, gy); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = F.gefahr; ctx.textAlign = "right";
        ctx.fillText("Bruch", x + b - 4, gy + 12);
      }
      /* Achse */
      var marken = st === "sand" ? [100, 200, 500, 1000, 2000] : [400, 500, 600, 700, 800, 900, 1000];
      ctx.fillStyle = F.schwach;
      marken.forEach(function (m, nr) {
        u = spurU(st, m);
        ctx.textAlign = nr === marken.length - 1 && u > 0.97 ? "right" : nr === 0 && u < 0.03 ? "left" : "center";
        ctx.fillRect(x + b * u - 0.5, y + h, 1, 4);
        if (b > 420 || nr % 2 === 0) ctx.fillText(zahl(m) + (nr === marken.length - 1 ? " Hz" : ""), x + b * u, y + h + 15);
      });
      /* gefundene Muster als Häkchen-Striche über dem Band */
      if (st === "sand") {
        ctx.fillStyle = F.ok;
        MODEN.forEach(function (k) { if (k.gefunden) ctx.fillRect(x + b * spurU(st, k.f) - 1, y - 5, 2, 5); });
      }
      /* Zeiger mit Punkt auf der Höhe der jetzigen Stärke */
      var zx = x + b * Math.max(0, Math.min(1, spurU(st, f)));
      ctx.fillStyle = F.text;
      ctx.fillRect(zx - 1, y - 3, 2, h + 3);
      ctx.beginPath(); ctx.moveTo(zx - 6, y - 9); ctx.lineTo(zx + 6, y - 9); ctx.lineTo(zx, y - 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = grenze && wert >= 0.85 ? F.gefahr : F.kupfer;
      ctx.beginPath(); ctx.arc(zx, y + h - 2 - (h - 3) * Math.min(1, wert / hoch), 4, 0, 6.2832); ctx.fill();
      /* Beschriftung über dem Band */
      ctx.font = "500 12px Inter, sans-serif";
      ctx.fillStyle = F.schwach; ctx.textAlign = "left";
      ctx.fillText(benutzt ? (st === "sand" ? "So stark schwingt die Platte" : "So stark schwingt der Glasrand")
                           : "Zieh hier, um den Ton zu ändern", x, y - 14);
      ctx.font = "600 15px Inter, sans-serif";
      ctx.fillStyle = F.text; ctx.textAlign = "right";
      ctx.fillText(zahl(f) + " Hz", x + b, y - 13);
    }

    /* Sand als Dichtebild: Jedes Korn zählt in ein Raster. Wo viele Körner
       liegen, wird das Bild heller, so leuchten die Linien wie echte Häufchen. */
    var bildN = 0, bildC = null, bildX = null, bildD = null, zaehl = null, sandRGB = null;
    function sandBild(N) {
      var i, o, d;
      if (N !== bildN) {
        bildN = N;
        bildC = document.createElement("canvas");
        bildC.width = bildC.height = N;
        bildX = bildC.getContext("2d");
        bildD = bildX.createImageData(N, N);
        zaehl = new Uint8Array(N * N);
        sandRGB = farbZahlen(F.sand);
      }
      zaehl.fill(0);
      for (i = 0; i < KOERNER; i++) {
        var px = (sx[i] * N) | 0, py = (sy[i] * N) | 0;
        if (px >= N) px = N - 1;
        if (py >= N) py = N - 1;
        o = py * N + px;
        if (zaehl[o] < 250) zaehl[o]++;
      }
      d = bildD.data;
      var r = sandRGB[0], g = sandRGB[1], bl = sandRGB[2], n2 = N * N;
      for (i = 0, o = 0; i < n2; i++, o += 4) {
        var c = zaehl[i];
        if (!c) { d[o + 3] = 0; continue; }
        var hell = c > 2 ? Math.min(90, (c - 2) * 22) : 0;
        d[o] = Math.min(255, r + hell); d[o + 1] = Math.min(255, g + hell); d[o + 2] = Math.min(255, bl + hell);
        d[o + 3] = c > 1 ? 255 : 165;
      }
      bildX.putImageData(bildD, 0, 0);
    }
    /* Eingefärbte Schwingung: kleines Bild der Auslenkung, groß gezogen */
    var welleC = null, welleX = null, welleD = null, WN = 48, blauRGB = null, rotRGB = null;
    function schwingBild(zeit) {
      if (!welleC) {
        welleC = document.createElement("canvas");
        welleC.width = welleC.height = WN;
        welleX = welleC.getContext("2d");
        welleD = welleX.createImageData(WN, WN);
        blauRGB = farbZahlen(F.blau); rotRGB = farbZahlen(F.kupfer);
      }
      var d = welleD.data, takt = T.ruhig ? 1 : Math.sin(zeit * 5.5), o = 0;
      for (var py = 0; py < WN; py++) for (var px = 0; px < WN; px++, o += 4) {
        var w = 0;
        for (var j = 0; j < aktiv.length; j++) w += aktiv[j].c * phi(aktiv[j], (px + 0.5) / WN, (py + 0.5) / WN);
        w *= takt;
        var rgb = w > 0 ? blauRGB : rotRGB;
        d[o] = rgb[0]; d[o + 1] = rgb[1]; d[o + 2] = rgb[2]; d[o + 3] = Math.min(150, Math.abs(w) * 170);
      }
      welleX.putImageData(welleD, 0, 0);
    }

    var platte = null;
    function zeichneSand(dt, zeit) {
      var b = T.b, h = T.h, oben = b < 560 ? 104 : 30, unten = 84;
      var s = Math.max(40, Math.min(b - 28, h - oben - unten)), x0 = (b - s) / 2, y0 = oben + (h - oben - unten - s) / 2;
      /* breite Bühne: Platte nach rechts rücken, damit die Tafel links frei bleibt */
      if (b >= 560 && x0 < 400) x0 = Math.max(x0, Math.min(400, b - s - 14));
      platte = { x: x0, y: y0, s: s };
      /* Platte */
      ctx.fillStyle = F.flaeche;
      ctx.fillRect(x0, y0, s, s);
      if (Z.farbig && aktiv.length) {
        schwingBild(zeit);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(welleC, x0, y0, s, s);
      }
      ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, s - 1, s - 1);
      /* Sand */
      sandBild(Math.max(140, Math.min(560, Math.round(s / 1.45))));
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(bildC, x0, y0, s, s);
      /* Antrieb in der Mitte: bei Resonanz laufen Ringe nach außen */
      if (Z.staerke > 0.08 && !T.ruhig) {
        ctx.strokeStyle = F.blau; ctx.lineWidth = 1.5;
        for (var q = 0; q < 3; q++) {
          var lauf = (zeit * 0.9 + q / 3) % 1;
          ctx.globalAlpha = 0.55 * Z.staerke * (1 - lauf);
          ctx.beginPath(); ctx.arc(x0 + s / 2, y0 + s / 2, 6 + lauf * s * 0.16, 0, 6.2832); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = F.blau;
      ctx.beginPath(); ctx.arc(x0 + s / 2, y0 + s / 2, 4, 0, 6.2832); ctx.fill();
      /* Neues Muster: der Rand der Platte leuchtet auf und ein Rahmen läuft nach außen */
      if (Z.fund > 0) {
        var a = Math.min(1, Z.fund / 2.6), weg = (1 - a) * 46;
        ctx.strokeStyle = F.ok; ctx.lineWidth = 3; ctx.globalAlpha = a;
        ctx.strokeRect(x0 - 1.5, y0 - 1.5, s + 3, s + 3);
        if (!T.ruhig) {
          ctx.lineWidth = 1.5; ctx.globalAlpha = a * a * 0.8;
          ctx.strokeRect(x0 - weg, y0 - weg, s + 2 * weg, s + 2 * weg);
        }
        ctx.globalAlpha = 1;
        Z.fund -= dt;
      }
      /* Tonband */
      var sb = Math.min(b - 28, Math.max(s, 520)), sx0 = Math.max(14, Math.min(b - 14 - sb, x0 + s / 2 - sb / 2));
      zeichneSpur("sand", sx0, y0 + s + 36, sb, 30, Z.f, Z.staerke, 0);

      if (Z.fund > 0) {
        T.titel("Neues Muster gefunden");
        T.zeile("Nummer " + Z.gefunden + " von " + MODEN.length + ", bei " + zahl(Z.fundHz) + " Hz. Es liegt jetzt in deiner Sammlung.");
      } else if (mik.an && !singt()) {
        T.titel("Sing einen Ton");
        T.zeile("Halt ihn so gleichmäßig wie möglich. Die Platte folgt deiner Stimme.");
      } else if (Z.staerke > 0.6) {
        T.titel("Resonanz bei " + zahl(Z.f) + " Hz");
        T.zeile("Der Sand sammelt sich dort, wo die Platte stillhält.");
      } else if (Z.staerke > 0.08) {
        T.titel("Der Sand wird unruhig");
        T.zeile("Du bist nah an einem Eigenton der Platte.");
      } else {
        T.titel("Die Platte schwingt kaum");
        T.zeile("Such weiter. Nur bei bestimmten Tönen fängt der Sand an zu tanzen.");
      }
    }

    /* Umriss des Kelchs: Höhe t von 0 (Boden) bis 1 (Rand), halbe Breite als Anteil */
    function halbBreite(t) {
      /* bauchiger Kelch: unten rund, am weitesten bei etwa drei Vierteln der Höhe */
      return Math.pow(Math.sin(Math.PI * 0.62 * Math.pow(t, 0.7)), 0.75);
    }
    function kelch(cx, yBoden, R, H, verform, gefuellt) {
      /* verform > 0: Rand breiter, < 0: schmaler (die Verformung wächst zum Rand hin) */
      ctx.beginPath();
      var i, t, r;
      for (i = 0; i <= 48; i++) {
        t = i / 48; r = R * halbBreite(t) * (1 + verform * t * t);
        if (i === 0) ctx.moveTo(cx - r, yBoden - t * H); else ctx.lineTo(cx - r, yBoden - t * H);
      }
      for (i = 48; i >= 0; i--) {
        t = i / 48; r = R * halbBreite(t) * (1 + verform * t * t);
        ctx.lineTo(cx + r, yBoden - t * H);
      }
      if (gefuellt) {
        /* ein Hauch Glas: zarte Füllung und ein Lichtreflex links */
        var alt = ctx.globalAlpha;
        ctx.fillStyle = F.blau; ctx.globalAlpha = 0.07; ctx.fill(); ctx.globalAlpha = alt;
      }
      ctx.stroke();
      /* Rand als flache Ellipse */
      var rr = R * halbBreite(1) * (1 + verform);
      ctx.beginPath();
      ctx.ellipse(cx, yBoden - H, rr, Math.max(2, R * 0.16 * (1 - verform)), 0, 0, 6.2832);
      ctx.stroke();
      if (gefuellt) {
        ctx.save();
        ctx.globalAlpha = 0.3; ctx.lineWidth = Math.max(1.5, R * 0.035); ctx.lineCap = "round";
        ctx.beginPath();
        for (i = 12; i <= 40; i++) {
          t = i / 48; r = R * halbBreite(t) * (1 + verform * t * t) * 0.78;
          if (i === 12) ctx.moveTo(cx - r, yBoden - t * H); else ctx.lineTo(cx - r, yBoden - t * H);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function zeichneGlas(dtEcht, zeit) {
      var b = T.b, h = T.h, schmal = b < 560;
      /* Zeitlupe nach dem Bruch: erst stark verlangsamt, dann zurück auf normal */
      var tempo = Z.lupe > 0 ? 1 - 0.88 * Math.min(1, Z.lupe / 0.45) : 1, dt = dtEcht * tempo;
      if (Z.lupe > 0) Z.lupe -= dtEcht;
      var tischY = h - (schmal ? 104 : 100);
      var gr = Math.max(0.25, Math.min(1.9, (tischY - (schmal ? 110 : 60)) / 330)) * Math.sqrt(700 / Z.f0);
      var cx = b * (schmal ? 0.62 : 0.58), R = 62 * gr, H = 150 * gr, stiel = 110 * gr;
      var yBoden = tischY - stiel;
      var A = Z.kaputt ? 0 : Math.min(1.1, auslenkung() + Z.klang);
      Z.phase += dtEcht * 16;
      var gross = Math.max(1, gr * 1.25);          // Scherben wachsen mit dem Glas
      var sicht = 0.16 * A;                       // stark übertrieben, sonst sähe man nichts
      if (Z.an && A > 0.8) Z.riss = Math.max(Z.riss, Math.min(1, (A - 0.8) / 0.2));

      ctx.save();
      if (Z.blitz > 0.3 && !T.ruhig) ctx.translate((Math.random() - 0.5) * 12 * Z.blitz, (Math.random() - 0.5) * 12 * Z.blitz);

      /* Tisch */
      ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(14, tischY + 0.5); ctx.lineTo(b - 14, tischY + 0.5); ctx.stroke();

      /* Lautsprecher mit Schallwellen; beim Selbstsingen ein Mikrofon-Hinweis */
      var lx = schmal ? 20 : Math.max(30, cx - 330), ly = yBoden - H * 0.55;
      ctx.strokeStyle = F.schwach; ctx.lineWidth = 1.5;
      var m = schmal ? 1 : Math.max(1, Math.min(1.7, gr));     // Maß des Lautsprechers
      ctx.strokeRect(lx, ly - 34 * m, 30 * m, 68 * m);
      ctx.beginPath(); ctx.moveTo(lx + 30 * m, ly - 14 * m); ctx.lineTo(lx + 48 * m, ly - 30 * m); ctx.lineTo(lx + 48 * m, ly + 30 * m); ctx.lineTo(lx + 30 * m, ly + 14 * m); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx + 15 * m, ly + 34 * m); ctx.lineTo(lx + 15 * m, tischY); ctx.stroke();
      if (Z.an && !Z.kaputt) {
        var abstand = 24000 / Z.fd, weg = cx - R - (lx + 52 * m), start = T.ruhig ? 0 : (zeit * 90) % abstand;
        ctx.strokeStyle = F.blau; ctx.lineWidth = 1.5 + 1.5 * (Z.laut - 80) / 50;
        for (var d = start; d < weg; d += abstand) {
          ctx.globalAlpha = (0.25 + 0.75 * (Z.laut - 80) / 50) * (1 - 0.6 * d / weg);
          ctx.beginPath(); ctx.arc(lx + 40 * m, ly, 14 * m + d, -0.5, 0.5); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      /* Stiel und Fuß bleiben immer stehen */
      ctx.strokeStyle = F.text; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, yBoden); ctx.lineTo(cx, tischY - 3); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, tischY - 3, R * 0.62, 4, 0, 0, 6.2832); ctx.stroke();

      if (!Z.kaputt) {
        /* Geisterbilder der beiden Umkehrpunkte, davor der Kelch in Zeitlupe */
        if (sicht > 0.004) {
          ctx.strokeStyle = F.kupfer; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
          kelch(cx, yBoden, R, H, sicht); kelch(cx, yBoden, R, H, -sicht);
          ctx.globalAlpha = 1;
        }
        var jetzt = T.ruhig ? 0 : sicht * Math.sin(Z.phase);
        ctx.strokeStyle = F.text; ctx.lineWidth = 1.8;
        kelch(cx, yBoden, R, H, jetzt, true);
        /* kurz vor dem Bruch färbt sich der Umriss und Haarrisse erscheinen */
        if (A > 0.6) {
          ctx.strokeStyle = F.gefahr; ctx.globalAlpha = Math.min(0.9, (A - 0.6) * 2.4); ctx.lineWidth = 2.2;
          kelch(cx, yBoden, R, H, jetzt);
          ctx.globalAlpha = 1;
        }
        if (Z.riss > 0) {
          ctx.strokeStyle = F.text; ctx.lineWidth = 1; ctx.globalAlpha = 0.8;
          var anzahl = Math.ceil(Z.riss * risse.length);
          for (var q = 0; q < anzahl; q++) {
            var ri = risse[q], rx = cx + ri.seite * R * halbBreite(ri.t) * (1 + jetzt * ri.t * ri.t), ry = yBoden - ri.t * H;
            var glieder = Math.ceil(Math.min(1, Z.riss * risse.length - q + 0.4) * ri.weg.length);
            ctx.beginPath(); ctx.moveTo(rx, ry);
            for (var g = 0; g < glieder; g++) {
              var tt = Math.max(0.05, ri.t - ri.weg[g][1]), grenzeX = R * halbBreite(tt) * 0.96;
              ctx.lineTo(cx + Math.max(-grenzeX, Math.min(grenzeX, rx - cx + ri.weg[g][0] * R)), yBoden - tt * H);
            }
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        /* Strohhalm: zeigt die Schwingung, wie im echten Versuch */
        var zitter = T.ruhig ? 0 : R * 0.5 * A * Math.sin(Z.phase * 1.7);
        ctx.strokeStyle = F.blau; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - R * 0.25, yBoden - H * 0.08);
        ctx.lineTo(cx + R * 0.9 + zitter, yBoden - H * 1.3); ctx.stroke();
      } else {
        /* Bruchkante am Boden des Kelchs */
        ctx.beginPath();
        ctx.moveTo(cx - R * 0.42, yBoden - H * 0.12); ctx.lineTo(cx - R * 0.3, yBoden - H * 0.02);
        ctx.lineTo(cx - R * 0.1, yBoden - H * 0.1); ctx.lineTo(cx, yBoden);
        ctx.lineTo(cx + R * 0.16, yBoden - H * 0.13); ctx.lineTo(cx + R * 0.3, yBoden - H * 0.03); ctx.lineTo(cx + R * 0.44, yBoden - H * 0.14);
        ctx.stroke();
        /* Druckwelle */
        if (Z.welle >= 0 && Z.welle < 1) {
          ctx.strokeStyle = F.text; ctx.lineWidth = 2; ctx.globalAlpha = 0.5 * (1 - Z.welle);
          ctx.beginPath(); ctx.arc(cx, yBoden - H * 0.5, R + Z.welle * Math.max(b, h) * 0.6, 0, 6.2832); ctx.stroke();
          ctx.globalAlpha = 1;
          Z.welle += dt * 1.6;
        }
        ctx.strokeStyle = F.text; ctx.lineWidth = 1.2; ctx.fillStyle = F.blau;
        scherben.forEach(function (s) {
          if (s.neu) {
            s.x = cx + s.seite * R * halbBreite(s.t); s.y = yBoden - s.t * H; s.neu = false;
            if (s.liegt) { s.x = cx + s.seite * R * 3.2; s.y = tischY - 2; s.vx = s.vy = s.dw = 0; }
          }
          s.vy += 1100 * dt; s.x += s.vx * gross * dt; s.y += s.vy * (s.vy < 0 ? gross : 1) * dt; s.w += s.dw * dt;
          if (s.y > tischY - 2) {
            /* große Scherben springen einmal kurz auf, dann bleiben sie liegen */
            if (s.vy > 260 && !s.klein) { s.y = tischY - 2; s.vy *= -0.28; s.vx *= 0.7; s.dw *= 0.5; }
            else { s.y = tischY - 2; s.vy = 0; s.vx *= 0.9; s.dw = 0; if (Math.abs(s.vx) < 4) s.vx = 0; }
          }
          if (s.klein) {
            ctx.globalAlpha = 0.8; ctx.fillStyle = F.text;
            ctx.fillRect(s.x, Math.min(tischY - 2, s.y), s.r * gross, s.r * gross);
            ctx.globalAlpha = 1; ctx.fillStyle = F.blau;
            return;
          }
          ctx.beginPath();
          for (var e = 0; e < s.ecken.length; e++) {
            var wi = s.w + s.ecken[e][0], rad = s.r * gross * s.ecken[e][1];
            var px = s.x + rad * Math.cos(wi), py = Math.min(tischY - 1, s.y + rad * 0.7 * Math.sin(wi));
            if (e === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.globalAlpha = 0.16; ctx.fill(); ctx.globalAlpha = 1;
          ctx.stroke();
        });
      }

      /* Blick von oben: So verformt sich der Rand (nur wenn Platz ist) */
      var ir = Math.min(46, R * 0.55), ix = cx + R * 1.1 + ir + 56, iy = yBoden - H * 0.62;
      if (!schmal && ix + ir + 50 < b && !Z.kaputt) {
        var ev = Math.min(0.3, sicht * 1.7), um, wk, rad2;
        ctx.strokeStyle = F.linie; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.arc(ix, iy, ir, 0, 6.2832); ctx.stroke();
        ctx.setLineDash([]);
        [[-1, F.kupfer, 0.35, 1], [1, F.kupfer, 0.35, 1], [T.ruhig ? 0 : Math.sin(Z.phase), F.text, 1, 1.8]].forEach(function (z) {
          if (z[0] !== 0 && Math.abs(z[0]) === 1 && ev < 0.01 && z[3] === 1) return;
          ctx.strokeStyle = z[1]; ctx.globalAlpha = z[2]; ctx.lineWidth = z[3];
          ctx.beginPath();
          for (um = 0; um <= 60; um++) {
            wk = um / 60 * 6.2832; rad2 = ir * (1 + ev * z[0] * Math.cos(2 * wk));
            if (um === 0) ctx.moveTo(ix + rad2 * Math.cos(wk), iy + rad2 * Math.sin(wk)); else ctx.lineTo(ix + rad2 * Math.cos(wk), iy + rad2 * Math.sin(wk));
          }
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
        ctx.font = "500 12px Inter, sans-serif"; ctx.fillStyle = F.schwach; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillText("Glasrand von oben", ix, iy + ir * 1.3 + 22);
      }
      ctx.restore();

      /* Lichtblitz im Moment des Bruchs */
      if (Z.blitz > 0) {
        ctx.fillStyle = F.text; ctx.globalAlpha = 0.4 * Z.blitz * Z.blitz;
        ctx.fillRect(0, 0, b, h);
        ctx.globalAlpha = 1;
        Z.blitz -= dtEcht * 3.2;
      }
      if (Z.lupe > 0.3) {
        ctx.font = "600 12px Inter, sans-serif"; ctx.fillStyle = F.kupfer; ctx.textAlign = "right"; ctx.textBaseline = "alphabetic";
        ctx.fillText("ZEITLUPE", b - 16, tischY - 10);
      }

      /* Tonband mit Bruchlinie */
      var bx = schmal ? 14 : Math.max(30, cx - 330), bb = Math.min(b - 2 * bx, 620);
      if (!Z.kaputt && Z.an) schreibeSpur("glas", Z.fd, Math.min(1, A));
      zeichneSpur("glas", bx, tischY + 44, bb, 34, Z.fd, Z.kaputt ? 1 : A, 1);

      var ungefaehr = zahl(Math.round(Z.f0 / 10) * 10) + " Hz";
      if (Z.kaputt) {
        T.titel("Zersprungen");
        T.zeile("Bei " + zahl(Z.bruchLaut) + " dB, " + zahl(Z.bruchAbstand) + " Hz neben dem Eigenton von " + zahl(Z.f0) + " Hz.");
      } else if (mik.an && !singt()) {
        T.titel("Sing das Glas kaputt");
        T.zeile(Z.geklopft ? "Triff ungefähr " + ungefaehr + " oder einen Ton genau eine Oktave tiefer. Dreh die Lautstärke am Glas hoch, dann darfst du ungenauer sein."
          : "Tipp das Glas an, dann weißt du, welchen Ton du treffen musst.");
      } else if (mik.an) {
        var okt = Math.round(Math.log(Z.fd / mik.f) / Math.LN2);
        T.titel("Du singst " + zahl(mik.f) + " Hz");
        T.zeile((okt > 0 ? "Am Glas zählt der Oberton bei " + zahl(Z.fd) + " Hz. " : okt < 0 ? "Zu hoch für dieses Glas, es rechnet mit " + zahl(Z.fd) + " Hz. " : "")
          + (A < 0.06 ? "Das Glas bleibt ruhig." : A < 0.5 ? "Das Glas schwingt mit, du bist nah dran." : "Halten! Gleich zerspringt es."));
      } else if (!Z.an) {
        if (Z.klang > 0.02) { T.titel("Das Glas klingt nach"); }
        else T.titel("Ein Glas, ein Lautsprecher");
        T.zeile(Z.geklopft ? "Sein Eigenton liegt bei ungefähr " + ungefaehr + ". Den musst du treffen."
          : "Tipp das Glas an und hör oder lies, bei welchem Ton es klingt.");
      } else if (A < 0.06) {
        T.titel("Das Glas bleibt ruhig");
        T.zeile("Der Ton liegt neben seinem Eigenton" + (Z.geklopft ? " von ungefähr " + ungefaehr + "." : "."));
      } else if (A < 0.5) {
        T.titel("Das Glas schwingt mit");
        T.zeile("Du bist in der Nähe. Der Strohhalm zittert schon.");
      } else {
        T.titel("Gleich zerspringt es");
        T.zeile("Noch etwas genauer oder etwas lauter.");
      }
    }

    /* ===================== Zeigen und Ziehen im Bild =====================
       Auf dem Tonband: Ton einstellen (auch ziehen). Auf der Platte: eine
       Hand voll Sand. Auf dem Glas: antippen. */
    var zieht = false, gezogen = false;
    function ort(e) { var r = T.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function aufSpur(p) {
      return spurGeo && p.x >= spurGeo.x - 10 && p.x <= spurGeo.x + spurGeo.b + 10 && p.y >= spurGeo.y - 14 && p.y <= spurGeo.y + spurGeo.h + 20;
    }
    function spurSetze(p) {
      var f = spurF(Z.station, (p.x - spurGeo.x) / spurGeo.b);
      benutzt = true;
      if (Z.station === "sand") { stoppeAuto(); setzeF(f); } else setzeFd(Math.round(f));
    }
    T.canvas.addEventListener("pointerdown", function (e) {
      var p = ort(e);
      gezogen = false;
      if (!aufSpur(p) || mik.an) return;
      zieht = gezogen = true;
      try { T.canvas.setPointerCapture(e.pointerId); } catch (f) { /* alte Browser */ }
      spurSetze(p);
      e.preventDefault();
    });
    T.canvas.addEventListener("pointermove", function (e) {
      var p = ort(e);
      if (zieht) spurSetze(p);
      T.canvas.style.cursor = aufSpur(p) ? "ew-resize" : (Z.station === "glas" || (platte && p.x > platte.x && p.x < platte.x + platte.s && p.y > platte.y && p.y < platte.y + platte.s)) ? "pointer" : "";
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      T.canvas.addEventListener(n, function () { zieht = false; });
    });
    T.canvas.addEventListener("click", function (e) {
      if (gezogen) { gezogen = false; return; }
      var p = ort(e);
      if (Z.station === "glas") { klopfe(); return; }
      if (platte && p.x > platte.x && p.x < platte.x + platte.s && p.y > platte.y && p.y < platte.y + platte.s) {
        handvoll((p.x - platte.x) / platte.s, (p.y - platte.y) / platte.s);
      }
    });

    /* ===================== Vollbild =====================
       Echtes Vollbild über die Fullscreen-API am Rahmen (Bild + Leiste).
       Wo es das nicht gibt (iPhone), füllt der Rahmen per CSS das Fenster. */
    var rahmen = T.rahmen;
    var vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild"; vollEcke.setAttribute("aria-label", "Vollbild");
    vollEcke.innerHTML = VOLL_ICON;
    buehne.append(vollEcke);
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function imVollbild() { return echtesVollbild() || rahmen.classList.contains("spiel-vollbild"); }
    function ersatzVollbild(an) {
      rahmen.classList.toggle("spiel-vollbild", an);
      document.documentElement.classList.toggle("spiel-vollbild-offen", an);
      nachVollbild();
    }
    function vollbild() {
      if (echtesVollbild()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        return;
      }
      if (rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      var anfrage = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
      if (!anfrage) { ersatzVollbild(true); return; }
      try {
        var r = anfrage.call(rahmen);
        if (r && r.catch) r.catch(function () { ersatzVollbild(true); });
      } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = imVollbild();
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.title = an ? "Vollbild beenden" : "Vollbild";
      vollEcke.classList.toggle("an", an);
      T.messe();
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ===================== Tasten ===================== */
    rahmen.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key, ziel = e.target, imRegler = ziel.tagName === "INPUT";
      if (k === "f" || k === "F") { vollbild(); e.preventDefault(); return; }
      if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      if (imRegler) return;                         // Pfeile gehören dort dem Regler
      var sand = Z.station === "sand";
      if (k === "ArrowLeft" || k === "ArrowRight") {
        var vor = k === "ArrowRight", grob = e.shiftKey;
        if (mik.an) return;
        if (sand) { stoppeAuto(); setzeF(Z.f * Math.pow(grob ? 1.03 : 1.004, vor ? 1 : -1)); }
        else setzeFd(Math.round(Z.fd) + (vor ? 1 : -1) * (grob ? 10 : 1));
        benutzt = true;
        e.preventDefault();
      } else if ((k === "ArrowUp" || k === "ArrowDown") && !sand) {
        Z.laut = Math.max(80, Math.min(130, Z.laut + (k === "ArrowUp" ? 1 : -1)));
        rLaut.setze(Z.laut); setzeTon();
        e.preventDefault();
      } else if (k === " " && ziel.tagName !== "BUTTON") {
        if (sand) schalteFahrt(); else schalteLaut();
        e.preventDefault();
      }
    });

    /* ===================== Ablauf ===================== */
    T.schleife(function (dt, zeit) {
      ctx.clearRect(0, 0, T.b, T.h);
      if (mik.an) hoere(dt);
      if (Z.station === "sand") {
        if (singt()) {
          /* sehr tiefe Stimmen: die Platte nimmt den ersten Oberton */
          var fs = mik.f;
          while (fs < F_MIN) fs *= 2;
          setzeF(fs);
        } else if (Z.schau) {
          Z.schauZeit -= dt;
          if (Z.schauZeit <= 0) {
            Z.schauNr = (Z.schauNr + 1) % MODEN.length;
            Z.schauZeit = 4.2;
            setzeF(MODEN[Z.schauNr].f);
          }
        } else if (Z.fahrt) {
          /* eine Oktave in 22 s, in der Resonanz viel langsamer */
          setzeF(Z.f * Math.pow(2, dt / 22 * (1 - 0.93 * Math.min(1, Z.staerke * 1.3))));
          if (Z.f >= F_MAX) { Z.fahrt = false; fahrtKnopf.textContent = "Langsam hochfahren"; }
        }
        schreibeSpur("sand", Z.f, Z.staerke);
        if (!T.ruhig) sandSchritt(2);
        pruefeFund(dt);
        zeichneSand(dt, zeit);
      } else {
        if (mik.an && !Z.kaputt) {
          /* Tiefe Stimmen treffen das Glas mit einem Oberton (Oktaven nach oben) */
          var an = singt();
          if (an) {
            var fg = mik.f;
            while (fg < FD_MIN) fg *= 2;
            while (fg > FD_MAX) fg /= 2;
            Z.fd = fg; rFd.setze(Math.round(fg));
          }
          Z.an = an;
        }
        glasSchritt(dt);
        zeichneGlas(dt, zeit);
      }
    });

    neuesGlas();
    zeigeAufgabeGlas();
    setzeStation(location.hash === "#glas" ? "glas" : "sand");
    setzeF(300);
    window.addEventListener("hashchange", function () {
      var id = location.hash.slice(1);
      if ((id === "glas" || id === "sand") && id !== Z.station) setzeStation(id);
    });

    buehne._klang = { z: Z, moden: MODEN, setzeF: setzeF, sandSchritt: sandSchritt, glasSchritt: glasSchritt,
                      pruefeFund: pruefeFund, sx: sx, sy: sy, mik: mik, tonhoehe: tonhoehe, spur: spur,
                      vollbild: vollbild, ersatzVollbild: ersatzVollbild, zerbrich: zerbrich, setzeFd: setzeFd };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector('[data-universum="klang"]');
    if (b && window.Tisch) baue(b);
  });
})();
