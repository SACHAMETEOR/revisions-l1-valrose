/* ==========================================================================
   SPUF100 — Utilitaires : Coloration Python, Stockage local, Linter Baldellon
   100 % hors-ligne, compatible file:// (namespace window.SPUF100)
   ========================================================================== */
(function () {
  "use strict";

  const S = (window.SPUF100 = window.SPUF100 || {});

  const STORAGE_KEY = "spuf100_revision_v1";

  const DEFAULT_STATE = {
    theme: "dark",
    courseMode: "detailed", // "detailed" | "express"
    chapterStatus: {},      // { "0": "non-vu"|"a-revoir"|"maitrise", ... }
    chapterExDone: {},      // { [exId]: true }
    chapterExDrafts: {},    // { [exId]: "code..." }
    annaleStatus: {},       // { [id]: "non-vu"|"a-revoir"|"maitrise" }
    annaleDrafts: {},       // { [id]: "code..." }
    flashcardKnown: {},     // { [id]: true }
    quizAnswers: {},        // { [id]: chosenIndex }
    binaryStats: {
      correct: 0,
      total: 0,
      streak: 0,
      bestStreak: 0
    },
    mockExam: {
      activeExamId: "exam-2026-01",
      remainingSec: 7200,
      running: false,
      submitted: false,
      drafts: {},           // { [examId]: { [exId]: "code..." } }
      grades: {},           // { [examId]: { [exId]: number } }
      checks: {}            // { [checkIdx]: true }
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
          out[key] &&
          typeof out[key] === "object" &&
          !Array.isArray(out[key]) &&
          incoming[key] &&
          typeof incoming[key] === "object" &&
          !Array.isArray(incoming[key])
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
      // Stockage indisponible ou plein : on garde stateCache en mémoire
    }
  }

  S.store = {
    key: STORAGE_KEY,
    get: function () {
      return stateCache;
    },
    save: function () {
      saveState();
    },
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
        app: "SPUF100_Site_Revision",
        exportedAt: new Date().toISOString(),
        data: stateCache
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json;charset=utf-8"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "progression-spuf100-" + new Date().toISOString().slice(0, 10) + ".json";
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

  /* ---------- Échappement HTML ---------- */
  S.escapeHtml = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  /* ---------- Toast ---------- */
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

  /* ---------- Copie dans le presse-papiers ---------- */
  S.copyCode = function (text) {
    const value = String(text == null ? "" : text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        function () { S.showToast("Code copié."); },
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
      S.showToast("Code copié.");
    } catch (_e) {
      S.showToast("Copie manuelle requise.");
    }
  }

  /* ---------- Coloration syntaxique Python (tokenizer mono-passe) ---------- */
  const PY_KEYWORDS = new Set([
    "and", "as", "assert", "break", "class", "continue", "def", "elif", "else",
    "except", "finally", "for", "from", "global", "if", "import", "in", "is",
    "lambda", "not", "or", "pass", "raise", "return", "try", "while", "with",
    "True", "False", "None"
  ]);

  const PY_BUILTINS = new Set([
    "range", "len", "print", "int", "float", "str", "bool", "list", "dict",
    "set", "tuple", "ord", "chr", "open", "type", "input", "ValueError",
    "ZeroDivisionError", "KeyError", "IndexError", "TypeError"
  ]);

  // Tokenize sur texte brut (non échappé), puis échappe chaque token individuellement.
  const TOKEN_RE =
    /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b(?:0x[0-9a-fA-F]+|0b[01]+|\d+(?:\.\d+)?)\b|[A-Za-zÀ-ÖØ-öø-ÿ_][A-Za-zÀ-ÖØ-öø-ÿ0-9_]*)/g;

  function highlightLine(line) {
    let prefixHtml = "";
    let rest = line;
    const promptMatch = rest.match(/^(>>>|\.\.\.)(\s?)/);
    if (promptMatch) {
      prefixHtml = '<span class="py-prompt">' + S.escapeHtml(promptMatch[0]) + "</span>";
      rest = rest.slice(promptMatch[0].length);
    }

    let out = prefixHtml;
    let lastIndex = 0;
    let prevWord = "";
    TOKEN_RE.lastIndex = 0;
    let m;

    while ((m = TOKEN_RE.exec(rest)) !== null) {
      if (m.index > lastIndex) {
        out += S.escapeHtml(rest.slice(lastIndex, m.index));
      }
      const tok = m[0];
      const esc = S.escapeHtml(tok);

      if (tok[0] === "#") {
        out += '<span class="py-cmt">' + esc + "</span>";
      } else if (tok[0] === '"' || tok[0] === "'") {
        out += '<span class="py-str">' + esc + "</span>";
      } else if (/^\d/.test(tok)) {
        out += '<span class="py-num">' + esc + "</span>";
      } else if (PY_KEYWORDS.has(tok)) {
        out += '<span class="py-kw">' + esc + "</span>";
        prevWord = tok;
      } else if (prevWord === "def" || prevWord === "class") {
        out += '<span class="py-fn">' + esc + "</span>";
        prevWord = "";
      } else if (PY_BUILTINS.has(tok)) {
        out += '<span class="py-bi">' + esc + "</span>";
        prevWord = "";
      } else {
        out += esc;
        prevWord = "";
      }
      lastIndex = m.index + tok.length;
    }

    if (lastIndex < rest.length) {
      out += S.escapeHtml(rest.slice(lastIndex));
    }
    return out;
  }

  S.highlightPython = function (code, opts) {
    const options = opts || {};
    const showLines = options.lineNumbers !== false;
    const raw = String(code == null ? "" : code).replace(/\r\n/g, "\n").replace(/\n$/, "");
    const lines = raw.split("\n");
    return lines
      .map(function (line, i) {
        const gutter = showLines ? '<span class="line-num">' + (i + 1) + "</span>" : "";
        return '<div class="code-line">' + gutter + '<span class="line-src">' + highlightLine(line) + "</span></div>";
      })
      .join("");
  };

  S.renderCodeBlock = function (code, opts) {
    const options = opts || {};
    const title = options.title || "Python";
    const badge = options.badge || "";
    const raw = String(code == null ? "" : code).replace(/\r\n/g, "\n").replace(/\n$/, "");
    const id = "code-" + Math.random().toString(36).slice(2, 9);
    S._copyRegistry = S._copyRegistry || {};
    S._copyRegistry[id] = raw;

    return (
      '<div class="code-block">' +
        '<div class="code-head">' +
          '<div class="code-head-left">' +
            '<span class="code-title">' + S.escapeHtml(title) + "</span>" +
            (badge ? '<span class="badge ' + S.escapeHtml(options.badgeClass || "badge-ok") + '">' + S.escapeHtml(badge) + "</span>" : "") +
          "</div>" +
          '<button type="button" class="code-copy-btn" data-copy-id="' + id + '">Copier</button>' +
        "</div>" +
        '<pre class="code-pre"><code>' + S.highlightPython(raw, { lineNumbers: options.lineNumbers !== false }) + "</code></pre>" +
      "</div>"
    );
  };

  /* ---------- Vérificateur de règles d'examen M. Baldellon ---------- */
  // Neutralise les commentaires et chaînes tout en conservant \n et positions approximatives
  function stripStringsAndComments(src) {
    const re = /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/g;
    return src.replace(re, function (match) {
      if (match[0] === "#") return "";
      const nl = match.replace(/[^\n]/g, " ");
      return '""' + (nl.length >= 2 ? nl.slice(2) : "");
    });
  }

  S.lintBaldellon = function (code, mode) {
    const lintMode = mode === "terminal" ? "terminal" : "strict";
    const raw = String(code == null ? "" : code).replace(/\r\n/g, "\n");
    if (!raw.trim()) return [];

    const cleaned = stripStringsAndComments(raw);
    const lines = cleaned.split("\n");
    const diags = [];

    function push(line, severity, rule, fix) {
      diags.push({ line: line, severity: severity, rule: rule, fix: fix });
    }

    const ALWAYS_FORBIDDEN_CALLS = [
      { re: /\bmax\s*\(/, name: "max()", fix: "Parcours la séquence avec une boucle et une variable `m = L[0]` (sauf si l'énoncé autorise `max`)." },
      { re: /\bmin\s*\(/, name: "min()", fix: "Parcours la séquence avec une boucle et une variable `m = L[0]` (sauf si l'énoncé autorise `min`)." },
      { re: /\bsum\s*\(/, name: "sum()", fix: "Utilise un accumulateur `s = 0` puis `s = s + L[i]` dans une boucle." },
      { re: /\babs\s*\(/, name: "abs()", fix: "Écris `if x < 0: return -x` ou `return x` (sauf si l'énoncé l'autorise exceptionnellement)." },
      { re: /\beval\s*\(/, name: "eval()", fix: "N'utilise jamais `eval()` en examen : convertis explicitement avec `ord`/`chr` ou `int`/`float`." },
      { re: /\.split\s*\(/, name: ".split()", fix: "Parcours la chaîne caractère par caractère avec une boucle pour repérer les séparateurs." },
      { re: /\.index\s*\(/, name: ".index()", fix: "Parcours par indice `for i in range(len(L)):` et renvoie `i` dès que `L[i] == x`." },
      { re: /\.extend\s*\(/, name: ".extend()", fix: "Pré-alloue un tableau de taille `len(L1) + len(L2)` ou copie élément par élément." },
      { re: /\.replace\s*\(/, name: ".replace()", fix: "Construis une nouvelle chaîne `res = \"\"` dans une boucle `if ch[i] == a: res = res + b`." },
      { re: /\.isdigit\s*\(/, name: ".isdigit()", fix: "Teste `ord(\"0\") <= ord(c) and ord(c) <= ord(\"9\")` (ou `'0' <= c and c <= '9'`)." },
      { re: /\.count\s*\(/, name: ".count()", fix: "Utilise un compteur `cpt = 0` dans une boucle `for`." },
      { re: /\.sort\s*\(/, name: ".sort()", fix: "Non autorisé sans mention dans l'énoncé : implémente le tri demandé à la main." },
      { re: /\bsorted\s*\(/, name: "sorted()", fix: "Non autorisé sans mention dans l'énoncé." },
      { re: /\breversed\s*\(/, name: "reversed()", fix: "Utilise `for i in range(len(L) - 1, -1, -1):`." }
    ];

    let currentFn = null;
    let currentFnLine = 0;
    let currentFnIndent = 0;
    let currentFnHasReturn = false;
    let currentFnHasPrint = false;

    function flushFn() {
      if (currentFn && currentFnHasPrint && !currentFnHasReturn) {
        push(
          currentFnLine,
          "warning",
          "Fonction `" + currentFn + "` : `print()` détecté sans `return`",
          "Vérifie l'énoncé : si la fonction doit *renvoyer* une valeur, utilise `return` au lieu de `print()`."
        );
      }
      currentFn = null;
      currentFnHasReturn = false;
      currentFnHasPrint = false;
    }

    let loopIndentStack = [];

    for (let i = 0; i < lines.length; i++) {
      const lineNum = i + 1;
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) continue;

      const indent = line.match(/^\s*/)[0].length;

      if (currentFn && indent <= currentFnIndent && !/^def\s+/.test(trimmed)) {
        flushFn();
      }

      const defMatch = trimmed.match(/^def\s+([A-Za-zÀ-ÖØ-öø-ÿ_][A-Za-zÀ-ÖØ-öø-ÿ0-9_]*)\s*\(/);
      if (defMatch) {
        flushFn();
        currentFn = defMatch[1];
        currentFnLine = lineNum;
        currentFnIndent = indent;
      }

      if (currentFn && indent > currentFnIndent) {
        if (/\breturn\b/.test(trimmed)) currentFnHasReturn = true;
        if (/\bprint\s*\(/.test(trimmed)) currentFnHasPrint = true;
      }

      while (loopIndentStack.length && indent <= loopIndentStack[loopIndentStack.length - 1]) {
        loopIndentStack.pop();
      }
      const inLoop = loopIndentStack.length > 0;
      if (/^(for|while)\b/.test(trimmed)) {
        loopIndentStack.push(indent);
      }

      // 1. Appels toujours interdits
      ALWAYS_FORBIDDEN_CALLS.forEach(function (item) {
        if (item.re.test(line)) {
          push(lineNum, "error", "Interdit : `" + item.name + "`", item.fix);
        }
      });

      // 2. Compréhensions de listes / ensembles / dictionnaires
      if (/[\[{][^\]\}]*\bfor\b[^\]\}]*\bin\b[^\]\}]*[\]}]/.test(line)) {
        push(
          lineNum,
          "error",
          "Compréhension interdite",
          "Remplace `[expr for x in ...]` par une boucle `for` explicite (avec pré-allocation `[None] * n` en mode strict)."
        );
      }

      // 3. Slices (évite de confondre les ":" de dict ou d'en-tête if/for/def)
      if (/\[[^\[\]]*:[^\[\]]*\]/.test(line) && !/^\s*(if|elif|else|for|while|def|class|try|except|with)\b/.test(line)) {
        const bracketMatches = line.match(/\[[^\[\]]*:[^\[\]]*\]/g) || [];
        const hasSlice = bracketMatches.some(function (bm) {
          // Un littéral de dict commence par "{" hors contexte, ici on teste un nom juste avant "["
          return true;
        });
        if (hasSlice && /[A-Za-zÀ-ÖØ-öø-ÿ0-9_\)\]]\s*\[[^\[\]]*:[^\[\]]*\]/.test(line)) {
          push(
            lineNum,
            "error",
            "Slice `[début:fin:pas]` interdit",
            "Construis la sous-chaîne ou sous-liste avec une boucle `for i in range(debut, fin):` (sauf si l'énoncé autorise les slices)."
          );
        }
      }

      // 4. Comparaisons enchaînées (ex: 0 < x < 10 ou 'a' <= c <= 'z')
      const cmpChainRe = /(?:<=|>=|<|>|==|!=)[^,\n:()\[\]]*(?:<=|>=|<|>|==|!=)/;
      const condPart = trimmed.replace(/\b(and|or|not)\b/g, "||");
      const segments = condPart.split("||");
      if (segments.some(function (seg) { return cmpChainRe.test(seg); })) {
        push(
          lineNum,
          "error",
          "Comparaison enchaînée détectée",
          "En examen SPUF100, écris `0 < x and x < 10` au lieu de `0 < x < 10`."
        );
      }

      // 5. Matrice piège [[0] * m] * n
      if (/\[\s*\[[^\]]*\]\s*\*\s*[^\]\n]+\]\s*\*/.test(line)) {
        push(
          lineNum,
          "warning",
          "Piège d'aliasing : `[[0] * m] * n`",
          "Toutes les lignes partageraient la même liste en mémoire ! Utilise une boucle `for i in range(n): M[i] = [0] * m`."
        );
      }

      // 6. Règles strictes (Partiel Ch. 0–4) vs Terminal (Ch. 0–9)
      if (/\.append\s*\(/.test(line)) {
        if (lintMode === "strict") {
          push(
            lineNum,
            "error",
            "Interdit en mode Partiel strict : `.append()`",
            "Compte d'abord le nombre d'éléments `n`, crée `res = [None] * n`, puis remplis `res[k] = ...`."
          );
        } else {
          push(
            lineNum,
            "info",
            "`.append()` utilisé (toléré au Terminal selon sujet)",
            "Autorisé dans l'examen terminal 2025-2026 (`2026-01`), mais vérifie qu'aucun exercice ne l'interdit localement."
          );
        }
      }

      if (/(\+\s*\[[^\]]+\]|\+=\s*\[[^\]]+\])/.test(line)) {
        if (lintMode === "strict") {
          push(
            lineNum,
            "error",
            "Interdit en mode Partiel strict : agrandissement `L + [...]`",
            "Interdit d'agrandir un tableau par concaténation : pré-alloue-le à la bonne taille `[None] * n`."
          );
        }
      }

      const forMatch = trimmed.match(/^for\s+([A-Za-zÀ-ÖØ-öø-ÿ_][A-Za-zÀ-ÖØ-öø-ÿ0-9_]*)\s+in\s+(.+):$/);
      if (forMatch && !/^\s*range\s*\(/.test(forMatch[2])) {
        if (lintMode === "strict") {
          push(
            lineNum,
            "error",
            "Interdit en mode Partiel strict : `for " + forMatch[1] + " in ...:`",
            "Parcours par indices avec `for i in range(len(L)):` puis accède à `L[i]`."
          );
        } else {
          push(
            lineNum,
            "info",
            "Boucle directe `for x in seq:` (tolérée au Terminal)",
            "Autorisée au terminal 2025-2026 (`2026-01`), interdite au Partiel."
          );
        }
      }

      // Test d'appartenance `x in L` / `x not in L` hors en-tête de boucle `for`
      if (!/^for\b/.test(trimmed) && /\b(not\s+)?in\b/.test(line)) {
        if (lintMode === "strict") {
          push(
            lineNum,
            "error",
            "Interdit en mode Partiel strict : opérateur `in`",
            "Écris une fonction ou une boucle `for i in range(len(L)): if L[i] == x: return True`."
          );
        } else {
          push(
            lineNum,
            "info",
            "Opérateur `in` détecté (toléré au Terminal selon sujet)",
            "Autorisé au terminal 2025-2026, mais parfois interdit ponctuellement (ex. `ajout_si_nouveau` en 2026-06)."
          );
        }
      }

      // 7. Sortie prématurée classique `if ...: return True / else: return False` dans une boucle
      if (inLoop && /^if\b.*:/.test(trimmed)) {
        const next1 = (lines[i + 1] || "").trim();
        const next2 = (lines[i + 2] || "").trim();
        const next3 = (lines[i + 3] || "").trim();
        if (
          /^return\s+(True|False)$/.test(next1) &&
          /^else\s*:$/.test(next2) &&
          /^return\s+(True|False)$/.test(next3) &&
          next1 !== next3
        ) {
          push(
            lineNum,
            "warning",
            "Piège classique : `return` dans `if/else` à l'intérieur d'une boucle",
            "La fonction s'arrête dès la 1re itération ! Place le `return` par défaut APRÈS la boucle."
          );
        }
      }
    }

    flushFn();
    return diags;
  };
})();
