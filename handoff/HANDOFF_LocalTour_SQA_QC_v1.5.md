# Handoff LocalTour QA/QC v1.5

Ngày 03/12/2026, giờ Việt Nam. Nhánh `test_1`, nối tiếp `a15876a` ([Handoff v1.4](HANDOFF_LocalTour_SQA_QC_v1.4.md)). Người cập nhật: Nguyễn Tuấn Khôi, phụ trách thanh toán và quản lý site Alwaysdata cùng cấu hình `.env` của site. Bản này cập nhật phần thanh toán của v1.4: mục 1 (TC-09, TC-10, TC-12) và mục 2 (VNPAY Sandbox và Alwaysdata). Các việc khác giữ nguyên như v1.4.

**Trạng thái hiện tại.** Baseline có **48 Pass, 0 Một phần và 1 Chưa xác lập** trên 49 ca. Ca còn lại là TC-40 (quan sát người dùng mục tiêu). TC-09, TC-10 và TC-12 đạt sau lượt chạy ngày 03/12 trên site và trên bản QA cục bộ. Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu** vì còn PCG chạy lại, biên bản S6-05 và TC-40. [Kết quả thanh toán](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md) · [Đối soát từng ca](LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) · [Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx)

## 1. Đã làm trong lượt này

| Việc trong v1.4 | Kết quả |
| --- | --- |
| Mục 2, bàn giao cho người quản lý hosting | Khôi là người quản lý `localtour.alwaysdata.net`. Site chạy `bc503d7`. `.env` trên host có `VNPAY_TMN_CODE`, `VNPAY_HASH_SECRET`, `VNPAY_PAY_URL` (sandbox) và bốn khóa VietQR. Return URL tự tạo theo `APP_URL`. Merchant đang dùng là merchant test sẵn có của nhóm; không cần đổi sang thông tin merchant mới trong Gmail. |
| TC-09 | **Pass.** Quản trị viên không xác nhận được đơn chưa trả (PAY-L4). Thanh toán VNPAY Sandbox bằng thẻ thử NCB chuyển đơn LT812948 sang `Đã xác nhận` và cấp đúng một voucher (PAY-L1). VietQR chưa đối chiếu không tự xác nhận; đối chiếu đủ tiền thì xác nhận (PAY-L5, PAY-L6). |
| TC-10 | **Pass.** Checkout sandbox thành công (PAY-L1) và hủy tại cổng, mã 24, đơn vẫn thanh toán lại được (PAY-L3). Sai chữ ký trên site (PAY-L2). Sai chữ ký, sai terminal, sai số tiền, mã lạ và quyền sở hữu đơn chạy trên bản QA cục bộ với merchant giả lập (PAY-LOCAL, 55/55). |
| TC-12 | **Pass.** VietQR thiếu tiền bị "Không khớp" kèm lý do, khoản mới đủ tiền được "Đã nhận tiền", quyết định lần 2 bị từ chối (PAY-L5, PAY-L6). VNPAY chưa rõ kết quả được quản trị viên xử lý từ hàng đợi (PAY-L7). Callback lặp trả `02` và không đổi DB, cả với dữ liệu do VNPAY ký (PAY-L2) lẫn fixture. |
| Hồ sơ | Catalog cột M và N, sheet `Supplementary_Pay_2026-12-03` và `Baseline_Reconciliation` của Register, Evidence Reconciliation, Open Gaps (BLK-06 mới), Environment Register (ENV-DEMO, ENV-LOCAL-PAY), P0 Follow-up, Master Plan. |
| Dọn dữ liệu thử trên site | Ba đơn thử LT812948, LT130013, LT150806 đều đã `cancelled`. Hai đơn đã trả được hủy kèm hoàn tiền thử ghi `completed`; LT150806 tự hủy khi hết giữ chỗ. Chỗ đã trả lại lịch 19/12. Tệp đọc DB tạm `~/qa_tmp` đã xóa khỏi host. |

Ảnh chụp đã che email, số điện thoại và tên tài khoản. Log DB không chứa dữ liệu liên hệ. Không có khóa nào trong repo; trên host chỉ kiểm tra khóa có giá trị và độ dài.

## 2. Còn mở ở phần thanh toán

| Việc | Hiện trạng | Người nhận | Điều kiện đóng |
| --- | --- | --- | --- |
| **BLK-06 – IPN VNPAY** | Log HTTP của site từ 14/11 đến 03/12 không có lượt IPN nào do VNPAY gửi. Return URL hoạt động và ghi kết quả. IPN URL chưa khai báo cho terminal ở cổng merchant sandbox. Khi khách đóng trình duyệt trước khi quay về, khoản chờ vào hàng đợi "VNPAY chưa rõ kết quả" để quản trị viên xử lý (đã chạy ở PAY-L7). | Khôi (chủ merchant test) | Đăng nhập `https://sandbox.vnpayment.vn/merchantv2/`, mở trang sửa Terminal, đặt IPN URL `https://localtour.alwaysdata.net/payments/vnpay/ipn`. Chạy lại một giao dịch thành công và tìm dòng IPN của VNPAY trong `~/admin/logs/http/` trên host. Ghi thêm một dòng PAY vào Register và đóng BLK-06. |
| UAT-21, UAT-22 của PCG | PCG ghi Bị chặn ngày 19/11 vì trình duyệt của họ không mở được trang sandbox. Ngày 03/12 Chrome 157 của nhóm mở được và chạy hết luồng thành công và hủy trên site. | PCG, PM xếp lịch | PCG chạy lại UAT-21–24 theo S6-04 trên site. Kết quả PAY-L1, PAY-L3 chỉ là bằng chứng của nhóm, không thay kết quả PCG. |

## 3. Việc còn lại từ v1.4

Không đổi so với [v1.4 mục 3 và mục 5](HANDOFF_LocalTour_SQA_QC_v1.4.md#3-việc-tồn-đọng-ngoài-các-ca-baseline), trừ bước 2 "Gỡ nút VNPAY" của mục 5 đã xong (còn BLK-06):

- TC-40 với người dùng mục tiêu theo [phiếu quan sát](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md).
- PCG chạy lại 36 ca chờ, ghi mục 8–9 của S6-04 và quyết định nghiệm thu.
- Thử cài đặt S6-05 trên máy độc lập.
- Triage 8 finding SonarQube, ngoại lệ hash `DEV-EV-R1-008`, hồ sơ CR2, tải đại diện.
- Đưa số liệu mới vào Word theo mẫu UEH: 48 Pass / 0 Một phần / 1 Chưa xác lập, phần thanh toán theo RESULTS.md của lượt 03/12 và giới hạn BLK-06.

## 4. Chạy lại

- Bản QA cục bộ, từ thư mục gốc repo: `python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/verify_vnpay_callbacks.py`. Cần XAMPP (PHP 8.2, MariaDB 10.4) và cổng 3309 trống. Merchant giả lập, không cần khóa thật.
- Trên site: cần tài khoản khách thử và quản trị viên đăng nhập bằng tay vì có reCAPTCHA. Trạng thái DB đọc bằng [qa_state.php](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/live/qa_state.php) đặt ngoài thư mục web, xóa sau khi chạy. Thẻ thử NCB và OTP lấy từ tài liệu sandbox của VNPAY.
