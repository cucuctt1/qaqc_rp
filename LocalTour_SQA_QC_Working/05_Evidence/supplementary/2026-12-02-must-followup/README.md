# Kiểm thử bổ sung các ca Must trên `test_1`

Ngày 02/12/2026 lúc 20:11 +07:00. Ứng dụng tại `a9fa417` trên `test_1`, sử dụng dữ liệu mẫu trong MariaDB `db_localtour_qa` và PHP 8.2.12 tại `127.0.0.1:8088`. Runner HTTP bổ sung đạt **12/12** bài kiểm tra và bước con. [Kết quả TAP](must-http-first-run.tap)

| Mã ca | Phạm vi kiểm tra đạt | Phần còn thiếu |
| --- | --- | --- |
| TC-03 | Tìm đúng tour, tìm không có kết quả, lọc điểm đến và sắp xếp giá hai chiều qua API | Kiểm tra thao tác xóa lọc và URL trên UI |
| TC-04 | So sánh đúng danh sách 2–3 tour, từ chối so sánh 4 tour | Đối chiếu từng tiêu chí hiển thị và đơn vị giá trên UI |
| TC-05 | Từ chối tổng giá cũ, trả đúng giá vé và giữ nguyên số chỗ | Kiểm thử đủ tổ hợp vé, phụ thu và điều kiện áp dụng |
| TC-06 | Tạo đơn, giữ một chỗ, gửi lại đúng mã và không giữ thêm chỗ | Kiểm thử tour có gói và đo thời hạn giữ chỗ |
| TC-08 | API báo đúng khi số khách bằng hoặc vượt chỗ còn lại | Kiểm thử tạo đơn bằng/vượt sức chứa và đặt đồng thời |
| TC-10 | Đơn hiển thị trong Đơn của tôi và ở trạng thái Chờ thanh toán | VNPay sandbox và toàn bộ phạm vi ca |
| TC-22 | Tìm đúng mã đơn từ trang quản trị và mở chi tiết | Đối chiếu toàn bộ trường, lọc và phạm vi dữ liệu |

Ghi `Partial` cho bảy ca trên trong tab `QA_test_1_2026-12-02` của [Test Execution Register](../../../03_QC_Test_Management/Test_Execution_Register.xlsx). Các bước thanh toán end-to-end bị chặn do thiếu cấu hình QA. Các luồng đơn vị tổ chức chưa chạy. Kết quả của đợt này là kiểm thử nội bộ.
