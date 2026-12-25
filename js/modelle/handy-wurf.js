/* =========================================================================
   MODELL „handyWurf“ (themen/alltag/handy-wurf.html)

   Ein Handy dreht sich kräftefrei im Raum. Gewählt werden die Drehung
   (Pirouette, Salto, Frisbee) und der Kippfehler beim Abwurf.

   PHYSIK (alles wie im Rechenkasten der Seite)
   - Handy als Quader 158,4 × 78,1 × 7,5 mm, 202 g. Hauptträgheitsmomente:
     Breite (x) 4,23, Länge (y) 1,04, Bildschirm-Achse (z) 5,25 · 10⁻⁴ kg m².
   - Eulersche Kreiselgleichungen ohne Drehmoment:
       Iₓ·ω̇ₓ = (I_y − I_z)·ω_y·ω_z   (und zyklisch weiter),
     gelöst mit Runge-Kutta (Schritt 0,5 ms). Die Lage im Raum wird mit der
     jeweils aktuellen Drehachse Schritt für Schritt weitergedreht.
   - Drehtempo 17 pro Sekunde (2,7 Umdrehungen/s), wie in den Messungen von
     Wheatland u. a., „The mobile phone as a free-rotation laboratory“ (2021).
   - Kippfehler = Winkel zwischen der gewählten Handy-Achse und dem
     Drehimpuls. Der Drehimpuls behält im Raum seine Richtung (rote Linie).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, leinwand = I.leinwand, farbe = I.farbe,
      rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  var TRAEGHEIT = [4.23e-4, 1.04e-4, 5.25e-4];  // kg m²: Breite, Länge, Bildschirm-Achse
  var HALB = [0.03905, 0.0792, 0.00375];        // halbe Kantenlängen in m
  var TEMPO = 17;                               // 1/s
  var T_ENDE = 3, SCHRITT = 5e-4, JEDER = 4;    // s; gespeichert wird alle 2 ms
  var FLUG = 0.5;                               // s, Wurf von 30 cm Höhe
  var ZEITLUPE = 6;

  /* Drehungen: Achse im Handy, Achse im Raum, Startlage (Spalten = Handy-Achsen) */
  var DREHUNGEN = [
    { name: "Pirouette", achse: 1, raum: [0, 0, 1], lage: [1, 0, 0, 0, 0, -1, 0, 1, 0] },
    { name: "Salto", achse: 0, raum: [1, 0, 0], lage: [1, 0, 0, 0, 1, 0, 0, 0, 1] },
    { name: "Frisbee", achse: 2, raum: [0, 0, 1], lage: [1, 0, 0, 0, 1, 0, 0, 0, 1] }
  ];
  var FEHLER = [0, 0.01, 1, 5];                 // Grad

  /* ---------- kleine Vektor- und Matrixhelfer (Matrix zeilenweise, 9 Zahlen) */
  function punkt(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function einheit(a) { var n = Math.sqrt(punkt(a, a)); return [a[0] / n, a[1] / n, a[2] / n]; }
  function mal(m, v) {
    return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
            m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
            m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  }
  function produkt(a, b) {
    var c = [], i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
      c.push(a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j]);
    }
    return c;
  }
  /* Drehung um die Achse u (Einheitsvektor) mit dem Winkel w */
  function drehung(u, w) {
    var c = Math.cos(w), s = Math.sin(w), k = 1 - c;
    return [c + u[0] * u[0] * k, u[0] * u[1] * k - u[2] * s, u[0] * u[2] * k + u[1] * s,
            u[1] * u[0] * k + u[2] * s, c + u[1] * u[1] * k, u[1] * u[2] * k - u[0] * s,
            u[2] * u[0] * k - u[1] * s, u[2] * u[1] * k + u[0] * s, c + u[2] * u[2] * k];
  }

  /* ---------- Bewegung einmal ganz ausrechnen */
  function ableitung(w) {
    var J = TRAEGHEIT;
    return [(J[1] - J[2]) * w[1] * w[2] / J[0],
            (J[2] - J[0]) * w[2] * w[0] / J[1],
            (J[0] - J[1]) * w[0] * w[1] / J[2]];
  }
  function plus(a, b, f) { return [a[0] + f * b[0], a[1] + f * b[1], a[2] + f * b[2]]; }

  function rechne(d, fehlerGrad) {
    var J = TRAEGHEIT, n = d.achse, e = fehlerGrad * Math.PI / 180;
    // Richtung des Drehimpulses, gesehen vom Handy: um e gegen die Achse gekippt
    var l = [0, 0, 0], quer = Math.sin(e) / Math.SQRT2;
    l[n] = Math.cos(e); l[(n + 1) % 3] = quer; l[(n + 2) % 3] = quer;
    var betrag = J[n] * TEMPO;
    var w = [betrag * l[0] / J[0], betrag * l[1] / J[1], betrag * l[2] / J[2]];

    // Startlage so nachdrehen, dass der Drehimpuls genau in die Raumrichtung zeigt
    var R = d.lage.slice(), jetzt = mal(R, l), achse = kreuz(jetzt, d.raum);
    var sinus = Math.sqrt(punkt(achse, achse));
    if (sinus > 1e-12) R = produkt(drehung(einheit(achse), Math.asin(sinus)), R);

    var bahn = [], umschwuenge = [], groesster = 0, h = SCHRITT, vorher = w[n];
    var schritte = Math.round(T_ENDE / h);
    for (var i = 0; i <= schritte; i++) {
      if (i % JEDER === 0) {
        var kipp = Math.acos(begrenze(J[n] * w[n] / betrag, -1, 1)) * 180 / Math.PI;
        groesster = Math.max(groesster, kipp);
        bahn.push({ R: R, kipp: kipp });
      }
      var k1 = ableitung(w), k2 = ableitung(plus(w, k1, h / 2)),
          k3 = ableitung(plus(w, k2, h / 2)), k4 = ableitung(plus(w, k3, h));
      var mitte = plus(w, k2, h / 2), tempo = Math.sqrt(punkt(mitte, mitte));
      R = produkt(R, drehung(einheit(mitte), tempo * h));
      w = [0, 1, 2].map(function (j) {
        return w[j] + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]);
      });
      if (w[n] * vorher < 0) umschwuenge.push((i + 1) * h);
      vorher = w[n];
    }
    return { bahn: bahn, umschwuenge: umschwuenge, groesster: groesster };
  }

  /* ---------- Handy zeichnen */
  function abgerundet(b, h, r, z) {
    var P = [], ecken = [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]];
    ecken.forEach(function (q) {
      for (var i = 0; i <= 5; i++) {
        var w = (q[2] + 18 * i) * Math.PI / 180;
        P.push([q[0] * (b - r) + r * Math.cos(w), q[1] * (h - r) + r * Math.sin(w), z]);
      }
    });
    return P;
  }
  function rechteck(x, y, b, h, z) {
    return [[x - b, y - h, z], [x + b, y - h, z], [x + b, y + h, z], [x - b, y + h, z]];
  }
  function ring(x, y, r, z) {
    var P = [];
    for (var i = 0; i < 18; i++) P.push([x + r * Math.cos(i * Math.PI / 9), y + r * Math.sin(i * Math.PI / 9), z]);
    return P;
  }
  var VORN = abgerundet(HALB[0], HALB[1], 0.012, HALB[2]),
      HINTEN = abgerundet(HALB[0], HALB[1], 0.012, -HALB[2]),
      SCHIRM = abgerundet(HALB[0] - 0.004, HALB[1] - 0.004, 0.009, HALB[2]),
      KACHELN = [], KAMERAS = [[0.022, 0.062], [0.022, 0.042], [0.006, 0.052]].map(function (k) {
        return ring(k[0], k[1], 0.0078, -HALB[2]);
      });
  (function () {
    for (var z = 0; z < 4; z++) for (var s = 0; s < 4; s++) {
      KACHELN.push(rechteck(-0.0252 + 0.0168 * s, 0.052 - 0.0185 * z, 0.0056, 0.0056, HALB[2]));
    }
    KACHELN.push(rechteck(0, -0.062, 0.0308, 0.0075, HALB[2]));
  })();

  /* Blickrichtung (vom Handy zur Kamera), rechts und oben im Bild */
  var BLICK = einheit([0.45, -1, 0.5]),
      RECHTS = einheit(kreuz([0, 0, 1], BLICK)),
      OBEN = kreuz(BLICK, RECHTS),
      LICHT = einheit([-0.3, -0.7, 1]);

  function handyWurf(fig) {
    var z = { drehung: 1, fehler: 2, t: 0, spielt: false }, lauf;
    var teil = geruest(fig);

    var wahlD = auswahl(teil.bedienung, "Drehung:", "Drehung wählen",
      DREHUNGEN.map(function (d) { return d.name; }),
      function (i) { z.drehung = i; markiere(wahlD, i); neu(); });
    markiere(wahlD, z.drehung);
    var wahlF = auswahl(teil.bedienung, "Fehler beim Abwurf:", "Kippfehler beim Abwurf wählen",
      ["perfekt", "0,01°", "1°", "5°"],
      function (i) { z.fehler = i; markiere(wahlF, i); neu(); });
    markiere(wahlF, z.fehler);

    var bild = leinwand(teil.buehne, "hw-buehne",
      "Drehendes Handy in der Schwerelosigkeit, darunter die Kurve, wie weit es gekippt ist",
      function (b) { return b < 560 ? Math.round(b * 1.2) : begrenze(b * 0.66, 400, 540); },
      function () { malen(); });

    var zeit = regler(teil.regler, {
      name: "Zeit seit dem Abwurf", min: 0, max: T_ENDE, schritt: 0.01, wert: 0,
      anzeige: function (w) { return zahl(w, 2) + " s"; }
    }, function (w) { z.t = w; z.spielt = false; anzeigen(); malen(); });

    var los = knopf(teil.knoepfe, "▶ Abwerfen", "haupt", function () {
      if (z.spielt) { z.spielt = false; anzeigen(); return; }
      if (z.t >= T_ENDE) z.t = 0;
      if (wenigBewegung) { z.t = T_ENDE; anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { z.t = 0; z.spielt = false; anzeigen(); malen(); });

    var werte = werteLeiste(teil.bedienung, [["kipp", "Gerade gekippt um"],
      ["zahl", "Umschwünge bisher"], ["erster", "Erster Umschwung nach"]]);

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      z.t = Math.min(T_ENDE, z.t + dt / ZEITLUPE);
      if (z.t >= T_ENDE) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    /* Neue Auswahl: Bewegung ausrechnen und von vorn beginnen */
    function neu() {
      lauf = rechne(DREHUNGEN[z.drehung], FEHLER[z.fehler]);
      z.t = 0; z.spielt = false;
      anzeigen(); malen();
    }

    function stelle() {
      return lauf.bahn[Math.min(lauf.bahn.length - 1, Math.round(z.t / (SCHRITT * JEDER)))];
    }

    function satz(kipp, anzahl) {
      if (z.t === 0) return "Drück auf „Abwerfen“ oder zieh am Zeit-Regler.";
      if (z.fehler === 0) return "Perfekt geworfen: Nichts kippt, bei keiner der drei Drehungen. So genau wirft nur ein Computer.";
      if (z.drehung !== 1) {
        return "Diese Drehung ist stabil. Das Handy eiert, kippt aber nie weiter als " +
          zahl(lauf.groesster, lauf.groesster < 0.1 ? 2 : lauf.groesster < 9.95 ? 1 : 0) + "°.";
      }
      if (z.t >= T_ENDE) {
        return "In drei Sekunden ist es " + (lauf.umschwuenge.length === 1 ? "einmal" : lauf.umschwuenge.length + "-mal") +
          " umgeschlagen, ohne dass es jemand berührt hat.";
      }
      if (kipp > 20 && kipp < 160) return "Umschwung! Das Handy macht gerade eine halbe Schraube.";
      if (anzahl === 0) {
        return z.t > FLUG ? "Ein normaler Wurf wäre schon vorbei und hätte geklappt. Der Fehler wächst trotzdem weiter."
          : "Noch sieht der Salto sauber aus. Der Fehler wächst aber schon.";
      }
      return anzahl % 2 ? "Das Handy liegt jetzt andersherum in der Drehung. Der nächste Umschwung bahnt sich an."
        : "Es liegt wieder wie beim Abwurf in der Drehung. Der nächste Umschwung bahnt sich an.";
    }

    function anzeigen() {
      var kipp = stelle().kipp;
      var bisher = lauf.umschwuenge.filter(function (u) { return u <= z.t; });
      los.textContent = z.spielt ? "❚❚ Anhalten" : "▶ Abwerfen";
      zeit.setze(z.t);
      werte.kipp.textContent = zahl(kipp, kipp > 0 && kipp < 0.1 ? 2 : (kipp < 9.95 ? 1 : 0)) + "°";
      werte.zahl.textContent = String(bisher.length);
      werte.erster.textContent = bisher.length ? zahl(bisher[0], 2) + " s" : "noch keiner";
      var s = satz(kipp, bisher.length);
      if (teil.status.textContent !== s) teil.status.textContent = s;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      if (!lauf || !b) return;
      var unten = b < 560 ? 118 : 136, hoch = h - unten;
      var mx = b / 2, my = hoch / 2 + 4, k = Math.min(hoch / 0.235, b / 0.29);
      var d = DREHUNGEN[z.drehung], R = stelle().R;

      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var wuerfel = zufall(41);
      for (var i = 0; i < 70; i++) {
        c.fillStyle = rgba(farbe("hr-text"), 0.12 + 0.35 * wuerfel());
        c.fillRect(wuerfel() * b, wuerfel() * hoch, 1.3, 1.3);
      }

      function p(v) { return [mx + k * punkt(v, RECHTS), my - k * punkt(v, OBEN)]; }
      function strecke(v, w, f, breite, muster) {
        var a = p(v), e = p(w);
        c.strokeStyle = f; c.lineWidth = breite; c.lineCap = "round";
        c.setLineDash(muster || []);
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke();
        c.setLineDash([]);
      }
      function vieleck(P, f, rand) {
        c.beginPath();
        P.forEach(function (v, i) {
          var q = p(mal(R, v));
          if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]);
        });
        c.closePath();
        if (f) { c.fillStyle = f; c.fill(); }
        if (rand) { c.strokeStyle = rand; c.lineWidth = 1; c.stroke(); }
      }
      function skaliert(v, f) { return [v[0] * f, v[1] * f, v[2] * f]; }

      /* Achsen: rot = feste Richtung im Raum, hell = Achse im Handy.
         Erst die Hälfte hinter dem Handy, nach dem Handy die vordere. */
      var fest = d.raum, eigen = [R[d.achse], R[3 + d.achse], R[6 + d.achse]];
      var rot = rgba(farbe("hr-m")), hell = rgba(farbe("hr-spur-glanz"));
      /* Abstand vom Mittelpunkt, in dem die Richtung v aus dem Handy austritt */
      function austritt(v) {
        var weit = 1;
        for (var a = 0; a < 3; a++) {
          var anteil = Math.abs(v[0] * R[a] + v[1] * R[3 + a] + v[2] * R[6 + a]);
          if (anteil > 1e-6) weit = Math.min(weit, HALB[a] / anteil);
        }
        return weit;
      }
      function halbe(vorn) {
        [[eigen, hell, 1.4, [4, 4]], [fest, rot, 2, null]].forEach(function (q) {
          var seite = (punkt(q[0], BLICK) >= 0) === vorn ? 1 : -1;
          strecke(skaliert(q[0], seite * (vorn ? austritt(q[0]) : 0)),
            skaliert(q[0], seite * 0.118), q[1], q[2], q[3]);
        });
      }
      halbe(false);

      var zumBild = R[2] * BLICK[0] + R[5] * BLICK[1] + R[8] * BLICK[2] > 0;
      var normale = skaliert([R[2], R[5], R[8]], zumBild ? 1 : -1);
      var hellig = 0.55 + 0.45 * Math.max(0, punkt(normale, LICHT));
      var schwarz = farbe("hr-loch");
      var rahmen = rgba(mische(schwarz, farbe("hr-text-schwach"), 0.75));
      // Kanten: alle Seitenstreifen, die zur Kamera zeigen
      for (i = 0; i < VORN.length; i++) {
        var j = (i + 1) % VORN.length;
        vieleck([VORN[i], VORN[j], HINTEN[j], HINTEN[i]], rahmen, rahmen);
      }
      if (zumBild) {
        vieleck(VORN, rgba(mische(schwarz, farbe("hr-text-schwach"), 0.35 * hellig)), rahmen);
        vieleck(SCHIRM, rgba(mische(schwarz, farbe("hr-b"), hellig)));
        KACHELN.forEach(function (q) { vieleck(q, rgba(farbe("hr-text"), 0.55 * hellig)); });
      } else {
        vieleck(HINTEN, rgba(mische(schwarz, farbe("hr-masse"), 0.85 * hellig)), rahmen);
        KAMERAS.forEach(function (q) { vieleck(q, rgba(mische(schwarz, farbe("hr-himmel"), 0.8)), rgba(farbe("hr-text"), 0.6)); });
      }
      halbe(true);

      c.font = "12px Inter, sans-serif";
      c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillStyle = rgba(farbe("hr-text"));
      c.fillText(zumBild ? "Du siehst: Bildschirm" : "Du siehst: Rückseite", 12, 22);
      c.textAlign = "right";
      c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.fillText(ZEITLUPE + "-fache Zeitlupe", b - 12, 22);

      /* ---------- Kurve: Kippwinkel gegen Zeit */
      var x0 = 48, x1 = b - 16, y0 = h - 30, y1 = hoch + 14;
      function X(t) { return x0 + (x1 - x0) * t / T_ENDE; }
      function Y(g) { return y0 - (y0 - y1) * g / 180; }
      c.fillStyle = rgba(farbe("hr-text"), 0.09);
      c.fillRect(X(0), y1, X(FLUG) - X(0), y0 - y1);
      c.strokeStyle = rgba(farbe("hr-linie")); c.lineWidth = 1;
      [0, 90, 180].forEach(function (g) {
        c.beginPath(); c.moveTo(x0, Y(g)); c.lineTo(x1, Y(g)); c.stroke();
      });
      c.fillStyle = rgba(farbe("hr-text-schwach"));
      c.font = "11px Inter, sans-serif";
      [0, 90, 180].forEach(function (g) { c.fillText(g + "°", x0 - 7, Y(g) + 4); });
      c.textAlign = "center";
      (b < 560 ? [1, 2, 3] : [0, 1, 2, 3]).forEach(function (t) { c.fillText(t + " s", begrenze(X(t), x0, x1 - 6), y0 + 16); });
      c.fillText("Wurf", (X(0) + X(FLUG)) / 2, y0 + 16);
      c.strokeStyle = rgba(farbe("hr-titel")); c.lineWidth = 2; c.lineJoin = "round";
      c.beginPath();
      var bis = Math.round(z.t / (SCHRITT * JEDER));
      for (i = 0; i <= bis && i < lauf.bahn.length; i++) {
        var px = X(i * SCHRITT * JEDER), py = Y(lauf.bahn[i].kipp);
        if (i) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.stroke();
      c.fillStyle = rgba(farbe("hr-titel"));
      c.beginPath(); c.arc(X(z.t), Y(stelle().kipp), 4, 0, 2 * Math.PI); c.fill();
    }

    neu();
  }

  I.modell("handyWurf", handyWurf);
})(window.Interaktiv);
