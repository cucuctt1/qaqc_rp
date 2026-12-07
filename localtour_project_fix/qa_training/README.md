# Môi trường Thực hành Kiểm thử Độc lập — LocalTour (Legacy V1.0)

Thư mục `qa_training/` cung cấp tài liệu bàn giao, danh mục tính năng, quy ước chỉ số, biểu mẫu và kịch bản khởi tạo cục bộ cho bản dựng thực hành **LocalTour Legacy V1.0**.

> **Lưu ý:** Đây là **bản dựng huấn luyện có chủ đích chứa lỗi (deliberately seeded training variant)** dùng cho quy trình kiểm thử mù (blind testing) theo 3 vòng (Round 1 → Round 2 → Round 3). Tài liệu này không tiết lộ vị trí hay danh sách lỗi.

## Cấu trúc thư mục
- `TRAINING_HANDOFF.md` — Thông tin bàn giao môi trường, phạm vi, cổng/URL cục bộ và quy tắc đánh giá.
- `FEATURE_CATALOG.md` — Danh mục tính năng, vai trò, endpoint và mã yêu cầu (`US-01`–`US-39`, `FR-01`–`FR-36`, `NFR-01`–`NFR-10`).
- `ENVIRONMENT_REGISTER.csv` — Cấu hình môi trường kiểm thử độc lập.
- `TEST_DATA_CATALOG.csv` — Bộ dữ liệu giả lập (synthetic fixtures) theo vai trò.
- `REQUIREMENT_TEST_MAP.csv` — Ánh xạ yêu cầu ↔ ca kiểm thử hiện hữu (`TC-01`–`TC-49`, `UAT-01`–`UAT-64`).
- `METRICS_CONVENTIONS.md` — Quy ước công thức chỉ số, trạng thái và tiêu chí cổng chất lượng.
- `TOOL_SETUP.md` — Hướng dẫn cài đặt và chạy tổng quát cho Postman CLI, Selenium, Apache JMeter và SonarQube.
- `templates/` — Biểu mẫu nhật ký thực thi (`test_execution_template.csv`) và báo cáo lỗi (`defect_report_template.csv`).
- `setup/` — Script thiết lập và làm mới cơ sở dữ liệu kiểm thử có cơ chế bảo vệ (`setup_local_training.ps1`).
- `results/` — Nơi lưu bằng chứng thực thi mới thuộc không gian tên `TRAINING`.
