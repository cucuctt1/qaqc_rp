# DEV Fix Note — `TRN-DEF-011`

- **Defect ID:** `TRN-DEF-011`
- **Title:** Hiệu năng API đọc suy giảm nghiêm trọng (N+1 queries & truy vấn dư thừa trên `/api/tours`, `/api/destinations`, `/api/categories` và các controller đọc)
- **QA Severity / Priority:** High / P1
- **Developer Run:** Developer Repair Run 1 (`ROUND_01`)
- **Commit:** `5e5d677` (`perf(TRN-DEF-011): eliminate N+1 queries and redundant DB round-trips across read controllers`)
- **Developer Status:** `Fixed — Retest Pending`

---

## 1. Root Cause Analysis

- Phân tích 6 controller đọc trên `localtour_project_legacy` (`TourListController`, `TourDetailController`, `TourCommentController`, `TourSocialController`, `CompareController`, `ScheduleController`) phát hiện nhiều vòng lặp truy vấn lặp lại (N+1 queries) và các lời gọi DB/stored-procedure dư thừa cho mỗi phần tử trong danh sách hoặc mỗi request API.
- Trên tập kiểm tải Apache JMeter 5.6.3 (`LocalTour_LoadTest.jmx`, 10 VU × 5 loops = 150 samples) trên môi trường dev cục bộ trước sửa (`b6e648c`):
  - **Tổng thể:** Avg `169.4 ms`, p50 `161 ms`, p95 `322 ms`, Max `425 ms`, Throughput `24.1 req/s`.
  - `/api/tours`: Avg `225.1 ms`, p95 `363 ms`.
  - `/api/destinations`: Avg `169.4 ms`, p95 `328 ms`.
  - `/api/categories`: Avg `113.8 ms`, p95 `245 ms`.

## 2. Targeted Code Changes

Loại bỏ toàn bộ vòng lặp truy vấn dư thừa và N+1 queries, khôi phục luồng truy vấn tối ưu khớp `LocalTour_Project` tại 6 file:
- `src/app/controllers/TourListController.php`
- `src/app/controllers/TourDetailController.php`
- `src/app/controllers/TourCommentController.php`
- `src/app/controllers/TourSocialController.php`
- `src/app/controllers/CompareController.php`
- `src/app/controllers/ScheduleController.php`

*(Không thay đổi schema DB hay stored procedures.)*

## 3. Developer Verification Evidence

- **Apache JMeter 5.6.3 CLI — Trước sửa vs Sau sửa** (cùng cấu hình `10 VU × 5 loops = 150 samples`, cùng máy và DB `db_localtour_recovery_r1`):

| Metric / Endpoint | Before (`b6e648c`) | After (`5fb5ba6`) | Cải thiện |
| --- | ---: | ---: | ---: |
| **Overall Avg** | 169.4 ms | **22.1 ms** | **-87.0%** |
| **Overall p50** | 161 ms | **21 ms** | **-87.0%** |
| **Overall p95** | 322 ms | **58 ms** | **-82.0%** |
| **Overall Max** | 425 ms | **72 ms** | **-83.1%** |
| **Throughput** | 24.1 req/s | **31.9 req/s** | **+32.4%** |
| **Error Rate** | 0.00% | **0.00%** | Ổn định |
| `/api/tours` Avg / p95 | 225.1 / 363 ms | **39.6 / 64 ms** | **-82.4% / -82.4%** |
| `/api/destinations` Avg / p95 | 169.4 / 328 ms | **14.0 / 31 ms** | **-91.7% / -90.5%** |
| `/api/categories` Avg / p95 | 113.8 / 245 ms | **12.5 / 31 ms** | **-89.0% / -87.3%** |

- **Evidence Files:**
  - Before: `05_Evidence/training/round_01/dev_run_01/jmeter/before_recovery_results.jtl`, `before_html_report/index.html`
  - After: `05_Evidence/training/round_01/dev_run_01/jmeter/after_recovery_results.jtl`, `after_html_report/index.html`
  - So sánh chi tiết: `PERFORMANCE_COMPARISON.md`

## 4. Regression & Side-Effect Assessment

- Postman Baseline Smoke (`17/17` pass) và Postman Round 1 Regression (`29/29` pass) xác nhận cấu trúc JSON, dữ liệu trả về và các bộ lọc của toàn bộ 6 controller đều nguyên vẹn, không phát sinh regression chức năng.
- QA đề nghị retest bằng `LocalTour_LoadTest.jmx` ở cả mức 10 VU và mức tải cao hơn theo kịch bản QA Round 2.
