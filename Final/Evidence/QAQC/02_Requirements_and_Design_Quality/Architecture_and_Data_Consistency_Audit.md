# KIỂM TOÁN NHẤT QUÁN KIẾN TRÚC & DỮ LIỆU (2026-12-02)

| Hạng mục kiểm toán | Nguồn hoặc yêu cầu | Quan sát theo phiên bản | Kết luận |
| --- | --- | --- | --- |
| Số bảng cơ sở dữ liệu | 40 bảng (`src/database/README.md`, `Báo cáo Sprint 6`) | 40 bảng trong 42 script SQL | **Khớp 100%** |
| Số Stored Procedure | 184 procedure (`src/database/README.md`) | 184 procedure (không tính 6 proc migrate tạm) | **Khớp 100%** |
| Số tour công khai mẫu | 29 tour (`04-uat-checklist.md`) vs 31 tour (`C.4 Hiệu năng` 24/11) | 29 tour seed (`02_seed` + `41_seed_tours`); +2 tour tạo & duyệt trong UAT | **Nhất quán theo mốc thời gian (CON-06)** |
| Dữ liệu RC-2 | Bộ catalog và Postman | 27 và 29 tour do khác trạng thái hiển thị | Tách dữ liệu từng lượt, không cộng hai tập. |
| Số route & MVC | Mô tả chi tiết trong `src/README.md` | 44 controller, 36 model, 12 service, 67 view, 152 route | **Khớp 100%** |
| Root `README.md` | Ghi "Chưa có mã ứng dụng", "16 ca sơ bộ" | 182 tệp PHP, 49 TC hệ thống | **Không khớp (CON-01) — Đã sửa trên nhánh QA** |
| Múi giờ | RCA-02, DEF-16 | Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai. | Theo dõi CAPA-02 |
| Chi trả | TC-11 và TC-28 | TC-11 và TC-28 có lượt CSDL trong Evidence/RC2.txt và lượt HTTP mang nhãn TC11_HTTP, TC28_HTTP trong Evidence/Run6/modules/payout.log. Không tính lặp các phép kiểm hỗ trợ. Thanh toán mô phỏng. | Tách kết quả CSDL và HTTP |
