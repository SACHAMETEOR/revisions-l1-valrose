/* ==========================================================================
   SPUM101 — Méthodes (20), Pièges→Réflexes (24) et Exercices corrigés (20)
   Chapitres 5 à 8 — Rédaction modèle 20/20 (charte Goudon + Bertault)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  /* ==================== CHAPITRE 5 — APPLICATIONS LINÉAIRES ==================== */
  S.CHAPTER_EXTRAS[5] = {
    methods: [
      {
        title: String.raw`Montrer que $f : E \to F$ est linéaire`,
        body: String.raw`Vérifie que $E$ et $F$ sont bien des EV, puis écris : « Soient $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$. Alors $f(\lambda x + \mu y) = \dots = \lambda f(x) + \mu f(y)$. » (Ou exprime $f$ comme composée/combinaison d'applications linéaires connues.)`
      },
      {
        title: String.raw`Écrire la matrice $[f]_{\mathcal{E}, \mathcal{F}}$`,
        body: String.raw`Calcule l'image $f(e_j)$ de **chaque vecteur de la base de départ $\mathcal{E}$**, exprime-la dans la **base d'arrivée $\mathcal{F}$**, et place ses coordonnées en **$j$-ième colonne**.`
      },
      {
        title: String.raw`Déterminer $\mathrm{Ker}(f)$ et tester l'injectivité`,
        body: String.raw`Résous $f(x) = 0_F$ par Gauss, paramètre l'ensemble des solutions, vérifie que la famille obtenue est libre et conclus. $f$ est injective ssi $\mathrm{Ker}(f) = \{0_E\}$.`
      },
      {
        title: String.raw`Déterminer $\mathrm{Ran}(f)$ et tester la surjectivité`,
        body: String.raw`Utilise $\mathrm{Ran}(f) = \mathrm{Span}(f(e_1),\dots,f(e_n))$ puis extrais une base via les pivots de Gauss (colonnes **d'origine** !). $f$ est surjective ssi $\mathrm{rank}(f) = \dim(F)$.`
      },
      {
        title: String.raw`Reconnaître un projecteur ou une symétrie`,
        body: String.raw`Vérifie $p^2 = p$ (projecteur sur $\mathrm{Ran}(p)$ parallèlement à $\mathrm{Ker}(p)$) ou $s^2 = \mathrm{Id}$ (symétrie par rapport à $\mathrm{Ker}(s - \mathrm{Id})$ parallèlement à $\mathrm{Ker}(s + \mathrm{Id})$).`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Mettre les coordonnées de $f(e_j)$ en **ligne** au lieu de les mettre en **colonne** dans $[f]_{\mathcal{E},\mathcal{F}}$.`,
        fix: String.raw`La $j$-ième **colonne** contient $f(e_j)$ exprimé dans $\mathcal{F}$ : $A \cdot e_j = C_j$.`,
        reflex: "Images de la base = COLONNES."
      },
      {
        trap: String.raw`Vérifier la linéarité sur un ensemble **affine** (ex. $P(t) = t^3 + xt^2 + yt + z$).`,
        fix: String.raw`Le vecteur nul n'appartient pas à cet ensemble ! Se placer sur l'EV $\mathbb{R}_3[t]$ puis restreindre le résultat (Partiel 2026 Ex. 1.4).`,
        reflex: "Vérifier d'abord que le domaine contient 0_E."
      },
      {
        trap: String.raw`Affirmer que $f(x,y) = (x+1, y)$ est linéaire.`,
        fix: String.raw`$f(0,0) = (1,0) \neq (0,0)$ : **contre-exemple instantané** !`,
        reflex: "Premier réflexe : calculer f(0)."
      },
      {
        trap: String.raw`Confondre $\mathrm{Ker}(f) \subset E$ et $\mathrm{Ran}(f) \subset F$.`,
        fix: String.raw`Le noyau vit dans l'espace de **départ**, l'image dans l'espace d'**arrivée**.`,
        reflex: "Ker ⊂ E (dim n), Ran ⊂ F (dim p)."
      },
      {
        trap: String.raw`Oublier la réciproque quand on montre $\mathrm{Ran}(A) = \mathrm{Span}(v)$.`,
        fix: String.raw`Montrer $\mathrm{Ran}(A) \subset \mathrm{Span}(v)$ **et** exhiber $u$ tel que $Au = v$ (ex. $u = v/\|v\|^2$).`,
        reflex: "Égalité d'ensembles = double inclusion."
      },
      {
        trap: String.raw`Confondre injectivité et bijectivité lorsque $\dim E \neq \dim F$.`,
        fix: String.raw`L'équivalence « injective $\iff$ surjective $\iff$ bijective » exige impérativement **$\dim E = \dim F$** (en dimension finie).`,
        reflex: "Comparer dim E et dim F avant de conclure."
      }
    ],
    exercises: [
      {
        id: "ch5-ex1",
        title: "Noyau, image et second membre (TD 5 Ex. 5)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soient $A = \begin{pmatrix} 1 & 1 & 2 & 1 \\ 1 & 1 & 5 & 4 \\ 3 & 3 & 9 & 6 \end{pmatrix}$ et $b = \begin{pmatrix} 3 \\ 6 \\ c \end{pmatrix}$.
1. Donner une base de $\mathrm{Ker}(A)$ et $\mathrm{rank}(A)$.
2. Pour quelle valeur de $c$ a-t-on $b \in \mathrm{Ran}(A)$ ?
3. Pour cette valeur de $c$, décrire l'ensemble des solutions de $Ax = b$.`,
        hint: String.raw`Échelonne $(A \mid b)$ : tu dois trouver $L_3 \leftarrow L_3 - 3L_1 - L_2$ donnant $c - 12$.`,
        solution: String.raw`**1 & 2.** Échelonnons la matrice augmentée $(A \mid b)$ :
$$\left(\begin{array}{cccc|c} 1 & 1 & 2 & 1 & 3 \\ 1 & 1 & 5 & 4 & 6 \\ 3 & 3 & 9 & 6 & c \end{array}\right) \underset{\substack{L_2 \leftarrow L_2 - L_1 \\ L_3 \leftarrow L_3 - 3L_1}}{\iff} \left(\begin{array}{cccc|c} 1 & 1 & 2 & 1 & 3 \\ 0 & 0 & 3 & 3 & 3 \\ 0 & 0 & 3 & 3 & c - 9 \end{array}\right) \underset{\substack{L_2 \leftarrow L_2/3 \\ L_3 \leftarrow L_3 - 3L_2}}{\iff} \left(\begin{array}{cccc|c} 1 & 1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 & c - 12 \end{array}\right).$$
La forme échelonnée de $A$ comporte $2$ pivots (colonnes $1$ et $3$), donc **$\mathrm{rank}(A) = 2$**.
Pour $Ax = 0$, les inconnues libres sont $x_2 = s$ et $x_4 = t$ ($s, t \in \mathbb{R}$) : $x_3 = -t$ et $x_1 = -s - 2(-t) - t = -s + t$.
Donc $\mathrm{Ker}(A) = \mathrm{Span}(u_1, u_2)$ avec $u_1 = (-1, 1, 0, 0)^\top$ et $u_2 = (1, 0, -1, 1)^\top$. Cette famille est libre (2e et 4e coordonnées), donc c'est une **base de $\mathrm{Ker}(A)$** (dim $2$, cohérent avec le théorème du rang : $4 - 2 = 2$).
Le système $Ax = b$ est compatible ssi $c - 12 = 0$, soit **$c = 12$**.

**3.** Pour $c = 12$, en fixant $s = t = 0$, on obtient la solution particulière $x_0 = (1, 0, 1, 0)^\top$ *(vérification : $1+2=3$, $1+5=6$, $3+9=12$)*. L'ensemble des solutions est :
$$\mathcal{S} = \bigl\{\,(1, 0, 1, 0)^\top + s(-1, 1, 0, 0)^\top + t(1, 0, -1, 1)^\top \mid s, t \in \mathbb{R}\,\bigr\}.$$`
      },
      {
        id: "ch5-ex2",
        title: "Endomorphisme $\\Delta(P) = P + P'$ sur $\\mathbb{R}_2[X]$ (TD 5 Ex. 22)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soit $\Delta : \mathbb{R}_2[X] \to \mathbb{R}_2[X]$ définie par $\Delta(P) = P + P'$.
1. Montrer que $\Delta$ est un endomorphisme de $\mathbb{R}_2[X]$ et écrire sa matrice $A$ dans la base canonique $\mathcal{B} = (1, X, X^2)$.
2. Montrer que $\Delta$ est bijective, calculer $A^{-1}$ et résoudre $\Delta(P) = 1 + X + 2X^2$.`,
        hint: String.raw`La matrice $A$ est triangulaire supérieure de diagonale $(1, 1, 1)$ : facile à inverser par remontée !`,
        solution: String.raw`**1.** Pour tous $P, Q \in \mathbb{R}_2[X]$ et $\lambda, \mu \in \mathbb{R}$, $\Delta(P) \in \mathbb{R}_2[X]$ et par linéarité de la dérivation, $\Delta(\lambda P + \mu Q) = (\lambda P + \mu Q) + (\lambda P' + \mu Q') = \lambda \Delta(P) + \mu \Delta(Q)$. Donc $\Delta$ est un endomorphisme de $\mathbb{R}_2[X]$.
Calculons l'image de la base canonique :
- $\Delta(1) = 1$,
- $\Delta(X) = X + 1$,
- $\Delta(X^2) = X^2 + 2X$.
D'où $A = [\Delta]_{\mathcal{B}} = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$.

**2.** $A$ est triangulaire supérieure, donc $\det(A) = 1 \cdot 1 \cdot 1 = 1 \neq 0$ : $A$ est inversible et $\Delta$ est **bijective**.
Pour $P = a + bX + cX^2$, $\Delta(P) = 1 + X + 2X^2 \iff \begin{cases} a + b = 1 \\ b + 2c = 1 \\ c = 2 \end{cases} \iff c = 2,\; b = -3,\; a = 4$.
L'unique solution est **$P(X) = 4 - 3X + 2X^2$** *(et $A^{-1} = \begin{pmatrix} 1 & -1 & 2 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}$)*.
*Vérification :* $(4 - 3X + 2X^2) + (-3 + 4X) = 1 + X + 2X^2$.`
      },
      {
        id: "ch5-ex3",
        title: "Projection & symétrie orthogonale $3 \\times 3$ (TD 5 Ex. 25)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $u \in \mathcal{L}(\mathbb{R}^3)$ de matrice $A = \frac{1}{3}\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}$ dans la base canonique.
1. Déterminer une base $\mathcal{B}_0$ de $\mathrm{Ker}(u)$ et une base $\mathcal{B}_1$ de $\mathrm{Ran}(u)$.
2. Montrer que $\mathbb{R}^3 = \mathrm{Ker}(u) \oplus \mathrm{Ran}(u)$ et déterminer la matrice de $u$ dans $\mathcal{B}' = (\mathcal{B}_0, \mathcal{B}_1)$.
3. Quelle est la nature géométrique de $u$ ? En déduire la matrice $S$ de la symétrie par rapport à $\mathrm{Ker}(u)$ parallèlement à $\mathrm{Ran}(u)$.`,
        hint: String.raw`Remarque que la somme de chaque ligne vaut $0$ : $(1,1,1)^\top \in \mathrm{Ker}(u)$ ! Calcule $A^2$.`,
        solution: String.raw`**1.** Résolvons $AX = 0 \iff \begin{cases} 2x - y - z = 0 \\ -x + 2y - z = 0 \\ -x - y + 2z = 0 \end{cases}$. En additionnant $L_1 + L_2 + L_3 = 0$, la 3e ligne est redondante. Avec $L_1 + 2L_2$, on obtient $3y - 3z = 0 \iff y = z$, puis $x = z$.
Donc $\mathrm{Ker}(u) = \mathrm{Span}(v_0)$ avec $\mathcal{B}_0 = (v_0)$, $v_0 = (1, 1, 1)^\top$ ($\dim = 1$).
Par le théorème du rang, $\mathrm{rank}(u) = 3 - 1 = 2$. Les deux premières colonnes $C_1 = \frac{1}{3}(2,-1,-1)^\top$ et $C_2 = \frac{1}{3}(-1,2,-1)^\top$ ne sont pas colinéaires, donc $\mathcal{B}_1 = ((2,-1,-1)^\top, (-1,2,-1)^\top)$ est une base de $\mathrm{Ran}(u)$.

**2.** Soit $w = (x,y,z)^\top \in \mathrm{Ker}(u) \cap \mathrm{Ran}(u)$. Alors $w = \lambda(1,1,1)^\top$ et, comme tout vecteur de $\mathrm{Ran}(u)$ vérifie $x + y + z = 0$, on obtient $3\lambda = 0 \implies \lambda = 0$, donc $w = 0$. Par Grassmann ($\dim = 1 + 2 = 3$), **$\mathbb{R}^3 = \mathrm{Ker}(u) \oplus \mathrm{Ran}(u)$**.
Vérifions $u(v_1) = v_1$ et $u(v_2) = v_2$ : par exemple $A(2,-1,-1)^\top = \frac{1}{3}(6,-3,-3)^\top = (2,-1,-1)^\top$ (de même pour $v_2$). Donc dans $\mathcal{B}' = (v_0, v_1, v_2)$, $[u]_{\mathcal{B}'} = \mathrm{diag}(0, 1, 1)$.

**3.** $u$ est la **projection orthogonale** sur le plan $\mathrm{Ran}(u) = \{x+y+z=0\}$ parallèlement à la droite $\mathrm{Ker}(u) = \mathrm{Span}((1,1,1)^\top)$ (car $v_0 \perp v_1$ et $v_0 \perp v_2$).
La symétrie $s$ par rapport à $\mathrm{Ker}(u)$ parallèlement à $\mathrm{Ran}(u)$ vaut $+\mathrm{Id}$ sur $\mathrm{Ker}(u)$ et $-\mathrm{Id}$ sur $\mathrm{Ran}(u)$, donc $s = \mathrm{Id} - 2u$, de matrice :
$$S = \mathbb{I}_3 - 2A = \frac{1}{3}\begin{pmatrix} -1 & 2 & 2 \\ 2 & -1 & 2 \\ 2 & 2 & -1 \end{pmatrix}.$$
*Vérification :* $S^2 = \mathbb{I}_3$ et $S(1,1,1)^\top = (1,1,1)^\top$.`
      },
      {
        id: "ch5-ex4",
        title: "Bijection d'évaluation & polynômes de Lagrange (TD 5 Ex. 16)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soient $a_0, \dots, a_n$ des réels deux à deux distincts. Considérons $\Phi : \mathbb{R}_n[X] \to \mathbb{R}^{n+1}$ définie par $\Phi(P) = (P(a_0), \dots, P(a_n))$.
1. Montrer que $\Phi$ est linéaire, injective, puis bijective.
2. En déduire l'existence et l'unicité d'une base $(L_0, \dots, L_n)$ de $\mathbb{R}_n[X]$ vérifiant $L_i(a_j) = \delta_{ij}$, et expliciter $L_i$.`,
        hint: String.raw`Un polynôme de degré $\le n$ possédant $n + 1$ racines distinctes est le polynôme nul !`,
        solution: String.raw`**1.** $\Phi$ est linéaire par linéarité de l'évaluation en chaque réel $a_j$.
- *Injectivité :* Soit $P \in \mathrm{Ker}(\Phi)$. Alors $P \in \mathbb{R}_n[X]$ admet les $n + 1$ racines deux à deux distinctes $a_0, \dots, a_n$. Or un polynôme non nul de degré $\le n$ a au plus $n$ racines ; donc $P = 0$. Ainsi $\mathrm{Ker}(\Phi) = \{0\}$ et $\Phi$ est **injective**.
- *Bijectivité :* Puisque $\dim(\mathbb{R}_n[X]) = n + 1 = \dim(\mathbb{R}^{n+1})$, une application linéaire injective entre deux espaces de même dimension finie est **bijective** (isomorphisme).

**2.** Notons $(e_0, \dots, e_n)$ la base canonique de $\mathbb{R}^{n+1}$. Par bijectivité de $\Phi$, il existe pour chaque $i \in \{0, \dots, n\}$ un **unique** polynôme $L_i = \Phi^{-1}(e_i) \in \mathbb{R}_n[X]$ tel que $L_i(a_j) = \delta_{ij}$ pour tout $j$. L'image d'une base par un isomorphisme étant une base, **$(L_0, \dots, L_n)$ est une base de $\mathbb{R}_n[X]$**.
Comme $L_i$ s'annule en les $n$ réels $a_j$ ($j \neq i$) et vaut $1$ en $a_i$ :
$$L_i(X) = \prod_{\substack{j=0 \\ j \neq i}}^{n} \frac{X - a_j}{a_i - a_j}.$$`
      },
      {
        id: "ch5-ex5",
        title: "Endomorphisme $\\mathrm{Ker}(u) \\cap \\mathrm{Ran}(u) = \\{0\\}$ (type poly Ch. 6)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soit $u \in \mathcal{L}(E)$ avec $E$ de dimension finie. Montrer l'équivalence :
$$\mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\} \iff E = \mathrm{Ker}(u) \oplus \mathrm{Ran}(u) \iff \mathrm{Ker}(u) = \mathrm{Ker}(u^2).$$`,
        hint: String.raw`Utilise le théorème du rang $\dim\mathrm{Ker}(u) + \dim\mathrm{Ran}(u) = \dim E$ et la caractérisation de $x \in \mathrm{Ker}(u^2)$.`,
        solution: String.raw`- **1re équivalence :** Par le théorème du rang, $\dim\mathrm{Ker}(u) + \dim\mathrm{Ran}(u) = \dim(E)$. Donc par la formule de Grassmann, $\dim(\mathrm{Ker}(u) + \mathrm{Ran}(u)) = \dim(E) - \dim(\mathrm{Ker}(u) \cap \mathrm{Ran}(u))$. Ainsi :
  $$\mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\} \iff \dim(\mathrm{Ker}(u) + \mathrm{Ran}(u)) = \dim(E) \text{ et } \mathrm{Ker}(u)\cap\mathrm{Ran}(u)=\{0_E\} \iff E = \mathrm{Ker}(u) \oplus \mathrm{Ran}(u).$$
- **Équivalence $\mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\} \iff \mathrm{Ker}(u) = \mathrm{Ker}(u^2)$ :**
  Notons d'abord que l'inclusion $\mathrm{Ker}(u) \subset \mathrm{Ker}(u^2)$ est toujours vraie (si $u(x)=0$, alors $u(u(x))=u(0)=0$).
  - ($\implies$) Supposons $\mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\}$, et soit $x \in \mathrm{Ker}(u^2)$. Alors $u(u(x)) = 0$, donc $u(x) \in \mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\}$. D'où $u(x) = 0$, c.-à-d. $x \in \mathrm{Ker}(u)$. Donc $\mathrm{Ker}(u^2) = \mathrm{Ker}(u)$.
  - ($\Longleftarrow$) Supposons $\mathrm{Ker}(u^2) = \mathrm{Ker}(u)$, et soit $y \in \mathrm{Ker}(u) \cap \mathrm{Ran}(u)$. Il existe $x \in E$ tel que $y = u(x)$, et $u(y) = 0$, donc $u^2(x) = 0$, soit $x \in \mathrm{Ker}(u^2) = \mathrm{Ker}(u)$. Ainsi $y = u(x) = 0$. Donc $\mathrm{Ker}(u) \cap \mathrm{Ran}(u) = \{0_E\}$.`
      }
    ]
  };

  /* ==================== CHAPITRE 6 — EV, BASES & CHANGEMENT DE BASE ==================== */
  S.CHAPTER_EXTRAS[6] = {
    methods: [
      {
        title: String.raw`Montrer qu'un ensemble $F$ est un SEV et trouver sa base`,
        body: String.raw`Vérifie $0_E \in F$ et stabilité par combinaison linéaire (ou écris $F$ comme $\mathrm{Ker}(f)$ ou $\mathrm{Span}$). Résous les équations, paramètre les variables libres, extrais les vecteurs et prouve qu'ils sont libres.`
      },
      {
        title: String.raw`Compléter une famille libre en base de $\mathbb{R}^n$`,
        body: String.raw`Écris les vecteurs en colonnes, ajoute les vecteurs de la base canonique $\mathcal{B}_{\mathrm{can}}$ à droite, échelonne : les $n$ colonnes contenant un pivot (pris dans la matrice **d'origine**) forment une base complétée.`
      },
      {
        title: String.raw`Calculer $\dim(F+G)$ et $\dim(F \cap G)$ (Grassmann)`,
        body: String.raw`Calcule $\dim F$ et $\dim G$, puis empile les bases de $F$ et $G$ en colonnes et échelonne pour obtenir $\dim(F+G)$. Déduis $\dim(F\cap G) = \dim F + \dim G - \dim(F+G)$.`
      },
      {
        title: String.raw`Montrer $E = F \oplus G$`,
        body: String.raw`En dimension finie, vérifie **deux des trois** conditions : (1) $F \cap G = \{0_E\}$, (2) $\dim F + \dim G = \dim E$, (3) $F + G = E$. (Toujours vérifier $F \cap G = \{0_E\}$ et la somme des dimensions !)`
      },
      {
        title: String.raw`Calculer $[f]_{\mathcal{B}'}$ sans inverser $P$ (méthode directe)`,
        body: String.raw`Si $\mathcal{B}' = (e'_1, \dots, e'_n)$ est simple (ex. Final Janv. 2026 Ex. 2(vi)), exprime d'abord la base canonique dans $\mathcal{B}'$, puis calcule $f(e'_j)$ dans $\mathcal{B}'$ et place-les en colonnes !`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Prendre les colonnes pivots de la matrice **échelonnée** pour base de $\mathrm{Ran}(A)$.`,
        fix: String.raw`Les opérations sur les lignes changent l'image ! Il faut prendre les colonnes correspondantes dans la matrice **$A$ d'origine**.`,
        reflex: "Échelonner repère les indices ; extraire dans A d'origine."
      },
      {
        trap: String.raw`Croire que si $\dim F + \dim G = \dim E$, alors $F \oplus G = E$.`,
        fix: String.raw`Faux sans vérifier $F \cap G = \{0_E\}$ ! Deux plans dans $\mathbb{R}^4$ peuvent être confondus.`,
        reflex: "Somme des dims = dim E ET intersection = {0}."
      },
      {
        trap: String.raw`Inverser $P$ et $P^{-1}$ dans la formule de changement de base.`,
        fix: String.raw`Pour $P = P_{\mathcal{E},\mathcal{E}'}$ (nouveaux vecteurs en colonnes), on a $X = PX'$ et **$A' = P^{-1}AP$**.`,
        reflex: "Retester sur e'_1 : P·e_1 = e'_1, puis P⁻¹ A P e_1 = P⁻¹ f(e'_1) = [f(e'_1)]_{ℰ'}."
      },
      {
        trap: String.raw`Utiliser $\dim(\mathrm{Ker}\,f) + \mathrm{rank}(f) = \dim(\text{arrivée})$.`,
        fix: String.raw`C'est toujours la dimension de l'espace de **départ** $E$ (nb de colonnes de $A$).`,
        reflex: "dim Ker(A) + rank(A) = nb de COLONNES."
      },
      {
        trap: String.raw`Dire qu'une famille est une base simplement parce qu'on a vérifié qu'elle est libre.`,
        fix: String.raw`Il faut ajouter explicitement l'argument de dimension (« libre de cardinal $n = \dim E$ ») ou prouver le caractère générateur.`,
        reflex: "Libre + bon cardinal = base."
      },
      {
        trap: String.raw`Oublier la vérification $0_E \in F$ lorsqu'on montre qu'un sous-ensemble est un SEV.`,
        fix: String.raw`L'ensemble vide est stable par CL mais n'est **pas** un SEV : toujours vérifier $0_E \in F$ d'abord !`,
        reflex: "1. 0_E ∈ F, 2. λu + v ∈ F."
      }
    ],
    exercises: [
      {
        id: "ch6-ex1",
        title: "SEV, bases, inclusion & intersection dans $\\mathbb{R}^4$ (TD 6 Ex. 5)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soient $E = \{(x,y,z,t)\in\mathbb{R}^4 : 2y = x,\; y + 3z + 2t = 0\}$ et $F = \{(x,y,z,t)\in\mathbb{R}^4 : x + z = y + t\}$.
1. Montrer que $E$ et $F$ sont des SEV de $\mathbb{R}^4$ et donner une base de chacun.
2. $E$ est-il inclus dans $F$ ? Déterminer une base de $E \cap F$.`,
        hint: String.raw`Paramètre $E$ par $(z, t)$ et $F$ par $(y, z, t)$. Pour $E \subset F$, teste un vecteur de la base de $E$ dans l'équation de $F$.`,
        solution: String.raw`**1.** $E$ et $F$ sont définis par des systèmes linéaires homogènes, donc ce sont des noyaux d'applications linéaires (d'où des SEV de $\mathbb{R}^4$).
- Pour $E$ : $x = 2y$ et $y = -3z - 2t$, donc $x = -6z - 4t$. Variables libres $z, t \in \mathbb{R}$ :
  $$(x,y,z,t) = z(-6,-3,1,0) + t(-4,-2,0,1).$$
  Ces deux vecteurs sont libres (3e et 4e coord.), donc base de $E$ : $\mathcal{B}_E = ((-6,-3,1,0), (-4,-2,0,1))$, $\dim E = 2$.
- Pour $F$ : $x = y - z + t$. Variables libres $y, z, t \in \mathbb{R}$ :
  $$\mathcal{B}_F = \bigl((1,1,0,0), (-1,0,1,0), (1,0,0,1)\bigr), \qquad \dim F = 3.$$

**2.** Testons $u_1 = (-6,-3,1,0) \in E$ dans l'équation $x - y + z - t = 0$ de $F$ : $-6 - (-3) + 1 - 0 = -2 \neq 0$, donc $u_1 \notin F$ et **$E \not\subset F$**.
Pour $E \cap F$, injectons $x = -6z - 4t$ et $y = -3z - 2t$ dans $x - y + z - t = 0$ :
$$(-6z - 4t) - (-3z - 2t) + z - t = -2z - 3t = 0 \iff z = -\frac{3}{2}t.$$
En posant $t = 2$, on obtient $z = -3$, $y = 5$, $x = 10$. Ainsi **$E \cap F = \mathrm{Span}((10, 5, -3, 2))$** (dim $1$).`
      },
      {
        id: "ch6-ex2",
        title: "Formule de Grassmann dans $\\mathbb{R}^4$ (TD 6 Ex. 19)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Dans $\mathbb{R}^4$, soient $F = \mathrm{Span}(f_1, f_2, f_3)$ avec $f_1 = (1,0,1,0)$, $f_2 = (1,1,0,1)$, $f_3 = (1,2,0,1)$, et $G = \mathrm{Span}(g_1, g_2, g_3, g_4)$ avec $g_1 = (1,2,-1,2)$, $g_2 = (0,0,1,0)$, $g_3 = (1,3,-2,3)$, $g_4 = (0,1,0,1)$.
Déterminer $\dim F$, $\dim G$, $\dim(F+G)$ et $\dim(F\cap G)$, puis vérifier la formule de Grassmann.`,
        hint: String.raw`Vérifie par Gauss la liberté de $(f_1, f_2, f_3)$ et remarque des relations simples entre les $g_i$ ($g_4 = g_3 - g_1 + g_2$ ?).`,
        solution: String.raw`**Dimension de $F$ :** Échelonnons la matrice $(f_1 \mid f_2 \mid f_3)$ :
$$\begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix} \underset{L_3 \leftarrow L_3 - L_1}{\iff} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & -1 & -1 \\ 0 & 1 & 1 \end{pmatrix} \underset{\substack{L_3 \leftarrow L_3 + L_2 \\ L_4 \leftarrow L_4 - L_2}}{\iff} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & -1 \end{pmatrix}.$$
Trois pivots (après $L_4 \leftarrow L_4 + L_3$), donc **$\dim F = 3$**. *(Équation de $F$ : $y = t$ ? Non, $f_1, f_2$ vérifient $y = t$ mais $f_3$ a $y=2, t=1$ : pas d'équation triviale si vite !)*

**Dimension de $G$ :** Remarquons que $g_1 = (1,2,-1,2)$, $g_2 = (0,0,1,0)$, $g_4 = (0,1,0,1)$ vérifient $g_3 = g_1 + g_4 - g_2$ *(vérification : $(1,2,-1,2)+(0,1,0,1)-(0,0,1,0) = (1,3,-2,3) = g_3$)*. De plus, $(g_1, g_2, g_4)$ est libre (car $\alpha g_1 + \beta g_2 + \gamma g_4 = 0 \implies \alpha = 0$ sur coord. 1, $\gamma = 0$ sur coord. 2, $\beta = 0$ sur coord. 3). Donc **$\dim G = 3$**.

**Somme $F + G$ :** Les vecteurs $f_1, f_2, f_3$ et $g_2$ suffisent à engendrer $\mathbb{R}^4$ ? Testons si $g_2 = (0,0,1,0) \in F$ : $\alpha f_1 + \beta f_2 + \gamma f_3 = (0,0,1,0)$ donne $\alpha = 1$ (coord. 3), $\beta + \gamma = -1$ (coord. 1), $\beta + 2\gamma = 0$ (coord. 2) $\implies \gamma = 1, \beta = -2$, et coord. 4 : $\beta + \gamma = -1 \neq 0$ ! Donc $g_2 \notin F$, et comme $\dim F = 3$, $\dim(F + G) = 4$ (**$F + G = \mathbb{R}^4$**).

**Intersection :** Par la formule de Grassmann, **$\dim(F \cap G) = \dim F + \dim G - \dim(F + G) = 3 + 3 - 4 = 2$**.`
      },
      {
        id: "ch6-ex3",
        title: "Somme directe paramétrée dans $\\mathbb{R}^3$ (TD 6 Ex. 20i)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Dans $\mathbb{R}^3$, soient $F = \{(x,y,z) : x + 2y + z = 0,\; x - z = 0\}$ et $G = \mathrm{Span}((1, a, b))$. Pour quels couples $(a, b) \in \mathbb{R}^2$ les SEV $F$ et $G$ sont-ils en somme directe ?`,
        hint: String.raw`$F$ est une droite : $F \cap G = \{0\}$ ssi le vecteur directeur $(1, a, b)$ n'appartient pas à $F$.`,
        solution: String.raw`Déterminons $F$ : $x = z$ et $2x + 2y = 0 \iff y = -x$. Donc $F = \mathrm{Span}(u)$ avec $u = (1, -1, 1)^\top$ ($\dim F = 1$).
Par ailleurs, $(1, a, b)^\top \neq 0$, donc $\dim G = 1$.
Deux droites sont en somme directe ssi elles ne sont pas confondues, c.-à-d. ssi $(1, a, b) \notin F$ :
$$(1, a, b) \in F \iff \begin{cases} 1 + 2a + b = 0 \\ 1 - b = 0 \end{cases} \iff \begin{cases} b = 1 \\ a = -1 \end{cases}.$$
Ainsi, $F$ et $G$ sont en somme directe si et seulement si **$(a, b) \neq (-1, 1)$**. *(Dans ce cas $\dim(F \oplus G) = 2 < 3$, donc ils ne sont pas supplémentaires dans $\mathbb{R}^3$.)*`
      },
      {
        id: "ch6-ex4",
        title: "Changement de base & relation $A = PTP^{-1}$ (TD 5 Ex. 24)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $f \in \mathcal{L}(\mathbb{R}^3)$ de matrice $A = \begin{pmatrix} -2 & -1 & 2 \\ -15 & -6 & 11 \\ -14 & -6 & 11 \end{pmatrix}$ dans la base canonique $\mathcal{B}$. Posons $u = (1,1,2)^\top$, $v = (0,3,2)^\top$, $w = (0,0,1)^\top$.
1. Montrer que $\mathcal{B}' = (u, v, w)$ est une base de $\mathbb{R}^3$ et donner $P = P_{\mathcal{B},\mathcal{B}'}$.
2. Déterminer la matrice $T = [f]_{\mathcal{B}'}$ et préciser la relation entre $A, P, T$.`,
        hint: String.raw`$P$ est triangulaire inférieure de diagonale $(1, 3, 1)$, donc $\det(P) = 3 \neq 0$. Calcule $Au, Av, Aw$ directement !`,
        solution: String.raw`**1.** Formons la matrice $P = (u \mid v \mid w) = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 3 & 0 \\ 2 & 2 & 1 \end{pmatrix}$. C'est une matrice triangulaire inférieure, donc $\det(P) = 1 \cdot 3 \cdot 1 = 3 \neq 0$. Ainsi $\mathcal{B}' = (u, v, w)$ est une **base de $\mathbb{R}^3$**, et $P = P_{\mathcal{B},\mathcal{B}'}$.

**2.** Calculons les images des vecteurs de $\mathcal{B}'$ et exprimons-les dans $\mathcal{B}'$ :
- $Au = (-2-1+4,\; -15-6+22,\; -14-6+22)^\top = (1, 1, 2)^\top = u$.
- $Av = (-3+4,\; -18+22,\; -18+22)^\top = (1, 4, 4)^\top = u + v$.
- $Aw = (2, 11, 11)^\top = 2u + 3v + w$ *(vérification : $2(1,1,2)+3(0,3,2)+(0,0,1) = (2,11,11)$)*.
Donc **$T = [f]_{\mathcal{B}'} = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$**.
*Vérification de la trace :* $\mathrm{Tr}(A) = -2-6+11 = 3 = \mathrm{Tr}(T)$.
La formule de changement de base s'écrit **$T = P^{-1}AP$**, soit **$A = PTP^{-1}$**.`
      },
      {
        id: "ch6-ex5",
        title: "Construction d'une base pour $E_5 = \\{P \\in \\mathbb{R}_2[X] : P(1)=P'(1)=0\\}$ & suites (TD 6 Ex. 8/11)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`1. Montrer que $E_5 = \{P \in \mathbb{R}_2[X] : P(1) = P'(1) = 0\}$ est un SEV de $\mathbb{R}_2[X]$ et donner une base et sa dimension.
2. Les ensembles suivants de suites complexes sont-ils des SEV de $\mathbb{C}^{\mathbb{N}}$ ?
   - $L = \{(u_n)_{n\in\mathbb{N}} : \forall n \in \mathbb{N},\; u_{n+2} = u_{n+1} + u_n\}$ (suites de Fibonacci),
   - $O = \{(u_n)_{n\in\mathbb{N}} : \exists N \in \mathbb{N},\; u_N = 0\}$.`,
        hint: String.raw`Pour $E_5$, $1$ est racine double ! Pour $O$, teste la somme de deux suites qui s'annulent à des rangs différents.`,
        solution: String.raw`**1.** L'application $\Psi : P \mapsto (P(1), P'(1))$ de $\mathbb{R}_2[X]$ dans $\mathbb{R}^2$ est linéaire, et $E_5 = \mathrm{Ker}(\Psi)$, donc **$E_5$ est un SEV de $\mathbb{R}_2[X]$**.
Pour $P \in \mathbb{R}_2[X]$, $P(1) = P'(1) = 0 \iff 1$ est racine d'ordre au moins $2$ de $P$, c.-à-d. $(X - 1)^2$ divise $P$. Comme $\deg P \le 2$, il existe $\alpha \in \mathbb{R}$ tel que $P(X) = \alpha(X - 1)^2$.
Ainsi $E_5 = \mathrm{Span}((X - 1)^2)$, de **base $((X - 1)^2)$** et de **dimension $1$** *(car $(X-1)^2 \neq 0$)*.

**2.**
- **$L$ est un SEV de $\mathbb{C}^{\mathbb{N}}$ :** La suite nulle vérifie $0 = 0 + 0$ donc $0 \in L$. Soient $(u_n), (v_n) \in L$ et $\lambda \in \mathbb{C}$. Pour tout $n \in \mathbb{N}$, $(\lambda u_{n+2} + v_{n+2}) = \lambda(u_{n+1} + u_n) + (v_{n+1} + v_n) = (\lambda u_{n+1} + v_{n+1}) + (\lambda u_n + v_n)$. Donc $\lambda u + v \in L$.
- **$O$ n'est PAS un SEV de $\mathbb{C}^{\mathbb{N}}$ :** Contre-exemple : posons $u = (0, 1, 1, 1, \dots)$ ($u_0 = 0 \implies u \in O$) et $v = (1, 0, 1, 1, \dots)$ ($v_1 = 0 \implies v \in O$). Leur somme $u + v = (1, 1, 2, 2, \dots)$ ne s'annule en aucun rang, donc $u + v \notin O$.`
      }
    ]
  };

  /* ==================== CHAPITRE 7 — RÉDUCTION ==================== */
  S.CHAPTER_EXTRAS[7] = {
    methods: [
      {
        title: String.raw`Diagonaliser une matrice $A$ (procédure standard Goudon)`,
        body: String.raw`1) Calcule et factorise $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$. 2) Résous $(A - \lambda_j \mathbb{I})X = 0$ pour chaque vp. 3) Compare $n_j = \dim E_{\lambda_j}$ et $\alpha_j$ (ou $\sum n_j = n$). 4) Écris $P$ et $D$ dans le **même ordre** ($P^{-1}AP = D$) et vérifie $AP = PD$ et $\mathrm{Tr}(D) = \mathrm{Tr}(A)$.`
      },
      {
        title: String.raw`Trouver les vp d'une matrice de rang 1 ou symétrique rapidement`,
        body: String.raw`Si $\mathrm{rank}(A) = 1$, $0$ est vp d'ordre géométrique $n-1$ et la dernière vp vaut **$\mathrm{Tr}(A)$** ! Si une vp $\lambda_1$ de multiplicité $2$ est connue en dim 3, la 3e vaut $\mathrm{Tr}(A) - 2\lambda_1$.`
      },
      {
        title: String.raw`Calculer $A^n$ et $e^{tA}$ après diagonalisation`,
        body: String.raw`Si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$ (avec $D^n = \mathrm{diag}(\lambda_1^n,\dots,\lambda_n^n)$) et $e^{tA} = P\,\mathrm{diag}(e^{t\lambda_1},\dots,e^{t\lambda_n})\,P^{-1}$. Ne jamais appliquer cette formule si $A$ n'est pas diagonalisable !`
      },
      {
        title: String.raw`Tester si deux matrices $A$ et $B$ sont semblables`,
        body: String.raw`Vérifie d'abord les invariants : $\mathrm{Tr}$, $\det$, $\chi_A = \chi_B$, et **dimensions des sous-espaces propres** $\dim E_\lambda$. (Avoir le même $\chi_A$ ne suffit **pas** : une diagonalisable et une non diagonalisable ne sont jamais semblables !)`
      },
      {
        title: String.raw`Trigonaliser / Jordaniser et calculer $A^n$ via Dunford`,
        body: String.raw`Si $n_j < \alpha_j$, cherche une chaîne de Jordan $(A - \lambda \mathbb{I})w = v$ ($v \in E_\lambda \setminus \{0\}$) pour obtenir $J = D + N$ avec $DN = ND$ et $N$ nilpotente. Calcule $J^n = \sum \binom{n}{k} D^{n-k} N^k$ puis $A^n = P J^n P^{-1}$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Définir un vecteur propre comme « $v$ tel que $Av = \lambda v$ ».`,
        fix: String.raw`Le vecteur nul $0$ vérifie toujours $A0 = \lambda 0$ ! Il faut impérativement préciser **$v \neq 0$**.`,
        reflex: "Vecteur propre = NON NUL."
      },
      {
        trap: String.raw`Inverser l'ordre des colonnes de $P$ et des valeurs propres dans $D$.`,
        fix: String.raw`La $j$-ième colonne de $P$ doit être un vecteur propre associé à la $j$-ième valeur propre $\lambda_j$ de $D$.`,
        reflex: "Vérifier systématiquement AP = PD."
      },
      {
        trap: String.raw`Écrire $A = P^{-1}DP$ au lieu de $P^{-1}AP = D$ (i.e. $A = PDP^{-1}$).`,
        fix: String.raw`Avec $P$ contenant les vecteurs propres en colonnes : $AP = PD \iff P^{-1}AP = D \iff A = PDP^{-1}$.`,
        reflex: "Retrouver le sens à partir de AP = PD !"
      },
      {
        trap: String.raw`Croire que $\chi_A = \chi_B$ implique $A$ et $B$ semblables.`,
        fix: String.raw`Ex. $\mathbb{I}_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont même $\chi = (1-\lambda)^2$ mais ne sont pas semblables.`,
        reflex: "Comparer aussi les dimensions des espaces propres."
      },
      {
        trap: String.raw`Appliquer le théorème spectral à une matrice symétrique à coefficients **complexes**.`,
        fix: String.raw`Sur $\mathbb{C}$, il faut $A^\star = A$ (hermitienne). Contre-exemple (erratum Cours 8 p. 168) : $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$.`,
        reflex: "Spectral = symétrique RÉELLE (ou hermitienne)."
      },
      {
        trap: String.raw`Oublier le facteur $(-1)^n$ dans Cayley-Hamilton ou la convention $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$.`,
        fix: String.raw`En dim 3, $\det(A - \lambda\mathbb{I}) = -\lambda^3 + \mathrm{Tr}(A)\lambda^2 - \dots + \det(A)$. *(Les racines restent identiques.)*`,
        reflex: "Contrôler le terme constant : χ_A(0) = det(A)."
      }
    ],
    exercises: [
      {
        id: "ch7-ex1",
        title: "Même polynôme caractéristique, semblables ? (TD 7 Ex. 3)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soient $A = \begin{pmatrix} 1 & -3 & 3 \\ 3 & -5 & 3 \\ 6 & -6 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} -3 & 1 & -1 \\ -7 & 5 & -1 \\ -6 & 6 & -2 \end{pmatrix}$.
1. Montrer que $A$ et $B$ ont le même polynôme caractéristique $\chi_A(\lambda) = \chi_B(\lambda) = -(\lambda - 4)(\lambda + 2)^2$.
2. Les matrices $A$ et $B$ sont-elles diagonalisables ? Sont-elles semblables ?`,
        hint: String.raw`Calcule $\mathrm{rank}(A + 2\mathbb{I}_3)$ et $\mathrm{rank}(B + 2\mathbb{I}_3)$ : c'est ultra rapide !`,
        solution: String.raw`**1.** Pour $A$, calculons $A + 2\mathbb{I}_3 = \begin{pmatrix} 3 & -3 & 3 \\ 3 & -3 & 3 \\ 6 & -6 & 6 \end{pmatrix}$. Les trois lignes sont proportionnelles à $(1,-1,1)$, donc **$\mathrm{rank}(A + 2\mathbb{I}_3) = 1$** et $\dim E_{-2}(A) = 3 - 1 = 2$. Ainsi $-2$ est vp de multiplicité algébrique $\ge 2$. La trace valant $\mathrm{Tr}(A) = 1 - 5 + 4 = 0$, la 3e vp vaut $0 - 2(-2) = 4$. D'où **$\chi_A(\lambda) = -(\lambda - 4)(\lambda + 2)^2$**.
Pour $B$, calculons $B + 2\mathbb{I}_3 = \begin{pmatrix} -1 & 1 & -1 \\ -7 & 7 & -1 \\ -6 & 6 & 0 \end{pmatrix}$ : $L_2 - L_1$ donne $(-6,6,0) = L_3$, donc **$\mathrm{rank}(B + 2\mathbb{I}_3) = 2$** et $\dim E_{-2}(B) = 3 - 2 = 1$. De plus $B(1,1,0)^\top = (-2,-2,0)^\top = -2(1,1,0)^\top$, et $\chi_B(\lambda) = \det(B - \lambda\mathbb{I}_3)$ : en faisant $C_2 \leftarrow C_2 + C_1$ :
$$\chi_B(\lambda) = \begin{vmatrix} -3-\lambda & -2-\lambda & -1 \\ -7 & -2-\lambda & -1 \\ -6 & 0 & -2-\lambda \end{vmatrix} \underset{L_2 \leftarrow L_2 - L_1}{=} \begin{vmatrix} -3-\lambda & -2-\lambda & -1 \\ \lambda-4 & 0 & 0 \\ -6 & 0 & -2-\lambda \end{vmatrix} = -(\lambda - 4)(\lambda + 2)^2.$$

**2.**
- Pour $A$ : $\dim E_{-2}(A) = 2 = \alpha_{-2}$ et $\dim E_4(A) = 1 = \alpha_4$, donc **$A$ est diagonalisable**.
- Pour $B$ : $\dim E_{-2}(B) = 1 < 2 = \alpha_{-2}$, donc **$B$ n'est pas diagonalisable**.
Deux matrices semblables étant simultanément diagonalisables ou non, **$A$ et $B$ ne sont pas semblables**.`
      },
      {
        id: "ch7-ex2",
        title: "Diagonalisation orthogonale d'une symétrique réelle (TD 7 Ex. 13)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $A = \begin{pmatrix} 5 & -1 & 2 \\ -1 & 5 & 2 \\ 2 & 2 & 2 \end{pmatrix}$.
1. Justifier que $A$ est diagonalisable en base orthonormée.
2. Déterminer ses valeurs propres et une base orthonormée de vecteurs propres.
3. Écrire $P$ orthogonale et $D$ diagonale telles que $A = PDP^\top$.`,
        hint: String.raw`Calcule $A(1, -1, 0)^\top$ pour trouver immédiatement une première valeur propre $\lambda = 6$ !`,
        solution: String.raw`**1.** $A \in \mathcal{M}_3(\mathbb{R})$ et $A^\top = A$ : $A$ est **symétrique réelle**. D'après le théorème spectral, elle est diagonalisable dans une base orthonormée de $\mathbb{R}^3$.

**2.** Observons que $A - 6\mathbb{I}_3 = \begin{pmatrix} -1 & -1 & 2 \\ -1 & -1 & 2 \\ 2 & 2 & -4 \end{pmatrix}$ est de **rang $1$** (lignes proportionnelles à $(1, 1, -2)$).
Donc **$6$ est valeur propre** d'ordre géométrique $3 - 1 = 2$, d'espace propre :
$$E_6 = \{(x,y,z)\in\mathbb{R}^3 : x + y - 2z = 0\} = \mathrm{Span}\bigl(u_1 = (1,-1,0)^\top,\; u_2 = (1,1,1)^\top\bigr).$$
Remarquons que $(u_1 | u_2) = 1 - 1 + 0 = 0$ : la base $(u_1, u_2)$ de $E_6$ est déjà **orthogonale** !
En normalisant : $q_1 = \frac{1}{\sqrt{2}}(1,-1,0)^\top$ et $q_2 = \frac{1}{\sqrt{3}}(1,1,1)^\top$.
Par la trace, la 3e valeur propre vaut $\lambda_3 = \mathrm{Tr}(A) - 2(6) = 12 - 12 = \mathbf{0}$.
Ainsi $\chi_A(\lambda) = -\lambda(\lambda - 6)^2$. Comme $A$ est symétrique, $E_0 = E_6^\perp = \mathrm{Span}((1,1,-2)^\top)$ *(vérification : $A(1,1,-2)^\top = (0,0,0)^\top$)*. Normalisons : $q_3 = \frac{1}{\sqrt{6}}(1,1,-2)^\top$.

**3.** La famille $(q_1, q_2, q_3)$ est une **BON de vecteurs propres**. En posant :
$$P = \begin{pmatrix} 1/\sqrt{2} & 1/\sqrt{3} & 1/\sqrt{6} \\ -1/\sqrt{2} & 1/\sqrt{3} & 1/\sqrt{6} \\ 0 & 1/\sqrt{3} & -2/\sqrt{6} \end{pmatrix}, \qquad D = \begin{pmatrix} 6 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 0 \end{pmatrix},$$
on a $P^\top P = \mathbb{I}_3$ et **$A = PDP^\top$**. *(Géométriquement, $\frac{1}{6}A$ est la projection orthogonale sur le plan $x + y - 2z = 0$.)*`
      },
      {
        id: "ch7-ex3",
        title: "Puissances $A^n$ et exponentielle $e^{tA}$",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.
1. Diagonaliser $A$ ($A = PDP^{-1}$).
2. Calculer $A^n$ pour tout $n \in \mathbb{N}$ et $e^{tA}$ pour tout $t \in \mathbb{R}$.
3. Résoudre le système différentiel $X'(t) = AX(t)$ avec $X(0) = \begin{pmatrix} 2 \\ 0 \end{pmatrix}$.`,
        hint: String.raw`Valeurs propres $1$ et $3$ ; $A$ est symétrique réelle donc on peut choisir $P$ orthogonale !`,
        solution: String.raw`**1.** $\chi_A(\lambda) = (2-\lambda)^2 - 1 = (\lambda - 1)(\lambda - 3)$. Les deux valeurs propres réelles distinctes sont **$1$** et **$3$** : $A$ est diagonalisable (et symétrique réelle).
- $E_1 = \mathrm{Ker}(A - \mathbb{I}_2) = \mathrm{Span}((1,-1)^\top)$,
- $E_3 = \mathrm{Ker}(A - 3\mathbb{I}_2) = \mathrm{Span}((1,1)^\top)$.
Posons $P = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ ($\det P = 2$, $P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$) et $D = \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$. On vérifie $AP = \begin{pmatrix} 1 & 3 \\ -1 & 3 \end{pmatrix} = PD$, donc **$A = PDP^{-1}$**.

**2.** Pour tout $n \in \mathbb{N}$ :
$$A^n = PD^n P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 3^n \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{pmatrix}.$$
De même, pour tout $t \in \mathbb{R}$ :
$$e^{tA} = Pe^{tD}P^{-1} = \frac{1}{2}\begin{pmatrix} e^{3t} + e^t & e^{3t} - e^t \\ e^{3t} - e^t & e^{3t} + e^t \end{pmatrix}.$$

**3.** L'unique solution est $X(t) = e^{tA} X(0) = e^{tA}\begin{pmatrix} 2 \\ 0 \end{pmatrix} = \begin{pmatrix} e^{3t} + e^t \\ e^{3t} - e^t \end{pmatrix}$.
*Vérification :* $X(0) = (2, 0)^\top$ et $X'(t) = (3e^{3t}+e^t,\; 3e^{3t}-e^t)^\top = AX(t)$.`
      },
      {
        id: "ch7-ex4",
        title: "Non diagonalisable, Cayley-Hamilton & $B^{-1}$ (TD 7 Ex. 8b–d)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $B = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & -1 & 1 \end{pmatrix}$.
1. Calculer $\chi_B(\lambda) = \det(B - \lambda\mathbb{I}_3)$ et vérifier $B^3 - 3B^2 + 3B - \mathbb{I}_3 = 0$.
2. En déduire que $B$ est inversible et calculer $B^{-1}$.
3. Montrer que $B$ n'est pas diagonalisable.`,
        hint: String.raw`Développe $\det(B - \lambda\mathbb{I}_3)$ selon la 1re ligne : tu obtiens $(1-\lambda)^3$.`,
        solution: String.raw`**1.** Calculons $\chi_B(\lambda) = \begin{vmatrix} 1-\lambda & 1 & 0 \\ 1 & 1-\lambda & 1 \\ 0 & -1 & 1-\lambda \end{vmatrix}$ selon la 1re ligne :
$$\chi_B(\lambda) = (1-\lambda)\bigl((1-\lambda)^2 + 1\bigr) - 1(1-\lambda) = (1-\lambda)^3 = -\lambda^3 + 3\lambda^2 - 3\lambda + 1.$$
D'après le théorème de Cayley-Hamilton, $\chi_B(B) = 0$, soit $B^3 - 3B^2 + 3B - \mathbb{I}_3 = 0$.
*(Vérification directe : $N = B - \mathbb{I}_3 = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & -1 & 0 \end{pmatrix}$ vérifie $N^2 = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ -1 & 0 & -1 \end{pmatrix}$ et $N^3 = 0$.)*

**2.** De $B(B^2 - 3B + 3\mathbb{I}_3) = \mathbb{I}_3$, on conclut que $B$ est **inversible** et :
$$B^{-1} = B^2 - 3B + 3\mathbb{I}_3 = (\mathbb{I}_3 + N)^2 - 3(\mathbb{I}_3 + N) + 3\mathbb{I}_3 = \mathbb{I}_3 - N + N^2 = \begin{pmatrix} 2 & -1 & 1 \\ -1 & 1 & -1 \\ -1 & 1 & 0 \end{pmatrix}.$$
*Vérification :* $BB^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.

**3.** L'unique valeur propre de $B$ est $\lambda = 1$ (multiplicité algébrique $3$). Or $B - \mathbb{I}_3 = N \neq 0$, donc $\mathrm{rank}(B - \mathbb{I}_3) \ge 1$ (en fait $2$), d'où $\dim E_1 = 3 - 2 = 1 < 3$. Donc **$B$ n'est pas diagonalisable**.`
      },
      {
        id: "ch7-ex5",
        title: "Jordanisation $3 \\times 3$ & puissances $A^n$ (TD 7 Ex. 21)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soit $A = \begin{pmatrix} 8 & -1 & -5 \\ -2 & 3 & 1 \\ 4 & -1 & -1 \end{pmatrix}$.
1. Calculer $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}_3)$ et montrer que $A$ n'est pas diagonalisable.
2. Trouver une matrice inversible $P$ telle que $P^{-1}AP = J = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 4 & 1 \\ 0 & 0 & 4 \end{pmatrix}$.
3. En déduire $A^n$ pour tout $n \in \mathbb{N}$.`,
        hint: String.raw`Valeurs propres $2$ (simple) et $4$ (double). Cherche $v_3 \in \mathbb{R}^3$ tel que $(A - 4\mathbb{I}_3)v_3 = v_2$ avec $v_2 \in E_4 \setminus \{0\}$.`,
        solution: String.raw`**1.** On remarque $A(1,1,1)^\top = (2,2,2)^\top = 2(1,1,1)^\top$, donc $\lambda_1 = 2$ est vp. Calculons $A - 4\mathbb{I}_3 = \begin{pmatrix} 4 & -1 & -5 \\ -2 & -1 & 1 \\ 4 & -1 & -5 \end{pmatrix}$ : les lignes $L_1$ et $L_3$ sont égales, donc $\mathrm{rank}(A - 4\mathbb{I}_3) = 2$ ($\dim E_4 = 1$).
Par la trace, $\mathrm{Tr}(A) = 10 = 2 + 4 + 4$, donc **$\chi_A(\lambda) = -(\lambda - 2)(\lambda - 4)^2$**.
Comme $\dim E_4 = 1 < 2 = \alpha_4$, **$A$ n'est pas diagonalisable**.

**2.**
- $E_2 = \mathrm{Span}(v_1)$ avec $v_1 = (1, 1, 1)^\top$.
- $(A - 4\mathbb{I}_3)X = 0 \iff 4x - y - 5z = 0$ et $-2x - y + z = 0 \iff x = z$ et $y = -z$, donc $E_4 = \mathrm{Span}(v_2)$ avec $v_2 = (1, -1, 1)^\top$.
- Cherchons $v_3 = (x, y, z)^\top$ tel que $(A - 4\mathbb{I}_3)v_3 = v_2$ : $\begin{cases} 4x - y - 5z = 1 \\ -2x - y + z = -1 \end{cases}$. En choisissant $z = 0$, on obtient $6x = 2 \implies x = \frac{1}{3}$ et $y = \frac{1}{3}$ ; pour éviter les fractions, remplaçons $v_2$ par $(3, -3, 3)^\top$ et $v_3 = (1, 1, 0)^\top$ *(vérification : $(A-4\mathbb{I}_3)(1,1,0)^\top = (3,-3,3)^\top = v_2$)*.
Posons $P = \begin{pmatrix} 1 & 3 & 1 \\ 1 & -3 & 1 \\ 1 & 3 & 0 \end{pmatrix}$ ($\det P = 6 \neq 0$, base de $\mathbb{R}^3$), d'inverse $P^{-1} = \frac{1}{6}\begin{pmatrix} -3 & 3 & 6 \\ 1 & -1 & 0 \\ 6 & 0 & -6 \end{pmatrix}$. Alors **$P^{-1}AP = J = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 4 & 1 \\ 0 & 0 & 4 \end{pmatrix}$**.

**3.** Écrivons $J = D + N$ avec $D = \mathrm{diag}(2, 4, 4)$ et $N = E_{23}$ ($N^2 = 0$, $DN = ND$). Par le binôme, pour tout $n \in \mathbb{N}$ ($n \ge 1$) :
$$J^n = D^n + nD^{n-1}N = \begin{pmatrix} 2^n & 0 & 0 \\ 0 & 4^n & n4^{n-1} \\ 0 & 0 & 4^n \end{pmatrix},$$
d'où **$A^n = P J^n P^{-1}$**. *(Vérification pour $n = 0$ : $J^0 = \mathbb{I}_3$, $A^0 = \mathbb{I}_3$.)*`
      }
    ]
  };

  /* ==================== CHAPITRE 8 — GÉOMÉTRIE EUCLIDIENNE ==================== */
  S.CHAPTER_EXTRAS[8] = {
    methods: [
      {
        title: String.raw`Montrer qu'une forme est un produit scalaire sur $\mathbb{R}^n$ ou $\mathbb{R}_k[X]$`,
        body: String.raw`Vérifie les 3 propriétés : (1) **symétrie** $(x|y) = (y|x)$, (2) **linéarité à gauche** (donc bilinéarité par symétrie), (3) **positivité** $(x|x) \ge 0$ et **séparation** $(x|x) = 0 \implies x = 0$.`
      },
      {
        title: String.raw`Orthonormaliser une famille libre par Gram-Schmidt`,
        body: String.raw`Normalise $u_1$ en $q_1 = \frac{u_1}{\|u_1\|}$. Puis pour chaque $k$, calcule $\tilde{q}_{k+1} = u_{k+1} - \sum_{j=1}^k (u_{k+1}|q_j)q_j$ (toujours avec les **$q_j$ déjà normalisés** !), vérifie l'orthogonalité, puis normalise $q_{k+1} = \frac{\tilde{q}_{k+1}}{\|\tilde{q}_{k+1}\|}$.`
      },
      {
        title: String.raw`Déterminer un système d'équations de $F^\perp$`,
        body: String.raw`Si $(v_1, \dots, v_p)$ est une base (ou famille génératrice) de $F$, alors $x \in F^\perp \iff \begin{cases} (x|v_1) = 0 \\ \vdots \\ (x|v_p) = 0 \end{cases}$. C'est exactement $\mathrm{Ker}(M^\top)$ où $M = (v_1 \mid \dots \mid v_p)$ !`
      },
      {
        title: String.raw`Projeter orthogonalement $x$ sur $G$ & calculer $d(x, G)$`,
        body: String.raw`Obtiens une BON $(q_1, \dots, q_p)$ de $G$. Calcule $P_G(x) = \sum_{j=1}^p (x|q_j)q_j$ (ou $P_G(x) = QQ^\top x$). Vérifie que $(x - P_G(x)) \perp q_j$ pour tout $j$. La distance vaut $\|x - P_G(x)\|$.`
      },
      {
        title: String.raw`Passer d'une forme quadratique $q$ à sa matrice symétrique $A$`,
        body: String.raw`Les termes carrés $a_i x_i^2$ vont sur la diagonale ($A_{ii} = a_i$). Les termes croisés $b_{ij} x_i x_j$ ($i \neq j$) sont **divisés par $2$** et répartis symétriquement : $A_{ij} = A_{ji} = \frac{b_{ij}}{2}$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Oublier le **conjugué** dans le produit scalaire hermitien sur $\mathbb{C}^n$.`,
        fix: String.raw`$(x|y) = \sum_{j=1}^n x_j \overline{y_j}$. Vérifier que $(x|x) = \sum |x_j|^2 \in \mathbb{R}_+$.`,
        reflex: "Conjugué sur le 2e vecteur !"
      },
      {
        trap: String.raw`Projeter par $\sum (x|e_j)e_j$ alors que la base $(e_1, \dots, e_p)$ n'est pas orthonormée.`,
        fix: String.raw`Si la base est seulement **orthogonale**, diviser chaque terme par $\|e_j\|^2$ : $\sum \frac{(x|e_j)}{\|e_j\|^2} e_j$.`,
        reflex: "Toujours normaliser avant Σ (x|qⱼ)qⱼ."
      },
      {
        trap: String.raw`Dans Gram-Schmidt, projeter sur $u_j$ au lieu de $q_j$ (ou oublier de normaliser $q_j$).`,
        fix: String.raw`$\tilde{q}_{k+1} = u_{k+1} - \sum_{j=1}^k (u_{k+1}|q_j)q_j$ où les $q_j$ sont **unitaires et orthogonaux**.`,
        reflex: "Vérifier (q_i | q_j) = δ_ij à chaque étape."
      },
      {
        trap: String.raw`Dans la matrice d'une forme quadratique, oublier de diviser le coefficient de $xy$ par $2$.`,
        fix: String.raw`Pour $q(x,y) = x^2 - 4xy + 3y^2$, la matrice est $\begin{pmatrix} 1 & -2 \\ -2 & 3 \end{pmatrix}$ (car $-2xy - 2yx = -4xy$).`,
        reflex: "Termes hors-diagonale = coeff croisé ÷ 2."
      },
      {
        trap: String.raw`Affirmer qu'une matrice orthogonale vérifie $\det(Q) = 1$.`,
        fix: String.raw`$Q^\top Q = \mathbb{I} \implies (\det Q)^2 = 1 \implies \det(Q) = \pm 1$ (une réflexion a $\det = -1$ !).`,
        reflex: "Orthogonale ⇒ det ∈ {-1, +1}."
      },
      {
        trap: String.raw`Oublier le caractère **défini positif** (notamment « $= 0 \implies x = 0$ ») pour un produit scalaire.`,
        fix: String.raw`Exemple sur $\mathcal{C}^0([0,1])$ : $\int_0^1 f(t)g(t)\,dt$ est défini positif grâce à la **continuité** de $f$.`,
        reflex: "Symétrie + Bilinéarité + Positif + Séparation."
      }
    ],
    exercises: [
      {
        id: "ch8-ex1",
        title: "Produit scalaire hermitien & orthogonalité dans $\\mathbb{C}^n$ (TD 8 Ex. 1)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Dans $\mathbb{C}^n$ muni du produit scalaire hermitien $(x|y) = \sum_{j=1}^n x_j \overline{y_j}$ :
1. Calculer la norme de $w = (1,\; 1 - i,\; -2,\; i)$.
2. Les vecteurs $u = (4,\; -3i,\; 2+i)$ et $v = (i,\; 2,\; 2-4i)$ sont-ils orthogonaux ?`,
        hint: String.raw`Pour $\|w\|^2$, additionne les carrés des modules $|w_j|^2$ (tous réels positifs !). N'oublie pas de conjuguer $v$ !`,
        solution: String.raw`**1.** Calculons $\|w\|^2 = |1|^2 + |1-i|^2 + |-2|^2 + |i|^2 = 1 + (1^2 + (-1)^2) + 4 + 1 = 1 + 2 + 4 + 1 = 8$.
Donc **$\|w\| = \sqrt{8} = 2\sqrt{2}$**.

**2.** Calculons $(u|v) = u_1\overline{v_1} + u_2\overline{v_2} + u_3\overline{v_3}$ :
$$(u|v) = 4(-i) + (-3i)(2) + (2 + i)(2 + 4i) = -4i - 6i + (4 + 8i + 2i - 4) = -10i + 10i = 0.$$
Comme $(u|v) = 0$, les vecteurs $u$ et $v$ sont **orthogonaux**.`
      },
      {
        id: "ch8-ex2",
        title: "Extremums de $u \\cdot v$ et $\\|u - v\\|$ par Cauchy-Schwarz (TD 8 Ex. 5)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soient $u, v \in \mathbb{R}^3$ tels que $\|u\| = 3$ et $\|v\| = 4$. Quelles sont les valeurs maximale et minimale possibles de $u \cdot v$ et de $\|u - v\|$ ? Justifier les cas d'égalité.`,
        hint: String.raw`Applique Cauchy-Schwarz $|u\cdot v| \le \|u\|\,\|v\|$, puis développe $\|u - v\|^2 = \|u\|^2 + \|v\|^2 - 2u\cdot v$.`,
        solution: String.raw`D'après l'**inégalité de Cauchy-Schwarz**, $|u \cdot v| \le \|u\|\,\|v\| = 3 \times 4 = 12$, c'est-à-dire :
$$-12 \le u \cdot v \le 12.$$
- Maximum de $u \cdot v$ : **$12$** (atteint lorsque $v = \frac{4}{3}u$, vecteurs colinéaires de même sens).
- Minimum de $u \cdot v$ : **$-12$** (atteint lorsque $v = -\frac{4}{3}u$, vecteurs colinéaires de sens opposés).

Pour $\|u - v\|$, développons $\|u - v\|^2 = \|u\|^2 + \|v\|^2 - 2u \cdot v = 25 - 2u \cdot v$. Grâce à $-12 \le u \cdot v \le 12$ :
$$1 = 25 - 24 \le \|u - v\|^2 \le 25 + 24 = 49.$$
Par croissance de la racine carrée : $1 \le \|u - v\| \le 7$.
- Valeur minimale : **$1$** (quand $u$ et $v$ ont même sens).
- Valeur maximale : **$7$** (quand $u$ et $v$ ont sens opposés).`
      },
      {
        id: "ch8-ex3",
        title: "Gram-Schmidt, $A = QR$ & projection orthogonale (TD 8 Ex. 7)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Dans $\mathbb{R}^3$, soient $u = (2,2,-1)^\top$, $v = (2,-1,2)^\top$, $b = (1,2,3)^\top$, et $\Pi = \mathrm{Span}(u, v)$.
1. Appliquer Gram-Schmidt à $(u, v, b)$ pour obtenir une BON $(q_1, q_2, q_3)$ de $\mathbb{R}^3$.
2. Donner la décomposition $A = QR$ où $A = (u \mid v \mid b)$.
3. En déduire $P_\Pi(b)$ et la distance $d(b, \Pi)$.`,
        hint: String.raw`Vérifie d'abord $(u|v) = 0$ et $\|u\| = \|v\| = 3$ ! Puis retire à $b$ ses projections sur $q_1$ et $q_2$.`,
        solution: String.raw`**1.**
- $\|u\| = \sqrt{4+4+1} = 3$, donc $q_1 = \frac{1}{3}(2, 2, -1)^\top$.
- $(v|q_1) = \frac{4 - 2 - 2}{3} = 0$, donc $\tilde{q}_2 = v$. Comme $\|v\| = \sqrt{4+1+4} = 3$, $q_2 = \frac{1}{3}(2, -1, 2)^\top$.
- $(b|q_1) = \frac{2+4-3}{3} = 1$ et $(b|q_2) = \frac{2-2+6}{3} = 2$. Donc :
  $$\tilde{q}_3 = b - 1\cdot q_1 - 2\cdot q_2 = (1,2,3)^\top - (2,0,1)^\top = (-1, 2, 2)^\top.$$
  Comme $\|\tilde{q}_3\| = \sqrt{1+4+4} = 3$, on obtient $q_3 = \frac{1}{3}(-1, 2, 2)^\top$.
La famille $(q_1, q_2, q_3)$ est une **BON de $\mathbb{R}^3$**.

**2.** D'après les calculs précédents ($u = 3q_1$, $v = 3q_2$, $b = q_1 + 2q_2 + 3q_3$) :
$$Q = \frac{1}{3}\begin{pmatrix} 2 & 2 & -1 \\ 2 & -1 & 2 \\ -1 & 2 & 2 \end{pmatrix}, \qquad R = \begin{pmatrix} 3 & 0 & 1 \\ 0 & 3 & 2 \\ 0 & 0 & 3 \end{pmatrix}, \qquad A = QR.$$

**3.** La projection orthogonale sur $\Pi$ vaut **$P_\Pi(b) = (b|q_1)q_1 + (b|q_2)q_2 = (2, 0, 1)^\top$**, et la distance vaut **$d(b, \Pi) = \|b - P_\Pi(b)\| = \|\tilde{q}_3\| = 3$**.`
      },
      {
        id: "ch8-ex4",
        title: "Relation $\\mathrm{Ran}(C^\\top) = (\\mathrm{Ker}\\,C)^\\perp$ (TD 8 Ex. 11)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $C \in \mathcal{M}_{m,n}(\mathbb{R})$. En utilisant le produit scalaire usuel, montrer que :
1. $(\mathrm{Ran}(C^\top))^\perp = \mathrm{Ker}(C)$.
2. En déduire que $\mathrm{Ran}(C^\top) = (\mathrm{Ker}(C))^\perp$.`,
        hint: String.raw`Utilise l'identité fondamentale $(C^\top y | x) = (y | Cx)$ pour tous $x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$.`,
        solution: String.raw`**1.** Soit $x \in \mathbb{R}^n$. Par définition de l'orthogonal et de la transposée ($(C^\top y | x) = (y | Cx)$) :
$$\begin{aligned}
x \in (\mathrm{Ran}(C^\top))^\perp &\iff \forall y \in \mathbb{R}^m,\; (C^\top y \mid x) = 0 \\
&\iff \forall y \in \mathbb{R}^m,\; (y \mid Cx) = 0 \\
&\iff Cx = 0 \iff x \in \mathrm{Ker}(C).
\end{aligned}$$
*(En effet, si $(y|Cx) = 0$ pour tout $y \in \mathbb{R}^m$, le choix $y = Cx$ donne $\|Cx\|^2 = 0 \implies Cx = 0$.)*
On conclut donc que **$(\mathrm{Ran}(C^\top))^\perp = \mathrm{Ker}(C)$**.

**2.** En dimension finie, pour tout SEV $G \subset \mathbb{R}^n$, on a $(G^\perp)^\perp = G$ (car $G \subset (G^\perp)^\perp$ et $\dim (G^\perp)^\perp = n - \dim G^\perp = \dim G$). En prenant l'orthogonal des deux membres de l'égalité précédente, on obtient **$\mathrm{Ran}(C^\top) = (\mathrm{Ker}(C))^\perp$**.`
      },
      {
        id: "ch8-ex5",
        title: "Produit scalaire de Frobenius & forme quadratique (TD 8 Ex. 9/12)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`1. Montrer que $\langle A, B \rangle = \mathrm{Tr}(A^\top B)$ définit un produit scalaire sur $\mathcal{M}_n(\mathbb{R})$ et exprimer la norme associée $\|A\|_F$ en fonction des coefficients $a_{ij}$ de $A$.
2. Soit $q(x, y, z) = x^2 + y^2 + z^2 - xy - yz$ sur $\mathbb{R}^3$. Donner la matrice symétrique $M$ de la FBS associée et montrer que $q$ définit un produit scalaire sur $\mathbb{R}^3$.`,
        hint: String.raw`Pour (2), écris $q(x,y,z)$ comme somme de carrés (méthode de complétion du carré) !`,
        solution: String.raw`**1.** Pour toutes matrices $A, B, C \in \mathcal{M}_n(\mathbb{R})$ et $\lambda \in \mathbb{R}$ :
- *Symétrie :* $\langle B, A \rangle = \mathrm{Tr}(B^\top A) = \mathrm{Tr}((B^\top A)^\top) = \mathrm{Tr}(A^\top B) = \langle A, B \rangle$ (car $\mathrm{Tr}(M^\top) = \mathrm{Tr}(M)$).
- *Bilinéarité :* Par linéarité de la trace et du produit matriciel, $\langle \lambda A + C, B \rangle = \mathrm{Tr}((\lambda A^\top + C^\top)B) = \lambda \langle A, B \rangle + \langle C, B \rangle$ (et linéarité à droite par symétrie).
- *Définie positive :* Le coefficient $(i,i)$ de $A^\top A$ vaut $\sum_{k=1}^n (A^\top)_{ik} A_{ki} = \sum_{k=1}^n a_{ki}^2$, donc :
  $$\langle A, A \rangle = \mathrm{Tr}(A^\top A) = \sum_{i=1}^n \sum_{k=1}^n a_{ki}^2 \ge 0.$$
  De plus, $\langle A, A \rangle = 0 \iff \forall (i,j),\; a_{ij}^2 = 0 \iff A = 0$.
Ainsi $\langle \cdot, \cdot \rangle$ est un produit scalaire sur $\mathcal{M}_n(\mathbb{R})$, et **$\|A\|_F = \sqrt{\sum_{i,j=1}^n a_{ij}^2}$**.

**2.** Les termes croisés $-xy$ et $-yz$ sont répartis symétriquement (coefficient $-\frac{1}{2}$), d'où :
$$M = \begin{pmatrix} 1 & -1/2 & 0 \\ -1/2 & 1 & -1/2 \\ 0 & -1/2 & 1 \end{pmatrix}.$$
La FBS associée $F(u, v) = u^\top M v$ est bien bilinéaire et symétrique ($M^\top = M$). Complétons les carrés pour montrer le caractère défini positif :
$$q(x, y, z) = \left(x - \frac{y}{2}\right)^2 + \frac{3}{4}y^2 - yz + z^2 = \left(x - \frac{y}{2}\right)^2 + \frac{1}{2}\left(y - z\right)^2 + \frac{1}{4}y^2 + \frac{1}{2}z^2 \ge 0.$$
Si $q(x, y, z) = 0$, chaque carré étant nul, on obtient successivement $y = 0$, $z = 0$ puis $x - \frac{y}{2} = 0 \implies x = 0$.
Ainsi $F$ est **définie positive** : elle définit un produit scalaire sur $\mathbb{R}^3$.`
      }
    ]
  };
})();
