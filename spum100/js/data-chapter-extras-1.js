/* ==========================================================================
   SPUM100 — Méthodes, pièges détaillés et 12 exercices TD corrigés (Ch. 1–4)
   Extraits des vrais TD 1 à 4 — rédaction conforme Nivoche / Rigot / Dillinger
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  /* ==================== CHAPITRE 1 ==================== */
  S.CHAPTER_EXTRAS[1] = {
    methods: [
      {
        title: String.raw`Nier un énoncé avec quantificateurs`,
        body: String.raw`Inverse chaque quantificateur de gauche à droite ($\forall \leftrightarrow \exists$) sans changer leur ordre, puis nie la propriété finale (attention : la négation de $P \implies Q$ est $P \text{ et non } Q$).`
      },
      {
        title: String.raw`Calculer $f(A)$ et $f^{-1}(B)$`,
        body: String.raw`Pour $f(A)$ : pars de $x \in A$ et encadre $f(x)$. Pour $f^{-1}(B)$ : écris $x \in f^{-1}(B) \iff f(x) \in B$ et résous en **inversant les inégalités** si tu multiplies par un négatif.`
      },
      {
        title: String.raw`Démontrer une égalité d'ensembles $A = B$`,
        body: String.raw`Deux plans sûrs : (1) double inclusion « Soit $x \in A \dots$ donc $x \in B$ » puis réciproque ; (2) chaîne d'équivalences « Soit $x \in E$. $x \in A \iff \dots \iff x \in B$ ».`
      },
      {
        title: String.raw`Déterminer le domaine de définition $D_f$`,
        body: String.raw`Écris le système complet (dénominateur $\neq 0$, radicande $\ge 0$, argument du $\ln > 0$), résous par tableau de signes si besoin, puis conclus en **réunion d'intervalles disjoints**.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Affirmer que $f(A \cap B) = f(A) \cap f(B)$ pour toute application $f$.`,
        fix: String.raw`On a seulement $f(A \cap B) \subset f(A) \cap f(B)$. L'égalité est fausse si $f$ n'est pas injective (ex. $f(x)=x^2$, $A=[-1,0]$, $B=[0,1]$ donne $\{0\} \subset [0,1]$).`
      },
      {
        trap: String.raw`Écrire « l'application $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \sqrt{x}$ ».`,
        fix: String.raw`Rappel Nivoche : écrire « la fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ » (son domaine est $\mathbb{R}^+$), ou bien $f : \mathbb{R}^+ \to \mathbb{R}$.`
      },
      {
        trap: String.raw`Écrire « $\forall x \in \mathbb{R}$, $f(x)$ est positif » en mêlant symbole et français.`,
        fix: String.raw`Écris « Pour tout réel $x$, $f(x)$ est positif » ou « $\forall x \in \mathbb{R} : f(x) \ge 0$ ».`
      },
      {
        trap: String.raw`Croiser les verbes « poser » et « noter » : « On pose $K$ le réel $\ln(2)$ ».`,
        fix: String.raw`Écris « **On pose $K = \ln(2)$** » ou « **On note $K$ le réel $\ln(2)$** ».`
      },
      {
        trap: String.raw`Confondre $f^{-1}(B)$ (image réciproque d'un ensemble) et bijection réciproque $f^{-1}$.`,
        fix: String.raw`$f^{-1}(B) = \{x \in X \mid f(x) \in B\}$ existe toujours, même si $f$ n'est pas bijective !`
      }
    ],
    exercises: [
      {
        id: "ch1-td1-ex3",
        title: "TD 1 — Ex. 3 : Quantificateurs, négations et ordre",
        difficulty: "Moyen",
        statement: String.raw`On considère une application $f : \mathbb{R} \to \mathbb{R}$ et les énoncés :
(4) $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; f(x) > f(y)$
(5) $\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; f(x) > f(y)$
1. Donner la négation de (4) avec quantificateurs.
2. Montrer que (5) $\implies$ (4).
3. A-t-on (4) $\implies$ (5) ?`,
        hint: String.raw`Pour (5) $\implies$ (4), suppose (5) vraie et introduis le réel $y_0$ donné par l'existence. Pour (3), cherche une fonction qui n'a pas de minimum (ex. $f(x) = x$).`,
        solution: String.raw`**1. Négation de (4) :**
$$\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; f(x) \le f(y)$$
(c'est-à-dire que $f$ admet un minimum sur $\mathbb{R}$).

**2. Preuve de (5) $\implies$ (4) :**
Supposons (5) vraie. Il existe alors un réel $y_0$ tel que, pour tout réel $t$, $f(t) > f(y_0)$.
Soit $x$ un réel quelconque. En appliquant la propriété précédente à $t = x$, on obtient $f(x) > f(y_0)$.
En posant $y = y_0$ (qui est bien un réel), on a donc trouvé un réel $y$ tel que $f(x) > f(y)$. Cela prouve (4).

**3. Réciproque (4) $\implies$ (5) ?**
**Faux.** Considérons l'application $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = x$.
- (4) est vraie : pour tout réel $x$, en posant $y = x - 1$, on a bien $f(x) = x > x - 1 = f(y)$.
- (5) est fausse : s'il existait un réel $y$ tel que pour tout réel $x$, $x > y$, le choix $x = y$ donnerait $y > y$, contradiction.`
      },
      {
        id: "ch1-td1-ex8",
        title: String.raw`TD 1 — Ex. 8 : Preuve de $f(A \cap B) \subset f(A) \cap f(B)$ et $f^{-1}(C \cap D)$`,
        difficulty: "Moyen",
        statement: String.raw`Soient $f : E \to F$ une application, $A, B$ deux parties de $E$, et $C, D$ deux parties de $F$.
1. Montrer que $f(A \cap B) \subset f(A) \cap f(B)$.
2. Montrer que $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$.`,
        hint: String.raw`Pour (1), prends $y \in f(A \cap B)$ et traduis l'existence de $x \in A \cap B$ tel que $y = f(x)$. Pour (2), procède par équivalence avec $x \in E$.`,
        solution: String.raw`**1. Inclusion $f(A \cap B) \subset f(A) \cap f(B)$ :**
Soit $y$ un élément appartenant à $f(A \cap B)$. Par définition de l'image directe, il existe un élément $x$ de $A \cap B$ tel que $y = f(x)$.
Or $x$ appartient à $A$ et à $B$ :
- comme $x$ appartient à $A$ et $y = f(x)$, on a $y \in f(A)$ ;
- comme $x$ appartient à $B$ et $y = f(x)$, on a $y \in f(B)$.
Donc $y$ appartient à $f(A) \cap f(B)$. On conclut que $f(A \cap B) \subset f(A) \cap f(B)$.

**2. Égalité $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$ :**
Soit $x$ un élément appartenant à $E$. On a les équivalences suivantes :
$$x \in f^{-1}(C \cap D) \iff f(x) \in C \cap D \iff \bigl(f(x) \in C \text{ et } f(x) \in D\bigr)$$
$$\iff \bigl(x \in f^{-1}(C) \text{ et } x \in f^{-1}(D)\bigr) \iff x \in f^{-1}(C) \cap f^{-1}(D).$$
On conclut que $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$.`
      },
      {
        id: "ch1-td1-ex9",
        title: "TD 1 — Ex. 9 : Domaines de définition (racines & fractions)",
        difficulty: "Facile",
        statement: String.raw`Déterminer le domaine de définition des fonctions de $\mathbb{R}$ dans $\mathbb{R}$ suivantes sous forme de réunion d'intervalles disjoints :
1. $g(x) = \dfrac{\sqrt{4x + 8}}{x - 3}$
2. $i(x) = \dfrac{x^3}{\sqrt{x^2 - 3x + 1}}$`,
        hint: String.raw`Attention : une racine **au dénominateur** impose que le radicande soit **strictement** positif ! Pour $i$, calcule $\Delta$.`,
        solution: String.raw`**1. Domaine de $g$ :**
Soit $x$ un réel. $g(x)$ est bien défini si et seulement si $4x + 8 \ge 0$ et $x - 3 \neq 0$, ce qui équivaut à $x \ge -2$ et $x \neq 3$.
Donc :
$$D_g = [-2, 3[ \cup ]3, +\infty[.$$

**2. Domaine de $i$ :**
Soit $x$ un réel. $i(x)$ est bien défini si et seulement si $x^2 - 3x + 1 > 0$ (strictement, car la racine est au dénominateur).
Le trinôme $x^2 - 3x + 1$ a pour discriminant $\Delta = (-3)^2 - 4 \times 1 \times 1 = 5 > 0$, et pour racines :
$$x_1 = \frac{3 - \sqrt{5}}{2} \qquad \text{et} \qquad x_2 = \frac{3 + \sqrt{5}}{2}.$$
Son coefficient dominant $1$ étant strictement positif, il est strictement positif à l'extérieur des racines. Donc :
$$D_i = \left]-\infty, \frac{3 - \sqrt{5}}{2}\right[ \cup \left]\frac{3 + \sqrt{5}}{2}, +\infty\right[.$$`
      }
    ]
  };

  /* ==================== CHAPITRE 2 ==================== */
  S.CHAPTER_EXTRAS[2] = {
    methods: [
      {
        title: String.raw`Monotonie sans dérivée`,
        body: String.raw`Introduire « Soient $x_1, x_2 \in I$ tels que $x_1 < x_2$ », puis appliquer successivement des opérations qui préservent ou inversent l'ordre (forme canonique pour les trinômes !).`
      },
      {
        title: String.raw`Tester la parité / imparité`,
        body: String.raw`Toujours écrire l'étape 1 (« $D_f$ est symétrique par rapport à $0$ ») avant de calculer $f(-x)$. Pour montrer que $f$ n'est pas paire (resp. impaire), un contre-exemple suffit.`
      },
      {
        title: String.raw`Majorer sur $\mathbb{R}$ en découpant`,
        body: String.raw`Si $f(x) \le M_1$ sur $]-\infty, a]$ et $f(x) \le M_2$ sur $[a, +\infty[$, alors $\max\{M_1, M_2\}$ majore $f$ sur tout $\mathbb{R}$ (méthode du TD 2 Ex. 7).`
      },
      {
        title: String.raw`Montrer qu'un majorant n'est pas un maximum`,
        body: String.raw`Résoudre $f(x) = M$ et montrer que l'équation n'a aucune solution dans $I$ (ex. $1/x = 0$ impossible sur $]0, +\infty[$).`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Calculer $f(-x)$ sans avoir vérifié la symétrie de $D_f$.`,
        fix: String.raw`Si $1 \in D_f$ et $-1 \notin D_f$, $f(-1)$ n'existe même pas : $f$ n'est ni paire ni impaire.`
      },
      {
        trap: String.raw`Dire « $f(x) \le 4$ donc $4$ est le maximum de $f$ ».`,
        fix: String.raw`Un majorant $M$ n'est un maximum que s'il existe $x_0 \in I$ tel que $f(x_0) = M$.`
      },
      {
        trap: String.raw`Croire que le sens de $g \circ f$ est celui de $g$.`,
        fix: String.raw`C'est le « produit des signes » : décroissante $\circ$ décroissante = **croissante** !`
      },
      {
        trap: String.raw`Oublier la condition $x + T \in D_f$ et $x - T \in D_f$ dans la définition de périodicité.`,
        fix: String.raw`Obligatoire dans la définition du cours lorsque $D_f \neq \mathbb{R}$ (ex. $\tan$).`
      },
      {
        trap: String.raw`Penser qu'une fonction bornée admet forcément un max et un min.`,
        fix: String.raw`Faux sans compacité : $x \mapsto \arctan(x)$ est bornée sur $\mathbb{R}$ entre $-\pi/2$ et $\pi/2$ sans atteindre aucun extremum.`
      }
    ],
    exercises: [
      {
        id: "ch2-td2-ex1",
        title: "TD 2 — Ex. 1 : Monotonie sans dérivée",
        difficulty: "Facile",
        statement: String.raw`Sans calculer de dérivée, étudier la monotonie sur $\mathbb{R}$ de :
1. $f(x) = x^2 - 36x + 1$ (sur $]-\infty, 18]$ et $[18, +\infty[$).
2. $g(x) = x^3 + 2x$ (sur $\mathbb{R}$).`,
        hint: String.raw`Pour $f$, écris la forme canonique $(x - 18)^2 - 323$. Pour $g$, c'est une somme de deux fonctions strictement croissantes.`,
        solution: String.raw`**1. Étude de $f$ :**
Pour tout réel $x$, $f(x) = (x - 18)^2 - 323$.
- Soient $x_1, x_2$ appartenant à $]-\infty, 18]$ tels que $x_1 < x_2$. Alors $x_1 - 18 < x_2 - 18 \le 0$. Comme la fonction carré est strictement décroissante sur $]-\infty, 0]$, on obtient $(x_1 - 18)^2 > (x_2 - 18)^2$, puis $f(x_1) > f(x_2)$. Donc $f$ est strictement décroissante sur $]-\infty, 18]$.
- Soient $x_1, x_2$ appartenant à $[18, +\infty[$ tels que $x_1 < x_2$. Alors $0 \le x_1 - 18 < x_2 - 18$. La fonction carré étant strictement croissante sur $[0, +\infty[$, on a $(x_1 - 18)^2 < (x_2 - 18)^2$, donc $f(x_1) < f(x_2)$. Ainsi $f$ est strictement croissante sur $[18, +\infty[$.

**2. Étude de $g$ :**
Soient $x_1, x_2$ deux réels tels que $x_1 < x_2$. Comme $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$ et $2 > 0$, on a $x_1^3 < x_2^3$ et $2x_1 < 2x_2$. En sommant ces deux inégalités : $g(x_1) < g(x_2)$. Donc $g$ est strictement croissante sur $\mathbb{R}$.`
      },
      {
        id: "ch2-td2-ex6",
        title: "TD 2 — Ex. 6 : Périodicité et monotonie",
        difficulty: "Moyen",
        statement: String.raw`Soit $f : \mathbb{R} \to \mathbb{R}$ une application périodique de période $T > 0$.
1. Montrer que $f$ ne peut pas être strictement monotone sur $\mathbb{R}$.
2. Que dire si $f$ est monotone (au sens large) sur $\mathbb{R}$ ?`,
        hint: String.raw`Compare $f(0)$, $f(x)$ et $f(T)$ (ou $f(x+nT)$ pour tout $n \in \mathbb{Z}$).`,
        solution: String.raw`**1. Non-monotonie stricte :**
Supposons par l'absurde que $f$ est strictement croissante sur $\mathbb{R}$. Comme $T > 0$, on a $0 < T$, donc $f(0) < f(T)$. Or $f$ est $T$-périodique, donc $f(T) = f(0 + T) = f(0)$, contradiction.
Le raisonnement est identique si l'on suppose $f$ strictement décroissante (on obtiendrait $f(0) > f(T) = f(0)$). Donc $f$ ne peut pas être strictement monotone sur $\mathbb{R}$.

**2. Si $f$ est monotone au sens large :**
Supposons $f$ croissante sur $\mathbb{R}$. Soit $x$ un réel quelconque. Par récurrence, $f(x + nT) = f(x)$ pour tout $n \in \mathbb{Z}$. En particulier, si $x \in [0, T]$, la croissance donne $f(0) \le f(x) \le f(T) = f(0)$, donc $f(x) = f(0)$. Pour tout réel $y$, il existe $n \in \mathbb{Z}$ tel que $y - nT \in [0, T]$, donc $f(y) = f(y - nT) = f(0)$.
(Raisonnement identique si $f$ est décroissante.) On conclut que **$f$ est constante sur $\mathbb{R}$**.`
      },
      {
        id: "ch2-td2-ex7",
        title: String.raw`TD 2 — Ex. 7 : Majorer $\frac{x+2}{x^2+1}$ sur $\mathbb{R}$`,
        difficulty: "Moyen",
        statement: String.raw`On considère $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \dfrac{x + 2}{x^2 + 1}$.
1. Montrer que $4$ est un majorant de $f$ sur $]-\infty, 2]$.
2. Montrer que pour tout $x \ge 2$, $f(x) \le \dfrac{2}{x}$, puis en déduire un majorant de $f$ sur $[2, +\infty[$.
3. Conclure que $f$ est majorée sur $\mathbb{R}$.`,
        hint: String.raw`Utilise $x^2 + 1 \ge 1$ pour (1) et $x + 2 \le 2x$ pour $x \ge 2$ dans (2).`,
        solution: String.raw`**1. Sur $]-\infty, 2]$ :**
Soit $x \in ]-\infty, 2]$. Alors $x + 2 \le 4$. Comme $x^2 + 1 \ge 1 > 0$, on a $\frac{1}{x^2+1} \le 1$.
Si $x + 2 \le 0$, alors $f(x) \le 0 < 4$.
Si $0 < x + 2 \le 4$, alors en multipliant par $0 < \frac{1}{x^2+1} \le 1$, on obtient $f(x) \le x + 2 \le 4$.
Dans tous les cas, $f(x) \le 4$ sur $]-\infty, 2]$.

**2. Sur $[2, +\infty[$ :**
Soit $x \ge 2$. Alors $x + 2 \le 2x$ et $x^2 + 1 > x^2 > 0$. Comme tout est positif :
$$f(x) = \frac{x + 2}{x^2 + 1} \le \frac{2x}{x^2} = \frac{2}{x} \le \frac{2}{2} = 1.$$
Donc $1$ est un majorant de $f$ sur $[2, +\infty[$.

**3. Sur $\mathbb{R}$ :**
Comme $\max\{4, 1\} = 4$, pour tout réel $x$, on a $f(x) \le 4$ : **$f$ est majorée par $4$ sur $\mathbb{R}$**.`
      }
    ]
  };

  /* ==================== CHAPITRE 3 ==================== */
  S.CHAPTER_EXTRAS[3] = {
    methods: [
      {
        title: String.raw`Résoudre une équation avec $\ln$`,
        body: String.raw`(1) Détermine le **domaine d'étude $D$** (tous les arguments strictement positifs). (2) Regroupe avec $\ln(ab) = \ln a + \ln b$ et applique $\exp$. (3) **Ne garde que les solutions appartenant à $D$ !**`
      },
      {
        title: String.raw`Calculer avec $\tan$ ou $\cot$`,
        body: String.raw`Reviens systématiquement à $\frac{\sin x}{\cos x}$ (ou $\frac{\cos x}{\sin x}$), vérifie les valeurs annulantes du dénominateur, puis utilise parité et $\pi$-périodicité.`
      },
      {
        title: String.raw`Manipuler $a^x$ et $x^a$`,
        body: String.raw`Dès que l'exposant contient $x$, réécris immédiatement sous forme exponentielle : $a^x = e^{x \ln a}$ ($a > 0$) et $x^a = e^{a \ln x}$ ($x > 0$).`
      },
      {
        title: String.raw`Montrer que $\frac{e^x - 1}{e^x + 1}$ est impaire`,
        body: String.raw`Remplace $x$ par $-x$, puis multiplie numérateur et dénominateur par $e^x$ pour faire disparaître $e^{-x}$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Oublier d'écarter les solutions hors du domaine d'une équation en $\ln$.`,
        fix: String.raw`Pour $\ln(2x+1) + \ln(-x+1) = 0$, on obtient $x = 0$ et $x = \frac{1}{2}$ ; il faut vérifier que les deux sont dans $]-\frac{1}{2}, 1[$ !`
      },
      {
        trap: String.raw`Écrire $\ln(x^2) = 2\ln(x)$ pour tout $x \neq 0$.`,
        fix: String.raw`Si $x < 0$, $\ln(x)$ n'existe pas ! La formule exacte est $\ln(x^2) = 2\ln|x|$.`
      },
      {
        trap: String.raw`Confondre $\ln(a + b)$ avec $\ln(a) + \ln(b)$.`,
        fix: String.raw`Il n'existe aucune formule simple pour $\ln(a + b)$ ; c'est $\ln(ab) = \ln(a) + \ln(b)$.`
      },
      {
        trap: String.raw`Dire que $\deg(P + Q) = \max\{\deg P, \deg Q\}$.`,
        fix: String.raw`C'est seulement $\le$ : les termes de plus haut degré peuvent se compenser (ex. $x^2$ et $-x^2$).`
      },
      {
        trap: String.raw`Oublier que $x^a$ requiert $x > 0$ pour $a \in \mathbb{R}$.`,
        fix: String.raw`Ex. $x^{1/2} = \sqrt{x}$ et $x^{\pi}$ ne sont définis que sur $]0, +\infty[$ (pour $x^a = e^{a \ln x}$).`
      }
    ],
    exercises: [
      {
        id: "ch3-td3-ex3",
        title: String.raw`TD 3 — Ex. 3 : Fonction cotangente $\cot(x) = \frac{\cos x}{\sin x}$`,
        difficulty: "Moyen",
        statement: String.raw`1. Déterminer le domaine de définition $\mathcal{D}_{\cot}$ de $\cot(x) = \dfrac{\cos x}{\sin x}$.
2. Calculer $\cot(\pi/6), \cot(\pi/4), \cot(\pi/3), \cot(\pi/2)$.
3. Étudier la parité et la périodicité de $\cot$, puis préciser un intervalle $J$ d'étude.
4. Sans dérivée, déterminer le sens de variation de $\cot$ sur $J$.`,
        hint: String.raw`Sur $]0, \frac{\pi}{2}]$, $\cos$ est décroissante positive et $\sin$ est croissante strictement positive.`,
        solution: String.raw`**1. Domaine :** $\sin(x) = 0 \iff x = k\pi$ ($k \in \mathbb{Z}$), donc $\mathcal{D}_{\cot} = \mathbb{R} \setminus \{k\pi \mid k \in \mathbb{Z}\}$.

**2. Valeurs remarquables :** $\cot(\pi/6) = \sqrt{3}$, $\cot(\pi/4) = 1$, $\cot(\pi/3) = \frac{1}{\sqrt{3}}$, $\cot(\pi/2) = 0$.

**3. Parité & périodicité :** $\mathcal{D}_{\cot}$ est symétrique par rapport à $0$ et invariant par translation de $\pm\pi$. Pour tout $x \in \mathcal{D}_{\cot}$ :
$$\cot(-x) = \frac{\cos(-x)}{\sin(-x)} = -\cot(x) \quad (\text{impaire}), \qquad \cot(x+\pi) = \frac{-\cos x}{-\sin x} = \cot(x) \quad (\pi\text{-périodique}).$$
On peut donc restreindre l'étude à $J = ]0, \frac{\pi}{2}]$ (on complète sur $[-\frac{\pi}{2}, 0[$ par symétrie / $O$, puis sur $\mathcal{D}_{\cot}$ par translations de $k\pi$).

**4. Variations sur $J = ]0, \frac{\pi}{2}]$ sans dérivée :**
Soient $x_1, x_2 \in ]0, \frac{\pi}{2}]$ tels que $x_1 < x_2$. Alors $\cos(x_1) > \cos(x_2) \ge 0$ et $0 < \sin(x_1) < \sin(x_2)$, d'où $\frac{1}{\sin(x_1)} > \frac{1}{\sin(x_2)} > 0$. Par produit de termes positifs : $\cot(x_1) > \cot(x_2)$. Donc $\cot$ est **strictement décroissante** sur $]0, \frac{\pi}{2}]$.`
      },
      {
        id: "ch3-td3-ex6",
        title: String.raw`TD 3 — Ex. 6 : Équations avec $\ln$ et $\exp$`,
        difficulty: "Facile",
        statement: String.raw`Résoudre après avoir précisé le domaine d'étude :
(1) $\ln(x^3) = -3$
(2) $\ln(2x + 1) + \ln(-x + 1) = 0$
(3) $e^{3x+4} = 2$`,
        hint: String.raw`Pour (2), commence par résoudre le système $2x+1 > 0$ et $-x+1 > 0$ avant d'appliquer $\ln(a)+\ln(b)=\ln(ab)$.`,
        solution: String.raw`**(1) $\ln(x^3) = -3$ :**
Domaine : $x^3 > 0 \iff x > 0$, soit $D = ]0, +\infty[$.
Pour $x \in D$ : $\ln(x^3) = -3 \iff x^3 = e^{-3} \iff x = e^{-1}$ (car $x \mapsto x^3$ est bijective sur $\mathbb{R}$). Comme $e^{-1} > 0$, $S = \{e^{-1}\}$.

**(2) $\ln(2x+1) + \ln(-x+1) = 0$ :**
Domaine : $2x+1 > 0$ et $-x+1 > 0 \iff x > -\frac{1}{2}$ et $x < 1$, donc $D = ]-\frac{1}{2}, 1[$.
Pour $x \in D$ : $\ln\bigl((2x+1)(-x+1)\bigr) = 0 \iff (2x+1)(-x+1) = 1 \iff -2x^2 + x + 1 = 1 \iff x(-2x + 1) = 0$.
Les solutions algébriques sont $x = 0$ et $x = \frac{1}{2}$. Toutes deux appartiennent à $]-\frac{1}{2}, 1[$, donc $S = \{0, \frac{1}{2}\}$.

**(3) $e^{3x+4} = 2$ :**
Domaine : $\mathbb{R}$. Comme $2 > 0$, $e^{3x+4} = 2 \iff 3x + 4 = \ln(2) \iff x = \frac{\ln(2) - 4}{3}$. Donc $S = \left\{\frac{\ln(2) - 4}{3}\right\}$.`
      },
      {
        id: "ch3-td3-ex9",
        title: String.raw`TD 3 — Ex. 9 : Imparité de $\frac{e^x - 1}{e^x + 1}$`,
        difficulty: "Facile",
        statement: String.raw`Montrer que la fonction $f$ définie par $f(x) = \dfrac{e^x - 1}{e^x + 1}$ est impaire.`,
        hint: String.raw`Vérifie d'abord $D_f = \mathbb{R}$, puis multiplie haut et bas de $f(-x)$ par $e^x$.`,
        solution: String.raw`Pour tout réel $x$, $e^x > 0$ donc $e^x + 1 \ge 1 > 0$ : ainsi $D_f = \mathbb{R}$, qui est bien symétrique par rapport à $0$.
Soit $x$ un réel quelconque. Calculons $f(-x)$ :
$$f(-x) = \frac{e^{-x} - 1}{e^{-x} + 1} = \frac{e^x(e^{-x} - 1)}{e^x(e^{-x} + 1)} = \frac{1 - e^x}{1 + e^x} = -\frac{e^x - 1}{e^x + 1} = -f(x).$$
On conclut que $f$ est **impaire** sur $\mathbb{R}$.`
      }
    ]
  };

  /* ==================== CHAPITRE 4 ==================== */
  S.CHAPTER_EXTRAS[4] = {
    methods: [
      {
        title: String.raw`Preuve en $\varepsilon$/$\delta$ (conservation du signe)`,
        body: String.raw`Si $\lim_{x \to a} f(x) = \ell > 0$, choisis explicitement **$\varepsilon = \frac{\ell}{2} > 0$** : tu obtiens $f(x) > \ell - \frac{\ell}{2} = \frac{\ell}{2} > 0$ sur $I \cap ]a-\delta, a+\delta[$.`
      },
      {
        title: String.raw`Continuité d'une fonction par morceaux`,
        body: String.raw`Justifie la continuité sur chaque intervalle ouvert par opérations/composition usuelles, puis vérifie les **points de raccordement** en calculant $\lim_{x \to a^-} f(x)$, $\lim_{x \to a^+} f(x)$ et $f(a)$.`
      },
      {
        title: String.raw`Encadrer avec $\sin$ ou $\cos$`,
        body: String.raw`Pars de $-1 \le \sin(\dots) \le 1$, construis progressivement l'expression (attention au signe des facteurs !), puis applique le théorème de comparaison ou des gendarmes.`
      },
      {
        title: String.raw`Appliquer le TVI`,
        body: String.raw`Cite toujours : (1) **$I$ est un intervalle**, (2) **$f$ est continue sur $I$**, (3) **$\ell$ est compris entre $f(a)$ et $f(b)$**.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Omettre « $x \in I$ » dans la définition de limite finie en $a$.`,
        fix: String.raw`Si $f : I \to \mathbb{R}$, on écrit toujours $x \in I \cap ]a-\delta, a+\delta[$ (et pas seulement $]a-\delta, a+\delta[$).`
      },
      {
        trap: String.raw`Appliquer la limite de $\frac{a_n x^n}{b_k x^k}$ sans factoriser (ou en $a$ fini).`,
        fix: String.raw`Cette règle ne vaut qu'en $\pm\infty$ et doit être justifiée proprement en factorisant par le terme de plus haut degré.`
      },
      {
        trap: String.raw`Utiliser le théorème des gendarmes avec des limites infinies.`,
        fix: String.raw`Pour $+\infty$, il suffit de **minorer** ($g(x) \ge f(x) \to +\infty$) ; pour $-\infty$, il suffit de **majorer** ($g(x) \le h(x) \to -\infty$).`
      },
      {
        trap: String.raw`Conclure à l'unicité d'une solution avec le seul TVI.`,
        fix: String.raw`Le TVI donne « au moins une » solution. Pour l'unicité, il faut en plus la **monotonie stricte** (théorème de la bijection).`
      },
      {
        trap: String.raw`Utiliser la parité pour la continuité sans justifier que $f(x) = f(-x)$.`,
        fix: String.raw`Si $f$ est paire et continue en $1$, alors $\lim_{x \to -1} f(x) = \lim_{u \to 1} f(-u) = \lim_{u \to 1} f(u) = f(1) = f(-1)$.`
      }
    ],
    exercises: [
      {
        id: "ch4-td4-ex1",
        title: String.raw`TD 4 — Ex. 1 : Limite positive $\implies f > 0$ au voisinage de $a$`,
        difficulty: "Moyen",
        statement: String.raw`Soient $f : I \to \mathbb{R}$ une application, $a \in \mathbb{R}$ et $\ell > 0$ tels que $\lim_{x \to a} f(x) = \ell$.
1. Rappeler avec quantificateurs la définition de $\lim_{x \to a} f(x) = \ell$ et sa négation.
2. Montrer qu'il existe $\delta > 0$ tel que, pour tout $x \in I \cap ]a - \delta, a + \delta[$, on ait $f(x) > 0$.`,
        hint: String.raw`Applique la définition avec le choix malin $\varepsilon = \ell$ (ou $\varepsilon = \ell/2$).`,
        solution: String.raw`**1. Définitions :**
- $\lim_{x \to a} f(x) = \ell \iff \forall \varepsilon > 0,\; \exists \delta > 0,\; \forall x \in I \cap ]a - \delta, a + \delta[,\; |f(x) - \ell| < \varepsilon$.
- Négation : $\exists \varepsilon > 0,\; \forall \delta > 0,\; \exists x \in I \cap ]a - \delta, a + \delta[,\; |f(x) - \ell| \ge \varepsilon$.

**2. Démonstration :**
Comme $\ell > 0$, on peut appliquer la définition de limite avec le choix particulier $\varepsilon = \frac{\ell}{2} > 0$.
Il existe alors un réel $\delta > 0$ tel que, pour tout $x \in I \cap ]a - \delta, a + \delta[$, on ait :
$$|f(x) - \ell| < \frac{\ell}{2} \iff -\frac{\ell}{2} < f(x) - \ell < \frac{\ell}{2} \implies f(x) > \frac{\ell}{2} > 0.$$
Cela démontre le résultat souhaité.`
      },
      {
        id: "ch4-td4-ex7",
        title: "TD 4 — Ex. 7 : Continuité en $1$, $-1$ et sur $\\mathbb{R}$",
        difficulty: "Moyen",
        statement: String.raw`Soit $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = e^{\frac{1}{x^2 - 1}}$ si $x \in ]-1, 1[$ et $f(x) = 0$ sinon.
1. Étudier la parité de $f$.
2. Montrer que $f$ est continue en $1$.
3. En déduire que $f$ est continue en $-1$, puis sur $\mathbb{R}$.`,
        hint: String.raw`Quand $x \to 1^-$, $x^2 - 1 \to 0^-$, donc $\frac{1}{x^2 - 1} \to -\infty$.`,
        solution: String.raw`**1. Parité :** $D_f = \mathbb{R}$ est symétrique par rapport à $0$. Soit $x \in \mathbb{R}$ : on a $-x \in ]-1, 1[ \iff x \in ]-1, 1[$ et $(-x)^2 = x^2$. Donc $f(-x) = f(x)$ dans les deux cas : $f$ est **paire**.

**2. Continuité en $1$ :**
On a $f(1) = 0$.
- À droite ($x > 1$) : $f(x) = 0$, donc $\lim_{x \to 1^+} f(x) = 0$.
- À gauche ($x \in ]-1, 1[$) : lorsque $x \to 1^-$, $x^2 - 1 \to 0^-$, donc $\frac{1}{x^2 - 1} \to -\infty$. Par composition avec $\lim_{u \to -\infty} e^u = 0$, on a $\lim_{x \to 1^-} f(x) = 0$.
Les limites à gauche et à droite valent $f(1) = 0$, donc $f$ est **continue en $1$**.

**3. Continuité en $-1$ et sur $\mathbb{R}$ :**
Comme $f$ est paire, en posant $u = -x$, $\lim_{x \to -1} f(x) = \lim_{u \to 1} f(-u) = \lim_{u \to 1} f(u) = f(1) = f(-1)$ : $f$ est continue en $-1$.
Sur $]-\infty, -1[$ et $]1, +\infty[$, $f$ est constante nulle donc continue ; sur $]-1, 1[$, $f$ est continue par composition de fonctions continues ($x^2 - 1 \neq 0$). Avec la continuité en $-1$ et $1$, $f$ est **continue sur $\mathbb{R}$**.`
      },
      {
        id: "ch4-td4-ex10",
        title: "TD 4 — Ex. 10 : Limites par encadrements",
        difficulty: "Moyen",
        statement: String.raw`Calculer à l'aide d'encadrements :
(1) $\displaystyle \lim_{x \to +\infty} \bigl(x^2 \sin(x) + e^x\bigr)$
(2) $\displaystyle \lim_{x \to -\infty} \left(x + \frac{x^2 \cos(x)}{x^2 + 2}\right)$`,
        hint: String.raw`Pour (1), minore $\sin(x)$ par $-1$ puis factorise par $e^x$. Pour (2), majore $\cos(x)$ par $1$ et utilise $\frac{x^2}{x^2+2} \le 1$.`,
        solution: String.raw`**(1)** Soit $x$ un réel strictement positif. Comme $\sin(x) \ge -1$ et $x^2 > 0$, on a :
$$x^2 \sin(x) + e^x \ge -x^2 + e^x = e^x \left(1 - \frac{x^2}{e^x}\right).$$
Par croissances comparées, $\lim_{x \to +\infty} \frac{x^2}{e^x} = 0$, donc $\lim_{x \to +\infty} \left(1 - \frac{x^2}{e^x}\right) = 1$, et par produit avec $\lim_{x \to +\infty} e^x = +\infty$, la minoration tend vers $+\infty$. Par comparaison :
$$\lim_{x \to +\infty} \bigl(x^2 \sin(x) + e^x\bigr) = +\infty.$$

**(2)** Soit $x$ un réel. Comme $\cos(x) \le 1$ et $0 \le \frac{x^2}{x^2 + 2} < 1$, on a :
$$x + \frac{x^2 \cos(x)}{x^2 + 2} \le x + \frac{x^2}{x^2 + 2} \le x + 1.$$
Or $\lim_{x \to -\infty} (x + 1) = -\infty$. Par comparaison :
$$\lim_{x \to -\infty} \left(x + \frac{x^2 \cos(x)}{x^2 + 2}\right) = -\infty.$$`
      }
    ]
  };
})();
