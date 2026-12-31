/* =========================================================================
   Modell der Themenseite alltag/luftballons: zwei Ballons an einem Röhrchen.

   PHYSIK (wie auf der Seite, alles in Python nachgerechnet):
     Überdruck im Ballon   p(λ) = P0 · (1/λ − 1/λ^7) · (1 + λ²/10)
     λ = Radius / Radius des schlaffen Ballons
     P0 = 2 · s1 · d0/r0 = 2 · 3 bar · 0,005 = 3,0 kPa
     (Mooney-Rivlin-Gummi mit den Werten aus Müller und Struchtrup,
      „Inflating a rubber balloon“, Math. Mech. Solids 7, 569, 2002)
     Gipfel bei λ = 1,476 (2,24 kPa), Tal bei λ = 3,143 (1,90 kPa).
   Offenes Ventil: Luft strömt vom höheren zum niedrigeren Druck. Der
   Überdruck ist nur 2 % des Luftdrucks, die Luft wird also kaum
   zusammengedrückt: Die Summe der Volumen λ_A³ + λ_B³ bleibt erhalten.
   Die Zeit ist nicht maßstäblich (Strömung proportional zum
   Druckunterschied, Tempo fürs Zuschauen gewählt).
   ========================================================================= */

(function (I) {
  "use strict";

  var zahl = I.zahl, begrenze = I.begrenze, knopf = I.knopf, regler = I.regler,
      werteLeiste = I.werteLeiste, geruest = I.geruest,
      auswahl = I.auswahl, markiere = I.markiere, leinwand = I.leinwand,
      farbe = I.farbe, rgba = I.rgba, wenigBewegung = I.wenigBewegung;

  var P0 = 3.0;                 // kPa
  var L_MIN = 1.05, L_MAX = 6.5;
  var L_GIPFEL = 1.476;
  var FAELLE = [[1.6, 3.0], [1.2, 1.4], [2.0, 6.0]];

  function druck(l) {
    return P0 * (1 / l - Math.pow(l, -7)) * (1 + l * l / 10);
  }

  function ballonpaar(fig) {
    var z = { a: 1.6, b: 3.0, a0: 1.6, b0: 3.0, offen: false, fertig: false, spielt: false };
    var teil = geruest(fig);

    var wahl = auswahl(teil.bedienung, "Start:", "Anfangsgrößen wählen",
      ["Klein gegen groß", "Beide fast schlaff", "Mittel gegen prall"], function (i) {
        ra.setze(FAELLE[i][0]); rb.setze(FAELLE[i][1]);
        neu(FAELLE[i][0], FAELLE[i][1]); markiere(wahl, i);
      });

    function fach(w) { return zahl(w, 2) + "-fach"; }
    var ra = regler(teil.regler, { name: "Ballon A (blau): Radius", min: L_MIN, max: L_MAX, schritt: 0.05, wert: z.a, anzeige: fach },
      function (w) { neu(w, z.b0); markiere(wahl, -1); });
    var rb = regler(teil.regler, { name: "Ballon B (rot): Radius", min: L_MIN, max: L_MAX, schritt: 0.05, wert: z.b, anzeige: fach },
      function (w) { neu(z.a0, w); markiere(wahl, -1); });

    var bild = leinwand(teil.buehne, "bp-buehne",
      "Zwei Ballons an einem Röhrchen mit Ventil und daneben die Druckkurve eines Ballons mit je einem Punkt für jeden Ballon",
      function (b) { return b < 560 ? Math.round(b * 1.4) : begrenze(b * 0.46, 300, 380); },
      function () { malen(); });

    var los = knopf(teil.knoepfe, "Ventil öffnen", "haupt", function () {
      if (z.offen) return;
      z.offen = true;
      if (wenigBewegung) { while (!z.fertig) schritt(0.05); anzeigen(); malen(); return; }
      z.spielt = true; letzte = null; anzeigen(); requestAnimationFrame(takt);
    });
    knopf(teil.knoepfe, "Zurück", null, function () { neu(z.a0, z.b0); });

    var werte = werteLeiste(teil.bedienung, [["a", "Überdruck in A"], ["b", "Überdruck in B"], ["s", "Luft strömt"]]);

    function neu(a, b) {
      z.a = z.a0 = a; z.b = z.b0 = b;
      z.offen = false; z.fertig = false; z.spielt = false;
      anzeigen(); malen();
    }

    /* Ein Zeitschritt: Volumen (in Einheiten des schlaffen Ballons) wandert
       vom höheren zum niedrigeren Druck, die Summe bleibt erhalten. */
    function schritt(dt) {
      var n = 20, i, va = Math.pow(z.a, 3), vb = Math.pow(z.b, 3), d, q;
      var tempo = 0.9 * (va + vb);
      for (i = 0; i < n; i++) {
        d = druck(Math.cbrt(va)) - druck(Math.cbrt(vb));
        q = tempo * d * dt / n;
        q = begrenze(q, -(vb - 1), va - 1);     // kein Ballon wird kleiner als schlaff
        va -= q; vb += q;
      }
      z.a = Math.cbrt(va); z.b = Math.cbrt(vb);
      if (Math.abs(druck(z.a) - druck(z.b)) < 0.002) z.fertig = true;
    }

    var letzte = null;
    function takt(j) {
      if (!z.spielt) return;
      var dt = letzte === null ? 0.016 : Math.min((j - letzte) / 1000, 0.05);
      letzte = j;
      schritt(dt);
      if (z.fertig) z.spielt = false;
      anzeigen(); malen();
      if (z.spielt) requestAnimationFrame(takt);
    }

    function anzeigen() {
      var pa = druck(z.a), pb = druck(z.b), gleichDruck = Math.abs(pa - pb) < 0.002;
      los.disabled = z.offen;
      werte.a.textContent = zahl(pa, 2) + " kPa";
      werte.b.textContent = zahl(pb, 2) + " kPa";
      werte.s.textContent = gleichDruck ? "gar nicht" : pa > pb ? "von A nach B" : "von B nach A";
      var satz, klein, gross;
      if (!z.offen) {
        if (gleichDruck) {
          satz = "Ventil zu. In beiden Ballons herrscht derselbe Druck, beim Öffnen strömt nichts.";
        } else {
          satz = "Ventil zu. Der Druck ist in Ballon " + (pa > pb ? "A" : "B") + " höher" +
            ((pa > pb) === (z.a < z.b) ? ", also im kleineren Ballon." : ", also im größeren Ballon.");
        }
      } else if (!z.fertig) {
        satz = "Ventil offen: Luft strömt " + (pa > pb ? "von A nach B." : "von B nach A.");
      } else if (Math.abs(z.a - z.b) < 0.02) {
        satz = Math.abs(z.a0 - z.b0) < 0.02 ? "Druck ausgeglichen. Es ist nichts geströmt."
          : "Druck ausgeglichen: Beide Ballons sind jetzt gleich groß (" + zahl(z.a, 2) + "-fach).";
      } else {
        klein = z.a0 < z.b0 ? "A" : "B"; gross = z.a0 < z.b0 ? "B" : "A";
        if ((z.a0 < z.b0) === (z.a < z.a0)) {
          satz = "Druck ausgeglichen, aber die Ballons sind ungleicher als vorher: Der kleinere Ballon " +
            klein + " hat den größeren Ballon " + gross + " weiter aufgeblasen.";
        } else {
          satz = "Druck ausgeglichen: Der größere Ballon " + gross + " hat Luft an den kleineren abgegeben, gleich groß sind sie aber nicht geworden.";
        }
      }
      if (teil.status.textContent !== satz) teil.status.textContent = satz;
    }

    function malen() {
      var c = bild.ctx, b = bild.b, h = bild.h;
      var blau = farbe("hr-b"), rot = farbe("stern-nebel-2"), text = farbe("hr-text"),
          schwach = farbe("hr-text-schwach"), linie = farbe("hr-linie");
      c.fillStyle = rgba(farbe("hr-himmel"));
      c.fillRect(0, 0, b, h);
      var schmal = b < 560;
      /* Felder: Ballons (links oder oben), Diagramm (rechts oder unten) */
      var bx = 0, by = 0, bb = schmal ? b : Math.round(b * 0.47), bh = schmal ? Math.round(h * 0.48) : h;
      var dx = schmal ? 0 : bb, dy = schmal ? bh : 0, db = schmal ? b : b - bb, dh = schmal ? h - bh : h;

      /* ---------- Ballons ---------- */
      var rohr = 26, rand = 12;
      /* Maßstab fest, solange beide Ballons zusammen nicht breiter als 9,7 Radien
         des schlaffen Ballons sind; nur bei zwei sehr prallen Ballons wird verkleinert */
      var platz = bb - 2 * rand - rohr;
      var s = Math.min(platz / (2 * Math.max(9.7, z.a + z.b)), (bh - 64) / (2 * 6.6));
      var my = by + bh / 2 + 4;
      var ra_ = z.a * s, rb_ = z.b * s;
      var xa = bx + (bb - 2 * ra_ - rohr - 2 * rb_) / 2 + ra_, xb = xa + ra_ + rohr + rb_;
      c.lineWidth = 3; c.strokeStyle = rgba(schwach);
      c.beginPath(); c.moveTo(xa + ra_, my); c.lineTo(xb - rb_, my); c.stroke();
      var vx = (xa + ra_ + xb - rb_) / 2;
      c.lineWidth = 2; c.strokeStyle = rgba(z.offen ? schwach : farbe("hr-titel"));
      c.beginPath();
      if (z.offen) { c.moveTo(vx - 7, my - 7); c.lineTo(vx + 7, my - 7); c.moveTo(vx - 7, my + 7); c.lineTo(vx + 7, my + 7); }
      else { c.moveTo(vx, my - 9); c.lineTo(vx, my + 9); }
      c.stroke();
      c.font = "12px Inter, sans-serif"; c.textAlign = "center";
      c.fillStyle = rgba(schwach);
      c.fillText(z.offen ? "Ventil offen" : "Ventil zu", bx + bb / 2, by + 20);
      ballon(xa, my, ra_, z.a0 * s, blau, "A", z.a);
      ballon(xb, my, rb_, z.b0 * s, rot, "B", z.b);

      function ballon(x, y, r, r0, f, name, l) {
        if (z.offen && Math.abs(r - r0) > 0.5) {
          c.setLineDash([4, 4]); c.lineWidth = 1; c.strokeStyle = rgba(f, 0.55);
          c.beginPath(); c.arc(x, y, r0, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]);
        }
        c.fillStyle = rgba(f, 0.22); c.strokeStyle = rgba(f); c.lineWidth = 2;
        c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill(); c.stroke();
        c.fillStyle = rgba(f); c.font = "600 13px Inter, sans-serif";
        c.fillText(name, x, y + 5);
        c.fillStyle = rgba(text); c.font = "12px Inter, sans-serif";
        c.fillText(zahl(l, 2) + "-fach", x, by + bh - 24);
        c.fillStyle = rgba(schwach);
        c.fillText(zahl(druck(l), 2) + " kPa", x, by + bh - 8);
      }

      /* ---------- Diagramm ---------- */
      var x0 = dx + 44, x1 = dx + db - 16, y0 = dy + dh - 44, y1 = dy + 18;
      var P_MAX = 2.6;
      function X(l) { return x0 + (l - 1) / (6.6 - 1) * (x1 - x0); }
      function Y(p) { return y0 - p / P_MAX * (y0 - y1); }
      var i, l;
      c.lineWidth = 1; c.strokeStyle = rgba(linie); c.fillStyle = rgba(schwach);
      c.font = "11px Inter, sans-serif";
      for (i = 1; i <= 2; i++) {
        c.beginPath(); c.moveTo(x0, Y(i)); c.lineTo(x1, Y(i)); c.stroke();
      }
      c.textAlign = "right";
      for (i = 0; i <= 2; i++) c.fillText(String(i), x0 - 6, Y(i) + 4);
      c.textAlign = "center";
      for (i = 1; i <= 6; i++) {
        c.beginPath(); c.moveTo(X(i), y0); c.lineTo(X(i), y0 + 4); c.stroke();
        c.fillText(String(i), X(i), y0 + 16);
      }
      c.strokeStyle = rgba(schwach);
      c.beginPath(); c.moveTo(x0, y1 - 6); c.lineTo(x0, y0); c.lineTo(x1, y0); c.stroke();
      c.fillText(schmal ? "Radius (schlaffer Ballon = 1)" : "Radius als Vielfaches des schlaffen Ballons", (x0 + x1) / 2, y0 + 34);
      c.textAlign = "left";
      c.fillText("Überdruck in kPa", x0 + 8, y1 + 2);
      /* Kurve */
      c.strokeStyle = rgba(text); c.lineWidth = 2;
      c.beginPath();
      for (l = 1; l <= 6.6001; l += 0.02) {
        if (l === 1) c.moveTo(X(l), Y(druck(l))); else c.lineTo(X(l), Y(druck(l)));
      }
      c.stroke();
      /* Gipfel markieren */
      c.setLineDash([3, 4]); c.lineWidth = 1; c.strokeStyle = rgba(schwach);
      c.beginPath(); c.moveTo(X(L_GIPFEL), Y(druck(L_GIPFEL))); c.lineTo(X(L_GIPFEL), y0); c.stroke();
      c.setLineDash([]);
      c.textAlign = "left"; c.fillStyle = rgba(schwach);
      c.fillText("Gipfel", X(L_GIPFEL) + 5, y0 - 6);
      /* Punkte der beiden Ballons, nach dem Öffnen auch die Startpunkte */
      punkt(z.a, z.a0, blau, "A", -1);
      punkt(z.b, z.b0, rot, "B", 1);

      function punkt(l, l0, f, name, seite) {
        if (z.offen && Math.abs(l - l0) > 0.01) {
          c.strokeStyle = rgba(f, 0.7); c.lineWidth = 1.5;
          c.beginPath(); c.arc(X(l0), Y(druck(l0)), 5, 0, 2 * Math.PI); c.stroke();
        }
        c.fillStyle = rgba(f);
        c.beginPath(); c.arc(X(l), Y(druck(l)), 6, 0, 2 * Math.PI); c.fill();
        c.font = "600 12px Inter, sans-serif"; c.textAlign = "center";
        if (l < 1.42) { c.textAlign = "left"; c.fillText(name, X(l) + 10, Y(druck(l)) + (seite > 0 ? 16 : 4)); }
        else c.fillText(name, X(l), Y(druck(l)) - 11 - (seite > 0 && Math.abs(z.a - z.b) < 0.25 ? 13 : 0));
        c.font = "11px Inter, sans-serif";
      }
    }

    markiere(wahl, 0);
    anzeigen(); malen();
  }

  I.modell("ballonpaar", ballonpaar);
})(window.Interaktiv);
