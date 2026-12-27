/* =========================================================================
   WINDKANAL, RECHENKERN: strömende Luft um eine beliebige Form (2D)
   =========================================================================
   window.WindStroemung.neu(nx, ny) liefert ein Rechengitter. Verfahren:
   Gitter-Boltzmann (D2Q9). In jeder Zelle stehen neun Zahlen: wie viel Luft
   gerade in welche der neun Richtungen unterwegs ist (ruhend, vier gerade,
   vier schräg). Jeder Schritt besteht aus zwei Teilen:
     1. Strömen: Jede Portion rückt eine Zelle weiter. Trifft sie auf den
        Körper, prallt sie zurück (Haftbedingung: Luft klebt an der Wand).
     2. Stoßen: In jeder Zelle gleichen sich die Portionen an.
   Daraus folgen im Mittel die Navier-Stokes-Gleichungen. Kräfte: Der Impuls
   aller zurückprallenden Portionen ist genau die Kraft auf den Körper.

   Zähigkeit: nu = (tau − 1/2)/3 in Gittereinheiten. Dazu das Wirbelmodell
   von Smagorinsky (kleine Wirbel, die nicht mehr ins Gitter passen, bremsen
   wie zusätzliche Zähigkeit) und eine geglättete („regularisierte“) Stoß-
   Regel, damit die Rechnung auch bei scharfen Ecken stabil bleibt.

   Ränder: links strömt Luft mit u0 herein. Oben und unten läuft die Wand
   mit u0 mit: In der Luft ist das ungestörte Strömung, am Boden ist es das
   mitlaufende Band eines echten Fahrzeug-Windkanals. Rechts freier Auslauf.

   Felder je Zelle k = y·nx + x (y nach unten wie im Bild):
     ux, uy   Geschwindigkeit in Gittereinheiten (u0 ist etwa 0,1)
     rho      Dichte, der Druckunterschied ist (rho − 1)/3
     fest     1 = Körper
   kraftX (nach rechts), kraftY (nach unten): Kraft auf den Körper, gemittelt
   über die Schritte des letzten Aufrufs von rechne(n).
   Läuft ohne Browser (node), Prüfung siehe _doku/universum.md.
   ========================================================================= */
(function () {
  "use strict";

  var CX = [0, 1, 0, -1, 0, 1, -1, -1, 1];
  var CY = [0, 0, 1, 0, -1, 1, 1, -1, -1];
  var GEGEN = [0, 3, 4, 1, 2, 7, 8, 5, 6];
  var W = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36];

  function neu(nx, ny) {
    var n = nx * ny, i, k;
    var f = [], g = [];
    for (i = 0; i < 9; i++) { f.push(new Float32Array(n)); g.push(new Float32Array(n)); }
    var S = {
      nx: nx, ny: ny, u0: 0.1, nu: 0.002, smago: 0.14,
      ux: new Float32Array(n), uy: new Float32Array(n), rho: new Float32Array(n),
      fest: new Uint8Array(n), kraftX: 0, kraftY: 0, schritte: 0,
      offenOben: false, offenUnten: false, unruhe: 0.03
    };
    var art = new Uint8Array(n);      // 0 = freie Luft, 1 = Luft am Körper, 2 = Körper
    var q = new Float64Array(9);

    function gleich(ziel, k, r, u, v) {
      var uu = 1.5 * (u * u + v * v);
      for (var i = 0; i < 9; i++) {
        var cu = 3 * (CX[i] * u + CY[i] * v);
        ziel[i][k] = W[i] * r * (1 + cu + 0.5 * cu * cu - uu);
      }
    }

    /* Alles auf ungestörten Wind setzen */
    S.start = function () {
      for (var k = 0; k < n; k++) {
        var u = S.fest[k] ? 0 : S.u0;
        S.ux[k] = u; S.uy[k] = 0; S.rho[k] = 1;
        gleich(f, k, 1, u, 0);
      }
      S.schritte = 0; S.kraftX = S.kraftY = 0;
    };

    /* Neue Form einsetzen (Uint8Array, 1 = Körper); die Strömung läuft weiter */
    S.setzeForm = function (maske) {
      var x, y, k, i;
      for (k = 0; k < n; k++) {
        var neuFest = maske[k] ? 1 : 0;
        if (S.fest[k] && !neuFest) { S.ux[k] = 0; S.uy[k] = 0; S.rho[k] = 1; gleich(f, k, 1, 0, 0); }
        if (neuFest) { S.ux[k] = 0; S.uy[k] = 0; S.rho[k] = 1; }
        S.fest[k] = neuFest;
      }
      for (y = 0; y < ny; y++) for (x = 0; x < nx; x++) {
        k = y * nx + x;
        /* der äußerste Rand bleibt immer Luft */
        if (x < 1 || y < 1 || x > nx - 2 || y > ny - 2) { S.fest[k] = 0; art[k] = 0; continue; }
        if (S.fest[k]) { art[k] = 2; continue; }
        art[k] = 0;
        for (i = 1; i < 9; i++) if (maske[k + CX[i] + CY[i] * nx]) { art[k] = 1; break; }
      }
    };

    function rand() {
      var x, y, k, u0 = S.u0;
      /* Decke und Boden. „Offen“ heißt: Die Luft darf dort ausweichen wie im
         Freien (nach oben oder unten so schnell wie in der Nachbarzeile, in
         Windrichtung mit Windtempo, Druck wie draußen). Sonst läuft der
         Rand mit Windtempo mit, das ist das Laufband unter einem Auto. */
      for (x = 0; x < nx; x++) {
        var a1 = u0, b1 = 0;
        k = x;
        if (S.offenOben) b1 = S.uy[k + nx];
        gleich(f, k, 1, a1, b1); S.ux[k] = a1; S.uy[k] = b1; S.rho[k] = 1;
        a1 = u0; b1 = 0;
        k = (ny - 1) * nx + x;
        if (S.offenUnten) b1 = S.uy[k - nx];
        gleich(f, k, 1, a1, b1); S.ux[k] = a1; S.uy[k] = b1; S.rho[k] = 1;
      }
      /* Einlauf links: Windtempo mit einem Hauch Unruhe. Ohne sie bliebe die
         Strömung um eine genau mittig stehende Kugel für immer spiegelgleich,
         und die Wirbel hinter ihr würden sich nie abwechselnd lösen. */
      var zeit = S.schritte * 0.013;
      for (y = 1; y < ny - 1; y++) {
        k = y * nx;
        var w1 = S.unruhe * u0 * Math.sin(zeit + 9 * y / ny);
        gleich(f, k, 1, u0, w1); S.ux[k] = u0; S.uy[k] = w1; S.rho[k] = 1;
        /* Auslauf: Tempo der Nachbarzelle, Druck wie draußen */
        k = y * nx + nx - 1;
        var a = S.ux[k - 1], b = S.uy[k - 1];
        if (a < 0) a = 0;
        gleich(f, k, 1, a, b); S.ux[k] = a; S.uy[k] = b; S.rho[k] = 1;
      }
    }

    function schritt() {
      var f0 = f[0], f1 = f[1], f2 = f[2], f3 = f[3], f4 = f[4], f5 = f[5], f6 = f[6], f7 = f[7], f8 = f[8];
      var g0 = g[0], g1 = g[1], g2 = g[2], g3 = g[3], g4 = g[4], g5 = g[5], g6 = g[6], g7 = g[7], g8 = g[8];
      var ux = S.ux, uy = S.uy, rh = S.rho;
      var tau0 = 3 * S.nu + 0.5, tau0q = tau0 * tau0;
      var sm = 18 * Math.SQRT2 * S.smago * S.smago;
      var kx = 0, ky = 0;
      for (var y = 1; y < ny - 1; y++) {
        /* kurz vor dem Auslauf zäher rechnen, das schluckt Wirbel und Schall */
        for (var x = 1, k = y * nx + 1; x < nx - 1; x++, k++) {
          var a = art[k];
          if (a === 2) continue;
          var q0 = f0[k], q1, q2, q3, q4, q5, q6, q7, q8;
          if (a === 0) {
            q1 = f1[k - 1]; q2 = f2[k - nx]; q3 = f3[k + 1]; q4 = f4[k + nx];
            q5 = f5[k - nx - 1]; q6 = f6[k - nx + 1]; q7 = f7[k + nx + 1]; q8 = f8[k + nx - 1];
          } else {
            q[0] = q0;
            for (var i = 1; i < 9; i++) {
              var von = k - CX[i] - CY[i] * nx;
              if (art[von] === 2) {
                var p = f[GEGEN[i]][k];           // lief auf den Körper zu und kommt zurück
                q[i] = p;
                kx -= 2 * p * CX[i]; ky -= 2 * p * CY[i];
              } else q[i] = f[i][von];
            }
            q1 = q[1]; q2 = q[2]; q3 = q[3]; q4 = q[4]; q5 = q[5]; q6 = q[6]; q7 = q[7]; q8 = q[8];
          }
          var r = q0 + q1 + q2 + q3 + q4 + q5 + q6 + q7 + q8;
          var u = (q1 - q3 + q5 - q6 - q7 + q8) / r;
          var v = (q2 - q4 + q5 + q6 - q7 - q8) / r;
          /* Notbremse gegen Ausreißer an Ecken */
          var t2 = u * u + v * v;
          if (t2 > 0.09) { var s = 0.3 / Math.sqrt(t2); u *= s; v *= s; t2 = 0.09; }
          if (!(r > 0.6)) r = 0.6; else if (r > 1.6) r = 1.6;
          ux[k] = u; uy[k] = v; rh[k] = r;
          /* Spannung aus dem Ungleichgewicht: Pi = Summe f·c·c − Gleichgewicht */
          var pxx = q1 + q3 + q5 + q6 + q7 + q8 - r * (1 / 3 + u * u);
          var pyy = q2 + q4 + q5 + q6 + q7 + q8 - r * (1 / 3 + v * v);
          var pxy = q5 - q6 + q7 - q8 - r * u * v;
          var tau = tau0;
          if (x > nx - 14) tau += 0.03 * (x - nx + 14);
          tau = 0.5 * (tau + Math.sqrt((tau === tau0 ? tau0q : tau * tau) + sm * Math.sqrt(pxx * pxx + pyy * pyy + 2 * pxy * pxy) / r));
          var b = 1 - 1 / tau;                     // so viel Ungleichgewicht bleibt nach dem Stoß
          pxx *= b; pyy *= b; pxy *= b;
          var e = 1 - 1.5 * t2, rg = r / 9, rs = r / 36;
          var u3 = 3 * u, v3 = 3 * v;
          g0[k] = 4 * rg * e - (2 / 3) * (pxx + pyy);
          var ax = rg * (e + 0.5 * u3 * u3) + pxx / 3 - pyy / 6, bx = rg * u3;
          g1[k] = ax + bx; g3[k] = ax - bx;
          var ay = rg * (e + 0.5 * v3 * v3) + pyy / 3 - pxx / 6, by = rg * v3;
          g2[k] = ay + by; g4[k] = ay - by;
          var d = u3 + v3, h = (pxx + pyy) / 12;
          var c1 = rs * (e + 0.5 * d * d) + h + pxy / 4, d1 = rs * d;
          g5[k] = c1 + d1; g7[k] = c1 - d1;
          d = v3 - u3;
          var c2 = rs * (e + 0.5 * d * d) + h - pxy / 4, d2 = rs * d;
          g6[k] = c2 + d2; g8[k] = c2 - d2;
        }
      }
      /* Steht der Körper auf dem Boden (oder stößt an die Decke), drückt die
         Luft der Randzeile ebenfalls auf ihn. Ohne diesen Anteil fehlte der
         Luftdruck unter den Füßen, und die Form würde scheinbar angesaugt. */
      for (var rz = 0; rz < 2; rz++) {
        var yr = rz ? ny - 1 : 0, dy = rz ? -1 : 1;
        for (var xr = 1; xr < nx - 1; xr++) {
          var kr = yr * nx + xr;
          for (var j = 1; j < 9; j++) {
            if (CY[j] !== dy || art[kr + CX[j] + dy * nx] !== 2) continue;
            var pr = f[j][kr];
            ky += 2 * pr * CY[j];          // nur der Druck; das Laufband soll nicht an den Füßen zerren
          }
        }
      }
      var t = f; f = g; g = t;
      S.schritte++;
      sumX += kx; sumY += ky;
    }
    var sumX = 0, sumY = 0;

    S.rechne = function (m) {
      sumX = sumY = 0;
      for (var i = 0; i < m; i++) { rand(); schritt(); }
      if (m > 0) { S.kraftX = sumX / m; S.kraftY = sumY / m; }
    };
    S.start();
    return S;
  }

  var raus = { neu: neu };
  if (typeof window !== "undefined") window.WindStroemung = raus;
  if (typeof module !== "undefined") module.exports = raus;
})();
