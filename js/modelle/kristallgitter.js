/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/festkoerper/kristallgitter.html
   =========================================================================
   Modelle: kristallzelle.
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/kristallgitter.js"></script>
   Bausteine (zeichenflaeche, knopf, auswahl …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, knopf = I.knopf,
      werteLeiste = I.werteLeiste, geruest = I.geruest, auswahl = I.auswahl,
      markiere = I.markiere;

  /* =======================================================================
     MODELL: KRISTALLZELLE  (festkoerper/kristallgitter)
     Konventionelle Zelle von sc, bcc, fcc, hcp, NaCl, CsCl, Diamant,
     orthographisch projiziert und mit Maus/Finger/Pfeiltasten drehbar.
     Ansicht „Nachbarn“: ein Atom (rot umrandet hervorgehoben) mit seinen
     nächsten Nachbarn aus dem unendlichen Kristall, Bindungsstriche.
     Längen in Einheiten der Gitterkonstanten a; hcp ideal (c/a = √(8/3)).
     ======================================================================= */
  var R3 = Math.sqrt(3), C_HCP = Math.sqrt(8 / 3);

  /* Atome aus Gitter + Basis, die in der kubischen Zelle [0,1]³ liegen */
  function kubisch(gitter, basis) {
    var liste = [], n1, n2, n3;
    for (n1 = -1; n1 <= 1; n1++) for (n2 = -1; n2 <= 1; n2++) for (n3 = -1; n3 <= 1; n3++) {
      gitter.forEach(function (g) {
        basis.forEach(function (b) {
          var p = [g[0] + b[0] + n1, g[1] + b[1] + n2, g[2] + b[2] + n3];
          if (p.every(function (q) { return q > -1e-6 && q < 1 + 1e-6; })) liste.push({ p: p, sorte: b[3] });
        });
      });
    }
    return liste;
  }
  /* Alle Atome des unendlichen Kristalls in einem Würfel um den Ursprung (für die Nachbarsuche) */
  function umgebung(gitter, basis, weite) {
    var liste = [], n1, n2, n3;
    for (n1 = -weite; n1 <= weite; n1++) for (n2 = -weite; n2 <= weite; n2++) for (n3 = -weite; n3 <= weite; n3++) {
      gitter.forEach(function (g) {
        basis.forEach(function (b) {
          liste.push({ p: [g[0] + b[0] + n1, g[1] + b[1] + n2, g[2] + b[2] + n3], sorte: b[3] });
        });
      });
    }
    return liste;
  }
  var WUERFELKANTEN = (function () {
    var k = [], ecken = [[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
    ecken.forEach(function (a) { ecken.forEach(function (b) {
      var d = Math.abs(a[0]-b[0]) + Math.abs(a[1]-b[1]) + Math.abs(a[2]-b[2]);
      if (d === 1 && a < b) k.push([a, b]);
    }); });
    return k;
  })();

  var P = [[0, 0, 0]], BCC = [[0, 0, 0], [0.5, 0.5, 0.5]],
      FCC = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
  var STRUKTUREN = [
    { name: "sc", titel: "kubisch primitiv", gitter: P, basis: [[0, 0, 0, 0]], zentrum: [0, 0, 0],
      proZelle: "1", z: 6, abstand: "a", dichte: "0,52", beispiel: "Polonium",
      sorten: null, radien: [1],
      text: "Atome nur auf den Würfelecken. Jede Ecke gehört zu acht Würfeln, also zählt die Zelle 8 · 1/8 = 1 Atom. " +
        "Die sechs Nachbarn liegen längs der Würfelkanten, drei davon liegen in den Nachbarzellen." },
    { name: "bcc", titel: "kubisch raumzentriert", gitter: BCC, basis: [[0, 0, 0, 0]], zentrum: [0.5, 0.5, 0.5],
      proZelle: "2", z: 8, abstand: "a·√3/2", dichte: "0,68", beispiel: "Eisen, Natrium, Wolfram",
      sorten: null, radien: [1],
      text: "Ecken plus ein Atom in der Würfelmitte: 8 · 1/8 + 1 = 2 Atome. Das Atom in der Mitte berührt die acht Eckatome längs der Raumdiagonalen. " +
        "Die Würfelkanten sind dagegen nicht besetzt, dort klaffen Lücken." },
    { name: "fcc", titel: "kubisch flächenzentriert", gitter: FCC, basis: [[0, 0, 0, 0]], zentrum: [1, 0.5, 0.5],
      proZelle: "4", z: 12, abstand: "a/√2", dichte: "0,74", beispiel: "Kupfer, Gold, Aluminium",
      sorten: null, radien: [1],
      text: "Ecken plus sechs Flächenmitten: 8 · 1/8 + 6 · 1/2 = 4 Atome. Ein Flächenatom hat vier Nachbarn auf den Ecken seiner Fläche, " +
        "vier auf den Nachbarflächen dieser Zelle und vier in der nächsten Zelle. Dreh die Zelle so, dass du längs einer Raumdiagonale schaust: " +
        "Dann siehst du die dicht gepackten Schichten in der Folge ABC." },
    { name: "hcp", titel: "hexagonal dichteste Packung", hcp: true, zentrum: [0, 0, 0],
      proZelle: "6 (Prisma), 2 primitiv", z: 12, abstand: "a", dichte: "0,74", beispiel: "Magnesium, Titan, Kobalt",
      sorten: null, radien: [1],
      text: "Ein sechseckiges Prisma aus drei primitiven Zellen. Unten und oben liegt eine dichte Schicht A, in halber Höhe die Schicht B in den Mulden. " +
        "Das Atom in der Mitte der Grundfläche hat sechs Nachbarn in der eigenen Schicht und je drei darüber und darunter." },
    { name: "NaCl", titel: "Kochsalzstruktur", gitter: FCC, basis: [[0, 0, 0, 0], [0.5, 0.5, 0.5, 1]], zentrum: [0.5, 0.5, 0.5],
      proZelle: "4 Na + 4 Cl", z: 6, abstand: "a/2", dichte: "", beispiel: "NaCl, KCl, MgO",
      sorten: ["Na⁺", "Cl⁻"], radien: [1.02, 1.81],
      text: "Zwei ineinandergestellte kubisch flächenzentrierte Gitter, um eine halbe Würfelkante gegeneinander verschoben. " +
        "Jedes Ion sitzt in einem Oktaeder aus sechs Gegenionen. Mit berührenden Kugeln siehst du, dass sich die großen Chloridionen fast berühren." },
    { name: "CsCl", titel: "Cäsiumchloridstruktur", gitter: P, basis: [[0, 0, 0, 0], [0.5, 0.5, 0.5, 1]], zentrum: [0.5, 0.5, 0.5],
      proZelle: "1 Cs + 1 Cl", z: 8, abstand: "a·√3/2", dichte: "", beispiel: "CsCl, CsBr",
      sorten: ["Cs⁺", "Cl⁻"], radien: [1.74, 1.81],
      text: "Kubisch primitives Gitter mit zwei verschiedenen Ionen als Basis. Es sieht aus wie bcc, ist aber keines, " +
        "denn Ecke und Mitte sind mit verschiedenen Ionen besetzt. Jedes Ion hat acht Gegenionen als Nachbarn." },
    { name: "Diamant", titel: "Diamantstruktur", gitter: FCC, basis: [[0, 0, 0, 0], [0.25, 0.25, 0.25, 1]], zentrum: [0.25, 0.25, 0.25],
      proZelle: "8", z: 4, abstand: "a·√3/4", dichte: "0,34", beispiel: "Diamant, Silizium, Germanium",
      sorten: ["fcc-Platz", "verschobener Platz"], radien: [1, 1],
      text: "Kubisch flächenzentriertes Gitter mit zwei gleichen Atomen als Basis, das zweite um ein Viertel der Raumdiagonale verschoben. " +
        "Jedes Atom sitzt in der Mitte eines Tetraeders aus vier Nachbarn, genau passend zu den vier sp³-Bindungen. Die Zelle wirkt leer: " +
        "Nur 34 % des Raums sind gefüllt." }
  ];

  /* hcp: Prisma mit Kante 1 (= a), Höhe c */
  function hcpZelle() {
    var liste = [], k, w;
    [0, C_HCP].forEach(function (z) {
      liste.push({ p: [0, 0, z], sorte: 0 });
      for (k = 0; k < 6; k++) {
        w = k * Math.PI / 3;
        liste.push({ p: [Math.cos(w), Math.sin(w), z], sorte: 0 });
      }
    });
    for (k = 0; k < 3; k++) {
      w = Math.PI / 6 + k * 2 * Math.PI / 3;
      liste.push({ p: [Math.cos(w) / R3, Math.sin(w) / R3, C_HCP / 2], sorte: 0 });
    }
    return liste;
  }
  function hcpUmgebung() {
    var liste = [], n1, n2, n3, a1 = [1, 0], a2 = [-0.5, R3 / 2];
    for (n1 = -3; n1 <= 3; n1++) for (n2 = -3; n2 <= 3; n2++) for (n3 = -1; n3 <= 1; n3++) {
      var x = n1 * a1[0] + n2 * a2[0], y = n1 * a1[1] + n2 * a2[1], z = n3 * C_HCP;
      liste.push({ p: [x, y, z], sorte: 0 });
      /* B-Platz: 2/3 a1 + 1/3 a2 + c/2 */
      liste.push({ p: [x + 2 / 3 * a1[0] + 1 / 3 * a2[0], y + 2 / 3 * a1[1] + 1 / 3 * a2[1], z + C_HCP / 2], sorte: 0 });
    }
    return liste;
  }
  function hcpKanten() {
    var k = [], i, w1, w2;
    for (i = 0; i < 6; i++) {
      w1 = i * Math.PI / 3; w2 = (i + 1) * Math.PI / 3;
      [0, C_HCP].forEach(function (z) {
        k.push([[Math.cos(w1), Math.sin(w1), z], [Math.cos(w2), Math.sin(w2), z]]);
      });
      k.push([[Math.cos(w1), Math.sin(w1), 0], [Math.cos(w1), Math.sin(w1), C_HCP]]);
    }
    return k;
  }

  function abstand(a, b) {
    var dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  /* Vorberechnung je Struktur: Zellatome, Kanten, Mittelpunkt, Nachbarn des Zentralatoms */
  STRUKTUREN.forEach(function (st) {
    st.atome = st.hcp ? hcpZelle() : kubisch(st.gitter, st.basis);
    st.kanten = st.hcp ? hcpKanten() : WUERFELKANTEN;
    st.mitte = st.hcp ? [0, 0, C_HCP / 2] : [0.5, 0.5, 0.5];
    var alle = st.hcp ? hcpUmgebung() : umgebung(st.gitter, st.basis, 2);
    var dmin = Infinity;
    alle.forEach(function (q) {
      var d = abstand(q.p, st.zentrum);
      if (d > 1e-6 && d < dmin) dmin = d;
    });
    st.dnn = dmin;
    st.nachbarn = alle.filter(function (q) {
      var d = abstand(q.p, st.zentrum);
      return d > 1e-6 && d < dmin * 1.001;
    });
    st.sorteZentrum = (st.atome.filter(function (q) { return abstand(q.p, st.zentrum) < 1e-6; })[0] || { sorte: 0 }).sorte;
  });

  function kristallzelle(fig) {
    var einfach = fig.hasAttribute("data-einfach");   // Fassung für „Verstehen“: Alltagsnamen, weniger Knöpfe
    /* einfache Fassung: vier bekannte Stoffe (Nummern in STRUKTUREN) */
    var STOFFE = [
      { st: 2, name: "Kupfer", text: "Kupfer: Atome auf den Ecken und in der Mitte jeder Fläche. Dichter kann man gleiche Kugeln nicht packen." },
      { st: 1, name: "Eisen", text: "Eisen: Atome auf den Ecken und eines genau in der Mitte des Würfels." },
      { st: 4, name: "Kochsalz", text: "Kochsalz: Natrium und Chlor wechseln sich in jeder Richtung ab. Auch die Salzkörner selbst sind kleine Würfel." },
      { st: 6, name: "Diamant", text: "Diamant: Jedes Kohlenstoffatom hat nur vier Nachbarn, ist mit ihnen aber sehr fest verbunden. Deshalb ist Diamant so hart, obwohl viel Platz leer bleibt." }
    ];
    var START = { phi: -32, theta: 22 };
    var z = { st: 2, nachbarn: false, gross: false, phi: START.phi, theta: START.theta };
    var teil = geruest(fig);
    var w = null, ebene = null;
    var flaeche = zeichenflaeche(teil.buehne, null,
      "Räumliche Ansicht der Elementarzelle einer Kristallstruktur; mit Maus, Finger oder Pfeiltasten drehbar",
      function (b) { return begrenze(b * 0.72, 280, 420); }, aufbau);

    function rad(g) { return g * Math.PI / 180; }

    function aufbau() {
      var f = flaeche;
      f.leeren();
      w = { ox: f.b / 2, oy: f.h / 2 + 4, b: f.b, h: f.h };
      ebene = s("g", null, f.svg);
      zeichne();
    }

    /* Drehen mit Maus, Finger und Pfeiltasten (einmal anhängen, die SVG bleibt bei Größenänderung bestehen) */
    (function () {
      var svg = flaeche.svg, aktiv = false, lx = 0, ly = 0;
      svg.setAttribute("tabindex", "0");
      svg.style.touchAction = "pan-y";      // senkrecht wischen rollt die Seite, waagerecht dreht
      svg.style.cursor = "grab";
      svg.addEventListener("pointerdown", function (e) {
        aktiv = true; lx = e.clientX; ly = e.clientY;
        svg.style.cursor = "grabbing";
        if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      svg.addEventListener("pointermove", function (e) {
        if (!aktiv) return;
        z.phi += (e.clientX - lx) * 0.5;
        z.theta = begrenze(z.theta + (e.clientY - ly) * 0.5, -85, 85);
        lx = e.clientX; ly = e.clientY;
        zeichne();
      });
      function los() { aktiv = false; svg.style.cursor = "grab"; }
      svg.addEventListener("pointerup", los);
      svg.addEventListener("pointercancel", los);
      svg.addEventListener("keydown", function (e) {
        var d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
        if (!d) return;
        e.preventDefault();
        z.phi += d[0];
        z.theta = begrenze(z.theta + d[1], -85, 85);
        zeichne();
      });
    })();

    var wahlStruktur = auswahl(teil.bedienung, einfach ? "Stoff" : "Struktur", "Welche Kristallstruktur soll gezeigt werden?",
      (einfach ? STOFFE : STRUKTUREN).map(function (st) { return st.name; }),
      function (i) { z.st = einfach ? STOFFE[i].st : i; zeichne(); });
    var wahlAnsicht = einfach ? [] : auswahl(teil.bedienung, "Ansicht", "Ganze Zelle oder ein Atom mit seinen nächsten Nachbarn?",
      ["ganze Zelle", "Nachbarn"], function (i) { z.nachbarn = i === 1; zeichne(); });
    var wahlKugeln = auswahl(teil.bedienung, "Kugeln", "Wie groß sollen die Atome gezeichnet werden?",
      ["klein", "berührend"], function (i) { z.gross = i === 1; zeichne(); });
    knopf(teil.knoepfe, "Blickrichtung zurücksetzen", null, function () {
      z.phi = START.phi; z.theta = START.theta; zeichne();
    });
    var werte = einfach ? { zelle: {}, z: {}, d: {}, dichte: {} } : werteLeiste(teil.bedienung, [["zelle", "Atome je Zelle"], ["z", "Koordinationszahl"],
      ["d", "Nachbarabstand"], ["dichte", "Packungsdichte"]]);

    function zeichne() {
      if (!w) return;
      var st = STRUKTUREN[z.st];
      markiere(wahlStruktur, einfach ? STOFFE.map(function (q) { return q.st; }).indexOf(z.st) : z.st);
      markiere(wahlAnsicht, z.nachbarn ? 1 : 0);
      markiere(wahlKugeln, z.gross ? 1 : 0);
      while (ebene.firstChild) ebene.removeChild(ebene.firstChild);

      var cp = Math.cos(rad(z.phi)), sp = Math.sin(rad(z.phi)),
          ct = Math.cos(rad(z.theta)), stt = Math.sin(rad(z.theta));
      var m = st.mitte;
      function proj(p) {
        var x = p[0] - m[0], y = p[1] - m[1], zz = p[2] - m[2];
        var x1 = x * cp - y * sp, y1 = x * sp + y * cp;
        var y2 = y1 * ct - zz * stt, z2 = y1 * stt + zz * ct;
        return { x: x1, y: -z2, t: y2 };
      }

      /* Was wird gezeichnet? */
      var punkte = st.atome.map(function (q) { return { p: q.p, sorte: q.sorte, rolle: "zelle" }; });
      if (z.nachbarn) {
        punkte.forEach(function (q) { q.rolle = abstand(q.p, st.zentrum) < 1e-6 ? "zentrum" : "blass"; });
        st.nachbarn.forEach(function (q) {
          var schon = punkte.filter(function (r) { return abstand(r.p, q.p) < 1e-6; })[0];
          if (schon) schon.rolle = "nachbar";
          else punkte.push({ p: q.p, sorte: q.sorte, rolle: "nachbar" });
        });
      }
      /* Maßstab: alles, was gezeichnet wird, muss bei jeder Drehung passen */
      var rmax = 0;
      punkte.forEach(function (q) { rmax = Math.max(rmax, abstand(q.p, m)); });
      st.kanten.forEach(function (k) { rmax = Math.max(rmax, abstand(k[0], m), abstand(k[1], m)); });
      var kugelMax = z.gross ? st.dnn / 2 * Math.max.apply(null, st.radien) / mittelRadius(st) : 0.09;
      var S = (Math.min(w.b, w.h) / 2 - 14) / (rmax + kugelMax);

      function X(pp) { return w.ox + pp.x * S; }
      function Y(pp) { return w.oy + pp.y * S; }
      function mittelRadius(st2) {
        return st2.radien.length > 1 ? (st2.radien[0] + st2.radien[1]) / 2 : st2.radien[0];
      }

      /* Kanten zuerst */
      st.kanten.forEach(function (k) {
        var a = proj(k[0]), b = proj(k[1]);
        s("line", { "class": "achse", x1: X(a).toFixed(1), y1: Y(a).toFixed(1), x2: X(b).toFixed(1), y2: Y(b).toFixed(1) }, ebene);
      });

      /* Radien: klein = feste Größe, berührend = nächste Nachbarn berühren sich */
      function radius(sorte) {
        if (!z.gross) return 0.09 * (st.sorten && st.radien[0] !== st.radien[1] ? (sorte === 1 ? 1.25 : 0.85) : 1);
        if (st.radien.length > 1 && st.radien[0] !== st.radien[1]) {
          return st.dnn * st.radien[sorte] / (st.radien[0] + st.radien[1]);
        }
        return st.dnn / 2;
      }

      var liste = punkte.map(function (q) { var pp = proj(q.p); pp.q = q; return pp; });
      liste.sort(function (a, b) { return b.t - a.t; });
      var tMitte = 0;

      /* Bindungen zum Zentralatom (unter den Kugeln) */
      if (z.nachbarn) {
        var zp = proj(st.zentrum);
        st.nachbarn.forEach(function (q) {
          var np = proj(q.p);
          s("line", { "class": "kurve kupfer duenn", x1: X(zp).toFixed(1), y1: Y(zp).toFixed(1), x2: X(np).toFixed(1), y2: Y(np).toFixed(1) }, ebene);
        });
      }
      liste.forEach(function (pp) {
        var q = pp.q, klasse;
        if (st.sorten) klasse = q.sorte === 1 ? "ball" : "ball blau";
        else klasse = q.rolle === "zentrum" ? "ball" : "ball blau";
        if (q.rolle === "blass") klasse += " blass";
        else if (pp.t > tMitte && q.rolle === "zelle") klasse += " hinten";
        if (q.rolle === "zentrum") klasse += " zentrum";
        s("circle", { "class": klasse, cx: X(pp).toFixed(1), cy: Y(pp).toFixed(1), r: Math.max(2.5, radius(q.sorte) * S).toFixed(1) }, ebene);
      });

      /* Legende für zwei Sorten */
      if (st.sorten && !(einfach && st.name === "Diamant")) {
        s("circle", { "class": "ball blau", cx: 16, cy: 16, r: 6 }, ebene);
        txt(ebene, 27, 20, st.sorten[0], "klein");
        s("circle", { "class": "ball", cx: 16, cy: 34, r: 6 }, ebene);
        txt(ebene, 27, 38, st.sorten[1], "klein");
      }
      if (!einfach) txt(ebene, w.b - 10, w.h - 10, st.titel, "klein", "end");

      werte.zelle.textContent = st.proZelle;
      werte.z.textContent = String(st.z);
      werte.d.textContent = st.abstand === "a" ? "a" : st.abstand + " ≈ " + zahl(st.dnn, 3) + " a";
      werte.dichte.textContent = st.dichte || "hängt von den Radien ab";

      var status = st.titel + ": " + st.text;
      if (z.nachbarn) {
        status += " Hervorgehoben: ein Atom und seine " + st.z + " nächsten Nachbarn im Abstand " + st.abstand +
          " (rote Striche); die übrigen Atome der Zelle sind blass.";
      }
      if (z.gross && st.dichte) {
        status += " Mit berührenden Kugeln füllen die Atome " + st.dichte.replace("0,", "") + " % des Raums.";
      }
      if (einfach) status = STOFFE.filter(function (q) { return q.st === z.st; })[0].text;
      teil.status.textContent = status;
    }

    aufbau();
  }

  I.modell("kristallzelle", kristallzelle);
})(window.Interaktiv);
