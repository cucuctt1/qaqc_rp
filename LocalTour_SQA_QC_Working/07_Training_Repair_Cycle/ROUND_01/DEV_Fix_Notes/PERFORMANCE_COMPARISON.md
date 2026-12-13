# SO SÁNH HIỆU NĂNG TRƯỚC VÀ SAU SỬA LỖI (PERFORMANCE COMPARISON) — DEVELOPER REPAIR RUN 1

| Thuộc tính | Giá trị |
|---|---|
| **Mã lỗi hiệu năng liên kết** | `TRN-DEF-011` (`NFR-03` / `TC-42`) |
| **Công cụ đo đạc thực tế** | Apache JMeter `5.6.3` CLI (non-GUI, Java 21) |
| **Kịch bản tải (.jmx)** | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/LocalTour_LoadTest.jmx` |
| **Cấu hình tải (đồng nhất 100%)** | `10` Virtual Users, Ramp-up `5s`, `5` Loops (`150` samples / lượt; `50` samples / endpoint) |
| **Môi trường so sánh** | `127.0.0.1:8091` (PHP `8.4.0` CLI server, MariaDB `10.4.32` cổng `3310`, CSDL `db_localtour_recovery_r1`, cùng dữ liệu 32 tour / 29 tour công khai) |
| **Commit trước sửa** | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (`recovery-baseline`) |
| **Commit sau sửa** | `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (`recovery-run-01`, bao gồm commit `5e5d677`) |
| **Ngày đo** | `2026-12-02` |

---

## 1. Bảng so sánh thực tế trước và sau sửa lỗi (`127.0.0.1:8091`)

| Endpoint | Samples | Trước sửa Avg | Sau sửa Avg | Cải thiện (Avg) | Trước sửa p50 | Sau sửa p50 | Trước sửa p95 | Sau sửa p95 | Trước sửa Max | Sau sửa Max | Err % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `GET /api/tours` | 50 | 225.1 ms | **39.6 ms** | **5.7× nhanh hơn** (-82.4%) | 225 ms | **36 ms** | 363 ms | **64 ms** | 425 ms | **72 ms** | 0.00% |
| `GET /api/destinations` | 50 | 169.4 ms | **14.0 ms** | **12.1× nhanh hơn** (-91.7%) | 176 ms | **8 ms** | 328 ms | **31 ms** | 369 ms | **33 ms** | 0.00% |
| `GET /api/categories` | 50 | 113.8 ms | **12.5 ms** | **9.1× nhanh hơn** (-89.0%) | 108 ms | **6 ms** | 245 ms | **31 ms** | 315 ms | **32 ms** | 0.00% |
| **Tổng hợp (Overall)** | **150** | **169.4 ms** | **22.1 ms** | **7.7× nhanh hơn** (-87.0%) | **161 ms** | **21 ms** | **322 ms** | **58 ms** | **425 ms** | **72 ms** | **0.00%** |

- **Throughput:** tăng từ **`24.1 req/s`** (trước sửa) lên **`31.9 req/s`** (sau sửa, hoàn thành 150 mẫu trong ~5 giây).
- **Đối chiếu bản tham chiếu (`LocalTour_Project` — QA Vòng 1):** Reference đạt `23.0 ms` avg, `31–62 ms` p95, `73 ms` max, `30.7 req/s`. Bản Recovery sau sửa (`22.1 ms` avg, `31–64 ms` p95, `72 ms` max, `31.9 req/s`) đạt hiệu năng **tương đương bản tham chiếu** và đáp ứng xa ngưỡng chấp nhận của `TRN-DEF-011` (`avg ≤ 50 ms`, `p95 ≤ 100 ms`) cũng như `NFR-03` (`p95 ≤ 3.000 ms`, `5xx < 1%`).

## 2. Nguyên nhân gốc đã loại bỏ (`5e5d677`)

1. **`TourListController::presentTour()`**: Loại bỏ N+1 gọi `$this->tours->destinations()` và `$this->tours->categories()` trong vòng lặp 29 tour (giảm `58` lời gọi stored procedure thừa mỗi request `/api/tours`).
2. **`TourListController::apiDestinations()`**: Loại bỏ lời gọi thừa `$this->tours->search(...)` + `json_encode`/`json_decode` không dùng.
3. **`TourListController::apiCategories()`**: Loại bỏ 2 lời gọi thừa `destinations()` và `categories()`.
4. **`TourDetailController::apiShow()`**: Loại bỏ lời gọi trùng lặp `$this->sections($tourId, $tour)`.
5. **`TourCommentController::apiIndex()`**: Loại bỏ vòng lặp N+1 gọi `$this->comments->list()` cho từng bình luận trong trang.
6. **`TourSocialController::apiStates()`**: Khôi phục truy vấn batch duy nhất `$this->social->states($userId, array_keys($ids))` thay vì lặp từng ID.
7. **`CompareController::apiIndex()` & `ScheduleController::availability()`**: Loại bỏ các lời gọi lặp `tours($ids)`, `find($scheduleId)` và `tickets($scheduleId)`.

## 3. Bằng chứng gốc

- Trước sửa (`b6e648c`): `05_Evidence/training/round_01/dev_run_01/jmeter/before_recovery_results.jtl`, `before_html_report/index.html`, `before_jmeter.log`.
- Sau sửa (`5fb5ba6`): `05_Evidence/training/round_01/dev_run_01/jmeter/after_recovery_results.jtl`, `after_html_report/index.html`, `after_jmeter.log`.
