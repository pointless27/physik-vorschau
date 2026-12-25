/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/bindungsenergie.html
   =========================================================================
   Modelle: nuklidkarte.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/bindungsenergie.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, geruest = I.geruest, regler = I.regler,
      auswahl = I.auswahl, markiere = I.markiere, werteLeiste = I.werteLeiste;

  /* =======================================================================
     MODELL: NUKLIDKARTE  (kernphysik/bindungsenergie)
     Bethe-Weizsäcker-Formel mit den Koeffizienten der Seite (MeV):
       B = aV A − aS A^(2/3) − aC Z(Z−1)/A^(1/3) − aA (N−Z)²/A + δ,
       δ = ±aP/√A (gg/uu), 0 bei ungeradem A.
     Varianten: alle Terme / ohne Coulomb / ohne Asymmetrie / ohne Paarung.
     „gebunden“: B > 0, S_n > 0 und S_p > 0 (Kerne mit N = 0 oder Z = 0
     brauchen nur die eine Bedingung).
     „stabil“: Atommasse m_A = Z m_H + N m_n − B kleiner als bei beiden
     Isobar-Nachbarn Z ± 1 (stabil gegen einfachen Betazerfall).
     Unten: Beiträge der Terme pro Nukleon für den gewählten Kern als Balken.
     Zeichnung: je Zeile Z zusammenhängende Läufe gleicher Art als ein Rechteck.
     ======================================================================= */
  function nuklidkarte(fig) {
    var K = { V: 15.7, S: 17.7, C: 0.71, A: 23.4, P: 11.2 };
    var MN = 939.565, MH = 938.783;
    var NMAX = 180, ZMAX = 120;
    var VARIANTEN = ["alle Terme", "ohne Coulomb", "ohne Asymmetrie", "ohne Paarung"];
    var z = { v: 0, Z: 26, N: 30 };
    var teil = geruest(fig);

    var flaeche = zeichenflaeche(teil.buehne, null,
      "Nuklidkarte, berechnet aus der Bethe-Weizsäcker-Formel, mit den Beiträgen der einzelnen Terme für einen gewählten Kern",
      function (b) { return Math.round((b - 60) * ZMAX / NMAX + 60 + 150); }, zeichne);

    var knV = auswahl(teil.bedienung, "Formel", "Welche Terme der Massenformel mitrechnen",
      VARIANTEN, function (i) { z.v = i; zeichne(); });
    var rZ = regler(teil.regler, {
      name: "Protonen Z", min: 1, max: ZMAX, schritt: 1, wert: z.Z,
      anzeige: function (w) { return String(w); }
    }, function (w) { z.Z = w; zeichne(); });
    var rN = regler(teil.regler, {
      name: "Neutronen N", min: 0, max: NMAX, schritt: 1, wert: z.N,
      anzeige: function (w) { return String(w); }
    }, function (w) { z.N = w; zeichne(); });
    var werte = werteLeiste(teil.bedienung, [
      ["ba", "Bindung pro Nukleon"], ["sn", "Neutron abtrennen"], ["sp", "Proton abtrennen"]
    ]);

    function terme(Z, N) {
      var A = Z + N;
      if (A < 1) return null;
      var t = {
        V: K.V * A,
        S: -K.S * Math.pow(A, 2 / 3),
        C: z.v === 1 ? 0 : -K.C * Z * (Z - 1) / Math.pow(A, 1 / 3),
        A: z.v === 2 ? 0 : -K.A * (N - Z) * (N - Z) / A,
        P: 0
      };
      if (z.v !== 3) {
        var d = K.P / Math.sqrt(A);
        if (Z % 2 === 0 && N % 2 === 0) t.P = d;
        else if (Z % 2 === 1 && N % 2 === 1) t.P = -d;
      }
      return t;
    }
    function B(Z, N) {
      if (Z < 0 || N < 0) return -Infinity;
      if (Z + N === 0) return 0;
      var t = terme(Z, N);
      return t.V + t.S + t.C + t.A + t.P;
    }
    function masse(Z, N) { return Z * MH + N * MN - B(Z, N); }
    function art(Z, N) {
      var b = B(Z, N);
      if (b <= 0) return 0;
      var sn = N > 0 ? b - B(Z, N - 1) : 1, sp = Z > 0 ? b - B(Z - 1, N) : 1;
      if (sn <= 0 || sp <= 0) return 0;
      var m = masse(Z, N);
      var stabil = (Z === 0 || m < masse(Z - 1, N + 1)) && (N === 0 || m < masse(Z + 1, N - 1));
      return stabil ? 2 : 1;
    }

    function zeichne() {
      var f = flaeche, Bb = f.b, H = f.h;
      if (!Bb) return;
      markiere(knV, z.v);
      f.leeren();
      var g = s("g", null, f.svg);
      var li = 34, ob = 10, re = Bb - 10;
      var zel = (re - li) / (NMAX + 1);
      var un = ob + (ZMAX + 1) * zel;
      function X(N) { return li + N * zel; }
      function Y(Z) { return un - (Z + 1) * zel; }

      /* Karte: Läufe je Zeile */
      var zaehl = { 1: 0, 2: 0 };
      for (var Z = 0; Z <= ZMAX; Z++) {
        var start = 0, a0 = art(Z, 0);
        for (var N = 1; N <= NMAX + 1; N++) {
          var a = N <= NMAX ? art(Z, N) : -1;
          if (a !== a0) {
            if (a0 > 0) {
              s("rect", { "class": a0 === 2 ? "punkt" : "flaeche", x: X(start), y: Y(Z), width: (N - start) * zel + 0.3, height: zel + 0.3 }, g);
              zaehl[a0] += N - start;
            }
            start = N; a0 = a;
          }
        }
      }
      /* Achsen und magische Zahlen */
      s("line", { "class": "achse", x1: li, y1: un, x2: re, y2: un }, g);
      s("line", { "class": "achse", x1: li, y1: un, x2: li, y2: ob }, g);
      [20, 50, 82, 126].forEach(function (m) {
        s("line", { "class": "hilfslinie", x1: X(m + 0.5), y1: un, x2: X(m + 0.5), y2: ob }, g);
        txt(g, X(m + 0.5), un + 13, String(m), "klein", "middle");
        if (m <= ZMAX) {
          s("line", { "class": "hilfslinie", x1: li, y1: Y(m - 0.5), x2: re, y2: Y(m - 0.5) }, g);
          txt(g, li - 4, Y(m - 0.5) + 4, String(m), "klein", "end");
        }
      });
      txt(g, re, un + 13, "N →", "klein", "end");
      txt(g, li - 4, ob + 8, "Z", "klein", "end");
      s("line", { "class": "hilfslinie kupfer", x1: X(0.5), y1: Y(-0.5), x2: X(ZMAX + 0.5), y2: Y(ZMAX - 0.5) }, g);
      txt(g, X(ZMAX * 0.82), Y(ZMAX * 0.82) - 4, "N = Z", "klein kupfer halo", "end");

      /* gewählter Kern */
      var cx = X(z.N + 0.5), cy = Y(z.Z) + zel / 2;
      s("circle", { "class": "kurve kupfer", cx: cx, cy: cy, r: Math.max(5, zel * 2), fill: "none" }, g);

      /* Balken der Terme pro Nukleon */
      var A = z.Z + z.N, t = terme(z.Z, z.N);
      var oben = un + 30, hb = 15, luft = 5;
      var mx = 18;                                    // MeV pro Nukleon über die Breite
      var bl = li + 92, br = re - 54;
      var mn = 0;                                     // kleinste Zwischensumme (negativ bei ungebundenen Kernen)
      function XB(v) { return bl + (v - mn) / (mx - mn) * (br - bl); }
      var reihen = [["Volumen", t.V], ["Oberfläche", t.S], ["Coulomb", t.C], ["Asymmetrie", t.A], ["Paarung", t.P]];
      reihen.reduce(function (summe, r) { summe += r[1] / A; mn = Math.min(mn, summe); return summe; }, 0);
      var lauf = 0;
      s("line", { "class": "achse", x1: XB(0), y1: oben - 4, x2: XB(0), y2: oben + 6 * (hb + luft) - luft + 2 }, g);
      reihen.forEach(function (r, i) {
        var w = r[1] / A, y = oben + i * (hb + luft);
        var x1 = XB(Math.min(lauf, lauf + w)), x2 = XB(Math.max(lauf, lauf + w));
        txt(g, bl - 6, y + hb - 4, r[0], "klein", "end");
        if (Math.abs(x2 - x1) > 0.3) s("rect", { "class": w >= 0 ? "balken" : "balken kupfer", x: x1, y: y, width: x2 - x1, height: hb }, g);
        txt(g, Math.max(x1, x2) + 5, y + hb - 4, (w >= 0 ? "+" : "") + zahl(w, 2), "klein", "start");
        lauf += w;
      });
      var yS = oben + 5 * (hb + luft);
      txt(g, bl - 6, yS + hb - 4, "B/A", "klein", "end");
      s("rect", { "class": "balken grau", x: XB(Math.min(lauf, 0)), y: yS, width: Math.abs(XB(lauf) - XB(0)), height: hb }, g);
      txt(g, XB(Math.max(lauf, 0)) + 5, yS + hb - 4, zahl(lauf, 2) + " MeV", "klein", "start");

      /* Kennzahlen und Status */
      var b = B(z.Z, z.N);
      var sn = b - B(z.Z, z.N - 1), sp = b - B(z.Z - 1, z.N);
      werte.ba.textContent = zahl(b / A, 2) + " MeV";
      werte.sn.textContent = z.N > 0 ? zahl(sn, 1) + " MeV" : "–";
      werte.sp.textContent = zahl(sp, 1) + " MeV";
      var a = art(z.Z, z.N), satz;
      var name = "Z = " + z.Z + ", N = " + z.N + " (A = " + A + "): ";
      if (A === 1) satz = name + "ein einzelnes Proton, hier gibt es nichts zu binden. Die Formel ist für größere Kerne gemacht, ihre Werte sagen hier nichts aus.";
      else if (a === 0 && z.Z === 1 && z.N === 1) satz = name + "nach der Formel nicht gebunden. Für so leichte Kerne taugt sie nicht: Das echte Deuteron hält mit 2,2 MeV zusammen.";
      else if (a === 0) satz = name + "nach der Formel nicht gebunden, ein Nukleon fällt von selbst heraus.";
      else if (a === 2) satz = name + "stabil gegen Betazerfall.";
      else {
        var m = masse(z.Z, z.N);
        satz = name + "gebunden, aber " + (z.N > 0 && m > masse(z.Z + 1, z.N - 1) ? "zerfällt durch Betazerfall (Neutron wird Proton)."
          : "zerfällt durch Beta-plus-Zerfall oder Elektroneneinfang (Proton wird Neutron).");
      }
      var zusatz = ["", " Ohne Coulomb-Abstoßung bleibt der stabile Streifen bei N ≈ Z, und das gebundene Gebiet wird viel breiter: Auch sehr protonenreiche Kerne halten zusammen.",
        " Ohne Asymmetrieterm gewinnt, wer die Coulomb-Abstoßung vermeidet: Stabil wären Kerne fast ohne Protonen.",
        " Ohne Paarung verschwinden die Zacken an den Rändern; bei geradem A gibt es dann nur noch ein stabiles Isobar."][z.v];
      teil.status.textContent = satz + zusatz + " Die Formel kennt keine magischen Zahlen (Linien); dort sind echte Kerne fester gebunden.";
    }

    /* Klick auf die Karte wählt einen Kern */
    flaeche.svg.addEventListener("click", function (ev) {
      var r = flaeche.svg.getBoundingClientRect();
      var sx = (ev.clientX - r.left) * flaeche.b / r.width, sy = (ev.clientY - r.top) * flaeche.h / r.height;
      var li = 34, ob = 10, re = flaeche.b - 10, zel = (re - li) / (NMAX + 1), un = ob + (ZMAX + 1) * zel;
      if (sx < li || sx > re || sy < ob || sy > un) return;
      z.N = begrenze(Math.floor((sx - li) / zel), 0, NMAX);
      z.Z = begrenze(Math.floor((un - sy) / zel), 1, ZMAX);
      rZ.setze(z.Z); rN.setze(z.N);
      zeichne();
    });

    zeichne();
  }

  I.modell("nuklidkarte", nuklidkarte);
})(window.Interaktiv);
