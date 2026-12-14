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
    universum:     '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><path d="M8.6 10.2c2.2-1.1 4.6-1.1 6.8 0"/>',
    landkarte:     '<circle cx="5" cy="5.5" r="2.2"/><circle cx="18.5" cy="8" r="2.2"/><circle cx="7" cy="18.5" r="2.2"/><circle cx="17" cy="19" r="2.2"/><path d="M6.8 7l9.6 0.8M5.6 7.7l1 8.6M16.6 9.8L8.7 17M18.2 10.2l-0.9 6.6"/>',
    formelsammlung:'<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
    glossar:       '<path d="M5 4.5h10.5a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h10.5"/><path d="M9 8.5h6"/>',
    "energie-leiter": '<path d="M7 2.5v19M17 2.5v19M7 6h10M7 10h10M7 14h10M7 18h10"/>',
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
    marke.append(symbol, el("span", null, "Physik für Neugierige"));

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

  /* ---------------------------------------------------------------------
     Baum-Bausteine (2026-11-27): aufklappbare Äste mit gebogenen Linien,
     Idee "Branched Menu" (React Bits, MIT), ohne React neu gebaut. Genutzt
     vom Menü „Themen ▾“ (unten) und vom Themenbaum auf themen/index.html
     (js/uebersichten.js). Die Linien sind ein SVG, das NACH dem Layout aus
     den echten Zeilenpositionen gezeichnet wird (stimmt auch bei Umbruch
     und anderer Schriftgröße). Beim Überfahren/Fokus zieht sich eine
     Linie in der Bereichsfarbe zur Zeile; die Zeile der aktuellen Seite
     (aria-current) behält ihre Linie. CSS: css/teile/uebersichten.css.
     --------------------------------------------------------------------- */
  var SVG_NS = "http://www.w3.org/2000/svg";
  var STAMM = 10, BOGEN = 9, ENDE = 30;   /* Stamm-x, Bogenradius, Astende (px) */

  function zeichneAst(ast) {
    var svg = ast.querySelector(".baum-linien");
    var liste = ast.querySelector(".baum-liste");
    var zeilen = ast.querySelectorAll(".baum-zeile");
    if (!svg || !zeilen.length || !liste.offsetHeight) return;
    svg.setAttribute("height", liste.offsetHeight);
    svg.textContent = "";
    /* Ast auf die Mitte der ERSTEN Textzeile (bei Umbruch auf dem Handy) */
    var ys = Array.prototype.map.call(zeilen, function (z) {
      var cs = getComputedStyle(z.firstChild);
      var mitte = parseFloat(cs.paddingTop) + parseFloat(cs.lineHeight) / 2;
      return z.offsetTop + (isFinite(mitte) ? mitte : z.offsetHeight / 2);
    });
    function pfad(klasse, d) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("class", klasse);
      p.setAttribute("d", d);
      svg.append(p);
      return p;
    }
    function bogen(y) {
      return " A " + BOGEN + " " + BOGEN + " 0 0 0 " + (STAMM + BOGEN) + " " + y + " H " + ENDE;
    }
    pfad("baum-grund", "M " + STAMM + " 0 V " + (ys[ys.length - 1] - BOGEN));
    ys.forEach(function (y) { pfad("baum-grund", "M " + STAMM + " " + (y - BOGEN) + bogen(y)); });
    ys.forEach(function (y, i) {
      var laenge = (y - BOGEN) + Math.PI * BOGEN / 2 + (ENDE - STAMM - BOGEN);
      var p = pfad("baum-spur", "M " + STAMM + " 0 V " + (y - BOGEN) + bogen(y));
      p.style.strokeDasharray = laenge;
      p.style.strokeDashoffset = laenge;
      if (zeilen[i].querySelector("[aria-current]") || zeilen[i].classList.contains("baum-einstieg")) p.setAttribute("data-fest", "");
      zeilen[i].baumSpur = p;
    });
  }

  /* Eine Zeile: Name, rechts optional Zahl/Zusatz (mit Punktlinie) */
  function baumZeile(name, href, zusatz, klasse) {
    var li = el("li", "baum-zeile" + (klasse ? " " + klasse : ""));
    var a = el("a");
    a.href = href;
    a.append(el("span", "baum-name", name));
    if (zusatz != null) a.append(el("span", "baum-zahl", String(zusatz)));
    li.append(a);
    return li;
  }

  /* Ein Ast: o.kopf (Knoten im Klappknopf), o.rechts (Knoten neben dem
     Knopf), o.zeilen (baumZeile), o.offen, o.zweig (Farbe), o.umschalten
     (ast, offen). ast.setzeOffen(bool) klappt von außen. */
  function baumAst(o) {
    var ast = el("section", "baum-ast");
    if (o.zweig) ast.setAttribute("data-zweig", o.zweig);

    var kopf = el("div", "baum-kopf");
    var knopf = el("button", "baum-knopf");
    knopf.type = "button";
    var pfeil = el("span", "baum-pfeil", "›");
    pfeil.setAttribute("aria-hidden", "true");
    knopf.append(pfeil);
    (o.kopf || []).forEach(function (k) { knopf.append(k); });
    kopf.append(knopf);
    (o.rechts || []).forEach(function (k) { kopf.append(k); });

    var koerper = el("div", "baum-koerper");
    var falte = el("div", "baum-falte");
    var innen = el("div", "baum-innen");
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "baum-linien");
    svg.setAttribute("width", ENDE + 2);
    svg.setAttribute("aria-hidden", "true");
    var ul = el("ul", "baum-liste");
    o.zeilen.forEach(function (z) { ul.append(z); });
    innen.append(svg, ul);
    falte.append(innen);
    koerper.append(falte);
    ast.append(kopf, koerper);

    ast.setzeOffen = function (offen) {
      ast.toggleAttribute("data-offen", offen);
      knopf.setAttribute("aria-expanded", offen ? "true" : "false");
      koerper.inert = !offen;
    };
    ast.setzeOffen(!!o.offen);
    knopf.addEventListener("click", function () {
      var offen = !ast.hasAttribute("data-offen");
      ast.setzeOffen(offen);
      if (offen) zeichneAst(ast);
      if (o.umschalten) o.umschalten(ast, offen);
    });

    function spur(ev, an) {
      var zeile = ev.target.closest(".baum-zeile");
      if (zeile && zeile.baumSpur) zeile.baumSpur.toggleAttribute("data-an", an);
    }
    ul.addEventListener("mouseover", function (ev) { spur(ev, true); });
    ul.addEventListener("mouseout", function (ev) { spur(ev, false); });
    ul.addEventListener("focusin", function (ev) { spur(ev, true); });
    ul.addEventListener("focusout", function (ev) { spur(ev, false); });
    return ast;
  }

  /* Alle Äste in einem Behälter zeichnen; neu bei geänderter Breite und
     wenn die Schriften geladen sind (Auf-/Zuklappen ändert nur die Höhe).
     Gibt eine Funktion zurück, die alles sofort neu zeichnet. */
  function baumBeobachten(behaelter) {
    var breite = -1;
    function alle(erzwingen) {
      if (erzwingen !== true && behaelter.offsetWidth === breite) return;
      breite = behaelter.offsetWidth;
      Array.prototype.forEach.call(behaelter.querySelectorAll(".baum-ast"), zeichneAst);
    }
    alle(true);
    if (window.ResizeObserver) new ResizeObserver(alle).observe(behaelter);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { alle(true); });
    return function () { alle(true); };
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

    /* Zwei Spalten (2026-11-25): links die Bereiche + Universum, rechts
       „Nachschlagen“; am Handy untereinander (kopf-fuss.css) */
    var menue = el("div", "themen-menue");
    menue.id = "themen-menue";
    var links = el("div", "menue-spalte menue-bereiche");
    /* Zwei Gruppen wie auf der Startseite (2026-11-29): oben die Bereiche
       mit zweig.breit („Physik von Grund auf“), nach einer gestrichelten
       Linie die übrigen plus Interaktives Universum („Zum Staunen und
       Ausprobieren“). */
    links.append(el("p", "menue-gruppe", "Physik von Grund auf"));
    var zweiteGruppe = false;
    /* Bereiche als Baum (Wunsch des Betreibers 2026-11-27): Kopf wie
       bisher (Icon, Name, Untertitel) klappt die Fachgebiete auf (bei
       Mathe-Grundlagen die Kapitel), letzte Zeile führt zur Bereichsseite.
       Immer nur ein Ast offen; anfangs der Bereich der aktuellen Seite. */
    var aktuell = document.body.getAttribute("data-zweig");
    var hierThema = findeThema(document.body.getAttribute("data-thema"));
    if (hierThema) aktuell = hierThema.gebiet.zweig;
    var aeste = [];
    (SITE.zweige || []).forEach(function (z) {
      var gebiete = gebieteVon(z);
      if (gebiete.length === 0) return;
      var zeilen = gebiete.length === 1
        ? gebiete[0].kapitel.map(function (k) {
            var li = baumZeile(k.name, zweigLink(z, kapitelId(gebiete[0], k)), null);
            if (hierThema && hierThema.kapitel === k) li.firstChild.setAttribute("aria-current", "true");
            return li;
          })
        : gebiete.map(function (g) {
            var li = baumZeile(g.name, zweigLink(z, g.id), null);
            if (hierThema && hierThema.gebiet === g) li.firstChild.setAttribute("aria-current", "true");
            return li;
          });
      var ganz = baumZeile("Ganzer Bereich", zweigLink(z), "›", "baum-ganz");
      if (z.id === document.body.getAttribute("data-zweig")) ganz.firstChild.setAttribute("aria-current", "page");
      zeilen.push(ganz);
      var text = el("span", "menue-text");
      text.append(el("span", "menue-name", z.name));
      if (z.untertitel) text.append(el("span", "menue-zeile", z.untertitel));
      var ast = baumAst({
        kopf: [iconElement(z.id), text], zeilen: zeilen, zweig: z.id,
        offen: z.id === aktuell,
        umschalten: function (dieser, offen) {
          if (offen) aeste.forEach(function (x) { if (x !== dieser) x.setzeOffen(false); });
        }
      });
      if (z.id === aktuell) ast.setAttribute("data-hier", "");
      aeste.push(ast);
      if (!z.breit && !zweiteGruppe) {
        zweiteGruppe = true;
        links.append(el("p", "menue-gruppe menue-gruppe-trenn", "Zum Staunen und Ausprobieren"));
      }
      links.append(ast);
    });
    /* Interaktives Universum: letzter Eintrag der zweiten Gruppe */
    var uni = el("a", "menue-eintrag");
    uni.href = ROOT + "themen/interaktives-universum.html";
    if (document.body.getAttribute("data-seite") === "universum") uni.setAttribute("aria-current", "page");
    var uniText = el("span", "menue-text");
    uniText.append(el("span", "menue-name", "Interaktives Universum"),
      el("span", "menue-zeile", "Modelle zum Ausprobieren"));
    uni.append(iconElement("universum"), uniText);
    links.append(uni);
    menue.append(links);
    /* Werkzeug-Seiten (SITE.extras): kompakt in der rechten Spalte */
    if (SITE.extras && SITE.extras.length) {
      var rechts = el("div", "menue-spalte menue-nachschlagen");
      rechts.append(el("p", "menue-gruppe", "Nachschlagen"));
      menue.append(rechts);
      var seiteId = document.body.getAttribute("data-seite");
      SITE.extras.forEach(function (x) {
        var a = el("a", "menue-eintrag menue-klein");
        a.href = ROOT + x.datei;
        if (x.id === seiteId) a.setAttribute("aria-current", "page");
        var t = el("span", "menue-text");
        t.append(el("span", "menue-name", x.name), el("span", "menue-zeile", x.zeile));
        a.append(iconElement(x.id), t);
        rechts.append(a);
      });
    }
    var alle = el("a", "menue-alle", "Alle Bereiche im Überblick →");
    alle.href = ROOT + "themen/index.html";
    menue.append(alle);
    huelle.append(knopf, menue);
    var zeichneMenue = baumBeobachten(links);

    var offen = false, perHover = false, zeit = null;
    function setze(zustand) {
      offen = zustand;
      knopf.setAttribute("aria-expanded", String(zustand));
      huelle.classList.toggle("offen", zustand);
      if (zustand) zeichneMenue();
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
     Themensuche in der Kopfzeile (Lupe neben "Themen"). Sie findet nur
     die Online-Themen aus js/daten.js: über Titel, Fachgebiet, Kapitel,
     id und das optionale Feld "stichworte" eines Themas, NICHT über den
     Seitentext. Groß-/Kleinschreibung und Umlaute (ä = ae) sind egal,
     alle eingegebenen Wörter müssen vorkommen. Öffnen per Klick, mit "/"
     oder Strg+K; Pfeiltasten wählen, Enter öffnet, Esc schließt.
     --------------------------------------------------------------------- */
  var SUCH_MAX = 8;   /* höchstens so viele Treffer zeigen */

  function normiere(text) {
    return String(text).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  var suchBestand = null;
  function suchEintraege() {
    if (suchBestand) return suchBestand;
    suchBestand = [];
    SITE.fachgebiete.forEach(function (g) {
      g.kapitel.forEach(function (k) {
        k.themen.forEach(function (t) {
          if (t.status !== "online") return;
          suchBestand.push({
            thema: t, gebiet: g, kapitel: k,
            titel: " " + normiere(t.titel),
            rest: " " + normiere([g.name, k.name, t.id].concat(t.stichworte || []).join(" "))
          });
        });
      });
    });
    /* Werkzeug-Seiten (Landkarte, Formelsammlung …) */
    (SITE.extras || []).forEach(function (x) {
      suchBestand.push({
        thema: { id: x.id, titel: x.name, datei: x.datei, status: "online" },
        gebiet: { id: x.id, name: "Nachschlagen" }, kapitel: { name: x.zeile },
        titel: " " + normiere(x.name),
        rest: " " + normiere([x.zeile].concat(x.stichworte || []).join(" "))
      });
    });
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
     w = Fachwort im Text. Ohne geladenen Index: leere Liste. */
  function indexVon(e) {
    if (e.index) return e.index;
    if (!window.SUCHINDEX) return [];
    e.index = (window.SUCHINDEX[e.thema.id] || []).map(function (x) {
      return { text: x[0], norm: " " + normiere(x[0]), anker: x[1], art: x[2] };
    });
    return e.index;
  }

  /* Treffer nach Punkten, je Suchwort der beste Fund:
       Wortanfang im Titel 4, Glossar-Begriff (Wortanfang) 3,
       irgendwo im Titel 2, Fachgebiet/Kapitel/Stichwort 1,
       Überschrift oder Fachwort (Wortanfang) 1, Begriff mitten im
       Wort 1 („pendel“ in „Fadenpendel“), Überschrift/Fachwort mitten
       im Wort 0,5. Jedes Suchwort muss irgendwo vorkommen.
     Gleichstand: mehr Funde im Index zuerst (wer „Pendel“ sucht, will
     das Thema mit Feder-, Faden- und Sekundenpendel), sonst Reihenfolge
     in daten.js.
     Kam ein Wort nicht im Titel vor, merkt sich der Treffer den
     Fund im Index (grund): Die Liste zeigt ihn an, und der Link springt
     direkt zum passenden Abschnitt. */
  function sucheThemen(anfrage) {
    var woerter = normiere(anfrage).split(" ").filter(Boolean);
    if (woerter.length === 0) return [];
    var treffer = [];
    suchEintraege().forEach(function (e, nr) {
      var punkte = 0, grund = null, grundPunkte = 0, funde = 0;
      for (var i = 0; i < woerter.length; i++) {
        var w = woerter[i], beste = 0, fund = null;
        if (e.titel.indexOf(" " + w) !== -1) beste = 4;
        else if (w.length > 1 && e.titel.indexOf(w) !== -1) beste = 2;
        else if (e.rest.indexOf(" " + w) !== -1) beste = 1;
        if (beste < 4) {
          indexVon(e).forEach(function (x) {
            var p = 0;
            if (x.norm.indexOf(" " + w) !== -1) p = x.art === "b" ? 3 : 1;
            else if (w.length >= 4 && x.norm.indexOf(w) !== -1) p = x.art === "b" ? 1 : 0.5;
            if (p) funde++;
            if (p > beste) { beste = p; fund = x; }
          });
        }
        if (!beste) return;
        punkte += beste;
        if (fund && beste > grundPunkte) { grund = fund; grundPunkte = beste; }
      }
      treffer.push({ e: e, punkte: punkte, funde: funde, nr: nr, grund: grund });
    });
    treffer.sort(function (a, b) { return b.punkte - a.punkte || b.funde - a.funde || a.nr - b.nr; });
    return treffer.map(function (t) { return { thema: t.e.thema, gebiet: t.e.gebiet, kapitel: t.e.kapitel, grund: t.grund }; });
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
    feld.append(eingabe, liste, hinweis);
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
      var treffer = sucheThemen(anfrage);
      liste.textContent = "";
      hinweis.textContent = "";
      links = [];
      treffer.slice(0, SUCH_MAX).forEach(function (e, i) {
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
        hinweis.textContent = "Findet jedes Thema, das schon online ist: nach Titel, Fachbegriff, Abschnitt oder Fachgebiet.";
      } else if (treffer.length === 0) {
        hinweis.append("Kein passendes Thema gefunden. ");
        var alle = el("a", null, "Alle Themen im Überblick");
        alle.href = ROOT + "themen/index.html";
        hinweis.append(alle);
      } else if (treffer.length > SUCH_MAX) {
        hinweis.textContent = (treffer.length - SUCH_MAX) + " weitere Treffer: genauer suchen.";
      }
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

  function baueFuss() {
    var footer = el("footer", "seitenfuss");
    footer.append(el("p", null,
      "Eine Physik-Seite, die mit jedem Thema wächst. " +
      "Anschaulich für Neugierige, mit voller Mathematik für alle, die tiefer wollen."));
    /* Rechtliches/Credits; Impressum und Datenschutz sind noch Entwürfe
       mit Platzhaltern (vor dem Veröffentlichen ausfüllen, siehe
       _doku/lizenzen.md) */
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
      var oben = container.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo(0, Math.max(0, oben));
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

    function ueberschriftText(h) {
      var kopie = h.cloneNode(true);
      kopie.querySelectorAll(".schwierigkeit, .abschnitt-link").forEach(function (b) { b.remove(); });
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

  
  function baueFormelTipps() {
    var quelle = document.getElementById("symbole");
    if (!quelle) return;
    var liste;
    try { liste = JSON.parse(quelle.textContent); }
    catch (e) { console.warn("Symbolliste (#symbole) ist kein gültiges JSON:", e); return; }

    function ohneLeer(t) { return t.replace(/[​\s]/g, ""); }
    /* für werkzeuge/symbole.py: Symbole ohne Eintrag, benutzte Einträge */
    var bericht = window.formelTippsBericht = { fehlt: {}, benutzt: {} };

    /* Nur der INDEX (unten), nicht der Exponent: r^2 ist kein r_2.
       KaTeX stapelt beides in .vlist; jedes Teil hat ein style.top
       relativ zu einer Hilfslinie (.pstrut). Liegt es weniger hoch als die
       Hilfslinie (top > −Höhe), sitzt es unter der Grundlinie = Index. */
    function indexVon(msupsub) {
      var vlist = msupsub.querySelector(".vlist");
      if (!vlist) return "";
      var index = "";
      Array.prototype.forEach.call(vlist.children, function (teil) {
        var stuetze = teil.querySelector(".pstrut");
        if (!stuetze || !teil.style.top) return;
        if (parseFloat(teil.style.top) > -parseFloat(stuetze.style.height)) index += ohneLeer(teil.textContent);
      });
      return index;
    }

    /* Abschnitts-Listen (data-symbole) einmal einlesen */
    function abschnittsListe(knoten) {
      if (!knoten.__symbole) {
        try { knoten.__symbole = JSON.parse(knoten.getAttribute("data-symbole")); }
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

    /* KaTeX fasst benachbarte kursive Buchstaben („G M m“) zu EINEM Element
       zusammen – vorher in Einzelbuchstaben aufteilen */
    Array.prototype.forEach.call(document.querySelectorAll(".katex-html .mathnormal"), function (sp) {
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
    Array.prototype.forEach.call(document.querySelectorAll(".katex-html .mathnormal, .katex-html .mord.mathrm, .katex-html .mord"), function (sp) {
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
      var index = ziel.nextElementSibling;
      var schluessel = [buchstabe];
      if (buchstabe === "\u210F" || buchstabe === "\u0127") {
        schluessel = ["\u0127", "\u210F", "hbar"];
      }
      if (index && index.classList.contains("msupsub")) {
        var t = indexVon(index);                      // z. B. "E" bei R_\text{E}^2
        if (t) {
          if (buchstabe === "\u210F" || buchstabe === "\u0127") {
            schluessel.unshift("\u0127_" + t, "\u210F_" + t, "hbar_" + t);
          } else {
            schluessel.unshift(buchstabe + "_" + t);
          }
        }
        /* Buchstabe + Index liegen gemeinsam in einem .mord – den markieren */
        var eltern = ziel.parentElement;
        if (eltern.classList.contains("mord") && eltern.children.length === 2) ziel = eltern;
      }
      for (var i = 0; i < schluessel.length; i++) {
        var text = bedeutung(schluessel[i], sp);
        if (text !== null) {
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
       verschwindet (WCAG 1.4.13): Ausblenden erst nach kurzer Pause. */
    var weg = null;
    document.addEventListener("mouseover", function (ev) {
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
       5. „#“ neben Überschriften: kopiert den Link auf den Abschnitt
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

  var DRUCKER_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/>' +
    '<path d="M6 14h12v7H6z"/></svg>';

  function baueLernhilfen() {
    var artikel = document.querySelector("article.thema");
    if (!artikel) return;
    var themaId = document.body.getAttribute("data-thema") || location.pathname;
    var tabs = artikel.querySelector(".tabs");
    var teile = tabs
      ? Array.prototype.slice.call(tabs.querySelectorAll(":scope > section.tab"))
      : Array.prototype.slice.call(artikel.querySelectorAll(".erklaerung"));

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
      kopie.querySelectorAll(".schwierigkeit, .abschnitt-link").forEach(function (b) { b.remove(); });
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
    drucken.addEventListener("click", function () { window.print(); });
    meta.append(metaText, drucken);
    /* in der Lesespalte direkt über der Reiter-Leiste (bzw. über dem Text
       der Erklärseite), damit sie so breit ist wie der Inhalt */
    var spalte = tabs || artikel.querySelector(".erklaerung");
    if (spalte) spalte.prepend(meta);

    function lesezeit(s) {
      var kopie = s.cloneNode(true);
      kopie.querySelectorAll(".katex, figure.interaktiv, svg, .reiter-weiter, .geloest-knopf, script")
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
      } else {
        t = "ca. " + lesezeit(s) + " Min. Lesezeit";
      }
      metaText.textContent = t;
    }
    zeigMeta();
    document.addEventListener("tabgewechselt", zeigMeta);
    window.addEventListener("load", zeigMeta);   /* nach KaTeX genauer */

    /* --- 5. Link auf Abschnitt ---------------------------------------- */
    teile.forEach(function (s) {
      Array.prototype.forEach.call(s.querySelectorAll("h2, h3"), function (h, i) {
        if (h.closest("figure, details, .reiter-weiter")) return;
        /* gleiche ids wie die Seitenleiste (fuelle) sie vergibt */
        if (!h.id) h.id = (s.id || "abschnitt") + "-" + (i + 1);
        var a = el("a", "abschnitt-link", "#");
        a.href = "#" + h.id;
        a.setAttribute("aria-label", "Link auf diesen Abschnitt kopieren");
        a.title = "Link auf diesen Abschnitt kopieren";
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          if (history.replaceState) history.replaceState(null, "", "#" + h.id);
          kopiere(location.href.split("#")[0] + "#" + h.id, "Link auf den Abschnitt kopiert");
        });
        h.append(a);
      });
    });

    /* --- 3. Druckansicht ---------------------------------------------- */
    var vorDruck = null;
    window.addEventListener("beforeprint", function () {
      var html = document.documentElement;
      vorDruck = { schema: html.getAttribute("data-theme"), zu: [] };
      html.setAttribute("data-theme", "light");
      Array.prototype.forEach.call(artikel.querySelectorAll("details:not([open])"), function (d) {
        d.open = true;
        vorDruck.zu.push(d);
      });
    });
    window.addEventListener("afterprint", function () {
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
        auf 80 % verkleinert; erst danach bleibt der Scrollbalken.
     c) Kurze Formeln im Fließtext brechen nicht um (siehe unten).
     Gemessen wird neu, sobald sich eine Breite ändert (Fenster, Reiter
     wechseln: ein versteckter Reiter hat die Breite 0). Lange Formeln
     schreibt man trotzdem mehrzeilig (gathered/aligned, Skill neues-thema);
     werkzeuge/lange_formeln.py findet die, die noch zu breit sind. */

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
      if (faktor < 1) k.style.fontSize = (1.21 * Math.max(0.8, faktor - 0.01)) + "em";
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
  }

  function baueFormelEinpassen() {
    if (!window.ResizeObserver) return;
    var bereiche = document.querySelectorAll("article.thema section.tab, article.thema .erklaerung");
    var breiten = new Map();
    var beobachter = new ResizeObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var b = Math.round(e.contentRect.width);
        /* Versteckt (Breite 0): vergessen, damit beim Wiederzeigen neu
           gemessen wird (z. B. Kästen, die im versteckten Reiter aufgingen) */
        if (b === 0) { breiten.delete(e.target); return; }
        if (breiten.get(e.target) === b) return;   /* Höhe egal */
        breiten.set(e.target, b);
        passeFormelnEin(e.target);
      });
    });
    Array.prototype.forEach.call(bereiche, function (b) { beobachter.observe(b); });
    /* Zugeklappte Kästen (Lösungen, Rechenkästen) erst beim Aufklappen messen */
    document.addEventListener("toggle", function (ev) {
      if (ev.target.open) passeFormelnEin(ev.target);
    }, true);
  }

  /* ---------------------------------------------------------------------
     Schnittstelle für js/uebersichten.js und js/effekte.js
     --------------------------------------------------------------------- */
  var Seite = window.Seite = {
    ROOT: ROOT, el: el, iconElement: iconElement, findeThema: findeThema,
    themaLink: themaLink, zaehle: zaehle, kapitelId: kapitelId,
    findeZweig: findeZweig, gebieteVon: gebieteVon, zaehleZweig: zaehleZweig,
    zweigLink: zweigLink, baumAst: baumAst, baumZeile: baumZeile, baumBeobachten: baumBeobachten,
    baueUebersichten: null,   /* setzt js/uebersichten.js */
    baueEffekte: null         /* setzt js/effekte.js */
  };

  /* ---------------------------------------------------------------------
     Los geht's – Reihenfolge wichtig: Effekte erst, wenn alle Karten und
     Übersichten stehen
     --------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    baueKopf();
    baueTabs();
    var leiste = baueSeitenleiste();
    baueThemenRahmen(leiste);
    baueLernhilfen();
    if (Seite.baueUebersichten) Seite.baueUebersichten();
    baueFuss();
    if (Seite.baueEffekte) Seite.baueEffekte();
    /* Formeln setzt KaTeX beim Laden – Tooltips und TeX-Knöpfe erst danach */
    function nachFormeln() { baueFormelTipps(); baueFormelKopieren(); baueFormelEinpassen(); }
    if (document.readyState === "complete") nachFormeln();
    else window.addEventListener("load", nachFormeln);
  });
})();
