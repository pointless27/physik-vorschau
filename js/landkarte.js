/* =========================================================================
   THEMEN-LANDKARTE (themen/landkarte.html), Neugestaltung 2026-12-04
   =========================================================================
   Drei Zoomstufen im Stil eines Liniennetzplans:

   1. Liniennetz: die Fachgebiete als Stationen. Zwei Linien (LINIEN
      unten): Physik (Zweige methoden + physik) und Mathematik. Eine
      Linie ist der längste Weg im Gebiets-Graphen ihrer Zweige (Gebiet
      A → B, wenn ein Thema aus B ein Thema aus A braucht) und schlängelt
      sich über mehrere Zeilen. Gebiete der Zweige abseits der Linie
      hängen an einem dünnen Gleis („zweigt ab bei“). Darunter „Zum
      Staunen“: Gebiete mit Seiten ohne Reiter (Astrophysik, Alltag), die
      man ohne Vorwissen lesen kann. Ring um jede Station = Anteil der
      abgehakten Themen.
   2. Linienverlauf: das gewählte Gebiet als senkrechte Linie mit allen
      Themen (topologisch sortiert, sonst in daten.js-Reihenfolge),
      Kapitel als Zonen. Jede Zeile nur Name, Link „Seite lesen“ und
      Häkchen. Erst am gewählten Thema erscheinen die Bögen links
      (Voraussetzungen innerhalb des Gebiets) und die gestrichelten
      Kästchen (Voraussetzungen aus anderen Gebieten); so seit 2026-12-23,
      vorher war beides immer zu sehen und die Karte dadurch unruhig.
   3. Route (rechts, klebt): Weg zum gewählten Thema, nach Gebieten
      gruppiert, mit nächstem Schritt. Ohne Auswahl: Fortschritt und
      „Als Nächstes möglich“. Seiten ohne Vorwissen (th.frei) bekommen
      keinen Pflichtweg, sondern „Die Physik dahinter“ (nur die direkt
      genannten Themen, siehe vorVon).

   Daten: Feld "braucht" der Online-Themen in js/daten.js, neue Themen
   erscheinen von selbst. Häkchen „kann ich“ in localStorage "karte-kann"
   (Objekt id → 1); sind alle Aufgaben eines Themas gelöst ("geloest",
   js/aufgaben-daten.js), gilt es ebenfalls als abgehakt. Adresse #<themen-id> wählt ein Thema, #<gebiet-id>
   öffnet ein Gebiet. Aussehen: css/teile/werkzeuge.css (Landkarte).
   ========================================================================= */
(function () {
  "use strict";

  var SCHLUESSEL = "karte-kann";
  var SVG_NS = "http://www.w3.org/2000/svg";

  /* Die Linien des Netzes: Zweige aus js/daten.js, die zusammen eine Linie
     bilden. Gebiete aller anderen Zweige (Seiten ohne Reiter, also ohne
     Vorwissen lesbar) stehen darunter als eigene Gruppe. */
  var LINIEN = [
    { id: "physik", titel: "Physik-Linie", zweige: ["methoden", "physik"],
      hinweis: "Jede Station baut auf den Stationen davor auf." },
    { id: "mathematik", titel: "Mathematik-Linie", zweige: ["mathematik"],
      hinweis: "Die Mathematik für sich, mit Beweisen." }
  ];
  var STAUNEN = { titel: "Zum Staunen",
    hinweis: "Ohne Vorwissen lesbar." };

  function kurz(titel) { return titel.split(":")[0]; }
  /* kurzer Gebietsname für enge Stellen: „Thermodynamik & Statistische
     Physik“ → „Thermodynamik“, „Atom- & Molekülphysik“ bleibt ganz */
  function kurzName(G) {
    var n = G.g.name.replace(/^Klassische /, "");
    var teil = n.split(" & ")[0];
    return /-$/.test(teil) ? n : teil;
  }
  function svgEl(tag, attr) {
    var e = document.createElementNS(SVG_NS, tag);
    for (var k in attr) e.setAttribute(k, attr[k]);
    return e;
  }
  function wenigBewegung() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function schmal() { return window.matchMedia && window.matchMedia("(max-width: 52rem)").matches; }

  function ladeKann() {
    try { return JSON.parse(localStorage.getItem(SCHLUESSEL)) || {}; } catch (e) { return {}; }
  }
  function speichereKann(k) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(k)); } catch (e) {}
  }

  /* ----------------------------------------------------------------------
     Daten sammeln und ordnen
     ---------------------------------------------------------------------- */
  function sammle() {
    var zweigNr = {};
    SITE.zweige.forEach(function (z, i) { zweigNr[z.id] = i; });
    var zweigFrei = {};
    SITE.zweige.forEach(function (z) { zweigFrei[z.id] = !(z.reiter && z.reiter.length); });
    var gebiete = SITE.fachgebiete.map(function (g, i) { return { g: g, i: i }; })
      .sort(function (a, b) { return (zweigNr[a.g.zweig] - zweigNr[b.g.zweig]) || (a.i - b.i); })
      .map(function (x) { return x.g; });

    var themen = [], nachId = {}, gliste = [], gNachId = {};
    gebiete.forEach(function (g) {
      var G = { g: g, id: g.id, themen: [], vor: {}, nach: {}, frei: !!zweigFrei[g.zweig] };
      g.kapitel.forEach(function (k) {
        k.themen.forEach(function (t) {
          if (t.status !== "online") return;
          var th = { t: t, id: t.id, G: G, kapitel: k.name, nr: themen.length, braucht: [], danach: [], frei: G.frei };
          themen.push(th);
          nachId[t.id] = th;
          G.themen.push(th);
        });
      });
      if (G.themen.length) { G.nr = gliste.length; gliste.push(G); gNachId[G.id] = G; }
    });

    themen.forEach(function (th) {
      (th.t.braucht || []).forEach(function (id) {
        var p = nachId[id];
        if (!p) { console.warn("Landkarte: " + th.id + " braucht unbekanntes/geplantes Thema " + id); return; }
        th.braucht.push(p);
        p.danach.push(th);
        if (p.G !== th.G) {
          th.G.vor[p.G.id] = (th.G.vor[p.G.id] || 0) + 1;
          p.G.nach[th.G.id] = (p.G.nach[th.G.id] || 0) + 1;
        }
      });
    });

    /* Tiefe = längster Weg von einem Einstiegsthema (Schutz gegen Kreise) */
    function tiefe(th, weg) {
      if (th.tiefe !== undefined) return th.tiefe;
      if (weg[th.id]) return 0;
      weg[th.id] = true;
      var t = 0;
      th.braucht.forEach(function (p) { t = Math.max(t, tiefe(p, weg) + 1); });
      weg[th.id] = false;
      th.tiefe = t;
      return t;
    }
    themen.forEach(function (th) { tiefe(th, {}); });

    /* Themen im Gebiet: Voraussetzungen zuerst, sonst daten.js-Reihenfolge */
    gliste.forEach(function (G) {
      var rest = G.themen.slice(), fertig = {}, ord = [];
      while (rest.length) {
        var wahl = 0;
        for (var i = 0; i < rest.length; i++) {
          var ok = rest[i].braucht.every(function (p) { return p.G !== G || fertig[p.id]; });
          if (ok) { wahl = i; break; }
        }
        var th = rest.splice(wahl, 1)[0];
        fertig[th.id] = true;
        th.pos = ord.length;
        ord.push(th);
      }
      G.themen = ord;
    });

    /* Linien: je Gruppe von Zweigen der längste Weg im Gebiets-Graphen
       dieser Gruppe. Gebiete der Gruppe abseits der Linie sind „neben“
       (zweigen bei G.eltern ab). Alles Übrige steht unter „Zum Staunen“. */
    var linien = [], inLinie = {};
    LINIEN.forEach(function (vorgabe, li) {
      var L = { id: vorgabe.id, titel: vorgabe.titel, hinweis: vorgabe.hinweis, nr: li, haupt: [], neben: [] };
      var mitglieder = gliste.filter(function (G) { return vorgabe.zweige.indexOf(G.g.zweig) >= 0; });
      if (!mitglieder.length) return;
      var dabei = {};
      mitglieder.forEach(function (G) { dabei[G.id] = true; inLinie[G.id] = true; G.linie = L; });
      function vorIn(G) { return Object.keys(G.vor).filter(function (id) { return dabei[id]; }); }
      function stufe(G, weg) {
        if (G.stufe !== undefined) return G.stufe;
        if (weg[G.id]) return 0;
        weg[G.id] = true;
        var s = 0;
        vorIn(G).forEach(function (id) { s = Math.max(s, stufe(gNachId[id], weg) + 1); });
        weg[G.id] = false;
        G.stufe = s;
        return s;
      }
      var ende = mitglieder[0];
      mitglieder.forEach(function (G) { if (stufe(G, {}) > ende.stufe) ende = G; });
      var x = ende;
      while (x) {
        L.haupt.unshift(x);
        var best = null;
        vorIn(x).forEach(function (id) {
          var V = gNachId[id];
          if (V.stufe !== x.stufe - 1) return;
          if (!best || x.vor[id] > x.vor[best.id]) best = V;
        });
        x = best;
      }
      var aufLinie = {};
      L.haupt.forEach(function (G, i) { aufLinie[G.id] = true; G.linienNr = i; });
      mitglieder.forEach(function (G) {
        if (aufLinie[G.id]) return;
        var eltern = null;
        vorIn(G).forEach(function (id) {
          var V = gNachId[id];
          if (!aufLinie[id]) return;
          if (!eltern || G.vor[id] > G.vor[eltern.id] ||
              (G.vor[id] === G.vor[eltern.id] && V.linienNr > eltern.linienNr)) eltern = V;
        });
        G.eltern = eltern;
        L.neben.push(G);
      });
      linien.push(L);
    });
    var staunen = gliste.filter(function (G) { return !inLinie[G.id]; });

    return { themen: themen, nachId: nachId, gebiete: gliste, gNachId: gNachId, linien: linien, staunen: staunen };
  }

  /* Voraussetzungen eines Themas. Reiter-Seiten: alle Vorgänger. Seiten
     ohne Vorwissen (frei): nur die anderen freien Seiten davor und die
     Physik, auf die sie direkt verweisen (nicht deren ganze Vorgeschichte). */
  function vorVon(th) {
    if (!th.frei) return huelle(th, "braucht");
    var menge = {}, liste = [];
    (function geh(x) {
      x.braucht.forEach(function (y) {
        if (menge[y.id]) return;
        menge[y.id] = true;
        liste.push(y);
        if (y.frei) geh(y);
      });
    })(th);
    return { menge: menge, liste: liste };
  }

  /* alle Vorgänger bzw. Nachfolger (transitiv) */
  function huelle(th, feld) {
    var menge = {}, liste = [];
    (function geh(x) {
      x[feld].forEach(function (y) {
        if (menge[y.id]) return;
        menge[y.id] = true;
        liste.push(y);
        geh(y);
      });
    })(th);
    return { menge: menge, liste: liste };
  }

  /* ----------------------------------------------------------------------
     Aufbau
     ---------------------------------------------------------------------- */
  function baue(wurzel) {
    var S = window.Seite, el = S.el;
    var d = sammle();
    var kann = ladeKann();
    /* wie in js/uebersichten.js: sind alle Aufgaben eines Themas gelöst
       (localStorage "geloest"), gilt es auch ohne Häkchen als geschafft */
    var geloest = {};
    d.themen.forEach(function (th) {
      var gesamt = (window.AUFGABEN || {})[th.id] || 0;
      var fertig = 0;
      try { fertig = ((JSON.parse(localStorage.getItem("geloest")) || {})[th.id] || []).length; } catch (e) {}
      if (gesamt > 0 && fertig >= gesamt) geloest[th.id] = true;
    });
    function istKann(th) { return !!(kann[th.id] || geloest[th.id]); }
    var gebiet = null;       /* Gebiet im Linienverlauf */
    var ziel = null;         /* gewähltes Thema (Route) */
    var vor = null, nach = null;
    var gestartet = false;   /* erst danach die Adresse anpassen */
    var einstieg = null;     /* Gebiet, das beim ersten Besuch offen ist */
    SITE.zweige.forEach(function (z) {
      if (!einstieg && z.einstieg && d.gNachId[z.einstieg.ziel]) einstieg = d.gNachId[z.einstieg.ziel];
    });

    function gebietsOrdnung(G) {
      if (!G.linie) return 1000 + G.nr;
      return G.linie.nr * 100 + (G.linienNr !== undefined ? G.linienNr : 50 + G.nr);
    }
    function zaehleKann(liste) {
      var n = 0;
      liste.forEach(function (th) { if (istKann(th)) n++; });
      return n;
    }

    /* ===== Suchleiste ===== */
    var leiste = el("div", "karte-leiste");
    var suche = el("div", "karte-suche");
    var lupe = el("span", "karte-suche-lupe");
    lupe.setAttribute("aria-hidden", "true");
    lupe.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
    var feld = el("input", "karte-suche-feld");
    feld.type = "search";
    feld.placeholder = "Wohin willst du? Thema suchen …";
    feld.setAttribute("aria-label", "Zielthema suchen");
    feld.setAttribute("list", "karte-themenliste");
    feld.autocomplete = "off";
    var datalist = el("datalist");
    datalist.id = "karte-themenliste";
    d.themen.slice().sort(function (a, b) { return a.t.titel.localeCompare(b.t.titel, "de"); })
      .forEach(function (th) {
        var o = el("option");
        o.value = th.t.titel;
        datalist.append(o);
      });
    suche.append(lupe, feld, datalist);
    var legende = el("p", "karte-legende");
    legende.innerHTML =
      '<span class="karte-farbe vorher"></span>brauchst du vorher' +
      '<span class="karte-farbe danach"></span>baut darauf auf' +
      '<span class="karte-farbe kann"></span>kann ich';
    leiste.append(suche, legende);

    function sucheThema(text, genau) {
      var q = text.trim().toLowerCase();
      if (!q) return null;
      var treffer = null;
      d.themen.forEach(function (th) {
        var t = th.t.titel.toLowerCase();
        if (t === q) treffer = th;
      });
      if (treffer || genau) return treffer;
      d.themen.forEach(function (th) {
        if (!treffer && th.t.titel.toLowerCase().indexOf(q) >= 0) treffer = th;
      });
      return treffer;
    }
    feld.addEventListener("input", function () {
      var th = sucheThema(feld.value, true);
      if (th) { waehle(th, true); feld.blur(); }
    });
    feld.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter") return;
      var th = sucheThema(feld.value, false);
      if (th) { waehle(th, true); feld.value = th.t.titel; feld.blur(); }
    });

    /* ===== 1. Liniennetz ===== */
    var tafel = el("section", "netz-tafel");
    tafel.setAttribute("aria-label", "Liniennetz der Fachgebiete");
    var netz = el("div", "netz");
    var netzSvg = svgEl("svg", { "class": "netz-svg", "aria-hidden": "true" });
    netz.append(netzSvg);
    tafel.append(netz);

    /* Blöcke: je Linie einer, zum Schluss „Zum Staunen“ */
    var bloecke = d.linien.map(function (L) {
      return { titel: L.titel, hinweis: L.hinweis, haupt: L.haupt, neben: L.neben };
    });
    if (d.staunen.length) bloecke.push({ titel: STAUNEN.titel, hinweis: STAUNEN.hinweis, haupt: [], neben: d.staunen });
    var trenn = svgEl("path", { "class": "netz-trenn" });
    netzSvg.append(trenn);
    bloecke.forEach(function (B) {
      B.kopf = el("div", "netz-kopf");
      B.kopf.append(el("p", "netz-titel", B.titel), el("p", "netz-hinweis", B.hinweis));
      netz.append(B.kopf);
      B.linieGrund = svgEl("path", { "class": "netz-linie-grund" });
      B.linie = svgEl("path", { "class": "netz-linie" });
      B.gleise = svgEl("path", { "class": "netz-gleis" });
      netzSvg.append(B.gleise, B.linieGrund, B.linie);
      B.haupt.concat(B.neben).forEach(function (G) {
        var b = el("button", "station");
        b.type = "button";
        b.setAttribute("data-zweig", G.g.zweig);
        var punkt = el("span", "station-punkt");
        punkt.append(S.iconElement(G.id));
        var zahl = el("span", "station-zahl");
        zahl.setAttribute("aria-hidden", "true");
        punkt.append(zahl);
        var text = el("span", "station-text");
        text.append(el("span", "station-name", G.g.name),
          el("span", "station-info", G.themen.length + (G.themen.length === 1 ? " Thema" : " Themen")));
        if (G.eltern) text.append(el("span", "station-ab", "zweigt ab bei " + kurzName(G.eltern)));
        b.append(punkt, text);
        b.addEventListener("click", function () { zeigeGebiet(G, true); });
        G.station = b;
        G.stationZahl = zahl;
        netz.append(b);
      });
    });
    d.gebiete.forEach(function (G) {
      G.ringGrund = svgEl("circle", { "class": "station-ring-grund", r: 27 });
      G.ring = svgEl("circle", { "class": "station-ring", r: 27 });
      netzSvg.append(G.ringGrund, G.ring);
    });

    /* Unterkante einer Station, gemessen ab der Mitte ihres Punkts */
    function unterkante(G) { return G.station.offsetHeight - 22; }

    function legeNetz() {
      var W = netz.clientWidth;
      var senkrecht = W < 620;
      netz.classList.toggle("senkrecht", senkrecht);
      var y = 0, dtrenn = "";
      /* waagerecht: alle Blöcke im selben Raster, damit die Stationen
         untereinander stehen */
      var r = 80, pad = r + 14, innen = W - 2 * pad;
      var raster = Math.max(2, Math.floor(innen / 124) + 1);
      var laengste = 2;
      bloecke.forEach(function (B) { laengste = Math.max(laengste, B.haupt.length); });
      raster = Math.ceil(laengste / Math.ceil(laengste / raster));
      var dx = innen / (raster - 1);
      netz.style.setProperty("--station-breite", senkrecht ? "" : Math.min(176, dx - 12) + "px");

      bloecke.forEach(function (B, bi) {
        if (bi) {
          y += 8;
          dtrenn += "M0 " + y + "H" + W;
          y += 16;
        }
        B.kopf.style.top = y + "px";
        y += B.kopf.offsetHeight;
        var dpfad = "", dgleis = "";

        if (senkrecht) {
          var x0 = 30;
          B.haupt.forEach(function (G) { G.station.style.removeProperty("--station-breite"); });
          y += 38;
          B.haupt.forEach(function (G, i) {
            G.xy = { x: x0, y: y };
            dpfad += (i ? "L" : "M") + x0 + " " + y;
            y += Math.max(74, unterkante(G) + 36);
          });
          if (B.haupt.length && B.neben.length) y += 8;
          B.neben.forEach(function (G) {
            G.xy = { x: x0, y: y };
            y += Math.max(74, unterkante(G) + 36);
          });
          y -= 30;
        } else {
          /* Linie: schlängelt sich zeilenweise, Kehre als halbe Ellipse */
          var mitGleis = B.neben.some(function (G) { return G.eltern; });
          y += B.haupt.length ? (mitGleis ? 62 : 40) : 36;
          var zeile = [], zy = y, pos = [];
          /* Unter der letzten Station einer Zeile läuft die Kehre am Text
             vorbei: dort schmaler, sonst geht die Linie durch den Namen */
          B.haupt.forEach(function (G, i) {
            var kehre = i % raster === raster - 1 && i < B.haupt.length - 1;
            G.station.style.setProperty("--station-breite", kehre ? Math.min(108, dx - 12) + "px" : "");
          });
          B.haupt.forEach(function (G, i) {
            var z = Math.floor(i / raster), sp = i % raster;
            if (sp === 0 && i) {
              var tief = 0;
              zeile.forEach(function (H) { tief = Math.max(tief, unterkante(H)); });
              zy += Math.max(150, tief + 48);
              zeile = [];
            }
            if (z % 2) sp = raster - 1 - sp;
            G.xy = { x: pad + sp * dx, y: zy, z: z, sp: sp };
            pos.push(G.xy);
            zeile.push(G);
          });
          pos.forEach(function (p, i) {
            if (i === 0) { dpfad = "M" + p.x + " " + p.y; return; }
            var q = pos[i - 1];
            if (p.z !== q.z) {
              dpfad += "A" + r + " " + ((p.y - q.y) / 2) + " 0 0 " + (q.z % 2 ? 0 : 1) + " " + q.x + " " + p.y;
            } else {
              dpfad += "L" + p.x + " " + p.y;
            }
          });
          /* Nebenstationen: hinter dem Linienende, wenn dort Platz ist,
             sonst in einer eigenen Zeile darunter */
          var letzte = pos[pos.length - 1];
          var frei = letzte ? (letzte.z % 2 ? 0 : raster - 1 - letzte.sp) : raster;
          var hinten = letzte && B.neben.length <= frei;
          if (!hinten && letzte) {
            var tief2 = 0;
            zeile.forEach(function (H) { tief2 = Math.max(tief2, unterkante(H)); });
            zy += tief2 + 62;
            zeile = [];
          }
          B.neben.forEach(function (G, i) {
            var sp = hinten ? letzte.sp + 1 + i : i % raster;
            if (!hinten && i && sp === 0) {
              var tief3 = 0;
              zeile.forEach(function (H) { tief3 = Math.max(tief3, unterkante(H)); });
              zy += tief3 + 62;
              zeile = [];
            }
            G.xy = { x: pad + sp * dx, y: zy };
            zeile.push(G);
            /* dünnes Gleis über die Linie hinweg bis zur Station, bei der
               das Gebiet abzweigt */
            if (hinten && G.eltern && G.eltern.xy.y === zy) {
              var xa = G.eltern.xy.x, xb = G.xy.x, yo = zy - 48 - 7 * i;
              dgleis += "M" + xa + " " + (zy - 27) + "Q" + xa + " " + yo + " " + (xa + 24) + " " + yo +
                "H" + (xb - 24) + "Q" + xb + " " + yo + " " + xb + " " + (zy - 27);
            }
          });
          var tief4 = 0;
          zeile.forEach(function (H) { tief4 = Math.max(tief4, unterkante(H)); });
          y = zy + tief4 + 14;
        }
        B.linie.setAttribute("d", dpfad);
        B.linieGrund.setAttribute("d", dpfad);
        B.gleise.setAttribute("d", dgleis);
      });

      trenn.setAttribute("d", dtrenn);
      var hoehe = y + 6;
      netz.style.height = hoehe + "px";
      netzSvg.setAttribute("width", W);
      netzSvg.setAttribute("height", hoehe);
      netzSvg.setAttribute("viewBox", "0 0 " + W + " " + hoehe);
      d.gebiete.forEach(function (G) {
        G.station.style.left = G.xy.x + "px";
        G.station.style.top = G.xy.y + "px";
        [G.ring, G.ringGrund].forEach(function (c) {
          c.setAttribute("cx", G.xy.x);
          c.setAttribute("cy", G.xy.y);
        });
      });
      zeichneRinge();
    }

    function zeichneRinge() {
      var umfang = 2 * Math.PI * 27;
      d.gebiete.forEach(function (G) {
        var anteil = zaehleKann(G.themen) / G.themen.length;
        G.ring.setAttribute("stroke-dasharray", (anteil * umfang).toFixed(1) + " " + umfang.toFixed(1));
        G.ring.style.display = anteil > 0 ? "" : "none";
        G.ring.setAttribute("transform", "rotate(-90 " + G.xy.x + " " + G.xy.y + ")");
        G.station.setAttribute("aria-label", G.g.name + ", " + G.themen.length + " Themen, " +
          zaehleKann(G.themen) + " abgehakt");
      });
    }

    /* ===== 2. Linienverlauf und 3. Route ===== */
    var unten = el("div", "karte-unten");
    var verlauf = el("section", "verlauf");
    verlauf.setAttribute("aria-live", "polite");
    var route = el("aside", "route");
    route.setAttribute("aria-label", "Dein Lernweg");
    unten.append(verlauf, route);
    wurzel.append(leiste, tafel, unten);

    var boegenSvg = null, boegen = [];

    function zeigeGebiet(G, scrollen) {
      if (gebiet !== G) {
        gebiet = G;
        baueVerlauf();
      }
      d.gebiete.forEach(function (x) { x.station.setAttribute("aria-pressed", String(x === G)); });
      if (!ziel && gestartet) merkeAdresse("#" + G.id);
      if (scrollen) scrolleZu(verlauf, "start");
    }

    function themaLink(th, text) {
      var a = el("a", null, text || kurz(th.t.titel));
      a.href = S.ROOT + th.t.datei;
      if (text === undefined) a.title = th.t.titel;
      return a;
    }

    function kannKnopf(th, klasse) {
      var k = el("button", klasse || "kann-knopf");
      k.type = "button";
      var nurAufgaben = geloest[th.id] && !kann[th.id];
      k.setAttribute("aria-pressed", String(istKann(th)));
      k.setAttribute("aria-label", "„" + kurz(th.t.titel) + "“ kann ich");
      k.title = nurAufgaben ? "Abgehakt, weil du alle Aufgaben gelöst hast" :
        kann[th.id] ? "Abgehakt. Nochmal klicken zum Entfernen" : "Als „kann ich“ abhaken";
      k.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      k.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (geloest[th.id] && !kann[th.id]) return;
        if (kann[th.id]) delete kann[th.id]; else kann[th.id] = 1;
        speichereKann(kann);
        nachHaken();
      });
      return k;
    }

    function baueVerlauf() {
      var G = gebiet;
      verlauf.textContent = "";
      var kopf = el("header", "verlauf-kopf");
      kopf.setAttribute("data-zweig", G.g.zweig);
      kopf.append(S.iconElement(G.id));
      var kt = el("div", "verlauf-kopftext");
      var haupt = G.linie ? G.linie.haupt : [];
      kt.append(el("p", "verlauf-ober", !G.linie ? STAUNEN.titel :
        G.linie.titel + " · " + (G.linienNr !== undefined ?
          "Station " + (G.linienNr + 1) + " von " + haupt.length :
          (G.eltern ? "zweigt ab bei " + kurzName(G.eltern) : "Abzweig"))));
      kt.append(el("h2", "verlauf-titel", G.g.name));
      var meta = el("p", "verlauf-meta");
      meta.append(G.themen.length + " Themen · ");
      var mk = el("span", "verlauf-kann");
      G.verlaufKann = mk;
      meta.append(mk, " · ");
      var bl = el("a", null, "zur Bereichsseite");
      bl.href = S.zweigLink(S.findeZweig(G.g.zweig), G.id);
      meta.append(bl);
      kt.append(meta);
      kopf.append(kt);

      /* Nachbar-Gebiete auf der Linie */
      var nav = el("div", "verlauf-nachbarn");
      var i = haupt.indexOf(G);
      function nachbar(H, text, klasse) {
        var b = el("button", "verlauf-nachbar " + klasse, text);
        b.type = "button";
        b.title = H.g.name;
        b.addEventListener("click", function () { zeigeGebiet(H, false); });
        return b;
      }
      if (i > 0) nav.append(nachbar(haupt[i - 1], "‹ " + kurzName(haupt[i - 1]), "zurueck"));
      if (i >= 0 && i < haupt.length - 1) nav.append(nachbar(haupt[i + 1], kurzName(haupt[i + 1]) + " ›", "weiter"));
      if (i < 0 && G.eltern) nav.append(nachbar(G.eltern, "‹ " + kurzName(G.eltern), "zurueck"));
      kopf.append(nav);
      verlauf.append(kopf);

      /* Lesehilfe: ein Satz, mehr Einzelheiten erst nach dem Klick */
      var hilfe = el("p", "verlauf-hilfe", G.frei ?
        "Jede dieser Seiten kannst du ohne Vorwissen lesen. Klick auf ein Thema zeigt, welche Physik dahintersteckt." :
        "Von oben nach unten baut jedes Thema auf den Themen darüber auf. Klick auf ein Thema zeigt, was du dafür brauchst.");
      verlauf.append(hilfe);

      var strecke = el("div", "strecke");
      boegenSvg = svgEl("svg", { "class": "strecke-boegen", "aria-hidden": "true" });
      var ol = el("ol", "halte");
      var letztesKapitel = null;
      G.themen.forEach(function (th) {
        if (th.kapitel !== letztesKapitel) {
          letztesKapitel = th.kapitel;
          var kz = el("li", "halte-kapitel", th.kapitel);
          kz.setAttribute("aria-hidden", "true");
          ol.append(kz);
        }
        var li = el("li", "halt");
        var punkt = el("span", "halt-punkt");
        var inhalt = el("div", "halt-inhalt");
        var name = el("button", "halt-name", kurz(th.t.titel));
        name.type = "button";
        name.title = "Weg zu „" + th.t.titel + "“ zeigen";
        name.addEventListener("click", function () { waehle(ziel === th ? null : th, false); });
        inhalt.append(name);

        var fremd = th.braucht.filter(function (p) { return p.G !== G; });
        /* Themen aus anderen Gebieten: nur am gewählten Thema zu sehen
           (CSS .halt.ziel), sonst bleibt die Zeile ruhig */
        if (fremd.length) {
          var um = el("div", "halt-umstieg");
          um.append(el("span", "halt-weiter", G.frei ? "Die Physik dahinter:" : "Aus anderen Gebieten:"));
          fremd.forEach(function (p) {
            var c = el("button", "umstieg-chip");
            c.type = "button";
            c.title = "„" + p.t.titel + "“ (" + p.G.g.name + ") auf der Karte zeigen";
            c.append(S.iconElement(p.G.id), el("span", null, kurz(p.t.titel)));
            c.addEventListener("click", function () { springeZu(p); });
            um.append(c);
          });
          inhalt.append(um);
        }
        var oeffnen = themaLink(th, "Seite lesen");
        oeffnen.className = "halt-oeffnen";
        oeffnen.setAttribute("aria-label", "„" + th.t.titel + "“ lesen");
        var hk = kannKnopf(th);
        li.append(punkt, inhalt, oeffnen, hk);
        li.addEventListener("mouseenter", function () { markiereNah(th, true); });
        li.addEventListener("mouseleave", function () { markiereNah(th, false); });
        th.halt = li;
        th.haltPunkt = punkt;
        th.haltKann = hk;
        ol.append(li);
      });
      strecke.append(boegenSvg, ol);
      verlauf.append(strecke);

      boegen = [];
      G.themen.forEach(function (th) {
        th.braucht.forEach(function (p) {
          if (p.G !== G || th.pos - p.pos < 2) return;
          var pfad = svgEl("path", { "class": "bogen" });
          boegenSvg.append(pfad);
          boegen.push({ von: p, nach: th, pfad: pfad });
        });
      });
      legeBoegen();
      faerbe();
    }

    function legeBoegen() {
      if (!gebiet || !boegenSvg) return;
      var strecke = boegenSvg.parentNode;
      var sr = strecke.getBoundingClientRect();
      var h = strecke.offsetHeight, bw = 80;
      boegenSvg.setAttribute("width", bw);
      boegenSvg.setAttribute("height", h);
      boegenSvg.setAttribute("viewBox", "0 0 " + bw + " " + h);
      function mitte(th) {
        var r = th.haltPunkt.getBoundingClientRect();
        return { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top };
      }
      boegen.forEach(function (b) {
        var a = mitte(b.von), c = mitte(b.nach);
        var span = b.nach.pos - b.von.pos;
        var w = Math.min(a.x - 6, 10 + 8 * Math.min(span, 8));
        b.pfad.setAttribute("d", "M" + (a.x - 7) + " " + a.y + "C" + (a.x - w) + " " + a.y + " " +
          (c.x - w) + " " + c.y + " " + (c.x - 7) + " " + c.y);
      });
    }

    function markiereNah(th, an) {
      boegen.forEach(function (b) {
        if (b.von === th || b.nach === th) b.pfad.classList.toggle("nah", an);
      });
    }

    function springeZu(th) {
      zeigeGebiet(th.G, false);
      var li = th.halt;
      if (!li) return;
      scrolleZu(li, "center");
      li.classList.remove("blitz");
      void li.offsetWidth;
      li.classList.add("blitz");
    }

    function scrolleZu(knoten, wo) {
      var r = knoten.getBoundingClientRect();
      var y = window.scrollY + r.top - (wo === "center" ? window.innerHeight * 0.4 : 80);
      window.scrollTo({ top: Math.max(0, y), behavior: wenigBewegung() ? "auto" : "smooth" });
    }

    function merkeAdresse(hash) {
      try { history.replaceState(null, "", hash || location.pathname + location.search); } catch (e) {}
    }

    /* ----- Auswahl eines Ziels ----- */
    function waehle(th, scrollen) {
      ziel = th;
      vor = th ? vorVon(th) : null;
      nach = th ? huelle(th, "danach") : null;
      if (th) {
        zeigeGebiet(th.G, false);
        feld.value = th.t.titel;
      } else {
        feld.value = "";
      }
      merkeAdresse(th ? "#" + th.id : (gebiet ? "#" + gebiet.id : ""));
      faerbe();
      baueRoute();
      if (th && scrollen) {
        if (schmal()) scrolleZu(route, "start");
        else scrolleZu(th.halt, "center");
      }
    }

    function faerbe() {
      var mit = !!ziel;
      wurzel.classList.toggle("mit-ziel", mit);
      d.themen.forEach(function (x) {
        if (!x.halt || x.G !== gebiet) return;
        x.halt.classList.toggle("ziel", x === ziel);
        x.halt.classList.toggle("vorher", !!(vor && vor.menge[x.id]));
        x.halt.classList.toggle("danach", !!(nach && nach.menge[x.id]));
        x.halt.classList.toggle("kann", istKann(x));
        x.haltKann.setAttribute("aria-pressed", String(istKann(x)));
      });
      boegen.forEach(function (b) {
        /* nur die Bögen, die direkt am Ziel hängen; den Rest zeigen die
           Farben der Punkte */
        var v = !!(ziel && b.nach === ziel);
        var n = !!(ziel && b.von === ziel);
        b.pfad.classList.toggle("vorher", v);
        b.pfad.classList.toggle("danach", n);
        if (v || n) boegenSvg.append(b.pfad);
      });
      /* Stationen im Netz */
      d.gebiete.forEach(function (G) {
        var nv = 0, nn = 0;
        G.themen.forEach(function (x) {
          if (vor && vor.menge[x.id]) nv++;
          if (nach && nach.menge[x.id]) nn++;
        });
        var s = G.station;
        s.classList.toggle("ist-ziel", !!(ziel && ziel.G === G));
        s.classList.toggle("vorher", nv > 0);
        s.classList.toggle("danach", nv === 0 && nn > 0);
        G.stationZahl.textContent = nv ? String(nv) : "";
      });
      if (gebiet && gebiet.verlaufKann) {
        var k = zaehleKann(gebiet.themen);
        gebiet.verlaufKann.textContent = k + " abgehakt";
      }
    }

    function nachHaken() {
      zeichneRinge();
      faerbe();
      baueRoute();
    }

    /* ----- Route-Tafel ----- */
    function gruppiere(liste) {
      var gruppen = {}, ord = [];
      liste.forEach(function (th) {
        if (!gruppen[th.G.id]) { gruppen[th.G.id] = []; ord.push(th.G); }
        gruppen[th.G.id].push(th);
      });
      ord.sort(function (a, b) { return gebietsOrdnung(a) - gebietsOrdnung(b); });
      return ord.map(function (G) {
        return { G: G, themen: gruppen[G.id].sort(function (a, b) { return (a.tiefe - b.tiefe) || (a.nr - b.nr); }) };
      });
    }

    function routeZeile(th) {
      var li = el("li", "route-halt");
      li.classList.toggle("kann", istKann(th));
      li.append(kannKnopf(th, "kann-knopf klein"));
      var a = themaLink(th);
      li.append(a);
      var zeig = el("button", "route-zeig");
      zeig.type = "button";
      zeig.setAttribute("aria-label", "„" + kurz(th.t.titel) + "“ auf der Karte zeigen");
      zeig.title = "auf der Karte zeigen";
      zeig.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5v2.5M8 12v2.5M1.5 8h2.5M12 8h2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      zeig.addEventListener("click", function () { springeZu(th); });
      li.append(zeig);
      return li;
    }

    function fortschritt(k, n, text) {
      var f = el("div", "route-fortschritt");
      var balken = el("div", "route-balken");
      var fuell = el("span");
      fuell.style.width = (n ? (100 * k / n) : 0).toFixed(1) + "%";
      balken.append(fuell);
      f.append(el("p", "route-fortschritt-text", text), balken);
      return f;
    }

    function routeListe(liste, klasse) {
      var ul = el("ul", "route-liste" + (klasse ? " " + klasse : ""));
      liste.forEach(function (x) { ul.append(routeZeile(x)); });
      return ul;
    }

    /* Weg nach Gebieten gruppiert, jede Gruppe mit Zähler */
    function routeWeg(liste) {
      var weg = el("ol", "route-weg");
      gruppiere(liste).forEach(function (gr) {
        var li = el("li", "route-gruppe");
        var gk = el("button", "route-gruppe-kopf");
        gk.type = "button";
        gk.title = "Gebiet auf der Karte zeigen";
        gk.append(S.iconElement(gr.G.id), el("span", null, gr.G.g.name),
          el("span", "route-gruppe-zahl", zaehleKann(gr.themen) + "/" + gr.themen.length));
        gk.addEventListener("click", function () { zeigeGebiet(gr.G, true); });
        li.append(gk, routeListe(gr.themen));
        weg.append(li);
      });
      return weg;
    }

    function baueRoute() {
      route.textContent = "";
      if (!ziel) {
        var gesamt = d.themen.length, k = zaehleKann(d.themen);
        route.append(el("p", "route-ober", "Dein Stand"));
        route.append(el("h3", "route-titel", k ? k + " von " + gesamt + " Themen abgehakt" : "Noch nichts abgehakt"));
        route.append(fortschritt(k, gesamt, k ? "" : "Hake ab, was du schon kannst. Das bleibt in diesem Browser gespeichert."));

        /* möglich = noch offen und alle direkten Voraussetzungen abgehakt;
           Seiten ohne Vorwissen stehen nicht hier, sondern im Satz darunter */
        var moeglich = d.themen.filter(function (th) {
          return !th.frei && !istKann(th) && th.braucht.every(istKann);
        });
        var mitVor = moeglich.filter(function (th) { return th.braucht.length; });
        var liste = (k && mitVor.length ? mitVor : moeglich)
          .sort(function (a, b) {
            return (k ? 0 : (a.G === einstieg ? -1 : 0) - (b.G === einstieg ? -1 : 0)) ||
              (a.tiefe - b.tiefe) || (gebietsOrdnung(a.G) - gebietsOrdnung(b.G)) || (a.nr - b.nr);
          })
          .slice(0, 7);
        if (liste.length) {
          route.append(el("p", "route-abschnitt", k ? "Als Nächstes möglich" : "Hier fängt alles an"));
          route.append(routeListe(liste));
        }
        if (d.staunen.length) {
          var st = el("p", "route-staunen", "Ohne Vorwissen lesbar: ");
          d.staunen.forEach(function (G, i) {
            var b = el("button", "halt-weiter-link", G.g.name);
            b.type = "button";
            b.addEventListener("click", function () { zeigeGebiet(G, true); });
            if (i) st.append(i === d.staunen.length - 1 ? " und " : ", ");
            st.append(b);
          });
          st.append(".");
          route.append(st);
        }
        if (Object.keys(kann).length) {
          var weg = el("button", "route-leeren", "alle Häkchen entfernen");
          weg.type = "button";
          weg.addEventListener("click", function () {
            if (!window.confirm("Wirklich alle Häkchen entfernen?")) return;
            kann = {};
            speichereKann(kann);
            nachHaken();
          });
          route.append(weg);
        }
        return;
      }

      var th = ziel;
      route.append(el("p", "route-ober", "Dein Ziel"));
      var t = el("h3", "route-titel");
      t.append(themaLink(th, th.t.titel));
      route.append(t);
      var unter = el("p", "route-gebiet");
      unter.append(S.iconElement(th.G.id), th.G.g.name);
      route.append(unter);

      var knoepfe = el("div", "route-knoepfe");
      var los = themaLink(th, "Thema öffnen");
      los.className = "knopf route-los";
      var zu = el("button", "route-schliessen", "Auswahl aufheben");
      zu.type = "button";
      zu.addEventListener("click", function () { waehle(null, false); });
      knoepfe.append(los, zu);
      route.append(knoepfe);

      var liste = vor.liste;
      if (th.frei) {
        /* Seite ohne Vorwissen: kein Pflichtweg, nur Hinweise */
        route.append(el("p", "route-frei", "Diese Seite kannst du ohne Vorwissen lesen."));
        var leichter = liste.filter(function (x) { return x.frei; });
        var dahinter = liste.filter(function (x) { return !x.frei; });
        if (leichter.length) {
          route.append(el("p", "route-abschnitt", "Liest sich leichter nach"));
          route.append(routeListe(leichter.sort(function (a, b) { return (a.tiefe - b.tiefe) || (a.nr - b.nr); })));
        }
        if (dahinter.length) {
          route.append(el("p", "route-abschnitt", "Die Physik dahinter"));
          route.append(el("p", "route-leer", "Für alle, die es genau wissen wollen. Ein Klick auf das Zielkreuz zeigt das Thema auf der Karte."));
          route.append(routeWeg(dahinter));
        }
      } else if (!liste.length) {
        route.append(el("p", "route-abschnitt", "Vorher"));
        route.append(el("p", "route-leer", "Nichts. Hier kannst du direkt einsteigen."));
      } else {
        var k2 = zaehleKann(liste);
        route.append(fortschritt(k2, liste.length,
          liste.length + (liste.length === 1 ? " Thema" : " Themen") + " vorher, " +
          (k2 === liste.length ? "alle abgehakt. Du bist bereit!" : k2 + " davon kannst du schon")));
        /* nächster Schritt: das früheste offene Thema, dessen eigene
           Voraussetzungen schon abgehakt sind */
        var offen = liste.filter(function (x) { return !istKann(x) && x.braucht.every(istKann); })
          .sort(function (a, b) { return (gebietsOrdnung(a.G) - gebietsOrdnung(b.G)) || (a.tiefe - b.tiefe) || (a.nr - b.nr); });
        if (offen.length) {
          var ns = el("p", "route-naechster");
          ns.append(el("span", "route-naechster-wort", k2 ? "Weiter mit" : "Fang an mit"), themaLink(offen[0]));
          route.append(ns);
        }
        route.append(el("p", "route-abschnitt", "Dein Weg dorthin"));
        route.append(routeWeg(liste));
      }

      route.append(el("p", "route-abschnitt danach", "Danach geht es weiter mit"));
      if (!th.danach.length) {
        route.append(el("p", "route-leer", "Bisher noch nichts. Die Karte wächst mit jedem neuen Thema."));
      } else {
        route.append(routeListe(th.danach.slice().sort(function (a, b) {
          return (gebietsOrdnung(a.G) - gebietsOrdnung(b.G)) || (a.nr - b.nr);
        }), "danach"));
      }
    }

    /* ----- Start ----- */
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && ziel && document.activeElement !== feld) waehle(null, false);
    });
    var zeit = null;
    function neuLegen() { legeNetz(); legeBoegen(); }
    window.addEventListener("resize", function () {
      clearTimeout(zeit);
      zeit = setTimeout(neuLegen, 80);
    });
    window.addEventListener("load", neuLegen);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuLegen);

    legeNetz();
    var start = decodeURIComponent((location.hash || "").slice(1));
    zeigeGebiet(d.gNachId[start] || einstieg || d.gebiete[0], false);
    if (d.nachId[start]) waehle(d.nachId[start], true);
    else { faerbe(); baueRoute(); }

    gestartet = true;

    var zahl = document.getElementById("karte-anzahl");
    if (zahl) zahl.textContent = String(d.themen.length);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var wurzel = document.getElementById("landkarte");
    if (wurzel && window.SITE && window.Seite) baue(wurzel);
  });
})();
