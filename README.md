# CV-Lab — Trang web Tự học Tương tác Thị giác Máy tính Cơ bản

Trang web học tập tương tác được xây dựng từ giáo trình **Thị giác Máy tính Cơ bản** (Khoa Điện tử – Viễn thông, Trường ĐH Khoa học Tự nhiên, ĐHQG-HCM), thiết kế để triển khai trực tiếp dưới dạng trang tĩnh trên **GitHub Pages**.

## Tính năng chính
- **Thông tin sinh viên**: Nhập Họ và tên, MSSV, Email (lưu cục bộ trên trình duyệt qua `localStorage`).
- **8 Chương học đầy đủ**: Lý thuyết chuẩn xác, công thức toán học KaTeX, ví dụ mẫu, hình minh họa (`figures/`) và code Python/OpenCV có tô sáng cú pháp.
- **8 Phòng thí nghiệm tương tác (Interactive Labs)**:
  1. Chương 1: Lấy mẫu & Lượng tử hóa ảnh số
  2. Chương 2: Toán tử điểm ảnh ($\alpha, \beta, \gamma$) & Lược đồ xám thời gian thực
  3. Chương 3: Hộp cát Tích chập 2D (Sobel, Gaussian, Laplacian, Sharpen)
  4. Chương 4: Tính toán LBP $3\times 3$ & Phân loại góc Harris
  5. Chương 5: Mô phỏng thuật toán Gradient Descent
  6. Chương 6: Bộ phân loại $K$-NN tương tác trên bài toán AOI
  7. Chương 7: Phân cụm $K$-Means từng bước
  8. Chương 8: Hàm kích hoạt & Hiện tượng Triệt tiêu đạo hàm
- **Bài tập củng cố đa dạng**: Tính toán số, ghép đôi khái niệm, sắp xếp quy trình, Đúng/Sai + mở rộng bài tập tự luận và lời giải Phụ lục A.
- **Trắc nghiệm tổng kết mỗi chương**: Chấm điểm tức thì, lưu điểm cao nhất và giải thích chi tiết.
- **Xuất báo cáo PDF**: Hỗ trợ xuất báo cáo tiến trình cho từng chương hoặc toàn khóa học (kèm Tên, MSSV, Email, điểm số).

## Hướng dẫn đưa lên GitHub Pages
1. Tạo repository mới trên GitHub và đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages** của repository.
3. Ở mục **Build and deployment**, chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
4. Sau 1–2 phút, trang web sẽ hoạt động tại `https://<ten-tai-khoan>.github.io/<ten-repo>/`.
