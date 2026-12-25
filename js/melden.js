/* ==========================================================================
   melden.js – Formular „Fehler melden“ in der Fußzeile (2026-12-24)
   ==========================================================================
   Wird von js/seite.js (baueMelden) erst beim ersten Klick auf den Knopf
   nachgeladen, damit es keine Seite aufhält.

   Zwei Wege:
   1. Formular: schickt die Nachricht an /api/melden. Dort nimmt sie das
      Programm cloudflare/worker.js an und speichert sie in der Datenbank.
      Geht nur auf der veröffentlichten Seite, nicht unter file://.
   2. Per Mail: Gmail im Browser, Mailprogramm oder Text kopieren.
      Klappt immer auf, wenn das Formular nicht geht.
   ========================================================================== */
(function () {
  "use strict";
  var Seite = window.Seite, el = Seite.el;

  /* Mailadresse: steht absichtlich NUR hier. Zum Wechseln diese Zeile
     ändern (und den Gmail-Satz in datenschutz.html). */
  var ADRESSE = "cosmic.dreamer0127@gmail.com";
  var LOKAL = location.protocol === "file:";

  function seitenTitel() {
    return document.title.split(" – ")[0].replace(/\u00AD/g, "");   // ohne weiche Trennstriche
  }

  /* Betreff und Text der Mail. Was schon im Formular steht, kommt mit. */
  function baueMail(stelle, meldung) {
    // Adresse der Seite ohne ?farbe=…, aber mit #abschnitt
    var seite = location.href.replace(/\?[^#]*/, "");
    // Lokal geöffnet: nur den Dateinamen, nicht den Ordner des Rechners
    if (LOKAL) seite = seite.slice(seite.lastIndexOf("/") + 1);
    return {
      betreff: "Fehler auf der Physik-Seite: " + seitenTitel(),
      text: [
        "Hallo,", "", "ich habe einen Fehler gefunden.", "",
        "Seite: " + seitenTitel(), seite, "",
        "Was ist falsch, und wie müsste es richtig heißen?", meldung, "",
        "Wo genau auf der Seite (Überschrift, Formel, Abbildung)?", stelle, "",
        "Tipp: Einen Screenshot kannst du hier einfügen (am Computer mit Strg+V, am Mac mit Cmd+V) oder als Anhang mitschicken.", ""
      ].join("\r\n")   // so verlangen Mails den Zeilenumbruch
    };
  }

  /* Ein Feld mit Beschriftung darüber */
  function feld(art, name, beschriftung, laenge) {
    var huelle = el("label", "melden-feld");
    var eingabe = el(art);
    eingabe.name = name;
    eingabe.maxLength = laenge;
    huelle.append(el("span", null, beschriftung), eingabe);
    return { huelle: huelle, eingabe: eingabe };
  }

  function baueFormular(ziel) {
    var formular = el("form", "melden-formular");
    var meldung = feld("textarea", "meldung", "Was ist falsch?", 4000);
    meldung.eingabe.rows = 4;
    meldung.eingabe.required = true;
    var stelle = feld("input", "stelle", "Wo auf der Seite? (freiwillig)", 300);
    var mail = feld("input", "mail", "Deine Mailadresse, falls ich nachfragen darf (freiwillig)", 200);
    mail.eingabe.type = "email";
    mail.eingabe.autocomplete = "email";

    /* Falle für Spam-Programme: für Menschen unsichtbar. Wer es ausfüllt,
       ist ein Programm, und worker.js wirft die Nachricht weg. */
    var falle = feld("input", "falle", "Dieses Feld bitte leer lassen", 100);
    falle.huelle.classList.add("melden-falle");
    falle.huelle.setAttribute("aria-hidden", "true");
    falle.eingabe.tabIndex = -1;
    falle.eingabe.autocomplete = "off";

    var senden = el("button", "knopf-leise", "Senden");
    senden.type = "submit";
    var datenschutz = el("a", null, "Datenschutz");
    datenschutz.href = Seite.ROOT + "datenschutz.html#melden";
    var fussnote = el("p", "melden-hinweis");
    fussnote.append("Titel und Adresse dieser Seite werden mitgeschickt. ", datenschutz);
    var status = el("p", "melden-status");
    status.setAttribute("role", "status");   // Vorleseprogramme lesen Änderungen vor

    /* --- Per Mail ------------------------------------------------------ */
    var mailWeg = el("details", "melden-mail");
    mailWeg.append(el("summary", null, "Lieber per Mail, zum Beispiel mit Screenshot"));
    var wege = el("div", "melden-wege");
    var gmail = el("a", "knopf-leise", "Gmail im Browser");
    gmail.target = "_blank";
    gmail.rel = "noopener noreferrer";
    var programm = el("a", "knopf-leise", "Mailprogramm");
    var kopieren = el("button", "knopf-leise", "Text kopieren");
    kopieren.type = "button";
    var hinweis = el("p", "melden-hinweis");
    hinweis.append("Anderes Postfach? Kopiere den Text und schick ihn an ",
      el("span", "melden-adresse", ADRESSE), ".");
    wege.append(gmail, programm, kopieren, hinweis);
    mailWeg.append(wege);

    function aktuelleMail() { return baueMail(stelle.eingabe.value, meldung.eingabe.value); }
    /* encodeURIComponent() verschlüsselt Umlaute, Leerzeichen und
       Zeilenumbrüche so, dass sie in einem Link erlaubt sind. */
    function fuelleLinks() {
      var m = aktuelleMail();
      var betreff = encodeURIComponent(m.betreff), text = encodeURIComponent(m.text);
      programm.href = "mailto:" + ADRESSE + "?subject=" + betreff + "&body=" + text;
      gmail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(ADRESSE) + "&su=" + betreff + "&body=" + text;
    }
    fuelleLinks();
    formular.addEventListener("input", fuelleLinks);
    window.addEventListener("hashchange", fuelleLinks);
    kopieren.addEventListener("click", function () {
      var m = aktuelleMail();
      Seite.kopiere("An: " + ADRESSE + "\r\nBetreff: " + m.betreff + "\r\n\r\n" + m.text,
        "Text kopiert. Füge ihn in eine neue Mail ein.");
    });

    /* --- Absenden ------------------------------------------------------ */
    function gehtNicht(text) {
      status.textContent = text;
      mailWeg.open = true;
    }
    formular.addEventListener("submit", function (ev) {
      ev.preventDefault();   // sonst lädt der Browser die Seite neu
      if (LOKAL) {
        gehtNicht("Das Formular geht nur auf der veröffentlichten Seite. Per Mail klappt es auch hier.");
        return;
      }
      senden.disabled = true;
      status.textContent = "Wird gesendet …";
      fetch("/api/melden", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titel: seitenTitel(), seite: location.pathname + location.hash,
          stelle: stelle.eingabe.value, meldung: meldung.eingabe.value,
          mail: mail.eingabe.value, falle: falle.eingabe.value
        })
      }).then(function (antwort) {
        if (!antwort.ok) throw new Error("Antwort " + antwort.status);
        formular.replaceChildren(status);
        status.textContent = "Danke! Deine Nachricht ist angekommen.";
      }).catch(function () {
        senden.disabled = false;
        gehtNicht("Das hat gerade nicht geklappt. Dein Text ist noch da, du kannst ihn per Mail schicken.");
      });
    });

    formular.append(meldung.huelle, stelle.huelle, mail.huelle, falle.huelle,
      senden, fussnote, status, mailWeg);
    ziel.append(formular);
    meldung.eingabe.focus();
  }

  Seite.baueMeldeFormular = baueFormular;
})();
