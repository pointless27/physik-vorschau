/* =========================================================================
   INTERAKTIVES UNIVERSUM – Optik-Labor: fertige Aufbauten
   =========================================================================
   window.OptikAufbauten = { liste: [...], baue(id) → {bauteile, tisch} }
   Jeder Aufbau wird mit einem kleinen „Bauleiter“ beschrieben, der dem
   Strahl folgt: vor(mm) läuft weiter, setze(typ) stellt ein Bauteil quer
   zum Strahl, spiegel(±90) lenkt um, aom() stellt den Bragg-Winkel ein.
   Drehsinn: +90 = im Bild nach rechts abbiegen (Draufsicht, z nach unten).
   Braucht js/universum/optik-physik.js. In Node testbar.
   ========================================================================= */
(function (wurzel) {
  "use strict";
  var O = wurzel.OptikPhysik || (typeof require !== "undefined" ? require("./optik-physik.js") : null);
  var GRAD = Math.PI / 180;

  function Bauleiter(x, z, wGrad) {
    this.liste = [];
    this.nr = 0;
    this.p = [x, z];
    this.d = [Math.cos(wGrad * GRAD), Math.sin(wGrad * GRAD)];
    this.lam = 780;
    this.merk = [];
  }
  var BP = Bauleiter.prototype;
  BP.winkel = function (d) { return Math.atan2(d[1], d[0]) / GRAD; };
  BP.bauteil = function (typ, x, z, w, props, opt) {
    var K = O.KATALOG[typ];
    var c = { id: (opt && opt.id) || "b" + (++this.nr), typ: typ, x: x, z: z, w: w, tv: 0, p: {} };
    for (var k in K.standard) c.p[k] = K.standard[k];
    if (props) for (var k2 in props) c.p[k2] = props[k2];
    if (opt && opt.name) c.name = opt.name;
    if (opt && opt.tv) c.tv = opt.tv;
    this.liste.push(c);
    return c;
  };
  BP.vor = function (L) { this.p = [this.p[0] + this.d[0] * L, this.p[1] + this.d[1] * L]; return this; };
  BP.dreh = function (grad) { this.d = O.vDreh(this.d, grad * GRAD); return this; };
  BP.merke = function () { this.merk.push({ p: this.p.slice(), d: this.d.slice() }); return this; };
  BP.zurueck = function () { var m = this.merk.pop(); this.p = m.p; this.d = m.d; return this; };
  /* Bauteil quer zum Strahl (durchstrahlt), Achse in Strahlrichtung */
  BP.setze = function (typ, L, props, opt) {
    this.vor(L || 0);
    return this.bauteil(typ, this.p[0], this.p[1], this.winkel(this.d) + ((opt && opt.dw) || 0), props, opt);
  };
  /* Empfänger (Koppler, Kamera, Photodiode): schaut dem Strahl entgegen */
  BP.empfang = function (typ, L, props, opt) {
    this.vor(L || 0);
    return this.bauteil(typ, this.p[0], this.p[1], this.winkel(this.d) + 180, props, opt);
  };
  /* Spiegel, der um „grad“ umlenkt */
  BP.spiegel = function (L, grad, props, opt, typ) {
    this.vor(L || 0);
    var dAus = O.vDreh(this.d, grad * GRAD);
    var n = O.vNorm(O.vSub(dAus, this.d));
    var c = this.bauteil(typ || "spiegel", this.p[0], this.p[1], this.winkel(n), props, opt);
    this.d = dAus;
    return c;
  };
  /* Würfel (PBS/BS): Strahl mit Richtung „fuer“ wird nach „nach“ gespiegelt */
  BP.wuerfel = function (typ, L, fuer, nach, props, opt) {
    this.vor(L || 0);
    var w0 = this.winkel(fuer);
    var c = this.bauteil(typ, this.p[0], this.p[1], w0, props, opt);
    var R = O.rahmen(c), n = O.vNorm(O.vSub(R.a, R.s));
    var r = O.vSub(fuer, O.vSk(n, 2 * O.vDot(fuer, n)));
    if (O.vDot(r, nach) < 0.9) c.w = w0 + 90;
    return c;
  };
  /* AOM/AOD auf Bragg-Winkel; Strahl folgt danach der Ordnung m */
  BP.aom = function (typ, L, props, m, opt) {
    this.vor(L || 0);
    var c = this.bauteil(typ, this.p[0], this.p[1], 0, props, opt);
    c.w = O.braggWinkel(c, this.d, this.lam, m === undefined ? 1 : m);
    var D = O.aomDaten(c, this.lam), R = O.rahmen(c);
    var K = O.vSk(R.s, c.p.schall === "-" ? -1 : 1);
    if (m) this.d = O.vNorm(O.vAdd(this.d, O.vSk(K, m * D.trennung[0])));
    return c;
  };
  /* Faser mit zwei Enden: Einkoppler hier (schaut dem Strahl entgegen), Auskoppler bei (x, z, w) */
  BP.faser = function (L, props, x, z, w, opt) {
    var ein = this.empfang("koppler", L, props, opt);
    if (x === undefined) { ein.p.partner = null; return ein; }
    var aus = this.bauteil("koppler", x, z, w, props, { name: opt && opt.name2 });
    ein.p.partner = aus.id; aus.p.partner = ein.id;
    return ein;
  };

  function leer() { return new Bauleiter(0, 0, 0); }

  var liste = [
    /* ------------------------- Entdecken ------------------------- */
    {
      id: "regenbogen", gruppe: "entdecken", titel: "Regenbogen im Wassertropfen",
      kurz: "Ein Sonnenstrahl, ein Tropfen, alle Farben.",
      text: "Ein Strahl weißes Licht trifft einen Wassertropfen. Er wird beim Eintritt gebrochen, innen an der Rückwand gespiegelt und beim Austritt noch einmal gebrochen. Rot kommt unter 42° zurück, Violett unter 40,5°: Auf dem Schirm entsteht ein kleiner Regenbogen. Am Himmel stehen Millionen Tropfen, und du siehst aus jedem genau die Farbe, deren Winkel zu deinem Auge passt.",
      tipp: "Wähl den Tropfen aus und stell „Zeige“ auf „Nebenregenbogen“: Licht, das zweimal innen gespiegelt wird, kommt unter 51° zurück, mit umgekehrter Farbfolge. Oder lade „Regen: viele Strahlen“.",
      bau: function () {
        var r = 50, tx = 300, tz = -150;
        var B = new Bauleiter(-400, tz - 0.86 * r, 0);
        B.bauteil("weisslicht", -400, tz - 0.86 * r, 0, { farben: 14 }, { name: "Sonne" });
        B.bauteil("tropfen", tx, tz, 0, { r: r, wege: "1" }, { name: "Tropfen" });
        var a = 41.6 * GRAD, D = 360;
        B.bauteil("schirm", tx + 10 - D * Math.cos(a), tz + 49 + D * Math.sin(a), -41.6, { b: 60 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "regen", gruppe: "entdecken", titel: "Regen: viele Strahlen, ein Bogen",
      kurz: "Warum der Regenbogen ein Bogen ist.",
      text: "Jetzt fällt ein breites Bündel Sonnenlicht auf den Tropfen. Jeder Strahl kommt unter einem anderen Winkel zurück, aber nie weiter als 42°. Dort drängen sich die Strahlen: Diese helle Kante ist der Regenbogen. Weil das ringsum um die Richtung der Sonne gilt, bilden alle Tropfen unter 42° einen Kreis um den Schatten deines Kopfes.",
      tipp: "Stell beim Tropfen „alle Lichtwege“ ein. Dann siehst du auch das Licht, das einfach durchgeht oder außen gespiegelt wird. Der Regenbogen ist nur ein kleiner Teil davon.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("weisslicht", -400, 0, 0, { farben: 8, breite: 96, strahlen: 33 }, { name: "Sonne" });
        B.bauteil("tropfen", 260, 0, 0, { r: 50, wege: "1" }, { name: "Tropfen" });
        return B;
      }
    },
    {
      id: "farbmischung", gruppe: "entdecken", titel: "Rot, Grün und Blau ergeben Weiß",
      kurz: "Drei farbige Laser, ein weißer Fleck.",
      text: "Drei Laser in Rot, Grün und Blau. Zwei Farbteiler legen ihre Strahlen genau übereinander: Sie spiegeln kurze Wellenlängen und lassen lange durch. Auf dem Schirm mischen sich die drei Farben zu Weiß. So erzeugen Bildschirme und Laserbeamer jede Farbe aus nur drei Grundfarben.",
      tipp: "Schalte einen Laser aus (Laser anklicken, „Eingeschaltet“). Rot und Grün ergeben Gelb, Rot und Blau Magenta, Grün und Blau Cyan.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 638, P: 20, dm: 3, pol: "0" }, { name: "Rot" });
        B.bauteil("laser", -120, -220, 90, { lam: 520, P: 14, dm: 3, pol: "90" }, { name: "Grün" });
        B.bauteil("laser", 60, -220, 90, { lam: 450, P: 16, dm: 3, pol: "90" }, { name: "Blau" });
        B.bauteil("dichroit", -120, 0, -45, { kante: 580, art: "kurz" }, { name: "Farbteiler 1" });
        B.bauteil("dichroit", 60, 0, -45, { kante: 485, art: "kurz" }, { name: "Farbteiler 2" });
        B.bauteil("schirm", 330, 0, 180, { b: 80 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "polfilter", gruppe: "entdecken", titel: "Das Polfilter-Wunder",
      kurz: "Ein dritter Filter macht es heller statt dunkler.",
      welle: true,
      text: "Zwei Polarisationsfilter stehen quer zueinander: Der erste lässt nur waagerecht schwingendes Licht durch, der zweite nur senkrecht schwingendes. Zusammen sperren sie alles, der Schirm bleibt dunkel. Unten liegt ein dritter Filter, schräg um 45° gestellt. Was passiert, wenn du ihn zwischen die beiden schiebst?",
      tipp: "Zieh den unteren Filter mit der Maus in den Strahl zwischen die beiden anderen. Er rastet von selbst ein. Probier danach andere Winkel: Bei 45° kommt am meisten durch, ein Viertel des Lichts.",
      ziel: { art: "licht", ids: ["S"], anteil: 0.1, text: "Bring Licht auf den Schirm", ok: "Geschafft: Ein Filter mehr, und es wird hell." },
      bau: function () {
        var B = new Bauleiter(-400, -40, 0);
        B.bauteil("laser", -400, -40, 0, { lam: 532, P: 10, dm: 3, pol: "0" }, { name: "Laser" });
        B.bauteil("polarisator", -200, -40, 0, { achse: 0, er: 100000 }, { name: "Filter waagerecht" });
        B.bauteil("polarisator", 120, -40, 0, { achse: 90, er: 100000 }, { name: "Filter senkrecht" });
        B.bauteil("polarisator", -40, 170, 0, { achse: 45, er: 100000 }, { name: "Filter 45°" });
        B.bauteil("schirm", 330, -40, 140, { b: 100, pol: true }, { name: "Schirm", id: "S" });
        return B;
      }
    },
    {
      id: "pol-sehen", gruppe: "entdecken", titel: "Polarisation sichtbar machen",
      kurz: "Die Lichtwelle schwingt, und Filter drehen sie.",
      welle: true,
      text: "Licht ist eine Welle, die quer zu ihrer Laufrichtung schwingt. Die Richtung dieser Schwingung heißt Polarisation. Mit bloßem Auge siehst du sie nicht, darum ist sie hier eingezeichnet: am Strahl als Welle und auf den Schirmen als Pfeil. Oben dreht sich ein Polfilter. Er lässt nur den Teil der Schwingung durch, der zu seiner Richtung passt, und der Fleck wird heller und dunkler. Unten dreht sich eine λ/2-Platte. Sie schluckt nichts, sondern dreht die Schwingung: doppelt so schnell, wie sie sich selbst dreht.",
      tipp: "Vergleich die beiden Pfeile auf den Schirmen: Oben bleibt der Pfeil beim Filter, unten läuft er der Platte davon. Steht der Filter quer zum Laser, wird der obere Fleck dunkel (Gesetz von Malus, Helligkeit ∝ cos²θ). Wähl ein Bauteil aus und schalte seinen Motor aus, um einen Winkel festzuhalten.",
      bau: function () {
        var B = new Bauleiter(-420, -110, 0);
        B.bauteil("laser", -420, -110, 0, { lam: 638, P: 10, dm: 2, pol: "0" }, { name: "Laser" });
        B.bauteil("polarisator", -120, -110, 0, { achse: 0, er: 100000, motor: 12 }, { name: "Polfilter (dreht)" });
        B.bauteil("schirm", 300, -110, 140, { b: 80, pol: true }, { name: "hinter dem Filter" });
        B.bauteil("laser", -420, 110, 0, { lam: 520, P: 10, dm: 2, pol: "0" }, { name: "Laser" });
        B.bauteil("welle", -120, 110, 0, { bruch: 0.5, achse: 0, lam0: 520, motor: 12 }, { name: "λ/2-Platte (dreht)" });
        B.bauteil("schirm", 300, 110, 140, { b: 80, pol: true }, { name: "hinter der λ/2-Platte" });
        return B;
      }
    },
    {
      id: "zirkular", gruppe: "entdecken", titel: "Licht, das sich schraubt",
      kurz: "Eine λ/4-Platte macht aus einem Strich einen Kreis.",
      welle: true,
      text: "Eine λ/4-Platte hat zwei Achsen, und Licht, das entlang der einen schwingt, bleibt beim Durchlaufen um eine Viertel Wellenlänge zurück. Steht die Platte unter 45° zur Schwingung des Lasers, teilt sie das Licht in zwei gleich starke Hälften, die nun versetzt schwingen. Zusammen dreht sich die Feldspitze im Kreis: zirkular polarisiertes Licht. Am Strahl siehst du eine Schraube. Oben steht die Platte fest bei 45°, unten dreht sie sich langsam, und der Strich wird zur Ellipse, zum Kreis und wieder zum Strich.",
      tipp: "Wähl die obere Platte und stell den Winkel auf −45°: Die Schraube dreht sich jetzt andersherum. Bei 0° und 90° bleibt das Licht linear. Kinobrillen für 3D-Filme trennen das linke und das rechte Bild genau so, mit links- und rechtsdrehendem Licht.",
      bau: function () {
        var B = new Bauleiter(-420, -110, 0);
        B.bauteil("laser", -420, -110, 0, { lam: 450, P: 10, dm: 2, pol: "0" }, { name: "Laser" });
        B.bauteil("welle", -120, -110, 0, { bruch: 0.25, achse: 45, lam0: 450 }, { name: "λ/4-Platte 45°" });
        B.bauteil("schirm", 300, -110, 140, { b: 80, pol: true }, { name: "λ/4 fest" });
        B.bauteil("laser", -420, 110, 0, { lam: 638, P: 10, dm: 2, pol: "0" }, { name: "Laser" });
        B.bauteil("welle", -120, 110, 0, { bruch: 0.25, achse: 0, lam0: 638, motor: 12 }, { name: "λ/4-Platte (dreht)" });
        B.bauteil("schirm", 300, 110, 140, { b: 80, pol: true }, { name: "λ/4 dreht" });
        return B;
      }
    },
    {
      id: "fasern", gruppe: "entdecken", titel: "Drei Glasfasern im Vergleich",
      kurz: "Einmoden, polarisationserhaltend und Mehrmoden.",
      text: "Drei gleiche Laser, drei verschiedene Glasfasern, und alle drei Fasern werden leicht bewegt. Die Einmodenfaser (gelb) hat einen winzigen Kern von etwa 3,5 µm: Es passt nur eine Lichtwelle hinein, und hinten kommt ein sauberer runder Fleck heraus. Ihre Polarisation verdreht sich aber, sobald sich die Faser biegt. Die polarisationserhaltende Faser (blau) hat zwei eingebaute Achsen: Kommt das Licht entlang einer Achse an, bleibt seine Schwingung erhalten. Die Mehrmodenfaser (orange) hat einen dicken Kern von 50 µm. Darin laufen über tausend Lichtwellen (Moden) nebeneinander und überlagern sich am Ende zu einem körnigen Muster (Speckle), ohne feste Polarisation.",
      tipp: "Wähl den Laser der blauen Faser und stell seine Polarisation auf 45°: Jetzt trifft das Licht beide Achsen, und auch die PM-Faser verdreht die Polarisation. Schalt bei einer Faser „Faser wackelt“ aus, dann steht ihr Bild still. „Faser bewegen“ springt in eine neue Lage.",
      bau: function () {
        var B = new Bauleiter(-430, -180, 0);
        var reihen = [["sm630", -180, "Einmodenfaser", "Einmoden"], ["pm630", 0, "PM-Faser", "PM"], ["mm50", 180, "Mehrmodenfaser", "Mehrmoden"]];
        reihen.forEach(function (r, i) {
          var B2 = new Bauleiter(-430, r[1], 0);
          B2.nr = 20 * i;
          B2.bauteil("laser", -430, r[1], 0, { lam: 638, P: 10, dm: 2, pol: "0" }, { name: "Laser" });
          var ein = B2.faser(250, { faser: r[0], fl: 11, wackeln: true }, 60, r[1], 0, { name: r[2], name2: "Ausgang" });
          // Mehrmodenfaser: längere Linse am Ausgang, damit der Fleck groß genug für das Speckle-Muster ist
          if (r[0] === "mm50") B2.liste.forEach(function (c) { if (c.id === ein.p.partner) c.p.fl = 37; });
          B2.bauteil("schirm", 320, r[1], 140, { b: 80, pol: true }, { name: "Schirm " + r[3] });
          B2.liste.forEach(function (c) { B.liste.push(c); });
        });
        return B;
      }
    },
    {
      id: "lichtleiter", gruppe: "entdecken", titel: "Licht um die Kurve",
      kurz: "Ein Glasstab führt den Laser im Bogen.",
      text: "Licht läuft eigentlich geradeaus. In diesem gebogenen Glasstab trifft es die Außenwand aber so flach, dass es nicht hinaus kann: Es wird vollständig zurückgespiegelt (Totalreflexion) und folgt Stück für Stück der Biegung. Nach dem Bogen kommt es in umgekehrter Richtung heraus. Glasfasern bringen auf diese Weise Internet-Daten unter dem Ozean hindurch.",
      tipp: "Wähl den Glasstab aus. Bei kleinem Biegeradius und großer Dicke entkommt Licht seitlich: Darum darf man Glasfasern nicht knicken. Stell den Bogen auf 300°.",
      bau: function () {
        var B = new Bauleiter(-400, -70, 0);
        B.bauteil("laser", -400, -70, 0, { lam: 638, P: 10, dm: 2 }, { name: "Laser" });
        B.bauteil("lichtleiter", 150, 0, 0, { R: 70, bogen: 180, dicke: 10 }, { name: "Glasstab" });
        B.bauteil("schirm", -206, 164, -17.9, { b: 60 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "brennpunkt", gruppe: "entdecken", titel: "Hohlspiegel: Sonnenlicht im Brennpunkt",
      kurz: "Ein gewölbter Spiegel sammelt das Licht in einem Punkt.",
      text: "Paralleles Sonnenlicht fällt auf einen Hohlspiegel. Er wirft jeden Strahl so zurück, dass sich alle im Brennpunkt treffen, auf halbem Weg zum Krümmungsmittelpunkt. Dort wird es heiß: So zünden Solarkocher und das Olympische Feuer. Genau hingesehen treffen sich die Randstrahlen etwas näher am Spiegel als die mittleren. Das ist der Kugelfehler einer Kugelfläche.",
      tipp: "Wähl den Spiegel aus und ändere den Krümmungsradius. Der Brennpunkt liegt immer bei f = R/2.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("weisslicht", -400, 0, 0, { farben: 6, breite: 46, strahlen: 9 }, { name: "Sonne" });
        // leicht schräg, damit der Brennpunkt neben dem einfallenden Bündel liegt
        B.bauteil("hohlspiegel", 300, 0, 200, { R: 300, d: 50.8 }, { name: "Hohlspiegel" });
        var a = 40 * GRAD, f = 150;
        B.bauteil("schirm", 300 - f * Math.cos(a), -f * Math.sin(a), 40, { b: 30 }, { name: "Brennpunkt" });
        return B;
      }
    },
    {
      id: "prisma", gruppe: "entdecken", titel: "Prisma: weißes Licht zerlegen",
      kurz: "Weißes Licht fächert in alle Farben auf.",
      text: "Weißes Licht enthält alle Farben. Im Glas ist Blau langsamer als Rot und wird darum stärker gebrochen. Das Prisma steht im Winkel der kleinsten Ablenkung.",
      tipp: "Dreh das Prisma (am runden Griff oder mit den Tasten Q und E) und sieh, wie das Spektrum wandert. Stell unter „Glas“ Schwerflint ein: Das Spektrum wird breiter.",
      bau: function () {
        var B = new Bauleiter(-380, -60, 0);
        B.bauteil("weisslicht", -380, -60, 0, {}, { name: "Lampe" });
        B.vor(300);
        var n = O.brechzahl("f2", 550), A = 60;
        var thI = Math.asin(n * Math.sin(A / 2 * GRAD)) / GRAD;
        var dmin = 2 * thI - A;
        B.bauteil("prisma", B.p[0], B.p[1], B.winkel(B.d) - (thI - A / 2), { glas: "f2" }, { name: "Prisma" });
        B.dreh(-dmin).vor(300);
        B.bauteil("schirm", B.p[0], B.p[1], B.winkel(B.d) + 180, { b: 140 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "totalreflexion", gruppe: "entdecken", titel: "Totalreflexion im Halbzylinder",
      kurz: "Ab einem Winkel kommt kein Licht mehr aus dem Glas.",
      text: "Der Laser zielt auf die Mitte der geraden Glasfläche. Ein Teil des Lichts wird gebrochen, ein Teil gespiegelt. Ab dem Grenzwinkel (bei Kronglas 41°) kommt kein Licht mehr hinaus: Totalreflexion. So hält eine Glasfaser das Licht fest.",
      tipp: "Dreh den Halbzylinder langsam (am runden Griff, mit den Tasten Q und E samt Umschalttaste in kleinen Schritten) und beobachte den gebrochenen Strahl, bis er verschwindet.",
      bau: function () {
        var B = new Bauleiter(-380, 120, 0);
        B.lam = 633;
        B.bauteil("laser", -380, 120, 0, { lam: 633, dm: 1, P: 5 }, { name: "Laser" });
        var th = 35;                                           // Winkel am Glas-Luft-Übergang (innen)
        // gerade Fläche mit Normale −s; d = (1, 0) soll mit −s den Winkel th bilden: s = (−cos th, sin th)
        B.bauteil("halbzylinder", 0, 120, 90 - th, { r: 30 }, { name: "Halbzylinder" });
        return B;
      }
    },
    {
      id: "farbfehler", gruppe: "entdecken", titel: "Dicke Linse: Farbfehler und Kugelfehler",
      kurz: "Warum einfache Linsen farbige Ränder machen.",
      text: "Fünf parallele Bündel weißen Lichts fallen auf eine echte Glaslinse. Jeder Strahl wird an beiden Kugelflächen exakt gebrochen. Blau trifft sich näher an der Linse als Rot (Farbfehler), und die Randstrahlen schneiden sich früher als die mittleren (Kugelfehler).",
      tipp: "Wähl die Linse aus und stell als Glas Schwerflint ein: Der Farbfehler wird größer. Quarzglas zerstreut am wenigsten.",
      bau: function () {
        var B = new Bauleiter(-380, 0, 0);
        B.bauteil("weisslicht", -380, 0, 0, { breite: 26, strahlen: 5, farben: 9 }, { name: "Lampe" });
        B.bauteil("dicklinse", -150, 0, 0, { R: 70, d: 40, glas: "sf11" }, { name: "Linse" });
        B.bauteil("schirm", 120, 0, 180, { b: 60 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "gitter", gruppe: "entdecken", titel: "Gitter: Spektren mehrerer Ordnungen",
      kurz: "Feine Linien zerlegen Licht in mehrere Spektren.",
      text: "Ein Gitter mit 600 Linien pro Millimeter beugt jede Farbe unter einem anderen Winkel. Anders als beim Prisma wird hier Rot stärker abgelenkt als Blau, und es gibt mehrere Spektren nebeneinander (Ordnungen).",
      tipp: "Stell 1200 Linien pro mm ein: Die Spektren rücken weiter auseinander, die zweite Ordnung verschwindet.",
      bau: function () {
        var B = new Bauleiter(-380, 0, 0);
        B.bauteil("weisslicht", -380, 0, 0, {}, { name: "Lampe" });
        B.bauteil("gitter", -200, 0, 0, { linien: 600 }, { name: "Gitter" });
        B.bauteil("schirm", 150, 0, 180, { b: 500 }, { name: "Schirm" });
        return B;
      }
    },
    {
      id: "brewster", gruppe: "entdecken", titel: "Brewster-Winkel",
      kurz: "Unter einem Winkel verschwindet der Reflex.",
      text: "Unter dem Brewster-Winkel (bei Kronglas 56,6°) wird waagerecht schwingendes Licht (p) gar nicht reflektiert. Der Laser ist p-polarisiert: Der Reflex fehlt fast ganz. So arbeiten Brewster-Fenster in Laserröhren.",
      tipp: "Stell am Laser die Polarisation auf senkrecht (s): Jetzt erscheint ein kräftiger Reflex.",
      bau: function () {
        var B = new Bauleiter(-380, 120, 0);
        B.lam = 633;
        B.bauteil("laser", -380, 120, 0, { lam: 633, dm: 1.5, P: 5, pol: "0" }, { name: "Laser" });
        var thB = Math.atan(O.brechzahl("bk7", 633)) / GRAD;
        // lange Seite mit Normale −s soll dem Strahl unter θB entgegenzeigen: −s = (−1,0) um −θB gedreht
        var w = 180 - thB + 90;
        B.bauteil("block", -80, 120, w, { b: 80, t: 20 }, { name: "Glasplatte" });
        B.bauteil("schirm", -150, -150, 90 + 0, { b: 200 }, { name: "Schirm" });
        B.bauteil("falle", 250, 30, 0, {}, { name: "Falle" });
        return B;
      }
    },
    /* --------------------------- Spiel ---------------------------- */
    {
      id: "labyrinth-1", gruppe: "spiel", titel: "Laser-Labyrinth 1",
      kurz: "Zwei Spiegel, eine Wand, ein Ziel.",
      text: "Die Wand steht im Weg. Unten liegen zwei Spiegel bereit. Zieh sie in den Strahl und dreh sie so, dass der Laser die Zielscheibe trifft.",
      tipp: "Ein Spiegel, den du in den Strahl ziehst, rastet ein und lenkt um 90° um. Mit dem runden Griff oder den Tasten Q und E drehst du ihn.",
      ziel: { art: "treffer", ids: ["Z1"], text: "Triff die Zielscheibe", ok: "Treffer! Weiter mit Labyrinth 2.", weiter: "labyrinth-2" },
      ansicht: "oben",
      bau: function () {
        var B = new Bauleiter(-400, -60, 0);
        B.bauteil("laser", -400, -60, 0, { lam: 532, P: 5, dm: 2 }, { name: "Laser" });
        B.bauteil("wand", 0, -90, 0, { b: 420, t: 14 }, { name: "Wand" });
        B.bauteil("zielscheibe", 340, 210, 180, { d: 30 }, { name: "Ziel", id: "Z1" });
        B.bauteil("spiegel", -330, 255, 0, { beidseitig: true }, { name: "Spiegel 1" });
        B.bauteil("spiegel", -260, 255, 0, { beidseitig: true }, { name: "Spiegel 2" });
        return B;
      }
    },
    {
      id: "labyrinth-2", gruppe: "spiel", titel: "Laser-Labyrinth 2",
      kurz: "Zwei Ziele, ein Laser: teile das Licht.",
      text: "Diesmal musst du zwei Zielscheiben gleichzeitig treffen. Ein Strahl kann aber nur an einen Ort. Unten liegen drei Spiegel und ein Strahlteiler: Er lässt die Hälfte des Lichts durch und lenkt die andere Hälfte um 90° ab.",
      tipp: "Stell zuerst den Strahlteiler in den Strahl. Dann führst du jeden der beiden Teilstrahlen mit Spiegeln um die Wand herum.",
      ziel: { art: "treffer", ids: ["Z1", "Z2"], text: "Triff beide Zielscheiben", ok: "Beide getroffen! Jetzt bist du bereit fürs echte Labor." },
      ansicht: "oben",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 638, P: 10, dm: 2 }, { name: "Laser" });
        B.bauteil("wand", 160, 0, 0, { b: 260, t: 14 }, { name: "Wand" });
        B.bauteil("wand", 40, -150, 90, { b: 120, t: 14 }, { name: "Wand" });
        B.bauteil("zielscheibe", 350, -220, 180, { d: 30 }, { name: "Ziel 1", id: "Z1" });
        B.bauteil("zielscheibe", 350, 220, 180, { d: 30 }, { name: "Ziel 2", id: "Z2" });
        B.bauteil("bs", -350, 255, 0, {}, { name: "Strahlteiler" });
        B.bauteil("spiegel", -280, 255, 0, { beidseitig: true }, { name: "Spiegel 1" });
        B.bauteil("spiegel", -220, 255, 0, { beidseitig: true }, { name: "Spiegel 2" });
        B.bauteil("spiegel", -160, 255, 0, { beidseitig: true }, { name: "Spiegel 3" });
        return B;
      }
    },
    /* --------------------------- Labor --------------------------- */
    {
      id: "erste-schritte", gruppe: "labor", titel: "Erste Schritte: zwei Spiegel",
      kurz: "Der wichtigste Handgriff: Strahl mit zwei Spiegeln führen.",
      text: "Ein Laser, zwei Spiegel, zwei Irisblenden. Mit zwei Spiegeln lässt sich ein Strahl auf jeden Ort und in jede Richtung bringen. Das ist der wichtigste Handgriff im Labor.",
      tipp: "Klick einen Spiegel an und dreh an seinen Justierschrauben. Erst den ersten Spiegel auf die erste Blende, dann den zweiten auf die zweite, und von vorn.",
      bau: function () {
        var B = new Bauleiter(-400, 180, 0);
        B.bauteil("laser", -400, 180, 0, { lam: 633, P: 5, dm: 1.2 }, { name: "HeNe" });
        B.spiegel(250, -90, {}, { name: "M1" });
        B.spiegel(260, 90, {}, { name: "M2" });
        B.setze("blende", 180, { d: 3 }, { name: "Iris 1" });
        B.setze("blende", 250, { d: 3 }, { name: "Iris 2" });
        B.empfang("schirm", 100, { b: 60 }, { name: "Schirm" });
        B.liste[1].w += 0.05; B.liste[2].w -= 0.08;
        return B;
      }
    },
    {
      id: "faser-spiel", gruppe: "labor", titel: "Spiel: Licht in eine Faser koppeln",
      kurz: "Triff einen Faserkern von fünf Mikrometern.",
      ziel: { koppler: "E", eta: 0.8, text: "Ziel: mehr als 80 % in der Faser" },
      text: "Der klassische Labor-Handgriff: Mit zwei Spiegeln wird der Strahl so gelenkt, dass er genau auf die Mode einer Einmodenfaser trifft. Der Kern ist nur etwa 4 µm dick. Schon ein Zehntel Milliradiant Fehler kostet viel Licht.",
      tipp: "Wähl M1 und M2 abwechselnd aus. Mit den Pfeilen der Justierschrauben (waagerecht und senkrecht) drehst du in kleinen Schritten. Beobachte die Prozentzahl am Koppler. Ein Trick: Mit M1 den Ort, mit M2 den Winkel verbessern und dann gemeinsam „laufen“ lassen (walking the beam).",
      bau: function () {
        var B = new Bauleiter(-400, 190, 0);
        B.bauteil("faserquelle", -400, 190, 0, { faser: "pm780", fl: 11, P: 20 }, { name: "Auskoppler" });
        B.spiegel(200, -90, {}, { name: "M1", tv: 0.06 });
        B.spiegel(260, 90, {}, { name: "M2", tv: -0.05 });
        var ein = B.faser(380, { faser: "pm780", fl: 11 }, 180, 140, 0, { id: "E", name: "Einkoppler", name2: "Faserausgang" });
        B.bauteil("photodiode", 330, 140, 180, {}, { name: "Leistungsmesser" });
        B.liste[1].w += 0.004; B.liste[2].w -= 0.003;
        return B;
      }
    },
    {
      id: "teleskop", gruppe: "labor", titel: "Teleskop und Strahltaille",
      kurz: "Strahl aufweiten und fokussieren.",
      text: "Zwei Linsen im Abstand f₁ + f₂ vergrößern den Strahldurchmesser um f₂/f₁ (Kepler-Teleskop). Dazwischen hat der Strahl einen Fokus, die Taille: w₀ = λf/(πw). Die Kamera am Ende misst den Durchmesser.",
      tipp: "Klick auf einen Strahl zwischen den Linsen: Die Tafel rechts zeigt, wo die Taille liegt und wie groß sie ist. Verschieb dann die zweite Linse und schau, wie der Strahl hinter dem Teleskop zusammen- oder auseinanderläuft.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 532, dm: 1, P: 10 }, { name: "Laser" });
        B.vor(150);
        B.setze("linse", 0, { f: 50 }, { name: "f = 50" });
        B.setze("linse", 200, { f: 150 }, { name: "f = 150" });
        B.empfang("kamera", 300, { feld: 8 }, { name: "Kamera" });
        return B;
      }
    },
    {
      id: "messerschneide", gruppe: "labor", titel: "Strahlradius messen: Messerschneide",
      kurz: "Den Strahlradius mit einer Rasierklinge messen.",
      text: "Eine Klinge wird quer durch den Strahl gefahren, eine Photodiode misst dahinter die Leistung. Die Kurve folgt der Fehlerfunktion. Zwischen 84 % und 16 % liegt genau ein Strahlradius w (1/e²).",
      tipp: "Wähl die Klinge aus und verschieb ihre Kante in kleinen Schritten. Schreib dir die Kantenlage bei 84 % und 16 % der Leistung auf: Ihr Abstand ist w. Vergleiche mit dem Wert, den die Strahl-Tafel angibt.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 633, dm: 2, P: 5 }, { name: "Laser" });
        B.vor(200);
        B.setze("linse", 0, { f: 300 }, { name: "f = 300" });
        B.setze("messer", 300, { kante: -3, seite: "-" }, { name: "Klinge" });
        B.empfang("photodiode", 150, {}, { name: "PD" });
        return B;
      }
    },
    {
      id: "malus", gruppe: "labor", titel: "Polarisation: λ/2-Platte und Malus",
      kurz: "λ/2-Platte und Polarisator.",
      text: "Der Laser ist waagerecht polarisiert, der Analysator lässt nur senkrechtes Licht durch. Eine λ/2-Platte dazwischen dreht die Polarisation um das Doppelte ihres Achswinkels. Bei 22,5° kommt die Hälfte durch, bei 45° alles.",
      tipp: "Dreh die Achse der λ/2-Platte. Tausch sie dann gegen eine λ/4-Platte bei 45°: Jetzt ist das Licht zirkular, und der Analysator lässt in jeder Stellung die Hälfte durch.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 633, P: 10, pol: "0" }, { name: "Laser" });
        B.vor(100);
        B.setze("welle", 150, { bruch: 0.5, achse: 22.5, lam0: 633 }, { name: "λ/2" });
        B.setze("polarisator", 150, { achse: 90 }, { name: "Analysator" });
        B.empfang("photodiode", 150, {}, { name: "PD" });
        return B;
      }
    },
    {
      id: "pbs-teiler", gruppe: "labor", titel: "Leistung teilen: λ/2 und PBS",
      kurz: "Leistung stufenlos aufteilen.",
      text: "Der Standard, um Laserlicht einstellbar aufzuteilen: Die λ/2-Platte dreht die Polarisation, der PBS schickt den p-Anteil geradeaus und den s-Anteil zur Seite. Der Anteil folgt sin²(2θ).",
      tipp: "Dreh die λ/2-Platte und lies beide Leistungsmesser ab. Zusammen bleibt die Leistung fast gleich.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 780, P: 50, pol: "0" }, { name: "Laser" });
        B.vor(100);
        B.setze("welle", 100, { bruch: 0.5, achse: 15 }, { name: "λ/2" });
        B.wuerfel("pbs", 150, B.d, [0, 1], {}, { name: "PBS" });
        B.merke();
        B.empfang("photodiode", 250, {}, { name: "PD durch" });
        B.zurueck();
        B.dreh(90);
        B.empfang("photodiode", 200, {}, { name: "PD Seite" });
        return B;
      }
    },
    {
      id: "michelson", gruppe: "labor", titel: "Michelson-Interferometer",
      kurz: "Interferenz zweier Arme.",
      text: "Ein Strahlteiler schickt das Licht in zwei Arme, zwei Spiegel werfen es zurück, und auf der Kamera überlagern sich beide Wellen. Ein Spiegel ist leicht verkippt: Es entstehen gerade Streifen. Der andere sitzt auf einem Piezo. Verschiebst du ihn um λ/2, wandert das Muster um einen ganzen Streifen.",
      tipp: "Wähl den Piezo-Spiegel aus und zieh am Regler „Piezo-Verschiebung“. Probier auch, die Verkippung des anderen Spiegels zu verändern: Die Streifen werden enger oder weiter.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.lam = 633;
        B.bauteil("laser", -400, 0, 0, { lam: 633, dm: 4, P: 2 }, { name: "HeNe" });
        B.wuerfel("bs", 400, B.d, [0, 1], { s: 25.4 }, { name: "Teiler" });
        B.merke();
        B.spiegel(200, 180, {}, { name: "Piezo-Spiegel" });
        B.zurueck(); B.merke();
        B.dreh(90);
        var m2 = B.spiegel(150, 180, {}, { name: "M2" });
        m2.w += 0.04;
        B.zurueck();
        B.dreh(-90);
        B.empfang("kamera", 150, { feld: 8 }, { name: "Kamera" });
        return B;
      }
    },
    {
      id: "mach-zehnder", gruppe: "labor", titel: "Mach-Zehnder-Interferometer",
      kurz: "Zwei Wege, ein Streifenmuster.",
      text: "Zwei Strahlteiler und zwei Spiegel: Das Licht läuft auf zwei getrennten Wegen und wird am zweiten Teiler wieder zusammengeführt. Was in den einen Ausgang geht, fehlt im anderen. Ein Glasplättchen in einem Arm verschiebt die Phase.",
      tipp: "Dreh das Glasplättchen ein wenig: Der Weg durch das Glas ändert sich, und die Leistung springt zwischen den beiden Photodioden hin und her.",
      bau: function () {
        var B = new Bauleiter(-400, 150, 0);
        B.lam = 633;
        B.bauteil("laser", -400, 150, 0, { lam: 633, dm: 1.5, P: 4 }, { name: "Laser" });
        B.wuerfel("bs", 200, B.d, [0, -1], {}, { name: "BS 1" });
        B.merke();
        B.spiegel(300, -90, {}, { name: "M1" });
        B.zurueck();
        B.dreh(-90);
        B.bauteil("block", B.p[0], B.p[1] - 120, 90 + 8, { b: 3, t: 20 }, { name: "Glasplättchen" });
        B.spiegel(250, 90, {}, { name: "M2" });
        B.wuerfel("bs", 300, B.d, [0, -1], {}, { name: "BS 2" });
        B.merke();
        B.empfang("photodiode", 120, {}, { name: "PD 1" });
        B.zurueck();
        B.dreh(-90);
        B.empfang("photodiode", 120, {}, { name: "PD 2" });
        return B;
      }
    },
    {
      id: "isolator", gruppe: "labor", titel: "Optischer Isolator",
      kurz: "Licht nur in einer Richtung.",
      text: "Licht, das in einen Laser zurückfällt, stört ihn: Er springt in der Frequenz oder wird sogar beschädigt. Ein Faraday-Isolator lässt Licht nur in eine Richtung durch. Hier spiegelt ein Spiegel alles zurück, doch beim Laser kommt fast nichts an.",
      tipp: "Wähl den Isolator aus und stell die Bauart auf „nur Faraday-Rotator“. Ein Rotator allein dreht hin und zurück zusammen um 90°, die Rückreflexe kommen trotzdem an.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 780, P: 30, pol: "0" }, { name: "Laser" });
        B.vor(100);
        B.setze("isolator", 120, {}, { name: "Isolator" });
        B.spiegel(300, 180, {}, { name: "Spiegel" });
        return B;
      }
    },
    {
      id: "doppelpass-katzenauge", gruppe: "labor", titel: "AOM-Doppelpass im Katzenauge",
      kurz: "Frequenz verschieben, Strahl bleibt stehen.",
      ziel: { koppler: "E1", eta: 0.7, text: "Der Doppelpass koppelt in die Fasern" },
      text: "Der Aufbau aus deinem Labor (Katzenauge nach Donley u. a., 2005): Linse 2 fokussiert in den AOM. Linse 8 steht eine Brennweite hinter dem AOM, der Planspiegel dahinter. Jede Ordnung wird so in sich zurückgeworfen, egal unter welchem Winkel sie den AOM verlässt. Auf dem Rückweg wird die +1. Ordnung noch einmal gebeugt: insgesamt +2f. Die λ/4-Platte (zweimal durchlaufen) dreht die Polarisation um 90°, darum spiegelt der PBS den Rückweg zur Seite. Die Klinge blockt die 0. Ordnung. Dahinter wird das Licht mit λ/2 und PBS auf zwei Fasern verteilt.",
      tipp: "Stimm die AOM-Frequenz zwischen 70 und 90 MHz durch: Die Fasereinkopplung bleibt fast gleich, weil das Katzenauge die Winkeländerung ausgleicht. Ersetz zum Vergleich Linse 8 durch nichts (Entfernen) und stell den Spiegel senkrecht zur +1. Ordnung.",
      bau: function () {
        // Wege: Linse 2 → AOM = 400 mm (Fokus im AOM), AOM → Linse 17 bzw. 22 = 400 mm
        // (Rückweg wieder parallel, gleicher Durchmesser wie aus dem Auskoppler)
        var B = new Bauleiter(425, 130, 180);
        B.lam = 780;
        B.bauteil("faserquelle", 425, 130, 180, { faser: "pm780", fl: 11, P: 40, pol: "0" }, { name: "1 Auskoppler" });
        B.setze("linse", 30, { f: 400 }, { name: "2 Linse" });
        B.setze("welle", 25, { bruch: 0.5, achse: 0 }, { name: "3 λ/2" });
        var pbs = B.wuerfel("pbs", 305, [-B.d[0], -B.d[1]], [0, -1], {}, { name: "4 PBS" });
        B.bauteil("falle", pbs.x, pbs.z + 45, -90, {}, { name: "Falle" });   // Rest-p-Licht des PBS
        var aom = B.aom("aom", 70, { f: 80, ap: 1.5 }, 1, { name: "5 AOM" });
        B.setze("welle", 30, { bruch: 0.25, achse: 45 }, { name: "6 λ/4" });
        var kl = B.setze("messer", 40, { kante: 0, seite: "+" }, { name: "7 Blende 0. Ord." });
        B.setze("linse", 30, { f: 100 }, { name: "8 Linse" });
        B.empfang("spiegel", 60, {}, { name: "9 Planspiegel" });
        // Klinge: blockt die 0. Ordnung (liegt auf der anderen Seite als +1)
        var R = O.rahmen(aom), K = O.vSk(R.s, aom.p.schall === "-" ? -1 : 1);
        var D = O.aomDaten(aom, 780);
        var Rk = O.rahmen(kl);
        var sgn = O.vDot(K, Rk.s) > 0 ? 1 : -1;
        kl.p.kante = -sgn * 70 * D.trennung[0] * 0.5;           // Klinge sitzt auf der +1. Ordnung, die 0. liegt bei −K
        kl.p.seite = sgn > 0 ? "-" : "+";
        // Rückweg: vom PBS nach oben (−z); 10 = derselbe PBS wie 4
        B.p = [pbs.x, pbs.z]; B.d = [0, -1];
        B.setze("blende", 20, { d: 1.6 }, { name: "11 Blende" });
        B.setze("welle", 15, { bruch: 0.5, achse: 22.5 }, { name: "11 λ/2" });
        B.wuerfel("pbs", 25, B.d, [-1, 0], {}, { name: "12 PBS" });
        B.merke();
        B.setze("welle", 30, { bruch: 0.5, achse: 0 }, { name: "13 λ/2" });
        B.spiegel(40, 90, {}, { name: "14 Spiegel" });
        B.spiegel(130, -90, {}, { name: "15 Spiegel" });
        B.wuerfel("pbs", 20, B.d, [-1, 0], {}, { name: "16 PBS" });
        B.setze("linse", 50, { f: 400 }, { name: "17 Linse" });
        B.faser(60, { faser: "pm780", fl: 11 }, undefined, undefined, undefined, { id: "E1", name: "18 Einkoppler" });
        B.zurueck();
        B.dreh(-90);
        B.spiegel(60, 90, {}, { name: "19 Spiegel" });
        B.spiegel(130, -90, {}, { name: "20 Spiegel" });
        B.wuerfel("pbs", 20, B.d, [0, -1], {}, { name: "21 PBS" });
        B.dreh(90);                                            // s-Licht: dem Reflex folgen
        B.setze("linse", 60, { f: 400 }, { name: "22 Linse" });
        B.faser(60, { faser: "pm780", fl: 11 }, undefined, undefined, undefined, { id: "E2", name: "23 Einkoppler" });
        return B;
      }
    },
    {
      id: "doppelpass-hohlspiegel", gruppe: "labor", titel: "AOM-Doppelpass mit Hohlspiegel",
      kurz: "Doppelpass mit einem gewölbten Spiegel.",
      ziel: { koppler: "E", eta: 0.7, text: "Der Doppelpass koppelt in die Faser" },
      text: "Der zweite Aufbau aus deinem Labor: Linse 4 fokussiert in den AOM, der Hohlspiegel steht genau im Abstand seines Krümmungsradius R. Der AOM sitzt damit im Krümmungsmittelpunkt, und jeder Strahl von dort trifft den Spiegel senkrecht und läuft in sich zurück. Der Spiegel bildet zugleich den Fokus auf sich selbst ab. Rückweg: PBS, Spiegel 9, Linse 10 macht den Strahl wieder parallel, λ/2, zwei Spiegel und Einkoppler.",
      tipp: "Verschieb den Hohlspiegel um ein paar Millimeter: Der Fokus auf dem Rückweg liegt nicht mehr im AOM, und die Einkopplung sinkt. Stimm die AOM-Frequenz durch: Die Rückreflexion bleibt erhalten.",
      bau: function () {
        var B = new Bauleiter(380, 230, 180);
        B.lam = 780;
        B.bauteil("faserquelle", 380, 230, 180, { faser: "pm780", fl: 11, P: 40, pol: "0" }, { name: "1 Auskoppler" });
        B.setze("welle", 30, { bruch: 0.5, achse: 0 }, { name: "1 λ/2" });
        B.spiegel(60, 90, {}, { name: "2 Spiegel" });
        B.spiegel(150, -90, {}, { name: "3 Spiegel" });
        B.setze("linse", 60, { f: 300 }, { name: "4 Linse" });
        var pbs = B.wuerfel("pbs", 120, [-B.d[0], -B.d[1]], [0, 1], {}, { name: "5 PBS" });
        B.bauteil("falle", pbs.x, pbs.z - 40, 90, {}, { name: "Falle" });
        var aom = B.aom("aom", 180, { f: 80, ap: 1.5 }, 1, { name: "6 AOM" });
        B.setze("welle", 35, { bruch: 0.25, achse: 45 }, { name: "7 λ/4" });
        var kl = B.setze("messer", 60, { kante: 0, seite: "+" }, { name: "7 Blende 0. Ord." });
        B.vor(105);
        var R0 = 200;
        var hs = B.bauteil("hohlspiegel", B.p[0], B.p[1], B.winkel(B.d) + 180, { R: R0 }, { name: "8 Hohlspiegel" });
        // exakt: Abstand AOM–Spiegel = R
        hs.x = aom.x + B.d[0] * R0; hs.z = aom.z + B.d[1] * R0;
        var Ra = O.rahmen(aom), K = O.vSk(Ra.s, aom.p.schall === "-" ? -1 : 1);
        var D = O.aomDaten(aom, 780), Rk = O.rahmen(kl);
        var sgn = O.vDot(K, Rk.s) > 0 ? 1 : -1;
        kl.p.kante = -sgn * 95 * D.trennung[0] * 0.5;
        kl.p.seite = sgn > 0 ? "-" : "+";
        // Rückweg vom PBS nach unten (+z)
        B.p = [pbs.x, pbs.z]; B.d = [0, 1];
        B.spiegel(80, 90, {}, { name: "9 Spiegel" });
        B.setze("linse", 40, { f: 300 }, { name: "10 Linse" });
        B.setze("welle", 30, { bruch: 0.5, achse: 45 }, { name: "11 λ/2" });
        B.spiegel(60, -90, {}, { name: "12 Spiegel" });
        B.spiegel(80, -90, {}, { name: "13 Spiegel" });
        var p14 = B.wuerfel("pbs", 60, B.d, [0, 1], {}, { name: "14 PBS" });
        B.bauteil("falle", p14.x, p14.z + 45, -90, {}, { name: "Falle" });
        B.faser(60, { faser: "pm780", fl: 11 }, undefined, undefined, undefined, { id: "E", name: "14 Einkoppler" });
        return B;
      }
    },
    {
      id: "aod-pinzetten", gruppe: "labor", titel: "AOD: Reihe optischer Pinzetten",
      kurz: "Viele Laserstrahlen aus einem.",
      text: "Ein AOD mit mehreren Tönen zugleich erzeugt für jede Frequenz einen eigenen Strahl. Eine Linse im Abstand ihrer Brennweite macht aus den Winkeln Orte: In der Brennebene entsteht eine Reihe von Lichtpunkten. So werden einzelne Atome in Lichtfallen festgehalten und verschoben.",
      tipp: "Ändere Zahl und Abstand der Töne und schau auf die Kamera. Verschieb die Mittenfrequenz: Die ganze Reihe wandert.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.lam = 780;
        B.bauteil("laser", -400, 0, 0, { lam: 780, dm: 4, P: 100 }, { name: "Laser" });
        B.aom("aod", 200, { toene: 5, abstand: 4 }, 0, { name: "AOD" });
        var a = B.liste[1];
        var D = O.aomDaten(a, 780);
        B.d = O.vNorm(O.vAdd(B.d, O.vSk(O.rahmen(a).s, D.trennung[2])));
        B.setze("linse", 200, { f: 200 }, { name: "f = 200" });
        B.empfang("kamera", 200, { feld: 8 }, { name: "Kamera" });
        return B;
      }
    },
    {
      id: "pockels", gruppe: "labor", titel: "Pockelszelle als Lichtschalter",
      kurz: "Spannung schaltet Licht an und aus.",
      text: "Zwischen zwei gekreuzten Polarisatoren ist es dunkel. Die Pockelszelle ist eine Wellenplatte, deren Wirkung von der Spannung abhängt: Bei der Halbwellenspannung dreht sie die Polarisation um 90°, und das Licht kommt ganz durch. Solche Schalter arbeiten in Nanosekunden.",
      tipp: "Zieh die Spannung von 0 bis 250 V hoch und beobachte den Leistungsmesser. Die Kurve folgt sin²(πU/(2U_π)).",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 1064, P: 100, pol: "0", dm: 1.5 }, { name: "Nd:YAG" });
        B.vor(100);
        B.setze("polarisator", 100, { achse: 0 }, { name: "Polarisator" });
        B.setze("pockels", 150, { u: 0 }, { name: "Pockelszelle" });
        B.setze("polarisator", 150, { achse: 90 }, { name: "Analysator" });
        B.empfang("photodiode", 150, {}, { name: "PD" });
        return B;
      }
    },
    {
      id: "leer", gruppe: "labor", titel: "Leerer Tisch",
      kurz: "Ein Laser, sonst nichts. Bau selbst.",
      text: "Ein leerer optischer Tisch mit einem Laser. Bau selbst.",
      tipp: "Wähl in der Leiste ein Bauteil und klick auf den Tisch, um es aufzustellen. „Auf Strahl setzen“ in der Tafel des Bauteils stellt es genau in den Strahl.",
      bau: function () {
        var B = new Bauleiter(-400, 0, 0);
        B.bauteil("laser", -400, 0, 0, { lam: 633, P: 5 }, { name: "Laser" });
        return B;
      }
    }
  ];

  function baue(id) {
    var A = null;
    for (var i = 0; i < liste.length; i++) if (liste[i].id === id) A = liste[i];
    if (!A) A = liste[0];
    var B = A.bau();
    return { bauteile: B.liste, tisch: { b: 900, t: 600 }, id: A.id };
  }

  var API = { liste: liste, baue: baue, Bauleiter: Bauleiter };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else wurzel.OptikAufbauten = API;
})(typeof window !== "undefined" ? window : this);
