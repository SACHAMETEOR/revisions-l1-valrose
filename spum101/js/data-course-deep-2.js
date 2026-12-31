/* ==========================================================================
   SPUM101 — Cours détaillé fidèle à Thierry Goudon (Chapitres 5 à 8)
   Applications linéaires, EV/Bases/Changement/SVD, Réduction & Géométrie euclidienne
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});
  S.CHAPTER_DEEP = S.CHAPTER_DEEP || {};

  S.CHAPTER_DEEP[5] = {
    intro: String.raw`Une application linéaire $f : E \to F$ est entièrement déterminée par l'image d'une base de $E$. Ses deux sous-espaces fondamentaux ($\mathrm{Ker}(f) \subset E$ et $\mathrm{Ran}(f) \subset F$) permettent de diagnostiquer injectivité, surjectivité, projection et symétrie.`,
    sections: [
      {
        title: "1. Linéarité, $\\mathrm{Ker}(f)$ et $\\mathrm{Ran}(f)$",
        paragraphs: [
          String.raw`Pour vérifier que $f : E \to F$ est linéaire, on introduit $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, et on vérifie $f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$. Tout d'abord, $f(0_E) = 0_F$ (un bon test rapide pour montrer qu'une application n'est **pas** linéaire !).`,
          String.raw`Le noyau $\mathrm{Ker}(f) = \{x \in E,\; f(x) = 0_F\}$ est un SEV de $E$, et $f$ est **injective** ssi $\mathrm{Ker}(f) = \{0_E\}$. L'image $\mathrm{Ran}(f) = \{f(x),\; x \in E\}$ est un SEV de $F$, et $f$ est **surjective** ssi $\mathrm{Ran}(f) = F$.`
        ]
      },
      {
        title: "2. Matrice d'une application linéaire & représentation d'un endomorphisme",
        paragraphs: [
          String.raw`Soient $\mathcal{E} = (e_1, \dots, e_n)$ une base de $E$ et $\mathcal{F} = (f_1, \dots, f_p)$ une base de $F$. La matrice $A = [f]_{\mathcal{E}, \mathcal{F}} \in \mathcal{M}_{p,n}(\mathbb{K})$ a pour **$j$-ième colonne** les coordonnées de $f(e_j)$ dans $\mathcal{F}$ : $f(e_j) = \sum_{i=1}^p a_{ij} f_i$.`,
          String.raw`Pour tout vecteur $x \in E$ de coordonnées $X$ dans $\mathcal{E}$, les coordonnées de $f(x)$ dans $\mathcal{F}$ sont $AX$. La composée $g \circ f$ se traduit par le **produit matriciel** $[g \circ f]_{\mathcal{E},\mathcal{G}} = [g]_{\mathcal{F},\mathcal{G}} \cdot [f]_{\mathcal{E},\mathcal{F}}$.`
        ]
      },
      {
        title: "3. Projecteurs, symétries & matrices de rang 1 ($A = vv^\\top$)",
        paragraphs: [
          String.raw`Si $E = E_1 \oplus E_2$, tout $x \in E$ s'écrit de manière unique $x = x_1 + x_2$ ($x_1 \in E_1, x_2 \in E_2$). Le **projecteur** $p(x) = x_1$ sur $E_1$ parallèlement à $E_2$ vérifie $p^2 = p$, $\mathrm{Ran}(p) = E_1$ et $\mathrm{Ker}(p) = E_2$. La **symétrie** $s(x) = x_1 - x_2 = (2p - \mathrm{Id})(x)$ vérifie $s^2 = \mathrm{Id}$.`
        ],
        callout: {
          type: "ok",
          title: "Classique absolu des Partiels 2025 & 2026",
          body: String.raw`Toute matrice $A = vv^\top$ avec $v \in \mathbb{R}^n \setminus \{0\}$ vérifie $Au = (v \cdot u)v$, $\mathrm{Ran}(A) = \mathrm{Span}(v)$, $\mathrm{Ker}(A) = v^\perp$, $\det(A) = 0$ (si $n \ge 2$), et $A^2 = \|v\|^2 A$. Elle représente une **projection orthogonale** sur $\mathrm{Span}(v)$ ssi **$\|v\|^2 = 1$** !`
        }
      }
    ],
    diagram: {
      title: String.raw`Action d'une application linéaire $f : E \to F$ ($\mathrm{Ker}(f)$ et $\mathrm{Ran}(f)$)`,
      caption: String.raw`Le théorème du rang relie les dimensions au départ : $\dim(\mathrm{Ker}(f)) + \dim(\mathrm{Ran}(f)) = \dim(E)$.`,
      svg: `<svg viewBox="0 0 640 185" role="img" aria-label="Noyau et image d'une application linéaire">
  <rect x="8" y="8" width="624" height="169" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <ellipse cx="148" cy="95" rx="95" ry="60" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
  <text x="148" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-text)">Départ E (dim n)</text>
  <ellipse cx="148" cy="112" rx="54" ry="26" fill="var(--err-bg)" stroke="var(--err)" stroke-dasharray="4,3"/>
  <text x="148" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--err-text)">Ker(f)</text>
  <text x="148" y="68" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">x ∈ E</text>

  <ellipse cx="492" cy="95" rx="95" ry="60" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/>
  <text x="492" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">Arrivée F (dim p)</text>
  <ellipse cx="492" cy="84" rx="58" ry="30" fill="var(--ok-bg)" stroke="var(--ok)" stroke-dasharray="4,3"/>
  <text x="492" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok-text)">Ran(f)</text>
  <text x="492" y="96" text-anchor="middle" font-size="10" fill="var(--text-muted)">dim = rank(f)</text>
  <circle cx="492" cy="134" r="4" fill="var(--err)"/>
  <text x="510" y="138" font-size="11" font-weight="700" fill="var(--err-text)">0_F</text>

  <defs>
    <marker id="ar-f1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--accent)"/></marker>
    <marker id="ar-f2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--err)"/></marker>
  </defs>
  <path d="M 218 68 Q 320 38 430 72" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#ar-f1)"/>
  <text x="320" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-text)">f(x) ∈ Ran(f)</text>
  <path d="M 202 116 Q 340 156 484 134" fill="none" stroke="var(--err)" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#ar-f2)"/>
  <text x="322" y="160" text-anchor="middle" font-size="11" fill="var(--text-muted)">dim Ker(f) + rank(f) = dim E</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[6] = {
    intro: String.raw`Ce chapitre regroupe le cœur conceptuel de l'algèbre linéaire (**Ch. 3 du poly** + début du **Ch. 6 Moodle**) : bases, dimension, théorème de la base incomplète, Grassmann, changement de base ($P^{-1}AP$) et le **théorème du rang** illustré par **Eckart-Young (SVD)**.`,
    sections: [
      {
        title: "1. Familles libres, génératrices, bases & théorème de la base incomplète",
        paragraphs: [
          String.raw`Une famille $(u_1,\dots,u_k)$ est **libre** si $\sum_{j=1}^k \alpha_j u_j = 0 \implies \alpha_1 = \dots = \alpha_k = 0$. Elle est **génératrice** de $E$ si $\mathrm{Span}(u_1,\dots,u_k) = E$. C'est une **base** ssi elle est libre ET génératrice (décomposition unique de tout vecteur $x \in E$).`,
          String.raw`En dimension $n$ : toute famille de plus de $n$ vecteurs est **liée** ; toute famille libre de $n$ vecteurs est une base ; toute famille génératrice de $n$ vecteurs est une base. Par le **théorème de la base incomplète**, toute famille libre de $k < n$ vecteurs se complète en une base de $E$.`
        ]
      },
      {
        title: "2. Changement de base : matrice de passage $P_{\\mathcal{E}, \\mathcal{E}'}$",
        paragraphs: [
          String.raw`Soient $\mathcal{E} = (e_1,\dots,e_n)$ (ancienne base) et $\mathcal{E}' = (e'_1,\dots,e'_n)$ (nouvelle base). La matrice de passage $P = P_{\mathcal{E}, \mathcal{E}'}$ range en **colonnes** les coordonnées des nouveaux vecteurs $e'_j$ dans $\mathcal{E}$. Son inverse est $P^{-1} = P_{\mathcal{E}', \mathcal{E}}$.`,
          String.raw`Si un vecteur $x$ a pour coordonnées $X$ dans $\mathcal{E}$ et $X'$ dans $\mathcal{E}'$, alors **$X = PX'$** (attention au sens !). Pour un endomorphisme $f \in \mathcal{L}(E)$ de matrice $A = [f]_{\mathcal{E}}$, sa matrice dans $\mathcal{E}'$ est **$A' = P^{-1}AP$** (*matrices semblables*). Pour $f \in \mathcal{L}(E, F)$, avec $P$ sur $E$ et $Q$ sur $F$, on a **$A' = Q^{-1}AP$** (*matrices équivalentes*).`
        ]
      },
      {
        title: "3. Théorème du rang, forme normale $J_r$ & Eckart-Young (SVD)",
        paragraphs: [
          String.raw`Pour $f \in \mathcal{L}(E, F)$ ($\dim E, \dim F < \infty$), **$\dim(\mathrm{Ker}(f)) + \mathrm{rank}(f) = \dim(E)$**. En choisissant bien les bases de départ et d'arrivée, toute matrice de rang $r$ est équivalente à $J_r = \begin{pmatrix} \mathbb{I}_r & 0 \\ 0 & 0 \end{pmatrix}$.`,
          String.raw`Le **théorème d'Eckart-Young (décomposition en valeurs singulières, SVD)** précise qu'on peut même choisir ces bases **orthonormées** : $A = U\Sigma V^\top$ avec $U \in O_n(\mathbb{R})$, $V \in O_m(\mathbb{R})$ et $\sigma_1 \ge \dots \ge \sigma_r > 0$ (racines carrées des valeurs propres non nulles de $A^\top A$). Applications vues en cours : moindres carrés, compression d'images (rang $k$) et recommandation (Netflix).`
        ]
      }
    ],
    diagram: {
      title: String.raw`Diagramme commutatif du changement de base ($[f]_{\mathcal{E}'} = P^{-1}[f]_{\mathcal{E}}P$)`,
      caption: String.raw`Pour passer de $X'$ à $AX'$, on va en $\mathcal{E}$ par $P$, on applique $A$, puis on revient en $\mathcal{E}'$ par $P^{-1}$.`,
      svg: `<svg viewBox="0 0 640 175" role="img" aria-label="Diagramme commutatif changement de base">
  <rect x="8" y="8" width="624" height="159" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <defs>
    <marker id="ar-cb" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--accent)"/></marker>
    <marker id="ar-cb2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--ok)"/></marker>
  </defs>
  <!-- Boîtes -->
  <rect x="75" y="28" width="150" height="40" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="150" y="53" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-text)">(E, ancienne base ℰ)</text>
  <rect x="415" y="28" width="150" height="40" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="490" y="53" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-text)">(E, ancienne base ℰ)</text>

  <rect x="75" y="108" width="150" height="40" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="150" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">(E, nouvelle base ℰ')</text>
  <rect x="415" y="108" width="150" height="40" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="490" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok-text)">(E, nouvelle base ℰ')</text>

  <!-- Flèches -->
  <line x1="227" y1="48" x2="410" y2="48" stroke="var(--accent)" stroke-width="2" marker-end="url(#ar-cb)"/>
  <text x="320" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-text)">A = [f]_ℰ</text>

  <line x1="227" y1="128" x2="410" y2="128" stroke="var(--ok)" stroke-width="2" marker-end="url(#ar-cb2)"/>
  <text x="320" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok-text)">A' = [f]_ℰ' = P⁻¹ A P</text>

  <line x1="150" y1="106" x2="150" y2="73" stroke="var(--warn)" stroke-width="2" marker-end="url(#ar-cb)"/>
  <text x="115" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn-text)">P (X=PX')</text>

  <line x1="490" y1="70" x2="490" y2="103" stroke="var(--warn)" stroke-width="2" marker-end="url(#ar-cb)"/>
  <text x="530" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn-text)">P⁻¹</text>
</svg>`
    }
  };

  S.CHAPTER_DEEP[7] = {
    intro: String.raw`La réduction (diagonalisation, puissances $A^n$, exponentielle $e^{tA}$, Cayley-Hamilton, trigonalisation, Dunford et Jordan) est le **point d'orgue de SPUM101** — elle pèse presque la moitié de l'examen final de janvier 2026.`,
    sections: [
      {
        title: "1. Valeurs propres, vecteurs propres & polynôme caractéristique",
        paragraphs: [
          String.raw`Soit $A \in \mathcal{M}_n(\mathbb{K})$. Un scalaire $\lambda \in \mathbb{K}$ est **valeur propre** de $A$ s'il existe un vecteur **non nul** $v \in \mathbb{K}^n$ tel que $Av = \lambda v$ (c.-à-d. $\mathrm{Ker}(A - \lambda \mathbb{I}) \neq \{0\}$). Le sous-espace propre associé est $E_\lambda = \mathrm{Ker}(A - \lambda \mathbb{I})$.`,
          String.raw`Selon la **convention de Thierry Goudon**, le polynôme caractéristique est **$\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$**. Il est de degré $n$, de terme dominant $(-1)^n \lambda^n$, de terme en $\lambda^{n-1}$ égal à $-(-1)^n \mathrm{Tr}(A)\lambda^{n-1}$ et de terme constant $\det(A)$. *(Remarque : certains corrigés non officiels comme ` + "`ExamCorr.pdf`" + String.raw` écrivent $\det(\lambda \mathbb{I} - A)$, qui a les mêmes racines.)*`
        ]
      },
      {
        title: "2. Multiplicités, critères de diagonalisation & théorème spectral",
        paragraphs: [
          String.raw`Soient $\lambda_1, \dots, \lambda_k$ les racines distinctes de $\chi_A$, de multiplicités algébriques $\alpha_j$ ($\sum \alpha_j = n$ si scindé) et de multiplicités géométriques $n_j = \dim(E_{\lambda_j})$. On a toujours **$1 \le n_j \le \alpha_j$**, et les espaces propres associés à des valeurs propres distinctes sont en somme directe.`,
          String.raw`$A$ est **diagonalisable** sur $\mathbb{K}$ ssi $\chi_A$ est scindé sur $\mathbb{K}$ et $n_j = \alpha_j$ pour tout $j$ (équivalent à $\sum n_j = n$, ou à l'existence d'une base de vecteurs propres). En particulier : (1) si $A$ a $n$ valeurs propres distinctes, elle est diagonalisable ; (2) **Théorème spectral** : si $A \in \mathcal{M}_n(\mathbb{R})$ est **symétrique réelle** (ou hermitienne dans $\mathcal{M}_n(\mathbb{C})$), elle est diagonalisable en **base orthonormée** ($A = PDP^\top$, $P^\top P = \mathbb{I}$) et ses valeurs propres sont réelles.`
        ],
        callout: {
          type: "err",
          title: "Erratum officiel Cours 8 p. 168 (Th. Goudon, 27/11/2026)",
          body: String.raw`Dans l'exercice de la matrice bordée symétrique ($A^\top = A$ avec $a_1, \dots, a_n$), il faut lire **$a_1, \dots, a_n \in \mathbb{R}$** et non $\mathbb{C}$ ! En effet, sur $\mathbb{C}$, $A^\top = A$ n'est pas hermitienne ($A^\star \neq A$) et on peut avoir $\sum_{j=1}^{n-1} a_j^2 = 0$ avec des $a_j$ non nuls (ex. $a_1=1, a_2=i, a_3=0$), rendant la matrice non diagonalisable.`
        }
      },
      {
        title: "3. Cayley-Hamilton, $A^n$, $e^{tA}$, Trigonalisation, Dunford & Jordan",
        paragraphs: [
          String.raw`**Cayley-Hamilton :** $\chi_A(A) = 0$. Si $A$ est inversible, cela exprime $A^{-1}$ comme polynôme en $A$ de degré $\le n-1$.`,
          String.raw`**Si $A = PDP^{-1}$ est diagonalisable :** $A^k = P\,\mathrm{diag}(\lambda_1^k, \dots, \lambda_n^k)\,P^{-1}$ (suites récurrentes $X_{k+1} = AX_k$) et $e^{tA} = \sum_{k=0}^\infty \frac{(tA)^k}{k!} = P\,\mathrm{diag}(e^{t\lambda_1}, \dots, e^{t\lambda_n})\,P^{-1}$ (système $X'(t) = AX(t) \implies X(t) = e^{tA}X_0$).`,
          String.raw`**Si $A$ n'est pas diagonalisable :** sur $\mathbb{C}$, $A$ est **trigonalisable** et admet une **décomposition de Dunford** $A = D + N$ ($D$ diagonalisable, $N$ nilpotente, **$DN = ND$** indispensable pour $(D+N)^k$ et $e^{t(D+N)} = e^{tD}e^{tN}$), ainsi qu'une réduction de **Jordan** par blocs via les chaînes $(A - \lambda \mathbb{I})w_1 = v$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Sens géométrique d'un vecteur propre : $Av = \lambda v$ (direction conservée)`,
      caption: String.raw`Un vecteur quelconque $x$ change de direction sous $A$ ; un vecteur propre $v \neq 0$ reste sur sa droite propre, simplement dilaté par $\lambda$.`,
      svg: `<svg viewBox="0 0 640 175" role="img" aria-label="Vecteur propre vs vecteur quelconque">
  <rect x="8" y="8" width="624" height="159" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <defs>
    <marker id="ar-vp1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--ok)"/></marker>
    <marker id="ar-vp2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--accent)"/></marker>
    <marker id="ar-vp3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--err)"/></marker>
  </defs>
  <!-- Gauche : vecteur propre -->
  <g transform="translate(20,0)">
    <line x1="28" y1="138" x2="265" y2="138" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="56" y1="22" x2="56" y2="152" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="36" y1="146" x2="255" y2="34" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.6"/>
    <line x1="56" y1="136" x2="218" y2="53" stroke="var(--ok)" stroke-width="2.2" marker-end="url(#ar-vp1)"/>
    <line x1="56" y1="136" x2="132" y2="97" stroke="var(--accent)" stroke-width="3" marker-end="url(#ar-vp2)"/>
    <text x="128" y="88" font-size="12" font-weight="700" fill="var(--accent-text)">v ≠ 0</text>
    <text x="206" y="47" font-size="12" font-weight="700" fill="var(--ok-text)">Av = λv (λ=2)</text>
    <text x="150" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok-text)">Droite propre E_λ conservée</text>
  </g>
  <!-- Droite : vecteur non propre -->
  <g transform="translate(335,0)">
    <line x1="28" y1="138" x2="265" y2="138" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="56" y1="22" x2="56" y2="152" stroke="var(--border-strong)" stroke-width="1"/>
    <line x1="56" y1="136" x2="165" y2="108" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#ar-vp2)"/>
    <line x1="56" y1="136" x2="122" y2="42" stroke="var(--err)" stroke-width="2.4" marker-end="url(#ar-vp3)"/>
    <text x="172" y="112" font-size="12" font-weight="700" fill="var(--accent-text)">x</text>
    <text x="130" y="45" font-size="12" font-weight="700" fill="var(--err-text)">Ax (tourné !)</text>
    <path d="M 114 121 A 60 60 0 0 0 90 88" fill="none" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="3,2"/>
    <text x="150" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">Vecteur quelconque : non colinéaire</text>
  </g>
</svg>`
    }
  };

  S.CHAPTER_DEEP[8] = {
    intro: String.raw`La géométrie euclidienne figure au §6 du ` + "`Syllabus_SPUM101_Moodle.pdf`" + String.raw`, en p. 22 de ` + "`Resume_Du_Cours_Complet_Moodle.pdf`" + String.raw`, dans ` + "`Poly_Notes_De_Cours_Complet_Moodle.pdf`" + String.raw` (S248–S295) et dans ` + "`TD 8 GeometrieEuclidienne.pdf`" + String.raw`. Elle tombe régulièrement sous forme de **Gram-Schmidt**, d'équations de $F^\perp$, de **projection orthogonale** ou de **forme quadratique**.`,
    sections: [
      {
        title: "1. Produit scalaire, formes bilinéaires symétriques & formes quadratiques",
        paragraphs: [
          String.raw`Sur un $\mathbb{R}$-espace vectoriel $E$, une **forme bilinéaire symétrique (FBS)** $F : E \times E \to \mathbb{R}$ vérifie $F(x,y) = F(y,x)$ et est linéaire en $x$ (donc en $y$). Elle définit un **produit scalaire** si elle est **définie positive** : $\forall x \in E \setminus \{0\},\; F(x,x) > 0$. On associe la norme $\|x\| = \sqrt{F(x,x)}$.`,
          String.raw`La **forme quadratique** associée est $q(x) = F(x,x)$ ; inversement, la formule de polarisation récupère $F$ : $F(x,y) = \frac{1}{2}(q(x+y) - q(x) - q(y))$. Dans une base $(e_1,\dots,e_n)$, $F(x,y) = x^\top A y$ où $A_{jk} = F(e_j, e_k)$ est symétrique. Sur $\mathbb{C}^n$, le produit scalaire usuel est hermitien : $(x|y) = \sum_{j=1}^n x_j \overline{y_j}$.`
        ]
      },
      {
        title: "2. Cauchy-Schwarz, Pythagore, orthogonal $G^\\perp$ & Gram-Schmidt",
        paragraphs: [
          String.raw`**Inégalité de Cauchy-Schwarz :** $|(x|y)| \le \|x\|\,\|y\|$, avec égalité ssi $x$ et $y$ sont colinéaires (prouvée via le discriminant $\le 0$ du trinôme $t \mapsto \|x + ty\|^2 \ge 0$). Elle entraîne l'inégalité triangulaire $\|x+y\| \le \|x\| + \|y\|$.`,
          String.raw`**Théorème de Pythagore :** si $(x|y) = 0$, alors $\|x+y\|^2 = \|x\|^2 + \|y\|^2$. Pour tout SEV $G$, son orthogonal $G^\perp = \{y \in E : \forall x \in G,\; (x|y) = 0\}$ vérifie $G \oplus G^\perp = E$. Toute famille libre $(u_1,\dots,u_k)$ s'orthonormalise via **Gram-Schmidt** : $q_1 = \frac{u_1}{\|u_1\|}$, $\tilde{q}_{k+1} = u_{k+1} - \sum_{j=1}^k (u_{k+1}|q_j)q_j$, $q_{k+1} = \frac{\tilde{q}_{k+1}}{\|\tilde{q}_{k+1}\|}$, menant à $A = QR$.`
        ]
      },
      {
        title: "3. Projection orthogonale & matrices orthogonales",
        paragraphs: [
          String.raw`Si $(q_1,\dots,q_p)$ est une **BON** de $G$, la projection orthogonale de $x$ sur $G$ est $P_G(x) = \sum_{j=1}^p (x|q_j) q_j$ (matrice : $QQ^\top$ avec $Q = (q_1 \mid \dots \mid q_p)$). C'est l'unique vecteur de $G$ qui **minimise** la distance $\|x - y\|$ pour $y \in G$.`,
          String.raw`Une matrice réelle carrée $Q$ est **orthogonale** ($Q \in O_n(\mathbb{R})$) ssi $Q^\top Q = \mathbb{I}$ (i.e. $Q^{-1} = Q^\top$, colonnes forment une BON). Elle préserve les produits scalaires et les normes ($\|Qx\| = \|x\|$), et vérifie $\det(Q) = \pm 1$.`
        ]
      }
    ],
    diagram: {
      title: String.raw`Projection orthogonale $P_G(x)$ et décomposition $x = P_G(x) + x_{G^\perp}$`,
      caption: String.raw`Le vecteur erreur $x - P_G(x)$ est orthogonal à $G$ : par Pythagore, $\|x\|^2 = \|P_G(x)\|^2 + \|x - P_G(x)\|^2$.`,
      svg: `<svg viewBox="0 0 640 190" role="img" aria-label="Projection orthogonale et théorème de Pythagore">
  <rect x="8" y="8" width="624" height="174" rx="10" fill="var(--surface-2)" stroke="var(--border-strong)"/>
  <defs>
    <marker id="ar-pg1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--accent)"/></marker>
    <marker id="ar-pg2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--ok)"/></marker>
    <marker id="ar-pg3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="var(--warn)"/></marker>
  </defs>
  <!-- Plan G -->
  <polygon points="80,148 200,104 490,104 370,148" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="415" y="138" font-size="12" font-weight="700" fill="var(--ok-text)">SEV G = Span(q₁, …, q_p)</text>
  <!-- Origine -->
  <circle cx="195" cy="130" r="4" fill="var(--text)"/>
  <text x="176" y="142" font-size="11.5" font-weight="700" fill="var(--text)">0</text>
  <!-- Vecteur P_G(x) -->
  <line x1="195" y1="130" x2="352" y2="130" stroke="var(--ok)" stroke-width="2.8" marker-end="url(#ar-pg2)"/>
  <text x="274" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok-text)">P_G(x) = Σ (x|qⱼ)qⱼ</text>
  <!-- Vecteur x -->
  <line x1="195" y1="130" x2="352" y2="38" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#ar-pg1)"/>
  <text x="256" y="72" font-size="12.5" font-weight="700" fill="var(--accent-text)">x</text>
  <!-- Vecteur orthogonal x - P_G(x) -->
  <line x1="352" y1="130" x2="352" y2="42" stroke="var(--warn)" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#ar-pg3)"/>
  <text x="362" y="84" font-size="12" font-weight="700" fill="var(--warn-text)">x − P_G(x) ∈ G⊥</text>
  <!-- Angle droit -->
  <polyline points="338,130 338,116 352,116" fill="none" stroke="var(--warn)" stroke-width="1.6"/>
  <!-- Encadré Pythagore -->
  <text x="530" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Pythagore :</text>
  <text x="530" y="82" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">‖x‖² = ‖P_G(x)‖² + ‖x−P_G(x)‖²</text>
  <text x="530" y="102" text-anchor="middle" font-size="10.5" fill="var(--ok-text)">min_{y∈G} ‖x − y‖ = ‖x − P_G(x)‖</text>
</svg>`
    }
  };
})();
