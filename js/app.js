// Main Application Controller
(function () {
  const STORAGE_KEY = "cv_self_study_state_v1";
  const DATA = window.TEXTBOOK_DATA;

  const defaultState = {
    theme: "light",
    student: { fullName: "", mssv: "", email: "" },
    progress: {
      sectionsRead: [],
      labsDone: [],
      exercisesSolved: [],
      quizzes: {},
    },
  };

  let state = loadState();
  let currentView = "overview"; // "overview" | "appendix" | "chapter"
  let currentChapterId = 1;
  let currentTab = "theory"; // "theory" | "lab" | "exercises" | "quiz"

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "light",
        student: { ...defaultState.student, ...(parsed.student || {}) },
        progress: {
          sectionsRead: parsed.progress?.sectionsRead || [],
          labsDone: parsed.progress?.labsDone || [],
          exercisesSolved: parsed.progress?.exercisesSolved || [],
          quizzes: parsed.progress?.quizzes || {},
        },
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateGlobalProgressUI();
    renderSidebar();
  }

  function toast(msg) {
    const tc = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    tc.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  // ---------------- Markdown + LaTeX Safe Renderer ----------------
  function renderMarkdownWithMath(md) {
    if (!md) return "";
    const mathTokens = [];
    let protectedMd = md;

    // Protect fenced code blocks from math extraction
    const codeTokens = [];
    protectedMd = protectedMd.replace(/```[\s\S]*?```/g, (m) => {
      const id = `@@CODE_${codeTokens.length}@@`;
      codeTokens.push(m);
      return id;
    });

    // Protect display math $$...$$
    protectedMd = protectedMd.replace(/\$\$([\s\S]*?)\$\$/g, (m) => {
      const id = `@@MATH_${mathTokens.length}@@`;
      mathTokens.push(m);
      return id;
    });

    // Protect inline math $...$
    protectedMd = protectedMd.replace(/\$([^\n$]+?)\$/g, (m) => {
      const id = `@@MATH_${mathTokens.length}@@`;
      mathTokens.push(m);
      return id;
    });

    // Restore code blocks before marked
    protectedMd = protectedMd.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeTokens[Number(idx)]);

    let html = window.marked.parse(protectedMd);

    // Restore math tokens
    html = html.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)]);

    // Style GitHub callouts
    html = html.replace(/<blockquote>\s*<p>\[!(IMPORTANT|NOTE|TIP|WARNING|CAUTION)\]/gi, (_, kind) => {
      const k = kind.toLowerCase();
      return `<blockquote class="callout-${k}"><p><strong>${kind}:</strong>`;
    });

    return html;
  }

  function enhanceContainer(el) {
    if (!el) return;
    if (window.hljs) {
      el.querySelectorAll("pre code").forEach((block) => {
        window.hljs.highlightElement(block);
      });
    }
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  // ---------------- Progress Calculations ----------------
  function getChapterProgress(chId) {
    const ch = DATA.chapters.find((c) => c.id === chId);
    if (!ch) return { pct: 0, secDone: 0, secTotal: 0, labDone: false, exDone: 0, exTotal: 0, quiz: null };

    const secTotal = ch.sections.length;
    const secDone = ch.sections.filter((s) => state.progress.sectionsRead.includes(s.id)).length;
    const labDone = state.progress.labsDone.includes(chId);

    const exList = window.CVExercises.data[chId] || [];
    const exTotal = exList.length;
    const exDone = exList.filter((e) => state.progress.exercisesSolved.includes(e.id)).length;

    const quiz = state.progress.quizzes[chId] || null;

    const secRatio = secTotal > 0 ? secDone / secTotal : 1;
    const exRatio = exTotal > 0 ? exDone / exTotal : 1;
    const pct = Math.round(
      secRatio * 40 + (labDone ? 20 : 0) + exRatio * 20 + (quiz ? 20 : 0)
    );

    return { pct, secDone, secTotal, labDone, exDone, exTotal, quiz };
  }

  function getOverallProgress() {
    const sum = DATA.chapters.reduce((acc, ch) => acc + getChapterProgress(ch.id).pct, 0);
    return Math.round(sum / DATA.chapters.length);
  }

  function updateGlobalProgressUI() {
    const pct = getOverallProgress();
    document.getElementById("global-progress-bar").style.width = `${pct}%`;
    document.getElementById("global-progress-pct").textContent = `${pct}%`;
  }

  // ---------------- Theme & Student Profile ----------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (theme === "dark") {
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    } else {
      sun.classList.add("hidden");
      moon.classList.remove("hidden");
    }
  }

  function updateStudentChip() {
    const { fullName, mssv, email } = state.student;
    const nameEl = document.getElementById("student-chip-name");
    const idEl = document.getElementById("student-chip-id");
    const avatarEl = document.getElementById("student-avatar");

    if (fullName && mssv) {
      nameEl.textContent = fullName;
      idEl.textContent = `${mssv}${email ? " • " + email : ""}`;
      const initials = fullName
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((w) => w[0]?.toUpperCase() || "")
        .join("");
      avatarEl.textContent = initials || "SV";
    } else {
      nameEl.textContent = "Nhập thông tin SV";
      idEl.textContent = "MSSV • Email";
      avatarEl.textContent = "SV";
    }
  }

  function openProfileModal() {
    document.getElementById("input-fullname").value = state.student.fullName || "";
    document.getElementById("input-mssv").value = state.student.mssv || "";
    document.getElementById("input-email").value = state.student.email || "";
    document.getElementById("profile-error").classList.add("hidden");
    document.getElementById("profile-modal").classList.remove("hidden");
  }

  function closeProfileModal() {
    document.getElementById("profile-modal").classList.add("hidden");
  }

  // ---------------- Sidebar ----------------
  function renderSidebar() {
    const container = document.getElementById("sidebar-chapters");
    let lastPart = "";
    let html = "";

    DATA.chapters.forEach((ch) => {
      if (ch.part !== lastPart) {
        lastPart = ch.part;
        const shortPart = ch.part.split(":")[0];
        html += `<div class="nav-part-label">${shortPart}</div>`;
      }
      const p = getChapterProgress(ch.id);
      const isActive = currentView === "chapter" && currentChapterId === ch.id;
      html += `
        <button class="nav-item ${isActive ? "active" : ""}" data-ch="${ch.id}">
          <span class="nav-ch-num">${ch.id}</span>
          <div class="nav-ch-body">
            <span class="nav-ch-title">Chương ${ch.id}: ${ch.shortTitle}</span>
            <div class="nav-ch-prog">
              <div class="nav-ch-bar"><span style="width:${p.pct}%"></span></div>
              <span class="nav-ch-pct">${p.pct}%</span>
            </div>
          </div>
        </button>
      `;
    });

    container.innerHTML = html;
    container.querySelectorAll("[data-ch]").forEach((btn) => {
      btn.onclick = () => {
        navigateToChapter(parseInt(btn.dataset.ch, 10));
        closeMobileSidebar();
      };
    });

    document.getElementById("nav-overview").classList.toggle("active", currentView === "overview");
    document.getElementById("nav-appendix").classList.toggle("active", currentView === "appendix");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.add("hidden");
  }

  // ---------------- Views ----------------
  function navigateToOverview() {
    currentView = "overview";
    renderSidebar();
    renderOverview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateToAppendix() {
    currentView = "appendix";
    renderSidebar();
    const vc = document.getElementById("view-container");
    vc.innerHTML = `
      <div class="chapter-header-card">
        <span class="chapter-part-tag">Tài liệu Tra cứu</span>
        <h1>Phụ lục B: Thuật ngữ Khoa học Anh – Việt & Hàm Thư viện</h1>
      </div>
      <div class="lesson-card">
        <div class="lesson-card-body md-body">${renderMarkdownWithMath(DATA.appendixB)}</div>
      </div>
    `;
    enhanceContainer(vc);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateToChapter(chId, tab = "theory") {
    currentView = "chapter";
    currentChapterId = chId;
    currentTab = tab;
    renderSidebar();
    renderChapterView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderOverview() {
    const vc = document.getElementById("view-container");
    const overall = getOverallProgress();
    const labsCount = state.progress.labsDone.length;
    const exCount = state.progress.exercisesSolved.length;
    const quizCount = Object.keys(state.progress.quizzes).length;

    const studentGreeting = state.student.fullName
      ? `Xin chào <strong>${state.student.fullName}</strong> (${state.student.mssv})!`
      : `Chào mừng bạn đến với nền tảng tự học <strong>Thị giác Máy tính</strong>!`;

    vc.innerHTML = `
      <div class="hero-card">
        <span class="hero-badge">ĐHQG-HCM • ĐH Khoa học Tự nhiên • Khoa ĐT-VT</span>
        <h1>Giáo trình Thị giác Máy tính Cơ bản — Tự học Tương tác</h1>
        <p>${studentGreeting} Khám phá 8 chương học qua lý thuyết chuẩn xác, ví dụ mẫu, phòng thí nghiệm mô phỏng trực quan, bài tập tương tác và trắc nghiệm tổng kết.</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">${overall}%</div>
            <div class="hero-stat-lbl">Tiến trình toàn khóa</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${labsCount} / 8</div>
            <div class="hero-stat-lbl">Thí nghiệm Lab đã làm</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${exCount} / 24</div>
            <div class="hero-stat-lbl">Bài tập tương tác</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${quizCount} / 8</div>
            <div class="hero-stat-lbl">Bài trắc nghiệm</div>
          </div>
        </div>
      </div>

      <div class="section-heading">
        <span>🗺️ Lộ trình 8 Chương học</span>
        ${
          !state.student.fullName
            ? `<button class="btn btn-primary btn-sm" id="ov-fill-profile">✏️ Nhập Tên, MSSV & Email</button>`
            : ""
        }
      </div>

      <div class="chapter-grid">
        ${DATA.chapters
          .map((ch) => {
            const p = getChapterProgress(ch.id);
            return `
              <div class="ch-card">
                <div class="ch-card-top">
                  <div>
                    <div class="ch-card-part">${ch.part.split(":")[0]} • Chương ${ch.id}</div>
                    <h3 class="ch-card-title">${ch.shortTitle}</h3>
                  </div>
                  <span class="badge ${p.pct === 100 ? "badge-success" : p.pct > 0 ? "badge-primary" : "badge-muted"}">${p.pct}%</span>
                </div>
                <div class="ch-card-pills">
                  <span class="ch-pill ${p.secDone === p.secTotal ? "done" : ""}">📖 Mục: ${p.secDone}/${p.secTotal}</span>
                  <span class="ch-pill ${p.labDone ? "done" : ""}">🔬 Lab: ${p.labDone ? "Xong" : "Chưa"}</span>
                  <span class="ch-pill ${p.exDone === p.exTotal ? "done" : ""}">✍️ Bài tập: ${p.exDone}/${p.exTotal}</span>
                  <span class="ch-pill ${p.quiz ? "done" : ""}">📝 Quiz: ${p.quiz ? `${p.quiz.bestScore}/${p.quiz.total}` : "Chưa"}</span>
                </div>
                <div class="ch-card-actions">
                  <button class="btn btn-primary btn-sm" style="flex:1;" data-open-ch="${ch.id}">Học Chương ${ch.id}</button>
                  <button class="btn btn-outline btn-sm" data-pdf-ch="${ch.id}" title="Xuất PDF tiến trình Chương ${ch.id}">📄 PDF</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="section-heading"><span>📘 Lời nói đầu & Quy ước Ký hiệu Toán học</span></div>
      <div class="lesson-card">
        <div class="lesson-card-body md-body">${renderMarkdownWithMath(DATA.meta.preface)}</div>
      </div>
    `;

    enhanceContainer(vc);

    const fillBtn = vc.querySelector("#ov-fill-profile");
    if (fillBtn) fillBtn.onclick = openProfileModal;

    vc.querySelectorAll("[data-open-ch]").forEach((b) => {
      b.onclick = () => navigateToChapter(parseInt(b.dataset.openCh, 10));
    });
    vc.querySelectorAll("[data-pdf-ch]").forEach((b) => {
      b.onclick = () => exportPdfReport(parseInt(b.dataset.pdfCh, 10));
    });
  }

  function renderChapterView() {
    const ch = DATA.chapters.find((c) => c.id === currentChapterId);
    if (!ch) return;
    const p = getChapterProgress(ch.id);
    const vc = document.getElementById("view-container");

    vc.innerHTML = `
      <div class="chapter-header-card">
        <div class="chapter-header-top">
          <div>
            <span class="chapter-part-tag">${ch.part}</span>
            <h1>${ch.title}</h1>
          </div>
          <button class="btn btn-outline btn-sm" id="btn-export-ch-pdf">📄 Xuất PDF Chương ${ch.id}</button>
        </div>
        <div class="md-body">${renderMarkdownWithMath(ch.objectives)}</div>
        <div class="chapter-progress-strip">
          <div class="cp-item">
            <span class="cp-lbl">Tiến trình chương</span>
            <span class="cp-val" style="color:var(--primary);">${p.pct}%</span>
          </div>
          <div class="cp-item">
            <span class="cp-lbl">Lý thuyết & Ví dụ</span>
            <span class="cp-val">${p.secDone} / ${p.secTotal} mục</span>
          </div>
          <div class="cp-item">
            <span class="cp-lbl">Hoạt động Lab</span>
            <span class="cp-val">${p.labDone ? "✓ Đã thực hành" : "Chưa hoàn thành"}</span>
          </div>
          <div class="cp-item">
            <span class="cp-lbl">Bài tập & Trắc nghiệm</span>
            <span class="cp-val">${p.exDone}/${p.exTotal} BT • ${p.quiz ? `${p.quiz.bestScore}/${p.quiz.total} Quiz` : "Chưa thi"}</span>
          </div>
        </div>
      </div>

      <div class="chapter-tabs">
        <button class="tab-btn ${currentTab === "theory" ? "active" : ""}" data-tab="theory">📖 Lý thuyết & Ví dụ mẫu</button>
        <button class="tab-btn ${currentTab === "lab" ? "active" : ""}" data-tab="lab">🔬 Hoạt động tương tác</button>
        <button class="tab-btn ${currentTab === "exercises" ? "active" : ""}" data-tab="exercises">✍️ Bài tập củng cố</button>
        <button class="tab-btn ${currentTab === "quiz" ? "active" : ""}" data-tab="quiz">📝 Trắc nghiệm tổng kết</button>
      </div>

      <div id="chapter-tab-body"></div>
    `;

    enhanceContainer(vc.querySelector(".chapter-header-card"));

    vc.querySelector("#btn-export-ch-pdf").onclick = () => exportPdfReport(ch.id);
    vc.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.onclick = () => {
        currentTab = btn.dataset.tab;
        renderChapterView();
      };
    });

    const tabBody = vc.querySelector("#chapter-tab-body");

    if (currentTab === "theory") {
      renderTheoryTab(ch, tabBody);
    } else if (currentTab === "lab") {
      renderLabTab(ch, tabBody);
    } else if (currentTab === "exercises") {
      renderExercisesTab(ch, tabBody);
    } else if (currentTab === "quiz") {
      renderQuizTab(ch, tabBody);
    }
  }

  function renderTheoryTab(ch, container) {
    container.innerHTML = ch.sections
      .map((sec) => {
        const isRead = state.progress.sectionsRead.includes(sec.id);
        return `
          <div class="lesson-card" id="card-${sec.id}">
            <div class="lesson-card-header" data-toggle="${sec.id}">
              <h3 class="lesson-card-title">
                <span>${isRead ? "✅" : "📄"}</span>
                <span>${sec.title}</span>
              </h3>
              <span class="badge ${isRead ? "badge-success" : "badge-muted"}">${isRead ? "Đã học" : "Chưa đọc"}</span>
            </div>
            <div class="lesson-card-body md-body" id="body-${sec.id}">
              ${renderMarkdownWithMath(sec.content)}
            </div>
            <div class="lesson-card-footer">
              <span style="font-size:12.5px; color:var(--text-muted);">Đánh dấu hoàn thành mục này để cập nhật tiến trình Chương ${ch.id}</span>
              <button class="btn btn-sm ${isRead ? "btn-success" : "btn-primary"}" data-mark-sec="${sec.id}">
                ${isRead ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    enhanceContainer(container);

    container.querySelectorAll("[data-mark-sec]").forEach((btn) => {
      btn.onclick = () => {
        const sid = btn.dataset.markSec;
        const idx = state.progress.sectionsRead.indexOf(sid);
        if (idx === -1) {
          state.progress.sectionsRead.push(sid);
          toast("Đã ghi nhận hoàn thành mục học!");
        } else {
          state.progress.sectionsRead.splice(idx, 1);
        }
        saveState();
        renderChapterView();
      };
    });
  }

  function renderLabTab(ch, container) {
    const labDone = state.progress.labsDone.includes(ch.id);
    container.innerHTML = `
      <div id="lab-mount"></div>
      <div style="margin-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:var(--bg-elevated); padding:14px 18px; border-radius:var(--radius-md); border:1px solid var(--border);">
        <span style="font-size:13.5px; color:var(--text-secondary);">
          ${labDone ? "✅ Bạn đã thực hành thí nghiệm tương tác của chương này." : "Hãy tương tác với các thanh trượt / nút điều khiển ở trên để hoàn thành thí nghiệm."}
        </span>
        <button class="btn btn-sm ${labDone ? "btn-success" : "btn-primary"}" id="btn-complete-lab">
          ${labDone ? "✓ Đã hoàn thành Lab" : "Xác nhận hoàn thành Lab"}
        </button>
      </div>
    `;

    const markLabDone = () => {
      if (!state.progress.labsDone.includes(ch.id)) {
        state.progress.labsDone.push(ch.id);
        saveState();
        const b = container.querySelector("#btn-complete-lab");
        if (b) {
          b.className = "btn btn-sm btn-success";
          b.textContent = "✓ Đã hoàn thành Lab";
        }
        toast(`Đã hoàn thành Thí nghiệm Chương ${ch.id}!`);
      }
    };

    window.CVLabs.render(ch.id, container.querySelector("#lab-mount"), markLabDone);
    enhanceContainer(container);
    container.querySelector("#btn-complete-lab").onclick = markLabDone;
  }

  function renderExercisesTab(ch, container) {
    container.innerHTML = `
      <div id="interactive-ex-mount"></div>
      <div class="lesson-card" style="margin-top:22px;">
        <div class="lesson-card-header" id="toggle-textbook-ex">
          <h3 class="lesson-card-title">📚 Bài tập tự luận Giáo trình & Hướng dẫn giải chi tiết (Phụ lục A)</h3>
          <span class="badge badge-primary">Mở rộng</span>
        </div>
        <div class="lesson-card-body md-body hidden" id="textbook-ex-body">
          ${renderMarkdownWithMath(ch.exercisesMarkdown)}
          <hr style="margin:24px 0; border:none; border-top:1px dashed var(--border-strong);" />
          <h3>🔑 Lời giải chi tiết (Phụ lục A)</h3>
          ${renderMarkdownWithMath(ch.solutionsMarkdown)}
        </div>
      </div>
    `;

    const solvedSet = new Set(state.progress.exercisesSolved);
    window.CVExercises.render(
      ch.id,
      container.querySelector("#interactive-ex-mount"),
      solvedSet,
      (exId) => {
        if (!state.progress.exercisesSolved.includes(exId)) {
          state.progress.exercisesSolved.push(exId);
          saveState();
          toast("Tuyệt vời! Đã cập nhật tiến trình bài tập.");
        }
      }
    );

    container.querySelector("#toggle-textbook-ex").onclick = () => {
      container.querySelector("#textbook-ex-body").classList.toggle("hidden");
    };

    enhanceContainer(container);
  }

  function renderQuizTab(ch, container) {
    const savedQuiz = state.progress.quizzes[ch.id] || null;
    window.CVQuizzes.render(ch.id, container, savedQuiz, (score, total) => {
      const prev = state.progress.quizzes[ch.id];
      const best = prev ? Math.max(prev.bestScore, score) : score;
      state.progress.quizzes[ch.id] = {
        bestScore: best,
        lastScore: score,
        total,
        attempts: (prev?.attempts || 0) + 1,
        lastAt: new Date().toLocaleString("vi-VN"),
      };
      saveState();
      toast(`Đã lưu điểm trắc nghiệm Chương ${ch.id}: ${score}/${total}`);
    });
  }

  // ---------------- PDF Report Export ----------------
  function exportPdfReport(chapterId = null) {
    if (!state.student.fullName || !state.student.mssv || !state.student.email) {
      toast("Vui lòng nhập Họ tên, MSSV và Email trước khi xuất PDF!");
      openProfileModal();
      return;
    }

    const reportEl = document.getElementById("printable-report");
    const now = new Date().toLocaleString("vi-VN");
    const { fullName, mssv, email } = state.student;

    let bodyHtml = "";

    if (chapterId !== null) {
      const ch = DATA.chapters.find((c) => c.id === chapterId);
      const p = getChapterProgress(chapterId);
      const exList = window.CVExercises.data[chapterId] || [];

      bodyHtml = `
        <h3 style="margin:0 0 8px; color:#1e1b4b;">Chi tiết Tiến trình: ${ch.title}</h3>
        <table class="report-table">
          <thead>
            <tr>
              <th>Hạng mục đánh giá</th>
              <th>Trạng thái / Kết quả</th>
              <th>Trọng số</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lý thuyết & Ví dụ mẫu</td>
              <td>Đã học <strong>${p.secDone} / ${p.secTotal}</strong> mục</td>
              <td>40%</td>
            </tr>
            <tr>
              <td>Hoạt động tương tác (Lab mô phỏng)</td>
              <td>${p.labDone ? "✓ Đã hoàn thành" : "Chưa hoàn thành"}</td>
              <td>20%</td>
            </tr>
            <tr>
              <td>Bài tập củng cố tương tác</td>
              <td>Đã giải đúng <strong>${p.exDone} / ${p.exTotal}</strong> bài</td>
              <td>20%</td>
            </tr>
            <tr>
              <td>Trắc nghiệm tổng kết</td>
              <td>${p.quiz ? `Điểm cao nhất: <strong>${p.quiz.bestScore}/${p.quiz.total}</strong> (${Math.round((p.quiz.bestScore / p.quiz.total) * 100)}%) — ${p.quiz.attempts} lần làm` : "Chưa làm bài"}</td>
              <td>20%</td>
            </tr>
            <tr style="background:#eef2ff; font-weight:700;">
              <td>TỔNG TIẾN TRÌNH CHƯƠNG ${ch.id}</td>
              <td colspan="2">${p.pct}%</td>
            </tr>
          </tbody>
        </table>

        <h4 style="margin:14px 0 6px;">Danh sách các mục lý thuyết đã hoàn thành:</h4>
        <ul style="margin:0; padding-left:20px;">
          ${ch.sections
            .map((s) => {
              const done = state.progress.sectionsRead.includes(s.id);
              return `<li>${done ? "☑" : "☐"} ${s.title}</li>`;
            })
            .join("")}
        </ul>

        <h4 style="margin:14px 0 6px;">Bài tập củng cố tương tác:</h4>
        <ul style="margin:0; padding-left:20px;">
          ${exList
            .map((e) => {
              const done = state.progress.exercisesSolved.includes(e.id);
              return `<li>${done ? "☑" : "☐"} ${e.title}</li>`;
            })
            .join("")}
        </ul>
      `;
    } else {
      const overall = getOverallProgress();
      bodyHtml = `
        <h3 style="margin:0 0 8px; color:#1e1b4b;">Bảng Tổng hợp Tiến trình Toàn Khóa học (8 Chương)</h3>
        <table class="report-table">
          <thead>
            <tr>
              <th>Chương</th>
              <th>Lý thuyết</th>
              <th>Lab</th>
              <th>Bài tập</th>
              <th>Trắc nghiệm</th>
              <th>Hoàn thành</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.chapters
              .map((ch) => {
                const p = getChapterProgress(ch.id);
                return `
                  <tr>
                    <td><strong>Ch.${ch.id}:</strong> ${ch.shortTitle}</td>
                    <td>${p.secDone}/${p.secTotal}</td>
                    <td>${p.labDone ? "✓" : "—"}</td>
                    <td>${p.exDone}/${p.exTotal}</td>
                    <td>${p.quiz ? `${p.quiz.bestScore}/${p.quiz.total}` : "—"}</td>
                    <td><strong>${p.pct}%</strong></td>
                  </tr>
                `;
              })
              .join("")}
            <tr style="background:#eef2ff; font-weight:700;">
              <td colspan="5">TỔNG TIẾN TRÌNH TOÀN KHÓA HỌC</td>
              <td>${overall}%</td>
            </tr>
          </tbody>
        </table>
      `;
    }

    reportEl.innerHTML = `
      <div class="report-header">
        <div>
          <div class="report-uni">ĐHQG-HCM • Trường ĐH Khoa học Tự nhiên • Khoa Điện tử – Viễn thông</div>
          <div class="report-title">BÁO CÁO TIẾN TRÌNH TỰ HỌC — THỊ GIÁC MÁY TÍNH CƠ BẢN</div>
        </div>
        <div style="text-align:right; font-size:11.5px; color:#475569;">
          <div>Ngày xuất: ${now}</div>
          <div>Nền tảng: CV-Lab Interactive</div>
        </div>
      </div>

      <div class="report-student-box">
        <div><strong>Họ và tên:</strong> ${fullName}</div>
        <div><strong>Mã số sinh viên (MSSV):</strong> ${mssv}</div>
        <div><strong>Email:</strong> ${email}</div>
        <div><strong>Phạm vi báo cáo:</strong> ${chapterId !== null ? `Chương ${chapterId}` : "Toàn khóa học (8 Chương)"}</div>
      </div>

      ${bodyHtml}

      <div class="report-footer">
        <span>Xác nhận tự học trên hệ thống tương tác CV-Lab</span>
        <span>Sinh viên: ${fullName} (${mssv})</span>
      </div>
    `;

    document.getElementById("pdf-modal").classList.remove("hidden");
  }

  // ---------------- Event Listeners & Init ----------------
  function init() {
    applyTheme(state.theme);
    updateStudentChip();
    updateGlobalProgressUI();

    document.getElementById("theme-toggle").onclick = () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme(state.theme);
      saveState();
    };

    document.getElementById("brand-home").onclick = (e) => {
      e.preventDefault();
      navigateToOverview();
    };
    document.getElementById("nav-overview").onclick = () => {
      navigateToOverview();
      closeMobileSidebar();
    };
    document.getElementById("nav-appendix").onclick = () => {
      navigateToAppendix();
      closeMobileSidebar();
    };

    document.getElementById("sidebar-toggle").onclick = () => {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebar-backdrop").classList.toggle("hidden");
    };
    document.getElementById("sidebar-backdrop").onclick = closeMobileSidebar;

    document.getElementById("btn-student-profile").onclick = openProfileModal;
    document.getElementById("close-profile-modal").onclick = closeProfileModal;
    document.getElementById("btn-skip-profile").onclick = closeProfileModal;

    document.getElementById("profile-form").onsubmit = (e) => {
      e.preventDefault();
      const fullName = document.getElementById("input-fullname").value.trim();
      const mssv = document.getElementById("input-mssv").value.trim();
      const email = document.getElementById("input-email").value.trim();
      const errEl = document.getElementById("profile-error");

      if (!fullName || !mssv || !email.includes("@")) {
        errEl.textContent = "Vui lòng nhập đầy đủ Họ tên, MSSV và Email hợp lệ.";
        errEl.classList.remove("hidden");
        return;
      }
      state.student = { fullName, mssv, email };
      saveState();
      updateStudentChip();
      closeProfileModal();
      toast(`Đã lưu thông tin sinh viên: ${fullName}`);
      if (currentView === "overview") renderOverview();
    };

    document.getElementById("btn-export-all-pdf").onclick = () => exportPdfReport(null);
    document.getElementById("close-pdf-modal").onclick = () => {
      document.getElementById("pdf-modal").classList.add("hidden");
    };
    document.getElementById("btn-trigger-print").onclick = () => {
      window.print();
    };

    renderSidebar();
    renderOverview();

    // Prompt student profile on first visit if empty
    if (!state.student.fullName) {
      setTimeout(openProfileModal, 450);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
