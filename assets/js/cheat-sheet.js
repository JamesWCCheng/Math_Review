(function () {
  const { badgeClassForGrade, renderMathIn, esc } = window.MathReview;
  const grid = document.getElementById("cheatGrid");
  const searchInput = document.getElementById("cheatSearch");
  const tabBtns = document.querySelectorAll(".tab-btn[data-grade]");
  const countEl = document.getElementById("cheatCount");

  let activeGrade = "ALL";
  let query = "";

  function render() {
    const q = query.trim().toLowerCase();
    const items = window.CHEAT_SHEET_DATA.filter((item) => {
      if (activeGrade !== "ALL" && item.grade !== activeGrade) return false;
      if (!q) return true;
      const hay = [
        item.id,
        item.enTitle,
        item.zhTitle,
        item.summary,
        item.terms,
        item.trap,
        item.example,
        ...item.formulas
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = `Showing ${items.length} of ${window.CHEAT_SHEET_DATA.length} core concepts`;

    if (items.length === 0) {
      grid.innerHTML = `<div class="card"><p class="card-muted">No matching concepts found. Try clearing the search box or switching grade filter.</p></div>`;
      return;
    }

    grid.innerHTML = items.map((item) => {
      const badgeCls = badgeClassForGrade(item.grade);
      return `
        <article class="cheat-card" id="topic-${esc(item.id)}">
          <div class="cheat-card-header">
            <div>
              <h2 class="cheat-title-en">${esc(item.enTitle)}</h2>
              <div class="cheat-title-zh">${esc(item.zhTitle)}</div>
            </div>
            <span class="badge ${badgeCls}">${esc(item.gradeLabel)}</span>
          </div>
          <p class="card-muted">${esc(item.summary)}</p>
          <div class="formula-box">
            <strong>Key Formulas & Rules</strong>
            <ul>
              ${item.formulas.map((f) => `<li>${f}</li>`).join("")}
            </ul>
          </div>
          <div style="font-size:0.83rem;color:var(--ink-subtle);margin-top:6px;">
            <strong>SAT ↔ 中文 Key Terms:</strong> ${esc(item.terms)}
          </div>
          <div class="trap-box">
            <strong>SAT Trap / Watch Out:</strong> ${item.trap}
          </div>
          <div class="mini-ex">
            <strong>Quick Check:</strong> ${item.example}
          </div>
        </article>
      `;
    }).join("");

    renderMathIn(grid);
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeGrade = btn.dataset.grade;
      render();
    });
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  document.getElementById("printCheatBtn")?.addEventListener("click", () => window.print());

  render();
})();
