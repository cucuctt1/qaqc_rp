# Kiểm thử tài khoản, vòng duyệt tour và đơn của đơn vị tổ chức

Ngày 02/12/2026, chạy nội bộ trên `test_1` tại `162fb84` với PHP 8.2.12, MariaDB 10.4.32 và dữ liệu mẫu `db_localtour_qa`. Runner tạo tài khoản và tour QA bằng các form của ứng dụng trên `127.0.0.1:8088`. Hai tài khoản đơn vị có sẵn dùng để kiểm tra phân quyền hai chiều với các đơn mẫu. Không lưu mật khẩu, dữ liệu liên hệ hoặc mã thanh toán vào log.

| Mã ca | Trạng thái System Test | Kết quả kiểm tra |
| --- | --- | --- |
| TC-25 | Pass | Admin thêm đơn vị, từ chối mật khẩu 7 ký tự, cấp mật khẩu hợp lệ. Đơn vị chờ duyệt chưa đăng nhập được, đơn vị đã duyệt đăng nhập được, ngừng hợp tác thì phiên cũ bị đóng và lượt đăng nhập mới bị từ chối. Tài khoản khách bị từ chối ở khu đơn vị. Đơn vị bị từ chối ở khu admin và ở trang đặt tour. Email đã dùng cho tài khoản khách bị từ chối khi dùng để thêm đơn vị. |
| TC-26 | Pass | Tạo nháp, lưu chỉnh sửa, gửi duyệt, khóa chỉnh sửa khi chờ duyệt, từ chối kèm lý do, sửa và gửi lại, phê duyệt. Bản sửa của tour đã duyệt vẫn tách khỏi nội dung công khai cho tới khi admin phê duyệt. Tour QA không còn công khai sau khi ngừng hiển thị. Lượt kiểm tra cũng xác nhận đơn vị thứ hai nhận 404 với tour hoặc bản sửa của bên kia. |
| TC-27 | Pass | Hai đơn vị lọc, mở đơn của mình và nhận 404 khi mở đơn của bên kia. Trường liên hệ và voucher khớp với dữ liệu mẫu theo UAT-46. Mã giao dịch thanh toán có giá trị trong DB và không xuất hiện trên trang của đơn vị. Trang chi tiết không có form chỉnh sửa hoặc xử lý thanh toán. |

[Lượt cuối](provider-final.tap) đạt **12/12** bài kiểm tra và bước con. Hai log trước ghi nhận lỗi ở runner: cần đọc kết quả MariaDB bằng `utf8mb4`, và trường `payments.reference` của các đơn mẫu là `NULL`. Lượt cuối xác nhận mã giao dịch `provider_txn_id` có giá trị nhưng không hiển thị. Phần so sánh tham chiếu thanh toán chỉ áp dụng khi mẫu có tham chiếu.

Phạm vi này là System Test nội bộ. Chưa thực hiện các kịch bản UAT tích hợp như sửa giá vé trên lịch, hủy/hoàn tiền của đơn đang hoạt động trước khi ngừng hiển thị, hoặc tạo đơn đã thanh toán qua VietQR. Hai đơn đã thanh toán dùng trong `TC-27` đến từ dữ liệu mẫu, chưa chứng minh giao dịch sandbox trên bản chạy này.
