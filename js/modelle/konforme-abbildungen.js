/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/funktionentheorie/konforme-abbildungen.html
   =========================================================================
   Modelle: joukowski.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/konforme-abbildungen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, zeichenflaeche = I.zeichenflaeche,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere, linienzug = I.linienzug, regler = I.regler;

  /* =======================================================================
     MODELL: JOUKOWSKI  (funktionentheorie/konforme-abbildungen)
     Links die Strömung um einen Kreis in der ζ-Ebene (Mittelpunkt
     μ = −ε + iκ, Radius R = |c − μ|, c = 1), rechts ihr Bild unter
     z = ζ + c²/ζ: ein Joukowski-Profil. Regler: Anstellwinkel α,
     Dicke ε/c, Wölbung κ/c; Umschalter: Zirkulation nach Kutta oder
     keine. Stromlinien = Höhenlinien der Stromfunktion
       ψ = U (r − R²/r) sin(θ − α) − Γ/(2π) ln(r/R),  ζ − μ = r e^{iθ},
     Kutta: Γ = −4π U R sin(α + β) mit c − μ = R e^{−iβ} (Γ gegen den
     Uhrzeigersinn). Beide Bilder sind um −α gedreht, damit die
     Anströmung waagrecht von links kommt.
     Auftriebsbeiwert c_A = 2|Γ|/(U·Sehne), Sehne aus dem Profil gemessen.
     ======================================================================= */

  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function inv(a) { var n = a[0] * a[0] + a[1] * a[1]; return [a[0] / n, -a[1] / n]; }
  function joukowskiAbb(z) { var q = inv(z); return [z[0] + q[0], z[1] + q[1]]; }

  var NR = 44, NT = 150, SMAX = Math.log(6);   /* Gitter in (ln(r/R), θ) */

  function joukowski(fig) {
    var z = { alpha: 6, dicke: 0.10, woelbung: 0.08, kutta: 0 };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Links die Strömung um einen Kreis, rechts dieselbe Strömung nach der Joukowski-Abbildung um ein Flügelprofil. Die Anströmung kommt von links.",
      function (b) {
        if (b >= 560) return Math.min((b - 84) / 2, 330) + 36;
        return 2 * Math.min(b - 16, 330) + 60;
      }, zeichnen);
    var knoepfe = auswahl(teil.bedienung, "Zirkulation", "Zirkulation wählen",
      ["nach Kutta", "keine"],
      function (i) { z.kutta = i; markiere(knoepfe, i); zeichnen(); });
    markiere(knoepfe, 0);
    regler(teil.regler, { name: "Anstellwinkel α", min: -6, max: 16, schritt: 0.5, wert: z.alpha,
      anzeige: function (v) { return zahl(v, 1) + "°"; } }, function (v) { z.alpha = v; zeichnen(); });
    regler(teil.regler, { name: "Dicke ε/c", min: 0, max: 0.25, schritt: 0.01, wert: z.dicke,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.dicke = v; zeichnen(); });
    regler(teil.regler, { name: "Wölbung κ/c", min: 0, max: 0.25, schritt: 0.01, wert: z.woelbung,
      anzeige: function (v) { return zahl(v, 2); } }, function (v) { z.woelbung = v; zeichnen(); });
    var werte = werteLeiste(teil.bedienung, [["gam", "Zirkulation Γ/(U c), im Uhrzeigersinn"], ["ca", "Auftriebsbeiwert"], ["sehne", "Sehne / c"]]);

    function zeichnen() {
      var Fl = flaeche, Bb = Fl.b;
      if (!Bb) return;
      Fl.leeren();
      var breit = Bb >= 560, P, xl, yl, xr, yr;
      if (breit) { P = Math.min((Bb - 84) / 2, 330); xl = (Bb - 2 * P - 68) / 2; yl = 26; xr = xl + P + 68; yr = 26; }
      else { P = Math.min(Bb - 16, 330); xl = (Bb - P) / 2; yl = 22; xr = xl; yr = P + 52; }

      var al = z.alpha * Math.PI / 180, U = 1;
      var mu = [-z.dicke, z.woelbung];
      var cm = [1 - mu[0], -mu[1]];                  /* c − μ */
      var R = Math.hypot(cm[0], cm[1]);
      var beta = -Math.atan2(cm[1], cm[0]);
      var gam = z.kutta === 0 ? -4 * Math.PI * U * R * Math.sin(al + beta) : 0;
      var dreh = [Math.cos(-al), Math.sin(-al)];      /* Anzeige um −α drehen */

      /* Maßstäbe: ζ-Feld halbe Breite 2,3; z-Feld halbe Breite 3,0 */
      var hl = 2.3, hr = 3.0, SL = P / (2 * hl), SR = P / (2 * hr);
      function LX(p) { return xl + P / 2 + p[0] * SL; }
      function LY(p) { return yl + P / 2 - p[1] * SL; }
      function RX(p) { return xr + P / 2 + p[0] * SR; }
      function RY(p) { return yr + P / 2 - p[1] * SR; }

      var nr = I.neueNr(), defs = s("defs", null, Fl.svg);
      [["l", xl, yl], ["r", xr, yr]].forEach(function (a) {
        var cp = s("clipPath", { id: "jk-" + a[0] + nr }, defs);
        s("rect", { x: a[1], y: a[2], width: P, height: P }, cp);
        s("rect", { "class": "gitter", x: a[1], y: a[2], width: P, height: P, fill: "none" }, Fl.svg);
      });
      var gl = s("g", { "clip-path": "url(#jk-l" + nr + ")" }, Fl.svg);
      var gr = s("g", { "clip-path": "url(#jk-r" + nr + ")" }, Fl.svg);

      /* Stromfunktion auf dem Gitter */
      var psi = [], pz = [], i, j;
      for (i = 0; i <= NR; i++) {
        var sx = SMAX * Math.pow(i / NR, 1.6), r = R * Math.exp(sx);
        psi.push([]); pz.push([]);
        for (j = 0; j <= NT; j++) {
          var th = 2 * Math.PI * j / NT;
          psi[i].push(U * (r - R * R / r) * Math.sin(th - al) - gam / (2 * Math.PI) * sx);
          pz[i].push([mu[0] + r * Math.cos(th), mu[1] + r * Math.sin(th)]);
        }
      }
      /* Höhenlinien (Marching Squares), Pfade für beide Felder */
      var abst = 0.32 * U, dl = [], dr = [];
      function zuL(p) { var q = mul(p, dreh); return LX(q).toFixed(1) + " " + LY(q).toFixed(1); }
      function zuR(p) { var q = mul(joukowskiAbb(p), dreh); return RX(q).toFixed(1) + " " + RY(q).toFixed(1); }
      function zw(p1, v1, p2, v2, lev) {
        var t = (lev - v1) / (v2 - v1);
        return [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
      }
      for (var k = -12; k <= 14; k++) {
        var lev = k * abst + 1e-9;
        for (i = 0; i < NR; i++) {
          for (j = 0; j < NT; j++) {
            var ec = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
            var schnitte = [];
            for (var e = 0; e < 4; e++) {
              var a = ec[e], b = ec[(e + 1) % 4];
              var va = psi[a[0]][a[1]], vb = psi[b[0]][b[1]];
              if ((va - lev) * (vb - lev) < 0) schnitte.push(zw(pz[a[0]][a[1]], va, pz[b[0]][b[1]], vb, lev));
            }
            for (var m = 0; m + 1 < schnitte.length; m += 2) {
              dl.push("M" + zuL(schnitte[m]) + "L" + zuL(schnitte[m + 1]));
              dr.push("M" + zuR(schnitte[m]) + "L" + zuR(schnitte[m + 1]));
            }
          }
        }
      }
      s("path", { "class": "kurve blau duenn", fill: "none", d: dl.join("") }, gl);
      s("path", { "class": "kurve blau duenn", fill: "none", d: dr.join("") }, gr);

      /* Kreis und Profil */
      var kreis = [], profil = [], xs = [];
      for (j = 0; j <= 240; j++) {
        var t2 = 2 * Math.PI * j / 240, p2 = [mu[0] + R * Math.cos(t2), mu[1] + R * Math.sin(t2)];
        var ql = mul(p2, dreh), w = joukowskiAbb(p2), qr = mul(w, dreh);
        kreis.push([LX(ql), LY(ql)]);
        profil.push([RX(qr), RY(qr)]);
        xs.push(w);
      }
      s("polygon", { "class": "figur", points: linienzug(kreis) }, gl);
      s("polygon", { "class": "figur", points: linienzug(profil) }, gr);
      /* Hinterkante und ihr Urbild ζ = c */
      var hk = mul([1, 0], dreh), hz = mul([2, 0], dreh);
      s("circle", { "class": "punkt", cx: LX(hk), cy: LY(hk), r: 3.5 }, gl);
      s("circle", { "class": "punkt", cx: RX(hz), cy: RY(hz), r: 3.5 }, gr);

      /* Sehne: größter Abstand eines Profilpunkts von der Hinterkante */
      var sehne = 0;
      xs.forEach(function (w2) { sehne = Math.max(sehne, Math.hypot(w2[0] - 2, w2[1])); });
      var cA = 2 * Math.abs(gam) / (U * sehne) * (gam <= 0 ? 1 : -1);

      txt(Fl.svg, xl + 4, yl - 8, "Kreis (ζ-Ebene)", "klein");
      txt(Fl.svg, xr + 4, yr - 8, "Profil (z-Ebene)", "klein");
      if (breit) {
        I.pfeil(Fl.svg, xl + P + 8, yl + P / 2, xr - 8, yl + P / 2);
        txt(Fl.svg, (xl + P + xr) / 2, yl + P / 2 - 8, "z = ζ + c²/ζ", "klein halo", "middle");
      }

      werte.gam.textContent = zahl(-gam, 2);
      if (gam === 0) werte.gam.textContent = "0";
      werte.ca.textContent = zahl(cA, 2);
      werte.sehne.textContent = zahl(sehne, 2);

      var st;
      if (z.kutta === 1) {
        /* Geschwindigkeit an der Hinterkante im ζ-Bild: −2U sin(α + β) */
        var kante = Math.sin(al + beta);
        st = Math.abs(kante) < 0.005 ?
          "Bei dieser Stellung (α + β ist null oder beinahe null) verlässt die Luft die Hinterkante schon ohne Zirkulation (fast) glatt. Auch mit der Kutta-Bedingung gibt es praktisch keinen Auftrieb." :
          "Ohne Zirkulation umströmt die Luft die scharfe Hinterkante von " + (kante > 0 ? "unten nach oben" : "oben nach unten") +
          ", und dort wäre die Geschwindigkeit unendlich groß. Auftrieb entsteht keiner, egal wie der Flügel angestellt ist. Schalte auf „nach Kutta“.";
      } else if (Math.abs(cA) < 0.02) {
        st = "Bei diesem Anstellwinkel verschwindet der Auftrieb (fast) ganz: α + β ist null oder beinahe null. Ein gewölbtes Profil braucht dafür einen negativen Anstellwinkel.";
      } else {
        st = "Die Zirkulation ist so gewählt, dass die Luft die Hinterkante glatt verlässt (Kutta-Bedingung). Daraus folgt der Auftriebsbeiwert " + zahl(cA, 2) +
          ". Mehr Anstellwinkel oder mehr Wölbung erhöhen ihn deutlich, mehr Dicke nur wenig." + (z.alpha > 12 ? " Ein echter Flügel würde hier schon abreißen; das kann die ideale Strömung nicht zeigen." : "");
      }
      teil.status.textContent = st;
    }

    zeichnen();
  }

  I.modell("joukowski", joukowski);
})(window.Interaktiv);
