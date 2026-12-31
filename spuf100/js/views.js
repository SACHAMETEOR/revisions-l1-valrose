/* ==========================================================================
   SPUF100 — Contrôleur UI & 8 vues interactives (100 % hors-ligne)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUF100 = window.SPUF100 || {});

  /* ---------- État UI éphémère ---------- */
  const ui = {
    view: "dashboard",
    chapterId: 5, // Priorité Terminal mise en avant au 1er clic
    linterMode: "strict",
    linterCode: `def filtrer_pairs(L):
    res = []
    for x in L:
        if 0 < x < 100 and x % 2 == 0:
            res.append(x)
    return res

def extrait(s):
    return s[0:3].split("-")`,
    binaryMode: "mixed",
    binaryQuestion: null,
    binaryFeedback: null,
    binaryScratchBits: [0, 0, 0, 0, 0, 0, 0, 0],
    quizCategory: "Toutes",
    annaleFilterTheme: "Tous",
    annaleFilterSession: "Toutes",
    annaleFilterDiff: "Toutes",
    annaleFilterStatus: "Tous",
    annaleActiveId: S.ANNALES_EXERCISES[0].id,
    annaleHintsShown: {},      // { [id]: count }
    annaleSolShown: {},        // { [id]: bool }
    flashcardFilter: "all",    // all | todo | known
    flashcardOpen: {},         // { [id]: bool }
    mockSolOpen: {},           // { [examId_exId]: bool }
    chExHintOpen: {},          // { [exId]: bool }
    chExDraftOpen: {},         // { [exId]: bool }
    chExSolOpen: {}            // { [exId]: bool }
  };

  let timerInterval = null;

  /* ---------- Helpers de rendu texte ---------- */
  function fmtInline(text) {
    let html = S.escapeHtml(String(text == null ? "" : text));
    // Isoler d'abord le code inline `...` pour protéger les * à l'intérieur
    const codes = [];
    html = html.replace(/`([^`]+)`/g, function (_m, code) {
      codes.push('<code class="inline-code">' + code + "</code>");
      return "\u0000CODE" + (codes.length - 1) + "\u0000";
    });
    // Gras **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italique *...* (sans confondre avec multiplication ou marqueurs isolés)
    html = html.replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, "$1<em>$2</em>");
    // Restaurer les blocs code
    html = html.replace(/\u0000CODE(\d+)\u0000/g, function (_m, idx) {
      return codes[Number(idx)];
    });
    // Sauts de ligne
    html = html.replace(/\n/g, "<br>");
    return html;
  }

  function renderStatusButtons(kind, id, current) {
    const val = current || "non-vu";
    const items = [
      { key: "non-vu", label: "Non vu" },
      { key: "a-revoir", label: "À revoir" },
      { key: "maitrise", label: "Maîtrisé" }
    ];
    return (
      '<div class="status-group" role="group" aria-label="Statut de révision">' +
      items
        .map(function (it) {
          return (
            '<button type="button" class="status-btn' +
            (val === it.key ? " is-active" : "") +
            '" data-status-kind="' + kind +
            '" data-status-id="' + S.escapeHtml(String(id)) +
            '" data-status="' + it.key + '">' +
            it.label +
            "</button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderDiagnostics(diags, mode) {
    if (!diags || diags.length === 0) {
      return (
        '<div class="diag-item diag-ok">' +
        "Aucune infraction détectée en mode " +
        (mode === "strict" ? "Partiel strict" : "Examen terminal") +
        ". Code propre !" +
        "</div>"
      );
    }
    return (
      '<div class="diag-list">' +
      diags
        .map(function (d) {
          const cls =
            d.severity === "error"
              ? "diag-error"
              : d.severity === "warning"
              ? "diag-warning"
              : "diag-info";
          const label =
            d.severity === "error"
              ? "Interdit"
              : d.severity === "warning"
              ? "Attention"
              : "Info";
          return (
            '<div class="diag-item ' + cls + '">' +
              '<div class="diag-head">' +
                '<span class="badge ' +
                (d.severity === "error" ? "badge-err" : d.severity === "warning" ? "badge-warn" : "badge-accent") +
                '">L' + d.line + " · " + label + "</span>" +
                "<span>" + fmtInline(d.rule) + "</span>" +
              "</div>" +
              '<div class="diag-fix">' + fmtInline(d.fix) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  /* ---------- Progression globale ---------- */
  function computeStats() {
    const st = S.store.get();
    let chDone = 0;
    let chReview = 0;
    S.CHAPTERS.forEach(function (ch) {
      const s = st.chapterStatus[String(ch.id)] || "non-vu";
      if (s === "maitrise") chDone++;
      else if (s === "a-revoir") chReview++;
    });

    let annDone = 0;
    S.ANNALES_EXERCISES.forEach(function (ex) {
      if (st.annaleStatus[ex.id] === "maitrise") annDone++;
    });

    let fcKnown = 0;
    S.FLASHCARDS_15.forEach(function (fc) {
      if (st.flashcardKnown[fc.id]) fcKnown++;
    });

    let quizAnswered = 0;
    let quizCorrect = 0;
    S.QUIZ_ITEMS.forEach(function (q) {
      if (Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id)) {
        quizAnswered++;
        if (st.quizAnswers[q.id] === q.answer) quizCorrect++;
      }
    });

    const totalUnits = S.CHAPTERS.length + S.ANNALES_EXERCISES.length + S.FLASHCARDS_15.length;
    const doneUnits = chDone + annDone + fcKnown;
    const pct = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

    return {
      chDone: chDone,
      chReview: chReview,
      annDone: annDone,
      fcKnown: fcKnown,
      quizAnswered: quizAnswered,
      quizCorrect: quizCorrect,
      pct: pct
    };
  }

  function updateSidebarProgress() {
    const stats = computeStats();
    const pctEl = document.getElementById("sidebar-progress-pct");
    const fillEl = document.getElementById("sidebar-progress-fill");
    const trackEl = document.getElementById("sidebar-progress-track");
    const metaEl = document.getElementById("sidebar-progress-meta");
    if (pctEl) pctEl.textContent = stats.pct + " %";
    if (fillEl) fillEl.style.width = stats.pct + "%";
    if (trackEl) trackEl.setAttribute("aria-valuenow", String(stats.pct));
    if (metaEl) metaEl.textContent = stats.chDone + " / " + S.CHAPTERS.length + " chapitres maîtrisés";
  }

  /* ---------- Chronomètre Examen Blanc ---------- */
  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return (
      String(h).padStart(2, "0") + ":" +
      String(m).padStart(2, "0") + ":" +
      String(r).padStart(2, "0")
    );
  }

  function syncTimerUi() {
    const mock = S.store.get().mockExam;
    const text = formatClock(mock.remainingSec);
    const urgent = mock.remainingSec <= 900; // < 15 min

    const clockEl = document.getElementById("exam-clock");
    if (clockEl) {
      clockEl.textContent = text;
      clockEl.classList.toggle("is-urgent", urgent);
    }

    const mini = document.getElementById("sidebar-mini-timer");
    const miniText = document.getElementById("sidebar-timer-text");
    if (mini && miniText) {
      miniText.textContent = text;
      mini.classList.toggle("is-hidden", !mock.running && mock.remainingSec === 7200);
      mini.classList.toggle("is-urgent", urgent);
    }
  }

  function startTimerLoop() {
    if (timerInterval) return;
    timerInterval = setInterval(function () {
      const mock = S.store.get().mockExam;
      if (!mock.running) {
        clearInterval(timerInterval);
        timerInterval = null;
        return;
      }
      if (mock.remainingSec > 0) {
        S.store.update(function (st) {
          st.mockExam.remainingSec = Math.max(0, st.mockExam.remainingSec - 1);
          if (st.mockExam.remainingSec === 0) {
            st.mockExam.running = false;
            S.showToast("Temps écoulé (2h) ! Tu peux vérifier ta copie.");
          }
        });
        syncTimerUi();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }, 1000);
  }

  /* ---------- Générateur Binaire 8 bits ---------- */
  function toBinaryStr(n, pad) {
    let b = (n >>> 0).toString(2);
    if (pad) {
      while (b.length < pad) b = "0" + b;
    }
    return b;
  }

  function formatBytes4(bits) {
    return bits.length === 8 ? bits.slice(0, 4) + " " + bits.slice(4) : bits;
  }

  function invertBits(bits) {
    let out = "";
    for (let i = 0; i < bits.length; i++) {
      out += bits[i] === "0" ? "1" : "0";
    }
    return out;
  }

  function addOne8(bits) {
    let carry = 1;
    const arr = bits.split("");
    for (let i = arr.length - 1; i >= 0; i--) {
      const sum = Number(arr[i]) + carry;
      arr[i] = String(sum % 2);
      carry = Math.floor(sum / 2);
    }
    return arr.join("");
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function divisionSteps(n) {
    const steps = [];
    let cur = n;
    if (cur === 0) return [{ n: 0, q: 0, r: 0 }];
    while (cur > 0) {
      steps.push({ n: cur, q: Math.floor(cur / 2), r: cur % 2 });
      cur = Math.floor(cur / 2);
    }
    return steps;
  }

  function powersBreakdown(bits) {
    const parts = [];
    let sum = 0;
    const len = bits.length;
    for (let i = 0; i < len; i++) {
      const pow = len - 1 - i;
      const val = Math.pow(2, pow);
      if (bits[i] === "1") {
        parts.push("2^" + pow + " (" + val + ")");
        sum += val;
      }
    }
    return { expr: parts.length ? parts.join(" + ") : "0", sum: sum };
  }

  function generateBinaryQuestion(mode) {
    const choices = ["pos-to-bin", "neg-to-c2", "bin-to-pos", "c2-to-dec"];
    const type = mode === "mixed" ? choices[randInt(0, 3)] : mode;

    if (type === "pos-to-bin") {
      const n = randInt(13, 240);
      const ans = toBinaryStr(n, 0);
      return {
        type: type,
        label: "Positif → Binaire",
        promptText: "Écrire l'entier positif suivant en binaire (divisions successives par 2) :",
        displayValue: String(n),
        placeholder: "Ex: 1101101",
        expected: ans,
        expectedDisplay: ans,
        stepsHtml:
          "<p>Divisions successives par 2 (lire les restes de bas en haut) :</p>" +
          '<table class="step-table"><thead><tr><th>Dividende</th><th>Quotient (// 2)</th><th>Reste (% 2)</th></tr></thead><tbody>' +
          divisionSteps(n)
            .map(function (s) {
              return "<tr><td>" + s.n + "</td><td>" + s.q + "</td><td><strong>" + s.r + "</strong></td></tr>";
            })
            .join("") +
          "</tbody></table>" +
          "<p>Résultat : <code>" + ans + "</code> (sur 8 bits : <code>" + formatBytes4(toBinaryStr(n, 8)) + "</code>).</p>"
      };
    }

    if (type === "neg-to-c2") {
      const absN = randInt(5, 126);
      const pos8 = toBinaryStr(absN, 8);
      const inv8 = invertBits(pos8);
      const c2 = addOne8(inv8);
      return {
        type: type,
        label: "Négatif → Signé 8 bits (complément à 2)",
        promptText: "Donner la représentation binaire signée sur 8 bits (complément à 2) de :",
        displayValue: "-" + absN,
        placeholder: "Ex: 1001 0011",
        expected: c2,
        expectedDisplay: formatBytes4(c2),
        stepsHtml:
          "<ol>" +
            "<li>Écrire <code>" + absN + "</code> sur 8 bits : <code>" + formatBytes4(pos8) + "</code></li>" +
            "<li>Inverser chaque bit (complément à 1) : <code>" + formatBytes4(inv8) + "</code></li>" +
            "<li>Ajouter <code>1</code> : <code>" + formatBytes4(c2) + "</code></li>" +
          "</ol>" +
          "<p>Vérification : bit de signe à <code>1</code> (négatif) ; <code>-" + absN + " + 256 = " + (256 - absN) + "</code>.</p>"
      };
    }

    if (type === "bin-to-pos") {
      const n = randInt(17, 125);
      const bits = toBinaryStr(n, 0);
      const br = powersBreakdown(bits);
      return {
        type: type,
        label: "Binaire positif → Décimal",
        promptText: "Donner la valeur décimale du nombre positif représenté en binaire par :",
        displayValue: formatBytes4(bits.length % 2 === 1 ? bits : bits),
        placeholder: "Ex: 113",
        expected: String(n),
        expectedDisplay: String(n),
        stepsHtml:
          "<p>Somme des puissances de 2 où le bit vaut <code>1</code> :</p>" +
          "<p><code>" + br.expr + " = " + br.sum + "</code></p>"
      };
    }

    // c2-to-dec
    const absN = randInt(4, 120);
    const pos8 = toBinaryStr(absN, 8);
    const c2 = addOne8(invertBits(pos8));
    const inv = invertBits(c2);
    const restored = addOne8(inv);
    const br = powersBreakdown(restored);
    return {
      type: type,
      label: "Signé 8 bits → Décimal",
      promptText: "Donner la valeur décimale du nombre **signé sur 8 bits** représenté par :",
      displayValue: formatBytes4(c2),
      placeholder: "Ex: -112",
      expected: String(-absN),
      expectedDisplay: String(-absN),
      stepsHtml:
        "<ol>" +
          "<li>Le bit de poids fort vaut <code>1</code> : le nombre est <strong>négatif</strong>.</li>" +
          "<li>Inverser les 8 bits : <code>" + formatBytes4(inv) + "</code></li>" +
          "<li>Ajouter <code>1</code> : <code>" + formatBytes4(restored) + "</code></li>" +
          "<li>Convertir en décimal : <code>" + br.expr + " = " + br.sum + "</code></li>" +
          "<li>Ajouter le signe moins : <strong><code>-" + absN + "</code></strong>.</li>" +
        "</ol>"
    };
  }

  /* ========================================================================
     VUES
     ======================================================================== */

  /* ---------- 1. Tableau de bord ---------- */
  function renderDashboard() {
    const stats = computeStats();
    const st = S.store.get();
    const mock = mockSummary();

    const rowsHtml = S.CHAPTERS.map(function (ch) {
      const status = st.chapterStatus[String(ch.id)] || "non-vu";
      const isPrio = ch.priority === "terminal";
      return (
        '<div class="roadmap-row' + (isPrio ? " is-priority" : "") + '">' +
          '<div class="roadmap-num">Ch. ' + ch.num + "</div>" +
          '<div class="roadmap-info">' +
            '<button type="button" class="roadmap-title" data-open-chapter="' + ch.id + '">' +
              S.escapeHtml(ch.title) +
            "</button>" +
            '<div class="roadmap-sub">' + S.escapeHtml(ch.shortTitle) + "</div>" +
          "</div>" +
          '<span class="badge ' + (isPrio ? "badge-warn" : "") + '">' +
            S.escapeHtml(ch.priorityLabel) +
          "</span>" +
          renderStatusButtons("chapter", ch.id, status) +
        "</div>"
      );
    }).join("");

    return (
      '<section class="hero-banner">' +
        "<div>" +
          "<h1>Atelier de révision SPUF100</h1>" +
          "<p>Tout le programme de <strong>Bases de l'informatique 1</strong> (Olivier Baldellon · L1 SPINF1 Valrose) réuni hors-ligne : fiches Ch. 0–9, vérificateur des règles strictes d'examen, générateur binaire 8 bits, 12 annales corrigées, 15 algorithmes réflexes et 2 examens blancs chronométrés.</p>" +
          '<div class="hero-actions">' +
            '<button type="button" class="btn btn-primary" data-goto="courses" data-chapter="5">Priorité Terminal (Ch. 5–9)</button>' +
            '<button type="button" class="btn" data-goto="mock-exam">Lancer un examen blanc 2h</button>' +
            '<button type="button" class="btn btn-ghost" data-goto="linter">Tester mon code</button>' +
          "</div>" +
        "</div>" +
        '<div class="hero-rules-pair">' +
          '<div class="baldellon-box baldellon-ok">' +
            '<div class="baldellon-title">Autorisé à l\'examen (2h sans document)</div>' +
            "<ul><li><code>range()</code>, <code>len()</code>, <code>print()</code>, boucles <code>while</code> / <code>for</code></li>" +
            "<li>Terminal (selon sujet) : <code>.append()</code>, <code>for x in L</code>, <code>x in L</code>, <code>.lower()</code>, <code>.isalpha()</code></li></ul>" +
          "</div>" +
          '<div class="baldellon-box baldellon-err">' +
            '<div class="baldellon-title">Interdit sauf mention explicite</div>' +
            "<ul><li><code>max()</code>, <code>min()</code>, <code>sum()</code>, <code>abs()</code>, <code>.split()</code>, <code>.index()</code>, <code>.extend()</code></li>" +
            "<li>Compréhensions, slices <code>[a:b]</code>, comparaisons enchaînées <code>0 &lt; x &lt; 1</code></li></ul>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="stats-grid">' +
        '<div class="stat-card">' +
          '<div class="stat-label">Chapitres maîtrisés</div>' +
          '<div class="stat-value">' + stats.chDone + " / " + S.CHAPTERS.length + "</div>" +
          '<div class="stat-sub">' + stats.chReview + " à revoir · " + stats.pct + " % global</div>" +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Annales terminées</div>' +
          '<div class="stat-value">' + stats.annDone + " / " + S.ANNALES_EXERCISES.length + "</div>" +
          '<div class="stat-sub">Sessions 1, 2 &amp; Partiels 2020–2026</div>' +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Flashcards connues</div>' +
          '<div class="stat-value">' + stats.fcKnown + " / " + S.FLASHCARDS_15.length + "</div>" +
          '<div class="stat-sub">Algorithmes réflexes papier</div>' +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Binaire 8 bits · Quiz</div>' +
          '<div class="stat-value">' + st.binaryStats.correct + " / " + st.binaryStats.total + "</div>" +
          '<div class="stat-sub">Série max : ' + st.binaryStats.bestStreak + " · Quiz : " + stats.quizCorrect + "/" + stats.quizAnswered + "</div>" +
        "</div>" +
      "</div>" +

      '<h2 class="section-title">Accès rapide aux outils</h2>' +
      '<div class="quick-tools">' +
        '<button type="button" class="tool-tile" data-goto="binary">' +
          '<span class="tool-tile-title">Entraîneur Binaire &amp; Complément à 2</span>' +
          '<span class="tool-tile-desc">Générateur infini avec correction détaillée des divisions par 2 et du complément à 2.</span>' +
        "</button>" +
        '<button type="button" class="tool-tile" data-goto="quiz">' +
          '<span class="tool-tile-title">Lire du code &amp; Chasser les bugs</span>' +
          '<span class="tool-tile-desc">14 pièges classiques : boucles infinies, aliasing, matrices, arbres et callbacks Tkinter.</span>' +
        "</button>" +
        '<button type="button" class="tool-tile" data-goto="flashcards">' +
          '<span class="tool-tile-title">15 Algorithmes réflexes</span>' +
          '<span class="tool-tile-desc">Révèle / masque le code pour t\'entraîner à tout réécrire proprement sur papier.</span>' +
        "</button>" +
      "</div>" +

      '<h2 class="section-title">Feuille de route — Chapitres 0 à 9</h2>' +
      '<div class="roadmap-list">' + rowsHtml + "</div>" +

      (mock.totalCount > 0
        ? '<div class="panel" style="margin-top:20px"><strong>Dernière auto-notation examen blanc :</strong> ' + mock.summary + "</div>"
        : "")
    );
  }

  function mockSummary() {
    const st = S.store.get().mockExam;
    const exam = S.MOCK_EXAMS.find(function (e) { return e.id === st.activeExamId; }) || S.MOCK_EXAMS[0];
    const grades = st.grades[exam.id] || {};
    let total = 0;
    let count = 0;
    exam.exercises.forEach(function (ex) {
      if (typeof grades[ex.id] === "number" && !isNaN(grades[ex.id])) {
        total += grades[ex.id];
        count++;
      }
    });
    return {
      totalCount: count,
      summary: exam.title + " — " + total.toFixed(1) + " / 20 (" + count + "/" + exam.exercises.length + " exercices notés)"
    };
  }

  /* ---------- 2. Fiches de cours Ch. 0–9 ---------- */
  function renderCourses() {
    const st = S.store.get();
    const ch = S.CHAPTERS.find(function (c) { return c.id === ui.chapterId; }) || S.CHAPTERS[0];
    const status = st.chapterStatus[String(ch.id)] || "non-vu";

    function tabBtn(item) {
      const s = st.chapterStatus[String(item.id)] || "non-vu";
      return (
        '<button type="button" class="chapter-tab' + (item.id === ch.id ? " is-active" : "") +
        '" data-select-chapter="' + item.id + '">' +
          '<span class="chapter-dot ' + (s === "maitrise" ? "is-maitrise" : s === "a-revoir" ? "is-a-revoir" : "") + '"></span>' +
          "<span>Ch. " + item.num + " — " + S.escapeHtml(item.shortTitle) + "</span>" +
        "</button>"
      );
    }

    const partielTabs = S.CHAPTERS.filter(function (c) { return c.priority === "partiel"; }).map(tabBtn).join("");
    const termTabs = S.CHAPTERS.filter(function (c) { return c.priority === "terminal"; }).map(tabBtn).join("");

    const conceptsHtml = ch.concepts
      .map(function (c) {
        return (
          '<div class="concept-item">' +
            "<h4>" + fmtInline(c.title) + "</h4>" +
            "<p>" + fmtInline(c.body) + "</p>" +
          "</div>"
        );
      })
      .join("");

    const tableHtml = ch.table
      ? '<table class="chapter-table"><thead><tr>' +
          ch.table.headers.map(function (h) { return "<th>" + fmtInline(h) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
          ch.table.rows
            .map(function (r) {
              return "<tr>" + r.map(function (cell) { return "<td>" + fmtInline(cell) + "</td>"; }).join("") + "</tr>";
            })
            .join("") +
        "</tbody></table>"
      : "";

    const snippetsHtml = ch.snippets
      .map(function (sn) {
        return S.renderCodeBlock(sn.code, {
          title: sn.title,
          badge: sn.badge,
          badgeClass: sn.badgeClass
        });
      })
      .join("");

    const extra = (S.CHAPTER_EXTRAS && S.CHAPTER_EXTRAS[ch.id]) || null;
    const deep = (S.CHAPTER_DEEP && S.CHAPTER_DEEP[ch.id]) || null;
    const courseMode = st.courseMode === "express" ? "express" : "detailed";
    const showDeep = courseMode === "detailed" && !!deep;
    const chExercises = extra && extra.exercises ? extra.exercises : [];
    const chExDoneCount = chExercises.filter(function (ex) { return !!(st.chapterExDone && st.chapterExDone[ex.id]); }).length;

    const modeBarHtml = deep
      ? '<div class="course-mode-bar">' +
          '<span class="course-mode-hint">' +
            (courseMode === "detailed"
              ? "Mode <strong>Cours détaillé</strong> : explications complètes des CM, schéma visuel et trace pas à pas."
              : "Mode <strong>Vue Express</strong> : révision rapide (notions clés, méthodes, pièges et exercices).") +
          "</span>" +
          '<div class="course-mode-toggle" role="group" aria-label="Mode d\'affichage du cours">' +
            '<button type="button" class="course-mode-btn' + (courseMode === "detailed" ? " is-active" : "") + '" data-course-mode="detailed">Cours détaillé</button>' +
            '<button type="button" class="course-mode-btn' + (courseMode === "express" ? " is-active" : "") + '" data-course-mode="express">Vue Express</button>' +
          "</div>" +
        "</div>"
      : "";

    const jumpBarHtml =
      '<nav class="chapter-jump-bar" aria-label="Aller à une section du chapitre">' +
        '<button type="button" class="chapter-jump-pill" data-jump-anchor="ch-notions">' + (showDeep ? "En bref" : "Notions") + "</button>" +
        (showDeep ? '<button type="button" class="chapter-jump-pill is-accent" data-jump-anchor="ch-cours">Cours détaillé</button>' : "") +
        (showDeep ? '<button type="button" class="chapter-jump-pill" data-jump-anchor="ch-schema">Schéma &amp; Trace</button>' : "") +
        (extra && extra.methods ? '<button type="button" class="chapter-jump-pill" data-jump-anchor="ch-methodes">Méthodes (' + extra.methods.length + ")</button>" : "") +
        '<button type="button" class="chapter-jump-pill" data-jump-anchor="ch-patrons">Patrons</button>' +
        '<button type="button" class="chapter-jump-pill" data-jump-anchor="ch-pieges">Pièges</button>' +
        (chExercises.length
          ? '<button type="button" class="chapter-jump-pill is-accent" data-jump-anchor="ch-exercices">Exercices (' + chExDoneCount + "/" + chExercises.length + ")</button>"
          : "") +
      "</nav>";

    const deepCourseHtml = showDeep
      ? '<h3 class="section-title chapter-section-anchor" id="ch-cours">Cours détaillé (fidèle au CM ' + ch.num + " d'O. Baldellon)</h3>" +
        '<p class="deep-course-intro">' + fmtInline(deep.intro) + "</p>" +
        '<div class="deep-sections">' +
        deep.sections
          .map(function (sec) {
            const pHtml = (sec.paragraphs || []).map(function (p) { return "<p>" + fmtInline(p) + "</p>"; }).join("");
            const bHtml = sec.bullets && sec.bullets.length
              ? '<ul class="deep-bullets">' + sec.bullets.map(function (b) { return "<li>" + fmtInline(b) + "</li>"; }).join("") + "</ul>"
              : "";
            const cHtml = sec.callout
              ? '<div class="baldellon-box baldellon-' + (sec.callout.type === "ok" ? "ok" : sec.callout.type === "warn" ? "warn" : "info") + ' deep-callout">' +
                  '<div class="baldellon-title">' + fmtInline(sec.callout.title) + "</div>" +
                  "<p>" + fmtInline(sec.callout.body) + "</p>" +
                "</div>"
              : "";
            return (
              '<section class="deep-section">' +
                "<h4>" + fmtInline(sec.title) + "</h4>" +
                pHtml +
                bHtml +
                cHtml +
              "</section>"
            );
          })
          .join("") +
        "</div>"
      : "";

    const diagramAndTraceHtml = showDeep
      ? '<h3 class="section-title chapter-section-anchor" id="ch-schema">Schéma visuel &amp; Trace d\'exécution pas à pas</h3>' +
        (deep.diagram
          ? '<div class="diagram-card">' +
              '<div class="diagram-title">' + fmtInline(deep.diagram.title) + "</div>" +
              '<div class="diagram-svg-wrap">' + deep.diagram.svg + "</div>" +
              '<p class="diagram-caption">' + fmtInline(deep.diagram.caption) + "</p>" +
            "</div>"
          : "") +
        (deep.trace
          ? '<div class="trace-card">' +
              '<div class="trace-title">' + fmtInline(deep.trace.title) + "</div>" +
              S.renderCodeBlock(deep.trace.code, {
                title: "Code analysé",
                badge: ch.priority === "terminal" ? "Terminal" : "Strict",
                badgeClass: ch.priority === "terminal" ? "badge-accent" : "badge-ok"
              }) +
              '<div class="trace-table-wrap"><table class="trace-table"><thead><tr>' +
                deep.trace.headers.map(function (h) { return "<th>" + fmtInline(h) + "</th>"; }).join("") +
              "</tr></thead><tbody>" +
                deep.trace.rows
                  .map(function (r) {
                    return "<tr>" + r.map(function (cell) { return "<td>" + fmtInline(cell) + "</td>"; }).join("") + "</tr>";
                  })
                  .join("") +
              "</tbody></table></div>" +
              (deep.trace.takeaway
                ? '<div class="trace-takeaway"><strong>À retenir :</strong> ' + fmtInline(deep.trace.takeaway) + "</div>"
                : "") +
            "</div>"
          : "")
      : "";

    const methodsHtml =
      extra && extra.methods
        ? '<h3 class="section-title chapter-section-anchor" id="ch-methodes">Méthodes de réflexion (démarche d\'examen)</h3>' +
          '<div class="method-list">' +
          extra.methods
            .map(function (m, idx) {
              return (
                '<div class="method-item">' +
                  '<div class="method-num">' + (idx + 1) + "</div>" +
                  '<div class="method-body">' +
                    "<h4>" + fmtInline(m.title) + "</h4>" +
                    "<p>" + fmtInline(m.body) + "</p>" +
                  "</div>" +
                "</div>"
              );
            })
            .join("") +
          "</div>"
        : "";

    const pitfallsHtml =
      extra && extra.pitfallsDetailed && extra.pitfallsDetailed.length
        ? '<div class="baldellon-box baldellon-warn chapter-section-anchor" id="ch-pieges">' +
            '<div class="baldellon-title">Pièges à éviter &amp; réflexes corrects (Ch. ' + ch.num + ")</div>" +
            '<div class="pitfall-list">' +
            extra.pitfallsDetailed
              .map(function (p) {
                return (
                  '<div class="pitfall-item">' +
                    '<div class="pitfall-trap"><span class="pitfall-tag">Piège</span>' + fmtInline(p.trap) + "</div>" +
                    '<div class="pitfall-fix"><span class="pitfall-tag">Réflexe</span>' + fmtInline(p.fix) + "</div>" +
                  "</div>"
                );
              })
              .join("") +
            "</div>" +
          "</div>"
        : '<div class="baldellon-box baldellon-warn chapter-section-anchor" id="ch-pieges">' +
            '<div class="baldellon-title">Pièges classiques d\'examen (Ch. ' + ch.num + ")</div>" +
            "<ul>" + ch.pitfalls.map(function (p) { return "<li>" + fmtInline(p) + "</li>"; }).join("") + "</ul>" +
          "</div>";

    const exercisesHtml = chExercises.length
      ? '<h3 class="section-title chapter-section-anchor" id="ch-exercices">Exercices d\'entraînement &amp; corrigés (' + chExDoneCount + " / " + chExercises.length + " faits)</h3>" +
        '<div class="chapter-ex-list">' +
        chExercises
          .map(function (ex, idx) {
            const done = !!(st.chapterExDone && st.chapterExDone[ex.id]);
            const hintOpen = !!ui.chExHintOpen[ex.id];
            const draftOpen = !!ui.chExDraftOpen[ex.id];
            const solOpen = !!ui.chExSolOpen[ex.id];
            const draftCode = (st.chapterExDrafts && Object.prototype.hasOwnProperty.call(st.chapterExDrafts, ex.id))
              ? st.chapterExDrafts[ex.id]
              : ex.starter;
            const modeLabel = ex.lintMode === "strict" ? "Strict OK" : "Terminal OK";
            const modeClass = ex.lintMode === "strict" ? "badge-ok" : "badge-accent";
            const diffClass = ex.difficulty === "Facile" ? "badge-ok" : ex.difficulty === "Moyen" ? "badge-accent" : "badge-warn";
            const diags = draftOpen ? S.lintBaldellon(draftCode, ex.lintMode) : [];
            return (
              '<section class="chapter-ex-card' + (done ? " is-done" : "") + '" id="card-' + ex.id + '">' +
                '<div class="chapter-ex-head">' +
                  '<div class="chapter-ex-title-wrap">' +
                    '<div class="chapter-ex-badges">' +
                      '<span class="badge">Exo ' + (idx + 1) + "</span>" +
                      '<span class="badge ' + diffClass + '">' + S.escapeHtml(ex.difficulty) + "</span>" +
                      '<span class="badge ' + modeClass + '">' + modeLabel + "</span>" +
                    "</div>" +
                    "<h4>" + fmtInline(ex.title) + "</h4>" +
                  "</div>" +
                  '<button type="button" class="btn btn-sm ' + (done ? "btn-primary" : "") + '" data-toggle-chex-done="' + ex.id + '">' +
                    (done ? "✓ Fait" : "Marquer fait") +
                  "</button>" +
                "</div>" +
                '<div class="chapter-ex-statement">' + fmtInline(ex.statement) + "</div>" +
                '<div class="chapter-ex-actions">' +
                  '<button type="button" class="btn btn-sm" data-toggle-chex-hint="' + ex.id + '">' +
                    (hintOpen ? "Masquer l'indice" : "Indice de réflexion") +
                  "</button>" +
                  '<button type="button" class="btn btn-sm" data-toggle-chex-draft="' + ex.id + '">' +
                    (draftOpen ? "Masquer le brouillon" : "Brouillon + Vérificateur") +
                  "</button>" +
                  '<button type="button" class="btn btn-sm btn-primary" data-toggle-chex-sol="' + ex.id + '">' +
                    (solOpen ? "Masquer le corrigé" : "Voir le corrigé") +
                  "</button>" +
                "</div>" +
                (hintOpen
                  ? '<div class="chapter-ex-drawer"><div class="hint-box"><strong>Indice :</strong> ' + fmtInline(ex.hint) + "</div></div>"
                  : "") +
                (draftOpen
                  ? '<div class="chapter-ex-drawer">' +
                      '<textarea class="code-editor code-editor-sm" spellcheck="false" data-chex-draft="' + ex.id + '" data-chex-mode="' + ex.lintMode + '" aria-label="Brouillon pour ' + S.escapeHtml(ex.title) + '">' +
                        S.escapeHtml(draftCode) +
                      "</textarea>" +
                      '<div id="chex-diags-' + ex.id + '" style="margin-top:10px">' +
                        renderDiagnostics(diags, ex.lintMode) +
                      "</div>" +
                    "</div>"
                  : "") +
                (solOpen
                  ? '<div class="chapter-ex-drawer">' +
                      S.renderCodeBlock(ex.solution, {
                        title: "Corrigé conforme — " + ex.title,
                        badge: modeLabel,
                        badgeClass: modeClass
                      }) +
                      '<div class="chapter-ex-expl"><strong>Pourquoi ça marche :</strong> ' + fmtInline(ex.explanation) + "</div>" +
                    "</div>"
                  : "") +
              "</section>"
            );
          })
          .join("") +
        "</div>"
      : "";

    const sourcesHtml =
      '<div class="source-files"><strong>Supports locaux associés :</strong><br>' +
      ch.sources.map(function (src) { return "<code>" + S.escapeHtml(src) + "</code>"; }).join(" · ") +
      "</div>";

    const prevCh = ch.id > 0 ? S.CHAPTERS[ch.id - 1] : null;
    const nextCh = ch.id < S.CHAPTERS.length - 1 ? S.CHAPTERS[ch.id + 1] : null;

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Fiches de cours (Chapitres 0 à 9)</h1>' +
        '<p class="page-lead">Synthèses, méthodes de réflexion, pièges à éviter et 30 exercices corrigés (3 par chapitre) fidèles aux CM, TD/TP et consignes d\'examen d\'O. Baldellon.</p>' +
      "</div>" +
      '<div class="chapter-layout">' +
        '<aside class="chapter-picker" aria-label="Liste des chapitres">' +
          '<div class="chapter-group-label">Socle Partiel (Ch. 0–4)</div>' +
          partielTabs +
          '<div class="chapter-group-label" style="margin-top:8px">Priorité Examen Terminal (Ch. 5–9)</div>' +
          termTabs +
        "</aside>" +
        '<article class="panel chapter-article">' +
          '<div class="chapter-header">' +
            "<div>" +
              '<span class="badge ' + (ch.priority === "terminal" ? "badge-warn" : "badge-accent") + '">' +
                "Chapitre " + ch.num + " · " + S.escapeHtml(ch.priorityLabel) +
              "</span>" +
              "<h2>" + S.escapeHtml(ch.title) + "</h2>" +
              '<p class="chapter-summary">' + fmtInline(ch.summary) + "</p>" +
            "</div>" +
            renderStatusButtons("chapter", ch.id, status) +
          "</div>" +
          modeBarHtml +
          jumpBarHtml +
          '<h3 class="section-title chapter-section-anchor" id="ch-notions" style="margin-top:0">' + (showDeep ? "En bref — Notions clés" : "Notions essentielles") + "</h3>" +
          '<div class="concept-list">' + conceptsHtml + "</div>" +
          tableHtml +
          deepCourseHtml +
          diagramAndTraceHtml +
          methodsHtml +
          '<h3 class="section-title chapter-section-anchor" id="ch-patrons">Patrons de code conformes</h3>' +
          snippetsHtml +
          pitfallsHtml +
          exercisesHtml +
          sourcesHtml +
          '<div class="chapter-nav-footer">' +
            (prevCh
              ? '<button type="button" class="btn" data-select-chapter="' + prevCh.id + '">← Ch. ' + prevCh.num + " : " + S.escapeHtml(prevCh.shortTitle) + "</button>"
              : "<span></span>") +
            (nextCh
              ? '<button type="button" class="btn btn-primary" data-select-chapter="' + nextCh.id + '">Ch. ' + nextCh.num + " : " + S.escapeHtml(nextCh.shortTitle) + " →</button>"
              : "<span></span>") +
          "</div>" +
        "</article>" +
      "</div>"
    );
  }

  /* ---------- 3. Règles & Vérificateur Python (Linter) ---------- */
  const LINTER_PRESETS = {
    piege: `def filtrer_pairs(L):
    res = []
    for x in L:
        if 0 < x < 100 and x % 2 == 0:
            res.append(x)
    return res

def extrait(s):
    return s[0:3].split("-")`,
    propre: `def filtrer_pairs(L):
    n = 0
    for i in range(len(L)):
        if 0 < L[i] and L[i] < 100 and L[i] % 2 == 0:
            n = n + 1
    res = [0] * n
    k = 0
    for i in range(len(L)):
        if 0 < L[i] and L[i] < 100 and L[i] % 2 == 0:
            res[k] = L[i]
            k = k + 1
    return res`,
    bugs: `def est_positif(L):
    for i in range(len(L)):
        if L[i] > 0:
            return True
        else:
            return False

def mat_piege():
    M = [[0] * 3] * 3
    print(sum(M[0]))`
  };

  function renderLinter() {
    const diags = S.lintBaldellon(ui.linterCode, ui.linterMode);
    const errCount = diags.filter(function (d) { return d.severity === "error"; }).length;
    const warnCount = diags.filter(function (d) { return d.severity === "warning"; }).length;

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Règles &amp; Vérificateur Python (M. Baldellon)</h1>' +
        '<p class="page-lead">Colle ton code pour repérer en temps réel les fonctions et syntaxes interdites selon le mode d\'épreuve choisi.</p>' +
      "</div>" +

      '<div class="two-col" style="margin-bottom:18px">' +
        '<div class="baldellon-box baldellon-ok">' +
          '<div class="baldellon-title">Comparatif rapide — Autorisé</div>' +
          "<ul>" +
            "<li><strong>Partiel strict (Ch. 0–4) :</strong> <code>range()</code>, <code>len()</code>, <code>print()</code>, <code>while</code>, <code>for i in range(...)</code>, déstructuration <code>(x, y) = p</code>.</li>" +
            "<li><strong>Examen terminal (ex. 2026-01) :</strong> tout ci-dessus + <code>L.append()</code>, <code>c.lower()</code>, <code>c.isalpha()</code>, <code>for x in L</code>, <code>x in L</code> (sauf interdiction locale dans un exercice).</li>" +
          "</ul>" +
        "</div>" +
        '<div class="baldellon-box baldellon-err">' +
          '<div class="baldellon-title">Comparatif rapide — Interdit</div>' +
          "<ul>" +
            "<li><strong>Toujours :</strong> <code>max</code>, <code>min</code>, <code>sum</code>, <code>abs</code>, <code>eval</code>, <code>.split</code>, <code>.index</code>, <code>.extend</code>, <code>.replace</code>, compréhensions, slices, <code>0 &lt; x &lt; 1</code>.</li>" +
            "<li><strong>Mode strict en plus :</strong> <code>.append()</code>, <code>L + [x]</code>, <code>for x in L:</code>, <code>x in L</code> (pré-allouer <code>[None] * n</code>).</li>" +
          "</ul>" +
        "</div>" +
      "</div>" +

      '<div class="panel">' +
        '<div class="linter-toolbar">' +
          '<div class="segmented" role="group" aria-label="Mode de vérification">' +
            '<button type="button" class="seg-btn' + (ui.linterMode === "strict" ? " is-active" : "") + '" data-linter-mode="strict">Mode Partiel strict</button>' +
            '<button type="button" class="seg-btn' + (ui.linterMode === "terminal" ? " is-active" : "") + '" data-linter-mode="terminal">Mode Examen terminal</button>' +
          "</div>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-sm" data-linter-preset="piege">Exemple avec erreurs</button>' +
            '<button type="button" class="btn btn-sm" data-linter-preset="bugs">Exemple pièges logiques</button>' +
            '<button type="button" class="btn btn-sm btn-ok" data-linter-preset="propre">Exemple 100 % conforme</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-linter-preset="empty">Vider</button>' +
          "</div>" +
        "</div>" +

        '<div class="linter-grid">' +
          "<div>" +
            '<label for="linter-textarea" class="sr-only">Éditeur Python</label>' +
            '<textarea id="linter-textarea" class="code-editor" spellcheck="false" placeholder="Écris ou colle ton code Python ici…">' +
              S.escapeHtml(ui.linterCode) +
            "</textarea>" +
          "</div>" +
          "<div>" +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">' +
              "<strong>Diagnostics en direct</strong>" +
              '<div id="linter-summary-badges" style="display:flex;gap:6px">' +
                '<span class="badge ' + (errCount ? "badge-err" : "badge-ok") + '">' + errCount + " erreur(s)</span>" +
                '<span class="badge ' + (warnCount ? "badge-warn" : "") + '">' + warnCount + " alerte(s)</span>" +
              "</div>" +
            "</div>" +
            '<div id="linter-diags">' + renderDiagnostics(diags, ui.linterMode) + "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* ---------- 4. Entraîneur Binaire 8 bits ---------- */
  function renderBinary() {
    if (!ui.binaryQuestion) {
      ui.binaryQuestion = generateBinaryQuestion(ui.binaryMode);
    }
    const q = ui.binaryQuestion;
    const bs = S.store.get().binaryStats;
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    let unsignedScratch = 0;
    for (let i = 0; i < 8; i++) {
      if (ui.binaryScratchBits[i] === 1) unsignedScratch += weights[i];
    }
    const signedScratch = ui.binaryScratchBits[0] === 1 ? unsignedScratch - 256 : unsignedScratch;

    const bitsHtml = weights
      .map(function (w, i) {
        const b = ui.binaryScratchBits[i];
        return (
          '<button type="button" class="bit-cell' +
          (i === 0 ? " is-sign" : "") +
          (b === 1 ? " is-one" : "") +
          '" data-toggle-bit="' + i + '" aria-pressed="' + (b === 1 ? "true" : "false") + '">' +
            '<div class="bit-weight">' + (i === 0 ? "signe" : w) + "</div>" +
            '<div class="bit-val">' + b + "</div>" +
          "</button>"
        );
      })
      .join("");

    const modeChips = [
      { id: "mixed", label: "Mixte (aléatoire)" },
      { id: "pos-to-bin", label: "Positif → Binaire" },
      { id: "neg-to-c2", label: "Négatif → 8 bits C2" },
      { id: "bin-to-pos", label: "Binaire → Décimal" },
      { id: "c2-to-dec", label: "8 bits C2 → Décimal" }
    ];

    let fbHtml = "";
    if (ui.binaryFeedback) {
      fbHtml =
        '<div class="baldellon-box ' + (ui.binaryFeedback.ok ? "baldellon-ok" : "baldellon-err") + '" style="margin-top:14px">' +
          '<div class="baldellon-title">' +
            (ui.binaryFeedback.ok
              ? "Exact ! Réponse : " + q.expectedDisplay
              : "Pas tout à fait. Réponse attendue : " + q.expectedDisplay + " (ta saisie : " + S.escapeHtml(ui.binaryFeedback.userRaw) + ")") +
          "</div>" +
          q.stepsHtml +
        "</div>";
    }

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Entraîneur Binaire &amp; Complément à 2 (8 bits)</h1>' +
        '<p class="page-lead">Générateur infini calqué sur l\'exercice « Calculs binaires » (3,5 à 4,5 points dans presque tous les sujets SPUF100).</p>' +
      "</div>" +

      '<div class="filter-bar">' +
        modeChips
          .map(function (m) {
            return (
              '<button type="button" class="chip' + (ui.binaryMode === m.id ? " is-active" : "") +
              '" data-binary-mode="' + m.id + '">' + m.label + "</button>"
            );
          })
          .join("") +
      "</div>" +

      '<div class="panel binary-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
          '<span class="badge badge-accent">' + S.escapeHtml(q.label) + "</span>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.84rem;color:var(--text-muted)">' +
            "<span>Score : <strong>" + bs.correct + "/" + bs.total + "</strong></span>" +
            "<span>Série : <strong>" + bs.streak + "</strong></span>" +
            "<span>Record : <strong>" + bs.bestStreak + "</strong></span>" +
          "</div>" +
        "</div>" +

        '<div class="binary-prompt">' +
          fmtInline(q.promptText) +
          ' <span class="binary-value-pill">' + S.escapeHtml(q.displayValue) + "</span>" +
        "</div>" +

        '<form id="binary-form" class="binary-form">' +
          '<input id="binary-answer" class="binary-input" type="text" placeholder="' + S.escapeHtml(q.placeholder) + '" autocomplete="off" aria-label="Ta réponse">' +
          '<button type="submit" class="btn btn-primary">Vérifier</button>' +
          '<button type="button" class="btn" id="binary-next">Nouvelle question</button>' +
          '<button type="button" class="btn btn-ghost" id="binary-show-steps">Voir la méthode</button>' +
        "</form>" +
        '<div style="font-size:0.8rem;color:var(--text-soft)">Les espaces dans les nombres binaires sont ignorés (<code>1001 0000</code> = <code>10010000</code>).</div>' +
        fbHtml +
      "</div>" +

      '<div class="panel binary-card" style="margin-top:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
          "<strong>Brouillon interactif 8 bits</strong>" +
          '<button type="button" class="btn btn-sm btn-ghost" id="binary-reset-bits">Tout remettre à 0</button>' +
        "</div>" +
        '<p style="font-size:0.84rem;color:var(--text-muted);margin:6px 0 8px">Clique sur les bits pour t\'aider à vérifier un calcul en complément à 2.</p>' +
        '<div class="bits-grid">' + bitsHtml + "</div>" +
        '<div style="display:flex;gap:18px;flex-wrap:wrap;font-family:var(--font-mono);font-size:0.9rem">' +
          "<span>Non signé : <strong>" + unsignedScratch + "</strong></span>" +
          "<span>Signé (C2) : <strong>" + signedScratch + "</strong></span>" +
          "<span>Binaire : <strong>" + ui.binaryScratchBits.slice(0, 4).join("") + " " + ui.binaryScratchBits.slice(4).join("") + "</strong></span>" +
        "</div>" +
      "</div>"
    );
  }

  /* ---------- 5. Atelier Lire du code & Bugs ---------- */
  function renderQuiz() {
    const st = S.store.get();
    const categories = ["Toutes"];
    S.QUIZ_ITEMS.forEach(function (q) {
      if (categories.indexOf(q.category) === -1) categories.push(q.category);
    });

    const filtered = S.QUIZ_ITEMS.filter(function (q) {
      return ui.quizCategory === "Toutes" || q.category === ui.quizCategory;
    });

    let answered = 0;
    let correct = 0;
    S.QUIZ_ITEMS.forEach(function (q) {
      if (Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id)) {
        answered++;
        if (st.quizAnswers[q.id] === q.answer) correct++;
      }
    });

    const cardsHtml = filtered
      .map(function (q) {
        const hasAns = Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id);
        const chosen = st.quizAnswers[q.id];
        const letters = ["A", "B", "C", "D"];

        const optsHtml = q.options
          .map(function (opt, idx) {
            let cls = "quiz-option";
            if (hasAns) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === chosen) cls += " is-wrong";
            }
            return (
              '<button type="button" class="' + cls + '" data-quiz-id="' + q.id + '" data-quiz-idx="' + idx + '"' +
              (hasAns ? " disabled" : "") + ">" +
                '<span class="quiz-option-letter">' + letters[idx] + "</span>" +
                "<span>" + fmtInline(opt) + "</span>" +
              "</button>"
            );
          })
          .join("");

        return (
          '<article class="quiz-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
              '<span class="badge badge-accent">' + S.escapeHtml(q.category) + "</span>" +
              '<span style="font-size:0.8rem;color:var(--text-soft)">' + S.escapeHtml(q.source) + "</span>" +
            "</div>" +
            '<h3 style="margin:0 0 10px;font-size:1.02rem">' + fmtInline(q.question) + "</h3>" +
            S.renderCodeBlock(q.code, { title: "Extrait Python", badge: "" }) +
            '<div class="quiz-options">' + optsHtml + "</div>" +
            (hasAns
              ? '<div class="quiz-explain"><strong>' +
                (chosen === q.answer ? "Bonne réponse !" : "Réponse incorrecte.") +
                "</strong> " + fmtInline(q.explain) +
                "</div>"
              : "") +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Lire du code &amp; Chasser les bugs</h1>' +
        '<p class="page-lead">14 questions tirées des pièges récurrents des annales et TD/TP SPUF100 : trace de boucle, sorties prématurées, aliasing, arbres et Tkinter.</p>' +
      "</div>" +
      '<div class="filter-bar">' +
        categories
          .map(function (c) {
            return (
              '<button type="button" class="chip' + (ui.quizCategory === c ? " is-active" : "") +
              '" data-quiz-cat="' + S.escapeHtml(c) + '">' + S.escapeHtml(c) + "</button>"
            );
          })
          .join("") +
        '<span class="badge badge-ok" style="margin-left:auto">Score : ' + correct + " / " + answered + " (" + S.QUIZ_ITEMS.length + " au total)</span>" +
        '<button type="button" class="btn btn-sm btn-ghost" id="quiz-reset">Réinitialiser le quiz</button>' +
      "</div>" +
      cardsHtml
    );
  }

  /* ---------- 6. Banque d'annales corrigées ---------- */
  function renderAnnales() {
    const st = S.store.get();
    const themes = ["Tous"];
    const sessions = ["Toutes"];
    const diffs = ["Toutes", "Facile", "Moyen", "Difficile"];
    S.ANNALES_EXERCISES.forEach(function (ex) {
      if (themes.indexOf(ex.theme) === -1) themes.push(ex.theme);
      if (sessions.indexOf(ex.session) === -1) sessions.push(ex.session);
    });

    const filtered = S.ANNALES_EXERCISES.filter(function (ex) {
      const s = st.annaleStatus[ex.id] || "non-vu";
      if (ui.annaleFilterTheme !== "Tous" && ex.theme !== ui.annaleFilterTheme) return false;
      if (ui.annaleFilterSession !== "Toutes" && ex.session !== ui.annaleFilterSession) return false;
      if (ui.annaleFilterDiff !== "Toutes" && ex.difficulty !== ui.annaleFilterDiff) return false;
      if (ui.annaleFilterStatus !== "Tous" && s !== ui.annaleFilterStatus) return false;
      return true;
    });

    let active = filtered.find(function (e) { return e.id === ui.annaleActiveId; }) || filtered[0] || null;
    if (active) ui.annaleActiveId = active.id;

    const listHtml = filtered.length
      ? filtered
          .map(function (ex) {
            const s = st.annaleStatus[ex.id] || "non-vu";
            return (
              '<button type="button" class="annale-item' + (active && active.id === ex.id ? " is-active" : "") +
              '" data-select-annale="' + ex.id + '">' +
                '<div class="annale-item-meta">' +
                  '<span class="badge ' + (s === "maitrise" ? "badge-ok" : s === "a-revoir" ? "badge-warn" : "") + '">' +
                    S.escapeHtml(ex.session + " " + ex.year) +
                  "</span>" +
                  '<span class="badge">' + S.escapeHtml(ex.points) + "</span>" +
                "</div>" +
                '<div class="annale-item-title">' + S.escapeHtml(ex.title) + "</div>" +
                '<div class="annale-item-meta">' + S.escapeHtml(ex.theme) + " · " + S.escapeHtml(ex.difficulty) + "</div>" +
              "</button>"
            );
          })
          .join("")
      : '<div class="panel" style="font-size:0.86rem;color:var(--text-muted)">Aucun exercice ne correspond à ces filtres.</div>';

    let detailHtml = '<div class="panel">Sélectionne un exercice ou élargis les filtres.</div>';
    if (active) {
      const status = st.annaleStatus[active.id] || "non-vu";
      const draft =
        Object.prototype.hasOwnProperty.call(st.annaleDrafts, active.id)
          ? st.annaleDrafts[active.id]
          : active.starter;
      const hintsCount = ui.annaleHintsShown[active.id] || 0;
      const showSol = !!ui.annaleSolShown[active.id];
      const diags = S.lintBaldellon(draft, active.lintMode);

      let hintsHtml = "";
      for (let i = 0; i < hintsCount && i < active.hints.length; i++) {
        hintsHtml += '<div class="hint-box"><strong>Indice ' + (i + 1) + " :</strong> " + fmtInline(active.hints[i]) + "</div>";
      }

      detailHtml =
        '<article class="panel">' +
          '<div class="chapter-header">' +
            "<div>" +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
                '<span class="badge badge-accent">' + S.escapeHtml(active.source) + "</span>" +
                '<span class="badge">' + S.escapeHtml(active.theme) + "</span>" +
                '<span class="badge">' + S.escapeHtml(active.difficulty + " · " + active.points) + "</span>" +
                '<span class="badge ' + (active.lintMode === "strict" ? "badge-err" : "badge-warn") + '">' +
                  (active.lintMode === "strict" ? "Mode Partiel strict" : "Mode Examen terminal") +
                "</span>" +
              "</div>" +
              '<h2 style="margin:0">' + S.escapeHtml(active.title) + "</h2>" +
            "</div>" +
            renderStatusButtons("annale", active.id, status) +
          "</div>" +

          '<h3 style="margin:0 0 8px;font-size:1rem">Énoncé</h3>' +
          '<p style="margin:0 0 10px;max-width:74ch">' + fmtInline(active.statement) + "</p>" +
          S.renderCodeBlock(active.examples, { title: "Exemples attendus", lineNumbers: false }) +

          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 6px">' +
            (hintsCount < active.hints.length
              ? '<button type="button" class="btn btn-warn btn-sm" id="annale-next-hint">Afficher l\'indice ' + (hintsCount + 1) + " / " + active.hints.length + "</button>"
              : '<span class="badge badge-warn">Tous les indices affichés</span>') +
            '<button type="button" class="btn btn-sm ' + (showSol ? "btn-ok" : "btn-primary") + '" id="annale-toggle-sol">' +
              (showSol ? "Masquer le corrigé" : "Révéler le corrigé commenté") +
            "</button>" +
          "</div>" +
          hintsHtml +

          '<h3 style="margin:18px 0 8px;font-size:1rem">Zone de brouillon (sauvegardée &amp; vérifiée en direct)</h3>' +
          '<textarea id="annale-draft" class="code-editor code-editor-sm" spellcheck="false" data-annale-id="' + active.id + '">' +
            S.escapeHtml(draft) +
          "</textarea>" +
          '<div id="annale-draft-diags" style="margin-top:10px">' + renderDiagnostics(diags, active.lintMode) + "</div>" +

          (showSol
            ? '<div class="solution-box">' +
                '<strong style="color:var(--ok-text)">Corrigé conforme aux règles SPUF100</strong>' +
                S.renderCodeBlock(active.solution, {
                  title: "Correction officielle adaptée",
                  badge: active.lintMode === "strict" ? "Strict OK" : "Terminal OK",
                  badgeClass: "badge-ok"
                }) +
              "</div>"
            : "") +
        "</article>";
    }

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Banque d\'annales corrigées (2020–2026)</h1>' +
        '<p class="page-lead">12 exercices complets issus de tes vraies épreuves de Session 1, Session 2 et Partiels, avec brouillon relié au vérificateur de règles.</p>' +
      "</div>" +
      '<div class="filter-bar">' +
        '<select id="ann-filter-theme" class="filter-select" aria-label="Filtrer par thème">' +
          themes.map(function (t) { return '<option value="' + S.escapeHtml(t) + '"' + (ui.annaleFilterTheme === t ? " selected" : "") + ">Thème : " + S.escapeHtml(t) + "</option>"; }).join("") +
        "</select>" +
        '<select id="ann-filter-session" class="filter-select" aria-label="Filtrer par session">' +
          sessions.map(function (t) { return '<option value="' + S.escapeHtml(t) + '"' + (ui.annaleFilterSession === t ? " selected" : "") + ">Session : " + S.escapeHtml(t) + "</option>"; }).join("") +
        "</select>" +
        '<select id="ann-filter-diff" class="filter-select" aria-label="Filtrer par difficulté">' +
          diffs.map(function (t) { return '<option value="' + S.escapeHtml(t) + '"' + (ui.annaleFilterDiff === t ? " selected" : "") + ">Difficulté : " + S.escapeHtml(t) + "</option>"; }).join("") +
        "</select>" +
        '<select id="ann-filter-status" class="filter-select" aria-label="Filtrer par statut">' +
          '<option value="Tous"' + (ui.annaleFilterStatus === "Tous" ? " selected" : "") + ">Statut : Tous</option>" +
          '<option value="non-vu"' + (ui.annaleFilterStatus === "non-vu" ? " selected" : "") + ">Non vu</option>" +
          '<option value="a-revoir"' + (ui.annaleFilterStatus === "a-revoir" ? " selected" : "") + ">À revoir</option>" +
          '<option value="maitrise"' + (ui.annaleFilterStatus === "maitrise" ? " selected" : "") + ">Maîtrisé</option>" +
        "</select>" +
      "</div>" +
      '<div class="annales-layout">' +
        '<div class="annales-list">' + listHtml + "</div>" +
        detailHtml +
      "</div>"
    );
  }

  /* ---------- 7. 15 Algorithmes réflexes (Flashcards) ---------- */
  function renderFlashcards() {
    const st = S.store.get();
    const filtered = S.FLASHCARDS_15.filter(function (fc) {
      const known = !!st.flashcardKnown[fc.id];
      if (ui.flashcardFilter === "todo") return !known;
      if (ui.flashcardFilter === "known") return known;
      return true;
    });

    const knownCount = S.FLASHCARDS_15.filter(function (fc) { return !!st.flashcardKnown[fc.id]; }).length;

    const cardsHtml = filtered
      .map(function (fc) {
        const isOpen = !!ui.flashcardOpen[fc.id];
        const isKnown = !!st.flashcardKnown[fc.id];
        return (
          '<article class="flashcard' + (isKnown ? " is-known" : "") + '">' +
            '<div class="flashcard-top">' +
              "<div>" +
                '<span class="badge ' + (isKnown ? "badge-ok" : "badge-accent") + '">' + S.escapeHtml(fc.tag) + "</span>" +
                '<h3 class="flashcard-title">' + S.escapeHtml(fc.title) + "</h3>" +
              "</div>" +
              (isKnown ? '<span class="badge badge-ok">Maîtrisé</span>' : "") +
            "</div>" +
            '<p class="flashcard-prompt">' + fmtInline(fc.prompt) + "</p>" +
            (isOpen ? S.renderCodeBlock(fc.code, { title: "Patron réflexe", badge: "" }) : "") +
            '<div class="flashcard-actions">' +
              '<button type="button" class="btn btn-sm ' + (isOpen ? "" : "btn-primary") + '" data-fc-toggle="' + fc.id + '">' +
                (isOpen ? "Masquer le code" : "Révéler le code") +
              "</button>" +
              '<button type="button" class="btn btn-sm ' + (isKnown ? "btn-ok" : "btn-ghost") + '" data-fc-known="' + fc.id + '">' +
                (isKnown ? "Retirer de maîtrisés" : "Marquer maîtrisé") +
              "</button>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">15 Algorithmes réflexes (Flashcards)</h1>' +
        '<p class="page-lead">Les patrons Python indispensables à savoir réécrire sur papier sans hésitation, tous conformes aux règles d\'O. Baldellon.</p>' +
      "</div>" +
      '<div class="filter-bar">' +
        '<button type="button" class="chip' + (ui.flashcardFilter === "all" ? " is-active" : "") + '" data-fc-filter="all">Tous (' + S.FLASHCARDS_15.length + ")</button>" +
        '<button type="button" class="chip' + (ui.flashcardFilter === "todo" ? " is-active" : "") + '" data-fc-filter="todo">À revoir (' + (S.FLASHCARDS_15.length - knownCount) + ")</button>" +
        '<button type="button" class="chip' + (ui.flashcardFilter === "known" ? " is-active" : "") + '" data-fc-filter="known">Maîtrisés (' + knownCount + ")</button>" +
        '<button type="button" class="btn btn-sm" id="fc-reveal-all" style="margin-left:auto">Tout révéler</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" id="fc-hide-all">Tout masquer</button>' +
      "</div>" +
      (cardsHtml ? '<div class="flashcard-grid">' + cardsHtml + "</div>" : '<div class="panel">Aucune carte dans cette catégorie.</div>')
    );
  }

  /* ---------- 8. Mode Examen Blanc chronométré (2h) ---------- */
  function renderMockExam() {
    const mock = S.store.get().mockExam;
    const exam = S.MOCK_EXAMS.find(function (e) { return e.id === mock.activeExamId; }) || S.MOCK_EXAMS[0];
    const drafts = mock.drafts[exam.id] || {};
    const grades = mock.grades[exam.id] || {};
    const urgent = mock.remainingSec <= 900;

    let totalGrade = 0;
    exam.exercises.forEach(function (ex) {
      const g = Number(grades[ex.id]);
      if (!isNaN(g) && grades[ex.id] !== undefined && grades[ex.id] !== "") {
        totalGrade += Math.max(0, Math.min(ex.points, g));
      }
    });

    const exHtml = exam.exercises
      .map(function (ex) {
        const draft = drafts[ex.id] || "";
        const solKey = exam.id + "_" + ex.id;
        const showSol = mock.submitted || !!ui.mockSolOpen[solKey];
        const diags = draft.trim() ? S.lintBaldellon(draft, exam.lintMode) : [];
        const errCount = diags.filter(function (d) { return d.severity === "error"; }).length;
        const gradeVal = grades[ex.id] !== undefined ? grades[ex.id] : "";

        return (
          '<article class="exam-ex-card">' +
            '<div class="exam-ex-head">' +
              '<h3 style="margin:0;font-size:1.1rem">' + S.escapeHtml(ex.title) + "</h3>" +
              '<div style="display:flex;gap:8px;align-items:center">' +
                (draft.trim()
                  ? '<span class="badge ' + (errCount ? "badge-err" : "badge-ok") + '">' + errCount + " erreur(s) linter</span>"
                  : "") +
                '<span class="badge badge-accent">' + ex.points + " pts</span>" +
              "</div>" +
            "</div>" +
            '<p style="margin:0 0 12px;max-width:74ch">' + fmtInline(ex.statement) + "</p>" +
            '<textarea class="code-editor code-editor-sm mock-draft" spellcheck="false" data-exam-id="' + exam.id + '" data-ex-id="' + ex.id + '" placeholder="Rédige ta solution ici…">' +
              S.escapeHtml(draft) +
            "</textarea>" +
            '<div id="mock-diags-' + ex.id + '" style="margin-top:8px">' +
              (draft.trim() ? renderDiagnostics(diags, exam.lintMode) : "") +
            "</div>" +
            '<div class="exam-grade-row">' +
              '<button type="button" class="btn btn-sm" data-mock-sol="' + solKey + '">' +
                (showSol ? "Masquer le corrigé" : "Voir le corrigé") +
              "</button>" +
              '<label style="display:flex;align-items:center;gap:6px;margin-left:auto">' +
                "<span>Auto-note :</span>" +
                '<input type="number" step="0.5" min="0" max="' + ex.points + '" class="exam-grade-input" data-grade-exam="' + exam.id + '" data-grade-ex="' + ex.id + '" value="' + S.escapeHtml(gradeVal) + '" placeholder="0">' +
                "<span>/ " + ex.points + "</span>" +
              "</label>" +
            "</div>" +
            (showSol
              ? '<div class="solution-box">' +
                  S.renderCodeBlock(ex.solution, { title: "Corrigé " + ex.title, badge: "Référence", badgeClass: "badge-ok" }) +
                "</div>"
              : "") +
          "</article>"
        );
      })
      .join("");

    const checksHtml = S.MOCK_CHECKLIST.map(function (c, i) {
      const checked = !!mock.checks[String(i)];
      return (
        "<label>" +
          '<input type="checkbox" data-mock-check="' + i + '"' + (checked ? " checked" : "") + ">" +
          "<span>" + fmtInline(c) + "</span>" +
        "</label>"
      );
    }).join("");

    return (
      '<div class="page-header">' +
        '<h1 class="page-title">Mode Examen Blanc chronométré (2h)</h1>' +
        '<p class="page-lead">Conditions réelles d\'examen terminal SPUF100 : 2 heures, sans document ni calculatrice, checklist de relecture et auto-notation sur /20.</p>' +
      "</div>" +

      '<div class="filter-bar">' +
        S.MOCK_EXAMS.map(function (ex) {
          return (
            '<button type="button" class="chip' + (ex.id === exam.id ? " is-active" : "") +
            '" data-select-mock="' + ex.id + '">' + S.escapeHtml(ex.title) + "</button>"
          );
        }).join("") +
      "</div>" +

      '<div class="exam-bar">' +
        '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
          '<span id="exam-clock" class="exam-clock' + (urgent ? " is-urgent" : "") + '">' + formatClock(mock.remainingSec) + "</span>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-sm btn-primary" id="exam-start-pause">' + (mock.running ? "Pause" : "Démarrer") + "</button>" +
            '<button type="button" class="btn btn-sm btn-ghost" id="exam-reset">Réinitialiser 2h</button>' +
          "</div>" +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
          '<span id="exam-total-score" class="exam-score-pill">' + totalGrade.toFixed(1) + " / 20</span>" +
          '<button type="button" class="btn btn-sm btn-ok" id="exam-submit">' +
            (mock.submitted ? "Corrigés débloqués" : "Rendre ma copie & corriger") +
          "</button>" +
        "</div>" +
      "</div>" +

      '<div class="two-col" style="margin-bottom:16px">' +
        '<div class="baldellon-box baldellon-ok">' +
          '<div class="baldellon-title">Autorisé sur ce sujet</div>' +
          "<div><code>" + S.escapeHtml(exam.rulesAllowed) + "</code></div>" +
        "</div>" +
        '<div class="baldellon-box baldellon-err">' +
          '<div class="baldellon-title">Interdit sauf mention dans l\'énoncé</div>' +
          "<div>" + S.escapeHtml(exam.rulesForbidden) + "</div>" +
        "</div>" +
      "</div>" +

      exHtml +

      '<div class="panel">' +
        '<h3 style="margin:0 0 8px">Checklist finale avant de rendre la copie</h3>' +
        '<div class="checklist">' + checksHtml + "</div>" +
      "</div>"
    );
  }

  /* ---------- Routeur / Rendu ---------- */
  function renderCurrentView() {
    const main = document.getElementById("app-view");
    if (!main) return;

    document.querySelectorAll("#main-nav .nav-item").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === ui.view);
    });

    if (ui.view === "dashboard") main.innerHTML = renderDashboard();
    else if (ui.view === "courses") main.innerHTML = renderCourses();
    else if (ui.view === "linter") main.innerHTML = renderLinter();
    else if (ui.view === "binary") main.innerHTML = renderBinary();
    else if (ui.view === "quiz") main.innerHTML = renderQuiz();
    else if (ui.view === "annales") main.innerHTML = renderAnnales();
    else if (ui.view === "flashcards") main.innerHTML = renderFlashcards();
    else if (ui.view === "mock-exam") main.innerHTML = renderMockExam();

    updateSidebarProgress();
    syncTimerUi();
    main.focus({ preventScroll: true });
  }

  function gotoView(view, opts) {
    ui.view = view;
    if (opts && typeof opts.chapter === "number") ui.chapterId = opts.chapter;
    if (opts && opts.annaleId) ui.annaleActiveId = opts.annaleId;
    if (opts && opts.flashcardId) {
      ui.flashcardFilter = "all";
      ui.flashcardOpen[opts.flashcardId] = true;
    }
    if (opts && opts.quizCat) ui.quizCategory = opts.quizCat;
    closeMobileSidebar();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- Recherche globale instantanée ---------- */
  function buildSearchIndex() {
    const items = [];
    S.CHAPTERS.forEach(function (ch) {
      const extra = (S.CHAPTER_EXTRAS && S.CHAPTER_EXTRAS[ch.id]) || null;
      const deep = (S.CHAPTER_DEEP && S.CHAPTER_DEEP[ch.id]) || null;
      const extraText = extra
        ? " " + (extra.methods || []).map(function (m) { return m.title + " " + m.body; }).join(" ") +
          " " + (extra.pitfallsDetailed || []).map(function (p) { return p.trap + " " + p.fix; }).join(" ")
        : "";
      const deepText = deep
        ? " " + (deep.intro || "") +
          " " + (deep.sections || []).map(function (s) {
            return s.title + " " + (s.paragraphs || []).join(" ") + " " + (s.bullets || []).join(" ");
          }).join(" ") +
          " " + ((deep.diagram && deep.diagram.title) || "") +
          " " + ((deep.trace && deep.trace.title) || "")
        : "";
      items.push({
        type: "Chapitre",
        title: "Ch. " + ch.num + " — " + ch.title,
        sub: ch.summary,
        haystack: (ch.title + " " + ch.shortTitle + " " + ch.summary + " " + ch.concepts.map(function (c) { return c.title + " " + c.body; }).join(" ") + extraText + deepText).toLowerCase(),
        action: { view: "courses", chapter: ch.id }
      });
      if (extra && extra.exercises) {
        extra.exercises.forEach(function (ex) {
          items.push({
            type: "Exo Ch. " + ch.num,
            title: ex.title,
            sub: ch.shortTitle + " · " + ex.difficulty,
            haystack: (ex.title + " " + ex.statement + " " + ex.explanation + " " + ch.title).toLowerCase(),
            action: { view: "courses", chapter: ch.id }
          });
        });
      }
    });
    S.ANNALES_EXERCISES.forEach(function (ex) {
      items.push({
        type: "Annale",
        title: ex.title,
        sub: ex.source + " · " + ex.theme,
        haystack: (ex.title + " " + ex.source + " " + ex.theme + " " + ex.statement).toLowerCase(),
        action: { view: "annales", annaleId: ex.id }
      });
    });
    S.FLASHCARDS_15.forEach(function (fc) {
      items.push({
        type: "Flashcard",
        title: fc.title,
        sub: fc.tag + " — " + fc.prompt,
        haystack: (fc.title + " " + fc.tag + " " + fc.prompt + " " + fc.code).toLowerCase(),
        action: { view: "flashcards", flashcardId: fc.id }
      });
    });
    S.QUIZ_ITEMS.forEach(function (q) {
      items.push({
        type: "Quiz",
        title: q.question.replace(/`/g, "").replace(/\*/g, ""),
        sub: q.category + " · " + q.source,
        haystack: (q.question + " " + q.category + " " + q.source + " " + q.code).toLowerCase(),
        action: { view: "quiz", quizCat: q.category }
      });
    });
    return items;
  }

  const searchIndex = buildSearchIndex();
  let lastSearchHits = [];

  function runSearch(query) {
    const box = document.getElementById("search-results");
    if (!box) return;
    const q = String(query || "").trim().toLowerCase();
    if (!q) {
      box.classList.add("is-hidden");
      box.innerHTML = "";
      return;
    }

    lastSearchHits = searchIndex.filter(function (it) {
      return it.haystack.indexOf(q) !== -1;
    }).slice(0, 12);

    if (!lastSearchHits.length) {
      box.innerHTML = '<div class="search-empty">Aucun résultat pour « ' + S.escapeHtml(query) + " ».</div>";
      box.classList.remove("is-hidden");
      return;
    }

    box.innerHTML = lastSearchHits
      .map(function (hit, idx) {
        return (
          '<button type="button" class="search-result-item" data-search-hit="' + idx + '">' +
            "<div>" +
              '<div class="search-result-title">' + S.escapeHtml(hit.title) + "</div>" +
              '<div class="search-result-sub">' + S.escapeHtml(hit.sub.slice(0, 95)) + "</div>" +
            "</div>" +
            '<span class="badge">' + S.escapeHtml(hit.type) + "</span>" +
          "</button>"
        );
      })
      .join("");
    box.classList.remove("is-hidden");
  }

  /* ---------- Thème & Menu mobile ---------- */
  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    if (icon) icon.textContent = t === "dark" ? "☀" : "🌙";
    if (label) label.textContent = t === "dark" ? "Clair" : "Sombre";
  }

  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("is-open");
    document.getElementById("mobile-backdrop").classList.add("is-open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("mobile-backdrop").classList.remove("is-open");
  }

  /* ---------- Écouteurs globaux (délégation) ---------- */
  function bindEvents() {
    // Navigation latérale
    document.getElementById("main-nav").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view]");
      if (btn) gotoView(btn.getAttribute("data-view"));
    });

    // Menu mobile
    document.getElementById("menu-toggle").addEventListener("click", openMobileSidebar);
    document.getElementById("sidebar-close").addEventListener("click", closeMobileSidebar);
    document.getElementById("mobile-backdrop").addEventListener("click", closeMobileSidebar);

    // Thème
    document.getElementById("theme-toggle").addEventListener("click", function () {
      const next = S.store.get().theme === "dark" ? "light" : "dark";
      S.store.update(function (st) { st.theme = next; });
      applyTheme(next);
    });

    // Export / Import JSON
    document.getElementById("btn-export-json").addEventListener("click", function () {
      S.store.exportJson();
    });
    document.getElementById("btn-import-json").addEventListener("click", function () {
      document.getElementById("import-file-input").click();
    });
    document.getElementById("import-file-input").addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      S.store.importJson(file, function (ok) {
        if (ok) {
          applyTheme(S.store.get().theme);
          renderCurrentView();
        }
      });
      e.target.value = "";
    });

    // Recherche globale
    const searchInput = document.getElementById("global-search");
    searchInput.addEventListener("input", function () {
      runSearch(searchInput.value);
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === "Escape") {
        document.getElementById("search-results").classList.add("is-hidden");
        closeMobileSidebar();
      }
    });
    document.addEventListener("click", function (e) {
      const wrap = document.getElementById("search-wrap");
      if (wrap && !wrap.contains(e.target)) {
        document.getElementById("search-results").classList.add("is-hidden");
      }
    });
    document.getElementById("search-results").addEventListener("click", function (e) {
      const item = e.target.closest("[data-search-hit]");
      if (!item) return;
      const hit = lastSearchHits[Number(item.getAttribute("data-search-hit"))];
      if (!hit) return;
      document.getElementById("search-results").classList.add("is-hidden");
      searchInput.value = "";
      gotoView(hit.action.view, hit.action);
    });

    // Délégation dans #app-view
    const app = document.getElementById("app-view");

    app.addEventListener("click", function (e) {
      const t = e.target;

      // Copier du code
      const copyBtn = t.closest("[data-copy-id]");
      if (copyBtn) {
        const id = copyBtn.getAttribute("data-copy-id");
        if (S._copyRegistry && S._copyRegistry[id] !== undefined) {
          S.copyCode(S._copyRegistry[id]);
        }
        return;
      }

      // Navigation interne
      const gotoBtn = t.closest("[data-goto]");
      if (gotoBtn) {
        const v = gotoBtn.getAttribute("data-goto");
        const ch = gotoBtn.getAttribute("data-chapter");
        gotoView(v, ch !== null ? { chapter: Number(ch) } : undefined);
        return;
      }

      const openCh = t.closest("[data-open-chapter]");
      if (openCh) {
        gotoView("courses", { chapter: Number(openCh.getAttribute("data-open-chapter")) });
        return;
      }

      const selCh = t.closest("[data-select-chapter]");
      if (selCh) {
        ui.chapterId = Number(selCh.getAttribute("data-select-chapter"));
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      // Bascule Cours détaillé / Vue Express
      const modeBtn = t.closest("[data-course-mode]");
      if (modeBtn) {
        const nextMode = modeBtn.getAttribute("data-course-mode") === "express" ? "express" : "detailed";
        S.store.update(function (st) { st.courseMode = nextMode; });
        renderCurrentView();
        return;
      }

      // Bonus chapitres : saut rapide + exercices d'entraînement
      const jumpBtn = t.closest("[data-jump-anchor]");
      if (jumpBtn) {
        const target = document.getElementById(jumpBtn.getAttribute("data-jump-anchor"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const chHint = t.closest("[data-toggle-chex-hint]");
      if (chHint) {
        const id = chHint.getAttribute("data-toggle-chex-hint");
        ui.chExHintOpen[id] = !ui.chExHintOpen[id];
        renderCurrentView();
        return;
      }
      const chDraft = t.closest("[data-toggle-chex-draft]");
      if (chDraft) {
        const id = chDraft.getAttribute("data-toggle-chex-draft");
        ui.chExDraftOpen[id] = !ui.chExDraftOpen[id];
        renderCurrentView();
        return;
      }
      const chSol = t.closest("[data-toggle-chex-sol]");
      if (chSol) {
        const id = chSol.getAttribute("data-toggle-chex-sol");
        ui.chExSolOpen[id] = !ui.chExSolOpen[id];
        renderCurrentView();
        return;
      }
      const chDone = t.closest("[data-toggle-chex-done]");
      if (chDone) {
        const id = chDone.getAttribute("data-toggle-chex-done");
        S.store.update(function (st) {
          if (!st.chapterExDone) st.chapterExDone = {};
          if (st.chapterExDone[id]) delete st.chapterExDone[id];
          else st.chapterExDone[id] = true;
        });
        renderCurrentView();
        return;
      }

      // Changement de statut (chapitre / annale)
      const statusBtn = t.closest("[data-status-kind]");
      if (statusBtn) {
        const kind = statusBtn.getAttribute("data-status-kind");
        const id = statusBtn.getAttribute("data-status-id");
        const val = statusBtn.getAttribute("data-status");
        S.store.update(function (st) {
          if (kind === "chapter") st.chapterStatus[id] = val;
          else if (kind === "annale") st.annaleStatus[id] = val;
        });
        renderCurrentView();
        return;
      }

      // Linter
      const lMode = t.closest("[data-linter-mode]");
      if (lMode) {
        ui.linterMode = lMode.getAttribute("data-linter-mode");
        renderCurrentView();
        return;
      }
      const lPreset = t.closest("[data-linter-preset]");
      if (lPreset) {
        const key = lPreset.getAttribute("data-linter-preset");
        ui.linterCode = key === "empty" ? "" : LINTER_PRESETS[key];
        renderCurrentView();
        return;
      }

      // Binaire
      const bMode = t.closest("[data-binary-mode]");
      if (bMode) {
        ui.binaryMode = bMode.getAttribute("data-binary-mode");
        ui.binaryQuestion = generateBinaryQuestion(ui.binaryMode);
        ui.binaryFeedback = null;
        renderCurrentView();
        return;
      }
      if (t.closest("#binary-next")) {
        ui.binaryQuestion = generateBinaryQuestion(ui.binaryMode);
        ui.binaryFeedback = null;
        renderCurrentView();
        return;
      }
      if (t.closest("#binary-show-steps")) {
        ui.binaryFeedback = { ok: false, userRaw: "(méthode consultée)" };
        renderCurrentView();
        return;
      }
      const bitBtn = t.closest("[data-toggle-bit]");
      if (bitBtn) {
        const idx = Number(bitBtn.getAttribute("data-toggle-bit"));
        ui.binaryScratchBits[idx] = ui.binaryScratchBits[idx] === 1 ? 0 : 1;
        renderCurrentView();
        return;
      }
      if (t.closest("#binary-reset-bits")) {
        ui.binaryScratchBits = [0, 0, 0, 0, 0, 0, 0, 0];
        renderCurrentView();
        return;
      }

      // Quiz
      const qCat = t.closest("[data-quiz-cat]");
      if (qCat) {
        ui.quizCategory = qCat.getAttribute("data-quiz-cat");
        renderCurrentView();
        return;
      }
      const qOpt = t.closest("[data-quiz-id]");
      if (qOpt) {
        const qid = qOpt.getAttribute("data-quiz-id");
        const qidx = Number(qOpt.getAttribute("data-quiz-idx"));
        S.store.update(function (st) { st.quizAnswers[qid] = qidx; });
        renderCurrentView();
        return;
      }
      if (t.closest("#quiz-reset")) {
        S.store.update(function (st) { st.quizAnswers = {}; });
        S.showToast("Scores du quiz réinitialisés.");
        renderCurrentView();
        return;
      }

      // Annales
      const selAnn = t.closest("[data-select-annale]");
      if (selAnn) {
        ui.annaleActiveId = selAnn.getAttribute("data-select-annale");
        renderCurrentView();
        return;
      }
      if (t.closest("#annale-next-hint")) {
        const id = ui.annaleActiveId;
        ui.annaleHintsShown[id] = (ui.annaleHintsShown[id] || 0) + 1;
        renderCurrentView();
        return;
      }
      if (t.closest("#annale-toggle-sol")) {
        const id = ui.annaleActiveId;
        ui.annaleSolShown[id] = !ui.annaleSolShown[id];
        renderCurrentView();
        return;
      }

      // Flashcards
      const fcFilter = t.closest("[data-fc-filter]");
      if (fcFilter) {
        ui.flashcardFilter = fcFilter.getAttribute("data-fc-filter");
        renderCurrentView();
        return;
      }
      const fcToggle = t.closest("[data-fc-toggle]");
      if (fcToggle) {
        const id = fcToggle.getAttribute("data-fc-toggle");
        ui.flashcardOpen[id] = !ui.flashcardOpen[id];
        renderCurrentView();
        return;
      }
      const fcKnown = t.closest("[data-fc-known]");
      if (fcKnown) {
        const id = fcKnown.getAttribute("data-fc-known");
        S.store.update(function (st) {
          if (st.flashcardKnown[id]) delete st.flashcardKnown[id];
          else st.flashcardKnown[id] = true;
        });
        renderCurrentView();
        return;
      }
      if (t.closest("#fc-reveal-all")) {
        S.FLASHCARDS_15.forEach(function (fc) { ui.flashcardOpen[fc.id] = true; });
        renderCurrentView();
        return;
      }
      if (t.closest("#fc-hide-all")) {
        ui.flashcardOpen = {};
        renderCurrentView();
        return;
      }

      // Examen Blanc
      const selMock = t.closest("[data-select-mock]");
      if (selMock) {
        const eid = selMock.getAttribute("data-select-mock");
        S.store.update(function (st) {
          st.mockExam.activeExamId = eid;
          st.mockExam.submitted = false;
        });
        renderCurrentView();
        return;
      }
      if (t.closest("#exam-start-pause")) {
        S.store.update(function (st) {
          st.mockExam.running = !st.mockExam.running;
        });
        if (S.store.get().mockExam.running) startTimerLoop();
        renderCurrentView();
        return;
      }
      if (t.closest("#exam-reset")) {
        S.store.update(function (st) {
          st.mockExam.running = false;
          st.mockExam.remainingSec = 7200;
          st.mockExam.submitted = false;
        });
        renderCurrentView();
        return;
      }
      if (t.closest("#exam-submit")) {
        S.store.update(function (st) {
          st.mockExam.running = false;
          st.mockExam.submitted = true;
        });
        S.showToast("Copie rendue ! Les corrigés sont ouverts pour ton auto-notation.");
        renderCurrentView();
        return;
      }
      const mSol = t.closest("[data-mock-sol]");
      if (mSol) {
        const key = mSol.getAttribute("data-mock-sol");
        ui.mockSolOpen[key] = !ui.mockSolOpen[key];
        renderCurrentView();
        return;
      }
    });

    // Soumission formulaire Binaire
    app.addEventListener("submit", function (e) {
      if (e.target.id !== "binary-form") return;
      e.preventDefault();
      const input = document.getElementById("binary-answer");
      if (!input) return;
      const userRaw = input.value.trim();
      if (!userRaw) return;
      const normUser = userRaw.replace(/\s+/g, "").replace(/^0b/i, "");
      const q = ui.binaryQuestion;
      const isBin = q.type === "pos-to-bin" || q.type === "neg-to-c2";
      const ok = isBin
        ? normUser.replace(/^0+/, "") === q.expected.replace(/^0+/, "") && (q.type !== "neg-to-c2" || normUser.length === 8)
        : Number(normUser) === Number(q.expected);

      S.store.update(function (st) {
        st.binaryStats.total++;
        if (ok) {
          st.binaryStats.correct++;
          st.binaryStats.streak++;
          if (st.binaryStats.streak > st.binaryStats.bestStreak) {
            st.binaryStats.bestStreak = st.binaryStats.streak;
          }
        } else {
          st.binaryStats.streak = 0;
        }
      });

      ui.binaryFeedback = { ok: ok, userRaw: userRaw };
      renderCurrentView();
    });

    // Saisie en direct dans éditeurs (Linter, Annales, Examen Blanc) + auto-notes
    app.addEventListener("input", function (e) {
      const t = e.target;

      if (t.id === "linter-textarea") {
        ui.linterCode = t.value;
        const diags = S.lintBaldellon(ui.linterCode, ui.linterMode);
        const errCount = diags.filter(function (d) { return d.severity === "error"; }).length;
        const warnCount = diags.filter(function (d) { return d.severity === "warning"; }).length;
        const diagBox = document.getElementById("linter-diags");
        const badges = document.getElementById("linter-summary-badges");
        if (diagBox) diagBox.innerHTML = renderDiagnostics(diags, ui.linterMode);
        if (badges) {
          badges.innerHTML =
            '<span class="badge ' + (errCount ? "badge-err" : "badge-ok") + '">' + errCount + " erreur(s)</span>" +
            '<span class="badge ' + (warnCount ? "badge-warn" : "") + '">' + warnCount + " alerte(s)</span>";
        }
        return;
      }

      if (t.id === "annale-draft") {
        const id = t.getAttribute("data-annale-id");
        const ex = S.ANNALES_EXERCISES.find(function (x) { return x.id === id; });
        S.store.update(function (st) { st.annaleDrafts[id] = t.value; });
        if (ex) {
          const box = document.getElementById("annale-draft-diags");
          if (box) box.innerHTML = renderDiagnostics(S.lintBaldellon(t.value, ex.lintMode), ex.lintMode);
        }
        return;
      }

      if (t.hasAttribute("data-chex-draft")) {
        const id = t.getAttribute("data-chex-draft");
        const mode = t.getAttribute("data-chex-mode") || "terminal";
        S.store.update(function (st) {
          if (!st.chapterExDrafts) st.chapterExDrafts = {};
          st.chapterExDrafts[id] = t.value;
        });
        const box = document.getElementById("chex-diags-" + id);
        if (box) box.innerHTML = renderDiagnostics(S.lintBaldellon(t.value, mode), mode);
        return;
      }

      if (t.classList.contains("mock-draft")) {
        const eid = t.getAttribute("data-exam-id");
        const xid = t.getAttribute("data-ex-id");
        const exam = S.MOCK_EXAMS.find(function (x) { return x.id === eid; });
        S.store.update(function (st) {
          if (!st.mockExam.drafts[eid]) st.mockExam.drafts[eid] = {};
          st.mockExam.drafts[eid][xid] = t.value;
        });
        const box = document.getElementById("mock-diags-" + xid);
        if (box && exam) {
          box.innerHTML = t.value.trim() ? renderDiagnostics(S.lintBaldellon(t.value, exam.lintMode), exam.lintMode) : "";
        }
        return;
      }

      if (t.classList.contains("exam-grade-input")) {
        const eid = t.getAttribute("data-grade-exam");
        const xid = t.getAttribute("data-grade-ex");
        const exam = S.MOCK_EXAMS.find(function (x) { return x.id === eid; });
        const rawNum = parseFloat(t.value);
        S.store.update(function (st) {
          if (!st.mockExam.grades[eid]) st.mockExam.grades[eid] = {};
          if (isNaN(rawNum)) delete st.mockExam.grades[eid][xid];
          else st.mockExam.grades[eid][xid] = rawNum;
        });
        if (exam) {
          let total = 0;
          const grades = S.store.get().mockExam.grades[eid] || {};
          exam.exercises.forEach(function (ex) {
            const g = Number(grades[ex.id]);
            if (!isNaN(g) && grades[ex.id] !== undefined) total += Math.max(0, Math.min(ex.points, g));
          });
          const pill = document.getElementById("exam-total-score");
          if (pill) pill.textContent = total.toFixed(1) + " / 20";
        }
      }
    });

    // Filtres <select> des annales & checklist examen blanc
    app.addEventListener("change", function (e) {
      const t = e.target;
      if (t.id === "ann-filter-theme") { ui.annaleFilterTheme = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-session") { ui.annaleFilterSession = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-diff") { ui.annaleFilterDiff = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-status") { ui.annaleFilterStatus = t.value; renderCurrentView(); }
      else if (t.hasAttribute("data-mock-check")) {
        const idx = t.getAttribute("data-mock-check");
        S.store.update(function (st) {
          if (t.checked) st.mockExam.checks[idx] = true;
          else delete st.mockExam.checks[idx];
        });
      }
    });
  }

  /* ---------- Initialisation ---------- */
  function init() {
    applyTheme(S.store.get().theme);
    bindEvents();
    if (S.store.get().mockExam.running) {
      startTimerLoop();
    }
    renderCurrentView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
