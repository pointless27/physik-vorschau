/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/elektrodynamik/potential-spannung.html
   =========================================================================
   Modelle: spannungsberg.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: SPANNUNGSBERG
     Zwei geladene Kugeln (Radius 3 cm) auf einem Feld von 60 cm × 36 cm.
     Potential φ = Σ k Q/r, im Inneren einer Kugel konstant k Q/R.
     1 nC → 300 V an der Oberfläche. Probeladung +1 nC, 1 mg (ein
     Papierschnipsel), ohne Reibung und Schwerkraft: m a = −q ∇φ.
     Durchlaufene Spannung U = φ(Start) − φ(jetzt), Tempo v = √(2 q U/m).
     Probe: U = 300 V → 0,77 m/s. Zeit läuft halb so schnell.
     Oben: φ als Höhe (schräge Ansicht), unten Karte mit Höhenlinien.
     ======================================================================= */
  function spannungsberg(fig) {
    var K = 8.988e9, BX = 0.6, BY = 0.36, R = 0.03, QP = 1e-9, MP = 1e-6;
    var ORT = [[0.18, 0.18], [0.42, 0.18]];
    var z = { Q: [1, -1], x: 0.27, y: 0.12, sx: 0.27, sy: 0.12, vx: 0, vy: 0, spur: [], zieht: false, aus: "" };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Lass die Probeladung mindestens 1000 Volt Spannung durchlaufen.");
    var bild = I.leinwand(teil.buehne, null, "Das Potential zweier Ladungen als Landschaft mit Berg und Tal, darunter die Karte mit Höhenlinien",
      function (b) { return b < 560 ? 210 + (b - 20) * 0.6 : Math.min(b, 640) * 0.86; }, zeichne);
    bild.canvas.style.touchAction = "pan-y";
    var beob = function (v) { return (v > 0 ? "+" : "") + zahl(v, 1) + " nC"; };
    regler(teil.regler, { name: "Linke Ladung", min: -3, max: 3, schritt: 0.5, wert: 1, anzeige: beob }, function (v) { z.Q[0] = v; zurueck(); });
    regler(teil.regler, { name: "Rechte Ladung", min: -3, max: 3, schritt: 0.5, wert: -1, anzeige: beob }, function (v) { z.Q[1] = v; zurueck(); });
    var los = knopf(teil.knoepfe, "▶ Loslassen", "haupt", function () {
      if (lauf.laeuft) { lauf.stopp(); return; }
      if (z.aus) zurueck();
      if (I.wenigBewegung) { for (var i = 0; i < 4000 && !z.aus; i++) schritt(0.001); if (!z.aus) z.aus = "zeit"; fertig(); zeichne(); return; }
      lauf.start();
    });
    knopf(teil.knoepfe, "Zurück zum Start", null, function () { zurueck(); });
    var werte = werteLeiste(teil.bedienung, [["phi", "Potential hier"], ["U", "Durchlaufene Spannung"], ["v", "Tempo"]]);
    var lauf = I.schleife(fig, function (dt) {
      for (var i = 0; i < 60 && !z.aus; i++) schritt(dt / 120);
      if (z.aus) fertig();
      zeichne();
      return !z.aus;
    }, function (an) { los.textContent = an ? "❚❚ Anhalten" : "▶ Loslassen"; });

    function phi(x, y) {
      var p = 0;
      for (var i = 0; i < 2; i++) p += K * z.Q[i] * 1e-9 / Math.max(R, Math.hypot(x - ORT[i][0], y - ORT[i][1]));
      return p;
    }
    function zurueck() {
      lauf.stopp(); z.x = z.sx; z.y = z.sy; z.vx = z.vy = 0; z.spur = []; z.aus = ""; zeichne();
    }
    function schritt(dt) {
      function a(x, y) {
        var ax = 0, ay = 0;
        for (var i = 0; i < 2; i++) {
          var dx = x - ORT[i][0], dy = y - ORT[i][1], r = Math.max(R * 0.9, Math.hypot(dx, dy)), f = K * z.Q[i] * 1e-9 * QP / MP / (r * r * r);
          ax += f * dx; ay += f * dy;
        }
        return [ax, ay];
      }
      var b = a(z.x, z.y);
      z.vx += b[0] * dt / 2; z.vy += b[1] * dt / 2;
      z.x += z.vx * dt; z.y += z.vy * dt;
      b = a(z.x, z.y);
      z.vx += b[0] * dt / 2; z.vy += b[1] * dt / 2;
      var l = z.spur[z.spur.length - 1];
      if (!l || Math.hypot(l[0] - z.x, l[1] - z.y) > 0.004) z.spur.push([z.x, z.y]);
      if (z.x < 0 || z.x > BX || z.y < 0 || z.y > BY) z.aus = "rand";
      for (var i = 0; i < 2; i++) if (Math.hypot(z.x - ORT[i][0], z.y - ORT[i][1]) < R) z.aus = "treffer";
    }
    function minus(v) { v = Math.round(v); return (v < 0 ? "−" : "") + I.tausender(Math.abs(v)); }
    function U() { return phi(z.sx, z.sy) - phi(z.x, z.y); }
    function fertig() {
      var u = U();
      if (u >= 1000) aufgabe.geschafft("Das waren " + I.tausender(Math.round(u)) + " Volt. Spannung ist der Höhenunterschied zwischen Start und Ziel in dieser Landschaft. Auf den Weg dazwischen kommt es nicht an.");
      else aufgabe.hinweis("Das waren " + zahl(u, 0) + " Volt. " + (z.aus === "rand" ? "Die Ladung ist aus dem Bild gerollt. " : "") + "Starte höher oder mach das Tal tiefer.");
    }

    /* Karte: Platz und Umrechnung; ziehen und Tasten */
    function karte() {
      var B = bild.b, m = Math.min((B - 20) / BX, (bild.h * (B < 560 ? 1 : 0.5) - (B < 560 ? 214 : 0)) / BY);
      if (B < 560) m = (B - 20) / BX;
      return { m: m, x: (B - BX * m) / 2, y: bild.h - BY * m - 4 };
    }
    function hin(e) {
      var r = bild.canvas.getBoundingClientRect(), k = karte();
      return [(e.clientX - r.left - k.x) / k.m, (e.clientY - r.top - k.y) / k.m];
    }
    function setze(x, y) {
      x = begrenze(x, 0.01, BX - 0.01); y = begrenze(y, 0.01, BY - 0.01);
      for (var i = 0; i < 2; i++) {
        var dx = x - ORT[i][0], dy = y - ORT[i][1], r = Math.hypot(dx, dy);
        if (r < R + 0.004) { if (!r) { dx = 1; r = 1; } x = ORT[i][0] + dx / r * (R + 0.004); y = ORT[i][1] + dy / r * (R + 0.004); }
      }
      z.sx = x; z.sy = y; zurueck();
    }
    bild.canvas.addEventListener("pointerdown", function (e) {
      var p = hin(e);
      if (p[1] < 0 || p[0] < 0 || p[0] > BX) return;
      z.zieht = true; bild.canvas.setPointerCapture(e.pointerId); setze(p[0], p[1]); e.preventDefault();
    });
    bild.canvas.addEventListener("pointermove", function (e) { if (z.zieht) { var p = hin(e); setze(p[0], p[1]); } });
    ["pointerup", "pointercancel"].forEach(function (t) { bild.canvas.addEventListener(t, function () { z.zieht = false; }); });
    bild.canvas.addEventListener("touchstart", function (e) {
      var p = hin(e.touches[0]);
      if (p[1] >= 0 && Math.hypot(p[0] - z.x, p[1] - z.y) < 0.06) e.preventDefault();   // nur der Griff hält die Seite fest
    }, { passive: false });
    bild.canvas.tabIndex = 0;
    bild.canvas.setAttribute("aria-label", "Landschaft und Karte. Mit den Pfeiltasten verschiebst du den Startpunkt der Probeladung.");
    bild.canvas.addEventListener("keydown", function (e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) { e.preventDefault(); setze(z.sx + d[0] * 0.01, z.sy + d[1] * 0.01); }
    });

    function zeichne() {
      if (!bild || !bild.b || !los) return;
      var c = bild.ctx, B = bild.b, H = bild.h, k = karte(), i, j;
      var blau = I.farbe("akzent"), rot = I.farbe("akzent-2"), text = I.farbe("text"), grund = I.farbe("flaeche");
      c.clearRect(0, 0, B, H);
      c.font = "13px Inter, sans-serif"; c.lineJoin = "round";
      function ton(p) { var u = Math.min(Math.abs(p) / 500, 1); return I.mische(grund, p > 0 ? rot : blau, 0.08 + 0.62 * Math.sqrt(u)); }

      /* Landschaft: Gitter von hinten nach vorn */
      var oben = k.y - 14, NX = 60, NY = 30, sx = Math.min(B - 30, 620), mitte = oben * 0.53, tief = oben * 0.36, skala = oben * 0.42 / 900;
      function P(x, y, p) {
        var u = x / BX - 0.5, v = y / BY;
        return [B / 2 + u * sx * (0.78 + 0.22 * v), mitte + (v - 0.5) * tief - p * skala];
      }
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        var x1 = i / NX * BX, x2 = (i + 1) / NX * BX, y1 = j / NY * BY, y2 = (j + 1) / NY * BY;
        var p1 = phi(x1, y1), p2 = phi(x2, y1), p3 = phi(x2, y2), p4 = phi(x1, y2);
        var a = P(x1, y1, p1), b = P(x2, y1, p2), d = P(x2, y2, p3), e = P(x1, y2, p4);
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath();
        c.fillStyle = I.rgba(ton((p1 + p2 + p3 + p4) / 4), 1); c.fill();
        c.strokeStyle = c.fillStyle; c.lineWidth = 0.6; c.stroke();
        c.strokeStyle = I.rgba(text, 0.22); c.lineWidth = 0.7;
        if (j % 2 === 0) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
        if (i % 2 === 0) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); }
      }
      c.strokeStyle = I.rgba(text, 0.95); c.lineWidth = 2;
      c.beginPath(); z.spur.forEach(function (p, n) { var q = P(p[0], p[1], phi(p[0], p[1])); c[n ? "lineTo" : "moveTo"](q[0], q[1] - 3); }); c.stroke();
      var ku = P(z.x, z.y, phi(z.x, z.y));
      kugel(ku[0], ku[1] - 7, 7);

      /* Karte */
      c.save(); c.beginPath(); c.rect(k.x, k.y, BX * k.m, BY * k.m); c.clip();
      var n = 5;
      for (j = 0; j < BY * k.m; j += n) for (i = 0; i < BX * k.m; i += n) {
        c.fillStyle = I.rgba(ton(phi((i + n / 2) / k.m, (j + n / 2) / k.m)), 1); c.fillRect(k.x + i, k.y + j, n + 0.5, n + 0.5);
      }
      c.strokeStyle = I.rgba(text, 0.45); c.lineWidth = 1;
      [-600, -400, -300, -200, -150, -100, -50, 0, 50, 100, 150, 200, 300, 400, 600].forEach(hoehenlinie);
      c.strokeStyle = I.rgba(text, 0.95); c.lineWidth = 2; c.beginPath();
      z.spur.forEach(function (p, m) { c[m ? "lineTo" : "moveTo"](k.x + p[0] * k.m, k.y + p[1] * k.m); }); c.stroke();
      c.restore();
      c.strokeStyle = I.rgba(text, 0.4); c.lineWidth = 1; c.strokeRect(k.x, k.y, BX * k.m, BY * k.m);
      c.textAlign = "center"; c.textBaseline = "middle"; c.font = "600 16px Inter, sans-serif";
      ORT.forEach(function (o, q) {
        c.fillStyle = z.Q[q] ? I.rgba(z.Q[q] > 0 ? rot : blau, 1) : I.rgba(text, 0.3);
        c.beginPath(); c.arc(k.x + o[0] * k.m, k.y + o[1] * k.m, R * k.m, 0, 7); c.fill();
        c.fillStyle = "#fff"; c.fillText(z.Q[q] > 0 ? "+" : z.Q[q] < 0 ? "−" : "", k.x + o[0] * k.m, k.y + o[1] * k.m + 1);
      });
      kugel(k.x + z.x * k.m, k.y + z.y * k.m, 9);
      c.font = "13px Inter, sans-serif"; c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillStyle = I.rgba(text, 0.85);
      c.fillText("Karte von oben, zieh den Kreis", k.x + 6, k.y - 6 );

      function kugel(x, y, r) {
        c.fillStyle = I.rgba(grund, 1); c.strokeStyle = I.rgba(text, 1); c.lineWidth = 2.5;
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
      }
      function hoehenlinie(w) {
        /* Marching Squares */
        var g = 8, nx = Math.ceil(BX * k.m / g), ny = Math.ceil(BY * k.m / g), W = [], q, r;
        for (r = 0; r <= ny; r++) { W[r] = []; for (q = 0; q <= nx; q++) W[r][q] = phi(q * g / k.m, r * g / k.m) - w; }
        c.beginPath();
        for (r = 0; r < ny; r++) for (q = 0; q < nx; q++) {
          var A = W[r][q], Bb = W[r][q + 1], C = W[r + 1][q + 1], Dd = W[r + 1][q], pk = [];
          if (A * Bb < 0) pk.push([q + A / (A - Bb), r]);
          if (Bb * C < 0) pk.push([q + 1, r + Bb / (Bb - C)]);
          if (C * Dd < 0) pk.push([q + Dd / (Dd - C), r + 1]);
          if (Dd * A < 0) pk.push([q, r + A / (A - Dd)]);
          if (pk.length >= 2) { c.moveTo(k.x + pk[0][0] * g, k.y + pk[0][1] * g); c.lineTo(k.x + pk[1][0] * g, k.y + pk[1][1] * g); }
        }
        c.stroke();
      }

      werte.phi.textContent = minus(phi(z.x, z.y)) + " V";
      werte.U.textContent = minus(U()) + " V";
      werte.v.textContent = zahl(Math.hypot(z.vx, z.vy), 2) + " m/s";
      var satz = z.aus === "treffer" ? "Aufgefangen. Die Höhe, die sie verloren hat, steckt jetzt in ihrem Tempo."
        : z.aus === "rand" ? "Aus dem Bild gerollt. Auch der Weg nach außen führt bergab, nur flacher."
        : lauf.laeuft ? "Die positive Probeladung rollt immer bergab und wird dabei schneller."
        : "Eine positive Ladung macht einen Berg, eine negative ein Tal. Auf einer Höhenlinie ist das Potential überall gleich.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zurueck();
    if ("MutationObserver" in window) new MutationObserver(function () { setTimeout(zeichne, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  I.modell("spannungsberg", spannungsberg);
})(window.Interaktiv);
