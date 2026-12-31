/* ==========================================================================
   SPUM100 — Quiz fautes de copie (18), Annales corrigées (16),
   Flashcards Questions de cours (24), Examens blancs 2h (2)
   100 % vérifiés et rédigés selon les exigences Nivoche / Rigot / Dillinger
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM100 = window.SPUM100 || {});

  /* ========================================================================
     1. ATELIER « CHASSER LES FAUTES DE COPIE & VRAI/FAUX PIÉGÉS » (18 items)
     ======================================================================== */
  S.QUIZ_ITEMS = [
    {
      id: "qz-1",
      category: "Rédaction",
      source: "Ch. 5 — Notation bannie",
      question: "Quelle est la faute de rédaction dans cet extrait de copie ?",
      copy: String.raw`Soit $x$ un réel. Calculons $(x^2 e^x)' = 2x e^x + x^2 e^x$.`,
      options: [
        "Le calcul de la dérivée est faux",
        String.raw`La notation $(x^2 e^x)'$ est strictement bannie en SPUM100`,
        "Il fallait préciser que $x > 0$",
        "Aucune faute"
      ],
      answer: 1,
      explain: String.raw`Le calcul est juste, mais en SPUM100 la notation dérivée $(f(x))'$ appliquée à une expression est **bannie**. Il faut nommer la fonction : « On pose $f(x) = x^2 e^x$. Alors $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = (2x + x^2) e^x$. »`
    },
    {
      id: "qz-2",
      category: "Rédaction",
      source: "Ch. 0 — Verbes poser / noter",
      question: "Quelle phrase respecte la grammaire mathématique exigée en cours ?",
      copy: String.raw`Comparaison entre les deux verbes d'introduction d'une constante.`,
      options: [
        String.raw`On pose $K$ le réel $\ln(2) + 1$.`,
        String.raw`On note $K = \ln(2) + 1$.`,
        String.raw`On pose $K = \ln(2) + 1$.`,
        String.raw`$\forall K \in \mathbb{R}$, on pose $K$ égal à $\ln(2)+1$.`
      ],
      answer: 2,
      explain: String.raw`On utilise exclusivement : **« On pose $K = \dots$ »** (avec le signe $=$, nouvelle lettre à gauche) ou **« On note $K$ le réel $\dots$ »** (sans signe $=$).`
    },
    {
      id: "qz-3",
      category: "Ensembles",
      source: "Ch. 1 — TD 1 Ex. 8",
      question: String.raw`Vrai ou Faux : pour toute application $f : E \to F$ et toutes parties $A, B \subset E$, on a $f(A \cap B) = f(A) \cap f(B)$.`,
      copy: String.raw`Extrait : « Comme $x \in A$ et $x \in B$, alors $f(A \cap B) = f(A) \cap f(B)$. »`,
      options: [
        "Vrai pour toute application",
        String.raw`Faux : seule l'inclusion $f(A \cap B) \subset f(A) \cap f(B)$ est toujours vraie`,
        "Vrai seulement si $f$ est surjective",
        "Faux : l'inclusion est dans l'autre sens"
      ],
      answer: 1,
      explain: String.raw`Contre-exemple : $f(x) = x^2$, $A = [-1, 0]$, $B = [0, 1]$. On a $f(A \cap B) = f(\{0\}) = \{0\}$ alors que $f(A) \cap f(B) = [0, 1]$. (L'égalité devient vraie si $f$ est **injective**.)`
    },
    {
      id: "qz-4",
      category: "Ensembles",
      source: "Ch. 1 — Nivoche p. 37",
      question: "Pourquoi cette phrase est-elle sanctionnée par S. Nivoche ?",
      copy: String.raw`« On considère l'application $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = \ln(x)$. »`,
      options: [
        "Il faut écrire « $f$ est une bijection »",
        String.raw`Écrire $f : \mathbb{R} \to \mathbb{R}$ signifie $D_f = \mathbb{R}$, or $\ln$ n'est définie que sur $]0, +\infty[$`,
        "Il faut écrire $f(x) = \\ln|x|$",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`Il faut écrire soit « la **fonction** $f$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $f(x) = \ln(x)$ (de domaine $]0, +\infty[$) », soit « l'application $f : ]0, +\infty[ \to \mathbb{R}$ ».`
    },
    {
      id: "qz-5",
      category: "Rédaction",
      source: "Ch. 2 — Parité",
      question: String.raw`Un étudiant écrit : « Pour $f(x) = \frac{2x-5}{x+1}$, $f(-x) \neq \pm f(x)$, donc $f$ n'est ni paire ni impaire. » Que manque-t-il en priorité ?`,
      copy: String.raw`Étude de la parité de $f(x) = \frac{2x - 5}{x + 1}$.`,
      options: [
        "Calculer $f'(x)$",
        String.raw`Vérifier d'abord que $D_f = \mathbb{R} \setminus \{-1\}$ n'est pas symétrique par rapport à $0$`,
        "Dire qu'elle est périodique",
        "Rien ne manque"
      ],
      answer: 1,
      explain: String.raw`$1 \in D_f$ mais $-1 \notin D_f$ : $f(-1)$ n'existe même pas ! Dès que le domaine n'est pas symétrique par rapport à $0$, on conclut immédiatement que $f$ n'est ni paire ni impaire.`
    },
    {
      id: "qz-6",
      category: "Ensembles",
      source: "Ch. 2 — CT 2025-26 Ex. 2",
      question: String.raw`Vrai ou Faux : une application $f : \mathbb{R} \to \mathbb{R}$ peut être à la fois injective et périodique.`,
      copy: String.raw`Preuve testée : « Si $f$ est périodique, $f(0) = f(T)$, or $T > 0$... »`,
      options: [
        "Vrai (par exemple $f(x) = \\sin x$)",
        "Faux : si $T > 0$ est une période, $f(T) = f(0)$ implique $T = 0$ par injectivité, contradiction",
        "Vrai seulement si $f$ est constante",
        "Impossible de conclure sans la continuité"
      ],
      answer: 1,
      explain: String.raw`C'est exactement la question 2 de l'Exercice 2 du CT du 6 janvier 2026 ! Une fonction constante n'est pas non plus injective (car $f(1) = f(0)$ avec $1 \neq 0$).`
    },
    {
      id: "qz-7",
      category: "Limites & Continuité",
      source: "Ch. 4 — TVI",
      question: String.raw`Quelle erreur contient ce raisonnement ?`,
      copy: String.raw`« $f(x) = \frac{1}{x}$ est continue sur $]-1, 1[ \setminus \{0\}$, $f(-1) = -1 < 0$ et $f(1) = 1 > 0$. D'après le TVI, il existe $c$ tel que $f(c) = 0$. »`,
      options: [
        "Le TVI ne marche que pour les polynômes",
        String.raw`$[-1, 1] \setminus \{0\}$ n'est pas un **intervalle** et $f$ n'est pas continue en $0$`,
        "Il fallait choisir $f(0) = 0$",
        "Il fallait que $f$ soit dérivable"
      ],
      answer: 1,
      explain: String.raw`Le TVI exige impérativement la continuité sur un **intervalle** $[a, b]$. Ici $0$ est une discontinuité (valeur interdite) qui coupe le domaine en deux.`
    },
    {
      id: "qz-8",
      category: "Limites & Continuité",
      source: "Ch. 4 — Encadrement",
      question: String.raw`Trouve l'erreur dans la manipulation de l'encadrement :`,
      copy: String.raw`« Comme $1 \le 2 + \cos(e^x) \le 3$, on a $1 \le \frac{1}{2 + \cos(e^x)} \le \frac{1}{3}$. »`,
      options: [
        "Il fallait écrire $0 \\le 2 + \\cos(e^x) \\le 3$",
        String.raw`La fonction inverse est décroissante sur $]0, +\infty[$, donc l'ordre s'inverse : $\frac{1}{3} \le \frac{1}{2+\cos(e^x)} \le 1$`,
        "$\cos(e^x)$ n'est pas borné en $+\\infty$",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`Écrire $1 \le \dots \le \frac{1}{3}$ est absurde car $1 > \frac{1}{3}$ ! Il faut inverser les bornes : $\frac{1}{3} \le \frac{1}{2 + \cos(e^x)} \le 1$.`
    },
    {
      id: "qz-9",
      category: "Dérivabilité",
      source: "Ch. 5 — Hypothèses de Rolle",
      question: String.raw`Vrai ou Faux : le théorème de Rolle s'applique à $f(x) = |x|$ sur $[-1, 1]$ car $f(-1) = f(1) = 1$.`,
      copy: String.raw`« $f$ est continue sur $[-1, 1]$ et $f(-1) = f(1) = 1$, donc il existe $c \in ]-1, 1[$ tel que $f'(c) = 0$. »`,
      options: [
        "Vrai, et $c = 0$",
        String.raw`Faux : $f(x) = |x|$ n'est pas dérivable en $0 \in ]-1, 1[$`,
        "Vrai car $f$ est dérivable presque partout",
        "Faux car $f(-1) \\neq f(1)$"
      ],
      answer: 1,
      explain: String.raw`La dérivabilité sur **tout** l'ouvert $]a, b[$ est indispensable. En effet, $f'(x) = -1$ sur $]-1, 0[$ et $+1$ sur $]0, 1[$ : la dérivée ne s'annule jamais.`
    },
    {
      id: "qz-10",
      category: "Dérivabilité",
      source: "Ch. 5 — Domaine de dérivabilité",
      question: String.raw`Quel est le défaut de cette phrase ?`,
      copy: String.raw`« La fonction $f : [3, +\infty[ \to \mathbb{R}$ définie par $f(x) = \sqrt{x - 3}$ est continue et dérivable sur $[3, +\infty[$. »`,
      options: [
        "Elle n'est pas continue en $3$",
        String.raw`Elle n'est pas dérivable en $3$ : il faut ouvrir le crochet et écrire $D_{f'} = ]3, +\infty[$`,
        "Son domaine de définition est $]3, +\infty[$",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`Le taux d'accroissement en $3^+$ vaut $\frac{\sqrt{x-3}}{x-3} = \frac{1}{\sqrt{x-3}} \to +\infty$ : la limite est infinie, donc $f$ n'est pas dérivable en $3$.`
    },
    {
      id: "qz-11",
      category: "Dérivabilité",
      source: "Ch. 5 — Conséquence du TAF",
      question: String.raw`Vrai ou Faux : si $f : D \to \mathbb{R}$ est dérivable sur $D$ et vérifie $f'(x) = 0$ pour tout $x \in D$, alors $f$ est constante sur $D$.`,
      copy: String.raw`Extrait : « Comme $g'(x) = 0$ pour tout $x \neq 0$, alors $g$ est constante sur $\mathbb{R}^*$. »`,
      options: [
        "Toujours vrai",
        String.raw`Faux si $D$ n'est pas un **intervalle** (ex. $g(x) = x/|x|$ sur $\mathbb{R}^*$)`,
        "Vrai seulement si $f$ est positive",
        "Faux même sur un intervalle"
      ],
      answer: 1,
      explain: String.raw`C'est un grand piège de SPUM100 ! $g(x) = x/|x|$ vaut $-1$ sur $]-\infty, 0[$ et $+1$ sur $]0, +\infty[$. Elle est constante sur chaque intervalle, mais **pas** sur $\mathbb{R}^*$.`
    },
    {
      id: "qz-12",
      category: "Étude & Asymptotes",
      source: "Ch. 6 — Asymptote oblique",
      question: String.raw`Vrai ou Faux : si $\lim_{x \to +\infty} \frac{f(x)}{x} = 1$, alors le graphe de $f$ admet une asymptote oblique de pente $1$ en $+\infty$.`,
      copy: String.raw`Extrait : « $a = \lim_{x \to +\infty} \frac{f(x)}{x} = 1$, donc $f$ admet une asymptote oblique. »`,
      options: [
        "Vrai",
        String.raw`Faux : il faut en plus vérifier que $b = \lim_{x \to +\infty} (f(x) - x)$ existe et est **finie**`,
        "Vrai si $f$ est continue",
        "Faux : il faut que $a = 0$"
      ],
      answer: 1,
      explain: String.raw`Contre-exemple : $f(x) = x + \sqrt{x}$ vérifie $\lim \frac{f(x)}{x} = 1$, mais $f(x) - x = \sqrt{x} \to +\infty$ : il n'y a **pas** d'asymptote oblique !`
    },
    {
      id: "qz-13",
      category: "Étude & Asymptotes",
      source: "Ch. 6 — Position relative",
      question: String.raw`Vrai ou Faux : une courbe représentative ne peut jamais couper son asymptote horizontale.`,
      copy: String.raw`Extrait : « Comme $y = 0$ est asymptote en $+\infty$, le graphe ne touche jamais l'axe des abscisses. »`,
      options: [
        "Vrai par définition d'une asymptote",
        String.raw`Faux : par exemple $f(x) = \frac{\sin x}{x^2 + 1}$ traverse $y = 0$ une infinité de fois`,
        "Vrai si $f$ est dérivable",
        "Faux uniquement pour les asymptotes verticales"
      ],
      answer: 1,
      explain: String.raw`Une courbe ne coupe jamais une asymptote **verticale** (valeur interdite), mais peut parfaitement couper ou traverser une asymptote horizontale ou oblique (exemple cité dans les cours de Nivoche et Rigot).`
    },
    {
      id: "qz-14",
      category: "Réciproques",
      source: "Ch. 7 — TD 7 Ex. 3",
      question: String.raw`Quelle est la valeur de $\arccos(\cos(2\pi))$ ?`,
      copy: String.raw`Réponse d'un étudiant : « $\arccos$ et $\cos$ s'annulent, donc $\arccos(\cos(2\pi)) = 2\pi$. »`,
      options: [
        "$2\\pi$",
        "$0$",
        "$\\pi$",
        "$-2\\pi$"
      ],
      answer: 1,
      explain: String.raw`$\arccos$ est à valeurs dans $[0, \pi]$ ! Comme $\cos(2\pi) = 1 = \cos(0)$ et $0 \in [0, \pi]$, on obtient $\arccos(\cos(2\pi)) = 0$.`
    },
    {
      id: "qz-15",
      category: "Réciproques",
      source: "Ch. 7 — Dérivabilité de réciproque",
      question: String.raw`Où est l'erreur dans cette justification ?`,
      copy: String.raw`« $\arccos$ est dérivable sur $[-1, 1]$ de dérivée $x \mapsto -\frac{1}{\sqrt{1 - x^2}}$. »`,
      options: [
        "Le signe moins est en trop",
        String.raw`Le domaine de dérivabilité est l'intervalle **ouvert $]-1, 1[$** (en $\pm 1$, le dénominateur s'annule)`,
        "La dérivée est $-\\frac{1}{1+x^2}$",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`En $x = 1$ ou $x = -1$, $\sqrt{1 - x^2} = 0$ : le quotient n'est pas défini ! $\arccos$ et $\arcsin$ ne sont dérivables que sur **$]-1, 1[$**.`
    },
    {
      id: "qz-16",
      category: "Intégration",
      source: "Ch. 8 — Changement de variable",
      question: String.raw`Quelle faute contient ce changement de variable $u = 1 + x^2$ ?`,
      copy: String.raw`« $\int_0^1 2x e^{1+x^2}\,dx = \int_0^1 e^u\,du = e - 1$. »`,
      options: [
        "Il manque un facteur $\\frac{1}{2}$",
        String.raw`Les bornes n'ont pas été changées : elles doivent aller de **$1$ à $2$**, donnant $e^2 - e$`,
        "Il fallait que $\\varphi$ soit décroissante",
        "Aucune erreur"
      ],
      answer: 1,
      explain: String.raw`Quand $x$ va de $0$ à $1$, $u = 1 + x^2$ va de $1 + 0^2 = 1$ à $1 + 1^2 = 2$. L'intégrale vaut donc $\int_1^2 e^u\,du = e^2 - e$.`
    },
    {
      id: "qz-17",
      category: "Intégration",
      source: "Ch. 8 — Primitive de 1/x",
      question: String.raw`Un étudiant écrit : « Sur $]-\infty, 0[$, une primitive de $x \mapsto \frac{1}{x}$ est $\ln(x)$. » Quelle est la bonne réponse ?`,
      copy: String.raw`Recherche d'une primitive sur un intervalle négatif.`,
      options: [
        "$\ln(x)$ est correct car $x \\neq 0$",
        String.raw`$\ln(-x)$ (c'est-à-dire $\ln|x|$), car sur $]-\infty, 0[$, $\ln(x)$ n'est pas définie`,
        "$\\ln(x) + C$",
        "$-\\ln(x)$"
      ],
      answer: 1,
      explain: String.raw`Pour $x < 0$, $-x > 0$ donc $\ln(-x)$ est bien définie et dérivable, de dérivée $\frac{-1}{-x} = \frac{1}{x}$.`
    },
    {
      id: "qz-18",
      category: "Intégration",
      source: "Ch. 8 — Positivité",
      question: String.raw`Vrai ou Faux : comme $e^x > 0$ pour tout réel $x$, on a $\displaystyle \int_2^1 e^x\,dx > 0$.`,
      copy: String.raw`Extrait : « L'intégrande est strictement positif, donc l'intégrale est strictement positive. »`,
      options: [
        "Vrai car $e^x > 0$",
        String.raw`Faux : ici $a = 2 > 1 = b$, donc $\int_2^1 e^x\,dx = -\int_1^2 e^x\,dx < 0$`,
        "Vrai, l'intégrale vaut $e^2 - e$",
        "L'intégrale n'est pas définie car $2 > 1$"
      ],
      answer: 1,
      explain: String.raw`La propriété de positivité exige **$a \le b$**. Comme $\int_2^1 e^x\,dx = -\int_1^2 e^x\,dx = e - e^2 < 0$, le signe est négatif !`
    }
  ];

  /* ========================================================================
     2. ANNALES CORRIGÉES (16 exercices officiels Moodle + sélection BDE)
     ======================================================================== */
  S.ANNALES_EXERCISES = [
    /* --- CT 2025-26 (6 janvier 2026) --- */
    {
      id: "ct26-ex1",
      title: "CT 6 janv. 2026 — Ex. 1 : Limites, encadrement & dérivabilité",
      session: "CT 2025-26",
      year: "2025-2026",
      theme: "Limites & Dérivabilité",
      chapters: ["4", "5"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-CT-2025-26.pdf",
      statement: String.raw`1. (1,5 pts) En justifiant rigoureusement, déterminer $\displaystyle \lim_{x \to +\infty} \frac{3^x e^x + x^2 \ln x}{x^2 + (\ln x)^3}$.
2. (2 pts) Déterminer deux réels $a > 0$ et $b > 0$ tels que $ae^{-x} \le \dfrac{e^{-x}(3 - \sin x)}{2 + \cos(e^x)} \le be^{-x}$ pour tout réel $x$. En déduire les limites en $-\infty$ et en $+\infty$.
3. (0,5 pt — Cours) Rappeler la définition du nombre dérivé $f'(a)$ d'une application $f : \mathbb{R} \to \mathbb{R}$ en $a \in \mathbb{R}$.
4. (1 pt) Montrer que $f(x) = x^2 \sin(x)$ si $x \ge 0$ et $0$ si $x < 0$ est dérivable en $0$ et donner $f'(0)$.`,
      hints: [
        String.raw`Q1 : factorise par $3^x e^x$ en haut et $x^2$ en bas, puis utilise $3^x > 1$ et $\ln x < x$ pour $x > 1$.`,
        String.raw`Q2 : $2 \le 3-\sin x \le 4$ et $1 \le 2+\cos(e^x) \le 3$ (n'oublie pas d'inverser l'ordre en prenant l'inverse !).`
      ],
      solution: String.raw`**1.** Pour tout $x > 1$, factorisons :
$$\frac{3^x e^x + x^2 \ln x}{x^2 + (\ln x)^3} = \frac{3^x e^x}{x^2} \cdot \frac{1 + \frac{x^2 \ln x}{3^x e^x}}{1 + \frac{(\ln x)^3}{x^2}}.$$
- Comme $3^x > 1$ pour $x > 0$, $\frac{3^x e^x}{x^2} > \frac{e^x}{x^2} \to +\infty$ (croissances comparées).
- Pour $x > 1$, $0 < \frac{x^2 \ln x}{3^x e^x} < \frac{x^3}{e^x} \to 0$ (gendarmes).
- $\frac{(\ln x)^3}{x^2} = \left(\frac{\ln x}{x^{2/3}}\right)^3 \to 0$ (croissances comparées).
La fraction vaut donc $+\infty \times \frac{1+0}{1+0} =$ **$+\infty$**.

**2.** Pour tout réel $x$, $2 \le 3 - \sin(x) \le 4$ et $1 \le 2 + \cos(e^x) \le 3 \implies \frac{1}{3} \le \frac{1}{2+\cos(e^x)} \le 1$.
Tout étant positif, puis en multipliant par $e^{-x} > 0$ :
$$\frac{2}{3} e^{-x} \le \frac{e^{-x}(3 - \sin x)}{2 + \cos(e^x)} \le 4 e^{-x}.$$
Donc **$a = \frac{2}{3}$** et **$b = 4$**.
- En $-\infty$ : $\frac{2}{3} e^{-x} \to +\infty$, donc par comparaison la limite vaut **$+\infty$**.
- En $+\infty$ : $\frac{2}{3} e^{-x} \to 0$ et $4 e^{-x} \to 0$, donc par les gendarmes la limite vaut **$0$**.

**3.** $f : \mathbb{R} \to \mathbb{R}$ est dérivable en $a \in \mathbb{R}$ si $\lim_{x \to a} \frac{f(x)-f(a)}{x-a}$ (équiv. $\lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$) existe et est un nombre réel fini, noté $f'(a)$.

**4.** $f(0) = 0$. Pour $x < 0$, $\frac{f(x)-f(0)}{x} = 0 \to 0$. Pour $x > 0$, $\frac{f(x)-f(0)}{x} = x \sin(x) \to 0$ par produit. Limites à gauche et à droite égales à $0 \in \mathbb{R}$ : **$f$ est dérivable en $0$ et $f'(0) = 0$**.`
    },
    {
      id: "ct26-ex2",
      title: "CT 6 janv. 2026 — Ex. 2 : Injectivité, périodicité & $e^{\\cos x}$",
      session: "CT 2025-26",
      year: "2025-2026",
      theme: "Bijections & Réciproques",
      chapters: ["2", "7"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-CT-2025-26.pdf",
      statement: String.raw`1. (Cours, 1 pt) Pour $f : \mathbb{R} \to \mathbb{R}$, définir (i) $f$ injective, (ii) $f$ périodique.
2. (0,5 pt) Une application $f : \mathbb{R} \to \mathbb{R}$ peut-elle être à la fois injective et périodique ? Justifier.
3. (Cours, 0,5 pt) Rappeler la définition de l'application $\arccos$.
4. On considère $f : [0, \pi] \to [e^{-1}, e]$ définie par $f(x) = e^{\cos x}$.
   (i) (1,5 pts) Montrer que $f$ est bijective et exprimer $f^{-1}(x)$ à l'aide de $\arccos$ et $\ln$.
   (ii) (1,5 pts) Montrer que $f^{-1}$ est dérivable sur $]e^{-1}, e[$ et calculer $(f^{-1})'(x)$.`,
      hints: [
        String.raw`Q2 : suppose par l'absurde qu'elle est périodique de période $T > 0$ et évalue en $x = 0$.`,
        String.raw`Q4(ii) : vérifie que pour $x \in ]e^{-1}, e[$, on a $\ln(x) \in ]-1, 1[$ (ouvert !).`
      ],
      solution: String.raw`**1.** (i) $f$ injective : pour tous réels $x_1$ et $x_2$, $f(x_1) = f(x_2) \implies x_1 = x_2$.
(ii) $f$ périodique : il existe un réel $T > 0$ tel que pour tout réel $x$, $f(x + T) = f(x)$.

**2. Non.** Supposons par l'absurde $f$ injective et périodique de période $T > 0$. Pour $x = 0$, $f(T) = f(0)$. Par injectivité, $T = 0$, contradiction avec $T > 0$.

**3.** La restriction $\cos|_{[0, \pi]} : [0, \pi] \to [-1, 1]$ est continue et strictement décroissante, donc bijective. $\arccos : [-1, 1] \to [0, \pi]$ est sa bijection réciproque : pour $x \in [-1, 1]$ et $y \in [0, \pi]$, $y = \arccos(x) \iff \cos(y) = x$.

**4. (i)** $\cos$ est continue strictement décroissante sur $[0, \pi]$ à valeurs dans $[-1, 1]$, et $\exp$ est continue strictement croissante sur $[-1, 1]$. Par composition, $f$ est continue et strictement décroissante sur $[0, \pi]$. Comme $f(0) = e$ et $f(\pi) = e^{-1}$, d'après le théorème de la bijection, $f$ est bijective de $[0, \pi]$ sur $[e^{-1}, e]$.
Pour $y \in [e^{-1}, e]$ et $x \in [0, \pi]$ : $e^{\cos x} = y \iff \cos x = \ln(y) \iff x = \arccos(\ln y)$ (car $\ln y \in [-1, 1]$). Donc **$f^{-1}(x) = \arccos(\ln x)$**.

**(ii)** $\ln$ est dérivable sur $]e^{-1}, e[$ (dérivée $\frac{1}{x}$) et à valeurs dans $]-1, 1[$ par stricte croissance. $\arccos$ est dérivable sur $]-1, 1[$ (dérivée $u \mapsto -\frac{1}{\sqrt{1-u^2}}$). Par composition, $f^{-1}$ est dérivable sur $]e^{-1}, e[$ et :
$$(f^{-1})'(x) = -\frac{1}{x\sqrt{1 - (\ln x)^2}}.$$`
    },
    {
      id: "ct26-ex3",
      title: "CT 6 janv. 2026 — Ex. 3 : Étude de coût moyen $C_m(x)$",
      session: "CT 2025-26",
      year: "2025-2026",
      theme: "Étude de fonctions",
      chapters: ["6"],
      points: "5 pts",
      difficulty: "Facile",
      pdfUrl: "../Exam/SPUM100-CT-2025-26.pdf",
      statement: String.raw`Pour $x > 0$, $C(x) = 2x^2 + 5x\ln(x) + 3$ et $C_m(x) = \dfrac{C(x)}{x}$.
1. (0,5 pt) Calculer $\lim_{x \to 0^+} C(x)$.
2. (1 pt) Justifier que $C_m$ est définie et dérivable sur $]0, +\infty[$ et calculer $C_m'(x)$.
3. (2,5 pts) Étudier les variations de $C_m$, préciser les limites en $0^+$ et $+\infty$, et dresser le tableau de variations.
4. (0,5 pt) Déterminer la quantité $x$ minimisant $C_m$ et la valeur minimale correspondante.
5. (0,5 pt) Tracer le graphe de $C_m$.`,
      hints: [
        String.raw`En $0^+$, utilise $C_m(x) = \frac{C(x)}{x}$ avec $C(x) \to 3 > 0$ pour éviter la forme indéterminée $\infty - \infty$.`,
        String.raw`Pour $C_m'(x) = \frac{2x^2 + 5x - 3}{x^2}$, calcule $\Delta = 49$.`
      ],
      solution: String.raw`**1.** Par croissances comparées, $\lim_{x \to 0^+} x\ln(x) = 0$, donc $\lim_{x \to 0^+} C(x) = 3$.

**2.** Pour $x > 0$, $C_m(x) = 2x + 5\ln(x) + \frac{3}{x}$ est bien définie et dérivable comme somme de fonctions usuelles dérivables sur $]0, +\infty[$ :
$$C_m'(x) = 2 + \frac{5}{x} - \frac{3}{x^2} = \frac{2x^2 + 5x - 3}{x^2}.$$

**3.** $x^2 > 0$ sur $]0, +\infty[$, donc $C_m'(x)$ est du signe de $2x^2 + 5x - 3$. Discriminant $\Delta = 49$, racines $-3$ et $\frac{1}{2}$.
- Sur $]0, \frac{1}{2}[$, $C_m'(x) < 0$ ($C_m$ strictement décroissante sur $]0, \frac{1}{2}]$).
- En $\frac{1}{2}$, $C_m'(\frac{1}{2}) = 0$, et $C_m(\frac{1}{2}) = 1 - 5\ln(2) + 6 = 7 - 5\ln(2) \approx 3{,}53$.
- Sur $]\frac{1}{2}, +\infty[$, $C_m'(x) > 0$ ($C_m$ strictement croissante sur $[\frac{1}{2}, +\infty[$).
- Limites : $\lim_{x \to 0^+} \frac{C(x)}{x} = +\infty$ (car $3/0^+$) et $\lim_{x \to +\infty} (2x + 5\ln x + \frac{3}{x}) = +\infty$.

**4.** Coût moyen minimal pour **$x = \frac{1}{2}\text{ m}^3$**, égal à **$7 - 5\ln(2)$** €/m³ (soit environ $3{,}53$ €/m³).

**5.** Asymptote verticale $x = 0$, tangente horizontale au minimum $(\frac{1}{2}, 7 - 5\ln 2)$, point remarquable $(1, 5)$.`
    },
    {
      id: "ct26-ex4",
      title: "CT 6 janv. 2026 — Ex. 4 : IPP & changement de variable $u = 1 + x^2$",
      session: "CT 2025-26",
      year: "2025-2026",
      theme: "Intégration",
      chapters: ["8"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-CT-2025-26.pdf",
      statement: String.raw`Soit $I = \displaystyle \int_0^1 x^3 (1 + x^2)\ln(1 + x^2)\,dx$.
1. (1,5 pts) Par IPP, calculer $I_1 = \displaystyle \int_1^2 u\ln(u)\,du$.
2. (1,5 pts) Par IPP, calculer $I_2 = \displaystyle \int_1^2 u^2\ln(u)\,du$.
3. (2 pts) Par le changement de variable $u = 1 + x^2$, en déduire que $I = \dfrac{1}{3}\ln(2) - \dfrac{1}{72}$.`,
      hints: [
        String.raw`Pour $I_1$ et $I_2$, dérive $\ln(u)$ et intègre $u$ (resp. $u^2$).`,
        String.raw`Écris $x^3 = \frac{1}{2} x^2 \cdot (2x)$ avec $x^2 = u - 1$ et change les bornes $0 \mapsto 1$, $1 \mapsto 2$.`
      ],
      solution: String.raw`**1.** On pose $f(u) = \ln(u)$ et $g'(u) = u$ ($g(u) = \frac{u^2}{2}$), de classe $\mathcal{C}^1$ sur $[1, 2]$ :
$$I_1 = \left[\frac{u^2}{2}\ln(u)\right]_1^2 - \frac{1}{2}\int_1^2 u\,du = 2\ln(2) - \frac{1}{2}\left[\frac{u^2}{2}\right]_1^2 = 2\ln(2) - \frac{3}{4}.$$

**2.** On pose $f(u) = \ln(u)$ et $g'(u) = u^2$ ($g(u) = \frac{u^3}{3}$), de classe $\mathcal{C}^1$ sur $[1, 2]$ :
$$I_2 = \left[\frac{u^3}{3}\ln(u)\right]_1^2 - \frac{1}{3}\int_1^2 u^2\,du = \frac{8}{3}\ln(2) - \frac{1}{3}\left[\frac{u^3}{3}\right]_1^2 = \frac{8}{3}\ln(2) - \frac{7}{9}.$$

**3.** Posons $u = \varphi(x) = 1 + x^2$ ($\mathcal{C}^1$ sur $[0, 1]$, $\varphi'(x) = 2x$, $\varphi(0) = 1$, $\varphi(1) = 2$, $x^2 = u - 1$) :
$$I = \frac{1}{2}\int_0^1 x^2(1+x^2)\ln(1+x^2)\cdot 2x\,dx = \frac{1}{2}\int_1^2 (u - 1)u\ln(u)\,du = \frac{1}{2}(I_2 - I_1).$$
Or $I_2 - I_1 = \left(\frac{8}{3}-2\right)\ln(2) + \left(\frac{3}{4}-\frac{7}{9}\right) = \frac{2}{3}\ln(2) - \frac{1}{36}$, d'où :
$$I = \frac{1}{3}\ln(2) - \frac{1}{72}.$$`
    },

    /* --- CT 2024-25 (15 janvier 2025) --- */
    {
      id: "ct25-ex1",
      title: "CT 15 janv. 2025 — Ex. 1 : $f(A)$, $f^{-1}(A)$ & bijection affine",
      session: "CT 2024-25",
      year: "2024-2025",
      theme: "Bijections & Réciproques",
      chapters: ["1", "7"],
      points: "5 pts",
      difficulty: "Facile",
      pdfUrl: "../Exam/SPUM100-CT-2024-25.pdf",
      statement: String.raw`Soit $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = -\dfrac{3x}{4} + 2$.
1. (Cours) Pour $A \subset \mathbb{R}$, rappeler les définitions de $f(A)$ et $f^{-1}(A)$.
2. Calculer $f([-3, 5])$ et $f^{-1}(]-3, -2])$.
3. Montrer que $f$ est bijective et calculer $f^{-1}$.`,
      hints: [
        String.raw`Attention au signe négatif de $-\frac{3}{4}$ qui inverse toutes les inégalités et l'ordre des bornes !`
      ],
      solution: String.raw`**1.** $f(A) = \{f(a) \mid a \in A\} = \{y \in \mathbb{R} \mid \exists a \in A,\; y = f(a)\}$, et $f^{-1}(A) = \{x \in \mathbb{R} \mid f(x) \in A\}$.

**2.**
- Pour $x \in [-3, 5]$ : $-3 \le x \le 5 \iff -\frac{15}{4} \le -\frac{3x}{4} \le \frac{9}{4} \iff -\frac{7}{4} \le f(x) \le \frac{17}{4}$. Donc $f([-3, 5]) = \left[-\frac{7}{4}, \frac{17}{4}\right]$.
- Pour $x \in \mathbb{R}$ : $x \in f^{-1}(]-3, -2]) \iff -3 < -\frac{3x}{4} + 2 \le -2 \iff -5 < -\frac{3x}{4} \le -4 \iff \frac{16}{3} \le x < \frac{20}{3}$. Donc $f^{-1}(]-3, -2]) = \left[\frac{16}{3}, \frac{20}{3}\right[$.

**3.** $f$ est continue et strictement décroissante sur $\mathbb{R}$ (coeff. directeur $-\frac{3}{4} < 0$), avec $\lim_{-\infty} f = +\infty$ et $\lim_{+\infty} f = -\infty$. Par le théorème de la bijection, $f$ est bijective de $\mathbb{R}$ sur $\mathbb{R}$.
Pour tous $x, y \in \mathbb{R}$ : $y = -\frac{3x}{4} + 2 \iff x = \frac{4}{3}(2 - y) = -\frac{4}{3}y + \frac{8}{3}$. Donc **$f^{-1}(x) = -\dfrac{4}{3}x + \dfrac{8}{3}$**.`
    },
    {
      id: "ct25-ex2",
      title: "CT 15 janv. 2025 — Ex. 2 : Polynômes, croissances comparées & encadrement",
      session: "CT 2024-25",
      year: "2024-2025",
      theme: "Limites & Dérivabilité",
      chapters: ["4"],
      points: "5 pts",
      difficulty: "Difficile",
      pdfUrl: "../Exam/SPUM100-CT-2024-25.pdf",
      statement: String.raw`1. Soient $P(x) = a_n x^n + \dots + a_0$ et $Q(x) = b_p x^p + \dots + b_0$ ($a_n \neq 0, b_p \neq 0$). Montrer qu'il existe un unique couple $(c, k) \in \mathbb{R} \times \mathbb{Z}$ tel que $\lim_{x \to +\infty} c x^k \frac{P(x)}{Q(x)} = 1$, et donner $c$ et $k$.
2. (a) Déterminer $\displaystyle \lim_{x \to +\infty} \frac{x^4 - e^x}{(\ln x)^4 + x^5 + e^x}$. (b) En déduire $\displaystyle \lim_{x \to +\infty} \arctan\!\left(\frac{x^4 - e^x}{(\ln x)^4 + x^5 + e^x}\right)$.
3. Par encadrement, déterminer $\displaystyle \lim_{x \to 0^+} \frac{1}{x}\left(\cos\!\left(\frac{1}{x}\right) - 2\right)$.`,
      hints: [
        String.raw`Q1 : factorise $P$ par $a_n x^n$ et $Q$ par $b_p x^p$ ; pour l'unicité, compare les limites de $c x^k \frac{P}{Q}$ et $c' x^{k'} \frac{P}{Q}$.`,
        String.raw`Q3 : $\cos(1/x) - 2 \le -1$ et $\frac{1}{x} > 0$.`
      ],
      solution: String.raw`**1.** Pour $x$ assez grand (au voisinage de $+\infty$), $Q(x) \neq 0$ et :
$$\frac{P(x)}{Q(x)} = \frac{a_n}{b_p} x^{n - p} \cdot \frac{1 + \frac{a_{n-1}}{a_n x} + \dots + \frac{a_0}{a_n x^n}}{1 + \frac{b_{p-1}}{b_p x} + \dots + \frac{b_0}{b_p x^p}}.$$
Le second facteur tend vers $1$ en $+\infty$. En posant **$c = \frac{b_p}{a_n}$** et **$k = p - n \in \mathbb{Z}$**, on obtient $\lim_{x \to +\infty} c x^k \frac{P(x)}{Q(x)} = 1$.
*Unicité :* si $(c', k')$ convient aussi, alors par quotient $\lim_{x \to +\infty} \frac{c'}{c} x^{k' - k} = 1$. Comme $c, c' \neq 0$, cela impose $k' - k = 0$ (sinon la limite serait $0$ ou $\pm\infty$), puis $\frac{c'}{c} = 1$, soit $c' = c$ et $k' = k$.

**2. (a)** En factorisant numérateur et dénominateur par $e^x > 0$ :
$$\frac{x^4 - e^x}{(\ln x)^4 + x^5 + e^x} = \frac{\frac{x^4}{e^x} - 1}{\frac{(\ln x)^4}{e^x} + \frac{x^5}{e^x} + 1} \xrightarrow[x \to +\infty]{} \frac{0 - 1}{0 + 0 + 1} = -1.$$
**(b)** $\arctan$ étant continue en $-1$, par composition la limite vaut **$\arctan(-1) = -\dfrac{\pi}{4}$**.

**3.** Pour tout $x > 0$, $\cos(\frac{1}{x}) \le 1 \implies \cos(\frac{1}{x}) - 2 \le -1$, puis $\frac{1}{x}(\cos(\frac{1}{x}) - 2) \le -\frac{1}{x} \xrightarrow[x \to 0^+]{} -\infty$. Par comparaison, la limite vaut **$-\infty$**.`
    },
    {
      id: "ct25-ex3",
      title: String.raw`CT 15 janv. 2025 — Ex. 3 : Étude de $\frac{2x^2 - 2x + 5}{1 - 2x}$`,
      session: "CT 2024-25",
      year: "2024-2025",
      theme: "Étude de fonctions",
      chapters: ["6"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-CT-2024-25.pdf",
      statement: String.raw`Étudier la fonction $f$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $f(x) = \dfrac{2x^2 - 2x + 5}{1 - 2x}$ :
1. Domaine de définition $D_f$.
2. Parité, imparité, périodicité ?
3. Domaine de dérivabilité et calcul de $f'(x)$.
4. Signe de $f'$, limites aux bornes et tableau de variations.
5. Montrer que $f$ admet une asymptote oblique en $+\infty$ et donner son équation.`,
      hints: [
        String.raw`Après calcul de $f'$, factorise le numérateur $-4x^2 + 4x + 8 = -4(x+1)(x-2)$.`,
        String.raw`Pour l'asymptote, vérifie $f(x) = -x + \frac{1}{2} + \frac{9}{2(1-2x)}$.`
      ],
      solution: String.raw`**1.** $1 - 2x \neq 0 \iff x \neq \frac{1}{2}$, donc $D_f = \mathbb{R} \setminus \{\frac{1}{2}\} = ]-\infty, \frac{1}{2}[ \cup ]\frac{1}{2}, +\infty[$.

**2.** $D_f$ n'est pas symétrique par rapport à $0$ ($-\frac{1}{2} \in D_f$ mais $\frac{1}{2} \notin D_f$) : $f$ n'est ni paire ni impaire. Elle n'est pas périodique car $D_f$ ne contient qu'une seule valeur interdite (si $T > 0$ était période, $\frac{1}{2} + T$ serait aussi interdit).

**3.** Rationnelle donc dérivable sur $D_f$ :
$$f'(x) = \frac{(4x - 2)(1 - 2x) - (2x^2 - 2x + 5)(-2)}{(1 - 2x)^2} = \frac{-4x^2 + 4x + 8}{(1 - 2x)^2} = \frac{-4(x + 1)(x - 2)}{(1 - 2x)^2}.$$

**4.** Signe de $f'$ : négatif sur $]-\infty, -1[$, nul en $-1$, positif sur $]-1, \frac{1}{2}[$ et $]\frac{1}{2}, 2[$, nul en $2$, négatif sur $]2, +\infty[$.
- Extrema locaux : $f(-1) = 3$ (minimum local sur $]-\infty, \frac{1}{2}[$) et $f(2) = -3$ (maximum local sur $]\frac{1}{2}, +\infty[$).
- Limites : $\lim_{-\infty} f = +\infty$, $\lim_{(1/2)^-} f = +\infty$, $\lim_{(1/2)^+} f = -\infty$, $\lim_{+\infty} f = -\infty$.

**5.** Pour tout $x \in D_f$, $f(x) - \left(-x + \frac{1}{2}\right) = \frac{9}{2(1 - 2x)} \xrightarrow[x \to +\infty]{} 0$.
La droite d'équation **$y = -x + \frac{1}{2}$** est donc asymptote oblique en $+\infty$ (et en $-\infty$).`
    },
    {
      id: "ct25-ex4",
      title: "CT 15 janv. 2025 — Ex. 4 : Double IPP & changement $t \\mapsto t^2$",
      session: "CT 2024-25",
      year: "2024-2025",
      theme: "Intégration",
      chapters: ["8"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-CT-2024-25.pdf",
      statement: String.raw`1. (Cours) Énoncer la formule d'IPP avec ses hypothèses.
2. À l'aide d'IPP, calculer $I = \displaystyle \int_0^{\pi/2} (x^2 + x + 1)\sin(x)\,dx$.
3. Pour $x \in \mathbb{R}$, on pose $f(x) = x\sqrt{1 + x^2}$ et $F(x) = \displaystyle \int_0^x f(t)\,dt$.
   (a) (Cours) Définir une primitive de $f$ et justifier pourquoi $F$ est une primitive de $f$.
   (b) Calculer $F(x)$ par le changement de variable $u = t^2$.`,
      hints: [
        String.raw`Q2 : deux IPP successives en dérivant le polynôme ($x^2+x+1 \to 2x+1 \to 2$) font tomber l'intégrale à $2\int_0^{\pi/2}\sin x\,dx = 2$.`
      ],
      solution: String.raw`**1.** Soient $u, v : [a, b] \to \mathbb{R}$ de **classe $\mathcal{C}^1$ sur $[a, b]$**. Alors $\int_a^b u(t)v'(t)\,dt = [u(t)v(t)]_a^b - \int_a^b u'(t)v(t)\,dt$.

**2.** 1re IPP ($u(x) = x^2+x+1$, $v'(x) = \sin x$, $v(x) = -\cos x$, $\mathcal{C}^1$ sur $[0, \pi/2]$) :
$$I = \bigl[-(x^2 + x + 1)\cos x\bigr]_0^{\pi/2} + \int_0^{\pi/2} (2x + 1)\cos(x)\,dx = 1 + \int_0^{\pi/2} (2x + 1)\cos(x)\,dx.$$
2e IPP ($u_2(x) = 2x+1$, $v_2'(x) = \cos x$, $v_2(x) = \sin x$, $\mathcal{C}^1$ sur $[0, \pi/2]$) :
$$\int_0^{\pi/2} (2x + 1)\cos(x)\,dx = \bigl[(2x + 1)\sin x\bigr]_0^{\pi/2} - 2\int_0^{\pi/2} \sin(x)\,dx = (\pi + 1) - 2\bigl[-\cos x\bigr]_0^{\pi/2} = \pi - 1.$$
Donc $I = 1 + (\pi - 1) =$ **$\pi$**.

**3. (a)** $F$ est une primitive de $f$ sur $\mathbb{R}$ si $F$ est dérivable sur $\mathbb{R}$ et $F' = f$. Comme $f$ est continue sur $\mathbb{R}$ et $0 \in \mathbb{R}$, le théorème fondamental assure que $F(x) = \int_0^x f(t)\,dt$ est l'unique primitive de $f$ nulle en $0$.
**(b)** Posons $u = \varphi(t) = t^2$ ($\mathcal{C}^1$, $du = 2t\,dt$, bornes $0 \mapsto 0$ et $x \mapsto x^2$) :
$$F(x) = \frac{1}{2}\int_0^{x^2} \sqrt{1 + u}\,du = \frac{1}{2}\left[\frac{2}{3}(1 + u)^{3/2}\right]_0^{x^2} = \frac{1}{3}\bigl((1 + x^2)^{3/2} - 1\bigr).$$`
    },

    /* --- Session 2 2025-26 (17 juin 2026) --- */
    {
      id: "s26-ex1-2",
      title: "Session 2 (17 juin 2026) — Ex. 1 & 2 : Conjugué & $1-\\cos x \\le x^2/2$",
      session: "Session 2 2025-26",
      year: "2025-2026",
      theme: "Limites & Dérivabilité",
      chapters: ["4", "5", "8"],
      points: "6 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-session2-2025-26.pdf",
      statement: String.raw`**Ex. 1 (2 pts)** Déterminer $\displaystyle \lim_{x \to +\infty} \frac{1}{\sqrt{x^2 + 1} - \sqrt{x^2 + 2}}$.
**Ex. 2 (4 pts)**
1. Montrer que pour tout $t \ge 0$, $\sin(t) \le t$.
2. Calculer $\displaystyle \int_0^x \sin(t)\,dt$, puis montrer que pour tout $x \ge 0$, $0 \le 1 - \cos(x) \le \dfrac{x^2}{2}$.
3. En déduire $\displaystyle \lim_{x \to 0^+} \frac{x}{1 - \cos(x)}$.`,
      hints: [
        String.raw`Ex. 1 : multiplie numérateur et dénominateur par $\sqrt{x^2+1}+\sqrt{x^2+2}$.`,
        String.raw`Ex. 2 : pose $g(t) = t - \sin(t)$ sur $[0, +\infty[$, puis intègre $\sin(t) \le t$ entre $0$ et $x \ge 0$.`
      ],
      solution: String.raw`**Ex. 1 :** Pour tout réel $x$, $\sqrt{x^2 + 1} + \sqrt{x^2 + 2} > 0$, donc :
$$\frac{1}{\sqrt{x^2 + 1} - \sqrt{x^2 + 2}} = \frac{\sqrt{x^2 + 1} + \sqrt{x^2 + 2}}{(x^2 + 1) - (x^2 + 2)} = -\bigl(\sqrt{x^2 + 1} + \sqrt{x^2 + 2}\bigr) \xrightarrow[x \to +\infty]{} -\infty.$$

**Ex. 2 :**
1. Posons $g(t) = t - \sin(t)$ sur $[0, +\infty[$. $g$ est dérivable et $g'(t) = 1 - \cos(t) \ge 0$. Comme $[0, +\infty[$ est un intervalle, $g$ est croissante sur $[0, +\infty[$, donc pour tout $t \ge 0$, $g(t) \ge g(0) = 0$, soit $\sin(t) \le t$.
2. $\int_0^x \sin(t)\,dt = [-\cos t]_0^x = 1 - \cos(x)$. Pour $x \ge 0$, par positivité de l'intégrale appliquée à $\sin(t) \le t$ sur $[0, x]$ :
$$1 - \cos(x) = \int_0^x \sin(t)\,dt \le \int_0^x t\,dt = \frac{x^2}{2}.$$
Et comme $\cos(x) \le 1$, on a bien $0 \le 1 - \cos(x) \le \frac{x^2}{2}$.
3. Pour $x \in ]0, 2\pi[$, $0 < 1 - \cos(x) \le \frac{x^2}{2} \implies \frac{1}{1-\cos(x)} \ge \frac{2}{x^2} \implies \frac{x}{1-\cos(x)} \ge \frac{2}{x} \xrightarrow[x \to 0^+]{} +\infty$. Par comparaison, la limite vaut **$+\infty$**.`
    },
    {
      id: "s26-ex3",
      title: "Session 2 (17 juin 2026) — Ex. 3 : Bijection $\\ln(1 - \\sin x)$",
      session: "Session 2 2025-26",
      year: "2025-2026",
      theme: "Bijections & Réciproques",
      chapters: ["7"],
      points: "4 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-session2-2025-26.pdf",
      statement: String.raw`Soit $f(x) = \ln(1 - \sin(x))$ sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right[$.
1. Vérifier que $f$ est bien définie sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right[$.
2. Déterminer $I = f\!\left(\left[-\frac{\pi}{2}, \frac{\pi}{2}\right[\right)$.
3. Montrer que $f$ est injective, puis bijective de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right[$ sur $I$, et donner $f^{-1}$.
4. Déterminer le domaine de dérivabilité de $f^{-1}$ et calculer $(f^{-1})'(x)$.`,
      hints: [
        String.raw`Attention à la borne ouverte $x = \ln 2$ pour la dérivabilité de $f^{-1}(x) = \arcsin(1 - e^x)$ !`
      ],
      solution: String.raw`**1.** Pour $x \in [-\frac{\pi}{2}, \frac{\pi}{2}[$, on a $-1 \le \sin(x) < 1 \implies 0 < 1 - \sin(x) \le 2$. L'argument du $\ln$ est strictement positif, donc $f$ est bien définie.

**2.** $\sin$ est continue strictement croissante de $[-\frac{\pi}{2}, \frac{\pi}{2}[$ sur $[-1, 1[$, donc $1 - \sin$ est continue strictement décroissante sur $]0, 2]$. En composant par $\ln$ (continue strictement croissante), $f$ est continue strictement décroissante et $I = \left]\lim_{x \to (\pi/2)^-} f(x),\; f(-\frac{\pi}{2})\right] = ]-\infty, \ln 2]$.

**3.** Étant strictement décroissante sur l'intervalle $[-\frac{\pi}{2}, \frac{\pi}{2}[$, $f$ est injective (et surjective sur $I$), donc bijective sur $I$.
Pour $y \in ]-\infty, \ln 2]$ et $x \in [-\frac{\pi}{2}, \frac{\pi}{2}[$ : $\ln(1-\sin x) = y \iff \sin x = 1 - e^y \iff x = \arcsin(1 - e^y)$ (car $1 - e^y \in [-1, 1[$). Donc **$f^{-1}(x) = \arcsin(1 - e^x)$**.

**4.** Pour $x \in ]-\infty, \ln 2]$, $1 - e^x \in ]-1, 1[ \iff x < \ln 2$. Donc $f^{-1}$ est dérivable sur **$]-\infty, \ln 2[$** (ouvert en $\ln 2$ !), et par composition :
$$(f^{-1})'(x) = \frac{-e^x}{\sqrt{1 - (1 - e^x)^2}} = \frac{-e^x}{\sqrt{2e^x - e^{2x}}}.$$`
    },
    {
      id: "s26-ex4",
      title: String.raw`Session 2 (17 juin 2026) — Ex. 4 : Étude de $\frac{\ln x}{x} = \frac{1}{4}$`,
      session: "Session 2 2025-26",
      year: "2025-2026",
      theme: "Étude de fonctions",
      chapters: ["6", "7"],
      points: "5 pts",
      difficulty: "Facile",
      pdfUrl: "../Exam/SPUM100-session2-2025-26.pdf",
      statement: String.raw`On considère $f(x) = \dfrac{\ln(x)}{x}$.
1. Domaine de définition et limites en $0^+$ et $+\infty$.
2. Dérivabilité, calcul de $f'(x)$, variations et tableau de variations.
3. Montrer que l'équation $\dfrac{\ln(x)}{x} = \dfrac{1}{4}$ admet exactement deux solutions sur $]0, +\infty[$.`,
      hints: [
        String.raw`Compare $\frac{1}{4}$ au maximum $f(e) = \frac{1}{e}$ (comme $e \approx 2{,}718 < 4$, on a $0 < \frac{1}{4} < \frac{1}{e}$).`
      ],
      solution: String.raw`**1.** $D_f = ]0, +\infty[$. En $0^+$ : $\ln x \to -\infty$ et $1/x \to +\infty$, donc $\lim_{x \to 0^+} f(x) = -\infty$. En $+\infty$ : par croissances comparées, $\lim_{x \to +\infty} f(x) = 0$.

**2.** $f$ est dérivable sur $]0, +\infty[$ par quotient, et $f'(x) = \dfrac{1 - \ln(x)}{x^2}$.
Comme $x^2 > 0$, $f'(x)$ est du signe de $1 - \ln(x)$ : positif sur $]0, e[$, nul en $e$, négatif sur $]e, +\infty[$.
Donc $f$ est strictement croissante sur $]0, e]$ et strictement décroissante sur $[e, +\infty[$, avec un maximum global $f(e) = \frac{1}{e}$.

**3.** Comme $e < 4$, on a $0 < \frac{1}{4} < \frac{1}{e}$ :
- Sur $]0, e]$, $f$ est continue et strictement croissante, de limite $-\infty$ en $0^+$ et de valeur $\frac{1}{e}$ en $e$. D'après le théorème de la bijection, elle réalise une bijection sur $]-\infty, \frac{1}{e}]$. Comme $\frac{1}{4}$ appartient à $]-\infty, \frac{1}{e}[$, l'équation admet **une unique solution** dans $]0, e[$.
- Sur $[e, +\infty[$, $f$ est continue et strictement décroissante, de valeur $\frac{1}{e}$ en $e$ et de limite $0$ en $+\infty$. Elle réalise une bijection sur $]0, \frac{1}{e}]$. Comme $\frac{1}{4} \in ]0, \frac{1}{e}[$, l'équation admet **une unique solution** dans $]e, +\infty[$.
Au total, l'équation admet **exactement deux solutions** sur $]0, +\infty[$.`
    },
    {
      id: "s26-ex5",
      title: "Session 2 (17 juin 2026) — Ex. 5 : $\\int_0^1 x^3\\ln(1+x)\\,dx$ & $u = x^2$",
      session: "Session 2 2025-26",
      year: "2025-2026",
      theme: "Intégration",
      chapters: ["8"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-session2-2025-26.pdf",
      statement: String.raw`Soit $I = \displaystyle \int_0^1 x^3 \ln(1 + x)\,dx$.
1. Par IPP, montrer que $I = \dfrac{\ln 2}{4} - \dfrac{1}{4}\displaystyle \int_0^1 \frac{x^4}{1 + x}\,dx$.
2. Vérifier que pour tout $x \neq -1$, $\dfrac{x^4}{1 + x} = x^3 - x^2 + x - 1 + \dfrac{1}{1 + x}$.
3. Calculer $J = \displaystyle \int_0^1 \frac{x^4}{1 + x}\,dx$, puis en déduire $I$.
4. Par le changement de variable $u = x^2$, calculer $K = \displaystyle \int_0^1 x^7 \ln(1 + x^2)\,dx$.`,
      hints: [
        String.raw`Pour (2), développe $(x^3 - x^2 + x - 1)(1 + x) + 1$ (somme télescopique !).`
      ],
      solution: String.raw`**1.** On pose $u(x) = \ln(1+x)$ et $v'(x) = x^3$ ($v(x) = \frac{x^4}{4}$), de classe $\mathcal{C}^1$ sur $[0, 1]$ :
$$I = \left[\frac{x^4}{4}\ln(1+x)\right]_0^1 - \frac{1}{4}\int_0^1 \frac{x^4}{1 + x}\,dx = \frac{\ln 2}{4} - \frac{1}{4}J.$$

**2.** Pour tout réel $x$, $(x^3 - x^2 + x - 1)(1 + x) + 1 = (x^4 - 1) + 1 = x^4$. En divisant par $1 + x \neq 0$, on obtient l'identité annoncée.

**3.** $J = \left[\frac{x^4}{4} - \frac{x^3}{3} + \frac{x^2}{2} - x + \ln(1 + x)\right]_0^1 = \frac{1}{4} - \frac{1}{3} + \frac{1}{2} - 1 + \ln(2) = \ln(2) - \frac{7}{12}$.
Donc $I = \frac{\ln 2}{4} - \frac{1}{4}\left(\ln 2 - \frac{7}{12}\right) =$ **$\dfrac{7}{48}$**.

**4.** Posons $u = \varphi(x) = x^2$ ($\mathcal{C}^1$ sur $[0, 1]$, $du = 2x\,dx$, bornes $0 \mapsto 0$ et $1 \mapsto 1$, $x^6 = u^3$) :
$$K = \frac{1}{2}\int_0^1 x^6 \ln(1+x^2)\cdot 2x\,dx = \frac{1}{2}\int_0^1 u^3\ln(1+u)\,du = \frac{1}{2}I = \frac{7}{96}.$$`
    },

    /* --- Session 2 2024-25 (20 juin 2025) --- */
    {
      id: "s25-ex2",
      title: "Session 2 (20 juin 2025) — Ex. 2 : $\\arcsin$ & encadrement",
      session: "Session 2 2024-25",
      year: "2024-2025",
      theme: "Limites & Dérivabilité",
      chapters: ["4", "7"],
      points: "5 pts",
      difficulty: "Moyen",
      pdfUrl: "../Exam/SPUM100-examen-session2-2024-25.pdf",
      statement: String.raw`1. (Cours) Rappeler la définition de la fonction $\arcsin$.
2. Pour $x > 0$, on pose $f(x) = \dfrac{3x + 2\arcsin(e^{-x})}{x + 1}$. Montrer que $|f(x) - 3| \le \dfrac{\pi + 3}{x}$ puis en déduire $\lim_{x \to +\infty} f(x)$.
3. Déterminer $\displaystyle \lim_{x \to +\infty} \bigl(\sqrt{x + 3} - \sqrt{x^2 + 2}\bigr)$ et $\displaystyle \lim_{x \to +\infty} \frac{\ln(x) - e^x}{x^4 + e^{2x}}$.`,
      hints: [
        String.raw`Q2 : calcule $f(x) - 3 = \frac{2\arcsin(e^{-x}) - 3}{x + 1}$ et majore $|\arcsin(u)| \le \frac{\pi}{2}$ !`
      ],
      solution: String.raw`**1.** $\arcsin : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$ est la bijection réciproque de $\sin|_{[-\pi/2, \pi/2]} : [-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$.

**2.** Pour tout $x > 0$, $e^{-x} \in ]0, 1[$, donc $\arcsin(e^{-x}) \in ]0, \frac{\pi}{2}[$. De plus :
$$|f(x) - 3| = \left|\frac{2\arcsin(e^{-x}) - 3}{x + 1}\right| \le \frac{2|\arcsin(e^{-x})| + 3}{x + 1} \le \frac{\pi + 3}{x + 1} \le \frac{\pi + 3}{x}.$$
Comme $\lim_{x \to +\infty} \frac{\pi + 3}{x} = 0$, par le corollaire du théorème des gendarmes, **$\lim_{x \to +\infty} f(x) = 3$**.

**3.**
- $\sqrt{x+3} - \sqrt{x^2+2} = x\left(\sqrt{\frac{1}{x} + \frac{3}{x^2}} - \sqrt{1 + \frac{2}{x^2}}\right) \xrightarrow[x \to +\infty]{} (+\infty) \times (-1) =$ **$-\infty$**.
- En factorisant par $e^{2x}$ : $\dfrac{\frac{\ln x}{e^{2x}} - \frac{1}{e^x}}{\frac{x^4}{e^{2x}} + 1} \xrightarrow[x \to +\infty]{} \dfrac{0 - 0}{0 + 1} =$ **$0$**.`
    },
    {
      id: "s25-ex4",
      title: "Session 2 (20 juin 2025) — Ex. 4 : Décomposition & $\\int_1^3 x^2\\ln x\\,dx$",
      session: "Session 2 2024-25",
      year: "2024-2025",
      theme: "Intégration",
      chapters: ["8"],
      points: "5 pts",
      difficulty: "Facile",
      pdfUrl: "../Exam/SPUM100-examen-session2-2024-25.pdf",
      statement: String.raw`1. (Cours) Rappeler la définition d'une primitive d'une fonction $f$.
2. Trouver un polynôme $P$ et un réel $c$ tels que $2x^3 + 5x^2 + 4x - 2 = P(x)(x + 1)^2 + c$ pour tout réel $x$.
3. En déduire une primitive sur $]-1, +\infty[$ de $f(x) = \dfrac{2x^3 + 5x^2 + 4x - 2}{(x + 1)^2}$.
4. Par IPP, calculer $\displaystyle \int_1^3 x^2 \ln(x)\,dx$.`,
      hints: [
        String.raw`Cherche $P(x) = 2x + b$ puis développe $(2x + b)(x^2 + 2x + 1) + c$.`
      ],
      solution: String.raw`**1.** $F : I \to \mathbb{R}$ est une primitive de $f : I \to \mathbb{R}$ sur l'intervalle $I$ si $F$ est dérivable sur $I$ et $F' = f$.

**2.** $(2x + 1)(x + 1)^2 = (2x + 1)(x^2 + 2x + 1) = 2x^3 + 5x^2 + 4x + 1$.
Donc $2x^3 + 5x^2 + 4x - 2 = (2x + 1)(x + 1)^2 - 3$ : **$P(x) = 2x + 1$** et **$c = -3$**.

**3.** Sur $]-1, +\infty[$, $f(x) = 2x + 1 - \dfrac{3}{(x + 1)^2}$. Une primitive est **$F(x) = x^2 + x + \dfrac{3}{x + 1}$**.

**4.** On pose $u(x) = \ln(x)$ et $v'(x) = x^2$ ($v(x) = \frac{x^3}{3}$), de classe $\mathcal{C}^1$ sur $[1, 3]$ :
$$\int_1^3 x^2\ln(x)\,dx = \left[\frac{x^3}{3}\ln(x)\right]_1^3 - \frac{1}{3}\int_1^3 x^2\,dx = 9\ln(3) - \frac{1}{9}(27 - 1) = 9\ln(3) - \frac{26}{9}.$$`
    },

    /* --- Partiel 2025-26 (3 novembre 2025) --- */
    {
      id: "p25-ex3-4",
      title: "Partiel 3 nov. 2025 — Ex. 3 & 4 : Monotonie sans dérivée & continuité en $0$",
      session: "Partiel 2025-26",
      year: "2025-2026",
      theme: "Limites & Dérivabilité",
      chapters: ["2", "3", "4"],
      points: "Socle",
      difficulty: "Moyen",
      pdfUrl: "../Exam/Partiel_2025-2026.pdf",
      statement: String.raw`**Ex. 3 :** Pour $f(x) = \ln(1 + \cos(x)^2)$, montrer sans dérivée que $f$ est strictement décroissante sur $[0, \pi/2]$ et strictement croissante sur $[\pi/2, \pi]$.
**Ex. 4 :** Soit $g(x) = x^2 \sin(1/x)\ln(x)$ si $x > 0$, $0$ si $x = 0$, et $2^x e^{1/x}$ si $x < 0$.
1. Calculer $\lim_{x \to 0^+} g(x)$ par encadrement et $\lim_{x \to 0^-} g(x)$.
2. $g$ est-elle continue en $0$ ?`,
      hints: [
        String.raw`Ex. 4 : pour $x > 0$ petit ($x \in ]0, 1[$), attention au signe de $\ln(x) < 0$ ! Utilise la valeur absolue $|g(x)| \le x^2 |\ln x|$.`
      ],
      solution: String.raw`**Ex. 3 :**
- Sur $[0, \pi/2]$, $\cos$ est strictement décroissante à valeurs dans $[0, 1]$ ; $u \mapsto u^2$ est strictement croissante sur $[0, 1]$, donc $x \mapsto 1 + \cos^2(x)$ est strictement décroissante à valeurs dans $[1, 2]$ ; $\ln$ est strictement croissante sur $[1, 2]$. Par composition, $f$ est **strictement décroissante sur $[0, \pi/2]$**.
- Sur $[\pi/2, \pi]$, $\cos$ est strictement décroissante à valeurs dans $[-1, 0]$ ; $u \mapsto u^2$ est strictement **décroissante** sur $[-1, 0]$, donc $1 + \cos^2(x)$ est strictement **croissante** sur $[1, 2]$ ; puis $\ln$ conserve le sens. Donc $f$ est **strictement croissante sur $[\pi/2, \pi]$**.

**Ex. 4 :**
1. Pour $x > 0$ : $|g(x)| = x^2 |\sin(1/x)| |\ln(x)| \le x^2 |\ln(x)| = |x^2 \ln(x)| \xrightarrow[x \to 0^+]{} 0$ (croissances comparées). Par les gendarmes, $\lim_{x \to 0^+} g(x) = 0$.
   Pour $x < 0$ : $2^x = e^{x\ln 2} \xrightarrow[x \to 0^-]{} 1$, et $\frac{1}{x} \xrightarrow[x \to 0^-]{} -\infty$, donc $e^{1/x} \to 0$. Par produit, $\lim_{x \to 0^-} g(x) = 0$.
2. On a $\lim_{x \to 0^-} g(x) = \lim_{x \to 0^+} g(x) = 0 = g(0)$ : **$g$ est continue en $0$**.`
    },

    /* --- Sélection BDE U.N.S.A. compatible SPUM100 --- */
    {
      id: "bde17-ex5",
      title: "BDE U.N.S.A. Janv. 2017 — Ex. 5 : Rolle & discussion paramétrique",
      session: "BDE (au programme)",
      year: "2016-2017",
      theme: "Bijections & Réciproques",
      chapters: ["5", "7"],
      points: "3 pts",
      difficulty: "Difficile",
      pdfUrl: "../Exam/Annales_Moodle/Analyse_L1_2016-2017_Examen_12Janv2017_BDE.pdf",
      statement: String.raw`1. Énoncer le théorème de Rolle.
2. Montrer que, pour tout réel $\alpha$, l'équation $-x^3 + 6x + \alpha = 0$ ne peut pas avoir deux solutions dans $]0, 1[$.
3. Pour quelles valeurs de $\alpha$ n'a-t-elle **aucune** solution dans $]0, 1[$ ?
4. Pour quelles valeurs de $\alpha$ a-t-elle **une et une seule** solution dans $]0, 1[$ ?`,
      hints: [
        String.raw`Q2 : suppose par l'absurde deux solutions distinctes $a < b$ dans $]0, 1[$ et applique Rolle à $g(x) = -x^3 + 6x + \alpha$.`,
        String.raw`Q3–4 : détermine l'image $g(]0, 1[)$ en utilisant la stricte croissance de $g$.`
      ],
      solution: String.raw`**1. Théorème de Rolle :** soit $g : [a, b] \to \mathbb{R}$ ($a < b$) continue sur $[a, b]$, dérivable sur $]a, b[$, telle que $g(a) = g(b)$. Alors il existe $c \in ]a, b[$ tel que $g'(c) = 0$.

**2.** Posons $g(x) = -x^3 + 6x + \alpha$. Supposons par l'absurde qu'il existe deux solutions distinctes $a < b$ dans $]0, 1[$ : $g(a) = g(b) = 0$. Comme $g$ est polynomiale, elle est continue sur $[a, b]$ et dérivable sur $]a, b[$. Par le théorème de Rolle, il existe $c \in ]a, b[ \subset ]0, 1[$ tel que $g'(c) = 0$, soit $-3c^2 + 6 = 0 \implies c^2 = 2$. Or $c \in ]0, 1[ \implies c^2 < 1 < 2$ : **contradiction**.

**3 & 4.** Pour tout $x \in [0, 1]$, $g'(x) = 6 - 3x^2 \ge 3 > 0$, donc $g$ est continue et strictement croissante sur $[0, 1]$. Elle réalise donc une bijection de $]0, 1[$ sur $]g(0), g(1)[ = ]\alpha, 5 + \alpha[$.
- **Aucune solution** dans $]0, 1[ \iff 0 \notin ]\alpha, 5 + \alpha[ \iff$ **$\alpha \ge 0$ ou $\alpha \le -5$**.
- **Exactement une solution** dans $]0, 1[ \iff 0 \in ]\alpha, 5 + \alpha[ \iff$ **$-5 < \alpha < 0$**.`
    }
  ];

  /* ========================================================================
     3. 24 FLASHCARDS « QUESTIONS DE COURS & FORMULES RÉFLEXES »
     (Énoncés exacts conformes Nivoche / Rigot + consigne Dillinger)
     ======================================================================== */
  S.FLASHCARDS = [
    { id: "fc-1", ch: "Ch. 1", q: String.raw`Définition de l'image directe $f(A)$ et de l'image réciproque $f^{-1}(B)$`, a: String.raw`Soient $f : X \to Y$, $A \subset X$ et $B \subset Y$.
$f(A) = \{f(a) \in Y \mid a \in A\} = \{y \in Y \mid \exists a \in A,\; y = f(a)\}$.
$f^{-1}(B) = \{x \in X \mid f(x) \in B\}$.` },
    { id: "fc-2", ch: "Ch. 1", q: String.raw`Règle d'inclusion pour $f(A \cap B)$ et $f^{-1}(C \cap D)$`, a: String.raw`$f(A \cap B) \subset f(A) \cap f(B)$ (inclusion simple en général !).
$f(A \cup B) = f(A) \cup f(B)$, $f^{-1}(C \cup D) = f^{-1}(C) \cup f^{-1}(D)$ et $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$.` },
    { id: "fc-3", ch: "Ch. 1", q: String.raw`Distinction entre « application » et « fonction » (Nivoche)`, a: String.raw`Une application $f : X \to Y$ a pour domaine $D_f = X$. Une fonction $f$ de $X$ dans $Y$ a pour domaine $D_f = \{x \in X \mid f(x) \text{ est bien défini}\} \subset X$.` },
    { id: "fc-4", ch: "Ch. 2", q: String.raw`Définition de « $f$ est paire / impaire »`, a: String.raw`$D_f$ doit être symétrique par rapport à $0$ (si $x \in D_f$, alors $-x \in D_f$).
Paire : $\forall x \in D_f,\; f(-x) = f(x)$. Impaire : $\forall x \in D_f,\; f(-x) = -f(x)$.` },
    { id: "fc-5", ch: "Ch. 2", q: String.raw`Définition de « $f : \mathbb{R} \to \mathbb{R}$ est périodique »`, a: String.raw`Il existe un réel strictement positif $T > 0$ tel que, pour tout réel $x$, $f(x + T) = f(x)$. (Sur un domaine $I \neq \mathbb{R}$, ajouter $x + T \in I$ et $x - T \in I$.)` },
    { id: "fc-6", ch: "Ch. 2", q: String.raw`Différence entre majorant $M$ et maximum de $f$ sur $I$`, a: String.raw`$M$ est un majorant si $\forall x \in I,\; f(x) \le M$. C'est un **maximum** si de plus $\exists x_0 \in I,\; f(x_0) = M$ (le majorant est atteint).` },
    { id: "fc-7", ch: "Ch. 3", q: String.raw`Définition de $a^x$ ($a > 0$) et de $x^a$ ($x > 0$)`, a: String.raw`Pour tout $a > 0$ et tout $x \in \mathbb{R}$ : $a^x = \exp(x \ln a) = e^{x\ln a}$.
Pour tout $x > 0$ et tout $a \in \mathbb{R}$ : $x^a = \exp(a \ln x) = e^{a\ln x}$.` },
    { id: "fc-8", ch: "Ch. 4", q: String.raw`Définition $\varepsilon/\delta$ de $\lim_{x \to a} f(x) = \ell$ ($f : I \to \mathbb{R}$)`, a: String.raw`$\forall \varepsilon > 0,\; \exists \delta > 0,\; \forall x \in I \cap ]a - \delta, a + \delta[,\; |f(x) - \ell| < \varepsilon$.` },
    { id: "fc-9", ch: "Ch. 4", q: String.raw`Condition de continuité de $f$ en un point $a \in I$`, a: String.raw`$f$ est continue en $a$ si $\lim_{x \to a} f(x) = f(a)$, ce qui équivaut à $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$.` },
    { id: "fc-10", ch: "Ch. 4", q: String.raw`Les 4 formules de croissances comparées ($a > 0$)`, a: String.raw`$\lim_{+\infty} \frac{e^x}{x^a} = +\infty$, $\quad \lim_{-\infty} |x|^a e^x = 0$,
$\lim_{+\infty} \frac{\ln x}{x^a} = 0$, $\quad \lim_{0^+} x^a \ln x = 0$.` },
    { id: "fc-11", ch: "Ch. 4", q: String.raw`Énoncé du théorème des gendarmes`, a: String.raw`Si $f(x) \le g(x) \le h(x)$ au voisinage de $a$ et si $\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = \ell$, alors $g$ admet une limite en $a$ et $\lim_{x \to a} g(x) = \ell$.` },
    { id: "fc-12", ch: "Ch. 4", q: String.raw`Énoncé du TVI et du théorème des bornes`, a: String.raw`**TVI :** $I$ intervalle, $f : I \to \mathbb{R}$ continue, $a < b$ dans $I$, $\ell$ compris entre $f(a)$ et $f(b)$ $\implies \exists c \in [a, b],\; f(c) = \ell$.
**Bornes :** $f : [a, b] \to \mathbb{R}$ continue $\implies f$ est bornée et atteint ses bornes.` },
    { id: "fc-13", ch: "Ch. 5", q: String.raw`Définition du nombre dérivé $f'(a)$ et tangente en $a$`, a: String.raw`$f$ est dérivable en $a$ si $\lim_{x \to a} \frac{f(x)-f(a)}{x-a} = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$ existe et est un nombre réel fini, noté $f'(a)$. Tangente : $y = f'(a)(x - a) + f(a)$.` },
    { id: "fc-14", ch: "Ch. 5", q: String.raw`Énoncé exact du théorème de Rolle`, a: String.raw`Soient $a < b$ deux réels et $f : [a, b] \to \mathbb{R}$ continue sur $[a, b]$, dérivable sur $]a, b[$, telle que $f(a) = f(b)$. Alors il existe $c \in ]a, b[$ tel que $f'(c) = 0$.` },
    { id: "fc-15", ch: "Ch. 5", q: String.raw`Énoncé exact du TAF et de l'IAF`, a: String.raw`Soit $f : [a, b] \to \mathbb{R}$ continue sur $[a, b]$ et dérivable sur $]a, b[$.
**TAF :** $\exists c \in ]a, b[,\; \frac{f(b)-f(a)}{b-a} = f'(c)$.
**IAF :** si $|f'(x)| \le M$ sur $]a, b[$, alors $|f(b)-f(a)| \le M|b-a|$.` },
    { id: "fc-16", ch: "Ch. 5", q: String.raw`Énoncé du théorème de Fermat (Nivoche)`, a: String.raw`Soit $f : ]a, b[ \to \mathbb{R}$ dérivable sur $]a, b[$ et $c \in ]a, b[$. Si $f$ admet un extremum local en $c$, alors $f'(c) = 0$.` },
    { id: "fc-17", ch: "Ch. 6", q: String.raw`Caractérisation d'une asymptote oblique $y = ax + b$ en $\pm\infty$`, a: String.raw`$\lim_{x \to \pm\infty} (f(x) - (ax + b)) = 0$, ce qui équivaut à $a = \lim_{x \to \pm\infty} \frac{f(x)}{x}$ et $b = \lim_{x \to \pm\infty} (f(x) - ax)$ (avec $a, b \in \mathbb{R}$).` },
    { id: "fc-18", ch: "Ch. 7", q: String.raw`Définitions de injective, surjective, bijective ($f : E \to F$)`, a: String.raw`**Injective :** $\forall x_1, x_2 \in E,\; f(x_1)=f(x_2) \implies x_1=x_2$ (au plus 1 antécédent).
**Surjective :** $\forall y \in F,\; \exists x \in E,\; y=f(x)$ (au moins 1).
**Bijective :** injective et surjective (exactement 1).` },
    { id: "fc-19", ch: "Ch. 7", q: String.raw`Théorème de la bijection (sur $[a, b]$ et $]a, b[$)`, a: String.raw`Si $f$ est continue et strictement croissante (resp. décroissante) sur $]a, b[$, elle réalise une bijection sur $]\lim_a f, \lim_b f[$ (resp. $]\lim_b f, \lim_a f[$), et $f^{-1}$ est continue et de même monotonie stricte.` },
    { id: "fc-20", ch: "Ch. 7", q: String.raw`Théorème de dérivabilité de $f^{-1}$`, a: String.raw`Soit $f : I \to \mathbb{R}$ strictement monotone et dérivable sur l'intervalle $I$ telle que $f'(x) \neq 0$ pour tout $x \in I$. Alors $f^{-1} : f(I) \to I$ est dérivable sur $f(I)$ et $(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}$.` },
    { id: "fc-21", ch: "Ch. 7", q: String.raw`Définitions, domaines et dérivées de $\arcsin$, $\arccos$, $\arctan$`, a: String.raw`$\arcsin : [-1,1] \to [-\frac{\pi}{2},\frac{\pi}{2}]$, dérivée $\frac{1}{\sqrt{1-x^2}}$ sur $]-1,1[$.
$\arccos : [-1,1] \to [0,\pi]$, dérivée $\frac{-1}{\sqrt{1-x^2}}$ sur $]-1,1[$.
$\arctan : \mathbb{R} \to ]-\frac{\pi}{2},\frac{\pi}{2}[$, dérivée $\frac{1}{1+x^2}$ sur $\mathbb{R}$.` },
    { id: "fc-22", ch: "Ch. 8", q: String.raw`Définition d'une primitive et Théorème fondamental`, a: String.raw`$F$ est primitive de $f$ sur $I$ si $F$ est dérivable sur $I$ et $F' = f$.
Si $f$ est continue sur $I$ et $a \in I$, alors $x \mapsto \int_a^x f(t)\,dt$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.` },
    { id: "fc-23", ch: "Ch. 8", q: String.raw`Formule exacte d'intégration par parties (IPP) et hypothèses`, a: String.raw`Soient $u, v : I \to \mathbb{R}$ de **classe $\mathcal{C}^1$** sur $I$ et $a, b \in I$. Alors :
$$\int_a^b u(t)v'(t)\,dt = [u(t)v(t)]_a^b - \int_a^b u'(t)v(t)\,dt.$$` },
    { id: "fc-24", ch: "Ch. 8", q: String.raw`Formule de changement de variable et hypothèses (SPUM100)`, a: String.raw`Soient $f : I \to \mathbb{R}$ **continue**, $\varphi : J \to I$ de **classe $\mathcal{C}^1$** sur $J$, et $a, b \in J$. Alors :
$$\int_a^b f(\varphi(x))\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(t)\,dt.$$` }
  ];

  /* ========================================================================
     4. CHECK-LIST & 2 EXAMENS BLANCS CHRONOMÉTRÉS (2h — /20)
     ======================================================================== */
  S.MOCK_CHECKLIST = [
    "Chaque variable ($x, y, t, c, \\varepsilon, \\delta$) est introduite par « Soit… », « Pour tout… » ou « On pose… ».",
    "Zéro symbole logique ($\\forall, \\exists, \\in$) à la place d'un verbe au milieu d'une phrase en français.",
    "Absence totale de la notation bannie $(f(x))'$ (toujours $f'(x)$ ou fonction nommée).",
    "Crochets ouverts pour $D_{f'}$ là où une racine s'annule ou où $\\arcsin/\\arccos$ atteint $\\pm 1$.",
    "Hypothèses exactes de Rolle / TAF : continue sur le **fermé** $[a, b]$ et dérivable sur l'**ouvert** $]a, b[$.",
    "Mot « intervalle » cité avant de conclure « $f$ constante » ou « $f$ monotone » à partir du signe de $f'$.",
    "Hypothèse **classe $\\mathcal{C}^1$** citée avant chaque IPP et chaque changement de variable, avec **bornes modifiées**.",
    "Questions de cours rédigées au mot près du cours (sans exemple inutile si non demandé)."
  ];

  S.MOCK_EXAMS = [
    {
      id: "ct-2026-01",
      title: "Examen Blanc n°1 — CT 6 janvier 2026",
      subtitle: "4 exercices × 5 pts · Durée : 2h · Sans document ni calculatrice",
      exercises: [
        {
          id: "m1-ex1", title: "Exercice 1 — Limites, encadrement & dérivabilité", points: 5,
          statement: S.ANNALES_EXERCISES[0].statement,
          solution: S.ANNALES_EXERCISES[0].solution
        },
        {
          id: "m1-ex2", title: "Exercice 2 — Injectivité, périodicité & bijection réciproque", points: 5,
          statement: S.ANNALES_EXERCISES[1].statement,
          solution: S.ANNALES_EXERCISES[1].solution
        },
        {
          id: "m1-ex3", title: "Exercice 3 — Étude complète du coût moyen", points: 5,
          statement: S.ANNALES_EXERCISES[2].statement,
          solution: S.ANNALES_EXERCISES[2].solution
        },
        {
          id: "m1-ex4", title: "Exercice 4 — Intégration (IPP + changement de variable)", points: 5,
          statement: S.ANNALES_EXERCISES[3].statement,
          solution: S.ANNALES_EXERCISES[3].solution
        }
      ]
    },
    {
      id: "ct-2025-01",
      title: "Examen Blanc n°2 — CT 15 janvier 2025",
      subtitle: "4 exercices × 5 pts · Durée : 2h · Sans document ni calculatrice",
      exercises: [
        {
          id: "m2-ex1", title: "Exercice 1 — Images directe/réciproque & bijection affine", points: 5,
          statement: S.ANNALES_EXERCISES[4].statement,
          solution: S.ANNALES_EXERCISES[4].solution
        },
        {
          id: "m2-ex2", title: "Exercice 2 — Polynômes, croissances comparées & encadrement", points: 5,
          statement: S.ANNALES_EXERCISES[5].statement,
          solution: S.ANNALES_EXERCISES[5].solution
        },
        {
          id: "m2-ex3", title: "Exercice 3 — Étude de fonction rationnelle & asymptote oblique", points: 5,
          statement: S.ANNALES_EXERCISES[6].statement,
          solution: S.ANNALES_EXERCISES[6].solution
        },
        {
          id: "m2-ex4", title: "Exercice 4 — Double IPP & primitive par changement de variable", points: 5,
          statement: S.ANNALES_EXERCISES[7].statement,
          solution: S.ANNALES_EXERCISES[7].solution
        }
      ]
    }
  ];
})();
