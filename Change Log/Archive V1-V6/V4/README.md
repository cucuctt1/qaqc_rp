# LocalTour · Hồ sơ phản biện V4 · 17/12/2026

Giải nén cả thư mục. Đọc Response.pdf để tra bảy ý kiến, rồi mở Report.pdf theo số trang. Các tệp Word dùng để chỉnh sửa. Dashboard.html chạy ngoại tuyến, liên kết GitHub cần mạng và quyền đọc kho. Bảng tra cứu là ảnh chụp dữ liệu tại ngày lập, không tự cập nhật khi Excel thay đổi.

## Hồ sơ cấu hình

- [Mã ứng viên](https://github.com/kannar04/LocalTour_Project/commit/c54de0676dc8337fdce42628f0df734f793ef953) cố định tại c54de0676dc8337fdce42628f0df734f793ef953.
- [Kho hồ sơ](https://github.com/cucuctt1/qaqc_rp/tree/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f) tại fb477c6bc99b01771bd0ae94a1f3ff4086ff777f. Bản V4 lưu cục bộ riêng. Hồ sơ gốc trong Evidence/Registers giữ trạng thái trước lượt kiểm chứng bổ sung. Tra Dashboard để đọc kết quả mới cùng kết quả lịch sử.
- Evidence/2026-12-03 và Evidence/2026-12-16 lưu riêng dữ liệu đo. Không gộp các lần chạy. Tệp sai mã băm DEV-EV-R1-008 bị loại.
- Với mỗi thay đổi sau V4, ghi mã thay đổi, lý do, tác giả, mốc trước và sau, phép kiểm bị ảnh hưởng và người duyệt. QC lưu log riêng, QA kiểm tra mã băm và truy vết, PM duyệt phát hành sau khi xử lý ngoại lệ. Giữ nguyên phiên bản này khi tạo bản mới.

## Tái lập lượt 17/12

Đặt thư mục V4 trong thư mục gốc kho hồ sơ tại mốc trên. Dùng Windows, Python 3, Git và XAMPP có PHP 8.2.12 cùng MariaDB 10.4.32 tại C:\xampp. Đối số cuối là đường dẫn đến bản sao sạch của ứng viên, không có src/.env. Dùng cổng 43319 đang trống cho CSDL tạm. Không dùng Python với tùy chọn -O vì mã kiểm tra dùng assert.

```powershell
python -u V4/Evidence/rc4tests.py C:\work\LocalTour_RC1
```

Đối chiếu với Evidence/RC1.txt. Kiểm tra cả các dòng REVIEW, số tệp PHP hợp lệ, số phép kiểm đạt và thông báo dọn dữ liệu tạm. Mã thoát riêng lẻ chưa đủ để kết luận. Bộ kiểm tra phụ thuộc [hàm hỗ trợ](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_local_payout_and_vietqr.py) và [bộ chạy PHP](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_Project/tests/automated/run.php). Phép thử tĩnh trong rc4tests.py chỉ dò các mẫu đã ghi. Phép kiểm 17/12 không xác lập độ phủ mã nguồn hay nghiệm thu người dùng.

## Trạng thái

QO-02 còn 33 Must và 3 Should chờ PCG. Đối với 25 ca thiếu mô tả, ghi nhận từng bước cùng dữ liệu, phiên bản, ngày chạy, người xác nhận và minh chứng. Không tự đổi trạng thái. Cổng SonarQube ngày 16/12 chưa đạt. Tám dòng WBS 68–75 chỉ xác nhận giờ kế hoạch.

SHA256SUMS.txt ghi SHA-256 cho mọi tệp trừ chính nó. Từ thư mục V4 có thể kiểm tra bằng PowerShell. Không có dòng báo sai nghĩa là tất cả tệp liệt kê đều khớp.

```powershell
Get-Content -Encoding UTF8 SHA256SUMS.txt | ForEach-Object {
  $hash, $path = $_ -split '  ', 2
  if ((Get-FileHash -Algorithm SHA256 -LiteralPath $path).Hash -ne $hash) { Write-Output $path }
}
```
