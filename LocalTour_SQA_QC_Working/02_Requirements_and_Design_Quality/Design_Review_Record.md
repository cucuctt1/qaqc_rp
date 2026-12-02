# BIÊN BẢN RÀ SOÁT THIẾT KẾ (DESIGN REVIEW RECORD — BỔ SUNG 2026-12-02)

- **Tài liệu & thành phần rà soát:** `docs/diagram/` (31 tệp ERD/BPMN/UseCase/Wireframe), `src/routes/web.php`, `src/app/controllers/AdminController.php`, `src/database/README.md`.
- **Kết quả:**
  - Phân tách rõ 3 khu vực: Khách (`/`, `/tours`, `/bookings`, `/tai-khoan`), Quản trị (`/admin/*`, bắt buộc `role='admin'`), Đơn vị tổ chức (`/host/*`, bắt buộc `role='provider'` và `providers.approval_status='approved'`).
  - Bảo vệ quyền sở hữu hai lớp: tầng Controller (`authorizeTour()`) và tầng Stored Procedure (`NTK_sp_host_*`, `NTK_sp_customer_booking_*`).
  - Cơ chế chống ghi đè nội dung tour đã duyệt thông qua `tours.revision_of` với ràng buộc duy nhất `uq_tours_revision_of` (tối đa 1 bản sửa mở).
  - Hạn chế cần theo dõi: số lượng 42 file migration/procedure đòi hỏi tuân thủ nghiêm ngặt thứ tự import `01`→`42` hoặc dùng `install_database.php` / `db_localtour.sql`.
