# BÁO CÁO PHÂN TÍCH TĨNH & SONARQUBE — ROUND 2

- **Trạng thái SonarQube Server cục bộ:** **Blocked / Not Run** (cổng `127.0.0.1:9000` không mở; `sonar-scanner` không có trong PATH; QA không tự ý khởi chạy ứng dụng tương tác hoặc giả lập chỉ số Quality Gate).
- **Xác minh tĩnh độc lập cho `TRN-DEF-012`:**
  - `php -l` trên toàn bộ `182/182` tệp PHP trong `localtour_project_recovery/src`: **0 lỗi cú pháp**.
  - Kiểm tra đối chiếu từng tệp (`05_Evidence/training/round_02/logs/static_check_trn_def_012.log`): **10/10 tệp** bị ảnh hưởng (`AccountController`, `AdminBookingController`, `AdminCommentController`, `AdminPayoutController`, `AdminReviewController`, `AdminTourController`, `CustomerBookingController`, `HostTourController`, `PageController`, `app.js`) đã gỡ bỏ tổng cộng **127 dòng** mã chết, hàm trùng lặp, `catch` rỗng và kiểm tra thừa — khớp **100%** với bản chuẩn `LocalTour_Project`.
- **Kết luận cho `TRN-DEF-012`:** **`Verified (Static/Parity; SonarQube Blocked)`**. Khuyến nghị chạy quét SonarQube chính thức trên máy chủ CI/CD khi có môi trường SonarQube hoạt động.
