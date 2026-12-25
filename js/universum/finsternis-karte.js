/* =========================================================================
   INTERAKTIVES UNIVERSUM – Weltkarte für das Modell „Sonnenfinsternis“
   =========================================================================
   Kleine 2D-Karte oben rechts im Bild (js/universum/sonnenfinsternis.js
   hängt sie in die Bühne): Ausschnitt der Erde um den Pfad der Totalität,
   dein Standort, der Streifen der Totalität, der Kernschatten zur
   eingestellten Zeit und der Halbschatten als Abdunklung. Ein Klick macht
   die Karte groß; in der großen Karte wählt ein Klick einen neuen Ort.

   Abbildung: Plattkarte, in der Breite mit cos(mittlere Breite) gestaucht,
   damit Länder im Norden nicht breitgezogen sind. Das Erdbild ist selbst
   eine Plattkarte (js/universum/erde-bild.js), der Ausschnitt lässt sich
   also ohne Umrechnen hineinkopieren.

   Echt gerechnet (mit dem Rechenkern FinsternisPhysik): Pfad, Umriss des
   Kernschattens (Kreis vom Radius |L2| um die Schattenachse in der
   Fundamentalebene, Punkt für Punkt auf das Ellipsoid gelegt), Bedeckung
   der Sonne und Tag/Nacht auf einem groben Raster (96 × 60 Felder).

   Aufruf: var k = FinsternisKarte.baue({ bild: <img>, beimWahl: fn(ort) });
   k.el in die Bühne hängen; k.setze(finsternis, ort, orte) bei neuer
   Finsternis oder neuem Ort; k.zeichne(t) bei neuer Zeit.
   ========================================================================= */
(function () {
  "use strict";

  var GRAD = Math.PI / 180, E2 = 0.00669438, ABPL = Math.sqrt(1 - E2), R_ERDE = 6378.137;
  var RASTER_B = 96, RASTER_H = 60;

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function grenze(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function zz(n) { return (n < 10 ? "0" : "") + n; }

  function baue(opt) {
    var P = window.FinsternisPhysik;
    var huelle = el("div", "fin-karte"), cv = el("canvas"), c = cv.getContext("2d");
    var titel = el("span", "fin-karte-titel", "Karte"), fuss = el("span", "fin-karte-fuss");
    var knopf = el("button", "fin-karte-knopf");
    knopf.type = "button";
    huelle.append(cv, titel, fuss, knopf);
    cv.setAttribute("role", "img");

    var basis = document.createElement("canvas"), bc = basis.getContext("2d");
    var raster = document.createElement("canvas"), rc = raster.getContext("2d");
    raster.width = RASTER_B; raster.height = RASTER_H;
    var rasterBild = rc.createImageData(RASTER_B, RASTER_H);

    var Z = { gross: false, f: null, ort: null, orte: [], W: 0, H: 0, lon0: 0, lat0: 0, kx: 1, ky: 1, t: 0, basisNeu: true, akzent: "#8fd0ff", dpr: 1 };

    function X(lon) { return Z.W / 2 + ((((lon - Z.lon0) % 360) + 540) % 360 - 180) * Z.kx; }
    function Y(lat) { return Z.H / 2 - (lat - Z.lat0) * Z.ky; }
    function lonBei(x) { return Z.lon0 + (x - Z.W / 2) / Z.kx; }
    function latBei(y) { return Z.lat0 - (y - Z.H / 2) / Z.ky; }

    /* Ausschnitt: der ganze Pfad und der Ort, dazu Rand; mindestens so groß, dass man Kontinente erkennt */
    function passeAusschnitt() {
      if (!Z.f || !Z.W) return;
      var p = P.pfad(), m = p.mitte, mitte = m[Math.floor(m.length / 2)] || { lat: 0, lon: 0 };
      var lonA = 1e9, lonB = -1e9, latA = 1e9, latB = -1e9;
      function nimm(q) {
        var d = (((q.lon - mitte.lon) % 360) + 540) % 360 - 180;
        lonA = Math.min(lonA, d); lonB = Math.max(lonB, d); latA = Math.min(latA, q.lat); latB = Math.max(latB, q.lat);
      }
      m.forEach(nimm); p.nord.forEach(nimm); p.sued.forEach(nimm);
      if (Z.ort) nimm(Z.ort);
      var lat0 = (latA + latB) / 2, cosC = Math.max(0.42, Math.cos(lat0 * GRAD));
      var spanLon = Math.max((lonB - lonA) * 1.16 + 8, 84 / cosC * (Z.W / Z.H) / 1.6), spanLat = Math.max((latB - latA) * 1.2 + 8, 52);
      spanLon = Math.min(spanLon, 360);
      var ky = Math.min(Z.H / spanLat, Z.W / (spanLon * cosC));
      ky = Math.max(ky, Z.H / 178);                          // nie mehr als die ganze Erde von Pol zu Pol
      var halb = Z.H / (2 * ky);
      Z.ky = ky; Z.kx = ky * cosC;
      if (Z.W / Z.kx > 360) { Z.kx = Z.W / 360; }            // nie mehr als einmal um die Erde
      Z.lat0 = grenze(lat0, -89 + halb, 89 - halb);
      Z.lon0 = mitte.lon + (lonA + lonB) / 2;
      Z.basisNeu = true;
    }

    /* Hintergrund, der sich mit der Zeit nicht ändert: Erdbild, Gradnetz, Streifen der Totalität, Orte */
    function maleBasis() {
      var W = Z.W, H = Z.H, d = Z.dpr, p = P.pfad(), i, k;
      basis.width = Math.round(W * d); basis.height = Math.round(H * d);
      bc.setTransform(d, 0, 0, d, 0, 0);
      bc.fillStyle = "#0a1626"; bc.fillRect(0, 0, W, H);
      var bild = opt.bild;
      if (bild && bild.width) {
        bc.imageSmoothingQuality = "high";
        for (k = -1; k <= 1; k++) bc.drawImage(bild, W / 2 + (-180 + 360 * k - Z.lon0) * Z.kx, Y(90), 360 * Z.kx, 180 * Z.ky);
      }
      bc.fillStyle = "rgba(6,10,22,0.30)"; bc.fillRect(0, 0, W, H);
      /* Gradnetz alle 30° (kleine Karte) oder 15° (große) */
      var schritt = Z.gross ? 15 : 30;
      bc.strokeStyle = "rgba(255,255,255,0.10)"; bc.lineWidth = 1; bc.beginPath();
      for (i = Math.ceil(lonBei(0) / schritt) * schritt; i <= lonBei(W); i += schritt) { var gx = Math.round(W / 2 + (i - Z.lon0) * Z.kx) + 0.5; bc.moveTo(gx, 0); bc.lineTo(gx, H); }
      for (i = -75; i <= 75; i += schritt) { var gy = Math.round(Y(i)) + 0.5; bc.moveTo(0, gy); bc.lineTo(W, gy); }
      bc.stroke();
      /* Streifen der Totalität */
      if (p.nord.length > 1) {
        bc.beginPath();
        p.nord.forEach(function (q, j) { if (j) bc.lineTo(X(q.lon), Y(q.lat)); else bc.moveTo(X(q.lon), Y(q.lat)); });
        for (i = p.sued.length - 1; i >= 0; i--) bc.lineTo(X(p.sued[i].lon), Y(p.sued[i].lat));
        bc.closePath();
        bc.globalAlpha = 0.30; bc.fillStyle = Z.akzent; bc.fill();
        bc.globalAlpha = 0.9; bc.strokeStyle = Z.akzent; bc.lineWidth = 1; bc.lineJoin = "round";
        [p.nord, p.sued].forEach(function (liste) { bc.beginPath(); liste.forEach(function (q, j) { if (j) bc.lineTo(X(q.lon), Y(q.lat)); else bc.moveTo(X(q.lon), Y(q.lat)); }); bc.stroke(); });
        bc.globalAlpha = 1;
      }
      /* große Karte: Zeitmarken an der Mittellinie (Weltzeit) und die Orte mit Namen */
      if (Z.gross) {
        var B = P.aktuell().B;
        /* belegte Flächen: Namen, die sich überdecken würden, fallen weg (der Punkt bleibt) */
        var belegt = [];
        var frei = function (x0, y0, b, h) {
          for (var n = 0; n < belegt.length; n++) { var o = belegt[n]; if (x0 < o[0] + o[2] && x0 + b > o[0] && y0 < o[1] + o[3] && y0 + h > o[1]) return false; }
          belegt.push([x0, y0, b, h]); return true;
        };
        if (Z.ort) {
          bc.font = "600 12px Inter, system-ui, sans-serif";
          var ob = bc.measureText(Z.ort.frei ? "dein Ort" : Z.ort.name).width, ox = X(Z.ort.lon);
          frei(ox + 9 + ob > W - 4 ? ox - 12 - ob : ox - 6, Y(Z.ort.lat) - 8, ob + 18, 16);
        }
        bc.font = "500 10px ui-monospace, Menlo, Consolas, monospace"; bc.textBaseline = "middle";
        p.mitte.forEach(function (q) {
          var s = Math.round((B.t0 + q.t) * 3600 - B.dT), min = Math.round(s / 60);
          if (min % 10) return;
          var x = X(q.lon), y = Y(q.lat), voll = min % 30 === 0;
          bc.fillStyle = "rgba(255,255,255,0.9)"; bc.beginPath(); bc.arc(x, y, voll ? 2.2 : 1.3, 0, 6.2832); bc.fill();
          if (voll && frei(x - 15, y - 19, 31, 12)) {
            var text = zz(Math.floor(((min % 1440) + 1440) % 1440 / 60)) + ":" + zz(((min % 60) + 60) % 60);
            bc.fillStyle = "rgba(4,8,18,0.7)"; bc.fillRect(x - 15, y - 19, 31, 12);
            bc.fillStyle = "rgba(255,255,255,0.92)"; bc.textAlign = "center"; bc.fillText(text, x + 0.5, y - 12.5);
          }
        });
        bc.font = "500 11px Inter, system-ui, sans-serif"; bc.textAlign = "left";
        Z.orte.forEach(function (q) {
          if (q === Z.ort) return;
          var x = X(q.lon), y = Y(q.lat);
          bc.fillStyle = "rgba(4,8,18,0.75)"; bc.beginPath(); bc.arc(x, y, 3.6, 0, 6.2832); bc.fill();
          bc.fillStyle = "#fff"; bc.beginPath(); bc.arc(x, y, 2.2, 0, 6.2832); bc.fill();
          if (!frei(x - 4, y - 7, bc.measureText(q.name).width + 12, 14)) return;
          bc.strokeStyle = "rgba(4,8,18,0.85)"; bc.lineWidth = 3; bc.strokeText(q.name, x + 6, y + 0.5);
          bc.fillStyle = "rgba(255,255,255,0.88)"; bc.fillText(q.name, x + 6, y + 0.5);
        });
      }
      Z.basisNeu = false;
    }

    /* Punkt der Fundamentalebene (x, y in Erdradien) auf dem Ellipsoid, oder null (trifft die Erde nicht) */
    function aufErde(e, x, y, B) {
      var r1 = Math.sqrt(1 - E2 * e.cd * e.cd), y1 = y / r1, b2 = 1 - x * x - y1 * y1;
      if (b2 <= 0) return null;
      var bb = Math.sqrt(b2), sd1 = e.sd / r1, cd1 = ABPL * e.cd / r1;
      var H = Math.atan2(x, bb * cd1 - y1 * sd1);
      return { lat: Math.atan(Math.tan(Math.asin(bb * sd1 + y1 * cd1)) / ABPL) / GRAD, lon: H / GRAD - e.mu + 0.00417807 * B.dT, zeta: r1 * bb };
    }

    /* Abdunklung: Nacht und Halbschatten auf dem groben Raster */
    function maleRaster(e, B) {
      var d = rasterBild.data, i, j, n = 0;
      var sH = new Float64Array(RASTER_B), cH = new Float64Array(RASTER_B);
      for (i = 0; i < RASTER_B; i++) { var H = (e.mu + lonBei((i + 0.5) / RASTER_B * Z.W) - 0.00417807 * B.dT) * GRAD; sH[i] = Math.sin(H); cH[i] = Math.cos(H); }
      for (j = 0; j < RASTER_H; j++) {
        var lat = latBei((j + 0.5) / RASTER_H * Z.H), drin = Math.abs(lat) <= 90;
        var u = Math.atan(ABPL * Math.tan(grenze(lat, -89.9, 89.9) * GRAD)), rs = ABPL * Math.sin(u), rk = Math.cos(u);
        for (i = 0; i < RASTER_B; i++, n += 4) {
          var a = 0;
          if (drin) {
            var xi = rk * sH[i], eta = rs * e.cd - rk * cH[i] * e.sd, zeta = rs * e.sd + rk * cH[i] * e.cd;
            var nacht = 0.62 * (1 - grenze((zeta + 0.04) / 0.10, 0, 1));
            var L1 = e.l1 - zeta * B.tf1, L2 = e.l2 - zeta * B.tf2, m = Math.sqrt((e.x - xi) * (e.x - xi) + (e.y - eta) * (e.y - eta)), halb = 0;
            if (zeta > -0.02 && m < L1) halb = 0.78 * Math.pow(P.bedeckung((L1 - L2) / (L1 + L2), m / (0.5 * (L1 + L2))), 1.25);
            a = 1 - (1 - nacht) * (1 - halb);
          }
          d[n] = 4; d[n + 1] = 7; d[n + 2] = 18; d[n + 3] = Math.round(a * 255);
        }
      }
      rc.putImageData(rasterBild, 0, 0);
    }

    function zeichne(t) {
      if (t !== undefined) Z.t = t;
      if (!Z.f || !Z.W) return;
      if (Z.basisNeu) maleBasis();
      var W = Z.W, H = Z.H, d = Z.dpr, B = P.aktuell().B, e = P.elemente(Z.t), p = P.pfad(), i;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(basis, 0, 0);
      c.setTransform(d, 0, 0, d, 0, 0);
      maleRaster(e, B);
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
      c.drawImage(raster, 0, 0, W, H);
      /* Mittellinie: schon überstrichen durchgezogen, der Rest gestrichelt */
      if (p.mitte.length > 1) {
        var bis = grenze(Math.round((Z.t - p.mitte[0].t) * 60), -1, p.mitte.length - 1);
        c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = Z.gross ? 2 : 1.6; c.lineJoin = "round";
        if (bis > 0) { c.beginPath(); for (i = 0; i <= bis; i++) { if (i) c.lineTo(X(p.mitte[i].lon), Y(p.mitte[i].lat)); else c.moveTo(X(p.mitte[i].lon), Y(p.mitte[i].lat)); } c.stroke(); }
        c.strokeStyle = "rgba(255,255,255,0.5)"; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath();
        for (i = Math.max(0, bis); i < p.mitte.length; i++) { if (i > Math.max(0, bis)) c.lineTo(X(p.mitte[i].lon), Y(p.mitte[i].lat)); else c.moveTo(X(p.mitte[i].lon), Y(p.mitte[i].lat)); }
        c.stroke(); c.setLineDash([]);
      }
      /* Rand des Halbschattens: innerhalb ist die Sonne angeknabbert */
      c.strokeStyle = "rgba(255,255,255,0.34)"; c.lineWidth = 1; c.setLineDash([2, 3]); c.beginPath();
      var vor = null;
      for (i = 0; i <= 90; i++) {
        var wk = i * 0.0698132, hp = aufErde(e, e.x + e.l1 * Math.cos(wk), e.y + e.l1 * Math.sin(wk), B);
        if (hp) { var rr = e.l1 - hp.zeta * B.tf1; hp = aufErde(e, e.x + rr * Math.cos(wk), e.y + rr * Math.sin(wk), B); }
        if (hp) {
          var hx = X(hp.lon), hy = Y(hp.lat);
          if (vor && Math.abs(hx - vor[0]) < W * 0.4) { c.moveTo(vor[0], vor[1]); c.lineTo(hx, hy); }
          vor = [hx, hy];
        } else vor = null;
      }
      c.stroke(); c.setLineDash([]);
      /* Kernschatten: Umriss echt gerechnet, dazu ein Ring, damit man ihn auch klein findet */
      var mitte = aufErde(e, e.x, e.y, B);
      if (mitte) {
        var r = Math.abs(e.l2 - mitte.zeta * B.tf2), punkte = [];
        for (i = 0; i < 40; i++) { var q = aufErde(e, e.x + r * Math.cos(i * 0.15708), e.y + r * Math.sin(i * 0.15708), B); if (q) punkte.push(q); }
        var mx = X(mitte.lon), my = Y(mitte.lat);
        if (punkte.length > 8) {
          c.beginPath(); punkte.forEach(function (q, j) { if (j) c.lineTo(X(q.lon), Y(q.lat)); else c.moveTo(X(q.lon), Y(q.lat)); }); c.closePath();
          c.fillStyle = "rgba(0,0,0,0.92)"; c.fill();
        }
        c.beginPath(); c.arc(mx, my, Z.gross ? 2.2 : 1.8, 0, 6.2832); c.fillStyle = "#000"; c.fill();
        c.beginPath(); c.arc(mx, my, Z.gross ? 9 : 6.5, 0, 6.2832); c.strokeStyle = Z.akzent; c.lineWidth = 1.4; c.stroke();
      }
      /* dein Standort */
      if (Z.ort) {
        var ox = X(Z.ort.lon), oy = Y(Z.ort.lat);
        c.beginPath(); c.arc(ox, oy, 5.2, 0, 6.2832); c.fillStyle = "rgba(4,8,18,0.8)"; c.fill();
        c.beginPath(); c.arc(ox, oy, 3.4, 0, 6.2832); c.fillStyle = "#ffd76a"; c.fill();
        c.font = "600 " + (Z.gross ? 12 : 11) + "px Inter, system-ui, sans-serif"; c.textBaseline = "middle";
        var name = Z.ort.frei ? "dein Ort" : Z.ort.name, breit = c.measureText(name).width, links = ox + 9 + breit > W - 4;
        c.textAlign = links ? "right" : "left";
        c.lineWidth = 3; c.strokeStyle = "rgba(4,8,18,0.9)"; c.strokeText(name, ox + (links ? -8 : 8), oy + 0.5);
        c.fillStyle = "#ffe9a8"; c.fillText(name, ox + (links ? -8 : 8), oy + 0.5);
      }
    }

    function passeAn() {
      var b = cv.clientWidth, h = cv.clientHeight;
      if (!b || !h) return;
      Z.dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (b === Z.W && h === Z.H && cv.width === Math.round(b * Z.dpr)) return;
      Z.W = b; Z.H = h;
      cv.width = Math.round(b * Z.dpr); cv.height = Math.round(h * Z.dpr);
      passeAusschnitt(); zeichne();
    }
    if (window.ResizeObserver) new ResizeObserver(passeAn).observe(cv); else window.addEventListener("resize", passeAn);

    function setzeGross(an) {
      Z.gross = an;
      huelle.classList.toggle("fin-karte-gross", an);
      knopf.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (an ? '<path d="M6 6l12 12M18 6L6 18"/>' : '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>') + "</svg>";
      knopf.title = an ? "Karte verkleinern (Esc)" : "Karte vergrößern";
      knopf.setAttribute("aria-label", knopf.title);
      cv.setAttribute("aria-label", an ? "Karte mit dem Pfad der Totalität. Ein Klick wählt einen Ort." : "Karte: dein Standort und der Mondschatten. Klick vergrößert.");
      Z.basisNeu = true;
      requestAnimationFrame(function () { passeAn(); passeAusschnitt(); zeichne(); });
    }
    knopf.addEventListener("click", function () { setzeGross(!Z.gross); });
    cv.addEventListener("click", function (ev) {
      if (!Z.gross) { setzeGross(true); return; }
      var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, naechster = null, abst = 11;
      Z.orte.forEach(function (q) { var dd = Math.hypot(X(q.lon) - x, Y(q.lat) - y); if (dd < abst) { abst = dd; naechster = q; } });
      if (naechster) { opt.beimWahl(naechster); return; }
      var lat = latBei(y), lon = (((lonBei(x) % 360) + 540) % 360) - 180;
      if (Math.abs(lat) > 89) return;
      opt.beimWahl({ lat: lat, lon: lon });
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && Z.gross && !document.fullscreenElement) { ev.stopPropagation(); setzeGross(false); } }, true);
    setzeGross(false);

    return {
      el: huelle,
      /* neue Finsternis oder neuer Ort; text: kurze Zeile unter der Karte */
      setze: function (f, ort, orte, text) {
        var neuF = Z.f !== f;
        Z.f = f; Z.ort = ort; Z.orte = orte || [];
        fuss.textContent = text || "";
        Z.akzent = getComputedStyle(document.documentElement).getPropertyValue("--uni-labor").trim() || Z.akzent;
        /* freier Ort in der großen Karte: Ausschnitt halten, sonst springt die Karte unter dem Zeiger weg */
        if (neuF || !Z.gross || !ort || !ort.frei) passeAusschnitt(); else Z.basisNeu = true;
      },
      zeichne: zeichne,
      neuesBild: function () { Z.basisNeu = true; zeichne(); },
      gross: setzeGross,
      istGross: function () { return Z.gross; },
      /* Abstand des Orts von der Mittellinie in km (für Texte), oder null */
      kmZurMitte: function (ort) {
        var m = P.pfad().mitte, best = null;
        var a = ort.lat * GRAD, l = ort.lon * GRAD, v = [Math.cos(a) * Math.cos(l), Math.cos(a) * Math.sin(l), Math.sin(a)];
        m.forEach(function (q) {
          var b = q.lat * GRAD, k = q.lon * GRAD, w = Math.acos(grenze(v[0] * Math.cos(b) * Math.cos(k) + v[1] * Math.cos(b) * Math.sin(k) + v[2] * Math.sin(b), -1, 1)) * R_ERDE;
          if (best === null || w < best) best = w;
        });
        return best;
      }
    };
  }

  window.FinsternisKarte = { baue: baue };
})();
