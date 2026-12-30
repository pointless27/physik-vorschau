/* =========================================================================
   FORMELSAMMLUNG (themen/formelsammlung.html), Neufassung 2026-12-23
   =========================================================================
   Baut die Formelsammlung aus js/formelsammlung-daten.js (FORMELSAMMLUNG,
   erzeugt von werkzeuge/formelsammlung.py aus den Kästen „Als Formel“
   und den Merkkästen der Themenseiten; Doppelte sind dort schon weg). Reihenfolge und Titel kommen aus js/daten.js; es
   erscheinen nur Online-Themen.

   Aufbau der Seite:
     Bereich (Zweig) > Fachgebiet > Kapitel > Thema > Zeilen
   Eine Zeile zeigt zuerst nur Namen und Formeln eines Merkkastens. Der
   Text dazu erscheint erst auf Wunsch: einzeln über den Knopf der Zeile
   oder für alle über den Schalter „Erklärungen zeigen“ (merkt sich die
   Wahl in localStorage „fs-erklaerungen“).

   Links die Liste der Fachgebiete (am Handy ein Auswahlfeld). Ein
   gewähltes Fachgebiet (Adresse #<fachgebiet-id>) blendet die übrigen
   aus, auch beim Drucken. Das Suchfeld filtert die Zeilen.
   Jede Themenkarte trägt die Symbolliste ihrer Seite als data-symbole,
   damit die Formel-Tooltips aus js/seite.js auch hier stimmen.
   Aussehen und Druckansicht: css/teile/werkzeuge.css.
   ========================================================================= */
(function () {
  "use strict";

  var KATEX = {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$",  right: "$",  display: false }
    ]
  };

  /* ---------- Suche: Wörter ----------
     Text ohne HTML und ohne Formeln, geschrieben wie in der Kopfsuche
     (klein, ä = ae). Die Formeln müssen heraus, sonst findet „ma“ jeden
     LaTeX-Befehl \mathrm. */
  function suchtext(html) {
    return " " + window.Seite.normiere(html.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ").replace(/<[^>]+>/g, " "));
  }

  /* ---------- Suche: Formeln (2026-12-24, Testbericht Nr. 8) ----------
     „F=ma“, „F = m·a“ und das LaTeX der Seite „\vec F = m\,\vec a“ sollen
     dasselbe sein. Dazu wird jede Formel in Zeichen zerlegt:
       zeichenVon("E = \\gamma mc^2")  →  ["e", "=", "γ", "m", "c2"]
     Pfeile, Abstände, Klammern, Bruchstriche und Malpunkte fallen weg, eine
     Hochzahl hängt an ihrem Buchstaben (c^2, c², c2 → „c2“). */
  var GRIECHISCH = {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", zeta: "ζ", eta: "η", theta: "θ",
    kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ",
    phi: "φ", chi: "χ", psi: "ψ", omega: "ω"
  };
  /* \varphi und \phi, \Delta und \delta: für die Suche dasselbe */
  function griechisch(name) { return GRIECHISCH[name.toLowerCase().replace(/^var/, "")]; }
  var FUNKTIONEN = "arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|cot|exp|ln|log|lim|max|min|det";

  /* Daran erkennt die Suche eine Formel (statt Wörtern) */
  var FORMELZEICHEN = /[=^²³·*\/√\u0370-\u03ff∂∇ℏħ]/;

  function zeichenVon(text) {
    /* normalize("NFKC"): ² → 2, ₀ → 0; davor bekommt eine Hochzahl ein ^ */
    text = text.replace(/[²³]/g, "^$&").normalize("NFKC").toLowerCase()
      .replace(/ℏ|ħ/g, " hbar ").replace(/ϕ/g, "φ").replace(/ϑ/g, "θ").replace(/ϵ/g, "ε").replace(/µ/g, "μ");
    var muster = new RegExp("hbar|" + FUNKTIONEN + "|" + Object.keys(GRIECHISCH).join("|") +
      "|[a-zα-ω∂∇]|\\d+(?:[.,]\\d+)?|[=|^]", "g");
    var liste = [];
    (text.match(muster) || []).forEach(function (z) {
      if (z === "^") return;
      var vorher = liste[liste.length - 1];
      /* Zahl direkt hinter einem Buchstaben: Hochzahl oder Index */
      if (/^\d/.test(z) && vorher && /^[a-zα-ω]$/.test(vorher)) liste[liste.length - 1] = vorher + z;
      else liste.push(GRIECHISCH[z] || z);
    });
    return liste;
  }

  /* LaTeX einer Formel → Liste von Gleichungen, jede eine Liste ihrer
     Seiten: „F = \dot p = ma“ → [[["f"], ["p"], ["m", "a"]]].
     mitIndex false lässt Tiefgestelltes weg, damit „E=mc²“ auch E_0 trifft. */
  function gleichungenVon(tex, mitIndex) {
    tex = tex.replace(/\\(begin|end)\{[^}]*\}/g, " ");
    if (!mitIndex) {
      tex = tex.replace(/_\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-zA-Z]+\s*\{[^{}]*\}|\\[a-zA-Z]+|[^\\{])/g, " ");
    }
    tex = tex
      .replace(/\\\\(?!\s*&\s*=)|\\q?quad|,\s/g, " | ")          /* Zeilenwechsel und Lücken trennen Gleichungen */
      .replace(/\\(text|operatorname)\s*\{([^}]*)\}/g, function (g, b, inhalt) { return /^[a-z]{1,3}$/i.test(inhalt) ? " " + inhalt + " " : " | "; })
      .replace(/\\([a-zA-Z]+)/g, function (g, name) {
        if (griechisch(name)) return " " + griechisch(name) + " ";
        if (name === "partial") return " ∂ ";
        if (name === "nabla") return " ∇ ";
        return name === "hbar" || new RegExp("^(" + FUNKTIONEN + ")$").test(name) ? " " + name + " " : " ";
      })
      .replace(/\{,\}/g, ".").replace(/\^\s*\{\s*(\d+)\s*\}/g, "^$1");
    return teile(zeichenVon(tex));
  }

  /* Zeichenliste an | in Gleichungen und an = in Seiten schneiden */
  function teile(zeichen) {
    var gleichungen = [[[]]];
    zeichen.forEach(function (z) {
      var g = gleichungen[gleichungen.length - 1];
      if (z === "|") gleichungen.push([[]]);
      else if (z === "=") g.push([]);
      else g[g.length - 1].push(z);
    });
    return gleichungen;
  }

  /* Steckt jedes Zeichen von a auch in b (Reihenfolge egal, R·I = I·R)? */
  function enthaelt(b, a) {
    var rest = b.slice();
    return a.every(function (z) {
      var i = rest.indexOf(z);
      if (i < 0) return false;
      rest.splice(i, 1);
      return true;
    });
  }

  /* Passt die Anfrage (Seiten einer Gleichung) zu einer Formel? Jede
     eingetippte Seite muss in einer eigenen Seite der Formel stecken, und
     mindestens eine davon muss genau gleich sein. So findet „E=mc²“ auch
     E = γmc², aber „F=ma“ nicht jede Formel mit F, m und a. */
  function passtFormel(gleichungen, seiten) {
    return gleichungen.some(function (g) {
      var frei = g.slice(), genau = false;
      return seiten.every(function (s) {
        var i = -1;
        frei.forEach(function (x, nr) {
          if (enthaelt(x, s) && (i < 0 || x.length < frei[i].length)) i = nr;
        });
        if (i < 0) return false;
        if (frei[i].length === s.length) genau = true;
        frei.splice(i, 1);
        return true;
      }) && genau;
    });
  }

  function baue(wurzel) {
    var S = window.Seite, el = S.el;
    var D = window.FORMELSAMMLUNG || {};
    var alleOffen = false;
    try { alleOffen = localStorage.getItem("fs-erklaerungen") === "1"; } catch (e) {}

    /* ---------- Formeln setzen (KaTeX) und Tooltips anbringen ---------- */
    function setze(knoten) {
      if (!window.renderMathInElement) return;
      renderMathInElement(knoten, KATEX);
      if (S.markiereSymbole) S.markiereSymbole(knoten);
      passeAn(knoten);
    }

    /* ---------- zu breite Formeln verkleinern (2026-12-23) ----------
       Keine Schiebebalken: Ist eine Formel breiter als ihr Platz, bekommt
       nur sie eine kleinere Schrift, gerade so, dass sie passt (höchstens
       bis zur halben Größe). scrollWidth ist die Breite des Inhalts,
       clientWidth der Platz. Ein paar Pixel Überstand sind normal (KaTeX
       misst Wurzeln etwas zu breit) und bleiben unberührt. */
    function passeAn(knoten) {
      var liste = knoten.querySelectorAll(".fs-formel, .fs-text .katex-display");
      Array.prototype.forEach.call(liste, function (f) {
        f.style.fontSize = "";
        var platz = f.clientWidth;
        if (!platz) return;                    /* gerade ausgeblendet */
        var breite = f.scrollWidth;
        if (breite <= platz + 6) return;
        f.style.fontSize = Math.max(0.5, Math.floor(platz / breite * 97) / 100) + "em";
      });
    }

    /* ---------- eine Zeile: Name, Formeln, Text auf Wunsch ---------- */
    var zeilen = [];
    var laufendeNr = 0;
    function baueZeile(k, thema) {
      var z = el("div", "fs-zeile" + (k.formeln && k.formeln.length ? "" : " fs-ohne-formel"));
      var kopf = el("p", "fs-kopf");
      if (k.art) kopf.append(el("span", "fs-art", k.art));
      if (k.name) kopf.append(el("span", "fs-name", k.name));
      z.append(kopf);

      /* kurze Gleichungen aus dem Fließtext stehen nebeneinander */
      var formeln = el("div", "fs-formeln" + (k.aus_text ? " fs-reihe" : ""));
      (k.formeln || []).forEach(function (f) {
        /* als Text einsetzen; KaTeX macht daraus später die Formel */
        formeln.append(el("div", "fs-formel", "$$" + f + "$$"));
      });
      if (!formeln.childNodes.length) formeln.append(el("span", "fs-hinweis", "Merksatz ohne Formel"));
      z.append(formeln);

      var text = el("div", "fs-text");
      text.id = "fs-text-" + (++laufendeNr);
      text.hidden = true;
      z.append(text);

      var knopf = el("button", "fs-auf");
      knopf.type = "button";
      knopf.setAttribute("aria-expanded", "false");
      knopf.setAttribute("aria-controls", text.id);
      knopf.append(el("span", "fs-auf-text", "Erklärung"));
      knopf.insertAdjacentHTML("beforeend",
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
      z.append(knopf);

      var zeile = {
        knoten: z, text: text, knopf: knopf, daten: k, offen: false, gefuellt: false,
        such: suchtext(thema.titel + " " + k.art + " " + k.name + " " + k.abschnitt + " " + k.html),
        gleichungen: null   /* zerlegte Formeln, erst beim ersten Suchen */
      };
      knopf.addEventListener("click", function () { oeffne(zeile, !zeile.offen); });
      zeilen.push(zeile);
      return zeile;
    }

    /* Text einer Zeile zeigen oder verbergen. Der Text wird erst beim
       ersten Öffnen eingesetzt und gesetzt (spart beim Laden viel Zeit). */
    function oeffne(zeile, auf) {
      zeile.offen = auf;
      zeile.knoten.classList.toggle("fs-offen", auf);
      zeile.knopf.setAttribute("aria-expanded", String(auf));
      zeile.text.hidden = !auf;
      if (zeile.gefuellt) passeAn(zeile.knoten);
      if (auf && !zeile.gefuellt) {
        zeile.gefuellt = true;
        zeile.text.innerHTML = zeile.daten.html;
        setze(zeile.text);
      }
    }

    /* ---------- Fachgebiete in der Reihenfolge der Bereiche ---------- */
    var zweigNr = {};
    SITE.zweige.forEach(function (z, i) { zweigNr[z.id] = i; });
    var gebiete = SITE.fachgebiete.map(function (g, i) { return { g: g, i: i }; })
      .sort(function (a, b) { return (zweigNr[a.g.zweig] - zweigNr[b.g.zweig]) || (a.i - b.i); })
      .map(function (x) { return x.g; });

    var bloecke = [], summe = 0, themenZahl = 0;
    gebiete.forEach(function (g) {
      /* Kapitel mit ihren Online-Themen, die Merkkästen haben */
      var kapitel = [];
      g.kapitel.forEach(function (k) {
        var themen = k.themen.filter(function (t) { return t.status === "online" && D[t.id]; });
        if (themen.length) kapitel.push({ name: k.name, themen: themen });
      });
      if (!kapitel.length) return;

      var block = el("section", "fs-gebiet");
      block.id = "fs-" + g.id;   /* nicht die bloße id: sonst springt der Browser bei #<id> an der Leiste vorbei */
      var h2 = el("h2", "fs-gebiet-titel");
      h2.append(S.iconElement(g.id), el("span", null, g.name));
      block.append(h2);

      var eigene = [], zahl = 0, karten = [];
      kapitel.forEach(function (kap) {
        var teil = el("div", "fs-kapitel");
        if (kapitel.length > 1 && kap.name) teil.append(el("h3", "fs-kapitel-titel", kap.name));
        kap.themen.forEach(function (t) {
          var eintrag = D[t.id];
          var karte = el("article", "fs-thema");
          karte.setAttribute("data-symbole", JSON.stringify(eintrag.symbole || {}));
          var kopf = el("h4", "fs-thema-titel");
          /* Reiter mit der Herleitung: der des ersten Merkkastens (die
             Grundformeln, k.grund, stehen immer in Verstehen) */
          var mk = eintrag.kaesten.filter(function (k) { return !k.grund; })[0];
          var tab = mk ? mk.tab : "";
          var a = el("a", null, t.titel);
          a.href = S.ROOT + t.datei + (tab && tab !== "verstehen" ? "#" + tab : "");
          a.title = "Zur Themenseite mit Herleitung";
          a.insertAdjacentHTML("beforeend",
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
          kopf.append(a);
          karte.append(kopf);
          var meine = [];
          eintrag.kaesten.forEach(function (k) {
            var zeile = baueZeile(k, t);
            karte.append(zeile.knoten);
            meine.push(zeile);
            eigene.push(zeile);
            zahl += Math.max(1, (k.formeln || []).length);
          });
          karten.push({ id: t.id, knoten: karte, zeilen: meine });
          teil.append(karte);
        });
        teil.__karten = karten.slice(karten.length - kap.themen.length);
        block.append(teil);
      });
      wurzel.append(block);
      bloecke.push({ g: g, block: block, zahl: zahl, zeilen: eigene, karten: karten, gesetzt: false });
      summe += zahl;
      themenZahl += karten.length;
    });

    
    function setzeBlock(b) {
      if (b.gesetzt || !window.renderMathInElement) return;
      b.gesetzt = true;
      setze(b.block);
      if (alleOffen) b.zeilen.forEach(function (z) { oeffne(z, true); });
    }

    /* ---------- Auswahl des Fachgebiets, Suche, Schalter ---------- */
    var gewaehlt = "", suchwort = "";
    var navKnoepfe = [];
    var auswahlFeld = document.getElementById("fs-auswahl");
    var leer = document.getElementById("fs-leer");
    var trefferText = document.getElementById("fs-treffer");
    var druckTitel = document.getElementById("fs-druck-titel");

    function gleichungenDerZeile(z) {
      if (!z.gleichungen) {
        z.gleichungen = [];
        (z.daten.formeln || []).forEach(function (f) {
          z.gleichungen = z.gleichungen.concat(gleichungenVon(f, false), gleichungenVon(f, true));
        });
      }
      return z.gleichungen;
    }

    /* Aus der Anfrage wird eine Prüfung „passt diese Zeile?“.
       Mit = sucht sie Gleichungen, mit ² · * / oder griechischen Buchstaben
       einen Ausdruck, sonst Wörter. null: nichts eingetippt, alles passt. */
    function pruefungFuer(anfrage) {
      anfrage = anfrage.trim();
      if (!anfrage || anfrage === "=") return null;
      if (FORMELZEICHEN.test(anfrage)) {
        var seiten = teile(zeichenVon(anfrage))[0].filter(function (s) { return s.length; });
        if (!seiten.length) return function () { return false; };
        if (seiten.length === 1 && anfrage.indexOf("=") < 0) return function (z) { return stecktIn(z, seiten[0]); };
        /* noch halb getippt („E=“): Gleichungen, bei denen genau das auf einer Seite steht */
        if (seiten.length === 1) return function (z) {
          return gleichungenDerZeile(z).some(function (g) {
            return g.length > 1 && g.some(function (x) { return x.join(" ") === seiten[0].join(" "); });
          });
        };
        /* Die Frequenz heißt in der Quantenphysik ν: „E=hf“ meint E = hν */
        var mitNy = seiten.map(function (s) { return s.map(function (x) { return x === "f" ? "ν" : x; }); });
        var planck = seiten.some(function (s) { return s.indexOf("h") >= 0 && s.indexOf("f") >= 0; });
        return function (z) {
          var g = gleichungenDerZeile(z);
          return passtFormel(g, seiten) || (planck && passtFormel(g, mitNy));
        };
      }
      var worte = S.normiere(anfrage).split(" ").filter(Boolean);
      if (!worte.length) return function () { return false; };   /* nur Satzzeichen */
      return function (z) {
        return worte.every(function (w) {
          /* kurze Wörter nur am Wortanfang, dafür auch in den Formeln („sin“, „ma“) */
          if (w.length > 3) return z.such.indexOf(w) >= 0;
          return z.such.indexOf(" " + w) >= 0 || stecktIn(z, zeichenVon(w));
        });
      };
    }

    /* Steht der Ausdruck ohne Lücke in einer Formel der Zeile? */
    function stecktIn(z, zeichen) {
      var gesucht = " " + zeichen.join(" ") + " ";
      return gleichungenDerZeile(z).some(function (g) {
        return g.some(function (seite) { return (" " + seite.join(" ") + " ").indexOf(gesucht) >= 0; });
      });
    }

    /* Ohne direkten Treffer hilft die Themensuche aus dem Kopf der Seite:
       Sie kennt Stichwörter („Zentripetalkraft“ → Kreisbewegung) und
       Tippfehler. Liefert die besten Themen, höchstens drei. */
    function themenZumWort(anfrage) {
      var ergebnis = S.sucheThemen(anfrage);
      if (ergebnis.nur || ergebnis.liste.schwach) return [];
      return ergebnis.liste.map(function (t) { return t.thema.id; }).filter(function (id) {
        return bloecke.some(function (b) {
          return (!gewaehlt || b.g.id === gewaehlt) && b.karten.some(function (k) { return k.id === id; });
        });
      }).slice(0, 3);
    }

    function aktualisiere() {
      var prueft = pruefungFuer(suchwort);
      var ersatz = [];
      function passtZeile(z) { return !prueft || prueft(z); }
      var direkt = !prueft || bloecke.some(function (b) {
        return (!gewaehlt || b.g.id === gewaehlt) && b.zeilen.some(passtZeile);
      });
      if (!direkt && !FORMELZEICHEN.test(suchwort)) ersatz = themenZumWort(suchwort);
      var sichtbar = 0;
      bloecke.forEach(function (b) {
        var imGebiet = 0;
        if (!gewaehlt || b.g.id === gewaehlt) {
          b.karten.forEach(function (karte) {
            var inKarte = 0;
            karte.zeilen.forEach(function (z) {
              var passt = direkt ? passtZeile(z) : ersatz.indexOf(karte.id) >= 0;
              z.knoten.hidden = !passt;
              if (passt) inKarte++;
            });
            karte.knoten.hidden = !inKarte;
            imGebiet += inKarte;
          });
          /* Kapitel-Überschrift ohne sichtbares Thema ausblenden */
          Array.prototype.forEach.call(b.block.querySelectorAll(".fs-kapitel"), function (teil) {
            teil.hidden = !teil.__karten.some(function (k) { return !k.knoten.hidden; });
          });
        }
        b.block.hidden = !imGebiet;
        sichtbar += imGebiet;
      });
      /* Zeilen, die eben wieder sichtbar wurden, neu einpassen */
      bloecke.forEach(function (b) { if (b.gesetzt && !b.block.hidden) passeAn(b.block); });
      if (leer) leer.hidden = sichtbar > 0;
      if (trefferText) {
        trefferText.textContent = !prueft || !sichtbar ? ""
          : direkt ? sichtbar + " Treffer" + " für „" + suchwort.trim() + "“"
          : "Kein Eintrag heißt „" + suchwort.trim() + "“. " +
            (ersatz.length === 1 ? "Dieses Thema passt dazu:" : "Diese Themen passen dazu:");
      }
      navKnoepfe.forEach(function (k) { k.setAttribute("aria-pressed", String(k.__id === gewaehlt)); });
      if (auswahlFeld) auswahlFeld.value = gewaehlt;
      if (druckTitel) {
        var name = "alle Fachgebiete";
        bloecke.forEach(function (b) { if (b.g.id === gewaehlt) name = b.g.name; });
        druckTitel.textContent = "Formelsammlung: " + name;
      }
    }

    function waehle(id, ohneSprung) {
      if (!bloecke.some(function (b) { return b.g.id === id; })) id = "";
      gewaehlt = id;
      aktualisiere();
      try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch (e) {}
      /* nach oben an den Anfang der Liste, falls man weiter unten war */
      if (!ohneSprung && wurzel.getBoundingClientRect().top < 0) {
        var rahmen = document.getElementById("fs-rahmen") || wurzel;
        window.scrollTo(0, rahmen.getBoundingClientRect().top + window.pageYOffset - 80);
      }
    }

    /* Liste links: Bereiche als kleine Überschriften, darunter Fachgebiete */
    var nav = document.getElementById("fs-nav");
    function navKnopf(text, id, n) {
      var b = el("button", "fs-nav-knopf");
      b.type = "button";
      b.append(el("span", null, text), el("span", "fs-zahl", String(n)));
      b.addEventListener("click", function () { waehle(id); });
      b.__id = id;
      navKnoepfe.push(b);
      return b;
    }
    if (nav) nav.append(navKnopf("Alle Fachgebiete", "", summe));
    if (auswahlFeld) {
      var alle = el("option", null, "Alle Fachgebiete (" + summe + ")");
      alle.value = "";
      auswahlFeld.append(alle);
    }
    SITE.zweige.forEach(function (z) {
      var meine = bloecke.filter(function (b) { return b.g.zweig === z.id; });
      if (!meine.length) return;
      var gruppe = null;
      if (nav) nav.append(el("p", "fs-nav-bereich", z.name));
      if (auswahlFeld) {
        gruppe = document.createElement("optgroup");
        gruppe.label = z.name;
        auswahlFeld.append(gruppe);
      }
      meine.forEach(function (b) {
        if (nav) nav.append(navKnopf(b.g.name, b.g.id, b.zahl));
        if (gruppe) {
          var o = el("option", null, b.g.name + " (" + b.zahl + ")");
          o.value = b.g.id;
          gruppe.append(o);
        }
      });
    });
    if (auswahlFeld) auswahlFeld.addEventListener("change", function () { waehle(auswahlFeld.value); });

    var suche = document.getElementById("fs-suche");
    if (suche) {
      suche.addEventListener("input", function () {
        suchwort = suche.value;
        aktualisiere();
      });
      /* Suchwörter der Kopfsuche erst laden, wenn jemand hier suchen will */
      suche.addEventListener("focus", function () {
        S.ladeSuchIndex(function () { if (suchwort) aktualisiere(); });
      });
    }

    var schalter = document.getElementById("fs-erklaerungen");
    if (schalter) {
      schalter.checked = alleOffen;
      schalter.addEventListener("change", function () {
        alleOffen = schalter.checked;
        try { localStorage.setItem("fs-erklaerungen", alleOffen ? "1" : "0"); } catch (e) {}
        /* nur schon gesetzte Fachgebiete sofort umstellen, die übrigen
           folgen in setzeBlock(), sobald sie in Sicht kommen */
        bloecke.forEach(function (b) {
          if (b.gesetzt) b.zeilen.forEach(function (z) { oeffne(z, alleOffen); });
        });
      });
    }

    /* Neu einpassen, wenn sich die Breiten ändern: Fensterbreite (auch
       Handy gedreht) und Schriften, die erst nach dem ersten Messen fertig
       geladen sind (mit der Ersatzschrift sind Formeln anders breit). */
    function allesEinpassen() {
      bloecke.forEach(function (b) { if (b.gesetzt && !b.block.hidden) passeAn(b.block); });
    }
    var warte = null;
    window.addEventListener("resize", function () {
      clearTimeout(warte);
      warte = setTimeout(allesEinpassen, 200);
    });
    window.addEventListener("load", allesEinpassen);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(allesEinpassen);

    var druck = document.getElementById("fs-drucken");
    if (druck) druck.addEventListener("click", function () { window.print(); });

    var info = document.getElementById("fs-anzahl");
    if (info) info.textContent = summe + " Formeln und Merksätze aus " + themenZahl + " Themen";

    waehle(decodeURIComponent((location.hash || "").slice(1)), true);
    /* Adresse von Hand oder über einen Link geändert */
    window.addEventListener("hashchange", function () {
      waehle(decodeURIComponent((location.hash || "").slice(1)), true);
    });

    if ("IntersectionObserver" in window) {
      var naehe = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (!e.isIntersecting) return;
          naehe.unobserve(e.target);
          bloecke.forEach(function (b) { if (b.block === e.target) setzeBlock(b); });
        });
      }, { rootMargin: "1000px 0px" });   /* 1000 px Vorsprung beim Scrollen */
      bloecke.forEach(function (b) { naehe.observe(b.block); });
    } else {
      bloecke.forEach(setzeBlock);
    }
    /* Auf Papier muss alles fertig sein, was gewählt ist */
    window.addEventListener("beforeprint", function () {
      bloecke.forEach(function (b) { if (!b.block.hidden) setzeBlock(b); });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var wurzel = document.getElementById("formelsammlung");
    if (wurzel && window.SITE && window.Seite) baue(wurzel);
  });
})();
