/* ==========================================================================
   SPUM101 — Fiches de cours synthétiques (Chapitres 1 à 8)
   Fidèles au polycopié de Thierry Goudon, aux compléments et aux TD 1–8
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});

  S.CHAPTERS = [
    {
      id: 1,
      num: "1",
      title: "Nombres complexes & racines carrées",
      shortTitle: "Complexes & racines",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Formes algébrique, trigonométrique et exponentielle, conjugué, module, inégalité triangulaire, racines carrées dans $\mathbb{C}$ (système $x^2-y^2=a$, $x^2+y^2=|\omega|$, $2xy=b$), équations du second degré, formules d'Euler/Moivre et racines $n$-ièmes de l'unité ($\mathbb{U}_3, \mathbb{U}_6$, $j = e^{2i\pi/3}$, $\omega = e^{i\pi/3}$).`,
      sources: [
        "Chapitre 1/Cours/Chapitre 1.pdf (Ch. 0 du poly)",
        "Chapitre 1/Cours/Chapitre 1 Résumé.pdf",
        "Chapitre 1/Cours/Chapitre 1 RacineCarreeDansC.pdf",
        "Chapitre 1/Exercices/TD 1.pdf"
      ],
      crucialPoints: [
        String.raw`Achever **impérativement** la forme cartésienne $a + ib$ (ex. $\frac{1}{1+i} = \frac{1}{2} - \frac{i}{2}$) — exigé dans l'Examen Final Janv. 2026 Ex. 3(ii).`,
        String.raw`Connaître par cœur $j = e^{2i\pi/3}$ ($j^3 = 1$, $1 + j + j^2 = 0$) et $\omega = e^{i\pi/3}$ ($\omega^3 = -1$, $\omega^2 = \omega - 1$) — tombés aux Partiels 2025 & 2026 !`,
        String.raw`Savoir résoudre $z^2 = a + ib$ sans erreur de signe grâce au signe de $2xy = b$.`
      ],
      concepts: [
        {
          title: String.raw`Trois écritures d'un complexe non nul`,
          body: String.raw`$z = x + iy = r(\cos\theta + i\sin\theta) = re^{i\theta}$ avec $r = |z| = \sqrt{x^2+y^2} = \sqrt{z\bar{z}}$, $\cos\theta = \frac{x}{r}$ et $\sin\theta = \frac{y}{r}$. Inverse : $\frac{1}{z} = \frac{\bar{z}}{|z|^2}$.`
        },
        {
          title: String.raw`Conjugué, module & inégalité triangulaire`,
          body: String.raw`$z + \bar{z} = 2\mathrm{Re}(z)$, $z - \bar{z} = 2i\mathrm{Im}(z)$, $|\mathrm{Re}(z)| \le |z|$, $|\mathrm{Im}(z)| \le |z|$, et $\forall z, z' \in \mathbb{C},\; |z + z'| \le |z| + |z'|$.`
        },
        {
          title: String.raw`Racines carrées & second degré dans $\mathbb{C}$`,
          body: String.raw`Pour $az^2 + bz + c = 0$ ($a \neq 0$), on pose $\Delta = b^2 - 4ac$ et on cherche $\delta \in \mathbb{C}$ tel que $\delta^2 = \Delta$. Les racines sont $z_{\pm} = \frac{-b \pm \delta}{2a}$.`
        },
        {
          title: String.raw`Exponentielle complexe & racines de l'unité`,
          body: String.raw`$e^{z+z'} = e^z e^{z'}$, $|e^{a+ib}| = e^a$, $\overline{e^z} = e^{\bar{z}}$. Les solutions de $z^n = 1$ sont $\mathbb{U}_n = \{e^{2ik\pi/n},\; k \in \{0,\dots,n-1\}\}$ ; pour $n \ge 2$, leur somme est nulle.`
        }
      ],
      table: {
        headers: ["Formule / Nombre", "Expression exacte", "Usage fréquent en examen"],
        rows: [
          [String.raw`Inverse de $z \neq 0$`, String.raw`$\dfrac{\bar{z}}{|z|^2} = \dfrac{x - iy}{x^2 + y^2}$`, "Forme cartésienne de $A^{-1}$ complexe"],
          [String.raw`Formules d'Euler`, String.raw`$\cos\theta = \dfrac{e^{i\theta}+e^{-i\theta}}{2}$, $\sin\theta = \dfrac{e^{i\theta}-e^{-i\theta}}{2i}$`, "Linéarisation trigonométrique"],
          [String.raw`$j = e^{2i\pi/3}$`, String.raw`$-\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$, $j^3 = 1$, $1+j+j^2 = 0$`, "Partiel 2025 Ex. 3 & matrices circulantes"],
          [String.raw`$\omega = e^{i\pi/3}$`, String.raw`$\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}$, $\omega^3 = -1$, $\omega^2 = \omega - 1$`, "Partiel 2026 Ex. 3"]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Racines carrées de $3 + 4i$`,
        badge: "Rédaction 20/20",
        text: String.raw`Soit $z = x + iy \in \mathbb{C}$ ($x, y \in \mathbb{R}$) tel que $z^2 = 3 + 4i$.
Par identification des parties réelle et imaginaire et égalité des modules ($|z|^2 = |3+4i| = \sqrt{9+16} = 5$) :
$$\begin{cases} x^2 - y^2 = 3 \\ x^2 + y^2 = 5 \\ 2xy = 4 \end{cases}$$
Par somme et différence des deux premières équations, $x^2 = 4$ et $y^2 = 1$, d'où $x \in \{-2, 2\}$ et $y \in \{-1, 1\}$.
Or $xy = 2 > 0$, donc $x$ et $y$ sont de **même signe**. Les deux racines carrées de $3 + 4i$ sont donc **$2 + i$** et **$-2 - i$**.
*Vérification :* $(2+i)^2 = 4 + 4i - 1 = 3 + 4i$.`
      },
      pitfalls: [
        String.raw`Ne jamais écrire $\sqrt{\Delta}$ pour un complexe non réel (la notation $\sqrt{\cdot}$ est réservée aux réels $\ge 0$) : introduire $\delta \in \mathbb{C}$ tel que $\delta^2 = \Delta$.`,
        String.raw`Oublier le signe de $2xy = b$ donne 4 couples $(\pm x, \pm y)$ au lieu de **2** racines opposées !`,
        String.raw`Ne jamais laisser $\frac{1}{1+i}$ non simplifié en fin de question : multiplier par le conjugué.`
      ]
    },
    {
      id: 2,
      num: "2",
      title: "Calcul matriciel, trace, transposée & inverse",
      shortTitle: "Calcul matriciel",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Produit matriciel $(AB)_{ij} = \sum_k A_{ik}B_{kj}$, non-commutativité ($AB \neq BA$), trace ($\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$), transposée ($A'$ ou $A^\top$), matrices symétriques/antisymétriques, identité $\mathbb{I}$, inverse $A^{-1}$ (en $2\times 2$, via polynôme annulateur ou nilpotence) et puissances $A^n$.`,
      sources: [
        "Chapitre 2/Cours/Chapitre 2.pdf",
        "Chapitre 3/Cours/Chapitre 3.pdf (Ch. 2 du poly)",
        "Chapitre 3/Cours/Chapitre 3 Compléments.pdf",
        "Chapitre 2/Exercices/TD 2 CalculMatriciel.pdf"
      ],
      crucialPoints: [
        String.raw`Formule d'inverse $2 \times 2$ : $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ si $ad-bc \neq 0$ — tombée à l'Examen Final Janv. 2026 Ex. 3(ii).`,
        String.raw`Savoir déduire $A^{-1}$ d'un polynôme annulateur (ex. $A^2 + A - 2\mathbb{I} = 0$) sans aucun pivot !`,
        String.raw`Toujours vérifier la trace $\mathrm{Tr}(P^{-1}AP) = \mathrm{Tr}(A)$ et le produit $AA^{-1} = \mathbb{I}$.`
      ],
      concepts: [
        {
          title: "Compatibilité et non-commutativité",
          body: String.raw`$AB$ existe si $A \in \mathcal{M}_{n,m}$ et $B \in \mathcal{M}_{m,p}$, et est de taille $n \times p$. En général $AB \neq BA$ et $AB = 0 \not\implies (A=0 \text{ ou } B=0)$.`
        },
        {
          title: String.raw`Trace et cyclité`,
          body: String.raw`Pour $A \in \mathcal{M}_n$, $\mathrm{Tr}(A) = \sum_{j=1}^n a_{jj}$ est linéaire et vérifie $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$ (même si $AB \neq BA$).`
        },
        {
          title: String.raw`Transposée, $\mathcal{S}_n$ et $\mathcal{A}_n$`,
          body: String.raw`$(A^\top)_{ij} = A_{ji}$, $(AB)^\top = B^\top A^\top$. $A$ est symétrique si $A^\top = A$ ($\dim \mathcal{S}_n = \frac{n(n+1)}{2}$), antisymétrique si $A^\top = -A$ ($\dim \mathcal{A}_n = \frac{n(n-1)}{2}$).`
        },
        {
          title: "Matrice inversible & puissances",
          body: String.raw`$A \in \mathcal{M}_n$ est inversible s'il existe $B$ telle que $AB = BA = \mathbb{I}$ (unique, notée $A^{-1}$). Pour une matrice nilpotente ($N^k = 0$), $(\mathbb{I}-N)^{-1} = \sum_{j=0}^{k-1} N^j$.`
        }
      ],
      table: {
        headers: ["Identité matricielle", "Condition indispensable", "Piège classique"],
        rows: [
          [String.raw`$(AB)^{-1} = B^{-1}A^{-1}$`, "$A, B$ carrées inversibles", String.raw`Ordre inversé (pas $A^{-1}B^{-1}$)`],
          [String.raw`$(AB)^\top = B^\top A^\top$`, "Tailles compatibles", "Ordre inversé"],
          [String.raw`$(A+B)^k = \sum \binom{k}{j} A^j B^{k-j}$`, String.raw`$AB = BA$ (commutation !)`, "Faux si $A$ et $B$ ne commutent pas"],
          [String.raw`$\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$`, String.raw`$A \in \mathcal{M}_{n,m}$, $B \in \mathcal{M}_{m,n}$`, String.raw`Toujours vrai, même si $AB \neq BA$`]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Inversibilité via polynôme annulateur (TD 2 Ex. 15)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soit $A = \begin{pmatrix} -3 & -2 \\ 2 & 2 \end{pmatrix}$. Calculons $A^2$ :
$$A^2 = \begin{pmatrix} 9 - 4 & 6 - 4 \\ -6 + 4 & -4 + 4 \end{pmatrix} = \begin{pmatrix} 5 & 2 \\ -2 & 0 \end{pmatrix}.$$
Par ailleurs, $2\mathbb{I}_2 - A = \begin{pmatrix} 5 & 2 \\ -2 & 0 \end{pmatrix}$, donc $A^2 = 2\mathbb{I}_2 - A$, soit $A(A + \mathbb{I}_2) = 2\mathbb{I}_2$.
En posant $B = \frac{1}{2}(A + \mathbb{I}_2)$, on vérifie $AB = BA = \mathbb{I}_2$.
On conclut que $A$ est **inversible** et que $A^{-1} = \frac{1}{2}\begin{pmatrix} -2 & -2 \\ 2 & 3 \end{pmatrix} = \begin{pmatrix} -1 & -1 \\ 1 & 3/2 \end{pmatrix}$.`
      },
      pitfalls: [
        String.raw`Utiliser le binôme de Newton $(A+B)^n$ sans vérifier et écrire explicitement que $AB = BA$.`,
        String.raw`Écrire $1/A$ au lieu de $A^{-1}$ (ou utiliser $A^{-1}$ avant d'avoir prouvé que $A$ est inversible).`,
        String.raw`Oublier d'inverser l'ordre dans $(AB)^{-1} = B^{-1}A^{-1}$ et $(AB)^\top = B^\top A^\top$.`
      ]
    },
    {
      id: 3,
      num: "3",
      title: "Systèmes linéaires, pivot de Gauss, Cramer & LU",
      shortTitle: "Systèmes & Gauss",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Interprétation géométrique (droites, plans, hyperplans), écriture matricielle $Ax = b$, méthode de Cramer ($2\times 2, 3\times 3$), algorithme du pivot de Gauss (permutations, opérations sur les lignes, compatibilité du second membre), décomposition $PA = LU$, coût de calcul ($\mathcal{O}(n^3)$ vs $\mathcal{O}(n\cdot n!)$) et solutions affines $x_0 + \mathrm{Ker}(A)$.`,
      sources: [
        "Chapitre 2/Cours/Chapitre 2.pdf (Ch. 1 du poly)",
        "Chapitre 2/Cours/Chapitre 2 Résumé.pdf",
        "Chapitre 5/Cours/Chapitre 5.pdf (section 3.5 PA=LU)",
        "Chapitre 3/Exercices/TD 3 SystemesLineaires.pdf"
      ],
      crucialPoints: [
        String.raw`Savoir échelonner une matrice $3\times 4$ ou $4\times 4$ **et** tester la compatibilité $Ax = c$ en appliquant exactement les mêmes opérations au second membre (tombé au Final Janv. 2026 Ex. 1 et au Partiel 2026 Ex. 2).`,
        String.raw`Si le coefficient $(1,1)$ est nul, permuter les lignes avant de démarrer Gauss (Partiel 2026 Ex. 1.2).`,
        String.raw`Structure des solutions de $Ax = b$ : si $x_0$ est solution particulière, $\mathcal{S} = x_0 + \mathrm{Ker}(A)$ (ne pas oublier la réciproque !).`
      ],
      concepts: [
        {
          title: "Pivot de Gauss & forme échelonnée",
          body: String.raw`Opérations élémentaires licites (systèmes équivalents) : permutation $L_i \leftrightarrow L_j$, dilatation $L_i \leftarrow \alpha L_i$ ($\alpha \neq 0$), transvection $L_i \leftarrow L_i + \lambda L_j$ ($i \neq j$). Les **pivots** sont les premiers coeffs non nuls de chaque ligne.`
        },
        {
          title: "Systèmes homogènes & non homogènes",
          body: String.raw`Pour $Ax = 0$, $0$ est toujours solution ; $\mathcal{S} = \mathrm{Ker}(A)$ est un SEV. Pour $Ax = b$, soit $\mathcal{S} = \emptyset$ (ligne $(0,\dots,0 \mid \beta)$ avec $\beta \neq 0$), soit $\mathcal{S} = x_0 + \mathrm{Ker}(A)$.`
        },
        {
          title: "Cramer & coût algorithmique",
          body: String.raw`Cramer donne $x_j = \frac{\det(A_j)}{\det(A)}$ si $\det(A) \neq 0$, mais coûte $\mathcal{O}(n \cdot n!)$ (inutilisable en grande dimension). Gauss / $LU$ coûte $\frac{2}{3}n^3$, soit **3 fois moins** que le calcul de $A^{-1}$ ($2n^3$).`
        },
        {
          title: "Décomposition $PA = LU$",
          body: String.raw`Si $A \in \mathcal{M}_n$ est inversible, il existe une matrice de permutation $P$, une triangulaire inférieure $L$ (diagonale de $1$) et une triangulaire supérieure $U$ telles que $PA = LU$. On résout $Ly = Pb$ (descente) puis $Ux = y$ (remontée).`
        }
      ],
      table: {
        headers: ["Méthode", "Coût asymptotique", "Quand l'utiliser"],
        rows: [
          ["Pivot de Gauss", String.raw`$\approx \frac{2}{3}n^3$`, "Système général, rang, compatibilité, noyau"],
          [String.raw`Décomposition $PA = LU$`, String.raw`$\frac{2}{3}n^3$ puis $2n^2$/RHS`, "Plusieurs seconds membres $b$, matrices creuses"],
          ["Calcul de $A^{-1}$", String.raw`$\approx 2n^3$ puis $2n^2$/RHS`, "2×2 ou si explicitement demandé (3× plus cher que $LU$)"],
          ["Cramer", String.raw`$\mathcal{O}(n \cdot n!)$`, "Uniquement $2\times 2$ ou discussion théorique simple"]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Compatibilité de $Ax = c$ (type Partiel 2026 Ex. 2.6)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soient $A = \begin{pmatrix} 1 & 0 & 1 & 2 \\ 2 & 1 & 3 & 3 \\ 1 & 1 & 2 & 1 \end{pmatrix}$ et $c = \begin{pmatrix} c_1 \\ c_2 \\ c_3 \end{pmatrix} \in \mathbb{R}^3$.
Échelonnons le système augmenté $(A \mid c)$ :
$$\left(\begin{array}{cccc|c} 1 & 0 & 1 & 2 & c_1 \\ 2 & 1 & 3 & 3 & c_2 \\ 1 & 1 & 2 & 1 & c_3 \end{array}\right) \underset{\substack{L_2 \leftarrow L_2 - 2L_1 \\ L_3 \leftarrow L_3 - L_1}}{\iff} \left(\begin{array}{cccc|c} 1 & 0 & 1 & 2 & c_1 \\ 0 & 1 & 1 & -1 & c_2 - 2c_1 \\ 0 & 1 & 1 & -1 & c_3 - c_1 \end{array}\right)$$
Puis par $L_3 \leftarrow L_3 - L_2$ :
$$\left(\begin{array}{cccc|c} 1 & 0 & 1 & 2 & c_1 \\ 0 & 1 & 1 & -1 & c_2 - 2c_1 \\ 0 & 0 & 0 & 0 & c_3 - c_2 + c_1 \end{array}\right).$$
Le système $Ax = c$ admet des solutions si et seulement si **$c_3 - c_2 + c_1 = 0$**, c'est-à-dire $c_3 = c_2 - c_1$.`
      },
      pitfalls: [
        String.raw`Oublier de modifier le **second membre** lors des opérations sur les lignes.`,
        String.raw`Multiplier une ligne par $0$ ($L_i \leftarrow 0 \cdot L_i$) ou oublier le signe $-$ dans la transvection.`,
        String.raw`Oublier d'identifier explicitement les inconnues libres ($s, t \in \mathbb{R}$) et de donner l'ensemble $\mathcal{S} = \{\dots\}$.`
      ]
    },
    {
      id: 4,
      num: "4",
      title: "Déterminants & critères d'inversibilité",
      shortTitle: "Déterminants",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Définition axiomatique ($n$-linéaire, alternée, $\det(\mathbb{I}) = 1$), développement selon une ligne ou colonne, effet des opérations élémentaires, multiplicativité $\det(AB) = \det(A)\det(B)$, $\det(A^\top) = \det(A)$, $\det(\lambda A) = \lambda^n \det(A)$, Vandermonde et équivalences d'inversibilité.`,
      sources: [
        "Chapitre 6/Cours/Chapitre 6.pdf (p. 116–118)",
        "Chapitre 6/Cours/Chapitre 6 Compléments.pdf (p. 3–8)",
        "Chapitre 4/Exercices/TD 4 Determinants.pdf"
      ],
      crucialPoints: [
        String.raw`Combiner opérations $L_i \leftarrow L_i + \alpha L_j$ (ne changent pas $\det$) puis développer selon la rangée avec le **maximum de zéros** !`,
        String.raw`Savoir par cœur les preuves classiques : $A$ antisymétrique d'ordre impair $\implies \det(A) = 0$ ; $A^2 = -\mathbb{I}_n \implies n$ pair ; $AB = 0$ ($A,B\neq 0$) $\implies \det(A)=0$ ou $\det(B)=0$.`,
        String.raw`Lien avec les valeurs propres : $\det(A) = \prod_{j=1}^n \lambda_j$ et $\lambda$ vp $\iff \det(A - \lambda \mathbb{I}) = 0$.`
      ],
      concepts: [
        {
          title: "Définition axiomatique",
          body: String.raw`Unique application $\det : (\mathbb{K}^n)^n \to \mathbb{K}$ qui est **$n$-linéaire** (linéaire par rapport à chaque colonne), **alternée** (nulle dès que deux colonnes sont égales) et normalisée par $\det(\mathbb{I}_n) = 1$.`
        },
        {
          title: "Effet des opérations élémentaires",
          body: String.raw`Permuter deux lignes/colonnes **change le signe** ($-\det$). Multiplier une seule ligne/colonne par $\lambda$ multiplie par $\lambda$ (donc $\det(\lambda A) = \lambda^n \det(A)$). Ajouter $\mu L_j$ à $L_i$ ($i \neq j$) **ne change pas** $\det(A)$.`
        },
        {
          title: "Propriétés algébriques",
          body: String.raw`$\det(AB) = \det(A)\det(B)$, $\det(A^\top) = \det(A)$, $\det(A^{-1}) = \frac{1}{\det(A)}$ si $A$ inversible, et pour une matrice triangulaire (ou diagonale), $\det(U) = \prod_{j=1}^n u_{jj}$.`
        },
        {
          title: "Critères équivalents d'inversibilité ($A \in \mathcal{M}_n$)",
          body: String.raw`$A$ inversible $\iff \det(A) \neq 0 \iff \mathrm{rank}(A) = n \iff \mathrm{Ker}(A) = \{0\} \iff \mathrm{Ran}(A) = \mathbb{K}^n \iff$ Gauss aboutit sans pivot nul.`
        }
      ],
      table: {
        headers: ["Opération / Propriété", "Effet sur $\\det(A)$", "Attention"],
        rows: [
          [String.raw`$L_i \leftrightarrow L_j$ ($i \neq j$)`, String.raw`$-\det(A)$`, "Chaque permutation inverse le signe"],
          [String.raw`$L_i \leftarrow L_i + \lambda L_j$ ($i \neq j$)`, String.raw`$\det(A)$ (inchangé)`, "Ne pas modifier la ligne pivot en même temps"],
          [String.raw`$\lambda A$ ($A \in \mathcal{M}_n$)`, String.raw`$\lambda^n \det(A)$`, String.raw`Exposant **$n$** (pas $\lambda \det(A)$ !)`],
          [String.raw`$A + B$`, "Aucune formule générale", String.raw`$\det(A+B) \neq \det A + \det B$`]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Matrice antisymétrique d'ordre impair (TD 4 Ex. 12c)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soit $A \in \mathcal{M}_{2n+1}(\mathbb{R})$ une matrice antisymétrique, c'est-à-dire vérifiant $A^\top = -A$.
En utilisant l'invariance par transposition puis la $(2n+1)$-linéarité du déterminant :
$$\det(A) = \det(A^\top) = \det(-A) = (-1)^{2n+1} \det(A) = -\det(A).$$
On en déduit $2\det(A) = 0$, et donc **$\det(A) = 0$**. La matrice $A$ n'est jamais inversible.`
      },
      pitfalls: [
        String.raw`Écrire $\det(A + B) = \det(A) + \det(B)$ ou $\det(2A) = 2\det(A)$ (en dim 3, c'est $8\det(A)$ !).`,
        String.raw`Oublier le damier des signes $(-1)^{i+j}$ lors du développement par rapport à la ligne $i$ ou la colonne $j$.`,
        String.raw`Oublier le changement de signe à chaque permutation de lignes lors d'un calcul de $\det$ par pivot.`
      ]
    },
    {
      id: 5,
      num: "5",
      title: "Applications linéaires, noyau, image & matrices",
      shortTitle: "Applications linéaires",
      priority: "partiel",
      priorityLabel: "Socle Partiel (Ch. 1–5)",
      summary: String.raw`Linéarité $f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$, endomorphismes $\mathcal{L}(E)$, noyau $\mathrm{Ker}(f)$, image $\mathrm{Ran}(f)$, injectivité/surjectivité/bijectivité, théorème du rang, matrices géométriques (rotation, symétrie, projection $P^2 = P$) et matrice $[f]_{\mathcal{E},\mathcal{F}}$.`,
      sources: [
        "Chapitre 3/Cours/Chapitre 3.pdf (p. 46–58)",
        "Chapitre 4/Cours/Chapitre 4.pdf (p. 59–61)",
        "Chapitre 5/Cours/Chapitre 5.pdf (p. 83–93)",
        "Chapitre 5/Exercices/TD 5 ApplicLin.pdf"
      ],
      crucialPoints: [
        String.raw`Savoir prouver la linéarité d'une application sur $\mathbb{R}_n[t]$ (ex. Partiel 2026 Ex. 1.4 : $L(P) = ((P+P')(0),(P+P')(1),(P+P')(2))$) — **attention aux espaces affines** comme $t^3 + xt^2 + yt + z$ !`,
        String.raw`Caractériser les projecteurs ($P^2 = P$) : $\mathbb{R}^n = \mathrm{Ran}(P) \oplus \mathrm{Ker}(P)$, et savoir décrire géométriquement $A = vv^\top$ (Partiels 2025 & 2026 Ex. 4).`,
        String.raw`En dimension finie avec $\dim E = \dim F$ : injectif $\iff$ surjectif $\iff$ bijectif.`
      ],
      concepts: [
        {
          title: "Application linéaire & endomorphisme",
          body: String.raw`$f : E \to F$ est linéaire si $\forall x, y \in E,\; \forall \lambda, \mu \in \mathbb{K},\; f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$. Conséquence immédiate : $f(0_E) = 0_F$.`
        },
        {
          title: String.raw`Noyau $\mathrm{Ker}(f)$ et Image $\mathrm{Ran}(f)$`,
          body: String.raw`$\mathrm{Ker}(f) = \{x \in E,\; f(x) = 0_F\}$ (SEV de $E$). $\mathrm{Ran}(f) = \{f(x),\; x \in E\}$ (SEV de $F$). $f$ est injective $\iff \mathrm{Ker}(f) = \{0_E\}$, surjective $\iff \mathrm{Ran}(f) = F$.`
        },
        {
          title: "Matrice associée $[f]_{\\mathcal{E},\\mathcal{F}}$",
          body: String.raw`Les colonnes de la matrice de $f$ dans les bases $\mathcal{E} = (e_1,\dots,e_n)$ et $\mathcal{F} = (f_1,\dots,f_p)$ sont les coordonnées de $f(e_1), \dots, f(e_n)$ dans $\mathcal{F}$.`
        },
        {
          title: "Projecteurs et symétries",
          body: String.raw`Si $E = E_1 \oplus E_2$, la projection $p$ sur $E_1$ parallèlement à $E_2$ vérifie $p^2 = p$, $\mathrm{Ran}(p) = E_1$, $\mathrm{Ker}(p) = E_2$. La symétrie $s = 2p - \mathrm{Id}$ vérifie $s^2 = \mathrm{Id}$.`
        }
      ],
      table: {
        headers: ["Application usuelle", "Formule / Matrice", "Propriété clé"],
        rows: [
          [String.raw`Rotation d'angle $\theta$ dans $\mathbb{R}^2$`, String.raw`$\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$`, String.raw`$R_\theta^2 = R_{2\theta}$, orthogonale`],
          ["Projection orthogonale sur $\\mathrm{Span}(v)$ ($\\|v\\|=1$)", String.raw`$A = v v^\top$`, String.raw`$A^2 = A$, $\mathrm{rank}(A) = 1$`],
          ["Dérivation $\\mathbb{R}_n[X] \\to \\mathbb{R}_{n-1}[X]$", String.raw`$P \mapsto P'$`, String.raw`$\mathrm{Ker} = \mathbb{R}_0[X]$, surjective`],
          ["Symétrie $s$ par rapport à $E_1$ // $E_2$", String.raw`$s = 2p - \mathrm{Id}$`, String.raw`$s^2 = \mathrm{Id}$, vp $+1$ et $-1$`]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Image et noyau de $A = vv^\top$ (Partiel 2026 Ex. 4)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soit $v = (a, a, 1-a)^\top \in \mathbb{R}^3$ ($a \in \mathbb{R}$) et $A = vv^\top$.
**Non-nullité de $v$ :** Si $a \neq 0$, la première composante de $v$ est non nulle ; si $a = 0$, $v = (0,0,1)^\top \neq 0$. Donc dans tous les cas **$v \neq 0$** (et $\|v\|^2 = 3a^2 - 2a + 1 > 0$).
Pour tout $u \in \mathbb{R}^3$, $Au = v(v^\top u) = (v \cdot u)v$.
- **Image (double inclusion) :** Pour tout $u \in \mathbb{R}^3$, $Au \in \mathrm{Span}(v)$, donc $\mathrm{Ran}(A) \subset \mathrm{Span}(v)$. Réciproquement, $Av = \|v\|^2 v$, donc $v = A\left(\frac{v}{\|v\|^2}\right) \in \mathrm{Ran}(A)$. Par linéarité, **$\mathrm{Ran}(A) = \mathrm{Span}(v)$** ($\mathrm{rank}(A) = 1$).
- **Noyau :** $Au = 0 \iff (v \cdot u)v = 0 \iff v \cdot u = 0$ (car $v \neq 0$), donc **$\mathrm{Ker}(A) = v^\perp$** ($\dim = 2$).`
      },
      pitfalls: [
        String.raw`Croire que $P \mapsto P(0)$ sur $\{t^3 + xt^2 + yt + z\}$ est linéaire (ce n'est **pas** un EV car $0$ n'y est pas ! Il faut se placer sur $\mathbb{R}_3[t]$).`,
        String.raw`Confondre $\mathrm{Ker}(f) \subset E$ (départ) et $\mathrm{Ran}(f) \subset F$ (arrivée), notamment pour une matrice rectangulaire $p \times n$.`,
        String.raw`Oublier la double inclusion pour prouver $\mathrm{Ran}(A) = \mathrm{Span}(v)$.`
      ]
    },
    {
      id: 6,
      num: "6",
      title: "Espaces vectoriels, familles, bases, rang & changement de base",
      shortTitle: "EV, bases & changement",
      priority: "terminal",
      priorityLabel: "Priorité Final (Ch. 6–8)",
      summary: String.raw`Sous-espaces vectoriels, $\mathrm{Span}$, familles libres/liées/génératrices, bases et dimension, théorème de la base incomplète, formule de Grassmann, somme directe $E_1 \oplus E_2$, théorème du rang (et lien SVD / Eckart-Young), matrice de passage $P_{\mathcal{E},\mathcal{E}'}$ et formules $A' = P^{-1}AP$ / $A' = Q^{-1}AP$.`,
      sources: [
        "Chapitre 4/Cours/Chapitre 4.pdf (p. 62–83)",
        "Chapitre 5/Cours/Chapitre 5.pdf (p. 83–109)",
        "Chapitre 6/Cours/Chapitre 6.pdf (p. 119–129)",
        "Complement_Theoreme_Eckart-Young_Moodle.pdf",
        "Chapitre 6/Exercices/TD 6 EV_Familles_Bases.pdf"
      ],
      crucialPoints: [
        String.raw`**Sujet ultra-fréquent :** L'exercice 1 de l'Examen Final Janv. 2026 est presque identique à l'exemple p. 79–83 du poly (matrice $4\times 4$, $E_1, E_2, E_1+E_2$, test $v \notin E$, $\mathrm{Ker}(A)$ et $E_1 \cap E_2$).`,
        String.raw`Calculer $[f]_{\mathcal{B}'}$ **directement** (calculer $f(e'_j)$ et exprimer dans $\mathcal{B}'$) évite souvent d'inverser $P$ (Examen Final Janv. 2026 Ex. 2(vi)) !`,
        String.raw`Ne jamais oublier de vérifier la cohérence avec le **théorème du rang** et la **formule de Grassmann**.`
      ],
      concepts: [
        {
          title: "Base, dimension & base incomplète",
          body: String.raw`Une base est une famille **libre et génératrice**. En dimension $n$, toute famille libre (resp. génératrice) de $n$ vecteurs est une base. Toute famille libre de $k < n$ vecteurs se complète en une base.`
        },
        {
          title: "Somme directe & formule de Grassmann",
          body: String.raw`$\dim(E_1 + E_2) = \dim E_1 + \dim E_2 - \dim(E_1 \cap E_2)$. Somme directe $E_1 \oplus E_2 \iff E_1 \cap E_2 = \{0_E\}$ (décomposition unique $x = x_1 + x_2$).`
        },
        {
          title: "Théorème du rang & lien Eckart-Young",
          body: String.raw`Pour $f \in \mathcal{L}(E,F)$ ($\dim E, \dim F < \infty$), $\dim(\mathrm{Ker}(f)) + \mathrm{rank}(f) = \dim(E)$. La SVD ($A = U\Sigma V^\top$) rend ce théorème visible sur $\Sigma$.`
        },
        {
          title: String.raw`Matrice de passage $P_{\mathcal{E},\mathcal{E}'}$`,
          body: String.raw`Colonnes = coordonnées des **nouveaux** vecteurs $\mathcal{E}'$ dans l'**ancienne** base $\mathcal{E}$. Alors $X = PX'$, et pour $f \in \mathcal{L}(E)$, $[f]_{\mathcal{E}'} = P^{-1}[f]_{\mathcal{E}}P$ (matrices *semblables*).`
        }
      ],
      table: {
        headers: ["Formule clé", "Contexte", "Vérification rapide"],
        rows: [
          [String.raw`$\dim(\mathrm{Ker}\,f) + \mathrm{rank}(f) = \dim E$`, String.raw`$f : E \to F$ linéaire`, "C'est toujours la dim de l'espace de **départ**"],
          [String.raw`$\dim(E_1+E_2) = \dim E_1 + \dim E_2 - \dim(E_1\cap E_2)$`, "Deux SEV $E_1, E_2$", String.raw`Si $E_1 \oplus E_2$, $\dim(E_1\cap E_2) = 0$`],
          [String.raw`$X_{\mathcal{E}} = P_{\mathcal{E},\mathcal{E}'} X'_{\mathcal{E}'}$`, "Changement de coordonnées", String.raw`$P e'_j$ dans $\mathcal{E}$ = colonne $j$ de $P$`],
          [String.raw`$[f]_{\mathcal{E}'} = P^{-1}[f]_{\mathcal{E}}P$`, "Endomorphisme (semblables)", String.raw`$\mathrm{Tr}([f]_{\mathcal{E}'}) = \mathrm{Tr}([f]_{\mathcal{E}})$`]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Somme directe $F \oplus G = \mathbb{R}^3$`,
        badge: "Rédaction 20/20",
        text: String.raw`Soient $F = \{(x,y,z)\in\mathbb{R}^3 : x+2y+z=0\}$ et $G = \mathrm{Span}(u)$ avec $u = (1,0,1)^\top$.
1. **Dimensions :** $F$ est défini par une équation non triviale dans $\mathbb{R}^3$, donc $\dim F = 2$ (base $((1,0,-1),(-2,1,0))$). Comme $u \neq 0$, $\dim G = 1$.
2. **Intersection :** Soit $v \in F \cap G$. Puisque $v \in G$, il existe $\lambda \in \mathbb{R}$ tel que $v = \lambda(1,0,1) = (\lambda, 0, \lambda)$. Puisque $v \in F$, $\lambda + 2(0) + \lambda = 0$, soit $2\lambda = 0$, donc $\lambda = 0$ et $v = 0$. Ainsi $F \cap G = \{0\}$.
3. **Conclusion :** $F$ et $G$ sont en somme directe, et par la formule de Grassmann, $\dim(F \oplus G) = \dim F + \dim G = 2 + 1 = 3 = \dim(\mathbb{R}^3)$. Par conséquent, **$\mathbb{R}^3 = F \oplus G$**.`
      },
      pitfalls: [
        String.raw`Extraire les colonnes pivots de la matrice **échelonnée** au lieu des colonnes **d'origine** de $A$ pour former une base de $\mathrm{Ran}(A)$ !`,
        String.raw`Inverser $P$ et $P^{-1}$ dans $[f]_{\mathcal{E}'} = P^{-1}[f]_{\mathcal{E}}P$ (toujours retester sur $e'_j$ !).`,
        String.raw`Dans le théorème du rang, mettre $\dim F$ (arrivée) au lieu de $\dim E$ (départ).`
      ]
    },
    {
      id: 7,
      num: "7",
      title: "Valeurs propres, diagonalisation, Aⁿ, eᴬ & réduction",
      shortTitle: "Réduction & diag.",
      priority: "terminal",
      priorityLabel: "Priorité Final (Ch. 6–8)",
      summary: String.raw`Valeurs/vecteurs propres ($v \neq 0$), spectre $\sigma(A)$, polynôme caractéristique $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$, multiplicités algébrique $\alpha_j$ et géométrique $n_j$, diagonalisation ($A = PDP^{-1}$), théorème spectral (matrices symétriques réelles), Cayley-Hamilton, calcul de $A^n$ et $e^{tA}$, trigonalisation, Dunford ($D+N$) et blocs de Jordan.`,
      sources: [
        "Chapitre 6/Cours/Chapitre 6.pdf (p. 130–136)",
        "Chapitre 7/Cours/Chapitre 7.pdf (p. 137–162)",
        "Chapitre 8/Cours/Chapitre 8.pdf (p. 163–212)",
        "Chapitre 7/Exercices/TD 7 Reduction.pdf"
      ],
      crucialPoints: [
        String.raw`**Cœur absolu de l'examen final (13/28 pts en janv. 2026 !) :** reconnaître une vp, calculer $E_\lambda = \mathrm{Ker}(A-\lambda\mathbb{I})$, utiliser $\mathrm{Tr}(A)$ pour trouver la dernière vp, factoriser $\chi_A$, justifier la diagonalisabilité, écrire $P$ et $D$ dans le **même ordre** avec $P^{-1}AP = D$.`,
        String.raw`**Erratum officiel Cours 8 p. 168 :** le théorème spectral s'applique aux matrices **symétriques réelles** ($A^\top = A$ dans $\mathcal{M}_n(\mathbb{R})$) ou hermitiennes ($A^\star = A$ dans $\mathcal{M}_n(\mathbb{C})$), **jamais** aux symétriques complexes non hermitiennes.`,
        String.raw`Savoir déduire $A^n = PD^nP^{-1}$, $e^{tA} = Pe^{tD}P^{-1}$ (uniquement si diagonalisable !), et gérer le cas non diagonalisable via $T = D + N$ ($DN = ND$ + binôme).`
      ],
      concepts: [
        {
          title: String.raw`Polynôme caractéristique (convention Goudon)`,
          body: String.raw`$\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$. Degré $n$, terme dominant $(-1)^n \lambda^n$, terme constant $\det(A)$. On a toujours $\sum \alpha_j \lambda_j = \mathrm{Tr}(A)$ et $\prod \lambda_j^{\alpha_j} = \det(A)$.`
        },
        {
          title: "Multiplicités & diagonalisabilité",
          body: String.raw`Pour chaque vp $\lambda_j$, $1 \le n_j = \dim E_{\lambda_j} \le \alpha_j$. $A$ est diagonalisable sur $\mathbb{K} \iff \chi_A$ scindé sur $\mathbb{K}$ et $\forall j,\; n_j = \alpha_j \iff \sum \dim E_{\lambda_j} = n$.`
        },
        {
          title: "Théorème spectral & Cayley-Hamilton",
          body: String.raw`Si $A \in \mathcal{S}_n(\mathbb{R})$, $A$ est diagonalisable en **base orthonormée** ($A = PDP^\top$, $P^\top P = \mathbb{I}$). Pour toute $A \in \mathcal{M}_n$, **Cayley-Hamilton** : $\chi_A(A) = 0$.`
        },
        {
          title: String.raw`Puissances $A^n$, exponentielle $e^{tA}$, Dunford & Jordan`,
          body: String.raw`Si $A = PDP^{-1}$, $A^n = PD^nP^{-1}$ et $e^{tA} = P\,\mathrm{diag}(e^{t\lambda_j})\,P^{-1}$. Sinon sur $\mathbb{C}$, $A$ est trigonalisable, se décompose en $A = D + N$ ($DN=ND$, $N$ nilpotente), et se jordanise.`
        }
      ],
      table: {
        headers: ["Situation", "Diagonalisable ?", "Conséquence directe"],
        rows: [
          [String.raw`$n$ vp distinctes dans $\mathbb{K}$`, "Oui (toujours)", String.raw`Toutes de mult. $1 \implies n_j = \alpha_j = 1$`],
          [String.raw`$A$ symétrique **réelle** ($A^\top = A$)`, "Oui, en BON sur $\\mathbb{R}$", String.raw`$P^{-1} = P^\top$, vp toutes réelles`],
          [String.raw`$A$ symétrique **complexe** ($A^\top = A$)`, "**Pas garanti !**", "Contre-exemple : $\\begin{pmatrix} 1 & i \\\\ i & -1 \\end{pmatrix}$"],
          [String.raw`$\exists j,\; n_j < \alpha_j$`, "Non", "Passer par trigonalisation / Dunford / Jordan"]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Diagonalisation via trace (Final Janv. 2026 Ex. 2)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soit $A = \begin{pmatrix} -4 & -5 & 5 \\ -5 & -4 & -5 \\ 5 & -5 & -4 \end{pmatrix}$ et $v = (-2, -1, 1)^\top$.
1. On calcule $Av = (18, 9, -9)^\top = -9v$. Comme $v \neq 0$, **$-9$ est valeur propre** de $A$.
2. Résolvons $(A + 9\mathbb{I})X = 0$ : les trois lignes sont proportionnelles à $x - y + z = 0$, donc $E_{-9} = \mathrm{Span}((1,1,0)^\top, (1,0,-1)^\top)$ est de **dimension $2$**.
3. Comme $2 = \dim E_{-9} \le \alpha_{-9}$, la dernière valeur propre $\mu$ vérifie $2(-9) + \mu = \mathrm{Tr}(A) = -12$, d'où **$\mu = 6$**. Donc $\chi_A(\lambda) = \det(A-\lambda\mathbb{I}) = -(\lambda + 9)^2(\lambda - 6)$.
4. $(A - 6\mathbb{I})X = 0$ donne $E_6 = \mathrm{Span}((1,-1,1)^\top)$ ($\dim = 1$).
5. Comme $\dim E_{-9} + \dim E_6 = 2 + 1 = 3 = \dim(\mathbb{R}^3)$, $A$ est **diagonalisable**. Avec $P = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 0 & -1 \\ 0 & -1 & 1 \end{pmatrix}$ et $D = \mathrm{diag}(-9,-9,6)$, on a **$P^{-1}AP = D$**.`
      },
      pitfalls: [
        String.raw`Oublier « $v \neq 0$ » dans la définition de vecteur propre (sanctionné directement).`,
        String.raw`Appliquer $e^A = P\,\mathrm{diag}(e^{\lambda_j})\,P^{-1}$ ou $A^n = PD^nP^{-1}$ à une matrice **non diagonalisable**.`,
        String.raw`Ne pas aligner l'ordre des colonnes de $P$ avec l'ordre des valeurs propres sur la diagonale de $D$.`,
        String.raw`Appliquer le théorème spectral à une matrice symétrique à coefficients **complexes** (erratum Cours 8 p. 168).`
      ]
    },
    {
      id: 8,
      num: "8",
      title: "Géométrie euclidienne, Gram-Schmidt & projection orthogonale",
      shortTitle: "Géométrie euclidienne",
      priority: "terminal",
      priorityLabel: "Priorité Final (Ch. 6–8)",
      summary: String.raw`Produit scalaire usuel sur $\mathbb{R}^n$ et hermitien sur $\mathbb{C}^n$, formes bilinéaires symétriques (FBS) et formes quadratiques (FQ), norme, Cauchy-Schwarz, Pythagore, orthogonal $G^\perp$, base orthonormée, matrices orthogonales ($Q^\top Q = \mathbb{I}$), procédé de Gram-Schmidt ($A = QR$), projection orthogonale $P_G(x)$ et produit scalaire de Frobenius.`,
      sources: [
        "Syllabus_SPUM101_Moodle.pdf (§6)",
        "Resume_Du_Cours_Complet_Moodle.pdf (p. 22)",
        "Poly_Notes_De_Cours_Complet_Moodle.pdf (S248–S295)",
        "Chapitre 8/Exercices/TD 8 GeometrieEuclidienne.pdf"
      ],
      crucialPoints: [
        String.raw`Savoir orthonormaliser une famille de 2 ou 3 vecteurs par **Gram-Schmidt** (tombé à l'Examen 2025 S2 Ex. 5 et à l'Examen type 2024 Ex. 5 !).`,
        String.raw`Savoir donner un système d'équations de $F^\perp$ (un produit scalaire nul par vecteur d'une base de $F$ : $v_1 \cdot x = 0$ et $v_2 \cdot x = 0$).`,
        String.raw`Retenir que la formule de projection $P_G(x) = \sum (x|q_j)q_j$ exige une base **orthonormée** (sinon diviser par $\|e_j\|^2$ si seulement orthogonale !).`
      ],
      concepts: [
        {
          title: "Produit scalaire, FBS & forme quadratique",
          body: String.raw`Une FBS $F$ est un produit scalaire ssi elle est **définie positive** ($F(x,x) > 0$ pour $x \neq 0$). Forme quadratique : $q(x) = F(x,x)$ ; polarisation : $F(x,y) = \frac{1}{2}(q(x+y) - q(x) - q(y))$. Sur $\mathbb{C}^n$ : $(x|y) = \sum x_j \overline{y_j}$.`
        },
        {
          title: "Cauchy-Schwarz & Pythagore",
          body: String.raw`Cauchy-Schwarz : $|(x|y)| \le \|x\|\|y\|$ (égalité $\iff x, y$ colinéaires), entraînant $\|x+y\| \le \|x\|+\|y\|$. Pythagore : $(x|y) = 0 \implies \|x+y\|^2 = \|x\|^2 + \|y\|^2$.`
        },
        {
          title: "Orthogonal, Gram-Schmidt & $A = QR$",
          body: String.raw`$G^\perp = \{y \in E : \forall x \in G,\; (x|y) = 0\}$ vérifie $G \oplus G^\perp = E$. Gram-Schmidt transforme une famille libre $(u_1,\dots,u_k)$ en une BON $(q_1,\dots,q_k)$ et donne $A = QR$.`
        },
        {
          title: "Projection orthogonale & matrices orthogonales",
          body: String.raw`Pour $(q_1,\dots,q_p)$ BON de $G$, $P_G(x) = \sum_{j=1}^p (x|q_j)q_j$ minimise $\|x - y\|$ pour $y \in G$. Une matrice orthogonale $Q$ vérifie $Q^\top Q = \mathbb{I}$, $\|Qx\| = \|x\|$ et $\det(Q) = \pm 1$.`
        }
      ],
      table: {
        headers: ["Outil euclidien", "Formule exacte", "Condition d'application"],
        rows: [
          ["Cauchy-Schwarz", String.raw`$|(x|y)| \le \|x\|\,\|y\|$`, "Tout produit scalaire ; égalité $\\iff$ liés"],
          ["Gram-Schmidt", String.raw`$\tilde{q}_{k+1} = u_{k+1} - \sum_{j=1}^k (u_{k+1}|q_j)q_j$, $q_{k+1} = \frac{\tilde{q}_{k+1}}{\|\tilde{q}_{k+1}\|}$`, "Famille libre, $(q_j)$ déjà **orthonormée**"],
          ["Projection orthogonale", String.raw`$P_G(x) = \sum_{j=1}^p (x|q_j)q_j$`, "$(q_1,\\dots,q_p)$ **BON** de $G$"],
          ["Frobenius sur $\\mathcal{M}_n(\\mathbb{R})$", String.raw`$(A|B) = \mathrm{Tr}(A^\top B)$, $\\|A\\|_F^2 = \sum a_{ij}^2$`, "Produit scalaire matriciel standard"]
        ]
      },
      proofSample: {
        title: String.raw`Modèle de preuve — Projection orthogonale sur un plan (type TD 8 Ex. 7)`,
        badge: "Rédaction 20/20",
        text: String.raw`Soient $u = (2,2,-1)^\top$, $v = (2,-1,2)^\top$ et $b = (1,2,3)^\top$ dans $\mathbb{R}^3$. Notons $\Pi = \mathrm{Span}(u, v)$.
1. **Base orthonormée de $\Pi$ :** Calculons $(u|v) = 4 - 2 - 2 = 0$, donc $(u, v)$ est déjà orthogonale (et libre car $u, v \neq 0$). De plus $\|u\| = \sqrt{4+4+1} = 3$ et $\|v\| = \sqrt{4+1+4} = 3$. Ainsi $q_1 = \frac{1}{3}(2,2,-1)^\top$ et $q_2 = \frac{1}{3}(2,-1,2)^\top$ forment une **BON de $\Pi$**.
2. **Projection orthogonale :**
$$(b|q_1) = \frac{2+4-3}{3} = 1, \qquad (b|q_2) = \frac{2-2+6}{3} = 2.$$
Donc $P_\Pi(b) = 1 \cdot q_1 + 2 \cdot q_2 = \frac{1}{3}(2,2,-1)^\top + \frac{2}{3}(2,-1,2)^\top = (2, 0, 1)^\top$.
*Vérification :* $b - P_\Pi(b) = (-1, 2, 2)^\top$ est bien orthogonal à $u$ ($-2+4-2=0$) et à $v$ ($-2-2+4=0$).`
      },
      pitfalls: [
        String.raw`Oublier le **conjugué** sur le second argument dans le produit scalaire hermitien sur $\mathbb{C}^n$.`,
        String.raw`Appliquer $P_G(x) = \sum (x|e_j)e_j$ à une base qui n'est **pas orthonormée** (il faut soit normaliser, soit diviser par $\|e_j\|^2$ si orthogonale).`,
        String.raw`Dans Gram-Schmidt, soustraire $(u_{k+1}|u_j)u_j$ au lieu d'utiliser les vecteurs **orthonormés** $q_j$ déjà construits.`
      ]
    }
  ];
})();
