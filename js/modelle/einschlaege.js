/* =========================================================================
   Modell der Themenseite „Einschläge“ (themen/astrophysik/einschlaege.html)
   einschlag: Ein Brocken fällt durch die Atmosphäre (Seitenansicht, gleicher
   Maßstab in Breite und Höhe). Er zerplatzt in der Luft oder schlägt einen
   Krater; die Ansicht zoomt dabei über mehrere Zehnerpotenzen mit.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, zufall = I.zufall, wenigBewegung = I.wenigBewegung;

  /* PHYSIK nach Collins, Melosh, Marcus (2005), „Earth Impact Effects
     Program“, Meteoritics & Planetary Science 40, 817 (Faustformeln):
     Festigkeit       Y = 10^(2,107 + 0,0624·√ρ) Pa
     Zerbrechen       in der Höhe, in der der Staudruck ρ_L v² ≈ Y wird
     Pfannkuchen      nach dem Zerbrechen plattet sich der Brocken ab, bis zum
                      7-fachen Durchmesser = Luftexplosion (Airburst)
     Krater           D_tc = 1,161 (ρ/ρ_Ziel)^(1/3) L^0,78 v^0,44 g^(−0,22) sin^(1/3)θ
                      einfach D = 1,25 D_tc; komplex ab 3,2 km:
                      D = 1,17 D_tc^1,13 / 3200^0,13, Tiefe 0,4 km · (D/km)^0,3
     Feuerball        Radius 0,002 m · (E/J)^(1/3)
     Wiederkehr       etwa 109 Jahre · (E/Mt)^0,78
     Kraterbildung    Aushubzeit etwa 0,8 √(D_tc/g) (Melosh)
     In Python nachgerechnet: Tscheljabinsk (19 m, 19 km/s, 18°) zerbricht
     bei 56 km, Luftexplosion bei 33 km; Tunguska (50 m) bei 8 km; Meteor
     Crater (40 m Eisen, 12,8 km/s) 1,1 km; Ries (1,5 km) 22 km;
     Chicxulub (14 km, 60°) etwa 170 km. */
  var H = 8000, CD = 2, FP = 7, RHO_ZIEL = 2500, G = 9.81, DC = 3200;
  var MT = 4.184e15, HIROSHIMA = 6.3e13, Z_START = 110e3;
  var ARTEN = [
    { name: "Stein", rho: 3000 },
    { name: "Eisen", rho: 7800 },
    { name: "Eis (Komet)", rho: 1000 }
  ];
  var BEISPIELE = [
    { name: "Tscheljabinsk", L: 19, art: 0, v: 19, w: 18 },
    { name: "Tunguska", L: 50, art: 0, v: 20, w: 45 },
    { name: "Meteor Crater", L: 40, art: 1, v: 13, w: 45 },
    { name: "Ries", L: 1500, art: 0, v: 20, w: 45 },
    { name: "Chicxulub", L: 14000, art: 0, v: 20, w: 60 }
  ];
  var VERGLEICH = [
    [105, "ein Fußballfeld ist 105 m lang"],
    [1000, "die Altstadt von Nördlingen misst etwa 1 km"],

    [24000, "das Nördlinger Ries misst 24 km"],
    [63000, "der Bodensee ist 63 km lang"],
    [150000, "von Nürnberg nach München sind es 150 km Luftlinie"],
    [500000, "von Berlin nach München sind es 500 km Luftlinie"]
  ];

  function rechne(L, rho, v0, winkel) {
    var s = Math.sin(winkel * Math.PI / 180);
    var m = rho * Math.PI / 6 * L * L * L;
    var E = 0.5 * m * v0 * v0;
    var r = { L: L, rho: rho, v0: v0, s: s, tan: Math.tan(winkel * Math.PI / 180), m: m, E: E, mt: E / MT };
    r.T = 109 * Math.pow(r.mt, 0.78);
    r.rf = 0.002 * Math.pow(E, 1 / 3);
    var Y = Math.pow(10, 2.107 + 0.0624 * Math.sqrt(rho));
    var If = 4.07 * CD * H * Y / (rho * L * v0 * v0 * s);
    var vi = v0;
    r.zs = 0; r.l = 1;
    if (If >= 1) {
      vi = v0 * Math.exp(-3 * CD * H / (4 * rho * L * s));
    } else {
      var zs = -H * (Math.log(Y / (v0 * v0)) + 1.308 - 0.314 * If - 1.303 * Math.sqrt(1 - If));
      zs = Math.max(zs, 0);
      var rz = Math.exp(-zs / H);
      var vs = v0 * Math.exp(-3 * rz * CD * H / (4 * rho * L * s));
      var l = L * s * Math.sqrt(rho / (CD * rz));
      var zb = zs - 2 * H * Math.log(1 + l / (2 * H) * Math.sqrt(FP * FP - 1));
      r.zs = zs; r.l = l;
      if (zb > 0) { r.luft = true; r.zb = zb; r.v = vs; return r; }
      var n = 200, integral = 0;
      for (var k = 0; k < n; k++) {
        var z = zs * (k + 0.5) / n, q = Math.exp((zs - z) / (2 * H)) - 1;
        integral += Math.exp((zs - z) / H) * L * L * (1 + Math.pow(2 * H / l, 2) * q * q) * zs / n;
      }
      vi = vs * Math.exp(-0.75 * CD * rz * integral / (rho * L * L * L * s));
    }
    r.luft = false; r.zb = 0; r.v = vi;
    r.dtc = 1.161 * Math.pow(rho / RHO_ZIEL, 1 / 3) * Math.pow(L, 0.78) * Math.pow(vi, 0.44) *
      Math.pow(G, -0.22) * Math.pow(s, 1 / 3);
    if (1.25 * r.dtc < DC) {
      r.komplex = false; r.D = 1.25 * r.dtc; r.d = r.D / 5;
    } else {
      r.komplex = true; r.D = 1.17 * Math.pow(r.dtc, 1.13) / Math.pow(DC, 0.13);
      r.d = 1000 * 0.4 * Math.pow(r.D / 1000, 0.3);
    }
    r.tKrater = 2 * 0.8 * Math.sqrt(r.dtc / G);
    return r;
  }

  /* Breite des Brockens nach dem Zerbrechen (Pfannkuchen, Collins Gl. 15) */
  function breite(r, z) {
    if (z >= r.zs || r.zs === 0) return r.L;
    var q = Math.exp((r.zs - z) / (2 * H)) - 1;
    return Math.min(FP * r.L, r.L * Math.sqrt(1 + Math.pow(2 * H / r.l, 2) * q * q));
  }

  function sig(x) {
    if (x <= 0) return 0;
    var p = Math.pow(10, Math.floor(Math.log(x) / Math.LN10) - 1);
    return Math.round(x / p) * p;
  }
  function gross(x) {
    var st = [[1e12, "Billionen"], [1e9, "Mrd."], [1e6, "Mio."]];
    for (var i = 0; i < st.length; i++) {
      if (x >= st[i][0]) { var y = x / st[i][0]; return zahl(y, y < 10 ? 1 : 0) + " " + st[i][1]; }
    }
    if (x >= 100) return tausender(sig(x));
    if (x >= 10) return zahl(x, 0);
    return zahl(x, 1);
  }
  function laenge(m) {
    if (m < 1000) return tausender(sig(m)) + " m";
    var km = m / 1000;
    return (km < 10 ? zahl(km, 1) : tausender(sig(km))) + " km";
  }
  function energieText(mt) {
    if (mt < 1e-3) return tausender(sig(mt * 1e6)) + " t TNT";
    if (mt < 1) return tausender(sig(mt * 1000)) + " kt TNT";
    return gross(mt) + " Mt TNT";
  }
  function wiederkehr(T) {
    if (T < 1 / 24) return "mehrmals im Monat";
    if (T < 1 / 8) return "etwa jeden Monat";
    if (T < 1) return "etwa alle " + Math.round(T * 12) + " Monate";
    return "etwa alle " + gross(sig(T)) + " Jahre";
  }
  function vergleich(D) {
    var best = VERGLEICH[0], abst = 1e9;
    VERGLEICH.forEach(function (e) {
      var a = Math.abs(Math.log(D / e[0]));
      if (a < abst) { abst = a; best = e; }
    });
    return best[1];
  }
  function schritt(x) {             // runder Schritt für Höhenlinien und Maßstab
    var p = Math.pow(10, Math.floor(Math.log(x) / Math.LN10)), f = x / p;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
  }

  var T_ANFLUG = 3.2, T_BLITZ = 0.35, T_KRATER = 4.2;

  function einschlag(fig) {
    var z = { L: 19, art: 0, v: 19, w: 18, bsp: 0, phase: "ende", tau: 0, spielt: false };
    var r = rechne(z.L, ARTEN[0].rho, z.v * 1000, z.w);
    var teil = geruest(fig);
    /* Aufgabe: geprüft wird nach jedem abgespielten Einschlag (geschossen) */
    var aufgabe = I.ziel(fig, "Schlag einen Krater, der etwa 10 km breit ist.");
    var geschossen = false;
    function pruefeAufgabe() {
      geschossen = false;
      if (r.luft) aufgabe.hinweis("Kein Krater: Der Brocken ist schon in der Luft zerplatzt. Nimm einen größeren.");
      else if (r.D < 9000) aufgabe.hinweis("Der Krater ist erst " + laenge(r.D) + " breit. Mach den Brocken größer oder schneller.");
      else if (r.D > 11000) aufgabe.hinweis("Zu viel: Der Krater ist " + laenge(r.D) + " breit. Nimm einen kleineren Brocken.");
      else aufgabe.geschafft("Krater " + laenge(r.D) + ". Dafür reicht ein Brocken von nur " + laenge(r.L) +
        ": Der Krater ist rund " + Math.round(r.D / r.L) + "-mal so breit wie das, was ihn geschlagen hat.");
    }

    var bspKnoepfe = auswahl(teil.bedienung, "Beispiel:", "Bekannten Einschlag wählen",
      BEISPIELE.map(function (b) { return b.name; }), function (i) { setzeBeispiel(i); });
    var artKnoepfe = auswahl(teil.bedienung, "Art:", "Material des Brockens wählen",
      ARTEN.map(function (a) { return a.name; }), function (i) { z.art = i; z.bsp = -1; neu(); });

    var rL = regler(teil.regler, { name: "Durchmesser", min: 0, max: 4.3, schritt: 0.01,
      wert: Math.log(z.L) / Math.LN10, anzeige: function (w) { return laenge(Math.pow(10, w)); } },
      function (w) { z.L = Math.pow(10, w); z.bsp = -1; neu(); });
    var rV = regler(teil.regler, { name: "Geschwindigkeit", min: 11, max: 72, schritt: 1, wert: z.v,
      anzeige: function (w) { return w + " km/s"; } }, function (w) { z.v = w; z.bsp = -1; neu(); });
    var rW = regler(teil.regler, { name: "Winkel zum Boden", min: 15, max: 90, schritt: 1, wert: z.w,
      anzeige: function (w) { return w + "°"; } }, function (w) { z.w = w; z.bsp = -1; neu(); });

    var bild = leinwand(teil.buehne, "es-buehne",
      "Seitenansicht: Ein Brocken fällt schräg durch die Atmosphäre und zerplatzt in der Luft oder schlägt einen Krater.",
      function (b) { return b < 560 ? Math.round(b * 1.0) : begrenze(b * 0.56, 340, 520); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Einschlag", "haupt", function () {
      if (z.spielt) { z.spielt = false; z.phase = "ende"; anzeigen(); malen(); return; }
      geschossen = true;
      if (wenigBewegung) { z.phase = "ende"; anzeigen(); malen(); return; }
      z.tau = 0; z.phase = "anflug"; z.spielt = true; letzte = null;
      anzeigen(); requestAnimationFrame(takt);
    });

    var werte = werteLeiste(teil.bedienung, [["m", "Masse"], ["e", "Energie"], ["h", "Hiroshima-Bomben"],
      ["erg", "Ergebnis"], ["oft", "So etwas kommt"]]);

    // Auswurf-Teilchen (wiederholbar)
    var zf = zufall(7), TEILCHEN = [];
    for (var i = 0; i < 320; i++) {
      var f = zf();
      TEILCHEN.push({ seite: i % 2 ? 1 : -1, f: f, q: 1 - 0.55 * f + 0.12 * zf(), y: zf() });
    }

    function setzeBeispiel(i) {
      var b = BEISPIELE[i];
      z.bsp = i; z.L = b.L; z.art = b.art; z.v = b.v; z.w = b.w;
      rL.setze(Math.log(b.L) / Math.LN10); rV.setze(b.v); rW.setze(b.w);
      neu();
    }

    function neu() {
      r = rechne(z.L, ARTEN[z.art].rho, z.v * 1000, z.w);
      z.spielt = false; z.phase = "ende";
      markiere(bspKnoepfe, z.bsp); markiere(artKnoepfe, z.art);
      anzeigen(); malen();
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.tau += dt;
      var dauerC = T_KRATER;
      if (z.phase === "anflug" && z.tau >= T_ANFLUG) { z.phase = "blitz"; z.tau = 0; }
      else if (z.phase === "blitz" && z.tau >= T_BLITZ) { z.phase = "folge"; z.tau = 0; }
      else if (z.phase === "folge" && z.tau >= dauerC) { z.phase = "ende"; z.spielt = false; }
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    /* ---- Geometrie ---- */
    function zEnde() { return r.luft ? r.zb : 0; }
    function sichtEnde(b, h) {
      if (r.luft) return Math.max(r.zb / (0.55 * 0.74) * (b / h), 6 * r.rf, 30 * r.L);
      return Math.max(3.4 * r.D, 3 * r.rf, 30 * r.L);
    }
    function sichtFuer(zH, b, h) {      // Ausschnitt, in dem der Brocken in Höhe zH sichtbar ist
      var dx = (zH - zEnde()) / r.tan;
      return Math.max(dx / 0.42, zH / 0.66 * (b / h));
    }
    // Restweg bis zum Endpunkt im Anflug: nimmt exponentiell ab (gleichmäßiger Zoom)
    function restweg(u, b, h) {
      var s0 = (Z_START - zEnde()) / r.s;
      var sMin = Math.max(sichtEnde(b, h) * 0.01, r.L);
      return s0 * Math.pow(sMin / s0, u);
    }
    function zustand(b, h) {
      var we = sichtEnde(b, h), o = { W: we, zH: null, u: 1 };
      if (z.phase === "anflug") {
        var s = restweg(z.tau / T_ANFLUG, b, h);
        o.zH = zEnde() + s * r.s;
        o.t = ((Z_START - zEnde()) / r.s - s) / r.v0;
        o.W = Math.max(we, sichtFuer(o.zH, b, h));
      } else if (z.phase === "folge") {
        o.u = z.tau / T_KRATER;
      }
      return o;
    }

    /* Kraterprofil: Höhe (m) im Abstand x (m) von der Mitte */
    function profil(x, phase, u) {
      if (r.luft) return 0;
      var ax = Math.abs(x);
      var Rt = r.dtc / 2, dt = r.dtc / 2.83, Rf = r.D / 2, df = r.d;
      function trans(g) {
        var R = Rt * g, d = dt * g;
        if (ax <= R) return -d * (1 - (ax / R) * (ax / R)) + 0.05 * d * Math.pow(ax / R, 4);
        return 0.05 * d * Math.pow(R / ax, 3);
      }
      function fertig() {
        var hr = r.komplex ? 0.15 * df : 0.035 * r.D;
        if (ax > Rf) return hr * Math.pow(Rf / ax, 3);
        var q = ax / Rf;
        if (!r.komplex) return -df * (1 - q * q) + hr * Math.pow(q, 4);
        if (q > 0.6) {
          var w = (q - 0.6) / 0.4;
          return -df + (df + hr) * w - 0.08 * df * Math.sin(w * Math.PI * 6);
        }
        if (q < 0.12) return -df + 0.9 * df * (1 - q / 0.12);
        return -df;
      }
      if (phase === "ende") return fertig();
      if (phase !== "folge") return 0;
      if (u < 0.45) return trans(Math.sqrt(u / 0.45));
      var c = begrenze((u - 0.45) / 0.4, 0, 1);
      c = c * c * (3 - 2 * c);
      return (1 - c) * trans(1) + c * fertig();
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var o = zustand(b, h), W = o.W, k = b / W;
      var xc = b * 0.5, yg = h * 0.74;
      var X = function (x) { return xc + x * k; }, Y = function (zz) { return yg - zz * k; };
      var hText = rgba(farbe("hr-text")), hSchwach = rgba(farbe("hr-text-schwach"));
      var glut = farbe("stern-glut"), blitz = farbe("stern-sn-1"), rot = farbe("stern-sn-2");

      // Himmel und Atmosphäre (Dichte nimmt mit e^(−z/8 km) ab)
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var luft = farbe("hr-spur-glanz"), verlauf = c.createLinearGradient(0, yg, 0, 0);
      for (var i = 0; i <= 16; i++) {
        verlauf.addColorStop(i / 16, rgba(luft, 0.42 * Math.exp(-(yg * i / 16) / k / H)));
      }
      c.fillStyle = verlauf;
      c.fillRect(0, 0, b, yg);
      // Höhenlinien
      var hoeheOben = yg / k, st = schritt(hoeheOben / 3.5);
      c.font = "11px Inter, sans-serif"; c.textAlign = "left";
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      c.setLineDash([3, 5]);
      for (var zz = st; zz < hoeheOben * 0.96; zz += st) {
        c.beginPath(); c.moveTo(0, Y(zz)); c.lineTo(b, Y(zz)); c.stroke();
        c.fillStyle = hSchwach;
        c.fillText(laenge(zz) + " Höhe", 8, Y(zz) - 4);
      }
      c.setLineDash([]);

      var u = o.u, phase = z.phase;

      // Bahn (gestrichelt)
      var ze = zEnde(), xEnt = -(Z_START - ze) / r.tan;
      c.strokeStyle = rgba(glut, 0.25); c.setLineDash([4, 6]);
      c.beginPath(); c.moveTo(X(xEnt), Y(Z_START)); c.lineTo(X(0), Y(ze)); c.stroke();
      c.setLineDash([]);

      // Boden mit Kraterprofil
      var boden = farbe("stern-scheibe"), fels = farbe("stern-fe");
      c.beginPath(); c.moveTo(0, h);
      for (var px = 0; px <= b; px += 2) c.lineTo(px, Y(profil((px - xc) / k, phase, u)));
      c.lineTo(b, h); c.closePath();
      c.fillStyle = rgba(boden, 0.55); c.fill();
      c.strokeStyle = rgba(fels, 0.9); c.lineWidth = 1.5;
      c.beginPath();
      for (px = 0; px <= b; px += 2) {
        var yy = Y(profil((px - xc) / k, phase, u));
        if (px === 0) c.moveTo(px, yy); else c.lineTo(px, yy);
      }
      c.stroke();

      // Anflug: Brocken mit Leuchtspur
      if (phase === "anflug") {
        var zH = o.zH, xb = -(zH - ze) / r.tan, bx = X(xb), by = Y(zH);
        var dichte = Math.exp(-zH / H);
        var spur = Math.min(Z_START - zH, 40e3 + 3 * r.L) / r.s;
        var ex = bx - spur * Math.cos(Math.asin(r.s)) * k, ey = by - spur * r.s * k;
        var breitePx = Math.max(1.5, breite(r, zH) * k);
        var g = c.createLinearGradient(ex, ey, bx, by);
        g.addColorStop(0, rgba(glut, 0)); g.addColorStop(1, rgba(glut, 0.25 + 0.6 * Math.min(1, dichte * 20)));
        c.strokeStyle = g; c.lineWidth = Math.max(2, breitePx * 0.8); c.lineCap = "round";
        c.beginPath(); c.moveTo(ex, ey); c.lineTo(bx, by); c.stroke(); c.lineCap = "butt";
        var hr = breitePx / 2 + 6 + 30 * Math.min(1, dichte * 10);
        var rg = c.createRadialGradient(bx, by, 0, bx, by, hr);
        rg.addColorStop(0, rgba(blitz, 0.95)); rg.addColorStop(0.4, rgba(glut, 0.5)); rg.addColorStop(1, rgba(glut, 0));
        c.fillStyle = rg; c.beginPath(); c.arc(bx, by, hr, 0, 2 * Math.PI); c.fill();
        c.fillStyle = rgba(fels);
        c.beginPath(); c.arc(bx, by, Math.max(1.5, r.L * k / 2), 0, 2 * Math.PI); c.fill();
      }

      // Blitz
      if (phase === "blitz") {
        c.fillStyle = rgba(blitz, 0.85 * (1 - z.tau / T_BLITZ));
        c.fillRect(0, 0, b, h);
      }

      // Folgen: Feuerball, Auswurf, Druckwelle
      if (phase === "folge" || phase === "ende") {
        var uu = phase === "ende" ? 1 : u;
        var fx = X(0), fy = Y(ze);
        if (phase === "folge") {
          var rf = r.rf * Math.pow(Math.min(1, uu / 0.25), 0.4) * k;
          var hebe = r.rf * 0.8 * uu * k;
          var alpha = 1 - uu;
          var fg = c.createRadialGradient(fx, fy - hebe, 0, fx, fy - hebe, Math.max(4, rf));
          fg.addColorStop(0, rgba(blitz, 0.95 * alpha)); fg.addColorStop(0.5, rgba(glut, 0.7 * alpha));
          fg.addColorStop(1, rgba(rot, 0));
          c.fillStyle = fg; c.beginPath(); c.arc(fx, fy - hebe, Math.max(4, rf), 0, 2 * Math.PI); c.fill();
        }
        if (r.luft) {
          // Druckwelle als Kugel, die den Boden erreicht
          var rs = (phase === "ende" ? 1.15 : uu * 1.15) * Math.max(r.zb * 1.6, 2 * r.rf);
          c.strokeStyle = rgba(farbe("hr-text"), phase === "ende" ? 0.35 : 0.7 * (1 - uu) + 0.2);
          c.lineWidth = 1.5;
          c.save(); c.beginPath(); c.rect(0, 0, b, yg); c.clip();
          c.beginPath(); c.arc(fx, fy, rs * k, 0, 2 * Math.PI); c.stroke(); c.restore();
          if (rs > r.zb) {
            var weit = Math.sqrt(rs * rs - r.zb * r.zb);
            c.fillStyle = rgba(rot, 0.55);
            c.fillRect(X(-weit), yg - 2, 2 * weit * k, 4);
          }
          var lx = fx + rs * k * 0.77, ly = fy - rs * k * 0.64;
          if (lx < b - 70 && ly > 30) {
            c.font = "11px Inter, sans-serif"; c.textAlign = "left";
            c.fillStyle = rgba(farbe("hr-text-schwach"));
            c.fillText("Druckwelle", lx + 6, ly);
          }
          c.fillStyle = rgba(glut);
          c.beginPath(); c.arc(fx, fy, 3.5, 0, 2 * Math.PI); c.fill();
        } else {
          var Rt = r.dtc / 2;
          TEILCHEN.forEach(function (p) {
            var w = (uu - 0.03 - 0.3 * p.f) / 0.5;
            if (w <= 0) return;
            var rng = p.q * p.q * 3.2 * Rt;
            var x0 = (0.25 + 0.75 * p.f) * Rt, dx = Math.min(w, 1) * rng;
            var hz = dx - dx * dx / rng;
            var x = p.seite * (x0 + dx);
            var y = w >= 1 ? profil(x, "ende", 1) + 0.002 * Rt : hz * 0.9 + (p.y - 0.5) * 0.05 * Rt;
            c.fillStyle = w >= 1 ? rgba(boden, 0.9) : rgba(fels, 0.9);
            c.fillRect(X(x) - 1.2, Y(y) - 1.2, 2.6, 2.6);
          });
        }
      }

      // Beschriftungen im Endzustand
      c.font = "12px Inter, sans-serif";
      if (phase === "ende") {
        c.fillStyle = hText; c.textAlign = "center";
        if (r.luft) {
          c.strokeStyle = rgba(farbe("hr-titel"), 0.8); c.setLineDash([3, 3]);
          c.beginPath(); c.moveTo(X(0), Y(r.zb)); c.lineTo(X(0), yg); c.stroke(); c.setLineDash([]);
          c.fillStyle = rgba(farbe("hr-titel"));
          c.fillText("Explosion in " + laenge(r.zb) + " Höhe", X(0), Y(r.zb) - 12);
        } else {
          var R = r.D / 2, yk = Y(Math.max(r.D * 0.035, 0)) - 18;
          c.strokeStyle = rgba(farbe("hr-titel"), 0.9); c.lineWidth = 1;
          c.beginPath(); c.moveTo(X(-R), yk + 5); c.lineTo(X(-R), yk); c.lineTo(X(R), yk); c.lineTo(X(R), yk + 5); c.stroke();
          c.fillStyle = rgba(farbe("hr-titel"));
          c.fillText((r.v < 3000 ? "Grube " : "Krater ") + laenge(r.D), X(0), yk - 6);
          c.fillStyle = hSchwach;
          c.fillText((r.komplex ? "komplex, " : "Schüssel, ") + laenge(r.d) + " tief", X(0), Math.min(h - 8, yg + Math.max(r.d * k, 0) + 18));
        }
      }

      // Kopfzeile und Maßstab
      c.font = "12px Inter, sans-serif"; c.textAlign = "right"; c.fillStyle = hSchwach;
      c.fillText("Ausschnitt " + laenge(W) + " breit", b - 10, 18);
      c.textAlign = "left"; c.fillStyle = hText;
      if (phase === "anflug") {
        c.fillText("t = " + zahl(o.t, 1) + " s nach Eintritt", 10, 18);
        if (o.t > 0 && z.tau > T_ANFLUG * 0.55) { c.fillStyle = hSchwach; c.fillText("Zeitlupe", 10, 34); }
      }
      var ms = schritt(W / 5), mp = ms * k;
      c.strokeStyle = hText; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(12, h - 14); c.lineTo(12 + mp, h - 14); c.stroke();
      c.beginPath(); c.moveTo(12, h - 18); c.lineTo(12, h - 10); c.moveTo(12 + mp, h - 18); c.lineTo(12 + mp, h - 10); c.stroke();
      c.fillStyle = hText; c.fillText(laenge(ms), 18 + mp, h - 10);
    }

    function anzeigen() {
      if (geschossen && !z.spielt && z.phase === "ende") pruefeAufgabe();
      los.textContent = z.spielt ? "■ Überspringen" : "▶ Einschlag";
      werte.m.textContent = (r.m >= 1000 ? gross(r.m / 1000) + " t" : tausender(r.m) + " kg");
      werte.e.textContent = energieText(r.mt);
      var hs = r.E / HIROSHIMA;
      werte.h.textContent = hs < 1 ? "weniger als 1" : gross(hs);
      var langsam = !r.luft && r.v < 3000;                                // stark gebremst: kein Verdampfen, sondern Meteorit
      werte.erg.textContent = r.luft ? "Explosion in " + laenge(r.zb) + " Höhe" : (langsam ? "Grube " : "Krater ") + laenge(r.D);
      werte.oft.textContent = wiederkehr(r.T);
      var v = r.v < 300 ? "höchstens 300 m/s" : r.v < 3000 ? tausender(sig(r.v)) + " m/s" : zahl(r.v / 1000, 1) + " km/s", satz;
      if (z.phase === "anflug") {
        var o = zustand(bild.b, bild.h);
        if (o.zH > r.zs || r.zs === 0) satz = "Eintritt mit " + zahl(r.v0 / 1000, 0) + " km/s: Die Luft vor dem Brocken wird zusammengepresst und glüht.";
        else satz = r.luft ? "In " + laenge(r.zs) + " Höhe übersteigt der Staudruck die Festigkeit: Der Brocken zerbricht und plattet sich ab."
          : "Der Brocken zerbricht in " + laenge(r.zs) + " Höhe, aber die Trümmer fliegen dicht beisammen weiter.";
      } else if (z.phase === "blitz") {
        satz = r.luft ? "Explosion: Die Bruchstücke bremsen in einem Augenblick ab und geben ihre Energie an die Luft ab."
          : langsam ? "Aufprall mit " + v + ": Die Luft hat den Brocken stark gebremst, er verdampft nicht."
          : "Aufprall mit " + v + ": Der Brocken verdampft, eine Stoßwelle läuft ins Gestein.";
      } else if (z.phase === "folge") {
        var u = z.tau / T_KRATER;
        if (r.luft) satz = "Die Druckwelle breitet sich aus und erreicht den Boden nach etwa " + tausender(sig(r.zb / 340)) + " s.";
        else if (langsam) satz = "Der Brocken schlägt eine Grube in den Boden, Erde und Steine spritzen zur Seite.";
        else if (u < 0.45) satz = "Aushub: Hinter der Stoßwelle strömt das Gestein nach außen, ein Vorhang aus Trümmern fliegt davon.";
        else satz = r.komplex ? "Kollaps: Die steilen Wände rutschen nach, die Mitte federt hoch. Der Krater wird breit und flach."
          : "Trümmer fallen zurück und füllen das Loch teilweise. Es bleibt eine Schüssel.";
      } else if (r.luft) {
        if (ARTEN[z.art].rho > 5000) satz = "Das Eisen zerbricht in " + laenge(r.zs) + " Höhe und zerplatzt in " + laenge(r.zb) + " Höhe. Die Bruchstücke prasseln als Schauer kleiner Krater und Meteoriten herab.";
        else if (r.mt < 0.01) satz = "Ein kleiner Brocken: Er zerplatzt in " + laenge(r.zb) + " Höhe als heller Feuerball. Einzelne Bruchstücke können als Meteoriten landen.";
        else satz = "Luftexplosion in " + laenge(r.zb) + " Höhe: kein Krater, aber eine Druckwelle, die nach etwa " +
          tausender(sig(r.zb / 340)) + " s den Boden erreicht und " + (r.mt > 3 && r.zb < 12e3 ? "Wälder umknickt wie 1908 an der Tunguska." : "Fenster zersplittern lässt wie 2013 in Tscheljabinsk.");
      } else if (langsam) {
        satz = "Aufprall mit " + v + ": Die Luft hat den Brocken stark gebremst. Er verdampft nicht, sondern bleibt als Meteorit in einer Grube von etwa " + laenge(r.D) + " Breite liegen.";
      } else {
        var faktor = Math.round(r.D / r.L);
        satz = "Aufprall mit " + v + ". Der Krater (" + laenge(r.D) + ") ist " + faktor + "-mal so breit wie der Brocken; zum Vergleich: " + vergleich(r.D) + ".";
        if (r.mt >= 1e7) satz += " Massenaussterben wie vor 66 Millionen Jahren: Ruß, Staub und Schwefel verdunkeln die Erde jahrelang.";
        else if (r.mt >= 1e5) satz += " Weltweite Folgen: Staub in der Luft kühlt die Erde, Ernten fallen aus.";
        else if (r.komplex) satz += " Seine Wände sind nachgerutscht, er ist flach mit Zentralberg.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    markiere(bspKnoepfe, 0); markiere(artKnoepfe, 0);
    anzeigen(); malen();
  }

  I.modell("einschlag", einschlag);
})(window.Interaktiv);
