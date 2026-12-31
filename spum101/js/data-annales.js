/* ==========================================================================
   SPUM101 — 20 exercices d'annales corrigés (officiels, non officiels,
   Colin Audrey & sélection BDE) avec statut explicite de chaque correction
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});

  S.ANNALES_EXERCISES = [
    /* ========== EXAMEN FINAL JANVIER 2026 (28 pts — OFFICIEL GOUDON) ========== */
    {
      id: "final26-ex1",
      title: "Final Janv. 2026 — Ex. 1 : Échelonnement 4×4, rang, bases & noyau",
      session: "Final Janv. 2026",
      year: "2025-2026",
      theme: "EV, Bases & Rang",
      chapters: ["3", "5", "6"],
      points: "8 pts",
      difficulty: "Moyen",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Exam final/SPUM101_2025-2026_Examen_Final_Janv2026_Moodle.pdf",
      statement: String.raw`Soit $A = \begin{pmatrix} 3 & 0 & 6 & 0 \\ -1 & -1 & -3 & 1 \\ -1 & 2 & 0 & 3 \\ 1 & 1 & 3 & -3 \end{pmatrix}$ de colonnes $c_1, c_2, c_3, c_4$. On pose $E_1 = \mathrm{Span}(c_1, c_2)$, $E_2 = \mathrm{Span}(c_3, c_4)$ et $E = E_1 + E_2$.
- **(i) (2 pts)** Échelonner $A$. Donner $\mathrm{rank}(A)$.
- **(ii) (3 pts)** Définir base et dimension d'un EV. Pour $E_1$, $E_2$ et $E$, donner la dimension et exhiber une base.
- **(iii) (1 pt)** Montrer que $(3, -1, 4, 0)^\top \notin E$.
- **(iv) (1 pt)** Montrer qu'il existe un vecteur non nul dans $\mathrm{Ker}(A)$.
- **(v) (1 pt)** Exprimer $A(x,y,z,t)^\top$ en fonction de $c_1, c_2, c_3, c_4$, puis expliquer pourquoi si $(x,y,z,t)^\top \in \mathrm{Ker}(A)$ alors $xc_1 + yc_2 \in E_1 \cap E_2$.`,
      hints: [
        String.raw`(i) Opérations : $L_2 \leftarrow L_2 + L_1/3$, $L_3 \leftarrow L_3 + L_1/3$, $L_4 \leftarrow L_4 - L_1/3$.`,
        String.raw`(iii) Applique exactement les mêmes opérations élémentaires au vecteur $(3, -1, 4, 0)^\top$.`,
        String.raw`(iv) Pense au théorème du rang : $A$ représente une application de $\mathbb{R}^4$ dans $\mathbb{R}^4$.`
      ],
      solution: String.raw`**(i)** Effectuons les opérations élémentaires $L_2 \leftarrow L_2 + L_1/3$, $L_3 \leftarrow L_3 + L_1/3$, $L_4 \leftarrow L_4 - L_1/3$ :
$$A \;\longrightarrow\; \begin{pmatrix} 3 & 0 & 6 & 0 \\ 0 & -1 & -1 & 1 \\ 0 & 2 & 2 & 3 \\ 0 & 1 & 1 & -3 \end{pmatrix}.$$
Puis $L_3 \leftarrow L_3 + 2L_2$ et $L_4 \leftarrow L_4 + L_2$ :
$$\longrightarrow\; \begin{pmatrix} 3 & 0 & 6 & 0 \\ 0 & -1 & -1 & 1 \\ 0 & 0 & 0 & 5 \\ 0 & 0 & 0 & -2 \end{pmatrix} \underset{L_4 \leftarrow L_4 + \frac{2}{5}L_3}{\longrightarrow} \begin{pmatrix} 3 & 0 & 6 & 0 \\ 0 & -1 & -1 & 1 \\ 0 & 0 & 0 & 5 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
On identifie **$3$ pivots** (colonnes $1, 2$ et $4$), donc **$\mathrm{rank}(A) = 3$**. *(On lit aussi $c_3 = 2c_1 + c_2$.)*

**(ii)** Une **base** d'un espace vectoriel $V$ est une famille à la fois **libre et génératrice** de $V$. La **dimension** de $V$ est le nombre de vecteurs d'une base de $V$.
- **$E_1 = \mathrm{Span}(c_1, c_2)$ :** $c_1, c_2$ ne sont pas colinéaires (en effet $\alpha c_1 + \beta c_2 = 0 \implies 3\alpha = 0$ sur la 1re ligne, puis $-\beta = 0$ sur la 2e). Donc **$(c_1, c_2)$ est une base de $E_1$**, et **$\dim(E_1) = 2$**.
- **$E_2 = \mathrm{Span}(c_3, c_4)$ :** $\alpha c_3 + \beta c_4 = 0 \implies 6\alpha = 0$ (1re ligne) puis $\beta = 0$ (2e ligne). Donc **$(c_3, c_4)$ est une base de $E_2$**, et **$\dim(E_2) = 2$**.
- **$E = E_1 + E_2 = \mathrm{Span}(c_1, c_2, c_3, c_4) = \mathrm{Ran}(A)$ :** $\dim(E) = \mathrm{rank}(A) = \mathbf{3}$. Les trois colonnes d'origine correspondant aux pivots forment une base : **$(c_1, c_2, c_4)$ est une base de $E$**.

**(iii)** Appliquons les mêmes opérations élémentaires au vecteur $v = (3, -1, 4, 0)^\top$ :
- Étape 1 : $(3, 0, 5, -1)^\top$.
- Étape 2 : $(3, 0, 5, -1)^\top$.
- Étape 3 ($L_4 \leftarrow L_4 + \frac{2}{5}L_3$) : $(3, 0, 5, 1)^\top$.
La dernière composante vaut $1 \neq 0$, ce qui est incompatible avec la dernière ligne nulle de la forme échelonnée de $A$. Ainsi **$v \notin E$**.

**(iv)** La matrice $A$ décrit une application linéaire de $\mathbb{R}^4$ dans $\mathbb{R}^4$. D'après le **théorème du rang**, $\dim(\mathrm{Ker}(A)) = 4 - \mathrm{rank}(A) = 4 - 3 = 1 > 0$. Par conséquent, $\mathrm{Ker}(A)$ contient des vecteurs **non nuls**.

**(v)** Pour tout $(x, y, z, t)^\top \in \mathbb{R}^4$, $A(x,y,z,t)^\top = x c_1 + y c_2 + z c_3 + t c_4$.
Si $(x,y,z,t)^\top \in \mathrm{Ker}(A)$, alors $xc_1 + yc_2 + zc_3 + tc_4 = 0$, soit $xc_1 + yc_2 = -(zc_3 + tc_4)$.
Or $xc_1 + yc_2 \in E_1$ et $-(zc_3 + tc_4) \in E_2$, donc **$xc_1 + yc_2 \in E_1 \cap E_2$**. *(Remarque : par Grassmann, $\dim(E_1 \cap E_2) = 2 + 2 - 3 = 1$, engendré par $c_3 = 2c_1 + c_2$.)*`
    },
    {
      id: "final26-ex2",
      title: "Final Janv. 2026 — Ex. 2 : Diagonalisation 3×3 & changement de base",
      session: "Final Janv. 2026",
      year: "2025-2026",
      theme: "Réduction & Diagonalisation",
      chapters: ["6", "7"],
      points: "13 pts",
      difficulty: "Moyen",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Exam final/SPUM101_2025-2026_Examen_Final_Janv2026_Moodle.pdf",
      statement: String.raw`Soit $A = \begin{pmatrix} -4 & -5 & 5 \\ -5 & -4 & -5 \\ 5 & -5 & -4 \end{pmatrix}$, $f$ l'endomorphisme associé de $\mathbb{R}^3$, et $v = (-2, -1, 1)^\top$.
- **(i) (1 pt)** Rappeler les définitions de valeur propre et sous-espace propre d'une matrice.
- **(ii) (3 pts)** Calculer $f(v)$. En déduire $\lambda \in \mathbb{R}$ tel que $v \in \mathrm{Ker}(A - \lambda \mathbb{I})$, puis une base de $\mathrm{Ker}(A - \lambda \mathbb{I})$.
- **(iii) (2 pts)** Calculer $\mathrm{Tr}(A)$. Que déduire sur les valeurs propres ? Donner $\chi_A(\lambda)$ factorisé.
- **(iv) (1,5 pt)** Quand dit-on qu'une matrice est diagonalisable ? Montrer que $A$ est diagonalisable.
- **(v) (2 pts)** Lister les sous-espaces propres avec une base chacun. Donner $P$ inversible et $P^{-1}AP$ diagonale.
- **(vi) (3,5 pts)** Posons $\mathcal{B} = (v, e_1, e_3)$. Montrer que $\mathcal{B}$ est une base de $\mathbb{R}^3$, exprimer $e_2$ dans $\mathcal{B}$, puis calculer $[f]_{\mathcal{B}}$.`,
      hints: [
        String.raw`(ii) $Av = (18, 9, -9)^\top = -9v$.`,
        String.raw`(iii) Comme $\dim E_{-9} = 2$, la 3e vp s'obtient via $\mathrm{Tr}(A) = -12 = 2(-9) + \mu$.`,
        String.raw`(vi) Utilise la méthode directe : exprime $f(v), f(e_1), f(e_3)$ dans $\mathcal{B}$ sans inverser $P$ !`
      ],
      solution: String.raw`**(i)** Un scalaire $\lambda \in \mathbb{C}$ est **valeur propre** de $A \in \mathcal{M}_n(\mathbb{C})$ s'il existe un vecteur **non nul** $w \in \mathbb{C}^n$ tel que $Aw = \lambda w$. Le **sous-espace propre** associé à $\lambda$ est $E_\lambda = \mathrm{Ker}(A - \lambda \mathbb{I}) = \{w \in \mathbb{C}^n : Aw = \lambda w\}$.

**(ii)** $f(v) = Av = \begin{pmatrix} 8 + 5 + 5 \\ 10 + 4 - 5 \\ -10 + 5 - 4 \end{pmatrix} = \begin{pmatrix} 18 \\ 9 \\ -9 \end{pmatrix} = -9v$. Comme $v \neq 0$, **$\lambda = -9$** est valeur propre de $A$.
Résolvons $(A + 9\mathbb{I})X = 0$ avec $A + 9\mathbb{I} = \begin{pmatrix} 5 & -5 & 5 \\ -5 & 5 & -5 \\ 5 & -5 & 5 \end{pmatrix}$. Les trois lignes sont proportionnelles à **$x - y + z = 0$**, soit $y = x + z$.
On obtient $E_{-9} = \{(x, x+z, z)^\top : x, z \in \mathbb{R}\} = \mathrm{Span}(u_1, u_2)$ avec **$u_1 = (1, 1, 0)^\top$** et **$u_2 = (0, 1, 1)^\top$** *(ou $(1, 0, -1)^\top$)*. Ces deux vecteurs ne sont pas colinéaires, donc $(u_1, u_2)$ est une **base de $E_{-9}$** ($\dim E_{-9} = 2$).

**(iii)** $\mathrm{Tr}(A) = -4 - 4 - 4 = \mathbf{-12}$. Comme $\dim E_{-9} = 2$, la multiplicité algébrique de $-9$ vaut au moins $2$. La somme des trois valeurs propres étant $\mathrm{Tr}(A) = -12$, la 3e valeur propre vaut $\mu = -12 - 2(-9) = \mathbf{6}$.
Avec la convention de Goudon : **$\chi_A(\lambda) = \det(A - \lambda \mathbb{I}) = -(\lambda + 9)^2(\lambda - 6)$**.

**(iv)** Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est **diagonalisable** s'il existe une base de $\mathbb{K}^n$ formée de vecteurs propres de $A$ (équivalent à : la somme des dimensions de ses sous-espaces propres égale $n$, ou $A$ est semblable à une matrice diagonale).
Ici, $\dim E_{-9} = 2$ et $6$ étant valeur propre, $\dim E_6 \ge 1$. Comme $\dim E_{-9} + \dim E_6 \le 3$, on a $\dim E_6 = 1$ et $\dim E_{-9} + \dim E_6 = 3 = \dim(\mathbb{R}^3)$. Ainsi **$A$ est diagonalisable**. *(On pouvait aussi invoquer le théorème spectral car $A$ est symétrique réelle.)*

**(v)** Calculons $E_6 = \mathrm{Ker}(A - 6\mathbb{I})$ : $A - 6\mathbb{I} = \begin{pmatrix} -10 & -5 & 5 \\ -5 & -10 & -5 \\ 5 & -5 & -10 \end{pmatrix} \iff \begin{cases} 2x + y - z = 0 \\ x + 2y + z = 0 \\ x - y - 2z = 0 \end{cases}$. En sommant $L_1 + L_2$ : $3x + 3y = 0 \implies y = -x$, puis $z = x$. Donc **$E_6 = \mathrm{Span}((1, -1, 1)^\top)$**.
En posant $u_1 = (1,1,0)^\top$, $u_2 = (1,0,-1)^\top$ (base de $E_{-9}$) et $u_3 = (1,-1,1)^\top$ (base de $E_6$) :
$$P = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 0 & -1 \\ 0 & -1 & 1 \end{pmatrix}, \qquad P^{-1}AP = \begin{pmatrix} -9 & 0 & 0 \\ 0 & -9 & 0 \\ 0 & 0 & 6 \end{pmatrix}.$$
*(Vérification : $\mathrm{Tr}(D) = -12 = \mathrm{Tr}(A)$ et $AP = PD$.)*

**(vi)** Soient $x, y, z \in \mathbb{R}$ tels que $xv + ye_1 + ze_3 = 0$, soit $(-2x + y,\; -x,\; x + z)^\top = 0$. La 2e ligne donne $x = 0$, puis $y = 0$ et $z = 0$. La famille $\mathcal{B} = (v, e_1, e_3)$ est **libre** et compte $3$ vecteurs dans $\mathbb{R}^3$ de dimension $3$ : c'est une **base de $\mathbb{R}^3$**.
De $v = -2e_1 - e_2 + e_3$, on tire **$e_2 = -v - 2e_1 + e_3$**.
Calculons les images des vecteurs de $\mathcal{B}$ dans $\mathcal{B}$ :
- $f(v) = -9v$,
- $f(e_1) = (-4, -5, 5)^\top = -4e_1 - 5(-v - 2e_1 + e_3) + 5e_3 = 5v + 6e_1$,
- $f(e_3) = (5, -5, -4)^\top = 5e_1 - 5(-v - 2e_1 + e_3) - 4e_3 = 5v + 15e_1 - 9e_3$.
On en conclut :
$$[f]_{\mathcal{B}} = \begin{pmatrix} -9 & 5 & 5 \\ 0 & 6 & 15 \\ 0 & 0 & -9 \end{pmatrix}.$$
*Vérification :* $\mathrm{Tr}([f]_{\mathcal{B}}) = -9 + 6 - 9 = -12 = \mathrm{Tr}(A)$.`
    },
    {
      id: "final26-ex3",
      title: "Final Janv. 2026 — Ex. 3 : Système complexe 2×2 & inverse cartésien",
      session: "Final Janv. 2026",
      year: "2025-2026",
      theme: "Complexes & Systèmes",
      chapters: ["1", "2", "3"],
      points: "7 pts",
      difficulty: "Facile",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Exam final/SPUM101_2025-2026_Examen_Final_Janv2026_Moodle.pdf",
      statement: String.raw`Soient $\lambda, \mu \in \mathbb{C}$ et $(L) \begin{cases} x + (2 - i)y = \lambda \\ (3 - 2i)x + (5 - 6i)y = \mu \end{cases}$.
- **(i) (3 pts)** Résoudre pour $\lambda = 2$, $\mu = 6 - 6i$ par l'algorithme de Gauss.
- **(ii) (2 pts)** Pour $a,b,c,d \in \mathbb{C}$ avec $ad - bc \neq 0$, calculer $\frac{1}{ad-bc}\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. En déduire l'inverse de $A = \begin{pmatrix} 1 & 2 - i \\ 3 - 2i & 5 - 6i \end{pmatrix}$ sous forme cartésienne $a + ib$.
- **(iii) (2 pts)** En déduire les solutions pour $(\lambda, \mu) = (1, 0)$ et $(0, 1)$, puis expliquer comment retrouver (i).`,
      hints: [
        String.raw`(i) Effectue $L_2 \leftarrow L_2 - (3 - 2i)L_1$ : le coefficient de $y$ vaut $(5-6i)-(3-2i)(2-i) = 1 + i$.`,
        String.raw`(ii) $\frac{1}{1+i} = \frac{1-i}{2}$ : distribue sur les 4 entrées pour obtenir $a + ib$.`
      ],
      solution: String.raw`**(i)** Effectuons $L_2 \leftarrow L_2 - (3 - 2i)L_1$ dans $(L)$ :
Calculons $(3 - 2i)(2 - i) = 6 - 3i - 4i - 2 = 4 - 7i$. Le coefficient de $y$ dans $L_2$ devient $(5 - 6i) - (4 - 7i) = 1 + i$.
Pour $(\lambda, \mu) = (2, 6 - 6i)$, le second membre devient $(6 - 6i) - 2(3 - 2i) = -2i$. D'où :
$$\begin{cases} x + (2 - i)y = 2 \\ (1 + i)y = -2i \end{cases} \implies y = \frac{-2i(1 - i)}{|1 + i|^2} = \frac{-2i - 2}{2} = \mathbf{-1 - i}.$$
Puis $x = 2 - (2 - i)(-1 - i) = 2 - (-2 - 2i + i - 1) = 2 - (-3 - i) = \mathbf{5 + i}$.
*Vérification :* $(5+i) + (2-i)(-1-i) = 5+i-3-i = 2$.

**(ii)** $\frac{1}{ad-bc}\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{ad-bc}\begin{pmatrix} ad-bc & 0 \\ 0 & ad-bc \end{pmatrix} = \mathbb{I}_2$.
Pour $A = \begin{pmatrix} 1 & 2-i \\ 3-2i & 5-6i \end{pmatrix}$, $\det(A) = (5-6i) - (4-7i) = 1 + i \neq 0$. Donc $A$ est inversible et :
$$A^{-1} = \frac{1}{1+i}\begin{pmatrix} 5 - 6i & -2 + i \\ -3 + 2i & 1 \end{pmatrix} = \frac{1 - i}{2}\begin{pmatrix} 5 - 6i & -2 + i \\ -3 + 2i & 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} -1 - 11i & -1 + 3i \\ -1 + 5i & 1 - i \end{pmatrix}.$$

**(iii)**
- Pour $(\lambda, \mu) = (1, 0)$, $\binom{x}{y} = A^{-1}\binom{1}{0}$ = 1re colonne de $A^{-1}$ = **$\frac{1}{2}\binom{-1 - 11i}{-1 + 5i}$**.
- Pour $(\lambda, \mu) = (0, 1)$, $\binom{x}{y} = A^{-1}\binom{0}{1}$ = 2e colonne de $A^{-1}$ = **$\frac{1}{2}\binom{-1 + 3i}{1 - i}$**.
Pour retrouver (i) par linéarité, on calcule $\binom{x}{y} = 2 A^{-1}\binom{1}{0} + (6 - 6i) A^{-1}\binom{0}{1} = A^{-1}\binom{2}{6-6i} = \binom{5+i}{-1-i}$.`
    },

    /* ========== EXAMEN 2025 S1 — PROPOSITION STELLA (NON OFFICIEL ExamCorr) ========== */
    {
      id: "exam25s1-ex1",
      title: "Exam 2025 S1 (Stella) — Ex. 1 : Système, liberté dans ℝ⁴ & inversibilité",
      session: "Exam 2025 S1",
      year: "2024-2025",
      theme: "Systèmes & EV",
      chapters: ["2", "3", "6"],
      points: "NC",
      difficulty: "Moyen",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (ExamCorr)",
      pdfUrl: "../Examens/Exam final/Proposition_Examen_Stella.pdf",
      statement: String.raw`1. Résoudre $\begin{cases} 2x + 4y + 4z = 2 \\ x + 3y + z = 1 \\ x + 5y + 6z = -6 \end{cases}$.
2. Les familles suivantes sont-elles libres ou liées dans $\mathbb{R}^4$ ?
   (a) $e_1 = (3,0,1,-2)^\top$, $e_2 = (1,5,0,-1)^\top$, $e_3 = (7,5,2,1)^\top$.
   (b) $v_1 = (0,1,-2,1)^\top$, $v_2 = (1,0,2,-1)^\top$, $v_3 = (3,2,2,-1)^\top$, $v_4 = (0,0,1,0)^\top$.
3. Vrai ou faux (justifier) : (a) $(1,1,0,0) \in \mathrm{Span}(v_1, v_2) \cap \mathrm{Span}(v_2, v_3, v_4)$ ; (b) $\mathrm{Span}(v_1, v_2) + \mathrm{Span}(v_2, v_3, v_4) = \mathbb{R}^4$.
4. Soient $A, B, C \in \mathcal{M}_n(\mathbb{R})$ ($n \ge 2$) telles que $A = BC$. Montrer que si $A$ est inversible, alors $B$ et $C$ le sont.`,
      hints: [
        String.raw`Q2(b) : teste $2v_1 + 3v_2$ !`,
        String.raw`Q4 : $\det(A) = \det(B)\det(C) \neq 0$, ou exhibe directement les inverses $CA^{-1}$ et $A^{-1}B$.`
      ],
      solution: String.raw`**1.** Permutons $L_1 \leftrightarrow L_2$ puis appliquons $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$ :
$$\left(\begin{array}{ccc|c} 1 & 3 & 1 & 1 \\ 0 & -2 & 2 & 0 \\ 0 & 2 & 5 & -7 \end{array}\right) \underset{L_3 \leftarrow L_3 + L_2}{\iff} \left(\begin{array}{ccc|c} 1 & 3 & 1 & 1 \\ 0 & -2 & 2 & 0 \\ 0 & 0 & 7 & -7 \end{array}\right).$$
Par remontée : $z = -1$, $y = z = -1$, $x = 1 - 3(-1) - (-1) = 5$. **$\mathcal{S} = \{(5, -1, -1)\}$** *(vérifié dans les 3 équations)*.

**2.**
- **(a)** Cherchons $(\alpha, \beta, \gamma) \in \mathbb{R}^3$ tels que $\alpha e_1 + \beta e_2 + \gamma e_3 = 0$ :
  $$\begin{cases} 3\alpha + \beta + 7\gamma = 0 \\ 5\beta + 5\gamma = 0 \\ \alpha + 2\gamma = 0 \\ -2\alpha - \beta + \gamma = 0 \end{cases}$$
  $L_2$ donne $\beta = -\gamma$ et $L_3$ donne $\alpha = -2\gamma$. En injectant dans $L_4$ : $4\gamma + \gamma + \gamma = 6\gamma = 0 \implies \gamma = 0$, puis $\alpha = \beta = 0$. La famille **$(e_1, e_2, e_3)$ est libre**.
- **(b)** Observons que $2v_1 + 3v_2 = (0,2,-4,2)^\top + (3,0,6,-3)^\top = (3,2,2,-1)^\top = v_3$. Donc **$2v_1 + 3v_2 - v_3 = 0$** : la famille est **liée**.

**3.**
- **(a) Vrai :** $v = (1,1,0,0)^\top = v_1 + v_2 \in \mathrm{Span}(v_1, v_2)$. Or $v_1 = \frac{1}{2}(v_3 - 3v_2) \in \mathrm{Span}(v_2, v_3)$, donc $v = \frac{1}{2}(v_3 - v_2) \in \mathrm{Span}(v_2, v_3, v_4)$.
- **(b) Faux :** La somme vaut $\mathrm{Span}(v_1, v_2, v_3, v_4) = \mathrm{Span}(v_1, v_2, v_4)$ (car $v_3 \in \mathrm{Span}(v_1, v_2)$), donc est de dimension au plus $3 < 4 = \dim(\mathbb{R}^4)$.

**4.** Comme $A$ est inversible, $\det(A) \neq 0$. Or $\det(A) = \det(BC) = \det(B)\det(C)$. Un produit étant non nul ssi chacun de ses facteurs est non nul, on a $\det(B) \neq 0$ et $\det(C) \neq 0$. Les matrices carrées $B$ et $C$ sont donc **inversibles**.`
    },
    {
      id: "exam25s1-ex2",
      title: "Exam 2025 S1 (Stella) — Ex. 2 : Diagonalisation d'une symétrique 3×3",
      session: "Exam 2025 S1",
      year: "2024-2025",
      theme: "Réduction & Diagonalisation",
      chapters: ["7"],
      points: "NC",
      difficulty: "Facile",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (ExamCorr)",
      pdfUrl: "../Examens/Exam final/Proposition_Examen_Stella.pdf",
      statement: String.raw`Soit $M = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{pmatrix}$ et $u = (1, 0, -1)^\top$.
1. Calculer $Mu$. Qu'en déduit-on ?
2. Calculer $\chi_M(\lambda) = \det(M - \lambda \mathbb{I}_3)$ et les valeurs propres de $M$.
3. Donner une base de chaque sous-espace propre.
4. $M$ est-elle diagonalisable ? Donner $D$ et $P$ telles que $M = PDP^{-1}$.`,
      hints: [String.raw`Développe $\det(M - \lambda \mathbb{I}_3)$ selon la 2e ligne : c'est immédiat !`],
      solution: String.raw`**1.** $Mu = (2-1, 0, 1-2)^\top = (1, 0, -1)^\top = u$. Comme $u \neq 0$, **$1$ est valeur propre de $M$** et $u$ est un vecteur propre associé.

**2.** En développant selon la 2e ligne :
$$\chi_M(\lambda) = \begin{vmatrix} 2-\lambda & 0 & 1 \\ 0 & 3-\lambda & 0 \\ 1 & 0 & 2-\lambda \end{vmatrix} = (3-\lambda)\bigl((2-\lambda)^2 - 1\bigr) = (3-\lambda)(1-\lambda)(3-\lambda) = -(\lambda - 1)(\lambda - 3)^2.$$
Les valeurs propres sont **$1$** (mult. algébrique $1$) et **$3$** (mult. algébrique $2$).

**3.**
- $E_1 = \mathrm{Ker}(M - \mathbb{I}_3) = \mathrm{Span}((1, 0, -1)^\top)$ ($\dim = 1$).
- $M - 3\mathbb{I}_3 = \begin{pmatrix} -1 & 0 & 1 \\ 0 & 0 & 0 \\ 1 & 0 & -1 \end{pmatrix} \iff x = z$, d'où $E_3 = \mathrm{Span}((0, 1, 0)^\top, (1, 0, 1)^\top)$ ($\dim = 2$).

**4.** Comme $\dim E_1 + \dim E_3 = 1 + 2 = 3 = \dim(\mathbb{R}^3)$ (et $M$ est symétrique réelle), **$M$ est diagonalisable**.
En posant $P = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}$ et $D = \mathrm{diag}(1, 3, 3)$, on a **$M = PDP^{-1}$**. *(Vérification : $MP = PD$ et $\mathrm{Tr}(D) = 7 = \mathrm{Tr}(M)$.)*`
    },
    {
      id: "exam25s1-ex3",
      title: "Exam 2025 S1 (Stella) — Ex. 3 : SEV, passage & matrice dans une base",
      session: "Exam 2025 S1",
      year: "2024-2025",
      theme: "EV, Bases & Rang",
      chapters: ["5", "6"],
      points: "NC",
      difficulty: "Moyen",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (ExamCorr)",
      pdfUrl: "../Examens/Exam final/Proposition_Examen_Stella.pdf",
      statement: String.raw`Soit $u \in \mathcal{L}(\mathbb{R}^3)$ de matrice $A = \begin{pmatrix} 1 & 4 & 4 \\ -1 & -3 & -3 \\ 0 & 2 & 3 \end{pmatrix}$ dans la base canonique $\beta = (e_1, e_2, e_3)$.
1. Montrer par la définition que $E = \{x \in \mathbb{R}^3 : u(x) = x\}$ est un SEV de $\mathbb{R}^3$.
2. Posons $a = (1,-1,1)^\top$, $b = (2,-1,1)^\top$, $c = (2,-2,1)^\top$. Montrer que $\beta' = (a, b, c)$ est une base de $\mathbb{R}^3$.
3. Donner la matrice de passage $P$ de $\beta$ à $\beta'$, puis calculer la matrice $R = [u]_{\beta'}$.`,
      hints: [String.raw`Calcule $u(a)$, $u(b)$ et $u(c)$ : tu vas reconnaître une rotation d'angle $\pi/2$ dans $\mathrm{Span}(b, c)$ !`],
      solution: String.raw`**1.**
- $0_{\mathbb{R}^3} \in E$ car $u$ est linéaire donc $u(0) = 0$.
- Soient $x, y \in E$ et $\lambda \in \mathbb{R}$. Par linéarité de $u$, $u(\lambda x + y) = \lambda u(x) + u(y) = \lambda x + y$, donc $\lambda x + y \in E$.
Ainsi **$E$ est un SEV de $\mathbb{R}^3$**.

**2 & 3.** La matrice de passage de $\beta$ à $\beta'$ est $P = (a \mid b \mid c) = \begin{pmatrix} 1 & 2 & 2 \\ -1 & -1 & -2 \\ 1 & 1 & 1 \end{pmatrix}$.
Calculons $\det(P)$ via $L_2 \leftarrow L_2 + L_1$ et $L_3 \leftarrow L_3 - L_1$ :
$$\det(P) = \begin{vmatrix} 1 & 2 & 2 \\ 0 & 1 & 0 \\ 0 & -1 & -1 \end{vmatrix} = -1 \neq 0.$$
Ainsi **$\beta'$ est une base de $\mathbb{R}^3$**. Calculons $R = [u]_{\beta'}$ directement :
- $Aa = (1-4+4,\; -1+3-3,\; -2+3)^\top = (1, -1, 1)^\top = a$.
- $Ab = (2-4+4,\; -2+3-3,\; -2+3)^\top = (2, -2, 1)^\top = c$.
- $Ac = (2-8+4,\; -2+6-3,\; -4+3)^\top = (-2, 1, -1)^\top = -b$.
Donc **$R = [u]_{\beta'} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}$**. *(Vérification : $\mathrm{Tr}(R) = 1 = \mathrm{Tr}(A)$ et $\det(R) = 1 = \det(A)$.)*`
    },
    {
      id: "exam25s1-ex4",
      title: "Exam 2025 S1 (Stella) — Ex. 4 : Produit scalaire, norme, det & liberté",
      session: "Exam 2025 S1",
      year: "2024-2025",
      theme: "Géométrie euclidienne",
      chapters: ["4", "8"],
      points: "NC",
      difficulty: "Facile",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (ExamCorr)",
      pdfUrl: "../Examens/Exam final/Proposition_Examen_Stella.pdf",
      statement: String.raw`Dans $\mathbb{R}^3$, soient $f_1 = (1,-2,0)^\top$, $f_2 = (1,1,1)^\top$, $f_3 = (2,1,3)^\top$.
1. Calculer $\langle f_1, f_2 \rangle$ et $\|f_3\|$.
2. $f_1$ et $f_3$ sont-ils orthogonaux ?
3. Calculer $\det(f_1, f_2, f_3)$ et en déduire si $(f_1, f_2, f_3)$ est libre.`,
      hints: [String.raw`Développe le déterminant selon la 3e ligne (elle contient un $0$ !).`],
      solution: String.raw`**1.** $\langle f_1, f_2 \rangle = 1(1) + (-2)(1) + 0(1) = \mathbf{-1}$.
$\|f_3\| = \sqrt{2^2 + 1^2 + 3^2} = \mathbf{\sqrt{14}}$.

**2.** $\langle f_1, f_3 \rangle = 1(2) + (-2)(1) + 0(3) = 2 - 2 = 0$, donc **$f_1$ et $f_3$ sont orthogonaux**.

**3.** $\det(f_1, f_2, f_3) = \begin{vmatrix} 1 & 1 & 2 \\ -2 & 1 & 1 \\ 0 & 1 & 3 \end{vmatrix} \underset{L_2 \leftarrow L_2 + 2L_1}{=} \begin{vmatrix} 1 & 1 & 2 \\ 0 & 3 & 5 \\ 0 & 1 & 3 \end{vmatrix} = 9 - 5 = \mathbf{4}$.
Comme $\det \neq 0$, la famille $(f_1, f_2, f_3)$ est **libre** (et forme même une base de $\mathbb{R}^3$).`
    },

    /* ========== EXAMEN 2025 S2 (L1_25_2_VF.pdf — CORRIGÉ RÉDIGÉ) ========== */
    {
      id: "exam25s2-ex1",
      title: "Exam 2025 S2 — Ex. 1 : Système paramétrique & base de ℝ³",
      session: "Exam 2025 S2",
      year: "2024-2025",
      theme: "Systèmes & EV",
      chapters: ["3", "6"],
      points: "NC",
      difficulty: "Facile",
      correctionStatus: "redige",
      correctionLabel: "Corrigé rédigé (absent sur Moodle)",
      pdfUrl: "../Examens/Exam final/L1_25_2_VF.pdf",
      statement: String.raw`1. Pour $a, b, c \in \mathbb{R}$, résoudre $\begin{cases} y + z = a \\ x + z = b \\ x + y = c \end{cases}$.
2. Montrer que $f_1 = (0,1,1)^\top$, $f_2 = (1,0,1)^\top$, $f_3 = (1,1,0)^\top$ forment une base de $\mathbb{R}^3$.
3. Exprimer $u = (1, 1, 1)^\top$ dans cette base.`,
      hints: [String.raw`Additionne les 3 équations pour trouver $x + y + z = \frac{a+b+c}{2}$ !`],
      solution: String.raw`**1.** En sommant les trois équations : $2(x + y + z) = a + b + c$, d'où $x + y + z = \frac{a+b+c}{2}$. En retranchant successivement chaque équation initiale :
$$x = \frac{b + c - a}{2}, \qquad y = \frac{a + c - b}{2}, \qquad z = \frac{a + b - c}{2}.$$
*Vérification :* $y + z = a$, $x + z = b$, $x + y = c$.

**2.** Soit $u = (a, b, c)^\top \in \mathbb{R}^3$. L'équation $xf_1 + yf_2 + zf_3 = u$ équivaut exactement au système de la question 1, qui admet une **unique** solution pour tout $(a,b,c) \in \mathbb{R}^3$. Donc $(f_1, f_2, f_3)$ est libre et génératrice : c'est une **base de $\mathbb{R}^3$**.

**3.** Pour $a = b = c = 1$, la formule donne $x = y = z = \frac{1}{2}$, soit **$u = \frac{1}{2}f_1 + \frac{1}{2}f_2 + \frac{1}{2}f_3$**.`
    },
    {
      id: "exam25s2-ex2-3",
      title: "Exam 2025 S2 — Ex. 2 & 3 : Noyau, image & construction de matrice",
      session: "Exam 2025 S2",
      year: "2024-2025",
      theme: "EV, Bases & Rang",
      chapters: ["5", "6"],
      points: "NC",
      difficulty: "Facile",
      correctionStatus: "redige",
      correctionLabel: "Corrigé rédigé (absent sur Moodle)",
      pdfUrl: "../Examens/Exam final/L1_25_2_VF.pdf",
      statement: String.raw`**Ex. 2 :** Soit $A = \begin{pmatrix} 1 & -1 & 2 & 0 \\ 2 & -2 & 4 & 0 \\ 3 & -3 & 7 & 0 \end{pmatrix}$. Donner une base de $\mathrm{Ker}(A)$ et de $\mathrm{Ran}(A)$.
**Ex. 3 :** Soit $B \in \mathcal{M}_3(\mathbb{R})$ telle que $\mathrm{Ran}(B) = \{(x,y,z)\in\mathbb{R}^3 : x+y+z = 0\}$.
1. Donner une base de $\mathrm{Ran}(B)$.
2. $B$ est-elle inversible ?
3. Donner un exemple d'une telle matrice $B$.`,
      hints: [String.raw`Dans l'Ex. 2, échelonne $A$ avec $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - 3L_1$.`],
      solution: String.raw`**Ex. 2 :** Échelonnons $A$ ($L_2 \leftarrow L_2 - 2L_1$, $L_3 \leftarrow L_3 - 3L_1$) :
$$A \longrightarrow \begin{pmatrix} 1 & -1 & 2 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix} \underset{L_2 \leftrightarrow L_3}{\longrightarrow} \begin{pmatrix} 1 & -1 & 2 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
Deux pivots (colonnes $1$ et $3$), donc $\mathrm{rank}(A) = 2$.
- **Base de $\mathrm{Ran}(A)$ :** colonnes $1$ et $3$ **d'origine** : **$((1,2,3)^\top,\; (2,4,7)^\top)$**.
- **Base de $\mathrm{Ker}(A)$ :** $x_3 = 0$, $x_1 = x_2$, $x_2$ et $x_4$ libres : **$\bigl((1,1,0,0)^\top,\; (0,0,0,1)^\top\bigr)$** (dim $2$, cohérent avec $4 - 2 = 2$).

**Ex. 3 :**
1. $x = -y - z$ donne $\mathrm{Ran}(B) = \mathrm{Span}((-1,1,0)^\top, (-1,0,1)^\top)$, base de dimension $2$ (deux vecteurs non colinéaires).
2. $\mathrm{rank}(B) = 2 < 3$, donc **$B$ n'est pas inversible**.
3. Il suffit de ranger cette base dans les deux premières colonnes et $0$ dans la 3e : $B = \begin{pmatrix} -1 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$.`
    },
    {
      id: "exam25s2-ex4",
      title: "Exam 2025 S2 — Ex. 4 : Diagonalisation (piège PAP⁻¹ !)",
      session: "Exam 2025 S2",
      year: "2024-2025",
      theme: "Réduction & Diagonalisation",
      chapters: ["7"],
      points: "NC",
      difficulty: "Moyen",
      correctionStatus: "redige",
      correctionLabel: "Corrigé rédigé (absent sur Moodle)",
      pdfUrl: "../Examens/Exam final/L1_25_2_VF.pdf",
      statement: String.raw`Soit $A = \begin{pmatrix} -3 & -2 & -2 \\ 2 & 1 & 2 \\ 3 & 3 & 2 \end{pmatrix}$.
1. Montrer que les valeurs propres de $A$ sont $-1$ et $2$.
2. Déterminer les sous-espaces propres associés.
3. Montrer que $A$ est diagonalisable et donner $P$ inversible telle que **$PAP^{-1}$** soit diagonale.`,
      hints: [String.raw`Attention à la question 3 : le sujet demande $PAP^{-1}$ diagonale (et non $P^{-1}AP$ !). Pose $Q = (v_1 \mid v_2 \mid v_3)$ puis $P = Q^{-1}$.`],
      solution: String.raw`**1 & 2.** Calculons $A + \mathbb{I}_3 = \begin{pmatrix} -2 & -2 & -2 \\ 2 & 2 & 2 \\ 3 & 3 & 3 \end{pmatrix}$. Cette matrice est de **rang $1$** (lignes proportionnelles à $(1,1,1)$), donc $-1$ est valeur propre de multiplicité géométrique $3 - 1 = 2$, d'espace propre :
$$E_{-1} = \{(x,y,z)\in\mathbb{R}^3 : x + y + z = 0\} = \mathrm{Span}\bigl(v_1 = (1,-1,0)^\top,\; v_2 = (1,0,-1)^\top\bigr).$$
Comme $\alpha_{-1} \ge 2$ et $\mathrm{Tr}(A) = -3 + 1 + 2 = 0$, la 3e valeur propre vaut $\lambda_3 = 0 - 2(-1) = \mathbf{2}$. D'où $\chi_A(\lambda) = -(\lambda + 1)^2(\lambda - 2)$ et les valeurs propres sont bien **$-1$** et **$2$**.
Calculons $E_2 = \mathrm{Ker}(A - 2\mathbb{I}_3)$ avec $A - 2\mathbb{I}_3 = \begin{pmatrix} -5 & -2 & -2 \\ 2 & -1 & 2 \\ 3 & 3 & 0 \end{pmatrix}$. $L_3$ donne $y = -x$, puis $L_2$ donne $3x + 2z = 0 \implies z = -\frac{3}{2}x$. En choisissant $x = 2$, on obtient **$E_2 = \mathrm{Span}(v_3)$** avec $v_3 = (2, -2, -3)^\top$.

**3.** $\dim E_{-1} + \dim E_2 = 2 + 1 = 3 = \dim(\mathbb{R}^3)$, donc **$A$ est diagonalisable**.
En posant $Q = (v_1 \mid v_2 \mid v_3) = \begin{pmatrix} 1 & 1 & 2 \\ -1 & 0 & -2 \\ 0 & -1 & -3 \end{pmatrix}$, on a $Q^{-1}AQ = D = \mathrm{diag}(-1, -1, 2)$.
**Piège de l'énoncé :** il faut **$PAP^{-1} = D$**, donc on pose **$P = Q^{-1}$** !
Calcul de $Q^{-1}$ ($\det Q = -3$) :
$$P = Q^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 3 & 3 & 0 \\ -1 & -1 & -1 \end{pmatrix}.$$
*Vérification :* $PQ = \mathbb{I}_3$ et $PA = DP = \frac{1}{3}\begin{pmatrix} -2 & 1 & -2 \\ -3 & -3 & 0 \\ -2 & -2 & -2 \end{pmatrix}$.`
    },
    {
      id: "exam25s2-ex5",
      title: "Exam 2025 S2 — Ex. 5 : Gram-Schmidt & orthogonal F⊥ dans ℝ⁴",
      session: "Exam 2025 S2",
      year: "2024-2025",
      theme: "Géométrie euclidienne",
      chapters: ["8"],
      points: "NC",
      difficulty: "Moyen",
      correctionStatus: "redige",
      correctionLabel: "Corrigé rédigé (absent sur Moodle)",
      pdfUrl: "../Examens/Exam final/L1_25_2_VF.pdf",
      statement: String.raw`Dans $\mathbb{R}^4$ muni du produit scalaire usuel, soient $v_1 = (1, 2, -1, 1)^\top$, $v_2 = (0, 3, 1, -1)^\top$ et $F = \mathrm{Span}(v_1, v_2)$.
1. Donner une base orthonormée de $F$.
2. Déterminer un système d'équations caractérisant $F^\perp$.`,
      hints: [String.raw`$\|v_1\| = \sqrt{7}$ et $(v_1 | v_2) = 4$. Pense à vérifier l'orthogonalité de $\tilde{q}_2$ avec $v_1$ !`],
      solution: String.raw`**1.** Appliquons le procédé de Gram-Schmidt à la famille libre $(v_1, v_2)$ :
- $\|v_1\| = \sqrt{1 + 4 + 1 + 1} = \sqrt{7}$, donc **$q_1 = \dfrac{1}{\sqrt{7}}(1, 2, -1, 1)^\top$**.
- $(v_2 | q_1) = \dfrac{0 + 6 - 1 - 1}{\sqrt{7}} = \dfrac{4}{\sqrt{7}}$, donc :
  $$\tilde{q}_2 = v_2 - (v_2|q_1)q_1 = (0, 3, 1, -1)^\top - \frac{4}{7}(1, 2, -1, 1)^\top = \frac{1}{7}(-4, 13, 11, -11)^\top.$$
  *Vérification :* $(-4) + 2(13) - 11 - 11 = 0$.
  Calculons $\|\tilde{q}_2\|^2 = \frac{1}{49}(16 + 169 + 121 + 121) = \frac{427}{49} = \frac{61}{7}$, d'où $\|\tilde{q}_2\| = \frac{\sqrt{427}}{7} = \sqrt{\frac{61}{7}}$.
  Ainsi **$q_2 = \dfrac{1}{\sqrt{427}}(-4, 13, 11, -11)^\top$**.
$(q_1, q_2)$ est une **BON de $F$**.

**2.** Un vecteur $u = (x,y,z,t)^\top \in \mathbb{R}^4$ appartient à $F^\perp$ ssi $(u | v_1) = 0$ et $(u | v_2) = 0$, soit :
$$\begin{cases} x + 2y - z + t = 0 \\ 3y + z - t = 0 \end{cases}$$`
    },

    /* ========== EXAMEN TYPE 2024 (NON OFFICIEL AlgLin-21 (1).pdf) ========== */
    {
      id: "type24-ex1",
      title: "Examen Type 2024 — Ex. 1 : Dérivation ℙ₄ → ℙ₃",
      session: "Examen Type 2024",
      year: "2024",
      theme: "Applications linéaires",
      chapters: ["5", "6"],
      points: "NC",
      difficulty: "Facile",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (AlgLin-21)",
      pdfUrl: "../Examens/Exam final/SPUM101_2024_Examen_Type_Sujet_Moodle.pdf",
      statement: String.raw`Soit $u : \mathbb{R}_4[X] \to \mathbb{R}_3[X]$ l'application de dérivation $P \mapsto P'$.
Montrer que $u$ est linéaire, donner sa matrice dans les bases canoniques, étudier injectivité/surjectivité et donner une base de $\mathrm{Ker}(u)$ et de $\mathrm{Ran}(u)$.`,
      hints: [String.raw`Une application entre $\mathbb{R}_4[X]$ (dim 5) et $\mathbb{R}_3[X]$ (dim 4) ne peut pas être injective !`],
      solution: String.raw`**Linéarité :** Pour tous $P, Q \in \mathbb{R}_4[X]$ et $\lambda, \mu \in \mathbb{R}$, $u(\lambda P + \mu Q) = (\lambda P + \mu Q)' = \lambda P' + \mu Q' = \lambda u(P) + \mu u(Q)$. Donc $u$ est linéaire.
**Matrice :** $u(1)=0$, $u(X)=1$, $u(X^2)=2X$, $u(X^3)=3X^2$, $u(X^4)=4X^3$. Dans les bases canoniques $(1,X,X^2,X^3,X^4)$ et $(1,X,X^2,X^3)$ :
$$M = \begin{pmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 2 & 0 & 0 \\ 0 & 0 & 0 & 3 & 0 \\ 0 & 0 & 0 & 0 & 4 \end{pmatrix}.$$
**Noyau & injectivité :** $u(P) = 0 \iff P' = 0 \iff P$ constant, donc $\mathrm{Ker}(u) = \mathbb{R}_0[X] = \mathrm{Span}(1)$ (base $(1)$, dim $1$). $u$ n'est **pas injective**.
**Image & surjectivité :** Par le théorème du rang, $\mathrm{rank}(u) = 5 - 1 = 4 = \dim(\mathbb{R}_3[X])$. Donc $\mathrm{Ran}(u) = \mathbb{R}_3[X]$ (base $(1, X, X^2, X^3)$) et $u$ est **surjective**.`
    },
    {
      id: "type24-ex2",
      title: "Examen Type 2024 — Ex. 2 : Diagonalisabilité de deux matrices 3×3",
      session: "Examen Type 2024",
      year: "2024",
      theme: "Réduction & Diagonalisation",
      chapters: ["7"],
      points: "NC",
      difficulty: "Moyen",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (AlgLin-21)",
      pdfUrl: "../Examens/Exam final/SPUM101_2024_Examen_Type_Sujet_Moodle.pdf",
      statement: String.raw`Les matrices suivantes sont-elles diagonalisables ? Si oui, les diagonaliser :
1. $A_1 = \begin{pmatrix} 3 & 1 & -1 \\ 1 & 1 & 1 \\ 2 & 0 & 2 \end{pmatrix}$ ;
2. $A_2 = \begin{pmatrix} -1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{pmatrix}$.`,
      hints: [String.raw`Pour $A_2$, remarque que $A_2 + 2\mathbb{I}_3$ est la matrice remplie de $1$ (de rang $1$ !).`],
      solution: String.raw`**1.** Calculons $\chi_{A_1}(\lambda) = \det(A_1 - \lambda \mathbb{I}_3)$ :
$$\begin{vmatrix} 3-\lambda & 1 & -1 \\ 1 & 1-\lambda & 1 \\ 2 & 0 & 2-\lambda \end{vmatrix} \underset{C_1 \leftarrow C_1 + C_3}{=} \begin{vmatrix} 2-\lambda & 1 & -1 \\ 2-\lambda & 1-\lambda & 1 \\ 4-\lambda & 0 & 2-\lambda \end{vmatrix} = -(\lambda - 2)^3.$$
*(Vérification : $\mathrm{Tr}(A_1) = 6 = 2+2+2$ et $\det(A_1) = 8 = 2^3$.)*
L'unique valeur propre est $2$ (mult. algébrique $3$). Or $A_1 - 2\mathbb{I}_3 = \begin{pmatrix} 1 & 1 & -1 \\ 1 & -1 & 1 \\ 2 & 0 & 0 \end{pmatrix} \neq 0$ (en fait $\mathrm{rank} = 2$), donc $\dim E_2 = 1 < 3$. **$A_1$ n'est pas diagonalisable**.

**2.** Posons $B = A_2 + 2\mathbb{I}_3 = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$. Elle est de rang $1$ et de trace $3$, donc ses valeurs propres sont $0$ ($\dim = 2$) et $3$ ($\dim = 1$).
Par décalage de $-2\mathbb{I}_3$, $A_2$ a pour valeurs propres **$-2$** ($\dim E_{-2} = 2$) et **$1$** ($\dim E_1 = 1$).
Comme $2 + 1 = 3$, **$A_2$ est diagonalisable**. Avec $P = \begin{pmatrix} 1 & 1 & 1 \\ -1 & 0 & 1 \\ 0 & -1 & 1 \end{pmatrix}$ et $D = \mathrm{diag}(-2, -2, 1)$, on a **$A_2 = PDP^{-1}$**.`
    },
    {
      id: "type24-ex3",
      title: "Examen Type 2024 — Ex. 3 : Trigonalisation & puissances Aᵏ",
      session: "Examen Type 2024",
      year: "2024",
      theme: "Réduction & Diagonalisation",
      chapters: ["6", "7"],
      points: "NC",
      difficulty: "Difficile",
      correctionStatus: "non-officiel",
      correctionLabel: "Corrigé non officiel (AlgLin-21)",
      pdfUrl: "../Examens/Exam final/SPUM101_2024_Examen_Type_Sujet_Moodle.pdf",
      statement: String.raw`Soit $A = \begin{pmatrix} -2 & -1 & 2 \\ -15 & -6 & 11 \\ -14 & -6 & 11 \end{pmatrix}$, $u=(1,1,2)^\top$, $v=(0,3,2)^\top$, $w=(0,0,1)^\top$.
1. Montrer que $\mathcal{B}' = (u, v, w)$ est une base de $\mathbb{R}^3$ et donner $P = P_{\mathcal{B},\mathcal{B}'}$.
2. Calculer $T = [f]_{\mathcal{B}'}$ et donner la relation entre $A, P, T$.
3. Calculer $T^k$ pour tout $k \in \mathbb{N}$ et en déduire $A^k$.`,
      hints: [String.raw`Écris $T = \mathbb{I}_3 + N$ avec $N$ strictement triangulaire supérieure ($N^3 = 0$).`],
      solution: String.raw`**1 & 2.** $P = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 3 & 0 \\ 2 & 2 & 1 \end{pmatrix}$, $\det P = 3 \neq 0 \implies$ base de $\mathbb{R}^3$.
$Au = u$, $Av = u + v$, $Aw = 2u + 3v + w$, d'où $T = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$ et **$A = PTP^{-1}$**.

**3.** Posons $N = T - \mathbb{I}_3 = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{pmatrix}$. Alors $N^2 = \begin{pmatrix} 0 & 0 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ et $N^3 = 0$.
Comme $\mathbb{I}_3$ et $N$ commutent, le binôme donne pour tout $k \in \mathbb{N}$ :
$$T^k = \mathbb{I}_3 + kN + \frac{k(k-1)}{2}N^2 = \begin{pmatrix} 1 & k & 2k + \frac{3k(k-1)}{2} \\ 0 & 1 & 3k \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & k & \frac{3k^2 + k}{2} \\ 0 & 1 & 3k \\ 0 & 0 & 1 \end{pmatrix}.$$
D'où **$A^k = P T^k P^{-1}$**, avec $P^{-1} = \frac{1}{3}\begin{pmatrix} 3 & 0 & 0 \\ -1 & 1 & 0 \\ -4 & -2 & 3 \end{pmatrix}$.`
    },

    /* ========== PARTIEL 2026/2027 (OFFICIEL GOUDON) ========== */
    {
      id: "partiel26-ex1-2",
      title: "Partiel 2026 — Ex. 1 & 2 : Pivot (a₁₁=0), polynômes & compatibilité",
      session: "Partiel 2026-27",
      year: "2026-2027",
      theme: "Systèmes & EV",
      chapters: ["3", "5", "6"],
      points: "Partiel",
      difficulty: "Moyen",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Partiels/Spum101-Partiels26.pdf",
      statement: String.raw`**Ex. 1 (extrait) :** Résoudre $\begin{cases} y + z = 0 \\ 3x + 2y + z = -4 \\ 8x + 3y + z = -20 \end{cases}$ puis trouver $P_2(t) = t^3 + xt^2 + yt + z$ tel que $Q_2(0) = Q_2(1) = Q_2(2) = 0$ avec $Q_2 = P_2 + P_2'$.
**Ex. 2 :** Soit $A = \begin{pmatrix} 1 & 0 & 1 & 2 \\ 2 & 1 & 3 & 3 \\ 1 & 1 & 2 & 1 \end{pmatrix}$. Échelonner $A$, donner $\mathrm{rank}(A)$, une base de $\mathrm{Ker}(A)$, les solutions de $Ax = C_1 + C_3$, et la condition pour que $Ax = (c_1, c_2, c_3)^\top$ soit compatible.`,
      hints: [String.raw`Dans l'Ex. 1, permute $L_1 \leftrightarrow L_3$ car le coefficient de $x$ dans $L_1$ est nul !`],
      solution: String.raw`**Ex. 1 :** Comme le coefficient $(1,1)$ est nul, on permute $L_1 \leftrightarrow L_3$ :
$$\left(\begin{array}{ccc|c} 8 & 3 & 1 & -20 \\ 3 & 2 & 1 & -4 \\ 0 & 1 & 1 & 0 \end{array}\right) \underset{L_2 \leftarrow 8L_2 - 3L_1}{\iff} \left(\begin{array}{ccc|c} 8 & 3 & 1 & -20 \\ 0 & 7 & 5 & 28 \\ 0 & 1 & 1 & 0 \end{array}\right) \underset{L_2 \leftrightarrow L_3}{\iff} \dots$$
On trouve **$(x, y, z) = (-6, 14, -14)$**, d'où **$P_2(t) = t^3 - 6t^2 + 14t - 14$**. *(Attention rédaction : l'application $L(P) = ((P+P')(0), (P+P')(1), (P+P')(2))$ est linéaire sur l'EV $\mathbb{R}_3[t]$, pas sur l'ensemble affine des polynômes unitaires !)*

**Ex. 2 :** $L_2 \leftarrow L_2 - 2L_1$, $L_3 \leftarrow L_3 - L_1$ puis $L_3 \leftarrow L_3 - L_2$ donnent :
$$\left(\begin{array}{cccc|c} 1 & 0 & 1 & 2 & c_1 \\ 0 & 1 & 1 & -1 & c_2 - 2c_1 \\ 0 & 0 & 0 & 0 & c_3 - c_2 + c_1 \end{array}\right).$$
- **$\mathrm{rank}(A) = 2$** ($C_3 = C_1 + C_2$, $C_4 = 2C_1 - C_2$).
- **$\mathrm{Ker}(A) = \mathrm{Span}((-1,-1,1,0)^\top, (-2,1,0,1)^\top)$** (dim $2$, cohérent avec $4 - 2 = 2$).
- Pour $b = C_1 + C_3 = (2,5,3)^\top$, solution particulière $x_0 = (1,0,1,0)^\top$, donc $\mathcal{S} = x_0 + \mathrm{Ker}(A)$.
- Compatibilité : **$c_3 = c_2 - c_1$**. Ainsi $(1,1,1)^\top \notin \mathrm{Ran}(A)$.`
    },
    {
      id: "partiel26-ex3-4",
      title: "Partiel 2026 — Ex. 3 & 4 : Base ℂ³, ω = e^{iπ/3} & projecteur rang 1",
      session: "Partiel 2026-27",
      year: "2026-2027",
      theme: "Complexes & Systèmes",
      chapters: ["1", "5", "7"],
      points: "Partiel",
      difficulty: "Moyen",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Partiels/Spum101-Partiels26.pdf",
      statement: String.raw`**Ex. 3 :** Soit $W = \begin{pmatrix} 1 & i & 1 \\ -1 & 1 & i \\ -i & -1 & 1 \end{pmatrix}$ et $\omega = e^{i\pi/3}$. Montrer que les colonnes de $W$ forment une base de $\mathbb{C}^3$, vérifier $\omega^3 = -1$ et $\omega^2 = \omega - 1$, puis montrer que $(1,-1,1)^\top$ et $(1,\omega,\omega^2)^\top$ sont vecteurs propres de $W$.
**Ex. 4 :** Soit $a \in \mathbb{R}$, $v = (a, a, 1-a)^\top$ et $A = vv^\top$. Justifier $v \neq 0$, trouver $\mathrm{Ran}(A)$, $\mathrm{Ker}(A)$, $\det(A)$, montrer $A^2 = (3a^2 - 2a + 1)A$ et trouver les valeurs de $a$ telles que $A^2 = A$.`,
      hints: [String.raw`Ex. 4 : distingue $a \neq 0$ et $a = 0$ pour justifier $v \neq 0$, et prouve $A \neq 0$ avant de simplifier $(3a^2 - 2a)A = 0$.`],
      solution: String.raw`**Ex. 3 :** $\det(W) = 2 + 4i \neq 0$, donc les colonnes de $W$ forment une base de $\mathbb{C}^3$.
$\omega^3 = e^{i\pi} = -1$, $\omega = \frac{1}{2} + i\frac{\sqrt{3}}{2}$, $\omega^2 = -\frac{1}{2} + i\frac{\sqrt{3}}{2} = \omega - 1$.
- $W(1,-1,1)^\top = (2-i,\; -1+i+1,\; -i+1+1)^\top = (2-i)(1,-1,1)^\top \implies z_0 = \mathbf{2 - i}$.
- $W(1,\omega,\omega^2)^\top = (1+i\omega+\omega^2,\; -1+\omega+i\omega^2,\; -i-\omega+\omega^2)^\top$. En utilisant $\omega^2 = \omega - 1$ et $\omega^3 = -1$, on factorise par $z_1 = \mathbf{(1+i)\omega = \frac{1-\sqrt{3}}{2} + i\frac{1+\sqrt{3}}{2}}$.

**Ex. 4 :**
- **Non-nullité :** si $a \neq 0$, la 1re composante de $v$ est non nulle ; si $a = 0$, $v_3 = 1 \neq 0$. Donc $v \neq 0$ pour tout $a \in \mathbb{R}$.
- Pour tout $u \in \mathbb{R}^3$, $Au = (v \cdot u)v$. Par double inclusion ($Av = \|v\|^2 v$ avec $\|v\|^2 > 0$), **$\mathrm{Ran}(A) = \mathrm{Span}(v)$** ($\mathrm{rank} = 1$), **$\mathrm{Ker}(A) = v^\perp$** ($\dim = 2$) et **$\det(A) = 0$**.
- $A^2 = v(v^\top v)v^\top = \|v\|^2 A = (3a^2 - 2a + 1)A$. Comme $A \neq 0$ (car $Av \neq 0$), $A^2 = A \iff 3a^2 - 2a = 0 \iff$ **$a = 0$ ou $a = \frac{2}{3}$**. Dans ces deux cas, $A$ est la **projection orthogonale** sur $\mathrm{Span}(v)$.`
    },

    /* ========== PARTIEL 2025/2026 (OFFICIEL GOUDON) ========== */
    {
      id: "partiel25-ex2-4",
      title: "Partiel 2025 — Ex. 2 & 4 : Noyau, affine & projecteur rang 1",
      session: "Partiel 2025-26",
      year: "2025-2026",
      theme: "Systèmes & EV",
      chapters: ["3", "5", "6"],
      points: "Partiel",
      difficulty: "Facile",
      correctionStatus: "officiel",
      correctionLabel: "Corrigé officiel Goudon",
      pdfUrl: "../Examens/Partiels/Spum101-Partiels25.pdf",
      statement: String.raw`**Ex. 2 :** Soit $A = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 4 \\ 3 & 6 & 3 & 9 \end{pmatrix}$. Échelonner $A$, donner $\mathrm{rank}(A)$, justifier que $(-2,1,0,0)$ et $(-1,0,-2,1)$ forment une base de $\mathrm{Ker}(A)$, puis décrire les solutions de $Ax = b$ où $b$ est la somme des colonnes de $A$.`,
      hints: [String.raw`Comme $b$ est la somme des colonnes de $A$, $x_0 = (1, 1, 1, 1)^\top$ est une solution particulière évidente !`],
      solution: String.raw`Par $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - 3L_1$, puis $L_3 \leftarrow L_3 - 3L_2$ :
$$A \longrightarrow \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
On identifie $2$ pivots, donc **$\mathrm{rank}(A) = 2$** (colonnes $1$ et $3$ libres).
Par le théorème du rang, $\dim(\mathrm{Ker}(A)) = 4 - 2 = 2$. Le système homogène donne $x_3 = -2x_4$ et $x_1 = -2x_2 - x_4$. Avec les paramètres libres $x_2 = s, x_4 = t$, tout élément de $\mathrm{Ker}(A)$ s'écrit $s(-2,1,0,0)^\top + t(-1,0,-2,1)^\top$. Ces deux vecteurs sont libres (2e et 4e coord.) et forment donc une **base de $\mathrm{Ker}(A)$**.
Comme $b = A(1,1,1,1)^\top$, $x_0 = (1,1,1,1)^\top$ est solution particulière. D'où (par double inclusion) :
$$\mathcal{S} = \bigl\{\,(1,1,1,1)^\top + s(-2,1,0,0)^\top + t(-1,0,-2,1)^\top \mid s, t \in \mathbb{R}\,\bigr\}.$$`
    },

    /* ========== EXAMEN TYPE RÉDUCTION — COLIN AUDREY ========== */
    {
      id: "audrey-red-ex1",
      title: "Examen Type Réduction — Ex. 1 : Diagonalisation orthogonale & Aⁿ",
      session: "Colin Audrey",
      year: "2026",
      theme: "Réduction & Diagonalisation",
      chapters: ["7", "8"],
      points: "♣",
      difficulty: "Moyen",
      correctionStatus: "colin-audrey",
      correctionLabel: "Corrigé Colin Audrey",
      pdfUrl: "../Examens/Exam final/Examen_Type_Reduction_Sujet_ColinAudrey.pdf",
      statement: String.raw`Soit $A = \begin{pmatrix} 3 & 1 & 1 \\ 1 & 3 & 1 \\ 1 & 1 & 3 \end{pmatrix}$.
1. Justifier que $A$ est diagonalisable en BON de $\mathbb{R}^3$.
2. Déterminer $\chi_A(\lambda)$, les sous-espaces propres, puis orthonormaliser la base de vecteurs propres.
3. Donner $P$ orthogonale et $D$ diagonale telles que $A = PDP^\top$, puis calculer $A^n$ pour tout $n \in \mathbb{N}$.`,
      hints: [String.raw`Remarque que $A - 2\mathbb{I}_3$ est remplie de $1$ (rang $1$) !`],
      solution: String.raw`**1.** $A$ est réelle symétrique ($A^\top = A$) : par le théorème spectral, elle est diagonalisable dans une BON de $\mathbb{R}^3$.

**2.** $A - 2\mathbb{I}_3$ est la matrice remplie de $1$ ($\mathrm{rank} = 1$), donc $2$ est vp de multiplicité géométrique $2$ et $E_2 = \{x+y+z=0\}$. Par la trace, $\lambda_3 = \mathrm{Tr}(A) - 4 = 9 - 4 = 5$, donc $\chi_A(\lambda) = -(\lambda - 5)(\lambda - 2)^2$, et $E_5 = \mathrm{Span}((1,1,1)^\top)$.
Sur $E_2$, prenons $u_1 = (1,-1,0)^\top$ et $u_2 = (1,1,-2)^\top$ (déjà orthogonaux !). En normalisant :
$$q_1 = \frac{1}{\sqrt{2}}(1,-1,0)^\top, \quad q_2 = \frac{1}{\sqrt{6}}(1,1,-2)^\top, \quad q_3 = \frac{1}{\sqrt{3}}(1,1,1)^\top.$$

**3.** $P = (q_1 \mid q_2 \mid q_3)$ orthogonale ($P^{-1} = P^\top$) et $D = \mathrm{diag}(2, 2, 5)$ donnent $A = PDP^\top$, puis :
$$A^n = PD^n P^\top = \frac{1}{3}\begin{pmatrix} 2\cdot 2^n + 5^n & 5^n - 2^n & 5^n - 2^n \\ 5^n - 2^n & 2\cdot 2^n + 5^n & 5^n - 2^n \\ 5^n - 2^n & 5^n - 2^n & 2\cdot 2^n + 5^n \end{pmatrix}.$$
*(Vérification : pour $n=0$, $\mathbb{I}_3$ ; pour $n=1$, $A$.)*`
    },
    {
      id: "audrey-red-ex2",
      title: "Examen Type Réduction — Ex. 2 : Jordanisation & Dunford Bⁿ",
      session: "Colin Audrey",
      year: "2026",
      theme: "Réduction & Diagonalisation",
      chapters: ["7"],
      points: "♣",
      difficulty: "Difficile",
      correctionStatus: "colin-audrey",
      correctionLabel: "Corrigé Colin Audrey",
      pdfUrl: "../Examens/Exam final/Examen_Type_Reduction_Sujet_ColinAudrey.pdf",
      statement: String.raw`Soit $B = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & -1 \\ 0 & 1 & 2 \end{pmatrix}$.
1. Calculer $\chi_B(\lambda)$ et les sous-espaces propres. $B$ est-elle diagonalisable ?
2. Trouver $P$ inversible telle que $B = PJP^{-1}$ avec $J = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$.
3. Donner la décomposition de Dunford $J = D + N$ et en déduire $J^n$ puis $B^n$.`,
      hints: [String.raw`Vérifie que $v_1 = (1,0,1)^\top \in E_2$, $v_3 = (1,1,1)^\top \in E_3$, puis résous $(B - 2\mathbb{I}_3)v_2 = v_1$.`],
      solution: String.raw`**1.** $\chi_B(\lambda) = (2-\lambda)\bigl((3-\lambda)(2-\lambda) + 1\bigr) - (2-\lambda) = -(\lambda - 2)^2(\lambda - 3)$.
- $B - 2\mathbb{I}_3 = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 1 & -1 \\ 0 & 1 & 0 \end{pmatrix} \iff y = 0$ et $x = z \implies E_2 = \mathrm{Span}((1,0,1)^\top)$ ($\dim = 1 < 2$).
- $B - 3\mathbb{I}_3 = \begin{pmatrix} -1 & 1 & 0 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{pmatrix} \iff x = y = z \implies E_3 = \mathrm{Span}((1,1,1)^\top)$ ($\dim = 1$).
Ainsi $B$ **n'est pas diagonalisable** (somme des dims $= 2 < 3$).

**2.** Prenons $v_1 = (1,0,1)^\top$, $v_3 = (1,1,1)^\top$ et cherchons $v_2 = (x,y,z)^\top$ tel que $(B - 2\mathbb{I}_3)v_2 = v_1$ : $y = 1$ et $x - z + 1 = 0$. En choisissant $x = 0$, $v_2 = (0,1,1)^\top$.
Donc $P = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$, $P^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & -1 \end{pmatrix}$, et **$B = PJP^{-1}$**.

**3.** $J = D + N$ avec $D = \mathrm{diag}(2,2,3)$ et $N = E_{12}$ ($N^2 = 0$, $DN = ND = 2N$). Par le binôme, pour $n \ge 1$ :
$$J^n = D^n + nD^{n-1}N = \begin{pmatrix} 2^n & n2^{n-1} & 0 \\ 0 & 2^n & 0 \\ 0 & 0 & 3^n \end{pmatrix},$$
et **$B^n = PJ^n P^{-1}$** (avec $B^0 = \mathbb{I}_3$).`
    },

    /* ========== SÉLECTION BDE U.N.S.A. (AU PROGRAMME SPUM101) ========== */
    {
      id: "bde-janv16-ex2",
      title: "BDE Janv. 2016 — Ex. 2.1 & 2.3 : Polynôme annulateur & diagonalisation",
      session: "BDE (sélection)",
      year: "2015-2016",
      theme: "Réduction & Diagonalisation",
      chapters: ["2", "6", "7"],
      points: "BDE",
      difficulty: "Moyen",
      correctionStatus: "redige",
      correctionLabel: "Corrigé rédigé (BDE sans corrigé)",
      pdfUrl: "../Examens/Exam final/Algebre_L1_2015-2016_Examen_Janv2016_BDE.pdf",
      statement: String.raw`Soient $A = \frac{1}{3}\begin{pmatrix} 5 & -1 & 2 \\ 0 & 6 & 0 \\ 1 & 1 & 4 \end{pmatrix}$ et $P = \begin{pmatrix} 1 & 1 & 1 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{pmatrix}$.
1. Calculer $A^2$, en déduire $A^2 - 3A + 2\mathbb{I}_3 = 0$ et montrer que $(A - 2\mathbb{I}_3)(A - \mathbb{I}_3) = 0$.
2. Calculer $\det(P)$ et $P^{-1}$.
3. Calculer $\Lambda = P^{-1}AP$, en déduire les noyaux et images de $f - 2\mathrm{Id}$ et $f - \mathrm{Id}$, et montrer $\mathbb{R}^3 = E_2 \oplus E_1$.`,
      hints: [String.raw`Calcule $Ae'_1, Ae'_2, Ae'_3$ directement sur les colonnes de $P$ pour obtenir $\Lambda$ sans inverser $P$ d'abord !`],
      solution: String.raw`**1.** $A^2 = \frac{1}{9}\begin{pmatrix} 27 & -9 & 18 \\ 0 & 36 & 0 \\ 9 & 9 & 18 \end{pmatrix} = \begin{pmatrix} 3 & -1 & 2 \\ 0 & 4 & 0 \\ 1 & 1 & 2 \end{pmatrix}$.
Or $3A - 2\mathbb{I}_3 = \begin{pmatrix} 5-2 & -1 & 2 \\ 0 & 6-2 & 0 \\ 1 & 1 & 4-2 \end{pmatrix} = A^2$. Ainsi $A^2 - 3A + 2\mathbb{I}_3 = 0$, soit **$(A - 2\mathbb{I}_3)(A - \mathbb{I}_3) = 0$**.

**2.** $\det(P) = \begin{vmatrix} 1 & 1 & 1 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{vmatrix} \underset{C_1 \leftarrow C_1 + C_2 + C_3}{=} \begin{vmatrix} 3 & 1 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{vmatrix} = \mathbf{3} \neq 0$.
Par Gauss-Jordan (ou symétrie des lignes) : $P^{-1} = \frac{1}{3}\begin{pmatrix} 1 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix}$. *(Vérification : $PP^{-1} = \mathbb{I}_3$.)*

**3.** Sur les colonnes de $P$ :
- $Ae'_1 = \frac{1}{3}(6, 6, 6)^\top = 2e'_1$,
- $Ae'_2 = \frac{1}{3}(6, -6, 0)^\top = 2e'_2$,
- $Ae'_3 = \frac{1}{3}(3, 0, -3)^\top = e'_3$.
Donc **$\Lambda = P^{-1}AP = \mathrm{diag}(2, 2, 1)$**.
On lit directement $E_2 = \mathrm{Ker}(f - 2\mathrm{Id}) = \mathrm{Span}(e'_1, e'_2)$ ($\dim = 2$) et $E_1 = \mathrm{Ker}(f - \mathrm{Id}) = \mathrm{Span}(e'_3)$ ($\dim = 1$).
De plus, $\mathrm{Ran}(f - 2\mathrm{Id}) = E_1$ et $\mathrm{Ran}(f - \mathrm{Id}) = E_2$. Comme $(e'_1, e'_2, e'_3)$ est une base de $\mathbb{R}^3$, on a **$\mathbb{R}^3 = E_2 \oplus E_1$**.`
    }
  ];
})();
