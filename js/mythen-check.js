/* =========================================================================
   MYTHEN-CHECK (themen/mythen-check.html)
   =========================================================================
   Zuerst wählt man eine Spielart und einen Themenstapel, dann kommt ein
   Kartenstapel mit Behauptungen. Die oberste Karte wischt man nach rechts
   („Stimmt“) oder nach links („Falsch“).

   Die Behauptungen und Themenstapel stehen in js/mythen-daten.js
   (MYTHEN und MYTHEN_GRUPPEN), dort steht auch, wie man neue einträgt.

   Spielarten (SPIELARTEN):
     zehn   zehn Karten, nach jeder die Auflösung mit Link zur Themenseite
     serie  so lange, bis eine Antwort falsch ist
     zeit   60 Sekunden, Auflösungen erst am Ende; falsch kostet 3 Sekunden

   Bedienung: wischen (Finger oder Maus), die zwei Knöpfe darunter oder die
   Pfeiltasten ← und →. Nach der Auflösung: Knopf „Weiter“, Enter oder →.

   Herausfordern: Der Knopf unter dem Ergebnis verschickt einen Link
   #wette=<Spielart>-<Stapel>-<Punkte>[-<Kartencodes>]. Bei zehn Karten
   stehen die Karten mit im Link, der andere bekommt also genau dieselben.
   Bei den anderen Spielarten bekommt er denselben Stapel neu gemischt.
   Alles steckt hinter der Raute im Link, der Server erfährt davon nichts.

   Speicher: localStorage "mythen" { id: 1 oder 0 } (1 = zuletzt richtig
   getippt). Daraus kommen die Zahlen auf der Auswahl und der Stapel „Deine
   Fehler“, und bei zehn Karten sind Unbekannte zuerst dran.
   localStorage "mythen-rekord" { "serie-weltraum": 7, … } = Bestwerte.
   Aussehen: css/teile/werkzeuge.css (Abschnitt Mythen-Check), das
   Polarlicht hinter dem Text der Karten: js/mythen-himmel.js.
   ========================================================================= */
(function () {
  "use strict";

  var RUNDE = 10;          /* Karten pro Runde (Spielart zehn) */
  var ZEIT = 60;           /* Sekunden (Spielart zeit) */
  var STRAFE = 3;          /* so viele Sekunden kostet ein Fehler */
  var SCHWELLE = 90;       /* so viele Pixel muss man wischen, damit es zählt */

  var SPIELARTEN = [
    { id: "zehn", name: "Zehn Karten", zeile: "Nach jeder Karte kommt die Auflösung." },
    { id: "serie", name: "Ohne Fehler", zeile: "Wie weit kommst du, bis du einmal danebenliegst?" },
    { id: "zeit", name: "60 Sekunden", zeile: "So viele wie möglich. Ein Fehler kostet 3 Sekunden, die Auflösungen kommen am Ende." }
  ];

  var S, el;
  var buehne, stand, liste = [], nr = 0, punkte = 0, verlauf = [];
  var art = "zehn", stapelId = "alle";       /* gewählte Spielart, gewählter Stapel */
  var ende = 0, uhr = null, uhrFeld = null;  /* nur Spielart zeit */
  var wette = null;                  /* angenommene Herausforderung { art, stapel, punkte, karten } */
  var karte = null, offen = false;   /* offen = Karte wartet auf eine Antwort */

  /* ----- Speicher ----- */
  function lies() {
    try { return JSON.parse(localStorage.getItem("mythen") || "{}") || {}; } catch (f) { return {}; }
  }
  function merke(id, richtig) {
    try {
      var alle = lies();
      alle[id] = richtig ? 1 : 0;
      localStorage.setItem("mythen", JSON.stringify(alle));
    } catch (f) { /* privater Modus: dann ohne Gedächtnis */ }
  }

  function rekorde() {
    try { return JSON.parse(localStorage.getItem("mythen-rekord") || "{}") || {}; } catch (f) { return {}; }
  }
  /* Bestwert merken; gibt zurück, was vorher galt */
  function merkeRekord(wert) {
    var alle = rekorde(), name = art + "-" + stapelId, vorher = alle[name] || 0;
    if (wert > vorher) {
      alle[name] = wert;
      try { localStorage.setItem("mythen-rekord", JSON.stringify(alle)); } catch (f) { /* ohne Gedächtnis */ }
    }
    return vorher;
  }

  /* ----- Themenstapel: "alle", "fehler" oder eine id aus MYTHEN_GRUPPEN ----- */
  function karten(id) {
    if (id === "alle") return MYTHEN.slice();
    if (id === "fehler") {
      var schon = lies();
      return MYTHEN.filter(function (m) { return schon[m.id] === 0; });
    }
    return MYTHEN.filter(function (m) { return m.gruppen.indexOf(id) >= 0; });
  }
  function stapelName(id) {
    if (id === "alle") return "Durchmischt";
    if (id === "fehler") return "Deine Fehler";
    return MYTHEN_GRUPPEN.filter(function (g) { return g.id === id; })[0].name;
  }

  function mische(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Karten einer Runde. Zehn Karten: zuerst die noch nie gezeigten, dann der
     Rest, höchstens sechs mit derselben Antwort (außer es sind sonst zu
     wenige). Ohne Fehler und auf Zeit: der ganze Stapel, gut gemischt. */
  function zieheRunde() {
    var topf = karten(stapelId);
    if (art !== "zehn") return mische(topf);
    var schon = lies();
    var neu = mische(topf.filter(function (m) { return !(m.id in schon); }));
    var alt = mische(topf.filter(function (m) { return m.id in schon; }));
    var wahl = [], rest = [], zahl = { wahr: 0, falsch: 0 };
    var grenze = Math.ceil(RUNDE * 0.6);
    neu.concat(alt).forEach(function (m) {
      var sorte = m.stimmt ? "wahr" : "falsch";
      if (wahl.length < RUNDE && zahl[sorte] < grenze) { wahl.push(m); zahl[sorte]++; }
      else rest.push(m);
    });
    return mische(wahl.concat(rest.slice(0, RUNDE - wahl.length)));
  }

  /* ----- Herausfordern: Runde in den Link schreiben und wieder lesen ----- */
  /* kurzer Code aus der id einer Karte (vier Zeichen, bei allen Karten verschieden) */
  function code(id) {
    var h = 7;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1679616;   /* 36⁴ */
    return ("000" + h.toString(36)).slice(-4);
  }
  function fordereHeraus() {
    var stapel = stapelId === "fehler" ? "alle" : stapelId, n = verlauf.length, text, anhang;
    anhang = "#wette=" + art + "-" + stapel + "-" + punkte;
    if (art === "zehn") {
      anhang += "-" + verlauf.map(function (v) { return code(v.m.id); }).join("");
      text = "Ich habe im Mythen-Check " + punkte + " von " + n + " Behauptungen richtig eingeschätzt. " +
        (punkte === n ? "Schaffst du das auch?" : "Schaffst du mehr?") + " Du bekommst dieselben Karten.";
    } else {
      text = (art === "zeit" ? "Ich habe im Mythen-Check in 60 Sekunden " + punkte + (punkte === 1 ? " Behauptung" : " Behauptungen") + " richtig eingeschätzt."
        : "Ich habe im Mythen-Check " + punkte + (punkte === 1 ? " Behauptung" : " Behauptungen") + " ohne Fehler geschafft.") +
        " Schaffst du mehr? (Stapel: " + stapelName(stapel) + ")";
    }
    S.teile(text, anhang);
  }
  function liesWette() {
    var f = /^#wette=(zehn|serie|zeit)-([a-z]+(?:-[a-z]+)*)-(\d{1,3})(?:-([0-9a-z]+))?$/.exec(location.hash);
    if (!f) return null;
    var w = { art: f[1], stapel: f[2], punkte: +f[3], karten: [] };
    if (w.stapel !== "alle" && !MYTHEN_GRUPPEN.some(function (g) { return g.id === w.stapel; })) return null;
    if (w.art !== "zehn") return w.punkte <= karten(w.stapel).length ? w : null;
    var codes = (f[4] || "").match(/.{4}/g) || [];
    w.karten = MYTHEN.filter(function (m) { return codes.indexOf(code(m.id)) >= 0; });
    /* Karte inzwischen gelöscht oder Link beschädigt: lieber normal anfangen */
    return codes.length && codes.length <= RUNDE && w.karten.length === codes.length && w.punkte <= codes.length ? w : null;
  }
  function zeigeWette(w) {
    stand.hidden = true;
    buehne.textContent = "";
    var n = w.karten.length, box = el("div", "mythen-ergebnis");
    box.append(el("p", "mythen-kopf", "Du wurdest herausgefordert"),
      el("p", "mythen-zahl", w.art === "zehn" ? w.punkte + " von " + n : w.punkte + " richtig"),
      el("p", "mythen-text", w.art === "zehn" ? "So viele hatte die Person, die dir den Link geschickt hat. Du bekommst genau dieselben Karten."
        : w.art === "zeit" ? "So viele hat die Person, die dir den Link geschickt hat, in 60 Sekunden geschafft. Ein Fehler kostet 3 Sekunden. Stapel: " + stapelName(w.stapel) + "."
        : "So viele hat die Person, die dir den Link geschickt hat, ohne Fehler geschafft. Stapel: " + stapelName(w.stapel) + "."));
    var knoepfe = el("div", "mythen-wahl mythen-wahl-ende");
    var los = el("button", "mythen-knopf mythen-knopf-weiter", "Annehmen");
    los.type = "button";
    los.addEventListener("click", function () {
      art = w.art; stapelId = w.stapel;
      vergissLink();
      starteRunde(w);
    });
    var nein = el("button", "mythen-knopf", "Zur Auswahl");
    nein.type = "button";
    nein.addEventListener("click", function () { vergissLink(); zurAuswahl(); });
    knoepfe.append(los, nein);
    box.append(knoepfe);
    buehne.append(box);
  }
  /* Adresse aufräumen, damit Neuladen nicht wieder die Herausforderung zeigt */
  function vergissLink() {
    try { history.replaceState(null, "", location.pathname); } catch (f) { /* unter file:// nicht überall erlaubt */ }
  }
  function wetteSatz() {
    var d = punkte - wette.punkte;
    return d > 0 ? "Gewonnen! Vorgelegt waren " + wette.punkte + "."
      : d === 0 ? "Gleichstand. Ihr habt beide " + punkte + "."
      : "Diesmal nicht. Vorgelegt waren " + wette.punkte + ".";
  }

  function wenigBewegung() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ----- Auswahl: Spielart und Themenstapel ----- */
  function zeigeAuswahl() {
    halteUhrAn();
    offen = false; karte = null; liste = [];
    buehne.textContent = "";
    stand.textContent = "";
    stand.hidden = true;
    buehne.classList.add("mythen-auswahl");

    var feld = el("fieldset", "mythen-arten");
    feld.append(el("legend", null, "So willst du spielen"));
    var zeile = el("p", "mythen-arten-zeile");
    zeile.id = "mythen-arten-zeile";
    var stapel = el("div", "mythen-stapelwahl");
    SPIELARTEN.forEach(function (sp) {
      var l = el("label", "mythen-art");
      var i = document.createElement("input");
      i.type = "radio"; i.name = "mythen-art"; i.value = sp.id;
      i.checked = sp.id === art;
      i.setAttribute("aria-describedby", zeile.id);
      i.addEventListener("change", function () {
        art = sp.id; zeile.textContent = sp.zeile; fuelleStapel(stapel);
      });
      l.append(i, el("span", null, sp.name));
      feld.append(l);
      if (sp.id === art) zeile.textContent = sp.zeile;
    });
    feld.append(zeile);
    fuelleStapel(stapel);
    buehne.append(feld, el("h2", "mythen-wahl-titel", "Such dir einen Stapel aus"), stapel);
  }

  function fuelleStapel(kasten) {
    var schon = lies(), best = rekorde();
    kasten.textContent = "";
    var alle = [{ id: "alle", name: "Durchmischt", zeile: "Alle Themen durcheinander" }].concat(MYTHEN_GRUPPEN);
    if (karten("fehler").length) alle.push({ id: "fehler", name: "Deine Fehler", zeile: "Karten, bei denen du zuletzt danebenlagst" });
    alle.forEach(function (g) {
      var k = karten(g.id), n = k.length;
      var gesehen = k.filter(function (m) { return m.id in schon; }).length;
      var b = el("button", "mythen-kachel" + (g.id === "alle" ? " mythen-kachel-alle" : ""));
      b.type = "button";
      var info = g.id === "fehler" ? n + (n === 1 ? " Karte" : " Karten")
        : gesehen ? gesehen + " von " + n + " gesehen" : n + " Karten";
      var rekord = best[art + "-" + g.id];
      if (art !== "zehn" && rekord && g.id !== "fehler") info += ", Rekord " + rekord;
      b.append(el("span", "mythen-kachel-name", g.name), el("span", "mythen-kachel-zeile", g.zeile),
        el("span", "mythen-kachel-zahl", info));
      b.addEventListener("click", function () { stapelId = g.id; starteRunde(); });
      kasten.append(b);
    });
  }

  function zurAuswahl() {
    zeigeAuswahl();
    insBild();
    var i = buehne.querySelector("input:checked");
    if (i) i.focus({ preventScroll: true });
  }

  /* ----- Aufbau einer Runde ----- */
  function starteRunde(w) {
    halteUhrAn();
    wette = w || null;
    liste = wette && wette.karten.length ? mische(wette.karten.slice()) : zieheRunde();
    nr = 0; punkte = 0; verlauf = [];
    if (!liste.length) { zurAuswahl(); return; }   /* „Deine Fehler“ ist leer geworden */
    stand.hidden = false;
    buehne.classList.remove("mythen-auswahl");
    if (art === "zeit") {
      ende = Date.now() + ZEIT * 1000;
      uhr = setInterval(tick, 200);
    }
    zeigeKarte();
  }

  /* ----- Uhr (Spielart zeit) ----- */
  function halteUhrAn() { clearInterval(uhr); uhr = null; }
  function restZeit() { return Math.max(0, Math.ceil((ende - Date.now()) / 1000)); }
  function tick() {
    if (uhrFeld) {
      uhrFeld.textContent = "Noch " + restZeit() + " s";
      uhrFeld.classList.toggle("mythen-knapp", restZeit() <= 10);
    }
    if (Date.now() >= ende) zeigeErgebnis();
  }

  function schreibeStand() {
    stand.textContent = "";
    /* die laufende Uhr soll ein Vorleseprogramm nicht jede Sekunde ansagen */
    stand.setAttribute("aria-live", art === "zeit" ? "off" : "polite");
    var zurueck = el("button", "mythen-zurueck", "← Auswahl");
    zurueck.type = "button";
    zurueck.setAttribute("aria-label", "Runde abbrechen und zurück zur Auswahl");
    zurueck.addEventListener("click", zurAuswahl);
    var mitte;
    if (art === "zeit") { mitte = uhrFeld = el("span", "mythen-uhr"); }
    else mitte = el("span", null, art === "zehn" ? "Karte " + (nr + 1) + " von " + liste.length : "Karte " + (nr + 1));
    stand.append(zurueck, mitte, el("span", null, punkte + " richtig"));
    if (art === "zeit") tick();
  }

  /* leerer Stapel mit bis zu zwei Karten, die unter der obersten hervorschauen */
  function baueStapel() {
    var stapel = el("div", "mythen-stapel");
    if (nr < liste.length - 2) stapel.append(el("div", "mythen-karte mythen-unter mythen-unter-2"));
    if (nr < liste.length - 1) stapel.append(el("div", "mythen-karte mythen-unter"));
    return stapel;
  }

  function zeigeKarte() {
    var m = liste[nr];
    buehne.textContent = "";
    offen = false;
    schreibeStand();
    if (art === "zeit" && !uhr) return;   /* Zeit ist gerade abgelaufen */

    var stapel = baueStapel();
    karte = el("div", "mythen-karte mythen-oben");
    karte.setAttribute("role", "group");
    karte.setAttribute("aria-labelledby", "mythen-satz");
    karte.tabIndex = -1;   /* bekommt den Fokus, damit ein Vorleseprogramm die Behauptung liest */
    var marke1 = el("span", "mythen-stempel mythen-stempel-ja", "Stimmt");
    var marke2 = el("span", "mythen-stempel mythen-stempel-nein", "Falsch");
    marke1.setAttribute("aria-hidden", "true");
    marke2.setAttribute("aria-hidden", "true");
    var satz = el("p", "mythen-satz", m.satz);
    satz.id = "mythen-satz";
    /* Fußzeile: Thema und feste Nummer der Karte (Platz in MYTHEN) */
    var fuss = el("p", "mythen-fuss");
    fuss.append(el("span", null, stapelName(m.gruppen.indexOf(stapelId) >= 0 ? stapelId : m.gruppen[0])),
      el("span", null, "Nr. " + (MYTHEN.indexOf(m) + 1)));
    karte.append(marke1, marke2, satz, fuss);
    if (nr > 0 && !wenigBewegung()) karte.classList.add("mythen-kommt");
    stapel.append(karte);

    var wahl = el("div", "mythen-wahl");
    var nein = el("button", "mythen-knopf mythen-knopf-nein");
    nein.type = "button";
    nein.append(el("span", "mythen-pfeil", "←"), el("span", null, "Falsch"));
    var ja = el("button", "mythen-knopf mythen-knopf-ja");
    ja.type = "button";
    ja.append(el("span", null, "Stimmt"), el("span", "mythen-pfeil", "→"));
    nein.addEventListener("click", function () { antworte(false); });
    ja.addEventListener("click", function () { antworte(true); });
    wahl.append(nein, ja);

    buehne.append(stapel, wahl);
    MythenHimmel.loesung(null);
    MythenHimmel.unter(karte);
    if (urteil !== null) {
      buehne.append(el("p", "mythen-tipp mythen-kurz" + (urteil ? " mythen-kurz-ja" : ""),
        urteil ? "✓ Richtig" : "✗ Daneben, 3 Sekunden weniger"));
      urteil = null;
    }
    if (nr === 0) buehne.append(el("p", "mythen-tipp", "Wisch die Karte nach rechts, wenn es stimmt, und nach links, wenn nicht. Am Computer gehen auch die Pfeiltasten."));
    offen = true;
    macheWischbar(karte);
    karte.focus({ preventScroll: true });
    insBild();
  }

  /* Karte und Knöpfe sollen zusammen ins Bild passen: Liegt die Karte halb
     über dem Bildrand oder der Knopf darunter, rollt die Seite so, dass der
     Zähler direkt unter der Kopfzeile steht. */
  function insBild() {
    var unten = buehne.querySelector(".mythen-wahl, .mythen-ergebnis");
    var oben = stand.hidden ? buehne : stand;
    var zuHoch = oben.getBoundingClientRect().top < 70;
    var zuTief = unten && unten.getBoundingClientRect().bottom > window.innerHeight;
    if (zuHoch || zuTief) {
      oben.scrollIntoView({ block: "start", behavior: wenigBewegung() ? "auto" : "smooth" });
    }
  }

  /* ----- Wischen: Finger, Stift oder Maus ----- */
  function macheWischbar(k) {
    var startX = 0, startY = 0, dx = 0, zieht = false, zeiger = null;

    function lage(x) {
      k.style.transform = lageText(x, 0);
      var staerke = Math.min(1, Math.abs(x) / SCHWELLE);
      k.style.setProperty("--ja", x > 0 ? staerke : 0);
      k.style.setProperty("--nein", x < 0 ? staerke : 0);
      MythenHimmel.zug(x / SCHWELLE);
    }
    k.addEventListener("pointerdown", function (ev) {
      if (!offen || (ev.pointerType === "mouse" && ev.button !== 0)) return;
      zieht = true; zeiger = ev.pointerId;
      startX = ev.clientX; startY = ev.clientY; dx = 0;
      k.classList.remove("mythen-kommt");
      k.classList.add("mythen-zieht");
      try { k.setPointerCapture(zeiger); } catch (f) { /* alte Browser */ }
    });
    k.addEventListener("pointermove", function (ev) {
      if (!zieht || ev.pointerId !== zeiger) return;
      dx = ev.clientX - startX;
      lage(dx);
    });
    function ende(ev) {
      if (!zieht || ev.pointerId !== zeiger) return;
      zieht = false;
      k.classList.remove("mythen-zieht");
      if (ev.type === "pointerup" && Math.abs(dx) >= SCHWELLE) { antworte(dx > 0); return; }
      k.style.transform = "";
      k.style.setProperty("--ja", 0);
      k.style.setProperty("--nein", 0);
      MythenHimmel.zug(0);
    }
    k.addEventListener("pointerup", ende);
    k.addEventListener("pointercancel", ende);
  }

  /* ----- Antwort: Die Karte klappt um, auf der Rückseite steht die Auflösung.
     Gedreht wird in zwei Hälften: bis die Karte hochkant steht (und man nur
     ihre Kante sieht), dann wird der Inhalt getauscht, dann dreht sie weiter.
     Auf Zeit fliegt die Karte hinaus, und die nächste kommt. ----- */
  var DREHUNG = 240;       /* Dauer der ersten Hälfte in ms, wie in werkzeuge.css */
  function lageText(x, grad) {
    return "perspective(1400px) translateX(" + x + "px) rotateY(" + grad + "deg) rotate(" + (x / 22) + "deg)";
  }
  function antworte(meintStimmt) {
    if (!offen) return;
    offen = false;
    var m = liste[nr], richtig = meintStimmt === m.stimmt;
    if (richtig) punkte++;
    merke(m.id, richtig);
    verlauf.push({ m: m, richtig: richtig });
    if (art === "zeit" && !richtig) ende -= STRAFE * 1000;

    var k = karte;
    k.classList.remove("mythen-zieht", "mythen-kommt");
    MythenHimmel.zug(meintStimmt ? 1 : -1);
    k.style.setProperty("--ja", meintStimmt ? 1 : 0);
    k.style.setProperty("--nein", meintStimmt ? 0 : 1);
    var runde = verlauf;
    function weiter() {
      if (verlauf !== runde || karte !== k) return;   /* inzwischen abgebrochen oder Zeit um */
      if (art === "zeit") { zeigeUrteil(richtig); naechste(); }
      else zeigeAufloesung(m, richtig, meintStimmt);
    }
    if (wenigBewegung()) { weiter(); return; }
    if (art !== "zeit") {
      k.classList.add("mythen-klappt");
      k.style.transform = lageText(0, meintStimmt ? 90 : -90);
      setTimeout(weiter, DREHUNG);
      return;
    }
    k.classList.add("mythen-fliegt");
    k.style.transform = "translateX(" + (meintStimmt ? 130 : -130) + "%) rotate(" + (meintStimmt ? 18 : -18) + "deg)";
    setTimeout(weiter, 260);
  }

  /* Spielart zeit: nur ein kurzes „Richtig“ oder „Daneben“ unter den Knöpfen */
  var urteil = null;
  function zeigeUrteil(richtig) { urteil = richtig; }

  function zeigeAufloesung(m, richtig, meintStimmt) {
    var alteHoehe = karte ? karte.offsetHeight : 0;
    buehne.textContent = "";
    schreibeStand();
    var stapel = baueStapel();
    var k = karte = el("div", "mythen-karte mythen-oben mythen-loesung " + (richtig ? "mythen-richtig" : "mythen-daneben"));
    k.setAttribute("role", "status");
    k.append(
      el("p", "mythen-urteil", richtig ? "Richtig getippt" : "Falsch getippt"),
      el("p", "mythen-zitat", "„" + m.satz + "“"),
      el("p", "mythen-wahrheit", m.stimmt ? "Das stimmt." : "Das ist falsch."),
      el("p", "mythen-text", m.text));
    var fund = S.findeThema(m.thema);
    if (fund && fund.thema.status === "online") {
      var mehr = el("p", "mythen-mehr");
      var a = S.themaLink(fund.thema);
      mehr.append("Mehr dazu: ", a);
      k.append(mehr);
    }
    stapel.append(k);

    var wahl = el("div", "mythen-wahl mythen-wahl-weiter");
    var weiter = el("button", "mythen-knopf mythen-knopf-weiter", rundeVorbei() ? "Zum Ergebnis" : "Nächste Karte");
    weiter.type = "button";
    weiter.addEventListener("click", legeWeg);
    wahl.append(weiter);
    buehne.append(stapel, wahl);
    MythenHimmel.loesung(richtig);
    MythenHimmel.unter(k);
    if (!wenigBewegung()) klappeAuf(stapel, k, alteHoehe, meintStimmt);
    weiter.focus({ preventScroll: true });
    insBild();
  }

  function rundeVorbei() {
    return nr + 1 >= liste.length ||
      (art === "serie" && verlauf.length > 0 && !verlauf[verlauf.length - 1].richtig);
  }

  /* zweite Hälfte der Drehung. Ist die Rückseite höher als die Vorderseite,
     wächst der Stapel darunter weich mit, statt zu springen. */
  function klappeAuf(stapel, k, alteHoehe, meintStimmt) {
    var neueHoehe = k.offsetHeight;
    k.style.setProperty("--von", meintStimmt ? "-90deg" : "90deg");
    k.classList.add("mythen-aufgeklappt");
    if (!alteHoehe || neueHoehe === alteHoehe) return;
    stapel.style.height = alteHoehe + "px";
    stapel.offsetHeight;   /* Browser soll die alte Höhe erst übernehmen */
    stapel.style.height = neueHoehe + "px";
    setTimeout(function () { stapel.style.height = ""; }, 400);
  }

  /* Auflösung gelesen: Karte vom Stapel nehmen, dann kommt die nächste */
  function legeWeg() {
    var k = karte;
    if (!k || k.classList.contains("mythen-fliegt")) return;   /* doppelt gedrückt */
    if (wenigBewegung()) { naechste(); return; }
    k.classList.remove("mythen-aufgeklappt");
    k.offsetHeight;
    k.classList.add("mythen-fliegt", "mythen-steigt");
    k.style.transform = "translateY(-45%) rotate(-4deg)";
    setTimeout(function () { if (karte === k) naechste(); }, 380);
  }

  function naechste() {
    if (rundeVorbei()) { zeigeErgebnis(); return; }
    nr++;
    zeigeKarte();
  }

  /* ----- Ergebnis der Runde ----- */
  function lobZehn(n) {
    if (punkte === n) return "Alles richtig. Dir macht so schnell niemand etwas vor.";
    if (punkte >= n * 0.8) return "Stark. Die meisten Irrtümer hast du durchschaut.";
    if (punkte >= n * 0.5) return "Ordentlich. Ein paar Mythen halten sich eben hartnäckig.";
    return "Mach dir nichts draus: Genau diese Irrtümer glauben sehr viele Menschen.";
  }

  function zeigeErgebnis() {
    halteUhrAn();
    offen = false;
    urteil = null;
    buehne.textContent = "";
    stand.textContent = "";
    karte = null; uhrFeld = null;
    var n = verlauf.length, zahl, satz;
    if (art === "zehn") {
      zahl = punkte + " von " + n;
      satz = lobZehn(n);
    } else {
      zahl = punkte + " richtig";
      satz = art === "zeit" ? "So viele hast du in der Zeit geschafft, bei " + n + (n === 1 ? " Karte." : " Karten.")
        : punkte === liste.length ? "Der ganze Stapel ohne einen Fehler. Mehr geht nicht."
        : "So viele waren es hintereinander.";
      if (stapelId !== "fehler") {
        var vorher = merkeRekord(punkte);
        if (punkte > vorher) satz += vorher ? " Das ist dein neuer Rekord, vorher waren es " + vorher + "." : " Das ist dein erster Rekord in diesem Stapel.";
        else if (vorher) satz += " Dein Rekord steht bei " + vorher + ".";
      }
    }

    var box = el("div", "mythen-ergebnis");
    box.append(el("p", "mythen-kopf", stapelName(stapelId) + ", " +
        SPIELARTEN.filter(function (sp) { return sp.id === art; })[0].name),
      el("p", "mythen-zahl", zahl),
      el("p", "mythen-text", satz));
    if (wette) box.insertBefore(el("p", "mythen-wette", wetteSatz()), box.lastChild);

    var knoepfe = el("div", "mythen-wahl mythen-wahl-ende");
    var nochmal = el("button", "mythen-knopf mythen-knopf-weiter", "Neue Runde");
    nochmal.type = "button";
    nochmal.addEventListener("click", function () { starteRunde(); });
    var andere = el("button", "mythen-knopf", "Zur Auswahl");
    andere.type = "button";
    andere.addEventListener("click", zurAuswahl);
    knoepfe.append(nochmal, andere);
    /* den eigenen Fehlerstapel kann nur bei zehn Karten jemand nachspielen */
    if (n && punkte && (art === "zehn" || stapelId !== "fehler")) {
      var fordern = el("button", "mythen-knopf mythen-knopf-fordern", "Freunde herausfordern");
      fordern.type = "button";
      fordern.addEventListener("click", fordereHeraus);
      knoepfe.append(fordern);
    }
    box.append(knoepfe);

    var tipp, uebrig = karten(stapelId);
    if (stapelId === "fehler") {
      if (!uebrig.length) nochmal.hidden = true;
      tipp = uebrig.length ? "Noch " + uebrig.length + (uebrig.length === 1 ? " Karte" : " Karten") + " in deinem Fehlerstapel."
        : "Dein Fehlerstapel ist leer.";
    } else {
      var schon = lies();
      var rest = uebrig.filter(function (m) { return !(m.id in schon); }).length;
      tipp = rest ? "In diesem Stapel " + (rest === 1 ? "liegt noch eine Behauptung" : "liegen noch " + rest + " Behauptungen") + ", die du nicht kennst."
        : "Du hast alle " + uebrig.length + " Behauptungen in diesem Stapel gesehen.";
    }
    box.append(el("p", "mythen-tipp", tipp));

    var ul = el("ul", "mythen-rueckblick");
    verlauf.forEach(function (v) {
      var li = el("li", v.richtig ? "mythen-ok" : "mythen-nicht-ok");
      li.append(el("span", "mythen-haken", v.richtig ? "✓" : "✗"));
      var t = el("span", "mythen-rueck-text");
      t.append(el("strong", null, v.m.stimmt ? "Stimmt: " : "Falsch: "), v.m.satz);
      /* Auflösung zum Aufklappen, vor allem für die Spielart zeit */
      var auf = el("details", "mythen-auf");
      auf.append(el("summary", null, "Auflösung"));
      var p = el("p", null, v.m.text);
      var fund = S.findeThema(v.m.thema);
      if (fund && fund.thema.status === "online") p.append(" Mehr dazu: ", S.themaLink(fund.thema));
      auf.append(p);
      t.append(auf);
      li.append(t);
      ul.append(li);
    });
    buehne.append(box);
    if (n) buehne.append(el("h2", "mythen-rueck-titel", "Deine Runde im Rückblick"), ul);
    insBild();
    (nochmal.hidden ? andere : nochmal).focus({ preventScroll: true });
  }

  /* ----- Tastatur: ← Falsch, → Stimmt (nach der Auflösung → = weiter) ----- */
  function taste(ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var z = ev.target;
    if (z && (z.tagName === "INPUT" || z.tagName === "TEXTAREA" || z.isContentEditable)) return;
    if (document.querySelector(".such-dialog[open], dialog[open]")) return;
    if (ev.repeat || (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight")) return;
    if (offen) { ev.preventDefault(); antworte(ev.key === "ArrowRight"); }
    else if (ev.key === "ArrowRight" && buehne.querySelector(".mythen-loesung")) { ev.preventDefault(); legeWeg(); }
  }

  function los() {
    buehne = document.getElementById("mythen-buehne");
    stand = document.getElementById("mythen-stand");
    if (!buehne || !stand || !window.Seite || typeof MYTHEN === "undefined") return;
    S = window.Seite; el = S.el;
    document.addEventListener("keydown", taste);
    var w = liesWette();
    if (w) zeigeWette(w); else zeigeAuswahl();
    /* Link in die Adresszeile der offenen Seite eingefügt: lädt nicht neu */
    window.addEventListener("hashchange", function () {
      var neu = liesWette();
      if (neu) { zeigeAuswahl(); buehne.classList.remove("mythen-auswahl"); zeigeWette(neu); }
    });
  }

  document.addEventListener("DOMContentLoaded", los);
})();
