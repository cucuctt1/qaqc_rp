# BÁO CÁO KIỂM THỬ GIAO DIỆN SELENIUM WEBDRIVER — VÒNG 1

| Thuộc tính | Giá trị |
|---|---|
| **Công cụ thực tế** | `selenium-webdriver@4.51.0` (Node.js v22.11.0) |
| **Trình duyệt đã chạy** | Google Chrome Headless (`--headless=new`, Desktop `1366×768` / `1366×900` & Mobile emulation `360×800`) |
| **Trình duyệt bị chặn** | Microsoft Edge Headless (`SessionNotCreatedError` — lỗi khởi tạo driver môi trường) |
| **Mục tiêu** | `http://127.0.0.1:8088` (`localtour_project_legacy` @ `b6e648c`) |
| **Ngày thực thi** | `2026-12-02` |

## 1. Kết quả 3 lượt thực thi Selenium

### 1.1. Selenium Smoke (`RUN-R1-SEL-01` — `EV-R1-010`)
- **Kết quả:** `4/4 PASS` (`SEL-01` trang chủ không lỗi PHP, `SEL-02` `/tours`, `SEL-03` `/login`, `SEL-04` `/admin` chuyển hướng đăng nhập).

### 1.2. Consolidated Browser QA (`RUN-R1-SEL-02` — `EV-R1-011`)
- **Kết quả:** `10 PASS`, `2 FAIL` (1 lỗi thật `TC-04` + 1 nhóm cha), `1 BLOCKED` (Edge driver).
- **PASS:** `TC-03` (sắp xếp/tìm kiếm/xóa lọc), `TC-30` (lọc giá nâng cao & tải lại), `TC-33` (Web Share/clipboard), `TC-39` (sidebar desktop & menu mobile 360px), `TC-41/49` (Chrome 360px không tràn ngang), `TC-42` (Chrome đo tải trang: catalog `[1930, 679, 5959]` ms, trung vị `1930 ms`; detail `[872, 3932, 777]` ms, trung vị `872 ms`).
- **FAIL (Lỗi thật trên Legacy):** **`TC-04`** — bấm chọn 4 thẻ tour để so sánh nhưng `window.LocalTourCompare.list().length` trả về **`2`** thay vì **`3`** (`TRN-DEF-003`).

### 1.3. Targeted Defect Reproduction & Screenshot Capture (`RUN-R1-SEL-03` — `EV-R1-012`..`EV-R1-018`)

| Case ID | Defect ID | Kết quả tái hiện trên Chrome Headless | Ảnh chụp màn hình thật |
|---|---|---|---|
| `SEL-DEF-001` | `TRN-DEF-001` | **FAIL (Reproduced)** — Trang đặt Tour 1 với 2 khách + tùy chọn theo người tính sai số lượng thành 1× | `05_Evidence/training/round_01/screenshots/TRN-DEF-001_booking_per_person_addon.png` |
| `SEL-DEF-003` | `TRN-DEF-003` | **FAIL (Reproduced)** — Chọn 3 thẻ so sánh nhưng danh sách bị chặn ở 2 tour | `05_Evidence/training/round_01/screenshots/TRN-DEF-003_compare_limit_2_of_3.png` |
| `SEL-DEF-005` | `TRN-DEF-005` | **FAIL (Reproduced)** — `/admin?period=month` hiển thị `Tháng -0/2026`, `Tháng -1/2026` | `05_Evidence/training/round_01/screenshots/TRN-DEF-005_admin_stats_month_label.png` |
| `SEL-DEF-007` | `TRN-DEF-007` | **FAIL (Reproduced)** — `/tours?date=2026-12-25&hotel_pickup=1` hiển thị `12/25/2026` và badge lọc rỗng `''` | `05_Evidence/training/round_01/screenshots/TRN-DEF-007_tour_list_date_and_badge.png` |
| `SEL-DEF-010` | `TRN-DEF-010` | **Captured** — Chụp trạng thái nút Thích trên `/tours` (đối chiếu API-12 FAIL ở Postman) | `05_Evidence/training/round_01/screenshots/TRN-DEF-010_social_zero_like_display.png` |
