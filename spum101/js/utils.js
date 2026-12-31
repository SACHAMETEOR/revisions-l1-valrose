/* ==========================================================================
   SPUM101 — Utilitaires : Stockage, KaTeX, Charte & Vérificateur rédaction,
   Squelettes de preuve 20/20, Réécritures avant/après, Calcul sans calculatrice
   100 % hors-ligne (namespace window.SPUM101)
   ========================================================================== */
(function () {
  "use strict";

  const S = (window.SPUM101 = window.SPUM101 || {});
  const STORAGE_KEY = "spum101_revision_v1";

  const DEFAULT_STATE = {
    theme: "dark",
    courseMode: "detailed", // "detailed" | "express"
    targetGrade: 14,        // Objectif note examen terminal (/20)
    chapterStatus: {},      // { "1": "non-vu"|"a-revoir"|"maitrise", ... }
    chapterExDone: {},      // { [exId]: true }
    chapterExDrafts: {},    // { [exId]: "..." }
    annaleStatus: {},       // { [id]: "non-vu"|"a-revoir"|"maitrise" }
    annaleDrafts: {},       // { [id]: "..." }
    flashcardKnown: {},     // { [id]: true }
    quizAnswers: {},        // { [id]: chosenIndex }
    drillStats: {
      correct: 0,
      total: 0,
      streak: 0,
      bestStreak: 0
    },
    mockExam: {
      activeExamId: "final-2026-01",
      remainingSec: 7200,
      running: false,
      submitted: false,
      drafts: {},
      grades: {},
      checks: {}
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDefaults(base, incoming) {
    if (!incoming || typeof incoming !== "object") return deepClone(base);
    const out = deepClone(base);
    Object.keys(out).forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(incoming, key)) {
        if (
          out[key] && typeof out[key] === "object" && !Array.isArray(out[key]) &&
          incoming[key] && typeof incoming[key] === "object" && !Array.isArray(incoming[key])
        ) {
          out[key] = Object.assign({}, out[key], incoming[key]);
        } else {
          out[key] = incoming[key];
        }
      }
    });
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_STATE);
      return mergeDefaults(DEFAULT_STATE, JSON.parse(raw));
    } catch (_e) {
      return deepClone(DEFAULT_STATE);
    }
  }

  let stateCache = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateCache));
    } catch (_e) {
      // Stockage local indisponible : on reste en mémoire
    }
  }

  S.store = {
    key: STORAGE_KEY,
    get: function () { return stateCache; },
    save: saveState,
    update: function (mutator) {
      mutator(stateCache);
      saveState();
    },
    resetAll: function () {
      stateCache = deepClone(DEFAULT_STATE);
      saveState();
    },
    exportJson: function () {
      const payload = {
        app: "SPUM101_Site_Revision",
        exportedAt: new Date().toISOString(),
        data: stateCache
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "progression-spum101-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      S.showToast("Progression exportée en JSON.");
    },
    importJson: function (file, onDone) {
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          const data = parsed && parsed.data ? parsed.data : parsed;
          stateCache = mergeDefaults(DEFAULT_STATE, data);
          saveState();
          S.showToast("Progression importée avec succès.");
          if (typeof onDone === "function") onDone(true);
        } catch (_err) {
          S.showToast("Fichier JSON invalide : import annulé.");
          if (typeof onDone === "function") onDone(false);
        }
      };
      reader.onerror = function () {
        S.showToast("Impossible de lire le fichier sélectionné.");
        if (typeof onDone === "function") onDone(false);
      };
      reader.readAsText(file, "utf-8");
    }
  };

  /* ---------- Échappement HTML & Toast ---------- */
  S.escapeHtml = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  S.showToast = function (msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
  };

  S.copyText = function (text) {
    const value = String(text == null ? "" : text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        function () { S.showToast("Texte copié."); },
        function () { fallbackCopy(value); }
      );
    } else {
      fallbackCopy(value);
    }
  };

  function fallbackCopy(value) {
    try {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      S.showToast("Texte copié.");
    } catch (_e) {
      S.showToast("Copie manuelle requise.");
    }
  }

  /* ---------- Formatage sûr Texte + LaTeX + KaTeX ---------- */
  S.fmtMathText = function (text) {
    const raw = String(text == null ? "" : text);
    const mathBlocks = [];
    const codeBlocks = [];

    let protectedStr = raw.replace(/\$\$([\s\S]+?)\$\$/g, function (match) {
      const idx = mathBlocks.length;
      mathBlocks.push(S.escapeHtml(match));
      return "\u0000MATH" + idx + "\u0000";
    });
    protectedStr = protectedStr.replace(/\$([^$\n]+?)\$/g, function (match) {
      const idx = mathBlocks.length;
      mathBlocks.push(S.escapeHtml(match));
      return "\u0000MATH" + idx + "\u0000";
    });

    let html = S.escapeHtml(protectedStr);

    html = html.replace(/`([^`]+)`/g, function (_m, code) {
      const idx = codeBlocks.length;
      codeBlocks.push('<code class="inline-code">' + code + "</code>");
      return "\u0000CODE" + idx + "\u0000";
    });

    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, "$1<em>$2</em>");
    html = html.replace(/\n/g, "<br>");

    html = html.replace(/\u0000CODE(\d+)\u0000/g, function (_m, idx) {
      return codeBlocks[Number(idx)];
    });
    html = html.replace(/\u0000MATH(\d+)\u0000/g, function (_m, idx) {
      return mathBlocks[Number(idx)];
    });
    return html;
  };

  S.renderMath = function (root) {
    const el = root || document.getElementById("app-view");
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    } catch (_e) {
      // Garde le texte lisible
    }
  };

  /* ---------- Charte de rédaction officielle SPUM101 (Goudon + Bertault) ---------- */
  S.REDACTION_CHARTER = [
    {
      num: "1",
      title: "Introduire chaque objet & quantifier proprement",
      rule: String.raw`Toute variable ou matrice doit être déclarée avant usage : « Soit $x \in \mathbb{R}^3$. », « Posons $A = \dots$ » (avec $=$) ou « On note $B$ la matrice… » (sans $=$). Aucun $\forall, \exists, \in$ mêlé à une phrase en français (seul mélange admis : « Soit $x \in E$. »).`,
      example: String.raw`Ex. Bertault : écrire « Pour tout $x \in \mathbb{R}$, $\sin(x+\frac{\pi}{4}) = \dots$ » plutôt qu'une égalité flottante ; bannir $\implies$ pour signifier « donc ».`
    },
    {
      num: "2",
      title: "Pivot de Gauss : opérations explicites & équivalences",
      rule: String.raw`Écrire **chaque opération élémentaire** ($L_2 \leftarrow L_2 - 2L_1$, $L_1 \leftrightarrow L_3$ si le coefficient $(1,1)$ est nul). Conserver les équivalences ($\iff$), appliquer les **mêmes** opérations au second membre pour tester la compatibilité de $Ax = c$, et identifier inconnues principales et paramètres libres.`,
      example: String.raw`Officiel ` + "`CorrigeFinal2526`" + String.raw` Ex. 1(i) : « $L_2 \to L_2 + L_1/3,\; L_3 \to L_3 + L_1/3,\; L_4 \to L_4 - L_1/3$ » puis comptage des 3 pivots : « $\mathrm{rank}(A) = 3$ ».`
    },
    {
      num: "3",
      title: "Non-nullité avant division ou simplification",
      rule: String.raw`Avant de conclure au rang $1$, de simplifier $(3a^2-2a)A = 0$ ou de diviser par un scalaire/module, **prouver explicitement** que l'objet est non nul ($v \neq 0$, $A \neq 0$, $\det(M) \neq 0$).`,
      example: String.raw`Officiel ` + "`Partiels26`" + String.raw` Ex. 4.2–4.3 : « Si $a \neq 0$, $v_1 \neq 0$ ; si $a = 0$, $v_3 = 1 \neq 0$, donc $v \neq 0$ » et justification de $A \neq 0$ via $Av = \|v\|^2 v \neq 0$.`
    },
    {
      num: "4",
      title: "Noyau, image, SEV & bases justifiées",
      rule: String.raw`Pour un SEV : vérifier non-vide ($0_E \in F$) et stabilité par combinaison linéaire (ou écrire comme $\mathrm{Ker}$ / $\mathrm{Span}$). Pour une égalité d'ensembles ($\mathrm{Ran}(A) = \mathrm{Span}(v)$), montrer la **double inclusion**. Pour une base, justifier **libre ET génératrice** (ou libre de cardinal $n = \dim E$).`,
      example: String.raw`Officiel ` + "`Partiels26`" + String.raw` Ex. 2.1 : « $\alpha u + \beta w = 0 \implies \alpha = 0$ (3e coordonnée) et $\beta = 0$ (4e coordonnée) », puis conclusion explicite.`
    },
    {
      num: "5",
      title: "Théorème du rang & cohérence dimensionnelle",
      rule: String.raw`Préciser d'abord les espaces de départ et d'arrivée (« $A$ définit une application linéaire de $\mathbb{R}^4$ dans $\mathbb{R}^3$ »), puis citer le **théorème du rang** : $\dim(\mathrm{Ker}(A)) + \mathrm{rank}(A) = 4$. L'utiliser aussi pour **vérifier** la base trouvée.`,
      example: String.raw`Officiel ` + "`Partiels26`" + String.raw` Ex. 2.4 : « $\dim(\mathrm{Ker}(A)) = 2$. C'est cohérent avec le théorème du rang : $4 - \mathrm{rank}(A) = 2$. »`
    },
    {
      num: "6",
      title: "Convention $\\chi_A(\\lambda) = \\det(A - \\lambda \\mathbb{I})$ & diagonalisation",
      rule: String.raw`Thierry Goudon utilise **$\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$** (signe dominant $(-1)^n\lambda^n$). Factoriser $\chi_A$, calculer $E_\lambda = \mathrm{Ker}(A - \lambda \mathbb{I})$ (avec $\lambda$ vp ssi $\exists v \neq 0,\; Av = \lambda v$), comparer **multiplicités algébrique et géométrique** (ou somme des $\dim E_\lambda = n$), conclure, puis donner $P$ et $D$ dans le **même ordre** avec $P^{-1}AP = D$.`,
      example: String.raw`Officiel ` + "`CorrigeFinal2526`" + String.raw` Ex. 2(iii)–(v) : $\mathrm{Tr}(A) = -12$ donne $\mu = 6$, $\chi_A(\lambda) = -(\lambda+9)^2(\lambda-6)$, $\dim E_{-9}+\dim E_6 = 2+1 = 3$, donc diagonalisable.`
    },
    {
      num: "7",
      title: "Matrices symétriques réelles & géométrie euclidienne",
      rule: String.raw`Citer le **théorème spectral** uniquement pour une matrice **symétrique réelle** (ou hermitienne sur $\mathbb{C}$ — jamais pour une symétrique complexe non hermitienne !). Orthonormaliser par Gram-Schmidt pour avoir $P^{-1} = P^\top$. Pour un produit scalaire : vérifier symétrie, bilinéarité et caractère **défini positif**.`,
      example: String.raw`Erratum officiel Cours 8 p. 168 : sur $\mathbb{C}$, $A^\top = A$ n'implique **pas** diagonalisable.`
    },
    {
      num: "8",
      title: "Vérifications finales, formes achevées & conclusion encadrée",
      rule: String.raw`Réinjecter la solution dans le système, vérifier $\mathrm{Tr}(P^{-1}AP) = \mathrm{Tr}(A)$, $AX = \lambda X$, $PP^{-1} = \mathbb{I}$, et achever toute **forme cartésienne** $a + ib$ (ne jamais laisser $\frac{1}{1+i}$). Conclure chaque question par une phrase claire et un résultat encadré.`,
      example: String.raw`Officiel ` + "`CorrigeFinal2526`" + String.raw` Ex. 2(vi) : « On vérifie que la trace est bien $-12$. » ; Ex. 3(ii) : écriture explicite de $A^{-1}$ en $a+ib$.`
    }
  ];

  /* ---------- Exemples pour le vérificateur de brouillon ---------- */
  S.REDACTION_PRESETS = [
    {
      label: "Copie piégée (Diagonalisation & Bases)",
      text: String.raw`Soit A une matrice 3x3 complexe symétrique. D'après le théorème spectral, A est diagonalisable.
Un vecteur propre vérifie Av = λv.
On calcule det(A + B) = det(A) + det(B) et det(2A) = 2 det(A).
Les vecteurs v1, v2, v3 sont une base de R^3.`
    },
    {
      label: "Copie piégée (Pivot, Bertault & produit)",
      text: String.raw`On pose A la matrice du système.
∀ x ∈ R^3, Ax = 0 ⇒ x = 0.
On résout le système par pivot de Gauss : donc (x,y,z) = (1,2,3).
Enfin AB = BA et si f(x) = (x^2 + 1)' alors A^{-1} = 1/A.`
    },
    {
      label: "Copie modèle 20/20 (Diagonalisation type Goudon)",
      text: String.raw`Soit A une matrice symétrique réelle 3x3. Comme A est symétrique réelle, d'après le théorème spectral, elle est diagonalisable dans une base orthonormée.
Posons le polynôme caractéristique χ_A(λ) = det(A - λI) = -(λ + 9)^2 (λ - 6).
Pour λ = -9, résolvons (A + 9I)X = 0 par opérations élémentaires L_2 ← L_2 - L_1 et L_3 ← L_3 + L_1 : on obtient dim(E_{-9}) = 2, qui est égale à la multiplicité algébrique 2.
D'après le théorème du rang, dim(E_6) = 3 - 2 = 1. La somme des dimensions des sous-espaces propres vaut 2 + 1 = 3 = dim(R^3), donc A est diagonalisable.
On note P la matrice inversible formée des vecteurs propres en colonnes dans l'ordre des valeurs propres de D = diag(-9, -9, 6). On vérifie que AP = PD et Tr(D) = -12 = Tr(A). On conclut que P^{-1}AP = D.`
    }
  ];

  /* ---------- 4 Exercices interactifs « Corrige cette copie mal rédigée » ---------- */
  S.REDACTION_REWRITES = [
    {
      id: "rw-1",
      title: "Cas 1 — Montrer qu'une famille est une base de $\\mathbb{R}^3$ (Ch. 6)",
      bad: String.raw`Posons $v_1 = (1,1,0)$, $v_2 = (0,1,1)$ et $v_3 = (1,0,1)$.
$\forall \alpha, \beta, \gamma \in \mathbb{R}$, $\alpha v_1 + \beta v_2 + \gamma v_3 = 0 \implies \alpha = \beta = \gamma = 0$.
Donc $(v_1, v_2, v_3)$ est une base de $\mathbb{R}^3$.`,
      issues: [
        String.raw`Utilisation de $\forall$ mêlé à du français, et pas de résolution effective du système (on affirme $\alpha = \beta = \gamma = 0$ sans preuve !).`,
        String.raw`Oubli de l'argument de dimension : prouver qu'une famille est libre ne suffit pas à prouver que c'est une base sans citer « $3$ vecteurs dans $\mathbb{R}^3$ de dimension $3$ ».`
      ],
      good: String.raw`Posons $v_1 = (1,1,0)$, $v_2 = (0,1,1)$ et $v_3 = (1,0,1)$.
Soient $\alpha, \beta, \gamma \in \mathbb{R}$ tels que $\alpha v_1 + \beta v_2 + \gamma v_3 = 0$.
Cela se traduit par le système linéaire :
$$\begin{cases} \alpha + \gamma = 0 & (L_1) \\ \alpha + \beta = 0 & (L_2) \\ \beta + \gamma = 0 & (L_3) \end{cases}$$
En effectuant $L_2 \leftarrow L_2 - L_1$, on obtient $\beta - \gamma = 0$ ; puis $L_3 \leftarrow L_3 - L_2$ donne $2\gamma = 0$, d'où $\gamma = 0$. En remontant, $\beta = \gamma = 0$ et $\alpha = -\gamma = 0$.
La famille $(v_1, v_2, v_3)$ est donc **libre**. Comme elle comporte $3$ vecteurs dans $\mathbb{R}^3$, qui est de **dimension $3$**, c'est une **base de $\mathbb{R}^3$**.`
    },
    {
      id: "rw-2",
      title: "Cas 2 — Pivot de Gauss & compatibilité $Ax = c$ (Ch. 3)",
      bad: String.raw`La matrice $A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 1 & 0 \\ 2 & 1 & -1 \end{pmatrix}$ se résout par Gauss :
On obtient $\begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{pmatrix}$, donc $Ax = c$ a des solutions ssi la dernière ligne est nulle.`,
      issues: [
        String.raw`Aucune opération élémentaire n'est indiquée (notamment la permutation $L_1 \leftrightarrow L_2$ indispensable car $a_{11} = 0$).`,
        String.raw`Le second membre $c = (c_1, c_2, c_3)^\top$ n'est pas transformé : dire « la dernière ligne est nulle » ne donne aucune condition exploitable sur $c_1, c_2, c_3$ !`
      ],
      good: String.raw`Soit $c = (c_1, c_2, c_3)^\top \in \mathbb{R}^3$. Le coefficient $(1,1)$ de $A$ étant nul, on permute d'abord $L_1 \leftrightarrow L_2$ dans le système augmenté $(A \mid c)$ :
$$\left(\begin{array}{ccc|c} 0 & 1 & 1 & c_1 \\ 1 & 1 & 0 & c_2 \\ 2 & 1 & -1 & c_3 \end{array}\right) \underset{L_1 \leftrightarrow L_2}{\iff} \left(\begin{array}{ccc|c} 1 & 1 & 0 & c_2 \\ 0 & 1 & 1 & c_1 \\ 2 & 1 & -1 & c_3 \end{array}\right).$$
Par $L_3 \leftarrow L_3 - 2L_1$ puis $L_3 \leftarrow L_3 + L_2$, on obtient le système équivalent :
$$\left(\begin{array}{ccc|c} 1 & 1 & 0 & c_2 \\ 0 & 1 & 1 & c_1 \\ 0 & 0 & 0 & c_3 - 2c_2 + c_1 \end{array}\right).$$
La dernière équation donne la condition nécessaire et suffisante de compatibilité : **$c_1 - 2c_2 + c_3 = 0$**. On en déduit aussi $\mathrm{rank}(A) = 2$ (deux pivots).`
    },
    {
      id: "rw-3",
      title: "Cas 3 — Diagonalisation & matrices $P, D$ (Ch. 7)",
      bad: String.raw`Les valeurs propres de $A$ sont $1$ et $2$.
Un vecteur propre de $A$ vérifie $Av = \lambda v$.
$E_1 = \mathrm{Span}(v_1, v_2)$ et $E_2 = \mathrm{Span}(v_3)$, donc $A$ est diagonalisable avec $D = \mathrm{diag}(2, 1, 1)$ et $P = (v_1 \mid v_2 \mid v_3)$ et $A = P^{-1}DP$.`,
      issues: [
        String.raw`Oubli de « $v \neq 0$ » dans la définition de vecteur propre.`,
        String.raw`Polynôme caractéristique $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$ non calculé, dimensions / multiplicités non comparées.`,
        String.raw`**Double erreur sur $P$ et $D$ :** les colonnes de $P$ $(v_1, v_2, v_3)$ ne sont **pas** dans le même ordre que la diagonale $(2, 1, 1)$, et la formule est $P^{-1}AP = D \iff A = PDP^{-1}$ (et non $A = P^{-1}DP$ !).`
      ],
      good: String.raw`Un scalaire $\lambda \in \mathbb{K}$ est valeur propre de $A \in \mathcal{M}_3(\mathbb{K})$ s'il existe un vecteur **non nul** $v \in \mathbb{K}^3$ tel que $Av = \lambda v$.
Le polynôme caractéristique se factorise en $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}) = -(\lambda - 1)^2(\lambda - 2)$.
- Pour $\lambda = 1$ (multiplicité algébrique $2$) : la résolution de $(A - \mathbb{I})X = 0$ donne une base libre $(v_1, v_2)$ de $E_1$, donc $\dim(E_1) = 2$.
- Pour $\lambda = 2$ (multiplicité algébrique $1$) : $(A - 2\mathbb{I})X = 0$ donne une base $(v_3)$ de $E_2$, donc $\dim(E_2) = 1$.
Comme $\dim(E_1) + \dim(E_2) = 2 + 1 = 3 = \dim(\mathbb{R}^3)$, la matrice $A$ est **diagonalisable**.
En posant $P = (v_1 \mid v_2 \mid v_3)$ (inversible, car formée d'une base de vecteurs propres) et $D = \mathrm{diag}(1, 1, 2)$ (**même ordre des colonnes !**), on obtient **$P^{-1}AP = D$**, soit **$A = PDP^{-1}$**. *(Vérification : $AP = PD$ et $\mathrm{Tr}(D) = 4 = \mathrm{Tr}(A)$.)*`
    },
    {
      id: "rw-4",
      title: "Cas 4 — Matrice symétrique complexe & produit scalaire (Ch. 8)",
      bad: String.raw`Soit $A = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix} \in \mathcal{M}_2(\mathbb{C})$. Elle vérifie $A^\top = A$, donc d'après le théorème spectral elle est diagonalisable.
Et $(x, y) \mapsto x_1 y_1 + x_2 y_2$ est un produit scalaire sur $\mathbb{C}^2$.`,
      issues: [
        String.raw`Confusion grave (cf. erratum Cours 8 p. 168 !) : sur $\mathbb{C}$, $A^\top = A$ ne signifie **pas** hermitienne ($A^\star = \overline{A}^\top = A$). En fait ici $A^2 = 0$ et $A \neq 0$, donc $A$ est **non diagonalisable** !`,
        String.raw`Sur $\mathbb{C}^2$, le produit scalaire usuel met un **conjugué** sur le second argument : $(x|y) = x_1\overline{y_1} + x_2\overline{y_2}$ (sinon $(i,1)\cdot(i,1) = -1+1 = 0$ pour un vecteur non nul !).`
      ],
      good: String.raw`Soit $A = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix} \in \mathcal{M}_2(\mathbb{C})$. Bien que $A^\top = A$, $A$ n'est **ni réelle ni hermitienne** ($A^\star = \begin{pmatrix} 1 & -i \\ -i & -1 \end{pmatrix} \neq A$), donc le théorème spectral ne s'applique pas.
Son polynôme caractéristique est $\chi_A(\lambda) = (1-\lambda)(-1-\lambda) - i^2 = \lambda^2$, donc $0$ est l'unique valeur propre (multiplicité algébrique $2$). Or $A \neq 0$, donc $\dim(\mathrm{Ker}(A)) = 1 < 2$ : **$A$ n'est pas diagonalisable**.
Sur $\mathbb{C}^2$, le produit scalaire usuel est $(x|y) = x_1\overline{y_1} + x_2\overline{y_2}$ (sesquilinéaire, symétrie hermitienne $(x|y) = \overline{(y|x)}$, et défini positif : $(x|x) = |x_1|^2 + |x_2|^2 > 0$ pour tout $x \neq 0$).`
    }
  ];

  /* ---------- Vérificateur / Coach de rédaction SPUM101 ---------- */
  S.lintRedaction = function (text) {
    const raw = String(text == null ? "" : text).replace(/\r\n/g, "\n");
    if (!raw.trim()) return [];
    const lines = raw.split("\n");
    const fullLower = raw.toLowerCase();
    const diags = [];

    function push(line, severity, rule, fix) {
      diags.push({ line: line, severity: severity, rule: rule, fix: fix });
    }

    lines.forEach(function (line, i) {
      const n = i + 1;
      const t = line.trim();
      if (!t) return;

      // 1. ∀ / ∃ dans une phrase en français
      if (/(∀|∃|\\forall|\\exists)/.test(t) && /[a-zA-Zéèêàùôç]{3,}/.test(t.replace(/\\(forall|exists)/g, ""))) {
        push(n, "error", "Symbole logique `∀` ou `∃` mêlé à une phrase en français",
          "Remplace `∀` par « pour tout … » et `∃` par « il existe … » dans une phrase rédigée (principe de Bertault).");
      }

      // 2. Confusion poser / noter
      if (/\b(on\s+)?pos(e|ons)\s+[a-zA-Z][a-zA-Z0-9_]*\s+(le|la|l'|un|une|les)\b/i.test(t)) {
        push(n, "error", "Confusion entre « poser » et « noter »",
          "Écris soit **« On pose $A = \\dots$ »** (avec `=`), soit **« On note $A$ la matrice $\\dots$ »** (sans `=`).");
      }

      // 3. Notation dérivée abusive (f(x))'
      if (/\([^)\n]*[a-zA-Z0-9][^)\n]*\)\s*'/.test(t) && !/\(\s*f\s*\^\s*\{?-1\}?\s*\)\s*'/.test(t)) {
        push(n, "error", "Notation dérivée bannie : `(...)'` sur une expression",
          "Dans le manuel de Bertault, n'écris jamais `(x^2 + 1)'`. Donne la dérivée directement ou nomme une fonction $u(x) = \\dots$ puis écris $u'(x)$.");
      }

      // 4. Flèche ⇒ employée pour « donc » en chaîne
      if (/(⇒|\\implies|\\Rightarrow).*?(⇒|\\implies|\\Rightarrow)/.test(t) && !/\\iff|⟺/.test(t)) {
        push(n, "warning", "Enchaînement de flèches `$\\implies$`",
          "Bertault rappelle que `$\\implies$` ne remplace pas « donc ». Utilise des mots de liaison français (*donc, ainsi, or, par conséquent*).");
      }

      // 5. Fausse identité det(A + B) = det(A) + det(B)
      if (/det\s*\(\s*[A-Za-z]\s*\+\s*[A-Za-z]\s*\)\s*=\s*det\s*\(\s*[A-Za-z]\s*\)\s*\+\s*det/i.test(t)) {
        push(n, "error", "Fausse identité : $\\det(A + B) = \\det(A) + \\det(B)$",
          "Le déterminant n'est **pas linéaire** ! On a seulement la multiplicativité $\\det(AB) = \\det(A)\\det(B)$ et la multilinéarité colonne par colonne.");
      }

      // 6. Fausse identité det(k A) = k det(A)
      if (/det\s*\(\s*[2-9λk]\s*\*?\s*[A-Za-z]\s*\)\s*=\s*[2-9λk]\s*\*?\s*det/i.test(t)) {
        push(n, "error", "Piège d'homogénéité : $\\det(\\lambda A) \\neq \\lambda \\det(A)$",
          "En dimension $n$, on sort $\\lambda$ de **chacune** des $n$ colonnes : **$\\det(\\lambda A) = \\lambda^n \\det(A)$**.");
      }

      // 7. AB = BA sans hypothèse de commutation
      if (/\bAB\s*=\s*BA\b/.test(t) && !/(commut|diag|identit|nilpot|polyn|faux|pas|≠|!=)/i.test(t)) {
        push(n, "error", "Commutativité abusive : $AB = BA$ est faux en général",
          "Le produit matriciel n'est **pas commutatif**. Précise explicitement pourquoi deux matrices commutent (ex. $D$ et $N$ dans Dunford, ou $P(A)$ et $Q(A)$) avant d'appliquer le binôme ou $e^{A+B}=e^Ae^B$.");
      }

      // 8. Notation 1/A pour l'inverse
      if (/1\s*\/\s*[A-Z]\b/.test(t) && !/1\s*\/\s*(det|2|3|4|5|6|9|n)/i.test(t)) {
        push(n, "error", "Notation interdite « 1/A » pour l'inverse matriciel",
          "Une matrice ne se divise pas : justifie d'abord que $A$ est **inversible**, puis écris **$A^{-1}$**.");
      }

      // 9. Vecteur propre sans « non nul »
      if (/vecteur\s+propre/i.test(t) && /av\s*=\s*[λz\\]/i.test(t) && !/non\s*nul|≠\s*0|\\neq\s*0/i.test(t)) {
        push(n, "error", "Oubli crucial : un vecteur propre doit être **non nul**",
          "Précise toujours « il existe un vecteur $v$ **non nul** ($v \\neq 0$) tel que $Av = \\lambda v$ » (Goudon sanctionne cet oubli dans les définitions !).");
      }

      // 10. Base affirmée sans libre + génératrice / dimension
      if (/\b(sont|est|forme(nt)?)\s+une\s+base\b/i.test(t) && !/(libre|ind[ée]pendant|det|déterminant|dimension|cardinal|vecteurs)/i.test(fullLower)) {
        push(n, "error", "Base affirmée sans justification",
          "Pour prouver qu'une famille est une base, montre qu'elle est **libre et génératrice**, ou **libre de cardinal $n = \\dim(E)$** (ou $\\det \\neq 0$).");
      }

      // 11. Théorème spectral sur matrice complexe symétrique
      if (/complexe/i.test(t) && /sym[ée]trique/i.test(t) && /th[ée]or[èe]me\s+spectral|diagonalisable/i.test(fullLower) && !/hermitien|pas|non|faux/i.test(fullLower)) {
        push(n, "error", "Confusion symétrique complexe / hermitienne (erratum Cours 8 p. 168)",
          "Le théorème spectral s'applique aux matrices **symétriques réelles** ($A^\\top = A$ dans $\\mathcal{M}_n(\\mathbb{R})$) ou **hermitiennes** ($A^\\star = A$ dans $\\mathcal{M}_n(\\mathbb{C})$), pas aux symétriques complexes !");
      }
    });

    // Vérifications globales
    if (/pivot\s+de\s+gauss|gauss|[ée]chelonn/i.test(fullLower)) {
      if (!/(L_?[1-4]|ligne|permuter|op[ée]ration)/i.test(raw)) {
        push(1, "warning", "Opérations élémentaires de Gauss non explicitées",
          "Indique chaque opération sur les lignes (`L_2 ← L_2 - 2L_1`, `L_1 ↔ L_2` si pivot nul) afin de garantir l'équivalence des systèmes.");
      }
    }

    if (/diagonalisable/i.test(fullLower)) {
      if (!/(multiplicit|somme\s+des\s+dimensions|dim\s*\(?\s*E|spectral|distinctes|sym[ée]trique\s+r[ée]elle)/i.test(fullLower)) {
        push(1, "warning", "Critère de diagonalisabilité non cité",
          "Justifie toujours par : (1) somme des dimensions des espaces propres = $n$, ou (2) $n$ vp distinctes, ou (3) multiplicités géométriques = algébriques ($\chi_A$ scindé), ou (4) théorème spectral.");
      }
    }

    if (/produit\s+scalaire/i.test(fullLower) && /montr|v[ée]rif|d[ée]montr/i.test(fullLower)) {
      if (!/(d[ée]fini|positif|séparation|strictement|> 0)/i.test(fullLower)) {
        push(1, "warning", "Axiome manquant pour un produit scalaire : **défini positif**",
          "Vérifie explicitement les 3 points : **symétrie** (ou symétrie hermitienne), **bilinéarité** (ou sesquilinéarité) et caractère **défini positif** ($\\langle x,x\\rangle \\ge 0$ et $=0 \\implies x=0$).");
      }
    }

    if (/(A\^\{?-1\}?|inversible)/i.test(fullLower) && !/(det|déterminant|rang|rank|ker|noyau|pivots?|polyn|gauss|diagonalis)/i.test(fullLower)) {
      push(1, "warning", "Inversibilité à justifier explicitement",
        "Avant d'utiliser $A^{-1}$, justifie que $A$ est inversible ($\\det(A) \\neq 0$, $\\mathrm{rank}(A) = n$, $\\mathrm{Ker}(A) = \\{0\\}$, ou polynôme annulateur).");
    }

    if (/\b(x|X|v)\b/.test(raw) && !/\b(soit|soient|pour tout|posons|on pose|on note|notons|consid[èe]rons)\b/i.test(raw)) {
      push(1, "warning", "Variables peut-être non introduites",
        "Introduis toute lettre/matrice avant usage (« Soit $X \\in \\mathbb{R}^3$ », « Posons $A = \\dots$ »).");
    }

    return diags;
  };

  /* ---------- 10 Squelettes de rédaction 20/20 (SPUM101) ---------- */
  S.PROOF_SKELETONS = [
    {
      id: "sk-sqrtc",
      title: String.raw`Calculer les racines carrées de $\omega = a + ib$ dans $\mathbb{C}$`,
      chapter: "Ch. 1",
      body: String.raw`Soit $z = x + iy \in \mathbb{C}$ ($x, y \in \mathbb{R}$). On cherche $z$ tel que $z^2 = a + ib$.
Par identification des parties réelle et imaginaire, **et** égalité des modules ($|z|^2 = |\omega|$) :
$$\begin{cases} x^2 - y^2 = a \\ x^2 + y^2 = \sqrt{a^2 + b^2} \\ 2xy = b \end{cases}$$
Par somme et différence des deux premières équations :
$$x^2 = \frac{\sqrt{a^2 + b^2} + a}{2}, \qquad y^2 = \frac{\sqrt{a^2 + b^2} - a}{2}.$$
Le signe de $xy = b/2$ impose que $x$ et $y$ sont de **même signe** si $b > 0$, et de **signes opposés** si $b < 0$.
On conclut en donnant les **deux racines opposées** $\delta$ et $-\delta$ (et en vérifiant $\delta^2 = a + ib$).`
    },
    {
      id: "sk-gauss",
      title: String.raw`Échelonner $A$, trouver $\mathrm{rank}(A)$ et tester $c \in \mathrm{Ran}(A)$`,
      chapter: "Ch. 3",
      body: String.raw`Notons $A = (c_1 \mid \dots \mid c_n) \in \mathcal{M}_{p,n}(\mathbb{K})$ et $c \in \mathbb{K}^p$.
Si le coefficient $(1,1)$ est nul, on permute la ligne $1$ avec une ligne ayant un coefficient non nul en colonne $1$.
On applique des opérations élémentaires sur les lignes de la matrice augmentée $(A \mid c)$ *(notées explicitement : $L_i \leftarrow L_i + \alpha L_k$)*.
- Le nombre de **pivots** (premiers coefficients non nuls de chaque ligne) de la forme échelonnée de $A$ donne **$\mathrm{rank}(A) = r$**.
- Les $r$ colonnes **d'origine** de $A$ correspondant aux colonnes de pivots forment une **base de $\mathrm{Ran}(A)$**.
- Le système $Ax = c$ est compatible (i.e. $c \in \mathrm{Ran}(A)$) ssi chaque ligne nulle de $A$ échelonnée correspond à un coefficient nul dans $c$ transformé.`
    },
    {
      id: "sk-inv",
      title: String.raw`Montrer que $A$ est inversible et calculer $A^{-1}$`,
      chapter: "Ch. 2 / Ch. 4",
      body: String.raw`Soit $A \in \mathcal{M}_n(\mathbb{K})$.
- **Méthode 1 (déterminant) :** Calculer $\det(A)$. Si $\det(A) \neq 0$, alors $A$ est inversible. (En $2 \times 2$ : $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.)
- **Méthode 2 (polynôme annulateur) :** Si $A^2 + \alpha A + \beta \mathbb{I} = 0$ avec $\beta \neq 0$, alors $A\left(-\frac{1}{\beta}(A + \alpha \mathbb{I})\right) = \left(-\frac{1}{\beta}(A + \alpha \mathbb{I})\right)A = \mathbb{I}$, donc $A$ est inversible et $A^{-1} = -\frac{1}{\beta}(A + \alpha \mathbb{I})$.
- **Méthode 3 (Gauss-Jordan) :** Échelonner $(A \mid \mathbb{I})$ jusqu'à obtenir $(\mathbb{I} \mid A^{-1})$.
**Vérification obligatoire :** contrôler $AA^{-1} = \mathbb{I}$.`
    },
    {
      id: "sk-sev",
      title: String.raw`Montrer qu'un sous-ensemble $F$ est un SEV de $E$`,
      chapter: "Ch. 5 / Ch. 6",
      body: String.raw`**Méthode 1 (caractérisation directe) :**
1. *Inclusion :* $F \subset E$ (évident par définition).
2. *Non vide :* Montrons que $0_E \in F$ *(vérifier la propriété sur le vecteur nul)*. Donc $F \neq \emptyset$.
3. *Stabilité par combinaison linéaire :* Soient $u, v \in F$ et $\lambda \in \mathbb{K}$. Montrons que $\lambda u + v \in F$. *(Effectuer le calcul explicite.)*
On conclut que $F$ est un sous-espace vectoriel de $E$.

**Méthode 2 (raccourci élégant) :**
- Identifier $F = \mathrm{Ker}(f)$ pour une application linéaire $f : E \to G$ que l'on justifie linéaire, OU
- Identifier $F = \mathrm{Span}(u_1, \dots, u_k)$ avec $u_1, \dots, u_k \in E$.`
    },
    {
      id: "sk-base",
      title: String.raw`Montrer que $(v_1, \dots, v_n)$ est une base de $E$ ($\dim E = n$)`,
      chapter: "Ch. 6",
      body: String.raw`Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$, et $\mathcal{B} = (v_1, \dots, v_n)$ une famille de $n$ vecteurs de $E$.
- **Liberté :** Soient $\alpha_1, \dots, \alpha_n \in \mathbb{K}$ tels que $\alpha_1 v_1 + \dots + \alpha_n v_n = 0_E$. *(Résoudre le système par Gauss ou calculer $\det(M) \neq 0$ où $M$ contient les $v_j$ en colonnes.)* On trouve $\alpha_1 = \dots = \alpha_n = 0$, donc la famille $\mathcal{B}$ est **libre**.
- **Argument de dimension :** La famille $\mathcal{B}$ est libre et comporte $n$ vecteurs dans $E$, qui est de **dimension $n$**.
On conclut que $\mathcal{B}$ est une **base de $E$**.`
    },
    {
      id: "sk-ker-ran",
      title: String.raw`Déterminer $\mathrm{Ker}(f)$, $\mathrm{Ran}(f)$ et vérifier par le théorème du rang`,
      chapter: "Ch. 5 / Ch. 6",
      body: String.raw`Soit $f : E \to F$ linéaire ($\dim E = n$, $\dim F = p$), représentée par $A \in \mathcal{M}_{p,n}(\mathbb{K})$.
1. **Noyau :** Soit $x \in E$. $x \in \mathrm{Ker}(f) \iff Ax = 0$. Échelonner $A$, identifier les inconnues principales et libres, paramétrer (ex. $s, t \in \mathbb{K}$), écrire $x = s u_1 + t u_2$. Vérifier que $(u_1, u_2)$ est libre $\implies$ base de $\mathrm{Ker}(f)$, $\dim\mathrm{Ker}(f) = 2$.
2. **Théorème du rang :** $f$ allant de $E$ (dim $n$) dans $F$, on a $\mathrm{rank}(f) = \dim\mathrm{Ran}(f) = n - \dim\mathrm{Ker}(f)$. *(Vérifier la cohérence avec le nombre de pivots !)*
3. **Image :** Soit $(e_1,\dots,e_n)$ la base canonique de $E$. On a $\mathrm{Ran}(f) = \mathrm{Span}(f(e_1),\dots,f(e_n))$. Extraire $\mathrm{rank}(f)$ colonnes de pivots de la matrice **d'origine** $A$ (libres et de bon cardinal $\implies$ base de $\mathrm{Ran}(f)$).`
    },
    {
      id: "sk-chbase",
      title: String.raw`Changement de base & matrice $[f]_{\mathcal{B}'}$`,
      chapter: "Ch. 6",
      body: String.raw`Soient $\mathcal{B} = (e_1, \dots, e_n)$ et $\mathcal{B}' = (e'_1, \dots, e'_n)$ deux bases de $E$, et $f \in \mathcal{L}(E)$ de matrice $A = [f]_{\mathcal{B}}$.
1. Montrer que $\mathcal{B}'$ est une base de $E$ ($\det P \neq 0$ ou Gauss).
2. Écrire la matrice de passage $P = P_{\mathcal{B}, \mathcal{B}'}$ dont les **colonnes** sont les coordonnées de $e'_1, \dots, e'_n$ dans $\mathcal{B}$.
3. **Méthode 1 (directe, sans inverser $P$) :** Calculer $f(e'_j)$ pour chaque $j$, exprimer chaque résultat dans la base $\mathcal{B}'$, et les ranger en colonnes dans $[f]_{\mathcal{B}'}$.
4. **Méthode 2 (matricielle) :** Calculer $P^{-1}$ puis $[f]_{\mathcal{B}'} = P^{-1} A P$ (et vérifier $\mathrm{Tr}([f]_{\mathcal{B}'}) = \mathrm{Tr}(A)$).`
    },
    {
      id: "sk-diag",
      title: String.raw`Diagonaliser une matrice $A \in \mathcal{M}_n(\mathbb{K})$`,
      chapter: "Ch. 7",
      body: String.raw`1. Calculer et **factoriser** $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}) = (-1)^n \prod_{j=1}^k (\lambda - \lambda_j)^{\alpha_j}$. *(Vérifier : $\sum \alpha_j \lambda_j = \mathrm{Tr}(A)$ et $\prod \lambda_j^{\alpha_j} = \det(A)$.)*
2. Si $\chi_A$ n'est pas scindé sur $\mathbb{K}$, $A$ n'est pas diagonalisable sur $\mathbb{K}$.
3. Pour chaque valeur propre $\lambda_j$, résoudre $(A - \lambda_j \mathbb{I})X = 0$ pour obtenir une base et la dimension $n_j = \dim(E_{\lambda_j})$.
4. Comparer $n_j$ et $\alpha_j$ (ou $\sum_{j=1}^k n_j$ avec $n$) : $A$ est diagonalisable ssi $n_j = \alpha_j$ pour tout $j$.
5. Poser $P$ (colonnes = vecteurs propres) et $D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$ dans le **même ordre**. Conclure : $P^{-1}AP = D$ (i.e. $A = PDP^{-1}$), et vérifier $AP = PD$.`
    },
    {
      id: "sk-sym",
      title: String.raw`Diagonalisation orthogonale d'une matrice symétrique réelle`,
      chapter: "Ch. 7 / Ch. 8",
      body: String.raw`Soit $A \in \mathcal{M}_n(\mathbb{R})$ telle que $A^\top = A$.
1. Comme $A$ est **symétrique réelle**, d'après le **théorème spectral**, $A$ est diagonalisable dans une base orthonormée de $\mathbb{R}^n$ et toutes ses valeurs propres sont réelles.
2. Factoriser $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$ et déterminer une base de chaque espace propre $E_{\lambda_j}$.
3. *(Les espaces propres associés à des valeurs propres distinctes sont automatiquement orthogonaux.)* Pour chaque espace propre de dimension $\ge 2$, appliquer **Gram-Schmidt**, puis **normaliser** tous les vecteurs ($q_i = v_i / \|v_i\|$).
4. Former $P = (q_1 \mid \dots \mid q_n)$ : $P$ est **orthogonale** ($P^{-1} = P^\top$) et $A = PDP^\top$ avec $D$ dans le même ordre que les colonnes de $P$.`
    },
    {
      id: "sk-ps-proj",
      title: String.raw`Vérifier un produit scalaire & projeter orthogonalement sur $G$`,
      chapter: "Ch. 8",
      body: String.raw`**Produit scalaire sur un $\mathbb{R}$-ev $E$ :**
1. *Symétrie :* Pour tous $x, y \in E$, $(x|y) = (y|x)$.
2. *Bilinéarité :* Par symétrie, il suffit de montrer la linéarité par rapport à la première variable : $(\lambda x + y | z) = \lambda (x|z) + (y|z)$.
3. *Positif et défini :* Pour tout $x \in E$, $(x|x) \ge 0$, et $(x|x) = 0 \implies x = 0_E$.

**Projection orthogonale sur un SEV $G$ :**
Si $(e_1, \dots, e_k)$ est une base de $G$, appliquer Gram-Schmidt pour obtenir une base orthonormée $(q_1, \dots, q_k)$ de $G$. Alors pour tout $x \in E$ :
$$P_G(x) = \sum_{j=1}^k (x | q_j)\, q_j, \qquad d(x, G) = \|x - P_G(x)\|.$$
*(Vérification : $P_G(x) \in G$ et $(x - P_G(x) | q_j) = 0$ pour tout $j$.)*`
    }
  ];

  /* ---------- Entraîneur Calcul sans calculatrice (SPUM101) ---------- */
  S.DRILL_CATEGORIES = [
    "Mixte",
    "Déterminants 2×2 & 3×3",
    "Trace & Valeurs propres",
    "Produits & Inverses",
    "Rang & Noyau",
    "Complexes",
    "Produit scalaire & Normes"
  ];

  S.DRILL_BANK = [
    // Déterminants
    {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Calculer $\det\begin{pmatrix} 2 & 0 & -1 \\ 0 & -3 & 4 \\ 0 & 0 & 5 \end{pmatrix}$.`,
      options: [String.raw`$-30$`, String.raw`$30$`, String.raw`$4$`, String.raw`$0$`],
      answer: 0,
      explain: String.raw`Matrice triangulaire supérieure : le déterminant est le produit des coefficients diagonaux : $2 \times (-3) \times 5 = -30$.`
    },
    {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Si $A \in \mathcal{M}_3(\mathbb{R})$ vérifie $\det(A) = 4$, que vaut $\det(2A)$ ?`,
      options: [String.raw`$8$`, String.raw`$16$`, String.raw`$32$`, String.raw`$12$`],
      answer: 2,
      explain: String.raw`Piège classique ! En dimension $n = 3$, $\det(\lambda A) = \lambda^3 \det(A)$, donc $\det(2A) = 2^3 \times 4 = 8 \times 4 = 32$.`
    },
    {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Soit $A \in \mathcal{M}_3(\mathbb{R})$ antisymétrique ($A^\top = -A$). Que vaut $\det(A)$ ?`,
      options: [String.raw`$-1$`, String.raw`$0$`, String.raw`$1$`, String.raw`Impossible à déterminer`],
      answer: 1,
      explain: String.raw`$\det(A) = \det(A^\top) = \det(-A) = (-1)^3 \det(A) = -\det(A)$, donc $2\det(A) = 0 \implies \det(A) = 0$.`
    },
    {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Calculer $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ -1 & 5 & 7 \end{vmatrix}$.`,
      options: [String.raw`$0$`, String.raw`$14$`, String.raw`$-7$`, String.raw`$6$`],
      answer: 0,
      explain: String.raw`La deuxième ligne est égale à $2 \times$ la première ($L_2 = 2L_1$). Deux lignes étant proportionnelles, le déterminant est nul.`
    },
    // Trace & Valeurs propres
    {
      category: "Trace & Valeurs propres",
      question: String.raw`Soit $A = \begin{pmatrix} 3 & 1 & 1 \\ 1 & 3 & 1 \\ 1 & 1 & 3 \end{pmatrix}$. Sachant que $2$ est valeur propre double, quelle est la 3e valeur propre ?`,
      options: [String.raw`$1$`, String.raw`$3$`, String.raw`$5$`, String.raw`$9$`],
      answer: 2,
      explain: String.raw`$\mathrm{Tr}(A) = 3+3+3 = 9 = 2 + 2 + \lambda_3$, donc $\lambda_3 = 9 - 4 = 5$ (sans calculer $\chi_A$ !).`
    },
    {
      category: "Trace & Valeurs propres",
      question: String.raw`Avec la convention de Goudon $\chi_A(\lambda) = \det(A - \lambda \mathbb{I})$, quel est le terme dominant de $\chi_A(\lambda)$ pour $A \in \mathcal{M}_3(\mathbb{R})$ ?`,
      options: [String.raw`$\lambda^3$`, String.raw`$-\lambda^3$`, String.raw`$3\lambda^3$`, String.raw`$\det(A)\lambda^3$`],
      answer: 1,
      explain: String.raw`En dimension $n$, le terme dominant de $\det(A - \lambda \mathbb{I})$ est $(-1)^n \lambda^n$. Pour $n = 3$, c'est $-\lambda^3$.`
    },
    {
      category: "Trace & Valeurs propres",
      question: String.raw`Une matrice $A \in \mathcal{M}_3(\mathbb{R})$ a pour valeurs propres $-1$ (mult. 2) et $4$ (mult. 1). Que vaut $\det(A)$ ?`,
      options: [String.raw`$2$`, String.raw`$-4$`, String.raw`$4$`, String.raw`$6$`],
      answer: 2,
      explain: String.raw`Le déterminant vaut le produit des valeurs propres comptées avec multiplicité algébrique : $(-1) \times (-1) \times 4 = 4$.`
    },
    {
      category: "Trace & Valeurs propres",
      question: String.raw`Soit $A$ une matrice de rang $1$ telle que $A = vv^\top$ avec $v = (1, -2, 2)^\top$. Quelles sont ses valeurs propres ?`,
      options: [String.raw`$0$ (mult. 2) et $1$`, String.raw`$0$ (mult. 2) et $9$`, String.raw`$1, -2, 2$`, String.raw`$0$ (mult. 2) et $3$`],
      answer: 1,
      explain: String.raw`$\dim\mathrm{Ker}(A) = 3 - 1 = 2 \implies 0$ est vp d'ordre au moins $2$. De plus $\mathrm{Tr}(A) = 1^2+(-2)^2+2^2 = 9$, donc la 3e vp est $9$ ($Av = \|v\|^2 v = 9v$).`
    },
    // Produits & Inverses
    {
      category: "Produits & Inverses",
      question: String.raw`Soit $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$. Quelle est $A^{-1}$ ?`,
      options: [String.raw`$\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$`, String.raw`$\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$`, String.raw`$\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$`, String.raw`$-\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$`],
      answer: 0,
      explain: String.raw`$\det(A) = 2\times 3 - 1\times 5 = 1$, donc $A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$. Vérification : $\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = I_2$.`
    },
    {
      category: "Produits & Inverses",
      question: String.raw`Si $A$ vérifie $A^2 + A - 2\mathbb{I} = 0$, que vaut $A^{-1}$ ?`,
      options: [String.raw`$\dfrac{1}{2}(A + \mathbb{I})$`, String.raw`$-\dfrac{1}{2}(A + \mathbb{I})$`, String.raw`$A - \mathbb{I}$`, String.raw`$\mathbb{I} - A$`],
      answer: 0,
      explain: String.raw`$A^2 + A = 2\mathbb{I} \iff A\cdot \frac{1}{2}(A + \mathbb{I}) = \mathbb{I}$, donc $A$ est inversible et $A^{-1} = \frac{1}{2}(A + \mathbb{I})$.`
    },
    {
      category: "Produits & Inverses",
      question: String.raw`Si $P$ est inversible et $A = P D P^{-1}$, que vaut $(AB)^{-1}$ pour deux matrices inversibles $A, B$ ?`,
      options: [String.raw`$A^{-1} B^{-1}$`, String.raw`$B^{-1} A^{-1}$`, String.raw`$(BA)^{-1}$`, String.raw`$A B^{-1}$`],
      answer: 1,
      explain: String.raw`L'ordre s'inverse : $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = \mathbb{I}$.`
    },
    {
      category: "Produits & Inverses",
      question: String.raw`Soient $A \in \mathcal{M}_{3,4}$ et $B \in \mathcal{M}_{4,2}$. Quelle est la taille de $AB$ ?`,
      options: [String.raw`$4 \times 4$`, String.raw`$3 \times 2$`, String.raw`$2 \times 3$`, String.raw`Produit impossible`],
      answer: 1,
      explain: String.raw`$(3 \times \mathbf{4}) \cdot (\mathbf{4} \times 2)$ donne une matrice de taille **$3 \times 2$** (lignes de $A$ $\times$ colonnes de $B$).`
    },
    // Rang & Noyau
    {
      category: "Rang & Noyau",
      question: String.raw`Soit $A \in \mathcal{M}_{3,5}(\mathbb{R})$ de rang $2$. Que vaut $\dim(\mathrm{Ker}(A))$ ?`,
      options: [String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$5$`],
      answer: 2,
      explain: String.raw`$A$ définit une application linéaire de $\mathbb{R}^5$ dans $\mathbb{R}^3$. Par le théorème du rang, $\dim(\mathrm{Ker}(A)) = 5 - \mathrm{rank}(A) = 5 - 2 = 3$.`
    },
    {
      category: "Rang & Noyau",
      question: String.raw`Si $f : \mathbb{R}^4 \to \mathbb{R}^3$ est linéaire, peut-elle être injective ?`,
      options: [String.raw`Oui, si $\mathrm{rank}(f) = 3$`, String.raw`Non, car $\dim\mathrm{Ker}(f) = 4 - \mathrm{rank}(f) \ge 4 - 3 = 1 > 0$`, String.raw`Oui, si $\det \neq 0$`, String.raw`Cela dépend de la base`],
      answer: 1,
      explain: String.raw`Comme $\mathrm{Ran}(f) \subset \mathbb{R}^3$, on a $\mathrm{rank}(f) \le 3$. Le théorème du rang impose $\dim(\mathrm{Ker}(f)) \ge 1$, donc $f$ n'est jamais injective.`
    },
    {
      category: "Rang & Noyau",
      question: String.raw`Quelle est la dimension de $\mathcal{S}_3(\mathbb{R})$, l'espace des matrices symétriques réelles $3 \times 3$ ?`,
      options: [String.raw`$3$`, String.raw`$6$`, String.raw`$9$`, String.raw`$4$`],
      answer: 1,
      explain: String.raw`Formule du cours : $\dim(\mathcal{S}_n) = \frac{n(n+1)}{2}$. Pour $n = 3$, $\frac{3 \times 4}{2} = 6$ (et $\dim(\mathcal{A}_3) = 3$, $6+3=9$).`
    },
    {
      category: "Rang & Noyau",
      question: String.raw`Soient $F, G \subset \mathbb{R}^5$ tels que $\dim F = 3$, $\dim G = 3$ et $\dim(F + G) = 4$. Que vaut $\dim(F \cap G)$ ?`,
      options: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
      answer: 2,
      explain: String.raw`Formule de Grassmann : $\dim(F \cap G) = \dim F + \dim G - \dim(F + G) = 3 + 3 - 4 = 2$.`
    },
    // Complexes
    {
      category: "Complexes",
      question: String.raw`Mettre $\dfrac{1}{1 + i}$ sous forme cartésienne $a + ib$.`,
      options: [String.raw`$\dfrac{1}{2} - \dfrac{i}{2}$`, String.raw`$\dfrac{1}{2} + \dfrac{i}{2}$`, String.raw`$1 - i$`, String.raw`$-\dfrac{1}{2} + \dfrac{i}{2}$`],
      answer: 0,
      explain: String.raw`On multiplie haut et bas par le conjugué $1 - i$ : $\frac{1 - i}{|1+i|^2} = \frac{1 - i}{2} = \frac{1}{2} - \frac{i}{2}$.`
    },
    {
      category: "Complexes",
      question: String.raw`Soit $j = e^{2i\pi/3}$. Que vaut $1 + j + j^2$ ?`,
      options: [String.raw`$1$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$3j$`],
      answer: 1,
      explain: String.raw`Somme des racines cubiques de l'unité : $\frac{1 - j^3}{1 - j} = 0$ car $j^3 = 1$ et $j \neq 1$. (Tombe aux Partiels 2025 & 2026 !)`
    },
    {
      category: "Complexes",
      question: String.raw`Quelles sont les deux racines carrées de $3 + 4i$ dans $\mathbb{C}$ ?`,
      options: [String.raw`$\pm(2 + i)$`, String.raw`$\pm(2 - i)$`, String.raw`$\pm(1 + 2i)$`, String.raw`$\pm(\sqrt{3} + 2i)$`],
      answer: 0,
      explain: String.raw`$x^2 - y^2 = 3$, $x^2 + y^2 = \sqrt{9+16} = 5 \implies x^2 = 4, y^2 = 1$, et $2xy = 4 > 0$ donc même signe : $\pm(2 + i)$. Vérification : $(2+i)^2 = 4+4i-1 = 3+4i$.`
    },
    {
      category: "Complexes",
      question: String.raw`Que vaut le module de $e^{2 - 5i}$ ?`,
      options: [String.raw`$1$`, String.raw`$e^2$`, String.raw`$e^{-5}$`, String.raw`$\sqrt{29}$`],
      answer: 1,
      explain: String.raw`$|e^{a + ib}| = e^{\mathrm{Re}(z)} |e^{ib}| = e^a \cdot 1 = e^2$.`
    },
    // Produit scalaire & Normes
    {
      category: "Produit scalaire & Normes",
      question: String.raw`Dans $\mathbb{C}^2$ muni du produit scalaire usuel $(x|y) = x_1\overline{y_1} + x_2\overline{y_2}$, que vaut $((1, i) \mid (i, 1))$ ?`,
      options: [String.raw`$0$`, String.raw`$2i$`, String.raw`$-2i$`, String.raw`$2$`],
      answer: 0,
      explain: String.raw`$1 \cdot \overline{i} + i \cdot \overline{1} = 1(-i) + i(1) = 0$ : ces deux vecteurs sont orthogonaux dans $\mathbb{C}^2$ !`
    },
    {
      category: "Produit scalaire & Normes",
      question: String.raw`Soient $u, v \in \mathbb{R}^3$ orthogonaux avec $\|u\| = 3$ et $\|v\| = 4$. Que vaut $\|u + v\|$ ?`,
      options: [String.raw`$7$`, String.raw`$5$`, String.raw`$\sqrt{7}$`, String.raw`$1$`],
      answer: 1,
      explain: String.raw`Théorème de Pythagore : $\|u + v\|^2 = \|u\|^2 + \|v\|^2 = 9 + 16 = 25$, donc $\|u + v\| = 5$.`
    },
    {
      category: "Produit scalaire & Normes",
      question: String.raw`Si $Q \in O_3(\mathbb{R})$ est une matrice orthogonale, quelle propriété est toujours vraie ?`,
      options: [String.raw`$\det(Q) = 1$`, String.raw`$Q^\top = Q$`, String.raw`$\|Qx\| = \|x\|$ pour tout $x \in \mathbb{R}^3$`, String.raw`$\mathrm{Tr}(Q) = 3$`],
      answer: 2,
      explain: String.raw`Une matrice orthogonale vérifie $Q^\top Q = \mathbb{I}$, donc $\|Qx\|^2 = (Qx|Qx) = (x|Q^\top Q x) = \|x\|^2$. (Attention : $\det(Q)$ vaut $\pm 1$, pas toujours $+1$ !)`
    },
    {
      category: "Produit scalaire & Normes",
      question: String.raw`Que vaut la norme de Frobenius $\|I_3\|_F = \sqrt{\mathrm{Tr}(I_3^\top I_3)}$ ?`,
      options: [String.raw`$1$`, String.raw`$\sqrt{3}$`, String.raw`$3$`, String.raw`$9$`],
      answer: 1,
      explain: String.raw`$\mathrm{Tr}(I_3^\top I_3) = \mathrm{Tr}(I_3) = 3$, donc $\|I_3\|_F = \sqrt{3}$.`
    }
  ];

  // Utilitaires de génération aléatoire (résultats 100 % exacts calculés en JS)
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function shuffleWithAnswer(correct, wrongs) {
    const seen = new Set([correct]);
    const list = [correct];
    for (let i = 0; i < wrongs.length && list.length < 4; i++) {
      if (!seen.has(wrongs[i])) {
        seen.add(wrongs[i]);
        list.push(wrongs[i]);
      }
    }
    let bump = 1;
    while (list.length < 4) {
      const candidate = "$" + (bump++) + "$";
      if (!seen.has(candidate)) {
        seen.add(candidate);
        list.push(candidate);
      }
    }
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    }
    return { options: list, answer: list.indexOf(correct) };
  }

  function genDet2x2() {
    const a = randInt(-5, 6), b = randInt(-5, 6), c = randInt(-5, 6), d = randInt(-5, 6);
    const det = a * d - b * c;
    const alt1 = a * d + b * c;
    const alt2 = b * c - a * d;
    const alt3 = det + (det >= 0 ? 2 : -2);
    const pack = shuffleWithAnswer("$" + det + "$", ["$" + alt1 + "$", "$" + alt2 + "$", "$" + alt3 + "$", "$" + (det + 1) + "$", "$" + (det - 1) + "$"]);
    return {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Calculer mentalement $\begin{vmatrix} ` + a + " & " + b + String.raw` \\ ` + c + " & " + d + String.raw` \end{vmatrix}$.`,
      options: pack.options,
      answer: pack.answer,
      explain: String.raw`$\det = (` + a + String.raw`) \times (` + d + String.raw`) - (` + b + String.raw`) \times (` + c + ") = " + (a * d) + " - (" + (b * c) + ") = " + det + ".$"
    };
  }

  function genDet3x3() {
    const a = randInt(-3, 4) || 1;
    const b = randInt(-4, 4), c = randInt(-4, 4), d = randInt(-4, 4), e = randInt(-4, 4);
    const f = randInt(-3, 4), g = randInt(-3, 4);
    // Développable immédiatement par la 1re colonne : [a,0,0]^T
    const det = a * (b * e - c * d);
    const alt1 = -det;
    const alt2 = a * (b * e + c * d);
    const alt3 = b * e - c * d;
    const pack = shuffleWithAnswer("$" + det + "$", ["$" + alt1 + "$", "$" + alt2 + "$", "$" + alt3 + "$", "$" + (det + 2) + "$", "$" + (det - 3) + "$"]);
    return {
      category: "Déterminants 2×2 & 3×3",
      question: String.raw`Calculer sans calculatrice $\begin{vmatrix} ` + a + " & " + f + " & " + g + String.raw` \\ 0 & ` + b + " & " + c + String.raw` \\ 0 & ` + d + " & " + e + String.raw` \end{vmatrix}$.`,
      options: pack.options,
      answer: pack.answer,
      explain: String.raw`En développant selon la **1re colonne** (deux zéros !), on obtient $` + a + String.raw` \begin{vmatrix} ` + b + " & " + c + String.raw` \\ ` + d + " & " + e + String.raw` \end{vmatrix} = ` + a + String.raw` \times (` + (b * e - c * d) + ") = " + det + ".$"
    };
  }

  function genCharPoly2x2() {
    const a = randInt(-4, 5), b = randInt(-3, 4), c = randInt(-3, 4), d = randInt(-4, 5);
    const tr = a + d;
    const det = a * d - b * c;
    function fmtPoly(t, dt, signPos) {
      const tPart = t === 0 ? "" : (t > 0 ? " - " + (t === 1 ? "" : t) + "\\lambda" : " + " + (t === -1 ? "" : -t) + "\\lambda");
      const dPart = dt === 0 ? "" : (dt > 0 ? " + " + dt : " - " + (-dt));
      const base = "\\lambda^2" + tPart + dPart;
      if (signPos) return "$" + base + "$";
      const tAlt = t === 0 ? "" : (t > 0 ? " + " + (t === 1 ? "" : t) + "\\lambda" : " - " + (t === -1 ? "" : -t) + "\\lambda");
      return "$\\lambda^2" + tAlt + dPart + "$";
    }
    const correct = fmtPoly(tr, det, true);
    const w1 = fmtPoly(-tr, det, true);
    const w2 = fmtPoly(tr, -det, true);
    const w3 = fmtPoly(tr + 1, det, true);
    const w4 = fmtPoly(tr, det + 2, true);
    const pack = shuffleWithAnswer(correct, [w1, w2, w3, w4]);
    return {
      category: "Trace & Valeurs propres",
      question: String.raw`Pour $A = \begin{pmatrix} ` + a + " & " + b + String.raw` \\ ` + c + " & " + d + String.raw` \end{pmatrix}$, que vaut $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}_2)$ ?`,
      options: pack.options,
      answer: pack.answer,
      explain: String.raw`En dimension $2$, $\chi_A(\lambda) = \det(A - \lambda \mathbb{I}_2) = \lambda^2 - \mathrm{Tr}(A)\lambda + \det(A)$. Ici $\mathrm{Tr}(A) = ` + tr + String.raw`$ et $\det(A) = ` + det + "$, donc $\\chi_A(\\lambda) = " + correct.slice(1, -1) + ".$"
    };
  }

  function genMatVec2x2() {
    const a = randInt(-3, 4), b = randInt(-3, 4), c = randInt(-3, 4), d = randInt(-3, 4);
    const x = randInt(-3, 4) || 2, y = randInt(-3, 4) || -1;
    const r1 = a * x + b * y;
    const r2 = c * x + d * y;
    const fmtVec = function (u, v) { return String.raw`$\begin{pmatrix} ` + u + String.raw` \\ ` + v + String.raw` \end{pmatrix}$`; };
    const pack = shuffleWithAnswer(
      fmtVec(r1, r2),
      [fmtVec(r2, r1), fmtVec(a * x + c * y, b * x + d * y), fmtVec(r1 + 1, r2), fmtVec(r1, r2 - 2), fmtVec(r1 - 1, r2 + 1)]
    );
    return {
      category: "Produits & Inverses",
      question: String.raw`Calculer le produit $\begin{pmatrix} ` + a + " & " + b + String.raw` \\ ` + c + " & " + d + String.raw` \end{pmatrix}\begin{pmatrix} ` + x + String.raw` \\ ` + y + String.raw` \end{pmatrix}$.`,
      options: pack.options,
      answer: pack.answer,
      explain: String.raw`Ligne par colonne : $r_1 = (` + a + ")(" + x + ") + (" + b + ")(" + y + ") = " + r1 + String.raw`$, $r_2 = (` + c + ")(" + x + ") + (" + d + ")(" + y + ") = " + r2 + ".$"
    };
  }

  function genDotProduct3D() {
    const u = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
    const v = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
    const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const pack = shuffleWithAnswer(
      "$" + dot + "$",
      ["$" + (-dot) + "$", "$" + (dot + 2) + "$", "$" + (dot - 1) + "$", "$" + (dot + 3) + "$", "$" + (u[0] * v[0] + u[1] * v[1] - u[2] * v[2]) + "$"]
    );
    return {
      category: "Produit scalaire & Normes",
      question: String.raw`Dans $\mathbb{R}^3$ (produit scalaire usuel), calculer $(u | v)$ pour $u = (` + u.join(", ") + String.raw`)$ et $v = (` + v.join(", ") + String.raw`)$.`,
      options: pack.options,
      answer: pack.answer,
      explain: String.raw`$(u|v) = (` + u[0] + ")(" + v[0] + ") + (" + u[1] + ")(" + v[1] + ") + (" + u[2] + ")(" + v[2] + ") = " + (u[0] * v[0]) + " + (" + (u[1] * v[1]) + ") + (" + (u[2] * v[2]) + ") = " + dot + ".$"
    };
  }

  function makeDynamicDrill(category) {
    if (category === "Déterminants 2×2 & 3×3" && Math.random() < 0.7) {
      return Math.random() < 0.5 ? genDet2x2() : genDet3x3();
    }
    if (category === "Trace & Valeurs propres" && Math.random() < 0.6) {
      return genCharPoly2x2();
    }
    if (category === "Produits & Inverses" && Math.random() < 0.55) {
      return genMatVec2x2();
    }
    if (category === "Produit scalaire & Normes" && Math.random() < 0.55) {
      return genDotProduct3D();
    }
    if (category === "Mixte" && Math.random() < 0.55) {
      return randomFrom([genDet2x2, genDet3x3, genCharPoly2x2, genMatVec2x2, genDotProduct3D])();
    }
    return null;
  }

  let lastDrillQ = "";
  S.nextDrill = function (category) {
    const dyn = makeDynamicDrill(category);
    if (dyn && dyn.question !== lastDrillQ) {
      lastDrillQ = dyn.question;
      return dyn;
    }
    const pool = category === "Mixte"
      ? S.DRILL_BANK
      : S.DRILL_BANK.filter(function (d) { return d.category === category; });
    if (!pool.length) return S.DRILL_BANK[0];
    let pick = randomFrom(pool);
    for (let tries = 0; tries < 6 && pick.question === lastDrillQ && pool.length > 1; tries++) {
      pick = randomFrom(pool);
    }
    lastDrillQ = pick.question;
    return pick;
  };
})();
