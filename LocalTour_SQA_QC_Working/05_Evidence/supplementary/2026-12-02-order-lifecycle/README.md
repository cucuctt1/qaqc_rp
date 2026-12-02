# Kiểm thử hết hạn giữ chỗ và hủy đơn

Ngày 02/12/2026 trên nhánh `test_1`, commit ứng dụng `1c7111d`. Windows 11, PHP 8.2.12, MariaDB 10.4.32, database mẫu `db_localtour_qa` trên loopback. Runner tạo đơn riêng bằng form/API của ứng dụng. Các trạng thái thanh toán và mốc hết hạn cần kiểm tra được chuẩn bị bằng dữ liệu mẫu trên những đơn vừa tạo.

| Mã ca | System Test | Kết quả |
| --- | --- | --- |
| TC-13 | Pass | `expire_holds.php` giữ nguyên hai đơn khi còn hạn. Sau khi đặt hai mốc hết hạn vào quá khứ, đơn chưa thanh toán bị hủy, lịch nhận lại đúng một chỗ và có đúng một sự kiện `hold_expired`. Đơn có khoản chờ đối chiếu giữ nguyên trạng thái và chỗ. Chạy lại không nhả thêm chỗ. |
| TC-23 | Pass | Đơn legacy hiện lựa chọn Xác nhận chỗ và giá. Đơn mới không hiện lựa chọn này. Gửi trạng thái Chờ thanh toán lần nữa trả `409`, trạng thái và sức chứa không đổi. |
| TC-24 | Pass | Hủy thiếu lý do trả `422`. Hủy có lý do ghi lịch sử và trả chỗ. Đơn thử được admin xác nhận nhận tiền từ khoản mẫu, sau đó hủy tạo đúng một yêu cầu hoàn tiền ở trạng thái `requested`, đúng bằng số tiền của khoản thanh toán. |

[Lượt cuối](order-final.tap) đạt **5/5** gồm bài kiểm tra và bước con. [Lượt đầu](order-first-run.tap) ghi nhận lỗi selector của runner: UI dùng radio, còn assertion tìm `option`. HTML của trang đã được lược bỏ khỏi log lượt đầu để giữ kín token phiên QA và thông tin của đơn mẫu. HTTP `409` và `422` trong lượt cuối là kết quả mong đợi.

Phạm vi này kiểm tra bộ xử lý hết hạn bằng CLI và nghiệp vụ quản trị nội bộ. Chưa kiểm chứng triển khai Windows Task Scheduler, tích hợp VNPay/VietQR sandbox hoặc UAT do PCG chạy. Không có giao dịch tiền thật.
