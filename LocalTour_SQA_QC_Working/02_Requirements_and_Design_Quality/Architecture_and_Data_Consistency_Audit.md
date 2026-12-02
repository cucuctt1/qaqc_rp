# KIỂM TOÁN NHẤT QUÁN KIẾN TRÚC & DỮ LIỆU (2026-12-02)

| Hạng mục kiểm toán | Tài liệu mô tả | Thực tế mã nguồn (`@ c3859d5`) | Kết luận |
| --- | --- | --- | --- |
| Số bảng cơ sở dữ liệu | 40 bảng (`src/database/README.md`, `Báo cáo Sprint 6`) | 40 bảng trong 42 script SQL | **Khớp 100%** |
| Số Stored Procedure | 184 procedure (`src/database/README.md`) | 184 procedure (không tính 6 proc migrate tạm) | **Khớp 100%** |
| Số tour công khai mẫu | 29 tour (`04-uat-checklist.md`) vs 31 tour (`C.4 Hiệu năng` 24/11) | 29 tour seed (`02_seed` + `41_seed_tours`); +2 tour tạo & duyệt trong UAT | **Nhất quán theo mốc thời gian (CON-06)** |
| Số route & MVC | Mô tả chi tiết trong `src/README.md` | 44 controller, 36 model, 12 service, 67 view, 152 route | **Khớp 100%** |
| Root `README.md` | Ghi "Chưa có mã ứng dụng", "16 ca sơ bộ" | 182 tệp PHP, 49 TC hệ thống | **Không khớp (CON-01) — Đã sửa trên nhánh QA** |
