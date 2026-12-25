/* =========================================================================
   TISCH-BAUSTEINE: gemeinsames Gerüst der 2D-Labore im Interaktiven Universum
   =========================================================================
   Für Modelle, die ohne three.js auskommen und nur über Knöpfe und Regler
   bedient werden (Klang-Labor, Teilchenkasten). Weil man auf dem Bild nicht
   zieht, brauchen sie keine Handy-Sperre: Wischen rollt einfach die Seite.

   Aufbau, den Tisch.baue(buehne) erzeugt:
     .tisch-rahmen
       .uni-buehne.tisch-buehne      das Bild (Canvas) mit Tafel oben links
       .tisch-leiste                 Tafeln mit Knöpfen und Reglern darunter

   Rückgabe T:
     T.canvas, T.ctx       Zeichenfläche (2D)
     T.b, T.h              Größe in CSS-Pixeln (wird bei jeder Größenänderung
                           neu gesetzt, danach ruft der Baustein T.beiGroesse)
     T.ruhig               true, wenn der Besucher wenig Bewegung wünscht
     T.farbe("blau")       Farbwert der CSS-Variablen --uni-blau
     T.titel(t), T.zeile(t)  die zwei Textzeilen der Tafel im Bild
     T.tafel(titel)        neue Tafel in der Leiste (gibt das Element zurück)
     T.regel(tafel, name, min, max, schritt, wert, format, beiAenderung)
     T.wahl(tafel, [{id, name}], beiWahl)   Reihe von Wahlknöpfen
     T.knopf(tafel, text, beiKlick)
     T.schalter(tafel, text, an, beiKlick)
     T.schleife(fn)        ruft fn(dt, zeit) für jedes Bild, solange das
                           Modell zu sehen ist; T.beiPause(fn) meldet, wenn
                           es aus dem Bild rollt oder der Tab verdeckt wird
   Aussehen: css/teile/universum.css, Abschnitt „Tisch-Labore“.
   ========================================================================= */
(function () {
  "use strict";

  function zahl(x, stellen) { return x.toFixed(stellen || 0).replace(".", ","); }

  function baue(buehne) {
    var el = window.Seite.el;
    var leinwand = buehne.querySelector(".uni-leinwand");
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return null;
    leinwand.append(canvas);
    buehne.classList.add("uni-bereit", "tisch-buehne");

    var T = { canvas: canvas, ctx: ctx, b: 0, h: 0, dpr: 1, zahl: zahl, beiGroesse: null };
    T.ruhig = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

    var stil = getComputedStyle(document.documentElement);
    T.farbe = function (n) { return stil.getPropertyValue("--uni-" + n).trim(); };

    /* Rahmen um Bühne und Leiste */
    var rahmen = el("div", "tisch-rahmen");
    buehne.parentNode.insertBefore(rahmen, buehne);
    var leiste = el("div", "tisch-leiste");
    rahmen.append(buehne, leiste);
    T.rahmen = rahmen;
    T.leiste = leiste;

    /* Tafel im Bild: eine Überschrift, ein Satz */
    var info = el("div", "tisch-info");
    var titel = el("p", "tisch-titel"), zeile = el("p", "tisch-zeile");
    info.append(titel, zeile);
    info.setAttribute("aria-live", "polite");
    buehne.append(info);
    T.titel = function (t) { if (titel.textContent !== t) titel.textContent = t; };
    T.zeile = function (t) { if (zeile.textContent !== t) zeile.textContent = t; };

    T.tafel = function (titelText, klasse) {
      var t = el("div", "tisch-tafel" + (klasse ? " " + klasse : ""));
      if (titelText) t.append(el("p", "spiel-tafel-titel", titelText));
      leiste.append(t);
      return t;
    };

    T.regel = function (tafel, name, min, max, schritt, wert, format, beiAenderung) {
      var box = el("div", "qlab-regel");
      var kopf = el("label", "qlab-regel-kopf");
      var anzeige = el("b", "", format(wert));
      kopf.append(el("span", "", name), anzeige);
      var r = el("input", "loch-regler");
      r.type = "range"; r.min = min; r.max = max; r.step = schritt; r.value = wert;
      r.setAttribute("aria-label", name);
      r.addEventListener("input", function () {
        anzeige.textContent = format(+r.value);
        beiAenderung(+r.value);
      });
      box.append(kopf, r);
      tafel.append(box);
      return {
        box: box, eingabe: r,
        /* Wert von außen setzen, ohne beiAenderung auszulösen */
        setze: function (v) { r.value = v; anzeige.textContent = format(+r.value); },
        wert: function () { return +r.value; }
      };
    };

    T.wahl = function (tafel, liste, beiWahl) {
      var reihe = el("div", "uni-wahl tisch-wahl");
      var knoepfe = liste.map(function (x) {
        var b = el("button", "uni-wahl-knopf", x.name);
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () { setze(x.id); beiWahl(x.id); });
        reihe.append(b);
        return b;
      });
      function setze(id) {
        knoepfe.forEach(function (b, i) { b.setAttribute("aria-pressed", String(liste[i].id === id)); });
      }
      tafel.append(reihe);
      return { reihe: reihe, setze: setze, knoepfe: knoepfe };
    };

    T.knopf = function (tafel, text, beiKlick) {
      var b = el("button", "uni-wahl-knopf tisch-knopf", text);
      b.type = "button";
      b.addEventListener("click", function () { beiKlick(b); });
      tafel.append(b);
      return b;
    };

    T.schalter = function (tafel, text, an, beiKlick) {
      var b = el("button", "uni-schalter");
      b.type = "button";
      b.setAttribute("aria-pressed", String(!!an));
      b.append(el("span", "uni-schalter-text", text), el("span", "uni-schalter-bahn"));
      b.addEventListener("click", function () {
        var neu = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(neu));
        beiKlick(neu);
      });
      b.setze = function (a) { b.setAttribute("aria-pressed", String(!!a)); };
      tafel.append(b);
      return b;
    };

    /* Größe: Canvas in Gerätepixeln (höchstens doppelt), gezeichnet wird in CSS-Pixeln */
    function messe() {
      var r = leinwand.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      T.dpr = Math.min(window.devicePixelRatio || 1, 2);
      T.b = r.width; T.h = r.height;
      canvas.width = Math.round(r.width * T.dpr);
      canvas.height = Math.round(r.height * T.dpr);
      ctx.setTransform(T.dpr, 0, 0, T.dpr, 0, 0);
      if (T.beiGroesse) T.beiGroesse();
    }
    T.messe = messe;
    if (window.ResizeObserver) new ResizeObserver(messe).observe(leinwand);
    else window.addEventListener("resize", messe);
    messe();

    /* Bildschleife: nur rechnen, wenn das Modell zu sehen ist */
    var sichtbar = true, pauseFn = null;
    T.beiPause = function (fn) { pauseFn = fn; };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        sichtbar = e[e.length - 1].isIntersecting;
        if (!sichtbar && pauseFn) pauseFn();
      }).observe(buehne);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && pauseFn) pauseFn();
    });
    T.schleife = function (fn) {
      var letzte = 0;
      function bild(jetzt) {
        requestAnimationFrame(bild);
        if (!sichtbar || document.hidden || T.b < 2) { letzte = jetzt; return; }
        var dt = letzte ? Math.min(0.05, (jetzt - letzte) / 1000) : 0.016;
        letzte = jetzt;
        fn(dt, jetzt / 1000);
      }
      requestAnimationFrame(bild);
    };
    return T;
  }

  window.Tisch = { baue: baue, zahl: zahl };
})();
