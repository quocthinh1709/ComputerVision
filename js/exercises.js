// Diverse Interactive Exercises per Chapter
window.CVExercises = {
  data: {
    1: [
      {
        id: "ch1_ex1",
        type: "numeric",
        title: "Tính dung lượng ảnh màu RGB chưa nén",
        prompt: "Một ảnh màu RGB 8-bit có kích thước $W = 800$, $H = 600$ pixel. Tính dung lượng thô của ảnh theo đơn vị **Kilobyte (KB)** (quy ước $1\\text{ KB} = 1024\\text{ bytes}$). Làm tròn 1 chữ số thập phân.",
        answer: 1406.3,
        tolerance: 1.0,
        hint: "Tổng số byte = W × H × 3 kênh (vì 8-bit = 1 byte/kênh). Sau đó chia cho 1024.",
        explain: "800 × 600 × 3 = 1,440,000 bytes. Chia 1024 ≈ 1406.25 KB (≈ 1406.3 KB)."
      },
      {
        id: "ch1_ex2",
        type: "order",
        title: "Sắp xếp chuỗi xử lý chuẩn của hệ thống Thị giác Máy tính (5 bước)",
        prompt: "Sắp xếp các bước sau theo đúng trình tự của một hệ thống CV Pipeline chuẩn:",
        items: [
          "1. Thu nhận ảnh (Image Acquisition)",
          "2. Tiền xử lý ảnh (Preprocessing)",
          "3. Trích xuất đặc trưng (Feature Extraction)",
          "4. Suy luận / Học máy (Inference / ML)",
          "5. Hậu xử lý & Ra quyết định (Post-processing)"
        ]
      },
      {
        id: "ch1_ex3",
        type: "match",
        title: "Ghép đôi công cụ Toán học & Ứng dụng trong CV",
        prompt: "Chọn một khái niệm ở cột trái, sau đó chọn ý nghĩa tương ứng ở cột phải:",
        pairs: [
          { left: "SVD (Phân tích giá trị suy biến)", right: "Nén ảnh hạng thấp & phân tích ma trận" },
          { left: "Định lý Bayes", right: "Cập nhật xác suất hậu nghiệm từ dữ liệu quan sát" },
          { left: "OpenCV cv2.imread()", right: "Nạp ảnh màu mặc định theo thứ tự kênh B-G-R" },
          { left: "Lượng tử hóa (Quantization)", right: "Rời rạc hóa biên độ sáng thành L = 2^b mức" }
        ]
      }
    ],
    2: [
      {
        id: "ch2_ex1",
        type: "numeric",
        title: "Tính toán tử điểm ảnh tuyến tính",
        prompt: "Cho điểm ảnh đầu vào $f(x, y) = 100$. Áp dụng biến đổi $g(x, y) = \\text{clip}(1.5 \\cdot f(x, y) + 20,\\; 0,\\; 255)$. Giá trị $g(x, y)$ bằng bao nhiêu?",
        answer: 170,
        tolerance: 0.1,
        hint: "Thay f = 100 vào 1.5 * f + 20.",
        explain: "g = 1.5 × 100 + 20 = 170 (nằm trong đoạn [0, 255])."
      },
      {
        id: "ch2_ex2",
        type: "match",
        title: "Ghép đôi Không gian màu & Phép biến đổi Hình học",
        prompt: "Ghép đúng khái niệm với đặc điểm tương ứng:",
        pairs: [
          { left: "Không gian màu HSV", right: "Tách biệt Sắc độ (Hue) khỏi Độ sáng (Value)" },
          { left: "CLAHE", right: "Cân bằng lược đồ xám cục bộ có giới hạn tương phản" },
          { left: "Biến đổi Affine", right: "Bảo toàn tính song song, cần tối thiểu 3 cặp điểm" },
          { left: "Biến đổi Homography", right: "Nắn phẳng phối cảnh 3D, cần tối thiểu 4 cặp điểm" }
        ]
      },
      {
        id: "ch2_ex3",
        type: "tf",
        title: "Đúng hay Sai: Hiệu chỉnh Gamma",
        prompt: "Khi sử dụng hiệu chỉnh Gamma $g = 255 \\cdot (f/255)^\\gamma$ với $\\gamma = 0.4 < 1$, vùng tối của ảnh sẽ được làm sáng lên rõ rệt.",
        answer: true,
        explain: "Đúng! Vì f/255 ∈ [0, 1], khi nâng lên lũy thừa γ < 1, giá trị sẽ tăng lên (đặc biệt ở vùng tối)."
      }
    ],
    3: [
      {
        id: "ch3_ex1",
        type: "numeric",
        title: "Tính kích thước ảnh đầu ra sau Tích chập 2D",
        prompt: "Cho ảnh đầu vào kích thước $32 \\times 32$, bộ lọc $5 \\times 5$, padding $P = 2$, stride $S = 1$. Chiều rộng ảnh đầu ra bằng bao nhiêu?",
        answer: 32,
        tolerance: 0,
        hint: "Dùng công thức: floor((W - K + 2P) / S) + 1.",
        explain: "(32 - 5 + 2×2) / 1 + 1 = 31 + 1 = 32 (Same Padding)."
      },
      {
        id: "ch3_ex2",
        type: "match",
        title: "Chọn bộ lọc phù hợp với loại nhiễu / tác vụ",
        prompt: "Ghép loại nhiễu hoặc tác vụ với bộ lọc tối ưu nhất:",
        pairs: [
          { left: "Nhiễu Muối tiêu (Salt & Pepper)", right: "Bộ lọc Trung vị (Median Filter)" },
          { left: "Làm mịn nhưng giữ sắc nét biên", right: "Bộ lọc Song phương (Bilateral Filter)" },
          { left: "Đạo hàm bậc 1 theo hướng", right: "Toán tử Sobel (Gx, Gy)" },
          { left: "Phân tích thành phần tần số cao/thấp", right: "Biến đổi Fourier 2D (FFT)" }
        ]
      },
      {
        id: "ch3_ex3",
        type: "tf",
        title: "Đúng hay Sai: Tích chập vs Tương quan chéo",
        prompt: "Phép Tích chập (Convolution) khác với Tương quan chéo (Cross-correlation) ở chỗ bộ lọc (kernel) phải được lật ngược 180 độ trước khi trượt.",
        answer: true,
        explain: "Đúng! Nếu kernel đối xứng (như Gaussian hay Box), kết quả hai phép toán giống hệt nhau; nhưng nếu kernel bất đối xứng (như Sobel), cần lưu ý việc lật 180°."
      }
    ],
    4: [
      {
        id: "ch4_ex1",
        type: "order",
        title: "Sắp xếp 4 giai đoạn của Thuật toán dò biên Canny",
        prompt: "Sắp xếp đúng thứ tự 4 bước cốt lõi trong Canny Edge Detector:",
        items: [
          "1. Làm mịn ảnh bằng bộ lọc Gaussian để giảm nhiễu",
          "2. Tính biên độ và hướng Gradient bằng Sobel",
          "3. Triệt tiêu cực đại không phải đỉnh (Non-Maximum Suppression - NMS)",
          "4. Lọc ngưỡng kép (Double Thresholding) & nối biên trễ (Hysteresis)"
        ]
      },
      {
        id: "ch4_ex2",
        type: "numeric",
        title: "Số chiều vector đặc tả SIFT cho 1 điểm khóa",
        prompt: "Một điểm khóa SIFT chia vùng lân cận thành lưới $4 \\times 4$ ô, mỗi ô lập histogram $8$ hướng gradient. Tổng số chiều của vector SIFT descriptor là bao nhiêu?",
        answer: 128,
        tolerance: 0,
        hint: "Nhân số ô (4 × 4) với số hướng mỗi ô (8).",
        explain: "4 × 4 × 8 = 128 chiều."
      },
      {
        id: "ch4_ex3",
        type: "match",
        title: "Ghép bộ mô tả đặc trưng với tính chất nổi bật",
        prompt: "Ghép đúng thuật toán với tính chất của nó:",
        pairs: [
          { left: "LBP (Local Binary Patterns)", right: "Bất biến với biến đổi ánh sáng đơn điệu" },
          { left: "HOG (Histogram of Oriented Gradients)", right: "Mô tả hình dáng biên cục bộ (phát hiện người)" },
          { left: "Harris Corner Detector", right: "Dựa trên trị riêng của Ma trận cấu trúc" },
          { left: "SIFT (DoG + 128D)", right: "Bất biến với cả tỷ lệ (scale) và góc xoay" }
        ]
      }
    ],
    5: [
      {
        id: "ch5_ex1",
        type: "numeric",
        title: "Một bước cập nhật Gradient Descent",
        prompt: "Cho tham số hiện tại $w = 4.0$, đạo hàm $\\frac{\\partial J}{\\partial w} = 10.0$, tốc độ học $\\eta = 0.05$. Giá trị $w_{\\text{mới}}$ sau 1 bước cập nhật bằng bao nhiêu?",
        answer: 3.5,
        tolerance: 0.01,
        hint: "w_mới = w - η × (∂J/∂w).",
        explain: "w_mới = 4.0 - 0.05 × 10.0 = 4.0 - 0.5 = 3.5."
      },
      {
        id: "ch5_ex2",
        type: "match",
        title: "Ghép kỹ thuật Điều chuẩn & Chẩn đoán mô hình",
        prompt: "Ghép khái niệm với tác dụng tương ứng:",
        pairs: [
          { left: "Ridge Regression (L2)", right: "Co nhỏ trọng số w nhưng hiếm khi triệt tiêu về 0" },
          { left: "Lasso Regression (L1)", right: "Tạo nghiệm thưa, tự động chọn lọc đặc trưng" },
          { left: "High Bias (Underfitting)", right: "Lỗi cao trên cả tập Train và tập Validation" },
          { left: "High Variance (Overfitting)", right: "Lỗi rất thấp trên Train nhưng cao trên Validation" }
        ]
      },
      {
        id: "ch5_ex3",
        type: "tf",
        title: "Đúng hay Sai: Chống rò rỉ dữ liệu (Data Leakage)",
        prompt: "Khi chuẩn hóa Z-score (StandardScaler), ta nên tính giá trị trung bình và độ lệch chuẩn trên toàn bộ tập dữ liệu trước khi chia Train/Test.",
        answer: false,
        explain: "Sai! Phải chia Train/Test trước, chỉ fit (tính mean, std) trên tập Train, sau đó dùng tham số đó để transform tập Test nhằm tránh Data Leakage."
      }
    ],
    6: [
      {
        id: "ch6_ex1",
        type: "numeric",
        title: "Tính xác suất Logistic (Sigmoid)",
        prompt: "Trong Hồi quy Logistic, nếu tổ hợp tuyến tính $z = \\mathbf{w}^T\\mathbf{x} + b = 0$, xác suất dự đoán $P(y=1 \\mid \\mathbf{x}) = \\sigma(0)$ bằng bao nhiêu?",
        answer: 0.5,
        tolerance: 0.01,
        hint: "σ(z) = 1 / (1 + e^(-z)). Thay z = 0.",
        explain: "σ(0) = 1 / (1 + e^0) = 1 / 2 = 0.5."
      },
      {
        id: "ch6_ex2",
        type: "match",
        title: "Ghép mô hình phân loại với cơ chế cốt lõi",
        prompt: "Ghép tên mô hình với nguyên lý hoạt động:",
        pairs: [
          { left: "SVM (Support Vector Machine)", right: "Tối đa hóa lề (Margin) giữa hai lớp" },
          { left: "K-NN với khoảng cách Chi-square", right: "Phù hợp để so sánh hai biểu đồ Histogram" },
          { left: "Decision Tree (ID3/CART)", right: "Phân nhánh dựa trên Entropy / Gini Impurity" },
          { left: "Random Forest (Bagging)", right: "Kết hợp nhiều cây độc lập để giảm Phương sai" }
        ]
      },
      {
        id: "ch6_ex3",
        type: "tf",
        title: "Đúng hay Sai: Siêu tham số K trong K-NN",
        prompt: "Trong thuật toán K-NN, nếu chọn K quá nhỏ (ví dụ K = 1), mô hình dễ bị nhiễu và có xu hướng Overfitting (phương sai cao).",
        answer: true,
        explain: "Đúng! K = 1 khiến ranh giới quyết định bám sát từng điểm nhiễu đơn lẻ."
      }
    ],
    7: [
      {
        id: "ch7_ex1",
        type: "order",
        title: "Sắp xếp quy trình xây dựng Từ điển Thị giác (Bag of Visual Words - BoVW)",
        prompt: "Sắp xếp đúng thứ tự các bước tạo đặc trưng BoVW:",
        items: [
          "1. Trích xuất các điểm khóa cục bộ (SIFT/ORB) từ toàn bộ tập ảnh huấn luyện",
          "2. Gom cụm toàn bộ vector mô tả bằng K-Means để tìm K tâm cụm (Visual Words)",
          "3. Ánh xạ các điểm khóa của mỗi ảnh mới về từ thị giác gần nhất",
          "4. Lập biểu đồ tần suất (Histogram) K chiều đại diện cho ảnh đó"
        ]
      },
      {
        id: "ch7_ex2",
        type: "match",
        title: "Ghép thuật toán Học không giám sát & Khái niệm",
        prompt: "Ghép đúng khái niệm với mô tả:",
        pairs: [
          { left: "K-Means", right: "Tối thiểu hóa tổng bình phương khoảng cách nội cụm (Inertia)" },
          { left: "Phương pháp Khuỷu tay (Elbow)", right: "Chọn số cụm K tối ưu dựa trên đồ thị Inertia" },
          { left: "PCA (Principal Component Analysis)", right: "Chiếu dữ liệu lên các trục phương sai cực đại" },
          { left: "Eigenfaces", right: "Ứng dụng PCA để nén và nhận diện ảnh khuôn mặt" }
        ]
      },
      {
        id: "ch7_ex3",
        type: "tf",
        title: "Đúng hay Sai: Tiền xử lý trước khi chạy PCA",
        prompt: "Trước khi tính ma trận hiệp phương sai để thực hiện PCA, ta cần trừ đi vector trung bình (mean-centering) của dữ liệu.",
        answer: true,
        explain: "Đúng! Mean-centering đảm bảo các thành phần chính đi qua gốc tọa độ của đám mây dữ liệu."
      }
    ],
    8: [
      {
        id: "ch8_ex1",
        type: "numeric",
        title: "Tính giá trị kích hoạt ReLU",
        prompt: "Cho đầu ra tuyến tính trước kích hoạt $z = -3.7$. Nếu nơ-ron sử dụng hàm kích hoạt $\\text{ReLU}(z) = \\max(0, z)$, giá trị đầu ra bằng bao nhiêu?",
        answer: 0,
        tolerance: 0,
        hint: "ReLU trả về 0 với mọi z ≤ 0.",
        explain: "max(0, -3.7) = 0."
      },
      {
        id: "ch8_ex2",
        type: "match",
        title: "Ghép khái niệm Mạng Nơ-ron & Học sâu",
        prompt: "Ghép khái niệm với vai trò tương ứng:",
        pairs: [
          { left: "Perceptron một lớp", right: "Không thể giải quyết bài toán phi tuyến XOR" },
          { left: "Back-propagation", right: "Dùng quy tắc chuỗi (Chain Rule) truyền ngược gradient" },
          { left: "ReLU", right: "Giảm thiểu hiện tượng triệt tiêu đạo hàm (Vanishing Gradient)" },
          { left: "CNN (Mạng Tích chập)", right: "Học tự động bộ lọc 2D theo kiến trúc End-to-End" }
        ]
      },
      {
        id: "ch8_ex3",
        type: "order",
        title: "Sắp xếp 1 vòng lặp huấn luyện Mạng Nơ-ron (MLP)",
        prompt: "Sắp xếp đúng trình tự một bước huấn luyện chuẩn:",
        items: [
          "1. Lan truyền thuận (Forward Pass) tính dự đoán ŷ",
          "2. Tính hàm mất mát (Loss Function) giữa ŷ và nhãn thật y",
          "3. Lan truyền ngược (Back-propagation) tính gradient ∂L/∂W",
          "4. Cập nhật trọng số W bằng thuật toán tối ưu (GD / Adam)"
        ]
      }
    ]
  },

  render(chapterId, container, solvedSet, onSolve) {
    const list = this.data[chapterId] || [];
    container.innerHTML = "";
    list.forEach((ex, idx) => {
      const card = document.createElement("div");
      card.className = "ex-card";
      const isSolved = solvedSet.has(ex.id);
      const typeLabels = {
        numeric: "Tính toán",
        match: "Ghép đôi",
        order: "Sắp xếp quy trình",
        tf: "Đúng / Sai"
      };

      card.innerHTML = `
        <div class="ex-header">
          <div>
            <span class="ex-type-tag">${typeLabels[ex.type] || "Bài tập"}</span>
            <strong style="margin-left:8px;">Bài ${idx + 1}: ${ex.title}</strong>
          </div>
          <span class="badge ${isSolved ? "badge-success" : "badge-muted"}" id="badge-${ex.id}">
            ${isSolved ? "✓ Đã hoàn thành" : "Chưa làm"}
          </span>
        </div>
        <p style="margin:6px 0 10px;">${ex.prompt}</p>
        <div id="body-${ex.id}"></div>
        <div id="fb-${ex.id}" class="ex-feedback hidden"></div>
      `;
      container.appendChild(card);

      const bodyEl = card.querySelector(`#body-${ex.id}`);
      const fbEl = card.querySelector(`#fb-${ex.id}`);
      const markDone = (msg) => {
        fbEl.className = "ex-feedback ok";
        fbEl.innerHTML = `<strong>Chính xác!</strong> ${msg}`;
        fbEl.classList.remove("hidden");
        const b = card.querySelector(`#badge-${ex.id}`);
        b.className = "badge badge-success";
        b.textContent = "✓ Đã hoàn thành";
        onSolve(ex.id);
      };

      if (ex.type === "numeric") {
        bodyEl.innerHTML = `
          <div class="ex-input-row">
            <input type="number" step="any" class="ex-input" id="in-${ex.id}" placeholder="Nhập đáp án số..." />
            <button class="btn btn-primary btn-sm" id="chk-${ex.id}">Kiểm tra</button>
            <button class="btn btn-ghost btn-sm" id="hint-${ex.id}">💡 Gợi ý</button>
          </div>
        `;
        bodyEl.querySelector(`#chk-${ex.id}`).onclick = () => {
          const val = parseFloat(bodyEl.querySelector(`#in-${ex.id}`).value);
          if (Number.isNaN(val)) {
            fbEl.className = "ex-feedback err";
            fbEl.textContent = "Vui lòng nhập một giá trị số hợp lệ.";
            fbEl.classList.remove("hidden");
            return;
          }
          if (Math.abs(val - ex.answer) <= ex.tolerance) {
            markDone(ex.explain);
          } else {
            fbEl.className = "ex-feedback err";
            fbEl.innerHTML = `Chưa chính xác. Hãy kiểm tra lại công thức hoặc nhấn <strong>Gợi ý</strong>.`;
            fbEl.classList.remove("hidden");
          }
        };
        bodyEl.querySelector(`#hint-${ex.id}`).onclick = () => {
          fbEl.className = "ex-feedback hint";
          fbEl.innerHTML = `💡 <strong>Gợi ý:</strong> ${ex.hint}`;
          fbEl.classList.remove("hidden");
        };
      } else if (ex.type === "tf") {
        bodyEl.innerHTML = `
          <div class="ex-input-row">
            <button class="btn btn-outline btn-sm" id="t-${ex.id}">✓ Đúng</button>
            <button class="btn btn-outline btn-sm" id="f-${ex.id}">✕ Sai</button>
          </div>
        `;
        const checkTF = (choice) => {
          if (choice === ex.answer) markDone(ex.explain);
          else {
            fbEl.className = "ex-feedback err";
            fbEl.innerHTML = `Chưa đúng! ${ex.explain}`;
            fbEl.classList.remove("hidden");
          }
        };
        bodyEl.querySelector(`#t-${ex.id}`).onclick = () => checkTF(true);
        bodyEl.querySelector(`#f-${ex.id}`).onclick = () => checkTF(false);
      } else if (ex.type === "order") {
        // Shuffle copy
        let current = [...ex.items].sort(() => Math.random() - 0.5);
        // Ensure not already sorted
        if (current.every((v, i) => v === ex.items[i]) && current.length > 1) {
          [current[0], current[1]] = [current[1], current[0]];
        }
        const renderOrder = () => {
          bodyEl.innerHTML = `
            <div class="order-list">
              ${current
                .map(
                  (txt, i) => `
                <div class="order-item">
                  <span>${txt.replace(/^\d+\.\s*/, "")}</span>
                  <div class="order-btns">
                    <button class="icon-btn" data-up="${i}" ${i === 0 ? "disabled" : ""} title="Lên">↑</button>
                    <button class="icon-btn" data-dn="${i}" ${i === current.length - 1 ? "disabled" : ""} title="Xuống">↓</button>
                  </div>
                </div>`
                )
                .join("")}
            </div>
            <div class="ex-input-row">
              <button class="btn btn-primary btn-sm" id="chk-${ex.id}">Kiểm tra thứ tự</button>
            </div>
          `;
          bodyEl.querySelectorAll("[data-up]").forEach((b) => {
            b.onclick = () => {
              const i = parseInt(b.dataset.up, 10);
              [current[i - 1], current[i]] = [current[i], current[i - 1]];
              renderOrder();
            };
          });
          bodyEl.querySelectorAll("[data-dn]").forEach((b) => {
            b.onclick = () => {
              const i = parseInt(b.dataset.dn, 10);
              [current[i + 1], current[i]] = [current[i], current[i + 1]];
              renderOrder();
            };
          });
          bodyEl.querySelector(`#chk-${ex.id}`).onclick = () => {
            const ok = current.every((v, i) => v === ex.items[i]);
            if (ok) markDone("Bạn đã sắp xếp chính xác toàn bộ quy trình!");
            else {
              fbEl.className = "ex-feedback err";
              fbEl.textContent = "Thứ tự chưa đúng. Hãy kiểm tra lại trình tự logic của thuật toán.";
              fbEl.classList.remove("hidden");
            }
          };
        };
        renderOrder();
      } else if (ex.type === "match") {
        const lefts = ex.pairs.map((p, i) => ({ i, text: p.left }));
        const rights = ex.pairs.map((p, i) => ({ i, text: p.right })).sort(() => Math.random() - 0.5);
        let selL = null;
        const matched = new Set();

        const renderMatch = () => {
          bodyEl.innerHTML = `
            <div class="match-grid">
              <div class="match-col">
                ${lefts
                  .map(
                    (l) => `<button class="match-item ${matched.has(l.i) ? "matched" : selL === l.i ? "selected" : ""}" data-l="${l.i}" ${matched.has(l.i) ? "disabled" : ""}>${l.text}</button>`
                  )
                  .join("")}
              </div>
              <div class="match-col">
                ${rights
                  .map(
                    (r) => `<button class="match-item ${matched.has(r.i) ? "matched" : ""}" data-r="${r.i}" ${matched.has(r.i) ? "disabled" : ""}>${r.text}</button>`
                  )
                  .join("")}
              </div>
            </div>
          `;
          bodyEl.querySelectorAll("[data-l]").forEach((b) => {
            b.onclick = () => {
              selL = parseInt(b.dataset.l, 10);
              renderMatch();
            };
          });
          bodyEl.querySelectorAll("[data-r]").forEach((b) => {
            b.onclick = () => {
              if (selL === null) return;
              const rIdx = parseInt(b.dataset.r, 10);
              if (rIdx === selL) {
                matched.add(rIdx);
                selL = null;
                fbEl.classList.add("hidden");
                renderMatch();
                if (matched.size === ex.pairs.length) {
                  markDone("Bạn đã ghép chính xác tất cả các cặp khái niệm!");
                }
              } else {
                fbEl.className = "ex-feedback err";
                fbEl.textContent = "Cặp này chưa khớp! Hãy thử lại.";
                fbEl.classList.remove("hidden");
                selL = null;
                renderMatch();
              }
            };
          });
        };
        renderMatch();
      }
    });
  }
};
