# LocalTour · Hồ sơ cuối kỳ · 17/12/2026

Trong sheet **Hồ sơ**, dòng 5–41 hướng dẫn đọc 37 tệp JSON. Lọc theo mốc đo ở cột A hoặc loại minh chứng ở cột G. Sau khi giải nén toàn bộ gói, mở Excel và chọn tên tệp ở cột B. Cột J ghi đường dẫn tính từ thư mục Final sau khi giải nén. Dòng 45–107 giữ 63 nguồn lịch sử. Cột C ghi SHA-256 của tệp đúng như GitHub trả về. Bản sao cùng tên trong Evidence/ có thể có mã băm khác; để kiểm tra gói nộp, dùng [danh mục SHA-256](SHA256SUMS.txt).

[Mở sổ Excel trong gói](../../Nhóm03_SupportingEvidence.xlsx) · [Mở sổ minh chứng trên Drive](https://docs.google.com/spreadsheets/d/1lzBVktzO883pOT2_JfWWkVQlJXl9n5PU/edit)

Từ **Tổng quan**, chọn **Thực thi** để tra mã TC, **Hồi quy** để xem 36 mã UAT hoặc **Giờ công** để xem tám việc Sprint 4. **Phiếu UAT** ghi kết quả PCG 19/11 ở cột C, kết quả nội bộ ở cột E–H và ngày thử RC-2 ở cột J. Chưa có lượt PCG mới. Các tệp HTML vẫn dùng được khi xem ngoại tuyến.

Giải nén toàn bộ. Xem [báo cáo](../../Nhóm03_RevisedReport.pdf), [giải trình](../../Nhóm03_ResponseToReviewer.pdf) và [ma trận 36 mục đối chiếu](Audit.md). Báo cáo trang 59–60 trình bày RC-2. [Sổ Excel](../../Nhóm03_SupportingEvidence.xlsx) và [Dashboard](Dashboard.html) ghép dữ liệu tại ngày 17/12, các sổ gốc giữ lịch sử.

**Bản đánh giá cuối là RC-2 (ddfab9f).** RC-1 (c54de06) dùng để đối chứng. [Danh mục 43 minh chứng](Evidence-Index.md) dẫn đến các sổ, tài liệu và phụ lục của bản nộp. Tra theo mã trên các trang tính nghiệp vụ. Trong UAT_64_Reconciliation, cột G giữ kết quả PCG và cột M–O ghi phạm vi kiểm tra nội bộ, giới hạn và log. Không phát sinh lượt kiểm thử sản phẩm mới. G5 và NC-04 còn mở, nhóm chưa đề nghị phát hành.

**Kết quả nghiệm thu.** Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11: 28/61 Must đạt, QO-02 chưa đạt, NC-04 mở. [Hồi quy](Regression.html) ghi phạm vi nội bộ của từng mã. [UAT-Retest.html](UAT-Retest.html) là mẫu dự phòng chưa có kết quả. [Đối soát chi phí](Effort.md) giữ 11 giờ dưới dạng dự toán.

## Phạm vi truy vết RC-2

RTM có 65 dòng cho 46 mã duy nhất. Trong 19 cặp lặp cùng TC và UAT, 13 cặp có nhãn baseline khác nhau. 49/49 ca baseline tổng hợp đến 03/12 trên nhiều phiên bản.

Có 39/46 mã liên kết với ít nhất một phép kiểm RC-2. Tại NFR-09, [log thanh toán](../Run6/modules/payment.log) dòng 48 và 58 ghi nhận TC12_HISTORY_RECORDED và TC12_VIETQR_HISTORY_RECORDED. TC-12 chỉ xác minh phần nhật ký đối soát. Chưa chạy lại TC-48. TC-064 kiểm tra đọc cấu hình tạm. Danh mục ca giữ nhãn thiết kế lịch sử, còn cột Q của [RTM](../Registers/RTM_Master.xlsx) và trang Thực thi trong sổ tra cứu phản ánh hành vi đã thử.

Cột L của RTM ghi kết quả lịch sử của các ca thiết kế ở cột I. Cột M tổng hợp kết quả PCG ngày 19/11 cho các mã ở cột J, lấy từ cột G của UAT_64_Reconciliation. Một ca có thể liên kết với nhiều yêu cầu. Đếm theo mã UAT duy nhất khi tính QO-02. Với NFR, các ca UAT chỉ cho biết bối cảnh sử dụng.

- [TC-40](../QAQC/06_Final_Audit/TC40_Observation_Sheet.md) được ghi Pass trong sổ ngày 03/12. Ghi chép của PCG chưa xác nhận bước đọc thời hạn hoặc phí hủy. Mức xác minh chỉ là một phần.
- [RC1-08](../Registers/Test_Execution_Register.xlsx) ghi PASS ngày 16/12 nhưng thiếu tệp gốc `RC1_Verification_Summary.json`. Chưa thể kiểm chứng độc lập lượt đo này. [RC1.txt](../RC1.txt) và [RC2.txt](../RC2.txt) thuộc các lượt kiểm tra ngày 17/12.

## Lượt kiểm thử bổ sung ngày 17/12

Evidence/Run6 chứa các tệp gốc. Xem postman.json cho 15 yêu cầu, selenium.json cho 21 bước và load.jtl cho 500 mẫu. Phân vị theo hạng gần nhất. 500 / 9,796 = 51,04 yêu cầu/giây tính theo ranh giới mẫu, khác số tổng kết 50,5 của bộ đếm JMeter do khoảng đo. Chỉ đo máy chủ PHP cục bộ. API-10 trong collection giữ nhãn gốc FR-05, bảng đối chiếu áp dụng FR-14 cho sức chứa.

Với TC-11 và TC-28, mở [log CSDL](../RC2.txt) cho lượt đầu. Tại [log HTTP](../Run6/modules/payout.log), tìm TC11_HTTP hoặc TC28_HTTP. Các dòng TC11 và TC28 không có hậu tố HTTP là phép thử hỗ trợ CSDL lặp lại. Bộ chạy ngoài 10/10 gồm 8 phép kiểm đơn vị và 2 phép kiểm CSDL.

Các tệp modules/*.log là 9 lượt độc lập, dùng CSDL mẫu riêng, có lặp các kiểm tra TC-11 và TC-28 của hàm hỗ trợ. Không cộng tổng dòng PASS. Bộ thử catalog điều chỉnh trạng thái hiển thị nên có 27 tour, khác 29 tour lúc chạy Postman. Phép thử TC-08 dùng hai phiên gửi nối tiếp. Thanh toán mô phỏng, không phát sinh giao dịch ở cổng ngoài. Trình khách Python trong modules6.py mô phỏng cách trình duyệt xử lý cookie trên loopback, không dùng để xác nhận chính sách HTTPS. Edge kiểm tra phiên bằng trình duyệt thật. Hai lần chạy đầu thiếu tệp hỗ trợ .mjs ở thư mục tạm. Các log cuối đã chạy lại với tệp đi kèm.

Sau khi khôi phục RC-2 theo mục Mã nguồn, chạy từ gốc kho QA trên bản sao gói, mỗi lệnh nhận đường dẫn đến bản sao RC-2 sạch. Script ghi vào results6 cạnh mã thử. Lưu stdout của extra6.py và web6.py vào log riêng. Giữ trống các cổng 45231, 43319, 43461–43469 và 43485. Cần Python có selenium, Edge 159 và msedgedriver.exe tương ứng cạnh web6.py, Apache JMeter 5.6.3 trong apache-jmeter-5.6.3, JDK 25, Node và Newman 6 trong tool6/node_modules. Các bài Chrome trong bộ thử p0-followup dùng Playwright và cần Node ≥ 18. Các script .py của bộ này đặt biến node_dir theo đường dẫn cố định của máy chạy gốc. Trước khi chạy modules6.py, sửa node_dir trong bản sao kho QA để thư mục đó có bin/node.exe và node_modules/playwright. Các công cụ này không đóng gói trong ZIP.

```powershell
python Final/Evidence/Run6/web6.py Final/LocalTour-RC2
python Final/Evidence/Run6/modules6.py Final/LocalTour-RC2
python Final/Evidence/Run6/extra6.py Final/LocalTour-RC2
```

## Mã nguồn

[RC-1](https://github.com/kannar04/LocalTour_Project/commit/c54de0676dc8337fdce42628f0df734f793ef953) là mốc cha. RC-2 ddfab9febb55ca86e69b226f6c878b84aad8ea83 được tạo trong bản sao riêng. Evidence/RC2.bundle chứa ba commit sau RC-1, không chứa toàn bộ lịch sử. Evidence/RC2.patch là bản chênh lệch tương đương. Dùng bundle một lần theo hướng dẫn dưới đây từ thư mục Final, với quyền đọc kho mã nguồn. Cần Git hỗ trợ worktree và Python 3.10 trở lên.

```powershell
git clone --no-checkout https://github.com/kannar04/LocalTour_Project.git LocalTour-RC2
git -C LocalTour-RC2 fetch ../Evidence/RC2.bundle HEAD
git -C LocalTour-RC2 switch --detach ddfab9febb55ca86e69b226f6c878b84aad8ea83
git -C LocalTour-RC2 rev-parse HEAD
```

Triển khai qua HTTPS. Secure luôn bật cho cookie phiên. HTTP trên IP mạng nội bộ không được bảo đảm giữ phiên. Chỉ thử Edge trên localhost và 127.0.0.1. Không có dữ liệu nghiệp vụ thật trong phép thử phiên.

## Lặp lại kiểm thử

Từ thư mục gốc [kho QA](https://github.com/cucuctt1/qaqc_rp/tree/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f), đặt Final tại thư mục con cùng tên. Dùng Windows với XAMPP C:/xampp, PHP 8.2.12 và MariaDB 10.4.32. Cổng 43319 và 45231 phải đang trống. Dùng bản sao sạch, không có src/.env. Chạy Python không bật -O. Lưu kết quả mới ngoài gói gốc. Lệnh cuối tạo lại báo cáo độ phủ nên chỉ chạy trên bản sao thư mục Final.

```powershell
python Final/Evidence/rc5tests.py Final/LocalTour-RC2
python Final/Evidence/session5.py Final/LocalTour-RC2
python Final/Evidence/coverage5.py Final/LocalTour-RC2
```

Đọc cả REVIEW và số đếm trong log. [Hàm hỗ trợ](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_local_payout_and_vietqr.py) dùng CSDL tạm. [Bộ chạy PHP](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_Project/tests/automated/run.php) gồm 8 kiểm tra đơn vị và 2 CSDL. Không cộng vào 19 phép kiểm viết lại. unit5.php giữ nguyên kiểm tra của unit4.php, chỉ thoát sớm khi thất bại để PHPDBG thu số liệu. Dữ liệu email trong ui5.php là giả lập.

## SonarQube và kiểm soát thay đổi

Dùng Community 26.11.0.134175, Standard Experience, cùng 11 ngưỡng trong RC2/definition.json. Quét từ src, cùng một dự án, mốc trước RC-1, mốc sau RC-2. Tham số từng lượt ở analysis.json. Khi quét cuối đặt sonar.coverageReportPaths thành đường dẫn tuyệt đối đến coverage.xml. So sánh RC1-replay và RC2. Intermediate lưu hai bản trung gian và lần chưa nhập độ phủ. Không dùng kết quả tạm làm kết luận. Lần cuối nhập dữ liệu 13 tệp, 413/5433 dòng được phủ. 9 điều kiện được trả về đều OK, ignoredConditions=false. Không có phát hiện hotspot. Web:S6845 còn mở để rà soát khả năng cuộn bảng bằng bàn phím.

Đã chạy lại các công cụ tích hợp trên RC-2. Việc phát hành vẫn cần quyết định của PM và bằng chứng nghiệm thu độc lập. Chưa phát hành RC-2.

## Cách đọc hồ sơ ngày 17/12

- CR_History G5–G6 phân biệt ngày duyệt 13/11 với ngày chuẩn hóa phiếu 17/12. Nhóm xác nhận FR-31–36 thuộc CR2. NC-01 còn mở. CAPA-05 ở dòng 9 là đề xuất.
- Environments, dòng 9–13 bổ sung năm mã theo Bảng 4.1. Bảng 4.11 dừng ở 16/12. Các lượt 17/12 được trình bày tại Bảng 4.14–4.16.
- Tên chức năng xuất hiện trong log, mã thử hoặc kết quả quét chỉ phản ánh nội dung tệp đầu vào. Xác định phạm vi đã kiểm tra theo ca thử, phiên bản và kết quả tương ứng.
- Tỷ số 0,94 dùng 21 lỗi tích lũy qua nhiều phiên bản và 22,331 KLOC của RC-1. Chưa đủ căn cứ đánh giá mật độ lỗi riêng RC-1.

## Kiểm tra gói

Từ thư mục gốc Final sau khi giải nén, chạy đoạn sau để tìm tệp thiếu hoặc sai mã băm. Danh mục không tự băm chính nó.

```powershell
Get-Content -Encoding UTF8 -LiteralPath ./Evidence/TraCuu/SHA256SUMS.txt | ForEach-Object {
  $hash, $path = $_ -split '  ', 2
  if ((Get-FileHash -Algorithm SHA256 -LiteralPath $path).Hash -ne $hash) { Write-Output $path }
}
```
