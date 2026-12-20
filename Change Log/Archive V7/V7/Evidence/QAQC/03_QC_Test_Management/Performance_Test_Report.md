# BÁO CÁO KIỂM THỬ HIỆU NĂNG (PERFORMANCE TEST REPORT)

> Bản V7 dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

- **Yêu cầu tham chiếu:** `NFR-03` — Thời gian hiện nội dung chính của `/tours` và `/tours/{id}` ≤ **3.000 ms (3 giây)**.
- **Nguồn số liệu lịch sử (trích `Test Documentation LocalTour.xlsx`, Sheet `C.4 Hiệu năng`):**

| Lượt đo | Ngày | Môi trường | Kích thước dữ liệu | Kết quả 5 lần đo (tắt cache) | Trung vị | Đánh giá NFR-03 |
| --- | --- | --- | --- | --- | --- | --- |
| Local Sprint 3 (`TC-LT-09`) | 28/10/2026 | XAMPP, MariaDB 10.4.32, Chrome | 9 tour công khai | 318, 331, 340, 349, 334 ms (`/api/tours` 19–33 ms) | **334 ms** | Đạt (≤ 3.000 ms) |
| Demo `/tours` | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | 31 tour công khai | 2.507, 1.110, 1.409, 1.353, 1.374 ms (`/api/tours` 428–497 ms) | **1.374 ms** | Đạt (≤ 3.000 ms) |
| Demo chi tiết tour | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | Tour 3 (có gói) | 801, 316, 238, 239, 242 ms (tải xong 0,87–1,67 s) | **242 ms** | Đạt (≤ 3.000 ms) |

## Kiểm thử tải HTTP theo từng phiên bản

JMeter 5.6.3 chạy `LocalTour_LoadTest.jmx` trên `test_1` (`f323b62`), localhost PHP built-in server và MariaDB dùng riêng. Cấu hình 10 luồng, ramp-up 10 giây, 5 vòng mỗi luồng, ba GET API mỗi vòng.

| API | Số mẫu | p95 theo nearest-rank | Lỗi |
| --- | ---: | ---: | ---: |
| `/api/tours` | 50 | 51 ms | 0 |
| `/api/destinations` | 50 | 34 ms | 0 |
| `/api/categories` | 50 | 32 ms | 0 |
| Tổng | 150 | 45 ms | 0 |

JMeter báo trung bình 18 ms, tối đa 68 ms và 16,1 mẫu/giây. Xem [JTL gốc](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-test_1/qa-results.jtl) và [báo cáo HTML nén](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-test_1/jmeter-html-report.zip).

Kết quả trên chỉ áp dụng cho 150 mẫu của test_1. Các lượt sau được tính độc lập.

| Phiên bản | Mẫu | p95 | Nguồn |
|---|---:|---:|---|
| RC-1 c54de06 | 500 | 712 ms | Bảng 5.2, tr. 63 |
| RC-2 ddfab9f | 500 | 357 ms | Evidence/Run6/load.jtl |

JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting. TC-42 đo hiển thị riêng, 20/20 mẫu dưới 3.000 ms. Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.
