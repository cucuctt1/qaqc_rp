# PHÂN TÍCH TÁC ĐỘNG HỒI QUY (REGRESSION IMPACT ANALYSIS) — DEVELOPER REPAIR RUN 1

Tài liệu xác định các luồng nghiệp vụ chịu ảnh hưởng trực tiếp và gián tiếp từ 12 commit sửa lỗi (`e9be321`..`5fb5ba6`) để Bộ phận QA/QC lập phạm vi kiểm thử hồi quy độc lập ở Vòng 2.

---

## 1. Ma trận tác động theo phân hệ

| Phân hệ bị thay đổi | Mã lỗi liên kết | Tệp sửa đổi | Mức rủi ro hồi quy | Luồng cần kiểm thử hồi quy độc lập |
|---|---|---|---|---|
| **Đặt tour & Tính giá** | `TRN-DEF-001`, `TRN-DEF-002` | `BookingController.php`, `ScheduleController.php`, `booking.js`, `tour-detail.js` | **Trung bình** | `TC-05`, `TC-06`, `TC-08`, `TC-09` (tính giá vé + gói + phụ thu theo người/theo nhóm, khóa sức chứa khi 2 worker tranh chấp chỗ cuối, biên 20/21 khách). |
| **Khám phá, Lọc & Hiệu năng Catalog** | `TRN-DEF-007`, `TRN-DEF-011` | `TourListController.php`, `TourDetailController.php`, `tour-list.js` | **Trung bình** | `TC-01`, `TC-02`, `TC-03`, `TC-30`, `TC-42` (tìm kiếm 100/101 ký tự, lọc giá min=max/min>max, ngày đi DD/MM/YYYY, xóa bộ lọc, tải JMeter 10 VU). |
| **So sánh tour** | `TRN-DEF-003`, `TRN-DEF-011` | `CompareController.php`, `compare.js` | **Thấp** | `TC-04`, `API-06`, `API-07` (so sánh 2 tour, 3 tour, chặn tour thứ 4, giữ danh sách khi tải lại trang). |
| **Yêu cầu hủy & Hoàn tiền (Admin)** | `TRN-DEF-004` | `AdminChangeRequestController.php` | **Trung bình** | `TC-14`, `TC-24`, `TC-28` (hoàn 0đ, hoàn một phần, hoàn đúng 100%, từ chối `> paid_now_vnd`, đối chiếu bản ghi hoàn tiền trong chi trả). |
| **Thống kê & Cấu hình vận hành (Admin)** | `TRN-DEF-005`, `TRN-DEF-006` | `AdminDashboardController.php`, `AdminSettingController.php` | **Thấp** | `TC-17`, `TC-18`, `TC-19`, `TC-20`, `TC-29` (xem thống kê ngày/tháng/năm, lưu `commission_percent` ở biên `0`, `100`, từ chối `-1`, `100.01`, kiểm tra audit log). |
| **Đánh giá & Bình luận** | `TRN-DEF-008`, `TRN-DEF-009`, `TRN-DEF-011` | `ReviewController.php`, `TourCommentController.php`, `tour-comments.js` | **Thấp** | `TC-15`, `TC-34`, `TC-35`, `TC-36`, `TC-37` (đánh giá 9/10 ký tự & duyệt đánh giá; bình luận ở biên `CONTENT_MAX_LENGTH`, phân trang `has_more`, ẩn/hiện bình luận). |
| **Tương tác xã hội (Thích/Lưu)** | `TRN-DEF-010`, `TRN-DEF-011` | `TourSocialController.php`, `tour-social.js` | **Thấp** | `TC-31`, `TC-32`, `API-12` (lấy trạng thái 60/61 ID bằng truy vấn batch, nút Thích khi `count = 0` và `count > 0`, Lưu tour). |
| **Dọn mã chết (9 Controller + app.js)** | `TRN-DEF-012` | 9 controller PHP + `app.js` | **Rất thấp** | Smoke test toàn bộ tuyến Khách hàng / Host / Admin (`TC-01`, `TC-16`, `TC-21`, `TC-23`, `TC-25`, `TC-38`, `TC-43`) để đảm bảo không ảnh hưởng luồng hoạt động hiện có. |

## 2. Đánh giá bảo toàn hợp đồng (Contract Preservation)

- **Lược đồ CSDL & Stored Procedures:** Không thay đổi (`0` migration mới).
- **Tuyến URL & Bảo mật (CSRF/Auth/RBAC):** Giữ nguyên 100% cơ chế kiểm tra CSRF, phân quyền vai trò (`customer` / `provider` / `admin`) và định tuyến trong `src/routes/web.php`.
- **Khuyến nghị kiểm thử Vòng 2:** Chạy lại toàn bộ Postman Round 1 Regression (`29` assertions), bộ HTTP/DB E2E 2-worker (bao gồm tranh chấp sức chứa `TC-08`), Selenium Chrome Desktop + 360px Mobile, và JMeter `LocalTour_LoadTest.jmx`.
