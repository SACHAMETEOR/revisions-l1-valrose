/* ==========================================================================
   SPUM101 — Cours détaillé fidèle à Thierry Goudon (Chapitres 1 à 4)
   Définitions, théorèmes, compléments et 4 schémas SVG adaptatifs
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[1] = {
    intro: String.raw`Dans le polycopié de Thierry Goudon, ce chapitre correspond au **Chapitre 0 : Guide de survie sur les nombres complexes**, complété par la fiche ` + "`Chapitre 1 RacineCarreeDansC.pdf`" + String.raw`. Ces outils reviennent directement dans les calculs de systèmes complexes, de bases de $\mathbb{C}^3$ et de valeurs propres non réelles.`,
    sections: [
      {
        title: "1. Construction algébrique, plan complexe, module et conjugué",
        paragraphs: [
          String.raw`On définit $\mathbb{C} = \{z = x + iy,\; x \in \mathbb{R},\; y \in \mathbb{R}\}$ avec $i^2 = -1$. La partie réelle est $\mathrm{Re}(z) = x$ et la partie imaginaire est $\mathrm{Im}(z) = y$ (attention : $y$ est un **réel**, sans $i$). Les opérations sont $(x+iy) + (x'+iy') = (x+x') + i(y+y')$ et $(x+iy)(x'+iy') = (xx'-yy') + i(xy'+yx')$.`,
          String.raw`Géométriquement, à $z = x+iy$ correspond le point $M(x,y)$ (**image** de $z$ ; $z$ est l'**affixe** de $M$). Le vecteur $\overrightarrow{MM'}$ a pour affixe $z' - z$, le module $|z| = \sqrt{x^2+y^2}$ mesure la distance $OM$, et le conjugué $\bar{z} = x - iy$ correspond au symétrique par rapport à l'axe réel.`
        ],
        bullets: [
          String.raw`$|z|^2 = z\bar{z}$, $\; z + \bar{z} = 2\mathrm{Re}(z)$, $\; z - \bar{z} = 2i\mathrm{Im}(z)$.`,
          String.raw`Inverse d'un complexe non nul $z \neq 0$ : $\dfrac{1}{z} = \dfrac{\bar{z}}{|z|^2}$ (toujours simplifier en forme cartésienne $a + ib$).`,
          String.raw`Inégalité triangulaire : pour tous $z, z' \in \mathbb{C}$, $|z + z'| \le |z| + |z'|$.`
        ]
      },
      {
        title: "2. Racines carrées dans $\\mathbb{C}$ et équation du second degré",
        paragraphs: [
          String.raw`Soit $\omega = a + ib \in \mathbb{C}$ ($a, b \in \mathbb{R}$). Chercher $z = x + iy$ ($x, y \in \mathbb{R}$) tel que $z^2 = \omega$ donne $x^2 - y^2 = a$ et $2xy = b$. Pour résoudre proprement et sans erreur, on **ajoute l'égalité des modules** $x^2 + y^2 = \sqrt{a^2 + b^2}$.`,
          String.raw`On obtient $x^2 = \frac{\sqrt{a^2+b^2} + a}{2} \ge 0$ et $y^2 = \frac{\sqrt{a^2+b^2} - a}{2} \ge 0$, puis le signe de $xy = b/2$ sélectionne exactement **deux racines carrées opposées** ($\delta$ et $-\delta$). Pour $az^2 + bz + c = 0$ ($a \neq 0$), si $\delta^2 = \Delta = b^2 - 4ac$, les racines sont $z_{\pm} = \frac{-b \pm \delta}{2a}$.`
        ],
        callout: {
          type: "warn",
          title: "Notation interdite en complexe",
          body: String.raw`Ne jamais écrire $\sqrt{3 + 4i}$ ni $\sqrt{\Delta}$ lorsque $\Delta \notin \mathbb{R}_+$ : la fonction racine carrée n'est définie que sur $[0, +\infty[$. Écrire « Soit $\delta \in \mathbb{C}$ tel que $\delta^2 = \Delta$ ».`
        }
      },
      {
        title: "3. Forme trigonométrique, exponentielle complexe & racines de l'unité",
        paragraphs: [
          String.raw`L'exponentielle complexe $e^z = \sum_{n=0}^{\infty} \frac{z^n}{n!}$ vérifie $e^{z+z'} = e^z e^{z'}$, $\overline{e^z} = e^{\bar{z}}$ et $|e^{a+ib}| = e^a$. Multiplier un complexe par $e^{i\theta_*}$ réalise une **rotation d'angle $\theta_*$** autour de l'origine (en particulier multiplier par $i$ = rotation de $\pi/2$).`,
          String.raw`Les racines $n$-ièmes de l'unité ($z^n = 1$) sont $e^{2ik\pi/n}$ pour $k \in \{0,\dots,n-1\}$ : elles forment un polygone régulier à $n$ sommets sur le cercle unité. Pour $n \ge 2$, leur somme est nulle ($\sum_{k=0}^{n-1} e^{2ik\pi/n} = 0$) et leur produit vaut $(-1)^{n-1}$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Plan complexe : $z = re^{i\theta}$, rotation par $i$ et racines cubiques $\mathbb{U}_3 = \{1, j, j^2\}$`,
      caption: String.raw`Multiplier par $e^{i\theta_*}$ tourne le vecteur de $\theta_*$. La somme vectorielle $1 + j + j^2$ est nulle par symétrie du triangle équilatéral.`,
      svg: `<svg viewBox="0 0 640 205" role="img" aria-label="Plan complexe et racines cubiques de l'unité">
  <g transform="translate(0,0)">
    <rect x="8" y="8" width="304" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
    <line x1="36" y1="138" x2="292" y2="138" stroke="var(--text-soft)" stroke-width="1.2"/>
    <line x1="115" y1="24" x2="115" y2="180" stroke="var(--text-soft)" stroke-width="1.2"/>
    <text x="286" y="153" font-size="11" fill="var(--text-soft)">Re</text>
    <text x="122" y="34" font-size="11" fill="var(--text-soft)">Im</text>
    <line x1="115" y1="138" x2="232" y2="72" stroke="var(--accent)" stroke-width="2.4"/>
    <circle cx="232" cy="72" r="4.5" fill="var(--accent)"/>
    <text x="239" y="68" font-size="12" font-weight="700" fill="var(--accent-text)">z = x + iy = re^(iθ)</text>
    <line x1="232" y1="72" x2="232" y2="138" stroke="var(--text-soft)" stroke-dasharray="3,3"/>
    <line x1="115" y1="72" x2="232" y2="72" stroke="var(--text-soft)" stroke-dasharray="3,3"/>
    <text x="226" y="154" font-size="11" fill="var(--text)">x</text>
    <text x="102" y="76" font-size="11" fill="var(--text)">y</text>
    <path d="M 155 138 A 40 40 0 0 0 149 119" fill="none" stroke="var(--warn)" stroke-width="1.8"/>
    <text x="160" y="128" font-size="11" font-weight="700" fill="var(--warn-text)">θ</text>
    <line x1="115" y1="138" x2="62" y2="48" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4,3"/>
    <circle cx="62" cy="48" r="4" fill="var(--ok)"/>
    <text x="22" y="42" font-size="11.5" font-weight="700" fill="var(--ok-text)">iz (+π/2)</text>
    <text x="160" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">Module r = |z| et rotation</text>
  </g>
  <g transform="translate(328,0)">
    <rect x="8" y="8" width="304" height="189" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
    <line x1="65" y1="98" x2="255" y2="98" stroke="var(--text-soft)" stroke-width="1.2"/>
    <line x1="160" y1="22" x2="160" y2="174" stroke="var(--text-soft)" stroke-width="1.2"/>
    <circle cx="160" cy="98" r="58" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4,3"/>
    <polygon points="218,98 131,48 131,148" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="2"/>
    <circle cx="218" cy="98" r="4.5" fill="var(--ok)"/>
    <circle cx="131" cy="48" r="4.5" fill="var(--warn)"/>
    <circle cx="131" cy="148" r="4.5" fill="var(--thm)"/>
    <text x="226" y="94" font-size="12" font-weight="700" fill="var(--ok-text)">1</text>
    <text x="86" y="44" font-size="11.5" font-weight="700" fill="var(--warn-text)">j = e^(2iπ/3)</text>
    <text x="86" y="160" font-size="11.5" font-weight="700" fill="var(--thm-text)">j² = j̄</text>
    <text x="160" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">1 + j + j² = 0 et j³ = 1</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[2] = {
    intro: String.raw`Dans le cours de Th. Goudon, le calcul matriciel émerge naturellement des systèmes linéaires (Ch. 1 du poly) puis des applications linéaires (Ch. 2 du poly). Retiens surtout : compatibilité des tailles, **non-commutativité**, cyclité de la trace, propriétés de la transposée et raccourcis d'inversion.`,
    sections: [
      {
        title: "1. Produit matriciel, action sur un vecteur & non-commutativité",
        paragraphs: [
          String.raw`Une matrice $A = (a_{ij}) \in \mathcal{M}_{n,m}(\mathbb{K})$ possède $n$ **lignes** et $m$ **colonnes**. Son action sur $x \in \mathbb{K}^m$ donne $Ax \in \mathbb{K}^n$ avec $(Ax)_i = \sum_{j=1}^m a_{ij}x_j$, qui est aussi la combinaison linéaire des colonnes de $A$ pondérées par les $x_j$ : $Ax = \sum_{j=1}^m x_j C_j$.`,
          String.raw`Le produit $AB$ (avec $A \in \mathcal{M}_{n,m}$ et $B \in \mathcal{M}_{m,p}$) appartient à $\mathcal{M}_{n,p}$ : $(AB)_{ij} = \sum_{k=1}^m A_{ik} B_{kj}$ (ligne $i$ de $A$ « scalaires » colonne $j$ de $B$). Le produit est associatif et distributif, mais **non commutatif** : $AB \neq BA$ en général.`
        ],
        callout: {
          type: "info",
          title: "Contre-exemple du cours (poly p. 51)",
          body: String.raw`$\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix} \neq \begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$.`
        }
      },
      {
        title: "2. Trace, transposée, matrices symétriques & antisymétriques",
        paragraphs: [
          String.raw`Pour $A \in \mathcal{M}_n(\mathbb{K})$, $\mathrm{Tr}(A) = \sum_{j=1}^n a_{jj}$. C'est une forme linéaire qui vérifie la cyclité **$\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$** pour toutes matrices compatibles $A \in \mathcal{M}_{n,m}$ et $B \in \mathcal{M}_{m,n}$.`,
          String.raw`La transposée $A'$ (ou $A^\top$) s'obtient en échangeant lignes et colonnes. On a $(AB)^\top = B^\top A^\top$. Toute matrice carrée se décompose de manière unique en somme d'une matrice symétrique ($A^\top = A$) et d'une matrice antisymétrique ($A^\top = -A$) : $A = \frac{A+A^\top}{2} + \frac{A-A^\top}{2}$.`
        ]
      },
      {
        title: "3. Matrice inverse, nilpotence & méthodes rapides",
        paragraphs: [
          String.raw`En dimension $2$, si $ad - bc \neq 0$, $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. Pour inverser une matrice carrée quelconque, on dispose de trois armes : **Gauss-Jordan** sur $(A \mid \mathbb{I}) \to (\mathbb{I} \mid A^{-1})$, **polynôme annulateur** (ex. $A^3+A^2+A+\mathbb{I}=0 \implies A^{-1} = -(A^2+A+\mathbb{I})$), ou **série finie de Neumann** pour $\mathbb{I} - N$ lorsque $N^k = 0$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Mécanisme du produit matriciel $(AB)_{ij} = \sum_{k=1}^m A_{ik} B_{kj}$`,
      caption: String.raw`La compatibilité des dimensions impose que le nombre de colonnes de $A$ égale le nombre de lignes de $B$.`,
      svg: `<svg viewBox="0 0 640 175" role="img" aria-label="Schéma produit matriciel ligne par colonne">
  <rect x="8" y="8" width="624" height="159" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- Matrice A -->
  <rect x="44" y="42" width="136" height="90" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
  <rect x="48" y="72" width="128" height="22" rx="4" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="112" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">A (n × m)</text>
  <text x="112" y="87" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-text)">ligne i</text>
  <text x="198" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-soft)">×</text>
  <!-- Matrice B -->
  <rect x="216" y="28" width="110" height="118" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
  <rect x="258" y="32" width="26" height="110" rx="4" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="271" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">B (m × p)</text>
  <text x="271" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok-text)" transform="rotate(-90 271 92)">colonne j</text>
  <text x="352" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-soft)">=</text>
  <!-- Matrice AB -->
  <rect x="378" y="42" width="110" height="90" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
  <rect x="420" y="72" width="26" height="22" rx="4" fill="var(--warn-bg)" stroke="var(--warn)" stroke-width="1.8"/>
  <text x="433" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">AB (n × p)</text>
  <text x="433" y="87" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn-text)">(i,j)</text>
  <!-- Rappel formule -->
  <text x="556" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">AB ≠ BA</text>
  <text x="556" y="94" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">en général</text>
  <text x="556" y="114" text-anchor="middle" font-size="10.5" fill="var(--accent-text)">Tr(AB) = Tr(BA)</text>
  <text x="556" y="132" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">(AB)ᵀ = BᵀAᵀ</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[3] = {
    intro: String.raw`Le **Chapitre 1 du poly** (*Systèmes d'équations linéaires*) + la section 3.5 (**$PA = LU$**) sont au cœur de tous les partiels et examens finaux. Maîtriser l'échelonnement de Gauss sans erreur de signe et traiter correctement le second membre garantit énormément de points.`,
    sections: [
      {
        title: "1. Interprétation géométrique dans $\\mathbb{R}^2$, $\\mathbb{R}^3$ et $\\mathbb{R}^n$",
        paragraphs: [
          String.raw`Une équation linéaire $ax + by = \alpha$ représente une droite affine dans $\mathbb{R}^2$ (orthogonale à $(a,b)$). Un système $2\times 2$ cherche l'intersection de deux droites : unique si $\det(A) \neq 0$ (sécantes), vide (parallèles distinctes) ou droite entière (confondues) si $\det(A) = 0$.`,
          String.raw`Dans $\mathbb{R}^3$, $ax + by + cz = \alpha$ définit un **plan** orthogonal au vecteur normal $(a,b,c)$. Deux plans non parallèles se coupent selon une droite. Dans $\mathbb{R}^n$, $\vec{x}\cdot\vec{v} = 0$ définit un **hyperplan** (de dimension $n-1$ si $\vec{v} \neq 0$).`
        ]
      },
      {
        title: "2. Algorithme du pivot de Gauss & discussion de compatibilité",
        paragraphs: [
          String.raw`À l'étape $k$, si le coefficient diagonal $(k,k)$ est nul, on **permute** la ligne $k$ avec une ligne $j > k$ ayant un coefficient non nul en colonne $k$. Si tous les coefficients $a_{j,k}$ ($j \ge k$) sont nuls, le pivot n'existe pas en colonne $k$ : on passe à la colonne $k+1$ (et si $A$ est carrée, cela prouve qu'elle est **non inversible** !).`,
          String.raw`Pour étudier $Ax = c$ avec $c$ paramétrique, on échelonne la matrice augmentée $(A \mid c)$. Toute ligne entièrement nulle dans $A$ impose la nullité de la composante correspondante dans $c$ transformé : c'est la **condition de compatibilité** ($c \in \mathrm{Ran}(A)$).`
        ],
        callout: {
          type: "ok",
          title: "Astuce officielle (Partiels 2025 & 2026 + Compléments Ch. 3)",
          body: String.raw`Si une matrice carrée est **à diagonale strictement dominante** ($\forall i,\; |a_{ii}| > \sum_{j\neq i} |a_{ij}|$), elle est automatiquement inversible (preuve par l'absurde en choisissant $i_0$ maximisant $|x_j|$ dans $Ax = 0$).`
        }
      },
      {
        title: "3. Décomposition $PA = LU$ et coût algorithmique",
        paragraphs: [
          String.raw`Une opération de transvection $L_i \leftarrow L_i - \ell_{ik} L_k$ revient à multiplier à gauche par $L^{(k)} = \mathbb{I} - \ell_{ik} E_{ik}$ (d'inverse $\mathbb{I} + \ell_{ik} E_{ik}$). On obtient ainsi **$PA = LU$**, où $P$ regroupe les permutations de lignes, $L$ est triangulaire inférieure à diagonale de $1$, et $U$ est triangulaire supérieure.`,
          String.raw`Résoudre $LUx = Pb$ se fait en $\mathcal{O}(n^2)$ par **descente** ($Ly = Pb$) puis **remontée** ($Ux = y$). C'est 3 fois moins coûteux que d'inverser $A$ ($2n^3$ contre $\frac{2}{3}n^3$ pour $LU$), et bien plus stable numériquement (préserve les zéros des matrices creuses).`
        ]
      }
    ],
    diagram: {
      title: String.raw`Système $2 \times 2$ : les 3 situations géométriques`,
      caption: String.raw`Le déterminant $\det(A) = ad - bc$ indique instantanément si les deux droites sont sécantes ($\det \neq 0$) ou parallèles ($\det = 0$).`,
      svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Trois cas d'un système linéaire 2x2">
  <g transform="translate(0,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="28" y1="118" x2="184" y2="38" stroke="var(--accent)" stroke-width="2.4"/>
    <line x1="34" y1="36" x2="178" y2="122" stroke="var(--warn)" stroke-width="2.4"/>
    <circle cx="107" cy="79" r="5" fill="var(--ok)"/>
    <text x="106" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok-text)">det(A) ≠ 0 : 1 solution</text>
    <text x="106" y="149" text-anchor="middle" font-size="10" fill="var(--text-muted)">droites sécantes</text>
  </g>
  <g transform="translate(214,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="32" y1="104" x2="178" y2="34" stroke="var(--accent)" stroke-width="2.4"/>
    <line x1="32" y1="126" x2="178" y2="56" stroke="var(--warn)" stroke-width="2.4"/>
    <text x="106" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--err-text)">det(A) = 0 : 0 solution</text>
    <text x="106" y="149" text-anchor="middle" font-size="10" fill="var(--text-muted)">parallèles distinctes</text>
  </g>
  <g transform="translate(428,0)">
    <rect x="8" y="8" width="196" height="148" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
    <line x1="32" y1="112" x2="180" y2="40" stroke="var(--accent)" stroke-width="4" opacity="0.65"/>
    <line x1="32" y1="112" x2="180" y2="40" stroke="var(--warn)" stroke-width="2" stroke-dasharray="6,5"/>
    <text x="106" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-text)">det(A) = 0 : ∞ solutions</text>
    <text x="106" y="149" text-anchor="middle" font-size="10" fill="var(--text-muted)">droites confondues</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[4] = {
    intro: String.raw`Introduit dès le $2\times 2$ et $3\times 3$ puis axiomatisé au Chapitre 6 (` + "`Chapitre 6.pdf`" + String.raw` p. 116–118 et ` + "`Compléments Ch. 6`" + String.raw`), le déterminant est l'outil clé pour tester l'inversibilité, la liberté d'une famille carrée et calculer le polynôme caractéristique $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$.`,
    sections: [
      {
        title: "1. Caractérisation axiomatique & conséquences immédiates",
        paragraphs: [
          String.raw`Il existe une unique fonction $\det : (\mathbb{K}^n)^n \to \mathbb{K}$ qui est **$n$-linéaire** (linéaire sur chaque colonne, les autres étant fixées), **alternée** (nulle dès que deux colonnes coïncident) et vérifiant $\det(e_1,\dots,e_n) = 1$.`,
          String.raw`Conséquences directes : si une colonne est nulle, $\det(A) = 0$ ; si deux colonnes sont échangées, $\det$ est multiplié par $-1$ ; ajouter une combinaison linéaire des autres colonnes à une colonne ne modifie pas $\det$. Grâce à $\det(A^\top) = \det(A)$ (prouvé via $PA = LU$ dans les compléments Ch. 6), **toutes ces règles valent aussi sur les lignes**.`
        ]
      },
      {
        title: "2. Stratégie de calcul sans erreur (sans calculatrice)",
        paragraphs: [
          String.raw`Le développement brutal d'un $4 \times 4$ selon une ligne pleine demande 4 déterminants $3 \times 3$ : source garantie d'erreurs de signe ! On **combine toujours** des opérations $L_i \leftarrow L_i + \alpha L_j$ ou $C_i \leftarrow C_i + \alpha C_j$ pour faire apparaître un maximum de zéros, puis on développe selon cette rangée avec le signe $(-1)^{i+j}$.`,
          String.raw`Pour les déterminants à paramètres (ex. $a, b, c$), repérer les sommes constantes par ligne/colonne (remplacer $C_1 \leftarrow C_1 + \dots + C_n$, factoriser), ou soustraire une ligne aux autres pour factoriser $(b-a)$, $(c-a)$ (méthode Vandermonde).`
        ]
      },
      {
        title: "3. Multiplicativité & applications théoriques classiques",
        paragraphs: [
          String.raw`Pour toutes matrices carrées $A, B \in \mathcal{M}_n(\mathbb{K})$, $\det(AB) = \det(A)\det(B)$ (en revanche **$\det(A+B) \neq \det A + \det B$** en général !). Si $A$ est inversible, $1 = \det(AA^{-1}) = \det(A)\det(A^{-1})$, d'où $\det(A^{-1}) = \frac{1}{\det(A)}$. Deux matrices semblables ($B = P^{-1}AP$) ont le même déterminant.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Damier des signes $(-1)^{i+j}$ pour le développement ($3 \times 3$ et $4 \times 4$)`,
      caption: String.raw`Choisis toujours la ligne ou colonne contenant le plus de zéros, et applique le signe correspondant à chaque coefficient.`,
      svg: `<svg viewBox="0 0 640 165" role="img" aria-label="Damier des signes du déterminant 3x3 et 4x4">
  <rect x="8" y="8" width="624" height="149" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <!-- 3x3 -->
  <text x="150" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Damier 3 × 3</text>
  <g transform="translate(96,46)" font-size="15" font-weight="700" text-anchor="middle">
    <rect x="0" y="0" width="34" height="30" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="17" y="21" fill="var(--ok-text)">+</text>
    <rect x="38" y="0" width="34" height="30" rx="4" fill="var(--err-bg)" stroke="var(--err)"/><text x="55" y="21" fill="var(--err-text)">−</text>
    <rect x="76" y="0" width="34" height="30" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="93" y="21" fill="var(--ok-text)">+</text>
    <rect x="0" y="34" width="34" height="30" rx="4" fill="var(--err-bg)" stroke="var(--err)"/><text x="17" y="55" fill="var(--err-text)">−</text>
    <rect x="38" y="34" width="34" height="30" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="55" y="55" fill="var(--ok-text)">+</text>
    <rect x="76" y="34" width="34" height="30" rx="4" fill="var(--err-bg)" stroke="var(--err)"/><text x="93" y="55" fill="var(--err-text)">−</text>
    <rect x="0" y="68" width="34" height="30" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="17" y="89" fill="var(--ok-text)">+</text>
    <rect x="38" y="68" width="34" height="30" rx="4" fill="var(--err-bg)" stroke="var(--err)"/><text x="55" y="89" fill="var(--err-text)">−</text>
    <rect x="76" y="68" width="34" height="30" rx="4" fill="var(--ok-bg)" stroke="var(--ok)"/><text x="93" y="89" fill="var(--ok-text)">+</text>
  </g>
  <!-- 4x4 -->
  <text x="415" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Règles d'or</text>
  <g transform="translate(260,52)" font-size="12" fill="var(--text)">
    <text x="0" y="12">• <tspan font-weight="700" fill="var(--ok-text)">Lᵢ ← Lᵢ + λLⱼ (i≠j)</tspan> : det inchangé</text>
    <text x="0" y="36">• <tspan font-weight="700" fill="var(--warn-text)">Lᵢ ↔ Lⱼ (i≠j)</tspan> : signe opposé (−det)</text>
    <text x="0" y="60">• <tspan font-weight="700" fill="var(--accent-text)">det(λA) = λⁿ det(A)</tspan> (n colonnes !)</text>
    <text x="0" y="84">• <tspan font-weight="700" fill="var(--err-text)">det(AB) = det(A)det(B)</tspan>, det(Aᵀ) = det(A)</text>
  </g>
</svg>`
    }
  };
})();
