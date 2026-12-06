# Regeln für js/ (ausgelagert aus CLAUDE.md am 2026-12-06)

Gelten, sobald Dateien in `js/` gelesen oder geändert werden. Die Kurzfassung steht in CLAUDE.md, Abschnitt „Architektur“. Wortlaut unverändert.

## Architektur (vollständig)

**Grundprinzip:** Navigation, Übersichten, Brotkrumen und Querverweise
erzeugen `js/seite.js` und `js/uebersichten.js` zur Laufzeit aus `js/daten.js`. Beim Hinzufügen von
Inhalten wird **nie** Navigation in HTML-Dateien angefasst.

- Kein `fetch()` (bricht unter `file://`); Daten als globale Variable `SITE`.
- `js/seite.js` bestimmt den Weg zur Wurzel aus dem `src` seines eigenen
  `<script>`-Tags – Links stimmen in jeder Ordnertiefe.
- Jede Seite bindet im `<head>` ein: `css/stil.css` (Schriften lokal per
  `@font-face` aus `extern/schriften/`), `js/daten.js`, `js/seite.js`,
  [`js/uebersichten.js` nur auf Übersichts- und Wissenswertes-Seiten,]
  `js/effekte.js` (relative Pfade, in dieser Reihenfolge); Themenseiten
  zusätzlich KaTeX aus `extern/katex/` (auto-render mit
  `onload="starteFormeln()"`), bei interaktiven Grafiken `js/interaktiv.js`
  und danach `js/modelle/<themen-id>.js`. Keine ES-Module
  (`import`/`export` bricht unter `file://`); Teile reden über
  `window.Seite` bzw. `window.Interaktiv`.
- `status` in `js/daten.js`: `"online"` = verlinkt und gezählt; `"geplant"` =
  ausgegraut mit Abzeichen, ohne Link.
- **Fünf Hauptzweige** (`SITE.zweige`, Felder `datei`, `reiter`,
  `seitenart`, optional `artikel`): `methoden` („Mathematische Grundlagen der Physik“, nur
  Fachgebiet „Mathematische Grundlagen“, Ordner `rechenmethoden`), `physik` (alle Physik-Fachgebiete;
  `mechanik` heißt „Klassische Mechanik“), `mathematik` (Analysis, Lineare
  Algebra, GDGL, Funktionentheorie), `kosmos` (Fachgebiet `astrophysik`),
  `alltagsphysik` (Fachgebiet `alltag`; `artikel: true` zeigt auf seiner
  Bereichsseite die Wissenswertes-Artikel). Entfernt und nicht wieder einbauen: „Messen &
  Auswerten“, „Computational Physics“, „Energie & Klima“.
  `SITE.fachgebiete` ist eine flache Liste mit `zweig: "<id>"`; Ordner der
  Themen = id des Fachgebiets. Zweig- und Fachgebiet-ids dürfen sich nicht
  überschneiden.
- **Experiment und Theorie zusammengeführt** (2026-11-11): ein Thema = eine
  Seite; Ex-Vorlesung liefert Phänomen und Versuche, Theo-Vorlesung die
  Herleitung. Reiner Theorie-Stoff in eigenen Kapiteln mit
  `art: "theorie"`.
- **Bereichsseiten** (`<body data-zweig>`, `baueBereichSeite()`):
  Fachgebiete als einklappbare `<details>`; Auf/Zu in localStorage
  `themen-offen`; `#<fachgebiet-id>` klappt auf. Neuer Zweig braucht eine
  eigene Bereichsseite (Kopie einer vorhandenen, `data-zweig` ändern).

`js/seite.js` erledigt (nur, wenn der Behälter existiert): Kopf- und
Fußzeile, Hell/Dunkel-Knopf; Tabs (`<div class="tabs">` mit
`<section class="tab">`, leere Tabs ausgeblendet); Seitenleiste „Auf dieser
Seite“ (h2/h3 des aktiven Tabs bzw. der `.erklaerung`); Brotkrume + „Weitere
Themen“ (`<body data-thema>`); Blättern-Pfeile unter dem Inhalt (voriges/
nächstes Online-Thema desselben Fachgebiets in `daten.js`-Reihenfolge,
`.blaettern`); Formel-Tooltips. `js/uebersichten.js`:
„Mehr dazu“ unter Artikeln (`<body data-artikel>`); Bereichs-Karten,
Bereichsseiten, Zahlenleiste, Artikelliste. `js/effekte.js`: Rand-Deko
und Effekte. Die Startreihenfolge steht am Ende von `js/seite.js`.

**Tabs und Adresse:** `seite.html#vertiefung` öffnet den Tab. Ein Hash auf
eine feste id in einem Tab öffnet den Tab und scrollt hin.

