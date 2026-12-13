# BÁO CÁO ƯU TIÊN SỬA LỖI (DEFECT PRIORITY & REPAIR BACKLOG) — VÒNG 1

Thứ tự ưu tiên được sắp xếp theo rủi ro nghiệp vụ (tài chính/đặt chỗ/sức chứa → tính năng cốt lõi Must → hiệu năng hệ thống → lỗi hiển thị/biên phụ → nợ kỹ thuật).

| Thứ tự | Defect ID | Severity | Priority | Module | Tác động nghiệp vụ chính | Phạm vi sửa dự kiến | Điều kiện chấp nhận (Exit) |
|---:|---|---|---|---|---|---|---|
| 1 | `TRN-DEF-001` | **High** | **P1** | Booking & Pricing | Thu thiếu tiền phụ thu theo khách (1× thay vì N×) | `BookingController.php`, `booking.js` | TC-05 / UAT-09 tính đúng `đơn giá × số khách` |
| 2 | `TRN-DEF-002` | **High** | **P1** | Capacity & Booking | Không thể đặt chỗ cuối cùng của lịch & từ chối 20 khách | `ScheduleController.php`, `BookingController.php`, `tour-detail.js`, `booking.js` | API-10 `enough=true`, UI chọn đủ `remaining` |
| 3 | `TRN-DEF-003` | **High** | **P1** | Tour Comparison | Chặn so sánh 3 tour (chỉ cho 2 tour) | `CompareController.php`, `compare.js` | TC-04 / API-06 PASS với 3 tour, chặn tour thứ 4 |
| 4 | `TRN-DEF-004` | **High** | **P1** | Admin Refunds | Chặn hoàn tiền 100% cho khách hủy đúng hạn | `AdminChangeRequestController.php` | TC-14 / UAT-28 chấp nhận `refund == paid_now_vnd` |
| 5 | `TRN-DEF-011` | **High** | **P1** | Performance (NFR-03) | Chậm gấp 8×–15× do N+1 và truy vấn thừa | `TourListController`, `TourDetailController`, `TourCommentController`, `TourSocialController`, `CompareController`, `ScheduleController` | JMeter 10 VU avg ≤ 50 ms, p95 ≤ 100 ms |
| 6 | `TRN-DEF-005` | Medium | P2 | Admin Dashboard | Hiển thị sai nhãn tháng (`Tháng -1/2026`) | `AdminDashboardController.php` | `/admin?period=month` hiển thị `Tháng MM/YYYY` |
| 7 | `TRN-DEF-007` | Medium | P2 | Discovery & Filter | Sai biên từ khóa 100, giá min=max, badge đón khách, ngày MM/DD/YYYY | `TourListController.php`, `tour-list.js` | API-02/04 PASS, ngày `25/12/2026`, badge `1` |
| 8 | `TRN-DEF-008` | Medium | P2 | Reviews | Từ chối đánh giá đúng 10 ký tự tối thiểu | `ReviewController.php` | TC-36 / TC-37 PASS với 10 ký tự |
| 9 | `TRN-DEF-009` | Medium | P2 | Comments | Từ chối bình luận 500 ký tự, `has_more` sai, ẩn count khi = 1 | `TourCommentController.php`, `tour-comments.js` | TC-34 PASS 500 ký tự, badge hiện ở 1 bình luận |
| 10 | `TRN-DEF-006` | Medium | P2 | Admin Settings | Từ chối `commission_percent = 100` | `AdminSettingController.php` | Chấp nhận `100`, từ chối `100.01` |
| 11 | `TRN-DEF-010` | Low | P3 | Social Interactions | `/api/social/tours` từ chối đúng 60 ID; UI hiện `· 0` | `TourSocialController.php`, `tour-social.js` | API-12 PASS với 60 ID; ẩn số khi 0 lượt thích |
| 12 | `TRN-DEF-012` | Low | P3 | Maintainability | Dead code, trùng lặp, catch rỗng, độ phức tạp cao | 9 PHP controllers + `app.js` | Dọn sạch mã chết, `php -l` 0 lỗi |
