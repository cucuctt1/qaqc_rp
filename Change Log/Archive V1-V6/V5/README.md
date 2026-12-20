# LocalTour · V5 · 17/12/2026

Giải nén toàn bộ. Mở Response.pdf để tra bảy phản hồi, Report.pdf trang 59 để xem thay đổi RC-2. Dashboard.html nối RTM với kết quả. Sổ Excel trong Evidence/Registers giữ nguyên lịch sử. Cột RC-2 trên dashboard là phần đối soát bổ sung, không đồng bộ trực tuyến. Chọn UAT-Retest.html để thử lại, xuất JSON và lưu bằng chứng riêng theo từng lượt. Dữ liệu PCG chưa thay đổi. Effort.md có tám dòng cần đối chiếu.

## Mã nguồn

[RC-1](https://github.com/kannar04/LocalTour_Project/commit/c54de0676dc8337fdce42628f0df734f793ef953) là mốc cha. RC-2 ddfab9febb55ca86e69b226f6c878b84aad8ea83 được tạo trong bản sao riêng. Evidence/RC2.bundle chứa ba commit sau RC-1, không chứa toàn bộ lịch sử. Evidence/RC2.patch là bản chênh lệch tương đương. Dùng bundle một lần theo hướng dẫn dưới đây từ thư mục V5, với quyền đọc kho mã nguồn. Cần Git hỗ trợ worktree và Python 3.10 trở lên.

```powershell
git clone --no-checkout https://github.com/kannar04/LocalTour_Project.git LocalTour-RC2
git -C LocalTour-RC2 fetch ../Evidence/RC2.bundle HEAD
git -C LocalTour-RC2 switch --detach ddfab9febb55ca86e69b226f6c878b84aad8ea83
git -C LocalTour-RC2 rev-parse HEAD
```

Triển khai qua HTTPS. Secure luôn bật cho cookie phiên. HTTP trên IP mạng nội bộ không được bảo đảm giữ phiên. Chỉ thử Edge trên localhost và 127.0.0.1. Không có dữ liệu nghiệp vụ thật trong phép thử phiên.

## Lặp lại kiểm thử

Từ thư mục gốc [kho QA](https://github.com/cucuctt1/qaqc_rp/tree/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f), đặt V5 tại thư mục con cùng tên. Dùng Windows với XAMPP C:/xampp, PHP 8.2.12 và MariaDB 10.4.32. Cổng 43319 và 45231 phải đang trống. Dùng bản sao sạch, không có src/.env. Chạy Python không bật -O. Lưu kết quả mới ngoài gói gốc. Lệnh cuối tạo lại báo cáo độ phủ nên chỉ chạy trên bản sao V5.

```powershell
python V5/Evidence/rc5tests.py V5/LocalTour-RC2
python V5/Evidence/session5.py V5/LocalTour-RC2
python V5/Evidence/coverage5.py V5/LocalTour-RC2
```

Đọc cả REVIEW và số đếm trong log. [Hàm hỗ trợ](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_local_payout_and_vietqr.py) dùng CSDL tạm. [Bộ chạy PHP](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_Project/tests/automated/run.php) gồm 8 kiểm tra đơn vị và 2 CSDL. Không cộng vào 19 phép kiểm viết lại. unit5.php giữ nguyên kiểm tra của unit4.php, chỉ thoát sớm khi thất bại để PHPDBG thu số liệu. Dữ liệu email trong ui5.php là giả lập.

## SonarQube và kiểm soát thay đổi

Dùng Community 26.11.0.134175, Standard Experience, cùng 11 ngưỡng trong RC2/definition.json. Quét từ src, cùng một dự án, mốc trước RC-1, mốc sau RC-2. Tham số từng lượt ở analysis.json. Khi quét cuối đặt sonar.coverageReportPaths thành đường dẫn tuyệt đối đến coverage.xml. So sánh RC1-replay và RC2. Intermediate lưu hai bản trung gian và lần chưa nhập độ phủ. Không dùng kết quả tạm làm kết luận. Lần cuối nhập dữ liệu 13 tệp, 413/5433 dòng được phủ. 9 điều kiện được trả về đều OK, ignoredConditions=false. Không có phát hiện hotspot. Web:S6845 còn mở để rà soát khả năng cuộn bảng bằng bàn phím.

Trước phát hành, QC chạy lại các luồng tích hợp, kiểm tra tải và các ca UAT bị ảnh hưởng. QA đối chiếu số liệu, hồ sơ và mã băm. PCG xác nhận kết quả độc lập. PM quyết định phát hành hoặc quay lại mốc trước. Chưa phát hành RC-2.

## Kiểm tra gói

Từ V5, chạy đoạn sau để tìm tệp thiếu hoặc sai mã băm. Danh mục không tự băm chính nó.

```powershell
Get-Content -Encoding UTF8 SHA256SUMS.txt | ForEach-Object {
  $hash, $path = $_ -split '  ', 2
  if ((Get-FileHash -Algorithm SHA256 -LiteralPath $path).Hash -ne $hash) { Write-Output $path }
}
```
