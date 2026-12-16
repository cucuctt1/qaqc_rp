# BIÊN BẢN RÀ SOÁT THIẾT KẾ (DESIGN REVIEW RECORD — BỔ SUNG 2026-12-02)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Truy vết.** Đã liên kết 36/36 FR, 39/39 US và 10/10 NFR ở mức thiết kế. Tách 49 ca nền và 20 ca bổ sung. API-10 đối chiếu FR-14 và TC-08, giữ nhãn FR-05 trong collection gốc.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 61 và Bảng 4.16, tr. 59.

**Dữ liệu thử.** Tách CSDL mẫu theo lượt chạy. Bộ catalog có 27 tour sau điều chỉnh trạng thái, Postman có 29 tour. TC-08 dùng hai phiên gửi nối tiếp. Chưa chứng minh xử lý đồng thời trên hosting.  
Nguồn trong gói LocalTour V7, README.md và Evidence/Run6.

**RCA-02 • DEF-16.** Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai.  
Nguồn trong gói LocalTour V7, Bảng 5.8, tr. 67 và tr. 68.

---


- **Tài liệu & thành phần rà soát:** `docs/diagram/` (31 tệp ERD/BPMN/UseCase/Wireframe), `src/routes/web.php`, `src/app/controllers/AdminController.php`, `src/database/README.md`.
- **Kết quả:**
  - Phân tách rõ 3 khu vực: Khách (`/`, `/tours`, `/bookings`, `/tai-khoan`), Quản trị (`/admin/*`, bắt buộc `role='admin'`), Đơn vị tổ chức (`/host/*`, bắt buộc `role='provider'` và `providers.approval_status='approved'`).
  - Bảo vệ quyền sở hữu hai lớp: tầng Controller (`authorizeTour()`) và tầng Stored Procedure (`NTK_sp_host_*`, `NTK_sp_customer_booking_*`).
  - Cơ chế chống ghi đè nội dung tour đã duyệt thông qua `tours.revision_of` với ràng buộc duy nhất `uq_tours_revision_of` (tối đa 1 bản sửa mở).
  - Hạn chế cần theo dõi: số lượng 42 file migration/procedure đòi hỏi tuân thủ nghiêm ngặt thứ tự import `01`→`42` hoặc dùng `install_database.php` / `db_localtour.sql`.
