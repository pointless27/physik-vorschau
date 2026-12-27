
(function () {
  "use strict";

  var N = 360;                 // Länge des Gedächtnisses in Zeitschritten
  var DT = 1 / 60;             // Zeitschritt in Sekunden
  var V_MAX = 0.62;
  var V_AUTO = 0.3;            // davon höchstens so viel für das Schwingen von selbst
  var FEDER = 22;              // wie straff ein Körper der Hand folgt (1/s)
  var WEICH = 7;               // Abstand in px, unter dem das Feld nicht weiter wächst
  var C_ECHT = 299792.458;     // km/s
  var VOLL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var MAX = { ladung: 6, magnet: 2, lampe: 3 };

  var SZENEN = [
    { id: "ladung", name: "Eine Ladung" },
    { id: "antenne", name: "Sender und Lämpchen" },
    { id: "magnet", name: "Magnet" },
    { id: "frei", name: "Freies Labor" },
    { id: "spule", name: "Magnet und Spule" },
    { id: "dynamo", name: "Dynamo" },
    { id: "kraftwerk", name: "Kraftwerk" }
  ];
  var SZENEN_TEXT = {
    ladung: ["Schüttle die Ladung", "Zieh die Ladung mit Maus oder Finger hin und her. Jeder Ruck läuft als Knick durch die Feldlinien nach außen."],
    antenne: ["Sender und Lämpchen", "Die Ladung links schwingt von selbst, so wie die Elektronen in einer Sendeantenne. Zieh das Lämpchen durchs Bild."],
    magnet: ["Schüttle den Magneten", "Auch ein bewegter Magnet schickt eine Welle los. Kommt sie am Lämpchen an, leuchtet es auf."],
    frei: ["Freies Labor", "Hol dir Ladungen, Magnete und Lämpchen aus dem Baukasten unter dem Bild und probier aus, was passiert."],
    spule: ["Magnet und Spule", "Schieb den Magneten in die Drahtspule und zieh ihn wieder heraus. Der Zeiger schlägt nur aus, solange sich der Magnet bewegt."],
    dynamo: ["Fahrrad-Dynamo", "Im Dynamo dreht sich ein Magnet neben einer Spule. Stell unter dem Bild das Fahrtempo ein oder dreh den Magneten mit dem Finger an."],
    kraftwerk: ["Generator im Kraftwerk", "Dampf dreht den Magneten, in den Spulen ringsum entsteht Strom. Halte die Frequenz bei 50 Hertz, wenn die Stadt mehr Strom braucht."]
  };
  var AUFGABEN = [
    { id: "welle", text: "Schüttle eine Ladung so kräftig, dass sich eine farbige Welle ablöst." },
    { id: "licht", text: "Bring ein Lämpchen zum Leuchten." },
    { id: "dunkel", text: "Sender an: Finde den Platz, an dem das Lämpchen trotzdem dunkel bleibt." },
    { id: "magnet", text: "Lass ein Lämpchen leuchten, indem du nur einen Magneten schüttelst." },
    { id: "takt", text: "Stell den Takt des Senders auf mindestens 1,8 pro Sekunde und sieh dir an, wie die Wellen enger werden." },
    { id: "spule", strom: true, text: "Magnet und Spule: Lass den Zeiger einmal kräftig nach links und einmal nach rechts ausschlagen." },
    { id: "dynamo", strom: true, text: "Dynamo: Fahr so schnell, dass an der Lampe mindestens 6 Volt liegen." },
    { id: "bremse", strom: true, text: "Dynamo: Stell das Fahrtempo auf „steht“, dreh den Magneten kräftig mit der Hand an und lass los. Mach das einmal mit und einmal ohne Lampe." },
    { id: "netz", strom: true, text: "Kraftwerk: Schalte das Stahlwerk zu und bring die Frequenz von Hand zurück auf 50 Hertz. Halte sie 5 Sekunden im grünen Bereich." }
  ];

  function tausender(x) {
    return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  }
  /* auf zwei geltende Stellen runden, damit keine Scheingenauigkeit entsteht */
  function rund2(x) {
    if (x <= 0) return 0;
    var p = Math.pow(10, Math.floor(Math.log10(x)) - 1);
    return Math.round(x / p) * p;
  }

  function baue(buehne) {
    var T = window.Tisch.baue(buehne);
    if (!T) return;
    var el = window.Seite.el, ctx = T.ctx, zahl = T.zahl;
    var F = { text: T.farbe("text"), schwach: T.farbe("text-schwach"), linie: T.farbe("linie"),
              blau: T.farbe("quark-blau"), rot: T.farbe("quark-rot"), kupfer: T.farbe("kupfer"),
              efeld: T.farbe("warp"), labor: T.farbe("labor"), gruen: T.farbe("sichtbar"),
              grund: T.farbe("himmel-all"), lampe: T.farbe("virus-spitze"),
              flaeche: T.farbe("labor-flaeche"), eisen: T.farbe("eisen"),
              phase: [T.farbe("strom-1"), T.farbe("strom-2"), T.farbe("strom-3")] };
    T.rahmen.classList.add("feld-rahmen");
    buehne.classList.add("feld-buehne");
    var schmal = Math.min(window.innerWidth, window.innerHeight) < 600;

    /* ===================== Zustand ===================== */
    var Z = {
      c: 400,            // Lichtgeschwindigkeit des Modells in px/s (hängt an der Bildbreite)
      zeit: 0,           // Modellzeit in s
      tempo: 1,          // 1 oder Zeitlupe
      takt: 1.2,         // Schwingungen pro Sekunde beim Schwingen von selbst
      linien: true, farbe: true,
      szene: "ladung",
      sofort: false,     // Szenen „Strom erzeugen“: Feld ohne Laufzeit des Lichts
      gewaehlt: null,    // der zuletzt angefasste Körper
      angefasst: false,  // für den Hinweis-Ring am Anfang
      ruckZeit: -1,      // wann zum ersten Mal kräftig von Hand geschüttelt wurde
      handFrequenz: 0,   // gemessener Takt der Hand
      geschafft: {}
    };
    var koerper = [];    // alle Körper im Bild
    var quellen = [];
    var kopf = 0;        // Stelle des jüngsten Eintrags im Ringspeicher
    /* Versuche zur Induktion (Spule, Dynamo, Kraftwerk): js/universum/feld-maschinen.js */
    var M = window.FeldMaschinen.baue({ T: T, Z: Z, F: F, schmal: schmal, neuerKoerper: neuerKoerper,
      geschafft: function (id) { geschafft(id); }, meldung: function (t) { meldung(t); } });

    
    function neueQuelle(fam, q, dx, dy) {
      return { fam: fam, q: q, dx: dx, dy: dy, still: N,
               hx: new Float32Array(N), hy: new Float32Array(N),
               hvx: new Float32Array(N), hvy: new Float32Array(N),
               hax: new Float32Array(N), hay: new Float32Array(N) };
    }
    
    function ruheSetzen(K) {
      K.vx = K.vy = 0; K.zx = K.x; K.zy = K.y;
      var oy = K.amp * Math.sin(K.phase), cw = Math.cos(K.winkel), sw = Math.sin(K.winkel);
      K.quellen.forEach(function (Q) {
        Q.hx.fill(K.x + Q.dx * cw - Q.dy * sw); Q.hy.fill(K.y + Q.dx * sw + Q.dy * cw + oy);
        Q.hvx.fill(0); Q.hvy.fill(0); Q.hax.fill(0); Q.hay.fill(0);
        Q.still = K.amp > 0 ? 0 : N;
      });
    }
    function neuerKoerper(art, x, y) {
      var K = { art: art, x: x, y: y, vx: 0, vy: 0, zx: x, zy: y, zieht: false,
                auto: false, amp: 0, phase: 0, quellen: [],
                winkel: 0, fest: false,   // Drehwinkel (nur Magnete der Maschinen) und „lässt sich nicht verschieben“
                hell: 0, mittel: [0, 0], wende: [], wvx: 0, wvy: 0 };
      if (art === "plus") K.quellen.push(neueQuelle(0, 1, 0, 0));
      else if (art === "minus") K.quellen.push(neueQuelle(0, -1, 0, 0));
      else if (art === "magnet") {
        K.quellen.push(neueQuelle(1, 1, -30, 0));    // Nordpol links
        K.quellen.push(neueQuelle(1, -1, 30, 0));    // Südpol rechts
      }
      ruheSetzen(K);
      koerper.push(K);
      sammleQuellen();
      return K;
    }
    function sammleQuellen() {
      quellen = [];
      koerper.forEach(function (K) { K.quellen.forEach(function (Q) { quellen.push(Q); }); });
    }
    function entferne(K) {
      var i = koerper.indexOf(K);
      if (i < 0) return;
      koerper.splice(i, 1);
      if (Z.gewaehlt === K) Z.gewaehlt = null;
      sammleQuellen();
      zeigeAuswahl();
    }
    function anzahl(arten) {
      return koerper.filter(function (K) { return arten.indexOf(K.art) >= 0; }).length;
    }
    function istQuelle(K) { return K && K.art !== "lampe"; }

    /* ----- Szenen ----- */
    function ladeSzene(id) {
      Z.szene = id;
      koerper.length = 0; Z.gewaehlt = null; Z.ruckZeit = -1; Z.handFrequenz = 0;
      var b = T.b, h = T.h, mitte = h * (schmal ? 0.58 : 0.55), K;
      Z.sofort = M.hat(id);
      if (!Z.sofort) M.verlasse();
      if (Z.sofort) {
        M.lade(id);
      } else if (id === "ladung") {
        Z.gewaehlt = neuerKoerper("plus", b * 0.5, mitte);
      } else if (id === "antenne") {
        K = neuerKoerper("plus", b * 0.3, mitte);
        K.auto = !T.ruhig;
        Z.gewaehlt = K;
        neuerKoerper("lampe", b * 0.72, mitte);
      } else if (id === "magnet") {
        Z.gewaehlt = neuerKoerper("magnet", b * 0.42, mitte);
        neuerKoerper("lampe", b * 0.76, mitte);
      } else {
        neuerKoerper("plus", b * 0.36, mitte);
        neuerKoerper("minus", b * 0.64, mitte);
      }
      sammleQuellen();
      var t = SZENEN_TEXT[id];
      T.titel(t[0]); T.zeile(t[1]);
      if (szenenWahl) szenenWahl.setze(id);
      zeigeAuswahl();
      zeigeTafeln();
      try { history.replaceState(null, "", "#" + id); } catch (e) { /* file:// in alten Browsern */ }
    }

    /* ===================== Rechenkern ===================== */
    
    var rX = 0, rY = 0, rVx = 0, rVy = 0, rAx = 0, rAy = 0;
    function suche(Q, px, py) {
      var i0 = kopf;
      if (Z.sofort || Q.still >= N - 1) {   // hat lange geruht (oder Maschinen-Szene): Feld ohne Laufzeit
        rX = Q.hx[i0]; rY = Q.hy[i0]; rVx = rVy = rAx = rAy = 0;
        return;
      }
      var cs = Z.c * DT, lo = 0, hi = N - 1, i, dx, dy, g;
      i = (i0 + 1) % N;                  // ältester Eintrag
      dx = px - Q.hx[i]; dy = py - Q.hy[i];
      var gHi = cs * hi - Math.sqrt(dx * dx + dy * dy);
      if (gHi < 0) {                     // weiter weg, als das Gedächtnis reicht
        rX = Q.hx[i]; rY = Q.hy[i]; rVx = rVy = rAx = rAy = 0;
        return;
      }
      dx = px - Q.hx[i0]; dy = py - Q.hy[i0];
      var gLo = -Math.sqrt(dx * dx + dy * dy);
      
      while (hi - lo > 1) {
        var m = (lo + hi) >> 1;
        i = (i0 - m + N) % N;
        dx = px - Q.hx[i]; dy = py - Q.hy[i];
        g = cs * m - Math.sqrt(dx * dx + dy * dy);
        if (g >= 0) { hi = m; gHi = g; } else { lo = m; gLo = g; }
      }
      var f = gHi - gLo > 1e-9 ? -gLo / (gHi - gLo) : 0, e = 1 - f;
      var a = (i0 - lo + N) % N, b = (i0 - hi + N) % N;
      rX = e * Q.hx[a] + f * Q.hx[b]; rY = e * Q.hy[a] + f * Q.hy[b];
      rVx = e * Q.hvx[a] + f * Q.hvx[b]; rVy = e * Q.hvy[a] + f * Q.hvy[b];
      rAx = e * Q.hax[a] + f * Q.hax[b]; rAy = e * Q.hay[a] + f * Q.hay[b];
    }

    /* Feld am Punkt: fE = elektrische Ladungen, fB = Magnetpole (je x und y
       in der Bildebene), fW = Anteil senkrecht zum Bild (die „Welle“) */
    var fEx = 0, fEy = 0, fBx = 0, fBy = 0, fW = 0;
    function feld(px, py, nurFam) {
      fEx = fEy = fBx = fBy = fW = 0;
      var c = Z.c, c2 = c * c;
      for (var s = 0; s < quellen.length; s++) {
        var Q = quellen[s];
        if (nurFam !== undefined && Q.fam !== nurFam) continue;
        suche(Q, px, py);
        var dx = px - rX, dy = py - rY;
        var R2 = dx * dx + dy * dy + WEICH * WEICH, R = Math.sqrt(R2);
        var nx = dx / R, ny = dy / R;
        var bx = rVx / c, by = rVy / c;
        var kap = 1 - nx * bx - ny * by;
        if (kap < 0.2) kap = 0.2;
        var k3 = kap * kap * kap;
        var ux = nx - bx, uy = ny - by;
        var nah = Q.q * (1 - bx * bx - by * by) / (k3 * R2);
        var ex = nah * ux, ey = nah * uy;
        if (rAx !== 0 || rAy !== 0) {
          var fern = Q.q / (c2 * k3 * R), nda = nx * rAx + ny * rAy;
          ex += fern * (nda * ux - kap * rAx);
          ey += fern * (nda * uy - kap * rAy);
        }
        if (Q.fam === 0) { fEx += ex; fEy += ey; } else { fBx += ex; fBy += ey; }
        fW += nx * ey - ny * ex;
      }
    }

    /* Maßstab für Anzeige und Lämpchen. Die Strahlung fällt mit 1/(c·Abstand),
       also wächst der Faktor mit c und der Bildbreite: So sieht die Welle auf
       dem Handy und im großen Vollbild gleich kräftig aus. */
    function staerke() { return 0.165 * Z.c * T.b; }

    /* ----- ein Zeitschritt ----- */
    function schritt() {
      var c = Z.c, om = 2 * Math.PI * Z.takt;
      var ampSoll = Math.min(schmal ? 22 : 30, V_AUTO * c / om);
      kopf = (kopf + 1) % N;
      if (Z.sofort) M.schritt();
      for (var i = 0; i < koerper.length; i++) {
        var K = koerper[i];
        /* Schwingen von selbst: Ausschlag fährt sanft hoch und herunter */
        var ziel = K.auto ? ampSoll : 0;
        if (K.amp !== ziel) {
          var d = 40 * DT;
          K.amp = Math.abs(ziel - K.amp) <= d ? ziel : K.amp + (ziel > K.amp ? d : -d);
        }
        if (K.amp > 0) K.phase += om * DT; else K.phase = 0;
        var sn = Math.sin(K.phase), cn = Math.cos(K.phase);
        var oy = K.amp * sn, ovy = K.amp * om * cn, oay = -K.amp * om * om * sn;
        /* der Hand folgen wie an einer gedämpften Feder, aber nie schneller als erlaubt */
        var vxAlt = K.vx, vyAlt = K.vy;
        var ex = K.zx - K.x, ey = K.zy - K.y;
        if (ex * ex + ey * ey < 0.01 && K.vx * K.vx + K.vy * K.vy < 1) {
          K.x = K.zx; K.y = K.zy; K.vx = K.vy = 0;
        } else {
          K.vx += (FEDER * FEDER * ex - 2 * FEDER * K.vx) * DT;
          K.vy += (FEDER * FEDER * ey - 2 * FEDER * K.vy) * DT;
          var vmax = Z.sofort ? 4 * c : V_MAX * c - K.amp * om, v = Math.sqrt(K.vx * K.vx + K.vy * K.vy);
          if (v > vmax) { K.vx *= vmax / v; K.vy *= vmax / v; }
          K.x += K.vx * DT; K.y += K.vy * DT;
        }
        var ax = (K.vx - vxAlt) / DT, ay = (K.vy - vyAlt) / DT;
        var ruht = K.vx === 0 && K.vy === 0 && ax === 0 && ay === 0 && K.amp === 0;
        var cw = 1, sw = 0;
        if (K.winkel) { cw = Math.cos(K.winkel); sw = Math.sin(K.winkel); }
        for (var s = 0; s < K.quellen.length; s++) {
          var Q = K.quellen[s];
          Q.hx[kopf] = K.x + Q.dx * cw - Q.dy * sw; Q.hy[kopf] = K.y + Q.dx * sw + Q.dy * cw + oy;
          Q.hvx[kopf] = K.vx; Q.hvy[kopf] = K.vy + ovy;
          Q.hax[kopf] = ax; Q.hay[kopf] = ay + oay;
          Q.still = ruht ? Math.min(N, Q.still + 1) : 0;
        }
        /* Takt der Hand: Umkehrpunkte der Bewegung zählen */
        if (K.zieht && istQuelle(K) && !Z.sofort) {
          if (Z.ruckZeit < 0 && ax * ax + ay * ay > 6.25 * c * c) Z.ruckZeit = Z.zeit;
          if (K.vx * K.vx + K.vy * K.vy > 0.0036 * c * c) {
            if (K.vx * K.wvx + K.vy * K.wvy < 0) {
              K.wende.push(Z.zeit);
              if (K.wende.length > 7) K.wende.shift();
            }
            K.wvx = K.vx; K.wvy = K.vy;
          }
        }
      }
      Z.zeit += DT;
      /* Lämpchen: leuchtet, wenn sich das Feld an seinem Ort ändert */
      var norm = staerke();
      for (i = 0; i < koerper.length; i++) {
        var L = koerper[i];
        if (L.art !== "lampe") continue;
        /* Es misst den Feldanteil senkrecht zum Bild, also genau das, was die
           Farben zeigen, getrennt nach Ladungen (0) und Magneten (1) */
        var m = L.mittel, sig = [0, 0];
        for (var j = 0; j < 2; j++) {
          feld(L.x, L.y, j);
          m[j] += (fW - m[j]) * DT / 0.5;
          sig[j] = Math.abs(fW - m[j]) * norm;
        }
        L.signalE = sig[0]; L.signalB = sig[1];
        var soll = Math.max(0, Math.min(1, (1.1 * (sig[0] + sig[1]) - 0.15) / 0.6));
        L.hell += (soll - L.hell) * (soll > L.hell ? 0.35 : 0.05);
      }
    }
    /* frisch gesetzte Lämpchen sollen nicht aufblitzen */
    function beruhigeLampe(L) {
      feld(L.x, L.y, 0); L.mittel[0] = fW;
      feld(L.x, L.y, 1); L.mittel[1] = fW;
      L.hell = 0;
    }

    /* ----- Takt der Hand und der Sender ----- */
    function handTakt() {
      var K = Z.gewaehlt;
      if (!K || !K.zieht || K.wende.length < 3) return 0;
      var w = K.wende, letzte = w[w.length - 1];
      if (Z.zeit - letzte > 1.2) return 0;
      var erste = w[0];
      for (var i = 0; i < w.length; i++) if (letzte - w[i] <= 3) { erste = w[i]; break; }
      var n = w.length - w.indexOf(erste);
      return n >= 3 && letzte > erste ? (n - 1) / (2 * (letzte - erste)) : 0;
    }

    /* ===================== Aufgaben ===================== */
    var aufgabenEl = {};
    function geschafft(id) {
      if (Z.geschafft[id]) return;
      Z.geschafft[id] = true;
      var p = aufgabenEl[id];
      if (p) { p.classList.add("geschafft"); p.firstChild.textContent = "Geschafft: "; }
      meldung("Aufgabe geschafft");
    }
    var dunkelSeit = -1, hellSeit = -1, magnetSeit = -1;
    function pruefeAufgaben() {
      var t = Z.zeit;
      if (Z.sofort) return;            // die Aufgaben der Maschinen prüft feld-maschinen.js
      if (Z.ruckZeit >= 0 && t - Z.ruckZeit > 0.8) geschafft("welle");
      var sender = koerper.filter(function (K) { return K.auto && K.amp > 5 && istQuelle(K); });
      var bewegtE = quellen.some(function (Q) { return Q.fam === 0 && Q.still < N; });
      var hell = false, dunkel = false, nurMagnet = false;
      koerper.forEach(function (L) {
        if (L.art !== "lampe") return;
        if (L.hell > 0.6) hell = true;
        if (L.hell > 0.5 && !bewegtE && L.signalB > 0.3) nurMagnet = true;
        /* dunkel in der Schwingungsrichtung des Senders: dorthin strahlt er nicht */
        sender.forEach(function (S) {
          var dx = L.x - S.x, dy = L.y - S.y, r = Math.sqrt(dx * dx + dy * dy);
          if (!S.zieht && !L.zieht && r > 0.6 * Z.c / Z.takt && Math.abs(dx) < 0.3 * r && L.hell < 0.2 && sender.length === 1) dunkel = true;
        });
      });
      hellSeit = hell ? (hellSeit < 0 ? t : hellSeit) : -1;
      dunkelSeit = dunkel ? (dunkelSeit < 0 ? t : dunkelSeit) : -1;
      magnetSeit = nurMagnet ? (magnetSeit < 0 ? t : magnetSeit) : -1;
      if (hellSeit >= 0 && t - hellSeit > 0.5) geschafft("licht");
      if (dunkelSeit >= 0 && t - dunkelSeit > 2.5) geschafft("dunkel");
      if (magnetSeit >= 0 && t - magnetSeit > 0.3) geschafft("magnet");
      if (sender.length && Z.takt >= 1.8) geschafft("takt");
    }

    /* ===================== Zeichnen ===================== */
    var klein = document.createElement("canvas"), kctx = klein.getContext("2d"), bild = null;
    var ZELLE = schmal ? 7 : 6, sparen = 0;   // gröber und mit weniger Linien, wenn das Gerät nicht nachkommt
    var G_RGB = [3, 4, 10];
    function zeichneWelle() {
      var gw = klein.width, gh = klein.height, daten = bild.data, norm = 0.45 * staerke(), p = 0;
      
      var alle = quellen;
      quellen = alle.filter(function (Q) { return Q.still < N - 1; });
      for (var j = 0; j < gh; j++) {
        var py = (j + 0.5) * ZELLE;
        for (var i = 0; i < gw; i++) {
          feld((i + 0.5) * ZELLE, py);
          var v = fW * norm;
          v = v / (1 + Math.abs(v));          // weich begrenzen auf −1 … 1
          if (v >= 0) {
            daten[p] = G_RGB[0] + v * 235; daten[p + 1] = G_RGB[1] + v * 55; daten[p + 2] = G_RGB[2] + v * 80;
          } else {
            daten[p] = G_RGB[0] - v * 30; daten[p + 1] = G_RGB[1] - v * 105; daten[p + 2] = G_RGB[2] - v * 240;
          }
          p += 4;
        }
      }
      quellen = alle;
      kctx.putImageData(bild, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(klein, 0, 0, gw * ZELLE, gh * ZELLE);
    }

    /* Feldlinie vom Punkt (x, y) aus durch das Feld der Familie fam ziehen.
       richtung +1: mit dem Feld, −1: dagegen (Start an Minus oder Südpol). */
    var LIN_MAX = 420, linie = new Float32Array(2 * LIN_MAX), anQuelle = false;
    function zieheLinie(fam, x, y, richtung, start) {
      var ds = schmal ? 6 : 5, n = 0, b = T.b, h = T.h, gx, gy, l, mx, my;
      linie[0] = x; linie[1] = y; n = 1; anQuelle = false;
      while (n < LIN_MAX) {
        feld(x, y, fam);
        gx = fam ? fBx : fEx; gy = fam ? fBy : fEy;
        l = Math.sqrt(gx * gx + gy * gy);
        if (l < 1e-12) break;
        mx = x + richtung * gx / l * ds * 0.5; my = y + richtung * gy / l * ds * 0.5;
        feld(mx, my, fam);
        gx = fam ? fBx : fEx; gy = fam ? fBy : fEy;
        l = Math.sqrt(gx * gx + gy * gy);
        if (l < 1e-12) break;
        x += richtung * gx / l * ds; y += richtung * gy / l * ds;
        linie[2 * n] = x; linie[2 * n + 1] = y; n++;
        if (x < -30 || y < -30 || x > b + 30 || y > h + 30) break;
        
        var ende = false;
        for (var s = 0; s < quellen.length; s++) {
          var Q = quellen[s];
          if (Q === start || Q.fam !== fam) continue;
          var dx = x - Q.hx[kopf], dy = y - Q.hy[kopf];
          if (dx * dx + dy * dy < 64) { ende = true; break; }
        }
        if (ende) { anQuelle = true; break; }
      }
      return n;
    }
    function zeichneLinien(fam, farbe) {
      var plus = 0, minus = 0, s, Q;
      for (s = 0; s < quellen.length; s++) if (quellen[s].fam === fam) { if (quellen[s].q > 0) plus++; else minus++; }
      if (!plus && !minus) return;
      
      var haupt = plus >= minus ? 1 : -1;
      var je = (fam ? (schmal ? 10 : 14) : (schmal ? 12 : 16)) - sparen;
      ctx.strokeStyle = farbe; ctx.fillStyle = farbe; ctx.lineWidth = 1.2; ctx.lineJoin = "round";
      for (s = 0; s < quellen.length; s++) {
        Q = quellen[s];
        if (Q.fam !== fam) continue;
        var vz = Q.q;
        for (var k = 0; k < je; k++) {
          var w = (k + 0.5) / je * 2 * Math.PI;
          var n = zieheLinie(fam, Q.hx[kopf] + 9 * Math.cos(w), Q.hy[kopf] + 9 * Math.sin(w), vz, Q);
          if (n < 3 || (vz !== haupt && anQuelle)) continue;
          ctx.globalAlpha = 0.62;
          ctx.beginPath();
          ctx.moveTo(linie[0], linie[1]);
          for (var i = 1; i < n; i++) ctx.lineTo(linie[2 * i], linie[2 * i + 1]);
          ctx.stroke();
          /* kleine Pfeilspitzen: von Plus nach Minus, von Nord nach Süd */
          ctx.globalAlpha = 0.8;
          for (i = 12; i < n - 1; i += 26) {
            var ax = linie[2 * i], ay = linie[2 * i + 1];
            var tx = (linie[2 * i + 2] - linie[2 * i - 2]) * vz, ty = (linie[2 * i + 3] - linie[2 * i - 1]) * vz;
            var tl = Math.sqrt(tx * tx + ty * ty) || 1; tx /= tl; ty /= tl;
            ctx.beginPath();
            ctx.moveTo(ax + 4 * tx, ay + 4 * ty);
            ctx.lineTo(ax - 3 * tx + 3 * ty, ay - 3 * ty - 3 * tx);
            ctx.lineTo(ax - 3 * tx - 3 * ty, ay - 3 * ty + 3 * tx);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function ortY(K) { return K.y + K.amp * Math.sin(K.phase); }
    function zeichneKoerper(K, zeit) {
      var x = K.x, y = ortY(K);
      ctx.save();
      if (K.art === "plus" || K.art === "minus") {
        var farbe = K.art === "plus" ? F.rot : F.blau;
        ctx.beginPath(); ctx.arc(x, y, 13, 0, 2 * Math.PI);
        ctx.fillStyle = farbe; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = F.grund; ctx.stroke();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
        if (K.art === "plus") { ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6); }
        ctx.stroke();
      } else if (K.art === "magnet") {
        if (K.winkel) { ctx.translate(x, y); ctx.rotate(K.winkel); ctx.translate(-x, -y); }
        ctx.fillStyle = F.rot; ctx.fillRect(x - 44, y - 13, 44, 26);
        ctx.fillStyle = F.gruen; ctx.fillRect(x, y - 13, 44, 26);
        ctx.strokeStyle = F.grund; ctx.lineWidth = 1.5; ctx.strokeRect(x - 44, y - 13, 88, 26);
        ctx.fillStyle = "#fff"; ctx.font = "600 14px Inter, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("N", x - 24, y + 1);
        ctx.fillStyle = F.grund; ctx.fillText("S", x + 24, y + 1);
        if (K.winkel) ctx.setTransform(T.dpr, 0, 0, T.dpr, 0, 0);
      } else {
        /* Lämpchen: Antennenstab mit Glaskolben */
        var hell = K.hell;
        if (hell > 0.02) {
          var g = ctx.createRadialGradient(x, y, 2, x, y, 20 + 50 * hell);
          g.addColorStop(0, "rgba(255, 220, 130, " + (0.85 * hell) + ")");
          g.addColorStop(1, "rgba(255, 220, 130, 0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, 20 + 50 * hell, 0, 2 * Math.PI); ctx.fill();
        }
        ctx.strokeStyle = F.schwach; ctx.lineWidth = 2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 11); ctx.moveTo(x, y + 11); ctx.lineTo(x, y + 30); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 11, 0, 2 * Math.PI);
        ctx.fillStyle = hell > 0.02 ? "rgba(255, 226, 150, " + (0.15 + 0.85 * hell) + ")" : F.grund;
        ctx.fill();
        ctx.strokeStyle = hell > 0.5 ? F.lampe : F.schwach; ctx.lineWidth = 1.6; ctx.stroke();
        /* Glühfaden */
        ctx.beginPath(); ctx.moveTo(x - 5, y + 3); ctx.lineTo(x - 2, y - 3); ctx.lineTo(x + 2, y + 3); ctx.lineTo(x + 5, y - 3);
        ctx.strokeStyle = hell > 0.3 ? "#fff" : F.schwach; ctx.lineWidth = 1.2; ctx.stroke();
      }
      /* Auswahl-Ring, am Anfang pulsierend als Einladung */
      if (K === Z.gewaehlt && !K.fest) {
        var r = K.art === "magnet" ? 52 : K.art === "lampe" ? 34 : 21;
        if (!Z.angefasst && !T.ruhig) r += 4 + 4 * Math.sin(zeit * 4);
        ctx.strokeStyle = F.labor; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke();
      }
      ctx.restore();
    }

    function zeichne(zeit) {
      var b = T.b, h = T.h;
      var bewegt = Z.farbe && quellen.some(function (Q) { return Q.still < N - 1; });
      if (bewegt && bild) zeichneWelle();
      else { ctx.fillStyle = "rgb(" + G_RGB.join(",") + ")"; ctx.fillRect(0, 0, b, h); }
      if (Z.sofort) M.hinten(zeit);
      if (Z.linien) {
        zeichneLinien(0, F.efeld);
        zeichneLinien(1, F.kupfer);
      }
      for (var i = 0; i < koerper.length; i++) if (koerper[i].art !== "lampe") zeichneKoerper(koerper[i], zeit);
      for (i = 0; i < koerper.length; i++) if (koerper[i].art === "lampe") zeichneKoerper(koerper[i], zeit);
      if (Z.sofort) M.vorn();
      /* Legende unten links */
      var hatE = quellen.some(function (Q) { return Q.fam === 0; }), hatB = quellen.some(function (Q) { return Q.fam === 1; });
      ctx.font = "500 11.5px Inter, sans-serif"; ctx.textBaseline = "middle"; ctx.textAlign = "left";
      var ly = h - 16, lx = 14;
      function eintrag(farbe, text) {
        ctx.strokeStyle = farbe; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 16, ly); ctx.stroke();
        ctx.fillStyle = F.schwach; ctx.fillText(text, lx + 22, ly);
        lx += 30 + ctx.measureText(text).width + 10;
      }
      if (Z.linien && hatE) eintrag(F.efeld, schmal ? "elektrisch" : "elektrisches Feld");
      if (Z.linien && hatB && !(schmal && Z.sofort)) eintrag(F.kupfer, schmal ? "magnetisch" : "Magnetfeld");
      if (Z.farbe && !schmal && !Z.sofort) {
        var gr = ctx.createLinearGradient(lx, 0, lx + 30, 0);
        gr.addColorStop(0, F.blau); gr.addColorStop(0.5, F.grund); gr.addColorStop(1, F.rot);
        ctx.fillStyle = gr; ctx.fillRect(lx, ly - 4, 30, 8);
        ctx.fillStyle = F.schwach; ctx.fillText("Welle", lx + 36, ly);
      }
    }

    /* ===================== Bedienung im Bild ===================== */
    var zeiger = null;
    function ort(ev) {
      var r = T.canvas.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }
    function greife(p, finger) {
      var best = null, bestD = finger ? 46 : 34;
      koerper.forEach(function (K) {
        if (K.fest) return;
        var dx = p.x - K.x, dy = p.y - ortY(K);
        if (K.art === "magnet") dx = Math.max(0, Math.abs(dx) - 36);
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < bestD) { bestD = d; best = K; }
      });
      return best;
    }
    function begrenze(K) {
      var rx = K.art === "magnet" ? 50 : 16, ry = 16 + K.amp;
      K.zx = Math.max(rx, Math.min(T.b - rx, K.zx));
      K.zy = Math.max(ry, Math.min(T.h - ry, K.zy));
    }
    var griffX = 0, griffY = 0;
    T.canvas.addEventListener("pointerdown", function (ev) {
      if (zeiger !== null) return;
      var p = ort(ev), K;
      if (Z.sofort && M.zeigerAb(p)) {       // Dynamo: Magnet mit der Hand andrehen
        zeiger = ev.pointerId; Z.angefasst = true;
        try { T.canvas.setPointerCapture(ev.pointerId); } catch (e0) { /* alter Browser */ }
        T.canvas.classList.add("zieht");
        ev.preventDefault();
        return;
      }
      K = greife(p, ev.pointerType === "touch");
      if (!K) return;
      zeiger = ev.pointerId;
      Z.gewaehlt = K; Z.angefasst = true;
      K.zieht = true; K.wende.length = 0;
      griffX = K.x - p.x; griffY = K.y - p.y;
      try { T.canvas.setPointerCapture(ev.pointerId); } catch (e) { /* alter Browser */ }
      T.canvas.classList.add("zieht");
      zeigeAuswahl();
      ev.preventDefault();
    });
    T.canvas.addEventListener("pointermove", function (ev) {
      if (ev.pointerId !== zeiger) {
        if (zeiger === null) T.canvas.classList.toggle("greifbar", !!greife(ort(ev), false) || (Z.sofort && M.amLaeufer(ort(ev))));
        return;
      }
      var K = Z.gewaehlt, p = ort(ev);
      if (Z.sofort) M.zeigerZug(p);
      if (!K || !K.zieht) return;
      if (K.art === "lampe") { K.x = K.zx = p.x + griffX; K.y = K.zy = p.y + griffY; begrenze(K); K.x = K.zx; K.y = K.zy; }
      else { K.zx = p.x + griffX; K.zy = p.y + griffY; begrenze(K); }
    });
    function loslassen(ev) {
      if (ev && ev.pointerId !== undefined && ev.pointerId !== zeiger) return;
      zeiger = null;
      M.zeigerAuf();
      koerper.forEach(function (K) { K.zieht = false; });
      T.canvas.classList.remove("zieht");
    }
    T.canvas.addEventListener("pointerup", loslassen);
    T.canvas.addEventListener("pointercancel", loslassen);
    T.canvas.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
    T.beiPause(function () { loslassen(); });

    /* ===================== Tafeln unter dem Bild ===================== */
    var szenenWahl = null;
    var tSzene = T.tafel("Versuch");
    /* zwei Gruppen: Wellen (Licht braucht Zeit) und Strom erzeugen (Induktion) */
    tSzene.append(el("p", "tisch-klein feld-gruppe", "Wellen und Licht"));
    var wahlWelle = T.wahl(tSzene, SZENEN.filter(function (s) { return !M.hat(s.id); }), function (id) { ladeSzene(id); });
    tSzene.append(el("p", "tisch-klein feld-gruppe", "Strom erzeugen"));
    var wahlStrom = T.wahl(tSzene, SZENEN.filter(function (s) { return M.hat(s.id); }), function (id) { ladeSzene(id); });
    szenenWahl = { setze: function (id) { wahlWelle.setze(id); wahlStrom.setze(id); } };
    var SZENE_KLEIN = ["Ladungen, Magnete und Lämpchen lassen sich im Bild verschieben. Im Modell ist das Licht stark gebremst, damit du die Welle laufen siehst.",
      "Hier entsteht Strom aus Bewegung. Bei diesen Maschinen ist das Magnetfeld praktisch sofort überall, deshalb siehst du keine Welle."];
    var szeneKlein = el("p", "tisch-klein", SZENE_KLEIN[0]);
    tSzene.append(szeneKlein);

    var tBau = T.tafel("Baukasten");
    var bauReihe = el("div", "tisch-reihe");
    tBau.append(bauReihe);
    function setzeNeu(art) {
      var sorte = art === "plus" || art === "minus" ? "ladung" : art;
      var schon = sorte === "ladung" ? anzahl(["plus", "minus"]) : anzahl([art]);
      if (schon >= MAX[sorte]) {
        meldung(sorte === "ladung" ? "Mehr als sechs Ladungen passen nicht ins Bild." : sorte === "magnet" ? "Mehr als zwei Magnete passen nicht ins Bild." : "Mehr als drei Lämpchen passen nicht ins Bild.");
        return;
      }
      /* freien Platz suchen: ein paar feste Stellen der Reihe nach */
      var plaetze = [[0.5, 0.5], [0.3, 0.35], [0.7, 0.65], [0.7, 0.35], [0.3, 0.7], [0.5, 0.25], [0.5, 0.78], [0.15, 0.5], [0.85, 0.5]];
      var ziel = plaetze[0];
      for (var i = 0; i < plaetze.length; i++) {
        var px = plaetze[i][0] * T.b, py = plaetze[i][1] * T.h;
        var frei = koerper.every(function (K) { return Math.abs(K.x - px) > 70 || Math.abs(K.y - py) > 50; });
        if (frei) { ziel = plaetze[i]; break; }
      }
      var K = neuerKoerper(art, ziel[0] * T.b, ziel[1] * T.h);
      if (art === "lampe") beruhigeLampe(K);
      koerper.forEach(function (L) { if (L.art === "lampe") beruhigeLampe(L); });
      Z.gewaehlt = K;
      zeigeAuswahl();
    }
    function bauKnopf(text, art) {
      var b = el("button", "uni-wahl-knopf tisch-knopf", text);
      b.type = "button";
      b.addEventListener("click", function () { setzeNeu(art); });
      bauReihe.append(b);
    }
    bauKnopf("+ Ladung", "plus");
    bauKnopf("\u2212 Ladung", "minus");
    bauKnopf("Magnet", "magnet");
    bauKnopf("Lämpchen", "lampe");
    var wegReihe = el("div", "tisch-reihe");
    tBau.append(wegReihe);
    var wegKnopf = el("button", "uni-wahl-knopf tisch-knopf", "Gewähltes entfernen");
    wegKnopf.type = "button";
    wegKnopf.addEventListener("click", function () { if (Z.gewaehlt) entferne(Z.gewaehlt); });
    var leerKnopf = el("button", "uni-wahl-knopf tisch-knopf", "Alles leeren");
    leerKnopf.type = "button";
    leerKnopf.addEventListener("click", function () {
      koerper.length = 0; Z.gewaehlt = null; sammleQuellen(); zeigeAuswahl();
      T.titel("Freies Labor"); T.zeile(SZENEN_TEXT.frei[1]); szenenWahl.setze("frei"); Z.szene = "frei";
    });
    wegReihe.append(wegKnopf, leerKnopf);

    var tSchwing = T.tafel("Schütteln lassen");
    var autoSchalter = T.schalter(tSchwing, "Gewähltes schwingt von selbst", false, function (an) {
      if (istQuelle(Z.gewaehlt)) { Z.gewaehlt.auto = an; Z.angefasst = true; }
      else autoSchalter.setze(false);
    });
    var taktRegel = T.regel(tSchwing, "Takt", 0.5, 2, 0.1, Z.takt, function (v) { return zahl(v, 1) + " pro Sekunde"; }, function (v) { Z.takt = v; });
    T.schalter(tSchwing, "Zeitlupe", false, function (an) { Z.tempo = an ? 0.3 : 1; });
    T.schalter(tSchwing, "Feldlinien", true, function (an) { Z.linien = an; });
    T.schalter(tSchwing, "Welle einfärben", true, function (an) { Z.farbe = an; });

    M.tafeln();

    var tWelle = T.tafel("Deine Welle", "tisch-breit");
    var welleText = el("p", "tisch-aufgabe feld-welle");
    var welleKlein = el("p", "tisch-klein");
    var WELLE_KLEIN = welleKlein.textContent = "Zum Vergleich: Ein Radiosender schüttelt seine Elektronen rund 100 Millionen Mal pro Sekunde, das WLAN 2,4 Milliarden Mal. Für rotes Licht wären 430 Billionen Mal nötig.";
    tWelle.append(welleText, welleKlein);

    var tAufgaben = T.tafel("Aufgaben", "tisch-breit");
    AUFGABEN.forEach(function (A) {
      var p = el("p", "tisch-aufgabe");
      p.append(el("b", "", ""), document.createTextNode(A.text));
      aufgabenEl[A.id] = p;
      tAufgaben.append(p);
    });
    /* Je nach Versuch die passenden Tafeln und Aufgaben zeigen */
    function zeigeTafeln() {
      tBau.hidden = tSchwing.hidden = Z.sofort;
      tWelle.firstChild.textContent = Z.sofort ? "Messwerte" : "Deine Welle";
      szeneKlein.textContent = SZENE_KLEIN[Z.sofort ? 1 : 0];
      if (!Z.sofort) welleKlein.textContent = WELLE_KLEIN;
      AUFGABEN.forEach(function (A) { aufgabenEl[A.id].hidden = !!A.strom !== Z.sofort; });
      zeigeWelle();
    }

    /* kurze Meldung im Bild (Aufgabe geschafft, Baukasten voll) */
    var meldEl = el("p", "feld-meldung");
    meldEl.setAttribute("role", "status");
    meldEl.hidden = true;
    buehne.append(meldEl);
    var meldUhr = 0;
    function meldung(text) {
      meldEl.textContent = text; meldEl.hidden = false;
      clearTimeout(meldUhr);
      meldUhr = setTimeout(function () { meldEl.hidden = true; }, 2600);
    }

    function zeigeAuswahl() {
      var K = Z.gewaehlt;
      autoSchalter.setze(!!(K && K.auto));
      autoSchalter.disabled = !istQuelle(K);
      wegKnopf.disabled = !K;
    }
    function zeigeWelle() {
      if (Z.sofort) {
        var mt = M.text();
        if (welleText.textContent !== mt[0]) welleText.textContent = mt[0];
        if (welleKlein.textContent !== mt[1]) welleKlein.textContent = mt[1];
        return;
      }
      var f = 0, wer = "";
      var K = Z.gewaehlt;
      var hand = handTakt();
      if (hand > 0) { f = hand; wer = "Du schüttelst gerade etwa " + zahl(hand, 1) + "-mal pro Sekunde hin und her."; }
      else {
        var sender = koerper.filter(function (S) { return S.auto && istQuelle(S); });
        if (sender.length) { f = Z.takt; wer = "Der Sender schwingt " + zahl(f, 1) + "-mal pro Sekunde."; }
      }
      Z.handFrequenz = hand;
      if (f > 0) {
        var km = rund2(C_ECHT / f);
        welleText.textContent = wer + " Eine echte Welle mit diesem Takt wäre von Berg zu Berg rund " + tausender(km) + " km lang.";
      } else {
        welleText.textContent = K && K.art === "lampe"
          ? "Das Lämpchen leuchtet, sobald unter ihm die Farben wechseln, also eine Welle durchläuft."
          : "Schüttle eine Ladung oder einen Magneten gleichmäßig hin und her. Hier steht dann, wie lang deine Welle in Wirklichkeit wäre.";
      }
    }

    /* ===================== Vollbild ===================== */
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
      rahmen.classList.toggle("feld-voll", an);
      vollEcke.title = an ? "Vollbild beenden (Taste F)" : "Vollbild (Taste F)";
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.classList.toggle("an", an);
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ===================== Tasten ===================== */
    rahmen.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var k = ev.key, imBild = ev.target === buehne, K = Z.gewaehlt;
      if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      if (ev.target.tagName === "INPUT") return;
      if (k === "f" || k === "F") { vollbild(); ev.preventDefault(); return; }
      if (!imBild || !K) return;
      var weit = ev.shiftKey ? 60 : 24, dx = 0, dy = 0;
      if (k === "ArrowLeft") dx = -weit; else if (k === "ArrowRight") dx = weit;
      else if (k === "ArrowUp") dy = -weit; else if (k === "ArrowDown") dy = weit;
      if (dx || dy) {
        K.zx += dx; K.zy += dy; begrenze(K);
        if (K.art === "lampe") { K.x = K.zx; K.y = K.zy; }
        else if (Z.ruckZeit < 0) Z.ruckZeit = Z.zeit;
        Z.angefasst = true; ev.preventDefault();
      } else if (k === " " && istQuelle(K)) {
        K.auto = !K.auto; Z.angefasst = true; zeigeAuswahl(); ev.preventDefault();
      } else if (k === "Delete" || k === "Backspace") {
        entferne(K); ev.preventDefault();
      }
    });

    /* ===================== Ablauf ===================== */
    var altB = 0, altH = 0;
    function beiGroesse() {
      var b = T.b, h = T.h;
      Z.c = Math.max(160, Math.min(520, 0.28 * b));
      klein.width = Math.ceil(b / ZELLE); klein.height = Math.ceil(h / ZELLE);
      bild = kctx.createImageData(klein.width, klein.height);
      for (var p = 3; p < bild.data.length; p += 4) bild.data[p] = 255;
      /* Körper an ihrem Platz im Bild halten, das Gedächtnis beginnt neu */
      if (altB > 2 && altH > 2 && (altB !== b || altH !== h)) {
        koerper.forEach(function (K) {
          K.x *= b / altB; K.y *= h / altH;
          K.zx = K.x; K.zy = K.y; begrenze(K); K.x = K.zx; K.y = K.zy;
          ruheSetzen(K);
        });
        koerper.forEach(function (L) { if (L.art === "lampe") beruhigeLampe(L); });
        if (Z.sofort) M.ordne();
      }
      altB = b; altH = h;
    }
    var rest = 0, textZeit = 0, bildZeit = 0;
    function rechne(n) { for (var i = 0; i < n; i++) schritt(); }
    T.schleife(function (dt, zeit) {
      rest += dt * Z.tempo;
      var n = 0;
      while (rest >= DT && n < 4) { schritt(); rest -= DT; n++; }
      if (rest > DT) rest = 0;
      textZeit += dt;
      if (textZeit > 0.25) { textZeit = 0; pruefeAufgaben(); zeigeWelle(); }
      var t0 = performance.now();
      zeichne(zeit);
      /* Kommt das Gerät nicht nach, wird das Farbbild gröber und die Linien weniger */
      bildZeit += 0.1 * (performance.now() - t0 - bildZeit);
      if (bildZeit > 13 && ZELLE < 12) { ZELLE += 2; sparen = Math.min(4, sparen + 2); bildZeit = 6; beiGroesse(); }
    });
    T.beiGroesse = beiGroesse;

    beiGroesse();
    var wunsch = (location.hash || "").slice(1);
    ladeSzene(SZENEN.some(function (s) { return s.id === wunsch; }) ? wunsch : "ladung");
    buehne.setAttribute("aria-label", "Feld-Labor: Ladungen und Magnete mit ihren Feldlinien. Mit Maus oder Finger ziehen und schütteln. Tasten im Bild: Pfeiltasten rücken den gewählten Körper, Leertaste lässt ihn von selbst schwingen, Entf entfernt ihn, F für Vollbild.");
    buehne._feld = { z: Z, koerper: koerper, rechne: rechne, feld: function (x, y) { feld(x, y); return { ex: fEx, ey: fEy, bx: fBx, by: fBy, w: fW }; },
      ladeSzene: ladeSzene, setzeNeu: setzeNeu, vollbild: vollbild, pruefeAufgaben: pruefeAufgaben, zeigeWelle: zeigeWelle, handTakt: handTakt,
      quellen: function () { return quellen; }, zeichne: zeichne, N: N, DT: DT, maschinen: M };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buehne = document.querySelector('.uni-buehne[data-universum="feld-labor"]');
    if (buehne && window.Tisch) baue(buehne);
  });
})();
