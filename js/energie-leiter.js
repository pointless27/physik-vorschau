/* =========================================================================
   ENERGIE-LEITER (themen/energie-leiter.html)
   =========================================================================
   Ein Energiestrahl im Weltall, oben viel Energie, unten wenig (Umbau
   2026-12-27, Wunsch des Betreibers). Jeder Querstrich steht für eine
   Zehnerpotenz der gewählten Einheit, also für zehnmal so viel wie die
   Sprosse darunter. Die Stationen (Beispiele) hängen als Karte mit kleinem Bild an ihrer
   Sprosse; ein Klick klappt die Erklärung auf. Über der Leiter klebt der
   Einheiten-Umschalter (EINHEITEN). „Alles damit vergleichen“ in einer
   Station macht diese Station zum Maßstab. Der Umrechner ordnet eine
   eigene Energie ein.

   Start im Alltag (2026-12-27): Zuerst sind nur die Stationen zwischen
   ALLTAG_VON und ALLTAG_BIS zu sehen. Die Knöpfe am oberen und unteren Ende
   klappen den Rest aus (zeigeRest).

   Neue Station: Eintrag in ENERGIEN (Wert in Joule, Reihenfolge egal, es
   wird sortiert). bild = Name der Zeichnung in js/energie-leiter-bilder.js.
   themen = ids von Themenseiten (höchstens zwei); verlinkt wird nur, was
   online ist. rund: true → „rund“ vor dem Wert (Schätzungen). Alle Werte
   mit Python nachgerechnet (Schritt 73, 298 und 392).
   Aussehen: css/teile/werkzeuge.css (Abschnitt Energie-Leiter).
   ========================================================================= */
(function () {
  "use strict";

  var ENERGIEN = [
    { name: "Ein Photon deines WLANs", bild: "wlan", wert: 1.59e-24, zusatz: "bei 2,4 GHz", gruppe: "Teilchen", themen: ["photoeffekt", "em-wellen"],
      text: "Funkwellen bestehen wie Licht aus Photonen. Jedes trägt nach Planck die Energie E = h · f, und bei so niedriger Frequenz ist das winzig. Funkwellen können darum keine Moleküle aufbrechen." },
    { name: "Ein Luftmolekül bei Zimmertemperatur", bild: "molekuel", wert: 6.07e-21, zusatz: "Mittelwert bei 20 °C", gruppe: "Teilchen", themen: ["ideales-gas"],
      text: "So viel Bewegungsenergie hat ein Stickstoff- oder Sauerstoffmolekül im Mittel. Die Temperatur ist nichts anderes als ein Maß für diese Energie." },
    { name: "Ein Photon grünen Lichts", bild: "gruen", wert: 3.75e-19, zusatz: "2,3 eV bei 530 nm", gruppe: "Teilchen", themen: ["photoeffekt"],
      text: "Genug, um in deinem Auge ein Sehpigment umzuklappen. Das ist rund 60-mal mehr als die Wärmeenergie eines Moleküls. Deshalb leuchten Dinge bei Zimmertemperatur nicht sichtbar." },
    { name: "Ein Wasserstoffatom ionisieren", bild: "ionisieren", wert: 2.18e-18, zusatz: "13,6 eV", gruppe: "Teilchen", themen: ["wasserstoffatom", "molekuelbindung"],
      text: "Diese Energie braucht man, um das Elektron ganz vom Proton zu lösen. Chemische Bindungen liegen in derselben Größenordnung, bei einigen Elektronenvolt. Darum kann ultraviolettes Licht Moleküle zerstören, sichtbares Licht fast nie." },
    { name: "Ein Röntgenphoton beim Arzt", bild: "roentgen", wert: 9.61e-15, zusatz: "60 keV", gruppe: "Teilchen", themen: ["roentgen", "strahlung-materie"],
      text: "Über zwanzigtausendmal mehr als ein Photon sichtbaren Lichts. Darum gehen Röntgenstrahlen durch Weichteile hindurch und werden erst von Knochen merklich geschluckt." },
    { name: "Die Masse eines Elektrons", bild: "elektron", wert: 8.19e-14, zusatz: "511 keV, E = mc²", gruppe: "Teilchen", themen: ["relativistische-dynamik"],
      text: "Nach Einstein ist Masse eine Form von Energie. Trifft ein Elektron auf ein Positron, sein Antiteilchen, entstehen zwei Photonen mit je 511 keV. Davon lebt die PET-Untersuchung im Krankenhaus." },
    { name: "Eine Kernfusion", bild: "fusion", wert: 2.82e-12, zusatz: "17,6 MeV", gruppe: "Teilchen", themen: ["spaltung-fusion", "sonne"],
      text: "Verschmelzen ein Deuterium- und ein Tritiumkern zu Helium, wird so viel frei. Diese Reaktion wollen Fusionskraftwerke wie ITER nutzen." },
    { name: "Ein Urankern wird gespalten", bild: "spaltung", wert: 3.20e-11, zusatz: "rund 200 MeV", gruppe: "Teilchen", themen: ["spaltung-fusion", "bindungsenergie"],
      text: "Die Reaktion im Kernkraftwerk. Pro Kern wird rund 50 Millionen Mal so viel frei wie beim Verbrennen eines Kohlenstoffatoms (etwa 4 eV)." },
    { name: "Die Masse eines Protons", bild: "proton", wert: 1.50e-10, zusatz: "938 MeV, E = mc²", gruppe: "Teilchen", themen: ["standardmodell"],
      text: "Nur etwa ein Prozent davon stammt aus der Masse seiner drei Quarks. Der Rest ist Bewegungs- und Feldenergie in seinem Inneren." },
    { name: "Eine fliegende Mücke", bild: "muecke", wert: 3.1e-7, zusatz: "2,5 mg bei 0,5 m/s", gruppe: "Alltag",
      text: "Bewegungsenergie E = ½ m v². Klein, aber verteilt auf einige hundert Trillionen Atome. Pro Atom bleibt viel weniger als die Wärmeenergie eines Luftmoleküls." },
    { name: "Ein Proton im LHC", bild: "lhc", wert: 1.09e-6, zusatz: "6,8 TeV", gruppe: "Teilchen", themen: ["relativistische-dynamik", "standardmodell"],
      text: "So viel Energie hat ein einzelnes Proton im größten Teilchenbeschleuniger der Welt am CERN. Gut das Dreifache der Mücke, aber in einem einzigen Teilchen. Das ist über 7000-mal seine Ruheenergie, es fliegt also fast mit Lichtgeschwindigkeit." },
    { name: "Ein Tastendruck", bild: "taste", wert: 2.4e-3, zusatz: "0,6 N über 4 mm", gruppe: "Alltag", themen: ["arbeit-leistung"],
      text: "Arbeit ist Kraft mal Weg: Du drückst eine Taste mit etwa 0,6 Newton vier Millimeter tief." },
    { name: "Einen Apfel einen Meter hochheben", bild: "apfel", wert: 0.981, zusatz: "100 g, E = m g h", gruppe: "Alltag", themen: ["energieerhaltung"],
      text: "So kannst du dir ein Joule merken: Es ist ungefähr die Lageenergie, die ein Apfel gewinnt, wenn du ihn vom Tisch auf Kopfhöhe hebst." },
    { name: "Ein harter Tennisaufschlag", bild: "tennis", wert: 88, zusatz: "57 g bei 200 km/h", gruppe: "Alltag",
      text: "Die Bewegungsenergie wächst mit dem Quadrat der Geschwindigkeit. Der leichte Ball hat darum fast hundertmal so viel Energie wie der gehobene Apfel." },
    { name: "Usain Bolt in vollem Lauf", bild: "laeufer", wert: 7.1e3, zusatz: "94 kg bei 12,3 m/s", gruppe: "Alltag", themen: ["energieerhaltung"],
      text: "Seine Bewegungsenergie zwischen 60 und 80 Metern im Weltrekordlauf 2009, als er am schnellsten war." },
    { name: "Ein voller Handy-Akku", bild: "akku", wert: 6.2e4, zusatz: "17 Wh", gruppe: "Technik",
      text: "4500 mAh bei 3,85 V. Erstaunlich wenig: nur etwa ein Siebzehntel dessen, was in einem Schokoriegel steckt." },
    { name: "Ein Auto mit 100 km/h", bild: "auto", wert: 5.8e5, zusatz: "1,5 t", gruppe: "Technik", themen: ["energieerhaltung"],
      text: "Beim Bremsen wird diese Bewegungsenergie in den Bremsscheiben zu Wärme. Bei doppelter Geschwindigkeit ist es viermal so viel." },
    { name: "Ein Schokoriegel", bild: "schoko", wert: 1.046e6, zusatz: "50 g, 250 kcal", gruppe: "Alltag",
      text: "Genug für rund 150-mal Usain Bolts Bewegungsenergie, wenn deine Muskeln ohne Verluste arbeiten würden. Tatsächlich wird nur etwa ein Viertel zu Bewegung, der Rest zu Wärme." },
    { name: "Eine Kilowattstunde", bild: "kwh", wert: 3.6e6, zusatz: "1 kWh", gruppe: "Technik", themen: ["arbeit-leistung"],
      text: "Die Einheit auf der Stromrechnung: ein Gerät mit 1000 Watt eine Stunde lang. So viel wie dreieinhalb Schokoriegel." },
    { name: "Dein Energiebedarf an einem Tag", bild: "essen", wert: 8.37e6, zusatz: "2000 kcal", gruppe: "Alltag",
      text: "Über den Tag verteilt arbeitet dein Körper also ungefähr wie eine 100-Watt-Glühbirne." },
    { name: "Ein Liter Benzin", bild: "benzin", wert: 3.2e7, zusatz: "verbrannt", gruppe: "Technik",
      text: "Fast viermal dein Tagesbedarf in einer Flasche. Diese enorme Energiedichte macht Benzin so schwer ersetzbar." },
    { name: "Ein Blitz", bild: "blitz", wert: 1e9, zusatz: "", gruppe: "Erde", rund: true, themen: ["gewitter"],
      text: "Klingt gewaltig, reicht aber nur für etwa 280 kWh. Das ist ungefähr ein Monat Strom für einen Haushalt. Der Blitz ist so zerstörerisch, weil er seine Energie in Millisekunden abgibt." },
    { name: "Ein Jahr Strom für einen Haushalt", bild: "haus", wert: 1.26e10, zusatz: "3500 kWh", gruppe: "Technik",
      text: "Etwa so viel verbraucht ein Haushalt mit drei Personen in Deutschland im Jahr." },
    { name: "Die Raumstation ISS im Flug", bild: "iss", wert: 1.23e13, zusatz: "420 t bei 7,66 km/s", gruppe: "Technik", themen: ["kepler"],
      text: "Ihre Bewegungsenergie. Raumkapseln brauchen einen Hitzeschild, weil genau diese Energie beim Abbremsen in der Atmosphäre zu Wärme wird." },
    { name: "Ein Kernkraftwerk an einem Tag", bild: "kraftwerk", wert: 1.21e14, zusatz: "1,4 GW elektrisch", gruppe: "Technik", themen: ["spaltung-fusion"],
      text: "Die elektrische Energie, die ein großer Kraftwerksblock in 24 Stunden liefert. Weil nur etwa ein Drittel der Wärme zu Strom wird, verschwinden dafür im Reaktor knapp vier Gramm Masse." },
    { name: "Ein Jahr Strom für Deutschland", bild: "mast", wert: 1.8e18, zusatz: "rund 500 TWh", gruppe: "Technik",
      text: "Der gesamte Stromverbrauch des Landes in einem Jahr." },
    { name: "Das Erdbeben vor Japan 2011", bild: "erdbeben", wert: 2e18, zusatz: "Magnitude 9", gruppe: "Erde", rund: true, themen: ["tsunami"],
      text: "So viel Energie hat das Tōhoku-Beben als Erdbebenwellen abgestrahlt, geschätzt aus seiner Magnitude. Fast genau der Jahresstrom Deutschlands, freigesetzt in wenigen Minuten." },
    { name: "Der Energieverbrauch der Menschheit in einem Jahr", bild: "menschheit", wert: 6.2e20, zusatz: "rund 620 EJ", gruppe: "Erde",
      text: "Alle Primärenergie zusammen: Öl, Kohle, Gas, Kernkraft und erneuerbare Energien." },
    { name: "Sonnenlicht auf der Erde in einer Stunde", bild: "sonnenlicht", wert: 6.25e20, zusatz: "1361 W/m² auf die Erdscheibe", gruppe: "Erde", themen: ["sonne"],
      text: "In einer einzigen Stunde trifft so viel Sonnenenergie auf die Erde, wie die Menschheit in einem ganzen Jahr verbraucht." },
    { name: "Der Asteroid, der die Dinosaurier auslöschte", bild: "asteroid", wert: 3e23, zusatz: "vor 66 Millionen Jahren", gruppe: "Erde", rund: true, themen: ["einschlaege"],
      text: "Die Schätzungen für den Einschlag von Chicxulub schwanken stark. Ein oft genannter Wert sind 75 Millionen Megatonnen TNT. Das entspricht dem Energieverbrauch der Menschheit von rund 500 Jahren." },
    { name: "Ein Riesen-Flare auf der Sonne", bild: "flare", wert: 1e25, zusatz: "wie 1859", gruppe: "Weltall", rund: true, themen: ["weltraumwetter"],
      text: "Die größten Ausbrüche auf der Sonne setzen so viel in wenigen Minuten frei. Beim Carrington-Ereignis 1859 sprühten Telegrafenleitungen Funken, und Polarlichter waren bis in die Karibik zu sehen. Trotzdem ist das nur etwa ein Vierzigstel dessen, was die Sonne in jeder Sekunde ohnehin abstrahlt." },
    { name: "Die Sonne in einer Sekunde", bild: "sonne", wert: 3.83e26, zusatz: "Leuchtkraft × 1 s", gruppe: "Weltall", themen: ["sonne", "sternentwicklung"],
      text: "Dafür verwandelt sie in jeder Sekunde gut vier Millionen Tonnen Masse in Energie, durch Kernfusion in ihrem Kern." },
    { name: "Die Drehung der Erde", bild: "drehung", wert: 2.14e29, zusatz: "Rotationsenergie", gruppe: "Erde", themen: ["gezeiten", "drehbewegung"],
      text: "Die Gezeiten bremsen die Erde ganz langsam ab: Ein Tag wird pro Jahrhundert knapp zwei Millisekunden länger." },
    { name: "Die Erde auf ihrer Bahn", bild: "bahn", wert: 2.65e33, zusatz: "29,8 km/s um die Sonne", gruppe: "Weltall", themen: ["erde-rast", "kepler"],
      text: "Die Bewegungsenergie unseres ganzen Planeten. Sie ist über zehntausendmal größer als die seiner Drehung." },
    { name: "Eine Supernova", bild: "supernova", wert: 1e44, zusatz: "Bewegungsenergie der Hülle", gruppe: "Weltall", rund: true, themen: ["sternleichen", "sternenstaub"],
      text: "Wenn der Kern eines schweren Sterns kollabiert, fliegt die Hülle mit dieser Energie davon. Das sichtbare Licht macht davon nur etwa ein Hundertstel aus. Den Löwenanteil tragen die Neutrinos fort, sie haben weiter oben eine eigene Sprosse." },
    { name: "Die Sonne in ihrem ganzen Leben", bild: "leben", wert: 1.21e44, zusatz: "10 Milliarden Jahre", gruppe: "Weltall", themen: ["sternentwicklung", "sonne"],
      text: "Alles, was die Sonne in ihren zehn Milliarden Jahren als gewöhnlicher Stern abstrahlt, grob mit ihrer heutigen Leuchtkraft gerechnet. Eine Supernova gibt ihrer Hülle fast ebenso viel in Sekunden mit." },
    { name: "Die Masse der Sonne", bild: "sonnenmasse", wert: 1.79e47, zusatz: "E = mc²", gruppe: "Weltall", themen: ["relativistische-dynamik"],
      text: "Die ganze Sonne in Energie umgerechnet. In ihrem Leben setzt sie davon weniger als ein Promille wirklich um." },
    { name: "Ein Photon vom Nachglühen des Urknalls", bild: "urknall", wert: 1.06e-22, zusatz: "bei 160 GHz", gruppe: "Weltall", themen: ["hintergrundstrahlung"],
      text: "Die Hintergrundstrahlung war einmal oranges Licht eines 3000 Grad heißen Gases. Die Ausdehnung des Universums hat ihre Wellen seither rund 1100-fach gedehnt, heute sind es Mikrowellen mit winziger Photonenenergie. In jedem Kubikzentimeter um dich herum sind etwa 400 davon unterwegs." },
    { name: "Die Masse eines Higgs-Teilchens", bild: "higgs", wert: 2.0e-8, zusatz: "125 GeV, E = mc²", gruppe: "Teilchen", themen: ["standardmodell"],
      text: "So viel Energie muss bei einem Zusammenstoß mindestens an einem Punkt zusammenkommen, damit ein Higgs-Teilchen entstehen kann. Es ist 133-mal so schwer wie ein Proton. Deshalb fand man es erst 2012 am LHC." },
    { name: "Das energiereichste je gemessene Teilchen", bild: "kosmisch", wert: 51, zusatz: "3,2 · 10²⁰ eV, 1991", gruppe: "Teilchen", themen: ["myonen"],
      text: "1991 traf über Utah ein einzelnes Teilchen der kosmischen Strahlung die Lufthülle, vermutlich ein Atomkern. Es trug so viel Bewegungsenergie wie ein Baseball bei knapp 100 km/h und fast 50 Millionen Mal so viel wie ein Proton im LHC. Woher solche Teilchen kommen, weiß bis heute niemand genau." },
    { name: "Ein Gramm Masse, ganz in Energie verwandelt", bild: "klammer", wert: 8.99e13, zusatz: "E = mc²", gruppe: "Technik", themen: ["relativistische-dynamik"],
      text: "Eine Büroklammer wiegt etwa ein Gramm. Ihre Ruheenergie würde eine Kleinstadt mit 7000 Haushalten ein Jahr lang mit Strom versorgen. Die Atombombe von Hiroshima setzte weniger frei: Dort wurden nur etwa 0,7 Gramm Masse zu Energie." },
    { name: "Die Erde in ihre Einzelteile zerlegen", bild: "zerlegen", wert: 2.49e32, zusatz: "Bindungsenergie der Schwerkraft", gruppe: "Erde", rund: true, themen: ["gravitation"],
      text: "So viel Arbeit müsste man gegen die Schwerkraft aufbringen, um alles Material der Erde weit auseinander zu tragen. Erst das macht anschaulich, wie stark die Sonne ist: Sie strahlt diese Energie in einer guten Woche ab." },

    { name: "Der Ausbruch eines Magnetars", bild: "magnetar", wert: 1e39, zusatz: "27. Dezember 2004", gruppe: "Weltall", rund: true, themen: ["sternleichen"],
      text: "Ein Neutronenstern mit extrem starkem Magnetfeld strahlte in einer Fünftelsekunde so viel Gammastrahlung ab wie die Sonne in fast hunderttausend Jahren. Obwohl er einige zehntausend Lichtjahre entfernt ist, hat der Blitz die obere Lufthülle der Erde messbar verändert." },
    { name: "Die Neutrinos einer Supernova", bild: "neutrinos", wert: 3e46, zusatz: "in etwa zehn Sekunden", gruppe: "Weltall", rund: true, themen: ["sternleichen"],
      text: "Rund 99 Prozent der Energie eines Sternkollapses tragen Neutrinos fort, Teilchen, die fast alles ungehindert durchqueren. Das ist über 200-mal so viel, wie die Sonne in ihrem ganzen Leben abstrahlt. 1987 fing man von einer Supernova in einer Nachbargalaxie zwei Dutzend davon ein." },
    { name: "Zwei Schwarze Löcher verschmelzen", bild: "loecher", wert: 5.4e47, zusatz: "3 Sonnenmassen, 2015", gruppe: "Weltall", themen: ["gravitationswellen", "schwarze-loecher"],
      text: "Beim Ereignis GW150914 wurden in Sekundenbruchteilen drei Sonnenmassen als Gravitationswellen abgestrahlt. Es war die erste direkte Messung von Gravitationswellen überhaupt." }
  ];

  /* Dieser Ausschnitt (in Joule) ist beim Öffnen der Seite zu sehen:
     vom Tastendruck bis zum Liter Benzin */
  var ALLTAG_VON = 1e-3, ALLTAG_BIS = 1e8;

  /* Einheiten des Umschalters. wert = so viele Joule ist eine Einheit.
     satz erklärt die Einheit in einem Satz (steht unter den Knöpfen). */
  var EINHEITEN = [
    { id: "J", knopf: "Joule", kurz: "J", wert: 1,
      satz: "1 Joule (J): So viel brauchst du, um einen Apfel einen Meter hochzuheben." },
    { id: "kWh", knopf: "kWh", kurz: "kWh", wert: 3.6e6,
      satz: "1 Kilowattstunde (kWh): Ein Föhn mit 1000 Watt läuft eine Stunde. Die Einheit auf der Stromrechnung." },
    { id: "kcal", knopf: "kcal", kurz: "kcal", wert: 4184,
      satz: "1 Kilokalorie (kcal): So viel erwärmt einen Liter Wasser um ein Grad. Die Einheit auf Lebensmitteln." },
    { id: "eV", knopf: "eV", kurz: "eV", wert: 1.602176634e-19,
      satz: "1 Elektronenvolt (eV): So viel gewinnt ein Elektron an einer Batterie mit einem Volt. Die Einheit für einzelne Teilchen." },
    { id: "TNT", knopf: "Tonnen TNT", kurz: "t TNT", wert: 4.184e9,
      satz: "1 Tonne TNT: So viel wird frei, wenn eine Tonne des Sprengstoffs TNT explodiert. Die Einheit für Explosionen." },
    { id: "riegel", knopf: "Schokoriegel", kurz: "Schokoriegel", wert: 1.046e6,
      satz: "1 Schokoriegel: 50 Gramm mit 250 kcal. Keine echte Einheit, aber eine, die man sich vorstellen kann." }
  ];

  /* Einheiten des Umrechners (Eingabe) */
  var EINGABE_EINHEITEN = [
    ["J", 1], ["kJ", 1e3], ["MJ", 1e6], ["GJ", 1e9],
    ["Wh", 3600], ["kWh", 3.6e6], ["MWh", 3.6e9], ["TWh", 3.6e15],
    ["kcal", 4184], ["eV", 1.602176634e-19], ["keV", 1.602176634e-16],
    ["MeV", 1.602176634e-13], ["GeV", 1.602176634e-10], ["TeV", 1.602176634e-7],
    ["Tonnen TNT", 4.184e9], ["Schokoriegel", 1.046e6], ["kg Masse (E = mc²)", 8.987551787e16]
  ];

  /* ----- Zahlen als Text ----- */
  var HOCH = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function hoch(n) { return String(n).split("").map(function (c) { return HOCH[c] || c; }).join(""); }
  /* Kommazahl ohne überflüssige Nullen: 1,50 → 1,5 und 2,00 → 2 */
  function komma(x, stellen) {
    var s = x.toFixed(stellen);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s.replace(".", ",");
  }
  /* drei gültige Stellen für eine Zahl zwischen 1 und 1000 */
  function drei(m) { return m < 10 ? komma(m, 2) : (m < 100 ? komma(m, 1) : String(Math.round(m))); }
  function potenz(x, stellen) {
    var e = Math.floor(Math.log10(x) + 1e-9);
    var m = Number((x / Math.pow(10, e)).toPrecision(stellen || 2));
    if (m >= 10) { m /= 10; e += 1; }
    return (m === 1 ? "" : komma(m, 2) + " · ") + "10" + hoch(e);
  }
  /* Eine Zahl in Ziffern (Wunsch des Betreibers 2026-12-27: keine
     Zahlwörter): 0,98 · 7100 · 62 000, ab einer Million und unter einem
     Hundertstel als Zehnerpotenz (3,6 · 10⁶). */
  function zahlWort(x) {
    x = Number(x.toPrecision(3));
    if (x >= 1e6 || x < 0.01) return potenz(x, 3);
    if (x >= 1e4) return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\u202f");   /* schmales Leerzeichen ohne Umbruch */
    return drei(x);
  }
  function malWort(f) { return zahlWort(f) + "-mal"; }
  /* Name mitten im Satz: „eine Kilowattstunde“ statt „Eine …“ */
  function imSatz(name) {
    return name.replace(/^(Ein|Eine|Einen|Dein|Die|Der|Das|Zwei)\b/, function (w) { return w.toLowerCase(); });
  }
  /* Name als Maßstab: ohne Artikel („Blitz“, „Sonne in einer Sekunde“) */
  function ohneArtikel(name) {
    return name.replace(/^(Ein|Eine|Einen|Die|Der|Das)\s+/, "");
  }

  function wenigBewegung() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function merke(schluessel, wert) {
    try {
      if (wert === undefined) return window.localStorage.getItem(schluessel);
      window.localStorage.setItem(schluessel, wert);
    } catch (e) { /* privates Fenster: dann eben ohne Merken */ }
    return null;
  }

  function baue() {
    var S = window.Seite, el = S.el;
    var BILDER = window.EL_BILDER || {};
    var liste = ENERGIEN.slice().sort(function (a, b) { return a.wert - b.wert; });
    liste.forEach(function (x, i) { x.nr = i; });

    var leiter = document.getElementById("el-leiter");
    var wahl = document.getElementById("el-wahl");
    var einheit = EINHEITEN[0];          /* gewählte Einheit (oder ein Maßstab) */
    var ganz = { oben: false, unten: false };   /* Rest der Leiter ausgeklappt? */
    var offen = {};                      /* aufgeklappte Sprossen (nr → true) */
    var teile = {};                      /* nr → { sprosse, karte, knopf } der aktuellen Leiter */

    function bild(x, klasse) {
      var b = el("span", klasse);
      b.innerHTML = '<svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">' + (BILDER[x.bild] || "") + "</svg>";
      return b;
    }
    /* Betrag in der gewählten Einheit */
    function betrag(w, u) {
      u = u || einheit;
      return zahlWort(w / u.wert) + " " + u.kurz;
    }

    /* ----- Einheiten-Umschalter ----- */
    var knoepfe = el("div", "el-knoepfe");
    knoepfe.setAttribute("role", "group");
    knoepfe.setAttribute("aria-label", "Einheit der Energie");
    var satz = el("p", "el-einheit-satz");
    wahl.append(el("span", "el-wahl-titel", "Einheit"), knoepfe, satz);

    function zeichneWahl() {
      knoepfe.textContent = "";
      knoepfe.scrollLeft = 0;
      if (einheit.mass) {
        var m = el("button", "el-chip el-chip-mass", "Maßstab: " + einheit.name + " ✕");
        m.type = "button";
        m.setAttribute("aria-pressed", "true");
        m.setAttribute("aria-label", "Maßstab " + einheit.name + " beenden");
        m.addEventListener("click", function () { setze(EINHEITEN[0]); });
        knoepfe.append(m);
      }
      EINHEITEN.forEach(function (u) {
        var b = el("button", "el-chip", u.knopf);
        b.type = "button";
        b.setAttribute("aria-pressed", u === einheit ? "true" : "false");
        b.addEventListener("click", function () { setze(u); });
        knoepfe.append(b);
      });
      satz.textContent = einheit.satz;
    }

    /* Einheit wechseln: Leiter neu bauen und die Sprosse, die gerade in der
       Mitte des Fensters steht, an ihrem Platz halten. */
    function setze(u) {
      var anker = null, vorher = 0;
      liste.forEach(function (x) {
        var t = teile[x.nr];
        if (!t) return;
        var r = t.sprosse.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.55 && (anker === null || r.top > vorher)) { anker = x.nr; vorher = r.top; }
      });
      var sichtbar = leiter.getBoundingClientRect();
      var inLeiter = sichtbar.top < window.innerHeight * 0.5 && sichtbar.bottom > 0;
      einheit = u;
      if (!u.mass) merke("el-einheit", u.id);
      zeichneWahl();
      zeichneLeiter();
      rechne();
      if (inLeiter && anker !== null && teile[anker]) {
        window.scrollBy(0, teile[anker].sprosse.getBoundingClientRect().top - vorher);
      }
    }

    /* ----- Die Leiter -----
       Ein Querstrich je Zehnerpotenz der gewählten Einheit: Jede steht
       für zehnmal so viel wie die darunter. Die Stationen (Beispiele) stehen
       auf der Sprosse ihrer Zehnerpotenz; teilen sich mehrere eine Sprosse,
       bekommt jede weitere eine dünne Zwischensprosse. Oben ist viel. */
    var PFEIL = '<svg class="el-pfeil" viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
                '<path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    function stufeVon(x) {
      return Math.floor(Math.log10(Number((x.wert / einheit.wert).toPrecision(3))) + 1e-9);
    }
    function klappe(nr, auf) {
      var t = teile[nr];
      if (auf === undefined) auf = !offen[nr];
      offen[nr] = auf;
      t.knopf.setAttribute("aria-expanded", auf ? "true" : "false");
      t.sprosse.classList.toggle("offen", auf);
    }

    function baueSprosse(x) {
      var nr = x.nr;
      var sp = el("article", "el-sprosse");
      sp.id = "sprosse-" + (nr + 1);
      sp.setAttribute("data-gruppe", x.gruppe);

      /* Marke auf der Leiter: hier hängt die Station */
      var feld = el("span", "el-punkt");

      var karte = el("div", "el-karte");
      var kopf = el("h3", "el-kopf");
      var knopf = el("button", "el-knopf");
      knopf.type = "button";
      knopf.id = "el-knopf-" + (nr + 1);
      knopf.setAttribute("aria-expanded", "false");
      knopf.setAttribute("aria-controls", "el-inhalt-" + (nr + 1));
      var titel = el("span", "el-titel");
      titel.append(el("span", "el-gruppe", x.gruppe), el("span", "el-name", x.name));
      var wert = el("span", "el-wert", (x.rund ? "rund " : "") + betrag(x.wert));
      knopf.append(titel, wert, bild(x, "el-bild"));
      knopf.insertAdjacentHTML("beforeend", PFEIL);
      knopf.addEventListener("click", function () { klappe(nr); });
      kopf.append(knopf);

      var inhalt = el("div", "el-inhalt");
      inhalt.id = "el-inhalt-" + (nr + 1);
      inhalt.setAttribute("role", "region");
      inhalt.setAttribute("aria-labelledby", knopf.id);
      var innen = el("div", "el-innen");
      if (x.zusatz) innen.append(el("p", "el-zusatz", x.zusatz));
      innen.append(el("p", "el-text", x.text));

      /* Vergleich mit der Station darunter */
      if (nr > 0) {
        var f = x.wert / liste[nr - 1].wert;
        var v = el("p", "el-mehr");
        v.append(f < 1.15 ? "Fast genau so viel wie die Station darunter: " : malWort(f) + " so viel wie die Station darunter: ",
                 el("strong", null, imSatz(liste[nr - 1].name)), ".");
        innen.append(v);
      }

      /* dieselbe Energie in allen Einheiten */
      var tab = el("dl", "el-einheiten");
      EINHEITEN.forEach(function (u) {
        var zeile = el("div", u === einheit ? "aktiv" : null);
        zeile.append(el("dt", null, u.knopf), el("dd", null, betrag(x.wert, u)));
        tab.append(zeile);
      });
      innen.append(tab);

      var fuss = el("div", "el-fuss");
      var mass = el("button", "el-mass", "Alles damit vergleichen");
      mass.type = "button";
      mass.addEventListener("click", function () {
        var name = ohneArtikel(x.name);
        setze({ mass: true, name: name, kurz: "× " + name, wert: x.wert,
                satz: "Maßstab: " + x.name + ". Jede Zahl sagt jetzt, wie oft diese Energie in der Station steckt." });
      });
      fuss.append(mass);
      /* Links auf die Themenseiten, nur auf solche, die online sind */
      (x.themen || []).map(S.findeThema).filter(function (f) {
        return f && f.thema.status === "online";
      }).forEach(function (f) {
        var a = el("a", "el-link", f.thema.titel + " →");
        a.href = S.ROOT + f.thema.datei;
        fuss.append(a);
      });
      innen.append(fuss);
      inhalt.append(innen);
      karte.append(kopf, inhalt);

      sp.append(feld, karte);
      teile[nr] = { sprosse: sp, karte: karte, knopf: knopf };
      return sp;
    }

    function zeichneLeiter() {
      leiter.textContent = "";
      teile = {};
      var nach = {};
      var kMin = Infinity, kMax = -Infinity;
      liste.forEach(function (x) {
        if ((x.wert > ALLTAG_BIS && !ganz.oben) || (x.wert < ALLTAG_VON && !ganz.unten)) return;
        var k = stufeVon(x);
        (nach[k] = nach[k] || []).push(x);
        kMin = Math.min(kMin, k);
        kMax = Math.max(kMax, k);
      });
      var stufen = el("div", "el-stufen");
      leiter.append(stufen);
      stufen.append(el("div", "el-holm"));
      if (ganz.oben) {
        stufen.append(el("p", "el-oben", "Ganz oben: die größten Energien, die man je gemessen hat. Nach unten wird es mit jedem Querstrich zehnmal weniger."));
      } else {
        stufen.append(restKnopf("oben", "Weiter nach oben klettern ↑", "Vom Blitz über die Sonne bis zu zwei Schwarzen Löchern"));
      }

      for (var k = kMax; k >= kMin; k--) {
        var stufe = el("div", "el-stufe");
        var da = nach[k];
        if (da) {
          for (var i = da.length - 1; i >= 0; i--) stufe.append(baueSprosse(da[i]));
        } else {
          stufe.classList.add("leer");
          /* Mitte einer langen Lücke: sagen, wie groß der Sprung ist */
          var o = k, u = k;
          while (!nach[o + 1] && o < kMax) o++;
          while (!nach[u - 1] && u > kMin) u--;
          if (o - u >= 1 && k === Math.floor((o + u) / 2)) {
            var oben = nach[o + 1][0], unten = nach[u - 1][nach[u - 1].length - 1];
            var luecke = el("p", "el-luecke");
            luecke.append(el("strong", null, (o - u + 1) + " Striche ohne Station"),
              " Die nächste Station oben hat " + malWort(oben.wert / unten.wert) + " so viel Energie wie die nächste unten.");
            stufe.append(luecke);
          }
        }
        var holz = el("div", "el-holz");
        holz.append(el("span", "el-balken"), el("span", "el-marke", zahlWort(Math.pow(10, k)) + " " + einheit.kurz));
        stufe.append(holz);
        stufen.append(stufe);
      }
      var fuss = el("div", "el-boden");
      if (ganz.unten) {
        fuss.append(el("p", null, "Ganz unten: Weniger Energie als ein Funk-Lichtteilchen hat auf dieser Leiter nichts."));
        var hoch1 = el("button", "el-sprung-knopf", "Zurück nach ganz oben ↑");
        hoch1.type = "button";
        /* Ziel ist der Anfang der Bühne. Nicht den Umschalter nehmen: Der
           klebt (position: sticky) und meldet deshalb seine Lage im Fenster,
           nicht seinen Platz auf der Seite (Fehler bis 2026-12-27). */
        hoch1.addEventListener("click", function () {
          rolle(leiter.parentNode, -(wahl.getBoundingClientRect().bottom + 12));
        });
        fuss.append(hoch1);
      } else {
        fuss.append(restKnopf("unten", "Weiter nach unten klettern ↓", "Von der Mücke über den Atomkern bis zum Lichtteilchen deines WLANs"));
      }
      leiter.append(fuss);

      Object.keys(offen).forEach(function (nr) { if (offen[nr] && teile[nr]) klappe(Number(nr), true); });
    }

    /* Knopf am Ende des Ausschnitts, der den Rest ausklappt */
    function restKnopf(richtung, text, zeile) {
      var kasten = el("div", "el-rest el-rest-" + richtung);
      var b = el("button", "el-sprung-knopf", text);
      b.type = "button";
      b.addEventListener("click", function () { zeigeRest(richtung); });
      kasten.append(b, el("p", null, zeile));
      return kasten;
    }
    /* Rest ausklappen. Die Station am Rand des Ausschnitts bleibt dabei an
       ihrem Platz, damit man von dort weiterklettern kann. */
    function zeigeRest(richtung) {
      var nummern = Object.keys(teile).map(Number);
      var rand = richtung === "oben" ? Math.max.apply(null, nummern) : Math.min.apply(null, nummern);
      var vorher = teile[rand].sprosse.getBoundingClientRect().top;
      ganz[richtung] = true;
      zeichneLeiter();
      window.scrollBy({ top: teile[rand].sprosse.getBoundingClientRect().top - vorher, behavior: "instant" });
      /* Tastatur: Der gedrückte Knopf ist weg, weiter bei der nächsten Station */
      var naechste = teile[rand + (richtung === "oben" ? 1 : -1)];
      if (naechste) naechste.knopf.focus({ preventScroll: true });
    }

    function rolle(ziel, versatz) {
      var oben = window.scrollY + ziel.getBoundingClientRect().top + (versatz || 0);
      window.scrollTo({ top: Math.max(0, oben), behavior: wenigBewegung() ? "auto" : "smooth" });
    }
    /* Sprung aus dem Umrechner: hinscrollen und aufklappen */
    function springe(nr) {
      if (!teile[nr]) {
        ganz[liste[nr].wert > ALLTAG_BIS ? "oben" : "unten"] = true;
        zeichneLeiter();
      }
      klappe(nr, true);
      rolle(teile[nr].sprosse, -(wahl.getBoundingClientRect().height + 90));
    }

    /* ----- Umrechner ----- */
    var eingabe = document.getElementById("el-zahl");
    var auswahl = document.getElementById("el-einheit");
    var ausgabe = document.getElementById("el-ergebnis");
    EINGABE_EINHEITEN.forEach(function (u) {
      var o = el("option", null, u[0]);
      o.value = String(u[1]);
      auswahl.append(o);
    });
    auswahl.value = String(3.6e6);

    function lies(text) {
      var s = text.replace(/\s/g, "").replace(/,/g, ".").replace(/[·×x*]/g, "*");
      var m = s.match(/^([0-9]*\.?[0-9]+)?(?:\*?10\^?([−-]?\d+)|e([−-]?\d+))?$/i);
      if (!m || (!m[1] && !m[2])) return NaN;
      var basis = m[1] ? parseFloat(m[1]) : 1;
      var ex = m[2] || m[3];
      return basis * (ex ? Math.pow(10, parseInt(ex.replace("−", "-"), 10)) : 1);
    }

    function rechne() {
      var w = lies(eingabe.value) * parseFloat(auswahl.value);
      ausgabe.textContent = "";
      if (!isFinite(w) || w <= 0) {
        ausgabe.append(el("p", "el-hinweis", "Gib eine positive Zahl ein, zum Beispiel 2,5 oder 3e8 oder 10^20."));
        return;
      }
      var kopf = el("p", "el-ergebnis-wert");
      kopf.append("= ", el("strong", null, betrag(w)));
      ausgabe.append(kopf);
      if (einheit.id !== "J") ausgabe.append(el("p", "el-neben", "Das sind " + betrag(w, EINHEITEN[0]) + "."));
      /* die drei nächsten Stationen (nach dem Verhältnis) */
      var nah = liste.map(function (x) { return { x: x, d: Math.abs(Math.log10(x.wert / w)) }; })
        .sort(function (a, b) { return a.d - b.d; }).slice(0, 3);
      var ul = el("ul", "el-vergleich");
      nah.forEach(function (n) {
        var r = w / n.x.wert;
        var li = el("li");
        var b = el("button", "el-zu", r >= 0.9 ? imSatz(n.x.name) : n.x.name);
        b.type = "button";
        b.addEventListener("click", function () { springe(n.x.nr); });
        if (r >= 0.9 && r <= 1.1) li.append("etwa so viel wie ", b);
        else if (r > 1) li.append(malWort(r) + " so viel wie ", b);
        else li.append(b, ": " + malWort(1 / r) + " so viel");
        ul.append(li);
      });
      ausgabe.append(ul);
    }
    eingabe.addEventListener("input", rechne);
    auswahl.addEventListener("change", rechne);

    /* ----- Start ----- */
    var gemerkt = merke("el-einheit");
    EINHEITEN.forEach(function (u) { if (u.id === gemerkt) einheit = u; });
    zeichneWahl();
    zeichneLeiter();
    rechne();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("el-leiter") && window.Seite) baue();
  });
})();
