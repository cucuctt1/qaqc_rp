# BÁO CÁO KIỂM THỬ HIỆU NĂNG APACHE JMETER — VÒNG 1

| Thuộc tính | Giá trị |
|---|---|
| **Công cụ thực tế** | Apache JMeter `5.6.3` (non-GUI CLI, Java 21) |
| **Test Plan (.jmx)** | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/LocalTour_LoadTest.jmx` |
| **Cấu hình tải** | `10` Virtual Users, Ramp-up `5s`, `5` Loops (`150` mẫu / lượt, 3 endpoint: `/api/tours`, `/api/destinations`, `/api/categories`) |
| **Điều kiện dừng an toàn** | Chạy cục bộ độc lập (`127.0.0.1:8088` vs `127.0.0.1:8090`); dừng ngay nếu tỷ lệ lỗi HTTP 5xx > 10% |
| **Ngưỡng NFR tham chiếu** | `NFR-03`: Thời gian phản hồi p95 ≤ `3.000 ms`, tỷ lệ lỗi 5xx < `1%`, không suy giảm nghiêm trọng so với baseline |
| **Ngày thực thi** | `2026-12-02` |

## 1. So sánh hiệu năng thực tế: Legacy (`8088`) vs Reference (`8090`)

| Endpoint | Samples | Reference Avg | Legacy Avg | Mức chậm (Avg) | Reference p95 | Legacy p95 | Mức chậm (p95) | Reference Max | Legacy Max | Err % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `GET /api/categories` | 50 | 18.0 ms | **280.8 ms** | **15.6×** | 32 ms | **592 ms** | **18.5×** | 35 ms | **611 ms** | 0.00% |
| `GET /api/destinations` | 50 | 15.5 ms | **231.5 ms** | **14.9×** | 31 ms | **453 ms** | **14.6×** | 33 ms | **525 ms** | 0.00% |
| `GET /api/tours` | 50 | 38.2 ms | **313.1 ms** | **8.2×** | 62 ms | **498 ms** | **8.0×** | 73 ms | **621 ms** | 0.00% |
| **Tổng hợp (Summary)** | **150** | **23.0 ms** | **275.0 ms** | **12.0×** | — | — | — | **73 ms** | **621 ms** | **0.00%** |

- **Throughput:** Reference đạt `30.7 req/s` (hoàn thành trong 5 giây); Legacy tụt xuống `18.9 req/s` (mất 8 giây).

## 2. Phân tích nguyên nhân & Đánh giá NFR-03
- Dù ở mức tải nhỏ cục bộ (10 VU) p95 của Legacy (`453–592 ms`) chưa vượt trần cứng `3.000 ms` của NFR-03, độ trễ đã **xấu đi từ 8× đến 18,5×** so với bản tham chiếu trên cùng phần cứng và cùng CSDL.
- Nguyên nhân trực tiếp đã được xác minh là lỗi **`TRN-DEF-011`** (truy vấn N+1 trong `TourListController::presentTour()` gọi `destinations()` và `categories()` cho từng tour trong 29 tour = 58 truy vấn thừa mỗi lần tải `/api/tours`; `apiDestinations()` chạy thừa full catalog search + JSON round-trip; `apiCategories()` gọi thừa `destinations()` và `categories()`).
- **Kiểm thử tranh chấp sức chứa (Concurrency):** Đã thực thi trên 2 tiến trình PHP độc lập (`127.0.0.1:8088` và `127.0.0.1:8089`) qua `TC-08` trong `RUN-R1-HTTP-01` (`EV-R1-009`), xác nhận cơ chế khóa hàng CSDL không bị overbooking khi 2 yêu cầu tranh chấp chỗ cuối cùng, nhưng API/UI bị chặn bởi lỗi off-by-one `TRN-DEF-002`.

## 3. Bằng chứng gốc
- Legacy JTL & HTML Dashboard: `05_Evidence/training/round_01/jmeter/legacy_results.jtl` (`EV-R1-019`), `legacy_html_report/index.html` (`EV-R1-020`).
- Reference JTL & HTML Dashboard: `05_Evidence/training/round_01/jmeter/ref_results.jtl` (`EV-R1-021`), `ref_html_report/index.html` (`EV-R1-022`).
