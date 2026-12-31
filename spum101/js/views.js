/* ==========================================================================
   SPUM101 — Contrôleur UI & 8 vues interactives (100 % hors-ligne + KaTeX)
   Architecture inspirée de SPUF100 & SPUM100, dédiée à Th. Goudon (SPUM101)
   ========================================================================== */
(function () {
  "use strict";
  const S = (window.SPUM101 = window.SPUM101 || {});

  const EXAM_TARGET_ISO = "2027-01-14T15:40:00+01:00";
  const CC_PARTIEL_GRADE = 9.49;

  /* ---------- État UI éphémère ---------- */
  const ui = {
    view: "dashboard",
    chapterId: 7, // Priorité Examen Final (Ch. 6–8) : Réduction par défaut
    redactionText: S.REDACTION_PRESETS[0].text,
    skeletonId: S.PROOF_SKELETONS[7].id, // Diagonalisation par défaut
    rewriteOpen: {},
    drillCategory: "Mixte",
    drillCurrent: null,
    drillChoice: null,
    quizCategory: "Toutes",
    annaleSession: "Toutes",
    annaleTheme: "Tous",
    annaleDiff: "Toutes",
    annaleStatusFilter: "Tous",
    annaleActiveId: S.ANNALES_EXERCISES[0].id,
    annaleHints: {},
    annaleSolOpen: {},
    fcFilter: "all",
    fcOpen: {},
    mockSolOpen: {},
    chExHint: {},
    chExDraftOpen: {},
    chExSol: {}
  };

  let timerInterval = null;
  let countdownInterval = null;
  let searchIndex = null;

  /* ---------- Helpers ---------- */
  function fmt(text) {
    return S.fmtMathText(text);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map(function (v) { return String(v).padStart(2, "0"); }).join(":");
  }

  function computeCountdown() {
    const target = new Date(EXAM_TARGET_ISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return { days: days, hours: hours, mins: mins, passed: diff === 0 };
  }

  function updateCountdownUI() {
    const cd = computeCountdown();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    if (dEl) dEl.textContent = String(cd.days);
    if (hEl) hEl.textContent = String(cd.hours).padStart(2, "0");
    if (mEl) mEl.textContent = String(cd.mins).padStart(2, "0");
  }

  function renderStatusButtons(kind, id, current) {
    const val = current || "non-vu";
    const items = [
      { key: "non-vu", label: "Non vu" },
      { key: "a-revoir", label: "À revoir" },
      { key: "maitrise", label: "Maîtrisé" }
    ];
    return (
      '<div class="status-group" role="group" aria-label="Statut">' +
      items.map(function (it) {
        return (
          '<button type="button" class="status-btn' + (val === it.key ? " is-active" : "") +
          '" data-status-kind="' + kind +
          '" data-status-id="' + S.escapeHtml(String(id)) +
          '" data-status="' + it.key + '">' + it.label + "</button>"
        );
      }).join("") +
      "</div>"
    );
  }

  function corrBadgeClass(status) {
    if (status === "officiel") return "badge-official";
    if (status === "non-officiel") return "badge-unofficial";
    if (status === "colin-audrey") return "badge-audrey";
    return "badge-redige";
  }

  function computeStats() {
    const st = S.store.get();
    let chDone = 0, chReview = 0;
    S.CHAPTERS.forEach(function (ch) {
      const s = st.chapterStatus[String(ch.id)];
      if (s === "maitrise") chDone++;
      else if (s === "a-revoir") chReview++;
    });
    let exTotal = 0, exDone = 0;
    S.CHAPTERS.forEach(function (ch) {
      const extra = S.CHAPTER_EXTRAS[ch.id];
      if (extra && extra.exercises) {
        exTotal += extra.exercises.length;
        extra.exercises.forEach(function (ex) {
          if (st.chapterExDone[ex.id]) exDone++;
        });
      }
    });
    let annDone = 0;
    S.ANNALES_EXERCISES.forEach(function (a) {
      if (st.annaleStatus[a.id] === "maitrise") annDone++;
    });
    let fcKnown = 0;
    S.FLASHCARDS.forEach(function (f) {
      if (st.flashcardKnown[f.id]) fcKnown++;
    });
    let quizAnswered = 0, quizCorrect = 0;
    S.QUIZ_ITEMS.forEach(function (q) {
      if (Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id)) {
        quizAnswered++;
        if (st.quizAnswers[q.id] === q.answer) quizCorrect++;
      }
    });
    const pct = Math.round(
      ((chDone / S.CHAPTERS.length) * 0.35 +
        (exDone / Math.max(1, exTotal)) * 0.15 +
        (annDone / S.ANNALES_EXERCISES.length) * 0.25 +
        (fcKnown / S.FLASHCARDS.length) * 0.15 +
        (quizAnswered / S.QUIZ_ITEMS.length) * 0.10) * 100
    );
    return { chDone, chReview, exTotal, exDone, annDone, fcKnown, quizAnswered, quizCorrect, pct };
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

  function applyTheme() {
    const theme = S.store.get().theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    if (icon) icon.textContent = theme === "light" ? "☾" : "☀";
    if (label) label.textContent = theme === "light" ? "Sombre" : "Clair";
  }

  function updateTimerUI() {
    const me = S.store.get().mockExam;
    const text = formatTime(me.remainingSec);
    const mini = document.getElementById("sidebar-mini-timer");
    const miniText = document.getElementById("sidebar-timer-text");
    if (mini && miniText) {
      miniText.textContent = text;
      mini.classList.toggle("is-hidden", !me.running && me.remainingSec === 7200);
    }
    const big = document.getElementById("mock-timer-display");
    if (big) {
      big.textContent = text;
      big.classList.toggle("is-urgent", me.remainingSec <= 600);
    }
  }

  function syncTimerLoop() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (S.store.get().mockExam.running) {
      timerInterval = setInterval(function () {
        S.store.update(function (st) {
          if (st.mockExam.remainingSec > 0) {
            st.mockExam.remainingSec -= 1;
          } else {
            st.mockExam.running = false;
            S.showToast("Temps écoulé ! Pense à relire la check-list anti-fautes.");
          }
        });
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  }

  function mockSummary() {
    const me = S.store.get().mockExam;
    const exam = S.MOCK_EXAMS.find(function (e) { return e.id === me.activeExamId; }) || S.MOCK_EXAMS[0];
    const grades = me.grades[exam.id] || {};
    let total = 0, count = 0;
    exam.exercises.forEach(function (ex) {
      const v = grades[ex.id];
      if (typeof v === "number" && !isNaN(v)) {
        total += v;
        count++;
      }
    });
    return {
      count: count,
      total: total,
      max: exam.totalPoints || 20,
      text: S.escapeHtml(exam.title) + " — <strong>" + total.toFixed(1) + " / " + (exam.totalPoints || 20) + "</strong> (" + count + "/" + exam.exercises.length + " exercices notés)"
    };
  }

  /* ---------- 1. Tableau de bord ---------- */
  function renderDashboard() {
    const stats = computeStats();
    const st = S.store.get();
    const cd = computeCountdown();
    const targetCT = typeof st.targetGrade === "number" ? st.targetGrade : 14;
    const finalEst = (CC_PARTIEL_GRADE + targetCT) / 2;
    const finalClass = finalEst >= 12 ? "var(--ok-text)" : finalEst >= 10 ? "var(--warn-text)" : "var(--err-text)";
    const mockGrade = mockSummary();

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
          '<span class="badge ' + (isPrio ? "badge-warn" : "") + '">' + S.escapeHtml(ch.priorityLabel) + "</span>" +
          renderStatusButtons("chapter", ch.id, status) +
        "</div>"
      );
    }).join("");

    return (
      '<section class="countdown-banner">' +
        "<div>" +
          '<div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--accent-text)">Examen final SPUM101 (prévisionnel à confirmer)</div>' +
          '<div style="font-size:16px;font-weight:700;margin-top:2px">Jeudi 14 janvier 2027 · 15h40–17h40 (2h, sans notes ni calculatrice)</div>' +
        "</div>" +
        '<div class="countdown-timer" aria-label="Compte à rebours">' +
          '<div class="cd-box"><div class="cd-val" id="cd-days">' + cd.days + '</div><div class="cd-lbl">Jours</div></div>' +
          '<div class="cd-box"><div class="cd-val" id="cd-hours">' + String(cd.hours).padStart(2, "0") + '</div><div class="cd-lbl">Heures</div></div>' +
          '<div class="cd-box"><div class="cd-val" id="cd-mins">' + String(cd.mins).padStart(2, "0") + '</div><div class="cd-lbl">Min</div></div>' +
        "</div>" +
      "</section>" +

      '<section class="hero-banner">' +
        "<div>" +
          "<h1>Atelier de révision SPUM101</h1>" +
          "<p>Tout le programme d'<strong>Introduction à l'algèbre linéaire</strong> (Thierry Goudon · L1 Valrose · G9 Audrey Colin) réuni 100 % hors-ligne : 8 cours complets, 40 méthodes, 48 pièges→réflexes, 40 exercices TD corrigés 20/20, coach rédaction, 20 annales corrigées, 32 questions de cours et 2 examens blancs 2h.</p>" +
          '<div class="hero-meta-pills">' +
            '<span class="badge badge-accent">50 % CC (Partiel : 9,49/20) + 50 % Final</span>' +
            '<span class="badge badge-warn">Convention : χ_A(λ) = det(A − λI)</span>' +
            '<span class="badge">Erratum Cours 8 p. 168 intégré</span>' +
          "</div>" +
          '<div class="hero-actions">' +
            '<button type="button" class="btn btn-primary" data-goto="courses" data-chapter="7">Priorité Final (Ch. 6–8)</button>' +
            '<button type="button" class="btn" data-goto="mock-exam">Lancer un examen blanc 2h</button>' +
            '<button type="button" class="btn btn-ghost" data-goto="redaction">Charte &amp; Coach rédaction</button>' +
          "</div>" +
        "</div>" +
        '<div class="hero-rules-pair">' +
          '<div class="prof-box prof-ok">' +
            '<div class="prof-title">Rédaction 20/20 attendue (Goudon / Bertault)</div>' +
            "<ul>" +
              "<li>Opérations de pivot explicites ($L_i \\leftarrow L_i + \\lambda L_j$) &amp; compatibilité sur second membre</li>" +
              "<li>Justifier non-nullité ($v \\neq 0$, $A \\neq 0$), liberté + génération (ou dim), et théorème du rang</li>" +
              "<li>Vérifier $AP = PD$, $\\mathrm{Tr}(D) = \\mathrm{Tr}(A)$, $AA^{-1} = \\mathbb{I}$, et forme cartésienne $a+ib$</li>" +
            "</ul>" +
          "</div>" +
          '<div class="prof-box prof-err">' +
            '<div class="prof-title">Pièges les plus sanctionnés</div>' +
            "<ul>" +
              "<li>Oublier « $v \\neq 0$ » dans la définition de vecteur propre</li>" +
              "<li>$\\det(A+B) \\neq \\det A + \\det B$, $\\det(\\lambda A) = \\lambda^n \\det A$, $AB \\neq BA$</li>" +
              "<li>Théorème spectral sur matrice symétrique <strong>complexe</strong> (erratum Cours 8 p. 168)</li>" +
            "</ul>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="grade-sim-box">' +
        "<div>" +
          '<div style="font-size:13px;font-weight:700;margin-bottom:4px">Simulateur d\'objectif à l\'examen final (50 % CC + 50 % Final)</div>' +
          '<div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px">Ton partiel vaut <strong>9,49 / 20</strong> (rang 303/610, moyenne promo 9,77). Pour 10/20 de moyenne : viser <strong>10,51</strong> · pour 12/20 : <strong>14,51</strong> · pour 14/20 : <strong>18,51</strong>.</div>' +
          '<label style="font-size:12.5px;display:flex;align-items:center;gap:10px">' +
            '<span>Ma cible au Final : <strong id="sim-target-val">' + targetCT.toFixed(2) + ' / 20</strong></span>' +
            '<input id="sim-target-slider" class="grade-sim-slider" type="range" min="0" max="20" step="0.25" value="' + targetCT + '">' +
          "</label>" +
        "</div>" +
        '<div class="grade-sim-result">' +
          '<div style="font-size:11px;color:var(--text-soft);text-transform:uppercase;letter-spacing:.04em">Moyenne finale estimée</div>' +
          '<div class="grade-sim-final" id="sim-final-val" style="color:' + finalClass + '">' + finalEst.toFixed(2) + " / 20</div>" +
        "</div>" +
      "</div>" +

      '<div class="stats-grid">' +
        '<div class="stat-card">' +
          '<div class="stat-label">Chapitres maîtrisés</div>' +
          '<div class="stat-value">' + stats.chDone + " / " + S.CHAPTERS.length + "</div>" +
          '<div class="stat-sub">' + stats.chReview + " à revoir · " + stats.pct + " % global</div>" +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Exercices TD &amp; Annales</div>' +
          '<div class="stat-value">' + stats.exDone + "/" + stats.exTotal + " · " + stats.annDone + "/" + S.ANNALES_EXERCISES.length + "</div>" +
          '<div class="stat-sub">40 ex. TD + 20 annales corrigées</div>' +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Questions de cours</div>' +
          '<div class="stat-value">' + stats.fcKnown + " / " + S.FLASHCARDS.length + "</div>" +
          '<div class="stat-sub">Définitions &amp; théorèmes exacts</div>' +
        "</div>" +
        '<div class="stat-card">' +
          '<div class="stat-label">Calcul mental · Quiz</div>' +
          '<div class="stat-value">' + st.drillStats.correct + " / " + st.drillStats.total + "</div>" +
          '<div class="stat-sub">Série max : ' + st.drillStats.bestStreak + " · Quiz : " + stats.quizCorrect + "/" + stats.quizAnswered + "</div>" +
        "</div>" +
      "</div>" +

      '<h2 class="section-title">Planning de révision conseillé jusqu\'au 14 janvier 2027</h2>' +
      '<div class="plan-grid">' +
        '<div class="plan-card"><div class="plan-phase">Phase 1 · 20–26 déc.</div><h4>Consolider le socle (Ch. 1–5)</h4><p>Pivot de Gauss, compatibilité $Ax=c$, déterminants 3×3/4×4, inverses 2×2 complexes &amp; applications linéaires ($A = vv^\\top$).</p></div>' +
        '<div class="plan-card"><div class="plan-phase">Phase 2 · 27 déc.–3 janv.</div><h4>Maîtriser le cœur (Ch. 6–8)</h4><p>EV/bases/Grassmann/théorème du rang, diagonalisation (spectrale &amp; non-diag.), $A^n$, $e^{tA}$, Gram-Schmidt et projection orthogonale.</p></div>' +
        '<div class="plan-card"><div class="plan-phase">Phase 3 · 4–10 janv.</div><h4>Annales officielles &amp; rédaction</h4><p>Faire en conditions réelles Final Janv. 2026, Exam 2025 S1 &amp; S2, Type 2024 et Colin Audrey. Passer chaque brouillon au Coach rédaction.</p></div>' +
        '<div class="plan-card"><div class="plan-phase">Phase 4 · 11–13 janv.</div><h4>Examens blancs &amp; réflexes</h4><p>2 examens blancs chronométrés (2h), 32 flashcards de cours par cœur, 24 fautes de copie et 15 min/jour de calcul sans calculatrice.</p></div>' +
      "</div>" +

      '<h2 class="section-title">Feuille de route — Chapitres 1 à 8</h2>' +
      '<div class="roadmap-list">' + rowsHtml + "</div>" +

      (mockGrade.count > 0
        ? '<div class="panel" style="margin-top:16px"><strong>Dernière auto-notation examen blanc :</strong> ' + mockGrade.text + "</div>"
        : "")
    );
  }

  /* ---------- 2. Fiches de cours Ch. 1–8 ---------- */
  function renderCourses() {
    const st = S.store.get();
    const ch = S.CHAPTERS.find(function (c) { return c.id === ui.chapterId; }) || S.CHAPTERS[6];
    const deep = S.CHAPTER_DEEP[ch.id];
    const extra = S.CHAPTER_EXTRAS[ch.id];
    const status = st.chapterStatus[String(ch.id)] || "non-vu";
    const detailed = st.courseMode !== "express";

    function tabBtn(item) {
      const s = st.chapterStatus[String(item.id)] || "non-vu";
      return (
        '<button type="button" class="chapter-tab' + (item.id === ch.id ? " is-active" : "") + '" data-select-chapter="' + item.id + '">' +
          '<span class="chapter-dot ' + (s === "maitrise" ? "is-maitrise" : s === "a-revoir" ? "is-a-revoir" : "") + '"></span>' +
          "<span>Ch. " + item.num + " — " + S.escapeHtml(item.shortTitle) + "</span>" +
        "</button>"
      );
    }

    const prioTabs = S.CHAPTERS.filter(function (c) { return c.priority === "terminal"; }).map(tabBtn).join("");
    const socleTabs = S.CHAPTERS.filter(function (c) { return c.priority === "partiel"; }).map(tabBtn).join("");

    const crucialHtml = ch.crucialPoints
      ? '<ul class="crucial-list">' + ch.crucialPoints.map(function (pt) {
          return '<li class="crucial-item"><strong>★ Crucial :</strong> ' + fmt(pt) + "</li>";
        }).join("") + "</ul>"
      : "";

    const conceptsHtml = ch.concepts.map(function (c) {
      return '<div class="concept-item"><h4>' + fmt(c.title) + "</h4><p>" + fmt(c.body) + "</p></div>";
    }).join("");

    const tableHtml = ch.table
      ? '<div class="table-scroll"><table class="math-table"><thead><tr>' +
          ch.table.headers.map(function (h) { return "<th>" + fmt(h) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
          ch.table.rows.map(function (row) {
            return "<tr>" + row.map(function (cell) { return "<td>" + fmt(cell) + "</td>"; }).join("") + "</tr>";
          }).join("") +
        "</tbody></table></div>"
      : "";

    const deepHtml = (detailed && deep)
      ? '<section class="course-block" id="ch-sec-deep">' +
          "<h3>Cours détaillé (fidèle au polycopié de Th. Goudon)</h3>" +
          "<p>" + fmt(deep.intro) + "</p>" +
          deep.sections.map(function (sec) {
            const pHtml = (sec.paragraphs || []).map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("");
            const bHtml = sec.bullets ? "<ul>" + sec.bullets.map(function (b) { return "<li>" + fmt(b) + "</li>"; }).join("") + "</ul>" : "";
            const cHtml = sec.callout
              ? '<div class="prof-box prof-' + (sec.callout.type || "info") + '" style="margin-top:8px">' +
                  '<div class="prof-title">' + fmt(sec.callout.title) + "</div>" +
                  '<div style="margin-top:4px">' + fmt(sec.callout.body) + "</div>" +
                "</div>"
              : "";
            return '<div class="deep-section"><h4>' + fmt(sec.title) + "</h4>" + pHtml + bHtml + cHtml + "</div>";
          }).join("") +
          (deep.diagram
            ? '<div class="diagram-box">' +
                '<div class="diagram-title">' + fmt(deep.diagram.title) + "</div>" +
                '<div class="diagram-svg-wrap">' + deep.diagram.svg + "</div>" +
                '<div class="diagram-caption">' + fmt(deep.diagram.caption) + "</div>" +
              "</div>"
            : "") +
        "</section>"
      : "";

    const methodsHtml = extra
      ? '<section class="course-block" id="ch-sec-methods">' +
          "<h3>Méthodes pas à pas (" + extra.methods.length + ")</h3>" +
          '<div class="method-grid">' +
          extra.methods.map(function (m, idx) {
            return (
              '<div class="method-card">' +
                '<div class="method-num">' + (idx + 1) + "</div>" +
                "<div><h4>" + fmt(m.title) + "</h4><p>" + fmt(m.body) + "</p></div>" +
              "</div>"
            );
          }).join("") +
          "</div>" +
        "</section>"
      : "";

    const pitfallsHtml = extra
      ? '<section class="course-block" id="ch-sec-pitfalls">' +
          "<h3>Pièges → Réflexes copie (" + extra.pitfallsDetailed.length + ")</h3>" +
          '<div class="pitfall-list">' +
          extra.pitfallsDetailed.map(function (p) {
            return (
              '<div class="pitfall-pair">' +
                '<div class="pitfall-bad"><div class="pitfall-tag">Erreur classique / sanctionnée</div>' + fmt(p.trap) + "</div>" +
                '<div class="pitfall-good"><div class="pitfall-tag">Règle exacte</div>' + fmt(p.fix) +
                (p.reflex ? '<div class="pitfall-reflex"><strong>Réflexe :</strong> ' + fmt(p.reflex) + "</div>" : "") +
                "</div>" +
              "</div>"
            );
          }).join("") +
          "</div>" +
        "</section>"
      : "";

    const exsHtml = extra
      ? '<section class="course-block" id="ch-sec-exercises">' +
          "<h3>Exercices corrigés 20/20 (" + extra.exercises.length + " — niveaux ♡ / ♣ / ♠)</h3>" +
          extra.exercises.map(function (ex) {
            const done = !!st.chapterExDone[ex.id];
            const draft = st.chapterExDrafts[ex.id] || "";
            const badgeCls = ex.difficulty === "Difficile" ? "badge-err" : ex.difficulty === "Moyen" ? "badge-warn" : "badge-ok";
            return (
              '<div class="ex-card">' +
                '<div class="ex-card-head">' +
                  '<div class="ex-card-title">' + (ex.symbol ? ex.symbol + " " : "") + fmt(ex.title) + "</div>" +
                  '<div style="display:flex;gap:6px;align-items:center">' +
                    '<span class="badge ' + badgeCls + '">' + S.escapeHtml(ex.difficulty) + "</span>" +
                    '<button type="button" class="btn btn-xs ' + (done ? "btn-ok" : "btn-ghost") + '" data-toggle-chexdone="' + ex.id + '">' + (done ? "Fait ✓" : "Marquer fait") + "</button>" +
                  "</div>" +
                "</div>" +
                '<div class="ex-statement">' + fmt(ex.statement) + "</div>" +
                '<div class="ex-actions">' +
                  '<button type="button" class="btn btn-xs btn-warn" data-toggle-chexhint="' + ex.id + '">' + (ui.chExHint[ex.id] ? "Masquer l'indice" : "Indice") + "</button>" +
                  '<button type="button" class="btn btn-xs btn-ghost" data-toggle-chexdraft="' + ex.id + '">' + (ui.chExDraftOpen[ex.id] ? "Masquer brouillon" : "Brouillon") + "</button>" +
                  '<button type="button" class="btn btn-xs btn-primary" data-toggle-chexsol="' + ex.id + '">' + (ui.chExSol[ex.id] ? "Masquer corrigé" : "Voir le corrigé 20/20") + "</button>" +
                "</div>" +
                (ui.chExHint[ex.id] ? '<div class="ex-hint"><strong>Indice :</strong> ' + fmt(ex.hint) + "</div>" : "") +
                (ui.chExDraftOpen[ex.id] ? '<textarea class="draft-textarea" data-chexdraft-id="' + ex.id + '" placeholder="Rédige ton brouillon / tes étapes ici (sauvegardé localement)…">' + S.escapeHtml(draft) + "</textarea>" : "") +
                (ui.chExSol[ex.id] ? '<div class="ex-solution">' + fmt(ex.solution) + "</div>" : "") +
              "</div>"
            );
          }).join("") +
        "</section>"
      : "";

    const proofId = "proof-ch-" + ch.id;
    S._copyRegistry = S._copyRegistry || {};
    S._copyRegistry[proofId] = ch.proofSample.text;

    return (
      '<div class="page-header"><h1>Fiches de cours SPUM101</h1><p>Synthèse fidèle au polycopié de Thierry Goudon, aux compléments Moodle, à la géométrie euclidienne et aux TD 1–8.</p></div>' +
      '<div class="chapter-group-label">Priorité Examen Final (Ch. 6–8)</div>' +
      '<div class="chapter-tabs">' + prioTabs + "</div>" +
      '<div class="chapter-group-label">Socle Partiel (indispensable pour le Final)</div>' +
      '<div class="chapter-tabs">' + socleTabs + "</div>" +

      '<div class="chapter-toolbar">' +
        '<div class="chapter-jump">' +
          '<button type="button" class="chapter-jump-pill is-accent" data-scroll-to="ch-sec-synth">Synthèse</button>' +
          (detailed ? '<button type="button" class="chapter-jump-pill" data-scroll-to="ch-sec-deep">Cours détaillé</button>' : "") +
          '<button type="button" class="chapter-jump-pill" data-scroll-to="ch-sec-methods">Méthodes</button>' +
          '<button type="button" class="chapter-jump-pill" data-scroll-to="ch-sec-pitfalls">Pièges</button>' +
          '<button type="button" class="chapter-jump-pill" data-scroll-to="ch-sec-exercises">Exercices</button>' +
        "</div>" +
        '<div style="display:flex;gap:6px">' +
          '<button type="button" class="btn btn-xs ' + (detailed ? "btn-primary" : "btn-ghost") + '" data-course-mode="detailed">Cours détaillé</button>' +
          '<button type="button" class="btn btn-xs ' + (!detailed ? "btn-primary" : "btn-ghost") + '" data-course-mode="express">Vue Express</button>' +
        "</div>" +
      "</div>" +

      '<div class="chapter-header-card">' +
        '<div class="chapter-header-top">' +
          "<div>" +
            '<span class="badge ' + (ch.priority === "terminal" ? "badge-warn" : "badge-accent") + '">' + S.escapeHtml(ch.priorityLabel) + "</span>" +
            "<h2>Chapitre " + ch.num + " — " + S.escapeHtml(ch.title) + "</h2>" +
          "</div>" +
          renderStatusButtons("chapter", ch.id, status) +
        "</div>" +
        "<p>" + fmt(ch.summary) + "</p>" +
        crucialHtml +
        '<div class="chapter-sources"><strong>Sources locales :</strong> ' + ch.sources.map(S.escapeHtml).join(" · ") + "</div>" +
      "</div>" +

      '<section class="course-block" id="ch-sec-synth">' +
        "<h3>Points clés &amp; tableau récapitulatif</h3>" +
        '<div class="concepts-grid">' + conceptsHtml + "</div>" +
        tableHtml +
        '<div class="proof-block">' +
          '<div class="proof-head">' +
            "<span>" + fmt(ch.proofSample.title) + "</span>" +
            '<div style="display:flex;gap:6px;align-items:center">' +
              '<span class="badge badge-ok">' + S.escapeHtml(ch.proofSample.badge) + "</span>" +
              '<button type="button" class="btn btn-xs btn-ghost" data-copy-id="' + proofId + '">Copier</button>' +
            "</div>" +
          "</div>" +
          '<div class="proof-body">' + fmt(ch.proofSample.text) + "</div>" +
        "</div>" +
      "</section>" +
      deepHtml + methodsHtml + pitfallsHtml + exsHtml
    );
  }

  /* ---------- 3. Coach rédaction SPUM101 ---------- */
  function renderRedaction() {
    const diags = S.lintRedaction(ui.redactionText);
    const diagHtml = diags.length === 0
      ? '<div class="diag-item diag-ok">Aucune faute typique SPUM101 détectée ! Vérifie tout de même les calculs numériques (trace, $AP=PD$, équations initiales).</div>'
      : '<div class="diag-list">' + diags.map(function (d) {
          const cls = d.severity === "error" ? "diag-error" : "diag-warning";
          const lbl = d.severity === "error" ? "Sanctionné" : "Vigilance";
          return (
            '<div class="diag-item ' + cls + '">' +
              '<div class="diag-head">' +
                '<span class="badge ' + (d.severity === "error" ? "badge-err" : "badge-warn") + '">L' + d.line + " · " + lbl + "</span>" +
                "<span>" + fmt(d.rule) + "</span>" +
              "</div>" +
              '<div class="diag-fix">' + fmt(d.fix) + "</div>" +
            "</div>"
          );
        }).join("") + "</div>";

    const sk = S.PROOF_SKELETONS.find(function (s) { return s.id === ui.skeletonId; }) || S.PROOF_SKELETONS[0];
    const copyKey = "sk-copy-" + sk.id;
    S._copyRegistry = S._copyRegistry || {};
    S._copyRegistry[copyKey] = sk.body;

    const charterHtml = S.REDACTION_CHARTER.map(function (c) {
      return (
        '<div class="charter-card">' +
          '<div class="charter-head"><span class="charter-num">' + c.num + "</span><h4>" + fmt(c.title) + "</h4></div>" +
          "<p>" + fmt(c.rule) + "</p>" +
          '<div class="charter-ex">' + fmt(c.example) + "</div>" +
        "</div>"
      );
    }).join("");

    const rewritesHtml = S.REDACTION_REWRITES.map(function (rw) {
      const open = !!ui.rewriteOpen[rw.id];
      return (
        '<div class="rewrite-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<h4 style="margin:0;font-size:14.5px">' + fmt(rw.title) + "</h4>" +
            '<button type="button" class="btn btn-xs btn-primary" data-toggle-rewrite="' + rw.id + '">' + (open ? "Masquer la correction" : "Révéler la réécriture 20/20") + "</button>" +
          "</div>" +
          '<div class="rewrite-grid">' +
            '<div class="rewrite-box rewrite-bad">' +
              '<div class="pitfall-tag">Copie mal rédigée (à corriger)</div>' +
              fmt(rw.bad) +
              (open ? '<ul class="rewrite-issues">' + rw.issues.map(function (it) { return "<li>" + fmt(it) + "</li>"; }).join("") + "</ul>" : "") +
            "</div>" +
            (open
              ? '<div class="rewrite-box rewrite-good"><div class="pitfall-tag">Réécriture modèle 20/20</div>' + fmt(rw.good) + "</div>"
              : '<div class="rewrite-box" style="background:var(--surface-2);border:1px dashed var(--border-strong);display:flex;align-items:center;justify-content:center;color:var(--text-soft)">Réfléchis à toutes les fautes avant de révéler la correction.</div>') +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<div class="page-header">' +
        "<h1>Charte &amp; Coach rédaction SPUM101</h1>" +
        "<p>Construit à partir des corrigés officiels de Thierry Goudon (Final Janv. 2026, Partiels 2025 &amp; 2026) et du <em>Petit manuel de bonne rédaction</em> de Christophe Bertault.</p>" +
      "</div>" +
      '<h2 class="section-title" style="margin-top:0">La Charte officielle de rédaction SPUM101 (8 piliers)</h2>' +
      '<div class="charter-grid">' + charterHtml + "</div>" +

      '<div class="two-col-layout">' +
        '<div class="panel">' +
          '<h3 style="margin:0 0 8px">Vérificateur interactif de brouillon</h3>' +
          '<div class="preset-row">' +
            S.REDACTION_PRESETS.map(function (p, i) {
              return '<button type="button" class="btn btn-xs btn-ghost" data-redaction-preset="' + i + '">' + S.escapeHtml(p.label) + "</button>";
            }).join("") +
            '<button type="button" class="btn btn-xs btn-ghost" id="btn-clear-redaction">Effacer</button>' +
          "</div>" +
          '<textarea id="redaction-input" class="redaction-textarea" placeholder="Colle ici ton brouillon (ex. Soit A une matrice 3x3…) ">' + S.escapeHtml(ui.redactionText) + "</textarea>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">' +
            '<span style="font-size:12px;color:var(--text-soft)">' + diags.length + " point(s) relevé(s)</span>" +
            '<button type="button" class="btn btn-sm btn-primary" id="btn-run-redaction">Vérifier la rédaction</button>' +
          "</div>" +
          '<div id="redaction-diagnostics">' + diagHtml + "</div>" +
        "</div>" +

        '<div class="panel">' +
          '<h3 style="margin:0 0 10px">10 Squelettes de preuve 20/20</h3>' +
          '<div class="skeleton-list">' +
            S.PROOF_SKELETONS.map(function (item) {
              return '<button type="button" class="skeleton-btn' + (item.id === sk.id ? " is-active" : "") + '" data-select-skeleton="' + item.id + '">' +
                '<span class="badge" style="margin-right:6px">' + S.escapeHtml(item.chapter) + "</span>" +
                fmt(item.title) +
              "</button>";
            }).join("") +
          "</div>" +
          '<div class="proof-block">' +
            '<div class="proof-head">' +
              "<span>" + fmt(sk.title) + "</span>" +
              '<button type="button" class="btn btn-xs btn-ghost" data-copy-id="' + copyKey + '">Copier</button>' +
            "</div>" +
            '<div class="proof-body">' + fmt(sk.body) + "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +

      '<h2 class="section-title">Exercices « Corrige cette copie mal rédigée » (4 cas)</h2>' +
      rewritesHtml
    );
  }

  /* ---------- 4. Entraîneur Calcul sans calculatrice ---------- */
  function renderDrill() {
    if (!ui.drillCurrent) {
      ui.drillCurrent = S.nextDrill(ui.drillCategory);
      ui.drillChoice = null;
    }
    const q = ui.drillCurrent;
    const ds = S.store.get().drillStats;
    const answered = ui.drillChoice !== null;

    return (
      '<div class="page-header">' +
        "<h1>Entraîneur calcul mental sans calculatrice</h1>" +
        "<p>Déterminants 2×2 et 3×3, polynômes caractéristiques, trace, produits matriciels, rang, complexes et produits scalaires — générés aléatoirement pour réviser en vitesse.</p>" +
      "</div>" +
      '<div class="filter-row">' +
        S.DRILL_CATEGORIES.map(function (cat) {
          return '<button type="button" class="filter-pill' + (ui.drillCategory === cat ? " is-active" : "") + '" data-drill-cat="' + S.escapeHtml(cat) + '">' + S.escapeHtml(cat) + "</button>";
        }).join("") +
      "</div>" +
      '<div class="stats-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:0">' +
        '<div class="stat-card"><div class="stat-label">Score total</div><div class="stat-value">' + ds.correct + " / " + ds.total + "</div></div>" +
        '<div class="stat-card"><div class="stat-label">Série actuelle</div><div class="stat-value">' + ds.streak + "</div></div>" +
        '<div class="stat-card"><div class="stat-label">Meilleure série</div><div class="stat-value">' + ds.bestStreak + "</div></div>" +
      "</div>" +
      '<div class="drill-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span class="badge badge-accent">' + S.escapeHtml(q.category) + "</span>" +
          '<button type="button" class="btn btn-sm btn-ghost" id="btn-next-drill">Question suivante →</button>' +
        "</div>" +
        '<div class="drill-question">' + fmt(q.question) + "</div>" +
        '<div class="drill-options">' +
          q.options.map(function (opt, idx) {
            let cls = "option-btn";
            if (answered) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === ui.drillChoice) cls += " is-wrong";
            }
            return '<button type="button" class="' + cls + '" data-drill-opt="' + idx + '"' + (answered ? " disabled" : "") + ">" + fmt(opt) + "</button>";
          }).join("") +
        "</div>" +
        (answered
          ? '<div class="quiz-explain"><strong>' + (ui.drillChoice === q.answer ? "Exact !" : "Pas tout à fait.") + "</strong> " + fmt(q.explain) + "</div>"
          : "") +
      "</div>"
    );
  }

  /* ---------- 5. Atelier Fautes de copie & V/F (24) ---------- */
  function renderQuiz() {
    const st = S.store.get();
    const cats = ["Toutes", "Rédaction", "Complexes & Matrices", "Systèmes & Déterminants", "Applications & EV", "Réduction", "Géométrie euclidienne"];
    const items = S.QUIZ_ITEMS.filter(function (q) {
      return ui.quizCategory === "Toutes" || q.category === ui.quizCategory;
    });

    const answered = S.QUIZ_ITEMS.filter(function (q) { return Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id); }).length;
    const correct = S.QUIZ_ITEMS.filter(function (q) { return st.quizAnswers[q.id] === q.answer; }).length;

    return (
      '<div class="page-header">' +
        "<h1>Chasser les fautes de copie &amp; Vrai/Faux piégés</h1>" +
        "<p>" + S.QUIZ_ITEMS.length + " erreurs réelles d'examen et affirmations piégées couvrant tous les chapitres de SPUM101. Score : <strong>" + correct + " / " + answered + "</strong>.</p>" +
      "</div>" +
      '<div class="filter-row">' +
        cats.map(function (c) {
          return '<button type="button" class="filter-pill' + (ui.quizCategory === c ? " is-active" : "") + '" data-quiz-cat="' + S.escapeHtml(c) + '">' + S.escapeHtml(c) + "</button>";
        }).join("") +
        '<button type="button" class="btn btn-xs btn-ghost" id="btn-reset-quiz" style="margin-left:auto">Réinitialiser le quiz</button>' +
      "</div>" +
      items.map(function (q) {
        const chosen = Object.prototype.hasOwnProperty.call(st.quizAnswers, q.id) ? st.quizAnswers[q.id] : null;
        return (
          '<article class="quiz-card">' +
            '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
              '<span class="badge badge-accent">' + S.escapeHtml(q.category) + "</span>" +
              '<span class="badge">' + S.escapeHtml(q.source) + "</span>" +
            "</div>" +
            '<h3 style="margin:8px 0 6px;font-size:15.5px">' + fmt(q.question) + "</h3>" +
            '<div class="quiz-copy">' + fmt(q.copy) + "</div>" +
            '<div class="drill-options">' +
              q.options.map(function (opt, idx) {
                let cls = "option-btn";
                if (chosen !== null) {
                  if (idx === q.answer) cls += " is-correct";
                  else if (idx === chosen) cls += " is-wrong";
                }
                return '<button type="button" class="' + cls + '" data-quiz-id="' + q.id + '" data-quiz-opt="' + idx + '">' + fmt(opt) + "</button>";
              }).join("") +
            "</div>" +
            (chosen !== null
              ? '<div class="quiz-explain"><strong>' + (chosen === q.answer ? "Bien vu !" : "Piège manqué.") + "</strong> " + fmt(q.explain) + "</div>"
              : "") +
          "</article>"
        );
      }).join("")
    );
  }

  /* ---------- 6. Annales corrigées (20) ---------- */
  function renderAnnales() {
    const st = S.store.get();
    const sessions = ["Toutes"].concat(Array.from(new Set(S.ANNALES_EXERCISES.map(function (a) { return a.session; }))));
    const themes = ["Tous"].concat(Array.from(new Set(S.ANNALES_EXERCISES.map(function (a) { return a.theme; }))));

    const filtered = S.ANNALES_EXERCISES.filter(function (a) {
      const status = st.annaleStatus[a.id] || "non-vu";
      if (ui.annaleSession !== "Toutes" && a.session !== ui.annaleSession) return false;
      if (ui.annaleTheme !== "Tous" && a.theme !== ui.annaleTheme) return false;
      if (ui.annaleDiff !== "Toutes" && a.difficulty !== ui.annaleDiff) return false;
      if (ui.annaleStatusFilter !== "Tous" && status !== ui.annaleStatusFilter) return false;
      return true;
    });

    const active = filtered.find(function (a) { return a.id === ui.annaleActiveId; }) || filtered[0] || S.ANNALES_EXERCISES[0];
    if (active) ui.annaleActiveId = active.id;

    const hintsShown = ui.annaleHints[active.id] || 0;
    const solOpen = !!ui.annaleSolOpen[active.id];
    const draft = st.annaleDrafts[active.id] || "";

    return (
      '<div class="page-header">' +
        "<h1>Annales corrigées SPUM101 (" + S.ANNALES_EXERCISES.length + " exercices)</h1>" +
        "<p>Final Janv. 2026 (officiel), Exams 2025 S1 &amp; S2, Examen Type 2024, Partiels 2025 &amp; 2026, Colin Audrey et sélection BDE. Le statut officiel / non officiel de chaque corrigé est indiqué explicitement.</p>" +
      "</div>" +
      '<div class="filter-row">' +
        '<select class="select-input" id="ann-filter-session">' + sessions.map(function (s) { return '<option value="' + S.escapeHtml(s) + '"' + (ui.annaleSession === s ? " selected" : "") + ">Session : " + S.escapeHtml(s) + "</option>"; }).join("") + "</select>" +
        '<select class="select-input" id="ann-filter-theme">' + themes.map(function (t) { return '<option value="' + S.escapeHtml(t) + '"' + (ui.annaleTheme === t ? " selected" : "") + ">Thème : " + S.escapeHtml(t) + "</option>"; }).join("") + "</select>" +
        '<select class="select-input" id="ann-filter-diff">' + ["Toutes", "Facile", "Moyen", "Difficile"].map(function (d) { return '<option value="' + d + '"' + (ui.annaleDiff === d ? " selected" : "") + ">Niveau : " + d + "</option>"; }).join("") + "</select>" +
        '<select class="select-input" id="ann-filter-status">' +
          '<option value="Tous"' + (ui.annaleStatusFilter === "Tous" ? " selected" : "") + ">Statut : Tous</option>" +
          '<option value="non-vu"' + (ui.annaleStatusFilter === "non-vu" ? " selected" : "") + ">Non vu</option>" +
          '<option value="a-revoir"' + (ui.annaleStatusFilter === "a-revoir" ? " selected" : "") + ">À revoir</option>" +
          '<option value="maitrise"' + (ui.annaleStatusFilter === "maitrise" ? " selected" : "") + ">Maîtrisé</option>" +
        "</select>" +
      "</div>" +
      '<div class="annales-layout">' +
        '<div class="annales-list">' +
          (filtered.length === 0
            ? '<div class="panel">Aucun exercice ne correspond à ces filtres.</div>'
            : filtered.map(function (a) {
                const status = st.annaleStatus[a.id] || "non-vu";
                const dot = status === "maitrise" ? "is-maitrise" : status === "a-revoir" ? "is-a-revoir" : "";
                return (
                  '<button type="button" class="annale-item' + (a.id === active.id ? " is-active" : "") + '" data-select-annale="' + a.id + '">' +
                    '<div class="annale-item-title"><span class="chapter-dot ' + dot + '" style="display:inline-block;margin-right:6px"></span>' + fmt(a.title) + "</div>" +
                    '<div class="annale-item-meta">' +
                      '<span class="badge">' + S.escapeHtml(a.points) + "</span>" +
                      '<span class="badge ' + corrBadgeClass(a.correctionStatus) + '">' + S.escapeHtml(a.correctionStatus === "officiel" ? "Officiel" : a.correctionStatus === "colin-audrey" ? "Audrey" : a.correctionStatus === "non-officiel" ? "Non off." : "Rédigé") + "</span>" +
                      "<span>Ch. " + a.chapters.join(", ") + "</span>" +
                    "</div>" +
                  "</button>"
                );
              }).join("")) +
        "</div>" +
        '<article class="annale-detail">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
            "<div>" +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
                '<span class="badge badge-accent">' + S.escapeHtml(active.session) + "</span>" +
                '<span class="badge ' + corrBadgeClass(active.correctionStatus) + '">' + S.escapeHtml(active.correctionLabel) + "</span>" +
                '<span class="badge badge-warn">' + S.escapeHtml(active.points) + "</span>" +
                '<span class="badge">' + S.escapeHtml(active.difficulty) + "</span>" +
              "</div>" +
              '<h2 style="margin:0;font-size:19px">' + fmt(active.title) + "</h2>" +
            "</div>" +
            renderStatusButtons("annale", active.id, st.annaleStatus[active.id]) +
          "</div>" +
          '<div class="ex-statement" style="margin:12px 0">' + fmt(active.statement) + "</div>" +
          '<div class="ex-actions">' +
            (active.hints && hintsShown < active.hints.length
              ? '<button type="button" class="btn btn-sm btn-warn" data-show-hint="' + active.id + '">Indice (' + (hintsShown + 1) + "/" + active.hints.length + ")</button>"
              : "") +
            '<button type="button" class="btn btn-sm btn-primary" data-toggle-annsol="' + active.id + '">' + (solOpen ? "Masquer le corrigé" : "Voir la correction 20/20") + "</button>" +
            '<a class="btn btn-sm btn-ghost" href="' + S.escapeHtml(active.pdfUrl) + '" target="_blank" rel="noopener">Ouvrir le PDF source ↗</a>' +
          "</div>" +
          (hintsShown > 0
            ? active.hints.slice(0, hintsShown).map(function (h, i) {
                return '<div class="ex-hint"><strong>Indice ' + (i + 1) + " :</strong> " + fmt(h) + "</div>";
              }).join("")
            : "") +
          '<textarea class="draft-textarea" data-annale-draft="' + active.id + '" placeholder="Brouillon / résolution personnelle (sauvegardé localement)…">' + S.escapeHtml(draft) + "</textarea>" +
          (solOpen ? '<div class="ex-solution">' + fmt(active.solution) + "</div>" : "") +
        "</article>" +
      "</div>"
    );
  }

  /* ---------- 7. 32 Flashcards Questions de cours ---------- */
  function renderFlashcards() {
    const st = S.store.get();
    const list = S.FLASHCARDS.filter(function (f) {
      const known = !!st.flashcardKnown[f.id];
      if (ui.fcFilter === "known") return known;
      if (ui.fcFilter === "todo") return !known;
      return true;
    });
    const knownCount = S.FLASHCARDS.filter(function (f) { return !!st.flashcardKnown[f.id]; }).length;

    return (
      '<div class="page-header">' +
        "<h1>32 Questions de cours &amp; Formules réflexes</h1>" +
        "<p>4 cartes par chapitre (Ch. 1 à Ch. 8) avec les énoncés exacts attendus par Th. Goudon. Connues : <strong>" + knownCount + " / " + S.FLASHCARDS.length + "</strong>.</p>" +
      "</div>" +
      '<div class="filter-row">' +
        '<button type="button" class="filter-pill' + (ui.fcFilter === "all" ? " is-active" : "") + '" data-fc-filter="all">Toutes (' + S.FLASHCARDS.length + ")</button>" +
        '<button type="button" class="filter-pill' + (ui.fcFilter === "todo" ? " is-active" : "") + '" data-fc-filter="todo">À revoir (' + (S.FLASHCARDS.length - knownCount) + ")</button>" +
        '<button type="button" class="filter-pill' + (ui.fcFilter === "known" ? " is-active" : "") + '" data-fc-filter="known">Connues (' + knownCount + ")</button>" +
        '<button type="button" class="btn btn-xs btn-ghost" id="btn-fc-reveal-all" style="margin-left:auto">Tout révéler</button>' +
        '<button type="button" class="btn btn-xs btn-ghost" id="btn-fc-hide-all">Tout masquer</button>' +
      "</div>" +
      '<div class="fc-grid">' +
        list.map(function (f) {
          const open = !!ui.fcOpen[f.id];
          const known = !!st.flashcardKnown[f.id];
          return (
            '<div class="fc-card' + (known ? " is-known" : "") + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center">' +
                '<span class="badge badge-accent">' + S.escapeHtml(f.ch) + "</span>" +
                (known ? '<span class="badge badge-ok">Maîtrisée ✓</span>' : '<span class="badge">À revoir</span>') +
              "</div>" +
              '<div class="fc-question">' + fmt(f.q) + "</div>" +
              (open ? '<div class="fc-answer">' + fmt(f.a) + "</div>" : "") +
              '<div class="fc-foot">' +
                '<button type="button" class="btn btn-xs btn-primary" data-fc-toggle="' + f.id + '">' + (open ? "Masquer" : "Voir la réponse") + "</button>" +
                '<button type="button" class="btn btn-xs ' + (known ? "btn-ok" : "btn-ghost") + '" data-fc-known="' + f.id + '">' + (known ? "Marquer à revoir" : "Je sais ✓") + "</button>" +
              "</div>" +
            "</div>"
          );
        }).join("") +
      "</div>"
    );
  }

  /* ---------- 8. Examens blancs chronométrés 2h ---------- */
  function renderMockExam() {
    const me = S.store.get().mockExam;
    const exam = S.MOCK_EXAMS.find(function (e) { return e.id === me.activeExamId; }) || S.MOCK_EXAMS[0];
    const maxPts = exam.totalPoints || 20;
    const grades = me.grades[exam.id] || {};
    const drafts = me.drafts[exam.id] || {};
    let total = 0;
    exam.exercises.forEach(function (ex) {
      if (typeof grades[ex.id] === "number" && !isNaN(grades[ex.id])) total += grades[ex.id];
    });
    const outOf20 = maxPts !== 20 ? " (≈ " + ((total / maxPts) * 20).toFixed(1) + " / 20)" : "";

    return (
      '<div class="page-header">' +
        "<h1>Examens blancs chronométrés (2h)</h1>" +
        "<p>Conditions réelles de l'examen final SPUM101 : 2 heures, sans notes ni calculatrice ni appareil électronique.</p>" +
      "</div>" +
      '<div class="filter-row">' +
        S.MOCK_EXAMS.map(function (e) {
          return '<button type="button" class="filter-pill' + (e.id === exam.id ? " is-active" : "") + '" data-mock-select="' + e.id + '">' + S.escapeHtml(e.title) + " (/" + (e.totalPoints || 20) + ")</button>";
        }).join("") +
      "</div>" +
      '<div class="timer-bar">' +
        "<div>" +
          '<div style="font-size:12px;color:var(--text-soft);font-weight:700">' + S.escapeHtml(exam.subtitle) + "</div>" +
          '<div class="timer-display' + (me.remainingSec <= 600 ? " is-urgent" : "") + '" id="mock-timer-display">' + formatTime(me.remainingSec) + "</div>" +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
          '<span class="badge badge-ok" style="font-size:13px;padding:5px 11px">Note estimée : ' + total.toFixed(1) + " / " + maxPts + outOf20 + "</span>" +
          '<button type="button" class="btn btn-sm btn-primary" id="btn-timer-toggle">' + (me.running ? "Pause" : "Démarrer") + "</button>" +
          '<button type="button" class="btn btn-sm btn-ghost" id="btn-timer-reset">Réinitialiser 2h</button>' +
        "</div>" +
      "</div>" +
      '<div class="panel" style="margin-bottom:16px">' +
        '<h3 style="margin:0 0 6px;font-size:15px">Check-list anti-fautes SPUM101 avant de rendre sa copie (10 points)</h3>' +
        '<div class="checklist-grid">' +
          S.MOCK_CHECKLIST.map(function (item, idx) {
            const checked = !!me.checks[String(idx)];
            return (
              '<label class="check-row">' +
                '<input type="checkbox" data-mock-check="' + idx + '"' + (checked ? " checked" : "") + ">" +
                "<span>" + fmt(item) + "</span>" +
              "</label>"
            );
          }).join("") +
        "</div>" +
      "</div>" +
      exam.exercises.map(function (ex) {
        const key = exam.id + "_" + ex.id;
        const open = !!ui.mockSolOpen[key];
        const gVal = typeof grades[ex.id] === "number" && !isNaN(grades[ex.id]) ? grades[ex.id] : "";
        return (
          '<article class="ex-card">' +
            '<div class="ex-card-head">' +
              '<div class="ex-card-title">' + S.escapeHtml(ex.title) + "</div>" +
              '<div style="display:flex;gap:8px;align-items:center">' +
                '<span class="badge badge-warn">/' + ex.points + " pts</span>" +
                '<label style="font-size:12px;color:var(--text-muted)">Ma note : ' +
                  '<input type="number" class="grade-input" min="0" max="' + ex.points + '" step="0.25" data-mock-grade="' + ex.id + '" value="' + gVal + '">' +
                "</label>" +
              "</div>" +
            "</div>" +
            '<div class="ex-statement">' + fmt(ex.statement) + "</div>" +
            '<textarea class="draft-textarea" data-mock-draft="' + ex.id + '" placeholder="Rédige ta réponse ou tes étapes clés…">' + S.escapeHtml(drafts[ex.id] || "") + "</textarea>" +
            '<div class="ex-actions">' +
              '<button type="button" class="btn btn-sm btn-primary" data-mock-sol="' + key + '">' + (open ? "Masquer le corrigé" : "Révéler le corrigé 20/20") + "</button>" +
            "</div>" +
            (open ? '<div class="ex-solution">' + fmt(ex.solution) + "</div>" : "") +
          "</article>"
        );
      }).join("")
    );
  }

  /* ---------- Rendu principal ---------- */
  function renderCurrentView() {
    const viewEl = document.getElementById("app-view");
    if (!viewEl) return;

    document.querySelectorAll("#main-nav .nav-item").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === ui.view);
    });

    let html = "";
    switch (ui.view) {
      case "courses": html = renderCourses(); break;
      case "redaction": html = renderRedaction(); break;
      case "drill": html = renderDrill(); break;
      case "quiz": html = renderQuiz(); break;
      case "annales": html = renderAnnales(); break;
      case "flashcards": html = renderFlashcards(); break;
      case "mock-exam": html = renderMockExam(); break;
      default: html = renderDashboard(); break;
    }
    viewEl.innerHTML = html;
    S.renderMath(viewEl);
    updateSidebarProgress();
    updateTimerUI();
    updateCountdownUI();
  }

  /* ---------- Recherche globale (Ctrl+K) ---------- */
  function buildSearchIndex() {
    const idx = [];
    S.CHAPTERS.forEach(function (ch) {
      idx.push({ kind: "Chapitre", title: "Ch. " + ch.num + " — " + ch.title, text: ch.summary, view: "courses", chapterId: ch.id });
      ch.concepts.forEach(function (c) {
        idx.push({ kind: "Notion · Ch. " + ch.num, title: c.title, text: c.body, view: "courses", chapterId: ch.id });
      });
      (ch.crucialPoints || []).forEach(function (pt) {
        idx.push({ kind: "Point crucial · Ch. " + ch.num, title: pt, text: ch.title, view: "courses", chapterId: ch.id });
      });
      const extra = S.CHAPTER_EXTRAS[ch.id];
      if (extra) {
        extra.methods.forEach(function (m) {
          idx.push({ kind: "Méthode · Ch. " + ch.num, title: m.title, text: m.body, view: "courses", chapterId: ch.id });
        });
        extra.pitfallsDetailed.forEach(function (p) {
          idx.push({ kind: "Piège · Ch. " + ch.num, title: p.trap, text: p.fix, view: "courses", chapterId: ch.id });
        });
        extra.exercises.forEach(function (ex) {
          idx.push({ kind: "Exercice · Ch. " + ch.num, title: ex.title, text: ex.statement, view: "courses", chapterId: ch.id });
        });
      }
    });
    S.PROOF_SKELETONS.forEach(function (sk) {
      idx.push({ kind: "Squelette · " + sk.chapter, title: sk.title, text: sk.body, view: "redaction", skeletonId: sk.id });
    });
    S.FLASHCARDS.forEach(function (f) {
      idx.push({ kind: "Question de cours · " + f.ch, title: f.q, text: f.a, view: "flashcards" });
    });
    S.ANNALES_EXERCISES.forEach(function (a) {
      idx.push({ kind: "Annale · " + a.session, title: a.title, text: a.statement, view: "annales", annaleId: a.id });
    });
    S.QUIZ_ITEMS.forEach(function (q) {
      idx.push({ kind: "Faute de copie", title: q.question, text: q.copy + " " + q.explain, view: "quiz" });
    });
    return idx;
  }

  function runSearch(query) {
    const box = document.getElementById("search-results");
    if (!box) return;
    const q = String(query || "").trim().toLowerCase();
    if (!q) {
      box.classList.add("is-hidden");
      box.innerHTML = "";
      return;
    }
    if (!searchIndex) searchIndex = buildSearchIndex();
    const hits = searchIndex.filter(function (it) {
      return (it.title + " " + it.text + " " + it.kind).toLowerCase().includes(q);
    }).slice(0, 14);

    if (hits.length === 0) {
      box.innerHTML = '<div class="search-empty">Aucun résultat pour « ' + S.escapeHtml(query) + " ».</div>";
    } else {
      box.innerHTML = hits.map(function (h, i) {
        const clean = String(h.text).replace(/\*\*/g, "").replace(/`/g, "").replace(/\s+/g, " ").trim();
        let snip = clean.slice(0, 110);
        if ((snip.match(/\$/g) || []).length % 2 === 1) {
          const lastDollar = snip.lastIndexOf("$");
          if (lastDollar > 20) snip = snip.slice(0, lastDollar).trim();
        }
        return (
          '<button type="button" class="search-result-item" data-search-idx="' + i + '">' +
            '<div class="search-result-head"><span>' + fmt(h.title) + '</span><span class="badge">' + S.escapeHtml(h.kind) + "</span></div>" +
            '<div class="search-result-snippet">' + fmt(snip) + "…</div>" +
          "</button>"
        );
      }).join("");
      S._lastSearchHits = hits;
    }
    box.classList.remove("is-hidden");
    S.renderMath(box);
  }

  function closeSidebarMobile() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("mobile-backdrop");
    if (sb) sb.classList.remove("is-open");
    if (bd) bd.classList.remove("is-open");
  }

  /* ---------- Événements ---------- */
  function bindEvents() {
    const nav = document.getElementById("main-nav");
    if (nav) {
      nav.addEventListener("click", function (ev) {
        const btn = ev.target.closest(".nav-item[data-view]");
        if (!btn) return;
        ui.view = btn.getAttribute("data-view");
        closeSidebarMobile();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const menuToggle = document.getElementById("menu-toggle");
    const sbClose = document.getElementById("sidebar-close");
    const backdrop = document.getElementById("mobile-backdrop");
    if (menuToggle) menuToggle.addEventListener("click", function () {
      document.getElementById("sidebar").classList.add("is-open");
      backdrop.classList.add("is-open");
    });
    if (sbClose) sbClose.addEventListener("click", closeSidebarMobile);
    if (backdrop) backdrop.addEventListener("click", closeSidebarMobile);

    document.getElementById("theme-toggle").addEventListener("click", function () {
      S.store.update(function (st) { st.theme = st.theme === "light" ? "dark" : "light"; });
      applyTheme();
    });
    document.getElementById("btn-export-json").addEventListener("click", function () { S.store.exportJson(); });
    const importInput = document.getElementById("import-file-input");
    document.getElementById("btn-import-json").addEventListener("click", function () { importInput.click(); });
    importInput.addEventListener("change", function () {
      if (importInput.files && importInput.files[0]) {
        S.store.importJson(importInput.files[0], function () {
          applyTheme();
          renderCurrentView();
        });
        importInput.value = "";
      }
    });

    const searchInput = document.getElementById("global-search");
    const searchResults = document.getElementById("search-results");
    searchInput.addEventListener("input", function () { runSearch(searchInput.value); });
    searchResults.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-search-idx]");
      if (!btn || !S._lastSearchHits) return;
      const hit = S._lastSearchHits[Number(btn.getAttribute("data-search-idx"))];
      if (!hit) return;
      ui.view = hit.view;
      if (hit.chapterId) ui.chapterId = hit.chapterId;
      if (hit.skeletonId) ui.skeletonId = hit.skeletonId;
      if (hit.annaleId) ui.annaleActiveId = hit.annaleId;
      searchResults.classList.add("is-hidden");
      searchInput.value = "";
      renderCurrentView();
    });
    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        searchInput.focus();
      } else if (ev.key === "Escape") {
        searchResults.classList.add("is-hidden");
      }
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("#search-wrap")) searchResults.classList.add("is-hidden");
    });

    const appView = document.getElementById("app-view");
    appView.addEventListener("click", function (ev) {
      const t = ev.target;

      const gotoBtn = t.closest("[data-goto]");
      if (gotoBtn) {
        ui.view = gotoBtn.getAttribute("data-goto");
        const chAttr = gotoBtn.getAttribute("data-chapter");
        if (chAttr) ui.chapterId = Number(chAttr);
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const openCh = t.closest("[data-open-chapter]");
      if (openCh) {
        ui.chapterId = Number(openCh.getAttribute("data-open-chapter"));
        ui.view = "courses";
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const selCh = t.closest("[data-select-chapter]");
      if (selCh) {
        ui.chapterId = Number(selCh.getAttribute("data-select-chapter"));
        renderCurrentView();
        return;
      }

      const modeBtn = t.closest("[data-course-mode]");
      if (modeBtn) {
        S.store.update(function (st) { st.courseMode = modeBtn.getAttribute("data-course-mode"); });
        renderCurrentView();
        return;
      }

      const scrollBtn = t.closest("[data-scroll-to]");
      if (scrollBtn) {
        const target = document.getElementById(scrollBtn.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const copyBtn = t.closest("[data-copy-id]");
      if (copyBtn && S._copyRegistry) {
        S.copyText(S._copyRegistry[copyBtn.getAttribute("data-copy-id")] || "");
        return;
      }

      const stBtn = t.closest("[data-status-kind]");
      if (stBtn) {
        const kind = stBtn.getAttribute("data-status-kind");
        const id = stBtn.getAttribute("data-status-id");
        const val = stBtn.getAttribute("data-status");
        S.store.update(function (st) {
          if (kind === "chapter") st.chapterStatus[id] = val;
          else if (kind === "annale") st.annaleStatus[id] = val;
        });
        renderCurrentView();
        return;
      }

      // Exercices de chapitre
      const exDone = t.closest("[data-toggle-chexdone]");
      if (exDone) {
        const id = exDone.getAttribute("data-toggle-chexdone");
        S.store.update(function (st) { st.chapterExDone[id] = !st.chapterExDone[id]; });
        renderCurrentView();
        return;
      }
      const exHint = t.closest("[data-toggle-chexhint]");
      if (exHint) {
        const id = exHint.getAttribute("data-toggle-chexhint");
        ui.chExHint[id] = !ui.chExHint[id];
        renderCurrentView();
        return;
      }
      const exDraft = t.closest("[data-toggle-chexdraft]");
      if (exDraft) {
        const id = exDraft.getAttribute("data-toggle-chexdraft");
        ui.chExDraftOpen[id] = !ui.chExDraftOpen[id];
        renderCurrentView();
        return;
      }
      const exSol = t.closest("[data-toggle-chexsol]");
      if (exSol) {
        const id = exSol.getAttribute("data-toggle-chexsol");
        ui.chExSol[id] = !ui.chExSol[id];
        renderCurrentView();
        return;
      }

      // Coach rédaction
      const preBtn = t.closest("[data-redaction-preset]");
      if (preBtn) {
        const p = S.REDACTION_PRESETS[Number(preBtn.getAttribute("data-redaction-preset"))];
        if (p) ui.redactionText = p.text;
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-clear-redaction")) {
        ui.redactionText = "";
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-run-redaction")) {
        const ta = document.getElementById("redaction-input");
        if (ta) ui.redactionText = ta.value;
        renderCurrentView();
        return;
      }
      const skBtn = t.closest("[data-select-skeleton]");
      if (skBtn) {
        ui.skeletonId = skBtn.getAttribute("data-select-skeleton");
        renderCurrentView();
        return;
      }
      const rwBtn = t.closest("[data-toggle-rewrite]");
      if (rwBtn) {
        const id = rwBtn.getAttribute("data-toggle-rewrite");
        ui.rewriteOpen[id] = !ui.rewriteOpen[id];
        renderCurrentView();
        return;
      }

      // Entraîneur calcul sans calculatrice
      const dCat = t.closest("[data-drill-cat]");
      if (dCat) {
        ui.drillCategory = dCat.getAttribute("data-drill-cat");
        ui.drillCurrent = S.nextDrill(ui.drillCategory);
        ui.drillChoice = null;
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-next-drill")) {
        ui.drillCurrent = S.nextDrill(ui.drillCategory);
        ui.drillChoice = null;
        renderCurrentView();
        return;
      }
      const dOpt = t.closest("[data-drill-opt]");
      if (dOpt && ui.drillChoice === null) {
        const idx = Number(dOpt.getAttribute("data-drill-opt"));
        ui.drillChoice = idx;
        S.store.update(function (st) {
          st.drillStats.total += 1;
          if (idx === ui.drillCurrent.answer) {
            st.drillStats.correct += 1;
            st.drillStats.streak += 1;
            if (st.drillStats.streak > st.drillStats.bestStreak) {
              st.drillStats.bestStreak = st.drillStats.streak;
            }
          } else {
            st.drillStats.streak = 0;
          }
        });
        renderCurrentView();
        return;
      }

      // Quiz fautes de copie
      const qCat = t.closest("[data-quiz-cat]");
      if (qCat) {
        ui.quizCategory = qCat.getAttribute("data-quiz-cat");
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-reset-quiz")) {
        S.store.update(function (st) { st.quizAnswers = {}; });
        renderCurrentView();
        return;
      }
      const qOpt = t.closest("[data-quiz-opt]");
      if (qOpt) {
        const qid = qOpt.getAttribute("data-quiz-id");
        const opt = Number(qOpt.getAttribute("data-quiz-opt"));
        S.store.update(function (st) { st.quizAnswers[qid] = opt; });
        renderCurrentView();
        return;
      }

      // Annales
      const annItem = t.closest("[data-select-annale]");
      if (annItem) {
        ui.annaleActiveId = annItem.getAttribute("data-select-annale");
        renderCurrentView();
        return;
      }
      const hintBtn = t.closest("[data-show-hint]");
      if (hintBtn) {
        const id = hintBtn.getAttribute("data-show-hint");
        ui.annaleHints[id] = (ui.annaleHints[id] || 0) + 1;
        renderCurrentView();
        return;
      }
      const annSol = t.closest("[data-toggle-annsol]");
      if (annSol) {
        const id = annSol.getAttribute("data-toggle-annsol");
        ui.annaleSolOpen[id] = !ui.annaleSolOpen[id];
        renderCurrentView();
        return;
      }

      // Flashcards
      const fcFilter = t.closest("[data-fc-filter]");
      if (fcFilter) {
        ui.fcFilter = fcFilter.getAttribute("data-fc-filter");
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-fc-reveal-all")) {
        S.FLASHCARDS.forEach(function (f) { ui.fcOpen[f.id] = true; });
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-fc-hide-all")) {
        ui.fcOpen = {};
        renderCurrentView();
        return;
      }
      const fcToggle = t.closest("[data-fc-toggle]");
      if (fcToggle) {
        const id = fcToggle.getAttribute("data-fc-toggle");
        ui.fcOpen[id] = !ui.fcOpen[id];
        renderCurrentView();
        return;
      }
      const fcKnown = t.closest("[data-fc-known]");
      if (fcKnown) {
        const id = fcKnown.getAttribute("data-fc-known");
        S.store.update(function (st) { st.flashcardKnown[id] = !st.flashcardKnown[id]; });
        renderCurrentView();
        return;
      }

      // Examens blancs
      const mSel = t.closest("[data-mock-select]");
      if (mSel) {
        const id = mSel.getAttribute("data-mock-select");
        S.store.update(function (st) { st.mockExam.activeExamId = id; });
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-timer-toggle")) {
        S.store.update(function (st) { st.mockExam.running = !st.mockExam.running; });
        syncTimerLoop();
        renderCurrentView();
        return;
      }
      if (t.closest("#btn-timer-reset")) {
        S.store.update(function (st) {
          st.mockExam.running = false;
          st.mockExam.remainingSec = 7200;
        });
        syncTimerLoop();
        renderCurrentView();
        return;
      }
      const mSol = t.closest("[data-mock-sol]");
      if (mSol) {
        const k = mSol.getAttribute("data-mock-sol");
        ui.mockSolOpen[k] = !ui.mockSolOpen[k];
        renderCurrentView();
        return;
      }
    });

    appView.addEventListener("input", function (ev) {
      const t = ev.target;
      if (t.id === "sim-target-slider") {
        const v = Number(t.value);
        S.store.update(function (st) { st.targetGrade = v; });
        const f = (CC_PARTIEL_GRADE + v) / 2;
        const tv = document.getElementById("sim-target-val");
        const fv = document.getElementById("sim-final-val");
        if (tv) tv.textContent = v.toFixed(2) + " / 20";
        if (fv) {
          fv.textContent = f.toFixed(2) + " / 20";
          fv.style.color = f >= 12 ? "var(--ok-text)" : f >= 10 ? "var(--warn-text)" : "var(--err-text)";
        }
      } else if (t.id === "redaction-input") {
        ui.redactionText = t.value;
      } else if (t.hasAttribute("data-chexdraft-id")) {
        const id = t.getAttribute("data-chexdraft-id");
        S.store.update(function (st) { st.chapterExDrafts[id] = t.value; });
      } else if (t.hasAttribute("data-annale-draft")) {
        const id = t.getAttribute("data-annale-draft");
        S.store.update(function (st) { st.annaleDrafts[id] = t.value; });
      } else if (t.hasAttribute("data-mock-draft")) {
        const exId = t.getAttribute("data-mock-draft");
        S.store.update(function (st) {
          const eid = st.mockExam.activeExamId;
          st.mockExam.drafts[eid] = st.mockExam.drafts[eid] || {};
          st.mockExam.drafts[eid][exId] = t.value;
        });
      } else if (t.hasAttribute("data-mock-grade")) {
        const exId = t.getAttribute("data-mock-grade");
        const val = t.value === "" ? null : Number(t.value);
        S.store.update(function (st) {
          const eid = st.mockExam.activeExamId;
          st.mockExam.grades[eid] = st.mockExam.grades[eid] || {};
          if (val === null || isNaN(val)) delete st.mockExam.grades[eid][exId];
          else st.mockExam.grades[eid][exId] = val;
        });
      }
    });

    appView.addEventListener("change", function (ev) {
      const t = ev.target;
      if (t.id === "ann-filter-session") { ui.annaleSession = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-theme") { ui.annaleTheme = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-diff") { ui.annaleDiff = t.value; renderCurrentView(); }
      else if (t.id === "ann-filter-status") { ui.annaleStatusFilter = t.value; renderCurrentView(); }
      else if (t.hasAttribute("data-mock-check")) {
        const idx = t.getAttribute("data-mock-check");
        S.store.update(function (st) { st.mockExam.checks[idx] = t.checked; });
      } else if (t.hasAttribute("data-mock-grade")) {
        renderCurrentView();
      }
    });
  }

  /* ---------- Initialisation ---------- */
  function init() {
    applyTheme();
    bindEvents();
    syncTimerLoop();
    if (countdownInterval) clearInterval(countdownInterval);
    countdownInterval = setInterval(updateCountdownUI, 30000);
    renderCurrentView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
