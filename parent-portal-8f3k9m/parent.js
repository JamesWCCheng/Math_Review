(function () {
  const { TOPICS, badgeClassForGrade, renderMathIn, renderDiagramSVG, esc } = window.MathReview;
  const data = window.SOLUTIONS_DATA || { cumulative: [], grade8a: [] };

  const params = new URLSearchParams(window.location.search);
  let activeTrack = params.get("track") === "grade8a" ? "grade8a" : "cumulative";
  let activeSetNum = parseInt(params.get("set") || "1", 10);
  let keyOnlyMode = false;
  let langMode = "bilingual"; // "bilingual" | "zh" | "en"

  const trackCumBtn = document.getElementById("pTrackCumBtn");
  const track8ABtn = document.getElementById("pTrack8ABtn");
  const setPillsEl = document.getElementById("pSetPills");
  const toggleModeBtn = document.getElementById("toggleKeyModeBtn");
  const printBtn = document.getElementById("pPrintBtn");
  const summaryEl = document.getElementById("pSetSummary");
  const keyTableWrap = document.getElementById("pKeyTableWrap");
  const solutionsWrap = document.getElementById("pSolutionsWrap");
  const langBtns = document.querySelectorAll(".tab-btn[data-lang]");

  function syncUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("track", activeTrack);
    url.searchParams.set("set", String(activeSetNum));
    window.history.replaceState({}, "", url);
  }

  function getActiveSet() {
    const list = data[activeTrack] || [];
    let found = list.find((s) => s.setNumber === activeSetNum);
    if (!found && list.length > 0) {
      found = list[0];
      activeSetNum = found.setNumber;
    }
    return found;
  }

  function renderPills() {
    const list = data[activeTrack] || [];
    setPillsEl.innerHTML = list.map((s) => `
      <button type="button" class="set-pill ${s.setNumber === activeSetNum ? "active" : ""}" data-set="${s.setNumber}">
        Set ${s.setNumber}
      </button>
    `).join("");

    setPillsEl.querySelectorAll(".set-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSetNum = parseInt(btn.dataset.set, 10);
        syncUrl();
        renderAll();
      });
    });
  }

  function formatAnswerDisplay(q) {
    const ansText = (langMode === "zh" && q.answerTextZh) ? q.answerTextZh : q.answerText;
    if (q.type === "mc") {
      return `(${esc(q.answerLetter)}) ${ansText}`;
    }
    if (langMode === "bilingual" && q.answerTextZh && q.answerTextZh !== q.answerText) {
      return `${q.answerText} <span style="font-weight:500;opacity:0.9;">/ ${q.answerTextZh}</span>`;
    }
    return ansText;
  }

  function renderPromptBlock(q) {
    if (langMode === "zh") {
      return `<div class="q-prompt">${q.promptZh || q.prompt}</div>`;
    }
    if (langMode === "en") {
      return `<div class="q-prompt">${q.prompt}</div>`;
    }
    return `
      <div class="q-prompt">${q.prompt}</div>
      ${q.promptZh ? `<div class="zh-prompt-box"><span class="zh-label">中文題目</span><div>${q.promptZh}</div></div>` : ""}
    `;
  }

  function renderSolutionBlock(q) {
    const showEn = langMode === "en" || langMode === "bilingual";
    const showZh = langMode === "zh" || langMode === "bilingual";

    const enSol = showEn ? `<div class="solution-steps">${q.solution}</div>` : "";
    const zhSol = showZh && q.solutionZh
      ? `<div class="solution-steps ${showEn ? "zh-solution-box" : ""}"><span class="zh-label">中文詳解</span>${q.solutionZh}</div>`
      : "";

    let trapHtml = "";
    if (showEn && showZh && q.trap && q.trapZh) {
      trapHtml = `
        <div class="trap-box" style="margin-top:10px;">
          <div><strong>Common Trap / Teaching Note:</strong> ${q.trap}</div>
          <div style="margin-top:4px;padding-top:4px;border-top:1px solid #fde68a;"><strong>常見陷阱與教學提醒：</strong> ${q.trapZh}</div>
        </div>
      `;
    } else if (showZh && q.trapZh) {
      trapHtml = `<div class="trap-box" style="margin-top:10px;"><strong>常見陷阱與教學提醒：</strong> ${q.trapZh}</div>`;
    } else if (q.trap) {
      trapHtml = `<div class="trap-box" style="margin-top:10px;"><strong>Common Trap / Teaching Note:</strong> ${q.trap}</div>`;
    }

    return `${enSol}${zhSol}${trapHtml}`;
  }

  function renderContent() {
    trackCumBtn.classList.toggle("active", activeTrack === "cumulative");
    track8ABtn.classList.toggle("active", activeTrack === "grade8a");
    toggleModeBtn.textContent = keyOnlyMode ? "Show Detailed Solutions" : "Quick Answer Key Only";

    const setObj = getActiveSet();
    if (!setObj) return;

    const trackLabel = activeTrack === "cumulative"
      ? "Track 1 · Cumulative Review (7th + 8A)"
      : "Track 2 · Grade 8A Mastery (8上)";

    summaryEl.innerHTML = `
      <div class="badge-row" style="margin-bottom:6px;">
        <span class="badge badge-neutral">${esc(trackLabel)}</span>
        <span class="badge badge-success">Parent Answer Key &amp; Bilingual Walkthrough</span>
      </div>
      <h2 style="margin:0;">Set ${setObj.setNumber}: ${esc(setObj.subtitle)}</h2>
      <p class="card-muted" style="margin-top:4px;">${esc(setObj.focusNote || "")}</p>
    `;

    keyTableWrap.innerHTML = `
      <h3 style="margin:0 0 10px;">Quick Grading Answer Key · Set ${setObj.setNumber}</h3>
      <div style="overflow-x:auto;">
        <table class="answer-key-table">
          <thead>
            <tr>
              <th style="width:70px;">Q#</th>
              <th style="width:120px;">Format</th>
              <th>Curriculum Unit</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            ${setObj.questions.map((q) => {
              const t = TOPICS[q.topic] || { grade: "8A", gradeLabel: "8上", en: q.topic, zh: "" };
              return `
                <tr>
                  <td><strong>Q${q.number}</strong>${q.difficulty === "challenge" ? ' <span class="badge badge-challenge">★</span>' : ""}</td>
                  <td>${q.type === "mc" ? "Multiple Choice" : "Calculation"}</td>
                  <td><span class="badge ${badgeClassForGrade(t.grade)}">${esc(t.gradeLabel)}</span> ${esc(t.en)} <span style="color:var(--ink-subtle);font-size:0.82rem;">(${esc(t.zh)})</span></td>
                  <td><strong>${formatAnswerDisplay(q)}</strong></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    if (keyOnlyMode) {
      solutionsWrap.innerHTML = "";
      renderMathIn(keyTableWrap);
      return;
    }

    const letters = ["A", "B", "C", "D"];
    solutionsWrap.innerHTML = `
      <h3 style="margin:10px 0 14px;">Step-by-Step Solutions &amp; Teaching Notes (步驟詳解)</h3>
      ${setObj.questions.map((q) => {
        const t = TOPICS[q.topic] || { grade: "8A", gradeLabel: "8上", en: q.topic, zh: "" };
        const diagramHtml = q.diagram ? `<div class="diagram-wrap">${renderDiagramSVG(q.diagram)}</div>` : "";
        const optsHtml = q.type === "mc" && q.options ? `
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 4px;font-size:0.9rem;color:var(--ink-muted);">
            ${q.options.map((opt, idx) => {
              const isCorrect = letters[idx] === q.answerLetter;
              return `<span style="padding:4px 10px;border-radius:6px;border:1px solid ${isCorrect ? "var(--accent)" : "var(--border)"};background:${isCorrect ? "var(--accent-soft)" : "var(--surface-alt)"};font-weight:${isCorrect ? "700" : "500"};">(${letters[idx]}) ${opt}</span>`;
            }).join("")}
          </div>
        ` : "";

        return `
          <article class="question-card ${q.difficulty === "challenge" ? "is-challenge" : ""}">
            <div class="q-header">
              <span class="q-number">Question ${q.number} (${q.type === "mc" ? "Multiple Choice" : "Calculation"})</span>
              <div class="badge-row">
                <span class="badge ${badgeClassForGrade(t.grade)}">${esc(t.gradeLabel)} · ${esc(t.en)}</span>
                ${q.difficulty === "challenge" ? '<span class="badge badge-challenge">Challenge ★</span>' : ""}
              </div>
            </div>
            ${renderPromptBlock(q)}
            ${diagramHtml}
            ${optsHtml}
            <div class="solution-box">
              <div class="solution-answer-banner">Answer: ${formatAnswerDisplay(q)}</div>
              ${renderSolutionBlock(q)}
            </div>
          </article>
        `;
      }).join("")}
    `;

    renderMathIn(document.getElementById("pMain"));
  }

  function renderAll() {
    renderPills();
    renderContent();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      langBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      langMode = btn.dataset.lang;
      renderContent();
    });
  });

  trackCumBtn.addEventListener("click", () => {
    activeTrack = "cumulative";
    activeSetNum = 1;
    syncUrl();
    renderAll();
  });

  track8ABtn.addEventListener("click", () => {
    activeTrack = "grade8a";
    activeSetNum = 1;
    syncUrl();
    renderAll();
  });

  toggleModeBtn.addEventListener("click", () => {
    keyOnlyMode = !keyOnlyMode;
    renderContent();
  });

  printBtn.addEventListener("click", () => window.print());

  renderAll();
})();
