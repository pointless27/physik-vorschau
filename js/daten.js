

var SITE = {

  /* Reihenfolge seit 2026-11-29 (Wunsch des Betreibers): Physik zuerst,
     dann die Mathe-Grundlagen zum Nachschlagen, dann die tiefere Mathematik.
     Startseiten-Karten (schlank seit 2026-11-29): zeigen kartentext
     (kurz, wofür der Bereich ist, mit Beispielen; Wunsch 2026-11-29),
     sonst untertitel (beschreibung ist Kopf der Bereichsseite), weiter = Linktext
     unten rechts, breit = breite Karte im Abschnitt „Physik von Grund
     auf“, sonst schmale Karte im Abschnitt „Zum Staunen und
     Ausprobieren“ (neben dem Interaktiven Universum), bild = Titelbild
     der Karte (Verhältnis 2:1, gerechnet von werkzeuge/startseite_bilder.py). */
  zweige: [
    {
      id: "physik",
      name: "Physik",
      datei: "themen/physik.html",
      untertitel: "Von der Mechanik bis zur Kernphysik",
      kartentext: "Wie sich Körper bewegen, was Licht ist und woraus Atome bestehen, von der Mechanik bis zur Kernphysik. Jedes Thema zeigt erst, was passiert, und dann, warum.",
      beschreibung: "Von der Mechanik bis zur Kernphysik. Experiment und Theorie stehen zusammen: Jede Seite zeigt das Phänomen und seine Herleitung.",
      reiter: ["verstehen", "vertiefung", "beispiele", "aufgaben"],
      seitenart: "Vier Reiter: anschaulich für Neugierige, dazu Herleitungen, Beispielrechnungen und Aufgaben für Fortgeschrittene.",
      weiter: "Zu den Physik-Themen →",
      bild: "bilder/startseite/physik.jpg",
      breit: true,
      /* Einstiegs-Empfehlung auf der Startseiten-Karte (2026-11-29):
         lila Hinweis, Link auf <datei>#<ziel> (Fachgebiet aufgeklappt) */
      einstieg: { text: "Neu hier? Fang bei der Mechanik an, darauf baut fast alles auf.", ziel: "mechanik" },
      /* Satz über der Fachgebiet-Liste der Bereichsseite (2026-11-29) */
      reihenfolge: "Die Reihenfolge baut ungefähr aufeinander auf. Von oben nach unten lesen geht also gut, muss aber nicht sein."
    },
    {
      id: "methoden",
      name: "Mathematische Grundlagen der Physik",
      kurzname: "Mathe-Grundlagen",
      datei: "themen/grundlagen.html",
      untertitel: "Vektoren, Koordinaten, Integrale",
      kartentext: "Vektoren, Koordinaten, Integrale: die Mathematik, ohne die Physik nicht auskommt. Hier schlägst du nach, wenn dir beim Rechnen ein Werkzeug fehlt.",
      beschreibung: "Um Physik zu verstehen, brauchen wir etwas Mathematik. Hier wird sie erklärt: Vektoren, Koordinaten und Vektoranalysis, anschaulich und ohne Umweg über Beweise.",
      reiter: ["verstehen", "beispiele", "aufgaben"],
      seitenart: "Drei Reiter: „Verstehen“ erklärt die Mathematik selbst, dazu Beispielrechnungen und Aufgaben.",
      weiter: "Zum Werkzeugkasten →",
      bild: "bilder/startseite/grundlagen.jpg",
      breit: true
    },
    {
      id: "mathematik",
      name: "Mathematik",
      datei: "themen/mathematik.html",
      untertitel: "Analysis, Lineare Algebra, DGL",
      kartentext: "Die Mathematik, die die Physik braucht, mit Definitionen und Herleitungen, und an jeder Stelle die Physik, in der du sie wirklich brauchst.",
      beschreibung: "Die Mathematik der Physik: Analysis, Lineare Algebra, gewöhnliche und partielle Differentialgleichungen und Funktionentheorie. Jedes Thema zeigt, wo es in der Physik angewendet wird.",
      reiter: ["verstehen", "vertiefung", "beispiele", "aufgaben"],
      seitenart: "Vier Reiter: anschaulich für Neugierige, dazu Definitionen, Herleitungen, Beispielrechnungen und Aufgaben für Fortgeschrittene.",
      weiter: "Zur Mathematik →",
      bild: "bilder/startseite/mathematik.jpg",
      breit: true
    },
    {
      id: "kosmos",
      name: "Astrophysik & Kosmologie",
      kurzname: "Astrophysik",
      datei: "themen/astrophysik-kosmologie.html",
      untertitel: "Sterne, Galaxien, Universum",
      kartentext: "Wie ein Stern entsteht, wie lange er leuchtet und was am Ende von ihm übrig bleibt. Dazu Galaxien und das Universum als Ganzes, zum Lesen ohne Vorwissen.",
      beschreibung: "Wie Sterne leuchten, leben und sterben, was Galaxien zusammenhält und wie das Universum entstanden ist.",
      reiter: [],
      seitenart: "Erklärseiten: ein durchgehender Text zum Lesen. Wer nachrechnen möchte, klappt die Rechenkästen auf.",
      weiter: "Ab zu den Sternen →",
      bild: "bilder/startseite/astrophysik.jpg"
    },
    {
      id: "alltagsphysik",
      name: "Physik im Alltag",
      kurzname: "Alltag",
      datei: "themen/physik-im-alltag.html",
      untertitel: "Erstaunliches, das jeden Tag passiert",
      kartentext: "Dein Kopf altert schneller als deine Füße, und eine Wolke wiegt 500 Tonnen. Wenige Themen aus dem täglichen Leben, aber nur solche, die überraschen.",
      beschreibung: "Wenige Themen, aber nur solche, die überraschen: Physik aus dem Alltag, bei der die naheliegende Antwort falsch ist.",
      reiter: [],
      seitenart: "Erklärseiten: ein durchgehender Text zum Lesen. Wer nachrechnen möchte, klappt die Rechenkästen auf.",
      weiter: "Was steckt im Alltag? →",
      bild: "bilder/startseite/alltag.jpg"
    }
  ],

  /* Werkzeug-Seiten (Landkarte, Formelsammlung, Glossar): stehen im Menü
     „Themen“ unten und in der Themenübersicht unter „Nachschlagen“ und
     werden von der Themensuche gefunden. id = data-seite im <body>
     (markiert den Menüeintrag), Icon in ICONS (js/seite.js). */
  extras: [
    { id: "landkarte", name: "Themen-Landkarte", zeile: "Was baut worauf auf?", datei: "themen/landkarte.html", stichworte: ["Lernpfad", "Voraussetzungen", "Wissensgraph"] },
    { id: "formelsammlung", name: "Formelsammlung", zeile: "Alle Formeln auf einen Blick", datei: "themen/formelsammlung.html", stichworte: ["Formeln", "Spickzettel", "PDF", "drucken"] },
    { id: "glossar", name: "Glossar", zeile: "Fachbegriffe und Formelzeichen", datei: "themen/glossar.html", stichworte: ["Begriffe", "Lexikon", "Formelzeichen", "Symbole", "Einheiten"] }
  ],

  /* „Zum Mitmachen“ (2026-12-27): Seiten, auf denen man selbst etwas tut.
     Stehen als Bildkarten auf der Startseite, oben im Menü „Themen“ und oben
     in der Themenübersicht, dazu in der Themensuche. Reihenfolge = Reihenfolge
     hier. karte = Text der Bildkarte, Bild: bilder/mitmachen/<id>.jpg (16:9),
     Icon in ICONS (js/seite.js). */
  mitmachen: [
    { id: "himmel-heute", name: "Himmel heute Abend", zeile: "Sternenkarte zum Umschauen, Zoomen und Antippen", datei: "themen/himmel-heute.html", karte: "Welcher helle Punkt ist das? Eine Sternenkarte für deinen Ort und diese Nacht.", stichworte: ["Himmel", "Sternenhimmel", "heute Nacht", "Mondphase", "Vollmond", "Neumond", "Planeten", "Venus", "Mars", "Jupiter", "Saturn", "Merkur", "Sternschnuppen", "Perseiden", "Geminiden", "Sternbilder", "Sternkarte", "Sternenkarte", "Sternen-App", "Planetarium", "Milchstraße", "Andromedagalaxie", "Abendstern"] },
    { id: "kosmischer-ausweis", name: "Kosmischer Ausweis", zeile: "Dein Alter auf dem Mars, dein Geburtstagsstern", datei: "themen/kosmischer-ausweis.html", karte: "Wie alt bist du auf dem Mars, und das Licht welches Sterns ist so alt wie du?", stichworte: ["Ausweis", "Alter", "Mars", "Jupiter", "Gewicht", "Geburtstag", "Geburtstagsstern", "Planeten", "Karte", "teilen"] },
    { id: "mythen-check", name: "Mythen-Check", zeile: "Stimmt das? Wisch nach links oder rechts", datei: "themen/mythen-check.html", karte: "Die Fußspuren auf dem Mond halten noch eine Million Jahre. Stimmt das oder nicht?", stichworte: ["Mythen", "Mythos", "Irrtum", "Irrtümer", "Quiz", "Stimmt das", "wahr oder falsch", "Spiel", "raten"] },
    { id: "energie-leiter", name: "Energie-Leiter", zeile: "Von 10⁻²⁴ bis 10⁴⁸ Joule", datei: "themen/energie-leiter.html", karte: "Vom Lichtteilchen deines WLANs über einen Ausbruch der Sonne bis zu verschmelzenden Schwarzen Löchern.", stichworte: ["Energie", "Joule", "Größenordnung", "Umrechner", "kWh", "Kalorien", "Elektronenvolt", "Einheiten", "Vergleich"] }
  ],

  /* Die 3D-Modelle des Interaktiven Universums. Die Karten mit Bild und Text
     stehen fest in themen/interaktives-universum.html; diese Liste braucht
     die Themensuche, und die Startseite zählt daraus die Modelle. Neues
     Modell: hier UND dort eintragen. bild = Vorschaubild in themen/universum/
     (für die Themenübersicht). suchziel = steht ganz oben, wenn
     genau das gesucht wird. */
  /* Sammelseite der kleinen Modelle (Liste in js/zum-spielen.js); hier nur
     für die Themensuche */
  spielseite: { id: "zum-spielen", name: "Zum Spielen", zeile: "Über 30 kleine Modelle zum Ausprobieren", datei: "themen/zum-spielen.html", stichworte: ["Spiel", "Spiele", "spielen", "ausprobieren", "Simulation", "Experimente", "Modelle"] },

  
  spiele: [
    { modell: "einschlag", kurz: "Einschlag aus dem All", skript: "einschlaege", thema: "einschlaege", frage: "Wie groß muss ein Brocken sein, damit ein Krater bleibt?", tu: "Wähle Größe, Tempo und Winkel und lass den Brocken einschlagen." },
    { modell: "kanone", kurz: "Newtons Kanone", skript: "gravitation", thema: "gravitation", frage: "Wie schnell musst du schießen, damit die Kugel nie landet?", tu: "Stell die Geschwindigkeit ein und feuere die Kanone auf dem Berg ab." },
    { modell: "seifenhaut", kurz: "Seifenblase", skript: "interferenz", thema: "interferenz", frage: "Warum schillert eine Seifenblase in allen Farben?", tu: "Mach die Seifenhaut dicker oder dünner und schau, welche Farbe sie bekommt." },
    { modell: "kettenreaktion", kurz: "Kettenreaktion", skript: "spaltung-fusion", thema: "spaltung-fusion", frage: "Wann läuft eine Kettenreaktion aus dem Ruder?", tu: "Schieb die Steuerstäbe hinein oder heraus und schieß ein Neutron in den Brennstoff." },
    { modell: "handyWurf", kurz: "Handy-Wurf", skript: "handy-wurf", thema: "handy-wurf", frage: "Warum trudelt ein Handy, wenn du es hochwirfst?", tu: "Wirf das Handy um jede seiner drei Achsen und sieh, welche Drehung nicht hält." },
    { modell: "schaukel", kurz: "Schaukel anschieben", skript: "erzwungene-schwingung", thema: "erzwungene-schwingung", frage: "In welchem Takt musst du schieben, damit die Schaukel am höchsten fliegt?", tu: "Stell den Takt ein, schieb an und such den besten." },
    { modell: "fahrradSchubs", kurz: "Fahrrad ohne Fahrer", skript: "fahrrad", thema: "fahrrad", frage: "Warum fällt ein rollendes Fahrrad nicht um?", tu: "Gib dem Fahrrad ohne Fahrer einen Schubs und bau es danach um." },
    { modell: "elektronenkriechen", kurz: "Elektronen im Kabel", skript: "strom-widerstand", thema: "strom-widerstand", frage: "Wie lange braucht ein Elektron vom Schalter bis zur Lampe?", tu: "Schalte den Strom ein und verfolge ein einzelnes Elektron im Zeitraffer." },
    { modell: "rollrennen", kurz: "Rollrennen", skript: "rollbewegung", thema: "rollbewegung", frage: "Kugel, Ring oder Walze: Wer rollt am schnellsten bergab?", tu: "Tippe vorher, wer gewinnt, und starte dann das Rennen." },
    { modell: "fallschirm", kurz: "Fallschirmsprung", skript: "kraefte", thema: "kraefte", frage: "Wie spät darfst du den Fallschirm öffnen?", tu: "Stell ein, nach wie vielen Sekunden der Schirm aufgeht, und spring." },
    { modell: "fernrohrbau", kurz: "Fernrohr bauen", skript: "optische-instrumente", thema: "optische-instrumente", frage: "Wie baust du aus zwei Linsen ein Fernrohr?", tu: "Wähle zwei Linsen, schieb sie auseinander und stell den Mond scharf." },
    { modell: "machkegel", kurz: "Überschallknall", skript: "schall", thema: "schall", einfach: true, frage: "Wie entsteht ein Überschallknall?", tu: "Mach das Flugzeug schneller als seinen eigenen Schall." },
    { modell: "mondflucht", kurz: "Der Mond wandert aus", skript: "gezeiten", thema: "gezeiten", frage: "Wie groß stand der Mond am Himmel der Dinosaurier?", tu: "Reise durch 4,5 Milliarden Jahre Erde und Mond." },
    { modell: "teilchenschleuder", kurz: "Teilchenschleuder", skript: "magnetfeld", thema: "magnetfeld", frage: "Wie lenkt ein Magnet ein fliegendes Teilchen um?", tu: "Stell Tempo und Magnetfeld ein und triff mit dem Teilchen das Ziel." },
    { modell: "mondgeburt", kurz: "Geburt des Mondes", skript: "planetenentstehung", thema: "planetenentstehung", frage: "Wie ist der Mond entstanden?", tu: "Lass einen Planeten von der Größe des Mars auf die junge Erde prallen." },
    { modell: "pendelwelt", kurz: "Pendel auf Erde und Mond", skript: "harmonische-schwingung", thema: "harmonische-schwingung", frage: "Schwingt ein Pendel auf dem Mond langsamer?", tu: "Ändere Faden, Kugel und Ort und bau ein Pendel, das genau zwei Sekunden braucht." },
    { modell: "sternenleben", kurz: "Ein Sternenleben", skript: "sternentwicklung", thema: "sternentwicklung", frage: "Wie endet ein Stern?", tu: "Wähle einen Stern und spiel sein ganzes Leben ab." },
    { modell: "sonnenpresse", kurz: "Sonnen-Presse", skript: "sternleichen", thema: "sternleichen", frage: "Was passiert, wenn man die Sonne zusammenpresst?", tu: "Drück die Sonne zusammen, bis nicht einmal Licht mehr entkommt." },
    { modell: "polfilter", kurz: "Der dritte Polfilter", skript: "polarisation", thema: "polarisation", frage: "Kann ein zusätzlicher Filter das Licht heller machen?", tu: "Dreh zwei Filter, bis alles dunkel ist, und schieb dann einen dritten dazwischen." },
    { modell: "lochbahnen", kurz: "Bahnen am Schwarzen Loch", skript: "schwarze-loecher", thema: "schwarze-loecher", frage: "Wie nah kommst du an ein Schwarzes Loch und wieder weg?", tu: "Schick Licht und eine Raumsonde immer knapper am Loch vorbei." },
    { modell: "wellenohr", kurz: "Gravitationswellen hören", skript: "gravitationswellen", thema: "gravitationswellen", frage: "Wie klingen zwei Schwarze Löcher, die verschmelzen?", tu: "Spiel das Signal ab und hör dir den Zusammenstoß an." },
    { modell: "ladungstisch", kurz: "Ladungen schieben", skript: "coulomb", thema: "coulomb", frage: "Wie stark ziehen sich zwei geladene Kugeln an?", tu: "Zieh die Kugeln umher und sieh zu, wie sich Kräfte und Feldlinien ändern." },
    { modell: "andromedaKurs", kurz: "Andromeda auf Kurs", skript: "galaxien-kollision", thema: "galaxien-kollision", frage: "Stößt die Andromeda-Galaxie mit uns zusammen?", tu: "Spiel die nächsten zehn Milliarden Jahre ab." },
    { modell: "pendeltausch", kurz: "Zwei Pendel an einer Feder", skript: "gekoppelte-schwingungen", thema: "gekoppelte-schwingungen", frage: "Warum bleibt ein Pendel stehen, während das andere losschwingt?", tu: "Lass zwei Pendel los, die eine Feder verbindet, und verfolge die Energie." },
    { modell: "universumMischer", kurz: "Universum-Mischer", skript: "dunkle-energie", thema: "dunkle-energie", frage: "Was passiert mit einem Universum ohne Dunkle Energie?", tu: "Misch dir ein eigenes Universum und lass es ab dem Urknall laufen." },
    { modell: "himmelsFarben", kurz: "Himmelsfarben", skript: "himmelsfarbe", thema: "himmelsfarbe", frage: "Welche Farbe hat der Himmel auf dem Mars?", tu: "Lass die Sonne sinken und wechsle den Himmelskörper." },
    { modell: "eisenmagnet", kurz: "Eisen magnetisch machen", skript: "magnetismus-materie", thema: "magnetismus-materie", frage: "Wie wird ein Stück Eisen zum Magneten?", tu: "Schick Strom durch die Spule und mach das Eisen danach heiß." },
    { modell: "einsteinSchalter", kurz: "Gold ohne Einstein", skript: "gold", thema: "gold", frage: "Warum ist Gold gelb und Silber nicht?", tu: "Schalte Einsteins Relativität für die Elektronen im Gold aus." },
    { modell: "seilwelle", kurz: "Welle im Seil", skript: "wellen", thema: "wellen", frage: "Was passiert mit einer Welle am Ende des Seils?", tu: "Wackle am Seil und binde das andere Ende fest oder lass es lose." },
    { modell: "billard", kurz: "Billard", skript: "stoesse", thema: "stoesse", frage: "Wohin rollen zwei Kugeln nach dem Stoß?", tu: "Ziele, stoß zu und achte auf den Winkel zwischen den beiden Bahnen." },
    { modell: "spannungsberg", kurz: "Berg aus Spannung", skript: "potential-spannung", thema: "potential-spannung", frage: "Wie sieht elektrische Spannung aus?", tu: "Verändere die beiden Ladungen und lass eine Probeladung den Berg hinabrollen." },
    { modell: "rakete", kurz: "Rakete", skript: "impuls-schwerpunkt", thema: "impuls-schwerpunkt", frage: "Wie wird eine Rakete schneller als ihr eigener Abgasstrahl?", tu: "Betanke die Rakete und zünde." }
  ],

  modelle: [
    { id: "groessenverhaeltnisse", bild: "groessen-vorschau.jpg", name: "Größenverhältnisse des Universums", zeile: "Vom Proton bis zum beobachtbaren Universum", stichworte: ["Maßstab", "Zehnerpotenzen", "Größenvergleich", "Zoom"], suchziel: ["Größenverhältnisse", "Größenvergleich"] },
    { id: "schwarzes-loch", bild: "schwarzes-loch-vorschau.jpg", name: "Schwarzes Loch & Gravitationslinse", zeile: "Flug um ein Schwarzes Loch", stichworte: ["Einstein-Ring", "Akkretionsscheibe", "Interstellar", "Spaghettisierung", "hineinfallen"] },
    { id: "gravitation-spielplatz", bild: "spielplatz-vorschau.jpg", name: "Gravitations-Spielplatz", zeile: "Planeten werfen, Galaxien verschmelzen", stichworte: ["Schwerkraft", "Dreikörperproblem", "Umlaufbahn", "Planeten", "Simulation", "Spiel"], suchziel: ["Spiel", "Spiele", "spielen"] },
    { id: "quanten-labor", bild: "quanten-labor-vorschau.jpg", name: "Quanten-Labor", zeile: "Wellenpakete, Doppelspalt, Orbitale", stichworte: ["Wellenfunktion", "Tunneleffekt", "Doppelspalt", "Orbitale", "Stern-Gerlach", "Quantenphysik"] },
    { id: "optik-labor", bild: "optik-labor-vorschau.jpg", name: "Optik-Labor", zeile: "Laser, Spiegel und Regenbogen auf dem optischen Tisch", stichworte: ["Laser", "Spiegel", "Regenbogen", "Glasfaser", "Interferometer", "Licht", "Prisma"] },
    { id: "satelliten-tracker", bild: "satelliten-vorschau.jpg", name: "Satelliten-Tracker", zeile: "Die ISS und tausende Satelliten live", stichworte: ["ISS", "Raumstation", "Starlink", "GPS", "Umlaufbahn", "Weltraumschrott"], suchziel: ["ISS", "Raumstation", "Satellit", "Satelliten", "Starlink"] },
    { id: "lichtflug", bild: "lichtflug-vorschau.jpg", name: "Flug mit fast Lichtgeschwindigkeit", zeile: "Der Sternenhimmel aus einem sehr schnellen Raumschiff", stichworte: ["Raumschiff", "Relativitätstheorie", "Zeitreise", "Aberration", "Doppler-Effekt", "Warp"], suchziel: ["Raumschiff"] },
    { id: "sonnenfinsternis", bild: "sonnenfinsternis-vorschau.jpg", name: "Sonnenfinsternis: im Schatten des Mondes", zeile: "Neun totale Finsternisse von 1999 bis 2081", stichworte: ["Finsternis", "Korona", "Diamantring", "Mondschatten", "SoFi"] },
    { id: "karte", bild: "karte-vorschau.jpg", name: "Die echte Karte des Universums", zeile: "Planeten, Sterne und Galaxien an ihrem echten Ort", stichworte: ["Sternkarte", "Galaxien", "Quasare", "Weltall", "Kosmisches Netz"] },
    { id: "klang-labor", bild: "klang-labor-vorschau.jpg", name: "Klang-Labor", zeile: "Sandmuster auf der Platte, Weinglas zersingen", stichworte: ["Resonanz", "Chladni", "Klangfiguren", "Weinglas", "Eigenfrequenz", "Schall", "Ton"] },
    { id: "teilchenkasten", bild: "teilchenkasten-vorschau.jpg", name: "Teilchenkasten", zeile: "Fest, flüssig, gasförmig aus einzelnen Teilchen", stichworte: ["Aggregatzustand", "Schmelzen", "Verdampfen", "Gas", "Kristall", "Druck", "Temperatur", "Moleküle"] },
    { id: "feld-labor", bild: "feld-labor-vorschau.jpg", name: "Feld-Labor", zeile: "So entstehen Licht und Strom: Ladung schütteln, Dynamo drehen, Kraftwerk steuern", stichworte: ["Feldlinien", "elektrisches Feld", "Magnetfeld", "Antenne", "elektromagnetische Welle", "Funk", "Radio", "Magnet", "Ladung", "Licht", "Generator", "Dynamo", "Kraftwerk", "Induktion", "Spule", "Wechselstrom", "Drehstrom", "Netzfrequenz", "Turbine"] },
    { id: "windkanal", bild: "windkanal-vorschau.jpg", name: "Windkanal", zeile: "Flugzeug, Auto oder Kuh in den Wind stellen und selbst Formen zeichnen", stichworte: ["Luftwiderstand", "cw-Wert", "Strömung", "Aerodynamik", "Auftrieb", "Flügel", "Wirbel", "Stromlinien", "Auto", "Flugzeug", "Fahrrad", "Kuh", "A380", "Boeing 747", "Concorde", "Eurofighter", "Formel 1", "Porsche", "Golf"] },
    { id: "sonnensystem", bild: "sonnensystem-vorschau.jpg", name: "Sonnensystem in Echtzeit", zeile: "Wo Planeten, alle Monde und die Voyager-Sonden gerade sind", stichworte: ["Planeten", "Planetenbahnen", "Sonnensystem", "Simulator", "Saturnringe", "Jupitermonde", "Mond", "Monde", "Titan", "Voyager", "Raumsonden", "Pluto", "Halley", "Komet", "Mars", "Erde", "Umlaufbahn"], suchziel: ["Sonnensystem", "Planeten", "Planetenbahnen"] },
    { id: "mondlandung", bild: "mondlandung-vorschau.jpg", name: "Mondlandung selbst fliegen", zeile: "Landefähre steuern und sanft aufsetzen", stichworte: ["Mondlandung", "Apollo", "Apollo 11", "Landefähre", "Mondfähre", "Neil Armstrong", "Raumschiff", "Schwerkraft", "Triebwerk", "Rakete", "Spiel", "landen"], suchziel: ["Mondlandung", "Apollo", "Landefähre"] }
  ],

  /* Entdecker-Touren (2026-12-24): fünf Erklärseiten, die zusammen eine
     Geschichte erzählen. Die Startseite zeigt sie unter „Zum Staunen und
     Ausprobieren“, auf den Seiten einer begonnenen Tour steht am Ende
     „Station 2 von 5, weiter mit …“ (js/mitmachen.js). themen = ids in
     der Reihenfolge der Tour, nur Seiten ohne Reiter. bild = id der Seite,
     deren Titelzeichnung auf der Karte steht. */
  touren: [
    { id: "urknall", bild: "planetenentstehung", name: "Vom Urknall bis zu dir", zeile: "Woher die Atome in deinem Körper kommen",
      themen: ["fruehes-universum", "hintergrundstrahlung", "sternentwicklung", "sternenstaub", "planetenentstehung"] },
    { id: "einstein", bild: "schwarze-loecher", name: "Einstein hatte recht", zeile: "Von deinen Füßen bis zum Schwarzen Loch",
      themen: ["kopf-fuesse", "gps", "gold", "schwarze-loecher", "gravitationswellen"] },
    { id: "dunkel", bild: "beobachtbares-universum", name: "Das dunkle Universum", zeile: "Was man am Himmel nicht sieht",
      themen: ["nachthimmel", "dunkle-materie", "dunkle-energie", "beobachtbares-universum", "ende-universum"] },
    { id: "koerper", bild: "ohr", name: "Du bist ein Physiklabor", zeile: "Was dein Körper kann, ohne dass du es merkst",
      themen: ["ohr", "koerper-sonne", "strahlung-alltag", "myonen", "spiegel"] },
    { id: "quanten", bild: "schroedingers-katze", name: "Reise durch die Quantenwelt", zeile: "Von der Katze im Kasten bis zum Rechner der Zukunft",
      themen: ["schroedingers-katze", "quantencomputer", "mrt", "kaelte-rekord", "masse-energie"] }
  ],

  /* Zusätzliche Wörter, unter denen Laien ein Thema suchen und die auf der
     Seite selbst nicht (oder kaum) vorkommen: themen-id → Wörter. Nur für
     die Themensuche. Ergänzt das Feld stichworte der Themen. */
  suchwoerter: {
    "lorentz": ["Relativitätstheorie", "Einstein"],
    "zeitdilatation": ["Zeitreise", "Zeitreisen", "Einstein"],
    "wurmloecher": ["Zeitreisen", "Zeittunnel", "Sternentor", "Interstellar", "Zurück in die Zukunft"],
    "exoplaneten": ["Aliens", "Außerirdische", "Leben im All"],
    "fermi-paradoxon": ["Ufo", "Ufos", "Alien", "E.T.", "fliegende Untertassen"],
    "spaltung-fusion": ["Atombombe", "Atomkraftwerk", "Kernkraftwerk", "Atomkraft"],
    "em-wellen": ["Licht", "Radio", "Handystrahlung", "WLAN"],
    "photoeffekt": ["Licht", "Solarzelle"],
    "materiewellen": ["Licht"],
    "schroedingergleichung": ["Quantenphysik"],
    "schroedingers-katze": ["Quantenphysik", "Einstein", "Teleportation", "Quantenverschränkung", "Schrödinger Katze"],
    "quantencomputer": ["Quantenrechner", "Qubits", "Quantenphysik", "Verschlüsselung knacken"],
    "fliegen": ["Warum fliegt ein Flugzeug", "Flieger", "Tragflügel", "Luftfahrt", "Hubschrauber", "Segel"],
    "stroemende-fluide": ["Navier-Stokes", "Navier-Stokes-Gleichung"],
    "mrt": ["MRI", "Kernspin", "Kernspintomograph", "Radiologie", "Röntgen", "Herzschrittmacher", "Warum ist das MRT so laut"]
  },

  fachgebiete: [

    /* =====================================================================
       ZWEIG 1: MATHEMATISCHE GRUNDLAGEN DER PHYSIK
       ===================================================================== */

    {
      id: "rechenmethoden",
      zweig: "methoden",
      name: "Mathematische Grundlagen",
      beschreibung: "Vektoren, Matrizen und Vektoranalysis: das Rüstzeug, mit dem in der Physik gerechnet wird, ohne Umweg über die Beweise.",
      kapitel: [
        {
          name: "Vektoren & Matrizen",
          themen: [
            { id: "vektoren", titel: "Vektorrechnung", datei: "themen/rechenmethoden/vektoren.html", status: "online" },
            { id: "matrizen", titel: "Matrizen und Determinanten", datei: "themen/rechenmethoden/matrizen.html", status: "online", braucht: ["vektoren"] }
          ]
        },
        {
          name: "Koordinaten & Vektoranalysis",
          themen: [
            { id: "koordinatensysteme", titel: "Krummlinige Koordinatensysteme", datei: "themen/rechenmethoden/koordinatensysteme.html", status: "online", braucht: ["vektoren"] },
            { id: "differentialoperatoren", titel: "Gradient, Divergenz und Rotation", datei: "themen/rechenmethoden/differentialoperatoren.html", status: "online", braucht: ["vektoren"] },
            { id: "operatoren-krummlinig", titel: "Differentialoperatoren in krummlinigen Koordinaten", datei: "themen/rechenmethoden/operatoren-krummlinig.html", status: "online", braucht: ["koordinatensysteme", "differentialoperatoren"] }
          ]
        },
        {
          name: "Integrieren & Differentialgleichungen",
          themen: [
            { id: "kurvenintegrale", titel: "Kurven-, Flächen- und Volumenintegrale", datei: "themen/rechenmethoden/kurvenintegrale.html", status: "online", braucht: ["koordinatensysteme"] },
            { id: "integralsaetze", titel: "Die Integralsätze von Gauß und Stokes", datei: "themen/rechenmethoden/integralsaetze.html", status: "online", braucht: ["differentialoperatoren", "kurvenintegrale"] },
            { id: "dgl-physik", titel: "Differentialgleichungen in der Physik", datei: "themen/rechenmethoden/dgl-physik.html", status: "online" }
          ]
        }
      ]
    },


    
    {
      id: "mechanik",
      zweig: "physik",
      name: "Klassische Mechanik",
      beschreibung: "Hier fängt alles an. Für die fallende Kaffeetasse gelten dieselben Gesetze von Kraft, Energie und Impuls wie für eine Planetenbahn.",
      kapitel: [
        {
          name: "Kinematik",
          themen: [
            { id: "bewegung-1d", titel: "Bewegung in einer Dimension", datei: "themen/mechanik/bewegung-1d.html", status: "online" },
            { id: "bewegung-3d", titel: "Bewegung in drei Dimensionen", datei: "themen/mechanik/bewegung-3d.html", status: "online", braucht: ["bewegung-1d", "vektoren"] }
          ]
        },
        {
          name: "Dynamik",
          themen: [
            { id: "newton-axiome", titel: "Die Newtonschen Axiome", datei: "themen/mechanik/newton-axiome.html", status: "online", braucht: ["bewegung-3d"] },
            { id: "kraefte", titel: "Kräfte im Alltag: Gewicht, Reibung, Federn", datei: "themen/mechanik/kraefte.html", status: "online", braucht: ["newton-axiome"] }
          ]
        },
        {
          name: "Arbeit & Energie",
          themen: [
            { id: "arbeit-leistung", titel: "Arbeit und Leistung", datei: "themen/mechanik/arbeit-leistung.html", status: "online", braucht: ["kraefte", "kurvenintegrale"] },
            { id: "energieerhaltung", titel: "Energieformen und Energieerhaltung", datei: "themen/mechanik/energieerhaltung.html", status: "online", braucht: ["arbeit-leistung"] }
          ]
        },
        {
          name: "Impuls & Stöße",
          themen: [
            { id: "impuls-schwerpunkt", titel: "Schwerpunkt und Impulserhaltung", datei: "themen/mechanik/impuls-schwerpunkt.html", status: "online", suchziel: ["Impuls"], braucht: ["newton-axiome"] },
            { id: "stoesse", titel: "Elastische und inelastische Stöße", datei: "themen/mechanik/stoesse.html", status: "online", braucht: ["impuls-schwerpunkt", "energieerhaltung"] }
          ]
        },
        {
          name: "Rotation",
          themen: [
            { id: "drehbewegung", titel: "Drehbewegung: Drehmoment, Trägheitsmoment, Drehimpuls", datei: "themen/mechanik/drehbewegung.html", status: "online", braucht: ["impuls-schwerpunkt", "energieerhaltung"] },
            { id: "rollbewegung", titel: "Rollbewegung", datei: "themen/mechanik/rollbewegung.html", status: "online", braucht: ["drehbewegung"] },
            { id: "kreisel", titel: "Trägheitstensor und Kreisel", datei: "themen/mechanik/kreisel.html", status: "online", braucht: ["drehbewegung", "matrizen"] },
            { id: "scheinkraefte", titel: "Scheinkräfte: Zentrifugal- und Corioliskraft", datei: "themen/mechanik/scheinkraefte.html", status: "online", braucht: ["drehbewegung"] }
          ]
        },
        {
          name: "Gravitation",
          themen: [
            { id: "gravitation", titel: "Das Newtonsche Gravitationsgesetz", datei: "themen/mechanik/gravitation.html", status: "online", braucht: ["energieerhaltung"] },
            { id: "kepler", titel: "Planetenbewegung und die Keplerschen Gesetze", datei: "themen/mechanik/kepler.html", status: "online", braucht: ["gravitation", "drehbewegung"] }
          ]
        },
        {
          name: "Kontinuumsmechanik",
          themen: [
            { id: "elastizitaet", titel: "Elastizität: Dehnung, Kompression und Scherung", datei: "themen/mechanik/elastizitaet.html", status: "online", braucht: ["kraefte"] },
            { id: "ruhende-fluide", titel: "Ruhende Fluide: Druck und Auftrieb", datei: "themen/mechanik/ruhende-fluide.html", status: "online", braucht: ["kraefte"] },
            { id: "stroemende-fluide", titel: "Strömende Fluide: Bernoulli und Viskosität", datei: "themen/mechanik/stroemende-fluide.html", status: "online", braucht: ["ruhende-fluide", "energieerhaltung"] }
          ]
        },
        {
          name: "Analytische Mechanik",
          art: "theorie",
          themen: [
            { id: "lagrange", titel: "Der Lagrange-Formalismus", datei: "themen/mechanik/lagrange.html", status: "online", braucht: ["energieerhaltung", "koordinatensysteme", "dgl-physik"] },
            { id: "noether", titel: "Symmetrien und Erhaltungssätze", datei: "themen/mechanik/noether.html", status: "online", braucht: ["lagrange", "drehbewegung"] },
            { id: "hamilton", titel: "Der Hamilton-Formalismus", datei: "themen/mechanik/hamilton.html", status: "online", braucht: ["lagrange"] }
          ]
        }
      ]
    },

    {
      id: "thermodynamik",
      zweig: "physik",
      name: "Thermodynamik & Statistische Physik",
      beschreibung: "Warum schmilzt ein Eiswürfel im warmen Raum, gefriert dort aber nie von selbst? Es geht um Wärme, Temperatur und Vorgänge, die nur in eine Richtung laufen. Am Ende steht die Statistik vieler Teilchen.",
      kapitel: [
        {
          name: "Gase",
          themen: [
            { id: "ideales-gas", titel: "Das ideale Gas und die kinetische Gastheorie", datei: "themen/thermodynamik/ideales-gas.html", status: "online", braucht: ["impuls-schwerpunkt", "ruhende-fluide"] },
            { id: "reale-gase", titel: "Reale Gase und die Van-der-Waals-Gleichung", datei: "themen/thermodynamik/reale-gase.html", status: "online", braucht: ["ideales-gas"] }
          ]
        },
        {
          name: "Wärme & Energie",
          themen: [
            { id: "waermekapazitaet", titel: "Wärmekapazität und Wärmetransport", datei: "themen/thermodynamik/waermekapazitaet.html", status: "online", braucht: ["ideales-gas"] },
            { id: "transportphaenomene", titel: "Diffusion, Wärmeleitung und Viskosität", datei: "themen/thermodynamik/transportphaenomene.html", status: "online", braucht: ["waermekapazitaet", "stroemende-fluide"] },
            { id: "hauptsaetze", titel: "Die Hauptsätze der Thermodynamik", datei: "themen/thermodynamik/hauptsaetze.html", status: "online", braucht: ["waermekapazitaet", "energieerhaltung"] },
            { id: "kreisprozesse", titel: "Kreisprozesse: Wärmekraftmaschine und Wärmepumpe", datei: "themen/thermodynamik/kreisprozesse.html", status: "online", braucht: ["hauptsaetze"] }
          ]
        },
        {
          name: "Thermodynamische Potentiale",
          art: "theorie",
          themen: [
            { id: "potentiale", titel: "Thermodynamische Potentiale und Maxwell-Relationen", datei: "themen/thermodynamik/potentiale.html", status: "online", suchziel: ["Gibbs"], braucht: ["hauptsaetze"] },
            { id: "phasenuebergaenge", titel: "Phasenübergänge", datei: "themen/thermodynamik/phasenuebergaenge.html", status: "online", braucht: ["potentiale", "reale-gase"] }
          ]
        },
        {
          name: "Statistische Physik",
          art: "theorie",
          themen: [
            { id: "ensembles", titel: "Ensembles und Zustandssumme", datei: "themen/thermodynamik/ensembles.html", status: "online", braucht: ["potentiale"] },
            { id: "quantenstatistik", titel: "Quantenstatistik: Fermi- und Bose-Gase", datei: "themen/thermodynamik/quantenstatistik.html", status: "online", braucht: ["ensembles"] },
            { id: "ising", titel: "Das Ising-Modell: Simulation und Quantenphasenübergang", datei: "themen/thermodynamik/ising.html", status: "online", braucht: ["ensembles", "phasenuebergaenge"], stichworte: ["Monte-Carlo", "Metropolis", "Wolff-Algorithmus", "Querfeld", "Heisenberg-Modell", "Hubbard-Modell", "Onsager"] }
          ]
        }
      ]
    },

    {
      id: "schwingungen-wellen",
      zweig: "physik",
      name: "Schwingungen & Wellen",
      beschreibung: "Pendel, Saiten und Schall: was schwingt, wie Wellen sich ausbreiten und warum sich Wellen überlagern.",
      kapitel: [
        {
          name: "Schwingungen",
          themen: [
            { id: "harmonische-schwingung", titel: "Der harmonische Oszillator", datei: "themen/schwingungen-wellen/harmonische-schwingung.html", status: "online", braucht: ["kraefte", "dgl-physik"], suchziel: ["Pendel"], stichworte: ["Federpendel", "Fadenpendel", "Schwingung"] },
            { id: "erzwungene-schwingung", titel: "Gedämpfte und erzwungene Schwingungen, Resonanz", datei: "themen/schwingungen-wellen/erzwungene-schwingung.html", status: "online", braucht: ["harmonische-schwingung"] },
            { id: "gekoppelte-schwingungen", titel: "Gekoppelte Schwingungen", datei: "themen/schwingungen-wellen/gekoppelte-schwingungen.html", status: "online", braucht: ["harmonische-schwingung", "matrizen"] }
          ]
        },
        {
          name: "Wellen",
          themen: [
            { id: "wellen", titel: "Wellen und die Wellengleichung", datei: "themen/schwingungen-wellen/wellen.html", status: "online", braucht: ["gekoppelte-schwingungen"], stichworte: ["Wellengleichung", "Phasengeschwindigkeit", "Wellenlänge", "Dispersion", "Intensität"] },
            { id: "ueberlagerung", titel: "Überlagerung, stehende Wellen und Schwebung", datei: "themen/schwingungen-wellen/ueberlagerung.html", status: "online", braucht: ["wellen"], stichworte: ["Interferenz", "stehende Welle", "Eigenschwingung", "Oberton", "Fourier", "Gruppengeschwindigkeit", "Reflexion"] },
            { id: "schall", titel: "Schall und Doppler-Effekt", datei: "themen/schwingungen-wellen/schall.html", status: "online", braucht: ["wellen", "hauptsaetze"], stichworte: ["Schallgeschwindigkeit", "Dezibel", "Schallpegel", "Schalldruck", "Doppler-Effekt", "Machkegel", "Überschallknall", "Ultraschall"] }
          ]
        }
      ]
    },

    {
      id: "elektrodynamik",
      zweig: "physik",
      name: "Elektrodynamik",
      beschreibung: "Es beginnt mit Ladungen, Strömen und Feldern. Am Ende stehen die Maxwell-Gleichungen, und aus ihnen folgt, dass Licht eine elektromagnetische Welle ist.",
      kapitel: [
        {
          name: "Elektrostatik",
          themen: [
            { id: "coulomb", titel: "Ladung und Coulomb-Gesetz", datei: "themen/elektrodynamik/coulomb.html", status: "online", braucht: ["gravitation"] },
            { id: "elektrisches-feld", titel: "Das elektrische Feld und der Satz von Gauß", datei: "themen/elektrodynamik/elektrisches-feld.html", status: "online", braucht: ["coulomb", "integralsaetze"] },
            { id: "potential-spannung", titel: "Potential und Spannung", datei: "themen/elektrodynamik/potential-spannung.html", status: "online", braucht: ["elektrisches-feld"] },
            { id: "kondensator", titel: "Kondensator und Dielektrika", datei: "themen/elektrodynamik/kondensator.html", status: "online", braucht: ["potential-spannung"] }
          ]
        },
        {
          name: "Ströme & Magnetfelder",
          themen: [
            { id: "strom-widerstand", titel: "Elektrischer Strom und Widerstand", datei: "themen/elektrodynamik/strom-widerstand.html", status: "online", braucht: ["potential-spannung"] },
            { id: "magnetfeld", titel: "Magnetfelder und Lorentzkraft", datei: "themen/elektrodynamik/magnetfeld.html", status: "online", braucht: ["strom-widerstand"] },
            { id: "magnetostatik", titel: "Biot-Savart und das Ampèresche Gesetz", datei: "themen/elektrodynamik/magnetostatik.html", status: "online", braucht: ["magnetfeld", "integralsaetze"] },
            { id: "magnetismus-materie", titel: "Magnetismus in Materie", datei: "themen/elektrodynamik/magnetismus-materie.html", status: "online", braucht: ["magnetostatik"] }
          ]
        },
        {
          name: "Zeitabhängige Felder",
          themen: [
            { id: "induktion", titel: "Elektromagnetische Induktion", datei: "themen/elektrodynamik/induktion.html", status: "online", braucht: ["magnetostatik"] },
            { id: "wechselstrom", titel: "Wechselstrom und Schwingkreis", datei: "themen/elektrodynamik/wechselstrom.html", status: "online", braucht: ["induktion", "kondensator", "erzwungene-schwingung"] },
            { id: "maxwell", titel: "Die Maxwell-Gleichungen", datei: "themen/elektrodynamik/maxwell.html", status: "online", suchziel: ["Maxwell"], braucht: ["induktion", "kondensator"] }
          ]
        },
        {
          name: "Elektromagnetische Wellen",
          themen: [
            { id: "em-wellen", titel: "Elektromagnetische Wellen", datei: "themen/elektrodynamik/em-wellen.html", status: "online", suchziel: ["Licht", "Mikrowelle", "Mikrowellen", "Mikrowellenherd"], braucht: ["maxwell", "wellen"] },
            { id: "dipolstrahlung", titel: "Wie Antennen strahlen: der Hertzsche Dipol", datei: "themen/elektrodynamik/dipolstrahlung.html", status: "online", braucht: ["em-wellen"] }
          ]
        },
        {
          name: "Methoden der Elektrodynamik",
          art: "theorie",
          themen: [
            { id: "multipole", titel: "Multipolentwicklung", datei: "themen/elektrodynamik/multipole.html", status: "online", braucht: ["potential-spannung", "koordinatensysteme"] },
            { id: "randwertprobleme", titel: "Randwertprobleme und Greensche Funktionen", datei: "themen/elektrodynamik/randwertprobleme.html", status: "online", braucht: ["potential-spannung", "integralsaetze"], stichworte: ["Greensche Funktion", "Spiegelladung", "Bildladung", "Dirichlet", "Neumann", "Eindeutigkeitssatz", "Separation der Variablen", "Influenz"] },
            { id: "eichung", titel: "Potentiale und Eichfreiheit", datei: "themen/elektrodynamik/eichung.html", status: "online", braucht: ["maxwell", "magnetostatik"], stichworte: ["Vektorpotential", "Eichtransformation", "Coulomb-Eichung", "Lorenz-Eichung", "Helmholtz-Zerlegung", "retardierte Potentiale", "Viererpotential"] }
          ]
        }
      ]
    },

    {
      id: "optik",
      zweig: "physik",
      name: "Optik",
      beschreibung: "Licht als Strahl und als Welle: Linsen, Interferenz, Beugung und der Laser.",
      kapitel: [
        {
          name: "Geometrische Optik",
          themen: [
            { id: "reflexion-brechung", titel: "Reflexion und Brechung", datei: "themen/optik/reflexion-brechung.html", status: "online", braucht: ["em-wellen"], stichworte: ["Brechungsgesetz", "Snellius", "Fermatsches Prinzip", "Totalreflexion", "Glasfaser", "Fresnelsche Formeln", "Brewster-Winkel", "evaneszente Welle", "Strahlengleichung"] },
            { id: "linsen", titel: "Linsen und optische Abbildung", datei: "themen/optik/linsen.html", status: "online", braucht: ["reflexion-brechung"], stichworte: ["Brennweite", "Sammellinse", "Zerstreuungslinse", "Abbildungsgleichung", "Linsenmachergleichung", "Dioptrie", "Brechkraft", "Hauptebene", "Hohlspiegel", "Parabolspiegel", "Abbildungsfehler", "Aberration", "Achromat", "ABCD-Matrix", "virtuelles Bild"] },
            { id: "optische-instrumente", titel: "Optische Instrumente: Lupe, Mikroskop, Teleskop", datei: "themen/optik/optische-instrumente.html", status: "online", braucht: ["linsen"], stichworte: ["Sehwinkel", "Vergrößerung", "deutliche Sehweite", "Lupe", "Mikroskop", "Objektiv", "Okular", "Tubuslänge", "Fernrohr", "Kepler-Fernrohr", "Galilei-Fernrohr", "Fernglas", "Austrittspupille", "Spiegelteleskop", "Kamera", "Blendenzahl", "Schärfentiefe", "hyperfokale Distanz"] }
          ]
        },
        {
          name: "Wellenoptik",
          themen: [
            { id: "interferenz", titel: "Interferenz", datei: "themen/optik/interferenz.html", status: "online", braucht: ["reflexion-brechung", "ueberlagerung"], stichworte: ["Interferenzterm", "Visibilität", "Kontrast", "dünne Schichten", "Seifenblase", "Phasensprung", "Newtonsche Ringe", "Keil", "Haidinger-Ringe", "Entspiegelung", "Antireflexschicht", "Michelson-Interferometer", "Stokes-Relationen", "Vielstrahlinterferenz", "Airy-Formel", "Fabry-Pérot", "Etalon", "Finesse", "freier Spektralbereich"] },
            { id: "kohaerenz", titel: "Kohärenz", datei: "themen/optik/kohaerenz.html", status: "online", braucht: ["interferenz"], stichworte: ["Kohärenzgrad", "Kohärenzfunktion", "Kohärenzzeit", "Kohärenzlänge", "zeitliche Kohärenz", "räumliche Kohärenz", "Kohärenzbreite", "Wiener-Chintschin", "Wiener-Khinchin", "Autokorrelation", "van Cittert-Zernike", "Sterninterferometer", "Fourier-Spektroskopie", "Natrium-Doppellinie", "OCT"] },
            { id: "beugung", titel: "Beugung an Spalt und Gitter", datei: "themen/optik/beugung.html", status: "online", braucht: ["interferenz"], stichworte: ["Huygenssches Prinzip", "Einzelspalt", "Doppelspalt", "Gitter", "Gittergleichung", "Gitterkonstante", "Reflexionsgitter", "Blazewinkel", "Littrow", "Airy-Scheibchen", "Kreisblende", "Fresnelzonen", "Zonenplatte", "Poisson-Fleck", "Fresnel-Beugung", "Fraunhofer-Beugung", "Fresnelzahl", "Babinet", "Talbot-Effekt", "CD"] },
            { id: "aufloesung", titel: "Das Auflösungsvermögen", datei: "themen/optik/aufloesung.html", status: "online", braucht: ["beugung", "optische-instrumente"], stichworte: ["Rayleigh-Kriterium", "Sparrow-Kriterium", "Abbesche Sinusbedingung", "numerische Apertur", "Immersionsöl", "Auflösungsgrenze", "Abbe-Limit", "Abbesche Theorie", "Fourieroptik", "4f-Aufbau", "Raumfilter", "Ortsfrequenz", "spektrales Auflösungsvermögen", "Prismenspektrometer", "Seeing", "adaptive Optik", "Superauflösung", "STED", "PALM", "STORM"] }
          ]
        },
        {
          name: "Licht in Materie",
          themen: [
            { id: "polarisation", titel: "Polarisation und Doppelbrechung", datei: "themen/optik/polarisation.html", status: "online", braucht: ["em-wellen", "reflexion-brechung"], stichworte: ["linear polarisiert", "zirkular polarisiert", "elliptisch polarisiert", "Polarisationsellipse", "Jones-Vektor", "Jones-Matrix", "Gesetz von Malus", "Polarisationsfilter", "Stokes-Parameter", "Poincaré-Kugel", "Polarisationsgrad", "Dichroismus", "anisotrop", "Indexellipsoid", "optische Achse", "einachsig", "ordentlich", "außerordentlich", "Kalkspat", "Calcit", "Walk-off", "Nicol-Prisma", "Glan-Thompson", "Lambda-Viertel-Platte", "Lambda-Halbe-Platte", "Verzögerungsplatte", "optische Aktivität", "Drehvermögen", "Polarimeter", "Spannungsdoppelbrechung", "Spannungsoptik"] },
            { id: "dispersion", titel: "Dispersion", datei: "themen/optik/dispersion.html", status: "online", braucht: ["reflexion-brechung", "erzwungene-schwingung", "ueberlagerung"], stichworte: ["Brechzahl", "Phasengeschwindigkeit", "Gruppengeschwindigkeit", "Gruppenindex", "Prisma", "Regenbogen", "Lorentz-Oszillator", "komplexe Brechzahl", "Absorptionskoeffizient", "Suszeptibilität", "normale Dispersion", "anomale Dispersion", "Sellmeier-Gleichung", "Cauchy", "Abbe-Zahl", "Kronglas", "Flintglas", "Drude-Modell", "Plasmafrequenz", "Skin-Tiefe", "Ionosphäre", "Gruppengeschwindigkeitsdispersion", "GVD", "Chirp", "Pulsverbreiterung", "Glasfaser", "Signalgeschwindigkeit", "Kramers-Kronig"] },
            { id: "laser", titel: "Grundlagen des Lasers", datei: "themen/optik/laser.html", status: "online", braucht: ["interferenz", "kohaerenz"], stichworte: ["stimulierte Emission", "spontane Emission", "Absorption", "Einstein-Koeffizienten", "Besetzungsinversion", "Pumpen", "Drei-Niveau-System", "Vier-Niveau-System", "Resonator", "Laserschwelle", "Verstärkung", "Gewinnsättigung", "longitudinale Moden", "Modenabstand", "Etalon", "Gaußstrahl", "Rayleigh-Länge", "Strahltaille", "Divergenz", "Gouy-Phase", "M²", "Strahlparameterprodukt", "Helium-Neon-Laser", "HeNe", "Rubinlaser", "Nd:YAG", "Diodenlaser", "ECDL", "Maser", "Güteschaltung", "Modenkopplung"] }
          ]
        }
      ]
    },

    {
      id: "relativitaet",
      zweig: "physik",
      name: "Relativitätstheorie",
      beschreibung: "Warum bewegte Uhren langsamer gehen und Masse eine Form von Energie ist.",
      kapitel: [
        {
          name: "Spezielle Relativitätstheorie",
          themen: [
            { id: "lorentz", titel: "Relativitätsprinzip und Lorentz-Transformation", datei: "themen/relativitaet/lorentz.html", status: "online", suchziel: ["Relativitätstheorie"], braucht: ["scheinkraefte", "em-wellen", "interferenz"], stichworte: ["Michelson-Morley", "Äther", "Einstein", "Postulate", "Galilei-Transformation", "Inertialsystem", "Lichtgeschwindigkeit", "Uhrensynchronisation", "Rapidität", "Lorentzfaktor", "Gleichzeitigkeit", "Geschwindigkeitsaddition", "Minkowski-Diagramm", "Aberration", "Kennedy-Thorndike"] },
            { id: "zeitdilatation", titel: "Zeitdilatation und Längenkontraktion", datei: "themen/relativitaet/zeitdilatation.html", status: "online", braucht: ["lorentz"], stichworte: ["Zeitdehnung", "Lorentzkontraktion", "Eigenzeit", "Eigenlänge", "Lichtuhr", "Myonen", "Zwillingsparadoxon", "Uhrenhypothese", "Weltlinie", "Hafele-Keating", "GPS", "Leiterparadoxon", "Garagenparadoxon"] },
            { id: "relativistische-dynamik", titel: "Relativistische Energie und Impuls", datei: "themen/relativitaet/relativistische-dynamik.html", status: "online", braucht: ["zeitdilatation", "impuls-schwerpunkt", "energieerhaltung"], stichworte: ["E = mc²", "Ruheenergie", "Viererimpuls", "Vierergeschwindigkeit", "Minkowski-Kraft", "Viererkraft", "relativistischer Impuls", "kinetische Energie", "Energie-Impuls-Beziehung", "Massendefekt", "Bindungsenergie", "invariante Masse", "relativistische Masse", "Hyperbelbewegung", "Schwellenenergie", "Compton-Effekt", "Antiproton"] }
          ]
        },
        {
          name: "Kovariante Formulierung",
          art: "theorie",
          themen: [
            { id: "vierervektoren", titel: "Vierervektoren und Minkowski-Raum", datei: "themen/relativitaet/vierervektoren.html", status: "online", braucht: ["lorentz", "zeitdilatation", "matrizen"], stichworte: ["Minkowski-Raum", "Vierervektor", "Metrik", "Minkowski-Metrik", "kovariant", "kontravariant", "Index ziehen", "duale Basis", "Skalarprodukt", "Lichtkegel", "zeitartig", "raumartig", "lichtartig", "Kausalität", "Lorentz-Gruppe", "Tensor", "Viererwellenvektor", "Doppler-Effekt", "Aberration", "Vierergradient", "Viererdivergenz", "d'Alembert-Operator", "Summenkonvention"] },
            { id: "kovariante-elektrodynamik", titel: "Kovariante Elektrodynamik", datei: "themen/relativitaet/kovariante-elektrodynamik.html", status: "online", braucht: ["vierervektoren", "relativistische-dynamik", "maxwell", "eichung"], stichworte: ["Feldstärketensor", "Faraday-Tensor", "Viererpotential", "Viererstrom", "kovariante Maxwell-Gleichungen", "dualer Feldstärketensor", "Transformation der Felder", "Invarianten des Feldes", "Lorentzkraft kovariant", "Minkowski-Kraft", "E×B-Drift", "Wien-Filter", "bewegte Punktladung", "Magnetismus als relativistischer Effekt", "Lagrange-Dichte", "Lorenz-Eichung"] }
          ]
        }
      ]
    },

    {
      id: "quantenphysik",
      zweig: "physik",
      name: "Quantenphysik",
      beschreibung: "Licht als Teilchen, Elektronen als Wellen und die Schrödingergleichung, die beides beschreibt.",
      kapitel: [
        {
          name: "Der Weg zur Quantenphysik",
          themen: [
            { id: "hohlraumstrahlung", titel: "Hohlraumstrahlung und das Plancksche Gesetz", datei: "themen/quantenphysik/hohlraumstrahlung.html", status: "online", braucht: ["em-wellen", "ensembles"], stichworte: ["schwarzer Körper", "schwarzer Strahler", "Wärmestrahlung", "Kirchhoff", "Emissionsgrad", "Moden", "Modendichte", "Rayleigh-Jeans", "Ultraviolettkatastrophe", "Wiensches Gesetz", "Planck", "Wirkungsquantum", "Wiensches Verschiebungsgesetz", "Stefan-Boltzmann", "kosmische Hintergrundstrahlung", "CMB", "Glühlampe"] },
            { id: "photoeffekt", titel: "Photoeffekt und Compton-Effekt", datei: "themen/quantenphysik/photoeffekt.html", status: "online", braucht: ["hohlraumstrahlung", "relativistische-dynamik"], stichworte: ["Photon", "Lichtquant", "Hallwachs", "Gegenfeldmethode", "Haltespannung", "Austrittsarbeit", "Grenzfrequenz", "Einstein", "Millikan", "Photomultiplier", "Photodiode", "Solarzelle", "innerer Photoeffekt", "Bandlücke", "Bremsstrahlung", "Duane-Hunt", "Compton-Wellenlänge", "Compton-Kante", "Paarerzeugung", "Positron"] },
            { id: "materiewellen", titel: "Materiewellen und Welle-Teilchen-Dualismus", datei: "themen/quantenphysik/materiewellen.html", status: "online", braucht: ["ueberlagerung", "interferenz", "beugung"], stichworte: ["de Broglie", "Materiewelle", "Wellenlänge", "Elektronenbeugung", "Davisson-Germer", "Thomson", "Doppelspalt", "Wellenpaket", "Zerfließen", "Gruppengeschwindigkeit", "Phasengeschwindigkeit", "Born", "Wahrscheinlichkeitsdichte", "Heisenberg", "Unschärferelation", "Kapitza-Dirac", "Welle-Teilchen-Dualismus", "Komplementarität", "Linienbreite"] }
          ]
        },
        {
          name: "Schrödingergleichung",
          themen: [
            { id: "schroedingergleichung", titel: "Die Schrödingergleichung", datei: "themen/quantenphysik/schroedingergleichung.html", status: "online", braucht: ["materiewellen", "dgl-physik", "hamilton"], suchziel: ["Quantenmechanik"], stichworte: ["Schrödingergleichung", "zeitabhängig", "zeitunabhängig", "Hamilton-Operator", "Wellenfunktion", "Wahrscheinlichkeitsstrom", "Kontinuitätsgleichung", "Normierung", "stationärer Zustand", "Eigenwert", "Eigenfunktion", "Erwartungswert", "Observable", "Operator", "Dirac-Notation", "Bra-Ket", "Anschlussbedingungen", "Schießverfahren", "Knoten", "Ehrenfest-Theorem", "Superposition"] },
            { id: "potentialtopf", titel: "Potentialtopf und Tunneleffekt", datei: "themen/quantenphysik/potentialtopf.html", status: "online", braucht: ["schroedingergleichung"], stichworte: ["Teilchen im Kasten", "Kastenpotential", "unendlich tiefer Potentialtopf", "endlicher Potentialtopf", "Nullpunktsenergie", "Entartung", "Quantenpunkt", "Deltapotential", "Potentialstufe", "Reflexion", "Transmission", "Potentialbarriere", "Tunneleffekt", "Tunnelwahrscheinlichkeit", "Eindringtiefe", "Rastertunnelmikroskop", "Alpha-Zerfall", "Gamow", "Geiger-Nuttall", "Feldemission", "Resonanz", "Ramsauer-Effekt"] },
            { id: "quanten-oszillator", titel: "Der quantenmechanische Oszillator", datei: "themen/quantenphysik/quanten-oszillator.html", status: "online", braucht: ["schroedingergleichung"], stichworte: ["harmonischer Oszillator", "Leiteroperatoren", "Hermite-Polynome", "kohärente Zustände", "Nullpunktsenergie", "Molekülschwingung", "Phonon"] }
          ]
        },
        {
          name: "Formalismus",
          art: "theorie",
          themen: [
            { id: "formalismus", titel: "Zustände, Operatoren und Messung", datei: "themen/quantenphysik/formalismus.html", status: "online", braucht: ["schroedingergleichung", "matrizen"], stichworte: ["Hilbertraum", "Dirac-Notation", "Bra-Ket", "Observable", "Operator", "hermitesch", "selbstadjungiert", "Projektor", "Spektralsatz", "Messpostulat", "Kollaps", "Bornsche Regel", "Kommutator", "Unschärferelation", "Heisenberg-Bild", "Schrödinger-Bild", "Ehrenfest"] },
            { id: "drehimpuls-qm", titel: "Drehimpuls und Spin", datei: "themen/quantenphysik/drehimpuls-qm.html", status: "online", braucht: ["formalismus", "drehbewegung"], stichworte: ["Drehimpuls", "Bahndrehimpuls", "Spin", "Drehimpulsalgebra", "Kommutator", "Leiteroperatoren", "Kugelflächenfunktionen", "Legendre-Polynome", "Stern-Gerlach", "Pauli-Matrizen", "Spinor", "Drehimpulskopplung", "Clebsch-Gordan", "Singulett", "Triplett", "Spin-Bahn-Kopplung", "Larmor-Praezession"] },
            { id: "stoerungstheorie", titel: "Störungstheorie", datei: "themen/quantenphysik/stoerungstheorie.html", status: "online", braucht: ["formalismus", "quanten-oszillator"], stichworte: ["Störungsrechnung", "nicht entartet", "entartete Störungstheorie", "Säkulargleichung", "Niveauabstoßung", "vermiedene Kreuzung", "Konvergenzradius", "asymptotische Reihe", "Zeeman-Effekt", "Stark-Effekt", "Polarisierbarkeit", "Bohrsches Magneton", "Variationsverfahren", "Ritz", "Rayleigh-Ritz", "zeitabhängige Störungstheorie", "Wechselwirkungsbild", "Dyson-Reihe", "Übergangswahrscheinlichkeit", "Resonanz", "Fermis Goldene Regel", "Übergangsrate", "Zustandsdichte", "Rabi-Oszillation"] }
          ]
        },
        {
          name: "Höhere Quantenmechanik",
          art: "theorie",
          themen: [
            { id: "streutheorie", titel: "Streutheorie", datei: "themen/quantenphysik/streutheorie.html", status: "online", braucht: ["stoerungstheorie", "drehimpuls-qm", "potentialtopf"], stichworte: ["Streuung", "Wirkungsquerschnitt", "differentieller Wirkungsquerschnitt", "barn", "Streuamplitude", "Kugelwelle", "Lippmann-Schwinger", "Green-Funktion", "T-Matrix", "Born-Näherung", "Born-Reihe", "Impulsübertrag", "Yukawa-Potential", "Rutherford-Streuung", "Formfaktor", "Partialwellen", "Streuphase", "optisches Theorem", "Unitaritätsgrenze", "Streulänge", "effektive Reichweite", "harte Kugel", "Resonanz", "Breit-Wigner", "Feshbach-Resonanz"] },
            { id: "vielteilchen", titel: "Vielteilchensysteme und zweite Quantisierung", datei: "themen/quantenphysik/vielteilchen.html", status: "online", braucht: ["drehimpuls-qm", "quanten-oszillator", "stoerungstheorie"], stichworte: ["identische Teilchen", "Ununterscheidbarkeit", "Austauschsymmetrie", "Boson", "Fermion", "Pauli-Prinzip", "Slater-Determinante", "Spin-Statistik", "Austauschloch", "Fock-Raum", "Fock-Zustand", "Besetzungszahl", "Erzeugungsoperator", "Vernichtungsoperator", "Antikommutator", "zweite Quantisierung", "Feldoperator", "Gross-Pitaevskii", "Bose-Einstein-Kondensat", "Thomas-Fermi", "Born-Oppenheimer", "LCAO", "Molekülorbital", "bindend", "antibindend", "H2+", "Helium", "Parahelium", "Orthohelium", "Hartree", "Hartree-Fock", "Tight-Binding", "Energieband", "effektive Masse", "Hubbard-Modell", "Mott-Isolator"] },
            { id: "dirac", titel: "Relativistische Quantenmechanik: die Dirac-Gleichung", datei: "themen/quantenphysik/dirac.html", status: "online", braucht: ["drehimpuls-qm", "vierervektoren", "relativistische-dynamik"], stichworte: ["Dirac-Gleichung", "Klein-Gordon-Gleichung", "relativistische Quantenmechanik", "Gamma-Matrizen", "Dirac-Matrizen", "Spinor", "Bispinor", "Clifford-Algebra", "negative Energie", "Antiteilchen", "Positron", "Dirac-See", "Löchertheorie", "Paarerzeugung", "Zitterbewegung", "Klein-Paradoxon", "Pauli-Gleichung", "g-Faktor", "anomales magnetisches Moment", "Spin-Bahn-Kopplung", "Feinstruktur", "Lamb-Verschiebung", "Eichinvarianz", "kovariante Ableitung", "Quantenelektrodynamik", "QED", "Vertex", "S-Matrix", "Schwinger-Feld", "PET"] }
          ]
        }
      ]
    },

    {
      id: "atomphysik",
      zweig: "physik",
      name: "Atom- & Molekülphysik",
      beschreibung: "Ein leuchtendes Gas sendet nur bei ganz bestimmten Wellenlängen, den scharfen Spektrallinien. Warum, zeigt das Wasserstoffatom. Danach geht es bis zum Periodensystem und zur Frage, wie Moleküle zusammenhalten.",
      kapitel: [
        {
          name: "Atome und ihre Bausteine",
          themen: [
            { id: "atome", titel: "Wie groß und wie schwer ist ein Atom?", datei: "themen/atomphysik/atome.html", status: "online", braucht: ["ideales-gas", "transportphaenomene"], stichworte: ["Avogadro-Konstante", "Brownsche Bewegung", "Perrin", "Einstein-Relation", "Sedimentation", "Siliziumkugel", "Avogadro-Projekt", "Wirkungsquerschnitt", "Lambert-Beer", "Atomradius", "atomare Masseneinheit"] },
            { id: "massenspektrometer", titel: "Massenspektrometer und Ionenfallen", datei: "themen/atomphysik/massenspektrometer.html", status: "online", braucht: ["magnetfeld", "atome"], stichworte: ["Isotope", "Massendefekt", "Thomson-Parabel", "Sektorfeld", "Mattauch-Herzog", "Flugzeit", "TOF", "Reflektron", "Earnshaw", "Paul-Falle", "Quadrupol", "Mathieu-Gleichung", "Penning-Falle", "Zyklotronfrequenz", "Ionenfalle"] }

          ]
        },
        {
          name: "Das Wasserstoffatom",
          themen: [
            { id: "bohr", titel: "Das Bohrsche Atommodell", datei: "themen/atomphysik/bohr.html", status: "online", braucht: ["coulomb", "photoeffekt", "atome"], stichworte: ["Linienspektrum", "Spektralanalyse", "Fraunhoferlinien", "Balmer-Serie", "Lyman-Serie", "Rydberg-Konstante", "Rydberg-Ritz", "Bohrscher Radius", "Feinstrukturkonstante", "Termschema", "reduzierte Masse", "Isotopieverschiebung", "Deuterium", "Franck-Hertz-Versuch", "Korrespondenzprinzip", "myonischer Wasserstoff", "Rydberg-Atom"] },
            { id: "wasserstoffatom", titel: "Das Wasserstoffatom", datei: "themen/atomphysik/wasserstoffatom.html", status: "online", braucht: ["bohr", "schroedingergleichung", "drehimpuls-qm"], stichworte: ["Coulombpotential", "reduzierte Masse", "Radialgleichung", "effektives Potential", "Zentrifugalbarriere", "Hauptquantenzahl", "Bahndrehimpulsquantenzahl", "magnetische Quantenzahl", "Entartung", "Radialfunktion", "Laguerre-Polynom", "Kugelflächenfunktion", "Orbital", "s-Orbital", "p-Orbital", "Knotenfläche", "Parität", "Runge-Lenz-Vektor", "Virialsatz"] },
            { id: "feinstruktur", titel: "Feinstruktur und Hyperfeinstruktur", datei: "themen/atomphysik/feinstruktur.html", status: "online", braucht: ["wasserstoffatom", "drehimpuls-qm", "stoerungstheorie"], stichworte: ["Spin-Bahn-Kopplung", "Thomas-Präzession", "Darwin-Term", "relativistische Korrektur", "Gesamtdrehimpuls", "Dirac-Formel", "Natrium-D-Linien", "Lamb-Verschiebung", "Lamb-Retherford-Experiment", "Quantenelektrodynamik", "Hyperfeinstruktur", "Kernspin", "Kernmagneton", "Intervallregel", "21-cm-Linie", "Wasserstoff-Maser", "Rabi-Methode", "Myonium"] },
            { id: "zeeman", titel: "Atome im Magnetfeld: Stern-Gerlach und Zeeman-Effekt", datei: "themen/atomphysik/zeeman.html", status: "online", braucht: ["feinstruktur", "magnetfeld"], stichworte: ["magnetisches Moment", "Bohrsches Magneton", "g-Faktor", "gyromagnetisches Verhältnis", "Larmor-Präzession", "Stern-Gerlach-Versuch", "Elektronenspin", "Einstein-de-Haas-Effekt", "normaler Zeeman-Effekt", "anomaler Zeeman-Effekt", "Landé-Faktor", "Polarisation", "Paschen-Back-Effekt", "Breit-Rabi-Formel", "Sonnenflecken", "Magnetfalle"] }
          ]
        },
        {
          name: "Atome mit vielen Elektronen",
          themen: [
            { id: "auswahlregeln", titel: "Übergänge und Auswahlregeln", datei: "themen/atomphysik/auswahlregeln.html", status: "online", braucht: ["wasserstoffatom", "feinstruktur", "stoerungstheorie"], stichworte: ["Dipolübergang", "Übergangsdipolmoment", "Dipolmatrixelement", "Parität", "Lorentzprofil", "spontane Emission", "Lebensdauer", "Polarisation", "Photonenspin", "Beth-Versuch", "Wigner-Eckart-Theorem", "Interkombinationslinie", "verbotener Übergang", "Polarlicht", "Nebulium", "natürliche Linienbreite", "Dopplerverbreiterung", "Druckverbreiterung", "Voigt-Profil", "Atomstrahl", "kollineare Laserspektroskopie"] },
            { id: "alkaliatome", titel: "Alkaliatome", datei: "themen/atomphysik/alkaliatome.html", status: "online", braucht: ["wasserstoffatom", "auswahlregeln"], stichworte: ["Alkalimetall", "Leuchtelektron", "Valenzelektron", "Atomrumpf", "Abschirmung", "effektive Kernladung", "Zentralfeldnäherung", "Modell unabhängiger Teilchen", "Quantendefekt", "effektive Hauptquantenzahl", "Natrium-D-Linie", "Hauptserie", "Nebenserie", "Bergmann-Serie", "Ionisierungsenergie", "Madelung-Regel", "Rydberg-Atom", "Natrium", "Kalium", "Lithium", "Cäsium"] },
            { id: "mehrelektronen", titel: "Helium, Pauli-Prinzip und Periodensystem", datei: "themen/atomphysik/mehrelektronen.html", status: "online", braucht: ["alkaliatome", "vielteilchen", "feinstruktur"], stichworte: ["Helium", "Pauli-Prinzip", "Austauschoperator", "Slater-Determinante", "Singulett", "Triplett", "Parahelium", "Orthohelium", "Austauschintegral", "Coulomb-Integral", "Austauschwechselwirkung", "metastabil", "heliumartige Ionen", "LS-Kopplung", "Russell-Saunders-Kopplung", "jj-Kopplung", "Termsymbol", "äquivalente Elektronen", "Landésche Intervallregel", "Hundsche Regeln", "Elektronenkonfiguration", "Periodensystem", "Edelgas", "Übergangsmetall", "Lanthanoide", "Helium-Neon-Laser"] },
            { id: "roentgen", titel: "Röntgenstrahlung", datei: "themen/atomphysik/roentgen.html", status: "online", braucht: ["photoeffekt", "bohr", "mehrelektronen"], stichworte: ["Röntgenröhre", "Bremsstrahlung", "Duane-Hunt-Gesetz", "Kramers-Gesetz", "charakteristische Strahlung", "K-Serie", "L-Serie", "Kα-Linie", "Siegbahn-Notation", "Röntgenniveaus", "Moseley-Gesetz", "Abschirmkonstante", "Ordnungszahl", "Bragg-Bedingung", "Kristallspektrometer", "Goniometer", "Absorptionskante", "Massenschwächungskoeffizient", "Halbwertsdicke", "K-Kante", "Kβ-Filter", "Auger-Effekt", "Fluoreszenzausbeute", "Röntgenfluoreszenzanalyse", "Kontrastmittel", "EXAFS"] }
          ]
        },
        {
          name: "Moleküle",
          themen: [
            { id: "molekuelbindung", titel: "Die chemische Bindung", datei: "themen/atomphysik/molekuelbindung.html", status: "online", braucht: ["mehrelektronen", "vielteilchen"], stichworte: ["Molekül", "Ionenbindung", "Elektronenaffinität", "Born-Mayer-Potential", "Harpunen-Mechanismus", "kovalente Bindung", "Doppelmulde", "Wasserstoff-Molekülion", "Born-Oppenheimer-Näherung", "LCAO", "Molekülorbital", "Überlappungsintegral", "bindendes Orbital", "antibindendes Orbital", "Hellmann-Feynman-Theorem", "Heitler-London", "Elektronenpaarbindung", "Termsymbol", "sigma-Orbital", "pi-Orbital", "Bindungsordnung", "Paramagnetismus von Sauerstoff", "polare Bindung", "Dipolmoment", "Hybridisierung", "sp3-Hybrid", "Methan", "Ethen", "Ethin", "Van-der-Waals-Kraft", "Lennard-Jones-Potential", "Wasserstoffbrücke"] },
            { id: "molekuelspektren", titel: "Rotation und Schwingung von Molekülen", datei: "themen/atomphysik/molekuelspektren.html", status: "online", braucht: ["molekuelbindung", "quanten-oszillator", "auswahlregeln"], stichworte: ["Molekülspektrum", "Bandenspektrum", "starrer Rotator", "Rotationskonstante", "Trägheitsmoment", "Mikrowellenspektroskopie", "Lock-in-Verstärker", "Stark-Modulation", "Besetzung der Rotationsniveaus", "Zentrifugaldehnung", "Molekülschwingung", "Kraftkonstante", "Nullpunktsenergie", "infrarotaktiv", "Morse-Potential", "Anharmonizität", "Oberton", "Birge-Sponer", "Dissoziationsenergie", "Isotopieeffekt", "Rotations-Schwingungs-Spektrum", "P-Zweig", "R-Zweig", "Q-Zweig", "Kombinationsdifferenz", "Normalschwingung", "Kohlendioxid", "Raman-Effekt", "Franck-Condon-Prinzip", "FTIR", "optoakustische Spektroskopie", "Kohlenmonoxid", "Radioastronomie"] }
          ]
        }
      ]
    },

    {
      id: "festkoerper",
      zweig: "physik",
      name: "Festkörperphysik",
      beschreibung: "Kristalle, Gitterschwingungen und Elektronen in Metallen: die Physik hinter jedem Computerchip.",
      kapitel: [
        {
          name: "Struktur",
          themen: [
            { id: "bindungstypen", titel: "Bindungstypen im Festkörper", datei: "themen/festkoerper/bindungstypen.html", status: "online", braucht: ["molekuelbindung", "coulomb"], stichworte: ["Kohäsionsenergie", "Gitterenergie", "Pauli-Abstoßung", "Born-Mayer-Potential", "Ionenkristall", "Madelung-Konstante", "Koordinationszahl", "kovalenter Kristall", "sp3-Hybridisierung", "Diamant", "Graphit", "metallische Bindung", "Elektronengas", "Wasserstoffbrücke", "Eis", "Van-der-Waals-Kraft", "Lennard-Jones-Potential", "Gittersumme", "Edelgaskristall", "Kompressionsmodul"] },
            { id: "kristallgitter", titel: "Kristallgitter und reziprokes Gitter", datei: "themen/festkoerper/kristallgitter.html", status: "online", braucht: ["vektoren", "bindungstypen"], stichworte: ["Kristall", "Bravais-Gitter", "Basis", "Gittervektor", "Elementarzelle", "primitive Zelle", "Wigner-Seitz-Zelle", "Symmetrieoperation", "Drehachse", "Kristallsystem", "kubisch primitiv", "kubisch raumzentriert", "kubisch flächenzentriert", "hexagonal dichteste Packung", "Diamantstruktur", "Kochsalzstruktur", "Packungsdichte", "Quasikristall", "reziprokes Gitter", "Millersche Indizes", "Netzebenenabstand", "Brillouin-Zone"] },
            { id: "strukturbestimmung", titel: "Strukturbestimmung mit Röntgenbeugung", datei: "themen/festkoerper/strukturbestimmung.html", status: "online", braucht: ["kristallgitter", "beugung"], stichworte: ["Röntgenbeugung", "Neutronenstreuung", "Elektronenbeugung", "elastische Streuung", "Bornsche Näherung", "Streuvektor", "Streuamplitude", "Fourier-Transformation", "Phasenproblem", "Laue-Bedingung", "Bragg-Bedingung", "Glanzwinkel", "Ewald-Kugel", "Strukturfaktor", "Auslöschungsregel", "Atomformfaktor", "Streulänge", "Debye-Waller-Faktor", "Laue-Verfahren", "Drehkristallverfahren", "Debye-Scherrer-Verfahren", "Pulverdiagramm"] }
          ]
        },
        {
          name: "Gitterdynamik",
          themen: [
            { id: "phononen", titel: "Gitterschwingungen und Phononen", datei: "themen/festkoerper/phononen.html", status: "online", braucht: ["kristallgitter", "gekoppelte-schwingungen", "quanten-oszillator"], stichworte: ["Gitterschwingung", "Phonon", "Born-Oppenheimer-Näherung", "harmonische Näherung", "lineare Kette", "Dispersionsrelation", "Brillouin-Zone", "Gruppengeschwindigkeit", "Schallgeschwindigkeit", "Zonenrand", "akustischer Zweig", "optischer Zweig", "Frequenzlücke", "longitudinal", "transversal", "Born-von-Kármán-Randbedingung", "Quasiimpuls", "Bose-Einstein-Verteilung", "inelastische Neutronenstreuung", "Raman-Streuung", "Stokes-Linie", "Brillouin-Streuung"] },
            { id: "waermekapazitaet-gitter", titel: "Wärmekapazität des Kristallgitters", datei: "themen/festkoerper/waermekapazitaet-gitter.html", status: "online", braucht: ["phononen", "ensembles"], stichworte: ["Wärmekapazität", "Dulong-Petit", "Gleichverteilungssatz", "Einstein-Modell", "Einstein-Temperatur", "Zustandssumme", "Nullpunktsenergie", "Zustandsdichte", "Van-Hove-Singularität", "Debye-Modell", "Debye-Frequenz", "Debye-Temperatur", "Debye-Kugel", "Debye-Geschwindigkeit", "T3-Gesetz", "Bose-Einstein-Verteilung", "Sommerfeld-Koeffizient", "Elektronen-Wärmekapazität", "Tieftemperaturphysik"] },
            { id: "anharmonisch", titel: "Wärmeausdehnung und Wärmeleitung", datei: "themen/festkoerper/anharmonisch.html", status: "online", braucht: ["waermekapazitaet-gitter", "phononen", "transportphaenomene"], stichworte: ["Anharmonizität", "Wärmeausdehnung", "Ausdehnungskoeffizient", "Morse-Potential", "Grüneisen-Parameter", "Grüneisen-Beziehung", "Mie-Grüneisen-Zustandsgleichung", "Kompressionsmodul", "Cp minus Cv", "Phonon-Phonon-Streuung", "Drei-Phononen-Prozess", "Normal-Prozess", "Umklapp-Prozess", "Wärmeleitfähigkeit", "freie Weglänge", "Casimir-Bereich", "Isotopeneffekt", "Wärmespreizer", "Wiedemann-Franz"] }
          ]
        },
        {
          name: "Elektronen im Festkörper",
          themen: [
            { id: "elektronengas", titel: "Das freie Elektronengas", datei: "themen/festkoerper/elektronengas.html", status: "online", braucht: ["quantenstatistik", "strom-widerstand", "waermekapazitaet-gitter"], stichworte: ["Leitungselektron", "Drude-Modell", "Sommerfeld-Modell", "periodische Randbedingungen", "k-Raum", "Fermi-Kugel", "Fermi-Fläche", "Fermi-Energie", "Fermi-Wellenzahl", "Fermi-Geschwindigkeit", "Fermi-Temperatur", "Entartung", "Austrittsarbeit", "Zustandsdichte", "Entartungsdruck", "Fermi-Dirac-Verteilung", "chemisches Potential", "Sommerfeld-Entwicklung", "Elektronen-Wärmekapazität", "Sommerfeld-Koeffizient", "effektive Masse", "Stoßzeit", "freie Weglänge", "Matthiessen-Regel", "Restwiderstand", "Wiedemann-Franz-Gesetz", "Lorenz-Zahl", "zweidimensionales Elektronengas"] },
            { id: "baender", titel: "Energiebänder: Metall, Halbleiter, Isolator", datei: "themen/festkoerper/baender.html", status: "online", braucht: ["elektronengas", "kristallgitter", "molekuelbindung"], stichworte: ["Energieband", "Bandlücke", "periodisches Potential", "Zentralgleichung", "Bloch-Theorem", "Bloch-Funktion", "Kristallimpuls", "Bandindex", "leeres Gitter", "Zonenschema", "reduziertes Zonenschema", "quasifreie Elektronen", "Bragg-Reflexion", "stehende Welle", "Zwei-Komponenten-Näherung", "Tight-Binding", "LCAO", "Hüpfintegral", "Gruppengeschwindigkeit", "effektive Masse", "Loch", "Valenzband", "Leitungsband", "Metall", "Halbleiter", "Isolator", "Halbmetall", "Absorptionskante", "Photoemission", "Bloch-Oszillation"] },
            { id: "magnetismus-festkoerper", titel: "Magnetismus im Festkörper", datei: "themen/festkoerper/magnetismus-festkoerper.html", status: "online", braucht: ["magnetismus-materie", "zeeman", "baender"], stichworte: ["Ferromagnetismus", "Antiferromagnetismus", "Ferrimagnetismus", "Diamagnetismus", "Paramagnetismus", "Suszeptibilität", "Landé-Faktor", "Hundsche Regeln", "Brillouin-Funktion", "Curie-Gesetz", "effektive Magnetonenzahl", "Quenching", "Pauli-Paramagnetismus", "Molekularfeld", "Weiss", "Curie-Temperatur", "Curie-Weiss-Gesetz", "Austauschwechselwirkung", "Heisenberg-Modell", "Néel-Temperatur", "Superaustausch", "RKKY", "Stoner-Modell", "Stoner-Kriterium", "Austauschaufspaltung", "Spinwelle", "Magnon", "Blochsches T^3/2-Gesetz", "Formanisotropie", "Entmagnetisierungsfaktor", "Kristallanisotropie", "Domäne", "Domänenwand", "Stoner-Wohlfarth", "Anisotropiefeld", "Brownsches Paradoxon", "Superparamagnetismus", "Néel-Arrhenius", "Blocking-Temperatur", "Magnetit"] },
            { id: "spintronik", titel: "Spintronik: Elektronik mit dem Spin", datei: "themen/festkoerper/spintronik.html", status: "online", braucht: ["magnetismus-festkoerper", "potentialtopf", "strom-widerstand"], stichworte: ["Spintronik", "Spinpolarisation", "Zwei-Strom-Modell", "Mott", "Magnetowiderstand", "AMR", "anisotroper Magnetowiderstand", "planarer Hall-Effekt", "GMR", "Riesenmagnetowiderstand", "Spinventil", "Zwischenschichtkopplung", "Exchange Bias", "CIP", "CPP", "TMR", "Tunnelmagnetowiderstand", "magnetischer Tunnelkontakt", "Jullière-Modell", "MgO-Barriere", "Symmetriefilter", "Halbmetall", "Heusler", "Landau-Lifshitz-Gilbert", "Präzession", "Gilbert-Dämpfung", "Spinstrom", "Spin-Transfer-Torque", "Spin-Hall-Effekt", "Spin-Hall-Winkel", "Spin-Bahn-Moment", "MRAM", "Lesekopf", "Festplatte", "Fert", "Grünberg"] }
          ]
        }
      ]
    },

    {
      id: "kernphysik",
      zweig: "physik",
      name: "Kern- & Teilchenphysik",
      beschreibung: "Was Atomkerne zusammenhält, warum manche zerfallen und woraus alles besteht.",
      kapitel: [
        {
          name: "Atomkerne",
          themen: [
            { id: "kernaufbau", titel: "Aufbau und Größe der Atomkerne", datei: "themen/kernphysik/kernaufbau.html", status: "online", braucht: ["bohr", "streutheorie", "relativistische-dynamik"], stichworte: ["Atomkern", "Nukleon", "Nuklid", "Isotop", "Isobar", "Isoton", "Spiegelkern", "Isospin", "Nuklidkarte", "Rutherford-Streuung", "Geiger-Marsden-Versuch", "Wirkungsquerschnitt", "barn", "Streifwinkel", "Elektronenstreuung", "Mott-Streuung", "Formfaktor", "Kernradius", "Fermi-Verteilung", "Kerndichte", "Halokern", "Neutronenhaut", "PREX", "Kernkraft", "Deuteron", "Tensorkraft", "Yukawa-Potential", "Pion"] },
            { id: "bindungsenergie", titel: "Bindungsenergie und Kernmodelle", datei: "themen/kernphysik/bindungsenergie.html", status: "online", braucht: ["kernaufbau", "relativistische-dynamik", "elektronengas"], stichworte: ["Massendefekt", "Bindungsenergie pro Nukleon", "Massenexzess", "atomare Masseneinheit", "Separationsenergie", "Drip-Line", "Tröpfchenmodell", "Bethe-Weizsäcker-Formel", "Weizsäcker-Formel", "Massenformel", "Paarungsenergie", "Asymmetrieenergie", "Massenparabel", "Tal der Stabilität", "Spaltbarkeitsparameter", "Fermigas-Modell", "magische Zahlen", "Schalenmodell", "Spin-Bahn-Kopplung im Kern", "doppelt magisch", "Woods-Saxon-Potential"] }
          ]
        },
        {
          name: "Radioaktivität",
          themen: [
            { id: "radioaktiver-zerfall", titel: "Radioaktiver Zerfall", datei: "themen/kernphysik/radioaktiver-zerfall.html", status: "online", braucht: ["bindungsenergie", "potentialtopf", "stoerungstheorie"], stichworte: ["Radioaktivität", "Zerfallsgesetz", "Zerfallskonstante", "Halbwertszeit", "mittlere Lebensdauer", "Aktivität", "Becquerel", "Curie", "Poisson-Verteilung", "Zerfallsbreite", "Breit-Wigner", "Q-Wert", "Zerfallsschema", "Verzweigungsverhältnis", "Kalium-40", "Zerfallskette", "Bateman", "säkulares Gleichgewicht", "laufendes Gleichgewicht", "Zerfallsreihe", "Uran-Radium-Reihe", "Radon", "Radiokarbonmethode", "C-14", "Datierung", "Alphazerfall", "Gamow-Faktor", "Tunneleffekt", "Geiger-Nuttall-Regel", "Betazerfall", "Elektroneneinfang", "Positron", "Neutrino", "Fermi-Funktion", "Kurie-Plot", "ft-Wert", "Fermi-Übergang", "Gamow-Teller-Übergang", "verbotener Übergang", "Paritätsverletzung", "KATRIN", "Neutrinomasse", "Gammazerfall", "Multipolstrahlung", "Weisskopf-Abschätzung", "Isomer", "Technetium-99m", "innere Konversion", "Mößbauer-Effekt", "Clusterzerfall", "Zwei-Protonen-Zerfall"] },
            { id: "strahlung-materie", titel: "Strahlung in Materie und Detektoren", datei: "themen/kernphysik/strahlung-materie.html", status: "online", braucht: ["radioaktiver-zerfall", "kernaufbau", "photoeffekt"], stichworte: ["Ionisation", "Bethe-Bloch-Formel", "Energieverlust", "Bremsvermögen", "minimal ionisierend", "Reichweite", "Bragg-Peak", "Bragg-Kleeman-Regel", "Reichweitenstreuung", "Landau-Verteilung", "Protonentherapie", "Schwerionentherapie", "Bremsstrahlung", "kritische Energie", "Strahlungslänge", "Schauer", "Kalorimeter", "Tscherenkow-Strahlung", "Cherenkov", "Photoeffekt", "Compton-Effekt", "Paarbildung", "Schwächungskoeffizient", "Halbwertsdicke", "Aufbaufaktor", "Abschirmung", "Neutronenmoderation", "Moderator", "Geiger-Müller-Zählrohr", "Ionisationskammer", "Proportionalzählrohr", "Szintillator", "Natriumiodid", "Germaniumdetektor", "Halbleiterdetektor", "Fano-Faktor", "Gammaspektrum", "Compton-Kante", "Rückstreupeak", "Zählstatistik", "Untergrund", "Totzeit", "Energiedosis", "Gray", "Äquivalentdosis", "Sievert", "effektive Dosis", "Strahlenschutz", "Dosisleistung"] }
          ]
        },
        {
          name: "Kernreaktionen & Teilchen",
          themen: [
            { id: "spaltung-fusion", titel: "Kernspaltung und Kernfusion", datei: "themen/kernphysik/spaltung-fusion.html", status: "online", braucht: ["bindungsenergie", "radioaktiver-zerfall", "potentialtopf"], stichworte: ["Kernspaltung", "Kernfusion", "Kernreaktion", "Q-Wert", "Schwellenenergie", "Compound-Kern", "Zwischenkern", "Spaltbarriere", "Spaltbarkeitsparameter", "Bohr-Wheeler", "spontane Spaltung", "Spaltisomer", "thermische Neutronen", "Uran-235", "Plutonium", "Spaltprodukte", "Kettenreaktion", "Multiplikationsfaktor", "Vierfaktorformel", "kritische Masse", "Moderator", "Steuerstab", "verzögerte Neutronen", "prompt kritisch", "Nachzerfallswärme", "Kernreaktor", "Oklo", "Coulomb-Wall", "Gamow-Fenster", "Gamow-Energie", "pp-Kette", "CNO-Zyklus", "Sonnenneutrinos", "Deuterium-Tritium", "Lawson-Kriterium", "Tripelprodukt", "Tokamak", "ITER", "Stellarator", "Trägheitsfusion", "NIF"] },
            { id: "standardmodell", titel: "Elementarteilchen und Standardmodell", datei: "themen/kernphysik/standardmodell.html", status: "online", braucht: ["kernaufbau", "radioaktiver-zerfall", "dirac", "relativistische-dynamik"], stichworte: ["Standardmodell", "Elementarteilchen", "Quark", "Lepton", "Neutrino", "Familie", "Generation", "Eichboson", "Photon", "Gluon", "W-Boson", "Z-Boson", "Higgs-Boson", "Higgs-Mechanismus", "Feynman-Diagramm", "virtuelles Teilchen", "Propagator", "Yukawa-Potential", "Pion", "Reichweite", "Hadron", "Baryon", "Meson", "Farbladung", "Confinement", "asymptotische Freiheit", "Quantenchromodynamik", "Cornell-Potential", "Jet", "R-Verhältnis", "Strangeness", "Gell-Mann-Nishijima", "Fermi-Konstante", "Myonzerfall", "Paritätsverletzung", "Wu-Experiment", "PREX", "CKM-Matrix", "Weinberg-Winkel", "elektroschwache Vereinigung", "Neutrino-Oszillation", "KATRIN", "Baryonenzahl", "Leptonenzahl", "Antiteilchen", "Teilchenbeschleuniger", "Zyklotron", "Synchrotron", "LHC", "magnetische Steifigkeit", "natürliche Einheiten", "Dunkle Materie"] }
          ]
        }
      ]
    },

    /* =====================================================================
       ZWEIG 3: MATHEMATIK
       ===================================================================== */
    {
      id: "analysis",
      zweig: "mathematik",
      name: "Analysis",
      beschreibung: "Analysis 1 und 2. Es beginnt harmlos mit Zahlen und Grenzwerten und endet bei Integralen in mehreren Dimensionen.",
      kapitel: [
        {
          name: "Analysis 1: Zahlen, Folgen, Reihen",
          themen: [
            { id: "zahlen", titel: "Reelle und komplexe Zahlen", datei: "themen/analysis/zahlen.html", status: "online", braucht: [], stichworte: ["natürliche Zahlen", "rationale Zahlen", "reelle Zahlen", "Körperaxiome", "Körper", "Anordnung", "Betrag", "Dreiecksungleichung", "Supremum", "Infimum", "Vollständigkeit", "Vollständigkeitsaxiom", "Archimedes", "vollständige Induktion", "Wohlordnung", "Bernoulli-Ungleichung", "Binomialformel", "Binomialkoeffizient", "geometrische Summe", "Wurzel 2 irrational", "Dichtheit", "komplexe Zahlen", "imaginäre Einheit", "Gaußsche Zahlenebene", "Realteil", "Imaginärteil", "konjugiert komplex", "Eulersche Formel", "Polarform", "de Moivre", "Einheitswurzeln", "Fundamentalsatz der Algebra", "Zeiger", "Impedanz"] },
            { id: "folgen-reihen", titel: "Folgen und Reihen", datei: "themen/analysis/folgen-reihen.html", status: "online", braucht: ["zahlen"], stichworte: ["Folge", "Grenzwert", "Limes", "Konvergenz", "Divergenz", "bestimmte Divergenz", "Nullfolge", "Grenzwertsätze", "Sandwich", "Monotoniekriterium", "rekursive Folge", "Heron-Verfahren", "Eulersche Zahl", "Teilfolge", "Häufungswert", "Bolzano-Weierstraß", "Limes superior", "Limes inferior", "Cauchy-Folge", "Cauchy-Kriterium", "Reihe", "Partialsumme", "geometrische Reihe", "Teleskopreihe", "harmonische Reihe", "Majorantenkriterium", "Minorantenkriterium", "Wurzelkriterium", "Quotientenkriterium", "Leibniz-Kriterium", "absolute Konvergenz", "bedingte Konvergenz", "Riemannscher Umordnungssatz", "Cauchy-Produkt", "Exponentialreihe", "abzählbar", "überabzählbar", "Diagonalverfahren", "Madelung-Konstante", "Bücherstapel"] }
          ]
        },
        {
          name: "Analysis 1: Funktionen einer Variablen",
          themen: [
            { id: "stetigkeit", titel: "Funktionen und Stetigkeit", datei: "themen/analysis/stetigkeit.html", status: "online", braucht: ["folgen-reihen"], stichworte: ["Funktion", "Monotonie", "Häufungspunkt", "Grenzwert einer Funktion", "einseitiger Grenzwert", "uneigentlicher Grenzwert", "Stetigkeit", "ε-δ-Kriterium", "Folgenkriterium", "Sprungstelle", "Polstelle", "stetige Fortsetzung", "Dirichlet-Funktion", "sin x / x", "Zwischenwertsatz", "Nullstellensatz", "Bolzano", "Bisektion", "Intervallhalbierung", "Extremwertsatz", "kompakt", "abgeschlossen", "Umkehrfunktion", "Logarithmus", "allgemeine Potenz", "gleichmäßige Stetigkeit", "Lipschitz-Stetigkeit", "Satz von Heine", "Fixpunkt", "Wiensches Verschiebungsgesetz"] },
            { id: "ableitung", titel: "Die Ableitung: Begriff und Techniken", datei: "themen/analysis/ableitung.html", status: "online", braucht: ["stetigkeit"], stichworte: ["Ableitung", "Differenzierbarkeit", "Differenzenquotient", "Sekante", "Tangente", "Momentangeschwindigkeit", "Änderungsrate", "Linearisierung", "lineare Näherung", "Produktregel", "Quotientenregel", "Kettenregel", "Umkehrregel", "Ableitung der Umkehrfunktion", "logarithmische Ableitung", "Potenzregel", "Exponentialfunktion", "Logarithmus", "Sinus", "Kosinus", "Tangens", "Arkustangens", "Arkussinus", "Sinus hyperbolicus", "Kosinus hyperbolicus", "Extremum", "lokales Maximum", "Satz von Rolle", "Mittelwertsatz", "Monotonie", "verallgemeinerter Mittelwertsatz", "Regel von de l'Hospital", "höhere Ableitung", "zweite Ableitung", "stetig differenzierbar", "Ruck", "Leistungsanpassung", "Lennard-Jones-Potential", "Abschnittskontrolle"] },
            { id: "integration", titel: "Integration", datei: "themen/analysis/integration.html", status: "online", braucht: ["ableitung"] },
            { id: "funktionenfolgen", titel: "Funktionenfolgen und Potenzreihen", datei: "themen/analysis/funktionenfolgen.html", status: "online", braucht: ["stetigkeit", "ableitung"] },
            { id: "taylor", titel: "Taylorentwicklung", datei: "themen/analysis/taylor.html", status: "online", braucht: ["ableitung", "funktionenfolgen"], stichworte: ["Taylorpolynom", "Taylorreihe", "Satz von Taylor", "Restglied", "Lagrange-Restglied", "Integralrestglied", "Peano-Restglied", "Landau-Symbole", "O-Notation", "Entwicklungsstelle", "Konvergenzradius", "analytisch", "glatt", "e hoch minus 1 durch x Quadrat", "Kleinwinkelnäherung", "binomische Näherung", "Binomialreihe", "Sinusreihe", "Exponentialreihe", "Logarithmusreihe", "ln 2", "e irrational", "Extremwertkriterium", "höhere Ableitungen", "Sattelpunkt", "harmonische Näherung", "Morse-Potential", "relativistische Energie", "Dipolnäherung", "Landau-Theorie"] }
          ]
        },
        {
          name: "Analysis 2: Mehrere Variablen",
          themen: [
            { id: "metrische-raeume", titel: "Metrische und normierte Räume", datei: "themen/analysis/metrische-raeume.html", status: "online", braucht: ["folgen-reihen", "stetigkeit", "funktionenfolgen"], stichworte: ["Metrik", "metrischer Raum", "Abstand", "Dreiecksungleichung", "Norm", "normierter Raum", "p-Norm", "Summennorm", "euklidische Norm", "Maximumsnorm", "Supremumsnorm", "Einheitskugel", "Normäquivalenz", "Skalarprodukt", "Cauchy-Schwarz", "Parallelogrammgleichung", "offene Menge", "abgeschlossene Menge", "Rand", "Abschluss", "dicht", "Cauchy-Folge", "vollständig", "Banachraum", "Hilbertraum", "l2", "Banachscher Fixpunktsatz", "Kontraktion", "Fixpunktiteration", "Kepler-Gleichung", "Selbstkonsistenz", "kompakt", "folgenkompakt", "Heine-Borel", "Operatornorm", "beschränkter Operator", "zusammenhängend", "Zwischenwertsatz", "Gibbs-Phänomen", "mittlere quadratische Abweichung"] },
            { id: "mehrdim-ableitung", titel: "Differentialrechnung im Rⁿ", datei: "themen/analysis/mehrdim-ableitung.html", status: "online", braucht: ["ableitung", "metrische-raeume", "taylor"], stichworte: ["Kurve", "Spur", "Tangentialvektor", "Bogenlänge", "Kurvenlänge", "Umparametrisierung", "Zykloide", "partielle Ableitung", "Richtungsableitung", "Gradient", "Nabla", "Jacobi-Matrix", "Funktionalmatrix", "totale Ableitung", "totale Differenzierbarkeit", "Tangentialebene", "lineare Näherung", "Linearisierung", "steilster Anstieg", "Höhenlinie", "Niveaumenge", "stetig partiell differenzierbar", "Kettenregel", "Polarkoordinaten", "Mittelwertsatz", "Schrankensatz", "Satz von Schwarz", "Hesse-Matrix", "Laplace-Operator", "Multiindex", "Taylorformel im Rn", "Fehlerfortpflanzung", "Messunsicherheit", "Größtfehler", "Maxwell-Relationen", "Hangabtriebskraft", "Leistung"] },
            { id: "extrema", titel: "Extremwerte mit und ohne Nebenbedingungen", datei: "themen/analysis/extrema.html", status: "online", braucht: ["mehrdim-ableitung"], stichworte: ["kritischer Punkt", "Sattelpunkt", "Hesse-Matrix", "Definitheit", "Sylvester-Kriterium", "Lagrange-Multiplikator", "Nebenbedingung", "Rayleigh-Quotient", "kleinste Quadrate", "Stabilität"] },
            { id: "implizite-funktionen", titel: "Umkehrsatz und implizite Funktionen", datei: "themen/analysis/implizite-funktionen.html", status: "online", braucht: ["mehrdim-ableitung", "metrische-raeume"], stichworte: ["implizite Funktion", "Satz über implizite Funktionen", "implizites Ableiten", "Auflösen", "Umkehrsatz", "Umkehrabbildung", "lokale Umkehrbarkeit", "Diffeomorphismus", "Jacobi-Determinante", "Polarkoordinaten", "Kugelkoordinaten", "Neumann-Reihe", "Niveaumenge", "Höhenlinie", "Separatrix", "Phasenraum", "Untermannigfaltigkeit", "regulärer Wert", "regulärer Punkt", "Tangentialraum", "Normalenraum", "Zwangsbedingung", "Van-der-Waals-Gas", "Ausdehnungskoeffizient", "Kepler-Gleichung", "Legendre-Transformation"] },
            { id: "mehrfachintegrale", titel: "Mehrfachintegrale und Transformationsformel", datei: "themen/analysis/mehrfachintegrale.html", status: "online", braucht: ["integration", "mehrdim-ableitung", "implizite-funktionen"], stichworte: ["Doppelintegral", "Dreifachintegral", "Mehrfachintegral", "Volumenintegral", "Gebietsintegral", "Parameterintegral", "Differentiation unter dem Integral", "Leibniz-Regel", "Feynman-Trick", "Satz von Fubini", "Fubini-Tonelli", "Cavalieri", "iteriertes Integral", "Integrationsreihenfolge", "Normalbereich", "Jordan-Inhalt", "Nullmenge", "Transformationsformel", "Substitutionsregel", "Jacobi-Determinante", "Volumenelement", "Flächenelement", "Polarkoordinaten", "Zylinderkoordinaten", "Kugelkoordinaten", "Gauß-Integral", "Glockenkurve", "Momente", "Maxwell-Boltzmann-Verteilung", "Trägheitsmoment", "Schwerpunkt", "n-dimensionale Kugel", "Kugelvolumen", "Phasenraumvolumen", "Kurvenintegral", "Potential", "Poincaré-Lemma", "sternförmig"] }
          ]
        }
      ]
    },

    {
      id: "lineare-algebra",
      zweig: "mathematik",
      name: "Lineare Algebra",
      beschreibung: "Lineare Algebra 1 und 2: Vektorräume, Matrizen, Eigenwerte als Grundlage für Quantenmechanik und Numerik.",
      kapitel: [
        {
          name: "Lineare Algebra 1",
          themen: [
            { id: "algebraische-strukturen", titel: "Gruppen, Ringe und Körper", datei: "themen/lineare-algebra/algebraische-strukturen.html", status: "online", braucht: ["zahlen"], stichworte: ["Gruppe", "abelsche Gruppe", "Untergruppe", "Satz von Lagrange", "Homomorphismus", "Isomorphismus", "Äquivalenzrelation", "Restklasse", "Ring", "Nullteiler", "Körper", "endlicher Körper", "Polynomring", "Polynomdivision", "Fundamentalsatz der Algebra", "Symmetriegruppe"] },
            { id: "vektorraeume", titel: "Vektorräume, Basis und Dimension", datei: "themen/lineare-algebra/vektorraeume.html", status: "online", braucht: ["algebraische-strukturen", "vektoren"], stichworte: ["Vektorraum", "Untervektorraum", "Unterraum", "Linearkombination", "Aufspann", "Span", "lineare Unabhängigkeit", "linear abhängig", "Basis", "Koordinaten", "Erzeugendensystem", "Austauschsatz", "Dimension", "Dimensionsformel", "direkte Summe", "Komplement", "Superposition"] },
            { id: "lineare-abbildungen", titel: "Lineare Abbildungen und Matrizen", datei: "themen/lineare-algebra/lineare-abbildungen.html", status: "online", braucht: ["vektorraeume", "matrizen"], stichworte: ["lineare Abbildung", "Homomorphismus", "Isomorphismus", "Endomorphismus", "Kern", "Bild", "Faser", "Rang", "Rangsatz", "Dimensionsformel", "darstellende Matrix", "Matrixprodukt", "Komposition", "Transponierte", "invertierbare Matrix", "GL(n)", "Basiswechsel", "Basiswechselmatrix", "ähnliche Matrizen", "Dualraum", "duale Basis", "Linearform", "Projektion"] },
            { id: "gleichungssysteme", titel: "Lineare Gleichungssysteme", datei: "themen/lineare-algebra/gleichungssysteme.html", status: "online", braucht: ["lineare-abbildungen"], stichworte: ["lineares Gleichungssystem", "LGS", "homogen", "inhomogen", "Gauß-Verfahren", "Gaußsches Eliminationsverfahren", "Zeilenumformung", "Elementarmatrix", "Zeilenstufenform", "reduzierte Zeilenstufenform", "Pivot", "Pivotsuche", "Rang", "erweiterte Koeffizientenmatrix", "Lösbarkeit", "partikuläre Lösung", "Lösungsmenge", "freie Variable", "Inverse", "LR-Zerlegung", "Ausgleichsrechnung", "Normalgleichungen", "kleinste Quadrate", "Kirchhoff", "statisch unbestimmt"] },
            { id: "determinanten", titel: "Determinanten", datei: "themen/lineare-algebra/determinanten.html", status: "online", braucht: ["gleichungssysteme"], suchziel: ["Determinante", "Determinanten"], stichworte: ["Determinante", "Volumen", "Spat", "Spatprodukt", "Orientierung", "Händigkeit", "Permutation", "Transposition", "Signum", "Fehlstand", "symmetrische Gruppe", "alternierende Gruppe", "Determinantenfunktion", "multilinear", "alternierend", "Leibniz-Formel", "Regel von Sarrus", "Produktsatz", "Dreiecksmatrix", "Blockmatrix", "Laplace-Entwicklung", "Cofaktor", "Streichmatrix", "Adjunkte", "Cramersche Regel", "Vandermonde", "Jacobi-Determinante", "Parität", "SO(n)", "Liouville", "symplektisch"] }
          ]
        },
        {
          name: "Lineare Algebra 2",
          themen: [
            { id: "eigenwerte", titel: "Eigenwerte und Diagonalisierung", datei: "themen/lineare-algebra/eigenwerte.html", status: "online", braucht: ["determinanten"], stichworte: ["Eigenvektor", "Eigenraum", "charakteristisches Polynom", "Spur", "diagonalisierbar", "ähnliche Matrizen", "algebraische Vielfachheit", "geometrische Vielfachheit", "Jordan-Block", "Matrixexponential", "Normalschwingung", "simultane Diagonalisierung", "Cayley-Hamilton", "Minimalpolynom", "komplexe Eigenwerte"] },
            { id: "jordan", titel: "Die Jordansche Normalform", datei: "themen/lineare-algebra/jordan.html", status: "online", braucht: ["eigenwerte"], stichworte: ["Jordan-Block", "Jordankästchen", "Hauptvektor", "verallgemeinerter Eigenvektor", "Hauptraum", "Hauptraumzerlegung", "nilpotent", "Verschiebematrix", "zyklischer Unterraum", "Kette", "Jordan-Chevalley-Zerlegung", "Minimalpolynom", "Kerndimension", "Matrixexponential", "aperiodischer Grenzfall", "Resonanz", "Säkularterm", "Exceptional Point", "reelle Jordanform"] },
            { id: "skalarprodukte", titel: "Euklidische und unitäre Vektorräume", datei: "themen/lineare-algebra/skalarprodukte.html", status: "online", braucht: ["lineare-abbildungen", "metrische-raeume"], stichworte: ["Skalarprodukt", "Innenprodukt", "euklidischer Vektorraum", "unitärer Vektorraum", "Hermitesche Form", "Cauchy-Schwarz", "Orthonormalbasis", "Gram-Schmidt", "orthogonale Projektion", "Parseval", "Bessel", "Fourier-Koeffizient", "orthogonale Matrix", "unitäre Matrix", "Drehmatrix", "SO(3)", "Legendre-Polynome"] },
            { id: "spektralsatz", titel: "Spektralsatz und Hauptachsentransformation", datei: "themen/lineare-algebra/spektralsatz.html", status: "online", braucht: ["skalarprodukte", "eigenwerte"], stichworte: ["Spektralsatz", "Hauptachsentransformation", "Hauptachsen", "selbstadjungiert", "adjungierte Abbildung", "symmetrische Matrix", "hermitesche Matrix", "orthogonale Diagonalisierung", "Spektralzerlegung", "normale Matrix", "quadratische Form", "Kegelschnitt", "positiv definit", "Hauptminoren", "Trägheitssatz von Sylvester", "Signatur", "Rayleigh-Quotient", "simultane Diagonalisierung", "Observable", "Normalschwingung"] }
          ]
        }
      ]
    },

    {
      id: "dgl",
      zweig: "mathematik",
      name: "Gewöhnliche Differentialgleichungen",
      beschreibung: "Die Theorie hinter jeder Bewegungsgleichung: Lösungsverfahren, Existenz und Stabilität.",
      kapitel: [
        {
          name: "Grundlagen",
          themen: [
            { id: "dgl-elementar", titel: "Elementare Lösungsmethoden", datei: "themen/dgl/dgl-elementar.html", status: "online", braucht: ["dgl-physik", "integration"], stichworte: ["gewöhnliche Differentialgleichung", "Ordnung", "explizit", "autonom", "Anfangswertproblem", "maximale Lösung", "Existenzintervall", "Fortsetzung", "Blow-up", "Richtungsfeld", "Gleichgewicht", "Phasenlinie", "logistische Gleichung", "Trennung der Variablen", "getrennte Veränderliche", "Probe", "lineare Differentialgleichung", "Variation der Konstanten", "Duhamel-Formel", "Superposition", "homogene Differentialgleichung", "Substitution", "Bernoulli-Gleichung", "Riccati-Gleichung", "exakte Differentialgleichung", "integrierender Faktor", "Potential", "Airy-Gleichung", "Quadratur", "Newton-Reibung", "Endgeschwindigkeit", "Wärmeträgheit", "Torricelli", "RC-Glied"] },
            { id: "picard-lindeloef", titel: "Existenz und Eindeutigkeit: der Satz von Picard-Lindelöf", datei: "themen/dgl/picard-lindeloef.html", status: "online", braucht: ["dgl-elementar", "metrische-raeume"], stichworte: ["Existenz", "Eindeutigkeit", "Anfangswertproblem", "Satz von Peano", "Euler-Polygonzug", "Arzelà-Ascoli", "Lipschitz-Bedingung", "lokal Lipschitz", "Lipschitz-Konstante", "Lemma von Gronwall", "Satz von Picard-Lindelöf", "Integralgleichung", "Picard-Iteration", "sukzessive Approximation", "Banachscher Fixpunktsatz", "Kontraktion", "gewichtete Norm", "maximale Lösung", "Fortsetzungssatz", "Blow-up", "globale Existenz", "stetige Abhängigkeit", "Determinismus", "Nortons Kuppel", "Chaos", "Ljapunow-Exponent"] }
          ]
        },
        {
          name: "Lineare Differentialgleichungen",
          themen: [
            { id: "lineare-systeme", titel: "Lineare Systeme und Matrixexponential", datei: "themen/dgl/lineare-systeme.html", status: "online", braucht: ["picard-lindeloef", "eigenwerte", "jordan"], stichworte: ["lineares System", "homogen", "inhomogen", "Superpositionsprinzip", "Lösungsraum", "Fundamentalsystem", "Fundamentalmatrix", "Wronski-Determinante", "Satz von Liouville", "Spur", "Variation der Konstanten", "Duhamel-Formel", "Übergangsmatrix", "Greensche Funktion", "Matrixexponential", "Exponentialreihe", "Eigenvektor", "Eigenwert", "Jordan-Kette", "Hauptvektor", "nilpotent", "Cayley-Hamilton", "Rodrigues-Formel", "Drehung", "gekoppelte Pendel", "Phasenraumvolumen", "E×B-Drift", "Zykloide", "Wärmeaustausch", "Hall-Winkel", "Drude-Modell"] },
            { id: "dgl-hoeherer-ordnung", titel: "Lineare Differentialgleichungen höherer Ordnung", datei: "themen/dgl/dgl-hoeherer-ordnung.html", status: "online", braucht: ["lineare-systeme"], stichworte: ["Ordnung", "Begleitmatrix", "Fundamentalsystem", "Wronski-Determinante", "Formel von Abel", "konstante Koeffizienten", "Exponentialansatz", "charakteristisches Polynom", "mehrfache Nullstelle", "komplexe Nullstelle", "Verschiebungsregel", "gedämpfter Oszillator", "Schwingfall", "Kriechfall", "aperiodischer Grenzfall", "Dämpfungsgrad", "inhomogen", "partikuläre Lösung", "Variation der Konstanten", "Impulsantwort", "Ansatz vom Typ der rechten Seite", "Resonanz", "Resonanzkurve", "Schwebung", "Euler-Gleichung", "Reduktion der Ordnung", "d'Alembert", "Stoßdämpfer", "Schwingkreis", "Türschließer", "Fußgängerbrücke"] }
          ]
        },
        {
          name: "Qualitative Theorie",
          themen: [
            { id: "stabilitaet", titel: "Stabilität und Phasenporträts", datei: "themen/dgl/stabilitaet.html", status: "online", braucht: ["lineare-systeme", "picard-lindeloef"], stichworte: ["Stabilität", "stabil", "instabil", "attraktiv", "asymptotisch stabil", "Gleichgewicht", "kritischer Punkt", "Phasenraum", "Phasenporträt", "Knoten", "Sattel", "Strudel", "Spirale", "Zentrum", "Spur-Determinanten-Diagramm", "Spektralschranke", "Linearisierung", "Jacobi-Matrix", "Prinzip der linearisierten Stabilität", "hyperbolisch", "Hartman-Grobman", "Ljapunow-Funktion", "Lyapunov", "Instabilitätssatz", "LaSalle", "Energie", "Separatrix", "Grenzzyklus", "Poincaré-Bendixson", "Van-der-Pol-Oszillator", "Bifurkation", "Pendel", "Tennisschläger-Effekt", "Eulersche Gleichungen", "Perle auf drehendem Ring", "Doppelmulde", "Lotka-Volterra"] }
          ]
        }
      ]
    },

    {
      id: "pdgl",
      zweig: "mathematik",
      name: "Partielle Differentialgleichungen",
      beschreibung: "Die Gleichungen für Felder: Wellen, Wärme, Potentiale und Wellenfunktionen hängen von Ort und Zeit zugleich ab.",
      kapitel: [
        {
          name: "Grundlagen",
          themen: [
            { id: "pdgl-grundlagen", titel: "Was ist eine partielle Differentialgleichung?", datei: "themen/pdgl/pdgl-grundlagen.html", status: "online", braucht: ["dgl-elementar", "mehrdim-ableitung"], stichworte: ["partielle Differentialgleichung", "PDGL", "PDE", "partielle Ableitung", "Ordnung", "linear", "semilinear", "quasilinear", "nichtlinear", "Superpositionsprinzip", "Typ", "elliptisch", "parabolisch", "hyperbolisch", "Normalform", "Charakteristik", "Anfangsbedingung", "Randbedingung", "Dirichlet-Randbedingung", "Neumann-Randbedingung", "Robin-Randbedingung", "Cauchy-Problem", "gut gestellt", "schlecht gestellt", "Hadamard", "Differenzenquotient", "Gitter", "Wärmeleitungsgleichung", "Laplace-Gleichung", "Poisson-Gleichung", "Wellengleichung", "Tricomi-Gleichung", "Überschall", "Machlinien", "Energiemethode"] },
            { id: "charakteristiken", titel: "Gleichungen erster Ordnung und Charakteristiken", datei: "themen/pdgl/charakteristiken.html", status: "online", braucht: ["pdgl-grundlagen", "picard-lindeloef"], stichworte: ["Charakteristik", "Charakteristikenmethode", "charakteristisches System", "Transportgleichung", "Advektion", "erste Ordnung", "lineare PDGL", "quasilinear", "Anfangskurve", "nichtcharakteristisch", "Cauchy-Problem", "Burgers-Gleichung", "Aufsteilen", "Brechzeit", "Wellenbrechen", "Stoß", "Stoßwelle", "Erhaltungsform", "Erhaltungssatz", "Flussfunktion", "schwache Lösung", "Rankine-Hugoniot", "Lax-Bedingung", "Entropiebedingung", "Verdünnungswelle", "Verkehrsfluss", "Stau", "Stauende", "Greenshields", "Lighthill-Whitham-Richards", "Ampel", "Liouville-Gleichung", "Hamilton-Jacobi-Gleichung", "Eikonalgleichung", "Kaustik", "nichtlineare Akustik", "Schadstofftransport", "Godunov"] }
          ]
        },
        {
          name: "Die drei klassischen Gleichungen",
          themen: [
            { id: "pdgl-wellen", titel: "Die Wellengleichung", datei: "themen/pdgl/pdgl-wellen.html", status: "online", braucht: ["pdgl-grundlagen", "wellen"], suchziel: ["Wellengleichung", "Die Wellengleichung"], stichworte: ["Wellengleichung", "d'Alembert", "Formel von d'Alembert", "Saite", "gezupfte Saite", "Helmholtz-Bewegung", "Abhängigkeitsgebiet", "Einflussbereich", "endliche Ausbreitungsgeschwindigkeit", "Lichtkegel", "Energieerhaltung", "Eindeutigkeit", "Spiegelungsmethode", "festes Ende", "freies Ende", "Reflexion", "Duhamel-Prinzip", "Greensche Funktion", "Resonanz", "Kugelwelle", "Kugelmittel", "Kirchhoff-Formel", "Huygenssches Prinzip", "Abstiegsmethode", "N-Welle", "retardierte Potentiale", "Courant-Bedingung", "CFL-Bedingung", "von-Neumann-Stabilität", "Wäscheleine", "Ballon", "Knall"] },
            { id: "pdgl-waerme", titel: "Die Wärmeleitungsgleichung", datei: "themen/pdgl/pdgl-waerme.html", status: "online", braucht: ["pdgl-grundlagen", "transportphaenomene"], stichworte: ["Wärmeleitungsgleichung", "Diffusionsgleichung", "Temperaturleitfähigkeit", "Fourier-Gesetz", "Wärmeleitungskern", "Fundamentallösung", "Gauß-Kern", "Ähnlichkeitslösung", "Skalierung", "Faltung", "Fehlerfunktion", "erfc", "Glättung", "unendliche Ausbreitungsgeschwindigkeit", "Maximumprinzip", "parabolischer Rand", "Energiemethode", "Eindeutigkeit", "Rückwärtsproblem", "schlecht gestellt", "Abklingzeit", "Moden", "Duhamel", "Temperaturwelle", "Eindringtiefe", "Bodentemperatur", "Weinkeller", "Skineffekt", "Brownsche Bewegung", "FTCS", "BTCS", "Crank-Nicolson", "von-Neumann-Stabilität", "Kochlöffel", "Kontakttemperatur", "Wärmeeindringkoeffizient"] },
            { id: "pdgl-laplace", titel: "Laplace- und Poisson-Gleichung", datei: "themen/pdgl/pdgl-laplace.html", status: "online", braucht: ["pdgl-grundlagen", "integralsaetze"], stichworte: ["Laplace-Gleichung", "Poisson-Gleichung", "Laplace-Operator", "harmonische Funktion", "elliptisch", "Mittelwerteigenschaft", "Maximumprinzip", "Satz von Earnshaw", "Ionenfalle", "Paul-Falle", "Fundamentallösung", "Coulomb-Potential", "Greensche Formeln", "Greenscher Satz", "Dirichlet-Problem", "Neumann-Problem", "Verträglichkeitsbedingung", "Eindeutigkeit", "Poissonsche Integralformel", "Poisson-Kern", "Satz von Liouville", "Dirichlet-Prinzip", "Dirichlet-Energie", "Seifenhaut", "Cauchy-Riemann", "Fünf-Punkte-Stern", "Relaxation", "Jacobi-Verfahren", "Gauß-Seidel", "Überrelaxation", "SOR", "Koaxialkabel", "Kugelkondensator", "Linienladung"] }
          ]
        },
        {
          name: "Lösungsmethoden",
          themen: [
            { id: "separation", titel: "Separation der Variablen und Fourierreihen", datei: "themen/pdgl/separation.html", status: "online", braucht: ["pdgl-waerme", "pdgl-laplace", "pdgl-wellen"], stichworte: ["Separation der Variablen", "Separationsansatz", "Produktansatz", "Separationskonstante", "Eigenwertproblem", "Eigenfunktion", "Eigenschwingung", "Orthogonalität", "Fourierreihe", "Fourierkoeffizient", "Sinusreihe", "Kosinusreihe", "ungerade Fortsetzung", "gerade Fortsetzung", "Dirichlet-Kern", "punktweise Konvergenz", "gleichmäßige Konvergenz", "Konvergenz im quadratischen Mittel", "Besselsche Ungleichung", "Parsevalsche Gleichung", "Riemann-Lebesgue", "Gibbs-Phänomen", "Überschwingen", "Obertöne", "Klangfarbe", "Zupfstelle", "Klavierhammer", "Laplace im Rechteck", "Sinus hyperbolicus", "Quader", "Keil", "Kante", "Spitzenwirkung", "Sprühentladung", "Eulersche Differentialgleichung", "Eigenfunktionsentwicklung", "separierbare Koordinaten", "Leibniz-Reihe", "Garzeit"] },
            { id: "sturm-liouville", titel: "Sturm-Liouville-Probleme und spezielle Funktionen", datei: "themen/pdgl/sturm-liouville.html", status: "online", braucht: ["separation", "spektralsatz"], stichworte: ["Sturm-Liouville-Problem", "Sturm-Liouville-Operator", "Eigenwertproblem", "selbstadjungiert", "symmetrischer Operator", "Lagrange-Identität", "Greensche Formel", "Gewichtsfunktion", "Orthogonalität", "Vollständigkeit", "Eigenfunktionsentwicklung", "Oszillationssatz", "Knotensatz", "Wronski-Determinante", "Rayleigh-Quotient", "Minimumprinzip", "Ritz-Verfahren", "Weylsches Gesetz", "singuläres Problem", "spezielle Funktionen", "Legendre-Polynome", "Rodrigues-Formel", "zugeordnete Legendre-Funktionen", "Kugelflächenfunktionen", "Bessel-Funktion", "Besselsche Differentialgleichung", "Neumann-Funktion", "Bessel-Nullstellen", "Fourier-Bessel-Reihe", "Hermite-Polynome", "Laguerre-Polynome", "Kreismembran", "Trommel", "Pauke", "hängende Kette", "Halbkugeln", "dielektrische Kugel"] },
            { id: "fourier-methode", titel: "Lösen mit der Fouriertransformation", datei: "themen/pdgl/fourier-methode.html", status: "online", braucht: ["separation", "pdgl-waerme", "pdgl-wellen"], stichworte: ["Fouriertransformation", "Fourier-Transformation", "Fourierintegral", "Rücktransformation", "Umkehrsatz", "Spektrum", "Wellenzahl", "ebene Welle", "Plancherel", "Parseval", "Faltung", "Faltungssatz", "Ableitungsregel", "Verschiebungssatz", "Gaußfunktion", "Rechteckpuls", "Lorentzkurve", "Wärmeleitungskern", "d'Alembert", "Dispersion", "Dispersionsrelation", "Phasengeschwindigkeit", "Gruppengeschwindigkeit", "Wellenpaket", "Zerfließen", "freies Teilchen", "Klein-Gordon", "Biegewelle", "Tiefwasserwellen", "Dünung", "Halbebene", "Poisson-Kern", "Coulomb-Potential", "Yukawa-Potential", "Debye-Abschirmung", "Kausalität", "retardiert", "avanciert", "Residuensatz", "Pole", "Greensche Funktion des Oszillators", "Sinustransformation", "Laplace-Transformation", "FFT", "Split-Step"] },
            { id: "greensche-funktion", titel: "Greensche Funktionen", datei: "themen/pdgl/greensche-funktion.html", status: "online", braucht: ["sturm-liouville", "fourier-methode", "pdgl-laplace"], suchziel: ["Greensche Funktion", "Greensche Funktionen"], stichworte: ["Greensche Funktion", "Green-Funktion", "Punktquelle", "Punktlast", "Delta-Funktion", "Superposition", "inverser Operator", "Sprungbedingung", "Wronski-Determinante", "Reziprozität", "Satz von Maxwell-Betti", "Greens Reziprozitätssatz", "Fredholmsche Alternative", "Spektraldarstellung", "Resonanz", "Eigenfunktionsentwicklung", "kausal", "retardiert", "avanciert", "Duhamel-Prinzip", "Fundamentallösung", "Dirichlet-Greensche Funktion", "Darstellungsformel", "Spiegelladung", "Bildladung", "Spiegelungsmethode", "Apollonius", "Kugel", "Poissonsche Integralformel", "Kante", "Helmholtz-Gleichung", "Sommerfeldsche Ausstrahlungsbedingung", "Kugelwelle", "retardierte Potentiale", "Huygenssches Prinzip", "Nachklingen", "Wärmeleitung Halbgerade", "Lippmann-Schwinger", "Propagator", "Randelementmethode", "Wäscheleine", "Influenz"] }
          ]
        }
      ]
    },

    {
      id: "funktionentheorie",
      zweig: "mathematik",
      name: "Funktionentheorie",
      beschreibung: "Analysis mit komplexen Zahlen. Das Ziel ist der Residuensatz, mit dem sich Integrale lösen lassen, an denen man im Reellen verzweifelt.",
      kapitel: [
        {
          name: "Holomorphe Funktionen",
          themen: [
            { id: "holomorphie", titel: "Komplexe Differenzierbarkeit", datei: "themen/funktionentheorie/holomorphie.html", status: "online", braucht: ["zahlen", "mehrdim-ableitung"], stichworte: ["komplexe Differenzierbarkeit", "komplex differenzierbar", "holomorph", "holomorphe Funktion", "Differenzenquotient", "Linearisierung", "C-linear", "Drehstreckung", "winkeltreu", "orientierungserhaltend", "konform", "Jacobi-Matrix", "Cauchy-Riemann-Gleichungen", "Cauchy-Riemann", "Wirtinger-Ableitung", "Wirtinger-Kalkül", "konjugiert", "Konjugation", "harmonisch", "harmonisch konjugiert", "Laplace-Gleichung", "komplexes Potential", "Stromfunktion", "Geschwindigkeitspotential", "Potentialströmung", "Zylinderumströmung", "Staupunkt", "Eckenströmung", "Kante", "Linienladung", "Exponentialfunktion", "komplexer Sinus", "Logarithmus", "Hauptzweig", "Polarkoordinaten"] },
            { id: "cauchy", titel: "Cauchyscher Integralsatz und Integralformel", datei: "themen/funktionentheorie/cauchy.html", status: "online", braucht: ["holomorphie", "folgen-reihen"], stichworte: ["Cauchyscher Integralsatz", "Cauchy-Integralsatz", "Cauchysche Integralformel", "Cauchy-Integralformel", "Wegintegral", "Kurvenintegral", "Weg", "geschlossener Weg", "Standardabschätzung", "Stammfunktion", "Wegunabhängigkeit", "Lemma von Goursat", "Goursat", "sternförmig", "einfach zusammenhängend", "Windungszahl", "Umlaufzahl", "nullhomolog", "Homologie", "Mittelwerteigenschaft", "Ableitungsformel", "Taylorreihe", "analytisch", "Konvergenzradius", "Satz von Morera", "Cauchy-Ungleichungen", "Satz von Liouville", "ganze Funktion", "Fundamentalsatz der Algebra", "Identitätssatz", "isolierte Nullstellen", "Maximumprinzip", "Zirkulation", "Fluss", "Wirbel", "Kutta-Joukowski", "Magnus-Effekt", "Auftrieb", "Plancksches Gesetz", "Bernoulli-Zahlen", "Fermi-Verteilung", "Gaußintegral", "Wellenpaket"] }
          ]
        },
        {
          name: "Reihen & Residuen",
          themen: [
            { id: "laurent", titel: "Laurentreihen und Singularitäten", datei: "themen/funktionentheorie/laurent.html", status: "online", braucht: ["cauchy"], stichworte: ["Laurentreihe", "Laurent-Entwicklung", "Kreisring", "Hauptteil", "Nebenteil", "regulärer Teil", "isolierte Singularität", "hebbare Singularität", "Riemannscher Hebbarkeitssatz", "Pol", "Polstelle", "Ordnung eines Pols", "meromorph", "wesentliche Singularität", "Satz von Casorati-Weierstraß", "Satz von Picard", "Residuum", "Verzweigungspunkt", "Multipolentwicklung in der Ebene", "Dipolfeld", "Quadrupol", "Linienladung", "Resonanzpol", "Lorentzkurve", "Satz von Blasius", "nichtstörungstheoretisch", "BCS-Lücke"] },
            { id: "residuensatz", titel: "Der Residuensatz", datei: "themen/funktionentheorie/residuensatz.html", status: "online", braucht: ["laurent"], stichworte: ["Residuensatz", "Residuum", "Residuen berechnen", "Umlaufintegral", "Residuum im Unendlichen", "reelle Integrale", "uneigentliches Integral", "Halbkreis", "Winkelintegral", "trigonometrisches Integral", "Fourier-Integral", "Lemma von Jordan", "Jordan-Lemma", "Cauchyscher Hauptwert", "Hauptwert", "Sochozki-Plemelj", "Schlüssellochweg", "Verzweigungsschnitt", "Reihen summieren", "Kotangens", "Zetafunktion", "Bernoulli-Zahlen", "Argumentprinzip", "logarithmische Ableitung", "Satz von Rouché", "Nullstellen zählen", "Nyquist-Kriterium", "Kausalität", "Antwortfunktion", "Greensche Funktion", "Kramers-Kronig", "Lorentzkurve", "Linienbreite", "Lebensdauer", "Yukawa-Potential", "Reichweite", "Keplerbahn", "Virialsatz", "RC-Glied", "Impulsantwort", "Matsubara-Frequenzen"] },
            { id: "konforme-abbildungen", titel: "Konforme Abbildungen", datei: "themen/funktionentheorie/konforme-abbildungen.html", status: "online", braucht: ["holomorphie", "residuensatz"], stichworte: ["konforme Abbildung", "konform", "winkeltreu", "biholomorph", "Biholomorphiesatz", "konform äquivalent", "Automorphismus", "harmonische Funktion transportieren", "Laplace-Gleichung", "Randwertproblem", "Möbius-Transformation", "gebrochen lineare Transformation", "Kreisverwandtschaft", "Doppelverhältnis", "symmetrische Punkte", "Cayley-Abbildung", "Riemannsche Zahlenkugel", "Lemma von Schwarz", "Automorphismen der Kreisscheibe", "Riemannscher Abbildungssatz", "Modul eines Kreisrings", "Schwarz-Christoffel", "Joukowski-Abbildung", "Joukowski-Profil", "Tragflügel", "Kutta-Bedingung", "Zirkulation", "Auftrieb", "Auftriebsbeiwert", "Anstellwinkel", "Kutta-Joukowski", "Mercator-Projektion", "Kapazität", "konforme Invariante", "Freileitung", "Koaxialkabel", "exzentrisches Koaxialkabel", "Spiegelladung", "geschlitztes Rohr", "Ellipse", "Spitzenentladung"] }
          ]
        }
      ]
    },

    /* =====================================================================
       ZWEIG 4: ASTROPHYSIK & KOSMOLOGIE
       ===================================================================== */
    {
      id: "astrophysik",
      zweig: "kosmos",
      name: "Astrophysik & Kosmologie",
      beschreibung: "Vom Mond, der sich davonschleicht, bis zum Rand des Universums: wie Sterne leuchten und sterben, was Galaxien zusammenhält und wie alles begann.",
      kapitel: [
        {
          name: "Unser Sonnensystem",
          themen: [
            { id: "planetenentstehung", titel: "Wie das Sonnensystem entstand und der Mond aus einem Zusammenstoß", datei: "themen/astrophysik/planetenentstehung.html", status: "online", braucht: ["kepler", "drehbewegung"] },
            { id: "erde-entstehung", titel: "Als die Erde ein Ozean aus Lava war", datei: "themen/astrophysik/erde-entstehung.html", status: "online", braucht: ["planetenentstehung"], stichworte: ["Magma-Ozean", "Magmaozean", "Hadaikum", "Zirkon", "Jack Hills", "Erdkern", "Kernbildung", "Hafnium-Wolfram", "Ausgasung", "Uratmosphäre", "frühe Erde", "schwache junge Sonne", "spätes schweres Bombardement", "Alter der Erde"] },
            { id: "mond-in-stunden", titel: "Entstand der Mond in wenigen Stunden?", datei: "themen/astrophysik/mond-in-stunden.html", status: "online", braucht: ["planetenentstehung"], stichworte: ["Mondentstehung", "Theia", "Einschlag", "Giant Impact", "Isotope", "Sauerstoff-Isotope", "Simulation", "Kegerreis", "Synestia", "Roche-Grenze", "Trümmerscheibe", "Apollo-Proben", "Erdmantel", "Artemis"] },
            { id: "wasser-alter", titel: "Ein Teil deines Trinkwassers ist älter als die Sonne", datei: "themen/astrophysik/wasser-alter.html", status: "online", braucht: ["planetenentstehung", "sternenstaub"], stichworte: ["Wasser", "Trinkwasser", "schweres Wasser", "Deuterium", "D/H-Verhältnis", "HDO", "Molekülwolke", "interstellares Eis", "V883 Orionis", "ALMA", "Kometen", "67P", "Rosetta", "Herkunft des Wassers"] },
            { id: "gezeiten", titel: "Ebbe, Flut und der Mond, der sich jedes Jahr davonschleicht", datei: "themen/astrophysik/gezeiten.html", status: "online", braucht: ["gravitation", "kepler", "drehbewegung"] },
            { id: "einschlaege", titel: "Einschläge: vom Dino-Killer bis zur DART-Mission", datei: "themen/astrophysik/einschlaege.html", status: "online", braucht: ["energieerhaltung", "impuls-schwerpunkt", "kepler"] },
            { id: "interstellare-besucher", titel: "Besuch von fremden Sternen", datei: "themen/astrophysik/interstellare-besucher.html", status: "online", braucht: ["kepler", "gravitation"], stichworte: ["3I/ATLAS", "ʻOumuamua", "Oumuamua", "Borisov", "interstellar", "interstellares Objekt", "interstellarer Komet", "Hyperbelbahn", "Fluchtgeschwindigkeit", "Komet", "Exzentrizität"] },
            { id: "weltraumwetter", titel: "Sonnenstürme und Polarlichter", datei: "themen/astrophysik/weltraumwetter.html", status: "online", braucht: ["sonne", "magnetfeld", "induktion"] },
            { id: "jahreszeiten", titel: "Im Winter ist die Erde der Sonne am nächsten", datei: "themen/astrophysik/jahreszeiten.html", status: "online", braucht: ["kepler", "gravitation"], stichworte: ["Jahreszeiten", "Perihel", "Aphel", "Erdachse", "Sommer", "Winter", "Sonnenstand", "Sonnenwende", "Milanković-Zyklen", "Eiszeiten", "Tageslänge"] },
            { id: "mond-sonne", titel: "Warum passt der Mond genau vor die Sonne?", datei: "themen/astrophysik/mond-sonne.html", status: "online", braucht: ["gezeiten", "kepler"], stichworte: ["Sonnenfinsternis", "totale Finsternis", "ringförmige Finsternis", "Korona", "Kernschatten", "scheinbare Größe", "Winkeldurchmesser", "2. August 2027", "Mond entfernt sich", "Zufall"] },
            { id: "mondfinsternis", titel: "Warum der Mond bei einer Finsternis rot wird", datei: "themen/astrophysik/mondfinsternis.html", status: "online", braucht: ["mond-sonne", "himmelsfarbe"], stichworte: ["Mondfinsternis", "Blutmond", "roter Mond", "Mond rot", "totale Mondfinsternis", "Erdschatten", "Kernschatten", "Halbschatten", "Lichtbrechung", "Abendrot", "Danjon-Skala", "Pinatubo", "Silvester 2028", "MoFi"] },
            { id: "eis-ozeane", titel: "Ozeane unter dem Eis", datei: "themen/astrophysik/eis-ozeane.html", status: "online", braucht: ["gezeiten", "kepler", "induktion"], stichworte: ["Europa", "Jupitermond", "Enceladus", "Ganymed", "Titan", "Eismond", "Ozean", "Wasser", "Gezeitenheizung", "Europa Clipper", "JUICE", "Leben im All", "Galileo", "Cassini", "Fontänen"] }
          ]
        },
        {
          name: "Raumfahrt",
          themen: [
            { id: "raketen", titel: "Warum Raketen fast nur aus Treibstoff bestehen", datei: "themen/astrophysik/raketen.html", status: "online", braucht: ["impuls-schwerpunkt", "gravitation"], stichworte: ["Rakete", "Raketengleichung", "Ziolkowski", "Treibstoff", "Rückstoß", "Stufen", "Saturn V", "Falcon 9", "Ionentriebwerk", "Umlaufbahn", "Raumfahrt"] },
            { id: "schwerelos", titel: "Auf der Raumstation ist die Schwerkraft fast so stark wie hier", datei: "themen/astrophysik/schwerelos.html", status: "online", braucht: ["gravitation", "kepler", "hammer-feder"], stichworte: ["ISS", "Raumstation", "Schwerelosigkeit", "schwerelos", "Astronauten", "freier Fall", "Umlaufbahn", "Mikrogravitation", "Newtons Kanone", "Parabelflug", "Fallturm"] },
            { id: "voyager", titel: "Voyager 1 ist einen Lichttag entfernt", datei: "themen/astrophysik/voyager.html", status: "online", braucht: ["kepler", "entfernungen"], stichworte: ["Voyager", "Raumsonde", "Lichttag", "Lichtjahr", "interstellar", "Heliopause", "Oortsche Wolke", "Goldene Schallplatte", "Pale Blue Dot", "nächster Stern"] }
          ]
        },
        {
          name: "Was uns das Sternlicht verrät",
          themen: [
            { id: "sternlicht", titel: "Wie man aus einem Lichtpunkt Temperatur, Größe und Alter eines Sterns liest", datei: "themen/astrophysik/sternlicht.html", status: "online", braucht: ["hohlraumstrahlung", "bohr", "sonne"] },
            { id: "entfernungen", titel: "Wie weit ist ein Stern? Die kosmische Entfernungsleiter", datei: "themen/astrophysik/entfernungen.html", status: "online", braucht: ["sternlicht", "kepler"] },
            { id: "exoplaneten", titel: "Fremde Welten: Exoplaneten finden und nach Leben suchen", datei: "themen/astrophysik/exoplaneten.html", status: "online", braucht: ["sternlicht", "kepler", "impuls-schwerpunkt"] },
            { id: "fermi-paradoxon", titel: "Wo sind die Außerirdischen?", datei: "themen/astrophysik/fermi-paradoxon.html", status: "online", braucht: ["milchstrasse", "exoplaneten"], stichworte: ["Fermi-Paradoxon", "Außerirdische", "Aliens", "SETI", "Drake-Gleichung", "Großer Filter", "Leben im All", "Zivilisation", "Funksignal", "Wow-Signal", "Besiedlung", "Milchstraße"] }
          ]
        },
        {
          name: "Leben und Tod der Sterne",
          themen: [
            { id: "sonne", titel: "Die Sonne: ein Fusionsreaktor seit 4,6 Milliarden Jahren", datei: "themen/astrophysik/sonne.html", status: "online", braucht: ["spaltung-fusion", "gravitation"] },
            { id: "neutrinos", titel: "Geisterteilchen: Was gerade durch dich hindurchfliegt", datei: "themen/astrophysik/neutrinos.html", status: "online", braucht: ["sonne", "radioaktiver-zerfall"], stichworte: ["Neutrino", "Neutrinos", "Geisterteilchen", "Sonnenneutrinos", "Neutrino-Oszillation", "Super-Kamiokande", "Homestake", "Borexino", "Supernova 1987A", "Pauli", "schwache Kraft", "KATRIN"] },
            { id: "sternentwicklung", titel: "Sternentwicklung: Vom Gasnebel zum Weißen Zwerg", datei: "themen/astrophysik/sternentwicklung.html", status: "online", braucht: ["gravitation", "ideales-gas"] },
            { id: "sternenstaub", titel: "Wir sind Sternenstaub: woher Kohlenstoff und Gold kommen", datei: "themen/astrophysik/sternenstaub.html", status: "online", braucht: ["sternentwicklung", "bindungsenergie"] },
            { id: "sternleichen", titel: "Weiße Zwerge, Neutronensterne und Schwarze Löcher", datei: "themen/astrophysik/sternleichen.html", status: "online", braucht: ["sternentwicklung", "quantenstatistik"] },
            { id: "magnetar-blitz", titel: "Der Stern, der die Erde anblitzte", datei: "themen/astrophysik/magnetar-blitz.html", status: "online", braucht: ["sternleichen", "magnetfeld"], stichworte: ["Magnetar", "SGR 1806-20", "Gammastrahlung", "Gammablitz", "Riesenausbruch", "Sternbeben", "Neutronenstern", "Soft Gamma Repeater", "Ionosphäre", "Längstwelle", "Magnetfeld", "Rekonnexion"] },
            { id: "kosmische-strahlung", titel: "Das energiereichste Teilchen, das je gemessen wurde", datei: "themen/astrophysik/kosmische-strahlung.html", status: "online", braucht: ["relativistische-dynamik", "sternleichen", "hintergrundstrahlung"], stichworte: ["Kosmische Strahlung", "Oh-My-God-Teilchen", "Luftschauer", "Fly's Eye", "Telescope Array", "Amaterasu", "GZK-Grenze", "Elektronenvolt", "Pierre-Auger-Observatorium", "Höhenstrahlung", "Lorentzfaktor", "Fluoreszenz", "Schwerpunktsenergie"] },
            { id: "schwarze-loecher", titel: "Schwarze Löcher: was hinter dem Ereignishorizont passiert", datei: "themen/astrophysik/schwarze-loecher.html", status: "online", braucht: ["sternleichen", "zeitdilatation"], stichworte: ["Schwarzes Loch"] },
            { id: "loch-geburt", titel: "Wie ein Schwarzes Loch geboren wird", datei: "themen/astrophysik/loch-geburt.html", status: "online", braucht: ["sternleichen", "schwarze-loecher"], stichworte: ["Entstehung Schwarzer Löcher", "Kernkollaps", "gescheiterte Supernova", "M31-2014-DS1", "N6946-BH1", "Paarinstabilität", "Massenlücke", "GW190521", "GW231123", "Eddington-Grenze", "direkter Kollaps", "Saatkörner", "JWST", "MoM-BL-z10"] },
            { id: "groesstes-loch", titel: "Das größte Schwarze Loch, das wir kennen", datei: "themen/astrophysik/groesstes-loch.html", status: "online", braucht: ["schwarze-loecher", "milchstrasse"], stichworte: ["TON 618", "Phoenix A", "Holm 15A", "Kosmisches Hufeisen", "Cosmic Horseshoe", "ultramassereich", "supermassereich", "Quasar", "Rekord", "Schwarzschild-Radius", "mittlere Dichte", "Gezeitenkraft", "Obergrenze", "Sonnenmassen"] },
            { id: "loch-im-stern", titel: "Sterne mit einem Schwarzen Loch im Bauch", datei: "themen/astrophysik/loch-im-stern.html", status: "online", braucht: ["schwarze-loecher", "sternentwicklung"], stichworte: ["Quasi-Stern", "Quasistern", "Schwarzes-Loch-Stern", "black hole star", "Little Red Dots", "kleine rote Punkte", "Hawking-Stern", "Ur-Loch", "primordiales Schwarzes Loch", "Thorne-Żytkow-Objekt", "Eddington-Grenze", "Eddington-Limit", "The Cliff", "James-Webb-Teleskop"] },
            { id: "wurmloecher", titel: "Wurmlöcher und Zeitreisen: was die Physik wirklich erlaubt", datei: "themen/astrophysik/wurmloecher.html", status: "online", braucht: ["schwarze-loecher", "zeitdilatation"], stichworte: ["Wurmloch", "Zeitreise", "Zeitmaschine", "Großvater-Paradoxon", "Einstein-Rosen-Brücke", "exotische Materie", "negative Energie", "Casimir-Effekt", "Hawking", "Zeitdilatation"] },
            { id: "gravitationswellen", titel: "Gravitationswellen: wie man das Universum hört", datei: "themen/astrophysik/gravitationswellen.html", status: "online", braucht: ["schwarze-loecher", "sternleichen", "interferenz"] }
          ]
        },
        {
          name: "Galaxien",
          themen: [
            { id: "milchstrasse", titel: "Die Milchstraße von innen", datei: "themen/astrophysik/milchstrasse.html", status: "online", braucht: ["kepler", "sternlicht", "entfernungen"] },
            { id: "dunkle-materie", titel: "Dunkle Materie: das unsichtbare Gerüst", datei: "themen/astrophysik/dunkle-materie.html", status: "online", braucht: ["gravitation", "kepler", "sternlicht"] },
            { id: "galaxien-kollision", titel: "Wenn Galaxien kollidieren: Andromeda auf Kollisionskurs", datei: "themen/astrophysik/galaxien-kollision.html", status: "online", braucht: ["gravitation", "gezeiten", "sternlicht"] },
            { id: "galaxien-entstehung", titel: "Wie aus fast nichts Galaxien wurden", datei: "themen/astrophysik/galaxien-entstehung.html", status: "online", braucht: ["dunkle-materie", "hintergrundstrahlung"], stichworte: ["Galaxienentstehung", "Strukturbildung", "erste Galaxien", "erste Sterne", "James-Webb-Teleskop", "JWST", "MoM-z14", "JADES-GS-z14-0", "Halo", "kosmisches Netz", "Spiralgalaxie", "elliptische Galaxie", "Sternentstehung", "Hebe"] },
            { id: "laniakea", titel: "Wohin die Milchstraße gezogen wird", datei: "themen/astrophysik/laniakea.html", status: "online", braucht: ["milchstrasse", "kosmologie", "hintergrundstrahlung"], stichworte: ["Laniakea", "Großer Attraktor", "Superhaufen", "Shapley", "Dipol-Repeller", "Norma-Haufen", "Zone of Avoidance", "Eigengeschwindigkeit", "Pekuliargeschwindigkeit", "Lokale Gruppe", "Dipol", "Hubble-Fluss", "Virgo-Haufen", "600 km/s"] }
          ]
        },
        {
          name: "Das Universum als Ganzes",
          themen: [
            { id: "kosmologie", titel: "Das expandierende Universum", datei: "themen/astrophysik/kosmologie.html", status: "online", braucht: ["entfernungen", "sternlicht", "gravitation"] },
            { id: "fruehes-universum", titel: "Die ersten drei Minuten", datei: "themen/astrophysik/fruehes-universum.html", status: "online", braucht: ["sternenstaub", "bindungsenergie", "radioaktiver-zerfall"] },
            { id: "antimaterie", titel: "Warum gibt es überhaupt etwas?", datei: "themen/astrophysik/antimaterie.html", status: "online", braucht: ["fruehes-universum", "standardmodell"], stichworte: ["Antimaterie", "Antiteilchen", "Positron", "Antiproton", "Antiwasserstoff", "Vernichtung", "Annihilation", "CP-Verletzung", "CP-Symmetrie", "Sacharow", "Baryogenese", "Baryonenasymmetrie", "PET", "ALPHA-g"] },
            { id: "hintergrundstrahlung", titel: "Das Nachglühen des Urknalls: die Hintergrundstrahlung", datei: "themen/astrophysik/hintergrundstrahlung.html", status: "online", braucht: ["hohlraumstrahlung", "entfernungen"], stichworte: ["CMB", "kosmische Hintergrundstrahlung", "Mikrowellenhintergrund", "Urknall", "Rekombination", "letzte Streufläche", "Penzias", "Wilson", "COBE", "WMAP", "Planck-Satellit", "Leistungsspektrum", "Dunkles Zeitalter"] },
            { id: "nachthimmel", titel: "Warum ist es nachts dunkel?", datei: "themen/astrophysik/nachthimmel.html", status: "online", braucht: ["sternlicht", "kosmologie", "hintergrundstrahlung"], stichworte: ["Olbers", "Olberssches Paradoxon", "Olbersches Paradoxon", "Olbers-Paradoxon", "Nachthimmel", "Dunkelheit", "Nacht", "schwarzer Himmel", "Kepler", "Poe", "Kelvin", "Alter des Universums", "Sternenlicht"] },
            { id: "dunkle-energie", titel: "Dunkle Energie: warum die Expansion schneller wird", datei: "themen/astrophysik/dunkle-energie.html", status: "online", braucht: ["entfernungen", "sternleichen", "gravitation", "kosmologie"] },
            { id: "beobachtbares-universum", titel: "Wie groß ist das Universum, und wo ist sein Rand?", datei: "themen/astrophysik/beobachtbares-universum.html", status: "online", braucht: ["entfernungen", "hohlraumstrahlung"], stichworte: ["beobachtbares Universum", "Horizont", "Teilchenhorizont", "Ereignishorizont", "46 Milliarden Lichtjahre", "Ausdehnung", "Überlichtgeschwindigkeit", "Krümmung", "flach", "unendlich", "MoM-z14", "Hubble-Radius"] },
            { id: "ende-universum", titel: "Wie das Universum endet", datei: "themen/astrophysik/ende-universum.html", status: "online", braucht: ["sternentwicklung", "schwarze-loecher", "hauptsaetze", "dunkle-energie"] }
          ]
        }
      ]
    },

    /* =====================================================================
       ZWEIG 5: PHYSIK IM ALLTAG
       (seit 2026-12-22 nur noch Themen, die überraschen: 20 statt 47.
       Reserve und Gestrichenes mit Begründung: _doku/alltag-themen.md)
       ===================================================================== */
    {
      id: "alltag",
      zweig: "alltagsphysik",
      name: "Physik im Alltag",
      beschreibung: "Dein Kopf altert schneller als deine Füße, eine Wolke wiegt 500 Tonnen, und du selbst bist radioaktiv. Hier stehen nur Themen, die der Erwartung widersprechen.",
      kapitel: [
        {
          name: "Bewegung, die dich täuscht",
          themen: [
            { id: "hammer-feder", titel: "Hammer und Feder auf dem Mond", datei: "themen/alltag/hammer-feder.html", status: "online", braucht: ["bewegung-1d"], stichworte: ["Apollo 15", "freier Fall"] },
            { id: "erde-rast", titel: "Warum spüren wir nicht, dass die Erde rast?", datei: "themen/alltag/erde-rast.html", status: "online", braucht: ["bewegung-1d", "scheinkraefte"], stichworte: ["Erdrotation", "Relativitätsprinzip"] },
            { id: "handy-wurf", titel: "Warum sich dein Handy beim Hochwerfen immer verdreht", datei: "themen/alltag/handy-wurf.html", status: "online", braucht: ["kreisel"], stichworte: ["Dschanibekow-Effekt", "Kreisel", "Tennisschläger-Effekt", "mittlere Achse"] },
            { id: "fahrrad", titel: "Warum ein rollendes Fahrrad auch ohne Fahrer nicht umfällt", datei: "themen/alltag/fahrrad.html", status: "online", braucht: ["kreisel", "scheinkraefte"], stichworte: ["Kreiselkräfte", "Nachlauf", "Gleichgewicht", "Whipple"] },
            { id: "toast", titel: "Warum der Toast wirklich auf die Butterseite fällt", datei: "themen/alltag/toast.html", status: "online", braucht: ["drehbewegung"], stichworte: ["Murphys Gesetz", "Butterseite", "Ig-Nobelpreis"] },
            { id: "katze", titel: "Wie dreht sich eine fallende Katze, ohne sich abzustoßen?", datei: "themen/alltag/katze.html", status: "online", braucht: ["drehbewegung"], stichworte: ["Katze", "Drehimpuls", "Drehimpulserhaltung", "Trägheitsmoment", "Stellreflex", "auf den Pfoten landen", "Marey", "Astronauten", "Turmspringen"] },
            { id: "spiralfeder", titel: "Die Spiralfeder, die nicht weiß, dass sie fällt", datei: "themen/alltag/spiralfeder.html", status: "online", braucht: ["impuls-schwerpunkt", "wellen"], stichworte: ["Slinky", "Treppenläufer", "Feder", "freier Fall", "Schwerpunkt", "Welle", "starrer Körper", "Schallgeschwindigkeit", "Zeitlupe"] },
            { id: "spaghetti", titel: "Spaghetti brechen nie in zwei Teile", datei: "themen/alltag/spaghetti.html", status: "online", braucht: ["wellen"], stichworte: ["Nudeln", "Pasta", "Bruch", "Biegewelle", "Feynman", "Ig-Nobelpreis", "Küche", "Kohlefaser", "Stabhochsprung"] },
            { id: "stau", titel: "Woher kommt ein Stau, wenn nichts die Straße versperrt?", datei: "themen/alltag/stau.html", status: "online", braucht: ["bewegung-1d", "wellen"], stichworte: ["Phantomstau", "Stau aus dem Nichts", "Stauwelle", "Stop-and-go", "Verkehr", "Autobahn", "Reaktionszeit", "Abstand", "Kreisbahn", "Sugiyama"] },
            { id: "billard-chaos", titel: "Billard: Wie weit lässt sich ein Stoß vorausberechnen?", datei: "themen/alltag/billard-chaos.html", status: "online", braucht: ["stoesse", "gravitation"], stichworte: ["Billard", "Pool", "Chaos", "deterministisches Chaos", "Schmetterlingseffekt", "Vorhersagbarkeit", "Lorenz", "Michael Berry", "Sinai-Billard", "exponentielles Wachstum", "Ljapunow", "Elektron am Rand des Universums", "Zuschauer", "Kugelstoß"] }
          ]
        },
        {
          name: "Einstein im Alltag",
          themen: [
            { id: "kopf-fuesse", titel: "Dein Kopf altert schneller als deine Füße", datei: "themen/alltag/kopf-fuesse.html", status: "online", braucht: ["zeitdilatation"], stichworte: ["Atomuhr", "Zeitdilatation", "Gravitationsrotverschiebung"] },
            { id: "gold", titel: "Warum Gold golden ist und was Einstein damit zu tun hat", datei: "themen/alltag/gold.html", status: "online", braucht: ["bohr", "relativistische-dynamik"], stichworte: ["Farbe von Metallen", "Quecksilber", "relativistische Effekte"] },
            { id: "gps", titel: "Warum die Uhren im GPS absichtlich falsch gehen", datei: "themen/alltag/gps.html", status: "online", braucht: ["zeitdilatation", "kopf-fuesse"], stichworte: ["Navi", "Relativitätstheorie", "Satelliten", "Galileo"] },
            { id: "myonen", titel: "Jede Sekunde schießt kosmische Strahlung durch deine Hand", datei: "themen/alltag/myonen.html", status: "online", braucht: ["zeitdilatation"], stichworte: ["Myonen", "Höhenstrahlung", "Zeitdilatation"] },
            { id: "masse-energie", titel: "99 Prozent deines Gewichts sind Energie", datei: "themen/alltag/masse-energie.html", status: "online", braucht: ["relativistische-dynamik", "standardmodell"], stichworte: ["E = mc²", "Masse", "Energie", "Proton", "Quarks", "Gluonen", "starke Kraft", "Higgs", "Akku", "Bindungsenergie", "Gewicht"] }
          ]
        },
        {
          name: "Zu Hause und an dir selbst",
          themen: [
            { id: "metall-kalt", titel: "Warum Eis auf kaltem Metall schneller schmilzt als auf Holz", datei: "themen/alltag/metall-kalt.html", status: "online", braucht: ["transportphaenomene"], stichworte: ["Wärmeleitung", "Kontakttemperatur", "Wärmeeindringzahl"] },
            { id: "strom-schnecke", titel: "Elektronen kriechen im Kabel langsamer als eine Schnecke", datei: "themen/alltag/strom-schnecke.html", status: "online", braucht: ["strom-widerstand"], stichworte: ["Strom", "Driftgeschwindigkeit", "Wechselstrom"] },
            { id: "ohr", titel: "Dein Ohr hört Bewegungen, die kleiner sind als ein Atom", datei: "themen/alltag/ohr.html", status: "online", braucht: ["schall"], stichworte: ["Hörschwelle"] },
            { id: "strahlung-alltag", titel: "Du bist radioaktiv, und die Banane auch", datei: "themen/alltag/strahlung-alltag.html", status: "online", braucht: ["radioaktiver-zerfall"], stichworte: ["Strahlung", "Kalium-40"] },
            { id: "koerper-sonne", titel: "Kilo für Kilo leuchtest du stärker als die Sonne", datei: "themen/alltag/koerper-sonne.html", status: "online", braucht: ["hohlraumstrahlung", "sonne"], stichworte: ["Wärmestrahlung", "Infrarot", "Körperwärme", "Leistungsdichte", "Biophotonen", "Kernfusion"] },
            { id: "caesar-atemzug", titel: "In jedem Atemzug steckt ein Hauch von Caesar", datei: "themen/alltag/caesar-atemzug.html", status: "online", braucht: ["ideales-gas"], stichworte: ["Caesar", "Atemzug", "Moleküle", "Avogadro", "Mol", "Atmosphäre", "Luft", "Stickstoff", "große Zahlen", "Abschätzung"] },
            { id: "spiegel", titel: "Warum der Spiegel links und rechts vertauscht, aber nicht oben und unten", datei: "themen/alltag/spiegel.html", status: "online", braucht: ["reflexion-brechung"], stichworte: ["Spiegelbild", "links und rechts", "Parität"] },
            { id: "klebeband", titel: "Klebeband leuchtet im Dunkeln, und im Vakuum wird es unheimlich", datei: "themen/alltag/klebeband.html", status: "online", braucht: ["coulomb", "roentgen"], stichworte: ["Klebeband", "Tesafilm", "Tribolumineszenz", "Röntgenstrahlung", "Bremsstrahlung", "Reibungselektrizität", "Ruckgleiten", "Stick-Slip", "Vakuum", "Funken", "Zucker"] },
            { id: "luftballons", titel: "Zwei Luftballons, ein Röhrchen: Wohin strömt die Luft?", datei: "themen/alltag/luftballons.html", status: "online", braucht: ["ruhende-fluide", "elastizitaet"], stichworte: ["Luftballon", "Ballon", "Zwei-Ballon-Versuch", "Aufblasen", "Druckkurve", "Gummi", "Seifenblase", "Laplace", "Oberflächenspannung", "Lungenbläschen", "Hysterese"] },
            { id: "kakaotasse", titel: "Die Tasse Kakao, die beim Klopfen die Tonhöhe wechselt", datei: "themen/alltag/kakaotasse.html", status: "online", braucht: ["schall", "ueberlagerung"], stichworte: ["Kakao", "Kakaotassen-Effekt", "heiße Schokolade", "hot chocolate effect", "allassonischer Effekt", "Instantkaffee", "Bläschen", "Luftblasen", "Schallgeschwindigkeit", "stehende Welle", "Tonhöhe", "Tasse", "Klopfen", "Brausetablette"] }
          ]
        },
        {
          name: "Quanten: seltsam, aber echt",
          themen: [
            { id: "schroedingers-katze", titel: "Schrödingers Katze und die spukhafte Fernwirkung", datei: "themen/alltag/schroedingers-katze.html", status: "online", braucht: ["schroedingergleichung", "formalismus"], stichworte: ["Schrödingers Katze", "Verschränkung", "Superposition", "Bellsche Ungleichung", "spukhafte Fernwirkung", "Quantenteleportation", "Dekohärenz", "Überlagerung", "Nobelpreis 2022"] },
            { id: "quantencomputer", titel: "Quantencomputer: was sie wirklich können und was nicht", datei: "themen/alltag/quantencomputer.html", status: "online", braucht: ["schroedingers-katze"], stichworte: ["Qubit", "Quantencomputer", "Verschlüsselung", "Shor-Algorithmus", "Quantenüberlegenheit", "Interferenz", "Fehlerkorrektur", "logisches Qubit", "RSA", "Primfaktoren", "Dekohärenz"] },
            { id: "mrt", titel: "Im MRT sendet dein Körper Radiowellen", datei: "themen/alltag/mrt.html", status: "online", braucht: ["zeeman", "induktion"], stichworte: ["MRT", "Kernspin", "Kernspintomographie", "Magnetresonanztomographie", "Magnetresonanz", "Röhre", "Tesla", "Larmor-Frequenz", "Relaxation", "Gradientenspule", "Supraleiter", "flüssiges Helium", "Quench", "Radiowellen"] },
            { id: "handy-speicher", titel: "Warum dein Handy Fotos ohne Strom nicht vergisst", datei: "themen/alltag/handy-speicher.html", status: "online", braucht: ["potentialtopf", "baender"], stichworte: ["Flash-Speicher", "Flash", "NAND", "SSD", "USB-Stick", "Speicherkarte", "Handyspeicher", "Tunneleffekt", "Fowler-Nordheim", "Floating Gate", "Ladungsfalle", "Speicherzelle", "Transistor", "TLC", "QLC", "3D-NAND", "Masuoka", "Tunneloxid", "Datenerhalt", "Schreibzyklen"] }
          ]
        },
        {
          name: "Atome, Teilchen und Stoffe",
          themen: [
            { id: "tripelpunkt", titel: "Wasser, das gleichzeitig kocht und gefriert", datei: "themen/alltag/tripelpunkt.html", status: "online", braucht: ["phasenuebergaenge", "reale-gase"], suchziel: ["Tripelpunkt", "kritischer Punkt"], stichworte: ["Tripelpunkt", "kritischer Punkt", "Phasendiagramm", "überkritisch", "Trockeneis", "Sublimation", "Opaleszenz", "Vakuum", "Kohlendioxid", "Mount Everest", "Eis", "Dampf", "Verdampfen", "Sieden", "entkoffeinierter Kaffee", "Aggregatzustand"] },
            { id: "atom-aussehen", titel: "Wie sieht ein Atom wirklich aus?", datei: "themen/alltag/atom-aussehen.html", status: "online", braucht: ["bohr", "wasserstoffatom"], suchziel: ["Atommodell", "Elektronenwolke"], stichworte: ["Atommodell", "Orbital", "Elektronenwolke", "Bohrsches Atommodell", "Rosinenkuchenmodell", "Rutherford", "Unschärferelation", "Aufenthaltswahrscheinlichkeit", "Rastertunnelmikroskop", "Elektronenmikroskop", "Ptychografie", "leerer Raum", "Atomkern", "Foto eines Atoms"] },
            { id: "teilchen-baukasten", titel: "Alles, was du anfasst, besteht aus drei Teilchen", datei: "themen/alltag/teilchen-baukasten.html", status: "online", braucht: ["masse-energie"], stichworte: ["Standardmodell", "Elementarteilchen", "Quark", "Up-Quark", "Down-Quark", "Elektron", "Photon", "Gluon", "Higgs", "W-Boson", "Myon", "Top-Quark", "Teilchenfamilien", "Generationen"] }
          ]
        },
        {
          name: "Himmel, Meer und Kälte",
          themen: [
            { id: "wolken", titel: "Eine Wolke wiegt 500 Tonnen. Warum fällt sie nicht herunter?", datei: "themen/alltag/wolken.html", status: "online", braucht: ["stroemende-fluide", "phasenuebergaenge"], stichworte: ["Tröpfchen", "Kondensation", "Aufwind", "Regen"] },
            { id: "gewitter", titel: "Ein Blitz ist fünfmal so heiß wie die Oberfläche der Sonne", datei: "themen/alltag/gewitter.html", status: "online", braucht: ["elektrisches-feld"], suchziel: ["Gewitter"], stichworte: ["Donner", "Blitz", "Plasma"] },
            { id: "tsunami", titel: "Warum du einen Tsunami auf hoher See nicht bemerkst", datei: "themen/alltag/tsunami.html", status: "online", braucht: ["wellen"], stichworte: ["Flachwasserwelle", "Flutwelle", "Seebeben"] },
            { id: "eis-glatt", titel: "Warum Eis glatt ist und die bekannteste Erklärung nicht stimmt", datei: "themen/alltag/eis-glatt.html", status: "online", braucht: ["phasenuebergaenge"], stichworte: ["Schlittschuh", "Glatteis", "Schmelzpunkt", "Reibung"] },
            { id: "himmelsfarbe", titel: "Warum der Himmel blau ist und auf dem Mars der Sonnenuntergang", datei: "themen/alltag/himmelsfarbe.html", status: "online", braucht: ["dipolstrahlung"], suchziel: ["roter Mond", "Mond rot", "Blutmond", "Mondfinsternis"], stichworte: ["Rayleigh-Streuung", "Abendrot", "Mars", "Mondfinsternis", "Blutmond"] },
            { id: "kaelte-rekord", titel: "Der kälteste bekannte Ort im Universum fliegt über unseren Köpfen", datei: "themen/alltag/kaelte-rekord.html", status: "online", braucht: ["ideales-gas", "quantenstatistik"], stichworte: ["Bose-Einstein-Kondensat", "absoluter Nullpunkt", "Pikokelvin", "Tiangong"] },
            { id: "fliegen", titel: "Warum ein Flugzeug fliegt und die bekannteste Erklärung falsch ist", datei: "themen/alltag/fliegen.html", status: "online", braucht: ["stroemende-fluide", "newton-axiome"], stichworte: ["Flugzeug", "Auftrieb", "Tragfläche", "Flügel", "Bernoulli", "fliegen", "Anstellwinkel", "Strömungsabriss", "Rückenflug", "Papierflieger", "Abwind"] }
          ]
        }
      ]
    }
  ]
};
