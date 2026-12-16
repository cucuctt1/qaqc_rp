# BÁO CÁO KIỂM THỬ HIỆU NĂNG (PERFORMANCE TEST REPORT)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Tải cục bộ.** JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting.  
Nguồn trong gói LocalTour V7, Bảng 4.16, tr. 59 và Evidence/Run6/load.jtl.

**EXC-HASH-001.** Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.  
Nguồn trong gói LocalTour V7, Mục 3.2.5 và tr. 67.

**Dữ liệu thử.** Tách CSDL mẫu theo lượt chạy. Bộ catalog có 27 tour sau điều chỉnh trạng thái, Postman có 29 tour. TC-08 dùng hai phiên gửi nối tiếp. Chưa chứng minh xử lý đồng thời trên hosting.  
Nguồn trong gói LocalTour V7, README.md và Evidence/Run6.

---


- **Yêu cầu tham chiếu:** `NFR-03` — Thời gian hiện nội dung chính của `/tours` và `/tours/{id}` ≤ **3.000 ms (3 giây)**.
- **Nguồn số liệu lịch sử (trích `Test Documentation LocalTour.xlsx`, Sheet `C.4 Hiệu năng`):**

| Lượt đo | Ngày | Môi trường | Kích thước dữ liệu | Kết quả 5 lần đo (tắt cache) | Trung vị | Đánh giá NFR-03 |
| --- | --- | --- | --- | --- | --- | --- |
| Local Sprint 3 (`TC-LT-09`) | 28/10/2026 | XAMPP, MariaDB 10.4.32, Chrome | 9 tour công khai | 318, 331, 340, 349, 334 ms (`/api/tours` 19–33 ms) | **334 ms** | Đạt (≤ 3.000 ms) |
| Demo `/tours` | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | 31 tour công khai | 2.507, 1.110, 1.409, 1.353, 1.374 ms (`/api/tours` 428–497 ms) | **1.374 ms** | Đạt (≤ 3.000 ms) |
| Demo chi tiết tour | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | Tour 3 (có gói) | 801, 316, 238, 239, 242 ms (tải xong 0,87–1,67 s) | **242 ms** | Đạt (≤ 3.000 ms) |

## Kiểm thử tải bổ sung trên máy QA, 02/12/2026

JMeter 5.6.3 chạy `LocalTour_LoadTest.jmx` trên `test_1` (`f323b62`), localhost PHP built-in server và MariaDB dùng riêng. Cấu hình 10 luồng, ramp-up 10 giây, 5 vòng mỗi luồng, ba GET API mỗi vòng.

| API | Số mẫu | p95 theo nearest-rank | Lỗi |
| --- | ---: | ---: | ---: |
| `/api/tours` | 50 | 51 ms | 0 |
| `/api/destinations` | 50 | 34 ms | 0 |
| `/api/categories` | 50 | 32 ms | 0 |
| Tổng | 150 | 45 ms | 0 |

JMeter báo trung bình 18 ms, tối đa 68 ms và 16,1 mẫu/giây. Xem [JTL gốc](../05_Evidence/supplementary/2026-12-02-test_1/qa-results.jtl) và [báo cáo HTML nén](../05_Evidence/supplementary/2026-12-02-test_1/jmeter-html-report.zip).

Kết quả chỉ áp dụng cho GET API trên máy QA. Chỉ số tải này chưa đo thời gian hiển thị nội dung chính của trình duyệt theo `NFR-03`, các tuyến ngoài kịch bản hoặc năng lực của môi trường demo. Các số đo lịch sử ở trên dùng một người dùng.
