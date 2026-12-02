# DEV FIX SUMMARY — DEVELOPER REPAIR RUN 1 (`ROUND_01`)

- **Project:** LocalTour — Training Repair Cycle (`ROUND_01`)
- **Developer Run:** **Run 1 of 3** (tối đa 3 lượt sửa được phép)
- **Target Repository:** `localtour_project_recovery` (clone độc lập từ `localtour_project_legacy`, đã gỡ remote `origin`)
- **Baseline Commit (Legacy):** `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (tag `recovery-baseline`)
- **Submitted Recovery Commit:** `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`, 12 atomic commits)
- **Date:** 2026-12-02
- **QA Acceptance Statement:** Bộ phận phát triển **không tự xác nhận nghiệm thu**. Toàn bộ 12 lỗi ở trạng thái `Fixed — Retest Pending` và sẵn sàng cho vòng kiểm thử độc lập **QA Round 2**.

---

## 1. Tổng hợp 12 lỗi đã xử lý trong Developer Repair Run 1

| Defect ID | QA Priority / Severity | Commit | Phạm vi sửa | Trạng thái Dev | Kiểm chứng Dev |
| --- | --- | --- | --- | --- | --- |
| `TRN-DEF-001` | P1 / High | `e9be321` | `BookingController.php`, `booking.js` | `Fixed — Retest Pending` | Selenium + Screenshot (`3 × 35.000đ = 105.000đ`) |
| `TRN-DEF-002` | P1 / High | `5c05489` | `ScheduleController.php`, `BookingController.php`, `tour-detail.js`, `booking.js` | `Fixed — Retest Pending` | Postman (`29/29`) + HTTP boundary (`N=50` vs `N=51` → 422) |
| `TRN-DEF-003` | P1 / High | `539dfdb` | `CompareController.php`, `compare.js` | `Fixed — Retest Pending` | Postman (`29/29`) + Selenium + Screenshot (`3/3`) |
| `TRN-DEF-004` | P1 / High | `0861105` | `AdminChangeRequestController.php` | `Fixed — Retest Pending` | HTTP/DB (`100% paid` → 303, `+1đ` → 422) |
| `TRN-DEF-011` | P1 / High | `5e5d677` | 6 PHP read controllers | `Fixed — Retest Pending` | JMeter 5.6.3 (`Avg 169.4 → 22.1 ms`, `-87.0%`, `p95 322 → 58 ms`) |
| `TRN-DEF-005` | P2 / Medium | `bf542ca` | `AdminDashboardController.php` | `Fixed — Retest Pending` | Selenium + Screenshot (`T01`..`T12`) |
| `TRN-DEF-006` | P2 / Medium | `3a79a73` | `AdminSettingController.php` | `Fixed — Retest Pending` | HTTP/DB (`100` → 303, `100.01` → 422, restored `10`) |
| `TRN-DEF-007` | P2 / Medium | `47b6a6a` | `TourListController.php`, `tour-list.js` | `Fixed — Retest Pending` | Postman (`29/29`) + Selenium + Screenshot (`DD/MM/YYYY` & `#filter-more-count`) |
| `TRN-DEF-008` | P2 / Medium | `2674866` | `ReviewController.php` | `Fixed — Retest Pending` | HTTP/DB (`9` chars rejected, `10` chars inserted) |
| `TRN-DEF-009` | P2 / Medium | `aa91c16` | `TourCommentController.php`, `tour-comments.js` | `Fixed — Retest Pending` | Postman (`29/29`) + HTTP/DB (`1000` → 201, `1001` → 422, `has_more=false`) |
| `TRN-DEF-010` | P2 / Medium | `cdc5829` | `TourSocialController.php`, `tour-social.js` | `Fixed — Retest Pending` | Postman (`29/29`) + Selenium + Screenshot (zero like hidden) |
| `TRN-DEF-012` | P3 / Low | `5fb5ba6` | 9 PHP controllers + `app.js` | `Fixed — Retest Pending (SonarQube Blocked)` | Manual static review + `php -l` (`182/182`) + regression pass |

---

## 2. Kết quả kiểm thử nội bộ của Developer (Before vs After)

- **PHP Syntax Lint:** `182/182` tệp PHP hợp lệ (`0` lỗi).
- **PHP Automated Suite (`tests/automated/run.php`):** `8 pass, 0 fail`.
- **Postman Round 1 Regression:** `20/29` pass (9 fail) → **`29/29` pass (`0` fail)**.
- **Postman Baseline Smoke:** **`17/17` pass (`0` fail)**.
- **Selenium Chrome Headless:** `5/5` kịch bản UI PASS kèm 5 ảnh chụp thật sau sửa.
- **Node HTTP/DB Boundary Checks:** `5/5` kịch bản biên PASS.
- **Apache JMeter 5.6.3 (10 VU × 5 loops = 150 samples):**
  - Avg: `169.4 ms` → **`22.1 ms`** (`-87.0%`)
  - p95: `322 ms` → **`58 ms`** (`-82.0%`)
  - Throughput: `24.1 req/s` → **`31.9 req/s`** (`+32.4%`)
  - Error rate: **`0.00%`**

---

## 3. Lưu ý, giới hạn & đề xuất cho QA Round 2

1. **Không thay đổi CSDL (`src/database/`):** Toàn bộ 42 tệp SQL giữ nguyên; QA chỉ cần kiểm thử trên commit `5fb5ba6` (`recovery-run-01`) với bộ schema/seed chuẩn.
2. **Ghi chú đối chiếu hằng số `TRN-DEF-009`:** `TourCommentModel::CONTENT_MAX_LENGTH = 1000` (khớp cả `LocalTour_Project` và `localtour_project_legacy`), trong khi mô tả bug đề cập 500 ký tự. Sau khi sửa `>=` thành `>`, cả bình luận 500 và 1000 ký tự đều trả HTTP `201` và 1001 ký tự trả HTTP `422`. Đề nghị QA/BA xác nhận lại trong Round 2.
3. **SonarQube (`TRN-DEF-012`):** Máy chủ SonarQube đang tắt trên port 9000 và chưa có `sonar-scanner` trong PATH → Quality Gate chưa thể chạy ở phía Dev. Cần kích hoạt SonarQube ở bước kiểm định độc lập để xác nhận chính thức `TRN-DEF-012`.
4. **Tính toàn vẹn kho lưu trữ:** `LocalTour_Project` (read-only) và `localtour_project_legacy` (read-only) hoàn toàn không bị chỉnh sửa; không truy cập `localtour_qa_instructor`.

---

## 4. Danh mục tài liệu bàn giao (`ROUND_01/DEV_Fix_Notes/`)

- `DEV_FIX_SUMMARY.md` & `DEV_FIX_SUMMARY.json`
- `REPAIR_PLAN.md`
- `BUILD_AND_RUN_INSTRUCTIONS.md`
- `CHANGE_LOG.md` & `CHANGED_FILES.csv`
- `DEVELOPER_TEST_REPORT.md`
- `PERFORMANCE_COMPARISON.md`
- `STATIC_ANALYSIS_COMPARISON.md`
- `REGRESSION_IMPACT_ANALYSIS.md`
- `UNRESOLVED_DEFECTS.md`
- `EVIDENCE_INDEX.csv` (24 mục bằng chứng kèm SHA-256 thật)
- `FIX_NOTES/TRN-DEF-001.md` .. `FIX_NOTES/TRN-DEF-012.md`
