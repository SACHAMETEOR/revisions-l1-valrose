/* ==========================================================================
   SPUM100 — Cours détaillé fidèle à S. Nivoche & S. Rigot (Chapitres 5 à 8)
   PRIORITÉ TERMINAL : focus complet sur Ch. 6, 7 et 8 + schémas SVG adaptatifs
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[5] = {
    intro: String.raw`Transition directe entre le socle du partiel et les études complètes du CT, ce chapitre relie la dérivabilité locale (taux d'accroissement, tangente) aux théorèmes globaux (Rolle, TAF, IAF) qui fondent l'étude des variations par le signe de $f'$.`,
    sections: [
      {
        title: String.raw`1. Dérivabilité en un point, tangente et contre-exemples`,
        paragraphs: [
          String.raw`Toute fonction dérivable en $x_0$ est **continue en $x_0$**. La réciproque est **fausse** : le cours donne deux contre-exemples fondamentaux en $0$ : $f(x) = |x|$ (limites du taux $+1$ à droite et $-1$ à gauche) et $g(x) = \sqrt{x}$ sur $[0, +\infty[$ (taux $\frac{1}{\sqrt{x}} \to +\infty$, demi-tangente verticale).`,
          String.raw`L'équation de la tangente au graphe en $M_{x_0} = (x_0, f(x_0))$ est $y = f'(x_0)(x - x_0) + f(x_0)$.`
        ]
      },
      {
        title: String.raw`2. Opérations sur les dérivées & composées`,
        paragraphs: [
          String.raw`Sur des intervalles adaptés : $(\alpha f + \beta g)' = \alpha f' + \beta g'$, $(fg)' = f'g + fg'$, $(1/f)' = -f'/f^2$ (si $f \neq 0$), $(g/f)' = (g'f - gf')/f^2$ (si $f \neq 0$), et $(g \circ f)' = (g' \circ f) f'$. Toute fonction rationnelle est dérivable sur son domaine de définition.`
        ]
      },
      {
        title: String.raw`3. Rolle, TAF, IAF et conséquences sur un INTERVALLE`,
        paragraphs: [
          String.raw`Rolle et le TAF s'appliquent à une fonction **continue sur $[a, b]$** et **dérivable sur $]a, b[$**. Le TAF fournit $c \in ]a, b[$ tel que $f(b) - f(a) = f'(c)(b - a)$ ; géométriquement, il existe un point où la tangente est **parallèle à la corde** reliant $(a, f(a))$ et $(b, f(b))$.`,
          String.raw`Sur un **intervalle** $I$ : $f$ constante $\iff f' = 0$ ; $f$ croissante $\iff f' \ge 0$ ; $f' > 0 \implies f$ strictement croissante (attention : la réciproque stricte est **fausse**, ex. $f(x) = x^3$ a $f'(0) = 0$ tout en étant strictement croissante sur $\mathbb{R}$ !).`
        ]
      }
    ],
    diagram: {
      title: "Théorème de Rolle et Théorème des Accroissements Finis (TAF)",
      caption: String.raw`Rolle est le cas particulier du TAF où $f(a) = f(b)$ : la corde est horizontale, donc la tangente en $c \in ]a, b[$ l'est aussi ($f'(c) = 0$).`,
      svg: `<svg viewBox="0 0 600 185" role="img" aria-label="Théorème de Rolle et TAF">
  <g>
    <rect x="10" y="10" width="275" height="165" rx="9" fill="var(--surface-2)" stroke="var(--border)"/>
    <text x="147" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-text)">Rolle : f(a) = f(b)</text>
    <line x1="48" y1="126" x2="246" y2="126" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3"/>
    <path d="M 48 126 Q 147 22 246 126" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="100" y1="74" x2="194" y2="74" stroke="var(--ok)" stroke-width="2.2"/>
    <circle cx="147" cy="74" r="4" fill="var(--ok)"/>
    <line x1="147" y1="74" x2="147" y2="152" stroke="var(--ok)" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="48" y="144" text-anchor="middle" font-size="11" fill="var(--text)">a</text>
    <text x="147" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">c (f'(c)=0)</text>
    <text x="246" y="144" text-anchor="middle" font-size="11" fill="var(--text)">b</text>
  </g>
  <g transform="translate(305,0)">
    <rect x="10" y="10" width="275" height="165" rx="9" fill="var(--surface-2)" stroke="var(--border)"/>
    <text x="147" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--thm-text)">TAF : pente (f(b)-f(a))/(b-a)</text>
    <line x1="48" y1="138" x2="246" y2="66" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4,3"/>
    <path d="M 48 138 Q 125 38 246 66" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="90" y1="90" x2="205" y2="48" stroke="var(--ok)" stroke-width="2.2"/>
    <circle cx="144" cy="70" r="4" fill="var(--ok)"/>
    <line x1="144" y1="70" x2="144" y2="152" stroke="var(--ok)" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="48" y="154" text-anchor="middle" font-size="11" fill="var(--text)">a</text>
    <text x="144" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok-text)">c (tangente ∥ corde)</text>
    <text x="246" y="84" text-anchor="middle" font-size="11" fill="var(--text)">b</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[6] = {
    intro: String.raw`**Chapitre post-partiel (incontournable au CT — 5 points quasi garantis !).** Il synthétise tout le cours en un plan en 7 étapes menant au tableau de variations, aux asymptotes (verticales, horizontales, obliques) et au tracé d'allure du graphe.`,
    sections: [
      {
        title: "1. Plan systématique en 7 étapes (à suivre dans l'ordre)",
        bullets: [
          String.raw`**(1) Domaine $D_f$** — écrire clairement les conditions d'existence et conclure en intervalles disjoints.`,
          String.raw`**(2) Symétries / périodicité** — parité, imparité, périodicité pour réduire le domaine d'étude.`,
          String.raw`**(3) Domaine de dérivabilité $D_{f'}$** — ouvrir les crochets si une racine s'annule ou si $\arccos/\arcsin$ atteint $\pm 1$.`,
          String.raw`**(4) Calcul et signe de $f'(x)$** — factoriser au maximum (discriminant pour trinôme, mise au même dénominateur, signe des facteurs $> 0$ comme $e^x$ ou $x^2$).`,
          String.raw`**(5) Limites aux bornes & tableau de variations** — double barre aux valeurs interdites, valeurs exactes aux extrema.`,
          String.raw`**(6) Branches infinies & asymptotes** — AV, AH, AO et position relative.`,
          String.raw`**(7) Tracé du graphe** — repère orthonormé, asymptotes en pointillés, tangentes horizontales aux extrema, points remarquables.`
        ]
      },
      {
        title: String.raw`2. Recherche d'asymptote oblique $y = ax + b$ et position relative`,
        paragraphs: [
          String.raw`La droite $y = ax + b$ est asymptote en $+\infty$ (resp. $-\infty$) si $\lim_{x \to +\infty} (f(x) - (ax + b)) = 0$. Le cours (Rigot pp. 43–44 / Nivoche p. 14) donne la méthode équivalente en deux étapes : calculer d'abord **$a = \lim_{x \to \pm\infty} \frac{f(x)}{x}$**, puis **$b = \lim_{x \to \pm\infty} (f(x) - ax)$**.`,
          String.raw`Pour la **position relative** du graphe par rapport à son asymptote, on étudie le signe de $d(x) = f(x) - (ax + b)$ : si $d(x) > 0$, la courbe est **au-dessus** ; si $d(x) < 0$, elle est **en dessous**.`
        ],
        callout: {
          type: "info",
          title: "Périmètre exact du CT SPUM100 (ce qui n'est PAS au programme)",
          body: String.raw`Les polycopiés de Nivoche et Rigot ne traitent **ni la convexité / dérivée seconde / points d'inflexion, ni les branches paraboliques, ni les développements limités**. Concentre-toi sur le plan en 7 étapes, les asymptotes verticales/horizontales/obliques et les positions relatives.`
        }
      },
      {
        title: String.raw`3. Astuce d'examen : montrer une inégalité ou compter les solutions`,
        paragraphs: [
          String.raw`Pour montrer $\forall x > -1,\; \ln(1+x) \le x$ (TD 6 Ex. 2), on pose $g(x) = x - \ln(1+x)$, on étudie son signe de dérivée et on montre que son minimum vaut $g(0) = 0$.`,
          String.raw`Pour compter le nombre exact de solutions de $f(x) = k$ (Session 2 2025-26 Ex. 4 : $\frac{\ln x}{x} = \frac{1}{4}$), on combine le **tableau de variations** (limites + valeur de l'extremum comparée à $k$) avec le **théorème de la bijection** sur chaque intervalle de monotonie stricte !`
        ]
      }
    ],
    diagram: {
      title: String.raw`Exemple du cours : $f(x) = \dfrac{x^2 + 2}{2x + 1}$ (AV $x = -\frac{1}{2}$ et AO $y = \frac{1}{2}x - \frac{1}{4}$)`,
      caption: String.raw`Pour $x > -\frac{1}{2}$, $f(x) - (\frac{1}{2}x - \frac{1}{4}) = \frac{9}{4(2x+1)} > 0$ : la courbe est au-dessus de son asymptote oblique.`,
      svg: `<svg viewBox="0 0 580 230" role="img" aria-label="Asymptotes verticale et oblique">
  <defs><clipPath id="ch6-clip"><rect x="14" y="14" width="552" height="202" rx="8"/></clipPath></defs>
  <rect x="8" y="8" width="564" height="214" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
  <g clip-path="url(#ch6-clip)">
    <!-- Axes (orig x=260, y=125, scale 28px/u) -->
    <line x1="20" y1="125" x2="560" y2="125" stroke="var(--text-soft)" stroke-width="1.2"/>
    <line x1="260" y1="216" x2="260" y2="14" stroke="var(--text-soft)" stroke-width="1.2"/>
    <!-- AV x = -0.5 -> 246 -->
    <line x1="246" y1="14" x2="246" y2="216" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="5,4"/>
    <!-- AO y = 0.5x - 0.25 exacte -->
    <line x1="41.6" y1="241.2" x2="523.2" y2="0.4" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="6,4"/>
    <!-- Branche droite exacte (x > -0.5, strictement au-dessus de AO) -->
    <path d="M 254.4 29.8 L 258.6 62.7 L 262.8 78.1 L 267.0 86.5 L 271.2 91.4 L 275.4 94.3 L 279.6 96.0 L 283.8 96.8 L 288.0 97.0 L 292.2 96.8 L 296.4 96.3 L 300.6 95.5 L 304.8 94.6 L 309.0 93.5 L 313.2 92.3 L 317.4 90.9 L 321.6 89.5 L 325.8 88.0 L 330.0 86.5 L 334.2 84.9 L 338.4 83.3 L 342.6 81.6 L 346.8 79.9 L 351.0 78.1 L 355.2 76.3 L 359.4 74.5 L 363.6 72.7 L 367.8 70.9 L 372.0 69.0 L 376.2 67.1 L 380.4 65.2 L 384.6 63.3 L 388.8 61.4 L 393.0 59.5 L 397.2 57.6 L 401.4 55.6 L 405.6 53.7 L 409.8 51.7 L 414.0 49.7 L 418.2 47.8 L 422.4 45.8 L 426.6 43.8 L 430.8 41.8 L 435.0 39.8 L 439.2 37.8 L 443.4 35.8 L 447.6 33.8 L 451.8 31.8 L 456.0 29.8 L 460.2 27.8 L 464.4 25.8 L 468.6 23.7 L 472.8 21.7 L 477.0 19.7 L 481.2 17.6 L 485.4 15.6 L 489.6 13.6 L 493.8 11.5" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <!-- Branche gauche exacte (x < -0.5, strictement en dessous de AO) -->
    <path d="M 83.6 225.6 L 87.8 223.7 L 92.0 221.7 L 96.2 219.8 L 100.4 217.9 L 104.6 215.9 L 108.8 214.0 L 113.0 212.1 L 117.2 210.2 L 121.4 208.4 L 125.6 206.5 L 129.8 204.7 L 134.0 202.9 L 138.2 201.1 L 142.4 199.3 L 146.6 197.6 L 150.8 195.9 L 155.0 194.2 L 159.2 192.6 L 163.4 191.0 L 167.6 189.4 L 171.8 188.0 L 176.0 186.6 L 180.2 185.3 L 184.4 184.1 L 188.6 183.1 L 192.8 182.2 L 197.0 181.5 L 201.2 181.1 L 205.4 181.0 L 209.6 181.4 L 213.8 182.5 L 218.0 184.5 L 222.2 188.0 L 226.4 193.8 L 230.6 204.0 L 234.8 223.4" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  </g>
  <text x="238" y="34" text-anchor="end" font-size="11" font-weight="700" fill="var(--err-text)">AV : x = -1/2</text>
  <text x="415" y="76" font-size="11" font-weight="700" fill="var(--warn-text)">AO : y = x/2 - 1/4</text>
  <text x="284" y="54" font-size="11" fill="var(--accent-text)" font-weight="700">Courbe C_f</text>
  <text x="372" y="106" font-size="10.5" fill="var(--ok-text)">f(x) − (ax+b) &gt; 0 (au-dessus)</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[7] = {
    intro: String.raw`**Chapitre post-partiel (incontournable au CT !).** Maîtriser les définitions d'injectivité/surjectivité/bijectivité, la démonstration rigoureuse d'une bijection, le calcul de $f^{-1}$ et de $(f^{-1})'$, ainsi que les fonctions $\arcsin$, $\arccos$ et $\arctan$.`,
    sections: [
      {
        title: "1. Injectivité, surjectivité, bijectivité et réciproque",
        paragraphs: [
          String.raw`Une application $f : E \to F$ est **injective** si $f(x_1)=f(x_2) \implies x_1=x_2$ (toute droite horizontale $y=b$ coupe le graphe en au plus un point). Elle est **surjective** si $f(E) = F$ (au moins un point). Elle est **bijective** si elle est à la fois injective et surjective (exactement un point).`,
          String.raw`Théorème de Rigot (p. 12) : **toute application strictement monotone est injective**. Si $f : E \to F$ est bijective, sa réciproque $f^{-1} : F \to E$ vérifie $f^{-1} \circ f = \mathrm{Id}_E$ et $f \circ f^{-1} = \mathrm{Id}_F$, et les graphes de $f$ et $f^{-1}$ sont symétriques par rapport à la droite $y = x$.`
        ]
      },
      {
        title: "2. Les deux méthodes pour calculer la dérivée de $f^{-1}$",
        paragraphs: [
          String.raw`**Cas A — Expression explicite connue :** si tu as exprimé $f^{-1}(x)$ à l'aide de $\ln, \exp, \arccos, \arcsin, \arctan$, justifie le domaine de dérivabilité par composition (en vérifiant que l'argument de $\arccos/\arcsin$ reste dans l'ouvert $]-1, 1[$ !) et dérive avec la formule de composée.`,
          String.raw`**Cas B — Théorème de dérivation de la réciproque :** si $f : I \to \mathbb{R}$ est strictement monotone, dérivable sur $I$ et telle que **$f'(t) \neq 0$ pour tout $t \in I$**, alors $f^{-1}$ est dérivable sur $f(I)$ et $(f^{-1})'(x) = \dfrac{1}{f'(f^{-1}(x))}$.`
        ]
      },
      {
        title: String.raw`3. Identités indispensables sur $\arcsin$, $\arccos$, $\arctan$`,
        bullets: [
          String.raw`$\cos(\arccos x) = x$, $\sin(\arcsin x) = x$ pour tout $x \in [-1, 1]$, et $\tan(\arctan x) = x$ pour tout $x \in \mathbb{R}$.`,
          String.raw`$\sin(\arccos x) = \sqrt{1 - x^2}$ et $\cos(\arcsin x) = \sqrt{1 - x^2}$ pour tout $x \in [-1, 1]$ (toujours **positif** car $\sin \ge 0$ sur $[0, \pi]$ et $\cos \ge 0$ sur $[-\pi/2, \pi/2]$ !).`,
          String.raw`$\arccos$ est impaire ? **NON !** $\arccos(-x) = \pi - \arccos(x)$. En revanche $\arcsin$ et $\arctan$ sont **impaires**.`,
          String.raw`Piège TD 7 Ex. 3 : $\arccos(\cos x)$ vaut $x$ sur $[0, \pi]$, mais $-x$ sur $[-\pi, 0]$ et $2\pi - x$ sur $[\pi, 2\pi]$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Allure des 3 fonctions réciproques : $\arcsin$, $\arccos$ et $\arctan$`,
      caption: String.raw`Remarque les tangentes verticales en $\pm 1$ pour $\arcsin/\arccos$ (non dérivables aux bornes) et les asymptotes horizontales $\pm \frac{\pi}{2}$ pour $\arctan$.`,
      svg: `<svg viewBox="0 0 640 175" role="img" aria-label="Graphes arcsin arccos arctan">
  <g>
    <rect x="8" y="8" width="196" height="158" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="26" y1="84" x2="186" y2="84" stroke="var(--text-soft)" stroke-width="1.1"/>
    <line x1="106" y1="22" x2="106" y2="144" stroke="var(--text-soft)" stroke-width="1.1"/>
    <path d="M 60 128 C 60 100, 92 92, 106 84 C 120 76, 152 68, 152 40" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    <circle cx="60" cy="128" r="3" fill="var(--accent)"/><circle cx="152" cy="40" r="3" fill="var(--accent)"/>
    <text x="58" y="142" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">-1</text>
    <text x="152" y="100" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
    <text x="100" y="39" text-anchor="end" font-size="9.5" fill="var(--text-muted)">π/2</text>
    <text x="106" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">arcsin : [-1,1]→[-π/2,π/2]</text>
  </g>
  <g transform="translate(214,0)">
    <rect x="8" y="8" width="196" height="158" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="26" y1="126" x2="186" y2="126" stroke="var(--text-soft)" stroke-width="1.1"/>
    <line x1="106" y1="22" x2="106" y2="142" stroke="var(--text-soft)" stroke-width="1.1"/>
    <path d="M 60 36 C 60 66, 92 72, 106 81 C 120 90, 152 96, 152 126" fill="none" stroke="var(--ok)" stroke-width="2.4"/>
    <circle cx="60" cy="36" r="3" fill="var(--ok)"/><circle cx="152" cy="126" r="3" fill="var(--ok)"/>
    <text x="60" y="139" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">-1</text>
    <text x="152" y="139" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
    <text x="100" y="35" text-anchor="end" font-size="9.5" fill="var(--text-muted)">π</text>
    <text x="106" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">arccos : [-1,1]→[0,π]</text>
  </g>
  <g transform="translate(428,0)">
    <rect x="8" y="8" width="196" height="158" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="22" y1="84" x2="190" y2="84" stroke="var(--text-soft)" stroke-width="1.1"/>
    <line x1="106" y1="20" x2="106" y2="144" stroke="var(--text-soft)" stroke-width="1.1"/>
    <line x1="22" y1="40" x2="190" y2="40" stroke="var(--warn)" stroke-width="1.1" stroke-dasharray="4,3"/>
    <line x1="22" y1="128" x2="190" y2="128" stroke="var(--warn)" stroke-width="1.1" stroke-dasharray="4,3"/>
    <path d="M 24 121 C 72 117, 90 100, 106 84 C 122 68, 140 51, 188 47" fill="none" stroke="var(--thm)" stroke-width="2.4"/>
    <text x="98" y="35" text-anchor="end" font-size="9.5" fill="var(--warn-text)">π/2</text>
    <text x="98" y="139" text-anchor="end" font-size="9.5" fill="var(--warn-text)">-π/2</text>
    <text x="106" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">arctan : ℝ→]-π/2,π/2[</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[8] = {
    intro: String.raw`**Chapitre post-partiel (incontournable au CT — 5 points d'intégrales !).** Le cours SPUM100 définit l'intégrale par l'aire algébrique (sans sommes de Riemann ni intégrales généralisées) puis se concentre sur les primitives, le théorème fondamental, l'**IPP** et le **changement de variable**.`,
    sections: [
      {
        title: "1. Aire algébrique, propriétés et théorème fondamental",
        paragraphs: [
          String.raw`Pour $f$ continue sur $[a, b]$ ($a \le b$), on décompose $f = f^+ - f^-$ avec $f^+(x) = \max\{f(x), 0\}$ et $f^-(x) = \max\{-f(x), 0\}$ : $\int_a^b f$ est l'aire « au-dessus » de l'axe des abscisses moins l'aire « en dessous ».`,
          String.raw`Le théorème fondamental affirme que si $f$ est continue sur l'intervalle $I$ et $a \in I$, la fonction $F(x) = \int_a^x f(t)\,dt$ est **l'unique primitive de $f$ sur $I$ qui s'annule en $a$**. On calcule alors toute intégrale par $\int_a^b f(t)\,dt = [F(t)]_a^b = F(b) - F(a)$.`
        ]
      },
      {
        title: "2. Réflexes d'IPP (règle ALPES) et changement de variable",
        paragraphs: [
          String.raw`Pour une IPP $\int_a^b u(t)v'(t)\,dt = [u(t)v(t)]_a^b - \int_a^b u'(t)v(t)\,dt$, on choisit en priorité pour fonction **$u$ à dériver** : **$\arctan / \arcsin / \arccos$**, puis **$\ln$**, puis **Polynôme**, puis **$\exp$ / $\sin$ / $\cos$** (et on vérifie la **classe $\mathcal{C}^1$** de $u$ et $v$ !).`,
          String.raw`Pour un changement de variable $t = \varphi(x)$ (avec $\varphi$ de classe $\mathcal{C}^1$ et $f$ continue), **repère un motif $f(\varphi(x))\varphi'(x)$** (ex. $x^3\ln(1+x^2)$ contient $2x$ dérivée de $1+x^2$), remplace $dx$ via $dt = \varphi'(x)\,dx$, et **transforme immédiatement les bornes** ($a \mapsto \varphi(a)$ et $b \mapsto \varphi(b)$).`
        ],
        callout: {
          type: "info",
          title: "Périmètre exact du Ch. 8 (SPUM100)",
          body: String.raw`**Non traités :** sommes de Riemann, intégrales généralisées, théorie générale de décomposition en éléments simples. En revanche, les décompositions **guidées** simples ($P(x) + \frac{c}{(x+1)^2}$, $\frac{A}{x-a} + \frac{B}{x-b}$, forme canonique menant à $\arctan$) sont bien travaillées en TD 8 et en examen !`
        }
      }
    ],
    diagram: {
      title: String.raw`Interprétation géométrique : $\int_a^b f(x)\,dx = \int_a^b f^+(x)\,dx - \int_a^b f^-(x)\,dx$`,
      caption: String.raw`L'aire située sous l'axe des abscisses compte négativement dans l'intégrale (pour $a \le b$).`,
      svg: `<svg viewBox="0 0 560 195" role="img" aria-label="Intégrale aire signée">
  <rect x="8" y="8" width="544" height="179" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
  <line x1="40" y1="102" x2="520" y2="102" stroke="var(--text-soft)" stroke-width="1.4"/>
  <!-- Aire positive -->
  <path d="M 90 102 C 130 22, 230 22, 290 102 Z" fill="var(--ok-bg)" stroke="none"/>
  <!-- Aire négative -->
  <path d="M 290 102 C 340 168, 415 168, 460 102 Z" fill="var(--err-bg)" stroke="none"/>
  <!-- Courbe -->
  <path d="M 90 102 C 130 22, 230 22, 290 102 C 340 168, 415 168, 460 102" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
  <line x1="90" y1="102" x2="90" y2="122" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="460" y1="102" x2="460" y2="122" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="90" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">a</text>
  <text x="460" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">b</text>
  <text x="190" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">+ Aire (f⁺)</text>
  <text x="374" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--err-text)">− Aire (f⁻)</text>
  <text x="280" y="172" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">Si f est impaire sur [-a, a], alors ∫₋ₐᵃ f(x) dx = 0</text>
</svg>`
    }
  };
})();
