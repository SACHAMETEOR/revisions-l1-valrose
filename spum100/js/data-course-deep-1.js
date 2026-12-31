/* ==========================================================================
   SPUM100 — Cours détaillé fidèle à S. Nivoche & S. Rigot (Chapitres 1 à 4)
   Explications approfondies, nuances entre les deux cours et schémas SVG adaptatifs
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[1] = {
    intro: String.raw`Ce premier chapitre fixe la grammaire rigoureuse de toute l'année : ensembles usuels ($\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$), inclusion large $\subset$, opérations ensemblistes, quantificateurs et manipulation sûre de $f(A)$, $f^{-1}(B)$ et $g \circ f$. C'est sur ces bases que portent presque toutes les pénalités de rédaction du partiel et du CT.`,
    sections: [
      {
        title: "1. Ensembles, inclusion et opérations ensemblistes",
        paragraphs: [
          String.raw`Un **ensemble** est une collection d'objets appelés éléments. On note $a \in A$ lorsque $a$ appartient à $A$, et $a \notin A$ sinon. L'ensemble vide $\emptyset$ est inclus dans tout ensemble.`,
          String.raw`Soient $A$ et $B$ deux ensembles. On dit que $A$ est inclus dans $B$, et l'on note **$A \subset B$** (inclusion large dans le cours SPUM100), si tout élément de $A$ appartient à $B$. Pour démontrer une égalité $A = B$, on utilise soit la **double inclusion** ($A \subset B$ et $B \subset A$), soit une chaîne d'équivalences.`
        ],
        bullets: [
          String.raw`**Intersection :** $A \cap B = \{x \in E \mid x \in A \text{ et } x \in B\}$ (ensembles *disjoints* si $A \cap B = \emptyset$).`,
          String.raw`**Réunion :** $A \cup B = \{x \in E \mid x \in A \text{ ou } x \in B\}$ (« ou » **inclusif** : l'un, l'autre ou les deux).`,
          String.raw`**Complémentaire :** $E \setminus A$ ou $\complement_E A = \{x \in E \mid x \notin A\}$.`,
          String.raw`**Notations françaises d'intervalles :** $\mathbb{R}^+ = [0, +\infty[$, $\mathbb{R}^- = ]-\infty, 0]$, $\mathbb{R}^* = \mathbb{R} \setminus \{0\}$.`
        ]
      },
      {
        title: "2. Logique, quantificateurs et règles de rédaction (Nivoche / Rigot)",
        paragraphs: [
          String.raw`Les deux quantificateurs sont $\forall$ (« pour tout ») et $\exists$ (« il existe »). L'ordre des quantificateurs est **crucial** : $\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; f(x) > f(y)$ (existence d'un minimum global strict) implique $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; f(x) > f(y)$ (absence de minimum local atteint ? non, absence de minimum tout court !), mais la réciproque est **fausse** (contre-exemple : $f(x) = x$).`,
          String.raw`Pour **nier** un énoncé quantifié, on échange $\forall \leftrightarrow \exists$ et on nie la propriété finale. La négation de $(P \implies Q)$ est **$(P \text{ et non } Q)$** (ce n'est pas une implication !).`
        ],
        callout: {
          type: "warn",
          title: "Rappel crucial de rédaction (Nivoche, Ch. 1 p. 37)",
          body: String.raw`Écrire « soit $f : X \to Y$ une application » ou « soit $f : X \to Y$ une fonction définie sur $X$ » impose **$D_f = X$**. Donc écrire « la fonction $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \sqrt{x}$ » est **incorrect** : il faut écrire « la fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ » (dont le domaine est $\mathbb{R}^+$), ou bien $f : \mathbb{R}^+ \to \mathbb{R}$.`
        }
      },
      {
        title: String.raw`3. Applications, $f(A)$, $f^{-1}(B)$ et composition`,
        paragraphs: [
          String.raw`Une application $f : X \to Y$ associe à chaque élément $x \in X$ un **unique** élément $f(x) \in Y$. L'image directe d'une partie $A \subset X$ est $f(A) = \{f(a) \mid a \in A\}$ (avec $\mathrm{Im}(f) = f(X)$), et l'image réciproque d'une partie $B \subset Y$ est $f^{-1}(B) = \{x \in X \mid f(x) \in B\}$.`,
          String.raw`Si $f : A \to A'$ et $g : B \to C$ vérifient $f(A) \subset B$, la composée $g \circ f : A \to C$ est définie par $(g \circ f)(a) = g(f(a))$ : on applique **d'abord $f$, puis $g$**.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Image directe $f(A)$ et image réciproque $f^{-1}(B)$`,
      caption: String.raw`L'image réciproque $f^{-1}(B)$ regroupe tous les éléments de $X$ dont l'image tombe dans $B$ : elle est définie même lorsque $f$ n'est pas bijective.`,
      svg: `<svg viewBox="0 0 620 190" role="img" aria-label="Schéma image directe et réciproque">
  <rect x="10" y="10" width="600" height="170" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <ellipse cx="145" cy="96" rx="88" ry="62" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
  <text x="145" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-text)">Départ X</text>
  <ellipse cx="145" cy="96" rx="46" ry="30" fill="var(--accent-bg)" stroke="var(--accent)" stroke-dasharray="4,3"/>
  <text x="145" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">A ⊂ X</text>

  <ellipse cx="475" cy="96" rx="88" ry="62" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/>
  <text x="475" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">Arrivée Y</text>
  <ellipse cx="475" cy="96" rx="52" ry="32" fill="var(--ok-bg)" stroke="var(--ok)" stroke-dasharray="4,3"/>
  <text x="475" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">B = f(A)</text>
  <text x="475" y="110" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">y = f(a)</text>

  <defs>
    <marker id="ar1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--accent)"/></marker>
    <marker id="ar2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--ok)"/></marker>
  </defs>
  <path d="M 195 78 Q 310 38 420 78" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#ar1)"/>
  <text x="310" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-text)">Image directe : f(A)</text>
  <path d="M 420 116 Q 310 156 195 116" fill="none" stroke="var(--ok)" stroke-width="2" marker-end="url(#ar2)"/>
  <text x="310" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok-text)">Image réciproque : f⁻¹(B) = {x ∈ X | f(x) ∈ B}</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[2] = {
    intro: String.raw`Ce chapitre étudie les propriétés qualitatives globales d'une fonction numérique **sans utiliser la dérivée** : sens de variation, symétries (parité/imparité), périodicité et bornitude. Ces outils servent à réduire le domaine d'étude (Ch. 6) et à démontrer des impossibilités (ex. une fonction périodique ne peut être injective).`,
    sections: [
      {
        title: "1. Monotonie sans dérivée (nuance Nivoche / Rigot)",
        paragraphs: [
          String.raw`Sur un intervalle $I$ (Nivoche) ou un sous-ensemble $I$ de $\mathbb{R}$ (Rigot), une fonction $f : I \to \mathbb{R}$ est **croissante** si elle préserve l'ordre ($x_1 \le x_2 \implies f(x_1) \le f(x_2)$), **strictement croissante** si $x_1 < x_2 \implies f(x_1) < f(x_2)$, et symétriquement pour décroissante.`,
          String.raw`Pour étudier la monotonie d'une composée $g \circ f$ : deux fonctions de même sens de variation donnent une composée **croissante** ; deux fonctions de sens contraires donnent une composée **décroissante** (règle des signes sur les flèches !).`
        ]
      },
      {
        title: "2. Parité, imparité et périodicité : réduction du domaine",
        paragraphs: [
          String.raw`Une fonction **paire** a un graphe symétrique par rapport à l'axe des ordonnées ($Oy$) ; une fonction **impaire** a un graphe symétrique par rapport à l'origine $O$ (et si $0 \in D_f$, alors obligatoirement $f(0) = 0$).`,
          String.raw`Si $f$ est $T$-périodique ($T > 0$), son graphe est invariant par translation de vecteur $T\vec{i}$. Si elle est à la fois $T$-périodique et paire/impaire, on peut restreindre son étude à $[0, T/2]$ (ex. $\ln(1 + \cos^2 x)$ au Partiel 2025-26, $\pi$-périodique et paire $\implies$ étude sur $[0, \pi/2]$ ou $[0, \pi]$).`
        ],
        callout: {
          type: "info",
          title: "Exemples Rigot — ni paire ni impaire",
          body: String.raw`$f(x) = \frac{2x-5}{x+1}$ n'est ni paire ni impaire car son domaine $\mathbb{R} \setminus \{-1\}$ n'est pas symétrique ($1 \in D_f$ mais $-1 \notin D_f$). Pour $g(x) = x^2 + x + 1$ ($D_g = \mathbb{R}$ symétrique), $g(0) = 1 \neq 0$ (pas impaire) et $g(1) = 3 \neq 1 = g(-1)$ (pas paire).`
        }
      },
      {
        title: "3. Fonctions majorées, minorées, bornées et extremums",
        paragraphs: [
          String.raw`Attention à la **position des quantificateurs** : « $f$ est majorée sur $I$ » s'écrit $\exists M \in \mathbb{R},\; \forall x \in I,\; f(x) \le M$ ($M$ ne dépend **pas** de $x$ !).`,
          String.raw`Un majorant $M$ n'est un **maximum** de $f$ sur $I$ que s'il est **atteint** en un point $x_0 \in I$ ($f(x_0) = M$). Lorsque le maximum ou le minimum existe, il est **unique** (mais peut être atteint en plusieurs points).`
        ]
      }
    ],
    diagram: {
      title: "Symétries graphiques : fonction paire, impaire et T-périodique",
      caption: String.raw`Vérifie toujours la symétrie de $D_f$ (ou $x \pm T \in D_f$) avant d'invoquer une symétrie ou une périodicité.`,
      svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Symétries paire impaire périodique">
  <g transform="translate(0,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="20" y1="126" x2="192" y2="126" stroke="var(--text-soft)" stroke-width="1.2"/>
    <line x1="106" y1="26" x2="106" y2="140" stroke="var(--text-soft)" stroke-width="1.2"/>
    <path d="M 38 40 Q 106 186 174 40" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    <text x="106" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Paire : symétrie / (Oy)</text>
  </g>
  <g transform="translate(214,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="20" y1="84" x2="192" y2="84" stroke="var(--text-soft)" stroke-width="1.2"/>
    <line x1="106" y1="26" x2="106" y2="140" stroke="var(--text-soft)" stroke-width="1.2"/>
    <path d="M 38 128 C 72 128, 86 84, 106 84 C 126 84, 140 40, 174 40" fill="none" stroke="var(--ok)" stroke-width="2.4"/>
    <circle cx="106" cy="84" r="3.5" fill="var(--warn)"/>
    <text x="106" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Impaire : symétrie / O</text>
  </g>
  <g transform="translate(428,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="20" y1="84" x2="192" y2="84" stroke="var(--text-soft)" stroke-width="1.2"/>
    <path d="M 24 84 Q 44 36 64 84 T 104 84 T 144 84 T 184 84" fill="none" stroke="var(--warn)" stroke-width="2.4"/>
    <line x1="64" y1="40" x2="144" y2="40" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3,3"/>
    <text x="104" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-text)">Période T</text>
    <text x="106" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">T-périodique : f(x+T)=f(x)</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[3] = {
    intro: String.raw`Ce chapitre recense les fonctions de référence (trigonométriques, polynômes, fractions rationnelles, $\ln$, $\exp$, puissances réelles $x^a$). Une maîtrise parfaite sans calculatrice des valeurs remarquables, domaines et propriétés algébriques est indispensable le jour du CT.`,
    sections: [
      {
        title: "1. Fonctions trigonométriques et fonction tangente",
        paragraphs: [
          String.raw`Sur le cercle unité orienté, $M_x = (\cos x, \sin x)$. On rappelle $\cos(-x) = \cos(x)$, $\sin(-x) = -\sin(x)$, $\cos(x+\pi) = -\cos(x)$, $\sin(x+\pi) = -\sin(x)$, $\cos(\frac{\pi}{2}-x) = \sin(x)$.`,
          String.raw`La fonction $\tan(x) = \frac{\sin x}{\cos x}$ est définie sur $\mathbb{R} \setminus \{\frac{\pi}{2} + k\pi \mid k \in \mathbb{Z}\}$, impaire, $\pi$-périodique, strictement croissante sur $]-\frac{\pi}{2}, \frac{\pi}{2}[$, avec asymptotes verticales $x = \frac{\pi}{2} + k\pi$.`
        ]
      },
      {
        title: "2. Polynômes et fonctions rationnelles",
        paragraphs: [
          String.raw`Pour deux polynômes $P$ et $Q$ non nuls, $\deg(PQ) = \deg(P) + \deg(Q)$ et $\deg(P \circ Q) = \deg(P)\deg(Q)$. Le degré du polynôme nul n'est pas défini.`,
          String.raw`Caractérisation des racines : $x_0$ est racine de $P$ si et seulement s'il existe un polynôme $Q$ tel que $P(x) = (x - x_0)Q(x)$. Cette factorisation sert en continu pour les études de signes et les simplifications de fractions.`
        ]
      },
      {
        title: String.raw`3. Logarithme $\ln$, exponentielle $\exp$ et puissances réelles $x^a$`,
        paragraphs: [
          String.raw`Le logarithme népérien $\ln : ]0, +\infty[ \to \mathbb{R}$ transforme les produits en sommes ($\ln(xy) = \ln x + \ln y$). L'exponentielle $\exp : \mathbb{R} \to ]0, +\infty[$ vérifie $\exp(x+y) = \exp(x)\exp(y)$ et $e = \exp(1)$.`,
          String.raw`Pour tout réel $x > 0$ et tout réel $a$, **$x^a = \exp(a\ln x)$**. Propriétés (Rigot) : $x^a y^a = (xy)^a$, $x^a x^b = x^{a+b}$, $(x^a)^b = x^{ab}$, $\ln(x^a) = a\ln(x)$, $1^a = 1$, $x^0 = 1$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Courbes de $\ln(x)$, $\exp(x)$ et symétrie par rapport à $y = x$`,
      caption: String.raw`$\ln$ et $\exp$ sont bijections réciproques l'une de l'autre : $\exp(0)=1 \leftrightarrow \ln(1)=0$.`,
      svg: `<svg viewBox="0 0 560 220" role="img" aria-label="Courbes exp et ln symétriques par rapport à y=x">
  <rect x="8" y="8" width="544" height="204" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
  <line x1="60" y1="130" x2="500" y2="130" stroke="var(--text-soft)" stroke-width="1.3"/>
  <line x1="250" y1="200" x2="250" y2="20" stroke="var(--text-soft)" stroke-width="1.3"/>
  <!-- y = x -->
  <line x1="180" y1="200" x2="360" y2="20" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="364" y="30" font-size="11.5" fill="var(--text-muted)">y = x</text>
  <!-- exp(x) : unit = 32px -->
  <path d="M 100 129.5 L 186 126 L 218 118 L 250 98 L 270 76 L 282 43 L 290 22" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <text x="296" y="34" font-size="12" font-weight="700" fill="var(--accent-text)">y = exp(x)</text>
  <!-- ln(x) -->
  <path d="M 254 198 L 260 174 L 282 130 L 314 108 L 378 86 L 470 67" fill="none" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="415" y="60" font-size="12" font-weight="700" fill="var(--ok-text)">y = ln(x)</text>
  <circle cx="250" cy="98" r="3.8" fill="var(--accent)"/>
  <text x="235" y="94" text-anchor="end" font-size="10.5" fill="var(--text)">(0, 1)</text>
  <circle cx="282" cy="130" r="3.8" fill="var(--ok)"/>
  <text x="288" y="145" font-size="10.5" fill="var(--text)">(1, 0)</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[4] = {
    intro: String.raw`Cœur de la première partie d'analyse, ce chapitre formalise rigoureusement la notion de limite ($\varepsilon, \delta$), la continuité et les grands théorèmes d'existence (TVI, bornes, limite monotone). En examen, chaque limite indéterminée doit être levée explicitement par factorisation, quantité conjuguée, encadrement ou croissances comparées.`,
    sections: [
      {
        title: "1. Définitions rigoureuses des limites (nuance Nivoche / Rigot)",
        paragraphs: [
          String.raw`En un réel $a$, $\lim_{x \to a} f(x) = \ell$ signifie : $\forall \varepsilon > 0,\; \exists \delta > 0,\; \forall x \in I \cap ]a-\delta, a+\delta[,\; f(x) \in ]\ell-\varepsilon, \ell+\varepsilon[$ (soit $|f(x)-\ell| < \varepsilon$). Lorsqu'elle existe, la limite est **unique**.`,
          String.raw`Pour les limites en $+\infty$, Nivoche note le seuil sur $x$ par $A > 0$ ($\forall \varepsilon > 0, \exists A > 0, \dots$), tandis que Rigot réserve $M > 0$ ($\forall \varepsilon > 0, \exists M > 0, \dots$). Les deux formulations sont strictement équivalentes : reste cohérent sur ta copie.`
        ]
      },
      {
        title: "2. Stratégie face aux formes indéterminées",
        bullets: [
          String.raw`**$\frac{\infty}{\infty}$ ou $\infty - \infty$ avec polynôme / $\exp$ / $\ln$ :** factoriser par le terme **dominant** (au numérateur et au dénominateur) puis conclure via les 4 croissances comparées.`,
          String.raw`**$\infty - \infty$ avec racines carrées :** si les degrés dominants diffèrent, factoriser par $x$ ; s'ils sont égaux (ex. $\sqrt{x^2+1} - \sqrt{x^2+2}$), multiplier par l'**expression conjuguée**.`,
          String.raw`**Présence de $\sin$ ou $\cos$ oscillant :** utiliser $-1 \le \sin(\dots), \cos(\dots) \le 1$, encadrer et conclure par comparaison ou **théorème des gendarmes**.`,
          String.raw`**Forme $0/0$ près d'un point $a$ :** penser aussi à reconnaître un **taux d'accroissement** (Ch. 5).`
        ]
      },
      {
        title: "3. Continuité sur un intervalle : TVI et bornes",
        paragraphs: [
          String.raw`Le **TVI** garantit l'existence d'au moins une solution à $f(x) = \ell$ sur $[a, b]$ dès que $f$ est continue sur $[a, b]$ et $\ell$ compris entre $f(a)$ et $f(b)$.`,
          String.raw`Le **théorème des bornes** (sur un **segment fermé borné $[a, b]$**) garantit que toute fonction continue est bornée et **atteint** son minimum et son maximum. Sur un ouvert $]a, b[$, c'est faux (ex. $1/x$ sur $]0, 1[$).`
        ]
      }
    ],
    diagram: {
      title: "Théorème des gendarmes : encadrement au voisinage de a",
      caption: String.raw`Même si $g$ oscille violemment (comme $x^2 \sin(1/x)\ln(x)$), elle est forcée de tendre vers $\ell$ si $f$ et $h$ convergent toutes deux vers $\ell$.`,
      svg: `<svg viewBox="0 0 580 190" role="img" aria-label="Théorème des gendarmes">
  <rect x="8" y="8" width="564" height="174" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
  <line x1="40" y1="95" x2="540" y2="95" stroke="var(--text-soft)" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="546" y="99" font-size="11.5" fill="var(--text-muted)">ℓ</text>
  <!-- h(x) supérieure -->
  <path d="M 50 28 Q 180 65 290 95 Q 400 65 530 28" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
  <text x="108" y="34" font-size="12" font-weight="700" fill="var(--accent-text)">h(x)</text>
  <!-- f(x) inférieure -->
  <path d="M 50 162 Q 180 125 290 95 Q 400 125 530 162" fill="none" stroke="var(--ok)" stroke-width="2.2"/>
  <text x="108" y="166" font-size="12" font-weight="700" fill="var(--ok-text)">f(x)</text>
  <!-- g(x) oscillante -->
  <path d="M 50 120 Q 85 45 120 125 Q 155 62 190 116 Q 225 74 260 104 L 290 95 L 320 86 Q 355 116 390 74 Q 425 128 460 65 Q 495 145 530 70" fill="none" stroke="var(--warn)" stroke-width="2.2"/>
  <text x="415" y="142" font-size="12" font-weight="700" fill="var(--warn-text)">f(x) ≤ g(x) ≤ h(x)</text>
  <line x1="290" y1="22" x2="290" y2="170" stroke="var(--err)" stroke-width="1.2" stroke-dasharray="3,3"/>
  <circle cx="290" cy="95" r="4.5" fill="var(--err)"/>
  <text x="290" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--err-text)">x = a</text>
</svg>`
    }
  };
})();
