/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/schwingungen-wellen/harmonische-schwingung.html
   =========================================================================
   Modelle: pendelwelt.
   Einbinden im <head> der Seite, NACH js/interaktiv.js. Bausteine kommen aus
   js/interaktiv.js über das Objekt Interaktiv (hier kurz I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt, linienzug = I.linienzug,
      zeichenflaeche = I.zeichenflaeche, regler = I.regler, knopf = I.knopf,
      geruest = I.geruest, auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: PENDELWELT
     Fadenpendel ohne Reibung, auch für große Winkel:
       φ'' = −(g/L) sin φ   (RK4),   T = 2π √(L/g) / agm(1, cos(φ0/2))
     g in m/s²: Erde 9,81, Mars 3,71, Mond 1,62.
     Probe: L = 0,99 m, 10°, Erde → T = 2,00 s. Zeit läuft in echt.
     ======================================================================= */
  function pendelwelt(fig) {
    var ORTE = [["Erde", 9.81, "der Erde"], ["Mars", 3.71, "dem Mars"], ["Mond", 1.62, "dem Mond"]], ZEIGT = 8, LMAX = 2;
    var z = { ort: 0, L: 0.5, weit: 10, schwer: 0, t: 0, phi: 0, w: 0, spur: [] };

    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Bau ein Pendel, das für einmal hin und zurück genau 2 Sekunden braucht.");
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Ein schwingendes Pendel mit einstellbarer Länge und darunter sein Ausschlag im Verlauf der Zeit",
      function (b) { return b < 560 ? 370 : 330; }, zeichne);
    var orte = auswahl(teil.bedienung, "Ort", "Wo das Pendel hängt", ORTE.map(function (o) { return o[0]; }), function (i) { z.ort = i; neu(); });
    var massen = auswahl(teil.bedienung, "Kugel", "Wie schwer die Kugel ist", ["1 kg", "10 kg"], function (i) { z.schwer = i; neu(); });
    regler(teil.regler, { name: "Länge des Fadens", min: 0.1, max: LMAX, schritt: 0.01, wert: z.L,
      anzeige: function (v) { return zahl(v * 100, 0) + " cm"; } }, function (v) { z.L = v; neu(); });
    regler(teil.regler, { name: "Ausschlag am Anfang", min: 5, max: 80, schritt: 1, wert: z.weit,
      anzeige: function (v) { return v + "°"; } }, function (v) { z.weit = v; neu(); });
    var los = knopf(teil.knoepfe, "▶ Loslassen", "haupt", function () {
      if (lauf.laeuft) { lauf.stopp(); return; }
      if (I.wenigBewegung) { while (z.t < ZEIGT) schritt(0.02); pruefe(); zeichne(); return; }
      lauf.start();
    });
    var lauf = I.schleife(fig, function (dt) { schritt(dt); pruefe(); zeichne(); }, function (an) {
      los.textContent = an ? "❚❚ Anhalten" : "▶ Loslassen";
    });
    var werte = werteLeiste(teil.bedienung, [["T", "Einmal hin und zurück"], ["n", "Schwingungen pro Minute"]]);

    function g() { return ORTE[z.ort][1]; }
    function dauer() {
      var a = 1, b = Math.cos(z.weit * Math.PI / 360), i, c;
      for (i = 0; i < 8; i++) { c = (a + b) / 2; b = Math.sqrt(a * b); a = c; }
      return 2 * Math.PI * Math.sqrt(z.L / g()) / a;
    }
    function neu() {
      z.t = 0; z.phi = z.weit * Math.PI / 180; z.w = 0; z.spur = [[0, z.phi]];
      zeichne();
    }
    function schritt(dt) {
      var n = Math.ceil(dt / 0.004), h = dt / n, k = g() / z.L;
      function f(p) { return -k * Math.sin(p); }
      while (n--) {
        var a1 = f(z.phi), v2 = z.w + a1 * h / 2, a2 = f(z.phi + z.w * h / 2), v3 = z.w + a2 * h / 2,
            a3 = f(z.phi + v2 * h / 2), v4 = z.w + a3 * h, a4 = f(z.phi + v3 * h);
        z.phi += h * (z.w + 2 * v2 + 2 * v3 + v4) / 6;
        z.w += h * (a1 + 2 * a2 + 2 * a3 + a4) / 6;
      }
      z.t += dt;
      z.spur.push([z.t, z.phi]);
      while (z.spur.length > 2 && z.spur[0][0] < z.t - ZEIGT) z.spur.shift();
    }
    function pruefe() {
      var T = dauer();
      if (z.t < T) return;
      if (Math.abs(T - 2) < 0.025) aufgabe.geschafft("Das ist ein Sekundenpendel: eine Sekunde hin, eine zurück. Auf " + ORTE[z.ort][2] + " ist es " + zahl(z.L * 100, 0) + " cm lang. " +
        (z.ort === 0 ? "Standuhren haben genau so eins. Auf dem Mond würde dieselbe Uhr nachgehen." : "Auf der Erde bräuchtest du knapp einen Meter."));
      else aufgabe.hinweis("Gemessen: " + zahl(T, 2) + " Sekunden. " + (T > 2 ? "Das ist zu langsam." : "Das ist zu schnell."));
    }

    function zeichne() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      var hD = 96, hP = H - hD - 14, m = Math.min((hP - 34) / LMAX, (B / 2 - 24) / LMAX), ox = B / 2, oy = 14;
      markiere(orte, z.ort); markiere(massen, z.schwer);
      f.leeren();
      var x = ox + z.L * m * Math.sin(z.phi), y = oy + z.L * m * Math.cos(z.phi), a = z.weit * Math.PI / 180, r = z.schwer ? 13 : 8;
      s("line", { "class": "achse", x1: ox - 40, y1: oy, x2: ox + 40, y2: oy }, f.svg);
      s("line", { "class": "hilfslinie", x1: ox, y1: oy, x2: ox, y2: oy + z.L * m + 18 }, f.svg);
      s("path", { "class": "hilfslinie blau", d: "M" + (ox - z.L * m * Math.sin(a)).toFixed(1) + " " + (oy + z.L * m * Math.cos(a)).toFixed(1) +
        "A" + z.L * m + " " + z.L * m + " 0 0 0 " + (ox + z.L * m * Math.sin(a)).toFixed(1) + " " + (oy + z.L * m * Math.cos(a)).toFixed(1) }, f.svg);
      s("line", { "class": "kurve duenn", x1: ox, y1: oy, x2: x, y2: y }, f.svg);
      s("circle", { "class": "ball blau", cx: x, cy: y, r: r }, f.svg);
      txt(f.svg, 8, 20, "auf " + ORTE[z.ort][2], "klein");
      /* Maßstab */
      s("path", { "class": "achse", d: "M" + (B - 14) + " " + oy + "h5v" + (m / 2) + "h-5" }, f.svg);
      txt(f.svg, B - 18, oy + m / 4 + 4, "50 cm", "klein", "end");

      /* Zeitverlauf */
      var yo = H - hD / 2 - 6, l = 10, t0 = Math.max(0, z.t - ZEIGT), X = function (t) { return l + (t - t0) / ZEIGT * (B - 20); };
      s("line", { "class": "achse", x1: l, y1: yo, x2: B - 10, y2: yo }, f.svg);
      for (var i = Math.ceil(t0); i <= t0 + ZEIGT; i++) {
        s("line", { "class": i % 2 ? "gitter" : "achse", x1: X(i), y1: yo - 4, x2: X(i), y2: yo + 4 }, f.svg);
        if (i % 2 === 0 && X(i) > 16 && X(i) < B - 14) txt(f.svg, X(i), H - 2, i + " s", "klein", "middle");
      }
      s("polyline", { "class": "kurve blau", points: linienzug(z.spur.map(function (p) { return [X(p[0]), yo - p[1] / (Math.max(z.weit, 20) * Math.PI / 180) * 34]; })) }, f.svg);

      var T = dauer(), satz;
      werte.T.textContent = z.t >= T ? zahl(T, 2) + " s" : (z.t > 0 ? "wird gemessen" : "erst loslassen");
      werte.n.textContent = z.t >= T ? zahl(60 / T, 0) : "–";
      if (z.weit > 30) satz = "Bei so großem Ausschlag braucht das Pendel " + zahl((dauer() / (2 * Math.PI * Math.sqrt(z.L / g())) - 1) * 100, 0) + " Prozent länger als bei kleinem. Pendeluhren schwingen deshalb nur ein paar Grad weit.";
      else if (z.schwer) satz = "Die schwere Kugel schwingt genauso schnell wie die leichte. Sie wird stärker angezogen, ist aber im selben Maß träger.";
      else satz = "Nur die Länge des Fadens und die Schwerkraft bestimmen den Takt. Der Ausschlag spielt fast keine Rolle, solange er klein bleibt.";
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    neu();
  }

  I.modell("pendelwelt", pendelwelt);
})(window.Interaktiv);
