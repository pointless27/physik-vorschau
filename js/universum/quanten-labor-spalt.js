
(function () {
  "use strict";
  var THREE = window.THREE;
  if (!THREE) return;
  var PI = Math.PI;

  function doppelspalt(K) {
    var U = K.U, zahl = K.zahl, F = K.FARBE;
    var szene = new THREE.Scene();
    szene.background = F.himmel;
    szene.fog = new THREE.Fog(F.himmel, 26, 56);

    /* Bild: x = Flugrichtung, y = oben, z = quer (über den Schirm) */
    var X_QUELLE = -8.8, X_WAND = -2.2, X_SCHIRM = 8.6;
    var Z_SPALT = 0.55, B_SPALT = 0.2;              // Lage und Breite der Spalte im Bild (nicht maßstäblich)
    var SCHIRM_B = 7.2, SCHIRM_H = 3.0, HALB = SCHIRM_B / 2;
    var VX = 7, MAXFLUG = 1400, MAXH = 12000, KLASSEN = 72;
    /* echte Größen */
    var A_NM = 62, L_M = 0.24, MIKRO_JE_EINHEIT = 65;   // 1 Bildeinheit auf dem Schirm = 65 µm
    var RATEN = [0, 5, 50, 500];

    var Z = { energie: 600, d: 272, offen: 0, messen: false, rate: 1, quelle: 0,
      flug: [], hits: [], hist: new Float32Array(KLASSEN), n: 0, links: 0, rechts: 0, blitz: [0, 0], norm: 1 };

    var F_LINKS = K.PHASE[2], F_RECHTS = K.PHASE[1], F_NEUTRAL = F.text;

    /* ----- Physik ----- */
    function lambdaPm() { return 1226.4 / Math.sqrt(Z.energie); }
    function streifenMikro() { return lambdaPm() * 1e-12 * L_M / (Z.d * 1e-9) * 1e6; }
    function sinc2(x) { if (Math.abs(x) < 1e-6) return 1; var s = Math.sin(x) / x; return s * s; }
    /* Wahrscheinlichkeitsdichte (unnormiert, höchstens 1) am Bildort u (Einheiten) */
    function dichte(u) {
      var zM = u * MIKRO_JE_EINHEIT * 1e-6, lam = lambdaPm() * 1e-12;
      var eins = sinc2(PI * A_NM * 1e-9 * zM / (lam * L_M));
      if (Z.offen !== 0 || Z.messen) return eins;
      var c = Math.cos(PI * Z.d * 1e-9 * zM / (lam * L_M));
      return eins * c * c;
    }
    function wuerfleOrt() {
      for (var i = 0; i < 400; i++) {
        var u = (Math.random() * 2 - 1) * HALB;
        if (Math.random() < dichte(u)) return u;
      }
      return 0;
    }
    /* Fläche unter der Dichte über den Schirm (für die Vorhersage im Histogramm) */
    function normiere() {
      var s = 0, n = 720;
      for (var i = 0; i < n; i++) s += dichte(-HALB + (i + 0.5) * SCHIRM_B / n);
      Z.norm = s * SCHIRM_B / n;
    }

    /* ----- Geräte ----- */
    function kante(geo, alpha) {
      return new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({
        color: F.schwach, transparent: true, opacity: alpha || 0.55, fog: true }));
    }
    var koerperMat = new THREE.MeshBasicMaterial({ color: F.grau, transparent: true, opacity: 0.92, fog: true });
    function block(b, h, t, x, y, z, gruppe) {
      var g = new THREE.BoxGeometry(b, h, t), m = new THREE.Mesh(g, koerperMat);
      m.position.set(x, y, z);
      var k = kante(g, 0.45); k.position.copy(m.position);
      gruppe.add(m, k);
      return m;
    }
    
    var quelle = new THREE.Group();
    block(1.4, 1.2, 1.2, X_QUELLE, 0, 0, quelle);
    var glut = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), U.blickMaterial({ farbe: F.text, farbe2: F.blau, potenz: 2.2 }));
    glut.scale.setScalar(0.7);
    glut.position.set(X_QUELLE + 0.72, 0, 0);
    quelle.add(glut);
    szene.add(quelle);

    /* Wand mit zwei senkrechten Spalten: drei feste Stücke, dazu je Spalt ein Verschluss */
    var wand = new THREE.Group();
    var aussen = (3.2 - (Z_SPALT + B_SPALT / 2)) / 2;
    block(0.08, 2.6, 2 * aussen, X_WAND, 0, -(Z_SPALT + B_SPALT / 2 + aussen), wand);
    block(0.08, 2.6, 2 * aussen, X_WAND, 0, Z_SPALT + B_SPALT / 2 + aussen, wand);
    block(0.08, 2.6, 2 * Z_SPALT - B_SPALT, X_WAND, 0, 0, wand);
    szene.add(wand);
    var verschluss = [-1, 1].map(function (s) {
      var g = new THREE.Group();
      block(0.1, 2.6, B_SPALT, X_WAND, 0, s * Z_SPALT, g);
      szene.add(g);
      return g;
    });
    /* Detektoren an den Spalten (nur bei Wegmessung): Rahmen, der aufblitzt */
    var detektor = [-1, 1].map(function (s, i) {
      var geo = new THREE.BoxGeometry(0.5, 2.8, 0.5);
      var k = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({
        color: i === 0 ? F_LINKS : F_RECHTS, transparent: true, opacity: 0.5 }));
      k.position.set(X_WAND + 0.3, 0, s * Z_SPALT);
      var licht = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), U.blickMaterial({ farbe: i === 0 ? F_LINKS : F_RECHTS, potenz: 2 }));
      licht.position.copy(k.position); licht.scale.setScalar(1.6);
      szene.add(k, licht);
      return { rahmen: k, licht: licht };
    });

    /* Schirm */
    var schirm = new THREE.Group();
    var schirmFl = new THREE.Mesh(new THREE.PlaneGeometry(SCHIRM_B, SCHIRM_H), new THREE.MeshBasicMaterial({
      color: F.grau, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    schirmFl.rotation.y = PI / 2;
    schirm.add(schirmFl, kante(new THREE.BoxGeometry(0.02, SCHIRM_H, SCHIRM_B), 0.7));
    schirm.position.x = X_SCHIRM;
    szene.add(schirm);

    var sQuelle = K.schilder.neu("Quelle · Elektronen"), sWand = K.schilder.neu("Doppelspalt"),
      sSchirm = K.schilder.neu("Schirm"), sDet = K.schilder.neu("Detektor");
    var eigeneSchilder = [sQuelle, sWand, sSchirm, sDet];

    /* Punkte: Elektronen im Flug und Treffer */
    function punktMaterial(groesse) {
      return new THREE.ShaderMaterial({
        uniforms: { uGroesse: { value: groesse }, uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) } },
        vertexShader: [
          "attribute vec3 aFarbe; varying vec3 vF; uniform float uGroesse; uniform float uDpr;",
          "void main() { vF = aFarbe; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;",
          "  gl_PointSize = max(1.5, uGroesse * uDpr * 30.0 / -mv.z); }"
        ].join("\n"),
        fragmentShader: "varying vec3 vF; void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard; gl_FragColor = vec4(vF, exp(-r * 3.0)); }",
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
      });
    }
    function punktWolke(max, groesse) {
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
      geo.setAttribute("aFarbe", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
      geo.setDrawRange(0, 0);
      var p = new THREE.Points(geo, punktMaterial(groesse));
      p.frustumCulled = false;
      szene.add(p);
      return p;
    }
    var flug = punktWolke(MAXFLUG, 2.0), treffer = punktWolke(MAXH, 0.8);

    /* Wellenbögen hinter der Wand: Halbkreise um jeden offenen Spalt, die nach außen laufen.
       Sie zeigen, dass ohne Wegmessung von BEIDEN Spalten etwas ausgeht. */
    var BOEGEN = 5, BOGEN_PKT = 40, R_MAX = X_SCHIRM - X_WAND;
    var boegen = [-1, 1].map(function (s) {
      var liste = [];
      for (var i = 0; i < BOEGEN; i++) { var l = K.dickeLinie(BOGEN_PKT, 1.2, F.blau, 0.3); szene.add(l); liste.push(l); }
      return { s: s, linien: liste };
    });
    var bogenPuffer = new Float32Array(BOGEN_PKT * 3);
    function zeichneBoegen(t) {
      var lauf = (t / 1000 * 1.6) % (R_MAX / BOEGEN);
      boegen.forEach(function (b, bi) {
        var sichtbar = !Z.messen && (Z.offen === 0 || Z.offen === bi + 1) && !U.wenigBewegung;
        b.linien.forEach(function (l, i) {
          l.visible = sichtbar;
          if (!sichtbar) return;
          var r = lauf + i * R_MAX / BOEGEN;
          for (var k = 0; k < BOGEN_PKT; k++) {
            var w = -PI / 2 + PI * k / (BOGEN_PKT - 1);
            var x = X_WAND + r * Math.cos(w), zz = b.s * Z_SPALT + r * Math.sin(w);
            /* am Schirm und an den Seiten abschneiden */
            if (x > X_SCHIRM) { zz = b.s * Z_SPALT + (zz - b.s * Z_SPALT) * (X_SCHIRM - X_WAND) / (x - X_WAND); x = X_SCHIRM; }
            bogenPuffer[3 * k] = x; bogenPuffer[3 * k + 1] = -0.02; bogenPuffer[3 * k + 2] = Math.max(-HALB, Math.min(HALB, zz));
          }
          l.userData.setze(BOGEN_PKT, bogenPuffer);
          /* weiter draußen blasser */
          l.material.uniforms.uAlpha.value = 0.34 * (1 - r / R_MAX) + 0.04;
        });
      });
    }

    /* ----- Elektronen ----- */
    /* Ein Elektron: Startzeit, Zielort auf dem Schirm (gleich beim Start gewürfelt, sichtbar wird er
       erst bei der Ankunft), bei Wegmessung oder einem offenen Spalt der Spalt, durch den es geht. */
    function neuesElektron() {
      var spalt = 0;                                   // 0 = unbekannt, 1 = links, 2 = rechts
      if (Z.offen !== 0) spalt = Z.offen;
      else if (Z.messen) spalt = Math.random() < 0.5 ? 1 : 2;
      return { x: X_QUELLE + 0.75, u: wuerfleOrt(), y: Math.max(-1.3, Math.min(1.3, U.gauss(Math.random) * 0.5)),
        spalt: spalt, gemeldet: false };
    }
    function zielAnWand(e) { return e.spalt === 0 ? 0 : (e.spalt === 1 ? -Z_SPALT : Z_SPALT); }
    function ort(e) {                                  // Ort im Bild [x, y, z] oder null (zwischen Wand und Schirm ohne bekannten Weg)
      var zw = zielAnWand(e);
      if (e.x <= X_WAND) {
        var f = (e.x - X_QUELLE) / (X_WAND - X_QUELLE);
        return [e.x, e.y * 0.25 * f, zw * f];
      }
      if (e.spalt === 0) return null;
      var g = (e.x - X_WAND) / (X_SCHIRM - X_WAND);
      return [e.x, e.y * (0.25 + 0.75 * g), zw + (e.u - zw) * g];
    }
    function trifft(e) {
      var farbe = Z.messen && Z.offen === 0 ? (e.spalt === 1 ? F_LINKS : F_RECHTS) : F_NEUTRAL;
      Z.hits.push({ u: e.u, y: e.y, farbe: farbe });
      if (Z.hits.length > MAXH) Z.hits.shift();
      var k = Math.floor((e.u + HALB) / SCHIRM_B * KLASSEN);
      if (k >= 0 && k < KLASSEN) Z.hist[k]++;
      Z.n++;
      if (e.spalt === 1) Z.links++; else if (e.spalt === 2) Z.rechts++;
      trefferNeu = true;
    }
    var trefferNeu = true;
    function zeichneTreffer() {
      var pos = treffer.geometry.attributes.position.array, fa = treffer.geometry.attributes.aFarbe.array;
      /* je mehr Punkte, desto schwächer leuchtet jeder einzelne, sonst überstrahlt der Schirm */
      var hell = Math.max(0.1, Math.min(0.75, 9 / Math.sqrt(Z.hits.length + 1)));
      for (var i = 0; i < Z.hits.length; i++) {
        var h = Z.hits[i];
        pos[3 * i] = X_SCHIRM - 0.03; pos[3 * i + 1] = h.y; pos[3 * i + 2] = h.u;
        fa[3 * i] = h.farbe.r * hell; fa[3 * i + 1] = h.farbe.g * hell; fa[3 * i + 2] = h.farbe.b * hell;
      }
      treffer.geometry.attributes.position.needsUpdate = true;
      treffer.geometry.attributes.aFarbe.needsUpdate = true;
      treffer.geometry.setDrawRange(0, Z.hits.length);
    }
    function schiesse() { if (Z.flug.length < MAXFLUG) Z.flug.push(neuesElektron()); }
    function leeren() {
      Z.flug = []; Z.hits = []; Z.hist = new Float32Array(KLASSEN); Z.n = 0; Z.links = 0; Z.rechts = 0; Z.quelle = 0;
      Z.blitz = [0, 0];
      normiere();
      trefferNeu = true;
    }
    function aufbauen() {
      verschluss[0].visible = Z.offen === 2;           // nur rechts offen: links zu
      verschluss[1].visible = Z.offen === 1;
      detektor.forEach(function (d) { d.rahmen.visible = Z.messen && Z.offen === 0; d.licht.visible = d.rahmen.visible; });
    }

    var st = {
      _z: Z, _dichte: dichte,     // nur für Tests
      bloom: function () { return 0.45; },
      szene: szene, halb: [10.8, 3.0], ziel: new THREE.Vector3(0, 0, 0),
      ansichten: [
        
        window.innerWidth < 640 ? { name: "Übersicht", az: -1.22, el: 0.3, zoom: 2.3, titel: "Der ganze Aufbau" }
          : { name: "Übersicht", az: -0.62, el: 0.36, titel: "Der ganze Aufbau" },
        { name: "Oben", az: 0, el: 1.45, titel: "Von oben: Quelle links, Schirm rechts" },
        { name: "Schirm", az: PI / 2 - 0.0001, el: 0.02, zoom: 2.4, ziel: [X_SCHIRM, 0, 0], titel: "Auf den Schirm" }
      ],
      text: "Elektronen fliegen einzeln auf eine Wand mit zwei Spalten. Jedes macht auf dem Schirm genau einen Punkt.",
      tipp: "Schieß erst ein paar einzeln ab. Stell dann auf 500 je Sekunde und schalte danach die Wegmessung ein.",
      legende: '<span class="qlab-punkte" aria-hidden="true"><i class="qlab-pk-plus"></i><i class="qlab-pk-minus"></i></span><span>mit Wegmessung: <b>linker</b> / <b>rechter</b> Spalt</span>',
      plots: [
        { titel: "Schirm", legende: "jeder Punkt ein Elektron" },
        { titel: "Treffer nach Ort", legende: "Säulen gezählt, Linie Vorhersage" },
        { titel: "Durch welchen Spalt?", legende: "nur bekannt, wenn gemessen wird" }
      ],
      werte: [["n", "Elektronen am Schirm"], ["lambda", "Wellenlänge"], ["streifen", "Streifenabstand"], ["weg", "Weg bekannt?"], ["spalte", "Spalte"], ["echt", "Schirmbreite"]],
      schilderAus: function () { eigeneSchilder.forEach(function (s) { s.alpha = 0; }); },
      start: function () { leeren(); aufbauen(); },
      schritt: function (dt) {
        var rate = RATEN[Z.rate];
        if (rate > 0) {
          Z.quelle += dt * rate;
          while (Z.quelle >= 1) { Z.quelle -= 1; schiesse(); }
        }
        var lebend = [];
        for (var i = 0; i < Z.flug.length; i++) {
          var e = Z.flug[i];
          e.x += VX * dt;
          if (!e.gemeldet && e.x >= X_WAND && e.spalt !== 0) {
            e.gemeldet = true;
            if (Z.messen && Z.offen === 0) Z.blitz[e.spalt - 1] = 1;
          }
          if (e.x >= X_SCHIRM) trifft(e); else lebend.push(e);
        }
        Z.flug = lebend;
        Z.blitz[0] = Math.max(0, Z.blitz[0] - dt * 4); Z.blitz[1] = Math.max(0, Z.blitz[1] - dt * 4);
      },
      jedesBild: function (kamera, t) {
        var pos = flug.geometry.attributes.position.array, fa = flug.geometry.attributes.aFarbe.array, n = 0;
        for (var i = 0; i < Z.flug.length; i++) {
          var e = Z.flug[i], o = ort(e);
          if (!o) continue;
          var farbe = e.gemeldet && Z.messen && Z.offen === 0 ? (e.spalt === 1 ? F_LINKS : F_RECHTS) : F_NEUTRAL;
          /* kurz vor der Wand verblasst der Punkt, wenn der Weg offen bleibt: ab hier ist es eine Welle */
          var hell = e.spalt === 0 ? Math.min(1, (X_WAND - e.x) / 1.2) : 1;
          pos[3 * n] = o[0]; pos[3 * n + 1] = o[1]; pos[3 * n + 2] = o[2];
          fa[3 * n] = farbe.r * hell; fa[3 * n + 1] = farbe.g * hell; fa[3 * n + 2] = farbe.b * hell;
          n++;
        }
        flug.geometry.attributes.position.needsUpdate = true;
        flug.geometry.attributes.aFarbe.needsUpdate = true;
        flug.geometry.setDrawRange(0, n);
        if (trefferNeu) { zeichneTreffer(); trefferNeu = false; }
        zeichneBoegen(t);
        glut.quaternion.copy(kamera.quaternion);
        glut.material.uniforms.uAlpha.value = 0.7 + 0.1 * Math.sin(t / 300);
        detektor.forEach(function (d, i) {
          d.licht.quaternion.copy(kamera.quaternion);
          d.licht.material.uniforms.uAlpha.value = Z.blitz[i] * 0.9;
        });
        sQuelle.welt.set(X_QUELLE, 0.95, 0); sQuelle.alpha = 0.85;
        sWand.welt.set(X_WAND, 1.65, 0); sWand.alpha = 0.85;
        sSchirm.welt.set(X_SCHIRM, SCHIRM_H / 2 + 0.35, 0); sSchirm.alpha = 0.85;
        sDet.welt.set(X_WAND + 0.3, -1.75, 0); sDet.alpha = Z.messen && Z.offen === 0 ? 0.8 : 0;
      },
      einstellungen: function () {
        K.auswahl("Elektronen", [{ text: "einzeln" }, { text: "5 je s" }, { text: "50 je s" }, { text: "500 je s" }],
          function (i) { return i === Z.rate; },
          function (i) { Z.rate = i; K.einstellungenNeu(); }, "qlab-vier");
        if (Z.rate === 0) {
          K.auswahl("", [{ text: "Ein Elektron abschießen" }], function () { return false; }, function () { schiesse(); }, "qlab-eins");
        }
        K.schalter("Messen, durch welchen Spalt", Z.messen, function (an) { Z.messen = an; K.neustart(); });
        K.auswahl("Spalte", [{ text: "beide offen" }, { text: "nur links" }, { text: "nur rechts" }],
          function (i) { return i === Z.offen; },
          function (i) { Z.offen = i; K.neustart(); }, "qlab-drei");
        K.regel("Energie der Elektronen", 200, 1500, 50, Z.energie, function (v) { return Math.round(v) + " eV"; },
          function (v) { Z.energie = v; K.neustart(); });
        K.regel("Abstand der Spalte", 150, 500, 2, Z.d, function (v) { return Math.round(v) + " nm"; },
          function (v) { Z.d = v; K.neustart(); });
        K.auswahl("", [{ text: "Schirm leeren" }], function () { return false; }, function () { K.neustart(); }, "qlab-eins");
      },
      wert: function (id) {
        switch (id) {
          case "n": return [String(Z.n), Z.flug.length + " unterwegs"];
          case "lambda": return [zahl(lambdaPm(), 1) + " pm", "λ = h/(mv)"];
          case "streifen": return Z.offen === 0 && !Z.messen ? [zahl(streifenMikro(), 0) + " µm", "λ·L/d"] : ["–", "keine Streifen"];
          case "weg": return Z.offen !== 0 ? ["ja", "nur ein Spalt offen"] : (Z.messen ? ["ja", Z.links + " links, " + Z.rechts + " rechts"] : ["nein", "beide Wege möglich"]);
          case "spalte": return [A_NM + " nm breit", Math.round(Z.d) + " nm Abstand"];
          case "echt": return [zahl(SCHIRM_B * MIKRO_JE_EINHEIT / 1000, 2) + " mm", "24 cm hinter der Wand"];
        }
        return ["–", ""];
      },
      hud: function () {
        if (Z.offen !== 0) return { titel: "Ein Spalt: ein breiter Fleck", zeile: "Ohne zweiten Weg gibt es keine Streifen." };
        if (Z.messen) return Z.n < 150
          ? { titel: "Jedes Elektron blitzt an einem Spalt auf", zeile: "Der Detektor verrät den Weg." }
          : { titel: "Die Streifen sind weg", zeile: "Wer den Weg kennt, bekommt keine Interferenz." };
        if (Z.n === 0) return { titel: "Schieß ein Elektron ab", zeile: "Es kommt als einzelner Punkt an." };
        if (Z.n < 40) return { titel: Z.n === 1 ? "Ein Punkt" : Z.n + " Punkte, scheinbar zufällig", zeile: "Wo das nächste landet, weiß niemand." };
        if (Z.n < 400) return { titel: "Es zeichnen sich Streifen ab", zeile: "An manchen Stellen landet fast nie eines." };
        return { titel: "Streifen aus einzelnen Punkten", zeile: "Jedes Elektron ging als Welle durch beide Spalte." };
      },
      ablesung: function () { return "Schirm im Bild etwa 15 000-fach vergrößert"; },
      zeichnePlot: function (i, p) {
        var c = p.ctx, C = K.CSSF, j, h;
        if (i === 0) {
          var b = p.R - p.L, hh = p.U - p.O, s = Math.min(b / SCHIRM_B, hh / SCHIRM_H), mx = p.L + b / 2, my = p.O + hh / 2;
          c.fillStyle = C.grund; c.fillRect(mx - HALB * s, my - SCHIRM_H / 2 * s, SCHIRM_B * s, SCHIRM_H * s);
          c.strokeStyle = C.linie; c.strokeRect(mx - HALB * s + 0.5, my - SCHIRM_H / 2 * s + 0.5, SCHIRM_B * s - 1, SCHIRM_H * s - 1);
          c.globalCompositeOperation = "lighter";
          for (j = 0; j < Z.hits.length; j++) {
            h = Z.hits[j];
            c.fillStyle = "rgba(" + Math.round(h.farbe.r * 255) + "," + Math.round(h.farbe.g * 255) + "," + Math.round(h.farbe.b * 255) + ",0.45)";
            c.fillRect(mx + h.u * s - 0.8, my - h.y * s - 0.8, 1.6, 1.6);
          }
          c.globalCompositeOperation = "source-over";
          c.fillStyle = C.schwach; c.font = K.SCHRIFT; c.textAlign = "left"; c.textBaseline = "top";
          c.fillText(Z.n + " Treffer", mx - HALB * s + 4, my - SCHIRM_H / 2 * s + 3);
        } else if (i === 1) {
          /* Säulen = gezählt, Linie = Vorhersage für gleich viele Elektronen */
          var breite = SCHIRM_B / KLASSEN, maxV = Z.n * breite / Z.norm, maxH = 0;
          for (j = 0; j < KLASSEN; j++) maxH = Math.max(maxH, Z.hist[j]);
          var oben = Math.max(4, maxH, maxV) * 1.12;
          K.achsen(p, -HALB, HALB, 0, oben, true);
          c.fillStyle = C.akzent; c.globalAlpha = 0.7;
          for (j = 0; j < KLASSEN; j++) {
            if (!Z.hist[j]) continue;
            var x0 = p.fx(-HALB + j * breite), x1 = p.fx(-HALB + (j + 1) * breite);
            c.fillRect(x0, p.fy(Z.hist[j]), Math.max(1, x1 - x0 - 0.5), p.U - p.fy(Z.hist[j]));
          }
          c.globalAlpha = 1;
          if (Z.n > 0) {
            c.strokeStyle = C.text; c.lineWidth = 1.3; c.setLineDash([4, 3]);
            c.beginPath();
            for (j = 0; j <= 240; j++) {
              var u = -HALB + j * SCHIRM_B / 240, y = p.fy(dichte(u) * maxV);
              if (j === 0) c.moveTo(p.fx(u), y); else c.lineTo(p.fx(u), y);
            }
            c.stroke(); c.setLineDash([]);
          }
        } else {
          var werte = Z.offen === 0 && !Z.messen ? [0, 0, Z.n] : [Z.links, Z.rechts, 0];
          var namen = ["links", "rechts", "unbekannt"], farben = [C.plus, C.minus, C.schwach], maxW = Math.max(1, werte[0], werte[1], werte[2]);
          K.achsen(p, 0, 3, 0, maxW * 1.2, true);
          namen.forEach(function (name, k) {
            var xa = p.fx(k + 0.2), xb = p.fx(k + 0.8);
            c.fillStyle = farben[k]; c.globalAlpha = 0.75;
            c.fillRect(xa, p.fy(werte[k]), xb - xa, p.U - p.fy(werte[k]));
            c.globalAlpha = 1;
            c.fillStyle = C.text; c.font = K.SCHRIFT; c.textAlign = "center"; c.textBaseline = "bottom";
            c.fillText(name + (werte[k] ? " " + werte[k] : ""), (xa + xb) / 2, Math.min(p.fy(werte[k]) - 3, p.U - 3));
          });
        }
      }
    };
    return st;
  }

  window.QuantenStationen = window.QuantenStationen || {};
  window.QuantenStationen.doppelspalt = doppelspalt;
})();
