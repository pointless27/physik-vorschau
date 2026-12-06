/* =========================================================================
   THEMEN-LANDKARTE (themen/landkarte.html), Neugestaltung 2026-12-04
   =========================================================================
   Drei Zoomstufen im Stil eines Liniennetzplans:

   1. Liniennetz: die Fachgebiete als Stationen EINER Linie. Die Linie ist
      der längste Weg im Gebiets-Graphen (Gebiet A → B, wenn ein Thema aus
      B ein Thema aus A braucht), sie schlängelt sich über mehrere Zeilen.
      Gebiete abseits der Linie stehen als „Abzweige“ darunter.
      Ring um jede Station = Anteil der abgehakten Themen.
   2. Linienverlauf: das gewählte Gebiet als senkrechte Linie mit allen
      Themen (topologisch sortiert, sonst in daten.js-Reihenfolge),
      Kapitel als Zonen. Bögen links = Voraussetzungen innerhalb des
      Gebiets, Chips „Umstieg“ = Voraussetzungen aus anderen Gebieten.
   3. Route (rechts, klebt): Weg zum gewählten Thema, nach Gebieten
      gruppiert. Ohne Auswahl: Fortschritt und „Als Nächstes möglich“.

   Daten: Feld "braucht" der Online-Themen in js/daten.js, neue Themen
   erscheinen von selbst. Häkchen „kann ich“ in localStorage "karte-kann"
   (Objekt id → 1). Adresse #<themen-id> wählt ein Thema, #<gebiet-id>
   öffnet ein Gebiet. Aussehen: css/teile/werkzeuge.css (Landkarte).
   ========================================================================= */
(function () {
  "use strict";

  var SCHLUESSEL = "karte-kann";
  var SVG_NS = "http://www.w3.org/2000/svg";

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
    var gebiete = SITE.fachgebiete.map(function (g, i) { return { g: g, i: i }; })
      .sort(function (a, b) { return (zweigNr[a.g.zweig] - zweigNr[b.g.zweig]) || (a.i - b.i); })
      .map(function (x) { return x.g; });

    var themen = [], nachId = {}, gliste = [], gNachId = {};
    gebiete.forEach(function (g) {
      var G = { g: g, id: g.id, themen: [], vor: {}, nach: {} };
      g.kapitel.forEach(function (k) {
        k.themen.forEach(function (t) {
          if (t.status !== "online") return;
          var th = { t: t, id: t.id, G: G, kapitel: k.name, nr: themen.length, braucht: [], danach: [] };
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

    /* Stufe der Gebiete und Hauptlinie (längster Weg) */
    function stufe(G, weg) {
      if (G.stufe !== undefined) return G.stufe;
      if (weg[G.id]) return 0;
      weg[G.id] = true;
      var s = 0;
      Object.keys(G.vor).forEach(function (id) { s = Math.max(s, stufe(gNachId[id], weg) + 1); });
      weg[G.id] = false;
      G.stufe = s;
      return s;
    }
    gliste.forEach(function (G) { stufe(G, {}); });

    var ende = null;
    gliste.forEach(function (G) {
      var verbunden = Object.keys(G.vor).length || Object.keys(G.nach).length;
      if (!verbunden) return;
      if (!ende || G.stufe > ende.stufe) ende = G;
    });
    var haupt = [];
    var x = ende;
    while (x) {
      haupt.unshift(x);
      var best = null;
      Object.keys(x.vor).forEach(function (id) {
        var V = gNachId[id];
        if (V.stufe !== x.stufe - 1) return;
        if (!best || x.vor[id] > x.vor[best.id]) best = V;
      });
      x = best;
    }
    if (!haupt.length) haupt = gliste.slice(0, 1);
    var inHaupt = {};
    haupt.forEach(function (G, i) { inHaupt[G.id] = true; G.linienNr = i; });
    var abzweige = gliste.filter(function (G) { return !inHaupt[G.id]; });
    abzweige.forEach(function (G) {
      var eltern = null;
      Object.keys(G.vor).forEach(function (id) {
        var V = gNachId[id];
        if (!inHaupt[V.id]) return;
        if (!eltern || G.vor[id] > G.vor[eltern.id] ||
            (G.vor[id] === G.vor[eltern.id] && V.linienNr > eltern.linienNr)) eltern = V;
      });
      G.eltern = eltern;
    });

    return { themen: themen, nachId: nachId, gebiete: gliste, gNachId: gNachId, haupt: haupt, abzweige: abzweige };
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
    var gebiet = null;       /* Gebiet im Linienverlauf */
    var ziel = null;         /* gewähltes Thema (Route) */
    var vor = null, nach = null;
    var gestartet = false;   /* erst danach die Adresse anpassen */

    function gebietsOrdnung(G) {
      return G.linienNr !== undefined ? G.linienNr : 100 + G.nr;
    }
    function zaehleKann(liste) {
      var n = 0;
      liste.forEach(function (th) { if (kann[th.id]) n++; });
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
    var tafelKopf = el("div", "netz-kopf");
    tafelKopf.append(el("p", "netz-titel", "Liniennetz"),
      el("p", "netz-hinweis", "Jede Station ist ein Fachgebiet. Die Linie führt von den Grundlagen bis in die moderne Physik."));
    var netz = el("div", "netz");
    var netzSvg = svgEl("svg", { "class": "netz-svg", "aria-hidden": "true" });
    netz.append(netzSvg);
    tafel.append(tafelKopf, netz);

    d.gebiete.forEach(function (G) {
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
      G.ring = svgEl("circle", { "class": "station-ring", r: 27 });
      G.ringGrund = svgEl("circle", { "class": "station-ring-grund", r: 27 });
      netz.append(b);
    });
    var linie = svgEl("path", { "class": "netz-linie" });
    var linieGrund = svgEl("path", { "class": "netz-linie-grund" });
    var abTrenn = svgEl("path", { "class": "netz-trenn" });
    netzSvg.append(linieGrund, linie, abTrenn);
    d.gebiete.forEach(function (G) { netzSvg.append(G.ringGrund, G.ring); });
    var abTitel = el("p", "netz-ab-titel", "Abzweige");
    netz.append(abTitel);

    function legeNetz() {
      var W = netz.clientWidth;
      var N = d.haupt.length;
      var senkrecht = W < 620;
      netz.classList.toggle("senkrecht", senkrecht);
      var pos = [], dpfad = "", hoehe;
      if (senkrecht) {
        var dy = 74, x0 = 30, y0 = 34;
        d.haupt.forEach(function (G, i) { pos.push({ x: x0, y: y0 + i * dy }); });
        dpfad = "M" + x0 + " " + y0 + "V" + (y0 + (N - 1) * dy);
        var yAb = y0 + (N - 1) * dy + 70;
        abTitel.style.left = "0px";
        abTitel.style.top = yAb + "px";
        d.abzweige.forEach(function (G, i) { G.xy = { x: x0, y: yAb + 50 + i * dy }; });
        hoehe = d.abzweige.length ? yAb + 50 + (d.abzweige.length - 1) * dy + 40 : y0 + (N - 1) * dy + 44;
        abTrenn.setAttribute("d", d.abzweige.length ? "M0 " + (yAb - 14) + "H" + W : "");
      } else {
        var r = 80, pad = r + 14, innen = W - 2 * pad;
        var proZeile = Math.max(2, Math.floor(innen / 124) + 1);
        var zeilen = Math.ceil(N / proZeile);
        proZeile = Math.ceil(N / zeilen);
        var dx = proZeile > 1 ? innen / (proZeile - 1) : 0;
        var top = 36, zh = 2 * r;
        d.haupt.forEach(function (G, i) {
          var z = Math.floor(i / proZeile), s = i % proZeile;
          if (z % 2) s = proZeile - 1 - s;
          pos.push({ x: pad + s * dx, y: top + z * zh, z: z });
        });
        pos.forEach(function (p, i) {
          if (i === 0) { dpfad = "M" + p.x + " " + p.y; return; }
          var q = pos[i - 1];
          if (p.z !== q.z) {
            /* Kehre: Halbkreis außen an der Seite */
            dpfad += "A" + r + " " + r + " 0 0 " + (q.z % 2 ? 0 : 1) + " " + q.x + " " + (q.y + zh);
            if (p.x !== q.x) dpfad += "L" + p.x + " " + p.y;
          } else {
            dpfad += "L" + p.x + " " + p.y;
          }
        });
        var yLetzt = top + (zeilen - 1) * zh;
        var yAb2 = yLetzt + 128;
        abTitel.style.left = "0px";
        abTitel.style.top = (yAb2 - 6) + "px";
        var dxAb = Math.min(190, innen / Math.max(1, d.abzweige.length));
        d.abzweige.forEach(function (G, i) { G.xy = { x: pad + i * dxAb, y: yAb2 + 52 }; });
        hoehe = d.abzweige.length ? yAb2 + 52 + 124 : yLetzt + 110;
        abTrenn.setAttribute("d", d.abzweige.length ? "M0 " + (yAb2 - 16) + "H" + W : "");
      }
      abTitel.hidden = !d.abzweige.length;
      d.haupt.forEach(function (G, i) { G.xy = pos[i]; });
      netz.style.height = hoehe + "px";
      netzSvg.setAttribute("width", W);
      netzSvg.setAttribute("height", hoehe);
      netzSvg.setAttribute("viewBox", "0 0 " + W + " " + hoehe);
      linie.setAttribute("d", dpfad);
      linieGrund.setAttribute("d", dpfad);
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
      k.setAttribute("aria-pressed", String(!!kann[th.id]));
      k.setAttribute("aria-label", "„" + kurz(th.t.titel) + "“ kann ich");
      k.title = kann[th.id] ? "Abgehakt. Nochmal klicken zum Entfernen" : "Als „kann ich“ abhaken";
      k.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      k.addEventListener("click", function (ev) {
        ev.stopPropagation();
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
      kt.append(el("p", "verlauf-ober", G.linienNr !== undefined ?
        "Station " + (G.linienNr + 1) + " von " + d.haupt.length : "Abzweig"));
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
      var i = d.haupt.indexOf(G);
      function nachbar(H, text, klasse) {
        var b = el("button", "verlauf-nachbar " + klasse, text);
        b.type = "button";
        b.title = H.g.name;
        b.addEventListener("click", function () { zeigeGebiet(H, false); });
        return b;
      }
      if (i > 0) nav.append(nachbar(d.haupt[i - 1], "‹ " + kurzName(d.haupt[i - 1]), "zurueck"));
      if (i >= 0 && i < d.haupt.length - 1) nav.append(nachbar(d.haupt[i + 1], kurzName(d.haupt[i + 1]) + " ›", "weiter"));
      if (i < 0 && G.eltern) nav.append(nachbar(G.eltern, "‹ " + kurzName(G.eltern), "zurueck"));
      kopf.append(nav);
      verlauf.append(kopf);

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
        var weiterIn = {};
        th.danach.forEach(function (x) { if (x.G !== G) weiterIn[x.G.id] = x.G; });
        var wk = Object.keys(weiterIn);
        if (fremd.length || wk.length) {
          var um = el("div", "halt-umstieg");
          fremd.forEach(function (p) {
            var c = el("button", "umstieg-chip");
            c.type = "button";
            c.title = "Umstieg: „" + p.t.titel + "“ (" + p.G.g.name + ")";
            c.append(S.iconElement(p.G.id), el("span", null, kurz(p.t.titel)));
            c.addEventListener("click", function () { springeZu(p); });
            um.append(c);
          });
          if (wk.length) {
            var w = el("span", "halt-weiter", "weiter in ");
            wk.forEach(function (id, j) {
              var H = weiterIn[id];
              var b = el("button", "halt-weiter-link", kurzName(H));
              b.type = "button";
              b.title = H.g.name;
              b.addEventListener("click", function () { zeigeGebiet(H, false); });
              if (j) w.append(", ");
              w.append(b);
            });
            um.append(w);
          }
          inhalt.append(um);
        }
        var oeffnen = themaLink(th, "lesen");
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
      vor = th ? huelle(th, "braucht") : null;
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
        x.halt.classList.toggle("kann", !!kann[x.id]);
        x.haltKann.setAttribute("aria-pressed", String(!!kann[x.id]));
      });
      boegen.forEach(function (b) {
        var v = !!(vor && (b.nach === ziel || vor.menge[b.nach.id]) && vor.menge[b.von.id]);
        var n = !!(nach && (b.von === ziel || nach.menge[b.von.id]) && nach.menge[b.nach.id]);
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
      li.classList.toggle("kann", !!kann[th.id]);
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

    function baueRoute() {
      route.textContent = "";
      if (!ziel) {
        var gesamt = d.themen.length, k = zaehleKann(d.themen);
        route.append(el("p", "route-ober", "Dein Stand"));
        route.append(el("h3", "route-titel", k ? k + " von " + gesamt + " Themen abgehakt" : "Noch nichts abgehakt"));
        route.append(fortschritt(k, gesamt, k ? "" : "Hake ab, was du schon kannst. Das bleibt in diesem Browser gespeichert."));

        var moeglich = d.themen.filter(function (th) {
          return !kann[th.id] && th.braucht.every(function (p) { return kann[p.id]; });
        });
        var mitVor = moeglich.filter(function (th) { return th.braucht.length; });
        var liste = (k && mitVor.length ? mitVor : moeglich)
          .sort(function (a, b) { return (a.tiefe - b.tiefe) || (gebietsOrdnung(a.G) - gebietsOrdnung(b.G)) || (a.nr - b.nr); })
          .slice(0, 7);
        route.append(el("p", "route-abschnitt", k ? "Als Nächstes möglich" : "Hier kannst du ohne Vorwissen einsteigen"));
        var ul = el("ul", "route-liste");
        liste.forEach(function (th) { ul.append(routeZeile(th)); });
        route.append(ul);
        route.append(el("p", "route-tipp",
          "Tipp: Klick in der Linie auf ein Thema oder such oben dein Ziel. Dann zeigt dir die Karte den ganzen Weg dorthin."));
        if (k) {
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
      if (!liste.length) {
        route.append(el("p", "route-abschnitt", "Vorher"));
        route.append(el("p", "route-leer", "Nichts. Hier kannst du direkt einsteigen."));
      } else {
        var k2 = zaehleKann(liste);
        route.append(fortschritt(k2, liste.length,
          liste.length + (liste.length === 1 ? " Thema" : " Themen") + " vorher, " +
          (k2 === liste.length ? "alle abgehakt. Du bist bereit!" : k2 + " davon kannst du schon")));
        var weg2 = el("ol", "route-weg");
        gruppiere(liste).forEach(function (gr) {
          var li = el("li", "route-gruppe");
          var gk = el("button", "route-gruppe-kopf");
          gk.type = "button";
          gk.append(S.iconElement(gr.G.id), el("span", null, gr.G.g.name),
            el("span", "route-gruppe-zahl", zaehleKann(gr.themen) + "/" + gr.themen.length));
          gk.addEventListener("click", function () { zeigeGebiet(gr.G, true); });
          var ul = el("ul", "route-liste");
          gr.themen.forEach(function (x) { ul.append(routeZeile(x)); });
          li.append(gk, ul);
          weg2.append(li);
        });
        route.append(el("p", "route-abschnitt", "Dein Weg dorthin"));
        route.append(weg2);
      }

      route.append(el("p", "route-abschnitt danach", "Danach geht es weiter mit"));
      if (!th.danach.length) {
        route.append(el("p", "route-leer", "Bisher noch nichts. Die Karte wächst mit jedem neuen Thema."));
      } else {
        var ul2 = el("ul", "route-liste danach");
        th.danach.slice().sort(function (a, b) { return (gebietsOrdnung(a.G) - gebietsOrdnung(b.G)) || (a.nr - b.nr); })
          .forEach(function (x) { ul2.append(routeZeile(x)); });
        route.append(ul2);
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
    var startEinstieg = null;
    SITE.zweige.forEach(function (z) {
      if (!startEinstieg && z.einstieg && d.gNachId[z.einstieg.ziel]) startEinstieg = d.gNachId[z.einstieg.ziel];
    });
    zeigeGebiet(d.gNachId[start] || startEinstieg || d.haupt[0], false);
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
