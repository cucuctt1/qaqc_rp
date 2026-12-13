# Kiểm thử khách hàng và thông số vận hành

Ngày 02/12/2026. System Test nội bộ trên `test_1`, commit `fbe2507`, PHP 8.2.12 và MariaDB 10.4.32 với DB mẫu `db_localtour_qa`.

| Mã ca | Trạng thái | Kết quả |
| --- | --- | --- |
| TC-15 | Pass | Tour mẫu có đánh giá đã duyệt, chờ duyệt và bị từ chối. API chỉ trả đánh giá đã duyệt, điểm trung bình và số lượng khớp DB. Đánh giá bị từ chối không hiện trên trang. Tour không có đánh giá hiện đúng trạng thái trống. |
| TC-16 | Pass | Mật khẩu 7 ký tự bị từ chối, 8 ký tự đăng ký và đăng nhập được. DB lưu bcrypt. Email trùng khác hoa thường bị từ chối, đăng nhập sai trả 401, CSRF sai bị từ chối. Đăng xuất với CSRF sai giữ phiên, đăng xuất hợp lệ đóng phiên. |
| TC-29 | Pass | Bốn thông số ngoài giới hạn bị từ chối và không ghi log thay đổi. Giá trị hợp lệ ghi người sửa, giờ sửa và lịch sử. Đơn mới giữ chỗ 5 phút với phí 12,5%. Lịch thử sát giờ đóng theo ngưỡng cũ 60 phút và nhận đặt khi ngưỡng đổi thành 0. Procedure áp dụng hạn VietQR 168 giờ và mặc định 24 giờ khi cấu hình thử thiếu hoặc không hợp lệ. Bốn giá trị ban đầu được khôi phục và lịch thử đã hủy. |

[Lượt kiểm chứng cuối](verified-run.tap) đạt **3/3**. Các lượt trước được giữ để đối chiếu quá trình mở rộng phạm vi. Cấu hình VietQR được kiểm tra qua procedure nội bộ, chưa có kết quả giao dịch sandbox hoặc UAT của PCG.
