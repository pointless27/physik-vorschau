/* =========================================================================
   MONDLANDUNG: TELEMETRIE-HUD (Overlay am unteren Bildrand, HTML + SVG)
   =========================================================================
   Schlankes 2D-Overlay über dem 3D-Bild, kein Cockpit-Innenraum. Alles ist
   HTML-Text und SVG, also in jeder Größe scharf (kein Canvas-Text).
   Aussehen: css/teile/universum.css, Abschnitt „Telemetrie-HUD“ (.lhud-*).

   Aufbau: Statusleiste oben, darunter fünf Module
     Neigung    FDAI-Horizontkugel + Gradzahl
     Höhe       Meter + senkrechte Skala
     Sinken     m/s + Skala mit Sicherheitsbereich + Pfeil
     Seitwärts  m/s + Radar-Fadenkreuz mit Punkt (zeigt, wohin man treibt)
     Treibstoff Sekunden Schub + Bogen mit Zeiger + Prozent

   Benutzung (der Name der Funktion und ihrer Felder ist ein Wunsch des
   Betreibers vom 2026-12-30, deshalb hier ausnahmsweise englisch):

     var hud = LandeHud.baue(behaelter);          // einmal
     updateLanderHud({                             // in jedem Bild
       altitude: 12.4,          // m über dem Boden
       verticalSpeed: -1.4,     // m/s nach oben (negativ = die Fähre sinkt)
       lateralSpeed: 0.3,       // m/s seitwärts (Betrag)
       tiltDeg: 3.0,            // Neigung gegen die Senkrechte in Grad
       fuelSeconds: 29,         // Treibstoff reicht für so viele Sekunden Schub
       fuelPercent: 65,         // Tankfüllung in Prozent
       autopilotActive: true,
       braking: true,           // Triebwerk brennt
       // freiwillig:
       rollDeg: 0, pitchDeg: 0, // für die Horizontkugel (sonst steht sie auf tiltDeg als Rollen)
       driftX: 0.3, driftY: 0,  // Drift im Bild: nach rechts, nach vorn (sonst Punkt nach rechts)
       throttlePercent: 60,     // eingestellte Schubstufe
       title: "Erste Landung",  // Name des Flugs (ohne Autopilot links in der Statusleiste)
       hint: "…"                // ein Satz Hilfe, steht rechts in der Statusleiste
     });

   Farblogik (SCHWELLEN, änderbar über hud.schwellen):
     grün = sicher, amber = Warnung, rot = kritisch
     Sinken     bis 1,5 m/s grün, bis 2,5 amber, darüber rot
     Seitwärts  bis 0,75 m/s grün, bis 1,5 amber, darüber rot
     Neigung    bis 4° grün, bis 8° amber, darüber rot
     Treibstoff ab 20 s grün, ab 10 s amber, darunter rot
   ========================================================================= */
(function (global) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function h(tag, klasse, text, eltern) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    if (eltern) eltern.appendChild(e);
    return e;
  }
  function s(tag, attr, eltern, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attr) e.setAttribute(k, attr[k]);
    if (text !== undefined) e.textContent = text;
    if (eltern) eltern.appendChild(e);
    return e;
  }
  function klemme(v, a, b) { return v < a ? a : v > b ? b : v; }
  function zahl(v, n) { return v.toFixed(n).replace(".", ",").replace("-", "−"); }
  var nr = 0;

  function baue(eltern) {
    var SCHWELLEN = { sink: [1.5, 2.5], seit: [0.75, 1.5], neig: [4, 8], tank: [20, 10] };
    function stufe(v, grenzen) { return v <= grenzen[0] ? "gut" : v <= grenzen[1] ? "warn" : "krit"; }
    function stufeTank(sek) { return sek >= SCHWELLEN.tank[0] ? "gut" : sek >= SCHWELLEN.tank[1] ? "warn" : "krit"; }

    var hud = h("div", "lhud", null, eltern);
    hud.setAttribute("role", "group"); hud.setAttribute("aria-label", "Anzeigen der Fähre");

    /* ----- Statusleiste ----- */
    var status = h("div", "lhud-status", null, hud);
    var stAuto = h("span", "lhud-status-auto", "", status);
    h("span", "lhud-status-punkt", "•", status);
    var stSchub = h("span", "lhud-status-schub", "", status);
    var stHilfe = h("span", "lhud-status-hilfe", "", status);

    /* ----- Module ----- */
    var reihe = h("div", "lhud-module", null, hud);
    function modul(klasse, name, einheit) {
      var m = h("div", "lhud-modul " + klasse, null, reihe);
      h("span", "lhud-name", name, m);
      var links = h("div", "lhud-links", null, m), wert = h("div", "lhud-wert", null, links);
      var b = h("b", "", "0", wert); h("i", "", einheit, wert);
      var zusatz = h("span", "lhud-zusatz", "", links), bild = h("div", "lhud-bild", null, m);
      return { el: m, zahl: b, zusatz: zusatz, bild: bild, links: links };
    }
    var M = { neig: modul("lhud-neig", "Neigung", "°"), hoehe: modul("lhud-hoehe", "Höhe", "m"), sink: modul("lhud-sink", "Sinken", "m/s"),
              seit: modul("lhud-seit", "Seitwärts", "m/s"), tank: modul("lhud-tank", "Treibstoff", "s") };

    /* --- Neigung: FDAI-Horizontkugel. Die innere Gruppe dreht (Rollen) und wandert (Nicken). --- */
    var id = "lhud-kugel-" + (++nr), GRAD = 1.15;   // Einheiten je Grad Nicken
    var fd = s("svg", { viewBox: "0 0 100 100", "class": "lhud-fdai", "aria-hidden": "true" }, M.neig.bild);
    var defs = s("defs", {}, fd), clip = s("clipPath", { id: id }, defs);
    s("circle", { cx: 50, cy: 50, r: 39 }, clip);
    var glanz = s("radialGradient", { id: id + "-g", cx: "35%", cy: "28%", r: "75%" }, defs);
    s("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": "0.28" }, glanz);
    s("stop", { offset: "0.5", "stop-color": "#fff", "stop-opacity": "0" }, glanz);
    s("stop", { offset: "1", "stop-color": "#000", "stop-opacity": "0.5" }, glanz);
    var kugelClip = s("g", { "clip-path": "url(#" + id + ")" }, fd), kugel = s("g", {}, kugelClip);
    s("rect", { x: -150, y: -250, width: 400, height: 300, "class": "lhud-fdai-himmel" }, kugel);
    s("rect", { x: -150, y: 50, width: 400, height: 300, "class": "lhud-fdai-boden" }, kugel);
    s("line", { x1: -150, y1: 50, x2: 250, y2: 50, "class": "lhud-fdai-horizont" }, kugel);
    for (var d = -60; d <= 60; d += 5) {
      if (d === 0) continue;
      var y = 50 - d * GRAD, lang = d % 10 === 0 ? 11 : 5;
      s("line", { x1: 50 - lang, y1: y, x2: 50 + lang, y2: y, "class": "lhud-fdai-leiter" }, kugel);
      if (d % 10 === 0) {
        s("text", { x: 50 - lang - 3, y: y, "class": "lhud-fdai-zahl", "text-anchor": "end", "dominant-baseline": "central" }, kugel, String(Math.abs(d)));
        s("text", { x: 50 + lang + 3, y: y, "class": "lhud-fdai-zahl", "text-anchor": "start", "dominant-baseline": "central" }, kugel, String(Math.abs(d)));
      }
    }
    s("circle", { cx: 50, cy: 50, r: 39, fill: "url(#" + id + "-g)" }, fd);
    s("circle", { cx: 50, cy: 50, r: 39.6, "class": "lhud-fdai-ring" }, fd);
    [-60, -30, -20, -10, 10, 20, 30, 60].forEach(function (w) {
      var a = (w - 90) * Math.PI / 180, r1 = 41.5, r2 = Math.abs(w) % 30 === 0 ? 46.5 : 44.5;
      s("line", { x1: 50 + Math.cos(a) * r1, y1: 50 + Math.sin(a) * r1, x2: 50 + Math.cos(a) * r2, y2: 50 + Math.sin(a) * r2, "class": "lhud-fdai-marke" }, fd);
    });
    s("path", { d: "M50 9.5 L46.4 3 L53.6 3 Z", "class": "lhud-fdai-oben" }, fd);
    var rollZeiger = s("path", { d: "M50 12 L47.2 17.5 L52.8 17.5 Z", "class": "lhud-fdai-zeiger" }, fd);
    s("path", { d: "M27 50 H41 L45 54 M73 50 H59 L55 54", "class": "lhud-fdai-flieger" }, fd);
    s("circle", { cx: 50, cy: 50, r: 2, "class": "lhud-fdai-mitte" }, fd);

    /* --- Höhe: senkrechte Skala (Wurzel-Skala bis 150 m, damit die letzten Meter gut aufgelöst sind) --- */
    var H_VOLL = 150, SK_O = 8, SK_U = 92;
    function hoeheY(m) { return SK_U - (SK_U - SK_O) * Math.sqrt(klemme(m / H_VOLL, 0, 1)); }
    var sh = s("svg", { viewBox: "0 0 64 100", "class": "lhud-skala", "aria-hidden": "true" }, M.hoehe.bild);
    s("rect", { x: 30, y: SK_O, width: 10, height: SK_U - SK_O, rx: 2.5, "class": "lhud-skala-bahn" }, sh);
    var hoeheFuell = s("rect", { x: 31.5, y: SK_U, width: 7, height: 0, rx: 1.5, "class": "lhud-skala-fuell" }, sh);
    [0, 5, 10, 25, 50, 100, 150].forEach(function (m) {
      var yy = hoeheY(m);
      s("line", { x1: 22, y1: yy, x2: 28, y2: yy, "class": "lhud-skala-strich" }, sh);
      if (m !== 5) s("text", { x: 19, y: yy, "class": "lhud-skala-zahl", "text-anchor": "end", "dominant-baseline": "central" }, sh, String(m));
    });
    var hoeheZeiger = s("path", { d: "M43 0 L52 -5 L52 5 Z", "class": "lhud-skala-zeiger" }, sh);

    /* --- Sinken: Skala 0 bis 9 m/s mit grünem, gelbem und rotem Bereich, dazu ein Pfeil --- */
    var S_VOLL = 9;
    function sinkY(v) { return SK_O + (SK_U - SK_O) * klemme(v / S_VOLL, 0, 1); }
    var ss = s("svg", { viewBox: "0 0 84 100", "class": "lhud-skala lhud-skala-sink", "aria-hidden": "true" }, M.sink.bild);
    var sinkPfeil = s("g", { "class": "lhud-pfeil" }, ss);
    var pfeilLinie = s("line", { x1: 12, y1: 14, x2: 12, y2: 40 }, sinkPfeil), pfeilSpitze = s("path", { d: "M12 0 L6.5 -9 L17.5 -9 Z" }, sinkPfeil);
    s("rect", { x: 50, y: SK_O, width: 10, height: SK_U - SK_O, rx: 2.5, "class": "lhud-skala-bahn" }, ss);
    var zoneGut = s("rect", { x: 51.5, width: 7, "class": "lhud-zone-gut" }, ss), zoneWarn = s("rect", { x: 51.5, width: 7, "class": "lhud-zone-warn" }, ss),
        zoneKrit = s("rect", { x: 51.5, width: 7, "class": "lhud-zone-krit" }, ss);
    for (var v = 0; v <= S_VOLL; v++) {
      var ys = sinkY(v);
      s("line", { x1: v % 3 === 0 ? 41 : 44, y1: ys, x2: 48, y2: ys, "class": "lhud-skala-strich" }, ss);
      if (v % 3 === 0) s("text", { x: 38, y: ys, "class": "lhud-skala-zahl", "text-anchor": "end", "dominant-baseline": "central" }, ss, String(v));
    }
    var sinkZeiger = s("path", { d: "M63 0 L72 -5 L72 5 Z M47 -1.2 H63 V1.2 H47 Z", "class": "lhud-skala-zeiger" }, ss);
    function setzeZonen() {
      var y0 = SK_O, y1 = sinkY(SCHWELLEN.sink[0]), y2 = sinkY(SCHWELLEN.sink[1]);
      zoneGut.setAttribute("y", y0 + 1.5); zoneGut.setAttribute("height", y1 - y0 - 1.5);
      zoneWarn.setAttribute("y", y1); zoneWarn.setAttribute("height", y2 - y1);
      zoneKrit.setAttribute("y", y2); zoneKrit.setAttribute("height", SK_U - y2 - 1.5);
    }
    setzeZonen();

    /* --- Seitwärts: Radar-Fadenkreuz, der grüne Ring ist die Grenze fürs Aufsetzen --- */
    var D_VOLL = 6, R_RADAR = 38;
    function driftR(v) { return R_RADAR * Math.sqrt(klemme(v / D_VOLL, 0, 1)); }
    var sr = s("svg", { viewBox: "0 0 100 100", "class": "lhud-radar", "aria-hidden": "true" }, M.seit.bild);
    s("circle", { cx: 50, cy: 50, r: R_RADAR, "class": "lhud-radar-grund" }, sr);
    [1, 0.66, 0.33].forEach(function (f) { s("circle", { cx: 50, cy: 50, r: R_RADAR * f, "class": "lhud-radar-ring" }, sr); });
    s("path", { d: "M6 50 H94 M50 6 V94", "class": "lhud-radar-kreuz" }, sr);
    s("path", { d: "M23 23 L77 77 M23 77 L77 23", "class": "lhud-radar-schraeg" }, sr);
    [[6, 50], [94, 50], [50, 6], [50, 94]].forEach(function (q) { s("circle", { cx: q[0], cy: q[1], r: 1.6, "class": "lhud-radar-knopf" }, sr); });
    var radarGrenze = s("circle", { cx: 50, cy: 50, r: driftR(SCHWELLEN.seit[1]), "class": "lhud-radar-grenze" }, sr);
    var radarLinie = s("line", { x1: 50, y1: 50, x2: 50, y2: 50, "class": "lhud-radar-linie" }, sr);
    var radarPunkt = s("circle", { cx: 50, cy: 50, r: 4.2, "class": "lhud-radar-punkt" }, sr);
    s("circle", { cx: 50, cy: 50, r: 1.2, "class": "lhud-radar-mitte" }, sr);

    /* --- Treibstoff: Bogen aus Segmenten mit Zeiger, darunter Balken und Prozent --- */
    var SEG = 24, A0 = Math.PI * 1.06, A1 = Math.PI * 1.94, RA = 44, RI = 33, CX = 50, CY = 54;
    var st = s("svg", { viewBox: "0 0 100 62", "class": "lhud-bogen", "aria-hidden": "true" }, M.tank.bild), segmente = [];
    function pol(r, a) { return (CX + Math.cos(a) * r).toFixed(2) + " " + (CY + Math.sin(a) * r).toFixed(2); }
    for (var k = 0; k < SEG; k++) {
      var a = A0 + (A1 - A0) * k / SEG, b = A0 + (A1 - A0) * (k + 0.7) / SEG, f = k / SEG;
      segmente.push(s("path", { d: "M" + pol(RA, a) + " A" + RA + " " + RA + " 0 0 1 " + pol(RA, b) + " L" + pol(RI, b) + " A" + RI + " " + RI + " 0 0 0 " + pol(RI, a) + " Z",
        "class": "lhud-seg " + (f < 0.17 ? "lhud-seg-krit" : f < 0.36 ? "lhud-seg-warn" : "lhud-seg-gut") }, st));
    }
    s("text", { x: 7, y: 61, "class": "lhud-skala-zahl" }, st, "0");
    s("text", { x: 93, y: 61, "class": "lhud-skala-zahl", "text-anchor": "end" }, st, "100");
    var nadel = s("line", { x1: CX, y1: CY, x2: CX, y2: CY - RI + 4, "class": "lhud-nadel" }, st);
    s("circle", { cx: CX, cy: CY, r: 3, "class": "lhud-nadel-achse" }, st);
    var tankZeile = h("div", "lhud-tank-zeile", null, M.tank.links), tankBalken = h("span", "lhud-balken", null, tankZeile), tankFuell = h("span", "lhud-balken-fuell", null, tankBalken);
    var tankProzent = h("span", "lhud-prozent", "", tankZeile);

    /* ----- Werte setzen. Text und Klassen werden nur angefasst, wenn sie sich ändern. ----- */
    var alt = {};
    function text(el, name, t) { if (alt[name] !== t) { alt[name] = t; el.textContent = t; } }
    function zustand(m, name, st) { if (alt[name] !== st) { alt[name] = st; m.el.setAttribute("data-zustand", st); } }
    function wert(v, ersatz) { return typeof v === "number" && isFinite(v) ? v : ersatz; }

    function update(d) {
      d = d || {};
      var hoehe = Math.max(0, wert(d.altitude, 0)), sink = -wert(d.verticalSpeed, 0), seit = Math.abs(wert(d.lateralSpeed, 0));
      var neig = Math.abs(wert(d.tiltDeg, 0)), sek = Math.max(0, wert(d.fuelSeconds, 0)), proz = klemme(wert(d.fuelPercent, 0), 0, 100);
      var roll = wert(d.rollDeg, wert(d.tiltDeg, 0)), nick = wert(d.pitchDeg, 0);

      /* Statusleiste */
      text(stAuto, "auto", d.autopilotActive ? "Autopilot fliegt" : (d.title || "Handsteuerung"));
      text(stSchub, "schub", d.braking ? (d.autopilotActive ? "Schub an: Er bremst" : "Schub an") : (d.autopilotActive ? "Schub aus: Er lässt fallen" : "Schub aus"));
      if (alt.brennt !== !!d.braking) { alt.brennt = !!d.braking; stSchub.classList.toggle("an", alt.brennt); }
      var hilfe = d.hint || "";
      if (alt.hilfe !== hilfe) { alt.hilfe = hilfe; stHilfe.textContent = hilfe; stHilfe.hidden = !hilfe; }

      /* Neigung */
      text(M.neig.zahl, "neig", zahl(neig, 1));
      var zn = stufe(neig, SCHWELLEN.neig); zustand(M.neig, "zNeig", zn);
      text(M.neig.zusatz, "neigT", zn === "gut" ? "aufrecht" : zn === "warn" ? "leicht schief" : "zu schief");
      kugel.setAttribute("transform", "rotate(" + (-roll).toFixed(2) + " 50 50) translate(0 " + (-klemme(nick, -50, 50) * GRAD).toFixed(2) + ")");
      rollZeiger.setAttribute("transform", "rotate(" + (-roll).toFixed(2) + " 50 50)");

      /* Höhe */
      text(M.hoehe.zahl, "hoehe", zahl(hoehe, hoehe < 20 ? 1 : 0));
      text(M.hoehe.zusatz, "hoeheT", hoehe < 0.05 ? "aufgesetzt" : "über dem Boden");
      var yh = hoeheY(hoehe);
      hoeheFuell.setAttribute("y", yh.toFixed(2)); hoeheFuell.setAttribute("height", Math.max(0, SK_U - 1.5 - yh).toFixed(2));
      hoeheZeiger.setAttribute("transform", "translate(0 " + yh.toFixed(2) + ")");

      /* Sinken */
      text(M.sink.zahl, "sink", zahl(sink, 1));
      var zs = sink < 0 ? "gut" : stufe(sink, SCHWELLEN.sink); zustand(M.sink, "zSink", zs);
      text(M.sink.zusatz, "sinkT", sink < -0.05 ? "du steigst" : zs === "gut" ? "sicher" : zs === "warn" ? "noch bremsen" : "zu schnell");
      sinkZeiger.setAttribute("transform", "translate(0 " + sinkY(sink).toFixed(2) + ")");
      var lang = sink > 0.1 ? klemme(16 + sink * 7, 16, 76) : 0;
      sinkPfeil.setAttribute("visibility", lang ? "visible" : "hidden");
      if (lang) { pfeilLinie.setAttribute("y2", (14 + lang - 8).toFixed(1)); pfeilSpitze.setAttribute("transform", "translate(0 " + (14 + lang).toFixed(1) + ")"); }

      /* Seitwärts */
      text(M.seit.zahl, "seit", zahl(seit, 1));
      var zd = stufe(seit, SCHWELLEN.seit); zustand(M.seit, "zSeit", zd);
      text(M.seit.zusatz, "seitT", zd === "gut" ? "kaum Drift" : zd === "warn" ? "Drift bremsen" : "zu viel Drift");
      var dx = wert(d.driftX, seit), dy = wert(d.driftY, 0), betrag = Math.hypot(dx, dy), r = betrag > 1e-3 ? driftR(seit) / betrag : 0;
      var px = 50 + dx * r, py = 50 - dy * r;
      radarPunkt.setAttribute("cx", px.toFixed(2)); radarPunkt.setAttribute("cy", py.toFixed(2));
      radarLinie.setAttribute("x2", px.toFixed(2)); radarLinie.setAttribute("y2", py.toFixed(2));

      /* Treibstoff */
      text(M.tank.zahl, "sek", zahl(sek, 0));
      var zt = stufeTank(sek); zustand(M.tank, "zTank", zt);
      var schubstufe = wert(d.throttlePercent, NaN);
      text(M.tank.zusatz, "tankT", sek <= 0 ? "Tank leer" : isFinite(schubstufe) ? "Schub " + Math.round(schubstufe) + " %" : "");
      text(tankProzent, "proz", Math.round(proz) + " %");
      var an = Math.round(proz / 100 * SEG);
      if (alt.segmente !== an) { alt.segmente = an; for (var i = 0; i < SEG; i++) segmente[i].classList.toggle("an", i < an); }
      var breit = proz.toFixed(1) + "%";
      if (alt.breit !== breit) { alt.breit = breit; tankFuell.style.width = breit; }
      nadel.setAttribute("transform", "rotate(" + ((A0 + (A1 - A0) * proz / 100) * 180 / Math.PI + 90).toFixed(2) + " " + CX + " " + CY + ")");
    }

    var api = { el: hud, update: update, schwellen: SCHWELLEN, neuZeichnen: function () { setzeZonen(); radarGrenze.setAttribute("r", driftR(SCHWELLEN.seit[1])); } };
    update({});
    return api;
  }

  var letztes = null;
  global.LandeHud = { baue: function (eltern) { letztes = baue(eltern); return letztes; } };
  /* die gewünschte Aufruf-Form: setzt die Werte des zuletzt gebauten HUD */
  global.updateLanderHud = function (werte) { if (letztes) letztes.update(werte); };
})(window);
