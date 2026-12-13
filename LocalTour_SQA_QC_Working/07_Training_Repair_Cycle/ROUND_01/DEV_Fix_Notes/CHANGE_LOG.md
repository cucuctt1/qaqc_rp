# NHẬT KÝ THAY ĐỔI (CHANGE LOG) — DEVELOPER REPAIR RUN 1

| Thuộc tính | Giá trị |
|---|---|
| **Kho sửa lỗi** | `localtour_project_recovery` |
| **Starting Commit** | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (`recovery-baseline`) |
| **Submitted Commit** | `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) |
| **Tổng số commit sửa lỗi** | `12` commit nguyên tử (1 commit / 1 mã lỗi QA) |
| **Ngày thực hiện** | `2026-12-02` |

---

## Danh sách commit theo trình tự thực hiện

1. **`e9be321`** — `fix(TRN-DEF-001): calculate per-person add-ons by guest count and case-insensitive unit`
   - `src/app/controllers/BookingController.php`: chuẩn hóa chữ thường `mb_strtolower($unit)` khi so khớp `self::PER_PERSON_UNITS`.
   - `src/public/assets/js/booking.js`: tính `quantity = $box.attr('data-per-person') === '1' ? guests : 1` thay vì cố định `1`.
2. **`5c05489`** — `fix(TRN-DEF-002): correct inclusive capacity and max-passenger boundary checks`
   - `src/app/controllers/ScheduleController.php`: sửa điều kiện `enough` từ `$people < $remaining` thành `$people <= $remaining`.
   - `src/app/controllers/BookingController.php`: sửa điều kiện số khách tối đa từ `count($entries) >= BookingModel::PASSENGERS_MAX` thành `>`.
   - `src/public/assets/js/tour-detail.js`: sửa nút `+` từ `max > 1 ? total >= max - 1 : total >= max` thành `total >= max`.
   - `src/public/assets/js/booking.js`: sửa `maxGuests()` từ `remaining > 1 ? Math.min(maxGroup, remaining) - 1 : maxGroup` thành `remaining > 0 ? Math.min(maxGroup, remaining) : maxGroup`.
3. **`539dfdb`** — `fix(TRN-DEF-003): allow comparing up to 3 tours on API and UI`
   - `src/app/controllers/CompareController.php`: sửa `count($ids) >= CompareModel::MAX_TOURS` thành `>`.
   - `src/public/assets/js/compare.js`: sửa `items.length >= MAX - 1` thành `items.length >= MAX`.
4. **`0861105`** — `fix(TRN-DEF-004): allow 100% refund equal to paid_now_vnd`
   - `src/app/controllers/AdminChangeRequestController.php`: sửa `(int) $digits >= $paid` thành `(int) $digits > $paid`.
5. **`5e5d677`** — `perf(TRN-DEF-011): remove N+1 and redundant DB queries across public API controllers`
   - `src/app/controllers/TourListController.php`: gỡ truy vấn N+1 (`destinations()`, `categories()`) trong `presentTour()`; gỡ gọi thừa `search()` + JSON round-trip trong `apiDestinations()`; gỡ gọi thừa `destinations()` và `categories()` trong `apiCategories()`.
   - `src/app/controllers/TourDetailController.php`: gỡ lời gọi thừa `$this->sections($tourId, $tour)` trong `apiShow()`.
   - `src/app/controllers/TourCommentController.php`: gỡ vòng lặp N+1 gọi `$this->comments->list()` bên trong `array_map`.
   - `src/app/controllers/TourSocialController.php`: thay vòng lặp N+1 từng ID bằng lời gọi batch `$this->social->states(..., array_keys($ids))`.
   - `src/app/controllers/CompareController.php`: gỡ lời gọi thừa `$this->compare->tours($ids)` khi tính `rows`.
   - `src/app/controllers/ScheduleController.php`: gỡ lời gọi thừa `$this->availability->find()` và `tickets()` lặp lại trong `availability()`.
6. **`bf542ca`** — `fix(TRN-DEF-005): fix monthly period label substring offset on admin dashboard`
   - `src/app/controllers/AdminDashboardController.php`: sửa `substr($key, 4, 2)` thành `substr($key, 5, 2)`.
7. **`3a79a73`** — `fix(TRN-DEF-006): accept commission_percent upper boundary value 100`
   - `src/app/controllers/AdminSettingController.php`: sửa `< 100` thành `<= 100`.
8. **`47b6a6a`** — `fix(TRN-DEF-007): fix tour search keyword/price boundaries, hotel pickup badge, and DD/MM/YYYY date`
   - `src/app/controllers/TourListController.php`: sửa `mb_strlen($keyword) >= KEYWORD_MAX_LENGTH` thành `>`; sửa `$filters['price_min'] >= $filters['price_max']` thành `>`.
   - `src/public/assets/js/tour-list.js`: sửa `+minPrice >= +maxPrice` thành `>`; bổ sung `+ (state.hotelPickup ? 1 : 0)` vào `advancedCount()`; sửa `formatDay()` thành `match[3] + '/' + match[2] + '/' + match[1]`.
9. **`2674866`** — `fix(TRN-DEF-008): accept review content at exact minimum length (10 chars)`
   - `src/app/controllers/ReviewController.php`: sửa `$length <= ReviewModel::CONTENT_MIN_LENGTH` thành `<`.
10. **`aa91c16`** — `fix(TRN-DEF-009): fix tour comment 500-char limit, has_more boundary, and count badge visibility`
    - `src/app/controllers/TourCommentController.php`: sửa `has_more` từ `<= $total` thành `< $total`; sửa kiểm tra độ dài tối đa từ `>= CONTENT_MAX_LENGTH` thành `>`.
    - `src/public/assets/js/tour-comments.js`: sửa điều kiện hiển thị bộ đếm từ `state.total > 1` thành `state.total > 0`.
11. **`cdc5829`** — `fix(TRN-DEF-010): accept exact MAX_IDS=60 on social API and hide zero like count on UI`
    - `src/app/controllers/TourSocialController.php`: sửa `count($ids) >= TourSocialModel::MAX_IDS` thành `>`.
    - `src/public/assets/js/tour-social.js`: sửa `count >= 0` thành `count > 0`.
12. **`5fb5ba6`** — `refactor(TRN-DEF-012): remove dead code, empty catch, duplicate methods, and redundant checks`
    - Dọn mã chết, hàm private không sử dụng/trùng lặp, khối `catch` rỗng, biến thừa và biểu thức điều kiện dư thừa trên 9 controller PHP (`AccountController`, `AdminBookingController`, `AdminCommentController`, `AdminPayoutController`, `AdminReviewController`, `AdminTourController`, `CustomerBookingController`, `HostTourController`, `PageController`) và `src/public/assets/js/app.js`.
