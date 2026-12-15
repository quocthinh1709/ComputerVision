// End-of-Chapter Summary Quizzes (5 questions per chapter)
window.CVQuizzes = {
  data: {
    1: [
      {
        q: "Sự khác biệt cốt lõi giữa Xử lý ảnh số (Digital Image Processing) và Thị giác máy tính (Computer Vision) là gì?",
        opts: [
          "Xử lý ảnh biến đổi ảnh-sang-ảnh (nâng chất lượng), còn Thị giác máy tính trích xuất ý nghĩa/suy luận từ ảnh",
          "Xử lý ảnh chỉ dùng cho ảnh xám, còn Thị giác máy tính chỉ dùng cho ảnh màu",
          "Thị giác máy tính không cần sử dụng đại số tuyến tính",
          "Cả hai khái niệm hoàn toàn đồng nhất"
        ],
        ans: 0,
        explain: "Xử lý ảnh số tập trung vào biến đổi đầu vào ảnh thành đầu ra ảnh (khử nhiễu, tăng tương phản), trong khi Thị giác máy tính hướng tới hiểu và suy luận ngữ nghĩa từ ảnh."
      },
      {
        q: "Khi đọc ảnh màu bằng `cv2.imread()` trong OpenCV, thứ tự các kênh màu mặc định là gì?",
        opts: ["R - G - B", "B - G - R", "H - S - V", "Y - I - Q"],
        ans: 1,
        explain: "OpenCV mặc định nạp ảnh màu theo thứ tự B-G-R (Blue - Green - Red), ngược với chuẩn R-G-B của Matplotlib/PIL."
      },
      {
        q: "Quá trình rời rạc hóa tọa độ không gian $(x, y)$ thành lưới điểm ảnh gọi là gì?",
        opts: ["Lượng tử hóa (Quantization)", "Lấy mẫu (Sampling)", "Chuẩn hóa (Normalization)", "Tích chập (Convolution)"],
        ans: 1,
        explain: "Sampling là rời rạc hóa không gian $(x, y)$, còn Quantization là rời rạc hóa biên độ cường độ sáng."
      },
      {
        q: "Trong suy luận Bayes $P(\\theta \\mid D) \\propto P(D \\mid \\theta) P(\\theta)$, đại lượng $P(\\theta)$ được gọi là gì?",
        opts: ["Hợp lý (Likelihood)", "Hậu nghiệm (Posterior)", "Tiên nghiệm (Prior)", "Bằng chứng (Evidence)"],
        ans: 2,
        explain: "$P(\\theta)$ là phân bố tiên nghiệm (Prior), thể hiện niềm tin ban đầu trước khi quan sát dữ liệu $D$."
      },
      {
        q: "Phân tích giá trị suy biến (SVD) phân rã ma trận ảnh $\\mathbf{A} \\in \\mathbb{R}^{m \\times n}$ thành dạng nào?",
        opts: ["$\\mathbf{A} = \\mathbf{U}\\mathbf{\\Sigma}\\mathbf{V}^T$", "$\\mathbf{A} = \\mathbf{L}\\mathbf{U}$", "$\\mathbf{A} = \\mathbf{Q}\\mathbf{R}$", "$\\mathbf{A} = \\mathbf{X}^T\\mathbf{X}$"],
        ans: 0,
        explain: "SVD phân rã $\\mathbf{A} = \\mathbf{U}\\mathbf{\\Sigma}\\mathbf{V}^T$, ứng dụng mạnh trong nén ảnh hạng thấp và PCA."
      }
    ],
    2: [
      {
        q: "Không gian màu nào tách biệt thông tin Sắc độ (Hue) khỏi Độ sáng (Value), rất hữu ích khi lọc màu dưới ánh sáng thay đổi?",
        opts: ["RGB", "CMYK", "HSV", "Grayscale"],
        ans: 2,
        explain: "HSV tách biệt Hue (màu sắc), Saturation (độ bão hòa) và Value (độ sáng)."
      },
      {
        q: "Trong OpenCV, dải giá trị của kênh Hue (Sắc độ) đối với ảnh 8-bit nằm trong khoảng nào?",
        opts: ["[0, 255]", "[0, 360]", "[0, 179]", "[0, 100]"],
        ans: 2,
        explain: "Để vừa trong 1 byte (0..255), OpenCV chia đôi góc Hue 0..360° thành [0, 179]."
      },
      {
        q: "Ưu điểm chính của CLAHE so với Cân bằng lược đồ xám toàn cục (Global Histogram Equalization) là gì?",
        opts: [
          "Nhanh hơn gấp 10 lần",
          "Tăng cường tương phản cục bộ và giới hạn khuếch đại nhiễu ở vùng đồng nhất",
          "Không cần chuyển sang ảnh xám",
          "Tự động xoay ảnh thẳng hàng"
        ],
        ans: 1,
        explain: "CLAHE chia ảnh thành lưới ô cục bộ và cắt ngưỡng (clip limit) histogram để tránh khuếch đại nhiễu."
      },
      {
        q: "Để xác định ma trận biến đổi Phối cảnh (Perspective / Homography) nắn phẳng một biển số xe chụp nghiêng, cần tối thiểu bao nhiêu cặp điểm mốc?",
        opts: ["2 cặp điểm", "3 cặp điểm", "4 cặp điểm", "6 cặp điểm"],
        ans: 2,
        explain: "Ma trận Homography $3\\times 3$ có 8 bậc tự do, nên cần tối thiểu 4 cặp điểm không có 3 điểm nào thẳng hàng."
      },
      {
        q: "Chuẩn hóa Z-score (Image Whitening) biến đổi phân bố cường độ sáng của ảnh về trạng thái nào?",
        opts: [
          "Trung bình 0 và phương sai (độ lệch chuẩn) 1",
          "Đoạn [0, 1]",
          "Đoạn [0, 255]",
          "Phân bố đều (Uniform)"
        ],
        ans: 0,
        explain: "Z-score: $I' = (I - \\mu) / \\sigma$ đưa ảnh về trung bình 0 và độ lệch chuẩn 1."
      }
    ],
    3: [
      {
        q: "Cho ảnh $10 \\times 10$, kernel $3 \\times 3$, padding $P = 0$, stride $S = 1$. Kích thước đầu ra là bao nhiêu?",
        opts: ["$10 \\times 10$", "$8 \\times 8$", "$9 \\times 9$", "$7 \\times 7$"],
        ans: 1,
        explain: "$(10 - 3 + 0)/1 + 1 = 8$."
      },
      {
        q: "Bộ lọc nào hiệu quả nhất để khử nhiễu Muối tiêu (Salt & Pepper) mà không làm nhòe cạnh?",
        opts: ["Box Filter", "Gaussian Filter", "Median Filter (Lọc trung vị)", "Laplacian Filter"],
        ans: 2,
        explain: "Nhiễu muối tiêu là giá trị ngoại lai (0 hoặc 255); lọc trung vị loại bỏ hoàn toàn ngoại lai mà giữ sắc nét biên."
      },
      {
        q: "Vì sao Bộ lọc Song phương (Bilateral Filter) có thể vừa làm mịn vùng phẳng vừa bảo toàn cạnh?",
        opts: [
          "Vì nó dùng 2 trọng số: khoảng cách không gian VÀ độ chênh lệch cường độ sáng",
          "Vì nó biến đổi ảnh sang miền Fourier",
          "Vì nó chỉ lọc theo hướng ngang",
          "Vì nó dùng đạo hàm bậc hai"
        ],
        ans: 0,
        explain: "Trọng số cường độ sáng giảm mạnh khi hai pixel nằm hai bên biên có độ chênh sáng lớn, nên không trộn lẫn qua biên."
      },
      {
        q: "Trong phổ biên độ Fourier 2D đã dịch tâm (`fftshift`), vùng gần tâm phổ chứa thông tin gì của ảnh?",
        opts: [
          "Nhiễu hạt và biên sắc nét (tần số cao)",
          "Thành phần nền mượt, độ sáng tổng thể (tần số thấp)",
          "Chỉ chứa thông tin màu sắc",
          "Thông tin góc xoay"
        ],
        ans: 1,
        explain: "Tâm phổ tương ứng với tần số không gian thấp (vùng trơn, nền ảnh); càng ra xa tâm là tần số cao (biên, nhiễu)."
      },
      {
        q: "Toán tử Sobel thực chất xấp xỉ phép toán giải tích nào trên ảnh?",
        opts: ["Tích phân kép", "Đạo hàm bậc nhất theo hướng X và Y", "Đạo hàm bậc hai đẳng hướng", "Phép biến đổi Logarit"],
        ans: 1,
        explain: "Sobel kết hợp làm mịn Gaussian theo một trục và lấy đạo hàm bậc nhất theo trục vuông góc."
      }
    ],
    4: [
      {
        q: "Trong thuật toán dò biên Canny, bước Triệt tiêu cực đại không phải đỉnh (NMS) có tác dụng gì?",
        opts: [
          "Làm mảnh dải biên xuống còn độ rộng 1 pixel",
          "Tăng độ dày đường biên",
          "Khử nhiễu muối tiêu",
          "Tính histogram hướng"
        ],
        ans: 0,
        explain: "NMS chỉ giữ lại các pixel có biên độ gradient cực đại dọc theo hướng gradient, giúp biên mảnh và sắc nét."
      },
      {
        q: "Đặc trưng Uniform LBP (với $P=8, R=1$) giúp ích gì so với LBP 256 mã thông thường?",
        opts: [
          "Giảm chiều histogram từ 256 xuống 59 (hoặc 10 với riu2) và tăng độ bền nhiễu",
          "Tăng số chiều lên 1024",
          "Chỉ chạy trên ảnh màu RGB",
          "Không cần tính ngưỡng tâm"
        ],
        ans: 0,
        explain: "Các mẫu đồng nhất (tối đa 2 lần chuyển bit 0↔1) chiếm phần lớn cấu trúc kết cấu tự nhiên và giúp nén gọn vector đặc trưng."
      },
      {
        q: "Trong thuật toán dò góc Harris, khi cả hai trị riêng $\\lambda_1$ và $\\lambda_2$ của ma trận cấu trúc đều lớn ($R \\gg 0$), điểm ảnh đó là gì?",
        opts: ["Vùng phẳng (Flat)", "Đường biên (Edge)", "Điểm góc (Corner)", "Điểm nhiễu"],
        ans: 2,
        explain: "Khi cả $\\lambda_1, \\lambda_2$ đều lớn, cường độ sáng thay đổi mạnh theo mọi hướng → Điểm góc."
      },
      {
        q: "Bộ mô tả HOG (Histogram of Oriented Gradients) của Dalal & Triggs thường dùng cho bài toán kinh điển nào?",
        opts: ["Phát hiện người đi bộ (Pedestrian Detection)", "Nén ảnh JPEG", "Phân đoạn màu da", "Khử nhiễu Gaussian"],
        ans: 0,
        explain: "HOG mô tả hình dáng biên cục bộ kết hợp với SVM tuyến tính là pipeline kinh điển cho phát hiện người đi bộ."
      },
      {
        q: "SIFT đạt được tính bất biến tỷ lệ (Scale Invariance) nhờ bước nào ở giai đoạn Detector?",
        opts: [
          "Tìm cực trị trong không gian tỷ lệ bằng Hiệu của các hàm Gaussian (DoG)",
          "Dùng bộ lọc Trung vị",
          "Cân bằng Histogram toàn cục",
          "Giảm chiều bằng PCA"
        ],
        ans: 0,
        explain: "SIFT xây dựng kim tự tháp Gaussian và tìm cực trị không gian-tỷ lệ trên các ảnh Difference of Gaussians (DoG)."
      }
    ],
    5: [
      {
        q: "Trong thuật toán Gradient Descent, nếu chọn tốc độ học $\\eta$ quá lớn thì điều gì có thể xảy ra?",
        opts: [
          "Hội tụ nhanh hơn và luôn đạt cực tiểu toàn cục",
          "Dao động mạnh hoặc phân kỳ (Loss tăng vọt)",
          "Đạo hàm tự động bằng 0",
          "Mô hình tự chuyển sang học không giám sát"
        ],
        ans: 1,
        explain: "Bước nhảy quá lớn khiến tham số vượt qua điểm cực tiểu và dao động hoặc phân kỳ."
      },
      {
        q: "Kỹ thuật điều chuẩn nào cộng thêm $\\lambda \\sum |w_j|$ (chuẩn $L_1$) vào hàm mất mát và có xu hướng ép nhiều trọng số về đúng 0?",
        opts: ["Ridge Regression ($L_2$)", "Lasso Regression ($L_1$)", "Ordinary Least Squares (OLS)", "Z-score"],
        ans: 1,
        explain: "Lasso ($L_1$) tạo nghiệm thưa (sparse), tự động loại bỏ các đặc trưng ít quan trọng."
      },
      {
        q: "Khi mô hình có lỗi rất thấp trên tập Train (1%) nhưng lỗi rất cao trên tập Validation (25%), mô hình đang gặp vấn đề gì?",
        opts: ["Underfitting (High Bias)", "Overfitting (High Variance)", "Data Leakage", "Vanishing Gradient"],
        ans: 1,
        explain: "Khoảng cách lớn giữa Train error và Validation error là dấu hiệu điển hình của Overfitting (High Variance)."
      },
      {
        q: "Chiến lược chia dữ liệu nào giúp đánh giá khách quan khi số lượng mẫu ảnh có hạn, bằng cách xoay vòng $K$ phần?",
        opts: ["K-Fold Cross-Validation", "Min-Max Scaling", "Mini-batch GD", "Hold-out 1 lần"],
        ans: 0,
        explain: "K-Fold Cross-Validation chia dữ liệu thành K phần, huấn luyện và kiểm thử K lần rồi lấy trung bình."
      },
      {
        q: "Sự khác biệt của Mini-batch Gradient Descent so với Batch Gradient Descent là gì?",
        opts: [
          "Cập nhật trọng số dựa trên một nhóm nhỏ mẫu (ví dụ 32 hoặc 64 mẫu) thay vì toàn bộ tập dữ liệu",
          "Không cần tính đạo hàm",
          "Chỉ dùng cho hồi quy tuyến tính",
          "Không cần tốc độ học"
        ],
        ans: 0,
        explain: "Mini-batch GD cân bằng giữa tốc độ cập nhật nhanh của SGD và độ ổn định của Batch GD."
      }
    ],
    6: [
      {
        q: "Hàm mất mát chuẩn dùng để huấn luyện Hồi quy Logistic (Binary Classification) là gì?",
        opts: ["Mean Squared Error (MSE)", "Binary Cross-Entropy (Log Loss)", "Hinge Loss", "Inertia"],
        ans: 1,
        explain: "Binary Cross-Entropy tối đa hóa hợp lý (MLE) của phân bố Bernoulli."
      },
      {
        q: "Trong SVM (Support Vector Machine), các điểm dữ liệu nằm ngay trên hai đường biên của lề (Margin) được gọi là gì?",
        opts: ["Outliers", "Support Vectors (Vectơ hỗ trợ)", "Centroids", "Leaf Nodes"],
        ans: 1,
        explain: "Chỉ các Support Vectors mới quyết định vị trí siêu phẳng phân tách tối ưu."
      },
      {
        q: "Kỹ thuật Kernel Trick (nhân RBF, Polynomial) trong SVM giúp giải quyết bài toán gì?",
        opts: [
          "Dữ liệu không khả phân tuyến tính ở không gian gốc bằng cách ánh xạ ngầm lên không gian chiều cao hơn",
          "Giảm số lượng ảnh huấn luyện",
          "Tự động gán nhãn dữ liệu",
          "Thay thế hoàn toàn bước trích xuất đặc trưng"
        ],
        ans: 0,
        explain: "Kernel Trick tính tích vô hướng trong không gian đặc trưng chiều cao mà không cần tính tường minh tọa độ ánh xạ."
      },
      {
        q: "Trong nghiên cứu tình huống công nghiệp AOI phân loại linh kiện PCB trên phần cứng nhúng/FPGA, vì sao Decision Tree thường được ưu tiên về mặt tốc độ suy luận?",
        opts: [
          "Suy luận chỉ gồm các phép so sánh ngưỡng đơn giản, độ phức tạp $O(\\text{độ sâu cây})$",
          "Vì nó dùng nhiều phép nhân ma trận lớn",
          "Vì nó cần lưu toàn bộ tập Train như K-NN",
          "Vì nó dùng hàm mũ Sigmoid ở mọi nút"
        ],
        ans: 0,
        explain: "Cây quyết định nông chuyển thành các câu lệnh if-else / bộ so sánh số học rất nhanh trên MCU và FPGA."
      },
      {
        q: "Random Forest kết hợp nhiều cây quyết định theo cơ chế nào để giảm phương sai (Overfitting)?",
        opts: ["Bagging (lấy mẫu Bootstrap + chọn ngẫu nhiên tập con đặc trưng)", "Gradient Descent", "PCA", "K-Means"],
        ans: 0,
        explain: "Random Forest dùng Bagging kết hợp ngẫu nhiên đặc trưng tại mỗi nút chia để giảm tương quan giữa các cây."
      }
    ],
    7: [
      {
        q: "Thuật toán $K$-Means thuộc nhóm học máy nào?",
        opts: ["Học có giám sát (Supervised)", "Học không giám sát (Unsupervised)", "Học tăng cường (Reinforcement)", "Học bán giám sát"],
        ans: 1,
        explain: "$K$-Means chỉ sử dụng dữ liệu đầu vào $\\mathbf{X}$ mà không cần nhãn $y$."
      },
      {
        q: "Trong $K$-Means của OpenCV, cờ `cv2.KMEANS_PP_CENTERS` (K-Means++) có tác dụng gì?",
        opts: [
          "Khởi tạo các tâm cụm ban đầu phân tán hợp lý để tránh hội tụ vào cực tiểu địa phương xấu",
          "Tự động chọn $K$ mà không cần nhập",
          "Chuyển ảnh sang không gian HSV",
          "Giảm chiều dữ liệu bằng SVD"
        ],
        ans: 0,
        explain: "K-Means++ chọn các tâm ban đầu cách xa nhau theo xác suất tỷ lệ bình phương khoảng cách."
      },
      {
        q: "Trong Phân tích Thành phần Chính (PCA), các trục thành phần chính (Principal Components) thực chất là gì?",
        opts: [
          "Các vector riêng của ma trận hiệp phương sai $\\mathbf{\\Sigma}$ ứng với các trị riêng lớn nhất",
          "Các tâm cụm của K-Means",
          "Các điểm biên Canny",
          "Các trọng số của Perceptron"
        ],
        ans: 0,
        explain: "Trị riêng $\\lambda_k$ chính là phương sai giữ lại dọc theo hướng vector riêng $\\mathbf{u}_k$."
      },
      {
        q: "Ứng dụng kinh điển của PCA trong nhận diện khuôn mặt được gọi là gì?",
        opts: ["Eigenfaces", "Support Vectors", "Bag of Words", "SIFT Keypoints"],
        ans: 0,
        explain: "Mỗi vector riêng của tập ảnh khuôn mặt có dạng giống một 'khuôn mặt ma' nên gọi là Eigenface."
      },
      {
        q: "Trong bài toán phân đoạn màu bằng $K$-Means ($K=4$), mỗi pixel ảnh màu $H \\times W \\times 3$ được trải phẳng thành vector mấy chiều?",
        opts: ["1 chiều", "3 chiều $(R, G, B)$", "4 chiều", "128 chiều"],
        ans: 1,
        explain: "Ảnh được reshape thành ma trận $(H \\times W, 3)$ để phân cụm trong không gian màu 3 chiều."
      }
    ],
    8: [
      {
        q: "Vì sao mạng Perceptron một lớp không thể học được hàm logic XOR?",
        opts: [
          "Vì 4 điểm của XOR không khả phân tuyến tính (không thể tách bằng một đường thẳng)",
          "Vì Perceptron chỉ nhận đầu vào số thực",
          "Vì tốc độ học quá nhỏ",
          "Vì thiếu dữ liệu"
        ],
        ans: 0,
        explain: "Bài toán XOR đòi hỏi ít nhất một tầng ẩn phi tuyến (MLP) để tạo ranh giới phi tuyến."
      },
      {
        q: "Thuật toán Lan truyền ngược (Back-propagation) dựa trên quy tắc toán học nào để tính gradient cho các tầng ẩn sâu?",
        opts: ["Quy tắc chuỗi (Chain Rule) của đạo hàm hàm hợp", "Định lý Bayes", "Phân tích SVD", "Phép biến đổi Fourier"],
        ans: 0,
        explain: "Back-propagation áp dụng Chain Rule truyền ngược sai số từ tầng ra về các tầng trước."
      },
      {
        q: "Hiện tượng Triệt tiêu đạo hàm (Vanishing Gradient) dễ xảy ra nhất khi dùng hàm kích hoạt nào cho mạng sâu?",
        opts: ["ReLU", "Leaky ReLU", "Sigmoid (vì $\\max \\sigma'(z) = 0.25$)", "Linear"],
        ans: 2,
        explain: "Đạo hàm Sigmoid tối đa chỉ là 0.25 và tiến về 0 khi $|z|$ lớn; nhân liên tiếp qua nhiều tầng làm gradient tắt dần."
      },
      {
        q: "Ưu điểm mang tính cách mạng của Mạng Nơ-ron Tích chập (CNN) so với quy trình CV truyền thống là gì?",
        opts: [
          "Học tự động cả bộ lọc trích xuất đặc trưng và bộ phân loại theo kiến trúc đầu–cuối (End-to-End)",
          "Không cần dữ liệu huấn luyện",
          "Chỉ có 1 tầng duy nhất",
          "Không sử dụng phép tích chập"
        ],
        ans: 0,
        explain: "CNN tự động học các kernel 2D phân cấp từ cạnh/góc đến bộ phận vật thể thay vì thiết kế thủ công như HOG/SIFT."
      },
      {
        q: "Trong mạng MLP phân loại 10 chữ số viết tay (0..9), tầng đầu ra thường dùng hàm kích hoạt nào để cho ra phân bố xác suất?",
        opts: ["ReLU", "Softmax", "Step Function", "Tanh"],
        ans: 1,
        explain: "Softmax chuẩn hóa logits thành vector xác suất dương có tổng bằng 1 trên 10 lớp."
      }
    ]
  },

  render(chapterId, container, savedResult, onSubmitQuiz) {
    const questions = this.data[chapterId] || [];
    const answers = new Array(questions.length).fill(null);

    container.innerHTML = `
      <div class="quiz-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid var(--border);">
          <div>
            <h3 style="margin:0;">📝 Bài trắc nghiệm tổng kết Chương ${chapterId}</h3>
            <p style="margin:4px 0 0; font-size:13px; color:var(--text-secondary);">
              Gồm ${questions.length} câu hỏi tổng hợp lý thuyết, công thức và thực hành.
            </p>
          </div>
          ${
            savedResult
              ? `<span class="badge badge-success">Điểm cao nhất: ${savedResult.bestScore}/${questions.length} (${Math.round((savedResult.bestScore / questions.length) * 100)}%)</span>`
              : `<span class="badge badge-muted">Chưa làm bài</span>`
          }
        </div>
        <div id="quiz-questions"></div>
        <div style="margin-top:18px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <button class="btn btn-primary" id="btn-submit-quiz">Nộp bài & Chấm điểm</button>
          <button class="btn btn-outline hidden" id="btn-retry-quiz">Làm lại bài</button>
          <div id="quiz-score-banner" style="font-weight:700; font-size:15px;"></div>
        </div>
      </div>
    `;

    const qWrap = container.querySelector("#quiz-questions");

    const renderQuestions = (submitted = false) => {
      qWrap.innerHTML = questions
        .map((q, qi) => {
          return `
            <div class="quiz-q">
              <div class="quiz-q-title">Câu ${qi + 1}: ${q.q}</div>
              <div class="quiz-opts">
                ${q.opts
                  .map((opt, oi) => {
                    let cls = "";
                    if (submitted) {
                      if (oi === q.ans) cls = "correct";
                      else if (answers[qi] === oi && oi !== q.ans) cls = "wrong";
                    }
                    return `
                      <label class="quiz-opt ${cls}">
                        <input type="radio" name="q_${chapterId}_${qi}" value="${oi}" ${answers[qi] === oi ? "checked" : ""} ${submitted ? "disabled" : ""} />
                        <span>${opt}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
              ${
                submitted
                  ? `<div class="quiz-explain"><strong>Giải thích:</strong> ${q.explain}</div>`
                  : ""
              }
            </div>
          `;
        })
        .join("");

      if (!submitted) {
        qWrap.querySelectorAll("input[type=radio]").forEach((inp) => {
          inp.addEventListener("change", () => {
            const parts = inp.name.split("_");
            const qi = parseInt(parts[2], 10);
            answers[qi] = parseInt(inp.value, 10);
          });
        });
      }
      if (window.renderMathInElement) {
        window.renderMathInElement(qWrap, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }
    };

    renderQuestions(false);

    const submitBtn = container.querySelector("#btn-submit-quiz");
    const retryBtn = container.querySelector("#btn-retry-quiz");
    const banner = container.querySelector("#quiz-score-banner");

    submitBtn.onclick = () => {
      if (answers.some((a) => a === null)) {
        banner.style.color = "var(--danger)";
        banner.textContent = "Vui lòng chọn đáp án cho tất cả các câu trước khi nộp!";
        return;
      }
      let score = 0;
      questions.forEach((q, i) => {
        if (answers[i] === q.ans) score++;
      });
      const pct = Math.round((score / questions.length) * 100);
      banner.style.color = pct >= 60 ? "var(--success)" : "var(--warning)";
      banner.textContent = `Kết quả: ${score}/${questions.length} câu đúng (${pct}%)`;
      submitBtn.classList.add("hidden");
      retryBtn.classList.remove("hidden");
      renderQuestions(true);
      onSubmitQuiz(score, questions.length);
    };

    retryBtn.onclick = () => {
      answers.fill(null);
      banner.textContent = "";
      submitBtn.classList.remove("hidden");
      retryBtn.classList.add("hidden");
      renderQuestions(false);
    };
  }
};
