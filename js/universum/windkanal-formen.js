/* =========================================================================
   WINDKANAL, FORMEN: alles, was man in den Wind stellen kann
   =========================================================================
   window.WindFormen = { gruppen, liste, zeichne }.

   Jede Form ist ein Schattenriss von der Seite, die Nase zeigt nach links
   (der Wind kommt von links). Gezeichnet wird in einem eigenen Kästchen
   mit beliebigen Einheiten; `box` = [links, oben, rechts, unten] sagt, wie
   groß es ist. Der Windkanal schiebt, dreht und vergrößert das Kästchen.

   Felder einer Form:
     id, name     Adresse (#kuh) und Beschriftung
     gruppe       id aus `gruppen`
     box          Umriss des Kästchens
     l            Länge im Bild als Anteil der Bildbreite
     boden        true: steht auf der Fahrbahn (Laufband), nicht drehbar
     winkel       Anstellwinkel beim Laden in Grad (Nase hoch = positiv)
     satz         ein Satz für die Tafel im Bild
     z(c, m)      zeichnet mit fill/stroke in der eingestellten Farbe;
                  m = kleinste Strichbreite, die das Rechengitter noch sieht

   Zahlen in `satz`: nachgeschlagen am 2026-12-25 sind Cessna 172 (über
   44 000 Stück, seit 1956, 8,28 m, 226 km/h), A320 (37,57 m, 829 km/h),
   747-400 (70,66 m, 397 bis 413 t), A380 (72,72 m, 24,09 m, 560 t),
   Concorde (127 °C an der Nase, bis 30 cm länger), Käfer (c_w 0,48),
   Model 3 (0,219), Lkw (0,5 bis 0,85), Maße von Golf, 911 und G-Klasse.
   Geprüft 2026-12-30 (dabei berichtigt): c_w von Golf (0,28), 911 (0,29) und G-Klasse (0,5) sowie die
   Länge des Eurofighters stammen aus dem Gedächtnis; ebenso die Aussage
   zum Abtrieb des Formel-1-Wagens und c_w·A der Radfahrer.
   ========================================================================= */
(function () {
  "use strict";

  var TAU = 2 * Math.PI;
  function pf(c, d) { c.fill(new Path2D(d)); }
  function kr(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function li(c, p, w) {
    c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
  /* Räder und Speichenräder: Sie stehen nur im Bild, nicht in der Strömung.
     Im flachen Kanal wäre ein Rad eine Walze über die ganze Breite und
     würde die Luft unter dem Auto absperren. Sammelt die Zeichenfläche
     Zierteile (c.zier ist eine Liste), wird das Rad dort nur notiert. */
  function ring(c, x, y, r, w) {
    zier(c, function (z) { z.lineWidth = Math.min(w, 3.2); z.beginPath(); z.arc(x, y, r, 0, TAU); z.stroke(); });
  }
  function bogen(c, x, y, r, a, b, w) { c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.arc(x, y, r, a, b); c.stroke(); }

  /* Flügelprofil nach der NACA-Formel: Länge L ab (x0, y0), Dicke t, Wölbung w bei Anteil p */
  function profil(c, x0, y0, L, t, w, p) {
    var n = 40, i, u, ob = [], un = [];
    for (i = 0; i <= n; i++) {
      u = 0.5 * (1 - Math.cos(Math.PI * i / n));
      var d = 5 * t * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      var m = w === 0 ? 0 : (u < p ? w / (p * p) * (2 * p * u - u * u) : w / ((1 - p) * (1 - p)) * (1 - 2 * p + 2 * p * u - u * u));
      ob.push(x0 + u * L, y0 - (m + d) * L);
      un.push(x0 + u * L, y0 - (m - d) * L);
    }
    c.beginPath(); c.moveTo(ob[0], ob[1]);
    for (i = 2; i < ob.length; i += 2) c.lineTo(ob[i], ob[i + 1]);
    for (i = un.length - 2; i >= 0; i -= 2) c.lineTo(un[i], un[i + 1]);
    c.closePath(); c.fill();
  }

  /* Zierteile: nur aufgemalt, nicht in der Strömung. Sammelt die Zeichenfläche
     Zierteile (c.zier ist eine Liste), wird die Zeichenfunktion dort notiert
     und später über die Form gemalt. Sonst (Kacheln) gleich in c.zierFarbe. */
  function zier(c, fn) {
    if (c.zier) { c.zier.push(fn); return; }
    var alt = c.fillStyle;
    c.fillStyle = c.strokeStyle = c.zierFarbe || alt;
    fn(c);
    c.fillStyle = c.strokeStyle = alt;
  }
  function rad(c, x, y, r) {
    zier(c, function (z) {
      kr(z, x, y, r);
      var alt = z.fillStyle; z.fillStyle = z.nabenFarbe || alt;
      kr(z, x, y, 0.5 * r); z.fillStyle = alt;
    });
  }
  /* Fensterreihe von x0 bis x1 in Höhe y (Abstand ab, Größe g) */
  function fenster(z, x0, x1, y, ab, g) { for (var x = x0; x <= x1; x += ab) z.fillRect(x, y - g, g, 1.4 * g); }
  /* Umriss aus Punkten (x, Höhe über dem Boden): weich gerundet, nach einem K
     folgt eine scharfe Ecke. Maße wie beim Vorbild, y zeigt im Bild nach unten. */
  var K = "ecke";
  function um(c, roh) {
    var p = [], i;
    for (i = 0; i < roh.length; i += 2) {
      var e = { x: roh[i], y: -roh[i + 1], k: false };
      if (roh[i + 2] === K) { e.k = true; i++; }
      p.push(e);
    }
    var n = p.length;
    function mitte(a, b) { return { x: 0.5 * (a.x + b.x), y: 0.5 * (a.y + b.y) }; }
    var s = p[n - 1].k ? p[n - 1] : mitte(p[n - 1], p[0]);
    c.beginPath(); c.moveTo(s.x, s.y);
    for (i = 0; i < n; i++) {
      var q = p[i], nach = p[(i + 1) % n];
      if (q.k) c.lineTo(q.x, q.y);
      else { var z = nach.k ? nach : mitte(q, nach); c.quadraticCurveTo(q.x, q.y, z.x, z.y); if (nach.k) { /* Ecke wird im nächsten Schritt gesetzt */ } }
    }
    c.closePath(); c.fill();
  }

  var gruppen = [
    { id: "formen", name: "Grundformen" },
    { id: "flug", name: "Flugzeuge" },
    { id: "auto", name: "Fahrzeuge" },
    { id: "spass", name: "Lustiges" },
    { id: "selbst", name: "Selbst zeichnen" }
  ];

  var liste = [
    /* ---------- Grundformen ---------- */
    { id: "kugel", name: "Kugel", gruppe: "formen", box: [0, 0, 60, 60], l: 0.16,
      satz: "Hinter der Kugel reißt die Strömung ab und Wirbel lösen sich abwechselnd oben und unten. Eine echte Kugel hat einen c_w-Wert von knapp 0,5.",
      z: function (c) { kr(c, 30, 30, 30); } },
    { id: "platte", name: "Platte quer", gruppe: "formen", box: [0, 0, 9, 60], l: 0.03,
      satz: "Ein Brett quer im Wind: Die Luft staut sich davor und dahinter bleibt ein breites Totwasser. Eine echte quadratische Platte hat etwa c_w 1,2.",
      z: function (c) { c.fillRect(0, 0, 9, 60); } },
    { id: "schale", name: "Schale", gruppe: "formen", box: [0, 0, 36, 64], l: 0.1,
      satz: "Eine Schale, die den Wind einfängt, bremst noch stärker als eine Platte. So arbeitet ein Fallschirm (echte Halbschale: c_w etwa 1,4).",
      z: function (c, m) { bogen(c, 0, 32, 30, -0.5 * Math.PI, 0.5 * Math.PI, Math.max(6, m)); } },
    { id: "tropfen", name: "Tropfen", gruppe: "formen", box: [0, 0, 200, 60], l: 0.5,
      satz: "Vorn rund, hinten spitz: Die Luft bleibt viel länger am Körper als bei der Kugel. In echter Luft kommt ein Stromlinienkörper auf c_w etwa 0,05, in der zähen Luft des Modells bremst er mehr.",
      z: function (c) { profil(c, 0, 30, 200, 0.3, 0, 0.4); } },
    { id: "fluegel", name: "Flügel", gruppe: "formen", box: [0, 0, 200, 34], l: 0.42, winkel: 0,
      satz: "Der Flügel lenkt die Luft nach unten und wird dafür nach oben gedrückt. Stell ihn steiler an und beobachte, was oben mit der Strömung passiert.",
      z: function (c) { profil(c, 0, 22, 200, 0.12, 0.04, 0.4); } },

    /* ---------- Flugzeuge (Rumpf von der Seite, Maße in Metern, Höhe über dem Boden) ----------
       Fest in der Strömung sind Rumpf und Seitenleitwerk. Flügel, Triebwerke und
       Fenster sind nur aufgemalt (zier), denn sie liegen nicht in der Schnittebene. */
    { id: "cessna", name: "Cessna 172", gruppe: "flug", box: [-0.1, -2.9, 8.4, 0.05], l: 0.4, winkel: 2,
      satz: "Das meistgebaute Flugzeug der Welt: über 44 000 Stück seit 1956. Festes Fahrwerk und Streben kosten Tempo, dafür ist es gutmütig. Reisetempo etwa 225 km/h.",
      z: function (c, m) {
        um(c, [0, 1.25, 0.3, 1.6, 1.6, 1.78, K, 2.35, 2.3, 2.9, 2.38, 4.0, 2.25, 5.5, 1.78, 7.0, 1.52, 7.3, 1.56, K, 7.85, 2.72, K, 8.28, 2.72, K, 8.22, 1.4, 8.1, 1.2, K, 6, 0.98, 4.2, 0.68, 2.0, 0.62, 0.4, 0.88]);
        profil(c, 2.15, -2.42, 1.65, 0.13, 0.03, 0.4);
        li(c, [1.0, -0.75, 0.95, -0.3], Math.max(0.09, m)); li(c, [3.0, -0.8, 3.15, -0.3], Math.max(0.12, m));
        rad(c, 0.95, -0.22, 0.22); rad(c, 3.15, -0.22, 0.24);
        zier(c, function (z) {
          z.fillRect(0.02, -2.2, 0.07, 1.9);
          um(z, [2.45, 1.85, K, 2.55, 2.25, K, 3.6, 2.22, K, 4.3, 2.1, K, 4.3, 1.85, K]);
        });
      } },
    { id: "a320", name: "Airbus A320", gruppe: "flug", box: [-0.2, -11.9, 37.8, -0.4], l: 0.52, winkel: 2,
      satz: "Das Arbeitstier der Kurzstrecke: 37,6 Meter lang, rund 180 Sitze, Reisetempo 830 km/h. Flügel und Triebwerk sind nur aufgemalt, sie stehen quer zum Bild.",
      z: function (c) {
        um(c, [0, 3.3, 0.6, 4.3, 2.2, 5.2, 4.6, 5.7, 26, 5.7, 30.2, 5.75, K, 34.6, 11.76, K, 36.7, 11.76, K, 36.0, 5.6, K, 37.57, 4.7, 37.4, 4.2, 31, 2.7, 24, 1.6, 5, 1.6, 1.5, 2.1, 0.2, 2.8]);
        zier(c, function (z) {
          um(z, [1.1, 4.35, K, 1.5, 4.9, K, 2.5, 5.0, K, 2.5, 4.4, K]);
          fenster(z, 4.2, 31.5, -4.35, 0.75, 0.3);
          um(z, [12.5, 2.3, K, 21.5, 2.9, K, 22.3, 2.6, K, 14, 1.75, K]);
          um(z, [10.2, 1.5, 10.6, 2.3, 13.6, 2.35, K, 13.9, 0.75, K, 10.6, 0.7]);
          um(z, [32.2, 4.9, K, 36.8, 5.3, K, 37.1, 5.0, K, 33.5, 4.5, K]);
        });
      } },
    { id: "b747", name: "Boeing 747", gruppe: "flug", box: [-0.3, -19.6, 71, -0.6], l: 0.56, winkel: 2,
      satz: "Der Jumbo-Jet mit dem Buckel: 70,7 Meter lang, bis zu 400 Tonnen schwer. Der Buckel läuft sanft aus, deshalb stört er die Strömung kaum.",
      z: function (c) {
        um(c, [0, 4.6, 1.5, 6.6, 4, 8.7, 7, 10.2, 11, 10.6, 19, 10.5, 24, 9.2, 28, 8.75, 50, 8.75, 53.5, 8.85, K, 62.5, 19.4, K, 67, 19.4, K, 65.6, 8.6, K, 70.7, 7.4, 70.3, 6.6, 58, 4.1, 46, 2.3, 8, 2.1, 2.5, 2.9, 0.4, 3.8]);
        zier(c, function (z) {
          um(z, [3.6, 8.7, K, 4.4, 9.5, K, 6.4, 9.7, K, 6.4, 8.9, K]);
          fenster(z, 8, 21, -9.5, 1.1, 0.4); fenster(z, 5, 58, -6.3, 1.1, 0.4);
          um(z, [22, 3.4, K, 37, 4.4, K, 38.5, 3.9, K, 25, 2.6, K]);
          um(z, [19.5, 1.2, 20.1, 2.9, 24.5, 3.0, K, 24.9, 0.75, K, 20.1, 0.7]);
          um(z, [28, 2.2, 28.5, 3.6, 32.3, 3.7, K, 32.6, 1.7, K, 28.5, 1.65]);
          um(z, [58.5, 7.4, K, 68, 8.3, K, 68.6, 7.8, K, 61, 6.7, K]);
        });
      } },
    { id: "a380", name: "Airbus A380", gruppe: "flug", box: [-0.3, -24.3, 73, -0.5], l: 0.56, winkel: 2,
      satz: "Das größte Passagierflugzeug der Welt: 72,7 Meter lang, 24 Meter hoch, zwei durchgehende Decks, rund 560 Tonnen beim Start.",
      z: function (c) {
        um(c, [0, 4.9, 1, 6.6, 4, 9.1, 8, 10.3, 14, 10.6, 50, 10.6, 54.5, 10.7, K, 63.6, 24.1, K, 68.2, 24.1, K, 66.8, 10.4, K, 72.7, 8.9, 72.3, 8.1, 60, 4.7, 48, 2.4, 10, 2.2, 3, 3.0, 0.5, 4.1]);
        zier(c, function (z) {
          um(z, [1.8, 6.2, K, 2.5, 7.0, K, 4.6, 7.3, K, 4.6, 6.4, K]);
          fenster(z, 7, 57, -8.6, 1.15, 0.4); fenster(z, 5.5, 60, -5.9, 1.15, 0.4);
          um(z, [24, 3.6, K, 42, 4.9, K, 43.5, 4.3, K, 27, 2.7, K]);
          um(z, [21.5, 0.9, 22.2, 3.1, 27.2, 3.2, K, 27.6, 0.6, K, 22.2, 0.5]);
          um(z, [31, 2.1, 31.6, 3.9, 35.8, 4.0, K, 36.2, 1.7, K, 31.6, 1.6]);
          um(z, [60.5, 8.4, K, 70, 9.5, K, 70.6, 8.9, K, 63, 7.6, K]);
        });
      } },
    { id: "concorde", name: "Concorde", gruppe: "flug", box: [-0.3, -11.3, 62, -1.6], l: 0.6, winkel: 2,
      satz: "Flog bis 2003 mit doppelter Schallgeschwindigkeit über den Atlantik. Dabei wurde die Nadelnase über 100 Grad heiß und das Flugzeug dehnte sich um 15 bis 30 Zentimeter.",
      z: function (c) {
        um(c, [0, 3.25, K, 6, 3.95, 12, 4.9, 16, 5.3, 47, 5.3, 50, 5.4, K, 57.2, 11.0, K, 60, 11.0, K, 59.2, 5.1, K, 61.7, 4.3, K, 61, 3.8, 50, 2.7, 20, 2.35, 8, 2.8, 2, 3.05]);
        zier(c, function (z) {
          fenster(z, 9, 46, -4.5, 0.7, 0.22);
          um(z, [15, 3.1, K, 40, 3.0, K, 57, 3.3, K, 57, 2.9, K, 38, 2.6, K]);
          um(z, [41, 1.9, K, 41.5, 2.7, K, 56, 2.9, K, 56, 1.9, K]);
        });
      } },
    { id: "eurofighter", name: "Eurofighter", gruppe: "flug", box: [-0.1, -5.4, 16.1, -0.7], l: 0.46, winkel: 4,
      satz: "Kampfjet mit Deltaflügel und kleinen Entenflügeln vorn, knapp 16 Meter lang, doppelte Schallgeschwindigkeit. Der Kanal hier bläst langsamer als der Schall, deshalb entsteht kein Stoßkegel.",
      z: function (c) {
        um(c, [0, 1.9, K, 2.5, 2.25, 4.2, 2.5, K, 5.2, 3.2, 6.2, 3.32, 7.6, 2.95, 9, 2.78, 11.6, 2.72, K, 14.2, 5.28, K, 15.3, 5.28, K, 15.0, 2.6, K, 15.96, 2.4, K, 15.96, 1.5, K, 13, 1.3, 9, 1.02, 5.6, 0.92, K, 4.7, 1.32, K, 3, 1.58, 1, 1.72]);
        zier(c, function (z) {
          um(z, [4.5, 2.58, K, 5.3, 3.08, 6.2, 3.18, 7.3, 2.9, K]);
          um(z, [3.6, 2.02, K, 5.0, 2.12, K, 5.0, 1.98, K]);
          um(z, [6.2, 1.75, K, 14.6, 1.95, K, 14.6, 1.72, K]);
        });
      } },

    /* ---------- Autos und Lkw (auf dem Laufband, Maße in Dezimetern) ---------- */
    { id: "golf", name: "VW Golf", gruppe: "auto", box: [-0.3, -15.1, 43.1, 0], l: 0.36, boden: true,
      echt: "etwa 0,28", satz: "Die typische Kompaktform mit steilem Heck: 4,28 Meter lang. Hinter der Heckklappe reißt die Strömung ab und zieht einen Wirbel nach. Echter c_w-Wert: etwa 0,28.",
      z: function (c) {
        um(c, [0.6, 2.0, K, 0, 4.5, 0.8, 7.0, 5, 8.6, 11.5, 9.8, K, 17.5, 14.2, 24, 14.8, 34.5, 14.3, 38.6, 13.0, 41.3, 9.5, 42.6, 7.5, 42.8, 4.0, 42, 2.0, K]);
        rad(c, 8.5, -3.15, 3.15); rad(c, 34.7, -3.15, 3.15);
        zier(c, function (z) { um(z, [13.4, 10.3, K, 18.3, 13.6, 33.6, 13.6, 37.6, 12.5, 38.7, 10.6, K]); });
      } },
    { id: "model3", name: "Tesla Model 3", gruppe: "auto", box: [-0.3, -14.6, 47.5, 0], l: 0.4, boden: true,
      echt: "etwa 0,22", satz: "Glatte Front ohne Kühlergrill, flaches Dach, lang auslaufendes Heck: eines der windschnittigsten Serienautos. Echter c_w-Wert: etwa 0,22.",
      z: function (c) {
        um(c, [0.5, 2.0, K, 0, 4.2, 1.0, 6.3, 6, 7.8, 13.5, 9.3, K, 21, 13.6, 25.5, 14.4, 31, 14.0, 38.5, 11.6, 44, 10.2, 46.7, 9.7, K, 47.2, 6.5, 47, 3.5, 46, 2.0, K]);
        rad(c, 8.4, -3.35, 3.35); rad(c, 37.15, -3.35, 3.35);
        zier(c, function (z) { um(z, [15.3, 9.9, K, 21.7, 13.1, 30.5, 13.3, 37.3, 11.3, K, 36, 10.1, K]); });
      } },
    { id: "porsche911", name: "Porsche 911", gruppe: "auto", box: [-0.3, -13.2, 45.5, 0], l: 0.4, boden: true,
      echt: "etwa 0,29", satz: "Die Dachlinie fällt in einem Bogen bis zum Heck ab, seit 1963. Das hält die Strömung lange am Auto. Echter c_w-Wert: etwa 0,29.",
      z: function (c) {
        um(c, [0.6, 1.8, K, 0, 4.0, 1.2, 6.0, 5, 7.3, 10, 8.0, 15, 8.6, K, 21, 12.4, 25, 13.0, 29, 12.6, 36, 10.2, 42, 8.0, 44.6, 6.8, 45.2, 4.5, 44.6, 1.8, K]);
        rad(c, 9.9, -3.4, 3.4); rad(c, 34.4, -3.4, 3.4);
        zier(c, function (z) { um(z, [16.6, 9.2, K, 21.6, 12.0, 27, 12.1, 32.6, 10.4, K, 30, 9.3, K]); });
      } },
    { id: "kaefer", name: "VW Käfer", gruppe: "auto", box: [-0.3, -15.2, 41.1, 0], l: 0.36, boden: true,
      echt: "etwa 0,48", satz: "Sieht rund und windschnittig aus, ist es aber nicht: Am Buckel reißt die Strömung früh ab. Echter c_w-Wert: etwa 0,48, fast doppelt so viel wie bei heutigen Autos.",
      z: function (c) {
        um(c, [0.8, 2.6, K, 0, 4.5, 1.5, 6.6, 5, 8.6, 10, 9.6, 12.5, 10.0, K, 15, 14.0, 19, 15.0, 24, 14.6, 30, 12.0, 35, 9.0, 39, 6.5, 40.7, 4.5, 40, 2.6, K]);
        rad(c, 7.5, -3.2, 3.2); rad(c, 31.5, -3.2, 3.2);
        zier(c, function (z) { um(z, [13.8, 10.6, K, 15.8, 13.7, 23, 13.8, 27, 12.5, K, 27, 10.6, K]); });
      } },
    { id: "gklasse", name: "Mercedes G-Klasse", gruppe: "auto", box: [-0.3, -19.9, 48.5, 0], l: 0.4, boden: true,
      echt: "rund 0,5", satz: "Ein Kasten mit senkrechter Scheibe, fast unverändert seit 1979. Echter c_w-Wert: rund 0,5, dazu eine riesige Stirnfläche. Bei Tempo 130 kostet das viel Sprit.",
      z: function (c) {
        um(c, [0.3, 4.0, K, 0, 7.5, K, 0.6, 10.8, 10, 11.6, K, 12, 18.7, K, 13, 19.6, 44.5, 19.6, 45.3, 18.8, K, 45.6, 4.0, K]);
        c.fillRect(45.5, -14.6, 2.6, 7.6);
        rad(c, 8.2, -3.9, 3.9); rad(c, 37.1, -3.9, 3.9);
        zier(c, function (z) { um(z, [13.4, 12.2, K, 13.9, 18.0, K, 43.6, 18.0, K, 43.6, 12.2, K]); });
      } },
    { id: "formel1", name: "Formel-1-Wagen", gruppe: "auto", box: [-0.3, -10, 55.5, 0], l: 0.5, boden: true,
      satz: "Hier ist Luftwiderstand Nebensache. Front- und Heckflügel sind umgedrehte Tragflächen: Bei hohem Tempo drückt die Luft den Wagen stärker auf die Straße, als er wiegt.",
      z: function (c, m) {
        um(c, [5, 1.0, K, 4, 2.2, 14, 3.4, 20, 4.6, 24, 6.4, 26.5, 8.2, 30, 9.5, 34, 8.2, 44, 5.0, 50, 3.6, 50.5, 1.0, K]);
        li(c, [0.2, -2.6, 6, -1.5], Math.max(0.7, m)); li(c, [0.3, -1.1, 6, -1.1], Math.max(0.6, m));
        li(c, [49.5, -3.4, 51.5, -8.4], Math.max(0.7, m)); li(c, [48.6, -8.3, 54.8, -9.4], Math.max(0.9, m));
        rad(c, 12, -3.6, 3.6); rad(c, 48, -3.6, 3.6);
      } },
    { id: "lkw", name: "Sattelzug", gruppe: "auto", box: [-0.5, -40.5, 166, 0], l: 0.62, boden: true,
      echt: "0,5 bis 0,8", satz: "40 Tonnen, 16,5 Meter, vorn eine Wand. Die Luft staut sich an der Kabine, fällt in die Lücke zum Auflieger und reißt am Heck ab. Echte Lastwagen: c_w etwa 0,5 bis 0,8.",
      z: function (c) {
        um(c, [0, 4, K, 0, 24, 1.5, 31, 5, 37.5, K, 22, 37.5, K, 22, 12, K, 27, 12, K, 27, 40, K, 165, 40, K, 165, 11, K, 100, 11, K, 100, 6, K, 62, 6, K, 62, 4, K]);
        rad(c, 14, -5.2, 5.2); rad(c, 50, -5.2, 5.2); rad(c, 120, -5.2, 5.2); rad(c, 133, -5.2, 5.2); rad(c, 146, -5.2, 5.2);
        zier(c, function (z) { um(z, [2.2, 25, K, 3.6, 31, 6.5, 35.5, K, 14, 35.5, K, 14, 25, K]); });
      } },
    /* ---------- Fahrrad ---------- */
    { id: "fahrrad", name: "Fahrrad, aufrecht", gruppe: "auto", box: [14, -12, 178, 100], l: 0.3, boden: true,
      satz: "Aufrecht sitzend bist du selbst das größte Hindernis: Oberkörper und Kopf stehen wie eine Platte im Wind.",
      z: function (c, m) {
        var w = Math.max(5, m);
        ring(c, 42, 74, 23, w); ring(c, 150, 74, 23, w);
        li(c, [42, 74, 58, 36, 52, 30], w); li(c, [62, 44, 100, 76, 118, 42, 62, 44], w);
        li(c, [118, 44, 150, 74, 100, 76], w);
        li(c, [116, 36, 98, 6], Math.max(13, m)); kr(c, 95, -3, 8);
        li(c, [98, 8, 76, 24, 54, 30], Math.max(6, m));
        li(c, [116, 38, 90, 52, 100, 78], Math.max(8, m));
      } },
    { id: "rennrad", name: "Rennrad, geduckt", gruppe: "auto", box: [14, 2, 178, 100], l: 0.3, boden: true,
      satz: "Flacher Rücken, Kopf tief: Der Luftwiderstand schrumpft fast auf die Hälfte. Bei 40 km/h geht trotzdem der größte Teil der Kraft in den Luftwiderstand.",
      z: function (c, m) {
        var w = Math.max(5, m);
        ring(c, 42, 74, 23, w); ring(c, 150, 74, 23, w);
        li(c, [42, 74, 56, 42, 48, 46], w); li(c, [60, 46, 100, 76, 120, 38, 60, 46], w);
        li(c, [120, 40, 150, 74, 100, 76], w);
        li(c, [120, 32, 76, 20], Math.max(13, m)); kr(c, 64, 15, 8);
        li(c, [78, 22, 66, 36, 50, 46], Math.max(6, m));
        li(c, [118, 34, 92, 54, 100, 78], Math.max(8, m));
      } },

    /* ---------- Lustiges ---------- */
    { id: "kuh", name: "Kuh", gruppe: "spass", box: [6, 24, 182, 100], l: 0.34, boden: true,
      satz: "Kopf voran in den Wind. Windschnittig ist an einer Kuh nichts: Zwischen den Beinen und hinter dem Rumpf wirbelt es kräftig.",
      z: function (c, m) {
        pf(c, "M40,42 C60,34 120,34 150,38 C166,40 172,50 172,60 L172,68 C150,76 70,76 48,70 Z");
        pf(c, "M50,42 L26,36 C14,36 8,44 8,54 C8,61 14,63 20,61 L34,57 L52,64 Z");
        pf(c, "M26,37 L20,25 L31,34 Z");
        var b = Math.max(9, m);
        c.fillRect(52, 66, b, 34); c.fillRect(68, 68, b, 32);
        c.fillRect(140, 68, b, 32); c.fillRect(158, 64, b, 36);
        pf(c, "M116,72 C116,84 138,84 138,72 Z");
        li(c, [171, 46, 179, 78], Math.max(3, m));
      } },
    { id: "ente", name: "Gummiente", gruppe: "spass", box: [22, 14, 182, 90], l: 0.26,
      satz: "Rund und pummelig. Schau, wo die Strömung hinter dem Kopf wieder am Rücken anliegt und wo sie am Schwanz endgültig abreißt.",
      z: function (c) {
        pf(c, "M58,70 C58,50 90,44 120,46 C150,48 170,40 180,32 C178,60 160,86 120,88 C84,90 58,86 58,70 Z");
        kr(c, 64, 36, 21);
        pf(c, "M46,32 L22,40 L46,47 Z");
      } },
    { id: "mensch", name: "Mensch im Sturm", gruppe: "spass", box: [86, 0, 116, 100], l: 0.07, boden: true,
      satz: "Bei 100 km/h drückt der Wind einen stehenden Menschen mit rund 350 Newton. Das ist, als würde ein Gewicht von 35 Kilogramm an dir ziehen.",
      z: function (c) {
        kr(c, 100, 10, 10);
        pf(c, "M90,22 C90,20 110,20 112,22 L113,60 L110,100 L92,100 L89,60 Z");
      } },
    { id: "schirm", name: "Regenschirm", gruppe: "spass", box: [70, 4, 180, 96], l: 0.2,
      satz: "Mit der runden Seite voran geht es noch. Dreh den Schirm um (Anstellwinkel), dann fängt er den Wind wie die Schale und klappt im echten Leben um.",
      z: function (c, m) {
        bogen(c, 120, 50, 44, 0.62 * Math.PI, 1.38 * Math.PI, Math.max(6, m));
        li(c, [76, 50, 176, 50], Math.max(4, m));
      } },

    /* ---------- leere Fläche ---------- */
    { id: "leer", name: "Leere Fläche", gruppe: "selbst", box: [0, 0, 10, 10], l: 0.01, leer: true,
      satz: "Zeichne mit Maus oder Finger eine eigene Form in den Wind. Gelingt dir etwas Windschnittigeres als der Tropfen?",
      z: function () {} }
  ];

  window.WindFormen = { gruppen: gruppen, liste: liste };
})();
