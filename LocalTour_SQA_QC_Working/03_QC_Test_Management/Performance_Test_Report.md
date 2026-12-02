# BÁO CÁO KIỂM THỬ HIỆU NĂNG (PERFORMANCE TEST REPORT)

- **Yêu cầu tham chiếu:** `NFR-03` — Thời gian hiện nội dung chính của `/tours` và `/tours/{id}` ≤ **3.000 ms (3 giây)**.
- **Nguồn số liệu lịch sử (trích `Test Documentation LocalTour.xlsx`, Sheet `C.4 Hiệu năng`):**

| Lượt đo | Ngày | Môi trường | Kích thước dữ liệu | Kết quả 5 lần đo (tắt cache) | Trung vị | Đánh giá NFR-03 |
| --- | --- | --- | --- | --- | --- | --- |
| Local Sprint 3 (`TC-LT-09`) | 28/10/2026 | XAMPP, MariaDB 10.4.32, Chrome | 9 tour công khai | 318, 331, 340, 349, 334 ms (`/api/tours` 19–33 ms) | **334 ms** | Đạt (≤ 3.000 ms) |
| Demo `/tours` | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | 31 tour công khai | 2.507, 1.110, 1.409, 1.353, 1.374 ms (`/api/tours` 428–497 ms) | **1.374 ms** | Đạt (≤ 3.000 ms) |
| Demo chi tiết tour | 24/11/2026 | `https://localtour.alwaysdata.net`, Chrome 157 headless | Tour 3 (có gói) | 801, 316, 238, 239, 242 ms (tải xong 0,87–1,67 s) | **242 ms** | Đạt (≤ 3.000 ms) |

## Giới hạn bắt buộc phải nêu trong báo cáo
1. Toàn bộ số đo trên chỉ phản ánh **1 người dùng tại 1 thời điểm** (single-user latency).
2. **Chưa thực hiện kiểm thử tải / nhiều người dùng đồng thời (JMeter load/stress test)**; không có căn cứ kết luận khả năng chịu tải đồng thời. Đặc tả kịch bản JMeter đã được chuẩn bị sẵn tại `03_QC_Test_Management/Tools/LocalTour_JMeter_Plan_Spec.md`.
