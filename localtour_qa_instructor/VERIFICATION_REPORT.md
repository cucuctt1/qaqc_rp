# BÁO CÁO XÁC MINH LỖI CẤY (VERIFICATION REPORT — INSTRUCTOR ONLY)

- **Nhãn bằng chứng:** `Supplementary verification — controlled training seed validation` (KHÔNG phải bằng chứng dự án gốc hay UAT chính thức của PCG).
- **Trạng thái chuẩn bị môi trường huấn luyện:** **Conditionally Ready** (độc lập với quyết định nghiệm thu sản phẩm).
- **Lý do Conditionally Ready (không tự nâng lên Ready):**
  1. **Đã đạt 100% các cổng tĩnh, cô lập & bảo mật:**
     - `400/400` hash file gốc `LocalTour_Project` giữ nguyên (`0` thay đổi).
     - `182/182` file PHP (`php -l`) và `13/13` file JS (`node --check`) đạt `0` lỗi cú pháp.
     - `8/8` unit/smoke test thanh toán & định dạng của PHP automated suite đạt `PASS` (`1` skip `--db`).
     - `40/40` file patch đảo ngược (`fix_patches/SEED-001.patch`..`SEED-040.patch`) hợp lệ unified diff, độc lập theo từng nguyên nhân gốc.
     - `0` rò rỉ từ khóa bí mật trong toàn bộ `localtour_project_legacy/`.
     - Script `qa_training/setup/setup_local_training.ps1` vượt qua kiểm tra dry-run (`exit 0`) và chặn an toàn CSDL không được phép (`db_localtour` → `exit 1`).
     - Repo `localtour_project_legacy` có đúng `1` commit duy nhất (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`), không có remote gốc, không lộ lịch sử diff.
  2. **Các kiểm chứng runtime & SAST cần hoàn tất khi cấp quyền môi trường:**
     - Chưa có mật khẩu MySQL `3308` để khởi tạo `db_localtour_legacy_train` và chạy so sánh trực tiếp clean vs. legacy cho `SEED-001`–`SEED-030` (đã viết sẵn bộ kịch bản xác minh trong `verification_tests/`).
     - SonarQube Server (`:9000`) chưa khởi chạy và `sonar-scanner` chưa nằm trong `PATH` nên `SEED-031`–`SEED-040` được ghi nhận trung thực là `UNVERIFIED` (`php -l` không được tính là quét SonarQube).
     - Tôn trọng quy tắc dừng ảnh chụp (Screenshot STOP rule): chưa chạy trình duyệt chụp ảnh.
