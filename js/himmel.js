/* ==========================================================================
   HIMMEL HEUTE ABEND, TEIL 3: DIE SEITE UM DIE KARTE (themen/himmel-heute.html)
   ==========================================================================
   Gerechnet wird in js/himmel-rechnung.js, die Himmelskarte zum Umschauen
   steht in js/himmel-karte.js. Hier entsteht alles drumherum:
     1. Orte und kleine Helfer für deutsche Texte
     2. Mondbild (auch für die kleinen Phasenbilder)
     3. Verbindung zur Himmelskarte
     4. Texte: Kurzfassung, Mond, Planeten, Sternschnuppen, Termine
     5. Bedienung: Ort, eigener Standort, Kalender

   Eine „Nacht“ geht von Mittag bis zum nächsten Mittag. Wer nach
   Mitternacht schaut, sieht also noch die Nacht des Vortags.
   Gespeichert werden der Ort (localStorage „himmel-ort“, beim eigenen
   Standort auch „himmel-standort“) und die Ansicht („himmel-ansicht“).
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var R = window.HimmelRechnung, el = window.Seite.el, ROOT = window.Seite.ROOT;
  var canvas = document.getElementById("hi-bild");
  if (!canvas || !R || !window.HIMMEL_KATALOG || !window.HimmelKarte) return;
  var RAD = Math.PI / 180, STUNDE = 3600000;
  var wenigBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }

  /* ================================================= 1. Orte und Helfer */
  var ORTE = [["Aachen", 50.78, 6.08], ["Augsburg", 48.37, 10.90], ["Basel", 47.56, 7.59], ["Berlin", 52.52, 13.40], ["Bern", 46.95, 7.45],
    ["Bielefeld", 52.02, 8.53], ["Bremen", 53.08, 8.80], ["Dortmund", 51.51, 7.47], ["Dresden", 51.05, 13.74], ["Düsseldorf", 51.23, 6.78],
    ["Erfurt", 50.98, 11.03], ["Essen", 51.46, 7.01], ["Flensburg", 54.78, 9.44], ["Frankfurt am Main", 50.11, 8.68], ["Freiburg", 48.00, 7.85],
    ["Göttingen", 51.53, 9.93], ["Graz", 47.07, 15.44], ["Hamburg", 53.55, 9.99], ["Hannover", 52.37, 9.73], ["Heidelberg", 49.40, 8.69],
    ["Innsbruck", 47.27, 11.39], ["Karlsruhe", 49.01, 8.40], ["Kassel", 51.31, 9.48], ["Kiel", 54.32, 10.14], ["Koblenz", 50.36, 7.59],
    ["Köln", 50.94, 6.96], ["Konstanz", 47.66, 9.18], ["Leipzig", 51.34, 12.37], ["Linz", 48.31, 14.29], ["Lübeck", 53.87, 10.69],
    ["Magdeburg", 52.13, 11.63], ["Mainz", 50.00, 8.27], ["München", 48.14, 11.58], ["Münster", 51.96, 7.63], ["Nürnberg", 49.45, 11.08],
    ["Osnabrück", 52.28, 8.05], ["Passau", 48.57, 13.46], ["Potsdam", 52.40, 13.06], ["Regensburg", 49.02, 12.10], ["Rostock", 54.09, 12.10],
    ["Saarbrücken", 49.23, 7.00], ["Salzburg", 47.81, 13.04], ["Stuttgart", 48.78, 9.18], ["Trier", 49.76, 6.64], ["Ulm", 48.40, 9.99],
    ["Wien", 48.21, 16.37], ["Würzburg", 49.79, 9.95], ["Zürich", 47.38, 8.54]]
    .map(function (o) { return { name: o[0], lat: o[1], lon: o[2], zone: "Europe/Berlin" }; });
  /* Zum Reisen: anderer Himmel, andere Uhrzeit */
  var WELT = [["Athen", 37.98, 23.73, "Europe/Athens"], ["Auckland", -36.85, 174.76, "Pacific/Auckland"], ["Honolulu", 21.31, -157.86, "Pacific/Honolulu"],
    ["Kairo", 30.04, 31.24, "Africa/Cairo"], ["Kapstadt", -33.92, 18.42, "Africa/Johannesburg"], ["Lissabon", 38.72, -9.14, "Europe/Lisbon"], ["London", 51.51, -0.13, "Europe/London"],
    ["Los Angeles", 34.05, -118.24, "America/Los_Angeles"], ["Madrid", 40.42, -3.70, "Europe/Madrid"], ["Mumbai", 19.08, 72.88, "Asia/Kolkata"], ["Nairobi", -1.29, 36.82, "Africa/Nairobi"],
    ["New York", 40.71, -74.01, "America/New_York"], ["Paris", 48.86, 2.35, "Europe/Paris"], ["Quito", -0.18, -78.47, "America/Guayaquil"], ["Reykjavík", 64.15, -21.94, "Atlantic/Reykjavik"],
    ["Rio de Janeiro", -22.91, -43.17, "America/Sao_Paulo"], ["Rom", 41.90, 12.50, "Europe/Rome"], ["Singapur", 1.35, 103.82, "Asia/Singapore"], ["Sydney", -33.87, 151.21, "Australia/Sydney"],
    ["Tokio", 35.68, 139.69, "Asia/Tokyo"], ["Tromsø", 69.65, 18.96, "Europe/Oslo"]]
    .map(function (o) { return { name: o[0], lat: o[1], lon: o[2], zone: o[3], welt: true }; });
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  var TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var RICHTUNG = ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"];
  var NAME = { mond: "Mond", merkur: "Merkur", venus: "Venus", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptun: "Neptun", sonne: "Sonne" };

  function zwei(x) { return (x < 10 ? "0" : "") + x; }
  function uhr(ms) { var o = R.ortszeit(ms); return zwei(o.std) + ":" + zwei(o.min); }
  function auf10(ms) { return Math.round(ms / 600000) * 600000; }
  function im(az) { return "im " + RICHTUNG[Math.round(R.rund(az) / 45) % 8]; }
  function wochentag(d) { return TAGE[new Date(Date.UTC(d.j, d.m - 1, d.t)).getUTCDay()]; }
  function datum(d) { return d.t + ". " + MONATE[d.m - 1]; }
  function plus(d, n) { var x = new Date(Date.UTC(d.j, d.m - 1, d.t + n)); return { j: x.getUTCFullYear(), m: x.getUTCMonth() + 1, t: x.getUTCDate() }; }
  function gleich(a, b) { return a.j === b.j && a.m === b.m && a.t === b.t; }
  function tageBis(a, b) { return Math.round((Date.UTC(b.j, b.m - 1, b.t) - Date.UTC(a.j, a.m - 1, a.t)) / R.TAG); }
  function nachtVom(d) {
    var e = plus(d, 1);
    return "Nacht vom " + d.t + "." + (d.m === e.m ? "" : " " + MONATE[d.m - 1]) + " auf den " + datum(e);
  }
  /* zu welcher Nacht gehört ein Zeitpunkt? */
  function nachtZu(ms) { var o = R.ortszeit(ms); return o.std < 12 ? plus(o, -1) : { j: o.j, m: o.m, t: o.t }; }
  function faeuste(h) {
    if (h < 3) return "direkt am Horizont";
    var n = Math.round(h / 5) / 2;                      // eine Faust am ausgestreckten Arm: 10°
    if (n <= 0.5) return "eine halbe Faust über dem Horizont";
    if (n === 1) return "eine Faust über dem Horizont";
    return String(n).replace(".5", "½").replace(/^0/, "") + " Fäuste über dem Horizont";
  }
  function inOrt() { return ort.mein ? "an deinem Standort" : "in " + ort.name; }
  function liste(teile) {
    return teile.length < 2 ? teile.join("") : teile.slice(0, -1).join(", ") + " und " + teile[teile.length - 1];
  }
  function abstandText(grad) {                           // Daumenbreite am ausgestreckten Arm: 2°
    if (grad < 1.2) return "weniger als eine Daumenbreite";
    var n = Math.round(grad / 2);
    return n <= 1 ? "etwa eine Daumenbreite" : "etwa " + ["", "", "zwei", "drei", "vier"][Math.min(n, 4)] + " Daumenbreiten";
  }

  /* ======================================================= 2. Mondbild */
  function mondLage(ms) {
    var m = R.stand("mond", ms, ort), s = R.stand("sonne", ms, ort);
    return { hell: R.phase(ms).hell, sonne: R.richtung(m.h, m.az, s.h, s.az), nord: R.richtung(m.h, m.az, ort.lat, 0), m: m };
  }

  /* ====================================== 3. Verbindung zur Himmelskarte */
  var ort, tag, n, sichten = {}, mondweg, stroeme = [], textUhr = null, textTag = null;
  var karte = window.HimmelKarte({
    woerter: { NAME: NAME, RICHTUNG: RICHTUNG, MONATE: MONATE, uhr: uhr, im: im, faeuste: faeuste, phasenName: phasenName,
      FRUEHESTENS: Date.UTC(1900, 0, 2), SPAETESTENS: Date.UTC(2049, 11, 30),
      jahr: function (ms) { return R.ortszeit(ms).j; },
      kurzTag: function (ms) { var o = R.ortszeit(ms); return wochentag(o).slice(0, 2) + ", " + o.t + "." + o.m + "." + (o.j !== R.ortszeit(Date.now()).j ? o.j : ""); },
      naechsterTag: function (ms) { var o = R.ortszeit(ms); return R.zeitpunkt(o.j, o.m, o.t + 1, o.std) + (o.min * 60 + o.sek) * 1000; } },
    mondDa: function () { zeichneMondKarte(); },
    /* Die Zeit ist über Mittag gelaufen: neue Nacht, Texte erst, wenn Ruhe ist */
    andereNacht: function (ms, unterwegs) { setzeTag(nachtZu(ms), unterwegs); },
    angehalten: function () { if (textTag && !gleich(textTag, tag)) schreibTexteBald(); }
  });
  function waehle(name, wann, hin) {
    karte.waehle(typeof name === "string" ? { t: "koerper", id: name } : { t: "strom", s: name }, { hin: true, zeit: wann, feld: 70 });
    if (hin) $("hi-buehne").scrollIntoView({ behavior: wenigBewegung ? "auto" : "smooth", block: "center" });
  }

  /* ========================================================= 4. Texte */
    function heuteNacht() {                                  // vor Sonnenaufgang gilt noch die letzte Nacht
    var jetzt = Date.now(), o = R.ortszeit(jetzt), d = { j: o.j, m: o.m, t: o.t };
    return o.std < 12 && R.stand("sonne", jetzt, ort).h < -0.3 ? plus(d, -1) : d;
  }
  function wannWort(d) {
    var x = tageBis(heuteNacht(), d);
    return x === 0 ? "heute" : x === 1 ? "morgen" : x > 1 && x < 7 ? "am " + wochentag(d) + ", " + datum(d) : "am " + datum(d) + (d.j !== heuteNacht().j ? " " + d.j : "");
  }

  function wannGenau(ms) {
    var o = R.ortszeit(ms), d = { j: o.j, m: o.m, t: o.t };
    return o.std < 4 ? "in der Nacht auf den " + datum(d) + (d.j !== heuteNacht().j ? " " + d.j : "") : wannWort(d);
  }

  function knopf(t, tun, name) {
    var b = el("button", "hi-knopf", t);
    b.type = "button"; b.addEventListener("click", tun);
    if (name) b.setAttribute("aria-label", t + ": " + name);
    return b;
  }

  function schreibKurz() {
    var ziel = $("hi-kurz"), istHeute = gleich(tag, heuteNacht()), saetze = [];
    var abend = [], spaeter = [], frueh = [];
    R.PLANETEN.forEach(function (p) {
      var s = sichten[p];
      if (!s) return;
      if (s.von < (n.dunkel || n.unter) + 1.6 * STUNDE) abend.push(p);
      else if (s.abends) spaeter.push(p);
      else frueh.push(p);
    });
    function hell(a, b) { return sichten[a].mag - sichten[b].mag; }
    abend.sort(hell); spaeter.sort(function (a, b) { return sichten[a].von - sichten[b].von; }); frueh.sort(function (a, b) { return sichten[a].von - sichten[b].von; });
    function mitZeit(p) { return NAME[p] + " (ab " + uhr(sichten[p].von) + " Uhr)"; }
    function nachRichtung(ps) {                           // „Jupiter und Mars im Süden“
      var orte = [], je = {};
      ps.forEach(function (p) { var w = im(R.stand(p, sichten[p].beste, ort).az); if (!je[w]) { je[w] = []; orte.push(w); } je[w].push(NAME[p]); });
      return orte.map(function (w) { return liste(je[w]) + " " + w; });
    }
    if (abend.length) saetze.push("Sobald es dunkel wird, siehst du " + liste(nachRichtung(abend)) + ".");
    if (spaeter.length) saetze.push((abend.length ? "Später " + (spaeter.length > 1 ? "kommen " : "kommt ") : "Am Abend " + (spaeter.length > 1 ? "erscheinen " : "erscheint ")) +
      liste(spaeter.map(mitZeit)) + (abend.length ? " dazu." : "."));
    if (frueh.length) saetze.push((abend.length || spaeter.length ? "" : "Am Abend ist kein Planet zu sehen. ") + "Wer lange aufbleibt oder früh aufsteht, sieht " + (abend.length || spaeter.length ? "auch " : "") + liste(frueh.map(mitZeit)) + ".");
    if (!saetze.length) saetze.push(n.polar === "tag" ? "Hier wird es zurzeit nicht dunkel, die Sterne bleiben unsichtbar. In der Karte kannst du unter „Ansicht“ das Tageslicht ausschalten." : "In dieser Nacht ist kein Planet mit bloßem Auge zu sehen. Dafür gehört der Himmel den Sternen.");
    ziel.replaceChildren(el("h2", null, (istHeute ? "Heute, " : "") + wochentag(tag) + ", " + datum(tag) + (tag.j !== R.ortszeit(Date.now()).j ? " " + tag.j : "")),
      el("p", null, saetze.join(" ")),
      el("p", null, (n.polar === "tag" ? "Die Sonne geht " + inOrt() + " zurzeit gar nicht unter." : n.polar === "nacht" ? "Die Sonne geht " + inOrt() + " zurzeit gar nicht auf." :
        "Sonnenuntergang " + inOrt() + ": " + uhr(n.unter) + " Uhr, Sonnenaufgang: " + uhr(n.auf) + " Uhr.") + " Ob Wolken davor sind, weiß diese Seite nicht."));
  }

  /* ---------- Mond ---------- */
  function phasenName(ms) {
    var w = R.phase(ms).winkel;                            // 12,2° sind ein Tag
    if (w < 7 || w > 353) return "Neumond";
    if (w < 83) return "Zunehmende Sichel";
    if (w <= 97) return "Zunehmender Halbmond";
    if (w < 173) return "Zunehmender Mond";
    if (w <= 187) return "Vollmond";
    if (w < 263) return "Abnehmender Mond";
    if (w <= 277) return "Abnehmender Halbmond";
    return "Abnehmende Sichel";
  }
  var mondZeit = 0;
  function zeichneMondKarte() {
    var c = $("hi-mond-bild");
    if (!c || !mondZeit) return;
    var b = c.clientWidth, x = karte.flaeche(c, b, b), l = mondLage(mondZeit);
    karte.maleKugel(x, "mond", b / 2, b / 2, b * 0.4, l.hell, l.sonne, l.nord);
    document.querySelectorAll(".hi-phasen canvas").forEach(function (k) {
      var g = k.clientWidth, w = +k.dataset.winkel;
      karte.maleKugel(karte.flaeche(k, g, g), "mond", g / 2, g / 2, g * 0.42, (1 - Math.cos(w * RAD)) / 2, w <= 180 ? 90 : -90, 0);
    });
  }
  function schreibMond() {
    var m = mondweg, box = $("hi-mond-text"), hell, s = [];
    mondZeit = m.beste && m.hoch > 0 ? m.beste : n.unter + 2 * STUNDE;
    hell = R.phase(mondZeit).hell;
    var name = phasenName(mondZeit), ph = R.phase(mondZeit).winkel;
    var schonDa = R.stand("mond", n.unter, ort).h > 0, inNacht = function (z) { return z && z > n.unter && z < n.auf; };
    if (name === "Neumond") s.push("Der Mond steht nah bei der Sonne und ist nicht zu sehen. Das ist die beste Zeit für Sterne.");
    else if (m.hoch < 0) s.push("Er ist in dieser Nacht nicht über dem Horizont. Das ist gut für schwache Sterne.");
    else {
      if (schonDa) s.push("Bei Sonnenuntergang steht er schon am Himmel" + (inNacht(m.unter) ? " und geht um " + uhr(m.unter) + " Uhr unter." : "."));
      else if (inNacht(m.auf)) s.push("Er geht um " + uhr(m.auf) + " Uhr auf" + (inNacht(m.unter) && m.unter > m.auf ? " und um " + uhr(m.unter) + " Uhr wieder unter." : " und bleibt bis zum Morgen."));
      if (hell > 0.6) s.push("Sein Licht überstrahlt schwache Sterne. Die Planeten stört es nicht.");
      else if (hell < 0.35) s.push("Schau auf die dunkle Seite: Oft schimmert sie schwach, weil die Erde sie anleuchtet.");
      if (m.beste && m.hoch > 4) s.push("Am höchsten steht er in der Dunkelheit gegen " + uhr(auf10(m.beste)) + " Uhr " + im(R.stand("mond", m.beste, ort).az) + ".");
    }
    box.replaceChildren(el("h3", null, name), el("p", null, Math.round(hell * 100) + " % der Scheibe sind beleuchtet. " + s.join(" ")));
    if (m.hoch > 0 && name !== "Neumond") box.append(knopf("Am Himmel zeigen", function () { waehle("mond", m.beste, true); }, "Mond"));
    var ul = $("hi-phasen"), erste = [0, 90, 180, 270].map(function (w) { return { w: w, t: R.naechstePhase(w, n.unter) }; });
    erste.sort(function (a, b) { return a.t - b.t; });
    ul.replaceChildren.apply(ul, erste.map(function (p) {
      var li = el("li"), c = el("canvas"), o = R.ortszeit(p.t);
      c.dataset.winkel = p.w; c.setAttribute("aria-hidden", "true");
      li.append(c, el("strong", null, { 0: "Neumond", 90: "Halbmond", 180: "Vollmond", 270: "Halbmond" }[p.w]), document.createTextNode(o.t + "." + o.m + "."));
      return li;
    }));
    $("hi-mond-bild").setAttribute("aria-label", name + ", " + Math.round(hell * 100) + " Prozent beleuchtet, " + (ph < 180 ? "zunehmend" : "abnehmend"));
    zeichneMondKarte();
  }

  /* ---------- Planeten ---------- */
  var KENNZEICHEN = {
    merkur: "Er taucht nur für kurze Zeit in der Dämmerung auf, immer tief über dem Horizont.",
    venus: "Ein weißer, ruhiger Punkt, heller als jeder Stern. Viele halten ihn erst für ein Flugzeug.",
    mars: "An der orangen Farbe erkennst du ihn sofort.",
    jupiter: "Ein weißlicher, ruhiger Punkt, heller als jeder Stern am Nachthimmel. Mit einem Fernglas siehst du bis zu vier seiner Monde, wenn du es irgendwo auflegst.",
    saturn: "Gelblich und ruhig, er funkelt kaum. Den Ring zeigt schon ein kleines Teleskop."
  };
  function hellWort(mag) {
    return mag < -1.5 ? "" : mag < 0.2 ? "Er ist zurzeit so hell wie die hellsten Sterne." : mag < 1.3 ? "Er ist zurzeit gut zu sehen." : "Er ist zurzeit eher unauffällig.";
  }
  function wiederDa(p) {                                   // nächster Zeitraum mit Sicht, in Schritten von 4 Tagen
    for (var k = 4; k < 800; k += 4) {
      var d = plus(tag, k), s = R.sicht(p, R.nacht(d.j, d.m, d.t, ort));
      if (s) return (d.t < 11 ? "Anfang " : d.t < 21 ? "Mitte " : "Ende ") + MONATE[d.m - 1] + (d.j !== tag.j ? " " + d.j : "") + (s.abends ? " am Abend" : " am Morgen");
    }
    return null;
  }
  function nachSonne(p) {                                  // steht er links der Sonne, geht er nach ihr unter
    var T = R.jahrhunderte(n.von);
    return R.halb(R.planet(p, T).lon - R.sonne(T).lon) > 0;
  }
  function schreibPlaneten() {
    var ul = $("hi-planeten"), da = R.PLANETEN.filter(function (p) { return sichten[p]; }), weg = R.PLANETEN.filter(function (p) { return !sichten[p]; });
    da.sort(function (a, b) { return sichten[b].abends - sichten[a].abends || sichten[a].von - sichten[b].von; });
    ul.replaceChildren.apply(ul, da.map(function (p) {
      var s = sichten[p], o = R.stand(p, s.beste, ort), li = el("li"), t = el("div"), h = el("h3"), pkt = el("span", "hi-punkt");
      pkt.style.background = karte.farben[p];
      h.append(pkt, el("span", null, NAME[p]), el("span", "hi-wann", uhr(s.von) + " bis " + uhr(s.bis) + " Uhr"));
      t.append(h, el("p", null, "Am besten gegen " + uhr(s.beste) + " Uhr: " + im(o.az) + ", " + faeuste(o.h) + ". " +
        KENNZEICHEN[p] + " " + (p === "venus" ? "" : hellWort(s.mag)) + (o.h < 12 ? " Such dir einen Platz mit freiem Blick zum Horizont." : "")));
      li.append(t, knopf("Zeigen", function () { waehle(p, s.beste, true); }, NAME[p]));
      return li;
    }).concat(weg.map(function (p) {
      var li = el("li", "hi-weg"), t = el("div"), w = wiederDa(p), h = el("h3", null, NAME[p]);
      t.append(h, el("p", null, "Zurzeit nicht zu sehen, " + (p === "venus" ? "sie" : "er") + (nachSonne(p) ? " geht zu bald nach der Sonne unter." : " geht erst kurz vor der Sonne auf.") + (w ? " Wieder gut ab etwa " + w + "." : "")));
      li.append(t);
      return li;
    })));
  }

  /* ---------- Sternschnuppen ---------- */
  function zahlWort(x) {
    if (x < 1) return "kaum eine";
    return "etwa " + (x < 12 ? Math.round(x) : x < 40 ? Math.round(x / 5) * 5 : Math.round(x / 10) * 10);
  }
  function schreibSchnuppen() {
    stroeme = R.STROEME.map(function (s) { return R.besteNacht(s, n.unter, ort); }).filter(function (b) { return b && b.dunkel >= 2; }).sort(function (a, b) { return a.zeit - b.zeit; }).slice(0, 3);
    var ul = $("hi-schnuppen");
    ul.replaceChildren.apply(ul, stroeme.map(function (b) {
      var li = el("li"), s = b.strom, satz;
      satz = "Am besten gegen " + uhr(auf10(b.zeit)) + " Uhr. Unter ganz dunklem Himmel siehst du " + zahlWort(b.dunkel) + " pro Stunde, am Stadtrand " + zahlWort(b.rand) + ".";
      satz += b.mond > 0.5 ? " Der helle Mond stört diesmal." : b.mond > 0.15 ? " Der Mond stört ein wenig." : " Der Mond stört nicht.";
      if (b.punkt.h < 15) satz += " Der Strom kommt hier nur flach über den Horizont.";
      li.append(el("h3", null, s.name), el("div", "hi-wann", nachtVom(b.nacht) + (b.nacht.j !== tag.j ? " " + b.nacht.j : "")), el("p", null, satz),
        knopf("Himmel dieser Nacht zeigen", function () { waehle(s, b.zeit, true); }, s.name));
      return li;
    }));
  }

  /* ---------- Termine der nächsten sechs Wochen ---------- */
  function schreibTermine() {
    var aus = [], naechte = [], k, namen = ["mond"].concat(R.PLANETEN);
    for (k = 0; k < 43; k++) {
      var d = plus(tag, k), x = R.nacht(d.j, d.m, d.t, ort, 30 * 60000), s = {};
      R.PLANETEN.forEach(function (p) { s[p] = R.sicht(p, x); });
      naechte.push({ d: d, n: x, s: s });
    }
    namen.forEach(function (a, ia) {
      namen.slice(ia + 1).forEach(function (b) {
        var reihe = naechte.map(function (x) {             // kleinster Abstand, solange beide zu sehen sind
          var best = null;
          x.n.zeiten.forEach(function (z) {
            var sb = x.s[b], sa = a === "mond" ? { von: 0, bis: Infinity } : x.s[a];
            if (!sa || !sb || z < sb.von || z > sb.bis || z < sa.von || z > sa.bis) return;
            var o = R.stand(a, z, ort), q = R.stand(b, z, ort), w = R.abstand(o.h, o.az, q.h, q.az);
            if (o.h > 3 && (!best || w < best.w)) best = { w: w, z: z, d: x.d };
          });
          return best;
        });
        reihe.forEach(function (x, i) {
          if (!x || x.w > (a === "mond" ? 7 : 3)) return;
          var vor = reihe[i - 1], nach = reihe[i + 1];
          if ((vor && vor.w < x.w) || (nach && nach.w <= x.w) || (a !== "mond" && (i === 0 || i === 42))) return;
          aus.push({ z: x.z, d: x.d, titel: (a === "mond" ? "Mond" : NAME[a]) + " neben " + NAME[b], wahl: b,
            text: "Gegen " + uhr(x.z) + " Uhr stehen die beiden " + im(R.stand(b, x.z, ort).az) + ", " + abstandText(x.w) + " auseinander (bei ausgestrecktem Arm)." });
        });
      });
    });
    [[0, "Neumond", "Kein Mondlicht stört. Die Nächte um diesen Termin sind die besten für Sterne und Milchstraße."],
      [180, "Vollmond", "Er geht etwa bei Sonnenuntergang auf und bleibt die ganze Nacht."]].forEach(function (p) {
      var t = R.naechstePhase(p[0], n.von), o = R.ortszeit(t), d = o.std < 6 ? nachtZu(t) : { j: o.j, m: o.m, t: o.t };   // nächstgelegene Nacht
      if (tageBis(tag, d) > 42) return;
      var y = R.nacht(d.j, d.m, d.t, ort, 15 * 60000);
      aus.push({ z: t, d: d, titel: p[1], text: "Genau um " + uhr(t) + " Uhr. " + p[2], wahl: p[0] ? "mond" : null, hin: y.unter + 2.5 * STUNDE });
    });
    aus.sort(function (a, b) { return a.z - b.z; });
    var ul = $("hi-termine");
    ul.replaceChildren.apply(ul, aus.slice(0, 7).map(function (e) {
      var li = el("li"), t = el("div"), h = el("h3");
      h.append(el("span", null, e.titel), el("span", "hi-wann", wannGenau(e.z)));
      t.append(h, el("p", null, e.text));
      li.append(t);
      if (e.wahl) li.append(knopf("Zeigen", function () { waehle(e.wahl, e.hin || e.z, true); }, e.titel));
      return li;
    }));
  }

  /* ==================================================== 5. Bedienung */
  function schreibTexte() {
    textTag = tag;
    R.PLANETEN.forEach(function (p) { sichten[p] = R.sicht(p, n); });
    mondweg = R.mondLauf(n);
    schreibKurz(); schreibMond(); schreibPlaneten(); schreibSchnuppen(); schreibTermine();
  }
  function schreibTexteBald() { clearTimeout(textUhr); textUhr = setTimeout(schreibTexte, 250); }
  /* andere Nacht; die Texte rechnen etwas länger und kommen kurz danach */
  function setzeTag(d, unterwegs) {
    tag = d;
    n = R.nacht(d.j, d.m, d.t, ort);
    karte.setzeNacht(n);
    $("hi-datum").value = d.j + "-" + zwei(d.m) + "-" + zwei(d.t);
    if (!unterwegs) schreibTexteBald(); else { clearTimeout(textUhr); textUhr = setTimeout(schreibTexte, 1500); }
  }
  /* Einstieg: jetzt, wenn gerade Nacht ist, sonst der frühe Abend; Blick zum
     hellsten Körper, der dann am Himmel steht */
  function einstieg() {
    var jetzt = Date.now(), nachts = jetzt > n.unter - 1200000 && jetzt < n.auf, zeit = nachts ? jetzt : n.unter + 1.6 * STUNDE, best = null;
    ["mond"].concat(R.PLANETEN).forEach(function (p) {
      var o = R.stand(p, zeit, ort), s = sichten[p];
      if (o.h < 5 || (p !== "mond" && (!s || zeit < s.von - 600000 || zeit > s.bis + 600000))) return;
      var m = p === "mond" ? -3 : o.mag;
      if (!best || m < best.m) best = { m: m, az: o.az };
    });
    karte.schau(best ? best.az : ort.lat < 0 ? 0 : 180, 28);
    karte.start(zeit, nachts);
  }
  /* gleiche Uhrzeit an einem anderen Tag */
  function wechsleTag(d) {
    var o = R.ortszeit(karte.zeit()), stelle = R.zeitpunkt(d.j, d.m, d.t + (o.std < 12 ? 1 : 0), o.std) + o.min * 60000;
    setzeTag(d);
    karte.start(R.klemme(stelle, n.von, n.bis - 1000), false);
  }
  function setzeOrt(o) {
    var alt = ort && karte.zeit();
    ort = o;
    R.setzeZone(o.zone);
    karte.setzeOrt(o);
    if (!alt) return;
    /* Im selben Augenblick weiterschauen; mitten am Tag lieber zum Abend springen */
    setzeTag(nachtZu(alt)); schreibTexte();
    if (R.stand("sonne", alt, ort).h > -3) einstieg(); else karte.start(alt, Math.abs(alt - Date.now()) < 5000);
  }

  var wahlOrt = $("hi-ort"), standort = null, gemerkt = null;
  function gruppe(name, orte) {
    var g = el("optgroup"); g.label = name;
    orte.forEach(function (o) { var op = el("option", null, o.name); op.value = o.name; g.append(op); });
    wahlOrt.append(g);
  }
  function meinOrt(lat, lon) {
    if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return;
    if (!standort) { var op = el("option", null, "Mein Standort"); op.value = "mein"; wahlOrt.prepend(op); }
    standort = { name: "Mein Standort", mein: true, lat: R.klemme(lat, -89.5, 89.5), lon: lon, zone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Berlin" };
  }
  function merke(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  gruppe("Deutschland, Österreich, Schweiz", ORTE); gruppe("Weite Welt", WELT);
  try {
    gemerkt = localStorage.getItem("himmel-ort");
    var g = JSON.parse(localStorage.getItem("himmel-standort"));
    if (g) meinOrt(g[0], g[1]);
  } catch (e) {}
  function findeOrt(name) { return name === "mein" ? standort : ORTE.concat(WELT).filter(function (o) { return o.name === name; })[0]; }
  setzeOrt(findeOrt(gemerkt) || findeOrt("Kassel"));
  wahlOrt.value = ort.mein ? "mein" : ort.name;
  wahlOrt.addEventListener("change", function () { merke("himmel-ort", wahlOrt.value); setzeOrt(findeOrt(wahlOrt.value)); });
  $("hi-standort").addEventListener("click", function () {
    var knopfS = this, hinweis = $("hi-standort-hinweis");
    if (!navigator.geolocation) { hinweis.textContent = "Dein Browser kann den Standort nicht bestimmen. Nimm die nächste Stadt."; return; }
    knopfS.disabled = true; hinweis.textContent = "Standort wird bestimmt …";
    navigator.geolocation.getCurrentPosition(function (p) {
      /* auf 0,1 Grad gerundet (rund 10 km): Für den Himmel reicht das */
      var lat = Math.round(p.coords.latitude * 10) / 10, lon = Math.round(p.coords.longitude * 10) / 10;
      knopfS.disabled = false; hinweis.textContent = "";
      meinOrt(lat, lon); merke("himmel-standort", JSON.stringify([lat, lon])); merke("himmel-ort", "mein");
      wahlOrt.value = "mein"; setzeOrt(standort);
    }, function () {
      knopfS.disabled = false; hinweis.textContent = "Der Standort wurde nicht freigegeben. Nimm einfach die nächste Stadt, das reicht genau genug.";
    }, { maximumAge: 600000, timeout: 12000 });
  });
  $("hi-zurueck").addEventListener("click", function () { wechsleTag(plus(tag, -1)); });
  $("hi-vor").addEventListener("click", function () { wechsleTag(plus(tag, 1)); });
  $("hi-datum").addEventListener("change", function () {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(this.value);
    if (m && +m[1] >= 1901 && +m[1] <= 2048) wechsleTag({ j: +m[1], m: +m[2], t: +m[3] });
    else this.value = tag.j + "-" + zwei(tag.m) + "-" + zwei(tag.t);
  });
  new ResizeObserver(zeichneMondKarte).observe($("hi-mond-bild"));

  setzeTag(heuteNacht());
  clearTimeout(textUhr); schreibTexte();
  einstieg();
  window.himmelKarte = karte;
});
