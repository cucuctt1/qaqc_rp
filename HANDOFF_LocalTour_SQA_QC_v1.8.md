# Handoff LocalTour QA/QC v1.8

Ngày 03/12/2026, giờ Việt Nam. Nhánh `test_1`, nối tiếp `489b345` ([Handoff v1.7](HANDOFF_LocalTour_SQA_QC_v1.7.md)). Người cập nhật: Nguyễn Tuấn Khôi, phụ trách thanh toán và site Alwaysdata. Bản này đóng `BLK-06` (IPN VNPAY). Các mục khác giữ nguyên như v1.7.

**Trạng thái hiện tại.** Baseline vẫn **48 Pass, 0 Một phần, 1 Chưa xác lập** (`TC-40`). **`BLK-06` đã đóng**: VNPAY gửi IPN tới site lúc 18:19 ngày 03/12. Dòng "IPN VNPAY `BLK-06`" trong danh sách xác nhận của v1.7 (đề xuất hoãn) không cần nữa. Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu** vì còn PCG chạy lại, S6-05 và `TC-40`. [Kết quả thanh toán](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md) · [Log HTTP của IPN](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/logs/L29_LT633444_vnpay_ipn_http_log.txt)

## 1. Đã làm trong lượt này

| Việc | Kết quả |
| --- | --- |
| Khai báo IPN URL | Khôi đặt IPN URL `https://localtour.alwaysdata.net/payments/vnpay/ipn` ở trang sửa Terminal của cổng merchant sandbox. Lần sửa đầu làm VNPAY từ chối giao dịch của site với mã `71` "Website này chưa được phê duyệt" (đơn LT637231 lúc 14:32, không có giao dịch, đơn tự hủy lúc 15:01). Khôi sửa lại cấu hình Terminal, sau đó cổng chạy bình thường. |
| Giao dịch kiểm tra (PAY-L8) | Đơn LT633444, VNPay NCB thành công lúc 18:19. Log HTTP có lượt Return URL lúc 18:19:25 và **IPN do VNPAY gửi** lúc 18:19:26 (user agent `VNPAY GATEWAY/2.0`, IP cổng VNPAY), site trả HTTP 200. DB có một khoản `paid`, một voucher và một `payment_events`. Log PHP không có lỗi. Gửi lại đúng truy vấn IPN đó nhận `02` và DB không đổi. |
| Dọn dữ liệu thử | LT633444 được hủy kèm hoàn tiền thử `completed` (`QA-HOAN-LT633444`), chỗ đã trả lại lịch 19/12. LT637231 tự hủy khi hết giữ chỗ. Tệp đọc DB tạm `~/qa_tmp` đã xóa khỏi host. Code trên host vẫn là `bc503d7`, không đổi. |
| Hồ sơ | RESULTS.md (mục 1, bước L9 và L10, mục 4, mục 5). Register: thêm dòng PAY-L8 vào sheet `Supplementary_Pay_2026-12-03` và sửa TC-09 ở `Baseline_Reconciliation`. Catalog: TC-09 cột N. Open Gaps: dòng BLK-06 ghi "ĐÃ ĐÓNG 03/12/2026" (sheet không có cột trạng thái nên giữ dòng để còn lịch sử). Environment Register: ENV-DEMO. Đã sửa dòng BLK-06 trong Evidence Reconciliation, P0 Follow-up, Master Plan, Quality Evaluation Report, `QA_QC_Report_Draft_Chapters_03_05.md` và `V14_Closure_Triage_and_NFR_2026-12-03.md`. |

Ảnh chụp đã che tên tài khoản, email và số điện thoại. Trong log HTTP, mã terminal và chữ ký được thay bằng `<redacted>`, IP của khách được thay bằng `[customer-ip]`.

## 2. Cần sửa trong báo cáo Word

[Báo cáo Word v1.6](Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx) còn ghi BLK-06 mở ở năm chỗ. Bản này không sửa file Word. Người giữ file Word sửa như sau:

| Mục | Câu hiện tại | Sửa thành |
| --- | --- | --- |
| 3.2, dòng Tính phù hợp chức năng | "Còn TC-40, 36 ca PCG chờ chạy lại và BLK-06 cho VNPAY IPN." | "Còn TC-40 và 36 ca PCG chờ chạy lại." |
| 3.2, dòng Bảo mật | "Chưa pentest động toàn diện; VNPAY IPN còn BLK-06." | "Chưa pentest động toàn diện." |
| 4.2 | "…IPN vẫn chờ cấu hình merchant sandbox (BLK-06)." | "…VNPAY đã gửi IPN tới site ngày 03/12 (PAY-L8)." |
| 5.1 | "Cấu hình VNPAY IPN, tổ chức TC-40, PCG chạy lại 36 ca và ký S6-04." và "…; log IPN; …" | Bỏ "Cấu hình VNPAY IPN" và "log IPN". |
| 5.3 | "…cùng xác minh IPN VNPAY (BLK-06)." | Bỏ cụm này. |

## 3. Việc còn lại

Giữ nguyên [mục 3 của v1.7](HANDOFF_LocalTour_SQA_QC_v1.7.md#3-danh-sách-xác-nhận-trước-khi-khóa), bỏ dòng IPN VNPAY `BLK-06`. UAT-21 và UAT-22 của PCG vẫn cần PCG chạy lại trên site theo S6-04; kết quả PAY-L của nhóm không thay cho kết quả của PCG.
