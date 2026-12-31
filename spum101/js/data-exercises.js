/* ==========================================================================
   SPUM101 — Quiz fautes de copie & V/F (24), Flashcards Questions de cours (32),
   Check-list anti-fautes (10) et 2 Examens blancs chronométrés de 2h
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});

  /* ========================================================================
     1. 24 FAUTES DE COPIE & VRAI/FAUX PIÉGÉS (tous chapitres)
     ======================================================================== */
  S.QUIZ_ITEMS = [
    /* Rédaction (Bertault + Goudon) */
    {
      id: "qz-1", category: "Rédaction", source: "Bertault — Introduire les variables",
      question: "Quelle est la faute dans cet extrait de copie ?",
      copy: String.raw`$\forall x \in \mathbb{R}^3$, la matrice $A$ envoie $x$ sur $Ax$ qui est dans l'image de $A$.`,
      options: [
        "L'affirmation est fausse mathématiquement",
        String.raw`Symbole $\forall$ mêlé à une phrase en français`,
        "Il fallait écrire $Ax \\in \\mathrm{Ker}(A)$",
        "Aucune faute"
      ],
      answer: 1,
      explain: String.raw`Conformément au manuel de Bertault, on écrit soit en français (« Pour tout $x \in \mathbb{R}^3$, $Ax$ appartient à $\mathrm{Ran}(A)$. »), soit entièrement en symboles (« $\forall x \in \mathbb{R}^3 : Ax \in \mathrm{Ran}(A)$. »).`
    },
    {
      id: "qz-2", category: "Rédaction", source: "Bertault — Poser vs Noter",
      question: "Quelle formulation est grammaticalement et mathématiquement correcte ?",
      copy: String.raw`Introduction d'une matrice de passage $P$.`,
      options: [
        String.raw`On pose $P$ la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$.`,
        String.raw`On note $P$ la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$.`,
        String.raw`On note $P = (v_1 \mid v_2 \mid v_3)$ la base.`,
        String.raw`Soit $P$ = une matrice inversible.`
      ],
      answer: 1,
      explain: String.raw`Règle exacte : **« On pose $P = \dots$ »** (avec le signe $=$) ou **« On note $P$ la matrice $\dots$ »** (sans le signe $=$).`
    },
    {
      id: "qz-3", category: "Rédaction", source: "Goudon — Définition de vecteur propre",
      question: "Pourquoi cette définition perd-elle des points à l'examen final de Goudon ?",
      copy: String.raw`« $\lambda \in \mathbb{C}$ est valeur propre de $A$ s'il existe $v \in \mathbb{C}^n$ tel que $Av = \lambda v$. »`,
      options: [
        "Il faut remplacer $\\mathbb{C}$ par $\\mathbb{R}$",
        String.raw`Il manque la condition cruciale **$v \neq 0$**`,
        "Il faut écrire $vA = \\lambda v$",
        "Il manque $\\det(A) \\neq 0$"
      ],
      answer: 1,
      explain: String.raw`Sans « $v$ **non nul** », tout scalaire $\lambda \in \mathbb{C}$ serait valeur propre (en prenant $v = 0$, car $A0 = \lambda 0$ est toujours vrai !).`
    },
    {
      id: "qz-4", category: "Rédaction", source: "Bertault — Flèche ⇒ abusive",
      question: "Quelle amélioration rédactionnelle attendue manque ici ?",
      copy: String.raw`$\det(A) = 0 \implies A$ non inversible $\implies \mathrm{Ker}(A) \neq \{0\} \implies \mathrm{rank}(A) < n$.`,
      options: [
        "Il faut utiliser des $\\iff$ uniquement pour les deux premières flèches",
        String.raw`La flèche $\implies$ ne remplace pas « donc » : il faut rédiger avec des mots de liaison français (*donc, ainsi, par conséquent*)`,
        "L'énoncé est faux : $\\det(A)=0$ implique $\\mathrm{rank}(A)=n$",
        "Il faut supprimer $\\mathrm{Ker}(A)$"
      ],
      answer: 1,
      explain: String.raw`Bertault insiste : $\implies$ n'est pas l'abréviation de « donc ». Enchaîner « Or $\det(A) = 0$, donc $A$ n'est pas inversible ; par conséquent $\mathrm{Ker}(A) \neq \{0\}$ et $\mathrm{rank}(A) < n$. »`
    },

    /* Complexes & Matrices */
    {
      id: "qz-5", category: "Complexes & Matrices", source: "Ch. 1 — Racine carrée complexe",
      question: String.raw`Vrai ou Faux : la notation $\sqrt{3 + 4i}$ désigne rigoureusement $2 + i$.`,
      copy: String.raw`Extrait : « $\Delta = 3 + 4i$, donc $\sqrt{\Delta} = 2 + i$. »`,
      options: [
        "Vrai car $(2+i)^2 = 3+4i$",
        String.raw`Faux : le symbole $\sqrt{\cdot}$ est réservé aux réels positifs ; un complexe non nul a deux racines carrées opposées`,
        "Vrai seulement si $\\mathrm{Re}(\\Delta) > 0$",
        "Faux car $(2+i)^2 = 5 + 4i$"
      ],
      answer: 1,
      explain: String.raw`On introduit $\delta \in \mathbb{C}$ tel que $\delta^2 = \Delta$ (ici $\delta = 2 + i$ et $-\delta = -2 - i$ sont toutes deux racines carrées de $3 + 4i$).`
    },
    {
      id: "qz-6", category: "Complexes & Matrices", source: "Ch. 1 — Partiels 2025/2026",
      question: String.raw`Soit $\omega = e^{i\pi/3}$. Laquelle de ces égalités est **exacte** ?`,
      copy: String.raw`Test sur les racines 3e et 6e de l'unité.`,
      options: [
        String.raw`$\omega^3 = 1$ et $1 + \omega + \omega^2 = 0$`,
        String.raw`$\omega^3 = -1$ et $\omega^2 = \omega - 1$`,
        String.raw`$\omega^3 = i$ et $\omega^2 = -\omega$`,
        String.raw`$\omega^3 = -1$ et $1 + \omega + \omega^2 = 0$`
      ],
      answer: 1,
      explain: String.raw`Ne pas confondre $\omega = e^{i\pi/3}$ ($\omega^3 = e^{i\pi} = -1$, donc $\omega^2 - \omega + 1 = 0$) avec $j = e^{2i\pi/3}$ ($j^3 = 1$, $1 + j + j^2 = 0$).`
    },
    {
      id: "qz-7", category: "Complexes & Matrices", source: "Ch. 2 — Produit matriciel",
      question: String.raw`Vrai ou Faux : si $A, B \in \mathcal{M}_n(\mathbb{R})$ vérifient $AB = 0$, alors $A = 0$ ou $B = 0$.`,
      copy: String.raw`Extrait : « Comme $A(B - \mathbb{I}) = 0$, on a $A = 0$ ou $B = \mathbb{I}$. »`,
      options: [
        "Vrai pour toutes matrices carrées",
        String.raw`Faux : $\mathcal{M}_n(\mathbb{R})$ possède des diviseurs de zéro (ex. $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ vérifie $A^2 = 0$)`,
        "Vrai seulement si $n = 2$",
        "Faux uniquement sur $\\mathbb{C}$"
      ],
      answer: 1,
      explain: String.raw`On ne peut conclure $B = 0$ à partir de $AB = 0$ que si **$A$ est inversible** !`
    },
    {
      id: "qz-8", category: "Complexes & Matrices", source: "Ch. 2 — Binôme & inverse",
      question: String.raw`Pour deux matrices inversibles $A, B \in \mathcal{M}_n(\mathbb{R})$, que vaut $(AB)^{-1}$ ?`,
      copy: String.raw`Simplification d'un produit matriciel.`,
      options: [
        String.raw`$A^{-1} B^{-1}$`,
        String.raw`$B^{-1} A^{-1}$`,
        String.raw`$\frac{1}{AB}$`,
        String.raw`$A B^{-1}$`
      ],
      answer: 1,
      explain: String.raw`$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = \mathbb{I}_n$. L'ordre est impérativement inversé (idem pour $(AB)^\top = B^\top A^\top$).`
    },

    /* Systèmes & Déterminants */
    {
      id: "qz-9", category: "Systèmes & Déterminants", source: "Ch. 4 — Additivité du déterminant",
      question: "Quelle est l'erreur fatale dans ce calcul ?",
      copy: String.raw`« $\det(A + \mathbb{I}_3) = \det(A) + \det(\mathbb{I}_3) = \det(A) + 1$. »`,
      options: [
        String.raw`$\det(\mathbb{I}_3)$ vaut $3$, pas $1$`,
        String.raw`Le déterminant n'est **pas additif** : $\det(A + B) \neq \det(A) + \det(B)$ en général`,
        "Il fallait écrire $\\det(A) - 1$",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`Le déterminant est multiplicatif ($\det(AB) = \det A \det B$) et multilinéaire colonne par colonne, mais jamais additif sur les matrices !`
    },
    {
      id: "qz-10", category: "Systèmes & Déterminants", source: "Ch. 4 — Homogénéité du déterminant",
      question: String.raw`Soit $A \in \mathcal{M}_3(\mathbb{R})$ avec $\det(A) = 5$. Que vaut $\det(-2A)$ ?`,
      copy: String.raw`Un étudiant écrit : « $\det(-2A) = -2 \det(A) = -10$. »`,
      options: [
        String.raw`$-10$ (l'étudiant a raison)`,
        String.raw`$-40$, car $\det(-2A) = (-2)^3 \det(A) = -8 \times 5$`,
        String.raw`$40$, car $|-2|^3 = 8$`,
        String.raw`$25$`
      ],
      answer: 1,
      explain: String.raw`En dimension $n = 3$, le facteur $-2$ sort de chacune des $3$ colonnes : $(-2)^3 \det(A) = -8 \times 5 = -40$.`
    },
    {
      id: "qz-11", category: "Systèmes & Déterminants", source: "Ch. 3 — Pivot de Gauss",
      question: String.raw`Pendant un pivot de Gauss sur $(A \mid b)$, quelle opération est **illégale** (non équivalente) ?`,
      copy: String.raw`Choix d'opérations élémentaires sur les lignes.`,
      options: [
        String.raw`$L_1 \leftrightarrow L_3$`,
        String.raw`$L_2 \leftarrow L_2 - 3L_1$`,
        String.raw`$L_2 \leftarrow 0 \cdot L_2$`,
        String.raw`$L_3 \leftarrow \frac{1}{2} L_3$`
      ],
      answer: 2,
      explain: String.raw`Multiplier une ligne par $0$ détruit l'information et n'est pas réversible ! Une dilatation exige un scalaire $\alpha \neq 0$.`
    },
    {
      id: "qz-12", category: "Systèmes & Déterminants", source: "Ch. 3 — Coût algorithmique",
      question: String.raw`D'après le cours de Th. Goudon, pourquoi préfère-t-on la décomposition $PA = LU$ au calcul de $A^{-1}$ en grande dimension ?`,
      copy: String.raw`Question théorique du Chapitre 1 du poly.`,
      options: [
        String.raw`$LU$ fonctionne même pour les matrices rectangulaires non inversibles`,
        String.raw`$LU$ coûte $\approx \frac{2}{3}n^3$ (3× moins cher que $A^{-1}$ en $2n^3$), préserve la structure creuse et est plus stable numériquement`,
        String.raw`Cramer est encore plus rapide que $LU$`,
        String.raw`Résoudre $Ax = b$ via $A^{-1}b$ coûte $\mathcal{O}(n^4)$`
      ],
      answer: 1,
      explain: String.raw`Calculer $A^{-1}$ coûte $2n^3$ (vs $\frac{2}{3}n^3$ pour $LU$) et détruit en général les zéros d'une matrice creuse. (Cramer coûte $\mathcal{O}(n \cdot n!)$, impraticable !)`
    },

    /* Applications & EV */
    {
      id: "qz-13", category: "Applications & EV", source: "Ch. 5 — Partiel 2026 Ex. 1.4",
      question: String.raw`Pourquoi l'ensemble $\mathcal{E} = \{t^3 + xt^2 + yt + z : (x,y,z) \in \mathbb{R}^3\}$ n'est-il **pas** un espace vectoriel ?`,
      copy: String.raw`Extrait : « L'application $P \mapsto P(0)$ définie sur $\mathcal{E}$ est linéaire. »`,
      options: [
        "Les polynômes ne forment jamais un espace vectoriel",
        String.raw`Le polynôme nul $0$ n'appartient pas à $\mathcal{E}$ (son coeff. en $t^3$ vaut $1$, pas $0$)`,
        "$\mathcal{E}$ est de dimension infinie",
        "Il manque la condition $x = y$"
      ],
      answer: 1,
      explain: String.raw`$\mathcal{E}$ est un sous-espace **affine** de $\mathbb{R}_3[t]$. Il faut définir l'application linéaire sur l'espace vectoriel $\mathbb{R}_3[t]$ tout entier !`
    },
    {
      id: "qz-14", category: "Applications & EV", source: "Ch. 6 — Base de Ran(A)",
      question: String.raw`Après échelonnement de $A$ en une matrice $U$ dont les pivots sont en colonnes $1$ et $3$, quelle est une base de $\mathrm{Ran}(A)$ ?`,
      copy: String.raw`Extrait : « Donc les colonnes $1$ et $3$ de $U$ forment une base de $\mathrm{Ran}(A)$. »`,
      options: [
        "Exact, $U$ et $A$ ont la même image",
        String.raw`Faux : les opérations sur les lignes changent l'image ; il faut prendre les colonnes $1$ et $3$ de la matrice **$A$ d'origine**`,
        "Il faut prendre les lignes $1$ et $2$ de $U$",
        "Il faut prendre toutes les colonnes non nulles de $U$"
      ],
      answer: 1,
      explain: String.raw`Les opérations élémentaires sur les lignes conservent les relations de dépendance entre colonnes (et $\mathrm{Ker}(A)$), **pas** l'espace $\mathrm{Ran}(A)$. Extraire toujours dans **$A$** !`
    },
    {
      id: "qz-15", category: "Applications & EV", source: "Ch. 6 — Somme directe",
      question: String.raw`Vrai ou Faux : dans $\mathbb{R}^4$, si deux SEV $F$ et $G$ vérifient $\dim F = 2$ et $\dim G = 2$, alors $\mathbb{R}^4 = F \oplus G$.`,
      copy: String.raw`Extrait : « Comme $\dim F + \dim G = 2 + 2 = 4 = \dim\mathbb{R}^4$, $F$ et $G$ sont supplémentaires. »`,
      options: [
        "Vrai automatiquement en dimension finie",
        String.raw`Faux : il faut **en plus** vérifier $F \cap G = \{0\}$ (sinon $F = G$ serait un contre-exemple !)`,
        "Vrai seulement si $F$ et $G$ sont orthogonaux",
        "Faux car $\\dim F$ doit valoir $1$ ou $3$"
      ],
      answer: 1,
      explain: String.raw`La somme des dimensions ne suffit jamais seule : il faut vérifier **$F \cap G = \{0\}$** (ou $F + G = \mathbb{R}^4$).`
    },
    {
      id: "qz-16", category: "Applications & EV", source: "Ch. 6 — Changement de base",
      question: String.raw`Si $P = P_{\mathcal{B}, \mathcal{B}'}$ contient les coordonnées des nouveaux vecteurs $\mathcal{B}'$ dans l'ancienne base $\mathcal{B}$, quelle est la formule pour un endomorphisme $f$ ?`,
      copy: String.raw`Lien entre $A = [f]_{\mathcal{B}}$ et $A' = [f]_{\mathcal{B}'}$.`,
      options: [
        String.raw`$A' = P A P^{-1}$`,
        String.raw`$A' = P^{-1} A P$`,
        String.raw`$A' = P^\top A$`,
        String.raw`$A' = A P$`
      ],
      answer: 1,
      explain: String.raw`Comme $X = PX'$, on a $AX = APX' = PA'X'$, d'où **$A' = P^{-1}AP$** (et si $A'$ est diagonale, les colonnes de $P$ sont les vecteurs propres !).`
    },

    /* Réduction */
    {
      id: "qz-17", category: "Réduction", source: "Ch. 7 — Erratum Cours 8 p. 168",
      question: String.raw`Vrai ou Faux : toute matrice complexe $A \in \mathcal{M}_n(\mathbb{C})$ vérifiant $A^\top = A$ est diagonalisable.`,
      copy: String.raw`Extrait : « $A$ est symétrique, donc d'après le théorème spectral elle est diagonalisable. »`,
      options: [
        "Vrai sur $\\mathbb{R}$ comme sur $\\mathbb{C}$",
        String.raw`Faux : sur $\mathbb{C}$, le théorème spectral exige **hermitienne** ($A^\star = \overline{A}^\top = A$). Contre-exemple : $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$`,
        "Vrai seulement si $\\det(A) \\neq 0$",
        "Faux : même sur $\\mathbb{R}$, symétrique ne suffit pas"
      ],
      answer: 1,
      explain: String.raw`C'est exactement l'**erratum signalé par Thierry Goudon** sur le Cours 8 p. 168 : $A = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ vérifie $A^\top = A$, $A \neq 0$ et $A^2 = 0$, donc n'est **pas** diagonalisable !`
    },
    {
      id: "qz-18", category: "Réduction", source: "Ch. 7 — Matrices semblables",
      question: String.raw`Vrai ou Faux : si deux matrices $A, B \in \mathcal{M}_n(\mathbb{R})$ ont le même polynôme caractéristique, alors elles sont semblables.`,
      copy: String.raw`Comparaison de $\mathbb{I}_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`,
      options: [
        "Vrai toujours",
        String.raw`Faux : $\mathbb{I}_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont $\chi(\lambda) = (\lambda - 1)^2$ mais des espaces propres de dimensions différentes ($2 \neq 1$)`,
        "Vrai si $n = 2$",
        "Vrai si $\\mathrm{Tr}(A) = \\mathrm{Tr}(B)$"
      ],
      answer: 1,
      explain: String.raw`La réciproque est fausse ! Il faut comparer aussi la diagonalisabilité et les dimensions des espaces propres (cf. TD 7 Ex. 3).`
    },
    {
      id: "qz-19", category: "Réduction", source: "Ch. 7 — Exponentielle matricielle",
      question: String.raw`Vrai ou Faux : pour toutes matrices $A, B \in \mathcal{M}_n(\mathbb{C})$, on a $e^{A + B} = e^A e^B$.`,
      copy: String.raw`Application à la décomposition $A = D + N$.`,
      options: [
        "Vrai pour toutes matrices carrées",
        String.raw`Faux en général : cette identité exige que **$A$ et $B$ commutent** ($AB = BA$)`,
        "Vrai seulement si $A$ et $B$ sont inversibles",
        "Faux : $e^{A+B}$ vaut $e^A + e^B$"
      ],
      answer: 1,
      explain: String.raw`Dans Dunford ($A = D + N$), on peut écrire $e^{tA} = e^{tD} e^{tN}$ **précisément parce que $DN = ND$** !`
    },
    {
      id: "qz-20", category: "Réduction", source: "Ch. 7 — Non-diagonalisabilité",
      question: String.raw`Une matrice $A \in \mathcal{M}_3(\mathbb{R})$ a pour polynôme caractéristique $\chi_A(\lambda) = -(\lambda - 2)(\lambda^2 + 1)$. Est-elle diagonalisable sur $\mathbb{R}$ ? Sur $\mathbb{C}$ ?`,
      copy: String.raw`Étude du spectre réel vs complexe.`,
      options: [
        "Diagonalisable sur $\\mathbb{R}$ et sur $\\mathbb{C}$",
        String.raw`**Non** diagonalisable sur $\mathbb{R}$ ($\chi_A$ non scindé sur $\mathbb{R}$), mais **oui** sur $\mathbb{C}$ (3 vp distinctes : $2, i, -i$)`,
        "Ni sur $\\mathbb{R}$ ni sur $\\mathbb{C}$",
        "Diagonalisable sur $\\mathbb{R}$ uniquement"
      ],
      answer: 1,
      explain: String.raw`Le corps de base change tout ! Sur $\mathbb{C}$, $2, i, -i$ sont $3$ valeurs propres distinctes, donc $A$ est diagonalisable sur $\mathbb{C}$. Sur $\mathbb{R}$, $\lambda^2 + 1$ n'a pas de racine réelle.`
    },

    /* Géométrie euclidienne */
    {
      id: "qz-21", category: "Géométrie euclidienne", source: "Ch. 8 — Produit scalaire hermitien",
      question: String.raw`Pourquoi $(x, y) \mapsto x_1 y_1 + x_2 y_2$ n'est-il **pas** un produit scalaire sur $\mathbb{C}^2$ ?`,
      copy: String.raw`Test sur $x = (1, i) \neq 0$.`,
      options: [
        "Il n'est pas symétrique",
        String.raw`Il n'est pas défini positif : pour $x = (1, i) \neq 0$, on a $1^2 + i^2 = 0$`,
        "Il n'est pas linéaire",
        "Il est bien un produit scalaire sur $\\mathbb{C}^2$"
      ],
      answer: 1,
      explain: String.raw`Sur $\mathbb{C}^n$, il faut conjuguer le second vecteur : $(x|y) = \sum_{j=1}^n x_j \overline{y_j}$, afin d'avoir $(x|x) = \sum |x_j|^2 > 0$ pour $x \neq 0$.`
    },
    {
      id: "qz-22", category: "Géométrie euclidienne", source: "Ch. 8 — Projection orthogonale",
      question: String.raw`Soient $e_1 = (1, 1, 0)^\top$ et $e_2 = (1, -1, 0)^\top$ dans $\mathbb{R}^3$, et $G = \mathrm{Span}(e_1, e_2)$. Quelle est la projection orthogonale $P_G(x)$ ?`,
      copy: String.raw`Extrait : « $e_1 \perp e_2$, donc $P_G(x) = (x|e_1)e_1 + (x|e_2)e_2$. »`,
      options: [
        "Exact car $e_1$ et $e_2$ sont orthogonaux",
        String.raw`Faux : $(e_1, e_2)$ n'est pas **normalisée** ($\|e_1\|^2 = \|e_2\|^2 = 2$) ! Il faut diviser par $2$ : $\frac{(x|e_1)}{2}e_1 + \frac{(x|e_2)}{2}e_2$`,
        "Il faut aussi retrancher $x$",
        "Il faut appliquer Gram-Schmidt car $e_1$ et $e_2$ sont liés"
      ],
      answer: 1,
      explain: String.raw`Vérification sur $x = e_1$ : la formule fausse donnerait $2e_1 \neq e_1$ ! Toujours vérifier $\|e_j\| = 1$ ou diviser par $\|e_j\|^2$.`
    },
    {
      id: "qz-23", category: "Géométrie euclidienne", source: "Ch. 8 — Forme quadratique",
      question: String.raw`Quelle est la matrice symétrique associée à la forme quadratique $q(x, y) = 3x^2 - 6xy + 2y^2$ ?`,
      copy: String.raw`Passage FQ → FBS matricielle.`,
      options: [
        String.raw`$\begin{pmatrix} 3 & -6 \\ -6 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 3 & -3 \\ -3 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 3 & -6 \\ 0 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 3 & 3 \\ 3 & 2 \end{pmatrix}$`
      ],
      answer: 1,
      explain: String.raw`On divise le terme croisé $-6$ par $2$ pour obtenir la matrice symétrique : $\begin{pmatrix} x & y \end{pmatrix}\begin{pmatrix} 3 & -3 \\ -3 & 2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = 3x^2 - 6xy + 2y^2$.`
    },
    {
      id: "qz-24", category: "Géométrie euclidienne", source: "Ch. 8 — Matrice orthogonale",
      question: String.raw`Vrai ou Faux : si $Q \in O_3(\mathbb{R})$ est orthogonale, alors $\det(Q) = 1$.`,
      copy: String.raw`Contre-exemple : matrice de réflexion $S = \mathrm{diag}(1, 1, -1)$.`,
      options: [
        "Vrai car $Q$ préserve les longueurs",
        String.raw`Faux : on a seulement $\det(Q) \in \{-1, +1\}$ (ex. une réflexion a $\det = -1$)`,
        "Vrai si $Q$ est symétrique",
        "Faux : $\\det(Q)$ peut valoir $0$"
      ],
      answer: 1,
      explain: String.raw`$Q^\top Q = \mathbb{I}_n \implies (\det Q)^2 = \det(Q^\top)\det(Q) = 1 \implies \det(Q) = \pm 1$.`
    }
  ];

  /* ========================================================================
     2. 32 FLASHCARDS « QUESTIONS DE COURS & FORMULES RÉFLEXES » (4 / chapitre)
     ======================================================================== */
  S.FLASHCARDS = [
    // Ch. 1 — Complexes
    { id: "fc-1", ch: "Ch. 1", q: String.raw`Les 3 écritures d'un complexe $z \neq 0$ et son inverse`, a: String.raw`$z = x + iy = r(\cos\theta + i\sin\theta) = re^{i\theta}$ avec $r = |z| = \sqrt{x^2+y^2} = \sqrt{z\bar{z}}$. Inverse : $\frac{1}{z} = \frac{\bar{z}}{|z|^2}$.` },
    { id: "fc-2", ch: "Ch. 1", q: String.raw`Système pour trouver les racines carrées de $a + ib$ dans $\mathbb{C}$`, a: String.raw`Pour $z = x + iy$ ($x, y \in \mathbb{R}$) : $x^2 - y^2 = a$, $x^2 + y^2 = \sqrt{a^2 + b^2}$ et $2xy = b$. Donne exactement **2 racines opposées**.` },
    { id: "fc-3", ch: "Ch. 1", q: String.raw`Formules d'Euler & module de $e^{a+ib}$`, a: String.raw`$\cos\theta = \frac{e^{i\theta}+e^{-i\theta}}{2}$, $\sin\theta = \frac{e^{i\theta}-e^{-i\theta}}{2i}$. Pour $a, b \in \mathbb{R}$ : $|e^{a+ib}| = e^a$.` },
    { id: "fc-4", ch: "Ch. 1", q: String.raw`Racines $n$-ièmes de l'unité, $j$ et $\omega$`, a: String.raw`$\mathbb{U}_n = \{e^{2ik\pi/n},\; 0 \le k \le n-1\}$ ; somme $= 0$ si $n \ge 2$. $j = e^{2i\pi/3}$ ($j^3=1$, $1+j+j^2=0$) ; $\omega = e^{i\pi/3}$ ($\omega^3=-1$, $\omega^2=\omega-1$).` },
    // Ch. 2 — Calcul matriciel
    { id: "fc-5", ch: "Ch. 2", q: String.raw`Formule du produit matriciel $(AB)_{ij}$ et cyclité de la trace`, a: String.raw`Pour $A \in \mathcal{M}_{n,m}$ et $B \in \mathcal{M}_{m,p}$ : $(AB)_{ij} = \sum_{k=1}^m A_{ik}B_{kj}$. Si $p = n$, $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$.` },
    { id: "fc-6", ch: "Ch. 2", q: String.raw`Inverse d'un produit $(AB)^{-1}$ et transposée $(AB)^\top$`, a: String.raw`$(AB)^{-1} = B^{-1}A^{-1}$ (si $A, B$ inversibles) et $(AB)^\top = B^\top A^\top$.` },
    { id: "fc-7", ch: "Ch. 2", q: String.raw`Dimensions de $\mathcal{M}_n$, $\mathcal{S}_n$ et $\mathcal{A}_n$`, a: String.raw`$\mathcal{M}_n = \mathcal{S}_n \oplus \mathcal{A}_n$ via $A = \frac{A+A^\top}{2} + \frac{A-A^\top}{2}$. Dimensions : $n^2$, $\frac{n(n+1)}{2}$ et $\frac{n(n-1)}{2}$.` },
    { id: "fc-8", ch: "Ch. 2", q: String.raw`Inverse de $\mathbb{I}_n - N$ lorsque $N^k = 0$`, a: String.raw`$\mathbb{I}_n - N$ est inversible d'inverse $(\mathbb{I}_n - N)^{-1} = \sum_{j=0}^{k-1} N^j$ (somme télescopique).` },
    // Ch. 3 — Systèmes & Gauss
    { id: "fc-9", ch: "Ch. 3", q: String.raw`Les 3 opérations élémentaires licites du pivot de Gauss`, a: String.raw`1. Permutation $L_i \leftrightarrow L_j$ ; 2. Dilatation $L_i \leftarrow \alpha L_i$ ($\alpha \neq 0$) ; 3. Transvection $L_i \leftarrow L_i + \lambda L_j$ ($i \neq j$). Toutes sont réversibles.` },
    { id: "fc-10", ch: "Ch. 3", q: String.raw`Structure de l'ensemble des solutions de $Ax = b$`, a: String.raw`Soit vide (incompatibilité), soit $x_0 + \mathrm{Ker}(A)$ où $x_0$ est une solution particulière. Homogène : $\mathcal{S} = \mathrm{Ker}(A)$.` },
    { id: "fc-11", ch: "Ch. 3", q: String.raw`Énoncé du théorème de décomposition $PA = LU$`, a: String.raw`$A \in \mathcal{M}_n(\mathbb{K})$ inversible $\iff \exists P$ permutation, $L$ triang. inf. (diagonale de $1$), $U$ triang. sup. telles que $PA = LU$.` },
    { id: "fc-12", ch: "Ch. 3", q: String.raw`Coûts comparés de Cramer, $LU$ et $A^{-1}$`, a: String.raw`Cramer : $\mathcal{O}(n \cdot n!)$. Factorisation $LU$ : $\approx \frac{2}{3}n^3$ (puis $2n^2$/RHS). Calcul de $A^{-1}$ : $\approx 2n^3$ (3× plus cher que $LU$).` },
    // Ch. 4 — Déterminants
    { id: "fc-13", ch: "Ch. 4", q: String.raw`Définition axiomatique du déterminant`, a: String.raw`Unique application $\det : (\mathbb{K}^n)^n \to \mathbb{K}$ qui est **$n$-linéaire** sur les colonnes, **alternée** et vérifie $\det(\mathbb{I}_n) = 1$.` },
    { id: "fc-14", ch: "Ch. 4", q: String.raw`Formules clés : $\det(AB)$, $\det(\lambda A)$, $\det(A^\top)$, $\det(A^{-1})$`, a: String.raw`$\det(AB) = \det(A)\det(B)$, $\det(\lambda A) = \lambda^n \det(A)$, $\det(A^\top) = \det(A)$, $\det(A^{-1}) = 1/\det(A)$.` },
    { id: "fc-15", ch: "Ch. 4", q: String.raw`Les 5 critères équivalents d'inversibilité ($A \in \mathcal{M}_n$)`, a: String.raw`$A$ inversible $\iff \det(A) \neq 0 \iff \mathrm{rank}(A) = n \iff \mathrm{Ker}(A) = \{0\} \iff \mathrm{Ran}(A) = \mathbb{K}^n \iff$ Gauss sans pivot nul.` },
    { id: "fc-16", ch: "Ch. 4", q: String.raw`Formule du déterminant de Vandermonde`, a: String.raw`$V(a_1, \dots, a_n) = \prod_{1 \le i < j \le n} (a_j - a_i)$. Il est non nul ssi les $a_i$ sont deux à deux distincts.` },
    // Ch. 5 — Applications linéaires
    { id: "fc-17", ch: "Ch. 5", q: String.raw`Définition d'une application linéaire $f : E \to F$`, a: String.raw`$\forall x, y \in E,\; \forall \lambda, \mu \in \mathbb{K},\; f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$. Entraîne $f(0_E) = 0_F$.` },
    { id: "fc-18", ch: "Ch. 5", q: String.raw`Caractérisations de l'injectivité et de la surjectivité`, a: String.raw`$f$ injective $\iff \mathrm{Ker}(f) = \{0_E\}$. $f$ surjective $\iff \mathrm{Ran}(f) = F$. Si $\dim E = \dim F < \infty$, les deux équivalent à bijective.` },
    { id: "fc-19", ch: "Ch. 5", q: String.raw`Définition de la matrice $[f]_{\mathcal{E}, \mathcal{F}}$`, a: String.raw`La $j$-ième **colonne** contient les coordonnées de $f(e_j)$ exprimées dans la base d'arrivée $\mathcal{F}$.` },
    { id: "fc-20", ch: "Ch. 5", q: String.raw`Caractérisation d'un projecteur $p$ et d'une symétrie $s$`, a: String.raw`Projecteur : $p^2 = p$, sur $\mathrm{Ran}(p)$ parallèlement à $\mathrm{Ker}(p)$. Symétrie : $s^2 = \mathrm{Id}$, $s = 2p - \mathrm{Id}$.` },
    // Ch. 6 — EV, Bases & Changement de base
    { id: "fc-21", ch: "Ch. 6", q: String.raw`Définition exacte d'une base et de la dimension (question d'exam !)`, a: String.raw`Une **base** d'un EV $E$ est une famille à la fois **libre et génératrice** de $E$. La **dimension** $\dim(E)$ est le cardinal commun de toutes ses bases.` },
    { id: "fc-22", ch: "Ch. 6", q: String.raw`Énoncé du théorème du rang`, a: String.raw`Soient $E, F$ de dimensions finies et $f \in \mathcal{L}(E, F)$. Alors $\dim(\mathrm{Ker}(f)) + \mathrm{rank}(f) = \dim(E)$ (où $\mathrm{rank}(f) = \dim\mathrm{Ran}(f)$).` },
    { id: "fc-23", ch: "Ch. 6", q: String.raw`Formule de Grassmann & condition de somme directe`, a: String.raw`$\dim(E_1 + E_2) = \dim E_1 + \dim E_2 - \dim(E_1 \cap E_2)$. Somme directe $E_1 \oplus E_2 \iff E_1 \cap E_2 = \{0_E\}$.` },
    { id: "fc-24", ch: "Ch. 6", q: String.raw`Changement de base : $X = PX'$ et matrices semblables`, a: String.raw`Colonnes de $P_{\mathcal{E},\mathcal{E}'}$ = nouveaux vecteurs $\mathcal{E}'$ dans $\mathcal{E}$. Alors $X = PX'$ et $[f]_{\mathcal{E}'} = P^{-1}[f]_{\mathcal{E}}P$ (même $\mathrm{Tr}$, $\det$, $\chi_A$).` },
    // Ch. 7 — Réduction
    { id: "fc-25", ch: "Ch. 7", q: String.raw`Définition exacte de valeur propre et sous-espace propre (question d'exam !)`, a: String.raw`$\lambda \in \mathbb{K}$ est **valeur propre** de $A$ s'il existe un vecteur **non nul** $v \in \mathbb{K}^n$ tel que $Av = \lambda v$. $E_\lambda = \mathrm{Ker}(A - \lambda \mathbb{I})$.` },
    { id: "fc-26", ch: "Ch. 7", q: String.raw`Polynôme caractéristique (convention Goudon) & lien trace/det`, a: String.raw`$\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$. Terme dominant $(-1)^n\lambda^n$, $\sum \alpha_j \lambda_j = \mathrm{Tr}(A)$, $\prod \lambda_j^{\alpha_j} = \det(A)$.` },
    { id: "fc-27", ch: "Ch. 7", q: String.raw`Équivalences de diagonalisabilité ($A \in \mathcal{M}_n(\mathbb{K})$)`, a: String.raw`$A$ diagonalisable $\iff$ base de vecteurs propres $\iff \chi_A$ scindé et $\forall j,\; \dim E_{\lambda_j} = \alpha_j \iff \sum \dim E_{\lambda_j} = n \iff A = PDP^{-1}$.` },
    { id: "fc-28", ch: "Ch. 7", q: String.raw`Théorème spectral, Cayley-Hamilton & formule de $e^{tA}$`, a: String.raw`**Spectral :** $A \in \mathcal{S}_n(\mathbb{R})$ (ou hermitienne) $\implies$ diag. en BON ($A = PDP^\top$). **Cayley-Hamilton :** $\chi_A(A) = 0$. Si $A = PDP^{-1}$, $e^{tA} = Pe^{tD}P^{-1}$.` },
    // Ch. 8 — Géométrie euclidienne
    { id: "fc-29", ch: "Ch. 8", q: String.raw`Axiomes d'un produit scalaire sur un $\mathbb{R}$-ev $E$`, a: String.raw`Symétrie $(x|y) = (y|x)$, bilinéarité, positivité $(x|x) \ge 0$ et séparation $(x|x) = 0 \implies x = 0_E$. (Sur $\mathbb{C}^n$ : $(x|y) = \sum x_j \overline{y_j}$.)` },
    { id: "fc-30", ch: "Ch. 8", q: String.raw`Inégalité de Cauchy-Schwarz et cas d'égalité`, a: String.raw`Pour tous $x, y \in E$, $|(x|y)| \le \|x\|\,\|y\|$, avec égalité ssi $x$ et $y$ sont colinéaires (liés).` },
    { id: "fc-31", ch: "Ch. 8", q: String.raw`Procédé de Gram-Schmidt & factorisation $A = QR$`, a: String.raw`$q_1 = \frac{u_1}{\|u_1\|}$, $\tilde{q}_{k+1} = u_{k+1} - \sum_{j=1}^k (u_{k+1}|q_j)q_j$, $q_{k+1} = \frac{\tilde{q}_{k+1}}{\|\tilde{q}_{k+1}\|}$. Donne $A = QR$ ($Q$ orthogonale, $R$ triang. sup.).` },
    { id: "fc-32", ch: "Ch. 8", q: String.raw`Projection orthogonale $P_G(x)$ & propriété des matrices orthogonales`, a: String.raw`Si $(q_1,\dots,q_p)$ est une **BON** de $G$, $P_G(x) = \sum_{j=1}^p (x|q_j)q_j$ (minimise $\|x - y\|$). $Q$ orthogonale $\iff Q^\top Q = \mathbb{I} \implies \|Qx\| = \|x\|$ et $\det Q = \pm 1$.` }
  ];

  /* ========================================================================
     3. CHECK-LIST ANTI-FAUTES (10 points) & 2 EXAMENS BLANCS CHRONOMÉTRÉS (2h)
     ======================================================================== */
  S.MOCK_CHECKLIST = [
    String.raw`Chaque variable ($x, y, z, v, \lambda$) est introduite (« Soit… », « Posons $A = \dots$ » ou « On note $A$ la matrice… »).`,
    String.raw`Zéro symbole $\forall, \exists$ au milieu d'une phrase française et zéro enchaînement de $\implies$ à la place de « donc ».`,
    String.raw`Chaque opération du pivot de Gauss ($L_2 \leftarrow L_2 - 2L_1$, permutation si $a_{11}=0$) est explicitée, y compris sur le second membre.`,
    String.raw`Non-nullité prouvée avant toute division ou conclusion ($v \neq 0$, $A \neq 0$, $\det(M) \neq 0$).`,
    String.raw`Pour toute base : libre **et** génératrice (ou libre de bon cardinal $n = \dim E$) ; pour $\mathrm{Ran}(A)$, colonnes extraites de **$A$ d'origine**.`,
    String.raw`Théorème du rang utilisé explicitement avec la dimension de l'espace de **départ** pour vérifier $\dim \mathrm{Ker}(A)$.`,
    String.raw`Définition de vecteur propre : ne pas oublier **$v \neq 0$** ; polynôme caractéristique $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$ factorisé.`,
    String.raw`Diagonalisation : dimensions comparées aux multiplicités, $P$ et $D$ dans le **même ordre**, $P^{-1}AP = D$ et vérification $AP = PD$ + $\mathrm{Tr}(D) = \mathrm{Tr}(A)$.`,
    String.raw`Théorème spectral invoqué uniquement sur matrice **symétrique réelle** (ou hermitienne sur $\mathbb{C}$), et base **orthonormée** avant $\sum (x|q_j)q_j$.`,
    String.raw`Toutes les formes complexes achevées en **$a + ib$** et solutions réinjectées dans les équations initiales.`
  ];

  S.MOCK_EXAMS = [
    {
      id: "final-2026-01",
      title: "Examen Blanc n°1 — Sujet officiel Janv. 2026",
      totalPoints: 28,
      subtitle: "Barème indicatif officiel : 28 pts (8 + 13 + 7) · Durée : 2h · Sans notes ni calculatrice",
      exercises: [
        {
          id: "m1-ex1", title: "Exercice 1 — Échelonnement 4×4, rang, bases & noyau", points: 8,
          statement: S.ANNALES_EXERCISES[0].statement,
          solution: S.ANNALES_EXERCISES[0].solution
        },
        {
          id: "m1-ex2", title: "Exercice 2 — Diagonalisation 3×3 & changement de base", points: 13,
          statement: S.ANNALES_EXERCISES[1].statement,
          solution: S.ANNALES_EXERCISES[1].solution
        },
        {
          id: "m1-ex3", title: "Exercice 3 — Système complexe 2×2 & inverse cartésien", points: 7,
          statement: S.ANNALES_EXERCISES[2].statement,
          solution: S.ANNALES_EXERCISES[2].solution
        }
      ]
    },
    {
      id: "final-synthese-20",
      title: "Examen Blanc n°2 — Synthèse complète type Goudon",
      totalPoints: 20,
      subtitle: "Barème : 20 pts (4 + 6 + 5 + 5) · Couvre Ch. 1–8 · Durée : 2h · Sans notes ni calculatrice",
      exercises: [
        {
          id: "m2-ex1",
          title: "Exercice 1 — Système 3×4, rang, noyau & compatibilité",
          points: 4,
          statement: String.raw`Soit $A = \begin{pmatrix} 1 & 2 & -1 & 1 \\ 2 & 4 & 0 & 4 \\ 1 & 2 & 1 & 3 \end{pmatrix}$ de colonnes $c_1, c_2, c_3, c_4$, et soit $b = (b_1, b_2, b_3)^\top \in \mathbb{R}^3$.
1. (1,5 pt) Échelonner la matrice augmentée $(A \mid b)$ en indiquant chaque opération élémentaire. En déduire $\mathrm{rank}(A)$ et une base de $\mathrm{Ran}(A)$.
2. (1,5 pt) Déterminer une base de $\mathrm{Ker}(A)$ et vérifier la cohérence avec le théorème du rang.
3. (1 pt) À quelle condition sur $(b_1, b_2, b_3)$ le système $Ax = b$ admet-il des solutions ? Résoudre alors pour $b = (1, 4, 3)^\top$.`,
          solution: String.raw`**1.** Appliquons $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$, puis $L_3 \leftarrow L_3 - L_2$ :
$$\left(\begin{array}{cccc|c} 1 & 2 & -1 & 1 & b_1 \\ 2 & 4 & 0 & 4 & b_2 \\ 1 & 2 & 1 & 3 & b_3 \end{array}\right) \iff \left(\begin{array}{cccc|c} 1 & 2 & -1 & 1 & b_1 \\ 0 & 0 & 2 & 2 & b_2 - 2b_1 \\ 0 & 0 & 2 & 2 & b_3 - b_1 \end{array}\right) \iff \left(\begin{array}{cccc|c} 1 & 2 & -1 & 1 & b_1 \\ 0 & 0 & 2 & 2 & b_2 - 2b_1 \\ 0 & 0 & 0 & 0 & b_3 - b_2 + b_1 \end{array}\right).$$
On identifie $2$ pivots (colonnes $1$ et $3$), donc **$\mathrm{rank}(A) = 2$**.
Une base de $\mathrm{Ran}(A)$ est donnée par les colonnes $1$ et $3$ **d'origine** : **$\bigl((1,2,1)^\top,\; (-1,0,1)^\top\bigr)$**.

**2.** Pour $Ax = 0$, les inconnues principales sont $x_1, x_3$ et les inconnues libres sont $x_2 = s$, $x_4 = t$ ($s, t \in \mathbb{R}$) :
- $L_2 : x_3 = -x_4 = -t$,
- $L_1 : x_1 = -2s + (-t) - t = -2s - 2t$.
Donc $\mathrm{Ker}(A) = \mathrm{Span}(u_1, u_2)$ avec $u_1 = (-2, 1, 0, 0)^\top$ et $u_2 = (-2, 0, -1, 1)^\top$. Ces deux vecteurs sont libres (2e et 4e coord.) et forment donc une **base de $\mathrm{Ker}(A)$**.
*Vérification :* $A$ représente une application linéaire de $\mathbb{R}^4$ dans $\mathbb{R}^3$. Par le théorème du rang, $\dim(\mathrm{Ker}(A)) = 4 - \mathrm{rank}(A) = 4 - 2 = 2$. Cohérent !

**3.** La 3e ligne impose la condition nécessaire et suffisante **$b_1 - b_2 + b_3 = 0$** (soit $b_2 = b_1 + b_3$).
Pour $b = (1, 4, 3)^\top$ : $1 - 4 + 3 = 0$, donc compatible. $L_2 : 2x_3 + 2x_4 = 2 \iff x_3 = 1 - t$ et $x_1 = 1 - 2s + (1 - t) - t = 2 - 2s - 2t$.
Solution particulière $x_0 = (2, 0, 1, 0)^\top$ *(vérification : $2-1=1$, $4+0=4$, $2+1=3$)*.
$$\mathcal{S} = \bigl\{\,(2, 0, 1, 0)^\top + s(-2, 1, 0, 0)^\top + t(-2, 0, -1, 1)^\top \mid s, t \in \mathbb{R}\,\bigr\}.$$`
        },
        {
          id: "m2-ex2",
          title: "Exercice 2 — Diagonalisation orthogonale, Mⁿ & e^{tM}",
          points: 6,
          statement: String.raw`Soit $M = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.
1. (1 pt) Justifier que $M$ est diagonalisable en base orthonormée de $\mathbb{R}^3$.
2. (2,5 pts) Déterminer $\chi_M(\lambda) = \det(M - \lambda \mathbb{I}_3)$, les valeurs propres et une **base orthonormée** de vecteurs propres de $M$.
3. (1 pt) Écrire une matrice orthogonale $P$ et une matrice diagonale $D$ telles que $M = PDP^\top$.
4. (1,5 pt) En déduire $M^n$ ($n \in \mathbb{N}$) et $e^{tM}$ ($t \in \mathbb{R}$), puis résoudre $X'(t) = MX(t)$ avec $X(0) = (1, 1, 1)^\top$.`,
          solution: String.raw`**1.** $M \in \mathcal{M}_3(\mathbb{R})$ vérifie $M^\top = M$ : elle est **symétrique réelle**. D'après le **théorème spectral**, $M$ est diagonalisable dans une base orthonormée de $\mathbb{R}^3$ et toutes ses valeurs propres sont réelles.

**2.** Observons que $M - \mathbb{I}_3 = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ est de **rang $1$**. Donc **$1$ est valeur propre** d'ordre géométrique $3 - 1 = 2$, d'espace propre :
$$E_1 = \{(x,y,z) \in \mathbb{R}^3 : x + y + z = 0\}.$$
Par la trace, $\mathrm{Tr}(M) = 6 = 2(1) + \lambda_3$, d'où **$\lambda_3 = 4$** et **$\chi_M(\lambda) = -(\lambda - 1)^2(\lambda - 4)$**.
Orthonormalisons une base de $E_1$ : $u_1 = (1,-1,0)^\top$ et $u_2 = (1,1,-2)^\top$ appartiennent à $E_1$ et sont déjà orthogonaux ($(u_1|u_2) = 0$). En normalisant : $q_1 = \frac{1}{\sqrt{2}}(1,-1,0)^\top$ et $q_2 = \frac{1}{\sqrt{6}}(1,1,-2)^\top$.
Pour $\lambda = 4$, $E_4 = E_1^\perp = \mathrm{Span}((1,1,1)^\top)$ *(vérification : $M(1,1,1)^\top = (4,4,4)^\top$)*. Normalisons : $q_3 = \frac{1}{\sqrt{3}}(1,1,1)^\top$.

**3.** Posons $P = \begin{pmatrix} 1/\sqrt{2} & 1/\sqrt{6} & 1/\sqrt{3} \\ -1/\sqrt{2} & 1/\sqrt{6} & 1/\sqrt{3} \\ 0 & -2/\sqrt{6} & 1/\sqrt{3} \end{pmatrix}$ ($P^\top P = \mathbb{I}_3$) et $D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}$. Alors **$M = PDP^\top$**.

**4.** Pour tout $n \in \mathbb{N}$ : $M^n = PD^nP^\top = \frac{1}{3}\begin{pmatrix} 4^n + 2 & 4^n - 1 & 4^n - 1 \\ 4^n - 1 & 4^n + 2 & 4^n - 1 \\ 4^n - 1 & 4^n - 1 & 4^n + 2 \end{pmatrix}$ *(vérifié pour $n=0$ et $n=1$)*.
Pour tout $t \in \mathbb{R}$ : $e^{tM} = Pe^{tD}P^\top = \frac{1}{3}\begin{pmatrix} e^{4t} + 2e^t & e^{4t} - e^t & e^{4t} - e^t \\ e^{4t} - e^t & e^{4t} + 2e^t & e^{4t} - e^t \\ e^{4t} - e^t & e^{4t} - e^t & e^{4t} + 2e^t \end{pmatrix}$.
Enfin $X(t) = e^{tM}(1,1,1)^\top = e^{4t}(1,1,1)^\top$ *(car $(1,1,1)^\top \in E_4$ ! Vérification : $X'(t) = 4X(t) = MX(t)$).*`
        },
        {
          id: "m2-ex3",
          title: "Exercice 3 — Endomorphisme sur ℙ₂ & changement de base",
          points: 5,
          statement: String.raw`On considère $f : \mathbb{R}_2[X] \to \mathbb{R}_2[X]$ définie par $f(P)(X) = P(X + 1) - P(X)$.
1. (1 pt) Montrer que $f$ est un endomorphisme de $\mathbb{R}_2[X]$.
2. (1,5 pt) Déterminer $A = [f]_{\mathcal{B}}$ dans la base canonique $\mathcal{B} = (1, X, X^2)$.
3. (1,5 pt) Donner une base de $\mathrm{Ker}(f)$, une base de $\mathrm{Ran}(f)$ et vérifier le théorème du rang. $f$ est-elle bijective ?
4. (1 pt) Calculer $A^3$. Qu'en déduit-on sur $f$ et sur sa diagonalisabilité ?`,
          solution: String.raw`**1.** Pour tout $P \in \mathbb{R}_2[X]$, les termes dominants de $P(X+1)$ et $P(X)$ s'annulent, donc $f(P) \in \mathbb{R}_1[X] \subset \mathbb{R}_2[X]$. De plus, pour tous $P, Q \in \mathbb{R}_2[X]$ et $\lambda, \mu \in \mathbb{R}$ :
$$f(\lambda P + \mu Q)(X) = (\lambda P + \mu Q)(X+1) - (\lambda P + \mu Q)(X) = \lambda f(P)(X) + \mu f(Q)(X).$$
Donc $f$ est un endomorphisme de $\mathbb{R}_2[X]$.

**2.** Calculons les images des vecteurs de $\mathcal{B} = (1, X, X^2)$ :
- $f(1) = 1 - 1 = 0$,
- $f(X) = (X + 1) - X = 1$,
- $f(X^2) = (X + 1)^2 - X^2 = 2X + 1$.
D'où **$A = [f]_{\mathcal{B}} = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$**.

**3.** $A$ est déjà échelonnée avec $2$ pivots (colonnes $2$ et $3$), donc $\mathrm{rank}(f) = 2$.
- **$\mathrm{Ran}(f) = \mathrm{Span}(f(X), f(X^2)) = \mathrm{Span}(1, 2X+1) = \mathbb{R}_1[X]$**, base $(1, X)$, dim $2$.
- **$\mathrm{Ker}(f)$ :** $AX = 0 \iff y + z = 0$ et $2z = 0 \iff y = z = 0$. Donc $\mathrm{Ker}(f) = \mathrm{Span}(1) = \mathbb{R}_0[X]$, base $(1)$, dim $1$.
*Théorème du rang :* $\dim(\mathrm{Ker}(f)) + \mathrm{rank}(f) = 1 + 2 = 3 = \dim(\mathbb{R}_2[X])$. Cohérent !
Puisque $\mathrm{Ker}(f) \neq \{0\}$, $f$ n'est pas injective, donc **pas bijective**.

**4.** $A^2 = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ et **$A^3 = 0$**. $f$ est donc **nilpotente** d'indice $3$. Son unique valeur propre est $0$ (mult. algébrique $3$) et $\dim E_0 = 1 < 3$ : **$f$ n'est pas diagonalisable**.`
        },
        {
          id: "m2-ex4",
          title: "Exercice 4 — Forme quadratique, Gram-Schmidt & projection orthogonale",
          points: 5,
          statement: String.raw`1. (1,5 pt) On définit $q : \mathbb{R}^3 \to \mathbb{R}$ par $q(x, y, z) = 2x^2 + y^2 + z^2 + 2xy$. Donner la matrice symétrique $S$ de la FBS associée et montrer que $q$ définit un produit scalaire sur $\mathbb{R}^3$.
2. (2 pts) Dans $\mathbb{R}^3$ muni du produit scalaire **usuel**, soient $u_1 = (1, 1, 0)^\top$, $u_2 = (1, 0, 1)^\top$ et $F = \mathrm{Span}(u_1, u_2)$. Déterminer une BON $(q_1, q_2)$ de $F$.
3. (1,5 pt) Calculer la projection orthogonale $P_F(w)$ de $w = (1, 2, 3)^\top$ sur $F$, et la distance $d(w, F)$.`,
          solution: String.raw`**1.** Les termes carrés vont sur la diagonale et le terme croisé $+2xy$ est divisé par $2$ :
$$S = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$
La forme $F(u, v) = u^\top S v$ est bilinéaire et symétrique (car $S^\top = S$). De plus :
$$q(x, y, z) = x^2 + (x + y)^2 + z^2 \ge 0.$$
Si $q(x,y,z) = 0$, alors chaque carré est nul : $x = 0$, $z = 0$ et $x + y = 0 \implies y = 0$. Ainsi $F$ est **définie positive** et définit bien un produit scalaire sur $\mathbb{R}^3$.

**2.** $(u_1, u_2)$ est libre (non colinéaires). Appliquons Gram-Schmidt :
- $\|u_1\| = \sqrt{2}$, donc **$q_1 = \dfrac{1}{\sqrt{2}}(1, 1, 0)^\top$**.
- $(u_2 | q_1) = \dfrac{1}{\sqrt{2}}$, donc $\tilde{q}_2 = (1,0,1)^\top - \frac{1}{2}(1,1,0)^\top = \frac{1}{2}(1, -1, 2)^\top$.
  *Vérification :* $(\tilde{q}_2 | u_1) = \frac{1}{2}(1 - 1 + 0) = 0$.
- $\|\tilde{q}_2\| = \frac{1}{2}\sqrt{1+1+4} = \frac{\sqrt{6}}{2}$, donc **$q_2 = \dfrac{1}{\sqrt{6}}(1, -1, 2)^\top$**.
$(q_1, q_2)$ est une **BON de $F$**.

**3.** Calculons les produits scalaires de $w = (1, 2, 3)^\top$ avec la BON $(q_1, q_2)$ :
$$(w | q_1) = \frac{1 + 2}{\sqrt{2}} = \frac{3}{\sqrt{2}}, \qquad (w | q_2) = \frac{1 - 2 + 6}{\sqrt{6}} = \frac{5}{\sqrt{6}}.$$
Donc :
$$P_F(w) = \frac{3}{2}(1, 1, 0)^\top + \frac{5}{6}(1, -1, 2)^\top = \left(\frac{14}{6},\; \frac{4}{6},\; \frac{10}{6}\right)^\top = \mathbf{\left(\frac{7}{3},\; \frac{2}{3},\; \frac{5}{3}\right)^\top}.$$
*Vérification :* $w - P_F(w) = \left(-\frac{4}{3},\; \frac{4}{3},\; \frac{4}{3}\right)^\top = \frac{4}{3}(-1, 1, 1)^\top$, qui est bien orthogonal à $u_1$ ($-1+1=0$) et à $u_2$ ($-1+1=0$) !
La distance vaut **$d(w, F) = \|w - P_F(w)\| = \dfrac{4}{3}\sqrt{1+1+1} = \dfrac{4\sqrt{3}}{3}$**.`
        }
      ]
    }
  ];
})();
