/* ==========================================================================
   mitmachen.js – kleine Anreize zum Weiterlesen (2026-12-24)
   ==========================================================================
   Wird von js/seite.js am Ende von los() nachgeladen (ladeMitmachen), steht
   also in keiner HTML-Datei. Braucht SITE (js/daten.js) und window.Seite.

   Was hier entsteht:
     1. Lesestand: Wer das Ende einer Erklärseite erreicht, hat sie gelesen
        (localStorage "gelesen" { themen-id: true }). Die Übersichten zeigen
        dafür ein Häkchen (standMarke() in js/uebersichten.js).
     2. Punkte: Die erste Antwort auf jede Schätzfrage zählt
        (localStorage "geschaetzt" { themen-id: 1 oder 0 }).
     3. Seitenende der Erklärseiten: Knöpfe „Teilen“ und „Überrasch mich“,
        dazu der Kasten der Entdecker-Tour mit der nächsten Station und
        allen Stationen (SITE.touren, begonnene Tour in localStorage "tour").
     4. Startseite: „Frage des Tages“ (#frage-des-tages, Fragen aus
        js/schaetzfragen-daten.js, ERZEUGT von werkzeuge/suchindex.py),
        die Touren (#touren, ein Klick klappt die Stationen auf) und der Knopf „Überrasch mich“ (.ueberrasch-platz).
     5. Themensuche: „Überrasch mich“ im leeren Suchfeld.

   Alles bleibt im Browser der Leserin oder des Lesers, nichts wird
   übertragen. CSS: css/teile/mitmachen.css.
   ========================================================================== */
(function () {
  "use strict";
  var Seite = window.Seite;
  if (!Seite || !window.SITE) return;
  var el = Seite.el, ROOT = Seite.ROOT;

  /* ---------------------------------------------------------------------
     Speicher: kleine Helfer. try/catch, weil localStorage gesperrt sein
     kann (privates Fenster, strenge Einstellungen); dann läuft alles
     weiter, nur ohne Gedächtnis.
     --------------------------------------------------------------------- */
  function lies(schluessel) {
    try { return JSON.parse(localStorage.getItem(schluessel)) || {}; } catch (e) { return {}; }
  }
  function schreib(schluessel, wert) {
    try { localStorage.setItem(schluessel, JSON.stringify(wert)); } catch (e) {}
  }
  function liesTour() {
    try { return localStorage.getItem("tour") || ""; } catch (e) { return ""; }
  }
  function setzTour(id) {
    try { if (id) localStorage.setItem("tour", id); else localStorage.removeItem("tour"); } catch (e) {}
  }

  /* Links der Tour tragen zusätzlich „?tour=<id>“: Der Browser schreibt den
     localStorage manchmal erst, wenn die nächste Seite schon lädt, und beim
     Öffnen vom Rechner (file://) hat ihn mancher Browser je Datei getrennt.
     Beim Ankommen wird der Anhang gemerkt und aus der Adresse entfernt, sonst
     käme eine beendete Tour beim Neuladen wieder. */
  function tourLink(a, tour, thema) {
    a.href = ROOT + thema.datei + "?tour=" + tour.id;
    a.addEventListener("click", function () { setzTour(tour.id); });
  }
  (function () {
    var fund = /[?&]tour=([a-z-]+)/.exec(location.search);
    if (!fund) return;
    setzTour(fund[1]);
    try {
      history.replaceState(history.state, "", location.pathname +
        location.search.replace(fund[0], "").replace(/^&/, "?") + location.hash);
    } catch (e) {}
  })();

  /* ---------------------------------------------------------------------
     Welche Themen sind Erklärseiten? Alle Online-Themen aus Bereichen ohne
     Reiter (Astrophysik, Alltag). Nur sie zählen für „gelesen“, Touren und
     „Überrasch mich“, weil man sie ohne Vorwissen lesen kann.
     --------------------------------------------------------------------- */
  var erklaerThemen = [], alleThemen = {};
  SITE.fachgebiete.forEach(function (g) {
    var zweig = Seite.findeZweig(g.zweig);
    var ohneReiter = zweig && !(zweig.reiter && zweig.reiter.length);
    g.kapitel.forEach(function (k) {
      k.themen.forEach(function (t) {
        if (t.status !== "online") return;
        alleThemen[t.id] = { thema: t, zweig: g.zweig };
        if (ohneReiter) erklaerThemen.push(t);
      });
    });
  });

  var themaId = document.body.getAttribute("data-thema") || "";

  /* Zufälliges Thema für „Überrasch mich“: nicht die aktuelle Seite und,
     solange es noch welche gibt, keine schon gelesene. */
  function zufallsThema() {
    var gelesen = lies("gelesen");
    var andere = erklaerThemen.filter(function (t) { return t.id !== themaId; });
    var neu = andere.filter(function (t) { return !gelesen[t.id]; });
    var topf = neu.length ? neu : andere;
    return topf[Math.floor(Math.random() * topf.length)] || null;
  }

  var WUERFEL = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/>' +
    '<path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.6"/></svg>';
  var TEILEN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/>' +
    '<path d="M8.3 10.7l6.9-3.9M8.3 13.3l6.9 3.9"/></svg>';

  /* Der Knopf ist ein gewöhnlicher Link. So funktionieren auch „in neuem
     Tab öffnen“ und, beim Öffnen per Doppelklick (file://), das Weiterreichen
     des Farbschemas. Das Ziel wird bei jedem Zeigen neu gewürfelt. */
  function ueberraschKnopf(klasse) {
    var a = el("a", "mit-knopf " + (klasse || ""));
    a.innerHTML = WUERFEL;
    a.append(el("span", null, "Überrasch mich"));
    a.title = "Öffnet eine zufällige Seite, für die du kein Vorwissen brauchst";
    function wuerfle() {
      var t = zufallsThema();
      if (t) a.href = ROOT + t.datei;
    }
    wuerfle();
    /* pageshow: nach „Zurück“ im Browser soll der Knopf woanders hinführen */
    window.addEventListener("pageshow", function (e) { if (e.persisted) wuerfle(); });
    return a;
  }

  
  function merkeAntwort(id, richtig) {
    var alle = lies("geschaetzt");
    if (id in alle) return;
    alle[id] = richtig ? 1 : 0;
    schreib("geschaetzt", alle);
  }
  function punkteText() {
    var alle = lies("geschaetzt"), n = 0, ok = 0;
    Object.keys(alle).forEach(function (id) { n++; if (alle[id]) ok++; });
    if (!n) return "";
    return "Dein Stand: " + ok + " von " + n + (n === 1 ? " Schätzfrage" : " Schätzfragen") + " richtig.";
  }
  if (themaId) {
    document.addEventListener("click", function (ev) {
      var k = ev.target && ev.target.closest ? ev.target.closest(".schaetzfrage .wahl button") : null;
      if (!k || k.disabled) return;
      merkeAntwort(themaId, k.hasAttribute("data-richtig"));
    }, true);
  }

  /* ---------------------------------------------------------------------
     Touren: Helfer
     --------------------------------------------------------------------- */
  function tourThemen(tour) {
    return tour.themen.map(function (id) { return alleThemen[id] && alleThemen[id].thema; }).filter(Boolean);
  }
  function findeTour(id) {
    return (SITE.touren || []).filter(function (t) { return t.id === id; })[0] || null;
  }
  /* Punkte-Reihe „● ● ○ ○ ○“ der Karten: gelesene Stationen gefüllt */
  function tourPunkte(themen) {
    var gelesen = lies("gelesen");
    var reihe = el("span", "tour-punkte");
    reihe.setAttribute("aria-hidden", "true");
    themen.forEach(function (t) {
      reihe.append(el("i", gelesen[t.id] ? "ist-gelesen" : ""));
    });
    return reihe;
  }

  /* Bild-Platz einer Station. Die Titelzeichnung kommt erst, wenn
     js/titelbilder-daten.js geladen ist (siehe fuelleStationen). */
  function stationsBild(t) {
    var bild = el("span", "tour-station-bild");
    bild.setAttribute("aria-hidden", "true");
    bild.dataset.thema = t.id;
    return bild;
  }
  function stationsSatz(t) {
    var satz = el("span", "tour-station-satz");
    satz.dataset.satz = t.id;
    return satz;
  }
  /* Setzt Zeichnung und Untertitel in alle Plätze innerhalb von „wo“ ein */
  function fuelleStationen(wo) {
    Seite.mitTitelbildern(function () {
      var bilder = window.TITELBILDER || {}, texte = window.TITELTEXTE || {};
      Array.prototype.forEach.call(wo.querySelectorAll("[data-thema]"), function (platz) {
        var striche = bilder[platz.dataset.thema];
        if (striche) platz.innerHTML = '<svg class="titelbild" viewBox="0 0 240 130" focusable="false">' + striche + '</svg>';
      });
      Array.prototype.forEach.call(wo.querySelectorAll("[data-satz]"), function (platz) {
        platz.textContent = texte[platz.dataset.satz] || "";
      });
    });
  }

  /* Alle Stationen einer Tour als nummerierte Liste mit Links. Gelesene
     tragen einen Haken statt der Nummer, die aktuelle Seite ist kein Link.
     ausfuehrlich = mit Zeichnung und Untertitel (Startseite). */
  function stationsListe(tour, aktuell, ausfuehrlich) {
    var gelesen = lies("gelesen");
    var ol = el("ol", ausfuehrlich ? "tour-stationen tour-stationen-gross" : "tour-stationen");
    tourThemen(tour).forEach(function (t, i) {
      var hier = t.id === aktuell, schon = !!gelesen[t.id];
      var li = el("li", (schon ? "ist-gelesen" : "") + (hier ? " ist-hier" : ""));
      var zeile = el(hier ? "span" : "a", "tour-station");
      if (hier) zeile.setAttribute("aria-current", "page");
      else tourLink(zeile, tour, t);
      var nummer = el("span", "tour-station-nummer", schon ? "✓" : String(i + 1));
      nummer.setAttribute("aria-hidden", "true");
      var text = el("span", "tour-station-text");
      text.append(el("span", "tour-station-titel", t.titel));
      if (ausfuehrlich) text.append(stationsSatz(t));
      if (hier || schon) text.append(el("span", "tour-station-stand", hier ? "Du bist hier" : "Gelesen"));
      if (ausfuehrlich) zeile.append(stationsBild(t));
      zeile.append(nummer, text);
      li.append(zeile);
      ol.append(li);
    });
    return ol;
  }

  /* ---------------------------------------------------------------------
     1. und 3. Erklärseite: Lesestand, Tour-Leiste, Teilen, Überrasch mich
     --------------------------------------------------------------------- */
  function baueSeitenende() {
    var eintrag = alleThemen[themaId];
    var teile = document.querySelectorAll("article.thema > .erklaerung");
    if (!eintrag || !teile.length || erklaerThemen.indexOf(eintrag.thema) < 0) return;
    var inhalt = teile[teile.length - 1];

    var ende = el("div", "seitenende");

    /* --- Tour: läuft eine, und gehört diese Seite dazu? ----------------- */
    var tour = findeTour(liesTour());
    var laeuft = !!(tour && tour.themen.indexOf(themaId) >= 0);
    if (!laeuft) {
      /* keine laufende Tour: die erste Tour anbieten, zu der die Seite gehört */
      tour = (SITE.touren || []).filter(function (t) { return t.themen.indexOf(themaId) >= 0; })[0] || null;
    }
    if (tour) {
      var themen = tourThemen(tour), pos = -1;
      themen.forEach(function (t, i) { if (t.id === themaId) pos = i; });
      var naechste = themen[pos + 1];
      var kasten = el("section", "tour-leiste" + (laeuft ? " laeuft" : ""));
      kasten.setAttribute("aria-label", "Entdecker-Tour " + tour.name);
      var kopf = el("p", "tour-kopf");
      kopf.append(el("span", "tour-etikett", "Entdecker-Tour"), " „" + tour.name + "“ · Station " + (pos + 1) + " von " + themen.length);
      kasten.append(kopf);
      if (naechste) {
        /* große Karte: Zeichnung, Titel, ein Satz und ein richtiger Knopf.
           Die ganze Karte ist der Link, der Knopf ist nur gezeichnet. */
        var weiter = el("a", "tour-weiter");
        tourLink(weiter, tour, naechste);
        var text = el("span", "tour-weiter-text");
        text.append(el("span", "tour-notiz", laeuft ? "Weiter geht es mit" : "Diese Seite gehört zu einer Tour. Danach kommt"),
          el("span", "tour-titel", naechste.titel), stationsSatz(naechste),
          el("span", "tour-knopf", (laeuft ? "Weiter zu Station " : "Tour ab Station ") + (pos + 2) + (laeuft ? "" : " mitmachen") + " →"));
        weiter.append(stationsBild(naechste), text);
        kasten.append(weiter);
      } else {
        var schluss = el("p", "tour-schluss");
        schluss.append(el("span", "tour-titel", laeuft ? "Geschafft! Das war die letzte Station." : "Das ist die letzte Station dieser Tour."));
        var mehr = el("a", "tour-knopf", "Andere Touren ansehen →");
        mehr.href = ROOT + "index.html#touren";
        schluss.append(mehr);
        kasten.append(schluss);
        if (laeuft) setzTour("");          /* Tour ist zu Ende */
      }
      var alle = el("div", "tour-alle");
      alle.append(el("p", "tour-alle-kopf", "Alle Stationen dieser Tour"), stationsListe(tour, themaId));
      kasten.append(alle);
      fuelleStationen(kasten);

      if (laeuft) {
        /* Zeile über dem Titel, damit man gleich sieht, wo man ist. Ein
           Klick klappt die Liste der Stationen auf. */
        var kopfzeile = document.querySelector("article.thema > header");
        var oben = el("details", "tour-oben");
        var oZeile = el("summary");
        oZeile.append(el("span", "tour-etikett", "Entdecker-Tour"), " „" + tour.name + "“ · Station " + (pos + 1) + " von " + themen.length + " ",
          el("span", "tour-oben-auf", "Alle Stationen"));
        oben.append(oZeile, stationsListe(tour, themaId));
        if (kopfzeile) kopfzeile.prepend(oben);

        if (naechste) {
          var aus = el("button", "tour-aus", "Tour beenden");
          aus.type = "button";
          aus.addEventListener("click", function () {
            setzTour("");
            kasten.remove();
            oben.remove();
          });
          kasten.append(aus);
        }
      }
      ende.append(kasten);
    }

    /* --- Gelesen-Zeile, Teilen, Überrasch mich -------------------------- */
    var zeile = el("div", "seitenende-zeile");
    var haken = el("span", "gelesen-haken");
    haken.setAttribute("role", "status");
    function zeigHaken() {
      haken.textContent = "✓ Gelesen";
      haken.title = "Diese Seite hat jetzt in den Übersichten ein Häkchen (nur in deinem Browser gespeichert)";
    }
    if (lies("gelesen")[themaId]) zeigHaken();

    var teilen = el("button", "mit-knopf");
    teilen.type = "button";
    teilen.innerHTML = TEILEN;
    teilen.append(el("span", null, "Teilen"));
    teilen.addEventListener("click", function () {
      Seite.teile(document.title, "");
    });

    var knoepfe = el("div", "seitenende-knoepfe");
    knoepfe.append(teilen, ueberraschKnopf());
    zeile.append(haken, knoepfe);
    ende.append(zeile);
    inhalt.append(ende);

    /* --- 1. Gelesen, sobald das Seitenende im Fenster auftaucht ---------
       IntersectionObserver meldet, wenn ein Element sichtbar wird, ohne
       dass bei jedem Scroll-Schritt gerechnet werden muss. */
    function merkeGelesen() {
      var alle = lies("gelesen");
      if (!alle[themaId]) { alle[themaId] = true; schreib("gelesen", alle); }
      zeigHaken();
      /* Haken in den Stationslisten nachziehen (oben und am Ende) */
      if (tour) Array.prototype.forEach.call(document.querySelectorAll("article.thema .tour-stationen"), function (alt) {
        alt.replaceWith(stationsListe(tour, themaId));
      });
    }
    if ("IntersectionObserver" in window) {
      var waechter = new IntersectionObserver(function (funde) {
        if (funde.some(function (f) { return f.isIntersecting; })) {
          waechter.disconnect();
          merkeGelesen();
        }
      });
      waechter.observe(zeile);
    }
  }

  /* ---------------------------------------------------------------------
     4. Startseite: Frage des Tages
     --------------------------------------------------------------------- */
  function ladeFragen(fertig) {
    if (window.SCHAETZFRAGEN) { fertig(); return; }
    var s = document.createElement("script");
    s.src = ROOT + "js/schaetzfragen-daten.js";
    s.onload = fertig;
    document.head.append(s);
  }

  function baueFrageDesTages() {
    var ziel = document.getElementById("frage-des-tages");
    if (!ziel) return;
    ladeFragen(function () {
      var F = window.SCHAETZFRAGEN || {};
      /* Topf: Fragen aus Astrophysik, Alltag und Physik, ohne Formeln (auf
         der Startseite läuft kein KaTeX). Sortiert, damit die Reihenfolge
         bei allen gleich ist. */
      var topf = Object.keys(F).filter(function (id) {
        var e = alleThemen[id];
        return e && /^(kosmos|alltagsphysik|physik)$/.test(e.zweig) &&
          (F[id].f + F[id].a.join("") + F[id].l).indexOf("$") < 0;
      }).sort();
      if (!topf.length) return;

      /* Tag seit 1970 in Ortszeit; mal eine Primzahl, damit nicht jeden Tag
         einfach das nächste Thema im Alphabet kommt. */
      var jetzt = new Date();
      var tag = Math.floor((jetzt.getTime() - jetzt.getTimezoneOffset() * 60000) / 86400000);
      var nummer = (tag * 7919) % topf.length;

      function zeige(id, istTagesfrage) {
        var f = F[id], thema = alleThemen[id].thema;
        var schon = lies("geschaetzt");
        ziel.textContent = "";
        /* Zugeklappt ein auffälliger Balken mit der Frage, die Antworten
           erscheinen erst beim Aufklappen (Wunsch des Betreibers 2026-12-29).
           „Noch eine Frage“ kommt gleich offen. */
        var box = el("details", "schaetzfrage tagesfrage");
        box.open = !istTagesfrage;
        var balken = el("summary", "tagesfrage-balken");
        var zeichen = el("span", "tagesfrage-zeichen", "?");
        zeichen.setAttribute("aria-hidden", "true");
        var worte = el("span", "tagesfrage-worte");
        var frage = el("span", "frage-text");
        worte.append(el("span", "titel", istTagesfrage ? "Frage des Tages" : "Noch eine Frage"), frage);
        /* Welche der beiden Aufschriften zu sehen ist, entscheidet das CSS */
        var knopf = el("span", "tagesfrage-knopf");
        var knopfAuf = el("span", "wenn-zu", "Mitraten");
        knopf.append(knopfAuf, el("span", "wenn-offen", "Zuklappen"));
        balken.append(zeichen, worte, knopf);
        var inhalt = el("div", "tagesfrage-inhalt");
        /* eigener Text aus den Themenseiten; „28 000“ darf am Zeilenende nicht zerreißen */
        frage.innerHTML = f.f.replace(/(\d) (?=\d{3})/g, "$1&nbsp;");
        var wahl = el("div", "wahl");
        var loesung = el("div", "aufloesung");
        loesung.hidden = true;
        loesung.setAttribute("aria-live", "polite");

        function loeseAuf(gewaehlt) {
          knopfAuf.textContent = "Auflösung ansehen";
          Array.prototype.forEach.call(wahl.children, function (k, i) {
            k.disabled = true;
            if (i === f.r) k.classList.add("richtig");
            else if (i === gewaehlt) k.classList.add("falsch");
          });
          var text = el("p");
          text.innerHTML = f.l;
          if (gewaehlt >= 0) text.prepend(el("strong", "ergebnis", gewaehlt === f.r ? "Richtig! " : "Nicht ganz. "));
          var mehr = el("a", "tagesfrage-link");
          mehr.href = ROOT + thema.datei;
          mehr.textContent = "Die ganze Geschichte: " + thema.titel + " →";
          var fuss = el("p", "tagesfrage-fuss");
          var stand = punkteText();
          if (stand) fuss.append(el("span", "tagesfrage-stand", stand), " ");
          /* noch eine Frage, solange unbeantwortete übrig sind */
          var offen = topf.filter(function (x) { return !(x in lies("geschaetzt")); });
          if (offen.length) {
            var noch = el("button", "tagesfrage-noch", "Noch eine Frage");
            noch.type = "button";
            noch.addEventListener("click", function () {
              zeige(offen[Math.floor(Math.random() * offen.length)], false);
              var k = ziel.querySelector(".wahl button");
              if (k) k.focus();
            });
            fuss.append(noch);
          }
          loesung.append(text, el("p", "tagesfrage-weiter", ""), fuss);
          loesung.querySelector(".tagesfrage-weiter").append(mehr);
          loesung.hidden = false;
        }

        f.a.forEach(function (antwort, i) {
          var k = el("button");
          k.type = "button";
          k.innerHTML = antwort;
          k.addEventListener("click", function () {
            merkeAntwort(id, i === f.r);
            loeseAuf(i);
          });
          wahl.append(k);
        });
        inhalt.append(wahl, loesung);
        box.append(balken, inhalt);
        ziel.append(box);
        /* schon früher beantwortet (hier oder auf der Themenseite): aufgelöst zeigen */
        if (id in schon) loeseAuf(-1);
      }
      zeige(topf[nummer], true);
    });
  }

  /* ---------------------------------------------------------------------
     4. Startseite: die Touren als kleine Karten. Ein Klick startet noch
     nichts, sondern klappt unter der Kartenreihe die Stationen auf
     (2026-12-24, Wunsch des Betreibers).
     --------------------------------------------------------------------- */
  function baueTouren() {
    var ziel = document.getElementById("touren");
    if (!ziel || !(SITE.touren || []).length) return;
    var gelesen = lies("gelesen"), aktiv = liesTour();
    var kopf = el("div", "touren-kopf");
    kopf.append(el("h3", null, "Entdecker-Touren"),
      el("p", null, "Fünf Seiten, die zusammen eine Geschichte erzählen. Klick eine Tour an, dann siehst du alle Stationen."));
    var reihe = el("div", "touren-reihe");
    var karten = [], offen = null;      /* offen = die Karte, deren Stationen zu sehen sind */
    var tafel = el("section", "tour-tafel");
    tafel.id = "tour-tafel";

    /* Die Tafel ist selbst ein Teil des Rasters und steht immer direkt
       hinter der Zeile mit der offenen Karte. Welche Karte die letzte der
       Zeile ist, verrät offsetTop (gleicher Abstand von oben). */
    function setzTafel() {
      if (!offen) return;
      var letzte = offen;
      karten.forEach(function (k) { if (k.offsetTop === offen.offsetTop) letzte = k; });
      if (letzte.nextSibling !== tafel) letzte.after(tafel);
    }
    function schliesse() {
      if (offen) offen.setAttribute("aria-expanded", "false");
      offen = null;
      tafel.remove();
    }
    function oeffne(karte, tour, themen, start, fertig) {
      schliesse();
      offen = karte;
      karte.setAttribute("aria-expanded", "true");
      tafel.setAttribute("aria-label", "Stationen der Tour " + tour.name);
      var los = el("a", "tour-knopf", (fertig && fertig < themen.length ? "Weiter mit Station " + (themen.indexOf(start) + 1) : "Tour starten") + " →");
      tourLink(los, tour, start);
      var zu = el("button", "tour-aus", "Zuklappen");
      zu.type = "button";
      zu.addEventListener("click", function () { schliesse(); karte.focus(); });
      var tKopf = el("div", "tour-tafel-kopf");
      var name = el("p", "tour-tafel-name");
      name.append(el("span", "tour-titel", tour.name), el("span", "tour-notiz", tour.zeile));
      tKopf.append(name, los);
      tafel.replaceChildren(tKopf, stationsListe(tour, "", true), zu);
      fuelleStationen(tafel);
      setzTafel();
      tafel.scrollIntoView({ block: "nearest" });
    }

    var bilder = [];
    SITE.touren.forEach(function (tour) {
      var themen = tourThemen(tour);
      if (!themen.length) return;
      var fertig = themen.filter(function (t) { return gelesen[t.id]; }).length;
      /* weiter bei der ersten ungelesenen Station, sonst von vorn */
      var start = themen.filter(function (t) { return !gelesen[t.id]; })[0] || themen[0];
      var karte = el("button", "tour-karte" + (tour.id === aktiv ? " laeuft" : ""));
      karte.type = "button";
      karte.setAttribute("aria-expanded", "false");
      karte.setAttribute("aria-controls", "tour-tafel");
      karte.addEventListener("click", function () {
        if (offen === karte) schliesse();
        else oeffne(karte, tour, themen, start, fertig);
      });
      var stand = fertig === themen.length ? "✓ alle " + themen.length + " Stationen gelesen" :
        fertig ? fertig + " von " + themen.length + " Stationen gelesen" : themen.length + " Stationen";
      var fuss = el("span", "tour-karte-fuss");
      fuss.append(tourPunkte(themen), el("span", null, stand));
      var bild = el("span", "tour-karte-bild");
      bild.setAttribute("aria-hidden", "true");
      bilder.push([bild, tour.bild]);
      karte.append(bild, el("span", "tour-karte-name", tour.name), el("span", "tour-karte-zeile", tour.zeile), fuss,
        el("span", "tour-karte-los", "Stationen ansehen"));
      karten.push(karte);
      reihe.append(karte);
    });
    ziel.append(kopf, reihe);
    Seite.mitTitelbildern(function () {
      bilder.forEach(function (b) {
        var striche = (window.TITELBILDER || {})[b[1]];
        if (striche) b[0].innerHTML = '<svg class="titelbild" viewBox="0 0 240 130" focusable="false">' + striche + '</svg>';
      });
    });
    window.addEventListener("resize", setzTafel);
  }

  /* ---------------------------------------------------------------------
     4. und 5. „Überrasch mich“ auf der Startseite und im leeren Suchfeld
     --------------------------------------------------------------------- */
  function baueUeberrasch() {
    Array.prototype.forEach.call(document.querySelectorAll(".ueberrasch-platz"), function (platz) {
      platz.append(ueberraschKnopf());
    });
    var feld = document.querySelector(".such-feld");
    if (feld) {
      var zeile = el("p", "such-ueberrasch");
      zeile.append("Keine Idee, was du suchen sollst? ", ueberraschKnopf("mit-knopf-klein"));
      feld.append(zeile);
    }
  }

  baueSeitenende();
  baueFrageDesTages();
  baueTouren();
  baueUeberrasch();
})();
