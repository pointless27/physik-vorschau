/* =========================================================================
   MODELL kosmosDehnung (Themenseite themen/astrophysik/kosmologie.html)
   Zeitraffer der Expansion: Klick auf eine Galaxie = dorthin umziehen,
   alle Pfeile zeigen danach vom neuen Zuhause weg. Eine Galaxie schickt
   Licht, dessen Welle unterwegs gedehnt wird.

   PHYSIK (flaches Universum aus Materie und Dunkler Energie):
     H0 = 67,7 km/s/Mpc, Materie 0,31, Dunkle Energie 0,69
     a(t) = (0,31/0,69)^(1/3) · sinh^(2/3)(1,5 · √0,69 · H0 · t)
     (a = 1 heute, bei t0 = 13,80 Milliarden Jahren)
     Entfernung D = a · (mitbewegte Entfernung), Tempo v = H(t) · D
     Licht: mitbewegte Reststrecke = ∫ c dt / a von t bis t0
     Wellenlänge wächst wie a.
   Einheiten im Code: Zeit in Milliarden Jahren (Mrd. J.), Längen in
   Milliarden Lichtjahren (Mrd. Lj). Darin ist c = 1.
   Nachgerechnet in Python (Schritt „kosmologie“ in _doku/stand.md).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      leinwand = I.leinwand, farbe = I.farbe, rgba = I.rgba, mische = I.mische,
      wenigBewegung = I.wenigBewegung;

  var MATERIE = 0.31, DUNKEL = 0.69;
  var H0 = 1 / 14.443;                    // 67,7 km/s/Mpc in 1/Mrd. J.
  var C_KMS = 299792.458;
  var T_START = 0.5, T_ENDE = 30;
  var WELLE_START = 450;                  // nm, blau

  function groesse(t) {                   // a(t), heute = 1
    return Math.pow(MATERIE / DUNKEL, 1 / 3) *
      Math.pow(Math.sinh(1.5 * Math.sqrt(DUNKEL) * H0 * t), 2 / 3);
  }
  function zeitBei(a) {                   // Umkehrung von a(t)
    return Math.asinh(Math.pow(a, 1.5) * Math.sqrt(DUNKEL / MATERIE)) /
      (1.5 * Math.sqrt(DUNKEL) * H0);
  }
  function hubble(a) {                    // H in 1/Mrd. J.
    return H0 * Math.sqrt(MATERIE / (a * a * a) + DUNKEL);
  }
  var T_HEUTE = zeitBei(1);
  var T_WENDE = zeitBei(Math.pow(MATERIE / DUNKEL / 2, 1 / 3));      // ab hier wird die Expansion schneller

  /* Tabelle: mitbewegte Strecke, die Licht von t bis heute zurücklegt.
     Schrittweite 0,01 Mrd. J., Mittelpunktsregel, von heute rückwärts. */
  var DT = 0.01, strecken = [0];
  for (var n = 1; T_HEUTE - n * DT > 0.3; n++) {
    strecken[n] = strecken[n - 1] + DT / groesse(T_HEUTE - (n - 0.5) * DT);
  }
  function lichtRest(t) {
    var x = (T_HEUTE - t) / DT;
    if (x <= 0) return 0;
    var i = Math.min(Math.floor(x), strecken.length - 2);
    return strecken[i] + (strecken[i + 1] - strecken[i]) * (x - i);
  }
  function startZeit(strecke) {           // Wann muss Licht los, um heute da zu sein?
    var i = 0;
    while (i < strecken.length - 1 && strecken[i] < strecke) i++;
    return T_HEUTE - i * DT;
  }

  /* Galaxien: Gitter mit 2 Mrd. Lj Maschenweite, jede aus ihrem Platz
     gerückt. Die Lage folgt allein aus der Gitternummer, deshalb ist das
     Feld endlos und sieht nach jedem Umzug gleich aus. */
  var MASCHE = 2;
  function streu(i, j, k) {               // feste „Zufallszahl“ zwischen 0 und 1
    var x = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function ort(i, j) {
    return {
      i: i, j: j,
      x: (i + (streu(i, j, 1) - 0.5) * 0.75) * MASCHE,
      y: (j + (streu(i, j, 2) - 0.5) * 0.75) * MASCHE
    };
  }

  function lichtFarbe(nm) {               // sichtbares Licht 400 bis 700 nm
    var stufen = [[400, 1], [450, 2], [490, 3], [520, 4], [575, 5], [600, 6], [650, 7], [700, 8]];
    if (nm <= 400) return farbe("spektrum-1");
    for (var i = 1; i < stufen.length; i++) {
      if (nm <= stufen[i][0]) {
        var u = (nm - stufen[i - 1][0]) / (stufen[i][0] - stufen[i - 1][0]);
        return mische(farbe("spektrum-" + stufen[i - 1][1]), farbe("spektrum-" + stufen[i][1]), u);
      }
    }
    return farbe("spektrum-8");
  }
  function farbWort(nm) {
    return nm < 480 ? "blau" : nm < 505 ? "blaugrün" : nm < 560 ? "grün" : nm < 588 ? "gelb"
      : nm < 625 ? "orange" : nm < 740 ? "rot" : "infrarot";
  }

  function kosmosDehnung(fig) {
    var ursprung = ort(0, 0);
    var z = { t: T_HEUTE, spielt: false, zuhause: ursprung, kx: ursprung.x, ky: ursprung.y,
              umzug: null, umzuege: 0, quelle: null, start: 0 };
    var teil = geruest(fig), bilder = {};

    var bild = leinwand(teil.buehne, "kd-buehne",
      "Galaxienfeld von oben. Pfeile zeigen, wie sich jede Galaxie von deinem Zuhause entfernt.",
      function (b) { return b < 560 ? Math.round(b * 1.05) : begrenze(b * 0.58, 340, 520); },
      function () { bilder = {}; malen(); });
    bild.canvas.style.cursor = "pointer";

    var zeit = regler(teil.regler, {
      name: "Zeit seit dem Urknall", min: T_START, max: T_ENDE, schritt: 0.1, wert: T_HEUTE,
      anzeige: function (t) { return zahl(t, 1) + " Mrd. Jahre"; }
    }, function (t) { z.spielt = false; z.t = Math.abs(t - T_HEUTE) < 0.06 ? T_HEUTE : t; anzeigen(); malen(); });

    var los = knopf(teil.knoepfe, "▶ Von vorn abspielen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.t === T_HEUTE && !z.weiter || z.t >= T_ENDE) z.t = T_START;
      z.weiter = false;
      z.ziel = z.t < T_HEUTE ? T_HEUTE : T_ENDE;
      if (wenigBewegung) { z.t = z.ziel; z.weiter = z.t === T_HEUTE; anzeigen(); malen(); return; }
      z.spielt = true; starte();
      anzeigen();
    });
    knopf(teil.knoepfe, "In eine andere Galaxie umziehen", null, function () {
      var wahl = sichtbare().filter(function (g) {
        return g !== z.zuhause && !(g.i === z.zuhause.i && g.j === z.zuhause.j) &&
          Math.abs(g.sx - bild.b / 2) < bild.b * 0.42 && Math.abs(g.sy - bild.h / 2) < bild.h * 0.42;
      });
      if (wahl.length) umziehen(wahl[Math.floor(Math.random() * wahl.length)]);
    });
    knopf(teil.knoepfe, "Zurück zu heute", null, function () {
      z.t = T_HEUTE; z.spielt = false; z.weiter = false; anzeigen(); malen();
    });

    var werte = werteLeiste(teil.bedienung, [["a", "Abstände im Vergleich zu heute"],
      ["d", "Entfernung der Lichtquelle"], ["v", "ihr Tempo von dir weg"], ["w", "Wellenlänge ihres Lichts"]]);

    
    function waehleQuelle() {
      var h = z.zuhause, best = null, guete = 1e9;
      for (var i = h.i - 4; i <= h.i + 4; i++) {
        for (var j = h.j - 1; j <= h.j + 1; j++) {
          var g = ort(i, j), dx = g.x - h.x, dy = g.y - h.y;
          var q = Math.abs(Math.abs(dx) - 5.1) + Math.abs(dy) * 0.3 + (dx < 0 ? 0.4 : 0);
          if (q < guete) { guete = q; best = g; }
        }
      }
      best.weit = Math.hypot(best.x - h.x, best.y - h.y);
      z.quelle = best;
      z.start = startZeit(best.weit);
    }

    function umziehen(g) {
      z.umzuege++;
      z.umzug = { vx: z.kx, vy: z.ky, u: 0 };
      z.zuhause = ort(g.i, g.j);
      waehleQuelle();
      if (wenigBewegung) { z.umzug = null; z.kx = z.zuhause.x; z.ky = z.zuhause.y; anzeigen(); malen(); return; }
      anzeigen(); starte();
    }

    bild.canvas.addEventListener("click", function (e) {
      var r = bild.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var best = null, abstand = 26;
      sichtbare().forEach(function (g) {
        var d = Math.hypot(g.sx - x, g.sy - y);
        if (d < abstand) { abstand = d; best = g; }
      });
      if (best && !(best.i === z.zuhause.i && best.j === z.zuhause.j)) umziehen(best);
    });

    function massstab() { return bild.b / (bild.b < 560 ? 13.2 : 14); }   // Pixel je Mrd. Lj

    function sichtbare() {
      var a = groesse(z.t), s = massstab() * a, liste = [];
      var hx = (bild.b / 2 + 16) / s, hy = (bild.h / 2 + 16) / s;
      for (var i = Math.floor((z.kx - hx) / MASCHE) - 1; i <= (z.kx + hx) / MASCHE + 1; i++) {
        for (var j = Math.floor((z.ky - hy) / MASCHE) - 1; j <= (z.ky + hy) / MASCHE + 1; j++) {
          var g = ort(i, j);
          if (Math.abs(g.x - z.kx) > hx || Math.abs(g.y - z.ky) > hy) continue;
          g.sx = bild.b / 2 + (g.x - z.kx) * s;
          g.sy = bild.h / 2 + (g.y - z.ky) * s;
          liste.push(g);
        }
      }
      return liste;
    }

    var laeuft = false, letzte = null;
    function starte() { if (!laeuft) { laeuft = true; letzte = null; requestAnimationFrame(takt); } }
    function takt(j) {
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      if (z.umzug) {
        z.umzug.u = Math.min(1, z.umzug.u + dt / 0.9);
        var w = z.umzug.u * z.umzug.u * (3 - 2 * z.umzug.u);
        z.kx = z.umzug.vx + (z.zuhause.x - z.umzug.vx) * w;
        z.ky = z.umzug.vy + (z.zuhause.y - z.umzug.vy) * w;
        if (z.umzug.u >= 1) z.umzug = null;
      } else if (z.spielt) {
        z.t = Math.min(z.ziel, z.t + dt * (z.t < T_HEUTE ? 1.3 : 2.2));
        if (z.t >= z.ziel) { z.spielt = false; z.weiter = z.t === T_HEUTE; }
      }
      anzeigen(); malen();
      laeuft = z.spielt || !!z.umzug;
      if (laeuft) requestAnimationFrame(takt);
    }

    function anzeigen() {
      var a = groesse(z.t), heute = z.t === T_HEUTE;
      los.textContent = z.spielt ? "❚❚ Anhalten" : heute && z.weiter ? "▶ Weiter in die Zukunft"
        : heute || z.t >= T_ENDE ? "▶ Von vorn abspielen" : "▶ Abspielen";
      zeit.setze(z.t);
      var weit = a * z.quelle.weit, aStart = groesse(z.start);
      werte.a.textContent = a < 1.995 ? zahl(a * 100, 0) + " %" : zahl(a, 1) + "-fach";
      werte.d.textContent = zahl(weit, 1) + " Mrd. Lj";
      werte.v.textContent = tausender(Math.round(hubble(a) * weit * C_KMS / 1000) * 1000) + " km/s";
      var nm = WELLE_START * a / aStart;
      werte.w.textContent = z.t < z.start ? "noch nicht unterwegs"
        : z.t > T_HEUTE ? "angekommen" : zahl(nm, 0) + " nm, " + farbWort(nm);
      var satz;
      if (heute && z.weiter) {
        satz = "Heute: Das Licht ist da. Es flog blau los und kommt " + farbWort(nm) + " an, denn unterwegs sind alle Abstände auf das " +
          zahl(1 / aStart, 2) + "-Fache gewachsen. Die Galaxie ist jetzt weiter weg als beim Start des Lichts.";
      } else if (heute) {
        satz = z.umzuege === 0 ? "Heute. Alle Pfeile zeigen von dir weg. Klick auf eine andere Galaxie: Bist du wirklich die Mitte?"
          : "Umgezogen, und wieder zeigen alle Pfeile von dir weg. Auch von deiner alten Heimat aus gesehen war das so.";
      } else if (z.t < 1.5) {
        satz = "Kurz nach dem Anfang: Alles ist dicht gedrängt, und zwar überall. Es gibt keine Stelle, an der die Expansion begonnen hat.";
      } else if (z.t < z.start) {
        satz = "Die Abstände wachsen, die Galaxien selbst nicht. " + (z.t < T_WENDE ? "Die Materie bremst die Expansion."
          : "Seit dem Wendepunkt überwiegt die Dunkle Energie, die Expansion wird wieder schneller.");
      } else if (z.t < T_HEUTE) {
        satz = "Vor " + zahl(T_HEUTE - z.start, 1) + " Milliarden Jahren ist das Licht losgeflogen. Seine Welle wird mitgedehnt und dabei röter.";
      } else if (z.t < T_ENDE) {
        satz = "Zukunft: Die Dunkle Energie beschleunigt die Expansion, die Nachbarn verschwinden aus dem Bild.";
      } else {
        satz = "30 Milliarden Jahre nach dem Urknall: In diesem Ausschnitt ist fast niemand mehr übrig.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    /* Galaxienbildchen einmal vorzeichnen (spart Zeit bei 2000 Stück) */
    function galaxie(art) {
      if (bilder[art]) return bilder[art];
      var k = document.createElement("canvas"), g = 3, r = 13;
      k.width = k.height = 2 * r * g;
      var c = k.getContext("2d");
      c.scale(g, g); c.translate(r, r);
      var f = farbe(["hr-a", "hr-g", "hr-k", "hr-f"][art % 4]);
      c.rotate(art * 0.7);
      c.scale(1, art % 3 === 0 ? 0.9 : 0.5);
      var v = c.createRadialGradient(0, 0, 0, 0, 0, r - 1);
      v.addColorStop(0, rgba(f, 1)); v.addColorStop(0.2, rgba(f, 0.65));
      v.addColorStop(0.55, rgba(f, 0.18)); v.addColorStop(1, rgba(f, 0));
      c.fillStyle = v;
      c.beginPath(); c.arc(0, 0, r - 1, 0, 2 * Math.PI); c.fill();
      if (art % 3 !== 1) {                // zwei Spiralarme
        c.strokeStyle = rgba(f, 0.75); c.lineWidth = 1.1;
        for (var arm = 0; arm < 2; arm++) {
          c.beginPath();
          for (var w = 0; w <= 3.6; w += 0.2) {
            var q = 1.6 + w * 1.9, p = w + arm * Math.PI;
            c[w === 0 ? "moveTo" : "lineTo"](q * Math.cos(p), q * Math.sin(p));
          }
          c.stroke();
        }
      }
      bilder[art] = k;
      return k;
    }

    function schild(c, satz, x, y, f, anker) {
      c.font = "600 12px Inter, sans-serif";
      c.textAlign = anker || "center";
      c.lineWidth = 4; c.lineJoin = "round";
      c.strokeStyle = rgba(farbe("hr-himmel"), 0.9);
      c.strokeText(satz, x, y);
      c.fillStyle = rgba(f); c.fillText(satz, x, y);
      c.textAlign = "left";
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, a = groesse(z.t), s = massstab();
      var mx = b / 2, my = h / 2;
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var liste = sichtbare(), H = hubble(a);

      /* Pfeile: Weg in der nächsten Milliarde Jahre, v · 1 Mrd. J. */
      var kraft = begrenze((a - 0.3) / 0.2, 0, 1);
      if (kraft > 0) {
        c.strokeStyle = c.fillStyle = rgba(farbe("hr-spur-glanz"), 0.9 * kraft);
        c.lineWidth = 1.6;
        liste.forEach(function (g) {
          var dx = g.sx - mx, dy = g.sy - my, d = Math.hypot(dx, dy), l = d * H;
          if (d < 4 || l < (b < 560 ? 5 : 3)) return;
          var ux = dx / d, uy = dy / d, x0 = g.sx + ux * 9, y0 = g.sy + uy * 9;
          var sp = Math.min(5, l);                                       // Länge der Spitze, zählt zur Pfeillänge
          var x1 = x0 + ux * (l - sp), y1 = y0 + uy * (l - sp);
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
          c.beginPath(); c.moveTo(x1 + ux * sp, y1 + uy * sp);
          c.lineTo(x1 - uy * 3, y1 + ux * 3); c.lineTo(x1 + uy * 3, y1 - ux * 3); c.fill();
        });
      }

      var gross = b < 560 ? 20 : 26;
      liste.forEach(function (g) {
        c.drawImage(galaxie(Math.floor(streu(g.i, g.j, 3) * 12)), g.sx - gross / 2, g.sy - gross / 2, gross, gross);
      });

      
      var qx = mx + (z.quelle.x - z.kx) * s * a, qy = my + (z.quelle.y - z.ky) * s * a;
      var zx = mx + (z.zuhause.x - z.kx) * s * a, zy = my + (z.zuhause.y - z.ky) * s * a;
      var gelb = farbe("hr-titel");
      if (a > 0.25) {
        c.strokeStyle = rgba(gelb, 0.9); c.lineWidth = 1.5;
        c.beginPath(); c.arc(qx, qy, 15, 0, 2 * Math.PI); c.stroke();
        if (qx < b - 4 && qx > 4) {
          schild(c, "Lichtquelle", begrenze(qx, 38, b - 38), qy - 21, gelb);
        }
      }
      if (z.t >= z.start && z.t <= T_HEUTE && !z.umzug) {
        var dehn = a / groesse(z.start), f = lichtFarbe(WELLE_START * dehn);
        var dx = zx - qx, dy = zy - qy, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
        var kopf = d - lichtRest(z.t) * s * a;
        var lang = 72 * dehn, welle = 16 * dehn, hoch = 8;
        c.setLineDash([2, 5]); c.strokeStyle = rgba(farbe("hr-text-schwach"), 0.7); c.lineWidth = 1;
        c.beginPath(); c.moveTo(qx, qy); c.lineTo(zx, zy); c.stroke(); c.setLineDash([]);
        c.save(); c.translate(qx, qy); c.rotate(Math.atan2(uy, ux));
        [[7, 0.22], [2.6, 1]].forEach(function (st) {     // Schein, dann Linie
          c.lineWidth = st[0]; c.strokeStyle = rgba(f, st[1]);
          c.beginPath();
          var erst = true;
          for (var x = Math.max(0, kopf - lang); x <= kopf; x += 0.7) {
            var r = kopf - x, huelle = Math.sin(Math.PI * begrenze(r / lang, 0, 1));
            var y = hoch * Math.sqrt(huelle) * Math.sin(2 * Math.PI * r / welle);
            c[erst ? "moveTo" : "lineTo"](x, y); erst = false;
          }
          c.stroke();
        });
        c.restore();
      }

      /* Zuhause */
      c.strokeStyle = rgba(farbe("hr-spur")); c.lineWidth = 2;
      c.beginPath(); c.arc(zx, zy, 15, 0, 2 * Math.PI); c.stroke();
      schild(c, "Du bist hier", zx, zy + 31, farbe("hr-spur"));
      if (z.umzuege && (z.zuhause.i || z.zuhause.j) && a > 0.25) {
        var ax = mx + (ursprung.x - z.kx) * s * a, ay = my + (ursprung.y - z.ky) * s * a;
        if (ax > 40 && ax < b - 40 && ay > 20 && ay < h - 40) {
          schild(c, "Milchstraße", ax, ay + 24, farbe("hr-text-schwach"));
        }
      }

      /* Maßstab und Zeit */
      var breite = 2 * s;
      c.fillStyle = rgba(farbe("hr-himmel"), 0.8);
      c.fillRect(6, h - 40, Math.max(breite, 118) + 16, 34);
      c.strokeStyle = rgba(farbe("hr-text")); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(14, h - 14); c.lineTo(14 + breite, h - 14);
      c.moveTo(14, h - 18); c.lineTo(14, h - 10); c.moveTo(14 + breite, h - 18); c.lineTo(14 + breite, h - 10); c.stroke();
      c.fillStyle = rgba(farbe("hr-text")); c.font = "12px Inter, sans-serif";
      c.fillText("2 Mrd. Lichtjahre", 14, h - 24);
      var uhr = z.t === T_HEUTE ? "heute" : z.t < T_HEUTE
        ? "vor " + zahl(T_HEUTE - z.t, 1) + " Mrd. Jahren" : "in " + zahl(z.t - T_HEUTE, 1) + " Mrd. Jahren";
      schild(c, uhr, 14, 22, farbe("hr-text"), "left");
    }

    waehleQuelle();
    anzeigen(); malen();
  }

  I.modell("kosmosDehnung", kosmosDehnung);
})(window.Interaktiv);
