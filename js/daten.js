

var SITE = {

  /* Reihenfolge seit 2026-11-29 (Wunsch des Betreibers): Physik zuerst,
     dann die Mathe-Grundlagen zum Nachschlagen, dann die tiefere Mathematik.
     Startseiten-Karten (schlank seit 2026-11-29): zeigen kartentext
     (kurz, wofür der Bereich ist, mit Beispielen; Wunsch 2026-11-29),
     sonst untertitel (beschreibung ist Kopf der Bereichsseite), weiter = Linktext
     unten rechts, breit = breite Karte im Abschnitt „Physik von Grund
     auf“, sonst schmale Karte im Abschnitt „Zum Staunen und
     Ausprobieren“ (neben dem Interaktiven Universum). */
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
      weiter: "Ab zu den Sternen →"
    },
    {
      id: "alltagsphysik",
      name: "Physik im Alltag",
      kurzname: "Alltag",
      datei: "themen/physik-im-alltag.html",
      untertitel: "Himmel, Strom, Technik, Wetter",
      kartentext: "Warum ist der Himmel blau, und wie kommt der Strom in die Steckdose? Antworten auf Fragen aus Technik, Wetter und dem täglichen Leben.",
      beschreibung: "Warum ist der Himmel blau? Wie funktioniert Strom? Die Physik hinter den Dingen, die uns jeden Tag begegnen.",
      reiter: [],
      seitenart: "Erklärseiten: ein durchgehender Text zum Lesen. Wer nachrechnen möchte, klappt die Rechenkästen auf.",
      weiter: "Was steckt im Alltag? →"
    }
  ],

  /* Werkzeug-Seiten (Landkarte, Formelsammlung, Glossar, Energie-Leiter):
     stehen im Menü „Themen“ unter „Nachschlagen“ und
     werden von der Themensuche gefunden. id = data-seite im <body>
     (markiert den Menüeintrag), Icon in ICONS (js/seite.js). */
  extras: [
    { id: "landkarte", name: "Themen-Landkarte", zeile: "Was baut worauf auf?", datei: "themen/landkarte.html", stichworte: ["Lernpfad", "Voraussetzungen", "Wissensgraph"] },
    { id: "formelsammlung", name: "Formelsammlung", zeile: "Alle Merkkästen, zum Ausdrucken", datei: "themen/formelsammlung.html", stichworte: ["Formeln", "Spickzettel", "PDF", "drucken"] },
    { id: "glossar", name: "Glossar", zeile: "Fachbegriffe und Formelzeichen", datei: "themen/glossar.html", stichworte: ["Begriffe", "Lexikon", "Formelzeichen", "Symbole", "Einheiten"] },
    { id: "energie-leiter", name: "Energie-Leiter", zeile: "Von 10⁻²⁴ bis 10⁴⁸ Joule", datei: "themen/energie-leiter.html", stichworte: ["Energie", "Joule", "Größenordnung", "Umrechner", "kWh", "Kalorien"] }
  ],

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
            { id: "impuls-schwerpunkt", titel: "Schwerpunkt und Impulserhaltung", datei: "themen/mechanik/impuls-schwerpunkt.html", status: "online", braucht: ["newton-axiome"] },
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
            { id: "potentiale", titel: "Thermodynamische Potentiale und Maxwell-Relationen", datei: "themen/thermodynamik/potentiale.html", status: "online", braucht: ["hauptsaetze"] },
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
            { id: "harmonische-schwingung", titel: "Der harmonische Oszillator", datei: "themen/schwingungen-wellen/harmonische-schwingung.html", status: "online", braucht: ["kraefte", "dgl-physik"] },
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
            { id: "maxwell", titel: "Die Maxwell-Gleichungen", datei: "themen/elektrodynamik/maxwell.html", status: "online", braucht: ["induktion", "kondensator"] }
          ]
        },
        {
          name: "Elektromagnetische Wellen",
          themen: [
            { id: "em-wellen", titel: "Elektromagnetische Wellen", datei: "themen/elektrodynamik/em-wellen.html", status: "online", braucht: ["maxwell", "wellen"] },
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
            { id: "lorentz", titel: "Relativitätsprinzip und Lorentz-Transformation", datei: "themen/relativitaet/lorentz.html", status: "online", braucht: ["scheinkraefte", "em-wellen", "interferenz"], stichworte: ["Michelson-Morley", "Äther", "Einstein", "Postulate", "Galilei-Transformation", "Inertialsystem", "Lichtgeschwindigkeit", "Uhrensynchronisation", "Rapidität", "Lorentzfaktor", "Gleichzeitigkeit", "Geschwindigkeitsaddition", "Minkowski-Diagramm", "Aberration", "Kennedy-Thorndike"] },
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
            { id: "schroedingergleichung", titel: "Die Schrödingergleichung", datei: "themen/quantenphysik/schroedingergleichung.html", status: "online", braucht: ["materiewellen", "dgl-physik", "hamilton"], stichworte: ["Schrödingergleichung", "zeitabhängig", "zeitunabhängig", "Hamilton-Operator", "Wellenfunktion", "Wahrscheinlichkeitsstrom", "Kontinuitätsgleichung", "Normierung", "stationärer Zustand", "Eigenwert", "Eigenfunktion", "Erwartungswert", "Observable", "Operator", "Dirac-Notation", "Bra-Ket", "Anschlussbedingungen", "Schießverfahren", "Knoten", "Ehrenfest-Theorem", "Superposition"] },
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
            { id: "determinanten", titel: "Determinanten", datei: "themen/lineare-algebra/determinanten.html", status: "online", braucht: ["gleichungssysteme"], stichworte: ["Determinante", "Volumen", "Spat", "Spatprodukt", "Orientierung", "Händigkeit", "Permutation", "Transposition", "Signum", "Fehlstand", "symmetrische Gruppe", "alternierende Gruppe", "Determinantenfunktion", "multilinear", "alternierend", "Leibniz-Formel", "Regel von Sarrus", "Produktsatz", "Dreiecksmatrix", "Blockmatrix", "Laplace-Entwicklung", "Cofaktor", "Streichmatrix", "Adjunkte", "Cramersche Regel", "Vandermonde", "Jacobi-Determinante", "Parität", "SO(n)", "Liouville", "symplektisch"] }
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
            { id: "pdgl-wellen", titel: "Die Wellengleichung", datei: "themen/pdgl/pdgl-wellen.html", status: "online", braucht: ["pdgl-grundlagen", "wellen"], stichworte: ["Wellengleichung", "d'Alembert", "Formel von d'Alembert", "Saite", "gezupfte Saite", "Helmholtz-Bewegung", "Abhängigkeitsgebiet", "Einflussbereich", "endliche Ausbreitungsgeschwindigkeit", "Lichtkegel", "Energieerhaltung", "Eindeutigkeit", "Spiegelungsmethode", "festes Ende", "freies Ende", "Reflexion", "Duhamel-Prinzip", "Greensche Funktion", "Resonanz", "Kugelwelle", "Kugelmittel", "Kirchhoff-Formel", "Huygenssches Prinzip", "Abstiegsmethode", "N-Welle", "retardierte Potentiale", "Courant-Bedingung", "CFL-Bedingung", "von-Neumann-Stabilität", "Wäscheleine", "Ballon", "Knall"] },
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
            { id: "greensche-funktion", titel: "Greensche Funktionen", datei: "themen/pdgl/greensche-funktion.html", status: "online", braucht: ["sturm-liouville", "fourier-methode", "pdgl-laplace"], stichworte: ["Greensche Funktion", "Green-Funktion", "Punktquelle", "Punktlast", "Delta-Funktion", "Superposition", "inverser Operator", "Sprungbedingung", "Wronski-Determinante", "Reziprozität", "Satz von Maxwell-Betti", "Greens Reziprozitätssatz", "Fredholmsche Alternative", "Spektraldarstellung", "Resonanz", "Eigenfunktionsentwicklung", "kausal", "retardiert", "avanciert", "Duhamel-Prinzip", "Fundamentallösung", "Dirichlet-Greensche Funktion", "Darstellungsformel", "Spiegelladung", "Bildladung", "Spiegelungsmethode", "Apollonius", "Kugel", "Poissonsche Integralformel", "Kante", "Helmholtz-Gleichung", "Sommerfeldsche Ausstrahlungsbedingung", "Kugelwelle", "retardierte Potentiale", "Huygenssches Prinzip", "Nachklingen", "Wärmeleitung Halbgerade", "Lippmann-Schwinger", "Propagator", "Randelementmethode", "Wäscheleine", "Influenz"] }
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
      beschreibung: "Wie Sterne leuchten, leben und sterben und wie das Universum entstanden ist.",
      kapitel: [
        {
          name: "Leben und Tod der Sterne",
          themen: [
            { id: "sternentwicklung", titel: "Sternentwicklung: Vom Gasnebel zum Weißen Zwerg", datei: "themen/astrophysik/sternentwicklung.html", status: "online", braucht: ["gravitation", "ideales-gas"] },
            { id: "sternleichen", titel: "Weiße Zwerge, Neutronensterne und Schwarze Löcher", datei: "themen/astrophysik/sternleichen.html", status: "online", braucht: ["sternentwicklung", "quantenstatistik"] }
          ]
        },
        {
          name: "Sternphysik",
          themen: [
            { id: "sternlicht", titel: "Was uns das Sternlicht verrät: Helligkeit und Spektren", datei: "themen/astrophysik/sternlicht.html", status: "geplant" },
            { id: "sternaufbau", titel: "Der innere Aufbau der Sterne", datei: "themen/astrophysik/sternaufbau.html", status: "geplant" },
            { id: "sternatmosphaeren", titel: "Sternatmosphären", datei: "themen/astrophysik/sternatmosphaeren.html", status: "geplant" }
          ]
        },
        {
          name: "Galaxien & Kosmos",
          themen: [
            { id: "milchstrasse", titel: "Die Milchstraße", datei: "themen/astrophysik/milchstrasse.html", status: "geplant" },
            { id: "kosmologie", titel: "Das expandierende Universum", datei: "themen/astrophysik/kosmologie.html", status: "geplant" },
            { id: "fruehes-universum", titel: "Die thermische Geschichte des Universums", datei: "themen/astrophysik/fruehes-universum.html", status: "geplant" },
            { id: "hintergrundstrahlung", titel: "Die kosmische Hintergrundstrahlung", datei: "themen/astrophysik/hintergrundstrahlung.html", status: "geplant" }
          ]
        }
      ]
    },

    /* =====================================================================
       ZWEIG 5: PHYSIK IM ALLTAG
       (Kapitel "Bewegung und Schwerkraft": die früheren
       Wissenswertes-Artikel, seit 2026-11-13 normale Themen)
       ===================================================================== */
    {
      id: "alltag",
      zweig: "alltagsphysik",
      name: "Physik im Alltag",
      beschreibung: "Himmelsfarben, Strom aus der Steckdose, Mikrowelle und GPS: Die Physik aus den Lehrbüchern steckt in vielen Dingen, die wir täglich erleben.",
      kapitel: [
        {
          name: "Bewegung und Schwerkraft",
          themen: [
            { id: "hammer-feder", titel: "Hammer und Feder auf dem Mond", datei: "themen/alltag/hammer-feder.html", status: "online", braucht: ["bewegung-1d"], stichworte: ["Apollo 15", "freier Fall"] },
            { id: "usain-bolt", titel: "Usain Bolts Weltrekord, nachgerechnet", datei: "themen/alltag/usain-bolt.html", status: "online", braucht: ["bewegung-1d"], stichworte: ["Sprint", "100 Meter"] },
            { id: "erde-rast", titel: "Warum spüren wir nicht, dass die Erde rast?", datei: "themen/alltag/erde-rast.html", status: "online", braucht: ["bewegung-1d", "scheinkraefte"], stichworte: ["Erdrotation", "Relativitätsprinzip"] }
          ]
        },
        {
          name: "Licht, Farben und Klang",
          themen: [
            { id: "himmelsfarbe", titel: "Warum der Himmel blau und der Sonnenuntergang rot ist", datei: "themen/alltag/himmelsfarbe.html", status: "geplant" },
            { id: "regenbogen", titel: "Wie ein Regenbogen entsteht", datei: "themen/alltag/regenbogen.html", status: "geplant" },
            { id: "brille", titel: "Wie Brille und Kontaktlinse scharf machen", datei: "themen/alltag/brille.html", status: "geplant" },
            { id: "stimme-aufnahme", titel: "Warum die eigene Stimme auf Aufnahmen fremd klingt", datei: "themen/alltag/stimme-aufnahme.html", status: "geplant" },
            { id: "quantenpunkte", titel: "Quantenpunkte: Farbe aus der Größe", datei: "themen/alltag/quantenpunkte.html", status: "geplant" }
          ]
        },
        {
          name: "Strom und Elektrizität",
          themen: [
            { id: "strom", titel: "Wie funktioniert Strom?", datei: "themen/alltag/strom.html", status: "geplant" },
            { id: "steckdose", titel: "Woher der Strom aus der Steckdose kommt", datei: "themen/alltag/steckdose.html", status: "geplant" },
            { id: "tuerklinke", titel: "Warum es an der Türklinke funkt", datei: "themen/alltag/tuerklinke.html", status: "geplant" },
            { id: "akku", titel: "Wie ein Akku Energie speichert", datei: "themen/alltag/akku.html", status: "geplant" },
            { id: "solarzelle", titel: "Wie eine Solarzelle aus Licht Strom macht", datei: "themen/alltag/solarzelle.html", status: "geplant" },
            { id: "touchscreen", titel: "Woher der Touchscreen weiß, wo dein Finger ist", datei: "themen/alltag/touchscreen.html", status: "geplant" }
          ]
        },
        {
          name: "Wetter und Natur",
          themen: [
            { id: "gewitter", titel: "Blitz und Donner", datei: "themen/alltag/gewitter.html", status: "geplant" },
            { id: "wolken", titel: "Wie Wolken entstehen und warum sie nicht herunterfallen", datei: "themen/alltag/wolken.html", status: "geplant" },
            { id: "eis-glatt", titel: "Warum Eis so rutschig ist", datei: "themen/alltag/eis-glatt.html", status: "geplant" },
            { id: "schiffe", titel: "Warum ein Schiff aus Stahl schwimmt", datei: "themen/alltag/schiffe.html", status: "geplant" },
            { id: "treibhauseffekt", titel: "Wie CO₂ die Erde wärmt: der Treibhauseffekt", datei: "themen/alltag/treibhauseffekt.html", status: "geplant" }
          ]
        },
        {
          name: "Zu Hause",
          themen: [
            { id: "mikrowelle", titel: "Wie die Mikrowelle Essen erwärmt", datei: "themen/alltag/mikrowelle.html", status: "geplant" },
            { id: "kuehlschrank", titel: "Kühlschrank und Wärmepumpe", datei: "themen/alltag/kuehlschrank.html", status: "geplant" },
            { id: "induktionsherd", titel: "Der Induktionsherd", datei: "themen/alltag/induktionsherd.html", status: "geplant" },
            { id: "kochen-berge", titel: "Warum Nudeln in den Bergen länger brauchen", datei: "themen/alltag/kochen-berge.html", status: "geplant" }
          ]
        },
        {
          name: "Unterwegs",
          themen: [
            { id: "fahrrad", titel: "Warum ein fahrendes Fahrrad nicht umfällt", datei: "themen/alltag/fahrrad.html", status: "geplant" },
            { id: "fliegen", titel: "Warum ein Flugzeug fliegt", datei: "themen/alltag/fliegen.html", status: "geplant" },
            { id: "sicherheitsgurt", titel: "Warum Gurt und Airbag Leben retten", datei: "themen/alltag/sicherheitsgurt.html", status: "geplant" },
            { id: "gps", titel: "GPS: Relativitätstheorie in der Hosentasche", datei: "themen/alltag/gps.html", status: "geplant" }
          ]
        },
        {
          name: "Aus der Forschung",
          themen: [
            { id: "kilogramm", titel: "Ein Kilogramm aus einer Siliziumkugel", datei: "themen/alltag/kilogramm.html", status: "geplant" },
            { id: "protonenradius", titel: "Das Rätsel um den Protonenradius", datei: "themen/alltag/protonenradius.html", status: "geplant" },
            { id: "antimaterie", titel: "Antimaterie in der Falle", datei: "themen/alltag/antimaterie.html", status: "geplant" }
          ]
        }
      ]
    }
  ]
};
