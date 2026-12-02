# BÁO CÁO ĐƯỜNG CƠ SỞ (BASELINE REPORT — INSTRUCTOR ONLY)

- **Ngày lập:** `2026-12-02`
- **Nguồn gốc baseline:** `d:\dan\qaqc\rp\LocalTour_Project` (nhánh `qaqc_rp:test_1`, commit `c2156e9`, snapshot 399+1 file từ `LocalTour_Project` commit `c3859d576968beeeda9a62232853b2aa08f7fd92`)
- **Bản gốc ban đầu (read-only):** `D:\dan\LocalTour_Project` (không chỉnh sửa)
- **Drive baseline (read-only):** `D:\dan\qaqc\rp\Nhóm01_Quản Lí Dự Án CNTT` (64 file, không chỉnh sửa)
- **Bản dựng huấn luyện (trainee target):** `d:\dan\qaqc\rp\localtour_project_legacy` — nhánh độc lập `legacy-v1.0`, commit duy nhất `b6e648c2364455c2515c4c5ee6498f82f8b35ea2`, không có remote gốc.

## Kết quả xác minh đường cơ sở & tính toàn vẹn
- **SHA-256 baseline:** Đã ghi nhận và đối chiếu lại **400/400 file**, `0` sai khác (`evidence/baseline_source_hashes.sha256`, `evidence/integrity_and_patch_audit.json`).
- **Kiểm tra cú pháp PHP (`php -l` trên PHP 8.4.0):** `182/182` file PHP = `0` lỗi cú pháp (`evidence/legacy_syntax_check.log`).
- **Kiểm tra cú pháp JS (`node --check`):** `13/13` file JS = `0` lỗi cú pháp.
- **Bộ kiểm thử tự động PHP sẵn có (`tests/automated/run.php`):** `8 pass, 0 fail, 1 skip (--db)` — các hàm thanh toán VNPay/VietQR và định dạng tiền tệ cốt lõi nguyên vẹn.
- **Tài nguyên chưa khả dụng / bị chặn tại thời điểm chuẩn bị:**
  - Mật khẩu quản trị MySQL cổng `3308` chưa được cung cấp → không tự ý đoán mật khẩu hay chạm vào CSDL hiện có; đã chuẩn bị script tạo CSDL cách ly `db_localtour_legacy_train`.
  - SonarQube Server (`D:\sonarqube-26.11.0.134175`) chưa bật trên `:9000` và `sonar-scanner` chưa có trong `PATH`.
  - Quy tắc dừng ảnh chụp (Screenshot STOP rule): chưa chạy trình duyệt chụp ảnh tự động.
