# BÁO CÁO KIỂM THỬ HIỆU NĂNG APACHE JMETER — ROUND 2

- **Công cụ:** Apache JMeter `5.6.3` (CLI non-GUI mode)
- **Kịch bản:** `LocalTour_LoadTest.jmx` (`10` Virtual Users, `5s` ramp-up, `5` loops = `150` samples mỗi build)
- **Mục tiêu:** Xác minh độc lập lỗi hiệu năng **`TRN-DEF-011`**

| Chỉ số hiệu năng | Round 1 Legacy (`b6e648c`) | Round 2 Recovery (`5fb5ba6`) | Round 2 Reference (`c3859d5`) | Đánh giá Recovery vs Legacy |
| --- | --- | --- | --- | --- |
| Tổng số samples | 150 | **150** | 150 | Khớp kịch bản |
| Error Rate (%) | 0.00% | **0.00%** | 0.00% | Đạt |
| Average Latency | 275.0 ms | **20.0 ms** | 17.5 ms | **Giảm 92.7%** (tương đương Reference) |
| Median (p50) | — | **19 ms** | 16 ms | Ổn định |
| p95 Latency | — | **46 ms** | 36 ms | Đạt chuẩn NFR (< 2000 ms) |
| Max Latency | 621 ms | **68 ms** | 82 ms | **Giảm 89.0%** |
| Throughput | 18.9 req/s | **16.4 req/s** | 16.3 req/s | Khớp Reference (`16.3 req/s`) |

- **Kết luận:** **`TRN-DEF-011` đạt `Verified`**. Toàn bộ hiện tượng N+1 / truy vấn lặp gây chậm 12× đã được loại bỏ hoàn toàn.
- **Bằng chứng:** `05_Evidence/training/round_02/jmeter/recovery_10vu.jtl`, `reference_10vu.jtl`, `jmeter_r2_summary.json`, và HTML dashboards `html_recovery_10vu/`, `html_reference_10vu/`.
