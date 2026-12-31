/* =========================================================================
   MONDLANDUNG IN 3D (three.js): das Bild für die Ansichten „3D“ und „3D frei“
   =========================================================================
   Nur Darstellung. Gerechnet wird in js/universum/mondlandung.js
   (window.LandePhysik), bedient wird ebenfalls dort. Diese Datei bekommt in
   jedem Bild den Zustand gereicht und zeichnet ihn:

     var R = Lande3D.baue(leinwand, farben, { handy: true/false });   // null ohne WebGL
     R.setzeGelaende(gel, weltId, musterBild, zielNr, alleZiele);
     R.groesse(breite, hoehe);
     R.zeichne(zustand);        // Felder siehe zeichne()

   Aufbau der Szene:
   - Boden: ein Gitter über eine Kachel der Welt (Breite W in Flugrichtung x,
     Tiefe D quer dazu), Höhe aus gel.H(x, z). Weil die Welt an sich selbst
     anschließt, liegt dieselbe Kachel neunmal nebeneinander (InstancedMesh).
   - Licht: eine tief stehende Sonne mit Schattenwurf. Der Schatten der Fähre
     läuft beim Sinken auf sie zu, daran schätzt man die Höhe (so haben es
     auch die Astronauten gemacht).
   - Fähre aus einfachen Körpern, Flamme, Lichtschein, Staub, Trümmer, Fahne.
   - Kamera: „einfach“ schaut von der Seite (Flug nur links/rechts), „frei“
     folgt der Fähre von hinten oder schaut von oben.
   ========================================================================= */
(function (global) {
  "use strict";

  function baue(leinwand, F, opt) {
    var THREE = global.THREE, P = global.LandePhysik;
    if (!THREE || !P) return null;
    var handy = !!(opt && opt.handy), renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !handy, powerPreference: "high-performance" });
    } catch (e) { return null; }
    if (!renderer.getContext()) return null;
    renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, handy ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    var canvas = renderer.domElement;
    canvas.className = "lande-gl";
    canvas.style.display = "";   // three.js setzt „block“; hier entscheidet das Stylesheet, welche Fläche zu sehen ist
    leinwand.append(canvas);

    var szene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(42, 1.6, 0.5, 14000);
    var SONNE = new THREE.Vector3(-0.62, 0.5, 0.45).normalize();   // rund 33 Grad über dem Horizont: lange Schatten, das Relief tritt hervor
    var sonne = new THREE.DirectionalLight(0xffffff, 3.2);
    sonne.castShadow = true;
    var karte = handy ? 1024 : 2048;
    sonne.shadow.mapSize.set(karte, karte);
    sonne.shadow.camera.left = -45; sonne.shadow.camera.right = 45; sonne.shadow.camera.top = 45; sonne.shadow.camera.bottom = -45;
    sonne.shadow.camera.near = 1; sonne.shadow.camera.far = 900;
    sonne.shadow.bias = -0.0006; sonne.shadow.normalBias = 0.05;
    szene.add(sonne, sonne.target);
    var umgebung = new THREE.HemisphereLight(0xffffff, 0x000000, 0.2);
    szene.add(umgebung);

    function farbe(n) { return new THREE.Color(F[n] || "#888"); }

    /* ----- Sterne und Himmelskörper (wandern mit der Kamera mit) ----- */
    var himmel = new THREE.Group();
    szene.add(himmel);
    (function () {
      var r = P.zufall(99), sterne = new THREE.Group(); sterne.name = "sterne";
      /* runder, weicher Punkt statt eines Quadrats; für die hellsten Sterne mit Lichthof */
      function punktBild(hof) {
        var c = document.createElement("canvas"); c.width = c.height = 64;
        var g = c.getContext("2d"), v = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        if (hof) { v.addColorStop(0, "rgba(255,255,255,1)"); v.addColorStop(0.12, "rgba(255,255,255,0.95)"); v.addColorStop(0.3, "rgba(255,255,255,0.22)"); v.addColorStop(1, "rgba(255,255,255,0)"); }
        else { v.addColorStop(0, "rgba(255,255,255,1)"); v.addColorStop(0.45, "rgba(255,255,255,0.85)"); v.addColorStop(1, "rgba(255,255,255,0)"); }
        g.fillStyle = v; g.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
      }
      var TOENE = [[1, 1, 1], [0.78, 0.86, 1], [1, 0.93, 0.8], [1, 0.82, 0.68], [0.85, 0.9, 1]];
      function schar(n, groesse, deck, bild, band) {
        var ort = new Float32Array(n * 3), col = new Float32Array(n * 3), k = 0;
        while (k < n) {
          var x, y, z;
          if (band) {
            var w2 = r() * 6.2832, quer = (r() + r() + r() - 1.5) * 0.2;
            x = Math.cos(w2); y = Math.sin(w2) * 0.8 + quer * 0.6; z = Math.sin(w2) * 0.6 - quer * 0.8;
            var ml = Math.hypot(x, y, z); x /= ml; y /= ml; z /= ml;
            if (y < 0.02) continue;
          } else {
            var u = r() * 2 - 1, a = r() * 6.2832, w = Math.sqrt(1 - u * u);
            x = w * Math.cos(a); y = Math.abs(u) * 0.98 + 0.007; z = w * Math.sin(a);
          }
          ort[3 * k] = 9000 * x; ort[3 * k + 1] = 9000 * y; ort[3 * k + 2] = 9000 * z;
          var t = TOENE[Math.floor(r() * TOENE.length)], hell = 0.45 + 0.55 * r();
          col[3 * k] = t[0] * hell; col[3 * k + 1] = t[1] * hell; col[3 * k + 2] = t[2] * hell; k++;
        }
        var g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(ort, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
        sterne.add(new THREE.Points(g, new THREE.PointsMaterial({ size: groesse, sizeAttenuation: false, map: bild, vertexColors: true, transparent: true, opacity: deck, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })));
      }
      var rund = punktBild(false), hof = punktBild(true), dichte = handy ? 0.6 : 1;
      schar(Math.round(2600 * dichte), 2.2, 0.7, rund, false);    // viele schwache
      schar(Math.round(520 * dichte), 3.6, 0.95, rund, false);    // mittlere
      schar(46, 13, 1, hof, false);                               // die hellsten, mit Lichthof
      schar(Math.round(3800 * dichte), 1.9, 0.42, rund, true);    // Band der Milchstraße
      schar(Math.round(260 * dichte), 3.2, 0.7, rund, true);
      himmel.add(sterne);
      /* die Sonne selbst: heller Fleck mit Schein, dort, wo das Licht herkommt */
      var sc = document.createElement("canvas"); sc.width = sc.height = 256;
      var sg = sc.getContext("2d"), sv = sg.createRadialGradient(128, 128, 0, 128, 128, 128);
      sv.addColorStop(0, "rgba(255,255,255,1)"); sv.addColorStop(0.05, "rgba(255,250,235,1)"); sv.addColorStop(0.12, "rgba(255,240,210,0.35)"); sv.addColorStop(0.4, "rgba(255,235,200,0.08)"); sv.addColorStop(1, "rgba(255,235,200,0)");
      sg.fillStyle = sv; sg.fillRect(0, 0, 256, 256);
      var sonnenBild = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sc), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
      sonnenBild.position.copy(SONNE).multiplyScalar(8500); sonnenBild.scale.setScalar(2600);
      himmel.add(sonnenBild);
    })();
    function kugelBild(malen) {
      var c = document.createElement("canvas"); c.width = 512; c.height = 256;
      malen(c.getContext("2d"), P.zufall(7));
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    /* Erde und Jupiter Punkt für Punkt aus Rauschen gerechnet: Kontinente, Wolken, Eiskappen, verwirbelte Bänder */
    function kugelPunkte(fn) {
      return kugelBild(function (g) {
        var bild = g.createImageData(512, 256), d = bild.data, n = 0;
        for (var y = 0; y < 256; y++) for (var x = 0; x < 512; x++, n += 4) {
          var c = fn(x / 512, y / 256); d[n] = c[0]; d[n + 1] = c[1]; d[n + 2] = c[2]; d[n + 3] = 255;
        }
        g.putImageData(bild, 0, 0);
      });
    }
    function mische(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function rgb(n) { var c = farbe(n); c.convertLinearToSRGB(); return [c.r * 255, c.g * 255, c.b * 255]; }
    var jf1 = rgb("lande-jupiter-1"), jf2 = rgb("lande-jupiter-2"), jf3 = rgb("lande-jupiter-3"), jff = rgb("lande-mars-hell");
    var bildJupiter = kugelPunkte(function (u, v) { return P.jupiterFarbe(u, v, jf1, jf2, jf3, jff); });
    var bildErde = kugelPunkte(P.erdFarbe);
    var koerper = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.MeshLambertMaterial({ map: bildJupiter, fog: false }));
    himmel.add(koerper);
    /* Lichtsaum der Erdatmosphäre: blauer Schein hinter der Kugel */
    var saumC = document.createElement("canvas"); saumC.width = saumC.height = 256;
    (function () {
      var g = saumC.getContext("2d"), v = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      v.addColorStop(0, "rgba(90,160,255,0)"); v.addColorStop(0.56, "rgba(90,160,255,0)"); v.addColorStop(0.6, "rgba(110,175,255,0.38)"); v.addColorStop(0.7, "rgba(80,140,255,0.1)"); v.addColorStop(0.9, "rgba(80,140,255,0)");
      g.fillStyle = v; g.fillRect(0, 0, 256, 256);
    })();
    var saum = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(saumC), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    himmel.add(saum);

    /* ----- Ferne: Bodenscheibe bis zum Horizont und ein Ring aus Bergen, von der Sonne beleuchtet.
       Beides wandert waagerecht mit der Kamera mit, so bleibt der Horizont nie leer. ----- */
    var ferne = new THREE.Group(), matFerne = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: THREE.DoubleSide });
    var matScheibe = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    (function () {
      var SEG = 220, REIHEN = 9, ort = [], col = [], idx = [], i, j;
      for (j = 0; j <= REIHEN; j++) for (i = 0; i <= SEG; i++) {
        var w = i / SEG * 6.2832, t = j / REIHEN, rad = 3300 + 2600 * t;
        /* runde Kämme wie die Mondgebirge: Rauschen „gefaltet“, dazu Gruppen von hohen und flachen Abschnitten */
        var n1 = P.wolken(i / SEG, t, 13, 3, 17, 3), kamm = 1 - Math.abs(2 * n1 - 1), form = Math.sin(Math.min(1, t * 1.2) * 3.1416);
        var gruppe = Math.pow(P.wolken(i / SEG, 0.3, 7, 2, 23, 2), 1.5) * 2.2;
        var hoehe = j === 0 ? -80 : form * (25 + 330 * Math.pow(kamm, 1.3) * gruppe) + 28 * (P.wolken(i / SEG, t, 60, 10, 31, 2) - 0.5) * form;
        ort.push(Math.cos(w) * rad, hoehe, Math.sin(w) * rad);
        var hellig = 0.55 + 0.45 * P.wolken(i / SEG, t, 30, 8, 3, 3); col.push(hellig, hellig, hellig);
      }
      for (j = 0; j < REIHEN; j++) for (i = 0; i < SEG; i++) {
        var a0 = j * (SEG + 1) + i, b0 = a0 + 1, c0 = a0 + SEG + 1, d0 = c0 + 1;
        idx.push(a0, c0, b0, b0, c0, d0);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(ort), 3));
      geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(col), 3));
      geo.setIndex(idx); geo.computeVertexNormals();
      var ring = new THREE.Mesh(geo, matFerne); ring.frustumCulled = false; ring.name = "berge";
      var scheibe = new THREE.Mesh(new THREE.CircleGeometry(6200, 64), matScheibe); scheibe.rotation.x = -Math.PI / 2; scheibe.frustumCulled = false; scheibe.name = "scheibe";
      ferne.add(scheibe, ring);
      szene.add(ferne);
    })();

    /* ----- Fähre ----- */
    
    var spiegel = null;
    try {
      var uc = document.createElement("canvas"); uc.width = 256; uc.height = 128;
      var ug = uc.getContext("2d"), uv2 = ug.createLinearGradient(0, 0, 0, 128);
      uv2.addColorStop(0, "#05060a"); uv2.addColorStop(0.47, "#10131c"); uv2.addColorStop(0.5, "#b9b9b4"); uv2.addColorStop(1, "#77746e");
      ug.fillStyle = uv2; ug.fillRect(0, 0, 256, 128);
      var us = ug.createRadialGradient(40, 34, 0, 40, 34, 26); us.addColorStop(0, "#ffffff"); us.addColorStop(0.3, "rgba(255,255,255,0.8)"); us.addColorStop(1, "rgba(255,255,255,0)");
      ug.fillStyle = us; ug.fillRect(0, 0, 256, 128);
      var ut = new THREE.CanvasTexture(uc); ut.mapping = THREE.EquirectangularReflectionMapping; ut.colorSpace = THREE.SRGBColorSpace;
      var pm = new THREE.PMREMGenerator(renderer); spiegel = pm.fromEquirectangular(ut).texture; pm.dispose(); ut.dispose();
    } catch (e) { spiegel = null; }
    var matGold = new THREE.MeshStandardMaterial({ color: farbe("lande-gold"), metalness: spiegel ? 0.9 : 0.35, roughness: spiegel ? 0.34 : 0.45, flatShading: true, envMap: spiegel, envMapIntensity: 1.5 });
    var matKabine = new THREE.MeshStandardMaterial({ color: farbe("lande-kabine"), metalness: spiegel ? 0.55 : 0.25, roughness: spiegel ? 0.42 : 0.55, flatShading: true, envMap: spiegel, envMapIntensity: 1.1 });
    var matDunkel = new THREE.MeshStandardMaterial({ color: farbe("lande-dunkel"), metalness: 0.2, roughness: 0.6, side: THREE.DoubleSide });
    var faehre = new THREE.Group();
    function teil(geo, mat, x, y, z) { var m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; faehre.add(m); return m; }
    function stab(a, b, dick, mat) {
      var va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]), l = va.distanceTo(vb);
      var m = teil(new THREE.CylinderGeometry(dick, dick, l, 6), mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.sub(va).normalize());
      return m;
    }
    (function () {
      var FU = P.FUSS, SP = P.SP;
      teil(new THREE.CylinderGeometry(2.15, 2.15, 1.6, 8), matGold, 0, -0.9, 0).rotation.y = Math.PI / 8;
      teil(new THREE.CylinderGeometry(0.35, 0.8, 0.7, 16, 1, true), matDunkel, 0, -2.0, 0);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var x = d[0], z = d[1];
        stab([x * 2.0, -0.3, z * 2.0], [x * FU, -SP + 0.1, z * FU], 0.09, matKabine);
        stab([x * 2.0, -1.6, z * 2.0], [x * 3.5, -1.72, z * 3.5], 0.06, matKabine);
        /* Querstreben */
        stab([x * 2.0 + z * 0.9, -1.5, z * 2.0 + x * 0.9], [x * 3.5, -1.72, z * 3.5], 0.04, matKabine);
        stab([x * 2.0 - z * 0.9, -1.5, z * 2.0 - x * 0.9], [x * 3.5, -1.72, z * 3.5], 0.04, matKabine);
        teil(new THREE.CylinderGeometry(0.5, 0.42, 0.12, 12), matGold, x * FU, -SP + 0.06, z * FU);
      });
      /* Aufstiegsstufe: Kabine (Front zeigt nach +z, zur Kamera der Seitenansicht), Mittelteil, Tanks */
      var kab = teil(new THREE.CylinderGeometry(1.15, 1.15, 1.5, 10), matKabine, 0, 1.2, 0.75); kab.rotation.x = Math.PI / 2;
      teil(new THREE.BoxGeometry(2.7, 2.0, 1.5), matKabine, 0, 1.1, -0.35);
      teil(new THREE.BoxGeometry(1.5, 1.3, 0.8), matKabine, 0, 1.15, -1.45);
      teil(new THREE.IcosahedronGeometry(0.8, 0), matKabine, 1.6, 0.8, -0.3);
      teil(new THREE.IcosahedronGeometry(0.8, 0), matKabine, -1.6, 0.8, -0.3);
      teil(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 10), matKabine, 0, 2.35, 0);
      /* Fenster und Luke */
      var f1 = teil(new THREE.BoxGeometry(0.5, 0.45, 0.06), matDunkel, 0.5, 1.6, 1.5); f1.rotation.z = 0.5;
      var f2 = teil(new THREE.BoxGeometry(0.5, 0.45, 0.06), matDunkel, -0.5, 1.6, 1.5); f2.rotation.z = -0.5;
      teil(new THREE.BoxGeometry(0.8, 0.8, 0.06), matDunkel, 0, 0.55, 1.5);
      teil(new THREE.BoxGeometry(1.0, 0.06, 0.9), matKabine, 0, 0.1, 1.9);
      /* Leiter am vorderen Bein */
      stab([0.25, 0.0, 2.3], [0.25, -2.3, 4.2], 0.035, matKabine); stab([-0.25, 0.0, 2.3], [-0.25, -2.3, 4.2], 0.035, matKabine);
      for (var s = 0; s < 6; s++) stab([0.25, -0.2 - s * 0.38, 2.47 + s * 0.31], [-0.25, -0.2 - s * 0.38, 2.47 + s * 0.31], 0.03, matKabine);
      /* Antennen und Steuerdüsen */
      stab([0.9, 2.1, -0.5], [1.2, 3.3, -0.6], 0.04, matKabine);
      var schale = teil(new THREE.ConeGeometry(0.42, 0.25, 14, 1, true), matKabine, 1.25, 3.45, -0.6); schale.rotation.z = 2.6; schale.material = matDunkel;
      stab([-0.8, 2.1, -0.9], [-0.8, 3.0, -0.9], 0.03, matKabine);
      [[1.7, 1.75, 0.9], [-1.7, 1.75, 0.9], [1.7, 1.75, -1.3], [-1.7, 1.75, -1.3]].forEach(function (q) {
        teil(new THREE.BoxGeometry(0.5, 0.14, 0.14), matDunkel, q[0], q[1], q[2]);
        teil(new THREE.BoxGeometry(0.14, 0.5, 0.14), matDunkel, q[0], q[1], q[2]);
        teil(new THREE.BoxGeometry(0.14, 0.14, 0.5), matDunkel, q[0], q[1], q[2]);
      });
    })();
    szene.add(faehre);
    /* Flamme: zwei durchscheinende Kegel, Spitze an der Düse */
    function kegel(radius, deck) {
      var g = new THREE.ConeGeometry(radius, 1, 20, 1, true); g.translate(0, -0.5, 0);
      var m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: farbe("lande-flamme"), transparent: true, opacity: deck, blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide, fog: false }));
      m.position.y = -2.1; faehre.add(m); return m;
    }
    var flammeAussen = kegel(1.5, 0.13), flammeInnen = kegel(0.55, 0.4);
    var schein = new THREE.PointLight(farbe("lande-flamme"), 0, 90, 1.6);
    schein.position.y = -5; faehre.add(schein);
    var pfeil = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(), 5, 0xffffff, 1.6, 0.9);
    szene.add(pfeil);
    /* Lot: dünne Linie von der Fähre zum Boden und ein Ring dort, wo sie aufsetzen würde */
    var lotGeo = new THREE.BufferGeometry();
    lotGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3));
    var lot = new THREE.Line(lotGeo, new THREE.LineBasicMaterial({ color: farbe("text"), transparent: true, opacity: 0.45 }));
    lot.frustumCulled = false; szene.add(lot);
    var ring = new THREE.Mesh(new THREE.RingGeometry(P.FUSS * 0.92, P.FUSS * 1.02, 40), new THREE.MeshBasicMaterial({ color: farbe("text"), transparent: true, opacity: 0.6,
      side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; szene.add(ring);

    /* ----- Staub, Trümmer, Fahne, Fontäne ----- */
    var STAUB = 800, staubOrt = new Float32Array(STAUB * 3), staubGeo = new THREE.BufferGeometry();
    staubGeo.setAttribute("position", new THREE.BufferAttribute(staubOrt, 3));
    var staubMat = new THREE.PointsMaterial({ color: 0xffffff, size: handy ? 2.4 : 3, sizeAttenuation: false, transparent: true, opacity: 0.7, depthWrite: false });
    var staub = new THREE.Points(staubGeo, staubMat); staub.frustumCulled = false; szene.add(staub);
    var TRUEMMER = 24, truemmerNetz = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.5, 0.7), new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.2, flatShading: true }), TRUEMMER);
    truemmerNetz.castShadow = true; truemmerNetz.frustumCulled = false; truemmerNetz.count = 0; szene.add(truemmerNetz);
    var truemmerFarben = [farbe("lande-gold"), farbe("lande-kabine"), farbe("lande-dunkel")];
    var fahne = new THREE.Group();
    (function () {
      var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
      mast.position.y = 1.6; mast.castShadow = true;
      var tuch = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.1), new THREE.MeshStandardMaterial({ color: farbe("labor"), side: THREE.DoubleSide, emissive: farbe("labor"), emissiveIntensity: 0.25 }));
      tuch.position.set(0.95, 2.65, 0); tuch.castShadow = true;
      fahne.add(mast, tuch);
    })();
    fahne.visible = false; szene.add(fahne);
    var FONT = 420, fontOrt = new Float32Array(FONT * 3), fontV = new Float32Array(FONT * 3), fontGeo = new THREE.BufferGeometry(), fontN = 0;
    fontGeo.setAttribute("position", new THREE.BufferAttribute(fontOrt, 3));
    var fontaene = new THREE.Points(fontGeo, new THREE.PointsMaterial({ color: farbe("lande-flamme"), size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false }));
    fontaene.frustumCulled = false; fontaene.visible = false; szene.add(fontaene);

    /* ----- Welt: Boden, Landeplätze, Steine, Bäume (wird je Flug neu gebaut) ----- */
    var welt = new THREE.Group();
    szene.add(welt);
    var gel = null, weltId = "mond", lichter = [], muster3 = {}, ferneGrund = 0;
    function leere(gruppe) {
      while (gruppe.children.length) {
        var k = gruppe.children.pop();
        if (k.children && k.children.length) leere(k);
        if (k.geometry) k.geometry.dispose();
        if (k.material && !k.material.bleibt) k.material.dispose();
      }
    }
    var wolken = P.wolken;
    /* Feines Relief des Bodens als zwei Bilder, die sich nahtlos kacheln lassen: Helligkeit und Normalen.
       Das Höhenfeld dazu rechnet P.bodenFeld (auch die Seitenansicht nutzt es). */
    function bodenBilder(wid) {
      if (muster3[wid]) return muster3[wid];
      var N = handy ? 256 : 512, feld = P.bodenFeld(wid, N), h = feld.h, ton = feld.ton, art = feld.art;
      function leinwandBild(fuelle) {
        var c = document.createElement("canvas"); c.width = c.height = N;
        var g = c.getContext("2d"), bild = g.createImageData(N, N); fuelle(bild.data); g.putImageData(bild, 0, 0);
        var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        return t;
      }
      var rissFarbe = farbe("lande-eisriss"), hellF = farbe("lande-" + wid + "-hell");
      var map = leinwandBild(function (d) {
        for (var m = 0; m < N * N; m++) {
          var t = Math.max(0.3, Math.min(1, ton[m])), rr = t, gg = t, bb = t;
          if (art.risse && t < 0.72) {   // die Risse auf Europa sind rotbraun gefärbt
            var f = Math.min(1, (0.72 - t) / 0.25);
            rr = t + (rissFarbe.r / Math.max(0.05, hellF.r) - t) * f * 0.8; gg = t + (rissFarbe.g / Math.max(0.05, hellF.g) - t) * f * 0.8; bb = t + (rissFarbe.b / Math.max(0.05, hellF.b) - t) * f * 0.8;
          }
          d[4 * m] = 255 * Math.pow(Math.max(0, Math.min(1, rr)), 1 / 2.2); d[4 * m + 1] = 255 * Math.pow(Math.max(0, Math.min(1, gg)), 1 / 2.2); d[4 * m + 2] = 255 * Math.pow(Math.max(0, Math.min(1, bb)), 1 / 2.2); d[4 * m + 3] = 255;
        }
      });
      map.colorSpace = THREE.SRGBColorSpace;
      var normal = leinwandBild(function (d) {
        for (var yy = 0, m = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++, m++) {
          var l = h[yy * N + (xx + N - 1) % N], re = h[yy * N + (xx + 1) % N], o = h[((yy + N - 1) % N) * N + xx], un = h[((yy + 1) % N) * N + xx];
          var nx = -(re - l) * 0.5, ny = (un - o) * 0.5, len = Math.hypot(nx, ny, 1);
          d[4 * m] = 127.5 + 127.5 * nx / len; d[4 * m + 1] = 127.5 + 127.5 * ny / len; d[4 * m + 2] = 127.5 + 127.5 / len; d[4 * m + 3] = 255;
        }
      });
      return (muster3[wid] = { map: map, normal: normal });
    }
    /* unregelmäßiger Felsbrocken statt eines glatten Zwanzigflächners */
    function felsForm() {
      var g = new THREE.IcosahedronGeometry(1, 0), o = g.attributes.position   /* bewusst nur 20 Dreiecke: es sind mehrere tausend Steine */, v = new THREE.Vector3();
      for (var i = 0; i < o.count; i++) {
        v.fromBufferAttribute(o, i);
        var s = Math.sin(v.x * 12.9 + v.y * 78.2 + v.z * 37.7) * 43758.5; s -= Math.floor(s);
        v.multiplyScalar(0.72 + 0.5 * s); v.y *= 0.8;
        o.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      return g;
    }
    function neunmal(fn) {
      for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) fn(i * gel.W, j * gel.D, (i + 1) * 3 + j + 1);
    }
    function setzeGelaende(g, wid, musterBild, zielNr, alleZiele) {
      gel = g; weltId = wid; lichter = [];
      leere(welt);
      var hell = farbe("lande-" + wid + "-hell"), dunkel = farbe("lande-" + wid + "-dunkel");
      var weiss = new THREE.Color(0xffffff), lava = farbe("lande-lava"), gras = farbe("lande-gras"), riss = farbe("lande-eisriss");

      /* Boden */
      var res = handy ? 6 : 4, nx = Math.round(g.W / res), nz = Math.round(g.D / res), dx = g.W / nx, dz = g.D / nz;
      var ort = new Float32Array((nx + 1) * (nz + 1) * 3), col = new Float32Array((nx + 1) * (nz + 1) * 3), uv = new Float32Array((nx + 1) * (nz + 1) * 2);
      var idx = new Uint32Array(nx * nz * 6), c = new THREE.Color(), i, j, n = 0, hmin = 1e9, hmax = -1e9, hoch = new Float32Array((nx + 1) * (nz + 1));
      for (j = 0; j <= nz; j++) for (i = 0; i <= nx; i++) { var hh = g.H(i * dx, j * dz - g.D / 2); hoch[n++] = hh; if (hh < hmin) hmin = hh; if (hh > hmax) hmax = hh; }
      /* das feine Bodenbild rund alle 56 m, so gewählt, dass es an den Rändern der Geländekachel aufgeht */
      var kachelX = g.W / Math.round(g.W / 56), kachelZ = g.D / Math.round(g.D / 56);
      var kx = Math.max(2, Math.round(g.W / 260)), kz = Math.max(2, Math.round(g.D / 260));
      for (n = 0, j = 0; j <= nz; j++) {
        for (i = 0; i <= nx; i++, n++) {
          var x = i * dx, z = j * dz - g.D / 2, y = hoch[n];
          ort[3 * n] = x; ort[3 * n + 1] = y; ort[3 * n + 2] = z;
          uv[2 * n] = x / kachelX; uv[2 * n + 1] = z / kachelZ;
          var steil = 0;
          if (i > 0 && i < nx && j > 0 && j < nz) steil = Math.min(1, Math.hypot(hoch[n + 1] - hoch[n - 1], hoch[n + nx + 1] - hoch[n - nx - 1]) / (2 * res) * 1.6);
          var hn = (y - hmin) / Math.max(1, hmax - hmin), fleck = wolken(x / g.W, (z + g.D / 2) / g.D, kx, kz, g.saat, 3), fein = wolken(x / g.W, (z + g.D / 2) / g.D, kx * 6, kz * 6, g.saat + 7, 3);
          fleck = Math.max(0, Math.min(1, 0.5 + (fleck - 0.5) * 2.2));
          c.copy(dunkel).lerp(hell, 0.5 + 0.22 * hn + 0.2 * fleck + 0.16 * (fein - 0.5) - 0.12 * steil);
          if (wid === "erde") c.lerp(gras, (1 - steil) * 0.75);
          if (wid === "europa") c.lerp(riss, steil * 0.55);
          if (wid === "io") { if (fleck > 0.72) c.lerp(weiss, 0.35); else if (fleck < 0.22) c.lerp(lava, 0.3); }
          if (wid === "mars") c.lerp(dunkel, steil * 0.5);
          col[3 * n] = c.r; col[3 * n + 1] = c.g; col[3 * n + 2] = c.b;
        }
      }
      function tupfer(liste, ziel, staerke) {
        liste.forEach(function (q) {
          var i0 = Math.round(q.x / dx), j0 = Math.round((q.z + g.D / 2) / dz), rr = Math.ceil(q.b / res) + 1;
          for (var b = -rr; b <= rr; b++) for (var a = -rr; a <= rr; a++) {
            var ii = ((i0 + a) % nx + nx) % nx, jj = j0 + b;
            if (jj < 0 || jj > nz) continue;
            var d = Math.hypot(a * dx, b * dz) / q.b; if (d > 1.15) continue;
            var m = (jj * (nx + 1) + ii) * 3, s = staerke * Math.min(1, (1.15 - d) * 4);
            col[m] += (ziel.r - col[m]) * s; col[m + 1] += (ziel.g - col[m + 1]) * s; col[m + 2] += (ziel.b - col[m + 2]) * s;
            if (ii === 0) { var m2 = (jj * (nx + 1) + nx) * 3; col[m2] = col[m]; col[m2 + 1] = col[m + 1]; col[m2 + 2] = col[m + 2]; }
          }
        });
      }
      /* Krater: Boden etwas dunkler, Wall und Auswurf heller (frisch aufgeworfenes Material) */
      if (wid !== "erde") {
        var kraft = wid === "europa" || wid === "io" ? 0.5 : 1;
        g.krater.forEach(function (k, nr) {
          var frisch = 0.35 + 0.65 * (Math.sin(nr * 12.99 + g.saat) * 0.5 + 0.5);
          for (var m = 0, jj = 0; jj <= nz; jj++) {
            var az = ((jj * dz - g.D / 2 - k.z) % g.D + 1.5 * g.D) % g.D - g.D / 2;
            if (az > 2.2 * k.r || az < -2.2 * k.r) { m += nx + 1; continue; }
            for (var ii = 0; ii <= nx; ii++, m++) {
              var ax = ((ii * dx - k.x) % g.W + 1.5 * g.W) % g.W - g.W / 2, d = Math.hypot(ax, az) / k.r;
              if (d > 2.2) continue;
              var f = d < 0.8 ? 1 - 0.13 * kraft * (1 - d / 0.8) : 1 + 0.2 * kraft * frisch * Math.pow(Math.max(0, 1 - Math.abs(d - 1.05) / 1.15), 2);
              col[3 * m] *= f; col[3 * m + 1] *= f; col[3 * m + 2] *= f;
            }
          }
        });
      }
      /* Schlagschatten der Hügel und Kraterwälle, fest in die Bodenfarbe gerechnet: von jedem Punkt Richtung Sonne
         gehen und sehen, ob Gelände im Weg steht. Kostet beim Fliegen nichts. */
      (function () {
        var sl = Math.hypot(SONNE.x, SONNE.z), sxr = SONNE.x / sl, szr = SONNE.z / sl, steigung = SONNE.y / sl;
        function hoeheBei(x, z) {
          var u = x / dx, v = (z + g.D / 2) / dz, i0 = Math.floor(u), j0 = Math.floor(v), a = u - i0, b = v - j0;
          i0 = ((i0 % nx) + nx) % nx; j0 = ((j0 % nz) + nz) % nz;
          var m0 = j0 * (nx + 1) + i0, m1 = m0 + nx + 1;
          return (hoch[m0] * (1 - a) + hoch[m0 + 1] * a) * (1 - b) + (hoch[m1] * (1 - a) + hoch[m1 + 1] * a) * b;
        }
        for (var m = 0, jj = 0; jj <= nz; jj++) for (var ii = 0; ii <= nx; ii++, m++) {
          var x0 = ii * dx, z0 = jj * dz - g.D / 2, y0 = hoch[m], dunkelheit = 0;
          for (var t = res; t <= 150; t += res) {
            var ueber = hoeheBei(x0 + sxr * t, z0 + szr * t) - y0 - steigung * t;
            if (ueber > -0.06 * t) { var teil = Math.min(1, (ueber + 0.06 * t) / (0.12 * t)); if (teil > dunkelheit) { dunkelheit = teil; if (teil >= 1) break; } }
          }
          if (dunkelheit > 0) { var f = 1 - (weltId === "erde" ? 0.4 : 0.66) * dunkelheit; col[3 * m] *= f; col[3 * m + 1] *= f; col[3 * m + 2] *= f; }
        }
      })();
      tupfer(g.deko.flecken, weiss, 0.95);
      tupfer(g.deko.lava, lava, 1);
      for (n = 0, j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
        var a0 = j * (nx + 1) + i, b0 = a0 + 1, c0 = a0 + nx + 1, d0 = c0 + 1;
        idx[n++] = a0; idx[n++] = c0; idx[n++] = b0; idx[n++] = b0; idx[n++] = c0; idx[n++] = d0;
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(ort, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeVertexNormals();
      var bilder = bodenBilder(wid), relief = { mond: 1.5, ceres: 1.4, mars: 1.2, io: 1.0, europa: 0.9, erde: 0.8 }[wid] || 1.2;
      var matBoden = new THREE.MeshStandardMaterial({ vertexColors: true, map: bilder.map, normalMap: bilder.normal, normalScale: new THREE.Vector2(relief, relief), roughness: wid === "europa" ? 0.62 : 1, metalness: 0 });
      /* Detail in drei Größen aus denselben zwei Bildern: grob (Flecken über rund 400 m, nur Helligkeit, damit
         keine Krater vorgetäuscht werden, die es im Gelände nicht gibt), mittel (das Bild selbst) und fein
         (gut fünfmal kleiner: Körnung und Steinchen aus der Nähe). So wiederholt sich nichts sichtbar. */
      matBoden.onBeforeCompile = function (sh) {
        sh.fragmentShader = sh.fragmentShader
          .replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",
            "vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\tfloat grobT = texture2D( map, vMapUv * 0.137 + 0.31 ).g;\n\tfloat feinT = texture2D( map, vMapUv * 5.3 + 0.17 ).g;\n\tsampledDiffuseColor.rgb *= ( 0.5 + 0.72 * grobT ) * ( 0.66 + 0.5 * feinT );")
          .replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",
            "vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tvec3 feinN = texture2D( normalMap, vNormalMapUv * 5.3 + 0.17 ).xyz * 2.0 - 1.0;\n\tmapN = normalize( vec3( mapN.xy + feinN.xy * 0.7, mapN.z ) );");
      };
      var boden = new THREE.InstancedMesh(geo, matBoden, 9), M = new THREE.Matrix4();
      neunmal(function (ox, oz, k) { M.makeTranslation(ox, 0, oz); boden.setMatrixAt(k, M); });
      boden.receiveShadow = true; boden.frustumCulled = false;
      welt.add(boden);

      /* Steine: die Felsbrocken aus dem Gelände und verstreute kleine */
      var r = P.zufall(g.saat + 5), brocken = g.felsen.map(function (q) { return { x: q.x, z: q.z, g: q.g }; });
      var menge = (handy ? 320 : 1100) + (wid === "europa" ? -200 : 0);
      for (i = 0; i < menge; i++) brocken.push({ x: r() * g.W, z: (r() - 0.5) * g.D, g: 0.12 + 1.0 * Math.pow(r(), 3) });
      var steine = new THREE.InstancedMesh(felsForm(), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), brocken.length * 9);
      var steinFarbe = new THREE.Color();
      var Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), SK = new THREE.Vector3();
      brocken.forEach(function (q, k) {
        var y = g.H(q.x, q.z) + q.g * 0.12;
        steinFarbe.copy(dunkel).lerp(hell, 0.25 + 0.6 * r());
        E.set(r() * 6, r() * 6, r() * 6); Q.setFromEuler(E); SK.set(q.g, q.g * (0.55 + 0.3 * r()), q.g * (0.8 + 0.4 * r()));
        neunmal(function (ox, oz, t) { V.set(q.x + ox, y, q.z + oz); M.compose(V, Q, SK); steine.setMatrixAt(k * 9 + t, M); steine.setColorAt(k * 9 + t, steinFarbe); });
      });
      steine.castShadow = !handy; steine.receiveShadow = true; steine.frustumCulled = false;
      welt.add(steine);

      /* Bäume (nur Erde) */
      if (g.deko.baeume.length) {
        var kg = new THREE.ConeGeometry(0.34, 1, 7); kg.translate(0, 0.5, 0);
        var baeume = new THREE.InstancedMesh(kg, new THREE.MeshStandardMaterial({ color: farbe("lande-baum"), roughness: 1, flatShading: true }), g.deko.baeume.length * 9);
        Q.identity();
        g.deko.baeume.forEach(function (b, k) {
          var y = g.H(b.x, b.z) - 0.1; SK.set(b.g, b.g, b.g);
          neunmal(function (ox, oz, t) { V.set(b.x + ox, y, b.z + oz); M.compose(V, Q, SK); baeume.setMatrixAt(k * 9 + t, M); });
        });
        baeume.castShadow = !handy; baeume.frustumCulled = false;
        welt.add(baeume);
      }

      /* Landeplätze: leuchtender Rahmen, vier Masten mit Blinklicht, Lichtsäule über dem Ziel */
      var matRahmen = new THREE.MeshBasicMaterial({ color: farbe("labor") }), matMatt = new THREE.MeshBasicMaterial({ color: farbe("labor"), transparent: true, opacity: 0.35 });
      g.pads.forEach(function (p, k) {
        var meins = alleZiele || k === zielNr;
        neunmal(function (ox, oz) {
          var gr = new THREE.Group(); gr.position.set(p.mitte + ox, p.y, p.z + oz);
          var mat = meins ? matRahmen : matMatt, b = p.b;
          [[0, b / 2, b, 0.35], [0, -b / 2, b, 0.35], [b / 2, 0, 0.35, b], [-b / 2, 0, 0.35, b]].forEach(function (q) {
            var m = new THREE.Mesh(new THREE.BoxGeometry(q[2], 0.1, q[3]), mat); m.position.set(q[0], 0.06, q[1]); gr.add(m);
          });
          if (meins) {
            /* Raster auf dem Platz: daran sieht man Abstand und Drift */
            var teile = Math.max(2, Math.round(b / 6)), pkt = [];
            for (var t = 1; t < teile; t++) { var o = -b / 2 + b * t / teile; pkt.push(o, 0.07, -b / 2, o, 0.07, b / 2, -b / 2, 0.07, o, b / 2, 0.07, o); }
            var rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pkt), 3));
            gr.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: farbe("labor"), transparent: true, opacity: 0.4 })));
            [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) {
              var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 6), mat); mast.position.set(q[0] * b / 2, 1.1, q[1] * b / 2); gr.add(mast);
              var licht = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: farbe("sichtbar") })); licht.position.set(q[0] * b / 2, 2.3, q[1] * b / 2);
              gr.add(licht); lichter.push(licht);
            });
            var saeule = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 260, 10, 1, true), new THREE.MeshBasicMaterial({ color: farbe("labor"), transparent: true,
              opacity: alleZiele ? 0.07 : 0.11, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
            saeule.position.y = 130; gr.add(saeule);
          }
          welt.add(gr);
        });
      });

      /* Himmel der Welt */
      var erde = wid === "erde";
      szene.background = erde ? farbe("lande-himmel-unten") : wid === "mars" ? farbe("lande-dunst").multiplyScalar(0.12) : farbe("himmel-all");
      szene.fog = erde ? new THREE.Fog(farbe("lande-himmel-unten"), 300, 2600) : wid === "mars" ? new THREE.Fog(farbe("lande-dunst").multiplyScalar(0.12), 500, 3200) : null;
      himmel.getObjectByName("sterne").visible = !erde;
      umgebung.intensity = erde ? 1.1 : wid === "mars" ? 0.45 : 0.22;
      umgebung.color.copy(erde ? farbe("lande-himmel-unten") : wid === "mars" ? farbe("lande-dunst") : new THREE.Color(0xffffff));
      umgebung.groundColor.copy(hell).multiplyScalar(0.35);
      koerper.visible = wid === "mond" || wid === "europa" || wid === "io";
      /* Ferne in den Farben der Welt; auf Eis und Ebenen flachere Berge */
      matFerne.color.copy(dunkel).lerp(hell, 0.55); matScheibe.color.copy(dunkel).lerp(hell, 0.45);
      ferne.getObjectByName("berge").scale.y = { mond: 1, ceres: 0.75, mars: 0.85, io: 1.15, europa: 0.3, erde: 0.6 }[wid] || 1;
      ferneGrund = hmin - 6;
      koerper.material.map = wid === "mond" ? bildErde : bildJupiter;
      koerper.scale.setScalar(wid === "io" ? 2000 : wid === "europa" ? 1250 : 480);
      staubMat.color.copy(hell).lerp(weiss, 0.3);
      fontN = 0; fontaene.visible = !!g.deko.vulkan;
      kamOrt.set(0, -1e9, 0);
    }

    /* ----- Kamera ----- */
    var kamOrt = new THREE.Vector3(0, -1e9, 0), kamZiel = new THREE.Vector3(), wunschOrt = new THREE.Vector3(), wunschZiel = new THREE.Vector3(), kreis = 0;
    var OBEN_Y = new THREE.Vector3(0, 1, 0), OBEN_X = new THREE.Vector3(1, 0, 0), B = new THREE.Matrix4(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), e3 = new THREE.Vector3();
    function stelleKamera(st) {
      var L = st.L, bod = gel.H(L.x, L.z), h = Math.max(0, L.y - P.SP - bod), hochkant = kamera.aspect < 1, d;
      var fertig = st.phase === "gelandet" || st.phase === "bruch";
      kamera.up.copy(OBEN_Y);
      if (fertig && !st.ruhig) {
        /* nach dem Aufsetzen kreist die Kamera langsam um die Fähre */
        if (!(st.blick && st.blick.hand)) kreis += st.dt * 0.22;
        d = hochkant ? 50 : 38;
        var w0 = (st.ansicht === "frei" ? Math.PI : Math.PI / 2) + kreis;
        wunschOrt.set(L.x + Math.cos(w0) * d, L.y + d * 0.34, L.z + Math.sin(w0) * d);
        wunschZiel.set(L.x, L.y + (hochkant ? -6 : -2), L.z);
      } else if (st.ansicht === "frei" && st.kamera === "oben") {
        kreis = 0; d = Math.min(190, 60 + h * 0.8) * (hochkant ? 1.5 : 1);
        wunschOrt.set(L.x - 0.5, L.y + d, L.z); wunschZiel.set(L.x + 3, L.y, L.z);
        kamera.up.copy(OBEN_X);
      } else if (st.ansicht === "frei") {
        /* weit genug weg und hoch genug, dass der Boden unter der Fähre und ihr Schatten im Bild sind */
        kreis = 0; d = Math.min(130, 40 + h * 0.6) * (hochkant ? 1.4 : 1);
        wunschOrt.set(L.x - d * 1.05, L.y + d * 0.5, L.z); wunschZiel.set(L.x + d * 0.25, L.y - d * 0.06, L.z);
      } else {
        /* hochkant deckt die Anzeige das obere Drittel zu: Blick etwas höher, dann rückt die Fähre nach unten */
        kreis = 0; d = Math.min(380, 52 + h * (hochkant ? 1.85 : 1.7));
        var mitte = bod + h * 0.5 + 1.5, vor = L.vx * 0.6;
        wunschOrt.set(L.x + vor, mitte + d * 0.3, L.z + d); wunschZiel.set(L.x + vor, mitte + (hochkant ? d * 0.1 : -d * 0.04), L.z);
      }
      /* vom Spieler gedrehte Kamera: Ort und Blickpunkt um die Fähre drehen, kippen, heran- oder wegrücken */
      var bl = st.blick;
      if (bl && (bl.dreh || bl.hoch || bl.zoom !== 1) && !(st.ansicht === "frei" && st.kamera === "oben" && !fertig)) {
        var ax = L.x, ay = wunschZiel.y, az = L.z, ox = wunschOrt.x - ax, oy = wunschOrt.y - ay, oz = wunschOrt.z - az;
        var rr = Math.hypot(ox, oy, oz), azi = Math.atan2(oz, ox) + bl.dreh, ele = Math.max(0.04, Math.min(1.5, Math.asin(oy / rr) + bl.hoch));
        rr *= bl.zoom;
        wunschOrt.set(ax + rr * Math.cos(ele) * Math.cos(azi), ay + rr * Math.sin(ele), az + rr * Math.cos(ele) * Math.sin(azi));
        var zx = wunschZiel.x - ax, zz = wunschZiel.z - az, cd = Math.cos(bl.dreh), sd = Math.sin(bl.dreh), nah = Math.min(1, bl.zoom);
        wunschZiel.x = ax + (zx * cd - zz * sd) * nah; wunschZiel.z = az + (zx * sd + zz * cd) * nah;
      }
      /* nicht im Berg stehen */
      var grund = Math.max(gel.H(wunschOrt.x, wunschOrt.z), gel.H((wunschOrt.x + L.x) / 2, (wunschOrt.z + L.z) / 2) - (wunschOrt.y - L.y) / 2) + 4;
      if (wunschOrt.y < grund) wunschOrt.y = grund;
      if (kamOrt.y < -1e8) { kamOrt.copy(wunschOrt); kamZiel.copy(wunschZiel); }
      var a = Math.min(1, st.dt * (bl && bl.hand ? 9 : fertig ? 1.6 : 3.2));
      kamOrt.lerp(wunschOrt, a); kamZiel.lerp(wunschZiel, a);
      kamera.position.copy(kamOrt); kamera.lookAt(kamZiel);
      var fov = hochkant ? 56 : st.ansicht === "frei" ? 50 : 42;
      if (kamera.fov !== fov) { kamera.fov = fov; kamera.updateProjectionMatrix(); }
    }

    function groesse(b, h) {
      renderer.setSize(Math.max(2, b), Math.max(2, h), false);
      kamera.aspect = Math.max(2, b) / Math.max(2, h);
      kamera.updateProjectionMatrix();
    }

    /* zustand: { L, phase, ansicht ("einfach"|"frei"), kamera ("hinten"|"oben"), dt, zeit, g, ruhig, pfeil,
                  teilchen, truemmer, flagge (0…1), blitz (0…1), dreh, dreh2 } */
    function zeichne(st) {
      if (!gel) return;
      var L = st.L, cw = Math.cos(L.w), sw = Math.sin(L.w), cu = Math.cos(L.u), su = Math.sin(L.u), i, p;
      /* die neun Kacheln so legen, dass die Fähre immer über der mittleren fliegt */
      welt.position.set(Math.floor(L.x / gel.W) * gel.W, 0, Math.floor((L.z + gel.D / 2) / gel.D) * gel.D);

      faehre.visible = st.phase !== "bruch";
      e1.set(cw, -sw, 0); e2.set(sw * cu, cw * cu, su); e3.set(-sw * su, -cw * su, cu);
      B.makeBasis(e1, e2, e3); faehre.quaternion.setFromRotationMatrix(B); faehre.position.set(L.x, L.y, L.z);
      var brennt = L.brennt && st.phase === "flug", lang = brennt ? (3 + 7 * L.stufe) * (st.ruhig ? 1 : 0.8 + 0.4 * Math.random()) : 0.001;
      flammeAussen.visible = flammeInnen.visible = brennt;
      flammeAussen.scale.set(1, lang, 1); flammeInnen.scale.set(1, lang * 0.6, 1);
      schein.intensity = brennt ? 900 * (0.4 + L.stufe) : 0;

      var v = Math.hypot(L.vx, L.vy, L.vz);
      pfeil.visible = !!st.pfeil && st.phase === "flug" && v > 0.4;
      if (pfeil.visible) {
        var G = P.GRENZE, seit = Math.hypot(L.vx, L.vz);
        pfeil.position.set(L.x, L.y + 0.5, L.z);
        pfeil.setDirection(e1.set(L.vx / v, L.vy / v, L.vz / v));
        pfeil.setLength(5.5 + v * 0.7, 1.6, 0.9);
        pfeil.setColor(-L.vy <= G.sink && seit <= G.seit ? F.sichtbar : (-L.vy > 2 * G.sink || seit > 2 * G.seit) ? F.gefahr : F.kupfer);
      }

      var unten = gel.H(L.x, L.z), zeigLot = !!st.pfeil && st.phase === "flug" && L.y - P.SP - unten > 1.5;
      lot.visible = ring.visible = zeigLot;
      if (zeigLot) {
        var lo = lotGeo.attributes.position.array;
        lo[0] = L.x; lo[1] = L.y - P.SP; lo[2] = L.z; lo[3] = L.x; lo[4] = unten + 0.1; lo[5] = L.z;
        lotGeo.attributes.position.needsUpdate = true;
        ring.position.set(L.x, unten + 0.25, L.z);
      }

      sonne.target.position.set(L.x, L.y, L.z);
      sonne.position.copy(sonne.target.position).addScaledVector(SONNE, 420);

      var n = Math.min(STAUB, st.teilchen.length);
      for (i = 0; i < n; i++) { p = st.teilchen[st.teilchen.length - 1 - i]; staubOrt[3 * i] = p.x; staubOrt[3 * i + 1] = p.y; staubOrt[3 * i + 2] = p.z || 0; }
      staubGeo.setDrawRange(0, n); staubGeo.attributes.position.needsUpdate = true;

      var M = B, Q = faehre.quaternion.clone(), SK = e3;
      truemmerNetz.count = Math.min(TRUEMMER, st.truemmer.length);
      for (i = 0; i < truemmerNetz.count; i++) {
        p = st.truemmer[i];
        Q.setFromAxisAngle(e1.set(0.3, 0.5, 0.8).normalize(), p.w); SK.set(p.g, p.g, p.g);
        M.compose(e2.set(p.x, p.y, p.z || 0), Q, SK); truemmerNetz.setMatrixAt(i, M); truemmerNetz.setColorAt(i, truemmerFarben[p.art]);
      }
      truemmerNetz.instanceMatrix.needsUpdate = true;
      if (truemmerNetz.instanceColor) truemmerNetz.instanceColor.needsUpdate = true;

      fahne.visible = st.flagge > 0;
      if (fahne.visible) {
        var fx = L.x + 7, fz = L.z + 2;
        fahne.position.set(fx, gel.H(fx, fz) - 3.2 * (1 - Math.min(1, st.flagge)), fz);
      }
      var an = st.ruhig || Math.sin(st.zeit * 5) > 0;
      for (i = 0; i < lichter.length; i++) lichter[i].visible = an;

      /* Vulkan-Fontäne */
      var Vk = gel.deko.vulkan;
      if (Vk && !st.ruhig) {
        for (i = 0; i < 4 && fontN < FONT; i++, fontN++) {
          var a = Math.random() * 6.2832, k = Math.random() * 0.45, tempo = 16 + Math.random() * 14;
          fontOrt[3 * fontN] = Vk.x; fontOrt[3 * fontN + 1] = Vk.y; fontOrt[3 * fontN + 2] = Vk.z;
          fontV[3 * fontN] = Math.sin(k) * Math.cos(a) * tempo; fontV[3 * fontN + 1] = Math.cos(k) * tempo; fontV[3 * fontN + 2] = Math.sin(k) * Math.sin(a) * tempo;
        }
        for (i = fontN - 1; i >= 0; i--) {
          fontV[3 * i + 1] -= st.g * st.dt;
          fontOrt[3 * i] += fontV[3 * i] * st.dt; fontOrt[3 * i + 1] += fontV[3 * i + 1] * st.dt; fontOrt[3 * i + 2] += fontV[3 * i + 2] * st.dt;
          if (fontV[3 * i + 1] < 0 && fontOrt[3 * i + 1] < Vk.y - 30) {
            fontN--;
            for (var q = 0; q < 3; q++) { fontOrt[3 * i + q] = fontOrt[3 * fontN + q]; fontV[3 * i + q] = fontV[3 * fontN + q]; }
          }
        }
        fontaene.position.copy(welt.position);
        fontGeo.setDrawRange(0, fontN); fontGeo.attributes.position.needsUpdate = true;
      }

      stelleKamera(st);
      himmel.position.copy(kamera.position);
      ferne.position.set(kamera.position.x, ferneGrund, kamera.position.z);
      /* Erde oder Jupiter steht dort, wo die Kamera hinschaut */
      var gross = weltId !== "mond";
      if (st.ansicht === "frei") koerper.position.set(8300, gross ? 1500 : 1000, 2600); else koerper.position.set(2600, gross ? 1500 : 1250, -8400);
      koerper.rotation.y = st.ansicht === "frei" ? 3.4 : 1.9;
      saum.visible = weltId === "mond"; saum.position.copy(koerper.position); saum.scale.setScalar(koerper.scale.x * 3.3);
      renderer.toneMappingExposure = 1.05 + 1.5 * (st.blitz || 0);
      renderer.render(szene, kamera);
    }

    return { canvas: canvas, setzeGelaende: setzeGelaende, groesse: groesse, zeichne: zeichne, kamera: kamera, szene: szene };
  }

  global.Lande3D = { baue: baue };
})(window);
