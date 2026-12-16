# KIỂM TOÁN NHẤT QUÁN KIẾN TRÚC & DỮ LIỆU (2026-12-02)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**RCA-02 • DEF-16.** Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai.  
Nguồn trong gói LocalTour V7, Bảng 5.8, tr. 67 và tr. 68.

**Dữ liệu thử.** Tách CSDL mẫu theo lượt chạy. Bộ catalog có 27 tour sau điều chỉnh trạng thái, Postman có 29 tour. TC-08 dùng hai phiên gửi nối tiếp. Chưa chứng minh xử lý đồng thời trên hosting.  
Nguồn trong gói LocalTour V7, README.md và Evidence/Run6.

**Thanh toán.** TC-11 và TC-28 có lượt CSDL trong Evidence/RC2.txt và lượt HTTP mang nhãn TC11_HTTP, TC28_HTTP trong Evidence/Run6/modules/payout.log. Không tính lặp các phép kiểm hỗ trợ. Thanh toán mô phỏng.  
Nguồn trong gói LocalTour V7, Dashboard.html, mục Thực thi.

---


| Hạng mục kiểm toán | Tài liệu mô tả | Thực tế mã nguồn (`@ c3859d5`) | Kết luận |
| --- | --- | --- | --- |
| Số bảng cơ sở dữ liệu | 40 bảng (`src/database/README.md`, `Báo cáo Sprint 6`) | 40 bảng trong 42 script SQL | **Khớp 100%** |
| Số Stored Procedure | 184 procedure (`src/database/README.md`) | 184 procedure (không tính 6 proc migrate tạm) | **Khớp 100%** |
| Số tour công khai mẫu | 29 tour (`04-uat-checklist.md`) vs 31 tour (`C.4 Hiệu năng` 24/11) | 29 tour seed (`02_seed` + `41_seed_tours`); +2 tour tạo & duyệt trong UAT | **Nhất quán theo mốc thời gian (CON-06)** |
| Số route & MVC | Mô tả chi tiết trong `src/README.md` | 44 controller, 36 model, 12 service, 67 view, 152 route | **Khớp 100%** |
| Root `README.md` | Ghi "Chưa có mã ứng dụng", "16 ca sơ bộ" | 182 tệp PHP, 49 TC hệ thống | **Không khớp (CON-01) — Đã sửa trên nhánh QA** |
