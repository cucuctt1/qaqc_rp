# BIÊN BẢN RÀ SOÁT THIẾT KẾ (DESIGN REVIEW RECORD — BỔ SUNG 2026-12-02)

- **Tài liệu & thành phần rà soát:** `docs/diagram/` (31 tệp ERD/BPMN/UseCase/Wireframe), `src/routes/web.php`, `src/app/controllers/AdminController.php`, `src/database/README.md`.
- **Kết quả:**
  - Phân tách rõ 3 khu vực: Khách (`/`, `/tours`, `/bookings`, `/tai-khoan`), Quản trị (`/admin/*`, bắt buộc `role='admin'`), Đơn vị tổ chức (`/host/*`, bắt buộc `role='provider'` và `providers.approval_status='approved'`).
  - Bảo vệ quyền sở hữu hai lớp: tầng Controller (`authorizeTour()`) và tầng Stored Procedure (`NTK_sp_host_*`, `NTK_sp_customer_booking_*`).
  - Cơ chế chống ghi đè nội dung tour đã duyệt thông qua `tours.revision_of` với ràng buộc duy nhất `uq_tours_revision_of` (tối đa 1 bản sửa mở). Với TC-08, hai phiên giữ chỗ gửi nối tiếp. Chưa có căn cứ kết luận về tải đồng thời.
  - Hạn chế cần theo dõi: số lượng 42 file migration/procedure đòi hỏi tuân thủ nghiêm ngặt thứ tự import `01`→`42` hoặc dùng `install_database.php` / `db_localtour.sql`. Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai. Tách CSDL mẫu theo lượt chạy. Bộ catalog có 27 tour sau điều chỉnh trạng thái, Postman có 29 tour. TC-08 dùng hai phiên gửi nối tiếp. Chưa chứng minh xử lý đồng thời trên hosting.
