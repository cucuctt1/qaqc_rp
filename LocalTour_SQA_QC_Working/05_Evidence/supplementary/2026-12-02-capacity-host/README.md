# Kiểm thử sức chứa và khu đơn vị tổ chức

Lượt chạy ngày 02/12/2026 trên `test_1`, commit ứng dụng `6cb2511` (source LocalTour baseline `c3859d5`). Dữ liệu mẫu trong `db_localtour_qa` trên MariaDB 10.4.32. Hai tiến trình PHP 8.2.12 lắng nghe lần lượt ở `127.0.0.1:8088` và `127.0.0.1:8089` dùng chung database QA.

| Mã ca | Trạng thái | Kết quả |
| --- | --- | --- |
| TC-08 | Pass | Lịch còn 2 chỗ. Đặt 3 trả `409 no_seats`, số đơn và số chỗ đã giữ không đổi. Đặt 2 trả `201`, tạo đúng một đơn và đưa số chỗ còn lại về 0. Trong lượt riêng, hai khách gửi yêu cầu song song qua hai tiến trình PHP khi còn 1 chỗ. Một yêu cầu trả `201`, một yêu cầu trả `409 no_seats`. MariaDB xác nhận tăng đúng một đơn và một chỗ giữ. |
| TC-25 | Partial | Admin cấp mật khẩu cho hai tài khoản mẫu được duyệt. Cả hai đăng nhập được khu `/host`, và `/admin` trả `403`. Còn thiếu tài khoản ngừng hợp tác và kiểm tra vai trò khách hàng. |
| TC-26 | Partial | Mỗi đơn vị thấy tour của mình và nhận `404` khi mở tour mẫu của bên kia. Chủ tour đã duyệt tạo được bản sửa, mở được trang chỉnh sửa, rồi hủy bản sửa thử. Bên kia không mở được bản sửa. Tour gốc vẫn công khai. Còn thiếu lưu thay đổi, gửi duyệt, kiểm tra khóa khi chờ duyệt và ngừng hiển thị. |
| TC-27 | Partial | Mỗi đơn vị thấy đúng đơn mẫu của mình trong danh sách và chi tiết. Đơn bên kia trả `404` theo cả hai chiều. Trang chi tiết không có liên kết quản trị đơn. Còn thiếu đối chiếu đầy đủ các trường được phép hiển thị và các thao tác trong toàn bộ phạm vi ca. |

Lượt tổng hợp [capacity-host-final.tap](capacity-host-final.tap) đạt **8/8** gồm bài kiểm tra và bước con. Lượt [host-revision-final.tap](host-revision-final.tap) chạy riêng khu đơn vị tổ chức, đạt **6/6** gồm kiểm tra vòng đời bản sửa. Các log chạy trước ghi lại lỗi trong truy vấn đối chiếu của runner (dùng sai tên trường và một bí danh SQL không hợp lệ). Các truy vấn lỗi dừng trước khi tạo đơn kiểm thử.

Chạy lại cần DB mẫu còn ít nhất hai lịch phù hợp và tài khoản QA dùng một lần. Runner gửi yêu cầu vào hai cổng loopback cố định, tạo đơn thử để đối chiếu sức chứa và cấp lại mật khẩu cho hai tài khoản mẫu trên DB QA. Mật khẩu phát sinh không được lưu vào log.
