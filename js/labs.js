// Interactive Computer Vision Labs (1 per chapter)
window.CVLabs = {
  render(chapterId, container, onInteract) {
    const builders = {
      1: this.lab1,
      2: this.lab2,
      3: this.lab3,
      4: this.lab4,
      5: this.lab5,
      6: this.lab6,
      7: this.lab7,
      8: this.lab8,
    };
    const fn = builders[chapterId];
    if (!fn) {
      container.innerHTML = `<div class="lab-card"><p>Chưa có thí nghiệm cho chương này.</p></div>`;
      return;
    }
    fn.call(this, container, onInteract || (() => {}));
  },

  // ---------------- CHƯƠNG 1: Sampling & Quantization ----------------
  lab1(container, onInteract) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 1: Lấy mẫu Không gian (Sampling) & Lượng tử hóa (Quantization)</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Quan sát cách độ phân giải không gian $N \\times N$ và độ sâu bit $b$ ($L = 2^b$ mức xám) ảnh hưởng đến chất lượng ảnh và dung lượng bộ nhớ.
            </p>
          </div>
          <span class="badge badge-primary">Chương 1</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab1-canvas" width="280" height="280" class="lab-canvas"></canvas>
            <div style="margin-top:10px; font-size:12.5px; color:var(--text-secondary); text-align:center;">
              Ảnh số hóa $N \\times N$ (hình tròn + nền chuyển sắc)
            </div>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Độ phân giải không gian ($N \\times N$): <span id="l1-res-val">16 × 16</span></label>
              <input type="range" id="l1-res" min="4" max="32" step="4" value="16" />
            </div>
            <div class="control-row">
              <label>Độ sâu bit ($b$ bit/pixel): <span id="l1-bit-val">4 bit (16 mức)</span></label>
              <input type="range" id="l1-bit" min="1" max="8" step="1" value="4" />
            </div>
            <div id="l1-stats" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
            <div style="font-size:12.5px; color:var(--text-muted);">
              💡 <strong>Gợi ý tự học:</strong> Giảm $b = 1$ bit để thấy hiện tượng phân dải giả (<em>false contouring</em>), hoặc giảm $N = 4$ để thấy hiệu ứng răng cưa (<em>aliasing</em>).
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("#lab1-canvas");
    const ctx = canvas.getContext("2d");
    const resSlider = container.querySelector("#l1-res");
    const bitSlider = container.querySelector("#l1-bit");
    const resVal = container.querySelector("#l1-res-val");
    const bitVal = container.querySelector("#l1-bit-val");
    const stats = container.querySelector("#l1-stats");

    const draw = (mark = false) => {
      const N = parseInt(resSlider.value, 10);
      const b = parseInt(bitSlider.value, 10);
      const L = Math.pow(2, b);
      resVal.textContent = `${N} × ${N}`;
      bitVal.textContent = `${b} bit (${L} mức)`;

      const cell = canvas.width / N;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const nx = (c + 0.5) / N - 0.5;
          const ny = (r + 0.5) / N - 0.5;
          const dist = Math.sqrt(nx * nx + ny * ny);
          let val = 40 + 180 * ((c + r) / (2 * N));
          if (dist < 0.32) val = 235 - dist * 260;
          val = Math.max(0, Math.min(255, val));

          const qIdx = Math.min(L - 1, Math.floor((val / 256) * L));
          const qVal = L === 1 ? 0 : Math.round((qIdx / (L - 1)) * 255);

          ctx.fillStyle = `rgb(${qVal},${qVal},${qVal})`;
          ctx.fillRect(c * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }

      const totalBits = N * N * b;
      const totalBytes = (totalBits / 8).toFixed(1);
      stats.innerHTML = `
        <div><strong>Tổng số điểm ảnh:</strong> ${N * N} pixels</div>
        <div><strong>Số mức lượng tử hóa ($L = 2^b$):</strong> ${L} mức (${b === 1 ? "Nhị phân" : "Mức xám"})</div>
        <div><strong>Dung lượng thô:</strong> ${totalBits} bits = <strong>${totalBytes} bytes</strong></div>
      `;
      if (mark) onInteract();
    };

    resSlider.addEventListener("input", () => draw(true));
    bitSlider.addEventListener("input", () => draw(true));
    draw(false);
  },

  // ---------------- CHƯƠNG 2: Point Operators & Live Histogram ----------------
  lab2(container, onInteract) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 2: Toán tử Điểm ảnh ($\alpha, \beta, \gamma$) & Lược đồ Xám (Histogram)</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Điều chỉnh độ tương phản $\\alpha$, độ sáng $\\beta$ và hiệu chỉnh Gamma $\\gamma$ để quan sát biến đổi ảnh và lược đồ xám theo thời gian thực.
            </p>
          </div>
          <span class="badge badge-primary">Chương 2</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab2-img" width="280" height="190" class="lab-canvas"></canvas>
            <canvas id="lab2-hist" width="280" height="110" class="lab-canvas" style="margin-top:10px;"></canvas>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Độ tương phản ($\\alpha$): <span id="l2-a-val">1.0</span></label>
              <input type="range" id="l2-a" min="0.4" max="2.2" step="0.1" value="1.0" />
            </div>
            <div class="control-row">
              <label>Độ sáng ($\\beta$): <span id="l2-b-val">0</span></label>
              <input type="range" id="l2-b" min="-80" max="80" step="5" value="0" />
            </div>
            <div class="control-row">
              <label>Hiệu chỉnh Gamma ($\\gamma$): <span id="l2-g-val">1.0</span></label>
              <input type="range" id="l2-g" min="0.3" max="2.5" step="0.1" value="1.0" />
            </div>
            <button class="btn btn-outline btn-sm" id="l2-reset">↺ Đặt lại mặc định</button>
            <div style="font-size:12.5px; color:var(--text-muted); background:var(--bg-elevated); padding:10px; border-radius:8px; border:1px solid var(--border);">
              Công thức: <code>g = 255 * ((α*f + β)/255)^γ</code><br/>
              • $\\gamma &lt; 1$: làm sáng vùng tối.<br/>
              • $\\gamma &gt; 1$: nén vùng tối, tăng tương phản vùng sáng.
            </div>
          </div>
        </div>
      </div>
    `;

    const imgCanvas = container.querySelector("#lab2-img");
    const histCanvas = container.querySelector("#lab2-hist");
    const ctx = imgCanvas.getContext("2d");
    const hctx = histCanvas.getContext("2d");
    const W = imgCanvas.width, H = imgCanvas.height;

    // Generate synthetic low-contrast grayscale scene once
    const base = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        let v = 70 + 60 * (x / W);
        const dx = x - W * 0.38, dy = y - H * 0.5;
        if (dx * dx + dy * dy < 42 * 42) v = 165;
        if (x > W * 0.62 && x < W * 0.85 && y > H * 0.25 && y < H * 0.75) {
          v = 45 + ((x + y) % 24);
        }
        base[y * W + x] = Math.round(v);
      }
    }

    const aEl = container.querySelector("#l2-a");
    const bEl = container.querySelector("#l2-b");
    const gEl = container.querySelector("#l2-g");

    const render = (mark = false) => {
      const alpha = parseFloat(aEl.value);
      const beta = parseFloat(bEl.value);
      const gamma = parseFloat(gEl.value);
      container.querySelector("#l2-a-val").textContent = alpha.toFixed(1);
      container.querySelector("#l2-b-val").textContent = beta;
      container.querySelector("#l2-g-val").textContent = gamma.toFixed(1);

      const imgData = ctx.createImageData(W, H);
      const hist = new Array(64).fill(0);

      for (let i = 0; i < base.length; i++) {
        let lin = Math.max(0, Math.min(255, alpha * base[i] + beta));
        let out = Math.round(255 * Math.pow(lin / 255, gamma));
        out = Math.max(0, Math.min(255, out));
        const p = i * 4;
        imgData.data[p] = out;
        imgData.data[p + 1] = out;
        imgData.data[p + 2] = out;
        imgData.data[p + 3] = 255;
        hist[Math.min(63, Math.floor(out / 4))]++;
      }
      ctx.putImageData(imgData, 0, 0);

      // Draw Histogram
      hctx.clearRect(0, 0, histCanvas.width, histCanvas.height);
      hctx.fillStyle = "#f8fafc";
      hctx.fillRect(0, 0, histCanvas.width, histCanvas.height);
      const maxH = Math.max(...hist, 1);
      const bw = histCanvas.width / 64;
      hctx.fillStyle = "#4f46e5";
      for (let i = 0; i < 64; i++) {
        const bh = (hist[i] / maxH) * (histCanvas.height - 18);
        hctx.fillRect(i * bw, histCanvas.height - bh - 12, bw - 1, bh);
      }
      hctx.fillStyle = "#475569";
      hctx.font = "10px Inter, sans-serif";
      hctx.fillText("0 (Tối)", 4, histCanvas.height - 2);
      hctx.fillText("Histogram", 115, 11);
      hctx.fillText("255 (Sáng)", histCanvas.width - 54, histCanvas.height - 2);

      if (mark) onInteract();
    };

    [aEl, bEl, gEl].forEach((el) => el.addEventListener("input", () => render(true)));
    container.querySelector("#l2-reset").addEventListener("click", () => {
      aEl.value = 1.0; bEl.value = 0; gEl.value = 1.0;
      render(true);
    });
    render(false);
  },

  // ---------------- CHƯƠNG 3: 2D Convolution Sandbox ----------------
  lab3(container, onInteract) {
    const input5x5 = [
      [10, 10, 10, 200, 200],
      [10, 20, 15, 210, 200],
      [10, 15, 20, 205, 195],
      [15, 20, 25, 190, 190],
      [20, 20, 30, 185, 185],
    ];
    const presets = {
      sobelX: { name: "Sobel Dọc (Gx)", k: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], div: 1 },
      sobelY: { name: "Sobel Ngang (Gy)", k: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]], div: 1 },
      box: { name: "Box Blur (1/9)", k: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], div: 9 },
      gauss: { name: "Gaussian (1/16)", k: [[1, 2, 1], [2, 4, 2], [1, 2, 1]], div: 16 },
      laplacian: { name: "Laplacian", k: [[0, 1, 0], [1, -4, 1], [0, 1, 0]], div: 1 },
      sharpen: { name: "Làm sắc nét (Sharpen)", k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]], div: 1 },
    };

    let selectedPreset = "sobelX";
    let activeR = 1, activeC = 1; // 0..2 in 3x3 output

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 3: Hộp cát Tích chập 2D (2D Convolution Sandbox)</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Chọn bộ lọc (Kernel $3\\times 3$) và nhấn vào bất kỳ ô nào của <strong>Ma trận đầu ra $3\\times 3$</strong> để xem vùng tiếp nhận và phép tính từng bước.
            </p>
          </div>
          <span class="badge badge-primary">Chương 3</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;" id="l3-presets">
          ${Object.entries(presets)
            .map(([key, p]) => `<button class="btn btn-sm ${key === selectedPreset ? "btn-primary" : "btn-outline"}" data-k="${key}">${p.name}</button>`)
            .join("")}
        </div>
        <div class="lab-grid">
          <div class="lab-panel" style="display:flex; gap:18px; flex-wrap:wrap; justify-content:center;">
            <div>
              <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Ảnh đầu vào $5\\times 5$ (Biên dọc ở cột 3)</div>
              <div id="l3-in" class="matrix-grid" style="grid-template-columns:repeat(5, 44px);"></div>
            </div>
            <div>
              <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Kernel $3\\times 3$</div>
              <div id="l3-ker" class="matrix-grid" style="grid-template-columns:repeat(3, 44px);"></div>
            </div>
          </div>
          <div class="lab-panel">
            <div style="font-size:12.5px; font-weight:700; margin-bottom:6px;">Đầu ra $3\\times 3$ (Valid, không padding) — Nhấn ô để kiểm tra</div>
            <div id="l3-out" class="matrix-grid" style="grid-template-columns:repeat(3, 52px);"></div>
            <div id="l3-calc" style="margin-top:14px; background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:12.5px; font-family:var(--font-mono);"></div>
          </div>
        </div>
      </div>
    `;

    const renderMatrices = (mark = false) => {
      const p = presets[selectedPreset];
      const inEl = container.querySelector("#l3-in");
      const kerEl = container.querySelector("#l3-ker");
      const outEl = container.querySelector("#l3-out");
      const calcEl = container.querySelector("#l3-calc");

      inEl.innerHTML = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const inWindow = r >= activeR && r < activeR + 3 && c >= activeC && c < activeC + 3;
          inEl.innerHTML += `<div class="matrix-cell ${inWindow ? "highlight" : ""}">${input5x5[r][c]}</div>`;
        }
      }

      kerEl.innerHTML = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          kerEl.innerHTML += `<div class="matrix-cell">${p.k[r][c]}</div>`;
        }
      }

      outEl.innerHTML = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          for (let kr = 0; kr < 3; kr++) {
            for (let kc = 0; kc < 3; kc++) {
              sum += input5x5[r + kr][c + kc] * p.k[kr][kc];
            }
          }
          const val = (sum / p.div).toFixed(p.div === 1 ? 0 : 1);
          const btn = document.createElement("button");
          btn.className = `matrix-cell output ${r === activeR && c === activeC ? "highlight" : ""}`;
          btn.style.width = "52px";
          btn.style.cursor = "pointer";
          btn.textContent = val;
          btn.onclick = () => {
            activeR = r;
            activeC = c;
            renderMatrices(true);
          };
          outEl.appendChild(btn);
        }
      }

      // Detailed step-by-step for (activeR, activeC)
      const terms = [];
      let sum = 0;
      for (let kr = 0; kr < 3; kr++) {
        for (let kc = 0; kc < 3; kc++) {
          const iv = input5x5[activeR + kr][activeC + kc];
          const kv = p.k[kr][kc];
          sum += iv * kv;
          if (kv !== 0) terms.push(`(${iv}×${kv})`);
        }
      }
      calcEl.innerHTML = `
        <strong>Ô đầu ra (${activeR}, ${activeC}):</strong><br/>
        Tổng = ${terms.join(" + ")} = <strong>${sum}</strong><br/>
        ${p.div > 1 ? `Chia chuẩn hóa (${p.div}): <strong>${(sum / p.div).toFixed(2)}</strong>` : `Giá trị cuối: <strong>${sum}</strong>`}
      `;
      if (mark) onInteract();
    };

    container.querySelectorAll("#l3-presets button").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedPreset = btn.dataset.k;
        container.querySelectorAll("#l3-presets button").forEach((b) => {
          b.className = `btn btn-sm ${b.dataset.k === selectedPreset ? "btn-primary" : "btn-outline"}`;
        });
        renderMatrices(true);
      });
    });

    renderMatrices(false);
  },

  // ---------------- CHƯƠNG 4: LBP 3x3 & Harris Corner ----------------
  lab4(container, onInteract) {
    let grid = [
      [85, 92, 40],
      [78, 80, 35],
      [90, 88, 30],
    ];
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 4: Trích xuất Đặc trưng LBP $3\\times 3$ & Dò góc Harris</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Thay đổi giá trị pixel trong cửa sổ $3\\times 3$ để tính mã nhị phân cục bộ (LBP), và thử nghiệm bộ phân loại góc Harris theo $\\lambda_1, \\lambda_2$.
            </p>
          </div>
          <span class="badge badge-primary">Chương 4</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <h4 style="margin:0 0 10px;">1. Bộ tính toán LBP $3\\times 3$ (Theo chiều kim đồng hồ từ góc trên-trái)</h4>
            <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
              <div id="l4-grid" class="matrix-grid" style="grid-template-columns:repeat(3, 52px);"></div>
              <button class="btn btn-outline btn-sm" id="l4-rand">🎲 Ngẫu nhiên</button>
            </div>
            <div id="l4-lbp-out" style="margin-top:12px; background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
          </div>

          <div class="lab-panel lab-controls">
            <h4 style="margin:0 0 6px;">2. Phân loại Vùng Harris ($R = \\lambda_1\\lambda_2 - \\kappa(\\lambda_1+\\lambda_2)^2$, $\\kappa=0.04$)</h4>
            <div class="control-row">
              <label>Trị riêng $\\lambda_1$: <span id="l4-l1-val">80</span></label>
              <input type="range" id="l4-l1" min="1" max="100" value="80" />
            </div>
            <div class="control-row">
              <label>Trị riêng $\\lambda_2$: <span id="l4-l2-val">75</span></label>
              <input type="range" id="l4-l2" min="1" max="100" value="75" />
            </div>
            <div id="l4-harris-out" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
          </div>
        </div>
      </div>
    `;

    const gridEl = container.querySelector("#l4-grid");
    const lbpOut = container.querySelector("#l4-lbp-out");

    const computeLBP = (mark = false) => {
      const gc = grid[1][1];
      const coords = [
        [0, 0], [0, 1], [0, 2],
        [1, 2], [2, 2], [2, 1],
        [2, 0], [1, 0],
      ];
      const bits = coords.map(([r, c]) => (grid[r][c] >= gc ? 1 : 0));
      let dec = 0;
      bits.forEach((b, idx) => {
        dec += b * Math.pow(2, 7 - idx);
      });
      lbpOut.innerHTML = `
        <div>Ngưỡng tâm $g_c = ${gc}$ (lân cận $\\ge g_c \\rightarrow 1$, ngược lại $\\rightarrow 0$)</div>
        <div style="margin-top:6px;">Chuỗi 8-bit: <code style="font-size:14px;">${bits.join("")}</code></div>
        <div style="margin-top:4px;">Mã thập phân <strong>LBP = ${dec}</strong></div>
      `;
      if (mark) onInteract();
    };

    const renderGrid = () => {
      gridEl.innerHTML = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const inp = document.createElement("input");
          inp.type = "number";
          inp.min = 0; inp.max = 255;
          inp.value = grid[r][c];
          inp.className = "matrix-input";
          if (r === 1 && c === 1) {
            inp.style.borderColor = "var(--primary)";
            inp.style.fontWeight = "800";
          }
          inp.addEventListener("input", () => {
            grid[r][c] = Math.max(0, Math.min(255, parseInt(inp.value || "0", 10)));
            computeLBP(true);
          });
          gridEl.appendChild(inp);
        }
      }
      computeLBP(false);
    };

    container.querySelector("#l4-rand").addEventListener("click", () => {
      grid = grid.map((row) => row.map(() => Math.floor(Math.random() * 200) + 20));
      renderGrid();
      onInteract();
    });

    const l1El = container.querySelector("#l4-l1");
    const l2El = container.querySelector("#l4-l2");
    const harrisOut = container.querySelector("#l4-harris-out");
    const updateHarris = (mark = false) => {
      const l1 = parseInt(l1El.value, 10);
      const l2 = parseInt(l2El.value, 10);
      container.querySelector("#l4-l1-val").textContent = l1;
      container.querySelector("#l4-l2-val").textContent = l2;
      const k = 0.04;
      const R = l1 * l2 - k * Math.pow(l1 + l2, 2);
      let cls = "Vùng phẳng (Flat)";
      let badge = "badge-muted";
      if (l1 < 15 && l2 < 15) {
        cls = "Vùng phẳng (Flat — cả λ1, λ2 đều nhỏ)";
        badge = "badge-muted";
      } else if (R < 0) {
        cls = "Đường biên (Edge — R < 0, một λ lớn, một λ nhỏ)";
        badge = "badge-warning";
      } else if (R > 300) {
        cls = "Điểm góc (Corner — R ≫ 0, cả λ1 và λ2 đều lớn)";
        badge = "badge-success";
      } else {
        cls = "Vùng chuyển tiếp / Góc yếu";
        badge = "badge-primary";
      }
      harrisOut.innerHTML = `
        <div>Giá trị đáp ứng: <strong>R = ${R.toFixed(1)}</strong></div>
        <div style="margin-top:6px;"><span class="badge ${badge}">${cls}</span></div>
      `;
      if (mark) onInteract();
    };

    l1El.addEventListener("input", () => updateHarris(true));
    l2El.addEventListener("input", () => updateHarris(true));
    renderGrid();
    updateHarris(false);
  },

  // ---------------- CHƯƠNG 5: Gradient Descent Simulation ----------------
  lab5(container, onInteract) {
    const pts = [
      { x: 1, y: 2.8 }, { x: 2, y: 5.1 }, { x: 3, y: 6.7 }, { x: 4, y: 9.2 },
      { x: 5, y: 10.8 }, { x: 6, y: 13.1 }, { x: 7, y: 14.9 }, { x: 8, y: 17.2 },
    ];
    let w = 0.2, b = 0.0, epoch = 0;

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 5: Mô phỏng Hạ độ dốc (Gradient Descent) trên Hồi quy Tuyến tính</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Điều chỉnh tốc độ học $\\eta$ (learning rate) và chạy từng bước để quan sát đường thẳng $\\hat{y} = wx + b$ hội tụ (hoặc phân kỳ nếu $\\eta$ quá lớn!).
            </p>
          </div>
          <span class="badge badge-primary">Chương 5</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab5-canvas" width="340" height="240" class="lab-canvas"></canvas>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Tốc độ học $\\eta$ (Learning Rate): <span id="l5-lr-val">0.03</span></label>
              <input type="range" id="l5-lr" min="0.005" max="0.08" step="0.005" value="0.03" />
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="l5-step1">▶ 1 Bước</button>
              <button class="btn btn-accent btn-sm" id="l5-step10">⏩ 10 Bước</button>
              <button class="btn btn-outline btn-sm" id="l5-reset">↺ Đặt lại</button>
            </div>
            <div id="l5-stats" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("#lab5-canvas");
    const ctx = canvas.getContext("2d");
    const lrEl = container.querySelector("#l5-lr");
    const statsEl = container.querySelector("#l5-stats");

    const mse = () => {
      let s = 0;
      for (const p of pts) {
        const err = w * p.x + b - p.y;
        s += err * err;
      }
      return s / pts.length;
    };

    const stepGD = (steps) => {
      const lr = parseFloat(lrEl.value);
      for (let k = 0; k < steps; k++) {
        let dw = 0, db = 0;
        for (const p of pts) {
          const err = w * p.x + b - p.y;
          dw += (2 / pts.length) * err * p.x;
          db += (2 / pts.length) * err;
        }
        w -= lr * dw;
        b -= lr * db;
        epoch++;
      }
      draw();
      onInteract();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const pad = 28;
      const mapX = (x) => pad + (x / 9) * (canvas.width - 2 * pad);
      const mapY = (y) => canvas.height - pad - (y / 20) * (canvas.height - 2 * pad);

      // Axes
      ctx.strokeStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(pad, pad); ctx.lineTo(pad, canvas.height - pad);
      ctx.lineTo(canvas.width - pad, canvas.height - pad);
      ctx.stroke();

      // Line
      ctx.strokeStyle = "#4f46e5";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(mapX(0), mapY(b));
      ctx.lineTo(mapX(9), mapY(w * 9 + b));
      ctx.stroke();

      // Points
      ctx.fillStyle = "#0d9488";
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(mapX(p.x), mapY(p.y), 5, 0, Math.PI * 2);
        ctx.fill();
      }

      const loss = mse();
      statsEl.innerHTML = `
        <div><strong>Epoch:</strong> ${epoch}</div>
        <div><strong>Tham số:</strong> $w = ${w.toFixed(3)}$, $b = ${b.toFixed(3)}$</div>
        <div><strong>Hàm mất mát MSE:</strong> <span style="color:${loss > 100 ? "var(--danger)" : "var(--primary)"}; font-weight:700;">${loss.toFixed(3)}</span></div>
        ${loss > 200 ? `<div style="color:var(--danger); margin-top:4px;">⚠️ Đang phân kỳ! Hãy giảm $\\eta$.</div>` : ""}
      `;
    };

    lrEl.addEventListener("input", () => {
      container.querySelector("#l5-lr-val").textContent = parseFloat(lrEl.value).toFixed(3);
    });
    container.querySelector("#l5-step1").addEventListener("click", () => stepGD(1));
    container.querySelector("#l5-step10").addEventListener("click", () => stepGD(10));
    container.querySelector("#l5-reset").addEventListener("click", () => {
      w = 0.2; b = 0.0; epoch = 0;
      draw();
    });
    draw();
  },

  // ---------------- CHƯƠNG 6: K-NN Interactive Classifier ----------------
  lab6(container, onInteract) {
    const trainPts = [
      { x: 0.2, y: 0.3, c: 0 }, { x: 0.28, y: 0.22, c: 0 }, { x: 0.18, y: 0.48, c: 0 },
      { x: 0.35, y: 0.42, c: 0 }, { x: 0.42, y: 0.25, c: 0 }, { x: 0.25, y: 0.6, c: 0 },
      { x: 0.72, y: 0.78, c: 1 }, { x: 0.8, y: 0.65, c: 1 }, { x: 0.65, y: 0.85, c: 1 },
      { x: 0.85, y: 0.82, c: 1 }, { x: 0.62, y: 0.58, c: 1 }, { x: 0.75, y: 0.48, c: 1 },
    ];
    let query = { x: 0.52, y: 0.55 };
    let K = 3;

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 6: Bộ phân loại $K$ Láng giềng gần nhất ($K$-NN) trên bài toán AOI</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              <strong>Nhấn vào bất kỳ vị trí nào trên đồ thị</strong> để đặt một linh kiện kiểm tra mới và xem $K$-NN tìm láng giềng gần nhất như thế nào.
            </p>
          </div>
          <span class="badge badge-primary">Chương 6</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab6-canvas" width="340" height="260" class="lab-canvas" style="cursor:crosshair;"></canvas>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Số láng giềng $K$: <span id="l6-k-val">3</span></label>
              <input type="range" id="l6-k" min="1" max="9" step="2" value="3" />
            </div>
            <div id="l6-result" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
            <div style="font-size:12.5px; color:var(--text-muted);">
              🟢 Lớp 0: Linh kiện Đạt chuẩn &nbsp;|&nbsp; 🔴 Lớp 1: Linh kiện Lỗi (AOI) &nbsp;|&nbsp; ⭐ Điểm kiểm tra
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("#lab6-canvas");
    const ctx = canvas.getContext("2d");
    const kEl = container.querySelector("#l6-k");
    const resEl = container.querySelector("#l6-result");

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const dists = trainPts
        .map((p, i) => ({
          ...p,
          i,
          d: Math.hypot(p.x - query.x, p.y - query.y),
        }))
        .sort((a, b) => a.d - b.d);

      const neighbors = dists.slice(0, K);
      const votes0 = neighbors.filter((n) => n.c === 0).length;
      const votes1 = K - votes0;
      const pred = votes1 > votes0 ? 1 : 0;

      // Dashed lines to K nearest
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      neighbors.forEach((n) => {
        ctx.beginPath();
        ctx.moveTo(query.x * canvas.width, (1 - query.y) * canvas.height);
        ctx.lineTo(n.x * canvas.width, (1 - n.y) * canvas.height);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Train points
      trainPts.forEach((p) => {
        ctx.fillStyle = p.c === 0 ? "#16a34a" : "#dc2626";
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, (1 - p.y) * canvas.height, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      // Query point
      const qx = query.x * canvas.width, qy = (1 - query.y) * canvas.height;
      ctx.fillStyle = "#4f46e5";
      ctx.beginPath();
      ctx.arc(qx, qy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      resEl.innerHTML = `
        <div><strong>Tọa độ điểm kiểm tra:</strong> (${query.x.toFixed(2)}, ${query.y.toFixed(2)})</div>
        <div><strong>Phiếu bầu ($K=${K}$):</strong> Đạt = ${votes0} | Lỗi = ${votes1}</div>
        <div style="margin-top:6px;">
          Dự đoán: <span class="badge ${pred === 0 ? "badge-success" : "badge-warning"}">${pred === 0 ? "Lớp 0: Đạt chuẩn" : "Lớp 1: Lỗi AOI"}</span>
        </div>
      `;
    };

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      query.x = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
      query.y = Math.max(0.05, Math.min(0.95, 1 - (e.clientY - rect.top) / rect.height));
      draw();
      onInteract();
    });
    kEl.addEventListener("input", () => {
      K = parseInt(kEl.value, 10);
      container.querySelector("#l6-k-val").textContent = K;
      draw();
      onInteract();
    });
    draw();
  },

  // ---------------- CHƯƠNG 7: K-Means Clustering ----------------
  lab7(container, onInteract) {
    const colors = ["#4f46e5", "#0d9488", "#d97706", "#dc2626"];
    let K = 3;
    let pts = [];
    let centroids = [];
    let iter = 0;

    const genPoints = () => {
      pts = [];
      const centers = [[0.25, 0.72], [0.75, 0.75], [0.5, 0.25]];
      for (const [cx, cy] of centers) {
        for (let i = 0; i < 14; i++) {
          pts.push({
            x: Math.max(0.06, Math.min(0.94, cx + (Math.random() - 0.5) * 0.28)),
            y: Math.max(0.06, Math.min(0.94, cy + (Math.random() - 0.5) * 0.28)),
            c: -1,
          });
        }
      }
      initCentroids();
    };

    const initCentroids = () => {
      centroids = [];
      for (let k = 0; k < K; k++) {
        centroids.push({ x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6 });
      }
      pts.forEach((p) => (p.c = -1));
      iter = 0;
    };

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 7: Mô phỏng Thuật toán Phân cụm $K$-Means từng bước</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              Quan sát hai pha lặp: (1) Gán điểm vào tâm gần nhất và (2) Cập nhật tâm cụm để giảm hàm mục tiêu Inertia (SSE).
            </p>
          </div>
          <span class="badge badge-primary">Chương 7</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab7-canvas" width="340" height="250" class="lab-canvas"></canvas>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Số cụm $K$: <span id="l7-k-val">3</span></label>
              <input type="range" id="l7-k" min="2" max="4" step="1" value="3" />
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="l7-step">▶ Chạy 1 vòng lặp</button>
              <button class="btn btn-outline btn-sm" id="l7-new">🎲 Tạo dữ liệu mới</button>
            </div>
            <div id="l7-stats" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("#lab7-canvas");
    const ctx = canvas.getContext("2d");
    const kEl = container.querySelector("#l7-k");
    const statsEl = container.querySelector("#l7-stats");

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let sse = 0;
      pts.forEach((p) => {
        ctx.fillStyle = p.c === -1 ? "#94a3b8" : colors[p.c % colors.length];
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, (1 - p.y) * canvas.height, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (p.c !== -1) {
          const ct = centroids[p.c];
          sse += Math.pow(p.x - ct.x, 2) + Math.pow(p.y - ct.y, 2);
        }
      });

      centroids.forEach((ct, idx) => {
        const cx = ct.x * canvas.width, cy = (1 - ct.y) * canvas.height;
        ctx.fillStyle = colors[idx % colors.length];
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2;
        ctx.fillRect(cx - 7, cy - 7, 14, 14);
        ctx.strokeRect(cx - 7, cy - 7, 14, 14);
      });

      statsEl.innerHTML = `
        <div><strong>Vòng lặp:</strong> ${iter}</div>
        <div><strong>Inertia (SSE):</strong> ${iter === 0 ? "Chưa gán cụm" : sse.toFixed(4)}</div>
      `;
    };

    container.querySelector("#l7-step").addEventListener("click", () => {
      // Assign
      pts.forEach((p) => {
        let best = 0, bestD = Infinity;
        centroids.forEach((ct, k) => {
          const d = Math.hypot(p.x - ct.x, p.y - ct.y);
          if (d < bestD) { bestD = d; best = k; }
        });
        p.c = best;
      });
      // Update
      for (let k = 0; k < K; k++) {
        const mine = pts.filter((p) => p.c === k);
        if (mine.length > 0) {
          centroids[k].x = mine.reduce((s, p) => s + p.x, 0) / mine.length;
          centroids[k].y = mine.reduce((s, p) => s + p.y, 0) / mine.length;
        }
      }
      iter++;
      draw();
      onInteract();
    });

    container.querySelector("#l7-new").addEventListener("click", () => {
      genPoints();
      draw();
      onInteract();
    });

    kEl.addEventListener("input", () => {
      K = parseInt(kEl.value, 10);
      container.querySelector("#l7-k-val").textContent = K;
      initCentroids();
      draw();
      onInteract();
    });

    genPoints();
    draw();
  },

  // ---------------- CHƯƠNG 8: Activation Functions & Vanishing Gradient ----------------
  lab8(container, onInteract) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h3>🔬 Thí nghiệm 8: Hàm kích hoạt (Activation Functions) & Triệt tiêu Đạo hàm</h3>
            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:13.5px;">
              So sánh giá trị $f(z)$ và đạo hàm $f'(z)$ của Sigmoid, Tanh, ReLU để hiểu vì sao Sigmoid gây triệt tiêu đạo hàm khi $|z|$ lớn.
            </p>
          </div>
          <span class="badge badge-primary">Chương 8</span>
        </div>
        <div class="lab-grid">
          <div class="lab-panel">
            <canvas id="lab8-canvas" width="340" height="230" class="lab-canvas"></canvas>
          </div>
          <div class="lab-panel lab-controls">
            <div class="control-row">
              <label>Hàm kích hoạt:</label>
              <select id="l8-fn" style="padding:8px; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-elevated); color:var(--text);">
                <option value="sigmoid">Sigmoid: σ(z) = 1 / (1 + e^-z)</option>
                <option value="tanh">Tanh: tanh(z)</option>
                <option value="relu">ReLU: max(0, z)</option>
                <option value="leaky">Leaky ReLU (α = 0.1)</option>
              </select>
            </div>
            <div class="control-row">
              <label>Giá trị đầu vào $z$: <span id="l8-z-val">0.0</span></label>
              <input type="range" id="l8-z" min="-5" max="5" step="0.2" value="0" />
            </div>
            <div id="l8-stats" style="background:var(--bg-elevated); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:13px;"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("#lab8-canvas");
    const ctx = canvas.getContext("2d");
    const fnEl = container.querySelector("#l8-fn");
    const zEl = container.querySelector("#l8-z");
    const statsEl = container.querySelector("#l8-stats");

    const evalFn = (type, z) => {
      if (type === "sigmoid") {
        const s = 1 / (1 + Math.exp(-z));
        return { y: s, dy: s * (1 - s) };
      }
      if (type === "tanh") {
        const t = Math.tanh(z);
        return { y: t, dy: 1 - t * t };
      }
      if (type === "relu") {
        return { y: Math.max(0, z), dy: z > 0 ? 1 : 0 };
      }
      return { y: z > 0 ? z : 0.1 * z, dy: z > 0 ? 1 : 0.1 };
    };

    const draw = (mark = false) => {
      const type = fnEl.value;
      const z0 = parseFloat(zEl.value);
      container.querySelector("#l8-z-val").textContent = z0.toFixed(1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mapX = (z) => ((z + 5) / 10) * (canvas.width - 30) + 15;
      const mapY = (y) => canvas.height / 2 - y * 42;

      // Axes
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2); ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();

      // f(z) curve
      ctx.strokeStyle = "#4f46e5";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let z = -5; z <= 5; z += 0.1) {
        const { y } = evalFn(type, z);
        if (z === -5) ctx.moveTo(mapX(z), mapY(y));
        else ctx.lineTo(mapX(z), mapY(y));
      }
      ctx.stroke();

      // f'(z) curve
      ctx.strokeStyle = "#0d9488";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let z = -5; z <= 5; z += 0.1) {
        const { dy } = evalFn(type, z);
        if (z === -5) ctx.moveTo(mapX(z), mapY(dy));
        else ctx.lineTo(mapX(z), mapY(dy));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Current point
      const cur = evalFn(type, z0);
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.arc(mapX(z0), mapY(cur.y), 5, 0, Math.PI * 2);
      ctx.fill();

      statsEl.innerHTML = `
        <div><span style="color:#4f46e5; font-weight:700;">— f(z):</span> ${cur.y.toFixed(4)}</div>
        <div><span style="color:#0d9488; font-weight:700;">-- f'(z) (Đạo hàm):</span> ${cur.dy.toFixed(4)}</div>
        ${type === "sigmoid" && cur.dy < 0.05 ? `<div style="color:var(--warning); margin-top:4px;">⚠️ Đạo hàm rất nhỏ (&lt; 0.05) — dễ gây Vanishing Gradient!</div>` : ""}
      `;
      if (mark) onInteract();
    };

    fnEl.addEventListener("change", () => draw(true));
    zEl.addEventListener("input", () => draw(true));
    draw(false);
  },
};
