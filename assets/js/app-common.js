window.MathReview = (function () {
  const TOPICS = {
    "7A-1": { grade: "7A", gradeLabel: "7上", en: "Integers & Order of Operations", zh: "負數、數線與整數四則運算" },
    "7A-2": { grade: "7A", gradeLabel: "7上", en: "Exponents & Scientific Notation", zh: "指數記法與科學記號" },
    "7A-3": { grade: "7A", gradeLabel: "7上", en: "Factors, Multiples, GCD & LCM", zh: "因數、倍數與最大公因/最小公倍數" },
    "7A-4": { grade: "7A", gradeLabel: "7上", en: "Fraction Arithmetic", zh: "分數四則運算" },
    "7A-5": { grade: "7A", gradeLabel: "7上", en: "One-Variable Linear Equations", zh: "代數式化簡與一元一次方程式" },
    "7B-1": { grade: "7B", gradeLabel: "7下", en: "Systems of Linear Equations", zh: "二元一次聯立方程式" },
    "7B-2": { grade: "7B", gradeLabel: "7下", en: "Cartesian Plane & Linear Graphs", zh: "直角坐標與二元一次方程式圖形" },
    "7B-3": { grade: "7B", gradeLabel: "7下", en: "Ratios, Proportions & Variation", zh: "比與比例式（正反比）" },
    "7B-4": { grade: "7B", gradeLabel: "7下", en: "Linear Inequalities", zh: "一元一次不等式" },
    "7B-5": { grade: "7B", gradeLabel: "7下", en: "Statistics & Averages (G7)", zh: "統計圖表與平均數/中位數/眾數" },
    "7B-6": { grade: "7B", gradeLabel: "7下", en: "Everyday Geometry & Views", zh: "生活中的幾何（對稱、平面與視圖）" },
    "8A-1": { grade: "8A", gradeLabel: "8上", en: "Special Products & Polynomials", zh: "乘法公式與多項式運算" },
    "8A-2": { grade: "8A", gradeLabel: "8上", en: "Square Roots & Pythagorean Theorem", zh: "平方根、根式運算與畢氏定理" },
    "8A-3": { grade: "8A", gradeLabel: "8上", en: "Factoring Polynomials", zh: "因式分解" },
    "8A-4": { grade: "8A", gradeLabel: "8上", en: "Quadratic Equations", zh: "一元二次方程式" },
    "8A-5": { grade: "8A", gradeLabel: "8上", en: "Statistical Data Processing", zh: "統計資料處理（累積/相對次數）" }
  };

  function badgeClassForGrade(grade) {
    if (grade === "7A") return "badge-7a";
    if (grade === "7B") return "badge-7b";
    return "badge-8a";
  }

  function renderMathIn(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } else {
      setTimeout(() => renderMathIn(el), 120);
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDiagramSVG(spec) {
    if (!spec || !spec.type) return "";
    if (spec.type === "coordinate_grid") return renderCoordGrid(spec);
    if (spec.type === "geometry") return renderGeometry(spec);
    if (spec.type === "number_line") return renderNumberLine(spec);
    if (spec.type === "bar_chart") return renderBarChart(spec);
    if (spec.type === "line_chart") return renderLineChart(spec);
    return "";
  }

  function renderCoordGrid(spec) {
    const w = spec.width || 340;
    const h = spec.height || 300;
    const pad = 34;
    const xMin = spec.xMin ?? -6;
    const xMax = spec.xMax ?? 6;
    const yMin = spec.yMin ?? -6;
    const yMax = spec.yMax ?? 6;
    const plotW = w - 2 * pad;
    const plotH = h - 2 * pad;
    const sx = (x) => pad + ((x - xMin) / (xMax - xMin)) * plotW;
    const sy = (y) => pad + ((yMax - y) / (yMax - yMin)) * plotH;

    let parts = [];
    // Grid lines
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      const px = sx(x).toFixed(1);
      const isAxis = x === 0;
      parts.push(`<line x1="${px}" y1="${pad}" x2="${px}" y2="${h - pad}" stroke="${isAxis ? "#334155" : "#e2e8f0"}" stroke-width="${isAxis ? 1.8 : 1}" />`);
      if (x !== 0 && (spec.xStep ? x % spec.xStep === 0 : true)) {
        parts.push(`<text x="${px}" y="${sy(0) + 14}" font-size="10" text-anchor="middle" fill="#64748b">${x}</text>`);
      }
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      const py = sy(y).toFixed(1);
      const isAxis = y === 0;
      parts.push(`<line x1="${pad}" y1="${py}" x2="${w - pad}" y2="${py}" stroke="${isAxis ? "#334155" : "#e2e8f0"}" stroke-width="${isAxis ? 1.8 : 1}" />`);
      if (y !== 0 && (spec.yStep ? y % spec.yStep === 0 : true)) {
        parts.push(`<text x="${sx(0) - 8}" y="${Number(py) + 3}" font-size="10" text-anchor="end" fill="#64748b">${y}</text>`);
      }
    }
    // Axis labels
    parts.push(`<text x="${w - pad + 10}" y="${sy(0) + 4}" font-size="12" font-weight="700" fill="#0f172a">x</text>`);
    parts.push(`<text x="${sx(0) + 6}" y="${pad - 8}" font-size="12" font-weight="700" fill="#0f172a">y</text>`);
    parts.push(`<text x="${sx(0) - 9}" y="${sy(0) + 13}" font-size="10" fill="#64748b">O</text>`);

    // Polygons (shaded)
    (spec.polygons || []).forEach((poly) => {
      const pts = poly.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      parts.push(`<polygon points="${pts}" fill="${poly.fill || "rgba(37,99,235,0.14)"}" stroke="${poly.stroke || "#2563eb"}" stroke-width="1.5" />`);
    });

    // Lines or segments
    (spec.lines || []).forEach((ln) => {
      const x1 = sx(ln.x1).toFixed(1), y1 = sy(ln.y1).toFixed(1);
      const x2 = sx(ln.x2).toFixed(1), y2 = sy(ln.y2).toFixed(1);
      const dash = ln.dashed ? 'stroke-dasharray="5,4"' : "";
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ln.color || "#2563eb"}" stroke-width="${ln.width || 2.2}" ${dash} />`);
      if (ln.label) {
        const lx = sx(ln.lx ?? (ln.x1 + ln.x2) / 2);
        const ly = sy(ln.ly ?? (ln.y1 + ln.y2) / 2) - 6;
        parts.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="11" font-weight="700" fill="${ln.color || "#1d4ed8"}">${esc(ln.label)}</text>`);
      }
    });

    // Points
    (spec.points || []).forEach((pt) => {
      const px = sx(pt.x).toFixed(1), py = sy(pt.y).toFixed(1);
      parts.push(`<circle cx="${px}" cy="${py}" r="4.2" fill="${pt.color || "#dc2626"}" stroke="#fff" stroke-width="1.2" />`);
      if (pt.label) {
        const dx = pt.dx ?? 7;
        const dy = pt.dy ?? -7;
        parts.push(`<text x="${Number(px) + dx}" y="${Number(py) + dy}" font-size="11" font-weight="700" fill="#0f172a">${esc(pt.label)}</text>`);
      }
    });

    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(spec.alt || "Coordinate plane diagram")}">${parts.join("")}</svg>`;
  }

  function renderGeometry(spec) {
    const w = spec.width || 340;
    const h = spec.height || 220;
    let parts = [];

    (spec.polygons || []).forEach((poly) => {
      const pts = poly.points.map(([x, y]) => `${x},${y}`).join(" ");
      parts.push(`<polygon points="${pts}" fill="${poly.fill || "rgba(37,99,235,0.08)"}" stroke="${poly.stroke || "#0f172a"}" stroke-width="${poly.width || 2}" />`);
    });

    (spec.circles || []).forEach((c) => {
      parts.push(`<circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" fill="${c.fill || "none"}" stroke="${c.stroke || "#0f172a"}" stroke-width="${c.width || 2}" />`);
    });

    (spec.lines || []).forEach((ln) => {
      const dash = ln.dashed ? 'stroke-dasharray="5,4"' : "";
      parts.push(`<line x1="${ln.x1}" y1="${ln.y1}" x2="${ln.x2}" y2="${ln.y2}" stroke="${ln.color || "#0f172a"}" stroke-width="${ln.width || 2}" ${dash} />`);
    });

    (spec.rightAngles || []).forEach((ra) => {
      // ra: {vx, vy, ax, ay, bx, by, size}
      const s = ra.size || 12;
      const da = Math.hypot(ra.ax - ra.vx, ra.ay - ra.vy) || 1;
      const db = Math.hypot(ra.bx - ra.vx, ra.by - ra.vy) || 1;
      const ux = ((ra.ax - ra.vx) / da) * s;
      const uy = ((ra.ay - ra.vy) / da) * s;
      const wx = ((ra.bx - ra.vx) / db) * s;
      const wy = ((ra.by - ra.vy) / db) * s;
      const p1 = `${ra.vx + ux},${ra.vy + uy}`;
      const p2 = `${ra.vx + ux + wx},${ra.vy + uy + wy}`;
      const p3 = `${ra.vx + wx},${ra.vy + wy}`;
      parts.push(`<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="#334155" stroke-width="1.5" />`);
    });

    (spec.points || []).forEach((pt) => {
      parts.push(`<circle cx="${pt.x}" cy="${pt.y}" r="3.5" fill="${pt.color || "#0f172a"}" />`);
    });

    (spec.labels || []).forEach((lb) => {
      parts.push(`<text x="${lb.x}" y="${lb.y}" font-size="${lb.size || 13}" font-weight="${lb.bold === false ? 500 : 700}" text-anchor="${lb.anchor || "middle"}" fill="${lb.color || "#0f172a"}">${esc(lb.text)}</text>`);
    });

    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(spec.alt || "Geometry diagram")}">${parts.join("")}</svg>`;
  }

  function renderNumberLine(spec) {
    const w = spec.width || 420;
    const h = spec.height || 92;
    const pad = 28;
    const min = spec.min ?? -6;
    const max = spec.max ?? 6;
    const sx = (v) => pad + ((v - min) / (max - min)) * (w - 2 * pad);
    const y = 46;

    let parts = [];
    parts.push(`<line x1="${pad - 12}" y1="${y}" x2="${w - pad + 12}" y2="${y}" stroke="#334155" stroke-width="2" />`);
    parts.push(`<polygon points="${pad - 14},${y} ${pad - 6},${y - 4} ${pad - 6},${y + 4}" fill="#334155" />`);
    parts.push(`<polygon points="${w - pad + 14},${y} ${w - pad + 6},${y - 4} ${w - pad + 6},${y + 4}" fill="#334155" />`);

    const step = spec.step || 1;
    for (let v = min; v <= max; v += step) {
      const px = sx(v).toFixed(1);
      parts.push(`<line x1="${px}" y1="${y - 5}" x2="${px}" y2="${y + 5}" stroke="#475569" stroke-width="1.4" />`);
      parts.push(`<text x="${px}" y="${y + 20}" font-size="11" text-anchor="middle" fill="#475569">${v}</text>`);
    }

    (spec.intervals || []).forEach((iv) => {
      const x1 = sx(iv.from).toFixed(1);
      const x2 = sx(iv.to).toFixed(1);
      parts.push(`<line x1="${x1}" y1="${y - 12}" x2="${x2}" y2="${y - 12}" stroke="#2563eb" stroke-width="3.2" />`);
    });

    (spec.markers || []).forEach((m) => {
      const px = sx(m.x).toFixed(1);
      const cy = m.above ? y - 12 : y;
      const fill = m.open ? "#ffffff" : (m.color || "#dc2626");
      parts.push(`<circle cx="${px}" cy="${cy}" r="5" fill="${fill}" stroke="${m.color || "#dc2626"}" stroke-width="2.2" />`);
      if (m.label) {
        parts.push(`<text x="${px}" y="${cy - 12}" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">${esc(m.label)}</text>`);
      }
    });

    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(spec.alt || "Number line diagram")}">${parts.join("")}</svg>`;
  }

  function renderBarChart(spec) {
    const w = spec.width || 400;
    const h = spec.height || 230;
    const left = 48, right = 20, top = 28, bottom = 46;
    const plotW = w - left - right;
    const plotH = h - top - bottom;
    const data = spec.bars || [];
    const maxVal = spec.yMax || Math.max(...data.map((d) => d.value), 10);
    const yStep = spec.yStep || Math.ceil(maxVal / 5);

    let parts = [];
    if (spec.title) {
      parts.push(`<text x="${w / 2}" y="17" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">${esc(spec.title)}</text>`);
    }

    for (let v = 0; v <= maxVal; v += yStep) {
      const py = top + plotH - (v / maxVal) * plotH;
      parts.push(`<line x1="${left}" y1="${py.toFixed(1)}" x2="${w - right}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />`);
      parts.push(`<text x="${left - 8}" y="${(py + 4).toFixed(1)}" font-size="10" text-anchor="end" fill="#64748b">${v}</text>`);
    }

    parts.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${top + plotH}" stroke="#334155" stroke-width="1.6" />`);
    parts.push(`<line x1="${left}" y1="${top + plotH}" x2="${w - right}" y2="${top + plotH}" stroke="#334155" stroke-width="1.6" />`);

    const slotW = plotW / Math.max(data.length, 1);
    const barW = spec.histogram ? slotW - 2 : Math.min(40, slotW * 0.62);
    data.forEach((d, idx) => {
      const bh = (d.value / maxVal) * plotH;
      const bx = left + idx * slotW + (slotW - barW) / 2;
      const by = top + plotH - bh;
      parts.push(`<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" fill="${d.color || "#3b82f6"}" stroke="#1d4ed8" stroke-width="1" rx="${spec.histogram ? 0 : 3}" />`);
      parts.push(`<text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 5).toFixed(1)}" font-size="10" font-weight="700" text-anchor="middle" fill="#0f172a">${d.value}${spec.unit || ""}</text>`);
      parts.push(`<text x="${(bx + barW / 2).toFixed(1)}" y="${top + plotH + 16}" font-size="10" text-anchor="middle" fill="#334155">${esc(d.label)}</text>`);
    });

    if (spec.xLabel) {
      parts.push(`<text x="${left + plotW / 2}" y="${h - 6}" font-size="10.5" font-weight="600" text-anchor="middle" fill="#475569">${esc(spec.xLabel)}</text>`);
    }

    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(spec.alt || "Bar chart")}">${parts.join("")}</svg>`;
  }

  function renderLineChart(spec) {
    const w = spec.width || 400;
    const h = spec.height || 230;
    const left = 48, right = 24, top = 28, bottom = 46;
    const plotW = w - left - right;
    const plotH = h - top - bottom;
    const pts = spec.points || [];
    const maxVal = spec.yMax || 100;
    const yStep = spec.yStep || 20;

    let parts = [];
    if (spec.title) {
      parts.push(`<text x="${w / 2}" y="17" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">${esc(spec.title)}</text>`);
    }

    for (let v = 0; v <= maxVal; v += yStep) {
      const py = top + plotH - (v / maxVal) * plotH;
      parts.push(`<line x1="${left}" y1="${py.toFixed(1)}" x2="${w - right}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />`);
      parts.push(`<text x="${left - 8}" y="${(py + 4).toFixed(1)}" font-size="10" text-anchor="end" fill="#64748b">${v}${spec.unit || ""}</text>`);
    }

    parts.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${top + plotH}" stroke="#334155" stroke-width="1.6" />`);
    parts.push(`<line x1="${left}" y1="${top + plotH}" x2="${w - right}" y2="${top + plotH}" stroke="#334155" stroke-width="1.6" />`);

    const coords = pts.map((p, idx) => {
      const px = left + (pts.length > 1 ? (idx / (pts.length - 1)) * plotW : plotW / 2);
      const py = top + plotH - (p.value / maxVal) * plotH;
      return { px, py, label: p.label, value: p.value };
    });

    if (coords.length > 1) {
      const poly = coords.map((c) => `${c.px.toFixed(1)},${c.py.toFixed(1)}`).join(" ");
      parts.push(`<polyline points="${poly}" fill="none" stroke="#2563eb" stroke-width="2.4" />`);
    }

    coords.forEach((c) => {
      parts.push(`<circle cx="${c.px.toFixed(1)}" cy="${c.py.toFixed(1)}" r="4" fill="#2563eb" stroke="#fff" stroke-width="1.4" />`);
      parts.push(`<text x="${c.px.toFixed(1)}" y="${(c.py - 8).toFixed(1)}" font-size="10" font-weight="700" text-anchor="middle" fill="#0f172a">${c.value}${spec.unit || ""}</text>`);
      parts.push(`<text x="${c.px.toFixed(1)}" y="${top + plotH + 16}" font-size="10" text-anchor="middle" fill="#334155">${esc(c.label)}</text>`);
    });

    if (spec.xLabel) {
      parts.push(`<text x="${left + plotW / 2}" y="${h - 6}" font-size="10.5" font-weight="600" text-anchor="middle" fill="#475569">${esc(spec.xLabel)}</text>`);
    }

    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(spec.alt || "Line chart")}">${parts.join("")}</svg>`;
  }

  const STORAGE_KEY = "math_review_student_progress_v1";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  return {
    TOPICS,
    badgeClassForGrade,
    renderMathIn,
    renderDiagramSVG,
    esc,
    loadProgress,
    saveProgress
  };
})();
