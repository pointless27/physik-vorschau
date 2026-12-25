/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/kernphysik/spaltung-fusion.html
   =========================================================================
   Modelle: kettenreaktion.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/spaltung-fusion.js"></script>
   Bausteine kommen aus js/interaktiv.js über das Objekt Interaktiv (hier I).
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, txt = I.txt, tausender = I.tausender, zeichenflaeche = I.zeichenflaeche,
      geruest = I.geruest, regler = I.regler, knopf = I.knopf, auswahl = I.auswahl, markiere = I.markiere,
      werteLeiste = I.werteLeiste, linienzug = I.linienzug;

  /* =======================================================================
     MODELL: KETTENREAKTION  (kernphysik/spaltung-fusion)
     Spielzeugmodell in 2D, Längen in Gitterabständen der Kerne:
       Brennstoff = Kreisscheibe mit Radius R (2,5 / 6 / 10), Kerne auf
       einem Dreiecksgitter (Abstand 1).
       Neutronen fliegen geradlinig, Schrittweite DS = 0,1. Pro Schritt
         Spaltung mit Wahrscheinlichkeit DS/LF (LF = 4,5), wenn ein noch
           ungespaltener Kern näher als 0,8 liegt (sonst fliegt es weiter);
         Einfang im Brennstoff mit DS/LP (LP = 14);
         Einfang in einem Steuerstab mit DS/LA (LA = 0,5).
       Pro Spaltung 2 oder 3 neue Neutronen (Mittel 2,43), Richtung zufällig.
       Neutronen außerhalb der Scheibe sind entkommen.
     Angezeigt wird k für frischen Brennstoff aus KTAB: Neutronen einer
     Generation geteilt durch die der vorigen, nach vielen Generationen
     (dann sitzen die Spaltungen vor allem dort, wo keine Stäbe sind).
       k ≈ 0,8 (klein), 1,3 (mittel), 1,5 (groß) ohne Stäbe;
       groß mit Stäben halb drin ≈ 1,4, ganz drin ≈ 1,0.
     Das Modell verbraucht seine Kerne, deshalb sinkt das wirkliche k im
     Lauf einer Kette. Die Status-Texte sagen das dazu.
     Bewegung nur auf Knopfdruck; bei prefers-reduced-motion wird der ganze
     Ablauf ohne Zwischenbilder gerechnet und nur das Ende gezeigt.
     ======================================================================= */
  function kettenreaktion(fig) {
    var GROESSE = [2.5, 6, 10], NAMEN = ["klein", "mittel", "groß"];
    var RMAX = 10, DS = 0.1, SCHRITTE = 2, LF = 4.5, LP = 14, LA = 0.5, NU3 = 0.43, MAXN = 600;
    var STAB_B = 1.3;
    /* Aufgabe: die Zahl der Neutronen ZIEL_DAUER Zeitschritte am Stück zwischen ZIEL_MIN und ZIEL_MAX halten
       (bei 60 Bildern je Sekunde sind 150 Schritte 2,5 s, etwa sieben Generationen von Neutronen) */
    var ZIEL_MIN = 4, ZIEL_MAX = 60, ZIEL_DAUER = 150;
    /* k aus Monte-Carlo ohne Verbrauch der Kerne: 40 Generationen zu je 40 000 Neutronen, Mittel über die
       letzten 20; Stäbe 0 … 100 % in Zehnerschritten */
    var KTAB = [[0.81, 0.80, 0.77, 0.74, 0.68, 0.63, 0.56, 0.44, 0.37, 0.25, 0.25],
                [1.30, 1.29, 1.26, 1.22, 1.17, 1.10, 1.02, 0.91, 0.76, 0.67, 0.67],
                [1.53, 1.53, 1.51, 1.48, 1.44, 1.39, 1.31, 1.21, 1.08, 1.00, 1.00]];
    var z = { k: 1, tiefe: 0, kerne: [], neutronen: [], t: 0, laeuft: false,
      spalt: 0, erzeugt: 0, ende: 0, raus: 0, stab: 0, verlauf: [], gestartet: false, gekappt: false };
    var teil = geruest(fig);
    var aufgabe = I.ziel(fig, "Halte die Kettenreaktion in Gang, ohne dass sie durchgeht: Die Kurve soll im markierten Bereich bleiben, bis der Zähler 100 % zeigt. Die Steuerstäbe darfst du dabei verschieben.");
    var zielText = null;
    var L = null, kreise = [], nKreise = [], stabRects = [], kurve = null, gNeu = null, rahmen = null;

    var DIAGRAMM_H = 96;                                /* Höhe des Diagramms am Handy in Pixeln */
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Kreisscheibe aus spaltbaren Kernen, in der Neutronen Spaltungen auslösen, daneben ein Diagramm der Zahl der Neutronen über der Zeit",
      hoehe, function () { aufbau(); zeichne(); });

    /* Höhe der Zeichenfläche. Breit: Scheibe links, Diagramm rechts.
       Schmal (Handy): Scheibe oben, Diagramm darunter. Dort richtet sich die
       Höhe nach der gewählten Brennstoffgröße, sonst stünde über und unter
       einer kleinen Scheibe viel leerer Platz (Testbericht 2026-12-24). */
    function schmal(b) {
      var g = Math.min(b - 16, 380), sk = g / (2 * RMAX + 1.6);
      var hScheibe = Math.round((2 * GROESSE[z.k] + 1.6) * sk);
      return { g: g, sk: sk, hScheibe: hScheibe, hoehe: 8 + hScheibe + 30 + DIAGRAMM_H + 34 };
    }
    function hoehe(b) { return b >= 560 ? Math.round(b * 0.5) : schmal(b).hoehe; }

    var knG = auswahl(teil.bedienung, "Brennstoff", "Größe des Brennstoffs",
      NAMEN.map(function (n) { return n; }), function (i) { z.k = i; neu(); });
    var rS = regler(teil.regler, {
      name: "Steuerstäbe", min: 0, max: 100, schritt: 10, wert: 0,
      anzeige: function (w) { return w === 0 ? "gezogen" : (w === 100 ? "ganz drin" : zahl(w, 0) + " % drin"); }
    }, function (w) { z.tiefe = w / 100; zeichneStaebe(); zeichne(); });
    var kStart = knopf(teil.knoepfe, "Neutron einschießen", "haupt", function () { einschiessen(); });
    knopf(teil.knoepfe, "Neuer Brennstoff", null, function () { neu(); });
    var werte = werteLeiste(teil.bedienung, [["spalt", "Spaltungen"], ["unterwegs", "Neutronen unterwegs"],
      ["verlust", "entkommen / in Stäben"], ["kwert", "k (frischer Brennstoff)"]]);

    function R() { return GROESSE[z.k]; }
    function kWert() { return KTAB[z.k][Math.round(z.tiefe * 10)]; }
    function inStab(x, y) {
      if (z.tiefe <= 0) return false;
      var r = R(), grenze = -r + 2 * r * z.tiefe;
      if (y > grenze) return false;
      return Math.abs(x + r / 2) < STAB_B / 2 || Math.abs(x) < STAB_B / 2 || Math.abs(x - r / 2) < STAB_B / 2;
    }

    function neu() {
      z.laeuft = false;
      var r = R(); z.kerne = [];
      var dy = Math.sqrt(3) / 2;
      for (var j = -Math.ceil(r / dy); j <= Math.ceil(r / dy); j++) {
        for (var i = -Math.ceil(r) - 1; i <= Math.ceil(r) + 1; i++) {
          var x = i + (j % 2 ? 0.5 : 0), y = j * dy;
          if (x * x + y * y <= (r - 0.35) * (r - 0.35)) z.kerne.push({ x: x, y: y, zu: 0, blitz: 0 });
        }
      }
      z.neutronen = []; z.t = 0; z.spalt = 0; z.erzeugt = 0; z.ende = 0; z.raus = 0; z.stab = 0;
      z.verlauf = []; z.gestartet = false; z.gekappt = false; z.maxN = 0; z.imBand = 0; z.bestBand = 0;
      kStart.textContent = "Neutron einschießen";
      aufbau(); zeichne();
    }

    function einschiessen() {
      var r = R();
      /* von links außen, leicht schräg auf die Mitte */
      var y = (Math.random() - 0.5) * r * 0.6;
      z.neutronen.push({ x: -RMAX - 0.4, y: y, vx: 1, vy: -y / (RMAX + 0.4) * 0.6, erst: true, start: true });
      z.gestartet = true;
      if (!z.laeuft) {
        z.laeuft = true;
        if (I.wenigBewegung) { while (schritt()) {} z.laeuft = false; zeichne(); }
        else requestAnimationFrame(rahmenLauf);
      }
    }

    function naechsterKern(x, y) {
      var best = null, bd = 0.64;
      for (var i = 0; i < z.kerne.length; i++) {
        var k = z.kerne[i];
        if (k.zu) continue;
        var dx = k.x - x, dy = k.y - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = k; }
      }
      return best;
    }

    /* ein Zeitschritt (SCHRITTE Teilschritte); false, wenn nichts mehr läuft */
    function schritt() {
      var r = R(), r2 = r * r;
      for (var m = 0; m < SCHRITTE; m++) {
        var neue = [];
        for (var i = 0; i < z.neutronen.length; i++) {
          var n = z.neutronen[i];
          n.x += n.vx * DS; n.y += n.vy * DS;
          var d2 = n.x * n.x + n.y * n.y;
          if (n.erst) {                         /* das eingeschossene Neutron fliegt erst bis zur Scheibe */
            if (d2 < r2) n.erst = false;
            else if (n.x > RMAX + 1) { n.tot = true; }
            if (!n.tot) neue.push(n);
            continue;
          }
          if (d2 > r2) { n.tot = true; z.raus++; z.ende++; continue; }
          if (inStab(n.x, n.y) && Math.random() < DS / LA) { n.tot = true; z.stab++; z.ende++; continue; }
          if (!n.start && Math.random() < DS / LP) { n.tot = true; z.ende++; continue; }
          if (Math.random() < DS / LF) {
            var kern = naechsterKern(n.x, n.y);
            if (kern) {
              kern.zu = 1; kern.blitz = 14; z.spalt++; z.ende++; n.tot = true;
              var zahlN = Math.random() < NU3 ? 3 : 2;
              for (var q = 0; q < zahlN; q++) {
                if (z.neutronen.length + neue.length >= MAXN) { z.gekappt = true; break; }
                var a = Math.random() * 2 * Math.PI;
                neue.push({ x: kern.x, y: kern.y, vx: Math.cos(a), vy: Math.sin(a) });
                z.erzeugt++;
              }
              continue;
            }
          }
          neue.push(n);
        }
        z.neutronen = neue;
      }
      z.kerne.forEach(function (k) { if (k.blitz > 0) k.blitz--; });
      z.t++; z.kLauf = kWert();
      z.verlauf.push(z.neutronen.length);
      if (z.neutronen.length > z.maxN) z.maxN = z.neutronen.length;
      if (z.neutronen.length >= ZIEL_MIN && z.neutronen.length <= ZIEL_MAX) {
        z.imBand++;
        if (z.imBand > z.bestBand) z.bestBand = z.imBand;
        if (z.imBand === ZIEL_DAUER) {
          aufgabe.geschafft("Die Kette hat sich gehalten, ohne durchzugehen. Der Bereich zwischen Erlöschen und Lawine ist schmal. Ein Reaktor muss genau dort bleiben, deshalb regeln seine Stäbe ununterbrochen nach.");
        }
      } else z.imBand = 0;
      return z.neutronen.length > 0 && z.t < 3000;
    }

    function rahmenLauf() {
      if (!z.laeuft) return;
      var weiter = schritt();
      zeichne();
      if (weiter) requestAnimationFrame(rahmenLauf);
      else {
        z.laeuft = false; zeichne();
        if (z.maxN > ZIEL_MAX) aufgabe.hinweis("Durchgegangen: Es waren bis zu " + tausender(z.maxN) + " Neutronen gleichzeitig unterwegs. Schieb die Stäbe früher hinein. Bester Versuch: " + zahl(z.bestBand / ZIEL_DAUER * 100, 0) + " %.");
        else aufgabe.hinweis("Erloschen. Zieh die Stäbe etwas weiter heraus oder nimm mehr Brennstoff. Bester Versuch: " + zahl(z.bestBand / ZIEL_DAUER * 100, 0) + " %.");
      }
    }

    function aufbau() {
      var f = flaeche, B = f.b, H = f.h;
      if (!B) return;
      markiere(knG, z.k);
      f.leeren();
      var breit = B >= 560, g, gx, gy, px0, px1, py0, py1, sk, cx, cy;
      if (breit) {
        g = H - 16; gx = 8; gy = 8; px0 = g + 64; px1 = B - 14; py0 = 18; py1 = H - 40;
        sk = g / (2 * RMAX + 1.6); cx = gx + g / 2; cy = gy + g / 2;
      } else {
        /* Die Größe hat sich vielleicht geändert: Höhe neu setzen. Der Maßstab
           sk bleibt für alle drei Größen gleich, nur der Ausschnitt wird enger. */
        var m = schmal(B);
        H = f.h = m.hoehe;
        f.svg.setAttribute("viewBox", "0 0 " + B + " " + H);
        g = m.g; sk = m.sk; gy = 8; cx = B / 2; cy = gy + m.hScheibe / 2;
        px0 = 52; px1 = B - 14; py0 = gy + m.hScheibe + 30; py1 = py0 + DIAGRAMM_H;
      }
      function PX(x) { return cx + x * sk; }
      function PY(y) { return cy + y * sk; }
      var r = R();
      rahmen = s("circle", { "class": "flaeche", cx: PX(0), cy: PY(0), r: r * sk }, f.svg);
      s("circle", { "class": "hilfslinie", cx: PX(0), cy: PY(0), r: r * sk }, f.svg);
      var gStab = s("g", null, f.svg);
      stabRects = [-r / 2, 0, r / 2].map(function (xs) {
        return s("rect", { "class": "balken grau", x: PX(xs - STAB_B / 2), y: PY(-r), width: STAB_B * sk, height: 0 }, gStab);
      });
      var gK = s("g", null, f.svg);
      kreise = z.kerne.map(function (k) {
        return s("circle", { "class": "punkt blau", cx: PX(k.x).toFixed(1), cy: PY(k.y).toFixed(1), r: Math.max(1.6, sk * 0.27) }, gK);
      });
      gNeu = s("g", null, f.svg);
      nKreise = [];
      /* Diagramm: Neutronen über der Zeit, logarithmisch 1 … 1000 */
      var gd = s("g", null, f.svg);
      function YN(n) { return py1 - Math.log(Math.max(n, 1)) / Math.log(1000) * (py1 - py0); }
      s("line", { "class": "achse", x1: px0, y1: py1, x2: px1, y2: py1 }, gd);
      s("line", { "class": "achse", x1: px0, y1: py1, x2: px0, y2: py0 - 4 }, gd);
      [1, 10, 100, 1000].forEach(function (n) {
        s("line", { "class": "gitter", x1: px0, y1: YN(n), x2: px1, y2: YN(n) }, gd);
        txt(gd, px0 - 6, YN(n) + 4, tausender(n), "klein", "end");
      });
      txt(gd, (px0 + px1) / 2, py1 + 18, "Zeit", "klein", "middle");
      txt(gd, px0 + 6, py0 - 6, "Neutronen unterwegs", "klein", "start");
      /* Zielbereich der Aufgabe und Zähler */
      [ZIEL_MIN, ZIEL_MAX].forEach(function (n) {
        s("line", { "class": "hilfslinie", x1: px0, y1: YN(n), x2: px1, y2: YN(n) }, gd);
      });
      zielText = txt(gd, px1, (YN(ZIEL_MIN) + YN(ZIEL_MAX)) / 2 + 4, "", "klein", "end");
      kurve = s("polyline", { "class": "kurve blau", points: "", fill: "none" }, gd);
      L = { PX: PX, PY: PY, sk: sk, YN: YN, px0: px0, px1: px1 };
      zeichneStaebe();
    }

    function zeichneStaebe() {
      if (!L) return;
      var r = R(), hoehe = 2 * r * z.tiefe * L.sk;
      stabRects.forEach(function (st) { st.setAttribute("height", hoehe.toFixed(1)); });
      if (!z.laeuft) status();
    }

    function zeichne() {
      if (!L) return;
      for (var i = 0; i < z.kerne.length; i++) {
        var k = z.kerne[i], kl = !k.zu ? "punkt blau" : (k.blitz > 0 ? "punkt kupfer" : "punkt weg");
        if (kreise[i] && kreise[i].getAttribute("class") !== kl) kreise[i].setAttribute("class", kl);
      }
      var n = z.neutronen.length;
      while (nKreise.length < n) nKreise.push(s("circle", { "class": "punkt", r: 2.2 }, gNeu));
      for (var j = 0; j < nKreise.length; j++) {
        if (j < n) {
          nKreise[j].setAttribute("cx", L.PX(z.neutronen[j].x).toFixed(1));
          nKreise[j].setAttribute("cy", L.PY(z.neutronen[j].y).toFixed(1));
          nKreise[j].removeAttribute("display");
        } else nKreise[j].setAttribute("display", "none");
      }
      var tmax = Math.max(300, z.verlauf.length), pts = [];
      var stufe = Math.max(1, Math.floor(z.verlauf.length / 400));
      for (var m = 0; m < z.verlauf.length; m += stufe) {
        pts.push([L.px0 + m / tmax * (L.px1 - L.px0), L.YN(z.verlauf[m])]);
      }
      kurve.setAttribute("points", pts.length ? linienzug(pts) : "");
      if (zielText) zielText.textContent = "Ziel: " + zahl(Math.min(1, (aufgabe.fertig ? ZIEL_DAUER : z.imBand) / ZIEL_DAUER) * 100, 0) + " %";
      werte.spalt.textContent = tausender(z.spalt) + " von " + tausender(z.kerne.length);
      werte.unterwegs.textContent = tausender(n);
      werte.verlust.textContent = tausender(z.raus) + " / " + tausender(z.stab);
      werte.kwert.textContent = zahl(kWert(), 2);
      status();
    }

    function status() {
      var satz, kg = z.gestartet && !z.laeuft ? z.kLauf : kWert();   /* nach dem Ende gilt das k, mit dem die Kette lief */
      var art = kg < 0.95 ? "unterkritisch" : (kg <= 1.05 ? "fast genau kritisch" : "überkritisch");
      if (!z.gestartet) {
        satz = "Diese Anordnung ist " + art + ": Auf jedes Neutron folgen in der nächsten Generation im Mittel " + zahl(kg, 2) + " neue. Schieße ein Neutron hinein.";
        if (z.k === 0) satz += " Bei dem kleinen Brocken entkommen die meisten Neutronen durch den Rand.";
      } else if (z.laeuft) {
        satz = z.gekappt ? "Die Kette ist außer Kontrolle: mehr Neutronen, als das Modell zeichnet (" + MAXN + ")."
          : "Die Kette läuft: " + tausender(z.neutronen.length) + (z.neutronen.length === 1 ? " Neutron" : " Neutronen") + " unterwegs, " +
            tausender(z.spalt) + (z.spalt === 1 ? " Spaltung" : " Spaltungen") + " bisher.";
      } else {
        var anteil = z.spalt / z.kerne.length;
        if (z.spalt === 0) satz = "Das Neutron ist im Steuerstab gelandet oder durchgeflogen, ohne einen Kern zu spalten. Versuch es noch einmal.";
        else if (z.gekappt || (z.maxN >= 40 && anteil > 0.3)) satz = "Die Kette ist lawinenartig angewachsen und hat " + zahl(anteil * 100, 0) +
          " % der Kerne gespalten, bis die Neutronen keine Kerne mehr fanden. So läuft eine Kettenreaktion ohne Steuerung ab.";
        else if (kg < 0.95) satz = "Unterkritisch: Die Kette ist nach " + tausender(z.spalt) + " Spaltung" + (z.spalt > 1 ? "en" : "") +
          " erloschen. Größerer Brennstoff oder gezogene Stäbe helfen.";
        else if (kg <= 1.05) satz = "Die Kette ist nach " + tausender(z.spalt) + " Spaltung" + (z.spalt > 1 ? "en" : "") +
          " erloschen. Bei k nahe eins wächst sie im Mittel nicht und schrumpft nicht; ob eine kleine Kette überlebt, entscheidet der Zufall. Ein Reaktor hält k mit den Stäben genau bei eins, mit sehr vielen Neutronen.";
        else if (z.maxN >= 10) satz = "Die Kette ist erst gewachsen und dann nach " + tausender(z.spalt) + " Spaltungen erloschen. " +
          "Der Wert k = " + zahl(kg, 2) + " gilt für frischen Brennstoff: Wo schon viele Kerne gespalten sind, finden die Neutronen zu wenige neue, und k sinkt unter eins.";
        else satz = "Die Kette ist nach " + tausender(z.spalt) + " Spaltung" + (z.spalt > 1 ? "en" : "") +
          " erloschen, obwohl k über eins lag. Solange erst wenige Neutronen unterwegs sind, kann der Zufall die Kette noch abwürgen. Versuch es noch einmal.";
      }
      teil.status.textContent = satz;
    }

    neu();
  }

  I.modell("kettenreaktion", kettenreaktion);
})(window.Interaktiv);
