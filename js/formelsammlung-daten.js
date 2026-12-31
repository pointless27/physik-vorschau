/* ERZEUGT von werkzeuge/formelsammlung.py – nicht von Hand ändern.
   Formeln aus „Als Formel“ und den Merkkästen aller Themenseiten, für
   themen/formelsammlung.html (js/formelsammlung.js).
   Nach neuen/geänderten Themenseiten neu erzeugen:
     python -X utf8 werkzeuge/formelsammlung.py */
var FORMELSAMMLUNG = {
 "ableitung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0 + h) - f(x_0)}{h}"
    ],
    "grund": true,
    "html": "<p>Die Steigung der Sekante über\nein Stück der Breite $h$ geht für immer kleinere $h$ in die\nSteigung der Tangente über.</p>",
    "name": "Ableitung",
    "tab": "verstehen",
    "titel": "Ableitung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v(t) = \\frac{\\mathrm d s}{\\mathrm d t} = \\dot s(t)"
    ],
    "grund": true,
    "html": "<p>Die Ableitung des Wegs\nnach der Zeit. Physiker schreiben dafür gern einen Punkt über\ndas Symbol.</p>",
    "name": "Geschwindigkeit",
    "tab": "verstehen",
    "titel": "Geschwindigkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\bigl(f(g(x))\\bigr)' = f'\\bigl(g(x)\\bigr)\\cdot g'(x)"
    ],
    "grund": true,
    "html": "<p>Äußere Ableitung mal innere\nAbleitung.</p>",
    "name": "Kettenregel",
    "tab": "verstehen",
    "titel": "Kettenregel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{f(b) - f(a)}{b - a} = f'(\\xi) \\quad\\text{für ein}\\ \\xi \\in (a, b)"
    ],
    "grund": true,
    "html": "<p>Die mittlere Änderungsrate\nauf einem Intervall ist an mindestens einer Stelle die\nmomentane Änderungsrate.</p>",
    "name": "Mittelwertsatz",
    "tab": "verstehen",
    "titel": "Mittelwertsatz"
   },
   {
    "abschnitt": "Differenzierbarkeit",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} f'(x_0) &= \\lim_{x\\to x_0}\\frac{f(x) - f(x_0)}{x - x_0} \\\\ &= \\lim_{h\\to 0}\\frac{f(x_0 + h) - f(x_0)}{h} \\end{aligned}"
    ],
    "html": "<p>$f\\colon I \\to \\mathbb R$ (oder $\\mathbb C$) heißt\n<strong>differenzierbar in</strong> $x_0 \\in I$, wenn der Grenzwert\n$$ \\begin{aligned} f'(x_0) &= \\lim_{x\\to x_0}\\frac{f(x) - f(x_0)}{x - x_0} \\\\ &= \\lim_{h\\to 0}\\frac{f(x_0 + h) - f(x_0)}{h} \\end{aligned} $$\nexistiert. $f'(x_0)$ heißt <strong>Ableitung</strong>, der Bruch\n<strong>Differenzenquotient</strong>. Ist $f$ in jedem Punkt von\n$I$ differenzierbar, heißt $f$ differenzierbar und\n$f'\\colon I \\to \\mathbb R$ (oder $\\mathbb C$) die Ableitungsfunktion.</p>",
    "name": "Differenzierbarkeit",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Differenzierbarkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $f$ in $x_0$ differenzierbar, so ist $f$ in $x_0$ stetig.\nDie Umkehrung ist falsch.</p>",
    "name": "Differenzierbarkeit",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Die Ableitung als beste lineare Näherung",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(x) = f(x_0) + a\\,(x - x_0) + r(x) \\\\ \\text{mit}\\quad \\lim_{x\\to x_0}\\frac{r(x)}{|x - x_0|} = 0 . \\end{gathered}"
    ],
    "html": "<p>$f$ ist genau dann in $x_0$ differenzierbar mit\n$f'(x_0) = a$, wenn\n$$ \\begin{gathered} f(x) = f(x_0) + a\\,(x - x_0) + r(x) \\\\ \\text{mit}\\quad \\lim_{x\\to x_0}\\frac{r(x)}{|x - x_0|} = 0 . \\end{gathered} $$</p>",
    "name": "Linearisierung",
    "tab": "vertiefung",
    "titel": "Satz (Linearisierung)"
   },
   {
    "abschnitt": "Rechenregeln",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} (f + g)' = f' + g', \\quad (cf)' = cf', \\\\ (fg)' = f'g + fg', \\\\ \\Bigl(\\frac fg\\Bigr)' = \\frac{f'g - fg'}{g^2}\\ (g(x_0) \\ne 0) . \\end{gathered}"
    ],
    "html": "<p>Sind $f$ und $g$ in $x_0$ differenzierbar und $c$ eine\nKonstante, so gilt dort\n$$ \\begin{gathered} (f + g)' = f' + g', \\quad (cf)' = cf', \\\\ (fg)' = f'g + fg', \\\\ \\Bigl(\\frac fg\\Bigr)' = \\frac{f'g - fg'}{g^2}\\ (g(x_0) \\ne 0) . \\end{gathered} $$\n<strong>Kettenregel:</strong> Ist $g$ in $x_0$ und $f$ in\n$g(x_0)$ differenzierbar, so ist\n$(f\\circ g)'(x_0) = f'\\bigl(g(x_0)\\bigr)\\,g'(x_0)$.</p>",
    "name": "Rechenregeln",
    "tab": "vertiefung",
    "titel": "Rechenregeln"
   },
   {
    "abschnitt": "Umkehrfunktion, Logarithmus und Potenzen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'\\bigl(f^{-1}(y_0)\\bigr)} ."
    ],
    "html": "<p>Ist $f$ auf $I$ stetig und streng monoton, in $x_0$\ndifferenzierbar und $f'(x_0) \\ne 0$, so ist $f^{-1}$ in\n$y_0 = f(x_0)$ differenzierbar mit\n$$ (f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'\\bigl(f^{-1}(y_0)\\bigr)} . $$</p>",
    "name": "Ableitung der Umkehrfunktion",
    "tab": "vertiefung",
    "titel": "Ableitung der Umkehrfunktion"
   },
   {
    "abschnitt": "Extremstellen und Mittelwertsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "f'(x_0) = 0"
    ],
    "html": "<p>Hat $f$ auf einem <em>offenen</em> Intervall in $x_0$ ein lokales\nExtremum und ist dort differenzierbar, so gilt $f'(x_0) = 0$.</p>",
    "name": "Notwendige Bedingung",
    "tab": "vertiefung",
    "titel": "Notwendige Bedingung"
   },
   {
    "abschnitt": "Extremstellen und Mittelwertsatz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{f(b) - f(a)}{b - a} = f'(\\xi) ."
    ],
    "html": "<p>Ist $f\\colon [a, b] \\to \\mathbb R$ stetig und auf $(a, b)$\ndifferenzierbar, so gibt es ein $\\xi \\in (a, b)$ mit\n$$ \\frac{f(b) - f(a)}{b - a} = f'(\\xi) . $$\nSonderfall $f(a) = f(b)$: <strong>Satz von Rolle</strong>,\n$f'(\\xi) = 0$.</p>",
    "name": "Mittelwertsatz",
    "tab": "vertiefung",
    "titel": "Mittelwertsatz"
   },
   {
    "abschnitt": "Die Regel von de l'Hospital",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lim_{x\\to a}\\frac{f(x)}{g(x)} = L ."
    ],
    "html": "<p>Seien $f, g$ auf $(a, b)$ differenzierbar, $g' \\ne 0$, und gelte\nentweder $f(x) \\to 0$ und $g(x) \\to 0$ oder $|g(x)| \\to \\infty$\nfür $x \\to a$. Existiert\n$L = \\lim_{x\\to a}\\frac{f'(x)}{g'(x)}$ (auch $\\pm\\infty$), so ist\n$$ \\lim_{x\\to a}\\frac{f(x)}{g(x)} = L . $$\nDasselbe gilt für $x \\to b$ und für $a = -\\infty$ bzw.\n$b = \\infty$.</p>",
    "name": "Regel von de l'Hospital",
    "tab": "vertiefung",
    "titel": "Regel von de l'Hospital"
   },
   {
    "abschnitt": "Höhere Ableitungen",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Ableitung ist der Grenzwert des Differenzenquotienten,\ngleichwertig die Steigung der besten linearen Näherung;\ndifferenzierbar impliziert stetig. Summen-, Produkt-, Quotienten-\nund Kettenregel sowie die Umkehrregel liefern alle elementaren\nAbleitungen. An inneren Extremstellen ist $f' = 0$. Der\nMittelwertsatz verbindet $f'$ mit dem Verlauf von $f$\n(Monotonie, Konstanz, Abschätzungen) und begründet die Regel von\nde l'Hospital. Die Klassen $C^n$ sind echt ineinander\ngeschachtelt.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Zusammenfassung"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "C": "Klasse der stetig differenzierbaren Funktionen",
   "F": "Kraft",
   "I": "Intervall",
   "L": "Schranke für |f′| bzw. Grenzwert des Quotienten der Ableitungen",
   "N": "Zahl der noch nicht zerfallenen Kerne",
   "N_0": "Anfangszahl der Kerne",
   "P": "Leistung",
   "P′": "Ableitung der Leistung P nach dem Widerstand R",
   "R": "Lastwiderstand",
   "R_i": "Innenwiderstand",
   "T": "Temperatur",
   "U_0": "Quellenspannung",
   "V": "potentielle Energie",
   "V_0": "Tiefe der Potentialmulde",
   "V′": "Ableitung von V (potentielle Energie)",
   "V′′": "zweite Ableitung von V (potentielle Energie)",
   "a": "linker Intervallrand bzw. Steigung der linearen Näherung bzw. Basis der Potenz",
   "b": "rechter Intervallrand",
   "c": "Konstante",
   "e": "Eulersche Zahl 2,718…",
   "f": "Funktion",
   "f′": "Ableitung von f (Funktion)",
   "f′′": "zweite Ableitung von f (Funktion)",
   "g": "zweite Funktion bzw. Fallbeschleunigung",
   "g′": "Ableitung von g (zweite Funktion)",
   "h": "kleine Schrittweite",
   "h′": "Ableitung von h (dritte Funktion)",
   "k": "Summationsindex bzw. ganze Zahl bzw. Federkonstante bzw. Hilfsgröße im Beweis der Umkehrregel",
   "m": "Masse bzw. Steigung einer Tangente",
   "n": "natürliche Zahl (Exponent)",
   "r": "Restfehler der linearen Näherung",
   "r_0": "Gleichgewichtsabstand",
   "s": "zurückgelegter Weg",
   "s′": "Ableitung des Wegs s nach der Zeit, also die Geschwindigkeit",
   "t": "Zeit",
   "t_0": "betrachteter Zeitpunkt",
   "v": "Geschwindigkeit",
   "w′": "Ableitung von w (Hilfsfunktion u¹² − u⁶)",
   "x": "Stelle bzw. Ort",
   "x_0": "betrachtete Stelle",
   "y": "Stelle im Bildbereich bzw. zweite Stelle im Intervall",
   "y_0": "Bild der Stelle x₀",
   "α": "reeller Exponent",
   "θ": "Argument der komplexen Zahl f(x) − f(y)",
   "ν": "Frequenz",
   "ξ": "Zwischenstelle aus dem Mittelwertsatz",
   "π": "Kreiszahl 3,14…",
   "τ": "Zeitkonstante bzw. Zeitpunkt",
   "ω": "Kreisfrequenz"
  }
 },
 "algebraische-strukturen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} (a \\circ b) \\circ c = a \\circ (b \\circ c) \\\\ e \\circ a = a, \\qquad a^{-1} \\circ a = e \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Klammern sind gleichgültig,\ndas neutrale Element $e$ ändert nichts, und zu jedem $a$ gibt\nes ein Inverses $a^{-1}$, das es aufhebt.</p>",
    "name": "Gruppenaxiome",
    "tab": "verstehen",
    "titel": "Gruppenaxiome"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(a \\circ b)^{-1} = b^{-1} \\circ a^{-1}"
    ],
    "grund": true,
    "html": "<p>Wer zwei Schritte\nrückgängig macht, hebt den letzten zuerst auf.</p>",
    "name": "Socken-Schuh-Regel",
    "tab": "verstehen",
    "titel": "Socken-Schuh-Regel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm e^{x + y} = \\mathrm e^{x}\\,\\mathrm e^{y}"
    ],
    "grund": true,
    "html": "<p>Die\nExponentialfunktion macht aus der Addition reeller Zahlen die\nMultiplikation positiver Zahlen, der Logarithmus übersetzt\nzurück.</p>",
    "name": "Ein Homomorphismus",
    "tab": "verstehen",
    "titel": "Ein Homomorphismus"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p(t) = a\\,(t - \\lambda_1)(t - \\lambda_2)\\cdots(t - \\lambda_n)"
    ],
    "grund": true,
    "html": "<p>Jedes Polynom\nvom Grad $n$ mit komplexen Koeffizienten hat genau $n$\nNullstellen $\\lambda_k$ in $\\mathbb C$, wenn man mehrfache\nmehrfach zählt.</p>",
    "name": "Fundamentalsatz der Algebra",
    "tab": "verstehen",
    "titel": "Fundamentalsatz der Algebra"
   },
   {
    "abschnitt": "Äquivalenzrelationen und Restklassen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "[x] = \\{y \\in X \\mid y \\sim x\\}"
    ],
    "html": "<p>Eine Relation $\\sim$ auf $X$ heißt\n<strong>Äquivalenzrelation</strong>, wenn für alle\n$x, y, z \\in X$ gilt:</p>\n<ol>\n<li>$x \\sim x$ (reflexiv),</li>\n<li>$x \\sim y \\Rightarrow y \\sim x$ (symmetrisch),</li>\n<li>$x \\sim y$ und $y \\sim z \\Rightarrow x \\sim z$ (transitiv).</li>\n</ol>\n<p>Die <strong>Äquivalenzklasse</strong> von $x$ ist\n$[x] = \\{y \\in X \\mid y \\sim x\\}$, die Menge aller Klassen heißt\n$X/{\\sim}$.</p>",
    "name": "Äquivalenzrelation",
    "tab": "vertiefung",
    "titel": "Definition (Äquivalenzrelation)"
   },
   {
    "abschnitt": "Äquivalenzrelationen und Restklassen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Für $x, y \\in X$ sind äquivalent: $x \\sim y$, $[x] = [y]$ und\n$[x] \\cap [y] \\ne \\emptyset$. Insbesondere zerfällt $X$ in\npaarweise disjunkte Klassen, und jedes Element liegt in genau\neiner.</p>",
    "name": "Klassen zerlegen die Menge",
    "tab": "vertiefung",
    "titel": "Satz (Klassen zerlegen die Menge)"
   },
   {
    "abschnitt": "Gruppen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)",
     "e \\cdot a = a \\cdot e = a",
     "a \\cdot b = b \\cdot a = e",
     "a \\cdot b = b \\cdot a"
    ],
    "html": "<p>Eine <strong>Gruppe</strong> $(G, \\cdot)$ ist eine Menge $G$ mit\neiner Verknüpfung $G \\times G \\to G$, $(a, b) \\mapsto a \\cdot b$,\nsodass gilt:</p>\n<ol>\n<li>$(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$ für alle $a, b, c$ (assoziativ),</li>\n<li>es gibt ein $e \\in G$ mit $e \\cdot a = a \\cdot e = a$ für alle $a$ (neutrales Element),</li>\n<li>zu jedem $a$ gibt es ein $b$ mit $a \\cdot b = b \\cdot a = e$ (inverses Element).</li>\n</ol>\n<p>Gilt außerdem $a \\cdot b = b \\cdot a$ für alle $a, b$, heißt die\nGruppe <strong>abelsch</strong>. Die Anzahl $|G|$ der Elemente\nheißt <strong>Ordnung</strong> der Gruppe.</p>",
    "name": "Gruppe",
    "tab": "vertiefung",
    "titel": "Definition (Gruppe)"
   },
   {
    "abschnitt": "Untergruppen und der Satz von Lagrange",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "H \\ne \\emptyset \\quad\\text{und}\\quad a, b \\in H \\;\\Rightarrow\\; a\\,b^{-1} \\in H ."
    ],
    "html": "<p>Eine Teilmenge $H \\subset G$ heißt <strong>Untergruppe</strong>,\nwenn sie $e$ enthält und mit $a, b$ auch $ab$ und $a^{-1}$\nenthält. Gleichwertig ist das\n<strong>Untergruppenkriterium</strong>:</p>\n$$ H \\ne \\emptyset \\quad\\text{und}\\quad a, b \\in H \\;\\Rightarrow\\; a\\,b^{-1} \\in H . $$\n<p>Ist $G$ endlich, genügt schon $H \\ne \\emptyset$ und\n$a, b \\in H \\Rightarrow ab \\in H$.</p>",
    "name": "Untergruppe",
    "tab": "vertiefung",
    "titel": "Definition und Satz (Untergruppe)"
   },
   {
    "abschnitt": "Untergruppen und der Satz von Lagrange",
    "art": "",
    "aus_text": true,
    "formeln": [
     "a^{|G|} = e"
    ],
    "html": "<p>Ist $G$ endlich und $H$ eine Untergruppe, so teilt $|H|$ die\nGruppenordnung $|G|$. Insbesondere teilt die Ordnung jedes\nElements, die kleinste Zahl $k \\ge 1$ mit $a^k = e$, die Zahl\n$|G|$, und es gilt $a^{|G|} = e$.</p>",
    "name": "Satz von Lagrange",
    "tab": "vertiefung",
    "titel": "Satz von Lagrange"
   },
   {
    "abschnitt": "Homomorphismen",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "f(a \\cdot b) = f(a) \\cdot f(b) \\qquad \\text{für alle } a, b \\in G ."
    ],
    "html": "<p>Eine Abbildung $f\\colon G \\to H$ zwischen Gruppen heißt\n<strong>Homomorphismus</strong>, wenn\n$$ f(a \\cdot b) = f(a) \\cdot f(b) \\qquad \\text{für alle } a, b \\in G . $$\nEin bijektiver Homomorphismus heißt\n<strong>Isomorphismus</strong>; gibt es einen, so heißen $G$ und\n$H$ isomorph, $G \\cong H$. Der <strong>Kern</strong> ist\n$\\ker f = \\{a \\in G \\mid f(a) = e_H\\}$.</p>",
    "name": "Homomorphismus",
    "tab": "vertiefung",
    "titel": "Definition (Homomorphismus)"
   },
   {
    "abschnitt": "Ringe",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "a(b + c) = ab + ac",
     "(a + b)c = ac + bc",
     "ab = ba = 1"
    ],
    "html": "<p>Ein <strong>Ring</strong> $(R, +, \\cdot)$ ist eine Menge mit zwei\nVerknüpfungen, sodass $(R, +)$ eine abelsche Gruppe ist (neutrales\nElement $0$), die Multiplikation assoziativ ist und ein\nEinselement $1$ hat, und die Distributivgesetze\n$a(b + c) = ab + ac$ und $(a + b)c = ac + bc$ gelten. Ist\n$ab = ba$ für alle $a, b$, heißt der Ring\n<strong>kommutativ</strong>. Ein $a$ mit einem $b$, für das\n$ab = ba = 1$ gilt, heißt <strong>Einheit</strong>; die Einheiten\nbilden die Gruppe $R^\\times$.</p>",
    "name": "Ring",
    "tab": "vertiefung",
    "titel": "Definition (Ring)"
   },
   {
    "abschnitt": "Körper und endliche Körper",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "K^\\times = K \\setminus \\{0\\}"
    ],
    "html": "<p>Ein <strong>Körper</strong> ist ein kommutativer Ring mit\n$1 \\ne 0$, in dem jedes Element $a \\ne 0$ eine Einheit ist:\n$K^\\times = K \\setminus \\{0\\}$.</p>",
    "name": "Körper",
    "tab": "vertiefung",
    "titel": "Definition (Körper)"
   },
   {
    "abschnitt": "Körper und endliche Körper",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\mathbb F_p = \\mathbb Z/p\\mathbb Z"
    ],
    "html": "<p>$\\mathbb Z/m\\mathbb Z$ ist genau dann ein Körper, wenn $m$ eine\nPrimzahl ist. Man schreibt dann $\\mathbb F_p = \\mathbb Z/p\\mathbb Z$.</p>",
    "name": "Endliche Körper",
    "tab": "vertiefung",
    "titel": "Satz (endliche Körper)"
   },
   {
    "abschnitt": "Polynomringe",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "f = q\\,g + r, \\qquad \\deg r \\lt \\deg g ."
    ],
    "html": "<p>Zu $f, g \\in K[t]$ mit $g \\ne 0$ gibt es eindeutig bestimmte\n$q, r \\in K[t]$ mit\n$$ f = q\\,g + r, \\qquad \\deg r \\lt \\deg g . $$</p>",
    "name": "Division mit Rest",
    "tab": "vertiefung",
    "titel": "Satz (Division mit Rest)"
   },
   {
    "abschnitt": "Polynomringe",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f = a\\,(t - \\lambda_1)\\cdots(t - \\lambda_n) ."
    ],
    "html": "<p>Jedes $f \\in \\mathbb C[t]$ vom Grad $n \\ge 1$ hat eine Nullstelle\nin $\\mathbb C$ und zerfällt daher in Linearfaktoren:\n$$ f = a\\,(t - \\lambda_1)\\cdots(t - \\lambda_n) . $$\nHat $f$ reelle Koeffizienten, so ist mit $\\lambda$ auch\n$\\bar\\lambda$ eine Nullstelle derselben Vielfachheit, und $f$\nzerfällt über $\\mathbb R$ in lineare Faktoren und quadratische\nFaktoren ohne reelle Nullstelle.</p>",
    "name": "Fundamentalsatz der Algebra und reelle Zerlegung",
    "tab": "vertiefung",
    "titel": "Fundamentalsatz der Algebra und reelle Zerlegung"
   },
   {
    "abschnitt": "Polynomringe",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Gruppe: assoziativ, neutrales Element, Inverse. Ring: abelsche\nGruppe bezüglich $+$ und eine assoziative, distributive\nMultiplikation mit Eins. Körper: kommutativer Ring mit $1 \\ne 0$, in dem jedes\nElement außer $0$ invertierbar ist. $\\mathbb Z/m\\mathbb Z$ ist für\njedes $m$ ein Ring und genau für Primzahlen ein Körper.\nHomomorphismen erhalten die Struktur, ihr Kern misst den\nInformationsverlust. In einer endlichen Gruppe teilt die Ordnung\njeder Untergruppe die Gruppenordnung.</p>",
    "name": "Polynomringe",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Vektorpotential bzw. Operator",
   "B": "magnetische Flussdichte bzw. Operator",
   "E": "elektrisches Feld bzw. identische Operation",
   "G": "Gruppe",
   "H": "Untergruppe bzw. zweite Gruppe (Zielgruppe)",
   "K": "Körper",
   "M_n": "Ring der n×n-Matrizen",
   "N": "Matrix mit N² = 0",
   "P": "Paritätsoperation",
   "R": "Relation bzw. Ring",
   "S_3": "symmetrische Gruppe der Permutationen von drei Elementen",
   "S_n": "symmetrische Gruppe: alle Permutationen von n Elementen",
   "T": "Zeitumkehr",
   "X": "Menge",
   "a": "Gruppenelement bzw. Zahl bzw. Leitkoeffizient",
   "a_0": "Koeffizient von t⁰",
   "a_1": "Koeffizient von t¹",
   "a_i": "Koeffizient von tⁱ",
   "a_j": "Koeffizient von tʲ",
   "a_n": "Leitkoeffizient",
   "a′": "anderer Vertreter derselben Restklasse",
   "b": "Gruppenelement bzw. Zahl",
   "b_k": "Koeffizient des zweiten Polynoms",
   "b_m": "Leitkoeffizient des Teilers",
   "b′": "zweites Inverses zu a bzw. anderer Vertreter derselben Restklasse",
   "c": "Gruppenelement bzw. Ringelement",
   "d": "Drehung des Dreiecks um 120°",
   "e": "neutrales Element der Gruppe",
   "e_H": "neutrales Element der Gruppe H",
   "e′": "zweites Element, das ebenfalls neutral sein soll",
   "f": "Abbildung bzw. Polynom",
   "g": "Polynom (Teiler)",
   "h": "Element der Untergruppe H",
   "i": "Index",
   "j": "Index",
   "k": "ganze Zahl bzw. Index bzw. Ordnung eines Elements",
   "l": "ganze Zahl",
   "m": "Modul (es wird modulo m gerechnet) bzw. Masse bzw. Grad von g",
   "n": "Anzahl bzw. Grad des Polynoms",
   "p": "Primzahl bzw. Polynom bzw. Impuls",
   "q": "Quotient der Polynomdivision",
   "q′": "Quotient einer zweiten Zerlegung",
   "r": "Anzahl der Nebenklassen bzw. Rest der Polynomdivision",
   "r′": "Rest einer zweiten Zerlegung",
   "s": "zweite Zeitspanne",
   "s_1": "Spiegelung an der Achse durch Platz 1",
   "s_2": "Spiegelung an der Achse durch Platz 2",
   "s_3": "Spiegelung an der Achse durch Platz 3",
   "s_k": "Spiegelung an der Achse durch Platz k",
   "t": "Variable des Polynoms bzw. Zeit",
   "u": "ganze Zahl (Bézout)",
   "v": "ganze Zahl (Bézout)",
   "x": "Element einer Menge bzw. Ort",
   "y": "Element einer Menge",
   "z": "Element einer Menge bzw. komplexe Zahl",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Phase bzw. Hückel-Parameter",
   "γ": "Abklingkonstante der Dämpfung",
   "λ": "Nullstelle eines Polynoms",
   "λ_1": "erste Nullstelle",
   "λ_2": "zweite Nullstelle",
   "λ_k": "k-te Nullstelle",
   "λ_n": "n-te Nullstelle",
   "μ": "nichtreelle Nullstelle",
   "π": "Kreiszahl 3,14…",
   "σ": "Permutation",
   "τ": "Vertauschung zweier Elemente",
   "τ′": "zweite Vertauschung",
   "φ": "Drehwinkel",
   "χ": "Homomorphismus in die Kreisgruppe (Charakter) bzw. Eichfunktion",
   "ψ": "quantenmechanischer Zustand",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung",
   "ϕ": "elektrisches Potential",
   "◌̄": "komplex konjugiert"
  }
 },
 "alkaliatome": {
  "kaesten": [
   {
    "abschnitt": "Der Quantendefekt",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E_{nl} = -\\frac{hcR}{(n - \\delta_l)^2} = -\\frac{hcR}{n^{*2}} , \\\\ hcR = 13{,}605\\,\\mathrm{eV} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} E_{nl} = -\\frac{hcR}{(n - \\delta_l)^2} = -\\frac{hcR}{n^{*2}} , \\\\ hcR = 13{,}605\\,\\mathrm{eV} . \\end{gathered} $$\n<p>Der Quantendefekt $\\delta_l$ hängt stark von $l$ und kaum von $n$ ab. Er ist groß für s-Zustände, die tief in den Rumpf\neindringen, und fast null für f-Zustände, bei Lithium und Natrium auch für d-Zustände.</p>",
    "name": "Energien des Leuchtelektrons",
    "tab": "vertiefung",
    "titel": "Energien des Leuchtelektrons"
   },
   {
    "abschnitt": "Alkaliatome in der Forschung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "E = -hcR/(n - \\delta_l)^2"
    ],
    "html": "<p>Ein Alkaliatom ist ein Leuchtelektron um einen kugelsymmetrischen Rumpf. Das Potential geht von $-Ze^2/4\\pi\\varepsilon_0 r$ innen in\n$-e^2/4\\pi\\varepsilon_0 r$ außen über. Elektronen mit kleinem $l$ dringen in den Rumpf ein und sind stärker gebunden, die $l$-Entartung ist\naufgehoben. Die Energien folgen $E = -hcR/(n - \\delta_l)^2$ mit fast $n$-unabhängigem Quantendefekt. Daraus folgen die Serien des\nSpektrums, die kleine Ionisierungsenergie und die Reihenfolge 4s vor 3d.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Überblick"
   }
  ],
  "symbole": {
   "C_l": "von n unabhängige Form der Radialfunktion nahe am Kern",
   "E": "Energie",
   "E_n": "Energie des Niveaus mit Hauptquantenzahl n",
   "E_nl": "Energie des Niveaus n, l",
   "F": "elektrische Feldstärke",
   "H": "Hamiltonoperator bzw. Parameter des Modellpotentials",
   "K_l": "Konstante der Energieabsenkung",
   "N": "Zahl der Elektronen",
   "R": "Rydberg-Konstante",
   "R_nl": "Radialfunktion des Zustands n, l",
   "R_∞": "Rydberg-Konstante für unendlich schweren Kern",
   "V": "potentielle Energie",
   "W": "Ionisierungsenergie",
   "Z": "Kernladungszahl",
   "Z_eff": "effektive Kernladung",
   "Z_eff,K": "effektive Kernladung für Kalium",
   "Z_eff,Li": "effektive Kernladung für Lithium",
   "Z_eff,Na": "effektive Kernladung für Natrium",
   "a_0": "Bohrscher Radius",
   "c": "Lichtgeschwindigkeit",
   "d": "Parameter des Modellpotentials (Abschirmlänge)",
   "e": "Elementarladung bzw. Eulersche Zahl",
   "h": "Plancksches Wirkungsquantum",
   "i": "Nummer des Elektrons",
   "j": "Nummer des Elektrons bzw. Gesamtdrehimpuls-Quantenzahl",
   "l": "Bahndrehimpuls-Quantenzahl",
   "m": "magnetische Quantenzahl",
   "m_e": "Elektronenmasse",
   "m_s": "Spin-Quantenzahl in z-Richtung",
   "n": "Hauptquantenzahl (mit Stern: effektive Hauptquantenzahl)",
   "p": "Impuls",
   "r": "Abstand vom Kern",
   "r_i": "Ort des i-ten Elektrons",
   "u": "radiale Funktion r·R(r)",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "δ": "Quantendefekt",
   "δ_0": "Quantendefekt für große n",
   "δ_2": "Korrekturkoeffizient des Quantendefekts",
   "δ_l": "Quantendefekt zur Bahndrehimpuls-Quantenzahl l",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ψ": "Wellenfunktion",
   "◌̂": "als Operator"
  }
 },
 "anharmonisch": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta L = \\alpha_L L\\,\\Delta T"
    ],
    "grund": true,
    "html": "<p>Ein Stab der Länge $L$ wird bei Erwärmung um $\\Delta\nT$ um $\\Delta L$ länger. Der Ausdehnungskoeffizient $\\alpha_L$ ist für jeden Stoff\nverschieden und wäre ohne die ungleichen Federn null.</p>",
    "name": "Wärmeausdehnung",
    "tab": "verstehen",
    "titel": "Wärmeausdehnung"
   },
   {
    "abschnitt": "Grüneisen-Parameter und Zustandsgleichung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\alpha_V = \\frac1V\\left(\\frac{\\partial V}{\\partial T}\\right)_p = \\frac{\\gamma\\,C_V}{B\\,V}, \\qquad \\alpha_V = 3\\alpha_L"
    ],
    "html": "<p>$$ \\alpha_V = \\frac1V\\left(\\frac{\\partial V}{\\partial T}\\right)_p = \\frac{\\gamma\\,C_V}{B\\,V}, \\qquad \\alpha_V = 3\\alpha_L $$</p>\n<p>Die Wärmeausdehnung folgt der Wärmekapazität: konstant bei hohen Temperaturen, proportional zu $T^3$ bei tiefen.</p>",
    "name": "Grüneisen-Beziehung",
    "tab": "vertiefung",
    "titel": "Grüneisen-Beziehung"
   },
   {
    "abschnitt": "Wärmeleitung durch Phononen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Lambda = \\frac13\\,c\\,v\\,l, \\qquad \\frac1l = \\frac1{l_\\text{U}} + \\frac1{l_\\text{D}} + \\frac1d"
    ],
    "html": "<p>$$ \\Lambda = \\frac13\\,c\\,v\\,l, \\qquad \\frac1l = \\frac1{l_\\text{U}} + \\frac1{l_\\text{D}} + \\frac1d $$</p>\n<p>$c$: Wärmekapazität pro Volumen, $v$: Schallgeschwindigkeit, $l$: mittlere freie Weglänge der Phononen. Unabhängige Streuprozesse\n(Umklapp, Defekte, Oberfläche der Probe mit Durchmesser $d$) addieren ihre Streuraten.</p>",
    "name": "Wärmeleitfähigkeit des Phononengases",
    "tab": "vertiefung",
    "titel": "Wärmeleitfähigkeit des Phononengases"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "B": "Kompressionsmodul",
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "C_p": "Wärmekapazität bei konstantem Druck",
   "D": "Tiefe des Morse-Potentials (Bindungsenergie)",
   "F": "freie Energie des Kristalls",
   "G": "reziproker Gittervektor",
   "L": "Länge bzw. Dicke",
   "P": "Wärmeleistung",
   "R": "allgemeine Gaskonstante",
   "T": "Temperatur",
   "U": "Schwingungsenergie des Gitters; in Formeln mit x das Potential der Bindung",
   "V": "Volumen",
   "V_0": "Volumen ohne Schwingungsdruck",
   "V_m": "Molvolumen",
   "a": "Gitterkonstante",
   "b": "Zahlenfaktor im Exponenten (etwa 2)",
   "c": "Wärmekapazität pro Volumen",
   "d": "Durchmesser der Probe",
   "e": "Eulersche Zahl",
   "f": "Federkonstante der Bindung",
   "g": "Koeffizient des kubischen Glieds",
   "j": "Wärmestromdichte bzw. Nummer des Phononenzweigs",
   "k": "Wellenvektor eines Phonons",
   "k_1": "Wellenvektor des ersten Phonons",
   "k_2": "Wellenvektor des zweiten Phonons",
   "k_3": "Wellenvektor des entstehenden Phonons",
   "k_B": "Boltzmann-Konstante",
   "k_D": "Radius der Debye-Kugel",
   "l": "mittlere freie Weglänge der Phononen",
   "l_D": "freie Weglänge durch Streuung an Defekten",
   "l_U": "freie Weglänge durch Umklapp-Prozesse",
   "n": "Atomdichte bzw. Phononenzahl",
   "p": "Druck",
   "r": "Abstand zweier Atome",
   "r_0": "Gleichgewichtsabstand",
   "v": "Schallgeschwindigkeit",
   "v_D": "Debye-Geschwindigkeit",
   "x": "Abweichung des Abstands von der Ruhelage",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Ausdehnungskoeffizient",
   "α_L": "linearer Ausdehnungskoeffizient",
   "α_V": "Volumen-Ausdehnungskoeffizient",
   "β": "Breitenparameter des Morse-Potentials",
   "γ": "Grüneisen-Parameter",
   "δ": "kleine Änderung",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ω": "Kreisfrequenz",
   "ω_1": "Kreisfrequenz des ersten Phonons",
   "ω_2": "Kreisfrequenz des zweiten Phonons",
   "ω_3": "Kreisfrequenz des entstehenden Phonons",
   "ω_D": "Debye-Kreisfrequenz",
   "ω_k,j": "Kreisfrequenz der Mode mit Wellenvektor k im Zweig j"
  }
 },
 "arbeit-leistung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "W = \\vec{F} \\cdot \\Delta\\vec{r} = F\\,\\Delta r\\,\\cos\\theta"
    ],
    "grund": true,
    "html": "<p>Die Arbeit $W$ ist Kraft mal Weg $\\Delta r$, gewichtet mit dem Kosinus des Winkels $\\theta$ zwischen Kraft und Weg. Steht die Kraft senkrecht zum Weg ($\\theta = 90°$), ist die Arbeit null.</p>",
    "name": "Arbeit bei konstanter Kraft",
    "tab": "verstehen",
    "titel": "Arbeit bei konstanter Kraft"
   },
   {
    "abschnitt": "Wegunabhängige Arbeit und konservative Kraftfelder",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} W = \\int_{\\vec{r}_1}^{\\vec{r}_2} \\vec{F} \\cdot \\mathrm{d}\\vec{r} \\;\\; \\\\ (\\text{konstante Kraft: } W = F\\,\\Delta r \\cos\\theta), \\\\ P = \\frac{\\mathrm{d}W}{\\mathrm{d}t} = \\vec{F} \\cdot \\vec{v} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} W = \\int_{\\vec{r}_1}^{\\vec{r}_2} \\vec{F} \\cdot \\mathrm{d}\\vec{r} \\;\\; \\\\ (\\text{konstante Kraft: } W = F\\,\\Delta r \\cos\\theta), \\\\ P = \\frac{\\mathrm{d}W}{\\mathrm{d}t} = \\vec{F} \\cdot \\vec{v} \\end{gathered} $$\n<p>Konservatives Feld: Arbeit wegunabhängig ⇔\n$\\oint \\vec{F} \\cdot \\mathrm{d}\\vec{r} = 0$.</p>",
    "name": "Wegunabhängige Arbeit und konservative Kraftfelder",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "E_pot": "potentielle Energie",
   "F": "Kraft",
   "F_1": "erstes Kraftfeld",
   "F_2": "zweites Kraftfeld (mit Wirbel)",
   "F_max": "größte übertragbare Antriebskraft",
   "F_x": "x-Komponente der Kraft",
   "F_y": "y-Komponente der Kraft",
   "F_z": "z-Komponente der Kraft",
   "P": "Leistung",
   "W": "Arbeit",
   "W_1": "Arbeit im ersten Teilstück",
   "W_2": "Arbeit im zweiten Teilstück",
   "W_G": "Arbeit der Gewichtskraft",
   "W_I": "Arbeit entlang Weg I",
   "W_II": "Arbeit entlang Weg II",
   "W_a": "Arbeit entlang Weg a",
   "W_b": "Arbeit entlang Weg b",
   "W_i": "Arbeit auf dem i-ten Wegstück",
   "c": "Konstante (Stärke des Kraftfelds)",
   "f": "Radialkomponente der Zentralkraft (positiv: abstoßend)",
   "g": "Fallbeschleunigung",
   "h": "Höhe",
   "i": "Nummer des Wegstücks",
   "k": "Federkonstante",
   "m": "Masse",
   "r": "Ortsvektor",
   "r_(a)": "Ort auf Weg a",
   "r_(b)": "Ort auf Weg b",
   "r_1": "Anfangspunkt des Wegs (Ortsvektor)",
   "r_2": "Endpunkt des Wegs (Ortsvektor)",
   "r_i": "Ort des i-ten Wegstücks",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "s": "Weg",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "x-Koordinate",
   "x_1": "x-Koordinate des Anfangspunkts",
   "x_2": "x-Koordinate des Endpunkts",
   "x_i": "Ort des i-ten Wegstücks",
   "y": "y-Koordinate",
   "z": "z-Koordinate (Höhe)",
   "z_1": "Anfangshöhe",
   "z_2": "Endhöhe",
   "θ": "Winkel zwischen Kraft und Weg",
   "μ_H": "Haftreibungszahl",
   "◌̄": "Mittelwert"
  }
 },
 "atome": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\langle x^2\\rangle = 2Dt \\\\ D = \\frac{k_\\mathrm{B}T}{6\\pi\\eta r} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Das mittlere Quadrat\n$\\langle x^2\\rangle$ der Verschiebung eines Körnchens wächst gleichmäßig mit der Zeit\n$t$. Wie schnell, sagt die Diffusionskonstante $D$: Sie steigt mit der Temperatur $T$\nund sinkt mit der Zähigkeit $\\eta$ der Flüssigkeit und dem Radius $r$ des Körnchens.\nWeil die Boltzmann-Konstante $k_\\mathrm{B}$ darin steckt, verrät die Messung die Zahl\nder Moleküle.</p>",
    "name": "Einstein-Relation der Brownschen Bewegung",
    "tab": "verstehen",
    "titel": "Einstein-Relation der Brownschen Bewegung"
   },
   {
    "abschnitt": "Kann man Atome sehen?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "N_\\mathrm{A} = R/k_\\mathrm{B} = 6{,}022\\cdot10^{23}\\,\\mathrm{mol^{-1}}",
     "N_\\mathrm{A} = n_Z M/(\\rho a^3)",
     "n\\lambda = 2d\\sin\\theta",
     "N = N_0\\mathrm{e}^{-n\\sigma x}",
     "\\Lambda = 1/(n\\sigma)"
    ],
    "html": "<p>$N_\\mathrm{A} = R/k_\\mathrm{B} = 6{,}022\\cdot10^{23}\\,\\mathrm{mol^{-1}}$ (seit 2019 exakt). Brownsche Bewegung:\n$\\langle x^2\\rangle = 2Dt$ mit $D = k_\\mathrm{B}T/(6\\pi\\eta r)$. Kristall: $N_\\mathrm{A} = n_Z M/(\\rho a^3)$ mit $a$ aus\n$n\\lambda = 2d\\sin\\theta$. Stöße: $N = N_0\\mathrm{e}^{-n\\sigma x}$, $\\Lambda = 1/(n\\sigma)$. Atomradien liegen bei\n$10^{-10}\\,\\mathrm{m}$, Atommassen zwischen $1\\,\\mathrm{u}$ und rund $240\\,\\mathrm{u}$ (natürliche Elemente).</p>",
    "name": "Kann man Atome sehen?",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche des Strahls",
   "D": "Diffusionskonstante",
   "E_B": "Bindungsenergie des Kerns",
   "F": "Kraft auf ein Teilchen",
   "L": "Länge der Flugstrecke",
   "M": "molare Masse",
   "N": "Teilchenzahl",
   "N_0": "Teilchenzahl am Anfang",
   "N_A": "Avogadro-Konstante",
   "R": "universelle Gaskonstante",
   "T": "absolute Temperatur",
   "V": "Volumen",
   "V_Atom": "Volumen pro Atom",
   "V_mol": "Molvolumen",
   "Z": "Zahl der Protonen (Ordnungszahl)",
   "a": "Gitterkonstante (Kantenlänge der Elementarzelle)",
   "b": "Kovolumen der Van-der-Waals-Gleichung",
   "c": "Lichtgeschwindigkeit",
   "d": "Abstand der Netzebenen",
   "e": "Eulersche Zahl bzw. Elementarladung",
   "g": "Fallbeschleunigung",
   "i": "Nummer eines Sprungs",
   "j_D": "Teilchenstromdichte durch Diffusion",
   "j_g": "Teilchenstromdichte durch die Schwerkraft",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse",
   "m_eff": "effektive Masse (Masse minus Auftrieb)",
   "m_u": "atomare Masseneinheit",
   "n": "Teilchenzahldichte bzw. Beugungsordnung",
   "n_0": "Teilchenzahldichte am Boden",
   "n_Z": "Zahl der Atome pro Elementarzelle",
   "p": "Druck",
   "r": "Radius",
   "r_1": "Radius des Strahlteilchens",
   "r_2": "Radius des Zielatoms",
   "s": "einzelner Sprung des Zufallswegs (+ℓ oder −ℓ)",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "Ort bzw. Weg",
   "z": "Höhe",
   "Λ": "mittlere freie Weglänge",
   "η": "Viskosität (Zähigkeit)",
   "θ": "Glanzwinkel (gegen die Netzebene gemessen)",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel (µm = Mikrometer)",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "ρ_Fl": "Dichte der Flüssigkeit",
   "σ": "Wirkungsquerschnitt",
   "τ": "Zeit zwischen zwei Sprüngen",
   "ℓ": "Länge eines Sprungs",
   "◌̄": "Mittelwert"
  }
 },
 "aufloesung": {
  "kaesten": [
   {
    "abschnitt": "Das Rayleigh-Kriterium",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sin\\theta_\\text{min} \\approx \\theta_\\text{min} = 1{,}22\\,\\frac{\\lambda}{D}"
    ],
    "html": "<p>$$ \\sin\\theta_\\text{min} \\approx \\theta_\\text{min} = 1{,}22\\,\\frac{\\lambda}{D} $$\nEr hängt nur von der Wellenlänge und vom Durchmesser der Öffnung ab, nicht von der Brennweite oder\nder Vergrößerung.</p>",
    "name": "Rayleigh-Kriterium (Fernrohr)",
    "tab": "vertiefung",
    "titel": "Rayleigh-Kriterium (Fernrohr)"
   },
   {
    "abschnitt": "Die Abbesche Sinusbedingung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta x\\; n \\sin\\theta = \\Delta x'\\; n'\\sin\\theta'"
    ],
    "html": "<p>$$ \\Delta x\\; n \\sin\\theta = \\Delta x'\\; n'\\sin\\theta' $$\nSie muss für alle Winkel innerhalb des Bündels gelten, damit sich alle Teilwellen eines\nObjektpunktes im selben Bildpunkt treffen. Gute Mikroskopobjektive sind so gebaut, dass sie erfüllt\nist.</p>",
    "name": "Abbesche Sinusbedingung",
    "tab": "vertiefung",
    "titel": "Abbesche Sinusbedingung"
   },
   {
    "abschnitt": "Die Auflösungsgrenze des Mikroskops",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta x_\\text{min} = \\frac{1{,}22\\,\\lambda_0}{2\\,n\\sin\\theta} = \\frac{0{,}61\\,\\lambda_0}{\\mathrm{NA}}, \\qquad \\mathrm{NA} = n\\sin\\theta"
    ],
    "html": "<p>$$ \\Delta x_\\text{min} = \\frac{1{,}22\\,\\lambda_0}{2\\,n\\sin\\theta} = \\frac{0{,}61\\,\\lambda_0}{\\mathrm{NA}}, \\qquad \\mathrm{NA} = n\\sin\\theta $$\nDie <strong>numerische Apertur</strong> NA enthält den halben Öffnungswinkel $\\theta$ des Objektivs\nund die Brechzahl $n$ zwischen Präparat und Frontlinse.</p>",
    "name": "Auflösungsgrenze nach Rayleigh (Mikroskop)",
    "tab": "vertiefung",
    "titel": "Auflösungsgrenze nach Rayleigh (Mikroskop)"
   },
   {
    "abschnitt": "Abbes Theorie: beleuchtete Objekte",
    "art": "",
    "aus_text": false,
    "formeln": [
     "d_\\text{min} = \\frac{\\lambda_0}{2\\,n\\sin\\theta} = \\frac{\\lambda_0}{2\\,\\mathrm{NA}}"
    ],
    "html": "<p>$$ d_\\text{min} = \\frac{\\lambda_0}{2\\,n\\sin\\theta} = \\frac{\\lambda_0}{2\\,\\mathrm{NA}} $$\nSie gilt für kohärent beleuchtete Objekte mit schräger Beleuchtung. In Jena steht sie auf einem\nGedenkstein für Abbe.</p>",
    "name": "Abbesche Auflösungsgrenze",
    "tab": "vertiefung",
    "titel": "Abbesche Auflösungsgrenze"
   },
   {
    "abschnitt": "Fourieroptik und Raumfilter",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Auflösung eines optischen Systems hängt davon ab, welchen Teil des Winkelspektrums es\nübertragen kann. Ein Objektiv ist ein Tiefpass für Ortsfrequenzen mit der Grenze $\\mathrm{NA}/\\lambda_0$\n(bei senkrechter Beleuchtung).</p>",
    "name": "Auflösung und Winkelspektrum",
    "tab": "vertiefung",
    "titel": "Auflösung und Winkelspektrum"
   },
   {
    "abschnitt": "Spektrales Auflösungsvermögen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\lambda}{\\Delta\\lambda} = m\\,N"
    ],
    "html": "<p>$$ \\frac{\\lambda}{\\Delta\\lambda} = m\\,N $$\nBeugungsordnung mal Zahl der beleuchteten Striche. Die Gitterkonstante selbst kommt nicht vor.</p>",
    "name": "Auflösungsvermögen des Gitters",
    "tab": "vertiefung",
    "titel": "Auflösungsvermögen des Gitters"
   }
  ],
  "symbole": {
   "A": "Amplitude einer ebenen Teilwelle im Winkelspektrum",
   "D": "Durchmesser der Öffnung (Objektiv, Pupille)",
   "E": "elektrisches Feld",
   "E′": "elektrisches Feld in der Bildebene",
   "G": "Gravitationskonstante",
   "I": "Intensität",
   "I_0": "Intensität in der Mitte eines Beugungsscheibchens",
   "J_1": "Bessel-Funktion erster Ordnung",
   "L": "Entfernung des Objekts",
   "M": "Abbildungsmaßstab",
   "N": "Zahl der beleuchteten Gitterstriche",
   "R": "spektrales Auflösungsvermögen λ/Δλ",
   "b": "Basisbreite des Prismas",
   "c": "Lichtgeschwindigkeit",
   "d": "Gitterkonstante",
   "d_min": "kleinster Abstand (kleinste Gitterkonstante), den das Mikroskop noch trennt",
   "e": "Eulersche Zahl",
   "f": "Brennweite",
   "k_0": "Wellenzahl im Vakuum 2π/λ₀",
   "k_x": "Querkomponente des Wellenvektors",
   "k′_x": "Querkomponente des Wellenvektors im Bildraum",
   "m": "Beugungsordnung",
   "n": "Brechzahl im Objektraum (gestrichen: Bildraum)",
   "s_max": "größter Gangunterschied zwischen Teilwellen im Gerät",
   "x": "Ort in der Objektebene (gestrichen: Bildebene) bzw. Abkürzung π D sin θ/λ",
   "x_Sparrow": "Auflösungsgrenze nach Sparrow",
   "x_min": "kleinster noch trennbarer Abstand (gestrichen: in der Bildebene)",
   "θ": "Winkel zur Achse (gestrichen: auf der Bildseite) bzw. Winkelabstand zweier Lichtquellen",
   "λ": "Wellenlänge",
   "λ_0": "Wellenlänge im Vakuum",
   "λ′": "Wellenlänge im Bildraum",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl"
  }
 },
 "auswahlregeln": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Delta l = \\pm 1 \\\\ \\Delta m = 0, \\pm 1 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Bei einem erlaubten Übergang ändert sich die\nDrehimpulsquantenzahl $l$ um genau eins, die magnetische Quantenzahl $m$ um höchstens\neins. Das Photon nimmt dabei seinen eigenen Drehimpuls mit.</p>",
    "name": "Auswahlregeln",
    "tab": "verstehen",
    "titel": "Auswahlregeln"
   },
   {
    "abschnitt": "Das klassische Bild: ein gedämpfter Dipol",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I(\\omega) = I_0\\,\\frac{(\\gamma/2)^2}{(\\omega - \\omega_0)^2 + (\\gamma/2)^2} , \\\\ \\delta\\omega = \\gamma = \\frac1\\tau , \\qquad \\delta\\nu = \\frac{1}{2\\pi\\tau} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} I(\\omega) = I_0\\,\\frac{(\\gamma/2)^2}{(\\omega - \\omega_0)^2 + (\\gamma/2)^2} , \\\\ \\delta\\omega = \\gamma = \\frac1\\tau , \\qquad \\delta\\nu = \\frac{1}{2\\pi\\tau} . \\end{gathered} $$\n<p>Die volle Halbwertsbreite in Kreisfrequenz ist die Zerfallsrate. Kurzlebige Zustände geben breite Linien.</p>",
    "name": "Lorentzprofil und natürliche Linienbreite",
    "tab": "vertiefung",
    "titel": "Lorentzprofil und natürliche Linienbreite"
   },
   {
    "abschnitt": "Überlagerung und Übergangsdipolmoment",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A_{i\\to f} = \\frac{\\omega_0^3\\,|\\vec d_{if}|^2}{3\\pi\\varepsilon_0\\hbar c^3} , \\qquad \\tau_i = \\frac{1}{\\sum_f A_{i\\to f}} ."
    ],
    "html": "$$ A_{i\\to f} = \\frac{\\omega_0^3\\,|\\vec d_{if}|^2}{3\\pi\\varepsilon_0\\hbar c^3} , \\qquad \\tau_i = \\frac{1}{\\sum_f A_{i\\to f}} . $$\n<p>Das ist der <a href=\"optik/laser.html#einstein\">Einstein-Koeffizient</a> $A_{21}$. Er wächst mit der dritten Potenz der\nFrequenz: Übergänge im Ultravioletten dauern Nanosekunden, im Mikrowellenbereich Minuten bis Jahrhunderte.</p>",
    "name": "Rate der spontanen Emission",
    "tab": "vertiefung",
    "titel": "Rate der spontanen Emission"
   },
   {
    "abschnitt": "Spektroskopie ohne Doppler-Effekt",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta S = 0",
     "\\Delta J = 0, \\pm1"
    ],
    "html": "<p>Dipolübergänge verlangen ein nicht verschwindendes Übergangsdipolmoment $\\vec d_{if}$. Daraus folgen Paritätswechsel,\n$\\Delta l = \\pm1$ für das springende Elektron, $\\Delta m = 0, \\pm1$ mit $\\pi$- bzw. $\\sigma^\\pm$-Licht, $\\Delta S = 0$ und\n$\\Delta J = 0, \\pm1$ ohne $0 \\to 0$. Die Rate wächst mit $\\omega^3|\\vec d_{if}|^2$. Die natürliche Breite ist $1/(2\\pi\\tau)$,\nDoppler- (inhomogen, Gauß) und Druckverbreiterung (homogen, Lorentz) kommen hinzu.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Überblick"
   }
  ],
  "symbole": {
   "A": "Einstein-Koeffizient der spontanen Emission (Zerfallsrate)",
   "A_i": "gesamte Zerfallsrate des Niveaus i",
   "A_k": "gesamte Zerfallsrate des Niveaus k",
   "D": "Abstand der beiden Blenden",
   "E": "Energie",
   "E_f": "Energie des Endzustands",
   "E_i": "Energie des Anfangszustands",
   "F": "Gesamtdrehimpuls von Hülle und Kern (Quantenzahl)",
   "I": "Intensität bzw. Kernspin-Quantenzahl",
   "I_0": "Intensität im Linienzentrum",
   "J": "Gesamtdrehimpuls der Hülle (Quantenzahl)",
   "J′": "Gesamtdrehimpuls-Quantenzahl des Endzustands",
   "L": "Gesamtbahndrehimpuls (Quantenzahl)",
   "M": "Masse des Atoms bzw. Ions; bei Drehimpulsen magnetische Quantenzahl",
   "M_F": "magnetische Quantenzahl zu F",
   "M_J": "magnetische Quantenzahl zu J",
   "M′": "magnetische Quantenzahl des Endzustands",
   "P": "Paritätsoperator bzw. Leistung",
   "R_nl": "Radialfunktion",
   "S": "Gesamtspin (Quantenzahl)",
   "T": "Temperatur",
   "U": "Beschleunigungsspannung",
   "Y_1,±1": "Kugelflächenfunktion mit l = 1, m = ±1",
   "Y_10": "Kugelflächenfunktion mit l = 1, m = 0",
   "Y_1q": "Kugelflächenfunktion mit l = 1, m = q",
   "Y_lfmf": "Kugelflächenfunktion des Endzustands",
   "Y_limi": "Kugelflächenfunktion des Anfangszustands",
   "Y_lm": "Kugelflächenfunktion",
   "a_0": "Bohrscher Radius",
   "a_f": "Amplitude des Endzustands",
   "a_i": "Amplitude des Anfangszustands",
   "b": "Breite der Blenden",
   "c": "Lichtgeschwindigkeit",
   "d": "elektrisches Dipolmoment",
   "e": "Elementarladung bzw. Eulersche Zahl",
   "f": "Index des Endzustands",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit bzw. Index des Anfangszustands",
   "j": "Gesamtdrehimpuls-Quantenzahl eines Elektrons",
   "k": "Betrag des Wellenvektors bzw. Index des unteren Niveaus",
   "k_B": "Boltzmann-Konstante",
   "l": "Bahndrehimpuls-Quantenzahl",
   "m": "magnetische Quantenzahl",
   "m_e": "Elektronenmasse",
   "m_s": "Spin-Quantenzahl in z-Richtung",
   "n": "Hauptquantenzahl",
   "n_B": "Teilchendichte der Stoßpartner",
   "p": "Druck",
   "q": "Komponente des Dipoloperators (0, ±1)",
   "r": "Ort des Elektrons bzw. Abstand vom Kern",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_z": "Geschwindigkeitskomponente in Richtung des Lichts",
   "x": "Koordinate",
   "y": "Koordinate",
   "z": "Koordinate bzw. Auslenkung des Elektrons",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "übrige Quantenzahlen des Zustands bzw. Feinstrukturkonstante",
   "α′": "übrige Quantenzahlen des Endzustands",
   "β": "Abkürzung 3/(2a₀)",
   "γ": "Dämpfungskonstante (Zerfallsrate der Energie)",
   "δ": "Halbwertsbreite bzw. Unschärfe der folgenden Größe",
   "δ_k0": "Kronecker-Delta: 1 für k = 0, sonst 0",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge",
   "μ": "reduzierte Masse der Stoßpartner",
   "ν": "Frequenz",
   "ν_0": "Frequenz des Übergangs",
   "π": "Kreiszahl bzw. lineare Polarisation (π-Licht)",
   "σ": "Stoßquerschnitt bzw. zirkulare Polarisation (σ±)",
   "τ": "Lebensdauer",
   "τ_c": "mittlere Zeit zwischen zwei Stößen",
   "φ": "Azimutwinkel, in Abb. 3 Phase der Überlagerung",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz",
   "ω_0": "Kreisfrequenz des Übergangs",
   "ϑ": "Polarwinkel",
   "◌̂": "als Operator",
   "◌̃": "Fourier-Transformierte",
   "◌̄": "Mittelwert"
  }
 },
 "baender": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\psi_{\\vec k}(\\vec r) = u_{\\vec k}(\\vec r)\\,\\mathrm{e}^{\\mathrm{i}\\vec k\\cdot\\vec r}"
    ],
    "grund": true,
    "html": "<p>Ein Elektron im Kristall ist eine ebene Welle, deren Höhe sich im Takt des Gitters ändert ($u_{\\vec k}$\nwiederholt sich in jeder Elementarzelle).</p>",
    "name": "Bloch-Funktion",
    "tab": "verstehen",
    "titel": "Bloch-Funktion"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta E = 2\\,|V_g|"
    ],
    "grund": true,
    "html": "<p>Für fast freie Elektronen ist die Lücke doppelt so groß wie der zugehörige Fourier-Anteil $V_g$ des\nGitterpotentials.</p>",
    "name": "Bandlücke",
    "tab": "verstehen",
    "titel": "Bandlücke"
   },
   {
    "abschnitt": "Das Bloch-Theorem",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\psi_{n\\vec k}(\\vec r) = u_{n\\vec k}(\\vec r)\\,\\mathrm{e}^{\\mathrm{i}\\vec k\\cdot\\vec r}, \\qquad u_{n\\vec k}(\\vec r + \\vec R) = u_{n\\vec k}(\\vec r) ."
    ],
    "html": "<p>Die Eigenfunktionen eines Elektrons im gitterperiodischen Potential sind Bloch-Funktionen,\n$$ \\psi_{n\\vec k}(\\vec r) = u_{n\\vec k}(\\vec r)\\,\\mathrm{e}^{\\mathrm{i}\\vec k\\cdot\\vec r}, \\qquad u_{n\\vec k}(\\vec r + \\vec R) = u_{n\\vec k}(\\vec r) . $$\nGleichwertig: $\\psi_{n\\vec k}(\\vec r + \\vec R) = \\mathrm{e}^{\\mathrm{i}\\vec k\\cdot\\vec R}\\,\\psi_{n\\vec k}(\\vec r)$.</p>",
    "name": "Bloch-Theorem",
    "tab": "vertiefung",
    "titel": "Bloch-Theorem"
   },
   {
    "abschnitt": "Quasifreie Elektronen: die Lücke am Zonenrand",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_{s,a} = E^0_{g/2} \\mp |V_g|, \\qquad \\Delta E = E_a - E_s = 2\\,|V_g|"
    ],
    "html": "<p>$$ E_{s,a} = E^0_{g/2} \\mp |V_g|, \\qquad \\Delta E = E_a - E_s = 2\\,|V_g| $$</p>\n<p>Am Rand der Brillouin-Zone öffnet das Gitterpotential eine Lücke, deren Breite das Doppelte des zugehörigen Fourier-Koeffizienten ist. Die\nBänder laufen waagerecht in den Zonenrand ein.</p>",
    "name": "Bandlücke quasifreier Elektronen",
    "tab": "vertiefung",
    "titel": "Bandlücke quasifreier Elektronen"
   }
  ],
  "symbole": {
   "C_k": "Entwicklungskoeffizient der ebenen Welle zum Wellenvektor k",
   "C_k′": "Entwicklungskoeffizient der ebenen Welle zum Wellenvektor k′",
   "C_k−G": "Entwicklungskoeffizient der ebenen Welle zum Wellenvektor k − G",
   "C_k−G′": "Entwicklungskoeffizient der ebenen Welle zum Wellenvektor k − G′",
   "C_k−g": "Entwicklungskoeffizient der ebenen Welle zum Wellenvektor k − g",
   "E": "Energie",
   "E_a": "Energie der antisymmetrischen stehenden Welle (Oberkante der Lücke, unterer Rand von Band 2)",
   "E_g": "Bandlücke (Energie zwischen Valenz- und Leitungsband)",
   "E_g/2": "Energie des freien Elektrons am Zonenrand",
   "E_k": "Energie des freien Elektrons mit Wellenvektor k",
   "E_k−g": "Energie des freien Elektrons mit Wellenvektor k − g",
   "E_n": "Energie im n-ten Band",
   "E_s": "Energie der symmetrischen stehenden Welle (Unterkante der Lücke, oberer Rand von Band 1)",
   "F": "äußere Kraft",
   "G": "reziproker Gittervektor",
   "H": "Hamilton-Operator",
   "L": "Länge der Kette bzw. Kantenlänge des Kristalls",
   "N": "Zahl der Elementarzellen (Atome)",
   "R": "Gittervektor",
   "T": "Temperatur",
   "T_B": "Periode der Bloch-Oszillation",
   "T_R": "Translationsoperator um den Gittervektor R",
   "V": "potentielle Energie des Gitters",
   "V_G": "Fourier-Koeffizient des Gitterpotentials",
   "V_g": "Fourier-Koeffizient zum kleinsten reziproken Gittervektor",
   "V_±g": "Fourier-Koeffizienten zu den reziproken Gittervektoren +g und −g",
   "a": "Gitterkonstante",
   "a_1": "erster Basisvektor des Gitters",
   "a_2": "zweiter Basisvektor des Gitters",
   "a_3": "dritter Basisvektor des Gitters",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "f": "Frequenz des Lichts",
   "g": "kleinster reziproker Gittervektor 2π/a",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit",
   "k": "Wellenvektor bzw. Wellenzahl (Kristallimpuls ħk)",
   "k_B": "Boltzmann-Konstante",
   "k′": "Wellenvektor, über den summiert wird",
   "m": "Masse",
   "m_e": "Masse des freien Elektrons",
   "n": "Bandindex; bei Abzählungen ganze Zahl",
   "q": "Abstand des Wellenvektors vom Zonenrand",
   "r": "Ortsvektor",
   "t": "Hüpfintegral (Überlapp benachbarter Atomorbitale); bei Bewegung: Zeit",
   "u": "gitterperiodischer Anteil der Bloch-Funktion",
   "u_k": "gitterperiodischer Anteil der Bloch-Funktion",
   "u_nk": "gitterperiodischer Anteil der Bloch-Funktion im Band n",
   "v": "Geschwindigkeit",
   "v_g": "Gruppengeschwindigkeit",
   "x": "Ort entlang der Kette",
   "z": "Zahl der Valenzelektronen pro Elementarzelle",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "ε_0": "Mitte des Bandes (verschobenes Atomniveau)",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "τ": "Stoßzeit",
   "φ": "Atomorbital",
   "ψ": "Wellenfunktion (Bloch-Funktion)",
   "ψ_a": "antisymmetrische stehende Welle am Zonenrand",
   "ψ_s": "symmetrische stehende Welle am Zonenrand"
  }
 },
 "beugung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sin\\theta = m\\,\\frac{\\lambda}{b}"
    ],
    "grund": true,
    "html": "<p>Unter diesen Winkeln $\\theta$ ist es hinter\neinem Spalt der Breite $b$ dunkel, mit $m = \\pm1, \\pm2, \\ldots$ Je schmaler der Spalt im\nVergleich zur Wellenlänge $\\lambda$, desto weiter liegen die dunklen Stellen\nauseinander.</p>",
    "name": "Minima am Einzelspalt",
    "tab": "verstehen",
    "titel": "Minima am Einzelspalt"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "d\\sin\\theta = m\\lambda"
    ],
    "grund": true,
    "html": "<p>In diese Richtungen $\\theta$ wirft ein Gitter mit dem\nSpaltabstand $d$ helles Licht, $m$ zählt die Ordnungen. Größere Wellenlängen $\\lambda$\ngehören zu größeren Winkeln, deshalb wird Rot stärker abgelenkt als Blau.</p>",
    "name": "Gittergleichung",
    "tab": "verstehen",
    "titel": "Gittergleichung"
   },
   {
    "abschnitt": "Der Einzelspalt",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I(\\theta) = I_s\\left(\\frac{\\sin x}{x}\\right)^2, \\qquad x = \\frac{\\pi b\\sin\\theta}{\\lambda}, \\\\ \\text{Minima bei } \\sin\\theta = m\\,\\frac{\\lambda}{b},\\; m = \\pm1, \\pm2, \\ldots \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} I(\\theta) = I_s\\left(\\frac{\\sin x}{x}\\right)^2, \\qquad x = \\frac{\\pi b\\sin\\theta}{\\lambda}, \\\\ \\text{Minima bei } \\sin\\theta = m\\,\\frac{\\lambda}{b},\\; m = \\pm1, \\pm2, \\ldots \\end{gathered} $$</p>",
    "name": "Beugung am Einzelspalt (Fraunhofer)",
    "tab": "vertiefung",
    "titel": "Beugung am Einzelspalt (Fraunhofer)"
   },
   {
    "abschnitt": "Das Gitter",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I(\\theta) = I_s\\,\\underbrace{\\left(\\frac{\\sin x}{x}\\right)^2}_{\\text{ein Spalt}}\\,\\underbrace{\\left(\\frac{\\sin y}{\\sin(y/N)}\\right)^2}_{N\\text{ Spalte}}, \\\\ x = \\frac{\\pi b\\sin\\theta}{\\lambda}, \\quad y = \\frac{N\\pi d\\sin\\theta}{\\lambda} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} I(\\theta) = I_s\\,\\underbrace{\\left(\\frac{\\sin x}{x}\\right)^2}_{\\text{ein Spalt}}\\,\\underbrace{\\left(\\frac{\\sin y}{\\sin(y/N)}\\right)^2}_{N\\text{ Spalte}}, \\\\ x = \\frac{\\pi b\\sin\\theta}{\\lambda}, \\quad y = \\frac{N\\pi d\\sin\\theta}{\\lambda} \\end{gathered} $$\nHauptmaxima bei $d\\sin\\theta = m\\lambda$ mit der Höhe $N^2 I_s\\,(\\sin x/x)^2$, in Vorwärtsrichtung $N^2 I_s$. $I_s$ ist die Intensität eines\neinzelnen Spalts in Vorwärtsrichtung.</p>",
    "name": "Beugung am Gitter",
    "tab": "vertiefung",
    "titel": "Beugung am Gitter"
   },
   {
    "abschnitt": "Die Kreisöffnung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sin\\theta_1 = 1{,}22\\,\\frac{\\lambda}{D}"
    ],
    "html": "<p>$$ \\sin\\theta_1 = 1{,}22\\,\\frac{\\lambda}{D} $$\nIm zentralen Scheibchen stecken rund $84\\,\\%$ der Leistung. Der erste Ring erreicht nur $1{,}75\\,\\%$\nder Höhe in der Mitte.</p>",
    "name": "Airy-Scheibchen",
    "tab": "vertiefung",
    "titel": "Airy-Scheibchen"
   },
   {
    "abschnitt": "Fresnel- und Fraunhofer-Beugung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} N_\\text{F} = \\frac{a^2}{\\lambda z}: \\qquad N_\\text{F} \\ll 1 \\text{ Fraunhofer}, \\\\ N_\\text{F} \\gtrsim 1 \\text{ Fresnel}, \\\\ N_\\text{F} \\gg 1 \\text{ fast geometrischer Schatten} . \\end{gathered}"
    ],
    "html": "<p>Das Fernfeld-Beugungsbild ist die Fourier-Transformierte der Öffnung, ausgewertet bei den\nOrtsfrequenzen $k_x = kx'/z$, $k_y = ky'/z$. Ob man im Fern- oder Nahfeld ist, sagt die\n<em>Fresnelzahl</em>\n$$ \\begin{gathered} N_\\text{F} = \\frac{a^2}{\\lambda z}: \\qquad N_\\text{F} \\ll 1 \\text{ Fraunhofer}, \\\\ N_\\text{F} \\gtrsim 1 \\text{ Fresnel}, \\\\ N_\\text{F} \\gg 1 \\text{ fast geometrischer Schatten} . \\end{gathered} $$</p>",
    "name": "Fraunhofer-Beugung",
    "tab": "vertiefung",
    "titel": "Fraunhofer-Beugung"
   },
   {
    "abschnitt": "Babinet und Talbot",
    "art": "",
    "aus_text": true,
    "formeln": [
     "I = I_s(\\sin x/x)^2",
     "d(\\sin\\alpha + \\sin\\beta) = m\\lambda",
     "f = r_1^2/\\lambda",
     "N_\\text{F} = a^2/(\\lambda z) \\ll 1"
    ],
    "html": "<p>Einzelspalt: $I = I_s(\\sin x/x)^2$, Minima bei $\\sin\\theta = m\\lambda/b$. Gitter: Hauptmaxima bei\n$d\\sin\\theta = m\\lambda$, Breite $\\lambda/(Nd)$, Hüllkurve des Einzelspalts; Reflexionsgitter\n$d(\\sin\\alpha + \\sin\\beta) = m\\lambda$. Kreisöffnung: erstes Minimum bei $1{,}22\\,\\lambda/D$.\nFresnelzonen: freie Welle gleich halbe erste Zone; Zonenplatte $f = r_1^2/\\lambda$. Fernfeld\n($N_\\text{F} = a^2/(\\lambda z) \\ll 1$) ist die Fourier-Transformierte der Öffnung. Babinet: komplementäre\nÖffnungen beugen gleich. Talbot-Länge $2d^2/\\lambda$.</p>",
    "name": "Babinet und Talbot",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "D": "Durchmesser der Kreisöffnung",
   "E": "elektrisches Feld",
   "E_0": "Feldamplitude einer Teilwelle",
   "I": "Intensität",
   "I_0": "Intensität in der Mitte des Beugungsbilds",
   "I_s": "Intensität eines Einzelspalts in Vorwärtsrichtung",
   "J_1": "Bessel-Funktion erster Ordnung",
   "N": "Anzahl der Spalte bzw. Teilwellen",
   "N_F": "Fresnelzahl",
   "T": "Transmissionsfunktion der Öffnung",
   "a": "typische Größe der Öffnung",
   "b": "Breite eines Spalts",
   "d": "Gitterkonstante, Abstand benachbarter Spalte",
   "e": "Eulersche Zahl",
   "f": "Brennweite der Zonenplatte",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Nummer der Teilwelle",
   "k": "Wellenzahl 2π/λ",
   "k_x": "Ortsfrequenz in x-Richtung, k x′/z",
   "k_y": "Ortsfrequenz in y-Richtung, k y′/z",
   "m": "Beugungsordnung, ganze Zahl (bei Fresnelzonen: Nummer der Zone)",
   "r": "Abstand vom Aperturpunkt zum Beobachtungspunkt",
   "r_1": "Radius der ersten Fresnelzone",
   "r_m": "Radius der m-ten Fresnelzone",
   "s": "Wegunterschied",
   "x": "Abkürzung π b sin θ/λ (Kreisöffnung: π D sin θ/λ) bzw. Ort in der Öffnung (x′: Ort auf dem Schirm)",
   "y": "Abkürzung N π d sin θ/λ bzw. Ort in der Öffnung (y′: Ort auf dem Schirm)",
   "z": "Abstand hinter der Öffnung",
   "z_T": "Talbot-Länge",
   "α": "Einfallswinkel am Reflexionsgitter",
   "β": "Beugungswinkel am Reflexionsgitter",
   "θ": "Beugungswinkel",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "φ": "Phasenunterschied benachbarter Teilwellen"
  }
 },
 "bewegung-1d": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v(t) = \\frac{\\mathrm{d}s}{\\mathrm{d}t}"
    ],
    "grund": true,
    "html": "<p>Die Geschwindigkeit $v$ ist die Ableitung des Orts $s$ nach der Zeit $t$: die Strecke, die in einem winzigen Zeitstück dazukommt, geteilt durch dieses Zeitstück.</p>",
    "name": "Momentangeschwindigkeit",
    "tab": "verstehen",
    "titel": "Momentangeschwindigkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "a(t) = \\frac{\\mathrm{d}v}{\\mathrm{d}t}"
    ],
    "grund": true,
    "html": "<p>Die Beschleunigung $a$ ist die Ableitung der Geschwindigkeit nach der Zeit, also wie schnell sich die Geschwindigkeit ändert.</p>",
    "name": "Beschleunigung",
    "tab": "verstehen",
    "titel": "Beschleunigung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "z(t) = h - \\tfrac{1}{2}\\,g\\,t^2"
    ],
    "grund": true,
    "html": "<p>Ein Stein, den du in der Höhe $h$ loslässt, ist nach der Zeit $t$ noch in der Höhe $z$. Die Fallstrecke wächst mit dem Quadrat der Zeit; $g$ ist die Erdbeschleunigung von rund 9,81 m/s².</p>",
    "name": "Freier Fall",
    "tab": "verstehen",
    "titel": "Freier Fall"
   },
   {
    "abschnitt": "Gleichmäßig beschleunigte Bewegung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} v = v_0 + a\\,t, \\\\ s = s_0 + v_0\\,t + \\tfrac{1}{2}\\,a\\,t^2, \\\\ v^2 = v_0^2 + 2a\\,(s - s_0) \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} v = v_0 + a\\,t, \\\\ s = s_0 + v_0\\,t + \\tfrac{1}{2}\\,a\\,t^2, \\\\ v^2 = v_0^2 + 2a\\,(s - s_0) \\end{gathered} $$\n<p>Die letzte heißt <em>zeitfreie Gleichung</em>. Alle drei gelten\nnur für konstantes $a$. Bei zeitabhängiger Beschleunigung muss\nman die Integrale oben direkt auswerten.</p>",
    "name": "Bewegungsgleichungen für konstante Beschleunigung",
    "tab": "vertiefung",
    "titel": "Bewegungsgleichungen für konstante Beschleunigung"
   }
  ],
  "symbole": {
   "H": "Höhe des Turms",
   "a": "Beschleunigung",
   "a_0": "Anfangsbeschleunigung",
   "b": "Integrationskonstante (Ort bei t = 0)",
   "c": "Reibungskonstante (Reibungsbeschleunigung pro Geschwindigkeit, Einheit 1/s)",
   "d": "Höhe der untersten Kugel über dem Boden",
   "e": "Eulersche Zahl",
   "g": "Fallbeschleunigung",
   "h": "Fallhöhe",
   "r": "Ortsvektor",
   "s": "Ort (Koordinate auf der Geraden)",
   "s_0": "Anfangsort",
   "s_1": "Ort zum Zeitpunkt t₁",
   "s_2": "Ort zum Zeitpunkt t₂",
   "s_B": "Bremsweg",
   "s_R": "Reaktionsweg",
   "s′": "Ort, über den integriert wird",
   "t": "Zeit",
   "t_0": "Anfangszeitpunkt",
   "t_1": "erster betrachteter Zeitpunkt",
   "t_2": "zweiter betrachteter Zeitpunkt",
   "t_3": "ein beliebiger Zeitpunkt",
   "t_Fall": "Fallzeit",
   "t_R": "Reaktionszeit",
   "t_S": "Steigzeit bis zum Scheitelpunkt",
   "t_T": "Zeitpunkt des Treffens",
   "t′": "Zeit, über die integriert wird",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_2": "Geschwindigkeit des hochgeworfenen Steins beim Treffen",
   "v_Aufprall": "Geschwindigkeit beim Aufprall",
   "v_e": "Endgeschwindigkeit (Beschleunigung ist null)",
   "v_max": "Höchstgeschwindigkeit",
   "v′": "Geschwindigkeit, über die integriert wird",
   "z": "Höhe (z-Achse nach oben)",
   "z_0": "Anfangshöhe",
   "z_1": "Höhe des fallenden Steins",
   "z_2": "Höhe des hochgeworfenen Steins",
   "z_T": "Höhe des Treffpunkts",
   "z_max": "größte Steighöhe",
   "τ": "Zeit, bis die Beschleunigung auf null gesunken ist",
   "◌̄": "Mittelwert"
  }
 },
 "bewegung-3d": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{v} = \\frac{\\mathrm{d}\\vec{r}}{\\mathrm{d}t}"
    ],
    "grund": true,
    "html": "<p>Der Geschwindigkeitspfeil $\\vec v$ ist die Ableitung des Ortspfeils $\\vec r$ nach der Zeit. Er ändert sich auch dann, wenn nur seine Richtung kippt.</p>",
    "name": "Geschwindigkeit als Pfeil",
    "tab": "verstehen",
    "titel": "Geschwindigkeit als Pfeil"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "x_\\text{w} = \\frac{v_0^2 \\sin 2\\varphi}{g}"
    ],
    "grund": true,
    "html": "<p>Die Weite $x_\\text{w}$ wächst mit dem Quadrat der Abwurfgeschwindigkeit. Der Sinus wird bei 45° am größten und ist für 30° und 60° gleich.</p>",
    "name": "Wurfweite vom Boden aus",
    "tab": "verstehen",
    "titel": "Wurfweite vom Boden aus"
   },
   {
    "abschnitt": "Wurfweite",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x(t) = v_0 \\cos\\varphi \\cdot t, \\\\ z(t) = h + v_0 \\sin\\varphi \\cdot t - \\tfrac{1}{2}\\,g\\,t^2 \\end{gathered}",
     "\\begin{gathered} z(x) = -\\frac{g}{2\\,v_0^2 \\cos^2\\varphi}\\,x^2 + \\tan\\varphi \\cdot x + h, \\\\ x_\\text{s} = \\frac{v_0^2 \\sin 2\\varphi}{2g}, \\\\ z_\\text{max} = h + \\frac{v_0^2 \\sin^2\\varphi}{2g} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} x(t) = v_0 \\cos\\varphi \\cdot t, \\\\ z(t) = h + v_0 \\sin\\varphi \\cdot t - \\tfrac{1}{2}\\,g\\,t^2 \\end{gathered} $$\n$$ \\begin{gathered} z(x) = -\\frac{g}{2\\,v_0^2 \\cos^2\\varphi}\\,x^2 + \\tan\\varphi \\cdot x + h, \\\\ x_\\text{s} = \\frac{v_0^2 \\sin 2\\varphi}{2g}, \\\\ z_\\text{max} = h + \\frac{v_0^2 \\sin^2\\varphi}{2g} \\end{gathered} $$\n<p>Für $h = 0$: Wurfweite $x_\\text{w} = v_0^2 \\sin 2\\varphi / g$,\nmaximal bei $\\varphi = 45°$.</p>",
    "name": "Schräger Wurf (ohne Luftreibung, z-Achse nach oben)",
    "tab": "vertiefung",
    "titel": "Schräger Wurf (ohne Luftreibung, z-Achse nach oben)"
   },
   {
    "abschnitt": "Relativbewegung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\vec{v}_\\text{AB} = \\vec{v}_\\text{AS} - \\vec{v}_\\text{BS}, \\\\ \\vec{r} = \\vec{r}^{\\,\\prime} + \\vec{u}\\,t, \\\\ \\vec{v} = \\vec{v}^{\\,\\prime} + \\vec{u}, \\\\ \\vec{a} = \\vec{a}^{\\,\\prime} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\vec{v}_\\text{AB} = \\vec{v}_\\text{AS} - \\vec{v}_\\text{BS}, \\\\ \\vec{r} = \\vec{r}^{\\,\\prime} + \\vec{u}\\,t, \\\\ \\vec{v} = \\vec{v}^{\\,\\prime} + \\vec{u}, \\\\ \\vec{a} = \\vec{a}^{\\,\\prime} \\end{gathered} $$\n<p>Bahnkurven hängen vom Bezugssystem ab, Beschleunigungen nicht\n(solange $\\vec{u}$ konstant ist).</p>",
    "name": "Relativbewegung",
    "tab": "vertiefung",
    "titel": "Relativbewegung"
   }
  ],
  "symbole": {
   "H": "Höhe des Ziels über dem Abschusspunkt",
   "L": "Abstand zur Dose entlang der Visierlinie",
   "a": "Beschleunigung",
   "a_z": "z-Komponente der Beschleunigung",
   "a′": "Beschleunigung im bewegten Bezugssystem",
   "b": "Breite des Flusses",
   "d": "waagerechter Abstand zum Ziel",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "g": "Fallbeschleunigung",
   "h": "Abwurfhöhe",
   "p": "Koeffizient der pq-Formel",
   "q": "Koeffizient der pq-Formel",
   "r": "Ortsvektor",
   "r_0": "Anfangsort",
   "r′": "Ortsvektor im bewegten Bezugssystem",
   "t": "Zeit",
   "t_Boden": "Zeit, bis die Dose am Boden ist",
   "t_F": "Flugzeit (Abwurf bis Aufprall)",
   "t_d": "Zeit, bis das Geschoss beim Ziel ankommt",
   "t_s": "Zeitpunkt des Scheitelpunkts",
   "u": "Geschwindigkeit des bewegten Bezugssystems",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_0x": "waagerechte Komponente der Anfangsgeschwindigkeit",
   "v_0z": "senkrechte Komponente der Anfangsgeschwindigkeit",
   "v_1": "Geschwindigkeit beim Aufprall",
   "v_1x": "waagerechte Komponente der Aufprallgeschwindigkeit",
   "v_1z": "senkrechte Komponente der Aufprallgeschwindigkeit",
   "v_AB": "Geschwindigkeit von A gegenüber B",
   "v_AS": "Geschwindigkeit von A gegenüber dem System S",
   "v_BS": "Geschwindigkeit von B gegenüber dem System S",
   "v_Band": "Geschwindigkeit des Laufbands",
   "v_Boden": "Geschwindigkeit gegenüber dem Boden",
   "v_relativzumBand": "Geschwindigkeit gegenüber dem Laufband",
   "v_x": "x-Komponente der Geschwindigkeit",
   "v_y": "y-Komponente der Geschwindigkeit",
   "v_z": "z-Komponente der Geschwindigkeit",
   "v′": "Geschwindigkeit im bewegten Bezugssystem",
   "v′_0": "Anfangsgeschwindigkeit im bewegten Bezugssystem",
   "w": "senkrechte Geschwindigkeitskomponente",
   "x": "x-Koordinate (waagerecht)",
   "x_A": "x-Koordinate des Affen",
   "x_G": "x-Koordinate des Geschosses",
   "x_s": "waagerechte Lage des Scheitelpunkts",
   "x_w": "Wurfweite",
   "x_w,max": "größte Wurfweite",
   "y": "y-Koordinate",
   "z": "z-Koordinate (Höhe, nach oben)",
   "z_A": "Höhe des Affen",
   "z_G": "Höhe des Geschosses",
   "z_max": "Scheitelhöhe",
   "β": "Aufprallwinkel gegen die Waagerechte",
   "φ": "Abwurfwinkel gegen die Waagerechte"
  }
 },
 "bindungsenergie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "B = \\left(Z\\,m_p + N\\,m_n - m\\right)c^2"
    ],
    "grund": true,
    "html": "<p>Die Massen von $Z$ Protonen und $N$ Neutronen, minus die Masse $m$ des fertigen Kerns, mal $c^2$.\nDer Massenunterschied in der Klammer heißt Massendefekt.</p>",
    "name": "Bindungsenergie",
    "tab": "verstehen",
    "titel": "Bindungsenergie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} B &= a_V A - a_S A^{2/3} - a_C \\frac{Z(Z - 1)}{A^{1/3}} \\\\ &\\quad - a_A \\frac{(N - Z)^2}{A} + \\delta \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Volumen, Oberfläche, elektrische Abstoßung, Ungleichgewicht zwischen Protonen und\nNeutronen und Paarbildung, jeweils mit einer Konstante $a$ zwischen 0,7 und gut 23 MeV.</p>",
    "name": "Bethe-Weizsäcker-Formel",
    "tab": "verstehen",
    "titel": "Bethe-Weizsäcker-Formel"
   },
   {
    "abschnitt": "Das Tröpfchenmodell",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} B(Z, A) &= a_V A - a_S A^{2/3} - a_C \\frac{Z(Z - 1)}{A^{1/3}} \\\\ &\\quad - a_A \\frac{(N - Z)^2}{A} + \\delta \\end{aligned}"
    ],
    "html": "<p>$$ \\begin{aligned} B(Z, A) &= a_V A - a_S A^{2/3} - a_C \\frac{Z(Z - 1)}{A^{1/3}} \\\\ &\\quad - a_A \\frac{(N - Z)^2}{A} + \\delta \\end{aligned} $$</p>\n<p>$a_V = 15{,}7\\,\\mathrm{MeV}$, $a_S = 17{,}7\\,\\mathrm{MeV}$, $a_C = 0{,}71\\,\\mathrm{MeV}$, $a_A = 23{,}4\\,\\mathrm{MeV}$,\n$a_P = 11{,}2\\,\\mathrm{MeV}$. Für $A \\ge 16$ weicht $B/A$ meist um weniger als $0{,}1\\,\\mathrm{MeV}$ von den Messwerten ab.</p>",
    "name": "Bethe-Weizsäcker-Formel",
    "tab": "vertiefung",
    "titel": "Bethe-Weizsäcker-Formel"
   }
  ],
  "symbole": {
   "A": "Massenzahl (Zahl der Nukleonen)",
   "B": "Bindungsenergie des Kerns (positiv)",
   "B_e": "Bindungsenergie der Elektronen in der Atomhülle",
   "E": "Energie",
   "E_C": "Coulomb-Energie",
   "E_F": "Fermi-Energie",
   "E_S": "Oberflächenenergie",
   "J": "Kernspin (Gesamtdrehimpuls-Quantenzahl)",
   "N": "Neutronenzahl",
   "Q": "Q-Wert: bei einer Reaktion frei werdende Energie",
   "R": "Kernradius; R_nl: Radialteil der Wellenfunktion",
   "S": "Separationsenergie des letzten Nukleons",
   "S_2n": "Zwei-Neutronen-Separationsenergie",
   "S_n": "Neutronen-Separationsenergie",
   "S_p": "Protonen-Separationsenergie",
   "V": "Volumen; als Funktion von r: Potential",
   "V_0": "Tiefe des Kernpotentials",
   "Y_lm": "Kugelflächenfunktion",
   "Z": "Ordnungszahl (Zahl der Protonen)",
   "Z_0": "Protonenzahl des stabilsten Isobars",
   "a": "Randbreite des Woods-Saxon-Potentials",
   "a_A": "Koeffizient des Asymmetrieterms",
   "a_C": "Koeffizient des Coulomb-Terms",
   "a_P": "Koeffizient des Paarungsterms",
   "a_S": "Koeffizient des Oberflächenterms",
   "a_V": "Koeffizient des Volumenterms",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "i_13/2": "Orbital 1i (Bahndrehimpuls l = 6) mit j = 13/2",
   "j": "Gesamtdrehimpuls-Quantenzahl eines Nukleons",
   "l": "Bahndrehimpuls-Quantenzahl",
   "m": "Masse eines Kerns",
   "m_A": "Masse des neutralen Atoms",
   "m_H": "Masse des Wasserstoffatoms",
   "m_N": "Masse eines Nukleons",
   "m_e": "Masse des Elektrons",
   "m_n": "Masse des Neutrons",
   "m_p": "Masse des Protons",
   "n": "Neutron; im Schalenmodell radiale Quantenzahl (Zahl der Knoten + 1)",
   "p": "Proton; sonst Impuls",
   "p_F": "Fermi-Impuls",
   "q": "Ladung des Ions",
   "r": "Abstand vom Kernmittelpunkt",
   "r_0": "Radiuskonstante (rund 1,2 fm)",
   "s": "Spin eines Nukleons",
   "u": "atomare Masseneinheit",
   "v": "Geschwindigkeit",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "γ": "Photon (Gammaquant)",
   "δ": "Paarungsterm",
   "ε": "Verformungsparameter",
   "ε_0": "elektrische Feldkonstante",
   "ν_e": "Elektron-Neutrino (mit Strich: Antineutrino)",
   "π": "Parität; sonst Kreiszahl",
   "ρ": "Bahnradius im Magnetfeld",
   "φ": "Azimutwinkel (Kugelkoordinaten)",
   "ω": "Kreisfrequenz des Oszillators",
   "ϑ": "Polarwinkel (Kugelkoordinaten)"
  }
 },
 "bindungstypen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\phi(r) = 4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^{6}\\right]"
    ],
    "grund": true,
    "html": "<p>Die Energie zweier Atome im Abstand $r$. Der\nerste Summand ist die steile Abstoßung der Hüllen, der zweite die schwache Anziehung.\nDazwischen liegt eine Mulde der Tiefe $\\varepsilon$ bei einem Abstand in der Größe von\n$\\sigma$.</p>",
    "name": "Lennard-Jones-Potential",
    "tab": "verstehen",
    "titel": "Lennard-Jones-Potential"
   },
   {
    "abschnitt": "Ionenkristalle und Madelung-Konstante",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U_\\text{ges}(R_0) = -\\frac{N\\alpha\\,q^2}{4\\pi\\varepsilon_0 R_0}\\left(1 - \\frac{\\rho}{R_0}\\right)"
    ],
    "html": "<p>$$ U_\\text{ges}(R_0) = -\\frac{N\\alpha\\,q^2}{4\\pi\\varepsilon_0 R_0}\\left(1 - \\frac{\\rho}{R_0}\\right) $$</p>\n<p>$N$ Ionenpaare, Madelung-Konstante $\\alpha$ (NaCl 1,748), Nachbarabstand $R_0$, Reichweite der Abstoßung $\\rho$. Die Abstoßung\nmindert die Coulomb-Energie typisch um 10&nbsp;%.</p>",
    "name": "Gitterenergie eines Ionenkristalls",
    "tab": "vertiefung",
    "titel": "Gitterenergie eines Ionenkristalls"
   },
   {
    "abschnitt": "Van-der-Waals-Kristalle",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} R_0 = 1{,}09\\,\\sigma, \\qquad U_\\text{ges}(R_0) = -8{,}6\\,N\\varepsilon \\\\ \\text{(kubisch flächenzentriert)} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} R_0 = 1{,}09\\,\\sigma, \\qquad U_\\text{ges}(R_0) = -8{,}6\\,N\\varepsilon \\\\ \\text{(kubisch flächenzentriert)} \\end{gathered} $$</p>\n<p>Gilt für Edelgase und kleine unpolare Moleküle. Für leichte Atome (Neon, Helium) spielt die Nullpunktsbewegung mit.</p>",
    "name": "Edelgaskristall im Lennard-Jones-Modell",
    "tab": "vertiefung",
    "titel": "Edelgaskristall im Lennard-Jones-Modell"
   },
   {
    "abschnitt": "Van-der-Waals-Kristalle",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\propto -1/r^6"
    ],
    "html": "<p>Ionisch: Elektronen übertragen, ungerichtet, Madelung-Summe. Kovalent: Elektronenpaare zwischen Nachbarn, gerichtet, locker gepackt.\nMetallisch: Elektronen über den Kristall verteilt, ungerichtet, dicht gepackt und leitfähig. Wasserstoffbrücke: Proton zwischen zwei\nelektronegativen Atomen, gerichtet. Van der Waals: induzierte Dipole, $\\propto -1/r^6$, ungerichtet und schwach.</p>",
    "name": "Die fünf Bindungstypen",
    "tab": "vertiefung",
    "titel": "Die fünf Bindungstypen"
   }
  ],
  "symbole": {
   "A": "Vorfaktor der Abstoßung im Potenzansatz",
   "A_12": "Gittersumme der Abstoßung",
   "A_6": "Gittersumme der Anziehung",
   "A_n": "Gittersumme zur Potenz n",
   "B": "Kompressionsmodul",
   "E": "Kohäsionsenergie je Teilchen",
   "E_i": "elektrisches Feld des Dipols von Atom i",
   "H": "Hamiltonoperator",
   "N": "Zahl der Ionenpaare bzw. Atome im Kristall",
   "N_A": "Avogadro-Konstante",
   "R": "Abstand nächster Nachbarn",
   "R_0": "Gleichgewichtsabstand nächster Nachbarn",
   "R_AB": "Abstand der beiden Protonen",
   "T": "Temperatur",
   "U": "Bindungsenergie des Kristalls",
   "U_ges": "Gesamtenergie des Kristalls",
   "U_i": "Energie des Ions i im Feld aller anderen",
   "U_ij": "Wechselwirkungsenergie der Teilchen i und j",
   "V": "Volumen des Kristalls",
   "a": "Kantenlänge der würfelförmigen Zelle",
   "c_a": "Normierungskonstante der antibindenden Wellenfunktion",
   "c_s": "Normierungskonstante der bindenden Wellenfunktion",
   "e": "Elementarladung",
   "i": "Nummer des herausgegriffenen Ions bzw. Atoms",
   "j": "Nummer eines anderen Ions bzw. Atoms",
   "k": "Abkürzung q²/(4πε₀)",
   "k_B": "Boltzmann-Konstante",
   "m_e": "Elektronenmasse",
   "p_i": "momentanes Dipolmoment von Atom i",
   "p_ij": "Abstand von i und j in Einheiten von R",
   "p_j": "induziertes Dipolmoment von Atom j",
   "q": "Ladung eines Ions",
   "r": "Abstand zweier Teilchen",
   "r_A": "Abstand des Elektrons vom Proton A",
   "r_B": "Abstand des Elektrons vom Proton B",
   "r_ij": "Abstand der Teilchen i und j",
   "x": "Variable der Reihenentwicklung",
   "z": "Koordinationszahl (Zahl der nächsten Nachbarn)",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Madelung-Konstante",
   "α_Kette": "Madelung-Konstante der Ionenkette",
   "α_P": "Polarisierbarkeit",
   "δ": "Teilladung",
   "ε": "Tiefe des Lennard-Jones-Potentials",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Vorfaktor der Born-Mayer-Abstoßung",
   "π": "Kreiszahl",
   "ρ": "Reichweite der Born-Mayer-Abstoßung",
   "σ": "Abstand, bei dem das Lennard-Jones-Potential null ist",
   "φ_A": "Atomorbital am Proton A",
   "φ_B": "Atomorbital am Proton B",
   "ψ_a": "antibindende Wellenfunktion",
   "ψ_s": "bindende Wellenfunktion",
   "ϕ": "Paarpotential zweier Atome",
   "ϕ_ab": "Abstoßungspotential",
   "ϱ": "Dichte"
  }
 },
 "bohr": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "m_e v r = n\\hbar"
    ],
    "grund": true,
    "html": "<p>Nur Bahnen, auf denen der Drehimpuls des\nElektrons (Masse $m_e$, Geschwindigkeit $v$, Radius $r$) ein ganzes Vielfaches $n$ von\n$\\hbar$ ist, sind erlaubt.</p>",
    "name": "Bohrsche Quantenbedingung",
    "tab": "verstehen",
    "titel": "Bohrsche Quantenbedingung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n = -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2}"
    ],
    "grund": true,
    "html": "<p>Die erlaubten Energien eines Elektrons um einen Kern\nmit $Z$ Protonen. Das Minus heißt: Das Elektron ist gebunden, man muss Energie\naufwenden, um es zu lösen.</p>",
    "name": "Energiestufen",
    "tab": "verstehen",
    "titel": "Energiestufen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{1}{\\lambda} = R_\\mathrm{H}\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)"
    ],
    "grund": true,
    "html": "<p>Springt das Elektron von der Stufe\n$n$ auf die tiefere Stufe $m$, entsteht Licht dieser Wellenlänge $\\lambda$. Die\nRydberg-Konstante $R_\\mathrm{H}$ folgt aus Naturkonstanten.</p>",
    "name": "Spektrallinien des Wasserstoffs",
    "tab": "verstehen",
    "titel": "Spektrallinien des Wasserstoffs"
   },
   {
    "abschnitt": "Radien, Geschwindigkeiten und Energien",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} r_n = \\frac{n^2}{Z}\\,a_0, \\qquad v_n = \\frac{Z}{n}\\,\\alpha c, \\\\ E_n = -hcR_\\infty\\,\\frac{Z^2}{n^2} = -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2} \\end{gathered}"
    ],
    "html": "<p>Für ein Elektron um einen ruhenden Kern der Ladung $Ze$:</p>\n$$ \\begin{gathered} r_n = \\frac{n^2}{Z}\\,a_0, \\qquad v_n = \\frac{Z}{n}\\,\\alpha c, \\\\ E_n = -hcR_\\infty\\,\\frac{Z^2}{n^2} = -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2} \\end{gathered} $$\n<p>mit $a_0 = 52{,}9\\,\\mathrm{pm}$, $\\alpha \\approx 1/137$ und $R_\\infty = m_e e^4/(8\\varepsilon_0^2h^3c) = 109\\,737{,}32\\,\\mathrm{cm^{-1}}$.\nDie Energien gelten auch in der vollen Quantenmechanik; Bahnen und Drehimpulse nicht.</p>",
    "name": "Bohrsches Modell",
    "tab": "vertiefung",
    "titel": "Bohrsches Modell"
   }
  ],
  "symbole": {
   "E": "Energie",
   "E_kin": "kinetische Energie",
   "E_m": "Energie des m-ten Zustands",
   "E_n": "Energie des n-ten Zustands",
   "E_pot": "potentielle Energie",
   "I": "Strom",
   "L": "Bahndrehimpuls",
   "M": "Masse des Kerns",
   "N": "Zahl der Umläufe",
   "P": "abgestrahlte Leistung",
   "R": "Rydberg-Konstante",
   "R_D": "Rydberg-Konstante des Deuteriums",
   "R_H": "Rydberg-Konstante des Wasserstoffs",
   "R_M": "Rydberg-Konstante für einen Kern der Masse M",
   "R_∞": "Rydberg-Konstante für unendlich schweren Kern",
   "T": "Umlaufzeit",
   "Z": "Kernladungszahl",
   "a": "Beschleunigung",
   "a_0": "Bohrscher Radius",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung",
   "f": "Umlauffrequenz",
   "f_n": "Umlauffrequenz auf der n-ten Bahn",
   "h": "Plancksches Wirkungsquantum",
   "k_B": "Boltzmann-Konstante",
   "m": "Quantenzahl des unteren Zustands bzw. Masse",
   "m_d": "Masse des Deuteronkerns",
   "m_e": "Elektronenmasse",
   "m_p": "Protonenmasse",
   "m_μ": "Myonenmasse",
   "n": "Hauptquantenzahl",
   "r": "Bahnradius",
   "r_e": "klassischer Elektronenradius",
   "r_n": "Radius der n-ten Bahn",
   "r_p": "Protonenradius",
   "s": "dimensionslose Zeit t/τ",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_n": "Geschwindigkeit auf der n-ten Bahn",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Feinstrukturkonstante",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge",
   "μ": "reduzierte Masse",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "τ": "Lebensdauer des klassischen Atoms"
  }
 },
 "cauchy": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_{|z| = r} \\frac{\\mathrm dz}{z} = 2\\pi\\mathrm i"
    ],
    "grund": true,
    "html": "<p>Einmal gegen den\nUhrzeigersinn um das Loch von $1/z$ herum, für jeden Radius.</p>",
    "name": "Das Grundbeispiel",
    "tab": "verstehen",
    "titel": "Das Grundbeispiel"
   },
   {
    "abschnitt": "Das Grundbeispiel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_{|z - z_0| = r} (z - z_0)^n\\,\\mathrm dz = \\begin{cases} 2\\pi\\mathrm i, & n = -1, \\\\ 0, & n \\ne -1 . \\end{cases}"
    ],
    "html": "$$ \\oint_{|z - z_0| = r} (z - z_0)^n\\,\\mathrm dz = \\begin{cases} 2\\pi\\mathrm i, & n = -1, \\\\ 0, & n \\ne -1 . \\end{cases} $$\n<p>Der Wert hängt nicht vom Radius ab. Nur die Potenz $-1$\n„sieht“ das Loch.</p>",
    "name": "Das Grundbeispiel",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Der Cauchysche Integralsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\oint_{\\partial\\Delta} f(z)\\,\\mathrm dz = 0"
    ],
    "html": "<p>Ist $D$ offen und $f \\in H(D)$, so ist\n$\\oint_{\\partial\\Delta} f(z)\\,\\mathrm dz = 0$ für jedes\nabgeschlossene Dreieck $\\Delta \\subset D$.</p>",
    "name": "Lemma von Goursat",
    "tab": "vertiefung",
    "titel": "Lemma von Goursat"
   },
   {
    "abschnitt": "Der Cauchysche Integralsatz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_\\gamma f(z)\\,\\mathrm dz = 0 ."
    ],
    "html": "<p>Ist $G$ ein sternförmiges Gebiet und $f \\in H(G)$, so hat $f$ eine\nStammfunktion auf $G$, und für jeden geschlossenen Weg $\\gamma$ in\n$G$ gilt</p>\n$$ \\oint_\\gamma f(z)\\,\\mathrm dz = 0 . $$\n<p>Das gilt auch, wenn $f$ in einem Punkt von $G$ nur stetig ist.</p>",
    "name": "Cauchyscher Integralsatz (sternförmige Gebiete)",
    "tab": "vertiefung",
    "titel": "Cauchyscher Integralsatz (sternförmige Gebiete)"
   },
   {
    "abschnitt": "Die Cauchysche Integralformel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "f(z) = \\frac{1}{2\\pi\\mathrm i}\\oint_{|w - z_0| = r} \\frac{f(w)}{w - z}\\,\\mathrm dw ."
    ],
    "html": "<p>Sei $G$ ein Gebiet, $f \\in H(G)$ und die abgeschlossene\nKreisscheibe $|w - z_0| \\le r$ in $G$. Dann gilt für alle $z$ mit\n$|z - z_0| \\lt r$</p>\n$$ f(z) = \\frac{1}{2\\pi\\mathrm i}\\oint_{|w - z_0| = r} \\frac{f(w)}{w - z}\\,\\mathrm dw . $$",
    "name": "Cauchysche Integralformel",
    "tab": "vertiefung",
    "titel": "Satz (Cauchysche Integralformel)"
   },
   {
    "abschnitt": "Ableitungen und Taylorreihen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "f^{(n)}(z) = \\frac{n!}{2\\pi\\mathrm i}\\oint_{|w - z_0| = r} \\frac{f(w)}{(w - z)^{n+1}}\\,\\mathrm dw .",
     "\\begin{gathered} f(z) = \\sum_{n=0}^\\infty a_n (z - z_0)^n, \\\\ a_n = \\frac{f^{(n)}(z_0)}{n!} = \\frac{1}{2\\pi\\mathrm i}\\oint \\frac{f(w)}{(w - z_0)^{n+1}}\\,\\mathrm dw , \\end{gathered}"
    ],
    "html": "<p>Jede holomorphe Funktion ist beliebig oft komplex differenzierbar,\nund</p>\n$$ f^{(n)}(z) = \\frac{n!}{2\\pi\\mathrm i}\\oint_{|w - z_0| = r} \\frac{f(w)}{(w - z)^{n+1}}\\,\\mathrm dw . $$\n<p>Um jeden Punkt $z_0 \\in D$ wird $f$ durch seine Taylorreihe\ndargestellt,</p>\n$$ \\begin{gathered} f(z) = \\sum_{n=0}^\\infty a_n (z - z_0)^n, \\\\ a_n = \\frac{f^{(n)}(z_0)}{n!} = \\frac{1}{2\\pi\\mathrm i}\\oint \\frac{f(w)}{(w - z_0)^{n+1}}\\,\\mathrm dw , \\end{gathered} $$\n<p>und die Reihe konvergiert auf der größten offenen Kreisscheibe um\n$z_0$, die noch in $D$ liegt.</p>",
    "name": "Ableitungen und Taylorreihen",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Identitätssatz und Maximumprinzip",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Stimmen zwei holomorphe Funktionen auf einem Gebiet $G$ auf einer\nMenge überein, die einen Häufungspunkt in $G$ hat (etwa auf einem\nStück Kurve oder auf $1/n$, $n \\in \\mathbb N$), so sind sie auf ganz\n$G$ gleich.</p>",
    "name": "Identitätssatz",
    "tab": "vertiefung",
    "titel": "Identitätssatz"
   },
   {
    "abschnitt": "Identitätssatz und Maximumprinzip",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Hat $|f|$ für $f \\in H(G)$ ein lokales Maximum in $G$, so ist $f$\nkonstant. Ist $G$ beschränkt und $f$ auf dem Abschluss stetig, so nimmt\n$|f|$ sein Maximum über den Abschluss daher auf dem Rand an.</p>",
    "name": "Maximumprinzip",
    "tab": "vertiefung",
    "titel": "Maximumprinzip"
   }
  ],
  "symbole": {
   "D": "offene Menge",
   "E": "Energie",
   "F": "Stammfunktion bzw. komplexes Potential",
   "F′": "Ableitung von F (Stammfunktion bzw. komplexes Potential)",
   "G": "Gebiet",
   "H": "H(D): Menge der holomorphen Funktionen auf D",
   "L": "Länge des Weges",
   "M": "obere Schranke für |f|",
   "Q": "Quellstärke (Fluss nach außen pro Tiefe)",
   "T": "Temperatur",
   "U": "Anströmgeschwindigkeit",
   "U_r": "offene Kreisscheibe mit Radius r",
   "a": "Anfang des Parameterintervalls",
   "a_n": "n-ter Taylorkoeffizient",
   "b": "Ende des Parameterintervalls bzw. Verschiebung",
   "c": "Konstante",
   "e": "Eulersche Zahl",
   "f": "holomorphe Funktion",
   "f′": "Ableitung von f (holomorphe Funktion)",
   "f′′": "zweite Ableitung von f (holomorphe Funktion)",
   "g": "Hilfsfunktion",
   "g′": "Ableitung von g (Hilfsfunktion)",
   "h": "kleiner komplexer Zuwachs",
   "i": "imaginäre Einheit",
   "k": "Wellenzahl",
   "k_B": "Boltzmann-Konstante",
   "n": "ganze Zahl bzw. Windungszahl n(γ, z)",
   "p": "Polynom",
   "r": "Radius des Kreises",
   "s": "Wegelement (Vektor)",
   "t": "Parameter des Weges",
   "v": "Imaginärteil",
   "v_r": "radiale Geschwindigkeit",
   "v_x": "Geschwindigkeitskomponente in x-Richtung",
   "v_y": "Geschwindigkeitskomponente in y-Richtung",
   "v_θ": "Geschwindigkeit in Umlaufrichtung",
   "w": "Integrationsvariable auf dem Weg",
   "x": "reelle Variable bzw. Realteil",
   "y": "Imaginärteil",
   "z": "komplexe Zahl, Punkt der Ebene",
   "z_0": "Mittelpunkt bzw. Entwicklungspunkt",
   "γ": "Weg (Kurve) in der Ebene",
   "γ′": "Ableitung von γ nach t, Tangentialvektor des Wegs",
   "γ′_1": "Ableitung des ersten Wegs γ₁ nach t",
   "ε": "kleine positive Zahl",
   "μ": "chemisches Potential",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ρ": "Dichte der Luft",
   "σ": "Breite des Wellenpakets",
   "ψ": "Wellenfunktion des Pakets",
   "ψ̂": "Fourier-Transformierte von ψ",
   "◌̄": "komplex konjugiert"
  }
 },
 "charakteristiken": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial t} + c\\,\\frac{\\partial u}{\\partial x} = 0"
    ],
    "grund": true,
    "html": "<p>Die Änderung an einem\nfesten Ort entsteht nur dadurch, dass die Strömung das Profil\nvorbeischiebt.</p>",
    "name": "Transportgleichung",
    "tab": "verstehen",
    "titel": "Transportgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(x, t) = u_0(x - ct)"
    ],
    "grund": true,
    "html": "<p>Der Wert an der\nStelle $x$ zur Zeit $t$ ist der Anfangswert dort, wo die\nCharakteristik zur Zeit null losging.</p>",
    "name": "Lösung der Transportgleichung",
    "tab": "verstehen",
    "titel": "Lösung der Transportgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial t} + u\\,\\frac{\\partial u}{\\partial x} = 0"
    ],
    "grund": true,
    "html": "<p>Jeder Wert wandert mit\nseiner eigenen Geschwindigkeit. Wo höhere Werte hinter niedrigeren\nliegen, holen sie auf.</p>",
    "name": "Burgers-Gleichung",
    "tab": "verstehen",
    "titel": "Burgers-Gleichung"
   },
   {
    "abschnitt": "Lineare Gleichungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "x'(s) = a(x, y), \\qquad y'(s) = b(x, y),",
     "\\frac{\\mathrm d}{\\mathrm ds}\\,u\\bigl(x(s), y(s)\\bigr) = c\\,u + d ."
    ],
    "html": "<p>Ist $s \\mapsto \\bigl(x(s), y(s)\\bigr)$ eine Lösung des\n<strong>charakteristischen Systems</strong>\n$$ x'(s) = a(x, y), \\qquad y'(s) = b(x, y), $$\nso erfüllt jede Lösung $u \\in C^1$ längs dieser Kurve\n$$ \\frac{\\mathrm d}{\\mathrm ds}\\,u\\bigl(x(s), y(s)\\bigr) = c\\,u + d . $$\nDie Kurven heißen <strong>Charakteristiken</strong>.</p>",
    "name": "Charakteristikenmethode",
    "tab": "vertiefung",
    "titel": "Satz (Charakteristikenmethode)"
   },
   {
    "abschnitt": "Das Anfangswertproblem",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\det\\begin{pmatrix} a & b \\\\ x_0'(\\tau_0) & y_0'(\\tau_0) \\end{pmatrix} \\ne 0,"
    ],
    "html": "<p>Sind $\\Gamma$ und $h$ stetig differenzierbar und ist $\\Gamma$ in einem Punkt $\\tau_0$ <strong>nicht\ncharakteristisch</strong>, das heißt\n$$ \\det\\begin{pmatrix} a & b \\\\ x_0'(\\tau_0) & y_0'(\\tau_0) \\end{pmatrix} \\ne 0, $$\nso hat das Anfangswertproblem in einer Umgebung von\n$\\bigl(x_0(\\tau_0), y_0(\\tau_0)\\bigr)$ genau eine Lösung\n$u \\in C^1$.</p>",
    "name": "Lokale Lösbarkeit",
    "tab": "vertiefung",
    "titel": "Satz (lokale Lösbarkeit)"
   },
   {
    "abschnitt": "Die Burgers-Gleichung und das Brechen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "t_* = -\\frac{1}{\\inf_x u_0'(x)} ,"
    ],
    "html": "<p>Sei $u_0 \\in C^1$ beschränkt mit beschränkter Ableitung. Die\nBurgers-Gleichung hat genau dann für alle $t \\gt 0$ eine\nklassische Lösung, wenn $u_0' \\ge 0$. Sonst existiert sie bis zur\n<strong>Brechzeit</strong>\n$$ t_* = -\\frac{1}{\\inf_x u_0'(x)} , $$\nund für $t \\to t_*$ wächst die Steigung über alle Grenzen.</p>",
    "name": "Brechzeit",
    "tab": "vertiefung",
    "titel": "Satz (Brechzeit)"
   },
   {
    "abschnitt": "Erhaltungsform und Stöße",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "s = \\frac{F(u_L) - F(u_R)}{u_L - u_R} ."
    ],
    "html": "<p>Ein Sprung in einer schwachen Lösung von $u_t + F(u)_x = 0$ läuft\nmit\n$$ s = \\frac{F(u_L) - F(u_R)}{u_L - u_R} . $$\nFür Burgers ist $s = \\tfrac12(u_L + u_R)$.</p>",
    "name": "Rankine-Hugoniot",
    "tab": "vertiefung",
    "titel": "Satz (Rankine-Hugoniot)"
   }
  ],
  "symbole": {
   "C": "Raum der stetig differenzierbaren Funktionen",
   "F": "Flussfunktion",
   "F′": "Ableitung von F (Flussfunktion)",
   "H": "Hamiltonfunktion",
   "N": "Brechzahl",
   "S": "Wirkungsfunktion bzw. Phase",
   "U": "Lösung als Funktion der Parameter (s, τ)",
   "a": "Koeffizient vor ∂u/∂x",
   "b": "Koeffizient vor ∂u/∂y",
   "c": "Transportgeschwindigkeit bzw. Koeffizient",
   "c_0": "Schallgeschwindigkeit ohne Welle",
   "d": "Quellterm",
   "e": "Eulersche Zahl",
   "f": "Verteilungsfunktion im Phasenraum",
   "h": "Anfangswerte auf der Kurve Γ",
   "i": "imaginäre Einheit",
   "k": "Wellenzahl",
   "m": "Masse",
   "p": "Impuls",
   "p̂": "Amplitude des Schalldrucks",
   "q": "Verkehrsfluss ρ v (Fahrzeuge pro Zeit)",
   "q′": "Ableitung des Flusses q nach der Dichte ρ, Geschwindigkeit von Störungen",
   "s": "Kurvenparameter bzw. Geschwindigkeit des Stoßes",
   "t": "Zeit",
   "t_∗": "Brechzeit",
   "t′": "Ableitung der Zeit t entlang der Charakteristik",
   "u": "gesuchte Größe (Konzentration, Geschwindigkeit, Dichte)",
   "u_0": "Anfangsprofil u(x, 0)",
   "u_L": "Wert links vom Stoß",
   "u_R": "Wert rechts vom Stoß",
   "u′": "Ableitung von u entlang der Charakteristik",
   "u′_0": "Ableitung von u_0 (Anfangsprofil)",
   "v": "Geschwindigkeit",
   "v_max": "Höchstgeschwindigkeit bei leerer Straße",
   "x": "Ort bzw. erste Koordinate",
   "x_0": "Startpunkt einer Charakteristik",
   "x′": "Ableitung von x entlang der Charakteristik",
   "x′_0": "Ableitung der Anfangskurve x₀(τ)",
   "y": "zweite Koordinate",
   "y′": "Ableitung von y entlang der Charakteristik",
   "y′_0": "Ableitung der Anfangskurve y₀(τ)",
   "z": "dritte Koordinate (Drehachse)",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "β": "Nichtlinearitätsparameter (γ + 1)/2",
   "γ": "Adiabatenexponent",
   "λ": "Abbaurate",
   "μ": "Vorsilbe Mikro (10⁻⁶)",
   "ξ": "mitbewegte Koordinate x − c₀t",
   "π": "Kreiszahl",
   "ρ": "Verkehrsdichte bzw. Massendichte",
   "ρ_max": "Dichte im Stillstand (Stoßstange an Stoßstange)",
   "τ": "Parameter längs der Anfangskurve",
   "ω": "Kreisfrequenz",
   "◌̂": "als Operator"
  }
 },
 "coulomb": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = n e"
    ],
    "grund": true,
    "html": "<p>Jede Ladung $Q$ ist ein ganzzahliges Vielfaches $n$ der\nElementarladung $e$, der Ladung eines Protons.</p>",
    "name": "Ladung in Portionen",
    "tab": "verstehen",
    "titel": "Ladung in Portionen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1 Q_2}{r^2}"
    ],
    "grund": true,
    "html": "<p>Die Kraft $F$ zwischen zwei Ladungen $Q_1$ und $Q_2$ wächst mit ihrem\nProdukt und fällt mit dem Quadrat des Abstands $r$. $\\varepsilon_0$ ist eine Naturkonstante, die\nelektrische Feldkonstante.</p>",
    "name": "Coulomb-Gesetz",
    "tab": "verstehen",
    "titel": "Coulomb-Gesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F} = q\\,\\vec{E}"
    ],
    "grund": true,
    "html": "<p>Eine Probeladung $q$ erfährt am Ort mit der Feldstärke\n$\\vec{E}$ diese Kraft $\\vec{F}$. Bei negativer Ladung zeigt die Kraft entgegen dem Feld.</p>",
    "name": "Kraft im elektrischen Feld",
    "tab": "verstehen",
    "titel": "Kraft im elektrischen Feld"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}"
    ],
    "grund": true,
    "html": "<p>Die Feldstärke um eine Ladung $Q$ nimmt mit dem Quadrat des\nAbstands $r$ ab, genau wie die Coulomb-Kraft.</p>",
    "name": "Feld einer Punktladung",
    "tab": "verstehen",
    "titel": "Feld einer Punktladung"
   },
   {
    "abschnitt": "Das Coulomb-Gesetz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\vec{F}_{12} = -\\vec{F}_{21}"
    ],
    "html": "<p>(1) Sie ist proportional zu $Q_1 Q_2$. (2) Sie fällt mit\n$1/r^2$ ab. (3) Sie wirkt längs der Verbindungslinie, ist also\neine Zentralkraft. (4) Sie hängt nur vom Differenzvektor\n$\\vec{r}_1 - \\vec{r}_2$ ab, ist also translationsinvariant.\n(5) Es gilt actio = reactio: $\\vec{F}_{12} = -\\vec{F}_{21}$.</p>",
    "name": "Eigenschaften der Coulomb-Kraft",
    "tab": "vertiefung",
    "titel": "Eigenschaften der Coulomb-Kraft"
   },
   {
    "abschnitt": "Das Feld einer geladenen Platte",
    "art": "",
    "aus_text": true,
    "formeln": [
     "E = \\sigma/(2\\varepsilon_0)",
     "E = \\sigma/\\varepsilon_0"
    ],
    "html": "<p>Coulomb-Gesetz: $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1 Q_2}{r^2}$,\nabstoßend bei gleichem Vorzeichen. Feld einer Punktladung:\n$E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}$. Felder und Kräfte mehrerer\nLadungen addieren sich als Vektoren. Eine unendliche Platte erzeugt\n$E = \\sigma/(2\\varepsilon_0)$, ein Plattenkondensator\n$E = \\sigma/\\varepsilon_0$. Das Coulomb-Gesetz setzt ruhende Ladungen\nund das Vakuum voraus.</p>",
    "name": "Das Feld einer geladenen Platte",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "E": "elektrische Feldstärke",
   "F": "Kraft",
   "G": "Gravitationskonstante, 6,674·10⁻¹¹ m³/(kg s²)",
   "L": "Fadenlänge",
   "N": "Anzahl der Ladungen",
   "Q": "Ladung (Quellladung)",
   "Q_1": "Ladung 1",
   "Q_2": "Ladung 2",
   "Q_i": "Ladung Nummer i",
   "R": "Ortsvektor des Aufpunkts (Vertiefung) bzw. Radius der Scheibe (Aufgabe 6)",
   "T": "Fadenkraft",
   "V": "Volumen",
   "a": "Höhe des Aufpunkts über der Platte bzw. halber Abstand der beiden Ladungen (Aufgabe 5)",
   "b": "Abstand zwischen Aufpunkt und Flächenelement",
   "d": "Abstand der Platten bzw. Kugeln",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "g": "Erdbeschleunigung",
   "i": "Nummer der Ladung",
   "j": "Stromdichte",
   "m": "Masse",
   "m_e": "Elektronenmasse",
   "m_p": "Protonenmasse",
   "n": "Anzahl der Elementarladungen",
   "q": "Probeladung",
   "r": "Abstand",
   "r_0": "Ortsvektor der Punktladung",
   "r_1": "Ortsvektor der Ladung 1",
   "r_12": "Vektor von Ladung 2 zu Ladung 1",
   "r_2": "Ortsvektor der Ladung 2",
   "r_i": "Ortsvektor der Ladung Nummer i",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "r̂_12": "Einheitsvektor von Ladung 2 zu Ladung 1",
   "s": "Seitenlänge",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "Ortskoordinate",
   "y": "Abstand von der Verbindungslinie der Ladungen",
   "z": "Abstand auf der Achse",
   "α": "Winkel zwischen Senkrechter und Verbindungslinie",
   "β": "Winkel des Feldes gegen die x-Achse",
   "δ": "Diracsche Deltafunktion",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "θ": "Auslenkwinkel des Fadens",
   "λ": "Bahnparameter entlang der Feldlinie",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Raumladungsdichte",
   "σ": "Flächenladungsdichte",
   "φ": "Azimutwinkel um die Senkrechte"
  }
 },
 "determinanten": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc"
    ],
    "grund": true,
    "html": "<p>Die Fläche des\nParallelogramms aus den Spalten, mit Vorzeichen für den\nUmlaufsinn.</p>",
    "name": "Determinante in der Ebene",
    "tab": "verstehen",
    "titel": "Determinante in der Ebene"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\det(\\vec a, \\vec b, \\vec c) = \\vec a \\cdot (\\vec b \\times \\vec c)"
    ],
    "grund": true,
    "html": "<p>Im Raum ist die Determinante der\ndrei Spalten das Volumen des Spats, das man auch mit Kreuz- und\nSkalarprodukt ausrechnen kann.</p>",
    "name": "Spatprodukt",
    "tab": "verstehen",
    "titel": "Spatprodukt"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\det(AB) = \\det A \\cdot \\det B \\\\ A \\text{ umkehrbar} \\iff \\det A \\ne 0 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Hintereinander ausgeführte Abbildungen multiplizieren ihre\nVolumenfaktoren; eine Abbildung mit Faktor null lässt sich nicht\nrückgängig machen.</p>",
    "name": "Produktsatz und Invertierbarkeit",
    "tab": "verstehen",
    "titel": "Produktsatz und Invertierbarkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\det A = \\sum_{\\sigma \\in S_n} \\operatorname{sgn}(\\sigma)\\, a_{\\sigma(1)1}\\, a_{\\sigma(2)2} \\cdots a_{\\sigma(n)n}"
    ],
    "grund": true,
    "html": "<p>Summe über alle Arten, aus\njeder Spalte genau einen Eintrag in einer anderen Zeile zu\nwählen; das Vorzeichen zählt, wie oft man dafür Zeilen\nvertauschen muss.</p>",
    "name": "Leibniz-Formel",
    "tab": "verstehen",
    "titel": "Leibniz-Formel"
   },
   {
    "abschnitt": "Wie rechnet man sie schnell aus?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Die Determinante einer Matrix ist das Volumen des Spats aus\nihren Spalten, mit Vorzeichen für die Händigkeit. Sie ist auch\nder Faktor, um den die Abbildung Volumina streckt.</li>\n<li>Sie ist in jeder Spalte linear, verschwindet bei zwei gleichen\nSpalten und ist für die Einheitsmatrix eins. Diese Regeln legen\nsie eindeutig fest.</li>\n<li>Determinante null heißt: Spalten abhängig, Matrix nicht\numkehrbar, $Ax = 0$ hat Lösungen außer der Null.</li>\n<li>Ausrechnen mit dem Gauß-Verfahren: Dreiecksform, Produkt der\nDiagonale, ein Minus je Zeilentausch.</li>\n</ul>",
    "name": "Wie rechnet man sie schnell aus?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Permutationen und Signum",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\operatorname{sgn}(\\sigma) = \\prod_{1 \\le i \\lt j \\le n} \\frac{\\sigma(j) - \\sigma(i)}{j - i}, \\\\ \\operatorname{sgn}(\\sigma\\tau) = \\operatorname{sgn}(\\sigma)\\operatorname{sgn}(\\tau) . \\end{gathered}"
    ],
    "html": "<p>Ein <strong>Fehlstand</strong> von $\\sigma$ ist ein Paar $i \\lt j$\nmit $\\sigma(i) \\gt \\sigma(j)$. Bei $m$ Fehlständen ist\n$\\operatorname{sgn}(\\sigma) = (-1)^m$. Es gilt\n$$ \\begin{gathered} \\operatorname{sgn}(\\sigma) = \\prod_{1 \\le i \\lt j \\le n} \\frac{\\sigma(j) - \\sigma(i)}{j - i}, \\\\ \\operatorname{sgn}(\\sigma\\tau) = \\operatorname{sgn}(\\sigma)\\operatorname{sgn}(\\tau) . \\end{gathered} $$\nJede Transposition hat Signum $-1$. Ist $\\sigma$ ein Produkt von\n$m$ Transpositionen, so ist $\\operatorname{sgn}\\sigma = (-1)^m$;\ndie Zerlegung ist nicht eindeutig, ihre Parität schon.</p>",
    "name": "Signum",
    "tab": "vertiefung",
    "titel": "Definition und Satz (Signum)"
   },
   {
    "abschnitt": "Determinantenfunktionen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\dim V = n",
     "\\omega(a_1, \\dots, a_n) = 0"
    ],
    "html": "<p>Sei $\\dim V = n$. Eine Abbildung $\\omega: V^n \\to K$ heißt\n<strong>multilinear</strong>, wenn sie in jedem Argument linear ist,\nund <strong>alternierend</strong>, wenn\n$\\omega(a_1, \\dots, a_n) = 0$ ist, sobald zwei Argumente gleich\nsind. Eine multilineare, alternierende Abbildung heißt\n<strong>Determinantenfunktion</strong>.</p>",
    "name": "Determinantenfunktion",
    "tab": "vertiefung",
    "titel": "Definition (Determinantenfunktion)"
   },
   {
    "abschnitt": "Die Leibniz-Formel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\det A &= \\det(a_1, \\dots, a_n) \\\\ &= \\sum_{\\sigma \\in S_n} \\operatorname{sgn}(\\sigma)\\, a_{\\sigma(1)1} \\cdots a_{\\sigma(n)n} . \\end{aligned}"
    ],
    "html": "<p>Jede Determinantenfunktion auf $K^n$ ist\n$\\omega = \\omega(e_1, \\dots, e_n) \\cdot \\det$ mit\n$$ \\begin{aligned} \\det A &= \\det(a_1, \\dots, a_n) \\\\ &= \\sum_{\\sigma \\in S_n} \\operatorname{sgn}(\\sigma)\\, a_{\\sigma(1)1} \\cdots a_{\\sigma(n)n} . \\end{aligned} $$\nUmgekehrt ist $\\det$ eine Determinantenfunktion mit\n$\\det E_n = 1$, und sie ist die einzige mit dieser Normierung.</p>",
    "name": "Existenz und Eindeutigkeit, Leibniz-Formel",
    "tab": "vertiefung",
    "titel": "Satz (Existenz und Eindeutigkeit, Leibniz-Formel)"
   },
   {
    "abschnitt": "Rechenregeln",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\det(\\alpha A) = \\alpha^n \\det A",
     "\\det(A^{-1}) = 1/\\det A",
     "\\det(A^{\\mathsf T}) = \\det A",
     "\\det A = a_{11} a_{22} \\cdots a_{nn}",
     "\\det\\begin{pmatrix} A_1 & C \\\\ 0 & A_2 \\end{pmatrix} = \\det A_1 \\cdot \\det A_2"
    ],
    "html": "<ol>\n<li>$\\det(\\alpha A) = \\alpha^n \\det A$.</li>\n<li>$\\det(AB) = \\det A \\cdot \\det B$ (Produktsatz).</li>\n<li>$A$ ist genau dann invertierbar, wenn $\\det A \\ne 0$; dann\nist $\\det(A^{-1}) = 1/\\det A$.</li>\n<li>$\\det(A^{\\mathsf T}) = \\det A$. Alles über Spalten gilt\ndaher auch für Zeilen.</li>\n<li>Für eine obere oder untere Dreiecksmatrix ist\n$\\det A = a_{11} a_{22} \\cdots a_{nn}$.</li>\n<li>Für eine Blockdreiecksmatrix mit quadratischen Blöcken\n$A_1$, $A_2$ gilt\n$\\det\\begin{pmatrix} A_1 & C \\\\ 0 & A_2 \\end{pmatrix} = \\det A_1 \\cdot \\det A_2$.</li>\n</ol>",
    "name": "Eigenschaften der Determinante",
    "tab": "vertiefung",
    "titel": "Satz (Eigenschaften der Determinante)"
   },
   {
    "abschnitt": "Laplace-Entwicklung und Adjunkte",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\alpha_{ij} = (-1)^{i+j}\\det A'_{ij}",
     "A^{\\mathrm{ad}} = (\\alpha_{ji})_{ij}"
    ],
    "html": "<p>$A'_{ij} \\in K^{(n-1) \\times (n-1)}$ entsteht aus $A$ durch\nStreichen von Zeile $i$ und Spalte $j$. Der\n<strong>Cofaktor</strong> ist\n$\\alpha_{ij} = (-1)^{i+j}\\det A'_{ij}$, und die\n<strong>Adjunkte</strong> ist die transponierte Cofaktormatrix,\n$A^{\\mathrm{ad}} = (\\alpha_{ji})_{ij}$.</p>",
    "name": "Cofaktor, Adjunkte",
    "tab": "vertiefung",
    "titel": "Definition (Cofaktor, Adjunkte)"
   },
   {
    "abschnitt": "Laplace-Entwicklung und Adjunkte",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\det A &= \\sum_{j=1}^n (-1)^{i+j} a_{ij} \\det A'_{ij} \\\\ &= \\sum_{i=1}^n (-1)^{i+j} a_{ij} \\det A'_{ij} . \\end{aligned}"
    ],
    "html": "<p>$A\\,A^{\\mathrm{ad}} = A^{\\mathrm{ad}}A = \\det(A)\\,E_n$. Die\nDiagonale dieser Gleichung ist die Entwicklung nach Zeile $i$\nbzw. Spalte $j$:\n$$ \\begin{aligned} \\det A &= \\sum_{j=1}^n (-1)^{i+j} a_{ij} \\det A'_{ij} \\\\ &= \\sum_{i=1}^n (-1)^{i+j} a_{ij} \\det A'_{ij} . \\end{aligned} $$\nFür invertierbares $A$ folgt\n$A^{-1} = \\frac{1}{\\det A}\\,A^{\\mathrm{ad}}$.</p>",
    "name": "Adjunkte und Laplace-Entwicklung",
    "tab": "vertiefung",
    "titel": "Satz (Adjunkte und Laplace-Entwicklung)"
   },
   {
    "abschnitt": "Die Cramersche Regel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x_i = \\frac{\\det(a_1, \\dots, a_{i-1},\\, b,\\, a_{i+1}, \\dots, a_n)}{\\det A}, \\\\ i = 1, \\dots, n , \\end{gathered}"
    ],
    "html": "<p>Ist $\\det A \\ne 0$, so hat $Ax = b$ die eindeutige Lösung\n$$ \\begin{gathered} x_i = \\frac{\\det(a_1, \\dots, a_{i-1},\\, b,\\, a_{i+1}, \\dots, a_n)}{\\det A}, \\\\ i = 1, \\dots, n , \\end{gathered} $$\ndas heißt, im Zähler ist die Spalte $i$ durch $b$ ersetzt.</p>",
    "name": "Cramersche Regel",
    "tab": "vertiefung",
    "titel": "Satz (Cramersche Regel)"
   },
   {
    "abschnitt": "Die Vandermonde-Determinante",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\det\\begin{pmatrix} 1 & 1 & \\cdots & 1 \\\\ \\alpha_1 & \\alpha_2 & \\cdots & \\alpha_n \\\\ \\vdots & \\vdots & & \\vdots \\\\ \\alpha_1^{n-1} & \\alpha_2^{n-1} & \\cdots & \\alpha_n^{n-1} \\end{pmatrix} \\\\ &\\quad = \\prod_{1 \\le i \\lt j \\le n} (\\alpha_j - \\alpha_i) \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} &\\det\\begin{pmatrix} 1 & 1 & \\cdots & 1 \\\\ \\alpha_1 & \\alpha_2 & \\cdots & \\alpha_n \\\\ \\vdots & \\vdots & & \\vdots \\\\ \\alpha_1^{n-1} & \\alpha_2^{n-1} & \\cdots & \\alpha_n^{n-1} \\end{pmatrix} \\\\ &\\quad = \\prod_{1 \\le i \\lt j \\le n} (\\alpha_j - \\alpha_i) \\end{aligned} $$",
    "name": "Vandermonde",
    "tab": "vertiefung",
    "titel": "Satz (Vandermonde)"
   }
  ],
  "symbole": {
   "A": "quadratische Matrix (A′ mit Index: Streichmatrix, Aᵃᵈ: Adjunkte)",
   "A_1": "quadratischer Diagonalblock",
   "A_2": "quadratischer Diagonalblock",
   "A_n": "alternierende Gruppe (gerade Permutationen)",
   "B": "quadratische Matrix",
   "C": "Matrixblock",
   "E_2": "2×2-Einheitsmatrix",
   "E_3": "3×3-Einheitsmatrix",
   "E_n": "n×n-Einheitsmatrix",
   "F": "lineare Abbildung (Endomorphismus)",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "Q": "orthogonale Matrix",
   "S_3": "Permutationen von drei Elementen",
   "S_n": "symmetrische Gruppe (alle Permutationen von n Elementen)",
   "T": "Basiswechselmatrix",
   "V": "Vektorraum bzw. Volumen",
   "X": "Basis",
   "a": "Vektor (Kante) bzw. Matrixeintrag",
   "a_1": "erste Spalte",
   "a_11": "Eintrag oben links",
   "a_i": "i-te Spalte",
   "a_ij": "Eintrag in Zeile i, Spalte j",
   "a_j": "j-te Spalte",
   "a_n": "n-te Spalte",
   "a_nn": "letzter Diagonaleintrag",
   "a_σ(1)1": "Eintrag der ersten Spalte in Zeile σ(1)",
   "a_σ(2)2": "Eintrag der zweiten Spalte in Zeile σ(2)",
   "a_σ(n)n": "Eintrag der n-ten Spalte in Zeile σ(n)",
   "b": "Vektor (Kante) bzw. rechte Seite",
   "c": "Vektor (Kante) bzw. Matrixeintrag",
   "d": "Matrixeintrag",
   "e_1": "erster Standardbasisvektor",
   "e_i": "i-ter Standardbasisvektor",
   "e_i1": "Standardbasisvektor (vom ersten Argument gewählt)",
   "e_in": "Standardbasisvektor (vom n-ten Argument gewählt)",
   "e_n": "n-ter Standardbasisvektor",
   "e_σ(1)": "Standardbasisvektor Nummer σ(1)",
   "e_σ(n)": "Standardbasisvektor Nummer σ(n)",
   "i": "Index (meist Zeile)",
   "j": "Index (meist Spalte)",
   "k": "Index",
   "m": "Zahl der Fehlstände bzw. Transpositionen",
   "n": "Größe der Matrix",
   "p": "Impuls im Phasenraum",
   "q": "Ort im Phasenraum",
   "r": "Radius",
   "x": "Lösungsvektor",
   "x_i": "i-te Unbekannte",
   "x_j": "j-te Unbekannte",
   "α": "Skalar",
   "α_i": "Stützstelle",
   "α_ij": "Cofaktor (−1)^(i+j) det A′_ij",
   "α_j": "Stützstelle",
   "α_ji": "Cofaktor (Zeile j, Spalte i)",
   "α_jk": "Cofaktor (Zeile j, Spalte k)",
   "α_n": "Stützstelle",
   "δ_ik": "Kronecker-Delta",
   "λ": "Skalar",
   "π": "Kreiszahl",
   "σ": "Permutation",
   "τ": "Permutation bzw. Transposition",
   "φ": "Polarwinkel",
   "ψ": "Mehrteilchen-Wellenfunktion",
   "ω": "Determinantenfunktion",
   "◌̄": "komplex konjugiert"
  }
 },
 "dgl-elementar": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_{y_0}^{y(t)} \\frac{\\mathrm dx}{h(x)} = \\int_{t_0}^{t} g(s)\\,\\mathrm ds"
    ],
    "grund": true,
    "html": "<p>Für\n$y' = g(t)\\,h(y)$ mit dem Startwert $y(t_0) = y_0$. Man löst\ndie Gleichung danach nach $y(t)$ auf.</p>",
    "name": "Trennung der Variablen",
    "tab": "verstehen",
    "titel": "Trennung der Variablen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v(t) = v_\\infty \\tanh\\frac{g\\,t}{v_\\infty}"
    ],
    "grund": true,
    "html": "<p>So wächst die\nGeschwindigkeit des Springers aus der Ruhe; für große $t$ geht\nder Tangens hyperbolicus gegen $1$.</p>",
    "name": "Fall mit Luftwiderstand",
    "tab": "verstehen",
    "titel": "Fall mit Luftwiderstand"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} y(t) = \\mathrm e^{A(t)}\\,y_0 + \\int_{t_0}^{t} \\mathrm e^{A(t) - A(s)}\\,b(s)\\,\\mathrm ds \\\\ A(t) = \\int_{t_0}^{t} a(s)\\,\\mathrm ds \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Lösung von\n$y' = a(t)\\,y + b(t)$ mit $y(t_0) = y_0$: der abklingende\noder wachsende Anfangswert plus die Summe der Antworten auf\nden Antrieb.</p>",
    "name": "Variation der Konstanten",
    "tab": "verstehen",
    "titel": "Variation der Konstanten"
   },
   {
    "abschnitt": "Was tun, wenn nichts davon passt?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Das Richtungsfeld zeigt Gleichgewichte und das Verhalten der\nLösungen, bevor man rechnet.</li>\n<li>Ist die rechte Seite ein Produkt aus einem Faktor in $t$ und\neinem in $y$, trennt man die Variablen und integriert.</li>\n<li>Lineare Gleichungen löst die Variation der Konstanten; ihre\nLösungen existieren, solange die Koeffizienten stetig sind.</li>\n<li>Substitutionen führen weitere Typen auf diese beiden zurück.\nNichtlineare Lösungen können in endlicher Zeit unendlich\nwerden.</li>\n</ul>",
    "name": "Was tun, wenn nichts davon passt?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Begriffe",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "F\\bigl(t, y(t), y'(t), \\dots, y^{(n)}(t)\\bigr) = 0, \\qquad t \\in I,"
    ],
    "html": "<p>Eine <strong>gewöhnliche Differentialgleichung</strong> der\nOrdnung $n$ ist eine Gleichung\n$$ F\\bigl(t, y(t), y'(t), \\dots, y^{(n)}(t)\\bigr) = 0, \\qquad t \\in I, $$\nfür eine gesuchte Funktion $y: I \\to \\mathbb R^d$; $n$ ist die\nhöchste vorkommende Ableitung. Sie heißt <strong>explizit</strong>,\nwenn sie nach der höchsten Ableitung aufgelöst ist,\n$y^{(n)} = f(t, y, \\dots, y^{(n-1)})$, <strong>autonom</strong>,\nwenn $t$ nicht explizit vorkommt, und <strong>skalar</strong> für\n$d = 1$; für $d \\gt 1$ ist sie ein System.</p>",
    "name": "Begriffe",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Begriffe",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "y' = f(t, y), \\qquad y(t_0) = y_0 ."
    ],
    "html": "<p>Sei $(t_0, y_0) \\in D$. Eine <strong>Lösung</strong> von\n$y' = f(t, y)$ ist eine stetig differenzierbare Funktion\n$u: J \\to \\mathbb R^d$ auf einem Intervall $J \\subseteq I$ mit\n$(t, u(t)) \\in D$ und $u'(t) = f(t, u(t))$ für alle $t \\in J$.\nGilt zusätzlich $t_0 \\in J$ und $u(t_0) = y_0$, so löst $u$ das\n<strong>Anfangswertproblem</strong>\n$$ y' = f(t, y), \\qquad y(t_0) = y_0 . $$\nEine Lösung $\\tilde u: \\tilde J \\to \\mathbb R^d$ mit\n$J \\subseteq \\tilde J$ und $\\tilde u|_J = u$ heißt\n<strong>Fortsetzung</strong> von $u$. $u$ heißt\n<strong>maximal</strong>, wenn es keine echte Fortsetzung gibt,\nund <strong>global</strong>, wenn $J = I$.</p>",
    "name": "Anfangswertproblem und Lösung",
    "tab": "vertiefung",
    "titel": "Definition (Anfangswertproblem und Lösung)"
   },
   {
    "abschnitt": "Trennung der Variablen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "G(t) = \\int_{t_0}^{t} g(s)\\,\\mathrm ds, \\qquad H(y) = \\int_{y_0}^{y} \\frac{\\mathrm dx}{h(x)}"
    ],
    "html": "<p>Sei $g: I \\to \\mathbb R$ stetig, $\\Omega \\subseteq \\mathbb R$\noffen, $h: \\Omega \\to \\mathbb R$ stetig, $t_0 \\in I$,\n$y_0 \\in \\Omega$ und $h(y_0) \\ne 0$. Mit\n$$ G(t) = \\int_{t_0}^{t} g(s)\\,\\mathrm ds, \\qquad H(y) = \\int_{y_0}^{y} \\frac{\\mathrm dx}{h(x)} $$\ngibt es ein in $I$ offenes Intervall $J \\ni t_0$, auf dem das\nAnfangswertproblem $y' = g(t)\\,h(y)$, $y(t_0) = y_0$ genau eine\nLösung hat, nämlich $u = H^{-1} \\circ G$.</p>",
    "name": "Trennung der Variablen",
    "tab": "vertiefung",
    "titel": "Satz (Trennung der Variablen)"
   },
   {
    "abschnitt": "Lineare Gleichungen und Variation der Konstanten",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "y(t) = \\mathrm e^{A(t)}\\,y_0 + \\int_{t_0}^{t} \\mathrm e^{A(t) - A(s)}\\,b(s)\\,\\mathrm ds ."
    ],
    "html": "<p>Sind $a, b: I \\to \\mathbb R$ stetig, so hat das Anfangswertproblem\n$y' = a(t)\\,y + b(t)$, $y(t_0) = y_0$ für jedes\n$(t_0, y_0) \\in I \\times \\mathbb R$ genau eine Lösung. Sie ist\nglobal, also auf ganz $I$ definiert, und lautet\n$$ y(t) = \\mathrm e^{A(t)}\\,y_0 + \\int_{t_0}^{t} \\mathrm e^{A(t) - A(s)}\\,b(s)\\,\\mathrm ds . $$</p>",
    "name": "Variation der Konstanten, Duhamel-Formel",
    "tab": "vertiefung",
    "titel": "Satz (Variation der Konstanten, Duhamel-Formel)"
   },
   {
    "abschnitt": "Exakte Gleichungen und integrierender Faktor",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm d}{\\mathrm dt} F\\bigl(t, y(t)\\bigr) = P + Q\\,y' = 0,"
    ],
    "html": "<p>Die Gleichung heißt <strong>exakt</strong>, wenn es eine stetig\ndifferenzierbare Funktion $F$ auf $G$ gibt mit\n$\\partial_t F = P$ und $\\partial_y F = Q$. Dann gilt für jede\nLösung\n$$ \\frac{\\mathrm d}{\\mathrm dt} F\\bigl(t, y(t)\\bigr) = P + Q\\,y' = 0, $$\ndie Lösungen liegen also auf den Höhenlinien\n$F(t, y) = F(t_0, y_0)$. Notwendig ist\n$\\partial_y P = \\partial_t Q$; ist $G$ sternförmig (etwa ein\nRechteck), so ist diese Bedingung auch hinreichend.</p>",
    "name": "Exakte Gleichung",
    "tab": "vertiefung",
    "titel": "Definition und Satz (exakte Gleichung)"
   }
  ],
  "symbole": {
   "A": "Stammfunktion von a bzw. Querschnitt",
   "C": "Konstante bzw. Kapazität",
   "C′": "Ableitung von C, wenn man aus der Konstante eine Funktion C(t) macht",
   "D": "Definitionsbereich der rechten Seite",
   "F": "linke Seite der allgemeinen Gleichung bzw. Potential einer exakten Gleichung",
   "G": "Stammfunktion von g bzw. Gebiet in der Ebene",
   "G′": "Ableitung von G (Stammfunktion von g)",
   "H": "Stammfunktion von 1/h",
   "H′": "Ableitung von H (Stammfunktion von 1/h)",
   "I": "Zeitintervall bzw. Stromstärke",
   "J": "Existenzintervall der Lösung",
   "K": "Kapazität der Population",
   "L": "Grenzwert bzw. Induktivität",
   "N_1": "Zahl der Mutterkerne",
   "N_2": "Zahl der Tochterkerne",
   "O": "Landau-Symbol (Größenordnung)",
   "P": "Koeffizient ohne y′",
   "Q": "Koeffizient vor y′",
   "R": "elektrischer Widerstand",
   "T": "Temperatur innen (mit Querstrich: Mittelwert; ΔT: Schwankung) bzw. Auslaufzeit",
   "T_a": "Außentemperatur",
   "T_p": "eingeschwungene (periodische) Innentemperatur",
   "T′": "beliebiger Zeitpunkt, bis zu dem der Behälter leer läuft",
   "U": "Umgebung von y₀ bzw. Spannung",
   "U_0": "Amplitude der Wechselspannung",
   "U_C": "Spannung am Kondensator",
   "V": "Bild H(U) bzw. potentielle Energie",
   "V′": "Ableitung der potentiellen Energie V nach x",
   "a": "Koeffizient vor y bzw. Lochquerschnitt",
   "b": "Antrieb (inhomogener Teil) bzw. Anteil der Zerfälle",
   "c": "Nullstelle (Gleichgewicht) bzw. Konstante",
   "d": "Anzahl der Komponenten (Dimension)",
   "e": "Eulersche Zahl",
   "f": "rechte Seite der Differentialgleichung",
   "f′": "Ableitung der rechten Seite f nach y",
   "g": "Erdbeschleunigung bzw. Zeitfaktor g(t) bei getrennten Variablen",
   "h": "Faktor h(y) bei getrennten Variablen bzw. Füllhöhe bzw. Schrittweite",
   "h_0": "Füllhöhe zu Beginn",
   "k": "Reibungskonstante bzw. Anstieg der Spannung bzw. ganze Zahl",
   "l": "Pendellänge",
   "m": "Masse bzw. Exponent",
   "n": "Ordnung bzw. Exponent",
   "s": "Integrationsvariable (Zeit) bzw. Fallweg",
   "t": "Zeit bzw. unabhängige Variable",
   "t_0": "Anfangszeitpunkt",
   "t_1": "Zeitpunkt der höchsten Außentemperatur",
   "t_95": "Zeit bis 95 % der Endgeschwindigkeit",
   "u": "Lösung bzw. neue Unbekannte nach Substitution",
   "u′": "Ableitung von u (Lösung bzw. neue Unbekannte)",
   "v": "Geschwindigkeit",
   "v_0": "Geschwindigkeit zu Beginn",
   "v_T": "Endgeschwindigkeit mit offenem Schirm",
   "v_∞": "Endgeschwindigkeit",
   "v′": "Ableitung der Geschwindigkeit v nach dem Ort x",
   "w": "Differenz zweier Lösungen bzw. Integrationsvariable",
   "w′": "Ableitung von w (neue Unbekannte, Airy-Funktion)",
   "w′′": "zweite Ableitung von w (neue Unbekannte, Airy-Funktion)",
   "x": "Integrationsvariable bzw. Ort",
   "y": "gesuchte Funktion",
   "y_0": "Anfangswert",
   "y_p": "bekannte (partikuläre) Lösung",
   "y′": "Ableitung von y (gesuchte Funktion)",
   "y′_p": "Ableitung der bekannten Lösung y_p",
   "z": "neue Unbekannte nach Substitution",
   "z′": "Ableitung von z (neue Unbekannte)",
   "α": "Koeffizient bzw. Phase",
   "β": "Koeffizient",
   "γ": "Konstante",
   "λ_1": "Zerfallskonstante der Mutter",
   "λ_2": "Zerfallskonstante der Tochter",
   "μ": "Wachstumsrate bzw. integrierender Faktor",
   "μ′": "Ableitung von μ (integrierender Faktor)",
   "π": "Kreiszahl",
   "τ": "Zeitkonstante",
   "τ′": "Zeitkonstante beim quadratischen Luftwiderstand, v_T/g",
   "φ": "Auslenkwinkel bzw. Phasenverschiebung",
   "φ′": "Ableitung von φ (noch unbekannte Funktion von t)",
   "ω": "Kreisfrequenz (bei der Temperatur: des Tagesgangs)"
  }
 },
 "dgl-hoeherer-ordnung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "P(\\lambda) = \\lambda^n + a_{n-1}\\lambda^{n-1} + \\dots + a_1\\lambda + a_0 = 0"
    ],
    "grund": true,
    "html": "<p>Jede Nullstelle\n$\\lambda$ liefert eine Lösung $\\mathrm e^{\\lambda t}$ der\nGleichung $y^{(n)} + a_{n-1}y^{(n-1)} + \\dots + a_0 y = 0$.</p>",
    "name": "Charakteristisches Polynom",
    "tab": "verstehen",
    "titel": "Charakteristisches Polynom"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\ddot y + 2\\gamma\\dot y + \\omega_0^2 y = 0, \\\\ \\lambda_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Mit\n$\\gamma = b/(2m)$ und $\\omega_0^2 = k/m$ entscheidet das\nVorzeichen unter der Wurzel zwischen Schwingen und Kriechen.</p>",
    "name": "Gedämpfter Oszillator",
    "tab": "verstehen",
    "titel": "Gedämpfter Oszillator"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y = y_\\text{h} + y_\\text{p}"
    ],
    "grund": true,
    "html": "<p>Alle Lösungen der\nGleichung mit Antrieb sind eine einzige Lösung $y_\\text{p}$ plus\nalle Lösungen $y_\\text{h}$ der Gleichung ohne Antrieb.</p>",
    "name": "Lösung mit Antrieb",
    "tab": "verstehen",
    "titel": "Lösung mit Antrieb"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\ddot y + \\omega_0^2 y = \\cos\\omega_0 t \\;\\Rightarrow\\; y_\\text{p} = \\frac{t}{2\\omega_0}\\sin\\omega_0 t"
    ],
    "grund": true,
    "html": "<p>Trifft der Antrieb\ndie Eigenfrequenz, wächst die Amplitude proportional zur\nZeit.</p>",
    "name": "Resonanz ohne Dämpfung",
    "tab": "verstehen",
    "titel": "Resonanz ohne Dämpfung"
   },
   {
    "abschnitt": "Was passiert, wenn jemand im Takt anschiebt?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Eine lineare Gleichung $n$-ter Ordnung braucht $n$\nAnfangswerte und hat $n$ unabhängige Lösungen ohne Antrieb.</li>\n<li>Bei konstanten Koeffizienten führt der Ansatz\n$\\mathrm e^{\\lambda t}$ auf ein Polynom. Komplexe Nullstellen\nbedeuten Schwingungen, doppelte einen zusätzlichen Faktor $t$.</li>\n<li>Mit Antrieb kommt zu den freien Lösungen eine Antwort hinzu, die\nmeist so aussieht wie der Antrieb selbst.</li>\n<li>Ist der Antrieb selbst eine freie Lösung, gibt es Resonanz: Die\nAntwort wächst mit einem Faktor $t$.</li>\n</ul>",
    "name": "Was passiert, wenn jemand im Takt anschiebt?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Die Gleichung n-ter Ordnung als System",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &y^{(n)} + a_{n-1}(t)\\,y^{(n-1)} + \\dots \\\\ &\\quad + a_1(t)\\,y' + a_0(t)\\,y = f(t) \\end{aligned}",
     "A(t) = \\begin{pmatrix} 0 & 1 & & \\\\ & \\ddots & \\ddots & \\\\ & & 0 & 1 \\\\ -a_0 & -a_1 & \\cdots & -a_{n-1} \\end{pmatrix} ."
    ],
    "html": "<p>Die Gleichung\n$$ \\begin{aligned} &y^{(n)} + a_{n-1}(t)\\,y^{(n-1)} + \\dots \\\\ &\\quad + a_1(t)\\,y' + a_0(t)\\,y = f(t) \\end{aligned} $$\nheißt <strong>lineare Differentialgleichung $n$-ter Ordnung</strong>.\nMit $v = (y, y', \\dots, y^{(n-1)})^{\\mathsf T}$ ist sie\ngleichwertig zum System $v' = A(t)\\,v + (0, \\dots, 0, f)^{\\mathsf T}$\nmit der <strong>Begleitmatrix</strong>\n$$ A(t) = \\begin{pmatrix} 0 & 1 & & \\\\ & \\ddots & \\ddots & \\\\ & & 0 & 1 \\\\ -a_0 & -a_1 & \\cdots & -a_{n-1} \\end{pmatrix} . $$\nZu jedem $t_0 \\in I$ und beliebigen Werten\n$y(t_0), y'(t_0), \\dots, y^{(n-1)}(t_0)$ gibt es genau eine Lösung,\nund sie lebt auf ganz $I$. Die Lösungen der homogenen Gleichung\n($f = 0$) bilden einen $n$-dimensionalen Vektorraum.</p>",
    "name": "Die Gleichung n-ter Ordnung als System",
    "tab": "vertiefung",
    "titel": "Definition und Satz"
   },
   {
    "abschnitt": "Konstante Koeffizienten",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\mathrm e^{\\lambda_i t},\\; t\\,\\mathrm e^{\\lambda_i t},\\; \\dots,\\; t^{r_i - 1}\\mathrm e^{\\lambda_i t}"
    ],
    "html": "<p>Ist $\\lambda_i$ eine Nullstelle von $P$ mit Vielfachheit $r_i$,\nso sind\n$$ \\mathrm e^{\\lambda_i t},\\; t\\,\\mathrm e^{\\lambda_i t},\\; \\dots,\\; t^{r_i - 1}\\mathrm e^{\\lambda_i t} $$\nLösungen von $P(D)\\,y = 0$. Zusammen für alle Nullstellen bilden\ndiese $n$ Funktionen ein Fundamentalsystem.</p>",
    "name": "Fundamentalsystem bei konstanten Koeffizienten",
    "tab": "vertiefung",
    "titel": "Satz (Fundamentalsystem bei konstanten Koeffizienten)"
   },
   {
    "abschnitt": "Der gedämpfte Oszillator",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y = \\mathrm e^{-\\gamma t}\\bigl(c_1\\cos\\omega_\\text{d}t + c_2\\sin\\omega_\\text{d}t\\bigr) .",
     "y = (c_1 + c_2 t)\\,\\mathrm e^{-\\gamma t} .",
     "y = c_1\\mathrm e^{\\lambda_1 t} + c_2\\mathrm e^{\\lambda_2 t} ."
    ],
    "html": "<ul>\n<li><strong>Schwingfall</strong> $\\zeta \\lt 1$: Nullstellen\n$-\\gamma \\pm \\mathrm i\\omega_\\text{d}$ mit\n$\\omega_\\text{d} = \\sqrt{\\omega_0^2 - \\gamma^2}$,\n$$ y = \\mathrm e^{-\\gamma t}\\bigl(c_1\\cos\\omega_\\text{d}t + c_2\\sin\\omega_\\text{d}t\\bigr) . $$</li>\n<li><strong>Aperiodischer Grenzfall</strong> $\\zeta = 1$: doppelte\nNullstelle $-\\gamma$,\n$$ y = (c_1 + c_2 t)\\,\\mathrm e^{-\\gamma t} . $$</li>\n<li><strong>Kriechfall</strong> $\\zeta \\gt 1$: zwei reelle\nnegative Nullstellen,\n$$ y = c_1\\mathrm e^{\\lambda_1 t} + c_2\\mathrm e^{\\lambda_2 t} . $$</li>\n</ul>",
    "name": "Die drei Fälle",
    "tab": "vertiefung",
    "titel": "Die drei Fälle"
   },
   {
    "abschnitt": "Inhomogene Gleichungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "y_\\text{p}(t) = -y_1(t)\\int_{t_0}^{t}\\frac{y_2 f}{w}\\,\\mathrm ds + y_2(t)\\int_{t_0}^{t}\\frac{y_1 f}{w}\\,\\mathrm ds"
    ],
    "html": "<p>Ist $y_1, y_2$ ein Fundamentalsystem von\n$y'' + a_1y' + a_0y = 0$ mit Wronski-Determinante $w$, so löst\n$$ y_\\text{p}(t) = -y_1(t)\\int_{t_0}^{t}\\frac{y_2 f}{w}\\,\\mathrm ds + y_2(t)\\int_{t_0}^{t}\\frac{y_1 f}{w}\\,\\mathrm ds $$\ndie Gleichung $y'' + a_1y' + a_0y = f$ mit\n$y_\\text{p}(t_0) = y_\\text{p}'(t_0) = 0$.</p>",
    "name": "Variation der Konstanten, Ordnung 2",
    "tab": "vertiefung",
    "titel": "Satz (Variation der Konstanten, Ordnung 2)"
   },
   {
    "abschnitt": "Ansatz vom Typ der rechten Seite",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "y_\\text{p}(t) = t^r\\,Q(t)\\,\\mathrm e^{\\mu t}"
    ],
    "html": "<p>Sei $f(t) = q(t)\\,\\mathrm e^{\\mu t}$ mit einem Polynom $q$ vom Grad\n$m$ und $\\mu \\in \\mathbb C$. Ist $\\mu$ eine $r$-fache Nullstelle von\n$P$ ($r = 0$, wenn $\\mu$ keine Nullstelle ist), so hat\n$P(D)\\,y = f$ eine Lösung der Form\n$$ y_\\text{p}(t) = t^r\\,Q(t)\\,\\mathrm e^{\\mu t} $$\nmit einem Polynom $Q$ vom Grad $m$.</p>",
    "name": "Ansatz vom Typ der rechten Seite",
    "tab": "vertiefung",
    "titel": "Satz (Ansatz vom Typ der rechten Seite)"
   },
   {
    "abschnitt": "Resonanz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} y_\\text{p}(t) = \\operatorname{Re}\\frac{K\\,\\mathrm e^{\\mathrm i\\omega t}}{\\omega_0^2 - \\omega^2 + 2\\mathrm i\\gamma\\omega} \\\\ = A(\\omega)\\cos(\\omega t - \\varphi), \\\\ A(\\omega) = \\frac{K}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}}, \\\\ \\tan\\varphi = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} . \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} y_\\text{p}(t) = \\operatorname{Re}\\frac{K\\,\\mathrm e^{\\mathrm i\\omega t}}{\\omega_0^2 - \\omega^2 + 2\\mathrm i\\gamma\\omega} \\\\ = A(\\omega)\\cos(\\omega t - \\varphi), \\\\ A(\\omega) = \\frac{K}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}}, \\\\ \\tan\\varphi = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} . \\end{gathered} $$\nFür $\\gamma \\lt \\omega_0/\\sqrt 2$ ist $A$ maximal bei\n$\\omega_\\text{Res} = \\sqrt{\\omega_0^2 - 2\\gamma^2}$.</p>",
    "name": "Stationäre Lösung",
    "tab": "vertiefung",
    "titel": "Stationäre Lösung"
   },
   {
    "abschnitt": "Eulersche Gleichungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "p(p - 1) + a\\,p + b = 0 ."
    ],
    "html": "<p>Mit $t = \\mathrm e^{s}$ und $u(s) = y(\\mathrm e^{s})$ wird\n$t^2y'' + a\\,t\\,y' + b\\,y = 0$ zu\n$u'' + (a - 1)\\,u' + b\\,u = 0$. Der Ansatz $y = t^p$ führt auf\n$$ p(p - 1) + a\\,p + b = 0 . $$\nZwei verschiedene Nullstellen geben $t^{p_1}$, $t^{p_2}$; eine\ndoppelte $t^p$ und $t^p\\ln t$; komplexe $p = \\alpha \\pm \\mathrm i\\beta$\ngeben $t^\\alpha\\cos(\\beta\\ln t)$ und $t^\\alpha\\sin(\\beta\\ln t)$.</p>",
    "name": "Euler-Gleichung",
    "tab": "vertiefung",
    "titel": "Satz (Euler-Gleichung)"
   }
  ],
  "symbole": {
   "A": "Begleitmatrix bzw. Amplitude",
   "D": "Ableitungsoperator d/dt",
   "E": "Einheitsmatrix",
   "F": "äußere Kraft",
   "I": "Zeitintervall",
   "K": "Amplitude des Antriebs (pro Masse)",
   "N": "Zahl der Massenpunkte",
   "P": "charakteristisches Polynom",
   "Q": "Restpolynom bzw. Polynom im Ansatz",
   "R": "Polynom mit R(0) ≠ 0",
   "R′": "Ableitung von R (radialer Anteil des Potentials)",
   "R′′": "zweite Ableitung von R (radialer Anteil des Potentials)",
   "W": "Wronski-Matrix",
   "a": "Koeffizient der Euler-Gleichung",
   "a_0": "Koeffizient vor y",
   "a_1": "Koeffizient vor y′",
   "a_j": "Koeffizient vor der j-ten Ableitung",
   "a_n−1": "Koeffizient vor der (n−1)-ten Ableitung",
   "b": "Dämpfungskonstante bzw. Koeffizient",
   "c": "Konstante",
   "c_1": "erste Konstante",
   "c_2": "zweite Konstante",
   "c_j": "j-te Konstante",
   "c′_1": "Ableitung von c₁, wenn man aus der Konstante eine Funktion macht",
   "c′_2": "Ableitung von c₂, wenn man aus der Konstante eine Funktion macht",
   "e": "Eulersche Zahl",
   "f": "Antrieb (rechte Seite)",
   "g": "Impulsantwort (Greensche Funktion)",
   "g′": "Ableitung der Impulsantwort g",
   "g′′": "zweite Ableitung von g (noch unbekannte Funktion von t)",
   "i": "imaginäre Einheit",
   "j": "Index bzw. Exponent",
   "k": "Federkonstante",
   "m": "Masse",
   "n": "Ordnung der Gleichung",
   "p": "Exponent im Ansatz tᵖ",
   "q": "Polynom im Antrieb",
   "r": "Vielfachheit einer Nullstelle",
   "r_i": "Vielfachheit der i-ten Nullstelle",
   "s": "Integrationsvariable bzw. neue Variable ln t",
   "t": "Zeit",
   "t_0": "Anfangszeit",
   "u": "Hilfsfunktion",
   "u′": "Ableitung von u (Hilfsfunktion)",
   "u′′": "zweite Ableitung von u (Hilfsfunktion)",
   "v": "Zustandsvektor (y, y′, …)",
   "v_1": "Hilfsfunktion der Reduktion",
   "v′": "Ableitung des Zustandsvektors v",
   "v′_1": "Ableitung von v_1 (Hilfsfunktion der Reduktion)",
   "v′_j": "Ableitung der j-ten Komponente des Zustandsvektors",
   "v′′_1": "zweite Ableitung von v_1 (Hilfsfunktion der Reduktion)",
   "w": "Wronski-Determinante",
   "y": "gesuchte Funktion (z. B. Auslenkung)",
   "y_1": "erste Lösung des Fundamentalsystems",
   "y_2": "zweite Lösung des Fundamentalsystems",
   "y_h": "Lösung der homogenen Gleichung",
   "y_n": "n-te Lösung des Fundamentalsystems",
   "y_p": "partikuläre Lösung (eine Lösung mit Antrieb)",
   "y′": "Ableitung von y (gesuchte Funktion)",
   "y′_1": "Ableitung der ersten Lösung y₁",
   "y′_2": "Ableitung der zweiten Lösung y₂",
   "y′_n": "Ableitung der n-ten Lösung",
   "y′_p": "Ableitung der partikulären Lösung",
   "y′′": "zweite Ableitung von y (gesuchte Funktion)",
   "y′′′": "dritte Ableitung von y (gesuchte Funktion)",
   "y′′′′": "vierte Ableitung von y (gesuchte Funktion)",
   "α": "Realteil einer Nullstelle",
   "β": "Imaginärteil einer Nullstelle",
   "γ": "Abklingkonstante b/(2m)",
   "ζ": "Dämpfungsgrad γ/ω₀",
   "λ": "Nullstelle des charakteristischen Polynoms (Exponent im Ansatz)",
   "λ_1": "erste Nullstelle",
   "λ_i": "i-te Nullstelle",
   "μ": "Exponent im Antrieb",
   "π": "Kreiszahl",
   "φ": "Phase",
   "ω": "Kreisfrequenz des Antriebs",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung",
   "ω_Res": "Kreisfrequenz der Amplitudenresonanz",
   "ω_d": "Kreisfrequenz der gedämpften Schwingung",
   "◌̂": "komplexe Amplitude"
  }
 },
 "dgl-physik": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N \\quad\\Longrightarrow\\quad N(t) = N_0\\,\\mathrm{e}^{-\\lambda t}",
     "x(t) = x_\\text{h}(t) + x_\\text{p}(t)",
     "\\ddot x + 2\\gamma\\dot x + \\omega_0^2\\, x = 0, \\qquad \\lambda_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}",
     "\\begin{gathered} \\text{Schwingfall:} \\quad x(t) = A\\,\\mathrm{e}^{-\\gamma t}\\cos(\\omega_\\text{d} t + \\varphi) \\\\ \\omega_\\text{d} = \\sqrt{\\omega_0^2 - \\gamma^2} \\end{gathered}",
     "A(\\Omega) = \\frac{F_0/m}{\\sqrt{\\left(\\omega_0^2 - \\Omega^2\\right)^2 + 4\\gamma^2\\Omega^2}}"
    ],
    "html": "$$ \\frac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N \\quad\\Longrightarrow\\quad N(t) = N_0\\,\\mathrm{e}^{-\\lambda t} $$\n$$ x(t) = x_\\text{h}(t) + x_\\text{p}(t) $$\n$$ \\ddot x + 2\\gamma\\dot x + \\omega_0^2\\, x = 0, \\qquad \\lambda_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2} $$\n$$ \\begin{gathered} \\text{Schwingfall:} \\quad x(t) = A\\,\\mathrm{e}^{-\\gamma t}\\cos(\\omega_\\text{d} t + \\varphi) \\\\ \\omega_\\text{d} = \\sqrt{\\omega_0^2 - \\gamma^2} \\end{gathered} $$\n$$ A(\\Omega) = \\frac{F_0/m}{\\sqrt{\\left(\\omega_0^2 - \\Omega^2\\right)^2 + 4\\gamma^2\\Omega^2}} $$",
    "name": "Die wichtigsten Lösungen",
    "tab": "verstehen",
    "titel": "Die wichtigsten Lösungen"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "B": "zweiter Koeffizient im Ansatz",
   "C": "Integrationskonstante",
   "C_1": "erste Integrationskonstante",
   "C_2": "zweite Integrationskonstante",
   "F": "Kraft",
   "F_0": "Amplitude der antreibenden Kraft",
   "F_R": "Reibungskraft",
   "N": "Zahl der noch nicht zerfallenen Kerne",
   "N_0": "Zahl der Kerne am Anfang",
   "N′": "Zahl der Kerne, über die integriert wird",
   "R": "elektrischer Widerstand",
   "T": "Temperatur",
   "T_0": "Anfangstemperatur",
   "T_U": "Umgebungstemperatur",
   "U": "Spannung am Kondensator",
   "U_0": "Spannung der Batterie",
   "b": "Reibungskoeffizient (Reibungskraft pro Geschwindigkeit)",
   "c_1": "erste Konstante der allgemeinen Lösung",
   "c_2": "zweite Konstante der allgemeinen Lösung",
   "e": "Eulersche Zahl",
   "f": "rechte Seite der DGL (Störglied)",
   "g": "Fallbeschleunigung 9,81 m/s²",
   "h": "Faktor der rechten Seite, der nur von t abhängt",
   "i": "imaginäre Einheit, i² = −1",
   "k": "Federkonstante",
   "m": "Masse",
   "n": "Nummer des Schritts bzw. Ordnung der DGL",
   "p": "Faktor der rechten Seite, der nur von x abhängt",
   "r": "Radius des Tröpfchens",
   "t": "Zeit",
   "t_1/2": "Halbwertszeit",
   "t′": "Zeit, über die integriert wird",
   "u": "Abstand zur Umgebungstemperatur",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_∞": "Endgeschwindigkeit",
   "x": "gesuchte Funktion, meist die Auslenkung",
   "x_0": "Anfangswert von x",
   "x_h": "allgemeine Lösung der homogenen Gleichung",
   "x_n": "Näherungswert nach n Euler-Schritten",
   "x_p": "partikuläre Lösung (eine Lösung der vollen Gleichung)",
   "z": "Höhe (z-Achse nach oben)",
   "z_0": "Anfangshöhe",
   "Ω": "Kreisfrequenz des Antriebs",
   "γ": "Abklingkonstante, γ = b/(2m)",
   "η": "Viskosität der Luft",
   "λ": "Zerfallskonstante bzw. Exponent im Exponentialansatz",
   "λ_1": "erste Lösung der charakteristischen Gleichung",
   "λ_2": "zweite Lösung der charakteristischen Gleichung",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl 3,14159…",
   "τ": "Zeitkonstante",
   "φ": "Phase",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung",
   "ω_d": "Kreisfrequenz der gedämpften Schwingung"
  }
 },
 "differentialoperatoren": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\operatorname{grad} f = \\nabla f = \\frac{\\partial f}{\\partial x}\\,\\hat e_x + \\frac{\\partial f}{\\partial y}\\,\\hat e_y + \\frac{\\partial f}{\\partial z}\\,\\hat e_z \\\\ \\vec F = -\\nabla V \\end{gathered}",
     "\\operatorname{div}\\vec F = \\nabla\\cdot\\vec F = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}",
     "\\operatorname{rot}\\vec F = \\nabla\\times\\vec F = \\begin{pmatrix} \\partial F_z/\\partial y - \\partial F_y/\\partial z \\\\ \\partial F_x/\\partial z - \\partial F_z/\\partial x \\\\ \\partial F_y/\\partial x - \\partial F_x/\\partial y \\end{pmatrix}",
     "\\Delta f = \\nabla\\cdot\\nabla f = \\frac{\\partial^2 f}{\\partial x^2} + \\frac{\\partial^2 f}{\\partial y^2} + \\frac{\\partial^2 f}{\\partial z^2}",
     "\\nabla\\times(\\nabla f) = \\vec 0, \\qquad \\nabla\\cdot(\\nabla\\times\\vec F) = 0"
    ],
    "html": "$$ \\begin{gathered} \\operatorname{grad} f = \\nabla f = \\frac{\\partial f}{\\partial x}\\,\\hat e_x + \\frac{\\partial f}{\\partial y}\\,\\hat e_y + \\frac{\\partial f}{\\partial z}\\,\\hat e_z \\\\ \\vec F = -\\nabla V \\end{gathered} $$\n$$ \\operatorname{div}\\vec F = \\nabla\\cdot\\vec F = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z} $$\n$$ \\operatorname{rot}\\vec F = \\nabla\\times\\vec F = \\begin{pmatrix} \\partial F_z/\\partial y - \\partial F_y/\\partial z \\\\ \\partial F_x/\\partial z - \\partial F_z/\\partial x \\\\ \\partial F_y/\\partial x - \\partial F_x/\\partial y \\end{pmatrix} $$\n$$ \\Delta f = \\nabla\\cdot\\nabla f = \\frac{\\partial^2 f}{\\partial x^2} + \\frac{\\partial^2 f}{\\partial y^2} + \\frac{\\partial^2 f}{\\partial z^2} $$\n$$ \\nabla\\times(\\nabla f) = \\vec 0, \\qquad \\nabla\\cdot(\\nabla\\times\\vec F) = 0 $$",
    "name": "Gradient, Divergenz, Rotation",
    "tab": "verstehen",
    "titel": "Gradient, Divergenz, Rotation"
   }
  ],
  "symbole": {
   "A′": "zweites Vektorpotential zum selben Magnetfeld",
   "A′_y": "y-Komponente des zweiten Vektorpotentials A′",
   "B": "magnetische Flussdichte",
   "C": "beliebige Konstante",
   "D": "Temperaturleitfähigkeit",
   "E": "elektrisches Feld",
   "F": "Vektorfeld (z. B. Kraft)",
   "F_x": "x-Komponente des Feldes F",
   "F_y": "y-Komponente des Feldes F",
   "F_z": "z-Komponente des Feldes F",
   "G": "zweites Vektorfeld bzw. Gravitationskonstante",
   "M": "Masse des anziehenden Körpers",
   "P": "betrachteter Punkt",
   "T": "Temperatur",
   "V": "potentielle Energie (Potential)",
   "V′": "Ableitung der potentiellen Energie V nach r",
   "a": "Halbachse des Hügels in x-Richtung bzw. beliebiger Vektor",
   "b": "Halbachse des Hügels in y-Richtung bzw. beliebiger Vektor",
   "c": "beliebiger Vektor",
   "d": "kleiner Abstand",
   "e": "Eulersche Zahl",
   "e_r": "Einheitsvektor vom Ursprung weg",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "Skalarfeld (eine Zahl an jedem Ort)",
   "f′′": "zweite Ableitung von f (Funktion)",
   "g": "zweites Skalarfeld",
   "g′": "Ableitung von g nach r",
   "h": "Höhe des Geländes",
   "j": "Stromdichte",
   "m": "Masse des angezogenen Körpers",
   "n": "Einheitsvektor der gewählten Richtung",
   "p": "Druck",
   "r": "Ortsvektor; ohne Pfeil: Abstand vom Ursprung",
   "s": "zurückgelegte Strecke",
   "t": "Zeit",
   "v": "Geschwindigkeit (Strömungsfeld)",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "α": "Winkel zwischen Gradient und gewählter Richtung",
   "ε_0": "elektrische Feldkonstante",
   "μ_0": "magnetische Feldkonstante",
   "π": "Kreiszahl 3,14159…",
   "ρ": "Ladungs- bzw. Massendichte",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "dipolstrahlung": {
  "kaesten": [
   {
    "abschnitt": "Abgestrahlte Leistung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "G_\\text{ret} = \\delta(t' - t_\\text{ret})/(4\\pi|\\vec{r}-\\vec{r}'|)",
     "t_\\text{ret} = t - |\\vec{r}-\\vec{r}'|/v",
     "\\vec{A} = \\frac{\\mu_0\\mu_r}{4\\pi}\\int\\mathrm{d}^3r'\\,\\vec{j}(\\vec{r}',t_\\text{ret})/|\\vec{r}-\\vec{r}'|",
     "\\vec{A}_\\omega = -\\mathrm{i}\\omega\\frac{\\mu_0\\mu_r}{4\\pi}\\frac{\\mathrm{e}^{\\mathrm{i}kr}}{r}\\vec{p}_\\omega",
     "\\vec{E} = \\frac{\\mu_0}{4\\pi r}\\,\\vec{n}\\times(\\vec{n}\\times\\ddot{\\vec{p}})",
     "\\vec{B} = \\vec{n}\\times\\vec{E}/c",
     "\\propto \\sin^2\\theta/r^2",
     "P = \\mu_0\\ddot{p}^2/(6\\pi c)",
     "P = \\mu_0\\omega^4p_0^2/(12\\pi c)",
     "P = q^2a^2/(6\\pi\\varepsilon_0 c^3)",
     "R_S \\approx 790\\,\\Omega\\,(d/\\lambda)^2"
    ],
    "html": "<p>Retardierte Greensche Funktion: $G_\\text{ret} = \\delta(t' - t_\\text{ret})/(4\\pi|\\vec{r}-\\vec{r}'|)$ mit\n$t_\\text{ret} = t - |\\vec{r}-\\vec{r}'|/v$ (Pole in der unteren Halbebene, Kausalität).\nRetardierte Potentiale: $\\vec{A} = \\frac{\\mu_0\\mu_r}{4\\pi}\\int\\mathrm{d}^3r'\\,\\vec{j}(\\vec{r}',t_\\text{ret})/|\\vec{r}-\\vec{r}'|$, ebenso $\\varphi$.\nDipolnäherung ($d\\ll\\lambda$, $d \\ll r$): $\\vec{A}_\\omega = -\\mathrm{i}\\omega\\frac{\\mu_0\\mu_r}{4\\pi}\\frac{\\mathrm{e}^{\\mathrm{i}kr}}{r}\\vec{p}_\\omega$.\nFernfeld ($r\\gg\\lambda$): $\\vec{E} = \\frac{\\mu_0}{4\\pi r}\\,\\vec{n}\\times(\\vec{n}\\times\\ddot{\\vec{p}})$, $\\vec{B} = \\vec{n}\\times\\vec{E}/c$, Intensität $\\propto \\sin^2\\theta/r^2$.\nLeistung $P = \\mu_0\\ddot{p}^2/(6\\pi c)$, gemittelt $P = \\mu_0\\omega^4p_0^2/(12\\pi c)$; Larmor $P = q^2a^2/(6\\pi\\varepsilon_0 c^3)$.\nStrahlungswiderstand $R_S \\approx 790\\,\\Omega\\,(d/\\lambda)^2$.</p>",
    "name": "Abgestrahlte Leistung",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Vektorpotential",
   "A_ω": "komplexe Amplitude des Vektorpotentials",
   "B": "magnetische Flussdichte",
   "B_0": "Amplitude der magnetischen Flussdichte",
   "B_ω": "komplexe Amplitude der magnetischen Flussdichte bei der Frequenz ω",
   "E": "elektrische Feldstärke",
   "E_0": "Amplitude der elektrischen Feldstärke",
   "E_ω": "komplexe Amplitude des elektrischen Feldes bei der Frequenz ω",
   "G": "Greensche Funktion",
   "I": "Stromstärke in der Antenne",
   "I_0": "Amplitude des Antennenstroms",
   "P": "abgestrahlte Leistung",
   "Q": "Ladung",
   "R": "Abstand |r − r′|",
   "R_S": "Strahlungswiderstand",
   "S": "Poynting-Vektor (Energiestromdichte)",
   "T": "Periodendauer",
   "Z_0": "Wellenwiderstand des Vakuums, μ₀c ≈ 376,7 Ω",
   "a": "Beschleunigung",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "Länge der Antenne bzw. Abstand der Ladungen",
   "d_0": "Amplitude der Auslenkung der Elektronenwolke",
   "e": "Eulersche Zahl",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "Frequenz",
   "i": "imaginäre Einheit",
   "j": "Stromdichte",
   "j_ω": "komplexe Amplitude der Stromdichte",
   "k": "Wellenzahl, k = ω/v",
   "n": "Einheitsvektor vom Dipol zum Aufpunkt",
   "p": "elektrisches Dipolmoment",
   "p_0": "Amplitude des Dipolmoments",
   "p_ω": "komplexes Dipolmoment",
   "q": "Ladung eines Teilchens",
   "r": "Abstand vom Dipol",
   "r′": "Ort im Quellgebiet",
   "t": "Zeit",
   "t_ret": "retardierte Zeit, t − r/c",
   "t′": "Zeit am Quellort",
   "v": "Phasengeschwindigkeit im Medium",
   "x′_i": "Komponente i des Ortsvektors im Quellgebiet",
   "Ψ": "Feldlinienfunktion: ihre Höhenlinien sind die E-Feldlinien",
   "Ω_k": "Raumwinkel im k-Raum",
   "δ": "Delta-Funktion",
   "ε": "kleine Verschiebung der Pole",
   "ε_0": "elektrische Feldkonstante, ≈ 8,854·10⁻¹² F/m",
   "ε_r": "relative Permittivität",
   "θ": "Winkel zur Antennenachse",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ρ_ω": "komplexe Amplitude der Ladungsdichte",
   "σ": "Quellterm der inhomogenen Wellengleichung",
   "τ": "Zeitdifferenz t − t′",
   "φ": "skalares Potential",
   "ψ": "gesuchte Feldgröße",
   "ω": "Kreisfrequenz",
   "ω_0": "ω₀ = v·|k|, Lage der Pole",
   "◌̃": "Fourier-Transformierte"
  }
 },
 "dirac": {
  "kaesten": [
   {
    "abschnitt": "Die Dirac-Gleichung in kovarianter Form",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\bigl(\\mathrm{i}\\hbar\\,\\gamma^\\mu\\partial_\\mu - mc\\bigr)\\psi = 0 , \\\\ \\gamma^\\mu\\gamma^\\nu + \\gamma^\\nu\\gamma^\\mu = 2\\eta^{\\mu\\nu}\\,\\mathbb 1_4 . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\bigl(\\mathrm{i}\\hbar\\,\\gamma^\\mu\\partial_\\mu - mc\\bigr)\\psi = 0 , \\\\ \\gamma^\\mu\\gamma^\\nu + \\gamma^\\nu\\gamma^\\mu = 2\\eta^{\\mu\\nu}\\,\\mathbb 1_4 . \\end{gathered} $$\n<p>$\\psi$ ist ein Spinor mit vier Komponenten. In der Dirac-Darstellung ist $\\gamma^0 = \\mathrm{diag}(\\mathbb 1, -\\mathbb 1)$ und\n$\\gamma^i = \\begin{pmatrix} 0 & \\sigma_i \\\\ -\\sigma_i & 0 \\end{pmatrix}$.</p>",
    "name": "Dirac-Gleichung",
    "tab": "vertiefung",
    "titel": "Dirac-Gleichung"
   },
   {
    "abschnitt": "Nichtrelativistischer Grenzfall: Spin und g = 2",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm{i}\\hbar\\,\\partial_t\\varphi = \\left[\\frac{(\\hat{\\vec p} - q\\vec A)^2}{2m} + q\\Phi - g\\,\\frac{q}{2m}\\,\\hat{\\vec S}\\cdot\\vec B\\right]\\varphi , \\\\ g = 2 . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\mathrm{i}\\hbar\\,\\partial_t\\varphi = \\left[\\frac{(\\hat{\\vec p} - q\\vec A)^2}{2m} + q\\Phi - g\\,\\frac{q}{2m}\\,\\hat{\\vec S}\\cdot\\vec B\\right]\\varphi , \\\\ g = 2 . \\end{gathered} $$\n<p>Der Spin und sein magnetisches Moment mit dem g-Faktor 2 folgen aus der Dirac-Gleichung, ohne dass man sie hineinsteckt. Für das\nElektron ($q = -e$) ist das Moment $-g\\mu_B\\hat{\\vec S}/\\hbar$ mit $\\mu_B = e\\hbar/(2m)$.</p>",
    "name": "Pauli-Gleichung als Grenzfall",
    "tab": "vertiefung",
    "titel": "Pauli-Gleichung als Grenzfall"
   }
  ],
  "symbole": {
   "A": "Vektorpotential",
   "A_μ": "Viererpotential (kovariant)",
   "A_ν": "Viererpotential (kovariant)",
   "B": "magnetische Flussdichte",
   "D_μ": "kovariante Ableitung",
   "E": "Energie bzw. elektrische Feldstärke",
   "E_c": "kritische Feldstärke (Schwinger-Feld)",
   "E_p": "Energie eines freien Teilchens mit Impuls p",
   "F": "elektromagnetischer Feldstärketensor",
   "F_μν": "elektromagnetischer Feldstärketensor",
   "H": "Hamiltonoperator",
   "I": "Intensität des Lasers",
   "J": "Gesamtdrehimpuls",
   "L": "Bahndrehimpuls bzw. Lagrange-Dichte",
   "N": "Normierungsfaktor",
   "R": "Reflexionswahrscheinlichkeit",
   "S": "Spin bzw. S-Matrix",
   "T": "Transmissionswahrscheinlichkeit",
   "V_0": "Höhe der Potentialstufe",
   "Z": "Kernladungszahl",
   "a": "beliebiger Vektor",
   "a_0": "Bohrscher Radius",
   "a_e": "anomales magnetisches Moment des Elektrons, (g − 2)/2",
   "b": "beliebiger Vektor",
   "b_p": "Vernichtungsoperator eines Positrons (mit Kreuz †: Erzeugungsoperator)",
   "c": "Lichtgeschwindigkeit bzw. Vernichtungsoperator eines Elektrons",
   "e": "Elementarladung oder Eulersche Zahl",
   "g": "g-Faktor",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit",
   "j": "Gesamtdrehimpuls-Quantenzahl bzw. Viererstromdichte",
   "k": "Index der Spinorkomponente",
   "m": "Masse des Elektrons",
   "m_s": "magnetische Spinquantenzahl, +1/2 oder −1/2",
   "n": "Hauptquantenzahl",
   "p": "Impuls",
   "p_1/2": "Term mit Bahndrehimpuls 1 und j = 1/2",
   "p_3/2": "Term mit Bahndrehimpuls 1 und j = 3/2",
   "q": "Ladung des Teilchens",
   "r": "Abstand vom Kern",
   "s_1/2": "Term mit Bahndrehimpuls 0 und j = 1/2",
   "t": "Zeit",
   "u": "Spinor der ebenen Welle",
   "v": "Geschwindigkeit bzw. Spinor einer Lösung mit negativer Energie",
   "x": "Ort",
   "y": "Ortskoordinate",
   "z": "Ortskoordinate bzw. Flugrichtung",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Feinstrukturkonstante bzw. Dirac-Matrix",
   "α_i": "Dirac-Matrizen",
   "β": "Dirac-Matrix für den Massenterm",
   "γ": "Gamma-Matrizen",
   "δ_ij": "Kronecker-Delta",
   "ε_0": "elektrische Feldkonstante",
   "η": "Minkowski-Metrik diag(1, −1, −1, −1)",
   "θ": "Eichfunktion (Phase abhängig von Ort und Zeit)",
   "λ": "Wellenlänge",
   "μ": "Raumzeit-Index 0 bis 3",
   "μ_0": "magnetische Feldkonstante",
   "μ_B": "Bohrsches Magneton",
   "ν": "Frequenz bzw. Raumzeit-Index 0 bis 3",
   "π": "Kreiszahl",
   "ρ": "Wahrscheinlichkeitsdichte",
   "σ": "Pauli-Matrizen",
   "σ_i": "Pauli-Matrix",
   "φ": "obere (große) Komponente des Spinors",
   "χ": "untere (kleine) Komponente des Spinors",
   "ψ": "Wellenfunktion (Spinor mit vier Komponenten)",
   "ψ̄": "adjungierter Spinor ψ†γ⁰",
   "◌̂": "als Operator"
  }
 },
 "dispersion": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "n^2(\\lambda_0) = 1 + \\sum_j \\frac{B_j\\,\\lambda_0^2}{\\lambda_0^2 - C_j}"
    ],
    "grund": true,
    "html": "<p>Die Brechzahl $n$ eines Glases in Abhängigkeit\nvon der Wellenlänge $\\lambda_0$. Jeder Summand steht für eine Eigenfrequenz\nim Glas. Die meisten gehören zu Elektronen im Ultravioletten, dazu kommt eine der schwereren\nIonen im Infraroten. Die Zahlen $B_j$ und $C_j$ misst man für jedes Glas.</p>",
    "name": "Sellmeier-Gleichung",
    "tab": "verstehen",
    "titel": "Sellmeier-Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_\\text{p} = \\sqrt{\\frac{Ne^2}{\\varepsilon_0 m}}"
    ],
    "grund": true,
    "html": "<p>Unterhalb dieser Kreisfrequenz spiegelt ein Metall das\nLicht. Sie ist umso höher, je mehr freie Elektronen $N$ pro Volumen es gibt; $e$ und $m$\nsind Ladung und Masse des Elektrons.</p>",
    "name": "Plasmafrequenz",
    "tab": "verstehen",
    "titel": "Plasmafrequenz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} v_\\text{gr} = \\frac{c_0}{n_\\text{gr}} \\\\ n_\\text{gr} = n - \\lambda_0\\,\\frac{\\mathrm{d}n}{\\mathrm{d}\\lambda_0} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>So schnell läuft ein Lichtblitz durchs Glas.\nDie Gruppenbrechzahl $n_\\text{gr}$ unterscheidet sich von $n$, weil sich die Brechzahl\nmit der Wellenlänge ändert.</p>",
    "name": "Gruppengeschwindigkeit",
    "tab": "verstehen",
    "titel": "Gruppengeschwindigkeit"
   },
   {
    "abschnitt": "Phasen- und Gruppengeschwindigkeit",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_\\text{gr} = \\frac{c_0}{n_\\text{gr}}, \\qquad n_\\text{gr} = n + \\omega\\,\\frac{\\mathrm{d}n}{\\mathrm{d}\\omega} = n - \\lambda_0\\,\\frac{\\mathrm{d}n}{\\mathrm{d}\\lambda_0}"
    ],
    "html": "<p>$$ v_\\text{gr} = \\frac{c_0}{n_\\text{gr}}, \\qquad n_\\text{gr} = n + \\omega\\,\\frac{\\mathrm{d}n}{\\mathrm{d}\\omega} = n - \\lambda_0\\,\\frac{\\mathrm{d}n}{\\mathrm{d}\\lambda_0} $$\nOhne Dispersion ist $n_\\text{gr} = n$ und $v_\\text{gr} = v_\\text{ph}$. Oft liest man auch\n$v_\\text{gr} = v_\\text{ph} - \\lambda\\,\\mathrm{d}v_\\text{ph}/\\mathrm{d}\\lambda$; das gilt exakt mit der Wellenlänge im Medium $\\lambda = \\lambda_0/n$.</p>",
    "name": "Gruppengeschwindigkeit und Gruppenindex",
    "tab": "vertiefung",
    "titel": "Gruppengeschwindigkeit und Gruppenindex"
   },
   {
    "abschnitt": "Kausalität: Kramers-Kronig-Relationen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\tilde n = n + \\mathrm{i}\\kappa = \\sqrt{1 + \\chi(\\omega)}, \\\\ \\chi(\\omega) = \\sum_j \\frac{\\omega_{\\text{p},j}^2}{\\omega_j^2 - \\omega^2 - \\mathrm{i}\\gamma_j\\omega} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\tilde n = n + \\mathrm{i}\\kappa = \\sqrt{1 + \\chi(\\omega)}, \\\\ \\chi(\\omega) = \\sum_j \\frac{\\omega_{\\text{p},j}^2}{\\omega_j^2 - \\omega^2 - \\mathrm{i}\\gamma_j\\omega} \\end{gathered} $$\nFern von Resonanzen ist die Dispersion normal und die Absorption klein, nahe einer Resonanz ist sie\nanomal und die Absorption groß. Freie Elektronen ($\\omega_j = 0$) spiegeln unterhalb der Plasmafrequenz.\nPulse laufen mit $v_\\text{gr} = c_0/n_\\text{gr}$ und verbreitern sich mit $\\beta_2$.</p>",
    "name": "Dispersion auf einen Blick",
    "tab": "vertiefung",
    "titel": "Dispersion auf einen Blick"
   }
  ],
  "symbole": {
   "A": "Cauchy-Koeffizient",
   "B": "Cauchy-Koeffizient",
   "B_1": "Sellmeier-Koeffizient, Stärke der ersten Resonanz",
   "B_2": "Sellmeier-Koeffizient, Stärke der zweiten Resonanz",
   "B_3": "Sellmeier-Koeffizient, Stärke der dritten Resonanz",
   "B_j": "Sellmeier-Koeffizient (Stärke der j-ten Resonanz)",
   "C_1": "Sellmeier-Koeffizient, Quadrat der ersten Resonanzwellenlänge",
   "C_2": "Sellmeier-Koeffizient, Quadrat der zweiten Resonanzwellenlänge",
   "C_3": "Sellmeier-Koeffizient, Quadrat der dritten Resonanzwellenlänge",
   "C_j": "Sellmeier-Koeffizient (Quadrat der Resonanzwellenlänge)",
   "E": "elektrisches Feld",
   "E_0": "Amplitude des elektrischen Feldes",
   "I": "Intensität",
   "I_0": "Intensität am Anfang",
   "L": "Länge der Strecke im Medium",
   "N": "Anzahldichte der Elektronen bzw. Oszillatoren",
   "P": "Polarisation (Dipolmoment pro Volumen)",
   "R": "Antwortfunktion des Mediums bzw. Reflexionsvermögen",
   "V_d": "Abbe-Zahl",
   "c_0": "Lichtgeschwindigkeit im Vakuum",
   "e": "Elementarladung; als Basis der Exponentialfunktion: Eulersche Zahl",
   "f": "Frequenz der Radiowelle",
   "f_p": "Plasmafrequenz als gewöhnliche Frequenz ω_p/2π",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Summationsindex bzw. Stromdichte",
   "k": "Wellenzahl",
   "k_0": "Wellenzahl im Vakuum ω/c₀",
   "m": "Masse des Elektrons",
   "n": "Brechzahl (Realteil der komplexen Brechzahl ñ = n + iκ)",
   "n_C": "Brechzahl bei 656,3 nm (rote Wasserstofflinie)",
   "n_F": "Brechzahl bei 486,1 nm (blaue Wasserstofflinie)",
   "n_d": "Brechzahl bei 587,6 nm (gelbe Heliumlinie)",
   "n_gr": "Gruppenindex",
   "p": "Dipolmoment eines Atoms",
   "q": "Ladung des Elektrons",
   "t": "Zeit",
   "t′": "früherer Zeitpunkt, über den integriert wird",
   "v": "Geschwindigkeit des Elektrons",
   "v_gr": "Gruppengeschwindigkeit",
   "v_ph": "Phasengeschwindigkeit",
   "x": "Auslenkung des Elektrons",
   "ħ": "reduzierte Plancksche Konstante h/(2π)",
   "α": "Absorptionskoeffizient der Intensität",
   "β_2": "Gruppengeschwindigkeitsdispersion (GVD)",
   "γ": "Dämpfungsrate des Oszillators, γ = 1/τ",
   "δ": "Eindringtiefe (Skin-Tiefe); δ(t): Delta-Funktion",
   "ε": "relative Permittivität (dielektrische Funktion, ε′ ihr Realteil)",
   "ε_0": "elektrische Feldkonstante",
   "κ": "Extinktionskoeffizient (Imaginärteil der Brechzahl, Absorption)",
   "λ": "Wellenlänge",
   "λ_0": "Wellenlänge im Vakuum",
   "λ_j": "Wellenlänge der j-ten Resonanz",
   "λ_p": "Wellenlänge zur Plasmafrequenz",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "σ": "elektrische Leitfähigkeit",
   "σ_0": "Gleichstrom-Leitfähigkeit",
   "τ": "mittlere Stoßzeit; bei Pulsen: Pulsdauer (Halbwertsbreite) nach der Strecke L",
   "τ_0": "Dauer des Pulses am Anfang (Halbwertsbreite)",
   "χ": "elektrische Suszeptibilität (χ′ Realteil, χ″ Imaginärteil)",
   "χ_0": "konstante Suszeptibilität eines Mediums ohne Dispersion",
   "ω": "Kreisfrequenz des Lichts",
   "ω_0": "Resonanzfrequenz des gebundenen Elektrons; bei Pulsen: Mittenfrequenz des Pulses",
   "ω_j": "Resonanzfrequenz der j-ten Resonanz",
   "ω_p": "Plasmafrequenz (beim gebundenen Elektron Stärke der Resonanz)",
   "ω_p,j": "Stärke der j-ten Resonanz (bei freien Elektronen: Plasmafrequenz)",
   "ω′": "Kreisfrequenz, über die integriert wird"
  }
 },
 "drehbewegung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v = \\omega\\,r"
    ],
    "grund": true,
    "html": "<p>Die Geschwindigkeit $v$ eines Punktes ist die Winkelgeschwindigkeit $\\omega$ mal seinem Abstand $r$ von der Drehachse. Doppelter Abstand heißt doppelt so schnell.</p>",
    "name": "Bahngeschwindigkeit",
    "tab": "verstehen",
    "titel": "Bahngeschwindigkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "a = \\frac{v^2}{r} = \\omega^2 r, \\qquad F = \\frac{m v^2}{r}"
    ],
    "grund": true,
    "html": "<p>Auf einer Kreisbahn ändert sich ständig die Richtung, das ist die Beschleunigung $a$ zur Mitte hin. Dafür braucht ein Körper der Masse $m$ die Kraft $F$, auf dem Karussell liefert sie der Sitz. Doppeltes Tempo verlangt die vierfache Kraft.</p>",
    "name": "Zentripetalkraft",
    "tab": "verstehen",
    "titel": "Zentripetalkraft"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I = \\sum_i m_i r_i^2"
    ],
    "grund": true,
    "html": "<p>Jede Masse $m_i$ zählt mit dem Quadrat ihres Abstands $r_i$ von der Achse, das Trägheitsmoment $I$ ist die Summe über alle Teile des Körpers.</p>",
    "name": "Trägheitsmoment",
    "tab": "verstehen",
    "titel": "Trägheitsmoment"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|\\vec{D}| = F\\,r\\,\\sin\\varphi"
    ],
    "grund": true,
    "html": "<p>Das Drehmoment $D$ ist Kraft $F$ mal Abstand $r$ von der Achse. Der Faktor $\\sin\\varphi$ mit dem Winkel $\\varphi$ zwischen Hebel und Kraft sagt, dass nur der Teil der Kraft quer zum Hebel dreht.</p>",
    "name": "Drehmoment",
    "tab": "verstehen",
    "titel": "Drehmoment"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|\\vec{L}| = I\\,\\omega"
    ],
    "grund": true,
    "html": "<p>Der Drehimpuls $L$ ist Trägheitsmoment mal Winkelgeschwindigkeit. Ohne äußeres Drehmoment bleibt er gleich, ein kleineres $I$ verlangt also ein größeres $\\omega$.</p>",
    "name": "Drehimpuls",
    "tab": "verstehen",
    "titel": "Drehimpuls"
   },
   {
    "abschnitt": "Der Steinersche Satz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I_\\text{A} = I_\\text{S} + M d^2"
    ],
    "html": "$$ I_\\text{A} = I_\\text{S} + M d^2 $$\n<p>Um jede Achse ist das Trägheitsmoment größer als um die parallele\nAchse durch den Schwerpunkt. Beispiel Stab:\n$\\tfrac{1}{12} M L^2 + M (L/2)^2 = \\tfrac{1}{3} M L^2$.</p>",
    "name": "Steinerscher Satz",
    "tab": "vertiefung",
    "titel": "Steinerscher Satz"
   },
   {
    "abschnitt": "Drehimpulserhaltung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\vec{D} = 0",
     "\\vec{L} = \\text{const}",
     "\\vec{p} = \\text{const}",
     "\\vec{F} = 0",
     "I_1 \\omega_1 = I_2 \\omega_2"
    ],
    "html": "<p>Wirkt kein äußeres Drehmoment ($\\vec{D} = 0$), so ist der\nGesamtdrehimpuls konstant: $\\vec{L} = \\text{const}$, genau wie\n$\\vec{p} = \\text{const}$ bei $\\vec{F} = 0$. Bei fester Achse heißt\ndas $I_1 \\omega_1 = I_2 \\omega_2$.</p>",
    "name": "Drehimpulserhaltung",
    "tab": "vertiefung",
    "titel": "Drehimpulserhaltung"
   }
  ],
  "symbole": {
   "D": "Drehmoment",
   "D_i": "Drehmoment der i-ten Kraft",
   "E": "Rotationsenergie",
   "E_kin": "kinetische Energie",
   "E_rot": "Rotationsenergie",
   "F": "Kraft",
   "F_S": "Seilkraft",
   "F_i": "i-te Kraft",
   "F_t": "Tangentialkomponente der Kraft",
   "I": "Trägheitsmoment",
   "I_1": "Trägheitsmoment vorher",
   "I_2": "Trägheitsmoment nachher",
   "I_A": "Trägheitsmoment um die parallele Achse A",
   "I_K": "Trägheitsmoment einer Kugel um die Drehachse",
   "I_R": "Trägheitsmoment des Rads",
   "I_S": "Trägheitsmoment um die Achse durch den Schwerpunkt",
   "I_Vollkugel": "Trägheitsmoment der Vollkugel",
   "L": "Drehimpuls",
   "L_R": "Drehimpuls des Rads",
   "L_S": "Drehimpuls von Drehschemel und Person",
   "L_x": "x-Komponente des Drehimpulses",
   "L_y": "y-Komponente des Drehimpulses",
   "L_z": "z-Komponente des Drehimpulses",
   "M": "Masse des Körpers",
   "P": "Leistung",
   "R": "Radius des Körpers",
   "T": "Umlaufdauer",
   "V": "Volumen",
   "W": "Arbeit",
   "a": "Beschleunigung",
   "a_r": "Radialbeschleunigung (Zentripetalbeschleunigung)",
   "a_t": "Tangentialbeschleunigung",
   "a_ω": "andere Schreibweise für die Winkelbeschleunigung",
   "b": "Breite der Tür",
   "d": "Abstand",
   "f": "Drehzahl (Umdrehungen pro Sekunde)",
   "f_Kurbel": "Trittfrequenz an der Kurbel",
   "g": "Fallbeschleunigung",
   "h": "Tiefe (Fallstrecke des Eimers)",
   "i": "Nummer des Massenpunkts bzw. der Kraft",
   "m": "Masse",
   "m_St": "Masse der Stange",
   "m_i": "Masse des i-ten Massenpunkts",
   "p": "Impuls",
   "p_x": "x-Komponente des Impulses",
   "p_y": "y-Komponente des Impulses",
   "p_z": "z-Komponente des Impulses",
   "r": "Abstand von der Drehachse",
   "r_1": "Radius von Rad 1",
   "r_2": "Radius von Rad 2",
   "r_S": "Abstand des Massenelements von der Schwerpunktachse",
   "r_i": "Abstand des i-ten Massenpunkts von der Achse",
   "s": "Bogenlänge",
   "t": "Zeit",
   "u": "Hilfsvariable cos ϑ",
   "v": "Bahngeschwindigkeit",
   "v_1": "Bahngeschwindigkeit am Rand von Rad 1",
   "v_2": "Bahngeschwindigkeit am Rand von Rad 2",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "α": "Winkelbeschleunigung",
   "θ": "Drehwinkel",
   "θ_Grad": "Drehwinkel in Grad",
   "θ_rad": "Drehwinkel im Bogenmaß",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "τ": "Drehmoment (englische Schreibweise)",
   "φ": "Winkel zwischen Hebel und Kraft",
   "ω": "Winkelgeschwindigkeit",
   "ω_1": "Winkelgeschwindigkeit 1 (erstes Rad bzw. vorher)",
   "ω_2": "Winkelgeschwindigkeit 2 (zweites Rad bzw. nachher)",
   "ω_Kurbel": "Winkelgeschwindigkeit der Kurbel",
   "ω_R": "Winkelgeschwindigkeit des Rads",
   "ω_Ritzel": "Winkelgeschwindigkeit des Ritzels",
   "ω_S": "Winkelgeschwindigkeit von Stuhl und Person",
   "ϑ": "Polarwinkel (Kugelkoordinaten)"
  }
 },
 "drehimpuls-qm": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\hat{\\vec{S}} = \\frac{\\hbar}{2}\\,\\vec{\\sigma}"
    ],
    "grund": true,
    "html": "<p>Der Spin eines Elektrons, geschrieben mit den drei\nPauli-Matrizen $\\vec{\\sigma}$. Misst man ihn längs einer Achse, kommt immer $+\\hbar/2$\noder $-\\hbar/2$ heraus.</p>",
    "name": "Spin 1/2",
    "tab": "verstehen",
    "titel": "Spin 1/2"
   },
   {
    "abschnitt": "1. Bahndrehimpulsoperator und Drehimpulsalgebra",
    "art": "",
    "aus_text": false,
    "formeln": [
     "[\\hat{L}_j, \\hat{L}_k] = \\mathrm{i}\\hbar \\sum_{l=1}^3 \\varepsilon_{j,k,l} \\hat{L}_l .",
     "\\begin{gathered} [\\hat{L}_x, \\hat{L}_y] = \\mathrm{i}\\hbar\\hat{L}_z , \\quad [\\hat{L}_y, \\hat{L}_z] = \\mathrm{i}\\hbar\\hat{L}_x , \\\\ [\\hat{L}_z, \\hat{L}_x] = \\mathrm{i}\\hbar\\hat{L}_y . \\end{gathered}"
    ],
    "html": "$$ [\\hat{L}_j, \\hat{L}_k] = \\mathrm{i}\\hbar \\sum_{l=1}^3 \\varepsilon_{j,k,l} \\hat{L}_l . $$\n<p>Konkret lauten die drei Vertauschungsrelationen:</p>\n$$ \\begin{gathered} [\\hat{L}_x, \\hat{L}_y] = \\mathrm{i}\\hbar\\hat{L}_z , \\quad [\\hat{L}_y, \\hat{L}_z] = \\mathrm{i}\\hbar\\hat{L}_x , \\\\ [\\hat{L}_z, \\hat{L}_x] = \\mathrm{i}\\hbar\\hat{L}_y . \\end{gathered} $$",
    "name": "Fundamentale Drehimpulsalgebra",
    "tab": "vertiefung",
    "titel": "Fundamentale Drehimpulsalgebra"
   },
   {
    "abschnitt": "2. Das Spektrum mit Leiteroperatoren bestimmen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\hat{\\vec{L}}^2|\\ell, m\\rangle = \\hbar^2 \\ell(\\ell + 1)|\\ell, m\\rangle , \\\\ \\hat{L}_z|\\ell, m\\rangle = \\hbar m|\\ell, m\\rangle . \\end{gathered}",
     "m \\in \\{ -\\ell, \\; -\\ell+1, \\; \\dots, \\; \\ell-1, \\; \\ell \\} ."
    ],
    "html": "$$ \\begin{gathered} \\hat{\\vec{L}}^2|\\ell, m\\rangle = \\hbar^2 \\ell(\\ell + 1)|\\ell, m\\rangle , \\\\ \\hat{L}_z|\\ell, m\\rangle = \\hbar m|\\ell, m\\rangle . \\end{gathered} $$\n<p>Zu jedem Drehimpuls $\\ell$ existieren genau $2\\ell + 1$ verschiedene Werte der magnetischen Quantenzahl:</p>\n$$ m \\in \\{ -\\ell, \\; -\\ell+1, \\; \\dots, \\; \\ell-1, \\; \\ell \\} . $$",
    "name": "Eigenwerte des Drehimpulses",
    "tab": "vertiefung",
    "titel": "Eigenwerte des Drehimpulses"
   },
   {
    "abschnitt": "3. Ortsdarstellung und Kugelflächenfunktionen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{e}^{\\mathrm{i}m(\\varphi + 2\\pi)} = \\mathrm{e}^{\\mathrm{i}m\\varphi} \\implies \\mathrm{e}^{2\\pi\\mathrm{i}m} = 1 \\implies m \\in \\mathbb{Z} ."
    ],
    "html": "<p>Im Ortsraum muss die Wellenfunktion nach einem vollen Umlauf um $2\\pi$ wieder denselben Wert annehmen:\n$\\Phi(\\varphi + 2\\pi) = \\Phi(\\varphi)$. Daraus folgt zwingend:</p>\n$$ \\mathrm{e}^{\\mathrm{i}m(\\varphi + 2\\pi)} = \\mathrm{e}^{\\mathrm{i}m\\varphi} \\implies \\mathrm{e}^{2\\pi\\mathrm{i}m} = 1 \\implies m \\in \\mathbb{Z} . $$\n<p>Für den Bahndrehimpuls eines im Raum umlaufenden Teilchens sind halbzahlige Quantenzahlen topologisch ausgeschlossen.\nEs gilt stets $\\ell \\in \\{0, 1, 2, 3, \\dots\\}$. Halbzahlige Drehimpulse gibt es nur, wenn ein Spin beteiligt ist: als Spin selbst oder als Gesamtdrehimpuls aus Bahn und Spin.</p>",
    "name": "Warum der Bahndrehimpuls ganzzahlig sein muss",
    "tab": "vertiefung",
    "titel": "Warum der Bahndrehimpuls ganzzahlig sein muss"
   },
   {
    "abschnitt": "4. Der Spin und die Pauli-Matrizen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\sigma_x = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} , \\quad \\sigma_y = \\begin{pmatrix} 0 & -\\mathrm{i} \\\\ \\mathrm{i} & 0 \\end{pmatrix} , \\\\ \\sigma_z = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\sigma_x = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} , \\quad \\sigma_y = \\begin{pmatrix} 0 & -\\mathrm{i} \\\\ \\mathrm{i} & 0 \\end{pmatrix} , \\\\ \\sigma_z = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} . \\end{gathered} $$",
    "name": "Die drei Pauli-Matrizen",
    "tab": "vertiefung",
    "titel": "Die drei Pauli-Matrizen"
   },
   {
    "abschnitt": "Kopplung zweier Spins 1/2",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|1, +1\\rangle = |\\!\\uparrow\\uparrow\\rangle ,",
     "|1, 0\\rangle = \\frac{1}{\\sqrt{2}}\\big(|\\!\\uparrow\\downarrow\\rangle + |\\!\\downarrow\\uparrow\\rangle\\big) ,",
     "|1, -1\\rangle = |\\!\\downarrow\\downarrow\\rangle ."
    ],
    "html": "$$ |1, +1\\rangle = |\\!\\uparrow\\uparrow\\rangle , $$\n$$ |1, 0\\rangle = \\frac{1}{\\sqrt{2}}\\big(|\\!\\uparrow\\downarrow\\rangle + |\\!\\downarrow\\uparrow\\rangle\\big) , $$\n$$ |1, -1\\rangle = |\\!\\downarrow\\downarrow\\rangle . $$",
    "name": "Spin-Triplett ($S = 1$, symmetrisch unter Teilchentausch)",
    "tab": "vertiefung",
    "titel": "Spin-Triplett ($S = 1$, symmetrisch unter Teilchentausch)"
   },
   {
    "abschnitt": "Kopplung zweier Spins 1/2",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|0, 0\\rangle = \\frac{1}{\\sqrt{2}}\\big(|\\!\\uparrow\\downarrow\\rangle - |\\!\\downarrow\\uparrow\\rangle\\big) ."
    ],
    "html": "$$ |0, 0\\rangle = \\frac{1}{\\sqrt{2}}\\big(|\\!\\uparrow\\downarrow\\rangle - |\\!\\downarrow\\uparrow\\rangle\\big) . $$",
    "name": "Spin-Singulett ($S = 0$, antisymmetrisch unter Teilchentausch)",
    "tab": "vertiefung",
    "titel": "Spin-Singulett ($S = 0$, antisymmetrisch unter Teilchentausch)"
   }
  ],
  "symbole": {
   "A": "beliebiger Operator (Rechenregel für Kommutatoren)",
   "B": "magnetische Flussdichte",
   "B_0": "homogene Magnetfeldstärke",
   "C": "Clebsch-Gordan-Koeffizient",
   "E": "Energie",
   "F_z": "Kraft in z-Richtung auf das magnetische Moment",
   "H": "Hamilton-Operator",
   "J": "Gesamtdrehimpulsoperator oder Gesamtdrehimpuls-Quantenzahl",
   "J_z": "z-Komponente des Gesamtdrehimpulses",
   "L": "Bahndrehimpulsoperator oder Drehimpuls",
   "L_+": "Aufsteigeoperator des Bahndrehimpulses",
   "L_x": "x-Komponente des Bahndrehimpulses",
   "L_y": "y-Komponente des Bahndrehimpulses",
   "L_z": "z-Komponente des Bahndrehimpulses",
   "L_−": "Absteigeoperator des Bahndrehimpulses",
   "M": "Quantenzahl der z-Komponente des Gesamtdrehimpulses J",
   "P": "zugeordnetes Legendre-Polynom oder Wahrscheinlichkeit",
   "S": "Spinoperator oder Spin-Quantenzahl",
   "S_+": "Aufsteigeoperator des Spins",
   "S_x": "x-Komponente des Spins",
   "S_y": "y-Komponente des Spins",
   "S_z": "z-Komponente des Spins",
   "S_−": "Absteigeoperator des Spins",
   "U": "unitärer Drehungs- oder Zeitentwicklungsoperator",
   "Y": "Kugelflächenfunktion",
   "a": "beliebiger Vektor",
   "b": "beliebiger Vektor",
   "c": "gesuchter Eigenvektor",
   "c_1": "Komponente des gesuchten Eigenvektors",
   "c_2": "Komponente des gesuchten Eigenvektors",
   "d_1": "Komponente des gesuchten Eigenvektors",
   "d_2": "Komponente des gesuchten Eigenvektors",
   "e": "Elementarladung oder Eulersche Zahl",
   "e_z": "Einheitsvektor in z-Richtung",
   "g": "Landé-Faktor oder gyromagnetischer Faktor",
   "i": "imaginäre Einheit",
   "j": "Gesamtdrehimpulsquantenzahl",
   "j_1": "Drehimpulsquantenzahl des ersten Systems",
   "j_2": "Drehimpulsquantenzahl des zweiten Systems",
   "m": "magnetische Quantenzahl oder Masse des Teilchens",
   "m_1": "magnetische Quantenzahl des ersten Systems",
   "m_2": "magnetische Quantenzahl des zweiten Systems",
   "n": "ganze Zahl (n = 2 m_max) oder Einheitsvektor der Drehachse",
   "p": "Impulsoperator oder Impuls",
   "r": "Ortsvektor oder Abstand zum Ursprung",
   "s": "Spinquantenzahl",
   "s_1": "Spinquantenzahl des ersten Teilchens",
   "s_2": "Spinquantenzahl des zweiten Teilchens",
   "s_x": "Messwert (Eigenwert) der x-Komponente des Spins",
   "t": "Zeit",
   "u_1": "Komponente des gesuchten Eigenvektors",
   "u_2": "Komponente des gesuchten Eigenvektors",
   "v_1": "Komponente des gesuchten Eigenvektors",
   "v_2": "Komponente des gesuchten Eigenvektors",
   "x": "x-Koordinate",
   "x_j": "j-te Komponente des Ortes (x, y oder z)",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "ħ": "reduzierte Plancksche Konstante",
   "α": "Entwicklungskoeffizient oder Drehwinkel",
   "β": "Entwicklungskoeffizient",
   "γ": "gyromagnetisches Verhältnis",
   "δ": "Kronecker-Delta",
   "ε": "Levi-Civita-Symbol",
   "θ": "Polarwinkel in Kugelkoordinaten, Drehwinkel oder Neigungswinkel",
   "λ": "Eigenwert des Drehimpulsquadrats oder Eigenwert einer Pauli-Matrix",
   "μ": "magnetisches Dipolmoment oder Eigenwertindex",
   "ξ": "Stärke der Spin-Bahn-Kopplung, hängt vom Abstand r ab",
   "π": "Kreiszahl",
   "σ": "Pauli-Spinmatrix",
   "σ_x": "erste Pauli-Matrix",
   "σ_y": "zweite Pauli-Matrix",
   "σ_z": "dritte Pauli-Matrix",
   "φ": "Azimutwinkel in Kugelkoordinaten",
   "χ": "Spinor (Zweikomponenten-Zustandsvektor)",
   "χ′": "Spinor nach der Drehung",
   "ψ": "Wellenfunktion oder Zustandsvektor",
   "ω_L": "Larmor-Kreisfrequenz",
   "◌̂": "als Operator"
  }
 },
 "eichung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{B} = \\operatorname{rot}\\vec{A}, \\qquad \\vec{E} = -\\nabla\\varphi - \\partial_t\\vec{A}"
    ],
    "grund": true,
    "html": "<p>Das Magnetfeld $\\vec{B}$ ist die Drehung\n($\\operatorname{rot}$) des Vektorpotentials. Das elektrische Feld $\\vec{E}$ setzt sich aus\ndem Gefälle ($\\nabla$) von $\\varphi$ und der zeitlichen Änderung ($\\partial_t$) von\n$\\vec{A}$ zusammen.</p>",
    "name": "Felder aus Potentialen",
    "tab": "verstehen",
    "titel": "Felder aus Potentialen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{A}' = \\vec{A} + \\nabla\\chi, \\qquad \\varphi' = \\varphi - \\partial_t\\chi"
    ],
    "grund": true,
    "html": "<p>Mit einer frei wählbaren Funktion $\\chi$ werden beide\nPotentiale gemeinsam verändert. Die Felder $\\vec{E}$ und $\\vec{B}$ bleiben dabei genau\ngleich.</p>",
    "name": "Eichtransformation",
    "tab": "verstehen",
    "titel": "Eichtransformation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\operatorname{div}\\vec{A} = 0"
    ],
    "grund": true,
    "html": "<p>Das Vektorpotential hat keine Quellen\n($\\operatorname{div}$ misst die Quellen eines Feldes).</p>",
    "name": "Coulomb-Eichung",
    "tab": "verstehen",
    "titel": "Coulomb-Eichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\operatorname{div}\\vec{A} + \\frac{1}{c^2}\\,\\partial_t\\varphi = 0"
    ],
    "grund": true,
    "html": "<p>Koppelt die Quellen von $\\vec{A}$ an die zeitliche\nÄnderung von $\\varphi$. Dann erfüllen beide Potentiale dieselbe Wellengleichung mit der\nLichtgeschwindigkeit $c$.</p>",
    "name": "Lorenz-Eichung",
    "tab": "verstehen",
    "titel": "Lorenz-Eichung"
   },
   {
    "abschnitt": "Welche Wahl macht die Rechnung leicht?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Felder $\\vec{E}$ und $\\vec{B}$ lassen sich aus zwei Potentialen berechnen, dem skalaren\nPotential $\\varphi$ und dem Vektorpotential $\\vec{A}$. Diese Potentiale sind nicht eindeutig:\nMan darf sie durch eine Eichtransformation verändern, ohne dass sich die Felder ändern. Das ist\nähnlich wie bei der Höhe, deren Nullpunkt du frei wählst. Die Freiheit lässt sich ausnutzen:\nDie Coulomb-Eichung vereinfacht langsam veränderliche Vorgänge (Atome, Moleküle), die Lorenz-Eichung die Strahlung.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Ausblick: die relativistische Form",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta\\varphi = -\\rho/\\varepsilon_0",
     "\\Box\\vec{A} = -\\mu_0\\vec{j}_t",
     "\\operatorname{div}\\vec{A} + c^{-2}\\partial_t\\varphi = 0",
     "\\Box\\varphi = -\\rho/\\varepsilon_0",
     "\\Box\\vec{A} = -\\mu_0\\vec{j}",
     "t_\\text{ret} = t - |\\vec{r}-\\vec{r}'|/c",
     "\\Box\\chi = 0",
     "A^\\mu = (\\varphi/c, \\vec{A})",
     "\\Box A^\\mu = -\\mu_0 j^\\mu",
     "\\partial_\\mu A^\\mu = 0"
    ],
    "html": "<p>$\\vec{B} = \\operatorname{rot}\\vec{A}$, $\\vec{E} = -\\nabla\\varphi - \\partial_t\\vec{A}$.\nEichtransformation: $\\vec{A}' = \\vec{A} + \\nabla\\chi$, $\\varphi' = \\varphi - \\partial_t\\chi$, die Felder bleiben gleich.\nCoulomb-Eichung $\\operatorname{div}\\vec{A} = 0$: $\\Delta\\varphi = -\\rho/\\varepsilon_0$ (instantan), $\\Box\\vec{A} = -\\mu_0\\vec{j}_t$.\nLorenz-Eichung $\\operatorname{div}\\vec{A} + c^{-2}\\partial_t\\varphi = 0$: $\\Box\\varphi = -\\rho/\\varepsilon_0$, $\\Box\\vec{A} = -\\mu_0\\vec{j}$,\nLösung mit retardierter Zeit $t_\\text{ret} = t - |\\vec{r}-\\vec{r}'|/c$.\nRestfreiheit der Lorenz-Eichung: $\\Box\\chi = 0$. Nur der transversale Teil von $\\vec{A}$ ist eichinvariant und trägt allein zu $\\vec{B}$ bei.\nRelativistisch: $A^\\mu = (\\varphi/c, \\vec{A})$, $\\Box A^\\mu = -\\mu_0 j^\\mu$, $\\partial_\\mu A^\\mu = 0$.</p>",
    "name": "Ausblick: die relativistische Form",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Vektorpotential",
   "A_0": "Amplitude des Vektorpotentials der Welle",
   "A_l": "longitudinaler (wirbelfreier) Anteil des Vektorpotentials",
   "A_t": "transversaler (quellenfreier) Anteil des Vektorpotentials",
   "A_x": "x-Komponente des Vektorpotentials",
   "A_y": "y-Komponente des Vektorpotentials",
   "A_z": "z-Komponente des Vektorpotentials",
   "A_φ": "Umfangskomponente des Vektorpotentials",
   "A′": "Vektorpotential nach der Eichtransformation",
   "B": "magnetische Flussdichte",
   "B_0": "Flussdichte des homogenen Feldes",
   "B_z": "z-Komponente der Flussdichte",
   "B′_z": "z-Komponente der Flussdichte, berechnet aus dem Vektorpotential A′",
   "E": "elektrische Feldstärke",
   "E_0": "Feldstärke des homogenen Feldes",
   "K": "Konstante mit der Einheit Tesla",
   "R": "Radius der Spule",
   "a": "Hilfsfeld: Wert von div A bzw. beliebiges Vektorfeld bei der Zerlegung",
   "a_l": "longitudinaler Anteil eines Vektorfeldes",
   "a_t": "transversaler Anteil eines Vektorfeldes",
   "c": "Lichtgeschwindigkeit, 2,998·10⁸ m/s",
   "e": "Einheitsvektor (ê_x, ê_z)",
   "f": "Frequenz",
   "h": "beliebige Lösung der Laplace-Gleichung (Δh = 0)",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Stromdichte",
   "j_t": "transversaler Anteil der Stromdichte",
   "k": "Wellenvektor bzw. Wellenzahl (Betrag)",
   "r": "Ort bzw. Abstand von der Achse",
   "r′": "Ort der Ladungen und Ströme (über ihn wird integriert)",
   "s": "Weg längs der Randkurve (ds: Wegelement)",
   "t": "Zeit",
   "t_ret": "retardierte Zeit",
   "x": "Ortskoordinate",
   "y": "Ortskoordinate",
   "z": "Ortskoordinate",
   "Δ": "Laplace-Operator",
   "Λ": "Ausdruck der Lorenz-Bedingung, div A + (1/c²) ∂φ/∂t",
   "Φ": "magnetischer Fluss",
   "α": "skalares Potential des longitudinalen Anteils",
   "β": "Vektorpotential des transversalen Anteils",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "μ": "Index der Vierervektoren (0 bis 3)",
   "μ_0": "magnetische Feldkonstante, 4π·10⁻⁷ N/A²",
   "π": "Kreiszahl",
   "ρ": "Raumladungsdichte",
   "φ": "skalares Potential",
   "φ_0": "Amplitude des skalaren Potentials der Welle",
   "φ′": "skalares Potential nach der Eichtransformation",
   "χ": "Eichfunktion, beliebiges skalares Feld",
   "ω": "Kreisfrequenz",
   "□": "d'Alembert-Operator Δ − (1/c²) ∂²/∂t²",
   "◌̃": "Fourier-Transformierte"
  }
 },
 "eigenwerte": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A v = \\lambda v, \\qquad v \\neq 0"
    ],
    "grund": true,
    "html": "<p>Die Matrix bildet den\nVektor $v$ auf ein Vielfaches von sich selbst ab. $v$ heißt\nEigenvektor, die Zahl $\\lambda$ Eigenwert.</p>",
    "name": "Eigenwertgleichung",
    "tab": "verstehen",
    "titel": "Eigenwertgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p_A(\\lambda) = \\det(\\lambda E - A) = 0"
    ],
    "grund": true,
    "html": "<p>Ihre Lösungen\nsind die Eigenwerte. Für eine $n \\times n$-Matrix ist links ein\nPolynom vom Grad $n$.</p>",
    "name": "Charakteristische Gleichung",
    "tab": "verstehen",
    "titel": "Charakteristische Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\lambda_1 + \\dots + \\lambda_n = \\operatorname{tr} A \\\\ \\lambda_1 \\cdots \\lambda_n = \\det A \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Eigenwerte\naddieren sich zur Spur und multiplizieren sich zur\nDeterminante, eine schnelle Kontrolle jeder Rechnung.</p>",
    "name": "Spur und Determinante",
    "tab": "verstehen",
    "titel": "Spur und Determinante"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "S^{-1} A S = \\begin{pmatrix} \\lambda_1 & & 0 \\\\ & \\ddots & \\\\ 0 & & \\lambda_n \\end{pmatrix}"
    ],
    "grund": true,
    "html": "<p>In den Spalten von $S$\nstehen die Eigenvektoren. Im Koordinatensystem aus\nEigenvektoren wird $A$ zur Diagonalmatrix der Eigenwerte.</p>",
    "name": "Diagonalisierung",
    "tab": "verstehen",
    "titel": "Diagonalisierung"
   },
   {
    "abschnitt": "Wann klappt es nicht?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "(A - \\lambda E)v = 0"
    ],
    "html": "<ul>\n<li>Ein Eigenvektor ist eine Richtung, die die Matrix nur streckt\noder umklappt; der Streckfaktor ist der Eigenwert.</li>\n<li>Die Eigenwerte sind die Nullstellen von $\\det(\\lambda E - A)$,\ndie Eigenvektoren die Lösungen von $(A - \\lambda E)v = 0$.</li>\n<li>Gibt es genug Eigenvektoren für eine Basis, wird die Matrix in\ndieser Basis diagonal und gekoppelte Gleichungen entkoppeln.</li>\n<li>Drehungen der Ebene (außer um $0°$ und $180°$) haben komplexe Eigenwerte, Scherungen zu wenige\nEigenvektoren; symmetrische Matrizen lassen sich immer\ndiagonalisieren.</li>\n</ul>",
    "name": "Wann klappt es nicht?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Ähnliche Matrizen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "B = S^{-1}AS"
    ],
    "html": "<p>$A, B \\in K^{n \\times n}$ heißen <strong>ähnlich</strong>, wenn\nes eine invertierbare Matrix $S$ gibt mit $B = S^{-1}AS$.</p>",
    "name": "Ähnlichkeit",
    "tab": "vertiefung",
    "titel": "Definition (Ähnlichkeit)"
   },
   {
    "abschnitt": "Eigenwerte, Eigenvektoren, Eigenräume",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\operatorname{Eig}(F, \\lambda) &= \\{ v \\in V \\mid F(v) = \\lambda v \\} \\\\ &= \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id}_V) \\end{aligned}"
    ],
    "html": "<p>$\\lambda \\in K$ heißt <strong>Eigenwert</strong> von $F$, wenn\nes ein $v \\in V$, $v \\ne 0$, gibt mit $F(v) = \\lambda v$; jedes\nsolche $v$ heißt <strong>Eigenvektor</strong> zu $\\lambda$. Der\n<strong>Eigenraum</strong>\n$$ \\begin{aligned} \\operatorname{Eig}(F, \\lambda) &= \\{ v \\in V \\mid F(v) = \\lambda v \\} \\\\ &= \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id}_V) \\end{aligned} $$\nist ein Untervektorraum. $F$ heißt\n<strong>diagonalisierbar</strong>, wenn $V$ eine Basis aus\nEigenvektoren von $F$ hat.</p>",
    "name": "Eigenwerte, Eigenvektoren, Eigenräume",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Eigenwerte, Eigenvektoren, Eigenräume",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sind $v_1, \\dots, v_m$ Eigenvektoren zu paarweise verschiedenen\nEigenwerten $\\lambda_1, \\dots, \\lambda_m$, so sind sie linear\nunabhängig. Insbesondere hat $F$ höchstens $n$ verschiedene\nEigenwerte, und hat $F$ genau $n$ verschiedene, so ist $F$\ndiagonalisierbar.</p>",
    "name": "Eigenvektoren zu verschiedenen Eigenwerten",
    "tab": "vertiefung",
    "titel": "Satz (Eigenvektoren zu verschiedenen Eigenwerten)"
   },
   {
    "abschnitt": "Das charakteristische Polynom",
    "art": "Satz und Definition",
    "aus_text": false,
    "formeln": [
     "p_A(t) = \\det(t E_n - A), \\qquad \\operatorname{tr} A = \\sum_{i=1}^n a_{ii} .",
     "p_A(t) = t^n - \\operatorname{tr}(A)\\, t^{n-1} + \\dots + (-1)^n \\det A ."
    ],
    "html": "<p>$\\lambda$ ist genau dann Eigenwert von $A$, wenn\n$\\det(\\lambda E_n - A) = 0$. Das <strong>charakteristische\nPolynom</strong> und die <strong>Spur</strong> sind\n$$ p_A(t) = \\det(t E_n - A), \\qquad \\operatorname{tr} A = \\sum_{i=1}^n a_{ii} . $$\nEs gilt\n$$ p_A(t) = t^n - \\operatorname{tr}(A)\\, t^{n-1} + \\dots + (-1)^n \\det A . $$</p>",
    "name": "Das charakteristische Polynom",
    "tab": "vertiefung",
    "titel": "Satz und Definition"
   },
   {
    "abschnitt": "Das charakteristische Polynom",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\operatorname{tr} A = \\lambda_1 + \\dots + \\lambda_n, \\qquad \\det A = \\lambda_1 \\cdots \\lambda_n ."
    ],
    "html": "<p>Es ist $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$. Ähnliche\nMatrizen haben dasselbe charakteristische Polynom, also dieselben\nEigenwerte, dieselbe Spur und dieselbe Determinante. Zerfällt\n$p_A(t) = (t - \\lambda_1) \\cdots (t - \\lambda_n)$ in\nLinearfaktoren (Eigenwerte mehrfach gezählt), so ist\n$$ \\operatorname{tr} A = \\lambda_1 + \\dots + \\lambda_n, \\qquad \\det A = \\lambda_1 \\cdots \\lambda_n . $$</p>",
    "name": "Invarianz",
    "tab": "vertiefung",
    "titel": "Satz (Invarianz)"
   },
   {
    "abschnitt": "Diagonalisieren",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "S = (v_1, \\dots, v_n)",
     "S^{-1}AS = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)",
     "Av_i = \\lambda_i v_i"
    ],
    "html": "<p>Sei $S = (v_1, \\dots, v_n)$ mit Spalten $v_i \\in K^n$. Dann\ngilt $S^{-1}AS = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$\ngenau dann, wenn $S$ invertierbar ist und $Av_i = \\lambda_i v_i$\nfür alle $i$.</p>",
    "name": "Diagonalisierung",
    "tab": "vertiefung",
    "titel": "Satz (Diagonalisierung)"
   },
   {
    "abschnitt": "Diagonalisieren",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "V = \\operatorname{Eig}(F, \\lambda_1) \\oplus \\dots \\oplus \\operatorname{Eig}(F, \\lambda_m)"
    ],
    "html": "<p>Für jeden Eigenwert gilt $1 \\le s \\le r$. Folgende Aussagen sind\näquivalent:</p>\n<ol type=\"a\">\n<li>$F$ ist diagonalisierbar.</li>\n<li>$p_F$ zerfällt über $K$ in Linearfaktoren, und für jeden\nEigenwert ist die geometrische gleich der algebraischen\nVielfachheit.</li>\n<li>$V$ ist die direkte Summe der Eigenräume,\n$V = \\operatorname{Eig}(F, \\lambda_1) \\oplus \\dots \\oplus \\operatorname{Eig}(F, \\lambda_m)$\nüber die verschiedenen Eigenwerte.</li>\n</ol>",
    "name": "Vielfachheiten und Diagonalisierbarkeit",
    "tab": "vertiefung",
    "titel": "Satz (Vielfachheiten und Diagonalisierbarkeit)"
   },
   {
    "abschnitt": "Potenzen und Matrixexponential",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} A^k = S D^k S^{-1}, \\\\ \\mathrm e^{At} = \\sum_{k=0}^\\infty \\frac{(At)^k}{k!} = S \\operatorname{diag}\\left(\\mathrm e^{\\lambda_1 t}, \\dots, \\mathrm e^{\\lambda_n t}\\right) S^{-1} . \\end{gathered}"
    ],
    "html": "<p>Ist $A = SDS^{-1}$ mit $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$, so ist\n$$ \\begin{gathered} A^k = S D^k S^{-1}, \\\\ \\mathrm e^{At} = \\sum_{k=0}^\\infty \\frac{(At)^k}{k!} = S \\operatorname{diag}\\left(\\mathrm e^{\\lambda_1 t}, \\dots, \\mathrm e^{\\lambda_n t}\\right) S^{-1} . \\end{gathered} $$</p>",
    "name": "Funktionen diagonalisierbarer Matrizen",
    "tab": "vertiefung",
    "titel": "Satz (Funktionen diagonalisierbarer Matrizen)"
   },
   {
    "abschnitt": "Potenzen und Matrixexponential",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\dot x = Ax",
     "x(t) = \\mathrm e^{At} x_0 = \\sum_i c_i\\, \\mathrm e^{\\lambda_i t} v_i",
     "\\ddot x = -Kx",
     "x = v\\cos(\\omega t)",
     "Kv = \\omega^2 v"
    ],
    "html": "<p>Ist $A$ diagonalisierbar, so ist die Lösung von $\\dot x = Ax$\n$x(t) = \\mathrm e^{At} x_0 = \\sum_i c_i\\, \\mathrm e^{\\lambda_i t} v_i$.\nBei $\\ddot x = -Kx$ macht der Ansatz $x = v\\cos(\\omega t)$ daraus\n$Kv = \\omega^2 v$: Die Eigenwerte von $K$ sind die Quadrate der\nNormalfrequenzen.</p>",
    "name": "Potenzen und Matrixexponential",
    "tab": "vertiefung",
    "titel": "Ergebnis"
   },
   {
    "abschnitt": "Vertauschbare Abbildungen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "F \\circ G = G \\circ F"
    ],
    "html": "<p>$F$ und $G$ seien diagonalisierbar. Es gibt genau dann eine\ngemeinsame Basis aus Eigenvektoren von $F$ und $G$, wenn\n$F \\circ G = G \\circ F$.</p>",
    "name": "Simultane Diagonalisierung",
    "tab": "vertiefung",
    "titel": "Satz (simultane Diagonalisierung)"
   },
   {
    "abschnitt": "Der Satz von Cayley-Hamilton",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "p_F(F) = 0"
    ],
    "html": "<p>Jeder Endomorphismus ist Nullstelle seines charakteristischen\nPolynoms: $p_F(F) = 0$.</p>",
    "name": "Cayley-Hamilton",
    "tab": "vertiefung",
    "titel": "Satz (Cayley-Hamilton)"
   },
   {
    "abschnitt": "Der Satz von Cayley-Hamilton",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "M_F(F) = 0"
    ],
    "html": "<p>Es gibt genau ein normiertes Polynom $M_F$ kleinsten Grades mit\n$M_F(F) = 0$, das <strong>Minimalpolynom</strong>. Es teilt $p_F$\nund hat dieselben Nullstellen. $F$ ist genau dann\ndiagonalisierbar, wenn $M_F$ über $K$ in paarweise verschiedene\nLinearfaktoren zerfällt.</p>",
    "name": "Minimalpolynom, ohne Beweis",
    "tab": "vertiefung",
    "titel": "Satz (Minimalpolynom, ohne Beweis)"
   }
  ],
  "symbole": {
   "A": "quadratische Matrix",
   "A′": "rechter unterer Block der Matrix",
   "B": "quadratische Matrix",
   "D": "Diagonalmatrix der Eigenwerte",
   "E": "Einheitsmatrix",
   "E_2": "2×2-Einheitsmatrix",
   "E_n": "n×n-Einheitsmatrix",
   "F": "lineare Abbildung V → V (Endomorphismus)",
   "G": "lineare Abbildung V → V",
   "H": "Hamilton-Operator bzw. -Matrix",
   "J": "Jordan-Block",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "K_ij": "Kopplungsmatrix (Federkonstanten durch Massen)",
   "L": "Bahndrehimpuls",
   "L_x": "x-Komponente des Bahndrehimpulses",
   "L_z": "z-Komponente des Bahndrehimpulses",
   "M": "Minimalpolynom",
   "M_F": "Minimalpolynom von F",
   "M_J": "Minimalpolynom des Jordan-Blocks",
   "S": "Matrix aus Eigenvektoren (Basiswechsel)",
   "V": "Vektorraum",
   "W": "Untervektorraum",
   "a_11": "Diagonaleintrag oben links",
   "a_ii": "Diagonaleintrag von A",
   "a_ij": "Eintrag von A in Zeile i, Spalte j",
   "a_nn": "letzter Diagonaleintrag",
   "b_ji": "Eintrag von B",
   "c_0": "absoluter Koeffizient des Polynoms",
   "c_1": "Koeffizient",
   "c_2": "Koeffizient",
   "c_i": "Koeffizient",
   "c_k": "Koeffizient",
   "c_m": "Koeffizient",
   "c_n−1": "Koeffizient vor tⁿ⁻¹",
   "e": "Eulersche Zahl",
   "g": "Restfaktor mit g(λ) ≠ 0",
   "i": "Index bzw. imaginäre Einheit",
   "j": "Index",
   "k": "Exponent bzw. Index",
   "l": "Drehimpulsquantenzahl",
   "m": "Anzahl bzw. Masse",
   "n": "Größe der Matrix (Dimension)",
   "p": "Polynom",
   "p_A": "charakteristisches Polynom von A",
   "p_F": "charakteristisches Polynom von F",
   "r": "algebraische Vielfachheit",
   "s": "geometrische Vielfachheit",
   "t": "Unbestimmte des Polynoms bzw. Zeit",
   "v": "Eigenvektor",
   "v_1": "erster Eigenvektor",
   "v_2": "zweiter Eigenvektor",
   "v_i": "i-ter Eigenvektor",
   "v_m": "m-ter Eigenvektor",
   "v_n": "n-ter Eigenvektor",
   "x": "Vektor (Zustand des Systems)",
   "x_0": "Anfangszustand",
   "x_1": "Auslenkung des ersten Pendels bzw. Körpers",
   "x_2": "Auslenkung des zweiten Pendels bzw. Körpers",
   "y": "Koordinaten in der Eigenbasis",
   "y_i": "i-te Koordinate in der Eigenbasis",
   "α": "Drehwinkel",
   "γ": "Abklingkonstante",
   "λ": "Eigenwert",
   "λ_1": "erster Eigenwert",
   "λ_2": "zweiter Eigenwert",
   "λ_i": "i-ter Eigenwert",
   "λ_k": "k-ter Eigenwert",
   "λ_m": "m-ter Eigenwert",
   "λ_n": "n-ter Eigenwert",
   "μ": "Eigenwert",
   "π": "Kreiszahl",
   "σ_x": "erste Pauli-Matrix",
   "σ_y": "zweite Pauli-Matrix",
   "σ_z": "dritte Pauli-Matrix",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung"
  }
 },
 "elastizitaet": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\nu = -\\frac{\\Delta D / D}{\\Delta L / L}"
    ],
    "grund": true,
    "html": "<p>Die Zahl $\\nu$ vergleicht, um welchen Bruchteil die Dicke $D$ abnimmt, mit dem Bruchteil, um den die Länge $L$ zunimmt. Gummi hat $\\nu = 0{,}5$ (Volumen bleibt gleich), Kork fast $\\nu = 0$.</p>",
    "name": "Querkontraktionszahl",
    "tab": "verstehen",
    "titel": "Querkontraktionszahl"
   },
   {
    "abschnitt": "Spannung, Dehnung und das Hookesche Gesetz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sigma = E\\,\\varepsilon, \\qquad [E] = 1\\,\\mathrm{\\tfrac{N}{m^2}} = 1\\,\\mathrm{Pa}"
    ],
    "html": "$$ \\sigma = E\\,\\varepsilon, \\qquad [E] = 1\\,\\mathrm{\\tfrac{N}{m^2}} = 1\\,\\mathrm{Pa} $$\n<p>Der <em>Elastizitätsmodul</em> $E$ ist eine reine\nMaterialkonstante. Das Gesetz beschreibt rein elastisches Verhalten:\nDie Verformung ist vollständig umkehrbar, es geht keine Energie\nverloren.</p>",
    "name": "Hookesches Gesetz",
    "tab": "vertiefung",
    "titel": "Hookesches Gesetz"
   },
   {
    "abschnitt": "Scherung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\sigma = E\\varepsilon",
     "\\sigma = F/A",
     "\\varepsilon = \\Delta L/L",
     "\\nu = -\\varepsilon_\\perp/\\varepsilon_\\parallel",
     "\\Delta V/V = \\varepsilon(1-2\\nu)",
     "\\Delta p = -K\\,\\Delta V/V",
     "K = E/(3(1-2\\nu))",
     "\\tau = G\\gamma",
     "G = E/(2(1+\\nu))"
    ],
    "html": "<p>Dehnung: $\\sigma = E\\varepsilon$ mit $\\sigma = F/A$,\n$\\varepsilon = \\Delta L/L$. Querkontraktion:\n$\\nu = -\\varepsilon_\\perp/\\varepsilon_\\parallel$,\n$\\Delta V/V = \\varepsilon(1-2\\nu)$. Kompression:\n$\\Delta p = -K\\,\\Delta V/V$, $K = E/(3(1-2\\nu))$. Scherung:\n$\\tau = G\\gamma$, $G = E/(2(1+\\nu))$. Alle Gesetze gelten nur im\nelastischen Bereich kleiner Verformungen, die Formeln für $K$ und\n$G$ nur für isotrope Stoffe (gleiche Eigenschaften in alle\nRichtungen).</p>",
    "name": "Scherung",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche",
   "D": "Dicke (Durchmesser) des Stabs",
   "E": "Elastizitätsmodul",
   "F": "Kraft",
   "G": "Schubmodul",
   "H": "Höhe der Wassersäule",
   "K": "Kompressionsmodul",
   "K_St": "Kompressionsmodul von Stahl",
   "K_W": "Kompressionsmodul von Wasser",
   "L": "Länge",
   "V": "Volumen",
   "d": "Durchmesser des Seils",
   "g": "Fallbeschleunigung",
   "h": "Wassertiefe",
   "k": "Federkonstante",
   "k_Al": "Federkonstante des Aluminiumdrahts",
   "k_St": "Federkonstante des Stahldrahts",
   "m": "Masse",
   "p": "Druck",
   "x": "Auslenkung (Verschiebung)",
   "y": "Abstand vom unteren Seilende",
   "z": "Höhe des gescherten Körpers",
   "γ": "Scherwinkel",
   "ε": "Dehnung (relative Längenänderung)",
   "ε_x": "Dehnung in x-Richtung",
   "ε_xz": "Scherdehnung",
   "ε_y": "Dehnung in y-Richtung",
   "ε_z": "Dehnung in z-Richtung",
   "ε_∥": "Dehnung in Zugrichtung",
   "ε_⊥": "Dehnung quer zur Zugrichtung",
   "κ": "Kompressibilität (Kehrwert des Kompressionsmoduls)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ν": "Poissonzahl (Querkontraktionszahl)",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "σ": "mechanische Spannung (Kraft pro Fläche)",
   "τ": "Schubspannung"
  }
 },
 "elektrisches-feld": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Phi = \\oint_{\\partial V} \\vec{E} \\cdot \\mathrm{d}\\vec{A} = \\frac{Q_\\text{inn}}{\\varepsilon_0}"
    ],
    "grund": true,
    "html": "<p>Der Fluss $\\Phi$ zählt zusammen, wie viel Feld $\\vec{E}$ durch jedes\nFlächenstück $\\mathrm{d}\\vec{A}$ der geschlossenen Hülle nach außen tritt. Er ist gleich der eingeschlossenen\nLadung $Q_\\text{inn}$ geteilt durch die elektrische Feldkonstante $\\varepsilon_0$.</p>",
    "name": "Satz von Gauß",
    "tab": "verstehen",
    "titel": "Satz von Gauß"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E(r) = \\begin{cases} 0 & r \\lt R \\\\[2pt] \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} & r \\gt R \\end{cases}"
    ],
    "grund": true,
    "html": "<p>Innerhalb der Schale mit Radius $R$ ist das Feld null.\nAußerhalb ist es dasselbe wie das einer Punktladung $Q$ im Mittelpunkt, im Abstand $r$.</p>",
    "name": "Feld einer geladenen Kugelschale",
    "tab": "verstehen",
    "titel": "Feld einer geladenen Kugelschale"
   },
   {
    "abschnitt": "Feld an Grenzflächen und im Leiter",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{A} = Q_\\text{inn}/\\varepsilon_0",
     "\\vec{\\nabla}\\cdot\\vec{E} = \\rho/\\varepsilon_0",
     "E = Q/(4\\pi\\varepsilon_0 r^2)",
     "E = \\lambda/(2\\pi\\varepsilon_0 r)",
     "E = \\sigma/(2\\varepsilon_0)"
    ],
    "html": "<p>$\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{A} = Q_\\text{inn}/\\varepsilon_0$ und\n$\\vec{\\nabla}\\cdot\\vec{E} = \\rho/\\varepsilon_0$. Punkt: $E = Q/(4\\pi\\varepsilon_0 r^2)$,\nDraht: $E = \\lambda/(2\\pi\\varepsilon_0 r)$, Platte: $E = \\sigma/(2\\varepsilon_0)$.\nDie Gaußsche Fläche muss die Symmetrie des Problems haben. Der Satz\ngilt immer, bequem anwendbar ist er nur bei Symmetrie.</p>",
    "name": "Feld an Grenzflächen und im Leiter",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "E": "elektrische Feldstärke",
   "F": "Kraft",
   "L": "Länge",
   "Q": "Gesamtladung",
   "Q_inn": "umschlossene Ladung",
   "R": "Kugelradius",
   "R_1": "Radius des Innenleiters",
   "R_2": "Innenradius des Außenleiters",
   "V": "Volumen",
   "a": "Kantenlänge",
   "d": "Abstand",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "n": "Normalenvektor",
   "r": "Abstand von der Achse bzw. vom Mittelpunkt",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "Φ": "elektrischer Fluss",
   "Ω": "Raumwinkel",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "λ": "Linienladungsdichte (Ladung pro Länge)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ": "Raumladungsdichte",
   "ρ_0": "Ladungsdichte am Rand (r = R)",
   "σ": "Flächenladungsdichte"
  }
 },
 "elektronengas": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_F = \\frac{\\hbar^2}{2m_e}\\left(3\\pi^2 n\\right)^{2/3}"
    ],
    "grund": true,
    "html": "<p>Je dichter die Elektronen gepackt sind (Dichte $n$), desto höher reicht der See. Für Kupfer kommen etwa\nsieben Elektronenvolt heraus.</p>",
    "name": "Fermi-Energie",
    "tab": "verstehen",
    "titel": "Fermi-Energie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f(E) = \\frac{1}{\\mathrm{e}^{(E - \\mu)/k_BT} + 1}"
    ],
    "grund": true,
    "html": "<p>Die Wahrscheinlichkeit, dass ein Zustand der Energie $E$ besetzt ist. Am absoluten Nullpunkt\nspringt sie an der Fermi-Kante von eins auf null, bei Wärme verwischt die Stufe ein wenig.</p>",
    "name": "Fermi-Dirac-Verteilung",
    "tab": "verstehen",
    "titel": "Fermi-Dirac-Verteilung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "C_\\text{el} = \\frac{\\pi^2}{2}\\,Nk_B\\,\\frac{T}{T_F}"
    ],
    "grund": true,
    "html": "<p>Der klassische Wert $\\tfrac32Nk_B$, verkleinert auf etwa das Dreifache des Verhältnisses von Temperatur zu Fermi-Temperatur\n$T_F$ von einigen zehntausend Kelvin.</p>",
    "name": "Wärmekapazität der Elektronen",
    "tab": "verstehen",
    "titel": "Wärmekapazität der Elektronen"
   },
   {
    "abschnitt": "Fermi-Kugel und Fermi-Energie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} k_F = \\left(3\\pi^2 n\\right)^{1/3}, \\\\ E_F = \\frac{\\hbar^2 k_F^2}{2m_e} = \\frac{\\hbar^2}{2m_e}\\left(3\\pi^2 n\\right)^{2/3}, \\qquad v_F = \\frac{\\hbar k_F}{m_e}, \\\\ T_F = \\frac{E_F}{k_B} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} k_F = \\left(3\\pi^2 n\\right)^{1/3}, \\\\ E_F = \\frac{\\hbar^2 k_F^2}{2m_e} = \\frac{\\hbar^2}{2m_e}\\left(3\\pi^2 n\\right)^{2/3}, \\qquad v_F = \\frac{\\hbar k_F}{m_e}, \\\\ T_F = \\frac{E_F}{k_B} \\end{gathered} $$</p>\n<p>Die <strong>Fermi-Energie</strong> ist die Energie des höchsten besetzten Zustands bei $T = 0$.</p>",
    "name": "Fermi-Größen",
    "tab": "vertiefung",
    "titel": "Fermi-Größen"
   },
   {
    "abschnitt": "Wärmekapazität der Elektronen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} c_V = \\gamma\\,T, \\qquad \\gamma = \\frac{\\pi^2}{3}\\,D(E_F)\\,k_B^2 \\\\ \\Longrightarrow\\qquad c_V = \\frac{\\pi^2}{2}\\,\\frac{T}{T_F}\\,nk_B = \\frac{\\pi^2}{3}\\,\\frac{T}{T_F}\\cdot\\frac32\\,nk_B \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} c_V = \\gamma\\,T, \\qquad \\gamma = \\frac{\\pi^2}{3}\\,D(E_F)\\,k_B^2 \\\\ \\Longrightarrow\\qquad c_V = \\frac{\\pi^2}{2}\\,\\frac{T}{T_F}\\,nk_B = \\frac{\\pi^2}{3}\\,\\frac{T}{T_F}\\cdot\\frac32\\,nk_B \\end{gathered} $$</p>\n<p>Gegenüber dem klassischen Wert $\\tfrac32 nk_B$ ist sie um den Faktor $\\tfrac{\\pi^2}{3}\\,T/T_F$ verkleinert. Sie misst die Zustandsdichte an\nder Fermi-Kante.</p>",
    "name": "Wärmekapazität des Elektronengases",
    "tab": "vertiefung",
    "titel": "Wärmekapazität des Elektronengases"
   },
   {
    "abschnitt": "Wärmeleitung und Wiedemann-Franz-Gesetz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{\\kappa}{\\sigma} = L_0\\,T, \\\\ L_0 = \\frac{\\pi^2}{3}\\left(\\frac{k_B}{e}\\right)^2 = 2{,}44 \\cdot 10^{-8}\\,\\mathrm{W\\,\\Omega/K^2} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\frac{\\kappa}{\\sigma} = L_0\\,T, \\\\ L_0 = \\frac{\\pi^2}{3}\\left(\\frac{k_B}{e}\\right)^2 = 2{,}44 \\cdot 10^{-8}\\,\\mathrm{W\\,\\Omega/K^2} \\end{gathered} $$</p>\n<p>Gute elektrische Leiter sind gute Wärmeleiter, und das Verhältnis ist für alle Metalle gleich.</p>",
    "name": "Wiedemann-Franz-Gesetz",
    "tab": "vertiefung",
    "titel": "Wiedemann-Franz-Gesetz"
   }
  ],
  "symbole": {
   "B": "Kompressionsmodul",
   "C": "Wärmekapazität pro Mol",
   "C_el": "Wärmekapazität der Leitungselektronen",
   "D": "Zustandsdichte pro Volumen und Energieintervall",
   "E": "Energie eines Elektrons; bei Strom und Feld: elektrische Feldstärke",
   "E_F": "Fermi-Energie",
   "E_kin": "kinetische Energie",
   "F": "freie Energie",
   "L": "Kantenlänge des Kristallwürfels",
   "L_0": "Lorenz-Zahl",
   "N": "Zahl der Leitungselektronen",
   "R": "allgemeine Gaskonstante",
   "R_H": "Hall-Koeffizient",
   "S_k": "Zahl der Zustände pro Volumen im k-Raum",
   "T": "Temperatur",
   "T_F": "Fermi-Temperatur",
   "U": "innere Energie",
   "V": "Volumen des Kristalls",
   "W": "Tiefe des Potentialtopfs (Boden des Bandes bis Vakuumniveau)",
   "a": "Gitterkonstante",
   "c_V": "Wärmekapazität pro Volumen",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "f": "Fermi-Dirac-Verteilung (Besetzungswahrscheinlichkeit)",
   "h": "Plancksches Wirkungsquantum",
   "j": "Stromdichte",
   "k": "Wellenvektor bzw. Wellenzahl",
   "k_B": "Boltzmann-Konstante",
   "k_F": "Fermi-Wellenzahl (Radius der Fermi-Kugel)",
   "k_i": "Komponente des Wellenvektors",
   "l": "mittlere freie Weglänge",
   "m": "Masse",
   "m_e": "Masse des Elektrons",
   "n": "Elektronendichte (Zahl pro Volumen)",
   "n_2": "Elektronendichte pro Fläche",
   "n_i": "ganze Zahl (Abzählung der Wellenvektoren)",
   "p": "Druck",
   "r": "Ortsvektor",
   "t": "Zeit",
   "u": "Energiedichte (innere Energie pro Volumen)",
   "v": "Geschwindigkeit",
   "v_D": "Driftgeschwindigkeit",
   "v_F": "Fermi-Geschwindigkeit",
   "v_th": "mittlere thermische Geschwindigkeit (klassisch)",
   "x": "Ortskoordinate; in der Wärmekapazität dimensionslose Energie (E − μ)/k_BT",
   "y": "Ortskoordinate",
   "z": "Zahl der Leitungselektronen pro Atom",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "β": "Koeffizient des T³-Gesetzes der Phononen",
   "γ": "Sommerfeld-Koeffizient",
   "δ": "kleine Verschiebung",
   "κ": "Wärmeleitfähigkeit",
   "λ_F": "Fermi-Wellenlänge",
   "μ": "chemisches Potential; vor Einheiten: Mikro",
   "π": "Kreiszahl",
   "ρ": "spezifischer Widerstand",
   "σ": "elektrische Leitfähigkeit",
   "τ": "Stoßzeit (mittlere Zeit zwischen zwei Stößen)",
   "ψ": "Wellenfunktion"
  }
 },
 "em-wellen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta\\vec{E} - \\frac{1}{v^2}\\,\\partial_t^2\\vec{E} = 0"
    ],
    "grund": true,
    "html": "<p>Sie verknüpft, wie sich das elektrische Feld $\\vec{E}$\nvon Ort zu Ort ändert ($\\Delta$), mit seiner Änderung in der Zeit ($\\partial_t^2$). Jede\nLösung ist eine Welle, die mit der Geschwindigkeit $v$ läuft. Für das Magnetfeld gilt\ndieselbe Gleichung.</p>",
    "name": "Wellengleichung",
    "tab": "verstehen",
    "titel": "Wellengleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v = \\frac{1}{\\sqrt{\\varepsilon_0\\varepsilon_r\\mu_0\\mu_r}} = \\frac{c}{n}, \\qquad n = \\sqrt{\\varepsilon_r\\mu_r}"
    ],
    "grund": true,
    "html": "<p>Die Geschwindigkeit der Welle folgt aus\nzwei Naturkonstanten ($\\varepsilon_0$, $\\mu_0$) und zwei Materialzahlen des Stoffes\n($\\varepsilon_r$, $\\mu_r$). Im Vakuum sind beide Materialzahlen 1, dann läuft die Welle mit\n$c$.</p>",
    "name": "Lichtgeschwindigkeit im Stoff",
    "tab": "verstehen",
    "titel": "Lichtgeschwindigkeit im Stoff"
   },
   {
    "abschnitt": "Was gibt es außer sichtbarem Licht?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "v = \\lambda f"
    ],
    "html": "<p>Elektromagnetische Wellen sind Schwingungen des elektrischen und magnetischen Feldes, die\nsich ohne Medium mit Lichtgeschwindigkeit ausbreiten. Die Felder stehen senkrecht zueinander\nund zur Laufrichtung. Radio, Licht und Röntgenstrahlung unterscheiden sich nur durch\ndie Wellenlänge. In jedem Stoff gilt $v = \\lambda f$, die Frequenz bleibt dabei erhalten.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Kugelwellen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Box\\vec{E} = 0",
     "\\Box\\vec{B} = 0",
     "\\omega = vk",
     "w = \\varepsilon_0E^2",
     "I = \\tfrac{1}{2}\\varepsilon_0cE_0^2",
     "\\delta = 0,\\pm\\pi",
     "\\delta = \\pm\\pi/2",
     "v_p = \\omega/k",
     "v_g = \\mathrm{d}\\omega/\\mathrm{d}k",
     "\\psi = (A_0/r)\\,\\mathrm{e}^{\\mathrm{i}(kr-\\omega t)}",
     "I \\propto 1/r^2"
    ],
    "html": "<p>Aus Maxwell folgt $\\Box\\vec{E} = 0$, $\\Box\\vec{B} = 0$ mit $v = c/n$, $n = \\sqrt{\\varepsilon_r\\mu_r}$. Ebene Welle: $\\omega = vk$, $\\vec{E}\\perp\\vec{B}\\perp\\vec{k}$, $B = E/v$.\nVakuum: $w = \\varepsilon_0E^2$, $S = cw$, $I = \\tfrac{1}{2}\\varepsilon_0cE_0^2$. Polarisation: linear ($\\delta = 0,\\pm\\pi$), zirkular ($\\delta = \\pm\\pi/2$, gleiche Amplituden),\nsonst elliptisch. $v_p = \\omega/k$, $v_g = \\mathrm{d}\\omega/\\mathrm{d}k$. Kugelwelle: $\\psi = (A_0/r)\\,\\mathrm{e}^{\\mathrm{i}(kr-\\omega t)}$, $I \\propto 1/r^2$.</p>",
    "name": "Kugelwellen",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A_0": "Amplitude der Kugelwelle",
   "B": "magnetische Flussdichte",
   "B_0": "Amplitude der Flussdichte",
   "D": "Diffusionskonstante",
   "E": "elektrische Feldstärke",
   "E_0": "Amplitude der elektrischen Feldstärke (Vektor E₀ bei der komplexen Welle)",
   "E_ox": "komplexe Amplitude der x-Komponente",
   "E_oy": "komplexe Amplitude der y-Komponente",
   "E_x": "x-Komponente der elektrischen Feldstärke",
   "E_y": "y-Komponente der elektrischen Feldstärke",
   "H": "magnetische Feldstärke",
   "I": "Intensität (zeitlicher Mittelwert von S)",
   "P": "Leistung",
   "S": "Poynting-Vektor (Energiestromdichte)",
   "T": "Periodendauer",
   "V": "reduzierte radiale Wellenfunktion rψ",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Eulersche Zahl",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_±": "Basisvektoren der zirkularen Polarisation",
   "f": "Frequenz",
   "f_p": "Plasmafrequenz (in Hz)",
   "f′′": "zweite Ableitung von f (Form der Welle)",
   "g": "Impulsdichte des Feldes",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Stromdichte",
   "k": "Wellenzahl, Betrag des Wellenvektors",
   "k_0": "Wellenzahl in der Mitte des Wellenpakets",
   "n": "Brechungsindex",
   "r": "Abstand von der Quelle, Ortsvektor",
   "s": "Strecke",
   "t": "Zeit",
   "v": "Phasengeschwindigkeit im Medium",
   "v_g": "Gruppengeschwindigkeit",
   "v_p": "Phasengeschwindigkeit",
   "w": "Energiedichte",
   "x": "Ortskoordinate",
   "y": "Ortskoordinate",
   "z": "Ausbreitungsrichtung",
   "Φ": "Phase k·r − ωt der ebenen Welle",
   "α": "Winkel der Schwingungsrichtung zur x-Achse",
   "γ": "Phasenwinkel der zirkularen Anteile",
   "δ": "Phasenverschiebung zwischen E_x und E_y",
   "ε_0": "elektrische Feldkonstante",
   "ε_r": "relative Permittivität",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante",
   "μ_r": "relative Permeabilität",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "φ": "Anfangsphase der Feldkomponenten (Polarisation)",
   "ψ": "Feldkomponente (allgemeine Welle)",
   "ω": "Kreisfrequenz",
   "ω_0": "Kreisfrequenz in der Mitte des Wellenpakets",
   "ω_p": "Plasmafrequenz"
  }
 },
 "energieerhaltung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\text{pot} = m g h"
    ],
    "grund": true,
    "html": "<p>Die potentielle Energie wächst mit der Masse $m$ und mit der Höhe $h$; $g$ ist die Fallbeschleunigung.</p>",
    "name": "Lageenergie",
    "tab": "verstehen",
    "titel": "Lageenergie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\text{kin} = \\tfrac{1}{2}\\,m\\,v^2"
    ],
    "grund": true,
    "html": "<p>Die kinetische Energie wächst mit dem Quadrat der Geschwindigkeit $v$. Deshalb bringt doppeltes Tempo viermal so viel Energie.</p>",
    "name": "Bewegungsenergie",
    "tab": "verstehen",
    "titel": "Bewegungsenergie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\text{pot}(x) = \\tfrac{1}{2}\\,k\\,x^2"
    ],
    "grund": true,
    "html": "<p>Die gespeicherte Energie wächst mit dem Quadrat der Auslenkung $x$. Die Federkonstante $k$ sagt, wie steif die Feder ist.</p>",
    "name": "Energie der Feder",
    "tab": "verstehen",
    "titel": "Energie der Feder"
   },
   {
    "abschnitt": "Kinetische Energie und Energiesatz der Mechanik",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\text{ges} = E_\\text{kin} + E_\\text{pot} = \\tfrac{1}{2} m v^2 + E_\\text{pot}(\\vec{r}) = \\text{const} ."
    ],
    "html": "<p>Wirken nur konservative Kräfte, bleibt die mechanische\nGesamtenergie erhalten:</p>\n$$ E_\\text{ges} = E_\\text{kin} + E_\\text{pot} = \\tfrac{1}{2} m v^2 + E_\\text{pot}(\\vec{r}) = \\text{const} . $$",
    "name": "Energiesatz der Mechanik",
    "tab": "vertiefung",
    "titel": "Energiesatz der Mechanik"
   },
   {
    "abschnitt": "Die Kraft aus der potentiellen Energie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} W = -\\Delta E_\\text{pot}, \\qquad \\Delta E_\\text{kin} = W, \\\\ E_\\text{kin} + E_\\text{pot} = \\text{const}, \\qquad \\vec{F} = -\\nabla E_\\text{pot} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} W = -\\Delta E_\\text{pot}, \\qquad \\Delta E_\\text{kin} = W, \\\\ E_\\text{kin} + E_\\text{pot} = \\text{const}, \\qquad \\vec{F} = -\\nabla E_\\text{pot} \\end{gathered} $$\n<p>Wichtige potentielle Energien: $m g z$ (homogenes Schwerefeld),\n$-G M m/r$ (Gravitation, $E_\\text{pot}(\\infty) = 0$),\n$\\tfrac{1}{2} k x^2$ (Feder).</p>",
    "name": "Die Kraft aus der potentiellen Energie",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude (größte Auslenkung)",
   "E": "Energie",
   "E_ges": "Gesamtenergie",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "F": "Kraft",
   "F_R": "Reibungskraft",
   "G": "Gravitationskonstante",
   "L": "Länge der Schaukelseile",
   "M": "Masse des Zentralkörpers (z. B. Erde)",
   "Q": "durch Reibung in Wärme umgewandelte Energie",
   "R": "Radius des Zentralkörpers",
   "T": "Schwingungsdauer",
   "W": "Arbeit",
   "W_k": "Arbeit der Federkraft",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "g": "Fallbeschleunigung",
   "h": "Höhe",
   "h_0": "Starthöhe",
   "k": "Federkonstante",
   "m": "Masse",
   "r": "Ortsvektor (ohne Pfeil: Abstand vom Kraftzentrum)",
   "r_0": "Anfangsort",
   "r_1": "Ort zum Zeitpunkt t₁",
   "r_A": "Anfangspunkt des Wegs",
   "r_B": "Endpunkt des Wegs",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "r′": "Abstand, über den integriert wird",
   "t": "Zeit",
   "t_0": "Anfangszeitpunkt",
   "t_1": "späterer Zeitpunkt",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_1": "Geschwindigkeit zum Zeitpunkt t₁",
   "v_F": "Fluchtgeschwindigkeit",
   "x": "Auslenkung aus der Ruhelage",
   "x_f": "Endauslenkung",
   "x_i": "Anfangsauslenkung",
   "y": "y-Koordinate",
   "z": "Höhe (z-Achse nach oben)",
   "θ": "Auslenkwinkel gegen die Senkrechte",
   "μ_Gl": "Gleitreibungszahl",
   "μ_H": "Haftreibungszahl",
   "π": "Kreiszahl π ≈ 3,14159",
   "◌̄": "Mittelwert"
  }
 },
 "ensembles": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p_i = \\frac{\\mathrm{e}^{-\\beta E_i}}{Z}, \\qquad Z = \\sum_i \\mathrm{e}^{-\\beta E_i}"
    ],
    "grund": true,
    "html": "<p>Die Wahrscheinlichkeit $p_i$ des Zustands mit der Energie $E_i$ ist sein\nBoltzmann-Faktor, geteilt durch die Summe $Z$ aller Faktoren. Dabei steht $\\beta$ kurz für $1/(k_\\mathrm{B}T)$.</p>",
    "name": "Boltzmann-Verteilung und Zustandssumme",
    "tab": "verstehen",
    "titel": "Boltzmann-Verteilung und Zustandssumme"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F = -k_\\mathrm{B}T\\ln Z"
    ],
    "grund": true,
    "html": "<p>Kennt man $Z$, folgt daraus die freie Energie $F$ und mit ihr\ndie übrigen thermodynamischen Größen des Systems.</p>",
    "name": "Freie Energie aus der Zustandssumme",
    "tab": "verstehen",
    "titel": "Freie Energie aus der Zustandssumme"
   },
   {
    "abschnitt": "Welche Zustände sind im Wärmebad wahrscheinlich?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Thermodynamik großer Systeme ist angewandte Statistik. Ein\nEnsemble ist eine gedachte Schar identischer Systeme. Im Wärmebad\nist jeder Zustand mit der Energie $E$ mit dem Faktor\n$\\mathrm{e}^{-E/(k_\\mathrm{B}T)}$ gewichtet, und die Summe über alle Zustände\nenthält die gesamte Thermodynamik.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Großkanonisches Ensemble",
    "art": "",
    "aus_text": true,
    "formeln": [
     "U = -\\partial\\ln Z/\\partial\\beta",
     "p = k_\\mathrm{B}T\\,\\partial\\ln Z/\\partial V",
     "S = -k_\\mathrm{B}\\sum p_i\\ln p_i",
     "\\Delta E^2 = k_\\mathrm{B}T^2 C_V",
     "\\propto 1/\\sqrt N",
     "Z_\\text{GK} = \\sum_N \\mathrm{e}^{\\beta\\mu N}Z",
     "\\Phi = -pV"
    ],
    "html": "<p>Kanonisch: $p_i = \\mathrm{e}^{-\\beta E_i}/Z$, $Z = \\sum_i \\mathrm{e}^{-\\beta E_i}$,\n$U = -\\partial\\ln Z/\\partial\\beta$, $F = -k_\\mathrm{B}T\\ln Z$,\n$p = k_\\mathrm{B}T\\,\\partial\\ln Z/\\partial V$,\n$S = -k_\\mathrm{B}\\sum p_i\\ln p_i$. Fluktuation: $\\Delta E^2 = k_\\mathrm{B}T^2 C_V$,\nrelativ $\\propto 1/\\sqrt N$. Großkanonisch: $Z_\\text{GK} = \\sum_N \\mathrm{e}^{\\beta\\mu N}Z$,\n$\\Phi = -pV$.</p>",
    "name": "Großkanonisches Ensemble",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "magnetische Flussdichte",
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "E": "Energie",
   "E_i": "Energie des Mikrozustands i",
   "F": "freie Energie",
   "H": "Skalenhöhe bzw. Hamilton-Funktion",
   "M": "Magnetisierung bzw. molare Masse (Beispiel 2)",
   "N": "Teilchenzahl",
   "N_A": "Avogadro-Konstante",
   "Q": "Wärme",
   "R": "universelle Gaskonstante",
   "S": "Entropie",
   "T": "absolute Temperatur",
   "U": "innere Energie (Mittelwert der Energie)",
   "V": "Volumen",
   "W": "Arbeit",
   "Z": "Zustandssumme",
   "Z_GK": "großkanonische Zustandssumme",
   "a": "äußerer Parameter",
   "e": "Eulersche Zahl",
   "f": "Anzahl der Freiheitsgrade pro Teilchen",
   "g": "Fallbeschleunigung",
   "h": "Höhe bzw. Plancksches Wirkungsquantum",
   "i": "Index der Mikrozustände",
   "k_B": "Boltzmann-Konstante",
   "m": "magnetisches Moment bzw. Teilchenmasse",
   "n": "Teilchendichte N/V",
   "n_1": "Zahl der Teilchen im unteren Niveau",
   "n_2": "Zahl der Teilchen im oberen Niveau",
   "p": "Druck bzw. Impuls (in der Hamilton-Funktion)",
   "p_i": "Wahrscheinlichkeit des Mikrozustands i",
   "p_oben": "Wahrscheinlichkeit des oberen Zustands",
   "x": "Argument mB/(k_B T) bzw. Anteil",
   "z": "Fugazität e^(βμ)",
   "β": "inverse Temperatur 1/(k_B T)",
   "δ": "kleine Menge einer Prozessgröße",
   "ε": "Energieabstand der Niveaus",
   "λ": "thermische de-Broglie-Wellenlänge",
   "μ": "chemisches Potential",
   "μ_B": "Bohrsches Magneton",
   "π": "Kreiszahl"
  }
 },
 "entfernungen": {
  "kaesten": [
   {
    "abschnitt": "Wie sicher ist das alles?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "v = H_0 \\cdot d"
    ],
    "html": "<ul>\n<li>Im Sonnensystem misst man mit der Laufzeit von Laser- und Radarpulsen. Eine Strecke legt über die Keplerschen Gesetze alle anderen fest.</li>\n<li>Bei nahen Sternen liefert die Parallaxe die Entfernung, mit der Erdbahn als Basis. 1 Parsec = 3,26 Lichtjahre ist die Entfernung zu 1 Bogensekunde Parallaxe.</li>\n<li>Weiter draußen braucht man Standardkerzen: Die Helligkeit fällt mit dem Quadrat der Entfernung.</li>\n<li>Cepheiden verraten ihre Leuchtkraft über ihre Periode, Supernovae Ia reichen Milliarden Lichtjahre weit.</li>\n<li>Ganz oben genügt die Rotverschiebung, $v = H_0 \\cdot d$. Jede Sprosse wird mit der darunter geeicht; die Hubble-Spannung zeigt, dass noch nicht alles zusammenpasst.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "F": "Strahlungsfluss: Leistung, die pro Quadratmeter bei uns ankommt",
   "H_0": "Hubble-Konstante, rund 70 km/s pro Megaparsec",
   "L": "Leuchtkraft: Strahlungsleistung des Sterns (hier im sichtbaren Licht)",
   "L_⊙": "Leuchtkraft der Sonne, 3,83 · 10²⁶ W",
   "c": "Lichtgeschwindigkeit, 299 792 km/s",
   "d": "Entfernung",
   "p": "Parallaxe: halber Winkel, um den der Stern im Lauf eines Jahres hin- und herrückt",
   "t": "Laufzeit des Lichts hin und zurück",
   "v": "Fluchtgeschwindigkeit der Galaxie",
   "z": "Rotverschiebung: relative Verlängerung der Wellenlänge",
   "λ": "gemessene Wellenlänge",
   "λ_0": "Wellenlänge im Labor (in Ruhe)",
   "π": "Kreiszahl 3,14159…"
  }
 },
 "erzwungene-schwingung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "x(t) = A\\,\\mathrm{e}^{-\\gamma t}\\cos(\\omega_\\text{d} t + \\varphi)"
    ],
    "grund": true,
    "html": "<p>Die Auslenkung $x$ schwingt wie ein Kosinus, dessen Amplitude $A$\nmit dem Faktor $\\mathrm{e}^{-\\gamma t}$ schrumpft. Je größer die Abklingkonstante $\\gamma$, desto schneller\nkommt die Bewegung zur Ruhe; die Kreisfrequenz $\\omega_\\text{d}$ ist etwas kleiner als ohne Dämpfung.</p>",
    "name": "Gedämpfte Schwingung",
    "tab": "verstehen",
    "titel": "Gedämpfte Schwingung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}}"
    ],
    "grund": true,
    "html": "<p>Die Amplitude $A$ hängt von der Antriebsfrequenz $\\omega$ ab. Der Nenner wird\nam kleinsten, wenn $\\omega$ nahe der Eigenfrequenz $\\omega_0$ liegt; dort steigt die Amplitude umso höher, je\nkleiner die Dämpfung $\\gamma$ ist. $F_0$ ist die Stärke der antreibenden Kraft, $m$ die Masse.</p>",
    "name": "Resonanzkurve",
    "tab": "verstehen",
    "titel": "Resonanzkurve"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = \\frac{\\omega_0}{2\\gamma}"
    ],
    "grund": true,
    "html": "<p>Eigenfrequenz geteilt durch die doppelte Abklingkonstante. Eine hohe Güte bedeutet\nschwache Dämpfung und einen hohen, schmalen Resonanzgipfel.</p>",
    "name": "Güte",
    "tab": "verstehen",
    "titel": "Güte"
   },
   {
    "abschnitt": "Leistung und Leistungsresonanz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = (F_0/m)\\cos\\omega t",
     "\\omega_\\text{d} = \\sqrt{\\omega_0^2 - \\gamma^2}",
     "\\delta = \\gamma T",
     "\\omega_\\text{Res} = \\sqrt{\\omega_0^2 - 2\\gamma^2}",
     "\\langle P\\rangle_\\text{max} = F_0^2/(4m\\gamma)"
    ],
    "html": "<p>$\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = (F_0/m)\\cos\\omega t$.\nSchwache Dämpfung: $\\omega_\\text{d} = \\sqrt{\\omega_0^2 - \\gamma^2}$,\nAbklingen mit $\\mathrm{e}^{-\\gamma t}$, $\\delta = \\gamma T$. Stationäre\nLösung: $A(\\omega) = (F_0/m)/\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2}$,\nPhase $\\varphi$ stetig von $0$ über $-\\pi/2$ (bei $\\omega_0$) nach $-\\pi$.\nAmplitudenresonanz bei $\\omega_\\text{Res} = \\sqrt{\\omega_0^2 - 2\\gamma^2}$,\nLeistungsresonanz exakt bei $\\omega_0$ mit\n$\\langle P\\rangle_\\text{max} = F_0^2/(4m\\gamma)$.</p>",
    "name": "Leistung und Leistungsresonanz",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "A_1": "Anfangsamplitude des abklingenden Anteils",
   "A_2": "Amplitude der stationären Schwingung",
   "A_max": "maximale Amplitude",
   "C": "komplexe Amplitude",
   "D": "Radikand (Nenner der Amplitude)",
   "E": "Energie",
   "F": "Erregerkraft",
   "F_0": "Amplitude der Erregerkraft",
   "P": "Leistung",
   "Q": "Güte",
   "T": "Periodendauer",
   "b": "Reibungskoeffizient (Kraft = −b v)",
   "c": "Koeffizient",
   "c_1": "Koeffizient des Kosinus-Anteils",
   "c_2": "Koeffizient des Sinus-Anteils",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "i": "imaginäre Einheit",
   "k": "Federkonstante",
   "m": "Masse",
   "t": "Zeit",
   "u": "Hilfsgröße ω²",
   "v_0": "Anfangsgeschwindigkeit",
   "x": "Auslenkung (mit einem Punkt: Geschwindigkeit, mit zwei Punkten: Beschleunigung)",
   "z": "komplexe Auslenkung",
   "α": "Hilfsgröße √(γ² − ω_0²)",
   "γ": "Abklingkonstante b/(2m)",
   "δ": "logarithmisches Dekrement γT",
   "ζ": "Dämpfungsgrad γ/ω_0",
   "θ": "Hilfswinkel",
   "λ": "Lösungsparameter der charakteristischen Gleichung",
   "π": "Kreiszahl",
   "τ": "Abklingzeit 1/γ",
   "φ": "Phase der Auslenkung gegenüber der Kraft",
   "φ_1": "Anfangsphase des abklingenden Anteils",
   "ω": "Kreisfrequenz der Anregung",
   "ω_0": "Eigenkreisfrequenz der ungedämpften Schwingung",
   "ω_Res": "Kreisfrequenz der Amplitudenresonanz",
   "ω_d": "Kreisfrequenz der gedämpften Schwingung"
  }
 },
 "exoplaneten": {
  "kaesten": [
   {
    "abschnitt": "Wie riecht man an einer fremden Atmosphäre?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Exoplaneten findet man fast immer über ihren Stern: am Wackeln (Doppler-Verschiebung der Spektrallinien, liefert die Masse) und am Vorbeigang (Delle in der Helligkeit, liefert die Größe).</li>\n<li>Die Delle ist das Flächenverhältnis $(R_\\text{Planet}/R_\\text{Stern})^2$, bei der Erde vor der Sonne nur 0,008&nbsp;Prozent. Erst mehrere übereinandergelegte Durchgänge heben sie aus dem Rauschen.</li>\n<li>Masse und Größe ergeben die Dichte: Gestein oder Gas. Im Mittel hat jeder Stern mindestens einen Planeten.</li>\n<li>In der habitablen Zone kann es flüssiges Wasser geben. Bei roten Zwergen liegt sie sehr nah am Stern; dort sind Planeten leichter zu finden, aber vielleicht weniger lebensfreundlich.</li>\n<li>Nach Leben sucht man im Transmissionsspektrum der Atmosphäre, etwa nach Sauerstoff und Methan zugleich. Einen Nachweis gibt es bisher nicht.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "L": "Leuchtkraft des Sterns",
   "L_Sonne": "Leuchtkraft der Sonne",
   "M": "Masse des Planeten",
   "M_Erde": "Masse der Erde",
   "M_Jupiter": "Masse des Jupiter",
   "M_Sonne": "Masse der Sonne",
   "M_Stern": "Masse des Sterns",
   "R": "Radius des Planeten",
   "R_Erde": "Radius der Erde",
   "R_Planet": "Radius des Planeten",
   "R_Stern": "Radius des Sterns",
   "T": "Umlaufzeit des Planeten (sein Jahr)",
   "a": "Bahnradius des Planeten (Abstand zum Stern)",
   "d": "Abstand der habitablen Zone vom Stern",
   "p": "Wahrscheinlichkeit, dass ein zufällig liegender Planet von uns aus gesehen vor seinem Stern vorbeizieht",
   "v_Erde": "Bahngeschwindigkeit der Erde um die Sonne",
   "v_Jupiter": "Bahngeschwindigkeit des Jupiter um die Sonne",
   "v_Sonne": "Geschwindigkeit, mit der die Sonne um den gemeinsamen Schwerpunkt läuft",
   "δ": "Tiefe der Delle: Anteil des Sternlichts, den der Planet abdeckt",
   "ρ": "mittlere Dichte des Planeten",
   "ρ_Erde": "mittlere Dichte der Erde, 5,5 g/cm³"
  }
 },
 "extrema": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f(x_0 + h) \\approx f(x_0) + \\tfrac12\\,h^{\\mathsf T} H\\,h"
    ],
    "grund": true,
    "html": "<p>Der lineare\nTerm fehlt, weil der Gradient null ist. Ob $h^{\\mathsf T} H h$\nfür alle Richtungen positiv, negativ oder gemischt ist,\nentscheidet über Minimum, Maximum oder Sattel.</p>",
    "name": "Nähe eines kritischen Punkts",
    "tab": "verstehen",
    "titel": "Nähe eines kritischen Punkts"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\nabla f(x_0) = \\lambda\\,\\nabla g(x_0), \\qquad g(x_0) = c"
    ],
    "grund": true,
    "html": "<p>Am\nExtremum unter der Nebenbedingung $g = c$ sind die Gradienten\nparallel. Zusammen mit der Nebenbedingung sind das genug\nGleichungen für den Punkt und für $\\lambda$.</p>",
    "name": "Methode der Lagrange-Multiplikatoren",
    "tab": "verstehen",
    "titel": "Methode der Lagrange-Multiplikatoren"
   },
   {
    "abschnitt": "Lokale Extrema und kritische Punkte",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\nabla f(x_0) = 0 ."
    ],
    "html": "<p>$f$ hat in $x_0$ ein <strong>lokales Maximum</strong>, wenn es eine\nUmgebung $U$ von $x_0$ gibt mit $f(x) \\le f(x_0)$ für alle\n$x \\in U$; ein <strong>lokales Minimum</strong> mit $\\ge$; ein\n<strong>striktes</strong>, wenn für $x \\ne x_0$ sogar $\\lt$ bzw.\n$\\gt$ gilt. Ist $f$ in $x_0$ partiell differenzierbar und hat dort\nein lokales Extremum, so ist\n$$ \\nabla f(x_0) = 0 . $$\nEin Punkt mit $\\nabla f(x_0) = 0$ heißt <strong>kritisch</strong>;\nein kritischer Punkt ohne Extremum heißt\n<strong>Sattelpunkt</strong>.</p>",
    "name": "Definition und notwendige Bedingung",
    "tab": "vertiefung",
    "titel": "Definition und notwendige Bedingung"
   },
   {
    "abschnitt": "Hinreichende Bedingung: die Hesse-Matrix",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\nabla f(x_0) = 0"
    ],
    "html": "<p>Sei $f \\in C^2(G)$ und $\\nabla f(x_0) = 0$.</p>\n<ol type=\"a\">\n<li>$Hf(x_0)$ positiv definit $\\Rightarrow$ striktes lokales\nMinimum.</li>\n<li>$Hf(x_0)$ negativ definit $\\Rightarrow$ striktes lokales\nMaximum.</li>\n<li>$Hf(x_0)$ indefinit $\\Rightarrow$ Sattelpunkt.</li>\n</ol>",
    "name": "Hinreichende Bedingung",
    "tab": "vertiefung",
    "titel": "Satz (hinreichende Bedingung)"
   },
   {
    "abschnitt": "Hinreichende Bedingung: die Hesse-Matrix",
    "art": "",
    "aus_text": true,
    "formeln": [
     "A = (a_{jk})",
     "H = \\begin{pmatrix} f_{xx} &amp; f_{xy} \\\\ f_{xy} &amp; f_{yy}\\end{pmatrix}"
    ],
    "html": "<p>Eine symmetrische Matrix $A = (a_{jk})$ ist</p>\n<ul>\n<li>positiv definit $\\iff$ alle Eigenwerte $\\gt 0$ $\\iff$ alle\nführenden Hauptminoren\n$\\det(a_{jk})_{j,k \\le m} \\gt 0$ (Sylvester-Kriterium),</li>\n<li>negativ definit $\\iff$ alle Eigenwerte $\\lt 0$ $\\iff$\n$(-1)^m\\det(a_{jk})_{j,k \\le m} \\gt 0$ für alle $m$,</li>\n<li>indefinit $\\iff$ es gibt einen positiven und einen negativen\nEigenwert.</li>\n</ul>\n<p>Für $d = 2$ mit $H = \\begin{pmatrix} f_{xx} &amp; f_{xy} \\\\ f_{xy} &amp; f_{yy}\\end{pmatrix}$:\n$\\det H \\gt 0$ und $f_{xx} \\gt 0$ ergibt Minimum, $\\det H \\gt 0$\nund $f_{xx} \\lt 0$ Maximum, $\\det H \\lt 0$ Sattel.</p>",
    "name": "Definitheit prüfen",
    "tab": "vertiefung",
    "titel": "Definitheit prüfen"
   },
   {
    "abschnitt": "Extrema unter Nebenbedingungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\nabla f(x_0) = \\sum_{j=1}^m \\lambda_j\\,\\nabla g_j(x_0) ."
    ],
    "html": "<p>Seien $f \\in C^1(G)$, $g \\in C^1(G, \\mathbb R^m)$, $c$ ein\nregulärer Wert von $g$ und $M = g^{-1}(c)$. Hat $f$ in $x_0$ ein\nlokales Extremum auf $M$, so steht $\\nabla f(x_0)$ senkrecht auf\n$T_{x_0}M$, und es gibt Zahlen $\\lambda_1, \\dots, \\lambda_m$ mit\n$$ \\nabla f(x_0) = \\sum_{j=1}^m \\lambda_j\\,\\nabla g_j(x_0) . $$</p>",
    "name": "Lagrange-Multiplikatoren",
    "tab": "vertiefung",
    "titel": "Satz (Lagrange-Multiplikatoren)"
   },
   {
    "abschnitt": "Eigenwerte als Extrema",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\lambda_1 = \\max_{\\|x\\| = 1} x^{\\mathsf T}Ax, \\qquad \\lambda_d = \\min_{\\|x\\| = 1} x^{\\mathsf T}Ax"
    ],
    "html": "<p>Für symmetrisches $A \\in \\mathbb R^{d \\times d}$ ist\n$$ \\lambda_1 = \\max_{\\|x\\| = 1} x^{\\mathsf T}Ax, \\qquad \\lambda_d = \\min_{\\|x\\| = 1} x^{\\mathsf T}Ax $$\nder größte bzw. kleinste Eigenwert, und jeder Punkt, an dem das\nMaximum angenommen wird, ist ein Eigenvektor. Maximiert man\nzusätzlich unter der Nebenbedingung $x \\perp x_1$ (zweite\nNebenbedingung), erhält man den zweitgrößten Eigenwert, und so\nfort: Daraus folgt der\n<a href=\"lineare-algebra/spektralsatz.html#rayleigh\">Spektralsatz</a>, nach dem $A$ eine\nOrthonormalbasis aus Eigenvektoren mit reellen Eigenwerten\nhat.</p>",
    "name": "Eigenwerte als Extrema",
    "tab": "vertiefung",
    "titel": "Satz (Eigenwerte als Extrema)"
   }
  ],
  "symbole": {
   "A": "symmetrische Matrix",
   "B": "Matrix nahe bei A",
   "C": "C¹ bzw. C²: einmal bzw. zweimal stetig differenzierbare Funktionen",
   "F": "Kraft bzw. Optimalwert als Funktion von c",
   "F′": "Ableitung von F nach c: wie stark sich der beste Wert ändert, wenn man die Bedingung verschiebt",
   "G": "offene Definitionsmenge",
   "H": "Hesse-Matrix",
   "I": "Trägheitstensor",
   "J": "J g: Jacobi-Matrix von g",
   "K": "kompakte Menge",
   "M": "Menge, auf der gesucht wird (Nebenbedingung)",
   "N": "Normalenraum",
   "T": "Tangentialraum",
   "U": "Umgebung des Punktes",
   "c": "vorgegebener Wert der Nebenbedingung",
   "d": "Zahl der Variablen",
   "e": "Eulersche Zahl",
   "e_j": "j-ter Einheitsvektor",
   "f": "Funktion, deren Extrema gesucht sind",
   "g": "Funktion der Nebenbedingung",
   "g_j": "j-te Nebenbedingungsfunktion",
   "h": "kleine Verschiebung vom Punkt x₀",
   "j": "Index",
   "m": "Zahl der Nebenbedingungen bzw. Masse",
   "q": "quadratische Form",
   "t": "Kurvenparameter",
   "v": "Richtungsvektor",
   "w": "zweiter Richtungsvektor",
   "x": "erste Koordinate bzw. Punkt im Rⁿ",
   "x_0": "betrachteter (kritischer) Punkt",
   "x_1": "Eigenvektor zum größten Eigenwert",
   "y": "zweite Koordinate",
   "z": "dritte Koordinate",
   "α": "untere Schranke der quadratischen Form",
   "γ": "Kurve in der Nebenbedingungsmenge",
   "λ": "Lagrange-Multiplikator bzw. Eigenwert",
   "λ_1": "größter Eigenwert bzw. erster Lagrange-Multiplikator",
   "λ_d": "kleinster Eigenwert",
   "λ_j": "j-ter Lagrange-Multiplikator bzw. Eigenwert",
   "ξ": "Zwischenstelle auf der Strecke",
   "π": "Kreiszahl 3,14…",
   "ψ": "Wellenfunktion (Zustand)",
   "ω": "Kreisfrequenz",
   "ω_j": "Eigenkreisfrequenz"
  }
 },
 "feinstruktur": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta E_\\text{FS} = -\\frac{m c^2 (Z\\alpha)^4}{2 n^3}\\left(\\frac{1}{j + \\frac12} - \\frac{3}{4n}\\right)"
    ],
    "grund": true,
    "html": "<p>Um so viel verschieben Relativität und\nSpin die Bohrschen Stufen. Der Faktor $\\alpha^4$ mit der Feinstrukturkonstante $\\alpha\n\\approx 1/137$ macht die Verschiebung winzig. Sie hängt außer von $n$ nur vom\nGesamtdrehimpuls $j$ ab.</p>",
    "name": "Feinstruktur des Wasserstoffs",
    "tab": "verstehen",
    "titel": "Feinstruktur des Wasserstoffs"
   },
   {
    "abschnitt": "Die Summe: nur noch n und j",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\Delta E_\\text{FS} &= \\Delta E_\\text{kin} + \\Delta E_\\text{LS} + \\Delta E_\\text{D} \\\\ &= -\\frac{m c^2 (Z\\alpha)^4}{2 n^3}\\left(\\frac{1}{j + \\frac12} - \\frac{3}{4n}\\right) \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} \\Delta E_\\text{FS} &= \\Delta E_\\text{kin} + \\Delta E_\\text{LS} + \\Delta E_\\text{D} \\\\ &= -\\frac{m c^2 (Z\\alpha)^4}{2 n^3}\\left(\\frac{1}{j + \\frac12} - \\frac{3}{4n}\\right) \\end{aligned} $$\n<p>Die Energie hängt nur von $n$ und $j$ ab. Zustände mit gleichem $n$ und $j$, aber verschiedenem $l$ (etwa $2\\text{s}_{1/2}$ und\n$2\\text{p}_{1/2}$) bleiben entartet. Alle Niveaus werden abgesenkt; die Aufspaltung wächst mit $Z^4$ und fällt mit $n^3$.</p>",
    "name": "Feinstruktur wasserstoffähnlicher Atome",
    "tab": "vertiefung",
    "titel": "Feinstruktur wasserstoffähnlicher Atome"
   },
   {
    "abschnitt": "Hyperfeinstruktur",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\begin{aligned} &\\Delta E_\\text{HFS} \\\\ &\\quad = \\frac{A}{2}\\Big(F(F+1) - J(J+1) - I(I+1)\\Big) , \\end{aligned} \\\\ \\Delta E(F) - \\Delta E(F-1) = A\\,F \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\begin{aligned} &\\Delta E_\\text{HFS} \\\\ &\\quad = \\frac{A}{2}\\Big(F(F+1) - J(J+1) - I(I+1)\\Big) , \\end{aligned} \\\\ \\Delta E(F) - \\Delta E(F-1) = A\\,F \\end{gathered} $$\n<p>Die zweite Gleichung ist die Landésche Intervallregel: Der Abstand benachbarter Hyperfeinniveaus wächst linear mit $F$.</p>",
    "name": "Hyperfeinaufspaltung",
    "tab": "vertiefung",
    "titel": "Hyperfeinaufspaltung"
   }
  ],
  "symbole": {
   "A": "Hyperfeinkonstante",
   "A_21": "Einstein-Koeffizient der spontanen Emission",
   "B": "Magnetfeld",
   "B′": "Magnetfeld im Ruhesystem des Elektrons",
   "E": "Energie bzw. elektrisches Feld",
   "E_n": "Energie des n-ten Bohr-Niveaus",
   "F": "Quantenzahl des Gesamtdrehimpulses von Hülle und Kern",
   "H": "Hamiltonoperator",
   "H_0": "ungestörter Hamiltonoperator",
   "H_D": "Darwin-Term",
   "H_HFS": "Hamiltonoperator der Hyperfeinwechselwirkung",
   "H_LS": "Hamiltonoperator der Spin-Bahn-Kopplung",
   "H′": "Störoperator: kleiner Zusatz zum Hamiltonoperator",
   "H′_kin": "relativistische Korrektur der kinetischen Energie",
   "I": "Kernspin-Quantenzahl",
   "J": "Gesamtdrehimpuls der Hülle (Quantenzahl)",
   "L": "Bahndrehimpuls",
   "N_0": "Zahl der Atome im Niveau F = 0",
   "N_1": "Zahl der Atome im Niveau F = 1",
   "S": "Spin",
   "T": "Temperatur",
   "V": "potentielle Energie des Elektrons",
   "X": "Spin-Bahn- bzw. Darwin-Beitrag in Einheiten ε/n³",
   "Z": "Kernladungszahl",
   "a": "Spin-Bahn-Konstante",
   "a_0": "Bohrscher Radius",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung",
   "g": "statistisches Gewicht",
   "g_I": "g-Faktor des Kerns",
   "g_p": "g-Faktor des Protons",
   "g_s": "g-Faktor des Elektronenspins",
   "h": "Plancksches Wirkungsquantum",
   "j": "Gesamtdrehimpuls-Quantenzahl des Elektrons",
   "k_B": "Boltzmann-Konstante",
   "l": "Bahndrehimpuls-Quantenzahl",
   "m": "Masse des Elektrons",
   "m_F": "magnetische Quantenzahl von F",
   "m_e": "Elektronenmasse",
   "m_j": "magnetische Quantenzahl von j",
   "m_p": "Protonenmasse",
   "m_μ": "Myonenmasse",
   "n": "Hauptquantenzahl",
   "p": "Impuls",
   "r": "Abstand vom Kern",
   "s": "Spin-Quantenzahl",
   "v": "Geschwindigkeit",
   "x": "Entwicklungsparameter",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Feinstrukturkonstante",
   "δ": "Diracsche Deltafunktion",
   "δ_l0": "Kronecker-Delta (1 für l = 0, sonst 0)",
   "ε": "Energieskala mc²(Zα)⁴/2",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge",
   "μ": "magnetisches Moment; vor Einheiten: Mikro (10⁻⁶)",
   "μ_B": "Bohrsches Magneton",
   "μ_K": "Kernmagneton",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "τ": "Lebensdauer",
   "ψ": "Wellenfunktion",
   "◌̂": "als Operator"
  }
 },
 "folgen-reihen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lim_{n\\to\\infty} a_n = a"
    ],
    "grund": true,
    "html": "<p>Die Zahlen $a_n$ kommen dem Wert\n$a$ beliebig nahe und bleiben dort, wenn $n$ immer größer\nwird.</p>",
    "name": "Grenzwert",
    "tab": "verstehen",
    "titel": "Grenzwert"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm e = \\lim_{n\\to\\infty}\\Bigl(1 + \\frac1n\\Bigr)^n = 2{,}71828\\ldots"
    ],
    "grund": true,
    "html": "<p>Der berühmteste Grenzwert:\ndie Grundzahl jedes natürlichen Wachstums und Zerfalls.</p>",
    "name": "Eulersche Zahl",
    "tab": "verstehen",
    "titel": "Eulersche Zahl"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\sum_{k=0}^{\\infty} q^k = 1 + q + q^2 + \\ldots = \\frac{1}{1-q} \\\\ \\text{für } |q| \\lt 1 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Ist jedes Glied ein\nfester Bruchteil $q$ des vorigen, hat die unendliche Summe\neinen endlichen Wert.</p>",
    "name": "Geometrische Reihe",
    "tab": "verstehen",
    "titel": "Geometrische Reihe"
   },
   {
    "abschnitt": "Konvergenz",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\lim_{n\\to\\infty} a_n = a"
    ],
    "html": "<p>$(a_n)$ <strong>konvergiert</strong> gegen $a \\in \\mathbb R$,\nwenn es zu jedem $\\varepsilon \\gt 0$ ein $n_0 \\in \\mathbb N$ gibt\nmit $|a_n - a| \\lt \\varepsilon$ für alle $n \\ge n_0$. Man schreibt\n$\\lim_{n\\to\\infty} a_n = a$ oder $a_n \\to a$. Eine Folge, die\ngegen keine Zahl konvergiert, heißt <strong>divergent</strong>.</p>",
    "name": "Konvergenz",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Grenzwertsätze und Standardgrenzwerte",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Aus $a_n \\to a$ und $b_n \\to b$ folgt\n$a_n \\pm b_n \\to a \\pm b$, $a_n b_n \\to ab$, $|a_n| \\to |a|$ und,\nfalls $b \\ne 0$ und alle $b_n \\ne 0$, $\\frac{a_n}{b_n} \\to \\frac ab$.\nAus $a_n \\le b_n$ für fast alle $n$ folgt $a \\le b$.\n<strong>Sandwich:</strong> Ist $a_n \\le c_n \\le b_n$ und\n$a = b$, so konvergiert auch $c_n$ gegen $a$.</p>",
    "name": "Grenzwertsätze",
    "tab": "vertiefung",
    "titel": "Grenzwertsätze"
   },
   {
    "abschnitt": "Monotone Folgen und die Zahl e",
    "art": "Satz und Definition",
    "aus_text": false,
    "formeln": [
     "\\mathrm e = \\lim_{n\\to\\infty}\\Bigl(1 + \\frac1n\\Bigr)^n = \\sum_{k=0}^{\\infty}\\frac{1}{k!} = 2{,}718281828\\ldots"
    ],
    "html": "<p>Die Folgen $a_n = \\bigl(1 + \\frac1n\\bigr)^n$ und\n$b_n = \\sum_{k=0}^{n} \\frac{1}{k!}$ wachsen streng, sind durch\n$3$ beschränkt und haben denselben Grenzwert, die\n<strong>Eulersche Zahl</strong></p>\n$$ \\mathrm e = \\lim_{n\\to\\infty}\\Bigl(1 + \\frac1n\\Bigr)^n = \\sum_{k=0}^{\\infty}\\frac{1}{k!} = 2{,}718281828\\ldots $$",
    "name": "Monotone Folgen und die Zahl e",
    "tab": "vertiefung",
    "titel": "Satz und Definition"
   },
   {
    "abschnitt": "Teilfolgen, Häufungswerte und Cauchy-Folgen",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$(a_n)$ heißt <strong>Cauchy-Folge</strong>, wenn es zu jedem\n$\\varepsilon \\gt 0$ ein $n_0$ gibt mit $|a_n - a_m| \\lt \\varepsilon$\nfür alle $n, m \\ge n_0$. Eine reelle Folge konvergiert genau dann,\nwenn sie eine Cauchy-Folge ist.</p>",
    "name": "Cauchy-Kriterium",
    "tab": "vertiefung",
    "titel": "Cauchy-Kriterium"
   },
   {
    "abschnitt": "Reihen",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Konvergiert $\\sum a_k$, so ist $(a_k)$ eine Nullfolge. Die\nUmkehrung ist falsch.</p>",
    "name": "Notwendiges Kriterium",
    "tab": "vertiefung",
    "titel": "Notwendiges Kriterium"
   },
   {
    "abschnitt": "Konvergenzkriterien",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p><strong>Majorante:</strong> Ist $|a_k| \\le b_k$ für fast alle\n$k$ und konvergiert $\\sum b_k$, so konvergiert $\\sum a_k$ absolut.\n<strong>Minorante:</strong> Ist $a_k \\ge b_k \\ge 0$ und divergiert\n$\\sum b_k$, so divergiert $\\sum a_k$.</p>",
    "name": "Vergleichskriterien",
    "tab": "vertiefung",
    "titel": "Vergleichskriterien"
   },
   {
    "abschnitt": "Konvergenzkriterien",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\alpha = \\limsup \\sqrt[k]{|a_k|}",
     "\\alpha = 1"
    ],
    "html": "<p>Sei $\\alpha = \\limsup \\sqrt[k]{|a_k|}$. Für $\\alpha \\lt 1$\nkonvergiert $\\sum a_k$ absolut, für $\\alpha \\gt 1$ divergiert sie.\nEbenso: Ist $\\bigl|\\frac{a_{k+1}}{a_k}\\bigr| \\le q \\lt 1$ für fast\nalle $k$, konvergiert die Reihe absolut; ist der Quotient fast\nimmer $\\ge 1$, divergiert sie. Bei $\\alpha = 1$ bzw. Quotient\ngegen 1 ist keine Aussage möglich.</p>",
    "name": "Wurzel- und Quotientenkriterium",
    "tab": "vertiefung",
    "titel": "Wurzel- und Quotientenkriterium"
   },
   {
    "abschnitt": "Konvergenzkriterien",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $(a_k)$ eine monoton fallende Nullfolge, so konvergiert\n$\\sum (-1)^{k+1} a_k$, und der Fehler nach $n$ Gliedern ist höchstens\ndas erste weggelassene Glied: $|s - s_n| \\le a_{n+1}$.</p>",
    "name": "Leibniz-Kriterium",
    "tab": "vertiefung",
    "titel": "Leibniz-Kriterium"
   },
   {
    "abschnitt": "Absolute Konvergenz und Umordnung",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Eine absolut konvergente Reihe hat bei jeder Umordnung denselben\nWert. Ist eine Reihe dagegen konvergent, aber nicht absolut\nkonvergent, so gibt es zu jeder Zahl $S$ (auch $\\pm\\infty$) eine\nUmordnung mit dem Wert $S$.</p>",
    "name": "Riemannscher Umordnungssatz",
    "tab": "vertiefung",
    "titel": "Riemannscher Umordnungssatz"
   },
   {
    "abschnitt": "Cauchy-Produkt und Exponentialreihe",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\exp(x + y) = \\exp(x)\\,\\exp(y), \\qquad \\exp(1) = \\mathrm e, \\\\ \\exp(x) = \\mathrm e^x . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\exp(x + y) = \\exp(x)\\,\\exp(y), \\qquad \\exp(1) = \\mathrm e, \\\\ \\exp(x) = \\mathrm e^x . \\end{gathered} $$\n<p>Aus der ersten Gleichung folgen $\\exp(x) = \\exp(x/2)^2 \\gt 0$ und\n$\\exp(-x) = 1/\\exp(x)$. Damit ergibt sich die letzte Gleichung direkt für\nrationale $x$; für alle reellen $x$ nimmt man sie als Definition\nvon $\\mathrm e^x$. Mit\nderselben Reihe definiert man $\\mathrm e^z$ für komplexe $z$,\nwas zur Eulerschen Formel führt.</p>",
    "name": "Exponentialfunktion",
    "tab": "vertiefung",
    "titel": "Exponentialfunktion"
   },
   {
    "abschnitt": "Ein Ausblick: Wie viele reelle Zahlen gibt es?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Konvergenz heißt: fast alle Glieder in jedem ε-Schlauch.\nWerkzeuge sind Grenzwertsätze, Sandwich, Monotoniekriterium,\nBolzano-Weierstraß und Cauchy-Kriterium. Eine Reihe konvergiert,\nwenn ihre Partialsummen konvergieren; $a_k \\to 0$ ist notwendig,\nnicht hinreichend. Vergleich mit $\\sum q^k$ und\n$\\sum 1/k^\\alpha$ (konvergent genau für $\\alpha \\gt 1$), Wurzel-\nund Quotientenkriterium, Leibniz für alternierende Reihen. Nur\nabsolut konvergente Reihen darf man umordnen.</p>",
    "name": "Ein Ausblick: Wie viele reelle Zahlen gibt es?",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "C": "Schranke; in τ = RC: Kapazität",
   "E": "Energie",
   "H_30": "30. harmonische Zahl",
   "H_31": "31. harmonische Zahl",
   "H_n": "n-te harmonische Zahl 1 + 1/2 + … + 1/n",
   "L": "Länge eines Buchs",
   "N_0": "Anfangszahl der Kerne",
   "N_n": "Zahl der Kerne nach n Halbwertszeiten",
   "Q": "Ladung eines Ions",
   "R": "Widerstand",
   "S": "beliebiger Zielwert der Umordnung",
   "T": "Gesamtzeit bis zur Ruhe",
   "U_0": "Anfangsspannung",
   "a": "Grenzwert einer Folge",
   "a_1": "erstes Folgenglied",
   "a_1000": "1000. Glied der Folge",
   "a_2": "zweites Folgenglied",
   "a_2n+1": "Glied mit der Nummer 2n + 1",
   "a_3": "drittes Folgenglied",
   "a_4": "viertes Folgenglied",
   "a_k": "k-tes Glied einer Folge bzw. Reihe",
   "a_k+1": "nächstes Glied nach a_k",
   "a_k0": "Glied, ab dem die Abschätzung gilt",
   "a_m": "m-tes Glied einer Folge",
   "a_n": "n-tes Glied einer Folge",
   "a_n+1": "nächstes Glied nach a_n",
   "a_n0": "Folgenglied mit der Nummer n_0",
   "a_nk": "k-tes Glied der Teilfolge",
   "b": "Grenzwert einer zweiten Folge",
   "b_6": "Glied der zweiten Folge mit der Nummer 6 (Summe bis 1/6!)",
   "b_k": "k-tes Glied einer zweiten Reihe",
   "b_m": "m-tes Glied der zweiten Folge",
   "b_n": "n-tes Glied einer zweiten Folge",
   "b_n−k": "Glied der zweiten Reihe mit der Nummer n − k",
   "c": "Lichtgeschwindigkeit; bei Grenzwerten: positive Konstante",
   "c_n": "n-tes Glied einer dritten Folge",
   "d": "Abstand benachbarter Ionen",
   "d_n": "Abstand der n-ten Wurzel aus n von 1",
   "e": "Eulersche Zahl 2,718…",
   "f": "Funktion, die die Rekursion festlegt",
   "g": "Erdbeschleunigung",
   "h": "Steighöhe",
   "h_0": "Fallhöhe beim ersten Fall",
   "h_k": "Steighöhe nach dem k-ten Aufprall",
   "k": "Summationsindex",
   "m": "Index (natürliche Zahl); bei Brüchen m/n: Zähler (ganze Zahl)",
   "n": "Index (natürliche Zahl)",
   "n_0": "Index, ab dem die Folge im ε-Schlauch bleibt",
   "q": "Quotient der geometrischen Folge bzw. Reihe",
   "r": "Stoßzahl (Verhältnis der Geschwindigkeiten nach und vor dem Aufprall)",
   "s": "Gesamtweg bzw. Wert der Reihe",
   "s_10": "Partialsumme der ersten 10 Glieder",
   "s_2m": "Partialsumme der ersten 2^m Glieder",
   "s_n": "n-te Partialsumme",
   "s_n−1": "Partialsumme davor (bis zum Glied n − 1)",
   "t": "Zeit",
   "t_0": "Fallzeit aus der Anfangshöhe",
   "v": "Geschwindigkeit",
   "x": "reelle Zahl",
   "y": "reelle Zahl",
   "z": "komplexe Zahl",
   "α": "Exponent, Häufungswert bzw. Grenzwert im Wurzelkriterium",
   "ε": "beliebig kleine positive Zahl (halbe Breite des Schlauchs)",
   "ε_0": "elektrische Feldkonstante",
   "π": "Kreiszahl 3,14…",
   "τ": "Zeitkonstante",
   "φ": "Auslenkwinkel des Pendels"
  }
 },
 "formalismus": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\psi(\\vec{r}) = \\sum_n c_n\\,u_n(\\vec{r})"
    ],
    "grund": true,
    "html": "<p>Ein Zustand $\\psi$ setzt sich aus\nGrundzuständen $u_n$ zusammen, wie ein Pfeil aus Schritten längs der Achsen. Die Zahlen\n$c_n$ sagen, wie viel von jedem Grundzustand darin steckt.</p>",
    "name": "Überlagerung von Zuständen",
    "tab": "verstehen",
    "titel": "Überlagerung von Zuständen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p(a_n) = |\\langle u_n|\\psi\\rangle|^2"
    ],
    "grund": true,
    "html": "<p>Die Wahrscheinlichkeit, bei der Messung den Wert $a_n$\nzu erhalten. Sie ist das Betragsquadrat des Anteils, mit dem der zugehörige Zustand\n$u_n$ in $\\psi$ steckt.</p>",
    "name": "Bornsche Regel",
    "tab": "verstehen",
    "titel": "Bornsche Regel"
   },
   {
    "abschnitt": "Die Dirac-Notation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\hat{\\mathbb{1}} = \\sum_n |n\\rangle\\langle n| ."
    ],
    "html": "$$ \\hat{\\mathbb{1}} = \\sum_n |n\\rangle\\langle n| . $$\n<p>Das Produkt $|n\\rangle\\langle n|$ ist ein Projektionsoperator auf den Basiszustand $|n\\rangle$.\nDie Summe aller Projektoren über eine vollständige Basis ergibt den Einheitsoperator.</p>",
    "name": "Vollständigkeitsrelation in Dirac-Notation",
    "tab": "vertiefung",
    "titel": "Vollständigkeitsrelation in Dirac-Notation"
   },
   {
    "abschnitt": "Allgemeine Robertson-Schrödinger-Unschärferelation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta A \\cdot \\Delta B \\ge \\frac{1}{2}\\,\\big| \\langle [\\hat{A}, \\hat{B}] \\rangle \\big| ."
    ],
    "html": "$$ \\Delta A \\cdot \\Delta B \\ge \\frac{1}{2}\\,\\big| \\langle [\\hat{A}, \\hat{B}] \\rangle \\big| . $$\n<p>Für Ort und Impuls mit $[\\hat{x}, \\hat{p}] = \\mathrm{i}\\hbar$ folgt unmittelbar die Heisenbergsche Unschärferelation $\\Delta x \\cdot \\Delta p \\ge \\hbar/2$.</p>",
    "name": "Robertson-Unschärferelation",
    "tab": "vertiefung",
    "titel": "Robertson-Unschärferelation"
   }
  ],
  "symbole": {
   "A": "allgemeiner Operator oder Observable",
   "B": "allgemeiner Operator oder Observable",
   "C": "allgemeiner Operator oder Matrix",
   "D_A": "Definitionsbereich des Operators A",
   "D_A†": "Definitionsbereich des adjungierten Operators A†",
   "E": "Energie",
   "E_1": "Energie des Niveaus |1⟩",
   "E_2": "Energie des Niveaus |2⟩",
   "E_3": "Energie des Niveaus |3⟩",
   "E_n": "Energie des n-ten Niveaus",
   "F": "Kraft, F = -dV/dx",
   "H": "Hamilton-Operator",
   "L": "Raum der quadratintegrablen Funktionen (L²)",
   "M": "Matrix",
   "N": "Normierungskonstante",
   "P": "Projektionsoperator oder Wahrscheinlichkeit",
   "U": "unitärer Transformations- oder Zeitentwicklungsoperator",
   "V": "Potential",
   "V′": "Ableitung von V (Potential)",
   "X": "allgemeiner Operator",
   "Y": "allgemeiner Operator",
   "a": "Eigenwert des Operators A",
   "a_n": "n-ter Eigenwert des Operators A",
   "b_n": "n-ter Eigenwert des Operators B",
   "c_1": "Entwicklungskoeffizient des ersten Zustands",
   "c_2": "Entwicklungskoeffizient des zweiten Zustands",
   "c_3": "Entwicklungskoeffizient des dritten Zustands",
   "c_n": "Entwicklungskoeffizient des n-ten Zustands",
   "e": "Eulersche Zahl",
   "f": "Hilfszustand oder Operatorfunktion",
   "g": "Hilfszustand",
   "i": "imaginäre Einheit",
   "m": "Masse des Teilchens",
   "n": "Quantenzahl oder Potenz",
   "p": "Impuls",
   "p_n": "Wahrscheinlichkeit des Messergebnisses n",
   "r": "Ortsvektor",
   "r′": "Ort, über den integriert wird",
   "t": "Zeit",
   "t_0": "Anfangszeitpunkt",
   "u": "Eigenzustand",
   "u_1": "erster Basiszustand",
   "u_2": "zweiter Basiszustand",
   "u_m": "m-ter Eigenzustand",
   "u_n": "n-ter Eigenzustand",
   "v": "Zustandsvektor oder Geschwindigkeit",
   "v′": "orthogonaler Vektor, noch nicht normiert",
   "x": "Ort",
   "ħ": "reduzierte Plancksche Konstante",
   "γ": "reeller Parameter",
   "δ": "Kronecker-Delta oder Diracsche Deltafunktion",
   "λ": "Eigenwert",
   "π": "Kreiszahl",
   "σ_x": "Ortsbreite (Standardabweichung) des Gauß-Pakets",
   "σ_y": "zweite Pauli-Matrix",
   "φ": "Zustandsvektor oder Basisfunktion",
   "χ": "Hilfszustandsvektor",
   "ψ": "Zustandsvektor oder Wellenfunktion",
   "ψ′": "Zustand direkt nach der Messung",
   "ω": "Kreisfrequenz",
   "◌̂": "als Operator",
   "◌̃": "Impulsdarstellung"
  }
 },
 "fourier-methode": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\hat u(k) = \\int_{-\\infty}^{\\infty} u(x)\\,\\mathrm e^{-\\mathrm ikx}\\,\\mathrm dx, \\\\ u(x) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\hat u(k)\\,\\mathrm e^{\\mathrm ikx}\\,\\mathrm dk \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die erste Formel misst das Spektrum, die zweite setzt die Form\naus ebenen Wellen wieder zusammen.</p>",
    "name": "Fouriertransformation und Rücktransformation",
    "tab": "verstehen",
    "titel": "Fouriertransformation und Rücktransformation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\hat u(k, t) = \\mathrm e^{-Dk^2t}\\,\\hat u(k, 0), \\\\ \\hat\\psi(k, t) = \\mathrm e^{-\\mathrm i\\hbar k^2t/2m}\\,\\hat\\psi(k, 0) \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Oben schrumpft jede Welle, unten dreht sich nur ihre Phase, und\nzwar für kurze Wellen schneller.</p>",
    "name": "Wärmeleitung und freies Teilchen im Spektrum",
    "tab": "verstehen",
    "titel": "Wärmeleitung und freies Teilchen im Spektrum"
   },
   {
    "abschnitt": "Wie kommt man zurück?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Auf unbeschränkten Gebieten zerlegt man die Lösung in ebene\nWellen aller Wellenzahlen; schmale Formen haben breite Spektren\nund umgekehrt.</li>\n<li>Ableiten nach dem Ort wird Multiplizieren mit $\\mathrm ik$. Die\npartielle Gleichung zerfällt in eine gewöhnliche Gleichung für\njede Wellenzahl.</li>\n<li>Die Dispersionsrelation sagt, was mit jeder Welle geschieht:\nabklingen (Wärme), unverändert laufen (Welle) oder außer Takt\ngeraten (Schrödinger).</li>\n<li>Zurück im Ort wird das Produkt zur Faltung mit der Antwort auf\neinen Punkt.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Fouriertransformation und Umkehrsatz",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\hat f(k) = \\int_{-\\infty}^{\\infty} f(x)\\,\\mathrm e^{-\\mathrm ikx}\\,\\mathrm dx"
    ],
    "html": "<p>Für eine integrierbare Funktion $f\\colon\\mathbb R \\to \\mathbb C$\nheißt</p>\n$$ \\hat f(k) = \\int_{-\\infty}^{\\infty} f(x)\\,\\mathrm e^{-\\mathrm ikx}\\,\\mathrm dx $$\n<p>ihre Fouriertransformierte. Ist auch $\\hat f$ integrierbar, gilt\nder Umkehrsatz\n$f(x) = \\frac{1}{2\\pi}\\int\\hat f(k)\\,\\mathrm e^{\\mathrm ikx}\\,\\mathrm dk$.</p>",
    "name": "Fouriertransformation und Umkehrsatz",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Die Rechenregeln",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\partial_t\\hat u(k, t) = P(\\mathrm ik)\\,\\hat u(k, t) ,"
    ],
    "html": "<p>Eine lineare Gleichung mit konstanten Koeffizienten\n$P(\\partial_x)\\,u = \\partial_t u$ wird\ndurch Transformation in $x$ zu</p>\n$$ \\partial_t\\hat u(k, t) = P(\\mathrm ik)\\,\\hat u(k, t) , $$\n<p>einer gewöhnlichen Gleichung für jedes feste $k$. Die Lösung im\nOrt ist die Faltung des Anfangswerts mit der Rücktransformierten\nvon $\\mathrm e^{P(\\mathrm ik)t}$. Steht statt $\\partial_t u$ die zweite\nAbleitung $\\partial_t^2 u$ da, geht es genauso; man bekommt eine Schwingungsgleichung für jedes $k$ und\nbraucht zwei Anfangswerte.</p>",
    "name": "Das Prinzip der Methode",
    "tab": "vertiefung",
    "titel": "Das Prinzip der Methode"
   },
   {
    "abschnitt": "Dispersion, Phasen- und Gruppengeschwindigkeit",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_\\text{ph} = \\frac{\\omega(k)}{k}, \\qquad v_\\text{g} = \\frac{\\mathrm d\\omega}{\\mathrm dk}"
    ],
    "html": "$$ v_\\text{ph} = \\frac{\\omega(k)}{k}, \\qquad v_\\text{g} = \\frac{\\mathrm d\\omega}{\\mathrm dk} $$\n<p>Die Wellenberge laufen mit $v_\\text{ph}$, das Paket (und mit ihm\nEnergie und Information) mit $v_\\text{g}$. Ohne Dispersion\n($\\omega \\propto k$) sind beide gleich. Das quadratische Glied der\nTaylor-Entwicklung, $\\omega''(k_0)$, lässt das Paket\nzerfließen.</p>",
    "name": "Phasen- und Gruppengeschwindigkeit",
    "tab": "vertiefung",
    "titel": "Phasen- und Gruppengeschwindigkeit"
   },
   {
    "abschnitt": "Laplace-Gleichung in der Halbebene",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(x, y) = \\frac{y}{\\pi}\\int_{-\\infty}^{\\infty}\\frac{g(s)}{(x - s)^2 + y^2}\\,\\mathrm ds"
    ],
    "html": "$$ u(x, y) = \\frac{y}{\\pi}\\int_{-\\infty}^{\\infty}\\frac{g(s)}{(x - s)^2 + y^2}\\,\\mathrm ds $$",
    "name": "Poissonsche Formel für die Halbebene",
    "tab": "vertiefung",
    "titel": "Poissonsche Formel für die Halbebene"
   },
   {
    "abschnitt": "Transformation in der Zeit und Kausalität",
    "art": "",
    "aus_text": false,
    "formeln": [
     "G(t) = \\Theta(t)\\,\\mathrm e^{-\\gamma t}\\,\\frac{\\sin\\bar\\omega t}{\\bar\\omega}"
    ],
    "html": "$$ G(t) = \\Theta(t)\\,\\mathrm e^{-\\gamma t}\\,\\frac{\\sin\\bar\\omega t}{\\bar\\omega} $$\n<p>Sie verschwindet für $t \\lt 0$. Diese Kausalität ist im Spektrum\ndaran zu erkennen, dass $\\tilde G$ in der oberen Halbebene keine\nPole hat.</p>",
    "name": "Antwort des gedämpften Oszillators auf einen Stoß",
    "tab": "vertiefung",
    "titel": "Antwort des gedämpften Oszillators auf einen Stoß"
   }
  ],
  "symbole": {
   "C": "Konstante",
   "D": "Temperaturleitfähigkeit",
   "E": "Energie",
   "F": "äußere Kraft",
   "G": "Greensche Funktion",
   "K": "Kern (Lösung zum Punktanfang)",
   "L": "halbe Länge des Intervalls",
   "P": "Polynom in der Ableitung (Differentialoperator)",
   "Q": "Ladung",
   "T": "Periodendauer bzw. Temperatur (ΔT: Temperaturerhöhung)",
   "T_0": "Anfangswert der Temperaturerhöhung (mit Δ davor)",
   "U": "Spannung",
   "a": "Breite bzw. Halbbreite",
   "b": "halbe Streifenbreite",
   "c": "Wellengeschwindigkeit",
   "e": "Eulersche Zahl",
   "f": "Funktion",
   "f′": "Ableitung von f (Funktion)",
   "g": "Funktion bzw. Randwerte bzw. Fallbeschleunigung",
   "i": "imaginäre Einheit",
   "k": "Wellenzahl",
   "k_0": "mittlere Wellenzahl des Pakets",
   "m": "Masse",
   "p": "Kraftstoß",
   "r": "Abstand",
   "s": "Integrationsvariable",
   "t": "Zeit",
   "u": "gesuchte Funktion (Temperatur, Auslenkung, Potential)",
   "u_0": "Anfangsprofil",
   "u_1": "Anfangsgeschwindigkeit",
   "v_g": "Gruppengeschwindigkeit",
   "v_ph": "Phasengeschwindigkeit",
   "x": "Ort",
   "y": "Höhe über dem Rand (Halbebene)",
   "z": "Integrationsvariable",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "Θ": "Sprungfunktion (Heaviside)",
   "Φ": "elektrisches Potential",
   "γ": "Abklingrate (halbe Dämpfungskonstante)",
   "δ": "Diracsche Delta-Funktion",
   "ε": "kleine Verschiebung in die komplexe Ebene",
   "ε_0": "elektrische Feldkonstante",
   "ε_r": "relative Permittivität (Wasser)",
   "κ": "inverse Abschirmlänge",
   "λ": "Wellenlänge",
   "μ": "Vorsatz Mikro (10⁻⁶)",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "σ": "Breite (Standardabweichung)",
   "σ_0": "Anfangsbreite",
   "τ": "Zeitkonstante",
   "φ": "Azimutwinkel",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz des Oszillators",
   "ω̄": "Kreisfrequenz der gedämpften Schwingung",
   "ω′": "Ableitung von ω nach k, Gruppengeschwindigkeit",
   "ω′′": "zweite Ableitung von ω nach k",
   "ϑ": "Polarwinkel",
   "◌̂": "Fourier-Transformierte",
   "◌̃": "Fourier-Transformierte"
  }
 },
 "funktionenfolgen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\sin x &= \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!}\\,x^{2n+1} \\\\ &= x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Der Sinus lässt sich\nganz aus Potenzen von $x$ aufbauen, mit abwechselnden\nVorzeichen und Fakultäten im Nenner.</p>",
    "name": "Sinus als Potenzreihe",
    "tab": "verstehen",
    "titel": "Sinus als Potenzreihe"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + \\dots \\\\ (|x| \\lt 1) \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Sie stellt $1/(1-x)$ nur\nim Bereich zwischen $-1$ und $1$ dar. Bei $x = 1$ wird die\nFunktion unendlich. Der Konvergenzbereich reicht vom\nEntwicklungspunkt $0$ genau bis zu dieser Stelle, und zwar in\nbeide Richtungen gleich weit, also auch nur bis $-1$.</p>",
    "name": "Geometrische Reihe",
    "tab": "verstehen",
    "titel": "Geometrische Reihe"
   },
   {
    "abschnitt": "Potenzreihen und Konvergenzradius",
    "art": "",
    "aus_text": false,
    "formeln": [
     "r = \\frac{1}{\\limsup_{n\\to\\infty} \\sqrt[n]{|a_n|}}"
    ],
    "html": "$$ r = \\frac{1}{\\limsup_{n\\to\\infty} \\sqrt[n]{|a_n|}} $$\n<p>mit $r = \\infty$, falls der Limes superior null ist, und $r = 0$,\nfalls die Folge $\\sqrt[n]{|a_n|}$ unbeschränkt ist. Für\n$|x - x_0| \\lt r$ konvergiert die Reihe absolut, für\n$|x - x_0| \\gt r$ divergiert sie.</p>",
    "name": "Konvergenzradius (Cauchy-Hadamard)",
    "tab": "vertiefung",
    "titel": "Konvergenzradius (Cauchy-Hadamard)"
   },
   {
    "abschnitt": "Stetigkeit, gliedweises Ableiten, Identitätssatz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^n \\\\ \\Longrightarrow\\quad f'(x) = \\sum_{n=1}^{\\infty} n\\,a_n (x - x_0)^{n-1} \\\\ (|x - x_0| \\lt r). \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} f(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^n \\\\ \\Longrightarrow\\quad f'(x) = \\sum_{n=1}^{\\infty} n\\,a_n (x - x_0)^{n-1} \\\\ (|x - x_0| \\lt r). \\end{gathered} $$\n<p>Die abgeleitete Reihe hat denselben Konvergenzradius $r$.</p>",
    "name": "Gliedweises Ableiten",
    "tab": "vertiefung",
    "titel": "Gliedweises Ableiten"
   },
   {
    "abschnitt": "Was gleichmäßige Konvergenz erlaubt",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Konvergiert $f_n$ lokal gleichmäßig gegen $f$ und sind alle $f_n$\nin $x_0$ stetig, so ist auch $f$ in $x_0$ stetig.</p>",
    "name": "Gleichmäßige Konvergenz und Stetigkeit",
    "tab": "vertiefung",
    "titel": "Gleichmäßige Konvergenz und Stetigkeit"
   },
   {
    "abschnitt": "Was gleichmäßige Konvergenz erlaubt",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sind die $f_n$ auf einem beschränkten Intervall stetig\ndifferenzierbar, konvergieren die Ableitungen $f_n'$ dort gleichmäßig\ngegen $g$ und konvergiert $f_n(x_0)$ an einer Stelle $x_0$, so\nkonvergiert $f_n$ gleichmäßig gegen eine differenzierbare Funktion\n$f$ mit $f' = g$.</p>",
    "name": "Grenzwert und Ableitung",
    "tab": "vertiefung",
    "titel": "Grenzwert und Ableitung"
   }
  ],
  "symbole": {
   "D": "Definitionsbereich der Funktionenfolge",
   "E_kin": "kinetische Energie",
   "N": "Anzahl der noch nicht zerfallenen Kerne",
   "N_0": "Anzahl der Kerne zur Zeit null",
   "S_1": "Partialsumme",
   "S_2": "Partialsumme",
   "S_3": "Partialsumme",
   "S_4": "Partialsumme",
   "S_5": "Partialsumme",
   "T": "Temperatur",
   "a": "linke Intervallgrenze, im Grenzwert (1 + a/n)ⁿ eine feste Zahl",
   "a_0": "nullter Koeffizient, im Zerfallsbeispiel die Anfangszahl der Kerne",
   "a_k": "Koeffizient der einen Reihe im Cauchy-Produkt",
   "a_n": "Koeffizient des n-ten Gliedes der Potenzreihe",
   "a_n+1": "Koeffizient des nächsten Gliedes",
   "b": "rechte Intervallgrenze",
   "b_n−k": "Koeffizient der anderen Reihe im Cauchy-Produkt",
   "c": "Lichtgeschwindigkeit bzw. Konstante",
   "c_n": "Koeffizient des Cauchy-Produkts bzw. Schranke im Weierstraß-Test",
   "e": "Eulersche Zahl",
   "f": "Grenzfunktion bzw. zu entwickelnde Funktion",
   "f_n": "n-tes Glied der Funktionenfolge",
   "f′": "Ableitung von f (Grenzfunktion bzw. zu entwickelnde Funktion)",
   "f′_n": "Ableitung von f_n (n-tes Glied der Funktionenfolge)",
   "g": "Ableitung der Potenzreihe, Grenzfunktion der Ableitungen bzw. eine zweite Funktion",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit",
   "k": "Laufindex",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse; im Index: Nummer eines Folgenglieds",
   "n": "Laufindex bzw. Gliedanzahl",
   "n_0": "Nummer, ab der der Abstand zur Grenzfunktion kleiner als ε bleibt",
   "r": "Konvergenzradius",
   "t": "Zeit, in den Integralen die Integrationsvariable",
   "u": "Hilfsvariable in der binomischen Reihe",
   "v": "Geschwindigkeit",
   "x": "Variable, hier die Stelle, an der die Funktion ausgewertet wird",
   "x_0": "Entwicklungspunkt der Potenzreihe, bei Funktionenfolgen eine feste Stelle",
   "x_k": "Folge von Stellen, die gegen x_0 strebt",
   "y": "Hilfsvariable nach der Substitution",
   "α": "Abstand vom Nullpunkt bei einem Teilintervall",
   "α_n": "Nullfolge als Schranke für den Fehler",
   "β": "Verhältnis v/c",
   "γ": "Lorentzfaktor",
   "ε": "beliebig kleine Toleranz",
   "θ": "Auslenkwinkel des Pendels",
   "λ": "Zerfallskonstante",
   "ν": "Frequenz der Strahlung",
   "ξ": "Stelle, an der abgeleitet wird",
   "π": "Kreiszahl",
   "ρ": "Hilfsgröße für den Konvergenzradius (Limes superior)",
   "ϱ": "Radius eines kleineren Kreises innerhalb des Konvergenzbereichs"
  }
 },
 "gekoppelte-schwingungen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_1^2 = \\frac{D}{m}, \\qquad \\omega_2^2 = \\frac{D + 2D_{12}}{m}"
    ],
    "grund": true,
    "html": "<p>Im Gleichtakt zählt nur die äußere Federkonstante $D$,\ndie Masse $m$ schwingt wie ohne Kopplung. Im Gegentakt kommt die Mittelfeder $D_{12}$ doppelt hinzu, deshalb\nist $\\omega_2$ größer als $\\omega_1$.</p>",
    "name": "Frequenzen der beiden Normalmoden",
    "tab": "verstehen",
    "titel": "Frequenzen der beiden Normalmoden"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "T_\\mathrm{S} = \\frac{2\\pi}{\\Delta\\omega}"
    ],
    "grund": true,
    "html": "<p>So lange dauert es, bis die Energie einmal zur zweiten Masse und wieder\nzurück gewandert ist. $\\Delta\\omega$ ist der Unterschied der beiden Modenfrequenzen: Je kleiner er ist, desto\nlänger die Schwebung.</p>",
    "name": "Schwebungsdauer",
    "tab": "verstehen",
    "titel": "Schwebungsdauer"
   },
   {
    "abschnitt": "Zwei gekoppelte Oszillatoren",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\omega_1 = \\sqrt{D/m}",
     "\\omega_2 = \\sqrt{(D + 2D_{12})/m}"
    ],
    "html": "<p>In einer Normalmode schwingen alle Massen mit derselben Frequenz und\nfesten Phasenbeziehungen. Zwei gleiche Massen: Gleichtakt mit\n$\\omega_1 = \\sqrt{D/m}$, Gegentakt mit\n$\\omega_2 = \\sqrt{(D + 2D_{12})/m}$. Die Gegentakt-Mode ist immer\nschneller, solange $D_{12} \\gt 0$.</p>",
    "name": "Zwei gekoppelte Oszillatoren",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Ausblick: vom Kristall zur Welle",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\omega^2 = -\\lambda/m",
     "\\omega_n = 2\\omega_0\\sin\\frac{n\\pi}{2(N+1)}"
    ],
    "html": "<p>$N$ gekoppelte Massen haben $N$ Normalmoden. Sie ergeben sich als\nEigenwerte und Eigenvektoren der Matrix $M$ (mit $\\omega^2 = -\\lambda/m$).\nBei der Kette zwischen festen Wänden ist\n$\\omega_n = 2\\omega_0\\sin\\frac{n\\pi}{2(N+1)}$. Für sehr viele Massen\nwird daraus ein Kontinuum von Frequenzen.</p>",
    "name": "Ausblick: vom Kristall zur Welle",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "D": "Federkonstante der äußeren Federn",
   "D_1": "Federkonstante der ersten äußeren Feder",
   "D_12": "Federkonstante der Koppelfeder",
   "D_2": "Federkonstante der zweiten äußeren Feder",
   "E": "Energie",
   "K": "Kopplungsgrad",
   "M": "Matrix der gekoppelten Bewegungsgleichungen",
   "N": "Anzahl der Massen",
   "T": "Periodendauer",
   "T_S": "Schwebungsdauer",
   "a": "Amplitude der Anfangsauslenkung",
   "g": "Fallbeschleunigung",
   "j": "Nummer der Masse in der Kette",
   "k": "Federkonstante (auf dieser Seite heißt sie D)",
   "l": "Pendellänge",
   "m": "Masse",
   "m_1": "Masse des ersten Körpers",
   "m_2": "Masse des zweiten Körpers",
   "n": "Modennummer",
   "t": "Zeit",
   "v": "Ausbreitungsgeschwindigkeit der Welle",
   "x": "Auslenkung",
   "x_1": "Auslenkung der ersten Masse",
   "x_2": "Auslenkung der zweiten Masse",
   "x_j": "Auslenkung der j-ten Masse",
   "α": "Hilfsgröße (Winkel im Additionstheorem)",
   "β": "Hilfsgröße (Winkel im Additionstheorem)",
   "λ": "Eigenwert der Matrix M",
   "ξ": "Normalkoordinate (ξ⁺ Gleichtakt, ξ⁻ Gegentakt)",
   "π": "Kreiszahl",
   "φ": "Phase",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz eines einzelnen Oszillators",
   "ω_1": "Kreisfrequenz der Gleichtakt-Mode",
   "ω_2": "Kreisfrequenz der Gegentakt-Mode",
   "ω_n": "Kreisfrequenz der n-ten Mode",
   "◌̄": "Mittelwert"
  }
 },
 "gleichungssysteme": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\begin{aligned} a_{11}x_1 + a_{12}x_2 + \\dots + a_{1n}x_n &= b_1 \\\\ &\\;\\;\\vdots \\\\ a_{m1}x_1 + a_{m2}x_2 + \\dots + a_{mn}x_n &= b_m \\end{aligned} \\\\ \\Longleftrightarrow\\quad A\\,x = b \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Zahlen vor den\nUnbekannten bilden die Matrix $A$, die Unbekannten den Vektor\n$x$, die rechten Seiten den Vektor $b$. Jede Zeile ist eine\nGleichung.</p>",
    "name": "Lineares Gleichungssystem",
    "tab": "verstehen",
    "titel": "Lineares Gleichungssystem"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A\\,x = b \\text{ lösbar} \\iff \\operatorname{rk}(A\\,|\\,b) = \\operatorname{rk} A"
    ],
    "grund": true,
    "html": "<p>Hängt man die rechte Seite als\nweitere Spalte an, darf der Rang nicht wachsen; sonst entsteht\neine Zeile der Form $0 = $ Zahl.</p>",
    "name": "Lösbarkeit",
    "tab": "verstehen",
    "titel": "Lösbarkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x = x_0 + x_h \\quad\\text{mit}\\quad A\\,x_h = 0 \\\\ \\text{Zahl der freien Parameter} = n - \\operatorname{rk} A \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Eine einzige Lösung $x_0$\nund alle Lösungen mit rechter Seite null ergeben zusammen alle\nLösungen.</p>",
    "name": "Bauform der Lösung",
    "tab": "verstehen",
    "titel": "Bauform der Lösung"
   },
   {
    "abschnitt": "Begriffe",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "M_{A,b} = \\{x \\in K^n : A\\,x = b\\} ."
    ],
    "html": "<p>Zu $A \\in K^{m \\times n}$ und $b \\in K^m$ heißt $A\\,x = b$ ein\n<strong>lineares Gleichungssystem</strong> mit $m$ Gleichungen und\n$n$ Unbekannten $x \\in K^n$. Es heißt <strong>homogen</strong>,\nwenn $b = 0$, sonst <strong>inhomogen</strong>. Die\n<strong>Lösungsmenge</strong> ist\n$$ M_{A,b} = \\{x \\in K^n : A\\,x = b\\} . $$\nDie Matrix $(A\\,|\\,b) \\in K^{m \\times (n+1)}$ mit $b$ als\nzusätzlicher Spalte heißt <strong>erweiterte\nKoeffizientenmatrix</strong>.</p>",
    "name": "Lineares Gleichungssystem",
    "tab": "vertiefung",
    "titel": "Definition (lineares Gleichungssystem)"
   },
   {
    "abschnitt": "Struktur der Lösungsmenge",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "M_{A,b} = v_0 + M_{A,0} = \\{v_0 + x_h : A\\,x_h = 0\\} ."
    ],
    "html": "<ol>\n<li>$M_{A,0} = \\operatorname{Ker} A$ ist ein Untervektorraum der\nDimension $n - \\operatorname{rk} A$.</li>\n<li>Ist $v_0$ eine Lösung von $A\\,x = b$ (eine\n<strong>partikuläre Lösung</strong>), so gilt\n$$ M_{A,b} = v_0 + M_{A,0} = \\{v_0 + x_h : A\\,x_h = 0\\} . $$</li>\n<li>(Lösbarkeitskriterium) $A\\,x = b$ ist genau dann lösbar, wenn\n$\\operatorname{rk}(A\\,|\\,b) = \\operatorname{rk} A$.</li>\n</ol>",
    "name": "Lösungsstruktur",
    "tab": "vertiefung",
    "titel": "Satz (Lösungsstruktur)"
   },
   {
    "abschnitt": "Elementare Zeilenumformungen",
    "art": "Lemma",
    "aus_text": true,
    "formeln": [
     "M_{A,b} = M_{SA,\\,Sb}"
    ],
    "html": "<p>Ist $S \\in \\mathrm{GL}_m(K)$ invertierbar, so ist\n$M_{A,b} = M_{SA,\\,Sb}$. Insbesondere darf man auf die erweiterte\nMatrix $(A\\,|\\,b)$ beliebige elementare Zeilenumformungen\nanwenden. Zeilenraum und Rang bleiben dabei gleich.</p>",
    "name": "Umformungen ändern die Lösungen nicht",
    "tab": "vertiefung",
    "titel": "Lemma (Umformungen ändern die Lösungen nicht)"
   },
   {
    "abschnitt": "Das Gauß-Verfahren",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "r = \\operatorname{rk} A"
    ],
    "html": "<p>Jede Matrix $A \\in K^{m \\times n}$ lässt sich durch elementare\nZeilenumformungen auf <strong>Zeilenstufenform</strong> $B$\nbringen: Die ersten $r$ Zeilen beginnen mit einem Eintrag\n$\\ne 0$ (dem <strong>Pivot</strong>), jeder Pivot steht echt\nrechts vom Pivot der Zeile darüber, unter jedem Pivot stehen\nNullen, und die letzten $m - r$ Zeilen sind null. Dann ist\n$r = \\operatorname{rk} A$, und die ersten $r$ Zeilen von $B$ sind\neine Basis des Zeilenraums.</p>",
    "name": "Gaußsches Eliminationsverfahren",
    "tab": "vertiefung",
    "titel": "Satz (Gaußsches Eliminationsverfahren)"
   },
   {
    "abschnitt": "LR-Zerlegung und Rechenaufwand",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "A = L\\,R"
    ],
    "html": "<p>Gauß ohne Zeilentausch liefert\n$$ A = L\\,R $$\nmit der Zeilenstufenform $R$ (obere Dreiecksmatrix) und einer\nunteren Dreiecksmatrix $L$, die Einsen auf der Diagonale und die\nFaktoren $l_{ik}$ unter der Diagonale hat. Mit Zeilentausch gilt\n$PA = LR$ für eine Permutationsmatrix $P$.</p>",
    "name": "LR-Zerlegung",
    "tab": "vertiefung",
    "titel": "Satz (LR-Zerlegung)"
   },
   {
    "abschnitt": "Zu viele Gleichungen: die Ausgleichsrechnung",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "A^{\\mathsf T}\\!A\\,x = A^{\\mathsf T}b"
    ],
    "html": "<p>Hat $A \\in \\mathbb R^{m \\times n}$ Rang $n$, so haben die\nNormalgleichungen\n$$ A^{\\mathsf T}\\!A\\,x = A^{\\mathsf T}b $$\ngenau eine Lösung, und sie minimiert den Fehler $|Ax - b|^2$. Die Matrix $A^{\\mathsf T}\\!A$ ist\n$n \\times n$ und invertierbar.</p>",
    "name": "Normalgleichungen",
    "tab": "vertiefung",
    "titel": "Satz (Normalgleichungen)"
   }
  ],
  "symbole": {
   "A": "Koeffizientenmatrix",
   "B": "Matrix in Zeilenstufenform",
   "E_3": "3×3-Einheitsmatrix",
   "E_ii": "Matrix mit einer 1 an der Stelle (i, i)",
   "E_ij": "Matrix mit einer 1 in Zeile i, Spalte j und sonst Nullen",
   "E_ji": "Matrix mit einer 1 an der Stelle (j, i)",
   "E_jj": "Matrix mit einer 1 an der Stelle (j, j)",
   "E_m": "m×m-Einheitsmatrix",
   "E_n": "n×n-Einheitsmatrix",
   "I": "Zweigstrom",
   "I_1": "Strom durch R₁ und die erste Quelle",
   "I_2": "Strom durch R₂ und die zweite Quelle",
   "I_3": "Strom durch R₃",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "L": "untere Dreiecksmatrix mit Einsen auf der Diagonale",
   "M_A,0": "Lösungsmenge des homogenen Systems (Kern von A)",
   "M_A,b": "Lösungsmenge von A x = b",
   "M_SA,Sb": "Lösungsmenge des umgeformten Systems",
   "P": "Permutationsmatrix (Zeilentausch)",
   "R": "obere Dreiecksmatrix (Zeilenstufenform)",
   "R_1": "Widerstand",
   "R_2": "Widerstand",
   "R_3": "Widerstand",
   "S": "invertierbare Matrix (Produkt von Elementarmatrizen)",
   "U_1": "Spannung der ersten Quelle",
   "U_2": "Spannung der zweiten Quelle",
   "X": "gesuchte inverse Matrix",
   "a": "Parameter",
   "a_1": "erste Spalte von A",
   "a_11": "Koeffizient",
   "a_12": "Koeffizient",
   "a_1n": "Koeffizient",
   "a_ik": "Koeffizient",
   "a_j": "j-te Spalte von A",
   "a_kk": "Pivotelement im k-ten Schritt",
   "a_m1": "Koeffizient",
   "a_m2": "Koeffizient",
   "a_mn": "Koeffizient",
   "a_n": "letzte Spalte von A",
   "b": "Vektor der rechten Seiten",
   "b_1": "rechte Seite der ersten Gleichung",
   "b_2": "rechte Seite der zweiten Gleichung",
   "b_3": "rechte Seite der dritten Gleichung",
   "b_4": "rechte Seite der vierten Gleichung",
   "b_i": "rechte Seite der Gleichung i",
   "b_m": "rechte Seite der letzten Gleichung",
   "b_r+1": "rechte Seite der Gleichung r + 1",
   "h": "Gitterabstand",
   "i": "Zeilenindex",
   "j": "Spaltenindex",
   "k": "Schritt des Verfahrens bzw. Zeilenindex",
   "l_21": "Eliminationsfaktor",
   "l_ik": "Faktor, mit dem Zeile k von Zeile i abgezogen wird",
   "m": "Anzahl der Gleichungen",
   "n": "Anzahl der Unbekannten",
   "r": "Rang (Zahl der Stufen)",
   "t": "freier Parameter",
   "u": "Lösung",
   "v_0": "partikuläre Lösung",
   "v_1": "Basisvektor des Lösungsraums",
   "v_i": "Vektor",
   "v_k": "Vektor",
   "v_n−r": "letzter Basisvektor des Lösungsraums",
   "w": "Lösung",
   "x": "Unbekannte (in A x = b: Vektor aller Unbekannten)",
   "x_0": "partikuläre (spezielle) Lösung",
   "x_1": "erste Unbekannte",
   "x_2": "zweite Unbekannte",
   "x_3": "dritte Unbekannte",
   "x_4": "vierte Unbekannte",
   "x_5": "fünfte Unbekannte",
   "x_h": "Lösung des homogenen Systems",
   "x_j": "Unbekannte",
   "x_n": "letzte Unbekannte",
   "y": "Unbekannte bzw. Hilfsvektor",
   "z": "Unbekannte",
   "α": "Faktor einer Zeilenumformung",
   "ε_0": "elektrische Feldkonstante",
   "λ": "freier Parameter bzw. Faktor",
   "μ": "freier Parameter",
   "ρ": "Ladungsdichte",
   "φ": "elektrisches Potential",
   "φ′′": "zweite Ableitung von φ (elektrisches Potential)"
  }
 },
 "gravitation": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_\\text{K} = \\sqrt{\\frac{G M}{r}}"
    ],
    "grund": true,
    "html": "<p>So schnell muss ein Satellit im Abstand $r$ vom Mittelpunkt eines Himmelskörpers mit der Masse $M$ fliegen, damit er ständig am Boden vorbeifällt. Weiter draußen genügt ein kleineres Tempo.</p>",
    "name": "Geschwindigkeit auf der Kreisbahn",
    "tab": "verstehen",
    "titel": "Geschwindigkeit auf der Kreisbahn"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_2 = \\sqrt{\\frac{2 G M}{R}}"
    ],
    "grund": true,
    "html": "<p>Ab diesem Tempo $v_2$ entkommt ein Körper von der Oberfläche eines Himmelskörpers mit Masse $M$ und Radius $R$ für immer. Sie ist um den Faktor $\\sqrt 2$ größer als das Tempo für eine Kreisbahn dicht über dem Boden.</p>",
    "name": "Fluchtgeschwindigkeit",
    "tab": "verstehen",
    "titel": "Fluchtgeschwindigkeit"
   },
   {
    "abschnitt": "Von Kepler zu Newton",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}(r) = -G\\,\\frac{m_1 m_2}{r^2}\\,\\hat{r}, \\qquad G = 6{,}674 \\cdot 10^{-11}\\,\\mathrm{\\frac{m^3}{kg\\,s^2}}"
    ],
    "html": "$$ \\vec{F}(r) = -G\\,\\frac{m_1 m_2}{r^2}\\,\\hat{r}, \\qquad G = 6{,}674 \\cdot 10^{-11}\\,\\mathrm{\\frac{m^3}{kg\\,s^2}} $$\n<p>Das Minuszeichen bedeutet Anziehung: Die Kraft auf Körper 2 zeigt\nzu Körper 1 hin. $G$ ist die <em>Gravitationskonstante</em> (in\nmanchen Büchern $\\gamma$).</p>",
    "name": "Newtonsches Gravitationsgesetz",
    "tab": "vertiefung",
    "titel": "Newtonsches Gravitationsgesetz"
   },
   {
    "abschnitt": "Fluchtgeschwindigkeit",
    "art": "",
    "aus_text": true,
    "formeln": [
     "E_\\text{pot} = -G M m/r",
     "E = -G M m/(2r)",
     "v_1 = 7{,}9\\,\\mathrm{km/s}",
     "v_2 = 11{,}2\\,\\mathrm{km/s}"
    ],
    "html": "<p>$E_\\text{pot} = -G M m/r$ (Nullpunkt im Unendlichen). Kreisbahn:\n$v_\\text{K} = \\sqrt{G M/r}$, $E = -G M m/(2r)$. Flucht:\n$v_2 = \\sqrt{2 G M/R}$. Erde: $v_1 = 7{,}9\\,\\mathrm{km/s}$,\n$v_2 = 11{,}2\\,\\mathrm{km/s}$.</p>",
    "name": "Fluchtgeschwindigkeit",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "E": "Gesamtenergie",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "F": "Gravitationskraft",
   "G": "Gravitationskonstante",
   "M": "Masse des anziehenden Zentralkörpers",
   "M_E": "Erdmasse",
   "M_⊙": "Sonnenmasse",
   "R": "Radius des Zentralkörpers",
   "R_E": "Erdradius",
   "T": "Umlaufdauer",
   "T_M": "Umlaufdauer des Mondes",
   "T_i": "Umlaufdauer des i-ten Körpers",
   "W": "Arbeit",
   "f": "Zentralkraft als Funktion des Abstands (negativ bei Anziehung)",
   "g": "Fallbeschleunigung",
   "g_0": "Fallbeschleunigung an der Erdoberfläche",
   "h": "Höhe über der Erdoberfläche",
   "k": "Federkonstante (wirkt wie eine Feder)",
   "m": "Masse des angezogenen Körpers",
   "m_1": "Masse des ersten Körpers",
   "m_2": "Masse des zweiten Körpers",
   "m_i": "Masse des i-ten Körpers",
   "r": "Abstand der Massenmittelpunkte",
   "r_1": "Anfangsabstand vom Zentrum",
   "r_2": "Endabstand vom Zentrum",
   "r_M": "Abstand Erde–Mond",
   "r_i": "Bahnradius des i-ten Körpers",
   "r_max": "größter Abstand vom Erdmittelpunkt",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "v": "Geschwindigkeit",
   "v_0": "Startgeschwindigkeit",
   "v_1": "erste kosmische Geschwindigkeit",
   "v_2": "zweite kosmische Geschwindigkeit (Fluchtgeschwindigkeit)",
   "v_K": "Kreisbahngeschwindigkeit",
   "γ": "Gravitationskonstante (andere Schreibweise)",
   "π": "Kreiszahl π ≈ 3,14159",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "greensche-funktion": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(x) = \\int G(x, \\xi)\\,f(\\xi)\\,\\mathrm d\\xi"
    ],
    "grund": true,
    "html": "<p>Jede Stelle $\\xi$\nder Quelle trägt mit ihrer Stärke $f(\\xi)$ und der Antwort\n$G(x, \\xi)$ zur Wirkung bei $x$ bei.</p>",
    "name": "Lösung durch Überlagerung",
    "tab": "verstehen",
    "titel": "Lösung durch Überlagerung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} G(\\vec r, \\vec r') = \\frac{1}{4\\pi|\\vec r - \\vec r'|}, \\\\ -\\Delta G = \\delta(\\vec r - \\vec r') \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Mit $1/\\varepsilon_0$ multipliziert ist sie das Potential einer\nEinheitsladung bei $\\vec r'$.</p>",
    "name": "Greensche Funktion der Poisson-Gleichung",
    "tab": "verstehen",
    "titel": "Greensche Funktion der Poisson-Gleichung"
   },
   {
    "abschnitt": "Was ändern Ränder und Zeit?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "G(x, \\xi) = G(\\xi, x)"
    ],
    "html": "<ul>\n<li>Die Greensche Funktion $G(x, \\xi)$ ist die Lösung einer\nlinearen Gleichung für eine Punktquelle bei $\\xi$, mit den\nRandbedingungen des Problems.</li>\n<li>Für jede Quelle $f$ ist die Lösung die Überlagerung\n$\\int G\\,f$; das geht, weil die Gleichung linear ist.</li>\n<li>Bei symmetrischen Problemen gilt $G(x, \\xi) = G(\\xi, x)$\n(Reziprozität). In der Zeit ist die physikalische Greensche\nFunktion kausal: null vor der Ursache.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Definition und Idee",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "L_x\\,G(x, \\xi) = \\delta(x - \\xi)"
    ],
    "html": "<p>Eine <strong>Greensche Funktion</strong> zu $L$ und den\nRandbedingungen ist eine Funktion $G(x, \\xi)$, die für jedes feste\n$\\xi$</p>\n$$ L_x\\,G(x, \\xi) = \\delta(x - \\xi) $$\n<p>im Sinne von Distributionen erfüllt und in $x$ die homogenen\nRandbedingungen. Dann löst\n$u(x) = \\int G(x, \\xi)\\,f(\\xi)\\,\\mathrm d\\xi$ die Gleichung\n$Lu = f$ mit diesen Randbedingungen.</p>",
    "name": "Definition und Idee",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Konstruktion in einer Dimension",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} G(x, \\xi) = -\\frac{u_1(x_\\lt)\\,u_2(x_\\gt)}{p\\,W}, \\\\ x_\\lt = \\min(x, \\xi),\\ x_\\gt = \\max(x, \\xi) \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} G(x, \\xi) = -\\frac{u_1(x_\\lt)\\,u_2(x_\\gt)}{p\\,W}, \\\\ x_\\lt = \\min(x, \\xi),\\ x_\\gt = \\max(x, \\xi) \\end{gathered} $$\n<p>Sie existiert, wenn $u_1$ und $u_2$ linear unabhängig sind\n($W \\ne 0$), also wenn $L u = 0$ mit beiden Randbedingungen nur die\nLösung $u = 0$ hat. Sie ist stetig, hat bei $x = \\xi$ einen Knick\nund ist symmetrisch, $G(x, \\xi) = G(\\xi, x)$.</p>",
    "name": "Greensche Funktion in einer Dimension",
    "tab": "vertiefung",
    "titel": "Greensche Funktion in einer Dimension"
   },
   {
    "abschnitt": "Entwicklung nach Eigenfunktionen und Resonanz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "G(x, \\xi; \\lambda) = \\sum_n \\frac{y_n(x)\\,y_n(\\xi)}{\\lambda_n - \\lambda}"
    ],
    "html": "$$ G(x, \\xi; \\lambda) = \\sum_n \\frac{y_n(x)\\,y_n(\\xi)}{\\lambda_n - \\lambda} $$\n<p>Als Funktion von $\\lambda$ hat $G$ Pole genau bei den\nEigenwerten.</p>",
    "name": "Spektraldarstellung",
    "tab": "vertiefung",
    "titel": "Spektraldarstellung"
   },
   {
    "abschnitt": "Spiegelladungen: Ebene und Kugel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} G_D(\\vec x, \\vec\\xi) = \\frac{1}{4\\pi}\\left(\\frac{1}{|\\vec x - \\vec\\xi|} - \\frac{R/|\\vec\\xi|}{|\\vec x - \\vec\\xi^*|}\\right), \\\\ \\vec\\xi^* = \\frac{R^2}{|\\vec\\xi|^2}\\,\\vec\\xi \\end{gathered}",
     "u(\\vec x) = \\frac{R^2 - |\\vec x|^2}{4\\pi R}\\oint_{|\\vec y| = R}\\frac{u(\\vec y)}{|\\vec x - \\vec y|^3}\\,\\mathrm dS_y ."
    ],
    "html": "$$ \\begin{gathered} G_D(\\vec x, \\vec\\xi) = \\frac{1}{4\\pi}\\left(\\frac{1}{|\\vec x - \\vec\\xi|} - \\frac{R/|\\vec\\xi|}{|\\vec x - \\vec\\xi^*|}\\right), \\\\ \\vec\\xi^* = \\frac{R^2}{|\\vec\\xi|^2}\\,\\vec\\xi \\end{gathered} $$\n<p>Sie gilt innen ($|\\vec\\xi| \\lt R$, Bild außen) und außen\n($|\\vec\\xi| \\gt R$, Bild innen). Ihre Normalableitung auf der\nKugel ergibt für das Innere die Poissonsche Integralformel</p>\n$$ u(\\vec x) = \\frac{R^2 - |\\vec x|^2}{4\\pi R}\\oint_{|\\vec y| = R}\\frac{u(\\vec y)}{|\\vec x - \\vec y|^3}\\,\\mathrm dS_y . $$",
    "name": "Dirichlet-Greensche Funktion der Kugel",
    "tab": "vertiefung",
    "titel": "Dirichlet-Greensche Funktion der Kugel"
   },
   {
    "abschnitt": "Helmholtz- und Wellengleichung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "G(\\vec r, t) = \\frac{\\delta(t - r/c)}{4\\pi r}"
    ],
    "html": "$$ G(\\vec r, t) = \\frac{\\delta(t - r/c)}{4\\pi r} $$\n<p>Der Stoß bei $\\vec r = 0$, $t = 0$ ist nur auf der Kugelschale\n$r = ct$ zu spüren. Gefaltet mit einer Quelle ergeben sich die\n<a href=\"elektrodynamik/dipolstrahlung.html#retardierte-potentiale\">retardierten\nPotentiale</a>.</p>",
    "name": "Retardierte Greensche Funktion (3D)",
    "tab": "vertiefung",
    "titel": "Retardierte Greensche Funktion (3D)"
   }
  ],
  "symbole": {
   "A": "Matrix bzw. Konstante",
   "B": "Konstante",
   "D": "Temperaturleitfähigkeit",
   "E_z": "Feldkomponente senkrecht zur Platte",
   "F": "Spannkraft des Seils",
   "G": "Greensche Funktion (Antwort auf eine Punktquelle)",
   "G_0": "Greensche Funktion des freien Teilchens",
   "G_D": "Greensche Funktion mit Dirichlet-Randbedingung",
   "G′": "Ableitung von G (Greensche Funktion)",
   "H": "harmonische Ergänzung",
   "K": "Wärmeleitungskern",
   "L": "linearer Differentialoperator bzw. Länge",
   "P": "Gewicht der Punktlast",
   "R": "Radius der Kugel",
   "S": "Randfläche",
   "V": "Gebiet bzw. Potential",
   "W": "Wronski-Determinante",
   "a": "linker Rand bzw. Abstand der Ladung vom Mittelpunkt",
   "b": "rechter Rand",
   "c": "Wellengeschwindigkeit",
   "c_n": "Entwicklungskoeffizient",
   "d": "Abstand der Ladung von der Platte",
   "e": "Eulersche Zahl",
   "e_j": "j-ter Einheitsvektor",
   "f": "Quelle (Last, Ladungsdichte, Kraft)",
   "i": "imaginäre Einheit",
   "j": "Spaltennummer",
   "k": "Wellenzahl",
   "m": "Masse",
   "n": "Nummer der Eigenfunktion bzw. ganze Zahl",
   "n_ξ": "Normalenrichtung am Rand (nach außen)",
   "p": "Koeffizientenfunktion (Spannkraft)",
   "q": "Koeffizientenfunktion bzw. Ladung (mit Strich: Bildladung)",
   "r": "Abstand von der Quelle",
   "s": "Integrationsvariable (frühere Zeit)",
   "t": "Zeit",
   "u": "gesuchte Funktion (Auslenkung, Potential, Temperatur)",
   "u_0": "Lösung der homogenen Gleichung, die beide Randbedingungen erfüllt",
   "u_1": "Lösung, die die linke Randbedingung erfüllt",
   "u_2": "Lösung, die die rechte Randbedingung erfüllt",
   "u′": "Ableitung von u (gesuchte Funktion)",
   "u′_1": "Ableitung der Lösung u₁",
   "u′_2": "Ableitung der Lösung u₂",
   "u′′": "zweite Ableitung von u (gesuchte Funktion)",
   "w": "Gewichtsfunktion",
   "x": "Ort, an dem die Wirkung gemessen wird",
   "x_<": "kleinerer der beiden Orte x und ξ",
   "x_>": "größerer der beiden Orte x und ξ",
   "x̂": "Einheitsvektor in Richtung von x⃗",
   "y": "Punkt auf der Kugeloberfläche",
   "y_m": "m-te normierte Eigenfunktion",
   "y_n": "n-te normierte Eigenfunktion",
   "z": "Koordinate senkrecht zur Ebene",
   "Θ": "Sprungfunktion (Heaviside)",
   "Φ": "elektrisches Potential bzw. Fundamentallösung",
   "δ": "Diracsche Delta-Funktion",
   "δ_mn": "Kronecker-Delta (1 für m = n, sonst 0)",
   "ε": "Radius der kleinen Kugel",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Winkel gegen die Verbindungslinie",
   "λ": "Parameter der Gleichung",
   "λ_n": "n-ter Eigenwert",
   "ξ": "Ort der Punktquelle",
   "π": "Kreiszahl",
   "ρ": "Abstand vom Fußpunkt der Ladung",
   "ρ′": "Abstand, über den integriert wird",
   "σ": "Flächenladungsdichte",
   "ψ": "Wellenfunktion",
   "ψ_0": "einfallende Welle",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz"
  }
 },
 "hamilton": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H = T + V = E"
    ],
    "grund": true,
    "html": "<p>In den meisten Fällen ist sie die Gesamtenergie\n$E$: Bewegungsenergie $T$ plus Lageenergie $V$, geschrieben mit Lage $q$ und Impuls\n$p$.</p>",
    "name": "Hamilton-Funktion",
    "tab": "verstehen",
    "titel": "Hamilton-Funktion"
   },
   {
    "abschnitt": "Hamilton-Funktion und kanonische Gleichungen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\dot{q}_i = \\frac{\\partial H}{\\partial p_i}, \\qquad \\dot{p}_i = -\\frac{\\partial H}{\\partial q_i}, \\qquad \\frac{\\partial H}{\\partial t} = -\\frac{\\partial L}{\\partial t}, \\\\ i = 1, \\dots, n . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\dot{q}_i = \\frac{\\partial H}{\\partial p_i}, \\qquad \\dot{p}_i = -\\frac{\\partial H}{\\partial q_i}, \\qquad \\frac{\\partial H}{\\partial t} = -\\frac{\\partial L}{\\partial t}, \\\\ i = 1, \\dots, n . \\end{gathered} $$\n<p>$q_i$ und $p_i$ heißen <em>kanonisch konjugierte</em> Variablen. Bei\nskleronomen Zwangsbedingungen und einem Potential $V(q)$ ist\n$H = T + V = E$ (siehe\n<a href=\"mechanik/noether.html#hamilton-funktion\">Symmetrien und\nErhaltungssätze</a>), und es gilt\n$\\mathrm{d}H/\\mathrm{d}t = \\partial H/\\partial t$.</p>",
    "name": "Hamiltonschen (kanonischen) Gleichungen",
    "tab": "vertiefung",
    "titel": "Hamiltonschen (kanonischen) Gleichungen"
   },
   {
    "abschnitt": "Der Satz von Liouville",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}\\varrho}{\\mathrm{d}t} = \\frac{\\partial\\varrho}{\\partial t} + [\\varrho, H] = 0 ."
    ],
    "html": "$$ \\frac{\\mathrm{d}\\varrho}{\\mathrm{d}t} = \\frac{\\partial\\varrho}{\\partial t} + [\\varrho, H] = 0 . $$\n<p>Die Phasenpunkte strömen wie eine inkompressible Flüssigkeit durch den\nPhasenraum. Voraussetzung: Die Bewegung folgt den kanonischen\nGleichungen (keine Reibung).</p>",
    "name": "Satz von Liouville",
    "tab": "vertiefung",
    "titel": "Satz von Liouville"
   },
   {
    "abschnitt": "Hamilton-Jacobi-Theorie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H\\!\\left( q_1, \\dots, q_n, \\frac{\\partial S}{\\partial q_1}, \\dots, \\frac{\\partial S}{\\partial q_n}, t \\right) + \\frac{\\partial S}{\\partial t} = 0 ."
    ],
    "html": "$$ H\\!\\left( q_1, \\dots, q_n, \\frac{\\partial S}{\\partial q_1}, \\dots, \\frac{\\partial S}{\\partial q_n}, t \\right) + \\frac{\\partial S}{\\partial t} = 0 . $$\n<p>Eine nichtlineare partielle Differentialgleichung erster Ordnung für\n$S(q, \\alpha, t)$ mit $n$ Integrationskonstanten $\\alpha_i$ (den neuen,\nkonstanten Impulsen). $S$ ist <em>Hamiltons Prinzipalfunktion</em>; längs\nder Bahn ist $\\mathrm{d}S/\\mathrm{d}t = \\sum_i p_i\\dot{q}_i - H = L$, also\nist $S$ die Wirkung.</p>",
    "name": "Hamilton-Jacobi-Gleichung",
    "tab": "vertiefung",
    "titel": "Hamilton-Jacobi-Gleichung"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "A_ij": "Element der Jacobi-Matrix am Fixpunkt",
   "E": "Energie",
   "F": "erzeugende Funktion",
   "F_1": "erzeugende Funktion vom Typ 1",
   "F_2": "erzeugende Funktion vom Typ 2",
   "G": "Gravitationskonstante",
   "H": "Hamilton-Funktion",
   "H_i": "Anteil der Hamilton-Funktion zu q_i",
   "I_i": "i-te Erhaltungsgröße",
   "I_j": "j-te Erhaltungsgröße",
   "K": "Hamilton-Funktion in den neuen Variablen",
   "L": "Lagrange-Funktion",
   "M": "Masse des Zentralkörpers",
   "M_⊙": "Sonnenmasse",
   "N": "Anzahl der Teilchen",
   "P": "neuer Impuls",
   "P_i": "i-ter neuer Impuls",
   "P_j": "j-ter neuer Impuls",
   "Q": "neue Koordinate",
   "Q_0": "Anfangswert der neuen Koordinate",
   "Q_i": "i-te neue Koordinate",
   "Q_j": "j-te neue Koordinate",
   "S": "Wirkung",
   "T": "kinetische Energie",
   "T_0": "Schwingungsdauer bei kleiner Auslenkung",
   "T_ik": "Element der Jacobi-Matrix",
   "V": "potentielle Energie",
   "V_eff": "effektives Potential",
   "V′": "Ableitung von V (potentielle Energie)",
   "V′_eff": "Ableitung von V_eff (effektives Potential)",
   "V′′_eff": "zweite Ableitung von V_eff (effektives Potential)",
   "W": "charakteristische Funktion (zeitunabhängiger Teil von S)",
   "W_i": "Anteil der charakteristischen Funktion zu q_i",
   "c": "Konstante (Streckfaktor)",
   "e": "Eulersche Zahl e ≈ 2,71828",
   "f": "Ausgangsfunktion der Legendre-Transformation (bzw. Phasenraumfunktion)",
   "f_i": "i-te Komponente des Vektorfelds",
   "f′": "Ableitung von f (Ausgangsfunktion der Legendre-Transformation)",
   "f′′": "zweite Ableitung von f (Ausgangsfunktion der Legendre-Transformation)",
   "g": "Legendre-Transformierte (bzw. Phasenraumfunktion)",
   "h": "beliebige Phasenraumfunktion",
   "i": "Nummer der Koordinate",
   "k": "Federkonstante",
   "m": "Masse",
   "n": "Anzahl der Freiheitsgrade",
   "p": "generalisierter (kanonischer) Impuls",
   "p_1": "erster kanonischer Impuls",
   "p_i": "i-ter kanonischer Impuls",
   "p_j": "j-ter kanonischer Impuls",
   "p_max": "größter Impuls",
   "p_n": "n-ter kanonischer Impuls",
   "p_r": "kanonischer Impuls zu r",
   "p_φ": "kanonischer Impuls zu φ (Drehimpuls)",
   "q": "generalisierte Koordinate",
   "q_1": "erste generalisierte Koordinate",
   "q_i": "i-te generalisierte Koordinate",
   "q_j": "j-te generalisierte Koordinate",
   "q_n": "n-te generalisierte Koordinate",
   "q′": "generalisierte Koordinate, über die integriert wird",
   "r": "Abstand vom Zentrum",
   "r_0": "Radius der Kreisbahn",
   "r_i": "Ort des i-ten Teilchens",
   "s": "Parameter der Transformation, die eine Größe über die Poisson-Klammer erzeugt",
   "t": "Zeit",
   "t_0": "Anfangszeitpunkt",
   "u": "neue Variable u = ∂f/∂x",
   "v": "neue Variable v = ∂f/∂y",
   "v_k": "k-ter Eigenvektor",
   "x": "unabhängige Variable",
   "x_0": "Stelle, an der die Steigung u erreicht wird",
   "x_j": "j-te Phasenraumkoordinate",
   "x_k": "alte Phasenraumvariable",
   "y": "zweite Variable",
   "y_i": "neue Phasenraumvariable",
   "z": "Höhe (z-Achse nach oben)",
   "ħ": "reduziertes Plancksches Wirkungsquantum h/2π",
   "α": "Konstanten der Bewegung (neue Impulse)",
   "α_i": "i-te Konstante der Bewegung",
   "β": "Konstanten der Bewegung (neue Koordinaten)",
   "β_i": "i-te Konstante (neue Koordinate)",
   "δ": "Variation",
   "δ_ij": "Kronecker-Delta (1 für i = j, sonst 0)",
   "θ": "Integrationsvariable",
   "λ": "Streckfaktor",
   "λ_1,2": "Eigenwerte der Jacobi-Matrix",
   "λ_k": "k-ter Eigenwert",
   "π": "Kreiszahl π ≈ 3,14159",
   "τ": "Spur der Jacobi-Matrix",
   "φ": "Winkel",
   "φ_0": "maximale Auslenkung (Amplitude) des Pendels",
   "ψ": "quantenmechanische Wellenfunktion",
   "ω": "Kreisfrequenz",
   "ω_0": "Kreisfrequenz bei kleiner Auslenkung",
   "ϕ": "elektrisches Potential",
   "ϱ": "Dichte der Zustände im Phasenraum",
   "◌̂": "als Operator"
  }
 },
 "harmonische-schwingung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F = -kx"
    ],
    "grund": true,
    "html": "<p>Die Rückstellkraft $F$ ist proportional zur Auslenkung $x$. Die\nFederkonstante $k$ sagt, wie hart die Feder ist, das Minus, dass die Kraft zur Ruhelage zeigt.</p>",
    "name": "Hookesches Gesetz",
    "tab": "verstehen",
    "titel": "Hookesches Gesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "T = 2\\pi\\sqrt{m/k}"
    ],
    "grund": true,
    "html": "<p>Die Zeit $T$ für einen Hin- und Rückweg hängt nur von der Masse $m$\nund der Federkonstante $k$ ab, nicht vom Ausschlag.</p>",
    "name": "Periodendauer am Federpendel",
    "tab": "verstehen",
    "titel": "Periodendauer am Federpendel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "T_0 = 2\\pi\\sqrt{\\frac Lg}"
    ],
    "grund": true,
    "html": "<p>Für kleine Ausschläge zählen nur die Fadenlänge $L$ und die\nFallbeschleunigung $g$.</p>",
    "name": "Periodendauer am Fadenpendel",
    "tab": "verstehen",
    "titel": "Periodendauer am Fadenpendel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E = \\frac12 kA^2"
    ],
    "grund": true,
    "html": "<p>Die Gesamtenergie $E$ ist so groß wie die Federenergie am\nUmkehrpunkt, wo die Auslenkung gleich der Amplitude $A$ ist. Sie bleibt ohne Reibung konstant.</p>",
    "name": "Energie der Schwingung",
    "tab": "verstehen",
    "titel": "Energie der Schwingung"
   },
   {
    "abschnitt": "Warum der harmonische Oszillator überall auftaucht",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\ddot{x} = -\\omega_0^2 x",
     "\\omega_0 = \\sqrt{k/m}",
     "x = A\\cos(\\omega_0 t + \\varphi)",
     "f_\\text{S} = |f_1 - f_2|"
    ],
    "html": "<p>$\\ddot{x} = -\\omega_0^2 x$ mit $\\omega_0 = \\sqrt{k/m}$, Lösung\n$x = A\\cos(\\omega_0 t + \\varphi)$, $T = 2\\pi\\sqrt{m/k}$ unabhängig\nvon $A$. Energie $E = \\frac12 kA^2$ konstant. Fadenpendel:\n$T_0 = 2\\pi\\sqrt{L/g}$ für kleine Winkel, bei größeren wird $T$\nlänger, näherungsweise $T_0(1 + \\theta_0^2/16)$. Fast jedes stabile\nGleichgewicht ist für kleine Auslenkungen harmonisch. Gleiche\nFrequenzen überlagern sich zu einer Schwingung derselben Frequenz,\nnahe Frequenzen zur Schwebung mit $f_\\text{S} = |f_1 - f_2|$.</p>",
    "name": "Warum der harmonische Oszillator überall auftaucht",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "A_1": "Amplitude der ersten Schwingung",
   "A_2": "Amplitude der zweiten Schwingung",
   "A_n": "Amplitude der n-ten Teilschwingung",
   "C": "Amplitude der Summenschwingung",
   "C_1": "Konstante des Kosinusanteils",
   "C_2": "Konstante des Sinusanteils",
   "D": "Rückstellkonstante (anderer Name für k)",
   "E": "Gesamtenergie",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "F": "Kraft",
   "I": "Trägheitsmoment",
   "K": "vollständiges elliptisches Integral erster Art",
   "L": "Fadenlänge",
   "R": "Restterm der Taylorentwicklung (Terme dritter Ordnung und höher)",
   "T": "Periodendauer",
   "T_0": "Periodendauer für kleine Winkel",
   "V": "Potential",
   "V_0": "Tiefe des Potentialtopfs",
   "V′": "Ableitung von V (Potential)",
   "V′′": "zweite Ableitung von V (Potential)",
   "a": "Beschleunigung",
   "c": "komplexe Konstante der Lösung",
   "c_1": "komplexe Konstante",
   "c_2": "komplexe Konstante, konjugiert zu c_1",
   "d": "Abstand des Schwerpunkts von der Drehachse",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "f_1": "Frequenz der ersten Schwingung",
   "f_2": "Frequenz der zweiten Schwingung",
   "f_S": "Schwebungsfrequenz",
   "g": "Fallbeschleunigung",
   "i": "imaginäre Einheit",
   "k": "Federkonstante",
   "m": "Masse",
   "r": "Abstand",
   "s": "Auslenkung der Feder bzw. Hilfsgröße",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "x": "Auslenkung aus der Ruhelage",
   "x_0": "Anfangsauslenkung",
   "x_1": "Auslenkung der ersten Schwingung",
   "x_2": "Auslenkung der zweiten Schwingung",
   "α": "Hilfswinkel im Additionstheorem",
   "β": "Hilfswinkel im Additionstheorem",
   "θ": "Auslenkwinkel",
   "θ_0": "Anfangsauslenkwinkel (Amplitude)",
   "λ": "Exponent im komplexen Ansatz",
   "μ": "reduzierte Masse",
   "π": "Kreiszahl",
   "φ": "Phasenwinkel",
   "φ_1": "Phase der ersten Schwingung",
   "φ_2": "Phase der zweiten Schwingung",
   "φ_n": "Phase der n-ten Teilschwingung",
   "ω": "Kreisfrequenz der überlagerten Schwingungen",
   "ω_0": "Eigenkreisfrequenz",
   "ω_1": "Kreisfrequenz der ersten Schwingung",
   "ω_2": "Kreisfrequenz der zweiten Schwingung",
   "ω_n": "Kreisfrequenz der n-ten Teilschwingung",
   "◌̄": "Mittelwert"
  }
 },
 "hauptsaetze": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta U = Q + W"
    ],
    "grund": true,
    "html": "<p>Die innere Energie $U$ eines Systems ändert sich genau um\ndie zugeführte Wärme $Q$ plus die am System verrichtete Arbeit $W$.</p>",
    "name": "Erster Hauptsatz",
    "tab": "verstehen",
    "titel": "Erster Hauptsatz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "S = k_\\mathrm{B} \\ln \\Omega"
    ],
    "grund": true,
    "html": "<p>Die Entropie $S$ zählt die Anordnungen $\\Omega$ der\nTeilchen, die von außen gleich aussehen. Die Boltzmann-Konstante $k_\\mathrm{B}$ gibt ihr eine Einheit.</p>",
    "name": "Entropie nach Boltzmann",
    "tab": "verstehen",
    "titel": "Entropie nach Boltzmann"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta S \\ge 0"
    ],
    "grund": true,
    "html": "<p>In einem abgeschlossenen System wird die Entropie größer\noder bleibt gleich, kleiner wird sie nie.</p>",
    "name": "Zweiter Hauptsatz",
    "tab": "verstehen",
    "titel": "Zweiter Hauptsatz"
   },
   {
    "abschnitt": "Dritter Hauptsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "W = -\\int p\\,\\mathrm{d}V",
     "\\mathrm{d}S = \\delta Q_\\text{rev}/T"
    ],
    "html": "<p>0. Hauptsatz: Temperatur als Gleichgewichtsgröße. 1. Hauptsatz:\n$\\Delta U = Q + W$, mit $W = -\\int p\\,\\mathrm{d}V$. 2. Hauptsatz:\n$\\Delta S \\ge 0$ für abgeschlossene Systeme,\n$\\mathrm{d}S = \\delta Q_\\text{rev}/T$, $S = k_\\mathrm{B}\\ln\\Omega$.\n3. Hauptsatz: $S \\to S_0$ und $C \\to 0$ für $T \\to 0$, der\nNullpunkt ist unerreichbar.</p>",
    "name": "Dritter Hauptsatz",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Anfangszustand",
   "B": "Endzustand der Isothermen",
   "C": "Wärmekapazität",
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "C_V,m": "molare Wärmekapazität bei konstantem Volumen",
   "C_p": "Wärmekapazität bei konstantem Druck",
   "H": "Enthalpie",
   "N": "Teilchenzahl",
   "P": "Wahrscheinlichkeit",
   "Q": "Wärme (zugeführt: positiv)",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "S": "Entropie",
   "T": "absolute Temperatur",
   "T_1": "Anfangstemperatur bzw. Temperatur des ersten Körpers",
   "T_2": "Endtemperatur bzw. Temperatur des zweiten Körpers",
   "T_k": "Temperatur des kalten Körpers",
   "T_m": "Mischungstemperatur",
   "T_w": "Temperatur des warmen Körpers",
   "U": "innere Energie",
   "V": "Volumen",
   "V_1": "Anfangsvolumen",
   "V_2": "Endvolumen",
   "W": "Arbeit am System (zugeführt: positiv)",
   "c": "spezifische Wärmekapazität",
   "f": "Anzahl der Freiheitsgrade",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse",
   "n": "Stoffmenge",
   "p": "Druck",
   "p_1": "Anfangsdruck",
   "p_2": "Enddruck",
   "x": "Anteil der Teilchen in der linken Hälfte",
   "γ": "Adiabatenexponent C_p/C_V",
   "δ": "kleine Menge einer Prozessgröße"
  }
 },
 "hohlraumstrahlung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\lambda_\\text{max}\\,T = b \\\\ M = \\sigma T^4 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die\nWellenlänge $\\lambda_\\text{max}$ des Maximums mal der Temperatur ist eine feste Zahl\n$b$. Die abgestrahlte Leistung $M$ pro Fläche wächst mit der vierten Potenz der\nTemperatur, $\\sigma$ ist eine Naturkonstante.</p>",
    "name": "Wiensches Verschiebungsgesetz und Stefan-Boltzmann-Gesetz",
    "tab": "verstehen",
    "titel": "Wiensches Verschiebungsgesetz und Stefan-Boltzmann-Gesetz"
   },
   {
    "abschnitt": "Plancks Quantenhypothese",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} u_\\nu(\\nu,T) = \\frac{8\\pi h\\nu^3}{c^3}\\,\\frac{1}{\\mathrm{e}^{h\\nu/k_\\mathrm{B}T}-1} , \\\\ u_\\lambda(\\lambda,T) = \\frac{8\\pi hc}{\\lambda^5}\\,\\frac{1}{\\mathrm{e}^{hc/\\lambda k_\\mathrm{B}T}-1} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} u_\\nu(\\nu,T) = \\frac{8\\pi h\\nu^3}{c^3}\\,\\frac{1}{\\mathrm{e}^{h\\nu/k_\\mathrm{B}T}-1} , \\\\ u_\\lambda(\\lambda,T) = \\frac{8\\pi hc}{\\lambda^5}\\,\\frac{1}{\\mathrm{e}^{hc/\\lambda k_\\mathrm{B}T}-1} . \\end{gathered} $$\n<p>Für $h\\nu \\ll k_\\mathrm{B}T$ geht es in Rayleigh-Jeans über, für $h\\nu \\gg k_\\mathrm{B}T$ in das Wiensche Gesetz mit $a' = h/k_\\mathrm{B}$ und\n$b' = 8\\pi h/c^3$.</p>",
    "name": "Plancksches Strahlungsgesetz",
    "tab": "vertiefung",
    "titel": "Plancksches Strahlungsgesetz"
   },
   {
    "abschnitt": "Wiensches Verschiebungsgesetz und Stefan-Boltzmann",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} M = \\frac{c}{4}\\,u = \\sigma T^4 , \\\\ \\sigma = \\frac{2\\pi^5 k_\\mathrm{B}^4}{15\\,h^3c^2} = 5{,}670 \\cdot 10^{-8}\\,\\frac{\\mathrm{W}}{\\mathrm{m^2\\,K^4}} , \\\\ \\lambda_\\text{max} = \\frac{b}{T} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} M = \\frac{c}{4}\\,u = \\sigma T^4 , \\\\ \\sigma = \\frac{2\\pi^5 k_\\mathrm{B}^4}{15\\,h^3c^2} = 5{,}670 \\cdot 10^{-8}\\,\\frac{\\mathrm{W}}{\\mathrm{m^2\\,K^4}} , \\\\ \\lambda_\\text{max} = \\frac{b}{T} . \\end{gathered} $$\n<p>Ein realer Körper strahlt $P = \\varepsilon\\sigma A T^4$ mit dem Emissionsgrad $\\varepsilon \\le 1$. Seit der Neudefinition des SI 2019 sind $h$,\n$k_\\mathrm{B}$ und $c$ exakt festgelegt, damit auch $\\sigma$ und $b$.</p>",
    "name": "Stefan-Boltzmann und Wien",
    "tab": "vertiefung",
    "titel": "Stefan-Boltzmann und Wien"
   }
  ],
  "symbole": {
   "A": "strahlende Fläche",
   "E": "Energie",
   "E_n": "Energie der Mode im n-ten Zustand",
   "L_ν": "Strahldichte: Leistung pro Fläche, Raumwinkel und Frequenzintervall",
   "M": "spezifische Ausstrahlung: abgestrahlte Leistung pro Fläche",
   "M_λ": "spezifische Ausstrahlung pro Wellenlängenintervall",
   "M_λ,s": "spezifische Ausstrahlung des schwarzen Körpers pro Wellenlängenintervall",
   "N": "Zahl der Moden",
   "N_A": "Avogadro-Konstante, N_A = 6,022 · 10²³ 1/mol",
   "P": "abgestrahlte Leistung",
   "P_netto": "Nettoleistung: abgestrahlte minus aus der Umgebung aufgenommene Leistung",
   "P_sichtbar": "sichtbarer Anteil der abgestrahlten Leistung",
   "R": "allgemeine Gaskonstante",
   "T": "absolute Temperatur in Kelvin",
   "V": "Volumen des Hohlraums",
   "Z": "Zustandssumme der Mode",
   "a": "Kantenlänge des würfelförmigen Hohlraums",
   "a′": "angepasste Konstante im Exponenten des Wienschen Gesetzes",
   "b": "Wiensche Konstante, b = 2,898 · 10⁻³ m K",
   "b′": "angepasste Konstante im Wienschen Gesetz (Vorfaktor)",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Eulersche Zahl",
   "g": "spektrale Modendichte: Moden pro Volumen und Frequenzintervall",
   "h": "Plancksches Wirkungsquantum, h = 6,626 · 10⁻³⁴ J s",
   "j": "Wärmestromdichte durch Strahlung",
   "j_0": "Wärmestromdichte ohne Folie",
   "j_1": "Wärmestromdichte mit einer Folie",
   "k": "Wellenvektor bzw. sein Betrag, k = 2π/λ",
   "k_B": "Boltzmann-Konstante, k_B = 1,381 · 10⁻²³ J/K",
   "k_i": "Komponente des Wellenvektors in Richtung i (x, y oder z)",
   "k_x": "x-Komponente des Wellenvektors",
   "k_y": "y-Komponente des Wellenvektors",
   "k_z": "z-Komponente des Wellenvektors",
   "n": "Zahl der Energiequanten in einer Mode (Besetzungszahl)",
   "n_i": "ganze Zahl für die Richtung i (x, y oder z)",
   "n_x": "ganze Zahl, zählt die Halbwellen in x-Richtung",
   "n_y": "ganze Zahl, zählt die Halbwellen in y-Richtung",
   "n_z": "ganze Zahl, zählt die Halbwellen in z-Richtung",
   "n_γ": "Photonendichte: Zahl der Photonen pro Volumen",
   "p_n": "Wahrscheinlichkeit, dass die Mode n Quanten trägt",
   "q": "Abkürzung q = e^(−hν/k_B T)",
   "r": "Verhältnis r = h/k_B",
   "u": "Energiedichte der Strahlung (Energie pro Volumen)",
   "u_λ": "spektrale Energiedichte pro Wellenlängenintervall",
   "u_ν": "spektrale Energiedichte pro Frequenzintervall",
   "x": "dimensionslose Frequenz, x = hν/(k_B T)",
   "α": "Absorptionsgrad: absorbierter Anteil der auftreffenden Strahlung",
   "β": "Abkürzung β = 1/(k_B T)",
   "ε": "Emissionsgrad: Ausstrahlung im Verhältnis zum schwarzen Körper",
   "ζ": "Riemannsche Zeta-Funktion, ζ(3) = 1,202",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel (µm = Mikrometer)",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "σ": "Stefan-Boltzmann-Konstante, σ = 5,670 · 10⁻⁸ W/(m² K⁴)"
  }
 },
 "holomorphie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f'(z_0) = \\lim_{h \\to 0} \\frac{f(z_0 + h) - f(z_0)}{h}"
    ],
    "grund": true,
    "html": "<p>Der Grenzwert muss\ngleich sein, egal aus welcher Richtung der Ebene die komplexe\nZahl $h$ gegen null geht.</p>",
    "name": "Komplexe Ableitung",
    "tab": "verstehen",
    "titel": "Komplexe Ableitung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}"
    ],
    "grund": true,
    "html": "<p>Sie sagen in\nKoordinaten, dass $f = u + \\mathrm iv$ im Kleinen eine\nDrehstreckung ist.</p>",
    "name": "Cauchy-Riemann-Gleichungen",
    "tab": "verstehen",
    "titel": "Cauchy-Riemann-Gleichungen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta u = \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0"
    ],
    "grund": true,
    "html": "<p>Real- und Imaginärteil jeder\nholomorphen Funktion lösen die Laplace-Gleichung.</p>",
    "name": "Harmonisch",
    "tab": "verstehen",
    "titel": "Harmonisch"
   },
   {
    "abschnitt": "Komplexe Differenzierbarkeit",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$f$ ist in $z_0$ komplex differenzierbar, wenn\n$\\bigl(f(z_0 + h) - f(z_0)\\bigr)/h$ für $h \\to 0$ in $\\mathbb C$\neinen Grenzwert $f'(z_0)$ hat, unabhängig davon, wie $h$ gegen\nnull geht. Holomorph auf einer offenen Menge heißt: in jedem ihrer\nPunkte komplex differenzierbar.</p>",
    "name": "Komplexe Differenzierbarkeit",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Reell oder komplex differenzierbar",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\varphi(c z) = c\\,\\varphi(z)",
     "\\varphi(\\mathrm i z) = \\mathrm i\\,\\varphi(z)",
     "A = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}",
     "\\varphi(z) = c\\,z",
     "c = a + \\mathrm ib",
     "A = |c| \\begin{pmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{pmatrix}"
    ],
    "html": "<p>Für eine $\\mathbb R$-lineare Abbildung\n$\\varphi\\colon \\mathbb R^2 \\to \\mathbb R^2$ mit Matrix $A$ sind\ngleichwertig:</p>\n<ol type=\"a\">\n<li>$\\varphi$ ist $\\mathbb C$-linear:\n$\\varphi(c z) = c\\,\\varphi(z)$ für alle $c \\in \\mathbb C$.</li>\n<li>$\\varphi(\\mathrm i z) = \\mathrm i\\,\\varphi(z)$.</li>\n<li>$A = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$ mit\n$a, b \\in \\mathbb R$.</li>\n<li>$\\varphi(z) = c\\,z$ mit $c = a + \\mathrm ib$.</li>\n<li>$\\varphi$ ist eine Drehstreckung:\n$A = |c| \\begin{pmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{pmatrix}$.</li>\n<li>$\\varphi$ ist winkeltreu (für Vektoren mit Bild ungleich\nnull) und orientierungserhaltend, $\\det A \\ge 0$.</li>\n</ol>",
    "name": "Lineare Abbildungen der Ebene",
    "tab": "vertiefung",
    "titel": "Satz (lineare Abbildungen der Ebene)"
   },
   {
    "abschnitt": "Die Cauchy-Riemann-Gleichungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "u_x = v_y , \\qquad u_y = -v_x",
     "f'(z_0) = u_x + \\mathrm i v_x = v_y - \\mathrm i u_y = \\frac{\\partial f}{\\partial x} = -\\mathrm i\\,\\frac{\\partial f}{\\partial y} ."
    ],
    "html": "<p>Sei $f = u + \\mathrm iv$ in $z_0 = x_0 + \\mathrm iy_0$ reell\ndifferenzierbar. Dann ist $f$ dort genau dann komplex\ndifferenzierbar, wenn</p>\n$$ u_x = v_y , \\qquad u_y = -v_x $$\n<p>in $(x_0, y_0)$ gilt. In diesem Fall ist</p>\n$$ f'(z_0) = u_x + \\mathrm i v_x = v_y - \\mathrm i u_y = \\frac{\\partial f}{\\partial x} = -\\mathrm i\\,\\frac{\\partial f}{\\partial y} . $$",
    "name": "Cauchy-Riemann",
    "tab": "vertiefung",
    "titel": "Satz (Cauchy-Riemann)"
   },
   {
    "abschnitt": "Wirtinger-Ableitungen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial f}{\\partial \\bar z}(z_0) = 0 , \\qquad \\text{und dann ist } f'(z_0) = \\frac{\\partial f}{\\partial z}(z_0) ."
    ],
    "html": "<p>Eine reell differenzierbare Funktion ist in $z_0$ genau dann\nkomplex differenzierbar, wenn</p>\n$$ \\frac{\\partial f}{\\partial \\bar z}(z_0) = 0 , \\qquad \\text{und dann ist } f'(z_0) = \\frac{\\partial f}{\\partial z}(z_0) . $$\n<p>Holomorph heißt anschaulich: $f$ hängt nur von $z$ ab, nicht von\n$\\bar z$.</p>",
    "name": "Wirtinger-Ableitungen",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Harmonische Funktionen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "f = u + \\mathrm iv",
     "\\Delta u = u_{xx} + u_{yy} = 0",
     "\\Delta v = 0"
    ],
    "html": "<p>Ist $f = u + \\mathrm iv$ holomorph und sind $u, v$ zweimal stetig\ndifferenzierbar, so sind $u$ und $v$ <strong>harmonisch</strong>:\n$\\Delta u = u_{xx} + u_{yy} = 0$ und $\\Delta v = 0$.</p>",
    "name": "Harmonische Funktionen",
    "tab": "vertiefung",
    "titel": "Satz"
   }
  ],
  "symbole": {
   "A": "Matrix der linearen Abbildung bzw. Konstante",
   "D": "offene Menge, auf der f definiert ist",
   "E": "elektrische Feldstärke",
   "E_x": "Feldkomponente in x-Richtung",
   "E_y": "Feldkomponente in y-Richtung",
   "F": "komplexes Potential einer Strömung",
   "F′": "Ableitung des komplexen Potentials F",
   "H": "H(D): Menge der holomorphen Funktionen auf D",
   "I": "Intervall der reellen Achse",
   "J": "Jacobi-Matrix",
   "R": "Radius des Zylinders",
   "U": "Anströmgeschwindigkeit weit weg vom Hindernis",
   "U_0": "Spannung der Elektrode",
   "a": "Realteil der komplexen Zahl c bzw. komplexe Ableitung",
   "a_n": "Koeffizient der Potenzreihe",
   "b": "Imaginärteil der komplexen Zahl c",
   "c": "komplexe Zahl, mit der multipliziert wird",
   "e": "Eulersche Zahl",
   "e_1": "Einheitsvektor in x-Richtung",
   "e_2": "Einheitsvektor in y-Richtung",
   "f": "komplexe Funktion",
   "f′": "komplexe Ableitung von f",
   "g": "Hilfsfunktion",
   "g′": "Ableitung von g (Hilfsfunktion)",
   "h": "kleine komplexe Verschiebung",
   "i": "imaginäre Einheit",
   "k": "Konstante",
   "n": "Exponent bzw. natürliche Zahl",
   "p": "Druck bzw. Vektor in der Ebene",
   "p_∞": "Druck weit weg vom Hindernis",
   "q": "Vektor in der Ebene",
   "r": "Abstand vom Ursprung (Polarkoordinate); r(h): Restterm",
   "t": "reeller Parameter",
   "u": "Realteil von f",
   "v": "Imaginärteil von f",
   "v_x": "partielle Ableitung von v nach x; bei Strömungen: Geschwindigkeitskomponente in x-Richtung",
   "v_y": "partielle Ableitung von v nach y; bei Strömungen: Geschwindigkeitskomponente in y-Richtung",
   "w": "Bildpunkt w = f(z)",
   "x": "Realteil von z (waagrechte Koordinate)",
   "y": "Imaginärteil von z (senkrechte Koordinate)",
   "z": "komplexe Zahl, Punkt der Ebene: z = x + iy",
   "z_0": "fester Punkt, an dem abgeleitet wird",
   "α": "Drehwinkel bzw. Öffnungswinkel",
   "γ": "Kurve in der Ebene",
   "γ′": "Ableitung von γ nach t, Tangentialvektor der Kurve",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Polarwinkel",
   "λ": "Ladung pro Länge des Drahtes",
   "π": "Kreiszahl",
   "ρ": "Dichte der Luft",
   "σ": "Flächenladungsdichte",
   "φ": "elektrostatisches Potential; bei der Winkeltreue: lineare Abbildung der Ebene",
   "ψ": "Feldlinienfunktion (Imaginärteil des komplexen Potentials)",
   "◌̄": "komplex konjugiert"
  }
 },
 "ideales-gas": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\langle E_\\text{kin} \\rangle = \\frac32 k_\\mathrm{B} T"
    ],
    "grund": true,
    "html": "<p>Die mittlere Bewegungsenergie\neines Teilchens wächst proportional zur absoluten Temperatur $T$ in Kelvin. Die\nBoltzmann-Konstante $k_\\mathrm{B}$ rechnet Kelvin in Joule um.</p>",
    "name": "Temperatur und Teilchenenergie",
    "tab": "verstehen",
    "titel": "Temperatur und Teilchenenergie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{T}{\\mathrm{K}} = \\frac{\\vartheta}{^\\circ\\mathrm{C}} + 273{,}15"
    ],
    "grund": true,
    "html": "<p>Ein Kelvin ist so groß wie ein Grad Celsius,\ndie Skala ist nur um 273,15 verschoben. $\\vartheta$ ist die Temperatur in Grad\nCelsius.</p>",
    "name": "Kelvin und Celsius",
    "tab": "verstehen",
    "titel": "Kelvin und Celsius"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "pV = nRT = N k_\\mathrm{B} T"
    ],
    "grund": true,
    "html": "<p>Druck $p$ mal Volumen $V$ ist proportional\nzur Temperatur $T$ und zur Menge des Gases, gezählt in Mol ($n$) oder als Teilchenzahl\n($N$). $R$ ist die Gaskonstante.</p>",
    "name": "Ideale Gasgleichung",
    "tab": "verstehen",
    "titel": "Ideale Gasgleichung"
   },
   {
    "abschnitt": "Kinetische Gastheorie: Druck aus Stößen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\langle E_\\text{kin} \\rangle = \\frac32 k_\\mathrm{B} T"
    ],
    "html": "<p>Die absolute Temperatur ist proportional zur mittleren\nTranslationsenergie der Teilchen: $\\langle E_\\text{kin} \\rangle =\n\\frac32 k_\\mathrm{B} T$. Bei gleicher Temperatur haben alle\nidealen Gase dieselbe mittlere Energie pro Teilchen, leichte\nTeilchen sind dafür schneller.</p>",
    "name": "Kinetische Gastheorie: Druck aus Stößen",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Wie schnell sind die Teilchen?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "pV = \\frac23 N \\langle E_\\text{kin} \\rangle",
     "U = \\frac32 nRT",
     "v_\\mathrm{rms} = \\sqrt{3RT/M}"
    ],
    "html": "<p>Das ideale Gas gehorcht $pV = nRT = N k_\\mathrm{B} T$. Mikroskopisch\nfolgt das aus elastischen Stößen punktförmiger Teilchen:\n$pV = \\frac23 N \\langle E_\\text{kin} \\rangle$ und\n$\\langle E_\\text{kin} \\rangle = \\frac32 k_\\mathrm{B} T$. Die innere\nEnergie $U = \\frac32 nRT$ (einatomig) hängt nur von der Temperatur\nab. Die Geschwindigkeiten sind nach Maxwell-Boltzmann verteilt,\ntypisch $v_\\mathrm{rms} = \\sqrt{3RT/M}$.</p>",
    "name": "Wie schnell sind die Teilchen?",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "E": "Energie eines Teilchens",
   "F": "Kraft auf die Wand",
   "L": "Kantenlänge des Würfels",
   "M": "Molmasse",
   "N": "Teilchenzahl",
   "N_A": "Avogadro-Konstante, 6,022·10²³ pro mol",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "T": "absolute Temperatur in Kelvin",
   "T_1": "Temperatur von Behälter 1 bzw. Anfangstemperatur",
   "T_2": "Temperatur von Behälter 2 bzw. Endtemperatur",
   "U": "innere Energie",
   "V": "Volumen",
   "V_1": "Volumen von Behälter 1 bzw. Anfangsvolumen",
   "V_2": "Volumen von Behälter 2 bzw. Endvolumen",
   "V_m": "Molvolumen V/n",
   "e": "Eulersche Zahl",
   "f": "Verteilungsdichte der Geschwindigkeiten (Maxwell-Boltzmann)",
   "i": "Laufindex der Komponenten bzw. Teilchen",
   "k_B": "Boltzmann-Konstante, 1,381·10⁻²³ J/K",
   "m": "Masse eines Teilchens (bzw. Masse der Probe, wo nach Stoffmenge gefragt)",
   "m_Last": "Masse, die der Ballon tragen kann (Hülle, Korb, Brenner, Passagiere)",
   "n": "Stoffmenge in mol",
   "n_1": "Stoffmenge in Behälter 1",
   "n_2": "Stoffmenge in Behälter 2",
   "n_i": "Stoffmenge der Komponente i",
   "p": "Druck",
   "p_1": "Druck von Behälter 1 bzw. Anfangsdruck",
   "p_2": "Druck von Behälter 2 bzw. Enddruck",
   "p_i": "Partialdruck der Komponente i",
   "t": "Zeit",
   "v": "Geschwindigkeit eines Teilchens",
   "v_esc": "Fluchtgeschwindigkeit",
   "v_rms": "Wurzel des mittleren Geschwindigkeitsquadrats",
   "v_w": "wahrscheinlichste Geschwindigkeit",
   "v_x": "x-Komponente der Teilchengeschwindigkeit",
   "x_i": "Molenbruch der Komponente i",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "thermischer Ausdehnungskoeffizient",
   "κ": "Kompressibilität",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "ω": "Kreisfrequenz der Molekülschwingung",
   "ϑ": "Celsius-Temperatur"
  }
 },
 "implizite-funktionen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "g'(x) = -\\frac{\\partial_x f(x, g(x))}{\\partial_y f(x, g(x))}"
    ],
    "grund": true,
    "html": "<p>Die Steigung der Kurve\n$f(x, y) = 0$ folgt aus den partiellen Ableitungen von $f$, ohne\ndass man nach $y$ auflöst. Der Nenner darf nicht null sein.</p>",
    "name": "Implizites Ableiten",
    "tab": "verstehen",
    "titel": "Implizites Ableiten"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\det Df(x_0) \\ne 0 \\\\ \\Longrightarrow\\quad D\\bigl(f^{-1}\\bigr)(y_0) = \\bigl(Df(x_0)\\bigr)^{-1} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Ist die Jacobi-Matrix im Punkt\numkehrbar, besitzt $f$ in der Nähe eine glatte Umkehrung, und deren\nAbleitung ist die inverse Matrix.</p>",
    "name": "Umkehrsatz",
    "tab": "verstehen",
    "titel": "Umkehrsatz"
   },
   {
    "abschnitt": "Diffeomorphismen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Seien $G \\subseteq \\mathbb R^d$ und $H \\subseteq \\mathbb R^p$ offen.\nEine Abbildung $f\\colon G \\to H$ heißt\n<strong>Diffeomorphismus</strong>, wenn sie bijektiv und stetig\ndifferenzierbar ist und auch $f^{-1}\\colon H \\to G$ stetig\ndifferenzierbar ist.</p>",
    "name": "Diffeomorphismen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Diffeomorphismen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "D\\bigl(f^{-1}\\bigr)\\bigl(f(x)\\bigr) = \\bigl(Df(x)\\bigr)^{-1} ."
    ],
    "html": "<p>Ist $f\\colon G \\to H$ ein Diffeomorphismus, so ist $d = p$, die\nJacobi-Matrix $Df(x)$ ist für alle $x \\in G$ invertierbar, und\n$$ D\\bigl(f^{-1}\\bigr)\\bigl(f(x)\\bigr) = \\bigl(Df(x)\\bigr)^{-1} . $$</p>",
    "name": "Ableitung eines Diffeomorphismus",
    "tab": "vertiefung",
    "titel": "Satz (Ableitung eines Diffeomorphismus)"
   },
   {
    "abschnitt": "Der Umkehrsatz",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "y_0 = f(x_0)",
     "D(f|_U^{-1})(y) = \\bigl(Df(f|_U^{-1}(y))\\bigr)^{-1}"
    ],
    "html": "<p>Sei $G \\subseteq \\mathbb R^d$ offen, $f \\in C^1(G; \\mathbb R^d)$,\n$x_0 \\in G$ und $Df(x_0)$ invertierbar. Dann gibt es offene\nUmgebungen $U$ von $x_0$ und $V$ von $y_0 = f(x_0)$, so dass\n$f|_U\\colon U \\to V$ ein Diffeomorphismus ist. Insbesondere gilt\n$D(f|_U^{-1})(y) = \\bigl(Df(f|_U^{-1}(y))\\bigr)^{-1}$ für alle\n$y \\in V$.</p>",
    "name": "Umkehrsatz",
    "tab": "vertiefung",
    "titel": "Satz (Umkehrsatz)"
   },
   {
    "abschnitt": "Der Umkehrsatz",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ol type=\"a\">\n<li>Ist $Df(x)$ für alle $x \\in G$ invertierbar, so ist $f(G)$\noffen.</li>\n<li>Ist $f$ außerdem injektiv, so ist $f\\colon G \\to f(G)$ ein\nDiffeomorphismus.</li>\n</ol>",
    "name": "Folgerungen",
    "tab": "vertiefung",
    "titel": "Folgerungen"
   },
   {
    "abschnitt": "Der Satz über implizite Funktionen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(x, y) = 0 \\iff y = g(x) \\\\ \\text{für alle } x \\in U,\\ y \\in V . \\end{gathered}",
     "Dg(x) = -\\bigl(D_y f(x, g(x))\\bigr)^{-1} D_x f(x, g(x)) ."
    ],
    "html": "<p>Sei $G \\subseteq \\mathbb R^k \\times \\mathbb R^p$ offen,\n$f \\in C^1(G; \\mathbb R^p)$, $(a, b) \\in G$ mit $f(a, b) = 0$ und\n$\\det D_y f(a, b) \\ne 0$. Dann gibt es offene Umgebungen\n$U \\subseteq \\mathbb R^k$ von $a$ und $V \\subseteq \\mathbb R^p$ von\n$b$ mit $U \\times V \\subseteq G$ und genau eine Funktion\n$g\\colon U \\to V$ mit</p>\n$$ \\begin{gathered} f(x, y) = 0 \\iff y = g(x) \\\\ \\text{für alle } x \\in U,\\ y \\in V . \\end{gathered} $$\n<p>Es ist $g(a) = b$, $g$ ist stetig differenzierbar, und</p>\n$$ Dg(x) = -\\bigl(D_y f(x, g(x))\\bigr)^{-1} D_x f(x, g(x)) . $$",
    "name": "Über implizite Funktionen",
    "tab": "vertiefung",
    "titel": "Satz (über implizite Funktionen)"
   },
   {
    "abschnitt": "Niveaumengen",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $f \\in C^1(G; \\mathbb R)$, $G \\subseteq \\mathbb R^2$, und\n$\\nabla f(x_0) \\ne 0$, so ist die Höhenlinie durch $x_0$ nahe $x_0$\neine glatte Kurve, und $\\nabla f(x_0)$ steht senkrecht auf ihr.</p>",
    "name": "Höhenlinien",
    "tab": "vertiefung",
    "titel": "Höhenlinien"
   },
   {
    "abschnitt": "Untermannigfaltigkeiten",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\chi(M \\cap U) = V \\cap \\bigl(\\mathbb R^k \\times \\{0\\}\\bigr) ."
    ],
    "html": "<p>Sei $k \\le d$. Eine nichtleere Menge $M \\subseteq \\mathbb R^d$ heißt\n<strong>$k$-dimensionale Untermannigfaltigkeit</strong>, wenn es zu\njedem $a \\in M$ eine offene Umgebung $U$ von $a$, eine offene Menge\n$V \\subseteq \\mathbb R^d$ und einen Diffeomorphismus\n$\\chi\\colon U \\to V$ gibt mit\n$$ \\chi(M \\cap U) = V \\cap \\bigl(\\mathbb R^k \\times \\{0\\}\\bigr) . $$</p>",
    "name": "Untermannigfaltigkeit",
    "tab": "vertiefung",
    "titel": "Definition (Untermannigfaltigkeit)"
   },
   {
    "abschnitt": "Untermannigfaltigkeiten",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "M = f^{-1}(\\{c\\})"
    ],
    "html": "<p>Sei $d \\gt m$, $f \\in C^1(G; \\mathbb R^m)$ und $c \\in f(G)$ ein\nregulärer Wert. Dann ist $M = f^{-1}(\\{c\\})$ eine\n$(d - m)$-dimensionale Untermannigfaltigkeit des $\\mathbb R^d$.</p>",
    "name": "Vom regulären Wert",
    "tab": "vertiefung",
    "titel": "Satz (vom regulären Wert)"
   },
   {
    "abschnitt": "Untermannigfaltigkeiten",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} T_{x_0}M = \\ker Df(x_0), \\\\ N_{x_0}M = \\operatorname{span}\\{\\nabla f_1(x_0), \\dots, \\nabla f_m(x_0)\\} . \\end{gathered}"
    ],
    "html": "<p>Ist $c$ regulärer Wert von $f \\in C^1(G; \\mathbb R^m)$ und\n$M = f^{-1}(\\{c\\})$, so gilt für $x_0 \\in M$</p>\n$$ \\begin{gathered} T_{x_0}M = \\ker Df(x_0), \\\\ N_{x_0}M = \\operatorname{span}\\{\\nabla f_1(x_0), \\dots, \\nabla f_m(x_0)\\} . \\end{gathered} $$",
    "name": "Tangential- und Normalenraum",
    "tab": "vertiefung",
    "titel": "Satz (Tangential- und Normalenraum)"
   }
  ],
  "symbole": {
   "A": "Matrix",
   "B": "Matrix",
   "C": "C¹: stetig differenzierbare Funktionen",
   "D": "Ableitung (Jacobi-Matrix)",
   "F": "Hilfsabbildung (x, f(x, y)) bzw. Zustandsfunktion",
   "G": "offene Definitionsmenge",
   "H": "Bildmenge bzw. Hamilton-Funktion",
   "I": "Einheitsmatrix",
   "I_d": "Einheitsmatrix der Größe d",
   "I_k": "Einheitsmatrix der Größe k",
   "K": "abgeschlossene Kugel",
   "L": "Lagrange-Funktion",
   "M": "Untermannigfaltigkeit bzw. Lösungsmenge",
   "N": "Niveaumenge bzw. Normalenraum",
   "Q": "Quadrik",
   "S": "Sphäre",
   "T": "Tangentialraum bzw. Temperatur",
   "U": "Umgebung im Urbild bzw. der freien Variablen",
   "V": "Umgebung im Bild bzw. Volumen bzw. potentielle Energie",
   "V′": "Ableitung der potentiellen Energie V nach x",
   "W": "offene Umgebung",
   "a": "freier Teil des bekannten Lösungspunkts; bei Untermannigfaltigkeiten: Punkt von M",
   "b": "aufgelöster Teil des bekannten Lösungspunkts bzw. rechte Seite einer Gleichung",
   "c": "vorgegebener Wert (Höhe der Niveaumenge)",
   "c_0": "konstanter Koeffizient des Polynoms",
   "d": "Zahl der Variablen",
   "e": "Exzentrizität bzw. Eulersche Zahl",
   "f": "Funktion, deren Gleichung aufgelöst bzw. die umgekehrt wird",
   "f_j": "j-te Komponente von f",
   "f′": "Ableitung von f",
   "g": "aufgelöste (implizit definierte) Funktion",
   "g′": "Ableitung von g (aufgelöste Funktion)",
   "g′′": "zweite Ableitung von g (aufgelöste Funktion)",
   "h": "kleine Verschiebung bzw. zweite Komponente der Umkehrfunktion",
   "j": "Index",
   "k": "Zahl der freien Variablen; im Umkehrsatz: kleine Verschiebung im Bildraum",
   "m": "Zahl der Gleichungen bzw. Masse",
   "n": "Grad des Polynoms bzw. Summationsindex",
   "o": "Landau-Symbol: geht schneller gegen null als",
   "p": "Zahl der Gleichungen bzw. Impuls",
   "q": "generalisierte Koordinaten",
   "r": "Abstand vom Ursprung (Polar- und Kugelkoordinate)",
   "s": "Zahl der Zwangsbedingungen",
   "t": "Kurvenparameter bzw. Zeit",
   "t_0": "einfache Nullstelle",
   "u": "erste Koordinate im Bild von F",
   "v": "Tangentialvektor bzw. Geschwindigkeit",
   "w": "zweite Koordinate im Bild von F",
   "x": "freie Variable bzw. Punkt im Rᵈ",
   "x_0": "betrachteter Punkt",
   "x_1": "erster Punkt",
   "x_2": "zweiter Punkt",
   "y": "aufzulösende Variable bzw. Bildpunkt",
   "y_0": "Bildpunkt f(x₀)",
   "y_1": "erster Bildpunkt",
   "y_2": "zweiter Bildpunkt",
   "y′": "Ableitung von y (aufgelöste Funktion y(x))",
   "y′′": "zweite Ableitung von y (aufgelöste Funktion y(x))",
   "z": "dritte Koordinate",
   "Φ": "Polarkoordinaten-Abbildung",
   "γ": "Kurve in der Niveaumenge",
   "γ′": "Ableitung von γ, Tangentialvektor der Kurve",
   "ε": "kleiner Abstand",
   "θ": "Polarwinkel der Kugelkoordinaten (von der z-Achse)",
   "λ": "Vielfaches (Lagrange-Multiplikator)",
   "π": "Kreiszahl 3,14…",
   "ρ": "halber Radius der Kugel K im Beweis",
   "φ": "Polarwinkel; in Kugelkoordinaten: Azimutwinkel",
   "χ": "Diffeomorphismus, der M glattzieht",
   "ψ": "Fixpunktabbildung im Beweis",
   "ℓ": "Länge des Pendels"
  }
 },
 "impuls-schwerpunkt": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{p} = m\\,\\vec{v}"
    ],
    "grund": true,
    "html": "<p>Der Impuls $\\vec p$ ist Masse mal Geschwindigkeit und zeigt in Bewegungsrichtung.</p>",
    "name": "Impuls",
    "tab": "verstehen",
    "titel": "Impuls"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_\\text{ext} = 0 \\quad\\Longrightarrow\\quad \\vec{P}_\\text{vorher} = \\vec{P}_\\text{nachher}"
    ],
    "grund": true,
    "html": "<p>Wirkt keine äußere Kraft $\\vec F_\\text{ext}$, ist der Gesamtimpuls $\\vec P$ aller Teile nachher derselbe wie vorher.</p>",
    "name": "Impulserhaltung",
    "tab": "verstehen",
    "titel": "Impulserhaltung"
   },
   {
    "abschnitt": "Impulserhaltung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_\\text{ext} = \\frac{\\mathrm{d}\\vec{P}}{\\mathrm{d}t} = 0 \\quad\\Longrightarrow\\quad \\vec{P}_\\text{vorher} = \\vec{P}_\\text{nachher} ."
    ],
    "html": "<p>Wirken auf ein System keine äußeren Kräfte, bleibt sein\nGesamtimpuls erhalten:</p>\n$$ \\vec{F}_\\text{ext} = \\frac{\\mathrm{d}\\vec{P}}{\\mathrm{d}t} = 0 \\quad\\Longrightarrow\\quad \\vec{P}_\\text{vorher} = \\vec{P}_\\text{nachher} . $$",
    "name": "Impulserhaltungssatz",
    "tab": "vertiefung",
    "titel": "Impulserhaltungssatz"
   },
   {
    "abschnitt": "Systeme mit veränderlicher Masse: die Rakete",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\vec{r}_\\text{s} = \\frac{1}{M}\\sum_i m_i \\vec{r}_i, \\qquad \\vec{P} = M \\vec{v}_\\text{s}, \\\\ \\vec{F}_\\text{ext} = \\frac{\\mathrm{d}\\vec{P}}{\\mathrm{d}t} = M \\vec{a}_\\text{s}, \\qquad E_\\text{kin} = \\tfrac{1}{2} M v_\\text{s}^2 + E_\\text{kin}^{(\\text{SP})} \\end{gathered}",
     "\\text{Rakete:} \\quad M a = v_\\text{rel} R, \\qquad \\Delta v = v_\\text{rel} \\ln\\frac{M_\\text{i}}{M_\\text{f}}"
    ],
    "html": "$$ \\begin{gathered} \\vec{r}_\\text{s} = \\frac{1}{M}\\sum_i m_i \\vec{r}_i, \\qquad \\vec{P} = M \\vec{v}_\\text{s}, \\\\ \\vec{F}_\\text{ext} = \\frac{\\mathrm{d}\\vec{P}}{\\mathrm{d}t} = M \\vec{a}_\\text{s}, \\qquad E_\\text{kin} = \\tfrac{1}{2} M v_\\text{s}^2 + E_\\text{kin}^{(\\text{SP})} \\end{gathered} $$\n$$ \\text{Rakete:} \\quad M a = v_\\text{rel} R, \\qquad \\Delta v = v_\\text{rel} \\ln\\frac{M_\\text{i}}{M_\\text{f}} $$",
    "name": "Systeme mit veränderlicher Masse: die Rakete",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "E": "kinetische Energie",
   "E_1": "kinetische Energie von Gleiter 1",
   "E_2": "kinetische Energie von Gleiter 2",
   "E_B": "kinetische Energie des Medizinballs",
   "E_P": "kinetische Energie des Eisläufers",
   "E_kin": "kinetische Energie",
   "F": "Kraft",
   "F_ext": "Summe der äußeren Kräfte",
   "F_i": "gesamte Kraft auf Teilchen i (äußere und innere)",
   "F_ij": "innere Kraft von Teilchen i auf Teilchen j",
   "F_ji": "Gegenkraft von Teilchen j auf Teilchen i",
   "K": "Massenverhältnis m₁/m₂",
   "M": "Gesamtmasse",
   "M_E": "Erdmasse",
   "M_M": "Mondmasse",
   "M_f": "Endmasse der Rakete",
   "M_i": "Startmasse der Rakete",
   "P": "Gesamtimpuls",
   "P_f": "Gesamtimpuls nachher (final)",
   "P_i": "Gesamtimpuls vorher (initial)",
   "P_nachher": "Gesamtimpuls nachher",
   "P_vorher": "Gesamtimpuls vorher",
   "R": "Massenausstoß pro Zeit",
   "V": "Volumen",
   "a": "Beschleunigung",
   "a_Ende": "Beschleunigung bei Brennschluss",
   "a_Start": "Beschleunigung beim Start",
   "a_i": "Beschleunigung des i-ten Teilchens",
   "a_s": "Beschleunigung des Schwerpunkts",
   "d": "Abstand Erde–Mond",
   "e": "Eulersche Zahl",
   "g": "Fallbeschleunigung",
   "i": "Nummer des Teilchens",
   "m": "Masse",
   "m_1": "Masse von Körper 1",
   "m_2": "Masse von Körper 2",
   "m_B": "Masse des Medizinballs",
   "m_P": "Masse des Eisläufers",
   "m_i": "Masse des i-ten Teilchens",
   "n": "Anzahl der Teilchen",
   "p": "Impuls",
   "p_i": "Impuls des i-ten Teilchens",
   "r": "Ortsvektor",
   "r_1": "Ort von Körper 1",
   "r_2": "Ort von Körper 2",
   "r_i": "Ort des i-ten Teilchens",
   "r_s": "Ort des Schwerpunkts",
   "t": "Zeit",
   "t_B": "Brenndauer",
   "u": "Geschwindigkeit des ausgestoßenen Gases",
   "v": "Geschwindigkeit",
   "v_1": "Geschwindigkeit von Körper 1",
   "v_1,f": "Geschwindigkeit von Körper 1 nachher",
   "v_2": "Geschwindigkeit von Körper 2",
   "v_2,f": "Geschwindigkeit von Körper 2 nachher",
   "v_B": "Geschwindigkeit des Medizinballs",
   "v_P": "Geschwindigkeit des Eisläufers",
   "v_f": "Endgeschwindigkeit der Rakete",
   "v_i": "Geschwindigkeit des i-ten Teilchens",
   "v_rel": "Ausströmgeschwindigkeit relativ zur Rakete",
   "v_s": "Geschwindigkeit des Schwerpunkts",
   "x": "x-Koordinate",
   "x_B": "Weg des Boots",
   "x_P": "Weg der Person",
   "x_s": "x-Koordinate des Schwerpunkts",
   "y": "y-Koordinate",
   "y_s": "y-Koordinate des Schwerpunkts",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "φ": "Winkel (Polarkoordinate)"
  }
 },
 "induktion": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Phi_M = \\int_A \\vec{B} \\cdot \\mathrm{d}\\vec{A}"
    ],
    "grund": true,
    "html": "<p>Der Fluss $\\Phi_M$ zählt, wie viel Magnetfeld $\\vec{B}$ durch die Fläche $A$ der Schleife tritt.\nEr hängt von der Feldstärke, der Fläche und dem Winkel zwischen beiden ab.</p>",
    "name": "Magnetischer Fluss",
    "tab": "verstehen",
    "titel": "Magnetischer Fluss"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U_\\text{ind} = -N\\dot{\\Phi}_M"
    ],
    "grund": true,
    "html": "<p>Die induzierte Spannung $U_\\text{ind}$ ist umso größer, je schneller sich der Fluss ändert\n(der Punkt steht für die Änderung pro Zeit) und je mehr Windungen $N$ die Spule hat. Das Minuszeichen gibt die Richtung an.</p>",
    "name": "Induktionsgesetz",
    "tab": "verstehen",
    "titel": "Induktionsgesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U_\\text{ind} = -L\\,\\dot{I}"
    ],
    "grund": true,
    "html": "<p>Ändert sich der Strom $I$ in der Spule, entsteht in ihr eine Gegenspannung. Die Induktivität $L$\nmisst, wie träge die Spule gegen solche Änderungen ist.</p>",
    "name": "Selbstinduktion",
    "tab": "verstehen",
    "titel": "Selbstinduktion"
   },
   {
    "abschnitt": "Energie des Magnetfelds",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\operatorname{rot}\\vec{E} = -\\partial_t\\vec{B}",
     "N\\Phi_M = L I",
     "L = \\mu_0 n^2 V",
     "I(t) = \\tfrac{U_0}{R}(1 - \\mathrm{e}^{-t/\\tau})",
     "\\tau = L/R",
     "W = \\tfrac{1}{2}LI^2"
    ],
    "html": "<p>Faraday: $U_\\text{ind} = -N\\dot{\\Phi}_M$, differentiell $\\operatorname{rot}\\vec{E} = -\\partial_t\\vec{B}$.\nDas Minus (Lenz) sorgt dafür, dass der induzierte Strom seiner Ursache entgegenwirkt.\nSelbstinduktion: $N\\Phi_M = L I$, $U_\\text{ind} = -L\\dot{I}$, lange Spule $L = \\mu_0 n^2 V$.\nRL-Kreis: $I(t) = \\tfrac{U_0}{R}(1 - \\mathrm{e}^{-t/\\tau})$ mit $\\tau = L/R$.\nEnergie im Magnetfeld: $W = \\tfrac{1}{2}LI^2$, Dichte $B^2/(2\\mu_0)$.</p>",
    "name": "Energie des Magnetfelds",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche der Schleife oder Spule",
   "B": "magnetische Flussdichte",
   "B′": "Magnetfeld des induzierten Stroms (Gegenfeld)",
   "C": "Kapazität",
   "C_2": "Integrationskonstante",
   "C_3": "Integrationskonstante",
   "C_4": "Integrationskonstante",
   "D": "Länge der Spule",
   "E": "elektrische Feldstärke",
   "E_φ": "Umlauf-Komponente des Wirbelfeldes",
   "F": "Kraft",
   "F_L": "Lorentzkraft",
   "I": "Stromstärke",
   "I_0": "Anfangsstrom beim Ausschalten",
   "I_max": "Endstrom beim Einschalten",
   "L": "Induktivität",
   "N": "Windungszahl",
   "P": "Leistung",
   "R": "Widerstand (beim Wirbelfeld und in Aufgabe 5 auch Radius des Feldgebiets)",
   "S": "Schalter im Stromkreis",
   "U": "Spannung",
   "U_0": "Quellenspannung",
   "U_ind": "Induktionsspannung",
   "V": "Volumen der Spule",
   "W": "Energie im Magnetfeld",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "k": "Abklingrate R/L",
   "l": "Länge des Leiterstabs",
   "n": "Windungen pro Länge",
   "q": "Ladung",
   "r": "Abstand von der Mittelachse",
   "s": "Wegelement entlang der Leiterschleife",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "w": "Energiedichte",
   "x": "Ort des Stabes",
   "y": "Hilfsgröße e^(−t/τ)",
   "Û": "Amplitude (Scheitelwert) der Spannung",
   "Φ": "magnetischer Fluss",
   "Φ_M": "magnetischer Fluss durch eine Fläche",
   "α": "Winkel zwischen Flächennormale und Feld",
   "ε_0": "elektrische Feldkonstante",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "π": "Kreiszahl",
   "τ": "Zeitkonstante L/R",
   "ω": "Kreisfrequenz der Drehung"
  }
 },
 "integralsaetze": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\text{Gauß:} \\quad \\oint_{\\partial V} \\vec F\\cdot\\mathrm{d}\\vec A = \\int_V \\nabla\\cdot\\vec F\\,\\mathrm{d}V",
     "\\text{Stokes:} \\quad \\oint_{\\partial A} \\vec F\\cdot\\mathrm{d}\\vec r = \\int_A (\\nabla\\times\\vec F)\\cdot\\mathrm{d}\\vec A",
     "\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot\\vec j = 0, \\qquad \\oint_{\\partial V} \\vec E\\cdot\\mathrm{d}\\vec A = \\frac{Q_\\text{innen}}{\\varepsilon_0}",
     "\\int_V \\bigl(f\\,\\Delta g - g\\,\\Delta f\\bigr)\\,\\mathrm{d}V = \\oint_{\\partial V} \\bigl(f\\,\\nabla g - g\\,\\nabla f\\bigr)\\cdot\\mathrm{d}\\vec A"
    ],
    "html": "$$ \\text{Gauß:} \\quad \\oint_{\\partial V} \\vec F\\cdot\\mathrm{d}\\vec A = \\int_V \\nabla\\cdot\\vec F\\,\\mathrm{d}V $$\n$$ \\text{Stokes:} \\quad \\oint_{\\partial A} \\vec F\\cdot\\mathrm{d}\\vec r = \\int_A (\\nabla\\times\\vec F)\\cdot\\mathrm{d}\\vec A $$\n$$ \\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot\\vec j = 0, \\qquad \\oint_{\\partial V} \\vec E\\cdot\\mathrm{d}\\vec A = \\frac{Q_\\text{innen}}{\\varepsilon_0} $$\n$$ \\int_V \\bigl(f\\,\\Delta g - g\\,\\Delta f\\bigr)\\,\\mathrm{d}V = \\oint_{\\partial V} \\bigl(f\\,\\nabla g - g\\,\\nabla f\\bigr)\\cdot\\mathrm{d}\\vec A $$",
    "name": "Die Integralsätze",
    "tab": "verstehen",
    "titel": "Die Integralsätze"
   }
  ],
  "symbole": {
   "A": "Fläche bzw. Flächeninhalt",
   "B": "magnetische Flussdichte",
   "C": "geschlossene Kurve",
   "E": "elektrisches Feld",
   "F": "Vektorfeld (z. B. Strömung oder Kraft)",
   "F_x": "x-Komponente des Feldes F",
   "F_y": "y-Komponente des Feldes F",
   "F_z": "z-Komponente des Feldes F",
   "G": "Gravitationskonstante",
   "I": "elektrischer Strom",
   "M_innen": "eingeschlossene Masse",
   "P": "Punkt",
   "P_0": "fester Bezugspunkt",
   "P_1": "Anfangspunkt des Weges",
   "P_2": "Endpunkt des Weges",
   "Q": "elektrische Ladung",
   "Q_innen": "eingeschlossene Ladung",
   "R": "Radius",
   "U": "potentielle Energie (Potential)",
   "V": "Volumen",
   "a": "linke Intervallgrenze",
   "b": "rechte Intervallgrenze",
   "e": "Eulersche Zahl",
   "e_r": "Einheitsvektor vom Ursprung weg",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "e_φ": "Einheitsvektor in Umlaufrichtung um die z-Achse",
   "f": "Funktion bzw. Skalarfeld",
   "f′": "Ableitung von f (Funktion)",
   "g": "zweites Skalarfeld",
   "j": "Stromdichte (Strom pro Fläche)",
   "n": "Normaleneinheitsvektor (senkrecht auf der Fläche)",
   "r": "Ortsvektor; ohne Pfeil: Abstand vom Ursprung",
   "t": "Zeit",
   "u": "Differenz zweier Lösungen",
   "v": "Strömungsgeschwindigkeit",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "ε_0": "elektrische Feldkonstante",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante",
   "π": "Kreiszahl 3,14159…",
   "ρ": "Ladungsdichte",
   "φ": "Azimutwinkel (Winkel um die z-Achse)",
   "ϑ": "Polarwinkel (Kugelkoordinaten)",
   "ϱ": "Abstand von der z-Achse"
  }
 },
 "integration": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_a^b f(x)\\,\\mathrm{d}x"
    ],
    "grund": true,
    "html": "<p>Die Fläche zwischen dem\nGraphen von $f$ und der $x$-Achse von $a$ bis $b$. Oberhalb der\nAchse zählt sie positiv, unterhalb negativ.</p>",
    "name": "Bestimmtes Integral",
    "tab": "verstehen",
    "titel": "Bestimmtes Integral"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_c^x f(s)\\,\\mathrm{d}s = f(x)"
    ],
    "grund": true,
    "html": "<p>Eine Fläche bis $x$ hat als Ableitung\ngenau die Höhe des Graphen an der Stelle $x$.</p>",
    "name": "Hauptsatz",
    "tab": "verstehen",
    "titel": "Hauptsatz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)"
    ],
    "grund": true,
    "html": "<p>Gibt es eine\nFunktion $F$, die nach $x$ abgeleitet $f$ ergibt, so ist die\nFläche die Differenz ihrer Werte an den Grenzen.</p>",
    "name": "Rechnen mit der Stammfunktion",
    "tab": "verstehen",
    "titel": "Rechnen mit der Stammfunktion"
   },
   {
    "abschnitt": "Das Regelintegral",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\int_a^b f(x)\\,\\mathrm{d}x := \\lim_{n\\to\\infty} \\int_a^b \\varphi_n(x)\\,\\mathrm{d}x \\\\ \\text{für Treppenfunktionen } \\varphi_n \\to f \\text{ gleichmäßig.} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\int_a^b f(x)\\,\\mathrm{d}x := \\lim_{n\\to\\infty} \\int_a^b \\varphi_n(x)\\,\\mathrm{d}x \\\\ \\text{für Treppenfunktionen } \\varphi_n \\to f \\text{ gleichmäßig.} \\end{gathered} $$\n<p>Stetige, monotone und stückweise stetige Funktionen auf $[a,b]$\nsind integrierbar.</p>",
    "name": "Regelintegral",
    "tab": "vertiefung",
    "titel": "Regelintegral"
   },
   {
    "abschnitt": "Der Hauptsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "F_c(x) = \\int_c^x f(s)\\,\\mathrm{d}s",
     "\\varphi' = f",
     "\\varphi(x) = \\varphi(c) + \\int_c^x f(s)\\,\\mathrm{d}s"
    ],
    "html": "<p>Sei $f$ stetig auf $I$ und $c \\in I$.</p>\n<p>(a) $F_c(x) = \\int_c^x f(s)\\,\\mathrm{d}s$ ist differenzierbar mit $F_c' = f$.</p>\n<p>(b) Ist $\\varphi$ differenzierbar mit $\\varphi' = f$, so gilt\n$\\varphi(x) = \\varphi(c) + \\int_c^x f(s)\\,\\mathrm{d}s$.</p>",
    "name": "Hauptsatz der Differential- und Integralrechnung",
    "tab": "vertiefung",
    "titel": "Hauptsatz der Differential- und Integralrechnung"
   },
   {
    "abschnitt": "Der Hauptsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "F(x) = x^{3/2}\\sin(1/x)"
    ],
    "html": "<p>Integrierbarkeit und Stammfunktion sind verschiedene Dinge. Die\nVorzeichenfunktion ($-1$ für $x \\lt 0$, $1$ für $x \\ge 0$) ist eine\nTreppenfunktion und damit integrierbar, hat aber keine\nStammfunktion: Ableitungen nehmen jeden Zwischenwert an (Satz von\nDarboux), diese Funktion lässt aber $0$ aus. Umgekehrt ist\n$F(x) = x^{3/2}\\sin(1/x)$ mit $F(0) = 0$ auf $[0,1]$\ndifferenzierbar, aber $F'$ ist bei $0$ unbeschränkt und damit\nnicht sprungstetig. Für stetiges $f$ gibt es immer beides.</p>",
    "name": "Warnung",
    "tab": "vertiefung",
    "titel": "Warnung"
   },
   {
    "abschnitt": "Uneigentliche Integrale",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\int_1^\\infty \\frac{\\mathrm{d}x}{x^s} = \\frac{1}{s-1} \\quad (s \\gt 1), \\\\ \\int_0^1 \\frac{\\mathrm{d}x}{x^s} = \\frac{1}{1-s} \\quad (s \\lt 1). \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\int_1^\\infty \\frac{\\mathrm{d}x}{x^s} = \\frac{1}{s-1} \\quad (s \\gt 1), \\\\ \\int_0^1 \\frac{\\mathrm{d}x}{x^s} = \\frac{1}{1-s} \\quad (s \\lt 1). \\end{gathered} $$\n<p>Für alle anderen $s$ divergieren die beiden Integrale. Die Grenze\nliegt jeweils bei $s = 1$.</p>",
    "name": "Uneigentliche Integrale",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Die Gamma-Funktion",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Gamma(x+1) = x\\,\\Gamma(x), \\qquad \\Gamma(n+1) = n! \\\\ (n \\in \\mathbb{N}_0). \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Gamma(x+1) = x\\,\\Gamma(x), \\qquad \\Gamma(n+1) = n! \\\\ (n \\in \\mathbb{N}_0). \\end{gathered} $$\n<p>Die Gamma-Funktion setzt die Fakultät auf alle positiven reellen\nZahlen fort.</p>",
    "name": "Gamma-Funktion",
    "tab": "vertiefung",
    "titel": "Gamma-Funktion"
   }
  ],
  "symbole": {
   "C": "beliebige Integrationskonstante",
   "E_pot": "potentielle Energie",
   "F": "eine Stammfunktion von f; bei Feder und Arbeit die Kraft",
   "F′": "Ableitung der Stammfunktion F",
   "F′_c": "Ableitung der Stammfunktion F_c",
   "G": "Gravitationskonstante",
   "I": "Intervall, über das integriert wird (bzw. Strom im Beispiel)",
   "I_0": "Anfangsstromstärke",
   "M": "Masse eines Zentralkörpers bzw. Maximum von f im Mittelwertsatz",
   "Q": "elektrische Ladung",
   "T": "Zeitdauer bzw. obere Grenze eines Integrals",
   "W": "Arbeit",
   "a": "untere Grenze des Intervalls",
   "b": "obere Grenze des Intervalls",
   "c": "fester Startpunkt der Flächenfunktion bzw. Zwischenstelle; im Substitutionssatz die linke Grenze",
   "c_j": "Wert der Treppenfunktion auf der j-ten Stufe",
   "d": "rechte Grenze im Substitutionssatz",
   "e": "Eulersche Zahl (als Basis der Exponentialfunktion)",
   "f": "die Funktion, deren Fläche gesucht ist; bei der partiellen Integration der Faktor, dessen Ableitung f′ im Integranden steht",
   "f_n": "n-te Funktion einer Funktionenfolge",
   "f̄": "Mittelwert der Funktion f",
   "f′": "Ableitung von f",
   "f′_n": "Ableitung der n-ten Funktion der Folge",
   "g": "zweite Funktion (Linearität, partielle Integration) bzw. innere Funktion der Substitution",
   "g′": "Ableitung von g",
   "h": "kleine Verschiebung der oberen Grenze im Hauptsatz",
   "j": "Laufindex (Treppenstufen, Summanden der Taylorformel)",
   "k": "Federkonstante",
   "m": "Masse bzw. Minimum von f im Mittelwertsatz",
   "n": "Anzahl der Stufen einer Treppe bzw. eine natürliche Zahl",
   "r": "Abstand vom Zentrum",
   "s": "Dehnung der Feder bzw. Weg; im Hauptsatz die Integrationsvariable; bei x^(−s) ein Exponent",
   "t": "Zeit bzw. Integrationsvariable; bei uneigentlichen Integralen die Grenze, die gegen β oder ∞ läuft",
   "t_0": "Anfangszeitpunkt",
   "t_1": "Anfangszeitpunkt der Bewegung",
   "t_2": "Endzeitpunkt der Bewegung",
   "u": "Hilfsvariable der Substitution bzw. Integrationsvariable; im Cauchy-Kriterium eine Integrationsgrenze",
   "v": "Geschwindigkeit; im Cauchy-Kriterium eine Integrationsgrenze",
   "x": "Variable, zum Beispiel eine Strecke oder eine Zeit; mit Index ein Zerlegungspunkt",
   "x_0": "Entwicklungspunkt bzw. feste Stelle; bei der Zerlegung der linke Randpunkt",
   "α": "Faktor in der Linearität",
   "β": "zweiter Faktor in der Linearität bzw. obere (Problem-)Grenze eines uneigentlichen Integrals",
   "ε": "beliebig kleiner Abstand zwischen Treppe und Kurve",
   "ξ": "eine Stelle im Intervall, deren Funktionswert den Mittelwert ergibt",
   "π": "Kreiszahl",
   "τ": "Zeitkonstante des Abklingens",
   "φ": "Treppenfunktion; im Hauptsatz (b) eine Stammfunktion von f",
   "φ_n": "Treppenfunktion der n-ten Approximation",
   "φ′": "Ableitung der Stammfunktion φ",
   "ω": "Kreisfrequenz"
  }
 },
 "interferenz": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\varphi"
    ],
    "grund": true,
    "html": "<p>Die Intensität $I$ zweier überlagerter Wellen\n(gleich polarisiert) ist nicht einfach die Summe der Einzelintensitäten $I_1$ und $I_2$. Der\ndritte Term hängt vom Phasenunterschied $\\Delta\\varphi$ ab: Im Gleichtakt\n($\\cos\\Delta\\varphi = 1$) wird es heller, im Gegentakt ($\\cos\\Delta\\varphi = -1$)\ndunkler.</p>",
    "name": "Zweistrahlinterferenz",
    "tab": "verstehen",
    "titel": "Zweistrahlinterferenz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta s = 2d\\sqrt{n_2^2 - n_1^2\\sin^2\\vartheta}"
    ],
    "grund": true,
    "html": "<p>Der Umweg des unten reflektierten\nStrahls, mit der Schichtdicke $d$, den Brechzahlen $n_1$ außen und $n_2$ in der Schicht und\ndem Einfallswinkel $\\vartheta$. Wie viele Wellenlängen in diesen Umweg passen, entscheidet\nüber hell oder dunkel. Eine Reflexion am dichteren Stoff dreht zusätzlich den Takt um.</p>",
    "name": "Gangunterschied an der dünnen Schicht",
    "tab": "verstehen",
    "titel": "Gangunterschied an der dünnen Schicht"
   },
   {
    "abschnitt": "Der Interferenzterm",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,(\\hat e_1\\cdot\\hat e_2)\\cos\\Delta\\varphi, \\\\ V = \\frac{I_\\text{max} - I_\\text{min}}{I_\\text{max} + I_\\text{min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}\\,|\\hat e_1\\cdot\\hat e_2| \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,(\\hat e_1\\cdot\\hat e_2)\\cos\\Delta\\varphi, \\\\ V = \\frac{I_\\text{max} - I_\\text{min}}{I_\\text{max} + I_\\text{min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}\\,|\\hat e_1\\cdot\\hat e_2| \\end{gathered} $$</p>",
    "name": "Zweistrahlinterferenz",
    "tab": "vertiefung",
    "titel": "Zweistrahlinterferenz"
   },
   {
    "abschnitt": "Interferenz an dünnen Schichten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\Delta\\varphi &= \\frac{4\\pi d}{\\lambda}\\sqrt{n_2^2 - n_1^2\\sin^2\\vartheta} \\; \\\\ &\\quad +\\; \\begin{cases} \\pi & \\text{genau eine Reflexion} \\\\ & \\text{am dichteren Stoff} \\\\ 0 & \\text{keine oder beide} \\end{cases} \\end{aligned}"
    ],
    "html": "<p>$$ \\begin{aligned} \\Delta\\varphi &= \\frac{4\\pi d}{\\lambda}\\sqrt{n_2^2 - n_1^2\\sin^2\\vartheta} \\; \\\\ &\\quad +\\; \\begin{cases} \\pi & \\text{genau eine Reflexion} \\\\ & \\text{am dichteren Stoff} \\\\ 0 & \\text{keine oder beide} \\end{cases} \\end{aligned} $$\nVerstärkung bei $\\Delta\\varphi = 2\\pi m$, Auslöschung bei $\\Delta\\varphi = (2m + 1)\\pi$.</p>",
    "name": "Dünne Schicht",
    "tab": "vertiefung",
    "titel": "Dünne Schicht"
   },
   {
    "abschnitt": "Vielstrahlinterferenz und Fabry-Pérot",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{I_r}{I_e} = \\frac{F\\sin^2(\\delta/2)}{1 + F\\sin^2(\\delta/2)}, \\\\ \\frac{I_t}{I_e} = \\frac{1}{1 + F\\sin^2(\\delta/2)}, \\qquad F = \\frac{4R}{(1 - R)^2} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\frac{I_r}{I_e} = \\frac{F\\sin^2(\\delta/2)}{1 + F\\sin^2(\\delta/2)}, \\\\ \\frac{I_t}{I_e} = \\frac{1}{1 + F\\sin^2(\\delta/2)}, \\qquad F = \\frac{4R}{(1 - R)^2} \\end{gathered} $$\nEs gilt $I_r + I_t = I_e$. Bei $\\delta = 2\\pi m$ geht alles Licht hindurch.</p>",
    "name": "Airy-Formeln (ohne Absorption)",
    "tab": "vertiefung",
    "titel": "Airy-Formeln (ohne Absorption)"
   },
   {
    "abschnitt": "Vielstrahlinterferenz und Fabry-Pérot",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Delta\\nu_\\text{FSR} = \\frac{c}{2n_2 d}, \\qquad \\delta\\nu \\approx \\frac{c}{2\\pi n_2 d}\\,\\frac{1 - R}{\\sqrt R}, \\\\ \\mathcal F = \\frac{\\Delta\\nu_\\text{FSR}}{\\delta\\nu} = \\frac{\\pi}{2\\arcsin\\!\\left(\\frac{1 - R}{2\\sqrt R}\\right)} \\approx \\frac{\\pi\\sqrt R}{1 - R} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\Delta\\nu_\\text{FSR} = \\frac{c}{2n_2 d}, \\qquad \\delta\\nu \\approx \\frac{c}{2\\pi n_2 d}\\,\\frac{1 - R}{\\sqrt R}, \\\\ \\mathcal F = \\frac{\\Delta\\nu_\\text{FSR}}{\\delta\\nu} = \\frac{\\pi}{2\\arcsin\\!\\left(\\frac{1 - R}{2\\sqrt R}\\right)} \\approx \\frac{\\pi\\sqrt R}{1 - R} \\end{gathered} $$</p>",
    "name": "Fabry-Pérot bei senkrechtem Einfall",
    "tab": "vertiefung",
    "titel": "Fabry-Pérot bei senkrechtem Einfall"
   },
   {
    "abschnitt": "Vielstrahlinterferenz und Fabry-Pérot",
    "art": "",
    "aus_text": true,
    "formeln": [
     "r_m = \\sqrt{mR\\lambda}",
     "d = \\lambda/(4n_2)",
     "n_2 = \\sqrt{n_1 n_3}",
     "I_D = I_e\\cos^2(k\\Delta l)",
     "F = 4R/(1 - R)^2",
     "\\approx \\pi\\sqrt R/(1 - R)"
    ],
    "html": "<p>$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\varphi$ für gleich polarisierte Wellen. Zwei ebene\nWellen: Streifenabstand $\\lambda/(2\\sin(\\alpha/2))$. Dünne Schicht:\n$\\Delta s = 2d\\sqrt{n_2^2 - n_1^2\\sin^2\\vartheta}$, plus $\\pi$ bei genau einer Reflexion am dichteren\nStoff. Newtonsche Ringe $r_m = \\sqrt{mR\\lambda}$. Entspiegelung: $d = \\lambda/(4n_2)$,\n$n_2 = \\sqrt{n_1 n_3}$. Michelson: $I_D = I_e\\cos^2(k\\Delta l)$. Fabry-Pérot: Airy-Formeln mit\n$F = 4R/(1 - R)^2$, freier Spektralbereich $c/(2n_2d)$, Finesse $\\approx \\pi\\sqrt R/(1 - R)$.</p>",
    "name": "Vielstrahlinterferenz und Fabry-Pérot",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "E": "elektrisches Feld (komplexe Amplitude)",
   "E_1": "Feld der ersten Teilwelle",
   "E_2": "Feld der zweiten Teilwelle",
   "E_e": "Feld der einfallenden Welle",
   "E_r": "Feld der insgesamt reflektierten Welle",
   "F": "Finesse-Koeffizient 4R/(1 − R)²",
   "I": "Intensität",
   "I_1": "Intensität der ersten Teilwelle",
   "I_2": "Intensität der zweiten Teilwelle",
   "I_D": "Intensität am Detektor",
   "I_e": "einfallende Intensität",
   "I_max": "größte Intensität im Streifenmuster",
   "I_min": "kleinste Intensität im Streifenmuster",
   "I_r": "reflektierte Intensität",
   "I_t": "durchgelassene Intensität",
   "N": "Zahl der gezählten Maxima",
   "R": "Reflexionsgrad einer Fläche (bei den Newtonschen Ringen: Krümmungsradius der Linse)",
   "V": "Visibilität (Kontrast) des Streifenmusters",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "Dicke der Schicht bzw. Abstand der Spiegel",
   "e": "Eulersche Zahl",
   "e_1": "Polarisationsrichtung der ersten Welle (Einheitsvektor)",
   "e_2": "Polarisationsrichtung der zweiten Welle (Einheitsvektor)",
   "i": "imaginäre Einheit",
   "k": "Wellenvektor bzw. Wellenzahl 2π/λ",
   "l": "Armlänge des Interferometers",
   "m": "Ordnung, ganze Zahl",
   "n": "Brechzahl",
   "n_1": "Brechzahl über der Schicht",
   "n_2": "Brechzahl der Schicht",
   "n_3": "Brechzahl unter der Schicht",
   "r": "Ortsvektor; bei Grenzflächen Amplituden-Reflexionskoeffizient (r′: von der anderen Seite)",
   "r_m": "Radius des m-ten dunklen Newtonschen Rings",
   "s": "optischer Wegunterschied",
   "t": "Zeit; bei Grenzflächen Amplituden-Transmissionskoeffizient (t′: von der anderen Seite)",
   "x": "Ort quer zu den Streifen",
   "z": "Verschiebeweg des Spiegels",
   "α": "Winkel zwischen den Ausbreitungsrichtungen zweier Wellen",
   "β": "Brechungswinkel in der Schicht",
   "γ": "Keilwinkel zwischen zwei Glasplatten",
   "δ": "Phasenverschiebung bei einem vollen Umlauf in der Platte; in δν und δλ: Halbwertsbreite einer Durchlasslinie",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge im Vakuum",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "φ": "Phase",
   "ϑ": "Einfallswinkel"
  }
 },
 "ising": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H = -J\\sum_{\\langle i,j \\rangle} s_i s_j"
    ],
    "grund": true,
    "html": "<p>Summiert wird über alle Paare benachbarter Plätze. Jeder Spin $s_i$\nist $+1$ (oben) oder $-1$ (unten). Stehen zwei Nachbarn gleich, senkt das die Energie um die Kopplung $J$.</p>",
    "name": "Energie im Ising-Modell",
    "tab": "verstehen",
    "titel": "Energie im Ising-Modell"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "k_\\mathrm{B}T_c = \\frac{2J}{\\ln\\left(1 + \\sqrt2\\right)} \\approx 2{,}269\\,J"
    ],
    "grund": true,
    "html": "<p>Unterhalb von $T_c$ sind die Spins geordnet, oberhalb\nnicht. Die Temperatur hängt nur von der Kopplung $J$ ab.</p>",
    "name": "Kritische Temperatur auf dem ebenen Gitter",
    "tab": "verstehen",
    "titel": "Kritische Temperatur auf dem ebenen Gitter"
   },
   {
    "abschnitt": "Die Ising-Kette im Querfeld",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\chi = \\beta N(\\langle m^2\\rangle - \\langle m\\rangle^2)",
     "c = k_\\mathrm{B}\\beta^2N(\\langle e^2\\rangle - \\langle e\\rangle^2)",
     "\\gamma = 7/4",
     "\\alpha = 0",
     "|m| \\propto (T_c - T)^{1/8}",
     "P(x)W(x\\to x') = P(x')W(x'\\to x)",
     "\\Delta E = 2Js_i\\sum s_j",
     "z \\approx 2{,}17",
     "P_\\text{add} = 1 - \\mathrm{e}^{-2\\beta J}",
     "z \\approx 0{,}25",
     "n_\\text{eff} = n/(2\\tau_\\text{int})",
     "\\chi_\\text{max} \\propto L^{7/4}",
     "H = -J\\sum\\sigma^z_j\\sigma^z_{j+1} - h\\sum\\sigma^x_j",
     "\\varepsilon_k = 2\\sqrt{h^2 + J^2 - 2hJ\\cos k}",
     "J = 4t^2/U",
     "H = J\\,\\vec S_1\\cdot\\vec S_2"
    ],
    "html": "<p>Klassisches Modell: $H = -J\\sum_{\\langle i,j\\rangle}s_is_j$,\n$\\chi = \\beta N(\\langle m^2\\rangle - \\langle m\\rangle^2)$,\n$c = k_\\mathrm{B}\\beta^2N(\\langle e^2\\rangle - \\langle e\\rangle^2)$.\nIn zwei Dimensionen $k_\\mathrm{B}T_c = 2J/\\ln(1+\\sqrt2) \\approx 2{,}269\\,J$,\n$\\nu = 1$, $\\gamma = 7/4$, $\\alpha = 0$, $|m| \\propto (T_c - T)^{1/8}$.</p>\n<p>Monte Carlo: detaillierte Bilanz\n$P(x)W(x\\to x') = P(x')W(x'\\to x)$. Metropolis nimmt mit\n$\\min(1, \\mathrm{e}^{-\\beta\\Delta E})$ an, $\\Delta E = 2Js_i\\sum s_j$,\n$z \\approx 2{,}17$. Wolff: $P_\\text{add} = 1 - \\mathrm{e}^{-2\\beta J}$,\n$z \\approx 0{,}25$. Fehler: $n_\\text{eff} = n/(2\\tau_\\text{int})$,\nJackknife für abgeleitete Größen. Endliche Gitter:\n$\\chi_\\text{max} \\propto L^{7/4}$.</p>\n<p>Quantenkette: $H = -J\\sum\\sigma^z_j\\sigma^z_{j+1} - h\\sum\\sigma^x_j$,\n$\\varepsilon_k = 2\\sqrt{h^2 + J^2 - 2hJ\\cos k}$, Lücke $2|h - J|$,\nQuantenphasenübergang bei $h = J$. Superaustausch aus dem\nHubbard-Modell: $J = 4t^2/U$ für $H = J\\,\\vec S_1\\cdot\\vec S_2$.</p>",
    "name": "Die Ising-Kette im Querfeld",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Messgröße",
   "A_k": "k-ter Messwert",
   "B_k": "Vorfaktor der Paarterme, 2J sin k",
   "E": "Energie einer Konfiguration",
   "E_0": "Grundzustandsenergie der Kette",
   "H": "Hamilton-Funktion bzw. Hamilton-Operator",
   "J": "Kopplungsstärke zwischen Nachbarn",
   "L": "Kantenlänge des Gitters in Gitterplätzen",
   "M": "Gesamtmagnetisierung, Summe aller Spins",
   "N": "Zahl der Spins bzw. Gitterplätze",
   "P": "Wahrscheinlichkeit einer Konfiguration",
   "P_add": "Wahrscheinlichkeit, einen gleich gerichteten Nachbarn in den Cluster aufzunehmen",
   "S": "Spinoperator (Spin 1/2)",
   "T": "absolute Temperatur",
   "T_c": "kritische Temperatur (Curie-Temperatur)",
   "U": "Abstoßung zweier Elektronen auf demselben Platz",
   "W": "Übergangswahrscheinlichkeit der Markov-Kette",
   "Z": "Zustandssumme",
   "a": "Zahl der gleich gerichteten Randnachbarn des Clusters",
   "b": "Zahl der entgegengesetzt gerichteten Randnachbarn des Clusters",
   "c": "Wärmekapazität pro Spin",
   "d": "Raumdimension des Gitters",
   "e": "Eulersche Zahl",
   "f": "Vergrößerungsfaktor der Kantenlänge",
   "h": "Querfeld (transversales Magnetfeld in Energieeinheiten)",
   "i": "Nummer des Gitterplatzes",
   "j": "Nummer des Gitterplatzes",
   "k": "Wellenzahl (in Einheiten der inversen Gitterkonstante)",
   "k_B": "Boltzmann-Konstante",
   "m": "Magnetisierung pro Spin",
   "n": "Zahl der Messwerte",
   "p": "Annahmewahrscheinlichkeit",
   "s": "Stichproben-Standardabweichung",
   "s_i": "Spin am Gitterplatz i (+1 oder −1)",
   "s_j": "Spin am Gitterplatz j, meist ein Nachbar von i",
   "t": "Hüpfamplitude zwischen benachbarten Plätzen",
   "u_k": "Koeffizient der Bogoliubov-Transformation",
   "v_k": "Koeffizient der Bogoliubov-Transformation",
   "x": "Konfiguration (Stellung aller Spins)",
   "x′": "neue Konfiguration nach dem Schritt",
   "y": "Koordinatenachse",
   "z": "dynamischer Exponent des Algorithmus",
   "α": "kritischer Exponent der Wärmekapazität",
   "β": "inverse Temperatur 1/(k_B T)",
   "γ": "kritischer Exponent der Suszeptibilität",
   "ε": "Anregungsenergie eines Quasiteilchens (Index: Wellenzahl)",
   "ε_k": "Anregungsenergie eines Quasiteilchens mit Wellenzahl k",
   "η_k": "Vernichter eines Quasiteilchens (Bogoliubov)",
   "θ": "aus Mittelwerten berechnete Größe",
   "θ_k": "Jackknife-Wert ohne den k-ten Messwert bzw. Block",
   "ν": "kritischer Exponent der Korrelationslänge",
   "ξ": "Korrelationslänge",
   "π": "Kreiszahl",
   "ρ": "normierte Autokorrelationsfunktion",
   "σ": "Standardabweichung bzw. Pauli-Matrix (Spinkomponente mit Eigenwerten ±1)",
   "σ_A": "Standardabweichung der Messwerte",
   "σ_i": "Pauli-Matrix am Platz i",
   "σ_j": "Pauli-Matrix am Platz j",
   "σ_m": "Standardabweichung der Magnetisierung",
   "σ_θ": "Fehler der Größe θ",
   "τ": "Autokorrelationszeit in Sweeps",
   "τ_int": "integrierte Autokorrelationszeit",
   "χ": "magnetische Suszeptibilität pro Spin",
   "ϑ": "Kippwinkel der Spins gegen die z-Richtung"
  }
 },
 "jordan": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(A - \\lambda E)\\,w = v, \\qquad (A - \\lambda E)\\,v = 0"
    ],
    "grund": true,
    "html": "<p>Ein\nSchritt mit $A - \\lambda E$ führt vom Hauptvektor $w$ zum\nEigenvektor $v$, der nächste auf null.</p>",
    "name": "Kette aus Hauptvektor und Eigenvektor",
    "tab": "verstehen",
    "titel": "Kette aus Hauptvektor und Eigenvektor"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "J = \\begin{pmatrix} \\lambda & 1 & & \\\\ & \\lambda & \\ddots & \\\\ & & \\ddots & 1 \\\\ & & & \\lambda \\end{pmatrix}"
    ],
    "grund": true,
    "html": "<p>So sieht die Matrix in der Basis\neiner Kette aus: der Eigenwert auf der Diagonale, Einsen direkt\ndarüber, sonst Nullen.</p>",
    "name": "Jordan-Block",
    "tab": "verstehen",
    "titel": "Jordan-Block"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "S^{-1} A S = \\begin{pmatrix} J_1 & & \\\\ & \\ddots & \\\\ & & J_m \\end{pmatrix}"
    ],
    "grund": true,
    "html": "<p>In den Spalten von $S$\nstehen die Ketten aus Eigen- und Hauptvektoren; die Matrix\nzerfällt in Jordan-Blöcke.</p>",
    "name": "Jordansche Normalform",
    "tab": "verstehen",
    "titel": "Jordansche Normalform"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\exp\\left[\\begin{pmatrix} \\lambda & 1 \\\\ 0 & \\lambda \\end{pmatrix} t\\right] = \\mathrm e^{\\lambda t} \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}"
    ],
    "grund": true,
    "html": "<p>Neben der\nExponentialfunktion steht ein Faktor $t$; bei längeren Ketten\nkommen $t^2$, $t^3$ und so weiter hinzu.</p>",
    "name": "Exponential eines Jordan-Blocks",
    "tab": "verstehen",
    "titel": "Exponential eines Jordan-Blocks"
   },
   {
    "abschnitt": "Warum wächst da etwas mit der Zeit?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\dot x = Ax"
    ],
    "html": "<ul>\n<li>Hat eine Matrix zu wenige Eigenvektoren, ergänzt man sie zu\nKetten aus Hauptvektoren: $A - \\lambda E$ führt jeden Vektor der\nKette zu seinem Vorgänger.</li>\n<li>In einer Basis aus Ketten besteht jede komplexe Matrix aus\nJordan-Blöcken, eindeutig bis auf die Reihenfolge.</li>\n<li>Ein Block der Länge $k$ bringt in Lösungen von\n$\\dot x = Ax$ die Faktoren $t, \\dots, t^{k-1}$ vor\n$\\mathrm e^{\\lambda t}$.</li>\n<li>Jordan-Blöcke entstehen, wenn Eigenwerte und Eigenrichtungen\nzusammenfallen, in der Physik bei genau eingestellten\nParametern.</li>\n</ul>",
    "name": "Warum wächst da etwas mit der Zeit?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Nilpotente Abbildungen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$F$ heißt <strong>nilpotent</strong>, wenn $F^k = 0$ für ein\n$k \\ge 1$.</p>",
    "name": "Nilpotente Abbildungen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Haupträume",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "H_i = \\operatorname{Ker}(F - \\lambda_i\\,\\mathrm{id})^{r_i} ."
    ],
    "html": "<p>Der <strong>Hauptraum</strong> (verallgemeinerte Eigenraum) zu\n$\\lambda_i$ ist\n$$ H_i = \\operatorname{Ker}(F - \\lambda_i\\,\\mathrm{id})^{r_i} . $$\nEs gilt $V = H_1 \\oplus \\dots \\oplus H_m$, jedes $H_i$ ist\n$F$-invariant, $\\dim H_i = r_i$, und auf $H_i$ ist\n$F - \\lambda_i\\,\\mathrm{id}$ nilpotent.</p>",
    "name": "Hauptraumzerlegung",
    "tab": "vertiefung",
    "titel": "Definition und Satz (Hauptraumzerlegung)"
   },
   {
    "abschnitt": "Haupträume",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} F = G + H, \\qquad G H = H G, \\\\ G \\text{ diagonalisierbar}, \\qquad H \\text{ nilpotent} . \\end{gathered}"
    ],
    "html": "<p>Zerfällt $p_F$ in Linearfaktoren, so gibt es genau ein Paar\n$G, H \\in \\operatorname{End}(V)$ mit\n$$ \\begin{gathered} F = G + H, \\qquad G H = H G, \\\\ G \\text{ diagonalisierbar}, \\qquad H \\text{ nilpotent} . \\end{gathered} $$\nEs ist $G = \\lambda_1 P_1 + \\dots + \\lambda_m P_m$ und\n$H = F - G$.</p>",
    "name": "Jordan-Chevalley-Zerlegung",
    "tab": "vertiefung",
    "titel": "Satz (Jordan-Chevalley-Zerlegung)"
   },
   {
    "abschnitt": "Ketten und ihre Längen",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "v_1 = G^{k-1}a, \\quad v_2 = G^{k-2}a, \\quad \\dots, \\quad v_k = a"
    ],
    "html": "<p>Für $a \\in V$ heißt\n$\\operatorname{span}(a, G a, G^2 a, \\dots)$ der von $a$ erzeugte\n<strong>zyklische Unterraum</strong>. Ist $G^{k}a = 0$, aber\n$G^{k-1}a \\ne 0$, so sind\n$$ v_1 = G^{k-1}a, \\quad v_2 = G^{k-2}a, \\quad \\dots, \\quad v_k = a $$\nlinear unabhängig, und $G$ hat in dieser Basis die Matrix $N_k$.\nJeder Raum mit nilpotentem $G$ ist eine direkte Summe solcher\nzyklischen Unterräume, und die Anzahl und die Längen der Ketten\nsind eindeutig.</p>",
    "name": "Ketten",
    "tab": "vertiefung",
    "titel": "Definition und Satz (Ketten)"
   },
   {
    "abschnitt": "Ketten und ihre Längen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} b_k = {} & \\dim \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id})^k \\\\ & - \\dim \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id})^{k-1} , \\end{aligned}"
    ],
    "html": "<p>Die Anzahl $b_k$ der Jordan-Blöcke zum Eigenwert $\\lambda$ mit\nLänge mindestens $k$ ist\n$$ \\begin{aligned} b_k = {} & \\dim \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id})^k \\\\ & - \\dim \\operatorname{Ker}(F - \\lambda\\,\\mathrm{id})^{k-1} , \\end{aligned} $$\ndie Anzahl der Blöcke mit Länge genau $k$ ist $b_k - b_{k+1}$.\nInsbesondere ist die Zahl aller Blöcke zu $\\lambda$ die\ngeometrische Vielfachheit $b_1 = \\dim \\operatorname{Eig}(F, \\lambda)$.</p>",
    "name": "Blöcke abzählen",
    "tab": "vertiefung",
    "titel": "Satz (Blöcke abzählen)"
   },
   {
    "abschnitt": "Der Satz über die Normalform",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\begin{pmatrix} J_1 & & \\\\ & \\ddots & \\\\ & & J_k \\end{pmatrix}, \\\\ J_j = \\begin{pmatrix} \\mu_j & 1 & & \\\\ & \\mu_j & \\ddots & \\\\ & & \\ddots & 1 \\\\ & & & \\mu_j \\end{pmatrix} \\end{gathered}"
    ],
    "html": "<p>Zerfällt $p_F$ in Linearfaktoren, so gibt es eine Basis von $V$,\nin der $F$ die Matrix\n$$ \\begin{gathered} \\begin{pmatrix} J_1 & & \\\\ & \\ddots & \\\\ & & J_k \\end{pmatrix}, \\\\ J_j = \\begin{pmatrix} \\mu_j & 1 & & \\\\ & \\mu_j & \\ddots & \\\\ & & \\ddots & 1 \\\\ & & & \\mu_j \\end{pmatrix} \\end{gathered} $$\nhat, mit Eigenwerten $\\mu_j \\in \\{\\lambda_1, \\dots, \\lambda_m\\}$.\nDie Blöcke sind bis auf die Reihenfolge eindeutig bestimmt. In\nMatrixform: Zu jedem $A \\in \\mathbb C^{n \\times n}$ gibt es ein\ninvertierbares $S$, sodass $S^{-1}AS$ diese Gestalt hat.</p>",
    "name": "Jordansche Normalform",
    "tab": "vertiefung",
    "titel": "Satz (Jordansche Normalform)"
   },
   {
    "abschnitt": "Potenzen und Exponential eines Jordan-Blocks",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "J^n = \\sum_{j=0}^{k-1} \\binom{n}{j} \\lambda^{n-j} N_k^j, \\qquad \\mathrm e^{Jt} = \\mathrm e^{\\lambda t} \\sum_{j=0}^{k-1} \\frac{t^j}{j!}\\, N_k^j .",
     "\\mathrm e^{Jt} = \\mathrm e^{\\lambda t} \\begin{pmatrix} 1 & t & t^2/2 \\\\ 0 & 1 & t \\\\ 0 & 0 & 1 \\end{pmatrix} ."
    ],
    "html": "<p>Für $J = \\lambda E_k + N_k$ gilt\n$$ J^n = \\sum_{j=0}^{k-1} \\binom{n}{j} \\lambda^{n-j} N_k^j, \\qquad \\mathrm e^{Jt} = \\mathrm e^{\\lambda t} \\sum_{j=0}^{k-1} \\frac{t^j}{j!}\\, N_k^j . $$\nAusgeschrieben für $k = 3$:\n$$ \\mathrm e^{Jt} = \\mathrm e^{\\lambda t} \\begin{pmatrix} 1 & t & t^2/2 \\\\ 0 & 1 & t \\\\ 0 & 0 & 1 \\end{pmatrix} . $$</p>",
    "name": "Funktionen eines Jordan-Blocks",
    "tab": "vertiefung",
    "titel": "Satz (Funktionen eines Jordan-Blocks)"
   },
   {
    "abschnitt": "Potenzen und Exponential eines Jordan-Blocks",
    "art": "Folgerung",
    "aus_text": true,
    "formeln": [
     "\\dot x = Ax",
     "\\operatorname{Re}\\lambda = 0"
    ],
    "html": "<p>Alle Lösungen von $\\dot x = Ax$ bleiben genau dann beschränkt,\nwenn alle Eigenwerte $\\operatorname{Re}\\lambda \\le 0$ haben und\ndie Eigenwerte mit $\\operatorname{Re}\\lambda = 0$ nur Blöcke der\nLänge $1$ haben. Alle Lösungen gehen genau dann gegen null, wenn\nalle $\\operatorname{Re}\\lambda \\lt 0$.</p>",
    "name": "Stabilität",
    "tab": "vertiefung",
    "titel": "Folgerung (Stabilität)"
   }
  ],
  "symbole": {
   "A": "quadratische Matrix",
   "C": "reeller 2×2-Block eines komplexen Eigenwertpaars",
   "E": "Einheitsmatrix",
   "E_2": "2×2-Einheitsmatrix",
   "E_k": "k×k-Einheitsmatrix",
   "F": "lineare Abbildung V → V (Endomorphismus)",
   "G": "diagonalisierbarer Teil bzw. nilpotente Abbildung auf einem Hauptraum",
   "H": "nilpotenter Teil der Jordan-Zerlegung",
   "H_1": "erster Hauptraum",
   "H_i": "i-ter Hauptraum",
   "H_m": "letzter Hauptraum",
   "J": "Jordan-Block bzw. Jordanform",
   "J_1": "erster Jordan-Block",
   "J_k": "k-ter Jordan-Block",
   "J_m": "m-ter Jordan-Block",
   "J_ε": "gestörter Jordan-Block",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "M_F": "Minimalpolynom von F",
   "N": "nilpotente Matrix (Verschiebematrix)",
   "N_k": "k×k-Verschiebematrix",
   "P_1": "Projektion auf den ersten Hauptraum",
   "P_i": "Projektion auf den i-ten Hauptraum",
   "P_j": "Projektion auf den j-ten Hauptraum",
   "P_m": "Projektion auf den letzten Hauptraum",
   "S": "Matrix aus Haupt- und Eigenvektoren (Basiswechsel)",
   "V": "Vektorraum",
   "a": "Startvektor einer Kette",
   "a_1": "erstes Polynom aus der Bézout-Gleichung",
   "a_i": "Polynom aus der Bézout-Gleichung",
   "a_m": "letztes Polynom aus der Bézout-Gleichung",
   "b_1": "Anzahl aller Jordan-Blöcke zu λ",
   "b_k": "Anzahl der Jordan-Blöcke der Länge mindestens k",
   "b_k+1": "Anzahl der Jordan-Blöcke der Länge mindestens k + 1",
   "c_0": "Koeffizient",
   "c_1": "Konstante bzw. Koeffizient",
   "c_2": "Konstante bzw. Koeffizient",
   "c_k": "Koeffizient",
   "d": "Länge des größten Jordan-Blocks",
   "d_i": "Länge des größten Jordan-Blocks zu λᵢ",
   "e": "Eulersche Zahl",
   "e_1": "erster Standardbasisvektor",
   "e_j": "j-ter Standardbasisvektor",
   "e_j−1": "(j−1)-ter Standardbasisvektor",
   "i": "Index bzw. imaginäre Einheit",
   "j": "Index bzw. Exponent",
   "k": "Länge eines Blocks bzw. Exponent",
   "n": "Größe der Matrix (Dimension)",
   "p_A": "charakteristisches Polynom von A",
   "p_F": "charakteristisches Polynom von F",
   "q_1": "Produkt der Linearfaktoren-Potenzen ohne die zu λ₁",
   "q_i": "Produkt der übrigen Linearfaktoren-Potenzen",
   "q_j": "Produkt der Linearfaktoren-Potenzen ohne die zu λⱼ",
   "q_m": "Produkt der Linearfaktoren-Potenzen ohne die zu λₘ",
   "r_i": "algebraische Vielfachheit von λᵢ",
   "t": "Zeit bzw. Unbestimmte des Polynoms",
   "v": "Eigenvektor",
   "v_1": "Eigenvektor (Anfang der Kette)",
   "v_2": "Hauptvektor bzw. zweiter Eigenvektor",
   "v_j": "j-ter Vektor der Kette",
   "v_j−1": "(j−1)-ter Vektor der Kette",
   "v_k": "letzter Vektor der Kette",
   "w": "Hauptvektor",
   "x": "Vektor (Zustand des Systems)",
   "x_0": "Anfangszustand",
   "α": "Realteil eines komplexen Eigenwerts",
   "β": "Imaginärteil eines komplexen Eigenwerts",
   "γ": "Abklingkonstante",
   "δ": "relative Abweichung von der Grenzdämpfung",
   "ε": "kleine Störung",
   "λ": "Eigenwert",
   "λ_1": "erster Eigenwert",
   "λ_i": "i-ter Eigenwert",
   "λ_m": "m-ter Eigenwert",
   "μ": "Eigenwert",
   "π": "Kreiszahl",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung"
  }
 },
 "kepler": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\varepsilon = \\frac{\\sqrt{a^2 - b^2}}{a}, \\qquad 0 \\le \\varepsilon \\lt 1"
    ],
    "grund": true,
    "html": "<p>Die Zahl $\\varepsilon$ misst, wie gestaucht eine Ellipse ist. $a$ und $b$ sind ihre halbe Länge und halbe Breite (große und kleine Halbachse). Für einen Kreis ist $\\varepsilon = 0$, je näher an 1, desto länglicher die Bahn.</p>",
    "name": "Exzentrizität",
    "tab": "verstehen",
    "titel": "Exzentrizität"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "r_\\text{P}\\,v_\\text{P} = r_\\text{A}\\,v_\\text{A}"
    ],
    "grund": true,
    "html": "<p>Abstand mal Geschwindigkeit ist im sonnennächsten Punkt (Perihel, Index P) genauso groß wie im sonnenfernsten (Aphel, Index A). Ist der Abstand halb so groß, ist der Planet doppelt so schnell.</p>",
    "name": "Flächensatz an den Bahnenden",
    "tab": "verstehen",
    "titel": "Flächensatz an den Bahnenden"
   },
   {
    "abschnitt": "Drittes Gesetz: Umlaufzeiten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3} \\qquad\\text{bzw.}\\qquad \\frac{T_i^2}{a_i^3} = \\frac{4\\pi^2}{G M_\\odot}"
    ],
    "html": "$$ \\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3} \\qquad\\text{bzw.}\\qquad \\frac{T_i^2}{a_i^3} = \\frac{4\\pi^2}{G M_\\odot} $$\n<p>Misst du $T$ in Jahren und $a$ in AE, ist $T^2/a^3 = 1$ für alle Planeten.</p>",
    "name": "Drittes Keplersches Gesetz",
    "tab": "vertiefung",
    "titel": "Drittes Keplersches Gesetz"
   },
   {
    "abschnitt": "Energie und große Halbachse",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v^2 = G M \\left(\\frac{2}{r} - \\frac{1}{a}\\right)"
    ],
    "html": "$$ v^2 = G M \\left(\\frac{2}{r} - \\frac{1}{a}\\right) $$\n<p>Für den Kreis ($r = a$) ergibt sie $v^2 = G M/r$, für die Parabel\n($a \\to \\infty$) die Fluchtgeschwindigkeit $v^2 = 2 G M/r$.</p>",
    "name": "Vis-viva-Gleichung",
    "tab": "vertiefung",
    "titel": "Vis-viva-Gleichung"
   }
  ],
  "symbole": {
   "A": "vom Fahrstrahl überstrichene Fläche",
   "D": "Drehmoment",
   "E": "Gesamtenergie",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "F": "Kraft",
   "G": "Gravitationskonstante",
   "L": "Drehimpuls",
   "M": "Masse des Zentralkörpers",
   "M_E": "Erdmasse",
   "M_J": "Jupitermasse",
   "M_⊙": "Sonnenmasse",
   "R_E": "Erdradius",
   "T": "Umlaufdauer",
   "T_1": "Umlaufdauer von Planet 1",
   "T_2": "Umlaufdauer von Planet 2",
   "T_i": "Umlaufdauer des i-ten Planeten",
   "U_eff": "effektives Potential",
   "U_eff,min": "Minimum des effektiven Potentials",
   "a": "große Halbachse der Ellipse",
   "a_1": "große Halbachse von Planet 1",
   "a_2": "große Halbachse von Planet 2",
   "a_i": "große Halbachse des i-ten Planeten",
   "b": "kleine Halbachse der Ellipse",
   "m": "Masse des Planeten",
   "p": "Bahnparameter",
   "r": "Abstand vom Zentralkörper zum Planeten (mit Pfeil: Ortsvektor)",
   "r_A": "Abstand im Aphel (sonnenfernster Punkt)",
   "r_P": "Abstand im Perihel (sonnennächster Punkt)",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_0": "Startgeschwindigkeit an der Erdoberfläche",
   "v_1": "Geschwindigkeitsänderung beim ersten Triebwerksschub (Δv₁)",
   "v_2": "Geschwindigkeitsänderung beim zweiten Triebwerksschub (Δv₂)",
   "v_A": "Geschwindigkeit im Aphel",
   "v_E": "Bahngeschwindigkeit der Erde",
   "v_Mars": "Bahngeschwindigkeit des Mars",
   "v_P": "Geschwindigkeit im Perihel",
   "v_r": "radiale Geschwindigkeitskomponente",
   "v_φ": "Geschwindigkeitskomponente senkrecht zum Ortsvektor",
   "v_∞": "Restgeschwindigkeit weit weg von der Erde",
   "ε": "numerische Exzentrizität",
   "π": "Kreiszahl π ≈ 3,14159",
   "φ": "Polarwinkel",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "kernaufbau": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A = Z + N, \\qquad {}^{A}_{Z}\\mathrm{X} \\quad \\text{z.\\,B.} \\quad {}^{14}_{\\phantom{1}6}\\mathrm{C}"
    ],
    "grund": true,
    "html": "<p>$Z$ Protonen und $N$ Neutronen ergeben $A$ Nukleonen. Kohlenstoff-14 hat sechs Protonen\nund acht Neutronen.</p>",
    "name": "Massenzahl und Kernsymbol",
    "tab": "verstehen",
    "titel": "Massenzahl und Kernsymbol"
   },
   {
    "abschnitt": "Rutherford-Streuung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{\\mathrm{d}\\sigma}{\\mathrm{d}\\Omega} = \\left(\\frac{zZe^2}{4\\pi\\varepsilon_0\\cdot 4E}\\right)^2\\frac{1}{\\sin^4(\\theta/2)}, \\\\ b = a_0\\cot\\frac\\theta2, \\qquad r_\\text{min} = a_0\\left(1 + \\frac{1}{\\sin(\\theta/2)}\\right) \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\frac{\\mathrm{d}\\sigma}{\\mathrm{d}\\Omega} = \\left(\\frac{zZe^2}{4\\pi\\varepsilon_0\\cdot 4E}\\right)^2\\frac{1}{\\sin^4(\\theta/2)}, \\\\ b = a_0\\cot\\frac\\theta2, \\qquad r_\\text{min} = a_0\\left(1 + \\frac{1}{\\sin(\\theta/2)}\\right) \\end{gathered} $$</p>\n<p>Gilt für zwei Punktladungen, solange sie sich nicht berühren. Bei $180^\\circ$ bleibt der Wirkungsquerschnitt endlich,\n$(a_0/2)^2$.</p>",
    "name": "Rutherford-Streuung",
    "tab": "vertiefung",
    "titel": "Rutherford-Streuung"
   },
   {
    "abschnitt": "Wie die Ladung im Kern verteilt ist",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} R = r_0\\,A^{1/3}, \\qquad r_0 \\approx 1{,}2\\,\\mathrm{fm}, \\\\ \\rho_0 \\approx 0{,}16\\,\\mathrm{fm}^{-3} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} R = r_0\\,A^{1/3}, \\qquad r_0 \\approx 1{,}2\\,\\mathrm{fm}, \\\\ \\rho_0 \\approx 0{,}16\\,\\mathrm{fm}^{-3} \\end{gathered} $$</p>\n<p>Das Kerninnere hat für alle Kerne ab etwa $A = 16$ dieselbe <strong>Sättigungsdichte</strong> von rund 0,16 Nukleonen pro\n$\\mathrm{fm}^3$, das sind etwa $2{,}7 \\cdot 10^{17}\\,\\mathrm{kg/m^3}$.</p>",
    "name": "Kernradius und Kerndichte",
    "tab": "vertiefung",
    "titel": "Kernradius und Kerndichte"
   }
  ],
  "symbole": {
   "A": "Massenzahl (Zahl der Nukleonen)",
   "D": "Berührabstand: Summe der Wechselwirkungsradien von Geschoss und Kern",
   "E": "kinetische Energie des Geschosses; bei Elektronen Gesamtenergie",
   "E_J": "Rotationsenergie im Zustand mit Kernspin J",
   "E′": "Energie des gestreuten Teilchens",
   "F": "Formfaktor",
   "J": "Kernspin (Gesamtdrehimpuls-Quantenzahl)",
   "L": "Luminosität; in der Herleitung: Drehimpuls",
   "N": "Neutronenzahl",
   "N_Reaktion": "Zahl der Reaktionen (mit Punkt: pro Sekunde)",
   "N_Strahl": "Zahl der Strahlteilchen (mit Punkt: pro Sekunde)",
   "P": "Wahrscheinlichkeit für eine Reaktion",
   "Q": "elektrisches Quadrupolmoment",
   "R": "Kernradius",
   "R_I": "Wechselwirkungsradius von Strahl- oder Targetkern",
   "R_rms": "Wurzel aus dem mittleren Abstandsquadrat (rms-Radius)",
   "S": "Gesamtspin der beiden Nukleonen",
   "T": "Isospin",
   "T_z": "dritte Komponente des Isospins",
   "V": "potentielle Energie",
   "Z": "Ordnungszahl (Zahl der Protonen) des Zielkerns",
   "a": "Randparameter der Fermi-Verteilung",
   "a_0": "halber Minimalabstand beim zentralen Stoß",
   "b": "Stoßparameter",
   "c": "Lichtgeschwindigkeit; in der Fermi-Verteilung: Halbdichteradius",
   "d": "kleinster Abstand beim zentralen Stoß; bei Folien: Dicke",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "f": "auf 1 normierte Ladungsverteilung",
   "g": "Kopplungsstärke des Yukawa-Potentials",
   "k": "Wellenzahl q/ħ",
   "m": "Masse",
   "m_e": "Masse des Elektrons",
   "m_p": "Masse des Protons",
   "m_t": "Masse des Zielkerns",
   "m_π": "Masse des Pions",
   "n": "Teilchendichte (Zahl pro Volumen)",
   "p": "Impuls",
   "p′": "Impuls nach der Streuung",
   "q": "Impulsübertrag",
   "r": "Abstand vom Kernmittelpunkt",
   "r_0": "Radiuskonstante (rund 1,2 fm)",
   "r_1": "Abfalllänge der exponentiellen Ladungsverteilung",
   "r_min": "kleinster Abstand auf der Bahn",
   "r_np": "mit Δ davor: Dicke der Neutronenhaut",
   "t": "Hautdicke (Abfall der Dichte von 90 % auf 10 %); sonst Zeit",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit des Geschosses",
   "x": "dimensionslose Größe qR/ħ",
   "z": "Ladungszahl des Geschosses",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Feinstrukturkonstante",
   "β": "Geschwindigkeit in Einheiten von c",
   "δ": "Differenz zwischen zwei Isotopen",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Streuwinkel",
   "θ_g": "Streifwinkel: Streuwinkel, bei dem sich die Kerne gerade berühren",
   "κ": "Sommerfeld-Parameter",
   "λ": "Reichweite des Yukawa-Potentials; mit Strich: reduzierte Wellenlänge λ/2π",
   "μ": "vor Einheiten: Mikro",
   "μ_N": "Kernmagneton",
   "μ_n": "magnetisches Moment des Neutrons",
   "μ_p": "magnetisches Moment des Protons",
   "π": "Kreiszahl; als Index: Pion; im Exponenten von J: Parität",
   "ρ": "Dichte (Nukleonen oder Ladung pro Volumen)",
   "ρ_0": "Dichte im Kerninneren",
   "σ": "Wirkungsquerschnitt",
   "σ_I": "Wechselwirkungsquerschnitt",
   "ψ": "Winkel in der Herleitung"
  }
 },
 "kohaerenz": {
  "kaesten": [
   {
    "abschnitt": "Kohärenzfunktion und Kohärenzgrad",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,|\\gamma|\\cos\\Delta\\varphi, \\\\ V = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}\\,|\\gamma| \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,|\\gamma|\\cos\\Delta\\varphi, \\\\ V = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}\\,|\\gamma| \\end{gathered} $$\n$|\\gamma| = 1$: vollständig kohärent. $0 \\lt |\\gamma| \\lt 1$: teilkohärent. $|\\gamma| = 0$:\ninkohärent, die Intensitäten addieren sich.</p>",
    "name": "Interferenz teilkohärenten Lichts",
    "tab": "vertiefung",
    "titel": "Interferenz teilkohärenten Lichts"
   },
   {
    "abschnitt": "Zeitliche Kohärenz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\tau_c \\approx \\frac{1}{\\Delta\\nu}, \\qquad l_c = c\\,\\tau_c \\approx \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda}"
    ],
    "html": "<p>$$ \\tau_c \\approx \\frac{1}{\\Delta\\nu}, \\qquad l_c = c\\,\\tau_c \\approx \\frac{c}{\\Delta\\nu} = \\frac{\\lambda^2}{\\Delta\\lambda} $$\nIm Michelson-Interferometer verschwinden die Streifen, wenn der Wegunterschied $2\\Delta l$ größer\nals $l_c$ wird.</p>",
    "name": "Kohärenzzeit und Kohärenzlänge",
    "tab": "vertiefung",
    "titel": "Kohärenzzeit und Kohärenzlänge"
   },
   {
    "abschnitt": "Spektrum und Kohärenzgrad",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Gamma(\\tau) = \\int S(\\nu)\\,\\mathrm{e}^{-2\\pi\\mathrm{i}\\nu\\tau}\\,\\mathrm{d}\\nu, \\\\ \\Gamma(0) = \\int S(\\nu)\\,\\mathrm{d}\\nu = I \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\Gamma(\\tau) = \\int S(\\nu)\\,\\mathrm{e}^{-2\\pi\\mathrm{i}\\nu\\tau}\\,\\mathrm{d}\\nu, \\\\ \\Gamma(0) = \\int S(\\nu)\\,\\mathrm{d}\\nu = I \\end{gathered} $$\nDer Kohärenzgrad $\\gamma(\\tau) = \\Gamma(\\tau)/\\Gamma(0)$ ist die normierte Fourier-Transformierte des\nSpektrums.</p>",
    "name": "Wiener-Chintschin-Theorem",
    "tab": "vertiefung",
    "titel": "Wiener-Chintschin-Theorem"
   },
   {
    "abschnitt": "Räumliche Kohärenz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "d_c \\approx \\frac{\\lambda}{\\theta}, \\qquad \\text{für eine Kreisscheibe } d_c = 1{,}22\\,\\frac{\\lambda}{\\theta} ."
    ],
    "html": "<p>Der räumliche Kohärenzgrad des Lichts einer weit entfernten, inkohärenten Quelle ist die normierte\nFourier-Transformierte ihrer Intensitätsverteilung. Die <em>Kohärenzbreite</em> ist\n$$ d_c \\approx \\frac{\\lambda}{\\theta}, \\qquad \\text{für eine Kreisscheibe } d_c = 1{,}22\\,\\frac{\\lambda}{\\theta} . $$</p>",
    "name": "Van-Cittert-Zernike-Theorem",
    "tab": "vertiefung",
    "titel": "Van-Cittert-Zernike-Theorem"
   },
   {
    "abschnitt": "Räumliche Kohärenz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,|\\gamma|\\cos\\Delta\\varphi",
     "\\tau_c \\approx 1/\\Delta\\nu",
     "l_c = c\\tau_c \\approx \\lambda^2/\\Delta\\lambda",
     "d_c \\approx \\lambda/\\theta"
    ],
    "html": "<p>$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\,|\\gamma|\\cos\\Delta\\varphi$, die Visibilität misst $|\\gamma|$.\nZeitlich: $\\tau_c \\approx 1/\\Delta\\nu$, $l_c = c\\tau_c \\approx \\lambda^2/\\Delta\\lambda$; der Kohärenzgrad\nist die Fourier-Transformierte des Spektrums (Wiener-Chintschin). Räumlich: Kohärenzbreite\n$d_c \\approx \\lambda/\\theta$ ($1{,}22\\,\\lambda/\\theta$ für eine Scheibe); der Kohärenzgrad ist die\nFourier-Transformierte der Intensitätsverteilung der Quelle (van Cittert-Zernike).</p>",
    "name": "Räumliche Kohärenz",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "E": "elektrisches Feld",
   "E_1": "Feld der ersten Teilwelle",
   "E_2": "Feld der zweiten Teilwelle",
   "I": "Intensität",
   "I_1": "Intensität der ersten Teilwelle",
   "I_2": "Intensität der zweiten Teilwelle",
   "I_D": "Intensität am Detektor",
   "I_e": "einfallende Intensität",
   "J_1": "Bessel-Funktion erster Ordnung",
   "L": "Abstand zwischen Quelle und Doppelspalt",
   "S": "spektrale Leistungsdichte",
   "V": "Visibilität (Kontrast) der Streifen",
   "b": "Breite der Lichtquelle",
   "c": "Lichtgeschwindigkeit",
   "d": "Abstand der beiden Spalte bzw. Spiegel",
   "d_c": "Kohärenzbreite",
   "e": "Eulersche Zahl",
   "f": "beliebige Funktion der Zeit",
   "g": "beliebige Funktion der Zeit",
   "k": "Wellenzahl 2π/λ",
   "l": "Armlänge bzw. Verschiebung des Spiegels",
   "l_c": "Kohärenzlänge",
   "r": "Ort",
   "s": "Wegunterschied",
   "t": "Zeit",
   "x": "Hilfsvariable πθd/λ (ohne Einheit)",
   "y": "Ort in der Quelle, quer zur Achse",
   "γ": "Kohärenzgrad (normierte Kohärenzfunktion)",
   "θ": "Winkel, unter dem die Quelle erscheint",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ν": "Frequenz",
   "ν_0": "mittlere Frequenz",
   "π": "Kreiszahl",
   "τ": "Verzögerung zwischen den beiden Teilwellen",
   "τ_c": "Kohärenzzeit",
   "φ": "Phase",
   "◌̄": "Mittelwert"
  }
 },
 "kondensator": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = C\\,U"
    ],
    "grund": true,
    "html": "<p>Die Ladung $Q$ auf den Platten wächst im gleichen Verhältnis wie die Spannung $U$.\nDer Faktor $C$ ist die Kapazität, gemessen in Farad.</p>",
    "name": "Kapazität",
    "tab": "verstehen",
    "titel": "Kapazität"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "C = \\varepsilon_0\\,\\frac{A}{d}"
    ],
    "grund": true,
    "html": "<p>Die Kapazität wächst mit der Plattenfläche $A$ und sinkt mit dem Abstand $d$.\nDie Feldkonstante $\\varepsilon_0$ ist eine Naturkonstante.</p>",
    "name": "Plattenkondensator",
    "tab": "verstehen",
    "titel": "Plattenkondensator"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E = \\frac{U}{d}"
    ],
    "grund": true,
    "html": "<p>Zwischen den Platten ist die Feldstärke $E$ überall gleich groß: Spannung $U$ geteilt durch Plattenabstand $d$, gemessen in Volt pro Meter.</p>",
    "name": "Feld im Plattenkondensator",
    "tab": "verstehen",
    "titel": "Feld im Plattenkondensator"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "W = \\frac{1}{2}\\,C\\,U^2"
    ],
    "grund": true,
    "html": "<p>So viel Energie $W$ steckt im Feld des geladenen Kondensators. Wegen $U^2$\nbringt doppelte Spannung vierfache Energie.</p>",
    "name": "Gespeicherte Energie",
    "tab": "verstehen",
    "titel": "Gespeicherte Energie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "C = \\varepsilon_r\\varepsilon_0\\,\\frac{A}{d}"
    ],
    "grund": true,
    "html": "<p>Der Isolator zwischen den Platten vergrößert die Kapazität um den Materialfaktor\n$\\varepsilon_r$, die Dielektrizitätszahl.</p>",
    "name": "Mit Dielektrikum",
    "tab": "verstehen",
    "titel": "Mit Dielektrikum"
   },
   {
    "abschnitt": "Dielektrika",
    "art": "",
    "aus_text": true,
    "formeln": [
     "C = \\sum C_i",
     "1/C = \\sum 1/C_i",
     "W = \\frac12 CU^2 = \\frac12 QU",
     "u = \\frac12\\varepsilon_0 E^2"
    ],
    "html": "<p>$Q = CU$, Plattenkondensator $C = \\varepsilon_r\\varepsilon_0 A/d$. Parallel: $C = \\sum C_i$,\nin Reihe: $1/C = \\sum 1/C_i$. Energie $W = \\frac12 CU^2 = \\frac12 QU$,\nEnergiedichte $u = \\frac12\\varepsilon_0 E^2$. Ein Dielektrikum vergrößert $C$ um den Faktor $\\varepsilon_r$\nund verkleinert bei festem $Q$ das Feld um denselben Faktor. Randeffekte\nwerden vernachlässigt.</p>",
    "name": "Dielektrika",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Plattenfläche",
   "C": "Kapazität",
   "C_0": "Kapazität ohne Dielektrikum",
   "C_1": "Kapazität des Kondensators 1",
   "C_2": "Kapazität des Kondensators 2",
   "C_i": "Kapazität des Kondensators Nummer i",
   "D": "dielektrische Verschiebung",
   "E": "elektrische Feldstärke",
   "E_0": "Feldstärke ohne Dielektrikum",
   "P": "Polarisation (Dipolmoment pro Volumen)",
   "Q": "Ladung auf den Platten",
   "R": "Radius",
   "R_1": "Radius der inneren Kugel",
   "R_2": "Innenradius der äußeren Hohlkugel",
   "U": "Spannung",
   "U_0": "Spannung ohne Dielektrikum bzw. Anfangsspannung",
   "U_1": "Spannung am Kondensator 1",
   "U_2": "Spannung am Kondensator 2",
   "V": "Volumen",
   "W": "gespeicherte Energie",
   "W_0": "Energie ohne Dielektrikum",
   "a": "Konstante (Steigung des Potentials)",
   "b": "Konstante (Potential bei x = 0)",
   "d": "Plattenabstand",
   "d_1": "Dicke der Vakuumschicht",
   "d_2": "Dicke der Schicht mit Dielektrikum",
   "i": "Nummer des Kondensators",
   "n": "Normalenvektor der Oberfläche",
   "r": "Abstand vom Mittelpunkt",
   "s": "Weg zwischen den Leitern",
   "u": "Energiedichte",
   "x": "Ortskoordinate zwischen den Platten",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "ε_r": "relative Permittivität (Dielektrizitätszahl)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ_P": "Dichte der gebundenen Ladung (Polarisationsladung)",
   "ρ_frei": "Dichte der freien Ladung",
   "σ": "Flächenladungsdichte der freien Ladung",
   "σ_P": "Flächenladungsdichte der gebundenen Ladung (Polarisationsladung)",
   "φ": "Potential",
   "χ": "elektrische Suszeptibilität"
  }
 },
 "konforme-abbildungen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta(\\varphi\\circ f) = |f'|^2\\,(\\Delta\\varphi)\\circ f"
    ],
    "grund": true,
    "html": "<p>Ist $\\Delta\\varphi = 0$, so ist auch\n$\\Delta(\\varphi\\circ f) = 0$.</p>",
    "name": "Laplace-Gleichung unter einer holomorphen Abbildung",
    "tab": "verstehen",
    "titel": "Laplace-Gleichung unter einer holomorphen Abbildung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "w = \\frac{az + b}{cz + d}, \\qquad ad - bc \\ne 0"
    ],
    "grund": true,
    "html": "<p>Bildet Kreise und\nGeraden auf Kreise und Geraden ab.</p>",
    "name": "Möbius-Transformation",
    "tab": "verstehen",
    "titel": "Möbius-Transformation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "z = \\zeta + \\frac{c^2}{\\zeta}"
    ],
    "grund": true,
    "html": "<p>Macht aus einem Kreis\ndurch $\\zeta = c$ ein Flügelprofil mit scharfer Hinterkante.</p>",
    "name": "Joukowski-Abbildung",
    "tab": "verstehen",
    "titel": "Joukowski-Abbildung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "c_A = 2\\pi\\sin\\alpha"
    ],
    "grund": true,
    "html": "<p>Auftrieb\npro Fläche geteilt durch den Staudruck, beim Anstellwinkel\n$\\alpha$.</p>",
    "name": "Auftriebsbeiwert der ebenen Platte",
    "tab": "verstehen",
    "titel": "Auftriebsbeiwert der ebenen Platte"
   },
   {
    "abschnitt": "Winkeltreue",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Seien $G, G'$ Gebiete. Eine bijektive holomorphe Abbildung\n$f\\colon G \\to G'$ heißt <strong>konform</strong> (oder\nbiholomorph). Gibt es eine, heißen $G$ und $G'$ konform\näquivalent. Die konformen Abbildungen von $G$ auf sich selbst bilden\ndie Gruppe $\\operatorname{Aut}(G)$.</p>",
    "name": "Konforme Abbildung",
    "tab": "vertiefung",
    "titel": "Definition (konforme Abbildung)"
   },
   {
    "abschnitt": "Der Biholomorphiesatz",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\bigl(f^{-1}\\bigr)'(w) = \\frac{1}{f'\\bigl(f^{-1}(w)\\bigr)} ."
    ],
    "html": "<p>Ist $f$ holomorph und injektiv auf einem Gebiet $G$, so ist\n$f'(z) \\ne 0$ für alle $z \\in G$, $f(G)$ ist ein Gebiet, und\n$f^{-1}\\colon f(G) \\to G$ ist holomorph mit</p>\n$$ \\bigl(f^{-1}\\bigr)'(w) = \\frac{1}{f'\\bigl(f^{-1}(w)\\bigr)} . $$",
    "name": "Biholomorphiesatz",
    "tab": "vertiefung",
    "titel": "Satz (Biholomorphiesatz)"
   },
   {
    "abschnitt": "Harmonische Funktionen transportieren",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\Delta(\\varphi\\circ f)(z) = |f'(z)|^2\\,(\\Delta\\varphi)\\bigl(f(z)\\bigr) ."
    ],
    "html": "<p>Sei $f\\colon G \\to G'$ holomorph und $\\varphi$ zweimal stetig\ndifferenzierbar auf $G'$. Dann gilt</p>\n$$ \\Delta(\\varphi\\circ f)(z) = |f'(z)|^2\\,(\\Delta\\varphi)\\bigl(f(z)\\bigr) . $$\n<p>Insbesondere ist $\\varphi\\circ f$ harmonisch, wenn $\\varphi$ es\nist.</p>",
    "name": "Transport harmonischer Funktionen",
    "tab": "vertiefung",
    "titel": "Satz (Transport harmonischer Funktionen)"
   },
   {
    "abschnitt": "Möbius-Transformationen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "T(z_k) = w_k"
    ],
    "html": "<ol type=\"a\">\n<li>Sie bilden verallgemeinerte Kreise (Kreise und Geraden) auf\nverallgemeinerte Kreise ab.</li>\n<li>Zu drei verschiedenen Punkten $z_1, z_2, z_3$ und drei\nverschiedenen Bildpunkten $w_1, w_2, w_3$ gibt es genau eine\nMöbius-Transformation mit $T(z_k) = w_k$.</li>\n<li>Punkte, die bezüglich eines Kreises symmetrisch sind, gehen in\nPunkte über, die bezüglich des Bildkreises symmetrisch sind.</li>\n</ol>",
    "name": "Eigenschaften der Möbius-Transformationen",
    "tab": "vertiefung",
    "titel": "Satz (Eigenschaften der Möbius-Transformationen)"
   },
   {
    "abschnitt": "Der Riemannsche Abbildungssatz",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "f(z_0) = 0"
    ],
    "html": "<p>Jedes einfach zusammenhängende Gebiet $G \\subsetneq \\mathbb C$ ist\nkonform äquivalent zur Einheitskreisscheibe. Zu $z_0 \\in G$ gibt es\ngenau eine konforme Abbildung $f\\colon G \\to \\mathbb D$ mit\n$f(z_0) = 0$ und $f'(z_0) \\gt 0$.</p>",
    "name": "Riemannscher Abbildungssatz",
    "tab": "vertiefung",
    "titel": "Satz (Riemannscher Abbildungssatz)"
   },
   {
    "abschnitt": "Joukowski-Profil und Kutta-Bedingung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Gamma = -4\\pi UR\\sin(\\alpha + \\beta) , \\\\ F_A' = \\rho U|\\Gamma| = 4\\pi\\rho U^2R\\sin(\\alpha + \\beta) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Gamma = -4\\pi UR\\sin(\\alpha + \\beta) , \\\\ F_A' = \\rho U|\\Gamma| = 4\\pi\\rho U^2R\\sin(\\alpha + \\beta) . \\end{gathered} $$\n<p>Die Zirkulation läuft im Uhrzeigersinn; die Kraft pro Spannweite\n$F_A'$ steht senkrecht zur Anströmung (Satz von\n<a href=\"funktionentheorie/cauchy.html#integralsatz\">Kutta-Joukowski</a>). Mit der\nSehnenlänge $l$ ist der Auftriebsbeiwert\n$c_A = F_A'/(\\tfrac12\\rho U^2 l)$; für die ebene Platte\n($\\varepsilon = \\kappa = 0$, $R = c$, $l = 4c$) ist\n$c_A = 2\\pi\\sin\\alpha$.</p>",
    "name": "Kutta-Bedingung und Auftrieb",
    "tab": "vertiefung",
    "titel": "Kutta-Bedingung und Auftrieb"
   }
  ],
  "symbole": {
   "A": "Koeffizient der Kreisgleichung bzw. Konstante",
   "B": "Koeffizient der Kreisgleichung",
   "C": "Cayley-Abbildung bzw. Konstante der Kreisgleichung",
   "C′": "Kapazität pro Länge",
   "E_x": "Feldkomponente in x-Richtung",
   "E_y": "Feldkomponente in y-Richtung",
   "F": "komplexes Potential einer Strömung bzw. holomorphe Funktion mit Realteil φ",
   "F′": "Ableitung von F (komplexes Potential bzw. holomorphe Funktion)",
   "F′_A": "Auftrieb pro Spannweite",
   "G": "Gebiet",
   "G′": "zweites Gebiet, auf das G abgebildet wird",
   "R": "Radius des Kreises",
   "R′": "äußerer Radius des zweiten Kreisrings",
   "S": "Möbius-Transformation auf 0, 1, ∞",
   "T": "Möbius-Transformation",
   "U": "Anströmgeschwindigkeit",
   "V": "Wert des Potentials auf einem Randstück",
   "a": "Koeffizient bzw. Radius bzw. Punkt der Kreisscheibe",
   "b": "Koeffizient bzw. Radius",
   "c": "Koeffizient bzw. Parameter der Joukowski-Abbildung",
   "c_A": "Auftriebsbeiwert",
   "d": "Koeffizient",
   "e": "Eulersche Zahl",
   "f": "konforme bzw. holomorphe Abbildung",
   "f′": "Ableitung von f (konforme bzw. holomorphe Abbildung)",
   "g": "holomorphe Abbildung der Kreisscheibe in sich",
   "g′": "Ableitung von g (holomorphe Abbildung der Kreisscheibe in sich)",
   "h": "holomorphe Hilfsfunktion mit h(z₀) ≠ 0",
   "i": "imaginäre Einheit",
   "k": "Ordnung der Nullstelle bzw. Laufindex",
   "l": "Sehnenlänge",
   "n": "Zahl der Ecken",
   "p": "Punkt",
   "r": "Radius",
   "r′": "innerer Radius des zweiten Kreisrings",
   "t": "Kurvenparameter",
   "u": "Geschwindigkeitskomponente in x-Richtung",
   "v": "Geschwindigkeitskomponente in y-Richtung",
   "w": "Bildpunkt",
   "w_0": "Bildpunkt f(z₀)",
   "w_k": "vorgegebene Bildpunkte",
   "w′": "Ableitung des Bildpunkts w nach z",
   "x": "Realteil bzw. reelle Zahl",
   "x_1": "Urbild der ersten Ecke auf der reellen Achse",
   "x_k": "Urbilder der Ecken auf der reellen Achse",
   "x_n": "Urbild der letzten Ecke auf der reellen Achse",
   "z": "komplexe Zahl, Punkt im Ausgangsgebiet (bei Joukowski: Bildpunkt in der Profilebene)",
   "z_0": "fester Punkt",
   "z_k": "Punkte, die auf w_k abgebildet werden",
   "z′": "Ableitung von z nach ζ (Joukowski-Abbildung)",
   "α": "Anstellwinkel",
   "α_1": "erster Innenwinkel in Einheiten von π",
   "α_k": "Innenwinkel an der k-ten Ecke in Einheiten von π",
   "α_n": "letzter Innenwinkel in Einheiten von π",
   "β": "Öffnungswinkel des Keils bzw. Nullauftriebswinkel",
   "γ_1": "erste Kurve durch z₀",
   "γ_2": "zweite Kurve durch z₀",
   "γ_k": "Kurve durch z₀",
   "γ′_1": "Tangentialvektor der ersten Kurve",
   "γ′_2": "Tangentialvektor der zweiten Kurve",
   "γ′_k": "Tangentialvektor der k-ten Kurve",
   "ε": "Verschiebung des Kreises nach links (Dicke)",
   "ε_0": "elektrische Feldkonstante",
   "ζ": "Punkt in der Kreisebene (Joukowski) bzw. in der oberen Halbebene (Schwarz-Christoffel)",
   "θ": "Winkel auf dem Kreis",
   "κ": "Verschiebung des Kreises nach oben (Wölbung)",
   "λ": "Ladung pro Länge",
   "μ": "Mittelpunkt des Kreises in der ζ-Ebene",
   "π": "Kreiszahl",
   "ρ": "Dichte der Luft",
   "φ": "Potential, harmonische Funktion",
   "ϑ": "Drehwinkel",
   "◌̄": "komplex konjugiert"
  }
 },
 "koordinatensysteme": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\text{Zylinder:} \\quad x = \\rho\\cos\\varphi, \\quad y = \\rho\\sin\\varphi, \\quad z = z",
     "\\begin{gathered} \\text{Kugel:} \\quad x = r\\sin\\vartheta\\cos\\varphi, \\quad y = r\\sin\\vartheta\\sin\\varphi \\\\ z = r\\cos\\vartheta \\end{gathered}",
     "\\begin{gathered} \\text{polar:} \\quad \\vec v = \\dot r\\,\\hat e_r + r\\dot\\varphi\\,\\hat e_\\varphi \\\\ \\vec a = \\left(\\ddot r - r\\dot\\varphi^2\\right)\\hat e_r + \\left(r\\ddot\\varphi + 2\\dot r\\dot\\varphi\\right)\\hat e_\\varphi \\end{gathered}",
     "\\begin{gathered} h_i = \\left|\\frac{\\partial\\vec r}{\\partial u_i}\\right| \\\\ (\\mathrm{d}s)^2 = h_1^2\\,(\\mathrm{d}u_1)^2 + h_2^2\\,(\\mathrm{d}u_2)^2 + h_3^2\\,(\\mathrm{d}u_3)^2 \\end{gathered}",
     "\\begin{gathered} \\mathrm{d}V_\\text{Zyl} = \\rho\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\varphi\\,\\mathrm{d}z \\\\ \\mathrm{d}V_\\text{Kugel} = r^2\\sin\\vartheta\\,\\mathrm{d}r\\,\\mathrm{d}\\vartheta\\,\\mathrm{d}\\varphi \\end{gathered}"
    ],
    "html": "$$ \\text{Zylinder:} \\quad x = \\rho\\cos\\varphi, \\quad y = \\rho\\sin\\varphi, \\quad z = z $$\n$$ \\begin{gathered} \\text{Kugel:} \\quad x = r\\sin\\vartheta\\cos\\varphi, \\quad y = r\\sin\\vartheta\\sin\\varphi \\\\ z = r\\cos\\vartheta \\end{gathered} $$\n$$ \\begin{gathered} \\text{polar:} \\quad \\vec v = \\dot r\\,\\hat e_r + r\\dot\\varphi\\,\\hat e_\\varphi \\\\ \\vec a = \\left(\\ddot r - r\\dot\\varphi^2\\right)\\hat e_r + \\left(r\\ddot\\varphi + 2\\dot r\\dot\\varphi\\right)\\hat e_\\varphi \\end{gathered} $$\n$$ \\begin{gathered} h_i = \\left|\\frac{\\partial\\vec r}{\\partial u_i}\\right| \\\\ (\\mathrm{d}s)^2 = h_1^2\\,(\\mathrm{d}u_1)^2 + h_2^2\\,(\\mathrm{d}u_2)^2 + h_3^2\\,(\\mathrm{d}u_3)^2 \\end{gathered} $$\n$$ \\begin{gathered} \\mathrm{d}V_\\text{Zyl} = \\rho\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\varphi\\,\\mathrm{d}z \\\\ \\mathrm{d}V_\\text{Kugel} = r^2\\sin\\vartheta\\,\\mathrm{d}r\\,\\mathrm{d}\\vartheta\\,\\mathrm{d}\\varphi \\end{gathered} $$",
    "name": "Krummlinige Koordinaten",
    "tab": "verstehen",
    "titel": "Krummlinige Koordinaten"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "J": "Jacobi-Matrix",
   "P": "betrachteter Punkt",
   "R": "Radius",
   "V": "Volumen",
   "a": "beliebiger Vektor bzw. Beschleunigung",
   "a_r": "Komponente von a in Richtung e r",
   "a_φ": "Komponente von a in Richtung e φ",
   "e_r": "Einheitsvektor in Richtung wachsendem r",
   "e_ui": "Einheitsvektor in Richtung wachsender Koordinate u i",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "e_ρ": "Einheitsvektor in Richtung wachsendem ρ",
   "e_φ": "Einheitsvektor in Richtung wachsendem φ",
   "e_ϑ": "Einheitsvektor in Richtung wachsendem ϑ",
   "h_1": "Skalenfaktor der Koordinate u 1",
   "h_2": "Skalenfaktor der Koordinate u 2",
   "h_3": "Skalenfaktor der Koordinate u 3",
   "h_i": "Skalenfaktor der Koordinate u i",
   "h_φ": "Skalenfaktor von φ",
   "r": "Abstand vom Ursprung (mit Pfeil: Ortsvektor)",
   "s": "Weglänge",
   "t": "Zeit",
   "u_1": "erste allgemeine Koordinate",
   "u_2": "zweite allgemeine Koordinate",
   "u_3": "dritte allgemeine Koordinate",
   "u_i": "allgemeine Koordinate Nummer i",
   "v": "Geschwindigkeit",
   "x": "kartesische x-Koordinate",
   "y": "kartesische y-Koordinate",
   "z": "kartesische z-Koordinate (Höhe)",
   "π": "Kreiszahl 3,14159…",
   "ρ": "Abstand von der z-Achse (Zylinderkoordinaten)",
   "φ": "Azimutwinkel, gemessen von der x-Achse",
   "ω": "Winkelgeschwindigkeit",
   "ϑ": "Polarwinkel, gemessen von der z-Achse"
  }
 },
 "kosmische-strahlung": {
  "kaesten": [
   {
    "abschnitt": "Woher kam es dann?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Kosmische Strahlung besteht aus Atomkernen, meist Protonen, die fast mit Lichtgeschwindigkeit durchs All fliegen.</li>\n<li>Der Rekord vom 15. Oktober 1991 liegt bei $3{,}2 \\cdot 10^{20}\\,\\mathrm{eV}$, das sind 51 Joule in einem einzigen Teilchen und 47 Millionen Mal mehr als im LHC.</li>\n<li>Der Vergleich mit dem Tennisball gilt für die Energie. Der Impuls ist winzig, und die Energie verteilt sich in der Luft auf einen Schauer aus rund 200 Milliarden Teilchen.</li>\n<li>Oberhalb der GZK-Grenze von etwa $5 \\cdot 10^{19}\\,\\mathrm{eV}$ bremst die Hintergrundstrahlung Protonen ab. Die Quelle muss deshalb nah sein, gefunden hat sie noch niemand.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "E": "Energie des Teilchens",
   "E_S": "Schwerpunktsenergie: der Teil der Energie, der beim Stoß für neue Teilchen zur Verfügung steht",
   "c": "Lichtgeschwindigkeit",
   "d": "Länge der Rennstrecke",
   "m": "Masse des Balls",
   "m_p": "Masse des Protons",
   "p": "Impuls",
   "s": "Rückstand hinter dem Licht",
   "t": "Dauer der Reise von der Erde aus gesehen",
   "v": "Geschwindigkeit",
   "γ": "Lorentzfaktor: Gesamtenergie geteilt durch Ruheenergie",
   "τ": "Dauer der Reise aus Sicht des Teilchens"
  }
 },
 "kosmologie": {
  "kaesten": [
   {
    "abschnitt": "War die Expansion immer gleich schnell?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "v = H_0 \\cdot d"
    ],
    "html": "<ul>\n<li>Der Raum zwischen den Galaxien wächst. Doppelt so ferne Galaxien entfernen sich doppelt so schnell: $v = H_0 \\cdot d$.</li>\n<li>Eine Mitte gibt es nicht. Von jeder Galaxie aus sieht es aus, als flöhen alle anderen.</li>\n<li>Licht wird unterwegs mitgedehnt. Die Rotverschiebung zeigt, um wie viel das Universum seit dem Start des Lichts gewachsen ist.</li>\n<li>Vor 13,8 Milliarden Jahren war überall alles dicht und heiß. Der Urknall hat keinen Ort.</li>\n<li>Atome, Sonnensystem und Galaxien wachsen nicht mit, weil Kräfte sie zusammenhalten.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "H_0": "Hubble-Konstante, hier 67,4 km/s pro Megaparsec",
   "c": "Lichtgeschwindigkeit, 299 792 km/s",
   "d": "Entfernung der Galaxie",
   "d_H": "Hubble-Radius: Entfernung, ab der die Expansion schneller ist als das Licht",
   "t_H": "Hubble-Zeit: so lange hätte die Expansion mit dem heutigen Tempo gebraucht",
   "v": "Tempo, mit dem die Entfernung zu einer Galaxie wächst",
   "z": "Rotverschiebung: relative Verlängerung der Wellenlänge",
   "λ": "Wellenlänge bei der Ankunft",
   "λ_0": "Wellenlänge beim Aussenden"
  }
 },
 "kovariante-elektrodynamik": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} F_{\\mu\\nu}F^{\\mu\\nu} = 2\\left(B^2 - \\frac{E^2}{c^2}\\right) \\\\ F_{\\mu\\nu}\\tilde{F}^{\\mu\\nu} = -\\frac{4}{c}\\,\\vec{E}\\cdot\\vec{B} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Diese beiden Zahlen misst jeder Beobachter\ngleich. Stehen $\\vec{E}$ und $\\vec{B}$ in einem System senkrecht aufeinander, tun sie es\nin jedem.</p>",
    "name": "Invarianten des Feldes",
    "tab": "verstehen",
    "titel": "Invarianten des Feldes"
   },
   {
    "abschnitt": "Der Feldstärketensor",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F^{\\mu\\nu} = \\begin{pmatrix} 0 & -E_x/c & -E_y/c & -E_z/c \\\\ E_x/c & 0 & -B_z & B_y \\\\ E_y/c & B_z & 0 & -B_x \\\\ E_z/c & -B_y & B_x & 0 \\end{pmatrix}"
    ],
    "html": "$$ F^{\\mu\\nu} = \\begin{pmatrix} 0 & -E_x/c & -E_y/c & -E_z/c \\\\ E_x/c & 0 & -B_z & B_y \\\\ E_y/c & B_z & 0 & -B_x \\\\ E_z/c & -B_y & B_x & 0 \\end{pmatrix} $$\n<p>Zeile $\\mu$, Spalte $\\nu$. Es ist $F^{\\mu\\nu} = -F^{\\nu\\mu}$, $F^{i0} = E_i/c$ und $F^{12} = -B_z$, $F^{31} = -B_y$, $F^{23} = -B_x$.</p>",
    "name": "Feldstärketensor",
    "tab": "vertiefung",
    "titel": "Feldstärketensor"
   },
   {
    "abschnitt": "Die Maxwell-Gleichungen kovariant",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\partial_\\mu F^{\\mu\\nu} = \\mu_0\\,j^\\nu , \\qquad \\partial_\\mu\\tilde{F}^{\\mu\\nu} = 0 ."
    ],
    "html": "$$ \\partial_\\mu F^{\\mu\\nu} = \\mu_0\\,j^\\nu , \\qquad \\partial_\\mu\\tilde{F}^{\\mu\\nu} = 0 . $$\n<p>Beide Seiten sind Vierervektoren, die Gleichungen gelten also in jedem Inertialsystem.</p>",
    "name": "Maxwell-Gleichungen in kovarianter Form",
    "tab": "vertiefung",
    "titel": "Maxwell-Gleichungen in kovarianter Form"
   },
   {
    "abschnitt": "Transformation der Felder",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\vec{E}'_\\parallel = \\vec{E}_\\parallel , \\quad \\vec{B}'_\\parallel = \\vec{B}_\\parallel , \\\\ \\vec{E}'_\\perp = \\gamma\\,\\big(\\vec{E} + \\vec{v}\\times\\vec{B}\\big)_\\perp , \\\\ \\vec{B}'_\\perp = \\gamma\\left(\\vec{B} - \\frac{\\vec{v}\\times\\vec{E}}{c^2}\\right)_\\perp \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\vec{E}'_\\parallel = \\vec{E}_\\parallel , \\quad \\vec{B}'_\\parallel = \\vec{B}_\\parallel , \\\\ \\vec{E}'_\\perp = \\gamma\\,\\big(\\vec{E} + \\vec{v}\\times\\vec{B}\\big)_\\perp , \\\\ \\vec{B}'_\\perp = \\gamma\\left(\\vec{B} - \\frac{\\vec{v}\\times\\vec{E}}{c^2}\\right)_\\perp \\end{gathered} $$\n<p>$\\parallel$ und $\\perp$ beziehen sich auf die Richtung von $\\vec{v}$. Für $v \\ll c$ ist $\\vec{E}' \\approx \\vec{E} + \\vec{v}\\times\\vec{B}$.</p>",
    "name": "Felder im bewegten System",
    "tab": "vertiefung",
    "titel": "Felder im bewegten System"
   },
   {
    "abschnitt": "Lagrange-Dichte",
    "art": "",
    "aus_text": true,
    "formeln": [
     "j^\\mu = (c\\rho, \\vec{j})",
     "A^\\mu = (\\varphi/c, \\vec{A})",
     "F^{\\mu\\nu} = \\partial^\\mu A^\\nu - \\partial^\\nu A^\\mu",
     "\\partial_\\mu F^{\\mu\\nu} = \\mu_0 j^\\nu",
     "\\partial_\\mu\\tilde{F}^{\\mu\\nu} = 0",
     "F' = \\Lambda F\\Lambda^{\\mathsf T}",
     "m\\,\\mathrm{d}u^\\mu/\\mathrm{d}\\tau = qF^{\\mu\\nu}u_\\nu"
    ],
    "html": "<p>Viererstrom $j^\\mu = (c\\rho, \\vec{j})$ und Viererpotential $A^\\mu = (\\varphi/c, \\vec{A})$ sind Vierervektoren, $\\vec{E}$ und $\\vec{B}$ bilden\nden antisymmetrischen Feldstärketensor $F^{\\mu\\nu} = \\partial^\\mu A^\\nu - \\partial^\\nu A^\\mu$. Die Maxwell-Gleichungen lauten\n$\\partial_\\mu F^{\\mu\\nu} = \\mu_0 j^\\nu$ und $\\partial_\\mu\\tilde{F}^{\\mu\\nu} = 0$. Beim Wechsel des Systems mischen sich $\\vec{E}$ und $\\vec{B}$\nnach $F' = \\Lambda F\\Lambda^{\\mathsf T}$; $B^2 - E^2/c^2$ und $\\vec{E}\\cdot\\vec{B}$ bleiben gleich. Die Bewegungsgleichung lautet\n$m\\,\\mathrm{d}u^\\mu/\\mathrm{d}\\tau = qF^{\\mu\\nu}u_\\nu$.</p>",
    "name": "Lagrange-Dichte",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Vektorpotential bzw. Viererpotential",
   "B": "magnetische Flussdichte (Magnetfeld)",
   "B′": "Magnetfeld im bewegten System Σ′",
   "B′_x": "x-Komponente des Magnetfelds im bewegten System Σ′",
   "B′_y": "y-Komponente des Magnetfelds im bewegten System Σ′",
   "B′_z": "z-Komponente des Magnetfelds im bewegten System Σ′",
   "B′_∥": "Magnetfeld in Bewegungsrichtung, im bewegten System Σ′",
   "B′_⊥": "Magnetfeld quer zur Bewegung, im bewegten System Σ′",
   "D": "Doppler-Faktor √((1 − β)/(1 + β))",
   "E": "elektrische Feldstärke",
   "E′": "elektrisches Feld im bewegten System Σ′",
   "E′_x": "x-Komponente des elektrischen Felds im bewegten System Σ′",
   "E′_y": "y-Komponente des elektrischen Felds im bewegten System Σ′",
   "E′_z": "z-Komponente des elektrischen Felds im bewegten System Σ′",
   "E′_∥": "elektrisches Feld in Bewegungsrichtung, im bewegten System Σ′",
   "E′_⊥": "elektrisches Feld quer zur Bewegung, im bewegten System Σ′",
   "F": "Feldstärketensor bzw. Kraft",
   "F̃": "dualer Feldstärketensor",
   "F′": "Feldstärketensor im bewegten System Σ′",
   "I": "Stromstärke",
   "K": "Minkowski-Kraft (Viererkraft)",
   "L": "Lagrange-Funktion des Teilchens",
   "R": "Radius der Kreisbahn",
   "S": "Wirkung",
   "T": "Umlaufdauer",
   "b": "Abstand des Aufpunkts von der Flugbahn",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Elementarladung",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "g": "Metrik des Minkowski-Raums, g = diag(1, −1, −1, −1)",
   "j": "Stromdichte bzw. Viererstromdichte",
   "k": "Wellenzahl",
   "m": "Masse",
   "n": "Dichte der Leitungselektronen",
   "p": "Impuls",
   "q": "Ladung",
   "r": "Abstand",
   "t": "Zeit",
   "u": "Vierergeschwindigkeit",
   "v": "Geschwindigkeit des Teilchens bzw. des bewegten Systems",
   "x": "Ortskoordinate bzw. Vierer-Ort",
   "y": "Ortskoordinate",
   "z": "Ortskoordinate",
   "ħ": "reduzierte Plancksche Konstante h/(2π)",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "ε": "total antisymmetrisches Symbol (Levi-Civita), ε^0123 = +1",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Winkel zwischen Bewegungsrichtung und Richtung zum Aufpunkt",
   "λ": "Linienladungsdichte",
   "λ′": "Linienladungsdichte im bewegten System Σ′",
   "μ": "Raum-Zeit-Index 0 bis 3",
   "μ_0": "magnetische Feldkonstante",
   "ν": "Raum-Zeit-Index 0 bis 3",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ρ_0": "Ladungsdichte im Ruhesystem der Ladung",
   "σ": "Flächenladungsdichte",
   "σ′": "Flächenladungsdichte im bewegten System Σ′",
   "τ": "Eigenzeit",
   "φ": "skalares Potential",
   "χ": "Eichfunktion",
   "ω": "Kreisfrequenz"
  }
 },
 "kraefte": {
  "kaesten": [
   {
    "abschnitt": "Federkraft: das Hookesche Gesetz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} F_\\text{G} = m g, \\\\ F_\\text{H} \\le \\mu_\\text{H} F_\\text{N}, \\\\ F_\\text{Gl} = \\mu_\\text{Gl} F_\\text{N}, \\\\ F_\\text{L} = \\tfrac{1}{2} c_\\text{w} \\rho A v^2, \\\\ \\vec{F} = -k\\vec{x} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} F_\\text{G} = m g, \\\\ F_\\text{H} \\le \\mu_\\text{H} F_\\text{N}, \\\\ F_\\text{Gl} = \\mu_\\text{Gl} F_\\text{N}, \\\\ F_\\text{L} = \\tfrac{1}{2} c_\\text{w} \\rho A v^2, \\\\ \\vec{F} = -k\\vec{x} \\end{gathered} $$\n<p>Auf der schiefen Ebene: $F_\\text{Hang} = m g \\sin\\alpha$,\n$F_\\text{N} = m g \\cos\\alpha$; der Körper haftet, solange\n$\\tan\\alpha \\le \\mu_\\text{H}$.</p>",
    "name": "Kraftgesetze der Mechanik",
    "tab": "vertiefung",
    "titel": "Kraftgesetze der Mechanik"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche",
   "F": "Kraft",
   "F_12": "Kraft zwischen Körper 1 und Körper 2",
   "F_G": "Gewichtskraft",
   "F_Gl": "Gleitreibungskraft",
   "F_H": "Haftreibungskraft",
   "F_H,max": "größte Haftreibungskraft",
   "F_Hang": "Hangabtriebskraft",
   "F_L": "Luftwiderstandskraft (schnelle Bewegung)",
   "F_N": "Normalkraft (Kraft der Unterlage)",
   "F_R": "Reibungskraft nach Stokes (langsame Bewegung)",
   "F_el": "elektrische Kraft (Coulomb-Kraft)",
   "F_max": "größte Seilkraft, bei der die Kiste noch ruht",
   "F_min": "kleinste Seilkraft, bei der die Kiste noch ruht",
   "G": "Gravitationskonstante",
   "M_E": "Erdmasse",
   "Q": "elektrische Ladung",
   "R_E": "Erdradius",
   "a": "Beschleunigung",
   "c_w": "Widerstandsbeiwert (Form des Körpers)",
   "g": "Fallbeschleunigung",
   "g_Mars": "Fallbeschleunigung auf dem Mars",
   "h": "Fallhöhe",
   "k": "Federkonstante",
   "m": "Masse",
   "m_1": "Masse des ersten Körpers",
   "m_2": "Masse des zweiten Körpers",
   "q": "elektrische Ladung",
   "r": "Abstand",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "s": "Weg",
   "s_haftend": "Bremsweg mit haftenden Reifen (ABS)",
   "s_rutschend": "Bremsweg mit rutschenden Reifen",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_E": "Endgeschwindigkeit",
   "x": "Auslenkung der Feder aus der Ruhelage",
   "z": "Ortskoordinate (z-Achse nach unten)",
   "α": "Neigungswinkel der Ebene",
   "ε_0": "elektrische Feldkonstante",
   "η": "Viskosität (Zähigkeit) des Fluids",
   "η_Luft": "Viskosität der Luft",
   "μ": "Reibungszahl",
   "μ_Gl": "Gleitreibungszahl",
   "μ_H": "Haftreibungszahl",
   "μ_k": "Gleitreibungszahl (engl. kinetic)",
   "μ_s": "Haftreibungszahl (engl. static)",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "ρ_Luft": "Dichte der Luft",
   "ρ_W": "Dichte von Wasser"
  }
 },
 "kreisel": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{D} = \\frac{\\mathrm{d}\\vec{L}}{\\mathrm{d}t}"
    ],
    "grund": true,
    "html": "<p>Das Drehmoment $\\vec D$ gibt an, wie schnell sich der Drehimpuls $\\vec L$ ändert, und zwar in welche Richtung. Zeigt es zur Seite, wandert der Drehimpulspfeil zur Seite.</p>",
    "name": "Drehmoment ändert den Drehimpuls",
    "tab": "verstehen",
    "titel": "Drehmoment ändert den Drehimpuls"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_\\text{P} = \\frac{m g r}{I\\,\\omega}"
    ],
    "grund": true,
    "html": "<p>Wie schnell die Achse im Kreis wandert ($\\omega_\\text{P}$), hängt von Masse $m$, Fallbeschleunigung $g$ und dem Abstand $r$ des Schwerpunkts von der Spitze ab. Im Nenner steht der Drehimpuls $I\\,\\omega$: Ein schneller Kreisel präzediert langsam.</p>",
    "name": "Präzessionsfrequenz",
    "tab": "verstehen",
    "titel": "Präzessionsfrequenz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{L} = \\tilde{I}\\,\\vec{\\omega}"
    ],
    "grund": true,
    "html": "<p>Der Drehimpuls $\\vec L$ ergibt sich aus der Winkelgeschwindigkeit $\\vec\\omega$ über den Trägheitstensor $\\tilde I$, eine Tabelle aus drei mal drei Zahlen, die die Massenverteilung beschreibt. Nur bei Drehung um eine Hauptachse zeigen $\\vec L$ und $\\vec\\omega$ in dieselbe Richtung.</p>",
    "name": "Trägheitstensor",
    "tab": "verstehen",
    "titel": "Trägheitstensor"
   },
   {
    "abschnitt": "Präzession",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_\\text{P} = \\frac{\\mathrm{d}\\phi}{\\mathrm{d}t} = \\frac{D}{L} = \\frac{m g r}{I\\,\\omega}"
    ],
    "html": "$$ \\omega_\\text{P} = \\frac{\\mathrm{d}\\phi}{\\mathrm{d}t} = \\frac{D}{L} = \\frac{m g r}{I\\,\\omega} $$\n<p>Je schneller der Kreisel dreht, desto langsamer präzediert er.\n$\\vec{\\omega}_\\text{P}$ zeigt entlang der Senkrechten.</p>",
    "name": "Präzession des schnellen Kreisels",
    "tab": "vertiefung",
    "titel": "Präzession des schnellen Kreisels"
   }
  ],
  "symbole": {
   "D": "Drehmoment",
   "E": "Rotationsenergie",
   "E_rot": "Rotationsenergie",
   "I": "Trägheitsmoment (bzw. Trägheitstensor)",
   "I_a": "Hauptträgheitsmoment a",
   "I_b": "Hauptträgheitsmoment b",
   "I_c": "Hauptträgheitsmoment c",
   "I_ij": "Komponente des Trägheitstensors",
   "I_xx": "Trägheitsmoment um die x-Achse",
   "I_xy": "Deviationsmoment (xy)",
   "I_xz": "Deviationsmoment (xz)",
   "I_yx": "Deviationsmoment (yx)",
   "I_yy": "Trägheitsmoment um die y-Achse",
   "I_yz": "Deviationsmoment (yz)",
   "I_zx": "Deviationsmoment (zx)",
   "I_zy": "Deviationsmoment (zy)",
   "I_zz": "Trägheitsmoment um die z-Achse",
   "I_⊥": "Trägheitsmoment um eine Achse senkrecht zur Figurenachse",
   "L": "Drehimpuls",
   "L_a": "Drehimpuls entlang Hauptachse a",
   "L_b": "Drehimpuls entlang Hauptachse b",
   "L_c": "Drehimpuls entlang Hauptachse c",
   "L_x": "x-Komponente des Drehimpulses",
   "L_y": "y-Komponente des Drehimpulses",
   "L_z": "z-Komponente des Drehimpulses",
   "R": "Vektor zum Trägheitsellipsoid (Länge 1/√I)",
   "T_P": "Dauer eines Präzessionsumlaufs",
   "a": "Hauptträgheitsachse a",
   "b": "Hauptträgheitsachse b",
   "c": "Hauptträgheitsachse c (beim symmetrischen Kreisel die Figurenachse; mit Dach: Einheitsvektor in dieser Richtung)",
   "e_a": "Einheitsvektor entlang Hauptachse a",
   "g": "Fallbeschleunigung",
   "i": "Index (x, y oder z)",
   "j": "Index (x, y oder z)",
   "m": "Masse",
   "r": "Ortsvektor (bzw. Abstand des Schwerpunkts vom Auflagepunkt)",
   "r_1,2": "Orte der beiden Massenpunkte",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "s": "Seitenlänge der Platte",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "α": "Winkel der Drehachse gegen die x-Achse (im Hauptachsensystem: gegen die Hauptachse a)",
   "β": "Winkel der Drehachse gegen die y-Achse (im Hauptachsensystem: gegen die Hauptachse b)",
   "γ": "Winkel der Drehachse gegen die z-Achse (im Hauptachsensystem: gegen die Hauptachse c; beim geneigten Kreisel: Winkel der Kreiselachse gegen die Senkrechte)",
   "π": "Kreiszahl π ≈ 3,14159",
   "φ": "Winkel, der die Lage des Massenelements auf dem Ring angibt",
   "ω": "Winkelgeschwindigkeit",
   "ω_N": "Nutationsfrequenz (Winkelgeschwindigkeit der Nutation)",
   "ω_P": "Präzessionsfrequenz (Winkelgeschwindigkeit der Präzession)",
   "ω_a": "Winkelgeschwindigkeit um Hauptachse a",
   "ω_b": "Winkelgeschwindigkeit um Hauptachse b",
   "ω_c": "Winkelgeschwindigkeit um Hauptachse c",
   "ω_i": "Komponente der Winkelgeschwindigkeit",
   "ω_j": "Komponente der Winkelgeschwindigkeit",
   "ω_x": "x-Komponente der Winkelgeschwindigkeit",
   "ω_y": "y-Komponente der Winkelgeschwindigkeit",
   "ω_z": "z-Komponente der Winkelgeschwindigkeit",
   "ω_⊥": "Anteil der Winkelgeschwindigkeit senkrecht zur Figurenachse",
   "ϕ": "Präzessionswinkel"
  }
 },
 "kreisprozesse": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "W = Q_1 - Q_2, \\qquad \\eta = \\frac{W}{Q_1}"
    ],
    "grund": true,
    "html": "<p>Die Arbeit $W$ ist die aufgenommene Wärme $Q_1$ minus die\nabgegebene Wärme $Q_2$. Der Wirkungsgrad $\\eta$ sagt, welcher Bruchteil von $Q_1$ als Arbeit herauskommt.</p>",
    "name": "Energiebilanz und Wirkungsgrad",
    "tab": "verstehen",
    "titel": "Energiebilanz und Wirkungsgrad"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\eta_\\text{C} = 1 - \\frac{T_2}{T_1}"
    ],
    "grund": true,
    "html": "<p>Die obere Grenze für jede Wärmekraftmaschine. Sie hängt nur\nvon den absoluten Temperaturen $T_1$ der heißen und $T_2$ der kalten Seite ab.</p>",
    "name": "Carnot-Wirkungsgrad",
    "tab": "verstehen",
    "titel": "Carnot-Wirkungsgrad"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\varepsilon_\\text{WP} = \\frac{Q_1}{W} \\le \\frac{T_1}{T_1 - T_2}"
    ],
    "grund": true,
    "html": "<p>Sie gibt an, wie viel Wärme $Q_1$ beim Haus ankommt, gemessen\nan der eingesetzten Arbeit $W$. Je kleiner der Temperaturunterschied, desto größer kann sie werden.</p>",
    "name": "Leistungszahl der Wärmepumpe",
    "tab": "verstehen",
    "titel": "Leistungszahl der Wärmepumpe"
   },
   {
    "abschnitt": "Kältemaschine und Wärmepumpe",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta U = 0",
     "\\eta \\le \\eta_\\text{C} = 1 - T_2/T_1",
     "\\eta = 1 - \\varepsilon^{1-\\gamma}"
    ],
    "html": "<p>Kreisprozess: $\\Delta U = 0$, $W = Q_1 - Q_2$,\n$\\eta = W/Q_1$. Zweiter Hauptsatz:\n$\\eta \\le \\eta_\\text{C} = 1 - T_2/T_1$. Carnot-Prozess = zwei\nIsothermen + zwei Adiabaten, im $T$-$S$-Diagramm ein Rechteck.\nOtto: $\\eta = 1 - \\varepsilon^{1-\\gamma}$. Wärmepumpe:\n$\\varepsilon_\\text{WP} \\le T_1/(T_1 - T_2)$, Kältemaschine:\n$\\varepsilon_\\text{K} \\le T_2/(T_1 - T_2)$.</p>",
    "name": "Kältemaschine und Wärmepumpe",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "P": "Leistung",
   "Q": "Wärme",
   "Q_1": "aufgenommene Wärme beim heißen Reservoir",
   "Q_2": "abgegebene Wärme an das kalte Reservoir",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "S": "Entropie",
   "T": "Temperatur",
   "T_1": "Temperatur des heißen Reservoirs",
   "T_2": "Temperatur des kalten Reservoirs",
   "U": "innere Energie",
   "V": "Volumen",
   "V_1": "Volumen im Zustand 1",
   "V_2": "Volumen im Zustand 2",
   "V_3": "Volumen im Zustand 3",
   "V_4": "Volumen im Zustand 4",
   "W": "geleistete bzw. aufgewendete Arbeit (Betrag)",
   "n": "Stoffmenge",
   "p": "Druck",
   "t": "Zeit",
   "γ": "Adiabatenexponent",
   "δ": "kleine Menge einer Prozessgröße",
   "ε": "Kompressionsverhältnis V_max/V_min (Otto) bzw. Leistungszahl ε_K und ε_WP",
   "η": "Wirkungsgrad"
  }
 },
 "kristallgitter": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec T = n_1\\vec a_1 + n_2\\vec a_2 + n_3\\vec a_3"
    ],
    "grund": true,
    "html": "<p>Jeder Gitterpunkt ist vom Ursprung aus über ganze\nVielfache $n_1, n_2, n_3$ der drei Grundvektoren $\\vec a_1, \\vec a_2, \\vec a_3$\nerreichbar. Verschiebt man den Kristall um ein solches $\\vec T$, sieht er genauso aus\nwie vorher.</p>",
    "name": "Gittervektor",
    "tab": "verstehen",
    "titel": "Gittervektor"
   },
   {
    "abschnitt": "Das reziproke Gitter",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\vec a_i \\cdot \\vec b_j = 2\\pi\\,\\delta_{ij}, \\qquad \\vec b_1 = \\frac{2\\pi}{V_Z}\\,\\vec a_2 \\times \\vec a_3 \\text{ (zyklisch)}, \\\\ \\mathrm{e}^{\\mathrm{i}\\vec G\\cdot\\vec T} = 1 \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\vec a_i \\cdot \\vec b_j = 2\\pi\\,\\delta_{ij}, \\qquad \\vec b_1 = \\frac{2\\pi}{V_Z}\\,\\vec a_2 \\times \\vec a_3 \\text{ (zyklisch)}, \\\\ \\mathrm{e}^{\\mathrm{i}\\vec G\\cdot\\vec T} = 1 \\end{gathered} $$</p>\n<p>Die Vektoren $\\vec G$ sind genau die Wellenvektoren, die in der Fourier-Reihe einer gitterperiodischen Funktion vorkommen.</p>",
    "name": "Reziprokes Gitter",
    "tab": "vertiefung",
    "titel": "Reziprokes Gitter"
   },
   {
    "abschnitt": "Netzebenen und Millersche Indizes",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} d_{hkl} = \\frac{2\\pi}{|\\vec G_{hkl}|}, \\\\ \\text{kubisch: } d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} d_{hkl} = \\frac{2\\pi}{|\\vec G_{hkl}|}, \\\\ \\text{kubisch: } d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}} \\end{gathered} $$</p>\n<p>$\\vec G_{hkl}$ steht senkrecht auf den Ebenen $(hkl)$.</p>",
    "name": "Netzebenenabstand",
    "tab": "vertiefung",
    "titel": "Netzebenenabstand"
   }
  ],
  "symbole": {
   "A": "Würfelkante des reziproken fcc-Gitters",
   "G": "reziproker Gittervektor",
   "G_hkl": "reziproker Gittervektor senkrecht zu den Ebenen (hkl)",
   "M": "molare Masse",
   "N_A": "Avogadro-Konstante",
   "T": "Gittervektor (Translationsvektor)",
   "V_Z": "Volumen der Elementarzelle (mit Stern: Volumen der Elementarzelle des reziproken Gitters)",
   "a": "Gitterkonstante",
   "a_1": "erster Basisvektor des Gitters",
   "a_2": "zweiter Basisvektor des Gitters",
   "a_3": "dritter Basisvektor des Gitters",
   "a_i": "Basisvektor des Gitters",
   "b": "zweite Gitterkonstante",
   "b_1": "erster Basisvektor des reziproken Gitters",
   "b_2": "zweiter Basisvektor des reziproken Gitters",
   "b_3": "dritter Basisvektor des reziproken Gitters",
   "b_i": "Basisvektor des reziproken Gitters",
   "b_j": "Basisvektor des reziproken Gitters",
   "c": "dritte Gitterkonstante (beim hexagonalen Gitter die Höhe der Zelle)",
   "d": "Netzebenenabstand",
   "d_111": "Abstand der Ebenen (111)",
   "d_220": "Abstand der Ebenen (220)",
   "d_400": "Abstand der Ebenen (400)",
   "d_hkl": "Abstand benachbarter Netzebenen (hkl)",
   "e": "Eulersche Zahl",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "gitterperiodische Eigenschaft des Kristalls",
   "h": "erster Millerscher Index",
   "j": "Nummer des Atoms in der Basis",
   "k": "zweiter Millerscher Index; als Vektor: Wellenvektor",
   "l": "dritter Millerscher Index",
   "m": "ganze Zahl",
   "n": "Elektronendichte bzw. Teilchendichte",
   "n_1": "ganze Zahl",
   "n_2": "ganze Zahl",
   "n_3": "ganze Zahl",
   "n_G": "Fourier-Koeffizient der Dichte",
   "n_m": "Fourier-Koeffizient der Dichte",
   "n_−m": "Fourier-Koeffizient zu −m",
   "r": "Ort (als Vektor) bzw. Kugelradius",
   "r_+": "Radius des Kations",
   "r_j": "Lage des Atoms j der Basis",
   "r_−": "Radius des Anions",
   "u": "erster Richtungsindex",
   "v": "zweiter Richtungsindex",
   "w": "dritter Richtungsindex",
   "x": "x-Koordinate",
   "x_j": "Koordinate des Basisatoms j längs a₁",
   "y": "y-Koordinate",
   "y_j": "Koordinate des Basisatoms j längs a₂",
   "z": "Koordinationszahl bzw. z-Koordinate",
   "z_j": "Koordinate des Basisatoms j längs a₃",
   "α": "Winkel zwischen b- und c-Achse",
   "β": "Winkel zwischen a- und c-Achse",
   "γ": "Winkel zwischen a- und b-Achse",
   "δ_ij": "Kronecker-Delta",
   "θ": "Glanzwinkel (Bragg-Winkel)",
   "θ_111": "Bragg-Winkel der Ebenen (111)",
   "θ_220": "Bragg-Winkel der Ebenen (220)",
   "θ_400": "Bragg-Winkel der Ebenen (400)",
   "λ": "Wellenlänge",
   "π": "Kreiszahl",
   "φ": "Drehwinkel",
   "ϱ": "Dichte"
  }
 },
 "kurvenintegrale": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_C f\\,\\mathrm{d}s = \\int_{t_1}^{t_2} f\\big(\\vec r(t)\\big)\\,|\\dot{\\vec r}(t)|\\,\\mathrm{d}t",
     "W = \\int_C \\vec F\\cdot\\mathrm{d}\\vec r = \\int_{t_1}^{t_2} \\vec F\\big(\\vec r(t)\\big)\\cdot\\dot{\\vec r}(t)\\,\\mathrm{d}t",
     "\\vec F = -\\nabla V: \\qquad \\int_C \\vec F\\cdot\\mathrm{d}\\vec r = V(P_1) - V(P_2)",
     "\\begin{gathered} \\Phi = \\int_S \\vec F\\cdot\\mathrm{d}\\vec A = \\int_S \\vec F\\cdot\\hat n\\,\\mathrm{d}A \\\\ M = \\int_K \\rho_m\\,\\mathrm{d}V \\end{gathered}"
    ],
    "html": "$$ \\int_C f\\,\\mathrm{d}s = \\int_{t_1}^{t_2} f\\big(\\vec r(t)\\big)\\,|\\dot{\\vec r}(t)|\\,\\mathrm{d}t $$\n$$ W = \\int_C \\vec F\\cdot\\mathrm{d}\\vec r = \\int_{t_1}^{t_2} \\vec F\\big(\\vec r(t)\\big)\\cdot\\dot{\\vec r}(t)\\,\\mathrm{d}t $$\n$$ \\vec F = -\\nabla V: \\qquad \\int_C \\vec F\\cdot\\mathrm{d}\\vec r = V(P_1) - V(P_2) $$\n$$ \\begin{gathered} \\Phi = \\int_S \\vec F\\cdot\\mathrm{d}\\vec A = \\int_S \\vec F\\cdot\\hat n\\,\\mathrm{d}A \\\\ M = \\int_K \\rho_m\\,\\mathrm{d}V \\end{gathered} $$",
    "name": "Kurven-, Flächen- und Volumenintegrale",
    "tab": "verstehen",
    "titel": "Kurven-, Flächen- und Volumenintegrale"
   },
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Kurven-, Flächen- und Volumenintegrale zerlegen ein Gebiet in\nkleine Stücke und summieren die Beiträge. Einen Weg beschreibt\nman durch einen Parameter. Das Kurvenintegral eines Kraftfelds\nist die Arbeit, und dabei zählt nur der Anteil der Kraft entlang\ndes Weges. Ist das Feld der Gradient eines Potentials, hängt die\nArbeit nur von Start und Ziel ab. Der Fluss misst, wie viel eines\nFeldes senkrecht durch eine Fläche tritt; dafür bekommt jedes\nFlächenstück eine Normale. Volumenintegrale summieren Dichten zu\nMasse oder Ladung. In krummlinigen Koordinaten muss man die Größe\nder kleinen Stücke umrechnen, und genau dafür sind die Faktoren\n$\\rho$, $R^2\\sin\\vartheta$ und $r^2\\sin\\vartheta$ da.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "A": "Flächeninhalt",
   "C": "Kurve (Weg), über die integriert wird",
   "E": "elektrisches Feld",
   "F": "Vektorfeld, z. B. eine Kraft",
   "F_x": "x-Komponente des Feldes F",
   "F_y": "y-Komponente des Feldes F",
   "F_z": "z-Komponente des Feldes F",
   "H": "Skalenhöhe der Atmosphäre",
   "J": "Jacobi-Matrix (Ableitungen der kartesischen nach den neuen Koordinaten)",
   "K": "Körper (Volumen), über den integriert wird",
   "L": "Länge des Weges",
   "M": "Masse",
   "P_1": "Anfangspunkt des Weges",
   "P_2": "Endpunkt des Weges",
   "Q": "elektrische Ladung",
   "R": "Radius",
   "S": "Fläche, über die integriert wird",
   "V": "potentielle Energie; in dV: Volumen",
   "W": "Arbeit",
   "a": "untere Grenze des Intervalls",
   "b": "obere Grenze des Intervalls",
   "e": "Eulersche Zahl",
   "e_r": "Einheitsvektor vom Ursprung weg",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "e_ρ": "Einheitsvektor von der z-Achse weg",
   "e_φ": "Einheitsvektor in Umlaufrichtung um die z-Achse",
   "e_ϑ": "Einheitsvektor in Richtung wachsender Polarwinkel",
   "f": "Skalarfeld (eine Zahl an jedem Ort); bei f(x): Funktion von x",
   "f′": "Ableitung von f (Funktion von x)",
   "g": "Fallbeschleunigung",
   "h": "Höhe",
   "h′": "Ableitung von h (Hilfsfunktion von z)",
   "m": "Masse",
   "n": "Normaleneinheitsvektor (senkrecht auf der Fläche)",
   "r": "Ortsvektor; ohne Pfeil: Abstand vom Ursprung",
   "s": "Weglänge entlang der Kurve",
   "t": "Parameter der Kurve (oft die Zeit)",
   "t_1": "Parameterwert am Anfang des Weges",
   "t_2": "Parameterwert am Ende des Weges",
   "u": "erster Parameter der Fläche",
   "u_1": "erste krummlinige Koordinate",
   "u_2": "zweite krummlinige Koordinate",
   "u_3": "dritte krummlinige Koordinate",
   "v": "zweiter Parameter der Fläche",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate (Höhe)",
   "Φ": "Fluss des Feldes F durch die Fläche S",
   "α": "Winkel zwischen Feld und Flächennormale",
   "ε_0": "elektrische Feldkonstante",
   "π": "Kreiszahl 3,14159…",
   "ρ": "Abstand von der z-Achse (Zylinderkoordinate)",
   "ρ_0": "Luftdichte am Boden",
   "ρ_m": "Massendichte (Masse pro Volumen)",
   "ρ_q": "Ladungsdichte (Ladung pro Volumen)",
   "φ": "Azimutwinkel um die z-Achse",
   "ϑ": "Polarwinkel, gemessen von der z-Achse",
   "◌̄": "Mittelwert"
  }
 },
 "lagrange": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "L = T - V"
    ],
    "grund": true,
    "html": "<p>Bewegungsenergie $T$ minus Lageenergie $V$,\nbeide durch die verallgemeinerten Koordinaten ausgedrückt.</p>",
    "name": "Lagrange-Funktion",
    "tab": "verstehen",
    "titel": "Lagrange-Funktion"
   },
   {
    "abschnitt": "Die Lagrange-Gleichungen zweiter Art",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} L(q, \\dot{q}, t) = T - V, \\qquad \\frac{\\mathrm{d}}{\\mathrm{d}t}\\frac{\\partial L}{\\partial\\dot{q}_j} - \\frac{\\partial L}{\\partial q_j} = 0, \\\\ j = 1, \\dots, f . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} L(q, \\dot{q}, t) = T - V, \\qquad \\frac{\\mathrm{d}}{\\mathrm{d}t}\\frac{\\partial L}{\\partial\\dot{q}_j} - \\frac{\\partial L}{\\partial q_j} = 0, \\\\ j = 1, \\dots, f . \\end{gathered} $$\n<p>Voraussetzungen: holonome Zwangsbedingungen und Kräfte, die sich aus\neinem (generalisierten) Potential ableiten lassen. Die Gleichungen\nhaben in jedem Satz generalisierter Koordinaten dieselbe Form (sie sind\nforminvariant unter Punkttransformationen\n$q \\to \\tilde{q}(q, t)$).</p>",
    "name": "Lagrange-Gleichungen zweiter Art",
    "tab": "vertiefung",
    "titel": "Lagrange-Gleichungen zweiter Art"
   },
   {
    "abschnitt": "Die Lagrange-Gleichungen zweiter Art",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ol>\n<li>Freiheitsgrade zählen und passende generalisierte Koordinaten\n$q_j$ wählen.</li>\n<li>Ortsvektoren und Geschwindigkeiten durch $q_j$, $\\dot{q}_j$ (und\n$t$) ausdrücken.</li>\n<li>$L = T - V$ als Funktion von $q$, $\\dot{q}$, $t$ aufschreiben.</li>\n<li>Für jedes $q_j$ die Lagrange-Gleichung bilden, lösen und\nphysikalisch deuten.</li>\n</ol>",
    "name": "Rezept",
    "tab": "vertiefung",
    "titel": "Rezept"
   },
   {
    "abschnitt": "Variationsrechnung und das Hamiltonsche Prinzip",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} S[q] = \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,\\mathrm{d}t, \\qquad \\delta S = 0 \\\\ \\text{bei festen } q(t_1),\\ q(t_2) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} S[q] = \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,\\mathrm{d}t, \\qquad \\delta S = 0 \\\\ \\text{bei festen } q(t_1),\\ q(t_2) . \\end{gathered} $$\n<p>Die Bewegung eines mechanischen Systems zwischen $t_1$ und $t_2$\nverläuft so, dass die Wirkung stationär ist. Daraus folgen die\nLagrange-Gleichungen zweiter Art. Die Wirkung hat die Einheit\n$\\mathrm{J\\,s}$.</p>",
    "name": "Hamiltonsches Prinzip (Prinzip der stationären Wirkung)",
    "tab": "vertiefung",
    "titel": "Hamiltonsches Prinzip (Prinzip der stationären Wirkung)"
   }
  ],
  "symbole": {
   "A": "Vektorpotential",
   "B": "magnetische Flussdichte",
   "D": "Dissipationsfunktion (Rayleigh)",
   "E": "elektrische Feldstärke",
   "F": "Kraft (in der Variationsrechnung: Integrand des Funktionals)",
   "F_N": "Normalkraft",
   "F_i": "eingeprägte Kraft auf Massenpunkt i",
   "I": "Funktional (ordnet einer Funktion eine Zahl zu)",
   "L": "Lagrange-Funktion (T − V)",
   "L′": "andere Lagrange-Funktion mit denselben Bewegungsgleichungen",
   "M": "Masse der Rolle",
   "N": "Anzahl der Massenpunkte",
   "Q_j": "generalisierte Kraft",
   "R": "Radius des Rings",
   "S": "Wirkung",
   "S_Probe": "Wirkung der Probebahn",
   "S_echt": "Wirkung der echten Bahn",
   "T": "kinetische Energie",
   "U": "generalisiertes (geschwindigkeitsabhängiges) Potential",
   "V": "potentielle Energie",
   "X": "Ort des Keils",
   "Z": "Zwangskraft",
   "Z_i": "Zwangskraft auf Massenpunkt i",
   "a": "Koeffizienten der Zwangsbedingung",
   "a_ij": "Koeffizient der differentiellen Zwangsbedingung",
   "a_il": "Koeffizient der differentiellen Zwangsbedingung",
   "a_r": "radiale Komponente des Koeffizientenvektors",
   "a_θ": "Winkelkomponente des Koeffizientenvektors",
   "b_i": "Zeit-Koeffizient der differentiellen Zwangsbedingung",
   "c": "Konstante",
   "e": "elektrische Ladung",
   "e_r": "radialer Einheitsvektor",
   "f": "Anzahl der Freiheitsgrade (bzw. Funktion f(q, t) im Eichterm)",
   "f_i": "i-te Zwangsbedingung",
   "g": "Fallbeschleunigung",
   "h": "Betrag der Reibungskraft",
   "h_i": "Betrag der Reibungskraft auf Massenpunkt i",
   "i": "Nummer des Massenpunkts bzw. der Zwangsbedingung",
   "j": "Nummer der generalisierten Koordinate",
   "k": "Anzahl der Zwangsbedingungen",
   "m": "Masse",
   "m_1": "Masse des Wagens",
   "m_2": "Masse des Pendelkörpers",
   "m_i": "Masse des i-ten Massenpunkts",
   "n": "Drehzahl",
   "q": "generalisierte Koordinate",
   "q_1": "erste generalisierte Koordinate",
   "q_f": "letzte generalisierte Koordinate",
   "q_j": "j-te generalisierte Koordinate",
   "q_k": "k-te generalisierte Koordinate",
   "q_l": "l-te generalisierte Koordinate",
   "r": "Ortsvektor",
   "r_1": "Ort von Massenpunkt 1",
   "r_N": "Ort von Massenpunkt N",
   "r_i": "Ort des i-ten Massenpunkts (mit Punkten: seine Geschwindigkeit bzw. Beschleunigung)",
   "s": "Dehnung der Feder in der Ruhelage",
   "t": "Zeit",
   "t_1": "Anfangszeitpunkt",
   "t_2": "Endzeitpunkt",
   "u": "Geschwindigkeit, mit der der Faden verkürzt wird",
   "v": "Geschwindigkeit",
   "v_i": "Geschwindigkeit von Massenpunkt i",
   "v′": "Geschwindigkeit, über die integriert wird",
   "x": "x-Koordinate (in der Variationsrechnung: unabhängige Variable)",
   "x_1": "Ort des Wagens (in der Variationsrechnung: linker Rand)",
   "x_2": "x-Koordinate des Pendelkörpers (in der Variationsrechnung: rechter Rand)",
   "x_A": "Ort der Aufhängung",
   "y": "y-Koordinate (in der Variationsrechnung: gesuchte Funktion y(x))",
   "y_1": "y-Koordinate des Wagens bzw. Randwert",
   "y_2": "y-Koordinate des Pendelkörpers bzw. Randwert",
   "y_i": "i-te gesuchte Funktion",
   "y′": "Ableitung von y nach x, also die Steigung der Kurve",
   "y′′": "zweite Ableitung von y nach x",
   "z": "Höhe",
   "α": "Neigungswinkel des Keils",
   "γ": "Reibungskoeffizient",
   "δ": "virtuelle Verrückung bzw. Variation",
   "ε": "kleiner Parameter der Variation",
   "η": "Abweichungsfunktion (verschwindet an den Rändern)",
   "η′": "Ableitung von η (Abweichungsfunktion)",
   "θ": "Winkel der Perle auf dem Ring",
   "λ": "Lagrange-Multiplikator",
   "λ_i": "Lagrange-Multiplikator der i-ten Zwangsbedingung",
   "μ_G": "Gleitreibungszahl",
   "π": "Kreiszahl π ≈ 3,14159",
   "τ": "auf 0 bis 1 normierte Zeit",
   "φ": "Winkel",
   "φ_1": "Winkel des ersten Pendels",
   "φ_2": "Winkel des zweiten Pendels",
   "ω": "Winkelgeschwindigkeit",
   "ω_k": "kritische Winkelgeschwindigkeit",
   "ϕ": "elektrisches Potential"
  }
 },
 "laser": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "h\\nu = E_2 - E_1"
    ],
    "grund": true,
    "html": "<p>Springt ein Elektron vom Niveau $E_2$\nauf $E_1$, trägt das ausgesandte Licht genau diese Energiedifferenz. Die Frequenz $\\nu$\nliegt damit fest, $h$ ist die Planck-Konstante.</p>",
    "name": "Energie eines Lichtteilchens",
    "tab": "verstehen",
    "titel": "Energie eines Lichtteilchens"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I(z) = I_0\\,e^{gz}"
    ],
    "grund": true,
    "html": "<p>Die Intensität wächst auf der Strecke $z$\nexponentiell an. Die Verstärkung $g$ ist nur dann positiv, wenn mehr Atome im oberen als\nim unteren Zustand sitzen.</p>",
    "name": "Verstärkung im Lasermedium",
    "tab": "verstehen",
    "titel": "Verstärkung im Lasermedium"
   },
   {
    "abschnitt": "Absorption und Emission: Einstein-Koeffizienten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "g_1 B_{12} = g_2 B_{21}, \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}"
    ],
    "html": "<p>$$ g_1 B_{12} = g_2 B_{21}, \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3} $$\nOhne Entartung ist $B_{12} = B_{21}$: Absorption und stimulierte Emission sind gleich wahrscheinlich.\nSpontane Emission wird zu hohen Frequenzen hin mit $\\nu^3$ immer wichtiger.</p>",
    "name": "Einstein-Relationen",
    "tab": "vertiefung",
    "titel": "Einstein-Relationen"
   },
   {
    "abschnitt": "Resonator und Laserschwelle",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} R_1R_2\\,e^{2(g - \\alpha_\\text{V})L} = 1 \\\\ \\Leftrightarrow\\quad g_\\text{th} = \\alpha_\\text{V} + \\frac{1}{2L}\\,\\ln\\frac{1}{R_1R_2} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} R_1R_2\\,e^{2(g - \\alpha_\\text{V})L} = 1 \\\\ \\Leftrightarrow\\quad g_\\text{th} = \\alpha_\\text{V} + \\frac{1}{2L}\\,\\ln\\frac{1}{R_1R_2} \\end{gathered} $$\nUnterhalb von $g_\\text{th}$ leuchtet das Medium nur spontan, oberhalb wächst die Welle im Resonator an.</p>",
    "name": "Laserschwelle",
    "tab": "vertiefung",
    "titel": "Laserschwelle"
   },
   {
    "abschnitt": "Transversale Moden und der Gaußstrahl",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\theta = \\frac{w_0}{z_\\text{R}} = \\frac{\\lambda}{\\pi w_0}, \\qquad \\theta\\,w_0 = M^2\\,\\frac{\\lambda}{\\pi}"
    ],
    "html": "<p>$$ \\theta = \\frac{w_0}{z_\\text{R}} = \\frac{\\lambda}{\\pi w_0}, \\qquad \\theta\\,w_0 = M^2\\,\\frac{\\lambda}{\\pi} $$\nEine enge Taille bedeutet große Divergenz und umgekehrt. Das Produkt aus Taille und Divergenz heißt\nStrahlparameterprodukt; der Faktor $M^2 \\ge 1$ misst, wie weit ein realer Strahl vom idealen Gaußstrahl\n($M^2 = 1$) abweicht.</p>",
    "name": "Divergenz des Gaußstrahls",
    "tab": "vertiefung",
    "titel": "Divergenz des Gaußstrahls"
   },
   {
    "abschnitt": "Kurze Pulse",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\mathrm{d}I/\\mathrm{d}z = \\sigma\\,(N_2 - \\tfrac{g_2}{g_1}N_1)\\,I"
    ],
    "html": "<p>Verstärkung durch stimulierte Emission, $\\mathrm{d}I/\\mathrm{d}z = \\sigma\\,(N_2 - \\tfrac{g_2}{g_1}N_1)\\,I$, setzt\nBesetzungsinversion voraus, die sich durch optisches Pumpen nur mit mindestens drei Niveaus erreichen lässt. Der Resonator schwingt\nan, wenn $R_1R_2\\,e^{2(g - \\alpha_\\text{V})L} \\ge 1$. Er lässt nur Frequenzen im Abstand $c_0/(2nL)$ zu und formt\neinen Gaußstrahl mit der Divergenz $\\lambda/(\\pi w_0)$.</p>",
    "name": "Laser auf einen Blick",
    "tab": "vertiefung",
    "titel": "Laser auf einen Blick"
   }
  ],
  "symbole": {
   "A": "Element der ABCD-Matrix",
   "A_21": "Einstein-Koeffizient der spontanen Emission",
   "B": "Element der ABCD-Matrix",
   "B_12": "Einstein-Koeffizient der Absorption",
   "B_21": "Einstein-Koeffizient der stimulierten Emission",
   "C": "Element der ABCD-Matrix",
   "D": "Element der ABCD-Matrix",
   "E": "elektrisches Feld",
   "E_0": "Amplitude des elektrischen Feldes",
   "E_1": "Energie des unteren Niveaus",
   "E_2": "Energie des oberen Niveaus",
   "I": "Intensität",
   "I_0": "Intensität am Anfang bzw. in der Strahlmitte",
   "L": "Resonatorlänge",
   "M": "Strahlqualitätsfaktor (M² = 1 beim idealen Gaußstrahl)",
   "N": "Gesamtdichte der aktiven Atome",
   "N_1": "Besetzungsdichte des unteren Niveaus",
   "N_2": "Besetzungsdichte des oberen Niveaus",
   "P": "Leistung",
   "R": "Krümmungsradius der Wellenfront",
   "R_1": "Reflexionsgrad des ersten Spiegels",
   "R_2": "Reflexionsgrad des Auskoppelspiegels",
   "T": "Temperatur",
   "W_p": "Pumprate pro Atom im Grundzustand",
   "c": "Lichtgeschwindigkeit",
   "c_0": "Lichtgeschwindigkeit im Vakuum",
   "e": "Eulersche Zahl",
   "f": "Brennweite der Linse",
   "g": "Verstärkungskoeffizient (pro Länge)",
   "g_1": "Entartungsgrad (statistisches Gewicht) des unteren Niveaus",
   "g_2": "Entartungsgrad (statistisches Gewicht) des oberen Niveaus",
   "g_th": "Verstärkungskoeffizient an der Schwelle",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit",
   "k": "Wellenzahl 2π/λ",
   "k_B": "Boltzmann-Konstante",
   "m": "ganze Zahl (Ordnung der Mode)",
   "n": "Brechzahl",
   "q": "komplexer Strahlparameter",
   "q′": "komplexer Strahlparameter hinter der Linse bzw. dem optischen Element",
   "r_1": "Krümmungsradius des ersten Spiegels",
   "r_2": "Krümmungsradius des zweiten Spiegels",
   "w": "spektrale Energiedichte des Strahlungsfeldes",
   "w_0": "Strahlradius an der Taille",
   "w′_0": "Strahlradius an der neuen Taille hinter der Linse",
   "z": "Ort längs der Strahlachse",
   "z_R": "Rayleigh-Länge",
   "z′_R": "Rayleigh-Länge des fokussierten Strahls",
   "α_V": "Verluste im Medium pro Länge",
   "ζ": "Gouy-Phase",
   "θ": "halber Divergenzwinkel des Strahls",
   "λ": "Wellenlänge",
   "λ_0": "Wellenlänge im Vakuum",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ν": "Frequenz des Lichts",
   "ν_0": "Mittenfrequenz des Übergangs",
   "ν_D": "Dopplerbreite der Linie (Halbwertsbreite)",
   "ν_m": "Frequenz der m-ten Resonatormode",
   "π": "Kreiszahl",
   "ρ": "Abstand von der Strahlachse",
   "σ": "Wirkungsquerschnitt der stimulierten Emission",
   "τ": "Lebensdauer des oberen Laserniveaus"
  }
 },
 "laurent": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_{|z - z_0| = \\rho} f(z)\\,\\mathrm dz = 2\\pi\\mathrm i\\,a_{-1}"
    ],
    "grund": true,
    "html": "<p>Von der ganzen\nLaurentreihe trägt nur der Koeffizient von $1/(z - z_0)$ bei.</p>",
    "name": "Umlauf um eine Singularität",
    "tab": "verstehen",
    "titel": "Umlauf um eine Singularität"
   },
   {
    "abschnitt": "Was misst ein Umlauf?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Eine Laurentreihe enthält auch negative Potenzen und gilt in\neinem Kreisring. Dieselbe Funktion hat in verschiedenen Ringen\nverschiedene Reihen.</li>\n<li>Am Hauptteil erkennt man die Art einer isolierten\nSingularität: keiner (hebbar), endlich viele Terme (Pol),\nunendlich viele (wesentlich).</li>\n<li>Ein Umlauf um die Singularität ergibt $2\\pi\\mathrm i$ mal den\nKoeffizienten $a_{-1}$, das Residuum.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Der Satz von Laurent",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "f(z) = \\sum_{n=-\\infty}^{\\infty} a_n (z - z_0)^n \\quad\\text{auf } A_{r,R}(z_0) ,",
     "a_n = \\frac{1}{2\\pi\\mathrm i}\\oint_{|z - z_0| = \\rho} \\frac{f(z)}{(z - z_0)^{n+1}}\\,\\mathrm dz ."
    ],
    "html": "<p>Ist $f$ holomorph auf $A_{r,R}(z_0)$, so gibt es genau eine Folge\n$(a_n)_{n \\in \\mathbb Z}$ mit</p>\n$$ f(z) = \\sum_{n=-\\infty}^{\\infty} a_n (z - z_0)^n \\quad\\text{auf } A_{r,R}(z_0) , $$\n<p>und für jedes $\\rho \\in (r, R)$ ist</p>\n$$ a_n = \\frac{1}{2\\pi\\mathrm i}\\oint_{|z - z_0| = \\rho} \\frac{f(z)}{(z - z_0)^{n+1}}\\,\\mathrm dz . $$",
    "name": "Laurent-Entwicklung",
    "tab": "vertiefung",
    "titel": "Satz (Laurent-Entwicklung)"
   },
   {
    "abschnitt": "Isolierte Singularitäten",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<div class=\"tabelle-huelle\">\n<table>\n<thead><tr><th>Art</th><th>Hauptteil</th><th>Verhalten bei $z \\to z_0$</th><th>Beispiel</th></tr></thead>\n<tbody>\n<tr><td>hebbar</td><td>$a_n = 0$ für alle $n \\lt 0$</td><td>$f$ beschränkt</td><td>$\\sin z/z$</td></tr>\n<tr><td>Pol der Ordnung $m$</td><td>$a_{-m} \\ne 0$, $a_n = 0$ für $n \\lt -m$</td><td>$|f| \\to \\infty$</td><td>$1/z^m$</td></tr>\n<tr><td>wesentlich</td><td>unendlich viele $a_n \\ne 0$, $n \\lt 0$</td><td>Bild jeder Umgebung dicht</td><td>$\\mathrm e^{1/z}$</td></tr>\n</tbody>\n</table>\n</div>",
    "name": "Klassifikation",
    "tab": "vertiefung",
    "titel": "Satz (Klassifikation)"
   },
   {
    "abschnitt": "Isolierte Singularitäten",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Hat $f$ in $z_0$ eine wesentliche Singularität, so ist für jedes\n$\\varepsilon \\gt 0$ das Bild der punktierten Scheibe\n$0 \\lt |z - z_0| \\lt \\varepsilon$ dicht in $\\mathbb C$: $f$ kommt dort\njedem Wert beliebig nahe.</p>",
    "name": "Satz von Casorati-Weierstraß",
    "tab": "vertiefung",
    "titel": "Satz von Casorati-Weierstraß"
   },
   {
    "abschnitt": "Umlaufintegral und Residuum",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\oint_{|z - z_0| = \\rho} f\\,\\mathrm dz = 2\\pi\\mathrm i\\,a_{-1}"
    ],
    "html": "<p>Das Residuum $a_{-1}$ ist der einzige Koeffizient der Laurentreihe,\nder ein Umlaufintegral überlebt:\n$\\oint_{|z - z_0| = \\rho} f\\,\\mathrm dz = 2\\pi\\mathrm i\\,a_{-1}$. Eine hebbare\nSingularität hat das Residuum null; ein Pol höherer Ordnung oder eine\nwesentliche Singularität kann ebenfalls das Residuum null haben, etwa\n$1/z^2$.</p>",
    "name": "Umlaufintegral und Residuum",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A_0,R": "punktierte Kreisscheibe um z₀",
   "A_r,R": "Kreisring mit innerem Radius r und äußerem Radius R",
   "E_x": "Feldkomponente in x-Richtung",
   "E_y": "Feldkomponente in y-Richtung",
   "F": "komplexes Potential",
   "M_0": "Gesamtladung pro Länge (Monopol)",
   "M_1": "komplexes Dipolmoment",
   "M_2": "komplexes Quadrupolmoment",
   "M_n": "n-tes Multipolmoment (komplex)",
   "P": "Polynom",
   "R": "äußerer Radius des Kreisrings",
   "U": "Anströmgeschwindigkeit",
   "a": "halber Drahtabstand",
   "a_0": "konstanter Koeffizient der Laurentreihe",
   "a_n": "n-ter Laurentkoeffizient",
   "a_−1": "Koeffizient von 1/(z − z₀); bei einer isolierten Singularität z₀ das Residuum",
   "a_−k": "Koeffizient von 1/(z − z₀)ᵏ",
   "a_−m": "niedrigster Koeffizient des Hauptteils bei einem Pol der Ordnung m",
   "a_−n": "Koeffizient von 1/(z − z₀)ⁿ im Hauptteil",
   "d": "Abstand der beiden Drähte",
   "e": "Eulersche Zahl",
   "f": "Funktion",
   "g": "regulärer Teil bzw. Hilfsfunktion",
   "h": "Hilfsfunktion",
   "h′": "Ableitung von h (Hilfsfunktion)",
   "i": "imaginäre Einheit",
   "k": "Laufindex",
   "m": "Ordnung des Pols bzw. der Nullstelle",
   "n": "Index der Reihe bzw. Windungszahl n(γ, z)",
   "p": "holomorphe Funktion im Zähler",
   "q": "holomorphe Funktion im Nenner",
   "q′": "Ableitung von q (holomorphe Funktion im Nenner)",
   "r": "innerer Radius des Kreisrings",
   "s": "Radius des inneren Integrationskreises",
   "t": "Radius des äußeren Integrationskreises",
   "w": "Integrationsvariable bzw. Wert der Funktion",
   "x": "reelle Variable",
   "y": "Imaginärteil von z",
   "z": "komplexe Zahl, Punkt der Ebene",
   "z_0": "Entwicklungspunkt bzw. Singularität",
   "z_k": "Ort des k-ten Drahtes",
   "γ": "geschlossener Weg",
   "γ_D": "Dämpfungskonstante",
   "δ": "kleiner positiver Abstand",
   "ε": "Radius der punktierten Umgebung",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Ladung pro Länge",
   "λ_k": "Ladung pro Länge des k-ten Drahtes",
   "π": "Kreiszahl",
   "ρ": "Radius des Integrationskreises",
   "χ": "Antwortfunktion des Oszillators",
   "ω_+": "Pol der Antwortfunktion bei positiver Frequenz",
   "ω_0": "Eigenkreisfrequenz",
   "ω_−": "Pol der Antwortfunktion bei negativer Frequenz"
  }
 },
 "lineare-abbildungen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f(\\lambda u + \\mu v) = \\lambda f(u) + \\mu f(v)"
    ],
    "grund": true,
    "html": "<p>Eine Mischung von Vektoren wird\nauf dieselbe Mischung der Bilder abgebildet.</p>",
    "name": "Linearität",
    "tab": "verstehen",
    "titel": "Linearität"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} A = \\bigl(f(e_1) \\;\\; f(e_2) \\;\\; \\cdots \\;\\; f(e_n)\\bigr) \\\\ f(v) = A\\,v \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Spalten sind die\nBilder der Basisvektoren; das Bild eines beliebigen Vektors ist\nMatrix mal Spalte.</p>",
    "name": "Matrix einer Abbildung",
    "tab": "verstehen",
    "titel": "Matrix einer Abbildung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} A_{g \\circ f} = A_g\\,A_f \\\\ A\\,B \\ne B\\,A \\text{ im Allgemeinen} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Matrix der\nHintereinanderausführung ist das Produkt der Matrizen; die\nReihenfolge zählt.</p>",
    "name": "Matrixprodukt",
    "tab": "verstehen",
    "titel": "Matrixprodukt"
   },
   {
    "abschnitt": "Lineare Abbildungen",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "f(u + v) = f(u) + f(v), \\qquad f(\\lambda v) = \\lambda f(v) ."
    ],
    "html": "<p>Eine Abbildung $f: V \\to W$ heißt <strong>linear</strong>\n(oder <strong>Homomorphismus</strong>), wenn für alle\n$u, v \\in V$ und $\\lambda \\in K$ gilt</p>\n$$ f(u + v) = f(u) + f(v), \\qquad f(\\lambda v) = \\lambda f(v) . $$\n<p>Gleichwertig: $f(\\lambda u + \\mu v) = \\lambda f(u) + \\mu f(v)$.\nEine bijektive lineare Abbildung heißt\n<strong>Isomorphismus</strong>, eine lineare Abbildung $V \\to V$\n<strong>Endomorphismus</strong>, ein bijektiver Endomorphismus\n<strong>Automorphismus</strong>.</p>",
    "name": "Lineare Abbildung",
    "tab": "vertiefung",
    "titel": "Definition (lineare Abbildung)"
   },
   {
    "abschnitt": "Festlegung durch die Bilder einer Basis",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "f(v_i) = w_i"
    ],
    "html": "<p>Sei $(v_1, \\dots, v_n)$ eine Basis von $V$ und\n$w_1, \\dots, w_n \\in W$ beliebig. Dann gibt es genau eine lineare\nAbbildung $f: V \\to W$ mit $f(v_i) = w_i$ für alle $i$.</p>",
    "name": "Basisbilder",
    "tab": "vertiefung",
    "titel": "Satz (Basisbilder)"
   },
   {
    "abschnitt": "Kern, Bild und Dimensionsformel",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\operatorname{Im} f = f(V)",
     "\\operatorname{Ker} f = \\{v \\in V : f(v) = 0\\}",
     "f^{-1}(w) = \\{v : f(v) = w\\}"
    ],
    "html": "<p>Für lineares $f: V \\to W$ ist\n$\\operatorname{Im} f = f(V)$ das <strong>Bild</strong>,\n$\\operatorname{Ker} f = \\{v \\in V : f(v) = 0\\}$ der\n<strong>Kern</strong> und $f^{-1}(w) = \\{v : f(v) = w\\}$ die\n<strong>Faser</strong> über $w \\in W$.</p>",
    "name": "Bild, Kern, Faser",
    "tab": "vertiefung",
    "titel": "Definition (Bild, Kern, Faser)"
   },
   {
    "abschnitt": "Kern, Bild und Dimensionsformel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\dim V = \\dim \\operatorname{Ker} f + \\dim \\operatorname{Im} f ."
    ],
    "html": "<p>Ist $V$ endlichdimensional und $f: V \\to W$ linear, so gilt</p>\n$$ \\dim V = \\dim \\operatorname{Ker} f + \\dim \\operatorname{Im} f . $$",
    "name": "Dimensionsformel, Rangsatz",
    "tab": "vertiefung",
    "titel": "Satz (Dimensionsformel, Rangsatz)"
   },
   {
    "abschnitt": "Die Matrix einer linearen Abbildung",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} A_{f,X,Y} = \\bigl( f(v_1)_Y \\;\\; f(v_2)_Y \\;\\; \\cdots \\;\\; f(v_n)_Y \\bigr), \\\\ \\text{d. h.} \\quad f(v_j) = \\sum_{i=1}^m a_{ij}\\,w_i . \\end{gathered}",
     "f(v)_Y = A_{f,X,Y}\\; v_X ."
    ],
    "html": "<p>Seien $X = (v_1, \\dots, v_n)$ eine Basis von $V$ und\n$Y = (w_1, \\dots, w_m)$ eine Basis von $W$. Die Matrix von\n$f: V \\to W$ bezüglich $X$ und $Y$ ist die $m \\times n$-Matrix</p>\n$$ \\begin{gathered} A_{f,X,Y} = \\bigl( f(v_1)_Y \\;\\; f(v_2)_Y \\;\\; \\cdots \\;\\; f(v_n)_Y \\bigr), \\\\ \\text{d. h.} \\quad f(v_j) = \\sum_{i=1}^m a_{ij}\\,w_i . \\end{gathered} $$\n<p>Die $j$-te Spalte enthält die Koordinaten des Bildes des\n$j$-ten Basisvektors. Dann gilt für alle $v \\in V$:</p>\n$$ f(v)_Y = A_{f,X,Y}\\; v_X . $$",
    "name": "Darstellende Matrix",
    "tab": "vertiefung",
    "titel": "Definition (darstellende Matrix)"
   },
   {
    "abschnitt": "Hintereinanderausführung und Matrixprodukt",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "A_{g \\circ f, X, Z} = A_{g, Y, Z}\\; A_{f, X, Y} ."
    ],
    "html": "<p>Seien $f: U \\to V$ und $g: V \\to W$ linear, mit Basen $X$, $Y$, $Z$\nvon $U$, $V$, $W$. Dann gilt</p>\n$$ A_{g \\circ f, X, Z} = A_{g, Y, Z}\\; A_{f, X, Y} . $$",
    "name": "Komposition",
    "tab": "vertiefung",
    "titel": "Satz (Komposition)"
   },
   {
    "abschnitt": "Rang, Transponierte und Invertierbarkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\operatorname{rk} A = \\operatorname{rk} A^\\mathsf T"
    ],
    "html": "<p>Für jede Matrix $A \\in K^{m \\times n}$ haben die Zeilen und die\nSpalten gleich viele unabhängige Vektoren:\n$\\operatorname{rk} A = \\operatorname{rk} A^\\mathsf T$.</p>",
    "name": "Zeilenrang gleich Spaltenrang",
    "tab": "vertiefung",
    "titel": "Satz (Zeilenrang gleich Spaltenrang)"
   },
   {
    "abschnitt": "Rang, Transponierte und Invertierbarkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "AB = BA = E_n",
     "\\operatorname{rk} A = n",
     "(AB)^{-1} = B^{-1}A^{-1}"
    ],
    "html": "<p>Für $A \\in K^{n \\times n}$ sind gleichwertig:</p>\n<ol type=\"a\">\n<li>$A$ ist invertierbar: Es gibt $B$ mit $AB = BA = E_n$.</li>\n<li>Es gibt $B$ mit $AB = E_n$.</li>\n<li>Es gibt $B$ mit $BA = E_n$.</li>\n<li>$\\operatorname{rk} A = n$, d. h. $x \\mapsto Ax$ hat Kern $\\{0\\}$.</li>\n</ol>\n<p>Die invertierbaren Matrizen bilden die Gruppe\n$\\mathrm{GL}_n(K)$, und es gilt\n$(AB)^{-1} = B^{-1}A^{-1}$.</p>",
    "name": "Invertierbare Matrizen",
    "tab": "vertiefung",
    "titel": "Satz (invertierbare Matrizen)"
   },
   {
    "abschnitt": "Basiswechsel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "A_{f,X',Y'} = \\bigl(A_{\\mathrm{id},Y',Y}\\bigr)^{-1}\\, A_{f,X,Y}\\, A_{\\mathrm{id},X',X} .",
     "A_{f,X',X'} = T^{-1}\\, A_{f,X,X}\\, T ."
    ],
    "html": "<p>Sind $X, X'$ Basen von $V$ und $Y, Y'$ Basen von $W$, so gilt für\nlineares $f: V \\to W$</p>\n$$ A_{f,X',Y'} = \\bigl(A_{\\mathrm{id},Y',Y}\\bigr)^{-1}\\, A_{f,X,Y}\\, A_{\\mathrm{id},X',X} . $$\n<p>Für einen Endomorphismus mit $Y = X$, $Y' = X'$ und $T = A_{\\mathrm{id},X',X}$:</p>\n$$ A_{f,X',X'} = T^{-1}\\, A_{f,X,X}\\, T . $$",
    "name": "Basiswechsel",
    "tab": "vertiefung",
    "titel": "Satz (Basiswechsel)"
   },
   {
    "abschnitt": "Dualraum",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "v_i^*(v_j) = \\delta_{ij} ."
    ],
    "html": "<p>Der <strong>Dualraum</strong> von $V$ ist\n$V^* = \\mathrm{Hom}_K(V, K)$, seine Elemente heißen\n<strong>Linearformen</strong>. Zu einer Basis\n$(v_1, \\dots, v_n)$ von $V$ ist die <strong>duale Basis</strong>\n$(v_1^*, \\dots, v_n^*)$ erklärt durch</p>\n$$ v_i^*(v_j) = \\delta_{ij} . $$\n<p>Sie ist eine Basis von $V^*$, also $\\dim V^* = \\dim V$. Die\nLinearform $v_i^*$ liest die $i$-te Koordinate ab:\n$v_i^*\\bigl(\\sum_j a_j v_j\\bigr) = a_i$.</p>",
    "name": "Dualraum, duale Basis",
    "tab": "vertiefung",
    "titel": "Definition (Dualraum, duale Basis)"
   }
  ],
  "symbole": {
   "A": "Matrix",
   "A_D,X,X": "Matrix der Ableitung bezüglich (cos ωt, sin ωt)",
   "A_f": "Matrix der Abbildung f",
   "A_f,X,X": "Matrix von f bezüglich der Basis X",
   "A_f,X,Y": "Matrix von f bezüglich der Basen X und Y",
   "A_f,X′,X′": "Matrix von f bezüglich der neuen Basis X′",
   "A_f,X′,Y′": "Matrix von f bezüglich der neuen Basen X′ und Y′",
   "A_g": "Matrix der Abbildung g",
   "A_g,Y,Z": "Matrix von g bezüglich Y und Z",
   "A_g∘f": "Matrix der Hintereinanderausführung",
   "A_g∘f,X,Z": "Matrix von g∘f bezüglich X und Z",
   "A_id,X′,X": "Basiswechselmatrix von X′ nach X",
   "A_id,Y′,Y": "Basiswechselmatrix von Y′ nach Y",
   "B": "Matrix",
   "C": "Produktmatrix",
   "D": "Ableitungsoperator",
   "E_2": "2×2-Einheitsmatrix",
   "E_n": "n×n-Einheitsmatrix",
   "E_r": "r×r-Einheitsmatrix",
   "F": "äußere Kraft",
   "H": "Hamiltonoperator",
   "I": "Trägheitstensor",
   "I_1": "Hauptträgheitsmoment",
   "I_2": "Hauptträgheitsmoment",
   "I_3": "Hauptträgheitsmoment",
   "I_k": "Hauptträgheitsmoment",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "L": "Drehimpuls bzw. Differentialoperator",
   "L_k": "Drehimpuls-Komponente entlang einer Hauptachse",
   "S_k": "Spinoperator",
   "S_x": "Spinoperator x-Komponente",
   "S_y": "Spinoperator y-Komponente",
   "S_z": "Spinoperator z-Komponente",
   "T": "Basiswechselmatrix (Spalten = neue Basisvektoren in alten Koordinaten)",
   "U": "Vektorraum",
   "V": "Vektorraum (Ausgangsraum)",
   "W": "Vektorraum (Zielraum)",
   "X": "Basis von V",
   "X′": "zweite Basis von V",
   "Y": "Basis von W",
   "Y′": "zweite Basis von W",
   "Z": "Basis des Zielraums W (Kompositionssatz)",
   "a": "fester Vektor bzw. Koordinate",
   "a_1": "erste Koordinate",
   "a_i": "Koordinate",
   "a_ij": "Eintrag der Matrix A in Zeile i, Spalte j",
   "a_j": "Koordinate",
   "a_ji": "Eintrag der Matrix A in Zeile j, Spalte i",
   "a_n": "n-te Koordinate",
   "b": "Vektor",
   "b_j": "Koeffizient",
   "b_jk": "Eintrag der Matrix B",
   "c_i": "Koeffizient",
   "c_ik": "Eintrag der Produktmatrix",
   "e_1": "erster Standardbasisvektor",
   "e_2": "zweiter Standardbasisvektor",
   "e_n": "n-ter Standardbasisvektor",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "lineare Abbildung",
   "f′": "Ableitung von f (Funktion)",
   "g": "lineare Abbildung",
   "i": "Index bzw. imaginäre Einheit",
   "j": "Index",
   "k": "Vektor im Kern bzw. Dimension des Kerns",
   "m": "Zeilenzahl bzw. Dimension von W; in der DGL die Masse",
   "n": "Spaltenzahl bzw. Dimension von V",
   "p′": "Ableitung von p (Funktion aus V)",
   "r": "Rang",
   "s": "Messwert",
   "t": "Zeit bzw. Variable",
   "u": "Vektor",
   "u_1": "Basisvektor des Kerns",
   "u_X": "Koordinatenvektor von u bezüglich X",
   "u_i": "Basisvektor des Kerns",
   "u_k": "Basisvektor des Kerns",
   "v": "Vektor",
   "v_0": "spezielles Urbild (partikuläre Lösung)",
   "v_1": "Basisvektor",
   "v_2": "Basisvektor",
   "v_X": "Koordinatenvektor von v bezüglich X",
   "v_X′": "Koordinatenvektor von v bezüglich X′",
   "v_i": "Basisvektor",
   "v_j": "Basisvektor",
   "v_n": "Basisvektor",
   "v_r": "Basisvektor",
   "v′_1": "erster Vektor der zweiten Basis X′",
   "v′_2": "zweiter Vektor der zweiten Basis X′",
   "v′_n": "n-ter Vektor der zweiten Basis X′",
   "w": "Vektor im Zielraum",
   "w_1": "Bildvektor",
   "w_2": "Bildvektor",
   "w_i": "Basisvektor von W",
   "w_m": "Basisvektor von W",
   "w_n": "Bildvektor",
   "x": "Vektor bzw. Auslenkung",
   "y": "Vektor bzw. Koordinate",
   "z": "komplexe Zahl bzw. Koordinate",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Drehwinkel",
   "β": "Koeffizient",
   "γ": "Dämpfungskonstante",
   "δ_ij": "Kronecker-Delta (1 für i = j, sonst 0)",
   "λ": "Skalar",
   "λ_i": "Koeffizient",
   "λ_j": "Koeffizient",
   "μ": "Skalar",
   "π": "Kreiszahl",
   "σ_k": "Pauli-Matrix",
   "σ_x": "Pauli-Matrix x",
   "σ_y": "Pauli-Matrix y",
   "σ_z": "Pauli-Matrix z",
   "φ": "Linearform",
   "χ": "Spinzustand",
   "ψ": "Wellenfunktion",
   "ψ_1": "Wellenfunktion",
   "ψ_2": "Wellenfunktion",
   "ω": "Winkelgeschwindigkeit bzw. Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz",
   "ω_k": "Komponente der Winkelgeschwindigkeit entlang einer Hauptachse",
   "◌̂": "als Operator",
   "◌̄": "komplex konjugiert"
  }
 },
 "lineare-systeme": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y(t) = \\mathrm e^{tA}\\,y_0, \\qquad \\mathrm e^{tA} = \\sum_{k=0}^{\\infty} \\frac{t^k A^k}{k!}"
    ],
    "grund": true,
    "html": "<p>Die Lösung von\n$y' = Ay$ mit Start $y_0$. Die Matrix $\\mathrm e^{tA}$ fasst die\nganze Zeitentwicklung zusammen.</p>",
    "name": "Matrixexponential",
    "tab": "verstehen",
    "titel": "Matrixexponential"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y(t) = \\sum_{j=1}^{d} c_j\\,\\mathrm e^{\\lambda_j t}\\,v_j"
    ],
    "grund": true,
    "html": "<p>Jeder Anteil\n$c_j v_j$ des Starts wächst oder schrumpft mit seinem eigenen\nFaktor $\\mathrm e^{\\lambda_j t}$.</p>",
    "name": "Lösung über Eigenvektoren",
    "tab": "verstehen",
    "titel": "Lösung über Eigenvektoren"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\det \\mathrm e^{tA} = \\mathrm e^{t \\operatorname{Sp} A}"
    ],
    "grund": true,
    "html": "<p>Flächen und Volumina von\nZuständen ändern sich mit der Spur von $A$ als Rate. Spur null\nheißt: Das Volumen bleibt.</p>",
    "name": "Satz von Liouville",
    "tab": "verstehen",
    "titel": "Satz von Liouville"
   },
   {
    "abschnitt": "Was passiert mit einer ganzen Wolke von Startwerten?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Lösungen eines linearen Systems darf man addieren und\nvervielfachen; $d$ unabhängige Lösungen erzeugen alle.</li>\n<li>Die Lösung von $y' = Ay$ ist das Matrixexponential, angewandt\nauf den Startzustand.</li>\n<li>In Eigenvektoren zerlegt, entkoppelt das System: Realteile der\nEigenwerte geben Wachstum oder Abklingen, Imaginärteile\nSchwingungen.</li>\n<li>Volumina von Zuständen ändern sich mit der Spur von $A$ als\nRate; ein Antrieb von außen fügt eine Summe von Antworten\nhinzu.</li>\n</ul>",
    "name": "Was passiert mit einer ganzen Wolke von Startwerten?",
    "tab": "verstehen",
    "titel": "Merke"
   },
   {
    "abschnitt": "Lineare Systeme",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "y'(t) = A(t)\\,y(t) + b(t)"
    ],
    "html": "<p>Die Gleichung\n$$ y'(t) = A(t)\\,y(t) + b(t) $$\nheißt <strong>lineares System</strong>, für $b = 0$\n<strong>homogen</strong>, sonst inhomogen. Für jedes\n$(t_0, y_0) \\in I \\times \\mathbb R^d$ hat sie genau eine Lösung mit\n$y(t_0) = y_0$, und diese ist auf ganz $I$ definiert.</p>",
    "name": "Globale Existenz",
    "tab": "vertiefung",
    "titel": "Definition und Satz (globale Existenz)"
   },
   {
    "abschnitt": "Superposition und Fundamentalsystem",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "y' = A(t)\\,y"
    ],
    "html": "<p>Die Lösungen des homogenen Systems $y' = A(t)\\,y$ bilden einen\n$d$-dimensionalen Untervektorraum $\\mathcal L$ von\n$C^1(I, \\mathbb R^d)$.</p>",
    "name": "Superpositionsprinzip",
    "tab": "vertiefung",
    "titel": "Satz (Superpositionsprinzip)"
   },
   {
    "abschnitt": "Superposition und Fundamentalsystem",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "Z(t) = \\bigl(z_1(t), \\dots, z_d(t)\\bigr)",
     "Z'(t) = A(t)\\,Z(t)"
    ],
    "html": "<p>Eine Basis $z_1, \\dots, z_d$ von $\\mathcal L$ heißt\n<strong>Fundamentalsystem</strong>, die Matrix\n$Z(t) = \\bigl(z_1(t), \\dots, z_d(t)\\bigr)$ mit diesen Spalten\n<strong>Fundamentalmatrix</strong>. Sie erfüllt\n$Z'(t) = A(t)\\,Z(t)$.</p>",
    "name": "Superposition und Fundamentalsystem",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Superposition und Fundamentalsystem",
    "art": "Lemma",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Für Lösungen $z_1, \\dots, z_d$ von $y' = Ay$ sind gleichwertig:\n(a) sie sind als Funktionen linear unabhängig; (b) für jedes\n$t \\in I$ sind die Vektoren $z_1(t), \\dots, z_d(t)$ linear\nunabhängig; (c) für ein $t \\in I$ sind sie es. Ist $Z$ eine\nFundamentalmatrix und $V$ invertierbar, so ist auch $ZV$ eine.</p>",
    "name": "Ein Zeitpunkt genügt",
    "tab": "vertiefung",
    "titel": "Lemma (ein Zeitpunkt genügt)"
   },
   {
    "abschnitt": "Wronski-Determinante und der Satz von Liouville",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\omega'(t) = \\operatorname{Sp} A(t)\\;\\omega(t), \\\\ \\omega(t) = \\omega(t_0)\\exp\\Bigl(\\int_{t_0}^{t} \\operatorname{Sp} A(s)\\,\\mathrm ds\\Bigr) . \\end{gathered}"
    ],
    "html": "<p>Sind $z_1, \\dots, z_d$ Lösungen von $y' = A(t)\\,y$ und ist\n$\\omega(t) = \\det Z(t)$ ihre <strong>Wronski-Determinante</strong>,\nso gilt\n$$ \\begin{gathered} \\omega'(t) = \\operatorname{Sp} A(t)\\;\\omega(t), \\\\ \\omega(t) = \\omega(t_0)\\exp\\Bigl(\\int_{t_0}^{t} \\operatorname{Sp} A(s)\\,\\mathrm ds\\Bigr) . \\end{gathered} $$</p>",
    "name": "Liouville",
    "tab": "vertiefung",
    "titel": "Satz (Liouville)"
   },
   {
    "abschnitt": "Inhomogene Systeme",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "y(t) = Z(t)\\,Z(t_0)^{-1}\\,y_0 + Z(t)\\int_{t_0}^{t} Z(s)^{-1}\\,b(s)\\,\\mathrm ds ."
    ],
    "html": "<p>Ist $Z$ eine Fundamentalmatrix von $y' = A(t)\\,y$, so ist die\nLösung von $y' = A(t)\\,y + b(t)$, $y(t_0) = y_0$,\n$$ y(t) = Z(t)\\,Z(t_0)^{-1}\\,y_0 + Z(t)\\int_{t_0}^{t} Z(s)^{-1}\\,b(s)\\,\\mathrm ds . $$</p>",
    "name": "Duhamel-Formel für Systeme",
    "tab": "vertiefung",
    "titel": "Satz (Duhamel-Formel für Systeme)"
   },
   {
    "abschnitt": "Das Matrixexponential",
    "art": "Definition und Satz",
    "aus_text": false,
    "formeln": [
     "\\mathrm e^{A} = \\sum_{k=0}^{\\infty} \\frac{A^k}{k!}",
     "y(t) = \\mathrm e^{(t - t_0)A}\\,y_0 + \\int_{t_0}^{t} \\mathrm e^{(t - s)A}\\,b(s)\\,\\mathrm ds ."
    ],
    "html": "<p>Für $A \\in \\mathbb C^{d \\times d}$ konvergiert die Reihe\n$$ \\mathrm e^{A} = \\sum_{k=0}^{\\infty} \\frac{A^k}{k!} $$\nabsolut. $Z(t) = \\mathrm e^{tA}$ ist die Fundamentalmatrix von\n$y' = Ay$ mit $Z(0) = E$, und die Lösung mit $y(t_0) = y_0$ ist\n$$ y(t) = \\mathrm e^{(t - t_0)A}\\,y_0 + \\int_{t_0}^{t} \\mathrm e^{(t - s)A}\\,b(s)\\,\\mathrm ds . $$</p>",
    "name": "Das Matrixexponential",
    "tab": "vertiefung",
    "titel": "Definition und Satz"
   },
   {
    "abschnitt": "Das Matrixexponential",
    "art": "Lemma",
    "aus_text": true,
    "formeln": [
     "AB = BA \\;\\Rightarrow\\; \\mathrm e^{A + B} = \\mathrm e^{A}\\,\\mathrm e^{B}",
     "\\mathrm e^{(s + t)A} = \\mathrm e^{sA}\\,\\mathrm e^{tA}",
     "\\bigl(\\mathrm e^{A}\\bigr)^{-1} = \\mathrm e^{-A}",
     "\\mathrm e^{V A V^{-1}} = V\\,\\mathrm e^{A}\\,V^{-1}",
     "\\mathrm e^{\\operatorname{diag}(\\lambda_1, \\dots, \\lambda_d)} = \\operatorname{diag}\\bigl(\\mathrm e^{\\lambda_1}, \\dots, \\mathrm e^{\\lambda_d}\\bigr)"
    ],
    "html": "<p>Für $A, B \\in \\mathbb C^{d \\times d}$ und $s, t \\in \\mathbb C$ gilt:</p>\n<ol type=\"a\">\n<li>$AB = BA \\;\\Rightarrow\\; \\mathrm e^{A + B} = \\mathrm e^{A}\\,\\mathrm e^{B}$,</li>\n<li>$\\mathrm e^{(s + t)A} = \\mathrm e^{sA}\\,\\mathrm e^{tA}$ und $\\bigl(\\mathrm e^{A}\\bigr)^{-1} = \\mathrm e^{-A}$,</li>\n<li>$\\mathrm e^{V A V^{-1}} = V\\,\\mathrm e^{A}\\,V^{-1}$ für invertierbares $V$,</li>\n<li>$\\mathrm e^{\\operatorname{diag}(\\lambda_1, \\dots, \\lambda_d)} = \\operatorname{diag}\\bigl(\\mathrm e^{\\lambda_1}, \\dots, \\mathrm e^{\\lambda_d}\\bigr)$.</li>\n</ol>",
    "name": "Rechenregeln",
    "tab": "vertiefung",
    "titel": "Lemma (Rechenregeln)"
   },
   {
    "abschnitt": "Das Matrixexponential berechnen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm e^{\\lambda t}v_1, \\quad \\mathrm e^{\\lambda t}(t v_1 + v_2), \\quad \\mathrm e^{\\lambda t}\\Bigl(\\tfrac{t^2}{2}v_1 + t v_2 + v_3\\Bigr), \\\\ \\dots, \\quad \\mathrm e^{\\lambda t}\\Bigl(\\tfrac{t^{p-1}}{(p-1)!}v_1 + \\dots + t v_{p-1} + v_p\\Bigr) \\end{gathered}"
    ],
    "html": "<p>Ist $v_1, \\dots, v_p$ eine Jordan-Kette zum Eigenwert $\\lambda$,\nalso $(A - \\lambda E)v_1 = 0$ und $(A - \\lambda E)v_{j+1} = v_j$, so\nsind\n$$ \\begin{gathered} \\mathrm e^{\\lambda t}v_1, \\quad \\mathrm e^{\\lambda t}(t v_1 + v_2), \\quad \\mathrm e^{\\lambda t}\\Bigl(\\tfrac{t^2}{2}v_1 + t v_2 + v_3\\Bigr), \\\\ \\dots, \\quad \\mathrm e^{\\lambda t}\\Bigl(\\tfrac{t^{p-1}}{(p-1)!}v_1 + \\dots + t v_{p-1} + v_p\\Bigr) \\end{gathered} $$\nLösungen von $y' = Ay$. Die Ketten aller Jordan-Blöcke zusammen\nergeben ein Fundamentalsystem. Jede Lösung hat die Form\n$\\sum_i \\mathrm e^{\\lambda_i t} p_i(t)$ mit vektorwertigen Polynomen\n$p_i$, deren Grad kleiner ist als der größte Jordan-Block zu\n$\\lambda_i$.</p>",
    "name": "Fundamentalsystem aus Jordan-Ketten",
    "tab": "vertiefung",
    "titel": "Satz (Fundamentalsystem aus Jordan-Ketten)"
   }
  ],
  "symbole": {
   "A": "Koeffizientenmatrix des Systems",
   "B": "Hilfsmatrix (Z⁻¹AZ bzw. A − σE)",
   "C": "Raum der stetig differenzierbaren Funktionen",
   "C_J": "Schranke für ‖A(t)‖ auf J",
   "D": "Diagonalmatrix der Eigenwerte",
   "E": "Einheitsmatrix",
   "I": "Zeitintervall",
   "J": "kompaktes Teilintervall",
   "N": "nilpotenter Anteil eines Jordan-Blocks",
   "V": "invertierbare Matrix (Eigen- oder Jordanbasis)",
   "Z": "Fundamentalmatrix",
   "Z′": "Ableitung von Z (Fundamentalmatrix)",
   "a": "Realteil des Eigenvektors",
   "b": "Antrieb (Inhomogenität)",
   "b_jj": "Diagonaleintrag der Matrix B",
   "b_kj": "Eintrag der Matrix B",
   "c": "zeitabhängiger Koeffizientenvektor",
   "c_j": "Koeffizient des Starts in der Eigenbasis",
   "c′": "Ableitung des Koeffizientenvektors c",
   "d": "Zahl der Unbekannten (Dimension)",
   "e": "Eulersche Zahl",
   "e_j": "j-ter Standardbasisvektor",
   "g": "beliebige Funktion einer Variablen",
   "i": "imaginäre Einheit bzw. Index",
   "j": "Index",
   "k": "Summationsindex",
   "p": "Größe des Jordan-Blocks",
   "p_i": "vektorwertiges Polynom",
   "r′": "Ableitung des Ortsvektors r nach der Zeit, also die Geschwindigkeit",
   "s": "Integrationsvariable (Zeit)",
   "t": "Zeit",
   "t_0": "Anfangszeit",
   "u": "Lösung",
   "u_j": "Lösung mit Start e_j",
   "u_p": "partikuläre Lösung",
   "u′_p": "Ableitung der partikulären Lösung",
   "v": "Eigenvektor",
   "v_1": "Eigenvektor (Anfang der Jordan-Kette)",
   "v_2": "zweiter Kettenvektor (Hauptvektor)",
   "v_3": "dritter Kettenvektor",
   "v_j": "j-ter Eigenvektor",
   "v_j+1": "nächster Kettenvektor",
   "v_p": "letzter Kettenvektor",
   "v_p−1": "vorletzter Kettenvektor",
   "x": "Ort",
   "y": "Zustandsvektor (gesuchte Lösung)",
   "y_0": "Anfangszustand",
   "y′": "Ableitung von y (Zustandsvektor)",
   "y′_1": "Ableitung der ersten Komponente der Lösung",
   "y′_2": "Ableitung der zweiten Komponente der Lösung",
   "y′′": "zweite Ableitung von y (Zustandsvektor)",
   "z": "zweiter Zustand im Lipschitz-Vergleich",
   "z_1": "erste Lösung des Fundamentalsystems",
   "z_d": "d-te Lösung des Fundamentalsystems",
   "z_j": "j-te Lösung des Fundamentalsystems",
   "z_k": "k-te Lösung des Fundamentalsystems",
   "z′_j": "Ableitung der j-ten Lösung des Fundamentalsystems",
   "α": "Realteil eines Eigenwerts",
   "β": "Imaginärteil eines Eigenwerts",
   "δ": "σ² − det A",
   "ε": "beliebig kleine positive Zahl",
   "λ": "Eigenwert",
   "λ_1": "erster Eigenwert",
   "λ_d": "d-ter Eigenwert",
   "λ_i": "i-ter Eigenwert",
   "λ_j": "j-ter Eigenwert",
   "μ": "Koeffizient bzw. größter Realteil der Eigenwerte",
   "π": "Kreiszahl",
   "σ": "halbe Spur von A",
   "τ": "Zeitpunkt",
   "ω": "Wronski-Determinante det Z",
   "ω′": "Ableitung der Wronski-Determinante ω",
   "◌̄": "komplex konjugiert"
  }
 },
 "linsen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "1/f = (n - 1)(1/R_1 - 1/R_2)"
    ],
    "grund": true,
    "html": "<p>Die Brennweite $f$ folgt aus der\nBrechzahl $n$ des Glases und den Krümmungsradien $R_1$ und $R_2$ der beiden Linsenflächen.\nStärker gekrümmte Flächen und dichteres Glas ergeben eine kürzere Brennweite.</p>",
    "name": "Linsenmachergleichung (in Luft)",
    "tab": "verstehen",
    "titel": "Linsenmachergleichung (in Luft)"
   },
   {
    "abschnitt": "Brechung an einer Kugelfläche",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{n_1}{a} + \\frac{n_2}{b} = \\frac{n_2 - n_1}{R}"
    ],
    "html": "<p>$$ \\frac{n_1}{a} + \\frac{n_2}{b} = \\frac{n_2 - n_1}{R} $$\nGegenstandsseitige Brennweite ($b \\to \\infty$): $f = \\dfrac{n_1 R}{n_2 - n_1}$. Bildseitige\nBrennweite ($a \\to \\infty$): $f' = \\dfrac{n_2 R}{n_2 - n_1}$.</p>",
    "name": "Abbildung an einer Kugelfläche (paraxial)",
    "tab": "vertiefung",
    "titel": "Abbildung an einer Kugelfläche (paraxial)"
   },
   {
    "abschnitt": "Die dünne Linse",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{1}{f} = \\frac{n - n_\\text{U}}{n_\\text{U}}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f}, \\\\ M = \\frac{B}{G} = -\\frac{b}{a} = \\frac{f}{f - a} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\frac{1}{f} = \\frac{n - n_\\text{U}}{n_\\text{U}}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{f}, \\\\ M = \\frac{B}{G} = -\\frac{b}{a} = \\frac{f}{f - a} \\end{gathered} $$\nIn Luft ($n_\\text{U} = 1$) wird die erste Gleichung zu $1/f = (n - 1)(1/R_1 - 1/R_2)$.</p>",
    "name": "Linsenmacher- und Abbildungsgleichung",
    "tab": "vertiefung",
    "titel": "Linsenmacher- und Abbildungsgleichung"
   },
   {
    "abschnitt": "Zwei Linsen und die Brechkraft",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\qquad D = \\frac{1}{f}, \\\\ D = D_1 + D_2 \\;\\text{ für } d \\to 0 \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\qquad D = \\frac{1}{f}, \\\\ D = D_1 + D_2 \\;\\text{ für } d \\to 0 \\end{gathered} $$\nDie Brechkraft $D$ wird in Dioptrien angegeben, $1\\,\\mathrm{dpt} = 1\\,\\mathrm{m}^{-1}$.</p>",
    "name": "Zwei dünne Linsen",
    "tab": "vertiefung",
    "titel": "Zwei dünne Linsen"
   },
   {
    "abschnitt": "Dicke Linsen und Hauptebenen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2} + \\frac{(n - 1)\\,d}{n R_1 R_2}\\right)"
    ],
    "html": "<p>$$ \\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2} + \\frac{(n - 1)\\,d}{n R_1 R_2}\\right) $$\nH′ liegt um $e' = f\\,(n - 1)\\,d/(n R_1)$ vor dem hinteren Scheitel, H um\n$e = -f\\,(n - 1)\\,d/(n R_2)$ hinter dem vorderen Scheitel.</p>",
    "name": "Dicke Linse in Luft",
    "tab": "vertiefung",
    "titel": "Dicke Linse in Luft"
   },
   {
    "abschnitt": "Der Matrixformalismus",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\mathrm{C} = -1/f",
     "s_\\text{h} = -\\mathrm{A}/\\mathrm{C}",
     "\\mathrm{B} = 0",
     "\\det\\mathbf{T} = 1"
    ],
    "html": "<p>$\\mathrm{C} = -1/f$ ist die negative Brechkraft des ganzen Systems. Der hintere Brennpunkt\nliegt im Abstand $s_\\text{h} = -\\mathrm{A}/\\mathrm{C}$ hinter dem letzten Element. Bei\n$\\mathrm{B} = 0$ liegt eine Abbildung vor, mit Maßstab $\\mathrm{A}$. Steht vorn und hinten\nderselbe Stoff, ist $\\det\\mathbf{T} = 1$.</p>",
    "name": "Was die Matrix verrät",
    "tab": "vertiefung",
    "titel": "Was die Matrix verrät"
   },
   {
    "abschnitt": "Der Matrixformalismus",
    "art": "",
    "aus_text": true,
    "formeln": [
     "n_1/a + n_2/b = (n_2 - n_1)/R",
     "1/f = \\frac{n - n_\\text{U}}{n_\\text{U}}(1/R_1 - 1/R_2)",
     "1/a + 1/b = 1/f",
     "1/f = 1/f_1 + 1/f_2 - d/(f_1 f_2)",
     "\\mathrm{B} = 0",
     "\\mathrm{C} = -1/f"
    ],
    "html": "<p>Paraxial gilt an einer Kugelfläche $n_1/a + n_2/b = (n_2 - n_1)/R$. Dünne Linse:\n$1/f = \\frac{n - n_\\text{U}}{n_\\text{U}}(1/R_1 - 1/R_2)$, $1/a + 1/b = 1/f$, $M = -b/a$; reelle\nBilder stehen auf dem Kopf, virtuelle ($b \\lt 0$) aufrecht. Zwei Linsen:\n$1/f = 1/f_1 + 1/f_2 - d/(f_1 f_2)$, dicht beieinander addieren sich die Dioptrien. Dicke\nLinsen beschreibt man mit Hauptebenen. Hohlspiegel: $f = R/2$, exakt kürzer für Randstrahlen;\nder Parabolspiegel ist frei davon. ABCD-Matrizen: Produkt von rechts nach links,\n$\\mathrm{B} = 0$ heißt Abbildung, $\\mathrm{C} = -1/f$.</p>",
    "name": "Der Matrixformalismus",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "Bildgröße (umgekehrtes Bild negativ)",
   "D": "Brechkraft, Kehrwert der Brennweite",
   "D_1": "Brechkraft der ersten Linse",
   "D_2": "Brechkraft der zweiten Linse",
   "G": "Gegenstandsgröße",
   "M": "Abbildungsmaßstab B/G",
   "R": "Krümmungsradius",
   "R_1": "Krümmungsradius der ersten Fläche",
   "R_2": "Krümmungsradius der zweiten Fläche",
   "a": "Gegenstandsweite, Abstand des Gegenstands vor der Linse",
   "b": "Bildweite, Abstand des Bildes hinter der Linse (virtuell negativ)",
   "d": "Abstand der beiden Linsen bzw. Mittendicke der Linse",
   "e": "Abstand der Hauptebene vom Scheitel der Linse",
   "e′": "Abstand der Hauptebene H′ vom hinteren Scheitel",
   "f": "Brennweite (f′: bildseitige Brennweite einer einzelnen Fläche)",
   "f_1": "Brennweite der ersten Linse",
   "f_2": "Brennweite der zweiten Linse",
   "h": "Höhe des Strahls über der optischen Achse",
   "n": "Brechzahl des Linsenglases",
   "n_1": "Brechzahl vor der Fläche",
   "n_2": "Brechzahl hinter der Fläche",
   "n_U": "Brechzahl der Umgebung",
   "s_h": "Abstand des hinteren Brennpunkts von der letzten Linse bzw. Fläche",
   "s_v": "Abstand des vorderen Brennpunkts von der ersten Linse",
   "x": "Koordinate entlang der optischen Achse",
   "y": "Abstand des Strahls von der optischen Achse",
   "α_1": "Einfallswinkel, gemessen zum Lot",
   "α_2": "Brechungswinkel, gemessen zum Lot",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "σ": "Winkel des Strahls gegen die Achse am Gegenstandspunkt (σ′: am Bildpunkt)",
   "φ": "Winkel des Strahls gegen die optische Achse",
   "ψ": "Winkel des Lots gegen die Achse",
   "ϑ": "Einfallswinkel am Spiegel"
  }
 },
 "lorentz": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x' = \\gamma\\,(x - vt) \\\\ t' = \\gamma\\left(t - \\frac{v\\,x}{c^2}\\right) \\\\ \\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>So rechnest du Ort $x$ und Zeit $t$ eines\nEreignisses in die Werte $x'$ und $t'$ eines Systems um, das sich mit der\nGeschwindigkeit $v$ bewegt. In der neuen Zeit steckt auch der Ort, deshalb hängt\n„gleichzeitig“ vom Beobachter ab. Für $v \\ll c$ ist $\\gamma \\approx 1$, und es bleibt\ndie Alltagsregel.</p>",
    "name": "Lorentz-Transformation",
    "tab": "verstehen",
    "titel": "Lorentz-Transformation"
   },
   {
    "abschnitt": "Was tritt an die Stelle der alten Regel?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Licht hat in jedem gleichförmig bewegten System dieselbe Geschwindigkeit. Dann können Raum und Zeit\nnicht getrennt umgerechnet werden, und „gleichzeitig“ hängt vom Beobachter ab. Die Umrechnung heißt\nLorentz-Transformation. Bei kleinen Geschwindigkeiten geht sie in die Galilei-Rechnung über,\nnahe an $c$ unterscheiden sich beide stark.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Einsteins Postulate und die Synchronisation von Uhren",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p><strong>1. Relativitätsprinzip:</strong> Alle physikalischen Gesetze und die Ergebnisse aller Experimente\nsind in allen gleichförmig geradlinig gegeneinander bewegten Systemen gleich.<br>\n<strong>2. Konstanz der Lichtgeschwindigkeit:</strong> Die Lichtgeschwindigkeit im Vakuum hat in allen Inertialsystemen\nden Wert $c$ und hängt nicht von der Bewegung der Quelle ab.</p>",
    "name": "Postulate der Speziellen Relativitätstheorie (1905)",
    "tab": "vertiefung",
    "titel": "Postulate der Speziellen Relativitätstheorie (1905)"
   },
   {
    "abschnitt": "Herleitung der Lorentz-Transformation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x' = \\gamma\\,(x - vt), \\quad y' = y, \\quad z' = z, \\\\ t' = \\gamma\\left(t - \\frac{v\\,x}{c^2}\\right), \\qquad \\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1 . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} x' = \\gamma\\,(x - vt), \\quad y' = y, \\quad z' = z, \\\\ t' = \\gamma\\left(t - \\frac{v\\,x}{c^2}\\right), \\qquad \\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1 . \\end{gathered} $$\n<p>Mit $\\beta = v/c$ lautet das in der Form $ct' = \\gamma(ct - \\beta x)$. Für $v \\ll c$ geht sie in die Galilei-Transformation über.\nDie Umkehrung bekommt man mit $v \\to -v$.</p>",
    "name": "Lorentz-Transformation (spezielle, Bewegung in $x$-Richtung)",
    "tab": "vertiefung",
    "titel": "Lorentz-Transformation (spezielle, Bewegung in $x$-Richtung)"
   },
   {
    "abschnitt": "Die Rakete im Minkowski-Diagramm",
    "art": "",
    "aus_text": true,
    "formeln": [
     "s^2 = c^2t^2 - \\vec{x}^{\\,2}",
     "\\tanh\\chi = v/c"
    ],
    "html": "<p>Aus dem Relativitätsprinzip und der Konstanz von $c$ folgt die Lorentz-Transformation. Sie lässt\n$s^2 = c^2t^2 - \\vec{x}^{\\,2}$ unverändert, ist eine hyperbolische Drehung mit $\\tanh\\chi = v/c$, hat die Grenzfälle\n$v \\ll c$ (Galilei) und $v \\to c$ ($\\gamma \\to \\infty$) und macht die Gleichzeitigkeit von Ereignissen\nan verschiedenen Orten zu einer Sache des Bezugssystems.</p>",
    "name": "Die Rakete im Minkowski-Diagramm",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "Beobachtungspunkt im Interferometer",
   "E": "Ereignis",
   "F": "Kraft",
   "L": "Matrix der Lorentz-Transformation",
   "P": "Ereignis im Minkowski-Diagramm",
   "S": "Änderung des Gangunterschieds beim Drehen um 90°",
   "S_0": "halbdurchlässiger Spiegel (Strahlteiler)",
   "S_1": "Spiegel am Ende des Längsarms",
   "S_2": "Spiegel am Ende des Querarms",
   "a": "Index der Uhr am Ort a",
   "a_1": "Streckfaktor der Transformation, später γ",
   "a_2": "Koeffizient in x′ = a₁x + a₂t",
   "b": "Index der Uhr am Ort b",
   "b_1": "Koeffizient in t′ = b₁t + b₂x",
   "b_2": "Koeffizient in t′ = b₁t + b₂x",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Eulersche Zahl",
   "e_r": "Einheitsvektor in radialer Richtung",
   "g": "Metrik des Minkowski-Raums, g = diag(1, −1, −1, −1)",
   "l": "Armlänge des Interferometers",
   "l_1": "Länge des Arms in Bewegungsrichtung",
   "l_2": "Länge des Arms quer zur Bewegung",
   "m": "Masse des Teilchens",
   "r": "Ortsvektor (im Michelson-Morley-Abschnitt: Verschiebung des Interferenzmusters in Streifenbreiten)",
   "r′": "Ortsvektor im bewegten System Σ′",
   "s": "Intervall (Längenquadrat s² = c²t² − x²−y²−z²) bzw. Weg",
   "s′": "Intervall, berechnet im bewegten System Σ′",
   "t": "Zeit (t im System Σ, t′ im bewegten System Σ′)",
   "t_1": "Zeitpunkt des ersten Ereignisses",
   "t_2": "Zeitpunkt des zweiten Ereignisses",
   "t′_1": "Zeitpunkt des ersten Ereignisses im bewegten System Σ′",
   "t′_2": "Zeitpunkt des zweiten Ereignisses im bewegten System Σ′",
   "v": "Relativgeschwindigkeit der beiden Systeme",
   "v_Ball": "Geschwindigkeit des Balls (ohne Strich vom Bahnsteig aus, mit Strich im Zug gemessen)",
   "v_E": "Bahngeschwindigkeit der Erde",
   "v_Zug": "Geschwindigkeit des Zuges gegenüber dem Bahnsteig",
   "x": "Ortskoordinate in Bewegungsrichtung (x in Σ, x′ in Σ′); mit Pfeil: Ortsvektor; mit hochgestelltem Index: Komponente des Vierervektors (ct, x, y, z)",
   "x_1": "Ort des ersten Ereignisses",
   "x_2": "Ort des zweiten Ereignisses",
   "y": "Ortskoordinate quer zur Bewegung",
   "y′": "Ortskoordinate quer zur Bewegung, im bewegten System Σ′",
   "z": "zweite Ortskoordinate quer zur Bewegung",
   "z′": "zweite Ortskoordinate quer zur Bewegung, im bewegten System Σ′",
   "α": "Winkel des Lichtstrahls zur y′-Achse",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c",
   "β_1": "erste Teilgeschwindigkeit in Einheiten von c",
   "β_2": "zweite Teilgeschwindigkeit in Einheiten von c",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "δ": "Gangunterschied der beiden Teilstrahlen",
   "δ′": "Gangunterschied nach der Drehung um 90°",
   "λ": "Wellenlänge des Lichts",
   "μ": "Vorsilbe Mikro, ein Millionstel (µs = Mikrosekunde)",
   "φ": "Neigungswinkel der gekippten Achsen im Minkowski-Diagramm",
   "χ": "Rapidität, tanh χ = β",
   "χ_1": "Rapidität der ersten Transformation",
   "χ_2": "Rapidität der zweiten Transformation"
  }
 },
 "magnetar-blitz": {
  "kaesten": [
   {
    "abschnitt": "War das ein Einzelfall?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Ein Magnetar ist ein Neutronenstern mit einem Magnetfeld von rund $10^{11}$ Tesla, milliardenfach stärker als alles, was im Labor geht.</li>\n<li>Bricht die Kruste unter der Spannung des Feldes, ordnet es sich neu und setzt die Energie als Gammablitz frei.</li>\n<li>Der Ausbruch von SGR 1806-20 am 27. Dezember 2004 lieferte in 0,2 Sekunden rund $2 \\cdot 10^{39}$ Joule, so viel wie die Sonne in gut 150 000 Jahren. Die Zahl hängt an der unsicheren Entfernung.</li>\n<li>Aus 50 000 Lichtjahren Entfernung senkte er die Untergrenze der Ionosphäre auf der Tagseite von 60 auf 20 Kilometer.</li>\n<li>Gefährlich wäre so ein Ausbruch erst aus etwa zehn Lichtjahren. Kein bekannter Magnetar ist näher als einige tausend Lichtjahre.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "B": "magnetische Flussdichte",
   "E": "Energie des Ausbruchs",
   "E_Feld": "Energie des Magnetfelds",
   "F": "Energie je Fläche, die bei der Erde ankommt (Fluenz)",
   "F_10": "Fluenz aus 10 Lichtjahren Entfernung",
   "L_S": "Leuchtkraft der Sonne",
   "R": "Radius des Sterns",
   "V": "Volumen",
   "c": "Lichtgeschwindigkeit",
   "d": "Entfernung der Quelle",
   "m": "Masse",
   "t": "Zeit",
   "u": "Energiedichte des Magnetfelds",
   "μ_0": "magnetische Feldkonstante",
   "π": "Kreiszahl, rund 3,14"
  }
 },
 "magnetfeld": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{A} = 0"
    ],
    "grund": true,
    "html": "<p>Durch jede geschlossene Fläche treten genauso viele Feldlinien des Magnetfelds $\\vec{B}$\nhinein wie heraus. Es gibt also keine einzelnen Pole, an denen Feldlinien anfangen oder enden.</p>",
    "name": "Keine magnetischen Ladungen",
    "tab": "verstehen",
    "titel": "Keine magnetischen Ladungen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_L = q\\,\\vec{v}\\times\\vec{B}"
    ],
    "grund": true,
    "html": "<p>Auf eine Ladung $q$ mit der Geschwindigkeit $\\vec{v}$ wirkt im Magnetfeld die Kraft $\\vec{F}_L$.\nDas Kreuzprodukt sorgt dafür, dass sie senkrecht auf der Bewegung und auf dem Feld steht.</p>",
    "name": "Lorentzkraft",
    "tab": "verstehen",
    "titel": "Lorentzkraft"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "R = \\frac{m v}{q B}"
    ],
    "grund": true,
    "html": "<p>Der Radius $R$ der Kreisbahn wächst mit Masse $m$ und Geschwindigkeit $v$ des Teilchens\nund sinkt mit der Feldstärke $B$.</p>",
    "name": "Kreisbahn",
    "tab": "verstehen",
    "titel": "Kreisbahn"
   },
   {
    "abschnitt": "Kraft auf Leiter und zwischen Leitern",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\vec{\\nabla}\\cdot\\vec{B} = 0",
     "\\vec{F} = q\\vec{v}\\times\\vec{B}",
     "\\omega_c = qB/m",
     "\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{L}\\times\\vec{B}",
     "F/L = \\mu_0 I_1 I_2/(2\\pi r)"
    ],
    "html": "<p>$\\vec{\\nabla}\\cdot\\vec{B} = 0$ (keine Monopole). $\\vec{F} = q\\vec{v}\\times\\vec{B}$ leistet keine\nArbeit. Kreisbahn: $R = mv/(qB)$, $\\omega_c = qB/m$. Leiter: $\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{L}\\times\\vec{B}$.\nParallele Leiter: $F/L = \\mu_0 I_1 I_2/(2\\pi r)$. Gleichgerichtete Ströme ziehen\nsich an.</p>",
    "name": "Kraft auf Leiter und zwischen Leitern",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "B": "magnetische Flussdichte (Magnetfeld)",
   "B_0": "Magnetfeld hinter dem Geschwindigkeitsfilter",
   "E": "elektrische Feldstärke",
   "E_kin": "kinetische Energie",
   "F": "Kraft",
   "F_L": "Lorentzkraft",
   "H": "magnetische Erregung",
   "I": "Stromstärke",
   "I_1": "Strom im Leiter 1",
   "I_2": "Strom im Leiter 2",
   "L": "Länge des Leiterstücks",
   "M": "Drehmoment",
   "N": "Windungszahl",
   "R": "Radius der Kreisbahn",
   "T": "Umlaufdauer",
   "U": "Beschleunigungsspannung",
   "W": "Arbeit",
   "W_pot": "potentielle Energie des Dipols im Magnetfeld",
   "a": "Länge der Schleife",
   "b": "Breite der Schleife",
   "c": "Lichtgeschwindigkeit, 3,00·10⁸ m/s",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "f": "Frequenz",
   "g": "Fallbeschleunigung, 9,81 m/s²",
   "h": "Ganghöhe der Schraubenbahn",
   "m": "Masse des Teilchens",
   "m_e": "Elektronenmasse",
   "m_p": "Protonenmasse",
   "p_M": "magnetisches Dipolmoment",
   "q": "Ladung des Teilchens",
   "r": "Abstand der Leiter",
   "v": "Geschwindigkeit",
   "v_∥": "Geschwindigkeitskomponente parallel zum Magnetfeld",
   "v_⊥": "Geschwindigkeitskomponente senkrecht zum Magnetfeld",
   "Φ_M": "magnetischer Fluss",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Winkel",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ω_c": "Zyklotronfrequenz"
  }
 },
 "magnetismus-festkoerper": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H = -\\sum_{\\langle i,j\\rangle} J_{ij}\\,\\vec S_i\\cdot\\vec S_j"
    ],
    "grund": true,
    "html": "<p>Die Energie eines Paars benachbarter Spins hängt nur vom Winkel zwischen ihnen ab. Ist die\nAustauschkonstante $J_{ij}$ positiv, sind parallele Spins günstiger.</p>",
    "name": "Heisenberg-Modell",
    "tab": "verstehen",
    "titel": "Heisenberg-Modell"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\chi = \\frac{C}{T - T_C}"
    ],
    "grund": true,
    "html": "<p>Oberhalb der Curie-Temperatur $T_C$ wird die Suszeptibilität $\\chi$ umso größer, je näher die\nTemperatur an $T_C$ heranrückt.</p>",
    "name": "Curie-Weiss-Gesetz",
    "tab": "verstehen",
    "titel": "Curie-Weiss-Gesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\tau = \\frac{1}{f_0}\\,\\exp\\!\\left(\\frac{K_u V}{k_B T}\\right)"
    ],
    "grund": true,
    "html": "<p>Die mittlere Zeit $\\tau$ bis zum Umklappen wächst exponentiell mit der Höhe des Energiebergs\n$K_u V$ im Vergleich zur Wärmeenergie.</p>",
    "name": "Néel-Arrhenius-Gesetz",
    "tab": "verstehen",
    "titel": "Néel-Arrhenius-Gesetz"
   },
   {
    "abschnitt": "Paramagnetismus lokalisierter Momente",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\chi = \\frac{C}{T}, \\qquad C = \\frac{n\\mu_0\\,p^2\\mu_B^2}{3k_B}, \\\\ p = g_J\\sqrt{J(J+1)} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\chi = \\frac{C}{T}, \\qquad C = \\frac{n\\mu_0\\,p^2\\mu_B^2}{3k_B}, \\\\ p = g_J\\sqrt{J(J+1)} \\end{gathered} $$\n<p>$p$ heißt effektive Magnetonenzahl. Bei den Seltenen Erden (4f-Schale tief im Ion, gut abgeschirmt) stimmt $p$ mit den Hundschen Regeln\nüberein (Ausnahmen: Sm<sup>3+</sup> und Eu<sup>3+</sup>, bei denen angeregte $J$-Zustände dicht über dem Grundzustand liegen). Bei den 3d-Ionen zwingt das elektrische Feld der Nachbarn den Bahndrehimpuls zu verschwinden („Quenching“); dort passt\n$p \\approx 2\\sqrt{S(S+1)}$.</p>",
    "name": "Curie-Gesetz",
    "tab": "vertiefung",
    "titel": "Curie-Gesetz"
   },
   {
    "abschnitt": "Ferromagnetismus im Molekularfeld",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} B_\\text{eff} = B + \\lambda\\mu_0 M, \\qquad T_C = C\\lambda, \\\\ \\chi = \\frac{C}{T - T_C}\\ \\ (T \\gt T_C) \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} B_\\text{eff} = B + \\lambda\\mu_0 M, \\qquad T_C = C\\lambda, \\\\ \\chi = \\frac{C}{T - T_C}\\ \\ (T \\gt T_C) \\end{gathered} $$\n<p>Für Eisen liefert das $\\lambda \\approx 590$ und ein Molekularfeld $\\lambda\\mu_0 M_s \\approx 1300\\,\\mathrm{T}$ (Beispiel 1), weit über jedem\nLaborfeld.</p>",
    "name": "Molekularfeld-Modell",
    "tab": "vertiefung",
    "titel": "Molekularfeld-Modell"
   },
   {
    "abschnitt": "Bandmagnetismus: das Stoner-Modell",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I\\,D_\\sigma(E_F) \\gt 1, \\qquad \\chi = \\frac{\\chi_P}{1 - I\\,D_\\sigma(E_F)}"
    ],
    "html": "$$ I\\,D_\\sigma(E_F) \\gt 1, \\qquad \\chi = \\frac{\\chi_P}{1 - I\\,D_\\sigma(E_F)} $$\n<p>Nötig ist eine hohe Zustandsdichte an der Fermi-Energie, wie sie die schmalen 3d-Bänder bieten. Unterhalb der Schwelle ist der Stoff\nparamagnetisch, aber seine Pauli-Suszeptibilität ist verstärkt.</p>",
    "name": "Stoner-Kriterium",
    "tab": "vertiefung",
    "titel": "Stoner-Kriterium"
   },
   {
    "abschnitt": "Kleine Teilchen: Superparamagnetismus",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\tau = \\frac{1}{f_0}\\,\\exp(\\Delta), \\qquad \\Delta = \\frac{K_u V}{k_B T}"
    ],
    "html": "$$ \\tau = \\frac{1}{f_0}\\,\\exp(\\Delta), \\qquad \\Delta = \\frac{K_u V}{k_B T} $$\n<p>Für zehn Jahre Datenerhalt bei $f_0 = 1\\,\\mathrm{GHz}$ braucht man $\\Delta \\approx 40$. Bei $\\Delta = 30$ sind es nur noch Stunden.</p>",
    "name": "Néel-Arrhenius und Stabilitätsfaktor",
    "tab": "vertiefung",
    "titel": "Néel-Arrhenius und Stabilitätsfaktor"
   }
  ],
  "symbole": {
   "A": "Austauschsteifigkeit (Energie pro Länge)",
   "B": "magnetische Flussdichte (Magnetfeld)",
   "B_7/2": "Brillouin-Funktion für J = 7/2",
   "B_J": "Brillouin-Funktion",
   "B_K": "Anisotropiefeld 2K_u/M_s",
   "B_M": "Molekularfeld λμ₀M_s",
   "B_c": "Koerzitivfeld",
   "B_dem": "Entmagnetisierungsfeld",
   "B_eff": "effektives Feld am Ort eines Moments (äußeres Feld plus Molekularfeld)",
   "C": "Curie-Konstante",
   "D": "Zustandsdichte (beide Spinrichtungen, pro Volumen und Energie); bei Magnonen Spinwellen-Steifigkeit",
   "D_σ": "Zustandsdichte pro Atom und Spinrichtung",
   "E": "Energie",
   "E_B": "Energiebarriere zwischen den beiden Magnetisierungsrichtungen",
   "E_F": "Fermi-Energie",
   "H": "Hamilton-Operator; in B = μ₀(H + M) magnetische Feldstärke",
   "I": "Stoner-Parameter (Austauschenergie der Bandelektronen)",
   "J": "Gesamtdrehimpuls-Quantenzahl; im Heisenberg-Modell Austauschkonstante",
   "J_ij": "Austauschkonstante zwischen den Spins i und j",
   "K": "Anisotropiekonstante (Energie pro Volumen)",
   "K_1": "Konstante der Kristallanisotropie",
   "K_u": "uniaxiale Anisotropiekonstante (Energie pro Volumen)",
   "L": "Bahndrehimpuls-Quantenzahl",
   "M": "Magnetisierung (magnetisches Moment pro Volumen)",
   "M_s": "Sättigungsmagnetisierung, im Ferromagneten spontane Magnetisierung",
   "M_sat": "Sättigungsmagnetisierung",
   "M_x": "x-Komponente der Magnetisierung",
   "M_y": "y-Komponente der Magnetisierung",
   "M_z": "z-Komponente der Magnetisierung",
   "N": "Entmagnetisierungsfaktor",
   "N_x": "Entmagnetisierungsfaktor in x-Richtung",
   "N_y": "Entmagnetisierungsfaktor in y-Richtung",
   "N_z": "Entmagnetisierungsfaktor in z-Richtung",
   "S": "Spin-Quantenzahl",
   "S_1": "Spin von Elektron 1",
   "S_2": "Spin von Elektron 2",
   "S_i": "Spin am Gitterplatz i",
   "S_j": "Spin am Gitterplatz j",
   "T": "Temperatur",
   "T_1": "erste Temperatur",
   "T_2": "zweite Temperatur",
   "T_B": "Blocking-Temperatur",
   "T_C": "Curie-Temperatur",
   "T_N": "Néel-Temperatur",
   "V": "Volumen des Teilchens",
   "Z": "Zahl der Elektronen pro Atom",
   "a": "Gitterkonstante bzw. Abstand benachbarter Atome",
   "b": "Konstante im Blochschen T^3/2-Gesetz",
   "d": "Durchmesser des Korns",
   "d_min": "kleinster stabiler Korndurchmesser",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "f_0": "Versuchsfrequenz (Anlauffrequenz)",
   "g": "g-Faktor",
   "g_J": "Landé-Faktor",
   "i": "Index eines Gitterplatzes",
   "j": "Index eines Gitterplatzes",
   "k_B": "Boltzmann-Konstante",
   "k_F": "Fermi-Wellenzahl",
   "m": "reduzierte Magnetisierung M/M_s(0); im Stoner-Modell Moment pro Atom in μ_B",
   "m_J": "magnetische Quantenzahl",
   "m_e": "Elektronenmasse",
   "n": "Teilchendichte (Atome, Ionen oder Elektronen pro Volumen)",
   "n_mag": "Zahl der Magnonen pro Volumen",
   "n_↑": "Zahl der Elektronen mit Spin auf",
   "n_↓": "Zahl der Elektronen mit Spin ab",
   "p": "effektive Magnetonenzahl",
   "q": "Wellenzahl der Spinwelle",
   "r": "Abstand",
   "r_c": "kritischer Radius für eindomänige Teilchen",
   "t_m": "Messzeit",
   "u": "Energiedichte im Stoner-Wohlfarth-Modell",
   "x": "Verhältnis aus magnetischer Energie und Wärmeenergie",
   "z": "Zahl der nächsten Nachbarn",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "β": "kritischer Exponent der Magnetisierung",
   "δ": "Zahl der umverteilten Elektronen pro Atom",
   "δ_W": "Breite der Domänenwand",
   "θ": "Winkel der Magnetisierung zur leichten Achse",
   "λ": "Molekularfeld-Konstante; bei Wellen Wellenlänge",
   "μ": "magnetisches Moment",
   "μ_0": "magnetische Feldkonstante",
   "μ_B": "Bohrsches Magneton",
   "π": "Kreiszahl",
   "σ_W": "Energie der Domänenwand pro Fläche",
   "τ": "mittlere Zeit bis zum Umklappen",
   "χ": "magnetische Suszeptibilität",
   "χ_P": "Pauli-Suszeptibilität",
   "χ_dia": "diamagnetische Suszeptibilität",
   "ψ": "Winkel des Feldes zur leichten Achse",
   "ω": "Kreisfrequenz"
  }
 },
 "magnetismus-materie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{B} = \\mu_r\\,\\mu_0\\vec{H}_0, \\qquad \\mu_r = 1 + \\chi_M"
    ],
    "grund": true,
    "html": "<p>Füllt der Stoff die Spule ganz aus, ändert er das Feld $\\vec{B}$, das die Spule allein erzeugen würde ($\\mu_0\\vec{H}_0$), um den Faktor $\\mu_r$.\nDie Suszeptibilität $\\chi_M$ ist bei Diamagneten negativ, bei Paramagneten klein und positiv, bei Ferromagneten sehr groß.</p>",
    "name": "Feld in Materie",
    "tab": "verstehen",
    "titel": "Feld in Materie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\chi_M = C/T"
    ],
    "grund": true,
    "html": "<p>Bei Paramagneten sinkt die Suszeptibilität umgekehrt proportional zur Temperatur $T$,\nweil die Wärmebewegung die Ausrichtung der Momente stört. $C$ ist eine Materialkonstante.</p>",
    "name": "Curie-Gesetz",
    "tab": "verstehen",
    "titel": "Curie-Gesetz"
   },
   {
    "abschnitt": "Ferromagnetismus, Domänen und Hysterese",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_r\\mu_0\\vec{H}",
     "\\propto 1/T"
    ],
    "html": "<p>$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_r\\mu_0\\vec{H}$, $\\mu_r = 1 + \\chi_M$. Diamagnet:\n$\\chi_M \\lt 0$, klein. Paramagnet: $\\chi_M \\gt 0$, klein, bei permanenten Atommomenten $\\propto 1/T$. Ferromagnet:\n$\\chi_M \\gg 1$, Hysterese, verschwindet oberhalb von $T_C$. Dia- und paramagnetische\nKörper spüren nur eine sehr schwache Kraft (merklich erst bei $B\\,\\partial B/\\partial z$ von\n$10^2$ bis $10^3\\,\\mathrm{T^2/m}$), Ferromagnete werden stark angezogen.</p>",
    "name": "Ferromagnetismus, Domänen und Hysterese",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "magnetische Flussdichte",
   "B_0": "Feld ohne Material",
   "B′": "Betrag der Flussdichte in der Luft",
   "B′_n": "Normalkomponente der Flussdichte in der Luft",
   "B′_t": "Tangentialkomponente der Flussdichte in der Luft",
   "C": "Curie-Konstante",
   "D": "dielektrische Verschiebung",
   "E": "elektrische Feldstärke",
   "F": "Kraft",
   "H": "magnetische Erregung",
   "H_0": "Erregung der Spule",
   "H_c": "Koerzitivfeldstärke",
   "I": "Stromstärke",
   "M": "Magnetisierung",
   "N": "Windungszahl",
   "T": "absolute Temperatur",
   "T_C": "Curie-Temperatur",
   "V": "Volumen",
   "W": "Energie",
   "g": "Erdbeschleunigung",
   "j": "Stromdichte",
   "j_M": "Magnetisierungsstromdichte",
   "k_B": "Boltzmann-Konstante, 1,381·10⁻²³ J/K",
   "l": "mittlere Länge des Eisenrings",
   "m": "Masse",
   "n": "Windungen pro Länge",
   "p_M": "magnetisches Dipolmoment",
   "s": "Breite des Luftspalts",
   "x": "Verhältnis aus Zeeman-Energie und thermischer Energie",
   "z": "Ortskoordinate",
   "α": "Winkel gegen die Flächennormale",
   "ε_0": "elektrische Feldkonstante",
   "ε_r": "relative Permittivität (Dielektrizitätszahl)",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "μ_B": "Bohrsches Magneton, 9,274·10⁻²⁴ J/T",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "χ_M": "magnetische Suszeptibilität"
  }
 },
 "magnetostatik": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_C \\vec{B}\\cdot\\mathrm{d}\\vec{s} = \\mu_0 I_\\text{umschlossen}"
    ],
    "grund": true,
    "html": "<p>Läufst du das Magnetfeld $\\vec{B}$ entlang eines geschlossenen Weges $C$ ab und summierst auf,\nerhältst du den Strom, den der Weg umschließt, mal der magnetischen Feldkonstante $\\mu_0$.</p>",
    "name": "Ampèresches Gesetz",
    "tab": "verstehen",
    "titel": "Ampèresches Gesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "B(r) = \\frac{\\mu_0 I}{2\\pi r}"
    ],
    "grund": true,
    "html": "<p>Außerhalb des Drahtes fällt das Feld wie $1/r$ mit dem Abstand $r$ von der Drahtachse ab\nund wächst mit der Stromstärke $I$.</p>",
    "name": "Feld eines geraden Drahtes",
    "tab": "verstehen",
    "titel": "Feld eines geraden Drahtes"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "B = \\mu_0 n I"
    ],
    "grund": true,
    "html": "<p>Im Inneren hängt das Feld nur von der Stromstärke und von $n$ ab, der Zahl der\nWindungen pro Meter. Die Dicke der Spule spielt keine Rolle.</p>",
    "name": "Feld einer langen Spule",
    "tab": "verstehen",
    "titel": "Feld einer langen Spule"
   },
   {
    "abschnitt": "Helmholtz-Spulenpaar",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{s} = \\mu_0 I",
     "B = \\mu_0 I/(2\\pi r)",
     "\\mathrm{d}\\vec{B} = \\frac{\\mu_0 I}{4\\pi}\\frac{\\mathrm{d}\\vec{s}\\times\\hat{r}}{r^2}",
     "B = \\mu_0 I/(2R)",
     "\\vec{p}_M = I\\vec{A}",
     "B = 0{,}716\\,\\mu_0 N I/R"
    ],
    "html": "<p>$\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{s} = \\mu_0 I$. Draht: $B = \\mu_0 I/(2\\pi r)$. Lange Spule:\n$B = \\mu_0 n I$. Biot-Savart: $\\mathrm{d}\\vec{B} = \\frac{\\mu_0 I}{4\\pi}\\frac{\\mathrm{d}\\vec{s}\\times\\hat{r}}{r^2}$.\nSchleifenmitte: $B = \\mu_0 I/(2R)$. Dipolmoment $\\vec{p}_M = I\\vec{A}$. Helmholtz-Paar:\n$B = 0{,}716\\,\\mu_0 N I/R$ in der Mitte, nahezu homogen.</p>",
    "name": "Helmholtz-Spulenpaar",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Vektorpotential bzw. Fläche",
   "A′": "Vektorpotential nach der Umeichung, mit demselben Magnetfeld",
   "B": "magnetische Flussdichte (Magnetfeld)",
   "C": "geschlossener Weg",
   "I": "Stromstärke",
   "L": "Länge der Spule",
   "N": "Windungszahl",
   "R": "Radius von Schleife bzw. Spule; beim Draht aus Biot-Savart senkrechter Abstand zum Draht",
   "R_0": "Radius des Drahtes",
   "V": "Volumen",
   "V_2": "Volumen der Stromverteilung",
   "d": "Abstand der Spulen bzw. Drähte",
   "e": "Einheitsvektor vom Aufpunkt zur Quelle",
   "e_12": "Einheitsvektor von Aufpunkt zur Quelle",
   "f": "Funktion",
   "j": "Stromdichte",
   "n": "Windungen pro Länge",
   "p_M": "magnetisches Dipolmoment",
   "r": "Abstand von der Drahtachse bzw. Abstand zum Aufpunkt",
   "r_1": "Abstand zum ersten Draht",
   "r_2": "Abstand zum zweiten Draht",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "s": "Wegelement bzw. Bogenlänge",
   "x": "Ortskoordinate",
   "y": "Ortskoordinate",
   "z": "Ort auf der Achse",
   "α": "Winkel zwischen Verbindungslinie und Senkrechter",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "φ": "Azimutwinkel bzw. elektrisches Potential"
  }
 },
 "massenspektrometer": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "r = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}} \\quad\\propto\\quad \\sqrt{m}"
    ],
    "grund": true,
    "html": "<p>Ein Ion der Masse $m$ und Ladung $q$,\nbeschleunigt mit der Spannung $U$, fliegt im Magnetfeld $B$ auf einem Kreis mit diesem\nRadius $r$. Schwere Ionen fliegen weitere Bögen.</p>",
    "name": "Bahnradius im Magnetfeld",
    "tab": "verstehen",
    "titel": "Bahnradius im Magnetfeld"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_c = \\frac{qB}{m}"
    ],
    "grund": true,
    "html": "<p>Mit dieser Kreisfrequenz läuft ein Ion im Magnetfeld um, das sind $\\omega_c/(2\\pi)$ Umläufe pro Sekunde. Das Feld ist\n$B$. Die Frequenz hängt nicht von der Geschwindigkeit ab, nur von Ladung und Masse,\ndeshalb lässt sich die Masse über eine Frequenz sehr genau messen.</p>",
    "name": "Zyklotronfrequenz",
    "tab": "verstehen",
    "titel": "Zyklotronfrequenz"
   },
   {
    "abschnitt": "Die Penning-Falle",
    "art": "",
    "aus_text": true,
    "formeln": [
     "r = 2E_\\text{kin}/(qE)",
     "r = p/(qB)",
     "x = \\frac{m}{q}\\frac{E}{B^2Lz_0}y^2",
     "t = L\\sqrt{m/(2qU)}",
     "R = m/\\Delta m = t/(2\\Delta t)",
     "\\Delta\\Phi = 0",
     "|q_x| = 0{,}706",
     "a_x = 0{,}237",
     "\\omega_\\pm = \\omega_c/2 \\pm\\sqrt{\\omega_c^2/4 - \\omega_z^2/2}",
     "\\omega_c^2 = \\omega_+^2 + \\omega_z^2 + \\omega_-^2",
     "m = qB/\\omega_c"
    ],
    "html": "<p>Elektrisches Feld: $r = 2E_\\text{kin}/(qE)$ (Energiefilter); Magnetfeld: $r = p/(qB)$ (Impulsfilter). Thomson-Parabeln:\n$x = \\frac{m}{q}\\frac{E}{B^2Lz_0}y^2$. Flugzeit $t = L\\sqrt{m/(2qU)}$, Auflösung $R = m/\\Delta m = t/(2\\Delta t)$.\nEarnshaw: $\\Delta\\Phi = 0$ verbietet Fallen allein aus statischen elektrischen Feldern. Quadrupol: Mathieu-Gleichung, stabil im Dreieck mit Spitze\n$|q_x| = 0{,}706$, $a_x = 0{,}237$. Penning-Falle: $\\omega_\\pm = \\omega_c/2 \\pm\\sqrt{\\omega_c^2/4 - \\omega_z^2/2}$,\n$\\omega_c^2 = \\omega_+^2 + \\omega_z^2 + \\omega_-^2$, $m = qB/\\omega_c$.</p>",
    "name": "Die Penning-Falle",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Massenzahl (Zahl der Nukleonen)",
   "B": "magnetische Flussdichte",
   "E": "elektrische Feldstärke bzw. Energie (in E = mc²)",
   "E_B": "Bindungsenergie des Kerns",
   "E_kin": "kinetische Energie",
   "L": "Länge des Feldbereichs bzw. der Flugstrecke",
   "N": "Neutronenzahl",
   "R": "Auflösungsvermögen m/Δm",
   "U": "Spannung (Beschleunigung bzw. Gleichspannung)",
   "U_0": "Spannung zwischen Ring und Endkappen der Penning-Falle",
   "V": "Amplitude der Wechselspannung",
   "Z": "Ordnungszahl (Zahl der Protonen)",
   "a_x": "Mathieu-Parameter der Gleichspannung",
   "a_y": "Mathieu-Parameter der Gleichspannung für die y-Richtung",
   "c": "Lichtgeschwindigkeit",
   "d": "charakteristische Größe der Penning-Falle",
   "e": "Elementarladung bzw. Eulersche Zahl",
   "e_z": "Einheitsvektor in z-Richtung",
   "i": "imaginäre Einheit",
   "m": "Masse des Ions",
   "m_H": "Masse des Wasserstoffatoms",
   "m_n": "Masse des Neutrons",
   "p": "Impuls",
   "q": "Ladung des Ions",
   "q_x": "Mathieu-Parameter der Wechselspannung",
   "q_y": "Mathieu-Parameter der Wechselspannung für die y-Richtung",
   "r": "Bahnradius bzw. Abstand von der Fallenachse",
   "r_0": "Abstand der Elektroden von der Achse bzw. Radius des Rings",
   "s": "Abstand vom Eintrittsspalt",
   "t": "Zeit bzw. Flugzeit",
   "u": "komplexe Ortskoordinate x + iy",
   "v": "Geschwindigkeit",
   "x": "Ablenkung in x-Richtung bzw. Koordinate",
   "y": "Ablenkung in y-Richtung bzw. Koordinate",
   "z": "Koordinate längs der Fallenachse",
   "z_0": "Abstand Feldmitte–Schirm bzw. halber Abstand der Endkappen",
   "α": "Winkel gegen die Sollrichtung bzw. Koeffizient des Potentials",
   "β": "Koeffizient des Potentials",
   "γ": "Koeffizient des Potentials",
   "μ": "Vorsilbe Mikro, ein Millionstel (µs = Mikrosekunde)",
   "ν": "Frequenz",
   "ξ": "dimensionslose Zeit Ωt/2",
   "π": "Kreiszahl",
   "ω": "Kreisfrequenz",
   "ω_+": "reduzierte Zyklotronfrequenz",
   "ω_c": "Zyklotronfrequenz",
   "ω_z": "axiale Frequenz der Penning-Falle",
   "ω_±": "Eigenfrequenzen der Radialbewegung",
   "ω_−": "Magnetronfrequenz"
  }
 },
 "materiewellen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lambda = \\frac{h}{p}"
    ],
    "grund": true,
    "html": "<p>Die Wellenlänge $\\lambda$ eines Teilchens ist die Plancksche Konstante $h$ geteilt durch seinen Impuls $p$. Je schwerer und schneller das Teilchen, desto kürzer die Welle.</p>",
    "name": "De-Broglie-Wellenlänge",
    "tab": "verstehen",
    "titel": "De-Broglie-Wellenlänge"
   },
   {
    "abschnitt": "Die de-Broglie-Beziehungen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lambda = \\frac{h}{\\sqrt{2\\,m_e\\,e\\,U}} \\approx \\frac{1{,}226\\,\\mathrm{nm}}{\\sqrt{U/\\mathrm{V}}} ."
    ],
    "html": "<p>Quanteneffekte treten auf, wenn $\\lambda_\\text{dB}$ in die Größenordnung der Längen im Experiment kommt oder der Schirm so weit weg steht, dass man auch sehr kleine Beugungswinkel auflöst. Für Elektronen, die mit der Spannung $U$ beschleunigt wurden\n($E = eU$), gilt nichtrelativistisch</p>\n$$ \\lambda = \\frac{h}{\\sqrt{2\\,m_e\\,e\\,U}} \\approx \\frac{1{,}226\\,\\mathrm{nm}}{\\sqrt{U/\\mathrm{V}}} . $$\n<p>Bei hoher Geschwindigkeit ($\\beta = v/c$) ist $\\lambda = (h/m_e c)/\\beta\\gamma$ mit $h/m_e c = 2{,}43\\,\\mathrm{pm}$.</p>",
    "name": "Die de-Broglie-Beziehungen",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Die Heisenbergsche Unschärferelation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2} , \\qquad \\Delta y\\,\\Delta p_y \\ge \\frac{\\hbar}{2} , \\\\ \\Delta z\\,\\Delta p_z \\ge \\frac{\\hbar}{2} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Delta x\\,\\Delta p_x \\ge \\frac{\\hbar}{2} , \\qquad \\Delta y\\,\\Delta p_y \\ge \\frac{\\hbar}{2} , \\\\ \\Delta z\\,\\Delta p_z \\ge \\frac{\\hbar}{2} . \\end{gathered} $$\n<p>Dabei sind $\\Delta x$, $\\Delta p$ die Standardabweichungen von Ort und Impuls im gleichen Zustand. Gleichheit gilt nur für ein Gauß-Paket ohne Chirp (seine Phase darf höchstens linear von $x$ abhängen), hier zur Zeit $t=0$. Wird es breiter, wächst das Produkt\n$\\Delta x\\,\\Delta p = \\sigma_p\\sigma_x(t)$ über $\\hbar/2$.</p>",
    "name": "Heisenbergsche Unschärferelation",
    "tab": "vertiefung",
    "titel": "Heisenbergsche Unschärferelation"
   }
  ],
  "symbole": {
   "A": "Amplitude der Welle",
   "D": "Atomabstand in der Oberflächenreihe",
   "E": "Energie",
   "I": "Intensität bzw. Häufigkeit am Schirm",
   "L": "Abstand zwischen Spalt bzw. Folie und Schirm",
   "T": "Temperatur",
   "U": "Beschleunigungsspannung",
   "W_1": "Wahrscheinlichkeit für Spalt 1 allein",
   "W_12": "Wahrscheinlichkeit bei beiden Spalten offen",
   "W_2": "Wahrscheinlichkeit für Spalt 2 allein",
   "a": "Amplitudenbetrag der Teilwelle",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "Netzebenenabstand bzw. Spaltabstand",
   "e": "Elementarladung bzw. Eulersche Zahl",
   "f": "beliebige Funktion des Ortes",
   "h": "Plancksche Konstante, h = 6,626 · 10⁻³⁴ J s",
   "i": "imaginäre Einheit, i² = −1",
   "k": "Wellenzahl bzw. Wellenvektor, k = 2π/λ",
   "k_0": "mittlere Wellenzahl des Pakets",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse des Teilchens",
   "m_e": "Masse des Elektrons",
   "m_n": "Masse des Neutrons",
   "m_p": "Masse des Protons",
   "n": "Beugungsordnung (ganze Zahl)",
   "p": "Impuls",
   "r": "Ortsvektor bzw. Radius des Beugungsrings",
   "s": "Strecke bzw. Abstand auf dem Schirm",
   "t": "Zeit",
   "v": "Geschwindigkeit des Teilchens",
   "v_g": "Gruppengeschwindigkeit, Geschwindigkeit des Pakets",
   "v_ph": "Phasengeschwindigkeit, Geschwindigkeit der Wellenberge",
   "x": "Ort (Koordinate)",
   "x_0": "Ort des Pakets zur Zeit null",
   "y": "Koordinate senkrecht zu x",
   "z": "Koordinate senkrecht zu x und y",
   "ħ": "reduzierte Plancksche Konstante h/(2π)",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "δ": "Phasendifferenz der beiden Teilwellen",
   "θ": "Streuwinkel bzw. Beugungswinkel bzw. Bragg-Winkel (Glanzwinkel)",
   "λ": "Wellenlänge",
   "λ_dB": "de-Broglie-Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel (µg = Mikrogramm)",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "σ_k": "Breite der Wellenzahlverteilung, σ_k = σ_p/ħ",
   "σ_p": "Impulsbreite des Pakets",
   "σ_v": "Geschwindigkeitsbreite des Pakets, σ_v = σ_p/m",
   "σ_x": "Ortsbreite des Pakets",
   "σ_x0": "Ortsbreite des Pakets zur Zeit null",
   "τ": "Zeitkonstante des Zerfließens bzw. Lebensdauer",
   "φ": "Spektralfunktion, Impulsverteilung des Pakets",
   "φ_1": "Phase der Teilwelle 1",
   "φ_2": "Phase der Teilwelle 2",
   "φ_j": "Phase der Teilwelle j",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz",
   "ω_0": "Kreisfrequenz zur mittleren Wellenzahl",
   "◌̂": "als Operator",
   "◌̃": "Fourier-Transformierte"
  }
 },
 "matrizen": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(AB)_{ij} = \\sum_{k=1}^{m} a_{ik}\\,b_{kj}",
     "\\begin{gathered} \\det M = \\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc \\\\ \\det A = \\sum_{j=1}^{n} (-1)^{i+j}\\, a_{ij}\\,\\det A_{ij} \\end{gathered}",
     "\\begin{gathered} \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\\\ (AB)^{-1} = B^{-1}A^{-1} \\end{gathered}",
     "O^T O = \\mathbf 1, \\qquad D(\\varphi) = \\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix}"
    ],
    "html": "$$ (AB)_{ij} = \\sum_{k=1}^{m} a_{ik}\\,b_{kj} $$\n$$ \\begin{gathered} \\det M = \\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc \\\\ \\det A = \\sum_{j=1}^{n} (-1)^{i+j}\\, a_{ij}\\,\\det A_{ij} \\end{gathered} $$\n$$ \\begin{gathered} \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\\\ (AB)^{-1} = B^{-1}A^{-1} \\end{gathered} $$\n$$ O^T O = \\mathbf 1, \\qquad D(\\varphi) = \\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix} $$",
    "name": "Rechnen mit Matrizen",
    "tab": "verstehen",
    "titel": "Rechnen mit Matrizen"
   }
  ],
  "symbole": {
   "A": "Matrix A",
   "A_ij": "Streichmatrix: A ohne Zeile i und Spalte j",
   "B": "Matrix B",
   "C": "Matrix C = AB",
   "C_12": "Element von C in Zeile 1, Spalte 2",
   "D": "Drehmatrix",
   "D_z": "Drehmatrix für eine Drehung um die z-Achse",
   "F": "Vektor der beiden Seilkräfte bzw. Kraftvektor",
   "I": "Trägheitstensor (3×3-Matrix)",
   "L": "Drehimpuls",
   "M": "Matrix M (in den Beispielen: Abbildungsmatrix)",
   "M_11": "Element von M in Zeile 1, Spalte 1",
   "M_12": "Element von M in Zeile 1, Spalte 2",
   "M_1m": "Element von M in Zeile 1, letzte Spalte",
   "M_21": "Element von M in Zeile 2, Spalte 1",
   "M_22": "Element von M in Zeile 2, Spalte 2",
   "M_23": "Element von M in Zeile 2, Spalte 3",
   "M_2m": "Element von M in Zeile 2, letzte Spalte",
   "M_ij": "Element von M in Zeile i und Spalte j",
   "M_ji": "Element von M in Zeile j und Spalte i",
   "M_n1": "Element von M in der letzten Zeile, Spalte 1",
   "M_n2": "Element von M in der letzten Zeile, Spalte 2",
   "M_nm": "Element von M in der letzten Zeile und letzten Spalte",
   "O": "orthogonale Matrix",
   "S": "Spiegelmatrix",
   "a": "Eintrag oben links (bzw. Vektor a)",
   "a_11": "Element in Zeile 1, Spalte 1",
   "a_12": "Element in Zeile 1, Spalte 2",
   "a_13": "Element in Zeile 1, Spalte 3",
   "a_21": "Element in Zeile 2, Spalte 1",
   "a_22": "Element in Zeile 2, Spalte 2",
   "a_23": "Element in Zeile 2, Spalte 3",
   "a_31": "Element in Zeile 3, Spalte 1",
   "a_32": "Element in Zeile 3, Spalte 2",
   "a_33": "Element in Zeile 3, Spalte 3",
   "a_ij": "Element von A in Zeile i und Spalte j",
   "a_ik": "Element von A in Zeile i und Spalte k",
   "a_x": "x-Komponente von a",
   "a_y": "y-Komponente von a",
   "a_z": "z-Komponente von a",
   "b": "Eintrag oben rechts (bzw. Vektor b)",
   "b_kj": "Element von B in Zeile k und Spalte j",
   "b_x": "x-Komponente von b",
   "b_y": "y-Komponente von b",
   "b_z": "z-Komponente von b",
   "c": "Eintrag unten links",
   "c_α": "Abkürzung für cos α",
   "c_β": "Abkürzung für cos β",
   "d": "Eintrag unten rechts",
   "e": "Eintrag der zweiten Matrix",
   "e_j": "Einheitsvektor der Achse j",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_y": "Einheitsvektor in y-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "Eintrag der zweiten Matrix",
   "g": "Eintrag der zweiten Matrix",
   "h": "Eintrag der zweiten Matrix",
   "i": "Zeilenindex",
   "j": "Spaltenindex",
   "k": "Summationsindex",
   "m": "Anzahl der Spalten",
   "n": "Anzahl der Zeilen",
   "r": "Anzahl der Zeilen von A",
   "s_α": "Abkürzung für sin α",
   "s_β": "Abkürzung für sin β",
   "x": "Vektor x bzw. seine x-Komponente",
   "x_1": "1. Komponente von x",
   "x_2": "2. Komponente von x",
   "x′": "Koordinate entlang der Rampe (gedrehtes System)",
   "y": "y-Komponente",
   "y′": "Koordinate senkrecht zur Rampe (gedrehtes System)",
   "z": "z-Achse bzw. z-Komponente",
   "α": "Drehwinkel",
   "β": "Drehwinkel",
   "δ_ij": "Kronecker-Delta: 1 für i = j, sonst 0",
   "λ": "reelle Zahl (Skalar)",
   "φ": "Drehwinkel",
   "ω": "Winkelgeschwindigkeit",
   "◌̂": "Einheitsvektor"
  }
 },
 "maxwell": {
  "kaesten": [
   {
    "abschnitt": "Wie es weitergeht",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\operatorname{div}\\vec{E} = \\rho/\\varepsilon_0",
     "\\operatorname{div}\\vec{B} = 0",
     "\\operatorname{rot}\\vec{E} = -\\partial_t\\vec{B}",
     "\\operatorname{rot}\\vec{B} = \\mu_0\\vec{j} + \\tfrac{1}{c^2}\\partial_t\\vec{E}",
     "c^2 = 1/(\\varepsilon_0\\mu_0)",
     "\\oint_{\\partial V}\\vec{E}\\cdot\\mathrm{d}\\vec{A} = Q/\\varepsilon_0",
     "\\oint_{\\partial V}\\vec{B}\\cdot\\mathrm{d}\\vec{A} = 0",
     "\\oint_{\\partial A}\\vec{E}\\cdot\\mathrm{d}\\vec{s} = -\\tfrac{\\mathrm{d}}{\\mathrm{d}t}\\int_A\\vec{B}\\cdot\\mathrm{d}\\vec{A}",
     "\\oint_{\\partial A}\\vec{B}\\cdot\\mathrm{d}\\vec{s} = \\mu_0 I + \\tfrac{1}{c^2}\\tfrac{\\mathrm{d}}{\\mathrm{d}t}\\int_A\\vec{E}\\cdot\\mathrm{d}\\vec{A}",
     "\\vec{j}_D = \\partial_t\\vec{D}",
     "w = \\tfrac{1}{2}(\\vec{E}\\cdot\\vec{D} + \\vec{H}\\cdot\\vec{B})",
     "\\vec{S} = \\vec{E}\\times\\vec{H}",
     "\\mathrm{d}(W_\\text{mech} + W_\\text{Feld})/\\mathrm{d}t = -\\oint \\vec{S}\\cdot\\mathrm{d}\\vec{A}",
     "\\vec{g} = \\vec{D}\\times\\vec{B}"
    ],
    "html": "<p>Maxwell im Vakuum: $\\operatorname{div}\\vec{E} = \\rho/\\varepsilon_0$, $\\operatorname{div}\\vec{B} = 0$, $\\operatorname{rot}\\vec{E} = -\\partial_t\\vec{B}$,\n$\\operatorname{rot}\\vec{B} = \\mu_0\\vec{j} + \\tfrac{1}{c^2}\\partial_t\\vec{E}$ mit $c^2 = 1/(\\varepsilon_0\\mu_0)$.\nIntegralform: $\\oint_{\\partial V}\\vec{E}\\cdot\\mathrm{d}\\vec{A} = Q/\\varepsilon_0$, $\\oint_{\\partial V}\\vec{B}\\cdot\\mathrm{d}\\vec{A} = 0$,\n$\\oint_{\\partial A}\\vec{E}\\cdot\\mathrm{d}\\vec{s} = -\\tfrac{\\mathrm{d}}{\\mathrm{d}t}\\int_A\\vec{B}\\cdot\\mathrm{d}\\vec{A}$,\n$\\oint_{\\partial A}\\vec{B}\\cdot\\mathrm{d}\\vec{s} = \\mu_0 I + \\tfrac{1}{c^2}\\tfrac{\\mathrm{d}}{\\mathrm{d}t}\\int_A\\vec{E}\\cdot\\mathrm{d}\\vec{A}$.\nVerschiebungsstrom: $\\vec{j}_D = \\partial_t\\vec{D}$, die einfachste Wahl, die zur Ladungserhaltung passt.\nEnergiedichte $w = \\tfrac{1}{2}(\\vec{E}\\cdot\\vec{D} + \\vec{H}\\cdot\\vec{B})$, Energiestrom $\\vec{S} = \\vec{E}\\times\\vec{H}$,\nPoynting-Satz $\\mathrm{d}(W_\\text{mech} + W_\\text{Feld})/\\mathrm{d}t = -\\oint \\vec{S}\\cdot\\mathrm{d}\\vec{A}$.\nImpulsdichte des Feldes $\\vec{g} = \\vec{D}\\times\\vec{B}$.</p>",
    "name": "Wie es weitergeht",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche (z. B. Plattenfläche)",
   "B": "magnetische Flussdichte",
   "C": "Kapazität",
   "D": "elektrische Flussdichte (Verschiebungsfeld)",
   "E": "elektrische Feldstärke",
   "E_0": "Amplitude der Feldstärke",
   "F": "Kraft",
   "H": "magnetische Feldstärke",
   "I": "Stromstärke",
   "I_D": "Verschiebungsstrom",
   "I_frei": "freier Strom durch die Fläche",
   "M": "Magnetisierung",
   "P": "elektrische Polarisation",
   "P_S": "Leistung des Strahls",
   "Q": "Ladung",
   "Q_frei": "freie Ladung im Volumen",
   "R": "Radius der Platten, des Drahtes oder Widerstand",
   "S": "Poynting-Vektor (Energiestromdichte)",
   "U": "Spannung",
   "U_0": "Amplitude der Spannung",
   "V": "Volumen, ∂V ist seine geschlossene Hülle",
   "W": "Energie",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "Plattenabstand",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "g": "Impulsdichte des Feldes",
   "j": "Stromdichte",
   "j_0": "Ergänzungsstrom (Verschiebungsstrom)",
   "j_D": "Verschiebungsstromdichte",
   "l": "Länge des Drahtes",
   "q": "Ladung",
   "r": "Abstand von der Achse",
   "s": "Weg entlang des Rings, ds ist ein kleines Wegstück",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "w": "Energiedichte des Feldes",
   "Φ_E": "elektrischer Fluss",
   "Φ_M": "magnetischer Fluss",
   "ε_0": "elektrische Feldkonstante, ≈ 8,854·10⁻¹² F/m",
   "ε_r": "relative Permittivität",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_0": "magnetische Feldkonstante, ≈ 4π·10⁻⁷ N/A²",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ρ_spez": "spezifischer Widerstand des Drahtes",
   "σ": "elektrische Leitfähigkeit",
   "τ": "Relaxationszeit",
   "φ": "elektrisches Potential",
   "ω": "Kreisfrequenz"
  }
 },
 "mehrdim-ableitung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial f}{\\partial x}(x, y) = \\lim_{h \\to 0} \\frac{f(x + h, y) - f(x, y)}{h}"
    ],
    "grund": true,
    "html": "<p>Die Steigung in\n$x$-Richtung, wenn man $y$ festhält. Gerechnet wird wie in\neiner Variablen.</p>",
    "name": "Partielle Ableitung",
    "tab": "verstehen",
    "titel": "Partielle Ableitung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\nabla f = \\begin{pmatrix} \\partial f/\\partial x \\\\ \\partial f/\\partial y \\end{pmatrix} \\\\ \\partial_v f = \\nabla f \\cdot v = |\\nabla f|\\cos\\theta \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Für eine\nRichtung $v$ der Länge 1 ist die Steigung das Skalarprodukt\nmit dem Gradienten. Am größten ist sie für $\\theta = 0$.</p>",
    "name": "Gradient und Richtungsableitung",
    "tab": "verstehen",
    "titel": "Gradient und Richtungsableitung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f(x_0 + h) \\approx f(x_0) + \\nabla f(x_0) \\cdot h"
    ],
    "grund": true,
    "html": "<p>Für eine kleine\nVerschiebung $h$ ändert sich der Funktionswert um Gradient mal\nVerschiebung. So rechnet man auch Messunsicherheiten\nweiter.</p>",
    "name": "Lineare Näherung",
    "tab": "verstehen",
    "titel": "Lineare Näherung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}}{\\mathrm{d}t} f\\bigl(\\gamma(t)\\bigr) = \\nabla f\\bigl(\\gamma(t)\\bigr) \\cdot \\dot\\gamma(t)"
    ],
    "grund": true,
    "html": "<p>Läuft man auf\nder Bahn $\\gamma(t)$ mit der Geschwindigkeit $\\dot\\gamma$,\nändert sich $f$ mit der Rate Gradient mal Geschwindigkeit.</p>",
    "name": "Kettenregel entlang einer Bahn",
    "tab": "verstehen",
    "titel": "Kettenregel entlang einer Bahn"
   },
   {
    "abschnitt": "Kurven",
    "art": "",
    "aus_text": false,
    "formeln": [
     "L(\\gamma) = \\int_a^b \\|\\dot\\gamma(t)\\|\\,\\mathrm d t ."
    ],
    "html": "<p>Für eine stetig differenzierbare Kurve\n$\\gamma\\colon [a, b] \\to \\mathbb R^d$ ist\n$$ L(\\gamma) = \\int_a^b \\|\\dot\\gamma(t)\\|\\,\\mathrm d t . $$\nDie Länge ändert sich nicht bei Umparametrisierung\n$\\gamma \\circ \\varphi$ mit stetig differenzierbarem, bijektivem\n$\\varphi$ und $\\varphi' \\ne 0$. Der Graph von\n$f \\in C^1([a, b])$ hat die Länge\n$\\int_a^b \\sqrt{1 + f'(t)^2}\\,\\mathrm d t$.</p>",
    "name": "Länge einer Kurve",
    "tab": "vertiefung",
    "titel": "Länge einer Kurve"
   },
   {
    "abschnitt": "Richtungsableitungen und partielle Ableitungen",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\partial_v f(x_0) &= \\lim_{h \\to 0} \\frac{f(x_0 + h v) - f(x_0)}{h} \\\\ &= \\frac{\\mathrm d}{\\mathrm d h} f(x_0 + h v)\\Big|_{h = 0} \\end{aligned}",
     "J f(x_0) = \\bigl(\\partial_j f_i(x_0)\\bigr)_{i = 1, \\dots, p;\\ j = 1, \\dots, d} ."
    ],
    "html": "<p>Für $v \\in \\mathbb R^d$ heißt\n$$ \\begin{aligned} \\partial_v f(x_0) &= \\lim_{h \\to 0} \\frac{f(x_0 + h v) - f(x_0)}{h} \\\\ &= \\frac{\\mathrm d}{\\mathrm d h} f(x_0 + h v)\\Big|_{h = 0} \\end{aligned} $$\n<strong>Richtungsableitung</strong>, falls der Grenzwert\nexistiert. Für die Einheitsvektoren $e_j$ heißt\n$\\partial_j f = \\partial_{e_j} f = \\dfrac{\\partial f}{\\partial x_j}$\n<strong>partielle Ableitung</strong>. Die\n<strong>Jacobi-Matrix</strong> ist die $p \\times d$-Matrix\n$$ J f(x_0) = \\bigl(\\partial_j f_i(x_0)\\bigr)_{i = 1, \\dots, p;\\ j = 1, \\dots, d} . $$\nFür $p = 1$ hat sie eine Zeile; deren Einträge bilden den\n<strong>Gradienten</strong>\n$\\nabla f(x_0) = \\bigl(\\partial_1 f(x_0), \\dots, \\partial_d f(x_0)\\bigr)$.</p>",
    "name": "Richtungs- und partielle Ableitung",
    "tab": "vertiefung",
    "titel": "Definition (Richtungs- und partielle Ableitung)"
   },
   {
    "abschnitt": "Totale Differenzierbarkeit",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(x_0 + h) = f(x_0) + T h + r(h), \\\\ \\lim_{h \\to 0} \\frac{r(h)}{\\|h\\|} = 0 . \\end{gathered}"
    ],
    "html": "<p>$f$ heißt in $x_0$ <strong>(total) differenzierbar</strong>, wenn\nes eine lineare Abbildung $T\\colon \\mathbb R^d \\to \\mathbb R^p$ gibt\nmit\n$$ \\begin{gathered} f(x_0 + h) = f(x_0) + T h + r(h), \\\\ \\lim_{h \\to 0} \\frac{r(h)}{\\|h\\|} = 0 . \\end{gathered} $$\n$T$ ist eindeutig und heißt <strong>Ableitung</strong>\n$Df(x_0)$.</p>",
    "name": "Totale Ableitung",
    "tab": "vertiefung",
    "titel": "Definition (totale Ableitung)"
   },
   {
    "abschnitt": "Totale Differenzierbarkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\partial_v f(x_0) = Df(x_0)\\,v",
     "\\partial_v f(x_0) = Jf(x_0)\\,v",
     "\\partial_v f(x_0) = \\nabla f(x_0) \\cdot v"
    ],
    "html": "<p>Ist $f$ in $x_0$ differenzierbar, so gilt:</p>\n<ol type=\"a\">\n<li>$f$ ist in $x_0$ stetig.</li>\n<li>Jede Richtungsableitung existiert, und\n$\\partial_v f(x_0) = Df(x_0)\\,v$.</li>\n<li>$Df(x_0)$ hat bezüglich der Standardbasen die Matrix\n$Jf(x_0)$, also $\\partial_v f(x_0) = Jf(x_0)\\,v$ und für\n$p = 1$: $\\partial_v f(x_0) = \\nabla f(x_0) \\cdot v$.</li>\n</ol>",
    "name": "Folgerungen der Differenzierbarkeit",
    "tab": "vertiefung",
    "titel": "Satz (Folgerungen der Differenzierbarkeit)"
   },
   {
    "abschnitt": "Totale Differenzierbarkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Existieren alle partiellen Ableitungen von $f$ in einer Umgebung\nvon $x_0$ und sind sie in $x_0$ stetig, so ist $f$ in $x_0$\ndifferenzierbar. Insbesondere ist jedes $f \\in C^1(G)$ (stetig\npartiell differenzierbar) auf ganz $G$ differenzierbar mit\nstetiger Ableitung $x \\mapsto Jf(x)$.</p>",
    "name": "Hinreichendes Kriterium",
    "tab": "vertiefung",
    "titel": "Satz (hinreichendes Kriterium)"
   },
   {
    "abschnitt": "Kettenregel und Mittelwertsatz",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} D(f \\circ g)(x_0) = Df\\bigl(g(x_0)\\bigr)\\,Dg(x_0), \\\\ J_{f \\circ g}(x_0) = J_f\\bigl(g(x_0)\\bigr)\\,J_g(x_0) . \\end{gathered}"
    ],
    "html": "<p>Sei $g\\colon G \\to \\mathbb R^p$ in $x_0$ differenzierbar,\n$G' \\subseteq \\mathbb R^p$ offen mit $g(G) \\subseteq G'$ und\n$f\\colon G' \\to \\mathbb R^q$ in $g(x_0)$ differenzierbar. Dann ist $f \\circ g$ in $x_0$\ndifferenzierbar mit\n$$ \\begin{gathered} D(f \\circ g)(x_0) = Df\\bigl(g(x_0)\\bigr)\\,Dg(x_0), \\\\ J_{f \\circ g}(x_0) = J_f\\bigl(g(x_0)\\bigr)\\,J_g(x_0) . \\end{gathered} $$</p>",
    "name": "Kettenregel",
    "tab": "vertiefung",
    "titel": "Satz (Kettenregel)"
   },
   {
    "abschnitt": "Kettenregel und Mittelwertsatz",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "f(b) - f(a) = \\nabla f(\\xi) \\cdot (b - a)"
    ],
    "html": "<p>Sei die Verbindungsstrecke von $a$ nach $b$ in $G$ enthalten.</p>\n<ol type=\"a\">\n<li>Ist $f\\colon G \\to \\mathbb R$ differenzierbar, so gibt es\n$\\xi$ auf der Strecke mit\n$f(b) - f(a) = \\nabla f(\\xi) \\cdot (b - a)$.</li>\n<li>Ist $f\\colon G \\to \\mathbb R^p$ stetig differenzierbar mit\n$\\|Jf(x)\\| \\le L$ auf der Strecke (Operatornorm), so ist\n$\\|f(b) - f(a)\\| \\le L\\,\\|b - a\\|$.</li>\n</ol>",
    "name": "Mittelwertsatz und Schrankensatz",
    "tab": "vertiefung",
    "titel": "Satz (Mittelwertsatz und Schrankensatz)"
   },
   {
    "abschnitt": "Höhere Ableitungen und der Satz von Schwarz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\partial_j\\partial_k f = \\partial_k\\partial_j f",
     "Hf(x) = \\bigl(\\partial_j\\partial_k f(x)\\bigr)_{j,k=1}^d"
    ],
    "html": "<p>Für $f \\in C^2(G)$ gilt\n$\\partial_j\\partial_k f = \\partial_k\\partial_j f$ für alle $j, k$.\nDie <strong>Hesse-Matrix</strong>\n$Hf(x) = \\bigl(\\partial_j\\partial_k f(x)\\bigr)_{j,k=1}^d$ ist also\nsymmetrisch.</p>",
    "name": "Satz von Schwarz",
    "tab": "vertiefung",
    "titel": "Satz von Schwarz"
   },
   {
    "abschnitt": "Die Taylorformel im Rⁿ",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &f(x_0 + h) \\\\ &\\quad = \\sum_{|\\alpha| \\le m} \\frac{D^\\alpha f(x_0)}{\\alpha!}\\,h^\\alpha + \\sum_{|\\alpha| = m+1} \\frac{D^\\alpha f(\\xi)}{\\alpha!}\\,h^\\alpha . \\end{aligned}",
     "f(x_0 + h) = f(x_0) + \\nabla f(x_0) \\cdot h + \\tfrac12\\,h^{\\mathsf T} Hf(\\xi)\\,h ."
    ],
    "html": "<p>Sei $f \\in C^{m+1}(G)$ reellwertig und die Strecke von $x_0$ nach $x_0 + h$\nin $G$. Dann gibt es $\\xi$ auf dieser Strecke mit\n$$ \\begin{aligned} &f(x_0 + h) \\\\ &\\quad = \\sum_{|\\alpha| \\le m} \\frac{D^\\alpha f(x_0)}{\\alpha!}\\,h^\\alpha + \\sum_{|\\alpha| = m+1} \\frac{D^\\alpha f(\\xi)}{\\alpha!}\\,h^\\alpha . \\end{aligned} $$\nFür $m = 1$ heißt das\n$$ f(x_0 + h) = f(x_0) + \\nabla f(x_0) \\cdot h + \\tfrac12\\,h^{\\mathsf T} Hf(\\xi)\\,h . $$</p>",
    "name": "Taylorformel im Rⁿ",
    "tab": "vertiefung",
    "titel": "Satz (Taylorformel im Rⁿ)"
   }
  ],
  "symbole": {
   "A": "lineare Abbildung bzw. Fläche",
   "B": "symmetrische Matrix",
   "C": "Raum stetig differenzierbarer Funktionen",
   "D": "Ableitungsoperator",
   "F": "Kraft bzw. Hilfsfunktion F(t)",
   "F′": "Ableitung der Hilfsfunktion F nach t",
   "G": "offene Teilmenge des ℝᵈ (Definitionsbereich); mit Strich: des ℝᵖ",
   "H": "Hesse-Matrix",
   "I": "Parameterintervall bzw. Trägheitstensor",
   "J": "Jacobi-Matrix",
   "J_f": "Jacobi-Matrix von f",
   "J_f∘g": "Jacobi-Matrix der Verkettung",
   "J_g": "Jacobi-Matrix von g",
   "K": "abgeschlossene konvexe Menge",
   "L": "Länge einer Kurve bzw. Lipschitz-Konstante",
   "R": "Gaskonstante bzw. Radius",
   "S": "Entropie",
   "T": "lineare Abbildung (totale Ableitung) bzw. Temperatur",
   "T_2": "Taylorpolynom zweiter Ordnung",
   "U": "innere Energie",
   "V": "Potential bzw. Volumen",
   "a": "Anfang des Parameterintervalls bzw. Anfangspunkt",
   "b": "Ende des Parameterintervalls, Endpunkt bzw. konstanter Vorfaktor",
   "c": "konstanter Funktionswert einer Niveaumenge",
   "d": "Zahl der Variablen (Dimension des Urbildraums)",
   "e": "Eulersche Zahl",
   "e_j": "j-ter Einheitsvektor",
   "e_k": "k-ter Einheitsvektor",
   "f": "Funktion mehrerer Variablen",
   "f′": "Ableitung von f (Funktion)",
   "g": "innere Funktion bzw. Fallbeschleunigung",
   "h": "kleiner Verschiebungsvektor bzw. Schrittweite",
   "h_j": "j-te Komponente der Verschiebung",
   "h_k": "k-te Komponente der Verschiebung",
   "i": "Index der Komponente",
   "j": "Index der Koordinate",
   "k": "Index",
   "m": "Ordnung des Taylorpolynoms bzw. Masse",
   "p": "Zahl der Komponenten (Dimension des Zielraums) bzw. Druck",
   "q": "quadratische Form bzw. Dimension des Zielraums",
   "r": "Restterm der linearen Näherung bzw. Radius; mit Pfeil: Ortsvektor",
   "r_f": "Restterm der Näherung von f",
   "r_g": "Restterm der Näherung von g",
   "s": "Schrittweite bzw. neuer Kurvenparameter",
   "t": "Kurvenparameter bzw. Zeit",
   "t_0": "betrachteter Parameterwert",
   "u": "Funktion in Polarkoordinaten",
   "v": "Richtungsvektor bzw. Geschwindigkeit",
   "v_1": "erste Komponente des Richtungsvektors",
   "v_2": "zweite Komponente des Richtungsvektors",
   "x": "erste Koordinate bzw. Punkt im ℝᵈ",
   "x_0": "Punkt, an dem abgeleitet wird",
   "x_1": "erste Messgröße",
   "x_d": "letzte (d-te) Messgröße",
   "x_j": "j-te Koordinate bzw. Messgröße",
   "y": "zweite Koordinate",
   "z": "dritte Koordinate",
   "z_0": "Startpunkt des Koordinatenwegs",
   "z_d": "Endpunkt des Koordinatenwegs",
   "z_k": "Zwischenpunkt beim Koordinatenweg",
   "z_k−1": "vorheriger Zwischenpunkt beim Koordinatenweg",
   "Δ": "Laplace-Operator bzw. Änderung einer Größe",
   "Φ": "Koordinatenabbildung der Polarkoordinaten",
   "α": "Multiindex bzw. Abwurfwinkel",
   "γ": "Kurve (Abbildung von der Zeit auf Punkte)",
   "γ′": "Ableitung von γ nach t, Geschwindigkeitsvektor der Kurve",
   "η": "zweite Zwischenstelle",
   "θ": "Winkel zwischen Richtung und Gradient",
   "ξ": "Zwischenstelle aus dem Mittelwertsatz",
   "ξ_k": "Zwischenstelle im k-ten Schritt",
   "π": "Kreiszahl 3,14…",
   "φ": "Polarwinkel, Umparametrisierung bzw. Hilfsfunktion im Mittelwertsatz",
   "φ′": "Ableitung von φ (Umparametrisierung der Kurve)",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "mehrelektronen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Psi(2, 1) = -\\Psi(1, 2)"
    ],
    "grund": true,
    "html": "<p>Vertauscht man zwei Elektronen 1 und 2,\nwechselt die gemeinsame Wellenfunktion $\\Psi$ das Vorzeichen. Wären beide im selben\nZustand, müsste $\\Psi$ gleich seinem Negativen sein, also null: Dieser Fall kommt nicht\nvor.</p>",
    "name": "Pauli-Prinzip als Formel",
    "tab": "verstehen",
    "titel": "Pauli-Prinzip als Formel"
   },
   {
    "abschnitt": "Ort mal Spin: Singulett und Triplett",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Psi_\\text{Singulett} = \\varphi_\\text{sym}(\\vec r_1, \\vec r_2)\\,\\chi_{0,0} , \\\\ \\Psi_\\text{Triplett} = \\varphi_\\text{anti}(\\vec r_1, \\vec r_2)\\,\\chi_{1,M_S} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Psi_\\text{Singulett} = \\varphi_\\text{sym}(\\vec r_1, \\vec r_2)\\,\\chi_{0,0} , \\\\ \\Psi_\\text{Triplett} = \\varphi_\\text{anti}(\\vec r_1, \\vec r_2)\\,\\chi_{1,M_S} . \\end{gathered} $$\n<p>Der Spin bestimmt so die Symmetrie der Ortswellenfunktion und damit, wie nahe sich die Elektronen kommen. Obwohl der Hamiltonoperator\nden Spin gar nicht enthält, hängt die Energie vom Gesamtspin ab.</p>",
    "name": "Zwei Elektronen",
    "tab": "vertiefung",
    "titel": "Zwei Elektronen"
   },
   {
    "abschnitt": "Angeregte Zustände: direktes und Austauschintegral",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E({}^1L) = E_{1\\text{s}} + E_{nl} + J + K , \\\\ E({}^3L) = E_{1\\text{s}} + E_{nl} + J - K . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} E({}^1L) = E_{1\\text{s}} + E_{nl} + J + K , \\\\ E({}^3L) = E_{1\\text{s}} + E_{nl} + J - K . \\end{gathered} $$\n<p>Bei gleicher Konfiguration liegt das Triplett tiefer. Die Aufspaltung $2K$ ist elektrostatisch, nicht magnetisch; der Spin wirkt nur\nüber die Symmetrie, die er dem Ortsanteil aufzwingt.</p>",
    "name": "Austauschaufspaltung",
    "tab": "vertiefung",
    "titel": "Austauschaufspaltung"
   },
   {
    "abschnitt": "Schalenaufbau und Periodensystem",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Elektronenwellenfunktionen sind antisymmetrisch; daraus folgt das Pauli-Prinzip. Bei zwei Elektronen gehört zum Spin-Triplett ein\nantisymmetrischer Ortsanteil, zum Singulett ein symmetrischer. Die Energien unterscheiden sich um $2K$, das Triplett liegt tiefer. Helium\nhat deshalb zwei getrennte Termsysteme (Para- und Orthohelium) mit metastabilem $2\\,{}^3\\mathrm{S}_1$. In leichten Atomen koppeln die\nDrehimpulse nach LS zu ${}^{2S+1}L_J$, in schweren nach jj. Die Hundschen Regeln bestimmen den Grundterm, das Auffüllen der Schalen das\nPeriodensystem.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Überblick"
   }
  ],
  "symbole": {
   "A": "Spin-Bahn-Konstante eines Terms",
   "E": "Energie",
   "E_0": "Energie ohne Elektronenabstoßung",
   "E_1s": "Energie des 1s-Orbitals",
   "E_2": "Energie des Wasserstoffniveaus n = 2",
   "E_n": "wasserstoffartige Energie zur Hauptquantenzahl n",
   "E_nl": "Energie des Orbitals n, l",
   "H": "Hamiltonoperator; mit Strich nur die Elektronenabstoßung",
   "H_0": "Hamiltonoperator ohne Elektronenabstoßung",
   "H_eff": "effektiver Hamiltonoperator mit Spin-Wechselwirkung",
   "J": "direktes Coulomb-Integral bzw. Quantenzahl des Gesamtdrehimpulses",
   "K": "Austauschintegral",
   "K_1s2p": "Austauschintegral der Konfiguration 1s2p",
   "K_1s2s": "Austauschintegral der Konfiguration 1s2s",
   "K_1s3p": "Austauschintegral der Konfiguration 1s3p",
   "L": "Quantenzahl des Gesamtbahndrehimpulses bzw. Kastenlänge",
   "L_J": "Term mit Bahndrehimpuls L und Gesamtdrehimpuls J",
   "M_J": "z-Komponente des Gesamtdrehimpulses",
   "M_L": "z-Komponente des Gesamtbahndrehimpulses",
   "M_S": "z-Komponente des Gesamtspins",
   "N": "Zahl der Elektronen",
   "P_12": "Austauschoperator der Teilchen 1 und 2",
   "S": "Quantenzahl des Gesamtspins bzw. Gesamtspin",
   "S_1": "Spin des Elektrons 1",
   "S_2": "Spin des Elektrons 2",
   "T": "Temperatur",
   "W": "Ionisierungsenergie",
   "Z": "Kernladungszahl",
   "Z_eff": "effektive Kernladung",
   "a_0": "Bohrscher Radius",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung",
   "h": "Plancksches Wirkungsquantum",
   "i": "Nummer des Elektrons",
   "j": "Gesamtdrehimpuls-Quantenzahl eines Elektrons",
   "j_1": "Gesamtdrehimpuls des Elektrons 1",
   "j_2": "Gesamtdrehimpuls des Elektrons 2",
   "j_i": "Gesamtdrehimpuls des Elektrons i",
   "k": "Zählindex der Periodenlänge",
   "k_B": "Boltzmann-Konstante",
   "l": "Bahndrehimpuls-Quantenzahl",
   "l_i": "Bahndrehimpuls des Elektrons i",
   "m_e": "Elektronenmasse",
   "m_j": "magnetische Quantenzahl zu j",
   "m_l": "magnetische Quantenzahl des Bahndrehimpulses",
   "m_s": "Spin-Quantenzahl in z-Richtung",
   "n": "Hauptquantenzahl",
   "r": "Abstand vom Kern",
   "r_1": "Ort des Elektrons 1",
   "r_12": "Abstand der beiden Elektronen",
   "r_2": "Ort des Elektrons 2",
   "r_i": "Ort bzw. Kernabstand des Elektrons i",
   "s_1": "Spin des Elektrons 1",
   "s_2": "Spin des Elektrons 2",
   "s_i": "Spin des Elektrons i",
   "x_1": "Ort des Teilchens 1 im Kasten",
   "x_2": "Ort des Teilchens 2 im Kasten",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Einteilchenzustand",
   "β": "Einteilchenzustand",
   "δ": "Quantendefekt",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Wellenlänge",
   "μ_0": "magnetische Feldkonstante",
   "μ_B": "Bohrsches Magneton",
   "ν": "Einteilchenzustand bzw. Frequenz",
   "π": "Kreiszahl",
   "φ": "Ortswellenfunktion zweier Elektronen",
   "φ_anti": "antisymmetrische Ortswellenfunktion",
   "φ_sym": "symmetrische Ortswellenfunktion",
   "φ_±": "symmetrische (+) bzw. antisymmetrische (−) Ortswellenfunktion",
   "χ": "Spinzustand zweier Elektronen",
   "χ_0,0": "Spin-Singulett",
   "χ_1,+1": "Triplettzustand mit M_S = +1",
   "χ_1,0": "Triplettzustand mit M_S = 0",
   "χ_1,MS": "Triplettzustand mit M_S",
   "χ_1,−1": "Triplettzustand mit M_S = −1",
   "ψ_1s": "1s-Orbital",
   "ψ_nl": "angeregtes Orbital n, l",
   "ψ_α": "Einteilchenzustand α",
   "ψ_β": "Einteilchenzustand β",
   "ψ_ν": "Einteilchenzustand ν",
   "◌̂": "als Operator"
  }
 },
 "mehrfachintegrale": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\iint_Q f(x, y)\\,\\mathrm dx\\,\\mathrm dy \\\\ &\\quad= \\int_a^b\\Bigl(\\int_c^d f(x, y)\\,\\mathrm dy\\Bigr)\\mathrm dx \\\\ &\\quad= \\int_c^d\\Bigl(\\int_a^b f(x, y)\\,\\mathrm dx\\Bigr)\\mathrm dy \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Das Integral über das\nRechteck $Q = [a, b]\\times[c, d]$ ist die Summe der Scheiben, egal\nin welcher Richtung man schneidet. Für stetige Funktionen gilt das\nimmer.</p>",
    "name": "Satz von Fubini",
    "tab": "verstehen",
    "titel": "Satz von Fubini"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\int_{\\Phi(U)} f(x)\\,\\mathrm d^n x \\\\ &\\quad= \\int_U f\\bigl(\\Phi(u)\\bigr)\\,\\bigl|\\det D\\Phi(u)\\bigr|\\,\\mathrm d^n u \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Beim Wechsel zu neuen\nKoordinaten $u$ kommt der Betrag der Jacobi-Determinante als\nStreckfaktor für das Volumen hinzu.</p>",
    "name": "Transformationsformel",
    "tab": "verstehen",
    "titel": "Transformationsformel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm dx\\,\\mathrm dy = r\\,\\mathrm dr\\,\\mathrm d\\varphi"
    ],
    "grund": true,
    "html": "<p>Ein kleines\nStück der Ebene ist umso größer, je weiter außen es liegt.</p>",
    "name": "Flächenelement in Polarkoordinaten",
    "tab": "verstehen",
    "titel": "Flächenelement in Polarkoordinaten"
   },
   {
    "abschnitt": "Integrale mit Parameter",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "g'(x) = \\int_a^b \\partial_x f(x, y)\\,\\mathrm dy ."
    ],
    "html": "<p>Sei $X \\subset \\mathbb R^k$ offen und\n$f\\colon X\\times[a, b]\\to\\mathbb R$ stetig. Dann ist\n$g(x) = \\int_a^b f(x, y)\\,\\mathrm dy$ stetig auf $X$.</p>\n<p>Ist $k = 1$ und existiert die partielle Ableitung $\\partial_x f$\nund ist sie stetig auf $X\\times[a, b]$, dann ist $g$ stetig\ndifferenzierbar mit</p>\n$$ g'(x) = \\int_a^b \\partial_x f(x, y)\\,\\mathrm dy . $$\n<p>Beides gilt auch für ein kompaktes Intervall $X$, an den\nRandpunkten mit einseitigen Ableitungen.</p>",
    "name": "Parameterintegrale",
    "tab": "vertiefung",
    "titel": "Satz (Parameterintegrale)"
   },
   {
    "abschnitt": "Integrale mit Parameter",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\frac{\\mathrm d}{\\mathrm dx}\\int_{u(x)}^{v(x)} f(x, y)\\,\\mathrm dy \\\\ &\\quad = f\\bigl(x, v(x)\\bigr)\\,v'(x) - f\\bigl(x, u(x)\\bigr)\\,u'(x) \\\\ &\\qquad + \\int_{u(x)}^{v(x)} \\partial_x f(x, y)\\,\\mathrm dy \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} &\\frac{\\mathrm d}{\\mathrm dx}\\int_{u(x)}^{v(x)} f(x, y)\\,\\mathrm dy \\\\ &\\quad = f\\bigl(x, v(x)\\bigr)\\,v'(x) - f\\bigl(x, u(x)\\bigr)\\,u'(x) \\\\ &\\qquad + \\int_{u(x)}^{v(x)} \\partial_x f(x, y)\\,\\mathrm dy \\end{aligned} $$\n<p>für stetiges $f$ mit stetigem $\\partial_x f$ und stetig\ndifferenzierbare Grenzen $u$, $v$.</p>",
    "name": "Leibniz-Regel",
    "tab": "vertiefung",
    "titel": "Leibniz-Regel"
   },
   {
    "abschnitt": "Der Satz von Fubini auf Rechtecken",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_a^b\\Bigl(\\int_c^d f(x, y)\\,\\mathrm dy\\Bigr)\\mathrm dx = \\int_c^d\\Bigl(\\int_a^b f(x, y)\\,\\mathrm dx\\Bigr)\\mathrm dy ."
    ],
    "html": "<p>Für stetiges $f\\colon [a, b]\\times[c, d]\\to\\mathbb R$ gilt</p>\n$$ \\int_a^b\\Bigl(\\int_c^d f(x, y)\\,\\mathrm dy\\Bigr)\\mathrm dx = \\int_c^d\\Bigl(\\int_a^b f(x, y)\\,\\mathrm dx\\Bigr)\\mathrm dy . $$",
    "name": "Satz von Fubini (stetige Funktionen)",
    "tab": "vertiefung",
    "titel": "Satz von Fubini (stetige Funktionen)"
   },
   {
    "abschnitt": "Integrale über Gebiete",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_D f\\,\\mathrm d^2 x = \\int_a^b\\Bigl(\\int_{g_1(x)}^{g_2(x)} f(x, y)\\,\\mathrm dy\\Bigr)\\mathrm dx ."
    ],
    "html": "<p>Sind $g_1 \\le g_2$ stetig auf $[a, b]$ und ist\n$D = \\{(x, y) : a \\le x \\le b,\\ g_1(x) \\le y \\le g_2(x)\\}$, so gilt\nfür stetiges $f$ auf $D$</p>\n$$ \\int_D f\\,\\mathrm d^2 x = \\int_a^b\\Bigl(\\int_{g_1(x)}^{g_2(x)} f(x, y)\\,\\mathrm dy\\Bigr)\\mathrm dx . $$\n<p>Mit vertauschten Rollen von $x$ und $y$ gilt dasselbe.</p>",
    "name": "Integral über einen Normalbereich",
    "tab": "vertiefung",
    "titel": "Integral über einen Normalbereich"
   },
   {
    "abschnitt": "Wenn die Reihenfolge doch zählt",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Im allgemeineren Lebesgue-Integral gilt: Ist\n$\\int |f|\\,\\mathrm d^n x \\lt \\infty$, so darf man in jeder\nReihenfolge integrieren. Für $f \\ge 0$ stimmen die iterierten\nIntegrale immer überein, notfalls sind beide unendlich.</p>",
    "name": "Fubini–Tonelli (Ausblick)",
    "tab": "vertiefung",
    "titel": "Fubini–Tonelli (Ausblick)"
   },
   {
    "abschnitt": "Die Transformationsformel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_{\\Phi(K)} f(x)\\,\\mathrm d^n x = \\int_K f\\bigl(\\Phi(u)\\bigr)\\,\\bigl|\\det D\\Phi(u)\\bigr|\\,\\mathrm d^n u ."
    ],
    "html": "<p>Seien $U, V \\subset \\mathbb R^n$ offen und $\\Phi\\colon U\\to V$\nein <a href=\"analysis/implizite-funktionen.html#diffeomorphismus\">Diffeomorphismus</a>.\nFür jede kompakte Menge $K \\subset U$, deren Rand eine Nullmenge\nist, und jede stetige Funktion $f$ auf $\\Phi(K)$ gilt</p>\n$$ \\int_{\\Phi(K)} f(x)\\,\\mathrm d^n x = \\int_K f\\bigl(\\Phi(u)\\bigr)\\,\\bigl|\\det D\\Phi(u)\\bigr|\\,\\mathrm d^n u . $$\n<p>Es genügt, dass $\\Phi$ stetig differenzierbar und außerhalb einer Nullmenge ein\nDiffeomorphismus ist.</p>",
    "name": "Transformationsformel",
    "tab": "vertiefung",
    "titel": "Transformationsformel"
   },
   {
    "abschnitt": "Polar-, Zylinder- und Kugelkoordinaten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm d^2 x = r\\,\\mathrm dr\\,\\mathrm d\\varphi, \\qquad \\mathrm d^3 x = \\rho\\,\\mathrm d\\rho\\,\\mathrm d\\varphi\\,\\mathrm dz, \\\\ \\mathrm d^3 x = r^2\\sin\\vartheta\\,\\mathrm dr\\,\\mathrm d\\vartheta\\,\\mathrm d\\varphi \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\mathrm d^2 x = r\\,\\mathrm dr\\,\\mathrm d\\varphi, \\qquad \\mathrm d^3 x = \\rho\\,\\mathrm d\\rho\\,\\mathrm d\\varphi\\,\\mathrm dz, \\\\ \\mathrm d^3 x = r^2\\sin\\vartheta\\,\\mathrm dr\\,\\mathrm d\\vartheta\\,\\mathrm d\\varphi \\end{gathered} $$\n<p>mit $r, \\rho \\ge 0$, $0 \\le \\vartheta \\le \\pi$ und\n$0 \\le \\varphi \\lt 2\\pi$. Misst man den Winkel wie in der Geographie\nvom Äquator aus, steht $\\cos$ statt $\\sin$; wegen des Betrags spielt\ndas Vorzeichen der Determinante keine Rolle.</p>",
    "name": "Volumenelemente",
    "tab": "vertiefung",
    "titel": "Volumenelemente"
   },
   {
    "abschnitt": "Das Gauß-Integral",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\int_{-\\infty}^{\\infty}\\mathrm e^{-x^2}\\,\\mathrm dx = \\sqrt\\pi, \\qquad \\int_{-\\infty}^{\\infty}\\mathrm e^{-a x^2}\\,\\mathrm dx = \\sqrt{\\frac\\pi a} \\\\ (a \\gt 0) \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\int_{-\\infty}^{\\infty}\\mathrm e^{-x^2}\\,\\mathrm dx = \\sqrt\\pi, \\qquad \\int_{-\\infty}^{\\infty}\\mathrm e^{-a x^2}\\,\\mathrm dx = \\sqrt{\\frac\\pi a} \\\\ (a \\gt 0) \\end{gathered} $$\n<p>Die zweite Form folgt mit der Substitution $x = t/\\sqrt a$.</p>",
    "name": "Gauß-Integral",
    "tab": "vertiefung",
    "titel": "Gauß-Integral"
   },
   {
    "abschnitt": "Das Volumen der Kugel in n Dimensionen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "V_n(R) = \\frac{\\pi^{n/2}}{\\Gamma\\bigl(\\frac n2 + 1\\bigr)}\\,R^n"
    ],
    "html": "$$ V_n(R) = \\frac{\\pi^{n/2}}{\\Gamma\\bigl(\\frac n2 + 1\\bigr)}\\,R^n $$\n<p>Für $n = 2$ ist das $\\pi R^2$, für $n = 3$ wegen\n$\\Gamma(\\frac52) = \\frac34\\sqrt\\pi$ das bekannte\n$\\frac43\\pi R^3$.</p>",
    "name": "Volumen der n-dimensionalen Kugel",
    "tab": "vertiefung",
    "titel": "Volumen der n-dimensionalen Kugel"
   },
   {
    "abschnitt": "Ausblick: Kurvenintegrale und Potentiale",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\phi(x) = \\int_0^1 \\bigl\\langle F\\bigl(x_0 + t(x - x_0)\\bigr),\\, x - x_0\\bigr\\rangle\\,\\mathrm dt ."
    ],
    "html": "<p>Ist $G \\subset \\mathbb R^n$ offen und sternförmig bezüglich $x_0$ (jede\nStrecke von $x_0$ zu einem Punkt von $G$ liegt in $G$) und erfüllt\ndas stetig differenzierbare Feld $F$ die Bedingung\n$\\partial_j F_k = \\partial_k F_j$, so hat $F$ das Potential</p>\n$$ \\phi(x) = \\int_0^1 \\bigl\\langle F\\bigl(x_0 + t(x - x_0)\\bigr),\\, x - x_0\\bigr\\rangle\\,\\mathrm dt . $$",
    "name": "Poincaré-Lemma",
    "tab": "vertiefung",
    "titel": "Poincaré-Lemma"
   }
  ],
  "symbole": {
   "A": "Schnittfläche bzw. lineare Abbildung",
   "C_1": "Volumen der Einheitskugel in 1 Dimension (Länge 2)",
   "C_2": "Fläche des Einheitskreises",
   "C_20": "Volumen der Einheitskugel in 20 Dimensionen",
   "C_3": "Volumen der Einheitskugel im Raum",
   "C_4": "Volumen der Einheitskugel in 4 Dimensionen",
   "C_5": "Volumen der Einheitskugel in 5 Dimensionen",
   "C_n": "Volumen der n-dimensionalen Einheitskugel",
   "D": "Integrationsgebiet bzw. Ableitung (Jacobi-Matrix)",
   "E": "Energie",
   "F": "Hilfsfunktion im Beweis bzw. Kraftfeld",
   "F_j": "j-te Komponente des Feldes",
   "F_k": "k-te Komponente des Feldes",
   "F′": "Ableitung der Hilfsfunktion F",
   "G": "Gauß-Integral bzw. Gebiet bzw. Hilfsfunktion G(x, t) im Fubini-Beweis",
   "G_R": "Gauß-Integral von −R bis R",
   "I′": "Ableitung des Integrals I nach a",
   "I′′": "zweite Ableitung des Integrals I nach a",
   "K": "kompakte Menge bzw. Kreisscheibe",
   "K_R": "Kreisscheibe bzw. n-dimensionale Kugel vom Radius R",
   "M": "Masse",
   "N": "Teilchenzahl",
   "Q": "Rechteck bzw. Quader",
   "Q_R": "Quadrat der Seitenlänge 2R",
   "R": "Radius bzw. Grenze",
   "S": "Entropie",
   "T": "Temperatur",
   "U": "offene Menge der neuen Koordinaten",
   "V": "offene Bildmenge bzw. Volumen",
   "V_n": "Volumen der n-dimensionalen Kugel",
   "V′_n": "Ableitung des Kugelvolumens V_n nach dem Radius r",
   "W": "kleiner Würfel bzw. Quader",
   "W_k": "k-ter Würfel der Zerlegung",
   "X": "offene Menge der Parameter",
   "a": "Intervallgrenze bzw. Parameter der Gauß-Funktion",
   "a_0": "Bohrscher Radius",
   "b": "Intervallgrenze",
   "c": "Intervallgrenze",
   "d": "Intervallgrenze",
   "e": "Eulersche Zahl",
   "f": "Integrand (Funktion mehrerer Variablen)",
   "g": "Parameterintegral bzw. Randfunktion eines Normalbereichs",
   "g_1": "untere Randfunktion des Normalbereichs",
   "g_2": "obere Randfunktion des Normalbereichs",
   "g′": "Ableitung des Parameterintegrals g nach x",
   "h": "Parameterintegral mit variablen Grenzen bzw. Höhe",
   "j": "Index",
   "k": "Index bzw. Zahl der Parameter",
   "k_B": "Boltzmann-Konstante",
   "m": "Teilchenmasse",
   "n": "Dimension bzw. Feinheit der Zerlegung",
   "o": "Landau-Symbol: geht schneller gegen null als",
   "p": "Impuls",
   "r": "Abstand vom Ursprung (Polar- und Kugelkoordinate)",
   "t": "Hilfsvariable",
   "u": "neue Koordinaten bzw. untere Grenze",
   "u_k": "Mittelpunkt des k-ten Würfels",
   "u′": "Ableitung der unteren Grenze u nach x",
   "v": "obere Grenze bzw. Geschwindigkeit",
   "vol": "Volumen (n-dimensionaler Inhalt)",
   "v′": "Ableitung der oberen Grenze v nach x",
   "x": "erste kartesische Koordinate bzw. Punkt im Rⁿ",
   "x_0": "fester Punkt",
   "y": "zweite kartesische Koordinate bzw. Integrationsvariable",
   "z": "dritte kartesische Koordinate",
   "Γ": "Gamma-Funktion",
   "Φ": "Koordinatenabbildung bzw. Hilfsfunktion Φ(x, u, v) der Leibniz-Regel",
   "Ω": "Zahl der Zustände (Phasenraumvolumen)",
   "γ": "Kurve",
   "γ′": "Ableitung von γ nach t, Tangentialvektor der Kurve",
   "δ": "kleiner Abstand",
   "ε": "kleine Zahl",
   "λ": "Streckfaktor einer Achse",
   "ξ": "Zwischenstelle (Mittelwertsatz)",
   "π": "Kreiszahl 3,14…",
   "ρ": "Abstand von der z-Achse (Zylinderkoordinate) bzw. Radius der Kreisscheibe K_ρ",
   "ρ_m": "Massendichte",
   "σ": "Flächendichte",
   "φ": "Azimutwinkel",
   "φ′": "Ableitung von φ (Substitutionsfunktion)",
   "ψ": "Wellenfunktion",
   "ϑ": "Polarwinkel der Kugelkoordinaten (von der z-Achse)",
   "ϕ": "Potential des Feldes F"
  }
 },
 "metrische-raeume": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "d(x, y) \\le d(x, z) + d(z, y)"
    ],
    "grund": true,
    "html": "<p>Der Weg von $x$ nach\n$y$ über einen dritten Punkt $z$ ist nie kürzer als der\ndirekte.</p>",
    "name": "Dreiecksungleichung",
    "tab": "verstehen",
    "titel": "Dreiecksungleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\|x\\|_p = \\Bigl(\\sum_{j=1}^d |x_j|^p\\Bigr)^{1/p}, \\qquad \\|x\\|_\\infty = \\max_j |x_j|"
    ],
    "grund": true,
    "html": "<p>Für $p = 2$ die Luftlinie, für\n$p = 1$ der Taxi-Abstand, die Maximumsnorm ist der Grenzfall\ngroßer $p$.</p>",
    "name": "$p$-Normen",
    "tab": "verstehen",
    "titel": "$p$-Normen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} d\\bigl(f(x), f(y)\\bigr) \\le q\\,d(x, y), \\quad q \\lt 1 \\\\ \\Longrightarrow\\quad x_{n+1} = f(x_n) \\to x^* = f(x^*) \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Verkürzt $f$ alle\nAbstände um den Faktor $q$, so führt das wiederholte Anwenden\nvon jedem Start zum einzigen Fixpunkt $x^*$.</p>",
    "name": "Banachscher Fixpunktsatz",
    "tab": "verstehen",
    "titel": "Banachscher Fixpunktsatz"
   },
   {
    "abschnitt": "Normen und Skalarprodukte",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\|x\\| = 0 \\iff x = 0",
     "\\|\\lambda x\\| = |\\lambda|\\,\\|x\\|"
    ],
    "html": "<p>Eine <strong>Norm</strong> auf einem $\\mathbb K$-Vektorraum $V$\nist eine Abbildung $\\|\\cdot\\|\\colon V \\to \\mathbb R$ mit</p>\n<ol>\n<li>$\\|x\\| = 0 \\iff x = 0$ (Definitheit),</li>\n<li>$\\|\\lambda x\\| = |\\lambda|\\,\\|x\\|$ für $\\lambda \\in \\mathbb K$ (Homogenität),</li>\n<li>$\\|x + y\\| \\le \\|x\\| + \\|y\\|$ (Dreiecksungleichung).</li>\n</ol>\n<p>$(V, \\|\\cdot\\|)$ heißt <strong>normierter Raum</strong>.</p>",
    "name": "Norm",
    "tab": "vertiefung",
    "titel": "Definition (Norm)"
   },
   {
    "abschnitt": "Normen und Skalarprodukte",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\|x\\|_\\infty \\le \\|x\\|_p \\le d^{1/p}\\,\\|x\\|_\\infty , \\\\ \\lim_{p\\to\\infty}\\|x\\|_p = \\|x\\|_\\infty . \\end{gathered}"
    ],
    "html": "<p>Für $x \\in \\mathbb K^d$ und $1 \\le p \\lt \\infty$ gilt\n$$ \\begin{gathered} \\|x\\|_\\infty \\le \\|x\\|_p \\le d^{1/p}\\,\\|x\\|_\\infty , \\\\ \\lim_{p\\to\\infty}\\|x\\|_p = \\|x\\|_\\infty . \\end{gathered} $$</p>",
    "name": "Vergleich der p-Normen",
    "tab": "vertiefung",
    "titel": "Satz (Vergleich der p-Normen)"
   },
   {
    "abschnitt": "Normen und Skalarprodukte",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "|\\langle x, y\\rangle| \\le \\|x\\|\\,\\|y\\|"
    ],
    "html": "<p>Ein <strong>Skalarprodukt</strong> auf $V$ ist eine Abbildung\n$\\langle\\cdot,\\cdot\\rangle\\colon V\\times V \\to \\mathbb K$, die\nlinear im ersten Argument ist, mit\n$\\langle x, y\\rangle = \\overline{\\langle y, x\\rangle}$ und\n$\\langle x, x\\rangle \\gt 0$ für $x \\ne 0$. Dann ist\n$\\|x\\| = \\sqrt{\\langle x, x\\rangle}$ eine Norm, und es gilt die\n<strong>Cauchy-Schwarz-Ungleichung</strong>\n$$ |\\langle x, y\\rangle| \\le \\|x\\|\\,\\|y\\| $$\nmit Gleichheit genau dann, wenn $x$ und $y$ linear abhängig\nsind.</p>",
    "name": "Skalarprodukt",
    "tab": "vertiefung",
    "titel": "Definition (Skalarprodukt)"
   },
   {
    "abschnitt": "Metrische Räume",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "d(x, y) = 0 \\iff x = y",
     "d(x, y) = d(y, x)"
    ],
    "html": "<p>Eine <strong>Metrik</strong> auf einer nichtleeren Menge $M$ ist\neine Abbildung $d\\colon M \\times M \\to \\mathbb R$ mit\n$d(x, y) = 0 \\iff x = y$, $d(x, y) = d(y, x)$ und\n$d(x, y) \\le d(x, z) + d(z, y)$. $(M, d)$ heißt\n<strong>metrischer Raum</strong>.</p>",
    "name": "Metrik",
    "tab": "vertiefung",
    "titel": "Definition (Metrik)"
   },
   {
    "abschnitt": "Offene und abgeschlossene Mengen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$X \\subseteq M$ heißt <strong>offen</strong>, wenn zu jedem\n$x \\in X$ ein $\\varepsilon \\gt 0$ mit $U_\\varepsilon(x) \\subseteq X$\nexistiert, und <strong>abgeschlossen</strong>, wenn\n$M \\setminus X$ offen ist. $X$ heißt beschränkt, wenn es in einer\nKugel liegt.</p>",
    "name": "Offene und abgeschlossene Mengen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Konvergenz und Vollständigkeit",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$(M, d)$ heißt <strong>vollständig</strong>, wenn jede\nCauchy-Folge konvergiert. Ein vollständiger normierter Raum heißt\n<strong>Banachraum</strong>, ein Banachraum, dessen Norm von einem\nSkalarprodukt kommt, <strong>Hilbertraum</strong>.</p>",
    "name": "Vollständigkeit",
    "tab": "vertiefung",
    "titel": "Definition (Vollständigkeit)"
   },
   {
    "abschnitt": "Der Banachsche Fixpunktsatz",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} d(x_n, x^*) \\le \\frac{q^n}{1 - q}\\,d(x_1, x_0) \\quad \\text{(a priori)}, \\\\ d(x_n, x^*) \\le \\frac{1}{1 - q}\\,d(x_n, x_{n+1}) \\quad \\text{(a posteriori)}. \\end{gathered}"
    ],
    "html": "<p>Sei $(M, d)$ vollständig und $f\\colon M \\to M$ eine\n<strong>Kontraktion</strong>, das heißt\n$d\\bigl(f(x), f(y)\\bigr) \\le q\\,d(x, y)$ mit einem $q \\lt 1$.\nDann hat $f$ genau einen Fixpunkt $x^*$, und für jeden Startwert\n$x_0$ konvergiert $x_{n+1} = f(x_n)$ gegen $x^*$ mit\n$$ \\begin{gathered} d(x_n, x^*) \\le \\frac{q^n}{1 - q}\\,d(x_1, x_0) \\quad \\text{(a priori)}, \\\\ d(x_n, x^*) \\le \\frac{1}{1 - q}\\,d(x_n, x_{n+1}) \\quad \\text{(a posteriori)}. \\end{gathered} $$</p>",
    "name": "Banachscher Fixpunktsatz",
    "tab": "vertiefung",
    "titel": "Satz (Banachscher Fixpunktsatz)"
   },
   {
    "abschnitt": "Kompaktheit",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$K \\subseteq M$ heißt <strong>kompakt</strong>, wenn jede\nÜberdeckung von $K$ durch offene Mengen $O_i$ eine endliche\nTeilüberdeckung besitzt.</p>",
    "name": "Kompaktheit",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Kompaktheit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$K$ ist genau dann kompakt, wenn jede Folge in $K$ eine\nTeilfolge mit Grenzwert in $K$ besitzt.</p>",
    "name": "Folgenkompaktheit",
    "tab": "vertiefung",
    "titel": "Satz (Folgenkompaktheit)"
   },
   {
    "abschnitt": "Stetigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$f$ ist genau dann in $x_0$ stetig, wenn für jede Folge\n$x_n \\to x_0$ auch $f(x_n) \\to f(x_0)$ gilt. $f$ ist genau dann auf\nganz $M$ stetig, wenn die Urbilder offener Mengen offen sind\n(äquivalent: die Urbilder abgeschlossener Mengen\nabgeschlossen).</p>",
    "name": "Charakterisierungen der Stetigkeit",
    "tab": "vertiefung",
    "titel": "Satz (Charakterisierungen der Stetigkeit)"
   },
   {
    "abschnitt": "Stetige lineare Abbildungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\|T\\| = \\sup_{\\|x\\|_V = 1} \\|Tx\\|_W , \\qquad \\|Tx\\|_W \\le \\|T\\|\\,\\|x\\|_V, \\\\ \\|TS\\| \\le \\|T\\|\\,\\|S\\| . \\end{gathered}"
    ],
    "html": "<p>Für eine lineare Abbildung $T\\colon V \\to W$ zwischen normierten\nRäumen sind äquivalent: $T$ ist stetig; $T$ ist in einem Punkt\nstetig; es gibt $C \\ge 0$ mit $\\|Tx\\|_W \\le C\\,\\|x\\|_V$ für alle\n$x$ („$T$ ist beschränkt“). Die kleinste solche Konstante ist die\n<strong>Operatornorm</strong>\n$$ \\begin{gathered} \\|T\\| = \\sup_{\\|x\\|_V = 1} \\|Tx\\|_W , \\qquad \\|Tx\\|_W \\le \\|T\\|\\,\\|x\\|_V, \\\\ \\|TS\\| \\le \\|T\\|\\,\\|S\\| . \\end{gathered} $$</p>",
    "name": "Stetige lineare Abbildungen",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Zusammenhang",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "M = O_1 \\cup O_2"
    ],
    "html": "<p>$M$ heißt <strong>zusammenhängend</strong>, wenn aus\n$M = O_1 \\cup O_2$ mit offenen, disjunkten $O_1, O_2$ folgt, dass\n$O_1$ oder $O_2$ leer ist.</p>",
    "name": "Zusammenhang",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Zusammenhang",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Das stetige Bild eines zusammenhängenden Raums ist\nzusammenhängend. Ist $M$ zusammenhängend und $f\\colon M \\to \\mathbb R$\nstetig, so nimmt $f$ jeden Wert zwischen $f(a)$ und $f(b)$ an,\n$a, b \\in M$.</p>",
    "name": "Zwischenwertsatz, allgemein",
    "tab": "vertiefung",
    "titel": "Satz (Zwischenwertsatz, allgemein)"
   }
  ],
  "symbole": {
   "A": "Teilmenge bzw. Matrix",
   "B": "Teilmenge",
   "C": "obere Konstante bzw. Raum der stetigen Funktionen (C¹: stetig differenzierbar)",
   "D": "Definitionsbereich (Teilmenge von M)",
   "E": "exzentrische Anomalie (Winkel auf der Keplerellipse)",
   "E′": "zweiter Wert der exzentrischen Anomalie, zum Vergleich mit E",
   "K": "Zahlkörper ℝ oder ℂ bzw. kompakte Menge",
   "K_r": "abgeschlossene Kugel vom Radius r",
   "M": "Menge, auf der ein Abstand erklärt ist",
   "N": "zweiter metrischer Raum (Zielraum)",
   "O": "offene Menge",
   "O_i": "offene Menge einer Überdeckung",
   "S": "Einheitssphäre der Summennorm",
   "T": "lineare Abbildung bzw. Temperatur",
   "U_1/2": "offene Kugel vom Radius 1/2",
   "U_r": "offene Kugel vom Radius r",
   "U_ε": "offene Kugel vom Radius ε",
   "V": "Vektorraum",
   "W": "zweiter Vektorraum (Zielraum)",
   "X": "Teilmenge",
   "a": "linker Intervallrand",
   "b": "rechter Intervallrand",
   "c": "untere Konstante der Normäquivalenz",
   "d": "Metrik (Abstandsfunktion) bzw. Dimension",
   "e": "Eulersche Zahl bzw. Exzentrizität",
   "e_j": "Einheitsvektor bzw. Basisvektor",
   "f": "Funktion bzw. Abbildung",
   "f_n": "Folge von Funktionen",
   "f′": "Ableitung von f (Funktion bzw. Abbildung)",
   "g": "Funktion",
   "g′": "Ableitung von g (Iterationsabbildung)",
   "j": "Koordinatenindex",
   "k": "Index",
   "m": "Folgenindex",
   "m′": "zweiter Wert der reduzierten Magnetisierung, zum Vergleich mit m",
   "n": "Folgenindex bzw. Exponent",
   "p": "Exponent der p-Norm",
   "q": "Kontraktionskonstante",
   "r": "Radius einer Kugel",
   "t": "Variable der Funktionen bzw. Zeit",
   "x": "Punkt bzw. Vektor",
   "x_0": "Startwert bzw. betrachteter Punkt",
   "x_1": "erste Koordinate von x bzw. erstes Iterationsglied",
   "x_2": "zweite Koordinate von x",
   "x_j": "j-te Koordinate von x",
   "x_m": "Folgenglied",
   "x_n": "Folgenglied",
   "y": "Punkt bzw. Vektor",
   "y_j": "j-te Koordinate von y",
   "z": "Punkt bzw. Vektor",
   "δ": "kleiner Radius bzw. Rauschamplitude",
   "ε": "beliebig kleine positive Zahl",
   "λ": "Zahl (Skalar)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ξ": "Zwischenstelle aus dem Mittelwertsatz",
   "π": "Kreiszahl 3,14…",
   "φ": "Polarwinkel bzw. zweiter Zustand",
   "ψ": "Wellenfunktion (quantenmechanischer Zustand)",
   "ω": "Kreisfrequenz"
  }
 },
 "molekuelbindung": {
  "kaesten": [
   {
    "abschnitt": "Molekülorbitale aus Atomorbitalen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\pm = \\frac{H_\\text{AA} \\pm H_\\text{AB}}{1 \\pm S} , \\qquad \\psi_\\pm = \\frac{\\varphi_A \\pm \\varphi_B}{\\sqrt{2(1 \\pm S)}} ."
    ],
    "html": "$$ E_\\pm = \\frac{H_\\text{AA} \\pm H_\\text{AB}}{1 \\pm S} , \\qquad \\psi_\\pm = \\frac{\\varphi_A \\pm \\varphi_B}{\\sqrt{2(1 \\pm S)}} . $$\n<p>$H_\\text{AB}$ ist negativ und kleiner als $S\\,H_\\text{AA}$, also liegt die gleichphasige Kombination $\\psi_+$ tiefer. Sie ist das <strong>bindende</strong>, $\\psi_-$ das\n<strong>antibindende</strong> Orbital.</p>",
    "name": "LCAO für zwei gleiche Atome",
    "tab": "vertiefung",
    "titel": "LCAO für zwei gleiche Atome"
   },
   {
    "abschnitt": "Molekülorbitale der zweiten Periode",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\text{Bindungsordnung} = \\frac{n_b - n_a}{2}"
    ],
    "html": "$$ \\text{Bindungsordnung} = \\frac{n_b - n_a}{2} $$\n<p>mit der Zahl $n_b$ der Elektronen in bindenden und $n_a$ in antibindenden Orbitalen. Je größer sie ist, desto kürzer und fester ist die\nBindung. Bei Bindungsordnung null gibt es kein chemisch gebundenes Molekül.</p>",
    "name": "Bindungsordnung",
    "tab": "vertiefung",
    "titel": "Bindungsordnung"
   }
  ],
  "symbole": {
   "A": "Austauschintegral der Heitler-London-Rechnung",
   "C": "Normierungskonstante",
   "C_6": "Van-der-Waals-Konstante",
   "D_0": "Dissoziationsenergie ab dem Schwingungsgrundzustand",
   "D_e": "Dissoziationsenergie ab dem Minimum der Potentialkurve",
   "E": "Energie",
   "E_1s": "Energie des Wasserstoff-Grundzustands",
   "E_H": "Hartree-Energie",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "E_±": "Energie der bindenden (+) bzw. antibindenden (−) Lösung",
   "H": "Hamiltonoperator",
   "H_AA": "Diagonalelement des Hamiltonoperators",
   "H_AB": "Nichtdiagonalelement des Hamiltonoperators",
   "J": "Coulomb-Integral",
   "K": "Austausch- oder Resonanzintegral",
   "M": "Masse eines Atoms",
   "Q": "Coulomb-Integral der Heitler-London-Rechnung",
   "R": "Kernabstand",
   "R_0": "Gleichgewichtsabstand",
   "R_e": "Gleichgewichtsabstand",
   "R_x": "Abstand, ab dem der Elektronenübertrag Energie liefert",
   "S": "Überlappungsintegral bzw. Gesamtspin (in 2S+1)",
   "T": "Temperatur",
   "U": "Potentialkurve der Kernbewegung",
   "U_±": "Potentialkurve der bindenden (+) bzw. antibindenden (−) Lösung",
   "V": "potentielle Energie",
   "V_0": "Vorfaktor der Pauli-Abstoßung",
   "V′": "Ableitung von V (potentielle Energie)",
   "V′′": "zweite Ableitung von V (potentielle Energie)",
   "Y_1,1": "Kugelflächenfunktion l = 1, m = 1",
   "Y_1,−1": "Kugelflächenfunktion l = 1, m = −1",
   "a_0": "Bohrscher Radius",
   "c": "Gewicht des ionischen Anteils",
   "c_A": "Koeffizient des Atomorbitals A",
   "c_B": "Koeffizient des Atomorbitals B",
   "d": "elektrisches Dipolmoment",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "h": "Plancksches Wirkungsquantum",
   "h_1": "erstes sp³-Hybridorbital",
   "h_2": "zweites sp³-Hybridorbital",
   "h_3": "drittes sp³-Hybridorbital",
   "h_4": "viertes sp³-Hybridorbital",
   "i": "imaginäre Einheit",
   "k": "Kraftkonstante",
   "k_B": "Boltzmann-Konstante",
   "m_e": "Elektronenmasse",
   "m_l": "magnetische Quantenzahl des Bahndrehimpulses",
   "n_a": "Zahl der Elektronen in antibindenden Orbitalen",
   "n_b": "Zahl der Elektronen in bindenden Orbitalen",
   "r": "Ort des Elektrons",
   "r_12": "Abstand der beiden Elektronen",
   "r_A": "Abstand des Elektrons vom Kern A",
   "r_B": "Abstand des Elektrons vom Kern B",
   "t": "Zeit",
   "x": "Hilfsgröße σ/R",
   "z": "Ort auf der Kernverbindungsachse",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "ε": "Tiefe des Van-der-Waals-Potentials",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Winkel zwischen zwei Bindungen",
   "λ": "Projektion des Bahndrehimpulses eines Elektrons auf die Achse bzw. Mischungsverhältnis im Hybrid (λ² = p-Anteil durch s-Anteil)",
   "μ": "reduzierte Masse",
   "π": "Kreiszahl",
   "π_g": "antibindendes π-Molekülorbital (gerade)",
   "π_u": "bindendes π-Molekülorbital (ungerade)",
   "ρ": "Reichweite der Pauli-Abstoßung",
   "σ": "Abstand, bei dem das Lennard-Jones-Potential null ist",
   "σ_g": "bindendes σ-Molekülorbital (gerade)",
   "σ_u": "antibindendes σ-Molekülorbital (ungerade)",
   "φ": "Atomorbital",
   "φ_1s": "1s-Orbital des Wasserstoffs",
   "φ_A": "Atomorbital am Kern A",
   "φ_B": "Atomorbital am Kern B",
   "φ_M": "Wert eines Atomorbitals in der Mitte zwischen den Kernen",
   "χ_0,0": "Spin-Singulett",
   "ψ": "Wellenfunktion",
   "ψ_±": "bindendes (+) bzw. antibindendes (−) Molekülorbital",
   "ω": "Kreisfrequenz der Schwingung",
   "ϑ": "Winkel zur Richtung des Hybridorbitals"
  }
 },
 "molekuelspektren": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E_J = \\frac{\\hbar^2}{2I}\\,J(J + 1) \\\\ E_v = \\hbar\\omega\\left(v + \\tfrac12\\right) \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Drehenergie hängt vom Trägheitsmoment\n$I$ der Hantel und der Drehquantenzahl $J$ ab, die Schwingungsenergie von der\nKreisfrequenz $\\omega$ der Feder und der Schwingungsquantenzahl $v$.</p>",
    "name": "Dreh- und Schwingungsstufen",
    "tab": "verstehen",
    "titel": "Dreh- und Schwingungsstufen"
   },
   {
    "abschnitt": "Der starre Rotator",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} F(J) = \\frac{E_J}{hc} = B\\,J(J + 1) , \\\\ B = \\frac{h}{8\\pi^2 c\\,I} = \\frac{\\hbar}{4\\pi c\\,\\mu R_e^2} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} F(J) = \\frac{E_J}{hc} = B\\,J(J + 1) , \\\\ B = \\frac{h}{8\\pi^2 c\\,I} = \\frac{\\hbar}{4\\pi c\\,\\mu R_e^2} . \\end{gathered} $$\n<p>Die Rotationskonstante $B$ hängt nur von reduzierter Masse und Bindungslänge ab. Die Niveaus liegen bei $0$, $2B$, $6B$, $12B$, …</p>",
    "name": "Rotationsniveaus",
    "tab": "vertiefung",
    "titel": "Rotationsniveaus"
   },
   {
    "abschnitt": "Das Morse-Potential",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} G(v) = \\tilde\\omega_e\\left(v + \\tfrac12\\right) - \\tilde\\omega_e x_e\\left(v + \\tfrac12\\right)^2 , \\\\ \\tilde\\omega_e x_e = \\frac{\\tilde\\omega_e^2}{4\\tilde D_e} , \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} G(v) = \\tilde\\omega_e\\left(v + \\tfrac12\\right) - \\tilde\\omega_e x_e\\left(v + \\tfrac12\\right)^2 , \\\\ \\tilde\\omega_e x_e = \\frac{\\tilde\\omega_e^2}{4\\tilde D_e} , \\end{gathered} $$\n<p>alles in Wellenzahlen ($\\tilde D_e = D_e/(hc)$). Die Abstände $\\Delta G(v) = G(v + 1) - G(v) = \\tilde\\omega_e\\bigl[1 - 2x_e(v + 1)\\bigr]$ werden nach\noben kleiner.</p>",
    "name": "Anharmonischer Oszillator",
    "tab": "vertiefung",
    "titel": "anharmonischer Oszillator"
   },
   {
    "abschnitt": "Rotations-Schwingungs-Spektren",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\text{R-Zweig } (J \\to J + 1): \\\\ \\tilde\\nu_\\text{R}(J) = \\tilde\\nu_0 + 2B(J + 1) , \\\\ \\text{P-Zweig } (J \\to J - 1): \\quad \\tilde\\nu_\\text{P}(J) = \\tilde\\nu_0 - 2BJ , \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\text{R-Zweig } (J \\to J + 1): \\\\ \\tilde\\nu_\\text{R}(J) = \\tilde\\nu_0 + 2B(J + 1) , \\\\ \\text{P-Zweig } (J \\to J - 1): \\quad \\tilde\\nu_\\text{P}(J) = \\tilde\\nu_0 - 2BJ , \\end{gathered} $$\n<p>für gleiches $B$ in beiden Zuständen. Die Linien haben den Abstand $2B$; in der Mitte fehlt bei $\\tilde\\nu_0$ die Linie, die Lücke zwischen\nR(0) und P(1) ist $4B$ breit.</p>",
    "name": "P- und R-Zweig",
    "tab": "vertiefung",
    "titel": "P- und R-Zweig"
   },
   {
    "abschnitt": "Wie man Molekülspektren misst",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Rotationsniveaus $BJ(J + 1)$ geben Linien im Abstand $2B$, wenn das Molekül ein Dipolmoment hat; $B$ liefert die Bindungslänge.\nSchwingungsniveaus folgen in der Nähe des Minimums dem Oszillator, weiter oben dem Morse-Potential mit nach oben enger werdenden Stufen.\nRotations-Schwingungs-Banden haben P- und R-Zweig um eine Lücke beim Bandenursprung. Elektronische Banden folgen dem Franck-Condon-Prinzip.</p>",
    "name": "Das Wichtigste der Vertiefung",
    "tab": "vertiefung",
    "titel": "Das Wichtigste der Vertiefung"
   }
  ],
  "symbole": {
   "B": "Rotationskonstante in Wellenzahlen",
   "B_0": "Rotationskonstante im Schwingungsgrundzustand",
   "B_1": "Rotationskonstante im Zustand v = 1",
   "B_e": "Rotationskonstante am Gleichgewichtsabstand",
   "B_v": "Rotationskonstante im Schwingungszustand v",
   "D": "Zentrifugaldehnungskonstante",
   "D_0": "Dissoziationsenergie ab dem Schwingungsgrundzustand",
   "D_e": "Tiefe der Potentialkurve (Dissoziationsenergie ab dem Minimum)",
   "E": "Energie",
   "E_J": "Energie des Rotationsniveaus J",
   "E_el": "Energie elektronischer Anregungen",
   "E_rot": "Rotationsenergie",
   "E_v": "Energie des Schwingungsniveaus v",
   "E_vib": "Schwingungsenergie",
   "F": "Termwert der Rotation in Wellenzahlen",
   "G": "Termwert der Schwingung in Wellenzahlen",
   "I": "Trägheitsmoment",
   "I_v′v′′": "Stärke der Bande v′′ → v′",
   "J": "Rotationsquantenzahl",
   "J_max": "am stärksten besetztes Rotationsniveau",
   "J′": "Rotationsquantenzahl des Endzustands",
   "L": "Drehimpuls der Rotation",
   "M": "Projektion des Rotationsdrehimpulses",
   "M_1": "Masse des ersten Atoms",
   "M_2": "Masse des zweiten Atoms",
   "M′": "Projektion des Rotationsdrehimpulses im Endzustand",
   "N": "Zahl der Atome",
   "R": "Kernabstand",
   "R_0": "mittlerer Kernabstand im Schwingungsgrundzustand",
   "R_1": "mittlerer Kernabstand im Zustand v = 1",
   "R_e": "Gleichgewichtsabstand",
   "T": "Temperatur bzw. Termwert",
   "U": "Potentialkurve der Kernbewegung",
   "U′′": "zweite Ableitung der Potentialkurve U",
   "Y_JM": "Kugelflächenfunktion der Molekülachse",
   "a": "Größe des Moleküls bzw. Breitenparameter des Morse-Potentials",
   "c": "Lichtgeschwindigkeit",
   "d": "elektrisches Dipolmoment",
   "e": "Elementarladung (kursiv) bzw. Eulersche Zahl (aufrecht)",
   "h": "Plancksches Wirkungsquantum",
   "k": "Kraftkonstante der Bindung",
   "k_B": "Boltzmann-Konstante",
   "m": "Zählindex der Linien (m = J + 1 im R-Zweig, m = −J im P-Zweig)",
   "m_e": "Elektronenmasse",
   "n_0": "Besetzung des Grundzustands J = 0",
   "n_J": "Besetzung des Rotationsniveaus J",
   "u": "radiale Wellenfunktion mal R",
   "v": "Schwingungsquantenzahl",
   "v′": "Schwingungsquantenzahl im oberen Zustand",
   "v′′": "Schwingungsquantenzahl im unteren Zustand",
   "x_e": "Anharmonizitätskonstante",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α_e": "Abnahme von B pro Schwingungsquant",
   "ε_0": "elektrische Feldkonstante",
   "μ": "reduzierte Masse (bei der Einheit μm: Vorsatz Mikro, 10⁻⁶)",
   "μ_35": "reduzierte Masse von H-35-Cl",
   "μ_37": "reduzierte Masse von H-37-Cl",
   "μ_DCl": "reduzierte Masse von DCl",
   "μ_HCl": "reduzierte Masse von HCl",
   "ν": "Wellenzahl bzw. Frequenz",
   "ν_0": "Bandenursprung",
   "ν_01": "Wellenzahl des Grundtons",
   "ν_02": "Wellenzahl des ersten Obertons",
   "ν_0→1": "Frequenz der Linie J = 0 → 1",
   "ν_P": "Linie im P-Zweig",
   "ν_R": "Linie im R-Zweig",
   "π": "Kreiszahl",
   "φ": "Azimutwinkel der Molekülachse",
   "χ": "Wellenfunktion der Kernbewegung",
   "χ_v′": "Schwingungsfunktion im oberen Zustand",
   "χ_v′′": "Schwingungsfunktion im unteren Zustand",
   "ω": "Kreisfrequenz der Schwingung",
   "ω_e": "Schwingungswellenzahl am Minimum",
   "ω_rot": "Winkelgeschwindigkeit der Rotation",
   "ϑ": "Polarwinkel der Molekülachse",
   "◌̂": "als Operator",
   "◌̃": "als Wellenzahl angegeben"
  }
 },
 "multipole": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\varphi(\\vec r) &= \\frac{1}{4\\pi\\varepsilon_0}\\biggl[\\frac{Q}{r} + \\frac{\\vec p \\cdot \\hat{e}_r}{r^2} \\\\ &\\qquad + \\frac{1}{2}\\sum_{i,j}\\frac{Q_{ij}\\,x_i x_j}{r^5} + \\dots\\biggr] \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Das Potential der Ladungswolke als Summe der Stufen:\nGesamtladung $Q$, Dipolmoment $\\vec p$, Quadrupolmoment $Q_{ij}$ und so weiter. Der\nEinheitsvektor $\\hat{e}_r$ zeigt von der Wolke zu dir, $x_i$ sind die Koordinaten deines\nStandorts. Jede Stufe hat eine Potenz von $r$ mehr im Nenner und fällt deshalb schneller\nab.</p>",
    "name": "Multipolentwicklung",
    "tab": "verstehen",
    "titel": "Multipolentwicklung"
   },
   {
    "abschnitt": "Die kartesische Entwicklung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\varphi(\\vec r) \\\\ &\\quad = \\frac{1}{4\\pi\\varepsilon_0}\\left[\\frac{Q}{r} + \\frac{\\vec p \\cdot \\hat{e}_r}{r^2} + \\frac{1}{2}\\sum_{i,j}\\frac{Q_{ij}\\,x_i x_j}{r^5} + \\dots\\right] \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} &\\varphi(\\vec r) \\\\ &\\quad = \\frac{1}{4\\pi\\varepsilon_0}\\left[\\frac{Q}{r} + \\frac{\\vec p \\cdot \\hat{e}_r}{r^2} + \\frac{1}{2}\\sum_{i,j}\\frac{Q_{ij}\\,x_i x_j}{r^5} + \\dots\\right] \\end{aligned} $$\n<p>Gültig außerhalb einer Kugel, die alle Ladungen enthält. Die\nGlieder fallen wie $1/r$, $1/r^2$, $1/r^3$ ab; weit weg bestimmt\ndas erste nicht verschwindende Moment das Feld.</p>",
    "name": "Multipolentwicklung",
    "tab": "vertiefung",
    "titel": "Multipolentwicklung"
   },
   {
    "abschnitt": "Der Dipol im äußeren Feld",
    "art": "",
    "aus_text": false,
    "formeln": [
     "W = -\\vec p \\cdot \\vec E, \\qquad \\vec D = \\vec p \\times \\vec E, \\qquad \\vec F = (\\vec p \\cdot \\nabla)\\,\\vec E"
    ],
    "html": "$$ W = -\\vec p \\cdot \\vec E, \\qquad \\vec D = \\vec p \\times \\vec E, \\qquad \\vec F = (\\vec p \\cdot \\nabla)\\,\\vec E $$\n<p>Im homogenen Feld wirkt nur ein Drehmoment, im inhomogenen zusätzlich\neine Kraft. Zeigt der Dipol in Feldrichtung, zieht sie ihn zum stärkeren Feld.</p>",
    "name": "Dipol im Feld",
    "tab": "vertiefung",
    "titel": "Dipol im Feld"
   },
   {
    "abschnitt": "Sphärische Multipolentwicklung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\varphi(\\vec r) = \\frac{1}{\\varepsilon_0}\\sum_{l=0}^{\\infty}\\sum_{m=-l}^{l}\\frac{q_{lm}}{\\sqrt{2l+1}}\\,\\frac{Y_{lm}(\\vartheta, \\phi)}{r^{l+1}}, \\\\ q_{lm} = \\int \\rho(\\vec r')\\,\\frac{r'^{\\,l}}{\\sqrt{2l+1}}\\,Y_{lm}^{*}(\\vartheta', \\phi')\\,\\mathrm{d}V' \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\varphi(\\vec r) = \\frac{1}{\\varepsilon_0}\\sum_{l=0}^{\\infty}\\sum_{m=-l}^{l}\\frac{q_{lm}}{\\sqrt{2l+1}}\\,\\frac{Y_{lm}(\\vartheta, \\phi)}{r^{l+1}}, \\\\ q_{lm} = \\int \\rho(\\vec r')\\,\\frac{r'^{\\,l}}{\\sqrt{2l+1}}\\,Y_{lm}^{*}(\\vartheta', \\phi')\\,\\mathrm{d}V' \\end{gathered} $$\n<p>Außerhalb der Ladungen. Zu jedem $l$ gibt es $2l + 1$ Momente.</p>",
    "name": "Sphärische Multipole",
    "tab": "vertiefung",
    "titel": "sphärische Multipole"
   }
  ],
  "symbole": {
   "A": "Vektorpotential",
   "B": "magnetische Flussdichte",
   "D": "Drehmoment",
   "E": "elektrische Feldstärke",
   "E_r": "radiale Feldkomponente",
   "E_ϑ": "Feldkomponente in ϑ-Richtung",
   "F": "Kraft",
   "I": "Strom in der Leiterschleife",
   "I_lm": "irreguläre Lösung der Laplace-Gleichung (fällt wie 1/r^(l+1))",
   "J_2": "Abplattungskoeffizient des Schwerefelds",
   "K": "reguläre Lösung der Laplace-Gleichung",
   "K_00": "reguläre Lösung für l = 0, m = 0",
   "K_10": "reguläre Lösung für l = 1, m = 0",
   "K_20": "reguläre Lösung für l = 2, m = 0",
   "K_lm": "reguläre Lösung der Laplace-Gleichung (wächst wie r^l)",
   "M": "Masse",
   "N": "Anzahl der Ladungen",
   "P_0": "Legendre-Polynom nullter Ordnung",
   "P_1": "Legendre-Polynom erster Ordnung",
   "P_2": "Legendre-Polynom zweiter Ordnung",
   "P_l": "Legendre-Polynom der Ordnung l",
   "Q": "Gesamtladung (Monopolmoment)",
   "Q_11": "Diagonaleintrag des Quadrupoltensors (xx)",
   "Q_22": "Diagonaleintrag des Quadrupoltensors (yy)",
   "Q_33": "Diagonaleintrag des Quadrupoltensors (zz)",
   "Q_ij": "Quadrupoltensor",
   "Q_xx": "xx-Komponente des Quadrupoltensors",
   "Q_yy": "yy-Komponente des Quadrupoltensors",
   "Q_zz": "zz-Komponente des Quadrupoltensors",
   "R": "Abstand des Aufpunkts (Schreibweise der Experimentalphysik)",
   "T": "Temperatur",
   "V′": "Volumen, in dem die Ladungen sitzen (Integration über r′)",
   "W": "potentielle Energie des Dipols",
   "Y_00": "Kugelflächenfunktion für l = 0, m = 0",
   "Y_10": "Kugelflächenfunktion für l = 1, m = 0",
   "Y_20": "Kugelflächenfunktion für l = 2, m = 0",
   "Y_lm": "Kugelflächenfunktion",
   "a": "Abstand, Radius bzw. Halbachse; mit Vektorpfeil: Verschiebung des Ursprungs",
   "c": "Halbachse in z-Richtung",
   "d": "Abstand der beiden Dipolladungen",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "e_r": "Einheitsvektor vom Ursprung weg",
   "e_z": "Einheitsvektor in z-Richtung",
   "i": "Index der Ladung bzw. Koordinate",
   "j": "Index der Koordinate; mit Vektorpfeil: Stromdichte",
   "k": "Coulomb-Konstante 1/(4π ε₀) = 8,988·10⁹ N m²/C²",
   "k_B": "Boltzmann-Konstante, 1,381·10⁻²³ J/K",
   "l": "Ordnung des Multipols (0 Monopol, 1 Dipol, 2 Quadrupol)",
   "m": "Index der Kugelflächenfunktion, von −l bis l",
   "p": "elektrisches Dipolmoment (mit Strich: um den verschobenen Ursprung berechnet)",
   "p_M": "magnetisches Dipolmoment",
   "p_z": "z-Komponente des Dipolmoments",
   "q": "Ladung",
   "q_00": "sphärisches Multipolmoment für l = 0, m = 0",
   "q_10": "sphärisches Multipolmoment für l = 1, m = 0",
   "q_20": "sphärisches Multipolmoment für l = 2, m = 0",
   "q_i": "Ladung Nummer i",
   "q_lm": "sphärisches Multipolmoment",
   "r": "Ort bzw. Abstand vom Ursprung: r für den Aufpunkt, r′ für die Ladung",
   "r_<": "kleinerer der beiden Abstände r und r'",
   "r_>": "größerer der beiden Abstände r und r'",
   "r_i": "Ort der Ladung Nummer i",
   "s": "Bogenlänge entlang des Rings",
   "u": "Radialfunktion",
   "x": "Ortskoordinate",
   "x_i": "Komponente i des Ortsvektors",
   "x_j": "Komponente j des Ortsvektors",
   "x′": "x-Koordinate des Ladungsorts r′",
   "x′_i": "Komponente i des Ladungsorts r′",
   "x′_j": "Komponente j des Ladungsorts r′",
   "y": "Ortskoordinate",
   "y′": "y-Koordinate des Ladungsorts r′",
   "z": "Ortskoordinate bzw. Abstand auf der Achse",
   "z′": "z-Koordinate des Ladungsorts r′",
   "Δ": "Laplace-Operator",
   "α": "Winkel zwischen Dipolmoment und Feld",
   "γ": "Winkel zwischen Aufpunkt und Ladungsort",
   "δ_ij": "Kronecker-Delta (1 für i = j, sonst 0)",
   "δ_l0": "Kronecker-Delta (1 für l = 0, sonst 0)",
   "δ_m0": "Kronecker-Delta (1 für m = 0, sonst 0)",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "λ": "Linienladungsdichte des Rings",
   "μ_0": "magnetische Feldkonstante, 1,257·10⁻⁶ V s/(A m)",
   "π": "Kreiszahl",
   "ρ": "Raumladungsdichte",
   "φ": "elektrostatisches Potential",
   "ϑ": "Winkel zur Dipolachse bzw. zur z-Achse",
   "ϑ′": "Polarwinkel des Ladungsorts r′",
   "ϕ": "Azimutwinkel (Drehwinkel um die z-Achse)",
   "ϕ′": "Azimutwinkel des Ladungsorts r′",
   "∇": "Nabla-Operator"
  }
 },
 "newton-axiome": {
  "kaesten": [
   {
    "abschnitt": "Erstes Newtonsches Axiom: Trägheitsprinzip",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_\\text{ges} = 0 \\quad\\Longleftrightarrow\\quad \\vec{a} = 0 \\quad\\Longleftrightarrow\\quad \\vec{v} = \\text{const} ."
    ],
    "html": "<p>Ein Körper, auf den keine resultierende Kraft wirkt, bleibt in\nRuhe oder bewegt sich geradlinig gleichförmig weiter:</p>\n$$ \\vec{F}_\\text{ges} = 0 \\quad\\Longleftrightarrow\\quad \\vec{a} = 0 \\quad\\Longleftrightarrow\\quad \\vec{v} = \\text{const} . $$",
    "name": "1. Axiom",
    "tab": "vertiefung",
    "titel": "1. Axiom"
   },
   {
    "abschnitt": "Zweites Newtonsches Axiom: Aktionsprinzip",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_\\text{ges} = m\\,\\vec{a} = m\\,\\frac{\\mathrm{d}^2\\vec{r}}{\\mathrm{d}t^2}, \\qquad \\vec{F}_\\text{ges} \\parallel \\vec{a} ."
    ],
    "html": "$$ \\vec{F}_\\text{ges} = m\\,\\vec{a} = m\\,\\frac{\\mathrm{d}^2\\vec{r}}{\\mathrm{d}t^2}, \\qquad \\vec{F}_\\text{ges} \\parallel \\vec{a} . $$",
    "name": "2. Axiom",
    "tab": "vertiefung",
    "titel": "2. Axiom"
   },
   {
    "abschnitt": "Drittes Newtonsches Axiom: actio = reactio",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{F}_{12} = -\\vec{F}_{21} ."
    ],
    "html": "<p>Übt Körper 1 auf Körper 2 die Kraft $\\vec{F}_{12}$ aus, so übt\nKörper 2 auf Körper 1 eine gleich große, entgegengesetzt\ngerichtete Kraft aus:</p>\n$$ \\vec{F}_{12} = -\\vec{F}_{21} . $$",
    "name": "3. Axiom",
    "tab": "vertiefung",
    "titel": "3. Axiom"
   }
  ],
  "symbole": {
   "F": "Kraft",
   "F_1": "erste Einzelkraft",
   "F_12": "Kraft von Körper 1 auf Körper 2",
   "F_2": "zweite Einzelkraft",
   "F_21": "Gegenkraft von Körper 2 auf Körper 1",
   "F_AB": "Kraft von A auf B",
   "F_BA": "Gegenkraft von B auf A",
   "F_F": "Fadenkraft",
   "F_G": "Gewichtskraft",
   "F_N": "Normalkraft (Kraft der Unterlage)",
   "F_S": "Seilkraft",
   "F_S,max": "größte zulässige Seilkraft",
   "F_Seil": "Seilkraft",
   "F_ges": "Gesamtkraft (Summe aller Kräfte)",
   "F_i": "i-te Einzelkraft",
   "F_ix": "x-Komponente der i-ten Kraft",
   "F_iy": "y-Komponente der i-ten Kraft",
   "F_iz": "z-Komponente der i-ten Kraft",
   "F_x": "x-Komponente der Gesamtkraft",
   "F_y": "y-Komponente der Gesamtkraft",
   "F_z": "z-Komponente der Gesamtkraft",
   "F′": "Kraft im bewegten Bezugssystem",
   "M": "Gesamtmasse von Kabine und Personen",
   "a": "Beschleunigung",
   "a_A": "Beschleunigung von A",
   "a_B": "Beschleunigung von B",
   "a_max": "größte zulässige Beschleunigung",
   "a′": "Beschleunigung im bewegten Bezugssystem",
   "d": "Anfangsabstand der beiden Skateboards",
   "g": "Fallbeschleunigung",
   "i": "Nummer der Einzelkraft",
   "m": "Masse",
   "m_1": "Masse der ersten Kiste",
   "m_2": "Masse der zweiten Kiste",
   "m_A": "Masse von Körper A",
   "m_B": "Masse von Körper B",
   "p": "Impuls",
   "r": "Ortsvektor",
   "r_0": "Anfangsort",
   "r′": "Ortsvektor im bewegten Bezugssystem",
   "s": "zurückgelegter Weg",
   "s_A": "Weg von A",
   "s_B": "Weg von B",
   "t": "Zeit",
   "t′": "Zeit im bewegten Bezugssystem",
   "u": "Geschwindigkeit des bewegten Bezugssystems",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_A": "Geschwindigkeit von A",
   "v_B": "Geschwindigkeit von B",
   "v′": "Geschwindigkeit im bewegten Bezugssystem",
   "x": "Ort entlang der x-Achse",
   "x_A": "Ort von A",
   "x_B": "Ort von B",
   "x_S": "Treffpunkt (Ort des Schwerpunkts)",
   "z": "Höhe (z-Achse nach oben)",
   "α": "Winkel der Seile gegen die Waagerechte",
   "θ": "Auslenkwinkel des Pendels gegen die Senkrechte",
   "◌̄": "Mittelwert"
  }
 },
 "noether": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p_j = \\frac{\\partial L}{\\partial\\dot{q}_j}"
    ],
    "grund": true,
    "html": "<p>So rechnet man aus der Lagrange-Funktion\n$L$ (Bewegungsenergie minus Lageenergie) den Impuls zu einer Koordinate $q_j$ aus ($\\dot{q}_j$ ist die zugehörige Geschwindigkeit).\nKommt $q_j$ selbst in $L$ nicht vor, sieht das System also beim Verschieben oder\nDrehen gleich aus, dann bleibt $p_j$ für immer gleich.</p>",
    "name": "Generalisierter Impuls",
    "tab": "verstehen",
    "titel": "Generalisierter Impuls"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H = T + V = E"
    ],
    "grund": true,
    "html": "<p>Hängt $L$ nicht von der Zeit ab, bleibt die\nHamilton-Funktion $H$ erhalten. In den üblichen Fällen ist sie die Summe aus\nBewegungsenergie $T$ und Lageenergie $V$, also die Energie $E$.</p>",
    "name": "Energieerhaltung",
    "tab": "verstehen",
    "titel": "Energieerhaltung"
   },
   {
    "abschnitt": "Die Hamilton-Funktion und die Energie",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\partial L/\\partial t = 0"
    ],
    "html": "<ul>\n<li>$\\partial L/\\partial t = 0$ ⇒ $H$ ist erhalten.</li>\n<li>Holonom-skleronome Zwangsbedingungen und ein Potential $V(q)$ ⇒\n$H = T + V = E$.</li>\n<li>Bei rheonomen Zwangsbedingungen kann $H$ erhalten sein, obwohl\n$H \\ne E$ und $E$ sich ändert.</li>\n</ul>",
    "name": "Die Hamilton-Funktion und die Energie",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Das Noether-Theorem",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I(q, \\dot{q}, t) = \\sum_j \\frac{\\partial L}{\\partial\\dot{q}_j}\\,\\psi_j - \\left.\\frac{\\partial F}{\\partial\\alpha}\\right|_{\\alpha = 0}"
    ],
    "html": "<p>Ist $L$ unter einer stetigen, einparametrigen Schar von\nTransformationen bis auf eine totale Zeitableitung\n$\\frac{\\mathrm{d}}{\\mathrm{d}t}F$ invariant, so ist</p>\n$$ I(q, \\dot{q}, t) = \\sum_j \\frac{\\partial L}{\\partial\\dot{q}_j}\\,\\psi_j - \\left.\\frac{\\partial F}{\\partial\\alpha}\\right|_{\\alpha = 0} $$\n<p>eine Erhaltungsgröße. Ist $L$ exakt invariant ($F = 0$), entfällt der\nzweite Term.</p>",
    "name": "Noether-Theorem",
    "tab": "vertiefung",
    "titel": "Noether-Theorem"
   }
  ],
  "symbole": {
   "A": "vom Fahrstrahl überstrichene Fläche",
   "E": "Energie",
   "F": "Funktion im Eichterm dF/dt",
   "F_x": "x-Komponente der Kraft",
   "F_y": "y-Komponente der Kraft",
   "G": "Gravitationskonstante",
   "H": "Hamilton-Funktion",
   "I": "Erhaltungsgröße",
   "I_1": "erste Erhaltungsgröße",
   "I_i": "i-te Erhaltungsgröße",
   "I_j": "j-te Erhaltungsgröße",
   "I_n": "n-te Erhaltungsgröße",
   "L": "Lagrange-Funktion",
   "L_x": "x-Komponente des Drehimpulses",
   "L_y": "y-Komponente des Drehimpulses",
   "L_z": "z-Komponente des Drehimpulses",
   "L′": "Lagrange-Funktion nach der Transformation",
   "M": "Gesamtmasse",
   "M_z": "z-Komponente des Drehmoments",
   "N": "Anzahl der Teilchen",
   "P": "Gesamtimpuls",
   "R": "Ort des Schwerpunkts",
   "T": "kinetische Energie",
   "U": "effektives Potential",
   "V": "potentielle Energie",
   "V_ij": "Wechselwirkungsenergie der Teilchen i und j",
   "b": "fester Verschiebungsvektor",
   "c": "cos θ (Abkürzung)",
   "c_0": "cos θ₀",
   "c_1": "Kosinus des zweiten Umkehrwinkels",
   "f": "Funktion f(q, t) der Eichtransformation (im Hamilton-Formalismus: beliebige Observable f(q, p, t))",
   "g": "Fallbeschleunigung",
   "i": "Nummer des Teilchens bzw. des Freiheitsgrads",
   "j": "Nummer der Koordinate",
   "k": "Konstante",
   "k_1": "Federkonstante in x-Richtung",
   "k_2": "Federkonstante in y-Richtung",
   "m": "Masse",
   "m_1": "Masse des Wagens",
   "m_2": "Masse des Pendelkörpers",
   "m_i": "Masse des i-ten Teilchens",
   "m_jl": "Element der Massenmatrix",
   "n": "Einheitsvektor der Drehachse (beim Satz von Liouville: Zahl der Freiheitsgrade)",
   "p": "generalisierter Impuls",
   "p_i": "Impuls des i-ten Teilchens (im Hamilton-Formalismus: zu q_i kanonischer Impuls)",
   "p_j": "generalisierter Impuls zu q_j",
   "p_k": "generalisierter Impuls zu q_k",
   "p_r": "generalisierter Impuls zu r",
   "p_x": "Impuls in x-Richtung",
   "p_x1": "generalisierter Impuls zu x₁",
   "p_y": "Impuls in y-Richtung",
   "p_z": "Impuls in z-Richtung",
   "p_θ": "generalisierter Impuls zu θ",
   "p_φ": "generalisierter Impuls zu φ (Drehimpuls)",
   "q": "generalisierte Koordinate (mit Punkt: ihre Geschwindigkeit)",
   "q_i": "i-te generalisierte Koordinate (mit Punkt: ihre Geschwindigkeit)",
   "q_j": "j-te generalisierte Koordinate (mit Punkt: ihre Geschwindigkeit)",
   "q_k": "k-te generalisierte Koordinate (mit Punkt: ihre Geschwindigkeit)",
   "q_l": "l-te generalisierte Koordinate (mit Punkt: ihre Geschwindigkeit)",
   "q′": "generalisierte Koordinate nach der Transformation (mit Punkt: ihre Geschwindigkeit)",
   "q′_j": "j-te generalisierte Koordinate nach der Transformation (mit Punkt: ihre Geschwindigkeit)",
   "r": "Abstand vom Zentrum",
   "r_0": "Anfangsabstand",
   "r_1": "Abstand im erdnächsten Punkt",
   "r_2": "Abstand im erdfernsten Punkt",
   "r_i": "Ort des i-ten Teilchens (mit Punkt: seine Geschwindigkeit)",
   "r_j": "Ort des j-ten Teilchens",
   "t": "Zeit",
   "u": "Geschwindigkeit der Galilei-Transformation",
   "v": "Geschwindigkeit des bewegten Bezugssystems",
   "v_1": "Geschwindigkeit im erdnächsten Punkt",
   "v_2": "Geschwindigkeit im erdfernsten Punkt",
   "x": "x-Koordinate",
   "x_1": "Ort des Wagens",
   "x_2": "Ort des Pendelkörpers",
   "x′": "x-Koordinate nach der Transformation (mit Punkt: ihre Geschwindigkeit)",
   "y": "y-Koordinate",
   "z": "z-Koordinate",
   "ħ": "reduziertes Plancksches Wirkungsquantum h/2π",
   "α": "Parameter der Transformation",
   "δ_jk": "Kronecker-Delta (1 für j = k, sonst 0)",
   "θ": "Winkel der Perle auf dem Ring",
   "θ_0": "Startwinkel",
   "θ_1": "Umkehrwinkel",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Abstand von der z-Achse (Zylinderkoordinate)",
   "φ": "Winkel",
   "φ_0": "Anfangsauslenkung",
   "ψ": "Verschiebung der Transformation",
   "ψ_i": "Richtung der infinitesimalen Verschiebung von Teilchen i",
   "ψ_j": "Richtung der infinitesimalen Transformation von q_j",
   "ψ_z": "Verschiebung in z-Richtung pro Parameter",
   "ψ_φ": "Drehung pro Parameter",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "operatoren-krummlinig": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\nabla f = \\sum_i \\frac{1}{h_i}\\,\\frac{\\partial f}{\\partial u_i}\\,\\hat e_{u_i}",
     "\\begin{aligned} \\nabla\\cdot\\vec F = \\frac{1}{h_1 h_2 h_3}\\biggl[&\\frac{\\partial}{\\partial u_1}\\big(h_2 h_3 F_1\\big) \\\\ &+ \\frac{\\partial}{\\partial u_2}\\big(h_1 h_3 F_2\\big) \\\\ &+ \\frac{\\partial}{\\partial u_3}\\big(h_1 h_2 F_3\\big)\\biggr] \\end{aligned}",
     "\\nabla\\times\\vec F = \\frac{1}{h_1 h_2 h_3}\\begin{vmatrix} h_1\\hat e_{u_1} & h_2\\hat e_{u_2} & h_3\\hat e_{u_3} \\\\[2pt] \\dfrac{\\partial}{\\partial u_1} & \\dfrac{\\partial}{\\partial u_2} & \\dfrac{\\partial}{\\partial u_3} \\\\[6pt] h_1 F_1 & h_2 F_2 & h_3 F_3 \\end{vmatrix}",
     "\\begin{aligned} \\text{Kugel:} \\quad \\Delta f = {}&\\frac{1}{r^2}\\,\\frac{\\partial}{\\partial r}\\Big(r^2\\,\\frac{\\partial f}{\\partial r}\\Big) \\\\ &+ \\frac{1}{r^2\\sin\\vartheta}\\,\\frac{\\partial}{\\partial\\vartheta}\\Big(\\sin\\vartheta\\,\\frac{\\partial f}{\\partial\\vartheta}\\Big) \\\\ &+ \\frac{1}{r^2\\sin^2\\vartheta}\\,\\frac{\\partial^2 f}{\\partial\\varphi^2} \\end{aligned}"
    ],
    "html": "$$ \\nabla f = \\sum_i \\frac{1}{h_i}\\,\\frac{\\partial f}{\\partial u_i}\\,\\hat e_{u_i} $$\n$$ \\begin{aligned} \\nabla\\cdot\\vec F = \\frac{1}{h_1 h_2 h_3}\\biggl[&\\frac{\\partial}{\\partial u_1}\\big(h_2 h_3 F_1\\big) \\\\ &+ \\frac{\\partial}{\\partial u_2}\\big(h_1 h_3 F_2\\big) \\\\ &+ \\frac{\\partial}{\\partial u_3}\\big(h_1 h_2 F_3\\big)\\biggr] \\end{aligned} $$\n$$ \\nabla\\times\\vec F = \\frac{1}{h_1 h_2 h_3}\\begin{vmatrix} h_1\\hat e_{u_1} & h_2\\hat e_{u_2} & h_3\\hat e_{u_3} \\\\[2pt] \\dfrac{\\partial}{\\partial u_1} & \\dfrac{\\partial}{\\partial u_2} & \\dfrac{\\partial}{\\partial u_3} \\\\[6pt] h_1 F_1 & h_2 F_2 & h_3 F_3 \\end{vmatrix} $$\n$$ \\begin{aligned} \\text{Kugel:} \\quad \\Delta f = {}&\\frac{1}{r^2}\\,\\frac{\\partial}{\\partial r}\\Big(r^2\\,\\frac{\\partial f}{\\partial r}\\Big) \\\\ &+ \\frac{1}{r^2\\sin\\vartheta}\\,\\frac{\\partial}{\\partial\\vartheta}\\Big(\\sin\\vartheta\\,\\frac{\\partial f}{\\partial\\vartheta}\\Big) \\\\ &+ \\frac{1}{r^2\\sin^2\\vartheta}\\,\\frac{\\partial^2 f}{\\partial\\varphi^2} \\end{aligned} $$",
    "name": "Operatoren mit Skalenfaktoren",
    "tab": "verstehen",
    "titel": "Operatoren mit Skalenfaktoren"
   }
  ],
  "symbole": {
   "A": "Konstante",
   "B": "Konstante",
   "E": "elektrisches Feld",
   "F": "Vektorfeld",
   "F_1": "Komponente von F längs ê u₁",
   "F_2": "Komponente von F längs ê u₂",
   "F_3": "Komponente von F längs ê u₃",
   "F_i": "Komponente von F längs ê u_i",
   "F_r": "Komponente von F längs ê r",
   "F_z": "Komponente von F längs ê z",
   "F_ρ": "Komponente von F längs ê ρ",
   "F_φ": "Komponente von F längs ê φ",
   "F_ϑ": "Komponente von F längs ê ϑ",
   "G": "Gravitationskonstante",
   "M": "Masse des anziehenden Körpers",
   "R": "Radius der Kugel",
   "c": "Anstieg der Rampe pro Winkel (Ganghöhe geteilt durch 2π)",
   "e_r": "Einheitsvektor vom Ursprung weg",
   "e_u1": "Einheitsvektor längs der Koordinatenlinie von u₁",
   "e_u2": "Einheitsvektor längs der Koordinatenlinie von u₂",
   "e_u3": "Einheitsvektor längs der Koordinatenlinie von u₃",
   "e_ui": "Einheitsvektor längs der Koordinatenlinie von u_i",
   "e_x": "Einheitsvektor in x-Richtung",
   "e_z": "Einheitsvektor in z-Richtung",
   "e_ρ": "Einheitsvektor von der z-Achse weg",
   "e_φ": "Einheitsvektor in Umlaufrichtung um die z-Achse",
   "e_ϑ": "Einheitsvektor in Richtung wachsender Polarwinkel (nach „Süden“)",
   "f": "Skalarfeld",
   "f′": "Ableitung von f (Skalarfeld, das nur vom Abstand abhängt)",
   "f′′": "zweite Ableitung von f (Skalarfeld, das nur vom Abstand abhängt)",
   "g": "Gravitationsfeldstärke (Fallbeschleunigung)",
   "h_1": "Skalenfaktor der Koordinate u₁",
   "h_2": "Skalenfaktor der Koordinate u₂",
   "h_3": "Skalenfaktor der Koordinate u₃",
   "h_i": "Skalenfaktor: Weg pro Koordinatenschritt",
   "h_r": "Skalenfaktor der Koordinate r",
   "h_z": "Skalenfaktor der Koordinate z",
   "h_ρ": "Skalenfaktor der Koordinate ρ",
   "h_φ": "Skalenfaktor des Winkels φ",
   "h_ϑ": "Skalenfaktor des Polarwinkels ϑ",
   "i": "Nummer der Koordinate (1, 2 oder 3)",
   "k": "Stärke des Wirbels",
   "n": "Exponent",
   "r": "Abstand vom Ursprung (Kugelkoordinate); mit Pfeil: Ortsvektor",
   "s_i": "Weg entlang der Koordinatenlinie von u_i",
   "u_1": "erste allgemeine Koordinate",
   "u_2": "zweite allgemeine Koordinate",
   "u_3": "dritte allgemeine Koordinate",
   "u_i": "allgemeine Koordinate Nummer i",
   "v": "Strömungsgeschwindigkeit",
   "v_φ": "Strömungsgeschwindigkeit in Umlaufrichtung",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "z-Koordinate (Höhe)",
   "π": "Kreiszahl 3,14159…",
   "ρ": "Abstand von der z-Achse (Zylinderkoordinate)",
   "ρ_m": "Massendichte",
   "φ": "Azimutwinkel um die z-Achse",
   "ψ′": "Ableitung von ψ (Wellenfunktion des Elektrons)",
   "ψ′′": "zweite Ableitung von ψ (Wellenfunktion des Elektrons)",
   "ω": "Winkelgeschwindigkeit",
   "ϑ": "Polarwinkel, gemessen von der z-Achse"
  }
 },
 "optische-instrumente": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "V = \\frac{\\varepsilon}{\\varepsilon_0}"
    ],
    "grund": true,
    "html": "<p>Der Sehwinkel $\\varepsilon$ mit dem Instrument geteilt durch\nden Sehwinkel $\\varepsilon_0$, unter dem du den Gegenstand ohne Instrument in der deutlichen\nSehweite siehst.</p>",
    "name": "Vergrößerung",
    "tab": "verstehen",
    "titel": "Vergrößerung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "V_\\text{M} = -\\frac{t\\,s_0}{f_1 f_2}"
    ],
    "grund": true,
    "html": "<p>Hängt von den Brennweiten $f_1$ des Objektivs und $f_2$ des\nOkulars ab und von der optischen Tubuslänge $t$, grob der Länge des Tubus zwischen beiden\nLinsen. Das Minus heißt, dass das Bild auf dem Kopf steht.</p>",
    "name": "Mikroskop",
    "tab": "verstehen",
    "titel": "Mikroskop"
   },
   {
    "abschnitt": "Die Lupe",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} V_\\text{L} = \\frac{s_0}{f} \\quad (\\text{entspanntes Auge}), \\\\ V_\\text{L} = \\frac{s_0}{f} + 1 \\quad (\\text{Bild in } s_0) \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} V_\\text{L} = \\frac{s_0}{f} \\quad (\\text{entspanntes Auge}), \\\\ V_\\text{L} = \\frac{s_0}{f} + 1 \\quad (\\text{Bild in } s_0) \\end{gathered} $$</p>",
    "name": "Lupe",
    "tab": "vertiefung",
    "titel": "Lupe"
   },
   {
    "abschnitt": "Das Mikroskop",
    "art": "",
    "aus_text": false,
    "formeln": [
     "V_\\text{M} = M_\\text{Obj}\\,V_\\text{Ok} = -\\frac{t\\,s_0}{f_1 f_2}"
    ],
    "html": "<p>$$ V_\\text{M} = M_\\text{Obj}\\,V_\\text{Ok} = -\\frac{t\\,s_0}{f_1 f_2} $$\nDas Minus heißt: Das Bild steht auf dem Kopf. Kurze Brennweiten und ein langer Tubus vergrößern\nstark.</p>",
    "name": "Mikroskop",
    "tab": "vertiefung",
    "titel": "Mikroskop"
   },
   {
    "abschnitt": "Fernrohre",
    "art": "",
    "aus_text": false,
    "formeln": [
     "V_\\text{F} = \\frac{\\varepsilon}{\\varepsilon_0} = -\\frac{f_1}{f_2}, \\qquad \\text{Baulänge } f_1 + f_2"
    ],
    "html": "<p>$$ V_\\text{F} = \\frac{\\varepsilon}{\\varepsilon_0} = -\\frac{f_1}{f_2}, \\qquad \\text{Baulänge } f_1 + f_2 $$\nKepler ($f_2 \\gt 0$): Bild umgekehrt. Galilei ($f_2 \\lt 0$): Bild aufrecht, Baulänge\n$f_1 - |f_2|$.</p>",
    "name": "Fernrohr",
    "tab": "vertiefung",
    "titel": "Fernrohr"
   },
   {
    "abschnitt": "Kamera und Schärfentiefe",
    "art": "",
    "aus_text": false,
    "formeln": [
     "H = \\frac{f^2}{k\\,u}, \\qquad a_\\text{v} = \\frac{a_0 H}{H + a_0}, \\qquad a_\\text{h} = \\frac{a_0 H}{H - a_0}"
    ],
    "html": "<p>$$ H = \\frac{f^2}{k\\,u}, \\qquad a_\\text{v} = \\frac{a_0 H}{H + a_0}, \\qquad a_\\text{h} = \\frac{a_0 H}{H - a_0} $$\nFür $a_0 \\ge H$ reicht der Schärfebereich bis unendlich. Stellt man genau auf die <em>hyperfokale\nDistanz</em> $a_0 = H$ scharf, ist alles von $H/2$ bis unendlich scharf.</p>",
    "name": "Schärfentiefe",
    "tab": "vertiefung",
    "titel": "Schärfentiefe"
   },
   {
    "abschnitt": "Kamera und Schärfentiefe",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\varepsilon_0 = G/s_0",
     "s_0 = 25\\,\\mathrm{cm}",
     "V_\\text{L} = s_0/f",
     "V_\\text{F} = -f_1/f_2",
     "H = f^2/(k u)"
    ],
    "html": "<p>Vergrößerung $V = \\varepsilon/\\varepsilon_0$ mit $\\varepsilon_0 = G/s_0$, $s_0 = 25\\,\\mathrm{cm}$.\nLupe $V_\\text{L} = s_0/f$. Mikroskop $V_\\text{M} = -t s_0/(f_1 f_2)$, sinnvoll bis etwa 1000-fach.\nFernrohr $V_\\text{F} = -f_1/f_2$ bei Linsenabstand $f_1 + f_2$; Galilei mit $f_2 \\lt 0$ aufrecht;\nAustrittspupille $D/|V_\\text{F}|$. Schärfentiefe über $H = f^2/(k u)$, Grenzen\n$a_0 H/(H \\pm a_0)$.</p>",
    "name": "Kamera und Schärfentiefe",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "Bildgröße",
   "D": "Durchmesser des Objektivs bzw. der Blende",
   "D_AP": "Durchmesser der Austrittspupille",
   "G": "Gegenstandsgröße",
   "H": "hyperfokale Distanz",
   "M": "Abbildungsmaßstab B/G",
   "M_Obj": "Abbildungsmaßstab des Objektivs",
   "V": "Vergrößerung (Winkelvergrößerung) eines Instruments",
   "V_F": "Vergrößerung des Fernrohrs",
   "V_L": "Vergrößerung der Lupe",
   "V_M": "Vergrößerung des Mikroskops",
   "V_Ok": "Vergrößerung des Okulars",
   "a": "Gegenstandsweite",
   "a_0": "eingestellte Entfernung (scharf abgebildet)",
   "a_h": "hintere Grenze des Schärfebereichs",
   "a_v": "vordere Grenze des Schärfebereichs",
   "b": "Bildweite (virtuell negativ)",
   "b_0": "Bildweite des scharf eingestellten Gegenstands",
   "d": "Abstand zwischen Lupe und Auge",
   "f": "Brennweite",
   "f_1": "Brennweite des Objektivs",
   "f_2": "Brennweite des Okulars",
   "k": "Blendenzahl f/D",
   "n": "Brechzahl im Objektraum",
   "s": "Abstand des Bildes vom Auge",
   "s_0": "deutliche Sehweite, 25 cm",
   "s_AP": "Abstand der Austrittspupille hinter dem Okular",
   "t": "optische Tubuslänge, Abstand der Brennpunkte F₁′ und F₂",
   "u": "zulässiger Durchmesser des Unschärfekreises",
   "x": "Abstand; Δx_min ist der kleinste auflösbare Abstand",
   "y": "Abstand des Bildpunkts von der Achse",
   "ε": "Sehwinkel mit Instrument",
   "ε_0": "Sehwinkel ohne Instrument",
   "θ": "halber Öffnungswinkel des Objektivs",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel"
  }
 },
 "pdgl-grundlagen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial t} = D\\,\\frac{\\partial^2 u}{\\partial x^2}"
    ],
    "grund": true,
    "html": "<p>Die Temperatur steigt\ndort, wo das Profil nach oben gekrümmt ist. $D$ sagt, wie schnell\ndas Material Unterschiede ausgleicht.</p>",
    "name": "Wärmeleitungsgleichung",
    "tab": "verstehen",
    "titel": "Wärmeleitungsgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial^2 u}{\\partial t^2} = c^2\\,\\frac{\\partial^2 u}{\\partial x^2}"
    ],
    "grund": true,
    "html": "<p>Bei der Saite bestimmt die\nKrümmung die Beschleunigung. Störungen laufen mit der\nGeschwindigkeit $c$ davon.</p>",
    "name": "Wellengleichung",
    "tab": "verstehen",
    "titel": "Wellengleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta\\varphi = \\frac{\\partial^2\\varphi}{\\partial x^2} + \\frac{\\partial^2\\varphi}{\\partial y^2} + \\frac{\\partial^2\\varphi}{\\partial z^2} = -\\frac{\\rho}{\\varepsilon_0}"
    ],
    "grund": true,
    "html": "<p>Das elektrische Potential\nim Gleichgewicht. Ohne Ladungen ($\\rho = 0$) heißt sie\nLaplace-Gleichung.</p>",
    "name": "Poisson-Gleichung",
    "tab": "verstehen",
    "titel": "Poisson-Gleichung"
   },
   {
    "abschnitt": "Begriffe",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} F\\bigl(x, u(x), Du(x), \\dots, D^ku(x)\\bigr) = 0, \\\\ x \\in \\Omega, \\end{gathered}"
    ],
    "html": "<p>Eine <strong>partielle Differentialgleichung</strong> der Ordnung\n$k$ ist eine Gleichung\n$$ \\begin{gathered} F\\bigl(x, u(x), Du(x), \\dots, D^ku(x)\\bigr) = 0, \\\\ x \\in \\Omega, \\end{gathered} $$\nin der $D^ju$ für alle partiellen Ableitungen der Ordnung $j$ steht\nund $F$ wirklich von $D^ku$ abhängt. Eine\n<strong>klassische Lösung</strong> ist eine Funktion\n$u \\in C^k(\\Omega)$, die sie in jedem Punkt erfüllt.</p>",
    "name": "Begriffe",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Begriffe",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Lösen $u_1, \\dots, u_m$ die homogene Gleichung $Lu = 0$, so auch\njede Linearkombination $\\sum_j c_j u_j$. Löst $u_p$ die inhomogene\nGleichung $Lu = f$, so sind alle Lösungen von der Form $u_p + u_h$\nmit $Lu_h = 0$.</p>",
    "name": "Superpositionsprinzip",
    "tab": "vertiefung",
    "titel": "Superpositionsprinzip"
   },
   {
    "abschnitt": "Typen der Gleichungen zweiter Ordnung",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "b^2 - ac = 0",
     "b^2 - ac = -\\det A"
    ],
    "html": "<p>Die Gleichung heißt im Punkt $(x, y)$</p>\n<ul>\n<li><strong>hyperbolisch</strong>, wenn $b^2 - ac \\gt 0$,</li>\n<li><strong>parabolisch</strong>, wenn $b^2 - ac = 0$ (und $A \\ne 0$),</li>\n<li><strong>elliptisch</strong>, wenn $b^2 - ac \\lt 0$.</li>\n</ul>\n<p>Wegen $b^2 - ac = -\\det A$ heißt das: $A$ hat zwei Eigenwerte\nverschiedenen Vorzeichens, einen Eigenwert null oder zwei gleichen\nVorzeichens.</p>",
    "name": "Typ",
    "tab": "vertiefung",
    "titel": "Definition (Typ)"
   }
  ],
  "symbole": {
   "A": "Koeffizientenmatrix bzw. Amplitude",
   "C": "Raum der stetig differenzierbaren Funktionen",
   "D": "Temperaturleitfähigkeit (Diffusionskonstante)",
   "E": "Energie bzw. Norm der Abweichung",
   "E′": "Ableitung von E nach der Zeit",
   "F": "Funktion, die die Gleichung beschreibt",
   "F′": "Ableitung von F (nach rechts laufende Form)",
   "G": "nach links laufende Form",
   "J": "Jacobi-Matrix des Koordinatenwechsels",
   "L": "linearer Differentialoperator bzw. Länge",
   "M": "Machzahl v/c",
   "N": "Brechzahl",
   "O": "Landau-Symbol (Größenordnung des Fehlers)",
   "S": "Phase (Eikonal)",
   "T′": "Ableitung von T (Temperatur)",
   "T′′": "zweite Ableitung von T (Temperatur)",
   "V": "Potential (potentielle Energie)",
   "X": "Faktor, der nur von x abhängt",
   "Y": "Faktor, der nur von y abhängt",
   "Y′": "Ableitung von Y (Faktor, der nur von y abhängt)",
   "Y′′": "zweite Ableitung von Y (Faktor, der nur von y abhängt)",
   "a": "Koeffizient vor ∂²u/∂x²",
   "a_α": "Koeffizientenfunktion vor der Ableitung ∂^α u",
   "b": "halber Koeffizient vor ∂²u/∂x∂y",
   "c": "Ausbreitungsgeschwindigkeit der Welle",
   "e": "Eulersche Zahl",
   "f": "rechte Seite (Quelle)",
   "g": "vorgegebene Randwerte",
   "h": "Wärmeübergangskoeffizient bzw. Gitterabstand",
   "i": "imaginäre Einheit",
   "j": "Zählindex (Gitterpunkt, Ordnung)",
   "k": "Ordnung der Gleichung bzw. Wellenzahl",
   "m": "Masse",
   "n": "Index der Fourier-Mode bzw. äußere Normale",
   "p": "Druck",
   "t": "Zeit",
   "t′": "Ableitung von t nach x entlang der Charakteristik",
   "u": "gesuchte Funktion (z. B. Temperatur oder Auslenkung)",
   "u_0": "Anfangsprofil",
   "u_1": "Anfangsgeschwindigkeit",
   "u_U": "Umgebungstemperatur",
   "u′′": "zweite Ableitung von u (gesuchte Funktion)",
   "v": "Fluggeschwindigkeit",
   "w": "Differenz zweier Lösungen",
   "x": "Ort bzw. erste Koordinate",
   "y": "zweite Koordinate",
   "y′": "Ableitung von y nach x entlang der Charakteristik",
   "z": "dritte Koordinate",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Multiindex (welche Ableitungen wie oft)",
   "β": "Koeffizient der Robin-Bedingung",
   "ε": "Größe einer kleinen Abweichung",
   "ε_0": "elektrische Feldkonstante",
   "η": "neue zweite Koordinate",
   "λ": "Wärmeleitfähigkeit",
   "μ": "Machwinkel",
   "ξ": "neue erste Koordinate",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "τ": "Abklingzeit",
   "φ": "elektrostatisches Potential bzw. Geschwindigkeitspotential",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz des Antriebs",
   "◌̃": "nach der Koordinatentransformation"
  }
 },
 "pdgl-laplace": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta u = \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} + \\frac{\\partial^2 u}{\\partial z^2} = 0"
    ],
    "grund": true,
    "html": "<p>Die Krümmungen in die drei\nRichtungen heben sich auf. Der Operator $\\Delta$ heißt\nLaplace-Operator.</p>",
    "name": "Laplace-Gleichung",
    "tab": "verstehen",
    "titel": "Laplace-Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta\\varphi = -\\frac{\\rho}{\\varepsilon_0}"
    ],
    "grund": true,
    "html": "<p>Die\nLadungsdichte $\\rho$ bestimmt die Krümmung des Potentials\n$\\varphi$. Ohne Ladungen wird daraus die Laplace-Gleichung.</p>",
    "name": "Poisson-Gleichung der Elektrostatik",
    "tab": "verstehen",
    "titel": "Poisson-Gleichung der Elektrostatik"
   },
   {
    "abschnitt": "Und wenn innen geheizt wird?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta u = 0"
    ],
    "html": "<ul>\n<li>Harmonische Funktionen ($\\Delta u = 0$) beschreiben\nGleichgewichte ohne Quellen: Jeder Wert ist der Mittelwert seiner\nUmgebung.</li>\n<li>Größter und kleinster Wert liegen auf dem Rand; im Inneren gibt\nes nur Sättel (Satz von Earnshaw).</li>\n<li>Die Randwerte legen die Lösung eindeutig fest; bei\nvorgegebenem Randstrom muss die Bilanz stimmen.</li>\n<li>Mit Quellen gilt die Poisson-Gleichung; ihre Lösungen setzen\nsich aus $1/r$-Potentialen zusammen.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Gleichungen und harmonische Funktionen",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} -\\Delta u = f \\ \\text{ in } \\Omega \\quad\\text{(Poisson)}, \\\\ \\Delta u = 0 \\ \\text{ in } \\Omega \\quad\\text{(Laplace)} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} -\\Delta u = f \\ \\text{ in } \\Omega \\quad\\text{(Poisson)}, \\\\ \\Delta u = 0 \\ \\text{ in } \\Omega \\quad\\text{(Laplace)} . \\end{gathered} $$\n<p>Eine zweimal stetig differenzierbare Lösung der\nLaplace-Gleichung heißt <strong>harmonisch</strong>. Dazu kommt\neine Randbedingung: <em>Dirichlet</em> $u = g$ oder\n<em>Neumann</em> $\\partial u/\\partial n = \\hat n\\cdot\\nabla u = g$\nauf $\\partial\\Omega$.</p>",
    "name": "Gleichungen und harmonische Funktionen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Die Fundamentallösung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Phi(\\vec x) = \\frac{1}{4\\pi|\\vec x|} \\quad(n = 3), \\\\ \\Phi(\\vec x) = -\\frac{1}{2\\pi}\\ln|\\vec x| \\quad(n = 2) \\end{gathered}",
     "u(\\vec x) = \\int_{\\mathbb R^3}\\frac{f(\\vec y)}{4\\pi|\\vec x - \\vec y|}\\,\\mathrm d^3y"
    ],
    "html": "$$ \\begin{gathered} \\Phi(\\vec x) = \\frac{1}{4\\pi|\\vec x|} \\quad(n = 3), \\\\ \\Phi(\\vec x) = -\\frac{1}{2\\pi}\\ln|\\vec x| \\quad(n = 2) \\end{gathered} $$\n<p>erfüllen $-\\Delta\\Phi = \\delta$. Für eine Quelldichte $f$, die\nschnell genug abfällt, löst die Faltung</p>\n$$ u(\\vec x) = \\int_{\\mathbb R^3}\\frac{f(\\vec y)}{4\\pi|\\vec x - \\vec y|}\\,\\mathrm d^3y $$\n<p>die Poisson-Gleichung im ganzen Raum. Mit\n$f = \\rho/\\varepsilon_0$ ist das das Coulomb-Potential einer\nLadungsverteilung.</p>",
    "name": "Fundamentallösung und Lösung im ganzen Raum",
    "tab": "vertiefung",
    "titel": "Fundamentallösung und Lösung im ganzen Raum"
   },
   {
    "abschnitt": "Die Greenschen Formeln",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\int_\\Omega\\bigl(v\\,\\Delta u + \\nabla v\\cdot\\nabla u\\bigr)\\,\\mathrm d^nx = \\oint_{\\partial\\Omega}v\\,\\frac{\\partial u}{\\partial n}\\,\\mathrm dS , \\\\ \\int_\\Omega\\bigl(v\\,\\Delta u - u\\,\\Delta v\\bigr)\\,\\mathrm d^nx = \\oint_{\\partial\\Omega}\\Bigl(v\\,\\frac{\\partial u}{\\partial n} - u\\,\\frac{\\partial v}{\\partial n}\\Bigr)\\mathrm dS . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\int_\\Omega\\bigl(v\\,\\Delta u + \\nabla v\\cdot\\nabla u\\bigr)\\,\\mathrm d^nx = \\oint_{\\partial\\Omega}v\\,\\frac{\\partial u}{\\partial n}\\,\\mathrm dS , \\\\ \\int_\\Omega\\bigl(v\\,\\Delta u - u\\,\\Delta v\\bigr)\\,\\mathrm d^nx = \\oint_{\\partial\\Omega}\\Bigl(v\\,\\frac{\\partial u}{\\partial n} - u\\,\\frac{\\partial v}{\\partial n}\\Bigr)\\mathrm dS . \\end{gathered} $$\n<p>Die zweite folgt aus der ersten durch Vertauschen von $u$ und $v$\nund Abziehen.</p>",
    "name": "Greensche Formeln",
    "tab": "vertiefung",
    "titel": "Greensche Formeln"
   },
   {
    "abschnitt": "Mittelwerteigenschaft und Maximumprinzip",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "u(\\vec x) = \\frac{1}{|S_r|}\\oint_{|\\vec y - \\vec x| = r}u(\\vec y)\\,\\mathrm dS ,"
    ],
    "html": "<p>Ist $u$ harmonisch in $\\Omega$ und liegt die abgeschlossene Kugel\nvom Radius $r$ um $\\vec x$ in $\\Omega$, so ist</p>\n$$ u(\\vec x) = \\frac{1}{|S_r|}\\oint_{|\\vec y - \\vec x| = r}u(\\vec y)\\,\\mathrm dS , $$\n<p>also gleich dem Mittelwert über die Kugeloberfläche $S_r$. Ebenso\nist $u(\\vec x)$ der Mittelwert über die ganze Kugel.</p>",
    "name": "Mittelwerteigenschaft",
    "tab": "vertiefung",
    "titel": "Satz (Mittelwerteigenschaft)"
   },
   {
    "abschnitt": "Mittelwerteigenschaft und Maximumprinzip",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\max_{\\bar\\Omega}u = \\max_{\\partial\\Omega}u"
    ],
    "html": "<p>Ist $\\Omega$ zusammenhängend, $u$ harmonisch in $\\Omega$ und\nstetig auf $\\bar\\Omega$, so gilt\n$\\max_{\\bar\\Omega}u = \\max_{\\partial\\Omega}u$. Nimmt $u$ sein\nMaximum in einem inneren Punkt an, ist $u$ konstant. Dasselbe gilt\nfür das Minimum.</p>",
    "name": "Starkes Maximumprinzip",
    "tab": "vertiefung",
    "titel": "Satz (starkes Maximumprinzip)"
   },
   {
    "abschnitt": "Eindeutigkeit und Verträglichkeit",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_\\Omega f\\,\\mathrm d^nx + \\oint_{\\partial\\Omega}g\\,\\mathrm dS = 0 ,"
    ],
    "html": "<ul>\n<li>Das Dirichlet-Problem $-\\Delta u = f$, $u = g$ auf\n$\\partial\\Omega$ hat höchstens eine Lösung.</li>\n<li>Das Neumann-Problem $-\\Delta u = f$,\n$\\partial u/\\partial n = g$ hat Lösungen nur, wenn\n$$ \\int_\\Omega f\\,\\mathrm d^nx + \\oint_{\\partial\\Omega}g\\,\\mathrm dS = 0 , $$\nund dann sind sie bis auf eine additive Konstante eindeutig.</li>\n</ul>",
    "name": "Eindeutigkeit und Neumann-Bedingung",
    "tab": "vertiefung",
    "titel": "Eindeutigkeit und Neumann-Bedingung"
   },
   {
    "abschnitt": "Der Kreis: Poissonsche Integralformel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} u(r, \\varphi) &= \\frac{1}{2\\pi}\\int_0^{2\\pi}K(r, \\varphi - \\theta)\\,g(\\theta)\\,\\mathrm d\\theta , \\\\ K(r, \\alpha) &= \\frac{R^2 - r^2}{R^2 - 2Rr\\cos\\alpha + r^2} \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} u(r, \\varphi) &= \\frac{1}{2\\pi}\\int_0^{2\\pi}K(r, \\varphi - \\theta)\\,g(\\theta)\\,\\mathrm d\\theta , \\\\ K(r, \\alpha) &= \\frac{R^2 - r^2}{R^2 - 2Rr\\cos\\alpha + r^2} \\end{aligned} $$\n<p>für $0 \\le r \\lt R$. Der Poisson-Kern $K$ ist positiv, und\n$\\frac{1}{2\\pi}\\int_0^{2\\pi}K\\,\\mathrm d\\theta = 1$: Jeder innere Wert ist ein gewichteter Mittelwert der Randwerte,\nwobei nahe Randpunkte stärker zählen. Im Mittelpunkt ($r = 0$) ist\ndas Gewicht überall gleich.</p>",
    "name": "Poissonsche Integralformel",
    "tab": "vertiefung",
    "titel": "Poissonsche Integralformel"
   },
   {
    "abschnitt": "Auf dem Rechner: Relaxation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\varrho_\\text{J} = \\cos\\frac{\\pi}{N} \\approx 1 - \\frac{\\pi^2}{2N^2} \\ \\ \\text{(Jacobi)}, \\qquad \\varrho_\\text{GS} = \\varrho_\\text{J}^2 , \\\\ \\varrho_\\text{SOR} = \\omega_\\text{opt} - 1 \\ \\ \\text{mit}\\ \\ \\omega_\\text{opt} = \\frac{2}{1 + \\sin(\\pi/N)} . \\end{gathered}"
    ],
    "html": "<p>Der Fehler schrumpft pro Schritt um den Faktor</p>\n$$ \\begin{gathered} \\varrho_\\text{J} = \\cos\\frac{\\pi}{N} \\approx 1 - \\frac{\\pi^2}{2N^2} \\ \\ \\text{(Jacobi)}, \\qquad \\varrho_\\text{GS} = \\varrho_\\text{J}^2 , \\\\ \\varrho_\\text{SOR} = \\omega_\\text{opt} - 1 \\ \\ \\text{mit}\\ \\ \\omega_\\text{opt} = \\frac{2}{1 + \\sin(\\pi/N)} . \\end{gathered} $$\n<p>Jacobi braucht etwa $N^2$ Schritte pro Faktor\n$\\mathrm e^{-\\pi^2/2}$, SOR mit optimalem $\\omega$ nur etwa $N$.</p>",
    "name": "Konvergenz der Relaxation (Quadrat, Dirichlet)",
    "tab": "vertiefung",
    "titel": "Konvergenz der Relaxation (Quadrat, Dirichlet)"
   }
  ],
  "symbole": {
   "A": "Konstante",
   "B": "Konstante",
   "C": "Kapazität bzw. Konstante",
   "C′": "Kapazität pro Länge",
   "E": "Dirichlet-Energie bzw. elektrische Feldstärke",
   "G": "Gravitationskonstante",
   "K": "Poisson-Kern",
   "M": "Mittelwert über eine Kugeloberfläche",
   "M′": "Ableitung des Mittelwerts M nach dem Radius r",
   "N": "Zahl der Gitterintervalle pro Seite",
   "Q": "Ladung",
   "R": "Radius der Kugel bzw. des Kreises",
   "S": "Oberfläche (dS: Flächenelement des Randes)",
   "S_r": "Kugeloberfläche vom Radius r",
   "U": "Spannung",
   "a": "Innenradius",
   "a_0": "Fourierkoeffizient (a₀/2 ist der Mittelwert der Randwerte)",
   "a_n": "Fourierkoeffizient (Kosinus)",
   "b": "Außenradius",
   "b_n": "Fourierkoeffizient (Sinus)",
   "e": "Eulersche Zahl",
   "e_r": "radialer Einheitsvektor",
   "f": "Quellterm (Quellen- bzw. Ladungsdichte)",
   "g": "vorgegebene Randwerte",
   "h": "Gitterabstand",
   "i": "imaginäre Einheit bzw. Gitterindex",
   "k": "Konstante bzw. abfließender Wärmestrom",
   "m": "Maximalwert",
   "n": "Raumdimension bzw. äußere Normale (n̂, ∂/∂n) bzw. Nummer der Fourier-Mode bzw. des Iterationsschritts",
   "n̂": "äußere Normale (Einheitsvektor)",
   "q": "Probeladung",
   "r": "Abstand vom Mittelpunkt",
   "r_0": "Bezugsradius",
   "s": "Bogenlänge auf dem Kreis",
   "u": "gesuchte Funktion (Temperatur, Potential, Auslenkung)",
   "u′": "Ableitung von u (gesuchte Funktion)",
   "u′′": "zweite Ableitung von u (gesuchte Funktion)",
   "v": "zweite Funktion in den Greenschen Formeln",
   "w": "Differenz zweier Lösungen",
   "x": "Ort (Koordinate)",
   "y": "Ort (Koordinate) bzw. Integrationsvariable",
   "z": "Ort (Koordinate)",
   "α": "Winkeldifferenz φ − θ",
   "δ": "Diracsche Deltafunktion",
   "ε_0": "elektrische Feldkonstante",
   "ε_r": "relative Permittivität",
   "θ": "Winkel auf dem Rand",
   "λ": "Linienladungsdichte",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ρ_m": "Massendichte",
   "φ": "elektrisches Potential bzw. Polarwinkel",
   "φ′": "Ableitung des Potentials φ nach r",
   "ω": "Relaxationsparameter",
   "ϱ": "Faktor, um den der Fehler pro Schritt schrumpft"
  }
 },
 "pdgl-waerme": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial t} = D\\,\\frac{\\partial^2 u}{\\partial x^2}"
    ],
    "grund": true,
    "html": "<p>Die Temperatur steigt,\nwo das Profil nach oben gekrümmt ist. Dieselbe Gleichung\nbeschreibt die Diffusion von Teilchen.</p>",
    "name": "Wärmeleitungsgleichung",
    "tab": "verstehen",
    "titel": "Wärmeleitungsgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Phi(x, t) = \\frac{1}{\\sqrt{4\\pi D t}}\\,\\mathrm e^{-x^2/(4Dt)}"
    ],
    "grund": true,
    "html": "<p>So verteilt sich eine\nEinheit Wärme, die anfangs in einem Punkt saß. Ihre Breite wächst\nwie $\\sqrt{Dt}$.</p>",
    "name": "Wärmeleitungskern",
    "tab": "verstehen",
    "titel": "Wärmeleitungskern"
   },
   {
    "abschnitt": "Wann kommt der Sommer im Keller an?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Bei der Wärmeleitung bestimmt die Krümmung des Profils, wie\nschnell sich die Temperatur ändert. Man braucht nur das\nAnfangsprofil und die Randbedingungen.</li>\n<li>Feine Strukturen verschwinden schnell; die Ausgleichszeit wächst\nmit dem Quadrat der Länge.</li>\n<li>Ein heißer Punkt zerfließt zu einer Glocke, deren Breite mit\n$\\sqrt{t}$ wächst.</li>\n<li>Es entsteht kein neues Maximum, und rückwärts in der Zeit lässt\nsich die Gleichung praktisch nicht lösen.</li>\n<li>Periodische Schwankungen dringen als gedämpfte, verspätete\nWelle ein, langsame tiefer als schnelle.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Die Gleichung aus Energieerhaltung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial u}{\\partial t} = D\\,\\Delta u + f(\\vec x, t), \\qquad D = \\frac{\\lambda}{\\rho c} \\gt 0"
    ],
    "html": "$$ \\frac{\\partial u}{\\partial t} = D\\,\\Delta u + f(\\vec x, t), \\qquad D = \\frac{\\lambda}{\\rho c} \\gt 0 $$\n<p>Sie ist linear, von erster Ordnung in der Zeit und von zweiter\nOrdnung im Ort, also parabolisch. Zu ihr gehören ein Anfangsprofil\n$u(\\vec x, 0) = u_0(\\vec x)$ und auf einem beschränkten Gebiet\nRandbedingungen\n(<a href=\"pdgl/pdgl-grundlagen.html#randbedingungen\">Dirichlet, Neumann\noder Robin</a>).</p>",
    "name": "Wärmeleitungsgleichung",
    "tab": "vertiefung",
    "titel": "Wärmeleitungsgleichung"
   },
   {
    "abschnitt": "Der Wärmeleitungskern",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Phi(\\vec x, t) = \\frac{1}{(4\\pi D t)^{n/2}}\\,\\mathrm e^{-|\\vec x|^2/(4Dt)}, \\qquad t \\gt 0",
     "u(\\vec x, t) = \\int_{\\mathbb R^n}\\Phi(\\vec x - \\vec y, t)\\,u_0(\\vec y)\\,\\mathrm d^n y"
    ],
    "html": "$$ \\Phi(\\vec x, t) = \\frac{1}{(4\\pi D t)^{n/2}}\\,\\mathrm e^{-|\\vec x|^2/(4Dt)}, \\qquad t \\gt 0 $$\n<p>in $n$ Dimensionen (Produkt der eindimensionalen Kerne). Es gilt\n$\\int\\Phi\\,\\mathrm d^n x = 1$, und für $t \\to 0$ strebt $\\Phi$\ngegen die Deltafunktion. Für jedes beschränkte, stetige\nAnfangsprofil $u_0$ löst die Faltung</p>\n$$ u(\\vec x, t) = \\int_{\\mathbb R^n}\\Phi(\\vec x - \\vec y, t)\\,u_0(\\vec y)\\,\\mathrm d^n y $$\n<p>die Gleichung ohne Quelle für $t \\gt 0$ und strebt für\n$t \\to 0$ gegen $u_0$.</p>",
    "name": "Wärmeleitungskern und Anfangswertproblem",
    "tab": "vertiefung",
    "titel": "Wärmeleitungskern und Anfangswertproblem"
   },
   {
    "abschnitt": "Maximumprinzip und Eindeutigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "u_t = D u_{xx}"
    ],
    "html": "<p>Ist $u$ auf $\\bar Q$ stetig, im Inneren einmal nach $t$ und\nzweimal nach $x$ stetig differenzierbar und gilt\n$u_t = D u_{xx}$, so nimmt $u$ sein Maximum und sein Minimum über\n$\\bar Q$ auf dem parabolischen Rand an.</p>",
    "name": "Schwaches Maximumprinzip",
    "tab": "vertiefung",
    "titel": "Satz (schwaches Maximumprinzip)"
   },
   {
    "abschnitt": "Der endliche Stab: Moden, die abklingen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} u(x, t) &= \\sum_{n=1}^\\infty b_n\\,\\sin\\frac{n\\pi x}{L}\\;\\mathrm e^{-t/\\tau_n}, \\\\ \\tau_n &= \\frac{L^2}{n^2\\pi^2 D}, \\\\ b_n &= \\frac{2}{L}\\int_0^L u_0(x)\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx . \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} u(x, t) &= \\sum_{n=1}^\\infty b_n\\,\\sin\\frac{n\\pi x}{L}\\;\\mathrm e^{-t/\\tau_n}, \\\\ \\tau_n &= \\frac{L^2}{n^2\\pi^2 D}, \\\\ b_n &= \\frac{2}{L}\\int_0^L u_0(x)\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx . \\end{aligned} $$\n<p>Die $n$-te Mode klingt $n^2$-mal schneller ab als die erste.\nNach einigen $\\tau_1$ ist nur noch ein flacher Sinusbogen\nübrig.</p>",
    "name": "Wärmeleitung im Stab mit kalten Enden",
    "tab": "vertiefung",
    "titel": "Wärmeleitung im Stab mit kalten Enden"
   },
   {
    "abschnitt": "Die Temperaturwelle im Boden",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(z, t) = A\\,\\mathrm e^{-z/\\delta}\\cos\\!\\left(\\omega t - \\frac{z}{\\delta}\\right), \\qquad \\delta = \\sqrt{\\frac{2D}{\\omega}}"
    ],
    "html": "$$ u(z, t) = A\\,\\mathrm e^{-z/\\delta}\\cos\\!\\left(\\omega t - \\frac{z}{\\delta}\\right), \\qquad \\delta = \\sqrt{\\frac{2D}{\\omega}} $$\n<p>Die Amplitude fällt auf jeder Strecke $\\delta$ um den Faktor\n$\\mathrm e$, die Phase verschiebt sich um einen Radiant. In der\nTiefe $\\pi\\delta$ ist die Schwankung genau gegenphasig, aber nur\nnoch $\\mathrm e^{-\\pi} \\approx 4\\,\\%$ so groß.</p>",
    "name": "Temperaturwelle",
    "tab": "vertiefung",
    "titel": "Temperaturwelle"
   },
   {
    "abschnitt": "Auf dem Rechner: explizit und implizit",
    "art": "",
    "aus_text": true,
    "formeln": [
     "r = D\\,\\Delta t/h^2 \\le \\tfrac12",
     "\\xi = 1/\\bigl(1 + 4r\\sin^2(kh/2)\\bigr)"
    ],
    "html": "<ul>\n<li>FTCS (explizit): stabil genau für $r = D\\,\\Delta t/h^2 \\le \\tfrac12$.\nHalber Gitterabstand verlangt ein Viertel des Zeitschritts.</li>\n<li>BTCS (implizit, Rückwärtsquotient):\n$\\xi = 1/\\bigl(1 + 4r\\sin^2(kh/2)\\bigr)$, stabil für jedes $r$.</li>\n<li>Crank-Nicolson (Mittel beider Zeitebenen): stabil für jedes\n$r$ und von zweiter Ordnung in $\\Delta t$.</li>\n</ul>",
    "name": "Stabilität der Verfahren",
    "tab": "vertiefung",
    "titel": "Stabilität der Verfahren"
   }
  ],
  "symbole": {
   "A": "Amplitude der Temperaturschwankung an der Oberfläche",
   "B": "magnetische Flussdichte",
   "C": "Normierungskonstante",
   "D": "Temperaturleitfähigkeit bzw. Diffusionskonstante",
   "E": "halbes Integral über u² (Energie-Integral)",
   "E′": "Ableitung des Energie-Integrals E nach der Zeit",
   "L": "Länge des Stabs",
   "N": "Zahl der Gitterpunkte",
   "O": "Landau-Symbol: wächst höchstens wie",
   "Q": "Zylinder (0, L) × (0, T] im x-t-Diagramm",
   "T": "Endzeit bzw. Temperatur",
   "X": "Ortsanteil im Produktansatz",
   "b_n": "Fourierkoeffizient der n-ten Mode",
   "c": "spezifische Wärmekapazität",
   "e": "Eulersche Zahl bzw. Wärmeeindringkoeffizient",
   "f": "Quellterm (Wärmezufuhr pro Zeit, umgerechnet in Temperatur)",
   "g": "Zeitanteil im Produktansatz",
   "h": "Gitterabstand Δx",
   "i": "imaginäre Einheit bzw. Nummer des Gitterpunkts",
   "j": "Wärmestromdichte",
   "k": "Wellenzahl",
   "n": "Raumdimension bzw. Nummer der Mode bzw. des Zeitschritts",
   "q": "Abkürzung sin²(kh/2)",
   "r": "Gitterzahl DΔt/h²",
   "s": "Zeitpunkt, zu dem die Quelle wirkt, bzw. Argument der Fehlerfunktion",
   "t": "Zeit",
   "u": "Temperatur bzw. Dichte (Lösung der Wärmeleitungsgleichung)",
   "u_0": "Anfangsprofil",
   "v": "Profilfunktion im Ähnlichkeitsansatz",
   "v′": "Ableitung von v (Profilfunktion)",
   "v′′": "zweite Ableitung von v (Profilfunktion)",
   "w": "Differenz zweier Lösungen",
   "x": "Ort",
   "y": "Integrationsvariable (Ort)",
   "z": "Tiefe unter der Oberfläche",
   "α": "beliebiger Winkel",
   "δ": "Eindringtiefe",
   "ε": "kleine positive Zahl",
   "η": "Ähnlichkeitsvariable x/√(Dt)",
   "κ": "komplexe Abklingkonstante",
   "λ": "Wärmeleitfähigkeit bzw. Streckfaktor",
   "μ": "Permeabilität",
   "ξ": "Verstärkungsfaktor eines Zeitschritts",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "σ": "elektrische Leitfähigkeit",
   "τ_1": "Abklingzeit der langsamsten Mode",
   "τ_n": "Abklingzeit der n-ten Mode",
   "ω": "Kreisfrequenz der Temperaturschwankung",
   "◌̄": "mit seinem Rand"
  }
 },
 "pdgl-wellen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial^2 u}{\\partial t^2} = c^2\\,\\frac{\\partial^2 u}{\\partial x^2}, \\qquad c = \\sqrt{\\frac{T}{\\mu}}"
    ],
    "grund": true,
    "html": "<p>$T$ ist die\nSpannkraft, $\\mu$ die Masse pro Meter. Dieselbe Gleichung gilt\nfür Schall, Licht und viele andere Wellen.</p>",
    "name": "Wellengleichung der Saite",
    "tab": "verstehen",
    "titel": "Wellengleichung der Saite"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} u(x, t) &= \\tfrac12\\bigl[u_0(x - ct) + u_0(x + ct)\\bigr] \\\\ &\\quad + \\frac{1}{2c}\\int_{x - ct}^{x + ct} u_1(y)\\,\\mathrm dy \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Aus der Anfangsform\n$u_0$ und der Anfangsgeschwindigkeit $u_1$ folgt die Auslenkung\nzu jeder späteren Zeit.</p>",
    "name": "Formel von d'Alembert",
    "tab": "verstehen",
    "titel": "Formel von d'Alembert"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial^2 u}{\\partial t^2} = c^2\\,\\Delta u, \\qquad u(r, t) = \\frac{1}{r}\\,F(r - ct)"
    ],
    "grund": true,
    "html": "<p>$\\Delta$ ist die Summe der zweiten Ableitungen nach $x$, $y$ und\n$z$. Eine auslaufende Kugelwelle behält ihre Form und wird wie\n$1/r$ schwächer.</p>",
    "name": "Wellengleichung im Raum und Kugelwelle",
    "tab": "verstehen",
    "titel": "Wellengleichung im Raum und Kugelwelle"
   },
   {
    "abschnitt": "Und bei Wellen im Raum?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Bei der Wellengleichung bestimmt die Krümmung die\nBeschleunigung. Man braucht Anfangsform und\nAnfangsgeschwindigkeit.</li>\n<li>Jede Lösung auf einer langen Saite ist die Summe einer nach\nrechts und einer nach links laufenden Form (d'Alembert).</li>\n<li>Störungen breiten sich mit der Geschwindigkeit $c$ aus, nicht\nschneller.</li>\n<li>Feste Enden kehren eine Welle um, freie nicht.</li>\n<li>Im Raum werden Kugelwellen wie $1/r$ schwächer; in drei\nDimensionen bleibt ein kurzer Puls kurz.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Die Formel von d'Alembert",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} u(x, t) &= \\frac{u_0(x - ct) + u_0(x + ct)}{2} \\\\ &\\quad + \\frac{1}{2c}\\int_{x - ct}^{x + ct} u_1(y)\\,\\mathrm dy . \\end{aligned}"
    ],
    "html": "<p>Seien $u_0 \\in C^2(\\mathbb R)$ und $u_1 \\in C^1(\\mathbb R)$. Das\nAnfangswertproblem $u_{tt} = c^2u_{xx}$ auf\n$\\mathbb R \\times \\mathbb R$, $u(x, 0) = u_0(x)$,\n$u_t(x, 0) = u_1(x)$ hat genau eine Lösung $u \\in C^2$, nämlich\n$$ \\begin{aligned} u(x, t) &= \\frac{u_0(x - ct) + u_0(x + ct)}{2} \\\\ &\\quad + \\frac{1}{2c}\\int_{x - ct}^{x + ct} u_1(y)\\,\\mathrm dy . \\end{aligned} $$</p>",
    "name": "D'Alembert",
    "tab": "vertiefung",
    "titel": "Satz (d'Alembert)"
   },
   {
    "abschnitt": "Abhängigkeitsgebiet und Einflussbereich",
    "art": "",
    "aus_text": true,
    "formeln": [
     "u(x, t) = 0"
    ],
    "html": "<p>Der Wert $u(x, t)$ hängt nur von $u_0$ und $u_1$ auf dem\n<strong>Abhängigkeitsgebiet</strong> $[x - ct, x + ct]$ ab.\nVerschwinden die Anfangsdaten außerhalb von $[a, b]$, so ist\n$u(x, t) = 0$ für $x \\lt a - ct$ und für $x \\gt b + ct$.</p>",
    "name": "Endliche Ausbreitungsgeschwindigkeit",
    "tab": "vertiefung",
    "titel": "Endliche Ausbreitungsgeschwindigkeit"
   },
   {
    "abschnitt": "Energie und Eindeutigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Auf $[0, L]$ mit festen Enden ($u = 0$, also $u_t = 0$) oder\nfreien Enden ($u_x = 0$) ist $E(t)$ konstant. Folglich hat das\nAnfangs-Randwertproblem höchstens eine Lösung.</p>",
    "name": "Energieerhaltung",
    "tab": "vertiefung",
    "titel": "Satz (Energieerhaltung)"
   },
   {
    "abschnitt": "Mit Quelle: das Duhamel-Prinzip",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "u(x, t) = \\frac{1}{2c}\\int_0^t\\!\\!\\int_{x - c(t - s)}^{x + c(t - s)} f(y, s)\\,\\mathrm dy\\,\\mathrm ds"
    ],
    "html": "<p>Für $f \\in C^1$ löst\n$$ u(x, t) = \\frac{1}{2c}\\int_0^t\\!\\!\\int_{x - c(t - s)}^{x + c(t - s)} f(y, s)\\,\\mathrm dy\\,\\mathrm ds $$\ndie inhomogene Gleichung mit $u(x, 0) = u_t(x, 0) = 0$.</p>",
    "name": "Duhamel",
    "tab": "vertiefung",
    "titel": "Satz (Duhamel)"
   },
   {
    "abschnitt": "Drei Dimensionen: Kirchhoff und Huygens",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "u(x, t) = \\frac{\\partial}{\\partial t}\\Bigl(t\\,M_{c\\,t}[u_0](x)\\Bigr) + t\\,M_{c\\,t}[u_1](x) ."
    ],
    "html": "<p>Für $u_0 \\in C^3$, $u_1 \\in C^2$ ist die Lösung im\n$\\mathbb R^3$\n$$ u(x, t) = \\frac{\\partial}{\\partial t}\\Bigl(t\\,M_{c\\,t}[u_0](x)\\Bigr) + t\\,M_{c\\,t}[u_1](x) . $$</p>",
    "name": "Kirchhoff-Formel",
    "tab": "vertiefung",
    "titel": "Satz (Kirchhoff-Formel)"
   },
   {
    "abschnitt": "Auf dem Rechner: die Courant-Bedingung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{c\\,\\Delta t}{h} \\le 1"
    ],
    "html": "<p>Das Verfahren ist stabil, wenn\n$$ \\frac{c\\,\\Delta t}{h} \\le 1 $$\n(in zwei Dimensionen mit gleichen Abständen\n$c\\,\\Delta t/h \\le 1/\\sqrt2$). Das numerische\nAbhängigkeitsgebiet muss das echte enthalten. Bei\nGleichheit ist es nur noch grenzwertig stabil.</p>",
    "name": "Courant-Friedrichs-Lewy-Bedingung",
    "tab": "vertiefung",
    "titel": "Courant-Friedrichs-Lewy-Bedingung"
   }
  ],
  "symbole": {
   "A": "Vektorpotential bzw. Amplitude",
   "C": "Raum der stetig differenzierbaren Funktionen",
   "E": "Energie",
   "E′": "Ableitung der Energie E nach der Zeit",
   "F": "nach rechts laufende Form",
   "F′": "Ableitung von F (nach rechts laufende Form)",
   "G": "nach links laufende Form",
   "G′": "Ableitung von G (nach links laufende Form)",
   "I": "Intervall, über das integriert wird",
   "K": "Konstante in der Abschätzung",
   "L": "Länge der Saite",
   "M": "Kugelmittel (Mittelwert über eine Kugeloberfläche)",
   "N": "Zahl der Zeitschritte",
   "R": "Radius der Mittelungskugel bzw. Abstand",
   "S": "Kugeloberfläche",
   "T": "Spannkraft der Saite",
   "a": "halbe Breite des angeregten Bereichs bzw. Radius",
   "a_n": "Fourierkoeffizient (aus der Anfangsform)",
   "a′": "Ableitung von a (Zeitfaktor der Lösung)",
   "a′′": "zweite Ableitung von a (Zeitfaktor der Lösung)",
   "b": "rechtes Ende des Anfangsintervalls",
   "b_n": "Fourierkoeffizient (aus der Anfangsgeschwindigkeit)",
   "c": "Ausbreitungsgeschwindigkeit",
   "e": "Eulersche Zahl",
   "f": "Quellterm (äußere Kraft pro Masse)",
   "g": "Erdbeschleunigung",
   "g′": "Ableitung von g (Pulsform)",
   "h": "Gitterabstand Δx",
   "j": "Stromdichte",
   "k": "Wellenzahl",
   "n": "Nummer des Zeitschritts",
   "p": "Überdruck",
   "p_0": "Überdruck im Ballon",
   "q": "Hilfsgröße 1 − 2ν² sin²(kh/2)",
   "r": "Abstand vom Ursprung",
   "s": "Zeitpunkt, zu dem die Quelle wirkt",
   "t": "Zeit",
   "u": "Auslenkung (allgemein: Lösung der Wellengleichung)",
   "u_0": "Anfangsauslenkung",
   "u_1": "Anfangsgeschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit im angeregten Bereich",
   "w": "Breite des Pulses",
   "x": "Ort",
   "x′": "Ort der Ladungen (über ihn wird integriert)",
   "y": "Integrationsvariable (Ort)",
   "z": "dritte Koordinate",
   "δ": "Diracsche Deltafunktion",
   "ε_0": "elektrische Feldkonstante",
   "η": "charakteristische Koordinate x + ct",
   "λ": "Verstärkungsfaktor eines Zeitschritts",
   "μ": "Masse pro Länge der Saite",
   "μ_0": "magnetische Feldkonstante",
   "ν": "Courant-Zahl c Δt/h",
   "ξ": "charakteristische Koordinate x − ct",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "φ": "elektrisches Potential",
   "ω": "Kreisfrequenz"
  }
 },
 "phasenuebergaenge": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}p}{\\mathrm{d}T} = \\frac{L}{T\\,\\Delta v}"
    ],
    "grund": true,
    "html": "<p>Sie gibt die Steigung einer Grenzlinie im Phasendiagramm an.\n$L$ ist die latente Wärme, $\\Delta v$ die Volumenänderung beim Übergang. Schrumpft der Stoff beim Schmelzen wie Eis, ist $\\Delta v$ negativ und die Linie neigt sich nach links.</p>",
    "name": "Clausius-Clapeyron-Gleichung",
    "tab": "verstehen",
    "titel": "Clausius-Clapeyron-Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p = p_0\\,\\mathrm{e}^{-L/(RT)}"
    ],
    "grund": true,
    "html": "<p>Der Dampfdruck $p$ steigt mit der Temperatur $T$ sehr schnell an.\n$R$ ist die Gaskonstante, $p_0$ ein fester Vorfaktor des Stoffes.</p>",
    "name": "Dampfdruckkurve",
    "tab": "verstehen",
    "titel": "Dampfdruckkurve"
   },
   {
    "abschnitt": "Phasenübergang im Van-der-Waals-Gas",
    "art": "",
    "aus_text": true,
    "formeln": [
     "F = 2 + K - P",
     "\\ln p = -L/(RT) + C",
     "L = T\\Delta s"
    ],
    "html": "<p>Phasengleichgewicht: $T$, $p$ und $\\mu$ gleich. Phasenregel\n$F = 2 + K - P$. Clausius-Clapeyron:\n$\\mathrm{d}p/\\mathrm{d}T = L/(T\\Delta v)$. Dampfdruck:\n$\\ln p = -L/(RT) + C$. Übergänge erster Ordnung haben latente Wärme\n$L = T\\Delta s$, am kritischen Punkt verschwindet sie.</p>",
    "name": "Phasenübergang im Van-der-Waals-Gas",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Auflagefläche",
   "C": "Integrationskonstante",
   "F": "Zahl der Freiheitsgrade (Gibbssche Phasenregel)",
   "G": "freie Enthalpie",
   "K": "Zahl der Komponenten",
   "L": "molare latente Wärme",
   "N": "Teilchenzahl",
   "P": "Zahl der Phasen",
   "Q": "Wärme",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "S": "Entropie",
   "T": "absolute Temperatur",
   "T_1": "erste Temperatur",
   "T_2": "zweite Temperatur",
   "T_k": "kritische Temperatur",
   "U": "innere Energie",
   "V": "Volumen",
   "b": "Eigenvolumen pro mol",
   "e": "Eulersche Zahl",
   "g": "Fallbeschleunigung",
   "m": "Masse",
   "p": "Druck",
   "p_1": "Druck bei Temperatur T₁",
   "p_2": "Druck bei Temperatur T₂",
   "s": "Entropie pro Teilchen bzw. pro mol",
   "v": "Volumen pro Teilchen bzw. pro mol",
   "v_fl": "Molvolumen der Flüssigkeit",
   "v_g": "Molvolumen des Gases",
   "μ": "chemisches Potential"
  }
 },
 "phononen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n = \\left(n + \\tfrac12\\right)\\hbar\\omega"
    ],
    "grund": true,
    "html": "<p>Eine Schwingung der Kreisfrequenz\n$\\omega$ nimmt Energie nur in Portionen $\\hbar\\omega$ auf. Jede Portion ist ein Phonon,\n$n$ zählt, wie viele gerade vorhanden sind.</p>",
    "name": "Energie einer Gitterschwingung",
    "tab": "verstehen",
    "titel": "Energie einer Gitterschwingung"
   },
   {
    "abschnitt": "Die einatomige Kette",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\omega(k) = 2\\sqrt{\\frac fm}\\,\\left|\\sin\\frac{ka}{2}\\right|, \\qquad \\omega_\\text{max} = 2\\sqrt{\\frac fm}, \\\\ v_g = \\frac{\\mathrm{d}\\omega}{\\mathrm{d}k} = a\\sqrt{\\frac fm}\\,\\cos\\frac{ka}{2} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\omega(k) = 2\\sqrt{\\frac fm}\\,\\left|\\sin\\frac{ka}{2}\\right|, \\qquad \\omega_\\text{max} = 2\\sqrt{\\frac fm}, \\\\ v_g = \\frac{\\mathrm{d}\\omega}{\\mathrm{d}k} = a\\sqrt{\\frac fm}\\,\\cos\\frac{ka}{2} \\end{gathered} $$</p>\n<p>Die Formel für $v_g$ gilt für $0 \\le k \\le \\pi/a$; bei negativem $k$ kehrt sich ihr Vorzeichen um. Die Frequenz wächst nicht beliebig mit $k$, sondern hat am Rand der ersten Brillouin-Zone $k = \\pm\\pi/a$ ihr Maximum.</p>",
    "name": "Dispersion der einatomigen Kette",
    "tab": "vertiefung",
    "titel": "Dispersion der einatomigen Kette"
   },
   {
    "abschnitt": "Die zweiatomige Kette: akustisch und optisch",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\omega^2_{a,o} &= f\\left(\\frac1{m_1} + \\frac1{m_2}\\right) \\\\ &\\quad \\mp f\\sqrt{\\left(\\frac1{m_1} + \\frac1{m_2}\\right)^2 - \\frac{4}{m_1m_2}\\sin^2\\frac{ka}{2}} \\end{aligned}"
    ],
    "html": "<p>$$ \\begin{aligned} \\omega^2_{a,o} &= f\\left(\\frac1{m_1} + \\frac1{m_2}\\right) \\\\ &\\quad \\mp f\\sqrt{\\left(\\frac1{m_1} + \\frac1{m_2}\\right)^2 - \\frac{4}{m_1m_2}\\sin^2\\frac{ka}{2}} \\end{aligned} $$</p>\n<p>Das Minuszeichen gibt den akustischen Zweig $\\omega_a$, das Pluszeichen den optischen Zweig $\\omega_o$.</p>",
    "name": "Dispersion der zweiatomigen Kette",
    "tab": "vertiefung",
    "titel": "Dispersion der zweiatomigen Kette"
   }
  ],
  "symbole": {
   "C_11": "Elastizitätskonstante für Längsdehnung längs einer Würfelkante",
   "E": "Energie",
   "E_n": "Energie des n-ten Zustands eines Oszillators",
   "E′": "Energie nach der Streuung",
   "G": "reziproker Gittervektor",
   "I_AS": "Intensität der Anti-Stokes-Linie",
   "I_S": "Intensität der Stokes-Linie",
   "L": "Länge der Kette",
   "N": "Zahl der Gitterzellen",
   "R": "Abstand der Atome",
   "R_0": "Gleichgewichtsabstand",
   "R_1": "Ort des ersten Kerns",
   "R_2": "Ort des zweiten Kerns",
   "T": "Temperatur",
   "a": "Gitterkonstante (Länge der Zelle)",
   "b": "Abstand benachbarter Atome",
   "c": "Lichtgeschwindigkeit",
   "c_s": "Schallgeschwindigkeit",
   "d": "Abstand der Netzebenen",
   "e": "Eulersche Zahl",
   "f": "Federkonstante zwischen Nachbaratomen",
   "f_1": "Federkonstante zu den nächsten Nachbarn",
   "f_2": "Federkonstante zu den übernächsten Nachbarn",
   "h": "Plancksches Wirkungsquantum",
   "k": "Wellenzahl (Gitterwelle; bei der Streuung: einfallendes Teilchen)",
   "k_B": "Boltzmann-Konstante",
   "k_ph": "Wellenvektor des Phonons",
   "k′": "Wellenvektor (Wellenzahl) nach der Streuung bzw. um 2π/a verschobene Wellenzahl",
   "m": "Atommasse",
   "m_1": "Masse der ersten Atomsorte",
   "m_2": "Masse der zweiten Atomsorte",
   "m_n": "Masse des Neutrons",
   "n": "Besetzungszahl (Zahl der Phononen) bzw. ganze Zahl",
   "q": "Streuvektor",
   "r": "Zahl der Atome in der Basis",
   "s": "Nummer des Atoms bzw. der Zelle",
   "u_0": "Amplitude der Welle (bei zwei Atomsorten: der ersten Sorte)",
   "u_s": "Auslenkung des Atoms s",
   "u_s+1": "Auslenkung des rechten Nachbarn",
   "u_s+2": "Auslenkung des übernächsten Atoms rechts",
   "u_s+N": "Auslenkung des Atoms N Zellen weiter",
   "u_s−1": "Auslenkung des linken Nachbarn",
   "u_s−2": "Auslenkung des übernächsten Atoms links",
   "u′_s": "Auslenkung des Atoms s bei der um 2π/a verschobenen Wellenzahl",
   "v": "Phasengeschwindigkeit",
   "v_0": "Amplitude der zweiten Atomsorte",
   "v_g": "Gruppengeschwindigkeit",
   "v_s": "Auslenkung des zweiten Atoms in Zelle s",
   "v_s−1": "Auslenkung des zweiten Atoms in der Zelle links davon",
   "x": "Abkürzung für den Winkel im Sinus oder Kosinus (ka oder ka/2)",
   "x_s": "Ruhelage des Atoms s",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "λ": "Wellenlänge",
   "λ′": "Wellenlänge nach der Streuung",
   "μ": "reduzierte Masse",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ω": "Kreisfrequenz",
   "ω_a": "Kreisfrequenz des akustischen Zweigs",
   "ω_max": "größte Kreisfrequenz der Kette",
   "ω_o": "Kreisfrequenz des optischen Zweigs",
   "ω_ph": "Kreisfrequenz des Phonons",
   "ω′": "Kreisfrequenz nach der Streuung",
   "ϱ": "Dichte"
  }
 },
 "photoeffekt": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E = h\\nu"
    ],
    "grund": true,
    "html": "<p>Die Energie $E$ eines Photons ist die Plancksche Konstante $h$ mal der Frequenz $\\nu$ des Lichts. Blaues Licht hat eine höhere Frequenz als rotes, seine Photonen tragen also mehr Energie.</p>",
    "name": "Energie eines Photons",
    "tab": "verstehen",
    "titel": "Energie eines Photons"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p = \\frac{h}{\\lambda}"
    ],
    "grund": true,
    "html": "<p>Ein Photon hat keine Masse, aber einen Impuls $p$. Er ist umso größer, je kürzer die Wellenlänge $\\lambda$ ist.</p>",
    "name": "Impuls eines Photons",
    "tab": "verstehen",
    "titel": "Impuls eines Photons"
   },
   {
    "abschnitt": "Einsteins Lichtquanten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E_\\text{kin,max} = h\\nu - W_\\text{A} , \\qquad U_0 = \\frac{h}{e}\\,\\nu - \\frac{W_\\text{A}}{e} , \\\\ \\nu_\\text{g} = \\frac{W_\\text{A}}{h} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} E_\\text{kin,max} = h\\nu - W_\\text{A} , \\qquad U_0 = \\frac{h}{e}\\,\\nu - \\frac{W_\\text{A}}{e} , \\\\ \\nu_\\text{g} = \\frac{W_\\text{A}}{h} . \\end{gathered} $$\n<p>Die Haltespannung ist eine Gerade in $\\nu$ mit der Steigung $h/e$, für alle Metalle gleich. Nur der Achsenabschnitt $-W_\\text{A}/e$ hängt vom Material ab.\nElektronen aus tieferen Zuständen kommen mit weniger Energie heraus, deshalb gilt die Gleichung für die schnellsten.\nDabei ist $U_0$ schon um die Kontaktspannung zwischen Kathode und Anode korrigiert. Ohne diese Korrektur verschiebt sich die gemessene Gerade, ihre Steigung bleibt $h/e$.</p>",
    "name": "Einsteinsche Gleichung des Photoeffekts",
    "tab": "vertiefung",
    "titel": "Einsteinsche Gleichung des Photoeffekts"
   },
   {
    "abschnitt": "Der Compton-Effekt",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Delta\\lambda = \\lambda' - \\lambda = \\lambda_\\text{C}\\,(1-\\cos\\varphi) = 2\\lambda_\\text{C}\\sin^2\\frac{\\varphi}{2} , \\\\ \\lambda_\\text{C} = \\frac{h}{m_ec} = 2{,}426\\,\\mathrm{pm} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Delta\\lambda = \\lambda' - \\lambda = \\lambda_\\text{C}\\,(1-\\cos\\varphi) = 2\\lambda_\\text{C}\\sin^2\\frac{\\varphi}{2} , \\\\ \\lambda_\\text{C} = \\frac{h}{m_ec} = 2{,}426\\,\\mathrm{pm} . \\end{gathered} $$\n<p>Die Verschiebung hängt nur vom Streuwinkel ab, nicht von der Wellenlänge und nicht vom Material. Sie ist bei Rückstreuung ($\\varphi = 180^\\circ$) mit\n$2\\lambda_\\text{C} = 4{,}85\\,\\mathrm{pm}$ am größten.</p>",
    "name": "Compton-Formel",
    "tab": "vertiefung",
    "titel": "Compton-Formel"
   }
  ],
  "symbole": {
   "E": "Energie (mit Strich: des gestreuten Photons)",
   "E_e": "Gesamtenergie des Elektrons nach dem Stoß",
   "E_g": "Bandlücke des Halbleiters",
   "E_kin": "kinetische Energie des ausgelösten Elektrons",
   "E_kin,max": "größte kinetische Energie der ausgelösten Elektronen",
   "F": "Kraft",
   "I": "Photostrom",
   "N": "Anzahl (mit Punkt: Anzahl pro Sekunde)",
   "P": "Lichtleistung",
   "T_e": "kinetische Energie des gestoßenen Elektrons",
   "T_e,max": "größte kinetische Energie des Elektrons (Compton-Kante)",
   "U": "Spannung zwischen Anode und Kathode bzw. Röhrenspannung",
   "U_0": "Haltespannung: Gegenspannung, bei der der Photostrom verschwindet",
   "U_1": "Haltespannung bei der Wellenlänge λ₁",
   "U_2": "Haltespannung bei der Wellenlänge λ₂",
   "U′_0": "Haltespannung bei Licht höherer Frequenz",
   "W_A": "Austrittsarbeit: Mindestenergie, um ein Elektron aus dem Metall zu lösen",
   "Z": "Ordnungszahl des Atoms",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Elementarladung, e = 1,602 · 10⁻¹⁹ C",
   "h": "Plancksches Wirkungsquantum, h = 6,626 · 10⁻³⁴ J s = 4,136 · 10⁻¹⁵ eV s",
   "j": "Stromdichte",
   "k": "Wellenvektor bzw. Wellenzahl, k = 2π/λ",
   "m_e": "Masse des Elektrons",
   "p": "Impuls des Photons (mit Strich: nach der Streuung)",
   "p_e": "Impuls des Elektrons nach dem Stoß",
   "r": "Radius",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "ħ": "reduziertes Wirkungsquantum, ħ = h/2π",
   "δ": "Vervielfachung an einer Dynode (Sekundärelektronen pro Elektron)",
   "ε": "Photonenenergie in Einheiten der Ruheenergie des Elektrons, ε = hν/(m_e c²)",
   "η": "Quantenausbeute: ausgelöste Elektronen pro Photon",
   "λ": "Wellenlänge (mit Strich: des gestreuten Photons)",
   "λ_1": "Wellenlänge der ersten Spektrallinie",
   "λ_2": "Wellenlänge der zweiten Spektrallinie",
   "λ_C": "Compton-Wellenlänge des Elektrons, h/(m_e c) = 2,426 pm",
   "λ_g": "Grenzwellenlänge",
   "λ_min": "kürzeste Wellenlänge im Röntgenspektrum (Grenzwellenlänge)",
   "μ": "Vorsilbe Mikro, ein Millionstel (µm = Mikrometer)",
   "ν": "Frequenz des Lichts (mit Strich: des gestreuten Photons)",
   "ν_1": "Frequenz zur Wellenlänge λ₁",
   "ν_2": "Frequenz zur Wellenlänge λ₂",
   "ν_g": "Grenzfrequenz: kleinste Frequenz, die noch Elektronen auslöst",
   "ν_max": "größte Frequenz im Bremsspektrum",
   "π": "Kreiszahl",
   "φ": "Streuwinkel des Photons",
   "ω": "Kreisfrequenz, ω = 2πν",
   "ϑ": "Winkel des gestoßenen Elektrons zur Einfallsrichtung"
  }
 },
 "picard-lindeloef": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y_{n+1}(t) = y_0 + \\int_{t_0}^{t} f\\bigl(s, y_n(s)\\bigr)\\,\\mathrm ds"
    ],
    "grund": true,
    "html": "<p>Jede Näherung entsteht aus\nder vorigen durch Integrieren. Unter der Lipschitz-Bedingung\nstrebt die Folge gegen die einzige Lösung.</p>",
    "name": "Picard-Iteration",
    "tab": "verstehen",
    "titel": "Picard-Iteration"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|u(t) - v(t)| \\le \\mathrm e^{L\\,(t - t_0)}\\,|u(t_0) - v(t_0)|"
    ],
    "grund": true,
    "html": "<p>Zwei Lösungen entfernen\nsich höchstens exponentiell, mit der Lipschitz-Konstanten $L$ als\nRate.</p>",
    "name": "Stetige Abhängigkeit",
    "tab": "verstehen",
    "titel": "Stetige Abhängigkeit"
   },
   {
    "abschnitt": "Die Integralgleichung",
    "art": "Lemma",
    "aus_text": false,
    "formeln": [
     "u(t) = y_0 + \\int_{t_0}^{t} f\\bigl(s, u(s)\\bigr)\\,\\mathrm ds \\qquad \\text{für alle } t \\in J ."
    ],
    "html": "<p>Eine stetige Funktion $u: J \\to \\mathbb R^d$ auf einem Intervall\n$J \\ni t_0$ mit $(t, u(t)) \\in D$ löst das Anfangswertproblem genau\ndann, wenn\n$$ u(t) = y_0 + \\int_{t_0}^{t} f\\bigl(s, u(s)\\bigr)\\,\\mathrm ds \\qquad \\text{für alle } t \\in J . $$</p>",
    "name": "Die Integralgleichung",
    "tab": "vertiefung",
    "titel": "Lemma"
   },
   {
    "abschnitt": "Existenz: der Satz von Peano",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "T = \\min\\Bigl\\{T_0, \\frac rM\\Bigr\\} ."
    ],
    "html": "<p>Ist $f$ stetig, so hat das Anfangswertproblem mindestens eine\nLösung auf einem Intervall um $t_0$. Genauer: Liegt der Zylinder\n$K = [t_0 - T_0, t_0 + T_0] \\times \\overline{B_r(y_0)}$ in $D$ und\nist $M = \\max_K |f|$, so gibt es eine Lösung auf\n$[t_0 - T, t_0 + T]$ mit\n$$ T = \\min\\Bigl\\{T_0, \\frac rM\\Bigr\\} . $$</p>",
    "name": "Peano",
    "tab": "vertiefung",
    "titel": "Satz (Peano)"
   },
   {
    "abschnitt": "Die Lipschitz-Bedingung",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} |f(t, y_1) - f(t, y_2)| \\le L\\,|y_1 - y_2| \\\\ \\text{für alle } (t, y_1), (t, y_2) \\in D . \\end{gathered}"
    ],
    "html": "<p>$f$ erfüllt eine <strong>globale Lipschitz-Bedingung</strong>\n(bezüglich $y$) auf $D$, wenn es ein $L \\ge 0$ gibt mit\n$$ \\begin{gathered} |f(t, y_1) - f(t, y_2)| \\le L\\,|y_1 - y_2| \\\\ \\text{für alle } (t, y_1), (t, y_2) \\in D . \\end{gathered} $$\n$f$ heißt <strong>lokal Lipschitz</strong>, wenn jeder Punkt von\n$D$ eine Umgebung hat, auf der eine solche Bedingung mit einer\neigenen Konstanten gilt.</p>",
    "name": "Die Lipschitz-Bedingung",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Das Lemma von Gronwall",
    "art": "Lemma",
    "aus_text": false,
    "formeln": [
     "u(t) \\le a + \\int_{t_0}^{t} v(s)\\,u(s)\\,\\mathrm ds \\qquad \\text{für alle } t,",
     "u(t) \\le a \\exp\\Bigl(\\int_{t_0}^{t} v(s)\\,\\mathrm ds\\Bigr) ."
    ],
    "html": "<p>Seien $u, v: [t_0, T] \\to \\mathbb R$ stetig, $v \\ge 0$ und\n$a \\in \\mathbb R$. Gilt\n$$ u(t) \\le a + \\int_{t_0}^{t} v(s)\\,u(s)\\,\\mathrm ds \\qquad \\text{für alle } t, $$\nso folgt\n$$ u(t) \\le a \\exp\\Bigl(\\int_{t_0}^{t} v(s)\\,\\mathrm ds\\Bigr) . $$</p>",
    "name": "Gronwall",
    "tab": "vertiefung",
    "titel": "Lemma (Gronwall)"
   },
   {
    "abschnitt": "Eindeutigkeit und der Satz von Picard-Lindelöf",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $f$ lokal Lipschitz auf $D$ und sind $u_1, u_2: J \\to \\mathbb R^d$\nzwei Lösungen des Anfangswertproblems auf demselben Intervall\n$J \\ni t_0$, so ist $u_1 = u_2$.</p>",
    "name": "Eindeutigkeit",
    "tab": "vertiefung",
    "titel": "Satz (Eindeutigkeit)"
   },
   {
    "abschnitt": "Eindeutigkeit und der Satz von Picard-Lindelöf",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $f$ stetig und lokal Lipschitz auf $D$, so hat das\nAnfangswertproblem für jedes $(t_0, y_0) \\in D$ eine Lösung auf\ndem Intervall aus dem Satz von Peano, und je zwei Lösungen stimmen\nauf ihrem gemeinsamen Intervall überein.</p>",
    "name": "Picard-Lindelöf, lokale Fassung",
    "tab": "vertiefung",
    "titel": "Satz (Picard-Lindelöf, lokale Fassung)"
   },
   {
    "abschnitt": "Eindeutigkeit und der Satz von Picard-Lindelöf",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sei $f: I \\times \\mathbb R^d \\to \\mathbb R^d$ stetig mit einer\nglobalen Lipschitz-Bedingung. Dann hat das Anfangswertproblem für\njedes $t_0 \\in I$ und $y_0 \\in \\mathbb R^d$ genau eine Lösung, und\ndiese ist auf ganz $I$ definiert.</p>",
    "name": "Picard-Lindelöf, globale Fassung",
    "tab": "vertiefung",
    "titel": "Satz (Picard-Lindelöf, globale Fassung)"
   },
   {
    "abschnitt": "Maximale Lösungen und Blow-up",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "D = I \\times \\mathbb R^d"
    ],
    "html": "<p>Sei $D$ offen (bei $D = I \\times \\mathbb R^d$ also auch $I$ offen)\nund $f$ stetig und lokal Lipschitz auf $D$. Dann hat das\nAnfangswertproblem genau eine maximale Lösung\n$u: (t_-, t_+) \\to \\mathbb R^d$, und ihr Graph verlässt für\n$t \\to t_+$ jede kompakte Menge $K \\subseteq D$: Es gibt ein\n$t_K \\lt t_+$ mit $(t, u(t)) \\notin K$ für $t \\gt t_K$. Für\n$t \\to t_-$ gilt dasselbe. Ist $D = I \\times \\mathbb R^d$ und\n$t_+ \\lt \\sup I$, so folgt $|u(t)| \\to \\infty$ für $t \\to t_+$.</p>",
    "name": "Fortsetzungssatz",
    "tab": "vertiefung",
    "titel": "Satz (Fortsetzungssatz)"
   },
   {
    "abschnitt": "Stetige Abhängigkeit",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\|u - v\\|_\\infty \\le \\mathrm e^{L(T - t_0)}\\,|y_0 - y_1| .",
     "\\|u - v\\|_\\infty \\le (T - t_0)\\,\\mathrm e^{L(T - t_0)}\\,\\|f - g\\|_\\infty ."
    ],
    "html": "<p>Sei $f: [t_0, T] \\times \\mathbb R^d \\to \\mathbb R^d$ stetig und\nglobal Lipschitz mit Konstante $L$.</p>\n<ol type=\"a\">\n<li>Lösen $u$ und $v$ die Gleichung $y' = f(t, y)$ mit den\nAnfangswerten $y_0$ und $y_1$, so gilt\n$$ \\|u - v\\|_\\infty \\le \\mathrm e^{L(T - t_0)}\\,|y_0 - y_1| . $$</li>\n<li>Ist $g$ eine zweite rechte Seite mit\n$\\|f - g\\|_\\infty \\lt \\infty$ und lösen $u' = f(t, u)$,\n$v' = g(t, v)$ dasselbe Anfangswertproblem, so gilt\n$$ \\|u - v\\|_\\infty \\le (T - t_0)\\,\\mathrm e^{L(T - t_0)}\\,\\|f - g\\|_\\infty . $$</li>\n</ol>",
    "name": "Stetige Abhängigkeit",
    "tab": "vertiefung",
    "titel": "Satz (stetige Abhängigkeit)"
   }
  ],
  "symbole": {
   "A": "Matrix der linearen Gleichung",
   "B_r": "abgeschlossene Kugel vom Radius r um y₀",
   "B_δ": "Kugel vom Radius δ um y₁",
   "C": "Raum der stetigen Funktionen",
   "D": "offener Definitionsbereich von f in (t, y)",
   "F": "rechte Seite der Gleichung n-ter Ordnung",
   "I": "Zeitintervall, auf dem f erklärt ist",
   "J": "Teilintervall, auf dem eine Lösung lebt",
   "K": "kompakter Zylinder bzw. kompakte Menge in D",
   "L": "Lipschitz-Konstante",
   "M": "Schranke für |f|",
   "P": "Zerlegung (Peano) bzw. Picard-Operator",
   "T": "Endzeit bzw. halbe Länge des Existenzintervalls",
   "T_0": "halbe Länge des Zylinders in der Zeit",
   "V′": "Ableitung des Potentials V nach x",
   "X": "Raum der stetigen Funktionen auf J",
   "a": "Konstante (Gronwall) bzw. Abzweigzeit",
   "b": "Wachstumskoeffizient",
   "e": "Eulersche Zahl",
   "f": "rechte Seite der Differentialgleichung y′ = f(t, y)",
   "f′": "Ableitung der rechten Seite f nach y",
   "g": "zweite rechte Seite zum Vergleich",
   "h′′": "zweite Ableitung der Höhe h nach r",
   "n": "Nummer des Iterationsschritts bzw. Ordnung der Gleichung",
   "r": "Radius des Zylinders im Zustandsraum",
   "s": "Integrationsvariable (Zeit)",
   "t": "Zeit (unabhängige Variable)",
   "t_+": "rechtes Ende des maximalen Existenzintervalls",
   "t_0": "Anfangszeit",
   "t_1": "Zeit eines Punktes in D",
   "t_K": "Zeit, ab der der Graph K verlassen hat",
   "t_−": "linkes Ende des maximalen Existenzintervalls",
   "u": "Lösung bzw. stetige Funktion auf J",
   "u_0": "Startfunktion der Iteration",
   "u_1": "erste Lösung bzw. erste Näherung",
   "u_2": "zweite Lösung bzw. zweite Näherung",
   "u_3": "dritte Picard-Näherung",
   "u_4": "vierte Picard-Näherung",
   "u_P": "Euler-Polygonzug zur Zerlegung P",
   "u_n": "n-te Picard-Näherung",
   "u′": "Ableitung von u nach t",
   "v": "zweite Lösung bzw. Gewichtsfunktion im Gronwall-Lemma",
   "v_2": "zweite Komponente des Zustandsvektors",
   "v_n": "letzte Komponente des Zustandsvektors",
   "v′": "Ableitung von v nach t",
   "w": "zweite stetige Funktion im Operator-Vergleich",
   "y": "gesuchte Funktion bzw. Zustand",
   "y_0": "Anfangswert y(t₀)",
   "y_1": "erster Zustand im Vergleich bzw. zweiter Anfangswert",
   "y_2": "zweiter Zustand im Vergleich",
   "y_a": "Lösung, die bei t = a abzweigt",
   "y_j": "Anfangswert der j-ten Ableitung",
   "y_n": "n-te Picard-Näherung",
   "y′": "Ableitung von y nach t",
   "α": "Gewicht der Norm, α = 1/(L+1)",
   "δ": "kleiner Radius",
   "π": "Kreiszahl",
   "τ": "Zeitpunkt, an dem zwei Lösungen übereinstimmen",
   "φ′": "Ableitung von φ (Hilfsfunktion)"
  }
 },
 "polarisation": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta\\varphi = \\frac{2\\pi}{\\lambda_0}\\,d\\,(n_\\text{e} - n_\\text{o})"
    ],
    "grund": true,
    "html": "<p>Die beiden Strahlen mit den Brechzahlen\n$n_\\text{o}$ und $n_\\text{e}$ laufen verschieden schnell. Nach der Dicke $d$ sind sie um\ndie Phase $\\Delta\\varphi$ gegeneinander verschoben, so ändert ein Kristallplättchen die\nPolarisation.</p>",
    "name": "Phasenunterschied im Kristall",
    "tab": "verstehen",
    "titel": "Phasenunterschied im Kristall"
   },
   {
    "abschnitt": "Jones-Vektoren und Polarisatoren",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I = I_0\\cos^2\\alpha"
    ],
    "html": "<p>$$ I = I_0\\cos^2\\alpha $$\n$\\alpha$ ist der Winkel zwischen Polarisationsrichtung und Durchlassrichtung. Unpolarisiertes Licht\nwird von einem idealen Polarisator auf $I_0/2$ geschwächt, denn der Mittelwert von $\\cos^2\\alpha$ über alle\nRichtungen ist $1/2$.</p>",
    "name": "Gesetz von Malus",
    "tab": "vertiefung",
    "titel": "Gesetz von Malus"
   },
   {
    "abschnitt": "Licht in anisotropen Kristallen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{x^2}{n_x^2} + \\frac{y^2}{n_y^2} + \\frac{z^2}{n_z^2} = 1"
    ],
    "html": "<p>$$ \\frac{x^2}{n_x^2} + \\frac{y^2}{n_y^2} + \\frac{z^2}{n_z^2} = 1 $$\nFür eine Welle mit dem Wellenvektor $\\vec k$ schneidet man das Ellipsoid mit der Ebene durch den\nMittelpunkt senkrecht zu $\\vec k$. Die Schnittellipse hat zwei Halbachsen: Ihre Längen sind die beiden\nmöglichen Brechzahlen, ihre Richtungen die zugehörigen Richtungen von $\\vec D$.</p>",
    "name": "Indexellipsoid",
    "tab": "vertiefung",
    "titel": "Indexellipsoid"
   },
   {
    "abschnitt": "Verzögerungsplatten",
    "art": "",
    "aus_text": true,
    "formeln": [
     "|\\Delta\\varphi| = \\pi/2 + 2\\pi m",
     "d\\,|n_\\text{e} - n_\\text{o}| = \\lambda_0/4",
     "|\\Delta\\varphi| = \\pi + 2\\pi m"
    ],
    "html": "<p><strong>λ/4-Platte:</strong> $|\\Delta\\varphi| = \\pi/2 + 2\\pi m$, bei nullter Ordnung\n$d\\,|n_\\text{e} - n_\\text{o}| = \\lambda_0/4$. Linear unter $45°$ zu den Achsen polarisiertes Licht wird\nzirkular, zirkulares wird linear.<br>\n<strong>λ/2-Platte:</strong> $|\\Delta\\varphi| = \\pi + 2\\pi m$. Linear polarisiertes Licht unter dem\nWinkel $\\varphi$ zur schnellen Achse verlässt die Platte unter $-\\varphi$, die Polarisation wird an der Achse\ngespiegelt und damit um den Winkel $2\\varphi$ gedreht. Zirkulares Licht wechselt den Drehsinn.</p>",
    "name": "Λ/4- und λ/2-Platte",
    "tab": "vertiefung",
    "titel": "λ/4- und λ/2-Platte"
   },
   {
    "abschnitt": "Optische Aktivität",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\alpha = \\frac{\\pi}{\\lambda_0}\\,d\\,(n_\\text{L} - n_\\text{R})"
    ],
    "html": "<p>$$ \\alpha = \\frac{\\pi}{\\lambda_0}\\,d\\,(n_\\text{L} - n_\\text{R}) $$\nBei Lösungen ist der Drehwinkel proportional zur Konzentration $c$ und zur Länge $l$ der Messröhre,\n$\\alpha = [\\alpha]\\,c\\,l$ mit dem spezifischen Drehvermögen $[\\alpha]$.</p>",
    "name": "Drehwinkel der optischen Aktivität",
    "tab": "vertiefung",
    "titel": "Drehwinkel der optischen Aktivität"
   }
  ],
  "symbole": {
   "B": "magnetische Flussdichte",
   "D": "dielektrische Verschiebung",
   "E": "elektrisches Feld",
   "E_0": "Amplitude des elektrischen Feldes",
   "E_0x": "Amplitude der x-Komponente",
   "E_0y": "Amplitude der y-Komponente",
   "E_x": "x-Komponente des elektrischen Feldes",
   "E_y": "y-Komponente des elektrischen Feldes",
   "H": "magnetische Feldstärke",
   "I": "Intensität",
   "I_0": "Intensität vor dem Polarisator",
   "J": "Jones-Vektor",
   "N": "Zahl der Filter",
   "P": "Polarisationsgrad bzw. Matrix eines Polarisators",
   "S": "Poynting-Vektor (Energiefluss)",
   "S_0": "Stokes-Parameter: Gesamtintensität",
   "S_1": "Stokes-Parameter: waagerecht gegen senkrecht",
   "S_2": "Stokes-Parameter: diagonal gegen antidiagonal",
   "S_3": "Stokes-Parameter: rechts- gegen linkszirkular",
   "T": "durchgelassener Anteil der Intensität",
   "W": "Jones-Matrix der Verzögerungsplatte",
   "c": "Konzentration",
   "d": "Dicke der Platte bzw. Länge der Probe",
   "e": "Eulersche Zahl",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Summationsindex",
   "k": "Wellenvektor bzw. Wellenzahl",
   "k_0": "Wellenzahl im Vakuum 2π/λ₀",
   "l": "Länge der Messröhre",
   "m": "ganze Zahl (Ordnung der Platte)",
   "n": "Brechzahl",
   "n_L": "Brechzahl für linkszirkulares Licht",
   "n_R": "Brechzahl für rechtszirkulares Licht",
   "n_e": "außerordentliche Brechzahl",
   "n_o": "ordentliche Brechzahl",
   "n_x": "Brechzahl längs der Hauptachse x",
   "n_y": "Brechzahl längs der Hauptachse y",
   "n_z": "Brechzahl längs der Hauptachse z",
   "t": "Zeit",
   "u": "kleine Hilfsgröße",
   "w": "elektrische Energiedichte",
   "x": "Koordinate quer zum Strahl bzw. Achse des Indexellipsoids",
   "y": "Koordinate quer zum Strahl bzw. Achse des Indexellipsoids",
   "z": "Ausbreitungsrichtung bzw. Hauptachse des Kristalls",
   "α": "Winkel zwischen Polarisation und Durchlassrichtung bzw. Drehwinkel",
   "β": "Brechungswinkel im Kristall",
   "δ": "Phasenunterschied zwischen y- und x-Komponente",
   "ε": "relative Permittivität (im Kristall ein Tensor)",
   "ε_0": "elektrische Feldkonstante",
   "ε_x": "relative Permittivität längs der Hauptachse x",
   "ε_y": "relative Permittivität längs der Hauptachse y",
   "ε_z": "relative Permittivität längs der Hauptachse z",
   "η": "halber Phasenunterschied der beiden zirkularen Anteile",
   "θ": "Winkel zwischen Wellenvektor und optischer Achse",
   "θ_S": "Winkel zwischen Energiefluss und optischer Achse",
   "λ_0": "Wellenlänge im Vakuum",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ": "Winkel zwischen Energiefluss und Wellenvektor (Walk-off)",
   "φ": "Winkel der Polarisationsrichtung zur Plattenachse (Δφ: Phasenverzögerung der Platte)",
   "ω": "Kreisfrequenz"
  }
 },
 "potential-spannung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U(P_1, P_2) = \\varphi(P_1) - \\varphi(P_2)"
    ],
    "grund": true,
    "html": "<p>Die Spannung $U$ zwischen zwei Punkten $P_1$ und $P_2$ ist der Unterschied\nihrer Potentiale $\\varphi$. Wo der Nullpunkt liegt, spielt dafür keine Rolle.</p>",
    "name": "Spannung",
    "tab": "verstehen",
    "titel": "Spannung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{E} = -\\vec{\\nabla}\\varphi"
    ],
    "grund": true,
    "html": "<p>Das Feld $\\vec{E}$ ist das Gefälle des Potentials: Es zeigt in\ndie Richtung, in der $\\varphi$ am steilsten abfällt, und ist dort stark, wo sich das Potential schnell ändert.</p>",
    "name": "Feld aus dem Potential",
    "tab": "verstehen",
    "titel": "Feld aus dem Potential"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta E_\\text{kin} = qU"
    ],
    "grund": true,
    "html": "<p>Eine Ladung $q$, die die Spannung $U$ durchläuft, gewinnt\nso viel Bewegungsenergie $E_\\text{kin}$. Für ein Elektron und $1\\,\\mathrm{V}$ ist das genau $1\\,\\mathrm{eV}$.</p>",
    "name": "Energiegewinn in der Spannung",
    "tab": "verstehen",
    "titel": "Energiegewinn in der Spannung"
   },
   {
    "abschnitt": "Beispiel Kugeln",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\varphi(P_2) - \\varphi(P_1) = -\\int \\vec{E}\\cdot\\mathrm{d}\\vec{s}",
     "\\varphi = Q/(4\\pi\\varepsilon_0 r)",
     "\\vec{\\nabla}\\times\\vec{E} = 0"
    ],
    "html": "<p>$\\varphi(P_2) - \\varphi(P_1) = -\\int \\vec{E}\\cdot\\mathrm{d}\\vec{s}$, $\\vec{E} = -\\vec{\\nabla}\\varphi$.\nPunktladung: $\\varphi = Q/(4\\pi\\varepsilon_0 r)$. Potentiale addieren sich\nskalar. Eine Ladung gewinnt beim Durchlaufen der Spannung $U$ die\nEnergie $qU$. An Flächenladungen springt das Feld, das Potential\nbleibt dort stetig. Wegunabhängigkeit gilt wegen $\\vec{\\nabla}\\times\\vec{E} = 0$.</p>",
    "name": "Beispiel Kugeln",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Konstante des Potentials bzw. (als dA) Flächenelement",
   "C": "geschlossener Weg",
   "E": "elektrische Feldstärke",
   "E_kin": "kinetische Energie",
   "E_pot": "potentielle Energie",
   "F": "Kraft bzw. aufgespannte Fläche (Satz von Stokes)",
   "P": "Punkt im Raum",
   "P_1": "Anfangspunkt",
   "P_2": "Endpunkt",
   "Q": "Ladung der Quelle",
   "Q_i": "Ladung Nummer i",
   "R": "Radius bzw. (als Vektor) Ort des Aufpunkts",
   "U": "Spannung",
   "W": "Arbeit bzw. Energie",
   "a": "Abstand von Q₁ (Beispiel 2)",
   "c": "Lichtgeschwindigkeit, 3,00·10⁸ m/s",
   "d": "Abstand",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "i": "Nummer der Ladung",
   "m": "Masse",
   "q": "Probeladung",
   "r": "Abstand bzw. (als Vektor) Ort des Ladungselements",
   "r_i": "Ort der Ladung Nummer i",
   "r̂": "Einheitsvektor in Richtung von r⃗ (radial nach außen)",
   "r′": "Abstand, über den integriert wird (von unendlich bis r)",
   "s": "Weg bzw. Seitenlänge",
   "v": "Geschwindigkeit",
   "x": "Ortskoordinate",
   "y": "Ortskoordinate",
   "z": "Abstand auf der Achse",
   "Δ": "Laplace-Operator",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ": "Raumladungsdichte",
   "φ": "elektrostatisches Potential",
   "∇": "Nabla-Operator"
  }
 },
 "potentiale": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F = U - TS"
    ],
    "grund": true,
    "html": "<p>Die innere Energie $U$ minus der Wert der Unordnung $TS$.\nBei festem Volumen und fester Temperatur sucht ein System ihr Minimum.</p>",
    "name": "Freie Energie",
    "tab": "verstehen",
    "titel": "Freie Energie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta G = \\Delta H - T\\Delta S"
    ],
    "grund": true,
    "html": "<p>Sie wägt die Änderung der Enthalpie $H$ (Energie samt Arbeit gegen\nden Luftdruck) gegen den Gewinn an Entropie ab. Ist $\\Delta G$ negativ, läuft der Vorgang von selbst ab.</p>",
    "name": "Änderung der freien Enthalpie",
    "tab": "verstehen",
    "titel": "Änderung der freien Enthalpie"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V"
    ],
    "grund": true,
    "html": "<p>Wie stark die Entropie mit dem Volumen wächst (bei fester\nTemperatur), ist genauso groß wie die Zunahme des Drucks mit der Temperatur (bei festem Volumen).</p>",
    "name": "Eine Maxwell-Relation",
    "tab": "verstehen",
    "titel": "Eine Maxwell-Relation"
   },
   {
    "abschnitt": "Anwendungen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\mathrm{d}U = T\\,\\mathrm{d}S - p\\,\\mathrm{d}V"
    ],
    "html": "<p>$\\mathrm{d}U = T\\,\\mathrm{d}S - p\\,\\mathrm{d}V$. Legendre-Transformation\nersetzt eine Variable durch ihre konjugierte Größe:\n$H(S,p)$, $F(T,V)$, $G(T,p)$. Bei konstantem $T$ und $p$ ist $G$ im\nGleichgewicht minimal, $\\Delta G = \\Delta H - T\\Delta S$. Die vier\nMaxwell-Relationen folgen aus der Vertauschbarkeit der zweiten\nAbleitungen.</p>",
    "name": "Anwendungen",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "C_p": "Wärmekapazität bei konstantem Druck",
   "F": "freie Energie (Helmholtz)",
   "G": "freie Enthalpie (Gibbs-Energie)",
   "H": "Enthalpie",
   "Q": "Wärme",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "S": "Entropie",
   "T": "absolute Temperatur",
   "T_b": "Siedetemperatur",
   "T_m": "Schmelztemperatur",
   "U": "innere Energie",
   "V": "Volumen",
   "V_1": "Anfangsvolumen",
   "V_2": "Endvolumen",
   "V_m": "Molvolumen V/n",
   "V_m1": "Molvolumen am Anfang",
   "V_m2": "Molvolumen am Ende",
   "W": "Arbeit",
   "a": "Binnendruck-Konstante des van-der-Waals-Gases",
   "a_S": "Strahlungskonstante 4σ/c",
   "b": "Eigenvolumen-Konstante des van-der-Waals-Gases",
   "c": "Lichtgeschwindigkeit",
   "f": "Funktion von x; mit Stern: f* ist ihre Legendre-Transformierte, eine Funktion von u",
   "f′": "Ableitung von f (Funktion von x)",
   "n": "Stoffmenge",
   "p": "Druck",
   "p_1": "Anfangsdruck",
   "p_2": "Enddruck",
   "u": "Steigung f'(x), neue Variable",
   "w": "Steigung der zweiten Transformation",
   "x": "unabhängige Variable",
   "y": "Funktionswert",
   "α": "Ausdehnungskoeffizient",
   "δ": "kleine Menge einer Prozessgröße",
   "κ": "isotherme Kompressibilität",
   "σ": "Stefan-Boltzmann-Konstante",
   "ϵ": "Energiedichte U/V"
  }
 },
 "potentialtopf": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n = \\frac{h^2}{8mL^2}\\,n^2"
    ],
    "grund": true,
    "html": "<p>Ein Teilchen der Masse $m$ in einem Kasten der\nBreite $L$ kann nur diese Energien haben, $n = 1, 2, 3, \\dots$ zählt die Stufen. Je\nenger der Kasten, desto größer die Energien.</p>",
    "name": "Energien im Kasten",
    "tab": "verstehen",
    "titel": "Energien im Kasten"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "T \\approx \\frac{16E(V_0 - E)}{V_0^2}\\,\\mathrm{e}^{-2\\kappa a}"
    ],
    "grund": true,
    "html": "<p>Mit dieser Wahrscheinlichkeit $T$ kommt ein\nTeilchen der Energie $E$ durch eine Wand der Höhe $V_0$ und Dicke $a$. Den Ausschlag gibt\ndie Exponentialfunktion: Etwas dickere Wände lassen viel weniger durch.</p>",
    "name": "Tunnelwahrscheinlichkeit",
    "tab": "verstehen",
    "titel": "Tunnelwahrscheinlichkeit"
   },
   {
    "abschnitt": "Der unendlich tiefe Kasten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E_n = \\frac{\\pi^2\\hbar^2}{2mL^2}\\,n^2 = \\frac{h^2}{8mL^2}\\,n^2 , \\\\ \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\,\\sin\\!\\left(\\frac{n\\pi x}{L}\\right) , \\qquad n = 1, 2, 3, \\dots \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} E_n = \\frac{\\pi^2\\hbar^2}{2mL^2}\\,n^2 = \\frac{h^2}{8mL^2}\\,n^2 , \\\\ \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\,\\sin\\!\\left(\\frac{n\\pi x}{L}\\right) , \\qquad n = 1, 2, 3, \\dots \\end{gathered} $$",
    "name": "Teilchen im Kasten",
    "tab": "vertiefung",
    "titel": "Teilchen im Kasten"
   },
   {
    "abschnitt": "Der endlich tiefe Topf",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\tan z = \\frac{\\sqrt{z_0^2 - z^2}}{z} \\;\\; \\text{(gerade)} , \\\\ -\\cot z = \\frac{\\sqrt{z_0^2 - z^2}}{z} \\;\\; \\text{(ungerade)} , \\\\ E = \\frac{2\\hbar^2 z^2}{mL^2} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\tan z = \\frac{\\sqrt{z_0^2 - z^2}}{z} \\;\\; \\text{(gerade)} , \\\\ -\\cot z = \\frac{\\sqrt{z_0^2 - z^2}}{z} \\;\\; \\text{(ungerade)} , \\\\ E = \\frac{2\\hbar^2 z^2}{mL^2} . \\end{gathered} $$\n<p>Die Zahl der gebundenen Zustände ist $2z_0/\\pi$, aufgerundet. Es gibt immer mindestens einen.</p>",
    "name": "Bestimmungsgleichungen des endlichen Topfes",
    "tab": "vertiefung",
    "titel": "Bestimmungsgleichungen des endlichen Topfes"
   },
   {
    "abschnitt": "Die Barriere und der Tunneleffekt",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\begin{aligned} T &= \\left[1 + \\frac{V_0^2\\,\\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1} \\\\ &\\;\\approx\\; \\frac{16E(V_0 - E)}{V_0^2}\\,\\mathrm{e}^{-2\\kappa a} \\end{aligned} \\\\ (\\kappa a \\gg 1) , \\qquad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\begin{aligned} T &= \\left[1 + \\frac{V_0^2\\,\\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1} \\\\ &\\;\\approx\\; \\frac{16E(V_0 - E)}{V_0^2}\\,\\mathrm{e}^{-2\\kappa a} \\end{aligned} \\\\ (\\kappa a \\gg 1) , \\qquad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} . \\end{gathered} $$",
    "name": "Tunnelwahrscheinlichkeit",
    "tab": "vertiefung",
    "titel": "Tunnelwahrscheinlichkeit"
   }
  ],
  "symbole": {
   "A": "Amplitude bzw. Normierungskonstante",
   "B": "Amplitude der zweiten Teillösung",
   "C": "Amplitude der Lösung im Außenbereich bzw. der abklingenden Lösung",
   "D": "Amplitude der anwachsenden Lösung in der Barriere",
   "E": "Energie des Teilchens",
   "E_1": "Grundzustandsenergie im Kasten bzw. Topf",
   "E_g": "Bandlücke des Halbleiters",
   "E_n": "Energie des n-ten Zustands",
   "E_α": "Energie des α-Teilchens",
   "E_γ": "Energie des Photons",
   "L": "Breite des Kastens bzw. Topfes",
   "P": "Wahrscheinlichkeit",
   "R": "Reflexionswahrscheinlichkeit",
   "T": "Transmissions- bzw. Tunnelwahrscheinlichkeit; in k_B T Temperatur",
   "T_1/2": "Halbwertszeit",
   "V": "potentielle Energie (Potential)",
   "V_0": "Höhe der Stufe, der Barriere bzw. Tiefe des Topfes",
   "W": "Austrittsarbeit",
   "X": "Faktor des Trennungsansatzes, der nur von x abhängt",
   "Y": "Faktor des Trennungsansatzes, der nur von y abhängt",
   "Z": "Ordnungszahl des Tochterkerns; in Z(z) Faktor des Trennungsansatzes",
   "a": "Breite der Barriere bzw. Kantenlänge des Würfels",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "c_n": "Entwicklungskoeffizient zur Eigenfunktion ψ_n",
   "d": "Abstand zwischen Spitze und Probe",
   "e": "Eulersche Zahl bzw. (in e²) Elementarladung",
   "g": "Stärke des Deltapotentials",
   "h": "Plancksche Konstante",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Wahrscheinlichkeitsstromdichte",
   "k": "Wellenzahl: k = √(2mE)/ħ, wo V = 0 ist; mit Strich k′ = √(2m(E − V₀))/ħ, wo V = V₀ ist",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse des Teilchens",
   "m_e": "Masse des Elektrons",
   "m_p": "Masse des Protons",
   "n": "Quantenzahl, Nummer des Zustands",
   "n_x": "Quantenzahl in x-Richtung",
   "n_y": "Quantenzahl in y-Richtung",
   "n_z": "Quantenzahl in z-Richtung",
   "p": "Impuls",
   "r": "Amplitude der reflektierten Welle bzw. Abstand vom Kernmittelpunkt",
   "t": "Amplitude der durchgelassenen Welle",
   "u": "Hilfsvariable der Integration",
   "x": "Ort (Koordinate)",
   "x′": "Ort, über den integriert wird",
   "y": "zweite Ortskoordinate",
   "z": "dimensionslose Wellenzahl z = kL/2 im Topf bzw. dritte Ortskoordinate",
   "z_0": "Stärke des Topfes, z₀ = (L/2)√(2mV₀)/ħ",
   "ħ": "reduzierte Plancksche Konstante h/(2π)",
   "δ": "Diracsche Deltafunktion",
   "δ_nn′": "Kronecker-Delta: 1 für n = n′, sonst 0",
   "ε_0": "elektrische Feldkonstante",
   "κ": "Abklingkonstante im verbotenen Bereich, κ = √(2m(V₀ − E))/ħ",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ψ": "Wellenfunktion",
   "ψ_n": "Wellenfunktion des n-ten Zustands",
   "ψ′": "Ableitung von ψ (Wellenfunktion)",
   "ψ′′": "zweite Ableitung von ψ (Wellenfunktion)",
   "ϕ": "beliebige Funktion auf dem Intervall, die nach Eigenfunktionen entwickelt wird"
  }
 },
 "quanten-oszillator": {
  "kaesten": [
   {
    "abschnitt": "Warum merkt man beim Pendel nichts davon?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ein Teilchen in einer parabelförmigen Mulde hat Energien, die in gleich großen Stufen von $\\hbar\\omega$ aufsteigen. Die kleinste Energie ist ein halbes Quant und nicht\nnull: Der Oszillator ruht nie. Je höher das Niveau, desto mehr ähnelt die Quantenverteilung der klassischen.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Leiteroperatoren und Spektrum",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E_n = \\hbar\\omega\\left(n + \\tfrac12\\right) , \\qquad \\hat a^\\dagger|n\\rangle = \\sqrt{n+1}\\,|n+1\\rangle , \\\\ \\hat a|n\\rangle = \\sqrt n\\,|n-1\\rangle , \\qquad |n\\rangle = \\frac{(\\hat a^\\dagger)^n}{\\sqrt{n!}}\\,|0\\rangle , \\\\ n = 0, 1, 2, \\dots \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} E_n = \\hbar\\omega\\left(n + \\tfrac12\\right) , \\qquad \\hat a^\\dagger|n\\rangle = \\sqrt{n+1}\\,|n+1\\rangle , \\\\ \\hat a|n\\rangle = \\sqrt n\\,|n-1\\rangle , \\qquad |n\\rangle = \\frac{(\\hat a^\\dagger)^n}{\\sqrt{n!}}\\,|0\\rangle , \\\\ n = 0, 1, 2, \\dots \\end{gathered} $$",
    "name": "Spektrum des harmonischen Oszillators",
    "tab": "vertiefung",
    "titel": "Spektrum des harmonischen Oszillators"
   },
   {
    "abschnitt": "Die Eigenfunktionen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\varphi_n(y) = \\frac{1}{\\sqrt{2^n\\,n!\\,\\sqrt\\pi}}\\;H_n(y)\\,\\mathrm{e}^{-y^2/2} , \\qquad y = \\frac{x}{b} , \\\\ H_0 = 1 , \\quad H_1 = 2y , \\quad H_2 = 4y^2 - 2 , \\\\ H_3 = 8y^3 - 12y . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\varphi_n(y) = \\frac{1}{\\sqrt{2^n\\,n!\\,\\sqrt\\pi}}\\;H_n(y)\\,\\mathrm{e}^{-y^2/2} , \\qquad y = \\frac{x}{b} , \\\\ H_0 = 1 , \\quad H_1 = 2y , \\quad H_2 = 4y^2 - 2 , \\\\ H_3 = 8y^3 - 12y . \\end{gathered} $$",
    "name": "Eigenfunktionen",
    "tab": "vertiefung",
    "titel": "Eigenfunktionen"
   }
  ],
  "symbole": {
   "D": "Federkonstante",
   "E": "Energie",
   "E_0": "Nullpunktsenergie, Energie des Grundzustands",
   "E_n": "Energie des n-ten Zustands",
   "F": "Rückstellkraft",
   "H": "Hamiltonoperator (Energieoperator)",
   "H_0": "Hermite-Polynom 0. Grades",
   "H_1": "Hermite-Polynom 1. Grades",
   "H_2": "Hermite-Polynom 2. Grades",
   "H_3": "Hermite-Polynom 3. Grades",
   "H_n": "Hermite-Polynom n-ten Grades",
   "H_n+1": "Hermite-Polynom vom Grad n + 1",
   "H_n−1": "Hermite-Polynom vom Grad n − 1",
   "H′_n": "Ableitung von H_n (Hermite-Polynom n-ten Grades)",
   "H′′_n": "zweite Ableitung von H_n (Hermite-Polynom n-ten Grades)",
   "N": "Besetzungszahloperator bzw. Gesamtquantenzahl im 3D-Oszillator",
   "P": "dimensionsloser Impulsoperator bzw. Wahrscheinlichkeit",
   "P_n": "Wahrscheinlichkeit, n Quanten zu finden",
   "Q": "dimensionsloser Ortsoperator",
   "T": "Schwingungsdauer, Temperatur bzw. kinetische Energie",
   "V": "potentielle Energie (Potential)",
   "Z": "Zustandssumme",
   "a": "Absteigeoperator; mit Kreuz (a†) Aufsteigeoperator",
   "b": "Oszillatorlänge, b = √(ħ/(mω))",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "c_0": "Entwicklungskoeffizient zum Zustand |0⟩",
   "c_1": "Entwicklungskoeffizient zum Zustand |1⟩",
   "c_n": "Entwicklungskoeffizient des Zustands nach den |n⟩",
   "e": "Eulersche Zahl",
   "h": "Plancksche Konstante",
   "i": "imaginäre Einheit, i² = −1",
   "k": "Federkonstante",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse des Teilchens",
   "m_e": "Masse des Elektrons",
   "n": "Quantenzahl, Nummer des Zustands; mit Querstrich (n̄) mittlere Quantenzahl",
   "n_r": "Radialquantenzahl",
   "n_x": "Quantenzahl in x-Richtung",
   "n_y": "Quantenzahl in y-Richtung",
   "n_z": "Quantenzahl in z-Richtung",
   "p": "Impuls",
   "q": "Hilfsgröße q = e^(−x) in der geometrischen Reihe",
   "t": "Zeit",
   "u": "atomare Masseneinheit bzw. Hilfsfunktion im Potenzreihenansatz",
   "u′": "Ableitung von u (Hilfsfunktion im Potenzreihenansatz)",
   "u′′": "zweite Ableitung von u (Hilfsfunktion im Potenzreihenansatz)",
   "w": "klassische Aufenthaltswahrscheinlichkeit",
   "x": "Ort (Auslenkung aus der Ruhelage) bzw. Abkürzung ħω/(k_B T)",
   "x_0": "Amplitude der Schwingung bzw. klassischer Umkehrpunkt",
   "y": "dimensionsloser Ort, y = x/b",
   "z": "dritte Ortskoordinate",
   "ħ": "reduzierte Plancksche Konstante h/(2π)",
   "α": "komplexer Eigenwert des Absteigeoperators (kohärenter Zustand)",
   "λ": "Wellenlänge",
   "μ": "reduzierte Masse des Moleküls",
   "ν": "Frequenz bzw. Wellenzahl",
   "π": "Kreiszahl",
   "ρ": "Dichteoperator des thermischen Zustands",
   "φ": "Eigenfunktion (Ansatz in der Potenzreihe)",
   "φ_0": "Eigenfunktion des Grundzustands",
   "φ_4": "Eigenfunktion des Zustands n = 4",
   "φ_n": "Eigenfunktion des n-ten Zustands",
   "φ_nx": "Eigenfunktion in x-Richtung",
   "φ_ny": "Eigenfunktion in y-Richtung",
   "φ_nz": "Eigenfunktion in z-Richtung",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz des Oszillators",
   "ω_x": "Kreisfrequenz in x-Richtung",
   "ω_y": "Kreisfrequenz in y-Richtung",
   "ω_z": "Kreisfrequenz in z-Richtung",
   "ϵ": "dimensionslose Energie ε = E/(ħω)",
   "◌̂": "als Operator"
  }
 },
 "quantenstatistik": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\langle n \\rangle = \\frac{1}{\\mathrm{e}^{\\beta(\\varepsilon - \\mu)} \\mp 1}"
    ],
    "grund": true,
    "html": "<p>Sie gibt an, wie viele Teilchen im Mittel einen Zustand mit der\nEnergie $\\varepsilon$ besetzen. Das Minus gilt für Bosonen, das Plus für Fermionen. $\\mu$ ist das chemische Potential, $\\beta$ steht für $1/(k_\\mathrm{B}T)$.</p>",
    "name": "Bose-Einstein- und Fermi-Dirac-Verteilung",
    "tab": "verstehen",
    "titel": "Bose-Einstein- und Fermi-Dirac-Verteilung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\varepsilon_F = \\frac{\\hbar^2}{2m}\\left(3\\pi^2 n\\right)^{2/3}"
    ],
    "grund": true,
    "html": "<p>Bis zu dieser Energie ist der Elektronensee aufgefüllt. Sie wächst mit\nder Teilchendichte $n$ und ist umso größer, je leichter die Teilchen (Masse $m$) sind.</p>",
    "name": "Fermi-Energie",
    "tab": "verstehen",
    "titel": "Fermi-Energie"
   },
   {
    "abschnitt": "Das Photonengas",
    "art": "",
    "aus_text": true,
    "formeln": [
     "p_F = \\frac25 n\\varepsilon_F",
     "c_V \\propto T",
     "T_c \\propto n^{2/3}/m",
     "n_0/n = 1 - (T/T_c)^{3/2}",
     "\\omega_\\text{max} = 2{,}821\\,k_\\mathrm{B}T/\\hbar",
     "j = \\sigma T^4"
    ],
    "html": "<p>$\\langle n \\rangle = 1/(\\mathrm{e}^{\\beta(\\varepsilon - \\mu)} \\mp 1)$ für Bosonen bzw. Fermionen.\nFermi-Gas: $\\varepsilon_F = \\frac{\\hbar^2}{2m}(3\\pi^2n)^{2/3}$,\n$p_F = \\frac25 n\\varepsilon_F$, $c_V \\propto T$. Bose-Gas:\n$T_c \\propto n^{2/3}/m$, $n_0/n = 1 - (T/T_c)^{3/2}$. Photonen:\n$\\mu = 0$, Planck, $\\omega_\\text{max} = 2{,}821\\,k_\\mathrm{B}T/\\hbar$,\n$j = \\sigma T^4$.</p>",
    "name": "Das Photonengas",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "C_m,el": "elektronischer Beitrag zur molaren Wärmekapazität",
   "E": "Energie der Photonen im Frequenzintervall",
   "N": "Teilchenzahl",
   "N_A": "Avogadro-Konstante, 6,022·10²³ pro mol",
   "P": "Strahlungsleistung der Sonne",
   "R": "universelle Gaskonstante bzw. Sonnenradius (Beispiel 3)",
   "S": "Spin",
   "T": "absolute Temperatur",
   "T_F": "Fermi-Temperatur",
   "T_c": "kritische Temperatur der Bose-Einstein-Kondensation",
   "U": "innere Energie",
   "V": "Volumen",
   "Z_GK": "großkanonische Zustandssumme",
   "a": "Strahlungskonstante der Energiedichte",
   "c": "Lichtgeschwindigkeit",
   "c_V": "Wärmekapazität pro Volumen (bei konstantem Volumen)",
   "e": "Eulersche Zahl",
   "f": "Fermi-Integral",
   "g": "Bose-Integral",
   "j": "Energiestromdichte",
   "k": "Wellenzahl",
   "k_B": "Boltzmann-Konstante",
   "k_F": "Fermi-Wellenzahl",
   "m": "Teilchenmasse",
   "n": "Teilchendichte bzw. Besetzungszahl",
   "n_0": "Teilchendichte im Kondensat",
   "n_k": "Besetzungszahl des Einteilchenzustands k",
   "p": "Druck",
   "s": "Statistikparameter (1: Bosonen, −1: Fermionen) bzw. Entropiedichte",
   "u": "Energiedichte U/V",
   "v": "Geschwindigkeit",
   "x": "dimensionslose Variable",
   "z": "Fugazität e^(βμ)",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "β": "inverse Temperatur 1/(k_B T)",
   "ε": "Einteilchenenergie",
   "ε_F": "Fermi-Energie",
   "ε_k": "Energie des Einteilchenzustands k",
   "ζ": "Riemannsche Zetafunktion",
   "λ": "thermische Wellenlänge bzw. Wellenlänge des Lichts (Beispiel 3)",
   "μ": "chemisches Potential",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "σ": "Stefan-Boltzmann-Konstante",
   "ω": "Kreisfrequenz"
  }
 },
 "radioaktiver-zerfall": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "{}^{A}_{Z}\\mathrm{X} \\;\\to\\; {}^{A-4}_{Z-2}\\mathrm{Y} + {}^{4}_{2}\\mathrm{He}"
    ],
    "grund": true,
    "html": "<p>Der Kern verliert zwei Protonen und zwei Neutronen; aus Uran wird Thorium.</p>",
    "name": "Alphazerfall",
    "tab": "verstehen",
    "titel": "Alphazerfall"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "n \\;\\to\\; p + \\mathrm{e}^- + \\bar\\nu_e"
    ],
    "grund": true,
    "html": "<p>Im Kern wird ein Neutron zum Proton. Elektron und Antineutrino fliegen davon.</p>",
    "name": "Betazerfall",
    "tab": "verstehen",
    "titel": "Betazerfall"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = \\left(m_\\text{vorher} - m_\\text{nachher}\\right)c^2"
    ],
    "grund": true,
    "html": "<p>Die frei werdende Energie ist die verschwundene Masse mal $c^2$. Ein Zerfall ist nur möglich, wenn\n$Q$ positiv ist.</p>",
    "name": "Q-Wert",
    "tab": "verstehen",
    "titel": "Q-Wert"
   },
   {
    "abschnitt": "Zerfallsgesetz und Aktivität",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} N(t) = N_0\\,\\mathrm{e}^{-\\lambda t}, \\qquad A = \\lambda N, \\qquad \\tau = \\frac{1}{\\lambda}, \\\\ t_{1/2} = \\frac{\\ln 2}{\\lambda} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} N(t) = N_0\\,\\mathrm{e}^{-\\lambda t}, \\qquad A = \\lambda N, \\qquad \\tau = \\frac{1}{\\lambda}, \\\\ t_{1/2} = \\frac{\\ln 2}{\\lambda} \\end{gathered} $$",
    "name": "Zerfallsgesetz",
    "tab": "vertiefung",
    "titel": "Zerfallsgesetz"
   },
   {
    "abschnitt": "Seltene Zerfallsarten",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} Q_\\alpha = B(\\mathrm{Y}) - B(\\mathrm{X}) + 28{,}3\\,\\mathrm{MeV}, \\\\ \\lambda_\\alpha = P_\\alpha\\,f\\,\\mathrm{e}^{-G}, \\qquad \\log_{10} t_{1/2} = a\\,\\frac{Z}{\\sqrt{Q_\\alpha}} + b_Z \\end{gathered}",
     "\\begin{gathered} Q_{\\beta^-} = \\big[m_A(Z) - m_A(Z+1)\\big]c^2, \\\\ Q_{\\beta^+} = \\big[m_A(Z) - m_A(Z-1)\\big]c^2 - 2m_ec^2 \\end{gathered}",
     "\\begin{gathered} \\Gamma = \\frac{\\hbar}{\\tau}, \\qquad |J_i - J_f| \\le L \\le J_i + J_f, \\\\ \\lambda_\\gamma \\propto E_\\gamma^{2L+1} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} Q_\\alpha = B(\\mathrm{Y}) - B(\\mathrm{X}) + 28{,}3\\,\\mathrm{MeV}, \\\\ \\lambda_\\alpha = P_\\alpha\\,f\\,\\mathrm{e}^{-G}, \\qquad \\log_{10} t_{1/2} = a\\,\\frac{Z}{\\sqrt{Q_\\alpha}} + b_Z \\end{gathered} $$\n$$ \\begin{gathered} Q_{\\beta^-} = \\big[m_A(Z) - m_A(Z+1)\\big]c^2, \\\\ Q_{\\beta^+} = \\big[m_A(Z) - m_A(Z-1)\\big]c^2 - 2m_ec^2 \\end{gathered} $$\n$$ \\begin{gathered} \\Gamma = \\frac{\\hbar}{\\tau}, \\qquad |J_i - J_f| \\le L \\le J_i + J_f, \\\\ \\lambda_\\gamma \\propto E_\\gamma^{2L+1} \\end{gathered} $$",
    "name": "Die drei Zerfallsarten",
    "tab": "vertiefung",
    "titel": "die drei Zerfallsarten"
   }
  ],
  "symbole": {
   "A": "Aktivität (Zerfälle pro Sekunde); bei Kernen: Massenzahl",
   "A_0": "Aktivität zur Zeit null",
   "A_A": "Aktivität der Mutter A",
   "A_B": "Aktivität der Tochter B",
   "A_Y": "Massenzahl des Tochterkerns",
   "B": "Bindungsenergie; beim Gammazerfall: reduzierte Übergangsstärke",
   "B_e": "Bindungsenergie des Hüllenelektrons",
   "D": "Zahl der Tochterkerne",
   "E": "Energie",
   "E_0": "Endpunktenergie des Betaspektrums; bei Breit-Wigner: Mittenenergie des Zustands",
   "E_R": "Rückstoßenergie",
   "E_e": "Energie des Elektrons",
   "E_α": "kinetische Energie des Alphateilchens",
   "E_γ": "Energie des Gammaquants",
   "F": "Fermi-Funktion (Coulomb-Korrektur)",
   "G": "Gamow-Faktor (Exponent der Tunnelwahrscheinlichkeit)",
   "J": "Kernspin (Gesamtdrehimpuls-Quantenzahl)",
   "K": "Kurie-Größe",
   "L": "Multipolordnung (vom Photon fortgetragener Drehimpuls)",
   "M": "Masse; M_fi: Übergangsmatrixelement",
   "N": "Zahl der vorhandenen Kerne",
   "N_0": "Zahl der Kerne zur Zeit null",
   "N_A": "Zahl der Mutterkerne",
   "N_B": "Zahl der Tochterkerne",
   "P": "Wahrscheinlichkeit; beim Alphazerfall: Bildungswahrscheinlichkeit; bei der Datierung: Zahl der Mutterkerne",
   "P_α": "Wahrscheinlichkeit, dass sich im Kern ein Alphateilchen bildet",
   "Q": "Q-Wert: beim Zerfall frei werdende Energie",
   "Q_α": "Q-Wert des Alphazerfalls",
   "R": "Kernradius (Berührabstand von Alphateilchen und Tochterkern)",
   "T": "Transmissions- bzw. Tunnelwahrscheinlichkeit",
   "T_e": "kinetische Energie des Elektrons",
   "T_i": "kinetische Energie des Zerfallsprodukts i",
   "V_C": "Coulomb-Energie",
   "W": "W-Boson (Austauschteilchen der schwachen Wechselwirkung)",
   "Z": "Ordnungszahl (Zahl der Protonen)",
   "Z′": "Ordnungszahl des Tochterkerns",
   "a": "spezifische Aktivität (pro Gramm Kohlenstoff); in der Geiger-Nuttall-Regel: Steigung",
   "a_0": "spezifische Aktivität eines lebenden Organismus",
   "b": "äußerer Umkehrpunkt (Ende des Coulomb-Walls); b_i und in Aufgabe 6 b: Verzweigungsverhältnis",
   "b_Z": "Achsenabschnitt der Geiger-Nuttall-Geraden (hängt von Z ab)",
   "b_i": "Verzweigungsverhältnis des Kanals i",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung; in Reaktionen Elektron (e⁻) bzw. Positron (e⁺); als Basis von Potenzen wie e^(−λt) Eulersche Zahl",
   "f": "Anlauffrequenz (Stöße pro Sekunde gegen die Barriere); beim Betazerfall: Fermi-Integral",
   "g": "Spektralfunktion der Energie",
   "i": "imaginäre Einheit; als Index: Kanal bzw. Anfangszustand",
   "k": "Wellenzahl",
   "m": "Masse",
   "m_A": "Masse des neutralen Atoms",
   "m_e": "Masse des Elektrons",
   "m_n": "Masse des Neutrons",
   "m_p": "Masse des Protons",
   "m_α": "Masse des Alphateilchens",
   "m_ν": "Masse des Neutrinos",
   "n": "Zahl der gezählten Zerfälle",
   "p": "Impuls; als Wahrscheinlichkeit: Zerfallswahrscheinlichkeit eines Kerns",
   "p_e": "Impuls des Elektrons",
   "q": "Überlebenswahrscheinlichkeit eines Kerns",
   "r": "Abstand vom Kernmittelpunkt",
   "r_0": "Radiuskonstante (1,2 fm)",
   "t": "Zeit",
   "t_1/2": "Halbwertszeit",
   "t_1/2,A": "Halbwertszeit der Mutter A",
   "t_1/2,B": "Halbwertszeit der Tochter B",
   "u": "atomare Masseneinheit",
   "v": "Geschwindigkeit",
   "x": "Verhältnis R/b",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Alphateilchen; sonst Feinstrukturkonstante",
   "α_IC": "Konversionskoeffizient",
   "β": "Betazerfall (β⁻: mit Elektron, β⁺: mit Positron)",
   "γ": "Gammaquant (Photon aus dem Kern)",
   "ε_0": "elektrische Feldkonstante",
   "η": "Sommerfeld-Parameter",
   "λ": "Zerfallskonstante",
   "λ_A": "Zerfallskonstante der Mutter A",
   "λ_B": "Zerfallskonstante der Tochter B",
   "λ_i": "Zerfallskonstante des Kanals i",
   "μ": "Mittelwert (erwartete Zahl der Ereignisse)",
   "ν_e": "Elektron-Neutrino (mit Strich: Antineutrino)",
   "π": "Parität; sonst Kreiszahl",
   "ρ": "Zustandsdichte des Endzustands",
   "σ": "Standardabweichung",
   "τ": "mittlere Lebensdauer",
   "ψ": "Wellenfunktion"
  }
 },
 "randwertprobleme": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta\\varphi(\\vec r) = -\\frac{\\rho(\\vec r)}{\\varepsilon_0}"
    ],
    "grund": true,
    "html": "<p>Sie verknüpft das Potential $\\varphi$ mit der\nLadungsdichte $\\rho$ an derselben Stelle. Der Laplace-Operator $\\Delta$ misst, wie stark ein\nWert vom Mittel seiner Umgebung abweicht. Wo keine Ladung ist, steht rechts null\n(Laplace-Gleichung), und jeder Wert ist genau der Mittelwert seiner Umgebung.</p>",
    "name": "Poisson-Gleichung",
    "tab": "verstehen",
    "titel": "Poisson-Gleichung"
   },
   {
    "abschnitt": "Die Lösung ist eindeutig",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Poisson-Gleichung in $V$ hat bei vorgegebenem $\\varphi$ auf\n$\\partial V$ genau eine Lösung, bei vorgegebenem $\\partial_n\\varphi$\neine Lösung bis auf eine additive Konstante. Jede Funktion, die die\nGleichung und die Randbedingung erfüllt, ist darum die Lösung, wie\nauch immer man sie gefunden hat.</p>",
    "name": "Eindeutigkeitssatz",
    "tab": "vertiefung",
    "titel": "Eindeutigkeitssatz"
   },
   {
    "abschnitt": "Dirichlet-Randbedingungen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\varphi(\\vec r) &= \\int_V G_D(\\vec r, \\vec r')\\,\\rho(\\vec r')\\,\\mathrm{d}V' \\\\ &\\quad - \\varepsilon_0\\oint_{\\partial V}\\varphi(\\vec r')\\,\\partial_{n'}G_D(\\vec r, \\vec r')\\,\\mathrm{d}A' \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} \\varphi(\\vec r) &= \\int_V G_D(\\vec r, \\vec r')\\,\\rho(\\vec r')\\,\\mathrm{d}V' \\\\ &\\quad - \\varepsilon_0\\oint_{\\partial V}\\varphi(\\vec r')\\,\\partial_{n'}G_D(\\vec r, \\vec r')\\,\\mathrm{d}A' \\end{aligned} $$\n<p>mit $\\Delta_r G_D = -\\delta(\\vec r - \\vec r')/\\varepsilon_0$ in $V$ und\n$G_D = 0$ auf $\\partial V$. $G_D$ hängt nur von der Form des Gebiets ab.\nEinmal gefunden, löst es jede Aufgabe mit diesem Gebiet, für jedes\n$\\rho$ und jedes vorgegebene Randpotential.</p>",
    "name": "Lösung mit Dirichlet-Greenscher Funktion",
    "tab": "vertiefung",
    "titel": "Lösung mit Dirichlet-Greenscher Funktion"
   },
   {
    "abschnitt": "Separation der Variablen: die Rinne",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\varphi(x, y) = \\sum_{n=1}^{\\infty} c_n \\sin\\frac{n\\pi x}{x_0}\\,\\sinh\\frac{n\\pi y}{x_0}, \\\\ c_n = \\frac{2}{x_0\\sinh(n\\pi y_0/x_0)}\\int_0^{x_0}\\varphi_0(x')\\,\\sin\\frac{n\\pi x'}{x_0}\\,\\mathrm{d}x' \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\varphi(x, y) = \\sum_{n=1}^{\\infty} c_n \\sin\\frac{n\\pi x}{x_0}\\,\\sinh\\frac{n\\pi y}{x_0}, \\\\ c_n = \\frac{2}{x_0\\sinh(n\\pi y_0/x_0)}\\int_0^{x_0}\\varphi_0(x')\\,\\sin\\frac{n\\pi x'}{x_0}\\,\\mathrm{d}x' \\end{gathered} $$\n<p>Für einen Deckel auf konstantem Potential $U$ tragen nur die\nungeraden $n$ bei, mit $c_n\\sinh(n\\pi y_0/x_0) = 4U/(n\\pi)$.</p>",
    "name": "Lösung für die Rinne",
    "tab": "vertiefung",
    "titel": "Lösung für die Rinne"
   }
  ],
  "symbole": {
   "A": "Fläche (dA: Flächenelement auf dem Rand)",
   "A_1": "Koeffizient des Gliedes r cos ϑ",
   "A_l": "Koeffizient der mit r wachsenden Lösung",
   "A′": "Randfläche, über die integriert wird (Integration über r′)",
   "B_1": "Koeffizient des Dipolgliedes cos ϑ / r²",
   "B_l": "Koeffizient der mit r fallenden Lösung",
   "C_1": "Integrationskonstante",
   "C_2": "Integrationskonstante",
   "C_3": "Integrationskonstante",
   "C_4": "Integrationskonstante",
   "D": "Abstand parallel zur Ebene",
   "E": "elektrische Feldstärke",
   "E_0": "Feldstärke des äußeren homogenen Feldes",
   "E_n": "Normalkomponente des Feldes auf dem Rand",
   "E_r": "radiale Feldkomponente",
   "E_y": "y-Komponente des Feldes",
   "E_z": "z-Komponente des Feldes",
   "F": "Kraft",
   "F_z": "z-Komponente der Kraft",
   "G": "Greensche Funktion: Potential bei r einer Einheitsladung bei r'",
   "G_D": "Greensche Funktion für Dirichlet-Randbedingungen (null auf dem Rand)",
   "G_N": "Greensche Funktion für Neumann-Randbedingungen",
   "O": "Mittelpunkt der Kugel",
   "P": "Punkt auf der Kugeloberfläche",
   "P_1": "Legendre-Polynom erster Ordnung, cos ϑ",
   "P_l": "Legendre-Polynom der Ordnung l",
   "Q": "Ladung",
   "Q_V": "Ladung im Gebiet V",
   "R": "Radius der Kugel",
   "S": "Gesamtfläche des Randes",
   "U": "Spannung bzw. Potential des Deckels",
   "V": "betrachtetes Gebiet (Volumen)",
   "V′": "Volumen, über das integriert wird (Integration über r′)",
   "W": "Arbeit bzw. Energie",
   "X": "Funktion von x im Separationsansatz",
   "X′′": "zweite Ableitung von X (Funktion von x im Separationsansatz)",
   "Y": "Funktion von y im Separationsansatz",
   "Y′′": "zweite Ableitung von Y (Funktion von y im Separationsansatz)",
   "a": "Abstand der Ladung von der Platte",
   "b": "Abstand der Spiegelladung vom Kugelmittelpunkt bzw. Radius der Scheibe",
   "c_1": "Koeffizient der ersten Mode",
   "c_n": "Entwicklungskoeffizient der Mode n",
   "d": "Abstand der Ladung vom Kugelmittelpunkt",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "f": "Lösung der Laplace-Gleichung, die G an den Rand anpasst",
   "h": "vorgegebenes Potential auf der Ebene",
   "k": "Coulomb-Konstante 1/(4π ε₀) = 8,988·10⁹ N m²/C²",
   "l": "Ordnung (0, 1, 2, …)",
   "n": "Nummer der Mode (1, 2, 3, …)",
   "p": "Dipolmoment",
   "q": "Ladung",
   "q′": "Bildladung",
   "r": "Ort des Aufpunkts bzw. Abstand vom Kugelmittelpunkt",
   "r′_B": "Ort des Bildpunkts",
   "s": "Abstand vom Fußpunkt der Ladung auf der Platte",
   "s′": "Abstand s, über den integriert wird",
   "u": "Hilfsvariable",
   "x": "Ortskoordinate",
   "x_0": "Breite der Rinne",
   "x′": "x-Koordinate der Quelle",
   "y": "Ortskoordinate",
   "y_0": "Tiefe der Rinne",
   "y′": "y-Koordinate der Quelle",
   "z": "Ortskoordinate (senkrecht zur Platte)",
   "z′": "z-Koordinate der Quelle",
   "Δ": "Laplace-Operator",
   "α": "Separationskonstante",
   "α_n": "Separationskonstante der Mode n, nπ/x₀",
   "γ": "Winkel zwischen Aufpunkt und Achse durch die Ladung",
   "δ": "Diracsche Delta-Distribution",
   "ε_0": "elektrische Feldkonstante, 8,854·10⁻¹² A s/(V m)",
   "ε_r": "relative Permittivität (Dielektrizitätszahl)",
   "θ": "Winkel zwischen den beiden Ebenen",
   "μ": "Vorsilbe Mikro (10⁻⁶)",
   "π": "Kreiszahl",
   "ρ": "Raumladungsdichte",
   "σ": "Flächenladungsdichte (Influenzladung)",
   "φ": "elektrostatisches Potential",
   "φ_0": "vorgegebenes Potential auf dem Deckel der Rinne",
   "φ_1": "erste Lösung der Poisson-Gleichung",
   "φ_2": "zweite Lösung der Poisson-Gleichung",
   "ψ": "Hilfsfunktion im Greenschen Satz bzw. Differenz zweier Lösungen",
   "ϑ": "Polarwinkel zur Feldrichtung",
   "∇": "Nabla-Operator"
  }
 },
 "reale-gase": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\left(p + \\frac{a}{V_\\mathrm{m}^2}\\right)\\left(V_\\mathrm{m} - b\\right) = RT"
    ],
    "grund": true,
    "html": "<p>Die ideale Gasgleichung mit zwei\nKorrekturen für ein Mol Gas ($V_\\mathrm{m}$ ist sein Volumen): $b$ zieht das\nEigenvolumen der Teilchen vom freien Platz ab, $a$ erfasst ihre gegenseitige\nAnziehung.</p>",
    "name": "Van-der-Waals-Gleichung",
    "tab": "verstehen",
    "titel": "Van-der-Waals-Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "T_\\mathrm{k} = \\frac{8a}{27Rb}"
    ],
    "grund": true,
    "html": "<p>Nach der Van-der-Waals-Gleichung liegt die\nkritische Temperatur umso höher, je stärker sich die Teilchen anziehen (großes $a$).\nDarüber lässt sich das Gas nicht mehr verflüssigen.</p>",
    "name": "Kritische Temperatur",
    "tab": "verstehen",
    "titel": "Kritische Temperatur"
   },
   {
    "abschnitt": "Wann ist ein Gas ideal?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "V_\\mathrm{k} = 3b",
     "p_\\mathrm{k} = a/(27b^2)"
    ],
    "html": "<p>Van-der-Waals-Gleichung:\n$\\left(p + a/V_\\mathrm{m}^2\\right)\\left(V_\\mathrm{m} - b\\right) = RT$.\n$b$ steht für das Eigenvolumen, $a$ für die Anziehung. Unterhalb von\n$T_\\mathrm{k} = 8a/(27Rb)$ gibt es einen Gas-Flüssigkeits-Übergang\nmit einem Plateau (Maxwell-Konstruktion), am kritischen Punkt\n$V_\\mathrm{k} = 3b$, $p_\\mathrm{k} = a/(27b^2)$ verschwindet der\nUnterschied.</p>",
    "name": "Wann ist ein Gas ideal?",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Konstante des abstoßenden Anteils",
   "B": "Konstante des anziehenden Anteils",
   "E": "Energie",
   "N_A": "Avogadro-Konstante, 6,022·10²³ pro mol",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "T": "absolute Temperatur in Kelvin",
   "T_1": "Anfangstemperatur",
   "T_2": "Endtemperatur",
   "T_B": "Boyle-Temperatur",
   "T_k": "kritische Temperatur",
   "T_r": "reduzierte Temperatur T/T_k",
   "U": "innere Energie",
   "V_1": "Molvolumen der Flüssigkeit am Plateau bzw. Anfangsvolumen",
   "V_2": "Molvolumen des Gases am Plateau bzw. Endvolumen",
   "V_k": "kritisches Molvolumen",
   "V_m": "Molvolumen V/n",
   "V_r": "reduziertes Molvolumen V_m/V_k",
   "Z": "Kompressibilitätsfaktor pV_m/(RT)",
   "a": "Konstante des Binnendrucks (Anziehung), in Pa m⁶/mol²",
   "b": "Eigenvolumen pro mol, in m³/mol",
   "d": "Durchmesser eines Teilchens",
   "p": "Druck",
   "p_frei": "Druck ohne Anziehung, RT/(V_m − b)",
   "p_ideal": "Druck des idealen Gases, RT/V_m",
   "p_k": "kritischer Druck",
   "p_r": "reduzierter Druck p/p_k",
   "r": "Abstand zweier Teilchen",
   "r_0": "Gleichgewichtsabstand (Minimum des Potentials)",
   "ε": "Tiefe des Potentialtopfs",
   "π": "Kreiszahl",
   "σ": "Abstand, bei dem das Lennard-Jones-Potential null wird"
  }
 },
 "reflexion-brechung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sin\\alpha_\\text{G} = \\frac{n_2}{n_1}"
    ],
    "grund": true,
    "html": "<p>Ab diesem Winkel kommt aus dem dichteren Stoff kein Licht mehr\nheraus, alles wird reflektiert.</p>",
    "name": "Grenzwinkel",
    "tab": "verstehen",
    "titel": "Grenzwinkel"
   },
   {
    "abschnitt": "Brechzahl und Fermatsches Prinzip",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\delta \\int n(\\vec r)\\,\\mathrm{d}s = 0"
    ],
    "html": "<p>Licht läuft zwischen zwei Punkten auf dem Weg, dessen optische Weglänge (und damit Laufzeit)\nextremal ist, meist minimal: $\\delta \\int n(\\vec r)\\,\\mathrm{d}s = 0$.</p>",
    "name": "Fermatsches Prinzip",
    "tab": "vertiefung",
    "titel": "Fermatsches Prinzip"
   },
   {
    "abschnitt": "Reflexions- und Brechungsgesetz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\alpha' = \\alpha, \\qquad n_1 \\sin\\alpha = n_2 \\sin\\beta"
    ],
    "html": "<p>$$ \\alpha' = \\alpha, \\qquad n_1 \\sin\\alpha = n_2 \\sin\\beta $$\nAlle Winkel werden zum Lot gemessen. Einfallender, reflektierter und gebrochener Strahl liegen\nmit dem Lot in einer Ebene, der Einfallsebene.</p>",
    "name": "Reflexions- und Brechungsgesetz",
    "tab": "vertiefung",
    "titel": "Reflexions- und Brechungsgesetz"
   },
   {
    "abschnitt": "Die Fresnelschen Formeln",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} r_\\text{s} = \\frac{n_1\\cos\\alpha - n_2\\cos\\beta}{n_1\\cos\\alpha + n_2\\cos\\beta} = -\\frac{\\sin(\\alpha - \\beta)}{\\sin(\\alpha + \\beta)}, \\\\ t_\\text{s} = \\frac{2n_1\\cos\\alpha}{n_1\\cos\\alpha + n_2\\cos\\beta} \\end{gathered}",
     "\\begin{gathered} r_\\text{p} = \\frac{n_2\\cos\\alpha - n_1\\cos\\beta}{n_2\\cos\\alpha + n_1\\cos\\beta} = \\frac{\\tan(\\alpha - \\beta)}{\\tan(\\alpha + \\beta)}, \\\\ t_\\text{p} = \\frac{2n_1\\cos\\alpha}{n_2\\cos\\alpha + n_1\\cos\\beta} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} r_\\text{s} = \\frac{n_1\\cos\\alpha - n_2\\cos\\beta}{n_1\\cos\\alpha + n_2\\cos\\beta} = -\\frac{\\sin(\\alpha - \\beta)}{\\sin(\\alpha + \\beta)}, \\\\ t_\\text{s} = \\frac{2n_1\\cos\\alpha}{n_1\\cos\\alpha + n_2\\cos\\beta} \\end{gathered} $$\n$$ \\begin{gathered} r_\\text{p} = \\frac{n_2\\cos\\alpha - n_1\\cos\\beta}{n_2\\cos\\alpha + n_1\\cos\\beta} = \\frac{\\tan(\\alpha - \\beta)}{\\tan(\\alpha + \\beta)}, \\\\ t_\\text{p} = \\frac{2n_1\\cos\\alpha}{n_2\\cos\\alpha + n_1\\cos\\beta} \\end{gathered} $$\nReflexionsgrad $R = |r|^2$, Transmissionsgrad\n$T = \\dfrac{n_2\\cos\\beta}{n_1\\cos\\alpha}\\,|t|^2$, und es gilt $R + T = 1$.</p>",
    "name": "Fresnelsche Formeln (nicht magnetische Stoffe)",
    "tab": "vertiefung",
    "titel": "Fresnelsche Formeln (nicht magnetische Stoffe)"
   },
   {
    "abschnitt": "Totalreflexion im Wellenbild",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\delta\\int n\\,\\mathrm{d}s = 0",
     "\\alpha' = \\alpha",
     "n_1\\sin\\alpha = n_2\\sin\\beta",
     "\\frac{\\mathrm{d}}{\\mathrm{d}s}\\left(n\\frac{\\mathrm{d}\\vec r}{\\mathrm{d}s}\\right) = \\nabla n",
     "\\lambda = \\lambda_0/n",
     "R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2",
     "\\tan\\alpha_\\text{B} = n_2/n_1",
     "R_\\text{p} = 0",
     "\\zeta = \\lambda_0/(2\\pi\\sqrt{n_1^2\\sin^2\\alpha - n_2^2})"
    ],
    "html": "<p>Fermat: $\\delta\\int n\\,\\mathrm{d}s = 0$. Daraus $\\alpha' = \\alpha$ und\n$n_1\\sin\\alpha = n_2\\sin\\beta$; Totalreflexion ab $\\sin\\alpha_\\text{G} = n_2/n_1$.\nStrahlengleichung $\\frac{\\mathrm{d}}{\\mathrm{d}s}\\left(n\\frac{\\mathrm{d}\\vec r}{\\mathrm{d}s}\\right) = \\nabla n$.\nAn der Grenzfläche bleibt $\\omega$ gleich, $\\lambda = \\lambda_0/n$. Fresnel: senkrecht\n$R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2$, Brewster $\\tan\\alpha_\\text{B} = n_2/n_1$\n($R_\\text{p} = 0$). Bei Totalreflexion <span>$|r| = 1$</span>, evaneszente Welle mit\n$\\zeta = \\lambda_0/(2\\pi\\sqrt{n_1^2\\sin^2\\alpha - n_2^2})$.</p>",
    "name": "Totalreflexion im Wellenbild",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "B": "magnetische Flussdichte",
   "E": "elektrische Feldstärke",
   "E_0": "Amplitude der elektrischen Feldstärke an der Grenzfläche",
   "H": "magnetische Feldstärke",
   "L_opt": "optische Weglänge (Brechzahl mal Weg)",
   "R": "Reflexionsgrad (reflektierter Anteil der Leistung)",
   "R_p": "Reflexionsgrad für p-Polarisation",
   "R_s": "Reflexionsgrad für s-Polarisation",
   "T": "Transmissionsgrad (durchgelassener Anteil der Leistung)",
   "T_s": "Transmissionsgrad für s-Polarisation",
   "V": "potentielle Energie (Vergleich mit der Mechanik)",
   "a": "Höhe des Startpunkts über der Grenzfläche",
   "b": "Abstand des Zielpunkts von der Grenzfläche",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "waagerechter Abstand von Start- und Zielpunkt",
   "e": "Eulersche Zahl",
   "e_x": "Einheitsvektor in x-Richtung (senkrecht zur Einfallsebene)",
   "f": "Frequenz",
   "i": "imaginäre Einheit",
   "k": "Wellenvektor",
   "k_0": "Wellenzahl im Vakuum, ω/c",
   "k_1z": "Normalkomponente des Wellenvektors im ersten Stoff",
   "k_2z": "Normalkomponente des Wellenvektors im zweiten Stoff",
   "k_y": "Komponente des Wellenvektors entlang der Grenzfläche",
   "l": "geometrische Weglänge",
   "l_1": "Weglänge bis zur Grenzfläche",
   "l_2": "Weglänge von der Grenzfläche zum Zielpunkt",
   "m": "Masse (Vergleich mit der Mechanik)",
   "n": "Brechzahl (Brechungsindex)",
   "n_0": "Brechzahl der Luft am Erdboden",
   "n_1": "Brechzahl des Stoffes, aus dem das Licht kommt",
   "n_2": "Brechzahl des Stoffes hinter der Grenzfläche",
   "n_K": "Brechzahl des Faserkerns (bei der Gradientenfaser auf der Achse)",
   "n_M": "Brechzahl des Fasermantels",
   "n_i": "Brechzahl der Luftschicht i",
   "r": "Ortsvektor eines Punktes auf dem Strahl",
   "r_K": "Kernradius der Faser",
   "r_p": "Amplituden-Reflexionskoeffizient für p-Polarisation",
   "r_s": "Amplituden-Reflexionskoeffizient für s-Polarisation",
   "s": "Bogenlänge entlang des Strahls",
   "t": "Zeit bzw. Laufzeit des Lichts",
   "t_p": "Amplituden-Transmissionskoeffizient für p-Polarisation",
   "t_s": "Amplituden-Transmissionskoeffizient für s-Polarisation",
   "v": "Lichtgeschwindigkeit im Stoff",
   "x": "Ort des Auftreffpunkts bzw. Abstand von der Faserachse",
   "x_0": "größter Abstand des Strahls von der Faserachse",
   "y": "Koordinate entlang der Grenzfläche in der Einfallsebene",
   "z": "Koordinate senkrecht zur Grenzfläche bzw. entlang der Faserachse",
   "α": "Einfallswinkel, gemessen zum Lot (α′: Ausfallswinkel)",
   "α_B": "Brewster-Winkel",
   "α_G": "Grenzwinkel der Totalreflexion",
   "β": "Brechungswinkel, gemessen zum Lot",
   "γ": "beliebiger kleiner Winkel",
   "δ": "Variation (kleine Änderung des ganzen Weges)",
   "ε_r": "relative Permittivität",
   "ζ": "Eindringtiefe der evaneszenten Welle",
   "θ": "Winkel des Strahls zur Faserachse vor der Stirnfläche (θ′: im Kern)",
   "θ_i": "Winkel zum Lot in der Luftschicht i",
   "θ_s": "scheinbarer Zenitabstand eines Sterns",
   "θ_w": "wahrer Zenitabstand eines Sterns",
   "κ": "Abklingkonstante der evaneszenten Welle",
   "λ": "Wellenlänge im Stoff",
   "λ_0": "Wellenlänge im Vakuum",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "μ_r": "relative Permeabilität",
   "π": "Kreiszahl",
   "ρ": "Refraktionswinkel (Hebung eines Sterns)",
   "τ": "beliebiger Bahnparameter des Strahls",
   "φ": "Phase des Reflexionskoeffizienten bei Totalreflexion",
   "ω": "Kreisfrequenz",
   "◌̇": "mit Punkt: Ableitung nach dem Bahnparameter τ"
  }
 },
 "relativistische-dynamik": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} E = \\gamma mc^2 \\\\ T = E - mc^2 = (\\gamma - 1)\\,mc^2 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Gesamtenergie $E$ eines bewegten\nTeilchens. Zieht man die Ruheenergie $mc^2$ ab, bleibt die Bewegungsenergie $T$. Bei\nkleiner Geschwindigkeit wird daraus die Schulformel $\\tfrac12 mv^2$.</p>",
    "name": "Energie und Bewegungsenergie",
    "tab": "verstehen",
    "titel": "Energie und Bewegungsenergie"
   },
   {
    "abschnitt": "Was bleibt bei jedem Stoß erhalten?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Impuls und Energie wachsen nahe der Lichtgeschwindigkeit ohne Grenze, die Geschwindigkeit nicht. Kein Teilchen mit Masse erreicht\n$c$. Ein ruhender Körper hat die Ruheenergie $mc^2$, und jede Energie, die er in seinem Inneren aufnimmt oder daraus abgibt, ändert seine Masse.\nEnergie und Impuls sind gemeinsam erhalten.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Viererimpuls",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} p^\\mu = m\\,u^\\mu = \\left(\\frac{E}{c},\\ \\vec{p}\\right), \\qquad \\vec{p} = \\gamma m\\vec{v}, \\\\ E = \\gamma mc^2 \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} p^\\mu = m\\,u^\\mu = \\left(\\frac{E}{c},\\ \\vec{p}\\right), \\qquad \\vec{p} = \\gamma m\\vec{v}, \\\\ E = \\gamma mc^2 \\end{gathered} $$\n<p>ein Vierervektor. Seine Raumteile sind der <strong>relativistische Impuls</strong>, seine Zeitkomponente ist die Energie geteilt\ndurch $c$ (warum, zeigt der übernächste Abschnitt).</p>",
    "name": "Viererimpuls",
    "tab": "vertiefung",
    "titel": "Viererimpuls"
   },
   {
    "abschnitt": "Die Energie-Impuls-Beziehung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E^2 = (pc)^2 + (mc^2)^2 , \\qquad \\frac{v}{c} = \\frac{pc}{E} ."
    ],
    "html": "$$ E^2 = (pc)^2 + (mc^2)^2 , \\qquad \\frac{v}{c} = \\frac{pc}{E} . $$\n<p>Energie, Impuls und Ruheenergie bilden ein rechtwinkliges Dreieck. Die zweite Formel folgt aus $\\vec{p}/E = \\gamma m\\vec{v}/(\\gamma mc^2)$.</p>",
    "name": "Energie-Impuls-Beziehung",
    "tab": "vertiefung",
    "titel": "Energie-Impuls-Beziehung"
   },
   {
    "abschnitt": "Zerfälle und Schwellenenergie",
    "art": "",
    "aus_text": true,
    "formeln": [
     "p^\\mu = m u^\\mu = (E/c, \\vec{p})",
     "\\vec{p} = \\gamma m\\vec{v}",
     "\\vec{F} = \\mathrm{d}\\vec{p}/\\mathrm{d}t",
     "p_\\mu p^\\mu = m^2c^2",
     "E^2 = (pc)^2 + (mc^2)^2"
    ],
    "html": "<p>Der Viererimpuls $p^\\mu = m u^\\mu = (E/c, \\vec{p})$ mit $\\vec{p} = \\gamma m\\vec{v}$ und $E = \\gamma mc^2$ ist in abgeschlossenen Systemen\nerhalten. Die Bewegungsgleichung lautet $\\vec{F} = \\mathrm{d}\\vec{p}/\\mathrm{d}t$. Aus $p_\\mu p^\\mu = m^2c^2$ folgt $E^2 = (pc)^2 + (mc^2)^2$;\nRuheenergie $mc^2$ und kinetische Energie $(\\gamma - 1)mc^2$ ergeben zusammen $E$. Die invariante Masse eines Systems enthält seine innere Energie.</p>",
    "name": "Zerfälle und Schwellenenergie",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "E": "Gesamtenergie (für Teilchen mit Masse: E = γmc²)",
   "E_0": "Ruheenergie, E₀ = mc²",
   "E_1": "Energie des ersten Zerfallsprodukts",
   "E_B": "Bindungsenergie",
   "E_a": "Energie des Strahlteilchens",
   "E_ges": "Gesamtenergie des Systems (Summe über alle Teilchen)",
   "F": "Kraft, F = dp/dt",
   "K": "Minkowski-Kraft (Viererkraft)",
   "L": "Leuchtkraft der Sonne (abgestrahlte Leistung)",
   "M": "invariante Masse eines Systems bzw. des zerfallenden Teilchens",
   "P": "Gesamtimpuls eines Systems",
   "T": "kinetische Energie, T = (γ − 1)mc²",
   "V": "Geschwindigkeit zwischen zwei Bezugssystemen",
   "a": "Beschleunigung bzw. Bezeichnung des Strahlteilchens",
   "b": "Bezeichnung des ruhenden Zielteilchens",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "f": "Frequenz des Lichts",
   "h": "Plancksches Wirkungsquantum",
   "m": "Masse des Teilchens (invariant, in jedem System gleich)",
   "m_1": "Masse des ersten Zerfallsprodukts",
   "m_2": "Masse des zweiten Zerfallsprodukts",
   "m_a": "Masse des Strahlteilchens",
   "m_b": "Masse des ruhenden Zielteilchens",
   "p": "Impuls (für Teilchen mit Masse: p = γmv); mit Index μ: Viererimpuls (E/c, p)",
   "s": "invariantes Quadrat der Schwerpunktsenergie",
   "t": "Zeit im Laborsystem",
   "u": "Vierergeschwindigkeit",
   "v": "Geschwindigkeit des Teilchens",
   "v′_i": "Geschwindigkeit des Teilchens i im bewegten System",
   "x": "Ort bzw. Ortskoordinate",
   "α": "Winkel im Energie-Impuls-Dreieck",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "λ": "Wellenlänge des Lichts",
   "μ": "Raum-Zeit-Index 0 bis 3 (bei Einheiten: Vorsilbe Mikro)",
   "τ": "Eigenzeit"
  }
 },
 "residuensatz": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\oint_\\gamma f(z)\\,\\mathrm dz = 2\\pi\\mathrm i\\sum_k \\operatorname{Res}_{z_k} f"
    ],
    "grund": true,
    "html": "<p>Für einen Weg, der jede der\nSingularitäten $z_k$ einmal gegen den Uhrzeigersinn umläuft.</p>",
    "name": "Residuensatz",
    "tab": "verstehen",
    "titel": "Residuensatz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\operatorname{Res}_{z_0}\\frac{p}{q} = \\frac{p(z_0)}{q'(z_0)}"
    ],
    "grund": true,
    "html": "<p>Wenn der\nNenner $q$ bei $z_0$ einfach null wird und der Zähler $p$\nnicht.</p>",
    "name": "Residuum an einem einfachen Pol",
    "tab": "verstehen",
    "titel": "Residuum an einem einfachen Pol"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_{-\\infty}^{\\infty} f(x)\\,\\mathrm dx = 2\\pi\\mathrm i\\sum_{\\operatorname{Im} z_k \\gt 0}\\operatorname{Res}_{z_k} f"
    ],
    "grund": true,
    "html": "<p>Wenn $f$\nauf großen Halbkreisen schnell genug klein wird; es zählen nur\ndie Pole oberhalb der reellen Achse.</p>",
    "name": "Reelles Integral über den Halbkreis",
    "tab": "verstehen",
    "titel": "Reelles Integral über den Halbkreis"
   },
   {
    "abschnitt": "Wie zählt man Nullstellen, ohne sie zu suchen?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Ein Umlaufintegral ist $2\\pi\\mathrm i$ mal die Summe der\neingeschlossenen Residuen. Die Form des Weges spielt keine\nRolle.</li>\n<li>Ein reelles Integral über die ganze Achse ergänzt man durch\neinen großen Halbkreis zu einem geschlossenen Weg; dann zählen\nnur die Pole in einer Halbebene.</li>\n<li>Die Lage der Pole trägt Physik: Ihr Abstand von der reellen\nAchse ist eine Dämpfung, und kausale Antworten, die abklingen, haben keine\nPole in der oberen Halbebene.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Der Residuensatz",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\oint_\\gamma f(z)\\,\\mathrm dz = 2\\pi\\mathrm i\\sum_{w \\in N} n(\\gamma, w)\\,\\operatorname{Res}_w f ."
    ],
    "html": "<p>Sei $D \\subset \\mathbb C$ offen, $N \\subset D$ eine Menge ohne\nHäufungspunkt in $D$ und $f$ holomorph auf $D \\setminus N$. Ist\n$\\gamma$ ein geschlossener Weg (oder eine Kette) in\n$D \\setminus N$, der in $D$ nullhomolog ist, also\n$n(\\gamma, z) = 0$ für alle $z \\notin D$, so gilt</p>\n$$ \\oint_\\gamma f(z)\\,\\mathrm dz = 2\\pi\\mathrm i\\sum_{w \\in N} n(\\gamma, w)\\,\\operatorname{Res}_w f . $$",
    "name": "Residuensatz",
    "tab": "vertiefung",
    "titel": "Satz (Residuensatz)"
   },
   {
    "abschnitt": "Residuen berechnen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\operatorname{Res}_{z_0} f = \\frac{h^{(m-1)}(z_0)}{(m-1)!} ."
    ],
    "html": "<p>Sei $f$ holomorph auf einer punktierten Umgebung von $z_0$ und $g$\nholomorph bei $z_0$.</p>\n<ol type=\"a\">\n<li>Ist $z_0$ hebbar, so ist $\\operatorname{Res}_{z_0} f = 0$.</li>\n<li>Einfacher Pol: $\\operatorname{Res}_{z_0} f = \\lim_{z \\to z_0}(z - z_0) f(z)$.</li>\n<li>Ist $z_0$ einfacher Pol oder hebbar für $f$, so ist\n$\\operatorname{Res}_{z_0}(gf) = g(z_0)\\operatorname{Res}_{z_0} f$.</li>\n<li>Hat $q$ in $z_0$ eine einfache Nullstelle, so ist\n$\\operatorname{Res}_{z_0}(g/q) = g(z_0)/q'(z_0)$.</li>\n<li>Pol der Ordnung $m$: Mit $h(z) = (z - z_0)^m f(z)$ ist\n$$ \\operatorname{Res}_{z_0} f = \\frac{h^{(m-1)}(z_0)}{(m-1)!} . $$</li>\n</ol>",
    "name": "Rechenregeln für Residuen",
    "tab": "vertiefung",
    "titel": "Rechenregeln für Residuen"
   },
   {
    "abschnitt": "Reelle Integrale I: rationale Funktionen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\int_{-\\infty}^{\\infty}\\frac{p(x)}{q(x)}\\,\\mathrm dx = 2\\pi\\mathrm i\\sum_{\\operatorname{Im} z_k \\gt 0}\\operatorname{Res}_{z_k}\\frac pq ."
    ],
    "html": "<p>Seien $p, q$ Polynome, $q$ ohne reelle Nullstellen und\n$\\deg q \\ge \\deg p + 2$. Dann konvergiert das Integral absolut,\nund</p>\n$$ \\int_{-\\infty}^{\\infty}\\frac{p(x)}{q(x)}\\,\\mathrm dx = 2\\pi\\mathrm i\\sum_{\\operatorname{Im} z_k \\gt 0}\\operatorname{Res}_{z_k}\\frac pq . $$",
    "name": "Rationale Integrale",
    "tab": "vertiefung",
    "titel": "Satz (rationale Integrale)"
   },
   {
    "abschnitt": "Reelle Integrale II: Winkelintegrale",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_0^{2\\pi}\\frac{\\mathrm dt}{a + b\\cos t} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}} \\qquad (a \\gt |b|)"
    ],
    "html": "$$ \\int_0^{2\\pi}\\frac{\\mathrm dt}{a + b\\cos t} = \\frac{2\\pi}{\\sqrt{a^2 - b^2}} \\qquad (a \\gt |b|) $$\n<p>Winkelintegrale über eine volle Periode werden mit\n$z = \\mathrm e^{\\mathrm it}$ zu Integralen über den Einheitskreis.</p>",
    "name": "Reelle Integrale II: Winkelintegrale",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Reelle Integrale III: Fourier-Integrale",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Bigl|\\int_{\\Gamma_R} g(z)\\,\\mathrm e^{\\mathrm ikz}\\,\\mathrm dz\\Bigr| \\le \\frac{\\pi}{k}\\,M(R) \\to 0 ."
    ],
    "html": "<p>Sei $k \\gt 0$ und $g$ stetig auf den Halbkreisen $\\Gamma_R$ in der\noberen Halbebene mit $M(R) = \\max_{\\Gamma_R}|g| \\to 0$. Dann ist</p>\n$$ \\Bigl|\\int_{\\Gamma_R} g(z)\\,\\mathrm e^{\\mathrm ikz}\\,\\mathrm dz\\Bigr| \\le \\frac{\\pi}{k}\\,M(R) \\to 0 . $$",
    "name": "Lemma von Jordan",
    "tab": "vertiefung",
    "titel": "Lemma von Jordan"
   },
   {
    "abschnitt": "Pole auf der Achse: der Hauptwert",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm P\\!\\!\\int_{-\\infty}^{\\infty} f\\,\\mathrm dx = 2\\pi\\mathrm i\\sum_{\\operatorname{Im} z_k \\gt 0}\\operatorname{Res}_{z_k} f + \\pi\\mathrm i\\sum_{x_k \\in \\mathbb R}\\operatorname{Res}_{x_k} f ."
    ],
    "html": "$$ \\mathrm P\\!\\!\\int_{-\\infty}^{\\infty} f\\,\\mathrm dx = 2\\pi\\mathrm i\\sum_{\\operatorname{Im} z_k \\gt 0}\\operatorname{Res}_{z_k} f + \\pi\\mathrm i\\sum_{x_k \\in \\mathbb R}\\operatorname{Res}_{x_k} f . $$\n<p>Ein einfacher Pol auf der Achse zählt halb.</p>",
    "name": "Hauptwert mit Polen auf der Achse",
    "tab": "vertiefung",
    "titel": "Hauptwert mit Polen auf der Achse"
   },
   {
    "abschnitt": "Reihen summieren",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\sum_{n=-\\infty}^{\\infty} f(n) = -\\sum_k\\operatorname{Res}_{z_k}\\bigl[\\pi\\cot(\\pi z)\\,f(z)\\bigr] , \\\\ \\sum_{n=-\\infty}^{\\infty}(-1)^n f(n) = -\\sum_k\\operatorname{Res}_{z_k}\\Bigl[\\frac{\\pi\\,f(z)}{\\sin\\pi z}\\Bigr] . \\end{gathered}"
    ],
    "html": "<p>Ist $f = p/q$ rational mit $\\deg q \\ge \\deg p + 2$ und ohne Pole\nin $\\mathbb Z$, so gilt mit den Polen $z_k$ von $f$</p>\n$$ \\begin{gathered} \\sum_{n=-\\infty}^{\\infty} f(n) = -\\sum_k\\operatorname{Res}_{z_k}\\bigl[\\pi\\cot(\\pi z)\\,f(z)\\bigr] , \\\\ \\sum_{n=-\\infty}^{\\infty}(-1)^n f(n) = -\\sum_k\\operatorname{Res}_{z_k}\\Bigl[\\frac{\\pi\\,f(z)}{\\sin\\pi z}\\Bigr] . \\end{gathered} $$",
    "name": "Reihen mit dem Residuensatz",
    "tab": "vertiefung",
    "titel": "Reihen mit dem Residuensatz"
   },
   {
    "abschnitt": "Argumentprinzip und der Satz von Rouché",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{1}{2\\pi\\mathrm i}\\oint_\\gamma\\frac{f'(z)}{f(z)}\\,\\mathrm dz = N - P = n(f\\circ\\gamma, 0) ,"
    ],
    "html": "<p>Sei $f$ meromorph auf $D$ und $\\gamma$ ein einfach geschlossener,\npositiv orientierter Weg in $D$, nullhomolog in $D$, auf dem $f$\nweder Null- noch Polstellen hat. Dann ist</p>\n$$ \\frac{1}{2\\pi\\mathrm i}\\oint_\\gamma\\frac{f'(z)}{f(z)}\\,\\mathrm dz = N - P = n(f\\circ\\gamma, 0) , $$\n<p>mit der Zahl $N$ der Nullstellen und $P$ der Pole im Inneren,\njeweils mit Vielfachheit gezählt.</p>",
    "name": "Argumentprinzip",
    "tab": "vertiefung",
    "titel": "Argumentprinzip"
   },
   {
    "abschnitt": "Argumentprinzip und der Satz von Rouché",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Seien $f$ und $g$ holomorph auf $D$, $\\gamma$ wie oben, und auf\n$\\gamma$ gelte $|g(z)| \\lt |f(z)|$. Dann haben $f$ und $f + g$ im\nInneren von $\\gamma$ gleich viele Nullstellen.</p>",
    "name": "Satz von Rouché",
    "tab": "vertiefung",
    "titel": "Satz von Rouché"
   }
  ],
  "symbole": {
   "B_2": "zweite Bernoulli-Zahl",
   "B_2k": "Bernoulli-Zahl mit geradem Index",
   "B_4": "vierte Bernoulli-Zahl",
   "B_6": "sechste Bernoulli-Zahl",
   "B_n": "Bernoulli-Zahlen",
   "C": "Konstante der Abschätzung",
   "C_N": "Quadrat mit den Ecken (N + ½)(±1 ± i)",
   "D": "offene Menge, Definitionsbereich",
   "D′": "D ohne die Singularitäten, um die der Weg nicht läuft",
   "E_x": "Feldkomponente in x-Richtung",
   "E_y": "Feldkomponente in y-Richtung",
   "F": "äußere Kraft",
   "G": "Greensche Funktion, Antwort auf einen Stoß",
   "G̃": "Fourier-Transformierte der Greenschen Funktion",
   "I": "gesuchtes Integral",
   "M": "Maximum von |g| auf dem Halbkreis",
   "N": "Menge der Singularitäten bzw. Zahl der Nullstellen",
   "P": "Zahl der Pole",
   "R": "Radius des großen Halbkreises oder Kreises bzw. der punktierten Kreisscheibe",
   "R_0": "Radius, außerhalb dessen f holomorph ist",
   "T": "Temperatur bzw. Umlaufzeit",
   "V": "Potential des Austauschteilchens",
   "a": "Konstante (Abstand eines Pols, Parameter) bzw. Ort einer Nullstelle",
   "a_n": "n-ter Laurentkoeffizient",
   "a_−1": "Koeffizient von 1/(z − z₀), das Residuum",
   "a_−m": "niedrigster Koeffizient des Hauptteils",
   "b": "Konstante bzw. halbe Linienbreite",
   "c": "Lichtgeschwindigkeit",
   "e": "Eulersche Zahl",
   "f": "Funktion",
   "f′": "Ableitung von f (Funktion)",
   "g": "holomorphe Hilfsfunktion",
   "g′": "Ableitung von g (holomorphe Hilfsfunktion)",
   "h": "Hilfsfunktion (z − z₀)ᵐ f(z)",
   "h_j": "Hauptteil der Laurentreihe in w_j",
   "h′": "Ableitung von h (Hilfsfunktion (z − z₀)ᵐ f(z))",
   "i": "imaginäre Einheit",
   "j": "Laufindex der Singularitäten",
   "k": "Laufindex bzw. Wellenzahl",
   "k_B": "Boltzmann-Konstante",
   "m": "Ordnung des Pols bzw. der Nullstelle; Masse des Austauschteilchens",
   "n": "Windungszahl n(γ, z) bzw. Laufindex",
   "p": "Polynom im Zähler",
   "p′": "Ableitung von p (Polynom fünften Grades)",
   "q": "Polynom bzw. Funktion im Nenner",
   "q′": "Ableitung von q (Funktion im Nenner)",
   "r": "Abstand",
   "s": "Exponent im Schlüssellochintegral (0 < s < 1)",
   "t": "Zeit bzw. Kurvenparameter",
   "t′": "Zeitpunkt, zu dem die Kraft wirkt (Integration über t′)",
   "w": "Singularität im Residuensatz bzw. Bildpunkt f(z)",
   "w_j": "j-te Singularität mit Windungszahl ungleich null",
   "x": "reelle Variable",
   "x_0": "Pol auf der reellen Achse",
   "x_k": "Pole auf der reellen Achse",
   "z": "komplexe Zahl, Punkt der Ebene",
   "z_+": "Nullstelle des Nenners innerhalb des Einheitskreises",
   "z_0": "Ort einer isolierten Singularität",
   "z_k": "k-te Singularität bzw. k-ter Pol",
   "z_−": "Nullstelle des Nenners außerhalb des Einheitskreises",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Öffnungswinkel des Kreisbogens",
   "γ": "geschlossener Weg",
   "δ": "Diracsche Deltafunktion",
   "ε": "Radius des kleinen Halbkreises",
   "ε_0": "elektrische Feldkonstante",
   "ζ": "Riemannsche Zetafunktion",
   "κ": "Kehrwert der Reichweite, κ = mc/ħ",
   "λ": "Ladung pro Länge",
   "λ_k": "Ladung pro Länge des k-ten Drahtes",
   "π": "Kreiszahl",
   "ρ": "Radius des Integrationskreises",
   "φ": "Polarwinkel der Bahn",
   "χ": "kausale Antwortfunktion",
   "ω": "Kreisfrequenz",
   "ω_n": "diskrete Frequenzen der Quantenstatistik",
   "ω_±": "Pole der Antwortfunktion des Oszillators",
   "ω′": "Kreisfrequenz, über die integriert wird"
  }
 },
 "roentgen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lambda_\\text{min} = \\frac{hc}{eU}"
    ],
    "grund": true,
    "html": "<p>Kürzer als $\\lambda_\\text{min}$ kann die Strahlung\nnicht sein, weil ein Elektron höchstens seine ganze Energie $eU$ aus der\nBeschleunigungsspannung $U$ in ein Photon steckt.</p>",
    "name": "Kurzwellige Grenze",
    "tab": "verstehen",
    "titel": "Kurzwellige Grenze"
   },
   {
    "abschnitt": "Das Moseley-Gesetz",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sqrt{\\nu} = A\\,(Z - S) , \\qquad A = \\sqrt{cR_\\infty\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)} ."
    ],
    "html": "$$ \\sqrt{\\nu} = A\\,(Z - S) , \\qquad A = \\sqrt{cR_\\infty\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)} . $$\n<p>Die Wurzel der Frequenz einer Linie wächst linear mit der Kernladungszahl. $n_1$ und $n_2$ sind die Hauptquantenzahlen der Schalen,\n$S$ ist eine Abschirmkonstante, die für jede Linienserie etwa fest ist: Kα $S \\approx 1{,}0$, Kβ $S \\approx 1{,}8$,\nLα $S \\approx 7{,}4$.</p>",
    "name": "Moseley-Gesetz",
    "tab": "vertiefung",
    "titel": "Moseley-Gesetz"
   },
   {
    "abschnitt": "Anwendungen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\sqrt\\nu = A(Z - S)"
    ],
    "html": "<p>Die Röntgenröhre liefert Bremsstrahlung mit der Grenze $\\lambda_\\text{min} = hc/eU$ und, wenn $eU$ die Bindungsenergie einer inneren Schale\nübersteigt, charakteristische Linien. Diese entstehen, wenn ein Loch in einer inneren Schale von außen gefüllt wird; ihre Frequenz folgt dem\nMoseley-Gesetz $\\sqrt\\nu = A(Z - S)$. Gemessen wird mit Bragg-Reflexion am Kristall oder mit Halbleiterdetektoren. Die Absorption fällt etwa wie\n$Z^4/E^3$ und springt an den Kanten, den Bindungsenergien der Schalen. Ein inneres Loch zerfällt durch ein Röntgenphoton oder ein Auger-Elektron.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Überblick"
   }
  ],
  "symbole": {
   "A": "Steigung im Moseley-Gesetz",
   "C": "Konstante",
   "E": "Photonenenergie",
   "E_1": "Energie der ersten Linie",
   "E_2": "Energie der zweiten Linie",
   "E_B": "Bindungsenergie einer Schale",
   "E_K": "Energie der K-Kante",
   "E_Kα": "Energie der Kα-Linie",
   "E_Kβ": "Energie der Kβ-Linie",
   "E_kin": "kinetische Energie des Auger-Elektrons",
   "I": "Röhrenstrom bzw. Intensität",
   "I_0": "einfallende Intensität",
   "I_α": "Intensität der Kα-Linie",
   "I_β": "Intensität der Kβ-Linie",
   "I_λ": "Intensität pro Wellenlängenintervall",
   "I_ν": "Intensität pro Frequenzintervall",
   "R_∞": "Rydberg-Konstante",
   "S": "Abschirmkonstante",
   "T": "Transmission",
   "T_α": "Transmission der Kα-Linie",
   "T_β": "Transmission der Kβ-Linie",
   "U": "Beschleunigungsspannung",
   "Z": "Kernladungszahl",
   "c": "Lichtgeschwindigkeit",
   "d": "Netzebenenabstand bzw. Übergangsdipolmoment",
   "d_1/2": "Halbwertsdicke",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "h": "Plancksches Wirkungsquantum",
   "j": "Gesamtdrehimpuls-Quantenzahl",
   "l": "Bahndrehimpuls-Quantenzahl",
   "n": "Hauptquantenzahl bzw. Beugungsordnung",
   "n_1": "Hauptquantenzahl der unteren Schale",
   "n_2": "Hauptquantenzahl der oberen Schale",
   "n_A": "Anzahldichte der Atome",
   "x": "Schichtdicke",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Feinstrukturkonstante",
   "η": "Wirkungsgrad der Röntgenröhre",
   "λ": "Wellenlänge",
   "λ_1": "Wellenlänge der ersten Linie",
   "λ_2": "Wellenlänge der zweiten Linie",
   "λ_min": "kürzeste Wellenlänge des Bremsspektrums",
   "μ": "Schwächungskoeffizient",
   "μ_α": "Schwächungskoeffizient für Kα",
   "μ_β": "Schwächungskoeffizient für Kβ",
   "ν": "Frequenz",
   "ν_Kα": "Frequenz der Kα-Linie",
   "ν_Lα": "Frequenz der Lα-Linie",
   "ν_max": "Grenzfrequenz des Bremsspektrums",
   "ρ": "Dichte",
   "σ": "Wirkungsquerschnitt pro Atom bzw. Abschirmkonstante der K-Kante",
   "σ_Photo": "Wirkungsquerschnitt des Photoeffekts",
   "ω": "Kreisfrequenz",
   "ω_K": "Fluoreszenzausbeute der K-Schale",
   "ϑ": "Glanzwinkel",
   "ϑ_1": "Glanzwinkel der ersten Linie",
   "ϑ_2": "Glanzwinkel der zweiten Linie",
   "ϑ_3": "Glanzwinkel der dritten Ordnung",
   "ϑ_7": "Glanzwinkel der siebten Ordnung",
   "ϑ_n": "Glanzwinkel der n-ten Ordnung"
  }
 },
 "rollbewegung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_\\text{S} = \\omega R"
    ],
    "grund": true,
    "html": "<p>Die Geschwindigkeit $v_\\text{S}$ der Radmitte ist die Winkelgeschwindigkeit $\\omega$ mal dem Radius $R$. So kommt das Rad bei jeder Umdrehung genau um seinen Umfang voran.</p>",
    "name": "Rollbedingung",
    "tab": "verstehen",
    "titel": "Rollbedingung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_\\text{kin} = \\tfrac{1}{2} M v_\\text{S}^2 + \\tfrac{1}{2} I_\\text{S}\\,\\omega^2"
    ],
    "grund": true,
    "html": "<p>Die Bewegungsenergie besteht aus zwei Teilen: der Energie der Vorwärtsbewegung mit der Masse $M$ und der Energie der Drehung mit dem Trägheitsmoment $I_\\text{S}$ um die Mitte.</p>",
    "name": "Energie beim Rollen",
    "tab": "verstehen",
    "titel": "Energie beim Rollen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v_\\text{f} = \\sqrt{\\frac{2 g h}{1 + k}}"
    ],
    "grund": true,
    "html": "<p>Nach der Höhe $h$ hat der Körper die Geschwindigkeit $v_\\text{f}$, $g$ ist die Fallbeschleunigung. Die Zahl $k$ sagt, wie weit außen die Masse sitzt (Ring $k = 1$, Vollkugel $k = \\tfrac{2}{5}$). Masse und Größe kommen nicht vor, deshalb hängt die Reihenfolge im Rennen nur von der Form ab.</p>",
    "name": "Tempo am Fuß der Rampe",
    "tab": "verstehen",
    "titel": "Tempo am Fuß der Rampe"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "D_\\text{R} = \\mu_\\text{r}\\,F_\\text{N}"
    ],
    "grund": true,
    "html": "<p>Das bremsende Drehmoment $D_\\text{R}$ ist die Kraft $F_\\text{N}$, mit der das Rad auf den Boden drückt, mal einer kleinen Länge $\\mu_\\text{r}$. Sie ist umso kleiner, je weniger sich Rad und Boden verformen.</p>",
    "name": "Rollreibung",
    "tab": "verstehen",
    "titel": "Rollreibung"
   },
   {
    "abschnitt": "Herabrollen: der Energiesatz",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Massenverteilung bestimmt die Endgeschwindigkeit beim Rollen:\nJe mehr Masse weit von der Achse sitzt (großes $k$), desto mehr der\nLageenergie steckt in der Drehung und desto langsamer ist der\nSchwerpunkt.</p>",
    "name": "Herabrollen: der Energiesatz",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Auflagepunkt (momentane Drehachse)",
   "D": "Drehmoment",
   "D_R": "Rollreibungsmoment",
   "D_α": "Drehmoment der Hangabtriebskraft",
   "E_kin": "kinetische Energie",
   "E_rot": "Rotationsenergie",
   "E_trans": "kinetische Energie der Schwerpunktsbewegung",
   "F_H": "Haftreibungskraft",
   "F_N": "Normalkraft",
   "F_R": "Rollreibungskraft",
   "F_S": "Seilkraft (Schnur des Jo-Jos)",
   "F_α": "Hangabtriebskraft",
   "I": "Trägheitsmoment",
   "I_A": "Trägheitsmoment um den Auflagepunkt",
   "I_S": "Trägheitsmoment um die Schwerpunktsachse",
   "M": "Masse des rollenden Körpers",
   "P": "beliebiger Punkt des rollenden Körpers",
   "R": "Radius des rollenden Körpers",
   "a": "Beschleunigung",
   "a_S": "Beschleunigung des Schwerpunkts",
   "c_R": "Rollreibungsbeiwert",
   "g": "Fallbeschleunigung",
   "h": "Höhe",
   "k": "Formfaktor des Trägheitsmoments (I = k M R²)",
   "m": "Masse",
   "r": "Radius der Achse, auf die die Schnur gewickelt ist",
   "r_SP": "Vektor vom Schwerpunkt zum Punkt P",
   "s": "Weg entlang der Ebene",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_0": "Anfangsgeschwindigkeit",
   "v_A": "Geschwindigkeit des Auflagepunkts",
   "v_P": "Geschwindigkeit des Punkts P",
   "v_S": "Geschwindigkeit des Schwerpunkts",
   "v_f": "Endgeschwindigkeit",
   "x": "x-Koordinate (Rollrichtung)",
   "y": "y-Koordinate (Höhe)",
   "α": "Neigungswinkel der Ebene",
   "α_ω": "Winkelbeschleunigung",
   "μ_G": "Gleitreibungszahl",
   "μ_H": "Haftreibungszahl",
   "μ_r": "Rollreibungslänge",
   "π": "Kreiszahl π ≈ 3,14159",
   "φ": "Drehwinkel",
   "ω": "Winkelgeschwindigkeit"
  }
 },
 "ruhende-fluide": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p = \\frac{F}{A}"
    ],
    "grund": true,
    "html": "<p>Der Druck $p$ ist die Kraft $F$ geteilt durch die Fläche $A$, auf die sie drückt. Seine Einheit ist das Pascal, $1\\,\\mathrm{bar} = 10^5\\,\\mathrm{Pa}$.</p>",
    "name": "Druck",
    "tab": "verstehen",
    "titel": "Druck"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\rho = \\frac{m}{V}"
    ],
    "grund": true,
    "html": "<p>Die Dichte $\\rho$ sagt, wie viel Masse $m$ in einem Volumen $V$ steckt. Bei Wasser sind es $1000\\,\\mathrm{kg}$ pro Kubikmeter, bei Luft am Boden rund $1{,}2\\,\\mathrm{kg}$.</p>",
    "name": "Dichte",
    "tab": "verstehen",
    "titel": "Dichte"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p_2 = p_1 + \\rho g h"
    ],
    "grund": true,
    "html": "<p>Geht es um die Höhe $h$ tiefer, kommt zum Druck $p_1$ oben der Druck $\\rho g h$ hinzu. Er wächst mit der Dichte $\\rho$ der Flüssigkeit und mit der Fallbeschleunigung $g$, nicht aber mit der Form des Gefäßes.</p>",
    "name": "Hydrostatischer Druck",
    "tab": "verstehen",
    "titel": "Hydrostatischer Druck"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F_\\text{A} = \\rho_\\text{Fl}\\,g\\,V"
    ],
    "grund": true,
    "html": "<p>Die Auftriebskraft $F_\\text{A}$ ist das Gewicht der verdrängten Flüssigkeit: deren Dichte $\\rho_\\text{Fl}$ mal dem eingetauchten Volumen $V$ mal $g$.</p>",
    "name": "Archimedisches Prinzip",
    "tab": "verstehen",
    "titel": "Archimedisches Prinzip"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta E = \\gamma\\,\\Delta A"
    ],
    "grund": true,
    "html": "<p>Um die Oberfläche um $\\Delta A$ zu vergrößern, braucht man die Energie $\\Delta E$. Die Oberflächenspannung $\\gamma$ sagt, wie viel Energie das pro Quadratmeter kostet. Deshalb machen Tropfen ihre Oberfläche so klein wie möglich.</p>",
    "name": "Oberflächenspannung",
    "tab": "verstehen",
    "titel": "Oberflächenspannung"
   },
   {
    "abschnitt": "Luftdruck und barometrische Höhenformel",
    "art": "",
    "aus_text": true,
    "formeln": [
     "H = p_0/(\\rho_0 g)",
     "101\\,325\\,\\mathrm{Pa}/(1{,}225\\,\\mathrm{kg/m^3} \\cdot 9{,}81\\,\\mathrm{m/s^2}) \\approx 8{,}4\\,\\mathrm{km}"
    ],
    "html": "<p>In einer Atmosphäre mit überall gleicher Temperatur fällt der\nDruck exponentiell mit der Höhe. Die <em>Skalenhöhe</em>\n$H = p_0/(\\rho_0 g)$ beträgt für Luft\n$101\\,325\\,\\mathrm{Pa}/(1{,}225\\,\\mathrm{kg/m^3} \\cdot 9{,}81\\,\\mathrm{m/s^2}) \\approx 8{,}4\\,\\mathrm{km}$:\nAlle 8,4 km sinkt der Druck auf den $1/\\mathrm{e}$-ten Teil.</p>",
    "name": "Barometrische Höhenformel",
    "tab": "vertiefung",
    "titel": "Barometrische Höhenformel"
   },
   {
    "abschnitt": "Auftrieb und Archimedisches Prinzip",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\rho_\\text{K} = \\rho_\\text{Fl}"
    ],
    "html": "<p>Ein Körper in einem Fluid erfährt eine nach oben gerichtete\nAuftriebskraft, die gleich der Gewichtskraft des verdrängten Fluids\nist. Für $\\rho_\\text{K} \\gt \\rho_\\text{Fl}$ sinkt er, für\n$\\rho_\\text{K} = \\rho_\\text{Fl}$ schwebt er, für\n$\\rho_\\text{K} \\lt \\rho_\\text{Fl}$ steigt er auf.</p>",
    "name": "Archimedisches Prinzip",
    "tab": "vertiefung",
    "titel": "Archimedisches Prinzip"
   },
   {
    "abschnitt": "Oberflächenspannung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "p = p_0 + \\rho g h",
     "p = p_0\\,\\mathrm{e}^{-\\rho_0 g h/p_0}"
    ],
    "html": "<p>Hydrostatischer Druck: $p = p_0 + \\rho g h$ (inkompressibel).\nBarometrische Höhenformel: $p = p_0\\,\\mathrm{e}^{-\\rho_0 g h/p_0}$\n(isotherm). Auftrieb: $F_\\text{A} = \\rho_\\text{Fl}\\,g\\,V$, Eintauchanteil\neines schwimmenden Körpers $\\rho_\\text{K}/\\rho_\\text{Fl}$.\nOberflächenspannung: $\\Delta E = \\gamma\\,\\Delta A$.</p>",
    "name": "Oberflächenspannung",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "E": "Oberflächenenergie",
   "F": "Kraft",
   "F_A": "Auftriebskraft",
   "H": "Skalenhöhe der Atmosphäre",
   "L": "Breite des Drahtbügels",
   "R_E": "Erdradius",
   "V": "Volumen",
   "V_eingetaucht": "eingetauchtes Volumen",
   "e": "Eulersche Zahl",
   "g": "Fallbeschleunigung",
   "h": "Tiefe bzw. Höhe der Flüssigkeitssäule",
   "h_1": "Tiefe der Oberseite",
   "h_2": "Tiefe der Unterseite",
   "h′": "Höhe, über die integriert wird",
   "m": "Masse",
   "m_Fl": "Masse der verdrängten Flüssigkeit",
   "m_W": "Masse des verdrängten Wassers",
   "p": "Druck",
   "p_0": "Luftdruck am Erdboden",
   "p_1": "Druck an der Oberseite",
   "p_2": "Druck an der Unterseite",
   "p_G": "Druck im Gasbehälter",
   "p_atm": "äußerer Luftdruck",
   "r": "Radius",
   "w": "Massenanteil von Gold",
   "γ": "Oberflächenspannung",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "ρ_0": "Luftdichte am Erdboden",
   "ρ_Ag": "Dichte von Silber",
   "ρ_Au": "Dichte von Gold",
   "ρ_Fl": "Dichte der Flüssigkeit",
   "ρ_He": "Dichte von Helium",
   "ρ_K": "Dichte des Körpers",
   "ρ_L": "Dichte der Luft",
   "ρ_W": "Dichte von Wasser"
  }
 },
 "schall": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "c = \\sqrt{\\frac{K}{\\rho}}"
    ],
    "grund": true,
    "html": "<p>Wie schnell der Schall läuft, hängt davon ab, wie stark sich das\nMedium gegen Zusammendrücken wehrt (Kompressionsmodul $K$) und wie träge es ist (Dichte $\\rho$).</p>",
    "name": "Schallgeschwindigkeit",
    "tab": "verstehen",
    "titel": "Schallgeschwindigkeit"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\beta = 10\\,\\lg\\frac{I}{I_0}\\ \\mathrm{dB}"
    ],
    "grund": true,
    "html": "<p>Der Pegel $\\beta$ vergleicht die Intensität $I$ (Schallleistung pro Fläche)\nmit der Hörschwelle $I_0$. Durch den Logarithmus wird jede Verzehnfachung von $I$ zu 10 dB mehr.</p>",
    "name": "Schallpegel",
    "tab": "verstehen",
    "titel": "Schallpegel"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "f' = f\\,\\frac{c + v_B}{c - v_Q}"
    ],
    "grund": true,
    "html": "<p>Die gehörte Frequenz $f'$ hängt von der ausgesandten Frequenz $f$, der\nSchallgeschwindigkeit $c$ und den Geschwindigkeiten von Beobachter $v_B$ und Quelle $v_Q$ ab (positiv,\nwenn sie sich aufeinander zu bewegen).</p>",
    "name": "Doppler-Effekt",
    "tab": "verstehen",
    "titel": "Doppler-Effekt"
   },
   {
    "abschnitt": "Die Schallgeschwindigkeit in Gasen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "K = \\kappa p",
     "c = \\sqrt{\\kappa RT/M}"
    ],
    "html": "<p>Schall gehorcht der Wellengleichung mit $c = \\sqrt{K/\\rho}$. In\nGasen läuft er adiabatisch, $K = \\kappa p$, also\n$c = \\sqrt{\\kappa RT/M}$: unabhängig vom Druck, proportional zu\n$\\sqrt{T}$. In Luft bei $20\\,{}^\\circ\\mathrm{C}$ sind es\n$343\\,\\mathrm{m/s}$.</p>",
    "name": "Die Schallgeschwindigkeit in Gasen",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Intensität und Schallpegel",
    "art": "",
    "aus_text": true,
    "formeln": [
     "Z = \\rho c",
     "p_\\text{s} = Z u",
     "I = p_\\text{amp}^2/(2\\rho c)",
     "I_0 = 10^{-12}\\,\\mathrm{W/m^2}"
    ],
    "html": "<p>Schalldruck und Schallschnelle hängen über die Impedanz\n$Z = \\rho c$ zusammen, $p_\\text{s} = Z u$. Die Intensität ist\n$I = p_\\text{amp}^2/(2\\rho c)$, der Pegel\n$\\beta = 10\\lg(I/I_0)\\,\\mathrm{dB}$ mit\n$I_0 = 10^{-12}\\,\\mathrm{W/m^2}$. Doppelte Intensität:\n$+3\\,\\mathrm{dB}$, doppelter Abstand: $-6\\,\\mathrm{dB}$.</p>",
    "name": "Intensität und Schallpegel",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Vorbeifahrt und Echo",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta f \\approx 2fv/c"
    ],
    "html": "<p>Doppler-Effekt beim Schall, Geschwindigkeiten relativ zur Luft und\npositiv aufeinander zu: $f' = f\\,(c + v_B)/(c - v_Q)$. Eine bewegte\nQuelle verändert die Wellenlänge, ein bewegter Beobachter nur die\nRate, mit der er die Berge trifft. Beim Echo verdoppelt sich die\nVerschiebung näherungsweise, $\\Delta f \\approx 2fv/c$.</p>",
    "name": "Vorbeifahrt und Echo",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Schneller als der Schall",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\mathrm{Ma} = v_Q/c \\gt 1",
     "\\sin\\theta = 1/\\mathrm{Ma}"
    ],
    "html": "<p>Bei Überschall ($\\mathrm{Ma} = v_Q/c \\gt 1$) liegen die Wellenberge\nauf einem Kegel mit $\\sin\\theta = 1/\\mathrm{Ma}$. Er wandert mit der\nQuelle mit; wo er vorbeistreicht, hört man den Überschallknall.</p>",
    "name": "Schneller als der Schall",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche",
   "E": "Elastizitätsmodul",
   "F": "Kraft",
   "I": "Intensität",
   "I_0": "Bezugsintensität (Hörschwelle)",
   "I_1": "Intensität im Abstand r_1",
   "I_2": "Intensität im Abstand r_2",
   "K": "Kompressionsmodul",
   "L": "Länge der Pfeife",
   "M": "molare Masse",
   "N": "Anzahl der Schallquellen",
   "P": "Schallleistung der Quelle",
   "R": "universelle Gaskonstante",
   "T": "absolute Temperatur",
   "V": "Volumen",
   "Z": "Schallkennimpedanz",
   "c": "Schallgeschwindigkeit",
   "f": "Frequenz (beim Doppler-Effekt: f von der Quelle ausgesandt, f′ beim Beobachter gehört, f″ im Echo)",
   "f_1": "Frequenz vor dem Vorbeifahren",
   "f_2": "Frequenz nach dem Vorbeifahren",
   "h": "Flughöhe",
   "k": "Wellenzahl",
   "n": "Brechzahl",
   "p": "Druck des Gases (ohne Schall)",
   "p_amp": "Amplitude des Schalldrucks",
   "p_eff": "Effektivwert des Schalldrucks",
   "p_s": "Schalldruck (Abweichung vom Ruhedruck)",
   "r": "Abstand von der Quelle",
   "r_1": "erster Abstand",
   "r_2": "zweiter Abstand",
   "s": "Strecke",
   "t": "Zeit",
   "u": "Schallschnelle (Geschwindigkeit der Luftteilchen)",
   "u_amp": "Amplitude der Schallschnelle",
   "v": "Geschwindigkeit",
   "v_B": "Geschwindigkeit des Beobachters",
   "v_Q": "Geschwindigkeit der Quelle",
   "x": "waagrechter Abstand",
   "z": "Ort in Ausbreitungsrichtung",
   "α": "Winkel zwischen Bewegung und Blickrichtung",
   "β": "Schallpegel",
   "θ": "halber Öffnungswinkel des Machkegels",
   "κ": "Adiabatenexponent",
   "λ": "Wellenlänge",
   "λ′": "Wellenlänge, die beim Beobachter ankommt",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ξ": "Auslenkung einer Luftschicht aus der Ruhelage",
   "ξ_0": "Amplitude der Auslenkung",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "ω": "Kreisfrequenz",
   "ϑ": "Temperatur in Grad Celsius"
  }
 },
 "scheinkraefte": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F_\\text{Z} = m\\,\\omega^2 r_\\perp"
    ],
    "grund": true,
    "html": "<p>Die Kraft nach außen ist proportional zur Masse $m$ und zum Abstand $r_\\perp$ von der Drehachse. Die Winkelgeschwindigkeit $\\omega$ geht im Quadrat ein: Doppelt so schnell drehen heißt viermal so stark.</p>",
    "name": "Zentrifugalkraft",
    "tab": "verstehen",
    "titel": "Zentrifugalkraft"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "F_\\text{C} = 2m\\,\\omega\\,v'"
    ],
    "grund": true,
    "html": "<p>Die ablenkende Kraft ist umso größer, je schneller sich der Untergrund dreht ($\\omega$) und je schneller sich der Körper mit der Masse $m$ auf ihm bewegt ($v'$). Diese Form gilt, wenn die Bewegung quer zur Drehachse verläuft, wie beim Ball auf der Scheibe.</p>",
    "name": "Corioliskraft",
    "tab": "verstehen",
    "titel": "Corioliskraft"
   },
   {
    "abschnitt": "Das rotierende Bezugssystem",
    "art": "",
    "aus_text": false,
    "formeln": [
     "m\\,\\vec a' = \\vec F \\;+\\; \\underbrace{2m\\,\\vec v' \\times \\vec\\omega}_{\\text{Corioliskraft}} \\;+\\; \\underbrace{m\\,\\vec\\omega \\times (\\vec r \\times \\vec\\omega)}_{\\text{Zentrifugalkraft}}"
    ],
    "html": "$$ m\\,\\vec a' = \\vec F \\;+\\; \\underbrace{2m\\,\\vec v' \\times \\vec\\omega}_{\\text{Corioliskraft}} \\;+\\; \\underbrace{m\\,\\vec\\omega \\times (\\vec r \\times \\vec\\omega)}_{\\text{Zentrifugalkraft}} $$\n<p>Zu den echten Kräften $\\vec F$ kommen zwei Scheinkräfte, die es\nnur im rotierenden Bezugssystem gibt ($\\vec\\omega$ konstant\nvorausgesetzt).</p>",
    "name": "Bewegungsgleichung im rotierenden System",
    "tab": "vertiefung",
    "titel": "Bewegungsgleichung im rotierenden System"
   },
   {
    "abschnitt": "Wenn sich die Drehgeschwindigkeit ändert",
    "art": "",
    "aus_text": true,
    "formeln": [
     "m\\vec a' = \\vec F + 2m\\,\\vec v'\\times\\vec\\omega + m\\,\\vec\\omega\\times(\\vec r\\times\\vec\\omega)"
    ],
    "html": "<p>Im mit $\\vec\\omega$ rotierenden Bezugssystem gilt\n$m\\vec a' = \\vec F + 2m\\,\\vec v'\\times\\vec\\omega +\nm\\,\\vec\\omega\\times(\\vec r\\times\\vec\\omega)$. Zentrifugalkraft:\nBetrag $m\\omega^2 r_\\perp$, von der Achse weg, wirkt auf alles.\nCorioliskraft: Betrag $2m\\omega v'$ (für\n$\\vec v'\\perp\\vec\\omega$), senkrecht zur Bewegung, wirkt nur\nauf Bewegtes, verrichtet keine Arbeit. Beide verschwinden im\nInertialsystem.</p>",
    "name": "Wenn sich die Drehgeschwindigkeit ändert",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "beliebiger Vektor",
   "F": "Kraft",
   "F_C": "Corioliskraft",
   "F_Z": "Zentrifugalkraft",
   "R": "Erdradius am Äquator",
   "R_E": "Erdradius",
   "T": "Umlaufdauer (Drehdauer)",
   "T_Sterntag": "Dauer eines Sterntags",
   "a": "Beschleunigung",
   "a_B": "Beschleunigung des bewegten Systems",
   "a_O": "Ostbeschleunigung",
   "a_Z": "Zentrifugalbeschleunigung",
   "a′": "Beschleunigung im beschleunigten Bezugssystem",
   "g": "Fallbeschleunigung",
   "h": "Fallhöhe",
   "m": "Masse",
   "r": "Ortsvektor",
   "r_B": "Ort des Ursprungs des bewegten Systems",
   "r_⊥": "Abstand von der Drehachse",
   "r′": "Ortsvektor im beschleunigten Bezugssystem",
   "t": "Zeit",
   "u": "Laufgeschwindigkeit gegenüber der Station",
   "v": "Geschwindigkeit",
   "v_O": "Geschwindigkeit nach Osten",
   "v′": "Geschwindigkeit im beschleunigten Bezugssystem",
   "x_O": "Ablenkung nach Osten",
   "z": "Höhe der Wasseroberfläche",
   "z_0": "Höhe der Wasseroberfläche in der Mitte",
   "α": "Neigungswinkel der Wasseroberfläche",
   "θ": "Neigungswinkel der Kette",
   "π": "Kreiszahl π ≈ 3,14159",
   "φ": "geographische Breite",
   "ω": "Winkelgeschwindigkeit des rotierenden Systems"
  }
 },
 "schroedingergleichung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{i}\\hbar\\,\\frac{\\partial\\psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\,\\frac{\\partial^2\\psi}{\\partial x^2} + V\\,\\psi"
    ],
    "grund": true,
    "html": "<p>Links steht, wie schnell sich die Wellenfunktion mit der\nZeit ändert. Rechts stehen ihre Krümmung (sie gehört zur Bewegungsenergie) und die potentielle\nEnergie. Kennt man die Welle zu einem Zeitpunkt, legt die Gleichung fest, wie sie weiterläuft.</p>",
    "name": "Schrödingergleichung",
    "tab": "verstehen",
    "titel": "Schrödingergleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\rho = |\\psi|^2"
    ],
    "grund": true,
    "html": "<p>Das Betragsquadrat der Wellenfunktion sagt, wo\nman das Teilchen mit welcher Wahrscheinlichkeit findet.</p>",
    "name": "Aufenthaltswahrscheinlichkeit",
    "tab": "verstehen",
    "titel": "Aufenthaltswahrscheinlichkeit"
   },
   {
    "abschnitt": "Von der ebenen Welle zur Gleichung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm{i}\\hbar\\,\\frac{\\partial}{\\partial t}\\psi(\\vec{r},t) = \\hat{H}\\,\\psi(\\vec{r},t) , \\\\ \\hat{H} = -\\frac{\\hbar^2}{2m}\\,\\Delta + V(\\vec{r},t) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\mathrm{i}\\hbar\\,\\frac{\\partial}{\\partial t}\\psi(\\vec{r},t) = \\hat{H}\\,\\psi(\\vec{r},t) , \\\\ \\hat{H} = -\\frac{\\hbar^2}{2m}\\,\\Delta + V(\\vec{r},t) . \\end{gathered} $$\n<p>Der Hamilton-Operator $\\hat{H}$ entsteht aus der klassischen <a href=\"mechanik/hamilton.html\">Hamilton-Funktion</a> $H = p^2/2m + V$ durch die Ersetzung\n$\\vec{p} \\to \\hat{\\vec{p}} = (\\hbar/\\mathrm{i})\\nabla$. Er wirkt auf eine Funktion und liefert eine neue Funktion.</p>",
    "name": "Zeitabhängige Schrödingergleichung",
    "tab": "vertiefung",
    "titel": "Zeitabhängige Schrödingergleichung"
   },
   {
    "abschnitt": "Stationäre Zustände",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\left[-\\frac{\\hbar^2}{2m}\\,\\Delta + V(\\vec{r})\\right]\\varphi(\\vec{r}) = E\\,\\varphi(\\vec{r}) , \\\\ \\psi(\\vec{r},t) = \\varphi(\\vec{r})\\,\\mathrm{e}^{-\\mathrm{i}Et/\\hbar} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\left[-\\frac{\\hbar^2}{2m}\\,\\Delta + V(\\vec{r})\\right]\\varphi(\\vec{r}) = E\\,\\varphi(\\vec{r}) , \\\\ \\psi(\\vec{r},t) = \\varphi(\\vec{r})\\,\\mathrm{e}^{-\\mathrm{i}Et/\\hbar} . \\end{gathered} $$\n<p>Sie ist eine Eigenwertgleichung: $\\varphi$ ist Eigenfunktion des Hamilton-Operators, der Eigenwert $E$ ist die Energie des Zustands.</p>",
    "name": "Zeitunabhängige Schrödingergleichung",
    "tab": "vertiefung",
    "titel": "Zeitunabhängige Schrödingergleichung"
   }
  ],
  "symbole": {
   "A": "Amplitude der ebenen Welle (bei zwei Wellen: der nach rechts laufenden)",
   "B": "Amplitude der rücklaufenden ebenen Welle",
   "C": "Amplitude der abklingenden Lösung",
   "D": "Amplitude der anwachsenden Lösung",
   "E": "Energie",
   "E_0": "Grundzustandsenergie des Oszillators",
   "E_1": "Energie des Grundzustands",
   "E_2": "Energie des ersten angeregten Zustands",
   "E_3": "Energie des zweiten angeregten Zustands",
   "E_n": "Energie des n-ten Zustands",
   "F": "Querschnittsfläche des Strahls",
   "H": "Hamilton-Funktion bzw. Hamilton-Operator",
   "I": "Stromstärke",
   "L": "Breite des Kastens",
   "N": "Normierungskonstante bzw. Gesamtwahrscheinlichkeit",
   "T": "Periode der Schwingung",
   "U": "Beschleunigungsspannung",
   "V": "potentielle Energie (Potential)",
   "V_R": "Realteil des Potentials",
   "V_c": "konstante Verschiebung des Potentials",
   "a": "Breite der Potentialmulde",
   "b": "Breite der Gaußfunktion",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "c_1": "Gewicht des Grundzustands",
   "c_2": "Gewicht des ersten angeregten Zustands",
   "c_3": "Gewicht des zweiten angeregten Zustands",
   "c_n": "Gewicht (Koeffizient) des n-ten Zustands in der Überlagerung",
   "e": "Eulersche Zahl, e ≈ 2,718",
   "f": "zeitabhängiger Faktor beim Trennungsansatz",
   "h": "Plancksche Konstante, h = 6,626 · 10⁻³⁴ J s",
   "i": "imaginäre Einheit, i² = −1",
   "j": "Wahrscheinlichkeitsstromdichte",
   "k": "Wellenzahl, k = 2π/λ",
   "m": "Masse des Teilchens",
   "m_e": "Masse des Elektrons",
   "n": "Quantenzahl, Nummer des Zustands",
   "p": "Impuls",
   "r": "Ortsvektor",
   "t": "Zeit",
   "t_0": "Anfangszeitpunkt",
   "u": "dimensionslose Koordinate u = x/a",
   "v": "Geschwindigkeit",
   "x": "Ort (Koordinate)",
   "x_12": "Matrixelement des Ortes zwischen Zustand 1 und 2",
   "x_±": "klassische Umkehrpunkte",
   "ħ": "reduzierte Plancksche Konstante, ħ = h/(2π)",
   "Γ": "Zerfallsbreite (Imaginärteil des Potentials), Γ = ħ/τ",
   "κ": "Abklingkonstante im verbotenen Bereich",
   "λ": "Wellenlänge",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ": "Wahrscheinlichkeitsdichte |ψ|²",
   "τ": "Lebensdauer",
   "φ": "ortsabhängiger Teil der Wellenfunktion eines stationären Zustands",
   "φ_n": "n-te Eigenfunktion des Hamilton-Operators",
   "φ′": "Ableitung von φ (ortsabhängiger Teil der Wellenfunktion)",
   "φ′′": "zweite Ableitung von φ (ortsabhängiger Teil der Wellenfunktion)",
   "ψ": "Wellenfunktion",
   "ψ_1": "Wellenfunktion des Grundzustands bzw. erste Teillösung",
   "ψ_2": "Wellenfunktion des ersten angeregten Zustands bzw. zweite Teillösung",
   "ψ_3": "Wellenfunktion des zweiten angeregten Zustands",
   "ψ_n": "n-te Eigenfunktion",
   "ψ′": "Ableitung von ψ (Wellenfunktion)",
   "ω": "Kreisfrequenz",
   "◌̂": "als Operator"
  }
 },
 "schwarze-loecher": {
  "kaesten": [
   {
    "abschnitt": "Leben Schwarze Löcher ewig?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "R_\\text{S} = 2GM/c^2"
    ],
    "html": "<ul>\n<li>Ein Schwarzes Loch ist Masse innerhalb ihres eigenen\nSchwarzschild-Radius $R_\\text{S} = 2GM/c^2$. Aus dem\nEreignishorizont kommt nichts heraus, nicht einmal Licht.</li>\n<li>Weit draußen zieht es wie jede Masse. Nahe dran kreist Licht auf\nder Photonensphäre (1,5 $R_\\text{S}$), unterhalb von 3\n$R_\\text{S}$ gibt es keine stabile Bahn mehr.</li>\n<li>Man sieht Schwarze Löcher an rasenden Sternen, leuchtendem Gas,\nGravitationswellen und ihrem Schatten.</li>\n<li>Beim Hineinfallen sieht dich ein ferner Beobachter erstarren und\nverblassen. Kleine Löcher zerreißen dich vorher, große nicht.</li>\n<li>Hinter dem Horizont liegt die Mitte in der Zukunft. Was dort\npassiert, kann keine heutige Theorie sagen.</li>\n<li>Schwarze Löcher verdampfen durch Hawking-Strahlung, aber\nunvorstellbar langsam.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "G": "Gravitationskonstante",
   "L": "Körpergröße (Abstand Kopf–Füße)",
   "M": "Masse des Schwarzen Lochs",
   "M_⊙": "Sonnenmasse",
   "R_S": "Schwarzschild-Radius",
   "T": "Temperatur der Hawking-Strahlung",
   "a": "Beschleunigung",
   "c": "Lichtgeschwindigkeit",
   "k_B": "Boltzmann-Konstante",
   "r": "Abstand vom Mittelpunkt",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "mittlere Dichte innerhalb des Horizonts",
   "τ": "Eigenzeit (Zeit auf der Uhr des Fallenden)"
  }
 },
 "separation": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(x, t) = \\sum_{n=1}^\\infty b_n\\sin\\frac{n\\pi x}{L}\\,\\cos\\frac{n\\pi c\\,t}{L}"
    ],
    "grund": true,
    "html": "<p>Jeder\nSinusbogen schwingt mit seiner eigenen Frequenz; die Zahlen\n$b_n$ legt die Anfangsform fest.</p>",
    "name": "Saite, aus der Ruhe losgelassen",
    "tab": "verstehen",
    "titel": "Saite, aus der Ruhe losgelassen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "b_n = \\frac{2}{L}\\int_0^L u_0(x)\\,\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx"
    ],
    "grund": true,
    "html": "<p>Er misst, wie stark der\n$n$-te Sinusbogen in der Anfangsform $u_0$ steckt.</p>",
    "name": "Fourierkoeffizient",
    "tab": "verstehen",
    "titel": "Fourierkoeffizient"
   },
   {
    "abschnitt": "Fourierreihen",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} f(x) &\\sim \\frac{a_0}{2} + \\sum_{n=1}^\\infty\\bigl(a_n\\cos nx + b_n\\sin nx\\bigr) \\\\ &= \\sum_{k=-\\infty}^\\infty f_k\\,\\mathrm e^{\\mathrm ikx} \\end{aligned}",
     "\\begin{gathered} a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm dx, \\\\ b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm dx, \\\\ f_k = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm e^{-\\mathrm ikx}\\,\\mathrm dx . \\end{gathered}"
    ],
    "html": "$$ \\begin{aligned} f(x) &\\sim \\frac{a_0}{2} + \\sum_{n=1}^\\infty\\bigl(a_n\\cos nx + b_n\\sin nx\\bigr) \\\\ &= \\sum_{k=-\\infty}^\\infty f_k\\,\\mathrm e^{\\mathrm ikx} \\end{aligned} $$\n<p>mit den Fourierkoeffizienten</p>\n$$ \\begin{gathered} a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm dx, \\\\ b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm dx, \\\\ f_k = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm e^{-\\mathrm ikx}\\,\\mathrm dx . \\end{gathered} $$\n<p>Ist $f$ gerade, sind alle $b_n = 0$ (Kosinusreihe); ist $f$\nungerade, sind alle $a_n = 0$ (Sinusreihe).</p>",
    "name": "Fourierreihe",
    "tab": "vertiefung",
    "titel": "Definition (Fourierreihe)"
   },
   {
    "abschnitt": "Konvergenz: punktweise, gleichmäßig, im Mittel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\frac{1}{2\\pi}\\int_{-\\pi}^\\pi|f|^2\\,\\mathrm dx &= \\sum_{k=-\\infty}^\\infty|f_k|^2 \\\\ &= \\frac{a_0^2}{4} + \\frac12\\sum_{n=1}^\\infty\\bigl(a_n^2 + b_n^2\\bigr) . \\end{aligned}"
    ],
    "html": "<ul>\n<li><strong>Punktweise (Dirichlet):</strong> Ist $f$\n$2\\pi$-periodisch, stückweise stetig und hat in $x_0$ einseitige\nAbleitungen, so konvergiert die Fourierreihe in $x_0$ gegen\n$\\tfrac12\\bigl[f(x_0^+) + f(x_0^-)\\bigr]$, an Stetigkeitsstellen\nalso gegen $f(x_0)$.</li>\n<li><strong>Gleichmäßig:</strong> Ist $f$ periodisch und stetig\ndifferenzierbar, konvergiert die Reihe gleichmäßig gegen $f$.</li>\n<li><strong>Im quadratischen Mittel (Parseval):</strong> Für jede\nstückweise stetige periodische Funktion geht\n$\\int|f - S_N f|^2\\,\\mathrm dx \\to 0$, und\n$$ \\begin{aligned} \\frac{1}{2\\pi}\\int_{-\\pi}^\\pi|f|^2\\,\\mathrm dx &= \\sum_{k=-\\infty}^\\infty|f_k|^2 \\\\ &= \\frac{a_0^2}{4} + \\frac12\\sum_{n=1}^\\infty\\bigl(a_n^2 + b_n^2\\bigr) . \\end{aligned} $$</li>\n</ul>",
    "name": "Sätze zur Konvergenz",
    "tab": "vertiefung",
    "titel": "Sätze zur Konvergenz"
   },
   {
    "abschnitt": "Die Saite: Spektrum und Zupfstelle",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} u(x, t) &= \\sum_{n=1}^\\infty\\sin\\frac{n\\pi x}{L}\\bigl(a_n\\cos\\omega_nt + b_n\\sin\\omega_nt\\bigr), \\\\ \\omega_n &= \\frac{n\\pi c}{L} , \\\\ a_n &= \\frac{2}{L}\\int_0^L u_0\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx, \\\\ b_n &= \\frac{2}{L\\,\\omega_n}\\int_0^L u_1\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx . \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} u(x, t) &= \\sum_{n=1}^\\infty\\sin\\frac{n\\pi x}{L}\\bigl(a_n\\cos\\omega_nt + b_n\\sin\\omega_nt\\bigr), \\\\ \\omega_n &= \\frac{n\\pi c}{L} , \\\\ a_n &= \\frac{2}{L}\\int_0^L u_0\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx, \\\\ b_n &= \\frac{2}{L\\,\\omega_n}\\int_0^L u_1\\sin\\frac{n\\pi x}{L}\\,\\mathrm dx . \\end{aligned} $$",
    "name": "Eingespannte Saite",
    "tab": "vertiefung",
    "titel": "Eingespannte Saite"
   },
   {
    "abschnitt": "Laplace im Rechteck",
    "art": "",
    "aus_text": false,
    "formeln": [
     "u(x, y) = \\frac{4U}{\\pi}\\sum_{n\\ \\text{ungerade}}\\frac{1}{n}\\,\\sin\\frac{n\\pi x}{a}\\,\\frac{\\sinh(n\\pi y/a)}{\\sinh(n\\pi b/a)}"
    ],
    "html": "$$ u(x, y) = \\frac{4U}{\\pi}\\sum_{n\\ \\text{ungerade}}\\frac{1}{n}\\,\\sin\\frac{n\\pi x}{a}\\,\\frac{\\sinh(n\\pi y/a)}{\\sinh(n\\pi b/a)} $$\n<p>Sind mehrere Kanten heiß, addiert man solche Lösungen. Im Quader\ngeht es genauso mit zwei Sinusrichtungen und einem Sinus\nhyperbolicus in der dritten.</p>",
    "name": "Rechteck mit einer heißen Kante",
    "tab": "vertiefung",
    "titel": "Rechteck mit einer heißen Kante"
   }
  ],
  "symbole": {
   "A": "Konstante",
   "B": "Konstante",
   "C": "Konstante",
   "D": "Temperaturleitfähigkeit",
   "E": "elektrische Feldstärke",
   "E_n": "n-tes Energieniveau im Kasten",
   "L": "Länge der Saite bzw. des Stabs",
   "N": "Zahl der Glieder der Teilsumme",
   "R": "radialer Anteil im Produktansatz",
   "R′": "Ableitung von R (radialer Anteil im Produktansatz)",
   "R′′": "zweite Ableitung von R (radialer Anteil im Produktansatz)",
   "S_N": "N-te Teilsumme der Fourierreihe",
   "S′_N": "Ableitung der N-ten Teilsumme",
   "T": "Zeitanteil im Produktansatz",
   "T′": "Ableitung von T (Zeitanteil im Produktansatz)",
   "T′′": "zweite Ableitung von T (Zeitanteil im Produktansatz)",
   "U": "Randwert (Spannung bzw. Temperatur)",
   "X": "Ortsanteil im Produktansatz",
   "X′": "Ableitung von X (Ortsanteil im Produktansatz)",
   "X′_m": "Ableitung von X_m (Ortsanteil Nummer m)",
   "X′_n": "Ableitung von X_n (Ortsanteil Nummer n)",
   "X′′": "zweite Ableitung von X (Ortsanteil im Produktansatz)",
   "Y": "Anteil in y-Richtung",
   "Y′′": "zweite Ableitung von Y (Anteil in y-Richtung)",
   "a": "Breite des Rechtecks",
   "a_0": "doppelter Mittelwert der Funktion",
   "a_n": "Fourierkoeffizient (Kosinus) bzw. Amplitude der n-ten Eigenschwingung",
   "b": "Höhe des Rechtecks",
   "b_n": "Fourierkoeffizient (Sinus)",
   "b′_n": "Ableitung des Koeffizienten b_n nach der Zeit",
   "c": "Wellengeschwindigkeit",
   "e": "Eulersche Zahl",
   "f": "zu entwickelnde Funktion",
   "f_k": "komplexer Fourierkoeffizient",
   "f′": "Ableitung von f (zu entwickelnde Funktion)",
   "g": "Ableitung von f bzw. Hilfsfunktion",
   "h": "Auslenkung an der Zupfstelle",
   "i": "imaginäre Einheit",
   "k": "Summationsindex; in den Separationsansätzen: Wellenzahl (Wurzel aus λ)",
   "l": "zweiter Summationsindex",
   "n": "Nummer der Eigenschwingung bzw. des Reihenglieds",
   "p": "Abstand der Zupfstelle vom Ende",
   "q": "Quellterm",
   "r": "Abstand von der Kante bzw. vom Mittelpunkt",
   "s": "Integrationsvariable",
   "t": "Zeit",
   "u": "gesuchte Funktion (Auslenkung, Temperatur, Potential)",
   "u_0": "Anfangsprofil bzw. Anfangsauslenkung",
   "u_1": "Anfangsgeschwindigkeit",
   "v": "Lösung ohne die stationären Randwerte",
   "w": "stationäre Lösung (Endzustand)",
   "x": "Ort",
   "y": "zweite Ortskoordinate",
   "λ": "Separationskonstante (Eigenwert)",
   "λ_n": "n-ter Eigenwert",
   "π": "Kreiszahl",
   "φ": "Polarwinkel",
   "φ_1": "Öffnungswinkel des Keils",
   "ω_n": "Kreisfrequenz der n-ten Eigenschwingung"
  }
 },
 "skalarprodukte": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\langle x, y \\rangle = x_1 y_1 + \\dots + x_n y_n, \\\\ \\|x\\| = \\sqrt{\\langle x, x \\rangle} \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>So rechnet\nman im $\\mathbb R^n$; die Länge ist die Wurzel aus dem\nSkalarprodukt eines Vektors mit sich selbst.</p>",
    "name": "Standard-Skalarprodukt und Länge",
    "tab": "verstehen",
    "titel": "Standard-Skalarprodukt und Länge"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\|"
    ],
    "grund": true,
    "html": "<p>Das Skalarprodukt\nist nie größer als das Produkt der Längen. Deshalb kann man\n$\\cos\\varphi = \\langle x, y\\rangle / (\\|x\\|\\,\\|y\\|)$ als\nWinkel deuten.</p>",
    "name": "Cauchy-Schwarz-Ungleichung",
    "tab": "verstehen",
    "titel": "Cauchy-Schwarz-Ungleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\langle x, y \\rangle = x_1 \\overline{y_1} + \\dots + x_n \\overline{y_n}, \\qquad \\langle y, x \\rangle = \\overline{\\langle x, y \\rangle}"
    ],
    "grund": true,
    "html": "<p>Ein Faktor wird\nkonjugiert, damit jeder Vektor eine positive Länge hat.\nVertauschen konjugiert das Ergebnis.</p>",
    "name": "Komplexes Skalarprodukt",
    "tab": "verstehen",
    "titel": "Komplexes Skalarprodukt"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q^{\\mathsf T} Q = E, \\qquad U^\\dagger U = E"
    ],
    "grund": true,
    "html": "<p>Die Inverse\nist die Transponierte, im Komplexen die konjugiert\nTransponierte $U^\\dagger$. Solche Matrizen erhalten Längen und\nWinkel.</p>",
    "name": "Orthogonale und unitäre Matrizen",
    "tab": "verstehen",
    "titel": "Orthogonale und unitäre Matrizen"
   },
   {
    "abschnitt": "Skalarprodukte",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\langle \\lambda u + \\mu v, w \\rangle = \\lambda \\langle u, w \\rangle + \\mu \\langle v, w \\rangle",
     "\\langle v, w \\rangle = \\overline{\\langle w, v \\rangle}",
     "K = \\mathbb R",
     "K = \\mathbb C"
    ],
    "html": "<p>Ein <strong>Skalarprodukt</strong> auf $V$ ist eine Abbildung\n$\\langle\\cdot,\\cdot\\rangle\\colon V \\times V \\to K$ mit</p>\n<ol type=\"i\">\n<li>$\\langle \\lambda u + \\mu v, w \\rangle = \\lambda \\langle u, w \\rangle + \\mu \\langle v, w \\rangle$\n(linear im ersten Argument),</li>\n<li>$\\langle v, w \\rangle = \\overline{\\langle w, v \\rangle}$\n(symmetrisch für $K = \\mathbb R$, hermitesch für $K = \\mathbb C$),</li>\n<li>$\\langle v, v \\rangle \\gt 0$ für $v \\ne 0$ (positiv definit).</li>\n</ol>\n<p>$(V, \\langle\\cdot,\\cdot\\rangle)$ heißt <strong>euklidischer</strong>\nRaum für $K = \\mathbb R$ und <strong>unitärer</strong> Raum für\n$K = \\mathbb C$.</p>",
    "name": "Skalarprodukte",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Cauchy-Schwarz, Norm und Winkel",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "|\\langle v, w \\rangle|^2 \\le \\langle v, v \\rangle\\,\\langle w, w \\rangle ,"
    ],
    "html": "<p>Für alle $v, w \\in V$ gilt\n$$ |\\langle v, w \\rangle|^2 \\le \\langle v, v \\rangle\\,\\langle w, w \\rangle , $$\nmit Gleichheit genau dann, wenn $v$ und $w$ linear abhängig\nsind.</p>",
    "name": "Cauchy-Schwarz-Ungleichung",
    "tab": "vertiefung",
    "titel": "Satz (Cauchy-Schwarz-Ungleichung)"
   },
   {
    "abschnitt": "Cauchy-Schwarz, Norm und Winkel",
    "art": "Folgerung",
    "aus_text": false,
    "formeln": [
     "\\cos\\varphi = \\frac{\\langle v, w \\rangle}{\\|v\\|\\,\\|w\\|}",
     "\\langle v, w \\rangle = \\tfrac14\\left(\\|v + w\\|^2 - \\|v - w\\|^2\\right) ."
    ],
    "html": "<p>$\\|v\\| = \\sqrt{\\langle v, v\\rangle}$ ist eine Norm, und es gilt\n$|\\langle v, w\\rangle| \\le \\|v\\|\\,\\|w\\|$. Im reellen Fall ist der\n<strong>Winkel</strong> $\\varphi \\in [0, \\pi]$ zwischen\n$v, w \\ne 0$ durch\n$$ \\cos\\varphi = \\frac{\\langle v, w \\rangle}{\\|v\\|\\,\\|w\\|} $$\ndefiniert. Das Skalarprodukt ist durch die Norm bestimmt\n(Polarisationsformel, reell):\n$$ \\langle v, w \\rangle = \\tfrac14\\left(\\|v + w\\|^2 - \\|v - w\\|^2\\right) . $$</p>",
    "name": "Norm, Winkel, Polarisation",
    "tab": "vertiefung",
    "titel": "Folgerung (Norm, Winkel, Polarisation)"
   },
   {
    "abschnitt": "Orthogonalität und Orthonormalbasen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\langle v, w \\rangle = 0",
     "A^\\perp = \\{ v \\in V \\mid \\langle v, a \\rangle = 0 \\text{ für alle } a \\in A \\}",
     "\\langle e_i, e_j \\rangle = \\delta_{ij}"
    ],
    "html": "<p>$v$ und $w$ heißen <strong>orthogonal</strong>, $v \\perp w$, wenn\n$\\langle v, w \\rangle = 0$. Für $A \\subseteq V$ ist\n$A^\\perp = \\{ v \\in V \\mid \\langle v, a \\rangle = 0 \\text{ für alle } a \\in A \\}$\ndas <strong>orthogonale Komplement</strong>; es ist ein\nUntervektorraum. Eine Familie $(e_i)$ mit\n$\\langle e_i, e_j \\rangle = \\delta_{ij}$ heißt\n<strong>Orthonormalsystem</strong>, und ist sie eine Basis,\n<strong>Orthonormalbasis</strong> (ONB).</p>",
    "name": "Orthogonalität und Orthonormalbasen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Orthogonalität und Orthonormalbasen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x = \\sum_{i=1}^n \\langle x, e_i \\rangle\\, e_i, \\qquad \\|x\\|^2 = \\sum_{i=1}^n |\\langle x, e_i \\rangle|^2, \\\\ \\langle x, y \\rangle = \\sum_{i=1}^n \\langle x, e_i \\rangle\\,\\overline{\\langle y, e_i \\rangle} . \\end{gathered}"
    ],
    "html": "<p>Jedes Orthonormalsystem ist linear unabhängig. Ist\n$(e_1, \\dots, e_n)$ eine ONB, so gilt für alle $x, y \\in V$\n$$ \\begin{gathered} x = \\sum_{i=1}^n \\langle x, e_i \\rangle\\, e_i, \\qquad \\|x\\|^2 = \\sum_{i=1}^n |\\langle x, e_i \\rangle|^2, \\\\ \\langle x, y \\rangle = \\sum_{i=1}^n \\langle x, e_i \\rangle\\,\\overline{\\langle y, e_i \\rangle} . \\end{gathered} $$\nFür ein Orthonormalsystem $(e_1, \\dots, e_m)$, das keine Basis\nist, gilt die <strong>Besselsche Ungleichung</strong>\n$\\sum_{i=1}^m |\\langle x, e_i \\rangle|^2 \\le \\|x\\|^2$.</p>",
    "name": "Entwicklung, Parseval, Bessel",
    "tab": "vertiefung",
    "titel": "Satz (Entwicklung, Parseval, Bessel)"
   },
   {
    "abschnitt": "Orthogonale Projektion",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "P_W(v) = \\sum_{k=1}^m \\langle v, e_k \\rangle\\, e_k",
     "\\|v - w\\| \\ge \\|v - P_W(v)\\| \\quad\\text{für alle } w \\in W ."
    ],
    "html": "<p>$W \\subseteq V$ sei ein Untervektorraum mit ONB\n$(e_1, \\dots, e_m)$. Die Abbildung\n$$ P_W(v) = \\sum_{k=1}^m \\langle v, e_k \\rangle\\, e_k $$\nist linear, $P_W(v)$ liegt in $W$, $P_W$ ist auf $W$ die Identität, und\n$v - P_W(v) \\perp W$. Diese Eigenschaften legen $P_W$ eindeutig\nfest. $P_W(v)$ ist der Punkt von $W$ mit dem kleinsten Abstand zu\n$v$:\n$$ \\|v - w\\| \\ge \\|v - P_W(v)\\| \\quad\\text{für alle } w \\in W . $$</p>",
    "name": "Projektion und Bestapproximation",
    "tab": "vertiefung",
    "titel": "Satz (Projektion und Bestapproximation)"
   },
   {
    "abschnitt": "Das Gram-Schmidt-Verfahren",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "w_k = v_k - \\sum_{i=1}^{k-1} \\langle v_k, e_i \\rangle\\, e_i, \\qquad e_k = \\frac{w_k}{\\|w_k\\|} ."
    ],
    "html": "<p>Aus linear unabhängigen $v_1, v_2, \\dots$ erhält man ein\nOrthonormalsystem $e_1, e_2, \\dots$ mit\n$\\operatorname{span}(e_1, \\dots, e_k) = \\operatorname{span}(v_1, \\dots, v_k)$\nfür jedes $k$, nämlich\n$$ w_k = v_k - \\sum_{i=1}^{k-1} \\langle v_k, e_i \\rangle\\, e_i, \\qquad e_k = \\frac{w_k}{\\|w_k\\|} . $$\nInsbesondere hat jeder endlichdimensionale euklidische oder\nunitäre Raum eine ONB, und für jeden Untervektorraum gilt\n$V = W \\oplus W^\\perp$.</p>",
    "name": "Gram-Schmidt",
    "tab": "vertiefung",
    "titel": "Satz (Gram-Schmidt)"
   },
   {
    "abschnitt": "Linearformen als Skalarprodukte",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "\\ell(x) = \\langle x, y \\rangle"
    ],
    "html": "<p>Ist $\\dim V \\lt \\infty$, so gibt es zu jeder linearen Abbildung\n$\\ell\\colon V \\to K$ genau ein $y \\in V$ mit\n$\\ell(x) = \\langle x, y \\rangle$ für alle $x$.</p>",
    "name": "Darstellungssatz von Riesz, endlichdimensional",
    "tab": "vertiefung",
    "titel": "Satz (Darstellungssatz von Riesz, endlichdimensional)"
   },
   {
    "abschnitt": "Orthogonale und unitäre Abbildungen",
    "art": "Definition und Satz",
    "aus_text": true,
    "formeln": [
     "K = \\mathbb R",
     "K = \\mathbb C",
     "\\langle F v, F w \\rangle = \\langle v, w \\rangle",
     "\\|Fv\\| = \\|v\\|",
     "|\\lambda| = 1"
    ],
    "html": "<p>$V$ sei endlichdimensional. Eine lineare Abbildung $F\\colon V \\to V$ heißt\n<strong>orthogonal</strong> ($K = \\mathbb R$) bzw.\n<strong>unitär</strong> ($K = \\mathbb C$), wenn\n$\\langle F v, F w \\rangle = \\langle v, w \\rangle$ für alle $v, w$.\nDas gilt genau dann, wenn $\\|Fv\\| = \\|v\\|$ für alle $v$\n(Isometrie). Dann ist $F$ invertierbar, $F^{-1}$ ist wieder\northogonal bzw. unitär, und jeder Eigenwert hat $|\\lambda| = 1$.</p>",
    "name": "Orthogonale und unitäre Abbildungen",
    "tab": "vertiefung",
    "titel": "Definition und Satz"
   },
   {
    "abschnitt": "Orthogonale und unitäre Abbildungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm O(n) = \\{ Q \\mid Q^{\\mathsf T}Q = E \\}, \\\\ \\mathrm{SO}(n) = \\{ Q \\in \\mathrm O(n) \\mid \\det Q = 1 \\}, \\\\ \\mathrm U(n) = \\{ U \\mid U^\\dagger U = E \\}, \\\\ \\mathrm{SU}(n) = \\{ U \\in \\mathrm U(n) \\mid \\det U = 1 \\} \\end{gathered}"
    ],
    "html": "<p>Für $Q \\in \\mathbb R^{n \\times n}$ bzw. $U \\in \\mathbb C^{n \\times n}$\nsind äquivalent: Die Abbildung $x \\mapsto Qx$ ist orthogonal; die\nSpalten bilden eine ONB; die Zeilen bilden eine ONB;\n$Q^{\\mathsf T} Q = E$. Im Komplexen entsprechend mit\n$U^\\dagger = \\overline{U}^{\\mathsf T}$ und $U^\\dagger U = E$. Die\nGruppen\n$$ \\begin{gathered} \\mathrm O(n) = \\{ Q \\mid Q^{\\mathsf T}Q = E \\}, \\\\ \\mathrm{SO}(n) = \\{ Q \\in \\mathrm O(n) \\mid \\det Q = 1 \\}, \\\\ \\mathrm U(n) = \\{ U \\mid U^\\dagger U = E \\}, \\\\ \\mathrm{SU}(n) = \\{ U \\in \\mathrm U(n) \\mid \\det U = 1 \\} \\end{gathered} $$\nheißen orthogonale, spezielle orthogonale, unitäre und spezielle\nunitäre Gruppe. Es gilt $\\det Q = \\pm 1$ und $|\\det U| = 1$.</p>",
    "name": "Matrizen",
    "tab": "vertiefung",
    "titel": "Satz (Matrizen)"
   },
   {
    "abschnitt": "Orthogonale und unitäre Abbildungen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\operatorname{tr} Q = 1 + 2\\cos\\alpha ."
    ],
    "html": "<p>Jedes $Q \\in \\mathrm{SO}(3)$ ist eine Drehung um eine Achse\n$\\mathbb R n$ mit $Qn = n$ um einen Winkel $\\alpha$ mit\n$$ \\operatorname{tr} Q = 1 + 2\\cos\\alpha . $$\nJedes $Q \\in \\mathrm O(3)$ mit $\\det Q = -1$ ist $-1$ mal einer\nDrehung (Drehspiegelung).</p>",
    "name": "Drehungen im Raum",
    "tab": "vertiefung",
    "titel": "Satz (Drehungen im Raum)"
   }
  ],
  "symbole": {
   "A": "Matrix",
   "C": "Raum der stetigen Funktionen",
   "E": "Einheitsmatrix",
   "F": "lineare Abbildung V → V",
   "K": "Körper der Skalare (ℝ oder ℂ)",
   "L": "Länge der Saite",
   "M": "positiv definite Matrix (z. B. Massenmatrix)",
   "N": "Anzahl der Sinusformen in der Näherung",
   "P_W": "orthogonale Projektion auf W",
   "Q": "orthogonale Matrix",
   "U": "unitäre Matrix",
   "V": "Vektorraum",
   "W": "Untervektorraum",
   "X": "Orthonormalbasis",
   "a": "Vektor",
   "b": "Vektor",
   "c_i": "Koordinate bezüglich der Orthonormalbasis",
   "c_j": "Koeffizient",
   "e": "Eulersche Zahl",
   "e_1": "erster Vektor einer Orthonormalbasis",
   "e_2": "zweiter Vektor einer Orthonormalbasis",
   "e_i": "i-ter Vektor einer Orthonormalbasis",
   "e_j": "j-ter Vektor einer Orthonormalbasis",
   "e_k": "k-ter Vektor einer Orthonormalbasis",
   "e_k−1": "(k−1)-ter Vektor der Orthonormalbasis",
   "e_m": "letzter Vektor der Orthonormalbasis von W",
   "e_n": "letzter Vektor der Orthonormalbasis",
   "f": "Funktion",
   "g": "Funktion",
   "i": "Index bzw. imaginäre Einheit",
   "j": "Index",
   "k": "Index",
   "m": "Dimension von W",
   "n": "Dimension bzw. Nummer der Schwingungsform",
   "r": "Korrelationskoeffizient",
   "t": "Parameter bzw. Ort auf der Saite",
   "u": "Vektor",
   "v": "Vektor",
   "v_1": "erster Vektor der Ausgangsbasis",
   "v_2": "zweiter Vektor der Ausgangsbasis",
   "v_k": "k-ter Vektor der Ausgangsbasis",
   "w": "Vektor",
   "w_2": "zweiter orthogonalisierter Vektor",
   "w_k": "k-ter orthogonalisierter Vektor (noch nicht normiert)",
   "x": "Vektor bzw. x-Achse",
   "x_1": "erste Koordinate von x",
   "x_2": "zweite Koordinate von x",
   "x_3": "dritte Koordinate von x",
   "x_i": "i-te Koordinate von x",
   "x_j": "j-te Koordinate von x",
   "x_n": "letzte Koordinate von x",
   "y": "Vektor bzw. y-Achse",
   "y_1": "erste Koordinate von y",
   "y_2": "zweite Koordinate von y",
   "y_i": "i-te Koordinate von y",
   "y_j": "j-te Koordinate von y",
   "y_n": "letzte Koordinate von y",
   "y′": "zweiter Vektor, der dieselbe Eigenschaft hat wie y",
   "y′_0": "Ableitung der Auslenkung y₀, also die Steigung der Saite",
   "z": "Vektor bzw. komplexe Zahl bzw. z-Achse",
   "α": "Drehwinkel",
   "δ_ij": "Kronecker-Delta (1 für i = j, sonst 0)",
   "λ": "Eigenwert bzw. Zahl",
   "μ": "Zahl",
   "π": "Kreiszahl",
   "φ": "Winkel zwischen zwei Vektoren",
   "ϑ": "Winkel zur Achse"
  }
 },
 "sonne": {
  "kaesten": [
   {
    "abschnitt": "Wie lange leuchtet die Sonne noch?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Die Sonne ist eine Gaskugel im Gleichgewicht: Die Schwerkraft\ndrückt nach innen, der Gasdruck hält dagegen.</li>\n<li>Im Kern verschmelzen bei 15 Millionen Grad Wasserstoffkerne zu\nHelium. Möglich macht das der Tunneleffekt; weil der erste Schritt\ndie schwache Wechselwirkung braucht, läuft die Fusion sehr langsam.</li>\n<li>Dabei werden pro Sekunde gut vier Millionen Tonnen Masse zu\nEnergie, nach $E = mc^2$.</li>\n<li>Die Energie braucht in einer Irrfahrt Zehntausende von Jahren nach\naußen, zuletzt trägt sie brodelndes Gas an die Oberfläche. Von dort\nsind es 8 Minuten 17 Sekunden bis zur Erde.</li>\n<li>Neutrinos und die Schwingungen der Oberfläche zeigen, dass das\nSonnenmodell stimmt.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "E": "Energie",
   "L_⊙": "Leuchtkraft der Sonne, 3,83 · 10²⁶ W",
   "M_⊙": "Sonnenmasse, 1,99 · 10³⁰ kg",
   "N": "Anzahl der Schritte",
   "R": "Strecke vom Kern bis zur Konvektionszone",
   "c": "Lichtgeschwindigkeit",
   "e": "Energie pro Kilogramm Brennstoff (Heizwert)",
   "l": "mittlere Schrittweite des Lichts zwischen zwei Stößen",
   "m": "Masse",
   "r": "Abstand Sonne–Erde",
   "t": "Zeit",
   "π": "Kreiszahl π ≈ 3,14159"
  }
 },
 "spaltung-fusion": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = \\left(m_\\text{vorher} - m_\\text{nachher}\\right)c^2"
    ],
    "grund": true,
    "html": "<p>Die frei werdende Energie ist die Masse, die bei der Reaktion verschwindet, mal $c^2$. Positives\n$Q$ heißt: Die Reaktion liefert Energie.</p>",
    "name": "Q-Wert",
    "tab": "verstehen",
    "titel": "Q-Wert"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "{}^{235}\\mathrm{U} + n \\;\\to\\; {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + 3\\,n"
    ],
    "grund": true,
    "html": "<p>Das Neutron spaltet den Urankern in zwei mittelschwere Kerne und drei neue\nNeutronen.</p>",
    "name": "Eine typische Spaltung",
    "tab": "verstehen",
    "titel": "Eine typische Spaltung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "{}^{2}\\mathrm{H} + {}^{3}\\mathrm{H} \\;\\to\\; {}^{4}\\mathrm{He} + n + 17{,}6\\,\\mathrm{MeV}"
    ],
    "grund": true,
    "html": "<p>Die Reaktion, mit der Fusionskraftwerke arbeiten sollen. Vier Fünftel der Energie\nträgt das Neutron davon.</p>",
    "name": "Deuterium-Tritium-Fusion",
    "tab": "verstehen",
    "titel": "Deuterium-Tritium-Fusion"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "4\\,p \\;\\to\\; {}^{4}\\mathrm{He} + 2\\,\\mathrm{e}^+ + 2\\,\\nu_e + 26{,}7\\,\\mathrm{MeV}"
    ],
    "grund": true,
    "html": "<p>Über mehrere Zwischenschritte werden aus vier Protonen ein Heliumkern, zwei\nPositronen und zwei Neutrinos. In den 26,7&nbsp;MeV steckt auch die Energie, die frei wird, wenn sich die Positronen mit Elektronen\nvernichten.</p>",
    "name": "Wasserstoffbrennen der Sonne",
    "tab": "verstehen",
    "titel": "Wasserstoffbrennen der Sonne"
   },
   {
    "abschnitt": "Spaltung im Tröpfchenmodell",
    "art": "",
    "aus_text": false,
    "formeln": [
     "x = \\frac{a_C}{2a_S}\\,\\frac{Z^2}{A}, \\qquad \\left(\\frac{Z^2}{A}\\right)_\\text{krit} = \\frac{2a_S}{a_C} \\approx 50"
    ],
    "html": "$$ x = \\frac{a_C}{2a_S}\\,\\frac{Z^2}{A}, \\qquad \\left(\\frac{Z^2}{A}\\right)_\\text{krit} = \\frac{2a_S}{a_C} \\approx 50 $$\n<p>Für $x \\lt 1$ schützt eine Spaltbarriere den Kern; sie wird mit wachsendem $x$ niedriger und verschwindet bei $x = 1$.</p>",
    "name": "Spaltbarkeit im Tröpfchenmodell",
    "tab": "vertiefung",
    "titel": "Spaltbarkeit im Tröpfchenmodell"
   },
   {
    "abschnitt": "Fusion: Coulomb-Wall und Gamow-Fenster",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\text{Beitrag zur Rate} \\;\\propto\\; \\exp\\!\\left(-\\frac{E}{kT} - \\sqrt{\\frac{E_G}{E}}\\right), \\\\ E_0 = \\left(\\frac{E_G\\,(kT)^2}{4}\\right)^{1/3} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\text{Beitrag zur Rate} \\;\\propto\\; \\exp\\!\\left(-\\frac{E}{kT} - \\sqrt{\\frac{E_G}{E}}\\right), \\\\ E_0 = \\left(\\frac{E_G\\,(kT)^2}{4}\\right)^{1/3} \\end{gathered} $$\n<p>Fusion geschieht fast nur in einem schmalen Energiebereich um $E_0$, weit über der mittleren thermischen Energie und weit unter\ndem Coulomb-Wall.</p>",
    "name": "Gamow-Fenster",
    "tab": "vertiefung",
    "titel": "Gamow-Fenster"
   },
   {
    "abschnitt": "Fusion auf der Erde",
    "art": "",
    "aus_text": false,
    "formeln": [
     "n\\,T\\,\\tau_E \\gtrsim 3 \\cdot 10^{21}\\,\\mathrm{keV\\,s\\,m^{-3}}"
    ],
    "html": "$$ n\\,T\\,\\tau_E \\gtrsim 3 \\cdot 10^{21}\\,\\mathrm{keV\\,s\\,m^{-3}} $$\n<p>Dichte mal Temperatur mal Einschlusszeit muss groß genug sein, damit die Fusion das Plasma selbst heiß hält.</p>",
    "name": "Lawson-Kriterium (Tripelprodukt)",
    "tab": "vertiefung",
    "titel": "Lawson-Kriterium (Tripelprodukt)"
   }
  ],
  "symbole": {
   "A": "Massenzahl (Zahl der Nukleonen); in A(a,b)B: Zielkern",
   "B": "Bindungsenergie des Kerns; in A(a,b)B: Restkern",
   "E": "Energie",
   "E_0": "Lage des Gamow-Maximums",
   "E_C": "Coulomb-Energie des Kerns",
   "E_G": "Gamow-Energie",
   "E_S": "Oberflächenenergie des Kerns",
   "E_f": "Höhe der Spaltbarriere",
   "E_n": "kinetische Energie des Neutrons",
   "E_α": "kinetische Energie des Alphateilchens",
   "L": "Leuchtkraft der Sonne",
   "N": "Neutronenzahl; in der Kettenreaktion: Zahl der Neutronen",
   "N_0": "Neutronenzahl zu Beginn",
   "P": "Leistung",
   "P_0": "Leistung vor dem Abschalten",
   "Q": "Q-Wert: bei der Reaktion frei werdende Energie",
   "R": "Kernradius",
   "S_n": "Neutronen-Separationsenergie (Bindung des letzten Neutrons)",
   "T": "Temperatur bzw. thermische Energie kT des Plasmas; als T(E): Tunnelwahrscheinlichkeit",
   "T_th": "Schwellenenergie (kinetische Energie des Geschosses)",
   "V_C": "Coulomb-Energie zweier Kerne (Coulomb-Wall)",
   "X": "unbekannter Kern",
   "Z": "Ordnungszahl (Zahl der Protonen)",
   "Z_1": "Ladungszahl des ersten Stoßpartners",
   "Z_2": "Ladungszahl des zweiten Stoßpartners",
   "a": "Geschoss einer Kernreaktion",
   "a_A": "Asymmetrie-Koeffizient der Massenformel",
   "a_C": "Coulomb-Koeffizient der Massenformel (0,71 MeV)",
   "a_P": "Paarungs-Koeffizient der Massenformel",
   "a_S": "Oberflächen-Koeffizient der Massenformel (17,7 MeV)",
   "a_V": "Volumen-Koeffizient der Massenformel",
   "b": "leichtes auslaufendes Teilchen einer Kernreaktion",
   "c": "Lichtgeschwindigkeit",
   "d": "Deuteron (Kern des Deuteriums)",
   "e": "Elementarladung; als e⁺: Positron; in Exponenten und als Faktor: Eulersche Zahl",
   "f": "thermischer Nutzungsfaktor (Anteil der thermischen Neutronen, die im Brennstoff absorbiert werden)",
   "k": "Multiplikationsfaktor (Neutronen der nächsten Generation pro Neutron); in kT: Boltzmann-Konstante",
   "m": "Masse",
   "m_1": "Masse des Geschosses",
   "m_2": "Masse des ruhenden Zielkerns",
   "m_r": "reduzierte Masse der Stoßpartner",
   "n": "Neutron; im Plasma: Teilchendichte",
   "p": "Proton; im Vierfaktor: Wahrscheinlichkeit, den Resonanzeinfang zu überstehen",
   "p′": "gestreutes Proton, nach dem Stoß",
   "r": "Abstand der Kernmittelpunkte",
   "t": "Zeit",
   "v": "Relativgeschwindigkeit",
   "x": "Spaltbarkeitsparameter",
   "α": "Alphateilchen (Heliumkern); sonst Feinstrukturkonstante",
   "β": "Anteil der verzögerten Neutronen",
   "γ": "Gammaquant",
   "ε": "Verformung (Dehnung) des Kerns; in der Vierfaktorformel: Faktor der schnellen Spaltung",
   "ε_0": "elektrische Feldkonstante",
   "η": "Neutronen pro im Brennstoff absorbiertem Neutron",
   "ν": "mittlere Zahl der Neutronen pro Spaltung; als ν_e: Elektron-Neutrino",
   "ν_e": "Elektron-Neutrino",
   "ξ": "mittlerer Energieverlust pro Stoß (logarithmisch)",
   "π": "Kreiszahl",
   "σ": "Wirkungsquerschnitt",
   "σ_f": "Wirkungsquerschnitt für Spaltung",
   "σ_γ": "Wirkungsquerschnitt für Neutroneneinfang",
   "τ": "Generationszeit; beim Plasma: Energieeinschlusszeit",
   "τ_E": "Energieeinschlusszeit des Plasmas"
  }
 },
 "spektralsatz": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec L = I\\,\\vec\\omega"
    ],
    "grund": true,
    "html": "<p>Die Matrix\n$I$ macht aus der Winkelgeschwindigkeit den Drehimpuls. Nur\nwenn $\\vec\\omega$ ein Eigenvektor von $I$ ist, sind beide\nparallel.</p>",
    "name": "Drehimpuls und Trägheitstensor",
    "tab": "verstehen",
    "titel": "Drehimpuls und Trägheitstensor"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A = A^{\\mathsf T} \\;\\Longrightarrow\\; S^{\\mathsf T} A\\, S = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)"
    ],
    "grund": true,
    "html": "<p>Zu jeder symmetrischen Matrix\ngibt es eine Drehung $S$, deren Spalten senkrechte\nEigenvektoren sind. In diesen Achsen bleibt nur die Diagonale\nübrig.</p>",
    "name": "Spektralsatz",
    "tab": "verstehen",
    "titel": "Spektralsatz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "x^{\\mathsf T} A\\, x = \\lambda_1 y_1^2 + \\lambda_2 y_2^2, \\qquad y = S^{\\mathsf T} x"
    ],
    "grund": true,
    "html": "<p>In den\nKoordinaten längs der Eigenvektoren verschwindet der\ngemischte Term, die Eigenwerte stehen vor den Quadraten.</p>",
    "name": "Hauptachsentransformation",
    "tab": "verstehen",
    "titel": "Hauptachsentransformation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A = \\sum_{j} \\lambda_j P_j"
    ],
    "grund": true,
    "html": "<p>$P_j$ projiziert senkrecht\nauf die Eigenrichtungen zum Eigenwert $\\lambda_j$. In der\nQuantenmechanik gibt $P_j$ an, mit welcher Wahrscheinlichkeit\nder Messwert $\\lambda_j$ herauskommt.</p>",
    "name": "Spektralzerlegung",
    "tab": "verstehen",
    "titel": "Spektralzerlegung"
   },
   {
    "abschnitt": "Die adjungierte Abbildung",
    "art": "Satz und Definition",
    "aus_text": false,
    "formeln": [
     "\\langle F v, w \\rangle = \\langle v, F^\\dagger w \\rangle \\qquad \\text{für alle } v, w \\in V ."
    ],
    "html": "<p>Zu jeder linearen Abbildung $F \\colon V \\to V$ gibt es genau eine\nlineare Abbildung $F^\\dagger \\colon V \\to V$, die\n<strong>adjungierte Abbildung</strong>, mit\n$$ \\langle F v, w \\rangle = \\langle v, F^\\dagger w \\rangle \\qquad \\text{für alle } v, w \\in V . $$\nIst $A$ die Matrix von $F$ bezüglich einer Orthonormalbasis, so\nist $A^\\dagger$ die Matrix von $F^\\dagger$. Es gelten\n$(F + G)^\\dagger = F^\\dagger + G^\\dagger$,\n$(\\lambda F)^\\dagger = \\overline\\lambda\\,F^\\dagger$,\n$(F G)^\\dagger = G^\\dagger F^\\dagger$ und\n$(F^\\dagger)^\\dagger = F$.</p>",
    "name": "Die adjungierte Abbildung",
    "tab": "vertiefung",
    "titel": "Satz und Definition"
   },
   {
    "abschnitt": "Selbstadjungierte Abbildungen",
    "art": "Definition und Satz",
    "aus_text": true,
    "formeln": [
     "F^\\dagger = F",
     "\\langle F v, w \\rangle = \\langle v, F w \\rangle",
     "A^{\\mathsf T} = A",
     "A^\\dagger = A"
    ],
    "html": "<p>$F$ heißt <strong>selbstadjungiert</strong>, wenn\n$F^\\dagger = F$, also\n$\\langle F v, w \\rangle = \\langle v, F w \\rangle$ für alle\n$v, w$. Bezüglich einer Orthonormalbasis ist das gleichwertig\ndazu, dass die Matrix <strong>symmetrisch</strong>\n($A^{\\mathsf T} = A$, reell) bzw. <strong>hermitesch</strong>\n($A^\\dagger = A$, komplex) ist. Für selbstadjungiertes $F$ gilt:</p>\n<ol type=\"i\">\n<li>Alle Eigenwerte sind reell.</li>\n<li>Eigenvektoren zu verschiedenen Eigenwerten stehen\nsenkrecht.</li>\n</ol>",
    "name": "Selbstadjungierte Abbildungen",
    "tab": "vertiefung",
    "titel": "Definition und Satz"
   },
   {
    "abschnitt": "Der Spektralsatz",
    "art": "Lemma",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $F$ selbstadjungiert und $W \\subseteq V$ ein\n$F$-invarianter Unterraum ($F(W) \\subseteq W$), so ist auch das\northogonale Komplement $W^\\perp$ invariant.</p>",
    "name": "Der Spektralsatz",
    "tab": "vertiefung",
    "titel": "Lemma"
   },
   {
    "abschnitt": "Der Spektralsatz",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} S^{-1} A\\, S = S^\\dagger A\\, S = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n), \\\\ \\lambda_i \\in \\mathbb R . \\end{gathered}"
    ],
    "html": "<p>Ist $F$ selbstadjungiert auf einem endlichdimensionalen\neuklidischen oder unitären Raum $V$, so besitzt $V$ eine\nOrthonormalbasis aus Eigenvektoren von $F$. In Matrizen: Zu jeder\nsymmetrischen Matrix $A \\in \\mathbb R^{n \\times n}$ gibt es eine\northogonale Matrix $S$, zu jeder hermiteschen Matrix\n$A \\in \\mathbb C^{n \\times n}$ eine unitäre Matrix $S$ mit\n$$ \\begin{gathered} S^{-1} A\\, S = S^\\dagger A\\, S = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n), \\\\ \\lambda_i \\in \\mathbb R . \\end{gathered} $$\nDie Spalten von $S$ bilden eine Orthonormalbasis aus\nEigenvektoren.</p>",
    "name": "Spektralsatz",
    "tab": "vertiefung",
    "titel": "Satz (Spektralsatz)"
   },
   {
    "abschnitt": "Spektralzerlegung und Funktionen von Matrizen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} A = \\sum_{j=1}^m \\lambda_j P_j, \\qquad \\sum_{j=1}^m P_j = E, \\\\ P_j P_k = \\delta_{jk} P_j . \\end{gathered}"
    ],
    "html": "<p>Für selbstadjungiertes $A$ gilt\n$$ \\begin{gathered} A = \\sum_{j=1}^m \\lambda_j P_j, \\qquad \\sum_{j=1}^m P_j = E, \\\\ P_j P_k = \\delta_{jk} P_j . \\end{gathered} $$\nFür jede Funktion $f$, die auf den Eigenwerten definiert ist,\nsetzt man $f(A) = \\sum_j f(\\lambda_j) P_j$. Für Polynome und\nPotenzreihen stimmt das mit dem Einsetzen von $A$ überein, etwa\n$A^k = \\sum_j \\lambda_j^k P_j$ und\n$e^{A} = \\sum_j e^{\\lambda_j} P_j$.</p>",
    "name": "Spektralzerlegung",
    "tab": "vertiefung",
    "titel": "Satz (Spektralzerlegung)"
   },
   {
    "abschnitt": "Normale Matrizen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "A A^\\dagger = A^\\dagger A",
     "A^\\dagger = A",
     "A^\\dagger = -A",
     "A^\\dagger = A^{-1}"
    ],
    "html": "<p>Eine Matrix $A \\in \\mathbb C^{n \\times n}$ heißt\n<strong>normal</strong>, wenn $A A^\\dagger = A^\\dagger A$. Es\ngilt: $A$ ist genau dann unitär diagonalisierbar (es gibt eine\nOrthonormalbasis aus Eigenvektoren), wenn $A$ normal ist.\nHermitesche ($A^\\dagger = A$, Eigenwerte reell),\nantihermitesche ($A^\\dagger = -A$, Eigenwerte rein imaginär)\nund unitäre Matrizen ($A^\\dagger = A^{-1}$, Eigenwerte vom\nBetrag $1$) sind normal.</p>",
    "name": "Normale Matrizen",
    "tab": "vertiefung",
    "titel": "Satz (normale Matrizen)"
   },
   {
    "abschnitt": "Quadratische Formen und Hauptachsen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "q(x) = \\lambda_1 y_1^2 + \\dots + \\lambda_n y_n^2 ."
    ],
    "html": "<p>Ist $S$ orthogonal mit $S^{\\mathsf T} A S = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$,\nso gilt in den Koordinaten $y = S^{\\mathsf T} x$\n$$ q(x) = \\lambda_1 y_1^2 + \\dots + \\lambda_n y_n^2 . $$\nDie Spalten von $S$ heißen <strong>Hauptachsen</strong> von $q$.\nFür $n = 2$ und $q(x) = 1$ entsteht</p>\n<ul>\n<li>eine Ellipse mit den Halbachsen $1/\\sqrt{\\lambda_1}$ und\n$1/\\sqrt{\\lambda_2}$, wenn beide Eigenwerte positiv sind,</li>\n<li>eine Hyperbel, wenn die Eigenwerte verschiedene Vorzeichen\nhaben,</li>\n<li>ein Paar paralleler Geraden, wenn ein Eigenwert null und der\nandere positiv ist, sonst die leere Menge.</li>\n</ul>",
    "name": "Hauptachsentransformation",
    "tab": "vertiefung",
    "titel": "Satz (Hauptachsentransformation)"
   },
   {
    "abschnitt": "Quadratische Formen und Hauptachsen",
    "art": "Definition und Satz",
    "aus_text": true,
    "formeln": [
     "k = 1, \\dots, n"
    ],
    "html": "<p>Die symmetrische Matrix $A$ heißt <strong>positiv definit</strong>,\nwenn $x^{\\mathsf T}Ax \\gt 0$ für alle $x \\ne 0$, positiv\nsemidefinit bei $\\ge 0$, negativ (semi)definit entsprechend und\nsonst <strong>indefinit</strong>. Es gilt:</p>\n<ol type=\"i\">\n<li>$A$ ist genau dann positiv definit, wenn alle Eigenwerte\npositiv sind.</li>\n<li>(Hauptminorenkriterium) $A$ ist genau dann positiv\ndefinit, wenn alle Determinanten $\\Delta_k$ der linken oberen\n$k \\times k$-Teilmatrizen positiv sind, $k = 1, \\dots, n$.</li>\n</ol>",
    "name": "Definitheit",
    "tab": "vertiefung",
    "titel": "Definition und Satz (Definitheit)"
   },
   {
    "abschnitt": "Quadratische Formen und Hauptachsen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Für jede invertierbare Matrix $T$ hat $T^{\\mathsf T} A\\,T$\nebenso viele positive, negative und verschwindende Eigenwerte\nwie $A$. Diese Anzahlen, die <strong>Signatur</strong>, hängen\nalso nur von der quadratischen Form ab, nicht von der Basis.</p>",
    "name": "Trägheitssatz von Sylvester",
    "tab": "vertiefung",
    "titel": "Satz (Trägheitssatz von Sylvester)"
   },
   {
    "abschnitt": "Der Rayleigh-Quotient",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\lambda_\\text{min} \\le R(x) = \\frac{\\langle A x, x \\rangle}{\\langle x, x \\rangle} \\le \\lambda_\\text{max} ,"
    ],
    "html": "<p>Für selbstadjungiertes $A$ mit den Eigenwerten\n$\\lambda_\\text{min} = \\lambda_1 \\le \\dots \\le \\lambda_n = \\lambda_\\text{max}$\nund $x \\ne 0$ gilt\n$$ \\lambda_\\text{min} \\le R(x) = \\frac{\\langle A x, x \\rangle}{\\langle x, x \\rangle} \\le \\lambda_\\text{max} , $$\nmit Gleichheit genau dann, wenn $x$ Eigenvektor zu\n$\\lambda_\\text{min}$ bzw. $\\lambda_\\text{max}$ ist.</p>",
    "name": "Rayleigh-Quotient",
    "tab": "vertiefung",
    "titel": "Satz (Rayleigh-Quotient)"
   },
   {
    "abschnitt": "Kommutierende Matrizen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Zwei selbstadjungierte Abbildungen $A$ und $B$ besitzen genau\ndann eine gemeinsame Orthonormalbasis aus Eigenvektoren, wenn\nsie vertauschen, $AB = BA$.</p>",
    "name": "Simultane Diagonalisierung",
    "tab": "vertiefung",
    "titel": "Satz (simultane Diagonalisierung)"
   }
  ],
  "symbole": {
   "A": "Matrix (meist symmetrisch bzw. hermitesch)",
   "B": "Matrix",
   "D": "Diagonalmatrix der Eigenwerte",
   "E": "Einheitsmatrix",
   "E_j": "j-ter Energieeigenwert",
   "E_rot": "Rotationsenergie",
   "F": "lineare Abbildung V → V",
   "G": "lineare Abbildung V → V",
   "H": "Hamilton-Operator (Energie)",
   "I": "Trägheitstensor (3×3-Matrix)",
   "K": "Körper der Skalare (ℝ oder ℂ)",
   "L": "Drehimpuls",
   "M": "Massenmatrix",
   "P": "orthogonale Projektion",
   "P_j": "orthogonale Projektion auf den j-ten Eigenraum",
   "R": "Rayleigh-Quotient",
   "S": "orthogonale bzw. unitäre Matrix aus Eigenvektoren",
   "T": "invertierbare Matrix (Koordinatenwechsel)",
   "V": "Vektorraum mit Skalarprodukt bzw. potentielle Energie",
   "W": "Untervektorraum",
   "a": "Matrixeintrag",
   "b": "Matrixeintrag",
   "c": "Matrixeintrag bzw. Lichtgeschwindigkeit",
   "c_i": "Koordinate bezüglich der Eigenbasis",
   "e": "Eulersche Zahl",
   "e_1": "erster Vektor der Orthonormalbasis",
   "e_2": "zweiter Vektor der Orthonormalbasis",
   "e_i": "i-ter Vektor der Orthonormalbasis",
   "e_j": "j-ter Vektor der Orthonormalbasis",
   "e_n": "letzter Vektor der Orthonormalbasis",
   "f": "Funktion",
   "i": "Index bzw. imaginäre Einheit",
   "j": "Index",
   "k": "Index bzw. Anzahl",
   "k_11": "Federkonstante der Mulde in x-Richtung",
   "k_12": "Kopplungsterm der Mulde",
   "k_22": "Federkonstante der Mulde in y-Richtung",
   "k′": "Anzahl positiver Eigenwerte nach dem Koordinatenwechsel",
   "m": "Anzahl verschiedener Eigenwerte",
   "n": "Dimension",
   "q": "quadratische Form",
   "t": "Zeit bzw. Variable des charakteristischen Polynoms",
   "u": "Vektor",
   "u′": "zweiter Vektor",
   "v": "Vektor bzw. Eigenvektor",
   "w": "Vektor bzw. Eigenvektor",
   "x": "Vektor",
   "y": "Vektor (Koordinaten im Hauptachsensystem)",
   "y_1": "erste Hauptachsen-Koordinate",
   "y_2": "zweite Hauptachsen-Koordinate",
   "y_n": "letzte Hauptachsen-Koordinate",
   "z": "Ortskoordinate",
   "ħ": "reduzierte Planck-Konstante",
   "δ_jk": "Kronecker-Delta (1 für j = k, sonst 0)",
   "θ": "Drehwinkel der Hauptachsen",
   "λ": "Eigenwert",
   "λ_1": "erster Eigenwert",
   "λ_2": "zweiter Eigenwert",
   "λ_i": "i-ter Eigenwert",
   "λ_j": "j-ter Eigenwert",
   "λ_max": "größter Eigenwert",
   "λ_min": "kleinster Eigenwert",
   "λ_n": "letzter Eigenwert",
   "μ": "Eigenwert bzw. Zahl",
   "π": "Kreiszahl",
   "φ": "Quantenzustand",
   "ψ": "Quantenzustand",
   "ω": "Winkelgeschwindigkeit",
   "◌̂": "als Operator"
  }
 },
 "spintronik": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{GMR} = \\frac{R_\\text{AP} - R_\\text{P}}{R_\\text{P}} = \\frac{(\\alpha - 1)^2}{4\\alpha}"
    ],
    "grund": true,
    "html": "<p>Der Widerstand steigt beim Übergang von parallel ($R_\\text{P}$) zu\nantiparallel ($R_\\text{AP}$) umso stärker, je verschiedener die beiden Spinrichtungen gestreut werden ($\\alpha$ ist das Verhältnis ihrer\nWiderstände).</p>",
    "name": "Riesenmagnetowiderstand im Zwei-Strom-Modell",
    "tab": "verstehen",
    "titel": "Riesenmagnetowiderstand im Zwei-Strom-Modell"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{TMR} = \\frac{2P_1P_2}{1 - P_1P_2}"
    ],
    "grund": true,
    "html": "<p>Der Effekt hängt nur davon ab, wie stark die Elektronen an der Fermi-Energie in beiden Schichten\nspinpolarisiert sind ($P = 0$: gar nicht, $P = 1$: vollständig).</p>",
    "name": "Jullière-Modell",
    "tab": "verstehen",
    "titel": "Jullière-Modell"
   },
   {
    "abschnitt": "Riesenmagnetowiderstand",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} R_\\text{P} = \\frac{2rR}{r + R}, \\qquad R_\\text{AP} = \\frac{r + R}{2}, \\\\ \\mathrm{GMR} = \\frac{R_\\text{AP} - R_\\text{P}}{R_\\text{P}} = \\frac{(R - r)^2}{4rR} = \\frac{(\\alpha - 1)^2}{4\\alpha} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} R_\\text{P} = \\frac{2rR}{r + R}, \\qquad R_\\text{AP} = \\frac{r + R}{2}, \\\\ \\mathrm{GMR} = \\frac{R_\\text{AP} - R_\\text{P}}{R_\\text{P}} = \\frac{(R - r)^2}{4rR} = \\frac{(\\alpha - 1)^2}{4\\alpha} \\end{gathered} $$\n<p>Für $\\alpha = 5$ sind das $80\\,\\%$. Gemessen wird weniger, weil Zuleitungen und Zwischenschicht spinunabhängige Widerstände in Reihe schalten\nund manche Elektronen ihren Spin doch umdrehen.</p>",
    "name": "Zwei-Strom-Modell (CPP)",
    "tab": "vertiefung",
    "titel": "Zwei-Strom-Modell (CPP)"
   },
   {
    "abschnitt": "Tunnelmagnetowiderstand",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{TMR} = \\frac{R_\\text{AP} - R_\\text{P}}{R_\\text{P}} = \\frac{G_\\text{P} - G_\\text{AP}}{G_\\text{AP}} = \\frac{2P_1P_2}{1 - P_1P_2}"
    ],
    "html": "$$ \\mathrm{TMR} = \\frac{R_\\text{AP} - R_\\text{P}}{R_\\text{P}} = \\frac{G_\\text{P} - G_\\text{AP}}{G_\\text{AP}} = \\frac{2P_1P_2}{1 - P_1P_2} $$\n<p>Mit $P = 0{,}5$ auf beiden Seiten ergibt das $67\\,\\%$. Bei einem Halbmetall ($P = 1$, an der Fermi-Energie gibt es nur eine Spinrichtung)\nwürde der Widerstand im antiparallelen Zustand unendlich.</p>",
    "name": "Jullière-Formel",
    "tab": "vertiefung",
    "titel": "Jullière-Formel"
   },
   {
    "abschnitt": "Spin-Transfer-Drehmoment",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} I_c = \\frac{2e}{\\hbar}\\,\\frac{\\alpha}{\\eta}\\,M_s B_K V = \\frac{4e\\,\\alpha}{\\hbar\\,\\eta}\\,\\Delta\\,k_B T, \\\\ \\Delta = \\frac{E_B}{k_BT} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} I_c = \\frac{2e}{\\hbar}\\,\\frac{\\alpha}{\\eta}\\,M_s B_K V = \\frac{4e\\,\\alpha}{\\hbar\\,\\eta}\\,\\Delta\\,k_B T, \\\\ \\Delta = \\frac{E_B}{k_BT} \\end{gathered} $$\n<p>Ein Bit, das länger hält (größeres $\\Delta$), braucht proportional mehr Schreibstrom. Den Ausweg bietet eine kleine Dämpfung $\\alpha$, sie ist\nder wichtigste Werkstoffparameter.</p>",
    "name": "Kritischer Schaltstrom (STT)",
    "tab": "vertiefung",
    "titel": "Kritischer Schaltstrom (STT)"
   }
  ],
  "symbole": {
   "A": "Fläche des Tunnelkontakts bzw. Bitfläche",
   "B": "magnetische Flussdichte (Magnetfeld)",
   "B_DL": "dämpfungsartiges Spin-Drehmoment, ausgedrückt als Feld",
   "B_K": "effektives Anisotropiefeld",
   "B_eff": "effektives Feld (äußeres Feld, Entmagnetisierungs- und Anisotropiefeld)",
   "C": "Vorfaktor im Flächenwiderstand der Barriere",
   "D": "Durchmesser der Zelle",
   "D_1↑": "Zustandsdichte für Spin auf in Elektrode 1",
   "D_1↓": "Zustandsdichte für Spin ab in Elektrode 1",
   "D_2↑": "Zustandsdichte für Spin auf in Elektrode 2",
   "D_2↓": "Zustandsdichte für Spin ab in Elektrode 2",
   "D_↑": "Zustandsdichte für Spin auf",
   "D_↓": "Zustandsdichte für Spin ab",
   "E": "Energie des Elektrons",
   "E_B": "Energiebarriere zwischen den beiden Magnetisierungsrichtungen",
   "E_F": "Fermi-Energie",
   "E_schreib": "Schreibenergie",
   "E_y": "elektrisches Feld quer zum Strom",
   "G_AP": "Leitwert bei antiparalleler Magnetisierung",
   "G_P": "Leitwert bei paralleler Magnetisierung",
   "I": "Stromstärke",
   "I_AP": "Lesestrom im antiparallelen Zustand",
   "I_P": "Lesestrom im parallelen Zustand",
   "I_c": "kritischer Schaltstrom",
   "K_u": "uniaxiale Anisotropiekonstante (Energie pro Volumen)",
   "L": "Länge des Streifens",
   "M": "Magnetisierung",
   "M_s": "Sättigungsmagnetisierung",
   "P": "Spinpolarisation an der Fermi-Energie",
   "P_1": "Spinpolarisation von Elektrode 1",
   "P_2": "Spinpolarisation von Elektrode 2",
   "P_eff": "effektive Spinpolarisation",
   "R": "Widerstand einer Schicht für Minoritätselektronen; allgemein Widerstand",
   "R_AP": "Widerstand bei antiparalleler Magnetisierung",
   "R_P": "Widerstand bei paralleler Magnetisierung",
   "R_s": "spinunabhängiger Serienwiderstand",
   "R_↑": "Widerstand des Kanals für Spin auf",
   "R_↓": "Widerstand des Kanals für Spin ab",
   "R′_AP": "Widerstand bei antiparalleler Magnetisierung, mit Zuleitungen",
   "R′_P": "Widerstand bei paralleler Magnetisierung, mit Zuleitungen",
   "T": "Temperatur; in der Tunnelformel Durchlasswahrscheinlichkeit",
   "U": "Spannung",
   "V": "Volumen der freien Schicht",
   "V_0": "Höhe der Tunnelbarriere",
   "a": "Kehrwert der Dicke, auf der RA um den Faktor e wächst",
   "d": "Dicke der Barriere",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "f": "Präzessionsfrequenz",
   "g": "g-Faktor",
   "j": "Stromdichte",
   "j_c": "kritische Stromdichte",
   "j_s": "Spinstromdichte",
   "j_x": "Stromdichte in x-Richtung",
   "j_↑": "Stromdichte im Kanal für Spin auf",
   "j_↓": "Stromdichte im Kanal für Spin ab",
   "k_B": "Boltzmann-Konstante",
   "m": "Einheitsvektor der Magnetisierung M/M_s",
   "m_e": "Elektronenmasse",
   "m_x": "x-Komponente von m",
   "m_z": "z-Komponente von m",
   "r": "Widerstand einer Schicht für Majoritätselektronen",
   "t": "Dicke der Schicht; bei Bewegungen Zeit",
   "w": "Breite des Streifens",
   "x": "Richtung des Ladungsstroms",
   "y": "Richtung quer zum Strom in der Schichtebene",
   "z": "Richtung senkrecht zur Schicht",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "Gilbert-Dämpfung; im Zwei-Strom-Modell Verhältnis R/r",
   "γ": "gyromagnetisches Verhältnis",
   "δ": "kleine Änderung (δt Pulsdauer, δd Dickenschwankung)",
   "η": "Effizienz des Spin-Transfers",
   "θ_SH": "Spin-Hall-Winkel",
   "κ": "Abklingkonstante der Wellenfunktion in der Barriere",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "ρ": "spezifischer Widerstand",
   "ρ_∥": "spezifischer Widerstand bei Strom parallel zur Magnetisierung",
   "ρ_⊥": "spezifischer Widerstand bei Strom senkrecht zur Magnetisierung",
   "σ": "Spinrichtung der Referenzschicht",
   "σ_SH": "Spin-Hall-Leitfähigkeit",
   "τ": "Abklingzeit der Präzession",
   "φ": "Winkel zwischen Strom und Magnetisierung",
   "ω": "Kreisfrequenz der Präzession"
  }
 },
 "stabilitaet": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "s(A) = \\max_{\\lambda} \\operatorname{Re}\\lambda \\lt 0 \\;\\Rightarrow\\; \\text{asymptotisch stabil}"
    ],
    "grund": true,
    "html": "<p>Liegt kein\nEigenwert von $A$ rechts der imaginären Achse oder auf ihr,\nklingen alle Lösungen von $y' = Ay$ ab. Ein Eigenwert mit\npositivem Realteil macht den Ursprung instabil.</p>",
    "name": "Stabilität linearer Systeme",
    "tab": "verstehen",
    "titel": "Stabilität linearer Systeme"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "y' = f(y), \\quad f(y^*) = 0, \\quad A = J_f(y^*)"
    ],
    "grund": true,
    "html": "<p>Die Jacobi-Matrix im\nGleichgewicht $y^*$ ersetzt die rechte Seite. Ihre Eigenwerte\nentscheiden über Stabilität, wenn keiner auf der imaginären Achse\nliegt.</p>",
    "name": "Linearisierung",
    "tab": "verstehen",
    "titel": "Linearisierung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm d}{\\mathrm dt}L\\bigl(y(t)\\bigr) = \\nabla L \\cdot f \\le 0"
    ],
    "grund": true,
    "html": "<p>Hat $L$ im Gleichgewicht ein\nstriktes Minimum und fällt längs der Lösungen, ist das\nGleichgewicht stabil. Man prüft das, ohne die Gleichung zu\nlösen.</p>",
    "name": "Ljapunow-Funktion",
    "tab": "verstehen",
    "titel": "Ljapunow-Funktion"
   },
   {
    "abschnitt": "Stabilität, Attraktivität, Gleichgewichte",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "u(t) = y^*"
    ],
    "html": "<p>Eine Lösung $u: [0, \\infty) \\to D$ heißt</p>\n<ul>\n<li><strong>stabil</strong>, wenn es zu jedem $\\varepsilon \\gt 0$\nein $\\delta \\gt 0$ gibt, so dass jede Lösung $w$ mit\n$|w(0) - u(0)| \\lt \\delta$ für alle $t \\ge 0$ existiert und\n$|w(t) - u(t)| \\lt \\varepsilon$ erfüllt;</li>\n<li><strong>instabil</strong>, wenn sie nicht stabil ist;</li>\n<li><strong>attraktiv</strong>, wenn es ein $\\delta \\gt 0$ gibt, so\ndass jede Lösung $w$ mit $|w(0) - u(0)| \\lt \\delta$ für alle\n$t \\ge 0$ existiert und $|w(t) - u(t)| \\to 0$ für\n$t \\to \\infty$;</li>\n<li><strong>asymptotisch stabil</strong>, wenn sie stabil und\nattraktiv ist.</li>\n</ul>\n<p>Ein Punkt $y^* \\in D$ mit $f(y^*) = 0$ heißt\n<strong>kritischer Punkt</strong> oder Gleichgewicht; er hat eine\ndieser Eigenschaften, wenn die konstante Lösung $u(t) = y^*$ sie\nhat.</p>",
    "name": "Stabilität, Attraktivität, Gleichgewichte",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Lineare Systeme",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Für die Nulllösung von $y' = Ay$ gilt:</p>\n<ol type=\"a\">\n<li>$s(A) \\lt 0$: asymptotisch stabil.</li>\n<li>$s(A) \\gt 0$: instabil.</li>\n<li>$s(A) = 0$: nie asymptotisch stabil; stabil genau dann, wenn zu\njedem Eigenwert mit Realteil $0$ nur Jordan-Blöcke der Größe $1$\ngehören (algebraische gleich geometrische Vielfachheit).</li>\n</ol>",
    "name": "Stabilität bei konstanten Koeffizienten",
    "tab": "vertiefung",
    "titel": "Satz (Stabilität bei konstanten Koeffizienten)"
   },
   {
    "abschnitt": "Phasenporträts in der Ebene",
    "art": "Folgerung",
    "aus_text": false,
    "formeln": [
     "\\operatorname{Sp}A \\lt 0 \\lt \\det A ."
    ],
    "html": "<p>Die Nulllösung von $y' = Ay$, $A \\in \\mathbb R^{2 \\times 2}$, ist\ngenau dann asymptotisch stabil, wenn\n$$ \\operatorname{Sp}A \\lt 0 \\lt \\det A . $$\nFür $\\det A \\lt 0$ ist sie ein Sattel und instabil.</p>",
    "name": "Ebene lineare Systeme",
    "tab": "vertiefung",
    "titel": "Folgerung (ebene lineare Systeme)"
   },
   {
    "abschnitt": "Das Prinzip der linearisierten Stabilität",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "y' = Ay + g(y)"
    ],
    "html": "<p>Sei $A \\in \\mathbb R^{d \\times d}$ mit $s(A) \\lt 0$ und\n$g: D \\to \\mathbb R^d$ stetig mit $|g(y)|/|y| \\to 0$ für $y \\to 0$.\nDann ist die Nulllösung von $y' = Ay + g(y)$ asymptotisch\nstabil.</p>",
    "name": "Stabilitätssatz",
    "tab": "vertiefung",
    "titel": "Satz (Stabilitätssatz)"
   },
   {
    "abschnitt": "Das Prinzip der linearisierten Stabilität",
    "art": "Theorem",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sei $f \\in C^1(D, \\mathbb R^d)$ und $y^*$ ein kritischer Punkt.</p>\n<ol type=\"a\">\n<li>Ist $s\\bigl(J_f(y^*)\\bigr) \\lt 0$, so ist $y^*$ asymptotisch\nstabil.</li>\n<li>Ist $s\\bigl(J_f(y^*)\\bigr) \\gt 0$, so ist $y^*$ instabil.</li>\n</ol>",
    "name": "Prinzip der linearisierten Stabilität",
    "tab": "vertiefung",
    "titel": "Theorem (Prinzip der linearisierten Stabilität)"
   },
   {
    "abschnitt": "Ljapunow-Funktionen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sei $0 \\in D$ und $f(0) = 0$. Eine Funktion $L \\in C^1(D, \\mathbb R)$\nheißt <strong>Ljapunow-Funktion</strong> von $y' = f(y)$, wenn</p>\n<ol type=\"a\">\n<li>$L(0) = 0$ und $L(y) \\gt 0$ für $y \\ne 0$,</li>\n<li>$\\nabla L(y) \\cdot f(y) \\le 0$ für alle $y \\in D$.</li>\n</ol>\n<p>Gilt in (b) sogar $\\lt 0$ für $y \\ne 0$, heißt sie\n<strong>strikt</strong>.</p>",
    "name": "Ljapunow-Funktionen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Ljapunow-Funktionen",
    "art": "Theorem",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Besitzt $y' = f(y)$ eine Ljapunow-Funktion, so ist die Nulllösung\nstabil. Besitzt sie eine strikte, so ist die Nulllösung\nasymptotisch stabil.</p>",
    "name": "Ljapunow",
    "tab": "vertiefung",
    "titel": "Theorem (Ljapunow)"
   },
   {
    "abschnitt": "Ljapunow-Funktionen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Gibt es $L \\in C^1(D, \\mathbb R)$ mit $L(0) = 0$,\n$\\nabla L \\cdot f \\gt 0$ für $y \\ne 0$ und Punkte $y_j \\to 0$ mit\n$L(y_j) \\gt 0$, so ist die Nulllösung instabil.</p>",
    "name": "Instabilität nach Ljapunow",
    "tab": "vertiefung",
    "titel": "Satz (Instabilität nach Ljapunow)"
   }
  ],
  "symbole": {
   "A": "Matrix (Linearisierung)",
   "B_ε0": "abgeschlossene Kugel vom Radius ε₀ um 0",
   "C": "Raum der stetig differenzierbaren Funktionen",
   "D": "offene Menge, auf der f definiert ist",
   "E": "Energie",
   "F′": "Ableitung von F nach θ",
   "H": "Hamiltonfunktion",
   "J_f": "Jacobi-Matrix von f",
   "L": "Ljapunow-Funktion",
   "L′": "Änderungsrate von L entlang der Lösung",
   "M": "Konstante in der Abschätzung von e^{tA}",
   "V′": "Ableitung von V (potentielle Energie)",
   "V′′": "zweite Ableitung von V (potentielle Energie)",
   "c": "Konstante",
   "d": "Dimension",
   "e": "Eulersche Zahl",
   "f": "rechte Seite der Differentialgleichung",
   "f′": "Ableitung der rechten Seite f",
   "g": "nichtlinearer Rest f(y) − Ay",
   "i": "imaginäre Einheit",
   "k": "ganze Zahl",
   "m_ε": "Minimum von L auf der Sphäre vom Radius ε",
   "p": "Impuls",
   "r": "Abstand vom Ursprung",
   "r′": "Ableitung des Abstands r nach t",
   "s": "Spektralschranke (größter Realteil der Eigenwerte)",
   "t": "Zeit",
   "u": "Lösung (z. B. das Gleichgewicht als Lösung)",
   "v": "Geschwindigkeit bzw. zweite Koordinate",
   "v′": "Ableitung von v nach t",
   "w": "gestörte Lösung",
   "x": "Ort bzw. erste Koordinate",
   "x′": "Ableitung von x nach t",
   "y": "Zustand (Lösung)",
   "y_0": "Anfangszustand",
   "y′": "Ableitung von y nach t",
   "z": "verschobene Variable y − y*",
   "z′": "Ableitung von z (verschobene Variable y − y*) nach t",
   "α": "Abklingrate der gestörten Lösung",
   "β": "Imaginärteil eines Eigenwerts",
   "γ": "Abklingkonstante der Reibung",
   "δ": "Größe der zulässigen Störung",
   "ε": "Toleranz (wie weit sich die Lösung entfernen darf)",
   "θ": "Auslenkwinkel des Pendels",
   "θ′": "Ableitung des Winkels θ nach t",
   "κ": "positive Schranke für −∇L · f",
   "λ": "Eigenwert",
   "μ": "Parameter des Van-der-Pol-Oszillators",
   "π": "Kreiszahl",
   "φ′": "Ableitung des Polarwinkels φ nach t",
   "ω": "Abklingrate in der Abschätzung bzw. Winkelgeschwindigkeit",
   "ω_0": "Eigenkreisfrequenz √(g/l)"
  }
 },
 "standardmodell": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} p = uud: \\quad Q = \\tfrac{2}{3} + \\tfrac{2}{3} - \\tfrac{1}{3} = 1 \\\\ n = udd: \\quad Q = \\tfrac{2}{3} - \\tfrac{1}{3} - \\tfrac{1}{3} = 0 \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Die Ladungen der Quarks ($+\\tfrac{2}{3}$ für up, $-\\tfrac{1}{3}$ für\ndown) addieren sich zur Ladung des Teilchens.</p>",
    "name": "Quarkinhalt von Proton und Neutron",
    "tab": "verstehen",
    "titel": "Quarkinhalt von Proton und Neutron"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lambda = \\frac{\\hbar}{m c}"
    ],
    "grund": true,
    "html": "<p>Ein Austauschteilchen der Masse $m$ kommt nur etwa die Strecke $\\lambda$ weit. Für\ndas W-Boson ist das ein Dreihundertstel eines Protonradius.</p>",
    "name": "Reichweite einer Kraft",
    "tab": "verstehen",
    "titel": "Reichweite einer Kraft"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\alpha = \\frac{e^2}{4\\pi\\varepsilon_0\\,\\hbar c} \\approx \\frac{1}{137}"
    ],
    "grund": true,
    "html": "<p>Diese reine Zahl gibt an, wie stark Licht und Ladung aneinander koppeln.</p>",
    "name": "Feinstrukturkonstante",
    "tab": "verstehen",
    "titel": "Feinstrukturkonstante"
   },
   {
    "abschnitt": "Feynman-Diagramme",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sigma(e^+e^- \\to \\mu^+\\mu^-) = \\frac{4\\pi\\alpha^2}{3s}\\,(\\hbar c)^2 \\approx \\frac{86{,}86\\,\\mathrm{nb}}{s/\\mathrm{GeV^2}}"
    ],
    "html": "$$ \\sigma(e^+e^- \\to \\mu^+\\mu^-) = \\frac{4\\pi\\alpha^2}{3s}\\,(\\hbar c)^2 \\approx \\frac{86{,}86\\,\\mathrm{nb}}{s/\\mathrm{GeV^2}} $$\n<p>Der Wirkungsquerschnitt fällt mit dem Quadrat der Schwerpunktsenergie, solange diese weit unter der Z-Masse ($91\\,\\mathrm{GeV}$) liegt. Dort bestätigen ihn Messungen auf ein Prozent.</p>",
    "name": "Myonpaar-Erzeugung",
    "tab": "vertiefung",
    "titel": "Myonpaar-Erzeugung"
   },
   {
    "abschnitt": "Die schwache Wechselwirkung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Gamma_\\mu = \\frac{G_F^2\\,(m_\\mu c^2)^5}{192\\pi^3\\,(\\hbar c)^6}"
    ],
    "html": "$$ \\Gamma_\\mu = \\frac{G_F^2\\,(m_\\mu c^2)^5}{192\\pi^3\\,(\\hbar c)^6} $$\n<p>Schwache Zerfallsraten wachsen mit der fünften Potenz der frei werdenden Energie (Sargent-Regel).</p>",
    "name": "Myonzerfall und Fermi-Konstante",
    "tab": "vertiefung",
    "titel": "Myonzerfall und Fermi-Konstante"
   },
   {
    "abschnitt": "Neutrinos",
    "art": "",
    "aus_text": false,
    "formeln": [
     "P = \\sin^2(2\\theta)\\,\\sin^2\\!\\left(1{,}27\\,\\frac{\\Delta m^2\\,[\\mathrm{eV^2}]\\;L\\,[\\mathrm{km}]}{E\\,[\\mathrm{GeV}]}\\right)"
    ],
    "html": "$$ P = \\sin^2(2\\theta)\\,\\sin^2\\!\\left(1{,}27\\,\\frac{\\Delta m^2\\,[\\mathrm{eV^2}]\\;L\\,[\\mathrm{km}]}{E\\,[\\mathrm{GeV}]}\\right) $$\n<p>Die Oszillation misst Differenzen der Massenquadrate, nicht die Massen selbst.</p>",
    "name": "Neutrino-Oszillation (zwei Sorten)",
    "tab": "vertiefung",
    "titel": "Neutrino-Oszillation (zwei Sorten)"
   }
  ],
  "symbole": {
   "B": "Baryonenzahl; beim Beschleuniger: Magnetfeld",
   "D": "D-Meson (enthält ein charm-Quark)",
   "E": "Energie",
   "G_F": "Fermi-Konstante (Stärke der schwachen Wechselwirkung bei kleinen Energien)",
   "I_3": "dritte Komponente des Isospins",
   "K": "Kaon (Meson mit einem strange-Quark)",
   "L": "Laufstrecke (bei Neutrinos); Leptonenzahl",
   "M_W": "Masse des W-Bosons",
   "M_Z": "Masse des Z-Bosons",
   "N": "Zahl der Ereignisse",
   "N_c": "Zahl der Farben (3)",
   "P": "Wahrscheinlichkeit",
   "Q": "elektrische Ladung in Einheiten der Elementarladung; bei α_s: Energieskala",
   "Q_q": "Ladung des Quarks q",
   "R": "Verhältnis der Wirkungsquerschnitte für Hadronen und für Myonpaare",
   "S": "Strangeness (Seltsamkeit)",
   "V": "potentielle Energie",
   "W": "W-Boson (geladenes Austauschteilchen der schwachen Wechselwirkung)",
   "Z": "Z-Boson (neutrales Austauschteilchen der schwachen Wechselwirkung)",
   "b": "bottom-Quark",
   "c": "Lichtgeschwindigkeit; als Quark: charm",
   "d": "down-Quark",
   "e": "Elementarladung; als Teilchen: Elektron; in Exponenten Eulersche Zahl",
   "g": "Kopplungsstärke",
   "m": "Masse",
   "m_f": "Masse des Fermions f",
   "m_μ": "Masse des Myons",
   "n": "Neutron",
   "n_f": "Zahl der beteiligten Quarksorten",
   "p": "Impuls; als Teilchen: Proton",
   "q": "Quark; sonst übertragener Impuls (q²: Viererimpulsquadrat)",
   "r": "Abstand",
   "s": "Quadrat der Schwerpunktsenergie; als Quark: strange",
   "t": "Zeit",
   "u": "up-Quark",
   "v": "Vakuumerwartungswert des Higgs-Feldes (246 GeV)",
   "y_f": "Yukawa-Kopplung des Fermions f an das Higgs-Feld",
   "y_t": "Yukawa-Kopplung des top-Quarks",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "Γ": "Zerfallsbreite bzw. Zerfallsrate",
   "Λ": "Energieskala der starken Wechselwirkung (QCD-Skala)",
   "Ω": "Raumwinkel; Ω⁻: Baryon aus drei s-Quarks",
   "α": "Feinstrukturkonstante (≈ 1/137)",
   "α_s": "Kopplungskonstante der starken Wechselwirkung",
   "γ": "Photon",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Streuwinkel; bei Neutrinos: Mischungswinkel",
   "θ_W": "Weinberg-Winkel (elektroschwacher Mischungswinkel)",
   "κ": "Stringspannung (Energie pro Länge des Gluonschlauchs)",
   "λ": "Reichweite (reduzierte Compton-Wellenlänge)",
   "μ": "Myon",
   "ν": "Neutrino",
   "π": "Pion; sonst Kreiszahl",
   "ρ": "Bahnradius im Magnetfeld",
   "σ": "Wirkungsquerschnitt",
   "τ": "Lebensdauer; als Teilchen: Tau-Lepton",
   "ℓ": "Flugstrecke bzw. Bahndrehimpuls-Quantenzahl",
   "◌̄": "Antiteilchen"
  }
 },
 "sternlicht": {
  "kaesten": [
   {
    "abschnitt": "Und wie alt ist ein Stern?",
    "art": "",
    "aus_text": true,
    "formeln": [
     "L = 4\\pi R^2 \\sigma T^4"
    ],
    "html": "<ul>\n<li><strong>Farbe → Temperatur:</strong> Rote Sterne sind kühl, blaue heiß (Wiensches Gesetz).</li>\n<li><strong>Dunkle Linien → Zutaten:</strong> Jedes Element verschluckt bestimmte Wellenlängen. Sterne bestehen fast nur aus Wasserstoff und Helium.</li>\n<li><strong>Verschobene Linien → Bewegung:</strong> Der Doppler-Effekt liefert die Geschwindigkeit, das Wackeln in Doppelsternen die Masse.</li>\n<li><strong>Leuchtkraft und Temperatur → Größe:</strong> Aus $L = 4\\pi R^2 \\sigma T^4$ folgt der Radius, vom Weißen Zwerg bis zum Überriesen.</li>\n<li><strong>Alter:</strong> nur über Umwege: Sternhaufen, Drehung, Sternbeben, Zusammensetzung.</li>\n</ul>",
    "name": "Überblick",
    "tab": "",
    "titel": "Das Wichtigste in Kürze"
   }
  ],
  "symbole": {
   "L": "Leuchtkraft: gesamte abgestrahlte Leistung des Sterns",
   "L_⊙": "Leuchtkraft der Sonne, 3,83 · 10²⁶ W",
   "P": "Drehdauer des Sterns (eine Umdrehung)",
   "R": "Radius des Sterns",
   "R_⊙": "Sonnenradius, 696 000 km",
   "T": "Oberflächentemperatur des Sterns",
   "T_⊙": "Oberflächentemperatur der Sonne, 5772 K",
   "b": "Wiensche Konstante, 2,898 · 10⁻³ m K",
   "c": "Lichtgeschwindigkeit",
   "t": "Alter des Sterns",
   "v": "Geschwindigkeit des Sterns entlang der Sichtlinie",
   "λ": "Wellenlänge des Lichts",
   "λ_max": "Wellenlänge, bei der ein Stern am hellsten strahlt",
   "π": "Kreiszahl 3,14…",
   "σ": "Stefan-Boltzmann-Konstante, 5,67 · 10⁻⁸ W/(m² K⁴)"
  }
 },
 "stetigkeit": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|x - x_0| \\lt \\delta \\;\\Longrightarrow\\; |f(x) - f(x_0)| \\lt \\varepsilon"
    ],
    "grund": true,
    "html": "<p>Zu jeder Toleranz\n$\\varepsilon \\gt 0$ gibt es eine Genauigkeit $\\delta \\gt 0$, so\ndass jede Stelle, die näher als $\\delta$ an $x_0$ liegt, einen\nFunktionswert näher als $\\varepsilon$ an $f(x_0)$ hat.</p>",
    "name": "Stetigkeit in $x_0$",
    "tab": "verstehen",
    "titel": "Stetigkeit in $x_0$"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(a) \\lt y_0 \\lt f(b) \\\\ \\Longrightarrow\\quad f(x_0) = y_0 \\ \\text{für ein}\\ x_0 \\in [a,b] \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Eine stetige Funktion auf\ndem Intervall von $a$ bis $b$ trifft jeden Wert $y_0$ zwischen\nihren beiden Randwerten.</p>",
    "name": "Zwischenwertsatz",
    "tab": "verstehen",
    "titel": "Zwischenwertsatz"
   },
   {
    "abschnitt": "Grenzwerte von Funktionen",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\lim_{x\\to x_0} f(x) = a"
    ],
    "html": "<p>Sei $x_0$ Häufungspunkt von $D$. Man schreibt\n$\\lim_{x\\to x_0} f(x) = a$, wenn für <em>jede</em> Folge\n$(x_n)$ in $D$ mit $x_n \\ne x_0$ und $x_n \\to x_0$ gilt\n$f(x_n) \\to a$. Lässt man nur Folgen mit $x_n \\gt x_0$ (bzw.\n$x_n \\lt x_0$) zu, erhält man den <strong>rechtsseitigen</strong>\nGrenzwert $\\lim_{x\\to x_0+} f(x)$ (bzw. den\n<strong>linksseitigen</strong> $\\lim_{x\\to x_0-} f(x)$).</p>",
    "name": "Grenzwerte von Funktionen",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Grenzwerte von Funktionen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\lim_{x\\to x_0} f(x) = a"
    ],
    "html": "<p>$\\lim_{x\\to x_0} f(x) = a$ gilt genau dann, wenn es zu jedem\n$\\varepsilon \\gt 0$ ein $\\delta \\gt 0$ gibt mit\n$|f(x) - a| \\lt \\varepsilon$ für alle $x \\in D$ mit\n$0 \\lt |x - x_0| \\lt \\delta$.</p>",
    "name": "Ε-δ-Kriterium",
    "tab": "vertiefung",
    "titel": "ε-δ-Kriterium"
   },
   {
    "abschnitt": "Stetigkeit",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$f\\colon D \\to \\mathbb R$ heißt <strong>stetig in</strong>\n$x_0 \\in D$, wenn es zu jedem $\\varepsilon \\gt 0$ ein\n$\\delta \\gt 0$ gibt mit $|f(x) - f(x_0)| \\lt \\varepsilon$ für alle\n$x \\in D$ mit $|x - x_0| \\lt \\delta$. $f$ heißt\n<strong>stetig</strong>, wenn es in jedem Punkt von $D$ stetig\nist. <strong>Folgenkriterium:</strong> $f$ ist genau dann stetig\nin $x_0$, wenn $f(x_n) \\to f(x_0)$ für jede Folge\n$x_n \\to x_0$ in $D$.</p>",
    "name": "Stetigkeit",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Stetigkeit",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Sind $f$ und $g$ stetig in $x_0$, so auch $f \\pm g$, $fg$,\n$|f|$ und, falls $g(x_0) \\ne 0$, $f/g$. Ist $f$ stetig in $x_0$\nund $h$ stetig in $f(x_0)$, so ist die Verkettung $h \\circ f$\nstetig in $x_0$. Potenzreihen sind im Inneren ihres\nKonvergenzbereichs stetig.</p>",
    "name": "Rechenregeln",
    "tab": "vertiefung",
    "titel": "Rechenregeln"
   },
   {
    "abschnitt": "Zwischenwertsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "f(x_0) = y_0"
    ],
    "html": "<p>Ist $f\\colon [a,b] \\to \\mathbb R$ stetig und liegt $y_0$\nzwischen $f(a)$ und $f(b)$, so gibt es ein $x_0 \\in [a,b]$ mit\n$f(x_0) = y_0$. Insbesondere (<strong>Nullstellensatz von\nBolzano</strong>): Ist $f(a)\\,f(b) \\lt 0$, so hat $f$ eine\nNullstelle in $(a,b)$.</p>",
    "name": "Zwischenwertsatz",
    "tab": "vertiefung",
    "titel": "Zwischenwertsatz"
   },
   {
    "abschnitt": "Extremwertsatz",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $K \\ne \\emptyset$ kompakt und $f\\colon K \\to \\mathbb R$\nstetig, so nimmt $f$ auf $K$ ein Maximum und ein Minimum an: Es\ngibt $x_*, x^* \\in K$ mit $f(x_*) \\le f(x) \\le f(x^*)$ für alle\n$x \\in K$. Insbesondere ist $f$ beschränkt.</p>",
    "name": "Extremwertsatz",
    "tab": "vertiefung",
    "titel": "Extremwertsatz"
   },
   {
    "abschnitt": "Umkehrfunktion, Logarithmus und Potenzen",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Ist $I$ ein Intervall und $f\\colon I \\to f(I)$ streng monoton\nwachsend (fallend), so ist $f^{-1}\\colon f(I) \\to I$ ebenfalls\nstreng monoton wachsend (fallend) und <strong>stetig</strong>.\nIst $f$ zusätzlich stetig, so ist $f(I)$ ein Intervall.</p>",
    "name": "Satz über die Umkehrfunktion",
    "tab": "vertiefung",
    "titel": "Satz über die Umkehrfunktion"
   },
   {
    "abschnitt": "Gleichmäßige Stetigkeit und Lipschitz-Stetigkeit",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$f\\colon D \\to \\mathbb R$ heißt <strong>gleichmäßig\nstetig</strong>, wenn es zu jedem $\\varepsilon \\gt 0$ ein\n$\\delta \\gt 0$ gibt mit $|f(x) - f(y)| \\lt \\varepsilon$ für\n<em>alle</em> $x, y \\in D$ mit $|x - y| \\lt \\delta$. $f$ heißt\n<strong>Lipschitz-stetig</strong>, wenn es ein $L \\gt 0$ gibt mit\n$|f(x) - f(y)| \\le L\\,|x - y|$ für alle $x, y \\in D$.</p>",
    "name": "Gleichmäßige Stetigkeit und Lipschitz-Stetigkeit",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Gleichmäßige Stetigkeit und Lipschitz-Stetigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Jede stetige Funktion auf einer kompakten Menge ist gleichmäßig\nstetig. Allgemein gilt die Kette\nLipschitz-stetig $\\Rightarrow$ gleichmäßig stetig $\\Rightarrow$\nstetig; beide Umkehrungen sind falsch.</p>",
    "name": "Heine",
    "tab": "vertiefung",
    "titel": "Satz (Heine)"
   },
   {
    "abschnitt": "Gleichmäßige Stetigkeit und Lipschitz-Stetigkeit",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\lim_{x\\to x_0} f(x) = f(x_0)"
    ],
    "html": "<p>Grenzwerte von Funktionen werden über Folgen oder gleichwertig\nüber $\\varepsilon$ und $\\delta$ definiert; stetig heißt\n$\\lim_{x\\to x_0} f(x) = f(x_0)$. Summen, Produkte, Quotienten\nund Verkettungen stetiger Funktionen sind stetig, ebenso Potenzreihen\nim Inneren ihres Konvergenzbereichs.\nAuf Intervallen gelten Zwischenwertsatz (mit Bisektion) und\nUmkehrsatz, auf kompakten Mengen der Extremwertsatz und der Satz\nvon Heine. Lipschitz $\\Rightarrow$ gleichmäßig stetig\n$\\Rightarrow$ stetig.</p>",
    "name": "Überblick",
    "tab": "vertiefung",
    "titel": "Zusammenfassung"
   }
  ],
  "symbole": {
   "C": "Kapazität bzw. Schranke",
   "D": "Definitionsbereich",
   "G": "Gravitationskonstante",
   "I": "Intervall",
   "K": "kompakte Menge",
   "L": "Lipschitz-Konstante",
   "M": "Hilfsmenge im Beweis",
   "M_E": "Masse der Erde",
   "M_M": "Masse des Mondes",
   "Q": "Ladung",
   "R": "Radius der Kugel bzw. elektrischer Widerstand",
   "S": "Supremum der Funktionswerte",
   "T": "Temperatur",
   "U": "Spannung am Kondensator",
   "U_0": "Ladespannung",
   "W": "Zahl der Mikrozustände",
   "a": "linker Intervallrand bzw. Grenzwert",
   "b": "rechter Intervallrand bzw. Grenzwert",
   "c": "Parameter",
   "c_0": "Lichtgeschwindigkeit",
   "d": "Abstand der Mittelpunkte von Erde und Mond",
   "e": "Eulersche Zahl 2,718…",
   "f": "Funktion",
   "g": "zweite Funktion",
   "g_0": "Fallbeschleunigung an der Oberfläche",
   "h": "dritte Funktion",
   "k": "Boltzmann-Konstante",
   "n": "Index (natürliche Zahl)",
   "p": "Exponent (natürliche Zahl)",
   "r": "Abstand vom Mittelpunkt",
   "s_1": "Wegstrecke vom Tal am Samstag",
   "s_2": "Wegstrecke vom Tal am Sonntag",
   "t": "Zeit",
   "u": "Hilfsvariable (Substitution)",
   "x": "Stelle im Definitionsbereich",
   "x_0": "betrachtete Stelle",
   "x_n": "n-tes Glied einer Folge von Stellen",
   "y": "zweite Stelle im Definitionsbereich",
   "y_0": "Zwischenwert",
   "y_n": "n-tes Glied einer zweiten Folge von Stellen",
   "z": "Höhe des Wasserspiegels",
   "δ": "Toleranz für die Stelle",
   "ε": "Toleranz für den Funktionswert (beliebig kleine positive Zahl)",
   "λ_max": "Wellenlänge des Strahlungsmaximums",
   "μ": "Vorsilbe Mikro (10⁻⁶)",
   "ν": "Frequenz",
   "π": "Kreiszahl 3,14…",
   "τ": "Zeitkonstante",
   "φ": "Auslenkwinkel des Pendels"
  }
 },
 "stoerungstheorie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n^{(1)} = \\langle n|\\hat V|n\\rangle"
    ],
    "grund": true,
    "html": "<p>Die Störung $\\hat V$\nverschiebt die Energie des Zustands $|n\\rangle$ um ihren Mittelwert in diesem\nZustand.</p>",
    "name": "Energieverschiebung in erster Näherung",
    "tab": "verstehen",
    "titel": "Energieverschiebung in erster Näherung"
   },
   {
    "abschnitt": "Nicht entartete Störungstheorie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n \\approx E_n^{(0)} + \\langle n|\\hat V|n\\rangle + \\sum_{m \\ne n} \\frac{|\\langle m|\\hat V|n\\rangle|^2}{E_n^{(0)} - E_m^{(0)}}"
    ],
    "html": "$$ E_n \\approx E_n^{(0)} + \\langle n|\\hat V|n\\rangle + \\sum_{m \\ne n} \\frac{|\\langle m|\\hat V|n\\rangle|^2}{E_n^{(0)} - E_m^{(0)}} $$\n<p>Die erste Korrektur ist der Mittelwert der Störung im ungestörten Zustand, die zweite beschreibt die Mischung mit allen anderen Zuständen.\nGültig, solange $|V_{mn}| \\ll |E_n^{(0)} - E_m^{(0)}|$ für alle beteiligten $m$.</p>",
    "name": "Energiekorrekturen ohne Entartung",
    "tab": "vertiefung",
    "titel": "Energiekorrekturen ohne Entartung"
   },
   {
    "abschnitt": "Entartete Störungstheorie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\det\\left(V_{ij} - E^{(1)}\\delta_{ij}\\right) = 0 \\\\ \\text{(Säkulargleichung)} \\end{gathered}"
    ],
    "html": "<p>Man diagonalisiert die $D\\times D$-Matrix der Störung im entarteten Unterraum. Ihre Eigenwerte sind die Verschiebungen erster Ordnung,\nihre Eigenvektoren die „richtigen“ Zustände nullter Ordnung:</p>\n$$ \\begin{gathered} \\det\\left(V_{ij} - E^{(1)}\\delta_{ij}\\right) = 0 \\\\ \\text{(Säkulargleichung)} \\end{gathered} $$",
    "name": "Störung eines entarteten Niveaus",
    "tab": "vertiefung",
    "titel": "Störung eines entarteten Niveaus"
   },
   {
    "abschnitt": "Das Variationsverfahren von Ritz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\delta E = 0"
    ],
    "html": "<p>Der Erwartungswert der Energie in einem beliebigen Zustand liegt nie unter der Grundzustandsenergie, $E[\\psi] \\ge E_0$. Gleichheit\ngilt genau für den Grundzustand. Allgemein ist $E[\\psi]$ genau dann stationär, $\\delta E = 0$, wenn $|\\psi\\rangle$ ein Eigenzustand von\n$\\hat H$ ist.</p>",
    "name": "Variationsprinzip",
    "tab": "vertiefung",
    "titel": "Variationsprinzip"
   },
   {
    "abschnitt": "Zeitabhängige Störungstheorie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} c_f^{(1)}(t) = -\\frac{\\mathrm{i}}{\\hbar}\\int_0^t V_{fi}(t')\\,\\mathrm{e}^{\\mathrm{i}\\omega_{fi}t'}\\,\\mathrm{d}t' , \\\\ P_{i\\to f}(t) = |c_f^{(1)}(t)|^2 \\quad (f \\ne i) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} c_f^{(1)}(t) = -\\frac{\\mathrm{i}}{\\hbar}\\int_0^t V_{fi}(t')\\,\\mathrm{e}^{\\mathrm{i}\\omega_{fi}t'}\\,\\mathrm{d}t' , \\\\ P_{i\\to f}(t) = |c_f^{(1)}(t)|^2 \\quad (f \\ne i) . \\end{gathered} $$\n<p>Gültig, solange $P_{i\\to f} \\ll 1$ bleibt.</p>",
    "name": "Übergangsamplitude erster Ordnung",
    "tab": "vertiefung",
    "titel": "Übergangsamplitude erster Ordnung"
   },
   {
    "abschnitt": "Fermis Goldene Regel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\Gamma_{i\\to f} = \\frac{2\\pi}{\\hbar}\\,|\\langle f|\\hat F|i\\rangle|^2\\,\\delta(E_f - E_i - \\hbar\\omega) \\\\ \\Rightarrow\\quad \\Gamma_i = \\frac{2\\pi}{\\hbar}\\,|F_{fi}|^2\\,\\rho(E_i + \\hbar\\omega) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\Gamma_{i\\to f} = \\frac{2\\pi}{\\hbar}\\,|\\langle f|\\hat F|i\\rangle|^2\\,\\delta(E_f - E_i - \\hbar\\omega) \\\\ \\Rightarrow\\quad \\Gamma_i = \\frac{2\\pi}{\\hbar}\\,|F_{fi}|^2\\,\\rho(E_i + \\hbar\\omega) . \\end{gathered} $$\n<p>Die Rate ist das Quadrat des Matrixelements mal der Dichte der passenden Endzustände. Für eine konstante Störung gilt dasselbe mit\n$\\omega = 0$ und $\\hat F \\to \\hat V$.</p>",
    "name": "Fermis Goldene Regel",
    "tab": "vertiefung",
    "titel": "Fermis Goldene Regel"
   }
  ],
  "symbole": {
   "A": "Vektorpotential oder allgemeiner Operator",
   "B": "magnetische Flussdichte",
   "D": "Entartungsgrad eines Niveaus",
   "E": "Energie",
   "E_0": "exakte Grundzustandsenergie",
   "E_1": "Energie des unteren Niveaus; mit (0): ungestört, mit (1) oder (2): Korrektur dieser Ordnung",
   "E_2": "Energie des oberen Niveaus",
   "E_Photon": "Energie des Photons",
   "E_f": "Energie des Endzustands",
   "E_i": "Energie des Anfangszustands",
   "E_m": "Energie des Zustands m",
   "E_min": "kleinste Variationsenergie",
   "E_n": "Energie des Zustands n; mit (0): ungestört, mit (1) oder (2): Korrektur dieser Ordnung",
   "E_n±1": "Energie der Nachbarzustände n ± 1",
   "E_nℓm": "Energieverschiebung erster Ordnung des Wasserstoffzustands n, ℓ, m",
   "E_±": "Eigenwerte des Zwei-Niveau-Systems",
   "E_−": "untere Energie des Zwei-Niveau-Systems",
   "F": "Amplitude (Operator) der harmonischen Störung",
   "F_fi": "Matrixelement der harmonischen Störung zwischen Anfangs- und Endzustand",
   "H": "Hamiltonoperator",
   "H_0": "ungestörter, exakt lösbarer Hamiltonoperator",
   "H_HO": "Hamiltonoperator des harmonischen Oszillators",
   "L": "Breite des Kastens oder Bahndrehimpuls",
   "L_z": "z-Komponente des Bahndrehimpulses",
   "N": "Normierungskonstante oder Zahl der Basiszustände",
   "P": "Übergangswahrscheinlichkeit",
   "P_0→1": "Wahrscheinlichkeit für den Übergang vom Grundzustand in den ersten angeregten Zustand",
   "P_i→f": "Wahrscheinlichkeit für den Übergang von i nach f",
   "T": "kinetische Energie",
   "V": "Störung oder potentielle Energie",
   "V_0": "Höhe der Stufe im Kasten",
   "V_11": "Diagonalelement der Störung im Zustand 1",
   "V_12": "Kopplung (Matrixelement) zwischen Zustand 1 und 2",
   "V_21": "Matrixelement der Störung zwischen Zustand 2 und 1",
   "V_22": "Diagonalelement der Störung im Zustand 2",
   "V_41": "Matrixelement der Störung zwischen Zustand 4 und 1",
   "V_fi": "Matrixelement der Störung zwischen End- und Anfangszustand",
   "V_ij": "Matrixelement der Störung im entarteten Unterraum",
   "V_m1": "Matrixelement der Störung zwischen Zustand m und Grundzustand",
   "V_mn": "Matrixelement der Störung zwischen den Zuständen m und n",
   "V_nm": "Matrixelement der Störung zwischen den Zuständen n und m",
   "V_nn": "Erwartungswert der Störung im Zustand n",
   "a": "Längenparameter der Versuchsfunktion oder Absteigeoperator",
   "a_0": "Bohrscher Radius",
   "b": "Oszillatorlänge",
   "c": "Lichtgeschwindigkeit, Entwicklungskoeffizient oder Abkürzung 2β in Aufgabe 5",
   "c_1": "Amplitude des ersten angeregten Zustands",
   "c_f": "Amplitude des Endzustands",
   "c_i": "Entwicklungskoeffizient im entarteten Unterraum",
   "c_j": "Entwicklungskoeffizient im entarteten Unterraum",
   "c_m": "Amplitude des Zustands m",
   "c_n": "Amplitude des Zustands n",
   "e": "Elementarladung oder Eulersche Zahl",
   "e_z": "Einheitsvektor in z-Richtung",
   "f": "Index des Endzustands",
   "g_s": "g-Faktor des Elektronenspins",
   "h": "Plancksches Wirkungsquantum",
   "i": "imaginäre Einheit oder Index des Anfangszustands",
   "j": "Index der entarteten Zustände",
   "k": "Federkonstante",
   "m": "Masse oder magnetische Quantenzahl bzw. Zustandsindex",
   "m_e": "Elektronenmasse",
   "n": "Quantenzahl bzw. Index des betrachteten Zustands",
   "p": "Impuls; als Zustandsname: Bahndrehimpuls ℓ = 1",
   "p_+1": "2p-Zustand mit m = +1",
   "p_0": "2p-Zustand mit m = 0",
   "p_±1": "2p-Zustände mit m = ±1",
   "p_−1": "2p-Zustand mit m = −1",
   "q": "elektrische Ladung",
   "r": "Abstand vom Kern bzw. Ortsvektor",
   "s": "als Zustandsname: Bahndrehimpuls ℓ = 0",
   "t": "Zeit",
   "t′": "Zeit, über die integriert wird",
   "v": "Kopplungsstärke im Zwei-Niveau-System",
   "x": "Ort oder Abkürzung in Aufgabe 3 und 6",
   "x_0": "Verschiebung der Ruhelage",
   "z": "Ortskoordinate in Feldrichtung",
   "ħ": "reduzierte Plancksche Konstante",
   "α": "Polarisierbarkeit oder Winkel",
   "β": "Winkel oder Parameter der Gaußfunktion",
   "δ": "Variation bzw. Diracsche Deltafunktion",
   "δ_ij": "Kronecker-Delta",
   "δ_mn": "Kronecker-Delta",
   "δ_ni": "Kronecker-Delta",
   "ε": "Abstand der ungestörten Niveaus",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Polarwinkel",
   "λ": "Buchführungsparameter für die Ordnung der Störung",
   "μ": "magnetisches Moment",
   "μ_B": "Bohrsches Magneton",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ρ": "Zustandsdichte (Zustände pro Energieintervall)",
   "τ": "Dauer des Pulses",
   "φ_1": "Grundzustand des Kastens",
   "φ_2": "zweiter Zustand des Kastens",
   "φ_n": "n-ter Zustand des Kastens",
   "ψ": "Zustand bzw. Versuchsfunktion",
   "ψ_n": "exakter Eigenzustand zum Niveau n; mit (1), (2) oder (k): Korrektur dieser Ordnung",
   "ω": "Kreisfrequenz der Störung bzw. des Oszillators",
   "ω_10": "Übergangsfrequenz vom Grundzustand in den ersten angeregten Zustand",
   "ω_fi": "Übergangskreisfrequenz (E_f − E_i)/ħ",
   "ω_mn": "Übergangskreisfrequenz (E_m − E_n)/ħ",
   "ω′": "Kreisfrequenz des Oszillators mit Störung",
   "ϵ": "Stärke der anharmonischen Störung",
   "◌̂": "als Operator"
  }
 },
 "stoesse": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{p}_{1,\\text{i}} + \\vec{p}_{2,\\text{i}} = \\vec{p}_{1,\\text{f}} + \\vec{p}_{2,\\text{f}}"
    ],
    "grund": true,
    "html": "<p>Die Impulse der beiden Körper vor dem Stoß (Index i) ergeben zusammen dasselbe wie die Impulse nach dem Stoß (Index f).</p>",
    "name": "Impulserhaltung beim Stoß",
    "tab": "verstehen",
    "titel": "Impulserhaltung beim Stoß"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\tfrac{1}{2} m_1 v_{1,\\text{i}}^2 + \\tfrac{1}{2} m_2 v_{2,\\text{i}}^2 = \\tfrac{1}{2} m_1 v_{1,\\text{f}}^2 + \\tfrac{1}{2} m_2 v_{2,\\text{f}}^2 + Q"
    ],
    "grund": true,
    "html": "<p>Die Bewegungsenergie vorher ist gleich der Bewegungsenergie nachher plus der Energie $Q$, die zu Wärme und Verformung wird. Beim elastischen Stoß ist $Q = 0$.</p>",
    "name": "Energiebilanz beim Stoß",
    "tab": "verstehen",
    "titel": "Energiebilanz beim Stoß"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\vec{p}_\\text{f} - \\vec{p}_\\text{i} = \\bar{\\vec{F}}\\,\\Delta t"
    ],
    "grund": true,
    "html": "<p>Die Impulsänderung ist die mittlere Kraft $\\bar{\\vec F}$ mal die Stoßdauer $\\Delta t$. Bei fester Impulsänderung wird die Kraft also umso kleiner, je länger der Stoß dauert.</p>",
    "name": "Kraftstoß",
    "tab": "verstehen",
    "titel": "Kraftstoß"
   },
   {
    "abschnitt": "Vollständig inelastischer Stoß",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$Q$ ist genau die kinetische Energie im Schwerpunktsystem vor dem\nStoß: Sie wird komplett in innere Energie (Verformung, Wärme)\numgewandelt. Die Energie der Schwerpunktbewegung bleibt erhalten,\nweil der Impuls erhalten bleibt. Mehr kann kein Stoß „vernichten“.</p>",
    "name": "Vollständig inelastischer Stoß",
    "tab": "vertiefung",
    "titel": "vollständig inelastischer Stoß"
   }
  ],
  "symbole": {
   "A": "Massenzahl des gestoßenen Kerns",
   "E": "kinetische Energie",
   "E_1,kin": "kinetische Energie von Teilchen 1",
   "E_2,kin": "kinetische Energie von Teilchen 2",
   "E_kin": "kinetische Energie",
   "E_nachher": "kinetische Energie nach dem Unfall",
   "E_vorher": "kinetische Energie vor dem Unfall",
   "F": "Kraft",
   "F_12": "Kraft auf Teilchen 1 (ausgeübt von Teilchen 2)",
   "M": "Masse des Pendelkörpers",
   "P": "Gesamtimpuls",
   "Q": "beim Stoß in Wärme und Verformung umgewandelte Energie",
   "V": "Geschwindigkeit des Pendels direkt nach dem Einschlag",
   "e": "Stoßzahl (Verhältnis der Relativgeschwindigkeiten nach und vor dem Stoß)",
   "g": "Fallbeschleunigung",
   "h": "Steighöhe des Pendels",
   "m": "Masse",
   "m_1": "Masse von Teilchen 1",
   "m_2": "Masse von Teilchen 2",
   "n": "Anzahl der Teilchen",
   "p": "Impuls",
   "p_1,f": "Impuls von Teilchen 1 nachher",
   "p_1,i": "Impuls von Teilchen 1 vorher",
   "p_2,f": "Impuls von Teilchen 2 nachher",
   "p_2,f,x": "x-Komponente des Impulses von Teilchen 2 nachher",
   "p_2,f,y": "y-Komponente des Impulses von Teilchen 2 nachher",
   "p_2,i": "Impuls von Teilchen 2 vorher",
   "p_f": "Impuls nachher (final)",
   "p_i": "Impuls vorher (initial)",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_1": "Geschwindigkeit von Teilchen 1",
   "v_1,f": "Geschwindigkeit von Teilchen 1 nachher",
   "v_1,i": "Geschwindigkeit von Teilchen 1 vorher",
   "v_2": "Geschwindigkeit von Teilchen 2",
   "v_2,f": "Geschwindigkeit von Teilchen 2 nachher",
   "v_2,i": "Geschwindigkeit von Teilchen 2 vorher",
   "v_f": "Geschwindigkeit nachher",
   "v_gem": "gemeinsame Geschwindigkeit nach dem Stoß",
   "v_i": "Geschwindigkeit vorher",
   "v_rel": "Relativgeschwindigkeit der Teilchen",
   "v_s": "Geschwindigkeit des Schwerpunkts",
   "v′_1": "Geschwindigkeit von Teilchen 1 nach dem Stoß",
   "v′_2": "Geschwindigkeit von Teilchen 2 nach dem Stoß",
   "x": "x-Koordinate",
   "y": "y-Koordinate",
   "z": "Höhe (z-Achse nach oben)",
   "θ_1": "Ablenkwinkel von Teilchen 1",
   "θ_2": "Ablenkwinkel von Teilchen 2",
   "μ": "reduzierte Masse",
   "◌̄": "Mittelwert"
  }
 },
 "strahlung-materie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "-\\frac{\\mathrm{d}E}{\\mathrm{d}x} \\;\\propto\\; \\frac{z^2\\,n_e}{v^2}"
    ],
    "grund": true,
    "html": "<p>Der Energieverlust pro Wegstück wächst mit dem Quadrat der Ladung $z$ des Teilchens und\nder Elektronendichte $n_e$ des Stoffs und ist umso größer, je langsamer das Teilchen ist.</p>",
    "name": "Bethe-Formel (Kern)",
    "tab": "verstehen",
    "titel": "Bethe-Formel (Kern)"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "D = \\frac{\\mathrm{d}E}{\\mathrm{d}m}, \\qquad H = w_R\\,D"
    ],
    "grund": true,
    "html": "<p>$1\\,\\mathrm{Gy} = 1\\,\\mathrm{J/kg}$. Der Faktor $w_R$ ist 1 für Photonen\nund Elektronen und 20 für Alphateilchen.</p>",
    "name": "Energiedosis und Äquivalentdosis",
    "tab": "verstehen",
    "titel": "Energiedosis und Äquivalentdosis"
   },
   {
    "abschnitt": "Dosimetrie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\begin{aligned} -\\left\\langle\\frac{\\mathrm{d}E}{\\rho\\,\\mathrm{d}x}\\right\\rangle &= K z^2\\,\\frac{Z}{A}\\,\\frac{1}{\\beta^2}\\biggl[\\frac12\\ln\\frac{2m_ec^2\\beta^2\\gamma^2\\,T_\\text{max}}{I^2} \\\\ &\\quad - \\beta^2 - \\frac{\\delta}{2}\\biggr], \\end{aligned} \\\\ R(E_0) = \\int_0^{E_0} \\frac{\\mathrm{d}E}{|\\mathrm{d}E/\\mathrm{d}x|} \\end{gathered}",
     "\\begin{gathered} I(x) = I_0\\,\\mathrm{e}^{-\\mu x}, \\qquad \\mu = n\\sigma, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu}, \\\\ E(x) = E_0\\,\\mathrm{e}^{-x/X_0}, \\qquad \\cos\\theta = \\frac{1}{n\\beta} \\end{gathered}",
     "\\sigma_N = \\sqrt{N}, \\qquad H = w_R\\,D, \\qquad E = \\sum_T w_T H_T"
    ],
    "html": "$$ \\begin{gathered} \\begin{aligned} -\\left\\langle\\frac{\\mathrm{d}E}{\\rho\\,\\mathrm{d}x}\\right\\rangle &= K z^2\\,\\frac{Z}{A}\\,\\frac{1}{\\beta^2}\\biggl[\\frac12\\ln\\frac{2m_ec^2\\beta^2\\gamma^2\\,T_\\text{max}}{I^2} \\\\ &\\quad - \\beta^2 - \\frac{\\delta}{2}\\biggr], \\end{aligned} \\\\ R(E_0) = \\int_0^{E_0} \\frac{\\mathrm{d}E}{|\\mathrm{d}E/\\mathrm{d}x|} \\end{gathered} $$\n$$ \\begin{gathered} I(x) = I_0\\,\\mathrm{e}^{-\\mu x}, \\qquad \\mu = n\\sigma, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu}, \\\\ E(x) = E_0\\,\\mathrm{e}^{-x/X_0}, \\qquad \\cos\\theta = \\frac{1}{n\\beta} \\end{gathered} $$\n$$ \\sigma_N = \\sqrt{N}, \\qquad H = w_R\\,D, \\qquad E = \\sum_T w_T H_T $$",
    "name": "Strahlung in Materie",
    "tab": "vertiefung",
    "titel": "Strahlung in Materie"
   }
  ],
  "symbole": {
   "A": "Massenzahl des Absorbers (molare Masse in g/mol); bei Quellen: Aktivität",
   "D": "Energiedosis",
   "E": "Energie; in der Dosimetrie: effektive Dosis",
   "E_0": "Anfangsenergie",
   "E_c": "kritische Energie (Ionisation gleich Bremsstrahlung)",
   "E_γ": "Energie des Photons",
   "E′": "Energie nach dem Stoß",
   "E′_γ": "Energie des gestreuten Photons",
   "F": "Fano-Faktor",
   "F_⊥": "Kraft quer zur Flugbahn",
   "H": "Äquivalentdosis",
   "H_T": "Organdosis des Gewebes T",
   "I": "Intensität; in der Bethe-Bloch-Formel: mittlere Anregungsenergie",
   "I_0": "Intensität vor dem Absorber",
   "K": "Konstante der Bethe-Bloch-Formel, 0,307 MeV cm²/mol",
   "M": "Masse des einfallenden Teilchens",
   "M_1": "Masse des ersten Teilchens",
   "M_2": "Masse des zweiten Teilchens",
   "M_p": "Masse des Protons",
   "M_α": "Masse des Alphateilchens",
   "N": "Zahl der Ladungsträgerpaare bzw. der gezählten Ereignisse",
   "N_A": "Avogadro-Konstante",
   "N_Q": "Zahl der Ereignisse mit Quelle",
   "N_U": "Zahl der Ereignisse ohne Quelle (Untergrund)",
   "Q": "Q-Wert: bei der Reaktion frei werdende Energie",
   "R": "Reichweite",
   "T": "kinetische Energie",
   "T_max": "größte Energie, die bei einem Stoß auf ein Elektron übergehen kann",
   "X_0": "Strahlungslänge",
   "Z": "Ordnungszahl des Absorbers",
   "b": "Stoßparameter",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung; in Exponenten Eulersche Zahl",
   "m": "Zählrate des Detektors (gemessen); sonst Masse",
   "m_e": "Masse des Elektrons",
   "n": "Teilchenzahldichte der Atome; bei Tscherenkow: Brechungsindex; sonst wahre Zählrate",
   "n_e": "Elektronendichte des Absorbers",
   "p": "Impuls; bei Quellen: Anteil der Zerfälle mit Photon",
   "r": "Zählrate; sonst Abstand",
   "r_Q": "Zählrate mit Quelle",
   "r_U": "Zählrate des Untergrunds",
   "r_e": "klassischer Elektronenradius (2,82 fm)",
   "t": "Messzeit",
   "t_Q": "Messzeit mit Quelle",
   "t_U": "Messzeit des Untergrunds",
   "v": "Geschwindigkeit",
   "v′": "Geschwindigkeit nach dem Stoß",
   "w": "mittlere Energie pro Ladungsträgerpaar",
   "w_R": "Strahlungs-Wichtungsfaktor",
   "w_T": "Gewebe-Wichtungsfaktor",
   "x": "Dicke des Absorbers bzw. durchlaufene Strecke",
   "x_1/2": "Halbwertsdicke",
   "z": "Ladungszahl des einfallenden Teilchens",
   "α": "Anteil der Energie, der dem Neutron nach einem zentralen Stoß bleibt",
   "β": "Geschwindigkeit in Einheiten von c",
   "γ": "Lorentz-Faktor; sonst Photon",
   "δ": "Dichtekorrektur der Bethe-Bloch-Formel",
   "ε": "Photonenenergie in Einheiten von m_e c²",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Streuwinkel bzw. Öffnungswinkel des Tscherenkow-Kegels",
   "μ": "linearer Schwächungskoeffizient; bei Poisson: Erwartungswert",
   "μ_en": "Energieabsorptionskoeffizient",
   "ξ": "mittlerer logarithmischer Energieverlust pro Stoß",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "σ": "Wirkungsquerschnitt; in der Statistik: Standardabweichung",
   "τ": "Totzeit des Zählers"
  }
 },
 "streutheorie": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\psi^{(+)}(\\vec r) \\;\\xrightarrow{\\;r\\to\\infty\\;}\\; \\mathrm{e}^{\\mathrm{i}kz} + f(\\theta,\\varphi)\\,\\frac{\\mathrm{e}^{\\mathrm{i}kr}}{r}"
    ],
    "grund": true,
    "html": "<p>Weit weg vom Ziel besteht die Welle aus der einlaufenden\nebenen Welle und einer auslaufenden Kugelwelle. Die Streuamplitude $f$ sagt, wie stark\nin die Richtung $(\\theta, \\varphi)$ gestreut wird.</p>",
    "name": "Streuwelle",
    "tab": "verstehen",
    "titel": "Streuwelle"
   },
   {
    "abschnitt": "Streuzustand und Streuamplitude",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\mathrm{d}\\sigma}{\\mathrm{d}\\Omega} = |f(\\theta,\\varphi)|^2 , \\qquad \\sigma_\\text{tot} = \\int |f|^2\\,\\mathrm{d}\\Omega ."
    ],
    "html": "$$ \\frac{\\mathrm{d}\\sigma}{\\mathrm{d}\\Omega} = |f(\\theta,\\varphi)|^2 , \\qquad \\sigma_\\text{tot} = \\int |f|^2\\,\\mathrm{d}\\Omega . $$\n<p>Die gesamte Physik des Streuprozesses steckt in der Streuamplitude $f$. Die Messung liefert nur ihr Betragsquadrat.</p>",
    "name": "Streuamplitude und Wirkungsquerschnitt",
    "tab": "vertiefung",
    "titel": "Streuamplitude und Wirkungsquerschnitt"
   },
   {
    "abschnitt": "Die erste Born-Näherung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f^{(1)}(\\theta,\\varphi) = -\\frac{m}{2\\pi\\hbar^2}\\int\\mathrm{e}^{-\\mathrm{i}\\vec q\\cdot\\vec r}\\,V(\\vec r)\\,\\mathrm{d}^3r , \\\\ |\\vec q| = 2k\\sin\\frac{\\theta}{2} . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} f^{(1)}(\\theta,\\varphi) = -\\frac{m}{2\\pi\\hbar^2}\\int\\mathrm{e}^{-\\mathrm{i}\\vec q\\cdot\\vec r}\\,V(\\vec r)\\,\\mathrm{d}^3r , \\\\ |\\vec q| = 2k\\sin\\frac{\\theta}{2} . \\end{gathered} $$\n<p>Für ein kugelsymmetrisches Potential: $f^{(1)}(\\theta) = -\\frac{2m}{\\hbar^2 q}\\int_0^\\infty r\\,V(r)\\sin(qr)\\,\\mathrm{d}r$.</p>",
    "name": "Erste Born-Näherung",
    "tab": "vertiefung",
    "titel": "erste Born-Näherung"
   },
   {
    "abschnitt": "Partialwellen und Streuphasen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(\\theta) = \\frac1k\\sum_{\\ell=0}^\\infty(2\\ell + 1)\\,\\mathrm{e}^{\\mathrm{i}\\delta_\\ell}\\sin\\delta_\\ell\\,P_\\ell(\\cos\\theta) , \\\\ \\sigma_\\text{tot} = \\frac{4\\pi}{k^2}\\sum_{\\ell=0}^\\infty(2\\ell + 1)\\sin^2\\delta_\\ell . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} f(\\theta) = \\frac1k\\sum_{\\ell=0}^\\infty(2\\ell + 1)\\,\\mathrm{e}^{\\mathrm{i}\\delta_\\ell}\\sin\\delta_\\ell\\,P_\\ell(\\cos\\theta) , \\\\ \\sigma_\\text{tot} = \\frac{4\\pi}{k^2}\\sum_{\\ell=0}^\\infty(2\\ell + 1)\\sin^2\\delta_\\ell . \\end{gathered} $$\n<p>Jeder Kanal trägt höchstens $\\frac{4\\pi}{k^2}(2\\ell + 1)$ bei (Unitaritätsgrenze, erreicht bei $\\delta_\\ell = \\pi/2$).</p>",
    "name": "Partialwellenzerlegung",
    "tab": "vertiefung",
    "titel": "Partialwellenzerlegung"
   }
  ],
  "symbole": {
   "A": "Fläche des Detektors oder Massenzahl",
   "A_ℓ": "Koeffizient der Partialwelle ℓ",
   "B": "Amplitude der Welle außerhalb des Topfs",
   "E": "Energie des Teilchens",
   "E_R": "Energie der Resonanz",
   "G": "Green-Funktion",
   "H": "Hamiltonoperator",
   "H_0": "Hamiltonoperator des freien Teilchens",
   "K": "Wellenzahl im Inneren des Topfs",
   "L_ℓ": "logarithmische Ableitung der Radialfunktion bei r = a",
   "M": "molare Masse",
   "N": "Zählrate: gestreute Teilchen pro Zeit",
   "N_A": "Avogadro-Konstante",
   "N_ein": "Zahl der einfallenden Teilchen pro Zeit",
   "P_1": "Legendre-Polynom zu ℓ = 1",
   "P_ℓ": "Legendre-Polynom",
   "P_ℓ′": "Legendre-Polynom",
   "R": "Reflexionswahrscheinlichkeit",
   "R_ℓ": "Radialfunktion der Partialwelle ℓ",
   "R′_ℓ": "Ableitung von R_ℓ (Radialfunktion der Partialwelle ℓ)",
   "T": "T-Matrix oder Transmissionswahrscheinlichkeit",
   "U_0": "Tiefe des anziehenden Topfs",
   "V": "Potential",
   "V_0": "Stärke des Potentials",
   "Z_1": "Ladungszahl des Geschosses",
   "Z_2": "Ladungszahl des Zielkerns",
   "a": "Reichweite bzw. Radius des Potentials",
   "a_s": "Streulänge",
   "b": "Stoßparameter",
   "c": "Lichtgeschwindigkeit",
   "d": "Dicke der Folie",
   "e": "Elementarladung oder Eulersche Zahl",
   "f": "Streuamplitude",
   "i": "imaginäre Einheit",
   "j": "Wahrscheinlichkeitsstromdichte",
   "j_1": "sphärische Besselfunktion für ℓ = 1",
   "j_ein": "Stromdichte der einfallenden Welle",
   "j_r": "radiale Stromdichte der Streuwelle",
   "j_ℓ": "sphärische Besselfunktion",
   "j′_ℓ": "Ableitung von j_ℓ (sphärische Besselfunktion)",
   "k": "Wellenzahl",
   "k_0": "Wellenzahl aus der Topftiefe",
   "k_f": "Wellenvektor des gestreuten Teilchens",
   "k_i": "Wellenvektor des einfallenden Teilchens",
   "m": "Masse des gestreuten Teilchens",
   "m_n": "Neutronenmasse",
   "m_π": "Masse des Pions",
   "n": "Zahl der Streuzentren pro Volumen",
   "n_1": "sphärische Neumann-Funktion für ℓ = 1",
   "n_ℓ": "sphärische Neumann-Funktion",
   "n′_ℓ": "Ableitung von n_ℓ (sphärische Neumann-Funktion)",
   "p": "Impuls; als Name: Partialwelle ℓ = 1",
   "q": "Impulsübertrag",
   "q_1": "Impulsübertrag am ersten Minimum",
   "q_max": "größter Impulsübertrag",
   "r": "Abstand vom Streuzentrum bzw. Ortsvektor",
   "r_eff": "effektive Reichweite",
   "r′": "Ort im Streupotential, über den integriert wird",
   "t": "Transmissionsamplitude",
   "u": "Radialfunktion",
   "u_0": "Radialfunktion der s-Welle",
   "u_ℓ": "Radialfunktion der Partialwelle ℓ",
   "u′": "Ableitung von u (Radialfunktion)",
   "u′′": "zweite Ableitung von u (Radialfunktion)",
   "u′′_ℓ": "zweite Ableitung von u_ℓ (Radialfunktion der Partialwelle ℓ)",
   "v": "Geschwindigkeit",
   "x": "Ort (eindimensional) oder Abkürzung für cos θ",
   "x′": "Ort, über den integriert wird",
   "z": "Koordinate in Einfallsrichtung",
   "ħ": "reduzierte Plancksche Konstante",
   "α": "Stärke des Deltapotentials",
   "β": "dimensionslose Stärke des Deltapotentials",
   "δ": "Streuphase oder Diracsche Deltafunktion",
   "δ_0": "Streuphase der s-Welle",
   "δ_1": "Streuphase der p-Welle",
   "δ_ℓ": "Streuphase der Partialwelle ℓ",
   "δ_ℓℓ′": "Kronecker-Delta",
   "ε_0": "elektrische Feldkonstante",
   "η": "kleine positive Zahl (wählt die auslaufende Welle)",
   "θ": "Streuwinkel",
   "θ_1": "Winkel des ersten Minimums",
   "θ_2": "Winkel des zweiten Minimums",
   "θ_3": "Winkel des dritten Minimums",
   "κ": "Kopplungskonstante des Coulomb-Potentials",
   "λ": "de-Broglie-Wellenlänge",
   "μ": "inverse Reichweite des Yukawa-Potentials",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "σ": "Wirkungsquerschnitt",
   "σ_max": "größtmöglicher Wirkungsquerschnitt",
   "σ_tot": "totaler Wirkungsquerschnitt",
   "σ_ℓ": "Wirkungsquerschnitt der Partialwelle ℓ",
   "φ": "Azimutwinkel",
   "ψ": "Wellenfunktion",
   "ψ′": "Ableitung von ψ (Wellenfunktion)",
   "◌̂": "als Operator"
  }
 },
 "stroemende-fluide": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A_1\\,v_1 = A_2\\,v_2"
    ],
    "grund": true,
    "html": "<p>Querschnitt mal Geschwindigkeit ist an\njeder Stelle des Rohres gleich. Halbiert sich der Querschnitt $A$, verdoppelt sich die\nGeschwindigkeit $v$.</p>",
    "name": "Kontinuitätsgleichung",
    "tab": "verstehen",
    "titel": "Kontinuitätsgleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathit{Re} = \\frac{\\rho\\,v\\,L}{\\eta}"
    ],
    "grund": true,
    "html": "<p>Diese Zahl ohne Einheit vergleicht die Trägheit des\nFluids mit seiner Zähigkeit ($L$ ist die Größe des Hindernisses oder der\nRohrdurchmesser). Ist sie groß, wird die Strömung turbulent, in Rohren etwa oberhalb\nvon 2300.</p>",
    "name": "Reynolds-Zahl",
    "tab": "verstehen",
    "titel": "Reynolds-Zahl"
   },
   {
    "abschnitt": "Die Bernoulli-Gleichung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "p + \\tfrac12\\,\\rho\\,v^2 + \\rho\\,g\\,h = \\text{const}"
    ],
    "html": "$$ p + \\tfrac12\\,\\rho\\,v^2 + \\rho\\,g\\,h = \\text{const} $$\n<p>entlang einer Stromlinie in einer stationären Strömung eines\nidealen (inkompressiblen, reibungsfreien) Fluids. Jeder Term ist\neine Energie pro Volumen und hat die Einheit eines Drucks:\n$p$ heißt <em>statischer Druck</em>, $p_\\text{s} = \\tfrac12\\rho v^2$\n<em>Staudruck</em> oder dynamischer Druck. In einem waagerechten\nRohr ist der <em>Gesamtdruck</em> $p_0 = p + \\tfrac12\\rho v^2$\nüberall gleich.</p>",
    "name": "Bernoulli-Gleichung",
    "tab": "vertiefung",
    "titel": "Bernoulli-Gleichung"
   },
   {
    "abschnitt": "Das Gesetz von Hagen-Poiseuille",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\dot V = \\frac{\\pi\\,R^4}{8\\,\\eta\\,L}\\;\\Delta p"
    ],
    "html": "$$ \\dot V = \\frac{\\pi\\,R^4}{8\\,\\eta\\,L}\\;\\Delta p $$\n<p>für laminare Strömung einer newtonschen Flüssigkeit durch ein\nRohr mit Radius $R$ und Länge $L$. In der Zeit $t$ fließt das\nVolumen $V = \\dot V t$. Die mittlere Geschwindigkeit\n$\\bar v = \\dot V/(\\pi R^2)$ ist halb so groß wie die in der Mitte\n(Aufgabe 5).</p>",
    "name": "Gesetz von Hagen-Poiseuille",
    "tab": "vertiefung",
    "titel": "Gesetz von Hagen-Poiseuille"
   },
   {
    "abschnitt": "Die Reynolds-Zahl",
    "art": "",
    "aus_text": true,
    "formeln": [
     "A v = \\text{const}",
     "\\partial\\rho/\\partial t + \\nabla\\cdot(\\rho\\vec v) = 0",
     "p + \\tfrac12\\rho v^2 + \\rho g h = \\text{const}",
     "\\tau = \\eta\\,\\mathrm{d}v/\\mathrm{d}z",
     "\\dot V = \\pi R^4 \\Delta p/(8\\eta L)",
     "F_\\text{R} = 6\\pi\\eta R v"
    ],
    "html": "<p>Kontinuität: $A v = \\text{const}$, allgemein\n$\\partial\\rho/\\partial t + \\nabla\\cdot(\\rho\\vec v) = 0$.\nBernoulli (ideal, stationär):\n$p + \\tfrac12\\rho v^2 + \\rho g h = \\text{const}$.\nViskosität: $\\tau = \\eta\\,\\mathrm{d}v/\\mathrm{d}z$.\nHagen-Poiseuille: $\\dot V = \\pi R^4 \\Delta p/(8\\eta L)$.\nStokes: <span>$F_\\text{R} = 6\\pi\\eta R v$</span>.\nReynolds-Zahl $\\mathit{Re} = \\rho v L/\\eta$, im Rohr laminar bis\netwa 2300.</p>",
    "name": "Die Reynolds-Zahl",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche (bei der Plattenströmung: Plattenfläche)",
   "A_1": "Querschnitt an Stelle 1",
   "A_2": "Querschnitt an Stelle 2",
   "A_K": "Querschnitt des Spritzenkolbens",
   "F": "Kraft",
   "F_R": "Reibungskraft",
   "G": "Schubmodul",
   "H": "Höhe des Wasserspiegels",
   "L": "Länge des Rohrs (bei der Reynolds-Zahl: charakteristische Länge)",
   "R": "Radius des Rohrs bzw. der Kugel",
   "R_S": "Strömungswiderstand",
   "T": "Höhe des Tischs",
   "V": "Volumen (mit Punkt: Volumenstrom)",
   "V_1": "Volumen an Stelle 1",
   "V_2": "Volumen an Stelle 2",
   "W_1": "Arbeit an Stelle 1",
   "d": "Abstand der Platten",
   "d_1": "Durchmesser an Stelle 1",
   "d_2": "Durchmesser an Stelle 2",
   "g": "Fallbeschleunigung",
   "h": "Höhe (bei Torricelli: Tiefe unter dem Wasserspiegel)",
   "h_1": "Höhe von Stelle 1",
   "h_2": "Höhe von Stelle 2",
   "j": "Massenstromdichte",
   "m": "Masse",
   "p": "Druck",
   "p_0": "Gesamtdruck",
   "p_1": "Druck an Stelle 1",
   "p_2": "Druck an Stelle 2",
   "p_atm": "äußerer Luftdruck",
   "p_oben": "Druck an der Oberseite",
   "p_s": "Staudruck",
   "p_unten": "Druck an der Unterseite",
   "r": "Ort (bzw. Abstand von der Rohrachse)",
   "t": "Zeit",
   "v": "Strömungsgeschwindigkeit",
   "v_1": "Geschwindigkeit an Stelle 1",
   "v_2": "Geschwindigkeit an Stelle 2",
   "v_max": "größte Geschwindigkeit (in der Rohrmitte)",
   "v_∞": "Endgeschwindigkeit der sinkenden Kugel",
   "x": "Ort entlang der Strömung (in Aufgabe 6: Wurfweite)",
   "x_1": "Weg an Stelle 1",
   "y": "Höhe des Lochs über dem Boden",
   "z": "Ort senkrecht zur Strömung",
   "γ": "Scherwinkel (mit Punkt: Scherrate)",
   "η": "Viskosität (Zähigkeit)",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl π ≈ 3,14159",
   "ρ": "Dichte",
   "ρ_Fl": "Dichte der Flüssigkeit",
   "ρ_K": "Dichte der Kugel",
   "τ": "Schubspannung",
   "τ_xz": "Schubspannung",
   "◌̄": "Mittelwert"
  }
 },
 "strom-widerstand": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "I = \\mathrm{d}Q/\\mathrm{d}t"
    ],
    "grund": true,
    "html": "<p>Die Stromstärke $I$ ist die Ladung $Q$, die pro Zeit $t$ durch den\nQuerschnitt fließt. Ein Ampere heißt ein Coulomb pro Sekunde.</p>",
    "name": "Stromstärke",
    "tab": "verstehen",
    "titel": "Stromstärke"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U = R\\,I, \\qquad R = \\rho_S\\,\\frac{L}{A}"
    ],
    "grund": true,
    "html": "<p>Bei festem Widerstand $R$ wächst der Strom im gleichen Verhältnis wie die Spannung $U$.\nEin Draht der Länge $L$ und der Querschnittsfläche $A$ hat umso mehr Widerstand,\nje länger und dünner er ist; $\\rho_S$ ist der spezifische Widerstand des Materials.</p>",
    "name": "Ohmsches Gesetz",
    "tab": "verstehen",
    "titel": "Ohmsches Gesetz"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "P = U I = R I^2"
    ],
    "grund": true,
    "html": "<p>So viel Leistung $P$ wird im Widerstand in Wärme umgesetzt. Doppelter Strom\nbedeutet vierfache Wärme.</p>",
    "name": "Joulesche Wärme",
    "tab": "verstehen",
    "titel": "Joulesche Wärme"
   },
   {
    "abschnitt": "Innenwiderstand und Leistungsanpassung",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\vec{j} = nq\\vec{v}_D",
     "\\vec{j} = \\sigma\\vec{E}",
     "R = \\sum R_k",
     "1/R = \\sum 1/R_k",
     "\\sum I = 0",
     "\\sum U = 0"
    ],
    "html": "<p>$I = \\mathrm{d}Q/\\mathrm{d}t$, $\\vec{j} = nq\\vec{v}_D$, $\\vec{j} = \\sigma\\vec{E}$, $R = \\rho_S L/A$,\n$U = RI$, $P = UI$. Reihe: $R = \\sum R_k$, parallel: $1/R = \\sum 1/R_k$. Knoten:\n$\\sum I = 0$, Masche: $\\sum U = 0$. Leistungsanpassung bei $R_a = R_i$ mit\n$50\\,\\%$ Wirkungsgrad. Das Ohmsche Gesetz gilt nur für Leiter mit konstantem $\\sigma$.</p>",
    "name": "Innenwiderstand und Leistungsanpassung",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Querschnittsfläche",
   "E": "elektrische Feldstärke",
   "I": "Stromstärke",
   "I_2": "Strom durch Zweig 2",
   "I_3": "Strom durch Zweig 3",
   "L": "Länge des Leiters",
   "P": "Leistung",
   "Q": "Ladung",
   "R": "Widerstand",
   "R_1": "Widerstand 1",
   "R_2": "Widerstand 2",
   "R_3": "Widerstand 3",
   "R_a": "Lastwiderstand (äußerer Widerstand)",
   "R_i": "Innenwiderstand der Quelle",
   "R′": "Widerstand des gestreckten Drahts",
   "T": "absolute Temperatur",
   "U": "Spannung",
   "U_0": "Quellenspannung (Leerlaufspannung)",
   "U_1": "Spannung am Widerstand 1",
   "U_a": "Klemmenspannung",
   "W": "Arbeit bzw. Energie",
   "a": "Beschleunigung zwischen zwei Stößen",
   "c": "spezifische Wärmekapazität",
   "d": "Durchmesser",
   "e": "Elementarladung, 1,602·10⁻¹⁹ C",
   "j": "Stromdichte",
   "k_B": "Boltzmann-Konstante, 1,381·10⁻²³ J/K",
   "m": "Masse eines Ladungsträgers",
   "n": "Teilchendichte der Ladungsträger",
   "q": "Ladung eines Ladungsträgers",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_D": "Driftgeschwindigkeit",
   "Δ": "Änderung",
   "Λ": "mittlere freie Weglänge",
   "η": "Wirkungsgrad",
   "π": "Kreiszahl",
   "ρ": "Ladungsdichte",
   "ρ_S": "spezifischer Widerstand",
   "σ": "elektrische Leitfähigkeit",
   "τ": "mittlere Zeit zwischen zwei Stößen",
   "◌̄": "Mittelwert"
  }
 },
 "strukturbestimmung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "2d\\sin\\theta = n\\lambda"
    ],
    "grund": true,
    "html": "<p>Ein heller Reflex entsteht, wenn der Umweg zwischen\nzwei Atomebenen im Abstand $d$ ein ganzes Vielfaches $n$ der Wellenlänge $\\lambda$ ist.\n$\\theta$ ist der Winkel zwischen Strahl und Ebene.</p>",
    "name": "Bragg-Bedingung",
    "tab": "verstehen",
    "titel": "Bragg-Bedingung"
   },
   {
    "abschnitt": "Bragg-Bedingung und Ewald-Kugel",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\vec k' - \\vec k = \\vec G \\quad \\Longleftrightarrow\\quad 2d_{hkl}\\sin\\theta = \\lambda, \\\\ q = \\frac{4\\pi}{\\lambda}\\sin\\theta \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} \\vec k' - \\vec k = \\vec G \\quad \\Longleftrightarrow\\quad 2d_{hkl}\\sin\\theta = \\lambda, \\\\ q = \\frac{4\\pi}{\\lambda}\\sin\\theta \\end{gathered} $$</p>\n<p>Ein Reflex entsteht nur, wenn der Streuvektor ein Vektor des reziproken Gitters ist.</p>",
    "name": "Beugungsbedingung",
    "tab": "vertiefung",
    "titel": "Beugungsbedingung"
   }
  ],
  "symbole": {
   "A": "Streuamplitude",
   "E": "Energie der Sonde",
   "F": "Strukturfaktor",
   "F_100": "Strukturfaktor des Reflexes (100)",
   "F_110": "Strukturfaktor des Reflexes (110)",
   "F_hkl": "Strukturfaktor des Reflexes (hkl)",
   "G": "reziproker Gittervektor",
   "G_hkl": "reziproker Gittervektor senkrecht zu den Ebenen (hkl)",
   "I": "Streuintensität",
   "I_0": "Intensität ohne Wärmebewegung",
   "N": "Zahl der Netzebenen bzw. Gitterzellen",
   "T": "Temperatur; als Vektor: Gittervektor",
   "V": "bestrahltes Probenvolumen",
   "V_Z": "Volumen der Elementarzelle",
   "Z": "Ordnungszahl (Zahl der Elektronen)",
   "a": "Gitterkonstante",
   "a_0": "Bohrscher Radius",
   "a_1": "erster Basisvektor des Gitters",
   "a_2": "zweiter Basisvektor des Gitters",
   "a_3": "dritter Basisvektor des Gitters",
   "a_i": "Basisvektor des Gitters",
   "b": "Streulänge eines Kerns für Neutronen",
   "b_1": "erster Basisvektor des reziproken Gitters",
   "b_2": "zweiter Basisvektor des reziproken Gitters",
   "b_3": "dritter Basisvektor des reziproken Gitters",
   "b_j": "Basisvektor des reziproken Gitters",
   "c": "Lichtgeschwindigkeit",
   "d": "Netzebenenabstand",
   "d_hkl": "Abstand benachbarter Netzebenen (hkl)",
   "e": "Eulersche Zahl",
   "f": "Atomformfaktor",
   "f_j": "Atomformfaktor des Basisatoms j",
   "h": "erster Millerscher Index; allein auch Plancksches Wirkungsquantum",
   "j": "Nummer des Atoms in der Basis",
   "k": "Betrag des Wellenvektors; als Index: zweiter Millerscher Index",
   "k_B": "Boltzmann-Konstante",
   "k′": "Wellenvektor der gestreuten Welle",
   "l": "dritter Millerscher Index",
   "m": "Masse",
   "m_e": "Masse des Elektrons",
   "m_n": "Masse des Neutrons",
   "n": "Beugungsordnung; als n(r): Streudichte",
   "n_G": "Fourier-Koeffizient der Streudichte",
   "p": "Impuls",
   "q": "Streuvektor (Impulsübertrag durch ħ)",
   "r": "Ort (als Vektor) bzw. Abstand vom Kern",
   "r_j": "Lage des Basisatoms j",
   "t": "Zeit",
   "u": "Auslenkung eines Atoms aus der Ruhelage",
   "u_j": "Koordinate des Basisatoms j längs a₁",
   "v_j": "Koordinate des Basisatoms j längs a₂",
   "w_j": "Koordinate des Basisatoms j längs a₃",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "δ": "Dirac-Delta",
   "δ_ij": "Kronecker-Delta: 1 für i = j, sonst 0",
   "θ": "Glanzwinkel (Bragg-Winkel), halber Streuwinkel",
   "θ_E": "Einstein-Temperatur",
   "λ": "Wellenlänge",
   "π": "Kreiszahl",
   "φ": "Phase",
   "ω": "Kreisfrequenz",
   "◌̂": "Einheitsvektor"
  }
 },
 "sturm-liouville": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "-\\bigl(p(x)\\,y'\\bigr)' + q(x)\\,y = \\lambda\\,w(x)\\,y"
    ],
    "grund": true,
    "html": "<p>Gesucht sind die\nZahlen $\\lambda$ (Eigenwerte), für die es eine Lösung gibt, die\nauch die Randbedingungen erfüllt.</p>",
    "name": "Sturm-Liouville-Gleichung",
    "tab": "verstehen",
    "titel": "Sturm-Liouville-Gleichung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\int_a^b y_m(x)\\,y_n(x)\\,w(x)\\,\\mathrm dx = 0 \\quad (m \\ne n)"
    ],
    "grund": true,
    "html": "<p>Zwei\nEigenfunktionen zu verschiedenen Eigenwerten sind „senkrecht“,\nwenn man jede Stelle mit der Dichte $w$ gewichtet.</p>",
    "name": "Orthogonalität mit Gewicht",
    "tab": "verstehen",
    "titel": "Orthogonalität mit Gewicht"
   },
   {
    "abschnitt": "Was bringt ein Knoten mehr?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<ul>\n<li>Separation in Polar-, Zylinder- oder Kugelkoordinaten führt\nauf Sturm-Liouville-Probleme. Ihre Lösungen sind die speziellen\nFunktionen (Bessel, Legendre, Hermite, Laguerre).</li>\n<li>Der Operator ist symmetrisch wie eine symmetrische Matrix:\nDie Eigenwerte sind reell, die Eigenfunktionen orthogonal mit\neinem Gewicht und vollständig.</li>\n<li>Die $n$-te Eigenfunktion hat $n - 1$ Knoten. Der kleinste\nEigenwert ist das Minimum des Rayleigh-Quotienten; jede geratene\nForm liefert eine obere Schranke.</li>\n</ul>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Die Sturm-Liouville-Form",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} L y := -\\bigl(p\\,y'\\bigr)' + q\\,y = \\lambda\\,w\\,y \\quad\\text{auf } (a, b), \\\\ \\alpha_1 y(a) + \\alpha_2 y'(a) = 0, \\qquad \\beta_1 y(b) + \\beta_2 y'(b) = 0 \\end{gathered}"
    ],
    "html": "<p>Ein <strong>reguläres Sturm-Liouville-Problem</strong> ist das\nEigenwertproblem</p>\n$$ \\begin{gathered} L y := -\\bigl(p\\,y'\\bigr)' + q\\,y = \\lambda\\,w\\,y \\quad\\text{auf } (a, b), \\\\ \\alpha_1 y(a) + \\alpha_2 y'(a) = 0, \\qquad \\beta_1 y(b) + \\beta_2 y'(b) = 0 \\end{gathered} $$\n<p>mit reellen $\\alpha_i$, $\\beta_i$, von denen in jeder Zeile\nmindestens einer nicht null ist (getrennte Randbedingungen).\nEine Zahl $\\lambda$, für die es eine Lösung $y \\ne 0$ gibt, heißt\nEigenwert, $y$ Eigenfunktion.</p>",
    "name": "Die Sturm-Liouville-Form",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Der Operator ist symmetrisch",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\lambda_1 \\lt \\lambda_2 \\lt \\lambda_3 \\lt \\ldots \\to \\infty .",
     "f = \\sum_{n=1}^\\infty c_n\\,y_n, \\qquad c_n = \\frac{\\int_a^b f\\,y_n\\,w\\,\\mathrm dx}{\\int_a^b y_n^2\\,w\\,\\mathrm dx} ,"
    ],
    "html": "<p>Ein reguläres Sturm-Liouville-Problem hat abzählbar unendlich\nviele Eigenwerte, alle reell und einfach,</p>\n$$ \\lambda_1 \\lt \\lambda_2 \\lt \\lambda_3 \\lt \\ldots \\to \\infty . $$\n<p>Die Eigenfunktion $y_n$ hat im offenen Intervall genau $n - 1$\nNullstellen (Oszillationssatz). Die Eigenfunktionen sind\northogonal bezüglich $w$ und vollständig: Jede Funktion $f$ mit\n$\\int_a^b f^2 w\\,\\mathrm dx \\lt \\infty$ ist</p>\n$$ f = \\sum_{n=1}^\\infty c_n\\,y_n, \\qquad c_n = \\frac{\\int_a^b f\\,y_n\\,w\\,\\mathrm dx}{\\int_a^b y_n^2\\,w\\,\\mathrm dx} , $$\n<p>konvergent im gewichteten quadratischen Mittel. Ist $f$ stetig\ndifferenzierbar und erfüllt die Randbedingungen, konvergiert die\nReihe gleichmäßig.</p>",
    "name": "Sturm-Liouville",
    "tab": "vertiefung",
    "titel": "Satz (Sturm-Liouville)"
   },
   {
    "abschnitt": "Der Rayleigh-Quotient",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\lambda_1 = \\min_{u \\ne 0} R[u]"
    ],
    "html": "$$ \\lambda_1 = \\min_{u \\ne 0} R[u] $$\n<p>über alle stetig differenzierbaren $u$, die die\n(Dirichlet-)Randbedingungen erfüllen. Jede Testfunktion gibt eine\nobere Schranke; ein Fehler der Ordnung $\\varepsilon$ in der Form\nmacht nur einen Fehler der Ordnung $\\varepsilon^2$ im\nEigenwert.</p>",
    "name": "Minimumprinzip von Rayleigh",
    "tab": "vertiefung",
    "titel": "Minimumprinzip von Rayleigh"
   },
   {
    "abschnitt": "Legendre-Polynome",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} P_l(x) = \\frac{1}{2^l\\,l!}\\,\\frac{\\mathrm d^l}{\\mathrm dx^l}\\bigl(x^2 - 1\\bigr)^l , \\\\ \\int_{-1}^{1} P_l\\,P_{l'}\\,\\mathrm dx = \\frac{2}{2l+1}\\,\\delta_{ll'} \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} P_l(x) = \\frac{1}{2^l\\,l!}\\,\\frac{\\mathrm d^l}{\\mathrm dx^l}\\bigl(x^2 - 1\\bigr)^l , \\\\ \\int_{-1}^{1} P_l\\,P_{l'}\\,\\mathrm dx = \\frac{2}{2l+1}\\,\\delta_{ll'} \\end{gathered} $$\n<p>(Formel von Rodrigues). Die ersten sind $P_0 = 1$, $P_1 = x$,\n$P_2 = \\frac12(3x^2 - 1)$, $P_3 = \\frac12(5x^3 - 3x)$,\n$P_4 = \\frac18(35x^4 - 30x^2 + 3)$.</p>",
    "name": "Legendre-Polynome",
    "tab": "vertiefung",
    "titel": "Legendre-Polynome"
   },
   {
    "abschnitt": "Bessel-Funktionen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\int_0^R J_m\\!\\Bigl(x_{mn}\\frac{r}{R}\\Bigr)\\,J_m\\!\\Bigl(x_{mn'}\\frac{r}{R}\\Bigr)\\,r\\,\\mathrm dr \\\\ &\\quad = \\frac{R^2}{2}\\,J_{m+1}(x_{mn})^2\\,\\delta_{nn'} \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} &\\int_0^R J_m\\!\\Bigl(x_{mn}\\frac{r}{R}\\Bigr)\\,J_m\\!\\Bigl(x_{mn'}\\frac{r}{R}\\Bigr)\\,r\\,\\mathrm dr \\\\ &\\quad = \\frac{R^2}{2}\\,J_{m+1}(x_{mn})^2\\,\\delta_{nn'} \\end{aligned} $$\n<p>Das Gewicht $r$ kommt aus dem Flächenelement\n$r\\,\\mathrm dr\\,\\mathrm d\\varphi$. Jede Funktion auf $[0, R]$ mit\n$f(R) = 0$ lässt sich nach diesen Funktionen entwickeln\n(Fourier-Bessel-Reihe).</p>",
    "name": "Orthogonalität der Bessel-Funktionen",
    "tab": "vertiefung",
    "titel": "Orthogonalität der Bessel-Funktionen"
   }
  ],
  "symbole": {
   "A": "Konstante",
   "A_l": "Koeffizient der Lösung r^l",
   "B": "Konstante",
   "B_l": "Koeffizient der Lösung r^(−l−1)",
   "E": "Energie",
   "E_0": "Stärke des äußeren Feldes",
   "E_z": "Feldstärke in z-Richtung",
   "F": "Spannkraft der Saite",
   "H_n": "Hermite-Polynom",
   "J_0": "Bessel-Funktion nullter Ordnung",
   "J_1": "Bessel-Funktion erster Ordnung",
   "J_2": "Bessel-Funktion zweiter Ordnung",
   "J_m": "Bessel-Funktion erster Art der Ordnung m",
   "J_m+1": "Bessel-Funktion der Ordnung m + 1",
   "J′_m": "Ableitung der Bessel-Funktion J_m",
   "L": "Sturm-Liouville-Operator bzw. Länge",
   "L_n": "Laguerre-Polynom",
   "P_0": "Legendre-Polynom vom Grad 0",
   "P_1": "Legendre-Polynom vom Grad 1",
   "P_2": "Legendre-Polynom vom Grad 2",
   "P_3": "Legendre-Polynom vom Grad 3",
   "P_4": "Legendre-Polynom vom Grad 4",
   "P_l": "Legendre-Polynom vom Grad l",
   "P_l′": "Legendre-Polynom vom Grad l′",
   "Q": "Gesamtladung",
   "R": "Radius bzw. Rayleigh-Quotient",
   "S": "Flächenspannung der Membran",
   "U": "Spannung der Halbkugeln",
   "V": "potentielle Energie",
   "W": "Wronski-Determinante",
   "X": "Ortsanteil im Produktansatz",
   "X′′": "zweite Ableitung von X (Ortsanteil im Produktansatz)",
   "Y_lm": "Kugelflächenfunktion",
   "Y_m": "Bessel-Funktion zweiter Art (Neumann-Funktion)",
   "Y′": "Ableitung von Y (Form der Eigenschwingung)",
   "a": "linker Rand des Intervalls",
   "a_l": "Legendre-Koeffizient",
   "b": "rechter Rand des Intervalls",
   "c": "Wellengeschwindigkeit",
   "c_n": "Entwicklungskoeffizient",
   "e": "Eulersche Zahl",
   "f": "zu entwickelnde Funktion bzw. Frequenz",
   "f_01": "Grundfrequenz der Membran",
   "f_02": "Eigenfrequenz der Mode (0, 2)",
   "f_11": "Eigenfrequenz der Mode (1, 1)",
   "f_21": "Eigenfrequenz der Mode (2, 1)",
   "f_mn": "Eigenfrequenz der Mode (m, n)",
   "g": "Fallbeschleunigung",
   "h": "Eindrücktiefe in der Mitte",
   "j": "Summationsindex",
   "k": "Wellenzahl",
   "k_01": "Wellenzahl der Grundschwingung",
   "k_mn": "Wellenzahl der Mode (m, n)",
   "k_n": "Wellenzahl der n-ten Mode",
   "l": "Grad des Legendre-Polynoms (Drehimpulsquantenzahl)",
   "m": "Ordnung der Bessel-Funktion bzw. magnetische Quantenzahl",
   "n": "Nummer der Eigenfunktion bzw. der Nullstelle",
   "p": "Koeffizientenfunktion vor der Ableitung (Steifigkeit)",
   "p′": "Ableitung von p (Koeffizientenfunktion)",
   "q": "Koeffizientenfunktion ohne Ableitung (Potential)",
   "r": "Abstand von der Mitte bzw. vom Ursprung",
   "r_<": "kleinerer der beiden Beträge",
   "r_>": "größerer der beiden Beträge",
   "r′": "zweiter Ort, zum Beispiel der einer Punktladung",
   "s": "Integrationsvariable",
   "t": "Zeit",
   "u": "Funktion (Auslenkung, Potential) bzw. Testfunktion",
   "u_0": "Anfangsform des Fells",
   "u′": "Ableitung von u (Funktion bzw. Testfunktion)",
   "v": "zweite Testfunktion",
   "v′": "Ableitung von v (zweite Testfunktion)",
   "w": "Gewichtsfunktion (Dichte)",
   "x": "unabhängige Variable (Ort, cos θ oder Radius)",
   "x_01": "erste Nullstelle von J_0",
   "x_02": "zweite Nullstelle von J_0",
   "x_03": "dritte Nullstelle von J_0",
   "x_0n": "n-te Nullstelle von J_0",
   "x_11": "erste Nullstelle von J_1",
   "x_12": "zweite Nullstelle von J_1",
   "x_1n": "n-te Nullstelle von J_1",
   "x_2n": "n-te Nullstelle von J_2",
   "x_3n": "n-te Nullstelle von J_3",
   "x_mk": "k-te Nullstelle von J_m",
   "x_mn": "n-te Nullstelle von J_m",
   "x_mn′": "n′-te Nullstelle von J_m",
   "y": "gesuchte Funktion (Eigenfunktion)",
   "y_m": "m-te Eigenfunktion",
   "y_n": "n-te Eigenfunktion",
   "y′": "Ableitung von y (gesuchte Funktion)",
   "y′′": "zweite Ableitung von y (gesuchte Funktion)",
   "z": "Hilfsvariable bzw. Koordinate auf der Achse",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "Θ": "Winkelanteil im Produktansatz",
   "Φ": "elektrisches Potential",
   "Φ_0": "Potential auf der Kugel",
   "α_1": "Koeffizient der Randbedingung",
   "α_2": "Koeffizient der Randbedingung",
   "α_i": "Koeffizienten der linken Randbedingung",
   "β_1": "Koeffizient der Randbedingung",
   "β_2": "Koeffizient der Randbedingung",
   "β_i": "Koeffizienten der rechten Randbedingung",
   "γ": "Winkel zwischen den Ortsvektoren",
   "δ_ll′": "Kronecker-Delta",
   "δ_nn′": "Kronecker-Delta",
   "ε": "kleine Abweichung der Form",
   "ε_0": "elektrische Feldkonstante",
   "ε_r": "relative Permittivität",
   "θ": "Polarwinkel in Kugelkoordinaten",
   "λ": "Eigenwert",
   "λ_1": "kleinster Eigenwert",
   "λ_m": "m-ter Eigenwert",
   "λ_n": "n-ter Eigenwert",
   "μ": "Massenbelegung der Saite",
   "μ_0": "Massenbelegung am dünnen Ende",
   "μ_int": "integrierender Faktor",
   "π": "Kreiszahl",
   "ρ": "Radialanteil im Produktansatz",
   "σ": "Flächendichte der Membran",
   "τ": "Integrationsvariable",
   "φ": "Polarwinkel (Azimut)",
   "ψ": "Wellenfunktion",
   "ψ′′": "zweite Ableitung von ψ (Wellenfunktion)",
   "ω": "Kreisfrequenz",
   "ω_n": "Kreisfrequenz der n-ten Eigenschwingung",
   "◌̄": "komplex konjugiert"
  }
 },
 "taylor": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\sin\\theta = \\theta - \\frac{\\theta^3}{6} + \\frac{\\theta^5}{120} - \\dots"
    ],
    "grund": true,
    "html": "<p>Der erste Term ist die\nKleinwinkelnäherung, der zweite zeigt, wie groß ihr Fehler\nist.</p>",
    "name": "Sinusreihe",
    "tab": "verstehen",
    "titel": "Sinusreihe"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(1 + x)^\\alpha \\approx 1 + \\alpha x \\quad\\text{für}\\ |x| \\ll 1"
    ],
    "grund": true,
    "html": "<p>Die wohl meistbenutzte\nNäherung der Physik, das Taylorpolynom vom Grad&nbsp;1 der\nPotenzfunktion um die Eins.</p>",
    "name": "Binomische Näherung",
    "tab": "verstehen",
    "titel": "Binomische Näherung"
   },
   {
    "abschnitt": "Das Taylorpolynom",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k"
    ],
    "html": "<p>Ist $f\\colon I \\to \\mathbb R$ in $x_0 \\in I$ $n$-mal\ndifferenzierbar, so heißt\n$$ T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k $$\ndas <strong>$n$-te Taylorpolynom</strong> von $f$ um $x_0$ und\n$R_n(x) = f(x) - T_n(x)$ das <strong>Restglied</strong>.</p>",
    "name": "Das Taylorpolynom",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Das Taylorpolynom",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "p^{(k)}(x_0) = f^{(k)}(x_0)",
     "k = 0, 1, \\dots, n"
    ],
    "html": "<p>$T_n$ ist das einzige Polynom $p$ vom Grad höchstens $n$ mit\n$p^{(k)}(x_0) = f^{(k)}(x_0)$ für $k = 0, 1, \\dots, n$.</p>",
    "name": "Eindeutigkeit",
    "tab": "vertiefung",
    "titel": "Satz (Eindeutigkeit)"
   },
   {
    "abschnitt": "Der Satz von Taylor",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} f(x) &= \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k \\\\ &\\quad + \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\,(x - x_0)^{n+1} . \\end{aligned}"
    ],
    "html": "<p>Ist $f\\colon I \\to \\mathbb R$ auf $I$ $(n+1)$-mal differenzierbar\nund sind $x, x_0 \\in I$, so gibt es ein $\\xi$ zwischen $x_0$ und\n$x$ mit\n$$ \\begin{aligned} f(x) &= \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k \\\\ &\\quad + \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\,(x - x_0)^{n+1} . \\end{aligned} $$</p>",
    "name": "Satz von Taylor (Lagrange-Restglied)",
    "tab": "vertiefung",
    "titel": "Satz von Taylor (Lagrange-Restglied)"
   },
   {
    "abschnitt": "Die Taylorreihe",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\sum_{k=0}^{\\infty} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k"
    ],
    "html": "<p>Für $f \\in C^\\infty(I)$ und $x_0 \\in I$ heißt\n$$ \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k $$\ndie <strong>Taylorreihe</strong> von $f$ um $x_0$. Wird $f$ in\neiner Umgebung jedes Punktes durch seine Taylorreihe dargestellt,\nheißt $f$ <strong>(reell) analytisch</strong>.</p>",
    "name": "Die Taylorreihe",
    "tab": "vertiefung",
    "titel": "Definition"
   },
   {
    "abschnitt": "Die Taylorreihe",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k \\\\ \\text{für alle}\\ x \\in I\\ \\text{mit}\\ |x - x_0| \\lt \\tfrac1C . \\end{gathered}"
    ],
    "html": "<p>Sei $f \\in C^\\infty(I)$, und es gebe ein $C \\gt 0$ mit\n$\\bigl|f^{(n)}(x)\\bigr|/n! \\le C^n$ für alle $n$ und alle\n$x \\in I$. Dann gilt für jedes $x_0 \\in I$\n$$ \\begin{gathered} f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(x_0)}{k!}\\,(x - x_0)^k \\\\ \\text{für alle}\\ x \\in I\\ \\text{mit}\\ |x - x_0| \\lt \\tfrac1C . \\end{gathered} $$</p>",
    "name": "Konvergenzkriterium",
    "tab": "vertiefung",
    "titel": "Satz (Konvergenzkriterium)"
   },
   {
    "abschnitt": "Die Taylorreihe",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\mathrm e^x = \\sum_{k=0}^\\infty \\frac{x^k}{k!}, \\qquad \\sin x = \\sum_{k=0}^\\infty \\frac{(-1)^k x^{2k+1}}{(2k+1)!}, \\\\ \\cos x = \\sum_{k=0}^\\infty \\frac{(-1)^k x^{2k}}{(2k)!} \\qquad (x \\in \\mathbb R), \\end{gathered}",
     "\\begin{gathered} \\ln(1 + x) = \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{k}\\,x^k \\quad (-1 \\lt x \\le 1), \\\\ (1 + x)^\\alpha = \\sum_{k=0}^\\infty \\binom{\\alpha}{k} x^k \\quad (|x| \\lt 1) , \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\mathrm e^x = \\sum_{k=0}^\\infty \\frac{x^k}{k!}, \\qquad \\sin x = \\sum_{k=0}^\\infty \\frac{(-1)^k x^{2k+1}}{(2k+1)!}, \\\\ \\cos x = \\sum_{k=0}^\\infty \\frac{(-1)^k x^{2k}}{(2k)!} \\qquad (x \\in \\mathbb R), \\end{gathered} $$\n$$ \\begin{gathered} \\ln(1 + x) = \\sum_{k=1}^\\infty \\frac{(-1)^{k-1}}{k}\\,x^k \\quad (-1 \\lt x \\le 1), \\\\ (1 + x)^\\alpha = \\sum_{k=0}^\\infty \\binom{\\alpha}{k} x^k \\quad (|x| \\lt 1) , \\end{gathered} $$\n<p>mit dem verallgemeinerten Binomialkoeffizienten\n$\\binom{\\alpha}{k} = \\frac{\\alpha(\\alpha - 1)\\cdots(\\alpha - k + 1)}{k!}$\nfür reelles $\\alpha$.</p>",
    "name": "Die wichtigsten Taylorreihen um 0",
    "tab": "vertiefung",
    "titel": "die wichtigsten Taylorreihen um 0"
   },
   {
    "abschnitt": "Eine Anwendung: e ist irrational",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Die Eulersche Zahl $\\mathrm e$ ist irrational.</p>",
    "name": "Eine Anwendung: e ist irrational",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Extremwerte und höhere Ableitungen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "f'(x_0) = \\dots = f^{(n-1)}(x_0) = 0"
    ],
    "html": "<p>Sei $I$ offen, $f \\in C^n(I)$ mit $n \\ge 2$, und\n$f'(x_0) = \\dots = f^{(n-1)}(x_0) = 0$, aber\n$f^{(n)}(x_0) \\ne 0$. Dann gilt:</p>\n<ul>\n<li>$n$ gerade und $f^{(n)}(x_0) \\gt 0$: lokales Minimum,</li>\n<li>$n$ gerade und $f^{(n)}(x_0) \\lt 0$: lokales Maximum,</li>\n<li>$n$ ungerade: kein Extremum (Sattelpunkt).</li>\n</ul>",
    "name": "Hinreichendes Kriterium",
    "tab": "vertiefung",
    "titel": "Satz (hinreichendes Kriterium)"
   }
  ],
  "symbole": {
   "C": "Schranke im Konvergenzkriterium bzw. Klasse stetig differenzierbarer Funktionen",
   "D": "Tiefe der Potentialmulde (Dissoziationsenergie)",
   "E": "Gesamtenergie",
   "E_kin": "kinetische Energie",
   "I": "Intervall",
   "O": "Landau-Symbol: höchstens von der Größenordnung",
   "R_2": "Restglied der Näherung durch T₂",
   "R_n": "Restglied (Fehler) der Näherung durch Tₙ",
   "R_n−1": "Restglied der Näherung durch Tₙ₋₁",
   "T_1": "Taylorpolynom vom Grad 1 (Tangente)",
   "T_2": "Taylorpolynom vom Grad 2",
   "T_3": "Taylorpolynom vom Grad 3",
   "T_4": "Taylorpolynom vom Grad 4",
   "T_5": "Taylorpolynom vom Grad 5",
   "T_7": "Taylorpolynom vom Grad 7",
   "T_n": "Taylorpolynom vom Grad n",
   "V": "potentielle Energie",
   "V′": "Ableitung von V (potentielle Energie)",
   "V′′": "zweite Ableitung von V (potentielle Energie)",
   "V′′′": "dritte Ableitung von V (potentielle Energie)",
   "a": "Breitenparameter des Morse-Potentials",
   "a_k": "Koeffizient einer Potenzreihe",
   "b_j": "Koeffizient eines Polynoms",
   "b_k": "Koeffizient eines Polynoms",
   "c": "Lichtgeschwindigkeit",
   "e": "Eulersche Zahl 2,718…",
   "f": "Funktion",
   "f′": "Ableitung von f (Funktion)",
   "f′′": "zweite Ableitung von f (Funktion)",
   "f′′′": "dritte Ableitung von f (Funktion)",
   "g": "Hilfsfunktion im Beweis bzw. Fallbeschleunigung",
   "g′": "Ableitung von g (Hilfsfunktion im Beweis)",
   "i": "imaginäre Einheit",
   "j": "Summationsindex",
   "k": "Summationsindex",
   "l": "Pendellänge",
   "m": "Masse bzw. ganze Zahl im Beweis",
   "n": "Grad des Taylorpolynoms bzw. Ordnung der Ableitung",
   "o": "Landau-Symbol: verschwindet schneller als",
   "p": "Polynom",
   "p′": "Ableitung von p (Polynom)",
   "q": "Ladung bzw. ganze Zahl im Beweis",
   "r": "Konvergenzradius bzw. Kernabstand",
   "r_0": "Gleichgewichtsabstand",
   "s": "Abstand bzw. Hilfsgröße",
   "t": "Variable der Hilfsfunktion bzw. Integrationsvariable",
   "u": "kleine Hilfsgröße",
   "u′": "Ableitung von u nach r",
   "v": "Geschwindigkeit",
   "x": "Stelle, an der genähert wird",
   "x_0": "Entwicklungsstelle",
   "y": "Hilfsvariable 1/x",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "α": "reeller Exponent",
   "β": "Geschwindigkeit in Einheiten von c",
   "γ": "Lorentzfaktor",
   "θ": "Auslenkwinkel des Pendels",
   "μ": "reduzierte Masse",
   "ξ": "unbekannte Zwischenstelle zwischen x₀ und x",
   "π": "Kreiszahl 3,14…",
   "ρ": "Hilfszahl im Beweis",
   "ω": "Kreisfrequenz"
  }
 },
 "transportphaenomene": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "j = -D\\,\\frac{\\mathrm{d}n}{\\mathrm{d}z}"
    ],
    "grund": true,
    "html": "<p>Der Teilchenstrom $j$ ist umso größer, je\nsteiler die Teilchendichte $n$ entlang der Richtung $z$ abfällt. Das Minuszeichen\nheißt: Der Strom läuft vom Vollen ins Leere. $D$ ist die Diffusionskonstante.</p>",
    "name": "Fick-Gesetz (Diffusion)",
    "tab": "verstehen",
    "titel": "Fick-Gesetz (Diffusion)"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "q = -\\lambda\\,\\frac{\\mathrm{d}T}{\\mathrm{d}z}"
    ],
    "grund": true,
    "html": "<p>Dasselbe für Energie: Der\nWärmestrom $q$ folgt dem Temperaturgefälle, vom Warmen zum Kalten. $\\lambda$ ist die\nWärmeleitfähigkeit.</p>",
    "name": "Fourier-Gesetz (Wärmeleitung)",
    "tab": "verstehen",
    "titel": "Fourier-Gesetz (Wärmeleitung)"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\tau = \\eta\\,\\frac{\\mathrm{d}v_x}{\\mathrm{d}z}"
    ],
    "grund": true,
    "html": "<p>Und für Impuls: Die Kraft pro Fläche\n$\\tau$ zwischen zwei Schichten wächst damit, wie stark sich ihre Geschwindigkeiten\n$v_x$ unterscheiden. $\\eta$ ist die Viskosität.</p>",
    "name": "Newton-Gesetz (Viskosität)",
    "tab": "verstehen",
    "titel": "Newton-Gesetz (Viskosität)"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\langle z^2 \\rangle = 2Dt"
    ],
    "grund": true,
    "html": "<p>Das mittlere Quadrat der Strecke, die ein\nTeilchen nach der Zeit $t$ zurückgelegt hat, wächst nur proportional zu $t$. Die\nStrecke selbst wächst also mit der Wurzel der Zeit.</p>",
    "name": "Diffusionsstrecke",
    "tab": "verstehen",
    "titel": "Diffusionsstrecke"
   },
   {
    "abschnitt": "Viskosität in Flüssigkeiten",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\ell = 1/(\\sqrt2 n\\sigma)",
     "D = \\frac13\\bar v\\ell",
     "\\eta = \\frac13\\rho\\bar v\\ell",
     "\\lambda = \\frac13\\rho c_V\\bar v\\ell",
     "D \\propto 1/p",
     "\\partial_t n = D\\,\\partial_z^2 n",
     "F = \\eta A v/d",
     "F = 6\\pi\\eta r v"
    ],
    "html": "<p>Mittlere freie Weglänge $\\ell = 1/(\\sqrt2 n\\sigma)$. Gase:\n$D = \\frac13\\bar v\\ell$, $\\eta = \\frac13\\rho\\bar v\\ell$,\n$\\lambda = \\frac13\\rho c_V\\bar v\\ell$. $\\eta$ und $\\lambda$ hängen\nnicht vom Druck ab, $D \\propto 1/p$. Diffusionsgleichung\n$\\partial_t n = D\\,\\partial_z^2 n$ mit $\\langle z^2 \\rangle = 2Dt$.\nFlüssigkeiten: $F = \\eta A v/d$, Stokes $F = 6\\pi\\eta r v$.</p>",
    "name": "Viskosität in Flüssigkeiten",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "D": "Diffusionskoeffizient",
   "F": "Kraft",
   "K": "Konstante der Normierung",
   "L": "Länge",
   "M": "Molmasse",
   "N": "Zahl der Schritte bzw. Teilchen",
   "P": "Leistung",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "T": "absolute Temperatur",
   "a": "Temperaturleitfähigkeit λ/(ρ c)",
   "c": "spezifische Wärmekapazität",
   "c_V": "spezifische Wärmekapazität bei konstantem Volumen",
   "d": "Teilchendurchmesser bzw. Plattenabstand",
   "e": "Eulersche Zahl",
   "f": "Anzahl der Freiheitsgrade",
   "g": "Fallbeschleunigung",
   "j": "Teilchenstromdichte",
   "k_B": "Boltzmann-Konstante, 1,381·10⁻²³ J/K",
   "m": "Masse eines Teilchens",
   "n": "Teilchendichte (Teilchen pro Volumen)",
   "p": "Druck",
   "q": "Wärmestromdichte",
   "r": "Radius der Kugel",
   "s": "Schrittlänge",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "v_x": "Strömungsgeschwindigkeit in x-Richtung",
   "z": "Ortskoordinate",
   "ε": "mittlere Energie eines Teilchens",
   "η": "Viskosität (dynamische Zähigkeit)",
   "λ": "Wärmeleitfähigkeit",
   "π": "Kreiszahl",
   "ρ": "Massendichte",
   "σ": "Stoßquerschnitt",
   "τ": "Schubspannung",
   "◌̄": "Mittelwert"
  }
 },
 "ueberlagerung": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "A_\\text{res}^2 = A_1^2 + A_2^2 + 2A_1A_2\\cos\\varphi"
    ],
    "grund": true,
    "html": "<p>Zwei Wellen mit den Amplituden $A_1$ und $A_2$ ergeben zusammen die\nAmplitude $A_\\text{res}$. Der Phasenunterschied $\\varphi$ sagt, wie weit die Berge gegeneinander verschoben\nsind: Bei $\\varphi = 0$ (Berg auf Berg) ist der Kosinus 1, bei $\\varphi = \\pi$ (Berg auf Tal) ist er −1.</p>",
    "name": "Amplitude der Summe",
    "tab": "verstehen",
    "titel": "Amplitude der Summe"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "L = n\\,\\frac{\\lambda_n}{2}, \\qquad f_n = \\frac{v}{\\lambda_n} = n\\,\\frac{v}{2L} = n\\,f_1"
    ],
    "grund": true,
    "html": "<p>Auf eine Saite der Länge $L$ passen nur ganze Zahlen $n$\nvon halben Wellenlängen. Daraus folgen die erlaubten Frequenzen $f_n$: der Grundton $f_1$ und seine\nVielfachen. $v$ ist die Geschwindigkeit der Welle auf der Saite.</p>",
    "name": "Eigenschwingungen einer Saite",
    "tab": "verstehen",
    "titel": "Eigenschwingungen einer Saite"
   },
   {
    "abschnitt": "Superposition und Interferenz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi",
     "\\varphi = 2\\pi\\Delta s/\\lambda",
     "\\Delta s = m\\lambda",
     "\\Delta s = (m + \\frac12)\\lambda"
    ],
    "html": "<p>Wellen überlagern sich ungestört. Zwei kohärente Wellen mit dem\nPhasenunterschied $\\varphi$ geben\n$I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$. Bei einem\nGangunterschied $\\Delta s$ ist $\\varphi = 2\\pi\\Delta s/\\lambda$:\nVerstärkung für $\\Delta s = m\\lambda$, Auslöschung für\n$\\Delta s = (m + \\frac12)\\lambda$.</p>",
    "name": "Superposition und Interferenz",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Eigenschwingungen einer Saite",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\xi = -2A\\sin(kz)\\sin(\\omega t)",
     "f_n = n\\,v/(2L)",
     "n = 1, 2, 3, \\dots"
    ],
    "html": "<p>Gegenläufige Wellen gleicher Frequenz bilden eine stehende Welle\n$\\xi = -2A\\sin(kz)\\sin(\\omega t)$ (festes Ende bei $z = 0$) mit Knoten im Abstand $\\lambda/2$.\nEine Saite mit zwei festen Enden hat die Eigenfrequenzen\n$f_n = n\\,v/(2L)$, $n = 1, 2, 3, \\dots$</p>",
    "name": "Eigenschwingungen einer Saite",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Schwebung und Wellengruppen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "v_\\text{ph} = \\omega/k",
     "v_\\text{gr} = \\mathrm{d}\\omega/\\mathrm{d}k = v_\\text{ph} - \\lambda\\,\\mathrm{d}v_\\text{ph}/\\mathrm{d}\\lambda"
    ],
    "html": "<p>Zwei Wellen mit leicht verschiedenen $\\omega$ und $k$ bilden\nGruppen. Die Kämme laufen mit der Phasengeschwindigkeit\n$v_\\text{ph} = \\omega/k$, die Gruppen und damit die Energie mit der\nGruppengeschwindigkeit\n$v_\\text{gr} = \\mathrm{d}\\omega/\\mathrm{d}k = v_\\text{ph} - \\lambda\\,\\mathrm{d}v_\\text{ph}/\\mathrm{d}\\lambda$.\nOhne Dispersion sind beide gleich.</p>",
    "name": "Schwebung und Wellengruppen",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "A_1": "Amplitude der ersten Welle",
   "A_2": "Amplitude der zweiten Welle",
   "A_res": "Amplitude der Summe",
   "C_1": "Amplitude der Grundschwingung",
   "C_3": "Amplitude der dritten Eigenschwingung",
   "C_5": "Amplitude der fünften Eigenschwingung",
   "C_n": "Amplitude der n-ten Eigenschwingung",
   "D": "durchgelassener Anteil der Leistung",
   "E_1": "Energie der Grundschwingung",
   "E_n": "Energie der n-ten Eigenschwingung",
   "F": "Spannkraft",
   "I": "Intensität",
   "I_1": "Intensität der ersten Welle allein",
   "I_2": "Intensität der zweiten Welle allein",
   "L": "Länge der Saite bzw. des Rohrs",
   "N": "Anzahl der Massen in der Kette",
   "P": "Leistung",
   "R": "reflektierter Anteil der Leistung",
   "T": "Periodendauer",
   "Z": "Wellenwiderstand √(Fμ)",
   "Z_1": "Wellenwiderstand des ersten Seils",
   "Z_2": "Wellenwiderstand des zweiten Seils",
   "a_0": "Fourier-Koeffizient (Mittelwert mal 2)",
   "a_n": "Fourier-Koeffizient der Kosinusanteile",
   "b_n": "Fourier-Koeffizient der Sinusanteile",
   "c": "Abkürzung nπ/L",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "f_1": "Grundfrequenz",
   "f_2": "Frequenz des ersten Obertons",
   "f_3": "Frequenz der dritten Eigenschwingung",
   "f_m": "Frequenz mit Gangunterschied m Wellenlängen",
   "f_n": "Frequenz der n-ten Eigenschwingung",
   "g": "Erdbeschleunigung",
   "h": "Auslenkung an der Zupfstelle",
   "j": "Nummer der Masse in der Kette",
   "k": "Wellenzahl",
   "k_1": "Wellenzahl der ersten Welle bzw. im ersten Seil",
   "k_2": "Wellenzahl der zweiten Welle bzw. im zweiten Seil",
   "k_n": "Wellenzahl der n-ten Eigenschwingung",
   "m": "ganze Zahl (Ordnung)",
   "n": "Nummer der Eigenschwingung bzw. des Fourier-Glieds (Vielfaches der Grundfrequenz)",
   "r": "Reflexionsfaktor (Amplitude)",
   "r_1": "Abstand von der ersten Quelle",
   "r_2": "Abstand von der zweiten Quelle",
   "s": "Weg (Δs: Gangunterschied)",
   "t": "Zeit",
   "u": "periodisches Signal",
   "v": "Ausbreitungsgeschwindigkeit",
   "v_0": "Geschwindigkeit langer Wellen auf der Federkette",
   "v_1": "Wellengeschwindigkeit im ersten Seil",
   "v_2": "Wellengeschwindigkeit im zweiten Seil",
   "v_gr": "Gruppengeschwindigkeit",
   "v_ph": "Phasengeschwindigkeit",
   "x": "Abkürzung kΔz/2",
   "z": "Ort in Ausbreitungsrichtung",
   "z_0": "Zupfstelle",
   "α": "beliebiger Winkel",
   "β": "beliebiger Winkel",
   "λ": "Wellenlänge",
   "λ_n": "Wellenlänge der n-ten Eigenschwingung",
   "μ": "Masse pro Länge (Längendichte)",
   "μ_1": "Längendichte des ersten Seils",
   "μ_2": "Längendichte des zweiten Seils",
   "ξ": "Auslenkung aus der Ruhelage",
   "ξ_1": "Auslenkung durch Welle 1",
   "ξ_2": "Auslenkung durch Welle 2",
   "ξ_j": "Auslenkung der j-ten Masse",
   "ξ′_aus": "Ableitung der auslaufenden Welle nach u",
   "ξ′_ein": "Ableitung der einlaufenden Welle nach u",
   "π": "Kreiszahl",
   "τ": "Transmissionsfaktor (Amplitude)",
   "φ": "Phasenunterschied",
   "φ_n": "Phase der n-ten Eigenschwingung",
   "ω": "Kreisfrequenz",
   "ω_0": "Kreisfrequenz √(D/m) einer Masse der Federkette",
   "ω_1": "Kreisfrequenz der ersten Welle",
   "ω_2": "Kreisfrequenz der zweiten Welle",
   "ω_n": "Kreisfrequenz der n-ten Eigenschwingung",
   "◌̄": "Mittelwert"
  }
 },
 "vektoren": {
  "kaesten": [
   {
    "abschnitt": "Alles auf einen Blick",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|\\vec a| = \\sqrt{a_x^2 + a_y^2 + a_z^2}",
     "\\vec a \\cdot \\vec b = a_x b_x + a_y b_y + a_z b_z = |\\vec a|\\,|\\vec b|\\,\\cos\\alpha",
     "\\begin{gathered} \\vec a\\times\\vec b = \\begin{pmatrix} a_y b_z - a_z b_y \\\\ a_z b_x - a_x b_z \\\\ a_x b_y - a_y b_x \\end{pmatrix} \\\\ |\\vec a\\times\\vec b| = |\\vec a|\\,|\\vec b|\\,\\sin\\alpha \\end{gathered}",
     "\\begin{gathered} V = (\\vec a\\times\\vec b)\\cdot\\vec c \\\\ \\vec a\\times(\\vec b\\times\\vec c) = \\vec b\\,(\\vec a\\cdot\\vec c) - \\vec c\\,(\\vec a\\cdot\\vec b) \\end{gathered}"
    ],
    "html": "$$ |\\vec a| = \\sqrt{a_x^2 + a_y^2 + a_z^2} $$\n$$ \\vec a \\cdot \\vec b = a_x b_x + a_y b_y + a_z b_z = |\\vec a|\\,|\\vec b|\\,\\cos\\alpha $$\n$$ \\begin{gathered} \\vec a\\times\\vec b = \\begin{pmatrix} a_y b_z - a_z b_y \\\\ a_z b_x - a_x b_z \\\\ a_x b_y - a_y b_x \\end{pmatrix} \\\\ |\\vec a\\times\\vec b| = |\\vec a|\\,|\\vec b|\\,\\sin\\alpha \\end{gathered} $$\n$$ \\begin{gathered} V = (\\vec a\\times\\vec b)\\cdot\\vec c \\\\ \\vec a\\times(\\vec b\\times\\vec c) = \\vec b\\,(\\vec a\\cdot\\vec c) - \\vec c\\,(\\vec a\\cdot\\vec b) \\end{gathered} $$",
    "name": "Rechnen mit Vektoren",
    "tab": "verstehen",
    "titel": "Rechnen mit Vektoren"
   }
  ],
  "symbole": {
   "A": "Punkt A",
   "B": "Punkt B",
   "F": "Kraft",
   "L": "Drehimpuls",
   "M": "Drehmoment",
   "P": "Punkt P",
   "V": "Volumen des Spats",
   "W": "Arbeit",
   "a": "Vektor a (ohne Pfeil: sein Betrag, mit Dach: sein Einheitsvektor)",
   "a_i": "i-te Komponente von a",
   "a_x": "x-Komponente von a",
   "a_y": "y-Komponente von a",
   "a_z": "z-Komponente von a",
   "b": "Vektor b (ohne Pfeil: sein Betrag)",
   "b_i": "i-te Komponente von b",
   "b_x": "x-Komponente von b",
   "b_y": "y-Komponente von b",
   "b_z": "z-Komponente von b",
   "c": "dritter Vektor c",
   "e_i": "Einheitsvektor der Achse i",
   "e_j": "Einheitsvektor der Achse j",
   "e_x": "Einheitsvektor in x-Richtung (Länge 1)",
   "e_y": "Einheitsvektor in y-Richtung (Länge 1)",
   "e_z": "Einheitsvektor in z-Richtung (Länge 1)",
   "h": "Höhe des Spats",
   "i": "Laufindex für die Komponenten (x, y, z)",
   "j": "Laufindex für die Komponenten (x, y, z)",
   "m": "Masse",
   "p": "Impuls",
   "r": "Ortsvektor (vom Ursprung zum Punkt)",
   "r_A": "Ortsvektor des Punktes A",
   "r_B": "Ortsvektor des Punktes B",
   "s": "Wegvektor (Verschiebung)",
   "v": "Geschwindigkeit",
   "x": "x-Achse bzw. x-Koordinate",
   "y": "y-Achse bzw. y-Koordinate",
   "z": "z-Achse bzw. z-Koordinate",
   "α": "Winkel zwischen den beiden Vektoren",
   "δ_ij": "Kronecker-Delta: 1 für i = j, sonst 0",
   "λ": "reelle Zahl, mit der der Vektor multipliziert wird"
  }
 },
 "vektorraeume": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "x_1, x_2 \\text{ Lösungen} \\;\\Longrightarrow\\; \\lambda x_1 + \\mu x_2 \\text{ Lösung}"
    ],
    "grund": true,
    "html": "<p>Bei einer homogenen linearen\nGleichung (rechte Seite null, kein äußerer Antrieb)\nist jede Linearkombination von Lösungen wieder eine Lösung;\ndie Lösungen bilden einen Vektorraum.</p>",
    "name": "Superposition",
    "tab": "verstehen",
    "titel": "Superposition"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v = \\lambda_1 b_1 + \\lambda_2 b_2 + \\dots + \\lambda_n b_n"
    ],
    "grund": true,
    "html": "<p>Ist $(b_1, \\dots, b_n)$ eine\nBasis, so gehört zu jedem Vektor $v$ genau ein Satz von Zahlen\n$\\lambda_1, \\dots, \\lambda_n$.</p>",
    "name": "Koordinaten",
    "tab": "verstehen",
    "titel": "Koordinaten"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\dim(U + W) &= \\dim U + \\dim W \\\\ &\\quad - \\dim(U \\cap W) \\end{aligned}"
    ],
    "grund": true,
    "html": "<p>Wer zwei Unterräume\nzusammenlegt, darf den gemeinsamen Teil nur einmal zählen. Zwei\nEbenen durch den Ursprung im Raum schneiden sich deshalb immer\nmindestens in einer Geraden.</p>",
    "name": "Dimensionsformel",
    "tab": "verstehen",
    "titel": "Dimensionsformel"
   },
   {
    "abschnitt": "Vektorräume",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "(\\lambda + \\mu)\\,v = \\lambda v + \\mu v",
     "\\lambda(v + w) = \\lambda v + \\lambda w",
     "(\\lambda\\mu)\\,v = \\lambda(\\mu v)"
    ],
    "html": "<p>Ein <strong>$K$-Vektorraum</strong> ist eine Menge $V$ mit einer\nAddition $V \\times V \\to V$ und einer Skalarmultiplikation\n$K \\times V \\to V$, $(\\lambda, v) \\mapsto \\lambda v$, sodass für\nalle $u, v, w \\in V$ und $\\lambda, \\mu \\in K$ gilt:</p>\n<ol>\n<li>$(V, +)$ ist eine abelsche Gruppe mit neutralem Element\n$0$ (Nullvektor),</li>\n<li>$(\\lambda + \\mu)\\,v = \\lambda v + \\mu v$ und\n$\\lambda(v + w) = \\lambda v + \\lambda w$ (Distributivgesetze),</li>\n<li>$(\\lambda\\mu)\\,v = \\lambda(\\mu v)$,</li>\n<li>$1\\,v = v$.</li>\n</ol>",
    "name": "Vektorraum",
    "tab": "vertiefung",
    "titel": "Definition (Vektorraum)"
   },
   {
    "abschnitt": "Untervektorräume und Aufspann",
    "art": "Definition",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Eine Teilmenge $W \\subset V$ heißt\n<strong>Untervektorraum</strong>, wenn $W \\ne \\emptyset$ ist und\nmit $v, w \\in W$ und $\\lambda \\in K$ auch $v + w$ und\n$\\lambda v$ in $W$ liegen. Dann ist $W$ selbst ein\nVektorraum.</p>",
    "name": "Untervektorraum",
    "tab": "vertiefung",
    "titel": "Definition (Untervektorraum)"
   },
   {
    "abschnitt": "Untervektorräume und Aufspann",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\mathrm{span}(v_1, \\dots, v_n) = \\Bigl\\{\\sum_{i=1}^n \\lambda_i v_i \\;\\Big|\\; \\lambda_i \\in K\\Bigr\\}"
    ],
    "html": "<p>Für $v_1, \\dots, v_n \\in V$ heißt\n$\\lambda_1v_1 + \\dots + \\lambda_nv_n$ eine\n<strong>Linearkombination</strong>. Die Menge aller\nLinearkombinationen\n$$ \\mathrm{span}(v_1, \\dots, v_n) = \\Bigl\\{\\sum_{i=1}^n \\lambda_i v_i \\;\\Big|\\; \\lambda_i \\in K\\Bigr\\} $$\nist der kleinste Untervektorraum, der alle $v_i$ enthält. Für eine\nunendliche Menge $M$ nimmt man alle <em>endlichen</em>\nLinearkombinationen; $\\mathrm{span}(\\emptyset) = \\{0\\}$.</p>",
    "name": "Linearkombination, Aufspann",
    "tab": "vertiefung",
    "titel": "Definition (Linearkombination, Aufspann)"
   },
   {
    "abschnitt": "Lineare Unabhängigkeit",
    "art": "Definition",
    "aus_text": false,
    "formeln": [
     "\\lambda_1 v_1 + \\dots + \\lambda_n v_n = 0"
    ],
    "html": "<p>Die Vektoren $v_1, \\dots, v_n$ heißen <strong>linear\nunabhängig</strong>, wenn aus\n$$ \\lambda_1 v_1 + \\dots + \\lambda_n v_n = 0 $$\nfolgt $\\lambda_1 = \\dots = \\lambda_n = 0$. Sonst heißen sie linear\nabhängig. Eine unendliche Familie heißt linear unabhängig, wenn\njede endliche Teilfamilie es ist.</p>",
    "name": "Linear unabhängig",
    "tab": "vertiefung",
    "titel": "Definition (linear unabhängig)"
   },
   {
    "abschnitt": "Lineare Unabhängigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>(a) $v_1, \\dots, v_n$ sind genau dann linear unabhängig, wenn\njeder Vektor in ihrem Aufspann nur <em>eine</em> Darstellung als\nLinearkombination hat. (b) Sie sind genau dann linear abhängig,\nwenn einer von ihnen eine Linearkombination der übrigen ist.</p>",
    "name": "Zwei Kennzeichnungen",
    "tab": "vertiefung",
    "titel": "Satz (zwei Kennzeichnungen)"
   },
   {
    "abschnitt": "Basis und Austauschsatz",
    "art": "Definition",
    "aus_text": true,
    "formeln": [
     "\\mathrm{span}(v_i) = V",
     "v = \\sum\\lambda_i v_i"
    ],
    "html": "<p>Eine Familie $(v_i)$ heißt <strong>Erzeugendensystem</strong>\nvon $V$, wenn $\\mathrm{span}(v_i) = V$, und\n<strong>Basis</strong>, wenn sie zusätzlich linear unabhängig ist.\nNach dem Satz oben ist $(v_1, \\dots, v_n)$ genau dann eine Basis,\nwenn sich jedes $v \\in V$ eindeutig als\n$v = \\sum\\lambda_i v_i$ schreiben lässt. Die $\\lambda_i$ heißen\n<strong>Koordinaten</strong> von $v$ bezüglich der Basis.</p>",
    "name": "Basis",
    "tab": "vertiefung",
    "titel": "Definition (Basis)"
   },
   {
    "abschnitt": "Basis und Austauschsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "w = \\lambda_1 v_1 + \\dots + \\lambda_n v_n"
    ],
    "html": "<p>Ist $(v_1, \\dots, v_n)$ eine Basis und\n$w = \\lambda_1 v_1 + \\dots + \\lambda_n v_n$ mit $\\lambda_j \\ne 0$,\nso ist auch die Familie, in der $v_j$ durch $w$ ersetzt ist, eine\nBasis.</p>",
    "name": "Austauschlemma",
    "tab": "vertiefung",
    "titel": "Austauschlemma"
   },
   {
    "abschnitt": "Basis und Austauschsatz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\dim V = \\infty"
    ],
    "html": "<p>Ist $(v_1, \\dots, v_n)$ eine Basis und sind $w_1, \\dots, w_m$\nlinear unabhängig, so ist $m \\le n$, und nach Umnummerieren der\n$v_i$ ist $(w_1, \\dots, w_m, v_{m+1}, \\dots, v_n)$ eine Basis.\nInsbesondere haben alle Basen eines endlich erzeugten Vektorraums\ndieselbe Länge, die <strong>Dimension</strong> $\\dim_K V$. Hat\n$V$ keine endliche Basis, setzt man $\\dim V = \\infty$.</p>",
    "name": "Austauschsatz und Dimension",
    "tab": "vertiefung",
    "titel": "Austauschsatz und Dimension"
   },
   {
    "abschnitt": "Summen und direkte Summen",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} &\\dim(W_1 + W_2) \\\\ &\\quad = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2) . \\end{aligned}"
    ],
    "html": "<p>Für endlichdimensionale Untervektorräume $W_1, W_2$ gilt\n$$ \\begin{aligned} &\\dim(W_1 + W_2) \\\\ &\\quad = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2) . \\end{aligned} $$</p>",
    "name": "Dimensionsformel",
    "tab": "vertiefung",
    "titel": "Dimensionsformel"
   },
   {
    "abschnitt": "Summen und direkte Summen",
    "art": "Definition und Satz",
    "aus_text": true,
    "formeln": [
     "V = W_1 \\oplus W_2",
     "V = W_1 + W_2",
     "W_1 \\cap W_2 = \\{0\\}",
     "v = w_1 + w_2",
     "\\dim V = \\dim W_1 + \\dim W_2"
    ],
    "html": "<p>$V$ heißt <strong>direkte Summe</strong> von $W_1$ und $W_2$,\n$V = W_1 \\oplus W_2$, wenn $V = W_1 + W_2$ und\n$W_1 \\cap W_2 = \\{0\\}$. Gleichwertig: Jedes $v \\in V$ schreibt\nsich <em>eindeutig</em> als $v = w_1 + w_2$ mit $w_i \\in W_i$.\nBei endlicher Dimension ist das auch gleichwertig mit\n$V = W_1 + W_2$ und $\\dim V = \\dim W_1 + \\dim W_2$.</p>",
    "name": "Direkte Summe",
    "tab": "vertiefung",
    "titel": "Definition und Satz (direkte Summe)"
   },
   {
    "abschnitt": "Summen und direkte Summen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)"
    ],
    "html": "<p>Ein Vektorraum erlaubt Addition und Skalarmultiplikation mit den\nüblichen Regeln; Unterräume enthalten die Null und sind\nabgeschlossen. Eine Basis ist ein linear unabhängiges\nErzeugendensystem, die Koordinaten bezüglich ihr sind eindeutig.\nAlle Basen sind gleich lang (Austauschsatz), das ist die\nDimension. $\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)$;\ndie Summe ist direkt, wenn der Durchschnitt nur die Null ist.</p>",
    "name": "Summen und direkte Summen",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Matrix",
   "B": "Koordinate zur Basisfunktion sin ωt",
   "E_x": "x-Komponente des elektrischen Feldes",
   "E_y": "y-Komponente des elektrischen Feldes",
   "G": "Raum der geraden Funktionen",
   "K": "Körper der Skalare (meist ℝ oder ℂ)",
   "L": "Länge der Saite",
   "M": "Menge von Vektoren",
   "U": "Unterraum bzw. Raum der ungeraden Funktionen",
   "V": "Vektorraum",
   "W": "Untervektorraum",
   "W_1": "erster Unterraum",
   "W_2": "zweiter Unterraum",
   "W_i": "i-ter Unterraum",
   "W_j": "j-ter Unterraum",
   "W′": "zweiter Untervektorraum",
   "W′′": "dritter Untervektorraum",
   "X": "Menge (Definitionsbereich der Funktionen)",
   "a_1": "Koeffizient der Geradengleichung bzw. Gittervektor",
   "a_2": "Koeffizient der Geradengleichung bzw. Gittervektor",
   "b": "rechte Seite der Geradengleichung",
   "b_1": "erster Basisvektor",
   "b_2": "zweiter Basisvektor",
   "b_n": "n-ter Basisvektor",
   "c_1": "Koeffizient",
   "d": "höchster Grad",
   "e": "Eulersche Zahl",
   "e_1": "erster Einheitsvektor",
   "e_k": "k-ter Einheitsvektor",
   "e_n": "n-ter Einheitsvektor",
   "f": "Funktion",
   "g": "Funktion",
   "i": "imaginäre Einheit bzw. Index",
   "j": "Index",
   "k": "Index",
   "l": "Dimension des Durchschnitts",
   "m": "Anzahl unabhängiger Vektoren",
   "n": "Dimension bzw. Anzahl",
   "n_i": "Koordinate bezüglich der Gitterbasis",
   "r": "Anzahl ergänzter Vektoren",
   "s": "Anzahl ergänzter Vektoren",
   "t": "Zeit bzw. Variable der Polynome",
   "u": "Vektor",
   "u_1": "erster Basisvektor des Durchschnitts",
   "u_i": "Basisvektor des Durchschnitts",
   "u_l": "letzter Basisvektor des Durchschnitts",
   "v": "Vektor",
   "v_1": "erster Vektor",
   "v_i": "i-ter Vektor",
   "v_j": "j-ter Vektor",
   "v_m+1": "Basisvektor mit Nummer m + 1",
   "v_n": "n-ter Vektor",
   "v_r": "letzter ergänzter Basisvektor von W₁",
   "w": "Vektor",
   "w_1": "Vektor (aus W₁ bzw. einer unabhängigen Familie)",
   "w_2": "zweiter Vektor",
   "w_i": "Vektor aus Wᵢ",
   "w_k": "k-ter Vektor",
   "w_k+1": "Vektor mit Nummer k + 1",
   "w_m": "m-ter Vektor",
   "w_n": "n-ter Vektor",
   "w_n+1": "Vektor mit Nummer n + 1",
   "w_s": "letzter ergänzter Basisvektor von W₂",
   "x": "Vektor bzw. Auslenkung bzw. Ortskoordinate",
   "x_1": "erste Koordinate bzw. erste Lösung",
   "x_2": "zweite Koordinate bzw. zweite Lösung",
   "x_3": "dritte Koordinate",
   "y": "Vektor bzw. Koordinate",
   "α": "Koeffizient",
   "α_i": "Koeffizient",
   "β": "Koeffizient",
   "β_j": "Koeffizient",
   "γ": "Koeffizient bzw. Abklingkonstante",
   "γ_k": "Koeffizient",
   "λ": "Skalar (Zahl aus K)",
   "λ_0": "Koeffizient",
   "λ_1": "erste Koordinate",
   "λ_2": "zweite Koordinate",
   "λ_3": "dritte Koordinate",
   "λ_i": "i-te Koordinate bzw. Koeffizient",
   "λ_j": "Koeffizient ungleich null",
   "λ_n": "n-te Koordinate",
   "μ": "Skalar",
   "μ_1": "Koeffizient",
   "μ_i": "Koeffizient",
   "μ_n": "Koeffizient",
   "π": "Kreiszahl 3,14…",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz"
  }
 },
 "vielteilchen": {
  "kaesten": [
   {
    "abschnitt": "Ununterscheidbarkeit und Austauschsymmetrie",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} \\text{Bosonen:}\\ \\Psi(x_2, x_1) = +\\Psi(x_1, x_2) , \\\\ \\text{Fermionen:}\\ \\Psi(x_2, x_1) = -\\Psi(x_1, x_2) . \\end{gathered}"
    ],
    "html": "$$ \\begin{gathered} \\text{Bosonen:}\\ \\Psi(x_2, x_1) = +\\Psi(x_1, x_2) , \\\\ \\text{Fermionen:}\\ \\Psi(x_2, x_1) = -\\Psi(x_1, x_2) . \\end{gathered} $$\n<p>Bosonen haben ganzzahligen Spin ($0, 1, 2, \\dots$), Fermionen halbzahligen ($\\tfrac12, \\tfrac32, \\dots$). Diesen Zusammenhang\n(Spin-Statistik-Theorem) kann man erst in der relativistischen Quantenfeldtheorie beweisen. Bei zusammengesetzten Teilchen zählt der\nGesamtspin: ⁴He ist ein Boson, ³He ein Fermion.</p>",
    "name": "Bosonen und Fermionen",
    "tab": "vertiefung",
    "titel": "Bosonen und Fermionen"
   },
   {
    "abschnitt": "Feldoperatoren",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} \\hat H &= \\int \\hat\\psi^\\dagger(x)\\left[-\\frac{\\hbar^2}{2m}\\frac{\\mathrm{d}^2}{\\mathrm{d}x^2} + V(x)\\right]\\hat\\psi(x)\\,\\mathrm{d}x \\\\ &\\quad + \\frac12\\iint \\hat\\psi^\\dagger(x)\\hat\\psi^\\dagger(x')\\,V(x - x')\\, \\\\ &\\quad \\hat\\psi(x')\\hat\\psi(x)\\,\\mathrm{d}x\\,\\mathrm{d}x' . \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} \\hat H &= \\int \\hat\\psi^\\dagger(x)\\left[-\\frac{\\hbar^2}{2m}\\frac{\\mathrm{d}^2}{\\mathrm{d}x^2} + V(x)\\right]\\hat\\psi(x)\\,\\mathrm{d}x \\\\ &\\quad + \\frac12\\iint \\hat\\psi^\\dagger(x)\\hat\\psi^\\dagger(x')\\,V(x - x')\\, \\\\ &\\quad \\hat\\psi(x')\\hat\\psi(x)\\,\\mathrm{d}x\\,\\mathrm{d}x' . \\end{aligned} $$\n<p>Bosonen: Kommutatoren, Fermionen: Antikommutatoren, sonst ist alles gleich. $\\hat\\psi^\\dagger(x)\\hat\\psi(x)$ ist der Operator der\nTeilchendichte.</p>",
    "name": "Hamiltonoperator in zweiter Quantisierung",
    "tab": "vertiefung",
    "titel": "Hamiltonoperator in zweiter Quantisierung"
   }
  ],
  "symbole": {
   "A": "nichtadiabatische Kopplung bzw. beliebiger Operator",
   "B": "beliebiger Operator",
   "D": "Bindungsenergie (Dissoziationsenergie)",
   "E": "Energie",
   "E_H": "Hartree-Energie, 27,21 eV",
   "E_j": "Energie des Einteilchenzustands j",
   "H": "Hamiltonoperator",
   "H_0": "Hamiltonoperator ohne Wechselwirkung",
   "H_AA": "Matrixelement des Elektron-Hamiltonoperators am Proton A",
   "H_AB": "Matrixelement zwischen den Orbitalen an A und B",
   "H_e": "Hamiltonoperator des Elektrons bei festen Kernen",
   "H_int": "Wechselwirkungsanteil des Hamiltonoperators",
   "I": "Ionisierungsenergie",
   "I_var": "Ionisierungsenergie aus der Variationsrechnung",
   "J": "Coulomb-Integral bzw. Austauschkopplung der Spins",
   "K": "Austauschintegral (Resonanzintegral)",
   "L": "Länge des Kastens",
   "M": "Masse des Protons",
   "N": "Zahl der Teilchen bzw. der Gitterplätze",
   "P_12": "Vertauschungsoperator",
   "R": "Kernabstand bzw. Radius der Wolke",
   "R_0": "Gleichgewichtsabstand",
   "S": "Überlappintegral bzw. Gesamtspin",
   "S_N": "Gruppe aller Permutationen von N Teilchen",
   "S_ion": "ionischer Singulett-Zustand: beide Elektronen auf demselben Platz",
   "S_kov": "kovalenter Singulett-Zustand: ein Elektron auf jedem Platz",
   "S_z": "z-Komponente des Gesamtspins (in Einheiten von ħ)",
   "T": "kinetische Energie eines Elektrons",
   "U": "Potentialkurve bzw. Hubbard-Abstoßung",
   "U_+": "bindende Potentialkurve",
   "U′′_+": "zweite Ableitung von U_+ (bindende Potentialkurve)",
   "V": "Potential bzw. Wechselwirkung",
   "V_H": "Hartree-Potential",
   "V_jklm": "Matrixelement der Zweiteilchen-Wechselwirkung",
   "Z": "Kernladungszahl, im Variationsansatz die effektive Kernladungszahl",
   "a": "Vernichtungsoperator, mit † Erzeugungsoperator (Bosonen); ohne Dach Gitterkonstante",
   "a_0": "Bohrscher Radius",
   "a_ho": "Oszillatorlänge",
   "a_s": "s-Wellen-Streulänge",
   "b": "Name des zweiten Einteilchenzustands",
   "c": "Vernichtungsoperator, mit † Erzeugungsoperator (Fermionen)",
   "c_A": "Koeffizient des Orbitals am Proton A",
   "c_B": "Koeffizient des Orbitals am Proton B",
   "e": "Elementarladung oder Eulersche Zahl",
   "g": "Stärke der Kontaktwechselwirkung",
   "h": "Einteilchen-Hamiltonoperator",
   "i": "imaginäre Einheit",
   "j": "Index eines Zustands bzw. Gitterplatzes",
   "k": "Wellenzahl bzw. Federkonstante",
   "k_B": "Boltzmann-Konstante",
   "k_F": "Fermi-Wellenzahl",
   "l": "Index eines Zustands",
   "m": "Masse eines Teilchens",
   "m_S": "Quantenzahl der z-Komponente des Gesamtspins",
   "m_e": "Elektronenmasse",
   "n": "Besetzungszahl, Quantenzahl bzw. Dichte",
   "n_0": "Besetzungszahl des Zustands 0",
   "n_j": "Besetzungszahl des Zustands j",
   "p": "Impuls",
   "r": "Abstand vom Mittelpunkt bzw. Ortsvektor",
   "r_12": "Abstand der beiden Elektronen",
   "r_A": "Abstand des Elektrons vom Proton A",
   "r_B": "Abstand des Elektrons vom Proton B",
   "r′": "Ort des zweiten Teilchens",
   "t": "Zeit bzw. Hüpfamplitude",
   "v": "Geschwindigkeit",
   "v_F": "Fermi-Geschwindigkeit",
   "x": "Ort",
   "x_1": "Ort von Teilchen 1",
   "x_2": "Ort von Teilchen 2",
   "x′": "Ort des zweiten Teilchens",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "δ": "Delta-Distribution",
   "δ_jk": "Kronecker-Delta: 1 für j = k, sonst 0",
   "ε": "Einteilchenenergie bzw. Lagrange-Multiplikator",
   "ε_0": "elektrische Feldkonstante",
   "λ": "Eigenwert",
   "μ": "reduzierte Masse bzw. chemisches Potential",
   "π": "Kreiszahl",
   "σ": "Spinrichtung",
   "φ": "Einteilchen-Wellenfunktion",
   "φ_A": "1s-Orbital am Proton A",
   "φ_B": "1s-Orbital am Proton B",
   "φ_j": "Einteilchen-Eigenfunktion j",
   "χ": "Wellenfunktion der Kerne",
   "ψ": "Feldoperator: vernichtet ein Teilchen an einem Ort, mit † erzeugt er eines",
   "ω": "Kreisfrequenz",
   "ϕ": "Wellenfunktion des Elektrons bei festen Kernen",
   "ϕ_+": "bindendes Molekülorbital",
   "ϕ_±": "bindendes bzw. antibindendes Molekülorbital",
   "◌̂": "als Operator"
  }
 },
 "vierervektoren": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} x^\\mu = (ct, x, y, z) \\\\ p^\\mu = (E/c, \\vec{p}) \\end{gathered}"
    ],
    "grund": true,
    "html": "<p>Der Ort eines Ereignisses mit der Zeit als\nnullter Komponente, und der Viererimpuls aus Energie $E$ und Impuls $\\vec{p}$. Der Index\n$\\mu$ zählt die vier Komponenten von 0 bis 3. Beide rechnen sich beim Wechsel des\nBeobachters gleich um.</p>",
    "name": "Zwei Vierervektoren",
    "tab": "verstehen",
    "titel": "Zwei Vierervektoren"
   },
   {
    "abschnitt": "Woran erkennt man ein gutes Naturgesetz?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Zeit- und Ortsabstände zweier Ereignisse hängen vom Beobachter ab, das Abstandsquadrat $s^2$ nicht. Sein Vorzeichen sagt,\nob die Ereignisse einander beeinflussen können. Vierervektoren sind Größen, die sich wie Zeit und Ort umrechnen. Gleichungen\nzwischen ihnen gelten in jedem Inertialsystem.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Metrik und Längenquadrat",
    "art": "",
    "aus_text": false,
    "formeln": [
     "g_{\\mu'\\nu'}\\,\\Lambda^{\\mu'}{}_\\alpha\\,\\Lambda^{\\nu'}{}_\\beta = g_{\\alpha\\beta} \\qquad\\Longleftrightarrow\\qquad \\Lambda^{\\mathsf T} g\\,\\Lambda = g ."
    ],
    "html": "$$ g_{\\mu'\\nu'}\\,\\Lambda^{\\mu'}{}_\\alpha\\,\\Lambda^{\\nu'}{}_\\beta = g_{\\alpha\\beta} \\qquad\\Longleftrightarrow\\qquad \\Lambda^{\\mathsf T} g\\,\\Lambda = g . $$\n<p>Für Drehungen im dreidimensionalen Raum lautet die Bedingung $R^{\\mathsf T}R = 1$; dort spielt die Einheitsmatrix die Rolle\nder Metrik.</p>",
    "name": "Bedingung für Lorentz-Transformationen",
    "tab": "vertiefung",
    "titel": "Bedingung für Lorentz-Transformationen"
   },
   {
    "abschnitt": "Das invariante Skalarprodukt",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(\\underline{a}, \\underline{b}) = g_{\\mu\\nu}\\,a^\\mu b^\\nu = a^\\mu b_\\mu = a_\\mu b^\\mu = a^0 b^0 - \\vec{a}\\cdot\\vec{b} ."
    ],
    "html": "$$ (\\underline{a}, \\underline{b}) = g_{\\mu\\nu}\\,a^\\mu b^\\nu = a^\\mu b_\\mu = a_\\mu b^\\mu = a^0 b^0 - \\vec{a}\\cdot\\vec{b} . $$\n<p>Es hat in allen Inertialsystemen denselben Wert.</p>",
    "name": "Skalarprodukt im Minkowski-Raum",
    "tab": "vertiefung",
    "titel": "Skalarprodukt im Minkowski-Raum"
   },
   {
    "abschnitt": "Ableitungen: der Vierergradient",
    "art": "",
    "aus_text": true,
    "formeln": [
     "a^{\\mu'} = \\Lambda^{\\mu'}{}_\\nu a^\\nu",
     "g = \\mathrm{diag}(1, -1, -1, -1)",
     "a^\\mu b_\\mu = a^0b^0 - \\vec{a}\\cdot\\vec{b}",
     "\\Lambda^{\\mathsf T}g\\Lambda = g",
     "\\partial_\\mu j^\\mu = 0"
    ],
    "html": "<p>Vierervektoren transformieren wie $x^\\mu = (ct, \\vec{x})$, also $a^{\\mu'} = \\Lambda^{\\mu'}{}_\\nu a^\\nu$. Die Metrik\n$g = \\mathrm{diag}(1, -1, -1, -1)$ zieht Indizes herunter und definiert das invariante Skalarprodukt $a^\\mu b_\\mu = a^0b^0 - \\vec{a}\\cdot\\vec{b}$;\nLorentz-Transformationen erfüllen $\\Lambda^{\\mathsf T}g\\Lambda = g$. Das Vorzeichen von $s^2$ entscheidet, ob zwei Ereignisse kausal\nverbunden sein können. Der Vierergradient $\\partial_\\mu$ ist kovariant, $\\partial_\\mu j^\\mu = 0$ und $\\Box$ sind invariant. Gleichungen\nzwischen Tensoren gleicher Stufe gelten in jedem Inertialsystem.</p>",
    "name": "Ableitungen: der Vierergradient",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Viererpotential bzw. Ereignis A",
   "E": "Energie",
   "E′": "Energie im bewegten System Σ′",
   "F": "Feldstärketensor",
   "L": "Matrix der Lorentz-Transformation im Thema Lorentz-Transformation (hier Λ)",
   "M": "invariante Masse des Photonenpaars",
   "O": "Ereignis im Ursprung",
   "P": "Ereignis P bzw. Raumspiegelung",
   "Q": "Ereignis Q",
   "R": "Drehmatrix bzw. Ereignis R",
   "T": "Tensor zweiter Stufe",
   "T′": "Tensor zweiter Stufe, Komponenten in Σ′",
   "a": "beliebiger Vierervektor",
   "a′_j": "linke Seite des Gesetzes im gedrehten Koordinatensystem",
   "b": "beliebiger Vierervektor",
   "b′_j": "rechte Seite des Gesetzes im gedrehten Koordinatensystem",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "e": "Basisvektor (unten indiziert) bzw. dualer Basisvektor (oben indiziert)",
   "g": "Metrik des Minkowski-Raums, g = diag(1, −1, −1, −1)",
   "i": "räumlicher Index 1 bis 3 (bei der Phase: imaginäre Einheit)",
   "j": "Stromdichte bzw. Viererstromdichte",
   "k": "Wellenvektor bzw. Viererwellenvektor",
   "k′": "Wellenvektor im bewegten System Σ′",
   "m": "Masse",
   "p": "Impuls bzw. Viererimpuls",
   "p′_x": "Impuls in x-Richtung im bewegten System Σ′",
   "r": "Ortsvektor",
   "s": "invarianter Abstand, s² = (cΔt)² − Δx² − Δy² − Δz²",
   "s′": "invarianter Abstand, berechnet in Σ′",
   "t": "Zeit",
   "t′": "Zeit im bewegten System Σ′",
   "u": "Vierergeschwindigkeit bzw. beliebiger Vektor",
   "v": "Geschwindigkeit des bewegten Systems",
   "x": "Ort bzw. Ortskoordinate; x^μ = (ct, x, y, z) ist der Vierer-Ortsvektor",
   "x′": "Ortskoordinate im bewegten System Σ′",
   "x′_min": "kleinster räumlicher Abstand der Ereignisse im bewegten System Σ′",
   "y": "Ortskoordinate",
   "z": "Ortskoordinate",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c, bzw. Raum-Zeit-Index",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "δ": "Kronecker-Delta: 1 für gleiche Indizes, sonst 0",
   "η_μν": "andere Bezeichnung der Minkowski-Metrik g_μν",
   "θ": "Winkel zwischen Ausbreitungsrichtung des Lichts und Bewegungsrichtung",
   "θ′": "Winkel zwischen Licht und Bewegungsrichtung, im bewegten System Σ′",
   "λ": "Wellenlänge bzw. Raum-Zeit-Index",
   "λ′": "Wellenlänge im bewegten System Σ′",
   "μ": "Raum-Zeit-Index 0 bis 3 (bei Einheiten: Vorsilbe Mikro)",
   "π": "Kreiszahl",
   "ρ": "Raum-Zeit-Index 0 bis 3 bzw. Ladungsdichte",
   "τ": "Eigenzeit",
   "φ": "Phase einer Welle, skalares Feld bzw. elektrisches Potential",
   "ψ": "Lösung der Wellengleichung",
   "ω": "Kreisfrequenz",
   "ω′": "Kreisfrequenz im bewegten System Σ′"
  }
 },
 "waermekapazitaet": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "Q = C\\,(T_2 - T_1)"
    ],
    "grund": true,
    "html": "<p>Die zugeführte Wärme $Q$ ist die\nWärmekapazität $C$ mal der Temperaturerhöhung von $T_1$ auf $T_2$ (solange $C$ sich\ndabei nicht ändert).</p>",
    "name": "Wärme und Erwärmung",
    "tab": "verstehen",
    "titel": "Wärme und Erwärmung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "c = \\frac{C}{m}, \\qquad Q = c\\,m\\,\\Delta T"
    ],
    "grund": true,
    "html": "<p>Die Wärmekapazität geteilt durch die\nMasse $m$. Sie hängt nur vom Stoff ab, nicht von der Größe des Körpers. Mit ihr rechnest du\naus, wie viel Wärme $Q$ ein Temperaturanstieg um $\\Delta T$ braucht.</p>",
    "name": "Spezifische Wärmekapazität",
    "tab": "verstehen",
    "titel": "Spezifische Wärmekapazität"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "C_p - C_V = nR"
    ],
    "grund": true,
    "html": "<p>Beim idealen Gas ist die Wärmekapazität bei festem\nDruck ($C_p$) um $nR$ größer als bei festem Volumen ($C_V$). Der Unterschied ist die\nEnergie, die das Gas beim Ausdehnen in Arbeit steckt ($n$ ist die Stoffmenge, $R$ die\nGaskonstante).</p>",
    "name": "Mayer-Relation",
    "tab": "verstehen",
    "titel": "Mayer-Relation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "P = \\lambda\\,A\\,\\frac{\\Delta T}{d}"
    ],
    "grund": true,
    "html": "<p>Der Wärmestrom $P$ (Energie pro Sekunde) durch eine\nPlatte wächst mit ihrer Fläche $A$ und dem Temperaturunterschied $\\Delta T$ und sinkt\nmit ihrer Dicke $d$. Die Wärmeleitfähigkeit $\\lambda$ ist bei Metallen groß, bei Luft\nklein.</p>",
    "name": "Wärmeleitung",
    "tab": "verstehen",
    "titel": "Wärmeleitung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "P = \\varepsilon\\,\\sigma\\,A\\,T^4"
    ],
    "grund": true,
    "html": "<p>Ein Körper strahlt mit der vierten Potenz seiner\nabsoluten Temperatur ab: Doppelt so heiß heißt sechzehnmal so viel Strahlung. $\\sigma$\nist eine Naturkonstante, $\\varepsilon$ sagt, wie gut die Oberfläche strahlt (bei\nSpiegeln fast null).</p>",
    "name": "Wärmestrahlung",
    "tab": "verstehen",
    "titel": "Wärmestrahlung"
   },
   {
    "abschnitt": "Wärmetransport",
    "art": "",
    "aus_text": true,
    "formeln": [
     "C = \\delta Q/\\mathrm{d}T",
     "C_V = (\\partial U/\\partial T)_V",
     "C_p = (\\partial H/\\partial T)_p",
     "C_V = \\frac f2 nR",
     "C_p = C_V + nR",
     "\\gamma = (f+2)/f"
    ],
    "html": "<p>$C = \\delta Q/\\mathrm{d}T$, bei Gasen $C_V = (\\partial U/\\partial T)_V$ und\n$C_p = (\\partial H/\\partial T)_p$. Ideales Gas:\n$C_V = \\frac f2 nR$, $C_p = C_V + nR$, $\\gamma = (f+2)/f$. Festkörper\nerreichen hoch genug den Wert $3R$ (Dulong-Petit), bei\n$T \\to 0$ geht $C$ gegen null. Wärmeleitung: $P = \\lambda A\\,\\Delta T/d$,\nStrahlung: $P = \\varepsilon\\sigma A T^4$.</p>",
    "name": "Wärmetransport",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Fläche",
   "C": "Wärmekapazität",
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "C_m": "molare Wärmekapazität",
   "C_p": "Wärmekapazität bei konstantem Druck",
   "H": "Enthalpie",
   "M": "Molmasse",
   "N": "Teilchenzahl",
   "P": "Wärmestrom (Leistung)",
   "Q": "Wärme",
   "Q_V": "Wärme bei konstantem Volumen",
   "Q_p": "Wärme bei konstantem Druck",
   "R": "universelle Gaskonstante, 8,314 J/(mol K)",
   "R_th": "Wärmewiderstand",
   "T": "absolute Temperatur in Kelvin",
   "T_1": "Anfangstemperatur bzw. Temperatur des ersten Körpers",
   "T_2": "Endtemperatur bzw. Temperatur des zweiten Körpers",
   "T_m": "Mischungstemperatur",
   "T_u": "Umgebungstemperatur",
   "U": "innere Energie",
   "V": "Volumen",
   "c": "spezifische Wärmekapazität",
   "c_1": "spezifische Wärmekapazität des ersten Körpers",
   "c_2": "spezifische Wärmekapazität des zweiten Körpers",
   "c_p": "spezifische Wärmekapazität bei konstantem Druck",
   "d": "Dicke der Schicht",
   "e": "Eulersche Zahl",
   "f": "Anzahl der Freiheitsgrade",
   "g": "Hilfsfunktion x² eˣ/(eˣ−1)²",
   "h": "Wärmeübergangskoeffizient",
   "k_B": "Boltzmann-Konstante",
   "m": "Masse",
   "m_1": "Masse des ersten Körpers",
   "m_2": "Masse des zweiten Körpers",
   "n": "Stoffmenge in mol",
   "p": "Druck",
   "t": "Zeit",
   "x": "Abkürzung Θ/T",
   "α": "Volumenausdehnungskoeffizient",
   "γ": "Adiabatenexponent C_p/C_V",
   "δ": "kleine Menge einer Prozessgröße (kein Differential einer Zustandsgröße)",
   "ε": "Emissionsgrad",
   "κ": "isotherme Kompressibilität",
   "λ": "Wärmeleitfähigkeit",
   "σ": "Stefan-Boltzmann-Konstante, 5,67·10⁻⁸ W/(m² K⁴)"
  }
 },
 "waermekapazitaet-gitter": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "C_{V,\\text{m}} = 3N_Ak_B = 3R = 24{,}9\\,\\mathrm{\\frac{J}{mol\\,K}}"
    ],
    "grund": true,
    "html": "<p>Die Wärmekapazität eines Mols fester Stoff\nbei hoher Temperatur. Jedes Atom schwingt in drei Richtungen und speichert dabei\nEnergie, $R$ ist die Gaskonstante.</p>",
    "name": "Regel von Dulong und Petit",
    "tab": "verstehen",
    "titel": "Regel von Dulong und Petit"
   },
   {
    "abschnitt": "Das Einstein-Modell",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} C_V = 3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2 \\frac{\\mathrm{e}^{\\Theta_E/T}}{\\left(\\mathrm{e}^{\\Theta_E/T} - 1\\right)^2}, \\\\ \\Theta_E = \\frac{\\hbar\\omega_E}{k_B} \\end{gathered}"
    ],
    "html": "<p>$$ \\begin{gathered} C_V = 3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2 \\frac{\\mathrm{e}^{\\Theta_E/T}}{\\left(\\mathrm{e}^{\\Theta_E/T} - 1\\right)^2}, \\\\ \\Theta_E = \\frac{\\hbar\\omega_E}{k_B} \\end{gathered} $$</p>\n<p>Für $T \\gg \\Theta_E$ folgt der Wert von Dulong und Petit, für $T \\ll \\Theta_E$ fällt $C_V$ exponentiell ab.</p>",
    "name": "Einstein-Modell",
    "tab": "vertiefung",
    "titel": "Einstein-Modell"
   },
   {
    "abschnitt": "Das Debye-Modell",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} C_V = 9Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\int_0^{\\Theta_D/T} \\frac{x^4\\,\\mathrm{e}^x}{\\left(\\mathrm{e}^x - 1\\right)^2}\\,\\mathrm{d}x, \\\\ \\Theta_D = \\frac{\\hbar\\omega_D}{k_B} \\end{gathered}",
     "C_V = \\frac{12\\pi^4}{5}\\,Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 ."
    ],
    "html": "<p>$$ \\begin{gathered} C_V = 9Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\int_0^{\\Theta_D/T} \\frac{x^4\\,\\mathrm{e}^x}{\\left(\\mathrm{e}^x - 1\\right)^2}\\,\\mathrm{d}x, \\\\ \\Theta_D = \\frac{\\hbar\\omega_D}{k_B} \\end{gathered} $$</p>\n<p>Für $T \\gg \\Theta_D$ gilt Dulong-Petit, $C_V = 3Nk_B$. Für $T \\ll \\Theta_D$ gilt das <strong>Debyesche $T^3$-Gesetz</strong>:\n$$ C_V = \\frac{12\\pi^4}{5}\\,Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 . $$</p>",
    "name": "Debye-Modell",
    "tab": "vertiefung",
    "titel": "Debye-Modell"
   }
  ],
  "symbole": {
   "C": "Wärmekapazität",
   "C_V": "Wärmekapazität bei konstantem Volumen",
   "C_V,m": "molare Wärmekapazität bei konstantem Volumen",
   "C_el": "Wärmekapazität der Leitungselektronen",
   "C_p": "Wärmekapazität bei konstantem Druck",
   "C_ph": "Wärmekapazität der Phononen",
   "D": "Zustandsdichte der Phononen (Moden pro Frequenzintervall)",
   "E_n": "Energie des n-ten Zustands eines Oszillators",
   "L": "Kantenlänge des Kristallwürfels",
   "M": "molare Masse",
   "N": "Zahl der Atome im Kristall",
   "N_A": "Avogadro-Konstante",
   "P": "Heizleistung",
   "Q": "Wärme",
   "R": "allgemeine Gaskonstante",
   "S_ω": "Fläche konstanter Frequenz im k-Raum",
   "T": "Temperatur",
   "T_1": "Anfangstemperatur",
   "T_2": "Endtemperatur",
   "U": "innere Energie der Gitterschwingungen",
   "U_0": "Nullpunktsenergie des Gitters",
   "U_th": "thermischer Anteil der inneren Energie",
   "V": "Volumen des Kristalls",
   "Z": "Zustandssumme des Kristalls",
   "a": "Gitterkonstante",
   "c": "spezifische Wärmekapazität (pro Masse)",
   "e": "Eulersche Zahl",
   "k": "Wellenvektor bzw. Wellenzahl der Gitterwelle",
   "k_B": "Boltzmann-Konstante",
   "k_D": "Radius der Debye-Kugel",
   "k_⊥": "Wellenzahl senkrecht zur Fläche konstanter Frequenz",
   "m": "Masse",
   "n": "Quantenzahl bzw. Besetzungszahl; in Aufgabe 3 Stoffmenge",
   "n_1": "ganze Zahl (Abzählung der Wellenvektoren)",
   "n_2": "ganze Zahl (Abzählung der Wellenvektoren)",
   "n_3": "ganze Zahl (Abzählung der Wellenvektoren)",
   "n_i": "ganze Zahlen der Abzählung",
   "t": "Zeit",
   "v": "Schallgeschwindigkeit",
   "v_D": "Debye-Geschwindigkeit (gemittelte Schallgeschwindigkeit)",
   "v_L": "Schallgeschwindigkeit der Längswelle",
   "v_T": "Schallgeschwindigkeit der Querwelle",
   "v_g": "Gruppengeschwindigkeit",
   "x": "dimensionslose Energie ħω/k_BT",
   "x_D": "obere Grenze Θ_D/T des Debye-Integrals",
   "y": "Hilfsvariable x/2",
   "z": "Zustandssumme eines Oszillators",
   "ħ": "reduziertes Plancksches Wirkungsquantum",
   "β": "Koeffizient des T³-Gesetzes",
   "γ": "Sommerfeld-Koeffizient der Elektronen-Wärmekapazität",
   "λ_D": "kürzeste Wellenlänge im Debye-Modell",
   "λ_min": "kürzeste Wellenlänge der Kette",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "ν_D": "Debye-Frequenz",
   "π": "Kreiszahl",
   "ω": "Kreisfrequenz",
   "ω_D": "Debye-Kreisfrequenz (Grenzfrequenz)",
   "ω_E": "Einstein-Kreisfrequenz",
   "ϱ": "Dichte"
  }
 },
 "wasserstoffatom": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "l = 0, 1, \\dots, n-1"
    ],
    "grund": true,
    "html": "<p>Zur Hauptquantenzahl $n$ gehören\ndie Bahndrehimpulse $l$ von null bis $n - 1$, zu jedem $l$ dann $2l + 1$ Werte der\nmagnetischen Quantenzahl $m$.</p>",
    "name": "Erlaubte Drehimpulsquantenzahlen",
    "tab": "verstehen",
    "titel": "Erlaubte Drehimpulsquantenzahlen"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "E_n \\approx -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2}"
    ],
    "grund": true,
    "html": "<p>Die Schrödingergleichung liefert\ndieselben Stufen wie Bohr. Sie hängen nur von $n$ ab, nicht von $l$ und $m$, deshalb\nteilen sich mehrere Zustände eine Energie.</p>",
    "name": "Energien im Wasserstoffatom",
    "tab": "verstehen",
    "titel": "Energien im Wasserstoffatom"
   },
   {
    "abschnitt": "Lösung der Radialgleichung",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{aligned} E_n &= -\\frac{\\hbar^2\\kappa^2}{2\\mu} = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\,\\frac{Z^2}{n^2} \\\\ &= -\\frac{1}{2}\\,\\mu c^2\\alpha^2\\,\\frac{Z^2}{n^2} \\approx -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2} \\end{aligned}"
    ],
    "html": "$$ \\begin{aligned} E_n &= -\\frac{\\hbar^2\\kappa^2}{2\\mu} = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\,\\frac{Z^2}{n^2} \\\\ &= -\\frac{1}{2}\\,\\mu c^2\\alpha^2\\,\\frac{Z^2}{n^2} \\approx -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2} \\end{aligned} $$\n<p>mit $n = 1, 2, 3, \\dots$ und $l = 0, 1, \\dots, n-1$, $m = -l, \\dots, l$. Das sind genau die Energien des Bohrschen Modells. Die\nWellenfunktion fällt wie $\\mathrm{e}^{-Zr/(na)}$ ab.</p>",
    "name": "Energien des Wasserstoffatoms",
    "tab": "vertiefung",
    "titel": "Energien des Wasserstoffatoms"
   }
  ],
  "symbole": {
   "E": "Energie",
   "E_n": "Energie des Niveaus mit Hauptquantenzahl n",
   "E′": "Ableitung der Energie E nach dem Radius r",
   "H": "Hamiltonoperator",
   "L": "Bahndrehimpuls",
   "L_z": "z-Komponente des Bahndrehimpulses",
   "M": "Masse des Kerns",
   "N": "Normierungskonstante",
   "P": "Wahrscheinlichkeit bzw. radiale Dichte P(r); mit Pfeil: Gesamtimpuls",
   "R": "Radialfunktion R(r); mit Pfeil: Schwerpunktkoordinate",
   "R_nl": "Radialfunktion",
   "T": "kinetische Energie",
   "V": "potentielle Energie",
   "V_eff": "effektives Potential",
   "Y_00": "Kugelflächenfunktion",
   "Y_1,1": "Kugelflächenfunktion",
   "Y_1,±1": "Kugelflächenfunktion",
   "Y_1,−1": "Kugelflächenfunktion",
   "Y_10": "Kugelflächenfunktion",
   "Y_2,±1": "Kugelflächenfunktion",
   "Y_2,±2": "Kugelflächenfunktion",
   "Y_20": "Kugelflächenfunktion",
   "Y_lm": "Kugelflächenfunktion",
   "Z": "Kernladungszahl",
   "a": "Bohrscher Radius mit reduzierter Masse (ohne Z)",
   "a_0": "Bohrscher Radius",
   "c": "Lichtgeschwindigkeit",
   "c_0": "Koeffizient der Potenzreihe",
   "c_1": "Koeffizient der Potenzreihe",
   "c_2": "Koeffizient der Potenzreihe",
   "c_j": "Koeffizienten der Potenzreihe",
   "c_j+1": "Koeffizient der Potenzreihe",
   "e": "Elementarladung bzw. Eulersche Zahl",
   "h": "Plancksches Wirkungsquantum",
   "j": "Summationsindex",
   "k": "ganzzahliger Exponent",
   "l": "Bahndrehimpulsquantenzahl",
   "m": "magnetische Quantenzahl",
   "m_e": "Elektronenmasse",
   "n": "Hauptquantenzahl",
   "n_r": "radiale Quantenzahl (Zahl der radialen Knoten)",
   "p": "Impuls",
   "p_x": "x-Komponente des Impulses",
   "r": "Abstand vom Kern bzw. Relativkoordinate",
   "r_K": "Ort des Kerns",
   "r_e": "Ort des Elektrons",
   "r_p": "Protonenradius",
   "u": "reduzierte Radialfunktion r·R",
   "u′′": "zweite Ableitung von u (reduzierte Radialfunktion r·R)",
   "v": "Geschwindigkeit",
   "w": "Polynomanteil der Radialfunktion",
   "w′": "Ableitung von w (Polynomanteil der Radialfunktion)",
   "w′′": "zweite Ableitung von w (Polynomanteil der Radialfunktion)",
   "x": "kartesische Koordinate; in Rechnungen auch Abstand r in Einheiten der Längenskala (2r/a₀ bzw. r/a₀)",
   "y": "kartesische Koordinate",
   "z": "kartesische Koordinate",
   "ħ": "reduziertes Wirkungsquantum",
   "α": "Feinstrukturkonstante",
   "ε_0": "elektrische Feldkonstante",
   "θ": "Polarwinkel",
   "κ": "Abklingkonstante der Wellenfunktion",
   "λ": "Wellenlänge",
   "μ": "reduzierte Masse",
   "ν": "dimensionsloser Energieparameter",
   "π": "Kreiszahl",
   "ρ": "dimensionsloser Abstand 2κr",
   "φ": "Azimutwinkel",
   "ψ": "Wellenfunktion"
  }
 },
 "wechselstrom": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U(t) = \\hat{U}\\cos(\\omega t), \\qquad \\omega = 2\\pi f"
    ],
    "grund": true,
    "html": "<p>Die Spannung schwingt wie eine Kosinuskurve zwischen $+\\hat{U}$ und $-\\hat{U}$.\nDie Kreisfrequenz $\\omega$ ist $2\\pi$ mal die Frequenz $f$, also die Zahl der Schwingungen pro Sekunde.</p>",
    "name": "Wechselspannung",
    "tab": "verstehen",
    "titel": "Wechselspannung"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "U_\\text{eff} = \\frac{\\hat{U}}{\\sqrt{2}}"
    ],
    "grund": true,
    "html": "<p>Bei einer Sinusspannung ist der Effektivwert der Scheitelwert $\\hat{U}$ geteilt durch $\\sqrt{2}$.\nDie Spitzen liegen also gut 40 Prozent über dem Effektivwert.</p>",
    "name": "Effektivwert",
    "tab": "verstehen",
    "titel": "Effektivwert"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "X_C = \\frac{1}{\\omega C}, \\qquad X_L = \\omega L"
    ],
    "grund": true,
    "html": "<p>Der Widerstand $X_C$ eines Kondensators mit der Kapazität $C$ sinkt mit der Frequenz,\nder Widerstand $X_L$ einer Spule mit der Induktivität $L$ wächst mit ihr.</p>",
    "name": "Blindwiderstände",
    "tab": "verstehen",
    "titel": "Blindwiderstände"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\omega_0 = \\frac{1}{\\sqrt{LC}}"
    ],
    "grund": true,
    "html": "<p>Die Frequenz, bei der ein Schwingkreis am liebsten schwingt, hängt nur von der\nInduktivität der Spule und der Kapazität des Kondensators ab. Größere Bauteile schwingen langsamer.</p>",
    "name": "Eigenfrequenz des Schwingkreises",
    "tab": "verstehen",
    "titel": "Eigenfrequenz des Schwingkreises"
   },
   {
    "abschnitt": "Erzwungene Schwingung und Resonanz",
    "art": "",
    "aus_text": true,
    "formeln": [
     "U_C = U_0(1 - \\mathrm{e}^{-t/\\tau})",
     "U_C = U_0\\,\\mathrm{e}^{-t/\\tau}",
     "\\underline{Z}_R = R",
     "\\underline{Z}_C = 1/(\\mathrm{i}\\omega C)",
     "\\underline{Z}_L = \\mathrm{i}\\omega L",
     "\\omega_\\text{g} = 1/(RC)",
     "2\\gamma = R/L",
     "\\hat{I} = \\hat{U}/R",
     "Q_\\text{G} = \\sqrt{L/C}/R"
    ],
    "html": "<p>RC-Glied: $\\tau = RC$, Laden $U_C = U_0(1 - \\mathrm{e}^{-t/\\tau})$, Entladen\n$U_C = U_0\\,\\mathrm{e}^{-t/\\tau}$. Effektivwert $U_\\text{eff} = \\hat{U}/\\sqrt{2}$.\nImpedanzen $\\underline{Z}_R = R$, $\\underline{Z}_C = 1/(\\mathrm{i}\\omega C)$,\n$\\underline{Z}_L = \\mathrm{i}\\omega L$; am Kondensator eilt der Strom $90^\\circ$ vor, an der\nSpule $90^\\circ$ nach. Wirkleistung $U_\\text{eff} I_\\text{eff}\\cos\\varphi$. Tiefpass mit\n$\\omega_\\text{g} = 1/(RC)$. Schwingkreis: $\\omega_0 = 1/\\sqrt{LC}$, Dämpfung $2\\gamma = R/L$,\nStromresonanz exakt bei $\\omega_0$ mit $\\hat{I} = \\hat{U}/R$, Bandbreite $R/L$, Güte\n$Q_\\text{G} = \\sqrt{L/C}/R$.</p>",
    "name": "Erzwungene Schwingung und Resonanz",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "C": "Kapazität",
   "F": "Kraft",
   "I": "Stromstärke",
   "I_0": "Anfangsstrom beim Laden oder Entladen",
   "I_eff": "Effektivwert des Stroms",
   "L": "Induktivität",
   "P": "Leistung",
   "Q": "Ladung auf dem Kondensator",
   "Q_0": "Anfangsladung",
   "Q_G": "Güte des Schwingkreises",
   "Q̇": "Ableitung der Ladung nach der Zeit, also die Stromstärke",
   "R": "ohmscher Widerstand",
   "T": "Periodendauer",
   "U": "Spannung",
   "U_0": "Spannung der Gleichspannungsquelle",
   "U_C": "Spannung am Kondensator",
   "U_L": "Spannung an der Spule",
   "U_R": "Spannung am Widerstand",
   "U_eff": "Effektivwert der Spannung",
   "W": "Energie",
   "X": "Blindwiderstand",
   "X_C": "Blindwiderstand des Kondensators",
   "X_L": "Blindwiderstand der Spule",
   "Z": "komplexer Widerstand (Impedanz)",
   "b": "Reibungskonstante",
   "e": "Eulersche Zahl",
   "f": "Frequenz",
   "f_0": "Eigenfrequenz des Schwingkreises",
   "f_g": "Grenzfrequenz",
   "i": "imaginäre Einheit, i² = −1",
   "k": "Federkonstante",
   "m": "Masse",
   "n": "Anzahl der Perioden",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "Auslenkung des Federpendels",
   "Î": "Amplitude (Scheitelwert) der Stromstärke",
   "Û": "Amplitude (Scheitelwert) der Spannung",
   "Û_C": "Amplitude der Spannung am Kondensator",
   "Û_aus": "Amplitude der Ausgangsspannung",
   "Û_ein": "Amplitude der Eingangsspannung",
   "γ": "Abklingrate, 2γ = R/L",
   "μ": "Vorsilbe Mikro, ein Millionstel",
   "π": "Kreiszahl",
   "τ": "Zeitkonstante",
   "φ": "Phasenverschiebung der Spannung gegen den Strom",
   "ω": "Kreisfrequenz der Wechselspannung",
   "ω_0": "Eigenfrequenz (Kreisfrequenz) des Schwingkreises",
   "ω_d": "Kreisfrequenz der gedämpften Schwingung",
   "ω_g": "Grenzfrequenz des Filters"
  }
 },
 "wellen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "v = \\lambda f, \\qquad f = \\frac{1}{T}"
    ],
    "grund": true,
    "html": "<p>Die Welle rückt in jeder Periodendauer $T$ um eine Wellenlänge $\\lambda$ vor. Die Frequenz $f$ zählt die Schwingungen pro Sekunde.</p>",
    "name": "Geschwindigkeit einer Welle",
    "tab": "verstehen",
    "titel": "Geschwindigkeit einer Welle"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\xi(z,t) = A\\sin(\\omega t - kz), \\qquad k = \\frac{2\\pi}{\\lambda}"
    ],
    "grund": true,
    "html": "<p>Die Auslenkung $\\xi$ hängt vom Ort $z$ und von der Zeit $t$ ab. An\nfestem Ort schwingt sie mit der Kreisfrequenz $\\omega$ (das $2\\pi$-fache der Frequenz), zu fester Zeit ist sie\neine Sinuskurve, die sich nach einer Wellenlänge $\\lambda$ wiederholt.</p>",
    "name": "Harmonische Welle",
    "tab": "verstehen",
    "titel": "Harmonische Welle"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\frac{\\partial^2 \\xi}{\\partial z^2} = \\frac{1}{v_\\text{ph}^2}\\,\\frac{\\partial^2 \\xi}{\\partial t^2}"
    ],
    "grund": true,
    "html": "<p>Sie verknüpft, wie stark die Welle an einer Stelle gekrümmt ist, mit der\nBeschleunigung, die das Medium dort erfährt. Die Geschwindigkeit $v_\\text{ph}$, mit der die Welle läuft,\nsteckt als einzige Größe darin und hängt nur vom Medium ab.</p>",
    "name": "Wellengleichung",
    "tab": "verstehen",
    "titel": "Wellengleichung"
   },
   {
    "abschnitt": "Die harmonische Welle",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\omega = 2\\pi/T",
     "v_\\text{ph} = \\omega/k = \\lambda f"
    ],
    "html": "<p>Harmonische Welle in $+z$-Richtung:\n$\\xi(z,t) = A\\sin(\\omega t - kz)$ mit $k = 2\\pi/\\lambda$,\n$\\omega = 2\\pi/T$ und $v_\\text{ph} = \\omega/k = \\lambda f$.</p>",
    "name": "Die harmonische Welle",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Energietransport und Intensität",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\partial_z^2\\xi = \\frac{1}{v^2}\\partial_t^2\\xi",
     "v = \\sqrt{F/\\mu}",
     "I = \\tfrac12\\rho v\\,\\omega^2A^2"
    ],
    "html": "<p>Die Wellengleichung\n$\\partial_z^2\\xi = \\frac{1}{v^2}\\partial_t^2\\xi$ hat die allgemeine\nLösung $g(z - vt) + h(z + vt)$. Die Geschwindigkeit folgt aus\nSteifigkeit durch Massendichte, etwa $v = \\sqrt{F/\\mu}$ für die\nSaite. Die Intensität ist $I = \\tfrac12\\rho v\\,\\omega^2A^2$, bei der\nKugelwelle fällt sie wie $1/r^2$.</p>",
    "name": "Energietransport und Intensität",
    "tab": "vertiefung",
    "titel": "Merke"
   },
   {
    "abschnitt": "Wenn die Kette körnig wird: Dispersion",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\omega = vk",
     "\\omega = 2\\omega_0|\\sin(k\\Delta z/2)|"
    ],
    "html": "<p>Gilt $\\omega = vk$ für alle Wellenlängen, laufen alle Wellen gleich\nschnell und Pulse behalten ihre Form. Bei einer Kette aus Massen\nist $\\omega = 2\\omega_0|\\sin(k\\Delta z/2)|$: Die Wellengleichung ist\nder Grenzfall langer Wellen, kurze Wellen zeigen Dispersion.</p>",
    "name": "Wenn die Kette körnig wird: Dispersion",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Amplitude",
   "D": "Federkonstante",
   "E": "Elastizitätsmodul",
   "F": "Spannkraft der Saite",
   "I": "Intensität (Energieflussdichte)",
   "K": "Kompressionsmodul",
   "L": "Länge",
   "N": "Anzahl der Massen",
   "P": "Leistung",
   "T": "Periodendauer",
   "a": "Koeffizient des Kosinusanteils",
   "b": "Koeffizient des Sinusanteils",
   "c": "komplexe Amplitude",
   "d": "Durchmesser",
   "e": "Eulersche Zahl",
   "e_x": "Einheitsvektor in x-Richtung",
   "f": "Frequenz",
   "g": "Wellenform (beliebige Funktion)",
   "g′": "Ableitung von g (Wellenform)",
   "g′′": "zweite Ableitung von g (Wellenform)",
   "h": "Wellenform (beliebige Funktion)",
   "i": "imaginäre Einheit",
   "j": "Nummer der Masse in der Kette",
   "k": "Wellenzahl; mit Pfeil: Wellenvektor",
   "k_x": "x-Komponente des Wellenvektors",
   "k_y": "y-Komponente des Wellenvektors",
   "k_z": "z-Komponente des Wellenvektors",
   "m": "Masse",
   "n": "Brechzahl",
   "p": "Druck",
   "r": "Abstand von der Quelle; mit Pfeil: Ortsvektor",
   "t": "Zeit",
   "t_1": "Zeitpunkt",
   "u": "Hilfsvariable",
   "v": "Ausbreitungsgeschwindigkeit",
   "v_0": "Ausbreitungsgeschwindigkeit langer Wellen",
   "v_gr": "Gruppengeschwindigkeit",
   "v_ph": "Phasengeschwindigkeit",
   "x": "Ortskoordinate",
   "y": "Ortskoordinate",
   "z": "Ort in Ausbreitungsrichtung",
   "η": "Energiedichte",
   "κ": "Adiabatenexponent",
   "λ": "Wellenlänge",
   "μ": "Masse pro Länge (Längendichte)",
   "ξ": "Auslenkung aus der Ruhelage",
   "ξ_j": "Auslenkung der j-ten Masse",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "φ": "Phase",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz einer Masse an einer Feder",
   "◌̄": "Mittelwert"
  }
 },
 "zahlen": {
  "kaesten": [
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{i}^2 = -1, \\qquad z = x + \\mathrm{i}y"
    ],
    "grund": true,
    "html": "<p>Eine komplexe Zahl besteht\naus einem Realteil $x$ und einem Imaginärteil $y$; man rechnet\nwie gewohnt und ersetzt $\\mathrm{i}^2$ durch $-1$.</p>",
    "name": "Komplexe Zahl",
    "tab": "verstehen",
    "titel": "Komplexe Zahl"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "|z| = \\sqrt{x^2 + y^2}, \\qquad \\bar z = x - \\mathrm{i}y"
    ],
    "grund": true,
    "html": "<p>Der Betrag ist der\nAbstand vom Nullpunkt (Pythagoras), die konjugierte Zahl das\nSpiegelbild an der reellen Achse.</p>",
    "name": "Betrag und Konjugation",
    "tab": "verstehen",
    "titel": "Betrag und Konjugation"
   },
   {
    "abschnitt": "",
    "art": "",
    "aus_text": false,
    "formeln": [
     "z = r\\,\\mathrm{e}^{\\mathrm{i}\\varphi}"
    ],
    "grund": true,
    "html": "<p>Jede komplexe Zahl ist ein Pfeil\nmit Länge $r = |z|$ und Winkel $\\varphi$. Beim Multiplizieren\nwerden die Längen multipliziert und die Winkel addiert.</p>",
    "name": "Polarform",
    "tab": "verstehen",
    "titel": "Polarform"
   },
   {
    "abschnitt": "Was hat Schwingen mit Drehen zu tun?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Jede Erweiterung der Zahlen löst eine Gleichung, die vorher\nunlösbar war. Die reellen Zahlen füllen die Löcher zwischen den\nBrüchen; ohne diese Vollständigkeit gäbe es keine Grenzwerte und\ndamit keine Geschwindigkeit. Die komplexen Zahlen sind Punkte\neiner Ebene. Malnehmen mit $\\mathrm{i}$ ist eine Vierteldrehung,\nund nach Euler ist eine Schwingung der Schatten eines rotierenden\nZeigers.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Die Körperaxiome",
    "art": "Satz",
    "aus_text": true,
    "formeln": [
     "a \\cdot 0 = 0"
    ],
    "html": "<p>In jedem Körper gilt (a) das Nullelement ist eindeutig,\n(b) $a \\cdot 0 = 0$, (c) aus $ab = 0$ folgt $a = 0$ oder $b = 0$\n(<strong>Nullteilerfreiheit</strong>).</p>",
    "name": "Die Körperaxiome",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Anordnung und Betrag",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\begin{gathered} |a + b| \\le |a| + |b| \\\\ \\text{und}\\quad |a - b| \\ge \\bigl|\\,|a| - |b|\\,\\bigr| . \\end{gathered}"
    ],
    "html": "<p>Für alle $a, b \\in \\mathbb R$ gilt</p>\n$$ \\begin{gathered} |a + b| \\le |a| + |b| \\\\ \\text{und}\\quad |a - b| \\ge \\bigl|\\,|a| - |b|\\,\\bigr| . \\end{gathered} $$",
    "name": "Dreiecksungleichung",
    "tab": "vertiefung",
    "titel": "Dreiecksungleichung"
   },
   {
    "abschnitt": "Supremum und Vollständigkeit",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Jede nichtleere, nach oben beschränkte Teilmenge von\n$\\mathbb R$ besitzt ein Supremum in $\\mathbb R$.</p>",
    "name": "Vollständigkeitsaxiom (A15)",
    "tab": "vertiefung",
    "titel": "Vollständigkeitsaxiom (A15)"
   },
   {
    "abschnitt": "Supremum und Vollständigkeit",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Eine obere Schranke $C$ von $M$ ist genau dann das Supremum,\nwenn es zu jedem $\\varepsilon \\gt 0$ ein $x \\in M$ gibt mit\n$x \\gt C - \\varepsilon$.</p>",
    "name": "Ε-Kennzeichnung",
    "tab": "vertiefung",
    "titel": "Satz (ε-Kennzeichnung)"
   },
   {
    "abschnitt": "Natürliche Zahlen und Induktion",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$\\mathbb N$ ist nicht nach oben beschränkt. Insbesondere gibt\nes zu jedem $\\varepsilon \\gt 0$ ein $n \\in \\mathbb N$ mit\n$\\frac1n \\lt \\varepsilon$.</p>",
    "name": "Archimedes",
    "tab": "vertiefung",
    "titel": "Satz (Archimedes)"
   },
   {
    "abschnitt": "Natürliche Zahlen und Induktion",
    "art": "",
    "aus_text": false,
    "formeln": [
     "(1 + x)^n \\ge 1 + nx \\quad \\text{für } x \\ge -1,",
     "\\begin{gathered} (a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k, \\\\ \\binom nk = \\frac{n!}{k!\\,(n-k)!}, \\end{gathered}",
     "\\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q} \\quad \\text{für } q \\ne 1 ."
    ],
    "html": "$$ (1 + x)^n \\ge 1 + nx \\quad \\text{für } x \\ge -1, $$\n$$ \\begin{gathered} (a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k, \\\\ \\binom nk = \\frac{n!}{k!\\,(n-k)!}, \\end{gathered} $$\n$$ \\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q} \\quad \\text{für } q \\ne 1 . $$",
    "name": "Bernoulli, Binomialformel, geometrische Summe",
    "tab": "vertiefung",
    "titel": "Bernoulli, Binomialformel, geometrische Summe"
   },
   {
    "abschnitt": "Rationale Zahlen, Dichtheit und Wurzeln",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>$\\sqrt 2$ ist irrational. Zu jedem $a \\ge 0$ und\n$n \\in \\mathbb N$ gibt es aber genau ein reelles $x \\ge 0$ mit\n$x^n = a$, die $n$-te Wurzel $\\sqrt[n]{a}$.</p>",
    "name": "Rationale Zahlen, Dichtheit und Wurzeln",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Die komplexen Zahlen",
    "art": "Satz",
    "aus_text": false,
    "formeln": [
     "z^{-1} = \\frac{\\bar z}{|z|^2} = \\frac{x - \\mathrm{i}y}{x^2 + y^2} ."
    ],
    "html": "<p>$\\mathbb C$ ist ein Körper. Das Inverse von\n$z = x + \\mathrm{i}y \\ne 0$ ist</p>\n$$ z^{-1} = \\frac{\\bar z}{|z|^2} = \\frac{x - \\mathrm{i}y}{x^2 + y^2} . $$",
    "name": "Die komplexen Zahlen",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Die komplexen Zahlen",
    "art": "Satz",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Auf $\\mathbb C$ gibt es keine Ordnung, die A10 bis A14\nerfüllt.</p>",
    "name": "Die komplexen Zahlen",
    "tab": "vertiefung",
    "titel": "Satz"
   },
   {
    "abschnitt": "Exponentialfunktion, Eulersche Formel und Polarform",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\mathrm{e}^{\\mathrm{i}\\varphi} = \\cos\\varphi + \\mathrm{i}\\sin\\varphi , \\qquad \\bigl|\\mathrm{e}^{\\mathrm{i}\\varphi}\\bigr| = 1 ."
    ],
    "html": "$$ \\mathrm{e}^{\\mathrm{i}\\varphi} = \\cos\\varphi + \\mathrm{i}\\sin\\varphi , \\qquad\n\\bigl|\\mathrm{e}^{\\mathrm{i}\\varphi}\\bigr| = 1 . $$\n<p>Folglich hat jedes $z \\ne 0$ eine <strong>Polarform</strong>\n$z = r\\,\\mathrm{e}^{\\mathrm{i}\\varphi}$ mit $r = |z|$ und einem\nWinkel $\\varphi = \\arg z$, der bis auf Vielfache von $2\\pi$\nbestimmt ist.</p>",
    "name": "Eulersche Formel",
    "tab": "vertiefung",
    "titel": "Eulersche Formel"
   },
   {
    "abschnitt": "Wurzeln aus komplexen Zahlen",
    "art": "",
    "aus_text": true,
    "formeln": [
     "z_1 z_2 = r_1 r_2\\,\\mathrm{e}^{\\mathrm{i}(\\varphi_1 + \\varphi_2)}",
     "\\mathrm{e}^{\\mathrm{i}\\varphi} = \\cos\\varphi + \\mathrm{i}\\sin\\varphi"
    ],
    "html": "<p>$\\mathbb R$ ist ein vollständig angeordneter Körper; die\nVollständigkeit (A15) liefert Archimedes, die Dichtheit von\n$\\mathbb Q$ und die Existenz von Wurzeln. $\\mathbb C$ ist ein\nKörper ohne Ordnung, in dem jedes Polynom zerfällt. Rechnen in\nPolarform: $z_1 z_2 = r_1 r_2\\,\\mathrm{e}^{\\mathrm{i}(\\varphi_1 + \\varphi_2)}$,\n$\\mathrm{e}^{\\mathrm{i}\\varphi} = \\cos\\varphi + \\mathrm{i}\\sin\\varphi$.</p>",
    "name": "Wurzeln aus komplexen Zahlen",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "A": "Aussage, Menge bzw. Matrix",
   "B": "Aussage, Menge bzw. Matrix",
   "C": "Schranke (reelle Zahl)",
   "D": "Definitionsmenge einer Abbildung",
   "F_1": "erste Kraft",
   "F_2": "zweite Kraft",
   "I": "Stromstärke (Effektivwert)",
   "L": "Induktivität der Spule",
   "M": "Teilmenge der reellen Zahlen",
   "N": "Teilmenge der reellen Zahlen",
   "R": "ohmscher Widerstand",
   "T": "Periodendauer",
   "U": "Spannung (Effektivwert)",
   "W": "Zielmenge einer Abbildung",
   "Z": "komplexer Widerstand (Impedanz)",
   "Z_C": "komplexer Widerstand des Kondensators",
   "a": "reelle Zahl",
   "b": "reelle Zahl",
   "c": "reelle Zahl",
   "d": "Element der Definitionsmenge",
   "e": "Eulersche Zahl 2,718…",
   "f": "Abbildung (Funktion)",
   "f_netz": "Netzfrequenz",
   "g": "Erdbeschleunigung",
   "i": "imaginäre Einheit, i² = −1",
   "k": "Laufindex (ganze Zahl)",
   "m": "ganze bzw. natürliche Zahl",
   "n": "natürliche Zahl",
   "p": "ganze Zahl (Zähler eines Bruchs)",
   "q": "reelle Zahl (Quotient der geometrischen Summe) bzw. natürliche oder rationale Zahl bzw. komplexe Einheitswurzel",
   "r": "Betrag |z| in der Polarform",
   "r_1": "Betrag von z₁",
   "r_2": "Betrag von z₂",
   "s": "Supremum",
   "t": "Zeit bzw. reelle Variable",
   "v_0": "Startgeschwindigkeit",
   "w": "komplexe Zahl (Faktor bzw. rechte Seite einer Gleichung)",
   "x": "reelle Zahl bzw. Realteil von z bzw. Auslenkung einer Schwingung",
   "x_1": "Realteil der ersten Zahl",
   "x_2": "Realteil der zweiten Zahl",
   "x̂": "Amplitude der Schwingung",
   "y": "reelle Zahl bzw. Imaginärteil von z",
   "z": "komplexe Zahl z = x + iy",
   "z_1": "erste komplexe Zahl",
   "z_2": "zweite komplexe Zahl",
   "z_k": "k-te Lösung von zⁿ = w",
   "α": "konstante Phase",
   "γ": "Abklingkonstante",
   "ε": "beliebig kleine positive Zahl",
   "λ": "Exponent im Exponentialansatz",
   "μ": "Vorsilbe Mikro (10⁻⁶)",
   "π": "Kreiszahl 3,14…",
   "ρ": "Betrag der rechten Seite w",
   "τ": "Länge eines Zeitabschnitts",
   "φ": "Winkel (Argument) der komplexen Zahl bzw. Abwurfwinkel",
   "ψ": "Wellenfunktion",
   "ω": "Kreisfrequenz",
   "ω_0": "Eigenkreisfrequenz ohne Dämpfung",
   "ω_d": "Kreisfrequenz der gedämpften Schwingung",
   "ϑ": "Winkel der rechten Seite w",
   "◌̄": "komplex konjugiert"
  }
 },
 "zeeman": {
  "kaesten": [
   {
    "abschnitt": "Der anomale Zeeman-Effekt und der Landé-Faktor",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta E = g_J\\,\\mu_B\\,m_J\\,B , \\qquad m_J = -J, \\dots, J"
    ],
    "html": "$$ \\Delta E = g_J\\,\\mu_B\\,m_J\\,B , \\qquad m_J = -J, \\dots, J $$\n<p>Jedes Niveau spaltet in $2J + 1$ äquidistante Unterniveaus mit dem Abstand $g_J\\mu_B B$. Für $S = 0$ ist $g_J = 1$ (normaler\nEffekt), für $L = 0$ ist $g_J = 2$ (reiner Spin). Weil $g_J$ für oberes und unteres Niveau verschieden ist, entstehen im Allgemeinen\nmehr als drei Linien (anomaler Effekt).</p>",
    "name": "Zeeman-Effekt im schwachen Feld",
    "tab": "vertiefung",
    "titel": "Zeeman-Effekt im schwachen Feld"
   }
  ],
  "symbole": {
   "A": "Fläche der Stromschleife bzw. Hyperfeinkonstante",
   "B": "Magnetfeld (Flussdichte)",
   "B_z": "z-Komponente des Magnetfelds",
   "D": "Drehmoment",
   "E": "Energie",
   "F": "Kraft bzw. Quantenzahl des Gesamtdrehimpulses von Hülle und Kern",
   "F_z": "Kraft in z-Richtung",
   "H": "Hamiltonoperator",
   "I": "Strom bzw. Kernspin-Quantenzahl",
   "J": "Gesamtdrehimpuls der Hülle",
   "L": "Bahndrehimpuls",
   "L_z": "z-Komponente des Bahndrehimpulses",
   "M": "Magnetisierung",
   "M_Fe": "molare Masse von Eisen",
   "N_A": "Avogadro-Konstante",
   "S": "Spin",
   "T": "Temperatur bzw. Umlaufzeit",
   "V": "potentielle Energie bzw. Volumen",
   "a": "Beschleunigung",
   "b": "halbe Zeeman-Energie des Elektronenspins",
   "c": "Lichtgeschwindigkeit",
   "e": "Elementarladung",
   "g": "g-Faktor",
   "g_F": "g-Faktor eines Hyperfeinniveaus",
   "g_J": "Landé-Faktor",
   "g_l": "g-Faktor der Bahnbewegung",
   "g_s": "g-Faktor des Elektronenspins",
   "h": "Plancksches Wirkungsquantum",
   "k_B": "Boltzmann-Konstante",
   "l": "Bahndrehimpuls-Quantenzahl bzw. Länge",
   "m": "Masse",
   "m_F": "magnetische Quantenzahl von F",
   "m_I": "magnetische Quantenzahl des Kernspins",
   "m_J": "magnetische Quantenzahl des Gesamtdrehimpulses",
   "m_L": "magnetische Quantenzahl des Gesamtbahndrehimpulses",
   "m_S": "magnetische Quantenzahl des Elektronenspins",
   "m_e": "Elektronenmasse",
   "m_l": "magnetische Quantenzahl der Bahn",
   "m_oben": "magnetische Quantenzahl des oberen Niveaus",
   "m_s": "magnetische Quantenzahl des Spins",
   "m_unten": "magnetische Quantenzahl des unteren Niveaus",
   "n": "Anzahldichte der Atome",
   "r": "Radius",
   "s": "Spin-Quantenzahl",
   "t": "Zeit",
   "v": "Geschwindigkeit",
   "x": "dimensionslose Feldstärke",
   "z": "Ablenkung",
   "ê_z": "Einheitsvektor in z-Richtung",
   "ħ": "reduziertes Wirkungsquantum h/2π",
   "α": "Winkel zwischen L und J",
   "β": "Winkel zwischen S und J",
   "γ": "gyromagnetisches Verhältnis",
   "λ": "Wellenlänge",
   "μ": "magnetisches Moment",
   "μ_B": "Bohrsches Magneton",
   "μ_J": "magnetisches Moment der Hülle",
   "μ_l": "magnetisches Moment der Bahn",
   "μ_s": "magnetisches Moment des Spins",
   "μ_z": "z-Komponente des magnetischen Moments",
   "ν": "Frequenz",
   "π": "Kreiszahl",
   "ρ": "Dichte",
   "ω": "Kreisfrequenz bzw. Winkelgeschwindigkeit",
   "ω_L": "Larmor-Kreisfrequenz",
   "◌̂": "als Operator",
   "◌̄": "Mittelwert"
  }
 },
 "zeitdilatation": {
  "kaesten": [
   {
    "abschnitt": "Wer ist nach der Reise jünger?",
    "art": "",
    "aus_text": true,
    "formeln": [],
    "html": "<p>Eine Uhr, die sich gegenüber dir bewegt, geht für dich langsamer, und ein bewegter Maßstab ist in\nBewegungsrichtung kürzer, beides um den Lorentzfaktor $\\gamma$. Quer zur Bewegung ändert sich nichts. Die\nEffekte sind gegenseitig und werden erst nahe der Lichtgeschwindigkeit groß. Myonen, Teilchenbeschleuniger\nund GPS bestätigen sie täglich.</p>",
    "name": "Überblick",
    "tab": "verstehen",
    "titel": "Das Wichtigste in Kürze"
   },
   {
    "abschnitt": "Zeitdilatation",
    "art": "",
    "aus_text": false,
    "formeln": [
     "\\Delta t = \\gamma\\,\\Delta t_0 = \\frac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} ."
    ],
    "html": "$$ \\Delta t = \\gamma\\,\\Delta t_0 = \\frac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} . $$\n<p>$\\Delta t_0$ ist die Eigenzeit zwischen zwei Ereignissen am Ort der Uhr, $\\Delta t$ die Zeit zwischen denselben Ereignissen\nim System, in dem die Uhr sich bewegt. Wegen $\\gamma \\ge 1$ ist $\\Delta t \\ge \\Delta t_0$: Die bewegte Uhr geht nach.</p>",
    "name": "Zeitdilatation",
    "tab": "vertiefung",
    "titel": "Zeitdilatation"
   },
   {
    "abschnitt": "Längenkontraktion",
    "art": "",
    "aus_text": false,
    "formeln": [
     "l = \\frac{l_0}{\\gamma} = l_0\\,\\sqrt{1 - v^2/c^2} ."
    ],
    "html": "$$ l = \\frac{l_0}{\\gamma} = l_0\\,\\sqrt{1 - v^2/c^2} . $$\n<p>Ein bewegter Körper ist in Bewegungsrichtung um den Faktor $\\gamma$ verkürzt. Quer zur Bewegung bleibt er gleich ($y' = y$, $z' = z$).</p>",
    "name": "Längenkontraktion",
    "tab": "vertiefung",
    "titel": "Längenkontraktion"
   },
   {
    "abschnitt": "Experimente",
    "art": "",
    "aus_text": true,
    "formeln": [
     "\\Delta t = \\gamma\\,\\Delta t_0",
     "l = l_0/\\gamma",
     "\\mathrm{d}\\tau = \\mathrm{d}t/\\gamma"
    ],
    "html": "<p>Zeitdilatation $\\Delta t = \\gamma\\,\\Delta t_0$ und Längenkontraktion $l = l_0/\\gamma$ folgen beide aus der Lorentz-Transformation\nund sind gegenseitig. Sie beruhen darauf, dass Gleichzeitigkeit vom System abhängt. Die Eigenzeit $\\mathrm{d}\\tau = \\mathrm{d}t/\\gamma$ ist\ninvariant; auf der geraden Weltlinie zwischen zwei Ereignissen ist sie am größten, daher das Zwillingsparadoxon.</p>",
    "name": "Experimente",
    "tab": "vertiefung",
    "titel": "Merke"
   }
  ],
  "symbole": {
   "G": "Gravitationskonstante",
   "L": "Abstand der Spiegel der Lichtuhr",
   "M": "Masse der Erde",
   "N": "Zahl der noch nicht zerfallenen Teilchen",
   "N_0": "Zahl der Teilchen am Anfang",
   "T": "Reisedauer auf der Erde",
   "c": "Lichtgeschwindigkeit im Vakuum",
   "d": "Entfernung des Reiseziels",
   "e": "Eulersche Zahl",
   "h": "Höhe bzw. Flugstrecke",
   "l": "Länge des bewegten Stabs, im Laborsystem gemessen",
   "l_0": "Eigenlänge, die Länge im Ruhesystem des Stabs",
   "r": "Radius des Speicherrings",
   "s": "Intervall, s² = c²t² − x² − y² − z²",
   "t": "Zeit (ohne Strich im Laborsystem Σ, mit Strich im bewegten System Σ′)",
   "t_0": "Eigenzeitintervall auf der bewegten Uhr",
   "t_1": "Zeit des ersten Ereignisses",
   "t_2": "Zeit des zweiten Ereignisses",
   "t′_1": "Zeit des ersten Ereignisses im bewegten System Σ′",
   "t′_2": "Zeit des zweiten Ereignisses im bewegten System Σ′",
   "v": "Geschwindigkeit der Uhr bzw. des Stabs relativ zum Laborsystem",
   "x": "Ort in Bewegungsrichtung (ohne Strich im Laborsystem Σ, mit Strich im bewegten System Σ′)",
   "x_1": "Ort des ersten Ereignisses",
   "x_2": "Ort des zweiten Ereignisses",
   "x′_1": "Ort des ersten Ereignisses im bewegten System Σ′",
   "x′_2": "Ort des zweiten Ereignisses im bewegten System Σ′",
   "y": "Ortskoordinate quer zur Bewegung",
   "y′": "Ortskoordinate quer zur Bewegung, im bewegten System Σ′",
   "z": "Ortskoordinate quer zur Bewegung",
   "z′": "Ortskoordinate quer zur Bewegung, im bewegten System Σ′",
   "β": "Geschwindigkeit in Einheiten von c, β = v/c",
   "γ": "Lorentzfaktor 1/√(1 − β²)",
   "μ": "Vorsilbe Mikro, ein Millionstel (µs = Mikrosekunde)",
   "τ": "Eigenzeit, die Zeit auf einer mitbewegten Uhr"
  }
 }
};
