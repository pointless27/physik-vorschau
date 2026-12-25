/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/schwarze-loecher.html
   =========================================================================
   Modelle: lochbahnen (neu 2026-12-19).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/schwarze-loecher.js"></script>
   Bausteine (leinwand, regler, knopf …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, regler = I.regler, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, tausender = I.tausender,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, mische = I.mische, zufall = I.zufall,
      wenigBewegung = I.wenigBewegung;

  /* =======================================================================
     MODELL: LOCHBAHNEN – Licht und Raumsonde um ein Schwarzes Loch
     Exakte Bahnen in der Schwarzschild-Raumzeit, Längen in Einheiten des
     Schwarzschild-Radius R_S = 2GM/c² (dann GM/c² = 1/2, c = 1), u = 1/r:
       Licht:  u'' + u = 3/2 · u²                     (' = d/dφ)
       Sonde:  u'' + u = 1/(2h²) + 3/2 · u²           (h = Drehimpuls je Masse)
     Eigenzeit der Sonde dτ/dφ = r²/h, Zeit weit draußen dt/dτ = E/(1 − 1/r),
     E² = (1 − 1/r₀)(1 + h²/r₀²) beim Start ohne Radialtempo.
     Tempo, gemessen von einem ruhenden Beobachter vor Ort:
       v/c = √(1 − (1 − 1/r)/E²).
     Kritischer Stoßparameter für Licht b_k = 3√3/2 R_S ≈ 2,598 R_S,
     Photonensphäre 1,5 R_S, innerste stabile Kreisbahn (ISCO) 3 R_S.
     Zahlen in km und ms für ein Loch mit 10 Sonnenmassen:
       R_S = 29,5 km, R_S/c = 98,5 µs.
     Integration: Runge-Kutta 4. Ordnung in φ.
     ======================================================================= */
  var RS_KM = 29.54, RS_ZEIT_MS = 0.09853, B_KRIT = 1.5 * Math.sqrt(3);
  var R0 = 10;                                      // Startabstand der Sonde
  var H_KREIS = Math.sqrt(0.5 * R0 * R0 / (R0 - 1.5));

  function rk4(u, w, dp, f) {
    var k1u = w, k1w = f(u);
    var k2u = w + 0.5 * dp * k1w, k2w = f(u + 0.5 * dp * k1u);
    var k3u = w + 0.5 * dp * k2w, k3w = f(u + 0.5 * dp * k2u);
    var k4u = w + dp * k3w, k4w = f(u + dp * k3u);
    return [u + dp / 6 * (k1u + 2 * k2u + 2 * k3u + k4u), w + dp / 6 * (k1w + 2 * k2w + 2 * k3w + k4w)];
  }

  /* Lichtstrahl von links mit Stoßparameter b (Vorzeichen = oben/unten) */
  function strahl(b) {
    var s = b < 0 ? -1 : 1, bb = Math.max(Math.abs(b), 1e-4), U0 = 1 / 150;
    var u = U0, w = Math.sqrt(Math.max(1 / (bb * bb) - U0 * U0 + U0 * U0 * U0, 0));
    var phi0 = Math.asin(Math.min(bb * U0, 1)), phi = phi0;
    var pkt = [], laenge = [0], umin = 0, schicksal = "frei";
    function f(x) { return -x + 1.5 * x * x; }
    pkt.push([-Math.cos(phi) / u, s * Math.sin(phi) / u]);
    for (var n = 0; n < 20000; n++) {
      var dp = u > 0.25 ? 0.006 : 0.02;
      var z = rk4(u, w, dp, f), davor = u;
      u = z[0]; w = z[1]; phi += dp;
      /* Der letzte Schritt schießt über den Rand hinaus (bis zu 0,02 rad, gut
         1°). Darum auf die Stelle zurück, an der u genau U0 ist. */
      if (u <= U0 && w < 0) {
        phi -= dp * (U0 - u) / (davor - u);
        u = U0;
      }
      if (u >= 1) { u = 1; schicksal = "gefangen"; }
      if (u > umin) umin = u;
      var p = [-Math.cos(phi) / u, s * Math.sin(phi) / u], q = pkt[pkt.length - 1];
      pkt.push(p);
      laenge.push(laenge[laenge.length - 1] + Math.hypot(p[0] - q[0], p[1] - q[1]));
      if (schicksal === "gefangen") break;
      if (u <= U0 && w < 0) break;
      if (phi - phi0 > 14 * Math.PI) { schicksal = "kreist"; break; }
    }
    var ablenkung = (phi + phi0 - Math.PI) * 180 / Math.PI;
    return { pkt: pkt, laenge: laenge, schicksal: schicksal, ablenkung: ablenkung, rmin: 1 / umin, b: b };
  }

  /* Bahn der Sonde: Start bei R0 ohne Radialtempo, Schwung = h / h_Kreis */
  function sondenbahn(schwung) {
    var h = schwung * H_KREIS, E = Math.sqrt((1 - 1 / R0) * (1 + h * h / (R0 * R0)));
    var u = 1 / R0, w = 0, phi = 0, tau = 0, t = 0;
    var konst = 0.5 / (h * h);
    function f(x) { return -x + konst + 1.5 * x * x; }
    var pkt = [[R0, 0, 0, 0]], wende = [], schicksal = "gebunden", rmin = R0, rmax = R0;
    var dp = 0.004;
    for (var n = 0; n < 60000; n++) {
      var r = 1 / u;
      var z = rk4(u, w, dp, f), u2 = z[0], w2 = z[1];
      var r2 = 1 / Math.max(u2, 1e-9), rm = 0.5 * (r + r2);
      var dtau = rm * rm / h * dp;
      tau += dtau;
      t += dtau * E / Math.max(1 - 1 / rm, 1e-6);
      if (w * w2 < 0) wende.push(phi + dp * Math.abs(w) / (Math.abs(w) + Math.abs(w2)));
      u = u2; w = w2; phi += dp;
      if (u >= 1) { u = 1; schicksal = "absturz"; }
      if (u <= 1 / 60) { schicksal = "flucht"; }
      r = 1 / u;
      rmin = Math.min(rmin, r); rmax = Math.max(rmax, r);
      pkt.push([r * Math.cos(phi), r * Math.sin(phi), tau, t]);
      if (schicksal !== "gebunden") break;
      if (phi > 2 * Math.PI * 9) break;
    }
    var drehung = null;
    if (wende.length >= 3) drehung = ((wende[2] - wende[0]) - 2 * Math.PI) * 180 / Math.PI;
    var vmax = Math.sqrt(Math.max(0, 1 - (1 - 1 / rmin) / (E * E)));
    return { pkt: pkt, schicksal: schicksal, rmin: rmin, rmax: rmax, drehung: drehung, E: E, h: h, vmax: vmax,
      umlaeufe: phi / (2 * Math.PI) };
  }

  /* Fächer aus Strahlen (einmal berechnet) */
  var FAECHER = null;
  function faecher() {
    if (FAECHER) return FAECHER;
    FAECHER = [];
    for (var b = -7.5; b <= 7.51; b += 0.5) FAECHER.push(strahl(b));
    [2.3, 2.55, 2.62, 2.75, -2.3, -2.55, -2.62, -2.75].forEach(function (b) { FAECHER.push(strahl(b)); });
    return FAECHER;
  }

  function lochbahnen(fig) {
    var z0 = { modus: 0, b: 2.62, schwung: 0.78, uhr: 0, spielt: false };
    var teil = geruest(fig);
    var wahl = auswahl(teil.bedienung, "Was fliegt:", "Lichtstrahlen oder Raumsonde wählen",
      ["Lichtstrahlen", "Raumsonde"], function (i) { z0.modus = i; neu(); });
    var bspLicht = auswahl(teil.bedienung, "Beispiele:", "Beispiel für den hellen Strahl",
      ["Weit vorbei", "Knapp vorbei", "Auf Messers Schneide", "Hinein"],
      function (i) { var b = [6, 3.2, 2.5992, 1.6][i]; reglerLicht.setze(b * 1000); z0.b = b; z0.modus = 0; neu(); });
    var bspSonde = auswahl(teil.bedienung, "Beispiele:", "Beispiel für die Bahn der Sonde",
      ["Fast ein Kreis", "Rosette", "Wirbelbahn", "Absturz"],
      function (i) { var s = [0.985, 0.82, 0.7626, 0.66][i]; reglerSonde.setze(s * 1000); z0.schwung = s; z0.modus = 1; neu(); });
    var bild = leinwand(teil.buehne, "lb-buehne", "Bahnen von Licht und Raumsonde um ein Schwarzes Loch",
      function (b) { return b < 560 ? Math.round(b * 1.12) : begrenze(b * 0.62, 380, 560); }, function () { malen(); });
    var reglerLicht = regler(teil.regler, {
      name: "Abstand des hellen Strahls", min: 0, max: 7500, schritt: 0.1, wert: z0.b * 1000,
      anzeige: function (v) { return zahl(v / 1000, 2) + " Schwarzschild-Radien"; }
    }, function (v) { z0.b = v / 1000; neu(); });
    var reglerSonde = regler(teil.regler, {
      name: "Schwung der Sonde (100 % = Kreisbahn)", min: 300, max: 1150, schritt: 0.1, wert: z0.schwung * 1000,
      anzeige: function (v) { return zahl(v / 10, 1) + " %"; }
    }, function (v) { z0.schwung = v / 1000; neu(); });
    var los = knopf(teil.knoepfe, "▶ Abspielen", "haupt", function () {
      if (z0.spielt) { z0.spielt = false; anzeigen(); return; }
      if (wenigBewegung) { z0.uhr = 1e9; zeigen(); return; }
      if (z0.uhr >= ende()) z0.uhr = 0;
      z0.spielt = true; anzeigen(); letzte = null; requestAnimationFrame(schritt);
    });
    knopf(teil.knoepfe, "Von vorn", null, function () { z0.uhr = 0; zeigen(); });
    var werteL = werteLeiste(teil.bedienung, [
      ["b", "Abstand von der Mittellinie"], ["s", "Schicksal des hellen Strahls"],
      ["a", "Ablenkung"], ["n", "Engster Abstand zum Loch"]
    ]);
    var werteS = werteLeiste(teil.bedienung, [
      ["bahn", "Bahn"], ["dreh", "Drehung je Umlauf"], ["rmin", "Engster Abstand"],
      ["v", "Tempo dort (vor Ort gemessen)"], ["tau", "Uhr der Sonde"], ["t", "Uhr weit draußen"]
    ]);
    var feldLicht = reglerLicht.input.parentNode, feldSonde = reglerSonde.input.parentNode;
    var dlL = werteL.b.parentNode.parentNode, dlS = werteS.bahn.parentNode.parentNode;

    var cache = {};
    function neu() {
      z0.uhr = wenigBewegung && z0.spielt ? 1e9 : 0;
      cache.strahl = strahl(z0.b);
      cache.bahn = sondenbahn(z0.schwung);
      zeigen();
    }
    function ende() {
      if (z0.modus === 0) return 70;                                   // Lauflänge der Photonen in R_S
      var p = cache.bahn.pkt; return p[p.length - 1][2];
    }
    var letzte = null;
    function schritt(j) {
      if (!z0.spielt) return;
      var dt = letzte === null ? 0 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      if (z0.modus === 0) {
        z0.uhr += dt * 7;
        if (z0.uhr > 70) z0.uhr = 0;                                    // Strahlen kommen immer wieder
      } else {
        z0.uhr += dt * tempoSonde();
        if (z0.uhr >= ende()) { z0.uhr = ende(); z0.spielt = false; }
      }
      zeigen();
      if (z0.spielt) requestAnimationFrame(schritt);
    }
    function tempoSonde() {                                           // Eigenzeit je Sekunde: ein Umlauf in rund 2 s
      var b = cache.bahn, a = 0.5 * (b.rmin + Math.min(b.rmax, 40));
      return 2 * Math.PI * Math.pow(a, 1.5) * Math.SQRT2 / 2.2;
    }

    function anzeigen() { los.textContent = z0.spielt ? "❚❚ Anhalten" : "▶ Abspielen"; }

    function zeigen() {
      var licht = z0.modus === 0;
      markiere(wahl, z0.modus);
      feldLicht.style.display = licht ? "" : "none";
      feldSonde.style.display = licht ? "none" : "";
      bspLicht[0].parentNode.style.display = licht ? "" : "none";
      bspSonde[0].parentNode.style.display = licht ? "none" : "";
      dlL.style.display = licht ? "" : "none";
      dlS.style.display = licht ? "none" : "";
      anzeigen();
      var satz;
      if (licht) {
        var s = cache.strahl;
        werteL.b.textContent = zahl(Math.abs(s.b), 2) + " Schwarzschild-Radien (" + tausender(Math.round(Math.abs(s.b) * RS_KM)) + " km)";
        werteL.s.textContent = s.schicksal === "gefangen" ? "fällt hinein" : s.schicksal === "kreist" ? "kreist sehr lange" : "entkommt";
        var umr = Math.floor(s.ablenkung / 360);
        werteL.a.textContent = s.schicksal === "gefangen" ? "keine, es ist weg" :
          zahl(s.ablenkung, s.ablenkung < 10 ? 1 : 0) + " Grad" + (umr >= 1 ? " (" + umr + "-mal ganz herum)" : "");
        werteL.n.textContent = s.schicksal === "gefangen" ? "0 (im Horizont)" : zahl(s.rmin, 2) + " Schwarzschild-Radien";
        if (s.schicksal === "gefangen") satz = "Der helle Strahl zielt zu nah: Unterhalb von 2,6 Schwarzschild-Radien Abstand verschluckt das Loch jedes Licht. Genau deshalb sieht man um ein Schwarzes Loch einen Schatten, der 2,6-mal so groß ist wie der Horizont.";
        else if (s.ablenkung > 300) satz = "Auf Messers Schneide: Knapp über 2,6 Schwarzschild-Radien wird das Licht so stark gebogen, dass es das Loch umrundet, bevor es entkommt. Es kreist dabei auf der Photonensphäre bei 1,5 Schwarzschild-Radien. Ein winziges bisschen näher, und es fällt hinein.";
        else if (s.ablenkung > 60) satz = "Das Licht wird kräftig umgelenkt. So nah am Loch reicht Newtons Schwerkraft zur Erklärung längst nicht mehr: Die gestrichelte Photonensphäre ist die Bahn, auf der Licht im Kreis laufen könnte.";
        else satz = "Hier draußen wird das Licht schwächer abgelenkt, aber immer noch zehntausendfach stärker als am Rand der Sonne (dort 0,00049 Grad). Schieb den Regler näher an die Mitte oder probier „Auf Messers Schneide“.";
      } else {
        var b = cache.bahn, p = b.pkt, k = indexZeit(p, z0.uhr), q = p[k];
        werteS.bahn.textContent = b.schicksal === "absturz" ? "Absturz nach " + zahl(b.umlaeufe, 1) + " Umläufen" :
          b.schicksal === "flucht" ? "fliegt davon" : (b.rmax - b.rmin) < 0.1 * b.rmax ? "fast ein Kreis" : b.rmin < 2.6 ? "Wirbelbahn" : "Rosette";
        werteS.dreh.textContent = b.drehung === null ? "–" : zahl(b.drehung, 0) + " Grad";
        werteS.rmin.textContent = (b.schicksal === "absturz" ? "Horizont" : zahl(b.rmin, 2) + " Schwarzschild-Radien (" + tausender(Math.round(b.rmin * RS_KM)) + " km)");
        werteS.v.textContent = b.schicksal === "absturz" ? "Lichtgeschwindigkeit am Horizont" : zahl(b.vmax * 100, 0) + " % der Lichtgeschwindigkeit";
        var tau = q[2] * RS_ZEIT_MS, tf = q[3] * RS_ZEIT_MS;
        werteS.tau.textContent = msText(tau);
        werteS.t.textContent = b.schicksal === "absturz" && k === p.length - 1 ? "unendlich (die Sonde erstarrt am Horizont)" : msText(tf);
        if (b.schicksal === "absturz") satz = "Zu wenig Schwung: Unterhalb von 3 Schwarzschild-Radien gibt es keine stabile Bahn mehr. Die Sonde stürzt in den Horizont. Ihre eigene Uhr zeigt eine endliche Zeit, von weit draußen gesehen wird sie dagegen immer langsamer und erreicht den Horizont nie.";
        else if (b.rmin < 2.6) satz = "Eine Wirbelbahn: Die Sonde taucht tief hinunter, kreist ein paar Mal dicht am Loch und wird dann wieder hinausgeschleudert. Bei Newton gäbe es so etwas nicht, dort wäre jede Bahn eine Ellipse.";
        else if ((b.rmax - b.rmin) >= 0.1 * b.rmax) satz = "Die Bahn schließt sich nicht: Nach jedem Umlauf ist der Punkt größter Annäherung um " + zahl(b.drehung, 0) + " Grad weitergewandert. Beim Merkur um die Sonne sind es 0,1 Bogensekunden pro Umlauf, hier entsteht eine Rosette. Vergleich die beiden Uhren: Die Sonde altert langsamer.";
        else satz = "Fast eine Kreisbahn, " + zahl(R0, 0) + " Schwarzschild-Radien vom Loch. Die Sonde rast mit " + zahl(b.vmax * 100, 0) + " Prozent der Lichtgeschwindigkeit, und ihre Uhr geht um " + zahl((1 - p[p.length - 1][2] / p[p.length - 1][3]) * 100, 0) + " Prozent langsamer als eine Uhr weit draußen.";
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
      bild.canvas.setAttribute("aria-label", (licht ? "Lichtstrahlen um ein Schwarzes Loch. " : "Bahn einer Raumsonde um ein Schwarzes Loch. ") + satz);
      malen();
    }
    function msText(ms) {
      if (!isFinite(ms)) return "unendlich";
      return ms < 10 ? zahl(ms, 2) + " ms" : ms < 1000 ? zahl(ms, 0) + " ms" : zahl(ms / 1000, 2) + " s";
    }
    function indexZeit(p, tau) {
      var lo = 0, hi = p.length - 1;
      if (tau >= p[hi][2]) return hi;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (p[m][2] <= tau) lo = m; else hi = m; }
      return lo;
    }

    /* ---------- Zeichnen ---------- */
    var sterne = (function () { var r = zufall(77), l = []; for (var i = 0; i < 260; i++) l.push([r(), r(), r()]); return l; })();
    var ansicht = { k: 0, cx: 0, cy: 0 };
    function malen() {
      if (!cache.strahl) return;
      var c = bild.ctx, B = bild.b, H = bild.h, licht = z0.modus === 0, schmal = B < 560;
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), titel = farbe("hr-titel");
      var gold = farbe("stern-he"), blau = farbe("stern-sn-3"), rot = farbe("stern-sn-2"), weiss = [255, 255, 255, 1];
      c.save();
      c.clearRect(0, 0, B, H);
      rund(c, 0, 0, B, H, 12); c.fillStyle = rgba(himmel); c.fill(); c.clip();
      sterne.forEach(function (s) { c.fillStyle = rgba(text, 0.12 + s[2] * 0.3); c.fillRect(s[0] * B, s[1] * H, 1.2, 1.2); });

      var k, cx, cy;
      if (licht) {
        k = Math.min(H / 2 / 8.6, B / 2 / (schmal ? 8.2 : 12.5)); cx = B * (schmal ? 0.56 : 0.6); cy = H / 2;
      } else {
        var bb = cache.bahn, rv = begrenze((bb.schicksal === "flucht" ? 24 : bb.rmax) * 1.1, 6, 26);
        k = Math.min(B, H) / 2 / rv; cx = B / 2; cy = H / 2;
      }
      ansicht = { k: k, cx: cx, cy: cy };
      function X(x) { return cx + x * k; } function Y(y) { return cy - y * k; }

      /* Glühen um das Loch und Hilfskreise */
      var gl = c.createRadialGradient(cx, cy, k * 1.0, cx, cy, k * 4.2);
      gl.addColorStop(0, rgba(gold, 0.22)); gl.addColorStop(0.35, rgba(rot, 0.08)); gl.addColorStop(1, rgba(rot, 0));
      c.fillStyle = gl; c.beginPath(); c.arc(cx, cy, k * 4.2, 0, 2 * Math.PI); c.fill();
      kreisLinie(c, cx, cy, 1.5 * k, rgba(gold, 0.75), [4, 4]);
      kreisLinie(c, cx, cy, 3 * k, rgba(blau, 0.6), [2, 5]);
      if (licht) kreisLinie(c, cx, cy, B_KRIT * k, rgba(text, 0.22), [1, 6]);

      if (licht) malenLicht(c, X, Y, k, gold, weiss, text);
      else malenSonde(c, X, Y, k, gold, blau, weiss, text);

      /* Das Loch selbst */
      c.fillStyle = "#000"; c.beginPath(); c.arc(cx, cy, k, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = rgba(gold, 0.5); c.lineWidth = 1; c.stroke();

      /* Beschriftungen der Kreise */
      var schild = function (r, w, t, f) {
        var x = cx + r * k * Math.cos(w), y = cy - r * k * Math.sin(w);
        schrift(c, "600 11px", f, t, x + 4, y - 3, "left", himmel);
      };
      if (k * 3 > 60) {
        schild(3, licht ? 2.2 : 0.75, "innerste stabile Bahn", rgba(blau, 1));
        schild(1.5, licht ? 2.5 : 1.0, "Photonensphäre", rgba(gold, 1));
        schrift(c, "600 11px", rgba(text, 0.85), "Horizont", cx, cy + 4, "center", null);
      }
      /* Maßstab: Schwarzschild-Radius */
      var my = H - 16, mx = 16;
      c.strokeStyle = rgba(text, 0.7); c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(mx, my - 4); c.lineTo(mx, my); c.lineTo(mx + k, my); c.lineTo(mx + k, my - 4); c.stroke();
      schrift(c, "500 11px", rgba(schwach), schmal ? "Schwarzschild-Radius: 30 km" : "Schwarzschild-Radius: 30 km (bei 10 Sonnenmassen)", mx + k + 8, my, "left", himmel);
      schrift(c, schmal ? "700 14px" : "700 16px", rgba(titel), licht ? "Licht" : "Raumsonde", B - 14, schmal ? 22 : 26, "right", himmel);
      c.restore();
    }

    function malenLicht(c, X, Y, k, gold, weiss, text) {
      var fa = faecher(), s = z0.uhr, spielt = z0.spielt || s > 0;
      c.lineCap = "round"; c.lineJoin = "round";
      fa.forEach(function (st) {
        var f = st.schicksal === "gefangen" ? rgba(text, 0.18) : rgba(gold, 0.26);
        weg(c, st, X, Y, spielt ? s : 1e9, f, 1);
      });
      var hs = cache.strahl;
      weg(c, hs, X, Y, spielt ? s : 1e9, rgba(weiss, 0.95), 2.2);
      if (spielt) {
        c.globalCompositeOperation = "lighter";
        fa.concat([hs]).forEach(function (st) { kopf(c, st, X, Y, s, st === hs ? 9 : 5, st === hs ? weiss : gold); });
        c.globalCompositeOperation = "source-over";
      }
    }
    /* Strahl bis zur Lauflänge s zeichnen (Start der Lauflänge bei x = −14) */
    function start(st) { var p = st.pkt, i = 0; while (i < p.length - 1 && p[i][0] < -14 && Math.abs(p[i][1]) < 60) i++; return st.laenge[i]; }
    function weg(c, st, X, Y, s, f, lw) {
      var p = st.pkt, L = st.laenge, s0 = start(st);
      c.strokeStyle = f; c.lineWidth = lw; c.beginPath();
      var anf = false;
      for (var i = 0; i < p.length; i++) {
        if (L[i] - s0 > s) break;
        if (Math.abs(p[i][0]) > 40 || Math.abs(p[i][1]) > 40) { anf = false; continue; }
        if (!anf) { c.moveTo(X(p[i][0]), Y(p[i][1])); anf = true; } else c.lineTo(X(p[i][0]), Y(p[i][1]));
      }
      c.stroke();
    }
    function kopf(c, st, X, Y, s, r, f) {
      var p = st.pkt, L = st.laenge, s0 = start(st), ziel = s0 + s;
      if (ziel > L[L.length - 1]) return;
      var lo = 0, hi = L.length - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (L[m] <= ziel) lo = m; else hi = m; }
      var q = p[lo], x = X(q[0]), y = Y(q[1]);
      var rr = Math.hypot(q[0], q[1]), dunkel = st.schicksal === "gefangen" ? begrenze((rr - 1) / 1.5, 0, 1) : 1;
      var g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(weiss(), dunkel)); g.addColorStop(0.3, rgba(f, 0.8 * dunkel)); g.addColorStop(1, rgba(f, 0));
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    }
    function weiss() { return [255, 255, 255, 1]; }

    function malenSonde(c, X, Y, k, gold, blau, weissF, text) {
      var b = cache.bahn, p = b.pkt, spielt = z0.spielt || z0.uhr > 0;
      var iEnde = spielt ? indexZeit(p, z0.uhr) : p.length - 1;
      /* Bahn: ältere Teile schwächer */
      c.lineCap = "round"; c.lineJoin = "round";
      var stueck = 40;
      for (var a = 0; a < iEnde; a += stueck) {
        var e = Math.min(a + stueck, iEnde), alter = (iEnde - e) / Math.max(iEnde, 1);
        c.strokeStyle = rgba(mische(blau, weissF, 0.35), spielt ? 0.25 + 0.7 * (1 - alter) : 0.75);
        c.lineWidth = spielt ? 1.2 + 1.2 * (1 - alter) : 1.6;
        c.beginPath(); c.moveTo(X(p[a][0]), Y(p[a][1]));
        for (var i = a + 1; i <= e; i++) c.lineTo(X(p[i][0]), Y(p[i][1]));
        c.stroke();
      }
      /* Startpunkt */
      c.fillStyle = rgba(text, 0.6); c.beginPath(); c.arc(X(R0), Y(0), 3, 0, 2 * Math.PI); c.fill();
      schrift(c, "500 11px", rgba(text, 0.8), "Start", X(R0) + 6, Y(0) + 14, "left", farbe("hr-himmel"));
      /* Sonde */
      var q = p[indexZeit(p, z0.uhr)], x = X(q[0]), y = Y(q[1]);
      var gl = c.createRadialGradient(x, y, 0, x, y, 12);
      gl.addColorStop(0, "rgba(255,255,255,1)"); gl.addColorStop(0.35, rgba(gold, 0.85)); gl.addColorStop(1, rgba(gold, 0));
      c.fillStyle = gl; c.beginPath(); c.arc(x, y, 12, 0, 2 * Math.PI); c.fill();
    }

    neu();
  }

  function kreisLinie(c, x, y, r, f, strich) {
    c.save(); c.setLineDash(strich); c.strokeStyle = f; c.lineWidth = 1.2;
    c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.stroke(); c.restore();
  }
  function rund(c, x, y, b, h2, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + b - r, y); c.quadraticCurveTo(x + b, y, x + b, y + r);
    c.lineTo(x + b, y + h2 - r); c.quadraticCurveTo(x + b, y + h2, x + b - r, y + h2);
    c.lineTo(x + r, y + h2); c.quadraticCurveTo(x, y + h2, x, y + h2 - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  function schrift(c, art, farbeText, inhalt, x, y, anker, rand) {
    c.font = art + " Inter, system-ui, sans-serif";
    c.textAlign = anker || "left";
    c.textBaseline = "alphabetic";
    if (rand) {
      c.lineJoin = "round";
      c.lineWidth = 3.5;
      c.strokeStyle = rgba(rand, 0.9);
      c.strokeText(inhalt, x, y);
    }
    c.fillStyle = farbeText;
    c.fillText(inhalt, x, y);
  }

  I.modell("lochbahnen", lochbahnen);
})(window.Interaktiv);
