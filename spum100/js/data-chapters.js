/* ==========================================================================
   SPUM100 — Fiches de cours synthétiques (Chapitres 1 à 8)
   Fidèles aux polycopiés de S. Nivoche, aux diapos de S. Rigot et aux TD 1–8
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});

  S.CHAPTERS = [
    {
      id: 1,
      num: "1",
      title: "Ensembles, applications et fonctions",
      shortTitle: "Ensembles & applications",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Langage ensembliste ($\subset, \cap, \cup, \complement$), quantificateurs et logique, distinction application / fonction, image directe $f(A)$, image réciproque $f^{-1}(B)$, composition $g \circ f$ et détermination rigoureuse du domaine de définition $D_f$.`,
      sources: [
        "Chapitre 1/Cours/CM_Ch1_Cours_Nivoche_18Sept.pdf",
        "Chapitre 1/Cours/CM_Ch1_Slides_Rigot.pdf",
        "Chapitre 1/Exercices/TD 1 - Ensembles, applications et fonctions.pdf"
      ],
      concepts: [
        {
          title: String.raw`Inclusion large $A \subset B$ et égalité $A = B$`,
          body: String.raw`On écrit $A \subset B$ (inclusion large, jamais $\subseteq$ dans le cours) lorsque tout élément de $A$ appartient à $B$. Pour montrer $A = B$, on procède par double inclusion ($A \subset B$ et $B \subset A$) ou par équivalence.`
        },
        {
          title: String.raw`Image directe $f(A)$ et image réciproque $f^{-1}(B)$`,
          body: String.raw`Pour $f : X \to Y$, $A \subset X$ et $B \subset Y$ : $f(A) = \{f(a) \mid a \in A\} = \{y \in Y \mid \exists a \in A,\; y = f(a)\}$, et $f^{-1}(B) = \{x \in X \mid f(x) \in B\}$.`
        },
        {
          title: String.raw`Composition $g \circ f$`,
          body: String.raw`Si $f : A \to A'$ et $g : B \to C$ vérifient $f(A) \subset B$, alors $g \circ f : A \to C$ est définie par $(g \circ f)(a) = g(f(a))$. Attention : $g \circ f$ et $f \circ g$ sont en général distinctes !`
        },
        {
          title: String.raw`Application vs fonction (rappel Nivoche)`,
          body: String.raw`Une application $f : X \to Y$ est définie sur **tout** $X$ ($D_f = X$). Une fonction de $\mathbb{R}$ dans $\mathbb{R}$ a pour domaine $D_f = \{x \in \mathbb{R} \mid f(x) \text{ est bien défini}\}$.`
        }
      ],
      table: {
        headers: ["Propriété ensembliste", "Statut", "Piège à éviter"],
        rows: [
          [String.raw`$f(A \cup B) = f(A) \cup f(B)$`, "Égalité vraie", String.raw`Valable pour toute application $f$.`],
          [String.raw`$f(A \cap B) \subset f(A) \cap f(B)$`, "Inclusion simple", String.raw`Égalité **fausse** en général (ex. $f(x)=x^2$, $A=[-1,0]$, $B=[0,1]$).`],
          [String.raw`$f^{-1}(C \cup D) = f^{-1}(C) \cup f^{-1}(D)$`, "Égalité vraie", String.raw`L'image réciproque respecte réunion, intersection et complémentaire.`],
          [String.raw`$f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$`, "Égalité vraie", String.raw`Contrairement à $f(A \cap B)$, ici c'est bien une égalité !`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — Inclusion et image réciproque",
        badge: "Rédaction 20/20",
        text: String.raw`Soient $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = -\frac{3x}{4} + 2$ et $B = ]-3, -2]$.
Pour tout réel $x$, on a :
$$x \in f^{-1}(B) \iff f(x) \in ]-3, -2] \iff -3 < -\frac{3x}{4} + 2 \le -2.$$
En retranchant $2$, puis en multipliant par $-\frac{4}{3} < 0$ (ce qui **inverse** le sens des inégalités) :
$$-5 < -\frac{3x}{4} \le -4 \iff \frac{16}{3} \le x < \frac{20}{3}.$$
On conclut que $f^{-1}(]-3, -2]) = \left[\frac{16}{3}, \frac{20}{3}\right[$.`
      },
      pitfalls: [
        String.raw`Ne jamais écrire « l'application $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \sqrt{x}$ » : écrire « la fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ » (son domaine est $\mathbb{R}^+$).`,
        String.raw`Toujours **inverser les inégalités** (et donc les crochets ouverts/fermés !) lorsqu'on multiplie par un nombre négatif dans un calcul de $f(A)$ ou $f^{-1}(B)$.`,
        String.raw`Ne jamais confondre la **notation** $f^{-1}(B)$ (image réciproque d'un ensemble, qui existe toujours) avec la bijection réciproque $f^{-1}$ (qui n'existe que si $f$ est bijective).`
      ]
    },
    {
      id: 2,
      num: "2",
      title: "Fonctions numériques d'une variable réelle",
      shortTitle: "Monotonie, parité, bornes",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Étude sans dérivée de la monotonie, propriétés de parité et d'imparité (avec vérification préalable du domaine symétrique), périodicité ($T > 0$), fonctions majorées, minorées, bornées, maximum et minimum.`,
      sources: [
        "Chapitre 2/Cours/CM_Ch2_Cours_Nivoche_25Sept.pdf",
        "Chapitre 2/Cours/CM_Ch2_Slides_Rigot.pdf",
        "Chapitre 2/Exercices/TD 2 - Fonctions numériques d'une variable réelle.pdf"
      ],
      concepts: [
        {
          title: String.raw`Monotonie (sur un intervalle $I$)`,
          body: String.raw`$f$ est croissante si pour tous $x_1, x_2 \in I$, $x_1 \le x_2 \implies f(x_1) \le f(x_2)$ ; strictement croissante si $x_1 < x_2 \implies f(x_1) < f(x_2)$. Définitions symétriques pour décroissante.`
        },
        {
          title: String.raw`Parité et imparité`,
          body: String.raw`Il faut **d'abord** que $D_f$ soit symétrique par rapport à $0$ (si $x \in D_f$, alors $-x \in D_f$). Ensuite $f$ est paire si $f(-x) = f(x)$, impaire si $f(-x) = -f(x)$ pour tout $x \in D_f$.`
        },
        {
          title: String.raw`Périodicité ($T$-périodique)`,
          body: String.raw`Il existe un réel $T \neq 0$ (souvent choisi $T > 0$) tel que pour tout $x \in D_f$, $x + T \in D_f$, $x - T \in D_f$ et $f(x + T) = f(x)$.`
        },
        {
          title: String.raw`Majorée / minorée / bornée / extremum`,
          body: String.raw`$f$ est bornée sur $I$ s'il existe $C \ge 0$ tel que $|f(x)| \le C$ pour tout $x \in I$. Un **maximum** est un majorant **atteint** en au moins un point de $I$ !`
        }
      ],
      table: {
        headers: ["Notion", "Définition exacte", "Contre-exemple classique"],
        rows: [
          ["Paire", String.raw`$D_f$ symétrique et $\forall x \in D_f,\; f(-x)=f(x)$`, String.raw`$\cos$, $x^2$ (symétrie axe $Oy$).`],
          ["Impaire", String.raw`$D_f$ symétrique et $\forall x \in D_f,\; f(-x)=-f(x)$`, String.raw`Si $0 \in D_f$, alors nécessairement $f(0) = 0$.`],
          ["Majorant vs Max", String.raw`Majorant : $f(x) \le M$ ; Max : majorant **atteint**`, String.raw`$x \mapsto 1/x$ sur $]0, +\infty[$ est minorée par $0$ sans minimum.`],
          ["Périodique + monotone", String.raw`Si $T > 0$ est période, $f(x+T)=f(x)$`, String.raw`Une fonction $T$-périodique strictement monotone sur $\mathbb{R}$ est **impossible**.`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — Monotonie sans dérivée",
        badge: "Rédaction 20/20",
        text: String.raw`Montrons que $f : x \mapsto x^2 - 36x + 1$ est strictement croissante sur $[18, +\infty[$.
On remarque la forme canonique : pour tout réel $x$, $f(x) = (x - 18)^2 - 323$.
Soient $x_1$ et $x_2$ deux réels appartenant à $[18, +\infty[$ tels que $x_1 < x_2$.
Alors $0 \le x_1 - 18 < x_2 - 18$. La fonction carré étant strictement croissante sur $[0, +\infty[$, il vient :
$$(x_1 - 18)^2 < (x_2 - 18)^2 \implies f(x_1) < f(x_2).$$
Ainsi, $f$ est strictement croissante sur $[18, +\infty[$.`
      },
      pitfalls: [
        String.raw`Ne jamais oublier de vérifier la **symétrie du domaine** avant de calculer $f(-x)$ (ex. $f(x) = \frac{2x-5}{x+1}$ n'est ni paire ni impaire car $-1 \notin D_f$ mais $1 \in D_f$).`,
        String.raw`Une fonction périodique sur $\mathbb{R}$ ne peut jamais être **injective** ni **strictement monotone** : si $T > 0$, alors $f(T) = f(0)$ avec $T \neq 0$.`,
        String.raw`Ne pas confondre « majorée par $M$ » (un majorant quelconque suffit) et « admet $M$ pour maximum » (il faut en plus exhiber $x_0 \in I$ tel que $f(x_0) = M$).`
      ]
    },
    {
      id: 3,
      num: "3",
      title: "Fonctions usuelles",
      shortTitle: "Trigo, poly, ln, exp, puissances",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Fonctions trigonométriques ($\cos, \sin, \tan$), fonctions polynomiales et rationnelles (degré, racines, factorisation), théorèmes-définitions de $\ln$ et $\exp$, et puissances réelles $x^a = \exp(a\ln x)$.`,
      sources: [
        "Chapitre 3/Cours/CM_Ch3_Cours_Nivoche_02Oct.pdf",
        "Chapitre 3/Cours/CM_Ch3_Slides_Rigot.pdf",
        "Chapitre 3/Exercices/TD 3 - Fonctions usuelles.pdf"
      ],
      concepts: [
        {
          title: String.raw`Trigonométrie : $\cos, \sin, \tan$`,
          body: String.raw`$\cos^2(x) + \sin^2(x) = 1$, bornées dans $[-1, 1]$, $2\pi$-périodiques. $\tan(x) = \frac{\sin x}{\cos x}$ définie sur $\mathbb{R} \setminus \{\frac{\pi}{2} + k\pi \mid k \in \mathbb{Z}\}$, impaire, $\pi$-périodique, $\tan'(x) = \frac{1}{\cos^2 x} = 1 + \tan^2 x$.`
        },
        {
          title: String.raw`Polynômes et fonctions rationnelles`,
          body: String.raw`$\deg(PQ) = \deg(P) + \deg(Q)$, $\deg(P + Q) \le \max\{\deg P, \deg Q\}$. $x_0$ est racine de $P \iff P(x_0) = 0 \iff P(x) = (x - x_0)Q(x)$.`
        },
        {
          title: String.raw`Logarithme $\ln$ et exponentielle $\exp$`,
          body: String.raw`$\ln : ]0, +\infty[ \to \mathbb{R}$ est l'unique primitive de $x \mapsto \frac{1}{x}$ nulle en $1$. $\exp : \mathbb{R} \to ]0, +\infty[$ est sa réciproque : $\ln(e^x) = x$ et $e^{\ln y} = y$ (pour $y > 0$).`
        },
        {
          title: String.raw`Puissances réelles ($x > 0$, $a \in \mathbb{R}$)`,
          body: String.raw`Définition officielle (question de cours fréquente !) : pour tout réel $x > 0$ et tout réel $a$, $x^a = \exp(a \ln x) = e^{a \ln x}$. De même, pour $a > 0$ et $x \in \mathbb{R}$, $a^x = e^{x \ln a}$.`
        }
      ],
      table: {
        headers: ["Angle $x$", "$0$", String.raw`$\pi/6$`, String.raw`$\pi/4$`, String.raw`$\pi/3$`, String.raw`$\pi/2$`],
        rows: [
          [String.raw`$\cos(x)$`, "$1$", String.raw`$\sqrt{3}/2$`, String.raw`$\sqrt{2}/2$`, String.raw`$1/2$`, "$0$"],
          [String.raw`$\sin(x)$`, "$0$", String.raw`$1/2$`, String.raw`$\sqrt{2}/2$`, String.raw`$\sqrt{3}/2$`, "$1$"],
          [String.raw`$\tan(x)$`, "$0$", String.raw`$1/\sqrt{3}$`, "$1$", String.raw`$\sqrt{3}$`, "non déf."]
        ]
      },
      proofSample: {
        title: "Question de cours — Définition de $2^x$ (Partiel 2025-26 Ex. 4)",
        badge: "Énoncé exact",
        text: String.raw`Pour tout réel $x$, le réel strictement positif $2^x$ est défini par :
$$2^x = \exp(x \ln(2)) = e^{x \ln 2}.$$
*Remarque :* comme $\ln(2) > 0$, on en déduit immédiatement que $x \mapsto 2^x$ est strictement croissante sur $\mathbb{R}$, dérivable sur $\mathbb{R}$ de dérivée $x \mapsto \ln(2)\, 2^x$, et que $\lim_{x \to -\infty} 2^x = 0$, $\lim_{x \to +\infty} 2^x = +\infty$.`
      },
      pitfalls: [
        String.raw`Toujours préciser le **domaine d'étude** avant de résoudre une équation logarithmique : $\ln(2x+1) + \ln(-x+1) = 0$ impose $2x+1 > 0$ ET $-x+1 > 0$, soit $x \in ]-\frac{1}{2}, 1[$.`,
        String.raw`Attention à $\ln(x^2) = 2\ln|x|$ (et non $2\ln(x)$ si $x$ peut être négatif !).`,
        String.raw`La puissance réelle $x^a$ n'est définie que pour **$x > 0$** (contrairement aux entiers $n \in \mathbb{N}$), et $a^x$ pour **$a > 0$**.`
      ]
    },
    {
      id: 4,
      num: "4",
      title: "Limites et continuité",
      shortTitle: "Limites, gendarmes, TVI",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Définitions $\varepsilon$/$\delta$ des limites, continuité ponctuelle (à droite et à gauche), opérations et formes indéterminées, domination, les 4 croissances comparées, théorème des gendarmes, limite monotone, TVI et théorème des bornes.`,
      sources: [
        "Chapitre 4/Cours/CM_Ch4_Cours_Nivoche_09Oct.pdf",
        "Chapitre 4/Cours/CM_Ch4_Slides_Rigot.pdf",
        "Chapitre 4/Exercices/TD 4 - Limites, continuité.pdf"
      ],
      concepts: [
        {
          title: String.raw`Limite finie en $a$ et continuité`,
          body: String.raw`$\lim_{x \to a} f(x) = \ell \iff \forall \varepsilon > 0,\; \exists \delta > 0,\; (x \in I \text{ et } |x-a| < \delta) \implies |f(x)-\ell| < \varepsilon$. $f$ est continue en $a \in I$ si $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$.`
        },
        {
          title: String.raw`Théorème des gendarmes`,
          body: String.raw`Si $f(x) \le g(x) \le h(x)$ au voisinage de $a$ et $\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = \ell$, alors $\lim_{x \to a} g(x) = \ell$. Corollaire : $|g(x) - \ell| \le h(x) \to 0 \implies g(x) \to \ell$.`
        },
        {
          title: String.raw`Théorème des valeurs intermédiaires (TVI)`,
          body: String.raw`Si $f : I \to \mathbb{R}$ est continue sur un intervalle $I$, pour tous $a < b$ dans $I$ et tout réel $\ell$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a, b]$ tel que $f(c) = \ell$.`
        },
        {
          title: String.raw`Théorème des bornes & limite monotone`,
          body: String.raw`Toute fonction continue sur un segment $[a, b]$ est **bornée et atteint ses bornes**. Toute fonction monotone sur $]a, b[$ admet des limites (finies ou infinies) à droite en $a$ et à gauche en $b$.`
        }
      ],
      table: {
        headers: ["Croissance comparée ($a > 0$)", "Point", "Résultat", "Astuce d'application"],
        rows: [
          [String.raw`$\dfrac{e^x}{x^a}$`, String.raw`$x \to +\infty$`, String.raw`$+\infty$`, String.raw`Factoriser par $e^x$ dès qu'une exponentielle apparaît.`],
          [String.raw`$|x|^a e^x$`, String.raw`$x \to -\infty$`, String.raw`$0$`, String.raw`Utiliser $|x|^a = (-x)^a$ pour les puissances non paires.`],
          [String.raw`$\dfrac{\ln(x)}{x^a}$`, String.raw`$x \to +\infty$`, String.raw`$0$`, String.raw`Pour $(\ln x)^3 / x^2$, réécrire $(\ln x / x^{2/3})^3$.`],
          [String.raw`$x^a \ln(x)$`, String.raw`$x \to 0^+$`, String.raw`$0$`, String.raw`Indispensable pour $\lim_{0^+} x\ln(x) = 0$.`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — Encadrement + gendarmes (CT 2025-26 Ex. 1)",
        badge: "Rédaction 20/20",
        text: String.raw`Soit $x$ un réel. Comme $-1 \le \sin(x) \le 1$ et $-1 \le \cos(e^x) \le 1$, on a :
$$2 \le 3 - \sin(x) \le 4 \qquad \text{et} \qquad 1 \le 2 + \cos(e^x) \le 3.$$
La fonction inverse étant strictement décroissante sur $]0, +\infty[$, on obtient $\frac{1}{3} \le \frac{1}{2+\cos(e^x)} \le 1$.
Tous les membres étant positifs, en multipliant les deux encadrements puis par $e^{-x} > 0$ :
$$\frac{2}{3} e^{-x} \le \frac{e^{-x}(3 - \sin(x))}{2 + \cos(e^x)} \le 4 e^{-x}.$$
En $+\infty$, $\lim_{x \to +\infty} \frac{2}{3} e^{-x} = \lim_{x \to +\infty} 4 e^{-x} = 0$, donc d'après le théorème des gendarmes, la limite vaut $0$.`
      },
      pitfalls: [
        String.raw`Ne jamais écrire « $\lim_{x \to +\infty} \sin(x)$ » ni utiliser un encadrement avec un facteur négatif sans inverser les inégalités !`,
        String.raw`Un polynôme ne se comporte comme son terme de plus haut degré **qu'en $\pm\infty$**, jamais en $0$ ou en $a$ fini. Et il faut toujours **factoriser** pour le justifier (ne pas citer une règle magique sans justification).`,
        String.raw`Pour le TVI, l'hypothèse « $I$ est un **intervalle** » est indispensable ; le TVI seul donne **au moins une** solution (pour l'unicité, il faut ajouter la **monotonie stricte**).`
      ]
    },
    {
      id: 5,
      num: "5",
      title: "Dérivabilité, Rolle, TAF et IAF",
      shortTitle: "Dérivabilité, Rolle, TAF",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Nombre dérivé et tangente, contre-exemples $|x|$ et $\sqrt{x}$ en $0$, dérivées usuelles et opérations, théorèmes de Rolle, des accroissements finis (TAF), inégalité des accroissements finis (IAF), monotonie par le signe de $f'$ et théorème de Fermat.`,
      sources: [
        "Chapitre 5/Cours/CM_Ch5_Cours_Nivoche_16et23Oct.pdf",
        "Chapitre 5/Cours/CM_Ch5_Slides_Rigot.pdf",
        "Chapitre 5/Exercices/TD 5 - Dérivabilité.pdf"
      ],
      concepts: [
        {
          title: String.raw`Nombre dérivé en $x_0$ et tangente`,
          body: String.raw`$f$ est dérivable en $x_0 \in I$ si $\lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}$ existe et est un **réel fini**, noté $f'(x_0)$. Tangente : $y = f'(x_0)(x - x_0) + f(x_0)$.`
        },
        {
          title: String.raw`Théorème de Rolle ($a < b$)`,
          body: String.raw`Si $f$ est **continue sur $[a, b]$**, **dérivable sur $]a, b[$** et vérifie **$f(a) = f(b)$**, alors il existe $c \in ]a, b[$ tel que $f'(c) = 0$.`
        },
        {
          title: String.raw`TAF et IAF ($a < b$)`,
          body: String.raw`Continue sur $[a, b]$ et dérivable sur $]a, b[$ $\implies \exists c \in ]a, b[,\; \frac{f(b)-f(a)}{b-a} = f'(c)$. Si de plus $|f'(x)| \le M$ sur $]a, b[$, alors $|f(b)-f(a)| \le M|b-a|$.`
        },
        {
          title: String.raw`Théorème de Fermat (Nivoche)`,
          body: String.raw`Si $f : ]a, b[ \to \mathbb{R}$ est dérivable sur $]a, b[$ et admet un extremum local en $c \in ]a, b[$, alors $f'(c) = 0$. (La réciproque est fausse : $x^3$ en $0$.)`
        }
      ],
      table: {
        headers: ["Fonction usuelle", "Domaine de dérivabilité", "Dérivée"],
        rows: [
          [String.raw`$x^n$ ($n \in \mathbb{N}^*$ / $n \in \mathbb{Z}\setminus\mathbb{N}$)`, String.raw`$\mathbb{R}$ / $\mathbb{R}^*$`, String.raw`$n x^{n-1}$`],
          [String.raw`$\sqrt{x}$ et $x^a$ ($a \neq 0$)`, String.raw`$]0, +\infty[$ *(ouvert en $0$ !)*`, String.raw`$\dfrac{1}{2\sqrt{x}}$ et $a x^{a-1}$`],
          [String.raw`$\ln(x)$ et $e^x$`, String.raw`$]0, +\infty[$ et $\mathbb{R}$`, String.raw`$\dfrac{1}{x}$ et $e^x$`],
          [String.raw`$\cos(x)$, $\sin(x)$, $\tan(x)$`, String.raw`$\mathbb{R}$, $\mathbb{R}$, $\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\}$`, String.raw`$-\sin(x)$, $\cos(x)$, $1+\tan^2(x)$`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — Dérivabilité en $0$ (CT 2025-26 Ex. 1)",
        badge: "Rédaction 20/20",
        text: String.raw`Soit $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = x^2 \sin(x)$ si $x \ge 0$ et $f(x) = 0$ si $x < 0$.
On a $f(0) = 0$. Pour tout réel $x \neq 0$, formons le taux d'accroissement $\frac{f(x) - f(0)}{x - 0} = \frac{f(x)}{x}$.
- Pour $x < 0$, $\frac{f(x)}{x} = 0$, donc $\lim_{x \to 0^-} \frac{f(x) - f(0)}{x - 0} = 0$.
- Pour $x > 0$, $\frac{f(x)}{x} = x \sin(x)$. Comme $\lim_{x \to 0^+} x = 0$ et $\lim_{x \to 0^+} \sin(x) = 0$, on obtient $\lim_{x \to 0^+} \frac{f(x) - f(0)}{x - 0} = 0$.
Les limites à gauche et à droite existent, sont finies et égales à $0$ : $f$ est donc dérivable en $0$ et $f'(0) = 0$.`
      },
      pitfalls: [
        String.raw`Notation **STRICTEMENT BANNIE** : $(f(x))'$ ou $(x^2+1)'$. Toujours écrire $f'(x)$ ou $\frac{d}{dx}[\dots]$.`,
        String.raw`Crochets **fermé / ouvert** pour Rolle, TAF et IAF : continue sur le **fermé** $[a, b]$, dérivable sur l'**ouvert** $]a, b[$.`,
        String.raw`Ne jamais écrire « $f' = 0 \implies f$ constante » sans préciser **« sur un intervalle »** (contre-exemple : $g(x) = \frac{x}{|x|}$ sur $\mathbb{R}^*$, de dérivée nulle mais non constante).`
      ]
    },
    {
      id: 6,
      num: "6",
      title: "Étude de fonctions et asymptotes",
      shortTitle: "Étude & asymptotes",
      priority: "terminal",
      priorityLabel: "Priorité Terminal (Ch. 6–8)",
      summary: String.raw`Plan systématique d'étude en 7 étapes, tableau de variations rigoureux, recherche d'asymptotes verticales, horizontales et obliques ($y = ax + b$ via $a = \lim f(x)/x$ et $b = \lim (f(x)-ax)$), position relative et tracé d'allure.`,
      sources: [
        "Chapitre 6/Cours/CM_Ch6_Cours_Nivoche_13Nov.pdf",
        "Chapitre 6/Cours/CM_Ch6_Slides_Rigot.pdf",
        "Chapitre 6/Exercices/TD 6 - Étude de fonctions.pdf"
      ],
      concepts: [
        {
          title: "Plan d'étude officiel en 7 étapes",
          body: String.raw`1) Domaine $D_f$. 2) Parité, imparité, périodicité. 3) Domaine $D_{f'}$. 4) Calcul et signe de $f'$. 5) Limites aux bornes + tableau de variations. 6) Asymptotes & position relative (+ tangentes utiles). 7) Tracé du graphe.`
        },
        {
          title: "Asymptote verticale et horizontale",
          body: String.raw`La droite $x = a$ est asymptote verticale si $\lim_{x \to a^\pm} f(x) = \pm\infty$. La droite $y = b$ est asymptote horizontale en $\pm\infty$ si $\lim_{x \to \pm\infty} f(x) = b \in \mathbb{R}$.`
        },
        {
          title: String.raw`Asymptote oblique $y = ax + b$`,
          body: String.raw`En $\pm\infty$, la droite $y = ax + b$ est asymptote si et seulement si $\lim_{x \to \pm\infty} \bigl(f(x) - (ax + b)\bigr) = 0$. Équivalence du cours : $a = \lim_{x \to \pm\infty} \frac{f(x)}{x}$ et $b = \lim_{x \to \pm\infty} \bigl(f(x) - ax\bigr)$.`
        },
        {
          title: "Position relative et hors-programme",
          body: String.raw`On étudie le signe de $f(x) - (ax + b)$ : positif $\implies$ courbe **au-dessus** ; négatif $\implies$ **en dessous**. *Rappel :* convexité, points d'inflexion, branches paraboliques et DL sont **hors programme** en SPUM100.`
        }
      ],
      table: {
        headers: ["Type d'asymptote", "Condition de limite", "Équation de la droite"],
        rows: [
          ["Verticale", String.raw`$\lim_{x \to a^+} f(x) = \pm\infty$ ou $\lim_{x \to a^-} f(x) = \pm\infty$`, String.raw`$x = a$`],
          ["Horizontale", String.raw`$\lim_{x \to +\infty} f(x) = b \in \mathbb{R}$ (ou en $-\infty$)`, String.raw`$y = b$`],
          ["Oblique", String.raw`$\lim_{x \to \pm\infty} (f(x) - (ax+b)) = 0$`, String.raw`$y = ax + b$ ($a \neq 0$)`],
          ["Ex. du cours", String.raw`$f(x) = \frac{x^2+2}{2x+1} = \frac{1}{2}x - \frac{1}{4} + \frac{9}{4(2x+1)}$`, String.raw`AV : $x = -\frac{1}{2}$ ; AO : $y = \frac{1}{2}x - \frac{1}{4}$`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — Asymptote oblique & position (CT 2024-25 Ex. 3)",
        badge: "Rédaction 20/20",
        text: String.raw`Pour $f(x) = \frac{2x^2 - 2x + 5}{1 - 2x}$ définie sur $\mathbb{R} \setminus \{\frac{1}{2}\}$, étudions la branche en $+\infty$.
Calculons :
$$a = \lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \frac{2x^2 - 2x + 5}{x - 2x^2} = \lim_{x \to +\infty} \frac{2 - \frac{2}{x} + \frac{5}{x^2}}{\frac{1}{x} - 2} = -1.$$
Puis :
$$b = \lim_{x \to +\infty} \bigl(f(x) - (-x)\bigr) = \lim_{x \to +\infty} \frac{2x^2 - 2x + 5 + x - 2x^2}{1 - 2x} = \lim_{x \to +\infty} \frac{-x + 5}{1 - 2x} = \frac{1}{2}.$$
Ainsi, la droite d'équation $y = -x + \frac{1}{2}$ est asymptote oblique au graphe de $f$ en $+\infty$ (et de même en $-\infty$).`
      },
      pitfalls: [
        String.raw`Penser à écrire une **double barre** dans le tableau de variations aux valeurs interdites (ex. $x = \frac{1}{2}$), et à indiquer les deux limites $\lim_{x \to a^-}$ et $\lim_{x \to a^+}$.`,
        String.raw`Trouver $a = \lim \frac{f(x)}{x} \in \mathbb{R}$ **ne suffit pas** pour conclure à une asymptote oblique : il faut absolument vérifier que $\lim (f(x) - ax) = b$ est **finie**.`,
        String.raw`Une courbe **peut traverser** son asymptote (ex. $f(x) = \frac{\sin x}{x^2+1}$ traverse l'axe $y = 0$ une infinité de fois) !`
      ]
    },
    {
      id: 7,
      num: "7",
      title: "Bijections et fonctions réciproques",
      shortTitle: "Bijections & arcsin/arccos/arctan",
      priority: "terminal",
      priorityLabel: "Priorité Terminal (Ch. 6–8)",
      summary: String.raw`Injectivité, surjectivité, bijectivité, caractérisation par la composée, symétrie par rapport à $y = x$, théorèmes de la bijection (sur $[a,b]$ et $]a,b[$), dérivabilité de $f^{-1}$, et fonctions réciproques usuelles $\arcsin$, $\arccos$, $\arctan$.`,
      sources: [
        "Chapitre 7/Cours/CM_Ch7_Cours_Nivoche_20Nov.pdf",
        "Chapitre 7/Cours/CM_Ch7_Slides_Rigot.pdf",
        "Chapitre 7/Exercices/TD 7 - Fonctions réciproques.pdf"
      ],
      concepts: [
        {
          title: "Injective, surjective, bijective",
          body: String.raw`Pour $f : E \to F$ : **injective** si $f(x_1)=f(x_2) \implies x_1=x_2$ (au plus 1 antécédent) ; **surjective** si $f(E)=F$ (au moins 1) ; **bijective** si injective et surjective (exactement 1).`
        },
        {
          title: String.raw`Théorème de la bijection (sur $[a,b]$ ou $]a,b[$)`,
          body: String.raw`Si $f$ est **continue** et **strictement monotone** sur un intervalle $I$, elle réalise une bijection de $I$ sur l'intervalle image $f(I)$, et $f^{-1}$ est continue et de **même monotonie stricte** que $f$.`
        },
        {
          title: String.raw`Dérivabilité de $f^{-1}$`,
          body: String.raw`Si $f$ est strictement monotone et dérivable sur un intervalle $I$ telle que **$f'(x) \neq 0$ pour tout $x \in I$**, alors $f^{-1}$ est dérivable sur $f(I)$ et $(f^{-1})'(y) = \dfrac{1}{f'(f^{-1}(y))}$.`
        },
        {
          title: String.raw`Symétrie graphique & caractérisation`,
          body: String.raw`Les graphes de $f$ et $f^{-1}$ sont symétriques par rapport à la première bissectrice $y = x$. Caractérisation : $f : E \to F$ est bijective $\iff \exists g : F \to E$ telle que $g \circ f = \mathrm{Id}_E$ et $f \circ g = \mathrm{Id}_F$.`
        }
      ],
      table: {
        headers: ["Fonction", "Réciproque de…", "Ensemble de départ → arrivée", "Dérivabilité & dérivée"],
        rows: [
          [String.raw`$\arcsin$`, String.raw`$\sin|_{[-\pi/2, \pi/2]}$`, String.raw`$[-1, 1] \to [-\pi/2, \pi/2]$`, String.raw`Sur **$]-1, 1[$** : $\dfrac{1}{\sqrt{1 - x^2}}$`],
          [String.raw`$\arccos$`, String.raw`$\cos|_{[0, \pi]}$`, String.raw`$[-1, 1] \to [0, \pi]$`, String.raw`Sur **$]-1, 1[$** : $-\dfrac{1}{\sqrt{1 - x^2}}$`],
          [String.raw`$\arctan$`, String.raw`$\tan|_{]-\pi/2, \pi/2[}$`, String.raw`$\mathbb{R} \to ]-\pi/2, \pi/2[$`, String.raw`Sur **$\mathbb{R}$** : $\dfrac{1}{1 + x^2}$`]
        ]
      },
      proofSample: {
        title: "Question de cours — Définition de $\\arccos$ (CT 2025-26 Ex. 2)",
        badge: "Énoncé exact",
        text: String.raw`La fonction cosinus restreinte à $[0, \pi]$, soit $\cos|_{[0, \pi]} : [0, \pi] \to [-1, 1]$, est continue et strictement décroissante sur $[0, \pi]$, avec $\cos(0) = 1$ et $\cos(\pi) = -1$. D'après le théorème de la bijection, elle est bijective de $[0, \pi]$ sur $[-1, 1]$.
Sa bijection réciproque est la fonction $\arccos : [-1, 1] \to [0, \pi]$, caractérisée pour tout réel $x$ de $[-1, 1]$ et tout réel $y$ de $[0, \pi]$ par :
$$y = \arccos(x) \iff \cos(y) = x.$$`
      },
      pitfalls: [
        String.raw`$\arcsin(\sin x) = x$ uniquement pour $x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, et $\arccos(\cos x) = x$ uniquement pour $x \in [0, \pi]$ ! Sinon, il faut ramener l'angle dans l'intervalle principal.`,
        String.raw`$\arcsin$ et $\arccos$ sont **continues sur $[-1, 1]$** mais dérivables uniquement sur l'intervalle **ouvert $]-1, 1[$** (les dérivées de $\sin$ et $\cos$ s'annulent aux bornes).`,
        String.raw`Attention à la notation : ne jamais confondre $f^{-1}(x)$ (bijection réciproque) et $\frac{1}{f(x)}$ (inverse numérique) !`
      ]
    },
    {
      id: 8,
      num: "8",
      title: "Intégrale et Primitive",
      shortTitle: "Intégrales, IPP, chgt variable",
      priority: "terminal",
      priorityLabel: "Priorité Terminal (Ch. 6–8)",
      summary: String.raw`Définition géométrique de l'intégrale (aire algébrique via $f^+ - f^-$), linéarité, Chasles, positivité et encadrements, primitive et théorème fondamental, tableau des primitives usuelles, intégration par parties (IPP) et changement de variable ($\mathcal{C}^1$).`,
      sources: [
        "Chapitre 8/Cours/CM_Ch8_Cours_Nivoche_27Nov.pdf",
        "Chapitre 8/Cours/CM_Ch8_Slides_Rigot.pdf",
        "Chapitre 8/Exercices/TD 8 - Intégrale, Primitive.pdf"
      ],
      concepts: [
        {
          title: "Intégrale d'une fonction continue & propriétés",
          body: String.raw`Pour $f$ continue et $a \le b$, $\int_a^b f(x)\,dx = \int_a^b f^+(x)\,dx - \int_a^b f^-(x)\,dx$ (et $\int_a^b = -\int_b^a$ si $a > b$). Linéarité, Chasles, positivité (si $a \le b$ et $f \le g$), et $\left|\int_a^b f\right| \le \int_a^b |f|$.`
        },
        {
          title: "Primitive et Théorème fondamental",
          body: String.raw`$F : I \to \mathbb{R}$ est une primitive de $f$ sur l'intervalle $I$ si $F$ est dérivable sur $I$ et $F' = f$. Si $f$ est continue sur $I$ et $a \in I$, alors $x \mapsto \int_a^x f(t)\,dt$ est l'**unique primitive de $f$ nulle en $a$**.`
        },
        {
          title: String.raw`Intégration par parties (IPP — classe $\mathcal{C}^1$)`,
          body: String.raw`Soient $u, v : I \to \mathbb{R}$ de **classe $\mathcal{C}^1$** sur $I$ et $a, b \in I$. Alors : $\int_a^b u(t)v'(t)\,dt = [u(t)v(t)]_a^b - \int_a^b u'(t)v(t)\,dt$.`
        },
        {
          title: String.raw`Changement de variable (classe $\mathcal{C}^1$)`,
          body: String.raw`Soient $f : I \to \mathbb{R}$ **continue** et $\varphi : J \to I$ de **classe $\mathcal{C}^1$** (pas besoin de bijectivité dans le cours SPUM100 !). Pour $a, b \in J$ : $\int_a^b f(\varphi(x))\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(t)\,dt$.`
        }
      ],
      table: {
        headers: ["Fonction $f(x)$", "Intervalle $I$", "Une primitive $F(x)$", "Forme composée $u'(x) f(u(x))$"],
        rows: [
          [String.raw`$x^n$ ($n \in \mathbb{N}$)`, String.raw`$\mathbb{R}$`, String.raw`$\dfrac{x^{n+1}}{n+1}$`, String.raw`$u' u^n \to \dfrac{u^{n+1}}{n+1}$`],
          [String.raw`$x^a$ ($a \neq -1$)`, String.raw`$]0, +\infty[$`, String.raw`$\dfrac{x^{a+1}}{a+1}$`, String.raw`$u' u^a \to \dfrac{u^{a+1}}{a+1}$`],
          [String.raw`$\dfrac{1}{x}$`, String.raw`$]-\infty, 0[$ ou $]0, +\infty[$`, String.raw`$\ln|x|$`, String.raw`$\dfrac{u'}{u} \to \ln|u|$`],
          [String.raw`$e^x$`, String.raw`$\mathbb{R}$`, String.raw`$e^x$`, String.raw`$u' e^u \to e^u$`],
          [String.raw`$\cos(x)$ / $\sin(x)$`, String.raw`$\mathbb{R}$`, String.raw`$\sin(x)$ / $-\cos(x)$`, String.raw`$u'\cos(u) \to \sin(u)$`],
          [String.raw`$\dfrac{1}{1+x^2}$`, String.raw`$\mathbb{R}$`, String.raw`$\arctan(x)$`, String.raw`$\dfrac{u'}{1+u^2} \to \arctan(u)$`],
          [String.raw`$\dfrac{1}{\sqrt{1-x^2}}$`, String.raw`$]-1, 1[$`, String.raw`$\arcsin(x)$`, String.raw`$\dfrac{u'}{\sqrt{1-u^2}} \to \arcsin(u)$`]
        ]
      },
      proofSample: {
        title: "Modèle de preuve — IPP + changement de variable (CT 2025-26 Ex. 4)",
        badge: "Rédaction 20/20",
        text: String.raw`Calculons $I_1 = \int_1^2 u \ln(u)\,du$. Posons $f(u) = \ln(u)$ et $g'(u) = u$, avec $g(u) = \frac{u^2}{2}$.
Les fonctions $f$ et $g$ sont de **classe $\mathcal{C}^1$ sur $[1, 2]$**, et $f'(u) = \frac{1}{u}$. Par intégration par parties :
$$I_1 = \left[\frac{u^2}{2}\ln(u)\right]_1^2 - \int_1^2 \frac{u^2}{2} \cdot \frac{1}{u}\,du = (2\ln 2 - 0) - \frac{1}{2}\left[\frac{u^2}{2}\right]_1^2 = 2\ln(2) - \frac{3}{4}.$$`
      },
      pitfalls: [
        String.raw`Toujours vérifier et citer la **classe $\mathcal{C}^1$** avant une IPP ou un changement de variable, et **ne pas oublier de changer les bornes** ($x=a \mapsto u=\varphi(a)$) !`,
        String.raw`Une primitive de $\frac{1}{x}$ sur $]-\infty, 0[$ est $\ln(-x) = \ln|x|$ (jamais $\ln(x)$ !). Et on ne parle d'unicité à constante additive près que **sur un intervalle**.`,
        String.raw`La positivité $\int_a^b f \ge 0$ pour $f \ge 0$ suppose impérativement **$a \le b$** (si $a > b$, le signe s'inverse !).`
      ]
    }
  ];
})();
