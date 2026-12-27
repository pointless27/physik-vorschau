/* =========================================================================
   FELD-LABOR, Teil „Strom erzeugen“ (Interaktives Universum, 2D-Canvas)
   =========================================================================
   Drei Versuche zur Induktion, die js/universum/feld-labor.js als Szenen
   einbindet (window.FeldMaschinen.baue). Das Magnetfeld und seine Feldlinien
   rechnet weiter das Feld-Labor, hier aber ohne Laufzeit des Lichts
   (Z.sofort): Bei diesen Maschinen ist das Feld praktisch sofort überall.

   spule      Magnet und Spule (Faradays Versuch). Fluss Φ durch die Spule
              aus dem Feld der beiden Pole, Spannung U = −dΦ/dt.
   dynamo     Fahrrad-Dynamo. Ein Magnet dreht sich vor einer Spule. Der
              Fluss Φ(θ) wird beim Laden aus dem Polfeld als Tabelle
              berechnet. Stromkreis mit Spule (L) und Lampe (R):
                  L·dI/dt + R·I = −dΦ/dt
              Die Spule begrenzt den Strom, deshalb steigt die Spannung an
              der Lampe bei hohem Tempo kaum noch (wie beim echten Dynamo).
              Bremsmoment auf den Magneten = I·dΦ/dθ (Lenzsche Regel), die
              elektrische Leistung wird also wirklich dem Schwung entnommen.
              Maßstab: 15 km/h = 1 Umdrehung pro Sekunde im Modell, an der
              Lampe dann 6,0 V und 3,0 W (Lampe 12 Ω).
   kraftwerk  Drehstrom-Generator. Zweipoliger Läufer, drei Spulenpaare im
              Ständer, drei Spannungen um je 120° versetzt. Der Läufer mit
              Turbine ist ein Schwungrad:
                  df/dt = 50 Hz · (P_Turbine − P_Verbrauch) / (2·H·P_Nenn)
              mit Anlaufzeit H = 10 s und P_Nenn = 1000 MW. 1 Umdrehung pro
              Sekunde im Modell entspricht 50 Hz (echt: 3000 pro Minute).
              Unter 49 Hz Lastabwurf, unter 47,5 Hz Stromausfall, über
              51,5 Hz nimmt der Schutz Dampf weg.

   Vereinfachungen (stehen auch im Lesetext): kein Eisen in der Rechnung
   (die Feldlinien laufen durch die Spulen, als wären sie Luft), ein
   einziges Kraftwerk statt eines Verbundnetzes, Verbraucher mit fester
   Leistung, Dynamo ohne Reibungs- und Eisenverluste.
   ========================================================================= */
(function () {
  "use strict";

  var DT = 1 / 60;
  var NS = 240;                 // Länge des Schreibers: 4 Sekunden
  var POL = 30;                 // Abstand der Pole von der Magnetmitte in px
  var WEICH = 7;                // wie im Feld-Labor
  var INNEN = 0.0104;           // Feld im Inneren des Stabmagneten (so groß, dass der Fluss an den Polen stetig weiterläuft)
  var TAU = 15 / 8 / (2 * Math.PI);   // L/R des Dynamos in s (Modellzeit)
  var U_GRENZ = 7.4;            // Maßstab der Spannung: ergibt 6,0 V an der Lampe bei 15 km/h, bei 40 km/h 6,7 V
  var R_LAMPE = 12;             // Ohm: 6 V und 3 W
  var BREMSE = 20;              // wie stark der Strom den Magneten bremst (Modell)
  var H_ANLAUF = 10;            // Anlaufzeitkonstante des Läufers in s
  var VERBRAUCHER = [
    { id: "fabrik", name: "Stahlwerk schmilzt Schrott", last: 8 },
    { id: "abend", name: "Abend: alle kochen", last: 6 },
    { id: "halbzeit", name: "Halbzeit: Wasserkocher an", last: 3 }
  ];
  var GRUND_LAST = 50;          // die Stadt braucht immer 50 % der Nennleistung
  var HAEUSER = [22, 34, 18, 40, 26, 30, 16, 36, 24, 42, 20, 28, 34, 18];

  function baue(U) {
    var T = U.T, Z = U.Z, F = U.F, ctx = T.ctx, zahl = T.zahl, el = window.Seite.el, schmal = U.schmal;
    var M = { art: null };
    var mag = null;             // der Magnet der Szene (Körper des Feld-Labors)
    var G = {};                 // Lage der Teile im Bild
    var kan = [new Float32Array(NS), new Float32Array(NS), new Float32Array(NS)], kk = 0;
    var S = {};                 // Zustand der Szene

    /* ----- Feld der beiden Pole am Punkt, ohne Laufzeit ----- */
    var pBx = 0, pBy = 0;
    function polfeld(px, py, mx, my, w) {
      var cw = POL * Math.cos(w), sw = POL * Math.sin(w), dx, dy, r3;
      dx = px - (mx - cw); dy = py - (my - sw);            // Nordpol
      r3 = Math.pow(dx * dx + dy * dy + WEICH * WEICH, 1.5);
      pBx = dx / r3; pBy = dy / r3;
      dx = px - (mx + cw); dy = py - (my + sw);            // Südpol
      r3 = Math.pow(dx * dx + dy * dy + WEICH * WEICH, 1.5);
      pBx -= dx / r3; pBy -= dy / r3;
    }
    /* Fluss durch eine liegende Spule (Achse waagrecht): Feld längs der Achse,
       gemittelt über drei Querschnitte */
    function stufe(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
    function fluss(cx, cy, halb, rad, mx, my, w, innen) {
      var sum = 0;
      for (var i = -1; i <= 1; i++) {
        var px = cx + i * halb * 0.6;
        for (var y = -rad + 2; y <= rad - 2; y += 4) {
          polfeld(px, cy + y, mx, my, w);
          sum += pBx;
          /* Im Inneren des Magneten läuft das echte Feld vom Südpol zurück zum
             Nordpol. Das Pol-Modell kennt das nicht, deshalb kommt dieser Anteil
             dazu, sobald ein Querschnitt der Spule den Stab schneidet (nur bei
             „Magnet und Spule“, dort liegt der Stab waagrecht). */
          if (innen && Math.abs(cy + y - my) < 13) {
            sum -= INNEN * stufe((px - mx + POL + WEICH) / (2 * WEICH)) * stufe((mx + POL + WEICH - px) / (2 * WEICH));
          }
        }
      }
      return sum;
    }

    /* ===================== Lage im Bild ===================== */
    function ordne() {
      var b = T.b, h = T.h, mitte = h * (schmal ? 0.5 : 0.52);
      if (M.art === "spule") {
        G = { cx: b * 0.5, cy: schmal ? mitte - 10 : mitte - 30, halb: 46, rad: 34 };
        G.mx = schmal ? G.cx : G.cx - 150; G.my = G.cy + (schmal ? 128 : 150); G.mr = schmal ? 40 : 52;
        if (schmal) G.s = { x: 14, y: h - 92, w: b - 28, h: 0 };
        else G.s = { x: G.cx - 40, y: G.my - 62, w: Math.min(360, b * 0.3), h: 84 };
        S.ref = Math.abs(fluss(G.cx, G.cy, G.halb, G.rad, G.cx, G.cy, 0, true)) || 1;
      } else if (M.art === "dynamo") {
        var rx = Math.max(72, b * (schmal ? 0.22 : 0.3));
        G = { rx: rx, ry: schmal ? mitte - 8 : mitte - 20, cx: rx + 112, halb: 30, rad: 24 };
        G.cy = G.ry;
        G.lx = G.cx + Math.max(96, Math.min(240, b * 0.17)); G.ly = G.cy;
        if (schmal) G.s = { x: 14, y: h - 96, w: b - 28, h: 86 };
        else G.s = { x: G.cx - 30, y: G.cy + 96, w: Math.min(430, b * 0.36), h: 96 };
        /* Tabelle des Flusses über den Drehwinkel, auf ±1 gebracht */
        var n = 72, tab = new Float32Array(n), max = 0, i;
        for (i = 0; i < n; i++) {
          tab[i] = fluss(G.cx, G.cy, G.halb, G.rad, G.rx, G.ry, i / n * 2 * Math.PI);
          max = Math.max(max, Math.abs(tab[i]));
        }
        for (i = 0; i < n; i++) tab[i] /= max || 1;
        S.tab = tab;
        if (mag) { mag.x = mag.zx = G.rx; mag.y = mag.zy = G.ry; }
      } else if (M.art === "kraftwerk") {
        var s = schmal ? 0.8 : 1;
        G = { gx: schmal ? b * 0.5 : Math.max(150, b * 0.27), gy: schmal ? 106 + 98 * s : mitte + 14, ri: 62 * s, ra: 98 * s };
        if (schmal) {
          G.px = 14; G.py = G.gy + G.ra + 12; G.pw = b - 28;
          G.s = { x: 14, y: G.py + 48, w: b - 28, h: Math.max(40, h - (G.py + 48) - 10) };
        } else {
          G.px = G.gx + G.ra + 70; G.py = G.gy - 120; G.pw = Math.min(520, b - G.px - 24);
          G.s = { x: G.px, y: G.py + 112, w: G.pw, h: 92 };
        }
        if (mag) { mag.x = mag.zx = G.gx; mag.y = mag.zy = G.gy; }
      }
    }

    /* ===================== Szene laden ===================== */
    function lade(id) {
      M.art = id;
      kan[0].fill(0); kan[1].fill(0); kan[2].fill(0);
      mag = null;
      ordne();
      if (id === "spule") {
        mag = U.neuerKoerper("magnet", schmal ? 56 : G.cx - 230, G.cy);
        Z.gewaehlt = mag;
        S.phi = fluss(G.cx, G.cy, G.halb, G.rad, mag.x, mag.y, 0, true) / S.ref;
        S.u = 0; S.zeiger = 0; S.links = S.rechts = false;
      } else if (id === "dynamo") {
        mag = U.neuerKoerper("magnet", G.rx, G.ry);
        mag.fest = true; mag.winkel = 0;
        S.th = 0; S.om = 0; S.j = 0; S.u = 0; S.u2 = 0; S.hell = 0; S.lad = 0;
        S.hand = false; S.ziel = 0; S.los = [false, false];
        S.tempo = 8;
        if (regTempo) regTempo.setze(S.tempo);
        if (S.lampe === undefined) S.lampe = true;
      } else {
        mag = U.neuerKoerper("magnet", G.gx, G.gy);
        mag.fest = true; mag.winkel = 0;
        netzStart();
      }
      zeigeTafeln();
    }
    function netzStart() {
      S.th = 0; S.f = 50; S.dampf = GRUND_LAST; S.dfdt = 0; S.aus = 0; S.gutSeit = -1;
      S.an = {};
      if (regDampf) regDampf.setze(S.dampf);
      VERBRAUCHER.forEach(function (V) { if (V.schalter) V.schalter.setze(false); });
    }
    function last() {
      var p = GRUND_LAST;
      VERBRAUCHER.forEach(function (V) { if (S.an[V.id]) p += V.last; });
      return p;
    }

    /* ===================== ein Zeitschritt ===================== */
    function phiTab(th) {
      var n = S.tab.length, x = th / (2 * Math.PI) * n;
      x = ((x % n) + n) % n;
      var i = Math.floor(x), f = x - i;
      return S.tab[i] * (1 - f) + S.tab[(i + 1) % n] * f;
    }
    function schritt() {
      if (!mag) return;
      kk = (kk + 1) % NS;
      if (M.art === "spule") {
        var phi = fluss(G.cx, G.cy, G.halb, G.rad, mag.x, mag.y, 0, true) / S.ref;
        var u = -0.09 * (phi - S.phi) / DT;
        S.phi = phi;
        S.u += (u - S.u) * 0.35;
        S.zeiger += (S.u - S.zeiger) * 0.25;
        kan[0][kk] = S.u;
        if (S.zeiger > 0.35) S.rechts = true;
        if (S.zeiger < -0.35) S.links = true;
        if (S.links && S.rechts) U.geschafft("spule");
      } else if (M.art === "dynamo") {
        /* vier Teilschritte, damit der Stromkreis auch bei hohem Tempo sauber gerechnet wird */
        var dphi = 0, e = 0, dt = DT / 4;
        for (var t = 0; t < 4; t++) {
          dphi = (phiTab(S.th + 0.04) - phiTab(S.th - 0.04)) / 0.08;
          e = -dphi * S.om;                             // −dΦ/dt
          if (S.lampe) S.j += (TAU * e - S.j) / TAU * dt; else S.j = 0;
          if (S.hand) {
            var d = S.ziel - S.th;
            d = Math.atan2(Math.sin(d), Math.cos(d));
            S.om += (400 * d - 40 * S.om) * dt;
            if (S.om > 22) S.om = 22; else if (S.om < -22) S.om = -22;
          } else if (S.tempo > 0) {
            S.om += (2 * Math.PI * S.tempo / 15 - S.om) * dt / 0.4;
          } else {
            S.om += (-0.8 * S.om + BREMSE * S.j * dphi) * dt;
            if (Math.abs(S.om) < 0.15) S.om = 0;
          }
          S.th += S.om * dt;
        }
        mag.winkel = S.th;
        S.u = U_GRENZ * Math.SQRT2 * (S.lampe ? S.j : TAU * e);
        S.u2 += (S.u * S.u - S.u2) * DT / 0.8;
        var p = S.lampe ? S.u * S.u / R_LAMPE : 0;
        S.hell += (p / 3 - S.hell) * DT / 0.07;
        S.lad += S.j * DT * 60;
        kan[0][kk] = S.u;
        if (S.lampe && Math.sqrt(S.u2) >= 6) U.geschafft("dynamo");
        if (S.los[0] && S.los[1] && S.om === 0) U.geschafft("bremse");
      } else {
        if (S.aus > 0) {
          S.aus -= DT; S.f *= 0.985;
          if (S.aus <= 0) netzStart();
        } else {
          var pl = last() * (1 + 0.02 * (S.f - 50));
          if (S.regler) {
            S.dampf += (30 * (50 - S.f) - 50 * S.dfdt) * DT;
            S.dampf = Math.max(0, Math.min(100, S.dampf));
            if (regDampf) regDampf.setze(Math.round(S.dampf));
          }
          S.dfdt = 50 * (S.dampf - pl) / (2 * H_ANLAUF * 100);
          S.f += S.dfdt * DT;
          if (S.f < 49) {
            var groesster = null;
            VERBRAUCHER.forEach(function (V) { if (S.an[V.id] && (!groesster || V.last > groesster.last)) groesster = V; });
            if (groesster) {
              S.an[groesster.id] = false; groesster.schalter.setze(false);
              U.meldung("Unter 49 Hertz: Das Netz schaltet von selbst Verbraucher ab (" + groesster.name.split(":")[0] + ").");
            } else if (S.f < 47.5) {
              S.aus = 3.5;
              U.meldung("Stromausfall: Unter 47,5 Hertz trennt sich das Kraftwerk vom Netz. Gleich geht es von vorn los.");
            }
          } else if (S.f > 51.5) {
            S.dampf = Math.max(0, Math.round(last() - 6));
            if (regDampf) regDampf.setze(S.dampf);
            U.meldung("Über 51,5 Hertz: Der Schutz nimmt Dampf weg.");
          }
          /* Aufgabe: Stahlwerk läuft, von Hand zurück auf 50 Hertz */
          var gut = S.an.fabrik && !S.regler && Math.abs(S.f - 50) < 0.2;
          S.gutSeit = gut ? (S.gutSeit < 0 ? Z.zeit : S.gutSeit) : -1;
          if (S.gutSeit >= 0 && Z.zeit - S.gutSeit > 5) U.geschafft("netz");
        }
        var om = 2 * Math.PI * S.f / 50;
        S.th += om * DT;
        mag.winkel = S.th;
        var amp = S.f / 50;
        for (var k = 0; k < 3; k++) kan[k][kk] = amp * Math.sin(S.th - k * 4 * Math.PI / 3);
      }
    }

    /* ===================== Zeichnen ===================== */
    function schreiber(R, kanaele, farben, skala, titel) {
      if (R.h < 30) return;
      ctx.save();
      ctx.fillStyle = F.flaeche; ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.fill(); ctx.stroke();
      var oben = R.y + 20, hoch = R.h - 20;          // die oberste Zeile gehört der Beschriftung
      ctx.beginPath(); ctx.moveTo(R.x, oben + hoch / 2); ctx.lineTo(R.x + R.w, oben + hoch / 2); ctx.stroke();
      ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
      ctx.lineWidth = 1.6; ctx.lineJoin = "round";
      for (var c = 0; c < kanaele; c++) {
        ctx.strokeStyle = farben[c];
        ctx.beginPath();
        for (var i = 0; i < NS; i++) {
          var v = kan[c][(kk + 1 + i) % NS] / skala;
          var y = oben + hoch / 2 - v * (hoch / 2 - 4);
          if (i) ctx.lineTo(R.x + R.w * i / (NS - 1), y); else ctx.moveTo(R.x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = F.schwach; ctx.font = "500 11px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillText(titel, R.x + 7, R.y + 6);
      ctx.restore();
    }
    /* Spule von der Seite: hintere Hälften der Windungen zuerst, vordere zuletzt */
    function spule(cx, cy, halb, rad, vorn, hell) {
      var n = Math.round(halb / 5.2);
      ctx.save();
      ctx.strokeStyle = F.kupfer; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      ctx.globalAlpha = vorn ? 0.6 + 0.4 * Math.min(1, hell || 0) : 0.3;
      for (var i = 0; i < n; i++) {
        var x = cx - halb + (i + 0.5) * 2 * halb / n;
        ctx.beginPath();
        if (vorn) ctx.ellipse(x, cy, 7, rad, 0, -Math.PI / 2, Math.PI / 2);
        else ctx.ellipse(x, cy, 7, rad, 0, Math.PI / 2, 1.5 * Math.PI);
        ctx.stroke();
      }
      ctx.restore();
    }
    function draht(punkte) {
      ctx.strokeStyle = F.kupfer; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.globalAlpha = 0.75;
      ctx.beginPath(); ctx.moveTo(punkte[0][0], punkte[0][1]);
      for (var i = 1; i < punkte.length; i++) ctx.lineTo(punkte[i][0], punkte[i][1]);
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    /* Punkte, die mit dem Strom im Draht hin und her wandern */
    function stromPunkte(punkte, versatz) {
      var ab = 20, weg = ((versatz % ab) + ab) % ab;
      ctx.fillStyle = F.lampe;
      for (var i = 1; i < punkte.length; i++) {
        var ax = punkte[i - 1][0], ay = punkte[i - 1][1], dx = punkte[i][0] - ax, dy = punkte[i][1] - ay;
        var l = Math.sqrt(dx * dx + dy * dy);
        while (weg < l) {
          ctx.beginPath(); ctx.arc(ax + dx * weg / l, ay + dy * weg / l, 2.2, 0, 2 * Math.PI); ctx.fill();
          weg += ab;
        }
        weg -= l;
      }
    }

    function hinten(zeit) {
      var i;
      if (M.art === "spule") {
        spule(G.cx, G.cy, G.halb, G.rad, false);
        /* Drähte zum Messgerät */
        draht([[G.cx - G.halb, G.cy + G.rad], [G.cx - G.halb, G.my - 8], [G.mx - 14, G.my - 8]]);
        draht([[G.cx + G.halb, G.cy + G.rad], [G.cx + G.halb, G.my + 6], [G.mx + 14, G.my + 6]]);
      } else if (M.art === "dynamo") {
        /* Gehäuse des Läufers mit Riffelung (Reibrädchen) */
        ctx.strokeStyle = F.linie; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(G.rx, G.ry, 56, 0, 2 * Math.PI); ctx.stroke();
        ctx.strokeStyle = F.schwach; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.6;
        ctx.beginPath();
        for (i = 0; i < 24; i++) {
          var w = S.th + i * Math.PI / 12;
          ctx.moveTo(G.rx + 52 * Math.cos(w), G.ry + 52 * Math.sin(w));
          ctx.lineTo(G.rx + 56 * Math.cos(w), G.ry + 56 * Math.sin(w));
        }
        ctx.stroke(); ctx.globalAlpha = 1;
        if (!S.beruehrt && !T.ruhig) {
          ctx.strokeStyle = F.labor; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]);
          ctx.beginPath(); ctx.arc(G.rx, G.ry, 64 + 3 * Math.sin(zeit * 4), 0, 2 * Math.PI); ctx.stroke();
          ctx.setLineDash([]);
        }
        /* Eisenkern und hintere Windungen */
        spule(G.cx, G.cy, G.halb, G.rad, false);
        ctx.fillStyle = F.eisen;
        ctx.fillRect(G.cx - G.halb - 10, G.cy - 9, 2 * G.halb + 20, 18);
        /* Drähte zur Lampe, oben mit Schalter */
        var oben = [[G.cx, G.cy - G.rad], [G.cx, G.cy - G.rad - 22], [G.lx - 18, G.cy - G.rad - 22], [G.lx - 18, G.ly - 8]];
        var unten = [[G.lx - 18, G.ly + 8], [G.lx - 18, G.cy + G.rad + 22], [G.cx, G.cy + G.rad + 22], [G.cx, G.cy + G.rad]];
        var sx = (G.cx + G.lx - 18) / 2;
        if (S.lampe) { draht(oben); }
        else {
          draht([oben[0], oben[1], [sx - 9, oben[1][1]]]);
          draht([[sx - 9, oben[1][1]], [sx + 7, oben[1][1] - 11]]);
          draht([[sx + 9, oben[1][1]], oben[2], oben[3]]);
        }
        draht(unten);
        if (S.lampe && Math.abs(S.j) > 0.01) { stromPunkte(oben, S.lad); stromPunkte(unten, S.lad); }
        lampe(G.lx, G.ly, Math.min(1.15, S.hell));
      } else {
        /* Ständer mit sechs Spulen, gegenüberliegende gehören zusammen */
        ctx.strokeStyle = F.linie; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(G.gx, G.gy, G.ra + 6, 0, 2 * Math.PI); ctx.stroke();
        for (i = 0; i < 6; i++) {
          var a = i * Math.PI / 3, ph = i % 3;
          var staerke = Math.abs(kan[ph][kk]);
          ctx.strokeStyle = F.phase[ph]; ctx.lineWidth = G.ra - G.ri - 8; ctx.lineCap = "butt";
          ctx.globalAlpha = 0.28 + 0.6 * Math.min(1, staerke);
          ctx.beginPath(); ctx.arc(G.gx, G.gy, (G.ri + G.ra) / 2, a - 0.36, a + 0.36); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }
    function lampe(x, y, hell) {
      ctx.save();
      var weit = Math.min(T.b - x - 6, 230);
      if (hell > 0.02) {
        var g = ctx.createLinearGradient(x, 0, x + weit, 0);
        g.addColorStop(0, "rgba(255, 226, 150, " + (0.6 * Math.min(1, hell)) + ")");
        g.addColorStop(1, "rgba(255, 226, 150, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x + 6, y - 15); ctx.lineTo(x + weit, y - 15 - weit * 0.32);
        ctx.lineTo(x + weit, y + 15 + weit * 0.32); ctx.lineTo(x + 6, y + 15); ctx.fill();
      }
      /* Scheinwerfer: Topf mit Glas nach rechts */
      ctx.fillStyle = F.eisen; ctx.strokeStyle = F.schwach; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x + 8, y - 18); ctx.quadraticCurveTo(x - 24, y - 16, x - 24, y);
      ctx.quadraticCurveTo(x - 24, y + 16, x + 8, y + 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hell > 0.02 ? "rgba(255, 232, 170, " + (0.2 + 0.8 * Math.min(1, hell)) + ")" : F.grund;
      ctx.beginPath(); ctx.ellipse(x + 8, y, 5, 18, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function balken(x, y, w, anteil, farbe, text) {
      ctx.fillStyle = F.flaeche; ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.rect(x, y, w, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = farbe; ctx.fillRect(x, y, w * Math.max(0, Math.min(1, anteil)), 9);
      ctx.fillStyle = F.schwach; ctx.font = "500 11.5px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
      ctx.fillText(text, x, y - 3);
    }

    /* ruhige Fläche hinter Anzeigen, damit die Feldlinien den Text nicht kreuzen */
    function grundFlaeche(x, y, w, h) {
      ctx.save(); ctx.globalAlpha = 0.82; ctx.fillStyle = F.grund;
      ctx.fillRect(x, y, w, h); ctx.restore();
    }
    function vorn() {
      var i;
      ctx.save();
      if (M.art === "spule") {
        spule(G.cx, G.cy, G.halb, G.rad, true, Math.abs(S.u));
        /* Zeigerinstrument */
        var r = G.mr, x = G.mx, y = G.my + r * 0.35;
        ctx.fillStyle = F.flaeche; ctx.strokeStyle = F.linie; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.rect(x - r - 8, y - r - 12, 2 * r + 16, r + 26); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = F.schwach; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); ctx.stroke();
        ctx.beginPath();
        for (i = -3; i <= 3; i++) {
          var w = -Math.PI / 2 + i * 0.35;
          ctx.moveTo(x + (r - (i ? 5 : 9)) * Math.cos(w), y + (r - (i ? 5 : 9)) * Math.sin(w));
          ctx.lineTo(x + r * Math.cos(w), y + r * Math.sin(w));
        }
        ctx.stroke();
        var z = Math.max(-1.05, Math.min(1.05, S.zeiger * 1.05)) - Math.PI / 2;
        ctx.strokeStyle = F.rot; ctx.lineWidth = 2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r - 4) * Math.cos(z), y + (r - 4) * Math.sin(z)); ctx.stroke();
        ctx.fillStyle = F.schwach; ctx.beginPath(); ctx.arc(x, y, 3, 0, 2 * Math.PI); ctx.fill();
        ctx.font = "500 11px Inter, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText("Spannung", x, y + 3);
        schreiber(G.s, 1, [F.lampe], 1.1, "Spannung in der Spule, letzte 4 Sekunden");
      } else if (M.art === "dynamo") {
        spule(G.cx, G.cy, G.halb, G.rad, true, Math.abs(S.j));
        schreiber(G.s, 1, [F.lampe], S.lampe ? 12 : 48, S.lampe ? "Spannung an der Lampe" : "Spannung an den offenen Drähten (Maßstab viermal gröber)");
        var ueff = Math.sqrt(S.u2), v = Math.abs(S.om) * 15 / (2 * Math.PI);
        ctx.fillStyle = F.text; ctx.font = "600 " + (schmal ? 17 : 22) + "px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
        var tx = schmal ? 14 : G.s.x + G.s.w + 24, ty = schmal ? G.s.y - 12 : G.s.y + 34;
        if (schmal) grundFlaeche(8, ty - 20, 230, 28); else grundFlaeche(tx - 10, ty - 28, 300, 60);
        var zeile = zahl(v, 0) + " km/h \u00b7 " + zahl(ueff, 1) + " V" + (S.lampe ? " \u00b7 " + zahl(ueff * ueff / R_LAMPE, 1) + " W" : "");
        ctx.fillText(zeile, tx, ty);
        if (!schmal) {
          ctx.fillStyle = F.schwach; ctx.font = "500 12px Inter, sans-serif";
          ctx.fillText(S.lampe ? "Tempo, Spannung und Leistung der Lampe" : "Lampe abgeklemmt: Spannung ja, Strom nein", tx, ty + 22);
        }
      } else {
        /* Achse des Läufers */
        ctx.fillStyle = F.eisen; ctx.strokeStyle = F.schwach; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(G.gx, G.gy, 6, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        if (schmal) grundFlaeche(G.px - 6, G.py - 4, G.pw + 12, 44);
        else grundFlaeche(G.px - 14, G.py - 8, G.pw + 28, T.h - G.py - 10);
        var f = S.aus > 0 ? 0 : S.f, ab = Math.abs(S.f - 50);
        var farbe = S.aus > 0 || ab > 1 ? F.rot : ab > 0.2 ? F.lampe : F.gruen;
        ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
        ctx.fillStyle = farbe; ctx.font = "600 " + (schmal ? 24 : 38) + "px Inter, sans-serif";
        var ft = zahl(f, 1) + " Hz";
        ctx.fillText(ft, G.px, G.py + (schmal ? 26 : 34));
        var fb = ctx.measureText(ft).width;
        ctx.fillStyle = F.schwach; ctx.font = "500 12px Inter, sans-serif";
        if (!schmal) ctx.fillText(S.aus > 0 ? "Stromausfall" : ab <= 0.2 ? "Netzfrequenz: alles im grünen Bereich" : S.f < 50 ? "Netzfrequenz: zu niedrig, es fehlt Dampf" : "Netzfrequenz: zu hoch, nimm Dampf weg", G.px + fb + 14, G.py + 32);
        var bx = schmal ? G.px + fb + 16 : G.px, bw = schmal ? G.pw - fb - 16 : G.pw;
        var by = schmal ? G.py + 14 : G.py + 66;
        balken(bx, by, bw / 2 - 8, S.dampf / 100, F.lampe, "Turbine " + Math.round(S.dampf * 10) + " MW");
        balken(bx + bw / 2 + 8, by, bw / 2 - 8, (S.aus > 0 ? 0 : last()) / 100, F.labor, "Verbrauch " + (S.aus > 0 ? 0 : last() * 10) + " MW");
        schreiber(G.s, 3, F.phase, 1.25, "Drei Spannungen, je eine Drittel-Umdrehung versetzt");
        /* Stadt: je mehr Verbrauch, desto mehr Fenster leuchten */
        var sy = G.s.y + G.s.h + 60;
        if (!schmal && sy < T.h - 30) {
          var anteil = S.aus > 0 ? 0 : last() / 70, hx = G.px, nr = 0, alle = 0, hb = (G.pw - 13 * 5) / 14;
          for (i = 0; i < HAEUSER.length; i++) alle += Math.floor(HAEUSER[i] / 9) * 2;
          for (i = 0; i < HAEUSER.length; i++) {
            var hh = HAEUSER[i];
            ctx.fillStyle = F.eisen; ctx.fillRect(hx, sy - hh, hb, hh);
            for (var e = 0; e < Math.floor(hh / 9); e++) {
              for (var s = 0; s < 2; s++) {
                /* feste, gemischte Reihenfolge, in der die Fenster angehen */
                var rang = (nr * 7) % alle; nr++;
                ctx.fillStyle = rang < anteil * alle ? F.lampe : F.grund;
                ctx.fillRect(hx + hb * (0.2 + 0.42 * s), sy - hh + 4 + e * 9, hb * 0.2, 4);
              }
            }
            hx += hb + 5;
          }
        }
      }
      ctx.restore();
    }

    /* ===================== Bedienung im Bild ===================== */
    function amLaeufer(p) {
      if (M.art !== "dynamo") return false;
      var dx = p.x - G.rx, dy = p.y - G.ry;
      return dx * dx + dy * dy < 70 * 70;
    }
    var griff = 0;
    function zeigerAb(p) {
      if (!amLaeufer(p)) return false;
      S.hand = true; S.beruehrt = true;
      griff = S.th - Math.atan2(p.y - G.ry, p.x - G.rx);
      S.ziel = S.th;
      return true;
    }
    function zeigerZug(p) {
      if (S.hand) S.ziel = Math.atan2(p.y - G.ry, p.x - G.rx) + griff;
    }
    function zeigerAuf() {
      if (!S.hand) return;
      S.hand = false;
      if (Math.abs(S.om) > 4 && S.tempo === 0) S.los[S.lampe ? 1 : 0] = true;
    }

    /* ===================== Tafeln unter dem Bild ===================== */
    var regTempo = null, regDampf = null, tDynamo, tKraft, tStadt;
    function tafeln() {
      tDynamo = T.tafel("Fahrrad-Dynamo");
      regTempo = T.regel(tDynamo, "Fahrtempo", 0, 40, 1, 8, function (v) { return v ? zahl(v, 0) + " km/h" : "steht"; }, function (v) { S.tempo = v; S.beruehrt = true; });
      T.schalter(tDynamo, "Lampe angeschlossen", true, function (an) { S.lampe = an; });
      tDynamo.append(el("p", "tisch-klein", "Stell das Fahrtempo auf „steht“ und dreh den Magneten im Bild mit Finger oder Maus an. Lass los und sieh zu, wie lange er ausrollt, einmal mit und einmal ohne Lampe."));

      tKraft = T.tafel("Kraftwerk");
      regDampf = T.regel(tKraft, "Dampf auf die Turbine", 0, 100, 1, GRUND_LAST, function (v) { return Math.round(v * 10) + " MW"; }, function (v) { S.dampf = v; });
      T.schalter(tKraft, "Regler hält 50 Hertz von selbst", false, function (an) { S.regler = an; });
      tKraft.append(el("p", "tisch-klein", "Die Stadt braucht ständig 500 Megawatt. Schalte Verbraucher zu und gib so viel Dampf, dass die Frequenz bei 50 Hertz bleibt. Ist sie schon gesunken, brauchst du kurz etwas mehr Dampf, als verbraucht wird."));

      tStadt = T.tafel("Verbraucher zuschalten");
      VERBRAUCHER.forEach(function (V) {
        V.schalter = T.schalter(tStadt, V.name + " (" + V.last * 10 + " MW)", false, function (an) {
          if (S.aus > 0) { V.schalter.setze(false); return; }
          S.an[V.id] = an;
        });
      });
      zeigeTafeln();
    }
    function zeigeTafeln() {
      if (!tDynamo) return;
      tDynamo.hidden = M.art !== "dynamo";
      tKraft.hidden = tStadt.hidden = M.art !== "kraftwerk";
    }

    /* ===================== Text der Tafel „Messwerte“ ===================== */
    function text() {
      if (M.art === "spule") {
        var drin = mag && Math.abs(mag.x - G.cx) < 50 && Math.abs(mag.y - G.cy) < 30;
        if (Math.abs(S.u) > 0.08) return ["Der Magnet bewegt sich, und in der Spule entsteht Spannung. Je schneller du schiebst, desto weiter schlägt der Zeiger aus.",
          "Hinein und heraus schlägt der Zeiger in entgegengesetzte Richtungen aus."];
        return [drin ? "Der Magnet steckt mitten in der Spule und ruht. Das Messgerät zeigt trotzdem nichts an: Es zählt nur, wie schnell sich das Magnetfeld in der Spule ändert."
          : "Der Magnet ruht, das Messgerät zeigt nichts an. Schieb ihn zügig in die Spule.",
          "Mit genau diesem Versuch hat Michael Faraday 1831 entdeckt, wie man mit Magneten Strom erzeugt."];
      }
      if (M.art === "dynamo") {
        var v = Math.abs(S.om) * 15 / (2 * Math.PI), ueff = Math.sqrt(S.u2), haupt;
        if (v < 0.5) haupt = "Der Dynamo steht. Dreh den Magneten im Bild an oder stell ein Fahrtempo ein.";
        else if (S.lampe) haupt = "Bei " + zahl(v, 0) + " km/h liegen an der Lampe " + zahl(ueff, 1) + " Volt, sie nimmt " + zahl(ueff * ueff / R_LAMPE, 1) + " Watt auf. Genau diese Leistung musst du zusätzlich treten, denn der Strom in der Spule bremst den Magneten.";
        else haupt = "Bei " + zahl(v, 0) + " km/h liegen zwischen den offenen Drähten " + zahl(ueff, 1) + " Volt, aber es fließt kein Strom. Ohne Strom bremst der Dynamo nicht.";
        return [haupt, "Am echten Rad dreht sich ein Reibrädchen von 2 cm Durchmesser bei 15 km/h rund 66-mal pro Sekunde. Im Modell ist es eine Umdrehung pro Sekunde, damit du zusehen kannst."];
      }
      var pl = last(), diff = S.dampf - pl, satz;
      if (S.aus > 0) satz = "Stromausfall. Das Kraftwerk fährt neu an.";
      else if (diff > 1) satz = "Die Turbine liefert mehr, als gebraucht wird. Der Überschuss steckt im Schwung des Läufers: Er wird schneller.";
      else if (diff < -1) satz = "Es wird mehr verbraucht, als die Turbine liefert. Die fehlende Energie kommt aus dem Schwung des Läufers: Er wird langsamer.";
      else satz = "Erzeugung und Verbrauch sind im Gleichgewicht, die Frequenz bleibt stehen.";
      return ["Frequenz " + zahl(S.aus > 0 ? 0 : S.f, 1) + " Hertz, Turbine " + Math.round(S.dampf * 10) + " MW, Verbrauch " + (S.aus > 0 ? 0 : pl * 10) + " MW. " + satz,
        "Im echten Kraftwerk dreht sich der Läufer 3000-mal pro Minute, also 50-mal pro Sekunde. Im Modell ist er 50-mal langsamer."];
    }

    M.hat = function (id) { return id === "spule" || id === "dynamo" || id === "kraftwerk"; };
    M.verlasse = function () { M.art = null; mag = null; zeigeTafeln(); };
    M.lade = lade; M.ordne = ordne; M.schritt = schritt; M.hinten = hinten; M.vorn = vorn;
    M.zeigerAb = zeigerAb; M.zeigerZug = zeigerZug; M.zeigerAuf = zeigerAuf; M.amLaeufer = amLaeufer;
    M.tafeln = tafeln; M.text = text;
    M.zustand = function () { return S; };
    M.lage = function () { return G; };
    return M;
  }

  window.FeldMaschinen = { baue: baue };
})();
