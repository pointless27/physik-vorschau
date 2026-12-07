/* =========================================================================
   ÜBERSICHTEN AUS js/daten.js
   =========================================================================
   Zahlenleiste und Bereichs-Karten (Startseite, Themenübersicht),
   Bereichsseiten mit aufklappbaren Fachgebieten. Jeder Baustein läuft
   nur, wenn sein Behälter auf der Seite existiert.
   Themenbaum (themen/index.html). Einbinden NACH js/seite.js – nur auf index.html, themen/index.html
   und themen/<bereich>.html.
   ========================================================================= */

(function (Seite) {
  "use strict";

  var ROOT = Seite.ROOT, el = Seite.el, iconElement = Seite.iconElement,
      themaLink = Seite.themaLink, zaehle = Seite.zaehle, kapitelId = Seite.kapitelId, findeZweig = Seite.findeZweig,
      gebieteVon = Seite.gebieteVon, zaehleZweig = Seite.zaehleZweig, zweigLink = Seite.zweigLink;

  /* ---------------------------------------------------------------------
     Übersichten aus den Daten erzeugen (falls die Behälter existieren)
     --------------------------------------------------------------------- */

  /* Startseite: Zahlenleiste im Hero */
  function baueZahlen() {
    var ziel = document.getElementById("site-zahlen");
    if (!ziel) return;

    /* Ein Satz statt drei Kennzahlen (Wunsch des Betreibers 2026-11-29):
       wie viele Themen schon lesbar sind und wie viele noch kommen. Die
       Zahlen stehen in .zahl b, damit der Count-Up sie hochzählt. */
    var online = 0, gesamt = 0;
    SITE.fachgebiete.forEach(function (g) {
      var z = zaehle(g); online += z.online; gesamt += z.gesamt;
    });
    function zahl(n) { var s = el("span", "zahl"); s.append(el("b", null, String(n))); return s; }
    var satz = el("p", "zahlensatz");
    if (gesamt > online) {
      satz.append(zahl(online), " Themen kannst du schon lesen, ",
        zahl(gesamt - online), " weitere kommen nach und nach dazu.");
    } else {
      satz.append("Alle ", zahl(online), " Themen kannst du schon lesen.");
    }
    ziel.append(satz);
  }

  /* Themenzahl "103 Themen" (Wunsch des Betreibers 2026-11-13: nur die
     Gesamtzahl zeigen, kein "n von m online", kein Fortschrittsbalken) */
  function themenText(n) { return n + (n === 1 ? " Thema" : " Themen"); }

  /* ---------------------------------------------------------------------
     Bereiche (Hauptzweige)
     ---------------------------------------------------------------------
     Startseite (#bereiche): eine schlanke Karte je Bereich (Name,
     Untertitel, Themenzahl); die ganze Karte führt zur Bereichsseite.
     Bereichsseite (#bereich, <body data-zweig="...">): alle Fachgebiete
     des Bereichs mit Kapiteln und Themen.
     --------------------------------------------------------------------- */

  /* Reiter der Themenseiten: Name und Icon (wie "Jedes Thema auf zwei
     Ebenen" auf der Startseite); "erklaerung" = Erklärseite ohne Reiter */
  var REITER = {
    verstehen:  ["Verstehen", '<path d="M9.5 18h5M10.3 21h3.4"/><path d="M8.6 14.6a6 6 0 1 1 6.8 0c-.9.7-1.4 1.7-1.4 3.4h-4c0-1.7-.5-2.7-1.4-3.4z"/>'],
    vertiefung: ["Vertiefung", '<path d="M16.5 3.4c-2.1-.9-3.9.1-4.3 2.9l-1.9 11.4c-.4 2.8-2.2 3.8-4.3 2.9"/>'],
    beispiele:  ["Beispiel­rechnungen", '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 6h7v3.2h-7z"/><path d="M9 13.2h.01M12 13.2h.01M15 13.2h.01M9 17.2h.01M12 17.2h.01M15 17.2h.01" stroke-width="2.2"/>'],
    aufgaben:   ["Aufgaben", '<path d="M4.5 19.5l1-4.4L16 4.6a2.1 2.1 0 0 1 3 3L8.5 18.1z"/><path d="M14.4 6.2l3.4 3.4"/><path d="M13 20.5h6.5"/>'],
    erklaerung: ["Erklärseite", '<path d="M12 6.5c-1.8-1.3-4.6-2-8-2v13c3.4 0 6.2.7 8 2 1.8-1.3 4.6-2 8-2v-13c-3.4 0-6.2.7-8 2z"/><path d="M12 6.5v13"/>']
  };

  /* Welche Reiter haben die Themenseiten des Bereichs? Der erklärende
     Satz (zweig.seitenart) fehlt auf den Bereichs-Karten bei Bereichen mit
     Reitern, weil "Jedes Thema auf zwei Ebenen" darüber das schon erklärt
     (Wunsch 2026-11-14); kurz = true. Erklärseiten behalten ihn. */
  function seitenartElement(zweig, kurz) {
    var box = el("div", "bereich-seitenart");
    var liste = el("ul", "bereich-reiter");
    var reiter = (zweig.reiter && zweig.reiter.length) ? zweig.reiter : ["erklaerung"];
    /* Karten der Startseite (kurz): mehrere Reiter nur als Icon-Zeile,
       die Namen stehen im Tooltip und für Vorlese-Programme (2026-11-27,
       die Reiter sind direkt darüber in „Jedes Thema auf zwei Ebenen“ erklärt) */
    var nurIcons = kurz && reiter.length > 1;
    if (nurIcons) liste.classList.add("nur-icons");
    reiter.forEach(function (r) {
      if (!REITER[r]) return;
      var li = el("li");
      li.setAttribute("data-ebene", r);
      var icon = el("span", "reiter-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + REITER[r][1] + '</svg>';
      if (nurIcons) li.title = REITER[r][0];
      li.append(icon, el("span", nurIcons ? "nur-vorlesen" : null, REITER[r][0]));
      liste.append(li);
    });
    box.append(liste);
    var hatReiter = zweig.reiter && zweig.reiter.length;
    if (zweig.seitenart && !(kurz && hatReiter)) box.append(el("p", "bereich-seitenart-text", zweig.seitenart));
    return box;
  }

  /* Bereichs-Karte der Startseite, schlank (2026-11-29, Wunsch des
     Betreibers, vorher mit Fachgebiets-Liste, Reiter-Icons und
     Einstiegs-Hinweis): Icon, Name, kurzer Text (kartentext), Themenzahl und Link.
     Die Fachgebiete stehen auf der Bereichsseite und im Menü. */
  function bereichKarte(zweig) {
    var karte = el("section", "gebiet-karte bereich-karte einblenden" + (zweig.breit ? " bereich-karte-breit" : " bereich-karte-schmal"));
    karte.id = "bereich-" + zweig.id;
    karte.setAttribute("data-zweig", zweig.id);   /* Hover-Farbe, siehe CSS */

    var titel = el("div", "bereich-titel");
    var h3 = el("h3");   /* unter den Abschnitts-Überschriften (h2) */
    var link = el("a", "bereich-link", zweig.name);   /* deckt per ::after die ganze Karte ab */
    link.href = zweigLink(zweig);
    h3.append(link);
    titel.append(iconElement(zweig.id), h3);

    var fuss = el("div", "bereich-fuss");
    fuss.append(el("span", "bereich-zahl", themenText(zaehleZweig(zweig).gesamt)));
    var weiter = el("span", "bereich-weiter", zweig.weiter || "Alle Themen des Bereichs →");
    weiter.setAttribute("aria-hidden", "true");
    fuss.append(weiter);

    karte.append(titel, el("p", "bereich-text", zweig.kartentext || zweig.untertitel || zweig.beschreibung), fuss);
    return karte;
  }

  /* Startseite und Themenübersicht: alle Bereiche untereinander */
  function baueBereiche() {
    var ziel = document.getElementById("bereiche");
    if (!ziel) return;
    /* schmale Karten (ohne zweig.breit) in den zweiten Abschnitt, vor die
       feste Karte „Interaktives Universum“ */
    var reihe = document.getElementById("bereiche-entdecken");
    var universum = reihe && reihe.querySelector(".universum-start");
    SITE.zweige.forEach(function (zweig) {
      if (gebieteVon(zweig).length === 0) return;
      var karte = bereichKarte(zweig);
      if (reihe && !zweig.breit) reihe.insertBefore(karte, universum);
      else ziel.append(karte);
    });
  }

  /* ---------------------------------------------------------------------
     Themenübersicht als Skript-Inhaltsverzeichnis (themen/index.html,
     #themen-baum; 2026-12-06, Variante „Heft“ aus der Demo)
     ---------------------------------------------------------------------
     Je Bereich ein aufklappbarer Abschnitt, darin die Fachgebiete (bei nur
     einem Fachgebiet gleich die Kapitel), nummeriert wie in einem Skript:
     1 Fachgebiet, 1.1 Kapitel, 1.1.1 Thema. Die Nummern zählen je Bereich
     und ergeben sich aus der Reihenfolge in js/daten.js (sie stehen nicht
     dort). Zugeklappte Bereiche: localStorage "baum-zu"; geöffnete
     Fachgebiete: "themen-offen" (gleicher Schlüssel wie auf den
     Bereichsseiten, dort gilt dasselbe Fachgebiet).
     --------------------------------------------------------------------- */
  function lesBaumZu() {
    try { return JSON.parse(localStorage.getItem("baum-zu") || "[]"); } catch (e) { return []; }
  }
  function merkeBaum(schluessel, offen) {
    var liste = lesBaumZu().filter(function (s) { return s !== schluessel; });
    if (!offen) liste.push(schluessel);
    try { localStorage.setItem("baum-zu", JSON.stringify(liste)); } catch (e) { /* egal */ }
  }

  function baueThemenBaum() {
    var ziel = document.getElementById("themen-baum");
    if (!ziel) return;
    var zu = lesBaumZu();
    var gemerkt = lesOffen();

    function nr(text) { return el("span", "skript-nr", text); }
    function pfeil() {
      var p = el("span", "skript-pfeil");
      p.setAttribute("aria-hidden", "true");
      return p;
    }

    /* Themen eines Kapitels als nummerierte Liste; vor = Nummer des Kapitels */
    function themenListe(kap, vor) {
      var ol = el("ol", "skript-themen");
      kap.themen.forEach(function (t, ti) {
        var li = el("li", "skript-thema");
        li.append(nr(vor + "." + (ti + 1)));
        if (t.status === "online") {
          var a = themaLink(t);
          a.classList.add("skript-link");
          li.append(a);
        } else {
          li.classList.add("skript-geplant");
          li.append(el("span", "skript-titel", t.titel), el("span", "geplant-marke", "geplant"));
        }
        ol.append(li);
      });
      return ol;
    }

    /* Kapitel: Nummer, Name, Punktlinie, Themenzahl, darunter die Themen */
    function kapitelBlock(kap, nummer) {
      var block = el("div", "skript-kapitel");
      var kopf = el("div", "skript-kapitel-kopf");
      kopf.append(nr(nummer), el("span", "skript-kapitel-name", kap.name));
      if (kap.art === "theorie") {
        var notiz = el("span", "skript-art", "Theorie");
        notiz.title = "Stoff aus der Theorie-Vorlesung";
        kopf.append(notiz);
      }
      kopf.append(el("span", "skript-punkte"), el("span", "skript-zahl", String(kap.themen.length)));
      block.append(kopf, themenListe(kap, nummer));
      return block;
    }

    /* Fachgebiet als <details>: Nummer, Name, Themenzahl; innen die Kapitel */
    function gebietBlock(zweig, g, gi) {
      var d = el("details", "skript-gebiet");
      var einstieg = zweig.einstieg && zweig.einstieg.ziel === g.id;
      d.open = gemerkt.hasOwnProperty(g.id) ? !!gemerkt[g.id] : !!einstieg;
      var sum = el("summary");
      sum.append(pfeil(), nr(String(gi + 1)), el("h3", null, g.name));
      if (einstieg) sum.append(el("span", "einstieg-marke", "hier anfangen"));
      sum.append(el("span", "skript-zahl", themenText(zaehle(g).gesamt)));
      d.append(sum);
      var innen = el("div", "skript-gebiet-innen");
      g.kapitel.forEach(function (k, ki) {
        innen.append(kapitelBlock(k, (gi + 1) + "." + (ki + 1)));
      });
      d.append(innen);
      d.addEventListener("toggle", function () {
        var z = lesOffen();
        z[g.id] = d.open;
        schreibOffen(z);
      });
      return d;
    }

    /* Bereich als <details>: Icon, Name, Untertitel, Themenzahl; rechts ein
       Link zur Bereichsseite */
    function bereichBlock(schluessel, name, untertitel, zahlText, inhalt, link) {
      var d = el("details", "skript-bereich");
      d.setAttribute("data-zweig", schluessel);
      d.open = zu.indexOf(schluessel) < 0;
      var sum = el("summary");
      var titel = el("span", "skript-bereich-titel");
      titel.append(el("h2", null, name));
      if (untertitel) titel.append(el("span", "skript-untertitel", untertitel));
      sum.append(pfeil(), iconElement(schluessel), titel);
      if (zahlText) sum.append(el("span", "skript-zahl", zahlText));
      d.append(sum);
      var innen = el("div", "skript-bereich-innen");
      inhalt.forEach(function (k) { innen.append(k); });
      if (link) {
        var zum = el("a", "skript-zum", "Zur Bereichsseite ›");
        zum.href = link;
        innen.append(zum);
      }
      d.append(innen);
      d.addEventListener("toggle", function () { merkeBaum(schluessel, d.open); });
      return d;
    }

    /* Zwei Gruppen wie Startseite und Menü (2026-11-29): Zweige mit
       breit unter „Physik von Grund auf“, die übrigen plus Interaktives
       Universum nach einer gestrichelten Linie */
    ziel.append(el("h2", "baum-gruppe", "Physik von Grund auf"));
    var zweiteGruppe = false;
    SITE.zweige.forEach(function (zweig) {
      var gebiete = gebieteVon(zweig);
      if (!gebiete.length) return;
      if (!zweig.breit && !zweiteGruppe) {
        zweiteGruppe = true;
        ziel.append(el("h2", "baum-gruppe baum-gruppe-trenn", "Zum Staunen und Ausprobieren"));
      }
      var inhalt = gebiete.length === 1
        ? gebiete[0].kapitel.map(function (k, ki) { return kapitelBlock(k, String(ki + 1)); })
        : gebiete.map(function (g, gi) { return gebietBlock(zweig, g, gi); });
      ziel.append(bereichBlock(zweig.id, zweig.name, zweig.untertitel,
        themenText(zaehleZweig(zweig).gesamt), inhalt, zweigLink(zweig)));
    });

    /* Zusatz wie im Menü: Interaktives Universum und Nachschlagen */
    function linkZeilen(liste) {
      var ul = el("ul", "skript-links");
      liste.forEach(function (x) {
        var li = el("li");
        var a = el("a", null, x.name);
        a.href = x.href;
        li.append(a);
        if (x.zusatz) li.append(el("span", "skript-zusatz", x.zusatz));
        ul.append(li);
      });
      return ul;
    }
    ziel.append(bereichBlock("universum", "Interaktives Universum", "Modelle zum Ausprobieren", "",
      [linkZeilen([{ name: "Alle 3D-Modelle", href: ROOT + "themen/interaktives-universum.html" }])], null));
    if (SITE.extras && SITE.extras.length) {
      var nach = bereichBlock("landkarte", "Nachschlagen", "", "",
        [linkZeilen(SITE.extras.map(function (x) {
          return { name: x.name, href: ROOT + x.datei, zusatz: x.zeile };
        }))], null);
      nach.classList.add("skript-trenn");
      ziel.append(nach);
    }
  }

  /* Alte Adressen der Themenübersicht (themen/index.html#physik,
     #mechanik, #mechanik-kinematik) auf die Bereichsseiten umleiten */
  function leiteAlteAdressenUm() {
    if (!document.body.hasAttribute("data-uebersicht")) return;
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var zweig = findeZweig(id);
    if (zweig) { location.replace(zweigLink(zweig)); return; }
    SITE.fachgebiete.forEach(function (g) {
      var treffer = g.id === id || g.kapitel.some(function (k) { return kapitelId(g, k) === id; });
      var z = treffer && findeZweig(g.zweig);
      if (z) location.replace(zweigLink(z, id));
    });
  }

  /* Welche Fachgebiete offen sind, merkt sich der Browser (localStorage,
     Schlüssel "themen-offen"); ohne gemerkten Zustand sind die Gebiete
     offen, in denen schon etwas online ist. */
  function lesOffen() {
    try { return JSON.parse(localStorage.getItem("themen-offen")) || {}; }
    catch (e) { return {}; }
  }
  function schreibOffen(zustand) {
    try { localStorage.setItem("themen-offen", JSON.stringify(zustand)); } catch (e) {}
  }

  /* Bereichsseite: Kopf, Fachgebiete (einklappbar), Wechsel zu den anderen Bereichen */
  function baueBereichSeite() {
    var ziel = document.getElementById("bereich");
    if (!ziel) return;
    var zweig = findeZweig(document.body.getAttribute("data-zweig"));
    if (!zweig) return;
    var gebiete = gebieteVon(zweig);
    var gemerkt = lesOffen();
    var alleKaesten = [];

    var krume = el("nav", "brotkrume");
    krume.setAttribute("aria-label", "Brotkrume");
    var aThemen = el("a", null, "Themen");
    aThemen.href = ROOT + "themen/index.html";
    var hier = el("span", null, zweig.name);
    hier.setAttribute("aria-current", "page");
    krume.append(aThemen, el("span", "trenner", "›"), hier);

    var kopf = el("header", "bereich-kopf");
    var h1 = el("h1");
    h1.append(iconElement(zweig.id), el("span", null, zweig.name));
    var theorie = gebiete.some(function (g) {
      return g.kapitel.some(function (k) { return k.art === "theorie"; });
    });
    kopf.append(h1,
      el("p", "hero-text seitenkopf-text", zweig.beschreibung),
      seitenartElement(zweig));
    ziel.append(krume, kopf);
    var hinweis = el("p", "bereich-hinweis", (theorie
      ? "Kapitel mit der Notiz „Theorie“ gibt es nur in der Theorie-Vorlesung. " : "") +
      "Als „geplant“ markierte Themen kommen nach und nach dazu.");

    if (gebiete.length > 1) {
      /* Fachgebiete als EINE Liste (2026-11-25): jede Zeile (Icon, Name,
         Zähler, Kurztext) klappt Kapitel und Themen auf. Die Kacheln
         darüber sind weg, sie zeigten dasselbe noch einmal. */
      var gesamt = gebiete.reduce(function (s, g) { return s + zaehle(g).gesamt; }, 0);
      /* Zeile über den Fachgebieten: Überschrift mit Zähler + EIN Knopf
         (sind alle Gebiete offen, klappt er alle zu, sonst alle auf) */
      var leiste = el("div", "baum-leiste");
      var ueberschrift = el("h2", "baum-titel", "Fachgebiete");
      ueberschrift.append(el("span", "zweig-zaehler", themenText(gesamt)));
      var knoepfe = el("div", "baum-knoepfe");
      var umschalter = el("button", "knopf-leise");
      umschalter.type = "button";
      function alleOffen() {
        return alleKaesten.every(function (d) { return d.open; });
      }
      function beschrifte() {
        umschalter.textContent = alleOffen() ? "Alle zuklappen" : "Alle aufklappen";
      }
      umschalter.addEventListener("click", function () {
        var auf = !alleOffen();
        alleKaesten.forEach(function (d) { d.open = auf; });
        beschrifte();
      });
      knoepfe.append(umschalter);
      leiste.append(ueberschrift, knoepfe);
      /* darunter optional ein Satz zur Reihenfolge (zweig.reihenfolge, 2026-11-29) */
      var raster = el("div", "zweig-gebiete");
      gebiete.forEach(function (gebiet) {
        raster.append(baueGebietKasten(gebiet, gemerkt, alleKaesten));
      });
      /* auch einzelnes Auf-/Zuklappen (oder ein Sprung per #id) ändert die Beschriftung */
      alleKaesten.forEach(function (d) { d.addEventListener("toggle", beschrifte); });
      beschrifte();
      ziel.append(leiste);
      if (zweig.reihenfolge) ziel.append(el("p", "bereich-reihenfolge", zweig.reihenfolge));
      ziel.append(raster, hinweis);
    } else if (gebiete.length === 1) {
      /* Nur ein Fachgebiet: Kapitel direkt zeigen, ohne Aufklappen */
      var flach = el("div", "gebiet-abschnitt gebiet-flach einblenden");
      flach.id = gebiete[0].id;
      flach.append(baueKapitelInhalt(gebiete[0]));
      ziel.append(flach, hinweis);
    }

    /* Wechsel zu den anderen Bereichen */
    var wechsel = el("nav", "bereich-wechsel");
    wechsel.setAttribute("aria-label", "Weitere Bereiche");
    wechsel.append(el("h2", null, "Weitere Bereiche"));
    var liste = el("div", "bereich-wechsel-liste");
    SITE.zweige.forEach(function (z) {
      if (z.id === zweig.id || gebieteVon(z).length === 0) return;
      var a = el("a");
      a.href = zweigLink(z);
      a.setAttribute("data-zweig", z.id);
      a.append(iconElement(z.id), el("span", null, z.name));
      liste.append(a);
    });
    wechsel.append(liste);
    ziel.append(wechsel);

    /* Adresse mit #id: Fachgebiet (bzw. das Fachgebiet eines Kapitels)
       aufklappen und hinscrollen */
    function zeigeZiel() {
      var id = decodeURIComponent(location.hash.slice(1));
      var e = id && document.getElementById(id);
      if (!e) return;
      var kasten = e.closest("details");
      if (kasten) kasten.open = true;
      e.scrollIntoView({ block: "start" });
    }
    zeigeZiel();
    window.addEventListener("hashchange", zeigeZiel);
  }

  /* Kapitel und Themen eines Fachgebiets; auf breiten Bildschirmen zweispaltig */
  function baueKapitelInhalt(gebiet) {
    var inhalt = el("div", "gebiet-inhalt");
    gebiet.kapitel.forEach(function (kap) {
      var gruppe = el("div", "kapitel-gruppe");
      gruppe.id = kapitelId(gebiet, kap);   // Sprungziel für die Brotkrume
      var kt = el("h4", "kapitel-titel", kap.name);
      if (kap.art === "theorie") {
        var notiz = el("span", "kapitel-art", "Theorie");
        notiz.title = "Stoff aus der Theorie-Vorlesung";
        kt.append(notiz);
      }
      gruppe.append(kt);
      inhalt.append(gruppe);
      var ul = el("ul", "themen-liste");
      kap.themen.forEach(function (t) {
        var li = el("li");
        if (t.status === "online") {
          /* Titel in eigenem span: der Hover-Unterstrich soll genau so
             lang sein wie der Text (2026-11-28) */
          var a = themaLink(t);
          a.textContent = "";
          a.append(el("span", "thema-titel", t.titel));
          li.append(a);
        } else {
          var span = el("span", "geplant-eintrag");
          span.append(el("span", null, t.titel), el("span", "geplant-marke", "geplant"));
          li.append(span);
        }
        ul.append(li);
      });
      gruppe.append(ul);
    });
    return inhalt;
  }

  /* Ein Fachgebiet als <details>: Kopf (Icon, Name, Zähler) zum Aufklappen */
  function baueGebietKasten(gebiet, gemerkt, alleKaesten) {
    var z = zaehle(gebiet);
    var kasten = el("details", "gebiet-abschnitt einblenden");
    kasten.id = gebiet.id;
    /* zugeklappt, solange der Besucher nichts anderes gewählt hat:
       die zugeklappte Liste IST der Überblick */
    kasten.open = gemerkt.hasOwnProperty(gebiet.id) ? !!gemerkt[gebiet.id] : false;
    alleKaesten.push(kasten);

    var kopf = el("summary");
    /* kompakte Kopfzeile: Name und Themenzahl in EINER Zeile; der
       Kurztext steht erst im aufgeklappten Teil */
    var titel = el("span", "gebiet-titel");
    titel.append(el("h3", null, gebiet.name),
      el("span", "gebiet-zaehler", themenText(z.gesamt)));
    /* Einstiegs-Empfehlung des Bereichs (zweig.einstieg) auch hier markieren */
    var zw = findeZweig(gebiet.zweig);
    if (zw && zw.einstieg && zw.einstieg.ziel === gebiet.id) {
      titel.append(el("span", "einstieg-marke", "hier anfangen"));
      kasten.classList.add("gebiet-einstieg");
    }
    var pfeil = el("span", "aufklapp-pfeil");
    pfeil.setAttribute("aria-hidden", "true");
    kopf.append(iconElement(gebiet.id), titel, pfeil);
    var inhalt = el("div", "gebiet-aufgeklappt");
    if (gebiet.beschreibung) inhalt.append(el("p", "gebiet-beschreibung", gebiet.beschreibung));
    inhalt.append(baueKapitelInhalt(gebiet));
    kasten.append(kopf, inhalt);

    kasten.addEventListener("toggle", function () {
      gemerkt[gebiet.id] = kasten.open;
      schreibOffen(gemerkt);
    });
    return kasten;
  }

  /* Aufruf aus js/seite.js (DOMContentLoaded), in dieser Reihenfolge */
  Seite.baueUebersichten = function () {
    baueZahlen();
    leiteAlteAdressenUm();
    baueBereiche();
    baueThemenBaum();
    baueBereichSeite();
  };
})(window.Seite);
