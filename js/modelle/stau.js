/* =========================================================================
   MODELL DER SEITE themen/alltag/stau.html
   stauring: Autos auf einer Kreisbahn von 230 m (wie im Versuch von
   Sugiyama u. a. 2008). Jedes Auto folgt nur seinem Vordermann.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, wenigBewegung = I.wenigBewegung;

  /* PHYSIK: Intelligent-Driver-Modell (Treiber, Hennecke, Helbing 2000).
     Beschleunigung eines Autos mit Tempo v, Lücke s zum Vordermann und
     Annäherungstempo dv:
       a = A · [1 − (v/V0)^4 − (s_soll/s)^2],
       s_soll = S0 + v·T + v·dv / (2·sqrt(A·B))
     Die Werte sind so gewählt, dass 22 Autos auf 230 m ungefähr 30 km/h
     fahren (wie im Versuch) und der gleichmäßige Fluss dort gerade nicht
     mehr stabil ist. In Python nachgerechnet (Scratchpad sim.py):
     bis 20 Autos klingt die Störung ab, ab 22 entsteht ein Stau, die Welle
     läuft im Modell mit rund 10 km/h rückwärts. */
  var BAHN = 230;            // Umfang in m
  var LAENGE = 4;            // Autolänge in m
  var V0 = 45 / 3.6;         // Wunschtempo auf freier Bahn in m/s
  var T = 0.5;               // Zeitlücke in s
  var A = 0.8;               // Beschleunigung in m/s²
  var B = 1.5;               // bequemes Bremsen in m/s²
  var S0 = 2;                // Mindestlücke im Stand in m
  var BREMSEN = 2;           // der Störer bremst mit 2 m/s² ...
  var BREMSDAUER = 2;        // ... für 2 s
  var DT = 0.02;             // Rechenschritt in s
  var RAFFER = 3;            // Zeitraffer
  var T_ENDE = 600;
  var STAU_TEMPO = 10 / 3.6; // unter 10 km/h zählt ein Auto als „im Stau“

  function gleichTempo(n) {
    var s = BAHN / n - LAENGE, lo = 0, hi = V0, i, m;
    for (i = 0; i < 50; i++) {
      m = (lo + hi) / 2;
      if (1 - Math.pow(m / V0, 4) - Math.pow((S0 + m * T) / s, 2) > 0) lo = m; else hi = m;
    }
    return lo;
  }

  function neuerZustand(n) {
    var ve = gleichTempo(n), z = { n: n, ve: ve, t: 0, x: [], v: [], bremsAb: -1, gebremst: false,
      spur: [], spurZeit: 0, lage: null, summe: 0, welle: null, imStau: 0 };
    for (var i = 0; i < n; i++) { z.x.push(i * BAHN / n); z.v.push(ve); }
    return z;
  }

  function schritt(z) {
    var n = z.n, a = [], i, j, s, dv, soll, v2;
    for (i = 0; i < n; i++) {
      j = (i + 1) % n;
      s = z.x[j] - z.x[i]; if (s < 0) s += BAHN;
      s = Math.max(s - LAENGE, 0.1);
      dv = z.v[i] - z.v[j];
      soll = S0 + Math.max(0, z.v[i] * T + z.v[i] * dv / (2 * Math.sqrt(A * B)));
      a.push(Math.max(-8, A * (1 - Math.pow(z.v[i] / V0, 4) - (soll / s) * (soll / s))));
    }
    if (z.bremsAb >= 0 && z.t >= z.bremsAb && z.t < z.bremsAb + BREMSDAUER) a[0] = -BREMSEN;
    for (i = 0; i < n; i++) {
      v2 = Math.max(0, z.v[i] + a[i] * DT);
      z.x[i] = (z.x[i] + (z.v[i] + v2) / 2 * DT) % BAHN;
      z.v[i] = v2;
    }
    z.t += DT;
    z.spurZeit += DT;
    if (z.spurZeit >= 0.5) { z.spurZeit = 0; messeStau(z); }
  }

  /* Lage des Staus: Mittel der Winkel aller langsamen Autos; daraus das
     Tempo der Welle über die letzten 12 s */
  function messeStau(z) {
    var sx = 0, sy = 0, k = 0, i, w, d;
    for (i = 0; i < z.n; i++) {
      if (z.v[i] < STAU_TEMPO) { w = 2 * Math.PI * z.x[i] / BAHN; sx += Math.cos(w); sy += Math.sin(w); k++; }
    }
    z.imStau = k;
    if (!k) { z.lage = null; z.spur = []; z.welle = null; return; }
    w = Math.atan2(sy, sx);
    if (z.lage !== null) {
      d = w - z.lage;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      z.summe += d;
    }
    z.lage = w;
    z.spur.push([z.t, z.summe]);
    while (z.spur.length > 25) z.spur.shift();
    if (z.spur.length >= 17) {
      var e = z.spur[0];
      z.welle = (z.summe - e[1]) / (z.t - e[0]) * BAHN / (2 * Math.PI);   // m/s, negativ = rückwärts
    } else z.welle = null;
  }

  function stauring(fig) {
    var z = neuerZustand(22), spielt = false, letzte = null;
    var teil = geruest(fig);

    regler(teil.regler, { name: "Autos auf der Bahn", min: 10, max: 28, schritt: 1, wert: 22,
      anzeige: function (w) { return w + " Autos"; } },
      function (w) { z = neuerZustand(w); spielt = false; anzeigen(); malen(); });

    var bild = leinwand(teil.buehne, "st-buehne",
      "Kreisbahn von oben: Autos fahren gegen den Uhrzeigersinn im Kreis, langsame Autos sind rot, schnelle hell",
      function (b) { return b < 560 ? Math.round(b * 0.95) : begrenze(b * 0.6, 360, 470); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (spielt) { spielt = false; anzeigen(); return; }
      if (z.t >= T_ENDE) z = neuerZustand(z.n);
      if (wenigBewegung) { ansEnde(); return; }
      starte();
    });
    knopf(teil.knoepfe, "Kurz bremsen", null, function () {
      if (z.t >= T_ENDE) z = neuerZustand(z.n);
      z.bremsAb = z.t; z.gebremst = true;
      if (wenigBewegung) { ansEnde(); return; }
      if (!spielt) starte(); else anzeigen();
    });
    knopf(teil.knoepfe, "Von vorn", null, function () {
      z = neuerZustand(z.n); spielt = false; anzeigen(); malen();
    });

    var werte = werteLeiste(teil.bedienung,
      [["t", "Zeit"], ["min", "Langsamstes Auto"], ["max", "Schnellstes Auto"], ["welle", "Stauwelle"]]);

    function starte() { spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt); }

    /* ohne Bewegung: einmal bremsen lassen und das Bild nach zwei Minuten zeigen */
    function ansEnde() {
      if (!z.gebremst) { z.bremsAb = z.t + 5; z.gebremst = true; }
      var ziel = z.t + 120;
      while (z.t < ziel) schritt(z);
      spielt = false; anzeigen(); malen();
    }

    function takt(j) {
      if (!spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      var k = Math.max(1, Math.round(dt * RAFFER / DT));
      while (k-- > 0 && z.t < T_ENDE) schritt(z);
      if (z.t >= T_ENDE) spielt = false;
      anzeigen(); malen();
      if (spielt) requestAnimationFrame(takt);
    }

    function grenzen() {
      var lo = Infinity, hi = 0, i;
      for (i = 0; i < z.n; i++) { lo = Math.min(lo, z.v[i]); hi = Math.max(hi, z.v[i]); }
      return [lo, hi];
    }

    function anzeigen() {
      var g = grenzen(), satz;
      los.textContent = spielt ? "❚❚ Anhalten" : "▶ Abspielen";
      werte.t.textContent = zahl(z.t, 0) + " s";
      werte.min.textContent = zahl(g[0] * 3.6, 0) + " km/h";
      werte.max.textContent = zahl(g[1] * 3.6, 0) + " km/h";
      werte.welle.textContent = !z.imStau ? "kein Stau"
        : z.welle === null ? "wird gemessen"
        : zahl(Math.abs(z.welle) * 3.6, 0) + " km/h " + (z.welle < 0 ? "rückwärts" : "vorwärts");
      var bremst = z.bremsAb >= 0 && z.t < z.bremsAb + BREMSDAUER && z.t >= z.bremsAb;
      if (!z.gebremst) {
        satz = z.t === 0
          ? "Start: " + z.n + " Autos fahren gleichmäßig mit " + zahl(z.ve * 3.6, 0) + " km/h im Kreis. Drück auf „Abspielen“ und lass dann das gelb umrandete Auto kurz bremsen."
          : "Alle fahren gleichmäßig mit " + zahl(z.ve * 3.6, 0) + " km/h. Lass das gelb umrandete Auto kurz bremsen.";
      } else if (bremst) {
        satz = "Das gelb umrandete Auto bremst zwei Sekunden lang.";
      } else if (z.imStau) {
        satz = (z.imStau === 1 ? "Ein Auto ist" : z.imStau + " Autos sind") +
          " langsamer als 10 km/h. Der Stau wandert gegen die Fahrtrichtung, obwohl jedes Auto vorwärts hindurchfährt.";
      } else if (g[1] - g[0] < 1 / 3.6 && z.t > z.bremsAb + 15) {
        satz = "Die Störung ist verebbt. Bei " + z.n + " Autos ist genug Platz, um das Bremsen auszugleichen.";
      } else {
        satz = "Die Störung läuft nach hinten durch die Kolonne. Jeder Fahrer bremst ein wenig anders als sein Vordermann.";
      }
      if (z.t >= T_ENDE) satz = "Ende nach zehn Minuten. Mit „Von vorn“ geht es neu los.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h, i, w, x, y;
      var mx = b / 2, my = h / 2, r = Math.min(b, h) * 0.34;
      var px = 2 * Math.PI * r / BAHN;               // Pixel je Meter auf der Bahn
      var lang = LAENGE * px, breit = Math.max(5, lang * 0.5);
      var text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), gelb = farbe("hr-titel");
      var rot = farbe("hr-m"), hell = farbe("hr-a");

      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);

      /* Fahrbahn */
      c.strokeStyle = rgba(farbe("hr-linie"));
      c.lineWidth = breit + 10;
      c.beginPath(); c.arc(mx, my, r, 0, 2 * Math.PI); c.stroke();

      /* Mitte: Beschriftung und Pfeil der Fahrtrichtung (gegen den Uhrzeigersinn) */
      c.textAlign = "center";
      c.fillStyle = rgba(text);
      c.font = "600 14px Inter, sans-serif";
      c.fillText("Kreisbahn, 230 m", mx, my - 6);
      c.fillStyle = rgba(schwach);
      c.font = "12px Inter, sans-serif";
      c.fillText("Fahrtrichtung", mx, my + 14);
      var rp = r * 0.55;
      bogenPfeil(c, mx, my, rp, 0.25 * Math.PI, 0.75 * Math.PI, rgba(schwach));

      /* Stau: Pfeil außen zeigt gegen die Fahrtrichtung, Schild innen */
      if (z.lage !== null && z.imStau >= 2) {
        var ra = r + breit / 2 + 16;
        bogenPfeil(c, mx, my, ra, z.lage + 0.22, z.lage - 0.22, rgba(rot));
        c.fillStyle = rgba(rot);
        c.font = "600 12px Inter, sans-serif";
        c.textBaseline = "middle";
        var ri = r - breit / 2 - 22;                  // Schild innen, damit es am Handy nicht am Rand abgeschnitten wird
        c.fillText("Stau", mx + ri * Math.cos(z.lage), my - ri * Math.sin(z.lage));
        c.textBaseline = "alphabetic";
      }

      /* Autos */
      for (i = 0; i < z.n; i++) {
        w = 2 * Math.PI * z.x[i] / BAHN;
        x = mx + r * Math.cos(w); y = my - r * Math.sin(w);
        c.save();
        c.translate(x, y);
        c.rotate(-w - Math.PI / 2);
        c.fillStyle = rgba(mische(rot, hell, begrenze(z.v[i] / (0.6 * V0), 0, 1)));
        c.fillRect(-lang / 2, -breit / 2, lang, breit);
        if (i === 0) {
          c.strokeStyle = rgba(gelb); c.lineWidth = 2;
          c.strokeRect(-lang / 2 - 2.5, -breit / 2 - 2.5, lang + 5, breit + 5);
        }
        c.restore();
      }

      /* Legende */
      c.textAlign = "left";
      c.font = "12px Inter, sans-serif";
      c.fillStyle = rgba(rot); c.fillRect(12, h - 21, 12, 7);
      c.fillStyle = rgba(schwach); c.fillText("steht", 29, h - 13);
      c.fillStyle = rgba(hell); c.fillRect(70, h - 21, 12, 7);
      c.fillStyle = rgba(schwach); c.fillText("fährt", 87, h - 13);
    }

    /* Bogen von Winkel w1 nach w2 (mathematisch, y nach oben) mit Pfeilspitze am Ende */
    function bogenPfeil(c, mx, my, r, w1, w2, stil) {
      var gegenUhr = w2 > w1;
      c.strokeStyle = stil; c.fillStyle = stil; c.lineWidth = 1.5;
      c.beginPath(); c.arc(mx, my, r, -w1, -w2, gegenUhr); c.stroke();
      var x = mx + r * Math.cos(w2), y = my - r * Math.sin(w2);
      var tx = (gegenUhr ? -1 : 1) * Math.sin(w2), ty = (gegenUhr ? -1 : 1) * Math.cos(w2);   // Fahrtrichtung am Ende (Bildkoordinaten)
      c.beginPath();
      c.moveTo(x + 7 * tx, y + 7 * ty);
      c.lineTo(x - 4 * ty, y + 4 * tx);
      c.lineTo(x + 4 * ty, y - 4 * tx);
      c.closePath(); c.fill();
    }

    anzeigen(); malen();
  }

  I.modell("stauring", stauring);
})(window.Interaktiv);
