/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/lineare-algebra/algebraische-strukturen.html
   =========================================================================
   Modelle: symmetrien.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/algebraische-strukturen.js"></script>
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, txt = I.txt, h = I.h,
      zeichenflaeche = I.zeichenflaeche, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest;

  /* =======================================================================
     MODELL: SYMMETRIEN  (lineare-algebra/algebraische-strukturen)
     Die sechs Symmetrien eines gleichseitigen Dreiecks (Ammoniak von oben,
     Gruppe C3v ≅ D3 ≅ S3). Drei feste Plätze im Raum: Platz 1 oben,
     Platz 2 links unten, Platz 3 rechts unten. Die Spiegelachse s_k geht
     durch Platz k und den Mittelpunkt.
     Eine Symmetrie ist eine Permutation p der Plätze: Das Atom auf Platz i
     wandert auf Platz p[i] (Plätze 0, 1, 2 im Code).
       d  = Drehung um 120° gegen den Uhrzeigersinn: 1 → 2 → 3 → 1
       s_k = Spiegelung an der Achse durch Platz k
     Verkettung a ∘ b = erst b, dann a; (a ∘ b)[i] = a[b[i]].
     Die Gesamtwirkung jeder Folge ist wieder eines der sechs Elemente
     (Abgeschlossenheit), angezeigt als Formel „d ∘ s₁ = s₃“.
     ======================================================================= */
  var ELEMENTE = [
    { p: [0, 1, 2], name: "e", lang: "nichts tun (e)" },
    { p: [1, 2, 0], name: "d", lang: "Drehung um 120° (d)" },
    { p: [2, 0, 1], name: "d²", lang: "Drehung um 240° (d²)" },
    { p: [0, 2, 1], name: "s₁", lang: "Spiegelung an Achse 1 (s₁)" },
    { p: [2, 1, 0], name: "s₂", lang: "Spiegelung an Achse 2 (s₂)" },
    { p: [1, 0, 2], name: "s₃", lang: "Spiegelung an Achse 3 (s₃)" }
  ];
  var WINKEL = [90, 210, 330];            // Plätze 1, 2, 3 in Grad

  function verkette(a, b) { return [a[b[0]], a[b[1]], a[b[2]]]; }
  function finde(p) {
    for (var i = 0; i < ELEMENTE.length; i++) {
      var q = ELEMENTE[i].p;
      if (q[0] === p[0] && q[1] === p[1] && q[2] === p[2]) return ELEMENTE[i];
    }
    return null;
  }

  function symmetrien(fig) {
    var z = {
      atom: [1, 2, 3],        // welches Atom (1, 2, 3) steht auf Platz 0, 1, 2
      gesamt: [0, 1, 2],
      folge: [],              // Namen der gedrückten Operationen
      winkel: null,           // Atom-Winkel während der Bewegung
      laeuft: false
    };
    var teil = geruest(fig);
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Gleichseitiges Dreieck mit drei nummerierten Atomen an den Ecken, drei gestrichelten Spiegelachsen durch die Ecken und einem Drehpfeil; die Knöpfe drehen oder spiegeln das Dreieck",
      function (b) { return Math.min(b * 0.56, 280); }, zeichnen);

    var reihe = h("div", "ia-knoepfe");
    teil.bedienung.insertBefore(reihe, teil.knoepfe);
    var ops = [1, 3, 4, 5].map(function (i) {
      var el = ELEMENTE[i];
      var k = knopf(reihe, el.name === "d" ? "d: drehen 120°" : el.name + ": spiegeln", null, function () {
        anwenden(el);
      });
      k.setAttribute("aria-label", el.lang);
      return k;
    });
    knopf(teil.knoepfe, "Zurück auf Anfang", null, function () {
      if (z.laeuft) return;
      z.atom = [1, 2, 3]; z.gesamt = [0, 1, 2]; z.folge = []; z.winkel = null;
      zeichnen(); anzeigen();
    });
    var werte = werteLeiste(teil.bedienung, [["folge", "Gedrückt (der Reihe nach)"],
      ["formel", "Verkettung"], ["wirkt", "wirkt wie"]]);

    /* Winkel (Grad) eines Platzes; Spiegelachse s_k liegt bei WINKEL[k] */
    function anwenden(el) {
      if (z.laeuft) return;
      var start = [], ende = [];
      var neu = [0, 0, 0];
      for (var i = 0; i < 3; i++) {
        neu[el.p[i]] = z.atom[i];
        start[i] = WINKEL[i];
        ende[i] = WINKEL[el.p[i]];
      }
      var istDrehung = el.name === "d";
      if (istDrehung) ende = start.map(function (w) { return w + 120; });
      z.folge.push(el.name);
      z.gesamt = verkette(el.p, z.gesamt);
      var fertig = function () {
        z.atom = neu; z.winkel = null; z.laeuft = false; zeichnen(); anzeigen();
      };
      if (I.wenigBewegung) { fertig(); return; }
      z.laeuft = true;
      var t0 = null, dauer = 550;
      function schritt(jetzt) {
        if (t0 === null) t0 = jetzt;
        var u = Math.min(1, (jetzt - t0) / dauer);
        u = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
        z.winkel = [];
        for (var i = 0; i < 3; i++) {
          if (istDrehung) {
            z.winkel[i] = { w: start[i] + 120 * u };
          } else {
            /* Spiegeln: geradlinig quer über die Achse */
            var a = punkt(start[i]), b = punkt(ende[i]);
            z.winkel[i] = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
          }
        }
        zeichnen();
        if (u < 1) requestAnimationFrame(schritt); else fertig();
      }
      requestAnimationFrame(schritt);
    }

    /* Einheitskreis-Punkt (y nach oben) */
    function punkt(w) {
      var r = w * Math.PI / 180;
      return { x: Math.cos(r), y: Math.sin(r) };
    }

    function anzeigen() {
      var f = z.folge;
      werte.folge.textContent = f.length ? (f.length > 6 ? "… " : "") + f.slice(-6).join(", dann ") : "noch nichts";
      var ges = finde(z.gesamt);
      if (!f.length) {
        werte.formel.textContent = "–";
        werte.wirkt.textContent = "nichts tun (e)";
        teil.status.textContent = "Drücke Knöpfe in beliebiger Reihenfolge. Wie lang die Folge auch wird: Das Dreieck landet immer in einer von sechs Stellungen.";
        return;
      }
      var umgekehrt = f.slice().reverse();
      werte.formel.textContent = f.length > 4 ? "… = " + ges.name : umgekehrt.join(" ∘ ") + " = " + ges.name;
      werte.wirkt.textContent = ges.lang;
      if (f.length === 1) {
        teil.status.textContent = "Atom 1 (rot) steht jetzt auf Platz " + (z.atom.indexOf(1) + 1) + ". Drück einen zweiten Knopf und sieh nach, welche einzelne Symmetrie die beiden zusammen ersetzt.";
      } else if (ges.name === "e") {
        teil.status.textContent = "Alles wieder wie am Anfang: Die Folge war insgesamt das neutrale Element e. Jede Operation hat so ein Gegenstück, das sie rückgängig macht.";
      } else {
        teil.status.textContent = f.length + " Schritte wirken zusammen wie eine einzige Symmetrie: " + ges.lang + ". Probier dieselben Knöpfe in umgekehrter Reihenfolge.";
      }
    }

    function zeichnen() {
      var Fl = flaeche, B = Fl.b, H = Fl.h;
      Fl.leeren();
      var g = s("g", null, Fl.svg);
      var R = Math.min(H * 0.34, B * 0.3);
      var cx = B / 2, cy = H / 2 + R * 0.36;
      function X(p) { return Math.round((cx + p.x * R) * 10) / 10; }
      function Y(p) { return Math.round((cy - p.y * R) * 10) / 10; }

      /* Spiegelachsen (fest im Raum) */
      for (var k = 0; k < 3; k++) {
        var a = punkt(WINKEL[k]), lang = 1.38, kurz = 0.72;
        s("line", { "class": "hilfslinie", x1: X({ x: a.x * lang, y: a.y * lang }), y1: Y({ x: a.x * lang, y: a.y * lang }),
          x2: X({ x: -a.x * kurz, y: -a.y * kurz }), y2: Y({ x: -a.x * kurz, y: -a.y * kurz }) }, g);
        var tp = { x: a.x * 1.45, y: a.y * 1.45 };
        txt(g, X(tp) + (k === 0 ? 14 : 0), Y(tp) + 4, "s" + ["₁", "₂", "₃"][k], "klein halo", "middle");
      }
      /* Platz-Markierungen (fest) */
      for (k = 0; k < 3; k++) {
        var q = punkt(WINKEL[k]);
        s("circle", { "class": "hilfslinie", fill: "none", cx: X(q), cy: Y(q), r: 15 }, g);
      }
      /* Drehpfeil um die Mitte */
      var rp = R * 0.3;
      var bogen = [];
      for (var j = 0; j <= 24; j++) {
        var w = (-30 + 120 * j / 24) * Math.PI / 180;
        bogen.push([cx + rp * Math.cos(w), cy - rp * Math.sin(w)]);
      }
      s("polyline", { "class": "kurve duenn", fill: "none", points: I.linienzug(bogen.slice(0, 22)) }, g);
      I.pfeil(g, bogen[20][0], bogen[20][1], bogen[24][0], bogen[24][1], "duenn");
      txt(g, cx + rp * 0.75, cy - rp * 1.2, "d", "klein halo", "middle");

      /* Atome und Dreieck */
      var pos = [];
      for (k = 0; k < 3; k++) {
        if (z.winkel) {
          pos[k] = z.winkel[k].w !== undefined ? punkt(z.winkel[k].w) : z.winkel[k];
        } else {
          pos[k] = punkt(WINKEL[k]);
        }
      }
      s("polygon", { "class": "flaeche", points: pos.map(function (p) { return X(p) + "," + Y(p); }).join(" ") }, g);
      s("polygon", { "class": "kurve blau", fill: "none", points: pos.map(function (p) { return X(p) + "," + Y(p); }).join(" ") }, g);
      s("circle", { "class": "punkt", cx: cx, cy: cy, r: 3 }, g);
      for (k = 0; k < 3; k++) {
        var nr = z.atom[k];
        s("circle", { "class": "punkt" + (nr === 1 ? " kupfer" : " blau"), cx: X(pos[k]), cy: Y(pos[k]), r: 10 }, g);
        txt(g, X(pos[k]), Y(pos[k]) + 4, String(nr), "auf-ball", "middle");
      }
      txt(g, 8, 16, "Plätze fest, Atome wandern", "klein");
    }

    zeichnen();
    anzeigen();
  }

  I.modell("symmetrien", symmetrien);
})(window.Interaktiv);
