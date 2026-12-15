# GIÁO TRÌNH THỊ GIÁC MÁY TÍNH CƠ BẢN
**ĐẠI HỌC QUỐC GIA TP. HỒ CHÍ MINH — TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN — KHOA ĐIỆN TỬ – VIỄN THÔNG**

---

## LỜI NÓI ĐẦU

Thị giác máy tính (*computer vision*) là lĩnh vực khoa học và kỹ thuật cốt lõi nằm tại giao điểm của xử lý tín hiệu số đa chiều, quang điện tử, học máy thống kê và trí tuệ nhân tạo (*artificial intelligence*). Từ các hệ thống kiểm tra quang học tự động (*automated optical inspection – AOI*) trên dây chuyền sản xuất vi mạch bán dẫn, hệ thống hỗ trợ lái xe nâng cao (*ADAS*), phân tích hình ảnh y sinh (*MRI, CT, X-quang*), cho đến các thiết bị bay tự hành và hệ thống nhận diện sinh trắc học thời gian thực, thị giác máy tính cung cấp năng lực thu nhận, trích xuất đặc trưng định lượng và suy luận ngữ nghĩa từ dữ liệu bức xạ hai chiều và ba chiều.

Giáo trình **Thị giác máy tính cơ bản** được biên soạn phục vụ công tác giảng dạy và học tập cho sinh viên ngành Điện tử – Viễn thông và các ngành kỹ thuật liên quan tại **Khoa Điện tử – Viễn thông, Trường Đại học Khoa học Tự nhiên, Đại học Quốc gia TP. Hồ Chí Minh**. Định hướng xuyên suốt của giáo trình là trang bị cho người học nền tảng toán học chuẩn xác — giúp sinh viên không chỉ sử dụng thành thạo các thư viện phần mềm hiện đại mà còn thấu hiểu bản chất giải tích, đại số và thống kê bên dưới từng toán tử xử lý ảnh, từng bộ mô tả đặc trưng và từng kiến trúc học máy, từ đó đủ năng lực thiết kế, tối ưu hóa và triển khai thuật toán lên cả hệ thống máy tính đa dụng lẫn nền tảng phần cứng nhúng (vi điều khiển, DSP, FPGA/ASIC).

### Cấu trúc và tiến trình sư phạm của giáo trình

Nội dung giáo trình được tổ chức thành **4 phần** gồm **8 chương** và **2 phụ lục**, tuân thủ chặt chẽ tiến trình xử lý tín hiệu thị giác tiêu chuẩn (*computer vision pipeline*):

- **PHẦN I – CƠ SỞ TOÁN HỌC, BIỂU DIỄN VÀ XỬ LÝ ẢNH SỐ (Chương 1 – Chương 3):**
  - **Chương 1** trình bày nguyên lý quang học – số hóa trong quá trình hình thành ảnh (*sampling & quantization*), chuỗi xử lý 5 bước của hệ thống thị giác máy tính, cùng hai trụ cột toán học nền tảng là **đại số tuyến tính** (vector, ma trận, tensor, trị riêng – vector riêng, phân tích giá trị suy biến SVD) và **lý thuyết xác suất – thống kê** (định lý Bayes, các phân bố Bernoulli, Categorical, Gaussian, phân bố liên hợp và các phương pháp ước lượng tham số MLE, MAP, suy luận Bayesian toàn diện).
  - **Chương 2** khảo sát các mô hình **không gian màu** (RGB, CMYK, HSV, YIQ), các **toán tử biến đổi điểm ảnh** (biến đổi tuyến tính, hiệu chỉnh phi tuyến gamma, kéo giãn tương phản, chuẩn hóa làm trắng dữ liệu), kỹ thuật **cân bằng lược đồ xám toàn cục và cục bộ thích ứng (CLAHE)**, cùng các phép **biến đổi hình học** (tịnh tiến, xoay, thu phóng, biến đổi affine và biến đổi phối cảnh perspective/homography).
  - **Chương 3** đi sâu vào lý thuyết xử lý tín hiệu ảnh hai chiều thông qua **phép tích chập 2D** (*2D convolution*, mở rộng biên *padding*, bước trượt *stride*), các bộ lọc làm mịn và khử nhiễu tuyến tính/phi tuyến (**Box, Gaussian, Median, Bilateral, Wavelet**), các toán tử đạo hàm không gian (**Sobel, Laplacian, làm sắc nét ảnh**) và phân tích ảnh trên miền tần số bằng **biến đổi Fourier hai chiều (DFT/FFT)**.

- **PHẦN II – TRÍCH XUẤT VÀ MÔ TẢ ĐẶC TRƯNG THỊ GIÁC (Chương 4):**
  - **Chương 4** giải quyết bài toán chuyển đổi ma trận điểm ảnh thô nhiều dư thừa thành các vector đặc tả súc tích và bền vững trước biến thiên môi trường. Tiến trình đi từ đặc trưng thống kê toàn cục (**histogram**), đặc trưng kết cấu cục bộ bất biến chiếu sáng (**LBP**), đặc trưng đường biên và cấu trúc hình dáng (**dò biên Canny**, **biểu đồ hướng gradient HOG**), đến các bộ dò góc và mô tả điểm khóa bất biến tỷ lệ – góc xoay (**dò góc Harris**, **biến đổi SIFT**).

- **PHẦN III – HỌC MÁY TRONG THỊ GIÁC MÁY TÍNH (Chương 5 – Chương 7):**
  - **Chương 5** thiết lập cầu nối từ không gian vector đặc trưng $\mathbf{x} \in \mathbb{R}^d$ sang các mô hình học máy; trình bày thuật toán tối ưu hóa lặp **hạ độ dốc (gradient descent)** với các chế độ Batch, Stochastic và Mini-batch, mô hình **hồi quy tuyến tính** cùng kỹ thuật điều chuẩn **Ridge ($L_2$)** và **Lasso ($L_1$)**, chiến lược thẩm định dữ liệu chống rò rỉ (*data leakage*), hệ thống độ đo đánh giá và chẩn đoán cân bằng **độ chệch – phương sai** (*bias–variance tradeoff*).
  - **Chương 6** phân tích bốn họ mô hình phân loại kinh điển: **hồi quy logistic**, **$K$ láng giềng gần nhất ($K$-NN)** với độ đo Euclid và Chi-square ($\chi^2$), **máy vectơ hỗ trợ (SVM)** với nguyên lý tối ưu lề cực đại và kỹ thuật hàm nhân (*kernel trick*), **cây quyết định** và các mô hình học quần thể (**Bagging/Random Forest, Boosting**); đồng thời tích hợp **nghiên cứu tình huống công nghiệp (AOI)** phân loại linh kiện dán SMD trên bo mạch PCB hướng tới triển khai thời gian thực trên vi xử lý nhúng và FPGA.
  - **Chương 7** trình bày các thuật toán **học không giám sát**: phân cụm **$K$-Means** (ứng dụng phân đoạn màu, lượng tử hóa vector và xây dựng *từ điển thị giác – BoVW*) và giảm chiều dữ liệu bằng **phân tích thành phần chính (PCA)** (giải quyết lời nguyền số chiều, nén đặc trưng HOG/SIFT và nhận diện khuôn mặt bằng *Eigenfaces*).

- **PHẦN IV – MẠNG NƠ-RON NHÂN TẠO VÀ HỌC SÂU CƠ BẢN (Chương 8):**
  - **Chương 8** trình bày sự phát triển từ mô hình nơ-ron **McCulloch–Pitts**, mạng **Perceptron một lớp** và giới hạn khả phân tuyến tính trên bài toán XOR, đến mạng **Perceptron đa lớp (MLP)** với thuật toán **lan truyền ngược sai số (*back-propagation*)**, phân tích định lượng hiện tượng triệt tiêu đạo hàm (*vanishing gradient*) trong **mạng nơ-ron sâu (DNN)**, và khép lại bằng mục cầu nối sang **mạng nơ-ron tích chập (CNN)** — nơi phép tích chập 2D (Chương 3), trích xuất đặc trưng phân cấp (Chương 4) và tối ưu hóa đạo hàm ngược hội tụ thành kiến trúc học biểu diễn đầu–cuối (*end-to-end*) thống nhất.

- **PHỤ LỤC A & PHỤ LỤC B:** Cung cấp lời giải chi tiết cho toàn bộ câu hỏi và bài tập của 8 chương cùng bảng đối chiếu thuật ngữ khoa học Anh – Việt và tóm tắt các hàm thư viện Python/OpenCV/Scikit-learn.

### Quy ước ký hiệu toán học xuyên suốt giáo trình

| Ký hiệu | Ý nghĩa toán học và quy ước biểu diễn |
| :--- | :--- |
| $I(x, y)$ hoặc $f(i, j)$ | Cường độ sáng của ảnh hai chiều tại tọa độ không gian $(x, y)$ hoặc chỉ số hàng – cột $(i, j)$. |
| $W, H, C$ | Chiều rộng (*width*), chiều cao (*height*) tính theo pixel và số kênh màu (*channels*) của ảnh. |
| $L$ | Tổng số mức lượng tử hóa cường độ sáng (với ảnh chuẩn 8-bit: $L = 256$, miền giá trị $[0, 255]$). |
| $\mathbf{x} = [x_1, x_2, \dots, x_d]^T \in \mathbb{R}^d$ | Vector cột đặc trưng $d$ chiều trích xuất từ một ảnh hoặc một vùng ảnh quan tâm (ROI). |
| $\mathbf{X} \in \mathbb{R}^{N \times d}$ | Ma trận thiết kế dữ liệu gồm $N$ mẫu ảnh, trong đó hàng thứ $i$ là vector chuyển vị $\mathbf{x}_i^T$. |
| $\|\mathbf{v}\|_1, \|\mathbf{v}\|_2$ | Chuẩn Manhattan ($L_1$-norm: $\sum_j |v_j|$) và chuẩn Euclid ($L_2$-norm: $\sqrt{\sum_j v_j^2}$) của vector $\mathbf{v}$. |
| $p(X), p(X, Y), p(Y \mid X)$ | Phân bố xác suất biên, xác suất kết hợp và xác suất có điều kiện (hậu nghiệm Bayes). |
| $\nabla_{\mathbf{w}} J(\mathbf{w})$ | Vector đạo hàm riêng (gradient) của hàm mục tiêu/hàm mất mát $J$ theo vector tham số $\mathbf{w}$. |

---

# PHẦN I: CƠ SỞ TOÁN HỌC, BIỂU DIỄN VÀ XỬ LÝ ẢNH SỐ

---

# CHƯƠNG 1: TỔNG QUAN VÀ CƠ SỞ TOÁN HỌC CỦA THỊ GIÁC MÁY TÍNH

> [!IMPORTANT]
> **Mục tiêu học tập Chương 1:**
> - Trình bày được khái niệm, mục tiêu cốt lõi, phân loại các bài toán nền tảng và phân biệt rõ ranh giới giữa xử lý ảnh số (*digital image processing*) với thị giác máy tính (*computer vision*).
> - Giải thích được nguyên lý vật lý – số hóa của quá trình hình thành ảnh (*Sampling* và *Quantization*), cách biểu diễn ảnh dưới dạng ma trận/tensor và quy trình 5 bước của một hệ thống thị giác máy tính.
> - Vận dụng được các công cụ **đại số tuyến tính** (Vector, Ma trận, Tensor, trị riêng & vector riêng, phân tích giá trị suy biến SVD) vào bài toán biểu diễn và biến đổi dữ liệu ảnh.
> - Vận dụng được bộ khung **xác suất và suy luận thống kê** (định lý Bayes, các phân bố Bernoulli, Categorical, Gaussian, phân bố liên hợp Beta/Dirichlet và các phương pháp ước lượng tham số MLE, MAP, Full Bayesian) để mô hình hóa sự bất định trong dữ liệu thị giác.
> - Thao tác thành thạo các phép đọc, ghi, truy xuất điểm ảnh, cắt vùng quan tâm (ROI) và biến đổi ma trận ảnh cơ bản bằng ngôn ngữ Python với thư viện **NumPy** và **OpenCV**.

---

## 1.1. Tổng quan về thị giác máy tính

Trong các hệ thống kỹ thuật hiện đại — từ phương tiện tự hành có khả năng nhận biết người đi bộ trong điều kiện chiếu sáng phức tạp đến thiết bị kiểm tra quang học tự động (AOI) phát hiện khuyết tật vi mô trên bo mạch bán dẫn trong thời gian thực — bài toán cốt lõi là trích xuất thông tin định lượng và ngữ nghĩa từ tín hiệu bức xạ hai chiều. Những năng lực tự động hóa này được xây dựng trên nền tảng các mô hình toán học, xử lý tín hiệu số và học máy thống kê nhằm tái tạo chức năng tri nhận thị giác trên máy tính và hệ thống nhúng.

### 1.1.1. Khái niệm và mục tiêu cốt lõi

**Thị giác máy tính (*computer vision – CV*)** là một chuyên ngành khoa học thuộc lĩnh vực trí tuệ nhân tạo (*artificial intelligence*) và khoa học máy tính (*computer science*), nghiên cứu các mô hình toán học và thuật toán cho phép máy tính thu nhận, xử lý, phân tích và **hiểu nội dung ngữ nghĩa** từ dữ liệu thị giác như hình ảnh kỹ thuật số, chuỗi video hoặc đám mây điểm ba chiều.

- **Mục tiêu cốt lõi:** Xây dựng các hệ thống tự động có khả năng tái tạo và mở rộng chức năng của hệ thống thị giác con người — từ việc phát hiện đối tượng, ước lượng hình học không gian, theo dõi chuyển động cho đến suy luận ngữ cảnh để phục vụ việc ra quyết định tự động.
- **Động lực thực tiễn:** Trong kỷ nguyên chuyển đổi số và Internet vạn vật (*IoT*), hàng tỷ bức ảnh và luồng video được sinh ra mỗi ngày từ thiết bị di động, camera giám sát, vệ tinh viễn thám và thiết bị y sinh. Thị giác máy tính cung cấp lời giải định lượng để khai thác khối lượng dữ liệu phi cấu trúc quy mô lớn này với tốc độ, độ chính xác và tính khách quan vượt qua giới hạn sinh lý của mắt người.

> [!NOTE]
> **Phân biệt xử lý ảnh số (*digital image processing*) và thị giác máy tính (*computer vision*):**
> - **Xử lý ảnh số** tập trung vào các phép biến đổi có **đầu vào là ảnh và đầu ra cũng là ảnh** (*image-to-image*), chẳng hạn như khử nhiễu, tăng cường độ tương phản, cân bằng màu sắc hoặc nén ảnh.
> - **Thị giác máy tính** hướng tới các phép suy luận có **đầu vào là ảnh/video nhưng đầu ra là thông tin ngữ nghĩa hoặc quyết định hành động** (*image-to-symbolic description/decision*), chẳng hạn như nhãn lớp đối tượng, tọa độ hộp bao 3D, hoặc tín hiệu kích hoạt phanh khẩn cấp. Xử lý ảnh đóng vai trò là tầng tiền xử lý thiết yếu bên trong hệ thống thị giác máy tính.

### 1.1.2. Các bài toán cốt lõi của thị giác máy tính

Để máy tính hiểu được một khung cảnh phức tạp, bài toán thị giác thường được phân rã theo mức độ chi tiết không gian tăng dần thành bốn tác vụ cơ bản:

1. **Phân loại đối tượng (*image / object classification*):** Gán toàn bộ bức ảnh (hoặc vùng ảnh chứa một vật thể) vào một nhãn danh mục tổng quát trong tập lớp xác định trước (ví dụ: xác định ảnh chụp thuộc lớp *"Chó"*, *"Mèo"* hay *"Ô tô"*).
2. **Phát hiện đối tượng (*object detection*):** Định vị không gian các vật thể xuất hiện trong ảnh, thường biểu diễn bằng các hộp bao chữ nhật (*bounding boxes*) xác định bởi bộ tọa độ $(x, y, w, h)$ kèm độ tin cậy dự đoán.
3. **Nhận diện đối tượng (*object recognition / identification*):** Ở mức độ ngữ nghĩa sâu hơn, hệ thống không chỉ xác định lớp vật thể và vị trí mà còn định danh cụ thể từng cá thể hoặc trạng thái chi tiết của đối tượng trong khung cảnh (ví dụ: nhận diện danh tính nhân viên qua khuôn mặt hoặc đọc biển kiểm soát phương tiện).
4. **Phân đoạn ảnh (*image segmentation*):** Phân loại ở cấp độ từng điểm ảnh (*pixel-level*), xác định chính xác tập hợp điểm ảnh nào thuộc về đường viền và bề mặt đối tượng, tách biệt hoàn toàn vật thể khỏi phông nền (*Semantic Segmentation* phân tách theo lớp ngữ nghĩa; *Instance Segmentation* phân tách riêng từng cá thể cùng lớp).

### 1.1.3. Các lĩnh vực ứng dụng tiêu biểu

Bảng 1.1 tổng hợp các ứng dụng trọng điểm của thị giác máy tính trong công nghiệp, đời sống và nghiên cứu khoa học.

**Bảng 1.1:** Các lĩnh vực ứng dụng tiêu biểu của thị giác máy tính

| Lĩnh vực | Ứng dụng tiêu biểu | Giá trị kỹ thuật và kinh tế – xã hội |
| :--- | :--- | :--- |
| **Y sinh & Chăm sóc sức khỏe** | Phân tích ảnh cộng hưởng từ (MRI), cắt lớp vi tính (CT), X-quang, tiêu bản mô bệnh học. | Phát hiện sớm khối u, khoanh vùng tổn thương tự động, hỗ trợ định vị phẫu thuật chính xác cao. |
| **Giao thông thông minh** | Xe tự hành (*autonomous vehicles*), hệ thống hỗ trợ lái ADAS, giám sát luồng giao thông. | Nhận diện làn đường, biển báo, người đi bộ và chướng ngại vật theo thời gian thực để đảm bảo an toàn. |
| **Sản xuất công nghiệp** | Kiểm tra quang học tự động (*automated optical inspection – AOI*) trên dây chuyền lắp ráp. | Phát hiện khuyết tật vi mô trên bo mạch PCB, bề mặt kim loại, dệt may với tốc độ hàng trăm sản phẩm/phút. |
| **An ninh & Sinh trắc học** | Nhận diện khuôn mặt, mống mắt, phân tích hành vi bất thường và truy vấn video (*video tagging*). | Tự động hóa kiểm soát ra vào, rút ngắn thời gian rà soát hàng nghìn giờ dữ liệu giám sát xuống vài giây. |
| **Nông nghiệp chính xác** | Thiết bị bay không người lái (*UAV/drone*) đa phổ giám sát sinh trưởng cây trồng. | Khoanh vùng sâu bệnh trên diện rộng, tối ưu hóa định lượng phân bón, nước tưới và thuốc bảo vệ thực vật. |
| **Địa chất & Năng lượng** | Phân tích ảnh viễn thám và địa chấn ba chiều; kiểm tra đường dây cao thế bằng Drone. | Rút ngắn thời gian khảo sát mỏ khoáng sản; phát hiện vết nứt, ăn mòn công trình ở vị trí nguy hiểm thay con người. |
| **Hỗ trợ nhân văn** | Đọc chuyển động môi tự động (*automated lip reading*), thiết bị dẫn đường thị giác. | Chuyển đổi cử động khuôn mặt thành văn bản/âm thanh, hỗ trợ người khiếm thính và khiếm thị giao tiếp xã hội. |

---

## 1.2. Quá trình hình thành ảnh số và chuỗi xử lý thị giác máy tính

### 1.2.1. Nguyên lý quang học và số hóa tín hiệu ảnh

Quá trình hình thành ảnh (*image formation / imaging*) là phép chiếu thế giới vật lý ba chiều (3D) liên tục lên một mặt phẳng ảnh hai chiều (2D), tiếp nối bởi quá trình chuyển đổi tương tự – số (*analog-to-digital conversion*) để máy tính có thể lưu trữ và tính toán:

1. **Thành phần phần cứng thu nhận:**
   - **Hệ thống thấu kính quang học (*optical lenses*):** Thu nhận và hội tụ các tia sáng phản xạ từ bề mặt vật thể 3D trong khung cảnh lên mặt phẳng tiêu của cảm biến.
   - **Ma trận cảm biến quang điện (*CCD / CMOS sensor*):** Đóng vai trò tương tự "võng mạc điện tử", gồm hàng triệu tế bào quang điện chuyển đổi năng lượng dòng hạt ánh sáng (*photons*) thành điện áp tương tự tỷ lệ với cường độ bức xạ tới.

2. **Hai công đoạn số hóa cốt lõi:** Để chuyển hàm cường độ sáng liên tục $f_c(x, y)$ thành ảnh số rời rạc $I(i, j)$, bộ chuyển đổi thực hiện tuần tự hai phép rời rạc hóa (Bảng 1.2 và Hình 1.1):

**Bảng 1.2:** Hai công đoạn số hóa trong quá trình hình thành ảnh kỹ thuật số

| Công đoạn số hóa | Bản chất toán học – kỹ thuật | Thông số chất lượng quyết định |
| :--- | :--- | :--- |
| **Lấy mẫu không gian (*spatial sampling*)** | Rời rạc hóa miền tọa độ không gian liên tục $(x, y)$ thành lưới điểm đều kích thước $H \times W$. | Quyết định **Độ phân giải không gian (*spatial resolution*)**. Tần số lấy mẫu cao giúp bảo toàn chi tiết hình học sắc nét, tránh hiện tượng răng cưa (*aliasing*). |
| **Lượng tử hóa biên độ (*intensity quantization*)** | Ánh xạ giá trị điện áp cường độ sáng liên tục tại mỗi mẫu về một tập hữu hạn $L = 2^b$ mức số nguyên rời rạc. | Quyết định **Độ sâu bit / Số mức xám (*bit depth / intensity levels*)**. Với chuẩn $b = 8$ bit ($L = 256$, dải $[0, 255]$), dải chuyển sắc bóng đổ mượt mà, tránh hiện tượng vân bậc giả (*false contouring*). |

![Minh họa ảnh hưởng của Lấy mẫu không gian và Lượng tử hóa cường độ sáng](figures/fig_ch1_sampling_quantization.png)

*Hình 1.1: Minh họa tác động của việc giảm tỷ lệ lấy mẫu không gian (b) gây vỡ khối pixel và giảm số mức lượng tử hóa cường độ sáng (c) gây hiện tượng biên giả bậc thang.*

### 1.2.2. Điểm ảnh (pixel) và biểu diễn ảnh kỹ thuật số

Sau quá trình lấy mẫu và lượng tử hóa, bức ảnh được lưu trữ dưới dạng cấu trúc dữ liệu rời rạc:

- **Điểm ảnh (*pixel – picture element*):** Là phần tử cơ sở nhỏ nhất cấu thành nên bức ảnh kỹ thuật số tại một tọa độ hàng – cột xác định $(i, j)$.
- **Biểu diễn ma trận của ảnh xám (*grayscale image*):** Một ảnh đơn kênh kích thước chiều cao $H$ (số hàng) và chiều rộng $W$ (số cột) được biểu diễn bởi ma trận hai chiều $I \in \{0, 1, \dots, L-1\}^{H \times W}$. Theo quy ước chuẩn của xử lý ảnh số và thư viện OpenCV, gốc tọa độ $(0, 0)$ đặt tại **góc trên cùng bên trái**, chỉ số hàng $i$ (trục $y$) tăng dần hướng xuống dưới và chỉ số cột $j$ (trục $x$) tăng dần sang phải.
- **Biểu diễn mảng đa chiều của ảnh màu (*color image*):** Một ảnh màu được biểu diễn bởi một tensor bậc ba kích thước $H \times W \times C$, trong đó $C$ là số kênh màu (ví dụ $C = 3$ cho không gian màu RGB/HSV hoặc $C = 4$ cho CMYK/RGBA).

### 1.2.3. Chuỗi xử lý chuẩn của hệ thống thị giác máy tính (CV pipeline)

Một hệ thống thị giác máy tính hoàn chỉnh vận hành theo luồng 5 giai đoạn nối tiếp nhau:

1. **Thu nhận ảnh (*image acquisition*):** Thu thập dữ liệu ảnh tĩnh, luồng khung hình video hoặc ảnh độ sâu thông qua camera quang học, camera hồng ngoại hoặc cảm biến công nghiệp.
2. **Tiền xử lý (*preprocessing*):** Chuẩn hóa dữ liệu đầu vào — khử nhiễu cảm biến, cân bằng sáng/màu sắc, tăng cường độ tương phản và hiệu chỉnh biến dạng hình học — nhằm làm nổi bật tín hiệu hữu ích cho các tầng tính toán kế tiếp.
3. **Trích xuất đặc trưng (*feature extraction & description*):** Biến đổi ma trận điểm ảnh thô kích thước lớn thành các biểu diễn toán học cô đọng mang tính phân biệt cao như biên cạnh (*edges*), điểm góc (*corners*), biểu đồ phân bố màu sắc hoặc kết cấu bề mặt (*textures*).
4. **Nhận dạng mẫu & Suy luận học máy (*pattern recognition & modeling*):** Đưa các vector đặc trưng vào các mô hình thống kê, thuật toán học máy hoặc Mạng nơ-ron học sâu để phân lớp, hồi quy tọa độ hoặc gom cụm cấu trúc.
5. **Ra quyết định (*decision making*):** Chuyển hóa kết quả dự đoán của mô hình thành tín hiệu điều khiển hoặc hành động nghiệp vụ cụ thể (ví dụ: kích hoạt tay gạt loại bỏ sản phẩm lỗi trên băng chuyền hoặc phát lệnh phanh xe tự động).

---

## 1.3. Cơ sở đại số tuyến tính cho thị giác máy tính

Đại số tuyến tính cung cấp ngôn ngữ hình thức để biểu diễn hình ảnh, mô tả các phép biến đổi hình học, tích chập không gian cũng như nén giảm chiều dữ liệu đặc trưng.

### 1.3.1. Vector, ma trận và tensor

Bảng 1.3 đối chiếu ba cấu trúc đại số tuyến tính nền tảng và vai trò trực tiếp của chúng trong các thuật toán thị giác.

**Bảng 1.3:** Các thực thể đại số tuyến tính trong thị giác máy tính

| Thực thể toán học | Định nghĩa hình thức | Vai trò trong thị giác máy tính |
| :--- | :--- | :--- |
| **Vector** ($\mathbf{v} \in \mathbb{R}^d$) | Mảng số học một chiều (thường quy ước là vector cột $d \times 1$). | Biểu diễn tọa độ điểm ảnh đồng nhất $[x, y, 1]^T$, giá trị màu tại một pixel $[R, G, B]^T$, hoặc vector đặc trưng ảnh (Histogram, LBP, HOG, SIFT). |
| **Ma trận** ($\mathbf{A} \in \mathbb{R}^{m \times n}$) | Mảng số học hai chiều gồm $m$ hàng và $n$ cột. | Biểu diễn ảnh mức xám $H \times W$, mặt nạ lọc tích chập (*kernel*), ma trận biến đổi hình học, hoặc ma trận hiệp phương sai đặc trưng. |
| **Tensor** ($\mathcal{T} \in \mathbb{R}^{d_1 \times d_2 \times \dots \times d_k}$) | Khái quát hóa của vector (bậc 1) và ma trận (bậc 2) lên không gian $k$ chiều bất kỳ. | Biểu diễn ảnh màu bậc 3 ($H \times W \times C$) hoặc một lô (*mini-batch*) bản đồ đặc trưng bậc 4 ($B \times C \times H \times W$) trong mạng học sâu CNN. |

Cho hai vector cùng chiều $\mathbf{a} = [a_1, a_2, \dots, a_d]^T$ và $\mathbf{b} = [b_1, b_2, \dots, b_d]^T$:
- **Phép cộng vector:** $\mathbf{a} + \mathbf{b} = [a_1 + b_1, a_2 + b_2, \dots, a_d + b_d]^T$.
- **Tích vô hướng (*dot / inner product*):**

$$\mathbf{a} \cdot \mathbf{b} = \mathbf{a}^T \mathbf{b} = \sum_{j=1}^{d} a_j b_j = \|\mathbf{a}\|_2 \|\mathbf{b}\|_2 \cos\theta$$

Tích vô hướng là phép toán hạt nhân để đo độ tương đồng hướng giữa hai vector đặc trưng, thực hiện phép nhân chập mặt nạ lọc với vùng ảnh, cũng như tính hàm quyết định tuyến tính $\mathbf{w}^T\mathbf{x} + b$ trong các bộ phân loại SVM và mạng nơ-ron.

### 1.3.2. Trị riêng và vector riêng (eigenvalues & eigenvectors)

**Định nghĩa:** Cho ma trận vuông $\mathbf{A} \in \mathbb{R}^{d \times d}$. Nếu tồn tại một vector khác không $\mathbf{v} \in \mathbb{R}^d$ ($\mathbf{v} \neq \mathbf{0}$) và một số vô hướng $\lambda \in \mathbb{C}$ thỏa mãn phương trình:

$$\mathbf{A}\mathbf{v} = \lambda \mathbf{v} \iff (\mathbf{A} - \lambda \mathbf{I})\mathbf{v} = \mathbf{0}$$

Thì $\lambda$ được gọi là **giá trị riêng (*eigenvalue*)** và $\mathbf{v}$ được gọi là **vector riêng (*eigenvector*)** tương ứng của ma trận $\mathbf{A}$. Các giá trị riêng là nghiệm của phương trình đặc trưng $\det(\mathbf{A} - \lambda \mathbf{I}) = 0$.

- **Ý nghĩa hình học:** Khi ma trận $\mathbf{A}$ tác động như một phép biến đổi tuyến tính lên không gian, hầu hết các vector đều bị xoay hướng và co giãn; riêng các **vector riêng** giữ nguyên phương ban đầu (chỉ bị co giãn biên độ hoặc đảo chiều theo hệ số tỷ lệ $\lambda$).
- **Ứng dụng trọng tâm trong CV:**
  - Phân tích hai trị riêng $(\lambda_1, \lambda_2)$ của ma trận cấu trúc gradient giúp thuật toán **Harris Corner Detector** (Chương 4) nhận biết một vùng ảnh cục bộ là vùng phẳng, cạnh biên hay điểm góc.
  - Phân rã trị riêng của ma trận hiệp phương sai dữ liệu ảnh là nền tảng của thuật toán **phân tích thành phần chính – PCA** và nhận diện khuôn mặt **Eigenfaces** (Chương 7).

### 1.3.3. Phân tích giá trị suy biến (singular value decomposition – SVD)

Đối với một ma trận chữ nhật tổng quát bất kỳ $\mathbf{A} \in \mathbb{R}^{m \times n}$ (không nhất thiết vuông), phép phân tích SVD luôn phân tách được $\mathbf{A}$ thành tích của ba ma trận đặc biệt:

$$\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^T$$

Trong đó:
- $\mathbf{U} \in \mathbb{R}^{m \times m}$ và $\mathbf{V} \in \mathbb{R}^{n \times n}$ là các ma trận trực giao ($\mathbf{U}^T\mathbf{U} = \mathbf{I}_m$, $\mathbf{V}^T\mathbf{V} = \mathbf{I}_n$), chứa các vector suy biến trái và phải.
- $\boldsymbol{\Sigma} \in \mathbb{R}^{m \times n}$ là ma trận đường chéo không âm chứa các **giá trị suy biến (*singular values*)** $\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0$ ($r = \operatorname{rank}(\mathbf{A})$).

**Ứng dụng trong CV:** Bằng cách chỉ giữ lại $k \ll r$ giá trị suy biến lớn nhất ($\mathbf{A}_k = \sum_{i=1}^{k} \sigma_i \mathbf{u}_i \mathbf{v}_i^T$), SVD cung cấp xấp xỉ hạng thấp tối ưu cho bài toán **nén ảnh (*image compression*)**, **khử nhiễu nền (*background subtraction / denoising*)**, tính nghịch đảo giả Moore–Penrose trong hiệu chuẩn camera 3D và giải bài toán PCA ổn định số học.

---

## 1.4. Cơ sở xác suất và suy luận thống kê trong thị giác máy tính

Dữ liệu thị giác thu nhận từ thế giới thực luôn tiềm ẩn **sự bất định (*uncertainty*)**. Sự bất định này bắt nguồn từ ba nguyên nhân vật lý và hình học không thể tránh khỏi: (1) **Nhiễu cảm biến (*sensor noise*)** trong điều kiện thiếu sáng; (2) **Sự che khuất (*occlusion*)** một phần của vật thể trong khung cảnh; và (3) **Sự nhập nhằng hình chiếu (*projective ambiguity*)** khi ánh xạ không gian 3D xuống mặt phẳng 2D. Lý thuyết xác suất và thống kê cung cấp bộ khung toán học chặt chẽ để định lượng, suy luận và ra quyết định tối ưu dưới điều kiện bất định.

### 1.4.1. Biến ngẫu nhiên, xác suất kết hợp, phân bố biên và xác suất có điều kiện

1. **Biến ngẫu nhiên và Phân bố xác suất:**
   Một biến ngẫu nhiên $X$ nhận các giá trị khả dĩ trong miền xác định kèm theo một quy luật phân bố xác suất $p(x)$:
   - **Biến ngẫu nhiên rời rạc:** $X$ nhận giá trị trong một tập hữu hạn hoặc đếm được (ví dụ: nhãn lớp đối tượng $X \in \{\text{Mèo}, \text{Chó}, \text{Chim}\}$ hoặc mức xám $X \in \{0, \dots, 255\}$). Hàm phân bố $p(X = x)$ gọi là **hàm khối xác suất (*probability mass function – PMF*)**, thỏa mãn $0 \leq p(x) \leq 1$ và $\sum_{x} p(x) = 1$.
   - **Biến ngẫu nhiên liên tục:** $X$ nhận giá trị trên miền số thực liên tục (ví dụ: góc xoay khuôn mặt $X \in (-\pi, \pi]$ hoặc cường độ sáng chuẩn hóa). Hàm $p(x) \geq 0$ gọi là **hàm mật độ xác suất (*probability density function – PDF*)**. Xác suất để $X$ rơi vào khoảng $(a, b)$ được xác định bởi tích phân:

$$P(X \in (a, b)) = \int_{a}^{b} p(x)\,dx, \quad \text{với } \int_{-\infty}^{+\infty} p(x)\,dx = 1$$

2. **Xác suất kết hợp (*joint probability*) và phân bố biên (*marginal distribution*):**
   - **Xác suất kết hợp** $p(X, Y)$ mô tả khả năng hai biến ngẫu nhiên $X$ và $Y$ xảy ra đồng thời.
   - **Phân bố biên** $p(X)$ là phân bố của riêng biến $X$ khi lấy tổng (hoặc tích phân) triệt tiêu qua mọi trạng thái khả dĩ của biến $Y$ theo **Quy tắc tổng (*sum rule*)**:

$$p(X) = \sum_{Y} p(X, Y) \quad (\text{rời rạc}), \qquad p(x) = \int p(x, y)\,dy \quad (\text{liên tục})$$

3. **Xác suất có điều kiện (*conditional probability*):**
   xác suất có điều kiện $p(X \mid Y)$ biểu thị xác suất xảy ra của $X$ khi đã biết chắc chắn sự kiện $Y$ xảy ra, liên hệ với xác suất kết hợp thông qua **Quy tắc tích (*product rule*)**:

$$p(X, Y) = p(X \mid Y)\,p(Y) = p(Y \mid X)\,p(X)$$

Trong thị giác máy tính, phân bố có điều kiện $p(Y = \text{Vật thể} \mid X = \text{Đặc trưng ảnh})$ chính là đại lượng trung tâm của mọi bộ phân loại xác suất.

### 1.4.2. Định lý Bayes và cơ chế suy luận thị giác

Từ tính đối xứng của quy tắc tích $p(Y \mid X)\,p(X) = p(X \mid Y)\,p(Y)$ (với $p(X) > 0$), ta thu được **định lý Bayes (*Bayes' theorem*)**:

$$p(Y \mid X) = \frac{p(X \mid Y)\,p(Y)}{p(X)} = \frac{p(X \mid Y)\,p(Y)}{\sum_{Y'} p(X \mid Y')\,p(Y')}$$

Trong bài toán nhận dạng thị giác — nơi $Y$ là giả thuyết ngữ nghĩa (nhãn vật thể, tư thế 3D) và $X$ là dữ liệu quan sát trích xuất từ ảnh — bốn thành phần của công thức Bayes mang ý nghĩa khoa học rành mạch:

- **$p(Y \mid X)$ – xác suất hậu nghiệm (*posterior*):** Xác suất giả thuyết $Y$ đúng *sau khi* đã quan sát bằng chứng thị giác $X$. Đây là đại lượng mục tiêu cần suy luận để ra quyết định.
- **$p(X \mid Y)$ – hàm khả năng / Hợp lý (*likelihood*):** Mô tả khả năng sinh ra đặc trưng ảnh $X$ *nếu biết trước* vật thể thuộc lớp $Y$. Phân bố này được học từ tập dữ liệu huấn luyện.
- **$p(Y)$ – xác suất tiền nghiệm (*prior*):** Tri thức hoặc tần suất nền tảng của giả thuyết $Y$ *trước khi* quan sát bức ảnh (ví dụ: trên đường cao tốc, xác suất tiền nghiệm gặp ô tô cao hơn nhiều so với gặp tàu thủy).
- **$p(X)$ – Bằng chứng (*evidence / marginal likelihood*):** Xác suất quan sát thấy đặc trưng $X$ tổng hợp trên mọi giả thuyết khả dĩ, đóng vai trò hằng số chuẩn hóa để đảm bảo $\sum_{Y} p(Y \mid X) = 1$.

### 1.4.3. Các phân bố xác suất thông dụng trong thị giác máy tính

Việc lựa chọn họ phân bố tham số $p(x \mid \boldsymbol{\theta})$ phù hợp với bản chất vật lý của tín hiệu ảnh là bước thiết kế quyết định chất lượng mô hình:

1. **Phân bố Bernoulli (Mô hình nhị phân rời rạc):**
   Mô hình hóa biến ngẫu nhiên nhị phân $x \in \{0, 1\}$ với tham số $\lambda = P(X = 1) \in [0, 1]$:

$$p(x \mid \lambda) = \operatorname{Bern}_x[\lambda] = \lambda^{x}(1 - \lambda)^{1 - x}$$

   *Ứng dụng CV:* Mô hình hóa mặt nạ phân đoạn tiền cảnh – hậu cảnh (*binary foreground/background mask*), trong đó $x = 1$ biểu thị pixel thuộc vật thể và $x = 0$ thuộc nền.

2. **Phân bố Categorical (Mô hình đa lớp rời rạc):**
   Mở rộng tổng quát của phân bố Bernoulli cho biến rời rạc nhận một trong $K$ trạng thái $x \in \{1, 2, \dots, K\}$ (hoặc biểu diễn dạng vector đơn vị one-hot $\mathbf{e}_k$), với vector tham số $\boldsymbol{\lambda} = [\lambda_1, \dots, \lambda_K]^T$ thỏa mãn $\lambda_k \geq 0$ và $\sum_{k=1}^{K} \lambda_k = 1$:

$$p(x = k \mid \boldsymbol{\lambda}) = \operatorname{Cat}_x[\boldsymbol{\lambda}] = \prod_{j=1}^{K} \lambda_j^{\mathbb{I}[x=j]} = \lambda_k$$

   *Ứng dụng CV:* Mô hình hóa phân bố xác suất dự đoán trên $K$ lớp đối tượng tại tầng xuất Softmax của mạng phân loại, hoặc gán nhãn ngữ nghĩa cho từng pixel trong bài toán *Semantic Segmentation*.

3. **Phân bố Chuẩn / Gaussian đơn biến và đa biến (Mô hình liên tục):**
   - **Gaussian một biến** cho đại lượng thực $x \in (-\infty, +\infty)$ với kỳ vọng $\mu$ và phương sai $\sigma^2 > 0$:

$$p(x \mid \mu, \sigma^2) = \mathcal{N}(x \mid \mu, \sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left( -\frac{(x - \mu)^2}{2\sigma^2} \right)$$

   - **Gaussian đa biến (*multivariate Gaussian*)** cho vector đặc trưng liên tục $D$ chiều $\mathbf{x} \in \mathbb{R}^D$, xác định bởi vector trung bình $\boldsymbol{\mu} \in \mathbb{R}^D$ và ma trận hiệp phương sai đối xứng xác định dương $\boldsymbol{\Sigma} \in \mathbb{R}^{D \times D}$:

$$p(\mathbf{x} \mid \boldsymbol{\mu}, \boldsymbol{\Sigma}) = \mathcal{N}(\mathbf{x} \mid \boldsymbol{\mu}, \boldsymbol{\Sigma}) = \frac{1}{(2\pi)^{D/2} |\boldsymbol{\Sigma}|^{1/2}} \exp\left( -\frac{1}{2} (\mathbf{x} - \boldsymbol{\mu})^T \boldsymbol{\Sigma}^{-1} (\mathbf{x} - \boldsymbol{\mu}) \right)$$

   *Ứng dụng CV:* Mô hình hóa nhiễu nhiệt cảm biến quang học, mô hình hóa phân bố màu da người trong không gian màu 3D, hoặc mô hình hóa nền động bằng hỗn hợp Gaussian (*Gaussian mixture models – GMM*).

4. **Phân bố Liên hợp (*conjugate priors*):**
   Một phân bố tiền nghiệm $p(\boldsymbol{\theta})$ được gọi là **liên hợp** với hàm khả năng $p(\mathcal{D} \mid \boldsymbol{\theta})$ nếu phân bố hậu nghiệm $p(\boldsymbol{\theta} \mid \mathcal{D}) \propto p(\mathcal{D} \mid \boldsymbol{\theta})\,p(\boldsymbol{\theta})$ thuộc **cùng một họ hàm giải tích** với phân bố tiền nghiệm ban đầu:
   - Phân bố **Beta** $\operatorname{Beta}_\lambda[\alpha, \beta] \propto \lambda^{\alpha-1}(1-\lambda)^{\beta-1}$ là liên hợp của phân bố **Bernoulli**.
   - Phân bố **Dirichlet** $\operatorname{Dir}_{\boldsymbol{\lambda}}[\boldsymbol{\alpha}] \propto \prod_{k=1}^{K} \lambda_k^{\alpha_k - 1}$ ($\alpha_k > 0$) là liên hợp của phân bố **Categorical**.
   - Phân bố **Normal-Inverse-Gamma** là liên hợp của phân bố **Gaussian**.

   Tính chất liên hợp cho phép cập nhật hậu nghiệm bằng công thức đóng (*closed-form*), tránh phải tính các tích phân nhiều chiều phức tạp.

![Phân bố Gaussian và cơ chế cập nhật suy luận Bayesian](figures/fig_ch1_bayes_distributions.png)

*Hình 1.2: (a) Họ hàm mật độ xác suất Gaussian với các tham số $(\mu, \sigma^2)$ khác nhau; (b) Minh họa mối quan hệ giữa Tiền nghiệm (Prior), hàm khả năng (Likelihood – đạt đỉnh tại $\hat{\theta}_{\mathrm{ML}}$) và Hậu nghiệm (Posterior – đạt đỉnh tại $\hat{\theta}_{\mathrm{MAP}}$).*

### 1.4.4. Các phương pháp khớp mô hình và ước lượng tham số

Cho tập dữ liệu quan sát độc lập và cùng phân bố (*I.I.d.*) $\mathcal{D} = \{x^{(i)}\}_{i=1}^{I}$ và một họ mô hình tham số $p(x \mid \boldsymbol{\theta})$. Để minh họa trực quan, xét bài toán quan sát $I = 20$ mẫu rời rạc thuộc $K = 6$ trạng thái (tương tự gieo xúc xắc 6 mặt 20 lần) với số đếm tần suất quan sát được là $\mathbf{N} = [N_1, N_2, N_3, N_4, N_5, N_6] = [4, 4, 1, 2, 3, 6]$ ($\sum_{k=1}^6 N_k = 20$). Ba chiến lược ước lượng tham số $\boldsymbol{\theta} = \boldsymbol{\lambda}$ được thiết lập như sau:

#### 1. Ước lượng hợp lý cực đại (maximum likelihood estimation – MLE / ML)

Nguyên lý MLE chọn bộ tham số điểm $\hat{\boldsymbol{\theta}}_{\mathrm{ML}}$ làm cực đại hóa xác suất sinh ra tập dữ liệu $\mathcal{D}$ đã quan sát:

$$\hat{\boldsymbol{\theta}}_{\mathrm{ML}} = \arg\max_{\boldsymbol{\theta}} p(\mathcal{D} \mid \boldsymbol{\theta}) = \arg\max_{\boldsymbol{\theta}} \prod_{i=1}^{I} p(x^{(i)} \mid \boldsymbol{\theta}) = \arg\max_{\boldsymbol{\theta}} \sum_{i=1}^{I} \ln p(x^{(i)} \mid \boldsymbol{\theta})$$

- **Áp dụng cho mô hình Categorical:** Hàm log-likelihood là $\mathcal{L}(\boldsymbol{\lambda}) = \sum_{k=1}^{K} N_k \ln \lambda_k$. Giải bài toán cực đại có ràng buộc $\sum_{k=1}^{K} \lambda_k = 1$ bằng phương pháp nhân tử Lagrange thu được nghiệm giải tích:

$$\hat{\lambda}_{k,\mathrm{ML}} = \frac{N_k}{\sum_{j=1}^{K} N_j} = \frac{N_k}{I}$$

  Với dữ liệu minh họa ($I = 20, N_3 = 1, N_6 = 6$), ta có $\hat{\lambda}_{3,\mathrm{ML}} = \frac{1}{20} = 0.05$ và $\hat{\lambda}_{6,\mathrm{ML}} = \frac{6}{20} = 0.30$.
- **Áp dụng cho mô hình Gaussian 1 biến:** Giải hệ $\frac{\partial \mathcal{L}}{\partial \mu} = 0$ và $\frac{\partial \mathcal{L}}{\partial \sigma^2} = 0$ cho nghiệm MLE:

$$\hat{\mu}_{\mathrm{ML}} = \frac{1}{I}\sum_{i=1}^{I} x^{(i)}, \qquad \hat{\sigma}^2_{\mathrm{ML}} = \frac{1}{I}\sum_{i=1}^{I} \left(x^{(i)} - \hat{\mu}_{\mathrm{ML}}\right)^2$$

- **Hạn chế của MLE:** Khi cỡ mẫu $I$ nhỏ, MLE dễ bị **quá khớp (*overfitting*)** vào biến động ngẫu nhiên của mẫu (ví dụ nếu một lớp chưa kịp xuất hiện trong 10 ảnh đầu, $N_k = 0 \implies \hat{\lambda}_{k,\mathrm{ML}} = 0$, dẫn tới xác suất bằng 0 tuyệt đối khi suy luận).

#### 2. Ước lượng hậu nghiệm cực đại (maximum a posteriori – MAP)

Phương pháp MAP khắc phục hiện tượng quá khớp bằng cách tích hợp phân bố tiền nghiệm $p(\boldsymbol{\theta})$ và tìm điểm cực đại của phân bố hậu nghiệm $p(\boldsymbol{\theta} \mid \mathcal{D})$:

$$\hat{\boldsymbol{\theta}}_{\mathrm{MAP}} = \arg\max_{\boldsymbol{\theta}} p(\boldsymbol{\theta} \mid \mathcal{D}) = \arg\max_{\boldsymbol{\theta}} \left[ \frac{p(\mathcal{D} \mid \boldsymbol{\theta})\,p(\boldsymbol{\theta})}{p(\mathcal{D})} \right] = \arg\max_{\boldsymbol{\theta}} \left[ \sum_{i=1}^{I} \ln p(x^{(i)} \mid \boldsymbol{\theta}) + \ln p(\boldsymbol{\theta}) \right]$$

- **Áp dụng cho cặp liên hợp Categorical – Dirichlet:** Chọn tiền nghiệm Dirichlet $p(\boldsymbol{\lambda}) = \operatorname{Dir}_{\boldsymbol{\lambda}}[\alpha_1, \dots, \alpha_K] \propto \prod_{k=1}^{K} \lambda_k^{\alpha_k - 1}$ (với $\alpha_k \geq 1$). Cực đại hóa hàm mục tiêu $\mathcal{L}_{\mathrm{MAP}}(\boldsymbol{\lambda}) = \sum_{k=1}^{K} (N_k + \alpha_k - 1)\ln \lambda_k$ dưới ràng buộc $\sum_{k=1}^K \lambda_k = 1$ cho nghiệm:

$$\hat{\lambda}_{k,\mathrm{MAP}} = \frac{N_k + \alpha_k - 1}{\sum_{j=1}^{K} (N_j + \alpha_j - 1)} = \frac{N_k + \alpha_k - 1}{I + \sum_{j=1}^{K}\alpha_j - K}$$

- **Nhận xét học thuật:** Các siêu tham số $(\alpha_k - 1)$ đóng vai trò như **"số đếm ảo" (*pseudo-counts*)** phản ánh niềm tin ban đầu giúp làm trơn ước lượng (*Laplace smoothing*). Khi chọn tiền nghiệm đều không mang thông tin ($\alpha_k = 1, \forall k$), công thức MAP suy biến chính xác về công thức MLE!

#### 3. Suy luận Bayesian toàn diện (full Bayesian inference)

Cả MLE và MAP chỉ trích xuất một **ước lượng điểm (*point estimate*)** duy nhất $\hat{\boldsymbol{\theta}}$, bỏ qua độ rộng bất định xung quanh đỉnh cực đại. Suy luận Bayesian toàn diện xác định **toàn bộ hàm phân bố hậu nghiệm** $p(\boldsymbol{\theta} \mid \mathcal{D})$:

$$p(\boldsymbol{\theta} \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid \boldsymbol{\theta})\,p(\boldsymbol{\theta})}{p(\mathcal{D})} = \frac{\left[\prod_{i=1}^{I} p(x^{(i)} \mid \boldsymbol{\theta})\right] p(\boldsymbol{\theta})}{\int \left[\prod_{i=1}^{I} p(x^{(i)} \mid \boldsymbol{\theta}')\right] p(\boldsymbol{\theta}')\,d\boldsymbol{\theta}'}$$

- **Áp dụng cho cặp Categorical – Dirichlet:** Nhờ tính liên hợp, phân bố hậu nghiệm có dạng giải tích tường minh:

$$p(\boldsymbol{\lambda} \mid \mathcal{D}) \propto \left(\prod_{k=1}^{K} \lambda_k^{N_k}\right) \left(\prod_{k=1}^{K} \lambda_k^{\alpha_k - 1}\right) = \prod_{k=1}^{K} \lambda_k^{(N_k + \alpha_k) - 1} \implies p(\boldsymbol{\lambda} \mid \mathcal{D}) = \operatorname{Dir}_{\boldsymbol{\lambda}}[\tilde{\alpha}_1, \dots, \tilde{\alpha}_K]$$

  với tham số cập nhật $\tilde{\alpha}_k = N_k + \alpha_k$. Khi dữ liệu ít ($I = 20$), phân bố hậu nghiệm trải rộng phản ánh mức độ bất định cao; khi dữ liệu lớn ($I = 1000$), phân bố hậu nghiệm co nhọn quanh giá trị thực, cung cấp thước đo định lượng trực tiếp về **độ tin cậy (*confidence*)** của mô hình.

---

## 1.5. Thực hành lập trình cơ bản với Python, NumPy và OpenCV

### 1.5.1. Hệ sinh thái thư viện Python cho thị giác máy tính

Để triển khai các thuật toán từ xử lý ảnh cấp thấp đến mô hình học sâu hiện đại, hệ sinh thái Python cung cấp bộ bốn thư viện tiêu chuẩn:

- **NumPy (`numpy`):** Thư viện tính toán mảng đa chiều hiệu năng cao viết trên nền C, cung cấp cấu trúc `ndarray` để biểu diễn ma trận/tensor ảnh và thực hiện các phép đại số tuyến tính vector hóa.
- **OpenCV (`opencv-python` / `cv2`):** Thư viện mã nguồn mở tiêu chuẩn công nghiệp với hơn 2.500 thuật toán tối ưu hóa cho xử lý ảnh, trích xuất đặc trưng và thị giác thời gian thực.
- **Scikit-learn (`sklearn`):** Cung cấp hệ thống thuật toán học máy truyền thống (Regression, SVM, K-NN, Decision Trees, K-Means, PCA) và công cụ đánh giá mô hình.
- **PyTorch / TensorFlow:** Các framework học sâu hỗ trợ tính đạo hàm tự động (*autograd*) và tăng tốc huấn luyện mạng thần kinh tích chập (CNN, Vision Transformer) trên GPU.

Cài đặt môi trường thực hành cơ bản qua cửa sổ dòng lệnh:

```bash
pip install opencv-python numpy scipy matplotlib scikit-learn
```

### 1.5.2. Các bài thực hành trọng tâm

#### Thực hành 1.1: Đọc, kiểm tra thuộc tính, chuyển đổi và lưu ảnh số

```python
import cv2
import numpy as np

# 1. Đọc ảnh màu từ đĩa (Lưu ý: OpenCV mặc định nạp kênh màu theo thứ tự B-G-R)
image = cv2.imread("sample.jpg")

if image is None:
    raise FileNotFoundError("Không tìm thấy tệp ảnh đầu vào!")

# 2. Kiểm tra kích thước hình học (H, W, C) và kiểu dữ liệu lượng tử hóa (uint8: 0..255)
print(f"Kích thước Tensor ảnh (H, W, C): {image.shape}")
print(f"Kiểu dữ liệu điểm ảnh (dtype):   {image.dtype}")

# 3. Chuyển đổi sang ảnh mức xám đơn kênh (Grayscale)
gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

# 4. Lưu bản sao sang định dạng nén không mất dữ liệu (.png)
cv2.imwrite("sample_gray.png", gray_image)
```

#### Thực hành 1.2: Truy xuất pixel, cắt lát mảng (ROI cropping) và tạo ảnh tổng hợp bằng NumPy

```python
import cv2
import numpy as np

# Bước 1: Khởi tạo ma trận ảnh nền đen kích thước 500x500 (đơn kênh 8-bit, toàn giá trị 0)
canvas = np.zeros((500, 500), dtype=np.uint8)

# Bước 2: Dùng kỹ thuật cắt lát mảng (Array Slicing) gán mức sáng 255 để vẽ hình vuông trắng
# có kích thước 200x200 nằm chính giữa bức ảnh (từ tọa độ hàng/cột 150 đến 350)
canvas[150:350, 150:350] = 255

# Bước 3: Cắt một vùng quan tâm (ROI - Region of Interest) góc trên-trái của hình vuông
# Cú pháp chuẩn NumPy trên ảnh: cropped = image[y1:y2, x1:x2]
roi = canvas[100:250, 100:250]

# Bước 4: Phép chuyển vị ma trận (Transpose) hoán đổi hàng và cột
transposed = canvas.T

# Bước 5: Lưu kết quả và xuất thông tin kỹ thuật
cv2.imwrite("practice_image.png", canvas)
print(f"Shape ảnh tạo lập: {canvas.shape}, Dtype: {canvas.dtype}")
print(f"Cường độ trung bình toàn ảnh: {np.mean(canvas):.2f}")
```

---

## 1.6. Câu hỏi ôn tập và bài tập Chương 1

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.1**).*

### Phần A: Câu hỏi ôn tập lý thuyết

- **Câu 1.1:** Phân tích sự khác biệt cốt lõi về mục tiêu, dạng dữ liệu đầu vào và đầu ra giữa **xử lý ảnh kỹ thuật số (*digital image processing*)** và **thị giác máy tính (*computer vision*)**. Nêu ví dụ minh họa trên cùng một ứng dụng giao thông thông minh.
- **Câu 1.2:** Tại sao cấu trúc **Tensor** lại đóng vai trò trung tâm hơn ma trận hai chiều thông thường khi biểu diễn dữ liệu trong các hệ thống thị giác máy tính và học sâu hiện đại?
- **Câu 1.3:** Giải thích vai trò riêng biệt của hai quá trình **Lấy mẫu (*sampling*)** và **Lượng tử hóa (*quantization*)** đối với chất lượng bức ảnh số. Hiện tượng gì xảy ra trên ảnh nếu tần số lấy mẫu quá thấp hoặc số mức lượng tử hóa quá ít?
- **Câu 1.4:** Nếu một ma trận vuông $\mathbf{A}$ đại diện cho một phép biến đổi tuyến tính tác động lên tọa độ hoặc không gian đặc trưng ảnh, việc tìm **vector riêng** và **giá trị riêng** của $\mathbf{A}$ cho chúng ta biết thông tin hình học gì về phép biến đổi đó?

### Phần B: Bài tập tính toán và mô hình hóa

- **Bài 1.1 (Phép toán vector cơ bản):** Cho hai vector đặc trưng hai chiều $\mathbf{a} = [2, 4]^T$ và $\mathbf{b} = [1, 3]^T$. Hãy tính vector tổng $\mathbf{a} + \mathbf{b}$, tích vô hướng $\mathbf{a} \cdot \mathbf{b}$, độ dài chuẩn Euclid $\|\mathbf{a}\|_2, \|\mathbf{b}\|_2$ và góc $\theta$ hợp bởi hai vector.
- **Bài 1.2 (Thống kê ma trận cường độ điểm ảnh):** Một vùng ảnh mức xám 8-bit kích thước $3 \times 3$ được biểu diễn bởi ma trận $\mathbf{M}$:

$$\mathbf{M} = \begin{bmatrix} 100 & 50 & 150 \\ 200 & 0 & 255 \\ 120 & 80 & 40 \end{bmatrix}$$

  Hãy xác định giá trị cường độ sáng trung bình $\mu$, giá trị cực tiểu, cực đại và phương sai cường độ điểm ảnh của vùng ảnh $\mathbf{M}$.
- **Bài 1.3 (Suy luận Bayes trong nhận dạng vật thể):** Một thuật toán phân loại thú cưng sử dụng đặc trưng hình thái *"Tai nhọn"* để phân biệt hai lớp **Mèo** và **Chó**. Thống kê trên tập huấn luyện cho biết:
  - Xác suất quan sát thấy tai nhọn ở Mèo: $P(\text{Tai nhọn} \mid \text{Mèo}) = 0.80$.
  - Xác suất quan sát thấy tai nhọn ở Chó: $P(\text{Tai nhọn} \mid \text{Chó}) = 0.30$.
  - Phân bố tiền nghiệm trong tập dữ liệu: $P(\text{Mèo}) = 0.60$ và $P(\text{Chó}) = 0.40$.

  Khi hệ thống phát hiện một đối tượng mới có đặc trưng *"Tai nhọn"*, hãy tính xác suất biên $P(\text{Tai nhọn})$ và xác suất hậu nghiệm đối tượng đó là Mèo $P(\text{Mèo} \mid \text{Tai nhọn})$.
- **Bài 1.4 (Ước lượng MLE cho mô hình nhiễu Gaussian):** Đo cường độ sáng chuẩn hóa tại 5 điểm ảnh trên một bề mặt đồng nhất thu được mẫu dữ liệu $\mathcal{D} = [0.8, 0.9, 1.0, 0.8, 1.0]$. Giả sử dữ liệu tuân theo phân bố chuẩn $\mathcal{N}(\mu, \sigma^2)$. Hãy tính ước lượng hợp lý cực đại (MLE) cho kỳ vọng $\hat{\mu}_{\mathrm{ML}}$ và phương sai $\hat{\sigma}^2_{\mathrm{ML}}$ (đồng thời so sánh với phương sai mẫu không chệch $s^2$).
- **Bài 1.5 (So sánh ước lượng MLE và MAP trên phân bố categorical – Dirichlet):** Một hệ thống phân loại cảnh vật trả về nhãn của $I = 10$ bức ảnh liên tiếp như sau:
  `[Mèo, Chó, Mèo, Mèo, Chim, Chó, Mèo, Mèo, Chim, Mèo]`.
  Giả sử nhãn tuân theo phân bố Categorical với $K = 3$ lớp `(Mèo, Chó, Chim)`:
  1. Tính vector tham số ước lượng hợp lý cực đại $\hat{\boldsymbol{\lambda}}_{\mathrm{ML}} = [\hat{\lambda}_{\text{Mèo}}, \hat{\lambda}_{\text{Chó}}, \hat{\lambda}_{\text{Chim}}]^T$.
  2. Giả sử ta đặt phân bố tiền nghiệm Dirichlet đối xứng $p(\boldsymbol{\lambda}) = \operatorname{Dir}(\alpha_{\text{Mèo}}=3, \alpha_{\text{Chó}}=3, \alpha_{\text{Chim}}=3)$. Hãy tính vector ước lượng hậu nghiệm cực đại $\hat{\boldsymbol{\lambda}}_{\mathrm{MAP}}$ và nhận xét tác dụng điều chuẩn của tiền nghiệm Dirichlet so với kết quả MLE ở câu (1).

---

# CHƯƠNG 2: KHÔNG GIAN MÀU, TOÁN TỬ ĐIỂM ẢNH VÀ BIẾN ĐỔI HÌNH HỌC

> [!IMPORTANT]
> **Mục tiêu học tập Chương 2:**
> - Phân biệt rõ bản chất vật lý, cấu trúc kênh tọa độ và phạm vi ứng dụng của các mô hình không gian màu **RGB, CMYK, HSV và YIQ**; giải thích được vì sao không gian **HSV** giúp các thuật toán phân đoạn màu bền vững trước biến động ánh sáng môi trường.
> - Vận dụng chính xác các **Toán tử biến đổi trên điểm ảnh (*point operators*)**: biến đổi tuyến tính độ sáng – độ tương phản, hiệu chỉnh phi tuyến Gamma, kéo giãn dải động (*contrast stretching*), chuẩn hóa thống kê (*image whitening*) và cân bằng trắng tự động (*gray world*).
> - Thiết lập và tính toán được thuật toán **cân bằng lược đồ xám toàn cục (*global histogram equalization*)** dựa trên hàm phân phối tích lũy CDF và kỹ thuật cân bằng cục bộ thích ứng giới hạn tương phản (**CLAHE**).
> - Biểu diễn được các phép **biến đổi hình học (*geometric transformations*)** dưới dạng nhân ma trận trong hệ tọa độ đồng nhất; phân biệt bản chất bảo toàn song song của biến đổi **Affine** với hiệu ứng chiều sâu của biến đổi phối cảnh **Perspective (homography)**.
> - Lập trình thành thạo các quy trình lọc màu HSV, tăng cường tương phản CLAHE và biến đổi hình học ảnh bằng thư viện **OpenCV**.

---

## 2.1. Các mô hình không gian màu (color spaces)

Trong thị giác máy tính, một bức ảnh màu không chỉ là tệp đồ họa hiển thị trên màn hình mà là một trường vector đa kênh, trong đó mỗi điểm ảnh mang một bộ tọa độ số trong một **không gian màu (*color space*)** xác định. Việc lựa chọn không gian màu phù hợp với bản chất vật lý của bài toán có thể quyết định sự thành bại của toàn bộ hệ thống nhận dạng.

### 2.1.1. Các mô hình không gian màu phổ biến

Bảng 2.1 tổng hợp đặc tính cấu trúc và ứng dụng chuyên biệt của bốn không gian màu tiêu chuẩn.

**Bảng 2.1:** So sánh các mô hình không gian màu phổ biến trong xử lý ảnh và thị giác máy tính

| Không gian màu | Các kênh thành phần | Cơ chế vật lý & Ứng dụng trọng tâm |
| :--- | :--- | :--- |
| **RGB** | **R** (*Red* – Đỏ), **G** (*Green* – Lục), **B** (*Blue* – Lam) | **Mô hình phối màu cộng (*additive color model*)** dựa trên sự tổng hợp bức xạ ánh sáng (Đỏ + Lục + Lam = Trắng). Là chuẩn thu nhận và hiển thị gốc của cảm biến camera, màn hình điện tử; tuy nhiên ba kênh có độ tương quan cao và rất nhạy cảm với cường độ chiếu sáng. |
| **CMYK** | **C** (*cyan*), **M** (*magenta*), **Y** (*yellow*), **K** (*key/black*) | **Mô hình phối màu trừ (*subtractive color model*)** dựa trên cơ chế hấp thụ ánh sáng của lớp mực trên nền giấy trắng. Là tiêu chuẩn bắt buộc trong công nghệ chế bản, in ấn công nghiệp và thiết kế đồ họa xuất bản. |
| **HSV** | **H** (*Hue* – Sắc thái màu), **S** (*Saturation* – Độ bão hòa), **V** (*Value* – Cường độ sáng) | **Mô hình cảm thụ thị giác hình trụ/hình nón**, mô phỏng trực tiếp cách mắt người tri nhận màu sắc. Tách rời hoàn toàn thông tin sắc màu thuần túy (**H**) khỏi độ tinh khiết màu (**S**) và mức chiếu sáng (**V**). Đặc biệt hiệu quả trong phân đoạn và bám vết vật thể theo màu sắc ngoài trời. |
| **YIQ / YUV** | **Y** (*Luminance* – Độ chói), **I, Q** (*In-phase, Quadrature* – Sắc độ) | **Mô hình tách biệt độ chói – sắc độ (*luma–chroma*)**. Kênh **Y** chứa toàn bộ thông tin cấu trúc mức xám ($Y = 0.299R + 0.587G + 0.114B$), còn **I, Q** mã hóa thông tin màu. Dùng trong truyền hình (NTSC), nén ảnh/video (JPEG, MPEG) và xử lý tăng cường tương phản giữ nguyên màu gốc. |

> [!TIP]
> **Phân tích kỹ thuật – Ưu thế của không gian màu HSV so với RGB trong phân tích màu sắc ngoài trời?**
> Trong không gian lập phương **RGB**, thông tin sắc màu (*chrominance*) và cường độ chiếu sáng (*luminance*) bị trộn lẫn chặt chẽ trên cả ba trục $R, G, B$. Khi nguồn sáng môi trường thay đổi (ví dụ đám mây che nắng hoặc bóng râm đổ qua biển báo giao thông), cả ba giá trị $(R, G, B)$ đều sụt giảm đồng thời khiến ngưỡng phân loại hình hộp trong RGB bị phá vỡ.
> Ngược lại, không gian **HSV** cô lập sắc màu thuần túy vào góc quay của kênh **Hue** ($H \in [0^\circ, 360^\circ]$, trong OpenCV chuẩn 8-bit được nén về $[0, 179]$). Một biển báo màu đỏ hay màu xanh dương dù nằm dưới nắng gắt hay trong bóng râm chỉ làm biến thiên kênh **Value (V)**, còn kênh **Hue (H)** giữ nguyên tính ổn định, giúp bộ lọc ngưỡng hoạt động bền vững.

### 2.1.2. Hiệu chỉnh màu sắc tự động (automatic color correction / white balance)

Khi chụp ảnh dưới các nguồn sáng có nhiệt độ màu khác nhau (đèn sợi đốt ánh vàng ấm, đèn huỳnh quang ánh xanh lạnh), bức ảnh thường xuất hiện hiện tượng **ám màu (*color cast*)**. Hai giải pháp cân bằng trắng tự động kinh điển dựa trên thống kê kênh màu gồm:

1. **Giả thuyết thế giới xám (*gray world assumption*):** Giả định rằng trên một khung cảnh tự nhiên đủ đa dạng màu sắc, trung bình cộng phản xạ của toàn bộ bức ảnh phải hội tụ về một màu xám trung tính không sắc độ ($\bar{R} \approx \bar{G} \approx \bar{B}$). Quy trình hiệu chỉnh gồm 3 bước:
   - Tính cường độ trung bình trên từng kênh: $\bar{R}, \bar{G}, \bar{B}$.
   - Tính mức xám trung tính mục tiêu: $\text{Gray}_{\mathrm{avg}} = \frac{\bar{R} + \bar{G} + \bar{B}}{3}$.
   - Chuẩn hóa lại từng điểm ảnh theo tỷ lệ bù kênh và giới hạn về $[0, 255]$:

$$R_{\mathrm{new}} = R \cdot \frac{\text{Gray}_{\mathrm{avg}}}{\bar{R}}, \qquad G_{\mathrm{new}} = G \cdot \frac{\text{Gray}_{\mathrm{avg}}}{\bar{G}}, \qquad B_{\mathrm{new}} = B \cdot \frac{\text{Gray}_{\mathrm{avg}}}{\bar{B}}$$

2. **Giả thuyết vùng trắng (*white patch / Retinex assumption*):** Giả định điểm phản xạ sáng nhất trong khung cảnh tương ứng với một bề mặt trắng tinh khiết, từ đó chuẩn hóa ba kênh theo cực đại $(R_{\max}, G_{\max}, B_{\max})$ của từng kênh.

---

## 2.2. Toán tử xử lý trên điểm ảnh (point operators)

**Toán tử điểm ảnh (*point operator*)**, hay phép biến đổi cường độ sáng trong miền không gian, là lớp thuật toán mà giá trị điểm ảnh đầu ra $g(i, j)$ **chỉ phụ thuộc duy nhất** vào giá trị của chính điểm ảnh tương ứng $f(i, j)$ tại cùng tọa độ trên ảnh đầu vào (không phụ thuộc vào các pixel lân cận):

$$g(i, j) = \mathcal{T}\big(f(i, j)\big)$$

### 2.2.1. Biến đổi tuyến tính: Điều chỉnh độ tương phản và độ sáng

Phép biến đổi điểm ảnh tuyến tính tổng quát có dạng:

$$g(i, j) = \operatorname{clip}\big(a \cdot f(i, j) + b,\; 0,\; L - 1\big)$$

- **$a > 0$ – Hệ số khuếch đại / Độ lợi nhân (*gain*):** Điều khiển **độ tương phản (*contrast*)**. Nếu $a > 1$, khoảng cách mức xám giữa vùng sáng và vùng tối được giãn rộng (tăng tương phản, ví dụ $a = 1.2$ tăng độ tương phản lên $20\%$); nếu $0 < a < 1$, độ tương phản giảm. Trường hợp $a = -1, b = L - 1$ tạo ra phép **đảo âm bản (*image negative*)**: $g = (L - 1) - f$.
- **$b \in \mathbb{R}$ – Hệ số bù / Độ lệch cộng (*bias*):** Điều khiển **độ sáng tổng thể (*brightness*)**. Nếu $b > 0$, toàn bộ lược đồ xám tịnh tiến về phía sáng; nếu $b < 0$, ảnh tối đi.

### 2.2.2. Biến đổi phi tuyến gamma và hiệu chỉnh gamma (gamma correction)

Đáp ứng quang – điện của nhiều cảm biến, màn hình hiển thị và hệ thống thị giác người tuân theo quy luật lũy thừa phi tuyến thay vì tuyến tính:

- **Biến đổi lũy thừa (*power-law transformation*):** Với ảnh chuẩn hóa về đoạn $[0, 1]$ (hoặc nhân trả lại với $L - 1$):

$$g(i, j) = (L - 1) \left[ \frac{f(i, j)}{L - 1} \right]^{\gamma}$$

- **Hiệu chỉnh gamma (*gamma correction*):** Để bù trừ độ méo phi tuyến có hệ số $\gamma$ của thiết bị hoặc chủ động làm rõ chi tiết trong vùng tối sâu mà không gây bão hòa cường độ ở vùng sáng cao, ta áp dụng số mũ nghịch đảo $1/\gamma$:

$$g(i, j) = (L - 1) \left[ \frac{f(i, j)}{L - 1} \right]^{1/\gamma}$$

  Khi $\gamma > 1$ (tức số mũ $1/\gamma < 1$), đường cong biến đổi vồng lên trên đường chéo (Hình 2.1a), kéo giãn mạnh dải mức xám thấp (làm sáng rõ vùng bóng tối) và nén nhẹ dải sáng cao. Ngược lại, khi $0 < \gamma < 1$ ($1/\gamma > 1$), phép biến đổi nén vùng tối và làm nổi chi tiết ở vùng quá sáng.

### 2.2.3. Kéo giãn độ tương phản tuyến tính (contrast stretching)

Khi ảnh chụp trong điều kiện sương mù hoặc thiếu sáng khiến toàn bộ mức xám co cụm trong một dải hẹp $[f_{\min}, f_{\max}] \subset [0, L-1]$, phép **kéo giãn độ tương phản** ánh xạ tuyến tính từng đoạn để mở rộng phân bố chiếm trọn dải động $[0, L-1]$:

$$g(i, j) = \operatorname{round}\left( \frac{f(i, j) - f_{\min}}{f_{\max} - f_{\min}} \times (L - 1) \right)$$

- **Ví dụ nhanh:** Xét ảnh 8-bit ($L = 256, L - 1 = 255$) có mức xám thấp nhất $f_{\min} = 50$ và cao nhất $f_{\max} = 200$. Một điểm ảnh có cường độ $f(i, j) = 100$ sau khi kéo giãn sẽ nhận mức xám mới:

$$g(i, j) = \frac{100 - 50}{200 - 50} \times 255 = \frac{50}{150} \times 255 = 85$$

### 2.2.4. Chuẩn hóa thống kê / làm trắng dữ liệu ảnh (image whitening / Z-score normalization)

Trước khi đưa ảnh vào các thuật toán đối sánh tương quan hoặc mạng nơ-ron học sâu, phép chuẩn hóa **Whitening** (chuẩn hóa điểm chuẩn Z-score trên từng kênh) đưa phân bố cường độ điểm ảnh về **trung bình bằng $0$** và **phương sai bằng $1$**:

$$\mu = \frac{1}{W \times H} \sum_{i=1}^{H} \sum_{j=1}^{W} f(i, j), \qquad \sigma^2 = \frac{1}{W \times H} \sum_{i=1}^{H} \sum_{j=1}^{W} \big(f(i, j) - \mu\big)^2$$

$$g(i, j) = \frac{f(i, j) - \mu}{\sqrt{\sigma^2 + \epsilon}}$$

Trong đó $\epsilon > 0$ (ví dụ $\epsilon = 10^{-7}$) là hằng số ổn định số học ngăn phép chia cho $0$ trên các vùng ảnh đồng màu phẳng ($\sigma = 0$).

---

## 2.3. Tăng cường tương phản bằng cân bằng lược đồ xám

### 2.3.1. Cân bằng lược đồ xám toàn cục (global histogram equalization)

Khác với Contrast Stretching chỉ phụ thuộc vào hai giá trị biên $(f_{\min}, f_{\max})$ (rất dễ bị vô hiệu hóa nếu trong ảnh có chỉ một vài điểm nhiễu đen $0$ và trắng $255$), **cân bằng lược đồ xám (*histogram equalization*)** sử dụng toàn bộ phân bố xác suất thực nghiệm của ảnh để dàn trải các mức xám có mật độ điểm ảnh dày đặc ra khoảng rộng hơn, tối đa hóa entropy thông tin thị giác.

Xét ảnh mức xám kích thước $N = H \times W$ điểm ảnh với $L$ mức lượng tử hóa $r_k \in \{0, 1, \dots, L-1\}$. Gọi $n_k = h(k)$ là số lượng điểm ảnh có mức xám $k$. Quy trình biến đổi gồm 3 bước toán học:

1. **Xác suất xuất hiện thực nghiệm (PMF):** $P(r_k) = \frac{n_k}{N}$ với $k = 0, 1, \dots, L-1$.
2. **Hàm phân phối tích lũy (*cumulative distribution function – CDF*):**

$$\operatorname{CDF}(k) = \sum_{j=0}^{k} P(r_j) = \frac{1}{N} \sum_{j=0}^{k} n_j$$

3. **Ánh xạ mức xám đầu ra:**

$$s_k = \operatorname{round}\Big( (L - 1) \times \operatorname{CDF}(k) \Big)$$

![Đường cong toán tử biến đổi điểm ảnh và cân bằng lược đồ xám CDF](figures/fig_ch2_intensity_histogram.png)

*Hình 2.1: (a) Họ đường cong biến đổi cường độ điểm ảnh phi tuyến Gamma và đảo âm bản; (b) Minh họa cân bằng lược đồ xám 8 mức ($L=8$) nhờ hàm phân phối tích lũy $\operatorname{CDF}(v)$.*

#### Ví dụ minh họa 2.1: Tính toán cân bằng lược đồ xám từ bảng thống kê

Cho một ảnh mức xám kích thước $4 \times 4$ ($N = 16$ pixels) với $L = 8$ mức xám ($v \in \{0, 1, \dots, 7\}$). Bảng tần suất $h(v)$ đo được như sau:

| Mức xám gốc $v$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Tần suất $h(v)$** | $4$ | $4$ | $2$ | $2$ | $2$ | $1$ | $1$ | $0$ |
| **Tần suất tích lũy $\sum_{i=0}^{v} h(i)$** | $4$ | $8$ | $10$ | $12$ | $14$ | $15$ | $16$ | $16$ |
| **$\operatorname{CDF}(v)$** | $0.2500$ | $0.5000$ | $0.6250$ | $0.7500$ | $0.8750$ | $0.9375$ | $1.0000$ | $1.0000$ |
| **$7 \times \operatorname{CDF}(v)$** | $1.75$ | $3.50$ | $4.375$ | $5.25$ | $6.125$ | $6.5625$ | $7.00$ | $7.00$ |
| **Mức xám mới $s(v) = \operatorname{round}(7\cdot\operatorname{CDF}(v))$** | **$2$** | **$4$** | **$4$** | **$5$** | **$6$** | **$7$** | **$7$** | **$7$** |

*(Lưu ý: Với giá trị bán nguyên $3.50$, nếu làm tròn chuẩn toán học half-up `round(3.5) = 4`; trong hàm NumPy/Python chuẩn IEEE 754 round-to-even thì `np.round(3.5) = 4`).* Phép ánh xạ $0 \to 2,\; 1 \to 4,\; 2 \to 4,\; 3 \to 5,\; 4 \to 6,\; 5,6,7 \to 7$ đã nâng độ sáng và trải rộng bức ảnh vốn bị dồn nặng ở vùng tối $\{0, 1\}$ ra toàn dải $[2, 7]$ (Hình 2.1b).

### 2.3.2. Cân bằng lược đồ xám thích ứng giới hạn tương phản (CLAHE)

- **Hạn chế của cân bằng toàn cục:** Khi bức ảnh đồng thời chứa cả vùng bóng râm rất tối và vùng phản chiếu rất sáng, `equalizeHist` toàn cục dễ làm bão hòa mức trắng làm mất chi tiết vùng sáng, đồng thời khuếch đại dữ dội các hạt nhiễu nền ở những vùng ảnh phẳng rộng lớn (như bầu trời, mặt tường đồng màu có đỉnh histogram rất nhọn khiến độ dốc CDF tăng dựng đứng).
- **Giải pháp CLAHE (*contrast limited adaptive histogram equalization*):**
  1. **Thích ứng cục bộ (*adaptive tile grid*):** Chia bức ảnh thành lưới các ô chữ nhật nhỏ (ví dụ `tileGridSize = (8, 8)`) và tính cân bằng lược đồ xám riêng biệt trên từng ô, kết hợp nội suy song tuyến tính (*bilinear interpolation*) tại ranh giới giữa các ô để triệt tiêu vết ghép khối.
  2. **Giới hạn tương phản (*clip limit*):** Trước khi tích lũy tính CDF trên mỗi ô, mọi cột bin vượt quá ngưỡng `clipLimit` đều bị cắt ngọn và phân phối lại phần diện tích dư đồng đều cho toàn bộ các bin khác. Cơ chế này khống chế độ dốc tối đa của hàm biến đổi CDF, ngăn chặn triệt để hiện tượng khuếch đại nhiễu nền.

---

## 2.4. Các phép biến đổi hình học (geometric transformations)

Khác với toán tử điểm ảnh làm thay đổi *giá trị cường độ* tại chỗ, **biến đổi hình học** tái bố trí *vị trí không gian* của các điểm ảnh nhằm hiệu chỉnh kích thước, góc xoay hoặc nắn phẳng biến dạng phối cảnh 3D.

### 2.4.1. Biểu diễn ma trận trong hệ tọa độ đồng nhất (homogeneous coordinates)

Bằng cách mở rộng tọa độ Descartes 2D $(x, y)$ thành vector **tọa độ đồng nhất** 3 chiều $\mathbf{v} = [x, y, 1]^T$, mọi phép biến đổi hình học (bao gồm cả phép tịnh tiến vốn không tuyến tính trong $\mathbb{R}^2$) đều quy về một phép nhân ma trận thống nhất:

$$\mathbf{v}' = \mathbf{M} \cdot \mathbf{v}$$

1. **Thu phóng (*scaling*) và Tịnh tiến (*translation*):**

$$\begin{bmatrix} x' \\ y' \\ 1 \end{bmatrix} = \begin{bmatrix} s_x & 0 & t_x \\ 0 & s_y & t_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$$

2. **Phép xoay (*rotation*) và Lưu ý về Hệ trục tọa độ ảnh OpenCV:**
   Trong hệ tọa độ Descartes chuẩn (trục $X$ sang phải, trục $Y$ hướng lên trên), ma trận xoay ngược chiều kim đồng hồ (*CCW*) một góc $\theta$ quanh gốc tọa độ $(0, 0)$ là:

$$\mathbf{R}(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$$

   *(Lưu ý kỹ thuật: Trên ma trận ảnh số và OpenCV, trục $Y$ hướng thẳng xuống dưới nên cùng ma trận $\mathbf{R}(\theta)$ trên sẽ tạo hiệu ứng xoay thuận chiều kim đồng hồ trên màn hình. Do đó, hàm `cv2.getRotationMatrix2D(center, angle, scale)` của OpenCV đảo dấu thành phần $\sin\theta$ bên trong ma trận $2 \times 3$ để đảm bảo quy ước trực quan: `angle > 0` luôn xoay ảnh **ngược chiều kim đồng hồ** trên màn hình hiển thị!).*

### 2.4.2. Phân biệt biến đổi affine và biến đổi phối cảnh (perspective / homography)

![So sánh biến đổi hình học Affine và Perspective](figures/fig_ch2_affine_perspective.png)

*Hình 2.2: Đối chiếu tính chất hình học của biến đổi affine (bảo toàn tính song song) và biến đổi Perspective/homography (mô phỏng hội tụ phối cảnh 3D).*

**Bảng 2.2:** Quy tắc phân biệt Biến đổi affine và biến đổi phối cảnh (Perspective)

| Tiêu chí kỹ thuật | Biến đổi affine (*Affine transformation*) | Biến đổi phối cảnh (*perspective / homography*) |
| :--- | :--- | :--- |
| **Kích thước ma trận & Bậc tự do** | Ma trận $2 \times 3$ (hoặc $3 \times 3$ có hàng cuối $[0, 0, 1]$) — gồm **6 bậc tự do** (tổ hợp Tịnh tiến, Xoay, Thu phóng, Kéo xiên *Shearing*). | Ma trận đồng nhất $3 \times 3$ tổng quát (định chuẩn đến một hằng số tỷ lệ) — gồm **8 bậc tự do**: $[wx', wy', w]^T = \mathbf{H}[x, y, 1]^T$. |
| **Số cặp điểm mốc cần thiết** | Xác định duy nhất từ **3 cặp điểm** không thẳng hàng (`cv2.getAffineTransform`). | Xác định duy nhất từ **4 cặp điểm** không có 3 điểm nào thẳng hàng (`cv2.getPerspectiveTransform`). |
| **Tính chất hình học bất biến** | **Luôn bảo toàn tính song song** và tỷ lệ độ dài trên cùng đường thẳng (hình chữ nhật biến thành hình bình hành). | **Không bảo toàn tính song song** (bảo toàn tính thẳng hàng); các đường thẳng song song ngoài thực tế hội tụ tại điểm tụ (*vanishing point*). |
| **Ứng dụng thực tế** | Căn chỉnh xoay – trượt – co giãn khuôn mặt hoặc chi tiết cơ khí chụp vuông góc với trục quang học camera. | Làm phẳng trang tài liệu chụp nghiêng góc (*document scanner*), nắn biển số xe, ghép ảnh toàn cảnh *Panorama*. |

---

## 2.5. Thực hành lập trình với Python và OpenCV

**Bảng 2.3:** Các hàm OpenCV trọng tâm trong Chương 2

| Hàm OpenCV | Tham số chính | Chức năng kỹ thuật |
| :--- | :--- | :--- |
| `cv2.cvtColor()` | `src, code` | Chuyển đổi qua lại giữa các không gian màu (`COLOR_BGR2HSV`, `COLOR_BGR2GRAY`, `COLOR_BGR2RGB`). |
| `cv2.inRange()` | `src, lowerb, upperb` | Tạo mặt nạ nhị phân (*binary mask*): điểm ảnh nằm trong ngưỡng `[lowerb, upperb]` nhận `255`, ngược lại nhận `0`. |
| `cv2.equalizeHist()` | `src` | Cân bằng lược đồ xám toàn cục trên ảnh đơn kênh 8-bit (`uint8`). |
| `cv2.createCLAHE()` | `clipLimit, tileGridSize` | Khởi tạo bộ cân bằng lược đồ xám cục bộ thích ứng giới hạn tương phản CLAHE. |
| `cv2.getRotationMatrix2D()` | `center, angle, scale` | Sinh ma trận xoay và thu phóng $2 \times 3$ quanh tâm `center`. |
| `cv2.getAffineTransform()` | `src_pts3, dst_pts3` | Giải hệ phương trình tuyến tính tìm ma trận Affine $2 \times 3$ từ 3 cặp điểm mốc. |
| `cv2.getPerspectiveTransform()` | `src_pts4, dst_pts4` | Tìm ma trận phối cảnh homography $3 \times 3$ từ 4 cặp điểm góc tương ứng. |
| `cv2.warpAffine()` / `warpPerspective()` | `src, M, dsize` | Thực thi nội suy ánh xạ hình học bức ảnh nguồn theo ma trận biến đổi `M`. |

#### Thực hành 2.1: Phân đoạn vật thể bền vững theo màu sắc trong không gian HSV

```python
import cv2
import numpy as np

# 1. Đọc ảnh màu (chuẩn BGR mặc định của OpenCV) và chuyển sang không gian HSV
image = cv2.imread("sample_color.jpg")
hsv_image = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

# 2. Thiết lập ngưỡng lọc màu Xanh dương (Blue) trong OpenCV HSV:
#    Hue thuộc [0, 179] (dải xanh dương ~ 100..140); Saturation & Value thuộc [0, 255]
lower_blue = np.array([100, 50, 50], dtype=np.uint8)
upper_blue = np.array([140, 255, 255], dtype=np.uint8)

# 3. Sinh mặt nạ nhị phân và trích lọc vùng đối tượng bằng phép Bitwise-AND
mask = cv2.inRange(hsv_image, lower_blue, upper_blue)
segmented = cv2.bitwise_and(image, image, mask=mask)

cv2.imwrite("blue_mask.png", mask)
cv2.imwrite("blue_segmented.jpg", segmented)
```

#### Thực hành 2.2: Đối chiếu cân bằng histogram toàn cục và CLAHE

```python
import cv2
import numpy as np

# 1. Đọc ảnh thiếu tương phản ở chế độ mức xám 8-bit
gray_img = cv2.imread("low_contrast.jpg", cv2.IMREAD_GRAYSCALE)

# 2. Cân bằng lược đồ xám toàn cục (Global Histogram Equalization)
global_eq = cv2.equalizeHist(gray_img)

# 3. Cân bằng thích ứng cục bộ CLAHE (ngưỡng cắt tương phản 2.0 trên lưới ô 8x8)
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
clahe_eq = clahe.apply(gray_img)

# 4. Ghép ngang ba ảnh (Ảnh gốc | Toàn cục | CLAHE) để đánh giá trực quan
comparison = np.hstack((gray_img, global_eq, clahe_eq))
cv2.imwrite("histogram_vs_clahe.jpg", comparison)
```

#### Thực hành 2.3: Xoay ảnh, biến đổi affine và nắn phẳng phối cảnh (perspective warp)

```python
import cv2
import numpy as np

img = cv2.imread("document_skewed.jpg")
rows, cols = img.shape[:2]

# --- Phần A: Xoay ảnh 45 độ ngược chiều kim đồng hồ quanh tâm ảnh ---
center = (cols / 2.0, rows / 2.0)
M_rot = cv2.getRotationMatrix2D(center, angle=45.0, scale=1.0)
rotated_img = cv2.warpAffine(img, M_rot, (cols, rows))

# --- Phần B: Biến đổi affine từ 3 cặp điểm mốc không thẳng hàng ---
pts_src_aff = np.float32([[50, 50], [200, 50], [50, 200]])
pts_dst_aff = np.float32([[10, 100], [200, 50], [100, 250]])
M_aff = cv2.getAffineTransform(pts_src_aff, pts_dst_aff)
affine_img = cv2.warpAffine(img, M_aff, (cols, rows))

# --- Phần C: Nắn phẳng tài liệu/biển số chụp nghiêng bằng Perspective (4 đỉnh góc) ---
pts_doc = np.float32([[75, 110], [420, 85], [465, 580], [40, 610]])
W_out, H_out = 400, 550
pts_flat = np.float32([[0, 0], [W_out - 1, 0], [W_out - 1, H_out - 1], [0, H_out - 1]])
H_persp = cv2.getPerspectiveTransform(pts_doc, pts_flat)
rectified_doc = cv2.warpPerspective(img, H_persp, (W_out, H_out))

cv2.imwrite("rectified_document.jpg", rectified_doc)
```

---

## 2.6. Câu hỏi ôn tập và bài tập Chương 2

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.2**).*

### Phần A: Câu hỏi ôn tập lý thuyết

- **Câu 2.1:** Giải thích lý do kỹ thuật vì sao trong các hệ thống nhận diện biển báo giao thông ngoài trời, ảnh đầu vào thường được chuyển từ không gian **RGB** sang **HSV** trước khi phân ngưỡng màu. Lập bảng so sánh ba mô hình **RGB, HSV và CMYK** theo các tiêu chí: *Cơ chế phối màu*, *Ứng dụng chính* và *Đặc tính trong xử lý ảnh*.
- **Câu 2.2:** Khi xây dựng ứng dụng quét và làm phẳng trang giấy tài liệu bị chụp nghiêng từ camera điện thoại (tương tự *CamScanner*), cần sử dụng phép biến đổi **Affine** hay **Perspective Transformation**? Phân tích cơ sở hình học của lựa chọn đó.
- **Câu 2.3:** Phân tích vai trò toán học của **hàm phân phối tích lũy (*CDF*)** trong công thức cân bằng lược đồ xám. Tại sao kỹ thuật **CLAHE** với tham số `clipLimit` lại khắc phục được nhược điểm khuếch đại nhiễu nền của cân bằng lược đồ xám toàn cục?

### Phần B: Bài tập tính toán và lập trình tổng hợp

- **Bài 2.1 (Cân bằng lược đồ xám trên ma trận ảnh $4 \times 4$):** Cho ma trận ảnh mức xám kích thước $4 \times 4$ ($N = 16$ pixels) với số mức lượng tử hóa $L = 8$ (miền giá trị $\{0, 1, \dots, 7\}$):

$$\mathbf{I} = \begin{bmatrix} 1 & 1 & 2 & 2 \\ 1 & 1 & 2 & 2 \\ 4 & 4 & 5 & 5 \\ 4 & 4 & 5 & 5 \end{bmatrix}$$

  1. Thống kê tần suất $n_k$ và tính xác suất xuất hiện $P(r_k) = \frac{n_k}{16}$ cho toàn bộ các mức xám $k \in \{0, \dots, 7\}$.
  2. Tính hàm phân phối tích lũy $\operatorname{CDF}(k)$ tương ứng.
  3. Áp dụng công thức $s_k = \operatorname{round}\big(7 \times \operatorname{CDF}(k)\big)$, viết đầy đủ ma trận ảnh đầu ra $\mathbf{I}_{\mathrm{eq}}$ sau khi cân bằng lược đồ xám.

- **Bài 2.2 (Toán tử điểm ảnh: Biến đổi tuyến tính, hiệu chỉnh gamma & kéo giãn tương phản):**
  1. Cho ma trận ảnh xám 8-bit kích thước $3 \times 3$:

$$\mathbf{f} = \begin{bmatrix} 100 & 120 & 130 \\ 140 & 150 & 160 \\ 170 & 180 & 190 \end{bmatrix}$$

     Tính ma trận $\mathbf{g}_1$ sau phép biến đổi tuyến tính với $a = 1.2, b = 50$ (có cắt ngưỡng bão hòa ở $255$), và ma trận $\mathbf{g}_2$ sau phép hiệu chỉnh Gamma chuẩn hóa 8-bit $g_2 = \operatorname{round}\big(255 \cdot (f/255)^{1/\gamma}\big)$ với $\gamma = 2.0$.
  2. Thực hiện kéo giãn độ tương phản (*contrast stretching*) mở rộng ra toàn dải $[0, 255]$ ($L = 256$) cho ma trận ảnh:

$$\mathbf{I}_c = \begin{bmatrix} 52 & 55 & 61 \\ 59 & 79 & 80 \\ 85 & 90 & 100 \end{bmatrix}$$

- **Bài 2.3 (Chuẩn hóa thống kê whitening trên ảnh đa kênh):** Cho một vùng ảnh 3 kênh $R, G, B$ kích thước $2 \times 2$ (dữ liệu cảm biến chưa chuẩn hóa):

$$\mathbf{R} = \begin{bmatrix} 100 & 150 \\ 200 & 250 \end{bmatrix}, \quad \mathbf{G} = \begin{bmatrix} 120 & 170 \\ 220 & 270 \end{bmatrix}, \quad \mathbf{B} = \begin{bmatrix} 130 & 180 \\ 230 & 280 \end{bmatrix}$$

  Hãy tính kỳ vọng $\mu$, độ lệch chuẩn $\sigma$ trên từng kênh riêng biệt và viết kết quả ma trận chuẩn hóa làm trắng $\mathbf{g} = \frac{\mathbf{f} - \mu}{\sigma}$ cho cả ba kênh. Nhận xét kết quả thu được giữa ba kênh sau chuẩn hóa.

- **Bài 2.4 (Thiết lập ma trận xoay và hệ tọa độ màn hình):** Thiết lập tường minh ma trận xoay $\mathbf{R}(90^\circ)$ kích thước $2 \times 2$ trong hệ tọa độ Descartes để xoay điểm $(x, y)$ góc $90^\circ$ ngược chiều kim đồng hồ quanh gốc $(0, 0)$. Kiểm nghiệm tác động của ma trận này lên điểm $P(4, 2)$ khi đặt trên hệ tọa độ màn hình OpenCV (gốc ở góc trên-trái, trục $Y$ hướng xuống dưới) và giải thích sự đảo chiều quay quan sát được.

- **Bài 2.5 (Bài tập lập trình tổng hợp):**
  1. Viết hàm Python `gray_world_white_balance(img_bgr)` cài đặt thuật toán cân bằng trắng tự động theo giả thuyết *Gray World*.
  2. Xây dựng kịch bản kết hợp lọc ngưỡng màu trong không gian **HSV** (tách vùng biển số xe nền vàng hoặc trắng), tìm 4 đỉnh biên bao và áp dụng `cv2.warpPerspective()` để cắt và xoay thẳng biển số xe chụp nghiêng góc về khung chuẩn $320 \times 100$ pixels.

---

# CHƯƠNG 3: LỌC KHÔNG GIAN, MIỀN TẦN SỐ VÀ KHỬ NHIỄU ẢNH

> [!IMPORTANT]
> **Mục tiêu học tập Chương 3:**
> - Nắm vững bản chất toán học của **phép tích chập hai chiều (*2D convolution*)** và **tương quan chéo (*cross-correlation*)**, quy trình trượt mặt nạ lọc (*kernel*), cơ chế mở rộng biên (*VALID / SAME padding*) và bước nhảy (*stride*).
> - Phân biệt cơ chế vật lý của nhiễu cộng **Gaussian** và nhiễu xung **muối tiêu (*salt & pepper*)**; lựa chọn và vận dụng chính xác các bộ lọc làm mịn tuyến tính (**Box, Gaussian**) cũng như bộ lọc phi tuyến bảo toàn cạnh (**Median, Bilateral, Wavelet**).
> - Hiểu và tính toán được các toán tử vi phân không gian bậc nhất (**Sobel**) và bậc hai (**Laplacian**) để dò biên cơ bản và làm sắc nét ảnh (*image sharpening*).
> - Giải thích được ý nghĩa vật lý của miền tần số trong xử lý ảnh, quy trình thực thi **biến đổi Fourier nhanh hai chiều (2D FFT)**, dịch tâm phổ và hiển thị phổ biên độ logarit.
> - Thành thạo cài đặt phép nhân chập 2D, mô phỏng nhiễu, khử nhiễu và phân tích phổ tần số bằng **NumPy, SciPy và OpenCV**.

---

## 3.1. Phép tích chập hai chiều (2D convolution) và lọc tuyến tính

Khác với toán tử điểm ảnh ở Chương 2 chỉ khảo sát từng pixel cô lập, **Bộ lọc không gian (*spatial filter / neighborhood operator*)** xác định giá trị điểm ảnh đầu ra dựa trên sự kết hợp có trọng số của các điểm ảnh trong một vùng lân cận không gian xung quanh nó. Phép toán nền tảng chi phối toàn bộ các bộ lọc không gian tuyến tính — và đồng thời là viên gạch cốt lõi của mạng nơ-ron tích chập (CNN) ở Chương 8 — chính là **phép tích chập hai chiều (*2D convolution*)**.

### 3.1.1. Định nghĩa toán học: Tích chập (convolution) và tương quan chéo (cross-correlation)

Cho ảnh đầu vào hai chiều $f(i, j)$ và một mặt nạ lọc (*filter mask / kernel*) $\mathbf{h}$ kích thước lẻ $(2n+1) \times (2n+1)$ (thường là $3 \times 3$, $5 \times 5$ hoặc $7 \times 7$) với chỉ số tâm đặt tại $(0, 0)$:

1. **Tích chập rời rạc hai chiều (*discrete 2D convolution*):**

$$g(i, j) = (f * h)(i, j) = \sum_{k=-n}^{n} \sum_{l=-n}^{n} h(k, l) \cdot f(i - k, j - l)$$

2. **Tương quan chéo hai chiều (*2D cross-correlation*):**

$$g(i, j) = (f \star h)(i, j) = \sum_{k=-n}^{n} \sum_{l=-n}^{n} h(k, l) \cdot f(i + k, j + l)$$

> [!NOTE]
> **Lưu ý Kỹ thuật – Convolution vs. Cross-Correlation trong các thư viện lập trình:**
> Về mặt đại số thuần túy, phép **Convolution** tương đương với việc **xoay mặt nạ Kernel $180^\circ$** (lật đối xứng qua cả trục ngang lẫn trục dọc) rồi mới thực hiện phép **Cross-Correlation**.
> Trong thực hành kỹ thuật, hầu hết các hàm lọc ảnh và học sâu như `cv2.filter2D()` trong OpenCV, `imfilter()` trong MATLAB hay `Conv2d` trong PyTorch/TensorFlow đều cài đặt trực tiếp công thức **Cross-Correlation** (nhân tương ứng từng vị trí mặt nạ với vùng ảnh con mà không lật). Đối với mọi mặt nạ lọc đối xứng tâm (như *Box, Gaussian, Laplacian*), hai phép toán cho kết quả **hoàn toàn trùng khớp**; đối với mặt nạ bất đối xứng (như *Sobel*), việc lật $180^\circ$ chỉ làm đảo dấu hướng đạo hàm quy ước. Trong giáo trình này, khi tính tay áp trực tiếp mặt nạ lên vùng ảnh con theo chuẩn OpenCV/CNN, ta thực hiện quy trình 3 bước trực quan **Trượt – Nhân – Cộng (*slide – multiply – sum*)**.

### 3.1.2. Mở rộng biên (padding), bước trượt (stride) và kích thước ảnh đầu ra

Khi tâm của mặt nạ lọc $K \times K$ tiến sát rìa bức ảnh, một phần mặt nạ sẽ vươn ra ngoài phạm vi biên ảnh gốc. Hai siêu tham số điều khiển hình học của phép tích chập gồm:

1. **Mở rộng biên (*padding – $p$*):**
   - **VALID Padding ($p = 0$):** Không thêm biên phụ; mặt nạ chỉ trượt ở các vị trí nằm trọn bên trong ảnh gốc. Kết quả là ảnh đầu ra bị thu hẹp kích thước (ví dụ: ảnh $5 \times 5$ nhân chập với Kernel $3 \times 3$ thu gọn còn $3 \times 3$).
   - **SAME Padding:** Bọc thêm $p = \lfloor K/2 \rfloor$ lớp điểm ảnh xung quanh bốn cạnh biên (với $K = 3 \implies p = 1$) để giữ nguyên kích thước ảnh đầu ra bằng đúng ảnh đầu vào (khi bước trượt $s = 1$). Các chiến lược điền giá trị biên phổ biến gồm: **Zero Padding** (điền giá trị $0$), **Replicate / Border Padding** (lặp lại giá trị pixel sát mép biên — giúp tránh tạo cạnh giả màu đen ở rìa ảnh) và **Reflect Padding** (đối xứng gương qua biên).
   - *Ý nghĩa trong học sâu:* Trong kiến trúc mạng tích chập sâu hàng chục tầng, `SAME` padding ngăn bản đồ đặc trưng (*feature MAP*) bị co rút dần về $1 \times 1$ và bảo toàn thông tin vật thể nằm gần rìa khung hình.

2. **Bước trượt (*stride – $s$*):** Là số điểm ảnh mà mặt nạ dịch chuyển sau mỗi bước tính theo chiều ngang và chiều dọc. Khi $s > 1$, phép tích chập kết hợp đồng thời trích xuất đặc trưng và giảm độ phân giải không gian (*spatial downsampling*).

3. **Công thức tổng quát tính kích thước đầu ra:** Với ảnh đầu vào $H_{\mathrm{in}} \times W_{\mathrm{in}}$, mặt nạ vuông $K \times K$, độ rộng đệm biên $p$ và bước trượt $s$, kích thước ảnh đầu ra $H_{\mathrm{out}} \times W_{\mathrm{out}}$ được xác định bởi:

$$H_{\mathrm{out}} = \left\lfloor \frac{H_{\mathrm{in}} + 2p - K}{s} \right\rfloor + 1, \qquad W_{\mathrm{out}} = \left\lfloor \frac{W_{\mathrm{in}} + 2p - K}{s} \right\rfloor + 1$$

---

## 3.2. Các bộ lọc làm mịn tuyến tính (linear smoothing filters)

Làm mịn ảnh (*smoothing / blurring*) nhằm triệt tiêu nhiễu tần số cao hoặc làm mờ các chi tiết nhỏ không mong muốn trước khi trích xuất biên cạnh đối tượng lớn. Để không làm thay đổi độ sáng trung bình của ảnh, tổng toàn bộ các trọng số trong mặt nạ làm mịn luôn được chuẩn hóa bằng $1$ ($\sum_{k,l} h(k,l) = 1$).

1. **Bộ lọc trung bình (*box / averaging filter*):**
   Phân bổ trọng số đồng đều cho mọi điểm ảnh trong cửa sổ $(2n+1) \times (2n+1)$. Với kích thước $3 \times 3$:

$$\mathbf{K}_{\mathrm{box}} = \frac{1}{9} \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

   *Ưu – nhược điểm:* Tính toán cực nhanh (có thể tối ưu $O(1)$ mỗi pixel bằng *Integral Image*), nhưng do cắt cụt đột ngột ở rìa cửa sổ vuông nên dễ gây nhòe biên cạnh và tạo hiệu ứng **nhiễu vân khối (*blocky / ringing artifacts*)**.

2. **Bộ lọc Gaussian (*Gaussian smoothing filter*):**
   Xác định trọng số dựa trên hàm mật độ phân bố chuẩn hai chiều đẳng hướng có độ lệch chuẩn không gian $\sigma > 0$:

$$G_{\sigma}(x, y) = \frac{1}{2\pi\sigma^2} \exp\left( -\frac{x^2 + y^2}{2\sigma^2} \right)$$

   Xấp xỉ nguyên chuẩn mực cho mặt nạ Gaussian $3 \times 3$ ($\sigma \approx 0.85$) có dạng:

$$\mathbf{K}_{\mathrm{gauss}} = \frac{1}{16} \begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{bmatrix}$$

   *Ưu điểm vượt trội:* Trọng số đạt cực đại tại tâm và suy giảm êm theo khoảng cách Euclid ra xung quanh, mô phỏng trung thực đặc tính tán xạ quang học tự nhiên, không gây vân khối giả và có **tính khả tách (*separability*)** — nhân chập 2D với mặt nạ $K \times K$ tách được thành hai phép nhân chập 1D liên tiếp ($K \times 1$ và $1 \times K$), giảm chi phí tính toán từ $O(K^2)$ xuống $O(2K)$ trên mỗi pixel!

---

## 3.3. Các bộ lọc khử nhiễu phi tuyến và bảo toàn cạnh

Trong thực tế thu nhận ảnh, nhiễu xuất hiện dưới hai dạng điển hình: (1) **Nhiễu cộng Gaussian (*additive white Gaussian noise*)** sinh ra do dao động nhiệt điện tử trên cảm biến; và (2) **Nhiễu xung muối tiêu (*salt & pepper impulse noise*)** sinh ra do lỗi truyền dẫn bit hoặc điểm chết cảm biến, tạo ra các đốm trắng cực đại ($255$) và đen cực tiểu ($0$) rải rác. Các bộ lọc tuyến tính làm nhòe mạnh đường biên vật thể và không thể triệt tiêu hoàn toàn đốm nhiễu xung (chỉ tán nhòe đốm trắng thành vệt xám mờ). Ba kỹ thuật lọc phi tuyến giải quyết hiệu quả bài toán này gồm:

### 3.3.1. Bộ lọc trung vị (median filter)

**Cơ chế:** Tại mỗi vị trí cửa sổ $K \times K$, thuật toán thu thập toàn bộ $K^2$ giá trị cường độ điểm ảnh, **sắp xếp chúng theo thứ tự tăng dần** và lấy **giá trị trung vị (*median* – phần tử đứng chính giữa dãy)** gán cho điểm ảnh tâm.

- **Đặc tính:** Là giải pháp đặc trị nhiễu **muối tiêu (*salt & pepper*)** (Hình 3.1b–c). Các giá trị ngoại lai cực đoan ($0$ và $255$) luôn bị đẩy dạt về hai đầu mút của mảng sắp xếp nên bị loại bỏ hoàn toàn mà không hề làm nhiễm bẩn giá trị trung vị, đồng thời giữ đường biên vật thể sắc nét hơn nhiều so với lọc trung bình.

### 3.3.2. Bộ lọc song phương (bilateral filter)

**Cơ chế:** Là bộ lọc làm mịn **bảo toàn cạnh (*edge-preserving smoothing*)** tiêu biểu nhờ kết hợp tích hai hàm trọng số Gaussian: **Trọng số khoảng cách không gian** $G_{\sigma_s}$ và **trọng số chênh lệch cường độ sáng** $G_{\sigma_r}$:

$$I_{\mathrm{bilateral}}(\mathbf{p}) = \frac{1}{W_{\mathbf{p}}} \sum_{\mathbf{q} \in \Omega_{\mathbf{p}}} G_{\sigma_s}\big(\|\mathbf{p} - \mathbf{q}\|_2\big) \cdot G_{\sigma_r}\big(|I(\mathbf{p}) - I(\mathbf{q})|\big) \cdot I(\mathbf{q})$$

Trong đó $W_{\mathbf{p}}$ là hệ số chuẩn hóa tổng trọng số tại điểm $\mathbf{p}$. Nếu điểm lân cận $\mathbf{q}$ nằm sát $\mathbf{p}$ về mặt hình học ($\|\mathbf{p}-\mathbf{q}\|_2$ nhỏ) nhưng nằm ở **bờ bên kia của một biên cạnh sắc nét** ($|I(\mathbf{p}) - I(\mathbf{q})|$ rất lớn), thừa số $G_{\sigma_r}$ sẽ suy giảm gần về $0$, ngăn không cho hai vùng sáng – tối pha trộn qua biên. Nhờ vậy, bộ lọc làm mịn mượt các vùng bề mặt phẳng nhưng giữ nguyên độ sắc sảo của ranh giới vật thể.

### 3.3.3. Khử nhiễu trên miền biến đổi Wavelet (Wavelet denoising)

Phép biến đổi Wavelet rời rạc (*discrete Wavelet transform – DWT*) phân rã bức ảnh đa phân giải thành dải xấp xỉ tần số thấp (LL) và các dải chi tiết tần số cao theo hướng ngang (LH), dọc (HL) và chéo (HH). Do năng lượng cấu trúc biên thực tập trung vào một số ít hệ số Wavelet biên độ lớn, trong khi nhiễu trắng phân tán đều thành các hệ số biên độ nhỏ, kỹ thuật co ngưỡng mềm (*soft thresholding*) triệt tiêu nhiễu tinh vi mà vẫn bảo tồn kết cấu tự nhiên.

**Bảng 3.1:** Tổng hợp đối chiếu các bộ lọc làm mịn và khử nhiễu không gian

| Bộ lọc | Bản chất toán học | Loại nhiễu tối ưu | Khả năng bảo toàn cạnh | Độ phức tạp / Tốc độ | Ứng dụng điển hình |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Box Filter** | Tuyến tính (trọng số đều) | Nhiễu nhẹ | Rất thấp (nhòe biên, vân khối) | Rất thấp / Cực nhanh | Làm mờ sơ bộ tốc độ cao, tính trung bình cục bộ. |
| **Gaussian Filter** | Tuyến tính (trọng số chuẩn) | Nhiễu Gaussian | Trung bình | Thấp / Nhanh (khả tách) | Tiền xử lý chuẩn trước khi dò biên Canny, xây dựng tháp tỷ lệ SIFT. |
| **Median Filter** | Phi tuyến (thống kê thứ tự) | Nhiễu muối tiêu (*salt & pepper*) | Tốt | Trung bình (cần sắp xếp) | Khử đốm nhiễu xung trắng/đen trên cảm biến công nghiệp, y sinh. |
| **Bilateral Filter** | Phi tuyến (trọng số kép) | Nhiễu Gaussian | Rất tốt (giữ sắc biên) | Cao / Chậm | Làm mịn bề mặt bảo toàn chi tiết biên, tiền xử lý phân đoạn ảnh. |

---

## 3.4. Toán tử đạo hàm không gian: Dò biên cơ bản và làm sắc nét ảnh

Biên cạnh (*edge*) trong ảnh số tương ứng với vị trí có sự biến thiên đột ngột về cường độ sáng. Trên miền rời rạc, tốc độ biến thiên được xấp xỉ bằng phép sai phân hữu hạn (đạo hàm bậc nhất và bậc hai).

### 3.4.1. Toán tử Sobel (đạo hàm bậc nhất theo hướng)

Toán tử **Sobel** kết hợp làm mịn Gaussian dọc trục vuông góc với sai phân trung tâm dọc trục khảo sát thông qua cặp mặt nạ $3 \times 3$ dò biên dọc ($\mathbf{K}_x$) và biên ngang ($\mathbf{K}_y$):

$$\mathbf{K}_x = \begin{bmatrix} -1 & 0 & +1 \\ -2 & 0 & +2 \\ -1 & 0 & +1 \end{bmatrix}, \qquad \mathbf{K}_y = \begin{bmatrix} +1 & +2 & +1 \\ 0 & 0 & 0 \\ -1 & -2 & -1 \end{bmatrix}$$

*(Lưu ý: Một số tài liệu và hàm `cv2.Sobel` dùng quy ước dấu ngược lại cho $\mathbf{K}_y$ để chiều dương khớp với chiều tăng chỉ số hàng hướng xuống dưới; điều này không làm thay đổi biên độ tổng hợp $G$).* Sau khi tính hai thành phần đạo hàm riêng $\mathbf{G}_x = \mathbf{I} \star \mathbf{K}_x$ và $\mathbf{G}_y = \mathbf{I} \star \mathbf{K}_y$, **biên độ gradient (*gradient magnitude*)** và **góc hướng gradient (*gradient orientation*)** được xác định bởi:

$$G(i, j) = \sqrt{G_x^2(i, j) + G_y^2(i, j)}, \qquad \theta(i, j) = \operatorname{atan2}\big(G_y(i, j),\; G_x(i, j)\big)$$

### 3.4.2. Toán tử Laplacian (đạo hàm bậc hai) và mặt nạ làm sắc nét (sharpening)

Toán tử **Laplacian** đẳng hướng $\nabla^2 f = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2}$ có xấp xỉ rời rạc 4-lân cận chuẩn:

$$\mathbf{K}_{\mathrm{lap}} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$$

(tổng các phần tử bằng $0$, nên đáp ứng bằng $0$ trên mọi vùng ảnh phẳng). Để **làm sắc nét ảnh (*image sharpening*)**, ta trừ đi thành phần Laplacian khỏi ảnh gốc nhằm tăng cường độ vọt biên tại ranh giới sáng – tối:

$$g(i, j) = f(i, j) - \nabla^2 f(i, j) \iff \mathbf{h}_{\mathrm{sharp}} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix} - \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 & 0 \\ -1 & 5 & -1 \\ 0 & -1 & 0 \end{bmatrix}$$

*(Tổng trọng số của $\mathbf{h}_{\mathrm{sharp}}$ đúng bằng $1$, giúp bảo toàn nguyên vẹn độ sáng trung bình trên vùng nền phẳng nhưng làm nổi rõ đường nét biên cạnh).*

---

## 3.5. Biến đổi Fourier hai chiều trong xử lý ảnh (2D DFT & FFT)

![Minh họa khử nhiễu muối tiêu bằng Median Filter và Phổ biên độ Fourier 2D](figures/fig_ch3_denoising_fft.png)

*Hình 3.1: (a–c) Khử nhiễu xung muối tiêu bằng bộ lọc Trung vị $3\times 3$ bảo toàn biên hình học; (d) Phổ biên độ logarit của biến đổi Fourier 2D sau khi dịch tâm.*

### 3.5.1. Bản chất miền không gian và miền tần số

**Biến đổi Fourier rời rạc hai chiều (*2D discrete Fourier transform – DFT*)** phân tích một bức ảnh kích thước $H \times W$ thành tổng chồng chập của các sóng phẳng điều hòa phức hai chiều có tần số không gian $(u, v)$ khác nhau:

$$F(u, v) = \sum_{x=0}^{H-1} \sum_{y=0}^{W-1} f(x, y) \exp\left[ -j 2\pi \left( \frac{ux}{H} + \frac{vy}{W} \right) \right]$$

Thuật toán **biến đổi Fourier nhanh (*fast Fourier transform – FFT*)** giảm độ phức tạp tính toán từ $O(N^2)$ xuống $O(N \log_2 N)$ (với $N = H \times W$). Trên miền tần số:

- **Thành phần tần số thấp (*low frequencies*):** Tương ứng với các vùng nền phẳng, sự chuyển sắc êm ái và hình khối tổng thể — tập trung phần lớn năng lượng bức ảnh (điểm $F(0, 0)$ gọi là thành phần một chiều **DC**, tỷ lệ trực tiếp với cường độ sáng trung bình toàn ảnh).
- **Thành phần tần số cao (*high frequencies*):** Tương ứng với các đường biên sắc nét, kết cấu chi tiết mảnh và nhiễu hạt ngẫu nhiên.
- **Nhiễu có tính chu kỳ (*periodic noise*):** Chẳng hạn các sọc vân giao thoa điện từ trên ảnh quét — rất khó khử bằng cửa sổ nhỏ trong miền không gian nhưng lại hội tụ thành các điểm sáng đối xứng cô lập trên phổ Fourier, dễ dàng loại bỏ triệt để bằng bộ lọc chắn dải (*notch filter*).

### 3.5.2. Quy trình 4 bước phân tích và hiển thị phổ biên độ Fourier

1. **Chuyển sang ảnh đơn kênh mức xám:** Nạp ảnh ở chế độ `Grayscale`.
2. **Biến đổi FFT 2D:** Tính ma trận hệ số phức $F(u, v) = \text{FFT2}(f)$ bằng `np.fft.fft2(img)`.
3. **Dịch tâm phổ (*FFT shift*):** Mặc định thành phần tần số thấp DC $F(0, 0)$ nằm ở góc trên-trái; áp dụng `np.fft.fftshift()` để đưa gốc tần số $(0, 0)$ về chính giữa tâm bức ảnh, còn tần số cao tỏa dần ra vùng rìa.
4. **Nén dải động Logarit (*magnitude spectrum*):** Do biên độ DC lớn hơn các tần số cao hàng vạn lần, ta áp dụng phép nén logarit $S(u, v) = 20 \ln\big(|F_{\mathrm{shift}}(u, v)| + \epsilon\big)$ (hoặc $\log_{10}$) để quan sát rõ cấu trúc các tia tần số (Hình 3.1d).

---

## 3.6. Các ví dụ minh họa tính toán từng bước

#### Ví dụ 3.1: Nhân chập 2D với VALID padding (bộ lọc trung bình $3 \times 3$)

Cho ma trận ảnh gốc $\mathbf{f}$ kích thước $5 \times 5$ và mặt nạ lọc trung bình $\mathbf{h}$ kích thước $3 \times 3$:

$$\mathbf{f} = \begin{bmatrix} 10 & 20 & 30 & 40 & 50 \\ 60 & 70 & 80 & 90 & 100 \\ 110 & 120 & 130 & 140 & 150 \\ 160 & 170 & 180 & 190 & 200 \\ 210 & 220 & 230 & 240 & 250 \end{bmatrix}, \qquad \mathbf{h} = \frac{1}{9} \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

Với chế độ **VALID padding** ($p = 0, s = 1$), kích thước ảnh đầu ra là $(5 - 3 + 1) \times (5 - 3 + 1) = 3 \times 3$ (tâm mặt nạ lần lượt đặt tại các phần tử hàng $2..4$, cột $2..4$ theo chỉ số tính từ $1$):

- Tại tâm $f(2, 2) = 70$: $g(1, 1) = \frac{1}{9}(10+20+30+60+70+80+110+120+130) = \frac{630}{9} = 70$.
- Tại tâm $f(3, 3) = 130$: $g(2, 2) = \frac{1}{9}(70+80+90+120+130+140+170+180+190) = \frac{1170}{9} = 130$.
- Tính tương tự cho các vị trí còn lại, do $\mathbf{f}$ biến thiên tuyến tính theo cả hàng và cột nên ma trận đầu ra $3 \times 3$ thu được là:

$$\mathbf{G} = \begin{bmatrix} 70 & 80 & 90 \\ 120 & 130 & 140 \\ 170 & 180 & 190 \end{bmatrix}$$

#### Ví dụ 3.2: Đáp ứng đạo hàm bậc hai Laplacian tại đỉnh cực đại cục bộ

Cho ảnh $\mathbf{I}$ ($5 \times 5$) và mặt nạ Laplacian $\mathbf{K}_{\mathrm{lap}}$:

$$\mathbf{I} = \begin{bmatrix} 1 & 2 & 3 & 2 & 1 \\ 4 & 5 & 6 & 5 & 4 \\ 7 & 8 & 9 & 8 & 7 \\ 4 & 5 & 6 & 5 & 4 \\ 1 & 2 & 3 & 2 & 1 \end{bmatrix}, \qquad \mathbf{K}_{\mathrm{lap}} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$$

Xét vùng con $3 \times 3$ bao quanh điểm tâm trung tâm có giá trị $9$: $\begin{bmatrix} 5 & 6 & 5 \\ 8 & 9 & 8 \\ 5 & 6 & 5 \end{bmatrix}$. Áp mặt nạ $\mathbf{K}_{\mathrm{lap}}$:

$$\nabla^2 I_{\mathrm{center}} = (6 \times 1) + (8 \times 1) + (9 \times -4) + (8 \times 1) + (6 \times 1) = 6 + 8 - 36 + 8 + 6 = -8$$

Giá trị âm lớn ($-8$) phản ánh chính xác tính chất giải tích: đạo hàm bậc hai âm mạnh tại một **đỉnh cực đại sáng cục bộ**.

#### Ví dụ 3.3: Tính tích chập tại góc biên với zero padding ($p = 1$)

Cho ma trận ảnh $\mathbf{I}$ ($4 \times 4$) có hàng 1 là $[1, 2, 3, 4]$ và hàng 2 là $[5, 6, 7, 8]$, lọc bởi mặt nạ Laplacian đổi dấu $\mathbf{K} = \begin{bmatrix} 0 & -1 & 0 \\ -1 & 4 & -1 \\ 0 & -1 & 0 \end{bmatrix}$ với **Zero Padding ($p = 1$)**. Tại điểm góc trên-trái $I(1, 1) = 1$, cửa sổ $3 \times 3$ sau khi bọc viền $0$ là $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 5 & 6 \end{bmatrix}$. Khi đó giá trị ngõ ra là:

$$O(1, 1) = (0 \cdot -1) + (0 \cdot -1) + (1 \cdot 4) + (2 \cdot -1) + (5 \cdot -1) = 4 - 2 - 5 = -3$$

---

## 3.7. Thực hành lập trình với Python, SciPy và OpenCV

**Bảng 3.2:** Các hàm thư viện trọng tâm trong Chương 3

| Hàm thư viện | Tham số chính | Giải thích & Lưu ý kỹ thuật |
| :--- | :--- | :--- |
| `scipy.signal.convolve2d` | `in1, in2, mode='same', boundary='fill'` | Thực hiện tích chập 2D chuẩn toán học (có xoay Kernel $180^\circ$); dùng `correlate2d` nếu không muốn xoay. |
| `cv2.filter2D()` | `src, ddepth, kernel` | Áp một mặt nạ tuyến tính tùy chỉnh bất kỳ lên ảnh trong OpenCV (`ddepth=-1` giữ nguyên kiểu dữ liệu gốc). |
| `cv2.GaussianBlur()` | `src, ksize, sigmaX` | Lọc làm mịn Gaussian; `ksize` bắt buộc gồm các số nguyên dương lẻ như `(5, 5)`. |
| `cv2.medianBlur()` | `src, ksize` | Lọc trung vị phi tuyến khử nhiễu muối tiêu; `ksize` là một số nguyên lẻ duy nhất (ví dụ `5`). |
| `cv2.bilateralFilter()` | `src, d, sigmaColor, sigmaSpace` | Lọc song phương giữ cạnh; `d`: đường kính lân cận, `sigmaColor` ($\sigma_r$), `sigmaSpace` ($\sigma_s$). |
| `np.fft.fft2()` / `fftshift()` | `a` (ma trận 2D) | Biến đổi Fourier nhanh 2D và dịch thành phần tần số thấp DC về chính giữa tâm phổ. |

#### Thực hành 3.1: Kiểm nghiệm tích chập Gaussian và dò biên Sobel bằng SciPy

```python
import numpy as np
from scipy.signal import correlate2d

# 1. Khởi tạo ma trận ảnh xám 4x4
image = np.array([
    [50,  80, 100, 120],
    [80, 100, 120, 150],
    [100, 120, 150, 180],
    [120, 150, 180, 200]
], dtype=np.float64)

# 2. Làm mờ Gaussian 3x3 với Zero Padding (mode='same', fillvalue=0)
gaussian_kernel = (1.0 / 16.0) * np.array([
    [1, 2, 1],
    [2, 4, 2],
    [1, 2, 1]
])
blurred = correlate2d(image, gaussian_kernel, mode="same", boundary="fill", fillvalue=0)

# 3. Tính đạo hàm Sobel dọc (Gx), ngang (Gy) và biên độ gradient tổng hợp (G)
sobel_x = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]])
sobel_y = np.array([[ 1, 2, 1], [ 0, 0, 0], [-1,-2,-1]])

Gx = correlate2d(image, sobel_x, mode="same", boundary="fill", fillvalue=0)
Gy = correlate2d(image, sobel_y, mode="same", boundary="fill", fillvalue=0)
G_mag = np.sqrt(Gx**2 + Gy**2)

print("Ảnh làm mờ Gaussian:\n", np.round(blurred, 2))
print("Biên độ cạnh Sobel G:\n", np.round(G_mag, 2))
```

#### Thực hành 3.2: Mô phỏng nhiễu, khử nhiễu bảo toàn cạnh, làm sắc nét và phổ FFT 2D

```python
import cv2
import numpy as np

# 1. Đọc ảnh đầu vào ở chế độ mức xám
img = cv2.imread("input.jpg", cv2.IMREAD_GRAYSCALE)

# 2a. Giả lập nhiễu cộng Gaussian (kỳ vọng 0, độ lệch chuẩn sigma = 25)
rng = np.random.default_rng(seed=42)
gauss_noise = rng.normal(0, 25, img.shape)
img_gauss = np.clip(img.astype(np.float32) + gauss_noise, 0, 255).astype(np.uint8)

# 2b. Giả lập nhiễu xung Muối tiêu (2% điểm tiêu đen 0 và 2% điểm muối trắng 255)
img_sp = img.copy()
probs = rng.random(img.shape)
img_sp[probs < 0.02] = 0
img_sp[probs > 0.98] = 255

# 3. Khử nhiễu chuyên biệt và làm sắc nét ảnh
denoised_median = cv2.medianBlur(img_sp, 5)                     # Trị nhiễu muối tiêu
denoised_bilateral = cv2.bilateralFilter(img_gauss, 9, 75, 75)  # Trị nhiễu Gaussian giữ cạnh

sharpen_kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]], dtype=np.float32)
sharpened = cv2.filter2D(img, ddepth=-1, kernel=sharpen_kernel)

# 4. Phân tích phổ biên độ Fourier 2D (FFT)
f_complex = np.fft.fft2(img)
f_shift = np.fft.fftshift(f_complex)
magnitude_spectrum = 20.0 * np.log(np.abs(f_shift) + 1e-7)
```

---

## 3.8. Câu hỏi ôn tập và bài tập Chương 3

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.3**).*

### Phần A: Câu hỏi ôn tập lý thuyết

- **Câu 3.1:** Phân biệt sự khác nhau toán học giữa phép **Convolution** và **Cross-Correlation**. Trong điều kiện nào của mặt nạ lọc Kernel thì hai phép toán này cho kết quả hoàn toàn giống nhau?
- **Câu 3.2:** Giải thích cơ chế hoạt động giúp **Median Filter** loại bỏ triệt để nhiễu muối tiêu tốt hơn **Gaussian Filter**, và giải thích cơ chế trọng số kép giúp **Bilateral Filter** làm mịn bề mặt phẳng mà không làm nhòe đường biên vật thể.
- **Câu 3.3:** Trên phổ biên độ Fourier 2D đã dịch tâm (`fftshift`), vùng tâm ảnh và vùng rìa ảnh lần lượt đại diện cho những đặc trưng hình ảnh nào? Tại sao phải áp dụng hàm nén logarit trước khi hiển thị phổ biên độ lên màn hình?

### Phần B: Bài tập tính toán

- **Bài 3.1 (Làm sắc nét ảnh với zero padding):** Cho ma trận ảnh $\mathbf{f}$ kích thước $5 \times 5$ giống ở Ví dụ 3.1 và mặt nạ làm sắc nét $\mathbf{h}_{\mathrm{sharp}}$ kích thước $3 \times 3$:

$$\mathbf{f} = \begin{bmatrix} 10 & 20 & 30 & 40 & 50 \\ 60 & 70 & 80 & 90 & 100 \\ 110 & 120 & 130 & 140 & 150 \\ 160 & 170 & 180 & 190 & 200 \\ 210 & 220 & 230 & 240 & 250 \end{bmatrix}, \qquad \mathbf{h}_{\mathrm{sharp}} = \begin{bmatrix} 0 & -1 & 0 \\ -1 & 5 & -1 \\ 0 & -1 & 0 \end{bmatrix}$$

  Giả sử biên ảnh được bọc bằng **Zero Padding ($p = 1$)**. Hãy tính giá trị điểm ảnh đầu ra (trước và sau khi cắt ngưỡng `[0, 255]`) tại ba tọa độ chỉ số tính từ 1: $(2, 2)$, $(3, 3)$ và điểm góc biên $(5, 5)$. Giải thích hiện tượng xảy ra tại điểm góc biên $(5, 5)$ do Zero Padding gây ra.

- **Bài 3.2 (Làm mờ Gaussian và phát hiện cạnh Sobel trên ma trận $4 \times 4$):** Cho ma trận ảnh mức xám $\mathbf{I}$ kích thước $4 \times 4$:

$$\mathbf{I} = \begin{bmatrix} 50 & 80 & 100 & 120 \\ 80 & 100 & 120 & 150 \\ 100 & 120 & 150 & 180 \\ 120 & 150 & 180 & 200 \end{bmatrix}$$

  1. Thực hiện phép tương quan/nhân chập ảnh $\mathbf{I}$ (với Zero Padding $p = 1$) cùng mặt nạ Gaussian $\mathbf{K}_{\mathrm{gauss}} = \frac{1}{16}\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{bmatrix}$ để xác định các phần tử nội tâm $(2,2), (2,3), (3,2), (3,3)$ và toàn bộ ma trận làm mờ $\mathbf{G}_{\mathrm{blur}}$.
  2. Sử dụng hai mặt nạ Sobel $\mathbf{K}_x = \begin{bmatrix} -1 & 0 & 1 \\ -2 & 0 & 2 \\ -1 & 0 & 1 \end{bmatrix}$ và $\mathbf{K}_y = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 0 \\ -1 & -2 & -1 \end{bmatrix}$ tại vùng nội tâm $2 \times 2$ (không bị ảnh hưởng bởi biên giả), hãy tính $\mathbf{G}_x, \mathbf{G}_y$ và biên độ cạnh tổng hợp $\mathbf{G} = \sqrt{\mathbf{G}_x^2 + \mathbf{G}_y^2}$.

- **Bài 3.3 (So sánh lọc trung bình và lọc trung vị trên điểm nhiễu xung):** Xét vùng ảnh $3 \times 3$ có nền đồng nhất mức xám $\approx 100$ nhưng điểm ảnh tâm bị lỗi nhiễu muối trắng cực đại ($255$):

$$\mathbf{P} = \begin{bmatrix} 98 & 100 & 102 \\ 99 & 255 & 101 \\ 100 & 98 & 102 \end{bmatrix}$$

  Hãy tính giá trị mới của điểm ảnh tâm khi áp dụng: (a) Bộ lọc Box $3 \times 3$, (b) Bộ lọc Gaussian $3 \times 3$, và (c) Bộ lọc Median $3 \times 3$. Từ kết quả số học, đánh giá độ sai lệch của từng bộ lọc so với giá trị nền thực ($100$).

---

# PHẦN II: TRÍCH XUẤT VÀ MÔ TẢ ĐẶC TRƯNG THỊ GIÁC

---

# CHƯƠNG 4: TRÍCH XUẤT VÀ MÔ TẢ ĐẶC TRƯNG ẢNH (FEATURE EXTRACTION & DESCRIPTION)

> [!IMPORTANT]
> **Mục tiêu học tập Chương 4:**
> - Phân biệt rõ vai trò của **bộ dò tìm đặc trưng (*feature detector*)** và **bộ mô tả đặc trưng (*feature descriptor*)**; giải thích được vì sao các mô hình thị giác cần các đặc trưng bất biến trước phép tịnh tiến, xoay, thu phóng và thay đổi chiếu sáng thay vì xử lý trực tiếp điểm ảnh thô.
> - Thiết lập và tính toán được **biểu đồ tần suất (*histogram*)** mức xám/màu sắc và bộ mô tả kết cấu **mẫu nhị phân cục bộ (*local binary patterns – LBP*)** bao gồm các biến thể *Uniform LBP* và *Rotation-Invariant LBP*.
> - Nắm vững cơ chế toán học 4 giai đoạn của thuật toán **dò biên Canny (*Canny edge detector*)** và quy trình 5 bước trích xuất đặc trưng hình dáng cấu trúc **HOG (*histogram of oriented gradients*)**.
> - Phân tích được ma trận cấu trúc (*structure tensor*), ý nghĩa hình học của cặp trị riêng $(\lambda_1, \lambda_2)$ trong thuật toán **dò góc Harris (*Harris corner detector*)** và kiến trúc không gian tỷ lệ hai giai đoạn của bộ mô tả 128 chiều **SIFT (*scale-invariant feature transform*)**.
> - Lựa chọn đúng thuật toán đặc trưng hoặc tổ hợp *Pipeline* tối ưu cho từng bài toán công nghiệp cụ thể và cài đặt thành thạo trên Python/OpenCV.

---

## 4.1. Tổng quan về đặc trưng và bộ mô tả đặc trưng

Một bức ảnh độ phân giải tiêu chuẩn Full HD ($1920 \times 1080 \times 3$) chứa tới hơn **6.2 triệu giá trị số nguyên**. Việc đưa trực tiếp hàng triệu điểm ảnh thô vào các thuật toán so khớp hoặc phân loại truyền thống gặp phải hai rào cản nghiêm trọng: (1) **Chi phí tính toán rất lớn và dư thừa dữ liệu**, và (2) **Tính rất nhạy cảm với nhiễu ngoại cảnh** — chỉ cần vật thể dịch chuyển vài pixel, xoay nhẹ góc chụp hoặc nguồn sáng môi trường thay đổi, giá trị ma trận điểm ảnh đã biến đổi hoàn toàn dù bản chất ngữ nghĩa của vật thể không đổi.

Để máy tính tri nhận nội dung ảnh một cách bền vững, dữ liệu điểm ảnh cần được cô đọng thành các biểu diễn toán học súc tích gọi là **đặc trưng (*features*)** thông qua hai khối chức năng bổ trợ nhau:

1. **Bộ dò tìm đặc trưng (*feature detector*):** Là thuật toán quét qua ảnh để định vị các điểm hoặc vùng không gian chứa lượng thông tin cấu trúc nổi bật và ổn định cao, chẳng hạn như các **đường biên (*edges*)**, **điểm góc (*corners*)** hoặc **đốm cực trị không gian tỷ lệ (*blobs / keypoints*)**.
2. **Bộ mô tả đặc trưng (*feature descriptor*):** Là thuật toán trích xuất và tóm lược cấu trúc cường độ, màu sắc, kết cấu hoặc phân bố hướng gradient xung quanh vùng/điểm đã tìm thấy thành một **vector đặc trưng số học nhỏ gọn** $\mathbf{x} \in \mathbb{R}^d$. Thay vì thao tác trên hàng vạn pixel, các mô hình học máy ở Phần III chỉ cần làm việc trên các vector đặc tả có tính phân biệt cao này.

Theo phạm vi không gian và bản chất hình học, các thuật toán đặc trưng kinh điển trong chương này được tổ chức theo ba cấp độ tiến triển tự nhiên:
- **Cấp độ 1 – đặc trưng Thống kê Toàn cục & Kết cấu bề mặt:** *Histogram* và *Local Binary Patterns (LBP)*.
- **Cấp độ 2 – đặc trưng đường biên & Cấu trúc Hình dáng:** *Canny Edge Detector* và *Histogram of Oriented Gradients (HOG)*.
- **Cấp độ 3 – đặc trưng Điểm khóa Cục bộ & Bất biến Tỷ lệ:** *Harris Corner Detector* và *Scale-Invariant Feature Transform (SIFT)*.

---

## 4.2. Biểu đồ tần suất (histogram descriptor)

### 4.2.1. Nguyên lý hoạt động

**Biểu đồ tần suất (*histogram*)** là phương pháp thống kê cơ bản nhất để tóm lược một bức ảnh (hoặc một vùng ảnh ROI) thành vector đặc trưng một chiều. Thuật toán chia toàn bộ miền giá trị của đại lượng khảo sát thành $B$ khoảng rời rạc không giao nhau gọi là các **ngăn (*bins*)**, sau đó đếm số lượng điểm ảnh rơi vào từng ngăn:

$$\mathbf{h} = [h_1, h_2, \dots, h_B]^T, \qquad \text{với } \sum_{b=1}^{B} h_b = N = H \times W$$

Để vector đặc trưng không phụ thuộc vào kích thước to hay nhỏ của bức ảnh, người ta thường chia $\mathbf{h}$ cho tổng số điểm ảnh $N$ nhằm thu được **Histogram chuẩn hóa xác suất** $\hat{\mathbf{h}} = \mathbf{h} / N$ ($\sum_{b=1}^{B} \hat{h}_b = 1$). Tùy theo thuộc tính thống kê, Histogram có thể được xây dựng trên nhiều miền tín hiệu:

- **Histogram cường độ mức xám:** Chia dải $[0, 255]$ thành $B$ ngăn đều nhau (ví dụ $B = 16$ hoặc $B = 32$ bins).
- **Histogram màu sắc đa kênh:** Tính riêng Histogram $B$ ngăn cho từng kênh màu (ví dụ $R, G, B$ hoặc $H, S$ trong không gian HSV), sau đó **ghép nối (*concatenate*)** các vector thành phần thành một vector đặc tả màu sắc duy nhất có số chiều $3B$ (ví dụ $16 \times 3 = 48$ chiều).
- **Histogram mã kết cấu hoặc từ vựng thị giác:** Thống kê tần suất xuất hiện của các mã nhị phân kết cấu *LBP* (Mục 4.3) hoặc các hướng đạo hàm trong *HOG/SIFT* (Mục 4.5, 4.7).

### 4.2.2. Ưu điểm, hạn chế và hướng khắc phục

- **Ưu điểm:** Cài đặt đơn giản, tốc độ tính toán cực nhanh $O(N)$, bất biến tự nhiên với phép tịnh tiến và phép xoay toàn bộ bức ảnh (do việc đổi chỗ vị trí các pixel không làm thay đổi số lượng đếm), đại diện hiệu quả cho tông màu chủ đạo của phong cảnh (ví dụ: ảnh rừng cây có đỉnh cao ở dải xanh lục/nâu; ảnh bãi biển tập trung ở dải xanh dương/vàng cát).
- **Hạn chế cơ bản – Mất hoàn toàn cấu trúc không gian (*loss of spatial structure*):** Histogram chỉ ghi nhận *"có bao nhiêu pixel mang giá trị đó"* mà xóa bỏ hoàn toàn thông tin *"các pixel đó sắp xếp ở đâu"*. Một bức ảnh bàn cờ vua đen trắng xen kẽ và một bức ảnh chia đôi nửa trên đen – nửa dưới trắng có cùng số lượng điểm đen/trắng sẽ sinh ra **hai vector histogram giống hệt nhau**! Do đó, Histogram toàn cục đơn lẻ không thể nhận dạng hình dáng chi tiết của vật thể như khuôn mặt hay xe hơi.
- **Hướng cải tiến:** Chia bức ảnh thành lưới các ô không gian cục bộ (*spatial cells / grids*), tính Histogram trên từng ô rồi ghép nối lại theo đúng thứ tự vị trí — đây chính là tư tưởng nền tảng dẫn tới sự ra đời của *Spatial LBP*, *HOG* và *SIFT Descriptor*.

#### Ví dụ minh họa 4.1: Tính vector đặc tả histogram 4 ngăn trên vùng ảnh $5 \times 4$

Cho vùng ảnh mức xám kích thước $5 \times 4$ ($N = 20$ pixels) có cường độ nằm trong dải $[0, 63]$, chia đều thành $B = 4$ ngăn: $\text{Bin } 1: [0, 15]$, $\text{Bin } 2: [16, 31]$, $\text{Bin } 3: [32, 47]$, $\text{Bin } 4: [48, 63]$:

$$\mathbf{I} = \begin{bmatrix} 8 & 12 & 25 & 40 \\ 2 & 15 & 28 & 55 \\ 5 & 10 & 31 & 60 \\ 1 & 9 & 22 & 48 \\ 7 & 18 & 29 & 52 \end{bmatrix}$$

Quét phân loại từng điểm ảnh vào 4 ngăn:
- **Bin 1 $[0, 15]$:** Gồm các pixel $\{8, 12, 2, 15, 5, 10, 1, 9, 7\} \implies h_1 = 9$.
- **Bin 2 $[16, 31]$:** Gồm các pixel $\{25, 28, 31, 22, 18, 29\} \implies h_2 = 6$.
- **Bin 3 $[32, 47]$:** Gồm pixel $\{40\} \implies h_3 = 1$.
- **Bin 4 $[48, 63]$:** Gồm các pixel $\{55, 60, 48, 52\} \implies h_4 = 4$.

Vector đặc tả tần suất thu được là $\mathbf{h} = [9, 6, 1, 4]^T$ (kiểm tra: $9 + 6 + 1 + 4 = 20 = N$), hay ở dạng chuẩn hóa xác suất là $\hat{\mathbf{h}} = [0.45, 0.30, 0.05, 0.20]^T$.

---

## 4.3. Đặc trưng kết cấu: Mẫu nhị phân cục bộ (local binary patterns – LBP)

### 4.3.1. Nguyên lý toán học của toán tử LBP cơ bản ($3 \times 3$)

Được đề xuất bởi Ojala và cộng sự, **Local Binary Patterns (LBP)** là bộ mô tả kết cấu bề mặt (*texture descriptor*) đặc biệt hiệu quả nhờ mã hóa mối tương quan cường độ tương đối giữa mỗi điểm ảnh tâm với các điểm ảnh lân cận xung quanh nó.

Xét một cửa sổ $3 \times 3$ có điểm ảnh trung tâm mang cường độ $g_c$ và $P = 8$ điểm lân cận $g_0, g_1, \dots, g_7$ xếp theo chiều kim đồng hồ bắt đầu từ góc trên bên trái (Hình 4.1a):

1. **So sánh đặt ngưỡng nhị phân:** Mỗi điểm lân cận $g_p$ được chuyển thành 1 bit nhị phân qua hàm bước đơn vị $s(u)$:

$$b_p = s(g_p - g_c) = \begin{cases} 1 & \text{nếu } g_p \geq g_c \\ 0 & \text{nếu } g_p < g_c \end{cases}, \qquad p = 0, 1, \dots, 7$$

2. **Tạo chuỗi mã 8-bit và đổi sang số thập phân:** Ghép 8 bit theo chiều kim đồng hồ bắt đầu từ góc trên-trái tạo thành chuỗi nhị phân 8-bit $(b_0 b_1 b_2 b_3 b_4 b_5 b_6 b_7)_2$, chuyển sang giá trị thập phân thuộc $[0, 255]$:

$$\operatorname{LBP}_{\mathrm{MSB}}(x_c, y_c) = \sum_{p=0}^{7} b_p \cdot 2^{7 - p}$$

> [!NOTE]
> **Quy ước Thống nhất Trọng số Bit trong LBP (MSB-first vs. LSB-first):**
> Khi cùng đọc chuỗi bit theo chiều kim đồng hồ từ góc trên-trái, trong các tài liệu học thuật tồn tại hai cách gán lũy thừa cơ số 2:
> 1. **Quy ước MSB-first (Thuận chuẩn viết số nhị phân từ trái sang phải):** Bit đầu tiên ở góc trên-trái mang trọng số cao nhất $2^7 = 128$, giảm dần đến bit cuối mang trọng số $2^0 = 1$. Ví dụ với cửa sổ $\begin{bmatrix} 5 & 4 & 3 \\ 4 & 3 & 1 \\ 2 & 0 & 3 \end{bmatrix}$ có tâm $g_c = 3$, các phép so sánh theo chiều kim đồng hồ từ góc trên-trái cho dãy bit `1, 1, 1, 0, 1, 0, 0, 1`, viết trực tiếp thành $(11101001)_2 = 128 + 64 + 32 + 8 + 1 = \mathbf{233}$.
> 2. **Quy ước LSB-first ($\sum_{p=0}^7 b_p 2^p$):** Bit đầu tiên mang trọng số $2^0 = 1$, bit cuối mang trọng số $2^7 = 128$ (tương đương viết đảo ngược chuỗi bit thành $(10010111)_2 = \mathbf{151}$).
>
> Cả hai quy ước đều là ánh xạ song ánh 1–1 trên tập $\{0, \dots, 255\}$ nên cho vector histogram phân loại tương đương nhau, miễn là **áp dụng nhất quán một quy ước duy nhất trên toàn hệ thống**. Trong toàn bộ giáo trình này và Phụ lục Đáp án, chúng ta thống nhất sử dụng **quy ước chuẩn viết nhị phân trực tiếp MSB-first** $(b_0 b_1 \dots b_7)_2$ để trực quan và dễ kiểm tra bằng tay nhất.

### 4.3.2. Tính bất biến chiếu sáng và các mở rộng quan trọng của LBP

- **Tính bất biến với biến đổi chiếu sáng đơn điệu (*monotonic illumination invariance*):** Nếu toàn bộ vùng ảnh bị tăng/giảm độ sáng cộng tính ($g' = g + \Delta I$) hoặc co giãn tương phản dương ($g' = \alpha g + \Delta I$ với $\alpha > 0$), dấu của hiệu số $g'_p - g'_c = \alpha(g_p - g_c)$ **hoàn toàn không thay đổi**, do đó mã LBP giữ nguyên tuyệt đối!

- **Mở rộng 1 – LBP dạng tròn đa tỷ lệ ($\operatorname{LBP}_{P, R}$):** Thay cho lưới vuông $3 \times 3$, lấy $P$ điểm cách đều trên đường tròn bán kính $R$ quanh tâm (các tọa độ không rơi trùng tâm pixel được tính bằng nội suy song tuyến tính), cho phép phân tích kết cấu ở nhiều kích thước hạt vật liệu khác nhau.

- **Mở rộng 2 – LBP Đồng nhất (*uniform LBP – $\operatorname{LBP}_{P,R}^{u2}$*):**
  Định nghĩa độ đo đồng nhất $U$ là **số lần chuyển trạng thái bit** ($0 \to 1$ hoặc $1 \to 0$) khi duyệt **khép vòng tròn** qua chuỗi $P$ bit:

$$U\big(\operatorname{LBP}_{P,R}\big) = |b_{P-1} - b_0| + \sum_{p=1}^{P-1} |b_p - b_{p-1}|$$

  Một mẫu nhị phân được gọi là **Uniform** nếu $U \leq 2$ (ví dụ: `00000000` có $U = 0$; `00011110` có $U = 2$ đại diện cho cạnh thẳng hoặc góc trơn; ngược lại `10101100` có $U = 6 > 2$ là **Non-uniform**, thường sinh ra bởi nhiễu ngẫu nhiên). Thực nghiệm của Ojala chỉ ra rằng trên ảnh tự nhiên, các mẫu Uniform chiếm **hơn 90% tổng diện tích bề mặt**. Với $P = 8$, có đúng $8 \times 7 + 2 = \mathbf{58}$ mẫu Uniform; bằng cách gán riêng mỗi mẫu Uniform vào một bin và gom toàn bộ $198$ mẫu Non-uniform còn lại vào $1$ bin chung duy nhất, chiều dài vector histogram LBP giảm mạnh từ **$256$ xuống chỉ còn $59$ chiều**, vừa lọc nhiễu vừa tăng tốc độ học máy vượt bậc!

- **Mở rộng 3 – LBP Bất biến Xoay (*rotation-invariant LBP – $\operatorname{LBP}_{P,R}^{ri}$ và $\operatorname{LBP}_{P,R}^{riu2}$*):**
  Khi vật thể xoay trong mặt phẳng ảnh, chuỗi bit xung quanh tâm bị dịch vòng (*circular bit-shift*). Để khử sự phụ thuộc vào góc xoay, ta thực hiện dịch vòng chuỗi nhị phân qua mọi vị trí $i \in \{0, \dots, P-1\}$ và chọn **giá trị thập phân nhỏ nhất** làm mã đại diện chuẩn:

$$\operatorname{LBP}_{P,R}^{ri} = \min_{0 \leq i < P} \operatorname{ROR}\big(\operatorname{LBP}_{P,R},\; i\big)$$

  Khi kết hợp đồng thời cả hai tiêu chí **Uniform ($U \leq 2$)** và **Bất biến xoay** trên $P = 8$ bit ($\operatorname{LBP}_{8,1}^{riu2}$), toàn bộ 58 mẫu Uniform co gọn về đúng **$9$ lớp đại diện cực tiểu** tương ứng với số lượng bit `1` từ $0$ đến $8$: $\{0, 1, 3, 7, 15, 31, 63, 127, 255\}$, cùng $1$ lớp đại diện cho toàn bộ các mẫu Non-uniform (tổng cộng chỉ **10 bin đặc trưng**!).

![Minh họa cơ chế mã hóa LBP 3x3 và không gian trị riêng Góc Harris](figures/fig_ch4_lbp_harris.png)

*Hình 4.1: (a) Quy trình so ngưỡng tạo mã nhị phân LBP $3\times 3$ tại điểm tâm có cường độ $50$; (b) Không gian hai trị riêng $(\lambda_1, \lambda_2)$ phân tách vùng phẳng, biên cạnh và điểm góc trong thuật toán Harris.*

---

## 4.4. Thuật toán dò biên đa giai đoạn Canny (Canny edge detector)

Đề xuất bởi John F. Canny (1986), thuật toán **Canny Edge Detector** được thiết kế nhằm thỏa mãn đồng thời ba tiêu chí toán học tối ưu: (1) **Tỷ lệ phát hiện đúng cao** (ít bỏ sót biên thật và ít bắt nhầm nhiễu), (2) **Định vị chính xác** (đường biên tìm được trùng sát tâm biên thực và **mỏng đúng 1 pixel**), và (3) **Đáp ứng đơn nhất** (mỗi biên vật lý chỉ sinh ra một đường biên duy nhất, không bị bóng đôi).

Quy trình thuật toán Canny gồm **4 giai đoạn tuần tự**:

1. **Bước 1 – Giảm nhiễu bằng Bộ lọc Gaussian (*noise reduction*):**
   Vì phép lấy đạo hàm không gian khuếch đại rất mạnh nhiễu tần số cao (đặc biệt là nhiễu hạt và muối tiêu), ảnh đầu vào bắt buộc được làm trơn trước với mặt nạ Gaussian $G_\sigma$: $\mathbf{I}_s = \mathbf{I} * G_\sigma$.

2. **Bước 2 – Tính độ lớn và hướng gradient (*gradient calculation*):**
   Áp toán tử Sobel $(\mathbf{S}_x, \mathbf{S}_y)$ lên ảnh đã làm mờ $\mathbf{I}_s$ để thu được đạo hàm ngang $G_x$ và dọc $G_y$, từ đó tính biên độ $G_{\mathrm{mag}}$ và góc hướng pháp tuyến biên $\theta$:

$$G_{\mathrm{mag}}(i, j) = \sqrt{G_x^2(i, j) + G_y^2(i, j)}, \qquad \theta(i, j) = \arctan\left(\frac{G_y(i, j)}{G_x(i, j)}\right)$$

   Đưa góc $\theta$ về nửa vòng tròn không dấu $[0^\circ, 180^\circ)$ (nếu $\theta < 0^\circ$ thì cộng thêm $180^\circ$), sau đó **lượng tử hóa về 4 hướng lưới chuẩn** $\{0^\circ, 45^\circ, 90^\circ, 135^\circ\}$ theo Bảng 4.1:

**Bảng 4.1:** Quy tắc lượng tử hóa góc hướng gradient và cặp lân cận so sánh trong NMS

| Hướng lượng tử hóa | Khoảng góc $\theta \in [0^\circ, 180^\circ)$ | Hướng vuông góc của Gradient (Cặp pixel so sánh) |
| :---: | :--- | :--- |
| **$0^\circ$** | $[0^\circ, 22.5^\circ) \cup [157.5^\circ, 180^\circ]$ | Phương ngang: so sánh với lân cận **Trái** $(i, j-1)$ và **Phải** $(i, j+1)$. |
| **$45^\circ$** | $[22.5^\circ, 67.5^\circ)$ | Phương chéo phụ: so sánh với hai lân cận trên đường chéo $45^\circ$. |
| **$90^\circ$** | $[67.5^\circ, 112.5^\circ)$ | Phương dọc: so sánh với lân cận **Trên** $(i-1, j)$ và **Dưới** $(i+1, j)$. |
| **$135^\circ$** | $[112.5^\circ, 157.5^\circ)$ | Phương chéo chính: so sánh với hai lân cận trên đường chéo $135^\circ$. |

3. **Bước 3 – triệt tiêu phi cực đại (*non-maximum suppression – NMS*):**
   Các biên thu được từ Sobel thường dày nhoè nhiều pixel. Để làm mỏng đường biên xuống **đúng 1 pixel**, thuật toán kiểm tra tại mọi điểm $(i, j)$: nếu $G_{\mathrm{mag}}(i, j)$ **lớn hơn** biên độ của cả hai điểm lân cận trực tiếp dọc theo hướng gradient đã lượng tử hóa thì giữ nguyên giá trị $G_{\mathrm{mag}}(i, j)$; ngược lại, nó không phải đỉnh sống biên nên bị triệt tiêu về $0$.

4. **Bước 4 – Phân ngưỡng Kép và Liên kết Cạnh (*hysteresis double thresholding*):**
   Sử dụng hai ngưỡng $T_{\mathrm{low}} < T_{\mathrm{high}}$ trên bản đồ $\mathbf{I}_{\mathrm{nms}}$:
   - Nếu $I_{\mathrm{nms}}(i, j) > T_{\mathrm{high}}$: Đánh dấu là **cạnh mạnh (*strong edge*)** $\to$ chắc chắn giữ lại ($1$).
   - Nếu $I_{\mathrm{nms}}(i, j) \leq T_{\mathrm{low}}$: Không phải cạnh (*non-edge*) $\to$ loại bỏ hoàn toàn ($0$).
   - Nếu $T_{\mathrm{low}} < I_{\mathrm{nms}}(i, j) \leq T_{\mathrm{high}}$: Đánh dấu là **cạnh yếu (*weak edge*)**. Một điểm cạnh yếu **chỉ được công nhận là cạnh thật** nếu nó có kết nối 8-lân cận trực tiếp (hoặc bắc cầu qua chuỗi các cạnh yếu liền kề) tới ít nhất một **cạnh mạnh**. Cơ chế trễ (*hysteresis*) này hàn gắn hoàn hảo các nét biên bị mờ đứt quãng mà không làm lọt các đốm nhiễu rời rạc.

#### Ví dụ minh họa 4.2: Mô phỏng từng bước NMS và phân ngưỡng hysteresis của Canny

Xét vùng ảnh $3 \times 3$ sau bước giảm nhiễu $\mathbf{I} = \begin{bmatrix} 50 & 60 & 70 \\ 40 & 55 & 80 \\ 30 & 50 & 90 \end{bmatrix}$ (mở rộng biên lặp lại pixel mép ngoài để tính đạo hàm trên toàn vùng $3 \times 3$ với $\mathbf{S}_x = \begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix}, \mathbf{S}_y = \begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}$):

- Tại tâm $(2, 2)$ giá trị $55$: $G_x = -50 + 70 - 80 + 160 - 30 + 90 = 160$; $G_y = -50 - 120 - 70 + 30 + 100 + 90 = -20$.
  Suy ra $G_{\mathrm{mag}}(2,2) = \sqrt{160^2 + (-20)^2} \approx 161.2$ và $\theta(2,2) = \arctan(-20/160) \approx -7.1^\circ \xrightarrow{+180^\circ} 172.9^\circ \to$ lượng tử hóa về hướng **$0^\circ$**.
- Tính trên toàn vùng $3 \times 3$, ta có bản đồ biên độ và hướng lượng tử hóa:

$$\mathbf{G}_{\mathrm{mag}} = \begin{bmatrix} 57.0 & 100.5 & 60.4 \\ 92.2 & 161.2 & 111.8 \\ 82.8 & 220.2 & 147.1 \end{bmatrix}, \qquad \boldsymbol{\theta}_q = \begin{bmatrix} 135^\circ & 0^\circ & 45^\circ \\ 135^\circ & 0^\circ & 45^\circ \\ 135^\circ & 0^\circ & 0^\circ \end{bmatrix}$$

- **Thực hiện NMS dọc cột giữa (hướng $0^\circ$ – so sánh Trái & Phải):**
  - Tại $(1, 2)$: $100.5 > 57.0$ và $100.5 > 60.4 \implies$ cực đại cục bộ, giữ $100.5$.
  - Tại $(2, 2)$: $161.2 > 92.2$ và $161.2 > 111.8 \implies$ cực đại cục bộ, giữ $161.2$.
  - Tại $(3, 2)$: $220.2 > 82.8$ và $220.2 > 147.1 \implies$ cực đại cục bộ, giữ $220.2$. (Các điểm rìa bị khuyết lân cận hoặc nhỏ hơn cột giữa được đưa về $0$):

$$\mathbf{I}_{\mathrm{nms}} = \begin{bmatrix} 0 & 100.5 & 0 \\ 0 & 161.2 & 0 \\ 0 & 220.2 & 0 \end{bmatrix}$$

- **Phân ngưỡng Hysteresis với $T_{\mathrm{low}} = 150, T_{\mathrm{high}} = 200$:**
  - Điểm $(3, 2) = 220.2 > 200 \implies$ **cạnh mạnh** (giữ $= 1$).
  - Điểm $(2, 2) = 161.2 \in (150, 200] \implies$ **cạnh yếu**; do kề trực tiếp với cạnh mạnh $(3, 2)$ ở ngay phía dưới nên được **kích hoạt giữ lại ($= 1$)**.
  - Điểm $(1, 2) = 100.5 \leq 150 \implies$ **bị loại ($= 0$)**.
  - Bản đồ biên nhị phân cuối cùng mỏng đúng 1 pixel: $\mathbf{I}_{\mathrm{edge}} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix}$.

---

## 4.5. Biểu đồ hướng gradient (histogram of oriented gradients – HOG)

### 4.5.1. Kiến trúc 5 bước xây dựng đặc tả HOG (Dalal & Triggs, 2005)

**HOG (*histogram of oriented gradients*)** mã hóa hình dáng tổng thể và cấu trúc đường viền của đối tượng cứng/bán cứng (*rigid / articulated objects* như người đi bộ, xe cộ, chữ viết) thông qua sự phân bố hướng đạo hàm cường độ sáng trên lưới không gian cục bộ, kết hợp chuẩn hóa tương phản trên các khối chồng lấp:

1. **Bước 1 – Chuẩn hóa cửa sổ và Thiết lập tham số:**
   Đưa vùng ảnh ứng viên về kích thước cửa sổ chuẩn $W_{\mathrm{win}} \times H_{\mathrm{win}}$ (trong bài toán phát hiện người đi bộ kinh điển của Dalal & Triggs là **$64 \times 128$ pixels**). Định nghĩa kích thước ô cơ sở **Cell** (thường $8 \times 8$ pixels), kích thước khối chuẩn hóa **Block** (thường $2 \times 2$ cells $= 16 \times 16$ pixels, trượt chồng lấp bước nhảy 1 cell), và số ngăn hướng **$B = 9$ bins** chia đều dải góc không dấu $[0^\circ, 180^\circ)$ (mỗi bin rộng $20^\circ$).

2. **Bước 2 – Tính gradient cấp độ pixel:**
   Áp mặt nạ sai phân trung tâm gọn $D_x = [-1, 0, 1]$ và $D_y = [-1, 0, 1]^T$ để tính biên độ $M(x, y) = \sqrt{G_x^2 + G_y^2}$ và góc hướng không dấu $\theta(x, y) \in [0^\circ, 180^\circ)$ cho mọi pixel.

3. **Bước 3 – Phân bổ trọng số nội suy tuyến tính vào histogram từng ô (cell):**
   Chia cửa sổ thành lưới các Cell không giao nhau. Trong mỗi Cell, mỗi điểm ảnh tích lũy trọng số (*vote*) vào biểu đồ 9-bin với **lượng đóng góp trọng số chính là biên độ $M(x, y)$**. Nếu góc $\theta$ nằm giữa hai tâm bin liền kề $\theta_1$ và $\theta_2$ ($\Delta\theta = 20^\circ$), trọng số $M$ được chia nội suy tuyến tính tỷ lệ nghịch với khoảng cách góc tới hai bin đó để chống hiện tượng nhảy bậc lượng tử (*aliasing*).

4. **Bước 4 – Chuẩn hóa theo khối chồng lấp (*overlapping block normalization*):**
   Nối các vector 9-bin của các Cell nằm trong cùng một Block $2 \times 2$ thành vector khối $4 \times 9 = 36$ chiều $\mathbf{v}$, sau đó chuẩn hóa về độ dài đơn vị theo chuẩn **$L_2$-norm** (cộng hằng số nhỏ $\epsilon$ chống chia cho $0$):

$$\mathbf{v}_{\mathrm{norm}} = \frac{\mathbf{v}}{\sqrt{\|\mathbf{v}\|_2^2 + \epsilon^2}}, \qquad \text{với } \|\mathbf{v}\|_2 = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}$$

   *Ý nghĩa cốt lõi:* Nếu cường độ chiếu sáng cục bộ tăng gấp $k$ lần ($I' = kI$), mọi đạo hàm $(G_x, G_y)$ và vector khối $\mathbf{v}' = k\mathbf{v}$ cũng tăng gấp $k$ lần, nhưng sau phép chia chuẩn $L_2$: $\frac{k\mathbf{v}}{\|k\mathbf{v}\|_2} = \frac{\mathbf{v}}{\|\mathbf{v}\|_2}$ — vector đặc tả **miễn nhiễm hoàn toàn với sự thay đổi độ chói và độ tương phản cục bộ**! Hơn nữa, việc cho các Block trượt **gối lên nhau (*overlapping*)** giúp mỗi Cell được chuẩn hóa tương phản nhiều lần so với các vùng láng giềng khác nhau (trái, phải, trên, dưới), gia tăng đáng kể tính bền vững của bộ mô tả.

5. **Bước 5 – Ghép nối vector đặc tả HOG cuối cùng:**
   Nối tuần tự tất cả các vector Block đã chuẩn hóa trên toàn cửa sổ. Với cửa sổ chuẩn $64 \times 128$, Cell $8 \times 8$ ($8 \times 16$ cells), Block $2 \times 2$ cells trượt bước $1$ cell:
   - Số vị trí Block theo chiều ngang: $(64 / 8) - 2 + 1 = 7$.
   - Số vị trí Block theo chiều dọc: $(128 / 8) - 2 + 1 = 15$.
   - Tổng số Block: $7 \times 15 = 105$ blocks $\implies$ Số chiều vector HOG: $105 \times (4 \times 9) = \mathbf{3\,780}$ chiều!

#### Ví dụ minh họa 4.3: Tính tay nội suy phân bổ trọng số HOG cho một cell $4 \times 4$ (4 bins)

Xét vùng ảnh $4 \times 4$:

$$\mathbf{I} = \begin{bmatrix} 10 & 20 & 30 & 40 \\ 20 & 30 & 45 & 50 \\ 30 & 40 & 70 & 60 \\ 40 & 50 & 60 & 70 \end{bmatrix}$$

Khảo sát 4 pixel nội tâm (hàng $2..3$, cột $2..3$) với bộ lọc sai phân $G_x = I(r, c+1) - I(r, c-1)$ và $G_y = I(r-1, c) - I(r+1, c)$ (theo trục tung hướng lên) trên hệ 4 bin không dấu $\{0^\circ, 45^\circ, 90^\circ, 135^\circ\}$ ($\Delta\theta = 45^\circ$, chu kỳ khép vòng tại $180^\circ \equiv 0^\circ$):

- Tại $(2,2)=30$: $G_x = 45 - 20 = 25,\; G_y = 20 - 40 = -20 \implies M \approx 32,\; \theta \approx -39^\circ \xrightarrow{+180^\circ} 141^\circ$.
- Tại $(2,3)=45$: $G_x = 50 - 30 = 20,\; G_y = 30 - 70 = -40 \implies M \approx 45,\; \theta \approx -63^\circ \xrightarrow{+180^\circ} 117^\circ$.
- Tại $(3,2)=40$: $G_x = 70 - 30 = 40,\; G_y = 30 - 50 = -20 \implies M \approx 45,\; \theta \approx -27^\circ \xrightarrow{+180^\circ} 153^\circ$.
- Tại $(3,3)=70$: *(Nếu thay giá trị tâm thứ tư bằng $50$ như mẫu rút gọn có $G_x = 60 - 40 = 20,\; G_y = 45 - 60 = -15 \implies M = 25,\; \theta \approx -37^\circ \xrightarrow{+180^\circ} 143^\circ$)*.

Phân bổ biên độ nội suy tuyến tính vào hai bin kề nhau:

| Vị trí nội tâm | Biên độ $M$ | Hướng $\theta$ | Cặp ngăn (bin) kề $[\theta_1, \theta_2]$ | Phần chia cho $\theta_1$: $M \frac{\theta_2 - \theta}{45^\circ}$ | Phần chia cho $\theta_2$: $M \frac{\theta - \theta_1}{45^\circ}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(1, 1)$ | $32$ | $141^\circ$ | $[135^\circ, 180^\circ \equiv 0^\circ]$ | $32 \times \frac{180 - 141}{45} = 27.7$ (vào $135^\circ$) | $32 \times \frac{141 - 135}{45} = 4.3$ (vào $0^\circ$) |
| $(1, 2)$ | $45$ | $117^\circ$ | $[90^\circ, 135^\circ]$ | $45 \times \frac{135 - 117}{45} = 18.0$ (vào $90^\circ$) | $45 \times \frac{117 - 90}{45} = 27.0$ (vào $135^\circ$) |
| $(2, 1)$ | $45$ | $153^\circ$ | $[135^\circ, 180^\circ \equiv 0^\circ]$ | $45 \times \frac{180 - 153}{45} = 27.0$ (vào $135^\circ$) | $45 \times \frac{153 - 135}{45} = 18.0$ (vào $0^\circ$) |
| $(2, 2)$ | $25$ | $143^\circ$ | $[135^\circ, 180^\circ \equiv 0^\circ]$ | $25 \times \frac{180 - 143}{45} = 20.6$ (vào $135^\circ$) | $25 \times \frac{143 - 135}{45} = 4.4$ (vào $0^\circ$) |

Cộng dồn biên độ trọng số theo từng bin:
- $\text{Bin } 0^\circ$: $4.3 + 18.0 + 4.4 = 26.7$; $\quad \text{Bin } 45^\circ$: $0.0$; $\quad \text{Bin } 90^\circ$: $18.0$; $\quad \text{Bin } 135^\circ$: $27.7 + 27.0 + 27.0 + 20.6 = 102.3$.
- Vector HOG chưa chuẩn hóa của Cell là $\mathbf{h}_{\mathrm{cell}} = [26.7,\; 0.0,\; 18.0,\; 102.3]^T$.

---

## 4.6. Thuật toán dò góc Harris (Harris corner detector)

### 4.6.1. Ma trận cấu trúc (structure tensor) và bản chất trị riêng

Một **điểm góc (*corner*)** là giao điểm của hai hay nhiều đường biên khác phương — tại đó nếu ta dịch chuyển một cửa sổ quan sát nhỏ theo **bất kỳ hướng nào** $(\Delta x, \Delta y)$, cường độ ảnh bên trong cửa sổ đều thay đổi mạnh. Khai triển Taylor bậc nhất của tổng bình phương sai khác cường độ dẫn tới **ma trận cấu trúc ảnh (*image structure tensor / second-moment matrix*)** $\mathbf{S}_{ij} \in \mathbb{R}^{2 \times 2}$ tại điểm ảnh $(i, j)$ trên cửa sổ lân cận $(2D+1) \times (2D+1)$:

$$\mathbf{S}_{ij} = \sum_{m = i - D}^{i + D} \sum_{n = j - D}^{j + D} w_{mn} \begin{bmatrix} h_{mn}^2 & h_{mn} v_{mn} \\ h_{mn} v_{mn} & v_{mn}^2 \end{bmatrix}$$

Trong đó:
- $h_{mn} = G_x(m, n)$ và $v_{mn} = G_y(m, n)$ là đạo hàm ngang và dọc tại điểm $(m, n)$.
- $w_{mn}$ là hàm cửa sổ trọng số (trong tính tay đơn giản có thể chọn cửa sổ hộp $w_{mn} = 1$, nhưng trong thực tế luôn chọn **trọng số Gaussian đẳng hướng** để ưu tiên điểm tâm và đảm bảo tính bất biến xoay).

Vì $\mathbf{S}_{ij}$ là ma trận đối xứng bán xác định dương $2 \times 2$, hai trị riêng không âm $\lambda_1, \lambda_2 \geq 0$ của nó đo lường tốc độ biến thiên cường độ dọc theo hai trục chính trực giao (Hình 4.1b):
1. **Vùng phẳng (*flat region*):** $\lambda_1 \approx 0$ và $\lambda_2 \approx 0$ (cường độ hầu như không đổi theo mọi hướng).
2. **Đường biên (*edge*):** $\lambda_1 \gg \lambda_2 \approx 0$ (hoặc $\lambda_2 \gg \lambda_1 \approx 0$) — cường độ chỉ biến thiên mạnh theo phương vuông góc với cạnh nhưng giữ nguyên dọc theo cạnh.
3. **Điểm góc (*corner*):** Cả $\lambda_1 \gg 0$ và $\lambda_2 \gg 0$ đều lớn — cường độ biến thiên mạnh theo cả hai phương trực giao!

### 4.6.2. Hàm đáp ứng Harris (Harris corner response)

Để tránh phải giải phương trình căn bậc hai tìm trị riêng tốn kém tại hàng triệu điểm ảnh, Harris & Stephens (1988) sử dụng đồng nhất thức đại số tuyến tính $\det(\mathbf{S}) = \lambda_1 \lambda_2$ và $\operatorname{trace}(\mathbf{S}) = \lambda_1 + \lambda_2$ để định nghĩa **Hàm đáp ứng Harris** $R_{ij}$ (ký hiệu $c_{ij}$):

$$c_{ij} = \det(\mathbf{S}_{ij}) - \kappa \cdot \big(\operatorname{trace}(\mathbf{S}_{ij})\big)^2$$

Với hằng số thực nghiệm $\kappa \in [0.04, 0.15]$ (thường chọn $\kappa = 0.04$ hoặc $0.05$). Điểm ảnh có $c_{ij}$ dương lớn vượt ngưỡng $T_{\mathrm{Harris}}$ và đạt cực đại cục bộ sau bước *Non-Maximum Suppression* được kết luận là **điểm góc**.

#### Ví dụ minh họa 4.4: Tính ma trận cấu trúc và đáp ứng góc Harris

Xét vùng lân cận $3 \times 3$ ($D = 1$, trọng số hộp $w_{mn} = 1$) xung quanh điểm $(1, 1)$ có hai ma trận đạo hàm ngang $\mathbf{H}_{3\times 3}$ và dọc $\mathbf{V}_{3\times 3}$:

$$\mathbf{H}_{3\times 3} = \begin{bmatrix} 5 & 5 & 5 \\ 0 & 0 & 0 \\ 5 & 5 & 10 \end{bmatrix}, \qquad \mathbf{V}_{3\times 3} = \begin{bmatrix} 5 & 0 & 0 \\ 5 & 0 & 0 \\ 5 & 0 & 15 \end{bmatrix}$$

- Tính ba tổng thành phần của ma trận cấu trúc $\mathbf{S}_{11}$:
  - $\sum h_{mn}^2 = 25 + 25 + 25 + 0 + 0 + 0 + 25 + 25 + 100 = 225$.
  - $\sum v_{mn}^2 = 25 + 0 + 0 + 25 + 0 + 0 + 25 + 0 + 225 = 300$.
  - $\sum h_{mn}v_{mn} = (5\cdot 5) + 0 + 0 + 0 + 0 + 0 + (5\cdot 5) + 0 + (10\cdot 15) = 25 + 25 + 150 = 200$.
  - Suy ra $\mathbf{S}_{11} = \begin{bmatrix} 225 & 200 \\ 200 & 300 \end{bmatrix}$.
- Tính đáp ứng Harris với $\kappa = 0.04$:
  - $\det(\mathbf{S}_{11}) = 225 \times 300 - 200 \times 200 = 67\,500 - 40\,000 = 27\,500$.
  - $\operatorname{trace}(\mathbf{S}_{11}) = 225 + 300 = 525 \implies \big(\operatorname{trace}(\mathbf{S}_{11})\big)^2 = 275\,625$.
  - $c_{11} = 27\,500 - 0.04 \times 275\,625 = 27\,500 - 11\,025 = \mathbf{16\,475} \gg 0$ (đáp ứng góc dương mạnh).

---

## 4.7. Biến đổi đặc trưng bất biến tỷ lệ (scale-invariant feature transform – SIFT)

Mặc dù Harris Corner Detector bất biến với phép tịnh tiến và phép xoay, nó **không bất biến với phép thu phóng tỷ lệ (*scale-variant*)**: một góc nhọn khi phóng to lên gấp 4 lần sẽ trải dài ra thành một đường cong trơn trên cửa sổ $3 \times 3$ cố định và không còn được nhận diện là góc. Để khắc phục triệt để hạn chế này, David Lowe (2004) đã phát triển thuật toán kinh điển **SIFT**, tạo ra các "dấu vân tay thị giác" 128 chiều bất biến đồng thời với **tỷ lệ kích thước (*scale*)**, **góc xoay (*rotation*)**, **chiếu sáng** và bền vững với biến đổi góc nhìn 3D nhẹ.

### 4.7.1. Giai đoạn 1: Dò tìm điểm khóa bất biến tỷ lệ (SIFT detector)

1. **Xây dựng không gian tỷ lệ (*scale-space construction*):**
   Nhân chập liên tiếp bức ảnh với chuỗi bộ lọc Gaussian có độ lệch chuẩn tăng dần $L(x, y, k^m \sigma) = G(x, y, k^m\sigma) * I(x, y)$ trong từng quãng tám (**Octave**). Sau mỗi Octave, bức ảnh được giảm mẫu một nửa kích thước (*downsample $2\times$*) và lặp lại quá trình làm mờ để khảo sát cấu trúc từ chi tiết vi mô đến tổng thể vĩ mô.
2. **Xấp xỉ Laplacian bằng hiệu của Gauss (*difference of gaussians – DoG*):**
   Trừ hai ảnh mờ Gaussian liên tiếp trong cùng một Octave:

$$D(x, y, \sigma) = L(x, y, k\sigma) - L(x, y, \sigma)$$

   Hiệu DoG là phép xấp xỉ cực nhanh của toán tử chuẩn hóa tỷ lệ $\sigma^2 \nabla^2 G$, làm nổi bật các cấu trúc đốm và góc ở đúng kích thước đặc trưng $\sigma$.
3. **Dò tìm cực trị không gian – tỷ lệ 26 lân cận (*local extrema detection*):**
   Mỗi điểm ảnh trong tầng DoG được so sánh với **26 điểm lân cận** (gồm $8$ điểm cùng tầng tỷ lệ, $9$ điểm ở tầng tỷ lệ liền trên và $9$ điểm ở tầng tỷ lệ liền dưới). Chỉ những điểm đạt cực đại hoặc cực tiểu tuyệt đối so với cả 26 lân cận mới được chọn làm ứng viên Keypoint.
4. **Tinh chỉnh tọa độ dưới mức Pixel và loại bỏ điểm bất ổn:**
   Nội suy bậc hai Taylor 3D để định vị chính xác cực trị, loại bỏ các điểm có **độ tương phản thấp** (ví dụ $|D(\hat{\mathbf{x}})| < 0.03$ trên thang $[0, 1]$), và dùng tỷ số vết trên định thức của ma trận Hessian $2 \times 2$ (tương tự nguyên lý Harris) để **loại bỏ các điểm trượt dọc trên biên cạnh**.
5. **Gán hướng chính (*orientation assignment*):**
   Tính biên độ và hướng gradient trong vùng lân cận quanh Keypoint theo tỷ lệ $\sigma$ của nó để lập biểu đồ hướng **36 bins** (bao phủ $0^\circ\text{–}360^\circ$, mỗi bin $10^\circ$). Đỉnh cao nhất xác định **hướng chính $\theta_{\mathrm{main}}$** của Keypoint (các đỉnh phụ đạt trên $80\%$ đỉnh chính được tách thêm thành Keypoint độc lập cùng tọa độ nhưng mang hướng phụ). Lúc này mỗi Keypoint được định danh đầy đủ bởi bộ thông số $(x, y, \sigma, \theta_{\mathrm{main}})$.

### 4.7.2. Giai đoạn 2: Xây dựng vector mô tả 128 chiều (SIFT descriptor)

1. **Xoay chuẩn hóa cửa sổ cục bộ $16 \times 16$:** Lấy vùng cửa sổ $16 \times 16$ điểm ảnh (ở đúng tầng tỷ lệ $\sigma$) xung quanh Keypoint và **xoay toàn bộ hệ trục gradient tương đối đi một góc $-\theta_{\mathrm{main}}$** để triệt tiêu hoàn toàn sự phụ thuộc góc quay của ảnh chụp.
2. **Chia lưới không gian $4 \times 4$ ô con và lập Histogram 8 hướng có dấu:** Chia cửa sổ $16 \times 16$ thành **16 ô con (*sub-regions / cells*)**, mỗi ô kích thước $4 \times 4$ pixels. Trong mỗi ô con, tích lũy biểu đồ hướng gradient có dấu gồm **8 bins** ($0^\circ, 45^\circ, 90^\circ, 135^\circ, 180^\circ, 225^\circ, 270^\circ, 315^\circ$, có nhân trọng số suy giảm Gaussian từ tâm Keypoint và nội suy phân bổ trọng số tuyến tính).
3. **Ghép nối và Chuẩn hóa hai bước chống bão hòa sáng:**
   - Ghép nối 16 biểu đồ 8-bin tạo thành vector đặc tả **$16 \times 8 = 128$ chiều** $\mathbf{v} \in \mathbb{R}^{128}$.
   - **Chuẩn hóa $L_2$ lần 1:** $\tilde{\mathbf{v}} = \mathbf{v} / \|\mathbf{v}\|_2$ để khử biến thiên tương phản tuyến tính.
   - **Cắt ngọn phi tuyến (*clipping*) & Chuẩn hóa $L_2$ lần 2:** Cắt mọi thành phần vượt ngưỡng $\tilde{v}_j > 0.2$ về đúng $0.2$, sau đó chuẩn hóa lại về độ dài đơn vị $\|\hat{\mathbf{v}}\|_2 = 1$. Bước cắt ngưỡng $0.2$ giúp hạn chế sự thống trị của các tia lóa sáng cục bộ (*camera saturation / specular highlights*) hoặc thay đổi chiếu sáng 3D phi tuyến.

![Minh họa nội suy phân bổ biên độ gradient vào các ngăn Histogram 1](figures/sift_vote1.png)

*Hình 4.2: Minh họa nguyên tắc phân bổ trọng số nội suy tuyến tính theo khoảng cách góc: Pixel có hướng trùng tâm bin $80^\circ$ (vòng xanh dương, biên độ $2$) dồn toàn bộ trọng số vào bin $80^\circ$; pixel có hướng $10^\circ$ (vòng đỏ, biên độ $4$) nằm chính giữa hai bin $0^\circ$ và $20^\circ$ nên chia đều mỗi bin giá trị $2$.*

![Minh họa nội suy phân bổ biên độ khép vòng chu kỳ góc](figures/sift_vote2.png)

*Hình 4.3: Minh họa nội suy khép vòng chu kỳ góc: Pixel có biên độ $85$, hướng $165^\circ$ (vòng xanh lá, cách bin $160^\circ$ khoảng $5^\circ$ và cách mốc khép vòng $180^\circ \equiv 0^\circ$ khoảng $15^\circ$) phân bổ $85 \times \frac{15}{20} = 63.75$ vào bin $160^\circ$ và $85 \times \frac{5}{20} = 21.25$ vào bin $0^\circ$.*

#### Ví dụ minh họa 4.5: Xây dựng vector mô tả SIFT thu gọn (32 chiều trên cửa sổ $4 \times 4$)

Xét vùng ảnh $4 \times 4$ xung quanh một Keypoint đã xoay chuẩn về hướng chính $0^\circ$, được chia thành 4 ô con $2 \times 2$ (*Cell 1*: trên-trái, *Cell 2*: trên-phải, *Cell 3*: dưới-trái, *Cell 4*: dưới-phải). Biết ma trận biên độ $\mathbf{M}$ và hướng gradient lượng tử hóa 8 hướng $\boldsymbol{\theta}$ (thứ tự bin: $[0^\circ, 45^\circ, 90^\circ, 135^\circ, 180^\circ, 225^\circ, 270^\circ, 315^\circ]$) là:

$$\mathbf{M} = \begin{bmatrix} 10 & 10 & 8 & 16 \\ 15 & 5 & 12 & 4 \\ 8 & 12 & 10 & 20 \\ 14 & 6 & 18 & 9 \end{bmatrix}, \qquad \boldsymbol{\theta} = \begin{bmatrix} 0^\circ & 45^\circ & 135^\circ & 90^\circ \\ 0^\circ & 90^\circ & 180^\circ & 135^\circ \\ 45^\circ & 0^\circ & 225^\circ & 270^\circ \\ 90^\circ & 45^\circ & 315^\circ & 225^\circ \end{bmatrix}$$

Tích lũy biên độ theo 8 hướng trong từng ô $2 \times 2$:
- **Cell 1 (trên-trái):** Bin $0^\circ = 10 + 15 = 25$; Bin $45^\circ = 10$; Bin $90^\circ = 5 \implies \mathbf{h}_1 = [25, 10, 5, 0, 0, 0, 0, 0]$.
- **Cell 2 (trên-phải):** Bin $90^\circ = 16$; Bin $135^\circ = 8 + 4 = 12$; Bin $180^\circ = 12 \implies \mathbf{h}_2 = [0, 0, 16, 12, 12, 0, 0, 0]$.
- **Cell 3 (dưới-trái):** Bin $0^\circ = 12$; Bin $45^\circ = 8 + 6 = 14$; Bin $90^\circ = 14 \implies \mathbf{h}_3 = [12, 14, 14, 0, 0, 0, 0, 0]$.
- **Cell 4 (dưới-phải):** Bin $225^\circ = 10 + 9 = 19$; Bin $270^\circ = 20$; Bin $315^\circ = 18 \implies \mathbf{h}_4 = [0, 0, 0, 0, 0, 19, 20, 18]$.

Nối 4 vector con thu được vector đặc tả 32 chiều chưa chuẩn hóa $\mathbf{V} = [\mathbf{h}_1, \mathbf{h}_2, \mathbf{h}_3, \mathbf{h}_4]^T$. Đối với trường hợp tổng quát góc chưa lượng tử hóa trên chu kỳ $360^\circ$ ($\Delta\theta = 45^\circ$):
- Nếu pixel có $M = 100, \theta = 25^\circ \in [0^\circ, 45^\circ]$: phần vào Bin $0^\circ$ là $100 \times \frac{45-25}{45} \approx 44.44$; phần vào Bin $45^\circ$ là $100 \times \frac{25-0}{45} \approx 55.56$.
- Nếu pixel có $M = 80, \theta = 350^\circ \in [315^\circ, 360^\circ \equiv 0^\circ]$: khoảng cách tới $315^\circ$ là $35^\circ$, tới $0^\circ$ là $10^\circ \implies$ phần vào Bin $315^\circ$ là $80 \times \frac{10}{45} \approx 17.78$; phần vào Bin $0^\circ$ là $80 \times \frac{35}{45} \approx 62.22$.

---

## 4.8. Tổng hợp so sánh, luồng ứng dụng và thực hành Python

**Bảng 4.2:** Phân loại và hướng dẫn lựa chọn thuật toán trích xuất đặc trưng trong thực tiễn

| Thuật toán | Nhóm đặc trưng | Ưu điểm nổi bật | Ứng dụng công nghiệp tiêu biểu | Khi nào nên lựa chọn? |
| :--- | :--- | :--- | :--- | :--- |
| **Histogram** | Thống kê toàn cục (Màu / Mức xám) | Tốc độ cực nhanh, bất biến tịnh tiến & xoay phẳng. | Truy vấn ảnh theo màu, bám vết đối tượng *MeanShift / CamShift*. | Khi màu sắc tổng thể mang tính quyết định hơn cấu trúc hình học chi tiết. |
| **LBP** | Kết cấu cục bộ (*texture*) | Bất biến chiếu sáng đơn điệu, tính toán số nguyên siêu nhẹ. | Kiểm tra lỗi bề mặt vật liệu (gỗ, vải, kim loại), chống giả mạo khuôn mặt. | Phân loại bề mặt có hoa văn/hạt lặp lại hoặc môi trường ánh sáng biến động. |
| **Canny** | Hình dáng (đường biên nhị phân) | Biên liền mạch, mỏng đúng 1 pixel, tỷ lệ nhiễu giả thấp. | Tiền xử lý biến đổi Hough dò vạch làn đường, tách viền trang tài liệu. | Khi cần định vị chính xác ranh giới hình học để đo kích thước vật thể. |
| **HOG** | Hình dáng khối (*gradient grid*) | Mã hóa biên dạng cấu trúc bền vững với biến dạng nhỏ & ánh sáng. | Phát hiện người đi bộ, phương tiện giao thông, nhận dạng chữ viết OCR. | Đối tượng có tỷ lệ khung hình và phom dáng đường viền tương đối ổn định. |
| **Harris** | Điểm khóa cục bộ (*corners*) | Định vị chính xác giao điểm góc 2D, tốc độ xử lý nhanh. | Hiệu chuẩn camera bàn cờ, bám vết luồng quang học *Lucas–Kanade*. | Theo dõi chuyển động qua các khung hình video liên tiếp ít thay đổi tỷ lệ. |
| **SIFT** | Điểm khóa & Mô tả 128D bất biến tỷ lệ | Bất biến hoàn toàn với thu phóng, góc quay, sáng; chống che khuất một phần. | Ghép ảnh toàn cảnh *Panorama*, dựng mô hình 3D *SfM*, đối sánh logo/vật thể. | Khi vật thể bị chụp ở khoảng cách, góc xoay khác hẳn nhau và cần độ chính xác đối sánh cao nhất. |

### Ba chuỗi kết hợp (pipelines) kinh điển trong thực tế:
1. **Phát hiện người đi bộ thời gian thực:** Cửa sổ trượt $\to$ Trích xuất vector **HOG** (3.780 chiều) $\to$ Phân loại bằng **Linear SVM** (Chương 6).
2. **Kiểm định bề mặt vật liệu / Khuôn mặt chịu biến động sáng:** Chia lưới ô ảnh $\to$ Mã hóa **Uniform LBP** $\to$ Lập **Spatial LBP Histogram** $\to$ Phân loại với **K-NN khoảng cách Chi-Square** (Chương 6).
3. **Ghép ảnh Panorama tự động trên Smartphone:** Dò và mô tả hàng nghìn điểm khóa trên hai ảnh bằng **SIFT** $\to$ So khớp cặp vector 128 chiều gần nhất $\to$ Lọc ngoại lai bằng thuật toán *RANSAC* $\to$ Tính ma trận phối cảnh *homography* (Chương 2) để ghép hai ảnh.

#### Thực hành 4.1: Trích xuất LBP, Canny, Harris, HOG và SIFT bằng Python (OpenCV & Scikit-image)

```python
import cv2
import numpy as np
from skimage.feature import local_binary_pattern, hog

# Đọc ảnh mức xám đầu vào
gray = cv2.imread("cameraman.tif", cv2.IMREAD_GRAYSCALE)

# 1. Trích xuất bản đồ Uniform LBP (P=8 điểm lân cận, bán kính R=1) và Histogram 10-bin (riu2)
lbp_map = local_binary_pattern(gray, P=8, R=1, method="ror")  # hoặc method="uniform" -> 10 bins
hist_lbp, _ = np.histogram(
    local_binary_pattern(gray, P=8, R=1, method="uniform"),
    bins=np.arange(0, 11), density=True
)

# 2. Dò biên đa giai đoạn Canny (ngưỡng thấp T_low=80, ngưỡng cao T_high=180)
edges_canny = cv2.Canny(gray, threshold1=80, threshold2=180)

# 3. Dò góc Harris (blockSize=2, ksize Sobel=3, hằng số kappa=0.04)
harris_resp = cv2.cornerHarris(np.float32(gray), blockSize=2, ksize=3, k=0.04)
corners_mask = harris_resp > 0.01 * harris_resp.max()

# 4. Trích xuất vector đặc tả HOG trên cửa sổ chuẩn hóa 64x128
resized_ped = cv2.resize(gray, (64, 128))
hog_vec = hog(
    resized_ped, orientations=9, pixels_per_cell=(8, 8),
    cells_per_block=(2, 2), block_norm="L2", feature_vector=True
)
print(f"Chiều dài vector HOG: {hog_vec.shape[0]}")  # Xuất ra: 3780

# 5. Dò tìm 10 điểm khóa SIFT nổi bật nhất và trích xuất bộ mô tả 128 chiều
sift = cv2.SIFT_create(nfeatures=10)
keypoints, descriptors = sift.detectAndCompute(gray, None)
print(f"Số Keypoints SIFT: {len(keypoints)}, Ma trận Descriptor: {descriptors.shape}")
```

---

## 4.9. Câu hỏi ôn tập và bài tập Chương 4

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.4**).*

### Phần A: Câu hỏi lý thuyết và phân tích thuật toán

- **Câu 4.1 (Điểm yếu không gian của histogram):** Cho hai bức ảnh mức xám kích thước $10 \times 10$: Ảnh A chụp bàn cờ vua gồm 50 pixel đen ($0$) và 50 pixel trắng ($255$) xen kẽ nhau; Ảnh B có nửa trên toàn màu đen ($0$) và nửa dưới toàn màu trắng ($255$). Nếu dùng Histogram 2-bin (`[0–127]` và `[128–255]`), hai bức ảnh có vector đặc tả khác nhau không? Hệ quả này ảnh hưởng ra sao nếu dùng Histogram đơn lẻ để nhận diện khuôn mặt?
- **Câu 4.2 (Vai trò của bộ lọc Gaussian trong Canny):** Dựa vào tính chất toán học của phép đạo hàm sai phân, giải thích tại sao bước *"Làm mịn Gaussian"* ở đầu thuật toán Canny đóng vai trò thiết yếu. Hiện tượng gì xảy ra ở bản đồ biên độ gradient nếu ảnh đầu vào chứa nhiều hạt nhiễu muối tiêu chưa lọc?
- **Câu 4.3 (Cơ chế HOG và SIFT):**
  1. Tại sao trong thuật toán HOG người ta sử dụng các **Block trượt gối lên nhau (*overlapping blocks*)** thay vì các Block rời rạc không giao nhau?
  2. Trong thuật toán SIFT, giải thích mục đích của: (a) việc nhân chập ảnh gốc với chuỗi bộ lọc Gaussian có $\sigma$ tăng dần qua nhiều Octave; và (b) việc xoay cửa sổ $16 \times 16$ theo hướng chính của Keypoint trước khi chia thành 16 ô $4 \times 4$.

### Phần B: Bài tập tính toán

- **Bài 4.1 (Tính histogram mức xám và histogram màu RGB ghép nối):**
  1. Cho vùng ảnh xám $5 \times 4$ ($20$ pixels) với 4 bin chia đều dải $[0, 255]$: Bin 1 $[0, 63]$, Bin 2 $[64, 127]$, Bin 3 $[128, 191]$, Bin 4 $[192, 255]$:

$$\mathbf{I} = \begin{bmatrix} 15 & 55 & 120 & 210 \\ 30 & 63 & 135 & 250 \\ 10 & 40 & 150 & 235 \\ 25 & 20 & 110 & 245 \\ 5 & 45 & 128 & 205 \end{bmatrix}$$

     Hãy xác định vector histogram 4 chiều của vùng ảnh trên.
  2. Cho vùng ảnh màu RGB $2 \times 2$: $\mathbf{R} = \begin{bmatrix} 120 & 200 \\ 50 & 180 \end{bmatrix}$, $\mathbf{G} = \begin{bmatrix} 40 & 90 \\ 100 & 220 \end{bmatrix}$, $\mathbf{B} = \begin{bmatrix} 150 & 190 \\ 210 & 250 \end{bmatrix}$. Chia mỗi kênh thành 2 bin (`[0–127]` và `[128–255]`), hãy tính Histogram từng kênh và ghép nối thành vector đặc tả màu 6 chiều.

- **Bài 4.2 (Mã hóa LBP, uniform LBP, bất biến xoay & bất biến chiếu sáng):**
  1. Cho cửa sổ $3 \times 3$: $\begin{bmatrix} 75 & 90 & 80 \\ 40 & 50 & 100 \\ 25 & 30 & 60 \end{bmatrix}$. Tính chuỗi nhị phân 8-bit và giá trị thập phân LBP tại tâm ($50$) theo chiều kim đồng hồ bắt đầu từ góc trên-trái (quy ước MSB-first).
  2. Phân loại các chuỗi LBP 8-bit sau thành **Uniform** hay **Non-uniform** (ghi rõ số lần chuyển tiếp bit khép vòng $U$): (a) `00011110`, (b) `11001100`, (c) `00000000`, (d) `10101011`.
  3. Cho chuỗi LBP cơ bản tại một điểm ảnh là `10011100`. Hãy dịch vòng bit để tìm giá trị thập phân **LBP bất biến xoay ($\operatorname{LBP}^{ri}$)** nhỏ nhất.
  4. Kiểm chứng tính bất biến chiếu sáng bằng cách tính mã LBP tại tâm cho hai ma trận $\mathbf{A} = \begin{bmatrix} 100 & 150 & 120 \\ 90 & 110 & 130 \\ 80 & 70 & 100 \end{bmatrix}$ và $\mathbf{B} = \mathbf{A} + 50 = \begin{bmatrix} 150 & 200 & 170 \\ 140 & 160 & 180 \\ 130 & 120 & 150 \end{bmatrix}$.
  5. Cho ma trận $5 \times 4$ các giá trị LBP đã gán về các mã đại diện:

$$\mathbf{LBP} = \begin{bmatrix} 7 & 30 & 127 & 31 \\ 192 & 255 & 3 & 15 \\ 63 & 1 & 140 & 28 \\ 255 & 15 & 31 & 127 \\ 0 & 95 & 63 & 7 \end{bmatrix}$$

     Hãy chuẩn hóa từng phần tử về hệ **10 bin $\operatorname{LBP}_{8,1}^{riu2}$** gồm 9 nhãn đại diện Uniform bất biến xoay `{0, 1, 3, 7, 15, 31, 63, 127, 255}` (lưu ý kiểm tra cả các giá trị dịch vòng Uniform như `30 = 00011110` $\to$ dịch vòng cực tiểu về `15`, `192 = 11000000` $\to$ về `3`, v.v.) và nhãn `200` cho tất cả các mẫu Non-uniform, sau đó lập vector histogram 10 chiều theo đúng thứ tự `[Bin 0, Bin 1, Bin 3, Bin 7, Bin 15, Bin 31, Bin 63, Bin 127, Bin 255, Bin 200]`.

- **Bài 4.3 (Thuật toán dò biên Canny – gradient, NMS và hysteresis):**
  1. Cho vùng ảnh $4 \times 4$: $\begin{bmatrix} 10 & 10 & 20 & 20 \\ 10 & 50 & 60 & 20 \\ 80 & 70 & 80 & 90 \\ 80 & 80 & 90 & 90 \end{bmatrix}$. Sử dụng cặp mặt nạ Sobel $\mathbf{S}_x = \begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix}, \mathbf{S}_y = \begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}$, hãy tính đạo hàm $(G_x, G_y)$, biên độ $G_{\mathrm{mag}}$ và góc hướng $\theta$ cho điểm ảnh có giá trị $70$ (hàng 3, cột 2).
  2. Cho vùng biên độ $3 \times 3$: $\mathbf{G}_{\mathrm{mag}} = \begin{bmatrix} 80 & 100 & 130 \\ 90 & 120 & 110 \\ 115 & 95 & 100 \end{bmatrix}$. Biết điểm tâm ($120$) có hướng gradient là $45^\circ$ (đường chéo từ góc dưới-trái lên góc trên-phải). Thực hiện bước **Non-Maximum Suppression** cho điểm tâm và cho biết điểm này được giữ lại hay bị gán về $0$.
  3. Sau bước NMS, một vùng ảnh $4 \times 4$ có bản đồ biên độ:

$$\mathbf{I}_{\mathrm{nms}} = \begin{bmatrix} 0 & 210 & 0 & 0 \\ 0 & 130 & 180 & 0 \\ 0 & 90 & 140 & 0 \\ 0 & 0 & 110 & 200 \end{bmatrix}$$

     Với $T_{\mathrm{high}} = 150$ và $T_{\mathrm{low}} = 100$, hãy phân loại các pixel khác $0$ thành *cạnh mạnh*, *cạnh yếu* hoặc *bị loại*, sau đó thực hiện liên kết 8-lân cận để viết ma trận cạnh nhị phân cuối cùng $\mathbf{I}_{\mathrm{edge}}$.

- **Bài 4.4 (Tính số chiều và chuẩn hóa khối trong HOG):**
  1. Một bộ mô tả HOG có cửa sổ $128 \times 128$ pixels, kích thước Cell $16 \times 16$ pixels, kích thước Block $2 \times 2$ cells, bước trượt Block là $1$ cell và $9$ bins hướng. Hãy tính tổng số chiều của vector HOG. Nếu giảm kích thước Cell xuống $8 \times 8$ pixels (giữ nguyên Block $2 \times 2$ cells, stride $1$ cell), số chiều vector HOG thay đổi như thế nào?
  2. Cho vector histogram ban đầu của một Block là $\mathbf{v}_1 = [3, 4, 0, 12]^T$. Khi cường độ ánh sáng tăng gấp đôi làm mọi đạo hàm tăng gấp đôi, ta thu được $\mathbf{v}_2 = [6, 8, 0, 24]^T$. Hãy tính vector chuẩn hóa $L_2$-norm cho cả $\mathbf{v}_1$ và $\mathbf{v}_2$ (bỏ qua $\epsilon$) và rút ra kết luận.
  3. Cho hai ma trận đạo hàm $3 \times 3$: $\mathbf{G}_x = \begin{bmatrix} 137 & 40 & 3 \\ 64 & 170 & 106 \\ 95 & 290 & 195 \end{bmatrix}, \mathbf{G}_y = \begin{bmatrix} 1 & -78 & -59 \\ 66 & 102 & 216 \\ 65 & 180 & 275 \end{bmatrix}$. Hãy tính ma trận biên độ $\mathbf{G}_{\mathrm{mag}}$, góc hướng không dấu $\mathbf{G}_{\mathrm{dir}} \in [0^\circ, 180^\circ)$ và lập biểu đồ HOG 9-bin (`0, 20, 40, 60, 80, 100, 120, 140, 160` độ) bằng phép nội suy tuyến tính.

- **Bài 4.5 (Phân tích cấu trúc góc Harris):**
  1. Cho vùng $3 \times 3$ có $\mathbf{H} = \begin{bmatrix} 10 & 0 & -10 \\ 10 & 0 & -10 \\ 10 & 0 & -10 \end{bmatrix}$ và $\mathbf{V} = \begin{bmatrix} 10 & 10 & 10 \\ 0 & 0 & 0 \\ -10 & -10 & -10 \end{bmatrix}$. Với trọng số đồng đều $w_{mn} = 1$ và $\kappa = 0.05$, hãy tính ma trận cấu trúc $\mathbf{S}$, đáp ứng Harris $c = \det(\mathbf{S}) - \kappa(\operatorname{trace}(\mathbf{S}))^2$ và kết luận vùng này là Phẳng, Cạnh hay Góc.
  2. Tính ma trận cấu trúc có trọng số Gaussian $\mathbf{S}$ khi biết $\mathbf{h}^2 = \begin{bmatrix} 20 & 50 & 20 \\ 40 & 100 & 40 \\ 20 & 50 & 20 \end{bmatrix}$, $\mathbf{v}^2 = \begin{bmatrix} 10 & 20 & 10 \\ 20 & 60 & 20 \\ 10 & 20 & 10 \end{bmatrix}$, $\mathbf{hv} = \begin{bmatrix} 5 & 10 & 5 \\ 10 & 30 & 10 \\ 5 & 10 & 5 \end{bmatrix}$ và mặt nạ trọng số Gaussian $\mathbf{W} = \begin{bmatrix} 0.05 & 0.10 & 0.05 \\ 0.10 & 0.40 & 0.10 \\ 0.05 & 0.10 & 0.05 \end{bmatrix}$.
  3. Tại một điểm ảnh khác, ma trận cấu trúc thu được là $\mathbf{S} = \begin{bmatrix} 800 & 0 \\ 0 & 50 \end{bmatrix}$. Hãy xác định hai trị riêng $\lambda_1, \lambda_2$, tính đáp ứng Harris với $\kappa = 0.05$ và giải thích cấu trúc hình học tại điểm ảnh này.

- **Bài 4.6 (Nội suy góc và chuẩn hóa cắt ngọn vector SIFT):**
  1. Trên hệ Histogram SIFT 8 hướng cách đều $45^\circ$ (`0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°`), tính giá trị biên độ phân bổ nội suy tuyến tính cho 3 điểm ảnh: Pixel A ($M = 100, \theta = 25^\circ$), Pixel B ($M = 60, \theta = 110^\circ$), Pixel C ($M = 80, \theta = 350^\circ$).
  2. Cho vector 8 chiều rút gọn của một ô SIFT là $\mathbf{v} = [25, 20, 5, 0, 0, 0, 0, 0]^T$. Hãy thực hiện đầy đủ quy trình chuẩn hóa SIFT: (a) tính chuẩn $\|\mathbf{v}\|_2$ và chuẩn hóa lần 1; (b) cắt ngọn (*clipping*) mọi phần tử lớn hơn $0.2$ về $0.2$; và (c) tái chuẩn hóa $L_2$ lần 2 về độ dài đơn vị.

---

# PHẦN III: HỌC MÁY TRONG THỊ GIÁC MÁY TÍNH

---

# CHƯƠNG 5: TỔNG QUAN HỌC MÁY, TỐI ƯU HÓA GRADIENT DESCENT VÀ MÔ HÌNH HỒI QUY

> [!IMPORTANT]
> **Mục tiêu học tập Chương 5:**
> - Hiểu rõ vị trí của khối **học máy (*machine learning*)** trong chuỗi xử lý thị giác máy tính: tiếp nhận ma trận các vector đặc tả $\mathbf{X} \in \mathbb{R}^{N \times d}$ từ Chương 4 để học quy luật phân lớp, hồi quy tọa độ hoặc khai phá cấu trúc dữ liệu.
> - Nắm vững cơ sở giải tích và hình học của thuật toán tối ưu hóa lặp **hạ độ dốc (*gradient descent*)**, tác động của tốc độ học (*learning rate*) và ba biến thể thực thi: *Batch GD, Stochastic GD và Mini-batch GD*.
> - Thiết lập được mô hình **hồi quy tuyến tính (*linear regression*)**, công thức nghiệm giải tích **Normal Equation** và giải thích được cách điều chuẩn **Ridge ($L_2$)** ổn định nghịch đảo ma trận suy biến cũng như cách **Lasso ($L_1$)** tạo nghiệm thưa để chọn lọc đặc trưng tự động.
> - Thiết kế đúng chiến lược phân chia tập dữ liệu ảnh/video chống **rò rỉ dữ liệu (*data leakage*)**, tính toán thành thạo các độ đo đánh giá (**MAE, MSE, $R^2$, Confusion Matrix, Precision, Recall, F1-Score, ROC-AUC**) và chẩn đoán cân bằng **độ chệch – phương sai (*bias–variance tradeoff*)**.

---

## 5.1. Vị trí của học máy trong chuỗi xử lý thị giác máy tính

Ở Chương 4, các thuật toán trích xuất đặc trưng đã chuyển hóa hàng triệu điểm ảnh thô đầy dư thừa của bức ảnh thứ $i$ thành một vector đặc tả số học kích thước cố định $\mathbf{x}_i \in \mathbb{R}^d$ (chẳng hạn Histogram màu 48 chiều, Uniform LBP 59 chiều, HOG 3.780 chiều). Tuy nhiên, tự thân các vector số học này chưa thể đưa ra kết luận ngữ nghĩa. **Học máy (*machine learning – ML*)** đóng vai trò là tầng suy luận thống kê tiếp nhận ma trận đặc trưng $\mathbf{X} = [\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N]^T \in \mathbb{R}^{N \times d}$ (mỗi hàng là một bức ảnh, mỗi cột là một chiều đặc trưng) để tự động tìm kiếm hàm ánh xạ dự đoán tối ưu (Hình 5.1).

![Luồng kết nối từ trích xuất đặc trưng ảnh đến hệ thống học máy](figures/ml_pipeline_overview.jpg)

*Hình 5.1: Vị trí của học máy trong quy trình thị giác máy tính — từ ảnh đầu vào qua khối trích xuất đặc trưng thành ma trận dữ liệu $\mathbf{X} \in \mathbb{R}^{N \times d}$ đến khối huấn luyện và suy luận đầu ra.*

Tùy theo bản chất thông tin giám sát đi kèm dữ liệu ảnh, các bài toán học máy trong thị giác máy tính chia thành hai nhánh lớn:

1. **Học có giám sát (*Supervised Learning* – Hình 5.2):** Huấn luyện trên tập dữ liệu có gán nhãn đích $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^{N}$, gồm hai tác vụ chính:
   - **Hồi quy (*regression*):** Nhãn đầu ra là đại lượng thực liên tục $y_i \in \mathbb{R}$ (hoặc vector thực $\mathbf{y}_i \in \mathbb{R}^m$), ví dụ: tinh chỉnh tọa độ hộp bao vật thể $(\Delta x, \Delta y, \Delta w, \Delta h)$, ước lượng góc quay đầu người 3D (*yaw, pitch, roll*), định vị tọa độ điểm mốc khuôn mặt (*facial landmarks*).
   - **Phân loại (*Classification* – Chương 6):** Nhãn đầu ra thuộc tập hữu hạn các lớp rời rạc $y_i \in \{0, 1, \dots, C-1\}$, ví dụ: phân loại chất liệu bề mặt sản phẩm, phát hiện có người đi bộ hay không, nhận dạng biển báo giao thông.

![Phân nhánh các bài toán học có giám sát trong thị giác máy tính](figures/ml_supervised_overview.jpg)

*Hình 5.2: Hai tác vụ trọng tâm của học có giám sát trong thị giác máy tính: Hồi quy giá trị liên tục và Phân loại nhãn rời rạc.*

2. **Học không giám sát (*Unsupervised Learning* – Chương 7):** Khai phá trực tiếp trên tập vector đặc trưng không có nhãn $\mathcal{D} = \{\mathbf{x}_i\}_{i=1}^{N}$ nhằm **phân cụm (*clustering*)** các vùng ảnh/từ vựng thị giác tương đồng hoặc **giảm chiều dữ liệu (*dimensionality reduction*)** để nén thông tin và khử nhiễu.

---

## 5.2. Thuật toán tối ưu hóa hạ độ dốc (gradient descent)

Hầu hết các mô hình học máy và Mạng nơ-ron học sâu đều quy bài toán học tham số $(\mathbf{w}, b)$ về việc cực tiểu hóa một **hàm chi phí / hàm mất mát (*cost / loss function*)** khả vi $J(\mathbf{w}, b)$ đo độ sai lệch giữa dự đoán của mô hình và dữ liệu thực tế. Khi không tồn tại nghiệm giải tích trực tiếp (hoặc số chiều $d$ quá lớn), công cụ tối ưu hóa nền tảng nhất chính là thuật toán **hạ độ dốc (*gradient descent*)**.

### 5.2.1. Ý nghĩa hình học của vector gradient và quy tắc cập nhật

**Vector gradient** của hàm chi phí $J(\mathbf{w})$ theo vector trọng số $\mathbf{w} = [w_1, w_2, \dots, w_d]^T$ là vector tập hợp toàn bộ các đạo hàm riêng bậc nhất:

$$\nabla_{\mathbf{w}} J(\mathbf{w}) = \left[ \frac{\partial J}{\partial w_1},\; \frac{\partial J}{\partial w_2},\; \dots,\; \frac{\partial J}{\partial w_d} \right]^T$$

- **Tính chất giải tích:** Tại mọi điểm trong không gian tham số, vector $\nabla_{\mathbf{w}} J(\mathbf{w})$ luôn chỉ theo **hướng làm hàm $J$ tăng lên nhanh nhất**.
- **Quy tắc cập nhật ngược hướng dốc:** Để giảm giá trị hàm chi phí nhanh nhất nhằm tiến xuống điểm đáy cực tiểu của thung lũng sai số, tại mỗi bước lặp $t$, ta dịch chuyển tham số theo hướng **ngược chiều vector gradient** $-\nabla J$:

$$w_j^{(t+1)} = w_j^{(t)} - \eta \frac{\partial J(\mathbf{w}^{(t)}, b^{(t)})}{\partial w_j}, \qquad b^{(t+1)} = b^{(t)} - \eta \frac{\partial J(\mathbf{w}^{(t)}, b^{(t)})}{\partial b}$$

Trong đó $\eta > 0$ (còn ký hiệu là $\alpha$ hoặc $\lambda$ tùy ngữ cảnh) gọi là **tốc độ học (*learning rate*)**, quyết định độ dài bước nhảy ở mỗi lần cập nhật:
- **Nếu $\eta$ quá nhỏ:** Bước dịch chuyển quá bé khiến quá trình huấn luyện hội tụ cực chậm, tiêu tốn tài nguyên tính toán và dễ mắc kẹt tại các vùng cực tiểu cục bộ nông hoặc điểm yên ngựa (*saddle points*).
- **Nếu $\eta$ quá lớn:** Bước nhảy vọt qua bên kia đáy thung lũng (*overshooting*), gây dao động zíc-zắc dữ dội và có thể làm hàm chi phí **phân kỳ** ($J \to +\infty$).
- **Nếu $\eta$ phù hợp:** Giá trị hàm chi phí $J$ suy giảm đơn điệu êm ái qua từng chu kỳ (*epoch*); khi tiến sát điểm cực tiểu thì độ dốc $\nabla J \to \mathbf{0}$, làm bước nhảy $\eta \nabla J \to \mathbf{0}$ và thuật toán tự động hội tụ ổn định.

### 5.2.2. Ba biến thể của gradient descent trong huấn luyện thực tế

Tùy theo số lượng mẫu ảnh được nạp để ước lượng đạo hàm ở mỗi bước cập nhật, Gradient Descent có ba chế độ vận hành (Bảng 5.1):

**Bảng 5.1:** Đối chiếu ba biến thể thuật toán Gradient Descent

| Tiêu chí kỹ thuật | Batch Gradient Descent (BGD) | Stochastic Gradient Descent (SGD) | Mini-batch Gradient Descent |
| :--- | :--- | :--- | :--- |
| **Số mẫu tính Gradient mỗi bước** | Toàn bộ tập huấn luyện ($N$ mẫu ảnh). | Đúng **$1$ mẫu ảnh** lấy ngẫu nhiên. | Một lô nhỏ **$B$ mẫu ảnh** (thường $B \in \{32, 64, 128, 256\}$). |
| **Quỹ đạo hội tụ** | Rất mượt, đi thẳng về cực tiểu. | Dao động răng cưa mạnh quanh đáy. | Tương đối mượt, có nhiễu ngẫu nhiên nhẹ hữu ích. |
| **Hiệu năng phần cứng** | Rất chậm và tràn RAM khi tập ảnh hàng triệu mẫu. | Cập nhật tức thời nhưng không tận dụng được song song hóa ma trận GPU. | **Tối ưu nhất** cho bộ nhân ma trận SIMD / Tensor Cores trên GPU. |
| **Khả năng thoát cực tiểu địa phương** | Thấp trên mặt hàm phi lồi (*non-convex*). | Rất tốt nhờ phương sai dao động ngẫu nhiên. | Tốt, cân bằng giữa tốc độ và độ ổn định hội tụ. |
| **Phạm vi ứng dụng** | Tập dữ liệu đặc trưng quy mô nhỏ, bài toán lồi. | Học trực tuyến luồng dữ liệu (*online / streaming*). | **Chuẩn mực mặc định** trong huấn luyện học sâu hiện đại. |

#### Ví dụ minh họa 5.1: Theo dõi hội tụ từng bước của gradient descent một chiều

Cực tiểu hóa hàm chi phí lồi $J(w) = w^2 - 4w + 5$ (có nghiệm giải tích $2w - 4 = 0 \implies w^* = 2,\; J_{\min} = 1$) từ điểm khởi tạo $w^{(0)} = 5.0$ với tốc độ học $\eta = 0.1$. Đạo hàm là $\frac{dJ}{dw} = 2w - 4$:

- **Bước lặp 1:** $\left.\frac{dJ}{dw}\right|_{w=5} = 2(5) - 4 = +6.0 \implies w^{(1)} = 5.0 - 0.1(6.0) = 4.40$ ($J(4.4) = 6.76 < J(5) = 10$).
- **Bước lặp 2:** $\left.\frac{dJ}{dw}\right|_{w=4.4} = 2(4.4) - 4 = +4.8 \implies w^{(2)} = 4.40 - 0.1(4.8) = 3.92$ ($J(3.92) = 4.6864$).
- **Bước lặp 3:** $\left.\frac{dJ}{dw}\right|_{w=3.92} = 2(3.92) - 4 = +3.84 \implies w^{(3)} = 3.92 - 0.1(3.84) = 3.536$.

Độ lớn đạo hàm giảm dần từ $6.0 \to 4.8 \to 3.84 \to \dots \to 0$ khi $w^{(t)}$ tiến đều về điểm đáy tối ưu toàn cục $w^* = 2.0$.

---

## 5.3. Hồi quy tuyến tính và kỹ thuật điều chuẩn ridge ($L_2$), lasso ($L_1$)

### 5.3.1. Mô hình tuyến tính, hàm mất mát OLS và nghiệm giải tích normal equation

Cho tập huấn luyện gồm $N$ mẫu ảnh $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^{N}$ với $\mathbf{x}_i \in \mathbb{R}^d$ và nhãn liên tục $y_i \in \mathbb{R}$. Quy ước mở rộng thêm thành phần hằng số $x_{i0} = 1$ để gộp hệ số chệch $w_0$ vào chung vector trọng số $\mathbf{w} = [w_0, w_1, \dots, w_d]^T \in \mathbb{R}^{d+1}$, mô hình **hồi quy tuyến tính (*linear regression*)** có dạng:

$$\hat{y}_i = f(\mathbf{x}_i) = w_0 + w_1 x_{i1} + \dots + w_d x_{id} = \mathbf{w}^T \mathbf{x}_i \iff \hat{\mathbf{y}} = \mathbf{X}\mathbf{w}$$

Với ma trận thiết kế $\mathbf{X} \in \mathbb{R}^{N \times (d+1)}$ và vector nhãn thực tế $\mathbf{y} \in \mathbb{R}^N$. Sử dụng hàm mất mát **Bình phương tối thiểu thông thường (*ordinary least squares – OLS*)**:

$$J_{\mathrm{OLS}}(\mathbf{w}) = \frac{1}{2N} \|\mathbf{X}\mathbf{w} - \mathbf{y}\|_2^2 = \frac{1}{2N} (\mathbf{X}\mathbf{w} - \mathbf{y})^T (\mathbf{X}\mathbf{w} - \mathbf{y})$$

Lấy gradient theo $\mathbf{w}$ và đặt bằng vector không:

$$\nabla_{\mathbf{w}} J_{\mathrm{OLS}}(\mathbf{w}) = \frac{1}{N} \mathbf{X}^T (\mathbf{X}\mathbf{w} - \mathbf{y}) = \mathbf{0} \iff \mathbf{X}^T \mathbf{X} \mathbf{w} = \mathbf{X}^T \mathbf{y}$$

Khi các cột đặc trưng độc lập tuyến tính (ma trận Gram $\mathbf{X}^T\mathbf{X}$ khả nghịch), ta thu được công thức nghiệm đóng duy nhất gọi là **phương trình chuẩn (*normal equation*)**:

$$\mathbf{w}^* = \left(\mathbf{X}^T \mathbf{X}\right)^{-1} \mathbf{X}^T \mathbf{y}$$

- **Hai hạn chế lớn trên dữ liệu thị giác máy tính:** (1) Khi số chiều đặc trưng rất lớn và vượt quá số ảnh mẫu ($d > N$, ví dụ vector HOG $d = 3780$ nhưng chỉ có $N = 500$ ảnh) hoặc các bin đặc trưng lân cận bị **đa cộng tuyến (*multicollinearity*)**, $\operatorname{rank}(\mathbf{X}^T\mathbf{X}) \leq N < d+1$ nên $\mathbf{X}^T\mathbf{X}$ **suy biến ($\det = 0$, không khả nghịch)**; (2) Phép nghịch đảo ma trận tốn độ phức tạp bậc ba $O(d^3)$, buộc phải chuyển sang giải lặp bằng Gradient Descent: $\mathbf{w}^{(t+1)} = \mathbf{w}^{(t)} - \frac{\eta}{N}\mathbf{X}^T(\mathbf{X}\mathbf{w}^{(t)} - \mathbf{y})$.

### 5.3.2. Kỹ thuật điều chuẩn: Ridge regression ($L_2$) và lasso regression ($L_1$)

Để khắc phục suy biến ma trận và ngăn chặn hiện tượng **quá khớp (*overfitting*)** khi trọng số phình đại để khớp theo nhiễu ảnh, ta cộng thêm một **số hạng phạt (*regularization penalty*)** lên độ lớn các trọng số $w_1, \dots, w_d$ (thông thường không phạt hệ số chệch $w_0$) với siêu tham số điều chuẩn $\lambda > 0$ (Hình 5.3):

![So sánh hình học giữa điều chuẩn Ridge L2 và Lasso L1](figures/ridge_vs_lasso.png)

*Hình 5.3: Đối chiếu bản chất hình học và tác động lên trọng số của điều chuẩn Ridge ($L_2$ – vùng ràng buộc hình tròn trơn) và Lasso ($L_1$ – vùng ràng buộc hình thoi có đỉnh nhọn trên trục tọa độ tạo tính thưa).*

1. **Hồi quy Ridge – Điều chuẩn $L_2$ (*tikhonov regularization*):**
   Xét hàm mục tiêu tổng bình phương có phạt chuẩn $L_2$ (viết dạng chuẩn hóa đồng nhất hệ số $\lambda$ giữa sai số và hạng phạt):

$$J_{\mathrm{Ridge}}(\mathbf{w}) = \frac{1}{2} \|\mathbf{X}\mathbf{w} - \mathbf{y}\|_2^2 + \frac{\lambda}{2} \|\mathbf{w}\|_2^2 = \frac{1}{2} \|\mathbf{X}\mathbf{w} - \mathbf{y}\|_2^2 + \frac{\lambda}{2} \sum_{j=1}^{d} w_j^2$$

   *(Lưu ý: Nếu định nghĩa hàm mục tiêu chia trung bình $\frac{1}{2N}\|\mathbf{X}\mathbf{w}-\mathbf{y}\|_2^2 + \frac{\tilde{\lambda}}{2}\|\mathbf{w}\|_2^2$ thì đặt $\lambda = N\tilde{\lambda}$ cho cùng dạng nghiệm chuẩn dưới đây).* Lấy đạo hàm $\nabla_{\mathbf{w}} J_{\mathrm{Ridge}}(\mathbf{w}) = \mathbf{X}^T(\mathbf{X}\mathbf{w} - \mathbf{y}) + \lambda \mathbf{w} = \mathbf{0}$, ta thu được nghiệm giải tích Ridge:

$$\mathbf{w}^*_{\mathrm{Ridge}} = \left(\mathbf{X}^T \mathbf{X} + \lambda \mathbf{I}\right)^{-1} \mathbf{X}^T \mathbf{y}$$

   - **Ý nghĩa đại số & ổn định số:** Vì $\mathbf{X}^T\mathbf{X}$ bán xác định dương (mọi trị riêng $\mu_j \geq 0$), việc cộng thêm $\lambda \mathbf{I}$ ($\lambda > 0$) dịch toàn bộ các trị riêng lên $\mu_j + \lambda > 0$, biến ma trận thành **xác định dương nghiêm ngặt và luôn luôn khả nghịch** ngay cả khi $d \gg N$ hoặc dữ liệu đa cộng tuyến hoàn hảo! Chuẩn $L_2$ co nhỏ đều các trọng số về gần $0$ nhưng hiếm khi triệt tiêu chúng bằng $0$ tuyệt đối.

2. **Hồi quy Lasso – Điều chuẩn $L_1$ (*least absolute shrinkage and selection operator*):**

$$J_{\mathrm{Lasso}}(\mathbf{w}) = \frac{1}{2N} \|\mathbf{X}\mathbf{w} - \mathbf{y}\|_2^2 + \lambda \|\mathbf{w}\|_1 = \frac{1}{2N} \|\mathbf{X}\mathbf{w} - \mathbf{y}\|_2^2 + \lambda \sum_{j=1}^{d} |w_j|$$

   - **Tính thưa (*sparsity*) và Chọn lọc đặc trưng tự động (*feature selection*):** Mặt cầu đơn vị chuẩn $L_1$ là một đa diện hình thoi có các góc nhọn nằm đúng trên các trục tọa độ (Hình 5.3 phải). Khi các đường đồng mức elip của hàm sai số mở rộng chạm vào hình thoi, tiếp điểm xác suất rất cao rơi trúng vào các đỉnh góc — ép trọng số của các chiều đặc trưng dư thừa hoặc nhiễu về **đúng bằng $0$**. Nhờ đó, Lasso tự động loại bỏ các kênh đặc trưng vô ích khi ta ghép nối nhiều bộ đặc tả hỗn hợp (ví dụ ghép Histogram màu + LBP + HOG).

### 5.3.3. Ứng dụng hồi quy trong thị giác máy tính
- **Tinh chỉnh hộp bao vật thể (*bounding box regression*):** Trong các hệ thống phát hiện đối tượng (từ DPM, R-CNN đến YOLO), mô hình hồi quy dự đoán bộ 4 lượng hiệu chỉnh liên tục $(\Delta x, \Delta y, \Delta w, \Delta h)$ từ đặc trưng vùng ứng viên để co nắn hộp bao ôm khít ranh giới thực của người đi bộ hoặc phương tiện.
- **Hiệu chuẩn màu cảm biến (*camera color calibration*):** Giải trực tiếp Normal Equation tìm ma trận ánh xạ tuyến tính $3 \times 3$ đưa giá trị RGB thô của cảm biến về khớp với bảng 24 ô màu tiêu chuẩn *Macbeth ColorChecker*.
- **Bám vết đối tượng tốc độ cao bằng Bộ lọc tương quan (*correlation filters – MOSSE / KCF*):** Giải nghiệm đóng Ridge Regression ($L_2$) trực tiếp trên miền tần số Fourier 2D (Chương 3), đạt tốc độ bám vết thời gian thực hàng trăm FPS trên thiết bị nhúng.

#### Ví dụ minh họa 5.2: Tinh chỉnh tọa độ hộp bao bằng normal equation và ridge regression

Từ bộ đề xuất vùng ảnh cho người đi bộ, ta trích xuất 2 đặc trưng: tỷ lệ khung hình $x_1$ và mật độ biên $x_2$ để dự đoán độ lệch tâm ngang $y = \Delta x$ (pixel) theo mô hình không chệch $\hat{y} = w_1 x_1 + w_2 x_2$ trên $N = 3$ mẫu huấn luyện:
- Ảnh 1: $\mathbf{x}_1 = [1, 2]^T,\; y_1 = 3$; $\quad$ Ảnh 2: $\mathbf{x}_2 = [2, 1]^T,\; y_2 = 3$; $\quad$ Ảnh 3: $\mathbf{x}_3 = [2, 3]^T,\; y_3 = 5$.

1. **Nghiệm OLS thuần túy ($\lambda = 0$):**
   Thiết lập $\mathbf{X} = \begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 2 & 3 \end{bmatrix},\; \mathbf{y} = \begin{bmatrix} 3 \\ 3 \\ 5 \end{bmatrix}$. Tính các tích ma trận:

$$\mathbf{X}^T\mathbf{X} = \begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & 3 \end{bmatrix} \begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} = \begin{bmatrix} 9 & 10 \\ 10 & 14 \end{bmatrix}, \qquad \mathbf{X}^T\mathbf{y} = \begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & 3 \end{bmatrix} \begin{bmatrix} 3 \\ 3 \\ 5 \end{bmatrix} = \begin{bmatrix} 19 \\ 24 \end{bmatrix}$$

   Định thức $\det(\mathbf{X}^T\mathbf{X}) = 9(14) - 10^2 = 26 \neq 0$. Nghịch đảo ma trận $2 \times 2$ cho nghiệm tối ưu:

$$\mathbf{w}^*_{\mathrm{OLS}} = \frac{1}{26} \begin{bmatrix} 14 & -10 \\ -10 & 9 \end{bmatrix} \begin{bmatrix} 19 \\ 24 \end{bmatrix} = \frac{1}{26} \begin{bmatrix} 266 - 240 \\ -190 + 216 \end{bmatrix} = \frac{1}{26} \begin{bmatrix} 26 \\ 26 \end{bmatrix} = \begin{bmatrix} 1.0 \\ 1.0 \end{bmatrix}$$

2. **Nghiệm khi thêm Điều chuẩn Ridge ($L_2$) với $\lambda = 1$:**

$$\mathbf{X}^T\mathbf{X} + 1\cdot\mathbf{I} = \begin{bmatrix} 10 & 10 \\ 10 & 15 \end{bmatrix} \implies \det = 150 - 100 = 50$$

$$\mathbf{w}^*_{\mathrm{Ridge}} = \frac{1}{50} \begin{bmatrix} 15 & -10 \\ -10 & 10 \end{bmatrix} \begin{bmatrix} 19 \\ 24 \end{bmatrix} = \begin{bmatrix} 0.3 & -0.2 \\ -0.2 & 0.2 \end{bmatrix} \begin{bmatrix} 19 \\ 24 \end{bmatrix} = \begin{bmatrix} 5.7 - 4.8 \\ -3.8 + 4.8 \end{bmatrix} = \begin{bmatrix} 0.9 \\ 1.0 \end{bmatrix}$$

   Hạng phạt $L_2$ đã co nhẹ trọng số $w_1$ từ $1.0$ xuống $0.9$, giúp giảm độ nhạy của mô hình trước các biến động nhiễu trên ảnh kiểm tra mới.

---

## 5.4. Chiến lược thẩm định dữ liệu, độ đo đánh giá và chẩn đoán mô hình

### 5.4.1. Chiến lược phân chia dữ liệu và phòng chống rò rỉ dữ liệu (data leakage)

Mục đích tối thượng của học máy là **năng lực tổng quát hóa (*generalization*)** trên những bức ảnh mới chưa từng xuất hiện trong lúc học:

- **Chia 3 tập độc lập (*train / validation / test split*):**
  - **Tập huấn luyện (*Train Set*, 60–70%):** Dùng để tối ưu hóa tham số nội tại $(\mathbf{w}, b)$.
  - **Tập thẩm định (*Validation Set*, 15–20%):** Dùng để tinh chỉnh **siêu tham số (*hyperparameters*)** như hệ số điều chuẩn $\lambda, C$, số láng giềng $K$, tốc độ học $\eta$, độ sâu cây hoặc chọn thời điểm dừng sớm (*early stopping*).
  - **Tập kiểm tra (*Test Set*, 15–20%):** Được niêm phong hoàn toàn trong suốt quá trình thiết kế, chỉ dùng duy nhất một lần ở bước cuối để báo cáo chất lượng thực tế khách quan.
- **Kiểm định chéo $K$-Fold (*$K$-Fold cross-validation*) & Phân tầng (*stratified split*):** Khi tập ảnh có quy mô nhỏ, chia dữ liệu thành $K$ phần đều nhau và luân phiên huấn luyện $K$ lần giúp giảm phương sai đánh giá. Đặc biệt trên dữ liệu ảnh y sinh hoặc kiểm tra lỗi công nghiệp bị mất cân bằng lớp nặng (ví dụ 95% ảnh bình thường, 5% ảnh có khuyết tật), bắt buộc dùng **Stratified Split** để bảo toàn đúng tỷ lệ 95:5 ở cả ba tập Train, Val và Test.

> [!WARNING]
> **Nguyên tắc thiết yếu nhằm ngăn ngừa Rò rỉ Dữ liệu (*data leakage*) trong thị giác máy tính:**
> Khi thu thập tập dữ liệu bằng cách cắt các khung hình (*frames*) liên tiếp từ video hoặc chụp liên thanh cùng một bệnh nhân/sản phẩm, **tuyệt đối không được trộn ngẫu nhiên cấp độ từng frame rồi mới chia Train/Test**! Hai frame kề nhau cách nhau $1/30$ giây gần như giống hệt nhau đến 99% pixel; nếu một frame rơi vào Train và frame kế tiếp rơi vào Test, mô hình chỉ cần "ghi nhớ máy móc phông nền" nền cảnh là đạt độ chính xác ảo 99%, nhưng sẽ suy giảm độ chính xác nghiêm trọng khi triển khai ra camera thực tế. Phải luôn phân chia theo **đơn vị Video Clip / Ca bệnh / Phiên chụp độc lập (*group-aware split*)**.

### 5.4.2. Hệ thống độ đo đánh giá chất lượng mô hình

#### A. các độ đo cho bài toán hồi quy (tọa độ hộp bao, điểm mốc, góc quay)
- **Sai số tuyệt đối trung bình (*mean absolute error – MAE*):** $\operatorname{MAE} = \frac{1}{N} \sum_{i=1}^{N} |y_i - \hat{y}_i|$ (theo chuẩn $L_1$, bền vững với các mẫu nhãn nhiễu ngoại lai *outliers*).
- **Sai số bình phương trung bình (*MSE*) và Căn bậc hai (*RMSE*):** $\operatorname{MSE} = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2$, $\operatorname{RMSE} = \sqrt{\operatorname{MSE}}$ (theo chuẩn $L_2$, phạt rất nặng các dự đoán lệch xa nhiều pixel).
- **Hệ số xác định ($R^2$ Score):** $R^2 = 1 - \frac{\sum_i (y_i - \hat{y}_i)^2}{\sum_i (y_i - \bar{y})^2} \leq 1$ (đo tỷ lệ phương sai của biến đích được mô hình giải thích; $R^2 \to 1$ là khớp hoàn hảo).

#### B. các độ đo cho bài toán phân loại ảnh

Trên dữ liệu mất cân bằng lớp (ví dụ camera giao thông có 99% cửa sổ nền trống và chỉ 1% cửa sổ có người đi bộ, một bộ phân loại vô dụng luôn phán *"Không có người"* vẫn đạt `Accuracy = 99%`!), ta bắt buộc phải phân tích qua **ma trận nhầm lẫn (*confusion matrix*)** gồm 4 đại lượng: **TP** (*True Positive* – đoán đúng lớp Dương), **TN** (*True Negative* – đoán đúng lớp Âm), **FP** (*False Positive* – báo động giả), **FN** (*False Negative* – bỏ lọt mục tiêu):

**Bảng 5.2:** Hệ thống thước đo đánh giá bộ phân loại trong thị giác máy tính

| Thước đo | Công thức toán học | Ý nghĩa kỹ thuật & Ưu tiên trong ứng dụng CV |
| :--- | :--- | :--- |
| **Accuracy** | $\frac{TP + TN}{TP + TN + FP + FN}$ | Tỷ lệ dự đoán đúng tổng thể; chỉ tin cậy khi các lớp có số lượng mẫu cân bằng. |
| **Precision** (*độ chuẩn xác*) | $\frac{TP}{TP + FP}$ | Trong số các mẫu mô hình **báo là Dương**, bao nhiêu phần trăm thực sự đúng? Ưu tiên tối đa khi cần **tránh báo động giả** (VD: mở khóa khuôn mặt sinh trắc học). |
| **Recall / Sensitivity** (*độ nhạy*) | $\frac{TP}{TP + FN}$ | Trong toàn bộ đối tượng Dương **thực tế xuất hiện**, mô hình bắt được bao nhiêu phần trăm? Đặc biệt quan trọng khi **yêu cầu hạn chế tối đa lỗi bỏ sót** (VD: phanh khẩn cấp xe tự hành, tầm soát khối u ác tính). |
| **F1-Score** | $2 \cdot \frac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$ | Trung bình điều hòa cân bằng nghiêm ngặt giữa Precision và Recall (F1 chỉ cao khi cả hai cùng cao). |
| **ROC-AUC** | Diện tích dưới đường cong TPR–FPR | Đánh giá năng lực phân tách tổng quát của mô hình trên mọi ngưỡng cắt xác suất $\tau \in [0, 1]$. |

### 5.4.3. Chẩn đoán hiện tượng mô hình: Độ chệch – phương sai (bias–variance tradeoff)

![So sánh trực quan ba trạng thái Underfitting, Vừa vặn tối ưu và Overfitting](figures/ml_bias_variance.png)

*Hình 5.4: Chẩn đoán mô hình qua ranh giới phân lớp và đường cong học tập (Learning Curves): Underfitting (High Bias), Khớp tối ưu (Optimal) và Overfitting (High Variance).*

1. **Chưa khớp (*underfitting – độ chệch cao / high bias*):**
   - *Triệu chứng:* Cả `Train Error` và `Validation Error` đều rất cao (Hình 5.4 trái).
   - *Nguyên nhân CV:* Bộ đặc trưng quá nghèo thông tin (ví dụ dùng Histogram màu 3-bin để nhận diện khuôn mặt) hoặc dùng ranh giới tuyến tính đơn giản cho phân bố phi tuyến phức tạp, hệ số phạt $\lambda$ quá lớn.
   - *Giải pháp:* Nâng cấp bộ mô tả đặc trưng giàu cấu trúc hơn (ghép HOG + LBP, SIFT), chuyển sang SVM Kernel phi tuyến / MLP nhiều lớp ẩn, hoặc giảm hệ số điều chuẩn $\lambda$.

2. **Quá khớp (*overfitting – phương sai cao / high variance*):**
   - *Triệu chứng:* `Train Error` giảm sát về $0\%$, nhưng `Validation Error` vọt lên rất cao, tạo khoảng hở lớn (*generalization gap*) giữa hai đường cong học tập (Hình 5.4 phải).
   - *Nguyên nhân CV:* Số chiều đặc trưng quá lớn so với số lượng ảnh huấn luyện ($d \gg N$), hoặc cây quyết định/Mạng nơ-ron quá phức tạp học thuộc lòng cả hạt nhiễu và bóng đổ nền của tập Train.
   - *Giải pháp:* Thu thập hoặc **tăng cường dữ liệu ảnh (*Data Augmentation*: lật ngang, xoay nhẹ, biến thiên độ sáng)**, bật điều chuẩn Ridge ($L_2$) / Lasso ($L_1$), nén số chiều bằng **PCA** (Chương 7), hoặc dùng mô hình quần thể **Random Forest** (Chương 6).

---

## 5.5. Thực hành lập trình Python: Tối ưu hóa gradient descent và hồi quy điều chuẩn

```python
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso

# 1. Cài đặt tường minh thuật toán Gradient Descent cho Hồi quy Tuyến tính từ gốc bằng NumPy
def linear_regression_gd(X, y, lr=0.05, epochs=500, l2_lambda=0.0):
    N, d = X.shape
    w = np.zeros(d, dtype=np.float64)
    b = 0.0
    for epoch in range(epochs):
        y_hat = X @ w + b
        error = y_hat - y
        # Đạo hàm OLS kèm điều chuẩn L2 (không phạt hệ số chệch b)
        dw = (1.0 / N) * (X.T @ error) + l2_lambda * w
        db = (1.0 / N) * np.sum(error)
        w -= lr * dw
        b -= lr * db
    return w, b

# 2. Kiểm chứng nghiệm Ví dụ 5.2 với Scikit-learn (OLS vs Ridge vs Lasso)
X_box = np.array([[1.0, 2.0], [2.0, 1.0], [2.0, 3.0]])
y_dx  = np.array([3.0, 3.0, 5.0])

ols_model   = LinearRegression(fit_intercept=False).fit(X_box, y_dx)
ridge_model = Ridge(alpha=1.0, fit_intercept=False).fit(X_box, y_dx)
lasso_model = Lasso(alpha=0.1, fit_intercept=False).fit(X_box, y_dx)

print("Trọng số OLS (lambda=0):  ", np.round(ols_model.coef_, 4))    # [1.0, 1.0]
print("Trọng số Ridge (alpha=1): ", np.round(ridge_model.coef_, 4))  # [0.9, 1.0]
print("Trọng số Lasso (alpha=0.1):", np.round(lasso_model.coef_, 4))
```

---

## 5.6. Câu hỏi ôn tập và bài tập Chương 5

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.5**).*

- **Bài 5.1 (Thiết kế chuỗi ML pipeline phân loại chất liệu bề mặt):** Xét bài toán thiết kế hệ thống kiểm tra tự động phân loại 3 nhóm bề mặt sản phẩm: **Gỗ, da thuộc và vải dệt**. Hãy mô tả chi tiết luồng xử lý 5 bước: (1) Tiền xử lý ảnh đầu vào; (2) Lựa chọn bộ đặc trưng tối ưu từ Chương 4 (Histogram màu, LBP, HOG hay SIFT) kèm lý giải khoa học; (3) Cấu trúc và kích thước ma trận đặc trưng $\mathbf{X} \in \mathbb{R}^{N \times d}$ (giải thích ý nghĩa $N$ và $d$); (4) Lựa chọn mô hình học máy phù hợp; và (5) Định dạng đầu ra của hệ thống.

- **Bài 5.2 (Hồi quy tuyến tính bằng normal equation cho bounding box):** Trong bài toán tinh chỉnh độ lệch tâm dọc $\Delta y$ của hộp bao người đi bộ dựa trên 2 đặc trưng: mật độ biên Canny ($x_1$) và độ tương phản cục bộ ($x_2$), cho 2 mẫu huấn luyện: Mẫu 1 ($x_1 = 1, x_2 = 1 \implies y = 2$) và Mẫu 2 ($x_1 = 1, x_2 = 2 \implies y = 3$). Với mô hình không hệ số chệch $\hat{y} = w_1 x_1 + w_2 x_2$:
  1. Thiết lập ma trận $\mathbf{X}$, vector $\mathbf{y}$ và tìm $\mathbf{w}^* = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$.
  2. Dự đoán độ lệch tâm $\Delta y$ cho vùng ảnh mới có $\mathbf{x}_{\mathrm{new}} = [2, 3]^T$.

- **Bài 5.3 (Tính toán cập nhật gradient descent cho ước lượng góc nghiêng khuôn mặt):** Xét mô hình hồi quy đơn biến $\hat{y} = w \cdot x$ ước lượng góc nghiêng đầu (radian) từ độ chênh sáng hai nửa khuôn mặt $x$, trên mẫu huấn luyện $x = 2.0,\; y = 1.0$ với hàm mất mát $J(w) = \frac{1}{2}(w \cdot x - y)^2$:
  1. Thiết lập biểu thức đạo hàm $\frac{dJ(w)}{dw}$.
  2. Khởi tạo $w^{(0)} = 0.0$ và tốc độ học $\eta = 0.1$. Tính trọng số $w^{(1)}$ sau bước lặp đầu tiên.
  3. Tính và so sánh giá trị hàm mất mát $J(w^{(0)})$ trước cập nhật và $J(w^{(1)})$ sau cập nhật để kiểm chứng tính hội tụ.

- **Bài 5.4 (Giải quyết suy biến đa cộng tuyến bằng ridge $L_2$ và chọn lọc đặc trưng bằng lasso $L_1$):**
  1. Cho tập dữ liệu gồm 2 mẫu có đặc trưng phụ thuộc tuyến tính hoàn hảo: $\mathbf{X} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}, \mathbf{y} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$. Tính $\det(\mathbf{X}^T\mathbf{X})$ và giải thích tại sao Normal Equation thuần túy thất bại. Sau đó thêm điều chuẩn Ridge với $\lambda = 2$, chứng minh $(\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})$ khả nghịch và tìm nghiệm duy nhất $\mathbf{w}^*_{\mathrm{Ridge}}$.
  2. Để ước lượng độ nhám bề mặt gỗ, một kỹ sư ghép 2 bin Histogram màu $(x_1, x_2)$ và 2 bin kết cấu LBP $(x_3, x_4)$. Sau khi huấn luyện Lasso Regression ($L_1$), nghiệm thu được là $\mathbf{w}^*_{\mathrm{Lasso}} = [0.0,\; 0.0,\; 1.45,\; -0.82]^T$. Hãy phân tích ý nghĩa thực tiễn của nghiệm này và cho biết nếu thay bằng Ridge Regression ($L_2$), hai trọng số đầu có về đúng $0.0$ hay không? Tại sao?

- **Bài 5.5 (Đánh giá bộ phát hiện người đi bộ trên dữ liệu mất cân bằng lớp):** Một mô hình HOG + SVM kiểm tra trên $1\,000$ khung hình đường phố thực tế (gồm $100$ ảnh thực sự *Có người* và $900$ ảnh *Không có người*) cho kết quả: nhận diện đúng $90$ ảnh có người ($TP = 90$, bỏ sót $FN = 10$); phân loại đúng $810$ ảnh nền trống ($TN = 810$, báo động giả $FP = 90$).
  1. Tính đầy đủ 4 chỉ số: **Accuracy, Precision, Recall và F1-Score**.
  2. Phân tích sai lầm nếu kỹ sư chỉ nhìn vào con số Accuracy để nghiệm thu hệ thống trên dữ liệu mất cân bằng.
  3. Đối với hệ thống **phanh tự động khẩn cấp (*AEB*)** trên ô tô, giữa lỗi $FN$ (bỏ sót người đi bộ) và lỗi $FP$ (báo nhầm bóng cây là người), lỗi nào gây hậu quả sinh mạng nghiêm trọng hơn và cần ưu tiên tối ưu hóa chỉ số nào (Precision hay Recall)?

- **Bài 5.6 (Chẩn đoán và khắc phục overfitting trên vector đặc trưng đa hợp):** Sinh viên A nối toàn bộ Histogram màu ($256$ chiều), LBP ($59$ chiều) và HOG ($3\,780$ chiều) thành vector $d = 4\,095$ chiều nhưng chỉ thu thập được $N = 300$ bức ảnh huấn luyện. Khi huấn luyện một cây quyết định không giới hạn độ sâu, sai số tập Train đạt $0\%$ nhưng sai số tập Validation lên tới $42\%$.
  1. Chẩn đoán hiện tượng mô hình gặp phải và chỉ ra 2 nguyên nhân trực tiếp từ thiết kế trên.
  2. Đề xuất 3 giải pháp kỹ thuật cụ thể thuộc 3 nhóm: (a) Giảm chiều dữ liệu; (b) Chọn lọc đặc trưng / Điều chuẩn; và (c) Mô hình học quần thể.

---

# CHƯƠNG 6: CÁC MÔ HÌNH PHÂN LOẠI KINH ĐIỂN VÀ NGHIÊN CỨU TÌNH HUỐNG CÔNG NGHIỆP

> [!IMPORTANT]
> **Mục tiêu học tập Chương 6:**
> - Thiết lập được siêu phẳng phân lớp xác suất của **hồi quy logistic (*logistic regression*)**, hàm mất mát **Binary Cross-Entropy (BCE)** và công thức cập nhật tham số bằng Gradient Descent.
> - Vận dụng đúng nguyên lý phân loại phi tham số **$K$ láng giềng gần nhất ($K$-NN)** và giải thích được cơ sở thống kê khi phối hợp khoảng cách **Chi-Square ($\chi^2$)** với Histogram/LBP và khoảng cách **Euclid ($L_2$)** với HOG/SIFT.
> - Nắm vững bài toán tối ưu lề cực đại của **máy vectơ hỗ trợ (*support vector machine – SVM*)**, vai trò quyết định của các *Support Vectors*, cơ chế lề mềm (*soft-margin $C$*), kỹ thuật hàm nhân (*kernel trick*) và kiến trúc phát hiện người đi bộ thời gian thực **HOG + Linear SVM**.
> - Tính toán được **Shannon Entropy**, **độ tăng thông tin (*information gain*)** và **độ vẩn đục Gini (*Gini impurity*)** trong thuật toán **cây quyết định (*decision tree*)** cũng như phân biệt hai họ mô hình quần thể **Bagging (Random Forest)** và **Boosting (XGBoost)**.
> - Phân tích trọn vẹn quy trình thiết kế từ thu nhận ảnh đến triển khai mã nhúng C/FPGA thông qua **Nghiên cứu tình huống công nghiệp AOI** phân loại linh kiện dán SMD trên bo mạch PCB.

---

## 6.1. Tổng quan bài toán phân loại ảnh và hồi quy logistic

Trong bài toán phân loại ảnh (*image classification*), từ vector đặc trưng đầu vào $\mathbf{x} \in \mathbb{R}^d$, mô hình cần ánh xạ mẫu ảnh về một nhãn lớp rời rạc $y \in \{0, 1\}$ (phân loại nhị phân — hoặc quy ước $y \in \{-1, +1\}$ trong SVM) hay $y \in \{0, 1, \dots, C-1\}$ (phân loại đa lớp). Hình 6.1 khái quát bốn họ thuật toán phân loại nền tảng cùng bản chất hình học của ranh giới quyết định tương ứng.

![Tổng quan bốn mô hình phân loại kinh điển trong thị giác máy tính](figures/classification_models_overview.png)

*Hình 6.1: Bốn họ mô hình phân loại kinh điển trong thị giác máy tính: hồi quy logistic, $K$ láng giềng gần nhất ($K$-NN), máy vectơ hỗ trợ (SVM) và cây quyết định (Decision Tree).*

### 6.1.1. Nguyên lý mô hình xác suất hồi quy logistic (logistic regression)

Mặc dù mang tên "Hồi quy", **Logistic Regression** là mô hình phân loại tuyến tính xác suất tiêu chuẩn. Mô hình tính tổ hợp tuyến tính $z = \mathbf{w}^T \mathbf{x} + b$, sau đó nén giá trị thực $z \in (-\infty, +\infty)$ vào miền xác suất $(0, 1)$ thông qua **Hàm kích hoạt Sigmoid (Logistic)** $\sigma(z)$:

$$\hat{y} = P(y = 1 \mid \mathbf{x}) = \sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \text{với } z = \mathbf{w}^T \mathbf{x} + b$$

- **Ranh giới quyết định tuyến tính (*linear decision boundary*):** Với ngưỡng phân lớp chuẩn $\tau = 0.5$, mô hình dự đoán lớp dương ($\hat{c} = 1$) khi và chỉ khi:

$$\sigma(z) \geq 0.5 \iff e^{-z} \leq 1 \iff z = \mathbf{w}^T \mathbf{x} + b \geq 0$$

  Phương trình $\mathbf{w}^T \mathbf{x} + b = 0$ xác định một siêu phẳng chia đôi không gian đặc trưng $\mathbb{R}^d$. Đối với bài toán đa lớp ($C \geq 3$), hàm Sigmoid được tổng quát hóa thành hàm **Softmax**: $P(y = k \mid \mathbf{x}) = \frac{e^{z_k}}{\sum_{c=1}^{C} e^{z_c}}$.

### 6.1.2. Hàm mất mát binary cross-entropy (BCE) và tối ưu hóa gradient descent

Áp dụng nguyên lý ước lượng hợp lý cực đại (MLE – Chương 1) cho phân bố Bernoulli $P(y \mid \mathbf{x}) = \hat{y}^y (1 - \hat{y})^{1-y}$ và đổi dấu hàm log-likelihood trung bình trên $N$ mẫu, ta thu được hàm chi phí **Binary Cross-Entropy (Log-Loss)**:

$$J(\mathbf{w}, b) = -\frac{1}{N} \sum_{i=1}^{N} \Big[ y^{(i)} \ln\big(\hat{y}^{(i)}\big) + \big(1 - y^{(i)}\big) \ln\big(1 - \hat{y}^{(i)}\big) \Big]$$

- **Đặc tính hình phạt logarit:** Nếu nhãn thực $y^{(i)} = 0$ nhưng mô hình dự đoán sai lệch với độ tự tin rất cao ($\hat{y}^{(i)} \to 1$), số hạng $-\ln(1 - \hat{y}^{(i)}) \to +\infty$ tạo ra giá trị phạt rất lớn buộc trọng số phải điều chỉnh mạnh mẽ.
- **Đạo hàm gọn cho Gradient Descent:** Nhờ tính chất đạo hàm đặc biệt của hàm Sigmoid $\sigma'(z) = \sigma(z)\big(1 - \sigma(z)\big)$, quy tắc đạo hàm hàm hợp triệt tiêu hoàn toàn mẫu số phi tuyến và cho biểu thức gradient tường minh và gọn nhẹ:

$$\frac{\partial J}{\partial w_j} = \frac{1}{N} \sum_{i=1}^{N} \big(\hat{y}^{(i)} - y^{(i)}\big) x_j^{(i)}, \qquad \frac{\partial J}{\partial b} = \frac{1}{N} \sum_{i=1}^{N} \big(\hat{y}^{(i)} - y^{(i)}\big)$$

#### Ví dụ minh họa 6.1: Huấn luyện 1 bước gradient descent 2 tham số $(w, b)$ trên hàm BCE

Xét bài toán phân loại ngưỡng tín hiệu quang học đơn biến ($x \in \mathbb{R}, y \in \{0, 1\}$) với $N = 2$ mẫu huấn luyện: Mẫu 1 ($x^{(1)} = 1.0, y^{(1)} = 0$) và Mẫu 2 ($x^{(2)} = 2.0, y^{(2)} = 1$). Khởi tạo $w^{(0)} = 0.5,\; b^{(0)} = -0.5$ với tốc độ học $\eta = 0.2$:

1. **Lan truyền tiến & Tính chi phí ban đầu:**
   - Mẫu 1: $z^{(1)} = 0.5(1.0) - 0.5 = 0.0 \implies \hat{y}^{(1)} = \sigma(0) = 0.5000 \implies L_1 = -\ln(1 - 0.5) \approx 0.6931$.
   - Mẫu 2: $z^{(2)} = 0.5(2.0) - 0.5 = 0.5 \implies \hat{y}^{(2)} = \sigma(0.5) \approx 0.6225 \implies L_2 = -\ln(0.6225) \approx 0.4740$.
   - Chi phí ban đầu: $J(w^{(0)}, b^{(0)}) = \frac{0.6931 + 0.4740}{2} \approx \mathbf{0.5836}$.
2. **Tính Vector gradient 2 chiều:** Sai số hai mẫu là $e_1 = 0.5000 - 0 = +0.5000$ và $e_2 = 0.6225 - 1 = -0.3775$:
   - $\frac{\partial J}{\partial w} = \frac{1}{2}\big[(0.5000)(1.0) + (-0.3775)(2.0)\big] = \frac{-0.2550}{2} = -0.1275$.
   - $\frac{\partial J}{\partial b} = \frac{1}{2}\big[0.5000 + (-0.3775)\big] = \frac{+0.1225}{2} = +0.06125$.
3. **Cập nhật tham số và Kiểm chứng hội tụ:**
   - $w^{(1)} = 0.5 - 0.2(-0.1275) = \mathbf{0.5255}$; $\quad b^{(1)} = -0.5 - 0.2(+0.06125) = \mathbf{-0.51225}$.
   - Tính lại với $(w^{(1)}, b^{(1)})$: $\hat{y}^{(1)} = \sigma(0.01325) \approx 0.5033$ ($L_1 \approx 0.6998$) và $\hat{y}^{(2)} = \sigma(0.53875) \approx 0.6315$ ($L_2 \approx 0.4597$) $\implies J(w^{(1)}, b^{(1)}) = \frac{0.6998 + 0.4597}{2} \approx \mathbf{0.5798} < 0.5836$ (chi phí giảm đúng hướng tối ưu).

---

## 6.2. Phân loại $K$ láng giềng gần nhất ($K$-Nearest neighbors – $K$-NN)

**$K$-NN** là thuật toán học dựa trên mẫu tiêu biểu (*instance-based / lazy learning*): mô hình không ước lượng vector trọng số trong pha huấn luyện mà lưu trữ toàn bộ cơ sở dữ liệu mẫu $\{\mathbf{x}_i, y_i\}_{i=1}^{N}$. Khi nhận mẫu ảnh truy vấn $\mathbf{x}_{\mathrm{test}}$, hệ thống đo khoảng cách từ $\mathbf{x}_{\mathrm{test}}$ đến mọi mẫu đã lưu, trích ra $K$ láng giềng có khoảng cách nhỏ nhất ($K$ thường chọn số lẻ như $1, 3, 5$ để tránh trùng số lượng mẫu giữa các lớp) và gán nhãn theo **quyết định theo đa số (*majority voting*)**.

### Tương thích toán học giữa loại đặc trưng ảnh và độ đo khoảng cách

Hiệu năng của $K$-NN phụ thuộc quyết định vào việc chọn độ đo khoảng cách khớp với bản chất hình học – thống kê của vector đặc trưng:

1. **Khoảng cách Euclid ($L_2$-norm) — Dùng cho vector hình học liên tục (HOG, SIFT, Eigenfaces PCA):**

$$d_{L_2}(\mathbf{u}, \mathbf{v}) = \sqrt{\sum_{j=1}^{d} (u_j - v_j)^2}$$

2. **Khoảng cách Chi-Square ($\chi^2$ Distance) — Chuyên dụng cho biểu đồ tần suất (Histogram màu, LBP, BoVW):**

$$d_{\chi^2}(\mathbf{u}, \mathbf{v}) = \frac{1}{2} \sum_{j=1}^{d} \frac{(u_j - v_j)^2}{u_j + v_j + \epsilon}$$

   *Lý giải thống kê sâu sắc:* Trong một biểu đồ tần suất như LBP hay Histogram màu, các bin nền phổ biến có thể chứa giá trị rất lớn (ví dụ $u_1 = 500$), trong khi các bin mã hóa vết xước mảnh hoặc chi tiết đặc trưng chỉ có giá trị nhỏ ($u_3 = 5$). Nếu dùng khoảng cách Euclid $L_2$, một dao động nhiễu sáng nhỏ $5\%$ ở bin nền ($\Delta u_1 = 25 \implies \Delta^2 = 625$) sẽ lấn át hoàn toàn sự khác biệt gấp đôi ở bin chi tiết ($\Delta u_3 = 5 \implies \Delta^2 = 25$)! Phép chia cho mẫu số $(u_j + v_j)$ trong khoảng cách $\chi^2$ đóng vai trò **chuẩn hóa theo phương sai Poisson cục bộ của từng bin**, giúp cân bằng tầm quan trọng giữa các ngăn tần suất nhỏ và ngăn tần suất lớn.

#### Ví dụ minh họa 6.2: So sánh khoảng cách $L_2$ và $\chi^2$ trong phân loại chất liệu bề mặt với 1-NN

Cho 2 mẫu huấn luyện mô tả bề mặt qua vector tần suất LBP rút gọn 3-bin: Mẫu 1 – gỗ nhẵn (Nhãn 0): $\mathbf{x}_1 = [10, 4, 2]^T$; Mẫu 2 – vải dệt (Nhãn 1): $\mathbf{x}_2 = [2, 5, 9]^T$. Cần phân loại ảnh kiểm tra $\mathbf{x}_{\mathrm{test}} = [8, 4, 4]^T$:

- **Theo khoảng cách Euclid $L_2$:**
  - $d_{L_2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_1) = \sqrt{(8-10)^2 + (4-4)^2 + (4-2)^2} = \sqrt{4 + 0 + 4} = \sqrt{8} \approx \mathbf{2.828}$.
  - $d_{L_2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_2) = \sqrt{(8-2)^2 + (4-5)^2 + (4-9)^2} = \sqrt{36 + 1 + 25} = \sqrt{62} \approx 7.874$.
- **Theo khoảng cách Chi-Square $\chi^2$:**
  - $d_{\chi^2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_1) = \frac{1}{2}\left[\frac{(-2)^2}{18} + \frac{0^2}{8} + \frac{2^2}{6}\right] = \frac{1}{2}\left[\frac{2}{9} + \frac{6}{9}\right] = \frac{4}{9} \approx \mathbf{0.444}$.
  - $d_{\chi^2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_2) = \frac{1}{2}\left[\frac{6^2}{10} + \frac{(-1)^2}{9} + \frac{(-5)^2}{13}\right] \approx \frac{1}{2}(3.600 + 0.111 + 1.923) \approx 2.817$.

Cả hai độ đo đều khẳng định $\mathbf{x}_{\mathrm{test}}$ gần Mẫu 1 hơn vượt trội $\implies$ phân loại là **bề mặt gỗ nhẵn (Nhãn 0)**.

---

## 6.3. Máy vectơ hỗ trợ (support vector machine – SVM)

Xây dựng trên nền tảng *lý thuyết học thống kê* của Vapnik, **Support Vector Machine (SVM)** là bộ phân loại chủ lực của thị giác máy tính kinh điển. Với quy ước nhãn đại số nhị phân $y_i \in \{-1, +1\}$, thay vì chấp nhận một siêu phẳng phân tách bất kỳ như Perceptron hay Logistic Regression, SVM tìm kiếm **siêu phẳng phân tách tối ưu (*optimal separating hyperplane*)** có **hành lang lề an toàn (*margin*)** giữa hai lớp đạt độ rộng cực đại (Hình 6.2).

![Cấu trúc hình học siêu phẳng lề cực đại và các Support Vectors của SVM](figures/svm_max_margin.png)

*Hình 6.2: Nguyên lý tối ưu lề cực đại của SVM — siêu phẳng tối ưu $\mathbf{w}^T\mathbf{x} + b = 0$ nằm chính giữa hai mặt phẳng lề biên đi qua các Support Vectors với độ rộng hành lang $\gamma = 2/\|\mathbf{w}\|_2$.*

### 6.3.1. Ba trụ cột toán học của SVM

1. **Tối ưu lề cực đại (*hard-margin SVM*):**
   Định chuẩn vector pháp tuyến $\mathbf{w}$ và hệ số chệch $b$ sao cho hai mặt phẳng lề biên đi sát điểm gần nhất của mỗi lớp có phương trình $\mathbf{w}^T\mathbf{x} + b = +1$ (lớp $+1$) và $\mathbf{w}^T\mathbf{x} + b = -1$ (lớp $-1$). Khoảng cách hình học vuông góc giữa hai mặt lề này là **độ rộng lề $\gamma$**:

$$\gamma = \frac{2}{\|\mathbf{w}\|_2}$$

   Cực đại hóa $\gamma$ tương đương với cực tiểu hóa $\frac{1}{2}\|\mathbf{w}\|_2^2$ dưới hệ ràng buộc phân lớp đúng toàn bộ mẫu:

$$\min_{\mathbf{w}, b} \frac{1}{2} \|\mathbf{w}\|_2^2 \qquad \text{thỏa mãn} \qquad y_i \left(\mathbf{w}^T \mathbf{x}_i + b\right) \geq 1, \quad \forall i = 1, \dots, N$$

   **Vectơ hỗ trợ (*support vectors*):** Các mẫu biên đạt dấu đẳng thức $y_i(\mathbf{w}^T\mathbf{x}_i + b) = 1$ gọi là các *Support Vectors*. Chỉ một số rất ít các Support Vectors này định đoạt hoàn toàn phương trình siêu phẳng; toàn bộ các điểm dữ liệu nằm sâu phía ngoài lề dù bị dịch chuyển hay xóa bỏ cũng không làm thay đổi mô hình!

2. **Cơ chế lề mềm (*soft-margin SVM*) cho dữ liệu ảnh thực tế có nhiễu:**
   Khi hai lớp đặc trưng bị chồng lấn nhẹ do nhiễu chiếu sáng hoặc che khuất, SVM bổ sung biến bù sai số $\xi_i \geq 0$ (*slack variables*) và hệ số phạt điều chuẩn $C > 0$:

$$\min_{\mathbf{w}, b, \boldsymbol{\xi}} \frac{1}{2} \|\mathbf{w}\|_2^2 + C \sum_{i=1}^{N} \xi_i \qquad \text{thỏa mãn} \qquad y_i \left(\mathbf{w}^T \mathbf{x}_i + b\right) \geq 1 - \xi_i, \quad \xi_i \geq 0$$

   - **$C$ rất lớn:** Phạt cực nặng mọi vi phạm lề, ép hành lang lề co hẹp để cố phân loại đúng từng điểm nhiễu (dễ dẫn tới **Overfitting**).
   - **$C$ nhỏ vừa phải:** Chấp nhận bỏ qua một vài mẫu ngoại lai để ưu tiên mở rộng hành lang lề $\gamma$, nâng cao năng lực tổng quát hóa.

3. **Kỹ thuật hàm nhân (*kernel trick*) cho ranh giới phi tuyến:**
   Khi dữ liệu không khả phân tuyến tính trong không gian gốc $\mathbb{R}^d$, SVM ánh xạ ngầm dữ liệu lên không gian Hilbert chiều cao $\Phi(\mathbf{x})$ thông qua tích vô hướng hàm nhân $K(\mathbf{u}, \mathbf{v}) = \langle \Phi(\mathbf{u}), \Phi(\mathbf{v}) \rangle$ mà không cần tính tọa độ $\Phi(\mathbf{x})$ tường minh. Hàm nhân thông dụng nhất trong phân loại ảnh (như mô hình *túi từ thị giác BoVW*) là **RBF (Gaussian) Kernel**:

$$K_{\mathrm{RBF}}(\mathbf{u}, \mathbf{v}) = \exp\left( -\gamma_{\mathrm{rbf}} \|\mathbf{u} - \mathbf{v}\|_2^2 \right), \qquad (\gamma_{\mathrm{rbf}} > 0)$$

> [!TIP]
> **Tại sao cặp đôi `HOG + Linear SVM` trở thành chuẩn mực thời gian thực?**
> Trong khi RBF Kernel SVM phải lưu giữ hàng trăm Support Vectors và tính hàm mũ khoảng cách tới từng Support Vector ở pha dự đoán $f(\mathbf{x}) = \sum_{i \in SV} \alpha_i y_i K(\mathbf{x}_i, \mathbf{x}) + b$, thì **Linear SVM** gom toàn bộ tổ hợp tuyến tính của các Support Vectors thành **một vector mẫu duy nhất** $\mathbf{w} = \sum_{i \in SV} \alpha_i y_i \mathbf{x}_i \in \mathbb{R}^{3780}$. Nhờ đó, mỗi cửa sổ trượt chỉ tốn đúng **một phép tích vô hướng** $\operatorname{sgn}(\mathbf{w}^T\mathbf{x} + b)$ (tương đương một mặt nạ lọc tích chập tuyến tính!), cho phép phát hiện người đi bộ ở tốc độ khung hình video thời gian thực.

---

## 6.4. Cây quyết định (decision tree) và mô hình học quần thể (ensemble learning)

### 6.4.1. Cấu trúc phân nhánh trực giao và tiêu chí độ thuần khiết (entropy vs. Gini)

**Cây quyết định (*decision tree*)** phân hoạch đệ quy không gian đặc trưng thành các khối siêu hộp có mặt song song với các trục tọa độ thông qua chuỗi phép kiểm tra ngưỡng nhị phân dạng `if (x_j <= theta)` từ **nút gốc (*root node*)**, qua các **nút quyết định nội tại (*internal nodes*)** đến các **nút lá (*leaf nodes*)** mang nhãn dự đoán cuối cùng.

![Đường cong Shannon Entropy nhị phân đo mức độ bất định thông tin tại nút](figures/shannon_entropy_curve.png)

*Hình 6.3: Đồ thị hàm Shannon Entropy nhị phân $H(p) = -p\log_2 p - (1-p)\log_2(1-p)$ — đạt cực tiểu $0\text{ bit}$ tại hai trạng thái thuần khiết tuyệt đối ($p=0$ hoặc $p=1$) và đạt cực đại hỗn loạn $1.0\text{ bit}$ khi hai lớp trộn lẫn cân bằng $50\%\text{–}50\%$ ($p=0.5$).*

Tại một nút $t$ chứa $N_t$ mẫu với tỷ lệ phân bố các lớp là $p_1, p_2, \dots, p_C$ ($\sum_{c=1}^{C} p_c = 1$), thuật toán khảo sát mọi chiều đặc trưng $x_j$ và ngưỡng cắt $\theta$ để cực đại hóa mức giảm độ hỗn loạn theo một trong hai thước đo (Bảng 6.1):

1. **Shannon Entropy và độ tăng thông tin (*information gain – $\Delta H$*):**

$$H(t) = -\sum_{c=1}^{C} p_c \log_2(p_c) \quad (\text{quy ước } 0\log_2 0 = 0), \qquad \Delta H = H(t_{\mathrm{cha}}) - \sum_{k \in \{\text{trái, phải}\}} \frac{N_k}{N_{\mathrm{cha}}} H(t_k)$$

2. **Độ vẩn đục Gini (*Gini impurity – $I_G$*) và Gini sau phân tách (*weighted Gini split*):**

$$I_G(t) = 1 - \sum_{c=1}^{C} p_c^2, \qquad I_G(\text{split}) = \frac{N_{\text{trái}}}{N_{\mathrm{cha}}} I_G(t_{\text{trái}}) + \frac{N_{\text{phải}}}{N_{\mathrm{cha}}} I_G(t_{\text{phải}})$$

**Bảng 6.1:** Đối chiếu hai tiêu chí phân nhánh Entropy và Gini Impurity trong cây quyết định

| Tiêu chí so sánh | Shannon Entropy $H(t)$ | Độ vẩn đục Gini $I_G(t)$ |
| :--- | :--- | :--- |
| **Biểu thức toán học** | $-\sum_{c=1}^{C} p_c \log_2(p_c)$ (đơn vị: bit) | $1 - \sum_{c=1}^{C} p_c^2$ |
| **Miền giá trị (Nhị phân $C=2$)** | $[0.0,\; 1.0]$ (thuần khiết $= 0$, cực đại tại $p=0.5$ bằng $1.0$) | $[0.0,\; 0.5]$ (thuần khiết $= 0$, cực đại tại $p=0.5$ bằng $0.5$) |
| **Chi phí tính toán phần cứng** | Nặng hơn do phải tính hàm siêu việt $\log_2$. | Rất nhẹ, chỉ gồm phép nhân bình phương và trừ số học. |
| **Thuật toán tiêu biểu** | ID3, C4.5 (chọn phép tách có $\Delta H$ **lớn nhất**). | Mặc định trong **CART / Scikit-learn** (chọn $I_G(\text{split})$ **nhỏ nhất**). |

### 6.4.2. Các mô hình học quần thể (ensemble learning: Bagging vs. boosting)

Một cây quyết định đơn lẻ phát triển quá sâu rất dễ bị **Overfitting** (phương sai cao). Kỹ thuật **học quần thể (*ensemble learning*)** kết hợp hàng trăm cây quyết định cơ sở (*weak/base learners*) theo hai chiến lược đối lập nhưng bổ trợ nhau:

**Bảng 6.2:** So sánh hai chiến lược học quần thể Bagging và Boosting trong xử lý ảnh

| Phương pháp Quần thể | Thuật toán đại diện | Cơ chế phối hợp các mô hình con | Mục tiêu thống kê chính |
| :--- | :--- | :--- | :--- |
| **Bagging** (*bootstrap aggregating*) | **Random Forest** (rừng ngẫu nhiên) | Huấn luyện **song song độc lập** hàng trăm cây sâu trên các tập mẫu lấy có hoàn lại (*bootstrap*) kết hợp chọn ngẫu nhiên tập con đặc trưng tại mỗi nút; quyết định bằng quyết định theo đa số. | **Giảm phương sai (*reduce variance*)**: chống quá khớp mạnh mẽ trước nhiễu ảnh và biến động góc chụp (ứng dụng nổi tiếng trong nhận diện khớp xương Microsoft Kinect). |
| **Boosting** (*tăng cường tuần tự*) | **AdaBoost, Gradient Boosting, XGBoost, LightGBM** | Huấn luyện các cây nông **tuần tự nối tiếp**; mỗi cây sinh ra sau tập trung đánh trọng số cao hoặc khớp phần dư gradient của các mẫu ảnh khó mà các cây trước phân loại sai. | **Giảm độ chệch (*reduce bias*)**: đạt độ chính xác phân lớp đỉnh cao trên dữ liệu đặc trưng dạng bảng phức tạp (ứng dụng trong bộ dò khuôn mặt kinh điển *Viola–Jones Haar-AdaBoost*). |

---

## 6.5. Nghiên cứu tình huống công nghiệp (case study AOI): Phân loại linh kiện dán SMD trên bo mạch PCB

Để thấy rõ sự khác biệt về tư duy toán học và đặc tính triển khai phần cứng nhúng, mục này đối chiếu trực diện quy trình áp dụng **SVM** và **cây quyết định** trên cùng bài toán công nghiệp: **Hệ thống kiểm tra quang học tự động (AOI)** phân loại linh kiện dán bề mặt **điện trở SMD (*resistor*)** và **tụ điện gốm SMD (*capacitor*)** trên dây chuyền lắp ráp bo mạch điện tử PCB.

### Phương án a: Triển khai bằng máy vectơ hỗ trợ (linear SVM)

1. **Bước 1 & 2 – Gán nhãn chuẩn SVM và Trích xuất đặc trưng ROI:**
   Quy ước lớp âm $y = -1$ là **điện trở SMD** (thân gốm phủ men sáng) và lớp dương $y = +1$ là **tụ điện gốm SMD** (thân gốm màu nâu sẫm). Từ vùng ảnh cắt linh kiện (ROI), hệ thống trích xuất 2 đặc trưng: $x_1$ (*tỷ lệ khung hình dài/rộng – aspect ratio*) và $x_2$ (*Chỉ số màu nâu sẫm chuẩn hóa – Brown-ness Index* $\in [1, 10]$). Tập mẫu chuẩn hóa ($N = 4$):
   - $M_1$: $\mathbf{x}_1 = [2.0, 2.0]^T$ ($y_1 = -1$, điện trở); $\quad M_2$: $\mathbf{x}_2 = [3.0, 1.0]^T$ ($y_2 = -1$, điện trở).
   - $M_3$: $\mathbf{x}_3 = [2.0, 6.0]^T$ ($y_3 = +1$, tụ điện); $\quad M_4$: $\mathbf{x}_4 = [4.0, 8.0]^T$ ($y_4 = +1$, tụ điện).

2. **Bước 3 & 4 – Xác định siêu phẳng lề cực đại và biểu diễn hình học:**
   Quan sát phân bố không gian (Hình 6.4), cặp điểm nằm sát ranh giới hai lớp nhất là hai **Support Vectors** $M_1 = [2, 2]^T$ ($y = -1$) và $M_3 = [2, 6]^T$ ($y = +1$). Vector nối hai Support Vectors là $\mathbf{x}_3 - \mathbf{x}_1 = [0, 4]^T$ thẳng đứng dọc trục $x_2 \implies w_1 = 0$. Thay vào điều kiện biên lề $y_i(\mathbf{w}^T\mathbf{x}_i + b) = 1$:

$$\begin{cases} 0(2) + 6w_2 + b = +1 \\ 0(2) + 2w_2 + b = -1 \end{cases} \implies 4w_2 = 2 \implies w_2 = 0.5, \quad b = 1 - 6(0.5) = -2.0$$

   - **Siêu phẳng quyết định tối ưu:** $0 \cdot x_1 + 0.5 x_2 - 2 = 0 \iff \mathbf{x_2 = 4.0}$.
   - **Độ rộng lề an toàn:** $\|\mathbf{w}\|_2 = \sqrt{0^2 + 0.5^2} = 0.5 \implies \gamma = \frac{2}{0.5} = \mathbf{4.0}$ đơn vị.

3. **Bước 5 – Thực thi suy luận thời gian thực:**
   Khi camera quét một linh kiện mới có $\mathbf{x}_{\mathrm{mới}} = [3.5, 5.2]^T$:

$$f(\mathbf{x}_{\mathrm{mới}}) = \mathbf{w}^T\mathbf{x}_{\mathrm{mới}} + b = 0(3.5) + 0.5(5.2) - 2.0 = +0.6 > 0 \implies \hat{y} = \operatorname{sgn}(+0.6) = +1 \text{ (Tụ điện SMD)}$$

![Mô hình hình học SVM phân loại linh kiện SMD trên dây chuyền AOI](figures/fig_ch6_svm_aoi_exact.png)

*Hình 6.4: Không gian đặc trưng 2D của bài toán AOI phân loại linh kiện SMD bằng SVM — hai Support Vectors $M_1(2,2)$ và $M_3(2,6)$ xác lập siêu phẳng tối ưu $x_2 = 4$ với hành lang lề cực đại $\gamma = 4$.*

### Phương án b: Triển khai bằng cây quyết định (decision tree) trên VI điều khiển / FPGA

Xét tập mẫu $N = 6$ linh kiện trích xuất $X_1$ (*tỷ lệ khung hình*) và $X_2$ (*Độ sáng mức xám trung bình* $\in [0, 255]$) với nhãn danh nghĩa $y = 1$ (tụ điện – 3 mẫu) và $y = 0$ (điện trở – 3 mẫu):
- Mẫu 1: $(1.2, 70) \to 1$; $\;$ Mẫu 2: $(1.4, 85) \to 1$; $\;$ Mẫu 3: $(1.5, 190) \to 0$;
- Mẫu 4: $(2.1, 160) \to 0$; $\;$ Mẫu 5: $(2.4, 90) \to 1$; $\;$ Mẫu 6: $(2.6, 210) \to 0$.

1. **Huấn luyện chọn điểm phân nhánh tối ưu tại nút gốc:**
   Entropy ban đầu tại nút gốc cân bằng (3 Tụ, 3 Trở): $H(\text{gốc}) = -(0.5\log_2 0.5 + 0.5\log_2 0.5) = \mathbf{1.0\text{ bit}}$.
   - *Thử nghiệm tách theo $X_1 \leq 1.8$:* nhánh trái gồm Mẫu $\{1, 2, 3\}$ (2 Tụ, 1 Trở $\implies H \approx 0.9183\text{ bit}$); nhánh phải gồm Mẫu $\{4, 5, 6\}$ (1 Tụ, 2 Trở $\implies H \approx 0.9183\text{ bit}$) $\implies$ độ tăng thông tin rất thấp: $\Delta H(X_1) = 1.0 - 0.9183 = \mathbf{0.0817\text{ bit}}$.
   - *Thử nghiệm tách theo $X_2 \leq 125$:* nhánh trái gồm Mẫu $\{1, 2, 5\}$ (**cả 3 đều là tụ điện** $\implies H(\text{trái}) = 0\text{ bit}$); nhánh phải gồm Mẫu $\{3, 4, 6\}$ (**cả 3 đều là điện trở** $\implies H(\text{phải}) = 0\text{ bit}$) $\implies$ độ tăng thông tin đạt cực đại tuyệt đối: $\Delta H(X_2) = 1.0 - 0 = \mathbf{1.0\text{ bit}}$!

![Cấu trúc cây quyết định đã huấn luyện cho hệ thống phân loại linh kiện SMD](figures/decision_tree_aoi_smd.png)

*Hình 6.5: Sơ đồ cây quyết định tối ưu thu được sau bước huấn luyện phân nhánh theo ngưỡng độ sáng mức xám $X_2 \leq 125$, đạt độ thuần khiết tuyệt đối $100\%$ ($H = 0\text{ bit}$) ở cả hai nút lá.*

2. **Triển khai mã nhúng thời gian thực trên vi điều khiển / DSP / FPGA:**
   Đối với mẫu linh kiện mới $\mathbf{x}_{\mathrm{mới}} = [X_1 = 2.2,\; X_2 = 82]$, toàn bộ bộ phân loại trên chip nhúng rút gọn thành đúng **một chỉ thị so sánh thanh ghi (`CMP`)** không cần bộ nhân dấu phẩy động hay hàm mũ Sigmoid:

```c
// Thực thi suy luận thời gian thực trên vi điều khiển C/C++ hoặc khối logic FPGA
int classify_smd_component(float x1_aspect_ratio, float x2_mean_gray) {
    if (x2_mean_gray <= 125.0f) {
        return 1; // Tụ điện gốm SMD (Capacitor)
    } else {
        return 0; // Điện trở dán SMD (Resistor)
    }
}
```

**Bảng 6.3:** Tổng kết đối chiếu quy trình SVM và cây quyết định trên hệ thống thị giác công nghiệp

| Khía cạnh kỹ thuật | Cây quyết định (*decision tree*) | Máy vectơ hỗ trợ (*linear SVM*) |
| :--- | :--- | :--- |
| **Quy chuẩn nhãn đích** | Nhãn danh nghĩa đa lớp $\{0, 1, \dots, C-1\}$. | Nhãn dấu đại số đối xứng $\{-1, +1\}$. |
| **Hàm mục tiêu tối ưu** | Cực đại hóa độ tăng thông tin $\Delta H$ (giảm Entropy/Gini). | Cực đại hóa Độ rộng hành lang lề $\gamma = 2/\|\mathbf{w}\|_2$. |
| **Các mẫu định đoạt ranh giới** | Toàn bộ tập mẫu tham gia thống kê xác suất $p_c$. | Chỉ các **Support Vectors** nằm sát biên giới hai lớp. |
| **Hình học ranh giới phân lớp** | Mặt gấp khúc vuông góc từng trục tọa độ đặc trưng. | Siêu phẳng tuyến tính xiên góc bất kỳ $\mathbf{w}^T\mathbf{x} + b = 0$. |
| **Cơ chế suy luận phần cứng** | Chuỗi lệnh rẽ nhánh so sánh `if-else` (tối ưu tuyệt đối cho FPGA/ASIC). | Tích vô hướng nhân – cộng dồn `MAC` (tối ưu cho DSP/SIMD). |

---

## 6.6. Câu hỏi ôn tập, bài tập và dự án tổng hợp Chương 6

*(Đáp án và hướng dẫn giải chi tiết toàn bộ các bài tập dưới đây được trình bày tại **Phụ lục A – Mục A.6**).*

### Phần A: Bài tập chuẩn theo từng mô hình phân loại

- **Bài 6.1 (Phân loại cảnh quan flycam bằng histogram màu + 1-NN chi-square):** Hệ thống phân loại ảnh không ảnh trích xuất vector histogram 2 kênh `[Đỏ, Xanh]` từ hai mẫu chuẩn: Mẫu A – sa mạc (Nhãn 0): $\mathbf{h}_A = [18, 2]^T$ và Mẫu B – rừng cây (Nhãn 1): $\mathbf{h}_B = [3, 17]^T$. Một ảnh mới từ flycam có vector $\mathbf{h}_{\mathrm{query}} = [12, 8]^T$. Hãy tính khoảng cách Chi-Square $d_{\chi^2}(\mathbf{h}_{\mathrm{query}}, \mathbf{h}_A)$, $d_{\chi^2}(\mathbf{h}_{\mathrm{query}}, \mathbf{h}_B)$ và gán nhãn bằng thuật toán 1-NN.
- **Bài 6.2 (Phát hiện người đi bộ và đánh giá BCE với logistic regression):**
  1. Mô hình Logistic Regression huấn luyện trên 2 đặc trưng HOG (mật độ biên dọc $x_1$ và mật độ biên cong $x_2$) có trọng số $\mathbf{w} = [1.5, 2.0]^T$ và hệ số chệch $b = -3.5$. Với vùng ảnh ứng viên $\mathbf{x} = [1.0, 1.5]^T$, hãy tính $z = \mathbf{w}^T\mathbf{x} + b$, xác suất $\hat{y} = \sigma(z)$ và kết luận phân lớp ở ngưỡng $\tau = 0.5$.
  2. Trên một bài toán phân loại nhị phân khác gồm $N = 2$ mẫu: Mẫu 1 ($x^{(1)} = 0.0, y^{(1)} = 0$) và Mẫu 2 ($x^{(2)} = 1.0, y^{(2)} = 1$), khởi tạo $w^{(0)} = 0.0, b^{(0)} = 0.0$ và tốc độ học $\eta = 0.5$. Hãy thực hiện đầy đủ 1 vòng lặp: (a) tính $\hat{y}^{(1)}, \hat{y}^{(2)}$ và hàm chi phí BCE ban đầu $J(w^{(0)}, b^{(0)})$; (b) tính vector gradient $\nabla J = [\partial J/\partial w, \partial J/\partial b]^T$; (c) cập nhật $(w^{(1)}, b^{(1)})$; và (d) tính lại $J(w^{(1)}, b^{(1)})$ để chứng minh hàm chi phí giảm.
- **Bài 6.3 (Thiết lập siêu phẳng SVM 2D và kiểm tra vị trí hình học):** Cho 3 mẫu đặc trưng hình dáng 2D: Lớp $-1$ (Nền cảnh) có $\mathbf{x}_1 = [1, 1]^T$; Lớp $+1$ (xe hơi) có $\mathbf{x}_2 = [3, 3]^T$ và $\mathbf{x}_3 = [5, 1]^T$.
  1. Biết cặp Support Vectors đối diện xác định lề là $\mathbf{x}_1 = [1, 1]^T$ và $\mathbf{x}_2 = [3, 3]^T$, hãy tìm phương trình siêu phẳng tối ưu $w_1 x_1 + w_2 x_2 + b = 0$ và tính độ rộng lề $\gamma$.
  2. Kiểm tra giá trị hàm quyết định tại điểm $\mathbf{x}_3 = [5, 1]^T$. Điểm $\mathbf{x}_3$ nằm ở đâu so với siêu phẳng và mặt lề dương, và nó có đồng thời là một Support Vector hay không?
- **Bài 6.4 (Phân nhánh cây quyết định theo entropy và information gain):** Một nút dữ liệu gồm $8$ mẫu vùng ảnh ($4$ mẫu *xe hơi*, $4$ mẫu *người đi bộ*). Khảo sát đặc trưng $x_1$ (*tỷ lệ chiều cao / chiều rộng hộp bao*) tại ngưỡng $x_1 > 1.5$ chia tập mẫu thành: nhánh trái ($x_1 > 1.5$: $4$ Người, $0$ xe hơi) và nhánh phải ($x_1 \leq 1.5$: $0$ Người, $4$ xe hơi). Hãy tính Entropy nút cha, Entropy hai nhánh con và độ tăng thông tin $\Delta H$.

### Phần B: Bài tập tổng hợp liên chương (kết hợp trích xuất đặc trưng Chương 4 + phân loại Chương 6)

- **Bài 6.5 (Tổng hợp LBP + K-NN kiểm định lỗi xước bề mặt):** Camera thu nhận vùng tâm $3 \times 3$ của mẫu vật liệu $\mathbf{I}_{\mathrm{test}} = \begin{bmatrix} 52 & 65 & 40 \\ 48 & 50 & 72 \\ 80 & 45 & 50 \end{bmatrix}$. Cơ sở dữ liệu gồm 3 mẫu biểu đồ LBP 3-bin: $\mathbf{x}_1 = [12, 4, 2]^T$ (gỗ chuẩn – Nhãn 0), $\mathbf{x}_2 = [10, 6, 2]^T$ (gỗ chuẩn – Nhãn 0) và $\mathbf{x}_3 = [2, 5, 11]^T$ (Lỗi xước – Nhãn 1).
  1. Tính chuỗi mã LBP 8-bit tại tâm ($50$) theo chiều kim đồng hồ từ góc trên-trái (quy ước MSB-first), đổi sang số thập phân và kiểm tra tính Uniform ($U \leq 2$).
  2. Giả sử toàn ảnh chứa vùng $\mathbf{I}_{\mathrm{test}}$ sinh ra vector 3-bin $\mathbf{x}_{\mathrm{test}} = [9, 6, 3]^T$. Tính cả khoảng cách Euclid $L_2$ và khoảng cách Chi-Square $\chi^2$ từ $\mathbf{x}_{\mathrm{test}}$ tới $\mathbf{x}_1, \mathbf{x}_2, \mathbf{x}_3$, sau đó phân loại bằng **1-NN** và **3-NN**.

- **Bài 6.6 (Tổng hợp gradient HOG + SVM + logistic regression):** Quét cửa sổ phát hiện người đi bộ trên vi xử lý nhúng, tại vùng cục bộ $3 \times 3$: $\mathbf{P} = \begin{bmatrix} 10 & 80 & 20 \\ 15 & 85 & 25 \\ 10 & 90 & 20 \end{bmatrix}$:
  1. Dùng mặt nạ đạo hàm trung tâm $D_x = [-1, 0, 1]$ và $D_y = [-1, 0, 1]^T$ tính $(G_x, G_y)$, biên độ $M$ và góc $\theta$ tại điểm tâm ($85$).
  2. Toàn bộ cửa sổ sau chuẩn hóa $L_2$ tạo vector 2 chiều $\mathbf{x}_{\mathrm{test}} = [0.8, 0.6]^T$. Trong không gian $\mathbb{R}^2$, biết hai Support Vectors của hai lớp là $\mathbf{x}_{sv}^{-} = [0.2, 0.2]^T$ ($y = -1$) và $\mathbf{x}_{sv}^{+} = [0.6, 0.6]^T$ ($y = +1$). Tìm $(\mathbf{w}, b)$ và độ rộng lề $\gamma$ của siêu phẳng SVM tối ưu.
  3. Phân loại $\mathbf{x}_{\mathrm{test}} = [0.8, 0.6]^T$ bằng SVM (xét xem mẫu nằm trong hay ngoài hành lang lề). Nếu dùng cùng cặp $(\mathbf{w}, b)$ đó cho Logistic Regression và biết nhãn thực $y_{\mathrm{true}} = 1$, hãy tính xác suất $\hat{y} = \sigma(\mathbf{w}^T\mathbf{x}_{\mathrm{test}} + b)$ và giá trị tổn thất BCE.

- **Bài 6.7 (Tổng hợp thiết kế cây quyết định trên FPGA phân loại 8 linh kiện):** Cho bảng dữ liệu 8 mẫu ảnh linh kiện với hai đặc trưng $f_1$ (*Aspect Ratio* – liên tục) và $f_2$ (*LBP Uniformity* – rời rạc `Cao / Thấp`):

| Mẫu | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$f_1$ (Aspect Ratio)** | $1.2$ | $1.4$ | $1.5$ | $1.8$ | $2.1$ | $2.3$ | $2.5$ | $1.3$ |
| **$f_2$ (LBP Uniformity)** | Cao | Cao | Thấp | Cao | Thấp | Thấp | Cao | Thấp |
| **Nhãn thực tế $y$** | $1$ (Đạt) | $1$ (Đạt) | $1$ (Đạt) | $1$ (Đạt) | $0$ (Lỗi) | $0$ (Lỗi) | $0$ (Lỗi) | $0$ (Lỗi) |

  1. Tính Shannon Entropy $H(t_{\text{gốc}})$ và độ vẩn đục Gini $I_G(t_{\text{gốc}})$ tại nút gốc.
  2. Tính độ tăng thông tin $\Delta H$ và chỉ số Weighted Gini Split cho hai phương án ứng viên tại nút gốc: **Phương án A** ($f_1 \leq 1.9$) và **Phương án B** ($f_2 == \text{Cao}$).
  3. Xác định nút gốc được chọn, phát triển tiếp tầng thứ 2 để viết mã giả `if-else` hoàn chỉnh và giải thích ưu thế phần cứng của cây này so với hàm Sigmoid trên mạch FPGA/ASIC.

### Phần C: Dự án thực hành lập trình tổng hợp (Python / OpenCV / Scikit-learn)

- **Dự án 6.1 (Khảo sát ma trận tương thích đặc trưng – bộ phân loại trên MNIST / bề mặt vật liệu):**
  Trên tập dữ liệu 3 lớp chữ số viết tay MNIST (`0, 1, 8`) hoặc bộ ảnh 3 chất liệu (`Gỗ, Vải, kim loại`):
  1. Trích xuất 3 bộ đặc trưng độc lập cho mỗi ảnh: (a) Histogram mức xám 32-bin chuẩn hóa; (b) Histogram Uniform LBP; và (c) Vector đặc trưng HOG.
  2. *Thí nghiệm 1:* Huấn luyện $5$-NN trên đặc trưng LBP với hai độ đo `euclidean` và hàm khoảng cách tự định nghĩa `chi_square`; đối chiếu độ chính xác Test Accuracy.
  3. *Thí nghiệm 2:* Huấn luyện Linear SVM với $C \in \{0.01, 1.0, 100.0\}$ trên đặc trưng HOG (quan sát sự biến thiên số lượng Support Vectors), đồng thời đo thời gian suy luận (*inference latency*) trung bình trên $1\,000$ ảnh giữa `LinearSVC` và `SVC(kernel='rbf')`.
  4. *Thí nghiệm 3:* Huấn luyện `DecisionTreeClassifier(max_depth=3)` và dùng `sklearn.tree.plot_tree` trực quan hóa các quy tắc ngưỡng mà mô hình tự khám phá.

---

# CHƯƠNG 7: HỌC KHÔNG GIÁM SÁT VÀ GIẢM CHIỀU DỮ LIỆU TRONG THỊ GIÁC MÁY TÍNH

> [!IMPORTANT]
> **Mục tiêu học tập Chương 7:**
> - Hiểu rõ động lực và bản chất của **học không giám sát (*unsupervised learning*)** trên kho dữ liệu ảnh không có nhãn: tự động khám phá cấu trúc gom cụm và không gian con biểu diễn tối ưu.
> - Thiết lập được hàm mục tiêu tổng bình phương nội cụm **WCSS (Inertia)**, quy trình lặp hai bước **Lloyd (E-M)** của thuật toán **$K$-Means**, tiêu chí chọn số cụm **Khuỷu tay (*elbow method*)** và ứng dụng trong phân đoạn màu, lượng tử hóa vector (*vector quantization*) và xây dựng **từ điển thị giác (*bag of visual words – BoVW*)**.
> - Nắm vững nền tảng đại số tuyến tính 5 bước của thuật toán **phân tích thành phần chính (*PCA*)**: dịch tâm, ma trận hiệp phương sai, phân rã trị riêng – vector riêng, tiêu chí tỷ lệ phương sai giải thích (**EVR**) và phép chiếu nén – tái tạo xấp xỉ.
> - Giải thích được cách PCA khắc phục **"lời nguyền số chiều" (*curse of dimensionality*)** và cơ chế hoạt động của phương pháp nhận diện khuôn mặt kinh điển **Eigenfaces**.
> - Cài đặt thành thạo thuật toán phân đoạn màu ảnh bằng $K$-Means và nén giảm chiều/nhận diện ảnh bằng PCA trên Python/OpenCV/Scikit-learn.

---

## 7.1. Bản chất của học không giám sát trên dữ liệu thị giác

Khác với các mô hình phân loại có giám sát ở Chương 6 đòi hỏi mỗi bức ảnh $\mathbf{x}_i \in \mathbb{R}^d$ phải đi kèm một nhãn đích $y_i$ do con người gán thủ công, trong thực tế thu thập dữ liệu thị giác, tuyệt đại đa số hình ảnh và luồng video thô đều **không có nhãn (*unlabeled data*)**. Các thuật toán **học không giám sát (*unsupervised learning*)** làm việc trực tiếp trên tập vector $\mathcal{D} = \{\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_N\}$ ($\mathbf{x}_i \in \mathbb{R}^d$) nhằm giải quyết hai bài toán cốt lõi bổ trợ mật thiết cho nhau (Hình 7.1):

1. **Phân cụm dữ liệu (*Clustering* – tiêu biểu là $K$-Means và Phân cụm phân cấp):** Tự động gom nhóm các điểm ảnh hoặc các vector đặc tả cục bộ có tính chất hình học tương đồng vào cùng một cụm (*cluster*) mà không cần biết trước tên lớp ngữ nghĩa.
2. **Giảm chiều dữ liệu (*Dimensionality Reduction* – tiêu biểu là PCA, t-SNE, UMAP):** Nén vector đặc trưng từ không gian gốc $d$ chiều (rất lớn, chứa nhiều tương quan dư thừa và nhiễu) xuống không gian con $k$ chiều ($k \ll d$) nhưng vẫn bảo toàn tối đa lượng thông tin phân biệt hoặc cấu trúc lân cận.

![Tổng quan hai nhánh học không giám sát: Phân cụm và Giảm chiều dữ liệu trong CV](figures/ml_unsupervised_overview.jpg)

*Hình 7.1: Hai trụ cột của học không giám sát trong thị giác máy tính: Phân cụm (tạo từ vựng thị giác BoVW, phân đoạn ảnh) và Giảm chiều dữ liệu (nén ảnh, Eigenfaces, trực quan hóa đa chiều).*

---

## 7.2. Thuật toán phân cụm $K$-Means và phân cụm phân cấp

### 7.2.1. Hàm mục tiêu WCSS (inertia) và thuật toán lặp hai bước Lloyd

**$K$-Means** là thuật toán phân cụm dựa trên tâm (*centroid-based clustering*), phân hoạch tập $N$ vector đặc trưng $\mathbf{x}_i \in \mathbb{R}^d$ thành $K$ cụm rời rạc không giao nhau $\mathcal{C} = \{C_1, C_2, \dots, C_K\}$ ($K$ là siêu tham số định trước). Mỗi cụm $C_k$ được đại diện bởi một **tâm cụm (*centroid*)** $\boldsymbol{\mu}_k \in \mathbb{R}^d$.

Mục tiêu toán học của $K$-Means là tìm phép phân hoạch và bộ tọa độ tâm $\{\boldsymbol{\mu}_k\}_{k=1}^{K}$ làm cực tiểu hóa **Tổng bình phương khoảng cách nội cụm (*within-cluster sum of squares – WCSS / inertia*)**:

$$J(\mathcal{C}, \boldsymbol{\mu}) = \sum_{k=1}^{K} \sum_{\mathbf{x}_i \in C_k} \|\mathbf{x}_i - \boldsymbol{\mu}_k\|_2^2 = \sum_{i=1}^{N} \sum_{k=1}^{K} r_{ik} \|\mathbf{x}_i - \boldsymbol{\mu}_k\|_2^2$$

Trong đó $r_{ik} \in \{0, 1\}$ là biến chỉ thị gán cụm cứng ($r_{ik} = 1$ nếu $\mathbf{x}_i \in C_k$, ngược lại bằng $0$). Vì việc tìm nghiệm tối ưu toàn cục của hàm $J$ là bài toán tổ hợp *NP-hard*, thuật toán **Lloyd** giải quyết bằng chiến lược tối ưu hóa luân phiên lặp (tương tự cơ chế Kỳ vọng – Cực đại hóa *EM*):

- **Bước 0 – Khởi tạo (*initialization*):** Chọn $K$ vector ban đầu làm tâm cụm $\boldsymbol{\mu}_1^{(0)}, \boldsymbol{\mu}_2^{(0)}, \dots, \boldsymbol{\mu}_K^{(0)}$ (trong thực tế dùng thuật toán **$K$-Means++** ưu tiên chọn các tâm khởi tạo cách xa nhau để tăng tốc hội tụ và tránh rơi vào cực tiểu cục bộ xấu).
- **Bước 1 – Gán cụm (*assignment / e-step*):** Giữ cố định các tâm $\boldsymbol{\mu}_k$, tính bình phương khoảng cách Euclid từ mỗi mẫu $\mathbf{x}_i$ đến toàn bộ $K$ tâm và gán $\mathbf{x}_i$ vào cụm có tâm gần nhất (chia không gian thành các ô đa diện *Voronoi*):

$$k^* = \arg\min_{k \in \{1, \dots, K\}} \|\mathbf{x}_i - \boldsymbol{\mu}_k\|_2^2$$

- **Bước 2 – Cập nhật tâm cụm (*update / m-step*):** Giữ cố định danh sách thành viên các cụm, dịch chuyển mỗi tâm $\boldsymbol{\mu}_k$ về đúng trọng tâm trung bình cộng của cụm đó (nghiệm giải tích của $\frac{\partial J}{\partial \boldsymbol{\mu}_k} = \mathbf{0}$):

$$\boldsymbol{\mu}_k = \frac{1}{|C_k|} \sum_{\mathbf{x}_i \in C_k} \mathbf{x}_i$$

- **Điều kiện hội tụ:** Lặp lại Bước 1 và Bước 2 cho đến khi không còn điểm dữ liệu nào chuyển cụm (hoặc độ dịch chuyển tâm $\|\boldsymbol{\mu}_k^{(t)} - \boldsymbol{\mu}_k^{(t-1)}\|_2 < \epsilon$). Vì cả hai bước đều làm hàm $J \geq 0$ giảm đơn điệu (hoặc giữ nguyên), thuật toán luôn đảm bảo hội tụ sau hữu hạn bước lặp.

### 7.2.2. Chọn số cụm tối ưu $K$ và khái quát phân cụm phân cấp

- **Phương pháp khuỷu tay (*elbow method*) & Chỉ số Silhouette:** Khi tăng $K$, giá trị WCSS $J$ luôn giảm (và $J = 0$ tầm thường khi $K = N$). Ta khảo sát đồ thị $J(K)$ theo $K = 1, 2, 3, \dots$ và chọn **điểm gãy khuỷu tay (*elbow point*)** — nơi tốc độ giảm của $J$ chững lại đột ngột — hoặc chọn $K$ làm cực đại hóa hệ số gắn kết – tách biệt **Silhouette Score** $\in [-1, 1]$.
- **Phân cụm phân cấp (*hierarchical agglomerative clustering*):** Khởi đầu coi mỗi mẫu ảnh là một cụm đơn lẻ, sau đó lặp lại việc sáp nhập cặp cụm gần nhau nhất để dựng nên **cây phân cấp (*dendrogram*)**. Kỹ thuật này không bắt buộc ấn định trước $K$ và cho phép cắt ngang cây ở các ngưỡng khoảng cách khác nhau để tổ chức thư viện ảnh theo cây danh mục đa cấp.

---

## 7.3. Phân tích thành phần chính (principal component analysis – PCA)

### 7.3.1. Động lực trong thị giác máy tính và lời nguyền số chiều

Một bức ảnh khuôn mặt mức xám kích thước khiêm tốn $100 \times 100$ khi duỗi phẳng đã tạo ra vector $\mathbf{x} \in \mathbb{R}^{10\,000}$, hay một cửa sổ HOG người đi bộ có $d = 3\,780$ chiều. Làm việc trực tiếp trên không gian $d$ quá lớn gây ra ba hệ lụy:
1. **Dư thừa tương quan tuyến tính (*high redundancy*):** Các điểm ảnh hoặc bin gradient liền kề biến thiên gần như đồng bộ với nhau.
2. **Gánh nặng bộ nhớ và tốc độ suy luận:** Làm chậm nghiêm trọng phép đo khoảng cách trong $K$-NN hoặc phép nhân ma trận trong mạng phân loại.
3. **Lời nguyền số chiều (*curse of dimensionality*):** Thể tích không gian tăng theo hàm mũ theo $d$ khiến tập ảnh mẫu trở nên rất thưa thớt, khoảng cách giữa mọi cặp điểm tiến gần như bằng nhau và mô hình rất dễ **Overfitting**.

### 7.3.2. Hai góc nhìn tương đương và quy trình 5 bước toán học của PCA

**PCA** tìm một phép chiếu trực giao tuyến tính từ $\mathbb{R}^d$ xuống không gian con $\mathbb{R}^k$ ($k \ll d$) căng bởi hệ cơ sở trực chuẩn $\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k$ ($\mathbf{u}_j^T\mathbf{u}_m = \delta_{jm}$, gọi là các **thành phần chính – *Principal Components***) thỏa mãn đồng thời hai nguyên lý tối ưu tương đương:
- **Góc nhìn 1 – Cực đại hóa phương sai Chiếu (*maximum projected variance*):** Trục thứ nhất $\mathbf{u}_1$ nằm dọc theo phương đám mây dữ liệu trải dài rộng nhất (thu giữ phương sai lớn nhất $\lambda_1$); trục thứ hai $\mathbf{u}_2$ vuông góc với $\mathbf{u}_1$ và thu giữ phần phương sai lớn nhất kế tiếp $\lambda_2$, v.v.
- **Góc nhìn 2 – Cực tiểu hóa Sai số Tái tạo (*minimum reconstruction error*):** Tổng bình phương khoảng cách hình học vuông góc từ các điểm dữ liệu gốc tới siêu phẳng $k$ chiều là nhỏ nhất (Hình 7.2b).

Cho tập $N$ vector cột mẫu $\mathbf{x}_1, \dots, \mathbf{x}_N \in \mathbb{R}^d$, quy trình giải tích 5 bước của PCA được thực hiện như sau:

1. **Bước 1 – Dịch tâm dữ liệu về gốc tọa độ (*mean centering*):**

$$\boldsymbol{\mu} = \frac{1}{N} \sum_{i=1}^{N} \mathbf{x}_i \quad \implies \quad \tilde{\mathbf{x}}_i = \mathbf{x}_i - \boldsymbol{\mu}$$

2. **Bước 2 – Lập ma trận hiệp phương sai Mẫu (*sample covariance matrix*):**
   Gom các hàng $\tilde{\mathbf{x}}_i^T$ thành ma trận dữ liệu đã dịch tâm $\tilde{\mathbf{X}} \in \mathbb{R}^{N \times d}$:

$$\mathbf{S} = \frac{1}{N - 1} \sum_{i=1}^{N} \tilde{\mathbf{x}}_i \tilde{\mathbf{x}}_i^T = \frac{1}{N - 1} \tilde{\mathbf{X}}^T \tilde{\mathbf{X}} \in \mathbb{R}^{d \times d}$$

   Phần tử đường chéo $S_{jj} = \operatorname{Var}(x_j)$ đo phương sai riêng của chiều thứ $j$; phần tử ngoài đường chéo $S_{jm} = \operatorname{Cov}(x_j, x_m)$ đo mức độ đồng biến ($>0$), nghịch biến ($<0$) hoặc không tương quan tuyến tính ($=0$) giữa hai chiều đặc trưng.

3. **Bước 3 – Phân rã trị riêng và vector riêng (*eigenvalue decomposition / SVD*):**
   Cực đại hóa phương sai chiếu $\mathbf{u}^T \mathbf{S} \mathbf{u}$ với ràng buộc $\|\mathbf{u}\|_2 = 1$ bằng nhân tử Lagrange dẫn tới phương trình đặc trưng:

$$\mathbf{S} \mathbf{u} = \lambda \mathbf{u} \iff \det(\mathbf{S} - \lambda \mathbf{I}) = 0$$

   Vì $\mathbf{S}$ đối xứng bán xác định dương, mọi trị riêng đều thực không âm ($\lambda_j \geq 0$) và chính bằng **phương sai của dữ liệu khi chiếu lên trục vector riêng đơn vị $\mathbf{u}_j$** ($\|\mathbf{u}_j\|_2 = 1$). *(Khi $d \gg N$ như ảnh khuôn mặt $d = 4096, N = 500$, ta thực hiện SVD trực tiếp trên $\tilde{\mathbf{X}}$ để tránh phải lập ma trận $\mathbf{S}$ khổng lồ $d \times d$).*

4. **Bước 4 – Sắp xếp và Chọn $k$ thành phần chính theo Tỷ lệ phương sai Giải thích (EVR):**
   Sắp xếp $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_d \geq 0$, ghép $k$ vector riêng đầu tiên thành ma trận chiếu $\mathbf{W}_k = [\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k] \in \mathbb{R}^{d \times k}$ sao cho **Tỷ lệ phương sai giữ lại (*explained variance ratio – $\operatorname{EVR}_k$*)** đạt ngưỡng yêu cầu (thường $\geq 90\%$ hoặc $95\%$):

$$\operatorname{EVR}_k = \frac{\sum_{j=1}^{k} \lambda_j}{\sum_{j=1}^{d} \lambda_j} = \frac{\sum_{j=1}^{k} \lambda_j}{\operatorname{trace}(\mathbf{S})}$$

5. **Bước 5 – Chiếu nén giảm chiều (encoding) và tái tạo xấp xỉ (decoding):**

$$\mathbf{z}_i = \mathbf{W}_k^T (\mathbf{x}_i - \boldsymbol{\mu}) \in \mathbb{R}^k, \qquad \hat{\mathbf{x}}_i = \mathbf{W}_k \mathbf{z}_i + \boldsymbol{\mu} \in \mathbb{R}^d$$

*(Lưu ý mở rộng: PCA là phép chiếu **tuyến tính**. Khi cần chiếu dữ liệu đặc trưng ảnh số chiều cao như SIFT 128D hoặc tầng ẩn CNN xuống 2D/3D thuần túy để **trực quan hóa cụm dữ liệu**, các thuật toán giảm chiều phi tuyến bảo toàn cấu trúc lân cận cục bộ như **t-SNE** và **UMAP** thường được sử dụng bổ trợ).*

**Bảng 7.1:** Tổng hợp đối chiếu bản chất toán học của $K$-Means Clustering và PCA

| Tiêu chí kỹ thuật | Phân cụm $K$-Means (*clustering*) | Phân tích thành phần chính (*PCA*) |
| :--- | :--- | :--- |
| **Mục tiêu cốt lõi** | Phân hoạch $N$ mẫu thành $K$ cụm rời rạc tương đồng. | Nén không gian liên tục từ $d$ chiều xuống $k$ chiều ($k < d$). |
| **Đầu ra mô hình** | Chỉ số cụm $c_i \in \{1, \dots, K\}$ và $K$ tâm cụm $\boldsymbol{\mu}_k \in \mathbb{R}^d$. | Tọa độ nén liên tục $\mathbf{z}_i \in \mathbb{R}^k$ và ma trận trục trực chuẩn $\mathbf{W}_k \in \mathbb{R}^{d \times k}$. |
| **Hàm mục tiêu tối ưu** | Cực tiểu hóa tổng bình phương khoảng cách nội cụm (WCSS). | Cực đại hóa phương sai chiếu $\iff$ Cực tiểu hóa sai số tái tạo $\|\mathbf{x}_i - \hat{\mathbf{x}}_i\|_2^2$. |
| **Bản chất nghiệm** | Lặp luân phiên *Heuristic*, nghiệm phụ thuộc khởi tạo tâm ban đầu. | Nghiệm đại số tuyến tính đóng (EVD / SVD), tối ưu toàn cục. |

---

## 7.4. Ứng dụng cốt lõi trong thị giác máy tính và ví dụ minh họa

1. **Phân đoạn màu và nén bảng màu (*Color Segmentation & Vector Quantization* với $K$-Means):** Biểu diễn mỗi điểm ảnh là một điểm 3D $\mathbf{x}_i = [R, G, B]^T$ (hoặc trong không gian đều cảm nhận *CIELAB*), dùng $K$-Means gom hàng triệu pixel về $K$ màu đại diện chủ đạo (ví dụ $K = 4$: trời, cây, đường, vật thể) và thay màu mỗi pixel bằng tâm $\boldsymbol{\mu}_k$ tương ứng.
2. **Mô hình túi từ thị giác (*Bag of Visual Words – BoVW* với SIFT + $K$-Means + SVM):** Số lượng điểm khóa SIFT trích xuất trên mỗi bức ảnh luôn khác nhau (ảnh ít chi tiết có 80 điểm, ảnh phức tạp có 900 điểm) nên không thể đưa thẳng vào SVM. Giải pháp kinh điển là gom toàn bộ hàng trăm nghìn vector SIFT 128 chiều của tập Train bằng **$K$-Means** thành $K$ tâm cụm — mỗi tâm đóng vai trò một **"từ vựng thị giác" (*visual word*)** trong bộ từ điển (*codebook*). Khi đó, mỗi bức ảnh bất kỳ được lượng tử hóa các điểm SIFT của nó về các tâm gần nhất để tạo thành một **vector histogram $K$-bin cố định chiều dài**!
3. **Nhận diện Khuôn mặt bằng mặt riêng (*Eigenfaces* – Turk & Pentland, 1991):** Duỗi phẳng tập ảnh khuôn mặt đã căn chỉnh $H \times W$ thành các vector $\mathbf{x}_i \in \mathbb{R}^{H\cdot W}$. Áp dụng PCA trích ra $k \approx 40\text{–}100$ vector riêng hàng đầu; khi xếp ngược lại thành ảnh 2D, chúng mang hình dáng các khuôn mặt cơ sở gọi là **Eigenfaces** mã hóa hướng chiếu sáng, hốc mắt, sống mũi. Mỗi khuôn mặt được nén hơn 100 lần xuống vector $\mathbf{z} \in \mathbb{R}^k$ để đối sánh $1$-NN hoặc SVM tức thời.

![Minh họa hội tụ K-Means và phép chiếu giảm chiều trực giao PCA](figures/fig_ch7_kmeans_pca.png)

*Hình 7.2: (a) Trạng thái hội tụ phân cụm $K$-Means ($K=2$, $WCSS = 1.50$) cùng đường trung trực Voronoi của Ví dụ 7.1; (b) Hệ trục trực chuẩn PCA $(\mathbf{u}_1, \mathbf{u}_2)$ và hình chiếu tái tạo vuông góc trên không gian đặc trưng 2D.*

#### Ví dụ minh họa 7.1: Tính tay chu trình hội tụ của $K$-Means ($K = 2$)

Cho $N = 4$ mẫu vùng ảnh 2 chiều (cường độ sáng $x_1$, tương phản biên $x_2$): $\mathbf{x}_1 = [1, 1]^T,\; \mathbf{x}_2 = [2, 1]^T,\; \mathbf{x}_3 = [4, 3]^T,\; \mathbf{x}_4 = [5, 4]^T$. Khởi tạo $K = 2$ tâm ban đầu tại hai mẫu đầu tiên: $\boldsymbol{\mu}_1^{(0)} = [1, 1]^T$ và $\boldsymbol{\mu}_2^{(0)} = [2, 1]^T$:

- **Vòng lặp 1:**
  - *Gán cụm (theo $d^2(\mathbf{x}_i, \boldsymbol{\mu}_k)$):* $\mathbf{x}_1$: $(0 < 1) \to C_1$; $\;$ $\mathbf{x}_2$: $(1 > 0) \to C_2$; $\;$ $\mathbf{x}_3$: $(13 > 8) \to C_2$; $\;$ $\mathbf{x}_4$: $(25 > 18) \to C_2$. Thu được $C_1^{(1)} = \{\mathbf{x}_1\}$ và $C_2^{(1)} = \{\mathbf{x}_2, \mathbf{x}_3, \mathbf{x}_4\}$.
  - *Cập nhật tâm:* $\boldsymbol{\mu}_1^{(1)} = [1, 1]^T$; $\quad \boldsymbol{\mu}_2^{(1)} = \frac{1}{3}[2+4+5,\; 1+3+4]^T = [11/3,\; 8/3]^T \approx [3.67,\; 2.67]^T$.
- **Vòng lặp 2:**
  - *Gán cụm với tâm mới:* Xét $\mathbf{x}_2 = [2, 1]^T$: $d^2(\mathbf{x}_2, \boldsymbol{\mu}_1^{(1)}) = 1.0 < d^2(\mathbf{x}_2, \boldsymbol{\mu}_2^{(1)}) \approx 5.58 \implies \mathbf{x}_2$ **chuyển sang Cụm 1**! Các điểm còn lại: $\mathbf{x}_1 \in C_1$, $\mathbf{x}_3, \mathbf{x}_4 \in C_2 \implies C_1^{(2)} = \{\mathbf{x}_1, \mathbf{x}_2\},\; C_2^{(2)} = \{\mathbf{x}_3, \mathbf{x}_4\}$.
  - *Cập nhật tâm:* $\boldsymbol{\mu}_1^{(2)} = \frac{\mathbf{x}_1 + \mathbf{x}_2}{2} = [1.5,\; 1.0]^T$; $\quad \boldsymbol{\mu}_2^{(2)} = \frac{\mathbf{x}_3 + \mathbf{x}_4}{2} = [4.5,\; 3.5]^T$.
- **Vòng lặp 3 (Kiểm tra hội tụ):** Tính lại khoảng cách tới $\boldsymbol{\mu}_1^{(2)}, \boldsymbol{\mu}_2^{(2)}$ thấy không có mẫu nào đổi cụm $\implies$ **Hội tụ hoàn toàn** (Hình 7.2a). Giá trị WCSS tối ưu: $J = (0.25 + 0.25) + (0.50 + 0.50) = \mathbf{1.50}$.

#### Ví dụ minh họa 7.2: Tính tay 5 bước PCA nén đặc trưng từ 2D xuống 1D và chọn số chiều theo EVR

1. **Nén 4 mẫu 2D xuống 1D:** Cho $\mathbf{x}_1 = [1, 2]^T,\; \mathbf{x}_2 = [2, 3]^T,\; \mathbf{x}_3 = [3, 4]^T,\; \mathbf{x}_4 = [4, 5]^T$:
   - *Bước 1 (Dịch tâm):* $\boldsymbol{\mu} = [2.5,\; 3.5]^T \implies \tilde{\mathbf{x}}_1 = [-1.5, -1.5]^T,\; \tilde{\mathbf{x}}_2 = [-0.5, -0.5]^T,\; \tilde{\mathbf{x}}_3 = [0.5, 0.5]^T,\; \tilde{\mathbf{x}}_4 = [1.5, 1.5]^T$.
   - *Bước 2 (ma trận hiệp phương sai với $N-1 = 3$):* $\operatorname{Var}(x_1) = \operatorname{Var}(x_2) = \operatorname{Cov}(x_1, x_2) = \frac{2.25 + 0.25 + 0.25 + 2.25}{3} = \frac{5}{3} \implies \mathbf{S} = \begin{bmatrix} 5/3 & 5/3 \\ 5/3 & 5/3 \end{bmatrix}$.
   - *Bước 3 (trị riêng & vector riêng):* $\det(\mathbf{S} - \lambda\mathbf{I}) = (5/3 - \lambda)^2 - (5/3)^2 = \lambda^2 - \frac{10}{3}\lambda = 0 \implies \lambda_1 = \frac{10}{3},\; \lambda_2 = 0$. Với $\lambda_1 = 10/3 \implies u_{11} = u_{12} \implies \mathbf{u}_1 = \left[\frac{1}{\sqrt{2}},\; \frac{1}{\sqrt{2}}\right]^T \approx [0.7071,\; 0.7071]^T$.
   - *Bước 4 & 5 (EVR & Chiếu 1D):* $\operatorname{EVR}_1 = \frac{10/3}{10/3 + 0} = \mathbf{100\%}$ (bảo toàn tuyệt đối thông tin vì 4 mẫu nằm thẳng hàng trên đường $x_2 = x_1 + 1$). Tọa độ nén 1D $z_i = \mathbf{u}_1^T \tilde{\mathbf{x}}_i$: $z_1 = -1.5\sqrt{2} \approx -2.121,\; z_2 \approx -0.707,\; z_3 \approx +0.707,\; z_4 \approx +2.121$.
2. **Chọn số chiều tối ưu $k$ theo ngưỡng EVR:** Giả sử ma trận hiệp phương sai $\mathbf{S}_{4\times 4}$ có các trị riêng $\lambda_1 = 6.8,\; \lambda_2 = 2.4,\; \lambda_3 = 0.6,\; \lambda_4 = 0.2$ (tổng phương sai $\operatorname{trace}(\mathbf{S}) = 10.0$). Để giữ lại tối thiểu $90\%$ thông tin: với $k = 1 \implies \operatorname{EVR}_1 = 68\% < 90\%$; với $k = 2 \implies \operatorname{EVR}_2 = \frac{6.8 + 2.4}{10.0} = \mathbf{92\%} \geq 90\% \implies$ chọn **$k = 2$ chiều** (giảm $50\%$ dung lượng lưu trữ).

---

## 7.5. Thực hành lập trình Python: Phân đoạn màu $K$-Means và nén ảnh Eigenfaces PCA

```python
import cv2
import numpy as np
from sklearn.decomposition import PCA

# --- PHẦN A: PHÂN ĐOẠN MÀU & LƯỢNG TỬ HÓA ẢNH BẰNG K-MEANS (K = 4 MÀU CHỦ ĐẠO) ---
img_bgr = cv2.imread("landscape.jpg")
H, W, C = img_bgr.shape

# 1. Trải phẳng bức ảnh thành ma trận N = (H*W) điểm dữ liệu trong không gian 3 chiều float32
pixels = img_bgr.reshape((-1, 3)).astype(np.float32)

# 2. Chạy thuật toán K-Means của OpenCV với khởi tạo thông minh KMEANS_PP_CENTERS
K = 4
criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 50, 0.2)
inertia, labels, centers = cv2.kmeans(
    pixels, K, None, criteria, attempts=5, flags=cv2.KMEANS_PP_CENTERS
)

# 3. Lượng tử hóa Vector: Thay thế mỗi pixel bằng màu của tâm cụm gần nhất
centers_uint8 = np.uint8(centers)
quantized_img = centers_uint8[labels.flatten()].reshape((H, W, C))
cv2.imwrite("color_quantized_k4.jpg", quantized_img)

# --- PHẦN B: GIẢM CHIỀU VECTOR ĐẶC TRƯNG GIỮ LẠI 95% PHƯƠNG SAI BẰNG PCA ---
# Giả sử X_features có kích thước (N_samples=500, d=3780 chiều HOG hoặc ảnh 64x64=4096)
rng = np.random.default_rng(0)
X_features = rng.normal(size=(500, 256))

pca = PCA(n_components=0.95, svd_solver="full")  # Tự động chọn k nhỏ nhất đạt EVR >= 95%
Z_compressed = pca.fit_transform(X_features)
X_reconstructed = pca.inverse_transform(Z_compressed)

print(f"Số chiều gốc d = {X_features.shape[1]} -> Số chiều sau nén k = {pca.n_components_}")
print(f"Tổng tỷ lệ phương sai bảo toàn: {np.sum(pca.explained_variance_ratio_)*100:.2f}%")
```

---

## 7.6. Câu hỏi ôn tập và bài tập Chương 7

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.7**).*

- **Bài 7.1 (Phân đoạn ngưỡng ảnh mức xám tự động bằng $K$-Means 1D):** Một vùng ảnh $2 \times 3$ gồm 6 điểm ảnh có cường độ mức xám lần lượt là: $x_1 = 20,\; x_2 = 30,\; x_3 = 40,\; x_4 = 180,\; x_5 = 200,\; x_6 = 220$. Áp dụng $K$-Means với $K = 2$ (Cụm nền tối $C_1$ và Cụm vật thể sáng $C_2$) từ hai tâm khởi tạo $\mu_1^{(0)} = 40$ và $\mu_2^{(0)} = 180$:
  1. Thực hiện bước gán cụm và cập nhật tâm cụm cho đến khi thuật toán hội tụ.
  2. Tính giá trị hàm mục tiêu WCSS ($J$) tại trạng thái hội tụ.
  3. Viết tập giá trị mức xám của 6 điểm ảnh sau khi thực hiện lượng tử hóa vector (*vector quantization*).

- **Bài 7.2 (Lượng tử hóa bảng màu 2 kênh bằng $K$-Means 2D):** Xét 5 điểm ảnh trong không gian 2 kênh màu $[R, B]$: $\mathbf{p}_1 = [10, 20]^T,\; \mathbf{p}_2 = [20, 30]^T,\; \mathbf{p}_3 = [80, 90]^T,\; \mathbf{p}_4 = [90, 100]^T,\; \mathbf{p}_5 = [85, 95]^T$. Khởi tạo $K = 2$ tâm tại $\boldsymbol{\mu}_1^{(0)} = [15, 25]^T$ và $\boldsymbol{\mu}_2^{(0)} = [50, 60]^T$:
  1. Tính bình phương khoảng cách Euclid từ từng điểm tới $\boldsymbol{\mu}_1^{(0)}, \boldsymbol{\mu}_2^{(0)}$ và xác định hai cụm $C_1, C_2$ ở vòng lặp 1.
  2. Cập nhật tâm $\boldsymbol{\mu}_1^{(1)}, \boldsymbol{\mu}_2^{(1)}$, kiểm tra sự hội tụ ở vòng lặp 2 và tính tổng WCSS cuối cùng.

- **Bài 7.3 (Phân rã PCA, khôi phục xấp xỉ và tính sai số tái tạo):** Khi đo hai đặc trưng hình thái (Diện tích $x_1$ và Chu vi $x_2$) trên tập lớn tế bào y sinh, người ta thu được vector trung bình $\boldsymbol{\mu} = [5, 10]^T$ và ma trận hiệp phương sai $\mathbf{S} = \begin{bmatrix} 5 & 2 \\ 2 & 2 \end{bmatrix}$:
  1. Giải phương trình đặc trưng $\det(\mathbf{S} - \lambda\mathbf{I}) = 0$ tìm hai trị riêng $\lambda_1 > \lambda_2$.
  2. Tìm hai vector riêng đơn vị $\mathbf{u}_1, \mathbf{u}_2$ tương ứng và kiểm chứng tính trực giao $\mathbf{u}_1^T \mathbf{u}_2 = 0$.
  3. Tính tỷ lệ phương sai giữ lại ($\operatorname{EVR}_1$) khi nén từ 2 chiều xuống 1 chiều.
  4. Với một tế bào mới có $\mathbf{x}_{\mathrm{test}} = [8, 12]^T$, hãy tính tọa độ nén 1 chiều $z_{\mathrm{test}}$ trên trục chính $\mathbf{u}_1$, tìm vector khôi phục xấp xỉ $\hat{\mathbf{x}}_{\mathrm{test}} = z_{\mathrm{test}}\mathbf{u}_1 + \boldsymbol{\mu}$ và tính sai số tái tạo $\|\mathbf{x}_{\mathrm{test}} - \hat{\mathbf{x}}_{\mathrm{test}}\|_2$.

- **Bài 7.4 (Thiết kế và đối sánh hệ thống nhận diện khuôn mặt Eigenfaces):** Một hệ thống chấm công khuôn mặt sử dụng tập huấn luyện $N = 500$ ảnh mức xám kích thước $64 \times 64$ pixels.
  1. Khi duỗi phẳng mỗi ảnh thành vector cột $\mathbf{x}_i \in \mathbb{R}^d$, xác định số chiều gốc $d$ và kích thước ma trận hiệp phương sai $\mathbf{S}$.
  2. Khi dùng PCA giữ lại $k = 40$ Eigenfaces hàng đầu, mỗi khuôn mặt được mã hóa bằng vector bao nhiêu chiều và tỷ lệ nén số chiều đạt gấp bao nhiêu lần?
  3. Giả sử trong không gian PCA rút gọn ($k = 3$ trục chính đầu tiên), hai nhân viên có vector chuẩn $\mathbf{z}_A = [2.0, -1.0, 0.5]^T$ và $\mathbf{z}_B = [-1.5, 3.0, -0.5]^T$. Ảnh chụp tại cổng ra vào sau khi chiếu lên 3 Eigenfaces cho vector $\mathbf{z}_{\mathrm{query}} = [1.5, -0.5, 0.5]^T$. Dùng bộ phân loại 1-NN khoảng cách Euclid để định danh người vừa quét mặt.

---

# PHẦN IV: MẠNG NƠ-RON NHÂN TẠO VÀ HỌC SÂU TRONG THỊ GIÁC MÁY TÍNH

---

# CHƯƠNG 8: MẠNG NƠ-RON NHÂN TẠO, MẠNG TÍCH CHẬP VÀ HỌC SÂU CƠ BẢN

> [!IMPORTANT]
> **Mục tiêu học tập Chương 8:**
> - Trình bày được cơ sở sinh học và mô hình toán học của nơ-ron nhân tạo **McCulloch & Pitts (1943)** cùng kiến trúc, vai trò hình học của ngõ vào **Bias** và quy tắc học của mạng **Perceptron một lớp (Rosenblatt, 1958)**.
> - Giải thích được bản chất siêu phẳng tuyến tính của Perceptron một lớp và chứng minh giới hạn bất khả phân tuyến tính trên bài toán cổng logic **XOR / XNOR**.
> - Nắm vững kiến trúc mạng **Perceptron đa lớp (*multi-layer perceptron – MLP*)**, đặc tính giải tích của các hàm kích hoạt khả vi (**Sigmoid, Tanh, ReLU**) và thuật toán huấn luyện hai pha: **Lan truyền tiến (*forward pass*)** và **lan truyền ngược sai số (*back-propagation*)**.
> - Phân tích được nguyên nhân toán học của hiện tượng **triệt tiêu đạo hàm (*vanishing gradient*)** khi tăng số lớp ẩn và các bước đột phá mở đường cho **mạng nơ-ron sâu (*deep neural networks – DNN*)**.
> - Hiểu rõ cầu nối kiến trúc của **mạng nơ-ron tích chập (*convolutional neural networks – CNN*)** — sự hợp nhất giữa phép tích chập 2D (Chương 3), trích xuất đặc trưng phân cấp tự động (thay thế đặc trưng thủ công Chương 4) và huấn luyện đầu–cuối (*end-to-end*).

---

## 8.1. Sự chuyển dịch từ quy trình đặc trưng thủ công sang học biểu diễn đầu–cuối

Xuyên suốt Chương 4 đến Chương 7, mọi hệ thống thị giác máy tính kinh điển đều vận hành theo mô hình **hai giai đoạn tách rời**: (1) Chuyên gia con người phải dựa vào tri thức toán học và vật lý để **thiết kế thủ công (*hand-crafted*)** bộ trích xuất đặc trưng (như LBP, HOG, SIFT) và nén chiều (PCA); sau đó (2) đưa vector cố định đó vào bộ phân loại (SVM, $K$-NN, Decision Tree). Cách tiếp cận này bộc lộ giới hạn khi đối mặt với thế giới thực phức tạp (ví dụ nhận diện hàng nghìn loài động vật biến dạng tư thế dưới nhiều điều kiện thời tiết), nơi không một công thức đặc trưng cố định nào bao quát nổi mọi biến thiên.

Lấy cảm hứng từ cơ chế xử lý tín hiệu phân cấp của vỏ não thị giác sinh học, **mạng nơ-ron nhân tạo (*artificial neural networks – ANN*)** và đặc biệt là **học sâu (*deep learning / deep neural networks – DNN*)** đã tạo nên cuộc cách mạng **Học biểu diễn đầu–cuối (*end-to-end representation learning*)**: mạng tự động học đồng thời cả các bộ lọc trích xuất đặc trưng (từ cạnh/góc cấp thấp $\to$ vân kết cấu/bộ phận cấp trung $\to$ ngữ nghĩa đối tượng cấp cao) lẫn tầng phân loại cuối cùng trực tiếp từ điểm ảnh thô (Bảng 8.1).

**Bảng 8.1:** Lộ trình tiến hóa từ Perceptron đơn lớp đến mạng nơ-ron sâu trong thị giác máy tính

| Thế hệ mô hình | Perceptron một lớp (1958) | Perceptron đa lớp – MLP (1986) | Mạng nơ-ron sâu & Tích chập – DNN/CNN (2006–nay) |
| :--- | :--- | :--- | :--- |
| **Kiến trúc tầng** | Một tầng nơ-ron xuất nối thẳng từ ngõ vào kèm hàm ngưỡng cứng (*step*). | Bổ sung $1\text{–}2$ **tầng ẩn (*hidden layers*)** với hàm kích hoạt khả vi trơn. | Hàng chục đến hàng trăm tầng ẩn tích chập/tự chú ý xếp chồng phân cấp. |
| **Năng lực hình học** | **Bộ phân loại tuyến tính**: chỉ tạo được một siêu phẳng phẳng duy nhất. | **Bộ phân loại phi tuyến vạn năng**: tổ hợp nhiều siêu phẳng tạo miền đa diện lồi/lõm (giải được XOR). | **Học biểu diễn phân cấp đầu–cuối** trực tiếp từ tensor điểm ảnh $H \times W \times C$. |
| **Cơ chế học tham số** | Quy tắc học Perceptron trực tiếp từ sai số $(o - t)$. | Lan truyền tiến + **lan truyền ngược đạo hàm (*back-propagation*)** với Sigmoid/Tanh. | Back-propagation kết hợp hàm **ReLU**, khởi tạo chuẩn, *BatchNorm*, kết nối tắt (*residual*) trên GPU. |

---

## 8.2. Cơ sở sinh học và mô hình nơ-ron McCulloch & Pitts (1943)

Hệ thần kinh trung ương của con người chứa khoảng $10^{11}$ tế bào thần kinh (**nơ-ron**), liên kết với nhau qua hàng trăm nghìn tỷ **khớp thần kinh (*synapses*)**. Mỗi nơ-ron thu nhận các xung điện hóa từ các nhánh gai (*dendrites*); khi tổng điện thế màng tích lũy tại thân tế bào (*soma*) vượt qua ngưỡng kích thích sinh học, nơ-ron sẽ phát xung (*fire*) lan truyền dọc theo sợi trục (*axon*) sang các nơ-ron kế tiếp. Quá trình học tập thực chất là sự điều chỉnh độ dẫn truyền tại các khớp synapse.

![Mô hình toán học của một nơ-ron nhân tạo McCulloch và Pitts](figures/mcp_neuron.png)

*Hình 8.1: Sơ đồ khối mô hình nơ-ron nhân tạo McCulloch & Pitts (1943) gồm các trọng số khớp thần kinh $w_i$, bộ cộng tuyến tính $\Sigma$ và khối kích hoạt ngưỡng $\theta$.*

Năm 1943, Warren McCulloch và Walter Pitts đề xuất mô hình trừu tượng hóa toán học của một nơ-ron nhân tạo gồm ba phép xử lý nối tiếp (Hình 8.1):

1. **Nhân trọng số khớp thần kinh (*synaptic weighting*):** Mỗi tín hiệu ngõ vào $x_i$ ($i = 1, \dots, n$) được nhân với trọng số thực $w_i$ (biểu thị liên kết kích thích nếu $w_i > 0$ và liên kết ức chế nếu $w_i < 0$).
2. **Bộ tổng tuyến tính (*summing junction*):** Tích lũy toàn bộ các tín hiệu có trọng số: $h = \sum_{i=1}^{n} w_i x_i$.
3. **Hàm kích hoạt ngưỡng cứng (*threshold activation function*):** So sánh tổng $h$ với ngưỡng kích hoạt $\theta$:

$$o = g(h) = \begin{cases} 1 & \text{nếu } h > \theta \\ 0 & \text{nếu } h \leq \theta \end{cases}$$

*(Mặc dù đơn giản hóa rất nhiều so với nơ-ron sinh học thực tế vốn hoạt động bất đồng bộ theo chuỗi xung thời gian liên tục và có hồi tiếp phức tạp, mô hình McCulloch–Pitts đặc biệt phù hợp với phép nhân ma trận tốc độ cao trên phần cứng máy tính số).*

---

## 8.3. Mạng perceptron một lớp (single-layer perceptron)

### 8.3.1. Vai trò hình học của ngõ vào bias và quy tắc học perceptron

Năm 1958, Frank Rosenblatt mở rộng mô hình McCulloch–Pitts thành mạng **Perceptron một lớp** gồm $M$ nơ-ron hoạt động song song kèm thuật toán tự động học trọng số từ dữ liệu có nhãn.

- **Tại sao bắt buộc phải có ngõ vào Bias?** Nếu chỉ viết $h = \sum_{i=1}^{n} w_i x_i > 0$, mặt phẳng phân cách $\sum_{i=1}^n w_i x_i = 0$ luôn bị **ghim cứng đi qua gốc tọa độ $\mathbf{0}$**, và khi mẫu đầu vào là $\mathbf{x} = \mathbf{0}$ thì $h \equiv 0$ bất kể trọng số bằng bao nhiêu nên mạng không thể cập nhật học được! Để dịch chuyển tự do siêu phẳng phân cách rời khỏi gốc tọa độ, ta chuyển ngưỡng $\theta$ sang vế trái thành một ngõ vào hằng số cố định gọi là **Bias**. Theo quy ước chuẩn của giáo trình *S. Marsland*, đặt ngõ vào cố định **$x_0 = \text{bias} = -1$** nối với trọng số ngưỡng $w_0 = \theta$:

$$h = \sum_{i=1}^{n} w_i x_i - w_0 = \sum_{i=0}^{n} w_i x_i = \mathbf{W}^T \mathbf{x}, \qquad \text{với } \mathbf{x} = [-1, x_1, \dots, x_n]^T,\; \mathbf{W} = [w_0, w_1, \dots, w_n]^T$$

  Khi đó hàm kích hoạt quy về so sánh trực tiếp với $0$: $o = 1$ nếu $h > 0$, và $o = 0$ nếu $h \leq 0$.

- **Quy tắc học Perceptron (*perceptron learning rule*):** Với mẫu huấn luyện $\mathbf{x}$ có nhãn mục tiêu $t \in \{0, 1\}$ và đầu ra thực tế của nơ-ron thứ $j$ là $o_j \in \{0, 1\}$, trọng số được điều chỉnh tỷ lệ với sai số $(o_j - t_j)$ cùng tốc độ học $\lambda > 0$ (thường chọn $0.1 \leq \lambda \leq 0.4$):

$$\mathbf{W}_j \leftarrow \mathbf{W}_j - \lambda (o_j - t_j)\mathbf{x} \iff w_{ij} \leftarrow w_{ij} - \lambda (o_j - t_j)x_i, \qquad \forall i = 0, 1, \dots, n$$

  - Nếu mạng đoán đúng ($o_j = t_j$): sai số bằng $0$, trọng số giữ nguyên.
  - Nếu $o_j = 1$ nhưng $t_j = 0$ ($o_j - t_j = +1$): trừ bớt $\lambda x_i$ để kéo tổng $h$ giảm xuống ở lần gặp sau.
  - Nếu $o_j = 0$ nhưng $t_j = 1$ ($o_j - t_j = -1$): cộng thêm $\lambda x_i$ để nâng tổng $h$ vượt lên trên $0$.
  Quá trình cập nhật có thể thực hiện ngay sau từng mẫu (**Online / Sequential Learning**) hoặc cộng dồn sau toàn bộ tập mẫu (**Batch / Offline Learning**) qua nhiều chu kỳ (*epochs*) cho đến khi mọi mẫu đều được phân loại đúng ($\text{MSE} = 0$).

#### Ví dụ minh họa 8.1: Huấn luyện từng bước perceptron học cổng logic OR

Cần huấn luyện 1 nơ-ron Perceptron học bảng chân trị cổng **OR** gồm 4 mẫu $(x_1, x_2) \to t$: $(0,0)\to 0;\; (0,1)\to 1;\; (1,0)\to 1;\; (1,1)\to 1$. Thiết lập $x_0 = -1$, tốc độ học $\lambda = 0.25$ và trọng số khởi tạo $\mathbf{W}^{(0)} = [w_0, w_1, w_2]^T = [-0.05,\; -0.02,\; 0.02]^T$:

- **Epoch 1:**
  1. Mẫu $\mathbf{x} = [-1, 0, 0]^T$ ($t = 0$): $h = (-0.05)(-1) + 0 + 0 = +0.05 > 0 \implies o = 1 \neq t$ ($o - t = +1$).
     Cập nhật: $w_0 \leftarrow -0.05 - 0.25(1)(-1) = +0.20 \implies \mathbf{W} = [0.20,\; -0.02,\; 0.02]^T$.
  2. Mẫu $\mathbf{x} = [-1, 0, 1]^T$ ($t = 1$): $h = (0.20)(-1) + 0 + 0.02(1) = -0.18 \leq 0 \implies o = 0 \neq t$ ($o - t = -1$).
     Cập nhật: $w_0 \leftarrow 0.20 - 0.25(-1)(-1) = -0.05$; $w_2 \leftarrow 0.02 - 0.25(-1)(1) = +0.27 \implies \mathbf{W} = [-0.05,\; -0.02,\; 0.27]^T$.
  3. Mẫu $\mathbf{x} = [-1, 1, 0]^T$ ($t = 1$): $h = 0.05 - 0.02 = +0.03 > 0 \implies o = 1 = t$ (giữ nguyên $\mathbf{W}$).
  4. Mẫu $\mathbf{x} = [-1, 1, 1]^T$ ($t = 1$): $h = 0.05 - 0.02 + 0.27 = +0.30 > 0 \implies o = 1 = t$ (giữ nguyên $\mathbf{W}$).
- **Các bước cập nhật tiếp theo đến khi hội tụ hoàn toàn:**
  - Kiểm tra lại $(0,0)$ ($t=0$): $h = +0.05 > 0 \implies o = 1$ (sai) $\implies \mathbf{W} \leftarrow [0.20,\; -0.02,\; 0.27]^T$.
  - Kiểm tra $(1,0)$ ($t=1$): $h = -0.20 - 0.02 = -0.22 \leq 0 \implies o = 0$ (sai) $\implies w_0 \leftarrow -0.05,\; w_1 \leftarrow -0.02 - 0.25(-1)(1) = +0.23 \implies \mathbf{W} = [-0.05,\; 0.23,\; 0.27]^T$.
  - Kiểm tra lại $(0,0)$ ($t=0$): $h = +0.05 > 0 \implies o = 1$ (sai) $\implies \mathbf{W}^* = [\mathbf{0.20,\; 0.23,\; 0.27}]^T$.
- **Kiểm chứng nghiệm hội tụ $\mathbf{W}^* = [0.20, 0.23, 0.27]^T$ (đường phân cách $0.23x_1 + 0.27x_2 - 0.20 = 0$):**
  Tại $(0,0): h = -0.20 \le 0 \to 0$; tại $(1,0): h = +0.03 > 0 \to 1$; tại $(0,1): h = +0.07 > 0 \to 1$; tại $(1,1): h = +0.30 > 0 \to 1$ — khớp $100\%$ cả 4 trạng thái ($\text{MSE} = 0$)!

### 8.3.2. Giới hạn tuyến tính và bài toán kinh điển XOR (Minsky & Papert, 1969)

Phương trình $w_1 x_1 + w_2 x_2 + \dots + w_n x_n - w_0 = 0$ chỉ biểu diễn được một **siêu phẳng tuyến tính** duy nhất. Định lý hội tụ Rosenblatt đảm bảo Perceptron một lớp luôn tìm ra nghiệm sau hữu hạn bước *nếu và chỉ nếu* dữ liệu **khả phân tuyến tính (*linearly separable*)** (như cổng AND, OR, NAND). Ngược lại, trên dữ liệu **bất khả phân tuyến tính** — điển hình là cổng **XOR** ($t = 1$ tại $(0,1), (1,0)$ và $t = 0$ tại $(0,0), (1,1)$ nằm chéo góc nhau như Hình 8.2) — không tồn tại bất kỳ một đường thẳng đơn lẻ nào tách rời được hai lớp!

![So sánh tính khả phân tuyến tính của cổng OR và bất khả phân tuyến tính của cổng XOR](figures/or_vs_xor_separability.png)

*Hình 8.2: Minh họa giới hạn hình học của Perceptron một lớp: Cổng OR khả phân tuyến tính bằng một đường thẳng, trong khi cổng XOR có hai lớp đan chéo nhau không thể chia cắt bằng một siêu phẳng đơn lẻ.*

---

## 8.4. Mạng perceptron đa lớp (MLP) và thuật toán lan truyền ngược (back-propagation)

### 8.4.1. Biến đổi không gian qua tầng ẩn để giải bài toán phi tuyến XOR

Bằng cách ghép nối thêm một **tầng ẩn (*hidden layer*)** nằm giữa tầng đầu vào và tầng đầu ra, mạng **Multi-Layer Perceptron (MLP)** dùng mỗi nơ-ron ẩn như một siêu phẳng cục bộ để ánh xạ dữ liệu sang không gian biểu diễn trung gian $(a_1, a_2)$ trở nên khả phân tuyến tính!

![Kiến trúc mạng MLP 2 lớp giải quyết bài toán phi tuyến XOR](figures/mlp_xor_network.png)

*Hình 8.3: Mạng MLP có 1 tầng ẩn (gồm 2 nơ-ron $N_1$ và $N_2$) và 1 nơ-ron xuất $N_3$ (với ngõ vào $\text{bias} = -1$) giải quyết trọn vẹn cổng XOR.*

#### Ví dụ minh họa 8.2: Kiểm chứng lan truyền tiến giải bài toán XOR trên mạng MLP (hình 8.3)

Trên mạng Hình 8.3 (hàm ngưỡng cứng $g(h) = \mathbb{I}[h > 0]$, mọi tầng có $\text{bias} = -1$):
- Nơ-ron ẩn $N_1$ (đóng vai trò cổng **OR**): $w_{01} = 0.5,\; w_{11} = 1,\; w_{21} = 1 \implies h_1 = -0.5 + x_1 + x_2$.
- Nơ-ron ẩn $N_2$ (đóng vai trò cổng **AND**): $w_{02} = 1.0,\; w_{12} = 1,\; w_{22} = 1 \implies h_2 = -1.0 + x_1 + x_2$.
- Nơ-ron xuất $N_3$ (tính $a_1 \text{ AND NOT } a_2$): $w_{03} = 0.5,\; w_{13} = 1,\; w_{23} = -1 \implies h_3 = -0.5 + a_1 - a_2$.

**Bảng 8.2:** Bảng chân trị lan truyền tiến qua các tầng của mạng MLP giải cổng XOR

| Ngõ vào $(x_1, x_2)$ | Tổng $h_1$ tại $N_1$ | Kích hoạt $a_1$ | Tổng $h_2$ tại $N_2$ | Kích hoạt $a_2$ | Tổng $h_3$ tại $N_3$ | Ngõ ra cuối $o$ | Nhãn chuẩn XOR |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $(0, 0)$ | $-0.5$ | $0$ | $-1.0$ | $0$ | $-0.5 + 0 - 0 = -0.5$ | **$0$** | $0$ |
| $(0, 1)$ | $+0.5$ | $1$ | $0.0$ | $0$ | $-0.5 + 1 - 0 = +0.5$ | **$1$** | $1$ |
| $(1, 0)$ | $+0.5$ | $1$ | $0.0$ | $0$ | $-0.5 + 1 - 0 = +0.5$ | **$1$** | $1$ |
| $(1, 1)$ | $+1.5$ | $1$ | $+1.0$ | $1$ | $-0.5 + 1 - 1 = -0.5$ | **$0$** | $0$ |

*(Ý nghĩa hình học sâu sắc: tầng ẩn đã chập cả hai điểm chéo nhau $(0,1)$ và $(1,0)$ hội tụ về cùng một điểm duy nhất $(a_1, a_2) = (1, 0)$ trong không gian ẩn, giúp nơ-ron xuất $N_3$ tách rời chúng bằng một đường thẳng dễ dàng!).*

### 8.4.2. Các hàm kích hoạt khả VI (differentiable activation functions)

Trong quá trình huấn luyện mạng MLP tổng quát, các nơ-ron tầng ẩn **không có nhãn mục tiêu trực tiếp $t$**, nên không thể áp dụng quy tắc học Perceptron. Ta buộc phải tối ưu hàm sai số tổng bình phương $E(\mathbf{W}) = \frac{1}{2} \sum_{\kappa=1}^{M} (o_\kappa - t_\kappa)^2$ bằng quy tắc dây chuyền đạo hàm (*chain rule*). Vì hàm bước nhảy cứng có đạo hàm bằng $0$ ở mọi nơi ($g'(h) = 0, \forall h \neq \theta$) làm đứt gãy luồng truyền đạo hàm, MLP bắt buộc sử dụng các **hàm kích hoạt phi tuyến liên tục và khả vi** (Bảng 8.3 và Hình 8.4):

**Bảng 8.3:** Các hàm kích hoạt phi tuyến khả vi tiêu chuẩn trong Mạng nơ-ron và học sâu

| Hàm kích hoạt | Biểu thức $a = g(h)$ | Miền giá trị | Đạo hàm $g'(h)$ theo $a$ | Đặc tính kỹ thuật trong thị giác máy tính |
| :--- | :--- | :---: | :---: | :--- |
| **Sigmoid** | $\frac{1}{1 + e^{-\beta h}}$ ($\beta > 0$, chuẩn $\beta=1$) | $(0, 1)$ | $\beta \cdot a(1 - a)$ | Đưa đầu ra về miền xác suất; nhược điểm không đối xứng qua $0$ và bị **bão hòa đạo hàm** ($g'(h) \leq 0.25$ khi $\beta=1$). |
| **Tanh** | $\frac{e^h - e^{-h}}{e^h + e^{-h}}$ | $(-1, 1)$ | $1 - a^2$ | Tâm đối xứng tại $0$ (*zero-centered*), đạo hàm cực đại bằng $1.0$, hội tụ nhanh hơn Sigmoid ở mạng nông nhưng vẫn bão hòa khi $|h|$ lớn. |
| **ReLU** | $\max(0, h)$ | $[0, +\infty)$ | $\begin{cases} 1 & h > 0 \\ 0 & h \leq 0 \end{cases}$ | **Tiêu chuẩn vàng của Deep Learning & CNN**: tính toán cực nhanh, đạo hàm bằng hằng số $1$ trên toàn miền dương, chống triệt tiêu gradient hiệu quả. |

![Đồ thị các hàm kích hoạt phi tuyến và đạo hàm tương ứng minh họa Vanishing Gradient](figures/fig_ch8_activations.png)

*Hình 8.4: (a) Đồ thị các hàm kích hoạt Sigmoid, Tanh và ReLU; (b) Đồ thị đạo hàm $g'(h)$ cho thấy đạo hàm Sigmoid bị chặn trên bởi $0.25$ và tiến nhanh về $0$ ở hai đuôi bão hòa, trong khi ReLU duy trì đạo hàm bằng $1$ với mọi $h > 0$.*

### 8.4.3. Thuật toán lan truyền tiến và lan truyền ngược sai số (back-propagation)

Xét mạng MLP có ngõ vào $x_j$ ($j = 0, \dots, L$ với $x_0 = -1$), một tầng ẩn gồm $N_h$ nơ-ron chỉ số $\varsigma \in \{1, \dots, N_h\}$ (trọng số $w_{j\varsigma}$, ngõ ra $a_\varsigma$ kèm $a_0 = -1$) và tầng xuất gồm $M$ nơ-ron chỉ số $\kappa \in \{1, \dots, M\}$ (trọng số $v_{\varsigma\kappa}$, ngõ ra $o_\kappa$, mục tiêu $t_\kappa$) dùng hàm Sigmoid $\beta = 1$:

1. **Pha 1 – lan truyền tiến (*Forward Pass*, truyền tín hiệu từ trái sang phải $\mathbf{x} \to \mathbf{a} \to \mathbf{o}$):**

$$h_\varsigma = \sum_{j=0}^{L} x_j w_{j\varsigma}, \quad a_\varsigma = \frac{1}{1 + e^{-h_\varsigma}}; \qquad h_{o\kappa} = \sum_{\varsigma=0}^{N_h} a_\varsigma v_{\varsigma\kappa}, \quad o_\kappa = \frac{1}{1 + e^{-h_{o\kappa}}}$$

2. **Pha 2 – lan truyền ngược sai số (*Backward Pass*, truyền đạo hàm lỗi từ phải sang trái $\boldsymbol{\delta}_o \to \boldsymbol{\delta}_h \to \Delta \mathbf{W}$):**
   - *Độ nhạy lỗi tại tầng xuất:* $\delta_o(\kappa) = \frac{\partial E}{\partial h_{o\kappa}} = (o_\kappa - t_\kappa) \cdot o_\kappa (1 - o_\kappa)$.
   - *Truyền ngược lỗi về tầng ẩn:* $\delta_h(\varsigma) = \frac{\partial E}{\partial h_\varsigma} = a_\varsigma (1 - a_\varsigma) \sum_{\kappa=1}^{M} v_{\varsigma\kappa} \, \delta_o(\kappa)$.
   - *Cập nhật trọng số cả hai tầng (tốc độ học $\lambda > 0$):*

$$v_{\varsigma\kappa} \leftarrow v_{\varsigma\kappa} - \lambda \, \delta_o(\kappa) \, a_\varsigma, \qquad w_{j\varsigma} \leftarrow w_{j\varsigma} - \lambda \, \delta_h(\varsigma) \, x_j$$

> [!NOTE]
> **Quy tắc Kinh nghiệm 10 Lần Trọng số Chống quá khớp (*rule of 10$\times$ weights*):**
> Khi thiết kế mạng MLP trên dữ liệu đặc trưng hữu hạn (chưa áp dụng điều chuẩn mạnh hay Data Augmentation), để mô hình khái quát hóa tốt mà không học thuộc lòng nhiễu, kích thước tập mẫu huấn luyện $N_{\mathrm{train}}$ thông thường cần lớn gấp **ít nhất $10$ lần tổng số lượng trọng số tự do** (bao gồm cả các trọng số nối với Bias ở mọi tầng) của mạng.

#### Ví dụ minh họa 8.3: Tính tay trọn vẹn 1 chu trình forward & back-propagation trên mạng MLP 2–2–1

Cho mẫu đặc trưng ảnh nhị phân $\mathbf{x} = [1, 0]^T$ ($x_0 = -1, x_1 = 1, x_2 = 0$) có nhãn đích $t_1 = 1$, tốc độ học $\lambda = 0.5$ trên mạng MLP 2–2–1 dùng Sigmoid ($\beta = 1$). Trọng số hiện tại:
- Tầng ẩn: Nơ-ron 1 có $[w_{01}, w_{11}, w_{21}] = [0.1, 0.4, -0.2]$; Nơ-ron 2 có $[w_{02}, w_{12}, w_{22}] = [-0.2, 0.2, 0.5]$.
- Tầng xuất ($a_0 = -1$): $[v_{01}, v_{11}, v_{21}] = [0.2, 0.5, -0.4]$.

1. **Lan truyền tiến (Forward Pass):**
   - $h_1 = (-1)(0.1) + (1)(0.4) + (0)(-0.2) = 0.3 \implies a_1 = \frac{1}{1 + e^{-0.3}} \approx 0.5744$.
   - $h_2 = (-1)(-0.2) + (1)(0.2) + (0)(0.5) = 0.4 \implies a_2 = \frac{1}{1 + e^{-0.4}} \approx 0.5987$.
   - $h_{o1} = (-1)(0.2) + (0.5744)(0.5) + (0.5987)(-0.4) = -0.1523 \implies o_1 = \frac{1}{1 + e^{0.1523}} \approx \mathbf{0.4620}$ (sai số ban đầu $E = \frac{1}{2}(0.4620 - 1)^2 \approx 0.1447$).
2. **Lan truyền ngược (Backward Pass):**
   - $\delta_o(1) = (0.4620 - 1) \times 0.4620 \times (1 - 0.4620) \approx \mathbf{-0.1337}$.
   - $\delta_h(1) = 0.5744(1 - 0.5744) \times (0.5)(-0.1337) \approx \mathbf{-0.0163}$.
   - $\delta_h(2) = 0.5987(1 - 0.5987) \times (-0.4)(-0.1337) \approx \mathbf{+0.0129}$.
3. **Cập nhật trọng số ($\lambda = 0.5$):**
   - Tầng xuất: $v_{01} \leftarrow 0.2 - 0.5(-0.1337)(-1) = \mathbf{0.1331}$; $\; v_{11} \leftarrow 0.5 - 0.5(-0.1337)(0.5744) = \mathbf{0.5384}$; $\; v_{21} \leftarrow -0.4 - 0.5(-0.1337)(0.5987) = \mathbf{-0.3600}$.
   - Nơ-ron ẩn 1: $w_{01} \leftarrow 0.0919,\; w_{11} \leftarrow 0.4082,\; w_{21} \leftarrow -0.2000$.
   - Nơ-ron ẩn 2: $w_{02} \leftarrow -0.1936,\; w_{12} \leftarrow 0.1936,\; w_{22} \leftarrow 0.5000$.
   *(Kiểm chứng: chạy lại Forward Pass với trọng số mới cho $o_1^{(\mathrm{new})} \approx 0.4875$, tiến gần hơn về đích $t_1 = 1$ và giảm lỗi $E$ xuống $0.1313$!).*

---

## 8.5. Từ mạng nông (shallow NN) đến mạng nơ-ron sâu (deep neural networks)

Các mạng chỉ có $1\text{–}2$ lớp ẩn được gọi là **mạng nơ-ron nông (*shallow neural networks*)**; các kiến trúc xếp chồng nhiều lớp ẩn liên tiếp gọi là **mạng nơ-ron sâu (*deep neural networks – DNN*)**. Suốt thập niên 1990, việc huấn luyện trực tiếp mạng sâu nhiều tầng bằng Back-propagation truyền thống gặp bế tắc lớn do **Hiện tượng Triệt tiêu Đạo hàm (*vanishing gradient*)**:
- Với hàm Sigmoid ($\beta = 1$), đạo hàm bị chặn nghiêm ngặt bởi $a_\varsigma(1 - a_\varsigma) \leq \frac{1}{4} = 0.25$ (Hình 8.4b). Khi nhân dây chuyền ngược qua $K = 10$ lớp ẩn, biên độ tín hiệu lỗi $\delta_h$ truyền tới lớp đầu tiên bị co nhỏ theo cấp số nhân $(0.25)^{10} \approx 9.5 \times 10^{-7} \approx 0$! Hệ quả là các tầng đầu tiên — nơi chịu trách nhiệm trích xuất đặc trưng cơ sở từ ảnh — gần như ngừng cập nhật trọng số.

**Các cột mốc đột phá khai sinh kỷ nguyên học sâu hiện đại:**
1. **Tiền huấn luyện không giám sát từng lớp (*Layer-wise Unsupervised Pre-training* – Hinton et al., 2006):** Huấn luyện tuần tự từng tầng ẩn bằng các mô hình không giám sát như **Autoencoder** (mạng MLP thắt cổ chai đặt mục tiêu tái tạo chính đầu vào $\mathbf{t} = \mathbf{x}$, hoạt động như một *PCA phi tuyến* nén ảnh và khử nhiễu) hoặc *Restricted Boltzmann Machine (RBM)* để khởi tạo trọng số thông minh trước khi tinh chỉnh có giám sát (*supervised fine-tuning*) toàn mạng.
2. **Sự kết hợp của Hàm kích hoạt ReLU, Khởi tạo chuẩn (Xavier/He), Chuẩn hóa lô (Batch Normalization) và Tăng tốc GPU:** Cho phép huấn luyện trực tiếp các mạng sâu hàng trăm tầng từ đầu với đạo hàm ổn định xuyên suốt toàn mạng.

---

## 8.6. Cầu nối sang thị giác máy tính hiện đại: Mạng nơ-ron tích chập (CNN)

Khi áp dụng trực tiếp mạng kết nối đầy đủ **MLP** lên ảnh độ phân giải trung bình, hai nhược điểm cấu trúc xuất hiện ngay lập tức:
1. **Phá vỡ cấu trúc hình học không gian 2D:** Việc duỗi phẳng (*flatten*) ma trận ảnh $H \times W$ thành vector 1D đánh mất hoàn toàn mối quan hệ láng giềng trên – dưới – trái – phải giữa các điểm ảnh.
2. **Bùng nổ số lượng tham số:** Một ảnh màu nhỏ $224 \times 224 \times 3$ ($150\,528$ giá trị) chỉ nối vào **một tầng ẩn $1\,000$ nơ-ron** đã tiêu tốn hơn **150 triệu trọng số** — tiêu tốn rất nhiều bộ nhớ và chắc chắn gây Overfitting nặng nếu thiếu hàng tỷ ảnh!

**Mạng nơ-ron tích chập (*Convolutional Neural Networks – CNN*, LeCun et al.)** giải quyết triệt để cả hai vấn đề trên bằng cách **hợp nhất trực tiếp Phép tích chập 2D của Chương 3 vào bên trong kiến trúc mạng nơ-ron huấn luyện bằng Back-propagation** (Hình 8.5):

![Kiến trúc tổng thể mạng nơ-ron tích chập CNN học biểu diễn đầu-cuối](figures/fig_ch8_cnn_pipeline.png)

*Hình 8.5: Kiến trúc mạng nơ-ron tích chập (CNN) khép kín toàn bộ mạch kiến thức của giáo trình: kế thừa phép tích chập 2D (Chương 3) với các Kernel được học tự động để thay thế bộ đặc trưng thủ công (Chương 4), nối tiếp vào khối phân loại MLP/Softmax ở đầu ra.*

Ba nguyên lý thiết kế cốt lõi làm nên sức mạnh của CNN:

1. **Tầng tích chập (*convolutional layer – `Conv2D`*) với kết nối cục bộ và chia sẻ trọng số (*weight sharing*):**
   Thay vì cố định trọng số mặt nạ bằng tay như bộ lọc Sobel hay Gaussian ở Chương 3, mỗi bộ lọc Kernel kích thước nhỏ $K \times K \times C_{\mathrm{in}}$ (ví dụ $3 \times 3$) chứa các **trọng số học được** trượt khắp bức ảnh (với *Padding* $p$ và *Stride* $s$ tuân theo đúng công thức kích thước đầu ra ở Mục 3.1.2) để sinh ra một **bản đồ đặc trưng (*feature MAP*)** đi qua hàm kích hoạt **ReLU**. Với $F$ bộ lọc $3 \times 3 \times 1$, tầng tích chập đầu tiên chỉ tốn đúng $F \times (3 \times 3 + 1) = 10F$ tham số (với $F = 32$ chỉ có **$320$ trọng số** — ít hơn hàng trăm lần so với MLP!), bất kể ảnh đầu vào lớn đến đâu!
2. **Tầng gộp giảm mẫu (*pooling layer – `MaxPool2D` / `AvgPool2D`*) tạo tính bất biến dịch chuyển cục bộ:**
   Đặt xen kẽ sau các khối tích chập (thường dùng cửa sổ $2 \times 2$, bước trượt $s = 2$) để giữ lại đáp ứng cực đại trong từng ô con, giúp giảm một nửa kích thước không gian $(H, W)$, mở rộng vùng cảm nhận (*receptive field*) và giúp đặc trưng bất biến khi vật thể xê dịch nhẹ vài pixel.
3. **Sự Phân cấp đặc trưng Tự động (*hierarchical feature learning*):**
   Thực nghiệm trực quan hóa trọng số CNN cho thấy: các tầng `Conv` đầu tiên tự động hội tụ thành các bộ dò **cạnh định hướng và màu sắc** (tương tự Sobel/Canny/Gabor); các tầng giữa kết hợp cạnh thành **vân kết cấu và góc bộ phận** (tương tự LBP/HOG/SIFT); và các tầng sâu nhất tổng hợp thành biểu diễn ngữ nghĩa toàn bộ đối tượng trước khi đưa qua tầng `Flatten` + `Fully-Connected` + `Softmax` để phân lớp.

---

## 8.7. Thực hành lập trình Python: Huấn luyện perceptron, MLP và CNN cơ bản

```python
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import classification_report

# 1. Tải bộ dữ liệu ảnh chữ số viết tay mức xám 8x8 (64 chiều, 10 lớp từ 0..9)
digits = load_digits()
X_train, X_test, y_train, y_test = train_test_split(
    digits.data, digits.target, test_size=0.2, stratify=digits.target, random_state=42
)

# 2. Chuẩn hóa thống kê Whitening / Z-score (trung bình 0, phương sai 1)
scaler = StandardScaler()
X_train_std = scaler.fit_transform(X_train)
X_test_std  = scaler.transform(X_test)

# 3. Huấn luyện mạng Multi-Layer Perceptron 2 tầng ẩn (128 -> 64 nơ-ron) với hàm kích hoạt ReLU
#    sử dụng Mini-batch Gradient Descent (batch_size=32) và điều chuẩn L2 (alpha=1e-3)
mlp = MLPClassifier(
    hidden_layer_sizes=(128, 64),
    activation="relu",
    solver="adam",
    alpha=1e-3,
    batch_size=32,
    max_iter=100,
    random_state=42
)
mlp.fit(X_train_std, y_train)

print("Kết quả đánh giá mạng MLP trên tập Test ảnh chữ số viết tay:")
print(classification_report(y_test, mlp.predict(X_test_std), digits=4))
```

---

## 8.8. Câu hỏi ôn tập và bài tập Chương 8

*(Đáp án và hướng dẫn giải chi tiết được trình bày tại **Phụ lục A – Mục A.8**).*

### Phần A: Câu hỏi lý thuyết và tư duy thiết kế kiến trúc mạng

- **Câu 8.1 (Vai trò của bias tại gốc tọa độ):** Giải thích tại sao nếu bỏ ngõ vào `bias` khỏi mạng Perceptron thì siêu phẳng quyết định luôn đi qua gốc tọa độ. Chuyện gì xảy ra với công thức cập nhật $\mathbf{W} \leftarrow \mathbf{W} - \lambda(o - t)\mathbf{x}$ khi mẫu đầu vào là điểm gốc $\mathbf{x} = (0, 0)$ bị dự đoán sai ($o = 1$ trong khi $t = 0$)?
- **Câu 8.2 (Chứng minh đạo hàm Sigmoid và vanishing gradient):** Chứng minh rằng với hàm Sigmoid $a = g(h) = \frac{1}{1 + e^{-\beta h}}$, đạo hàm theo $h$ viết gọn được qua chính $a$ là $g'(h) = \beta \cdot a(1 - a)$. Tìm giá trị cực đại của $g'(h)$ khi $\beta = 1$ và định lượng mức suy giảm biên độ gradient khi truyền ngược qua 10 tầng Sigmoid liên tiếp.
- **Câu 8.3 (Đếm trọng số MLP vs. CNN và quy tắc 10$\times$ trọng số trên ảnh $28 \times 28$):**
  1. Một hệ thống nhận dạng chữ số viết tay MNIST nhận ảnh xám $28 \times 28$ pixels (duỗi phẳng thành $L = 784$ chiều) đưa vào mạng **MLP** có 1 Hidden Layer gồm $N_h = 100$ nơ-ron và 1 Output Layer gồm $M = 10$ nơ-ron. Hãy tính **tổng số trọng số** (tính cả trọng số nối với `bias` ở mỗi tầng) và ước lượng số lượng ảnh huấn luyện tối thiểu theo quy tắc thực nghiệm $10\times$ trọng số.
  2. Nếu thay tầng ẩn đầu tiên bằng một tầng tích chập **`Conv2D`** gồm $32$ bộ lọc kích thước $3 \times 3 \times 1$ (có bias cho mỗi bộ lọc, `SAME` padding, stride $1$), tầng tích chập này có bao nhiêu trọng số và kích thước tensor Feature Map đầu ra của nó là bao nhiêu? So sánh số trọng số với tầng ẩn MLP ở câu (1).

### Phần B: Bài tập tính toán từng bước

- **Bài 8.1 (Huấn luyện perceptron học cổng AND và suy diễn nhanh cổng NAND):** Cho 4 điểm 2D $(0,0), (0,1), (1,0), (1,1)$ với vector mở rộng $\mathbf{x} = [-1, x_1, x_2]^T$ ($\text{bias} = -1$) và hàm kích hoạt $g(h) = \mathbb{I}[h > 0]$.
  1. Từ trọng số khởi tạo $\mathbf{W}^{(0)} = [w_0, w_1, w_2]^T = [0.1,\; 0.3,\; -0.1]^T$ và tốc độ học $\lambda = 0.25$, trình bày chi tiết từng bước tính $h$, ngõ ra $o$ và cập nhật trọng số qua **2 Epoch đầu tiên** (Online Learning theo thứ tự $(0,0) \to (0,1) \to (1,0) \to (1,1)$) để học hàm **AND** ($t = 1$ duy nhất tại $(1,1)$).
  2. Giả sử một mạng Perceptron hội tụ cho cổng AND có $\mathbf{W}_{\mathrm{AND}} = [0.3, 0.2, 0.2]^T$. Viết phương trình đường thẳng phân cách và chỉ ra cách biến đổi đại số trực tiếp từ $\mathbf{W}_{\mathrm{AND}}$ sang $\mathbf{W}_{\mathrm{NAND}}$ cho cổng **NAND** mà không cần huấn luyện lại.

- **Bài 8.2 (Giải bài toán phi tuyến XNOR bằng biến đổi đặc trưng và mạng MLP):** Cổng logic **XNOR** xuất $t = 1$ khi $x_1 = x_2$ (tại $(0,0)$ và $(1,1)$) và xuất $t = 0$ khi $x_1 \neq x_2$ (tại $(0,1)$ và $(1,0)$):
  1. Giải thích tại sao Perceptron 1 lớp không thể phân loại đúng cả 4 điểm của cổng XNOR.
  2. Dùng phép biến đổi đặc trưng 1D $z = |x_1 - x_2|$, hãy tìm bộ trọng số $(w_0, w_1)$ của một Perceptron 1 ngõ vào $z$ (kèm $x_0 = -1$) phân loại đúng cổng XNOR.
  3. Trên mạng MLP 2 lớp ở Hình 8.3, giữ nguyên trọng số hai nơ-ron tầng ẩn $(N_1, N_2)$ và chỉ thiết kế lại bộ trọng số $(w_{03}, w_{13}, w_{23})$ của nơ-ron xuất $N_3$ để mạng thực hiện đúng cổng **XNOR**. Lập bảng kiểm chứng cả 4 trạng thái đầu vào.

- **Bài 8.3 (Tính toán chu trình forward & back-propagation kiểm định sản phẩm với MLP 2–2–1):** Trong hệ thống phân loại bề mặt sản phẩm thành 2 lớp: Đạt ($t = 1$) và Lỗi ($t = 0$), một mẫu ảnh lỗi ($t_1 = 0$) trích xuất được 2 đặc trưng: Độ tương phản chuẩn hóa $x_1 = 0.8$ và Độ đồng nhất $x_2 = 0.2$. Đưa mẫu này vào mạng MLP cấu trúc 2–2–1 (ngõ vào mở rộng $x_0 = -1, x_1 = 0.8, x_2 = 0.2$; các nơ-ron dùng Sigmoid $\beta = 1$; tầng ẩn kèm $a_0 = -1$; tốc độ học $\lambda = 0.4$) với bộ trọng số hiện tại:
  - Nơ-ron ẩn 1: $w_{01} = 0.2,\; w_{11} = 0.5,\; w_{21} = -0.5$.
  - Nơ-ron ẩn 2: $w_{02} = -0.1,\; w_{12} = -0.5,\; w_{22} = 0.5$.
  - Nơ-ron xuất 1: $v_{01} = 0.1,\; v_{11} = 0.6,\; v_{21} = -0.2$.
  1. Thực hiện **Forward Pass**: tính $h_1, a_1, h_2, a_2$ tại tầng ẩn và $h_{o1}, o_1$ tại tầng xuất (làm tròn 4 chữ số thập phân).
  2. Thực hiện **Backward Pass**: tính độ nhạy lỗi $\delta_o(1)$ tại tầng xuất và $\delta_h(1), \delta_h(2)$ tại tầng ẩn.
  3. Tính toàn bộ 9 trọng số mới của mạng sau 1 bước cập nhật.

---

# PHỤ LỤC A: ĐÁP ÁN VÀ HƯỚNG DẪN GIẢI CHI TIẾT BÀI TẬP CÁC CHƯƠNG

---

## A.1. Hướng dẫn giải Chương 1: Tổng quan và cơ sở toán học

### Gợi ý câu hỏi lý thuyết
- **Câu 1.1:** xử lý ảnh số biến đổi ảnh thành ảnh chất lượng cao hơn (ví dụ: khử nhiễu sương mù, cân bằng CLAHE trên ảnh camera hành trình); thị giác máy tính suy luận ngữ nghĩa từ ảnh để ra quyết định (ví dụ: nhận diện biển báo giới hạn tốc độ $60\text{ km/h}$ và phát tín hiệu giảm ga).
- **Câu 1.2:** Ảnh màu tự nhiên có cấu trúc không gian 3 chiều ($H \times W \times C$), video hoặc lô dữ liệu (*mini-batch*) trong mạng học sâu có cấu trúc 4–5 chiều ($B \times C \times H \times W$). Biểu diễn bằng **Tensor** bảo toàn trọn vẹn cấu trúc lân cận không gian – kênh màu và cho phép tính toán song song hàng loạt trên phần cứng GPU.
- **Câu 1.3:** **Sampling** rời rạc hóa tọa độ không gian $(x, y)$ quyết định độ phân giải pixel (lấy mẫu thưa gây vỡ hạt khối / *spatial aliasing*); **Quantization** rời rạc hóa biên độ sáng quyết định độ sâu bit màu (lượng tử hóa thô gây vân bậc thang giả *false contouring*).
- **Câu 1.4:** Các **vector riêng** chỉ ra các trục phương chính bất biến hướng dưới phép biến đổi $\mathbf{A}$, còn **giá trị riêng** $\lambda$ cho biết hệ số kéo giãn/co rút biên độ dọc theo các trục chính đó.

### Lời giải bài tập tính toán
- **Bài 1.1:** Với $\mathbf{a} = [2, 4]^T,\; \mathbf{b} = [1, 3]^T$:
  - Tổng vector: $\mathbf{a} + \mathbf{b} = [2+1,\; 4+3]^T = [\mathbf{3,\; 7}]^T$.
  - Tích vô hướng: $\mathbf{a} \cdot \mathbf{b} = 2(1) + 4(3) = 2 + 12 = \mathbf{14}$.
  - Độ dài chuẩn $L_2$: $\|\mathbf{a}\|_2 = \sqrt{2^2 + 4^2} = \sqrt{20} \approx 4.4721$; $\|\mathbf{b}\|_2 = \sqrt{1^2 + 3^2} = \sqrt{10} \approx 3.1623$.
  - Góc giữa hai vector: $\cos\theta = \frac{14}{\sqrt{20}\sqrt{10}} = \frac{14}{10\sqrt{2}} \approx 0.98995 \implies \theta \approx \mathbf{8.13^\circ}$.
- **Bài 1.2:** Tổng 9 phần tử của $\mathbf{M}$ là $100 + 50 + 150 + 200 + 0 + 255 + 120 + 80 + 40 = 995$.
  - Cường độ trung bình: $\mu = \frac{995}{9} \approx \mathbf{110.56}$; cực tiểu $I_{\min} = \mathbf{0}$; cực đại $I_{\max} = \mathbf{255}$.
  - Phương sai quần thể pixel của vùng ảnh: $\sigma^2 = \frac{1}{9}\sum_{i,j}(M_{ij} - 110.56)^2 \approx \mathbf{5\,824.69}$ ($\sigma \approx 76.32$).
- **Bài 1.3 (Định lý Bayes):**
  - Xác suất biên quan sát thấy tai nhọn:
    $P(\text{Tai nhọn}) = P(\text{Tai nhọn}\mid\text{Mèo})P(\text{Mèo}) + P(\text{Tai nhọn}\mid\text{Chó})P(\text{Chó}) = (0.80)(0.60) + (0.30)(0.40) = 0.48 + 0.12 = \mathbf{0.60}$.
  - Xác suất hậu nghiệm đối tượng là Mèo:
    $P(\text{Mèo}\mid\text{Tai nhọn}) = \frac{0.80 \times 0.60}{0.60} = \frac{0.48}{0.60} = \mathbf{0.80}$ ($80\%$).
- **Bài 1.4 (MLE cho Gaussian):** Với $\mathcal{D} = [0.8, 0.9, 1.0, 0.8, 1.0]$ ($I = 5$):
  - Kỳ vọng hợp lý cực đại: $\hat{\mu}_{\mathrm{ML}} = \frac{0.8 + 0.9 + 1.0 + 0.8 + 1.0}{5} = \frac{4.5}{5} = \mathbf{0.90}$.
  - Phương sai MLE: $\hat{\sigma}^2_{\mathrm{ML}} = \frac{1}{5}\big[(-0.1)^2 + 0^2 + 0.1^2 + (-0.1)^2 + 0.1^2\big] = \frac{0.04}{5} = \mathbf{0.008}$ (trong khi phương sai mẫu không chệch chia cho $I-1 = 4$ là $s^2 = \frac{0.04}{4} = \mathbf{0.010}$).
- **Bài 1.5 (MLE vs. MAP categorical – Dirichlet):** Trong $I = 10$ nhãn có $N_{\text{Mèo}} = 6,\; N_{\text{Chó}} = 2,\; N_{\text{Chim}} = 2$:
  1. Ước lượng MLE: $\hat{\boldsymbol{\lambda}}_{\mathrm{ML}} = \left[\frac{6}{10},\; \frac{2}{10},\; \frac{2}{10}\right]^T = [\mathbf{0.60,\; 0.20,\; 0.20}]^T$.
  2. Ước lượng MAP với tiền nghiệm $\alpha_1 = \alpha_2 = \alpha_3 = 3$ (mẫu số chung $\sum_{j=1}^3 (N_j + \alpha_j - 1) = 10 + 9 - 3 = 16$):
     $\hat{\lambda}_{\text{Mèo,MAP}} = \frac{6 + 3 - 1}{16} = \frac{8}{16} = 0.50$; $\hat{\lambda}_{\text{Chó,MAP}} = \hat{\lambda}_{\text{Chim,MAP}} = \frac{2 + 3 - 1}{16} = \frac{4}{16} = 0.25 \implies \hat{\boldsymbol{\lambda}}_{\mathrm{MAP}} = [\mathbf{0.50,\; 0.25,\; 0.25}]^T$.
     *Nhận xét:* Tiền nghiệm Dirichlet đối xứng ($\alpha_k = 3$ đóng vai trò cộng thêm $2$ mẫu đếm ảo cho mỗi lớp) đã kéo ước lượng thực nghiệm dịu bớt về phía phân bố đều $[1/3, 1/3, 1/3]$, chống quá khớp hiệu quả khi số mẫu quan sát còn nhỏ.

---

## A.2. Hướng dẫn giải Chương 2: Không gian màu, toán tử điểm ảnh & biến đổi hình học

- **Bài 2.1 (Histogram equalization $4 \times 4,\; L = 8$):**
  - Thống kê tần suất trên $N = 16$ pixels: $n_1 = 4,\; n_2 = 4,\; n_4 = 4,\; n_5 = 4$; các mức $0, 3, 6, 7$ có $n_k = 0$.
  - Xác suất: $P(1) = P(2) = P(4) = P(5) = \frac{4}{16} = 0.25$.
  - Tích lũy $\operatorname{CDF}(k)$: $\operatorname{CDF}(0) = 0$; $\operatorname{CDF}(1) = 0.25$; $\operatorname{CDF}(2) = 0.50$; $\operatorname{CDF}(3) = 0.50$; $\operatorname{CDF}(4) = 0.75$; $\operatorname{CDF}(5) = \operatorname{CDF}(6) = \operatorname{CDF}(7) = 1.00$.
  - Ánh xạ $s_k = \operatorname{round}(7 \times \operatorname{CDF}(k))$:
    - $r = 1 \implies s_1 = \operatorname{round}(7 \times 0.25) = \operatorname{round}(1.75) = \mathbf{2}$.
    - $r = 2 \implies s_2 = \operatorname{round}(7 \times 0.50) = \operatorname{round}(3.50) = \mathbf{4}$.
    - $r = 4 \implies s_4 = \operatorname{round}(7 \times 0.75) = \operatorname{round}(5.25) = \mathbf{5}$.
    - $r = 5 \implies s_5 = \operatorname{round}(7 \times 1.00) = \mathbf{7}$.
  - Ma trận cân bằng đầu ra: $\mathbf{I}_{\mathrm{eq}} = \begin{bmatrix} 2 & 2 & 4 & 4 \\ 2 & 2 & 4 & 4 \\ 5 & 5 & 7 & 7 \\ 5 & 5 & 7 & 7 \end{bmatrix}$.

- **Bài 2.2 (Toán tử điểm ảnh):**
  1. Biến đổi tuyến tính $g_1 = \operatorname{clip}(1.2 f + 50,\; 0,\; 255)$ (lưu ý $1.2 \times 180 + 50 = 266 \to 255$ và $1.2 \times 190 + 50 = 278 \to 255$) và hiệu chỉnh Gamma ($\gamma = 2 \implies g_2 = \operatorname{round}(255\sqrt{f/255})$):

$$\mathbf{g}_1 = \begin{bmatrix} 170 & 194 & 206 \\ 218 & 230 & 242 \\ 254 & 255 & 255 \end{bmatrix}, \qquad \mathbf{g}_2 = \begin{bmatrix} 160 & 175 & 182 \\ 189 & 196 & 202 \\ 208 & 214 & 220 \end{bmatrix}$$

  2. Kéo giãn tương phản $\mathbf{I}_c$ với $f_{\min} = 52,\; f_{\max} = 100$ ($f_{\max} - f_{\min} = 48$): $g = \operatorname{round}\left(\frac{f - 52}{48} \times 255\right)$:

$$\mathbf{I}_{\mathrm{stretch}} = \begin{bmatrix} 0 & 16 & 48 \\ 37 & 143 & 149 \\ 175 & 202 & 255 \end{bmatrix}$$

- **Bài 2.3 (Chuẩn hóa whitening 3 kênh RGB):**
  - Kênh $\mathbf{R}$: $\mu_R = \frac{100+150+200+250}{4} = 175.0$; $\sigma_R = \sqrt{\frac{(-75)^2+(-25)^2+25^2+75^2}{4}} = \sqrt{3125} \approx 55.9017$.
  - Kênh $\mathbf{G} = \mathbf{R} + 20 \implies \mu_G = 195.0,\; \sigma_G = \sqrt{3125} \approx 55.9017$.
  - Kênh $\mathbf{B} = \mathbf{R} + 30 \implies \mu_B = 205.0,\; \sigma_B = \sqrt{3125} \approx 55.9017$.
  - Do ba kênh chỉ lệch nhau một hằng số tịnh tiến cộng tính, sau phép làm trắng $\mathbf{g} = (\mathbf{f} - \mu)/\sigma$, **cả ba kênh đều hội tụ về cùng một ma trận chuẩn hóa duy nhất**:
    $\mathbf{g}_R = \mathbf{g}_G = \mathbf{g}_B = \begin{bmatrix} -1.3416 & -0.4472 \\ +0.4472 & +1.3416 \end{bmatrix}$, khử sạch hoàn toàn độ lệch ám màu giữa các kênh!

- **Bài 2.4 (Ma trận xoay $90^\circ$):**
  $\mathbf{R}(90^\circ) = \begin{bmatrix} \cos 90^\circ & -\sin 90^\circ \\ \sin 90^\circ & \cos 90^\circ \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$. Áp lên $P(4, 2)$ cho $P'(-2, 4)$. Trong hệ tọa độ Descartes (trục $Y$ hướng lên), vec-tơ từ góc phần tư I xoay ngược chiều kim đồng hồ sang góc phần tư II; nhưng trên hệ tọa độ màn hình OpenCV (trục $Y$ hướng xuống), việc giảm $x$ sang âm và tăng $y$ xuống dưới lại tương ứng với phép xoay **thuận chiều kim đồng hồ** $90^\circ$.

---

## A.3. Hướng dẫn giải Chương 3: Lọc không gian, miền tần số và khử nhiễu

- **Bài 3.1 (Làm sắc nét ảnh với zero padding $p = 1$):**
  - Tại $(2, 2)$ ($f = 70$, nằm hoàn toàn trong ảnh): $g(2,2) = 5(70) - (20 + 60 + 80 + 120) = 350 - 280 = \mathbf{70}$.
  - Tại $(3, 3)$ ($f = 130$, nằm hoàn toàn trong ảnh): $g(3,3) = 5(130) - (80 + 120 + 140 + 180) = 650 - 520 = \mathbf{130}$ *(do dải cường độ bên trong biến thiên tuyến tính bậc nhất nên đạo hàm bậc hai bằng $0$, giá trị giữ nguyên)*.
  - Tại góc biên $(5, 5)$ ($f = 250$, lân cận phải và dưới là $0$ do Zero Padding):
    $g_{\mathrm{raw}}(5,5) = 5(250) - (200 + 240 + 0 + 0) = 1250 - 440 = \mathbf{810} \xrightarrow{\text{clip}[0,255]} \mathbf{255}$.
    *Giải thích:* Hai biên giả giá trị $0$ tạo bước nhảy cường độ nhân tạo cực lớn ($250 \to 0$), làm bộ lọc đạo hàm bậc hai vọt biên giả (*border artifact*) tại rìa ảnh (khắc phục trong thực tế bằng `BORDER_REPLICATE` hoặc `BORDER_REFLECT`).

- **Bài 3.2 (Gaussian blur & Sobel trên ma trận $4 \times 4$):**
  1. Ma trận sau lọc Gaussian $3 \times 3$ (với Zero Padding $p = 1$):

$$\mathbf{G}_{\mathrm{blur}} = \begin{bmatrix} 38.75 & 63.75 & 80.62 & 68.75 \\ 63.75 & \mathbf{100.00} & \mathbf{123.75} & 105.62 \\ 80.62 & \mathbf{123.75} & \mathbf{150.00} & 126.25 \\ 68.75 & 105.62 & 126.25 & 104.38 \end{bmatrix}$$

  2. Tại vùng nội tâm $2 \times 2$ (tọa độ $(2,2), (2,3), (3,2), (3,3)$):
     - $\mathbf{G}_x = \begin{bmatrix} 180 & 200 \\ 200 & 220 \end{bmatrix}, \quad \mathbf{G}_y = \begin{bmatrix} -180 & -200 \\ -200 & -220 \end{bmatrix} \implies \mathbf{G} = \sqrt{\mathbf{G}_x^2 + \mathbf{G}_y^2} = \begin{bmatrix} \mathbf{254.56} & \mathbf{282.84} \\ \mathbf{282.84} & \mathbf{311.13} \end{bmatrix}$.

- **Bài 3.3 (So sánh khử đốm nhiễu muối $255$ trên nền $\approx 100$):**
  - (a) **Box Filter $3 \times 3$:** $\frac{98+100+102+99+255+101+100+98+102}{9} = \frac{1055}{9} \approx \mathbf{117.22}$ (bị lệch $+17.22$ mức xám do nhiễm giá trị $255$).
  - (b) **Gaussian Filter $3 \times 3$:** $\frac{1(98+102+100+102) + 2(100+99+101+98) + 4(255)}{16} = \frac{402 + 796 + 1020}{16} = \frac{2218}{16} \approx \mathbf{138.63}$ (bị lệch rất nặng $+38.63$ do trọng số cực đại đặt ngay tại tâm nhiễu).
  - (c) **Median Filter $3 \times 3$:** Dãy sắp xếp tăng dần `[98, 98, 99, 100, 100, 101, 102, 102, 255]` có phần tử trung vị thứ 5 đúng bằng **$\mathbf{100}$** (sai số bằng **$0$**, khôi phục hoàn hảo nền thực!).

---

## A.4. Hướng dẫn giải Chương 4: Trích xuất và mô tả đặc trưng

- **Câu 4.1:** Cả Ảnh A (bàn cờ) và Ảnh B (nửa đen nửa trắng) đều có đúng 50 pixel mức $0$ và 50 pixel mức $255$, nên cả hai cho **cùng một vector histogram** $\mathbf{h}_A = \mathbf{h}_B = [50,\; 50]^T$. Nếu dùng Histogram toàn cục nhận diện mặt người, mô hình không phân biệt được ảnh khuôn mặt thật với một bức ảnh nhiễu xáo trộn ngẫu nhiên có cùng tỷ lệ màu da/tóc.
- **Câu 4.2:** Đạo hàm rời rạc $G_x \approx I(x+1) - I(x-1)$ tính hiệu số trực tiếp giữa các pixel sát nhau. Một hạt nhiễu muối ($255$) nằm trên nền tối ($20$) tạo bước nhảy $|255 - 20| = 235$ lớn hơn cả biên vật thể thật, khiến bản đồ Gradient xuất hiện dày đặc các đường biên giả bao quanh từng hạt nhiễu nếu không lọc trơn Gaussian trước.
- **Câu 4.3:** (1) Các Block gối lấp trong HOG giúp mỗi Cell đóng góp nhiều lần vào vector cuối với các hệ số chuẩn hóa tương phản cục bộ khác nhau từ các hướng lân cận, tránh mất liên tục tại ranh giới khối; (2) Trong SIFT, chuỗi lọc Gaussian đa Octave mô phỏng việc nhìn vật thể ở mọi khoảng cách xa – gần để tìm kích thước đặc trưng $\sigma$ bất biến tỷ lệ, còn việc xoay cửa sổ $16 \times 16$ theo hướng chính $\theta_{\mathrm{main}}$ đưa mọi phiên bản bị xoay của vật thể về cùng một hệ quy chiếu góc chuẩn.

- **Bài 4.1 (Histogram):**
  1. Đếm trên vùng $5 \times 4$: Bin 1 $[0,63]$ gồm $\{15, 55, 30, 63, 10, 40, 25, 20, 5, 45\} \to \mathbf{10}$; Bin 2 $[64,127]$ gồm $\{120, 110\} \to \mathbf{2}$; Bin 3 $[128,191]$ gồm $\{135, 150, 128\} \to \mathbf{3}$; Bin 4 $[192,255]$ gồm $\{210, 250, 235, 245, 205\} \to \mathbf{5} \implies \mathbf{h} = [\mathbf{10,\; 2,\; 3,\; 5}]^T$.
  2. Trên ảnh màu $2 \times 2$: $\mathbf{h}_R = [2, 2]$, $\mathbf{h}_G = [3, 1]$, $\mathbf{h}_B = [0, 4] \implies$ Ghép nối thành vector 6 chiều: $\mathbf{h}_{\mathrm{RGB}} = [\mathbf{2,\; 2,\; 3,\; 1,\; 0,\; 4}]^T$.

- **Bài 4.2 (LBP):**
  1. So sánh 8 lân cận theo chiều kim đồng hồ từ góc trên-trái với tâm $50$: $75(\ge)\to 1,\; 90(\ge)\to 1,\; 80(\ge)\to 1,\; 100(\ge)\to 1,\; 60(\ge)\to 1,\; 30(<)\to 0,\; 25(<)\to 0,\; 40(<)\to 0 \implies$ Chuỗi `(11111000)_2` $= 128+64+32+16+8 = \mathbf{248}$.
  2. Phân loại Uniform ($U \leq 2$): (a) `00011110` có $U = 2 \to$ **Uniform**; (b) `11001100` có $U = 4 \to$ **Non-uniform**; (c) `00000000` có $U = 0 \to$ **Uniform**; (d) `10101011` có $U = 6 \to$ **Non-uniform**.
  3. Với `10011100`, dịch vòng đưa cụm bốn bit `1` liền kề (`1111`) về cuối phải thu được giá trị cực tiểu `(00001111)_2` $= \mathbf{15}$.
  4. Cả $\mathbf{A}$ (tâm $110$) và $\mathbf{B} = \mathbf{A} + 50$ (tâm $160$) đều cho cùng chuỗi nhị phân `(01110000)_2` $= \mathbf{112}$, chứng minh LBP bất biến hoàn toàn với độ dịch sáng cộng tính.
  5. Chuẩn hóa ma trận $5 \times 4$ về 10 bin $\operatorname{LBP}_{8,1}^{riu2}$ (lưu ý `30 = 00011110` $\to 15$; `192 = 11000000` $\to 3$; `28 = 00011100` $\to 7$; còn `140 = 10001100` có $U=4 \to 200$ và `95 = 01011111` có $U=4 \to 200$):
     Ma trận chuẩn hóa là $\begin{bmatrix} 7 & 15 & 127 & 31 \\ 3 & 255 & 3 & 15 \\ 63 & 1 & 200 & 7 \\ 255 & 15 & 31 & 127 \\ 0 & 200 & 63 & 7 \end{bmatrix}$. Vector histogram 10 chiều theo thứ tự `[0, 1, 3, 7, 15, 31, 63, 127, 255, 200]` là: **$[1,\; 1,\; 2,\; 3,\; 3,\; 2,\; 2,\; 2,\; 2,\; 2]^T$**.

- **Bài 4.3 (Canny):**
  1. Vùng $3 \times 3$ tâm $70$ là $\begin{bmatrix} 10 & 50 & 60 \\ 80 & 70 & 80 \\ 80 & 80 & 90 \end{bmatrix}$:
     $G_x = (-10 + 60) + (-160 + 160) + (-80 + 90) = \mathbf{60}$;
     $G_y = (-10 - 100 - 60) + (80 + 160 + 90) = -170 + 330 = \mathbf{160}$.
     Biên độ $G_{\mathrm{mag}} = \sqrt{60^2 + 160^2} = \sqrt{29\,200} \approx \mathbf{170.88}$; góc $\theta = \arctan(160/60) \approx \mathbf{69.44^\circ}$ (lượng tử hóa về hướng $90^\circ$).
  2. Điểm tâm $120$ có hướng $45^\circ$ (đường chéo dưới-trái $115$ lên trên-phải $130$). Vì $120 < 130$, tâm không phải cực đại cục bộ $\implies$ **bị loại bỏ (gán bằng $0$)**.
  3. Phân ngưỡng $\mathbf{I}_{\mathrm{nms}}$ với $T_{\mathrm{low}} = 100,\; T_{\mathrm{high}} = 150$:
     - *cạnh mạnh ($>150$):* $(1,2)=210,\; (2,3)=180,\; (4,4)=200$.
     - *bị loại ($\le 100$):* $(3,2)=90$.
     - *cạnh yếu ($100 < v \le 150$):* $(2,2)=130$ (kề cạnh mạnh $210$ và $180 \to$ giữ); $(3,3)=140$ (kề cạnh mạnh $180$ và $200 \to$ giữ); $(4,3)=110$ (kề cạnh mạnh $200 \to$ giữ).
     - Bản đồ biên cuối cùng: $\mathbf{I}_{\mathrm{edge}} = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.

- **Bài 4.4 (HOG):**
  1. Với cửa sổ $128 \times 128$, Cell $16 \times 16 \implies 8 \times 8$ cells $\implies (8-1) \times (8-1) = 49$ blocks $\implies 49 \times (4 \times 9) = \mathbf{1\,764}$ chiều. Nếu giảm Cell xuống $8 \times 8 \implies 16 \times 16$ cells $\implies 15 \times 15 = 225$ blocks $\implies 225 \times 36 = \mathbf{8\,100}$ chiều (tăng mạnh độ chi tiết không gian nhưng tốn gấp $4.59$ lần bộ nhớ).
  2. $\|\mathbf{v}_1\|_2 = \sqrt{9 + 16 + 0 + 144} = 13 \implies \mathbf{v}_{1,\mathrm{norm}} = [3/13,\; 4/13,\; 0,\; 12/13]^T$. Với $\mathbf{v}_2 = 2\mathbf{v}_1$, $\|\mathbf{v}_2\|_2 = 26 \implies \mathbf{v}_{2,\mathrm{norm}} = [6/26,\; 8/26,\; 0,\; 24/26]^T \equiv \mathbf{v}_{1,\mathrm{norm}}$ (bất biến tuyệt đối với phép nhân độ sáng).
  3. Ma trận biên độ làm tròn nguyên $\mathbf{G}_{\mathrm{mag}} = \begin{bmatrix} 137 & 88 & 59 \\ 92 & 198 & 241 \\ 115 & 341 & 337 \end{bmatrix}$ và hướng không dấu $\mathbf{G}_{\mathrm{dir}} = \begin{bmatrix} 0^\circ & 117^\circ & 93^\circ \\ 46^\circ & 31^\circ & 64^\circ \\ 34^\circ & 32^\circ & 55^\circ \end{bmatrix}$. Tổng hợp nội suy tuyến tính vào 9 bin (`0, 20, 40, 60, 80, 100, 120, 140, 160` độ) thu được vector HOG:
     **$[137.00,\; 260.00,\; 542.65,\; 473.15,\; 68.85,\; 51.55,\; 74.80,\; 0.00,\; 0.00]^T$** (tổng $= 1\,608$).

- **Bài 4.5 (Harris corner):**
  1. $\sum h^2 = 6 \times 100 = 600$, $\sum v^2 = 6 \times 100 = 600$, $\sum hv = 100 + 0 - 100 + 0 + 0 + 0 - 100 + 0 + 100 = 0 \implies \mathbf{S} = \begin{bmatrix} 600 & 0 \\ 0 & 600 \end{bmatrix}$. Đáp ứng $c = (600 \times 600) - 0.05(1200)^2 = 360\,000 - 72\,000 = \mathbf{288\,000} \gg 0$ ($\lambda_1 = \lambda_2 = 600$ lớn đều theo cả hai trục $\implies$ **điểm góc lý tưởng**).
  2. Nhân trọng số Gaussian phần tử-theo-phần tử: $S_{11} = \sum W_{mn} h_{mn}^2 = 0.05(80) + 0.10(180) + 0.40(100) = 4 + 18 + 40 = \mathbf{62}$; $S_{22} = 0.05(40) + 0.10(80) + 0.40(60) = 2 + 8 + 24 = \mathbf{34}$; $S_{12} = 0.05(20) + 0.10(40) + 0.40(30) = 1 + 4 + 12 = \mathbf{17} \implies \mathbf{S} = \begin{bmatrix} 62 & 17 \\ 17 & 34 \end{bmatrix}$.
  3. Với $\mathbf{S} = \begin{bmatrix} 800 & 0 \\ 0 & 50 \end{bmatrix}$, hai trị riêng nằm ngay trên đường chéo: $\lambda_1 = 800 \gg \lambda_2 = 50$. Đáp ứng $c = 800(50) - 0.05(850)^2 = 40\,000 - 36\,125 = +3\,875$ nhỏ và tỷ số $\lambda_1 / \lambda_2 = 16 \gg 1$ cho thấy biến thiên chủ yếu tập trung dọc trục ngang $\implies$ cấu trúc thiên mạnh về **biên cạnh đứng (*edge*)**.

- **Bài 4.6 (SIFT):**
  1. Nội suy 8 hướng ($\Delta\theta = 45^\circ$):
     - Pixel A ($100, 25^\circ \in [0^\circ, 45^\circ]$): Bin $0^\circ$ nhận $100 \times \frac{20}{45} \approx \mathbf{44.44}$; Bin $45^\circ$ nhận $100 \times \frac{25}{45} \approx \mathbf{55.56}$.
     - Pixel B ($60, 110^\circ \in [90^\circ, 135^\circ]$): Bin $90^\circ$ nhận $60 \times \frac{25}{45} \approx \mathbf{33.33}$; Bin $135^\circ$ nhận $60 \times \frac{20}{45} \approx \mathbf{26.67}$.
     - Pixel C ($80, 350^\circ \in [315^\circ, 360^\circ \equiv 0^\circ]$): Bin $315^\circ$ nhận $80 \times \frac{10}{45} \approx \mathbf{17.78}$; Bin $0^\circ$ nhận $80 \times \frac{35}{45} \approx \mathbf{62.22}$.
  2. Chuẩn hóa SIFT cho $\mathbf{v} = [25, 20, 5, 0, 0, 0, 0, 0]^T$:
     - (a) $\|\mathbf{v}\|_2 = \sqrt{625 + 400 + 25} = \sqrt{1050} \approx \mathbf{32.4037} \implies \tilde{\mathbf{v}} \approx [0.7715,\; 0.6172,\; 0.1543,\; 0, 0, 0, 0, 0]^T$.
     - (b) Cắt ngọn ở $0.2$: $\mathbf{v}_{\mathrm{clip}} = [0.2000,\; 0.2000,\; 0.1543,\; 0, 0, 0, 0, 0]^T$.
     - (c) Tái chuẩn hóa $L_2$: $\|\mathbf{v}_{\mathrm{clip}}\|_2 = \sqrt{0.04 + 0.04 + 0.02381} \approx 0.3222 \implies \hat{\mathbf{v}} \approx [\mathbf{0.6207,\; 0.6207,\; 0.4789,\; 0, 0, 0, 0, 0}]^T$.

---

## A.5. Hướng dẫn giải Chương 5: Học máy, gradient descent và hồi quy

- **Bài 5.1:** (1) Đọc ảnh, cắt ROI chuẩn kích thước, chuyển mức xám (hoặc giữ thêm kênh HSV nếu phân biệt màu gỗ/da); (2) Chọn **Uniform LBP Histogram** (59 chiều, hoặc *Spatial LBP*) vì Gỗ, Da và Vải khác biệt đặc trưng ở **kết cấu hạt/vân sợi bề mặt** và LBP bất biến với ánh sáng xưởng; (3) Ma trận $\mathbf{X} \in \mathbb{R}^{N \times d}$ có $N$ là tổng số mẫu ảnh thu thập và $d = 59$ là số chiều vector LBP; (4) Chọn $K$-NN với khoảng cách $\chi^2$, SVM (RBF Kernel) hoặc Random Forest; (5) Đầu ra là nhãn lớp rời rạc $y \in \{0:\text{Gỗ},\; 1:\text{Da},\; 2:\text{Vải}\}$ kèm độ tin cậy dự đoán.
- **Bài 5.2:** $\mathbf{X} = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix},\; \mathbf{y} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$ (ma trận vuông khả nghịch $\det(\mathbf{X}) = 1$). Giải hệ trực tiếp (hoặc qua $\mathbf{X}^T\mathbf{X} = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix},\; \mathbf{X}^T\mathbf{y} = \begin{bmatrix} 5 \\ 8 \end{bmatrix}$) thu được $\mathbf{w}^* = [\mathbf{1,\; 1}]^T$. Với ảnh mới $\mathbf{x}_{\mathrm{new}} = [2, 3]^T \implies \widehat{\Delta y} = 1(2) + 1(3) = \mathbf{5.0}$ pixels.
- **Bài 5.3:**
  1. $\frac{dJ(w)}{dw} = (w x - y) \cdot x$.
  2. Tại $w^{(0)} = 0.0,\; x = 2.0,\; y = 1.0$: đạo hàm bằng $(0 - 1)(2.0) = -2.0 \implies w^{(1)} = 0.0 - 0.1(-2.0) = \mathbf{0.20}$.
  3. Mất mát trước cập nhật: $J(0.0) = \frac{1}{2}(0 - 1)^2 = \mathbf{0.50}$. Mất mát sau cập nhật: $J(0.20) = \frac{1}{2}(0.2 \times 2.0 - 1.0)^2 = \frac{1}{2}(-0.6)^2 = \mathbf{0.18} < 0.50$ (giảm mạnh $64\%$ sai số chỉ sau 1 bước!).
- **Bài 5.4:**
  1. $\mathbf{X}^T\mathbf{X} = \begin{bmatrix} 5 & 10 \\ 10 & 20 \end{bmatrix} \implies \det(\mathbf{X}^T\mathbf{X}) = 5(20) - 10(10) = \mathbf{0}$ (suy biến do cột 2 gấp đôi cột 1, vô số nghiệm trên đường $w_1 + 2w_2 = 3$). Thêm Ridge $\lambda = 2$: $\mathbf{X}^T\mathbf{X} + 2\mathbf{I} = \begin{bmatrix} 7 & 10 \\ 10 & 22 \end{bmatrix}$ có $\det = 154 - 100 = \mathbf{54} > 0$ (khả nghịch!). Với $\mathbf{X}^T\mathbf{y} = [15, 30]^T$, nghiệm duy nhất là $\mathbf{w}^*_{\mathrm{Ridge}} = \frac{1}{54}\begin{bmatrix} 22 & -10 \\ -10 & 7 \end{bmatrix}\begin{bmatrix} 15 \\ 30 \end{bmatrix} = \frac{1}{54}\begin{bmatrix} 30 \\ 60 \end{bmatrix} = \left[\mathbf{\frac{5}{9},\; \frac{10}{9}}\right]^T \approx [0.5556,\; 1.1111]^T$.
  2. Nghiệm Lasso $[0, 0, 1.45, -0.82]^T$ chứng tỏ **nhóm kết cấu LBP $(x_3, x_4)$ quyết định độ nhám gỗ**, còn 2 bin màu sắc $(x_1, x_2)$ không mang thông tin phân biệt độ nhám nên đã bị chuẩn $L_1$ triệt tiêu hoàn toàn về $0$. Nếu dùng Ridge ($L_2$), mặt ràng buộc tròn trơn chỉ co nhỏ $(w_1, w_2)$ về giá trị rất bé gần $0$ chứ không ép về đúng $0$ tuyệt đối.
- **Bài 5.5:** Với $TP = 90,\; FN = 10,\; TN = 810,\; FP = 90$ ($N = 1000$):
  1. $\text{Accuracy} = \frac{90 + 810}{1000} = \mathbf{90.0\%}$; $\text{Precision} = \frac{90}{90 + 90} = \mathbf{50.0\%}$; $\text{Recall} = \frac{90}{90 + 10} = \mathbf{90.0\%}$; $\text{F1-Score} = \frac{2 \times 0.5 \times 0.9}{0.5 + 0.9} = \frac{0.9}{1.4} \approx \mathbf{64.29\%}$.
  2. Nhìn riêng `Accuracy = 90%` dễ lầm tưởng hệ thống xuất sắc, trong khi thực tế một mô hình rỗng luôn đoán *"Không có người"* cũng đã đạt sẵn $90\%$ Accuracy, và cứ 2 lần hệ thống báo phanh thì có tới 1 lần báo giả (`Precision = 50%`).
  3. Trong phanh tự động khẩn cấp ô tô, **lỗi bỏ sót người ($FN$) nguy hiểm tính mạng trực tiếp**, nên bắt buộc ưu tiên tối ưu **Recall** tiến sát $100\%$ (sau đó cải thiện đặc trưng để nâng Precision).
- **Bài 5.6:** (1) Mô hình rơi vào **Overfitting nghiêm trọng** (`Train Error = 0%` vs. `Val Error = 42%`) do hai nguyên nhân: tỷ số số chiều trên cỡ mẫu quá lớn ($d = 4095 \gg N = 300$ – lời nguyền số chiều) và cây quyết định không giới hạn độ sâu phân nhánh tới từng điểm nhiễu đơn lẻ. (2) Ba giải pháp: (a) Dùng **PCA** nén vector xuống $k \approx 30\text{–}50$ chiều giữ $95\%$ phương sai; (b) Dùng điều chuẩn **$L_1$ (Lasso / Logistic-$L_1$)** để lọc bỏ chiều dư thừa hoặc **$L_2$ (Linear SVM / Ridge)**; (c) Thay cây đơn lẻ bằng **Random Forest** (kèm giới hạn `max_depth`) và tăng cường dữ liệu ảnh (*data augmentation*).

---

## A.6. Hướng dẫn giải Chương 6: Các mô hình phân loại & bài tập tổng hợp

- **Bài 6.1 (1-NN Chi-square):**
  - $d_{\chi^2}(\mathbf{h}_{\mathrm{query}}, \mathbf{h}_A) = \frac{1}{2}\left[\frac{(12-18)^2}{12+18} + \frac{(8-2)^2}{8+2}\right] = \frac{1}{2}\left(\frac{36}{30} + \frac{36}{10}\right) = \frac{1}{2}(1.2 + 3.6) = \mathbf{2.40}$.
  - $d_{\chi^2}(\mathbf{h}_{\mathrm{query}}, \mathbf{h}_B) = \frac{1}{2}\left[\frac{(12-3)^2}{12+3} + \frac{(8-17)^2}{8+17}\right] = \frac{1}{2}\left(\frac{81}{15} + \frac{81}{25}\right) = \frac{1}{2}(5.4 + 3.24) = \mathbf{4.32}$.
  - Vì $2.40 < 4.32 \implies$ gán nhãn **sa mạc (Nhãn 0)**.

- **Bài 6.2 (Logistic regression & gradient descent 2D trên BCE):**
  1. $z = 1.5(1.0) + 2.0(1.5) - 3.5 = \mathbf{+1.0} \implies \hat{y} = \frac{1}{1 + e^{-1.0}} \approx \mathbf{0.7311}$ ($73.11\% \geq 0.5$) $\implies$ **Có người đi bộ**.
  2. Với $(x^{(1)}=0, y^{(1)}=0)$ và $(x^{(2)}=1, y^{(2)}=1)$, khởi tạo $w^{(0)}=0, b^{(0)}=0, \eta=0.5$:
     - (a) $z^{(1)} = z^{(2)} = 0 \implies \hat{y}^{(1)} = \hat{y}^{(2)} = 0.5 \implies J(0, 0) = -\ln(0.5) \approx \mathbf{0.6931}$.
     - (b) Sai số $e_1 = 0.5 - 0 = +0.5,\; e_2 = 0.5 - 1 = -0.5 \implies \frac{\partial J}{\partial w} = \frac{1}{2}[0.5(0) + (-0.5)(1)] = \mathbf{-0.25}$; $\frac{\partial J}{\partial b} = \frac{1}{2}(0.5 - 0.5) = \mathbf{0.0}$.
     - (c) Cập nhật: $w^{(1)} = 0 - 0.5(-0.25) = \mathbf{+0.125}$; $b^{(1)} = \mathbf{0.0}$.
     - (d) Kiểm chứng: $z^{(1)} = 0 \to \hat{y}^{(1)} = 0.5$ ($L_1 \approx 0.6931$); $z^{(2)} = 0.125 \to \hat{y}^{(2)} \approx 0.5312$ ($L_2 = -\ln(0.5312) \approx 0.6326$) $\implies J(0.125, 0) = \frac{0.6931 + 0.6326}{2} \approx \mathbf{0.6629} < 0.6931$ (chi phí giảm rõ rệt).

- **Bài 6.3 (SVM 2D):**
  1. $\mathbf{w} \propto (\mathbf{x}_2 - \mathbf{x}_1) = [2, 2]^T \implies w_1 = w_2$. Giải $6w_1 + b = 1$ và $2w_1 + b = -1 \implies 4w_1 = 2 \implies w_1 = w_2 = \mathbf{0.5},\; b = \mathbf{-2.0}$. Phương trình siêu phẳng: $0.5x_1 + 0.5x_2 - 2 = 0 \iff \mathbf{x_1 + x_2 - 4 = 0}$. Độ rộng lề: $\|\mathbf{w}\|_2 = \frac{\sqrt{2}}{2} \implies \gamma = \frac{2}{\sqrt{2}/2} = \mathbf{2\sqrt{2}} \approx 2.8284$.
  2. Tại $\mathbf{x}_3 = [5, 1]^T$: $f(\mathbf{x}_3) = 0.5(5) + 0.5(1) - 2 = \mathbf{+1.0}$. Điểm $\mathbf{x}_3$ nằm **chính xác trên mặt phẳng lề dương**, do đó về mặt hình học $\mathbf{x}_3$ cũng là một **Support Vector** của lớp $+1$.

- **Bài 6.4 (Decision tree entropy):** $H(\text{cha}) = -(0.5\log_2 0.5 + 0.5\log_2 0.5) = \mathbf{1.0\text{ bit}}$. Hai nhánh con thuần khiết hoàn toàn ($4:0$ và $0:4$) nên $H(\text{trái}) = H(\text{phải}) = \mathbf{0\text{ bit}} \implies \Delta H = 1.0 - 0 = \mathbf{1.0\text{ bit}}$ (phân tách hoàn hảo).

- **Bài 6.5 (Bài tập tổng hợp 1 – LBP + K-NN):**
  1. Vùng quanh tâm $50$ cho chuỗi bit theo chiều kim đồng hồ từ góc trên-trái: `(11011010)_2` $= 128 + 64 + 16 + 8 + 2 = \mathbf{218}$. Số lần chuyển bit vòng tròn là $U = 6 > 2 \implies$ **Non-uniform LBP**.
  2. Với $\mathbf{x}_{\mathrm{test}} = [9, 6, 3]^T$:
     - Khoảng cách $L_2$: $d_{L_2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_1) = \sqrt{14} \approx \mathbf{3.742}$; $d_{L_2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_2) = \sqrt{2} \approx \mathbf{1.414}$; $d_{L_2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_3) = \sqrt{114} \approx \mathbf{10.677}$.
     - Khoảng cách $\chi^2$: $d_{\chi^2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_1) = \frac{1}{2}\left(\frac{9}{21}+\frac{4}{10}+\frac{1}{5}\right) \approx \mathbf{0.514}$; $d_{\chi^2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_2) = \frac{1}{2}\left(\frac{1}{19}+0+\frac{1}{5}\right) \approx \mathbf{0.126}$; $d_{\chi^2}(\mathbf{x}_{\mathrm{test}}, \mathbf{x}_3) = \frac{1}{2}\left(\frac{49}{11}+\frac{1}{11}+\frac{64}{14}\right) \approx \mathbf{4.558}$.
     - Cả **1-NN** (gần $\mathbf{x}_2$ nhất) và **3-NN** ($2$ phiếu Nhãn 0, $1$ phiếu Nhãn 1) đều gán **Nhãn 0 (gỗ chuẩn)**.

- **Bài 6.6 (Bài tập tổng hợp 2 – HOG + SVM + logistic):**
  1. Tại tâm $85$: $G_x = 25 - 15 = 10$; $G_y = 90 - 80 = 10 \implies M = \sqrt{200} \approx \mathbf{14.14},\; \theta = \arctan(10/10) = \mathbf{45^\circ}$.
  2. Hai SV $[0.2, 0.2]^T$ và $[0.6, 0.6]^T$ đối xứng nên $w_1 = w_2 = w_0$. Giải $1.2w_0 + b = 1$ và $0.4w_0 + b = -1 \implies \mathbf{w} = [\mathbf{2.5,\; 2.5}]^T,\; b = \mathbf{-2.0}$. Độ rộng lề $\gamma = \frac{2}{2.5\sqrt{2}} \approx \mathbf{0.5657}$.
  3. Tại $\mathbf{x}_{\mathrm{test}} = [0.8, 0.6]^T$: $z = 2.5(0.8) + 2.5(0.6) - 2.0 = \mathbf{+1.5} > +1 \implies$ phân loại **người đi bộ ($+1$)** và nằm **ngoài vùng lề an toàn**. Với Logistic Regression: $\hat{y} = \sigma(1.5) \approx \mathbf{0.8176}$ ($81.76\%$) và tổn thất $\text{BCE} = -\ln(0.8176) \approx \mathbf{0.2014}$.

- **Bài 6.7 (Bài tập tổng hợp 3 – cây quyết định FPGA):**
  1. Nút gốc có $4$ Đạt, $4$ Lỗi $\implies H(t_{\text{gốc}}) = \mathbf{1.0\text{ bit}},\; I_G(t_{\text{gốc}}) = \mathbf{0.50}$.
  2. *Phương án A ($f_1 \leq 1.9$):* nhánh trái gồm 5 mẫu $\{1,2,3,4,8\}$ ($4$ Đạt, $1$ Lỗi $\implies H \approx 0.7219,\; I_G = 0.32$); nhánh phải gồm 3 mẫu $\{5,6,7\}$ ($0$ Đạt, $3$ Lỗi – thuần khiết $H = 0,\; I_G = 0$) $\implies \Delta H_A = 1.0 - \frac{5}{8}(0.7219) = \mathbf{0.5488\text{ bit}}$ và $I_G(\text{split A}) = \frac{5}{8}(0.32) = \mathbf{0.20}$.
     *Phương án B ($f_2 == \text{Cao}$):* nhánh trái $\{1,2,4,7\}$ ($3$ Đạt, $1$ Lỗi) và nhánh phải $\{3,5,6,8\}$ ($1$ Đạt, $3$ Lỗi) có $H \approx 0.8113,\; I_G = 0.375 \implies \Delta H_B = \mathbf{0.1887\text{ bit}},\; I_G(\text{split B}) = \mathbf{0.375}$.
  3. Chọn **Phương án A ($f_1 \leq 1.9$)** làm nút gốc (vì $\Delta H_A > \Delta H_B$ và Gini nhỏ hơn). Ở nhánh trái $\{1,2,3,4,8\}$, tách tiếp tầng 2 theo $f_2 == \text{Cao}$ (3 mẫu $\{1,2,4\}$ đều Đạt) hoặc $f_1 > 1.35$ (3 mẫu $\{2,3,4\}$ đều Đạt). Trên mạch FPGA, cây chỉ cần các bộ so sánh nhị phân tổ hợp thực thi trong 1 xung nhịp mà không tốn bộ chia hay bảng tra LUT hàm mũ $e^{-z}$ như Sigmoid.

---

## A.7. Hướng dẫn giải Chương 7: Học không giám sát ($K$-Means & PCA)

- **Bài 7.1 ($K$-Means 1D):**
  1. Vòng 1 với $\mu_1^{(0)} = 40,\; \mu_2^{(0)} = 180$ (trung điểm phân ranh $T = 110$): $C_1 = \{20, 30, 40\},\; C_2 = \{180, 200, 220\}$. Cập nhật tâm: $\mu_1^{(1)} = \frac{20+30+40}{3} = \mathbf{30},\; \mu_2^{(1)} = \frac{180+200+220}{3} = \mathbf{200}$ (trung điểm mới $115$, không có pixel nào đổi cụm $\implies$ hội tụ ngay sau vòng 1).
  2. $\text{WCSS } J = \big[(20-30)^2 + 0^2 + (40-30)^2\big] + \big[(180-200)^2 + 0^2 + (220-200)^2\big] = 200 + 800 = \mathbf{1\,000}$.
  3. Ảnh sau lượng tử hóa vector: $\{30,\; 30,\; 30,\; 200,\; 200,\; 200\}$.

- **Bài 7.2 ($K$-Means 2D):**
  1. Vòng 1 tới $\boldsymbol{\mu}_1^{(0)} = [15,25]^T,\; \boldsymbol{\mu}_2^{(0)} = [50,60]^T$: $\mathbf{p}_1$ ($50 < 3200 \to C_1$), $\mathbf{p}_2$ ($50 < 1800 \to C_1$); $\mathbf{p}_3$ ($8450 > 1800 \to C_2$), $\mathbf{p}_4$ ($11250 > 3200 \to C_2$), $\mathbf{p}_5$ ($9800 > 2450 \to C_2$).
  2. Tâm mới: $\boldsymbol{\mu}_1^{(1)} = [\mathbf{15,\; 25}]^T$ (giữ nguyên) và $\boldsymbol{\mu}_2^{(1)} = [\mathbf{85,\; 95}]^T$. Vòng 2 không đổi cụm $\implies$ hội tụ với $\text{WCSS } J = (50 + 50) + (50 + 50 + 0) = \mathbf{200}$.

- **Bài 7.3 (PCA từ ma trận hiệp phương sai):**
  1. $\det(\mathbf{S} - \lambda\mathbf{I}) = (5-\lambda)(2-\lambda) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0 \implies \mathbf{\lambda_1 = 6,\; \lambda_2 = 1}$.
  2. Với $\lambda_1 = 6$: $-u_{11} + 2u_{12} = 0 \implies \mathbf{u}_1 = \left[\frac{2}{\sqrt{5}},\; \frac{1}{\sqrt{5}}\right]^T \approx [\mathbf{0.8944,\; 0.4472}]^T$. Với $\lambda_2 = 1$: $4u_{21} + 2u_{22} = 0 \implies \mathbf{u}_2 = \left[-\frac{1}{\sqrt{5}},\; \frac{2}{\sqrt{5}}\right]^T \approx [\mathbf{-0.4472,\; 0.8944}]^T$. Tích vô hướng $\mathbf{u}_1^T\mathbf{u}_2 = -\frac{2}{5} + \frac{2}{5} = \mathbf{0}$ (trực giao).
  3. Tỷ lệ phương sai giữ lại: $\operatorname{EVR}_1 = \frac{6}{6 + 1} = \frac{6}{7} \approx \mathbf{85.71\%}$.
  4. Với $\mathbf{x}_{\mathrm{test}} = [8, 12]^T \implies \tilde{\mathbf{x}}_{\mathrm{test}} = [3, 2]^T \implies z_{\mathrm{test}} = \mathbf{u}_1^T \tilde{\mathbf{x}}_{\mathrm{test}} = \frac{8}{\sqrt{5}} \approx \mathbf{3.5777}$.
     Khôi phục: $\hat{\mathbf{x}}_{\mathrm{test}} = \frac{8}{\sqrt{5}}\left[\frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}\right]^T + [5, 10]^T = [3.2 + 5,\; 1.6 + 10]^T = [\mathbf{8.2,\; 11.6}]^T$.
     Sai số tái tạo: $\|\mathbf{x}_{\mathrm{test}} - \hat{\mathbf{x}}_{\mathrm{test}}\|_2 = \sqrt{(-0.2)^2 + (0.4)^2} = \sqrt{0.20} \approx \mathbf{0.4472}$.

- **Bài 7.4 (Eigenfaces):**
  1. Số chiều gốc $d = 64 \times 64 = \mathbf{4\,096}$; ma trận hiệp phương sai gốc $\mathbf{S}$ có kích thước **$4\,096 \times 4\,096$** ($16\,777\,216$ phần tử).
  2. Giữ $k = 40$ Eigenfaces $\implies$ vector mã hóa dài **$40$ chiều**, tỷ lệ nén đạt $\frac{4096}{40} = \mathbf{102.4\text{ lần}}$.
  3. Khoảng cách $L_2$: $d(\mathbf{z}_{\mathrm{query}}, \mathbf{z}_A) = \sqrt{(-0.5)^2 + (0.5)^2 + 0^2} = \sqrt{0.50} \approx \mathbf{0.7071} \ll d(\mathbf{z}_{\mathrm{query}}, \mathbf{z}_B) = \sqrt{3^2 + (-3.5)^2 + 1^2} = \sqrt{22.25} \approx \mathbf{4.7170} \implies$ Nhận diện là **Nhân viên A**.

---

## A.8. Hướng dẫn giải Chương 8: Mạng nơ-ron nhân tạo, MLP và CNN

- **Câu 8.1:** Khi thiếu `bias`, $h = \mathbf{w}^T\mathbf{x} = 0$ luôn nhận $\mathbf{x} = \mathbf{0}$ làm nghiệm nên siêu phẳng luôn đi qua gốc tọa độ. Hơn nữa tại $\mathbf{x} = (0, 0)$, số hạng cập nhật $\lambda(o - t)\mathbf{x} = \mathbf{0}$, làm trọng số bị kẹt cứng không thể sửa lỗi.
- **Câu 8.2:** Đặt $a = (1 + e^{-\beta h})^{-1} \implies g'(h) = \beta e^{-\beta h}(1 + e^{-\beta h})^{-2} = \beta \cdot \frac{1}{1+e^{-\beta h}} \cdot \frac{e^{-\beta h}}{1+e^{-\beta h}} = \beta a(1 - a)$. Với $\beta = 1$, theo bất đẳng thức Cauchy $a(1 - a) \leq \left(\frac{a + 1 - a}{2}\right)^2 = \mathbf{0.25}$ (đạt tại $h = 0, a = 0.5$). Qua 10 lớp Sigmoid, thừa số đạo hàm kích hoạt tích lũy tối đa chỉ còn $(0.25)^{10} \approx 9.54 \times 10^{-7}$, gây triệt tiêu hoàn toàn tín hiệu gradient ở tầng đầu.
- **Câu 8.3 (Đếm trọng số MLP vs. CNN trên ảnh $28 \times 28$):**
  1. **Mạng MLP ($784 \to 100 \to 10$):**
     - Tầng Input $\to$ Hidden (gồm $784$ pixel + $1$ bias $= 785$ ngõ nối tới $100$ nơ-ron ẩn): $785 \times 100 = 78\,500$ trọng số.
     - Tầng Hidden $\to$ Output (gồm $100$ nơ-ron ẩn + $1$ bias $= 101$ ngõ nối tới $10$ nơ-ron xuất): $101 \times 10 = 1\,010$ trọng số.
     - Tổng số trọng số: $78\,500 + 1\,010 = \mathbf{79\,510}$ trọng số $\implies$ theo quy tắc $10\times$ trọng số cần tối thiểu **$795\,100$ ảnh mẫu** nếu không điều chuẩn!
  2. **Tầng `Conv2D` ($32$ bộ lọc $3 \times 3 \times 1$, `SAME` padding, stride $1$):**
     - Số trọng số: $32 \times (3 \times 3 \times 1 + 1\text{ bias}) = \mathbf{320}$ trọng số (ít hơn tầng ẩn MLP tới **$245$ lần**!), trong khi xuất ra Tensor Feature Map bảo toàn nguyên vẹn cấu trúc 2D kích thước **$28 \times 28 \times 32$**.

- **Bài 8.1 (Huấn luyện perceptron học cổng AND trong 2 epoch, $\lambda = 0.25$):**
  Khởi tạo $\mathbf{W} = [0.10,\; 0.30,\; -0.10]^T$ ($h = -w_0 + w_1 x_1 + w_2 x_2$):
  - **Epoch 1:**
    - $(0,0), t=0$: $h = -0.10 \le 0 \implies o = 0$ (Đúng, giữ $\mathbf{W} = [0.10, 0.30, -0.10]^T$).
    - $(0,1), t=0$: $h = -0.10 - 0.10 = -0.20 \le 0 \implies o = 0$ (Đúng, giữ $\mathbf{W}$).
    - $(1,0), t=0$: $h = -0.10 + 0.30 = +0.20 > 0 \implies o = 1$ (Sai, $o-t=+1$) $\implies \mathbf{W} \leftarrow [0.10, 0.30, -0.10]^T - 0.25(1)[-1, 1, 0]^T = [\mathbf{0.35,\; 0.05,\; -0.10}]^T$.
    - $(1,1), t=1$: $h = -0.35 + 0.05 - 0.10 = -0.40 \le 0 \implies o = 0$ (Sai, $o-t=-1$) $\implies \mathbf{W} \leftarrow [0.35, 0.05, -0.10]^T - 0.25(-1)[-1, 1, 1]^T = [\mathbf{0.10,\; 0.30,\; 0.15}]^T$.
  - **Epoch 2:**
    - $(0,0), t=0$: $h = -0.10 \le 0 \implies o = 0$ (Đúng).
    - $(0,1), t=0$: $h = -0.10 + 0.15 = +0.05 > 0 \implies o = 1$ (Sai, $o-t=+1$) $\implies \mathbf{W} \leftarrow [0.10, 0.30, 0.15]^T - 0.25(1)[-1, 0, 1]^T = [\mathbf{0.35,\; 0.30,\; -0.10}]^T$.
    - $(1,0), t=0$: $h = -0.35 + 0.30 = -0.05 \le 0 \implies o = 0$ (Đúng).
    - $(1,1), t=1$: $h = -0.35 + 0.30 - 0.10 = -0.15 \le 0 \implies o = 0$ (Sai, $o-t=-1$) $\implies \mathbf{W} \leftarrow [\mathbf{0.10,\; 0.55,\; 0.15}]^T$.
  - Với nghiệm hội tụ $\mathbf{W}_{\mathrm{AND}} = [0.3, 0.2, 0.2]^T$, đường phân cách là $0.2x_1 + 0.2x_2 - 0.3 = 0$. Để chuyển nhanh sang cổng đảo **NAND**, chỉ cần **đổi dấu toàn bộ vector trọng số** $\mathbf{W}_{\mathrm{NAND}} = -\mathbf{W}_{\mathrm{AND}} = [\mathbf{-0.3,\; -0.2,\; -0.2}]^T$ (vì tại 4 điểm mẫu $h_{\mathrm{AND}} \in \{-0.3, -0.1, +0.1\} \neq 0$, đổi dấu đảo hoàn hảo miền dương thành âm và ngược lại!).

- **Bài 8.2 (Cổng phi tuyến XNOR):**
  1. Hai điểm lớp $1$ tại $(0,0), (1,1)$ và hai điểm lớp $0$ tại $(0,1), (1,0)$ đan chéo trên hai đường chéo hình vuông đơn vị (bao lồi giao nhau tại tâm $(0.5, 0.5)$) nên không khả phân tuyến tính.
  2. Với $z = |x_1 - x_2|$: tại $(0,0), (1,1) \implies z = 0$ ($t = 1$); tại $(0,1), (1,0) \implies z = 1$ ($t = 0$). Chọn $w_0 = -0.5,\; w_1 = -1.0 \implies h = (-1)(-0.5) + (-1.0)z = 0.5 - z$ (với $z=0 \implies h=+0.5 > 0 \to 1$; với $z=1 \implies h=-0.5 \le 0 \to 0$).
  3. Giữ nguyên tầng ẩn Hình 8.3 (tạo ánh xạ $(0,0)\to(0,0)$; $(0,1),(1,0)\to(1,0)$; $(1,1)\to(1,1)$), đảo dấu trọng số nơ-ron xuất $N_3$ thành **$(w_{03} = -0.5,\; w_{13} = -1.0,\; w_{23} = +1.0)$** $\implies h_3 = +0.5 - a_1 + a_2$:
     - Tại $(0,0) \to (a_1,a_2)=(0,0) \implies h_3 = +0.5 > 0 \implies o = \mathbf{1}$.
     - Tại $(0,1),(1,0) \to (a_1,a_2)=(1,0) \implies h_3 = -0.5 \le 0 \implies o = \mathbf{0}$.
     - Tại $(1,1) \to (a_1,a_2)=(1,1) \implies h_3 = +0.5 > 0 \implies o = \mathbf{1}$ (khớp tuyệt đối XNOR!).

- **Bài 8.3 (Forward & back-propagation MLP 2–2–1 với $\mathbf{x} = [-1, 0.8, 0.2]^T,\; t_1 = 0,\; \lambda = 0.4$):**
  1. **Forward Pass:**
     - $h_1 = (-1)(0.2) + (0.8)(0.5) + (0.2)(-0.5) = -0.2 + 0.4 - 0.1 = \mathbf{+0.1000} \implies a_1 = \sigma(0.1) \approx \mathbf{0.5250}$.
     - $h_2 = (-1)(-0.1) + (0.8)(-0.5) + (0.2)(0.5) = +0.1 - 0.4 + 0.1 = \mathbf{-0.2000} \implies a_2 = \sigma(-0.2) \approx \mathbf{0.4502}$.
     - $h_{o1} = (-1)(0.1) + (0.5250)(0.6) + (0.4502)(-0.2) = -0.1 + 0.3150 - 0.0900 = \mathbf{+0.1250} \implies o_1 = \sigma(0.1250) \approx \mathbf{0.5312}$.
  2. **Backward Pass ($t_1 = 0$):**
     - $\delta_o(1) = (0.5312 - 0) \times 0.5312 \times (1 - 0.5312) \approx \mathbf{+0.1323}$.
     - $\delta_h(1) = 0.5250(1 - 0.5250) \times 0.6 \times 0.1323 \approx \mathbf{+0.0198}$.
     - $\delta_h(2) = 0.4502(1 - 0.4502) \times (-0.2) \times 0.1323 \approx \mathbf{-0.00655}$ (làm tròn 4 chữ số: $-0.0066$).
  3. **Cập nhật 9 trọng số ($\lambda = 0.4$):**
     - Tầng Output: $v_{01} \leftarrow 0.1 - 0.4(0.1323)(-1) = \mathbf{0.1529}$; $v_{11} \leftarrow 0.6 - 0.4(0.1323)(0.5250) = \mathbf{0.5722}$; $v_{21} \leftarrow -0.2 - 0.4(0.1323)(0.4502) = \mathbf{-0.2238}$.
     - Nơ-ron ẩn 1: $w_{01} \leftarrow 0.2 - 0.4(0.0198)(-1) = \mathbf{0.2079}$; $w_{11} \leftarrow 0.5 - 0.4(0.0198)(0.8) = \mathbf{0.4937}$; $w_{21} \leftarrow -0.5 - 0.4(0.0198)(0.2) = \mathbf{-0.5016}$.
     - Nơ-ron ẩn 2: $w_{02} \leftarrow -0.1 - 0.4(-0.00655)(-1) = \mathbf{-0.1026}$; $w_{12} \leftarrow -0.5 - 0.4(-0.00655)(0.8) = \mathbf{-0.4979}$; $w_{22} \leftarrow 0.5 - 0.4(-0.00655)(0.2) = \mathbf{0.5005}$.

---

# PHỤ LỤC B: BẢNG TRA CỨU THUẬT NGỮ KHOA HỌC ANH – VIỆT VÀ TÓM TẮT HÀM THƯ VIỆN

---

## B.1. Từ điển đối chiếu thuật ngữ khoa học anh – việt chuẩn hóa

| Thuật ngữ tiếng Anh | Thuật ngữ tiếng Việt chuẩn hóa | Chương tham chiếu |
| :--- | :--- | :---: |
| **Additive / Subtractive Color Model** | Mô hình phối màu cộng / phối màu trừ | Chương 2 |
| **Affine / Perspective Transformation** | Biến đổi affine / biến đổi phối cảnh (homography) | Chương 2 |
| **Automated Optical Inspection (AOI)** | Kiểm tra quang học tự động trong công nghiệp | Chương 1, 6 |
| **Back-propagation of Error** | Thuật toán lan truyền ngược sai số | Chương 8 |
| **Bag of Visual Words (BoVW)** | Mô hình túi từ thị giác (từ điển thị giác) | Chương 6, 7 |
| **Bias–Variance Tradeoff** | Sự đánh đổi giữa độ chệch và phương sai | Chương 5 |
| **Bilateral Filter** | Bộ lọc song phương (làm mịn bảo toàn biên cạnh) | Chương 3 |
| **Binary Cross-Entropy (BCE / Log-Loss)** | Hàm mất mát Entropy chéo nhị phân | Chương 5, 6 |
| **Bounding Box Regression** | Hồi quy tinh chỉnh tọa độ hộp bao vật thể | Chương 1, 5 |
| **CLAHE** | Cân bằng lược đồ xám thích ứng giới hạn tương phản | Chương 2 |
| **Conjugate Prior** | Phân bố tiền nghiệm liên hợp (Beta, Dirichlet) | Chương 1 |
| **Convolution / Cross-Correlation** | Phép tích chập / Phép tương quan chéo 2 chiều | Chương 3, 8 |
| **Convolutional Neural Network (CNN)** | Mạng nơ-ron tích chập | Chương 3, 8 |
| **Cumulative Distribution Function (CDF)** | Hàm phân phối xác suất tích lũy | Chương 2 |
| **Curse of Dimensionality** | Lời nguyền số chiều | Chương 5, 7 |
| **Data Leakage** | Hiện tượng rò rỉ dữ liệu thẩm định/kiểm tra | Chương 5 |
| **Difference of Gaussians (DoG)** | Hiệu của các hàm lọc Gaussian (xấp xỉ Laplacian tỷ lệ) | Chương 4 |
| **Eigenfaces** | Phương pháp nhận diện khuôn mặt bằng mặt riêng PCA | Chương 1, 7 |
| **Eigenvalues & Eigenvectors** | Giá trị riêng (trị riêng) và vector riêng | Chương 1, 4, 7 |
| **Explained Variance Ratio (EVR)** | Tỷ lệ phương sai thông tin được giải thích/bảo toàn | Chương 7 |
| **Feature Detector & Feature Descriptor** | Bộ dò tìm đặc trưng & bộ mô tả đặc trưng | Chương 4 |
| **Fast Fourier Transform (FFT)** | Biến đổi Fourier nhanh (miền tần số không gian) | Chương 2, 3 |
| **Gamma Correction** | Hiệu chỉnh phi tuyến Gamma | Chương 2 |
| **Gini Impurity & Information Gain** | Độ vẩn đục Gini & độ tăng thông tin (Shannon Entropy) | Chương 6 |
| **Gradient Descent (BGD / SGD / Mini-batch)** | Thuật toán tối ưu hóa hạ độ dốc | Chương 5, 6, 8 |
| **Histogram of Oriented Gradients (HOG)** | Biểu đồ hướng gradient | Chương 4, 6 |
| **Hysteresis Double Thresholding** | Phân ngưỡng kép có trễ và liên kết cạnh (Canny) | Chương 4 |
| **Image Structure Tensor** | Ma trận cấu trúc ảnh (ma trận mô-men bậc hai Harris) | Chương 4 |
| **Kernel Trick (RBF / Linear)** | Kỹ thuật hàm nhân ánh xạ không gian đặc trưng ngầm | Chương 6 |
| **Local Binary Patterns (LBP)** | Mẫu nhị phân cục bộ (đặc trưng kết cấu bề mặt) | Chương 4, 6 |
| **Maximum A Posteriori (MAP)** | Ước lượng hậu nghiệm cực đại | Chương 1 |
| **Maximum Likelihood Estimation (MLE)** | Ước lượng hợp lý cực đại | Chương 1, 6 |
| **Multi-Layer Perceptron (MLP)** | Mạng Perceptron đa lớp | Chương 8 |
| **Non-Maximum Suppression (NMS)** | Triệt tiêu phi cực đại (làm mỏng biên / lọc đỉnh góc) | Chương 4 |
| **Normal Equation (OLS)** | Phương trình chuẩn của hồi quy bình phương tối thiểu | Chương 5 |
| **Overfitting & Underfitting** | Hiện tượng quá khớp & chưa khớp mô hình | Chương 5, 8 |
| **Padding (VALID / SAME) & Stride** | Đệm mở rộng biên ảnh & Bước trượt mặt nạ lọc | Chương 3, 8 |
| **Principal Component Analysis (PCA)** | Phân tích thành phần chính | Chương 1, 7 |
| **Prior, Likelihood, Posterior, Evidence** | Tiền nghiệm, Khả năng (Hợp lý), Hậu nghiệm, Bằng chứng | Chương 1 |
| **Regularization (Ridge $L_2$ / Lasso $L_1$)** | Kỹ thuật điều chuẩn phạt trọng số ($L_2$ co nhỏ / $L_1$ tạo thưa) | Chương 5 |
| **Sampling & Quantization** | Lấy mẫu không gian & Lượng tử hóa cường độ sáng | Chương 1 |
| **Scale-Invariant Feature Transform (SIFT)** | Biến đổi đặc trưng bất biến tỷ lệ | Chương 4, 7 |
| **Singular Value Decomposition (SVD)** | Phân tích giá trị suy biến (giá trị đơn lẻ) | Chương 1, 7 |
| **Support Vector Machine (SVM)** | Máy vectơ hỗ trợ (tối ưu hành lang lề cực đại) | Chương 6 |
| **Vanishing Gradient Problem** | Hiện tượng triệt tiêu đạo hàm trong mạng nhiều lớp | Chương 8 |
| **Vector Quantization & WCSS (Inertia)** | Lượng tử hóa vector & Tổng bình phương khoảng cách nội cụm | Chương 7 |

---

## B.2. Bảng tóm tắt tra cứu nhanh hàm thư viện Python / OpenCV / Scikit-learn

| Nhóm tác vụ | Hàm tiêu chuẩn | Thư viện | Ghi chú kỹ thuật cốt lõi |
| :--- | :--- | :---: | :--- |
| **Đọc, ghi và chuyển đổi màu sắc** | `cv2.imread(path, flag)` | OpenCV | Mặc định nạp ảnh màu theo thứ tự kênh **BGR** (`uint8`). |
| | `cv2.cvtColor(img, code)` | OpenCV | Chuyển không gian màu (`COLOR_BGR2HSV`, `COLOR_BGR2GRAY`). |
| | `cv2.inRange(hsv, low, high)` | OpenCV | Lọc ngưỡng dải màu trả về mặt nạ nhị phân `0 / 255`. |
| **Tăng cường ảnh và biến đổi hình học** | `cv2.equalizeHist(gray)` | OpenCV | Cân bằng lược đồ xám toàn cục cho ảnh đơn kênh 8-bit. |
| | `cv2.createCLAHE(clip, grid)` | OpenCV | Cân bằng thích ứng cục bộ giới hạn khuếch đại nhiễu. |
| | `cv2.warpAffine` / `warpPerspective` | OpenCV | Thực thi biến đổi hình học 6 bậc tự do ($2\times 3$) và 8 bậc tự do ($3\times 3$). |
| **Lọc không gian và miền tần số** | `cv2.GaussianBlur` / `medianBlur` | OpenCV | Làm mịn Gaussian và lọc trung vị khử nhiễu muối tiêu. |
| | `cv2.bilateralFilter(img, d, sc, ss)` | OpenCV | Làm mịn khử nhiễu bảo toàn sắc nét đường biên vật thể. |
| | `cv2.filter2D(img, -1, kernel)` | OpenCV | Tương quan chéo 2D với mặt nạ tuyến tính tùy chỉnh bất kỳ. |
| | `np.fft.fft2` & `np.fft.fftshift` | NumPy | Biến đổi Fourier nhanh 2D và đưa tần số DC về tâm ảnh. |
| **Trích xuất đặc trưng** | `cv2.Canny(gray, T_low, T_high)` | OpenCV | Dò biên đa giai đoạn Canny mỏng 1 pixel. |
| | `cv2.cornerHarris(gray32, bs, ks, k)` | OpenCV | Tính bản đồ đáp ứng điểm góc Harris ($k \in [0.04, 0.06]$). |
| | `skimage.feature.local_binary_pattern` | Scikit-image | Trích xuất bản đồ kết cấu LBP (`default`, `ror`, `uniform`). |
| | `skimage.feature.hog(...)` | Scikit-image | Trích xuất vector mô tả hình dáng HOG chuẩn hóa khối. |
| | `cv2.SIFT_create().detectAndCompute` | OpenCV | Dò Keypoints bất biến tỷ lệ và sinh ma trận Descriptor $N \times 128$. |
| **Học máy & học sâu** | `LinearRegression`, `Ridge`, `Lasso` | Scikit-learn | Hồi quy tuyến tính OLS và điều chuẩn $L_2, L_1$. |
| | `LogisticRegression`, `KNeighborsClassifier` | Scikit-learn | Phân loại xác suất tuyến tính và $K$ láng giềng gần nhất. |
| | `LinearSVC`, `SVC(kernel='rbf')` | Scikit-learn | Máy vectơ hỗ trợ tuyến tính tốc độ cao và phi tuyến RBF. |
| | `DecisionTreeClassifier`, `RandomForestClassifier` | Scikit-learn | Cây quyết định (`criterion='gini'`/`'entropy'`) và rừng ngẫu nhiên. |
| | `KMeans`, `PCA` | Scikit-learn | Phân cụm $K$-Means++ và giảm chiều phân tích thành phần chính. |
| | `MLPClassifier` / `torch.nn.Conv2d` | Sklearn / PyTorch | Huấn luyện mạng Perceptron đa lớp và mạng tích chập CNN. |