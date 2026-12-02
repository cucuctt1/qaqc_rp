# Kết quả QA/QC bổ sung trên `test_1`

Ngày chạy 02/12/2026 (+07:00). Source ứng dụng tại `qaqc_rp` commit `f323b62` (LocalTour baseline `c3859d5`). Các lần chạy lại dùng cùng source ứng dụng và phiên bản script/collection trong workspace. Môi trường Windows 11 Pro, PHP 8.2.12, MariaDB 10.4.32, DB mẫu `db_localtour_qa`, web `127.0.0.1:8088`, Chrome 158.0.8127.37 headless. MariaDB chạy bằng datadir mới và bind `127.0.0.1:3308`.

## Sổ kết quả chạy bổ sung

| Lượt | Phạm vi | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| Cài mới | Import 42 script, 40 bảng, 184 stored procedure | Đạt | [install.log](install.log) |
| Kiểm tra cài đặt | PHP, extension, schema, dữ liệu mẫu, quyền ghi | 15 OK, 3 cảnh báo, 0 lỗi | [check-install.log](check-install.log) |
| Bảo vệ dữ liệu cài đặt | Chạy lại installer trên DB QA đã có dữ liệu | Từ chối ghi đè, exit 1 theo mong đợi | [install-refuses-overwrite.log](install-refuses-overwrite.log) |
| PHP lint | 182 tệp ứng dụng | 182 đạt, 0 lỗi | [php-lint.log](php-lint.log) |
| PHP CLI | 8 ca offline và 2 ca DB integration | 10 đạt | [php-test.log](php-test.log) |
| HTTP vòng 1 | Danh sách, chi tiết, 404, chuyển hướng admin, đăng nhập, đặt tour và chống tạo đơn trùng | 6 đạt | [http-smoke-round1.tap](http-smoke-round1.tap) |
| Postman qua Newman vòng 1 | 10 request, 17 assertion | 15 đạt, 2 lỗi kỳ vọng ở destinations/categories | [JUnit vòng 1](postman-junit.xml) |
| Postman qua Newman retest | 10 request, 17 assertion | 17 đạt sau khi sửa kỳ vọng thành `data.destinations` và `data.categories` theo hợp đồng | [JUnit retest](postman-retest-junit.xml) |
| HTTP vòng 2 | Thêm kiểm tra sai mật khẩu và trạng thái cổng thanh toán | 5 đạt, 1 lỗi kỳ vọng status login | [http-smoke-round2.tap](http-smoke-round2.tap) |
| HTTP retest | Kiểm tra lại status 401 và nội dung thông báo khi sai mật khẩu | 6 đạt, 0 lỗi | [http-smoke-retest.tap](http-smoke-retest.tap) |
| Selenium | Home, catalog, form login, chuyển hướng admin | 4 đạt, không chụp ảnh | [selenium-results.json](selenium-results.json) |
| JMeter | 10 luồng, ramp-up 10 giây, 5 vòng, 3 GET API | 150 mẫu, 0 lỗi, p95 45 ms | [JTL](qa-results.jtl), [HTML](jmeter-html-report.zip) |

Hai lỗi assertion Postman và một lỗi kỳ vọng status HTTP thuộc bộ test. API trả đúng cấu trúc được mô tả ở R3/R4 và trang đăng nhập trả thông báo đúng hướng dẫn cài đặt. Các lượt chạy lại đạt trên cùng phiên bản ứng dụng. JMeter lần đầu mất đầu ra JTL do đường dẫn workspace có dấu bị batch Java diễn giải sai. Kết quả trong bảng dùng lượt chạy lại từ đường dẫn tạm không dấu, có JTL và HTML kiểm chứng được.

## Biên bản cài đặt bổ sung theo S6-05

Đây là kết quả một máy QA được lập trong lượt mới. Mã nguồn có sẵn từ Git của `qaqc_rp`. PHP chạy qua XAMPP ở `C:\xampp`, ứng dụng dùng PHP built-in server, MariaDB dùng datadir tạm thay cho instance mặc định của XAMPP.

| Bước | Kết quả | Ghi chú |
| --- | --- | --- |
| B01–B06 | Đạt | PHP, source, MariaDB local, `.env`, import mới và kiểm tra bộ cài từ chối ghi đè. Cổng DB 3308. |
| B07 | Chưa chạy | Chưa thực hiện quy trình xóa/cài lại bằng `--fresh`. |
| B08–B09 | Đạt | Tạo tài khoản quản trị QA; `check_install.php` 15 OK, 3 cảnh báo, 0 lỗi. |
| B10–B11 | Bỏ qua | Lượt này dùng PHP built-in server. |
| B12–B14 | Đạt | Catalog và chi tiết hiển thị; từ chối mật khẩu sai, đăng nhập đúng vào Tổng quan. Cổng web 8088. |
| B15 | Kiểm tra một phần | Tạo tài khoản, tạo đơn và chuyển tới trang thanh toán đạt qua HTTP. Chưa đối chiếu riêng màn hình Đơn của tôi. |
| B16 | Kiểm tra một phần | Trang thanh toán hiển thị VNPay và VietQR tạm ngưng; chưa đối chiếu đơn này trong danh sách quản trị. |
| B17 | Chưa chạy | Chưa đăng ký Task Scheduler. |
| B18 | Bị chặn | Chưa có cấu hình VNPay/VietQR sandbox. |
| B19 | Đạt | Đăng nhập sai mật khẩu trả thông báo đúng với hướng dẫn. |

Kết luận lượt cài này: ứng dụng cài và chạy được trên máy QA. Còn thiếu kết quả cài trên máy độc lập khác, kiểm thử đầy đủ các luồng Must, kết quả sandbox, SonarQube và UAT chính thức do PCG xác nhận. Các lượt này bổ sung bằng chứng kiểm thử nội bộ cho `test_1`. Workbook lịch sử chưa được đồng bộ với lượt mới.
