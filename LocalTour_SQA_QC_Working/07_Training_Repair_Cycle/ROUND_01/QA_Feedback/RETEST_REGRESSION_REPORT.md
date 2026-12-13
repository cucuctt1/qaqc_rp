# BÁO CÁO KIỂM THỬ XÁC NHẬN (RETEST) & HỒI QUY (REGRESSION) — VÒNG 1

| Thuộc tính | Giá trị |
|---|---|
| **Vòng kiểm thử** | `ROUND_01` — Đánh giá bản Legacy ban đầu |
| **Trạng thái Retest** | **Not Yet Applicable (Chưa áp dụng)** |
| **Lượt sửa của Developer đã hoàn tất** | `0 / 3` |

## 1. Ghi nhận trạng thái Vòng 1
- Đây là vòng kiểm thử phát hiện lỗi ban đầu trên phiên bản đóng băng `localtour_project_legacy` (`b6e648c`).
- Chưa có bất kỳ bản sửa nào từ bộ phận Phát triển (`localtour_project_recovery` chưa được khởi tạo), do đó:
  - Số lỗi đã kiểm thử xác nhận (Retest): `0` (`N/A`).
  - Tỷ lệ xác nhận bản sửa độc lập: `N/A` (mẫu số = `0`).
  - Số lỗi mở lại (Reopened): `0`.
  - Số lỗi hồi quy mới phát sinh (New Regressions): `0`.

## 2. Bộ hồi quy nền tảng đã thiết lập cho Vòng 2
Các bộ kiểm thử sau đã được chạy thành công trên môi trường Vòng 1 và sẽ được dùng làm bộ kiểm thử xác nhận + hồi quy cho Vòng 2 ngay khi Developer hoàn tất Repair Run 1:
1. `LocalTour_Round1_API_Regression.postman_collection.json` (15 requests, 29 assertions — đối chiếu Reference 29/29 Pass).
2. `round1_http_db_qa.mjs` (49 luồng E2E HTTP/DB + kiểm tra tranh chấp sức chứa 2 worker).
3. `consolidated_browser_qa.mjs` + `round1_selenium_defects.mjs` (Selenium Chrome Desktop + 360px Mobile + ảnh chụp minh chứng).
4. `LocalTour_LoadTest.jmx` (Apache JMeter 10 VU × 5 loops so sánh trực tiếp với baseline 23 ms avg).
