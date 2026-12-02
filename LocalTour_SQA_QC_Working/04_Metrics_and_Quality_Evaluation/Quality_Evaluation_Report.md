# BÁO CÁO ĐÁNH GIÁ CHẤT LƯỢNG SẢN PHẨM (QUALITY EVALUATION REPORT)

| Thuộc tính | Giá trị |
| --- | --- |
| Sản phẩm đánh giá | LocalTour (Sprint 6 / CR2, commit baseline `c3859d5`, nhánh QA `cd46c1f`) |
| Ngày lập | 2026-12-02 |
| Mô hình chất lượng | ISO/IEC 25010 (chỉ đánh giá các đặc tính có dữ liệu kiểm chứng; không chấm điểm số tổng hợp tùy ý) |

## Đánh giá theo từng đặc tính chất lượng

| Đặc tính | Bằng chứng hiện có | Kết luận | Mức độ tin cậy | Giới hạn chính |
| --- | --- | --- | --- | --- |
| **Functional Suitability** | 39/39 US đã triển khai; Nội bộ 15/11: 64/64 (53 Đạt + 11 Đạt*); PCG 19/11: 28 Đạt, 32 Một phần, 2 Fail, 2 Blocked; Nội bộ 21/11: 8/8 Đạt. | Triển khai đầy đủ phạm vi MVP/CR2 nhưng **chưa hoàn tất nghiệm thu độc lập**. | Trung bình – Cao (về triển khai), Thấp (về nghiệm thu PCG) | PCG chưa chạy lại UAT sau sửa lỗi 20–21/11. |
| **Security** | 78/78 web POST có CSRF; 0 SQL trực tiếp; 0 bí mật hardcode; VNPay HMAC-SHA512 & XSS/Open Redirect unit test Pass; PCG UAT-30/46/47/54 Đạt. | **Tốt** ở mức kiến trúc và kiểm thử tĩnh/unit. | Cao (tĩnh/unit), Trung bình (động) | Chưa pentest động toàn diện. |
| **Reliability & Data Integrity** | 40 bảng / 184 SP khớp; 21/21 lỗi đã đóng nội bộ (DEF-16 High đã sửa múi giờ); chống đặt trùng bằng `request_token`. | **Đạt yêu cầu cơ bản** trong phạm vi đồ án. | Trung bình | Chưa thử lỗi ngắt kết nối giữa mọi transaction; DB integration test đang SKIP. |
| **Performance Efficiency** | Local 28/10: trung vị 334 ms; Demo 24/11: `/tours` 1.374 ms, chi tiết 238–801 ms (đạt ≤ 3.000 ms). | **Đạt NFR-03** ở mức 1 người dùng. | Thấp – Trung bình | Chưa có load test nhiều người dùng (JMeter). |
| **Installability** | Có bộ script `install_database.php`, `create_admin.php`, `check_install.php` (demo 20/11: 17 OK, 0 lỗi). | **Chưa đủ bằng chứng cài đặt đa máy**. | Thấp | Biên bản S6-05 trống 0/3 máy (`NC-03`). |
| **Maintainability & Testability** | 182/182 tệp PHP sạch cú pháp; tách lớp MVC rõ; đã bổ sung bộ kiểm thử tự động CLI (19/19 Pass). | **Khá tốt**, đã cải thiện rõ khả năng hồi quy tự động. | Cao | Chưa có báo cáo độ phủ dòng mã (line coverage). |

## Kết luận tổng thể
- **Trạng thái nghiệm thu sản phẩm:** **Chưa đủ điều kiện nghiệm thu** (do thiếu lượt UAT lại của PCG và biên bản thử cài đặt S6-05).
- **Trạng thái sẵn sàng viết báo cáo môn SQA/QC:** **Conditionally Ready** — toàn bộ số liệu, truy vết, defect, UAT và kiểm chứng bổ sung đã đầy đủ, trung thực và đối chiếu được; báo cáo có thể viết ngay với điều kiện giữ nguyên kết luận trung thực về các hạn chế mở (`BLK-01`–`BLK-05`).
