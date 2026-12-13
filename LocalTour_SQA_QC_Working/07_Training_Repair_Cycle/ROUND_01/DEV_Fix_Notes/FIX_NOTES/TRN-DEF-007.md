# DEV Fix Note — `TRN-DEF-007`

- **Defect ID:** `TRN-DEF-007`
- **Title:** Bộ lọc danh sách tour (`/api/tours` & `tour-list.js`) đảo khoảng giá khi `min_price == max_price`, bỏ sót badge `hotel_pickup` và hiển thị sai định dạng ngày `DD/MM/YYYY`
- **QA Severity / Priority:** Medium / P2
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `47b6a6a` (`fix(TRN-DEF-007): fix equal price range filter, hotel_pickup badge count, and DD/MM/YYYY date format`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

Bốn điểm lỗi cùng nhóm trong tính năng lọc danh sách tour trên `localtour_project_legacy`:
1. `src/app/controllers/TourListController.php` (dòng 64 & 129): dùng `$minPrice >= $maxPrice` (hoặc điều kiện tương ứng) làm sai lệch xử lý khi khách lọc mức giá chính xác `min_price == max_price` (ví dụ `500000` đến `500000`). Đúng là `>`.
2. `src/public/assets/js/tour-list.js` (dòng 141): kiểm tra `+minPrice >= +maxPrice` khiến giao diện cũng báo lỗi/hoán đổi khi `min == max`. Đúng là `+minPrice > +maxPrice`.
3. `src/public/assets/js/tour-list.js` (dòng 158): hàm đếm số bộ lọc nâng cao đang bật (`#filter-more-count`) bỏ qua trạng thái `state.hotelPickup`, dẫn đến badge đếm thiếu 1 khi người dùng chọn "Đón tại khách sạn". Đúng phải cộng `+ (state.hotelPickup ? 1 : 0)`.
4. `src/public/assets/js/tour-list.js` (dòng 163): định dạng ngày từ `YYYY-MM-DD` ghép sai thứ tự `match[2] + '/' + match[3] + '/' + match[1]` (`MM/DD/YYYY`) thay vì chuẩn Việt Nam `match[3] + '/' + match[2] + '/' + match[1]` (`DD/MM/YYYY`).

## 2. Targeted Code Changes

| File | Lines | Before (`b6e648c`) | After (`5fb5ba6`) |
| --- | --- | --- | --- |
| `src/app/controllers/TourListController.php` | 64, 129 | `$minPrice >= $maxPrice` | `$minPrice > $maxPrice` |
| `src/public/assets/js/tour-list.js` | 141 | `+minPrice >= +maxPrice` | `+minPrice > +maxPrice` |
| `src/public/assets/js/tour-list.js` | 158 | Thiếu `+ (state.hotelPickup ? 1 : 0)` | Cộng `+ (state.hotelPickup ? 1 : 0)` vào bộ đếm badge |
| `src/public/assets/js/tour-list.js` | 163 | `match[2] + '/' + match[3] + '/' + match[1]` | `match[3] + '/' + match[2] + '/' + match[1]` |

## 3. Developer Verification Evidence

- **Postman CLI Round 1 Regression:** Các assertion kiểm tra `/api/tours` với `min_price=500000&max_price=500000` chuyển từ FAIL sang PASS (`29/29` pass — `after_round1_postman_junit.xml`).
- **Selenium Headless Chrome (`DEV-SEL-007`):** Mở `/tours`, chọn ngày khởi hành và bật bộ lọc `hotel_pickup`, xác nhận chip ngày hiển thị đúng định dạng `DD/MM/YYYY` và `#filter-more-count` tăng đúng `+1`.
- **Screenshot sau sửa:** `05_Evidence/training/round_01/dev_run_01/screenshots/AFTER_TRN-DEF-007_tour_list_date_and_badge.png`.

## 4. Regression & Side-Effect Assessment

- Không ảnh hưởng phân trang, sắp xếp hoặc bộ lọc theo điểm đến/danh mục.
- QA đề nghị retest: `min_price == max_price`, `min_price > max_price`, kết hợp `hotel_pickup` với các bộ lọc khác và chọn ngày có ngày > 12 (ví dụ `2026-12-25` → `25/12/2026`).
