# BÁO CÁO KIỂM THỬ GIAO DIỆN SELENIUM — ROUND 2

- **Công cụ:** Selenium WebDriver `4.51.0`, Google Chrome Headless (`1366×900`)
- **Script:** `05_Evidence/training/round_02/selenium/round2_selenium_retests.mjs`
- **Kết quả:** **5/5 kịch bản PASS** (Round 1 Legacy: `0/5 PASS`), kèm **5 ảnh chụp màn hình PNG thật**:

| Mã kịch bản | Defect ID | Kết quả Round 2 | Ảnh bằng chứng |
| --- | --- | --- | --- |
| `SEL-DEF-001` | `TRN-DEF-001` | **PASS** — Tổng tiền hiển thị đúng `1.370.000đ` (nhân 2x phụ thu theo khách) | `R2_TRN-DEF-001_booking_per_person_addon.png` |
| `SEL-DEF-003` | `TRN-DEF-003` | **PASS** — Chọn và giữ đủ `3/3` tour trong danh sách so sánh | `R2_TRN-DEF-003_compare_3_of_3.png` |
| `SEL-DEF-005` | `TRN-DEF-005` | **PASS** — Không còn nhãn tháng lỗi `Tháng -0/2026` hoặc `Tháng -1/2026` | `R2_TRN-DEF-005_admin_stats_month_label.png` |
| `SEL-DEF-007` | `TRN-DEF-007` | **PASS** — Ngày hiển thị `25/12/2026` (`DD/MM/YYYY`), badge bộ lọc = `1` cho `hotel_pickup=1` | `R2_TRN-DEF-007_tour_list_date_and_badge.png` |
| `SEL-DEF-010` | `TRN-DEF-010` | **PASS** — 0 nút thích hiển thị số `0` thừa | `R2_TRN-DEF-010_social_zero_like_hidden.png` |

- **Lưu ý trình duyệt:** Microsoft Edge WebDriver headless tiếp tục gặp lỗi `SessionNotCreatedError` ở tầng môi trường Windows; đã ghi nhận trung thực và không suy diễn kết quả Edge.
