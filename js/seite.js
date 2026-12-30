/* =========================================================================
   GEMEINSAMES JAVASCRIPT ALLER SEITEN
   =========================================================================
   Aufgaben dieser Datei (Kern, auf JEDER Seite):
     - KaTeX-Start (starteFormeln), Farbschema mit Hell/Dunkel-Knopf
     - Kopfzeile (Navigation, Themensuche) und Fußzeile
     - Tab-System der Themenseiten (leere Tabs werden ausgeblendet)
     - Seitenleiste mit Inhaltsverzeichnis auf Themenseiten (mit Scrollspy)
     - Brotkrumen + "Weitere Themen"-Links aus js/daten.js
     - Blättern: Pfeile zum vorherigen/nächsten Thema des Fachgebiets
     - Formel-Tooltips (#symbole)
   Weitere Teile (nach dieser Datei einbinden):
     - js/uebersichten.js  Startseite, Themenübersicht, Bereichsseiten
                           (nur auf diesen Seiten)
     - js/effekte.js       Rand-Deko, Einblenden, Effekte, Lese-Fortschritt
                           (auf jeder Seite)

   Jede Seite bindet ein:  js/daten.js, js/seite.js, [js/uebersichten.js,]
   js/effekte.js
   (mit korrektem relativem Pfad). Aus dem Pfad des <script>-Tags wird
   automatisch der Weg zur Website-Wurzel bestimmt – deshalb funktionieren
   alle erzeugten Links in jeder Ordnertiefe, lokal wie auf GitHub Pages.
   ========================================================================= */

/* KaTeX-Start: Seiten mit Formeln binden auto-render so ein –
     <script defer src="…/extern/katex/contrib/auto-render.min.js" onload="starteFormeln()"></script>
   Einstellungen (Begrenzer $…$ und $$…$$) nur hier ändern. */
function starteFormeln() {
  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$",  right: "$",  display: false }
    ]
  });
}

(function () {
  "use strict";

  /* Weg zur Website-Wurzel, z. B. "" (Startseite) oder "../../" (Themenseite) */
  var ROOT = (function () {
    var src = document.currentScript.getAttribute("src");
    return src.slice(0, src.indexOf("js/seite.js"));
  })();

  /* Favicon (Symbol im Browser-Tab) gleich beim Laden setzen, damit es in
     keiner HTML-Datei stehen muss. SVG für aktuelle Browser, PNG für
     Safari, großes PNG für den Startbildschirm von iPhone/iPad.
     Dateien ERZEUGT mit python -X utf8 _social-media/werkzeuge/marke.py */
  (function () {
    var bilder = [
      ["icon", "bilder/favicon-192.png", "image/png", "192x192"],
      ["icon", "bilder/favicon-32.png", "image/png", "32x32"],
      ["apple-touch-icon", "bilder/apple-touch-icon.png", "image/png", "180x180"]
    ];
    bilder.forEach(function (b) {
      var link = document.createElement("link");
      link.rel = b[0];
      link.href = ROOT + b[1];
      link.type = b[2];
      link.sizes = b[3];
      document.head.appendChild(link);
    });
  })();

  /* ---------------------------------------------------------------------
     Icons der Fachgebiete (schlichte Strich-Grafiken, Schlüssel = id des
     Fachgebiets in js/daten.js). Fehlt ein Eintrag, wird "standard"
     genommen – ein neues Fachgebiet funktioniert also auch ohne Icon.
     --------------------------------------------------------------------- */
  var ICONS = {
    /* Hauptzweige */
    methoden:      '<path d="M3.5 20.5L20.5 3.5M3.5 20.5h17M3.5 20.5V3.5"/><path d="M8 20.5v-2M12.5 20.5v-2M17 20.5v-2M3.5 16h2M3.5 11.5h2M3.5 7h2"/>',
    physik:        '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="10" ry="3.8"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(-60 12 12)"/>',
    mathematik:    '<path d="M4 20V4M4 20h16"/><path d="M4.5 16.5c4.5 0 5-9 9.5-9 3 0 4.5 2.5 5.5 4.5"/>',
    kosmos:        '<circle cx="12" cy="12" r="5.2"/><path d="M17 9.6c3.3-1 5.4-.8 5.6.2.4 1.6-4.3 4.4-10.4 6.3S1.8 18.6 1.4 17c-.2-1 1.4-2.3 4.2-3.6"/>',
    alltagsphysik: '<path d="M9.5 18h5M10.3 21h3.4"/><path d="M8.6 14.6a6 6 0 1 1 6.8 0c-.9.7-1.4 1.7-1.4 3.4h-4c0-1.7-.5-2.7-1.4-3.4z"/>',
    /* Fachgebiete */
    rechenmethoden:'<path d="M4 20h16M4 20V4"/><path d="M4 20L17 7"/><path d="M11 7h6v6"/>',
    mechanik:      '<circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(-28 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(28 12 12)"/>',
    thermodynamik: '<path d="M14 14.8V4.5a2 2 0 1 0-4 0v10.3a4.3 4.3 0 1 0 4 0z"/><path d="M12 8.5v6.8"/>',
    "schwingungen-wellen": '<path d="M2 12c1.7-6 3.3-6 5 0s3.3 6 5 0 3.3-6 5 0 3.3 6 5 0"/>',
    elektrodynamik:'<path d="M13 2L5 13.5h6L10 22l8-11.5h-6z"/>',
    optik:         '<path d="M12 3c2.2 3 2.2 15 0 18-2.2-3-2.2-15 0-18z"/><path d="M1.5 8H12l9.5 4M1.5 16H12l9.5-4"/>',
    relativitaet:  '<path d="M5 3.5l14 17M19 3.5L5 20.5"/><ellipse cx="12" cy="3.5" rx="7" ry="1.6"/><ellipse cx="12" cy="20.5" rx="7" ry="1.6"/>',
    quantenphysik: '<path d="M1.5 12h3c1.2 0 1.6-3 2.6-3s1.6 7 2.7 7 1.5-11 2.2-11 1.1 11 2.2 11 1.7-7 2.7-7 1.4 3 2.6 3h3"/>',
    atomphysik:    '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="10"/><circle cx="18" cy="12" r="1.1" fill="currentColor"/>',
    festkoerper:   '<path d="M4.5 4.5h15M4.5 12h15M4.5 19.5h15M4.5 4.5v15M12 4.5v15M19.5 4.5v15"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',
    kernphysik:    '<circle cx="9.3" cy="10" r="3.3"/><circle cx="14.7" cy="10" r="3.3"/><circle cx="12" cy="14.6" r="3.3"/>',
    analysis:      '<path d="M15.5 3.2c-2-.8-3.6.2-4 2.8l-1.9 12c-.4 2.6-2 3.6-4 2.8"/><path d="M15 15.5l4 4M19 15.5l-4 4"/>',
    "lineare-algebra": '<path d="M7 4H4v16h3M17 4h3v16h-3"/><path d="M8.5 8.5h1M14.5 8.5h1M8.5 15.5h1M14.5 15.5h1"/>',
    dgl:           '<path d="M12 12c.6-1.1 2.3-.8 2.4.6.2 1.8-2 3-3.7 2.3-2.5-1-2.8-4.4-.9-6.2 2.6-2.4 7-1.4 8.3 1.8 1.6 4-1.4 8.2-5.6 8.4C7.3 19.1 3.6 15.2 4.2 10.5"/><path d="M2.6 12.5l1.6-2 2 1.6"/>',
    funktionentheorie: '<path d="M2.5 12h19M12 2.5v19"/><circle cx="12" cy="12" r="6.3"/><path d="M16.2 5.6l1.9 1.6-1.4 2.1"/>',
    astrophysik:   '<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z"/>',
    "zum-spielen": '<circle cx="12" cy="12" r="9.3"/><path d="M10 8.2l6 3.8-6 3.8z"/>',
    universum:     '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><path d="M8.6 10.2c2.2-1.1 4.6-1.1 6.8 0"/>',
    landkarte:     '<circle cx="5" cy="5.5" r="2.2"/><circle cx="18.5" cy="8" r="2.2"/><circle cx="7" cy="18.5" r="2.2"/><circle cx="17" cy="19" r="2.2"/><path d="M6.8 7l9.6 0.8M5.6 7.7l1 8.6M16.6 9.8L8.7 17M18.2 10.2l-0.9 6.6"/>',
    formelsammlung:'<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
    glossar:       '<path d="M5 4.5h10.5a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h10.5"/><path d="M9 8.5h6"/>',
    "energie-leiter": '<path d="M7 2.5v19M17 2.5v19M7 6h10M7 10h10M7 14h10M7 18h10"/>',
    "kosmischer-ausweis": '<rect x="2.5" y="5" width="19" height="14" rx="2.2"/><circle cx="8.2" cy="11.2" r="2.3"/><path d="M13.5 9.5h5M13.5 13h5M5.5 16h6"/>',
    "himmel-heute": '<path d="M2.5 19.5h19"/><path d="M13.6 4.2a5.6 5.6 0 1 0 5.6 7.6 4.6 4.6 0 0 1-5.6-7.6z"/><path d="M5 5v2.4M3.8 6.2h2.4M5.6 13.4v1.8M4.7 14.3h1.8"/>',
    "mitmachen": '<path d="M9 11.5V5.2a1.6 1.6 0 0 1 3.2 0v5.3l5 1.1c1.2.3 1.9 1.3 1.7 2.5l-.8 4.2a3 3 0 0 1-3 2.4h-3.3a3 3 0 0 1-2.3-1.1L5.3 15a1.5 1.5 0 0 1 2.2-2z"/>',
    "mythen-check": '<rect x="6.5" y="4" width="11" height="16" rx="1.8"/><path d="M9.6 12.2l1.8 1.8 3.2-3.8"/><path d="M3.8 9.5L1.8 12l2 2.5M20.2 9.5l2 2.5-2 2.5"/>',
    alltag:        '<path d="M9.5 18h5M10.3 21h3.4"/><path d="M8.6 14.6a6 6 0 1 1 6.8 0c-.9.7-1.4 1.7-1.4 3.4h-4c0-1.7-.5-2.7-1.4-3.4z"/>',
    standard:      '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3 2"/>'
  };

  function iconElement(id) {
    var huelle = document.createElement("span");
    huelle.className = "karten-icon";
    huelle.setAttribute("aria-hidden", "true");
    huelle.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + (ICONS[id] || ICONS.standard) + '</svg>';
    return huelle;
  }

  /* ---------------------------------------------------------------------
     Farbschema: data-theme am <html>-Element ist IMMER gesetzt ("light"
     oder "dark"); das CSS kennt nur :root[data-theme="dark"]
     (css/teile/variablen.css). Standard ohne Wahl: dunkel (Wunsch des
     Betreibers 2026-12-01). Die Wahl wird als "dark.<Zeitstempel>" an
     drei Stellen gemerkt, die neueste gewinnt:
       1. localStorage "farbschema" (reicht online für alle Seiten/Tabs),
       2. window.name (bleibt im selben Browser-Tab beim Seitenwechsel),
       3. nur unter file://: Anhang ?farbe=… an internen Links, weil
          Firefox dort jeder Datei einen eigenen localStorage gibt.
     --------------------------------------------------------------------- */
  var SCHEMA_STANDARD = "dark";
  var schemaGemerkt = "";               // neueste Wahl mit Zeitstempel
  function zerlegSchema(s) {
    var m = /^(dark|light)(?:\.(\d+))?$/.exec(s || "");
    return m ? { wert: m[1], zeit: +(m[2] || 0), text: s } : null;
  }
  function lesSchema() {
    var kand = [], m;
    try { kand.push(zerlegSchema(localStorage.getItem("farbschema"))); } catch (e) {}
    m = /(?:^|;)farbschema=([a-z]+(?:\.\d+)?)/.exec(window.name || "");
    if (m) kand.push(zerlegSchema(m[1]));
    m = /[?&]farbe=([a-z]+(?:\.\d+)?)/.exec(location.search);
    if (m) kand.push(zerlegSchema(m[1]));
    var best = null;
    kand.forEach(function (k) { if (k && (!best || k.zeit > best.zeit)) best = k; });
    return best;
  }
  function merkSchema(text) {
    schemaGemerkt = text;
    try { if (localStorage.getItem("farbschema") !== text) localStorage.setItem("farbschema", text); } catch (e) {}
    try { window.name = "farbschema=" + text; } catch (e) {}
  }
  function setzSchema(wert) {
    if (wert !== "dark" && wert !== "light") wert = SCHEMA_STANDARD;
    document.documentElement.setAttribute("data-theme", wert);
    var knopf = document.querySelector(".schema-knopf");
    if (knopf) knopf.textContent = wert === "dark" ? "☀" : "☾";
  }
  function wendSchemaAn() {
    var s = lesSchema();
    if (s) merkSchema(s.text);
    setzSchema(s ? s.wert : null);
  }
  wendSchemaAn(); // sofort anwenden, bevor die Seite gezeichnet wird
  // Zurück-Knopf (Seite aus dem Zwischenspeicher) und andere offene Tabs
  window.addEventListener("pageshow", function (e) { if (e.persisted) wendSchemaAn(); });
  window.addEventListener("storage", function (e) { if (e.key === "farbschema") wendSchemaAn(); });

  // Unter file:// die Wahl an interne Links hängen, kurz bevor sie benutzt
  // werden (auch Mittelklick/neuer Tab, Tippen, Tastatur).
  if (location.protocol === "file:") {
    var haengSchemaAn = function (e) {
      if (!schemaGemerkt) return;
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      var h = a.getAttribute("href");
      if (!h || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(h)) return;   // Anker, extern, mailto
      var stelle = h.indexOf("#");
      var pfad = stelle < 0 ? h : h.slice(0, stelle), anker = stelle < 0 ? "" : h.slice(stelle);
      if (!/\.html(\?|$)/.test(pfad)) return;
      pfad = pfad.replace(/([?&])farbe=[^&]*(&|$)/, "$1").replace(/[?&]$/, "");
      a.setAttribute("href", pfad + (pfad.indexOf("?") < 0 ? "?" : "&") + "farbe=" + schemaGemerkt + anker);
    };
    ["mousedown", "touchstart", "focusin", "click", "auxclick", "contextmenu"].forEach(function (ev) {
      document.addEventListener(ev, haengSchemaAn, true);
    });
  }

  function aktuellDunkel() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  /* ---------------------------------------------------------------------
     Hilfsfunktionen
     --------------------------------------------------------------------- */
  function el(tag, klasse, inhalt) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (inhalt !== undefined) e.textContent = inhalt;
    return e;
  }

  /* Thema anhand seiner id in SITE finden; liefert auch Gebiet und Kapitel */
  function findeThema(id) {
    for (var g = 0; g < SITE.fachgebiete.length; g++) {
      var gebiet = SITE.fachgebiete[g];
      for (var k = 0; k < gebiet.kapitel.length; k++) {
        var kapitel = gebiet.kapitel[k];
        for (var t = 0; t < kapitel.themen.length; t++) {
          if (kapitel.themen[t].id === id) {
            return { gebiet: gebiet, kapitel: kapitel, thema: kapitel.themen[t] };
          }
        }
      }
    }
    return null;
  }

  function themaLink(thema) {
    var a = el("a", null, thema.titel);
    a.href = ROOT + thema.datei;
    return a;
  }

  /* Themen eines Gebiets zählen: {online: n, gesamt: m} */
  function zaehle(gebiet) {
    var online = 0, gesamt = 0;
    gebiet.kapitel.forEach(function (kap) {
      kap.themen.forEach(function (t) {
        gesamt++;
        if (t.status === "online") online++;
      });
    });
    return { online: online, gesamt: gesamt };
  }

  /* Hauptzweige: Zweig-Objekt zu einer id, seine Fachgebiete, seine Zählung */
  /* Kapitel haben in daten.js keine id – sie wird aus Fachgebiet und Name
     gebildet, z. B. "mechanik-kinematik" (Sprungziel im Themenbaum) */
  function kapitelId(gebiet, kap) {
    var name = kap.name.toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return gebiet.id + "-" + name;
  }

  function findeZweig(id) {
    var zweige = SITE.zweige || [];
    for (var i = 0; i < zweige.length; i++) {
      if (zweige[i].id === id) return zweige[i];
    }
    return null;
  }
  function gebieteVon(zweig) {
    return SITE.fachgebiete.filter(function (g) { return g.zweig === zweig.id; });
  }
  function zaehleZweig(zweig) {
    var summe = { online: 0, gesamt: 0 };
    gebieteVon(zweig).forEach(function (g) {
      var z = zaehle(g);
      summe.online += z.online;
      summe.gesamt += z.gesamt;
    });
    return summe;
  }

  /* Link zur Bereichsseite eines Hauptzweigs (optional mit Sprungziel) */
  function zweigLink(zweig, ziel) {
    return ROOT + (zweig.datei || "themen/index.html") + (ziel ? "#" + ziel : "");
  }

  /* ---------------------------------------------------------------------
     Kopf- und Fußzeile
     --------------------------------------------------------------------- */
  /* Logo: ψ mit Umlaufbahn, wie auf YouTube. ERZEUGT mit
     python -X utf8 _social-media/werkzeuge/marke.py --web
     (nicht von Hand ändern; Farben in css/teile/kopf-fuss.css) */
  var LOGO_SVG = '<svg class="marke-zeichen" viewBox="0 0 150 150" aria-hidden="true" focusable="false"><clipPath id="marke-clip"><circle cx="75" cy="75" r="51"/></clipPath><ellipse class="marke-bahn" cx="75" cy="75" rx="72" ry="23" transform="rotate(-22 75 75)"/><circle class="marke-scheibe" cx="75" cy="75" r="51"/><path id="marke-psi" class="marke-psi-aussen" d="M34.7 47.3 L34.5 45.1 L34.4 43.3 L35 41.8 L35.7 40.5 L36.4 39.5 L37.3 38.6 L38.3 38.1 L39.4 37.9 L40.5 38 L41.5 38.5 L42.5 39.4 L43.3 40.6 L43.9 42.4 L44.2 44.6 L44.3 48.1 L44.3 52 L44.5 56 L44.9 60 L45.7 64.1 L46.9 68.2 L48.5 72.1 L50.5 75.8 L53 79.2 L56 82.3 L59.5 84.8 L63.6 86.6 L68.1 87.7 L73 88 L78.1 87.6 L82.8 86.3 L87 84.3 L90.6 81.7 L93.7 78.6 L96.3 75.1 L98.5 71.3 L100.4 67.4 L102.1 63.3 L103.6 59.1 L105 54.9 L106.1 50.7 L107 46.5 L107.8 42.5 L108.3 40.5 L108.9 38.7 L109.5 37.1 L110.3 35.6 L111.1 34.4 L112 33.3 L112.9 32.4 L113.8 31.6 L114.8 31 L115.8 30.4 L117 30 L118.2 29.8 L119.5 29.7 L120.9 29.8 L121.3 29.7 L121.7 29.5 L121.8 29.1 L121.7 28.7 L121.5 28.3 L121.1 28.2 L119.6 28 L118.1 28 L116.6 28.1 L115.1 28.3 L113.7 28.8 L112.4 29.5 L111.1 30.3 L109.9 31.4 L108.9 32.7 L107.8 34.1 L106.9 35.7 L105.9 37.4 L105 39.4 L104.2 41.5 L102.8 45.3 L101.4 49.3 L100 53.3 L98.6 57.3 L97.1 61.2 L95.3 64.8 L93.2 68.2 L91 71.2 L88.6 73.8 L86 75.9 L83.2 77.6 L80.2 78.9 L76.8 79.7 L73 80 L69.5 79.6 L66.6 78.6 L64.3 77.2 L62.4 75.5 L60.7 73.3 L59.2 70.8 L58 67.9 L56.8 64.8 L55.8 61.3 L54.7 57.8 L53.5 54.2 L52.2 50.5 L51 46.9 L49.8 43.4 L48.5 40.5 L47 38.2 L45.4 36.4 L43.5 35.1 L41.5 34.3 L39.5 34 L37.4 34.2 L35.4 34.8 L33.4 35.8 L31.6 37.2 L30.1 39.1 L29 41.5 L27.9 44 L27.3 46.7 L27.7 48.6 L28.9 50.1 L30.7 50.7 L32.6 50.3 L34.1 49.1ZM27.1 47A3.9 3.9 0 1 0 34.9 47A3.9 3.9 0 1 0 27.1 47ZM81.8 14.8 L80.6 20.2 L79 25.8 L77.7 31.5 L76.8 37.5 L75.7 43.5 L74.5 49.7 L73.2 55.9 L72 62.1 L70.9 68.4 L69.9 74.7 L69.2 81 L68.7 87.3 L68.3 93.5 L68 99.5 L67.7 103.2 L67.3 106.7 L66.7 109.9 L65.9 112.9 L65 115.7 L64 118.2 L63 120.5 L61.9 122.5 L60.7 124.3 L59.3 125.8 L57.6 127 L55.7 127.8 L53.5 128.2 L51.1 128.1 L49.9 127.9 L48.8 127.5 L47.9 127.1 L47.1 126.6 L46.5 126.2 L46 125.8 L45.7 125.4 L45.6 124.9 L45.6 124.6 L45.7 124.3 L46 124 L46.2 123.8 L46.5 123.5 L46.9 122.9 L47.5 121.2 L47.1 119.4 L45.9 118.1 L44.2 117.5 L42.4 117.9 L41.1 119.1 L40.4 120.2 L39.9 121.7 L39.8 123.2 L40 124.6 L40.4 126 L41 127.2 L41.8 128.3 L42.7 129.2 L43.7 130.1 L44.9 130.8 L46.3 131.3 L47.7 131.6 L49.2 131.8 L50.9 131.9 L53.8 131.8 L56.6 131.4 L59.2 130.6 L61.7 129.5 L64.1 127.9 L66.3 126 L68.2 123.8 L70 121.2 L71.4 118.2 L72.6 115 L73.6 111.7 L74.5 108.1 L75.3 104.3 L76 100.5 L77 94.4 L78 88.3 L78.9 82.1 L79.6 75.9 L80.2 69.5 L80.7 63.2 L81 56.9 L81.4 50.6 L81.8 44.4 L82.4 38.3 L83.2 32.3 L83.6 26.5 L83.7 20.7 L84.2 15.2 L84.1 14.6 L83.8 14.1 L83.2 13.8 L82.6 13.9 L82.1 14.2ZM40.3 121A3.7 3.7 0 1 0 47.7 121A3.7 3.7 0 1 0 40.3 121Z"/><use class="marke-psi" href="#marke-psi" clip-path="url(#marke-clip)"/><path class="marke-luecke" clip-path="url(#marke-clip)" d="M141.8 48.0A72 23 -22 0 1 8.2 102.0"/><path class="marke-bahn" d="M141.8 48.0A72 23 -22 0 1 8.2 102.0"/><circle class="marke-elektron" cx="16.3" cy="108.0" r="7.2"/></svg>';

  function baueKopf() {
    var header = el("header", "seitenkopf");
    var innen = el("div", "seitenkopf-innen");

    var marke = el("a", "marke");
    marke.href = ROOT + "index.html";
    var symbol = el("span", "marke-symbol");
    symbol.innerHTML = LOGO_SVG;
    marke.append(symbol, el("span", null, "Astrophysikus"));

    /* Menü: "Themen" klappt die Bereiche auf, daneben die Themensuche.
       Zur Startseite führt das Logo. */
    var nav = el("nav", "hauptnav");
    nav.setAttribute("aria-label", "Hauptmenü");
    var hier = location.pathname.replace(/\\/g, "/");
    nav.append(baueThemenMenue(hier.indexOf("/themen/") !== -1),
      baueSuche());

    var knopf = el("button", "schema-knopf");
    knopf.type = "button";
    knopf.setAttribute("aria-label", "Farbschema umschalten");
    function beschrifte() { knopf.textContent = aktuellDunkel() ? "☀" : "☾"; }
    beschrifte();
    knopf.addEventListener("click", function () {
      var neu = aktuellDunkel() ? "light" : "dark";
      merkSchema(neu + "." + Date.now());
      setzSchema(neu);
      beschrifte();
    });

    innen.append(marke, nav, knopf);
    header.append(innen);
    document.body.prepend(header);

    /* Sprunglink für Tastatur und Vorleseprogramme (2026-12-04, WCAG 2.4.1):
       erstes Element der Seite, nur sichtbar, wenn er den Fokus hat. */
    var main = document.querySelector("main");
    if (main) {
      if (!main.id) main.id = "inhalt";
      main.tabIndex = -1;
      var sprung = el("a", "sprung-link", "Zum Inhalt springen");
      sprung.href = "#" + main.id;
      sprung.addEventListener("click", function (ev) {
        ev.preventDefault();
        main.focus({ preventScroll: true });
        main.scrollIntoView();
      });
      document.body.prepend(sprung);
    }
  }

  /* Aufklappmenü "Themen": öffnet per Klick/Antippen, mit Maus auch beim
     Überfahren. Schließt bei Klick daneben, Esc oder wenn der Fokus das
     Menü verlässt. */
  function baueThemenMenue(aktiv) {
    var huelle = el("div", "nav-menue");
    var knopf = el("button", "nav-knopf" + (aktiv ? " aktiv" : ""));
    knopf.type = "button";
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-controls", "themen-menue");
    var pfeil = el("span", "nav-pfeil");
    pfeil.setAttribute("aria-hidden", "true");
    knopf.append(el("span", null, "Themen"), pfeil);

    /* Inhalt (seit 2026-12-24, Wahl des Betreibers): EIN Aufbau, zwei
       Ansichten, umgeschaltet nur im CSS (kopf-fuss.css):
         PC und Tablet  alle Fachgebiete offen in drei Spalten, ohne Bilder
         Handy          Bildkacheln der Bereiche, ohne Fachgebiete
       Jeder Bereich ist ein Block: Kopf-Link (Bild, Icon, Name) zur
       Bereichsseite, darunter die Links zu den Fachgebieten. */
    var menue = el("div", "themen-menue");
    menue.id = "themen-menue";
    var seiteId = document.body.getAttribute("data-seite");
    var hierThema = findeThema(document.body.getAttribute("data-thema"));

    function block(id, name, href, inhalt, istHier) {
      var b = el("section", "menue-block");
      b.setAttribute("data-zweig", id);
      var kopf = el("a", "menue-kopf");
      kopf.href = href;
      if (istHier) kopf.setAttribute("aria-current", "page");
      var bild = el("img");
      bild.loading = "lazy";   /* am PC ausgeblendet, wird dort also nie geladen */
      bild.alt = "";
      bild.src = ROOT + "bilder/menue/" + id + ".jpg";
      kopf.append(bild, iconElement(id), el("span", "menue-name", name));
      b.append(kopf, inhalt);
      return b;
    }

    /* Block eines Bereichs mit seinen Fachgebieten; hat er nur eines
       (z. B. Mathe-Grundlagen), stehen dort dessen Kapitel */
    function zweigBlock(id) {
      var z = findeZweig(id), gebiete = gebieteVon(z), liste = el("ul");
      function zeile(name, ziel, istHier) {
        var li = el("li"), a = el("a", null, name);
        a.href = zweigLink(z, ziel);
        if (istHier) a.setAttribute("aria-current", "true");
        li.append(a);
        liste.append(li);
      }
      if (gebiete.length === 1) {
        gebiete[0].kapitel.forEach(function (k) {
          zeile(k.name, kapitelId(gebiete[0], k), hierThema && hierThema.kapitel === k);
        });
      } else {
        gebiete.forEach(function (g) { zeile(g.name, g.id, hierThema && hierThema.gebiet === g); });
      }
      return block(id, z.name, zweigLink(z), liste, document.body.getAttribute("data-zweig") === id);
    }

    function spalte() {
      var s = el("div", "menue-spalte");
      Array.prototype.forEach.call(arguments, function (k) { s.append(k); });
      return s;
    }

    /* „Zum Mitmachen“ (SITE.mitmachen): PC oben in der dritten Spalte, am
       Handy per CSS ganz oben (order). Der Kopf ist kein Link, es gibt keine
       eigene Bereichsseite. */
    function mitmachBlock() {
      var b = el("section", "menue-block menue-mitmachen");
      var kopf = el("p", "menue-kopf"), liste = el("ul");
      kopf.append(iconElement("mitmachen"), el("span", "menue-name", "Zum Mitmachen"));
      SITE.mitmachen.forEach(function (x) {
        var li = el("li"), a = el("a");
        a.href = ROOT + x.datei;
        if (x.id === seiteId) a.setAttribute("aria-current", "page");
        a.append(iconElement(x.id), el("span", null, x.name));
        li.append(a);
        liste.append(li);
      });
      b.append(kopf, liste);
      return b;
    }

    /* Die Spalten sind von Hand verteilt, damit sie etwa gleich lang werden.
       Die Gruppenköpfe (menue-gruppe) sieht man nur am Handy. */
    var raster = el("div", "menue-raster");
    raster.append(
      spalte(el("p", "menue-gruppe", "Physik von Grund auf"), zweigBlock("physik"), zweigBlock("methoden")),
      spalte(zweigBlock("mathematik"), el("p", "menue-gruppe", "Zum Staunen und Ausprobieren"), zweigBlock("kosmos")),
      spalte(mitmachBlock(), zweigBlock("alltagsphysik"),
        block("universum", "Interaktives Universum", ROOT + "themen/interaktives-universum.html",
          el("p", "menue-zeile", "Große 3D-Modelle, in denen du selbst steuerst"), seiteId === "universum"),
        block(SITE.spielseite.id, SITE.spielseite.name, ROOT + SITE.spielseite.datei,
          el("p", "menue-zeile", SITE.spielseite.zeile), seiteId === SITE.spielseite.id)));

    /* Werkzeug-Seiten (SITE.extras) als schmale Zeile unten */
    var fuss = el("div", "menue-fuss");
    SITE.extras.forEach(function (x) {
      var a = el("a");
      a.href = ROOT + x.datei;
      if (x.id === seiteId) a.setAttribute("aria-current", "page");
      a.append(iconElement(x.id), el("span", null, x.name));
      fuss.append(a);
    });
    var alle = el("a", "menue-alle", "Alle Bereiche");
    alle.href = ROOT + "themen/index.html";
    fuss.append(alle);
    menue.append(raster, fuss);
    huelle.append(knopf, menue);

    var offen = false, perHover = false, zeit = null;
    function setze(zustand) {
      offen = zustand;
      knopf.setAttribute("aria-expanded", String(zustand));
      huelle.classList.toggle("offen", zustand);
    }
    knopf.addEventListener("click", function () {
      /* per Maus schon geöffnet: Klick lässt es offen (statt zu schließen) */
      if (offen && perHover) { perHover = false; return; }
      perHover = false;
      setze(!offen);
    });
    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      huelle.addEventListener("mouseenter", function () {
        clearTimeout(zeit);
        if (!offen) { setze(true); perHover = true; }
      });
      huelle.addEventListener("mouseleave", function () {
        if (perHover) zeit = setTimeout(function () { setze(false); perHover = false; }, 200);
      });
    }
    document.addEventListener("click", function (ev) {
      if (offen && !huelle.contains(ev.target)) { setze(false); perHover = false; }
    });
    document.addEventListener("keydown", function (ev) {
      if (offen && ev.key === "Escape") { setze(false); perHover = false; knopf.focus(); }
    });
    huelle.addEventListener("focusout", function (ev) {
      if (offen && ev.relatedTarget && !huelle.contains(ev.relatedTarget)) {
        setze(false); perHover = false;
      }
    });
    return huelle;
  }

  /* ---------------------------------------------------------------------
     Themensuche in der Kopfzeile (Lupe neben "Themen"). Sie findet die
     Online-Themen, die Werkzeug-Seiten und die 3D-Modelle aus js/daten.js:
     über Titel, Fachgebiet, Kapitel, id, das Feld "stichworte", die Liste
     SITE.suchwoerter und den Suchindex (Begriffe, Überschriften und
     häufige Hauptwörter der Seite). Groß-/Kleinschreibung und Umlaute
     (ä = ae) sind egal. Füllwörter („warum ist der …“) zählen nicht, alle
     übrigen Wörter müssen vorkommen. Öffnen per Klick, mit "/"
     oder Strg+K; Pfeiltasten wählen, Enter öffnet, Esc schließt.
     --------------------------------------------------------------------- */
  var SUCH_MAX = 8;   /* höchstens so viele Treffer zeigen */

  /* NFKD zerlegt Buchstaben mit Akzent (é → e + Akzent) und macht aus
     hochgestellten Ziffern normale: „mc²“ → „mc2“ */
  function normiere(text) {
    return String(text).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  /* Wie normiere(), aber ganz ohne Lücken. So sind „Schwarzschildradius“
     und „Schwarzschild-Radius“ oder „E=mc²“ und „E = mc²“ dasselbe. */
  function eng(text) { return normiere(text).replace(/ /g, ""); }

  var suchBestand = null;
  function suchEintraege() {
    if (suchBestand) return suchBestand;
    suchBestand = [];
    SITE.fachgebiete.forEach(function (g) {
      g.kapitel.forEach(function (k) {
        k.themen.forEach(function (t) {
          if (t.status !== "online") return;
          var woerter = (t.stichworte || []).concat((SITE.suchwoerter || {})[t.id] || []);
          suchBestand.push({
            thema: t, gebiet: g, kapitel: k, woerter: woerter,
            titel: " " + normiere(t.titel),
            rest: " " + normiere([g.name, k.name, t.id].concat(woerter, t.suchziel || []).join(" ")),
            stichworte: woerter.map(eng),
            suchziel: (t.suchziel || []).map(eng)
          });
        });
      });
    });
    /* Seiten ohne Fachgebiet; bereich = Name in der Trefferliste */
    function nimmSeite(x, bereich, datei, icon) {
      suchBestand.push({
        thema: { id: x.id, titel: x.name, datei: datei, status: "online" },
        gebiet: { id: icon, name: bereich }, kapitel: { name: x.zeile },
        woerter: x.stichworte || [],
        titel: " " + normiere(x.name),
        rest: " " + normiere([x.zeile].concat(x.stichworte || [], x.suchziel || []).join(" ")),
        stichworte: (x.stichworte || []).map(eng),
        suchziel: (x.suchziel || []).map(eng)
      });
    }
    /* Werkzeug-Seiten (Landkarte, Formelsammlung …) */
    (SITE.extras || []).forEach(function (x) { nimmSeite(x, x.bereich || "Nachschlagen", x.datei, x.id); });
    /* „Zum Mitmachen“ (Himmel heute Abend, Mythen-Check …) */
    (SITE.mitmachen || []).forEach(function (x) { nimmSeite(x, "Zum Mitmachen", x.datei, x.id); });
    /* 3D-Modelle des Interaktiven Universums */
    (SITE.modelle || []).forEach(function (x) {
      nimmSeite(x, "3D-Modell", "themen/universum/" + x.id + ".html", "universum");
    });
    /* Sammelseite „Zum Spielen“ */
    if (SITE.spielseite) nimmSeite(SITE.spielseite, "Zum Ausprobieren", SITE.spielseite.datei, "universum");
    return suchBestand;
  }

  /* Suchwörter je Thema (Glossar-Begriffe, Zwischenüberschriften,
     kursive Fachwörter) aus js/suchindex-daten.js, ERZEUGT von
     werkzeuge/suchindex.py. Die Datei ist groß (ca. 170 KB) und wird
     darum erst geladen, wenn jemand die Suche öffnet. Ein <script>-Tag
     funktioniert auch unter file:// (fetch() dagegen nicht). */
  var suchIndexLaedt = false;
  function ladeSuchIndex(fertig) {
    if (window.SUCHINDEX || suchIndexLaedt) return;
    suchIndexLaedt = true;
    var s = document.createElement("script");
    s.src = ROOT + "js/suchindex-daten.js";
    s.onload = fertig;
    document.head.append(s);
  }

  /* Die Suchwörter eines Themas, normiert wie die Anfrage:
     { text, norm, anker, art } – art b = Begriff, u = Überschrift,
     w = Fachwort im Text, t = häufiges Hauptwort der Seite (im Index
     stehen alle zusammen in einem Eintrag, das spart Platz).
     Ohne geladenen Index: leere Liste. */
  function indexVon(e) {
    if (e.index) return e.index;
    if (!window.SUCHINDEX) return [];
    e.index = [];
    (window.SUCHINDEX[e.thema.id] || []).forEach(function (x) {
      (x[2] === "t" ? x[0].split(" ") : [x[0]]).forEach(function (text) {
        e.index.push({ text: text, norm: " " + normiere(text), eng: eng(text), anker: x[1], art: x[2] });
      });
    });
    return e.index;
  }

  /* Wörter, die beim Suchen nichts sagen. Wer „Warum ist Eis glatt?“
     eintippt, sucht „Eis glatt“. Geschrieben wie nach normiere() (ü = ue). */
  var FUELLWOERTER = {};
  ("warum wieso weshalb wie was wer wo wann woher wohin welche welcher welches ist sind war wird werden " +
   "sehen sieht geht kommt hat haben kann koennen gibt macht passiert funktioniert der die das den dem des ein eine einen einem einer " +
   "und oder von vom zum zur zu im in am an auf bei mit fuer man ich du wir es er sie sich nicht " +
   "eigentlich einfach erklaert erklaerung bedeutet heisst").split(" ")
    .forEach(function (w) { FUELLWOERTER[w] = true; });

  /* Die Wörter der Anfrage ohne Füllwörter; besteht sie nur aus
     Füllwörtern (oder ist sie noch nicht fertig getippt), bleiben alle */
  function suchWoerter(anfrage) {
    var alle = normiere(anfrage).split(" ").filter(Boolean);
    var ohne = alle.filter(function (w) { return !FUELLWOERTER[w]; });
    return ohne.length ? ohne : alle;
  }

  /* Treffer nach Punkten, je Suchwort der beste Fund:
       Wortanfang im Titel 4, Glossar-Begriff (Wortanfang) 3,
       irgendwo im Titel 2, Fachgebiet/Kapitel/Stichwort 1,
       Überschrift oder Fachwort (Wortanfang) 1, Begriff mitten im
       Wort 1 („pendel“ in „Fadenpendel“), Überschrift/Fachwort mitten
       im Wort 0,5, häufiges Hauptwort der Seite (Wortanfang) 0,5.
     Jedes Suchwort muss irgendwo vorkommen. Kurze Wörter (bis 3 Zeichen)
     zählen im Titel nur am Anfang oder Ende eines Worts, sonst fände
     „ISS“ die Poisson-Gleichung.
     Gleichstand: mehr Funde im Index zuerst (wer „Pendel“ sucht, will
     das Thema mit Feder-, Faden- und Sekundenpendel), sonst Reihenfolge
     in daten.js.
     Zusammen oder getrennt geschrieben ist egal (ab 4 Zeichen).
     Steht die ganze Anfrage im Feld „suchziel“ eines Themas (js/daten.js),
     kommt es zuerst: Wer „Quantenmechanik“ sucht, landet beim Einstieg
     und nicht bei der Dirac-Gleichung.
     Kam ein Wort nicht im Titel vor, merkt sich der Treffer den
     Fund im Index (grund): Die Liste zeigt ihn an, und der Link springt
     direkt zum passenden Abschnitt. */
  function sucheGenau(anfrage) {
    var woerter = suchWoerter(anfrage);
    var ganz = woerter.join("");
    if (woerter.length === 0) return [];
    var treffer = [];
    suchEintraege().forEach(function (e, nr) {
      var punkte = 0, grund = null, grundPunkte = 0, funde = 0;
      for (var i = 0; i < woerter.length; i++) {
        var w = woerter[i], beste = 0, fund = null;
        if (e.titel.indexOf(" " + w) !== -1) beste = 4;
        else if (w.length > 1 && (w.length > 3 ? e.titel : e.titel + " ").indexOf(w.length > 3 ? w : w + " ") !== -1) beste = 2;
        else if (e.rest.indexOf(" " + w) !== -1) beste = 1;
        else if (w.length >= 4 && e.stichworte.some(function (s) { return s.indexOf(w) === 0; })) beste = 1;
        if (beste < 4) {
          indexVon(e).forEach(function (x) {
            var p = 0;
            if (x.art === "t") p = x.norm.indexOf(" " + w) === 0 ? 0.5 : 0;
            else if (x.norm.indexOf(" " + w) !== -1 || (w.length >= 4 && x.eng.indexOf(w) === 0)) p = x.art === "b" ? 3 : 1;
            else if (w.length >= 4 && x.norm.indexOf(w) !== -1) p = x.art === "b" ? 1 : 0.5;
            if (p) funde++;
            if (p > beste) { beste = p; fund = x; }
          });
        }
        if (!beste) return;
        punkte += beste;
        if (fund && beste > grundPunkte) { grund = fund; grundPunkte = beste; }
      }
      /* Alle Suchwörter in EINEM Begriff oder einer Überschrift („Warum fällt
         der Mond nicht herunter?“): Das ist ein echter Treffer, auch wenn
         einzelne Wörter nur mitten im Wort passen („runter“). Außerdem nennt
         die Liste dann diese Stelle und nicht die erste mit einem der Wörter. */
      if (woerter.length > 1) {
        var amStueck = indexVon(e).filter(function (x) {
          return x.art !== "t" && woerter.every(function (w) {
            return x.norm.indexOf(w.length >= 4 ? w : " " + w) !== -1;
          });
        })[0];
        if (amStueck) {
          punkte = Math.max(punkte, woerter.length);
          if (grund) grund = amStueck;
        }
      }
      /* Feld suchziel: besser als jeder Titel-Treffer (höchstens 4 je Wort) */
      if (e.suchziel.indexOf(ganz) !== -1) punkte = woerter.length * 4 + 1;
      treffer.push({ e: e, punkte: punkte, funde: funde, nr: nr, grund: grund });
    });
    treffer.sort(function (a, b) { return b.punkte - a.punkte || b.funde - a.funde || a.nr - b.nr; });
    var liste = treffer.map(function (t) { return { thema: t.e.thema, gebiet: t.e.gebiet, kapitel: t.e.kapitel, grund: t.grund }; });
    /* Schwach (2026-12-24): Selbst der beste Treffer hat je Suchwort weniger als
       einen Punkt, mindestens ein Wort kommt dort also bloß irgendwo im Text
       vor („Flugzeug“ beim Ballwurf). Die Liste zeigt das dann an. */
    liste.schwach = treffer.length > 0 && treffer[0].punkte < woerter.length;
    return liste;
  }

  /* ----- Tippfehler -----
     Nur wenn die genaue Suche nichts findet: Jedes unbekannte Wort wird
     durch das ähnlichste bekannte ersetzt. Ähnlich heißt, wenige Buchstaben
     müssen geändert, ergänzt, gestrichen oder mit dem Nachbarn getauscht
     werden (Damerau-Levenshtein-Abstand). Kurze Wörter dürfen einen Fehler
     haben, ab 7 Buchstaben zwei. */
  var wortschatz = null, wortschatzMitIndex = false;
  function bekannteWoerter() {
    if (wortschatz && wortschatzMitIndex === !!window.SUCHINDEX) return wortschatz;
    var anzahl = {}, schreibweise = {};
    function nimm(text) {
      String(text).split(/[^A-Za-zÀ-ž0-9]+/).forEach(function (w) {
        var n = normiere(w);
        if (n.length < 4) return;
        anzahl[n] = (anzahl[n] || 0) + 1;
        /* großgeschriebene Form bevorzugen, sie steht im Hinweis */
        if (!schreibweise[n] || /^[A-ZÄÖÜ]/.test(w)) schreibweise[n] = w;
      });
    }
    suchEintraege().forEach(function (e) {
      nimm(e.thema.titel); nimm(e.gebiet.name); nimm(e.kapitel.name);
      e.woerter.forEach(nimm);
      indexVon(e).forEach(function (x) { nimm(x.text); });
    });
    wortschatz = Object.keys(anzahl).map(function (n) {
      return { norm: n, text: schreibweise[n], anzahl: anzahl[n] };
    });
    wortschatzMitIndex = !!window.SUCHINDEX;
    return wortschatz;
  }

  /* Zahl der Tippfehler zwischen a und b. zeile[j] = Abstand zwischen dem
     bisher gelesenen Anfang von a und den ersten j Buchstaben von b. */
  function tippAbstand(a, b) {
    var davor = null, zeile = [], i, j;
    for (j = 0; j <= b.length; j++) zeile[j] = j;
    for (i = 1; i <= a.length; i++) {
      var neu = [i];
      for (j = 1; j <= b.length; j++) {
        neu[j] = Math.min(zeile[j] + 1, neu[j - 1] + 1, zeile[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          neu[j] = Math.min(neu[j], davor[j - 2] + 1);
        }
      }
      davor = zeile; zeile = neu;
    }
    return zeile[b.length];
  }

  function aehnlichstes(wort) {
    var erlaubt = wort.length >= 7 ? 2 : 1, bestes = null, besterAbstand = erlaubt + 1;
    bekannteWoerter().forEach(function (k) {
      if (k.norm[0] !== wort[0] || Math.abs(k.norm.length - wort.length) > erlaubt) return;
      var d = tippAbstand(wort, k.norm);
      if (d < besterAbstand || (d === besterAbstand && bestes && k.anzahl > bestes.anzahl)) {
        bestes = k; besterAbstand = d;
      }
    });
    return bestes;
  }

  /* Liefert { liste, statt, nur }: statt ist die verbesserte Anfrage, falls
     erst sie etwas gefunden hat, sonst null. Passt keine Seite zu allen
     Wörtern, zählt das seltenste bekannte Wort allein, denn es sagt am
     meisten („Flugzeug“ in „Flugzeug fliegt“). Es steht dann in nur. */
  function sucheThemen(anfrage) {
    var liste = sucheGenau(anfrage);
    if (liste.length) return { liste: liste, statt: null, nur: null };
    var geaendert = false;
    var besser = suchWoerter(anfrage).map(function (w) {
      if (w.length < 4 || sucheGenau(w).length) return w;
      var k = aehnlichstes(w);
      if (!k) return w;
      geaendert = true;
      return k.text;
    }).join(" ");
    liste = geaendert ? sucheGenau(besser) : [];
    if (liste.length) return { liste: liste, statt: besser, nur: null };
    var nur = null;
    besser.split(" ").forEach(function (w) {
      var funde = sucheGenau(w);
      if (funde.length && (!nur || funde.length < liste.length)) { nur = w; liste = funde; }
    });
    return { liste: liste, statt: null, nur: nur };
  }

  /* Ein normiertes Wort („kuehlschrank“) so, wie es eingetippt wurde */
  function schoen(wort, anfrage) {
    return anfrage.split(/\s+/).filter(function (w) { return normiere(w) === wort; })[0] || wort;
  }

  /* Titel mit hervorgehobenen Suchwörtern (<mark>) */
  function markiere(titel, anfrage) {
    var klein = titel.toLowerCase();
    var bereiche = [];
    anfrage.toLowerCase().split(/\s+/).filter(Boolean).forEach(function (w) {
      var pos = klein.indexOf(w);
      while (pos !== -1) {
        bereiche.push([pos, pos + w.length]);
        pos = klein.indexOf(w, pos + w.length);
      }
    });
    bereiche.sort(function (a, b) { return a[0] - b[0]; });
    var span = el("span", "menue-name"), stelle = 0;
    bereiche.forEach(function (b) {
      if (b[1] <= stelle) return;
      var anfang = Math.max(b[0], stelle);
      if (anfang > stelle) span.append(titel.slice(stelle, anfang));
      span.append(el("mark", null, titel.slice(anfang, b[1])));
      stelle = b[1];
    });
    span.append(titel.slice(stelle));
    return span;
  }

  function baueSuche() {
    var huelle = el("div", "nav-suche");
    var knopf = el("button", "nav-knopf such-knopf");
    knopf.type = "button";
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-controls", "such-feld");
    knopf.setAttribute("aria-label", "Themen durchsuchen");
    knopf.title = "Themen durchsuchen (Taste /)";
    knopf.innerHTML = '<svg class="such-lupe" viewBox="0 0 24 24" aria-hidden="true">' +
      '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg>';
    knopf.append(el("span", "such-wort", "Suche"));

    var feld = el("div", "such-feld");
    feld.id = "such-feld";
    var eingabe = el("input", "such-eingabe");
    eingabe.type = "search";
    eingabe.placeholder = "Thema oder Begriff, z. B. Entropie";
    eingabe.setAttribute("aria-label", "Thema suchen");
    eingabe.setAttribute("autocomplete", "off");
    eingabe.setAttribute("spellcheck", "false");
    eingabe.setAttribute("role", "combobox");
    eingabe.setAttribute("aria-controls", "such-liste");
    eingabe.setAttribute("aria-autocomplete", "list");
    eingabe.setAttribute("aria-expanded", "false");
    var liste = el("ul", "such-liste");
    liste.id = "such-liste";
    liste.setAttribute("role", "listbox");
    liste.setAttribute("aria-label", "Gefundene Themen");
    var hinweis = el("p", "such-hinweis");
    hinweis.setAttribute("aria-live", "polite");
    /* „Vielleicht meinst du“ (2026-12-24, Testbericht Nr. 4): steht über
       der Liste, wenn keine Seite zu allen Suchwörtern passt und die Treffer
       nur an einem einzelnen Wort hängen. Dann sieht man vor dem Antippen,
       dass „Schrödingers Katze“ nicht wirklich gefunden wurde. */
    var vielleicht = el("p", "such-vielleicht");
    vielleicht.hidden = true;
    feld.append(eingabe, vielleicht, liste, hinweis);
    huelle.append(knopf, feld);

    var offen = false, links = [], gewaehlt = -1;

    function waehle(nr) {
      links.forEach(function (a, i) {
        a.classList.toggle("aktiv", i === nr);
        a.parentNode.setAttribute("aria-selected", String(i === nr));
      });
      gewaehlt = nr;
      if (nr >= 0) {
        eingabe.setAttribute("aria-activedescendant", links[nr].parentNode.id);
        links[nr].scrollIntoView({ block: "nearest" });
      } else {
        eingabe.removeAttribute("aria-activedescendant");
      }
    }

    function zeigeTreffer() {
      var anfrage = eingabe.value.trim();
      var ergebnis = sucheThemen(anfrage), treffer = ergebnis.liste;
      var eingetippt = anfrage;
      if (ergebnis.statt) anfrage = ergebnis.statt;   /* für die Hervorhebung */
      /* schwache Treffer: nur ein Wort der Anfrage passt. Höchstens drei
         zeigen, sonst sieht die Liste nach einem echten Ergebnis aus. */
      var schwach = treffer.length > 0 && (!!ergebnis.nur || !!treffer.schwach);
      var hoechstens = schwach ? 3 : SUCH_MAX;
      liste.classList.toggle("such-schwach", schwach);
      vielleicht.hidden = !schwach;
      vielleicht.textContent = "";
      if (schwach) {
        vielleicht.append("Zu „" + eingetippt + "“ gibt es noch keine eigene Seite. ",
          el("strong", null, "Vielleicht meinst du:"));
      }
      liste.textContent = "";
      hinweis.textContent = "";
      links = [];
      treffer.slice(0, hoechstens).forEach(function (e, i) {
        var li = el("li");
        li.id = "such-treffer-" + i;
        li.setAttribute("role", "option");
        var a = el("a", "menue-eintrag such-treffer");
        a.href = ROOT + e.thema.datei + (e.grund && e.grund.anker ? "#" + e.grund.anker : "");
        a.tabIndex = -1;
        var text = el("span", "menue-text");
        /* Unter dem Titel: Fachgebiet und Kapitel, oder, wenn das Thema
           über den Suchindex gefunden wurde, wo das Wort vorkommt */
        var zeile = e.gebiet.name + " · " + e.kapitel.name;
        if (e.grund) {
          zeile = (e.grund.art === "b" ? "Begriff" : e.grund.art === "u" ? "Abschnitt" : "im Text") +
            " „" + e.grund.text + "“ · " + e.gebiet.name;
        }
        text.append(markiere(e.thema.titel, anfrage), el("span", "menue-zeile", zeile));
        a.append(iconElement(e.gebiet.id), text);
        a.addEventListener("mousemove", function () { if (gewaehlt !== i) waehle(i); });
        li.append(a);
        liste.append(li);
        links.push(a);
      });
      eingabe.setAttribute("aria-expanded", String(links.length > 0));
      waehle(links.length ? 0 : -1);

      if (!anfrage) {
        hinweis.textContent = "Findet alle Themen und 3D-Modelle. Du kannst auch eine Frage eintippen, z. B. „Warum ist der Himmel blau?“";
      } else if (treffer.length === 0) {
        hinweis.append("Kein passendes Thema gefunden. ");
        var alle = el("a", null, "Alle Themen im Überblick");
        alle.href = ROOT + "themen/index.html";
        hinweis.append(alle);
      } else if (!schwach && treffer.length > SUCH_MAX) {
        hinweis.textContent = (treffer.length - SUCH_MAX) + " weitere Treffer: genauer suchen.";
      }
      if (schwach) {
        hinweis.textContent = ergebnis.nur
          ? "Diese Seiten passen nur zum Wort „" + schoen(ergebnis.nur, anfrage) + "“."
          : "Auf diesen Seiten kommt das nur am Rand vor.";
      }
      if (ergebnis.statt) hinweis.textContent = ("Treffer für „" + ergebnis.statt + "“. " + hinweis.textContent).trim();
    }

    function setze(zustand) {
      offen = zustand;
      knopf.setAttribute("aria-expanded", String(zustand));
      huelle.classList.toggle("offen", zustand);
      if (zustand) {
        ladeSuchIndex(function () { if (offen) zeigeTreffer(); });
        zeigeTreffer();
        eingabe.focus();
        eingabe.select();
      }
    }

    knopf.addEventListener("click", function () { setze(!offen); });
    eingabe.addEventListener("input", zeigeTreffer);
    eingabe.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown" && links.length) {
        ev.preventDefault(); waehle((gewaehlt + 1) % links.length);
      } else if (ev.key === "ArrowUp" && links.length) {
        ev.preventDefault(); waehle((gewaehlt - 1 + links.length) % links.length);
      } else if (ev.key === "Enter" && gewaehlt >= 0) {
        ev.preventDefault(); location.href = links[gewaehlt].href;
      }
    });
    document.addEventListener("click", function (ev) {
      if (offen && !huelle.contains(ev.target)) setze(false);
    });
    huelle.addEventListener("focusout", function (ev) {
      if (offen && ev.relatedTarget && !huelle.contains(ev.relatedTarget)) setze(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (offen && ev.key === "Escape") { setze(false); knopf.focus(); return; }
      var ziel = ev.target, tippt = ziel && (ziel.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(ziel.tagName));
      var kuerzel = (ev.key === "/" && !tippt && !ev.ctrlKey && !ev.metaKey && !ev.altKey) ||
        ((ev.ctrlKey || ev.metaKey) && (ev.key === "k" || ev.key === "K"));
      if (kuerzel && !offen) { ev.preventDefault(); setze(true); }
    });
    return huelle;
  }

  /* Knopf „Fehler melden“: klappt das Formular aus js/melden.js auf. Die
     Datei wird erst beim ersten Klick geladen. */
  function baueMelden() {
    var huelle = el("div", "fuss-melden");
    var zeile = el("div", "melden-zeile");
    var knopf = el("button", "knopf-leise", "Fehler melden");
    knopf.type = "button";
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-controls", "melden-bereich");
    zeile.append(el("span", null, "Fehler gefunden?"), knopf);
    var bereich = el("div");
    bereich.id = "melden-bereich";
    bereich.hidden = true;
    var geladen = false;
    knopf.addEventListener("click", function () {
      bereich.hidden = !bereich.hidden;
      knopf.setAttribute("aria-expanded", String(!bereich.hidden));
      if (geladen) return;
      geladen = true;
      var s = document.createElement("script");
      s.src = ROOT + "js/melden.js";
      s.onload = function () { Seite.baueMeldeFormular(bereich); };
      s.onerror = function () { geladen = false; s.remove(); };   // nächster Klick versucht es neu
      document.head.append(s);
    });
    huelle.append(zeile, bereich);
    return huelle;
  }

  function baueFuss() {
    var footer = el("footer", "seitenfuss");
    /* Logo wie im Kopf; eigene ids, damit keine doppelt vorkommt */
    var marke = el("a", "marke"), symbol = el("span", "marke-symbol");
    marke.href = ROOT + "index.html";
    symbol.innerHTML = LOGO_SVG.replace(/(id="|#)marke-(clip|psi)/g, "$1fuss-marke-$2");
    marke.append(symbol, el("span", null, "Astrophysikus"));
    footer.append(marke);
    footer.append(el("p", null,
      "Eine Physik-Seite, die mit jedem Thema wächst. " +
      "Anschaulich für Neugierige, mit voller Mathematik für alle, die tiefer wollen."));
    /* Rechtliches/Credits; Impressum und Datenschutz sind noch Entwürfe
       mit Platzhaltern (vor dem Veröffentlichen ausfüllen, siehe
       _doku/lizenzen.md) */
    footer.append(baueMelden());
    var links = el("p", "fuss-links");
    [["impressum.html", "Impressum"], ["datenschutz.html", "Datenschutz"],
     ["credits.html", "Credits & Danksagungen"]].forEach(function (l, i) {
      if (i > 0) links.append(" · ");
      var a = el("a", null, l[1]);
      a.href = ROOT + l[0];
      links.append(a);
    });
    footer.append(links);
    document.body.append(footer);
  }

  
  function baueTabs() {
    var container = document.querySelector(".tabs");
    if (!container) return;

    var sektionen = Array.prototype.slice.call(container.children).filter(function (s) {
      return s.matches("section.tab");
    });

    /* Leere Tabs (noch ohne Inhalt) ausblenden */
    var gefuellt = [];
    sektionen.forEach(function (s) {
      if (s.textContent.trim() === "") { s.remove(); } else { gefuellt.push(s); }
    });
    if (gefuellt.length === 0) return;

    var leiste = el("div", "tab-leiste");
    leiste.setAttribute("role", "tablist");
    leiste.setAttribute("aria-label", "Ebene und Teil der Seite");

    
    var hat = function (id) { return gefuellt.some(function (s) { return s.id === id; }); };
    var EBENE = { verstehen: true, vertiefung: true };
    var paar = null;
    if (hat("verstehen") && hat("vertiefung")) {
      paar = el("div", "ebenen-paar");
      paar.setAttribute("role", "presentation");
      var gleiter = el("span", "ebenen-gleiter");
      gleiter.setAttribute("aria-hidden", "true");
      paar.append(gleiter);
      leiste.append(paar);
    }

    function zeige(id, hashSetzen) {
      var sichtbar = null;
      gefuellt.forEach(function (s) {
        var an = (s.id === id);
        s.hidden = !an;
        if (an) sichtbar = s;
        var knopf = leiste.querySelector('[data-ziel="' + s.id + '"]');
        if (knopf) {
          knopf.classList.toggle("aktiv", an);
          knopf.setAttribute("aria-selected", an ? "true" : "false");
          knopf.tabIndex = an ? 0 : -1;   /* nur der aktive Reiter ist Tab-Stopp */
        }
      });
      if (paar) paar.setAttribute("data-aktiv", EBENE[id] ? id : "");
      if (hashSetzen && history.replaceState) {
        history.replaceState(null, "", "#" + id);
      }
      document.dispatchEvent(new CustomEvent("tabgewechselt", { detail: sichtbar }));
    }

    /* Scroll-Stelle, an der der Inhalt des Reiters direkt unter Kopfzeile
       und Reiterleiste beginnt */
    function inhaltOben() {
      return Math.max(0, container.getBoundingClientRect().top + window.scrollY - 80);
    }
    function springeNachOben() {
      window.scrollTo({ top: inhaltOben(), behavior: "instant" });
    }

    /* Kurzformen für schmale Fenster; eine Sektion kann auch selbst
       data-kurz="..." angeben. CSS zeigt je nach Breite .lang oder .kurz. */
    var KURZ = { "Beispielrechnungen": "Beispiele" };

    gefuellt.forEach(function (s) {
      var titel = s.getAttribute("data-titel") || s.id;
      var knopf = el("button", "tab-knopf");
      knopf.append(el("span", "lang", titel),
        el("span", "kurz", s.getAttribute("data-kurz") || KURZ[titel] || titel));
      knopf.type = "button";
      knopf.id = "reiter-" + s.id;
      knopf.setAttribute("role", "tab");
      knopf.setAttribute("aria-controls", s.id);
      knopf.setAttribute("data-ziel", s.id);
      s.setAttribute("role", "tabpanel");
      s.setAttribute("aria-labelledby", knopf.id);
      knopf.addEventListener("click", function () {
        var landung = container.querySelector(".ebenen-landung");
        if (landung) landung.remove();
        zeige(s.id, true);
        /* Wer schon weit unten liest, beginnt im neuen Reiter am Anfang und
           nicht mitten im Text. Ohne "smooth": Der alte Text ist schon weg,
           ein langes Gleiten zeigte nur vorbeirasende Zeilen. */
        if (window.scrollY > inhaltOben()) springeNachOben();
        /* Ebene merken: Wer selbst "Verstehen" oder "Vertiefung" wählt,
           bekommt das nächste Thema auf derselben Ebene geöffnet.
           (Beispiele/Aufgaben ändern die gemerkte Ebene nicht.) */
        var ebene = s.id === "vertiefung" ? "studium" : s.id === "verstehen" ? "laie" : null;
        /* Seiten ohne „Vertiefung“ (Mathematische Grundlagen) lassen die
           gemerkte Ebene unverändert. */
        var zweiEbenen = gefuellt.some(function (t) { return t.id === "vertiefung"; });
        if (ebene && zweiEbenen) { try { localStorage.setItem("modus", ebene); } catch (e) {} }
      });
      (paar && EBENE[s.id] ? paar : leiste).append(knopf);
    });
    container.prepend(leiste);

    /* Weiter-Kasten am Ende jedes Reiters (2026-12-03, Design-Kritik): führt
       zum nächsten gefüllten Reiter, damit „tiefer einsteigen“ nicht am
       Seitenende endet. Klick wirkt wie ein Klick auf den Reiter (merkt also
       auch die Ebene) und springt zurück an den Anfang des Inhalts.
       CSS: .reiter-weiter in themenseite.css */
    var WEITER = {
      vertiefung: ["Tiefer einsteigen", "Dieselbe Idee mit Definitionen, Herleitungen und Grenzfällen, mit voller Mathematik."],
      beispiele:  ["Jetzt rechnen", "Durchgerechnete Beispiele mit allen Zwischenschritten und Einheiten."],
      aufgaben:   ["Selbst üben", "Aufgaben von leicht bis schwer, die Lösungen stehen zum Aufklappen darunter."]
    };
    /* Zurück-Knopf daneben (2026-12-05, Wunsch des Betreibers): führt zum
       vorigen gefüllten Reiter, z. B. von Beispielrechnungen zurück zur
       Vertiefung. Kleiner als der Weiter-Kasten, damit „weiter“ der
       Hauptweg bleibt. */
    function springeZu(ziel) {
      var reiter = leiste.querySelector('[data-ziel="' + ziel.id + '"]');
      if (reiter) reiter.click();
      springeNachOben();
      if (reiter) reiter.focus({ preventScroll: true });
    }
    gefuellt.forEach(function (s, i) {
      var vorige = gefuellt[i - 1], naechste = gefuellt[i + 1];
      if (!vorige && !naechste) return;
      var nav = el("nav", "reiter-nav");
      nav.setAttribute("aria-label", "Zwischen den Reitern wechseln");
      if (vorige) {
        var zurueck = el("button", "reiter-zurueck");
        zurueck.type = "button";
        var zt = el("span", "reiter-weiter-text");
        zt.append(el("span", "reiter-weiter-notiz", "Zurück zu"),
          el("span", "reiter-weiter-titel", vorige.getAttribute("data-titel") || vorige.id));
        zurueck.append(el("span", "reiter-weiter-pfeil", "←"), zt);
        zurueck.addEventListener("click", function () { springeZu(vorige); });
        nav.append(zurueck);
      }
      if (naechste) {
        var text = WEITER[naechste.id] || ["Weiter", ""];
        var knopf = el("button", "reiter-weiter");
        knopf.type = "button";
        var inhalt = el("span", "reiter-weiter-text");
        inhalt.append(el("span", "reiter-weiter-notiz", text[0]),
          el("span", "reiter-weiter-titel", naechste.getAttribute("data-titel") || naechste.id));
        if (text[1]) inhalt.append(el("span", "reiter-weiter-satz", text[1]));
        knopf.append(inhalt, el("span", "reiter-weiter-pfeil", "→"));
        knopf.addEventListener("click", function () { springeZu(naechste); });
        nav.append(knopf);
      }
      s.append(nav);
    });

    /* Tastatur (ARIA-Muster „Tabs“ mit Aktivierung per Enter/Leertaste):
       Pfeile, Pos1 und Ende bewegen nur den Fokus, damit beim Durchlaufen
       die gemerkte Ebene nicht nebenbei umspringt. */
    leiste.addEventListener("keydown", function (ev) {
      var knoepfe = Array.prototype.slice.call(leiste.querySelectorAll(".tab-knopf"));
      var nr = knoepfe.indexOf(document.activeElement);
      if (nr === -1) return;
      var ziel = { ArrowRight: nr + 1, ArrowLeft: nr - 1, Home: 0, End: knoepfe.length - 1 }[ev.key];
      if (ziel === undefined) return;
      ev.preventDefault();
      knoepfe[(ziel + knoepfe.length) % knoepfe.length].focus();
    });

    /* Start-Tab bestimmen */
    var start = null;
    var hash = location.hash.replace("#", "");
    var hashZiel = hash ? document.getElementById(hash) : null;
    /* Sprungmarken wie „vertiefung-3“ (3. Überschrift im Reiter
       Vertiefung) vergeben Seitenleiste und Lernhilfen erst NACH diesem
       Schritt. Die Überschrift deshalb hier schon nach derselben Regel
       suchen, sonst öffnet ein solcher Link den falschen Reiter. */
    var marke = !hashZiel && /^([a-z-]+)-(\d+)$/.exec(hash);
    if (marke) {
      var reiter = document.getElementById(marke[1]);
      var koepfe = reiter && reiter.matches("section.tab") ? reiter.querySelectorAll("h2, h3") : [];
      hashZiel = koepfe[marke[2] - 1] || null;
    }
    if (hashZiel) {
      /* Hash zeigt auf einen Tab selbst oder auf eine Überschrift darin */
      var tab = hashZiel.closest("section.tab");
      if (tab && gefuellt.indexOf(tab) !== -1) start = tab.id;
    }
    if (!start) {
      var modus = null;
      try { modus = localStorage.getItem("modus"); } catch (e) {}
      if (modus === "studium" && gefuellt.some(function (s) { return s.id === "vertiefung"; })) {
        start = "vertiefung";
        /* Einmaliger Hinweis, warum die Seite nicht bei „Verstehen“
           beginnt; verschwindet beim ersten Klick auf einen Reiter. */
        var landung = el("p", "ebenen-landung",
          "Du landest auf „Vertiefung“, weil du das zuletzt gewählt hast.");
        landung.setAttribute("role", "status");
        leiste.after(landung);
      }
    }
    zeige(start || gefuellt[0].id, false);

    /* Beim Sprung auf eine Überschrift in einem anderen Tab: Tab öffnen */
    window.addEventListener("hashchange", function () {
      var ziel = document.getElementById(location.hash.replace("#", ""));
      var tab = ziel && ziel.closest("section.tab");
      if (tab && tab.hidden) {
        zeige(tab.id, false);
        ziel.scrollIntoView();
      }
    });
    if (hashZiel && hashZiel.matches("section.tab")) {
      /* #vertiefung o. ä. wählt nur den Tab – der Browser soll nicht am
         Seitentitel vorbei nach unten springen */
      setTimeout(function () { window.scrollTo(0, 0); }, 0);
    } else if (hashZiel && hashZiel.closest("section.tab")) {
      setTimeout(function () { hashZiel.scrollIntoView(); }, 0);
    }
  }

  /* ---------------------------------------------------------------------
     Seitenleiste der Themenseiten: "Auf dieser Seite" (Überschriften des
     aktiven Tabs) + später "Weitere Themen". Wird nur erzeugt, wenn ein
     <article class="thema"> existiert.
     --------------------------------------------------------------------- */
  function baueSeitenleiste() {
    var artikel = document.querySelector("article.thema");
    if (!artikel) return null;

    var leiste = el("aside", "seitenleiste");
    var ivz = el("div", "inhaltsverzeichnis");
    ivz.append(el("h2", null, "Auf dieser Seite"));
    var ul = el("ul");
    ivz.append(ul);
    leiste.append(ivz);
    artikel.append(leiste);

    /* Inhaltsmenü für schmale Fenster (2026-12-03, Design-Kritik): Dort ist
       die Seitenleiste ausgeblendet, lange Vertiefungen wären nur per
       Scrollen erreichbar. Runder Knopf unten rechts öffnet dieselbe Liste
       plus „Zum Seitenanfang“. Nur per CSS unter 68rem sichtbar.
       CSS: .ivz-handy in themenseite.css */
    var handy = el("div", "ivz-handy");
    var handyKnopf = el("button", "ivz-handy-knopf");
    handyKnopf.type = "button";
    handyKnopf.setAttribute("aria-expanded", "false");
    handyKnopf.setAttribute("aria-controls", "ivz-handy-feld");
    handyKnopf.append(el("span", "ivz-handy-zeichen", "≡"), el("span", null, "Inhalt"));
    var handyFeld = el("nav", "ivz-handy-feld");
    handyFeld.id = "ivz-handy-feld";
    handyFeld.setAttribute("aria-label", "Auf dieser Seite");
    handyFeld.hidden = true;
    var nachOben = el("a", "ivz-handy-oben", "↑ Zum Seitenanfang");
    nachOben.href = "#";
    var handyUl = el("ul");
    handyFeld.append(el("h2", null, "Auf dieser Seite"), handyUl, nachOben);
    handy.append(handyFeld, handyKnopf);
    document.body.append(handy);

    function handySetze(offen) {
      handyFeld.hidden = !offen;
      handyKnopf.setAttribute("aria-expanded", offen ? "true" : "false");
    }
    handyKnopf.addEventListener("click", function () { handySetze(handyFeld.hidden); });
    handyFeld.addEventListener("click", function (ev) { if (ev.target.closest("a")) handySetze(false); });
    nachOben.addEventListener("click", function (ev) {
      ev.preventDefault();
      window.scrollTo(0, 0);
    });
    document.addEventListener("click", function (ev) {
      if (!handyFeld.hidden && !handy.contains(ev.target)) handySetze(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !handyFeld.hidden) { handySetze(false); handyKnopf.focus(); }
    });
    /* Der Knopf lag am Handy über Text und Antwortknöpfen (Testbericht Nr. 7,
       2026-12-24). Deshalb: Wer nach unten liest, braucht ihn nicht, dann
       gleitet er aus dem Bild. Sobald man ein Stück zurück nach oben
       scrollt, ist er wieder da (so machen es auch die Adressleisten der
       Handy-Browser). Ist das Menü offen, bleibt er stehen.
       CSS: .ivz-handy.ivz-weg in themenseite.css */
    handyKnopf.setAttribute("aria-label", "Inhalt dieser Seite");
    var letztesY = window.scrollY, wendeY = letztesY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if ((y > letztesY) !== (letztesY > wendeY)) wendeY = letztesY;   /* Richtung gewechselt */
      letztesY = y;
      if (!handyFeld.hidden) return;
      if (y - wendeY > 24 && y > 200) handy.classList.add("ivz-weg");
      else if (wendeY - y > 24 || y <= 200) handy.classList.remove("ivz-weg");
    }, { passive: true });
    handyKnopf.addEventListener("focus", function () { handy.classList.remove("ivz-weg"); });

    function ueberschriftText(h) {
      var kopie = h.cloneNode(true);
      kopie.querySelectorAll(".schwierigkeit").forEach(function (b) { b.remove(); });
      return kopie.textContent.trim();
    }

    /* Scrollspy: eintraege = Überschriften des sichtbaren Teils mit ihrem
       Link. Aktiv ist die letzte Überschrift, die schon oben unter der
       Kopfzeile (bzw. Tab-Leiste) angekommen ist. */
    var eintraege = [];
    var gewaehlt = null;   // zuletzt angeklickter Eintrag (für das Seitenende)

    function fuelle(sektion) {
      ul.innerHTML = "";
      handyUl.innerHTML = "";
      eintraege = [];
      gewaehlt = null;
      var koepfe = sektion ? sektion.querySelectorAll("h2, h3") : [];
      ivz.hidden = (koepfe.length === 0);
      handy.hidden = (koepfe.length < 2);   /* lohnt erst ab zwei Abschnitten */
      if (handy.hidden) handySetze(false);
      Array.prototype.forEach.call(koepfe, function (h, i) {
        if (!h.id) h.id = (sektion.id || "abschnitt") + "-" + (i + 1);
        var li = el("li", h.tagName === "H3" ? "ebene-3" : null);
        var a = el("a", null, ueberschriftText(h));
        a.href = "#" + h.id;
        li.append(a);
        ul.append(li);
        var li2 = el("li", h.tagName === "H3" ? "ebene-3" : null);
        var a2 = el("a", null, ueberschriftText(h));
        a2.href = "#" + h.id;
        li2.append(a2);
        handyUl.append(li2);
        /* scroll-margin-top = Stelle, an der ein Sprung die Überschrift
           absetzt (5,5rem bzw. 9rem unter der Tab-Leiste) */
        var eintrag = { h: h, a: a, a2: a2, rand: parseFloat(getComputedStyle(h).scrollMarginTop) || 0 };
        a.addEventListener("click", function () { gewaehlt = eintrag; });
        a2.addEventListener("click", function () { gewaehlt = eintrag; });
        eintraege.push(eintrag);
      });
      markiere();
    }

    function markiere() {
      if (eintraege.length === 0) return;
      var aktiv = null;
      for (var i = 0; i < eintraege.length; i++) {
        if (eintraege[i].h.getBoundingClientRect().top <= eintraege[i].rand + 30) aktiv = eintraege[i];
        else break;
      }
      /* Ganz unten kann der Browser kurze Schluss-Abschnitte nicht mehr bis
         nach oben scrollen: dann den angeklickten bzw. den letzten nehmen */
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        var oben = gewaehlt && gewaehlt.h.getBoundingClientRect().top;
        aktiv = (gewaehlt && oben >= 0 && oben < window.innerHeight)
          ? gewaehlt : eintraege[eintraege.length - 1];
      }
      eintraege.forEach(function (e) {
        var an = (e === aktiv);
        [e.a, e.a2].forEach(function (x) {
          x.classList.toggle("aktiv", an);
          if (an) x.setAttribute("aria-current", "location");
          else x.removeAttribute("aria-current");
        });
      });
    }

    var geplant = false;
    function spaeterMarkieren() {
      if (geplant) return;
      geplant = true;
      requestAnimationFrame(function () { geplant = false; markiere(); });
    }
    window.addEventListener("scroll", spaeterMarkieren, { passive: true });
    window.addEventListener("resize", spaeterMarkieren);
    /* Scrollt man selbst weiter, gilt der letzte Klick nicht mehr */
    ["wheel", "touchstart", "keydown"].forEach(function (art) {
      window.addEventListener(art, function () { gewaehlt = null; }, { passive: true });
    });

    document.addEventListener("tabgewechselt", function (ev) { fuelle(ev.detail); });
    /* Seiten mit Reitern: aktiver Reiter; Erklärseiten (Zweig „Entdecken“)
       ohne Reiter: der ganze Text in <section class="erklaerung"> */
    fuelle(document.querySelector(".tabs > section.tab:not([hidden])") ||
           artikel.querySelector(".erklaerung"));
    return leiste;
  }

  /* ---------------------------------------------------------------------
     Brotkrumen und "Weitere Themen" auf Themenseiten
     (aktiv, wenn <body data-thema="..."> gesetzt ist)
     --------------------------------------------------------------------- */
  function baueThemenRahmen(leiste) {
    var id = document.body.getAttribute("data-thema");
    if (!id) return;
    var fund = findeThema(id);
    if (!fund) return;

    /* Brotkrume über dem Inhalt */
    var krume = el("nav", "brotkrume");
    var aThemen = el("a", null, "Themen");
    aThemen.href = ROOT + "themen/index.html";
    var aGebiet = el("a", null, fund.gebiet.name);
    krume.setAttribute("aria-label", "Brotkrume");
    krume.append(aThemen, el("span", "trenner", "›"));
    var zweig = findeZweig(fund.gebiet.zweig);
    var aKapitel = el("a", null, fund.kapitel.name);
    if (zweig) {
      var aZweig = el("a", null, zweig.name);
      aZweig.href = zweigLink(zweig);
      krume.append(aZweig, el("span", "trenner", "›"));
      aGebiet.href = zweigLink(zweig, fund.gebiet.id);
      aKapitel.href = zweigLink(zweig, kapitelId(fund.gebiet, fund.kapitel));
    }
    /* Bereich mit nur einem Fachgebiet: Fachgebiet nicht doppelt nennen */
    if (!zweig || gebieteVon(zweig).length > 1) {
      krume.append(aGebiet, el("span", "trenner", "›"));
    }
    krume.append(aKapitel);
    var main = document.querySelector("main");
    if (main) main.prepend(krume);

    /* Eigener Behälter für alles unter „Auf dieser Seite“: Auf sehr breiten
       Fenstern steht er als eigene Spalte rechts vom Text (2026-12-24,
       themenseite.css, ab 116rem) */
    if (leiste) {
      var rest = el("div", "leiste-rest");
      leiste.append(rest);
      leiste = rest;
    }

    /* Geschwister-Themen verlinken – in der Seitenleiste, sonst unten */
    var andere = fund.kapitel.themen.filter(function (t) {
      return t.id !== id && t.status === "online";
    });
    if (andere.length > 0) {
      var kasten = el("aside", "weitere-themen");
      kasten.append(el("h2", null, "Weitere Themen aus „" + fund.kapitel.name + "“"));
      var ul = el("ul");
      andere.forEach(function (t) {
        var li = el("li");
        li.append(themaLink(t));
        ul.append(li);
      });
      kasten.append(ul);
      (leiste || main).append(kasten);
    }

    /* Bezug zur Themen-Landkarte (2026-12-23): die direkten
       Voraussetzungen aus dem Feld "braucht" und ein Link, der das Thema
       auf der Landkarte als Ziel wählt. Seiten ohne Reiter kann man ohne
       Vorwissen lesen, dort heißt die Liste „Die Physik dahinter“. */
    var vorher = (fund.thema.braucht || []).map(function (bid) {
      var f = findeThema(bid);
      return f && f.thema.status === "online" ? f.thema : null;
    }).filter(Boolean);
    var bezug = el("aside", "weitere-themen karten-bezug");
    var ohneReiter = zweig && !(zweig.reiter && zweig.reiter.length);
    bezug.append(el("h2", null, !vorher.length ? "Auf der Landkarte" :
      ohneReiter ? "Die Physik dahinter" : "Das hilft vorher"));
    if (vorher.length) {
      var ulV = el("ul");
      vorher.forEach(function (t) {
        var li = el("li");
        li.append(themaLink(t));
        ulV.append(li);
      });
      bezug.append(ulV);
    }
    var aKarte = el("a", "karten-bezug-link", vorher.length && !ohneReiter ?
      "Ganzen Weg auf der Landkarte zeigen" : "Auf der Landkarte zeigen");
    aKarte.href = ROOT + "themen/landkarte.html#" + id;
    bezug.append(aKarte);
    (leiste || main).append(bezug);

    baueBlaettern(fund);
  }

  /* ---------------------------------------------------------------------
     Blättern: Pfeile zum vorherigen / nächsten Thema unter dem Inhalt.
     Reihenfolge = Reihenfolge in js/daten.js, nur Themen mit Status
     "online", nur innerhalb des Fachgebiets (z. B. Klassische Mechanik).
     Beim ersten Thema fehlt "zurück", beim letzten "weiter".
     --------------------------------------------------------------------- */
  function baueBlaettern(fund) {
    var artikel = document.querySelector("article.thema");
    if (!artikel) return;
    var folge = [];
    fund.gebiet.kapitel.forEach(function (kap) {
      kap.themen.forEach(function (t) {
        if (t.status === "online" || t.id === fund.thema.id) folge.push(t);
      });
    });
    var pos = folge.indexOf(fund.thema);
    var vorher = pos > 0 ? folge[pos - 1] : null;
    var nachher = pos < folge.length - 1 ? folge[pos + 1] : null;
    if (!vorher && !nachher) return;
    /* Erklärseiten (Bereich ohne Reiter): Karten statt Pfeile */
    var zweig = findeZweig(fund.gebiet.zweig);
    if (zweig && !(zweig.reiter && zweig.reiter.length) && baueEndKarten(fund, folge, artikel)) return;

    var nav = el("nav", "blaettern");
    nav.setAttribute("aria-label", "Vorheriges und nächstes Thema");
    /* Trennlinie mit Beschriftung, damit das Blättern zwischen Themen nicht
       mit den Reiter-Knöpfen darüber verwechselt wird (2026-12-05). */
    nav.append(el("p", "blaettern-kopf", "Anderes Thema in " + fund.gebiet.name));
    function pfeil(thema, richtung) {
      var a = el("a", "blaettern-" + richtung);
      a.href = ROOT + thema.datei;
      a.rel = richtung === "zurueck" ? "prev" : "next";
      a.append(el("span", "blaettern-pfeil", richtung === "zurueck" ? "←" : "→"));
      var text = el("span", "blaettern-text");
      text.append(el("span", "blaettern-notiz", richtung === "zurueck" ? "Vorheriges Thema" : "Nächstes Thema"),
                  el("span", "blaettern-titel", thema.titel));
      a.append(text);
      return a;
    }
    if (vorher) nav.append(pfeil(vorher, "zurueck"));
    if (nachher) nav.append(pfeil(nachher, "weiter"));
    var leiste = artikel.querySelector(".seitenleiste");
    artikel.insertBefore(nav, leiste);
  }

  /* Lädt js/titelbilder-daten.js (TITELBILDER, TITELTEXTE), falls noch nicht
     geschehen, und ruft danach fertig() auf. Fehlt die Datei, passiert
     nichts, und die Karten bleiben ohne Bild. */
  function mitTitelbildern(fertig) {
    if (window.TITELBILDER) { fertig(); return; }
    var s = document.createElement("script");
    s.src = ROOT + "js/titelbilder-daten.js";
    s.onload = fertig;
    document.head.append(s);
  }

  /* ---------------------------------------------------------------------
     Karten am Seitenende der Erklärseiten (seit 2026-12-24, alle Bereiche
     ohne Reiter: Astrophysik, Alltag): statt der zwei Blätter-Pfeile die
     nächsten drei Themen des Fachgebiets als Karte mit ihrer
     Titelzeichnung. Die Zeichnungen stehen in js/titelbilder-daten.js
     (ERZEUGT von werkzeuge/titelbilder.py) und werden erst hier
     nachgeladen; ohne die Datei bleiben die Karten ohne Bild.
     --------------------------------------------------------------------- */
  function baueEndKarten(fund, folge, artikel) {
    var pos = folge.indexOf(fund.thema), wahl = [];
    for (var i = 1; i < folge.length && wahl.length < 3; i++) {
      var t = folge[(pos + i) % folge.length];   /* nach dem letzten Thema geht es vorn weiter */
      if (t.status === "online") wahl.push(t);
    }
    if (!wahl.length) return false;

    var nav = el("nav", "blaettern endkarten");
    nav.setAttribute("aria-label", "Weitere Themen zum Weiterlesen");
    nav.append(el("p", "blaettern-kopf", "Weiterlesen in " + fund.gebiet.name));
    var bilder = wahl.map(function (t, i) {
      var a = el("a", "endkarte");
      a.href = ROOT + t.datei;
      if (i === 0) a.rel = "next";
      var bild = el("span", "endkarte-bild");
      bild.setAttribute("aria-hidden", "true");
      a.append(bild, el("span", "endkarte-titel", t.titel));
      nav.append(a);
      return [bild, t.id];
    });
    artikel.insertBefore(nav, artikel.querySelector(".seitenleiste"));

    function zeichne() {
      bilder.forEach(function (b) {
        var striche = (window.TITELBILDER || {})[b[1]];
        if (striche) b[0].innerHTML = '<svg class="titelbild" viewBox="0 0 240 130" focusable="false">' + striche + '</svg>';
      });
    }
    mitTitelbildern(zeichne);
    return true;
  }

  
  function baueFormelTipps() {
    var quelle = document.getElementById("symbole");
    if (!quelle) return;
    var liste;
    try { liste = gleicheSchreibweise(JSON.parse(quelle.textContent)); }
    catch (e) { console.warn("Symbolliste (#symbole) ist kein gültiges JSON:", e); return; }

    /* „Û“ kann als ein Zeichen oder als U mit angehängtem Dach gespeichert
       sein. normalize("NFC") macht daraus immer dieselbe Schreibweise. */
    function gleicheSchreibweise(l) {
      var neu = {};
      Object.keys(l).forEach(function (k) { neu[k.normalize("NFC")] = l[k]; });
      return neu;
    }

    /* Akzente: Zeichen, das KaTeX zeichnet → Zeichen für den Schlüssel,
       Zusatz ohne eigenen Eintrag, und woran man erkennt, dass die
       Erklärung den Akzent schon selbst berücksichtigt */
    var AKZENTE = {
      "\u02D9": { marke: "\u0307", zusatz: " (mit Punkt: Ableitung nach der Zeit)", erwaehnt: /mit Punkt|Zählrate|pro Zeit/ },
      "\u00A8": { marke: "\u0308", zusatz: " (mit zwei Punkten: zweite Ableitung nach der Zeit)", erwaehnt: /zwei Punkte/ },
      "^": { marke: "\u0302", zusatz: " (hier mit Dach)", erwaehnt: /Dach|[Oo]perator|[Ee]inheitsvektor|Basisvektor|Polarisationsrichtung|[Aa]mplitude/ },
      "\u02C9": { marke: "\u0304", zusatz: " (hier mit Querstrich)", erwaehnt: /[Ss]trich|[Mm]ittel|[Mm]ittlere|komplex konjugiert/ },
      "~": { marke: "\u0303", zusatz: " (hier mit Tilde)", erwaehnt: /Tilde|[Ww]ellenzahl/ }
    };

    function ohneLeer(t) { return t.replace(/[​\s]/g, ""); }
    /* für werkzeuge/symbole.py: Symbole ohne Eintrag, benutzte Einträge */
    var bericht = window.formelTippsBericht = { fehlt: {}, benutzt: {}, strich: {}, akzent: {} };

    /* Nur der INDEX (unten), nicht der Exponent: r^2 ist kein r_2.
       KaTeX stapelt beides in .vlist; jedes Teil hat ein style.top
       relativ zu einer Hilfslinie (.pstrut). Liegt es weniger hoch als die
       Hilfslinie (top > −Höhe), sitzt es unter der Grundlinie = Index.
       Von dem, was oben steht, zählen nur Striche am Anfang: bei x'^2
       liefert KaTeX „′2“, gemeint ist das Quadrat von x′. */
    function indexUndStrich(msupsub) {
      var vlist = msupsub.querySelector(".vlist");
      var index = "", oben = "";
      Array.prototype.forEach.call(vlist ? vlist.children : [], function (teil) {
        var stuetze = teil.querySelector(".pstrut");
        if (!stuetze || !teil.style.top) return;
        var inhalt = ohneLeer(teil.textContent);
        if (parseFloat(teil.style.top) > -parseFloat(stuetze.style.height)) index += inhalt;
        else oben += inhalt;
      });
      return { index: index, strich: oben.match(/^\u2032*/)[0] };
    }
    function erwaehntStrich(text) { return /\u2032|\bStrich|gestrichen/.test(text); }

    /* Abschnitts-Listen (data-symbole) einmal einlesen */
    function abschnittsListe(knoten) {
      if (!knoten.__symbole) {
        try { knoten.__symbole = gleicheSchreibweise(JSON.parse(knoten.getAttribute("data-symbole"))); }
        catch (e) { console.warn("data-symbole ist kein gültiges JSON:", knoten); knoten.__symbole = {}; }
      }
      return knoten.__symbole;
    }
    function bedeutung(schluessel, sp) {
      for (var k = sp.closest("[data-symbole]"); k; k = k.parentElement && k.parentElement.closest("[data-symbole]")) {
        var l = abschnittsListe(k);
        if (Object.prototype.hasOwnProperty.call(l, schluessel)) return l[schluessel];
      }
      if (Object.prototype.hasOwnProperty.call(liste, schluessel)) {
        bericht.benutzt[schluessel] = true;
        return liste[schluessel];
      }
      return null;
    }

    /* Symbole in einem Bereich markieren. Beim Laden ist das die ganze Seite;
       die Formelsammlung setzt ihre Formeln erst beim Scrollen und ruft
       Seite.markiereSymbole danach für das neue Stück auf. */
    function markiereSymbole(bereich) {
    /* KaTeX fasst benachbarte kursive Buchstaben („G M m“) zu EINEM Element
       zusammen – vorher in Einzelbuchstaben aufteilen */
    Array.prototype.forEach.call(bereich.querySelectorAll(".katex-html .mathnormal"), function (sp) {
      var zeichen = Array.from(ohneLeer(sp.textContent));
      if (zeichen.length < 2 || sp.children.length) return;
      zeichen.forEach(function (z, i) {
        var teil = el("span", sp.className, z);
        if (i === zeichen.length - 1 && sp.getAttribute("style")) teil.setAttribute("style", sp.getAttribute("style"));
        sp.parentNode.insertBefore(teil, sp);
      });
      sp.remove();
    });

    var symboleKandidaten = [];
    Array.prototype.forEach.call(bereich.querySelectorAll(".katex-html .mathnormal, .katex-html .mord.mathrm, .katex-html .mord"), function (sp) {
      if (sp.children.length > 0) return;
      if (sp.classList.contains("mathnormal")) {
        symboleKandidaten.push(sp);
      } else {
        var t = ohneLeer(sp.textContent);
        if (t === "\u210F" || t === "\u0127") {
          symboleKandidaten.push(sp);
        } else if (sp.classList.contains("mathrm") && (t === "i" || t === "e")) {
          symboleKandidaten.push(sp);
        }
      }
    });

    symboleKandidaten.forEach(function (sp) {
      if (sp.closest(".msupsub")) return;            // Buchstaben im Index selbst nicht
      var buchstabe = ohneLeer(sp.textContent);
      var ziel = sp;
      var akzent = sp.closest(".accent");             // Akzent (z. B. Vektorpfeil)
      if (akzent && akzent.querySelectorAll(".mathnormal, .mord").length <= 2) ziel = akzent;
      /* Punkt und Pfeil übereinander: Index und Strich hängen am äußersten Akzent */
      var aussen = ziel;
      for (var a = ziel.parentElement && ziel.parentElement.closest(".accent");
           a && a.querySelectorAll(".mathnormal").length <= 1;
           a = a.parentElement.closest(".accent")) aussen = a;
      var index = aussen.nextElementSibling;
      var schluessel = [buchstabe], strich = "";
      if (buchstabe === "\u210F" || buchstabe === "\u0127") {
        schluessel = ["\u0127", "\u210F", "hbar"];
      }
      if (index && index.classList.contains("msupsub")) {
        var neben = indexUndStrich(index);
        var t = neben.index;                          // z. B. "E" bei R_\text{E}^2
        strich = neben.strich;                        // z. B. "′" bei f'(x)
        if (t) {
          if (buchstabe === "\u210F" || buchstabe === "\u0127") {
            schluessel.unshift("\u0127_" + t, "\u210F_" + t, "hbar_" + t);
          } else {
            schluessel.unshift(buchstabe + "_" + t);
          }
        }
        /* Buchstabe + Index liegen gemeinsam in einem .mord – den markieren */
        var eltern = aussen.parentElement;
        if (eltern.classList.contains("mord") && eltern.children.length === 2) ziel = eltern;
      }
      /* Akzente von innen nach außen einsammeln; der Vektorpfeil ist eine
         Zeichnung ohne Text und fällt dabei heraus */
      var akzente = [];
      for (var h = ziel.classList.contains("accent") || aussen !== ziel ? sp.closest(".accent") : null; h;
           h = h === aussen ? null : h.parentElement.closest(".accent")) {
        Array.prototype.forEach.call(h.querySelectorAll(".accent-body"), function (k) {
          var a = k.closest(".accent") === h && AKZENTE[ohneLeer(k.textContent)];
          if (a) akzente.push(a);
        });
      }
      /* Mit Strich zuerst die eigenen Einträge: „B′_z“, dann „B′“ */
      var anzahlStrich = 0;
      if (strich) {
        var mitStrich = schluessel.map(function (s) { return buchstabe + strich + s.replace(/^[^_]*/, ""); });
        anzahlStrich = mitStrich.length;
        schluessel = mitStrich.concat(schluessel);
      }
      /* Mit Akzent davor noch dieselben Schlüssel mit Akzent: „Û_C“, dann „Û“ */
      var anzahlAkzent = 0;
      if (akzente.length) {
        var marken = akzente.map(function (a) { return a.marke; }).join("");
        var mitAkzent = schluessel.map(function (s) {
          return (buchstabe + marken + s.slice(buchstabe.length)).normalize("NFC");
        });
        anzahlAkzent = mitAkzent.length;
        schluessel = mitAkzent.concat(schluessel);
      }
      for (var i = 0; i < schluessel.length; i++) {
        var text = bedeutung(schluessel[i], sp);
        if (text !== null) {
          /* Stelle in der Liste ohne die Akzent-Schlüssel davor */
          var platz = i < anzahlAkzent ? i : i - anzahlAkzent;
          if (i >= anzahlAkzent) akzente.forEach(function (a) {
            if (a.erwaehnt.test(text)) return;
            var seitenweit = bedeutung("\u25CC" + a.marke, sp);
            text += seitenweit !== null ? " (" + seitenweit + ")" : a.zusatz;
            if (seitenweit === null && /hier mit/.test(a.zusatz)) bericht.akzent[schluessel[0]] = text;   // meldet werkzeuge/symbole.py
          });
          if (strich && platz >= anzahlStrich && !erwaehntStrich(text)) {
            text += " (hier mit Strich)";
            bericht.strich[schluessel[0]] = text;     // meldet werkzeuge/symbole.py
          }
          ziel.setAttribute("data-symbol", text);
          ziel.classList.add("symbol");
          return;
        }
      }
      var f = bericht.fehlt[schluessel[0]] || (bericht.fehlt[schluessel[0]] = []);
      if (f.length < 2) {                            // Formel + Ort (Kasten bzw. Abschnitt)
        var tex = sp.closest(".katex").querySelector("annotation");
        var kasten = sp.closest(".aufgabe, .beispiel, .rechnung");
        var ort = kasten ? kasten.querySelector("h3, summary") : null;
        if (!ort) {
          var tab = sp.closest(".tab, .erklaerung");
          var hs = tab ? tab.querySelectorAll("h2, h3") : [];
          for (var j = 0; j < hs.length; j++) {
            if (hs[j].compareDocumentPosition(sp) & Node.DOCUMENT_POSITION_FOLLOWING) ort = hs[j];
          }
        }
        f.push({ tex: tex ? tex.textContent : "", ort: ort ? ort.textContent.replace(/\s+/g, " ").replace(/\s*#$/, "").trim().slice(0, 40) : "" });
      }
    });
    }
    markiereSymbole(document);
    Seite.markiereSymbole = markiereSymbole;

    /* KaTeX legt Bruchteile, Indizes und Akzente als Ebenen mit 3em hohen
       Hilfsstreben übereinander. Die verdecken Symbole darunter für die
       Maus (Tooltip nur am oberen Rand). Darum fangen in Formeln nur die
       Symbole selbst den Zeiger (CSS-Regel .formel-tipps in stil.css). */
    document.documentElement.classList.add("formel-tipps");

    var tipp = el("div", "formel-tipp");
    tipp.setAttribute("role", "tooltip");
    tipp.hidden = true;
    document.body.append(tipp);
    var aktuell = null;

    function zeige(ziel) {
      aktuell = ziel;
      tipp.textContent = ziel.getAttribute("data-symbol");
      tipp.hidden = false;
      var r = ziel.getBoundingClientRect();
      var b = tipp.offsetWidth, h = tipp.offsetHeight;
      var x = r.left + r.width / 2 - b / 2;
      x = Math.max(8, Math.min(x, document.documentElement.clientWidth - b - 8));
      var y = r.top - h - 8;
      if (y < 72) y = r.bottom + 8;                   // nicht unter die Kopfzeile
      tipp.style.left = (x + window.scrollX) + "px";
      tipp.style.top = (y + window.scrollY) + "px";
    }
    function verstecke() { aktuell = null; tipp.hidden = true; }

    /* Maus darf vom Zeichen auf den Tooltip wandern, ohne dass er
       verschwindet (WCAG 1.4.13): Ausblenden erst nach kurzer Pause.
       Nur für die Maus: Nach dem Antippen meldet das Handy zusätzlich ein
       künstliches „Maus darüber“. Das hat den Tooltip geöffnet, und das
       „click“ direkt danach hat ihn wieder geschlossen (bis 2026-12-24). */
    var weg = null;
    document.addEventListener("pointerover", function (ev) {
      if (ev.pointerType === "touch") return;
      var t = ev.target.closest ? ev.target : null;
      var aufTipp = t && t.closest(".formel-tipp");
      var z = t && t.closest(".symbol");
      if (aufTipp || z) { clearTimeout(weg); weg = null; }
      if (aufTipp) return;
      if (z && z !== aktuell) zeige(z);
      else if (!z && aktuell && !weg) weg = setTimeout(function () { weg = null; verstecke(); }, 300);
    });
    document.addEventListener("click", function (ev) {   // Touch: Antippen
      var z = ev.target.closest && ev.target.closest(".symbol");
      if (z) { if (z === aktuell) verstecke(); else zeige(z); }
      else if (aktuell) verstecke();
    });
    window.addEventListener("scroll", function () { if (aktuell) verstecke(); }, { passive: true });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") verstecke(); });
  }

  /* ---------------------------------------------------------------------
     Lernhilfen auf Themenseiten (2026-12-04, Design-Runde „Senior-Blick“)
     Keine Effekte, sondern Werkzeuge zum Lernen:
       1. Infozeile unter dem Untertitel: Lesezeit des aktiven Reiters bzw.
          Zahl der Beispiele/Aufgaben, rechts „Drucken / PDF“
       2. Aufgaben abhaken (localStorage „geloest“, Schlüssel = Thema-id,
          Wert = Liste der Aufgaben-Titel), Zähler am Reiter „Aufgaben“
       3. Druckansicht: alle Reiter untereinander, alle <details> offen,
          helles Schema (CSS @media print am Ende von themenseite.css)
       4. „TeX“-Knopf an abgesetzten Formeln: kopiert den LaTeX-Quelltext
          (KaTeX legt ihn als <annotation> in die MathML-Ausgabe)
       5. ids für Überschriften, damit Links auf Abschnitte funktionieren
     CSS: Abschnitt „Lernhilfen“ in themenseite.css
     --------------------------------------------------------------------- */
  var meldungEl = null, meldungUhr = null;
  function meldung(text) {
    if (!meldungEl) {
      meldungEl = el("div", "kopiert-meldung");
      meldungEl.setAttribute("role", "status");
      meldungEl.setAttribute("aria-live", "polite");
      document.body.append(meldungEl);
    }
    meldungEl.textContent = text;
    meldungEl.classList.add("an");
    clearTimeout(meldungUhr);
    meldungUhr = setTimeout(function () { meldungEl.classList.remove("an"); }, 1800);
  }

  function kopiere(text, erfolg) {
    function notweg() {
      var feld = el("textarea");
      feld.value = text;
      feld.setAttribute("readonly", "");
      feld.style.position = "fixed";
      feld.style.opacity = "0";
      document.body.append(feld);
      feld.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      feld.remove();
      meldung(ok ? erfolg : "Kopieren ging nicht. Bitte von Hand markieren.");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { meldung(erfolg); }, notweg);
    } else {
      notweg();
    }
  }

  /* Diese Seite teilen; anhang = "" oder z. B. "?stand=…#modell-…".
     Adresse: nach dem Veröffentlichen steht die echte im <link
     rel="canonical">, sonst die aktuelle ohne Anhängsel (?farbe=, #…).
     navigator.share öffnet am Handy das gewohnte Teilen-Menü (WhatsApp,
     Mail …). Am PC gibt es das meist nicht, dann landet der Link in der
     Zwischenablage. */
  function teile(titel, anhang) {
    var fest = document.querySelector('link[rel="canonical"]');
    var adresse = (fest && fest.href ? fest.href : location.href.split(/[?#]/)[0]) + anhang;
    if (navigator.share && location.protocol !== "file:") {
      navigator.share({ title: titel, text: titel, url: adresse }).catch(function () {});
    } else {
      kopiere(titel + "\n" + adresse, "Link kopiert. Jetzt kannst du ihn einfügen und verschicken.");
    }
  }

  var DRUCKER_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/>' +
    '<path d="M6 14h12v7H6z"/></svg>';

  /* Schätzfrage auf Erklärseiten (2026-12-18, css/teile/erklaerseite.css):
     <div class="schaetzfrage"> mit Knöpfen in .wahl (der richtige trägt
     data-richtig) und der Auflösung in <p class="aufloesung" hidden>.
     Ein Klick markiert richtig/falsch und deckt die Auflösung auf.
     Genauso gebaut: Verständnisfragen zum Anklicken, <div class="frage-klick">
     im Kasten .verstaendnis (2026-12-23, Muster kreisprozesse).
     Erst raten, dann lesen (2026-12-24): Steht direkt unter der Schätzfrage
     „Die Antwort in 30 Sekunden“ (.schnell, dazu die Zahlen-Kacheln und der
     Sprung zum Modell), bleibt das verdeckt, bis man getippt oder auf „Ohne
     Raten weiterlesen“ gedrückt hat. Ohne JavaScript und im Druck ist alles
     sichtbar. Zeigt die Adresse (#...) auf etwas Verdecktes, wird gleich
     aufgedeckt. */
  function verdeckeAntwort(box) {
    var teile = [];
    var n = box.nextElementSibling;
    if (!n || !n.classList.contains("schnell")) return null;
    while (n && (n.classList.contains("schnell") || n.classList.contains("zahlen") ||
                 n.classList.contains("modell-hinweis"))) {
      teile.push(n);
      n = n.nextElementSibling;
    }
    var ziel = null;
    try { if (location.hash.length > 1) ziel = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (ziel && teile.some(function (t) { return t.contains(ziel); })) return null;

    var weiter = document.createElement("button");
    weiter.type = "button";
    weiter.className = "ohne-raten";
    weiter.textContent = "Ohne Raten weiterlesen";
    box.appendChild(weiter);
    teile.forEach(function (t) { t.classList.add("verdeckt"); });
    function aufdecken() {
      teile.forEach(function (t) { t.classList.remove("verdeckt"); });
      if (weiter.parentNode) weiter.parentNode.removeChild(weiter);
      window.removeEventListener("hashchange", beiSprung);
    }
    function beiSprung() {
      var z = null;
      try { z = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      if (z && teile.some(function (t) { return t.contains(z); })) { aufdecken(); z.scrollIntoView(); }
    }
    window.addEventListener("hashchange", beiSprung);
    weiter.addEventListener("click", aufdecken);
    return aufdecken;
  }

  function baueSchaetzfragen() {
    Array.prototype.forEach.call(document.querySelectorAll(".schaetzfrage, .frage-klick"), function (box) {
      var knoepfe = box.querySelectorAll(".wahl button");
      var aufloesung = box.querySelector(".aufloesung");
      var aufdecken = box.classList.contains("schaetzfrage") ? verdeckeAntwort(box) : null;
      Array.prototype.forEach.call(knoepfe, function (k) {
        k.type = "button";
        k.addEventListener("click", function () {
          Array.prototype.forEach.call(knoepfe, function (x) {
            x.disabled = true;
            if (x.hasAttribute("data-richtig")) x.classList.add("richtig");
            else if (x === k) x.classList.add("falsch");
          });
          if (aufloesung) {
            var ok = k.hasAttribute("data-richtig");
            var start = aufloesung.querySelector(".ergebnis");
            if (start) start.textContent = ok ? "Richtig! " : "Nicht ganz. ";
            aufloesung.hidden = false;
          }
          if (aufdecken) aufdecken();
        });
      });
    });
  }

  
  function leseZahlen(text) {
    /* Komma und Punkt gelten beide als Dezimalzeichen: „0,785“ = „0.785“.
       Stehen beide da, ist das hintere das Dezimalzeichen („1.234,5“).
       Ein Punkt trennt nur dann Tausender, wenn die Zahl genau so aussieht:
       vorn 1 bis 3 Ziffern ohne führende Null, dann Gruppen aus genau drei
       Ziffern („21.053“, aber nicht „0.785“ oder „1.25“). Weil „21.053“
       trotzdem auch 21,053 heißen kann, kommen dann beide Lesarten zurück;
       „tausender“ merkt sich, welche davon die ohne Punkt ist. */
    var t = text.replace(/[\s\u00a0\u202f'’]/g, "").replace(/[−–]/g, "-").replace(/%$/, "");
    var GRUPPEN = /^[+-]?[1-9]\d{0,2}(\.\d{3})+$/;
    var formen = [];
    if (t.indexOf(",") !== -1 && t.indexOf(".") !== -1) {
      var ende = Math.max(t.lastIndexOf(","), t.lastIndexOf("."));
      var vorn = t.slice(0, ende).replace(/,/g, ".");
      if (GRUPPEN.test(vorn)) formen.push({ t: vorn.replace(/\./g, "") + "." + t.slice(ende + 1) });
    } else {
      formen.push({ t: t.replace(",", ".") });
      if (GRUPPEN.test(t)) formen.push({ t: t.replace(/\./g, ""), tausender: true });
    }
    return formen.filter(function (f) { return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(f.t); })
      .map(function (f) { return { x: Number(f.t), tausender: !!f.tausender }; });
  }

  /* Mitgetippte Einheit abtrennen: „300 J“ → „300“. Verglichen wird in
     vereinfachter Schreibweise, damit auch „m/s^2“ und „m/s2“ für m/s²
     zählen. Groß- und Kleinschreibung bleibt wichtig (mW ist nicht MW).
     Eine andere Einheit („0,3 kJ“ im Feld J) bleibt stehen, dann ist der
     Rest keine Zahl und die Rückmeldung nennt die verlangte Einheit. */
  function ohneEinheit(text, einheit) {
    var HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
    function einfach(t) {
      return t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (z) { return HOCH.indexOf(z); }).replace(/⁻/g, "-")
        .replace(/[−–]/g, "-").replace(/µ/g, "μ").replace(/\u2126|Ohm/g, "Ω").replace(/Grad$/, "°")
        .replace(/[\s\u00a0\u202f·⋅*×^]/g, "");
    }
    var t = einfach(text), e = einfach(einheit);
    if (!e || t.length <= e.length || t.slice(-e.length) !== e) return null;
    return t.slice(0, -e.length);
  }

  function beurteile(text, wert, tol, einheit, periode) {
    var rest = ohneEinheit(text, einheit), zahlen = leseZahlen(rest === null ? text : rest);
    if (!zahlen.length) return { ok: false, text: "Bitte nur eine Zahl eingeben" + (einheit ? " (in " + einheit + ")." : ".") };
    function nah(x, ziel, t) { return Math.abs(x - ziel) <= t * Math.abs(ziel); }
    function eine(pruefung) { return zahlen.some(function (z) { return pruefung(z.x); }); }
    var treffer = zahlen.filter(function (z) { return nah(z.x, wert, tol); })[0];
    /* Zählt der Punkt als Tausenderpunkt, sagt die Rückmeldung das dazu:
       Wer „2.494“ als 2,494 gemeint hat, merkt so den Faktor 1000. */
    if (treffer) return { ok: true, text: treffer.tausender ? "Stimmt, gelesen als " + String(treffer.x).replace("-", "−") + "." : "Stimmt." };
    /* gleicher Winkel, um ganze Umläufe verschoben: 3,377 statt −2,906 rad */
    if (periode && eine(function (x) {
      return Math.abs(x - wert - periode * Math.round((x - wert) / periode)) <= tol * Math.abs(wert);
    })) return { ok: true, text: "Stimmt, das ist derselbe Winkel." };
    /* Prozentwert als Anteil eingegeben: 0,375 statt 37,5 % */
    if (einheit === "%" && rest === null && eine(function (x) { return nah(x, wert / 100, tol); })) return { ok: true, text: "Stimmt." };
    if (eine(function (x) { return nah(-x, wert, tol); })) return { ok: false, text: "Der Betrag stimmt, prüf das Vorzeichen." };
    if (wert !== 0 && eine(function (x) {
      var n = Math.round(Math.log(Math.abs(x / wert)) / Math.LN10);
      return x !== 0 && n !== 0 && nah(Math.abs(x) / Math.pow(10, n), Math.abs(wert), tol);
    })) return { ok: false, text: "Die Ziffern stimmen, prüf Zehnerpotenz und Einheit." };
    if (eine(function (x) { return nah(x, wert, 0.1); })) return { ok: false, text: "Knapp daneben. Hast du unterwegs zu grob gerundet?" };
    return { ok: false, text: "Stimmt noch nicht." };
  }

  function baueErgebnisCheck() {
    Array.prototype.forEach.call(document.querySelectorAll(".ergebnis-check"), function (box) {
      var felder = Array.prototype.slice.call(box.querySelectorAll("input[data-wert]"));
      var knopf = el("button", "check-knopf", "Prüfen");
      knopf.type = "button";
      var gesamt = el("p", "check-gesamt");
      gesamt.setAttribute("role", "status");
      box.prepend(el("span", "titel", "Dein Ergebnis"));
      box.append(knopf, gesamt);

      felder.forEach(function (feld) {
        feld.type = "text";
        feld.inputMode = "decimal";      /* Zahlentastatur am Handy */
        feld.autocomplete = "off";
        feld.meldung = el("span", "check-meldung");
        /* Beschriftung in ein Element fassen, sonst bekommt jede Formel
           darin eine eigene Spalte */
        var label = feld.closest("label"), name = el("span", "check-name");
        while (label.firstChild && label.firstChild !== feld.closest(".eingabe")) name.append(label.firstChild);
        label.prepend(name);
        label.append(feld.meldung);
        feld.addEventListener("input", function () {
          feld.classList.remove("richtig", "falsch");
          feld.removeAttribute("aria-invalid");
          feld.meldung.textContent = "";
          gesamt.textContent = "";
        });
        feld.addEventListener("keydown", function (ev) { if (ev.key === "Enter") pruefe(); });
      });

      function pruefe() {
        var richtig = 0, leer = 0;
        felder.forEach(function (feld) {
          feld.classList.remove("richtig", "falsch");
          feld.removeAttribute("aria-invalid");
          feld.meldung.textContent = "";
          if (!feld.value.trim()) { leer++; return; }
          var u = beurteile(feld.value, parseFloat(feld.getAttribute("data-wert")),
            parseFloat(feld.getAttribute("data-toleranz") || "0.02"), feld.getAttribute("data-einheit") || "",
            parseFloat(feld.getAttribute("data-periode") || "0"));
          if (u.ok) richtig++; else feld.setAttribute("aria-invalid", "true");
          feld.classList.add(u.ok ? "richtig" : "falsch");
          feld.meldung.textContent = u.text;
        });
        gesamt.textContent = leer === felder.length ? "Trag zuerst ein Ergebnis ein."
          : richtig === felder.length ? "Alles richtig! Vergleiche noch deinen Weg mit der Lösung."
          : richtig + " von " + felder.length + " richtig." + (leer ? "" : " Der Tipp hilft dir weiter.");
        gesamt.classList.toggle("fertig", richtig === felder.length);
      }
      knopf.addEventListener("click", pruefe);
    });
  }

  /* Abbildungen groß ansehen (2026-12-23): Am Handy schrumpft eine Zeichnung
     samt Beschriftung, bis man sie kaum lesen kann. Deshalb bekommt jede
     .abbildung einen Knopf „Groß ansehen“ (CSS zeigt ihn nur auf kleinen
     Bildschirmen), Antippen der Zeichnung geht dort auch. Das Fenster zeigt
     eine Kopie der Zeichnung; hält man das Handy hochkant, liegt sie quer
     darin. Hat eine Abbildung mehrere Zeichnungen, blättert „Nächste“. */
  function baueAbbildungenGross() {
    var klein = window.matchMedia("(max-width: 52rem)");
    var fenster, buehne, naechste, bilder = [], nummer = 0;
    if (!window.HTMLDialogElement) return;

    /* Größe und Lage der Kopie aus dem Platz im Fenster berechnen */
    function einpassen() {
      var svg = buehne.firstElementChild;
      if (!svg) return;
      var masse = svg.viewBox.baseVal;
      var b = masse.width, h = masse.height;
      var platzB = buehne.clientWidth, platzH = buehne.clientHeight;
      var quer = b > h && platzH > platzB;
      var faktor = quer ? Math.min(platzH / b, platzB / h) : Math.min(platzB / b, platzH / h);
      svg.style.width = b * faktor + "px";
      svg.style.height = h * faktor + "px";
      svg.style.transform = "translate(-50%, -50%)" + (quer ? " rotate(90deg)" : "");
    }

    function zeige(i) {
      nummer = i % bilder.length;
      var kopie = bilder[nummer].cloneNode(true);
      kopie.style.removeProperty("--abb-mindest");
      buehne.textContent = "";
      buehne.appendChild(kopie);
      naechste.hidden = bilder.length < 2;
      naechste.textContent = "Nächste (" + (nummer + 1) + " von " + bilder.length + ")";
      einpassen();
    }

    function baueFenster() {
      fenster = el("dialog", "abb-fenster");
      fenster.setAttribute("aria-label", "Abbildung groß");
      buehne = el("div", "abb-buehne");
      var leiste = el("div", "abb-leiste");
      naechste = el("button", "", "");
      var zu = el("button", "", "Schließen");
      naechste.type = zu.type = "button";
      naechste.addEventListener("click", function () { zeige(nummer + 1); });
      zu.addEventListener("click", function () { fenster.close(); });
      leiste.appendChild(naechste);
      leiste.appendChild(zu);
      fenster.appendChild(buehne);
      fenster.appendChild(leiste);
      fenster.addEventListener("close", function () { buehne.textContent = ""; });
      document.body.appendChild(fenster);
      window.addEventListener("resize", function () { if (fenster.open) einpassen(); });
    }

    function oeffne(svgs, start) {
      if (!fenster) baueFenster();
      bilder = svgs;
      fenster.showModal();   /* erst öffnen, dann messen */
      zeige(start);
    }

    Array.prototype.forEach.call(document.querySelectorAll("figure.abbildung"), function (abbildung) {
      var svgs = Array.prototype.filter.call(abbildung.querySelectorAll("svg.abb"), function (s) {
        return s.viewBox.baseVal && s.viewBox.baseVal.width > 0;
      });
      if (!svgs.length) return;
      var knopf = el("button", "abb-gross", "Groß ansehen");
      knopf.type = "button";
      knopf.addEventListener("click", function () { oeffne(svgs, 0); });
      abbildung.insertBefore(knopf, abbildung.querySelector(":scope > figcaption"));
      svgs.forEach(function (s, i) {
        s.addEventListener("click", function () { if (klein.matches) oeffne(svgs, i); });
      });
    });
  }

  /* Breite Abbildungen am Handy seitlich wischen (2026-12-24, Testbericht
     Nr. 6). Eine Zeichnung ist für etwa 500 Pixel Breite gezeichnet. Am Handy
     nutzt jede Abbildung schon die ganze Bildschirmbreite
     (css/teile/formeln.css). Sehr breite Zeichnungen (viewBox ab 560 breit:
     Zeitstrahlen, Achsen über viele Zehnerpotenzen) wären selbst dann nur
     mit 6 bis 7 Pixel hoher Schrift zu lesen. Sie bekommen deshalb die
     Klasse .wischen und eine Mindestbreite, bei der die kleine Schrift
     (11 Einheiten) etwa 9,5 Pixel hoch ist. Dazu ein Hinweis unter dem
     Bild, der beim ersten Wischen verschwindet. Über 52rem greift nichts
     davon (die CSS-Regeln stehen in einer Medienabfrage).
     Abschalten für eine einzelne Abbildung: <figure class="abbildung" data-wischen="aus">. */
  function baueAbbildungenWischen() {
    var AB_BREITE = 560, PX_JE_EINHEIT = 0.86;
    Array.prototype.forEach.call(document.querySelectorAll("figure.abbildung"), function (abbildung) {
      if (abbildung.getAttribute("data-wischen") === "aus") return;
      var svg = abbildung.querySelector(":scope > svg.abb");
      if (!svg || !svg.viewBox.baseVal || svg.viewBox.baseVal.width < AB_BREITE) return;
      /* Der Streifen zum Wischen ist ein eigener Kasten um die Zeichnung,
         damit Knopf und Bildunterschrift stehen bleiben */
      var streifen = el("div", "abb-streifen");
      streifen.tabIndex = 0;
      streifen.setAttribute("role", "group");
      streifen.setAttribute("aria-label", "Breite Abbildung, seitlich verschiebbar");
      abbildung.insertBefore(streifen, svg);
      streifen.appendChild(svg);
      svg.style.setProperty("--abb-mindest", Math.round(svg.viewBox.baseVal.width * PX_JE_EINHEIT) + "px");
      var hinweis = el("p", "abb-wisch-hinweis", "↔ Zum Lesen seitlich wischen");
      hinweis.setAttribute("aria-hidden", "true");
      abbildung.insertBefore(hinweis, streifen.nextSibling);
      streifen.addEventListener("scroll", function weg() {
        if (streifen.scrollLeft < 12) return;
        hinweis.classList.add("weg");
        streifen.removeEventListener("scroll", weg);
      }, { passive: true });
    });
  }

  function baueLernhilfen() {
    var artikel = document.querySelector("article.thema");
    if (!artikel) return;
    var themaId = document.body.getAttribute("data-thema") || location.pathname;
    var tabs = artikel.querySelector(".tabs");
    var teile = tabs
      ? Array.prototype.slice.call(tabs.querySelectorAll(":scope > section.tab"))
      : Array.prototype.slice.call(artikel.querySelectorAll(".erklaerung"));

    /* --- Zuletzt gelesen: für „Weiterlesen“ auf der Startseite
       (baueWeiterlesen() in js/uebersichten.js) -------------------------- */
    function merkeZuletzt() {
      var teil = tabs && teile.filter(function (s) { return !s.hidden; })[0];
      try {
        localStorage.setItem("zuletzt", JSON.stringify({ id: themaId, reiter: teil ? teil.id : "" }));
      } catch (e) {}
    }
    if (document.body.hasAttribute("data-thema")) {
      merkeZuletzt();
      document.addEventListener("tabgewechselt", merkeZuletzt);
    }

    /* --- 2. Aufgaben abhaken ------------------------------------------ */
    function lies() {
      try { return JSON.parse(localStorage.getItem("geloest") || "{}") || {}; }
      catch (e) { return {}; }
    }
    function schreib(liste) {
      var alle = lies();
      if (liste.length) alle[themaId] = liste; else delete alle[themaId];
      try { localStorage.setItem("geloest", JSON.stringify(alle)); } catch (e) {}
    }
    function aufgabenTitel(a, nr) {
      var h = a.querySelector("h3");
      if (!h) return "Aufgabe " + nr;
      var kopie = h.cloneNode(true);
      kopie.querySelectorAll(".schwierigkeit").forEach(function (b) { b.remove(); });
      return kopie.textContent.replace(/\s+/g, " ").trim();
    }
    var aufgaben = Array.prototype.slice.call(artikel.querySelectorAll(".aufgabe"));
    var geloest = (lies()[themaId] || []).slice();
    var reiterAufgaben = document.querySelector('.tab-knopf[data-ziel="aufgaben"]');
    var zaehler = null;
    if (reiterAufgaben && aufgaben.length) {
      zaehler = el("span", "reiter-zaehler");
      zaehler.setAttribute("aria-hidden", "true");
      reiterAufgaben.append(zaehler);
    }
    function zaehlGeloest() {
      return aufgaben.filter(function (a) { return a.classList.contains("ist-geloest"); }).length;
    }
    function zeigZaehler() {
      if (!zaehler) return;
      var n = zaehlGeloest();
      zaehler.textContent = n ? n + "/" + aufgaben.length : "";
      zaehler.hidden = !n;
      reiterAufgaben.setAttribute("aria-label", "Aufgaben" + (n ? ", " + n + " von " + aufgaben.length + " gelöst" : ""));
    }
    aufgaben.forEach(function (a, i) {
      var titel = aufgabenTitel(a, i + 1);
      var knopf = el("button", "geloest-knopf");
      knopf.type = "button";
      var haken = el("span", "geloest-haken");
      haken.setAttribute("aria-hidden", "true");
      var text = el("span", "geloest-text");
      knopf.append(haken, text);
      function setze(an) {
        a.classList.toggle("ist-geloest", an);
        knopf.setAttribute("aria-pressed", an ? "true" : "false");
        text.textContent = an ? "Gelöst" : "Als gelöst markieren";
      }
      setze(geloest.indexOf(titel) !== -1);
      knopf.addEventListener("click", function () {
        var an = !a.classList.contains("ist-geloest");
        setze(an);
        geloest = geloest.filter(function (t) { return t !== titel; });
        if (an) geloest.push(titel);
        schreib(geloest);
        zeigZaehler();
        zeigMeta();
        if (an && zaehlGeloest() === aufgaben.length) meldung("Alle Aufgaben dieser Seite gelöst.");
      });
      a.append(knopf);
    });
    zeigZaehler();

    /* --- 1. Infozeile ------------------------------------------------- */
    var meta = el("div", "thema-meta");
    var metaText = el("span", "thema-meta-text");
    metaText.setAttribute("aria-live", "polite");
    var drucken = el("button", "thema-drucken");
    drucken.type = "button";
    drucken.innerHTML = DRUCKER_SVG;
    drucken.append(el("span", null, "Drucken / PDF"));
    drucken.title = "Alle Teile der Seite untereinander drucken oder als PDF speichern";
    drucken.setAttribute("aria-label", "Drucken / PDF");   /* am Handy ist nur das Zeichen sichtbar */
    var druckFeld = el("div", "druck-feld");
    druckFeld.append(drucken);
    if (tabs && aufgaben.length) baueDruckWahl(druckFeld, drucken);
    else drucken.addEventListener("click", function () { window.print(); });
    meta.append(metaText, druckFeld);
    /* in der Lesespalte direkt über der Reiter-Leiste (bzw. über dem Text
       der Erklärseite), damit sie so breit ist wie der Inhalt */
    var spalte = tabs || artikel.querySelector(".erklaerung");
    if (spalte) spalte.prepend(meta);

    function lesezeit(s) {
      var kopie = s.cloneNode(true);
      kopie.querySelectorAll(".katex, figure.interaktiv, svg, .reiter-weiter, .geloest-knopf, .ergebnis-check, [hidden], script")
        .forEach(function (x) { x.remove(); });
      var text = kopie.textContent.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ");
      var worte = (text.match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length;
      var formeln = s.querySelectorAll(".katex-display").length ||
        Math.floor((s.innerHTML.split("$$").length - 1) / 2);
      var modelle = s.querySelectorAll("figure.interaktiv").length;
      var tempo = s.id === "verstehen" || !tabs ? 170 : 120;   /* Wörter pro Minute */
      return Math.max(1, Math.round(worte / tempo + formeln * 0.2 + modelle));
    }
    function aktiverTeil() {
      return teile.filter(function (s) { return !s.hidden; })[0] || teile[0];
    }
    function zeigMeta() {
      var s = aktiverTeil();
      if (!s) { metaText.textContent = ""; return; }
      var t;
      if (s.id === "aufgaben") {
        var n = s.querySelectorAll(".aufgabe").length, g = zaehlGeloest();
        t = n + (n === 1 ? " Aufgabe" : " Aufgaben");
        if (g === n && n) t = "Alle " + n + " Aufgaben gelöst";
        else if (g) t += ", davon " + g + " gelöst";
      } else if (s.id === "beispiele") {
        var b = s.querySelectorAll(".beispiel").length;
        t = (b ? b + (b === 1 ? " durchgerechnetes Beispiel · " : " durchgerechnete Beispiele · ") : "") +
          "ca. " + lesezeit(s) + " Min.";
      } else if (!tabs && s.querySelector(".schnell")) {
        /* Erklärseite in zwei Stufen (2026-12-18): Kurzversion + alles */
        t = "Kurzversion ca. " + lesezeit(s.querySelector(".schnell")) +
          " Min. · ganze Geschichte ca. " + lesezeit(s) + " Min.";
      } else {
        t = "ca. " + lesezeit(s) + " Min. Lesezeit";
      }
      metaText.textContent = t;
    }
    zeigMeta();
    document.addEventListener("tabgewechselt", zeigMeta);
    window.addEventListener("load", zeigMeta);   /* nach KaTeX genauer */

    /* --- 5. ids der Abschnitte ---------------------------------------- */
    teile.forEach(function (s) {
      Array.prototype.forEach.call(s.querySelectorAll("h2, h3"), function (h, i) {
        if (h.closest("figure, details, .reiter-weiter")) return;
        /* gleiche ids wie die Seitenleiste (fuelle) sie vergibt */
        if (!h.id) h.id = (s.id || "abschnitt") + "-" + (i + 1);
      });
    });

    /* --- 3. Druckansicht ---------------------------------------------- */
    
    var vorDruck = null, druckArt = "";
    function drucke(art) {
      druckArt = art;
      window.print();
    }
    function baueDruckWahl(feld, knopf) {
      var wahl = el("div", "druck-wahl");
      wahl.id = "druck-wahl";
      wahl.hidden = true;
      knopf.setAttribute("aria-expanded", "false");
      knopf.setAttribute("aria-controls", wahl.id);
      knopf.title = "Seite oder Aufgabenblatt drucken oder als PDF speichern";
      function zeige(an) {
        wahl.hidden = !an;
        knopf.setAttribute("aria-expanded", an ? "true" : "false");
      }
      [["", "Ganze Seite", "alle Reiter, mit Lösungen"],
       ["blatt", "Aufgabenblatt", "nur die Aufgaben, ohne Tipps und Lösungen"],
       ["loesung", "Aufgabenblatt mit Lösungen", "zum Kontrollieren"]].forEach(function (z) {
        var b = el("button");
        b.type = "button";
        b.append(el("strong", null, z[1]), el("span", null, z[2]));
        b.addEventListener("click", function () { zeige(false); knopf.focus(); drucke(z[0]); });
        wahl.append(b);
      });
      knopf.addEventListener("click", function () { zeige(wahl.hidden); });
      document.addEventListener("click", function (e) { if (!feld.contains(e.target)) zeige(false); });
      feld.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !wahl.hidden) { zeige(false); knopf.focus(); }
      });
      feld.append(wahl);
    }
    window.addEventListener("beforeprint", function () {
      if (druckArt) document.documentElement.setAttribute("data-druck", druckArt);
      var html = document.documentElement;
      vorDruck = { schema: html.getAttribute("data-theme"), zu: [] };
      html.setAttribute("data-theme", "light");
      Array.prototype.forEach.call(artikel.querySelectorAll("details:not([open])"), function (d) {
        d.open = true;
        vorDruck.zu.push(d);
      });
    });
    window.addEventListener("afterprint", function () {
      druckArt = "";
      document.documentElement.removeAttribute("data-druck");
      if (!vorDruck) return;
      if (vorDruck.schema) document.documentElement.setAttribute("data-theme", vorDruck.schema);
      vorDruck.zu.forEach(function (d) { d.open = false; });
      vorDruck = null;
    });
  }

  /* --- 4. Formeln als LaTeX kopieren (erst nach KaTeX) ---------------- */
  function baueFormelKopieren() {
    var artikel = document.querySelector("article.thema");
    if (!artikel) return;
    Array.prototype.forEach.call(artikel.querySelectorAll(".katex-display"), function (d) {
      var quelle = d.querySelector('annotation[encoding="application/x-tex"]');
      if (!quelle || d.querySelector(".formel-kopieren")) return;
      var tex = quelle.textContent.trim();
      var knopf = el("button", "formel-kopieren", "TeX");
      knopf.type = "button";
      knopf.setAttribute("aria-label", "Formel als LaTeX kopieren");
      knopf.title = "Formel als LaTeX kopieren";
      knopf.addEventListener("click", function (ev) {
        ev.stopPropagation();
        kopiere(tex, "LaTeX der Formel kopiert");
      });
      /* Knopf in eine Hülle AUSSERHALB der scrollenden Formel, damit er
         oben rechts am Rand bleibt statt mitten in der Formel zu stehen */
      var huelle = el("div", "formel-huelle");
      d.parentNode.insertBefore(huelle, d);
      huelle.append(d, knopf);
    });
  }

  /* --- 5. Lange Formeln einpassen (seit 2026-12-11) ---------------------
     a) „Als Formel“: Passt die Formel nicht in ihre Spalte, rutscht der
        Erklärsatz darunter (Klasse .gestapelt), die Formel bekommt die
        ganze Breite.
     b) Jede abgesetzte Formel, die dann immer noch zu breit ist, wird bis
        auf 70 % verkleinert (bis 2026-12-29 80 %, auf Handys mit 360 px
        waren damit rund 800 Formeln zu breit); erst danach bleibt der Scrollbalken, und der
        abgeschnittene Rand läuft weich aus.
     c) Kurze Formeln im Fließtext brechen nicht um (siehe unten).
     Gemessen wird neu, sobald sich eine Breite ändert (Fenster, Reiter
     wechseln: ein versteckter Reiter hat die Breite 0). Lange Formeln
     schreibt man trotzdem mehrzeilig (gathered/aligned, Skill neues-thema);
     werkzeuge/lange_formeln.py findet die, die noch zu breit sind. */

  /* Ragt eine Formel trotzdem über den Rand, läuft sie dort weich aus. Sonst
     endet sie mitten in einer Zahl und liest sich wie eine falsche Formel.
     Am Ende der Formel verschwindet der Verlauf (CSS in formeln.css).
     Bis 3 px zählen nicht: Safari rundet so, zu sehen ist davon nichts. */
  function zeigeFormelRand(d) {
    var rest = d.scrollWidth - d.clientWidth;
    d.classList.toggle("rand-rechts", rest > 3 && d.scrollLeft < rest - 1);
    d.classList.toggle("rand-links", rest > 3 && d.scrollLeft > 1);
  }

  function passeFormelnEin(bereich) {
    /* Einheitlich je Kasten: muss eine Zeile gestapelt werden, dann alle */
    Array.prototype.forEach.call(bereich.querySelectorAll(".formel-blick"), function (kasten) {
      var zeilen = kasten.querySelectorAll(".formel-zeile");
      Array.prototype.forEach.call(zeilen, function (z) {
        z.classList.remove("gestapelt");
        var k = z.querySelector(".katex-display .katex");
        if (k) k.style.fontSize = "";
      });
      var zuBreit = Array.prototype.some.call(zeilen, function (z) {
        var d = z.querySelector(".katex-display");
        return d && d.clientWidth > 0 && d.scrollWidth > d.clientWidth + 1;
      });
      if (zuBreit) Array.prototype.forEach.call(zeilen, function (z) { z.classList.add("gestapelt"); });
    });
    Array.prototype.forEach.call(bereich.querySelectorAll(".katex-display"), function (d) {
      var k = d.querySelector(".katex");
      if (!k || !d.clientWidth) return;
      k.style.fontSize = "";
      var faktor = d.clientWidth / d.scrollWidth;
      /* Safari rundet Schriftgrößen anders, dort fehlten nach dem ersten
         Verkleinern noch ein paar Pixel: nachmessen, höchstens sechsmal */
      for (var i = 0; i < 6 && faktor < 1; i++) {
        k.style.fontSize = (1.21 * Math.max(0.7, faktor - 0.01)) + "em";
        if (faktor <= 0.7 || d.scrollWidth <= d.clientWidth) break;
        faktor = (faktor - 0.01) * d.clientWidth / d.scrollWidth;
      }
      zeigeFormelRand(d);
    });
    /* c) Formeln im Fließtext: kurze bleiben am Stück (.am-stueck, „$Q = [a,b]$“
          bricht nicht nach dem Gleichheitszeichen um); lange, die mehr als
          40 % der Zeile füllen, dürfen wie üblich am Rechenzeichen umbrechen,
          sonst ragen sie auf dem Handy über den Rand. Erst alle Klassen
          setzen, dann alle messen (nur eine Layout-Rechnung). */
    var imText = Array.prototype.filter.call(bereich.querySelectorAll(".katex"), function (k) {
      return !k.closest(".katex-display");
    });
    imText.forEach(function (k) { k.classList.add("am-stueck"); });
    imText.map(function (k) {
      var b = k.parentElement;
      while (b && b !== bereich && b.clientWidth === 0) b = b.parentElement;   /* inline: Breite 0 */
      return { k: k, w: k.getBoundingClientRect().width, zeile: b ? b.clientWidth : 0 };
    }).forEach(function (m) {
      if (m.w > 0 && m.zeile > 0 && m.w > 0.4 * m.zeile) m.k.classList.remove("am-stueck");
    });
    /* d) Ein langer Bruch oder eine lange Wurzel im Fließtext kann nicht
          umbrechen. Ist so ein Stück breiter als die ganze Zeile, wird die
          Formel kleiner gesetzt, höchstens auf 70 % (seit 2026-12-29). */
    imText.forEach(function (k) { k.style.fontSize = ""; });
    imText.map(function (k) {
      if (k.classList.contains("am-stueck")) return null;
      var b = k.parentElement;
      while (b && b !== bereich && b.clientWidth === 0) b = b.parentElement;
      if (!b || !b.clientWidth) return null;
      var stil = getComputedStyle(b), breitestes = 0;
      Array.prototype.forEach.call(k.querySelectorAll(".katex-html > .base"), function (t) {
        breitestes = Math.max(breitestes, t.getBoundingClientRect().width);
      });
      return { k: k, faktor: (b.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight)) / breitestes };
    }).forEach(function (m) {
      if (m && m.faktor < 1) m.k.style.fontSize = (1.21 * Math.max(0.7, m.faktor - 0.01)) + "em";
    });
  }

  function baueFormelEinpassen() {
    if (!window.ResizeObserver) return;
    /* „scroll“ steigt nicht auf, darum in der Fangphase (true) mithören */
    document.addEventListener("scroll", function (ev) {
      var d = ev.target;
      if (d.classList && d.classList.contains("katex-display")) zeigeFormelRand(d);
    }, { capture: true, passive: true });
    var bereiche = document.querySelectorAll("article.thema section.tab, article.thema .erklaerung");
    var breiten = new Map();
    /* Lädt der Browser beim Messen noch Formelschriften, sind die Formeln
       danach breiter oder schmaler: dann noch einmal einpassen. (Das Ereignis
       „loadingdone“ wäre einfacher, kommt in Safari aber nicht immer.) */
    function passeEin(bereich) {
      passeFormelnEin(bereich);
      if (document.fonts && document.fonts.status === "loading")
        document.fonts.ready.then(function () { passeFormelnEin(bereich); });
    }
    var beobachter = new ResizeObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var b = Math.round(e.contentRect.width);
        /* Versteckt (Breite 0): vergessen, damit beim Wiederzeigen neu
           gemessen wird (z. B. Kästen, die im versteckten Reiter aufgingen) */
        if (b === 0) { breiten.delete(e.target); return; }
        if (breiten.get(e.target) === b) return;   /* Höhe egal */
        breiten.set(e.target, b);
        passeEin(e.target);
      });
    });
    Array.prototype.forEach.call(bereiche, function (b) { beobachter.observe(b); });
    /* Zugeklappte Kästen (Lösungen, Rechenkästen) erst beim Aufklappen messen */
    document.addEventListener("toggle", function (ev) {
      if (ev.target.open) passeEin(ev.target);
    }, true);
  }

  /* ---------------------------------------------------------------------
     Beruhigender Satz im ersten „Als Formel“-Kasten des Reiters „Verstehen“
     (seit 2026-12-24, Rückmeldung einer Testperson: Der Text ist gut
     verständlich, die große Formel mitten darin schreckt ab). Der Satz
     steht hier und nicht in den rund 150 Themenseiten, damit er überall
     gleich lautet und an einer Stelle geändert werden kann.
     --------------------------------------------------------------------- */
  function baueFormelHinweis() {
    var kasten = document.querySelector("#verstehen .formel-blick");
    if (!kasten || kasten.querySelector(".formel-hinweis")) return;
    var titel = kasten.querySelector(".titel");
    if (!titel) return;
    titel.after(el("p", "formel-hinweis",
      "Du musst die Formeln nicht lesen können. Was sie sagen, steht jeweils in Worten dabei."));
  }

  /* ---------------------------------------------------------------------
     Schnittstelle für js/uebersichten.js und js/effekte.js
     --------------------------------------------------------------------- */
  var Seite = window.Seite = {
    ROOT: ROOT, el: el, iconElement: iconElement, findeThema: findeThema,
    themaLink: themaLink, zaehle: zaehle, kapitelId: kapitelId,
    findeZweig: findeZweig, gebieteVon: gebieteVon, zaehleZweig: zaehleZweig,
    zweigLink: zweigLink,
    normiere: normiere, sucheThemen: sucheThemen, ladeSuchIndex: ladeSuchIndex,   /* auch für js/formelsammlung.js */
    kopiere: kopiere, teile: teile, meldung: meldung, mitTitelbildern: mitTitelbildern,
    markiereSymbole: null,    /* setzt baueFormelTipps() nach dem Laden */
    baueUebersichten: null,   /* setzt js/uebersichten.js */
    baueEffekte: null         /* setzt js/effekte.js */
  };

  /* ---------------------------------------------------------------------
     Los geht's – Reihenfolge wichtig: Effekte erst, wenn alle Karten und
     Übersichten stehen
     --------------------------------------------------------------------- */
  function los() {
    baueKopf();
    /* Sprungziele der Modelle (geteilte Links), bevor baueTabs() die Adresse
       liest: „modell-keplerbahn“, das zweite gleiche „modell-keplerbahn-b“ */
    document.querySelectorAll("figure.interaktiv[data-modell]").forEach(function (f) {
      var id = "modell-" + f.getAttribute("data-modell");
      while (!f.id) { if (document.getElementById(id)) id += "-b"; else f.id = id; }
    });
    baueTabs();
    baueFormelHinweis();
    var leiste = baueSeitenleiste();
    baueThemenRahmen(leiste);
    baueLernhilfen();
    baueSchaetzfragen();
    baueErgebnisCheck();

    baueAbbildungenWischen();   /* vor „Groß ansehen“: verschiebt die Zeichnung in einen Streifen */
    baueAbbildungenGross();
    if (Seite.baueUebersichten) Seite.baueUebersichten();
    baueFuss();
    if (Seite.baueEffekte) Seite.baueEffekte();
    
    var mit = document.createElement("script");
    mit.src = ROOT + "js/mitmachen.js";
    document.head.append(mit);
    /* Formeln setzt KaTeX beim Laden – Tooltips und TeX-Knöpfe erst danach */
    function nachFormeln() { baueFormelTipps(); baueFormelKopieren(); baueFormelEinpassen(); }
    if (document.readyState === "complete") nachFormeln();
    else window.addEventListener("load", nachFormeln);
  }
  
  
  function starte() {
    try { los(); }
    finally { document.documentElement.classList.remove("wird-gebaut"); }
  }
  if (document.readyState !== "loading") starte();
  else {
    document.documentElement.classList.add("wird-gebaut");
    document.addEventListener("readystatechange", function bereit() {
      document.removeEventListener("readystatechange", bereit);
      starte();
    });
  }
})();
