# TRN-DEF-011 — Suy giảm hiệu năng nghiêm trọng (chậm gấp 8×–15×) do truy vấn N+1 và gọi CSDL dư thừa trên các API công khai

| Thuộc tính | Giá trị |
|---|---|
| **Defect ID** | `TRN-DEF-011` |
| **Classification** | Confirmed legacy-specific defect |
| **Reporter Role** | Independent Senior QA/QC Engineer (LocalTour QA/QC Department Agent) |
| **Discovery Date** | `2026-12-02` |
| **Testing Round** | Round 1 — Initial Legacy Assessment |
| **Application Version / Commit** | `localtour_project_legacy` @ `b6e648c` (`b6e648c2364455c2515c4c5ee6498f82f8b35ea2`) |
| **Environment ID** | `ENV-TRAIN-R1-LOCAL` (Windows 11, PHP 8.4.0, MariaDB 10.4.32 port 3309, `db_localtour_legacy_r1`, `http://127.0.0.1:8088`) |
| **Affected Module / Feature** | Performance / API Controllers — Danh sách tour, điểm đến, loại hình, chi tiết, bình luận, so sánh, kiểm tra chỗ, trạng thái tương tác |
| **Requirement / US / TC / UAT** | Req: `NFR-03` · US: `US-01, US-02, US-03, US-04, US-31, US-34` · TC: `TC-42` · UAT: `UAT-01, UAT-02, UAT-03` |
| **Test Tool & Method** | Apache JMeter 5.6.3 CLI (Legacy 8088 vs Reference 8090) |
| **Severity** | **High** |
| **Priority** | **P1** |
| **Reproduction Frequency** | 100% (Always reproducible under load) |
| **Current Status** | `Open` |

## 1. Preconditions & Test Data
- **Test Account Role:** Guest / All Users
- **Preconditions:** Hai phiên bản Legacy (8088) và Reference (8090) chạy trên cùng cấu hình PHP 8.4 + MariaDB 10.4.32 cục bộ độc lập.
- **Test Data:** 10 virtual users, ramp-up 5s, 5 loops (150 requests: /api/tours, /api/destinations, /api/categories)

## 2. Reproduction Steps
1. Chạy `LocalTour_LoadTest.jmx` bằng JMeter 5.6.3 CLI (`-Jusers=10 -Jrampup=5 -Jloops=5`) vào Reference (8090).
2. Chạy cùng kịch bản JMeter vào Legacy (8088).
3. So sánh độ trễ trung bình, p50, p95, max và throughput từ tệp `.jtl`.

## 3. Observed Facts vs Expected Behavior
- **Expected Behavior (Normative Requirement):** Hiệu năng tương đương bản tham chiếu (~15–40 ms avg, p95 < 70 ms ở tải 10 VU) và không chứa truy vấn N+1/dư thừa.
- **Actual Behavior (Legacy `b6e648c`):** JMeter đo được tổng hợp Legacy đạt **275 ms avg / 621 ms max / 18.9 req/s** so với Reference **23 ms avg / 73 ms max / 30.7 req/s** (chậm hơn **12.0× trung bình**): `/api/categories` 280.8 ms vs 18.0 ms (15.6×), `/api/destinations` 231.5 ms vs 15.5 ms (14.9×), `/api/tours` 313.1 ms vs 38.2 ms (8.2×; p95 498 ms vs 62 ms). Ngoài ra còn phát hiện N+1 trong `TourCommentController::apiIndex`, `TourSocialController::apiStates` và gọi lặp thừa trong `TourDetailController`, `CompareController`, `ScheduleController`.
- **Reference Application Behavior (`LocalTour_Project` `c3859d5`):** Bản tham chiếu (8090) đạt 23 ms avg, p95 31–62 ms, 30.7 req/s với 0% lỗi.

## 4. Business & User Impact
Dù ở 10 VU cục bộ vẫn dưới ngưỡng 3.000 ms (NFR-03), mức suy giảm 8×–15× sẽ nhanh chóng gây quá tải CSDL và vượt ngưỡng NFR-03 khi có nhiều người dùng truy cập đồng thời hoặc dữ liệu tour/bình luận tăng lên.

## 5. Evidence References
- **Evidence IDs:** `EV-R1-019, EV-R1-020, EV-R1-021, EV-R1-022` (chi tiết đường dẫn và SHA-256 xem trong `../EVIDENCE_INDEX.csv`)

## 6. Technical Investigation Notes (Hypothesis — Non-Binding)
- **Suspected Component(s):** `TourListController.php:161,170-171,214-215; TourDetailController.php:72; TourCommentController.php:54-56; TourSocialController.php:67-69; CompareController.php:73; ScheduleController.php:70`
- **Root-Cause Hypothesis:** Các lời gọi CSDL dư thừa và vòng lặp N+1 (`destinations()`, `categories()`, `search()`, `sections()`, `list()`, `states()`, `tours()`, `find()`/`tickets()`) bị chèn trực tiếp vào controller.
- **Suggested Investigation Direction:** Gỡ bỏ toàn bộ các lời gọi CSDL thừa và khôi phục truy vấn batch trong 6 controller nêu trên.

## 7. Fix Acceptance Conditions & Retest Scope
- **Acceptance Conditions:** Chạy lại `LocalTour_LoadTest.jmx` (10 VU, 5 loops) đạt trung bình <= 50 ms và p95 <= 100 ms (tiệm cận Reference 23 ms avg), loại bỏ hoàn toàn N+1.
- **Required Retest Cases:** `TC-42, JMeter Load Test (10 VU / 5 loops)`
- **Required Regression Scope:** TC-01, TC-02, TC-04, TC-08, TC-31, TC-34

---

## Xác minh độc lập QA/QC Round 2 (`localtour_project_recovery` @ `5fb5ba6`)

- **Ngày kiểm thử lại:** 2026-12-03
- **Build mục tiêu:** `localtour_project_recovery` commit `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`), commit sửa lỗi `5e5d677`
- **Trạng thái Round 1:** `Open`
- **Trạng thái Developer bàn giao:** `Fixed — Retest Pending`
- **Kết luận độc lập QA Round 2:** **`Verified`**
- **Bằng chứng Round 2:** `jmeter/recovery_10vu.jtl & jmeter/reference_10vu.jtl (150 samples each): Recovery Avg 20.0 ms / p95 46 ms / Max 68 ms / 0.0% err vs Reference Avg 17.5 ms / p95 36 ms / Max 82 ms / 0.0% err (Legacy R1: 275 ms avg)`
- **Nhận xét QA:** Độ trễ trung bình giảm 92.7% (275 ms -> 20.0 ms), tương đương bản Reference (17.5 ms) với 0% lỗi.

---

## Đóng hồ sơ — Kiểm định cuối cùng (`FINAL_VERIFICATION`)

- **Ngày kiểm định cuối cùng:** 2026-12-03
- **Build đóng hồ sơ:** `localtour_project_recovery` @ `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`) — không thay đổi sau Developer Repair Run 1 (`DEV_FIX_SUMMARY.json`: `code_changes_made: false`, chấp thuận dừng sớm).
- **Trạng thái cuối cùng:** **`Verified`** (giữ nguyên xác nhận độc lập từ QA Round 2 + kiểm chứng lại Postman `29/29 PASS`, `php -l 182/182`, `tests/automated/run.php 8/8`, và `0` sai khác mã nguồn so với bản chuẩn `LocalTour_Project`).
