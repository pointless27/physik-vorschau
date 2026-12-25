
(function () {
  "use strict";

  
  /* Die Liste steht in js/daten.js (SITE.spiele), weil auch die Themenübersicht
     sie zeigt. */
  var SPIELE = (window.SITE && SITE.spiele) || [];

  function los() {
    var tisch = document.getElementById("spieltisch"), wahl = document.getElementById("spiel-auswahl");
    if (!tisch || !wahl || !window.Seite) return;
    var S = window.Seite, el = S.el, ROOT = S.ROOT;
    var raute = decodeURIComponent(location.hash.replace("#", ""));
    var aktiv = SPIELE.filter(function (x) { return x.modell === raute; })[0] || null;

    function themaVon(x) { var f = S.findeThema(x.thema); return f ? f.thema : null; }

    /* ----- Spieltisch: das gewählte Modell ----- */
    if (aktiv) {
      var nr = SPIELE.indexOf(aktiv), naechstes = SPIELE[(nr + 1) % SPIELE.length], thema = themaVon(aktiv);
      tisch.className = "spieltisch";
      tisch.append(el("h2", null, aktiv.frage));
      var fig = el("figure", "interaktiv");
      fig.setAttribute("data-modell", aktiv.modell);
      fig.id = aktiv.modell;      // für geteilte Links (js/interaktiv.js, teilbar)
      if (aktiv.einfach) fig.setAttribute("data-einfach", "");
      fig.append(el("span", "titel", "Modell " + (nr + 1) + " von " + SPIELE.length), el("figcaption", null, aktiv.tu));
      tisch.append(fig);

      var fuss = el("p", "spiel-fuss");
      if (thema) {
        var a = el("a", null, "Warum ist das so? Zur Erklärung „" + thema.titel + "“");
        a.href = ROOT + thema.datei;
        fuss.append(a);
      }
      var weiter = el("a", "spiel-weiter", "Nächstes Modell: " + naechstes.frage);
      weiter.href = "#" + naechstes.modell;
      fuss.append(weiter);
      tisch.append(fuss);

      var skript = document.createElement("script");
      skript.src = ROOT + "js/modelle/" + aktiv.skript + ".js";
      skript.onload = function () { window.Interaktiv.baue(fig); };
      skript.onerror = function () { fig.append(el("p", null, "Das Modell konnte nicht geladen werden.")); };
      document.head.append(skript);
    }

    /* ----- Auswahl: alle Karten ----- */
    wahl.append(el("h2", "spiel-wahl-titel", aktiv ? "Weitere Modelle" : "Such dir eine Frage aus"));
    var raster = el("div", "spiel-raster");
    SPIELE.forEach(function (x) {
      var karte = el("a", "spiel-karte" + (x === aktiv ? " spiel-karte-aktiv" : ""));
      karte.href = "#" + x.modell;
      var bild = document.createElement("img");
      bild.src = ROOT + "bilder/spielen/" + x.modell + ".jpg";
      bild.alt = ""; bild.width = 640; bild.height = 360; bild.loading = "lazy";
      var thema = themaVon(x);
      karte.append(bild, el("strong", null, x.frage), el("span", null, x.tu));
      if (x === aktiv) karte.setAttribute("aria-current", "true");
      raster.append(karte);
    });
    wahl.append(raster);

    /* Anderes Modell gewählt: Seite neu laden und oben beginnen */
    window.addEventListener("hashchange", function () {
      try { history.scrollRestoration = "manual"; } catch (f) { /* alte Browser */ }
      window.scrollTo(0, 0);
      location.reload();
    });
    if (aktiv) {
      try { history.scrollRestoration = "manual"; } catch (f) { /* alte Browser */ }
      /* nach dem Aufbau der Kopfzeile zum Spieltisch rollen */
      setTimeout(function () { tisch.scrollIntoView({ block: "start" }); }, 60);
    }
  }

  document.addEventListener("DOMContentLoaded", los);
})();
