/* =========================================================================
   INTERAKTIVE GRAFIKEN DER SEITE themen/astrophysik/sternentwicklung.html
   =========================================================================
   Modelle: sternenleben (seit 2026-12-18, ersetzt hrspur).
   Einbinden im <head> der Seite, NACH js/interaktiv.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/sternentwicklung.js"></script>
   Bausteine (leinwand, zeichenflaeche, knopf …) kommen aus js/interaktiv.js
   über das Objekt Interaktiv (hier kurz I); Liste in _doku/modelle.md.
   ========================================================================= */

(function (I) {
  "use strict";

  var s = I.s, h = I.h, zahl = I.zahl, begrenze = I.begrenze, txt = I.txt,
      zeichenflaeche = I.zeichenflaeche, werteLeiste = I.werteLeiste, geruest = I.geruest,
      tausender = I.tausender, auswahl = I.auswahl, markiere = I.markiere, hoch10 = I.hoch10,
      knopf = I.knopf, abspieler = I.abspieler, leinwand = I.leinwand, farbe = I.farbe,
      rgba = I.rgba, mische = I.mische, zufall = I.zufall, linienzug = I.linienzug;

  
  var T_SONNE = 5772, AE = 215.03, LJ = 1.36e7, KM_RS = 695700;   // R☉ pro AE, R☉ pro Lichtjahr, km pro R☉

  var STOFFE = {
    H: ["Wasserstoff", "stern-h"], Hm: ["Wasserstoff und Helium, gemischt", "stern-hm"],
    He: ["Helium", "stern-he"], CO: ["Kohlenstoff, Sauerstoff", "stern-co"],
    ONe: ["Sauerstoff, Neon", "stern-one"], Si: ["Silizium, Schwefel", "stern-si"],
    Fe: ["Eisen, Nickel", "stern-fe"], N: ["Neutronen", "stern-n"]
  };

  var STERNE = [
    {
      knopf: "Roter Zwerg (0,12 M☉)", name: "Roter Zwerg", masse: 0.12,
      ende: "Weißer Zwerg aus Helium",
      phasen: [
        { name: "Protostern", kurz: "Geburt", kern: "noch keine Fusion",
          text: "Eine kühle Gaskugel schrumpft. Sie leuchtet allein von der Energie, die beim Schrumpfen frei wird." },
        { name: "Hauptreihe", kurz: "Hauptreihe", kern: "Wasserstoff → Helium",
          text: "Wasserstoff verschmilzt zu Helium. Der ganze Stern wird ständig umgewälzt, deshalb verbraucht er fast seinen gesamten Vorrat, und das extrem sparsam. Proxima Centauri, unser nächster Nachbarstern, ist heute so ein Stern." },
        { name: "Blauer Zwerg", kurz: "Blauer Zwerg", kern: "Wasserstoff → Helium",
          text: "Gegen Ende wird der Stern heißer und heller. Ein Roter Riese wird er nie, dafür ist er zu leicht. Kein Roter Zwerg ist bisher so alt geworden: Das Universum ist erst 13,8 Milliarden Jahre alt." },
        { name: "Weißer Zwerg", kurz: "Weißer Zwerg", kern: "keine Fusion mehr",
          text: "Die Fusion erlischt. Übrig bleibt eine Kugel aus Helium, zwei- bis dreimal so groß wie die Erde, die über Billionen Jahre auskühlt." }
      ],
      k: [
        { ph: 0, t: 1e5, T: 2900, L: 0.08, v: 2.6, m: 0.12, s: "H:1", b: "", sch: 1 },
        { ph: 0, t: 1e7, T: 3000, L: 0.008, v: 0.8, m: 0.12, s: "H:1", b: "", sch: 0.5, w: 0.6 },
        { ph: 1, t: 5e8, T: 3040, L: 0.0017, v: 0.5, m: 0.12, s: "H:1", b: "0", w: 0.5 },
        { ph: 1, t: 4.85e9, T: 3040, L: 0.0017, v: 0.5, m: 0.12, s: "H:1", b: "0", heute: "Proxima Centauri heute", w: 0.5 },
        { ph: 1, t: 1e12, T: 3100, L: 0.002, v: 0.5, m: 0.12, s: "Hm:1", b: "0", w: 0.8 },
        { ph: 2, t: 3e12, T: 3600, L: 0.006, v: 0.5, m: 0.12, s: "Hm:1", b: "0", w: 0.8 },
        { ph: 2, t: 4e12, T: 5000, L: 0.02, v: 0.5, m: 0.12, s: "Hm:1", b: "0", w: 0.8 },
        { ph: 3, t: 4.1e12, T: 8000, L: 0.01, v: 0.25, m: 0.12, s: "He:1", b: "", w: 0.7 },
        { ph: 3, t: 4.2e12, T: 12000, R: 0.025, v: 0.045, m: 0.12, s: "He:1", b: "", w: 0.6 },
        { ph: 3, t: 6e12, T: 6000, R: 0.025, v: 0.045, m: 0.12, s: "He:1", b: "", w: 0.6 },
        { ph: 3, t: 1e13, T: 4000, R: 0.025, v: 0.045, m: 0.12, s: "He:1", b: "", w: 0.5 }
      ]
    },
    {
      knopf: "Sonne (1 M☉)", name: "Sonne", masse: 1,
      ende: "Weißer Zwerg aus Kohlenstoff und Sauerstoff",
      phasen: [
        { name: "Protostern", kurz: "Geburt", kern: "noch keine Fusion",
          text: "Aus einem Klumpen der Gaswolke wird eine Gaskugel, umgeben von einer Staubscheibe, aus der später die Planeten entstehen. Sie schrumpft und heizt sich dabei auf." },
        { name: "Hauptreihe", kurz: "Hauptreihe", kern: "Wasserstoff → Helium",
          text: "Im Kern verschmilzt Wasserstoff zu Helium. Schwerkraft und Gasdruck halten sich die Waage, der Stern bleibt Milliarden Jahre fast gleich. Langsam wird er heller: Heute strahlt die Sonne 40 % stärker als bei ihrer Geburt." },
        { name: "Unterriese", kurz: "Unterriese", kern: "Wasserstoff in einer Schale",
          text: "Im Kern ist der Wasserstoff aufgebraucht. Der Heliumkern schrumpft, Wasserstoff brennt jetzt in einer Schale um ihn herum. Der Stern bläht sich langsam auf." },
        { name: "Roter Riese", kurz: "Roter Riese", kern: "Wasserstoff in einer Schale",
          text: "Die Schale brennt immer heftiger, die Hülle bläht sich gewaltig auf und kühlt ab. Merkur und Venus werden verschluckt. Ein starker Sternwind trägt ein Viertel der Masse fort." },
        { name: "Heliumbrennen", kurz: "Helium", kern: "Helium → Kohlenstoff, Sauerstoff",
          text: "Der entartete Heliumkern zündet schlagartig (Helium-Flash), danach brennt Helium ruhig zu Kohlenstoff und Sauerstoff. Der Stern schrumpft auf etwa zehn Sonnenradien." },
        { name: "Asymptotischer Riesenast", kurz: "AGB", kern: "Helium und Wasserstoff in zwei Schalen",
          text: "Auch das Helium im Kern ist verbraucht. Zwei Schalen brennen, der Stern bläht sich ein zweites Mal auf, pulsiert und bläst seine Hülle als Sternwind davon." },
        { name: "Planetarischer Nebel", kurz: "Nebel", kern: "Fusion erlischt",
          text: "Der heiße, nackte Kern liegt frei. Sein ultraviolettes Licht bringt die davonziehende Hülle zum Leuchten: ein planetarischer Nebel, etwa ein Lichtjahr groß. Nach einigen 10 000 Jahren verblasst er." },
        { name: "Weißer Zwerg", kurz: "Weißer Zwerg", kern: "keine Fusion mehr",
          text: "Zurück bleibt ein Weißer Zwerg: gut eine halbe Sonnenmasse in einer Kugel so groß wie die Erde. Ihn hält das Gedränge der Elektronen. Er kühlt über Milliarden Jahre aus." }
      ],
      k: [
        { ph: 0, t: 1e5, T: 4000, L: 10, v: 14, m: 1, s: "H:1", b: "", sch: 1 },
        { ph: 0, t: 1e6, T: 4300, L: 2, v: 6, m: 1, s: "H:1", b: "", sch: 0.8, w: 0.5 },
        { ph: 0, t: 1e7, T: 4600, L: 0.6, v: 3, m: 1, s: "H:1", b: "", sch: 0.4, w: 0.5 },
        { ph: 1, t: 4e7, T: 5600, L: 0.7, v: 2.4, m: 1, s: "H:1", b: "0", w: 0.4 },
        { ph: 1, t: 4.6e9, T: 5772, L: 1, v: 2.4, m: 1, s: "He:0.04 H:1", b: "0", heute: "Sonne heute", w: 0.9 },
        { ph: 2, t: 1e10, T: 5800, L: 1.8, v: 2.6, m: 1, s: "He:0.1 H:1", b: "0", w: 0.9 },
        { ph: 3, t: 1.09e10, T: 5000, L: 2.3, v: 4, m: 1, s: "He:0.12 H:1", b: "0.12", w: 0.8 },
        { ph: 3, t: 1.16e10, T: 4500, L: 30, v: 25, m: 1, s: "He:0.25 H:1", b: "0.25", w: 0.6 },
        { ph: 3, t: 1.21e10, T: 3800, L: 500, v: 130, m: 0.9, s: "He:0.42 H:1", b: "0.42", w: 0.5 },
        { ph: 4, t: 1.217e10, T: 3100, L: 2500, v: 290, m: 0.72, s: "He:0.65 H:1", b: "0.65", w: 0.6 },
        { ph: 4, t: 1.21701e10, T: 4800, L: 45, v: 32, m: 0.72, s: "CO:0.02 He:0.65 H:1", b: "0 0.65", sprung: true, w: 0.5 },
        { ph: 5, t: 1.228e10, T: 4600, L: 60, v: 32, m: 0.72, s: "CO:0.38 He:0.66 H:1", b: "0 0.66", w: 0.7 },
        { ph: 5, t: 1.232e10, T: 3600, L: 1000, v: 200, m: 0.7, s: "CO:0.72 He:0.78 H:1", b: "0.72 0.78", w: 0.5 },
        { ph: 6, t: 1.2335e10, T: 3150, L: 3300, v: 300, m: 0.62, s: "CO:0.88 He:0.9 H:1", b: "0.88 0.9", neb: 300, nebA: 0, w: 0.6 },
        { ph: 6, t: 1.2335003e10, T: 30000, L: 4000, v: 5e6, m: 0.55, s: "CO:0.97 He:1", b: "0.97", neb: 2.7e6, nebA: 1, w: 0.5 },
        { ph: 6, t: 1.233501e10, T: 100000, L: 3000, v: 1.4e7, m: 0.55, s: "CO:0.97 He:1", b: "0.97", neb: 9e6, nebA: 1, w: 0.5 },
        { ph: 7, t: 1.233503e10, T: 110000, L: 100, v: 4e7, m: 0.55, s: "CO:0.97 He:1", b: "", neb: 2.7e7, nebA: 0.35, w: 0.5 },
        { ph: 7, t: 1.2336e10, T: 60000, R: 0.0128, v: 0.035, m: 0.55, s: "CO:0.97 He:1", b: "", neb: 3e7, nebA: 0, w: 0.6 },
        { ph: 7, t: 1.25e10, T: 25000, R: 0.0128, v: 0.035, m: 0.55, s: "CO:0.97 He:1", b: "", w: 0.4 },
        { ph: 7, t: 1.33e10, T: 10000, R: 0.0128, v: 0.035, m: 0.55, s: "CO:0.97 He:1", b: "", w: 0.4 },
        { ph: 7, t: 2e10, T: 5000, R: 0.0128, v: 0.035, m: 0.55, s: "CO:0.97 He:1", b: "", w: 0.4 }
      ]
    },
    {
      knopf: "Überriese (15 M☉)", name: "Stern mit 15 Sonnenmassen", masse: 15,
      ende: "Supernova, dann Neutronenstern", tk: 1.3002e7,
      phasen: [
        { name: "Protostern", kurz: "Geburt", kern: "noch keine Fusion",
          text: "Ein schwerer Klumpen der Wolke stürzt zusammen und sammelt rasch weiteres Gas ein. Schon nach rund 100 000 Jahren zündet die Fusion." },
        { name: "Hauptreihe", kurz: "Hauptreihe", kern: "Wasserstoff → Helium (CNO-Zyklus)",
          text: "Ein blauweißer Stern, 20 000-mal so hell wie die Sonne. Er verbrennt seinen Wasserstoff so verschwenderisch, dass er nach elf bis zwölf Millionen Jahren am Ende ist." },
        { name: "Weg zum Überriesen", kurz: "Übergang", kern: "Wasserstoff in einer Schale",
          text: "Der Kern schrumpft, die Hülle bläht sich in wenigen 10 000 Jahren auf das Vierzigfache auf. Der Stern wird rot." },
        { name: "Roter Überriese", kurz: "Überriese", kern: "Helium → Kohlenstoff, Sauerstoff",
          text: "Helium brennt im Kern, Wasserstoff in einer Schale. Die Hülle reicht weiter als die Marsbahn. So sieht Beteigeuze im Orion heute aus." },
        { name: "Kohlenstoffbrennen", kurz: "C", kern: "Kohlenstoff → Neon, Magnesium",
          text: "Ab jetzt tragen Neutrinos fast die ganze Energie aus dem Kern davon. Die Brennstufen rasen ab, von außen merkt man nichts: Die Hülle reagiert viel zu langsam." },
        { name: "Neon- und Sauerstoffbrennen", kurz: "Ne, O", kern: "Neon, Sauerstoff → Silizium",
          text: "Neon hält kein Jahr, Sauerstoff gut zwei Jahre. Um den Kern liegen jetzt Schalen wie bei einer Zwiebel, jede brennt ihren eigenen Stoff." },
        { name: "Siliziumbrennen", kurz: "Si", kern: "Silizium → Eisen",
          text: "In 18 Tagen wird Silizium zu Eisen. Aus Eisen lässt sich durch Verschmelzen keine Energie mehr gewinnen: Der Kern wächst, und nichts heizt ihn mehr." },
        { name: "Kernkollaps und Supernova", kurz: "Supernova", kern: "Eisenkern stürzt ein",
          text: "In einer Viertelsekunde stürzt der Eisenkern zu einem Neutronenstern zusammen. Die Stoßwelle braucht einen Tag bis zur Oberfläche, dann leuchtet der Stern wochenlang so hell wie eine Milliarde Sonnen." },
        { name: "Neutronenstern", kurz: "Neutronenstern", kern: "Neutronen, keine Fusion",
          text: "Übrig bleibt ein Neutronenstern: anderthalb Sonnenmassen in einer Kugel von 24 Kilometern Durchmesser. Er dreht sich rasend schnell und sendet als Pulsar zwei Strahlen aus." }
      ],
      k: [
        { ph: 0, t: 1e4, T: 4500, L: 3000, v: 200, m: 15, s: "H:1", b: "", sch: 1 },
        { ph: 1, t: 1e5, T: 31000, L: 20000, v: 12, m: 15, s: "H:1", b: "0", sch: 0, w: 0.7 },
        { ph: 1, t: 6e6, T: 29000, L: 28000, v: 14, m: 14.8, s: "He:0.15 H:1", b: "0", w: 1.0 },
        { ph: 2, t: 1.1e7, T: 24000, L: 40000, v: 25, m: 14.6, s: "He:0.27 H:1", b: "0.27", w: 1.0 },
        { ph: 2, t: 1.103e7, T: 8000, L: 50000, v: 260, m: 14.5, s: "He:0.27 H:1", b: "0.27", w: 0.4 },
        { ph: 3, t: 1.105e7, T: 4000, L: 60000, v: 1100, m: 14.4, s: "He:0.28 H:1", b: "0 0.28", w: 0.4 },
        { ph: 3, t: 1.25e7, T: 3600, L: 1e5, v: 1600, m: 13, s: "CO:0.12 He:0.31 H:1", b: "0 0.31", heute: "Beteigeuze heute", w: 0.7 },
        { ph: 4, r: 2000, T: 3500, L: 1.2e5, v: 1800, m: 12.5, s: "CO:0.2 He:0.33 H:1", b: "0 0.2 0.33", w: 0.7 },
        { ph: 5, r: 3.3, T: 3500, L: 1.2e5, v: 1800, m: 12.5, s: "ONe:0.1 CO:0.2 He:0.33 H:1", b: "0 0.1 0.2 0.33", w: 0.8 },
        { ph: 6, r: 0.05, T: 3500, L: 1.2e5, v: 1800, m: 12.5, s: "Si:0.11 ONe:0.18 CO:0.24 He:0.33 H:1", b: "0 0.11 0.18 0.24 0.33", w: 0.8 },
        { ph: 7, r: 0, T: 3500, L: 1.2e5, v: 1800, m: 12.5, s: "Fe:0.12 Si:0.14 ONe:0.2 CO:0.25 He:0.34 H:1", b: "0.12 0.14 0.2 0.25 0.34", w: 0.8 },
        { ph: 7, n: 1e-8, T: 3500, L: 1.2e5, v: 1800, m: 12.5, s: "N:0.11 Si:0.14 ONe:0.2 CO:0.25 He:0.34 H:1", b: "", w: 0.4 },
        { ph: 7, n: 0.003, T: 20000, L: 3e8, v: 2600, m: 12.5, s: "N:0.11 Si:0.14 ONe:0.2 CO:0.25 He:0.34 H:1", b: "", aus: true, obj: "sn", sn: 700, snA: 0.6, blitz: 1, w: 0.4 },
        { ph: 7, n: 0.06, T: 10000, L: 1.5e9, v: 3e4, m: 12.5, s: "N:1", b: "", aus: true, obj: "sn", sn: 1.36e4, snA: 1, blitz: 0.75, w: 0.5 },
        { ph: 7, n: 1, T: 5000, L: 1e7, v: 4e5, m: 1.5, s: "N:1", b: "", aus: true, obj: "sn", sn: 2.3e5, snA: 1, blitz: 0.08, w: 0.5 },
        { ph: 8, n: 1000, T: 1e6, R: 1.72e-5, v: 1.2e8, m: 1.5, s: "N:1", b: "", aus: true, sn: 7.5e7, snA: 0.9, obj: "ns", w: 0.6 },
        { ph: 8, n: 1001, T: 1e6, R: 1.72e-5, v: 6e-5, m: 1.5, s: "N:1", b: "", aus: true, sn: 7.5e7, snA: 0, obj: "ns", w: 0.7 },
        { ph: 8, n: 1e6, T: 3e5, R: 1.72e-5, v: 6e-5, m: 1.5, s: "N:1", b: "", aus: true, obj: "ns", w: 0.4 }
      ]
    },
    {
      knopf: "Schwergewicht (40 M☉)", name: "Stern mit 40 Sonnenmassen", masse: 40,
      ende: "Schwarzes Loch", tk: 5.3e6,
      phasen: [
        { name: "Protostern", kurz: "Geburt", kern: "noch keine Fusion",
          text: "Einer der seltenen Riesenklumpen einer Molekülwolke. Er sammelt in wenigen 10 000 Jahren so viel Gas, dass die Fusion zündet, noch während er wächst." },
        { name: "Hauptreihe", kurz: "Hauptreihe", kern: "Wasserstoff → Helium (CNO-Zyklus)",
          text: "200 000-mal so hell wie die Sonne. Der Druck des Lichts treibt schon jetzt einen starken Wind, der Stern verliert laufend Masse." },
        { name: "Blauer Überriese", kurz: "Überriese", kern: "Wasserstoff in einer Schale, Helium zündet",
          text: "Der Stern bläht sich auf und wird instabil. In heftigen Ausbrüchen stößt er ganze Schichten seiner Hülle ab, wie heute Eta Carinae." },
        { name: "Wolf-Rayet-Stern", kurz: "Wolf-Rayet", kern: "Helium → Kohlenstoff, Sauerstoff",
          text: "Die Wasserstoffhülle ist fort, der heiße Heliumkern liegt frei. Mit 100 000 Kelvin ist der Stern viel heißer als je zuvor, aber nur noch knapp doppelt so groß wie die Sonne." },
        { name: "Letzte Brennstufen", kurz: "C bis Si", kern: "Kohlenstoff bis Silizium",
          text: "Kohlenstoff, Neon, Sauerstoff und Silizium brennen nacheinander, die letzte Stufe dauert nur noch einen Tag. Dann besteht der Kern aus Eisen." },
        { name: "Kernkollaps", kurz: "Kollaps", kern: "Eisenkern stürzt ein",
          text: "Der Eisenkern ist so schwer, dass auch ein Neutronenstern ihn nicht halten kann. Im Zentrum entsteht ein Schwarzes Loch, der Rest des Sterns stürzt hinterher. Vermutlich gibt es dabei kaum eine Explosion: Der Stern verschwindet einfach vom Himmel." },
        { name: "Schwarzes Loch", kurz: "Schwarzes Loch", kern: "nichts hält den Kollaps",
          text: "Ein Schwarzes Loch mit rund 15 Sonnenmassen, Ereignishorizont 44 km. Licht von Sternen dahinter wird zu einem Ring verbogen. Es bleibt, solange es das Universum gibt." }
      ],
      k: [
        { ph: 0, t: 1e4, T: 6000, L: 20000, v: 300, m: 40, s: "H:1", b: "", sch: 1 },
        { ph: 1, t: 5e4, T: 43000, L: 2e5, v: 20, m: 40, s: "H:1", b: "0", sch: 0, w: 0.6 },
        { ph: 1, t: 3e6, T: 40000, L: 2.6e5, v: 24, m: 36, s: "He:0.25 H:1", b: "0", w: 1.0 },
        { ph: 2, t: 4.8e6, T: 33000, L: 3.5e5, v: 40, m: 33, s: "He:0.38 H:1", b: "0.38", w: 1.0 },
        { ph: 2, t: 4.9e6, T: 18000, L: 4.5e5, v: 160, m: 30, s: "CO:0.02 He:0.45 H:1", b: "0 0.45", w: 0.6 },
        { ph: 3, t: 5e6, T: 50000, L: 4e5, v: 25, m: 22, s: "CO:0.1 He:0.92 H:1", b: "0 0.92", w: 0.6 },
        { ph: 3, t: 5.29e6, T: 100000, L: 3e5, v: 6, m: 16, s: "CO:0.55 He:1", b: "0", w: 0.8 },
        { ph: 4, r: 300, T: 120000, L: 3.2e5, v: 5, m: 15.5, s: "CO:0.7 He:1", b: "0 0.7", w: 0.6 },
        { ph: 4, r: 1, T: 125000, L: 3.3e5, v: 5, m: 15.5, s: "ONe:0.25 CO:0.7 He:1", b: "0 0.25 0.7", w: 0.5 },
        { ph: 4, r: 0.003, T: 130000, L: 3.3e5, v: 5, m: 15.5, s: "Si:0.12 ONe:0.3 CO:0.7 He:1", b: "0 0.12 0.3 0.7", w: 0.5 },
        { ph: 5, r: 0, T: 130000, L: 3.3e5, v: 5, m: 15.5, s: "Fe:0.13 Si:0.16 ONe:0.3 CO:0.7 He:1", b: "0.13 0.16", w: 0.5 },
        { ph: 5, n: 1e-8, T: 130000, R: 6.3e-5, v: 5, m: 15.5, s: "", b: "", aus: true, obj: "sl", geist: 1.31, geistA: 1, w: 0.4 },
        { ph: 6, n: 0.5, T: 130000, R: 6.3e-5, v: 5, m: 15, s: "", b: "", aus: true, obj: "sl", geist: 1.31, geistA: 0, w: 0.8 },
        { ph: 6, n: 1000, T: 130000, R: 6.3e-5, v: 3e-4, m: 15, s: "", b: "", aus: true, obj: "sl", w: 0.9 },
        { ph: 6, n: 1e9, T: 130000, R: 6.3e-5, v: 3e-4, m: 15, s: "", b: "", aus: true, obj: "sl", w: 0.5 }
      ]
    }
  ];

  
  
  var HR_BEKANNT = [
    ["Deneb", 8500, 1.96e5, "o"], ["Rigel", 12100, 1.2e5, "l"], ["Beteigeuze", 3600, 1.26e5, "l"],
    ["Antares", 3450, 4.5e4, "u", 1], ["Canopus", 7400, 1.07e4, "r", 1], ["Polaris", 6000, 1260, "r", 1],
    ["Spica", 25300, 2e4, "r"], ["Achernar", 15000, 3150, "r", 1], ["Arktur", 4290, 170, "r"],
    ["Aldebaran", 3900, 440, "r", 1], ["Pollux", 4600, 43, "r", 1], ["Vega", 9600, 40, "l", 1],
    ["Sirius A", 9940, 25, "r"], ["Altair", 7700, 10.6, "l", 1], ["Procyon", 6530, 7, "r", 1],
    ["Sonne", 5772, 1, "r"], ["Alpha Centauri B", 5260, 0.5, "l", 1],
    ["Proxima Centauri", 3040, 0.0017, "l"],
    ["Sirius B", 25000, 0.026, "r"], ["40 Eridani B", 16500, 0.013, "l", 1], ["Procyon B", 7740, 4.9e-4, "r", 1]
  ];
  /* Massen und Lebensdauern an der Hauptreihe: [Text, L auf der Nullalter-Hauptreihe] */
  var HR_HANDY = ["Rigel", "Beteigeuze", "Sonne", "Sirius B", "Proxima Centauri"];   // Namen auch am Handy
  /* Lebensdauer t ≈ 10¹⁰ a · (M/M☉)^(−2,5): [Masse, Lebensdauer oder "", L auf der Hauptreihe] */
  var HR_LEBEN = [["60 M☉", "", 5e5], ["16 M☉", "lebt 10⁷ Jahre", 2e4], ["6 M☉", "10⁸ Jahre", 600],
    ["2,5 M☉", "10⁹ Jahre", 25], ["1 M☉", "10¹⁰ Jahre", 0.8], ["0,4 M☉", "10¹¹ Jahre", 0.04], ["0,1 M☉", "", 1e-3]];
  var HR_ZAMS = [[2800, 1e-3], [3200, 5e-3], [3700, 0.03], [4500, 0.15], [5300, 0.5], [5800, 1], [6500, 2.5],
    [7500, 7], [9000, 20], [12000, 100], [17000, 800], [25000, 8000], [35000, 60000], [45000, 400000], [52000, 1.2e6]];
  var PLANETEN = [["Merkur", 0.387], ["Venus", 0.723], ["Erde", 1], ["Mars", 1.524], ["Jupiter", 5.2], ["Neptun", 30.1]];

  function lg(x) { return Math.log(x) / Math.LN10; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function loglerp(a, b, u) { return Math.pow(10, lerp(lg(a), lg(b), u)); }

  /* ---------- Daten vorbereiten ---------- */
  function vorbereiten(st) {
    var u = 0;
    st.k.forEach(function (k, i) {
      k.schalen = k.s ? k.s.split(" ").map(function (p) { var q = p.split(":"); return [q[0], +q[1]]; }) : [];
      k.brennt = k.b ? k.b.split(" ").map(Number) : [];
      if (k.R && k.T) k.L = k.R * k.R * Math.pow(k.T / T_SONNE, 4);
      else if (k.L && k.T) k.R = Math.sqrt(k.L) / Math.pow(k.T / T_SONNE, 2);
      k.lt = lg(k.T); k.ll = lg(k.L);
      if (i > 0) u += (k.w || 1);
      k.u = u;
      /* Zeit als Alter in Jahren (für die echte Zeitleiste) */
      k.alter = k.t !== undefined ? k.t : k.r !== undefined ? st.tk - k.r : st.tk + k.n;
    });
    st.W = u;
    /* echte Dauer jeder Phase bis zur Entstehung des Überrests */
    var ende = st.tk || st.k.filter(function (k) { return k.ph < st.phasen.length - 1; }).slice(-1)[0].alter;
    st.lebensende = ende;
    st.echt = st.phasen.map(function (p, j) {
      var ks = st.k.filter(function (k) { return k.ph === j; });
      var a = ks.length ? ks[0].alter : 0;
      var nach = st.k.filter(function (k) { return k.ph > j; });
      var b = nach.length ? nach[0].alter : a;
      return Math.max(0, Math.min(b, ende) - Math.min(a, ende));
    });
  }
  STERNE.forEach(vorbereiten);

  /* Kardinal-Spline (Hermite) in (lg T, lg L) */
  function nachbarn(st, i) {                       // Abschnitt von k[i-1] nach k[i]
    var a = st.k[i - 1], b = st.k[i];
    var p0 = (i >= 2 && !a.sprung && !st.k[i - 2].aus) ? st.k[i - 2] : a;
    var p3 = (st.k[i + 1] && !st.k[i + 1].sprung && !st.k[i + 1].aus) ? st.k[i + 1] : b;
    return [p0, a, b, p3];
  }
  function spline(st, i, f) {
    var a = st.k[i - 1], b = st.k[i];
    if (b.sprung || a.aus || b.aus) return [lerp(a.lt, b.lt, f), lerp(a.ll, b.ll, f)];
    var p = nachbarn(st, i), c = 0.35;
    var f2 = f * f, f3 = f2 * f;
    var h00 = 2 * f3 - 3 * f2 + 1, h10 = f3 - 2 * f2 + f, h01 = -2 * f3 + 3 * f2, h11 = f3 - f2;
    function achse(q) {
      var m1 = c * (p[2][q] - p[0][q]), m2 = c * (p[3][q] - p[1][q]);
      return h00 * p[1][q] + h10 * m1 + h01 * p[2][q] + h11 * m2;
    }
    return [achse("lt"), achse("ll")];
  }

  function zustand(st, u) {
    u = begrenze(u, 0, st.W);
    var i = 1;
    while (i < st.k.length - 1 && st.k[i].u < u) i++;
    var a = st.k[i - 1], b = st.k[i];
    var f = b.u > a.u ? begrenze((u - a.u) / (b.u - a.u), 0, 1) : 1;
    var z = { i: i, f: f, ph: f >= 1 && i === st.k.length - 1 ? b.ph : a.ph };
    var p = spline(st, i, f);
    z.lt = p[0]; z.ll = p[1];
    z.T = Math.pow(10, z.lt); z.L = Math.pow(10, z.ll);
    if (b.obj && !a.obj && f < 0.999) { z.R = a.R; z.T = a.T; z.L = a.L; }                 // der Stern bleibt, bis der Überrest ihn ablöst
    else if (a.aus || b.aus || a.obj || b.obj) z.R = loglerp(a.R, b.R, f);
    else z.R = Math.sqrt(z.L) / Math.pow(z.T / T_SONNE, 2);
    z.aus = f < 0.5 ? !!a.aus : !!b.aus;
    if (a.aus && b.aus) z.aus = true;
    z.v = loglerp(a.v, b.v, f);
    z.m = lerp(a.m, b.m, f);
    z.obj = (f >= 0.999 ? b.obj : a.obj) || "stern";
    function weich(name, logarithmisch) {
      var x = a[name] || 0, y = b[name] || 0;
      if (logarithmisch && x > 0 && y > 0) return loglerp(x, y, f);
      return lerp(x, y, f);
    }
    z.neb = weich("neb", true); z.nebA = weich("nebA");
    z.sn = weich("sn", true); z.snA = weich("snA");
    z.blitz = weich("blitz"); z.sch = weich("sch");
    z.geist = a.geist || b.geist || 0; z.geistA = weich("geistA");
    /* Schichten: gleiche Stoffe → Grenzen gleiten, sonst Wechsel in der Mitte */
    var gleich = a.schalen.length === b.schalen.length &&
      a.schalen.every(function (q, j) { return q[0] === b.schalen[j][0]; });
    if (gleich) z.schalen = a.schalen.map(function (q, j) { return [q[0], lerp(q[1], b.schalen[j][1], f)]; });
    else z.schalen = (f < 0.5 ? a : b).schalen;
    if (a.brennt.length === b.brennt.length && a.brennt.length)
      z.brennt = a.brennt.map(function (q, j) { return lerp(q, b.brennt[j], f); });
    else z.brennt = (f < 0.5 ? a : b).brennt;
    /* Zeit */
    if (a.t !== undefined && b.t !== undefined) {
      z.zeitArt = "t";
      z.zeit = b.t / a.t > 3 ? loglerp(a.t, b.t, f) : lerp(a.t, b.t, f);
    } else if (a.r !== undefined && b.r !== undefined) {
      z.zeitArt = "r";
      z.zeit = b.r > 0 ? loglerp(a.r, b.r, f) : (f < 1 ? a.r * Math.pow(1 - f, 3) : 0);
    } else if (a.n !== undefined && b.n !== undefined) {
      z.zeitArt = "n";
      z.zeit = loglerp(a.n, b.n, f);
    } else if (a.t !== undefined) {                 // Übergang Alter → Restzeit
      z.zeitArt = "t";
      z.zeit = lerp(a.t, st.tk - b.r, f);
    } else {                                        // Restzeit 0 → nach dem Kollaps
      z.zeitArt = f > 0 ? "n" : "r";
      z.zeit = b.n * f;
    }
    z.alter = lerp(a.alter, b.alter, f);
    z.heute = f < 0.02 ? a.heute : f > 0.98 ? b.heute : null;
    return z;
  }

  /* ---------- Texte ---------- */
  function dauer(j) {
    if (j >= 1e12) return zahl(j / 1e12, j < 1e13 ? 1 : 0) + " Billionen Jahre";
    if (j >= 1e9) return zahl(j / 1e9, 2) + " Mrd. Jahre";
    if (j >= 1e6) return zahl(j / 1e6, j < 1e7 ? 2 : 1) + " Mio. Jahre";
    if (j >= 1e4) return tausender(Math.round(j / 100) * 100) + " Jahre";
    if (j >= 2) return tausender(j) + " Jahre";
    var tage = j * 365.25;
    if (tage >= 2) return zahl(tage, 0) + " Tage";
    var std = tage * 24;
    if (std >= 2) return zahl(std, 0) + " Stunden";
    var min = std * 60;
    if (min >= 2) return zahl(min, 0) + " Minuten";
    var sek = min * 60;
    if (sek >= 0.05) return zahl(sek, sek < 10 ? 1 : 0) + " Sekunden";
    return "0 Sekunden";
  }
  function zeitText(z) {
    if (z.zeitArt === "r") return z.zeit > 0 ? "noch " + dauer(z.zeit) + " bis zum Kollaps" : "Kollaps!";
    if (z.zeitArt === "n") return dauer(z.zeit) + " nach dem Kollaps";
    return "Alter: " + dauer(z.zeit);
  }
  function gross(x) {
    if (x < 10) return zahl(x, x < 0.01 ? 4 : x < 0.1 ? 3 : x < 1 ? 2 : 1);
    if (x < 1e6) return tausender(x < 1e4 ? x : Math.round(x / 100) * 100);
    if (x < 1e9) return zahl(x / 1e6, x < 1e7 ? 1 : 0) + " Mio.";
    return zahl(x / 1e9, x < 1e10 ? 1 : 0) + " Mrd.";
  }
  function radiusText(R) {
    if (R / AE >= 2000) return zahl(R / LJ, R / LJ < 1 ? 2 : 1) + " Lichtjahre";
    if (R >= 1e4) return tausender(Math.round(R / AE / 10) * 10) + " AE";
    if (R >= 50) return tausender(R) + " R☉ (" + zahl(R / AE, R / AE < 10 ? 1 : 0) + " AE)";
    if (R >= 0.1) return zahl(R, R < 10 ? 1 : 0) + " R☉";
    var km = R * KM_RS;
    return tausender(km < 100 ? km : Math.round(km / 10) * 10) + " km";
  }

  /* Farbe eines Sterns aus seiner Temperatur (Stützfarben --hr-o … --hr-m) */
  var FARBSTUETZEN = [[40000, "hr-o"], [20000, "hr-b"], [9000, "hr-a"], [6800, "hr-f"], [5600, "hr-g"], [4300, "hr-k"], [3000, "hr-m"]];
  function sternFarbe(T) {
    if (T >= FARBSTUETZEN[0][0]) return farbe(FARBSTUETZEN[0][1]);
    for (var j = 1; j < FARBSTUETZEN.length; j++) {
      if (T >= FARBSTUETZEN[j][0]) {
        var u = (lg(FARBSTUETZEN[j - 1][0]) - lg(T)) / (lg(FARBSTUETZEN[j - 1][0]) - lg(FARBSTUETZEN[j][0]));
        return mische(farbe(FARBSTUETZEN[j - 1][1]), farbe(FARBSTUETZEN[j][1]), u);
      }
    }
    return farbe("hr-m");
  }
  var WEISS = [255, 255, 255, 1], SCHWARZ = [0, 0, 0, 1];

  /* Hintergrundsterne (fest, damit das Bild beim Zoomen ruhig bleibt) */
  function hintergrund(anzahl, saat) {
    var r = zufall(saat), liste = [];
    for (var j = 0; j < anzahl; j++) {
      var hell = Math.pow(r(), 3);
      liste.push([r(), r(), 0.35 + hell * 1.2, 0.25 + hell * 0.75, r() < 0.15 ? 1 : r() < 0.3 ? 2 : 0]);
    }
    return liste;
  }
  var HIMMEL = hintergrund(420, 20261218);

  /* Sterne zeichnen, optional mit Gravitationslinse (Punktmasse):
     Bildorte θ = (β ± √(β² + 4 θ_E²)) / 2, Verstärkung |1 − (θ_E/θ)⁴|⁻¹ */
  function zeichneHimmel(c, B, H, linse) {
    var bl = farbe("hr-b"), ge = farbe("hr-g");
    HIMMEL.forEach(function (q) {
      var x = q[0] * B, y = q[1] * H, f = q[4] === 1 ? mische(WEISS, bl, 0.5) : q[4] === 2 ? mische(WEISS, ge, 0.5) : WEISS;
      if (!linse) { punkt(x, y, q[2], q[3]); return; }
      var dx = x - linse.x, dy = y - linse.y, beta = Math.sqrt(dx * dx + dy * dy) || 0.01;
      var wurzel = Math.sqrt(beta * beta + 4 * linse.e * linse.e);
      [(beta + wurzel) / 2, (beta - wurzel) / 2].forEach(function (th, n) {
        var ath = Math.abs(th);
        if (ath < linse.schatten) return;
        var mu = Math.min(1 / Math.abs(1 - Math.pow(linse.e / ath, 4)), 8);
        var px = linse.x + dx / beta * th, py = linse.y + dy / beta * th;
        punkt(px, py, q[2] * Math.min(Math.sqrt(mu), 2.4), Math.min(1, q[3] * Math.sqrt(mu) * (n ? 0.8 : 1)));
      });
    });
    function punkt(x, y, r, a) {
      if (x < -3 || y < -3 || x > B + 3 || y > H + 3) return;
      c.fillStyle = rgba(WEISS, a);
      c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    }
  }

  /* ---------- das Modell ---------- */
  function sternenleben(fig) {
    var z = { stern: 1, u: 0 };
    var teil = geruest(fig);
    fig.insertBefore(teil.bedienung, teil.buehne);
    teil.knoepfe.remove();
    var wahl = auswahl(teil.bedienung, "Stern:", "Stern wählen",
      STERNE.map(function (st) { return st.knopf; }),
      function (i) { waehle(i); });

    /* Bühne: Stern (Canvas), Zeitleiste, HR-Diagramm */
    var bild = leinwand(teil.buehne, "sl-buehne",
      "Der gewählte Stern in seiner Farbe und Größe, mit einem Schnitt durch sein Inneres",
      function (b) { return b < 520 ? Math.round(b * 1.02) : begrenze(b * 0.58, 340, 480); }, malen);

    var leiste = h("div", "sl-zeit");
    var phasenLeiste = h("div", "sl-phasen");
    var regler = h("input", "sl-regler");
    regler.type = "range"; regler.min = 0; regler.max = 1000; regler.step = 1; regler.value = 0;
    regler.setAttribute("aria-label", "Zeit im Leben des Sterns (Zeitraffer)");
    var phasenHuelle = h("div", "sl-phasen-huelle");
    phasenHuelle.append(phasenLeiste, regler);
    var echt = h("div", "sl-echt");
    var echtBalken = h("div", "sl-echt-balken");
    var echtMarke = h("span", "sl-echt-marke");
    echtBalken.append(echtMarke);
    var echtText = h("p", "sl-echt-text");
    echt.append(echtBalken, echtText);
    leiste.append(phasenHuelle, echt);
    teil.buehne.append(leiste);

    var legende = h("ul", "sl-legende");
    teil.buehne.append(legende);
    var knopfReihe = h("div", "ia-knoepfe");
    teil.buehne.append(knopfReihe);
    var los = knopf(knopfReihe, "", "haupt");
    var spielDef = {
      knopf: los, text: "▶ Leben abspielen", faktor: 0.4,
      hole: function () { return z.u; },
      setze: function (u) { z.u = u; anzeigen(); },
      ende: function () { return STERNE[z.stern].W; }
    };
    var spieler = abspieler(spielDef);
    knopf(knopfReihe, "Nächste Phase ›", null, function () {
      spieler.stopp();
      var st = STERNE[z.stern], jetzt = zustand(st, z.u).ph;
      var naechste = st.k.filter(function (k) { return k.ph > jetzt; })[0];
      z.u = naechste ? naechste.u : 0;
      anzeigen();
    });
    knopf(knopfReihe, "Von vorn", null, function () { spieler.stopp(); z.u = 0; anzeigen(); });

    var hr = zeichenflaeche(teil.buehne, "sl-hr",
      "Hertzsprung-Russell-Diagramm mit dem Lebensweg des Sterns",
      function (b) { return b < 480 ? b * 1.3 : begrenze(b * 0.8, 360, 620); }, hrNeu);

    var werteHuelle = h("div");
    fig.insertBefore(werteHuelle, teil.status);
    var werte = werteLeiste(werteHuelle, [
      ["zeit", "Zeit"], ["masse", "Masse"], ["radius", "Radius"],
      ["L", "Leuchtkraft (Sonne = 1)"], ["T", "Oberfläche"], ["kern", "Im Kern"]
    ]);

    regler.addEventListener("input", function () {
      spieler.stopp();
      z.u = +regler.value / 1000 * STERNE[z.stern].W;
      anzeigen();
    });

    function waehle(i) {
      spieler.stopp();
      z.stern = i; z.u = 0;
      spielDef.faktor = STERNE[i].W / 28;              // ganzes Leben in etwa 28 s
      markiere(wahl, i);
      leisteBauen();
      hrNeu();
    }

    /* ----- Zeitleiste ----- */
    var segmente = [];
    function leisteBauen() {
      var st = STERNE[z.stern];
      phasenLeiste.textContent = "";
      segmente = st.phasen.map(function (p, j) {
        var ks = st.k.filter(function (k) { return k.ph === j; });
        var start = ks[0].u, weiter = st.k.filter(function (k) { return k.ph > j; })[0];
        var ende = weiter ? weiter.u : st.W;
        var seg = h("span", "sl-phase");
        seg.style.flexGrow = Math.max(ende - start, 0.35);
        seg.append(h("b", null, String(j + 1)), h("span", null, p.kurz));
        seg.title = p.name;
        phasenLeiste.append(seg);
        return seg;
      });
      echtBalken.querySelectorAll(".sl-echt-teil").forEach(function (e) { e.remove(); });
      var summe = st.echt.reduce(function (x, y) { return x + y; }, 0);
      st.echt.forEach(function (d, j) {
        if (d <= 0) return;
        var t = h("span", "sl-echt-teil" + (j % 2 ? " ungerade" : ""));
        t.style.flexGrow = d / summe;
        t.title = st.phasen[j].name + ": " + zahl(d / summe * 100, d / summe < 0.01 ? 2 : 0) + " %";
        echtBalken.insertBefore(t, echtMarke);
      });
      var hpt = st.echt[1] / summe;
      echtText.textContent = "Echte Zeitanteile (oben im Zeitraffer): Die Hauptreihe dauert " +
        zahl(hpt * 100, 0) + " % des Lebens, alles danach zusammen nur " + zahl((1 - hpt - st.echt[0] / summe) * 100, 0) + " %.";
    }

    /* ----- HR-Diagramm -----
       Zwei Ebenen: darunter eine Leinwand (canvas.sl-hr-glut) mit Himmel,
       leuchtenden Bändern (Hauptreihe, Riesen, Überriesen, Weiße Zwerge) und
       den bekannten Sternen als Kugeln; darüber das SVG mit Linien, Schrift,
       Weg und Punkt. Stil nach klassischen HR-Postern. */
    var TMIN = 2300, TMAX = 200000, LMIN = 1e-5, LMAX = 1e7;
    var hrTeile = {};
    var glut = h("canvas", "sl-hr-glut");
    glut.setAttribute("aria-hidden", "true");
    hr.svg.parentNode.insertBefore(glut, hr.svg);
    function hrAchsen() {
      var B = hr.b, H = hr.h, schmal = B < 480;
      var l = schmal ? 46 : 62, r = 14, o = 14, u = 62;
      var X = function (lt) { return l + (lg(TMAX) - lt) / (lg(TMAX) - lg(TMIN)) * (B - l - r); };
      var Y = function (ll) { return o + (lg(LMAX) - ll) / (lg(LMAX) - lg(LMIN)) * (H - o - u); };
      return { B: B, H: H, l: l, r: r, o: o, u: u, X: X, Y: Y, schmal: schmal,
        dex: (H - o - u) / (lg(LMAX) - lg(LMIN)), dexT: (B - l - r) / (lg(TMAX) - lg(TMIN)) };
    }
    /* Punkt auf der Nullalter-Hauptreihe mit gegebener Leuchtkraft, dazu Richtung */
    function aufZams(A, L) {
      var ll = lg(L);
      for (var k = 1; k < HR_ZAMS.length; k++) {
        var a = HR_ZAMS[k - 1], b = HR_ZAMS[k];
        if (ll <= lg(b[1]) || k === HR_ZAMS.length - 1) {
          var u = (ll - lg(a[1])) / (lg(b[1]) - lg(a[1])), lt = lerp(lg(a[0]), lg(b[0]), u);
          var x = A.X(lt), y = A.Y(ll), dx = A.X(lg(b[0])) - A.X(lg(a[0])), dy = A.Y(lg(b[1])) - A.Y(lg(a[1]));
          var n = Math.hypot(dx, dy) || 1;
          return { x: x, y: y, T: Math.pow(10, lt), tx: dx / n, ty: dy / n };
        }
      }
    }

    function hrGlut(A, st, heuteNamen) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      glut.width = Math.round(A.B * dpr); glut.height = Math.round(A.H * dpr);
      glut.style.width = A.B + "px"; glut.style.height = A.H + "px";
      var c = glut.getContext("2d");
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var himmel = farbe("hr-himmel");
      /* Himmel: dunkel, zur Mitte hin eine Spur heller */
      var hg = c.createRadialGradient(A.B * 0.45, A.H * 0.4, 10, A.B * 0.45, A.H * 0.4, Math.max(A.B, A.H) * 0.8);
      hg.addColorStop(0, rgba(mische(himmel, [40, 60, 120, 1], 0.35)));
      hg.addColorStop(1, rgba(himmel));
      c.fillStyle = hg;
      rundRechteck(c, 0, 0, A.B, A.H, 12); c.fill();
      c.save();
      rundRechteck(c, A.l, A.o, A.B - A.l - A.r, A.H - A.o - A.u, 0); c.clip();
      var rz = zufall(77);
      for (var q = 0; q < A.B * A.H / 900; q++) {
        c.fillStyle = "rgba(255,255,255," + (0.08 + 0.35 * Math.pow(rz(), 3)).toFixed(3) + ")";
        c.fillRect(A.l + rz() * (A.B - A.l), A.o + rz() * (A.H - A.o), 1, 1);
      }
      c.globalCompositeOperation = "lighter";
      var schritt = 2.5;
      /* weicher Fleck, rx waagerecht, ry senkrecht */
      function fleck(x, y, rx, ry, f, a) {
        c.save(); c.translate(x, y); c.scale(1, ry / rx);
        var g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
        g.addColorStop(0, rgba(f, a)); g.addColorStop(0.35, rgba(f, a * 0.55)); g.addColorStop(1, rgba(f, 0));
        c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore();
      }
      /* Band entlang eines Weges [T, L]; breite in dex (senkrecht), staerke ≈ Helligkeit in der Mitte */
      function band(weg, breite, staerke, form, weiss) {
        var pts = weg.map(function (p) { return [A.X(lg(p[0])), A.Y(lg(p[1])), lg(p[0])]; });
        var ry = breite * A.dex, rx = ry * (form || 1);
        for (var k = 1; k < pts.length; k++) {
          var a = pts[k - 1], b = pts[k], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          var n = Math.max(1, Math.round(len / schritt));
          for (var m = 0; m < n; m++) {
            var t = m / n, T = Math.pow(10, lerp(a[2], b[2], t));
            var f = sternFarbe(T);
            if (weiss) f = mische(f, WEISS, weiss);
            fleck(lerp(a[0], b[0], t), lerp(a[1], b[1], t), rx, ry, f, staerke * schritt / Math.min(rx, ry));
          }
        }
      }
      var weissZwerg = function (T) { return [T, 0.012 * 0.012 * Math.pow(T / T_SONNE, 4)]; };
      band([[40000, 4e5], [16000, 1.8e5], [8000, 1.2e5], [5000, 9e4], [3300, 1.4e5]], 1.0, 0.42, 1.6, 0.1);   // Überriesen
      band([[5400, 10], [4900, 35], [4400, 120], [3900, 500], [3400, 2500]], 0.65, 0.55, 1.3, 0.05);          // Riesen
      band([weissZwerg(70000), weissZwerg(25000), weissZwerg(12000), weissZwerg(6000)], 0.6, 0.38, 1.8, 0.35); // Weiße Zwerge
      band(HR_ZAMS, 1.3, 0.3, 1, 0.05);           // Hauptreihe: breiter Schein
      band(HR_ZAMS, 0.55, 0.4, 1, 0.15);          // heller Kern
      band(HR_ZAMS, 0.16, 0.45, 1, 0.5);          // fast weiße Mitte
      c.globalCompositeOperation = "source-over";
      /* bekannte Sterne als Kugeln, Größe nach ihrem echten Radius (logarithmisch) */
      HR_BEKANNT.forEach(function (q) {
        if (heuteNamen.indexOf(q[0]) >= 0) return;
        var R = Math.sqrt(q[2]) / Math.pow(q[1] / T_SONNE, 2);
        var rr = (R >= 1 ? 3.6 + 3.4 * lg(R) : Math.max(1.7, 3.6 + 1.0 * lg(R))) * (A.schmal ? 0.8 : 1);
        kugel(c, A.X(lg(q[1])), A.Y(lg(q[2])), rr, sternFarbe(q[1]));
      });
      c.restore();
    }
    function rundRechteck(c, x, y, b, hh, r) {
      c.beginPath();
      c.moveTo(x + r, y); c.arcTo(x + b, y, x + b, y + hh, r); c.arcTo(x + b, y + hh, x, y + hh, r);
      c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + b, y, r); c.closePath();
    }
    function kugel(c, x, y, r, f) {
      c.globalCompositeOperation = "lighter";
      var g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 3.2);
      g.addColorStop(0, rgba(f, 0.45)); g.addColorStop(1, rgba(f, 0));
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, 2 * Math.PI); c.fill();
      c.globalCompositeOperation = "source-over";
      var k = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r);
      k.addColorStop(0, rgba(mische(f, WEISS, 0.8)));
      k.addColorStop(0.45, rgba(mische(f, WEISS, 0.15)));
      k.addColorStop(1, rgba(mische(f, SCHWARZ, 0.45)));
      c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    }

    function hrNeu() {
      var st = STERNE[z.stern], A = hrAchsen(), B = A.B, H = A.H, X = A.X, Y = A.Y, l = A.l, r = A.r, o = A.o, u = A.u;
      var XY = function (q) { return [X(lg(q[0])), Y(lg(q[1]))]; };
      var heuteNamen = st.k.map(function (k) { return k.heute || ""; }).join(" ");
      hr.leeren();
      hrGlut(A, st, heuteNamen);
      var nr = I.neueNr(), gid = "sl-farbe-" + nr, cid = "sl-clip-" + nr, gl = "sl-glanz-" + nr;
      var defs = s("defs", null, hr.svg);
      var verlauf = s("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", x1: X(lg(TMAX)), y1: 0, x2: X(lg(TMIN)), y2: 0 }, defs);
      [["o", 40000], ["b", 20000], ["a", 9000], ["f", 6800], ["g", 5600], ["k", 4300], ["m", 3000]].forEach(function (k) {
        s("stop", { offset: (X(lg(k[1])) - X(lg(TMAX))) / (X(lg(TMIN)) - X(lg(TMAX))), "class": "hr-stop-" + k[0] }, verlauf);
      });
      var glanz = s("filter", { id: gl, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
      s("feGaussianBlur", { stdDeviation: 3 }, glanz);
      s("rect", { x: l, y: o, width: B - l - r, height: H - o - u }, s("clipPath", { id: cid }, defs));
      var feld = s("g", { "clip-path": "url(#" + cid + ")" }, hr.svg);
      var bunt = "url(#" + gid + ")";
      function pfad(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L"); }
      var e;

      /* Linien gleichen Radius mit schräger Beschriftung */
      (A.schmal ? [0.01, 1, 100] : [0.001, 0.01, 0.1, 1, 10, 100, 1000]).forEach(function (R) {
        var P = [], T;
        for (T = TMIN * 0.8; T <= TMAX * 1.3; T *= 1.25) P.push(XY([T, R * R * Math.pow(T / T_SONNE, 4)]));
        s("polyline", { "class": "hr-radius", points: linienzug(P) }, feld);
        var winkel = Math.atan2(-4 * A.dex, -A.dexT) * 180 / Math.PI + 180;
        // Stelle für den Namen: oben links, wo die Linie ins Feld kommt
        var lt = (lg(LMAX) - 0.35 - lg(R * R)) / 4 + lg(T_SONNE);
        if (X(lt) < l + 8) lt = lg(TMAX) - 8 / A.dexT - 0.05;
        var ll = lg(R * R) + 4 * (lt - lg(T_SONNE));
        if (ll < lg(LMIN) + 0.5 || X(lt) > B - r - 40 || R > 100) return;
        var x = X(lt) + 4, y = Y(ll) + 11;
        var name = (R < 1 ? zahl(R, R < 0.01 ? 3 : R < 0.1 ? 2 : 1) : tausender(R)) + (R === 1 ? " Sonnenradius" : " R☉");
        txt(hr.svg, x, y, name, "hr-radius-name").setAttribute("transform",
          "rotate(" + winkel.toFixed(1) + " " + x.toFixed(1) + " " + y.toFixed(1) + ")");
      });

      /* Masse und Lebensdauer an der Hauptreihe (unten links davon) */
      HR_LEBEN.forEach(function (m, k) {
        if (A.schmal && (k % 2 || !m[1])) return;
        var p = aufZams(A, m[2]); if (!p) return;
        var nx = p.ty, ny = -p.tx; if (nx > 0) { nx = -nx; ny = -ny; }
        var w = 0.42 * A.dex, lang = m[1] ? 1.45 : 0.9;
        var x1 = p.x + nx * w * 0.15, y1 = p.y + ny * w * 0.15, x2 = p.x + nx * w * lang, y2 = p.y + ny * w * lang;
        s("line", { "class": "hr-masse-strich", x1: x1, y1: y1, x2: x2, y2: y2 }, hr.svg);
        txt(hr.svg, x2 - 3, y2 + 11, m[0], "hr-masse", "end");
        if (m[1]) txt(hr.svg, x2 - 3, y2 + 24, m[1], "hr-leben", "end");
      });

      /* Namen der Gebiete */
      var p1 = aufZams(A, 2e3), p2 = aufZams(A, 60);
      var wMS = Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI, pm = aufZams(A, A.schmal ? 300 : 200);
      var mx = pm.x - pm.ty * 0 , my = pm.y;
      txt(hr.svg, mx, my + 4, "HAUPTREIHE", "hr-gebiet hr-auf-band", "middle")
        .setAttribute("transform", "rotate(" + wMS.toFixed(1) + " " + mx.toFixed(1) + " " + (my + 4).toFixed(1) + ")");
      txt(hr.svg, X(lg(4100)), Y(lg(A.schmal ? 3000 : 2500)), "RIESEN", "hr-gebiet", "middle");
      txt(hr.svg, X(lg(A.schmal ? 9000 : 8000)), Y(lg(1.4e6)), "ÜBERRIESEN", "hr-gebiet", "middle");
      txt(hr.svg, X(lg(17000)), Y(lg(A.schmal ? 2e-4 : 1.5e-4)), "WEISSE ZWERGE", "hr-gebiet", "middle");

      /* Namen der bekannten Sterne */
      HR_BEKANNT.forEach(function (q) {
        if (heuteNamen.indexOf(q[0]) >= 0 || (A.schmal && HR_HANDY.indexOf(q[0]) < 0)) return;
        var R = Math.sqrt(q[2]) / Math.pow(q[1] / T_SONNE, 2);
        var rr = (R >= 1 ? 3.6 + 3.4 * lg(R) : Math.max(1.7, 3.6 + 1.0 * lg(R))) * (A.schmal ? 0.8 : 1);
        var x = X(lg(q[1])), y = Y(lg(q[2])), d = rr + 4;
        var lage = q[3], dx = lage === "r" ? d : lage === "l" ? -d : 0, dy = lage === "o" ? -d - 2 : lage === "u" ? d + 9 : 4;
        txt(hr.svg, x + dx, y + dy, q[0], "hr-name", lage === "r" ? "start" : lage === "l" ? "end" : "middle");
      });

      /* ganzer Weg (blass) */
      var weg = s("g", null, feld);
      hrTeile.abschnitte = [];
      for (var i = 1; i < st.k.length; i++) {
        var a = st.k[i - 1], b = st.k[i];
        if (a.aus || b.aus) { hrTeile.abschnitte.push(null); continue; }
        var pts = [];
        for (var n = 0; n <= 24; n++) { var q = spline(st, i, n / 24); pts.push([X(q[0]), Y(q[1])]); }
        hrTeile.abschnitte.push(pts);
        s("path", { "class": "sl-weg" + (b.sprung ? " sprung" : ""), d: pfad(pts) }, weg);
      }
      /* heutige Lage */
      st.k.forEach(function (k) {
        if (!k.heute) return;
        var x = X(k.lt), y = Y(k.ll);
        s("circle", { "class": "hr-heute", cx: x, cy: y, r: 10 }, hr.svg);
        var links = x > B - r - 140, unten = false;
        txt(hr.svg, links ? x - 14 : x + 14, unten ? y + 24 : y - 10, k.heute, "hr-titel klein", links ? "end" : "start");
      });
      hrTeile.glanz = s("path", { "class": "sl-spur-glanz", d: "", filter: "url(#" + gl + ")" }, feld);
      hrTeile.spur = s("path", { "class": "sl-spur", d: "" }, feld);
      hrTeile.ende = s("g", null, hr.svg);
      hrTeile.hof = s("circle", { "class": "sl-punkt-hof", r: 12 }, hr.svg);
      hrTeile.punkt = s("circle", { "class": "sl-punkt", r: 6 }, hr.svg);

      /* Achsen */
      for (e = -4; e <= 6; e++) {
        if (A.schmal && e % 2 !== 0) continue;
        s("line", { "class": "hr-strich", x1: l - 3, y1: Y(e), x2: l, y2: Y(e) }, hr.svg);
        if (e === 0) txt(hr.svg, l - 6, Y(0) + 4, "1", "hr-zahl", "end");
        else hoch10(hr.svg, l - 6, Y(e) + 4, e, "hr-zahl", "end");
      }
      (A.schmal ? [100000, 10000, 3000] : [100000, 30000, 10000, 6000, 3000]).forEach(function (T) {
        txt(hr.svg, X(lg(T)), H - u + 15, tausender(T), "hr-zahl", "middle");
      });
      var yl = H - u + 21, hl = 14;
      s("rect", { x: l, y: yl, width: B - l - r, height: hl, rx: 3, fill: bunt }, hr.svg);
      [["O", 200000, 30000, "hell"], ["B", 30000, 10000, "hell"], ["A", 10000, 7500, "dunkel"], ["F", 7500, 6000, "dunkel"],
       ["G", 6000, 5200, "dunkel"], ["K", 5200, 3700, "dunkel"], ["M", 3700, TMIN, "hell"]].forEach(function (k) {
        if (X(lg(k[2])) - X(lg(k[1])) < 11) return;
        txt(hr.svg, (X(lg(k[1])) + X(lg(k[2]))) / 2, yl + 11, k[0], "hr-klasse-" + k[3], "middle");
      });
      txt(hr.svg, (l + B - r) / 2, H - 8, A.schmal ? "Temperatur in K" : "Oberflächentemperatur in Kelvin", "hr-achse", "middle");
      txt(hr.svg, l, H - 8, "← heißer", "hr-zahl");
      txt(hr.svg, B - r, H - 8, "kühler →", "hr-zahl", "end");
      var ty = (o + H - u) / 2, ya = txt(hr.svg, 16, ty, "Leuchtkraft (Sonne = 1)", "hr-achse", "middle");
      ya.setAttribute("transform", "rotate(-90 16 " + ty.toFixed(1) + ")");
      hrTeile.A = A;
      anzeigen();
    }
    function klasse(T) {
      return T >= 30000 ? "o" : T >= 10000 ? "b" : T >= 7500 ? "a" : T >= 6000 ? "f" : T >= 5200 ? "g" : T >= 3700 ? "k" : "m";
    }
    function hrAktuell(st, zz) {
      if (!hrTeile.A) return;
      var A = hrTeile.A, pts = [], letzter = null;
      for (var i = 1; i < zz.i; i++) {
        var ab = hrTeile.abschnitte[i - 1];
        if (ab) { pts.push.apply(pts, ab); letzter = ab[ab.length - 1]; }
      }
      var ab2 = hrTeile.abschnitte[zz.i - 1];
      if (ab2) {
        var n = Math.round(zz.f * 24);
        pts.push.apply(pts, ab2.slice(0, n + 1));
        var q = spline(st, zz.i, zz.f);
        pts.push([A.X(q[0]), A.Y(q[1])]);
      }
      var d = pts.length ? "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") : "";
      hrTeile.spur.setAttribute("d", d);
      hrTeile.glanz.setAttribute("d", d);
      var ende = hrTeile.ende;
      while (ende.firstChild) ende.removeChild(ende.firstChild);
      if (zz.aus || !ab2) {
        hrTeile.punkt.setAttribute("visibility", "hidden");
        hrTeile.hof.setAttribute("visibility", "hidden");
        var p = letzter || pts[pts.length - 1];
        if (p) {
          if (zz.obj === "sl") {
            s("circle", { "class": "hr-loch", cx: p[0], cy: p[1], r: 7 }, ende);
          } else {
            var zacken = [];
            for (var k2 = 0; k2 < 16; k2++) {
              var rr = k2 % 2 ? 5 : 14, w = k2 / 16 * 2 * Math.PI;
              zacken.push([p[0] + rr * Math.cos(w), p[1] + rr * Math.sin(w)]);
            }
            s("polygon", { "class": "hr-explosion", points: linienzug(zacken) }, ende);
          }
          txt(ende, p[0] + 14, p[1] + 22, zz.obj === "sl" ? "Schwarzes Loch" : zz.obj === "ns" ? "Neutronenstern (außerhalb)" : "Supernova", "hr-titel klein");
        }
      } else {
        var x = A.X(zz.lt), y = A.Y(zz.ll);
        hrTeile.punkt.setAttribute("visibility", "visible");
        hrTeile.hof.setAttribute("visibility", "visible");
        ["punkt", "hof"].forEach(function (n2) {
          hrTeile[n2].setAttribute("cx", x.toFixed(1));
          hrTeile[n2].setAttribute("cy", y.toFixed(1));
        });
        hrTeile.punkt.setAttribute("fill", rgba(sternFarbe(zz.T)));
        hrTeile.hof.setAttribute("stroke", rgba(sternFarbe(zz.T), 0.7));
      }
    }

    /* ----- der Stern (Canvas) ----- */
    function malen() {
      var st = STERNE[z.stern], zz = zustand(st, z.u);
      var c = bild.ctx, B = bild.b, H = bild.h, schmal = B < 520;
      var himmel = farbe("hr-himmel"), text = farbe("hr-text"), schwach = farbe("hr-text-schwach"), titel = farbe("hr-titel");
      var linie = farbe("hr-linie");
      c.save();
      c.clearRect(0, 0, B, H);
      c.fillStyle = rgba(himmel);
      rund(c, 0, 0, B, H, 12); c.fill();
      c.save(); rund(c, 0, 0, B, H, 12); c.clip();

      var cx = schmal ? B * 0.5 : B * 0.38, cy = schmal ? H * 0.6 : H * 0.54;
      var k = Math.min(H * 0.4, B * (schmal ? 0.4 : 0.34)) / zz.v;           // Pixel pro Sonnenradius
      var rStern = zz.R * k;

      /* Himmel, beim Schwarzen Loch und Neutronenstern mit Linse */
      var linse = null;
      if (zz.obj === "sl" || zz.obj === "ns") {
        /* Schwarzschild-Radius in Pixeln (Neutronenstern: 1,5 M☉, 12 km → R_S/R = 0,37);
           Kamera im Abstand d = 4 R (bzw. 4 R_S): Einstein-Radius √(2 R_S d) */
        var rs = (zz.obj === "sl" ? zz.R : zz.R * 0.37) * k;
        linse = { x: cx, y: cy, e: Math.sqrt(2 * rs * 4 * (zz.obj === "sl" ? rs * 2 : zz.R * k)),
          schatten: zz.obj === "sl" ? 2.6 * rs : rStern * 1.2 };
      }
      zeichneHimmel(c, B, H, linse);
      if (linse && linse.e > linse.schatten * 1.05) {               // Schimmer des Einstein-Rings
        var aa = farbe("hr-a");
        var gR = c.createRadialGradient(cx, cy, linse.e * 0.9, cx, cy, linse.e * 1.1);
        gR.addColorStop(0, rgba(aa, 0)); gR.addColorStop(0.5, rgba(aa, 0.09)); gR.addColorStop(1, rgba(aa, 0));
        c.fillStyle = gR;
        c.beginPath(); c.arc(cx, cy, linse.e * 1.1, 0, 2 * Math.PI); c.fill();
      }

      /* Vergleichsringe: Sonne heute, Planetenbahnen */
      c.setLineDash([3, 5]);
      c.lineWidth = 1;
      var verdeckt = zz.obj === "stern" ? rStern : zz.obj === "sn" ? zz.sn * k * 0.8 : 0;
      var innere = [], gezeigt = 0;
      PLANETEN.forEach(function (p, j) {
        var rr = p[1] * AE * k;
        if (rr < 16 || rr > Math.hypot(Math.max(cx, B - cx), Math.max(cy, H - cy))) return;
        if (rr < verdeckt) { innere.push(p[0]); return; }
        gezeigt++;
        c.strokeStyle = rgba(linie, p[0] === "Erde" ? 2.2 : 1.4);
        c.beginPath(); c.arc(cx, cy, rr, 0, 2 * Math.PI); c.stroke();
        var w = -0.62 - j * 0.16, px = cx + rr * Math.cos(w), py = cy + rr * Math.sin(w);
        if (px > 6 && px < B - 6 && py > 6 && py < H - 6) {
          c.fillStyle = rgba(p[0] === "Erde" ? farbe("hr-b") : schwach);
          c.beginPath(); c.arc(px, py, 2.6, 0, 2 * Math.PI); c.fill();
          schrift(c, "600 11px", rgba(schwach), p[0] === "Erde" ? "Erdbahn" : p[0], px + 6, py - 5, "left", himmel);
        }
      });
      if (gezeigt || innere.length) {
        var liste = innere.length > 1 ? innere.slice(0, -1).join(", ") + " und " + innere[innere.length - 1] : innere[0];
        var hinweis = !innere.length ? "gestrichelt: Planetenbahnen zum Vergleich" :
          z.stern === 1 ? "verschluckt: " + liste : "größer als die Bahn von " + liste;
        schrift(c, "500 11px", rgba(schwach), hinweis, B - (schmal ? 14 : 20), H - (schmal ? 16 : 20), "right", himmel);
      }
      var rSonne = k;
      if (rSonne > 5 && rSonne < 2 * Math.max(B, H) && rSonne > rStern + 3 && zz.obj === "stern") {
        c.strokeStyle = rgba(titel, 0.7);
        c.beginPath(); c.arc(cx, cy, rSonne, 0, 2 * Math.PI); c.stroke();
        var ws = 2.35;
        var sx = cx + rSonne * Math.cos(ws), sy = cy + rSonne * Math.sin(ws);
        if (sx > 40 && sy < H - 10) schrift(c, "600 11px", rgba(titel), "Sonne heute", sx - 6, sy + 14, "right", himmel);
      }
      c.setLineDash([]);

      /* Erde zum Vergleich neben kleinen Sternen */
      var rErde = 0.00916 * k;
      if (rErde > 2.5 && rErde < H * 0.25 && zz.obj !== "sl") {
        var ex = cx + Math.max(rStern, 6) + rErde + (schmal ? 24 : 38), ey = cy;
        var bl = farbe("hr-b");
        var gE = c.createRadialGradient(ex - rErde * 0.3, ey - rErde * 0.3, rErde * 0.1, ex, ey, rErde);
        gE.addColorStop(0, rgba(mische(bl, WEISS, 0.4)));
        gE.addColorStop(1, rgba(mische(bl, SCHWARZ, 0.45)));
        c.fillStyle = gE;
        c.beginPath(); c.arc(ex, ey, rErde, 0, 2 * Math.PI); c.fill();
        schrift(c, "600 11px", rgba(schwach), "Erde", ex, ey + rErde + 15, "center", himmel);
      }

      /* Planetarischer Nebel */
      if (zz.neb > 0 && zz.nebA > 0.01) nebel(c, cx, cy, zz.neb * k, zz.nebA);
      /* Supernova-Überrest */
      if (zz.sn > 0 && zz.snA > 0.01) ueberrest(c, cx, cy, zz.sn * k, zz.snA);

      /* der Stern selbst */
      if (zz.obj === "sl") {
        loch(c, cx, cy, zz.R * k);
        if (zz.geistA > 0.01) {
          c.save(); c.globalAlpha = zz.geistA;
          sternMalen(c, cx, cy, zz.geist * k, { T: zz.T, R: zz.geist, sch: 0 }, st);
          c.restore();
        }
      }
      else if (zz.obj === "sn") feuerball(c, cx, cy, zz.sn * k, zz);
      else if (zz.obj === "ns") neutronenstern(c, cx, cy, Math.max(rStern, 2));
      else sternMalen(c, cx, cy, rStern, zz, st);

      /* Lichtblitz der Supernova */
      if (zz.blitz > 0.01) {
        var sn1 = farbe("stern-sn-1"), rb = Math.max(B, H) * (0.35 + 0.6 * zz.blitz);
        var gB = c.createRadialGradient(cx, cy, 0, cx, cy, rb);
        gB.addColorStop(0, rgba(sn1, zz.blitz));
        gB.addColorStop(0.12, rgba(sn1, 0.85 * zz.blitz));
        gB.addColorStop(0.4, rgba(farbe("stern-sn-3"), 0.25 * zz.blitz));
        gB.addColorStop(1, rgba(sn1, 0));
        c.fillStyle = gB;
        c.fillRect(0, 0, B, H);
      }

      /* Maßstab unten links */
      massstab(c, schmal ? 14 : 20, H - (schmal ? 16 : 20), k, B, text, himmel);

      /* Innen nach Masse */
      innen(c, zz, B, H, schmal, text, schwach, himmel);

      /* Kopfzeile: Phase und Zeit */
      var ph = st.phasen[zz.ph];
      schrift(c, (schmal ? "700 14px" : "700 16px"), rgba(titel), (zz.ph + 1) + " · " + ph.name, 16, schmal ? 24 : 30, "left", himmel);
      schrift(c, (schmal ? "500 12px" : "500 13px"), rgba(text), zeitText(zz), 16, schmal ? 42 : 50, "left", himmel);
      c.restore();
      c.restore();

      bild.canvas.setAttribute("aria-label", st.name + ", Phase " + (zz.ph + 1) + ": " + ph.name + ". " + zeitText(zz) +
        ". Radius " + radiusText(zz.R) + ".");
    }

    function sternMalen(c, cx, cy, r, zz, st) {
      var col = sternFarbe(zz.T), rr = Math.max(r, 1.8);
      if (zz.T > 10000) col = mische(col, WEISS, begrenze((lg(zz.T) - 4) * 0.9, 0, 0.45));
      /* Staubscheibe um den Protostern: hinterer Teil */
      if (zz.sch > 0.02) scheibe(c, cx, cy, rr, zz.sch, true);
      /* Leuchten */
      var hof = rr < 8 ? 16 : rr * 2.2;
      var gH = c.createRadialGradient(cx, cy, rr * 0.6, cx, cy, hof);
      gH.addColorStop(0, rgba(mische(col, WEISS, 0.3), 0.55));
      gH.addColorStop(0.35, rgba(col, 0.18));
      gH.addColorStop(1, rgba(col, 0));
      c.fillStyle = gH;
      c.beginPath(); c.arc(cx, cy, hof, 0, 2 * Math.PI); c.fill();
      /* Scheibe mit Randverdunkelung */
      var gS = c.createRadialGradient(cx - rr * 0.22, cy - rr * 0.22, rr * 0.05, cx, cy, rr);
      gS.addColorStop(0, rgba(mische(col, WEISS, 0.7)));
      gS.addColorStop(0.55, rgba(mische(col, WEISS, 0.18)));
      gS.addColorStop(0.9, rgba(col));
      gS.addColorStop(1, rgba(mische(col, SCHWARZ, 0.38)));
      c.fillStyle = gS;
      c.beginPath(); c.arc(cx, cy, rr, 0, 2 * Math.PI); c.fill();
      /* Konvektionszellen (Granulation); Riesen haben wenige riesige Zellen */
      if (rr > 16 && zz.R > 0.05) {
        c.save();
        c.beginPath(); c.arc(cx, cy, rr, 0, 2 * Math.PI); c.clip();
        var riese = zz.R > 40, anzahl = riese ? 16 : 70, zr = zufall(31 + z.stern * 7 + (riese ? 1 : 0));
        for (var j = 0; j < anzahl; j++) {
          var w = zr() * 2 * Math.PI, d = Math.sqrt(zr()) * rr * 0.95;
          var x = cx + d * Math.cos(w), y = cy + d * Math.sin(w), gr = rr * (riese ? 0.18 + zr() * 0.16 : 0.05 + zr() * 0.05);
          var hell = zr() < 0.5;
          var gZ = c.createRadialGradient(x, y, 0, x, y, gr);
          gZ.addColorStop(0, rgba(hell ? WEISS : SCHWARZ, riese ? 0.13 : 0.09));
          gZ.addColorStop(1, rgba(hell ? WEISS : SCHWARZ, 0));
          c.fillStyle = gZ;
          c.beginPath(); c.arc(x, y, gr, 0, 2 * Math.PI); c.fill();
        }
        c.restore();
      }
      if (zz.sch > 0.02) scheibe(c, cx, cy, rr, zz.sch, false);
      void st;
    }

    function scheibe(c, cx, cy, r, a, hinten) {
      var f = farbe("stern-scheibe"), ra = r * 3.6, rb = r * 0.9;
      c.save();
      c.beginPath();
      if (hinten) c.rect(cx - ra - 2, cy - rb - 2, 2 * ra + 4, rb + 2);
      else c.rect(cx - ra - 2, cy, 2 * ra + 4, rb + 2);
      c.clip();
      c.translate(cx, cy);
      c.scale(1, rb / ra);
      var g = c.createRadialGradient(0, 0, r * 1.05, 0, 0, ra);
      g.addColorStop(0, rgba(f, 0));
      g.addColorStop(0.12, rgba(mische(f, WEISS, 0.35), 0.75 * a));
      g.addColorStop(0.5, rgba(f, 0.45 * a));
      g.addColorStop(1, rgba(f, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(0, 0, ra, 0, 2 * Math.PI); c.fill();
      c.restore();
    }

    function nebel(c, cx, cy, R, a) {
      var n1 = farbe("stern-nebel-1"), n2 = farbe("stern-nebel-2");
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 1.08);
      g.addColorStop(0, rgba(n1, 0.1 * a));
      g.addColorStop(0.55, rgba(n1, 0.28 * a));
      g.addColorStop(0.78, rgba(mische(n1, n2, 0.5), 0.45 * a));
      g.addColorStop(0.92, rgba(n2, 0.55 * a));
      g.addColorStop(1, rgba(n2, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, R * 1.08, 0, 2 * Math.PI); c.fill();
      var zr = zufall(77);
      for (var j = 0; j < 90; j++) {
        var w = zr() * 2 * Math.PI, d = R * (0.72 + zr() * 0.3), gr = R * (0.03 + zr() * 0.05);
        var x = cx + d * Math.cos(w), y = cy + d * Math.sin(w);
        var gk = c.createRadialGradient(x, y, 0, x, y, gr);
        gk.addColorStop(0, rgba(zr() < 0.6 ? n2 : n1, 0.45 * a));
        gk.addColorStop(1, rgba(n2, 0));
        c.fillStyle = gk;
        c.beginPath(); c.arc(x, y, gr, 0, 2 * Math.PI); c.fill();
      }
    }

    /* Supernova: Feuerball aus der abgesprengten Hülle, in der Mitte der
       junge Neutronenstern */
    function feuerball(c, cx, cy, R, zz) {
      var col = sternFarbe(zz.T), a = Math.min(1, 0.06 + zz.blitz);
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
      g.addColorStop(0, rgba(WEISS, a));
      g.addColorStop(0.45, rgba(mische(col, WEISS, 0.5), 0.8 * a));
      g.addColorStop(0.85, rgba(col, 0.45 * a));
      g.addColorStop(1, rgba(col, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(mische(farbe("stern-n"), WEISS, 0.5));
      c.beginPath(); c.arc(cx, cy, 2.2, 0, 2 * Math.PI); c.fill();
    }

    function ueberrest(c, cx, cy, R, a) {
      var s2 = farbe("stern-sn-2"), s3 = farbe("stern-sn-3");
      var g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
      g.addColorStop(0, rgba(s3, 0.22 * a));
      g.addColorStop(0.7, rgba(s3, 0.08 * a));
      g.addColorStop(1, rgba(s3, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.fill();
      var zr = zufall(1054);
      c.lineCap = "round";
      c.strokeStyle = rgba(s2, 0.18 * a);
      c.lineWidth = Math.max(2, R * 0.05);
      c.beginPath(); c.arc(cx, cy, R * 0.86, 0, 2 * Math.PI); c.stroke();
      for (var j = 0; j < 420; j++) {
        var w = zr() * 2 * Math.PI, d = R * (0.55 + zr() * 0.48), lang = R * (0.04 + zr() * 0.14);
        var w2 = w + (zr() - 0.5) * 0.5;
        c.strokeStyle = rgba(zr() < 0.62 ? s2 : s3, (0.25 + zr() * 0.5) * a);
        c.lineWidth = Math.max(0.6, R * 0.006 * (0.5 + zr()));
        c.beginPath();
        c.moveTo(cx + d * Math.cos(w), cy + d * Math.sin(w));
        c.quadraticCurveTo(cx + (d + lang * 0.5) * Math.cos(w2), cy + (d + lang * 0.5) * Math.sin(w2),
          cx + (d + lang) * Math.cos(w), cy + (d + lang) * Math.sin(w));
        c.stroke();
      }
    }

    function neutronenstern(c, cx, cy, r) {
      var n = farbe("stern-n"), w = -0.42, lang = Math.max(r * 9, 120);
      /* zwei Strahlungskegel entlang der Magnetachse (Pulsar) */
      [1, -1].forEach(function (sgn) {
        var g = c.createLinearGradient(cx, cy, cx + sgn * lang * Math.sin(w), cy - sgn * lang * Math.cos(w));
        g.addColorStop(0, rgba(n, 0.7));
        g.addColorStop(1, rgba(n, 0));
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(cx + sgn * lang * Math.sin(w - 0.13), cy - sgn * lang * Math.cos(w - 0.13));
        c.lineTo(cx + sgn * lang * Math.sin(w + 0.13), cy - sgn * lang * Math.cos(w + 0.13));
        c.closePath(); c.fill();
      });
      var hof = Math.max(r * 2.4, 14);
      var gH = c.createRadialGradient(cx, cy, r * 0.5, cx, cy, hof);
      gH.addColorStop(0, rgba(mische(n, WEISS, 0.6), 0.8));
      gH.addColorStop(1, rgba(n, 0));
      c.fillStyle = gH;
      c.beginPath(); c.arc(cx, cy, hof, 0, 2 * Math.PI); c.fill();
      var gS = c.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.05, cx, cy, r);
      gS.addColorStop(0, rgba(WEISS));
      gS.addColorStop(1, rgba(mische(n, SCHWARZ, 0.2)));
      c.fillStyle = gS;
      c.beginPath(); c.arc(cx, cy, r, 0, 2 * Math.PI); c.fill();
    }

    function loch(c, cx, cy, rs) {
      rs = Math.max(rs, 1.6);
      var ring = farbe("stern-ring"), rsch = 2.6 * rs;
      var g = c.createRadialGradient(cx, cy, rsch * 0.95, cx, cy, rsch * 1.6);
      g.addColorStop(0, rgba(ring, 0.55));
      g.addColorStop(0.15, rgba(ring, 0.18));
      g.addColorStop(1, rgba(ring, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, rsch * 1.6, 0, 2 * Math.PI); c.fill();
      c.fillStyle = rgba(farbe("loch"));
      c.beginPath(); c.arc(cx, cy, rsch, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = rgba(mische(ring, WEISS, 0.4), 0.95);
      c.lineWidth = Math.max(1.2, rsch * 0.035);
      c.beginPath(); c.arc(cx, cy, rsch * 1.01, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([2, 4]);
      c.strokeStyle = rgba(farbe("hr-text-schwach"), 0.7);
      c.lineWidth = 1;
      c.beginPath(); c.arc(cx, cy, rs, 0, 2 * Math.PI); c.stroke();
      c.setLineDash([]);
      if (rs > 30) schrift(c, "600 11px", rgba(farbe("hr-text-schwach")), "Ereignishorizont", cx, cy + rs + 4 + 11, "center", farbe("loch"));
    }

    function massstab(c, x, y, k, B, text, himmel) {
      var ziel = B * 0.2, km = ziel / k * KM_RS;      // so viele km passen in ziel Pixel
      var e = Math.floor(lg(km)), basis = Math.pow(10, e), wert;
      wert = km / basis >= 5 ? 5 * basis : km / basis >= 2 ? 2 * basis : basis;
      var px = wert / KM_RS * k, beschr;
      if (wert >= 1e12) {
        var lj = wert / 9.461e12;
        var e2 = Math.floor(lg(lj)), b2 = Math.pow(10, e2);
        lj = lj / b2 >= 5 ? 5 * b2 : lj / b2 >= 2 ? 2 * b2 : b2;
        px = lj * 9.461e12 / KM_RS * k;
        beschr = zahl(lj, lj < 1 ? 1 : 0) + (lj === 1 ? " Lichtjahr" : " Lichtjahre");
      } else if (wert >= 1e9) beschr = zahl(wert / 1e9, 0) + " Mrd. km";
      else if (wert >= 1e6) beschr = zahl(wert / 1e6, 0) + " Mio. km";
      else beschr = tausender(wert) + " km";
      c.strokeStyle = rgba(text, 0.85);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x, y - 4); c.lineTo(x, y); c.lineTo(x + px, y); c.lineTo(x + px, y - 4);
      c.stroke();
      schrift(c, "600 11px", rgba(text, 0.9), beschr, x + px / 2, y - 7, "center", himmel);
    }

    function innen(c, zz, B, H, schmal, text, schwach, himmel) {
      var ri = schmal ? Math.min(B * 0.15, 54) : Math.min(H * 0.19, B * 0.11, 82);
      var ix = B - ri - (schmal ? 14 : 24), iy = ri + (schmal ? 62 : 46);
      if (schmal) schrift(c, "700 11px", rgba(schwach), "INNEN", B - 14, iy - ri - 10, "right", himmel);
      else schrift(c, "700 11px", rgba(schwach), "INNEN (NACH MASSE)", ix, iy - ri - 10, "center", himmel);
      c.save();
      if (zz.obj === "sl") {
        c.fillStyle = rgba(farbe("loch"));
        c.strokeStyle = rgba(farbe("stern-ring"), 0.9);
        c.lineWidth = 2;
        c.beginPath(); c.arc(ix, iy, ri, 0, 2 * Math.PI); c.fill(); c.stroke();
        schrift(c, "600 11px", rgba(text), "kein Inneres", ix, iy + 4, "center", null);
        c.restore();
        return;
      }
      var liste = zz.schalen.slice().reverse();
      liste.forEach(function (q) {
        var st = STOFFE[q[0]], f = farbe(st[1]), rr = ri * Math.cbrt(q[1]);
        var g = c.createRadialGradient(ix - rr * 0.3, iy - rr * 0.3, 0, ix, iy, rr);
        g.addColorStop(0, rgba(mische(f, WEISS, 0.25)));
        g.addColorStop(1, rgba(mische(f, SCHWARZ, 0.15)));
        c.fillStyle = g;
        c.beginPath(); c.arc(ix, iy, rr, 0, 2 * Math.PI); c.fill();
        c.strokeStyle = rgba(himmel, 0.55);
        c.lineWidth = 1;
        c.stroke();
      });
      /* Fusionszonen */
      var glut = farbe("stern-glut");
      zz.brennt.forEach(function (b) {
        if (b <= 0.001) {
          var g = c.createRadialGradient(ix, iy, 0, ix, iy, ri * 0.24);
          g.addColorStop(0, rgba(WEISS, 0.95));
          g.addColorStop(0.35, rgba(glut, 0.85));
          g.addColorStop(1, rgba(glut, 0));
          c.fillStyle = g;
          c.beginPath(); c.arc(ix, iy, ri * 0.24, 0, 2 * Math.PI); c.fill();
        } else {
          var rb = ri * Math.cbrt(b);
          c.shadowColor = rgba(glut, 0.9);
          c.shadowBlur = 6;
          c.strokeStyle = rgba(mische(glut, WEISS, 0.4), 0.9);
          c.lineWidth = 1.8;
          c.beginPath(); c.arc(ix, iy, rb, 0, 2 * Math.PI); c.stroke();
          c.shadowBlur = 0;
        }
      });
      c.restore();
      /* Legende: von außen nach innen */
      var lx = schmal ? 14 : ix - ri - 16, ly = schmal ? H * 0.6 - 30 : iy - ri + 4, zeile = 15;
      if (schmal) return;
      zz.schalen.slice().reverse().forEach(function (q, j) {
        var st = STOFFE[q[0]], y = ly + j * zeile, innenGrenze = j < zz.schalen.length - 1 ? zz.schalen[zz.schalen.length - 2 - j][1] : 0;
        var brennt = zz.brennt.some(function (b) { return Math.abs(b - innenGrenze) < 0.004 || (innenGrenze === 0 && b < 0.001); });
        c.fillStyle = rgba(farbe(st[1]));
        c.fillRect(lx - 9, y - 8, 9, 9);
        schrift(c, "500 11px", rgba(brennt ? farbe("stern-glut") : text), st[0] + (brennt ? " · brennt" : ""), lx - 14, y, "right", himmel);
      });
    }

    /* Legende als Liste unter dem Bild (nur bei schmaler Bühne; breit steht sie im Bild) */
    var legendeAlt = "";
    function legendeSchreiben(zz) {
      var schmal = bild.b < 520, teile = [];
      legende.hidden = !schmal || zz.obj === "sl";
      if (legende.hidden) return;
      zz.schalen.slice().reverse().forEach(function (q, j) {
        var innenGrenze = j < zz.schalen.length - 1 ? zz.schalen[zz.schalen.length - 2 - j][1] : 0;
        var brennt = zz.brennt.some(function (b) { return Math.abs(b - innenGrenze) < 0.004 || (innenGrenze === 0 && b < 0.001); });
        teile.push([q[0], brennt]);
      });
      var schluessel = JSON.stringify(teile);
      if (schluessel === legendeAlt) return;
      legendeAlt = schluessel;
      legende.textContent = "";
      teile.forEach(function (q) {
        var li = h("li", q[1] ? "brennt" : null);
        li.append(h("span", "sl-stoff " + STOFFE[q[0]][1]), document.createTextNode(STOFFE[q[0]][0] + (q[1] ? " · brennt" : "")));
        legende.append(li);
      });
    }

    function anzeigen() {
      var st = STERNE[z.stern], zz = zustand(st, z.u);
      regler.value = Math.round(z.u / st.W * 1000);
      regler.setAttribute("aria-valuetext", st.phasen[zz.ph].name + ", " + zeitText(zz));
      segmente.forEach(function (sg, j) { sg.classList.toggle("aktiv", j === zz.ph); });
      var summe = st.echt.reduce(function (x, y) { return x + y; }, 0);
      echtMarke.style.left = (begrenze(zz.alter / st.lebensende, 0, 1) * 100).toFixed(2) + "%";
      void summe;
      malen();
      hrAktuell(st, zz);
      var ph = st.phasen[zz.ph];
      legendeSchreiben(zz);
      werte.zeit.textContent = zeitText(zz).replace("Alter: ", "");
      werte.masse.textContent = zahl(zz.m, zz.m < 1 ? 2 : zz.m < 20 ? 1 : 0) + " M☉";
      werte.radius.textContent = zz.obj === "sl" ? radiusText(zz.R) + " (Horizont)" :
        zz.obj === "sn" ? "Trümmer: " + radiusText(zz.sn) : radiusText(zz.R);
      werte.L.textContent = zz.obj === "sl" ? "0" : gross(zz.L);
      werte.T.textContent = zz.obj === "sl" ? "–" : tausender(zz.T < 1e4 ? Math.round(zz.T / 10) * 10 : zz.T < 1e5 ? Math.round(zz.T / 100) * 100 : Math.round(zz.T / 1000) * 1000) + " K";
      werte.kern.textContent = ph.kern;
      var neu = ph.name + ": " + ph.text;
      if (teil.status.textContent !== neu) teil.status.textContent = neu;
    }

    spielDef.faktor = STERNE[z.stern].W / 28;
    markiere(wahl, z.stern);
    leisteBauen();
    hrNeu();
  }

  /* ---------- kleine Zeichenhelfer ---------- */
  function rund(c, x, y, b, h2, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + b - r, y); c.quadraticCurveTo(x + b, y, x + b, y + r);
    c.lineTo(x + b, y + h2 - r); c.quadraticCurveTo(x + b, y + h2, x + b - r, y + h2);
    c.lineTo(x + r, y + h2); c.quadraticCurveTo(x, y + h2, x, y + h2 - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }
  /* Text mit dunklem Rand (wie .halo) in Inter */
  function schrift(c, art, farbeText, inhalt, x, y, anker, rand) {
    c.font = art + " Inter, system-ui, sans-serif";
    c.textAlign = anker || "left";
    c.textBaseline = "alphabetic";
    if (rand) {
      c.lineJoin = "round";
      c.lineWidth = 3.5;
      c.strokeStyle = rgba(rand, 0.9);
      c.strokeText(inhalt, x, y);
    }
    c.fillStyle = farbeText;
    c.fillText(inhalt, x, y);
  }

  I.modell("sternenleben", sternenleben);
})(window.Interaktiv);
