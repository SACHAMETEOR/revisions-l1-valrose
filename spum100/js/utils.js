/* ==========================================================================
   SPUM100 — Utilitaires : Stockage, KaTeX, Vérificateur rédaction,
   Squelettes de preuve 20/20, Entraîneur réflexes sans calculatrice
   100 % hors-ligne (namespace window.SPUM100)
   ========================================================================== */
(function () {
  "use strict";

  const S = (window.SPUM100 = window.SPUM100 || {});
  const STORAGE_KEY = "spum100_revision_v1";

  const DEFAULT_STATE = {
    theme: "dark",
    courseMode: "detailed", // "detailed" | "express"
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
      activeExamId: "ct-2026-01",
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
        app: "SPUM100_Site_Revision",
        exportedAt: new Date().toISOString(),
        data: stateCache
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "progression-spum100-" + new Date().toISOString().slice(0, 10) + ".json";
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
  // Protège $$...$$, $...$ et `...` avant d'interpréter **gras**, *italique* et \n
  S.fmtMathText = function (text) {
    const raw = String(text == null ? "" : text);
    const mathBlocks = [];
    const codeBlocks = [];

    // 1. Isoler $$...$$ puis $...$ sur texte brut (non échappé), puis échapper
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

    // 2. Échapper le reste du HTML
    let html = S.escapeHtml(protectedStr);

    // 3. Isoler `...`
    html = html.replace(/`([^`]+)`/g, function (_m, code) {
      const idx = codeBlocks.length;
      codeBlocks.push('<code class="inline-code">' + code + "</code>");
      return "\u0000CODE" + idx + "\u0000";
    });

    // 4. Gras / italique / sauts de ligne
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, "$1<em>$2</em>");
    html = html.replace(/\n/g, "<br>");

    // 5. Restaurer code puis maths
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
      // Garde le texte lisible en cas d'exception rare
    }
  };

  /* ---------- Vérificateur / Coach de rédaction SPUM100 ---------- */
  S.REDACTION_PRESETS = [
    {
      label: "Copie piégée (Rolle + notations)",
      text: String.raw`Montrons que f' s'annule sur ]0, 1[.
Pour cela, on pose x le réel tel que f(x) = (x^2 + 1)'.
∀ x ∈ [0, 1], f est continue et dérivable sur [0, 1], et f(0) = f(1).
D'après le théorème de Rolle, ∃ c ∈ ]0, 1[ tel que f'(c) = 0.`
    },
    {
      label: "Copie piégée (IPP & réciproque)",
      text: String.raw`On veut calculer ∫ u ln(u) du par IPP avec f(u) = ln(u) et g'(u) = u.
Donc I = [u^2/2 ln(u)] - ∫ u/2 du.
De plus, arccos est dérivable sur [-1, 1] et (arccos(ln(x)))' = -1/(x sqrt(1 - (ln x)^2)).
Enfin, f(A ∩ B) = f(A) ∩ f(B) et si f'(x) = 0 alors f est constante.`
    },
    {
      label: "Copie modèle 20/20 (Rolle)",
      text: String.raw`Soit f : [0, 1] → R définie par f(x) = 3x^4 - 11x^3 + 12x^2 - 4x + 2.
La fonction f est polynomiale, donc continue sur l'intervalle fermé [0, 1] et dérivable sur l'intervalle ouvert ]0, 1[.
De plus, f(0) = 2 et f(1) = 3 - 11 + 12 - 4 + 2 = 2, donc f(0) = f(1).
D'après le théorème de Rolle, il existe un réel c dans ]0, 1[ tel que f'(c) = 0.`
    }
  ];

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

      // 1. Notation abusive (f(x))'
      if (/\([^)\n]*[a-zA-Z0-9][^)\n]*\)\s*'/.test(t) && !/\(\s*f\s*\^\s*\{?-1\}?\s*\)\s*'/.test(t) && !/\(\s*g\s*\\circ\s*f\s*\)\s*'/.test(t) && !/\(\s*f\s*\\cdot\s*g\s*\)\s*'/.test(t)) {
        push(
          n,
          "error",
          "Notation dérivée bannie : `(...)'` appliquée à une expression",
          "N'écris jamais `(f(x))'` ni `(x^2 + 1)'`. Utilise `f'(x)` ou introduis une fonction auxiliaire nommée (`On pose u(x) = ...` puis `u'(x)`)."
        );
      }

      // 2. Quantificateurs ∀ / ∃ dans une phrase en français
      if (/(∀|∃|\\forall|\\exists)/.test(t) && /[a-zA-Zéèêàùôç]{3,}/.test(t.replace(/\\(forall|exists)/g, ""))) {
        push(
          n,
          "error",
          "Symbole logique `∀` ou `∃` mêlé à une phrase en français",
          "Remplace `∀` par « pour tout … » et `∃` par « il existe … » dans une phrase rédigée (ou écris toute la proposition en symboles après deux-points)."
        );
      }

      // 3. Symbole ∈ remplaçant un verbe (hors « Soit x ∈ ... »)
      if (/(∈|\\in\b)/.test(t) && !/\b(soit|soient)\b/i.test(t) && /[a-zA-Zéèêàùôç]{4,}/.test(t.replace(/\\in\b/g, ""))) {
        if (/^[A-Za-z0-9()_]+\s*(∈|\\in)\s*[^,;:]+$/.test(t)) {
          // Pure formule isolée : ok
        } else {
          push(
            n,
            "warning",
            "Symbole `∈` détecté dans une phrase rédigée",
            "Dans une phrase en français, préfère « appartenant à » ou « dans ». Le seul mélange courant autorisé par le cours est « Soit $x \\in E$. »."
          );
        }
      }

      // 4. Confusion « On pose X le/la/un/une ... »
      if (/\b(on\s+)?pos(e|ons)\s+[a-zA-Z][a-zA-Z0-9_]*\s+(le|la|l'|un|une|les)\b/i.test(t)) {
        push(
          n,
          "error",
          "Confusion grammaticale entre « poser » et « noter »",
          "Écris soit **« On pose $K = \\dots$ »** (avec le signe `=`), soit **« On note $K$ le réel $\\dots$ »** (sans signe `=`)."
        );
      }

      // 5. arccos / arcsin dérivable sur [-1, 1] fermé
      if (/(arccos|arcsin)/i.test(t) && /d[eé]rivabl/i.test(t) && /\[\s*-?1\s*,\s*1\s*\]/.test(t)) {
        push(
          n,
          "error",
          "Crochets fermés $[-1, 1]$ pour la dérivabilité de $\\arccos$ ou $\\arcsin$",
          "$\\arccos$ et $\\arcsin$ sont continues sur $[-1, 1]$, mais dérivables uniquement sur l'intervalle **ouvert** $]-1, 1[$ (tangentes verticales en $\\pm 1$)."
        );
      }

      // 6. Racine carrée dérivable sur [0, ...
      if (/(√|\\sqrt|racine)/i.test(t) && /d[eé]rivabl/i.test(t) && /\[\s*0\s*,/.test(t)) {
        push(
          n,
          "error",
          "Crochet fermé en $0$ pour la dérivabilité d'une racine carrée",
          "Ouvre toujours le crochet là où le terme sous la racine s'annule : $D_{\\sqrt{u}}' \\implies u(x) > 0$ (ex. $]0, +\\infty[$)."
        );
      }

      // 7. Piège f(A ∩ B) = f(A) ∩ f(B)
      if (/f\s*\(\s*A\s*(∩|\\cap)\s*B\s*\)\s*=\s*f\s*\(\s*A\s*\)\s*(∩|\\cap)\s*f\s*\(\s*B\s*\)/.test(t)) {
        push(
          n,
          "error",
          "Fausse égalité ensembliste : $f(A \\cap B) = f(A) \\cap f(B)$",
          "On a seulement l'inclusion **$f(A \\cap B) \\subset f(A) \\cap f(B)$** en général (l'égalité est vraie pour $f^{-1}$, ou si $f$ est injective)."
        );
      }

      // 8. Rolle / TAF avec dérivabilité sur un fermé [a, b]
      if (/(rolle|taf|accroissements finis)/i.test(fullLower) && /d[eé]rivabl/i.test(t) && /\[[^\]]+,[^\]]+\]/.test(t) && !/\][^,]+,[^\]]+\[/.test(t)) {
        push(
          n,
          "warning",
          "Vérifie le statut des bornes pour Rolle / TAF",
          "Le théorème de Rolle et le TAF demandent : **continue sur le fermé $[a, b]$** et **dérivable sur l'ouvert $]a, b[$**."
        );
      }

      // 9. Variable x sans « Soit » sur tout le texte
      if (/\bf\s*\(\s*x\s*\)/.test(t) && /d[eé]finit/i.test(t) && /\bf\s*:\s*(R|\\mathbb\{R\})\s*(→|\\to)/.test(t) && /(√|\\sqrt|\\ln)/.test(t)) {
        push(
          n,
          "warning",
          "Précision Nivoche : $f : \\mathbb{R} \\to \\mathbb{R}$ avec $\\sqrt{\\cdot}$ ou $\\ln$",
          "Si $f$ n'est pas définie sur tout $\\mathbb{R}$, écris « la fonction $f$ de $\\mathbb{R}$ dans $\\mathbb{R}$ » (et non l'application $f : \\mathbb{R} \\to \\mathbb{R}$)."
        );
      }
    });

    // Vérifications globales sur la preuve
    if (/(rolle|taf|accroissements finis)/i.test(fullLower)) {
      if (!/continu/i.test(fullLower)) {
        push(1, "error", "Hypothèse manquante : continuité sur $[a, b]$", "Avant d'appliquer Rolle ou le TAF, énonce explicitement que la fonction est **continue sur le fermé $[a, b]$**.");
      }
      if (!/d[eé]rivabl/i.test(fullLower)) {
        push(1, "error", "Hypothèse manquante : dérivabilité sur $]a, b[$", "Énonce explicitement que la fonction est **dérivable sur l'ouvert $]a, b[$**.");
      }
      if (/rolle/i.test(fullLower) && !/=\s*f\s*\(/.test(fullLower) && !/f\(a\)\s*=\s*f\(b\)/.test(fullLower)) {
        push(1, "warning", "Hypothèse manquante pour Rolle : $f(a) = f(b)$", "Vérifie et écris explicitement l'égalité des images aux bornes : $f(a) = f(b) = \\dots$.");
      }
    }

    if (/(ipp|int[eé]gration par parties)/i.test(fullLower)) {
      if (!/(c\^1|c1|c¹|classe\s*\$?\\?mathcal\{?c\}?\^1)/i.test(fullLower)) {
        push(1, "warning", "Hypothèse manquante pour l'IPP : classe $\\mathcal{C}^1$", "Précise que les deux fonctions $u$ et $v$ sont de **classe $\\mathcal{C}^1$ sur $[a, b]$** (dérivables à dérivée continue).");
      }
    }

    if (/changement de variable/i.test(fullLower)) {
      if (!/(c\^1|c1|c¹|classe)/i.test(fullLower)) {
        push(1, "warning", "Hypothèse manquante pour le changement de variable", "Précise que $\\varphi$ est de **classe $\\mathcal{C}^1$** et que $f$ est **continue**, puis transforme explicitement les bornes.");
      }
    }

    if (/f'[^=]*=\s*0/.test(fullLower) && /constante/i.test(fullLower) && !/intervalle/i.test(fullLower)) {
      push(1, "warning", "Hypothèse cruciale oubliée : mot « intervalle »", "Dire « $f' = 0 \\implies f$ constante » est faux sur $\\mathbb{R}^*$ ! Précise toujours **« sur l'intervalle $I$ »**.");
    }

    if (/\bx\b/.test(raw) && !/\b(soit|soient|pour tout|pour tous|pour x|pour réel|on pose|on note|on consid[eè]re)\b/i.test(raw)) {
      push(1, "warning", "Variable $x$ peut-être non introduite", "Assure-toi que chaque lettre ($x, y, t, c, \\varepsilon, \\delta, h$) est introduite avant d'être utilisée (« Soit $x \\in \\dots$ » ou « Pour tout réel $x$ »).");
    }

    return diags;
  };

  /* ---------- Squelettes de rédaction 20/20 ---------- */
  S.PROOF_SKELETONS = [
    {
      id: "sk-incl",
      title: "Montrer une inclusion $A \\subset B$ (ou égalité $A = B$)",
      chapter: "Ch. 1",
      body: String.raw`**Inclusion $A \subset B$ :**
Soit $x \in A$. *(Traduire l'appartenance à $A$.)*
Par conséquent, *(chaîne d'implications rigoureuses)*, donc $x \in B$.
On conclut que $A \subset B$.

**Égalité $A = B$ :**
- *Méthode 1 (double inclusion) :* Montrer $A \subset B$, puis montrer $B \subset A$. Conclure $A = B$.
- *Méthode 2 (équivalence) :* Soit $x \in E$. On a $x \in A \iff \dots \iff x \in B$. Donc $A = B$.`
    },
    {
      id: "sk-df",
      title: "Déterminer $D_f$ et $D_{f'}$",
      chapter: "Ch. 1 / Ch. 5",
      body: String.raw`**Domaine de définition $D_f$ :**
Soit $x \in \mathbb{R}$. La quantité $f(x)$ est bien définie si et seulement si :
- *(dénominateur)* $\neq 0$,
- *(terme sous racine carrée)* $\ge 0$,
- *(argument du $\ln$)* $> 0$,
- *(argument de $\arcsin$ ou $\arccos$)* dans $[-1, 1]$.
Résoudre le système et conclure sous forme d'intervalle ou de réunion d'intervalles disjoints.

**Domaine de dérivabilité $D_{f'}$ :**
Citer les théorèmes d'opérations et de composition sur les fonctions usuelles dérivables, en **ouvrant les crochets** là où une racine s'annule ($u(x) > 0$) et là où $\arcsin/\arccos$ vaut $\pm 1$ ($u(x) \in ]-1, 1[$).`
    },
    {
      id: "sk-parite-per",
      title: "Étudier la parité, l'imparité et la périodicité",
      chapter: "Ch. 2",
      body: String.raw`**Parité / imparité :**
1. Vérifier d'abord que $D_f$ est **symétrique par rapport à $0$** : pour tout $x \in D_f$, $-x \in D_f$. *(Sinon $f$ n'est ni paire ni impaire !)*
2. Soit $x \in D_f$. Calculer $f(-x)$ et comparer à $f(x)$ et à $-f(x)$.
3. Pour réfuter la parité (resp. imparité), un seul contre-exemple suffit ($f(1) \neq f(-1)$, ou $f(0) \neq 0$ pour impaire).

**Périodicité :**
1. Choisir $T > 0$. Vérifier que pour tout $x \in D_f$, $x + T \in D_f$ et $x - T \in D_f$.
2. Soit $x \in D_f$. Montrer que $f(x + T) = f(x)$.`
    },
    {
      id: "sk-deriv-pt",
      title: "Étudier la dérivabilité en un point $x_0$",
      chapter: "Ch. 5",
      body: String.raw`Calculons d'abord $f(x_0) = \dots$
Pour tout réel $x \neq x_0$ appartenant à $D_f$, formons le taux d'accroissement :
$$\tau(x) = \frac{f(x) - f(x_0)}{x - x_0} = \dots$$
*(Si la fonction est définie par morceaux ou avec valeur absolue, étudier séparément $\lim_{x \to x_0^-} \tau(x)$ et $\lim_{x \to x_0^+} \tau(x)$.)*
- Si les limites existent, sont **finies** et égales à un réel $\ell$, alors $f$ est dérivable en $x_0$ et $f'(x_0) = \ell$.
- Sinon (limite infinie ou limites à gauche/droite différentes), $f$ n'est pas dérivable en $x_0$.`
    },
    {
      id: "sk-rolle",
      title: "Appliquer le Théorème de Rolle",
      chapter: "Ch. 5",
      body: String.raw`On considère la fonction $f$ définie sur $[a, b]$ (avec $a < b$).
1. $f$ est **continue sur l'intervalle fermé** $[a, b]$ *(justifier : polynôme, somme/composée de fonctions continues…)*.
2. $f$ est **dérivable sur l'intervalle ouvert** $]a, b[$ *(justifier)*.
3. $f(a) = \dots$ et $f(b) = \dots$, donc $f(a) = f(b)$.

D'après le théorème de Rolle, il existe un réel $c$ dans $]a, b[$ tel que $f'(c) = 0$.`
    },
    {
      id: "sk-taf",
      title: "Appliquer le TAF ou l'IAF",
      chapter: "Ch. 5",
      body: String.raw`Soient $a < b$ deux réels appartenant à $I$.
1. La fonction $f$ est **continue sur l'intervalle fermé** $[a, b]$.
2. La fonction $f$ est **dérivable sur l'intervalle ouvert** $]a, b[$.

- **Pour le TAF :** D'après le théorème des accroissements finis, il existe un réel $c$ dans $]a, b[$ tel que :
  $$f(b) - f(a) = f'(c)(b - a).$$
- **Pour l'IAF :** De plus, pour tout $x \in ]a, b[$, $|f'(x)| \le M$ (avec $M \ge 0$). D'après l'inégalité des accroissements finis, $|f(b) - f(a)| \le M |b - a|$.`
    },
    {
      id: "sk-etude",
      title: "Étude complète de fonction & asymptotes",
      chapter: "Ch. 6",
      body: String.raw`1. **Domaine de définition** $D_f$.
2. **Parité / imparité / périodicité** (réduction du domaine d'étude et symétries / translations du graphe).
3. **Domaine de dérivabilité** $D_{f'}$ et calcul de $f'(x)$ (sans écrire $(f(x))'$).
4. **Signe de $f'(x)$** et variations sur chaque intervalle du domaine.
5. **Limites aux bornes** de $D_f$ et **tableau de variations** complet (valeurs exactes aux extrema).
6. **Asymptotes :** verticale $x = a$ (limite infinie en $a^\pm$), horizontale $y = b$ (limite finie $b$ en $\pm\infty$), oblique $y = ax + b$ ($\lim_{x\to\pm\infty} (f(x) - (ax+b)) = 0$, ou $a = \lim \frac{f(x)}{x}$ et $b = \lim (f(x) - ax)$) + position relative via le signe de $f(x) - (ax+b)$.
7. **Allure du graphe** (repère orthonormé, asymptotes, tangentes remarquables, extrema).`
    },
    {
      id: "sk-bij",
      title: "Montrer qu'une fonction est bijective et trouver $f^{-1}$",
      chapter: "Ch. 7",
      body: String.raw`**Méthode 1 (Théorème de la bijection) :**
1. $f$ est **continue** sur l'intervalle $I$ *(justifier par composition/opérations)*.
2. $f$ est **strictement croissante** (resp. **strictement décroissante**) sur $I$ *(via étude de $f'$ ou composition de fonctions strictement monotones)*.
3. Calculer l'intervalle image $J = f(I)$ (valeurs ou limites aux bornes, en inversant l'ordre si décroissante).
D'après le théorème de la bijection, $f$ réalise une bijection de $I$ sur $J$.

**Expression de $f^{-1}$ :**
Soit $y$ appartenant à $J$ et soit $x$ appartenant à $I$. Résoudre par équivalences :
$$f(x) = y \iff \dots \iff x = g(y).$$
Conclure : pour tout réel $x$ de $J$, $f^{-1}(x) = g(x)$.`
    },
    {
      id: "sk-deriv-inv",
      title: "Dérivabilité et dérivée de $f^{-1}$",
      chapter: "Ch. 7",
      body: String.raw`**Méthode 1 (si $f^{-1}$ est exprimée avec $\ln, \exp, \arccos, \arcsin, \arctan$) :**
Citer le domaine de dérivabilité de chaque fonction composée et vérifier que l'argument de la fonction extérieure reste dans son domaine de dérivabilité (ex. $\ln(x) \in ]-1, 1[$ pour $\arccos$). Conclure par composition et appliquer la règle de dérivation composée.

**Méthode 2 (théorème de dérivation de la réciproque) :**
1. $f$ est strictement monotone et dérivable sur l'intervalle ouvert $I$.
2. Pour tout $t$ appartenant à $I$, $f'(t) \neq 0$ *(justifier !).*
Alors $f^{-1}$ est dérivable sur $f(I)$ et, pour tout $x$ appartenant à $f(I)$ :
$$(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}.$$`
    },
    {
      id: "sk-ipp-cdv",
      title: "Intégration par parties (IPP) & changement de variable",
      chapter: "Ch. 8",
      body: String.raw`**IPP :**
Posons, pour tout réel $t$ appartenant à $[a, b]$, $u(t) = \dots$ et $v'(t) = \dots$ (avec $v(t) = \dots$).
Les fonctions $u$ et $v$ sont de **classe $\mathcal{C}^1$ sur $[a, b]$**, et $u'(t) = \dots$.
Par intégration par parties :
$$\int_a^b u(t) v'(t)\,dt = [u(t) v(t)]_a^b - \int_a^b u'(t) v(t)\,dt.$$

**Changement de variable :**
Considérons le changement de variable $t = \varphi(x)$ pour $x$ dans $[a, b]$.
La fonction $\varphi$ est de **classe $\mathcal{C}^1$ sur $[a, b]$** à valeurs dans $I$, la fonction $f$ est **continue sur $I$**, et $\varphi'(x) = \dots$, $\varphi(a) = \dots$, $\varphi(b) = \dots$.
Par changement de variable :
$$\int_a^b f(\varphi(x)) \varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(t)\,dt.$$`
    }
  ];

  /* ---------- Entraîneur réflexes sans calculatrice ---------- */
  S.DRILL_CATEGORIES = [
    "Mixte",
    "Limites & Croissances",
    "Valeurs & Réciproques",
    "Domaines Df & Df'",
    "Dérivées & Réciproques",
    "Primitives & IPP"
  ];

  S.DRILL_BANK = [
    // Limites & Croissances comparées
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to +\infty} \frac{(\ln x)^3}{x^2}$.`,
      options: [String.raw`$0$`, String.raw`$+\infty$`, String.raw`$1$`, String.raw`$3/2$`],
      answer: 0,
      explain: String.raw`On écrit $\frac{(\ln x)^3}{x^2} = \left(\frac{\ln x}{x^{2/3}}\right)^3$. Par croissances comparées (exposant $\frac{2}{3} > 0$), $\lim_{x \to +\infty} \frac{\ln x}{x^{2/3}} = 0$, donc la limite vaut $0^3 = 0$.`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to 0^+} x^2 \ln(x)$.`,
      options: [String.raw`$-\infty$`, String.raw`$0$`, String.raw`$1$`, String.raw`Forme indéterminée non résoluble`],
      answer: 1,
      explain: String.raw`Par croissances comparées, pour tout réel $a > 0$, $\lim_{x \to 0^+} x^a \ln(x) = 0$. Ici $a = 2 > 0$, donc la limite vaut $0$.`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to -\infty} x^4 e^x$.`,
      options: [String.raw`$+\infty$`, String.raw`$-\infty$`, String.raw`$0$`, String.raw`$1$`],
      answer: 2,
      explain: String.raw`Comme $x^4 = |x|^4$, la formule de croissances comparées $\lim_{x \to -\infty} |x|^a e^x = 0$ (pour $a > 0$) donne directement $0$.`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to +\infty} \frac{x^4 - e^x}{(\ln x)^4 + x^5 + e^x}$.`,
      options: [String.raw`$1$`, String.raw`$0$`, String.raw`$-1$`, String.raw`$-\infty$`],
      answer: 2,
      explain: String.raw`En factorisant par $e^x$ en haut et en bas, tous les termes $\frac{x^4}{e^x}$, $\frac{(\ln x)^4}{e^x}$ et $\frac{x^5}{e^x}$ tendent vers $0$ par croissances comparées. Il reste $\frac{-1}{1} = -1$ (CT 2024-25 Ex. 2).`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to +\infty} \left(\sqrt{x + 3} - \sqrt{x^2 + 2}\right)$.`,
      options: [String.raw`$0$`, String.raw`$-\infty$`, String.raw`$+\infty$`, String.raw`$-1$`],
      answer: 1,
      explain: String.raw`On factorise par $x > 0$ : $x\left(\sqrt{\frac{1}{x} + \frac{3}{x^2}} - \sqrt{1 + \frac{2}{x^2}}\right)$. La parenthèse tend vers $0 - 1 = -1$, donc par produit avec $+\infty$, la limite vaut $-\infty$ (Session 2 2024-25).`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to +\infty} \frac{1}{\sqrt{x^2 + 1} - \sqrt{x^2 + 2}}$.`,
      options: [String.raw`$0$`, String.raw`$+\infty$`, String.raw`$-\infty$`, String.raw`$-1$`],
      answer: 2,
      explain: String.raw`En multipliant par l'expression conjuguée $\sqrt{x^2+1}+\sqrt{x^2+2}$, le dénominateur vaut $(x^2+1)-(x^2+2) = -1$. La fraction vaut $-(\sqrt{x^2+1}+\sqrt{x^2+2}) \to -\infty$ (Session 2 2025-26 Ex. 1).`
    },
    {
      category: "Limites & Croissances",
      question: String.raw`Déterminer $\displaystyle \lim_{x \to +\infty} \frac{e^{-x}(3 - \sin x)}{2 + \cos(e^x)}$.`,
      options: [String.raw`$0$`, String.raw`$+\infty$`, String.raw`N'existe pas`, String.raw`$3/2$`],
      answer: 0,
      explain: String.raw`Pour tout réel $x$, $\frac{2}{3} e^{-x} \le \frac{e^{-x}(3 - \sin x)}{2 + \cos(e^x)} \le 4 e^{-x}$. Comme $e^{-x} \to 0$ en $+\infty$, le théorème des gendarmes donne $0$ (CT 2025-26 Ex. 1).`
    },
    // Valeurs remarquables & Réciproques
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\arccos\!\left(-\dfrac{\sqrt{3}}{2}\right)$ ?`,
      options: [String.raw`$-\dfrac{\pi}{6}$`, String.raw`$\dfrac{5\pi}{6}$`, String.raw`$\dfrac{2\pi}{3}$`, String.raw`$\dfrac{7\pi}{6}$`],
      answer: 1,
      explain: String.raw`On cherche l'unique $y \in [0, \pi]$ tel que $\cos(y) = -\frac{\sqrt{3}}{2}$. Comme $\cos(\pi/6) = \frac{\sqrt{3}}{2}$, on a $y = \pi - \frac{\pi}{6} = \frac{5\pi}{6} \in [0, \pi]$.`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\arcsin\!\left(\sin\!\left(\dfrac{5\pi}{6}\right)\right)$ ?`,
      options: [String.raw`$\dfrac{5\pi}{6}$`, String.raw`$-\dfrac{\pi}{6}$`, String.raw`$\dfrac{\pi}{6}$`, String.raw`$\dfrac{\pi}{3}$`],
      answer: 2,
      explain: String.raw`Piège classique ! $\frac{5\pi}{6} \notin [-\frac{\pi}{2}, \frac{\pi}{2}]$. On calcule $\sin(\frac{5\pi}{6}) = \frac{1}{2} = \sin(\frac{\pi}{6})$, et $\frac{\pi}{6} \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, donc la réponse est $\frac{\pi}{6}$.`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\arccos\!\left(\cos\!\left(-\dfrac{\pi}{3}\right)\right)$ ?`,
      options: [String.raw`$-\dfrac{\pi}{3}$`, String.raw`$\dfrac{\pi}{3}$`, String.raw`$\dfrac{2\pi}{3}$`, String.raw`$\dfrac{4\pi}{3}$`],
      answer: 1,
      explain: String.raw`$\cos$ est paire donc $\cos(-\pi/3) = \cos(\pi/3) = \frac{1}{2}$. Comme $\frac{\pi}{3} \in [0, \pi]$, on obtient $\arccos(\cos(-\pi/3)) = \frac{\pi}{3}$.`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\arctan(-1)$ ?`,
      options: [String.raw`$\dfrac{3\pi}{4}$`, String.raw`$-\dfrac{\pi}{4}$`, String.raw`$\dfrac{\pi}{4}$`, String.raw`$-\dfrac{\pi}{2}$`],
      answer: 1,
      explain: String.raw`$\arctan$ est à valeurs dans $]-\frac{\pi}{2}, \frac{\pi}{2}[$. L'unique $y$ dans cet intervalle vérifiant $\tan(y) = -1$ est $-\frac{\pi}{4}$.`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\lim_{x \to -\infty} \arctan(x)$ ?`,
      options: [String.raw`$-\infty$`, String.raw`$0$`, String.raw`$-\dfrac{\pi}{2}$`, String.raw`$-\pi$`],
      answer: 2,
      explain: String.raw`$\arctan$ est la bijection réciproque de $\tan : ]-\frac{\pi}{2}, \frac{\pi}{2}[ \to \mathbb{R}$, strictement croissante. Ainsi $\lim_{x \to -\infty} \arctan(x) = -\frac{\pi}{2}$ (asymptote horizontale $y = -\frac{\pi}{2}$).`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\ln\!\left(e^{-3}\right) + e^{\ln(5)}$ ?`,
      options: [String.raw`$2$`, String.raw`$-3 + e^5$`, String.raw`$8$`, String.raw`$e^{-3} + 5$`],
      answer: 0,
      explain: String.raw`Par définition des bijections réciproques $\ln$ et $\exp$ : $\ln(e^{-3}) = -3$ et $e^{\ln(5)} = 5$, donc $-3 + 5 = 2$.`
    },
    {
      category: "Valeurs & Réciproques",
      question: String.raw`Que vaut $\sin(\arccos(u))$ pour tout réel $u$ appartenant à $[-1, 1]$ ?`,
      options: [String.raw`$\pm \sqrt{1 - u^2}$`, String.raw`$\sqrt{1 - u^2}$`, String.raw`$\sqrt{1 + u^2}$`, String.raw`$1 - u^2$`],
      answer: 1,
      explain: String.raw`Pour $u \in [-1, 1]$, on pose $y = \arccos(u) \in [0, \pi]$. Sur $[0, \pi]$, on a $\sin(y) \ge 0$, donc $\sin(y) = +\sqrt{1 - \cos^2(y)} = \sqrt{1 - u^2}$ (jamais de signe moins !).`
    },
    // Domaines Df & Df'
    {
      category: "Domaines Df & Df'",
      question: String.raw`Quel est le domaine de définition de $f(x) = \sqrt{4x + 8} + \sqrt{6 - 2x}$ ?`,
      options: [String.raw`$[-2, 3]$`, String.raw`$]-2, 3[$`, String.raw`$[-2, +\infty[$`, String.raw`$]-\infty, 3]$`],
      answer: 0,
      explain: String.raw`Il faut $4x + 8 \ge 0$ (soit $x \ge -2$) et $6 - 2x \ge 0$ (soit $x \le 3$). Donc $D_f = [-2, 3]$. Et attention : son domaine de dérivabilité est l'ouvert $D_{f'} = ]-2, 3[$ !`
    },
    {
      category: "Domaines Df & Df'",
      question: String.raw`Quel est le domaine de dérivabilité de $f(x) = \arccos(\ln x)$ ?`,
      options: [String.raw`$[e^{-1}, e]$`, String.raw`$]e^{-1}, e[$`, String.raw`$]0, +\infty[$`, String.raw`$]-1, 1[$`],
      answer: 1,
      explain: String.raw`$D_f = [e^{-1}, e]$ (il faut $x > 0$ et $-1 \le \ln x \le 1$). Pour la dérivabilité, on doit avoir $\ln x \in ]-1, 1[$ (car $\arccos$ n'est pas dérivable en $\pm 1$), donc $D_{f'} = ]e^{-1}, e[$ (CT 2025-26 Ex. 2).`
    },
    {
      category: "Domaines Df & Df'",
      question: String.raw`Quel est le domaine de définition de $f(x) = \dfrac{\sqrt{4x + 1} + \sqrt{6 - 3x}}{x - 3}$ ?`,
      options: [String.raw`$[-1/4, 2]$`, String.raw`$[-1/4, 2] \setminus \{3\}$`, String.raw`$[-1/4, 3[$`, String.raw`$]-1/4, 2[$`],
      answer: 0,
      explain: String.raw`Il faut $x \ge -\frac{1}{4}$, $x \le 2$ et $x \neq 3$. Comme $3 \notin [-\frac{1}{4}, 2]$, l'intersection vaut simplement $[-\frac{1}{4}, 2]$ (Partiel 2025-26 Ex. 2).`
    },
    {
      category: "Domaines Df & Df'",
      question: String.raw`Quel est le domaine de définition de $f(x) = \ln\!\left(\dfrac{x - 3}{x^2 - 4}\right)$ ?`,
      options: [String.raw`$]3, +\infty[$`, String.raw`$]-2, 2[ \cup ]3, +\infty[$`, String.raw`$]-\infty, -2[ \cup ]3, +\infty[$`, String.raw`$\mathbb{R} \setminus \{-2, 2\}$`],
      answer: 1,
      explain: String.raw`Il faut $\frac{x - 3}{(x - 2)(x + 2)} > 0$. Un tableau de signes donne : positif sur $]-2, 2[$ et sur $]3, +\infty[$ (TD 6 Ex. 1).`
    },
    {
      category: "Domaines Df & Df'",
      question: String.raw`Quel est le domaine de dérivabilité de $f(x) = \sqrt{x^2 - 4}$ ?`,
      options: [String.raw`$]-\infty, -2] \cup [2, +\infty[$`, String.raw`$]-\infty, -2[ \cup ]2, +\infty[$`, String.raw`$]2, +\infty[$`, String.raw`$\mathbb{R} \setminus \{-2, 2\}$`],
      answer: 1,
      explain: String.raw`$D_f = ]-\infty, -2] \cup [2, +\infty[$, mais pour la dérivabilité il faut $x^2 - 4 > 0$ strictement, donc on ouvre les crochets en $-2$ et $2$ : $D_{f'} = ]-\infty, -2[ \cup ]2, +\infty[$.`
    },
    // Dérivées & Réciproques
    {
      category: "Dérivées & Réciproques",
      question: String.raw`Pour tout réel $x$ de $]-1, 1[$, que vaut $\arcsin'(x)$ ?`,
      options: [String.raw`$\dfrac{1}{1 + x^2}$`, String.raw`$-\dfrac{1}{\sqrt{1 - x^2}}$`, String.raw`$\dfrac{1}{\sqrt{1 - x^2}}$`, String.raw`$\dfrac{1}{\sqrt{1 + x^2}}$`],
      answer: 2,
      explain: String.raw`$\arcsin'(x) = \frac{1}{\sqrt{1 - x^2}}$ sur $]-1, 1[$ (positive car $\arcsin$ est strictement croissante). $\arccos'$ porte un signe moins, et $\arctan'(x) = \frac{1}{1+x^2}$ sur $\mathbb{R}$.`
    },
    {
      category: "Dérivées & Réciproques",
      question: String.raw`Pour tout réel $x$ de $]e^{-1}, e[$, quelle est la dérivée de $f^{-1}(x) = \arccos(\ln x)$ ?`,
      options: [String.raw`$\dfrac{1}{x\sqrt{1 - (\ln x)^2}}$`, String.raw`$-\dfrac{1}{x\sqrt{1 - (\ln x)^2}}$`, String.raw`$-\dfrac{1}{\sqrt{1 - (\ln x)^2}}$`, String.raw`$-\dfrac{\ln x}{x\sqrt{1 - x^2}}$`],
      answer: 1,
      explain: String.raw`Par dérivation composée : $\arccos'(\ln x) \cdot \ln'(x) = -\frac{1}{\sqrt{1 - (\ln x)^2}} \cdot \frac{1}{x} = -\frac{1}{x\sqrt{1 - (\ln x)^2}}$ (CT 2025-26 Ex. 2).`
    },
    {
      category: "Dérivées & Réciproques",
      question: String.raw`Pour tout réel $x$, quelle est la dérivée de $g(x) = \arctan(e^x)$ ?`,
      options: [String.raw`$\dfrac{e^x}{1 + e^{2x}}$`, String.raw`$\dfrac{1}{1 + e^{2x}}$`, String.raw`$\dfrac{e^x}{1 + e^x}$`, String.raw`$\dfrac{e^x}{\sqrt{1 - e^{2x}}}$`],
      answer: 0,
      explain: String.raw`$\arctan$ est dérivable sur $\mathbb{R}$ avec $\arctan'(u) = \frac{1}{1 + u^2}$. Ici $u(x) = e^x$, donc $u'(x) = e^x$ et $g'(x) = \frac{e^x}{1 + (e^x)^2} = \frac{e^x}{1 + e^{2x}}$.`
    },
    {
      category: "Dérivées & Réciproques",
      question: String.raw`Quelle est la dérivée de $f(x) = 3^x$ pour tout réel $x$ ?`,
      options: [String.raw`$x \cdot 3^{x-1}$`, String.raw`$3^x$`, String.raw`$\ln(3) \cdot 3^x$`, String.raw`$\dfrac{3^x}{\ln 3}$`],
      answer: 2,
      explain: String.raw`Par définition, $3^x = e^{x \ln 3}$. Par composition, sa dérivée vaut $\ln(3) e^{x \ln 3} = \ln(3) \cdot 3^x$.`
    },
    {
      category: "Dérivées & Réciproques",
      question: String.raw`Quelle est la dérivée de $f(x) = \dfrac{2x^2 - 2x + 5}{1 - 2x}$ sur $\mathbb{R} \setminus \{\frac{1}{2}\}$ ?`,
      options: [String.raw`$\dfrac{-4x^2 + 4x + 8}{(1 - 2x)^2}$`, String.raw`$\dfrac{4x^2 - 4x - 8}{(1 - 2x)^2}$`, String.raw`$\dfrac{-4x^2 + 4x - 12}{(1 - 2x)^2}$`, String.raw`$\dfrac{4x - 2}{-2}$`],
      answer: 0,
      explain: String.raw`Numérateur : $(4x - 2)(1 - 2x) - (2x^2 - 2x + 5)(-2) = (-8x^2 + 8x - 2) + (4x^2 - 4x + 10) = -4x^2 + 4x + 8 = -4(x+1)(x-2)$ (CT 2024-25 Ex. 3).`
    },
    // Primitives & IPP
    {
      category: "Primitives & IPP",
      question: String.raw`Quelle est une primitive de $f(x) = \dfrac{1}{x}$ sur $]-\infty, 0[$ ?`,
      options: [String.raw`$\ln(x)$`, String.raw`$\ln(-x)$`, String.raw`$-\dfrac{1}{x^2}$`, String.raw`$-\ln(-x)$`],
      answer: 1,
      explain: String.raw`Sur $]-\infty, 0[$, $-x > 0$, donc $\ln|x| = \ln(-x)$. Vérification : la dérivée de $\ln(-x)$ est $\frac{-1}{-x} = \frac{1}{x}$.`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Pour calculer $\displaystyle \int_1^2 u^2 \ln(u)\,du$ par IPP, quel choix de $(f, g')$ est optimal ?`,
      options: [String.raw`$f(u) = u^2,\; g'(u) = \ln(u)$`, String.raw`$f(u) = \ln(u),\; g'(u) = u^2$`, String.raw`$f(u) = u,\; g'(u) = u\ln(u)$`, String.raw`Aucun, il faut un changement de variable`],
      answer: 1,
      explain: String.raw`On dérive $\ln(u)$ (sa dérivée $\frac{1}{u}$ fait disparaître le logarithme !) et on intègre $u^2$ en $\frac{u^3}{3}$. On obtient $\left[\frac{u^3}{3}\ln u\right]_1^2 - \frac{1}{3}\int_1^2 u^2\,du = \frac{8}{3}\ln 2 - \frac{7}{9}$ (CT 2025-26 Ex. 4).`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Quelle est une primitive de $f(x) = x\sqrt{1 + x^2}$ sur $\mathbb{R}$ ?`,
      options: [String.raw`$\dfrac{1}{3}(1 + x^2)^{3/2}$`, String.raw`$\dfrac{2}{3}(1 + x^2)^{3/2}$`, String.raw`$\sqrt{1 + x^2}$`, String.raw`$\dfrac{1}{2}(1 + x^2)^{3/2}$`],
      answer: 0,
      explain: String.raw`On reconnaît $\frac{1}{2} u'(x) u(x)^{1/2}$ avec $u(x) = 1 + x^2$, donc une primitive est $\frac{1}{2} \cdot \frac{u(x)^{3/2}}{3/2} = \frac{1}{3}(1 + x^2)^{3/2}$.`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Quelle est une primitive de $f(x) = \dfrac{1}{1 + 4x^2}$ sur $\mathbb{R}$ ?`,
      options: [String.raw`$\arctan(2x)$`, String.raw`$\dfrac{1}{2}\arctan(2x)$`, String.raw`$\dfrac{1}{4}\arctan(4x)$`, String.raw`$\ln(1 + 4x^2)$`],
      answer: 1,
      explain: String.raw`On écrit $\frac{1}{1 + (2x)^2} = \frac{1}{2} \cdot \frac{2}{1 + (2x)^2}$, de la forme $\frac{1}{2} \frac{u'}{1 + u^2}$ avec $u(x) = 2x$. Une primitive est donc $\frac{1}{2}\arctan(2x)$.`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Dans $I = \displaystyle \int_0^1 x^3 (1 + x^2)\ln(1 + x^2)\,dx$, si on pose $u = 1 + x^2$, quelles deviennent les bornes ?`,
      options: [String.raw`De $0$ à $1$`, String.raw`De $1$ à $2$`, String.raw`De $0$ à $2$`, String.raw`De $1$ à $0$`],
      answer: 1,
      explain: String.raw`Pour $x = 0$, $u = 1 + 0^2 = 1$. Pour $x = 1$, $u = 1 + 1^2 = 2$. Et $2x\,dx = du$, donc $I = \frac{1}{2}\int_1^2 (u - 1)u\ln(u)\,du$ (CT 2025-26 Ex. 4).`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Quelle est la valeur de $\displaystyle \int_0^{\pi/2} \sin(t)\,dt$ ?`,
      options: [String.raw`$0$`, String.raw`$-1$`, String.raw`$1$`, String.raw`$\dfrac{\pi}{2}$`],
      answer: 2,
      explain: String.raw`Une primitive de $\sin$ sur $\mathbb{R}$ est $-\cos$. Ainsi $[-\cos(t)]_0^{\pi/2} = -\cos(\frac{\pi}{2}) + \cos(0) = 0 + 1 = 1$.`
    },
    {
      category: "Primitives & IPP",
      question: String.raw`Une primitive de $f(x) = \dfrac{e^x}{e^x + 1}$ sur $\mathbb{R}$ est :`,
      options: [String.raw`$\ln(e^x + 1)$`, String.raw`$\dfrac{1}{e^x + 1}$`, String.raw`$e^x \ln(e^x + 1)$`, String.raw`$\arctan(e^x)$`],
      answer: 0,
      explain: String.raw`On reconnaît $\frac{u'(x)}{u(x)}$ avec $u(x) = e^x + 1 > 0$ pour tout réel $x$. Une primitive sur $\mathbb{R}$ est donc $\ln(e^x + 1)$.`
    }
  ];

  // Génération dynamique variée pour ne jamais tourner en rond
  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function makeDynamicDrill(category) {
    if (category === "Valeurs & Réciproques" && Math.random() < 0.45) {
      const pool = [
        { q: String.raw`\arccos(1/2)`, ans: String.raw`\dfrac{\pi}{3}`, wrongs: [String.raw`\dfrac{\pi}{6}`, String.raw`\dfrac{2\pi}{3}`, String.raw`-\dfrac{\pi}{3}`], exp: String.raw`$\cos(\pi/3) = 1/2$ et $\pi/3 \in [0, \pi]$.` },
        { q: String.raw`\arccos(-1/2)`, ans: String.raw`\dfrac{2\pi}{3}`, wrongs: [String.raw`-\dfrac{\pi}{3}`, String.raw`\dfrac{5\pi}{6}`, String.raw`\dfrac{\pi}{3}`], exp: String.raw`$\cos(2\pi/3) = -1/2$ et $2\pi/3 \in [0, \pi]$.` },
        { q: String.raw`\arcsin(-\sqrt{2}/2)`, ans: String.raw`-\dfrac{\pi}{4}`, wrongs: [String.raw`\dfrac{3\pi}{4}`, String.raw`\dfrac{5\pi}{4}`, String.raw`\dfrac{\pi}{4}`], exp: String.raw`$\sin(-\pi/4) = -\sqrt{2}/2$ et $-\pi/4 \in [-\pi/2, \pi/2]$.` },
        { q: String.raw`\arcsin(\sqrt{3}/2)`, ans: String.raw`\dfrac{\pi}{3}`, wrongs: [String.raw`\dfrac{\pi}{6}`, String.raw`\dfrac{2\pi}{3}`, String.raw`\dfrac{\pi}{4}`], exp: String.raw`$\sin(\pi/3) = \sqrt{3}/2$ et $\pi/3 \in [-\pi/2, \pi/2]$.` },
        { q: String.raw`\arctan(\sqrt{3})`, ans: String.raw`\dfrac{\pi}{3}`, wrongs: [String.raw`\dfrac{\pi}{6}`, String.raw`\dfrac{\pi}{4}`, String.raw`-\dfrac{\pi}{3}`], exp: String.raw`$\tan(\pi/3) = \sqrt{3}$ et $\pi/3 \in ]-\pi/2, \pi/2[$.` },
        { q: String.raw`\arctan(1/\sqrt{3})`, ans: String.raw`\dfrac{\pi}{6}`, wrongs: [String.raw`\dfrac{\pi}{3}`, String.raw`\dfrac{\pi}{4}`, String.raw`\dfrac{\pi}{2}`], exp: String.raw`$\tan(\pi/6) = \frac{1/2}{\sqrt{3}/2} = \frac{1}{\sqrt{3}}$ et $\pi/6 \in ]-\pi/2, \pi/2[$.` }
      ];
      const item = randomFrom(pool);
      const opts = [item.ans].concat(item.wrongs);
      // Mélange Fisher-Yates
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
      }
      return {
        category: "Valeurs & Réciproques",
        question: String.raw`Sans calculatrice, que vaut $${item.q}$ ?`,
        options: opts.map(function (o) { return "$" + o + "$"; }),
        answer: opts.indexOf(item.ans),
        explain: item.exp
      };
    }
    return null;
  }

  let lastDrillQ = "";
  S.nextDrill = function (category) {
    const dyn = makeDynamicDrill(category === "Mixte" ? (Math.random() < 0.25 ? "Valeurs & Réciproques" : category) : category);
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
