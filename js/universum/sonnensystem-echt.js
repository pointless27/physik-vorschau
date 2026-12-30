/* =========================================================================
   SONNENSYSTEM IN ECHTZEIT, TEIL 2: DAS BILD
   (themen/universum/sonnensystem.html)
   =========================================================================
   Zeigt Sonne, die acht Planeten, den Mond und die vier großen Jupitermonde
   dort, wo sie zum gewählten Zeitpunkt wirklich stehen, in echten Größen und
   echten Abständen. Wo ein Körper steht und wie er gedreht ist, rechnet
   sonnensystem-rechnung.js (window.SonnensystemPhysik).

   Aufbau:
     1. Daten zum Anzeigen (Texte, Farben, Lufthüllen)
     2. Materialien (Shader für Körper, Lufthülle, Ringe, Marken, Bahnen)
     3. start(): Bühne, Tafeln, Kamera, Zeit, Auswahl, Zeichnen

   Der Trick mit dem Maßstab: Zwischen der Breite des Sonnensystems und
   einem Tiefflug über dem Mars liegt der Faktor 100 Millionen. Deshalb
   steht immer der angesteuerte Körper im Nullpunkt der 3D-Szene. Alle Orte
   werden mit voller Genauigkeit (JavaScript-Zahlen) gerechnet und erst
   danach als Abstand zu diesem Körper an die Grafikkarte gegeben. So bleibt
   in der Nähe alles scharf, und in der Ferne stört die Rundung nicht.
   Ist ein Körper kleiner als ein paar Bildpunkte, zeigt eine Marke (ein
   Lichtpunkt fester Größe), wo er steht.

   Karten der Körper: klein in planeten-bilder.js (beim Öffnen), groß in
   planeten-bild-<id>.js (erst beim Ansteuern nachgeladen), erzeugt von
   werkzeuge/planeten_karten.py. Die Jupitermonde haben keine Karte, sie
   sind in ihrer mittleren Farbe gezeichnet.

   Start über die Adresse: #mars, #mars&oberflaeche, dazu &zeit=2027-08-02T10:07Z,
   &tempo=3600 (Sekunden je Sekunde) und &sofort (ohne Anflug, für Tests).
   Doku: _doku/universum.md, Abschnitt „Sonnensystem in Echtzeit“.
   ========================================================================= */
(function () {
  "use strict";
  var THREE = window.THREE, U = window.Universum3D, P = window.SonnensystemPhysik;
  if (!THREE || !U || !P) return;
  var EIGENES_SKRIPT = document.currentScript && document.currentScript.src;
  var RAD = Math.PI / 180, AE = P.AE, TAG = P.TAG;
  var FOV = 45 * RAD;
  var FRUEH = Date.UTC(1600, 0, 1), SPAET = Date.UTC(2500, 0, 1);
  var VOLLBILD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

  /* =====================================================================
     1. DATEN ZUM ANZEIGEN
     farbe = Farbe der Marke und der Bahn, luft = [Farbe, Stärke, Dicke der
     Hülle in Radien], gas = keine feste Oberfläche, werte = feste Zeilen
     des Steckbriefs, luftText = Satz für den Tiefflug, mehr = Themenseite.
     ===================================================================== */
  var ANZEIGE = {
    sonne: { farbe: "#ffd27a", px: 9, werte: [["Durchmesser", "1,39 Mio. km"], ["Oberfläche", "5500 °C"], ["Eine Drehung", "25 Tage am Äquator"]],
      text: "Unser Stern. In der Sonne stecken 99,86 % der Masse des ganzen Sonnensystems. Ihr Licht braucht gut acht Minuten bis zur Erde.",
      mehr: ["astrophysik/sonne.html", "Mehr dazu: Die Sonne"] },
    merkur: { farbe: "#b9b2a8", px: 4.5, werte: [["Durchmesser", "4879 km"], ["Ein Jahr", "88 Erdtage"], ["Ein Sonnentag", "176 Erdtage"], ["Temperatur", "−180 bis 430 °C"], ["Monde", "keine"]],
      text: "Der kleinste und schnellste Planet. Er hat keine Lufthülle, die Wärme hält. Deshalb liegen zwischen Tag und Nacht 600 Grad.",
      luftText: "Keine Luft. Der Himmel ist auch am Tag schwarz." },
    venus: { farbe: "#e8cf9a", px: 6, luft: ["#f3e2b0", 0.55, 0.03], gas: 1, werte: [["Durchmesser", "12 104 km"], ["Ein Jahr", "225 Erdtage"], ["Ein Sonnentag", "117 Erdtage"], ["Temperatur", "465 °C"], ["Luftdruck", "92-mal Erde"], ["Monde", "keine"]],
      text: "Fast so groß wie die Erde und ständig in Wolken aus Schwefelsäure gehüllt. Du siehst hier die Wolkendecke. Darunter ist es heißer als auf dem Merkur. Die Venus dreht sich rückwärts.",
      luftText: "Du fliegst über der Wolkendecke. Am Boden, 60 km tiefer, drückt die Luft wie das Meer in 900 m Tiefe." },
    erde: { farbe: "#7fb2ff", px: 6.5, luft: ["#6fa8ff", 0.9, 0.025], werte: [["Durchmesser", "12 742 km"], ["Ein Jahr", "365,25 Tage"], ["Ein Tag", "24 Stunden"], ["Temperatur", "im Mittel 15 °C"], ["Monde", "1"]],
      text: "Hier bist du gerade. Die Grenze zwischen Tag und Nacht liegt in diesem Moment genau dort, wo du sie im Bild siehst.",
      luftText: "Die dünne blaue Schicht am Horizont ist alle Luft, die es gibt.", mehr: ["alltag/erde-rast.html", "Mehr dazu: Warum spüren wir nicht, dass die Erde rast?"] },
    mond: { farbe: "#cfcfcf", px: 4, werte: [["Durchmesser", "3475 km"], ["Ein Umlauf", "27,3 Tage"], ["Temperatur", "−170 bis 120 °C"]],
      text: "Der Mond zeigt der Erde immer dieselbe Seite. Seine Bahn ist keine saubere Ellipse, weil die Sonne ständig an ihm zerrt. Im Modell ist das mitgerechnet.",
      luftText: "Keine Luft. Der Himmel ist schwarz, und die Erde steht immer an derselben Stelle.", mehr: ["astrophysik/mond-sonne.html", "Mehr dazu: Warum passt der Mond genau vor die Sonne?"] },
    mars: { farbe: "#e0835a", px: 5.5, luft: ["#e0a070", 0.3, 0.02], werte: [["Durchmesser", "6779 km"], ["Ein Jahr", "687 Erdtage"], ["Ein Tag", "24 h 40 min"], ["Temperatur", "−140 bis 20 °C"], ["Monde", "2"]],
      text: "Halb so groß wie die Erde, kalt und trocken. Rost im Staub färbt ihn rot. Die dunklen Flächen sind Gestein, das der Wind freigefegt hat.",
      luftText: "Die Luft ist hundertmal dünner als auf der Erde. Staub färbt den Himmel am Tag gelbbraun." },
    jupiter: { farbe: "#e3c39a", px: 8.5, luft: ["#f0d8b0", 0.25, 0.012], gas: 1, werte: [["Durchmesser", "139 800 km"], ["Ein Jahr", "11,9 Erdjahre"], ["Ein Tag", "9 h 56 min"], ["Wolkendecke", "−110 °C"], ["Monde", "über 90"]],
      text: "Der größte Planet, mehr als doppelt so schwer wie alle anderen zusammen. Ein Tag dauert keine zehn Stunden. Deshalb ist er an den Polen sichtbar abgeplattet.",
      luftText: "Jupiter hat keinen festen Boden. Du fliegst über Wolken aus Ammoniak-Eis." },
    io: { farbe: "#e8d27a", px: 3.5, eigen: ["#d9c26a", "#b08a3a"], werte: [["Durchmesser", "3643 km"], ["Ein Umlauf", "1,77 Tage"], ["Temperatur", "−130 °C"]],
      text: "Der Körper mit den meisten aktiven Vulkanen im Sonnensystem. Jupiter knetet ihn bei jedem Umlauf durch, und das heizt sein Inneres. Eine Karte gibt es hier nicht, nur die echte mittlere Farbe.",
      luftText: "Fast keine Luft. Jupiter füllt ein Stück Himmel, das 36-mal so breit ist wie unser Mond.", mehr: ["astrophysik/eis-ozeane.html", "Mehr dazu: Ozeane unter dem Eis"] },
    europa: { farbe: "#e6dccb", px: 3.5, eigen: ["#d8cdb8", "#a88f70"], werte: [["Durchmesser", "3122 km"], ["Ein Umlauf", "3,55 Tage"], ["Temperatur", "−160 °C"]],
      text: "Unter einem Panzer aus Eis liegt ein Ozean mit mehr Wasser als in allen Meeren der Erde. Eine Karte gibt es hier nicht, nur die echte mittlere Farbe.",
      luftText: "Keine Luft, die den Namen verdient. Der Boden ist blankes Wassereis.", mehr: ["astrophysik/eis-ozeane.html", "Mehr dazu: Ozeane unter dem Eis"] },
    ganymed: { farbe: "#b8ab9c", px: 3.5, eigen: ["#a89c8e", "#6f665c"], werte: [["Durchmesser", "5268 km"], ["Ein Umlauf", "7,15 Tage"], ["Temperatur", "−160 °C"]],
      text: "Der größte Mond des Sonnensystems, größer als der Merkur. Eine Karte gibt es hier nicht, nur die echte mittlere Farbe.",
      luftText: "Keine Luft. Der Boden besteht aus Eis und dunklem Gestein.", mehr: ["astrophysik/eis-ozeane.html", "Mehr dazu: Ozeane unter dem Eis"] },
    kallisto: { farbe: "#8f8478", px: 3.5, eigen: ["#857a6e", "#4e463f"], werte: [["Durchmesser", "4821 km"], ["Ein Umlauf", "16,7 Tage"], ["Temperatur", "−140 °C"]],
      text: "Die älteste Oberfläche, die wir kennen: Krater an Krater, seit vier Milliarden Jahren kaum verändert. Eine Karte gibt es hier nicht, nur die echte mittlere Farbe.",
      luftText: "Keine Luft. Dunkles Eis voller Krater bis zum Horizont." },
    saturn: { farbe: "#e6d3a3", px: 8, luft: ["#f2e2b8", 0.22, 0.012], gas: 1, ring: [1.11, 2.35], werte: [["Durchmesser", "116 500 km"], ["Ein Jahr", "29,5 Erdjahre"], ["Ein Tag", "10 h 33 min"], ["Wolkendecke", "−140 °C"], ["Monde", "über 270"]],
      text: "Die Ringe bestehen aus Brocken von Wassereis, vom Staubkorn bis zur Größe eines Hauses. Sie sind 280 000 km breit und meist nur einige zehn Meter dick. Achte auf den Schatten, den Saturn auf seine Ringe wirft.",
      luftText: "Saturn hat keinen festen Boden. Über dir spannen sich die Ringe quer über den Himmel." },
    uranus: { farbe: "#a8e0e6", px: 6.5, luft: ["#b8f0f4", 0.25, 0.012], gas: 1, werte: [["Durchmesser", "50 700 km"], ["Ein Jahr", "84 Erdjahre"], ["Ein Tag", "17 h 14 min"], ["Wolkendecke", "−197 °C"], ["Monde", "rund 30"]],
      text: "Ein Eisriese, der auf der Seite liegt: Seine Achse ist um 98 Grad gekippt. Er rollt auf seiner Bahn wie eine Kugel.",
      luftText: "Kein fester Boden. Die Sonne ist hier nur noch ein sehr heller Stern." },
    neptun: { farbe: "#6f8cff", px: 6.5, luft: ["#8fa8ff", 0.3, 0.012], gas: 1, werte: [["Durchmesser", "49 200 km"], ["Ein Jahr", "165 Erdjahre"], ["Ein Tag", "16 h 7 min"], ["Wolkendecke", "−201 °C"], ["Monde", "16"]],
      text: "Der äußerste Planet. Seit seiner Entdeckung 1846 hat er die Sonne erst ein einziges Mal umrundet. Hier wehen die schnellsten Winde des Sonnensystems, bis 2000 km/h.",
      luftText: "Kein fester Boden. Mittags ist es hier so hell wie bei uns in tiefer Dämmerung." }
  };
  /* Zwergplaneten, Halley und die Raumsonden */
  // Geprüft 2026-12-30 (dabei berichtigt): Die Steckbrief-Texte in ANZEIGE2 und MOND_INFO sind nicht einzeln nachgeschlagen.
  var ANZEIGE2 = {
    ceres: { farbe: "#b3ada4", px: 4, eigen: ["#9a948c", "#5f5b56"], werte: [["Durchmesser", "939 km"], ["Ein Jahr", "4,6 Erdjahre"], ["Ein Tag", "9 h 4 min"], ["Temperatur", "−105 °C"], ["Monde", "keine"]],
      text: "Der größte Körper im Asteroidengürtel und der einzige Zwergplanet im inneren Sonnensystem. In einem seiner Krater leuchten helle Flecken aus Salz. Die Sonde Dawn hat Ceres von 2015 bis 2018 umkreist.",
      luftText: "Keine Luft. Die Sonne ist hier weniger als halb so breit wie von der Erde aus." },
    pluto: { farbe: "#dcc3a2", px: 4.5, eigen: ["#dcc6a8", "#8c6a4e"], luft: ["#9db8e8", 0.14, 0.03], werte: [["Durchmesser", "2377 km"], ["Ein Jahr", "248 Erdjahre"], ["Ein Tag", "6,4 Erdtage"], ["Temperatur", "−230 °C"], ["Monde", "5"]],
      text: "Bis 2006 galt Pluto als neunter Planet. Er und sein Mond Charon zeigen einander immer dieselbe Seite. 2015 flog die Sonde New Horizons vorbei und fand Gletscher aus gefrorenem Stickstoff. Eine Karte gibt es hier nicht, nur die echte mittlere Farbe.",
      luftText: "Ein Hauch von Stickstoff. Mittags ist es hier so hell wie bei uns kurz nach Sonnenuntergang." },
    haumea: { farbe: "#d6d6d8", px: 3.5, eigen: ["#d2d2d4", "#9a9a9e"], werte: [["Größe", "2100 × 1700 × 1100 km"], ["Ein Jahr", "284 Erdjahre"], ["Ein Tag", "3,9 Stunden"], ["Monde", "2 (hier nicht gezeigt)"]],
      text: "Haumea dreht sich in knapp vier Stunden einmal um sich selbst. Das zieht sie in die Länge wie ein Ei. Sie hat zwei Monde und einen Ring. Im Modell ist sie nur als abgeflachte Kugel gezeichnet.",
      luftText: "Keine Luft. Der Boden ist fast reines Wassereis." },
    makemake: { farbe: "#d9a98c", px: 3.5, eigen: ["#d2a488", "#9a6a52"], werte: [["Durchmesser", "rund 1430 km"], ["Ein Jahr", "306 Erdjahre"], ["Ein Tag", "22,8 Stunden"], ["Monde", "1 (hier nicht gezeigt)"]],
      text: "Ein rötlicher Eiskörper im Kuipergürtel, entdeckt 2005 kurz nach Ostern. Daher der Name: Makemake ist der Schöpfergott der Osterinsel.",
      luftText: "Keine Luft. Am Boden liegt gefrorenes Methan." },
    eris: { farbe: "#e2e0dc", px: 3.5, eigen: ["#e0deda", "#aaa8a4"], werte: [["Durchmesser", "2326 km"], ["Ein Jahr", "559 Erdjahre"], ["Temperatur", "−240 °C"], ["Monde", "1 (hier nicht gezeigt)"]],
      text: "Fast genauso groß wie Pluto, aber schwerer. Ihre Entdeckung 2005 löste den Streit aus, an dessen Ende Pluto kein Planet mehr war. Eris ist zurzeit mehr als doppelt so weit von der Sonne entfernt wie Pluto.",
      luftText: "Keine Luft. Die Sonne ist hier nur ein heller Stern unter vielen." },
    halley: { farbe: "#bfe6ff", px: 3.5, eigen: ["#4a4640", "#2a2826"], knubbel: 0.5, werte: [["Größe", "15 × 8 km"], ["Ein Umlauf", "75 bis 76 Jahre"], ["Zuletzt bei der Sonne", "Februar 1986"], ["Das nächste Mal", "Juli 2061"]],
      text: "Der berühmteste Komet: ein dunkler Brocken aus Eis und Staub. Kommt er der Sonne nahe, verdampft das Eis, und er bekommt einen Schweif, der immer von der Sonne weg zeigt. Halley läuft rückwärts, also gegen die Planeten.",
      luftText: "Keine Luft. Der Boden ist schwärzer als Kohle." },
    voyager1: { farbe: "#8ff0e0", px: 4.2, modell: "voyager", werte: [["Start", "5. September 1977"], ["Masse", "722 kg"], ["Strom", "Plutonium-Batterien"], ["Jupiter", "5. März 1979"], ["Saturn", "12. November 1980"]],
      text: "Das am weitesten entfernte Ding, das Menschen je gebaut haben. Voyager 1 hat 2012 als erste Sonde den Raum zwischen den Sternen erreicht. An Bord ist eine goldene Schallplatte mit Grüßen und Musik von der Erde. Die Antenne zeigt immer nach Hause.",
      etappen: [["1979-03-05T12:05Z", "Jupiter, 1979"], ["1980-11-12T23:46Z", "Saturn, 1980"], ["1990-02-14T04:48Z", "Foto „Blassblauer Punkt“, 1990"], ["2012-08-25T00:00Z", "Raum zwischen den Sternen, 2012"]] },
    voyager2: { farbe: "#8ff0e0", px: 4.2, modell: "voyager", werte: [["Start", "20. August 1977"], ["Masse", "722 kg"], ["Jupiter", "9. Juli 1979"], ["Saturn", "26. August 1981"], ["Uranus", "24. Januar 1986"], ["Neptun", "25. August 1989"]],
      text: "Die einzige Sonde, die alle vier großen Planeten besucht hat. Fast alles, was wir aus der Nähe über Uranus und Neptun wissen, stammt von ihrem Vorbeiflug. Seit 2018 ist auch sie im Raum zwischen den Sternen.",
      etappen: [["1979-07-09T22:29Z", "Jupiter, 1979"], ["1981-08-26T03:24Z", "Saturn, 1981"], ["1986-01-24T17:59Z", "Uranus, 1986"], ["1989-08-25T03:56Z", "Neptun, 1989"], ["2018-11-05T00:00Z", "Raum zwischen den Sternen, 2018"]] },
    pioneer10: { farbe: "#c8d8e8", px: 3.6, modell: "pioneer", stumm: "Januar 2003", werte: [["Start", "3. März 1972"], ["Masse", "258 kg"], ["Jupiter", "4. Dezember 1973"], ["Letztes Signal", "Januar 2003"]],
      text: "Die erste Sonde, die den Asteroidengürtel durchquert und Jupiter aus der Nähe gesehen hat. Seit 2003 ist sie stumm. Wo sie heute fliegt, weiß man nur aus der Rechnung. An Bord ist eine Plakette mit einer Zeichnung von zwei Menschen.",
      etappen: [["1973-12-04T02:26Z", "Jupiter, 1973"]] },
    pioneer11: { farbe: "#c8d8e8", px: 3.6, modell: "pioneer", stumm: "November 1995", werte: [["Start", "6. April 1973"], ["Masse", "259 kg"], ["Jupiter", "3. Dezember 1974"], ["Saturn", "1. September 1979"], ["Letztes Signal", "November 1995"]],
      text: "Die erste Sonde am Saturn. Sie flog 1979 knapp außen an den Ringen vorbei und zeigte, dass eine Sonde das übersteht. Erst danach durften die Voyager-Sonden denselben Weg nehmen. Seit 1995 ist sie stumm.",
      etappen: [["1974-12-03T05:22Z", "Jupiter, 1974"], ["1979-09-01T16:31Z", "Saturn, 1979"]] },
    newhorizons: { farbe: "#ffe3a0", px: 3.8, modell: "horizons", werte: [["Start", "19. Januar 2006"], ["Masse", "478 kg"], ["Jupiter", "28. Februar 2007"], ["Pluto", "14. Juli 2015"], ["Arrokoth", "1. Januar 2019"]],
      text: "Beim Start die schnellste Sonde aller Zeiten: Nach neun Stunden hatte sie die Bahn des Mondes gekreuzt. 2015 flog sie in 12 500 km Abstand an Pluto vorbei und zeigte zum ersten Mal seine Oberfläche. Sie funkt noch.",
      etappen: [["2007-02-28T05:43Z", "Jupiter, 2007"], ["2015-07-14T11:49Z", "Pluto, 2015"], ["2019-01-01T05:33Z", "Arrokoth, 2019"]] }
  };
  Object.keys(ANZEIGE2).forEach(function (id) { ANZEIGE[id] = ANZEIGE2[id]; });

  /* Monde, zu denen es mehr zu sagen gibt: Farben [hell, dunkel] und ein Text.
     Alle anderen bekommen einen Text aus ihrer Bahn (anzeigeMond). */
  var EIS = "astrophysik/eis-ozeane.html", EIS_TEXT = "Mehr dazu: Ozeane unter dem Eis";
  var MOND_INFO = {
    phobos: { f: ["#8a7868", "#4e443a"], knubbel: 0.35, t: "Der größere der beiden Marsmonde, ein Brocken von der Form einer Kartoffel. Er umrundet den Mars schneller, als der sich dreht. Vom Boden aus geht Phobos deshalb im Westen auf. Jedes Jahrhundert sinkt er knapp zwei Meter tiefer und wird in einigen zehn Millionen Jahren zerbrechen." },
    deimos: { f: ["#9a8a78", "#5c5246"], knubbel: 0.3, t: "Der kleinere Marsmond, nur 12 km breit. Vom Mars aus sieht er aus wie ein heller Stern, der zweieinhalb Tage braucht, um einmal über den Himmel zu ziehen." },
    amalthea: { f: ["#b06a4a", "#6e4030"], knubbel: 0.3, t: "Der röteste Körper im Sonnensystem. Die Farbe stammt von Schwefel, den die Vulkane des Nachbarmonds Io ins All schleudern." },
    thebe: { f: ["#9a8478", "#5c5048"], knubbel: 0.25, t: "Ein kleiner innerer Mond des Jupiter. Staub, den Einschläge aus ihm herausschlagen, bildet einen der dünnen Ringe des Planeten." },
    himalia: { f: ["#8a847c", "#55504a"], knubbel: 0.15, t: "Der größte der äußeren Jupitermonde. Er braucht 250 Tage für einen Umlauf und führt eine ganze Familie kleinerer Brocken an, die wohl Bruchstücke desselben Körpers sind." },
    valetudo: { t: "Ein Geisterfahrer: Valetudo läuft vorwärts um Jupiter, aber mitten zwischen Monden, die rückwärts laufen. Irgendwann wird es dort wohl einen Zusammenstoß geben." },
    mimas: { f: ["#cfcfcf", "#8c8c8c"], t: "Ein riesiger Krater nimmt ein Drittel seiner Breite ein. Damit sieht Mimas aus wie der Todesstern aus Star Wars, obwohl der Film drei Jahre vor dem ersten Foto entstand. Seine Schwerkraft hält die große Lücke in den Ringen des Saturn frei." },
    enceladus: { f: ["#f6f8fa", "#cdd6de"], t: "Der weißeste Körper des Sonnensystems. Am Südpol schießen Fontänen aus Wasserdampf und Eis ins All. Sie kommen aus einem salzigen Ozean unter dem Eis und speisen einen eigenen Ring um den Saturn.", mehr: [EIS, EIS_TEXT] },
    tethys: { f: ["#dcdcdc", "#a2a2a2"], t: "Eine Kugel aus fast reinem Wassereis. Eine Schlucht zieht sich um drei Viertel des ganzen Mondes." },
    dione: { f: ["#cfcfcf", "#909090"], t: "Ein Eismond mit hellen Streifen. Es sind Klippen aus Eis, hunderte Meter hoch." },
    rhea: { f: ["#cccac6", "#8e8c88"], t: "Der zweitgrößte Mond des Saturn. Er besteht zu drei Vierteln aus Wassereis, das bei −180 °C so hart ist wie Gestein." },
    titan: { f: ["#e0a040", "#c08430"], luft: ["#e8a850", 0.75, 0.07], gas: 1, weich: 1, t: "Der einzige Mond mit einer dichten Lufthülle. Am Boden ist der Luftdruck anderthalbmal so hoch wie auf der Erde. Es regnet Methan, und es gibt Flüsse und Seen daraus. Du siehst hier den orangefarbenen Dunst, der alles verhüllt. 2005 ist dort die Sonde Huygens gelandet.",
      luftText: "Du fliegst über dem Dunst. Am Boden könntest du dir bei der schwachen Schwerkraft und der dichten Luft Flügel umschnallen und fliegen." },
    hyperion: { f: ["#c0aa8c", "#7c6a52"], knubbel: 0.4, t: "Sieht aus wie ein Schwamm und taumelt regellos durchs All. Hyperion hat keinen festen Tag: Wie er sich morgen dreht, lässt sich nicht vorhersagen." },
    iapetus: { f: ["#dcd6c8", "#3a2e26"], zwei: 1, t: "Ein Mond mit zwei Gesichtern: Die Seite, die in Flugrichtung zeigt, ist schwarz wie Kohle, die Rückseite hell wie Schnee. Dunkler Staub von weiter außen sammelt sich auf der Vorderseite." },
    phoebe: { f: ["#5c564e", "#34302c"], knubbel: 0.15, t: "Ein dunkler Brocken, der rückwärts um den Saturn läuft. Phoebe stammt wohl aus dem Kuipergürtel und wurde eingefangen. Ihr Staub färbt die Vorderseite von Iapetus schwarz." },
    janus: { knubbel: 0.25, t: "Janus und Epimetheus teilen sich fast dieselbe Bahn. Alle vier Jahre holt der innere den äußeren ein. Statt zusammenzustoßen, tauschen die beiden dann die Plätze." },
    epimetheus: { knubbel: 0.3, t: "Epimetheus und Janus teilen sich fast dieselbe Bahn. Alle vier Jahre holt der innere den äußeren ein. Statt zusammenzustoßen, tauschen die beiden dann die Plätze." },
    pan: { knubbel: 0.3, t: "Pan läuft mitten in den Ringen und hält dort eine 325 km breite Lücke frei. Am Äquator hat er einen Wulst aus Ringstaub, deshalb sieht er aus wie eine Ravioli." },
    daphnis: { knubbel: 0.3, t: "Nur 8 km groß, aber gut zu finden: Daphnis läuft in einer schmalen Lücke der Ringe und wirft an deren Rändern Wellen auf." },
    prometheus: { knubbel: 0.4, t: "Ein Hirtenmond: Prometheus läuft knapp innerhalb des schmalen F-Rings und zieht bei jedem Umlauf Strähnen aus ihm heraus." },
    pandora: { knubbel: 0.35, t: "Läuft knapp außerhalb des schmalen F-Rings. Zusammen mit Prometheus auf der Innenseite hält sie den Ring in Form." },
    miranda: { f: ["#bcbcbc", "#7c7c7c"], t: "Sieht aus wie aus Bruchstücken zusammengesetzt. Auf Miranda steht die höchste Klippe des Sonnensystems: 20 km fällt die Wand ab. Ein Sturz von dort oben würde zwölf Minuten dauern." },
    ariel: { f: ["#c8c8c8", "#8a8a8a"], t: "Der hellste Mond des Uranus, durchzogen von tiefen Gräben." },
    umbriel: { f: ["#6e6e70", "#444446"], t: "Der dunkelste der großen Uranusmonde. Warum er so viel dunkler ist als seine Nachbarn, weiß niemand." },
    titania: { f: ["#b4aea8", "#78726c"], t: "Der größte Mond des Uranus. Entdeckt hat ihn 1787 Wilhelm Herschel, sechs Jahre nach dem Planeten selbst." },
    oberon: { f: ["#a89c96", "#665c58"], t: "Der äußerste große Mond des Uranus. Die Monde des Uranus heißen nach Figuren von Shakespeare und Alexander Pope." },
    puck: { knubbel: 0.15, t: "Der größte der kleinen inneren Monde des Uranus. Voyager 2 hat ihn 1985 entdeckt, wenige Wochen vor dem Vorbeiflug." },
    triton: { f: ["#dccdc4", "#a8928a"], luft: ["#c8d4e8", 0.06, 0.02], t: "Der einzige große Mond, der rückwärts läuft, also gegen die Drehung seines Planeten. Triton war wohl einmal ein Zwergplanet wie Pluto, den Neptun eingefangen hat. Trotz −235 °C stoßen Geysire dunklen Staub 8 km hoch.", mehr: [EIS, EIS_TEXT] },
    nereid: { t: "Kaum ein Mond hat eine so gestreckte Bahn: Nereid kommt Neptun bis auf 1,4 Millionen km nahe und entfernt sich dann auf fast 10 Millionen km." },
    proteus: { knubbel: 0.12, t: "Etwa so groß, wie ein Körper sein kann, ohne dass ihn die eigene Schwerkraft zur Kugel formt. Proteus ist dunkel wie Ruß." },
    charon: { f: ["#aaa49c", "#6e5a54"], t: "Halb so breit wie Pluto. Die beiden kreisen um einen Punkt zwischen sich und zeigen einander immer dieselbe Seite. Von Pluto aus steht Charon deshalb unbeweglich am Himmel." },
    nix: { knubbel: 0.35, t: "Ein kleiner Eisbrocken, der um Pluto und Charon taumelt." },
    hydra: { knubbel: 0.35, t: "Der äußerste Mond des Pluto. Er dreht sich bei jedem Umlauf 89-mal um sich selbst." },
    styx: { knubbel: 0.4, t: "Der kleinste Mond des Pluto, entdeckt 2012 bei der Suche nach Gefahren für die Sonde New Horizons." },
    kerberos: { knubbel: 0.4, t: "Ein winziger Mond des Pluto, benannt nach dem Höllenhund der griechischen Sage." }
  };
  var MOND_FARBEN = { mars: ["#8a7a6a", "#50463c"], jupiter: ["#857c72", "#4c463f"], saturn: ["#c2beb6", "#827e78"], uranus: ["#96969a", "#5e5e62"], neptun: ["#8e9096", "#585a60"], pluto: ["#b4b0aa", "#7e7a74"] };
  var GRUPPEN = { gross: "Große Monde", innen: "Kleine innere Monde", vor: "Äußere Monde, vorwärts", rueck: "Äußere Monde, rückwärts" };
  function anzeigeMond(k) {
    var info = MOND_INFO[k.id] || {}, planet = P.NACH_ID[k.um].name, f = info.f || MOND_FARBEN[k.um] || ["#aaa", "#666"];
    if (!info.f && (k.gruppe === "vor" || k.gruppe === "rueck")) f = ["#7c746c", "#48423c"];
    var text = info.t;
    if (!text) {
      text = k.gruppe === "innen" || k.gruppe === "gross" ? "Ein kleiner innerer Mond des " + planet + ". Er läuft nah am Planeten auf einer fast runden Bahn über dem Äquator." :
        "Ein kleiner äußerer Mond des " + planet + ". Seine Bahn ist weit, schief und gestreckt. Vermutlich war er einmal ein eigener Brocken, den " + planet + " eingefangen hat." +
        (k.gruppe === "rueck" ? " Er läuft rückwärts, also gegen die Drehung des Planeten." : "");
    }
    var d = 2 * k.r, werte = [["Durchmesser", k.geschaetzt ? "wenige Kilometer" : d >= 100 ? zahl(d) + " km" : "rund " + zahl(d, d < 10 ? 1 : 0) + " km"],
      ["Ein Umlauf", k.tage < 3 ? zahl(k.tage * 24, 1) + " Stunden" : k.tage < 800 ? zahl(k.tage, k.tage < 100 ? 1 : 0) + " Tage" : zahl(k.tage / 365.25, 1) + " Jahre"]];
    if (k.jahr) werte.push(["Entdeckt", String(k.jahr)]);
    return { farbe: f[0], px: k.r >= 150 ? 3.5 : k.r >= 40 ? 2.8 : 2.1, eigen: f, werte: werte, text: text, mehr: info.mehr, luft: info.luft, gas: info.gas, zwei: info.zwei,
      knubbel: info.knubbel !== undefined ? info.knubbel : k.r < 100 ? 0.3 : 0, luftText: info.luftText || "Keine Luft. " + planet + " steht groß am schwarzen Himmel." };
  }
  /* Zeitraffer: Sekunden der Modellzeit je echter Sekunde */
  var TEMPI = [[1, "Echtzeit"], [60, "1 Minute je Sekunde"], [600, "10 Minuten je Sekunde"], [3600, "1 Stunde je Sekunde"],
    [21600, "6 Stunden je Sekunde"], [86400, "1 Tag je Sekunde"], [604800, "1 Woche je Sekunde"], [2629800, "1 Monat je Sekunde"], [31557600, "1 Jahr je Sekunde"]];
  /* Rundflug: Ziel, Höhe über der Oberfläche in Radien, ein Satz */
  var TOUR = [
    ["sonne", 900, "Das innere Sonnensystem, so wie es in diesem Moment aussieht. Jeder Punkt steht dort, wo der Planet gerade wirklich ist."],
    ["sonne", 4, "Die Sonne. Sie ist 109-mal so breit wie die Erde."],
    ["erde", 3.2, "Die Erde, gerade jetzt. Links oder rechts siehst du, wo es Nacht ist."],
    ["mond", 3.5, "Der Mond, 384 000 km von der Erde entfernt. Dazwischen hätten alle anderen Planeten nebeneinander Platz."],
    ["mars", 3.2, "Der Mars. Mit dem Knopf „Zur Oberfläche“ kannst du später im Tiefflug über ihn hinwegziehen."],
    ["jupiter", 5, "Jupiter mit seinen vier großen Monden. Schon Galilei hat sie 1610 im Fernrohr kreisen sehen."],
    ["jupiter", 420, "Aus der Ferne siehst du alle Monde des Jupiter. Die äußeren laufen auf schiefen Bahnen, viele von ihnen rückwärts."],
    ["saturn", 5.5, "Saturn. Der dunkle Streifen auf den Ringen ist sein eigener Schatten."],
    ["titan", 3.2, "Titan, der größte Mond des Saturn. Er ist der einzige Mond mit einer dichten Lufthülle."],
    ["sonne", 14000, "Das ganze Sonnensystem bis zum Neptun. Die Planeten selbst sind bei diesem Maßstab viel kleiner als ein Bildpunkt."],
    ["voyager1", 4, "Voyager 1, seit 1977 unterwegs. Ihr Funksignal braucht fast einen Tag bis zur Erde. Die Antenne zeigt immer nach Hause."],
    ["sonne", 62000, "Fünf Sonden verlassen das Sonnensystem. Die Linien sind ihre echten Flugbahnen, die Knicke stammen vom Schwung an den Planeten."]];

  /* =====================================================================
     2. MATERIALIEN
     ===================================================================== */
  /* Schatten anderer Körper (Finsternisse): bis zu vier Kugeln, jede als
     vec4 (Mitte, Radius). Halbschatten über die scheinbare Größe der Sonne. */
  var GLSL_SCHATTEN = [
    "uniform vec4 uSchatten[4]; uniform float uSonneWinkel;",
    "float fremdSchatten(vec3 p, vec3 s) {",
    "  float hell = 1.0;",
    "  for (int k = 0; k < 4; k++) {",
    "    float r = uSchatten[k].w; if (r <= 0.0) continue;",
    "    vec3 c = uSchatten[k].xyz - p; float t = dot(c, s); if (t <= 0.0) continue;",
    "    float d = length(c - t * s), halb = t * uSonneWinkel;",
    "    hell *= mix(clamp(1.0 - (r * r) / max(halb * halb, 1e-9), 0.0, 1.0), 1.0, smoothstep(r - halb, r + halb, d));",
    "  }",
    "  return hell;",
    "}"].join("\n");
  /* uKnubbel > 0: Der Körper ist keine Kugel, sondern ein Brocken. Jede Ecke
     wird nach einem Rauschen verschoben; die Flächenrichtung (für das Licht)
     kommt aus zwei Nachbarpunkten. */
  var KUGEL_VS = [
    U.GLSL_RAUSCHEN,
    "uniform float uPlatt; uniform float uKnubbel; uniform float uSaat;",
    "varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec3 vO;",
    "vec3 form(vec3 q) {",
    "  float f = (fbm(q * 1.1 + uSaat) - 0.5) * 1.6 + (fbm(q * 3.7 + uSaat) - 0.5) * 0.45;",
    "  q *= 1.0 + uKnubbel * f; q.y *= 1.0 - uPlatt; return q;",
    "}",
    "void main() {",
    "  vUv = uv; vO = position;",
    "  vec3 p = position; p.y *= 1.0 - uPlatt;",
    "  vec3 n = normal; n.y /= 1.0 - uPlatt;",
    "  if (uKnubbel > 0.0) {",
    "    vec3 t1 = normalize(cross(position, vec3(0.31, 0.87, 0.38))), t2 = cross(position, t1);",
    "    p = form(position);",
    "    n = cross(form(normalize(position + t1 * 0.03)) - p, form(normalize(position + t2 * 0.03)) - p);",
    "    if (dot(n, position) < 0.0) n = -n;",
    "  }",
    "  vec4 w = modelMatrix * vec4(p, 1.0);",
    "  vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);",
    "  gl_Position = projectionMatrix * viewMatrix * w;",
    "  gl_Position.z = min(gl_Position.z, gl_Position.w);",            // sehr ferne Körper: Rundung darf sie nicht hinter die ferne Grenze schieben
    "}"].join("\n");
  var KUGEL_FS = [
    U.GLSL_RAUSCHEN, GLSL_SCHATTEN,
    "uniform sampler2D uKarte; uniform float uMitKarte; uniform vec3 uFarbeA; uniform vec3 uFarbeB;",
    "uniform vec3 uSonneObj; uniform float uRelief; uniform float uSicht;",
    "uniform float uSaat; uniform float uZwei; uniform float uKrater;",
    "float gelaende(vec3 q) { return fbm(q * 90.0) * 0.5 + fbm(q * 1100.0) * 0.5; }",
    /* Krater (für Körper ohne Karte, erfunden): in jeder Zelle eines Würfelgitters höchstens einer.
       Rückgabe: > 0 dunkler Boden, < 0 heller Rand */
    "float krater(vec3 q) {",
    "  vec3 z = floor(q), m = z + 0.5 + (vec3(u_hash(z), u_hash(z + 3.1), u_hash(z + 7.7)) - 0.5) * 0.4;",
    "  float r = 0.12 + 0.2 * u_hash(z + 1.3), d = length(q - m) / r;",
    "  return u_hash(z + 5.5) < 0.55 ? smoothstep(1.0, 0.7, d) * 0.6 - smoothstep(0.25, 0.0, abs(d - 1.0)) * 0.35 : 0.0;",
    "}",
    "uniform vec3 uSonne; uniform vec3 uLuft; uniform float uLuftS; uniform float uNah; uniform float uGas; uniform float uWeich;",
    "uniform sampler2D uWolken; uniform float uWolkenS; uniform float uWolkenDreh;",
    "uniform sampler2D uRing; uniform float uRingS; uniform vec3 uPol; uniform vec2 uRingR; uniform vec3 uMitte; uniform float uR;",
    "varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec3 vO;",
    "void main() {",
    "  vec3 N = normalize(vN), V = normalize(cameraPosition - vW);",
    "  vec3 c = texture2D(uKarte, vUv).rgb;",
    "  if (uMitKarte < 0.5) {",                                  // Körper ohne Karte: zwei Farbtöne, grob gefleckt
    "    float f = fbm(vO * 3.0 + uSaat) * 0.6 + fbm(vO * 9.0 + uSaat) * 0.4;",
    "    f = mix(f, f * 0.5 + 0.75 - smoothstep(-0.4, 0.5, vO.z), uZwei);",       // Iapetus: Vorderseite (in Flugrichtung, +z) dunkel
    "    c = mix(uFarbeB, uFarbeA, smoothstep(0.3, 0.7, f));",
    "    if (uKrater > 0.0) c *= 1.0 - uKrater * (0.5 * krater(vO * 5.0 + uSaat) + 0.32 * krater(vO * 13.0 + uSaat) + 0.2 * krater(vO * 31.0 + uSaat));",
    "  }",
    /* Feinheiten im Tiefflug: Die Karte ist dafür zu grob, darum legt sich
       ein Rauschen darüber (bei Gasplaneten in Streifen entlang der Breite) */
    "  float nah = uNah * (1.0 - smoothstep(0.25 * uSicht, uSicht, length(cameraPosition - vW)));",     // in der Ferne flimmert das Muster nur
    "  if (nah > 0.01) {",
    "    vec3 q = mix(vO, vec3(vO.x, vO.y * 7.0, vO.z), uGas);",
    "    float f = gelaende(q);",
    "    c *= mix(1.0, 0.9 + 0.2 * f, nah);",
    /* fester Boden: Steigt das Gelände zur Sonne hin an, liegt der Hang im Schatten */
    "    if (uGas < 0.5) c *= mix(1.0, clamp(1.0 - (gelaende(vO + uSonneObj * 0.0003) - f) * uRelief, 0.72, 1.22), nah);",
    "  }",
    "  if (uWolkenS > 0.0) c = mix(c, vec3(1.0), texture2D(uWolken, vec2(vUv.x + uWolkenDreh, vUv.y)).r * uWolkenS);",
    "  float l = dot(N, uSonne);",
    "  float tag = mix(pow(clamp(l, 0.0, 1.0), 0.75), smoothstep(-0.1, 0.45, l), uWeich);",
    "  tag *= fremdSchatten(vW, uSonne);",
    "  if (uRingS > 0.0) {",                                      // Schatten der Ringe auf dem Planeten
    "    float ns = dot(uSonne, uPol);",
    "    float t = dot(uMitte - vW, uPol) / (abs(ns) < 1e-5 ? 1e-5 : ns);",
    "    if (t > 0.0) {",
    "      float rr = length(vW + t * uSonne - uMitte) / uR;",
    "      if (rr > uRingR.x && rr < uRingR.y) tag *= 1.0 - 0.8 * texture2D(uRing, vec2((rr - uRingR.x) / (uRingR.y - uRingR.x), 0.5)).a;",
    "    }",
    "  }",
    "  vec3 farbe = c * (0.012 + tag);",
    "  float rand = pow(1.0 - max(dot(N, V), 0.0), 2.5);",
    "  farbe += uLuft * uLuftS * rand * smoothstep(-0.15, 0.3, l);",
    "  gl_FragColor = vec4(farbe, 1.0);",
    "}"].join("\n");
  /* Lufthülle: eine etwas größere Kugel. Für jeden Bildpunkt wird gerechnet,
     wie lang der Sehstrahl durch die Luftschicht läuft (zwischen Hülle und
     Planet). Langer Weg = dichter Schleier. So leuchtet von außen der Rand,
     und im Tiefflug wird der Himmel zum Horizont hin hell. */
  var LUFT_FS = [
    "uniform vec3 uSonne; uniform vec3 uLuft; uniform float uLuftS; uniform float uDicke; uniform vec3 uMitte; uniform float uR;",
    "varying vec3 vW;",
    "void main() {",
    "  vec3 o = (cameraPosition - uMitte) / uR, d = normalize(vW - cameraPosition);",       // alles in Planetenradien
    "  float aussen = 1.0 + uDicke, b = dot(o, d), oo = dot(o, o);",
    "  float dS = b * b - (oo - aussen * aussen); if (dS <= 0.0) discard;",
    "  float t0 = max(-b - sqrt(dS), 0.0), t1 = -b + sqrt(dS);",
    "  float dP = b * b - (oo - 1.0);",
    "  if (dP > 0.0 && -b - sqrt(dP) > 0.0) t1 = min(t1, -b - sqrt(dP));",
    "  float weg = max(t1 - t0, 0.0) / uDicke;",
    "  vec3 mitte = normalize(o + d * (t0 + t1) * 0.5);",
    "  float tag = smoothstep(-0.3, 0.25, dot(mitte, uSonne));",
    "  float a = 1.0 - exp(-0.13 * uLuftS * weg);",
    "  gl_FragColor = vec4(uLuft * (0.25 + 0.75 * tag), a * (0.1 + 0.9 * tag));",
    "}"].join("\n");
  var SONNE_FS = [
    "uniform sampler2D uKarte; varying vec2 vUv; varying vec3 vN; varying vec3 vW;",
    "void main() {",
    "  float nv = max(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0);",
    "  vec3 c = texture2D(uKarte, vUv).rgb;",
    "  gl_FragColor = vec4(c * (0.75 + 0.75 * pow(nv, 0.45)) + vec3(0.25, 0.14, 0.03), 1.0);",       // am Rand dunkler, wie bei der echten Sonne
    "}"].join("\n");
  var RING_VS = [
    "varying vec3 vW; varying float vRad;",
    "void main() { vRad = length(position.xy); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; gl_Position.z = min(gl_Position.z, gl_Position.w); }"].join("\n");
  var RING_FS = [
    "uniform sampler2D uRing; uniform vec2 uRingR; uniform vec3 uSonne; uniform vec3 uPol; uniform vec3 uMitte; uniform float uR;",
    "varying vec3 vW; varying float vRad;",
    "void main() {",
    "  vec4 c = texture2D(uRing, vec2((vRad - uRingR.x) / (uRingR.y - uRingR.x), 0.5));",
    "  vec3 V = normalize(cameraPosition - vW);",
    "  float hell = 0.7 + 0.55 * abs(dot(uPol, uSonne));",
    "  if (dot(uPol, uSonne) * dot(uPol, V) < 0.0) hell *= 0.35;",        // Blick auf die Seite, die von der Sonne abgewandt ist
    "  vec3 m = uMitte - vW; float b = dot(m, uSonne);",                   // Schatten des Planeten auf den Ringen
    "  if (b > 0.0) hell *= 0.04 + 0.96 * smoothstep(uR * 0.975, uR * 1.01, sqrt(max(dot(m, m) - b * b, 0.0)));",
    "  gl_FragColor = vec4(c.rgb * hell, c.a);",
    "}"].join("\n");
  /* Marken und Sterne: Punkte fester Größe in Bildpunkten */
  var MARKE_VS = [
    "attribute vec3 aFarbe; attribute float aGroesse; attribute float aAlpha; uniform float uDpr;",
    "varying vec3 vFarbe; varying float vA;",
    "void main() { vFarbe = aFarbe; vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = min(gl_Position.z, gl_Position.w); gl_PointSize = aGroesse * uDpr; }"].join("\n");
  var MARKE_FS = [
    "varying vec3 vFarbe; varying float vA;",
    "void main() {",
    "  float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard;",
    "  float g = smoothstep(1.0, 0.55, r) * 0.35 + smoothstep(0.5, 0.25, r) * 0.65;",
    "  gl_FragColor = vec4(vFarbe, g * vA);",
    "}"].join("\n");
  var BAHN_VS = [
    "attribute float aAlpha; varying float vA;",
    "void main() { vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = min(gl_Position.z, gl_Position.w); }"].join("\n");
  var BAHN_FS = "uniform vec3 uFarbe; uniform float uAlpha; varying float vA; void main() { gl_FragColor = vec4(uFarbe, vA * uAlpha); }";

  /* =====================================================================
     3. KLEINE HELFER
     ===================================================================== */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function klemme(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function weich(t) { t = klemme(t, 0, 1); return t * t * (3 - 2 * t); }
  function zahl(x, stellen) { return x.toLocaleString("de-DE", { maximumFractionDigits: stellen || 0, minimumFractionDigits: stellen || 0 }); }
  function kmText(km) {
    if (km >= 1e9) return zahl(km / 1e9, 2) + " Mrd. km";
    if (km >= 1e6) return zahl(km / 1e6, km >= 1e8 ? 0 : 1) + " Mio. km";
    if (km < 10) return zahl(km, 1) + " km";
    if (km >= 100) return zahl(Math.round(km / (km >= 1e4 ? 100 : 1)) * (km >= 1e4 ? 100 : 1)) + " km";
    return zahl(km, 0) + " km";
  }
  function dauerText(sek) {
    if (sek < 90) return zahl(sek, sek < 10 ? 1 : 0) + " Sekunden";
    if (sek < 5400) return zahl(sek / 60, 1) + " Minuten";
    return zahl(sek / 3600, 1) + " Stunden";
  }
  /* Ekliptik (z nach Norden) → 3D-Szene (y nach oben) */
  function zuDrei(v, ziel) { return ziel.set(v[0], v[2], -v[1]); }

  /* =====================================================================
     4. START
     ===================================================================== */
  function start(buehne) {
    var huelle = buehne.querySelector(".uni-leinwand"), renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch (e) { buehne.classList.add("uni-fehler"); return; }
    buehne.classList.add("uni-bereit", "flug-buehne", "karte-buehne", "sys-buehne");
    var wenig = U.wenigBewegung, dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(U.farbe("himmel-all"), 1);
    renderer.autoClear = false;
    huelle.appendChild(renderer.domElement);
    var cv = renderer.domElement;
    cv.setAttribute("aria-hidden", "true");

    var rahmen = el("div", "flug-rahmen karte-rahmen sys-rahmen"), raster = el("div", "flug-raster");
    var links = el("div", "flug-links"), seite = el("div", "flug-seite");
    buehne.parentNode.insertBefore(rahmen, buehne);
    links.append(buehne); raster.append(links, seite); rahmen.append(raster);

    var szene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(FOV / RAD, 1, 1, 2e13);
    var lader = new THREE.TextureLoader();
    var BILDER = window.PLANETEN_BILDER || { klein: {}, gross: {} };
    function textur(adr, fertig) {
      var t = lader.load(adr, function () { neu(); if (fertig) fertig(t); });
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      t.wrapS = THREE.RepeatWrapping;
      return t;
    }
    var leer = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); leer.needsUpdate = true;
    var schwarz = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); schwarz.needsUpdate = true;
    var ringBild = BILDER.ring ? textur(BILDER.ring) : schwarz;
    ringBild.wrapS = THREE.ClampToEdgeWrapping;

    /* ----- Zustand ----- */
    var Z = {
      zeit: Date.now(), tempo: 0, live: true, laeuft: true, rueck: false,
      fokus: null, h: 1.3e8 * 6, az: -1.2, el: 0.75, flug: null,
      wahl: null, hover: null, bahnen: true, schwarm: true, spuren: true, namen: true, linien: false, wolken: true,
      tour: -1, tourZeit: 0, neu: true, sichtbar: true, letzte: 0
    };

    /* ----- Körper -----
       Jeder Körper bekommt einen Eintrag. Die Kugel selbst (mit Material,
       Lufthülle, Ringen) wird bei den vielen kleinen Monden erst gebaut,
       wenn man ihr nahe genug kommt (baueKugel). Sonden haben statt der
       Kugel ein kleines 3D-Modell (baueSonde). */
    var kugelGeo = new THREE.SphereGeometry(1, 128, 64), kugelGeoKlein = new THREE.SphereGeometry(1, 64, 32);
    var saat = 0;
    function baueKugel(b) {
      var k = b.k, a = b.a, mat;
      if (k.id === "sonne") {
        mat = new THREE.ShaderMaterial({ uniforms: { uKarte: { value: BILDER.klein.sonne ? textur(BILDER.klein.sonne) : leer }, uPlatt: { value: 0 }, uKnubbel: { value: 0 }, uSaat: { value: 0 } }, vertexShader: KUGEL_VS, fragmentShader: SONNE_FS });
      } else {
        mat = new THREE.ShaderMaterial({
          uniforms: {
            uKarte: { value: BILDER.klein[k.id] ? textur(BILDER.klein[k.id]) : leer }, uMitKarte: { value: BILDER.klein[k.id] ? 1 : 0 },
            uFarbeA: { value: new THREE.Color(a.eigen ? a.eigen[0] : a.farbe) }, uFarbeB: { value: new THREE.Color(a.eigen ? a.eigen[1] : a.farbe) },
            uSonne: { value: new THREE.Vector3(1, 0, 0) }, uSonneObj: { value: new THREE.Vector3(1, 0, 0) }, uRelief: { value: a.luft ? 1.3 : 2.2 }, uSicht: { value: 1 }, uLuft: { value: new THREE.Color(a.luft ? a.luft[0] : "#000") }, uLuftS: { value: a.luft ? a.luft[1] * 0.6 : 0 },
            uNah: { value: 0 }, uGas: { value: a.gas ? 1 : 0 }, uWeich: { value: a.luft && a.luft[1] > 0.1 ? 1 : 0 }, uPlatt: { value: k.platt },
            uKnubbel: { value: a.knubbel || 0 }, uSaat: { value: (saat += 7.31) }, uZwei: { value: a.zwei || 0 }, uKrater: { value: a.luft || a.gas || k.id === "halley" ? 0 : 1 },
            uWolken: { value: schwarz }, uWolkenS: { value: 0 }, uWolkenDreh: { value: 0 },
            uRing: { value: ringBild }, uRingS: { value: a.ring ? 1 : 0 }, uPol: { value: new THREE.Vector3(0, 1, 0) },
            uRingR: { value: new THREE.Vector2(a.ring ? a.ring[0] : 1, a.ring ? a.ring[1] : 2) }, uMitte: { value: new THREE.Vector3() }, uR: { value: k.r },
            uSchatten: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uSonneWinkel: { value: 0.0046 }
          }, vertexShader: KUGEL_VS, fragmentShader: KUGEL_FS
        });
      }
      b.mat = mat;
      b.kugel = new THREE.Mesh(b.klein ? kugelGeoKlein : kugelGeo, mat);
      b.kugel.frustumCulled = false;
      szene.add(b.kugel);
      if (a.luft) {
        b.luftMat = new THREE.ShaderMaterial({
          uniforms: { uSonne: mat.uniforms.uSonne, uLuft: mat.uniforms.uLuft, uLuftS: { value: a.luft[1] }, uDicke: { value: a.luft[2] }, uMitte: mat.uniforms.uMitte, uR: mat.uniforms.uR, uPlatt: { value: k.platt }, uKnubbel: { value: 0 }, uSaat: { value: 0 } },
          vertexShader: KUGEL_VS, fragmentShader: LUFT_FS, side: THREE.BackSide, transparent: true, depthWrite: false });
        b.luft = new THREE.Mesh(kugelGeo, b.luftMat);
        b.luft.scale.setScalar(1 + a.luft[2]);
        b.luft.frustumCulled = false; b.luft.renderOrder = 3;
        b.kugel.add(b.luft);
      }
      if (a.ring) {
        b.ringMat = new THREE.ShaderMaterial({
          uniforms: { uRing: { value: ringBild }, uRingR: mat.uniforms.uRingR, uSonne: mat.uniforms.uSonne, uPol: mat.uniforms.uPol, uMitte: mat.uniforms.uMitte, uR: mat.uniforms.uR },
          vertexShader: RING_VS, fragmentShader: RING_FS, side: THREE.DoubleSide, transparent: true, depthWrite: false });
        b.ring = new THREE.Mesh(new THREE.RingGeometry(a.ring[0], a.ring[1], 180, 1), b.ringMat);
        b.ring.rotation.x = -Math.PI / 2;                       // in die Äquatorebene legen (Pol der Kugel = y)
        b.ring.frustumCulled = false; b.ring.renderOrder = 2;
        b.kugel.add(b.ring);
      }
    }
    var GALILEI_KM = { mond: 384400, io: 421800, europa: 671100, ganymed: 1070400, kallisto: 1882700 };
    var koerper = P.KOERPER.map(function (k) {
      var a = ANZEIGE[k.id] || anzeigeMond(k);
      var b = { id: k.id, k: k, a: a, name: k.name, ort: [0, 0, 0], rel: new THREE.Vector3(), sx: 0, sy: 0, spx: 0, tiefe: 1, vorn: false, gross: false, da: true, aktiv: true, zeigbar: true,
        sonde: !!k.sonde, klein: !!k.mond && k.r < 150, wichtig: !k.um || k.r >= 150, bahnKm: k.mond ? k.mond.a : GALILEI_KM[k.id] || 0 };
      b.farbe = new THREE.Color(a.farbe);
      b.hmin = k.r * (k.id === "sonne" ? 0.02 : b.sonde ? 0.6 : a.knubbel ? 0.8 : a.gas ? 0.012 : b.klein ? 0.05 : 0.004);
      if (!k.mond && !b.sonde) baueKugel(b);
      return b;
    });
    var nach = {};
    koerper.forEach(function (b) { nach[b.id] = b; });
    koerper.forEach(function (b) {
      b.um = b.k.um ? nach[b.k.um] : null;
      b.monde = koerper.filter(function (m) { return m.k.um === b.id; });
      b.schattenMonde = b.monde.filter(function (m) { return m.k.r >= 100; });
    });
    var sonne = nach.sonne, erde = nach.erde;
    var sonden = koerper.filter(function (b) { return b.sonde; });
    Z.fokus = sonne;

    /* ----- Raumsonden: Modell aus einfachen Formen, Maße in Metern -----
       y zeigt entlang der Antenne (zur Erde). Beleuchtet wird das Modell von
       zwei Lampen der Szene: der Sonne (Richtung stimmt, Helligkeit nicht:
       so weit draußen wäre es fast dunkel) und einem schwachen Grundlicht. */
    /* Die Modelle stehen in einer eigenen Szene, die nach allem anderen mit
       eigener Tiefe gezeichnet wird. Sonst müsste ein Bild zugleich
       Millimeter (Sonde) und Milliarden Kilometer (Planeten) auflösen. */
    var nah = new THREE.Scene();
    var sondenLicht = new THREE.DirectionalLight(0xfff4e0, 2.4), grundLicht = new THREE.AmbientLight(0x9aa8c8, 0.75);
    nah.add(sondenLicht, sondenLicht.target, grundLicht);
    function baueSonde(b) {
      var g = new THREE.Group(), typ = b.a.modell;
      var weiss = new THREE.MeshStandardMaterial({ color: 0xe8e6e0, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide });
      var dunkel = new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: 0.6, metalness: 0.4 });
      var gold = new THREE.MeshStandardMaterial({ color: 0xc89a3a, roughness: 0.35, metalness: 0.8 });
      var grau = new THREE.MeshStandardMaterial({ color: 0x8a8c90, roughness: 0.5, metalness: 0.6 });
      function teil(geo, mat, x, y, z) { var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); g.add(m); return m; }
      /* Stab von a nach b */
      function stab(a, c, dicke, mat) {
        var va = new THREE.Vector3(a[0], a[1], a[2]), vc = new THREE.Vector3(c[0], c[1], c[2]), l = va.distanceTo(vc);
        var m = teil(new THREE.CylinderGeometry(dicke, dicke, l, 6), mat || grau);
        m.position.copy(va).add(vc).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vc.sub(va).normalize());
        return m;
      }
      /* Schüssel: Parabel um die y-Achse, Öffnung nach +y */
      function schuessel(radius, tiefe, y0) {
        var prof = [], i;
        for (i = 0; i <= 14; i++) { var r = radius * i / 14; prof.push(new THREE.Vector2(r, y0 + tiefe * r * r / (radius * radius))); }
        teil(new THREE.LatheGeometry(prof, 48), weiss);
        var yF = y0 + tiefe + radius * 0.35;                       // Fangspiegel über der Mitte, auf drei Streben
        teil(new THREE.CylinderGeometry(radius * 0.13, radius * 0.16, radius * 0.08, 20), weiss, 0, yF, 0);
        for (i = 0; i < 3; i++) { var w = i * 2.094 + 0.5; stab([radius * 0.75 * Math.cos(w), y0 + tiefe * 0.56, radius * 0.75 * Math.sin(w)], [radius * 0.12 * Math.cos(w), yF, radius * 0.12 * Math.sin(w)], 0.012); }
        teil(new THREE.CylinderGeometry(0.07, 0.11, radius * 0.3, 12), grau, 0, y0 + radius * 0.15, 0);
      }
      function batterie(von, nach, n, dicke) {                      // Plutonium-Batterien: schwarze Walzen mit Rippen
        for (var i = 0; i < n; i++) {
          var t0 = i / n, t1 = (i + 0.86) / n;
          var m = stab([von[0] + (nach[0] - von[0]) * t0, von[1] + (nach[1] - von[1]) * t0, von[2] + (nach[2] - von[2]) * t0],
            [von[0] + (nach[0] - von[0]) * t1, von[1] + (nach[1] - von[1]) * t1, von[2] + (nach[2] - von[2]) * t1], dicke, dunkel);
          m.geometry = new THREE.CylinderGeometry(dicke, dicke, m.geometry.parameters.height, 12);
        }
      }
      if (typ === "voyager") {
        schuessel(1.83, 0.62, 0);
        teil(new THREE.CylinderGeometry(0.89, 0.89, 0.47, 10), dunkel, 0, -0.3, 0);                     // zehneckiger Körper
        teil(new THREE.SphereGeometry(0.36, 16, 12), gold, 0, -0.3, 0);                                 // Tank in der Mitte
        var platte = teil(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 32), gold, 0.62, -0.3, 0.66);  // die goldene Schallplatte
        platte.rotation.set(Math.PI / 2, 0, -0.76);
        stab([-0.8, -0.35, 0], [-2.2, -0.9, 0], 0.03); batterie([-2.2, -0.9, 0], [-3.9, -1.55, 0], 3, 0.2);   // Batterien am Ausleger
        stab([0.8, -0.35, 0], [3.0, -0.55, 0], 0.03); stab([0.8, -0.2, 0.1], [3.0, -0.55, 0], 0.015);       // Ausleger mit Kameras
        teil(new THREE.BoxGeometry(0.5, 0.6, 0.45), grau, 3.15, -0.5, 0);
        teil(new THREE.CylinderGeometry(0.11, 0.11, 0.5, 12), dunkel, 3.2, -0.05, 0.1).rotation.z = 0.3;
        teil(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 12), weiss, 3.25, -0.95, -0.05).rotation.x = 1.2;
        stab([-0.3, -0.5, -0.7], [-2.4, -2.2, -12.6], 0.022);                                           // 13 m langer Arm für das Magnetfeld
        stab([0.2, -0.5, 0.5], [5.2, -6.2, 5.0], 0.008, gold); stab([0.2, -0.5, 0.5], [-5.4, -6.0, 5.2], 0.008, gold);   // zwei 10-m-Antennen für Radiowellen
      } else if (typ === "pioneer") {
        schuessel(1.37, 0.46, 0);
        teil(new THREE.CylinderGeometry(0.71, 0.71, 0.36, 6), gold, 0, -0.25, 0);
        [0.5236, 2.618].forEach(function (w) {
          var c = Math.cos(w), s = Math.sin(w);
          stab([0.6 * c, -0.25, 0.6 * s], [2.7 * c, -0.25, 2.7 * s], 0.02); stab([0.6 * c, -0.12, 0.6 * s], [2.7 * c, -0.25, 2.7 * s], 0.012);
          batterie([2.7 * c, -0.25, 2.7 * s], [3.45 * c, -0.25, 3.45 * s], 2, 0.14);
        });
        stab([0, -0.25, -0.6], [0, -0.25, -6.6], 0.018);
        teil(new THREE.BoxGeometry(0.12, 0.12, 0.3), grau, 0, -0.25, -6.6);
        var plakette = teil(new THREE.BoxGeometry(0.23, 0.15, 0.005), gold, 0.45, 0.1, 0.5); plakette.rotation.y = -0.8;
      } else {
        schuessel(1.05, 0.34, 0.25);
        var form = new THREE.Shape(); form.moveTo(-1.1, -0.9); form.lineTo(1.1, -0.9); form.lineTo(0.35, 0.9); form.lineTo(-0.35, 0.9); form.closePath();
        var koerperGeo = new THREE.ExtrudeGeometry(form, { depth: 0.68, bevelEnabled: false }); koerperGeo.rotateX(Math.PI / 2); koerperGeo.translate(0, 0.2, 0);
        teil(koerperGeo, gold);
        batterie([0, -0.15, 0.9], [0, -0.15, 2.3], 1, 0.22);                                              // eine Batterie, ragt aus der Spitze
        teil(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 12), dunkel, 0.75, -0.1, -1.05).rotation.x = Math.PI / 2;   // Teleskop
        teil(new THREE.BoxGeometry(0.4, 0.3, 0.35), grau, -0.75, -0.1, -0.95);
      }
      g.scale.setScalar(0.001);                                       // Meter → Kilometer
      b.kugel = g; b.kugel.visible = false;
      nah.add(g);
    }
    /* Lichtschein der Sonne */
    var schein = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), U.blickMaterial({ farbe: new THREE.Color("#fff3d0"), farbe2: new THREE.Color("#ff9a3a"), potenz: 3.2, staerke: 1.1 }));
    schein.frustumCulled = false; schein.renderOrder = 1;
    szene.add(schein);

    /* ----- Marken (ein Punkt je Körper) ----- */
    var nK = koerper.length;
    var markenGeo = new THREE.BufferGeometry();
    var mPos = new Float32Array(nK * 3), mFarbe = new Float32Array(nK * 3), mGroesse = new Float32Array(nK), mAlpha = new Float32Array(nK);
    koerper.forEach(function (b, i) { mFarbe[3 * i] = b.farbe.r; mFarbe[3 * i + 1] = b.farbe.g; mFarbe[3 * i + 2] = b.farbe.b; mGroesse[i] = b.a.px * 2.2; });
    markenGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    markenGeo.setAttribute("aFarbe", new THREE.BufferAttribute(mFarbe, 3));
    markenGeo.setAttribute("aGroesse", new THREE.BufferAttribute(mGroesse, 1));
    markenGeo.setAttribute("aAlpha", new THREE.BufferAttribute(mAlpha, 1));
    var marken = new THREE.Points(markenGeo, new THREE.ShaderMaterial({ uniforms: { uDpr: { value: dpr } }, vertexShader: MARKE_VS, fragmentShader: MARKE_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    marken.frustumCulled = false; marken.renderOrder = 5;
    szene.add(marken);

    /* ----- Himmel: echte Sterne (himmel-sterne.js) und die Milchstraße ----- */
    /* Der Himmel ist eine eigene kleine Szene: eine Kugel um die Kamera, die
       sich nur mitdreht. Sie wird zuerst gezeichnet, alles andere darüber. */
    var himmel = new THREE.Scene(), himmelKamera = new THREE.PerspectiveCamera(FOV / RAD, 1, 0.1, 10);
    var HIMMEL_R = 2;
    function himmelsOrt(ra, dec, ziel) { return zuDrei(P.vomAequator(ra, dec), ziel).multiplyScalar(HIMMEL_R); }
    if (BILDER.himmel) {
      var mw = textur(BILDER.himmel);
      /* von innen gesehen muss das Bild gespiegelt werden (1 − u im Shader) */
      var mwKugel = new THREE.Mesh(new THREE.SphereGeometry(HIMMEL_R * 1.2, 48, 24), new THREE.ShaderMaterial({
        uniforms: { uKarte: { value: mw } }, side: THREE.BackSide, depthTest: false, depthWrite: false,
        vertexShader: "varying vec2 vUv; void main() { vUv = vec2(1.0 - uv.x, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        /* nur das helle Band zeigen: Die fast schwarzen Flächen des Bildes hätten sichtbare Stufen */
        fragmentShader: "uniform sampler2D uKarte; varying vec2 vUv; void main() { vec3 c = texture2D(uKarte, vUv).rgb; gl_FragColor = vec4(max(c - 0.035, 0.0) * 0.9, 1.0); }" }));
      /* Die Karte liegt in galaktischen Koordinaten: Pol und Zentrum der Milchstraße */
      var gPol = zuDrei(P.vomAequator(192.85948, 27.12825), new THREE.Vector3()), gMitte = zuDrei(P.vomAequator(266.40499, -28.93617), new THREE.Vector3());
      mwKugel.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(gMitte, gPol, new THREE.Vector3().crossVectors(gMitte, gPol)));
      mwKugel.renderOrder = -12; mwKugel.frustumCulled = false;
      himmel.add(mwKugel);
    }
    var ST = window.HIMMEL_STERNE, linien = null;
    if (ST) {
      var n = ST.s.length, sGeo = new THREE.BufferGeometry(), sPos = new Float32Array(n * 3), sFarbe = new Float32Array(n * 3), sGr = new Float32Array(n), sAl = new Float32Array(n), v = new THREE.Vector3();
      var TOENE = [[0.75, 0.84, 1], [1, 0.98, 0.94], [1, 0.9, 0.72], [1, 0.72, 0.55]];
      ST.s.forEach(function (s, i) {
        himmelsOrt(s[0], s[1], v); sPos.set([v.x, v.y, v.z], 3 * i);
        sFarbe.set(TOENE[s[3]] || TOENE[1], 3 * i);
        sGr[i] = klemme(5.2 - 0.85 * s[2], 1.3, 7); sAl[i] = klemme(1.15 - 0.17 * s[2], 0.2, 1);
      });
      sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
      sGeo.setAttribute("aFarbe", new THREE.BufferAttribute(sFarbe, 3));
      sGeo.setAttribute("aGroesse", new THREE.BufferAttribute(sGr, 1));
      sGeo.setAttribute("aAlpha", new THREE.BufferAttribute(sAl, 1));
      var sterne = new THREE.Points(sGeo, new THREE.ShaderMaterial({ uniforms: { uDpr: { value: dpr } }, vertexShader: MARKE_VS, fragmentShader: MARKE_FS, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      sterne.frustumCulled = false; sterne.renderOrder = -11;
      himmel.add(sterne);
      /* Sternbilder als Linien (zuschaltbar) */
      var lp = [];
      ST.linien.forEach(function (bild) {
        bild.zuege.forEach(function (zug) {
          for (var i = 0; i + 1 < zug.length; i++) { lp.push(sPos[3 * zug[i]], sPos[3 * zug[i] + 1], sPos[3 * zug[i] + 2], sPos[3 * zug[i + 1]], sPos[3 * zug[i + 1] + 1], sPos[3 * zug[i + 1] + 2]); }
        });
      });
      var lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(lp), 3));
      linien = new THREE.LineSegments(lGeo, new THREE.LineBasicMaterial({ color: U.farbe("labor"), transparent: true, opacity: 0.28, depthTest: false, depthWrite: false }));
      linien.frustumCulled = false; linien.renderOrder = -10; linien.visible = false;
      himmel.add(linien);
    }

    /* ----- Bahnen: je Körper eine Linie, die beim Körper beginnt und nach
       hinten verblasst. Sie wird jedes Bild neu gesetzt, damit der Körper
       auch im Zeitraffer und aus der Nähe genau auf seiner Linie sitzt.
       Gebaut wird die Linie erst, wenn sie zum ersten Mal zu sehen ist. ----- */
    var BAHN_N = 400;
    function baueBahn(b) {
      var nP = b.um ? (b.klein ? 96 : 160) : BAHN_N, geo = new THREE.BufferGeometry(), al = new Float32Array(nP + 1), i;
      for (i = 0; i <= nP; i++) al[i] = 0.12 + 0.88 * Math.pow(1 - i / nP, 1.6);
      b.bahnPos = new Float32Array((nP + 1) * 3); b.bahnN = nP;
      geo.setAttribute("position", new THREE.BufferAttribute(b.bahnPos, 3));
      geo.setAttribute("aAlpha", new THREE.BufferAttribute(al, 1));
      b.bahnMat = new THREE.ShaderMaterial({ uniforms: { uFarbe: { value: b.farbe.clone().lerp(new THREE.Color("#ffffff"), 0.15) }, uAlpha: { value: 0.8 } }, vertexShader: BAHN_VS, fragmentShader: BAHN_FS, transparent: true, depthWrite: false });
      b.bahn = new THREE.Line(geo, b.bahnMat);
      b.bahn.frustumCulled = false; b.bahn.renderOrder = 4;
      szene.add(b.bahn);
    }
    /* Flugbahn einer Sonde: die ganze Tabelle als Linie, der schon geflogene Teil hell */
    function baueSpur(b) {
      var S = P.spur(b.id), n = S.t.length, geo = new THREE.BufferGeometry();
      b.spurPos = new Float32Array(n * 3); b.spurAlpha = new Float32Array(n); b.spurN = n; b.spurDaten = S;
      geo.setAttribute("position", new THREE.BufferAttribute(b.spurPos, 3));
      geo.setAttribute("aAlpha", new THREE.BufferAttribute(b.spurAlpha, 1));
      b.bahnMat = new THREE.ShaderMaterial({ uniforms: { uFarbe: { value: b.farbe.clone() }, uAlpha: { value: 0.8 } }, vertexShader: BAHN_VS, fragmentShader: BAHN_FS, transparent: true, depthWrite: false });
      b.bahn = new THREE.Line(geo, b.bahnMat);
      b.bahn.frustumCulled = false; b.bahn.renderOrder = 4;
      szene.add(b.bahn);
    }
    /* Funkstrecke: Linie von der gewählten Sonde zur Erde */
    var funkPos = new Float32Array(6), funkGeo = new THREE.BufferGeometry();
    funkGeo.setAttribute("position", new THREE.BufferAttribute(funkPos, 3));
    funkGeo.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array([1, 0.35]), 1));
    var funk = new THREE.Line(funkGeo, new THREE.ShaderMaterial({ uniforms: { uFarbe: { value: U.farbe("labor") }, uAlpha: { value: 0.55 } }, vertexShader: BAHN_VS, fragmentShader: BAHN_FS, transparent: true, depthWrite: false }));
    funk.frustumCulled = false; funk.renderOrder = 4; funk.visible = false;
    szene.add(funk);

    /* ----- Schweif des Kometen: eine Fläche vom Kern weg von der Sonne, die
       sich immer zur Kamera dreht. Länge und Helligkeit wachsen, je näher
       Halley der Sonne ist (echte Schweife: einige zehn Millionen km). ----- */
    var schweifPos = new Float32Array(12), schweifGeo = new THREE.BufferGeometry();
    schweifGeo.setAttribute("position", new THREE.BufferAttribute(schweifPos, 3));
    schweifGeo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
    schweifGeo.setIndex([0, 1, 2, 2, 1, 3]);
    var schweif = new THREE.Mesh(schweifGeo, new THREE.ShaderMaterial({
      uniforms: { uAlpha: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: [
        "uniform float uAlpha; varying vec2 vUv;",
        "void main() {",
        "  float x = vUv.x - 0.5, y = vUv.y;",
        "  float gas = exp(-pow(x / (0.012 + 0.035 * y), 2.0)) * pow(1.0 - y, 1.2);",                    // schmaler blauer Schweif aus Gas, schnurgerade
        "  float staub = exp(-pow((x - 0.16 * y * y) / (0.02 + 0.2 * y), 2.0)) * pow(1.0 - y, 2.4) * 0.55;",   // breiter gelblicher Schweif aus Staub, leicht gebogen
        "  float kopf = exp(-(x * x + y * y * 0.3) * 900.0);",
        "  vec3 c = vec3(0.55, 0.75, 1.0) * gas + vec3(1.0, 0.92, 0.78) * staub + vec3(0.8, 1.0, 0.95) * kopf;",
        "  gl_FragColor = vec4(c * smoothstep(0.0, 0.004, y + 0.002), uAlpha * clamp(gas + staub + kopf, 0.0, 1.0));",
        "}"].join("\n") }));
    schweif.frustumCulled = false; schweif.renderOrder = 4; schweif.visible = false;
    szene.add(schweif);

    /* ----- Im Bild: Schilder, Anzeige, Meldung, Knöpfe, Steckbrief ----- */
    var schildHuelle = el("div", "uni-schilder karte-schilder"), schilder = new U.Beschriftungen(schildHuelle);
    function schildFuer(b) { if (!b.schild) b.schild = schilder.neu(b.name, "karte-nackt" + (b.sonde ? " sys-schild-sonde" : "")); return b.schild; }
    koerper.forEach(function (b) { if (b.wichtig || b.sonde) schildFuer(b); });
    /* Stationen auf den Flugbahnen der Sonden (Vorbeiflüge): Schilder an den echten Orten */
    var etappen = [];
    sonden.forEach(function (b) {
      (b.a.etappen || []).forEach(function (e) {
        var ms = Date.parse(e[0]), o = P.ort(b.id, ms);
        if (o) etappen.push({ sonde: b, ms: ms, ort: o, schild: schilder.neu(e[1], "karte-nackt sys-schild-etappe") });
      });
    });
    var wahlSchild = schilder.neu("", "karte-wahl");
    var oben = el("div", "flug-oben"), hud = el("div", "flug-hud");
    var hudKopf = el("p", "flug-hud-kopf"), hudTitel = el("p", "flug-hud-titel"), hudZeile = el("p", "flug-hud-zeile"), hudOrt = el("p", "flug-hud-zeile");
    hud.append(hudKopf, hudTitel, hudZeile, hudOrt); oben.append(hud);
    var meldung = el("p", "flug-meldung sys-meldung"); meldung.hidden = true;
    var hinweis = el("p", "karte-hinweis", "Klick: Körper wählen · Doppelklick: hinfliegen · Ziehen: drehen · Mausrad: zoomen");
    var ecken = el("div", "flug-ecken"), vollEcke = el("button", "spiel-ecke");
    vollEcke.type = "button"; vollEcke.title = "Vollbild (Taste F)"; vollEcke.setAttribute("aria-label", "Vollbild"); vollEcke.innerHTML = VOLLBILD_ICON;
    ecken.append(vollEcke);
    var zoomKn = el("div", "karte-zoom");
    [["+", "Näher heran", 1 / 1.7], ["−", "Weiter weg", 1.7]].forEach(function (z) {
      var b = el("button", "spiel-ecke", z[0]);
      b.type = "button"; b.title = z[1]; b.setAttribute("aria-label", z[1]);
      b.addEventListener("click", function () { eingabe(); zoome(z[2]); });
      zoomKn.append(b);
    });
    /* Zeitleiste unten im Bild */
    var dock = el("div", "sys-dock");
    function dockKnopf(text, titel, tun, klasse) {
      var b = el("button", "sys-knopf" + (klasse ? " " + klasse : ""), text);
      b.type = "button"; b.title = titel; b.setAttribute("aria-label", titel);
      b.addEventListener("click", function () { eingabe(); tun(); });
      dock.append(b);
      return b;
    }
    var bLangsam = dockKnopf("−", "Zeit langsamer (Taste ,)", function () { stufe(-1); });
    var bLauf = dockKnopf("", "Zeit anhalten oder weiterlaufen lassen (Leertaste)", function () { Z.laeuft = !Z.laeuft; Z.live = false; zeigeZeitKnoepfe(); }, "sys-lauf");
    var bSchnell = dockKnopf("+", "Zeit schneller (Taste .)", function () { stufe(1); });
    var tempoText = el("span", "sys-tempo"); dock.append(tempoText);
    var bRueck = dockKnopf("Rückwärts", "Die Zeit rückwärts laufen lassen", function () { Z.rueck = !Z.rueck; Z.live = false; zeigeZeitKnoepfe(); }, "sys-breit sys-rueck");
    var bJetzt = dockKnopf("Jetzt", "Zurück zum heutigen Tag und zur echten Uhrzeit (Taste J)", function () { jetzt(); }, "sys-breit");

    var info = el("aside", "karte-info sys-info"), infoZu = el("button", "karte-info-zu", "×");
    var infoArt = el("p", "karte-info-art"), infoName = el("p", "karte-info-name"), infoWerte = el("dl", "flug-werte"), infoText = el("p", "karte-info-text");
    var infoHier = el("div", "sys-hier"), infoKnoepfe = el("div", "karte-info-knoepfe");
    var infoHin = el("button", "uni-wahl-knopf", "Hinfliegen"), infoBoden = el("button", "uni-wahl-knopf", "Zur Oberfläche"), infoMehr = el("a", "uni-wahl-knopf");
    info.hidden = true; infoHier.hidden = true; infoZu.type = "button"; infoZu.title = "Steckbrief schließen"; infoZu.setAttribute("aria-label", "Steckbrief schließen");
    infoHin.type = "button"; infoBoden.type = "button";
    infoKnoepfe.append(infoHin, infoBoden, infoMehr);
    info.append(infoZu, infoArt, infoName, infoHier, infoWerte, infoText, infoKnoepfe);
    infoZu.addEventListener("click", function () { waehle(null); });
    infoHin.addEventListener("click", function () { if (Z.wahl) { beendeTour(); fliege(Z.wahl); } });
    infoBoden.addEventListener("click", function () { if (Z.wahl) { beendeTour(); zurOberflaeche(Z.wahl); } });
    buehne.append(schildHuelle, oben, meldung, hinweis, zoomKn, ecken, dock, info);

    /* ----- Tafeln rechts (einklappbar) ----- */
    function tafel(titel, offen) {
      var t = el("section", "flug-tafel"), kopf = el("button", "flug-tafel-titel uni-klapp");
      kopf.type = "button"; kopf.append(el("span", null, titel), el("i"));
      function setze(an) { kopf.setAttribute("aria-expanded", an ? "true" : "false"); t.classList.toggle("uni-tafel-zu", !an); }
      kopf.addEventListener("click", function () { setze(t.classList.contains("uni-tafel-zu")); });
      setze(!!offen); t.append(kopf); seite.append(t);
      return t;
    }
    /* ----- Tafel „Wohin?“: Suche, Überblicke und der Baum aller Ziele.
       Jeder Planet ist eine Zeile; rechts daneben klappt ein Knopf seine
       Monde auf. Die Listen der Monde werden erst beim Aufklappen gebaut. ----- */
    var tZiele = tafel("Wohin?", true), zielKnoepfe = {};
    function geheZu(b) {
      beendeTour();
      if (b.sonde && !P.ort(b.id, Z.zeit)) jetzt();                 // die Sonde ist zu diesem Zeitpunkt noch nicht gestartet
      waehle(b); fliege(b); zurBuehne();
    }
    function zielKnopf(b, klasse) {
      var kn = el("button", klasse || "uni-wahl-knopf");
      kn.type = "button";
      var punkt = el("i", "sys-punkt"); punkt.style.background = b.a.farbe;
      kn.append(punkt, el("span", null, b.name));
      kn.addEventListener("click", function () { geheZu(b); });
      zielKnoepfe[b.id] = kn;
      return kn;
    }
    var suchFeld = el("input", "karte-suchfeld sys-suche"), trefferListe = el("div", "sys-treffer");
    suchFeld.type = "search"; suchFeld.placeholder = "Suchen: Titan, Phobos, Voyager …"; suchFeld.setAttribute("aria-label", "Planet, Mond oder Sonde suchen");
    function suche() {
      var q = suchFeld.value.trim().toLowerCase();
      trefferListe.textContent = "";
      if (q.length < 2) return [];
      var gefunden = koerper.filter(function (b) { return b.name.toLowerCase().indexOf(q) >= 0; });
      gefunden.sort(function (a, c) { return (a.name.toLowerCase().indexOf(q) - c.name.toLowerCase().indexOf(q)) || (c.k.r - a.k.r); });
      gefunden.slice(0, 18).forEach(function (b) {
        var kn = el("button", "uni-wahl-knopf sys-treffer-knopf");
        kn.type = "button"; kn.append(el("span", null, b.name), el("small", null, b.k.art));
        kn.addEventListener("click", function () { geheZu(b); });
        trefferListe.append(kn);
      });
      if (!gefunden.length) trefferListe.append(el("p", "flug-notiz", "Nichts gefunden."));
      else if (gefunden.length > 18) trefferListe.append(el("p", "flug-notiz", "Und " + (gefunden.length - 18) + " weitere. Tipp mehr Buchstaben ein."));
      return gefunden;
    }
    suchFeld.addEventListener("input", suche);
    suchFeld.addEventListener("keydown", function (e) { if (e.key === "Enter") { var g = suche(); if (g.length) geheZu(g[0]); } });

    var ueberWahl = el("div", "flug-ziele sys-ziele");
    [["Innere Planeten", function () { ueberblick(false); }], ["Bis zum Neptun", function () { ueberblick(true); }], ["Bis zu den Sonden", function () { ueberblick(2); }]].forEach(function (z) {
      var kn = el("button", "uni-wahl-knopf", z[0]);
      kn.type = "button";
      kn.addEventListener("click", function () { beendeTour(); z[1](); zurBuehne(); });
      ueberWahl.append(kn);
    });

    var baum = el("div", "sys-baum"), aeste = [];
    /* Zeile mit aufklappbarem Inhalt. kopf = Knopf links (oder null), text = Beschriftung des Aufklappers */
    function ast(kopf, text, fuelle, klasse) {
      var z = el("div", "sys-zeile" + (klasse ? " " + klasse : "")), auf = el("button", "sys-auf"), kinder = el("div", "sys-kinder"), gebaut = false;
      auf.type = "button"; auf.append(el("span", null, text), el("i"));
      kinder.hidden = true;
      var a = { offen: false, setze: function (an) {
        if (an && !gebaut) { gebaut = true; fuelle(kinder); zeigeZiele(); }
        a.offen = an; kinder.hidden = !an; auf.setAttribute("aria-expanded", an ? "true" : "false");
      } };
      auf.addEventListener("click", function () { a.setze(!a.offen); });
      a.setze(false);
      if (kopf) z.append(kopf); else z.classList.add("sys-zeile-gruppe");
      z.append(auf);
      baum.append(z, kinder);
      return a;
    }
    function liste(ziel, koerperListe) {
      var g = el("div", "sys-monde");
      koerperListe.forEach(function (m) { g.append(zielKnopf(m)); });
      ziel.append(g);
    }
    function fuelleMonde(b) {
      return function (kinder) {
        var gruppen = { gross: [], innen: [], vor: [], rueck: [] };
        b.monde.forEach(function (m) { gruppen[m.k.r >= 150 || !m.k.gruppe ? "gross" : m.k.gruppe === "gross" ? "innen" : m.k.gruppe].push(m); });
        Object.keys(gruppen).forEach(function (g) { gruppen[g].sort(function (x, y) { return x.bahnKm - y.bahnKm; }); });
        if (b.monde.length <= 8) { liste(kinder, b.monde.slice().sort(function (x, y) { return x.bahnKm - y.bahnKm; })); return; }
        if (gruppen.gross.length) liste(kinder, gruppen.gross);
        ["innen", "vor", "rueck"].forEach(function (g) {
          if (!gruppen[g].length) return;
          var kopf = el("button", "sys-auf sys-gruppe"), inhalt = el("div"), gebaut = false;
          kopf.type = "button"; kopf.append(el("span", null, GRUPPEN[g] + " (" + gruppen[g].length + ")"), el("i"));
          inhalt.hidden = true; kopf.setAttribute("aria-expanded", "false");
          kopf.addEventListener("click", function () {
            if (!gebaut) { gebaut = true; liste(inhalt, gruppen[g]); zeigeZiele(); }
            inhalt.hidden = !inhalt.hidden; kopf.setAttribute("aria-expanded", inhalt.hidden ? "false" : "true");
          });
          kinder.append(kopf, inhalt);
        });
      };
    }
    function zeileFuer(b, ziel) {
      var kn = zielKnopf(b, "sys-ziel");
      if (!b.monde.length) { var z = el("div", "sys-zeile"); z.append(kn); (ziel || baum).append(z); return; }
      b.ast = ast(kn, b.monde.length + (b.monde.length === 1 ? " Mond" : " Monde"), fuelleMonde(b));
      kn.addEventListener("click", function () { oeffneAst(b); });
      aeste.push(b);
    }
    /* Ast eines Planeten öffnen, die Äste der anderen Planeten schließen */
    function oeffneAst(b) {
      aeste.forEach(function (c) { if (c !== b && c.ast.offen) c.ast.setze(false); });
      if (b && b.ast && !b.ast.offen) b.ast.setze(true);
    }
    var PLANETEN = ["sonne", "merkur", "venus", "erde", "mars", "jupiter", "saturn", "uranus", "neptun"];
    PLANETEN.forEach(function (id) { zeileFuer(nach[id]); });
    var zwerge = ["ceres", "pluto", "haumea", "makemake", "eris"].map(function (id) { return nach[id]; }).filter(Boolean);
    zwerge.forEach(function (b) { zeileFuer(b); });
    if (nach.halley) zeileFuer(nach.halley);
    if (sonden.length) {
      baum.append(el("p", "sys-baum-titel", "Raumsonden"));
      sonden.forEach(function (b) { zeileFuer(b); });
    }
    var bTour = el("button", "uni-wahl-knopf flug-breit", "Rundflug starten");
    bTour.type = "button";
    bTour.addEventListener("click", function () { if (Z.tour >= 0) beendeTour(); else { starteTour(); zurBuehne(); } });
    tZiele.append(suchFeld, trefferListe, ueberWahl, baum, bTour);

    var tZeit = tafel("Datum wählen");
    var datumFeld = el("input", "karte-suchfeld sys-datum");
    datumFeld.type = "datetime-local"; datumFeld.setAttribute("aria-label", "Datum und Uhrzeit");
    datumFeld.min = "1600-01-01T00:00"; datumFeld.max = "2499-12-31T23:59";
    datumFeld.addEventListener("change", function () {
      var ms = new Date(datumFeld.value).getTime();
      if (isFinite(ms)) { Z.zeit = klemme(ms, FRUEH, SPAET); Z.live = false; zeigeZeitKnoepfe(); neu(); }
    });
    var sprungWahl = el("div", "flug-ziele");
    /* [Text, Zeitpunkt, Ziel, Stufe des Zeitraffers, im Hintergrund (für Vorbeiflüge: die Kamera stellt sich so, dass der Planet hinter der Sonde steht)] */
    [["Sonnenfinsternis 2. 8. 2027", "2027-08-02T09:30:00Z", "erde", 2], ["Mondlandung 20. 7. 1969", "1969-07-20T20:17:00Z", "mond", 0],
      ["Voyager 1 am Jupiter, 5. 3. 1979", "1979-03-05T06:00:00Z", "voyager1", 2, "jupiter"], ["Voyager 2 am Saturn, 26. 8. 1981", "1981-08-25T22:00:00Z", "voyager2", 2, "saturn"],
      ["Voyager 2 am Uranus, 24. 1. 1986", "1986-01-24T14:30:00Z", "voyager2", 2, "uranus"], ["Voyager 2 am Neptun, 25. 8. 1989", "1989-08-25T00:30:00Z", "voyager2", 2, "neptun"],
      ["New Horizons am Pluto, 14. 7. 2015", "2015-07-14T09:50:00Z", "newhorizons", 1, "pluto"], ["Komet Halley an der Sonne, 9. 2. 1986", "1986-02-09T00:00:00Z", "halley", 3],
      ["Jupiter trifft Saturn, 21. 12. 2020", "2020-12-21T18:00:00Z", null, 0], ["Sonnenfinsternis 11. 8. 1999", "1999-08-11T10:00:00Z", "erde", 2]].forEach(function (s) {
      if (s[2] && !nach[s[2]]) return;
      var b = el("button", "uni-wahl-knopf", s[0]);
      b.type = "button";
      b.addEventListener("click", function () {
        beendeTour(); Z.zeit = Date.parse(s[1]); Z.live = false; Z.laeuft = true; Z.rueck = false; setzeStufe(s[3]); zeigeZeitKnoepfe();
        setzeKoerperOrte();
        if (!s[2]) ueberblick(true);
        else if (s[4]) { waehle(nach[s[2]]); fliege(nach[s[2]], nach[s[2]].k.r * 7, false, gegenueber(nach[s[2]], nach[s[4]])); Z.folge = [nach[s[2]], nach[s[4]]]; }
        else if (s[2] === "halley") { waehle(nach.halley); fliege(nach.halley, 6e7); }
        else { waehle(nach[s[2]]); fliege(nach[s[2]]); }
        zurBuehne();
      });
      sprungWahl.append(b);
    });
    tZeit.append(datumFeld, el("p", "flug-notiz", "Oder spring zu einem Tag, an dem etwas Besonderes zu sehen ist:"), sprungWahl,
      el("p", "flug-notiz", "Gerechnet wird von 1600 bis 2500. Am genauesten stimmen die Orte zwischen 1800 und 2050."));

    var tDar = tafel("Darstellung");
    function schalter(text, hole, setze) {
      var b = el("button", "uni-schalter");
      b.type = "button"; b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      function zeige() { b.setAttribute("aria-pressed", hole() ? "true" : "false"); }
      b.addEventListener("click", function () { setze(!hole()); zeige(); neu(); });
      zeige(); tDar.append(b);
    }
    schalter("Bahnen", function () { return Z.bahnen; }, function (an) { Z.bahnen = an; });
    schalter("Bahnen der kleinen Monde", function () { return Z.schwarm; }, function (an) { Z.schwarm = an; });
    schalter("Flugbahnen der Sonden", function () { return Z.spuren; }, function (an) { Z.spuren = an; });
    schalter("Namen", function () { return Z.namen; }, function (an) { Z.namen = an; });
    schalter("Sternbilder", function () { return Z.linien; }, function (an) { Z.linien = an; });
    schalter("Wolken der Erde", function () { return Z.wolken; }, function (an) { Z.wolken = an; });
    tDar.append(el("p", "flug-notiz", "Größen und Abstände sind echt. Deshalb sind die Planeten aus der Ferne nur Lichtpunkte."));

    var tHilfe = tafel("Bedienung"), hilfe = el("ul", "flug-tasten karte-tasten");
    [["Wählen", "Klick, Doppelklick fliegt hin"], ["Drehen", "Ziehen, Pfeiltasten"], ["Zoomen", "Mausrad, + und −, zwei Finger"], ["Zeit", "Leertaste, Komma und Punkt, J = jetzt"],
      ["Ziele", "0 Sonne, 1 bis 8 Planeten, M Mond, V Voyager 1"], ["Oberfläche", "O"], ["Vollbild", "F"]].forEach(function (z) {
      var li = el("li"); li.append(el("b", null, z[0]), el("kbd", null, z[1])); hilfe.append(li);
    });
    tHilfe.append(hilfe);

    function zurBuehne() {
      if (rahmen.classList.contains("flug-voll")) return;
      var r = buehne.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) buehne.scrollIntoView({ behavior: wenig ? "auto" : "smooth", block: "start" });
    }
    function neu() { Z.neu = true; }
    function eingabe() { Z.letzte = performance.now(); }

    /* ================================================================
       ZEIT
       ================================================================ */
    var stufeNr = 0;
    function setzeStufe(nr) { stufeNr = klemme(nr, 0, TEMPI.length - 1); }
    function stufe(d) { setzeStufe(stufeNr + d); Z.live = false; Z.laeuft = true; zeigeZeitKnoepfe(); }
    function jetzt() { Z.zeit = Date.now(); Z.live = true; Z.laeuft = true; Z.rueck = false; setzeStufe(0); zeigeZeitKnoepfe(); neu(); }
    function zeigeZeitKnoepfe() {
      bLauf.textContent = Z.laeuft ? "Pause" : "Weiter";
      tempoText.textContent = !Z.laeuft ? "angehalten" : TEMPI[stufeNr][1] + (Z.rueck ? ", rückwärts" : "");
      bRueck.setAttribute("aria-pressed", Z.rueck ? "true" : "false");
      bJetzt.hidden = Z.live;
      bLangsam.disabled = stufeNr === 0; bSchnell.disabled = stufeNr === TEMPI.length - 1;
      neu();
    }
    var WOCHENTAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
    function zwei(x) { return (x < 10 ? "0" : "") + x; }
    var altHud = "";
    function zeigeHud() {
      var d = new Date(Z.zeit), schnell = TEMPI[stufeNr][0] >= 604800 && Z.laeuft;
      var titel = WOCHENTAGE[d.getDay()] + ", " + d.getDate() + ". " + MONATE[d.getMonth()] + " " + d.getFullYear();
      var uhr = schnell ? "" : zwei(d.getHours()) + ":" + zwei(d.getMinutes()) + (TEMPI[stufeNr][0] <= 60 ? ":" + zwei(d.getSeconds()) : "") + " Uhr";
      var kopf = Z.live ? "Jetzt · echte Positionen" : "Berechnet für diesen Zeitpunkt";
      var f = Z.fokus, hoehe = f === sonne && Z.h > 5e7 ? "Blick auf die Sonne aus " + kmText(Z.h) : f.sonde ? f.name + " · aus " + (Z.h + f.k.r < 1 ? zahl((Z.h + f.k.r) * 1000) + " m" : kmText(Z.h + f.k.r)) + " Entfernung" : f.name + " · " + kmText(Z.h) + " über " + (f.a.gas ? (f.um ? "dem Dunst" : "den Wolken") : "der Oberfläche");
      var alles = kopf + titel + uhr + hoehe;
      if (alles === altHud) return;
      altHud = alles;
      hudKopf.textContent = kopf; hudTitel.textContent = titel; hudZeile.textContent = uhr; hudZeile.hidden = !uhr; hudOrt.textContent = hoehe;
      if (document.activeElement !== datumFeld && !schnell) {
        datumFeld.value = d.getFullYear() + "-" + zwei(d.getMonth() + 1) + "-" + zwei(d.getDate()) + "T" + zwei(d.getHours()) + ":" + zwei(d.getMinutes());
      }
    }

    /* ================================================================
       KAMERA: kreist um den Körper im Fokus
       Z.h = Höhe über seiner Oberfläche, Z.az / Z.el = Richtung, aus der
       man schaut. Nah an der Oberfläche kippt der Blick zum Horizont.
       ================================================================ */
    var breite = 1, hoehe = 1, versatz = 0, H_MAX = 9e10;
    var kamOrt = new THREE.Vector3(), radial = new THREE.Vector3(), nord = new THREE.Vector3(), blick = new THREE.Vector3(), oben3 = new THREE.Vector3(), qSoll = new THREE.Quaternion(), m4 = new THREE.Matrix4();
    function richtung(az, e, ziel) { return ziel.set(Math.cos(e) * Math.cos(az), Math.sin(e), Math.cos(e) * Math.sin(az)); }
    function kippen() { return Z.fokus.sonde || Z.fokus.a.knubbel ? 0 : 1 - weich((Z.h / Z.fokus.k.r - 0.03) / 0.6); }
    function setzeKamera(jetztMs) {
      var f = Z.fokus, R = f.k.r, fl = Z.flug;
      if (fl) {
        var t = wenig ? 1 : klemme((jetztMs - fl.t0) / fl.dauer, 0, 1), s = weich(t);
        /* erst steigen, dann sinken: die Höhe läuft im Logarithmus */
        Z.h = Math.exp(fl.lh0 + (fl.lh1 - fl.lh0) * s);
        Z.az = fl.az0 + fl.daz * s; Z.el = fl.el0 + (fl.el1 - fl.el0) * s;
        if (t >= 1) Z.flug = null;
        neu();
      }
      /* Vorbeiflug: Die Kamera hält den Planeten hinter der Sonde, bis man selbst dreht */
      if (Z.folge && !Z.flug && Z.folge[0] === f) { var ri = gegenueber(f, Z.folge[1]); Z.az = ri[0]; Z.el = ri[1]; }
      Z.h = klemme(Z.h, f.hmin, H_MAX);
      Z.el = klemme(Z.el, -1.45, 1.45);
      var d = R + Z.h, k = kippen();
      richtung(Z.az, Z.el, radial);
      kamOrt.copy(radial).multiplyScalar(d);
      nord.set(-Math.sin(Z.el) * Math.cos(Z.az), Math.cos(Z.el), -Math.sin(Z.el) * Math.sin(Z.az));
      var winkel = k * Math.max(0, Math.asin(R / d) - 0.13);       // Blick vom Mittelpunkt weg zum Horizont
      blick.copy(radial).multiplyScalar(-Math.cos(winkel)).addScaledVector(nord, Math.sin(winkel));
      oben3.set(0, 1, 0).multiplyScalar(1 - k).addScaledVector(radial, k).normalize();
      kamera.position.copy(kamOrt);
      kamera.up.copy(oben3);
      kamera.lookAt(blick.add(kamOrt));
      if (fl && fl.q0) {                                             // Blick weich vom alten zum neuen Ziel schwenken
        var a = weich((jetztMs - fl.t0) / (fl.dauer * 0.45));
        if (a < 1 && !wenig) { qSoll.copy(kamera.quaternion); kamera.quaternion.copy(fl.q0).slerp(qSoll, a); }
      }
      kamera.near = Math.max(f.sonde ? 10 : 1e-3, Z.h * 0.2); kamera.far = 2e13;
      /* Ist der Steckbrief offen, rückt die Bildmitte nach rechts, damit er den Körper nicht verdeckt */
      var soll = !info.hidden && breite > 560 ? Math.min(190, (info.offsetWidth + 24) / 2) : 0;
      versatz += (soll - versatz) * (wenig ? 1 : 0.12);
      if (Math.abs(soll - versatz) > 0.5) neu(); else versatz = soll;
      if (versatz) kamera.setViewOffset(breite, hoehe, -versatz, 0, breite, hoehe); else kamera.clearViewOffset();
      kamera.updateProjectionMatrix(); kamera.updateMatrixWorld(true);
    }
    function zoome(faktor) { Z.flug = null; Z.h = klemme(Z.h * faktor, Z.fokus.hmin, H_MAX); neu(); }
    function drehe(dx, dy) {
      var R = Z.fokus.k.r, proPx = 2 * Math.tan(FOV / 2) / hoehe;
      var k = Math.min(0.0055, 1.3 * Z.h * proPx / R);              // nah an der Oberfläche folgt der Boden dem Finger
      Z.az += dx * k / Math.max(0.25, Math.cos(Z.el)); Z.el += dy * k;
      Z.flug = null; Z.folge = null; neu();
    }
    /* Auf einen Körper umschalten und hinfliegen. hZiel = Höhe am Ende. */
    var vA = new THREE.Vector3(), vB = new THREE.Vector3();
    function fliege(b, hZiel, sofort, richt) {
      Z.folge = null;
      var alt = Z.fokus, ortAlt = P.ort(alt.id, Z.zeit) || alt.ort, ortNeu = P.ort(b.id, Z.zeit) || b.ort;
      /* wo die Kamera gerade ist, vom neuen Körper aus gesehen */
      richtung(Z.az, Z.el, vA).multiplyScalar(alt.k.r + Z.h);
      zuDrei(P.minus(ortAlt, ortNeu), vB).add(vA);
      var d = vB.length();
      Z.fokus = b;
      Z.h = Math.max(b.hmin, d - b.k.r); Z.el = Math.asin(klemme(vB.y / d, -1, 1)); Z.az = Math.atan2(vB.z, vB.x);
      hZiel = hZiel || b.k.r * (b.id === "sonne" ? 4 : b.a.ring ? 5.5 : b.sonde ? 7 : b.a.knubbel ? 4 : 3.2);
      /* Ankunft auf der Tagseite, etwas seitlich, damit man die Rundung sieht */
      var az1, el1;
      if (richt) { az1 = richt[0]; el1 = richt[1]; }
      else if (b.id === "sonne") { az1 = Z.az; el1 = hZiel > 1e8 ? 0.75 : 0.3; }
      else { zuDrei(P.mal(ortNeu, -1), vA).normalize(); az1 = Math.atan2(vA.z, vA.x) + (b.sonde ? 1.05 : 0.6); el1 = Math.asin(vA.y) + (b.sonde ? 0.28 : 0.22); }
      var daz = ((az1 - Z.az) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
      Z.flug = { t0: performance.now(), dauer: sofort ? 1 : 3200, lh0: Math.log(Z.h), lh1: Math.log(hZiel), az0: Z.az, daz: daz, el0: Z.el, el1: el1, q0: sofort ? null : kamera.quaternion.clone() };
      ladeKarte(b);
      oeffneAst(b.um && b.um.ast ? b.um : b.ast ? b : null);
      zeigeZiele(); neu();
    }
    /* Blickrichtung, bei der c von b aus gesehen genau hinter b steht (für Vorbeiflüge) */
    function gegenueber(b, c) {
      zuDrei(P.minus(P.ort(b.id, Z.zeit), P.ort(c.id, Z.zeit)), vA).normalize();
      return [Math.atan2(vA.z, vA.x) + 0.16, klemme(Math.asin(vA.y) + 0.12, -1.3, 1.3)];
    }
    function zurOberflaeche(b, sofort) {
      if (b.sonde || b.a.knubbel) { fliege(b, null, sofort); return; }
      /* über eine Stelle fliegen, an der die Sonne hoch am Himmel steht */
      zuDrei(P.mal(P.ort(b.id, Z.zeit), -1), vA).normalize();
      fliege(b, b.hmin * 2.2, sofort, b.id === "sonne" ? [Z.az, 0.2] : [Math.atan2(vA.z, vA.x) + 0.5, klemme(Math.asin(vA.y) - 0.25, -1.2, 1.2)]);
    }
    /* ganz: false = innere Planeten, true = bis zum Neptun, 2 = bis zu den Sonden */
    function ueberblick(ganz, sofort) { waehle(null); fliege(sonne, ganz === 2 ? 6.2e10 : ganz ? 1.35e10 : 6.2e8, sofort, [Z.fokus === sonne ? Z.az : -1.2, ganz === 2 ? 0.55 : 0.8]); }
    function zeigeZiele() {
      Object.keys(zielKnoepfe).forEach(function (id) { var b = nach[id]; zielKnoepfe[id].setAttribute("aria-pressed", Z.fokus === b && (b !== sonne || Z.h < 5e7) ? "true" : "false"); });
    }

    /* Große Karte erst laden, wenn man hinfliegt */
    var geladen = {};
    function ladeSkript(name, fertig) {
      if (geladen[name]) { if (geladen[name] === 2) fertig(); return; }
      geladen[name] = 1;
      var s = document.createElement("script");
      s.src = (EIGENES_SKRIPT || "../../js/universum/sonnensystem-echt.js").replace(/sonnensystem-echt\.js(\?.*)?$/, name);
      s.onload = function () { geladen[name] = 2; fertig(); };
      document.head.appendChild(s);
    }
    function ladeKarte(b) {
      if (b.gross || b.a.eigen || b.sonde) return;
      b.gross = true;
      if (b.id === "erde") {
        ladeSkript("erde-bild.js", function () { if (window.UNIVERSUM_ERDBILD) textur(window.UNIVERSUM_ERDBILD, function (t) { b.mat.uniforms.uKarte.value = t; }); });
        ladeSkript("planeten-bild-wolken.js", function () { if (BILDER.gross.wolken) textur(BILDER.gross.wolken, function (t) { b.mat.uniforms.uWolken.value = t; b.wolkenDa = true; }); });
      } else {
        ladeSkript("planeten-bild-" + b.id + ".js", function () { if (BILDER.gross[b.id]) textur(BILDER.gross[b.id], function (t) { b.mat.uniforms.uKarte.value = t; }); });
      }
    }

    /* ================================================================
       AUSWAHL UND STECKBRIEF
       ================================================================ */
    var wLive = [];
    function wert(name) { var w = el("div"), dd = el("dd"); w.append(el("dt", null, name), dd); infoWerte.append(w); return dd; }
    function waehle(b) {
      Z.wahl = b; info.hidden = !b; neu();
      if (!b) return;
      infoArt.textContent = b.k.art; infoName.textContent = b.name; infoText.textContent = b.a.text;
      infoWerte.textContent = "";
      wLive = [];
      var fern = b.sonde || !b.k.el && !b.um && b !== sonne;         // Sonden, Zwergplaneten, Halley: Abstand auch in AE
      if (b !== sonne) wLive.push([wert(b.um ? "Abstand zu " + (b.um === erde ? "Erde" : b.um.name) : "Abstand zur Sonne"), function () {
        return kmText(P.laenge(P.minus(b.ort, b.um ? b.um.ort : sonne.ort))); }]);
      if (fern) wLive.push([wert("Das ist"), function () { var d = P.laenge(b.ort) / AE; return zahl(d, d < 20 ? 2 : 1) + "-mal Erde–Sonne"; }]);
      if (b !== erde && b.um !== erde) wLive.push([wert("Abstand zur Erde"), function () { return kmText(P.laenge(P.minus(b.ort, erde.ort))); }]);
      if (b.sonde) wLive.push([wert(b.a.stumm ? "Ein Funksignal bräuchte" : "Ihr Funksignal braucht"), function () { return dauerText(P.laenge(P.minus(b.ort, erde.ort)) / 299792.458); }]);
      else if (b !== sonne) wLive.push([wert("Sonnenlicht braucht"), function () { return dauerText(P.laenge(b.ort) / 299792.458); }]);
      if (b !== sonne) wLive.push([wert(b.sonde ? "Tempo gegenüber der Sonne" : "Tempo auf der Bahn"), function () { var v = tempo(b); return zahl(v, v < 1 ? 2 : 1) + " km/s"; }]);
      if (b.sonde) wLive.push([wert("Unterwegs seit"), function () { return zahl((Z.zeit - P.spur(b.id).start) / (365.25 * TAG), 1) + " Jahren"; }]);
      b.a.werte.forEach(function (w) { wert(w[0]).textContent = w[0] === "Monde" && b.monde.length ? String(b.monde.length) : w[1]; });
      if (b.k.g >= 0.01) wert("Schwerkraft").textContent = zahl(b.k.g, b.k.g < 10 ? 2 : 1) + " m/s²";
      else if (b.k.g > 0) wert("Schwerkraft").textContent = zahl(b.k.g * 1000, b.k.g < 0.001 ? 2 : 1) + " mm/s²";
      infoMehr.hidden = !b.a.mehr;
      if (b.a.mehr) { infoMehr.href = "../" + b.a.mehr[0]; infoMehr.textContent = b.a.mehr[1]; }
      infoBoden.textContent = b.a.gas ? (b.k.um ? "Zum Dunst" : "Zu den Wolken") : "Zur Oberfläche";
      zeigeInfo(true);
    }
    /* Tempo gegenüber der Sonne bzw. dem Planeten: Ortsänderung in einer Minute */
    function tempo(b) {
      var a = P.ort(b.id, Z.zeit - 30000), c = P.ort(b.id, Z.zeit + 30000);
      if (!a || !c) return 0;
      if (b.um) { a = P.minus(a, P.ort(b.um.id, Z.zeit - 30000)); c = P.minus(c, P.ort(b.um.id, Z.zeit + 30000)); }
      return P.laenge(P.minus(c, a)) / 60;
    }
    var infoZeit = 0, altHier = "";
    function zeigeInfo(sofort) {
      var b = Z.wahl, t = performance.now();
      if (!b || (!sofort && t - infoZeit < 400)) return;
      infoZeit = t;
      wLive.forEach(function (w) { var s = w[1](); if (w[0].textContent !== s) w[0].textContent = s; });
      /* Im Tiefflug: was man hier erleben würde */
      var tief = Z.fokus === b && !Z.flug && Z.h < b.k.r * 0.06 && b !== sonne && !b.sonde && !b.a.knubbel, text = "";
      if (tief) {
        var ab = P.laenge(b.ort), winkel = 2 * Math.asin(695700 / ab) / RAD, mal = Math.pow(AE / ab, 2);
        text = b === erde ? "Du fliegst höher als jedes Flugzeug, aber noch weit unter der Raumstation (400 km). " :
          (b.k.g > 0.15 ? "Hier zeigt eine Waage " + zahl(70 * b.k.g / 9.81, 0) + " kg statt 70 kg. " : b.k.g > 0 ? "Hier zeigt eine Waage nur " + zahl(70000 * b.k.g / 9.81, 0) + " Gramm statt 70 kg. " : "") + "Die Sonne erscheint " +
          (Math.abs(winkel / 0.533 - 1) < 0.04 ? "so groß wie von der Erde aus" : zahl(winkel / 0.533, winkel > 0.2 ? 1 : 2) + "-mal so breit wie von der Erde aus") +
          (Math.abs(mal - 1) < 0.08 ? ". " : " und liefert " + (mal >= 1 ? zahl(mal, 1) + "-mal so viel Licht. " : "nur 1/" + zahl(1 / mal, 0) + " des Lichts. "));
        text += b.a.luftText || "";
      }
      if (text !== altHier) {
        altHier = text; infoHier.hidden = !text; infoHier.textContent = "";
        if (text) infoHier.append(el("p", "sys-hier-kopf", "So wäre es hier"), el("p", null, text));
      }
      infoBoden.hidden = b === sonne || tief || b.sonde || !!b.a.knubbel; infoHin.hidden = Z.fokus === b && !tief && Z.h < b.k.r * 12;
    }
    /* Welcher Körper liegt unter dem Zeiger? */
    function koerperBei(x, y) {
      var bester = null, best = 1e9;
      koerper.forEach(function (b) {
        if (!b.aktiv || !b.da || !b.vorn || !b.zeigbar || b.verdeckt) return;
        var d = Math.hypot(x - b.sx, y - b.sy), grenze = Math.max(b.spx, 16);
        if (d > grenze) return;
        var rang = b.spx > 16 ? b.tiefe : d * 1e-6 * b.tiefe + (b.um ? 1 : 0);      // große Kugeln: die vordere gewinnt
        if (b.spx > 16 ? (bester === null || !bester.gross2 || rang < best) : (bester === null || (!bester.gross2 && d < best))) {
          bester = b; b.gross2 = b.spx > 16; best = b.spx > 16 ? rang : d;
        }
      });
      return bester;
    }

    /* ================================================================
       RUNDFLUG
       ================================================================ */
    function tourSchritt(nr) {
      Z.tour = nr; Z.tourZeit = performance.now();
      var s = TOUR[nr], b = nach[s[0]];
      if (!b || (b.sonde && !P.ort(b.id, Z.zeit))) { if (nr + 1 < TOUR.length) tourSchritt(nr + 1); else beendeTour(); return; }
      if (b === sonne && s[1] > 100) { waehle(null); fliege(sonne, s[1] * sonne.k.r, false, [-1.2, s[1] > 30000 ? 0.55 : 0.8]); }
      else if (s[1] > 100) { waehle(null); fliege(b, s[1] * b.k.r, false, [Z.az, 0.5]); }
      else { waehle(b); fliege(b, s[1] * b.k.r); }
      meldung.textContent = s[2]; meldung.hidden = false; hinweis.hidden = true;
    }
    function starteTour() { jetztWennLive(); bTour.textContent = "Rundflug beenden"; tourSchritt(0); }
    function jetztWennLive() { if (!Z.laeuft) { Z.laeuft = true; zeigeZeitKnoepfe(); } }
    function beendeTour() {
      if (Z.tour < 0) return;
      Z.tour = -1; bTour.textContent = "Rundflug starten"; meldung.hidden = true; hinweis.hidden = false; neu();
    }

    /* ================================================================
       EINGABE: Maus, Finger, Tastatur
       ================================================================ */
    var zeiger = {}, anzahl = 0, zogWeit = false, startX = 0, startY = 0, altAbstand = 0, letzterKlick = 0, letzterKoerper = null;
    function ortIn(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", function (e) {
      eingabe();
      zeiger[e.pointerId] = [e.clientX, e.clientY]; anzahl = Object.keys(zeiger).length;
      if (anzahl === 1) { zogWeit = false; startX = e.clientX; startY = e.clientY; }
      altAbstand = 0;
      try { cv.setPointerCapture(e.pointerId); } catch (f) {}
      try { buehne.focus({ preventScroll: true }); } catch (f) {}
    });
    cv.addEventListener("pointermove", function (e) {
      var alt = zeiger[e.pointerId];
      if (!alt) {                                                    // nur überfahren: Hand-Zeiger und Name
        var o = ortIn(e), b = koerperBei(o[0], o[1]);
        if (b !== Z.hover) { Z.hover = b; cv.style.cursor = b ? "pointer" : ""; neu(); }
        return;
      }
      eingabe();
      if (anzahl === 1) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) { zogWeit = true; beendeTour(); }
        if (zogWeit) drehe(e.clientX - alt[0], e.clientY - alt[1]);
      }
      zeiger[e.pointerId] = [e.clientX, e.clientY];
      if (anzahl === 2) {                                            // zwei Finger: zoomen
        var k = Object.keys(zeiger), a = zeiger[k[0]], c = zeiger[k[1]], ab = Math.hypot(a[0] - c[0], a[1] - c[1]);
        if (altAbstand > 0 && ab > 0) { beendeTour(); zoome(altAbstand / ab); }
        altAbstand = ab; zogWeit = true;
      }
    });
    function los(e) {
      if (!zeiger[e.pointerId]) return;
      delete zeiger[e.pointerId]; anzahl = Object.keys(zeiger).length; altAbstand = 0;
      if (anzahl === 0 && !zogWeit && e.type === "pointerup") {
        var o = ortIn(e), b = koerperBei(o[0], o[1]), t = performance.now();
        if (b && b === letzterKoerper && t - letzterKlick < 450) { beendeTour(); fliege(b); }
        else if (b) { beendeTour(); waehle(b); }
        letzterKlick = t; letzterKoerper = b;
      }
    }
    cv.addEventListener("pointerup", los); cv.addEventListener("pointercancel", los);
    cv.addEventListener("wheel", function (e) {
      e.preventDefault(); eingabe(); beendeTour();
      zoome(Math.exp(klemme(e.deltaY * (e.deltaMode === 1 ? 30 : 1), -400, 400) * 0.0016));
    }, { passive: false });
    buehne.addEventListener("keydown", function (e) {
      if (e.target !== buehne || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key, da = true, planeten = ["sonne", "merkur", "venus", "erde", "mars", "jupiter", "saturn", "uranus", "neptun"];
      eingabe();
      if (k === "ArrowLeft") drehe(40, 0);
      else if (k === "ArrowRight") drehe(-40, 0);
      else if (k === "ArrowUp") drehe(0, 40);
      else if (k === "ArrowDown") drehe(0, -40);
      else if (k === "+" || k === "=") zoome(1 / 1.4);
      else if (k === "-") zoome(1.4);
      else if (k === " ") bLauf.click();
      else if (k === ",") stufe(-1);
      else if (k === ".") stufe(1);
      else if (k === "j" || k === "J") jetzt();
      else if (k === "f" || k === "F") vollbild();
      else if (k === "m" || k === "M") geheZu(nach.mond);
      else if ((k === "v" || k === "V") && nach.voyager1) geheZu(nach.voyager1);
      else if (k === "o" || k === "O") { beendeTour(); var z = Z.wahl || Z.fokus; waehle(z); zurOberflaeche(z); }
      else if (k >= "0" && k <= "8") geheZu(nach[planeten[+k]]);
      else if (k === "Escape" && rahmen.classList.contains("spiel-vollbild")) ersatzVollbild(false);
      else if (k === "Escape") waehle(null);
      else da = false;
      if (da) e.preventDefault();
    });

    /* ----- Vollbild: der ganze Rahmen (wie bei der Karte) ----- */
    function echtesVollbild() { return (document.fullscreenElement || document.webkitFullscreenElement) === rahmen; }
    function ersatzVollbild(an) {
      rahmen.classList.toggle("spiel-vollbild", an);
      document.documentElement.classList.toggle("spiel-vollbild-offen", an);
      nachVollbild();
    }
    function vollbild() {
      if (echtesVollbild()) {
        if (document.exitFullscreen) document.exitFullscreen(); else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if (rahmen.classList.contains("spiel-vollbild")) { ersatzVollbild(false); return; }
      var anfrage = rahmen.requestFullscreen || rahmen.webkitRequestFullscreen;
      if (!anfrage) { ersatzVollbild(true); return; }
      try { var r = anfrage.call(rahmen); if (r && r.catch) r.catch(function () { ersatzVollbild(true); }); } catch (e) { ersatzVollbild(true); }
    }
    function nachVollbild() {
      var an = echtesVollbild() || rahmen.classList.contains("spiel-vollbild");
      rahmen.classList.toggle("flug-voll", an);
      vollEcke.title = an ? "Vollbild beenden (Taste F)" : "Vollbild (Taste F)";
      vollEcke.setAttribute("aria-label", an ? "Vollbild beenden" : "Vollbild");
      vollEcke.classList.toggle("an", an);
      try { buehne.focus({ preventScroll: true }); } catch (e) {}
      neu();
    }
    vollEcke.addEventListener("click", vollbild);
    document.addEventListener("fullscreenchange", nachVollbild);
    document.addEventListener("webkitfullscreenchange", nachVollbild);

    /* ================================================================
       ZEICHNEN
       ================================================================ */
    function passeAn() {
      var b = huelle.clientWidth, h = huelle.clientHeight;
      if (b === breite && h === hoehe || !b || !h) return;
      breite = b; hoehe = h;
      renderer.setSize(b, h, false);
      cv.style.width = "100%"; cv.style.height = "100%";
      kamera.aspect = b / h; neu();
    }
    var fOrt = [0, 0, 0], tmp = new THREE.Vector3(), vX = new THREE.Vector3(), vY = new THREE.Vector3(), vZ = new THREE.Vector3(), sonnenRicht = new THREE.Vector3();
    /* Ort eines Mondes: Die meisten laufen auf einer Ellipse aus den JPL-Daten
       (die Ellipse wird für die Bahnlinie aufgehoben), fünf haben eine eigene Rechnung. */
    function rechneMond(b, ms) {
      if (b.k.mond) { b.bahnW = P.mondBahn(b.id, ms); b.ort = P.plus(b.um.ort, P.bahnPunkt(b.bahnW, b.bahnW.E)); }
      else b.ort = P.ort(b.id, ms);
    }
    function setzeKoerper() {
      var ms = Z.zeit, i, f = Z.fokus, brenn = hoehe / (2 * Math.tan(FOV / 2));
      /* 1. alles, was um die Sonne läuft */
      koerper.forEach(function (b) {
        if (b.um) return;
        var o = P.ort(b.id, ms);
        b.da = !!o; if (o) b.ort = o;
      });
      if (f.um) rechneMond(f, ms);
      fOrt = f.ort;
      koerper.forEach(function (b) { if (!b.um) zuDrei(P.minus(b.ort, fOrt), b.rel); });
      /* 2. Monde: gerechnet wird nur, wenn die Bahn im Bild Platz hat */
      koerper.forEach(function (b) {
        if (!b.um) return;
        b.bahnPx = b.bahnKm * brenn / Math.max(1, b.um.rel.distanceTo(kamera.position));
        b.aktiv = b === f || b === Z.wahl || b.bahnPx > 9;
        if (!b.aktiv) { b.rel.copy(b.um.rel); return; }
        if (b !== f) rechneMond(b, ms);
        zuDrei(P.minus(b.ort, fOrt), b.rel);
      });
      /* 3. Kugeln und Modelle stellen, drehen, beleuchten */
      zuDrei(P.einheit(P.mal(fOrt, -1)), sonnenRicht);
      if (f === sonne) sonnenRicht.set(0, 1, 0);
      sondenLicht.position.copy(sonnenRicht); sondenLicht.target.position.set(0, 0, 0);
      koerper.forEach(function (b, nr) {
        mPos[3 * nr] = b.rel.x; mPos[3 * nr + 1] = b.rel.y; mPos[3 * nr + 2] = b.rel.z;
        var zeigen = b.aktiv && b.da;
        b.spx = zeigen ? b.k.r / Math.max(1e-9, b.rel.distanceTo(kamera.position)) * brenn : 0;
        if (zeigen && (b.k.mond || b.sonde)) zeigen = b === f || b.spx > (b.sonde ? 1.5 : 0.3);
        if (!b.kugel) {
          if (!zeigen) return;
          if (b.sonde) baueSonde(b); else baueKugel(b);
        }
        b.kugel.visible = zeigen;
        if (!zeigen) return;
        b.kugel.position.copy(b.rel);
        if (!b.sonde) b.kugel.scale.setScalar(b.k.r);
        /* Drehung: Pol → y der Kugel, Nullmeridian → x */
        var a = P.achsen(b.id, ms);
        zuDrei(a.pol, vY); zuDrei(a.null, vX); vZ.crossVectors(vX, vY);
        b.kugel.quaternion.setFromRotationMatrix(m4.makeBasis(vX, vY, vZ));
        if (b === sonne || b.sonde) return;
        var u = b.mat.uniforms;
        zuDrei(P.einheit(P.mal(b.ort, -1)), u.uSonne.value);
        u.uSonneObj.value.copy(u.uSonne.value).applyQuaternion(qSoll.copy(b.kugel.quaternion).invert());
        u.uPol.value.copy(vY); u.uMitte.value.copy(b.rel);
        u.uSonneWinkel.value = 695700 / P.laenge(b.ort);
        /* wer kann hier einen Schatten werfen? Planet ↔ seine großen Monde
           (bei mehr als vier: die vier, die der Linie zur Sonne am nächsten stehen) */
        var werfer = b.um ? [b.um] : b.schattenMonde.filter(function (m) { return m.aktiv; });
        if (werfer.length > 4) {
          var zurSonne = P.einheit(P.mal(b.ort, -1));
          werfer.forEach(function (m) { var v = P.minus(m.ort, b.ort), t = P.punkt(v, zurSonne); m.quer = t > 0 ? P.laenge(P.minus(v, P.mal(zurSonne, t))) : 1e12; });
          werfer.sort(function (x, y) { return x.quer - y.quer; });
        }
        for (i = 0; i < 4; i++) {
          var w = werfer[i];
          if (w) { zuDrei(P.minus(w.ort, fOrt), tmp); u.uSchatten.value[i].set(tmp.x, tmp.y, tmp.z, w.k.r); }
          else u.uSchatten.value[i].w = 0;
        }
        u.uSicht.value = Z.h * 45;
        u.uNah.value = Z.fokus === b && !b.a.knubbel ? 1 - weich((Z.h / b.k.r - 0.05) / 0.8) : 0;
        if (b === erde) { u.uWolkenS.value = Z.wolken && b.wolkenDa ? 0.85 : 0; u.uWolkenDreh.value = (ms / TAG * 0.02) % 1; }
      });
      markenGeo.attributes.position.needsUpdate = true;
      setzeSchweif();
      /* Funkstrecke von der gewählten Sonde zur Erde */
      var s = Z.wahl && Z.wahl.sonde && Z.wahl.da ? Z.wahl : null;
      funk.visible = !!s && Z.spuren;
      if (funk.visible) {
        funkPos[0] = s.rel.x; funkPos[1] = s.rel.y; funkPos[2] = s.rel.z; funkPos[3] = erde.rel.x; funkPos[4] = erde.rel.y; funkPos[5] = erde.rel.z;
        funkGeo.attributes.position.needsUpdate = true;
      }
    }
    var halley = nach.halley, halleyNr = koerper.indexOf(halley), seite3 = new THREE.Vector3(), weg3 = new THREE.Vector3();
    function setzeSchweif() {
      if (!halley) return;
      var ab = P.laenge(halley.ort) / AE, stark = klemme((3.4 - ab) / 2.8, 0, 1);
      halley.schweif = stark;
      mGroesse[halleyNr] = halley.a.px * 2.2 * (1 + 2.2 * stark);
      markenGeo.attributes.aGroesse.needsUpdate = true;
      schweif.visible = stark > 0.01;
      if (!schweif.visible) return;
      var L = 1.1e8 * stark * stark + 2e6, W = L * 0.5;
      zuDrei(P.einheit(halley.ort), weg3);                             // von der Sonne weg
      seite3.copy(halley.rel).sub(kamera.position).cross(weg3).normalize().multiplyScalar(W);
      [[-1, -0.03], [1, -0.03], [-1, 1], [1, 1]].forEach(function (e, i) {
        schweifPos[3 * i] = halley.rel.x + seite3.x * e[0] + weg3.x * L * e[1];
        schweifPos[3 * i + 1] = halley.rel.y + seite3.y * e[0] + weg3.y * L * e[1];
        schweifPos[3 * i + 2] = halley.rel.z + seite3.z * e[0] + weg3.z * L * e[1];
      });
      schweifGeo.attributes.position.needsUpdate = true;
      // aus der Nähe und beim Blick längs durch den Schweif ausblenden, sonst füllt die Fläche das ganze Bild
      var blick = seite3.copy(halley.rel).sub(kamera.position), abstand = blick.length(), laengs = Math.abs(blick.dot(weg3)) / (abstand || 1);
      schweif.material.uniforms.uAlpha.value = 0.9 * stark * weich((abstand / L - 0.15) / 0.9) * (1 - Math.pow(laengs, 6));
    }
    function setzeBahnen() {
      var ms = Z.zeit;
      koerper.forEach(function (b) {
        if (b === sonne) return;
        if (!b.aktiv || !b.da || (!Z.bahnen && !b.sonde) || (b.sonde && !Z.spuren)) { if (b.bahn) b.bahn.visible = false; return; }
        var i, p, a, abstandKam = b.rel.distanceTo(kamera.position), gewaehlt = Z.wahl === b || Z.hover === b;
        if (b.sonde) {
          /* Flugbahn der Sonde: ganze Tabelle, bis jetzt hell, danach blass */
          if (!b.bahn) baueSpur(b);
          var S = b.spurDaten, jetztT = P.tage(ms), sp = b.spurPos, sa = b.spurAlpha;
          for (i = 0; i < b.spurN; i++) {
            sp[3 * i] = S.p[3 * i] - fOrt[0]; sp[3 * i + 1] = S.p[3 * i + 2] - fOrt[2]; sp[3 * i + 2] = -(S.p[3 * i + 1] - fOrt[1]);
            sa[i] = S.t[i] <= jetztT ? 0.85 : 0.2;
          }
          b.bahn.visible = true;
          b.bahnMat.uniforms.uAlpha.value = (gewaehlt || Z.fokus === b ? 1 : 0.6) * weich((abstandKam - 30) / 300);
          b.bahn.geometry.attributes.position.needsUpdate = true; b.bahn.geometry.attributes.aAlpha.needsUpdate = true;
          return;
        }
        if (b.um) {
          a = weich((b.bahnPx - 12) / 30) * weich((abstandKam / b.k.r - 3) / 6);
          /* kleine Monde: blasse Linien; steht die Kamera mitten im Schwarm (Bahn viel größer als das Bild), verschwinden sie */
          if (b.klein && !gewaehlt) a *= Z.schwarm ? (b.k.r >= 40 ? 0.7 : 0.42) * (1 - weich((b.bahnPx / hoehe - 1.2) / 2.5)) : 0;
        } else a = weich((abstandKam / b.k.r - 3) / 6);                  // nah am Planeten stört die Linie
        if (a <= 0.01) { if (b.bahn) b.bahn.visible = false; return; }
        if (!b.bahn) baueBahn(b);
        b.bahn.visible = true;
        var pos = b.bahnPos, nP = b.bahnN, w, hier, umRel;
        if (b.um && !b.k.mond) {
          /* Mond, Io, Europa, Ganymed, Kallisto: die letzten Orte gegenüber dem Planeten, an dessen heutigen Ort gehängt */
          umRel = b.um.rel;
          var dt = b.k.tage * TAG / nP;
          for (i = 0; i <= nP; i++) {
            p = i === 0 ? P.minus(b.ort, b.um.ort) : P.minus(P.ort(b.id, ms - i * dt), P.ort(b.um.id, ms - i * dt));
            pos[3 * i] = umRel.x + p[0]; pos[3 * i + 1] = umRel.y + p[2]; pos[3 * i + 2] = umRel.z - p[1];
          }
        } else {
          /* Ellipse ab dem heutigen Ort rückwärts (Monde: gegen ihre Laufrichtung, die steckt in der Ellipse) */
          w = b.um ? b.bahnW : P.bahn(b.id, ms); hier = P.bahnPunkt(w, w.E);
          for (i = 0; i <= nP; i++) {
            p = P.bahnPunkt(w, w.E - i * 2 * Math.PI / nP);
            pos[3 * i] = b.rel.x + (p[0] - hier[0]); pos[3 * i + 1] = b.rel.y + (p[2] - hier[2]); pos[3 * i + 2] = b.rel.z - (p[1] - hier[1]);
          }
        }
        b.bahnMat.uniforms.uAlpha.value = a * (gewaehlt ? 1 : 0.62);
        b.bahn.geometry.attributes.position.needsUpdate = true;
      });
    }
    var pv = new THREE.Vector3();
    function setzeSchilder() {
      var brenn = hoehe / (2 * Math.tan(FOV / 2)), grosse = [], mit = [];
      koerper.forEach(function (b, nr) {
        if (!b.aktiv || !b.da) { mAlpha[nr] = 0; b.vorn = false; b.zeigbar = false; b.verdeckt = false; if (b.schild) b.schild.soll = 0; return; }
        var ab = b.rel.distanceTo(kamera.position);
        pv.copy(b.rel).project(kamera);
        b.vorn = pv.z < 1 && pv.z > -1; b.tiefe = ab;
        b.sx = (pv.x * 0.5 + 0.5) * breite; b.sy = (-pv.y * 0.5 + 0.5) * hoehe;
        if (b.spx >= 3) grosse.push(b);
        /* Monde zeigen sich erst, wenn ihre Bahn im Bild Platz hat */
        b.zeigbar = !b.um || b.bahnPx > 14 || b === Z.fokus || b === Z.wahl;
        b.verdeckt = false;
        /* Marke: verschwindet, sobald die Kugel selbst groß genug ist */
        mAlpha[nr] = b.zeigbar ? (1 - weich((b.spx - b.a.px * 0.5) / (b.a.px * 0.8))) * (b.klein ? 0.8 : 1) : 0;
        if (b === sonne) mAlpha[nr] *= 0;                            // die Sonne hat ihren Lichtschein
        var zeigen = Z.namen && b.zeigbar && b.vorn && b.spx < 60 && Z.wahl !== b;
        /* kleine Monde: Name nur, wenn genug Platz ist oder der Zeiger darauf steht */
        if (zeigen && b.klein) zeigen = b === Z.hover || b.spx > 1.5 || b.bahnPx > (b.k.r >= 40 || b.um.monde.length <= 8 ? 45 : 1e9);
        if (!zeigen && !b.schild) return;
        var s = schildFuer(b);
        s.welt.copy(b.rel);
        s.soll = zeigen ? 1 : 0; s.rang = (b === Z.hover ? 100 : 0) + (b.sonde ? 8 : b.um ? (b.klein ? 0 : 2) : 10) + b.a.px;
        if (zeigen) mit.push(b);
      });
      /* Steht ein Körper hinter einer großen Kugel, verschwinden Marke und Name */
      koerper.forEach(function (b, nr) {
        if (!b.aktiv || !b.da) return;
        grosse.forEach(function (c) {
          if (c === b || c.tiefe > b.tiefe) return;
          pv.copy(b.rel).sub(kamera.position).normalize();
          var t = tmp.copy(c.rel).sub(kamera.position).dot(pv);
          if (t > 0 && tmp.addScaledVector(pv, -t).length() < c.k.r) b.verdeckt = true;
        });
        if (b.verdeckt) { mAlpha[nr] = 0; if (b.schild) b.schild.soll = 0; }
      });
      /* Namen, die sich überdecken würden: der wichtigere bleibt */
      mit.forEach(function (b) {
        if (!b.schild.soll) return;
        mit.forEach(function (c) {
          if (c !== b && c.schild.soll && c.schild.rang > b.schild.rang && Math.abs(c.sx - b.sx) < 70 && Math.abs(c.sy - b.sy) < 16) b.schild.soll = 0;
        });
      });
      koerper.forEach(function (b) { if (b.schild) { b.schild.alpha = b.schild.soll; b.schild.el.classList.toggle("karte-hover", b === Z.hover); } });
      /* Stationen der gewählten Sonde */
      etappen.forEach(function (e) {
        var an = Z.namen && Z.spuren && e.sonde.da && (Z.wahl === e.sonde || Z.fokus === e.sonde) && e.ms <= Z.zeit && e.sonde.rel.distanceTo(kamera.position) > 1e6;
        e.schild.alpha = an ? 1 : 0;
        if (an) zuDrei(P.minus(e.ort, fOrt), e.schild.welt);
      });
      markenGeo.attributes.aAlpha.needsUpdate = true;
      wahlSchild.alpha = Z.wahl && Z.wahl.da && Z.wahl.spx < 60 ? 1 : 0;
      if (Z.wahl) {
        wahlSchild.welt.copy(Z.wahl.rel);
        if (wahlSchild.text !== Z.wahl.name) { wahlSchild.text = Z.wahl.name; wahlSchild.el.querySelector(".uni-schild-text").textContent = Z.wahl.name; }
      }
      schilder.aktualisiere(kamera, breite, hoehe);
    }
    var altZeit = 0;
    function bild(t) {
      requestAnimationFrame(bild);
      if (!Z.sichtbar) { altZeit = t; return; }
      passeAn();
      var dt = Math.min(0.1, (t - altZeit) / 1000); altZeit = t;
      /* Zeit weiterdrehen */
      if (Z.live) { Z.zeit = Date.now(); }
      else if (Z.laeuft) { Z.zeit = klemme(Z.zeit + (Z.rueck ? -1 : 1) * TEMPI[stufeNr][0] * dt * 1000, FRUEH, SPAET); }
      var sek = Math.floor(Z.zeit / 1000);
      if (Z.laeuft && (TEMPI[stufeNr][0] > 1 || sek !== bild.sek)) neu();
      bild.sek = sek;
      if (Z.tour >= 0 && t - Z.tourZeit > 9500) { if (Z.tour + 1 < TOUR.length) tourSchritt(Z.tour + 1); else beendeTour(); }
      if (Z.flug) neu();
      if (!Z.neu) return;
      Z.neu = false;
      var t0 = performance.now();
      setzeKamera(t);
      setzeKoerper();
      setzeBahnen();
      /* Lichtschein der Sonne: aus der Ferne eine feste Größe im Bild */
      var abS = sonne.rel.distanceTo(kamera.position), gr = Math.max(sonne.k.r * 3, abS * 0.035);
      schein.position.copy(sonne.rel); schein.quaternion.copy(kamera.quaternion); schein.scale.setScalar(gr);
      schein.material.uniforms.uAlpha.value = 0.75;
      himmelKamera.quaternion.copy(kamera.quaternion); himmelKamera.aspect = kamera.aspect;
      if (versatz) himmelKamera.setViewOffset(breite, hoehe, -versatz, 0, breite, hoehe); else himmelKamera.clearViewOffset();
      himmelKamera.updateProjectionMatrix();
      if (linien) linien.visible = Z.linien;
      setzeSchilder();
      zeigeHud(); zeigeInfo();
      Z.rechenzeit = performance.now() - t0;                          // für Tests: Millisekunden ohne das Zeichnen selbst
      renderer.clear();
      renderer.render(himmel, himmelKamera);
      renderer.clearDepth();
      renderer.render(szene, kamera);
      /* Sonden-Modelle: zweiter Durchgang nur für die nächsten 50 km */
      if (sonden.some(function (b) { return b.kugel && b.kugel.visible; })) {
        var nahAlt = kamera.near;
        kamera.near = Math.max(1e-4, Math.min(1, Z.h * 0.2)); kamera.far = 50; kamera.updateProjectionMatrix();
        renderer.clearDepth();
        renderer.render(nah, kamera);
        kamera.near = nahAlt; kamera.far = 2e13; kamera.updateProjectionMatrix();
      }
    }

    /* ----- Adresse: #<körper>, dazu &oberflaeche, &zeit=…, &tempo=…, &sofort ----- */
    function ausAdresse() {
      var hoeheAdr = 0, teile = decodeURIComponent((location.hash || "").slice(1)).split("&"), sofort = teile.indexOf("sofort") >= 0, ziel = nach[teile[0]];
      teile.forEach(function (x) {
        var m = /^zeit=(.+)$/.exec(x), ms = m && Date.parse(m[1]);
        if (ms && isFinite(ms)) { Z.zeit = klemme(ms, FRUEH, SPAET); Z.live = false; }
        m = /^tempo=(\d+)$/.exec(x);
        if (m) { Z.live = false; TEMPI.forEach(function (s, i) { if (s[0] <= +m[1]) stufeNr = i; }); }
        if (x === "pause") { Z.live = false; Z.laeuft = false; }
        if (x === "linien") Z.linien = true;
        m = /^hoehe=([\d.]+)$/.exec(x);                              // Höhe in Radien des Ziels (für Tests und Links)
        if (m) hoeheAdr = +m[1];
      });
      setzeKoerperOrte();
      if (teile[0] === "alles") ueberblick(true, true);
      else if (teile[0] === "sonden") ueberblick(2, true);
      else if (ziel && ziel.sonde && !P.ort(ziel.id, Z.zeit)) ueberblick(false, true);
      else if (!ziel) ueberblick(false, true);
      else { waehle(ziel); if (teile.indexOf("oberflaeche") >= 0) zurOberflaeche(ziel, sofort || true); else fliege(ziel, hoeheAdr ? hoeheAdr * ziel.k.r : null, sofort || wenig); }
    }
    function setzeKoerperOrte() { koerper.forEach(function (b) { var o = P.ort(b.id, Z.zeit); b.da = !!o; if (o) b.ort = o; }); }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { Z.sichtbar = e[e.length - 1].isIntersecting; neu(); }).observe(buehne);
    }
    window.addEventListener("resize", neu);
    passeAn();
    ausAdresse();
    zeigeZeitKnoepfe(); zeigeZiele();
    requestAnimationFrame(bild);
    /* für Tests: Zustand lesen und Zeit setzen */
    window.SonnensystemModell = { Z: Z, koerper: koerper, bild: bild, geheZu: geheZu, ueberblick: ueberblick, fliege: fliege, zurOberflaeche: zurOberflaeche, waehle: waehle, nach: nach, neu: neu };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buehne = document.querySelector('.uni-buehne[data-universum="sonnensystem"]');
    if (buehne) start(buehne);
  });
})();
