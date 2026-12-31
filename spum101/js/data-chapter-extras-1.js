/* ==========================================================================
   SPUM101 — Méthodes (20), Pièges→Réflexes (24) et Exercices corrigés (20)
   Chapitres 1 à 4 — Rédaction modèle 20/20 (charte Goudon + Bertault)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  /* ==================== CHAPITRE 1 — COMPLEXES ==================== */
  S.CHAPTER_EXTRAS[1] = {
    methods: [
      {
        title: String.raw`Mettre un quotient $\frac{z_1}{z_2}$ sous forme cartésienne $a + ib$`,
        body: String.raw`Multiplie numérateur et dénominateur par le conjugué $\overline{z_2}$. Le dénominateur devient $|z_2|^2 = x_2^2 + y_2^2 \in \mathbb{R}_+^*$. Sépare ensuite explicitement $\mathrm{Re}$ et $\mathrm{Im}$.`
      },
      {
        title: String.raw`Calculer les racines carrées de $\omega = a + ib$`,
        body: String.raw`Pose $z = x + iy$ ($x, y \in \mathbb{R}$) et écris le système à **3 équations** : $x^2 - y^2 = a$, $x^2 + y^2 = \sqrt{a^2+b^2}$ et $2xy = b$. Somme/différence donnent $x^2, y^2$ ; le signe de $b$ fixe le signe relatif de $x$ et $y$.`
      },
      {
        title: String.raw`Résoudre $az^2 + bz + c = 0$ dans $\mathbb{C}$`,
        body: String.raw`Calcule $\Delta = b^2 - 4ac$. Trouve une racine carrée $\delta \in \mathbb{C}$ de $\Delta$ (méthode précédente — jamais $\sqrt{\Delta}$ !), puis écris $z_{\pm} = \frac{-b \pm \delta}{2a}$ sous forme cartésienne.`
      },
      {
        title: String.raw`Passer en forme exponentielle $re^{i\theta}$ & calculer $z^n$`,
        body: String.raw`Calcule $r = |z| = \sqrt{x^2+y^2}$, factorise par $r$ pour lire $\cos\theta = x/r$ et $\sin\theta = y/r$ sur le cercle trigonométrique, puis applique $(re^{i\theta})^n = r^n e^{in\theta}$.`
      },
      {
        title: String.raw`Résoudre $z^n = w$ et exploiter $j, \omega$`,
        body: String.raw`Écris $w = \rho e^{i\varphi}$ ($\rho > 0$) et $z = r e^{i\theta}$. Alors $r = \rho^{1/n}$ et $\theta = \frac{\varphi + 2k\pi}{n}$ pour $k \in \{0, \dots, n-1\}$. Pour $j = e^{2i\pi/3}$ et $\omega = e^{i\pi/3}$, remplace $j^3 = 1$, $1+j+j^2 = 0$, $\omega^3 = -1$, $\omega^2 = \omega - 1$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Écrire $\sqrt{3 + 4i}$ ou $\sqrt{-1}$ pour résoudre $z^2 = \Delta$.`,
        fix: String.raw`Introduire $\delta \in \mathbb{C}$ tel que $\delta^2 = \Delta$ (ici $\delta = 2 + i$ ou $i$).`,
        reflex: "Racine √ = réel positif uniquement."
      },
      {
        trap: String.raw`Oublier la condition de signe $2xy = b$ et donner 4 solutions $(\pm x, \pm y)$ à $z^2 = \omega$.`,
        fix: String.raw`Un complexe non nul a exactement **2 racines carrées opposées** ($\delta$ et $-\delta$).`,
        reflex: "b > 0 : même signe ; b < 0 : signes opposés."
      },
      {
        trap: String.raw`Laisser $\frac{1}{1+i}$ ou $\frac{2-i}{1+3i}$ non simplifié en fin d'exercice.`,
        fix: String.raw`L'Examen Final Janv. 2026 exige explicitement la **forme cartésienne $a + ib$**.`,
        reflex: "Toujours multiplier par le conjugué du dénominateur."
      },
      {
        trap: String.raw`Écrire $\mathrm{Im}(3 - 5i) = -5i$ (avec le $i$ !).`,
        fix: String.raw`La partie imaginaire est un **nombre réel** : $\mathrm{Im}(3 - 5i) = -5$.`,
        reflex: "Re(z) et Im(z) sont toujours dans ℝ."
      },
      {
        trap: String.raw`Oublier le module dans $e^z = w$ ou oublier le $2k\pi$ dans les racines $n$-ièmes.`,
        fix: String.raw`Si $e^{a+ib} = \rho e^{i\varphi}$, alors $a = \ln\rho$ et $b = \varphi + 2k\pi$ ($k \in \mathbb{Z}$).`,
        reflex: "Compter exactement n racines distinctes pour zⁿ = w."
      },
      {
        trap: String.raw`Confondre $j = e^{2i\pi/3}$ (racine cubique de $1$) et $\omega = e^{i\pi/3}$ (racine 6e de $1$).`,
        fix: String.raw`$j^3 = 1$ et $1+j+j^2 = 0$, alors que $\omega^3 = -1$ et $\omega^2 - \omega + 1 = 0$.`,
        reflex: "Vérifier l'argument sur le cercle : π/3 en haut à droite, 2π/3 à gauche."
      }
    ],
    exercises: [
      {
        id: "ch1-ex1",
        title: "Racines carrées complexes & vérification (Complément Ch. 1)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Déterminer les racines carrées complexes de $\omega = 8 - 6i$ sous forme cartésienne.`,
        hint: String.raw`Calcule $|\omega| = \sqrt{8^2 + (-6)^2} = 10$, puis utilise le signe de $2xy = -6 < 0$.`,
        solution: String.raw`Soit $z = x + iy \in \mathbb{C}$ ($x, y \in \mathbb{R}$) tel que $z^2 = 8 - 6i$.
En identifiant parties réelle et imaginaire et en ajoutant l'égalité des modules ($|z|^2 = |\omega| = \sqrt{64 + 36} = 10$), on obtient le système équivalent :
$$\begin{cases} x^2 - y^2 = 8 \\ x^2 + y^2 = 10 \\ 2xy = -6 \end{cases}$$
Par somme et différence des deux premières équations, $2x^2 = 18$ et $2y^2 = 2$, d'où $x^2 = 9$ et $y^2 = 1$, soit $x \in \{-3, 3\}$ et $y \in \{-1, 1\}$.
Or $xy = -3 < 0$, donc $x$ et $y$ sont de **signes opposés**.
Les deux racines carrées de $8 - 6i$ sont donc **$3 - i$** et **$-3 + i$**.
*Vérification :* $(3 - i)^2 = 9 - 6i + i^2 = 8 - 6i$.`
      },
      {
        id: "ch1-ex2",
        title: "Équation du second degré dans $\\mathbb{C}$ (TD 1 Ex. 15a)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Résoudre dans $\mathbb{C}$ l'équation $z^2 + (4 - 3i)z - 2 - 8i = 0$.`,
        hint: String.raw`Calcule $\Delta = (4-3i)^2 - 4(-2-8i)$ : tu dois trouver $\Delta = 15 + 8i$, de module $17$.`,
        solution: String.raw`Calculons le discriminant de cette équation du second degré à coefficients complexes :
$$\Delta = (4 - 3i)^2 - 4(-2 - 8i) = (16 - 24i - 9) + (8 + 32i) = 15 + 8i.$$
Cherchons $\delta = x + iy \in \mathbb{C}$ ($x, y \in \mathbb{R}$) tel que $\delta^2 = 15 + 8i$. Comme $|\Delta| = \sqrt{225 + 64} = \sqrt{289} = 17$, on résout :
$$\begin{cases} x^2 - y^2 = 15 \\ x^2 + y^2 = 17 \\ 2xy = 8 \end{cases}$$
Ainsi $x^2 = 16$, $y^2 = 1$, et $xy = 4 > 0$ impose $x$ et $y$ de même signe. Posons $\delta = 4 + i$ *(vérification : $(4+i)^2 = 16 + 8i - 1 = 15 + 8i$)*.
Les deux racines de l'équation sont :
$$z_1 = \frac{-(4 - 3i) + (4 + i)}{2} = \frac{4i}{2} = 2i, \qquad z_2 = \frac{-(4 - 3i) - (4 + i)}{2} = \frac{-8 + 2i}{2} = -4 + i.$$
*Vérification :* $z_1 + z_2 = -4 + 3i = -b$ et $z_1 z_2 = 2i(-4+i) = -2 - 8i = c$.
L'ensemble des solutions est **$\mathcal{S} = \{2i,\; -4 + i\}$**.`
      },
      {
        id: "ch1-ex3",
        title: "Forme trigonométrique & puissance élevée (TD 1 Ex. 17)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Mettre $z = (-3 + i\sqrt{3})^{19}$ sous forme exponentielle puis sous forme cartésienne.`,
        hint: String.raw`Factorise $-3 + i\sqrt{3}$ par son module $2\sqrt{3}$ : tu reconnais $\cos(\frac{5\pi}{6}) + i\sin(\frac{5\pi}{6})$.`,
        solution: String.raw`Notons $w = -3 + i\sqrt{3}$. Son module vaut $|w| = \sqrt{(-3)^2 + (\sqrt{3})^2} = \sqrt{12} = 2\sqrt{3}$.
Factorisons par $|w|$ :
$$w = 2\sqrt{3}\left(-\frac{\sqrt{3}}{2} + \frac{i}{2}\right) = 2\sqrt{3}\, e^{5i\pi/6}.$$
En élevant à la puissance $19$ :
$$z = w^{19} = (2\sqrt{3})^{19} e^{95i\pi/6}.$$
Réduisons l'argument modulo $2\pi$ : $95 = 16 \times 6 - 1$, donc $\frac{95\pi}{6} = 16\pi - \frac{\pi}{6} \equiv -\frac{\pi}{6} \pmod{2\pi}$.
De plus, $(2\sqrt{3})^{19} = 2^{19} \cdot 3^9 \sqrt{3}$. D'où la forme exponentielle :
$$z = 2^{19} 3^9 \sqrt{3}\, e^{-i\pi/6}.$$
Et sous forme cartésienne (puisque $e^{-i\pi/6} = \frac{\sqrt{3}}{2} - \frac{i}{2}$) :
$$z = 2^{18} 3^9 \bigl(3 - i\sqrt{3}\bigr).$$`
      },
      {
        id: "ch1-ex4",
        title: "Racines cubiques d'un complexe non réel (TD 1 Ex. 28b)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Résoudre dans $\mathbb{C}$ l'équation $(z - 1)^3 = 8i$ et donner les trois solutions sous forme cartésienne.`,
        hint: String.raw`Pose $u = z - 1$ et écris $8i = 2^3 e^{i\pi/2}$.`,
        solution: String.raw`Posons $u = z - 1 \in \mathbb{C}$. L'équation devient $u^3 = 8i = 8e^{i\pi/2}$.
Écrivons $u = re^{i\theta}$ ($r > 0$, $\theta \in \mathbb{R}$). On a :
$$r^3 e^{3i\theta} = 8 e^{i\pi/2} \iff r = 2 \text{ et } 3\theta \equiv \frac{\pi}{2} \pmod{2\pi} \iff r = 2 \text{ et } \theta \equiv \frac{\pi}{6} + \frac{2k\pi}{3} \pmod{2\pi}$$
avec $k \in \{0, 1, 2\}$. On obtient les trois valeurs de $u$ :
- $k = 0$ : $u_0 = 2e^{i\pi/6} = \sqrt{3} + i$,
- $k = 1$ : $u_1 = 2e^{5i\pi/6} = -\sqrt{3} + i$,
- $k = 2$ : $u_2 = 2e^{3i\pi/2} = -2i$.
Comme $z = 1 + u$, l'ensemble des solutions est :
$$\mathcal{S} = \bigl\{\,1 + \sqrt{3} + i,\;\; 1 - \sqrt{3} + i,\;\; 1 - 2i\,\bigr\}.$$
*Vérification :* $(-2i)^3 = -8i^3 = 8i$.`
      },
      {
        id: "ch1-ex5",
        title: "Identité du parallélogramme & cas d'égalité (TD 1 Ex. 5)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soient $u, v \in \mathbb{C}$.
1. Montrer que $|u + v|^2 + |u - v|^2 = 2(|u|^2 + |v|^2)$ et interpréter géométriquement.
2. En déduire que $|u| + |v| \le |u + v| + |u - v|$ et déterminer quand il y a égalité.`,
        hint: String.raw`Développe $|u+v|^2 = (u+v)(\bar{u}+\bar{v})$. Pour (2), compare les carrés à l'aide de $(a+b)^2 \le 2(a^2+b^2)$.`,
        solution: String.raw`**1.** Pour tous $u, v \in \mathbb{C}$, en utilisant $|w|^2 = w\bar{w}$ :
$$|u + v|^2 = (u + v)(\bar{u} + \bar{v}) = |u|^2 + |v|^2 + u\bar{v} + \bar{u}v,$$
$$|u - v|^2 = (u - v)(\bar{u} - \bar{v}) = |u|^2 + |v|^2 - u\bar{v} - \bar{u}v.$$
En additionnant ces deux égalités, les termes croisés s'annulent et l'on obtient :
$$|u + v|^2 + |u - v|^2 = 2(|u|^2 + |v|^2).$$
*Interprétation géométrique :* dans le parallélogramme construit sur les vecteurs d'affixes $u$ et $v$, la somme des carrés des deux diagonales égale la somme des carrés des quatre côtés.

**2.** Posons $a = |u+v| \ge 0$ et $b = |u-v| \ge 0$. D'une part, par l'inégalité $(|u|-|v|)^2 \ge 0$, on a $(|u|+|v|)^2 \le 2(|u|^2+|v|^2) = a^2 + b^2$. D'autre part, comme $ab \ge 0$, on a $a^2 + b^2 \le (a+b)^2$.
En combinant : $(|u|+|v|)^2 \le (|u+v|+|u-v|)^2$, puis par positivité :
$$|u| + |v| \le |u + v| + |u - v|.$$
*Cas d'égalité :* il faut simultanément $|u| = |v|$ (pour la 1re inégalité) et $|u+v|\cdot|u-v| = 0$ (pour la 2e), ce qui équivaut à **$u = v$ ou $u = -v$**.`
      }
    ]
  };

  /* ==================== CHAPITRE 2 — CALCUL MATRICIEL ==================== */
  S.CHAPTER_EXTRAS[2] = {
    methods: [
      {
        title: String.raw`Inverser une matrice $2 \times 2$ rapidement`,
        body: String.raw`Calcule $\Delta = ad - bc$. Si $\Delta \neq 0$, inverse la diagonale principale ($a \leftrightarrow d$), change le signe de l'autre diagonale ($b \to -b, c \to -c$) et divise par $\Delta$. Vérifie toujours $AA^{-1} = \mathbb{I}_2$.`
      },
      {
        title: String.raw`Trouver $A^{-1}$ à partir d'un polynôme annulateur`,
        body: String.raw`Si $A^k + c_{k-1}A^{k-1} + \dots + c_0 \mathbb{I} = 0$ avec $c_0 \neq 0$, isole $c_0 \mathbb{I}$, factorise par $A$ et divise par $-c_0$ : tu obtiens $A^{-1}$ sans aucun pivot de Gauss !`
      },
      {
        title: String.raw`Calculer $A^n$ via une décomposition $A = \alpha \mathbb{I} + N$ ($N$ nilpotente)`,
        body: String.raw`Vérifie que $N^p = 0$ à partir d'un petit entier $p$. Puisque $\alpha\mathbb{I}$ et $N$ **commutent**, applique le binôme de Newton : les termes s'arrêtent à $j = p - 1$ !`
      },
      {
        title: String.raw`Déterminer le commutant $\{M \in \mathcal{M}_n : AM = MA\}$`,
        body: String.raw`Pose $M = (m_{ij})$ générale, calcule $AM$ et $MA$, identifie coefficient par coefficient et exprime l'ensemble sous forme de combinaison linéaire de matrices libres (c'est un SEV !).`
      },
      {
        title: String.raw`Exploiter la cyclité de la trace $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$`,
        body: String.raw`Pour prouver que $AB - BA = \mathbb{I}_n$ est impossible : prends la trace des deux membres ($\mathrm{Tr}(AB - BA) = 0 \neq n = \mathrm{Tr}(\mathbb{I}_n)$).`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Supposer que $AB = BA$ et développer $(A + B)^2 = A^2 + 2AB + B^2$.`,
        fix: String.raw`En général $(A+B)^2 = A^2 + AB + BA + B^2$. Le binôme exige de justifier **$AB = BA$**.`,
        reflex: "Toujours vérifier si A et B commutent."
      },
      {
        trap: String.raw`Déduire de $AB = 0$ que $A = 0$ ou $B = 0$.`,
        fix: String.raw`Faux pour les matrices ! Ex. $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}^2 = 0$ avec $A \neq 0$.`,
        reflex: "Simplifier par A uniquement si A est inversible."
      },
      {
        trap: String.raw`Écrire $(AB)^{-1} = A^{-1}B^{-1}$ ou $(AB)^\top = A^\top B^\top$.`,
        fix: String.raw`L'ordre s'inverse : $(AB)^{-1} = B^{-1}A^{-1}$ et $(AB)^\top = B^\top A^\top$.`,
        reflex: "Chaussettes puis chaussures → enlever chaussures puis chaussettes."
      },
      {
        trap: String.raw`Inverser les dimensions du produit : croire que $(2 \times 3)(3 \times 4)$ est de taille $3 \times 3$.`,
        fix: String.raw`Le produit est de taille **$2 \times 4$** (les indices intérieurs $3$ se contractent).`,
        reflex: "(n×m)·(m×p) → (n×p)."
      },
      {
        trap: String.raw`Écrire $\frac{1}{A}$ ou $A^{-1}$ sans avoir montré que $A$ est inversible.`,
        fix: String.raw`On prouve d'abord $\det(A) \neq 0$ (ou exhibition de $B$ telle que $AB = BA = \mathbb{I}$).`,
        reflex: "Zéro fraction matricielle."
      },
      {
        trap: String.raw`Oublier le facteur $1$ de $\mathbb{I}$ dans la factorisation $A^2 + A = 2\mathbb{I} \implies A(A + 1) = 2\mathbb{I}$.`,
        fix: String.raw`Écrire $A(A + \mathbb{I}) = 2\mathbb{I}$ (jamais un scalaire ajouté à une matrice !).`,
        reflex: "Toujours multiplier les constantes par 𝕀."
      }
    ],
    exercises: [
      {
        id: "ch2-ex1",
        title: "Nilpotence & puissances $A^n$ (TD 2 Ex. 9)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soit $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$. Posons $N = A - \mathbb{I}_3$. Calculer $N^k$ pour tout $k \in \mathbb{N}$, puis en déduire $A^n$ pour tout $n \in \mathbb{N}$.`,
        hint: String.raw`Calcule $N^2$ puis $N^3 = 0$. Comme $\mathbb{I}_3$ et $N$ commutent, applique le binôme de Newton.`,
        solution: String.raw`Posons $N = A - \mathbb{I}_3 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$. Calculons ses premières puissances :
$$N^0 = \mathbb{I}_3, \quad N^1 = N, \quad N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \quad N^3 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} = 0.$$
Ainsi, pour tout entier $k \ge 3$, $N^k = N^{k-3}N^3 = 0$ : la matrice $N$ est nilpotente d'indice $3$.
Comme $A = \mathbb{I}_3 + N$ et que $\mathbb{I}_3$ commute avec $N$ ($\mathbb{I}_3 N = N \mathbb{I}_3$), la formule du binôme de Newton s'applique : pour tout $n \in \mathbb{N}$,
$$A^n = \sum_{k=0}^{n} \binom{n}{k} N^k = \mathbb{I}_3 + nN + \frac{n(n-1)}{2} N^2 = \begin{pmatrix} 1 & n & \frac{n(n-1)}{2} \\ 0 & 1 & n \\ 0 & 0 & 1 \end{pmatrix}.$$
*(Vérification : la formule reste vraie pour $n=0$ et $n=1$ car $\frac{n(n-1)}{2} = 0$.)*`
      },
      {
        id: "ch2-ex2",
        title: "Inverse d'une matrice $\\mathbb{I} - N$ nilpotente (TD 2 Ex. 22)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $N \in \mathcal{M}_n(\mathbb{K})$ une matrice nilpotente (il existe $k \in \mathbb{N}^*$ tel que $N^k = 0$).
1. Montrer que $N$ n'est pas inversible.
2. Montrer que $\mathbb{I}_n - N$ est inversible et expliciter son inverse.
3. En déduire que $\mathbb{I}_n + N$ est inversible et expliciter son inverse.`,
        hint: String.raw`Pour (2), utilise l'identité télescopique $(\mathbb{I}_n - N)(\mathbb{I}_n + N + \dots + N^{k-1}) = \mathbb{I}_n - N^k$.`,
        solution: String.raw`Soit $k \in \mathbb{N}^*$ tel que $N^k = 0$.
**1.** Supposons par l'absurde que $N$ soit inversible. Alors $N^k$ serait aussi inversible (d'inverse $(N^{-1})^k$), ce qui contredit $N^k = 0$ (la matrice nulle n'étant pas inversible car $n \ge 1$). Donc **$N$ n'est pas inversible**.

**2.** Posons $S = \sum_{j=0}^{k-1} N^j = \mathbb{I}_n + N + \dots + N^{k-1}$. En développant par distributivité (somme télescopique) :
$$(\mathbb{I}_n - N)S = \sum_{j=0}^{k-1} N^j - \sum_{j=1}^{k} N^j = \mathbb{I}_n - N^k = \mathbb{I}_n,$$
et de même $S(\mathbb{I}_n - N) = \mathbb{I}_n$. Par conséquent, $\mathbb{I}_n - N$ est **inversible** et $(\mathbb{I}_n - N)^{-1} = \sum_{j=0}^{k-1} N^j$.

**3.** La matrice $-N$ est également nilpotente car $(-N)^k = (-1)^k N^k = 0$. En appliquant la question 2 à $-N$, on conclut que $\mathbb{I}_n + N = \mathbb{I}_n - (-N)$ est **inversible** et que :
$$(\mathbb{I}_n + N)^{-1} = \sum_{j=0}^{k-1} (-1)^j N^j.$$`
      },
      {
        id: "ch2-ex3",
        title: "Commutant d'une matrice triangulaire $2 \\times 2$ (TD 2 Ex. 10)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soient $a, b \in \mathbb{R}$ avec $b \neq 0$, et $A = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}$. Déterminer toutes les matrices $M \in \mathcal{M}_2(\mathbb{R})$ telles que $AM = MA$.`,
        hint: String.raw`Pose $M = \begin{pmatrix} x & y \\ z & t \end{pmatrix}$, calcule $AM$ et $MA$, puis utilise l'hypothèse $b \neq 0$.`,
        solution: String.raw`Soit $M = \begin{pmatrix} x & y \\ z & t \end{pmatrix} \in \mathcal{M}_2(\mathbb{R})$. Calculons les deux produits :
$$AM = \begin{pmatrix} ax + bz & ay + bt \\ az & at \end{pmatrix}, \qquad MA = \begin{pmatrix} ax & bx + ay \\ az & bz + at \end{pmatrix}.$$
Par identification coefficient par coefficient :
$$AM = MA \iff \begin{cases} bz = 0 \\ bt = bx \\ bz = 0 \end{cases} \iff \begin{cases} z = 0 \\ t = x \end{cases} \quad (\text{car } b \neq 0).$$
Les matrices qui commutent avec $A$ sont donc exactement les matrices de la forme :
$$M = \begin{pmatrix} x & y \\ 0 & x \end{pmatrix} = x\,\mathbb{I}_2 + y \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad (x, y) \in \mathbb{R}^2.$$
*(Remarque : c'est exactement l'ensemble des polynômes en $A$, de dimension $2$.)*`
      },
      {
        id: "ch2-ex4",
        title: "Impossibilité de $AB - BA = \\mathbb{I}_n$ (classique trace)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Existe-t-il deux matrices $A, B \in \mathcal{M}_n(\mathbb{K})$ ($n \ge 1$) telles que $AB - BA = \mathbb{I}_n$ ? Justifier rigoureusement.`,
        hint: String.raw`Applique la trace aux deux membres et utilise sa linéarité et sa cyclité.`,
        solution: String.raw`Supposons par l'absurde qu'il existe deux matrices $A, B \in \mathcal{M}_n(\mathbb{K})$ telles que $AB - BA = \mathbb{I}_n$.
En appliquant la trace aux deux membres, par linéarité puis par cyclité ($\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$) :
$$\mathrm{Tr}(AB - BA) = \mathrm{Tr}(AB) - \mathrm{Tr}(BA) = 0.$$
Or $\mathrm{Tr}(\mathbb{I}_n) = n \ge 1$. On obtient $0 = n$, ce qui est une **contradiction**.
Il n'existe donc **aucun** couple $(A, B) \in \mathcal{M}_n(\mathbb{K})^2$ tel que $AB - BA = \mathbb{I}_n$.`
      },
      {
        id: "ch2-ex5",
        title: "Inversibilité via $A^2 - 3A + 2\\mathbb{I} = 0$ & calcul de $A^n$",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soit $A = \begin{pmatrix} 4 & -3 \\ 2 & -1 \end{pmatrix}$.
1. Calculer $A^2$ et vérifier que $A^2 - 3A + 2\mathbb{I}_2 = 0$.
2. En déduire que $A$ est inversible et calculer $A^{-1}$.
3. Par division euclidienne de $X^n$ par $(X-1)(X-2)$, en déduire $A^n$ pour tout $n \in \mathbb{N}$.`,
        hint: String.raw`Écris $X^n = Q(X)(X-1)(X-2) + \alpha_n X + \beta_n$, puis évalue en $X = 1$ et $X = 2$.`,
        solution: String.raw`**1.** Calculons $A^2$ :
$$A^2 = \begin{pmatrix} 16 - 6 & -12 + 3 \\ 8 - 2 & -6 + 1 \end{pmatrix} = \begin{pmatrix} 10 & -9 \\ 6 & -5 \end{pmatrix}.$$
Par ailleurs, $3A - 2\mathbb{I}_2 = \begin{pmatrix} 12 - 2 & -9 \\ 6 & -3 - 2 \end{pmatrix} = \begin{pmatrix} 10 & -9 \\ 6 & -5 \end{pmatrix} = A^2$. Donc $A^2 - 3A + 2\mathbb{I}_2 = 0$.

**2.** L'égalité se réécrit $A\left(\frac{1}{2}(3\mathbb{I}_2 - A)\right) = \left(\frac{1}{2}(3\mathbb{I}_2 - A)\right)A = \mathbb{I}_2$. Donc $A$ est **inversible** et :
$$A^{-1} = \frac{1}{2}(3\mathbb{I}_2 - A) = \frac{1}{2}\begin{pmatrix} -1 & 3 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} -1/2 & 3/2 \\ -1 & 2 \end{pmatrix}.$$
*Vérification :* $AA^{-1} = \begin{pmatrix} -2+3 & 6-6 \\ -1+1 & 3-2 \end{pmatrix} = \mathbb{I}_2$.

**3.** Pour tout $n \in \mathbb{N}$, effectuons la division euclidienne de $X^n$ par $(X-1)(X-2)$ : il existe $Q_n \in \mathbb{R}[X]$ et $(\alpha_n, \beta_n) \in \mathbb{R}^2$ tels que $X^n = Q_n(X)(X-1)(X-2) + \alpha_n X + \beta_n$.
En évaluant en $X = 1$ et $X = 2$ :
$$\begin{cases} \alpha_n + \beta_n = 1 \\ 2\alpha_n + \beta_n = 2^n \end{cases} \implies \alpha_n = 2^n - 1, \quad \beta_n = 2 - 2^n.$$
Comme $(A - \mathbb{I}_2)(A - 2\mathbb{I}_2) = 0$, on obtient :
$$A^n = (2^n - 1)A + (2 - 2^n)\mathbb{I}_2 = \begin{pmatrix} 3\cdot 2^n - 2 & -3(2^n - 1) \\ 2(2^n - 1) & 3 - 2\cdot 2^n \end{pmatrix}.$$`
      }
    ]
  };

  /* ==================== CHAPITRE 3 — SYSTÈMES & GAUSS ==================== */
  S.CHAPTER_EXTRAS[3] = {
    methods: [
      {
        title: String.raw`Résoudre un système $Ax = b$ par pivot de Gauss`,
        body: String.raw`Écris la matrice augmentée $(A \mid b)$. Si $a_{11} = 0$, permute $L_1$ avec une ligne non nulle en colonne 1. Élimine colonne par colonne en **notant chaque opération** ($L_i \leftarrow L_i - \lambda L_k$), puis remonte en isolant les variables libres.`
      },
      {
        title: String.raw`Tester la compatibilité $c \in \mathrm{Ran}(A)$`,
        body: String.raw`Échelonne $(A \mid c)$ avec un second membre générique $(c_1, \dots, c_p)^\top$. Chaque ligne entièrement nulle de $A$ échelonnée donne une **équation de compatibilité** sur les $c_i$.`
      },
      {
        title: String.raw`Discuter un système à paramètre $m$`,
        body: String.raw`Calcule $\det(A_m)$ (si carré) ou échelonne en **interdisant de diviser par une expression contenant $m$** sans distinguer le cas où elle s'annule ! Traite ensuite chaque valeur critique de $m$ à part.`
      },
      {
        title: String.raw`Calculer $A^{-1}$ par Gauss-Jordan sur $(A \mid \mathbb{I})$`,
        body: String.raw`Échelonne $(A \mid \mathbb{I})$ vers le bas (triangulaire supérieure), normalise chaque pivot à $1$, puis élimine vers le haut pour obtenir $(\mathbb{I} \mid A^{-1})$. Vérifie toujours $AA^{-1} = \mathbb{I}$.`
      },
      {
        title: String.raw`Mettre en œuvre une décomposition $PA = LU$`,
        body: String.raw`Note les permutations dans $P$, les multiplicateurs $\ell_{ik}$ utilisés lors de $L_i \leftarrow L_i - \ell_{ik} L_k$ dans la triangulaire inférieure $L$ (avec $1$ sur la diagonale), et la matrice échelonnée finale dans $U$. Résous $Ly = Pb$ puis $Ux = y$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Oublier d'appliquer les opérations de ligne au **second membre** $b$.`,
        fix: String.raw`Travailler sur la matrice augmentée $(A \mid b)$ : chaque $L_i$ inclut la colonne de $b$.`,
        reflex: "Toujours réinjecter la solution finale dans le système d'origine !"
      },
      {
        trap: String.raw`Diviser par $(m - 1)$ pendant un pivot paramétrique sans distinguer $m = 1$.`,
        fix: String.raw`Traiter d'abord le cas $m = 1$ séparément, ou garder le pivot sans diviser tant qu'on n'a pas discuté sa nullité.`,
        reflex: "Jamais de division par un paramètre pouvant s'annuler."
      },
      {
        trap: String.raw`Garder un $0$ en position $(1,1)$ et tenter de diviser par $a_{11}$.`,
        fix: String.raw`Permuter immédiatement $L_1 \leftrightarrow L_j$ (avec $a_{j1} \neq 0$) comme dans le Partiel 2026 Ex. 1.2.`,
        reflex: "Pivot nul → permuter vers le bas."
      },
      {
        trap: String.raw`Effectuer deux opérations circulaires simultanément ($L_1 \leftarrow L_1 + L_2$ et $L_2 \leftarrow L_2 - L_1$).`,
        fix: String.raw`Une étape ne modifie pas la ligne pivot utilisée ! Opérations séquentielles claires.`,
        reflex: "La ligne pivot ne change jamais durant l'élimination de sa colonne."
      },
      {
        trap: String.raw`Donner une solution particulière $x_0$ de $Ax = b$ sans ajouter $+\mathrm{Ker}(A)$.`,
        fix: String.raw`Si le système a des variables libres, $\mathcal{S} = x_0 + \mathrm{Ker}(A)$ (et justifier la réciproque).`,
        reflex: "Écrire l'ensemble complet avec tous les paramètres libres."
      },
      {
        trap: String.raw`Oublier de justifier pourquoi les systèmes successifs sont **équivalents** ($\iff$).`,
        fix: String.raw`Préciser que les opérations élémentaires utilisées sont réversibles ($L_i \leftarrow \alpha L_i$ avec $\alpha \neq 0$).`,
        reflex: "Enchaîner avec ⇔ et opérations explicites."
      }
    ],
    exercises: [
      {
        id: "ch3-ex1",
        title: "Résolution $3 \\times 3$ par pivot de Gauss (TD 3 Ex. 2)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Écrire sous forme matricielle et résoudre par pivot de Gauss :
$$\begin{cases} 2x + 4y - 2z = 2 \\ 4x + 9y - 3z = 8 \\ -2x - 3y + 7z = 10 \end{cases}$$`,
        hint: String.raw`Utilise $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 + L_1$, puis élimine $y$ dans $L_3$.`,
        solution: String.raw`Le système s'écrit $AX = b$ avec $A = \begin{pmatrix} 2 & 4 & -2 \\ 4 & 9 & -3 \\ -2 & -3 & 7 \end{pmatrix}$, $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$ et $b = \begin{pmatrix} 2 \\ 8 \\ 10 \end{pmatrix}$.
Appliquons le pivot de Gauss sur la matrice augmentée $(A \mid b)$ :
$$\left(\begin{array}{ccc|c} 2 & 4 & -2 & 2 \\ 4 & 9 & -3 & 8 \\ -2 & -3 & 7 & 10 \end{array}\right) \underset{\substack{L_2 \leftarrow L_2 - 2L_1 \\ L_3 \leftarrow L_3 + L_1}}{\iff} \left(\begin{array}{ccc|c} 2 & 4 & -2 & 2 \\ 0 & 1 & 1 & 4 \\ 0 & 1 & 5 & 12 \end{array}\right) \underset{L_3 \leftarrow L_3 - L_2}{\iff} \left(\begin{array}{ccc|c} 2 & 4 & -2 & 2 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 4 & 8 \end{array}\right).$$
Par remontée :
- $4z = 8 \iff z = 2$,
- $y = 4 - z = 2$,
- $2x = 2 - 4y + 2z = 2 - 8 + 4 = -2 \iff x = -1$.
*Vérification dans le système initial :* $-2+8-4 = 2$, $-4+18-6 = 8$, $2-6+14 = 10$.
L'unique solution est **$\mathcal{S} = \{(-1, 2, 2)\}$**.`
      },
      {
        id: "ch3-ex2",
        title: "Système homogène sous-déterminé à 7 inconnues (TD 3 Ex. 7)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soit $(S)$ le système d'inconnues $(x,y,z,t,u,v,w) \in \mathbb{R}^7$ :
$$\begin{cases} x + 2y + w = 0 \\ z + w = 0 \\ t + v + w = 0 \end{cases}$$
Donner le rang de $(S)$ et l'ensemble des solutions $\mathcal{S}$ sous forme paramétrée et vectorielle.`,
        hint: String.raw`Attention à l'inconnue **muette $u$** qui n'apparaît dans aucune équation : elle est libre !`,
        solution: String.raw`Les trois équations sont déjà échelonnées avec pour inconnues principales **$x$, $z$ et $t$** (pivots $1, 1, 1$).
Le rang du système est donc **$\mathrm{rank}(S) = 3$**.
Il y a $7 - 3 = 4$ inconnues libres : **$y, u, v, w \in \mathbb{R}$** *(ne pas oublier $u$, absente des équations donc totalement libre !)*.
Exprimons les inconnues principales en fonction des libres :
$$x = -2y - w, \qquad z = -w, \qquad t = -v - w.$$
L'ensemble des solutions est donc :
$$\mathcal{S} = \bigl\{\,(-2y - w,\; y,\; -w,\; -v - w,\; u,\; v,\; w) \mid (y, u, v, w) \in \mathbb{R}^4\,\bigr\},$$
c'est-à-dire $\mathcal{S} = \mathrm{Span}\bigl((-2,1,0,0,0,0,0),\; (0,0,0,0,1,0,0),\; (0,0,0,-1,0,1,0),\; (-1,0,-1,-1,0,0,1)\bigr)$, de dimension $4$ (cohérent avec $7 - 3 = 4$).`
      },
      {
        id: "ch3-ex3",
        title: "Condition de compatibilité sur $(a, b, c)$ (TD 3 Ex. 8)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Pour quels triplets $(a, b, c) \in \mathbb{R}^3$ le système suivant admet-il au moins une solution ?
$$\begin{cases} x + 2y - z = a \\ -2x - 3y + 3z = b \\ x + y - 2z = c \end{cases}$$`,
        hint: String.raw`Échelonne la matrice augmentée en appliquant les opérations aux symboles $a, b, c$.`,
        solution: String.raw`Échelonnons la matrice augmentée :
$$\left(\begin{array}{ccc|c} 1 & 2 & -1 & a \\ -2 & -3 & 3 & b \\ 1 & 1 & -2 & c \end{array}\right) \underset{\substack{L_2 \leftarrow L_2 + 2L_1 \\ L_3 \leftarrow L_3 - L_1}}{\iff} \left(\begin{array}{ccc|c} 1 & 2 & -1 & a \\ 0 & 1 & 1 & b + 2a \\ 0 & -1 & -1 & c - a \end{array}\right) \underset{L_3 \leftarrow L_3 + L_2}{\iff} \left(\begin{array}{ccc|c} 1 & 2 & -1 & a \\ 0 & 1 & 1 & b + 2a \\ 0 & 0 & 0 & a + b + c \end{array}\right).$$
La dernière ligne donne $0 = a + b + c$.
Le système admet donc des solutions si et seulement si **$a + b + c = 0$** (et dans ce cas, il admet une infinité de solutions dépendant d'un paramètre libre $z \in \mathbb{R}$).`
      },
      {
        id: "ch3-ex4",
        title: "Discussion d'un système homogène à paramètre $m$ (TD 3 Ex. 9)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Résoudre selon le paramètre $m \in \mathbb{R}$ :
$$\begin{cases} (2+m)x + 2y - z = 0 \\ 2x + (m-1)y + 2z = 0 \\ -x + 2y + (2+m)z = 0 \end{cases}$$`,
        hint: String.raw`Permute $L_1 \leftrightarrow L_3$ pour avoir un pivot $-1$ indépendant de $m$ en haut à gauche !`,
        solution: String.raw`Permutons $L_1 \leftrightarrow L_3$ (et remplaçons $L_1 \leftarrow -L_1$) afin d'éviter toute division par $m$ :
$$\begin{pmatrix} 1 & -2 & -(2+m) \\ 2 & m-1 & 2 \\ 2+m & 2 & -1 \end{pmatrix} \underset{\substack{L_2 \leftarrow L_2 - 2L_1 \\ L_3 \leftarrow L_3 - (2+m)L_1}}{\iff} \begin{pmatrix} 1 & -2 & -(2+m) \\ 0 & m+3 & 2m+6 \\ 0 & 2m+6 & (m+2)^2 - 1 \end{pmatrix}.$$
Remarquons que $(m+2)^2 - 1 = (m+1)(m+3)$ et $2m+6 = 2(m+3)$.
- **Cas 1 : $m = -3$.** Les lignes $L_2$ et $L_3$ deviennent nulles : il ne reste que $x - 2y + z = 0$. Ainsi $\mathcal{S} = \{(2y - z, y, z) \mid y, z \in \mathbb{R}\} = \mathrm{Span}((2,1,0), (-1,0,1))$ (un plan).
- **Cas 2 : $m \neq -3$.** On peut diviser $L_2$ par $m+3 \neq 0$ : $L_2$ devient $(0, 1, 2)$, puis $L_3 \leftarrow L_3 - 2(m+3)L_2$ donne en $(3,3)$ : $(m+1)(m+3) - 4(m+3) = (m+3)(m-3)$.
  - **Sous-cas 2a : $m = 3$.** $L_3$ s'annule ; on obtient $y + 2z = 0$ et $x - 2y - 5z = 0$, soit $y = -2z$ et $x = z$. D'où $\mathcal{S} = \mathrm{Span}((1, -2, 1))$ (une droite).
  - **Sous-cas 2b : $m \notin \{-3, 3\}$.** Trois pivots non nuls : la matrice est inversible et **$\mathcal{S} = \{(0, 0, 0)\}$**.`
      },
      {
        id: "ch3-ex5",
        title: "Matrice à diagonale strictement dominante (Compléments Ch. 3)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soit $A = (a_{ij}) \in \mathcal{M}_n(\mathbb{C})$ telle que pour tout $i \in \{1, \dots, n\}$, $|a_{ii}| > \sum_{j \neq i} |a_{ij}|$.
Montrer que $A$ est inversible.`,
        hint: String.raw`Raisonne par l'absurde : suppose $Ax = 0$ avec $x \neq 0$, et choisis un indice $i_0$ maximisant $|x_j|$.`,
        solution: String.raw`Montrons que $\mathrm{Ker}(A) = \{0\}$, ce qui équivaut à l'inversibilité de la matrice carrée $A$.
Supposons par l'absurde qu'il existe $x = (x_1, \dots, x_n)^\top \in \mathbb{C}^n \setminus \{0\}$ tel que $Ax = 0$.
Comme l'ensemble $\{1, \dots, n\}$ est fini, il existe un indice $i_0 \in \{1, \dots, n\}$ tel que $|x_{i_0}| = \max_{1 \le j \le n} |x_j|$. Comme $x \neq 0$, on a **$|x_{i_0}| > 0$**.
La $i_0$-ième ligne de $Ax = 0$ donne $a_{i_0 i_0} x_{i_0} = -\sum_{j \neq i_0} a_{i_0 j} x_j$. En prenant le module puis en appliquant l'inégalité triangulaire :
$$|a_{i_0 i_0}|\,|x_{i_0}| = \left|\sum_{j \neq i_0} a_{i_0 j} x_j\right| \le \sum_{j \neq i_0} |a_{i_0 j}|\,|x_j| \le |x_{i_0}| \sum_{j \neq i_0} |a_{i_0 j}|.$$
En divisant par $|x_{i_0}| > 0$, on obtient $|a_{i_0 i_0}| \le \sum_{j \neq i_0} |a_{i_0 j}|$, ce qui **contredit** l'hypothèse de diagonale strictement dominante.
Donc $\mathrm{Ker}(A) = \{0\}$, et la matrice carrée $A$ est **inversible**.`
      }
    ]
  };

  /* ==================== CHAPITRE 4 — DÉTERMINANTS ==================== */
  S.CHAPTER_EXTRAS[4] = {
    methods: [
      {
        title: String.raw`Calculer un déterminant $3 \times 3$ ou $4 \times 4$ sans erreur`,
        body: String.raw`Repère un $1$ ou $-1$ comme pivot, crée un maximum de zéros sur sa ligne/colonne via $L_i \leftarrow L_i + \lambda L_j$ (déterminant inchangé !), puis développe selon cette rangée en appliquant le damier $(-1)^{i+j}$.`
      },
      {
        title: String.raw`Factoriser un déterminant symétrique / à paramètres`,
        body: String.raw`Si toutes les lignes (ou colonnes) ont la même somme $S$, fais $C_1 \leftarrow C_1 + \dots + C_n$, factorise $S$ par $n$-linéarité, puis soustrais la 1re ligne aux autres pour trianguler.`
      },
      {
        title: String.raw`Tester l'inversibilité et la liberté via $\det$`,
        body: String.raw`Pour $n$ vecteurs dans $\mathbb{K}^n$, range-les en colonnes d'une matrice $M$ : libre $\iff$ base $\iff M$ inversible $\iff \det(M) \neq 0$.`
      },
      {
        title: String.raw`Prouver qu'un déterminant est nul par parité / transposition`,
        body: String.raw`Pense à $\det(A) = \det(A^\top)$ et $\det(\lambda A) = \lambda^n \det(A)$ (ex. $A^\top = -A$ en dimension impaire donne $\det(A) = -\det(A) = 0$).`
      },
      {
        title: String.raw`Reconnaître un déterminant de Vandermonde`,
        body: String.raw`$\begin{vmatrix} 1 & a_1 & \dots & a_1^{n-1} \\ \vdots & \vdots & & \vdots \\ 1 & a_n & \dots & a_n^{n-1} \end{vmatrix} = \prod_{1 \le i < j \le n} (a_j - a_i)$ : nul ssi deux $a_i$ sont égaux.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Écrire $\det(A + B) = \det(A) + \det(B)$.`,
        fix: String.raw`Faux ! Contre-exemple : $A = \mathbb{I}_2, B = -\mathbb{I}_2 \implies \det(0) = 0 \neq 1 + 1 = 2$.`,
        reflex: "det est multiplicatif, jamais additif."
      },
      {
        trap: String.raw`Écrire $\det(\lambda A) = \lambda \det(A)$ pour $A \in \mathcal{M}_n$.`,
        fix: String.raw`On sort $\lambda$ de **chacune** des $n$ colonnes : $\det(\lambda A) = \lambda^n \det(A)$.`,
        reflex: "Mettre la dimension n en exposant !"
      },
      {
        trap: String.raw`Oublier le signe $(-1)$ lors d'une permutation de lignes/colonnes.`,
        fix: String.raw`Chaque permutation $L_i \leftrightarrow L_j$ multiplie $\det$ par $-1$.`,
        reflex: "Compter le nombre de permutations effectuées."
      },
      {
        trap: String.raw`Remplacer $L_1 \leftarrow 2L_1$ sans diviser le déterminant final par $2$.`,
        fix: String.raw`Multiplier une ligne par $2$ **multiplie $\det$ par $2$**. Préférer $L_i \leftarrow L_i + \lambda L_j$ qui conserve $\det$.`,
        reflex: "Ne modifier la ligne cible qu'avec coefficient 1."
      },
      {
        trap: String.raw`Oublier le signe $-$ en position $(1,2), (2,1), (2,3), (3,2)$ lors du développement $3\times 3$.`,
        fix: String.raw`Toujours vérifier la parité de $i + j$ : $(-1)^{i+j}$.`,
        reflex: "Dessiner rapidement le damier + − +."
      },
      {
        trap: String.raw`Tenter de calculer $\det$ d'une matrice rectangulaire.`,
        fix: String.raw`Le déterminant n'est défini que pour les matrices **carrées** $n \times n$.`,
        reflex: "Pour une matrice p × n (p ≠ n), utiliser le rang / Gauss."
      }
    ],
    exercises: [
      {
        id: "ch4-ex1",
        title: "Déterminant $3 \\times 3$ à paramètres (TD 4 Ex. 9)",
        symbol: "♡",
        difficulty: "Facile",
        statement: String.raw`Soit $a \in \mathbb{R}$ et $A = \begin{pmatrix} 1 & 1 & a \\ 1 & a & 1 \\ a & 1 & 1 \end{pmatrix}$. Calculer $\det(A)$ et déterminer $\mathrm{rank}(A)$ en fonction de $a$.`,
        hint: String.raw`Ajoute $C_2 + C_3$ à $C_1$ pour factoriser $(a + 2)$, puis soustrais $L_1$ à $L_2$ et $L_3$.`,
        solution: String.raw`Effectuons $C_1 \leftarrow C_1 + C_2 + C_3$ (ne change pas le déterminant) et factorisons $(a+2)$ :
$$\det(A) = \begin{vmatrix} a+2 & 1 & a \\ a+2 & a & 1 \\ a+2 & 1 & 1 \end{vmatrix} = (a+2)\begin{vmatrix} 1 & 1 & a \\ 1 & a & 1 \\ 1 & 1 & 1 \end{vmatrix}.$$
Effectuons $L_1 \leftarrow L_1 - L_3$ et $L_2 \leftarrow L_2 - L_3$ :
$$\det(A) = (a+2)\begin{vmatrix} 0 & 0 & a-1 \\ 0 & a-1 & 0 \\ 1 & 1 & 1 \end{vmatrix} = -(a+2)(a-1)^2.$$
*(Développement selon la 1re colonne : $+1 \times \begin{vmatrix} 0 & a-1 \\ a-1 & 0 \end{vmatrix} = -(a-1)^2$.)*
Discussion du rang :
- Si **$a \notin \{-2, 1\}$** : $\det(A) \neq 0$, donc $A$ est inversible et **$\mathrm{rank}(A) = 3$**.
- Si **$a = 1$** : toutes les colonnes sont égales à $(1,1,1)^\top \neq 0$, donc **$\mathrm{rank}(A) = 1$**.
- Si **$a = -2$** : $\det(A) = 0$ donc $\mathrm{rank}(A) \le 2$. Or le mineur $2\times 2$ en haut à gauche vaut $\begin{vmatrix} 1 & 1 \\ 1 & -2 \end{vmatrix} = -3 \neq 0$, donc **$\mathrm{rank}(A) = 2$**.`
      },
      {
        id: "ch4-ex2",
        title: "Déterminant $4 \\times 4$ par zéros (type BDE Mai 2016 Ex. 3)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Calculer $\det(A)$ pour $A = \begin{pmatrix} 1 & 0 & 2 & 2 \\ 1 & 1 & 1 & 1 \\ 2 & 1 & 1 & 1 \\ 1 & 1 & 2 & 1 \end{pmatrix}$. La matrice $B$ obtenue en échangeant $L_2$ et $L_3$ est-elle semblable à $A$ ?`,
        hint: String.raw`Crée des zéros sur $C_2$ avec $L_3 \leftarrow L_3 - L_2$ et $L_4 \leftarrow L_4 - L_2$, puis développe selon $C_2$. Pour $B$, compare $\det(B)$ et $\det(A)$ !`,
        solution: String.raw`Observons que $C_2$ ne contient déjà qu'un $0$ et trois $1$. Effectuons $L_3 \leftarrow L_3 - L_2$ et $L_4 \leftarrow L_4 - L_2$ (déterminant inchangé) :
$$\det(A) = \begin{vmatrix} 1 & 0 & 2 & 2 \\ 1 & 1 & 1 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{vmatrix}.$$
Développons selon $C_2$ (seul le coefficient $a_{22} = 1$, de signe $(-1)^{2+2} = +1$, est non nul) :
$$\det(A) = +\begin{vmatrix} 1 & 2 & 2 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{vmatrix}.$$
Développons selon $L_2$ (seul $1$ en position $(2,1)$, signe $(-1)^{2+1} = -1$) :
$$\det(A) = -\begin{vmatrix} 2 & 2 \\ 1 & 0 \end{vmatrix} = -(0 - 2) = \mathbf{2}.$$
**$B$ est-elle semblable à $A$ ?**
Non : échanger deux lignes change le signe du déterminant, donc $\det(B) = -\det(A) = -2 \neq 2 = \det(A)$. Or deux matrices semblables ont le même déterminant. Donc **$B$ n'est pas semblable à $A$**.`
      },
      {
        id: "ch4-ex3",
        title: "Trois propriétés théoriques du déterminant (TD 4 Ex. 12)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`1. Soient $A, B \in \mathcal{M}_n(\mathbb{R})$ non nulles telles que $AB = 0$. Montrer que $\det(A) = 0$ ou $\det(B) = 0$.
2. Soit $A \in \mathcal{M}_n(\mathbb{R})$ telle que $A^2 = -\mathbb{I}_n$. Montrer que $n$ est pair et donner un exemple pour $n = 2$.
3. Soit $A \in \mathcal{M}_{2n+1}(\mathbb{R})$ antisymétrique. Montrer que $\det(A) = 0$.`,
        hint: String.raw`Utilise la multiplicativité $\det(AB) = \det(A)\det(B)$ et $\det(\lambda \mathbb{I}_n) = \lambda^n$.`,
        solution: String.raw`**1.** Par multiplicativité du déterminant, $\det(A)\det(B) = \det(AB) = \det(0) = 0$. Comme $\mathbb{R}$ est intègre, un produit de réels est nul ssi l'un des facteurs est nul, donc **$\det(A) = 0$ ou $\det(B) = 0$**.

**2.** En prenant le déterminant des deux membres de $A^2 = -\mathbb{I}_n$ :
$$(\det A)^2 = \det(A^2) = \det(-\mathbb{I}_n) = (-1)^n.$$
Or $A$ est à coefficients réels, donc $\det(A) \in \mathbb{R}$, ce qui impose $(\det A)^2 \ge 0$. Par conséquent $(-1)^n \ge 0$, soit $(-1)^n = 1$ : **$n$ est nécessairement pair**.
Exemple pour $n = 2$ : la rotation d'angle $\pi/2$, $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ vérifie $A^2 = -\mathbb{I}_2$.

**3.** Puisque $A^\top = -A$ et $2n+1$ est impair :
$$\det(A) = \det(A^\top) = \det(-A) = (-1)^{2n+1}\det(A) = -\det(A).$$
Ainsi $2\det(A) = 0$, donc **$\det(A) = 0$**.`
      },
      {
        id: "ch4-ex4",
        title: "Déterminant de Vandermonde $3 \\times 3$ (TD 4 Ex. 14)",
        symbol: "♣",
        difficulty: "Moyen",
        statement: String.raw`Soient $a, b, c \in \mathbb{R}$. Factoriser $V(a, b, c) = \begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix}$ et donner une condition nécessaire et suffisante pour que $V(a,b,c) = 0$.`,
        hint: String.raw`Effectue $C_2 \leftarrow C_2 - C_1$ et $C_3 \leftarrow C_3 - C_1$, puis factorise $(b-a)$ et $(c-a)$.`,
        solution: String.raw`Effectuons $C_2 \leftarrow C_2 - C_1$ et $C_3 \leftarrow C_3 - C_1$ :
$$V(a, b, c) = \begin{vmatrix} 1 & 0 & 0 \\ a & b - a & c - a \\ a^2 & b^2 - a^2 & c^2 - a^2 \end{vmatrix} = \begin{vmatrix} b - a & c - a \\ (b-a)(b+a) & (c-a)(c+a) \end{vmatrix}.$$
Par bilinéarité, factorisons $(b - a)$ sur la 1re colonne et $(c - a)$ sur la 2e :
$$V(a, b, c) = (b - a)(c - a)\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = (b - a)(c - a)(c - b).$$
Ainsi $V(a, b, c) = 0 \iff$ **au moins deux des réels $a, b, c$ sont égaux** ($a = b$, ou $a = c$, ou $b = c$).`
      },
      {
        id: "ch4-ex5",
        title: "Déterminant $3 \\times 3$ avec paramètre $\\lambda$ (TD 4 Ex. 17)",
        symbol: "♠",
        difficulty: "Difficile",
        statement: String.raw`Soit $A = \begin{pmatrix} 0 & 1 & 2 \\ -1 & 0 & -1 \\ -2 & 1 & 0 \end{pmatrix}$.
1. Calculer $\det(A - \lambda \mathbb{I}_3)$ et le factoriser.
2. En déduire les valeurs de $\lambda \in \mathbb{R}$ telles que $A - \lambda \mathbb{I}_3$ ne soit pas inversible, puis $\mathrm{Ker}(A - \lambda \mathbb{I}_3)$ pour $\lambda = 0$.`,
        hint: String.raw`Remarque que $L_1 + L_3$ ou développe directement : comme $A$ est antisymétrique d'ordre $3$, $\lambda = 0$ est forcément racine !`,
        solution: String.raw`**1.** Calculons $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}_3) = \begin{vmatrix} -\lambda & 1 & 2 \\ -1 & -\lambda & -1 \\ -2 & 1 & -\lambda \end{vmatrix}$ en développant selon la 1re ligne :
$$\chi_A(\lambda) = -\lambda\bigl(\lambda^2 + 1\bigr) - 1\bigl(\lambda - 2\bigr) + 2\bigl(-1 - 2\lambda\bigr)$$
$$= -\lambda^3 - \lambda - \lambda + 2 - 2 - 4\lambda = -\lambda^3 - 6\lambda = -\lambda(\lambda^2 + 6).$$
*(Vérification : $A$ est antisymétrique d'ordre $3$, donc $\det(A) = 0$ et $\mathrm{Tr}(A) = 0$, cohérent avec $-\lambda(\lambda^2+6)$ !)*

**2.** $A - \lambda \mathbb{I}_3$ n'est pas inversible ssi $\det(A - \lambda \mathbb{I}_3) = 0$. Pour $\lambda \in \mathbb{R}$, $\lambda^2 + 6 > 0$, donc l'unique solution réelle est **$\lambda = 0$**. *(Sur $\mathbb{C}$, on aurait aussi $\pm i\sqrt{6}$.)*
Pour $\lambda = 0$, $AX = 0$ s'écrit $\begin{cases} y + 2z = 0 \\ -x - z = 0 \\ -2x + y = 0 \end{cases} \iff x = -z$ et $y = -2z$. Donc **$\mathrm{Ker}(A) = \mathrm{Span}((-1, -2, 1)^\top)$** (dimension $1$).`
      }
    ]
  };
})();
