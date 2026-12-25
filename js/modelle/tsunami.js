/* =========================================================================
   TSUNAMI AUF DEM WEG ZUR KÜSTE (themen/alltag/tsunami.html)
   =========================================================================
   Schnitt durch den Ozean: links tiefes Wasser, rechts die Küste. Ein
   Wellenzug läuft im Zeitraffer vom Beben zur Küste, wird langsamer,
   kürzer und höher.
   PHYSIK (dieselben Formeln wie in den Rechenkästen der Seite):
     - Tempo einer Flachwasserwelle: c = √(g · h), h = Wassertiefe.
     - Zeit von Berg zu Berg bleibt T = 20 min; Abstand der Berge λ = c · T.
     - Höhe von Tal zu Berg nach dem Greenschen Gesetz:
       H = 0,6 m · (4000 m / h)^(1/4).
   Nachgerechnet (Python): 4000 m → 713 km/h, 238 km, 0,6 m;
   10 m → 36 km/h, 11,9 km, 2,7 m. Laufzeit über das Profil unten
   (500 km): 57 min bis zur Küste, der erste Berg folgt 5 min später.
   MEERESBODEN (erfunden, nur zur Anschauung): 4000 m tief bis 200 km vor
   der Küste, dann gleichmäßig ansteigend bis 10 m an der Küste.
   DARSTELLUNG: Wellenhöhe und Wassertiefe haben verschiedene Maßstäbe
   (steht im Bild). Reibung, Brechen und die Form der Küste fehlen.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, regler = I.regler, knopf = I.knopf, tausender = I.tausender,
      werteLeiste = I.werteLeiste, geruest = I.geruest, zeichenflaeche = I.zeichenflaeche,
      abspieler = I.abspieler, begrenze = I.begrenze, G = 9.81;

  var WEG = 500e3, HANG = 200e3, TIEF = 4000, FLACH = 10;   // Meter
  var T = 1200, H0 = 0.6;                                   // Sekunden von Berg zu Berg, Höhe im tiefen Wasser
  var N = 500;                                              // Stützstellen des Profils

  /* x = Strecke ab dem Beben (0 … WEG), die Küste liegt bei x = WEG */
  function tiefe(x) {
    var rest = WEG - x;
    return rest >= HANG ? TIEF : FLACH + (TIEF - FLACH) * rest / HANG;
  }
  function tempo(x) { return Math.sqrt(G * tiefe(x)); }
  function hoehe(x) { return H0 * Math.pow(TIEF / tiefe(x), 0.25); }

  /* Laufzeit vom Beben bis x, einmal vorab aufsummiert (Mittelpunktsregel) */
  var ZEIT = [0];
  (function () {
    var dx = WEG / N;
    for (var i = 1; i <= N; i++) ZEIT.push(ZEIT[i - 1] + dx / tempo((i - 0.5) * dx));
  })();
  var T_KUESTE = ZEIT[N] + T / 4;        // der erste Berg (eine Viertelperiode hinter der Front) ist da
  function ortZurZeit(t) {               // wo ist ein Punkt der Welle, der seit t Sekunden läuft?
    if (t <= 0) return 0;
    if (t >= ZEIT[N]) return WEG;
    var a = 0, b = N;
    while (b - a > 1) { var mitte = (a + b) >> 1; if (ZEIT[mitte] <= t) a = mitte; else b = mitte; }
    return (a + (t - ZEIT[a]) / (ZEIT[b] - ZEIT[a])) * WEG / N;
  }

  function vergleich(kmh) {
    return kmh > 600 ? "wie ein Verkehrsflugzeug" : kmh > 250 ? "wie ein Schnellzug"
      : kmh > 90 ? "wie ein Auto auf der Autobahn" : kmh > 45 ? "wie ein Auto in der Stadt" : "wie ein Fahrrad";
  }

  function tsunamiLauf(fig) {
    var z = { t: 0 };                    // Sekunden seit dem Beben
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, "tl-buehne",
      "Schnitt durch den Ozean vom tiefen Wasser bis zur Küste mit einem Wellenzug an der Oberfläche",
      function (b) { return b < 560 ? Math.round(b * 0.8) : Math.min(360, Math.round(b * 0.46)); },
      function () { zeichne(); });

    var zeit = regler(teil.regler, { name: "Zeit seit dem Beben", min: 0, max: Math.ceil(T_KUESTE / 60), schritt: 0.5, wert: 0,
      anzeige: function (w) { return zahl(Math.min(w, T_KUESTE / 60), 0) + " min"; } },
      function (w) { spieler.stopp(); z.t = Math.min(T_KUESTE, w * 60); zeichne(); anzeigen(); });

    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {});
    var spieler = abspieler({ knopf: los, text: "▶ Abspielen", faktor: T_KUESTE / 16,   // rund 16 s für den ganzen Weg
      hole: function () { return z.t; }, ende: function () { return T_KUESTE; },
      setze: function (t) { z.t = t; zeit.setze(t / 60); zeichne(); anzeigen(); } });
    knopf(teil.knoepfe, "Von vorn", null, function () { spieler.stopp(); z.t = 0; zeit.setze(0); zeichne(); anzeigen(); });

    var werte = werteLeiste(teil.bedienung, [["h", "Wassertiefe unter dem ersten Berg"], ["c", "Tempo"],
      ["l", "Von Berg zu Berg"], ["H", "Höhe von Tal zu Berg"]]);

    /* Auslenkung der Oberfläche bei x zur Zeit t (Meter): drei Berge, der erste vorn */
    function welle(x, t) {
      var seit = t - ZEIT[Math.round(x / WEG * N)];      // so lange ist die Front schon vorbei
      if (seit < 0 || seit > 3 * T) return 0;
      return hoehe(x) / 2 * Math.sin(2 * Math.PI * seit / T);
    }
    function ersterBerg() { return ortZurZeit(z.t - T / 4); }

    function zeichne() {
      flaeche.leeren();
      var svg = flaeche.svg, b = flaeche.b, hoch = flaeche.h;
      var links = 10, rechts = b - 10, oben = 58, unten = hoch - 30;
      function X(x) { return links + (rechts - links) * x / WEG; }
      var mTiefe = (unten - oben) / TIEF;                // Pixel pro Meter Wassertiefe
      var mWelle = Math.min(16, (oben - 22) / 1.5);      // Pixel pro Meter Wellenhöhe
      /* Wasser und Meeresboden */
      var wasser = "M" + X(0) + " " + oben, i, x;
      var linie = "";
      for (i = 0; i <= N; i += 2) {
        x = i * WEG / N;
        var y = oben - welle(x, z.t) * mWelle;
        linie += (i ? "L" : "M") + X(x).toFixed(1) + " " + y.toFixed(1);
      }
      wasser = linie + "L" + X(WEG) + " " + (oben + FLACH * mTiefe) + "L" + X(WEG - HANG) + " " + unten + "L" + X(0) + " " + unten + "Z";
      s("path", { "class": "tl-wasser", d: wasser }, svg);
      s("path", { "class": "tl-grund", d: "M" + X(0) + " " + unten + "L" + X(WEG - HANG) + " " + unten + "L" + X(WEG) + " " + (oben + FLACH * mTiefe) +
        "L" + X(WEG) + " " + (oben - 14) + "L" + (rechts + 8) + " " + (oben - 14) + "L" + (rechts + 8) + " " + (unten + 8) + "L" + X(0) + " " + (unten + 8) + "Z" }, svg);
      s("path", { "class": "kurve blau", d: linie }, svg);
      /* Marke am ersten Berg */
      if (z.t > T / 4) {
        var xb = ersterBerg();
        s("line", { "class": "hilfslinie kupfer", x1: X(xb), y1: oben - hoehe(xb) / 2 * mWelle - 4, x2: X(xb), y2: 20 }, svg);
        txt(svg, begrenze(X(xb), 50, b - 50), 15, "erster Berg", "klein kupfer", "middle");
      }
      txt(svg, links + 4, unten - 8, "4000 m tief", "klein", "start");
      txt(svg, rechts - 2, hoch - 8, "Küste", "klein", "end");
      txt(svg, links, hoch - 8, "Beben", "klein", "start");
      txt(svg, (links + rechts) / 2, hoch - 8, "500 km, Wellen " + tausender(Math.round(mWelle / mTiefe / 10) * 10) + "-fach überhöht", "klein", "middle");
    }

    function anzeigen() {
      var xb = ersterBerg(), h = tiefe(xb), c = tempo(xb), kmh = c * 3.6;
      werte.h.textContent = tausender(Math.round(h >= 100 ? h / 10 : h) * (h >= 100 ? 10 : 1)) + " m";
      werte.c.textContent = zahl(kmh, 0) + " km/h";
      werte.l.textContent = zahl(c * T / 1000, 0) + " km";
      werte.H.textContent = zahl(hoehe(xb), 1) + " m";
      var satz = z.t === 0 ? "Der Meeresboden hat geruckt. Drück auf „Abspielen“."
        : z.t >= T_KUESTE - 1e-6 ? "Nach " + zahl(T_KUESTE / 60, 0) + " Minuten ist der erste Berg an der Küste: nur noch so schnell " + vergleich(kmh) + ", aber mehr als viermal so hoch wie draußen."
        : h >= TIEF ? "Auf hoher See: flach, sehr lang und so schnell " + vergleich(kmh) + "."
        : "Das Wasser wird flacher. Die Welle wird langsamer (so schnell " + vergleich(kmh) + "), die Berge rücken zusammen und wachsen.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    zeichne(); anzeigen();
  }

  I.modell("tsunamiLauf", tsunamiLauf);
})(window.Interaktiv);
