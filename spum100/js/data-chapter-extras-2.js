/* ==========================================================================
   SPUM100 — Méthodes, pièges détaillés et 12 exercices TD corrigés (Ch. 5–8)
   PRIORITÉ TERMINAL : extraits des vrais TD 5 à 8 — rédaction SPUM100 20/20
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});
  S.CHAPTER_EXTRAS = S.CHAPTER_EXTRAS || {};

  /* ==================== CHAPITRE 5 ==================== */
  S.CHAPTER_EXTRAS[5] = {
    methods: [
      {
        title: "Calculer une limite via un nombre dérivé",
        body: String.raw`Repère une forme $\frac{\varphi(x) - \varphi(x_0)}{x - x_0}$ (ex. $\frac{\sin(x\ln(1+x)) - 0}{x - 0}$), vérifie que $\varphi$ est dérivable en $x_0$, puis conclus que la limite vaut $\varphi'(x_0)$.`
      },
      {
        title: "Appliquer Rolle pour trouver une racine de $f'$",
        body: String.raw`Cherche deux points $a < b$ où $f(a) = f(b)$, vérifie continuité sur $[a, b]$ et dérivabilité sur $]a, b[$, puis conclus à l'existence de $c \in ]a, b[$ tel que $f'(c) = 0$.`
      },
      {
        title: "Appliquer le TAF pour encadrer un accroissement",
        body: String.raw`Pose $f$ adaptée, vérifie continuité sur $[x, x+1]$ et dérivabilité sur $]x, x+1[$, écris $f(x+1) - f(x) = f'(c_x)$ avec $c_x \in ]x, x+1[$, puis encadre $c_x$ pour passer à la limite !`
      },
      {
        title: "Tester la dérivabilité en un point charnière",
        body: String.raw`Calcule séparément $\lim_{x \to x_0^-} \frac{f(x)-f(x_0)}{x-x_0}$ et $\lim_{x \to x_0^+} \frac{f(x)-f(x_0)}{x-x_0}$. Égales et finies $\implies$ dérivable.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Écrire $(x^2 \sin x)' = 2x \sin x + x^2 \cos x$.`,
        fix: String.raw`Notation **bannie** ! Écris « En posant $f(x) = x^2\sin x$, on a $f'(x) = 2x\sin x + x^2\cos x$ ».`
      },
      {
        trap: String.raw`Écrire que $\sqrt{x}$ est dérivable sur $[0, +\infty[$.`,
        fix: String.raw`$\sqrt{x}$ est continue sur $[0, +\infty[$, mais dérivable uniquement sur **$]0, +\infty[$** (taux $\frac{1}{\sqrt{x}} \to +\infty$ en $0^+$).`
      },
      {
        trap: String.raw`Écrire « $f$ est continue et dérivable sur $[a, b]$ » pour Rolle alors que $f$ n'est dérivable que sur $]a, b[$.`,
        fix: String.raw`Respecte exactement : **continue sur $[a, b]$** (fermé), **dérivable sur $]a, b[$** (ouvert).`
      },
      {
        trap: String.raw`Conclure « $f' = 0 \implies f$ constante » sur $\mathbb{R}^*$.`,
        fix: String.raw`Ce n'est vrai que **sur un intervalle** ! Sur $\mathbb{R}^*$, $g(x) = x/|x|$ a $g'(x) = 0$ mais vaut $-1$ sur $\mathbb{R}^*_-$ et $+1$ sur $\mathbb{R}^*_+$.`
      },
      {
        trap: String.raw`Croire que « $f$ strictement croissante $\implies f'(x) > 0$ partout ».`,
        fix: String.raw`Faux : $f(x) = x^3$ est strictement croissante sur $\mathbb{R}$, mais $f'(0) = 0$ ! Seul le sens direct $f' > 0 \implies$ strictement croissante est toujours vrai.`
      }
    ],
    exercises: [
      {
        id: "ch5-td5-ex2",
        title: "TD 5 — Ex. 2 : Limites via le nombre dérivé",
        difficulty: "Moyen",
        statement: String.raw`En utilisant la notion de nombre dérivé, déterminer :
1. $\displaystyle \lim_{x \to 0} \frac{\sin(x \ln(1+x))}{x}$
2. $\displaystyle \lim_{x \to 2} \frac{(\ln x)^2 - (\ln 2)^2}{x^2 - 4}$`,
        hint: String.raw`Pour (2), factorise $x^2 - 4 = (x - 2)(x + 2)$ et pose $\psi(x) = (\ln x)^2$.`,
        solution: String.raw`**1.** On pose $\varphi(x) = \sin(x \ln(1 + x))$ définie sur $]-1, +\infty[$. Par opérations et composition de fonctions usuelles dérivables, $\varphi$ est dérivable en $0$, avec $\varphi(0) = \sin(0) = 0$ et :
$$\varphi'(x) = \cos\bigl(x\ln(1+x)\bigr) \cdot \left(\ln(1+x) + \frac{x}{1+x}\right).$$
Ainsi $\varphi'(0) = \cos(0) \cdot (0 + 0) = 0$. Par définition du nombre dérivé en $0$ :
$$\lim_{x \to 0} \frac{\sin(x\ln(1+x))}{x} = \lim_{x \to 0} \frac{\varphi(x) - \varphi(0)}{x - 0} = \varphi'(0) = 0.$$

**2.** On pose $\psi(x) = (\ln x)^2$ définie et dérivable sur $]0, +\infty[$, de dérivée $\psi'(x) = \frac{2\ln x}{x}$. Pour tout $x \in ]0, +\infty[ \setminus \{2\}$ :
$$\frac{(\ln x)^2 - (\ln 2)^2}{x^2 - 4} = \frac{\psi(x) - \psi(2)}{x - 2} \cdot \frac{1}{x + 2}.$$
Quand $x \to 2$, le premier facteur tend vers $\psi'(2) = \ln(2)$ et le second vers $\frac{1}{4}$. Par produit, la limite vaut **$\dfrac{\ln(2)}{4}$**.`
      },
      {
        id: "ch5-td5-ex4",
        title: String.raw`TD 5 — Ex. 4 : Application du théorème de Rolle`,
        difficulty: "Facile",
        statement: String.raw`Soit $P : \mathbb{R} \to \mathbb{R}$ la fonction polynomiale définie par $P(x) = 3x^4 - 11x^3 + 12x^2 - 4x + 2$. Montrer que $P'$ s'annule au moins une fois sur $]0, 1[$.`,
        hint: String.raw`Calcule $P(0)$ et $P(1)$, puis vérifie les trois hypothèses du théorème de Rolle.`,
        solution: String.raw`Considérons la restriction de $P$ à l'intervalle $[0, 1]$ :
1. $P$ est polynomiale, donc **continue sur l'intervalle fermé** $[0, 1]$.
2. $P$ est polynomiale, donc **dérivable sur l'intervalle ouvert** $]0, 1[$.
3. $P(0) = 2$ et $P(1) = 3 - 11 + 12 - 4 + 2 = 2$, donc **$P(0) = P(1)$**.

D'après le théorème de Rolle, il existe un réel $c$ appartenant à $]0, 1[$ tel que $P'(c) = 0$ : la dérivée $P'$ s'annule donc au moins une fois sur $]0, 1[$.`
      },
      {
        id: "ch5-td5-ex6",
        title: "TD 5 — Ex. 6 : TAF et limite en $+\\infty$",
        difficulty: "Difficile",
        statement: String.raw`Soit $f : ]0, +\infty[ \to \mathbb{R}$ définie par $f(x) = \exp\!\left(\frac{1}{x}\right)$.
1. Montrer que pour tout $x > 0$, il existe $c_x \in ]x, x + 1[$ tel que $f(x) - f(x + 1) = \dfrac{1}{c_x^2}\exp\!\left(\dfrac{1}{c_x}\right)$.
2. En déduire $\displaystyle \lim_{x \to +\infty} x^2 \left(\exp\!\left(\frac{1}{x}\right) - \exp\!\left(\frac{1}{x+1}\right)\right)$.`,
        hint: String.raw`Applique le TAF sur $[x, x+1]$, puis encadre $\frac{x^2}{c_x^2}$ grâce à $x < c_x < x+1$ et fais tendre $x$ vers $+\infty$.`,
        solution: String.raw`**1.** Soit $x > 0$. La fonction $f$ est continue sur le fermé $[x, x + 1]$ et dérivable sur l'ouvert $]x, x + 1[$, avec pour tout $t > 0$, $f'(t) = -\frac{1}{t^2}\exp\!\left(\frac{1}{t}\right)$.
D'après le théorème des accroissements finis, il existe un réel $c_x \in ]x, x + 1[$ tel que :
$$f(x + 1) - f(x) = f'(c_x)\bigl((x + 1) - x\bigr) = -\frac{1}{c_x^2}\exp\!\left(\frac{1}{c_x}\right),$$
soit $f(x) - f(x + 1) = \dfrac{1}{c_x^2}\exp\!\left(\dfrac{1}{c_x}\right)$.

**2.** Pour tout $x > 0$, comme $x < c_x < x + 1$, on obtient :
$$\frac{x^2}{(x+1)^2} \exp\!\left(\frac{1}{x+1}\right) \le x^2\bigl(f(x) - f(x+1)\bigr) \le \frac{x^2}{x^2} \exp\!\left(\frac{1}{x}\right).$$
Lorsque $x \to +\infty$, $\frac{x^2}{(x+1)^2} \to 1$, $\exp(\frac{1}{x+1}) \to e^0 = 1$ et $\exp(\frac{1}{x}) \to 1$. D'après le théorème des gendarmes, la limite vaut **$1$**.`
      }
    ]
  };

  /* ==================== CHAPITRE 6 ==================== */
  S.CHAPTER_EXTRAS[6] = {
    methods: [
      {
        title: "Asymptote oblique d'une fraction rationnelle",
        body: String.raw`Soit calcule $a = \lim \frac{f(x)}{x}$ puis $b = \lim (f(x) - ax)$, soit mets sous la forme $f(x) = ax + b + \frac{r(x)}{Q(x)}$ avec $\frac{r}{Q} \to 0$ : la position relative est alors immédiate !`
      },
      {
        title: "Étudier le signe d'une dérivée compliquée",
        body: String.raw`Factorise d'abord les facteurs de signe constant ($e^u > 0$, $(x-a)^2 > 0$ sur $D_{f'}$). Il ne reste souvent qu'un trinôme ($\Delta$) ou une fonction affine.`
      },
      {
        title: "Démontrer une inégalité par étude de fonction",
        body: String.raw`Fais passer tout du même côté ($g(x) = x - \ln(1+x)$), étudie le signe de $g'$, repère l'extremum global et vérifie son signe.`
      },
      {
        title: "Réussir le tracé du graphe (0,5 à 1 pt)",
        body: String.raw`Repère orthonormé gradué, asymptotes en **pointillés nommées**, double-flèche ou **tangente horizontale** aux extrema, 2–3 points remarquables (intersections axes, extremum).`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Oublier la double barre dans le tableau de variations aux valeurs interdites.`,
        fix: String.raw`Place systématiquement une double barre verticale et précise les limites à gauche et à droite.`
      },
      {
        trap: String.raw`Conclure à une asymptote oblique dès que $\lim_{x \to +\infty} \frac{f(x)}{x} = a \in \mathbb{R}$.`,
        fix: String.raw`Il faut **aussi** prouver que $b = \lim_{x \to +\infty} (f(x) - ax)$ existe et est **finie** (contre-exemple : $x + \sqrt{x}$ a $a = 1$ mais $b = +\infty$ !).`
      },
      {
        trap: String.raw`Écrire que le graphe d'une fonction ne peut jamais couper son asymptote.`,
        fix: String.raw`Faux ! Il ne coupe jamais une asymptote **verticale** (valeur interdite), mais il peut traverser une asymptote horizontale ou oblique (ex. $\frac{\sin x}{x^2+1}$).`
      },
      {
        trap: String.raw`Perdre du temps à calculer $f''$ (convexité) alors que ce n'est pas demandé.`,
        fix: String.raw`La convexité / les points d'inflexion ne sont **pas au programme** du cours SPUM100.`
      },
      {
        trap: String.raw`Oublier de vérifier que la limite de $f$ en $+\infty$ est bien finie avant de conclure à $y = b$.`,
        fix: String.raw`Énonce explicitement : « Comme $\lim_{x \to +\infty} f(x) = b$, la droite $y = b$ est asymptote horizontale en $+\infty$. »`
      }
    ],
    exercises: [
      {
        id: "ch6-td6-ex1",
        title: String.raw`TD 6 — Ex. 1.2 : Étude complète de $\frac{x^2 + x - 2}{x - 3}$`,
        difficulty: "Moyen",
        statement: String.raw`Étudier la fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $f(x) = \dfrac{x^2 + x - 2}{x - 3}$ (domaine, dérivée, variations, limites, asymptotes et position relative).`,
        hint: String.raw`Vérifie que $f(x) = x + 4 + \frac{10}{x - 3}$ : cela rend l'asymptote oblique et la position relative triviales !`,
        solution: String.raw`**1. Domaine :** $D_f = \mathbb{R} \setminus \{3\}$ (non symétrique : ni paire ni impaire, et non périodique).

**2. Dérivabilité et dérivée :** $f$ est rationnelle donc dérivable sur $D_f = ]-\infty, 3[ \cup ]3, +\infty[$.
On peut écrire pour tout $x \neq 3$ : $f(x) = x + 4 + \dfrac{10}{x - 3}$.
Ainsi :
$$f'(x) = 1 - \frac{10}{(x - 3)^2} = \frac{(x - 3)^2 - 10}{(x - 3)^2} = \frac{(x - 3 - \sqrt{10})(x - 3 + \sqrt{10})}{(x - 3)^2}.$$
(On vérifie les racines : $x_1 = 3 - \sqrt{10} < 3$ et $x_2 = 3 + \sqrt{10} > 3$.)

**3. Variations et limites :**
- $f'(x) > 0$ sur $]-\infty, 3 - \sqrt{10}[$ et $]3 + \sqrt{10}, +\infty[$ ($f$ strictement croissante).
- $f'(x) < 0$ sur $]3 - \sqrt{10}, 3[$ et $]3, 3 + \sqrt{10}[$ ($f$ strictement décroissante).
- Limites : $\lim_{x \to -\infty} f(x) = -\infty$, $\lim_{x \to +\infty} f(x) = +\infty$, $\lim_{x \to 3^-} f(x) = -\infty$ et $\lim_{x \to 3^+} f(x) = +\infty$.
- Extrema locaux : $f(3 - \sqrt{10}) = 7 - 2\sqrt{10}$ (maximum local) et $f(3 + \sqrt{10}) = 7 + 2\sqrt{10}$ (minimum local).

**4. Asymptotes & position relative :**
- Asymptote verticale : **$x = 3$**.
- Comme $f(x) - (x + 4) = \frac{10}{x - 3} \to 0$ en $\pm\infty$, la droite **$y = x + 4$** est asymptote oblique en $+\infty$ et en $-\infty$.
- Pour $x > 3$, $\frac{10}{x-3} > 0$ (courbe **au-dessus** de l'asymptote) ; pour $x < 3$, $\frac{10}{x-3} < 0$ (courbe **en dessous**).`
      },
      {
        id: "ch6-td6-ex2",
        title: String.raw`TD 6 — Ex. 2 : Inégalité $\ln(1 + x) \le x$`,
        difficulty: "Facile",
        statement: String.raw`À l'aide d'une étude de fonction, montrer que pour tout réel $x > -1$, on a $\ln(1 + x) \le x$.`,
        hint: String.raw`Pose $g(x) = x - \ln(1 + x)$ sur $]-1, +\infty[$ et étudie son signe de dérivée.`,
        solution: String.raw`On pose $g(x) = x - \ln(1 + x)$ pour tout réel $x$ de $]-1, +\infty[$.
La fonction $g$ est dérivable sur $]-1, +\infty[$ par somme et composition, et pour tout $x > -1$ :
$$g'(x) = 1 - \frac{1}{1 + x} = \frac{x}{1 + x}.$$
Comme $1 + x > 0$ sur $]-1, +\infty[$, $g'(x)$ est du signe de $x$ :
- sur $]-1, 0[$, $g'(x) < 0$, donc $g$ est strictement décroissante sur $]-1, 0]$ ;
- en $0$, $g'(0) = 0$ ;
- sur $]0, +\infty[$, $g'(x) > 0$, donc $g$ est strictement croissante sur $[0, +\infty[$.
Ainsi, $g$ admet un minimum global sur $]-1, +\infty[$ atteint en $x = 0$, égal à $g(0) = 0 - \ln(1) = 0$.
Par conséquent, pour tout réel $x > -1$, $g(x) \ge 0$, c'est-à-dire **$\ln(1 + x) \le x$**.`
      },
      {
        id: "ch6-td6-ex3",
        title: String.raw`TD 6 — Ex. 3 : Modélisation $P(t) = 1000 e^{t - t^2/10}$`,
        difficulty: "Moyen",
        statement: String.raw`Pour $t \in [0, +\infty[$, on considère $P(t) = 1000 e^{t - \frac{t^2}{10}}$.
1. Calculer $P(0)$ et $\lim_{t \to +\infty} P(t)$.
2. Étudier les variations de $P$ et préciser son maximum.
3. Déterminer $\tau > 0$ tel que $P(\tau) = P(0)$, et $T > 0$ à partir duquel $P(t) < 1$.`,
        hint: String.raw`$P(t) < 1 \iff t - \frac{t^2}{10} < -\ln(1000)$. Résous le trinôme $t^2 - 10t - 10\ln(1000) > 0$.`,
        solution: String.raw`**1.** $P(0) = 1000 e^0 = 1000$. Pour $t > 0$, $t - \frac{t^2}{10} = t^2\left(\frac{1}{t} - \frac{1}{10}\right) \to -\infty$ quand $t \to +\infty$, donc par composition $\lim_{t \to +\infty} P(t) = 0$.

**2.** $P$ est dérivable sur $\mathbb{R}^+$ avec $P'(t) = 1000\left(1 - \frac{t}{5}\right) e^{t - \frac{t^2}{10}}$. Comme $1000 e^{t - t^2/10} > 0$, $P'(t)$ est du signe de $5 - t$ :
- $P$ est strictement croissante sur $[0, 5]$ puis strictement décroissante sur $[5, +\infty[$.
- Elle admet un **maximum global** atteint en $t = 5$, égal à $P(5) = 1000 e^{2,5}$.

**3.** $P(\tau) = 1000 \iff e^{\tau - \tau^2/10} = 1 \iff \tau\left(1 - \frac{\tau}{10}\right) = 0$. Comme $\tau > 0$, on obtient **$\tau = 10$**.
Ensuite, $P(t) < 1 \iff e^{t - t^2/10} < 10^{-3} \iff t^2 - 10t - 10\ln(1000) > 0$.
Discriminant : $\Delta = 100 + 40\ln(1000) > 0$. L'unique racine positive est **$T = 5 + \sqrt{25 + 10\ln(1000)}$**. Donc $P(t) < 1$ pour tout $t > T$.`
      }
    ]
  };

  /* ==================== CHAPITRE 7 ==================== */
  S.CHAPTER_EXTRAS[7] = {
    methods: [
      {
        title: "Prouver une bijection de deux manières",
        body: String.raw`(1) **Théorème de la bijection** : continue + strictement monotone + image $f(I)$. (2) **Résolution directe** : pour tout $y \in B$, montrer que $y = f(x)$ a une unique solution $x = g(y) \in A$.`
      },
      {
        title: String.raw`Simplifier $\arccos(\cos x)$ ou $\arcsin(\sin x)$`,
        body: String.raw`Ramène toujours l'angle à l'intervalle principal ($[0, \pi]$ pour $\arccos$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$ pour $\arcsin$) grâce à la parité et à la $2\pi$-périodicité avant d'appliquer la simplification !`
      },
      {
        title: "Calculer $(f^{-1})'(x)$ sans erreur",
        body: String.raw`Vérifie que $f'(t) \neq 0$ sur l'intervalle ouvert $I$ correspondant à $x \in f(I)$. Si $f^{-1}$ est exprimée avec $\arccos/\arcsin$, vérifie que son argument reste strictement dans $]-1, 1[$.`
      },
      {
        title: "Utiliser le signe positif de $\\sin(\\arccos u)$",
        body: String.raw`Pour tout $u \in [-1, 1]$, $\arccos(u) \in [0, \pi]$ donc $\sin(\arccos u) \ge 0$, d'où $\sin(\arccos u) = \sqrt{1 - u^2}$. De même $\cos(\arcsin u) = \sqrt{1 - u^2}$.`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Écrire $\arcsin(\sin x) = x$ pour tout réel $x$.`,
        fix: String.raw`C'est vrai **uniquement pour $x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$** ! Ex. $\arcsin(\sin \pi) = \arcsin(0) = 0 \neq \pi$.`
      },
      {
        trap: String.raw`Écrire que $\arccos$ et $\arcsin$ sont dérivables sur $[-1, 1]$.`,
        fix: String.raw`Non ! Elles sont continues sur $[-1, 1]$, mais dérivables uniquement sur **$]-1, 1[$**.`
      },
      {
        trap: String.raw`Oublier le signe moins dans $\arccos'(x)$.`,
        fix: String.raw`$\arccos$ est strictement **décroissante**, donc $\arccos'(x) = \dfrac{-1}{\sqrt{1 - x^2}}$ (négative).`
      },
      {
        trap: String.raw`Croire que $\arccos(-x) = -\arccos(x)$.`,
        fix: String.raw`$\arccos$ n'est ni paire ni impaire (valeurs dans $[0, \pi]$) : la bonne formule est **$\arccos(-x) = \pi - \arccos(x)$**.`
      },
      {
        trap: String.raw`Confondre $f^{-1}$ (réciproque) et $\frac{1}{f}$ (inverse).`,
        fix: String.raw`Ex. $\arctan(x)$ n'est **pas** $\frac{1}{\tan x} = \cot(x)$ !`
      }
    ],
    exercises: [
      {
        id: "ch7-td7-ex2",
        title: String.raw`TD 7 — Ex. 2 : Bijection de l'homographie $\frac{x + 2}{2x + 3}$`,
        difficulty: "Facile",
        statement: String.raw`Soit $f$ la fonction définie par $f(x) = \dfrac{x + 2}{2x + 3}$.
1. Déterminer $\mathcal{D}_f$.
2. Montrer que $f$ réalise une bijection de $\mathcal{D}_f$ sur un ensemble $B$ à déterminer, en résolvant directement $y = f(x)$, et donner $f^{-1}(y)$.`,
        hint: String.raw`Isole $x$ dans $y(2x + 3) = x + 2$ : la condition d'annulation du dénominateur te donne la valeur interdite de $B$ !`,
        solution: String.raw`**1. Domaine :** $2x + 3 \neq 0 \iff x \neq -\frac{3}{2}$, donc $\mathcal{D}_f = \mathbb{R} \setminus \{-\frac{3}{2}\}$.

**2. Résolution directe :**
Soit $y$ un réel et soit $x \in \mathcal{D}_f$. On a :
$$y = \frac{x + 2}{2x + 3} \iff y(2x + 3) = x + 2 \iff x(2y - 1) = 2 - 3y.$$
- Si $y = \frac{1}{2}$, l'équation devient $0 = \frac{1}{2}$, impossible : $\frac{1}{2}$ n'a aucun antécédent.
- Si $y \neq \frac{1}{2}$, l'équation a une unique solution $x = \dfrac{2 - 3y}{2y - 1}$. Vérifions qu'elle appartient bien à $\mathcal{D}_f$ :
  $$\frac{2 - 3y}{2y - 1} = -\frac{3}{2} \iff 4 - 6y = -6y + 3 \iff 4 = 3, \quad \text{absurde !}$$
Ainsi, tout $y \in B = \mathbb{R} \setminus \{\frac{1}{2}\}$ admet exactement un antécédent dans $\mathcal{D}_f$ : $f$ réalise une bijection de $\mathbb{R} \setminus \{-\frac{3}{2}\}$ sur $\mathbb{R} \setminus \{\frac{1}{2}\}$, et pour tout $y \in \mathbb{R} \setminus \{\frac{1}{2}\}$, $f^{-1}(y) = \dfrac{2 - 3y}{2y - 1}$.`
      },
      {
        id: "ch7-td7-ex3",
        title: String.raw`TD 7 — Ex. 3 : Expression de $\arccos(\cos x)$ sur $[-\pi, 3\pi]$`,
        difficulty: "Moyen",
        statement: String.raw`Pour tout réel $x$ appartenant à $[-\pi, 3\pi]$, exprimer simplement $\arccos(\cos x)$ sans utiliser $\arccos$ ni $\cos$.`,
        hint: String.raw`Découpe $[-\pi, 3\pi]$ en 4 intervalles de longueur $\pi$ : $[-\pi, 0]$, $[0, \pi]$, $[\pi, 2\pi]$ et $[2\pi, 3\pi]$.`,
        solution: String.raw`Par définition, $\arccos(\cos x)$ est l'unique réel $y \in [0, \pi]$ tel que $\cos(y) = \cos(x)$.
- **Si $x \in [-\pi, 0]$ :** $-x \in [0, \pi]$ et $\cos(-x) = \cos(x)$, donc $\arccos(\cos x) = -x$.
- **Si $x \in [0, \pi]$ :** directement $\arccos(\cos x) = x$.
- **Si $x \in [\pi, 2\pi]$ :** $2\pi - x \in [0, \pi]$ et $\cos(2\pi - x) = \cos(-x) = \cos(x)$, donc $\arccos(\cos x) = 2\pi - x$.
- **Si $x \in [2\pi, 3\pi]$ :** $x - 2\pi \in [0, \pi]$ et $\cos(x - 2\pi) = \cos(x)$, donc $\arccos(\cos x) = x - 2\pi$.

*(Astuce graphique : la fonction $x \mapsto \arccos(\cos x)$ est une « dent de scie » continue entre $0$ et $\pi$, paire et $2\pi$-périodique !)*`
      },
      {
        id: "ch7-td7-ex4",
        title: String.raw`TD 7 — Ex. 4 : Bijection réciproque de $\sinh(x) = \frac{e^x - e^{-x}}{2}$`,
        difficulty: "Moyen",
        statement: String.raw`On considère $\sinh : \mathbb{R} \to \mathbb{R}$ définie par $\sinh(x) = \dfrac{e^x - e^{-x}}{2}$.
1. Montrer que $\sinh$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.
2. Exprimer $(\sinh)^{-1}(y)$ avec $\ln$ et calculer la dérivée de $(\sinh)^{-1}$ sur $\mathbb{R}$ par deux méthodes.`,
        hint: String.raw`Pour isoler $x$ dans $\frac{e^x - e^{-x}}{2} = y$, multiplie par $2e^x$ et pose $X = e^x > 0$ (équation du second degré).`,
        solution: String.raw`**1. Bijectivité :** $\sinh$ est continue et dérivable sur $\mathbb{R}$, de dérivée $\sinh'(x) = \frac{e^x + e^{-x}}{2} = \cosh(x) > 0$ pour tout réel $x$. Elle est donc strictement croissante sur $\mathbb{R}$.
De plus, $\lim_{x \to -\infty} \sinh(x) = -\infty$ et $\lim_{x \to +\infty} \sinh(x) = +\infty$. D'après le théorème de la bijection, $\sinh$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.

**2. Expression de $(\sinh)^{-1}$ :** Soit $y \in \mathbb{R}$ et $x \in \mathbb{R}$. En posant $X = e^x > 0$ :
$$\frac{e^x - e^{-x}}{2} = y \iff X^2 - 2yX - 1 = 0.$$
Discriminant : $\Delta = 4y^2 + 4 = 4(y^2 + 1) > 0$. Racines : $y - \sqrt{y^2 + 1} < 0$ (à rejeter car $X > 0$) et $y + \sqrt{y^2 + 1} > 0$.
Donc $e^x = y + \sqrt{y^2 + 1} \iff x = \ln\!\left(y + \sqrt{y^2 + 1}\right)$. Ainsi $(\sinh)^{-1}(y) = \ln\!\left(y + \sqrt{y^2 + 1}\right)$.

**3. Dérivée de $(\sinh)^{-1}$ :**
- *Via le théorème de la réciproque :* $\sinh'(t) = \cosh(t) = \sqrt{1 + \sinh^2(t)} \neq 0$, donc $((\sinh)^{-1})'(y) = \dfrac{1}{\sqrt{1 + y^2}}$ sur $\mathbb{R}$.
- *Par dérivation directe :* $\dfrac{1 + \frac{y}{\sqrt{y^2+1}}}{y + \sqrt{y^2+1}} = \dfrac{1}{\sqrt{1 + y^2}}$.`
      }
    ]
  };

  /* ==================== CHAPITRE 8 ==================== */
  S.CHAPTER_EXTRAS[8] = {
    methods: [
      {
        title: "Choisir le bon $u$ dans une IPP",
        body: String.raw`Utilise la règle de priorité pour la fonction **à dériver ($u$)** : **$\arctan / \arcsin / \arccos$** $\succ$ **$\ln$** $\succ$ **Polynôme** $\succ$ **$\exp / \sin / \cos$**. Cite toujours « de classe $\mathcal{C}^1$ sur $[a, b]$ ».`
      },
      {
        title: "Double IPP cyclique ($e^x \sin x$, $e^x \cos x$)",
        body: String.raw`Dérive toujours le même type de fonction lors des deux IPP successives (ex. $\sin$/$\cos$ les deux fois) : tu retrouves $-I$ à droite, puis tu résous $2I = \dots$`
      },
      {
        title: "Réussir un changement de variable",
        body: String.raw`(1) Écris $t = \varphi(x)$, vérifie $\varphi$ de classe $\mathcal{C}^1$ et $f$ continue. (2) Calcule $dt = \varphi'(x)\,dx$. (3) **Change les bornes** ($x=a \mapsto \varphi(a)$, $x=b \mapsto \varphi(b)$).`
      },
      {
        title: "Décomposer une fraction rationnelle guidée",
        body: String.raw`Mets $\frac{A}{x-a} + \frac{B}{x-b}$ au même dénominateur et identifie les coefficients du numérateur. N'oublie pas la **valeur absolue** dans $\ln|x-a|$ !`
      }
    ],
    pitfallsDetailed: [
      {
        trap: String.raw`Oublier de changer les bornes lors d'un changement de variable.`,
        fix: String.raw`Si $u = 1 + x^2$ pour $x \in [0, 1]$, les nouvelles bornes sont **$u = 1$ à $u = 2$** (et non $0$ à $1$).`
      },
      {
        trap: String.raw`Oublier de citer l'hypothèse « de classe $\mathcal{C}^1$ » pour une IPP ou un changement de variable.`,
        fix: String.raw`Systématiquement écrire : « Les fonctions $u$ et $v$ sont de classe $\mathcal{C}^1$ sur $[a, b]$ ».`
      },
      {
        trap: String.raw`Écrire $\ln(x)$ comme primitive de $\frac{1}{x}$ sur $]-\infty, 0[$.`,
        fix: String.raw`Une primitive de $\frac{1}{x}$ est **$\ln|x|$** (soit $\ln(-x)$ sur $]-\infty, 0[$ et $\ln(x)$ sur $]0, +\infty[$).`
      },
      {
        trap: String.raw`Se tromper de signe dans le crochet ou la dérivée de $\cos/\sin$.`,
        fix: String.raw`Vérifie toujours ton résultat final en **redérivant** ta primitive : $F'(x)$ doit redonner exactement $f(x)$ !`
      },
      {
        trap: String.raw`Oublier le facteur $\frac{1}{2}$ quand $u = x^2$ et qu'on a seulement $x\,dx$.`,
        fix: String.raw`Écris explicitement $du = 2x\,dx \iff x\,dx = \frac{1}{2}\,du$ avant de substituer.`
      }
    ],
    exercises: [
      {
        id: "ch8-td8-ex5",
        title: String.raw`TD 8 — Ex. 5 : Primitives de $\frac{3x + 1}{x^2 - x - 2}$`,
        difficulty: "Moyen",
        statement: String.raw`On considère la fonction $f$ définie par $f(x) = \dfrac{3x + 1}{x^2 - x - 2}$.
1. Déterminer les racines $a$ et $b$ de $x^2 - x - 2$ et le domaine $\mathcal{D}_f$.
2. Trouver deux réels $A$ et $B$ tels que $f(x) = \dfrac{A}{x - a} + \dfrac{B}{x - b}$ sur $\mathcal{D}_f$.
3. En déduire les primitives de $f$ sur **chacun des trois intervalles** de $\mathcal{D}_f$.`,
        hint: String.raw`Les racines sont $-1$ et $2$. Sur $]-\infty, -1[$, $|x-2| = 2-x$ et $|x+1| = -x-1$ !`,
        solution: String.raw`**1.** $\Delta = (-1)^2 - 4(1)(-2) = 9 > 0$, racines $a = -1$ et $b = 2$.
Donc $\mathcal{D}_f = ]-\infty, -1[ \cup ]-1, 2[ \cup ]2, +\infty[$.

**2.** Pour tout $x \in \mathcal{D}_f$ :
$$\frac{A}{x + 1} + \frac{B}{x - 2} = \frac{(A + B)x + (-2A + B)}{(x + 1)(x - 2)}.$$
Par identification avec $3x + 1$ : $A + B = 3$ et $-2A + B = 1$. En soustrayant : $3A = 2 \implies A = \frac{2}{3}$, puis $B = 3 - \frac{2}{3} = \frac{7}{3}$.

**3. Primitives sur chaque intervalle $I$ de $\mathcal{D}_f$** (une constante $C_I \in \mathbb{R}$ **distincte** par intervalle) :
- Sur $]-\infty, -1[$ : $F(x) = \frac{2}{3}\ln(-x - 1) + \frac{7}{3}\ln(2 - x) + C_1$.
- Sur $]-1, 2[$ : $F(x) = \frac{2}{3}\ln(x + 1) + \frac{7}{3}\ln(2 - x) + C_2$.
- Sur $]2, +\infty[$ : $F(x) = \frac{2}{3}\ln(x + 1) + \frac{7}{3}\ln(x - 2) + C_3$.`
      },
      {
        id: "ch8-td8-ex9",
        title: String.raw`TD 8 — Ex. 9 : Primitives par IPP ($x^2 \ln x$ et $e^x \sin x$)`,
        difficulty: "Moyen",
        statement: String.raw`Déterminer le domaine de définition et une primitive sur ce domaine pour :
1. $f(x) = x^2 \ln(x)$
2. $g(x) = \sin(x) e^x$`,
        hint: String.raw`Pour (2), effectue deux IPP successives en posant à chaque fois $v'(t) = e^t$ (pour conserver la même forme).`,
        solution: String.raw`**1. $f(x) = x^2 \ln(x)$ sur $]0, +\infty[$ :**
Fixons $x > 0$ et calculons $F(x) = \int_1^x t^2 \ln(t)\,dt$ (primitive nulle en $1$).
Posons $u(t) = \ln(t)$ et $v'(t) = t^2$ (avec $v(t) = \frac{t^3}{3}$), de classe $\mathcal{C}^1$ entre $1$ et $x$ :
$$F(x) = \left[\frac{t^3}{3}\ln(t)\right]_1^x - \frac{1}{3}\int_1^x t^2\,dt = \frac{x^3}{3}\ln(x) - \frac{x^3 - 1}{9}.$$
Une primitive de $f$ sur $]0, +\infty[$ est donc $x \mapsto \dfrac{x^3}{3}\ln(x) - \dfrac{x^3}{9}$.

**2. $g(x) = \sin(x) e^x$ sur $\mathbb{R}$ :**
Soit $x \in \mathbb{R}$, posons $G(x) = \int_0^x \sin(t) e^t\,dt$.
1re IPP ($u(t) = \sin t$, $v'(t) = e^t$, $\mathcal{C}^1$ sur $\mathbb{R}$) :
$$G(x) = \bigl[\sin(t) e^t\bigr]_0^x - \int_0^x \cos(t) e^t\,dt = \sin(x) e^x - \int_0^x \cos(t) e^t\,dt.$$
2e IPP ($u_2(t) = \cos t$, $v_2'(t) = e^t$, $\mathcal{C}^1$ sur $\mathbb{R}$) :
$$\int_0^x \cos(t) e^t\,dt = \bigl[\cos(t) e^t\bigr]_0^x + \int_0^x \sin(t) e^t\,dt = \cos(x) e^x - 1 + G(x).$$
En reportant : $G(x) = \sin(x) e^x - \cos(x) e^x + 1 - G(x) \implies 2G(x) = (\sin x - \cos x) e^x + 1$.
Une primitive sur $\mathbb{R}$ est donc $x \mapsto \dfrac{e^x}{2}(\sin x - \cos x)$.`
      },
      {
        id: "ch8-td8-ex10",
        title: String.raw`TD 8 — Ex. 10 : Changement de variable $t \mapsto \sqrt{t}$`,
        difficulty: "Difficile",
        statement: String.raw`Pour tout réel $x > 0$, on pose $f(x) = \cos(\sqrt{x})$ et $F(x) = \displaystyle \int_1^x f(t)\,dt$.
1. Justifier que $F$ est une primitive de $f$ sur $]0, +\infty[$.
2. Calculer $F(x)$ en effectuant le changement de variable $s = \sqrt{t}$ (suivi d'une IPP).`,
        hint: String.raw`Si $s = \sqrt{t}$, alors $t = s^2$, donc $dt = 2s\,ds$ ! N'oublie pas les bornes $1 \mapsto 1$ et $x \mapsto \sqrt{x}$.`,
        solution: String.raw`**1.** La fonction $f : t \mapsto \cos(\sqrt{t})$ est continue sur l'intervalle $]0, +\infty[$ par composition de fonctions continues. Comme $1 \in ]0, +\infty[$, d'après le théorème fondamental du cours, $F(x) = \int_1^x f(t)\,dt$ est l'unique primitive de $f$ sur $]0, +\infty[$ qui s'annule en $1$.

**2. Calcul de $F(x)$ :**
Effectuons le changement de variable $t = \varphi(s) = s^2$ (avec $\varphi$ de classe $\mathcal{C}^1$ sur $]0, +\infty[$, $\varphi'(s) = 2s$, $\varphi(1) = 1$, $\varphi(\sqrt{x}) = x$). Comme $f$ est continue sur $]0, +\infty[$ :
$$F(x) = \int_1^{\sqrt{x}} f(s^2) \cdot 2s\,ds = 2 \int_1^{\sqrt{x}} s \cos(s)\,ds.$$
Réalisons une IPP en posant $u(s) = s$ et $v'(s) = \cos(s)$ ($v(s) = \sin(s)$), toutes deux de classe $\mathcal{C}^1$ sur $\mathbb{R}$ :
$$F(x) = 2\Bigl([s\sin(s)]_1^{\sqrt{x}} - \int_1^{\sqrt{x}} \sin(s)\,ds\Bigr) = 2\bigl[\sqrt{x}\sin(\sqrt{x}) - \sin(1) + \cos(\sqrt{x}) - \cos(1)\bigr].$$`
      }
    ]
  };
})();
