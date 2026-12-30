/* =========================================================================
   INTERAKTIVE GRAFIKEN – gemeinsame Bausteine
   =========================================================================
   Die Modelle selbst stehen in js/modelle/<themen-id>.js – eine Datei je
   Themenseite (Liste aller Modelle: _doku/modelle.md). Einbinden im
   <head> der Themenseite nach js/seite.js:
     <script src="../../js/interaktiv.js"></script>
     <script src="../../js/modelle/<themen-id>.js"></script>
   Im Text eine Hülle anlegen – den Rest baut das Modell:
     <figure class="interaktiv" data-modell="NAME">
       <span class="titel">Zum Ausprobieren</span>
       <figcaption>Was man hier sieht und ausprobieren kann …</figcaption>
     </figure>

   Neues Modell: in der Datei der Seite eine Funktion NAME(fig) schreiben
   und am Dateiende mit I.modell("NAME", NAME) anmelden.

   Regeln:
     - Farben nur über CSS-Klassen (.achse, .kurve, .blau, .kupfer …), damit
       das dunkle Schema automatisch stimmt (css/teile/interaktiv.css).
     - Die SVGs werden in echter Pixelgröße gezeichnet (1 SVG-Einheit =
       1 CSS-Pixel) und bei Größenänderung neu berechnet. So bleibt die
       Schrift auch am Handy lesbar.
     - In der Welt der Grafik gilt überall derselbe Maßstab für x und z –
       ein 45°-Wurf sieht also auch wirklich nach 45° aus.
     - Bewegung nur auf Knopfdruck. Bei prefers-reduced-motion springt
       „Abspielen“ sofort ans Ende; der Zeit-Regler funktioniert immer.
   ========================================================================= */

(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var G = 9.81;                                        // Erdbeschleunigung in m/s²
  var wenigBewegung = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var zaehler = 0;                                     // für eindeutige ids (clipPath)

  /* -----------------------------------------------------------------------
     Hilfsfunktionen
     ----------------------------------------------------------------------- */
  function s(tag, attr, eltern) {
    var e = document.createElementNS(NS, tag);
    if (attr) Object.keys(attr).forEach(function (k) {
      var w = attr[k];
      e.setAttribute(k, typeof w === "number" ? +w.toFixed(2) : w);
    });
    if (eltern) eltern.appendChild(e);
    return e;
  }

  function h(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* Zahl deutsch formatieren: Komma, echtes Minuszeichen, kein „−0,0“ */
  function zahl(x, stellen) {
    var f = Math.pow(10, stellen);
    x = Math.round(x * f) / f;
    if (x === 0) x = 0;
    return x.toFixed(stellen).replace(".", ",").replace("-", "−");
  }

  function begrenze(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* „Schöne“ Teilung für Achsen: 1, 2 oder 5 mal Zehnerpotenz */
  function schoenerSchritt(spanne, anzahl) {
    var roh = spanne / anzahl;
    var p = Math.pow(10, Math.floor(Math.log(roh) / Math.LN10));
    var m = roh / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }

  function txt(eltern, x, y, inhalt, klasse, anker) {
    var t = s("text", { x: x, y: y }, eltern);
    if (klasse) t.setAttribute("class", klasse);
    if (anker) t.setAttribute("text-anchor", anker);
    t.textContent = inhalt;
    return t;
  }

  /* Größe mit tiefgestelltem Index, z. B. v mit x → „vₓ“ */
  function txtIndex(eltern, x, y, gross, index, klasse, anker) {
    var t = txt(eltern, x, y, gross, klasse, anker);
    var tief = s("tspan", { dy: 4, "font-size": "0.75em" }, t);
    tief.textContent = index;
    return t;
  }

  /* Pfeil als Linie + selbst gezeichnete Spitze (keine <marker>, damit
     die Farbe sicher der CSS-Klasse folgt) */
  function pfeil(eltern, x1, y1, x2, y2, klasse) {
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 3) return null;
    var g = s("g", { "class": "pfeil" + (klasse ? " " + klasse : "") }, eltern);
    var spitze = Math.min(10, l * 0.6), ux = dx / l, uy = dy / l;
    var bx = x2 - ux * spitze, by = y2 - uy * spitze;
    s("line", { x1: x1, y1: y1, x2: bx, y2: by }, g);
    s("polygon", {
      points: x2.toFixed(1) + "," + y2.toFixed(1) + " " +
              (bx + uy * 4.5).toFixed(1) + "," + (by - ux * 4.5).toFixed(1) + " " +
              (bx - uy * 4.5).toFixed(1) + "," + (by + ux * 4.5).toFixed(1)
    }, g);
    return g;
  }

  function linienzug(punkte) {
    return punkte.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
  }

  /* -----------------------------------------------------------------------
     Bausteine der Bedienoberfläche
     ----------------------------------------------------------------------- */

  /* Zeichenfläche: SVG in echter Pixelbreite; hoeheAus(breite) legt die
     Höhe fest. Bei Größenänderung (auch beim ersten Anzeigen eines
     versteckten Tabs) wird neu gezeichnet. */
  function zeichenflaeche(eltern, klasse, beschreibung, hoeheAus, neuZeichnen) {
    var huelle = h("div", "ia-flaeche" + (klasse ? " " + klasse : ""));
    var svg = s("svg", { "class": "abb", role: "img", "aria-label": beschreibung }, huelle);
    eltern.append(huelle);
    var f = { svg: svg, b: 0, h: 0 };
    f.messe = function () {
      var b = Math.round(huelle.clientWidth) || 640;
      if (b === f.b) return false;
      f.b = b;
      f.h = Math.round(hoeheAus(b));
      svg.setAttribute("viewBox", "0 0 " + f.b + " " + f.h);
      return true;
    };
    f.leeren = function () { while (svg.firstChild) svg.removeChild(svg.firstChild); };
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { if (f.messe()) neuZeichnen(); }).observe(huelle);
    } else {
      window.addEventListener("resize", function () { if (f.messe()) neuZeichnen(); });
    }
    f.messe();
    /* Ziehbare Griffe am Handy: Browser beachten touch-action nur an der
       ganzen Zeichnung, nicht an einem Kreis darin. Sonst hält der Browser
       das Ziehen nach wenigen Pixeln für ein Scrollen und bricht es ab.
       Deshalb hier das Scrollen abschalten, aber nur, wenn der Finger auf
       dem Griff beginnt: Daneben rollt Wischen weiter die Seite. Griffe mit
       role="button" sind nur zum Antippen da, sie brauchen den Klick.
       Geprüft wird schon bei "pointerdown" (kommt vor "touchstart"), denn
       .neu-beim-ziehen-Modelle setzen den Griff danach sofort um. */
    var aufGriff = false;
    svg.addEventListener("pointerdown", function (e) {
      aufGriff = !!e.target.closest(".griff:not([role='button'])");
      if (aufGriff || !svg.classList.contains("neu-beim-ziehen")) return;
      var g = svg.querySelector(".griff");
      if (!g) return;
      var r = g.getBoundingClientRect();
      aufGriff = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) <= 24;
    }, true);
    svg.addEventListener("touchstart", function (e) {
      if (aufGriff && e.cancelable) e.preventDefault();
    }, { passive: false });
    return f;
  }

  /* Schieberegler am Handy: Schon das Aufsetzen des Fingers verstellt den
     Regler, auch wenn man nur die Seite rollen will. Beginnt der Browser zu
     rollen, meldet er "pointercancel". Dann den alten Wert zurückholen und
     das Modell per "input" neu zeichnen lassen. */
  var reglerVorher = null;
  document.addEventListener("pointerdown", function (e) {
    var r = e.target;
    reglerVorher = e.pointerType === "touch" && r.matches && r.matches(".interaktiv input[type='range']")
      ? { regler: r, wert: r.value } : null;
  }, true);
  document.addEventListener("pointercancel", function (e) {
    var v = reglerVorher;
    reglerVorher = null;
    if (!v || v.regler !== e.target || v.regler.value === v.wert) return;
    v.regler.value = v.wert;
    v.regler.dispatchEvent(new Event("input", { bubbles: true }));
  }, true);

  /* Aussehen des Schiebereglers (seit 2026-12-29): dünne Linie mit Knopf.
     Zieht man am Knopf, schwingt die Linie um ihn herum als kleines
     Wellenpaket (wie die Trennlinie der Startseite) und kommt gleich wieder
     zur Ruhe. Der echte <input type="range"> liegt unsichtbar darüber, damit
     Maus, Finger, Tastatur und Vorlese-Programme wie gewohnt gehen; hier wird
     nur gezeichnet. Setzt ein Modell den Wert selbst (Abspielen), rückt der
     Knopf ohne Welle mit. */
  var WELLE_HOCH = 7.5;                                // größte Auslenkung in Pixeln
  function reglerBild(input) {
    var svg = s("svg", { "class": "ia-regler-bild", "aria-hidden": "true", focusable: "false" });
    var rest = s("path", { "class": "rest" }, svg), voll = s("path", { "class": "voll" }, svg);
    var knopf = s("circle", { "class": "griff", r: 8 }, svg);
    var breite = 0, hoehe = 0, ort = 0, schwung = 0, zeit = 0, richtung = 1, laeuft = false, letzte = 0;
    var wert = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");

    function anteil() {
      var a = +input.min, b = +input.max;
      return b > a ? Math.min(1, Math.max(0, (wert.get.call(input) - a) / (b - a))) : 0;
    }
    function linie(von, bis, x0, m) {
      if (schwung < 0.01) return "M" + von.toFixed(1) + " " + m + "H" + bis.toFixed(1);
      var d = "", x, u, rand;
      for (x = von; ; x = Math.min(x + 1.5, bis)) {
        u = x - x0;
        rand = Math.max(0, Math.min(1, (x - 2) / 14, (breite - 2 - x) / 14));   // an den Enden fest
        d += (d ? "L" : "M") + x.toFixed(1) + " " +
          (m - WELLE_HOCH * schwung * rand * Math.exp(-u * u / 900) * Math.cos(u / 3.6 - zeit * 9 * richtung)).toFixed(1);
        if (x >= bis) return d;
      }
    }
    function zeichne() {
      if (!breite) return;
      var x = 8 + ort * (breite - 16), m = hoehe / 2;       // 8 = halbe Knopfbreite, wie beim echten Regler
      voll.setAttribute("d", linie(2, x, x, m));
      rest.setAttribute("d", linie(x, breite - 2, x, m));
      knopf.setAttribute("cx", x.toFixed(1));
      knopf.setAttribute("cy", m);
    }
    function schritt(jetzt) {
      var dt = Math.min(0.04, Math.max(0.001, (jetzt - letzte) / 1000)), ziel = anteil(), vorher = ort;
      letzte = jetzt;
      ort += (ziel - ort) * (1 - Math.exp(-28 * dt));
      var tempo = (ort - vorher) / dt, soll = Math.min(1, Math.abs(tempo) / 1.1);
      if (Math.abs(tempo) > 0.02) richtung = tempo > 0 ? 1 : -1;
      schwung += (soll - schwung) * (1 - Math.exp(-(soll > schwung ? 16 : 3) * dt));
      zeit += dt;
      laeuft = Math.abs(ziel - ort) > 0.0005 || schwung > 0.01;
      if (laeuft) requestAnimationFrame(schritt);
      else { ort = ziel; schwung = 0; }
      zeichne();
    }
    function springe() { if (!laeuft) { ort = anteil(); zeichne(); } }

    input.addEventListener("input", function () {
      if (wenigBewegung) { springe(); return; }
      if (laeuft) return;
      laeuft = true;
      letzte = performance.now();
      requestAnimationFrame(schritt);
    });
    /* Wert oder Grenzen vom Modell gesetzt: Knopf sofort nachziehen */
    Object.defineProperty(input, "value", {
      configurable: true,
      get: function () { return wert.get.call(input); },
      set: function (w) { wert.set.call(input, w); springe(); }
    });
    new MutationObserver(springe).observe(input, { attributes: true, attributeFilter: ["min", "max"] });
    new ResizeObserver(function () {
      breite = input.offsetWidth;
      hoehe = input.offsetHeight;
      springe();
      if (laeuft) zeichne();
    }).observe(input);
    return svg;
  }

  /* Schieberegler mit Beschriftung und Wertanzeige */
  function regler(eltern, def, beiAenderung) {
    var feld = h("label", "ia-regler");
    var kopf = h("span", "ia-regler-kopf");
    var ausgabe = h("output");
    kopf.append(h("span", null, def.name), ausgabe);
    var input = h("input");
    input.type = "range";
    input.min = def.min; input.max = def.max; input.step = def.schritt;
    input.value = def.wert;
    /* Name für Vorlese-Programme: Das <label> gilt dem ersten Bedienelement
       darin, und das ist hier die Wertanzeige <output>, nicht der Regler */
    input.setAttribute("aria-label", def.name);
    feld.append(kopf, input, reglerBild(input));
    eltern.append(feld);
    function anzeigen() {
      ausgabe.textContent = def.anzeige(+input.value);
      input.setAttribute("aria-valuetext", ausgabe.textContent);
    }
    input.addEventListener("input", function () { anzeigen(); beiAenderung(+input.value); });
    anzeigen();
    return {
      input: input,
      setze: function (w) { input.value = w; anzeigen(); },
      auffrischen: anzeigen
    };
  }

  function knopf(eltern, text, klasse, beiKlick) {
    var k = h("button", "ia-knopf" + (klasse ? " " + klasse : ""), text);
    k.type = "button";
    k.addEventListener("click", beiKlick);
    eltern.append(k);
    return k;
  }

  /* Kennzahlen-Kacheln (gleicher Stil wie im Sonnensystem) */
  function werteLeiste(eltern, namen) {
    var dl = h("dl", "ia-werte");
    var felder = {};
    namen.forEach(function (paar) {
      var zelle = h("div", "kennzahl");
      var dd = h("dd");
      zelle.append(h("dt", null, paar[1]), dd);
      dl.append(zelle);
      felder[paar[0]] = dd;
    });
    eltern.append(dl);
    return felder;
  }

  /* Abspielen: t läuft von der aktuellen Stelle (bzw. von 0) bis ende().
     faktor < 1 = Zeitlupe. */
  function abspieler(def) {
    var laeuft = false, letzte = null;
    var k = def.knopf;
    function anzeigen() { k.textContent = laeuft ? "❚❚ Anhalten" : def.text; }
    function schritt(jetzt) {
      if (!laeuft) return;
      var dt = letzte === null ? 0 : Math.min((jetzt - letzte) / 1000, 0.1);
      letzte = jetzt;
      var t = def.hole() + dt * def.faktor;
      if (t >= def.ende()) {
        def.setze(def.ende());
        stopp();
        if (def.amEnde) def.amEnde();
        return;
      }
      def.setze(t);
      requestAnimationFrame(schritt);
    }
    function start() {
      if (def.vonVorn || def.hole() >= def.ende() - 1e-9) def.setze(0);
      if (wenigBewegung || def.ende() <= 0) {         // ohne Animation: gleich ans Ende
        def.setze(def.ende());
        if (def.amEnde) def.amEnde();
        return;
      }
      laeuft = true;
      letzte = null;
      anzeigen();
      requestAnimationFrame(schritt);
    }
    function stopp() { laeuft = false; anzeigen(); }
    k.addEventListener("click", function () { if (laeuft) stopp(); else start(); });
    anzeigen();
    return { stopp: stopp };
  }

  /* Diagramm einer Größe über der Zeit (0 … tmax), Kurve bis tJetzt
     hervorgehoben. opt.tangente = Funktion der Steigung (zeichnet die
     Tangente im aktuellen Punkt), opt.flaeche = Fläche unter der Kurve tönen */
  function zeitDiagramm(f, fn, titel, tmax, tJetzt, opt) {
    var B = f.b, H = f.h;
    f.leeren();
    var min = 0, max = 0, punkte = [], i;
    for (i = 0; i <= 120; i++) {
      var w = fn(i / 120 * tmax);
      min = Math.min(min, w); max = Math.max(max, w);
    }
    if (opt.linie) { min = Math.min(min, opt.linie[0]); max = Math.max(max, opt.linie[0]); }
    if (max - min < 1e-9) { max = 1; min = -1; }
    var luft = (max - min) * 0.08;
    var lo = min < 0 ? min - luft : 0, hi = max > 0 ? max + luft : 0;
    var l = 40, r = 10, o = 26, u = 22;
    var X = function (t) { return l + t / tmax * (B - l - r); };
    var Y = function (w) { return o + (hi - w) / (hi - lo) * (H - o - u); };

    var id = "ia-clip-" + (++zaehler);
    var clip = s("clipPath", { id: id }, s("defs", null, f.svg));
    s("rect", { x: l, y: o - 4, width: B - l - r, height: H - o - u + 8 }, clip);

    txt(f.svg, 4, 14, titel, "ia-titel");
    var schritt = schoenerSchritt(hi - lo, 3);
    /* so viele Nachkommastellen, wie die Schrittweite braucht: 0,5 → 1, 0,02 → 2 */
    var stellen = schritt < 1 ? Math.max(1, -Math.floor(Math.log(schritt) / Math.LN10 + 1e-9)) : 0;
    for (var k = Math.ceil(lo / schritt) * schritt; k <= hi + 1e-9; k += schritt) {
      s("line", { "class": "gitter", x1: l, y1: Y(k), x2: B - r, y2: Y(k) }, f.svg);
      txt(f.svg, l - (stellen > 2 ? 2 : 5), Y(k) + 4, zahl(k, stellen), "klein", "end");   // „−0,005“ braucht mehr Platz
    }
    [0, tmax / 2, tmax].forEach(function (t, n) {
      txt(f.svg, X(t), H - 6, zahl(t, t % 1 ? 1 : 0) + " s", "klein", n === 0 ? "start" : n === 2 ? "end" : "middle");
    });
    s("line", { "class": "achse", x1: l, y1: Y(0), x2: B - r, y2: Y(0) }, f.svg);
    s("line", { "class": "achse", x1: l, y1: o - 4, x2: l, y2: H - u }, f.svg);

    if (opt.linie) {
      /* waagerechte Bezugslinie, z. B. eine Endgeschwindigkeit */
      s("line", { "class": "hilfslinie", x1: l, y1: Y(opt.linie[0]), x2: B - r, y2: Y(opt.linie[0]) }, f.svg);
      txt(f.svg, B - r - 2, Y(opt.linie[0]) - 4, opt.linie[1], "klein", "end");
    }
    var bild = s("g", { "clip-path": "url(#" + id + ")" }, f.svg);
    var bisher = [];
    for (i = 0; i <= 120; i++) {
      var t = i / 120 * tmax;
      punkte.push([X(t), Y(fn(t))]);
      if (t <= tJetzt) bisher.push([X(t), Y(fn(t))]);
    }
    bisher.push([X(tJetzt), Y(fn(tJetzt))]);
    if (opt.flaeche) {
      s("polygon", {
        "class": "flaeche",
        points: X(0).toFixed(1) + "," + Y(0).toFixed(1) + " " + linienzug(bisher) + " " +
                X(tJetzt).toFixed(1) + "," + Y(0).toFixed(1)
      }, bild);
    }
    s("polyline", { "class": "kurve schwach", points: linienzug(punkte) }, bild);
    s("polyline", { "class": "kurve blau", points: linienzug(bisher) }, bild);
    if (opt.tangente) {
      var dt = tmax * 0.16, t1 = tJetzt - dt, t2 = tJetzt + dt, w0 = fn(tJetzt), m = opt.tangente(tJetzt);
      s("line", {
        "class": "kurve kupfer duenn",
        x1: X(t1), y1: Y(w0 + m * (t1 - tJetzt)), x2: X(t2), y2: Y(w0 + m * (t2 - tJetzt))
      }, bild);
    }
    s("circle", { "class": "punkt kupfer", cx: X(tJetzt), cy: Y(fn(tJetzt)), r: 4.5 }, f.svg);
  }

  /* Säulendiagramm: liste = [{name, wert, klasse}], Säulen nebeneinander ab
     x0 mit Spaltenbreite spalte; yNull = Höhe der Nulllinie, skala = Pixel
     pro Einheit (negative Werte zeigen nach unten); yText = Beschriftung */
  function saeulen(svg, x0, yNull, spalte, skala, liste, yText) {
    s("line", { "class": "achse", x1: x0, y1: yNull, x2: x0 + spalte * liste.length, y2: yNull }, svg);
    liste.forEach(function (e, i) {
      var x = x0 + i * spalte, hoch = e.wert * skala;
      if (Math.abs(hoch) > 0.3) {
        s("rect", {
          "class": "balken" + (e.klasse ? " " + e.klasse : ""),
          x: x + spalte * 0.2, y: Math.min(yNull, yNull - hoch), width: spalte * 0.6, height: Math.abs(hoch)
        }, svg);
      }
      txt(svg, x + spalte / 2, yText, e.name, "klein", "middle");
    });
  }

  /* Gerade Bahn mit Meter-Teilung von lo bis hi (Meter); liefert X(m) und
     die Höhe der Bahnlinie. Für Auto, Kiste, Skateboards. */
  function bahnMitTeilung(f, lo, hi, l, r, unten) {
    var B = f.b, yS = f.h - unten;
    var X = function (m) { return l + (m - lo) / (hi - lo) * (B - l - r); };
    s("line", { "class": "achse", x1: 8, y1: yS, x2: B - 8, y2: yS }, f.svg);
    var schritt = schoenerSchritt(hi - lo, B < 480 ? 4 : 7);
    for (var k = Math.ceil(lo / schritt) * schritt; k <= hi + 1e-9; k += schritt) {
      s("line", { "class": "achse", x1: X(k), y1: yS, x2: X(k), y2: yS + 5 }, f.svg);
      txt(f.svg, X(k), yS + 19, zahl(k, schritt < 1 ? 1 : 0) + " m", "klein", "middle");
    }
    return { X: X, y: yS };
  }

  /* Strichmännchen, Füße bei (x, yFuss), Größe in Pixeln; richtung +1 =
     Arme nach rechts, −1 = nach links; armHoehe = Höhe der Hände über den
     Füßen als Anteil der Größe. Liefert die Position der Hand. */
  function maennchen(eltern, x, yFuss, groesse, richtung, armHoehe) {
    var g = s("g", { "class": "person" }, eltern);
    var k = groesse;
    var kopf = yFuss - 0.93 * k, schulter = yFuss - 0.78 * k, huefte = yFuss - 0.48 * k;
    s("circle", { cx: x, cy: kopf, r: 0.07 * k }, g);
    s("path", {
      d: "M" + x + " " + (kopf + 0.07 * k) + "V" + huefte +
         "M" + (x - 0.12 * k) + " " + yFuss + "L" + x + " " + huefte + "L" + (x + 0.12 * k) + " " + yFuss +
         "M" + x + " " + schulter + "L" + (x + richtung * 0.26 * k) + " " + (yFuss - armHoehe * k)
    }, g);
    return { hand: [x + richtung * 0.26 * k, yFuss - armHoehe * k] };
  }

  /* Grundgerüst: alles vor die figcaption setzen */
  function geruest(fig) {
    var unterschrift = fig.querySelector("figcaption");
    var teile = {
      buehne: h("div", "ia-buehne"),
      bedienung: h("div", "ia-bedienung"),
      regler: h("div", "ia-regler-gruppe"),
      knoepfe: h("div", "ia-knoepfe"),
      status: h("p", "ia-status")
    };
    teile.bedienung.append(teile.regler, teile.knoepfe);
    teile.status.setAttribute("aria-live", "polite");
    [teile.buehne, teile.bedienung, teile.status].forEach(function (e) {
      fig.insertBefore(e, unterschrift);
    });
    return teile;
  }

  /* Bildschleife ohne festes Ende: schritt(dt) bekommt die Sekunden seit dem
     letzten Bild und gibt false zurück, wenn Schluss ist. Hält von selbst an,
     wenn der Reiter zugeklappt wird. Meldung über wechsel(laeuft). */
  function schleife(fig, schritt, wechsel) {
    var letzte = null, l = { laeuft: false };
    function takt(jetzt) {
      if (!l.laeuft) return;
      var dt = letzte === null ? 0.016 : Math.min((jetzt - letzte) / 1000, 0.05);
      letzte = jetzt;
      if (!fig.offsetParent || schritt(dt) === false) { l.stopp(); return; }
      requestAnimationFrame(takt);
    }
    l.start = function () {
      if (l.laeuft) return;
      l.laeuft = true; letzte = null;
      if (wechsel) wechsel(true);
      requestAnimationFrame(takt);
    };
    l.stopp = function () {
      if (!l.laeuft) return;
      l.laeuft = false;
      if (wechsel) wechsel(false);
    };
    return l;
  }

  /* -----------------------------------------------------------------------
     Aufgabe mit Erfolgsmeldung (seit 2026-12-24): ein Kasten über dem Bild
     mit einem Ziel, das das Modell selbst als gelöst erkennt.
       var aufgabe = I.ziel(fig, "Bring die Kugel in eine Umlaufbahn.");
       aufgabe.hinweis("Noch zu langsam …");     // Rückmeldung zu einem Versuch
       aufgabe.geschafft("Die Kugel fällt …");   // gelöst, mit dem Aha-Satz
       aufgabe.zurueck();                        // wieder offen
       aufgabe.extra                             // <div> für eigene Knöpfe (z. B. Tipp abgeben)
     geruest(fig) muss vorher gelaufen sein (der Kasten steht vor .ia-buehne).
     ----------------------------------------------------------------------- */
  function ziel(fig, text) {
    var kasten = h("div", "ia-ziel");
    var marke = h("span", "ia-ziel-marke", "Aufgabe");
    var kopf = h("p", "ia-ziel-text");
    kopf.append(marke, document.createTextNode(" " + text));
    var extra = h("div", "ia-ziel-extra");
    var meldung = h("p", "ia-ziel-meldung");
    meldung.setAttribute("aria-live", "polite");
    meldung.hidden = true;
    kasten.append(kopf, extra, meldung);
    var buehne = fig.querySelector(".ia-buehne");
    fig.insertBefore(kasten, buehne);
    /* Eine Meldung macht den Kasten höher. Damit Bild und Knöpfe nicht unter
       dem Finger wegspringen, rollt die Seite um genau so viel mit. */
    function ohneSprung(aendern) {
      var vorher = buehne.getBoundingClientRect().top;
      var sichtbar = vorher < window.innerHeight && fig.getBoundingClientRect().bottom > 0;
      var html = document.documentElement;
      html.style.overflowAnchor = "none";
      aendern();
      var weg = buehne.getBoundingClientRect().top - vorher;
      if (sichtbar && weg) window.scrollBy({ top: weg, behavior: "instant" });
      window.requestAnimationFrame(function () { html.style.overflowAnchor = ""; });
    }
    var z = {
      extra: extra, fertig: false,
      hinweis: function (t) {
        if (z.fertig) return;
        ohneSprung(function () { meldung.hidden = !t; meldung.textContent = t || ""; });
      },
      geschafft: function (t) {
        z.fertig = true;
        kasten.classList.add("ia-ziel-geschafft");
        marke.textContent = "✓ Geschafft";
        ohneSprung(function () { meldung.hidden = false; meldung.textContent = t; });
      },
      zurueck: function () {
        z.fertig = false;
        kasten.classList.remove("ia-ziel-geschafft");
        marke.textContent = "Aufgabe";
        ohneSprung(function () { meldung.hidden = true; meldung.textContent = ""; });
      }
    };
    return z;
  }

  /* -----------------------------------------------------------------------
     Gemeinsame Helfer der Kontinuumsmechanik-Modelle
     ----------------------------------------------------------------------- */

  /* Länge in Metern mit passender Einheit (m, cm, mm, µm, nm) */
  function laenge(m) {
    var a = Math.abs(m);
    if (a < 1e-12) return "0 mm";
    if (a >= 1) return zahl(m, 2) + " m";
    if (a >= 0.01) return zahl(m * 100, 1) + " cm";
    if (a >= 1e-3) return zahl(m * 1000, 2) + " mm";
    if (a >= 1e-6) return zahl(m * 1e6, a >= 1e-5 ? 0 : 1) + " µm";
    return zahl(m * 1e9, 0) + " nm";
  }

  /* Ganze Zahl mit schmalem Tausender-Abstand: 10 000 */
  function tausender(x) {
    return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  /* Gruppe von Auswahlknöpfen (eine Zeile); liefert die Knöpfe */
  function auswahl(eltern, titel, beschreibung, namen, beiWahl) {
    var gruppe = h("div", "ia-umschalter");
    gruppe.setAttribute("role", "group");
    gruppe.setAttribute("aria-label", beschreibung);
    if (titel) gruppe.append(h("span", "ia-gruppe-titel", titel));
    var liste = namen.map(function (name, i) {
      return knopf(gruppe, name, null, function () { beiWahl(i); });
    });
    eltern.insertBefore(gruppe, eltern.querySelector(".ia-regler-gruppe"));
    return liste;
  }
  function markiere(liste, aktiv) {
    liste.forEach(function (k, i) { k.setAttribute("aria-pressed", i === aktiv ? "true" : "false"); });
  }

  /* Winkel auf −π … π zurückführen (Pendel-Modelle) */
  function aufKreis(q) { return q - 2 * Math.PI * Math.floor((q + Math.PI) / (2 * Math.PI)); }

  /* Zehnerpotenz als Beschriftung: „10“ mit hochgestelltem Exponenten */
  function hoch10(eltern, x, y, e, klasse, anker) {
    var t = txt(eltern, x, y, "10", klasse, anker);
    var sp = s("tspan", { dy: -5, "font-size": "0.72em" }, t);
    sp.textContent = String(e).replace("-", "−");
    return t;
  }

  /* Fortlaufende Nummer für eindeutige ids (clipPath, Verläufe) */
  function neueNr() { return ++zaehler; }

  /* -----------------------------------------------------------------------
     Leinwand (Canvas) für Modelle mit vielen Bildpunkten (Sternbilder,
     Leuchten, Gravitationslinse). Wie zeichenflaeche: echte Pixelbreite,
     scharf auf hochauflösenden Bildschirmen (devicePixelRatio), neu
     zeichnen bei Größenänderung und wenn die Schriften geladen sind.
     l.ctx zeichnet in CSS-Pixeln (0 … l.b, 0 … l.h).
     ----------------------------------------------------------------------- */
  function leinwand(eltern, klasse, beschreibung, hoeheAus, neuZeichnen) {
    var huelle = h("div", "ia-leinwand" + (klasse ? " " + klasse : ""));
    var c = h("canvas");
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", beschreibung);
    huelle.append(c);
    eltern.append(huelle);
    var l = { canvas: c, ctx: c.getContext("2d"), b: 0, h: 0, huelle: huelle };
    l.messe = function () {
      var b = Math.round(huelle.clientWidth) || 640;
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      if (b === l.b && dpr === l.dpr) return false;
      l.b = b; l.dpr = dpr;
      l.h = Math.round(hoeheAus(b));
      c.width = Math.round(b * dpr);
      c.height = Math.round(l.h * dpr);
      c.style.height = l.h + "px";
      l.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { if (l.messe()) neuZeichnen(); }).observe(huelle);
    } else {
      window.addEventListener("resize", function () { if (l.messe()) neuZeichnen(); });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuZeichnen);
    l.messe();
    return l;
  }

  /* Farbe aus einer CSS-Variablen (für Canvas, wo keine Klassen wirken).
     Ergebnis [r, g, b, a] mit Zahlen 0 … 255 bzw. a 0 … 1. Zwischenspeicher
     wird beim Wechsel des Farbschemas geleert. */
  var farbSpeicher = {};
  if ("MutationObserver" in window) {
    new MutationObserver(function () { farbSpeicher = {}; })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  function farbe(name) {
    if (farbSpeicher[name]) return farbSpeicher[name];
    var w = getComputedStyle(document.documentElement).getPropertyValue("--" + name).trim();
    var f = [255, 255, 255, 1], m;
    if ((m = /^#([0-9a-f]{6})$/i.exec(w))) {
      f = [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16), 1];
    } else if ((m = /^#([0-9a-f]{3})$/i.exec(w))) {
      f = [17 * parseInt(m[1][0], 16), 17 * parseInt(m[1][1], 16), 17 * parseInt(m[1][2], 16), 1];
    } else if ((m = /rgba?\(([^)]+)\)/.exec(w))) {
      var t = m[1].split(",").map(parseFloat);
      f = [t[0], t[1], t[2], t.length > 3 ? t[3] : 1];
    }
    farbSpeicher[name] = f;
    return f;
  }
  /* Farbe als CSS-Text, a = Deckkraft (multipliziert) */
  function rgba(f, a) {
    return "rgba(" + Math.round(f[0]) + "," + Math.round(f[1]) + "," + Math.round(f[2]) + "," +
      (+(f[3] * (a === undefined ? 1 : a)).toFixed(3)) + ")";
  }
  /* Zwei Farben mischen (u = 0: a, u = 1: b) */
  function mische(a, b, u) {
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
  }

  /* Wiederholbarer Zufall (gleiche Saat → gleiches Bild, z. B. Sternenhimmel) */
  function zufall(saat) {
    var x = saat >>> 0 || 1;
    return function () {
      x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0;
      return x / 4294967296;
    };
  }

  /* -----------------------------------------------------------------------
     Schnittstelle für die Modell-Dateien (js/modelle/*.js)
     ----------------------------------------------------------------------- */
  var MODELLE = {};
  window.Interaktiv = {
    NS: NS,
    G: G,
    wenigBewegung: wenigBewegung,
    s: s,
    h: h,
    zahl: zahl,
    begrenze: begrenze,
    schoenerSchritt: schoenerSchritt,
    txt: txt,
    txtIndex: txtIndex,
    pfeil: pfeil,
    linienzug: linienzug,
    zeichenflaeche: zeichenflaeche,
    regler: regler,
    knopf: knopf,
    werteLeiste: werteLeiste,
    abspieler: abspieler,
    schleife: schleife,
    zeitDiagramm: zeitDiagramm,
    saeulen: saeulen,
    bahnMitTeilung: bahnMitTeilung,
    maennchen: maennchen,
    geruest: geruest,
    ziel: ziel,
    laenge: laenge,
    tausender: tausender,
    auswahl: auswahl,
    markiere: markiere,
    aufKreis: aufKreis,
    hoch10: hoch10,
    neueNr: neueNr,
    leinwand: leinwand,
    farbe: farbe,
    rgba: rgba,
    mische: mische,
    zufall: zufall,
    /* Modell anmelden: I.modell("wurf", wurf) */
    modell: function (name, baue) { MODELLE[name] = baue; }
  };

  /* -----------------------------------------------------------------------
     Bildunterschrift kürzen (Wunsch des Betreibers 2026-12-23: weniger Text
     auf einmal). Sichtbar bleibt nur der erste Satz, der Rest steckt in
     .ia-lang und kommt erst mit dem Knopf „Erklärung zeigen“. Der Text in
     der HTML-Datei bleibt, wie er ist; ohne JavaScript steht er ganz da.
     ----------------------------------------------------------------------- */
  var ABKUERZUNG = /(^|[\s(„])(z|B|d|h|u|a|o|s|v|ca|bzw|vgl|ggf|sog|Nr|Abb|Gl|evtl|usw|inkl|max|min|engl|lat|\d+)$/;

  /* Sucht das Ende des ersten Satzes. Es zählt nur Text, der direkt in der
     figcaption steht (nicht in <strong>, Formeln usw.), und nur außerhalb
     von $…$ und Klammern. Zurück: { knoten, stelle } oder null. */
  function erstesSatzende(cap) {
    var davor = "", muster = /[.!?][“”"»)]*\s+(?=[A-ZÄÖÜ„$(]|$)/g;
    for (var i = 0; i < cap.childNodes.length; i++) {
      var k = cap.childNodes[i];
      if (k.nodeType === 3) {
        var text = k.nodeValue, m;
        muster.lastIndex = 0;
        while ((m = muster.exec(text))) {
          var bisher = davor + text.slice(0, m.index);
          var inFormel = (bisher.split("$").length - 1) % 2 === 1;
          var inKlammer = bisher.split("(").length > bisher.split(")").length;
          if (inFormel || inKlammer || ABKUERZUNG.test(bisher)) continue;
          /* Satzende am Ende des Textstücks zählt nur, wenn danach ein
             Element (z. B. <strong>) mit großem Anfangsbuchstaben folgt */
          if (m.index + m[0].length === text.length &&
              !(k.nextSibling && k.nextSibling.nodeType === 1 && /^[A-ZÄÖÜ„]/.test(k.nextSibling.textContent))) continue;
          return { knoten: k, stelle: m.index + m[0].length, kurz: bisher };
        }
      }
      davor += k.textContent;
    }
    return null;
  }

  function kuerzeUnterschrift(fig) {
    var cap = fig.querySelector("figcaption");
    if (!cap || cap.querySelector(".ia-lang")) return;
    var ende = erstesSatzende(cap);
    if (!ende) return;
    var woerter = function (t) { return t.replace(/\s+/g, " ").trim().split(" ").length; };
    /* kurze Unterschriften bleiben ganz stehen */
    if (woerter(cap.textContent) - woerter(ende.kurz) < 12) return;

    var bereich = document.createRange();
    bereich.setStart(ende.knoten, ende.stelle);
    bereich.setEndAfter(cap.lastChild);
    var lang = h("span", "ia-lang");
    lang.id = "ia-lang-" + neueNr();
    lang.appendChild(bereich.extractContents());
    lang.hidden = true;

    var mehr = h("button", "ia-mehr", "Erklärung zeigen");
    mehr.type = "button";
    mehr.setAttribute("aria-controls", lang.id);
    mehr.setAttribute("aria-expanded", "false");
    mehr.addEventListener("click", function () {
      lang.hidden = !lang.hidden;
      mehr.setAttribute("aria-expanded", lang.hidden ? "false" : "true");
      mehr.textContent = lang.hidden ? "Erklärung zeigen" : "Erklärung ausblenden";
    });
    /* Reihenfolge: kurzer Satz, langer Text, Knopf. So steht der Knopf
       auch im aufgeklappten Zustand am Ende und der Text liest sich am Stück. */
    cap.append(document.createTextNode(" "), lang, document.createTextNode(" "), mehr);
  }

  /* -----------------------------------------------------------------------
     Modell mit Einstellungen teilen (Nr. 28, 2026-12-24)
     Knopf „Einstellungen teilen“: Der Link trägt den Stand aller Regler und
     gewählten Knöpfe, zum Beispiel
       kepler.html?stand=keplerbahn~27~0.85~k010#modell-keplerbahn
     (Name des Modells, Regler der Reihe nach, k = Knöpfe mit aria-pressed,
     1 = gewählt). Beim Öffnen werden Regler und Knöpfe so bedient, als täte
     es der Besucher; die Modelle selbst brauchen dafür nichts zu wissen.
     Ohne Knopf bleiben Modelle mit Ziehgriffen (.griff), denn deren Lage
     steht in keinem Regler. Passt ein alter Link nach einem Umbau nicht mehr
     (andere Zahl von Reglern oder Knöpfen), startet das Modell normal.
     ----------------------------------------------------------------------- */
  function bedienteile(fig) {
    return {
      regler: Array.prototype.slice.call(fig.querySelectorAll("input[type='range']")),
      knoepfe: Array.prototype.slice.call(fig.querySelectorAll("button[aria-pressed]"))
    };
  }
  function gedrueckt(k) { return k.getAttribute("aria-pressed") === "true"; }
  function stand(fig) {
    var b = bedienteile(fig);
    return [fig.getAttribute("data-modell")].concat(b.regler.map(function (r) { return r.value; }),
      "k" + b.knoepfe.map(function (k) { return gedrueckt(k) ? "1" : "0"; }).join("")).join("~");
  }
  function stelleEin(fig, text) {
    var teile = text.split("~"), bits = (teile.pop() || "").slice(1), werte = teile.slice(1);
    var b = bedienteile(fig);
    if (b.regler.length !== werte.length || b.knoepfe.length !== bits.length) return;
    /* Knöpfe können Regler verstellen und umgekehrt, darum bis zu viermal */
    for (var runde = 0; runde < 4 && stand(fig) !== text; runde++) {
      ["1", "0"].forEach(function (soll) {
        bedienteile(fig).knoepfe.forEach(function (k, i) {
          if (bits.charAt(i) === soll && gedrueckt(k) !== (soll === "1")) k.click();
        });
      });
      bedienteile(fig).regler.forEach(function (r, i) {
        if (!isFinite(+werte[i]) || r.value === werte[i]) return;
        r.value = werte[i];
        r.dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
  }
  function teilbar(fig) {
    var b = bedienteile(fig), leiste = fig.querySelector(".ia-knoepfe");
    if (!leiste || !(b.regler.length || b.knoepfe.length) || fig.querySelector(".griff")) return;
    var k = knopf(leiste, "Einstellungen teilen", "ia-teilen", function () {
      window.Seite.teile(document.title, "?stand=" + stand(fig) + "#" + fig.id);
    });
    k.title = "Link kopieren oder verschicken, der das Modell genau so öffnet";
    var fund = /[?&]stand=([\w.~-]+)/.exec(location.search);
    if (fund && fund[1].split("~")[0] === fig.getAttribute("data-modell") &&
        decodeURIComponent(location.hash) === "#" + fig.id) stelleEin(fig, fund[1]);
  }

  /* -----------------------------------------------------------------------
     Handy: Bild bleibt beim Reglerziehen oben stehen (Nr. 33, 2026-12-24)
     Die Regler liegen am Handy so weit unter dem Bild, dass man nicht sah,
     was sie bewirken. Das CSS (.ia-haftet, position: sticky) hält das Bild
     unter Kopfzeile und Reitern fest, bis das Modell zu Ende ist. Nur bei
     schmalem Fenster, nur mit Reglern und nur, wenn darunter noch
     MIN_PLATZ für einen Regler samt Beschriftung frei bleibt.
     ----------------------------------------------------------------------- */
  var MIN_PLATZ = 220;
  function hefteBildAn(fig) {
    var bild = fig.querySelector(":scope > .ia-buehne");
    if (!bild || !fig.querySelector(".ia-bedienung input[type='range']") || !window.matchMedia) return;
    var schmal = matchMedia("(max-width: 52rem)");
    function pruefe() {
      if (!schmal.matches) { fig.classList.remove("ia-haftet"); return; }
      if (!bild.offsetHeight) return;                 // Reiter gerade zu
      var kopf = document.querySelector(".seitenkopf"), reiter = document.querySelector(".tab-leiste");
      var oben = kopf ? kopf.offsetHeight : 0;
      if (reiter && reiter.offsetHeight && reiter.parentNode.contains(fig)) {
        oben = (parseFloat(getComputedStyle(reiter).top) || oben) + reiter.offsetHeight;
      }
      fig.style.setProperty("--ia-oben", Math.round(oben) + "px");
      fig.classList.toggle("ia-haftet", document.documentElement.clientHeight - oben - bild.offsetHeight >= MIN_PLATZ);
    }
    window.addEventListener("resize", pruefe);
    if ("ResizeObserver" in window) new ResizeObserver(pruefe).observe(bild);
    pruefe();
  }

  /* -----------------------------------------------------------------------
     Start: alle Hüllen mit bekanntem Modell aufbauen
     ----------------------------------------------------------------------- */
  function baueFigur(fig) {
    var baue = MODELLE[fig.getAttribute("data-modell")];
    if (!baue || fig.classList.contains("bereit")) return false;
    fig.classList.add("bereit");
    baue(fig);
    kuerzeUnterschrift(fig);
    hefteBildAn(fig);
    teilbar(fig);
    return true;
  }
  
  window.Interaktiv.baue = baueFigur;
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("figure.interaktiv[data-modell]").forEach(baueFigur);
  });
})();
