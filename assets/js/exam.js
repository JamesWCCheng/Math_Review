(function () {
  const { TOPICS, badgeClassForGrade, renderMathIn, renderDiagramSVG, esc, loadProgress, saveProgress } = window.MathReview;
  const data = window.QUESTIONS_DATA || { cumulative: [], grade8a: [] };

  const params = new URLSearchParams(window.location.search);
  let activeTrack = params.get("track") === "grade8a" ? "grade8a" : "cumulative";
  let activeSetNum = parseInt(params.get("set") || "1", 10);

  const trackCumBtn = document.getElementById("trackCumBtn");
  const track8ABtn = document.getElementById("track8ABtn");
  const setPillsEl = document.getElementById("setPills");
  const examHeaderEl = document.getElementById("examHeader");
  const examBodyEl = document.getElementById("examBody");
  const markDoneBtn = document.getElementById("markDoneBtn");
  const clearWorkBtn = document.getElementById("clearWorkBtn");
  const printBtn = document.getElementById("printBtn");

  // Timer state
  let timerSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;
  const timerDisplay = document.getElementById("timerDisplay");
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");

  function fmtTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = fmtTime(timerSeconds);
    timerToggleBtn.textContent = timerRunning ? "Pause" : "Start";
  }

  timerToggleBtn.addEventListener("click", () => {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        timerSeconds++;
        timerDisplay.textContent = fmtTime(timerSeconds);
      }, 1000);
    }
    updateTimerUI();
  });

  timerResetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 0;
    updateTimerUI();
  });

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

  function setKey() {
    return `${activeTrack}-${activeSetNum}`;
  }

  function renderNavHighlights() {
    document.getElementById("navCum")?.classList.toggle("active", activeTrack === "cumulative");
    document.getElementById("nav8A")?.classList.toggle("active", activeTrack === "grade8a");
    trackCumBtn.classList.toggle("active", activeTrack === "cumulative");
    track8ABtn.classList.toggle("active", activeTrack === "grade8a");
  }

  function renderPills() {
    const list = data[activeTrack] || [];
    const progress = loadProgress();
    setPillsEl.innerHTML = list.map((s) => {
      const key = `${activeTrack}-${s.setNumber}`;
      const isDone = Boolean(progress[key]?.completed);
      const isAct = s.setNumber === activeSetNum;
      return `<button type="button" class="set-pill ${isAct ? "active" : ""} ${isDone ? "completed" : ""}" data-set="${s.setNumber}">Set ${s.setNumber}${isDone ? " ✓" : ""}</button>`;
    }).join("");

    setPillsEl.querySelectorAll(".set-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSetNum = parseInt(btn.dataset.set, 10);
        syncUrl();
        renderAll();
      });
    });
  }

  function renderExam() {
    const setObj = getActiveSet();
    if (!setObj) {
      examBodyEl.innerHTML = `<div class="card"><p>No questions found for this set.</p></div>`;
      return;
    }

    const progress = loadProgress();
    const key = setKey();
    const saved = progress[key] || { mc: {}, frq: {}, notes: {}, completed: false };

    markDoneBtn.textContent = saved.completed ? "Completed ✓" : "Mark Set Done";
    markDoneBtn.classList.toggle("btn-primary", !saved.completed);

    const trackTitle = activeTrack === "cumulative"
      ? "Track 1 · Cumulative Review (Grade 7 + Grade 8A)"
      : "Track 2 · Grade 8A Comprehensive Mastery";

    const uniqueTopics = [...new Set(setObj.questions.map((q) => q.topic))];

    examHeaderEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <div class="badge-row" style="margin-bottom:8px;">
            <span class="badge badge-neutral">${esc(trackTitle)}</span>
            <span class="badge badge-neutral">5 Multiple Choice + 5 Calculation</span>
          </div>
          <h1 class="section-title" style="margin:0;">Set ${setObj.setNumber}: ${esc(setObj.subtitle)}</h1>
          <p class="card-muted" style="margin-top:4px;">${esc(setObj.focusNote || "Show all steps clearly on paper for the calculation section.")}</p>
        </div>
      </div>
      <div class="badge-row" style="margin-top:12px;">
        ${uniqueTopics.map((tid) => {
          const t = TOPICS[tid];
          if (!t) return "";
          return `<span class="badge ${badgeClassForGrade(t.grade)}">${esc(t.gradeLabel)} · ${esc(t.en)}</span>`;
        }).join("")}
      </div>
    `;

    const mcQuestions = setObj.questions.filter((q) => q.type === "mc");
    const frqQuestions = setObj.questions.filter((q) => q.type === "frq");

    function renderQuestionCard(q) {
      const t = TOPICS[q.topic] || { grade: "8A", gradeLabel: "8上", en: q.topic };
      const diffBadge = q.difficulty === "challenge"
        ? `<span class="badge badge-challenge">Challenge ★</span>`
        : `<span class="badge badge-neutral">Medium</span>`;

      const diagramHtml = q.diagram ? `<div class="diagram-wrap">${renderDiagramSVG(q.diagram)}</div>` : "";

      let inputHtml = "";
      if (q.type === "mc") {
        const chosen = saved.mc?.[q.id] || "";
        const letters = ["A", "B", "C", "D"];
        inputHtml = `
          <div class="mc-options" data-qid="${esc(q.id)}">
            ${q.options.map((opt, idx) => {
              const letter = letters[idx];
              const checked = chosen === letter;
              return `
                <label class="mc-option ${checked ? "selected" : ""}">
                  <input type="radio" name="mc-${esc(q.id)}" value="${letter}" ${checked ? "checked" : ""} />
                  <span class="mc-letter">(${letter})</span>
                  <span>${opt}</span>
                </label>
              `;
            }).join("")}
          </div>
        `;
      } else {
        const val = saved.frq?.[q.id] || "";
        const note = saved.notes?.[q.id] || "";
        inputHtml = `
          <div class="frq-workspace" data-qid="${esc(q.id)}">
            <div class="frq-input-row">
              <label for="frq-ans-${esc(q.id)}" style="font-weight:700;font-size:0.88rem;">Final Answer:</label>
              <input id="frq-ans-${esc(q.id)}" class="frq-final-input" type="text" placeholder="Type your final answer (optional)..." value="${esc(val)}" />
            </div>
            <textarea class="frq-scratchpad" data-note-qid="${esc(q.id)}" placeholder="Scratchpad / key steps (saved locally on your device)...">${esc(note)}</textarea>
          </div>
          <div class="print-workbox">Workspace / Show your solution steps:</div>
        `;
      }

      return `
        <article class="question-card ${q.difficulty === "challenge" ? "is-challenge" : ""}" id="q-${esc(q.id)}">
          <div class="q-header">
            <span class="q-number">Question ${q.number}</span>
            <div class="badge-row">
              <span class="badge ${badgeClassForGrade(t.grade)}">${esc(t.gradeLabel)} · ${esc(t.en)}</span>
              ${diffBadge}
            </div>
          </div>
          <div class="q-prompt">${q.prompt}</div>
          ${diagramHtml}
          ${inputHtml}
        </article>
      `;
    }

    examBodyEl.innerHTML = `
      <div class="exam-section-header">
        <h2>Part I · Multiple Choice (Questions 1–5)</h2>
        <span class="card-muted">Choose the best option for each question.</span>
      </div>
      ${mcQuestions.map(renderQuestionCard).join("")}

      <div class="exam-section-header">
        <h2>Part II · Calculation &amp; Reasoning (Questions 6–10)</h2>
        <span class="card-muted">Write complete algebraic or geometric reasoning.</span>
      </div>
      ${frqQuestions.map(renderQuestionCard).join("")}
    `;

    // Bind MC selection
    examBodyEl.querySelectorAll('.mc-options input[type="radio"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        const wrap = e.target.closest(".mc-options");
        const qid = wrap.dataset.qid;
        wrap.querySelectorAll(".mc-option").forEach((lbl) => lbl.classList.remove("selected"));
        e.target.closest(".mc-option").classList.add("selected");

        const p = loadProgress();
        if (!p[key]) p[key] = { mc: {}, frq: {}, notes: {}, completed: false };
        if (!p[key].mc) p[key].mc = {};
        p[key].mc[qid] = e.target.value;
        saveProgress(p);
      });
    });

    // Bind FRQ inputs
    examBodyEl.querySelectorAll(".frq-final-input").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const qid = e.target.closest(".frq-workspace").dataset.qid;
        const p = loadProgress();
        if (!p[key]) p[key] = { mc: {}, frq: {}, notes: {}, completed: false };
        if (!p[key].frq) p[key].frq = {};
        p[key].frq[qid] = e.target.value;
        saveProgress(p);
      });
    });

    examBodyEl.querySelectorAll(".frq-scratchpad").forEach((ta) => {
      ta.addEventListener("input", (e) => {
        const qid = e.target.dataset.noteQid;
        const p = loadProgress();
        if (!p[key]) p[key] = { mc: {}, frq: {}, notes: {}, completed: false };
        if (!p[key].notes) p[key].notes = {};
        p[key].notes[qid] = e.target.value;
        saveProgress(p);
      });
    });

    renderMathIn(examBodyEl);
  }

  function renderAll() {
    renderNavHighlights();
    renderPills();
    renderExam();
  }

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

  markDoneBtn.addEventListener("click", () => {
    const key = setKey();
    const p = loadProgress();
    if (!p[key]) p[key] = { mc: {}, frq: {}, notes: {}, completed: false };
    p[key].completed = !p[key].completed;
    saveProgress(p);
    renderPills();
    renderExam();
  });

  clearWorkBtn.addEventListener("click", () => {
    const key = setKey();
    const p = loadProgress();
    delete p[key];
    saveProgress(p);
    renderPills();
    renderExam();
  });

  printBtn.addEventListener("click", () => window.print());

  renderAll();
})();
