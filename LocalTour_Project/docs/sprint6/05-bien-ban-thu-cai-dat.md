# Biên bản thử cài đặt LocalTour trên máy khác

| Mục | Nội dung |
| --- | --- |
| Sprint | Sprint 6 – Hướng dẫn cài đặt, đóng gói demo và thử cài trên máy khác (13/11 – 19/11/2026) |
| WBS | 6.4 Thử cài trên máy khác |
| Người phụ trách | Lê Trung Phong, Nguyễn Minh Thức, Nguyễn Tuấn Khôi |
| Căn cứ | [02 – Hướng dẫn cài đặt](02-huong-dan-cai-dat.md); các script cài đặt trong `src/scripts` (6.3 Đóng gói demo) |
| Phiên bản mã nguồn thử | Mã commit: `c54de06` (nhánh `main`). Máy 2: `c54de06` (nhánh `main`), clone ngày 03/12/2026 · Máy 3: `c54de06` (nhánh `main`), clone ngày 03/12/2026 |
| Trạng thái | Máy 2 đã thử đủ B01–B19 ngày 03/12/2026: 18 Đạt, 0 Không đạt, 1 Bỏ qua, cài đặt thành công ([kết quả và bằng chứng](../../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md)). Máy 3 đã thử đủ B01–B19 ngày 03/12/2026: 18 Đạt, 0 Không đạt, 1 Bỏ qua, cài đặt thành công ([kết quả và bằng chứng](../../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md)). Máy 1 đã ghi thông tin máy cho lượt 02/12/2026 và có log cài sạch 03/12 (`14 OK, 0 lỗi`); bảng B01–B19 của Máy 1 chờ điền bổ sung. |

## 1. Cách điền

1. Mỗi người thử trên một máy chưa từng chạy LocalTour (hoặc dùng `DB_DATABASE` mới, chưa có trên máy), làm **đúng theo** [02 – Hướng dẫn cài đặt](02-huong-dan-cai-dat.md), không dùng bước nào ngoài hướng dẫn. Bước nào phải làm khác hướng dẫn thì ghi vào mục 4.
2. Mục 2: điền thông tin máy trước khi bắt đầu.
3. Mục 3: mỗi bước ghi một trong ba kết quả: **Đạt**; **Không đạt (Lxx)** với `Lxx` là số dòng ở mục 4; **Bỏ qua** kèm lý do (ví dụ máy không dùng Apache).
4. Mục 4: chép nguyên văn thông báo lỗi (dòng `LỖI` / `CẢNH BÁO` của script, lỗi trên trình duyệt, dòng cuối `src\storage\logs\app.log`), ghi nguyên nhân, cách đã xử lý và mục cần sửa trong hướng dẫn.
5. Không ghi mật khẩu, khóa thanh toán, số tài khoản hay địa chỉ IP thật vào biên bản hoặc ảnh chụp. Ảnh chụp màn hình đặt tên `<máy>-<bước>.png`, ví dụ `may2-B09.png`.
6. Thử xong: dừng built-in server (`Ctrl+C`), gỡ task (bước B17), Stop Apache / MySQL nếu máy không dùng tiếp.

## 2. Thông tin máy thử

| Mục | Máy 1 | Máy 2 | Máy 3 |
| --- | --- | --- | --- |
| Người thử | Lê Trung Phong | Nguyễn Minh Thức | Nguyễn Tuấn Khôi |
| Ngày thử | 02/12/2026 | 03/12/2026 | 03/12/2026 |
| Máy (laptop / PC, tên máy) | PC | Laptop (MSI Thin 15 B12UC) | PC (máy bàn) |
| Hệ điều hành (Windows 10 / 11, phiên bản) | Windows 11 | Windows 11 Pro 24H2 (build 26100) | Windows 10 Pro 22H2 (build 19045) |
| Phiên bản XAMPP | 8.2.12 | 8.0.30 (Apache 2.4.58 / MariaDB 10.4.32) | 8.2.12 |
| Phiên bản PHP (`php -v`, dòng đầu) | 8.2.12 | 8.4.0 (CLI/server qua `PHP_BIN`, XAMPP có PHP 8.0.30) | 8.2.12 |
| MySQL / MariaDB (dòng `Kết nối MySQL …` ở bước B05) | MariaDB 10.4.32 | MariaDB 10.4.32 (cổng 3306 cô lập) | MariaDB 10.4.32 |
| Thư mục cài XAMPP | `C:\xampp` | `C:\xampp` | `C:\xampp` |
| Thư mục mã nguồn | Downloads (ổ C) | `C:\xampp\htdocs\LocalTour_Project` | `C:\xampp\htdocs\LocalTour_Project` |
| Cách lấy mã nguồn (ZIP / Git) | Git clone | Git clone (`main`, `c54de06`) | Git clone (`main`, `c54de06`) |
| Cách chạy web (Apache / built-in server, cổng) | Truy cập site demo | Apache cổng 80 (B10–B11); built-in server `127.0.0.1:8088` (B12–B16, vì 8080 bận `tomcat8`) | Apache cổng 80 (B10–B11); built-in server `127.0.0.1:8080` (B12–B16) |
| `DB_DATABASE` | | `db_localtour_s605_m2` | `db_localtour_s605` |
| Trình duyệt (tên, phiên bản) | Brave | Microsoft Edge 158.0.4370.45 (EdgeCore headless qua Selenium WebDriver, có ảnh chụp) | Chrome 157.0.8103.81 (B10–B16 chạy bằng script điều khiển Chrome, có ảnh chụp) |
| Máy đã có LocalTour / `db_localtour` từ trước (Có / Không) | Có | Có (thử bằng MariaDB cô lập cổng 3306 + DB mới `db_localtour_s605_m2`, không đụng cổng 3308) | Có (thử bằng database mới, không đụng `db_localtour`) |

- Kho dùng để clone: [LocalTour_Project](https://github.com/kannar04/LocalTour_Project).
- Cột **Máy 2** đã được Nguyễn Minh Thức đối chiếu và chạy sạch đủ B01–B19 ngày 03/12/2026 (`c54de06`, `18 Đạt, 0 Không đạt, 1 Bỏ qua`). Cột **Máy 3** đã được Nguyễn Tuấn Khôi đối chiếu và chạy sạch đủ B01–B19 ngày 03/12/2026 (`c54de06`, `18 Đạt, 0 Không đạt, 1 Bỏ qua`). Cột Máy 1 chờ đối chiếu và điền bảng B01–B19.

## 3. Các bước thử

Mục trong cột “Hướng dẫn” là số mục của [02 – Hướng dẫn cài đặt](02-huong-dan-cai-dat.md).

| Bước | Hướng dẫn | Thao tác / lệnh | Kết quả mong đợi | Máy 1 | Máy 2 | Máy 3 |
| --- | --- | --- | --- | --- | --- | --- |
| B01 | 2 | `C:\xampp\php\php.exe -v` | Dòng đầu `PHP 8.2.x` trở lên. | | Đạt (`PHP 8.4.0` qua PATH/`PHP_BIN`, xem L02) | Đạt |
| B02 | 3 | Lấy mã nguồn (ZIP hoặc Git), đặt ở `C:\xampp\htdocs\LocalTour_Project` | Thư mục chứa trực tiếp `src`, `docs`; có `src\.env.example`. | | Đạt (`main`, `c54de06`) | Đạt |
| B03 | 4 | Start MySQL; `netstat -ano \| findstr :3306` | MySQL chạy, có dòng `LISTENING` ở cổng 3306. | | Đạt (`0.0.0.0:3306 LISTENING`) | Đạt |
| B04 | 5 | `cd /d …\LocalTour_Project\src`; `copy .env.example .env`; sửa `DB_DATABASE` nếu cần | `1 file(s) copied.`; `.env` có đủ dòng `DB_…`. | | Đạt (`db_localtour_s605_m2`) | Đạt |
| B05 | 6 | `scripts\install_database.bat` | Dòng `OK Database …: … bảng, … procedure (đủ như các file …)`. Ghi lại số bảng / procedure: | | Đạt: 40 bảng, 184 procedure | Đạt: 40 bảng, 184 procedure |
| B06 | 6 | Chạy lại `scripts\install_database.bat` | `LỖI Database … đã có … không cài đè.`, database không đổi. | | Đạt | Đạt |
| B07 | 6 | `scripts\install_database.bat --fresh`, gõ tên database rồi Enter | Cài lại thành công như B05. | | Đạt (gõ tên qua pipe) | Đạt (gõ tên qua pipe, xem RESULTS mục 4) |
| B08 | 7 | `C:\xampp\php\php.exe scripts\create_admin.php --email=admin@localtour.test --generate` | `OK Đã đặt mật khẩu mới cho admin@localtour.test …`, mật khẩu hiện một lần (không ghi vào biên bản). | | Đạt | Đạt |
| B09 | 7 | `C:\xampp\php\php.exe scripts\check_install.php` | `Kết quả: … OK, … cảnh báo, 0 lỗi.` Ghi lại dòng kết quả: | | Đạt: `Kết quả: 18 OK, 2 cảnh báo, 0 lỗi.` | Đạt: `Kết quả: 18 OK, 2 cảnh báo, 0 lỗi.` |
| B10 | 8 | Apache: Start Apache, mở `http://localhost/LocalTour_Project/src/public/` | Trang “Bảng tin du lịch” có 29 tour. | | Đạt: 29 tour | Đạt: 29 tour |
| B11 | 8 | Apache: mở `http://localhost/LocalTour_Project/src/.env` | Lỗi 403, không hiện nội dung file. | | Đạt: 403 | Đạt: 403 |
| B12 | 8 | Built-in server: `C:\xampp\php\php.exe -S 127.0.0.1:8080 -t public public/router.php`, mở `http://127.0.0.1:8080` | Màn hình lệnh báo `… Development Server (http://127.0.0.1:8080) started`; trang “Bảng tin du lịch” có 29 tour. | | Đạt: 29 tour (cổng `8088`, xem L01) | Đạt: 29 tour |
| B13 | 8 | Mở `/tours/c0000000-0000-4000-8000-000000000001` | Trang chi tiết “Hà Nội qua những món ăn phố cổ”. | | Đạt | Đạt |
| B14 | 8 | `/admin/login`: đăng nhập sai mật khẩu, rồi đúng mật khẩu ở B08 | Sai: “Email hoặc mật khẩu không đúng.”; đúng: trang “Tổng quan”. | | Đạt | Đạt |
| B15 | 8 | `/register` tạo tài khoản khách hàng, đặt tour 1 cho 1 người lớn | Đơn `LTxxxxxx` được giữ chỗ ngay và trang thanh toán của đơn mở ra (“Đã giữ chỗ cho đơn LTxxxxxx”); trong “Đơn của tôi” đơn ở trạng thái “Chờ thanh toán”. | | Đạt (LT511925) | Đạt (LT879325) |
| B16 | 8 | Xem trang thanh toán của đơn vừa đặt; quản trị viên mở “Đơn đặt tour” | Chưa có khóa thanh toán thử thì trang thanh toán hiện “VNPay đang tạm ngưng”, “VietQR đang tạm ngưng”; đơn có trong danh sách “Đơn đặt tour” của quản trị viên. | | Đạt | Đạt |
| B17 | 9 | `scripts\register_expire_task.bat`; `schtasks /Query /TN "LocalTour - Tu huy don qua han"`; `scripts\register_expire_task.bat /delete` | `SUCCESS … created`; trạng thái `Ready`; `SUCCESS … deleted`. | | Đạt (Ready, đã gỡ) | Đạt (Ready, đã gỡ) |
| B18 | 10 | (Tùy chọn) điền khóa thanh toán thử trong `.env`, chạy lại `check_install.php` | Hai dòng `OK VNPay sandbox …`, `OK VietQR …`, giá trị khóa không in ra. | | Bỏ qua: bước tùy chọn, không chép khóa thanh toán sang máy thử | Bỏ qua: bước tùy chọn, không chép khóa thanh toán sang máy thử |
| B19 | 12 | Thử một lỗi trong bảng “Xử lý sự cố” (ghi rõ lỗi nào) | Hiện tượng và cách xử lý đúng như bảng. | | Đạt: dòng 1 bảng mục 12 (đứng sai thư mục) | Đạt: dòng 1 bảng mục 12 (đứng sai thư mục) |

## 4. Lỗi gặp và cách xử lý

| Số | Máy | Bước | Hiện tượng (thông báo nguyên văn) | Nguyên nhân | Cách xử lý | Đã xử lý (Có / Không) | Cần sửa trong hướng dẫn (mục, nội dung) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| L01 | Máy 2 | B12 | Cổng `8080` đang có `tomcat8` (PID 7668) lắng nghe | Máy thử đã cài sẵn Apache Tomcat chiếm cổng `8080` | Đổi sang cổng trống `127.0.0.1:8088` khi chạy `php -S` | Có | Mục 8/12: ghi chú đổi cổng khác (vd. `8088`) nếu cổng `8080` đã bận |
| L02 | Máy 2 | B01/B05 | `C:\xampp\php\php.exe -v` là `PHP 8.0.30` (< 8.2) | XAMPP trên Máy 2 là bản 8.0.30; máy có sẵn PHP 8.4.0 trong PATH | Đặt `PHP_BIN` trỏ tới `php.exe` 8.4.0 (đúng ghi chú trong `install_database.bat`) | Có | Mục 2/6: nhắc dùng `set PHP_BIN=...` khi PHP >= 8.2 nằm ngoài `C:\xampp\php` |
| L03 | | | | | | | |
| L04 | | | | | | | |
| L05 | | | | | | | |

## 5. Kết luận

| Mục | Máy 1 | Máy 2 | Máy 3 |
| --- | --- | --- | --- |
| Số bước Đạt / Không đạt / Bỏ qua | | 18 / 0 / 1 | 18 / 0 / 1 |
| Thời gian cài (từ B02 tới B09, phút) | | Khoảng 1 | Khoảng 1 |
| Lỗi chưa xử lý (số dòng mục 4) | | 0 | 0 |
| Kết luận (Cài đặt thành công / Chưa thành công) | | Cài đặt thành công | Cài đặt thành công |

Đề xuất sửa hướng dẫn cài đặt hoặc script:

- Máy 2: bổ sung lưu ý trong mục 6/8/12 về cách đặt `PHP_BIN` khi PHP ≥ 8.2 nằm ngoài `C:\xampp\php` và cách đổi cổng khi `8080` bị ứng dụng khác chiếm dụng.
- Máy 3: không cần sửa các bước đã thử. Ghi thêm vào mục 6 rằng `install_database.bat --fresh` chỉ hỏi lại tên database khi chạy trong cửa sổ dòng lệnh; gọi từ script hoặc có đầu vào qua pipe thì database bị xóa và cài lại ngay.
