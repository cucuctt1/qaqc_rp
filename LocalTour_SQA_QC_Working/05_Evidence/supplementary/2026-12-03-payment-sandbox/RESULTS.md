# Kiểm chứng thanh toán TC-09, TC-10, TC-12 (VNPAY Sandbox và VietQR)

- Ngày chạy: 03/12/2026, giờ Việt Nam. Người chạy: Nguyễn Tuấn Khôi, phụ trách phần thanh toán, quản lý site Alwaysdata và cấu hình `.env` của site.
- Hai lượt chạy:
  - **Live**: `https://localtour.alwaysdata.net`, build đang deploy `bc503d7` (lấy bằng `git log -1` trên host). So với `c3859d5`, `bc503d7` chỉ thêm email liên hệ ở trang đăng ký và đăng nhập đơn vị, không sửa phần thanh toán. Cổng thật `sandbox.vnpayment.vn`, merchant test của nhóm, thẻ thử NCB công khai của VNPAY. Tài khoản khách thử và tài khoản quản trị viên do Khôi đăng nhập trong hai cửa sổ Chrome riêng. Mỗi bước được ghi lại bằng trạng thái DB đọc qua [qa_state.php](live/qa_state.php) (chỉ đọc, không in dữ liệu liên hệ), log HTTP của host và ảnh chụp đã che email, số điện thoại và tên tài khoản.
  - **QA cục bộ**: [verify_vnpay_callbacks.py](verify_vnpay_callbacks.py) chạy ứng dụng trong `LocalTour_Project/src` (`c3859d5`) trên DB dùng một lần ở loopback `3309`, dùng `main()` của [verify_local_payout_and_vietqr.py](../2026-12-03-p0-followup/verify_local_payout_and_vietqr.py). VNPAY được thay bằng merchant giả lập: `TmnCode` `QAFIXT01` và secret sinh ngẫu nhiên mỗi lượt. Mọi callback trong lượt này do runner ký, không phải do VNPAY gửi.
- Không có khóa thật nào nằm trong repo, log hay ảnh. Trên host chỉ kiểm tra khóa có giá trị hay không và độ dài, không đọc giá trị. Chữ ký và mã terminal trong log HTTP đã được thay bằng `<redacted>`.

## 1. Cấu hình VNPAY trên host (mục 2 của Handoff v1.4)

| Mục | Kết quả |
| --- | --- |
| Người quản lý hosting | Khôi quản lý site `localtour.alwaysdata.net` và đăng nhập SSH được. Bước "chờ người quản lý hosting" của v1.4 đã có người nhận. |
| Build đang chạy | `bc503d7`, cùng commit với `main` của repo nhóm tại thời điểm deploy 26/11. |
| Khóa VNPAY | `VNPAY_TMN_CODE` có giá trị (8 ký tự), `VNPAY_HASH_SECRET` có giá trị (32 ký tự), `VNPAY_PAY_URL` trỏ `https://sandbox.vnpayment.vn/...`. `VNPAY_RETURN_URL` để trống nên ứng dụng tự tạo theo `APP_URL`, thành `https://localtour.alwaysdata.net/payments/vnpay/return` (thấy trong log). |
| VietQR | `PAYMENT_BANK_ID`, `PAYMENT_BANK_NAME`, `PAYMENT_ACCOUNT_NO`, `PAYMENT_ACCOUNT_NAME` có giá trị. Trang VietQR hiện "Ngân hàng thử nghiệm", số tài khoản `0000000000`, chủ tài khoản `LOCALTOUR DEMO`. Đây là tài khoản giả lập nên không có tiền thật đi qua. |
| Return URL | Hoạt động từ 14/11. Log HTTP của host có 13 lượt VNPAY trả khách về từ 14/11 đến 26/11, trước lượt chạy này. |
| IPN | **VNPAY gọi IPN từ 18:19 ngày 03/12 (L9).** Trước đó log HTTP từ 14/11 đến 03/12 không có lượt nào từ VNPAY tới `/payments/vnpay/ipn`, kể cả sau giao dịch thành công lúc 13:20, vì IPN URL chưa được khai báo cho terminal ở cổng quản lý merchant sandbox. Lượt duy nhất trước đó là yêu cầu không chữ ký lúc 11:47 ngày 03/12, dùng để kiểm tra route trong v1.4. Chiều 03/12 Khôi đặt IPN URL `https://localtour.alwaysdata.net/payments/vnpay/ipn` ở trang sửa Terminal của `https://sandbox.vnpayment.vn/merchantv2/`. |

Giờ trong log HTTP của Alwaysdata là giờ Paris (`+0100`), ví dụ `07:20:14 +0100` là 13:20:14 giờ Việt Nam.

## 2. Lượt live trên localtour.alwaysdata.net

Tất cả đơn thử đặt tour "Thuyền rồng nghe ca Huế trên sông Hương", lịch 19/12/2026 19:00, 1 người lớn, 320.000đ. Khách thử ghi "QA Thanh Toan" ở danh sách khách và ghi tên ca ở yêu cầu đặc biệt.

| Bước | Ca | Đơn | Kết quả quan sát | Bằng chứng |
| --- | --- | --- | --- | --- |
| L1 | TC-09, TC-10 | LT812948 | Trang thanh toán hiện VNPay và VietQR, giữ chỗ tới 13:47. Chọn VNPay → cổng sandbox → Thẻ nội địa → NCB → thẻ thử → OTP. VNPAY trả về `/bookings/LT812948` với thông báo "Thanh toán VNPay thành công. Đơn đã được xác nhận và voucher đã sẵn sàng." DB: khoản `LT812948P1` `paid`, mã phản hồi `00`, mã giao dịch VNPAY `15757688`, ngân hàng `NCB`; đơn `confirmed`, hết giữ chỗ, voucher `LTV8129489280`; đúng một `vnpay_paid`, một `voucher_issued`, một `payment_events`. Trang quản trị ghi đã gửi email xác nhận. | [trước](logs/L01_LT812948_before.txt) · [sau](logs/L05_LT812948_after_vnpay.txt) · [ảnh thanh toán](shots/L01_LT812948_checkout.png) · [cổng](shots/L02_vnpay_methods.png) · [thẻ](shots/L03_vnpay_ncb_card.png) · [OTP](shots/L04_vnpay_otp.png) · [đơn đã xác nhận](shots/L05_LT812948_confirmed.png) |
| L2 | TC-12 | LT812948 | Gửi lại đúng các trường VNPAY đã ký của lần trả về L1 tới IPN, từ host, để chuỗi đầy đủ không rời máy chủ: lần 1 và lần 2 đều trả `{"RspCode":"02","Message":"Order already confirmed"}`. Đổi số tiền mà không ký lại: `{"RspCode":"97","Message":"Invalid signature"}`. DB giữ nguyên một khoản `paid`, một `payment_events`, một voucher. | [log](logs/L06_LT812948_ipn_replay.txt) · [replay_ipn.sh](live/replay_ipn.sh) |
| L3 | TC-10 | LT150806 | Chọn VNPay → NCB → "Hủy thanh toán" → "Xác nhận hủy". VNPAY trả về với mã `24`. Trang đơn hiện "Bạn đã hủy giao dịch ở VNPay. Bạn có thể thanh toán lại trước hạn giữ chỗ." DB: `LT150806P1` `failed`, mã `24`, đơn vẫn `awaiting_payment`, có `vnpay_failed (mã 24)`. Gửi lại kết quả đã ký tới IPN hai lần đều trả `02` và không đổi DB. | [log](logs/L08_LT150806_cancel.txt) · [hộp hủy](shots/L07_vnpay_cancel_dialog.png) · [đơn sau hủy](shots/L08_LT150806_cancelled_at_gateway.png) |
| L4 | TC-09 | LT150806 | Quản trị viên chọn "Xác nhận đã thanh toán" cho đơn chưa trả. Bị từ chối: "Đơn chưa có thanh toán thành công hoặc khoản chuyển khoản VietQR chờ đối chiếu, chưa xác nhận được." Đơn vẫn `awaiting_payment`, không có `admin_logs`. | [log](logs/L16_LT150806_admin_confirm_refused.txt) · [ảnh](shots/L16_admin_confirm_unpaid_refused.png) |
| L5 | TC-12 | LT130013 | Khách lấy mã VietQR `LT130013P1`, bấm "Tôi đã chuyển khoản". Khoản chuyển `awaiting_reconciliation`, đơn chờ đối chiếu và không tự hủy. Quản trị viên chọn "Không khớp" với lý do thiếu tiền (sao kê 300.000đ trên 320.000đ). `LT130013P1` chuyển `failed`, đơn về `awaiting_payment`, `admin_logs` có `payment_reject`. Khách thấy lý do trên trang đơn. | [báo chuyển khoản](logs/L10_LT130013_transfer_reported.txt) · [sau không khớp](logs/L12_LT130013_after_reject.txt) · [ảnh VietQR](shots/L10_LT130013_vietqr.png) · [không khớp](shots/L12_admin_reject_short.png) · [phía khách](shots/L13_LT130013_customer_after_reject.png) |
| L6 | TC-09, TC-12 | LT130013 | Khách lấy mã mới `LT130013P2` và báo chuyển khoản lần nữa. Quản trị viên chọn "Đã nhận tiền". Đơn `confirmed`, voucher `LTV1300136329`, đúng một `voucher_issued`, `admin_logs` có `payment_confirm`. Gửi lại quyết định "Đã nhận tiền" cho cùng khoản bị từ chối: "Khoản này không còn chờ đối chiếu…". DB không đổi. Lịch sử xử lý trên trang quản trị hiện đủ 6 mốc. | [log](logs/L14_LT130013_after_confirm.txt) · [lịch sử](shots/L15_admin_LT130013_history.png) |
| L7 | TC-12 | LT150806 | Khách mở lần thanh toán VNPay thứ hai `LT150806P2` lúc 13:24:36 rồi bỏ dở ở cổng, không quay về. Khoản ở trạng thái `pending`, không có `payment_events`. Sau 15 phút khoản hiện trong mục "Giao dịch VNPay chưa rõ kết quả" của trang Đối chiếu thanh toán. Quản trị viên chọn "Không có giao dịch" khi để trống ghi chú: bị từ chối, "cần nhập lý do". Nhập lý do rồi gửi: "Đã ghi “Không có giao dịch VNPay”…". DB: `LT150806P2` `failed`, ghi chú là lý do, một `payment_events` `ADMIN-LT150806P2` mã `ADMIN_NONE`, `admin_logs` có `vnpay_reconcile_none`; đơn vẫn `awaiting_payment` trong hạn giữ chỗ. Gửi quyết định thứ hai ("Có giao dịch thành công") cho cùng khoản: `err=not_payable`, DB không đổi. | [bỏ dở](logs/L09_LT150806_abandoned_attempt.txt) · [sau đối chiếu](logs/L20_LT150806_vnpay_no_transaction.txt) · [hàng đợi](shots/L19_admin_vnpay_unclear_queue.png) · [form](shots/L20_admin_vnpay_no_transaction.png) · [lịch sử](shots/L21_admin_LT150806_after_no_transaction.png) |
| L8 | Dọn dữ liệu | LT812948, LT130013, LT150806 | Hai đơn đã thanh toán được quản trị viên hủy với lý do "QA dọn dữ liệu", hệ thống tạo yêu cầu hoàn 320.000đ, quản trị viên ghi đã hoàn với mã `QA-HOAN-…`. Đơn `cancelled`, một `refunds` `completed`, chỗ trả lại lịch. LT150806 không thanh toán, hết hạn giữ chỗ 13:51 và được job tự hủy lúc 13:56:03 (`hold_expired`), không có hoàn tiền. Rà lại log HTTP sau lượt chạy: mọi lượt gọi IPN trong ngày đều do nhóm gửi (L2, L3 và một lần kiểm tra endpoint), không có lượt nào do VNPAY gửi. | [LT812948](logs/L17_LT812948_cleanup.txt) · [LT130013](logs/L18_LT130013_cleanup.txt) · [LT150806 và rà log IPN](logs/L22_LT150806_hold_expired.txt) |
| L9 | TC-09 (đóng BLK-06) | LT633444 | Sau khi đặt IPN URL, chạy lại một giao dịch VNPay NCB thành công lúc 18:19. Log HTTP có lượt trả khách về lúc 18:19:25 và lượt **IPN do VNPAY gửi** lúc 18:19:26: `GET /payments/vnpay/ipn?…vnp_TxnRef=LT633444P1&vnp_ResponseCode=00…`, user agent `VNPAY GATEWAY/2.0`, từ IP cổng VNPAY, site trả HTTP 200. Return URL tới trước một giây nên IPN gặp khoản đã `paid` và không ghi thêm. DB: `LT633444P1` `paid`, mã `00`, mã giao dịch VNPAY `15758282`; đơn `confirmed`, voucher `LTV6334444540`; đúng một `vnpay_paid`, một `voucher_issued`, một `payment_events`. Log PHP không có lỗi. Nhóm gửi lại đúng truy vấn IPN đó từ host ba lần và đều nhận `{"RspCode":"02","Message":"Order already confirmed"}`, DB không đổi. Trước lượt này, lần sửa Terminal đầu tiên làm VNPAY từ chối giao dịch của site với mã `71` "Website này chưa được phê duyệt" (đơn LT637231 lúc 14:32, không có giao dịch); Khôi sửa lại cấu hình Terminal rồi chạy L9. | [trước](logs/L25_LT633444_before.txt) · [sau](logs/L28_LT633444_after_vnpay.txt) · [log HTTP IPN](logs/L29_LT633444_vnpay_ipn_http_log.txt) · [thanh toán](shots/L25_LT633444_checkout.png) · [thẻ](shots/L26_vnpay_ncb_card.png) · [OTP](shots/L27_vnpay_otp.png) · [đơn xác nhận](shots/L28_LT633444_confirmed.png) · mã 71: [log](logs/L24_LT637231_vnpay_code71.txt), [ảnh](shots/L24_vnpay_error_71_not_approved.png) |
| L10 | Dọn dữ liệu | LT633444, LT637231 | LT633444 được quản trị viên hủy với lý do "QA dọn dữ liệu", hệ thống tạo yêu cầu hoàn 320.000đ, quản trị viên ghi đã hoàn với mã `QA-HOAN-LT633444`. Đơn `cancelled`, một `refunds` `completed`, chỗ trả lại lịch. LT637231 không có giao dịch, được job tự hủy lúc 15:01:44 (`hold_expired`). | [LT633444](logs/L30_LT633444_cleanup.txt) · [LT637231 trước](logs/L23_LT637231_before.txt) |

## 3. Lượt QA cục bộ với merchant giả lập

Lệnh chạy từ thư mục gốc repo:

```powershell
python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/verify_vnpay_callbacks.py
```

Kết quả: **55/55 kiểm tra thanh toán đạt**, mã thoát 0. Runner cũng chạy 12 kiểm tra nền TC-28 và TC-11 của `main()` dùng chung. Log: [local-callbacks.log](local-callbacks.log). PHP 8.2.12 và MariaDB 10.4.32 của XAMPP. Dừng PHP và MariaDB, dọn dữ liệu tạm sau khi chạy.

| Nhóm | Kiểm tra đạt |
| --- | --- |
| Yêu cầu gửi cổng (TC-10) | Chữ ký HMAC-SHA512 trên các trường `vnp_*` sắp theo tên. Số tiền × 100, `vnp_TxnRef` = mã đơn + `P1`, Return URL đúng host, hạn giao dịch không vượt hạn giữ chỗ. Đơn còn `awaiting_payment` trước khi có kết quả. |
| Callback bị từ chối (TC-10) | IPN sai chữ ký → `97`. IPN của terminal khác → `97`. Return sai chữ ký → `/bookings?pay=invalid`. IPN sai số tiền → `04`. Return sai số tiền → `?pay=amount`. Mã thanh toán lạ → `01`. Sau các lần này DB không đổi. |
| Thành công qua IPN (TC-09) | IPN hợp lệ → `00`. Đơn `confirmed`, đúng một voucher, một `payment_events`, không có hoàn tiền. Khách thấy voucher trong trang đơn. |
| Callback lặp (TC-12) | IPN lặp → `02`. IPN lặp với mã thất bại → `02`. Return sau IPN → `?pay=success`. Kết quả cuối giữ nguyên. Return trước, IPN sau → `02`, một voucher. |
| Hủy tại cổng và thanh toán lại (TC-10) | Mã `24` → `?pay=failed&rc=24`, đơn vẫn chờ thanh toán. Lần thử mới dùng `P2`, thanh toán xong đơn được xác nhận một lần. |
| Quyền sở hữu (TC-10) | Đơn của khách khác trả 404 ở trang đơn, trang thanh toán và khi bắt đầu VNPay. Khách chưa đăng nhập bị chuyển tới `/login`. Đơn của khách khác không đổi. |
| Tiền tới muộn (TC-12) | Đơn hết hạn rồi mới có IPN thành công: khoản ghi `paid`, đơn vẫn `cancelled`, không cấp voucher, tạo một yêu cầu hoàn tiền. |
| VNPAY chưa rõ kết quả (TC-12) | Khoản chờ quá 15 phút vào hàng đợi quản trị. "Không có giao dịch" thiếu lý do → `note_required`. Có lý do → khoản `failed`, đơn vẫn thanh toán lại được, khoản rời hàng đợi. Quyết định lần 2 → `not_payable`, DB không đổi. "Có giao dịch thành công" thiếu mã → `txn_required`. Có mã → đơn `confirmed`, một voucher. IPN tới sau quyết định → `02`. Có `admin_logs` `vnpay_reconcile_paid`. |
| VietQR (TC-12) | Báo chuyển khoản → chờ đối chiếu. "Không khớp" thiếu lý do → `note_required`. Không khớp vì thiếu tiền → khoản `failed`, đơn chưa trả. Khoản mới → "Đã nhận tiền" → `confirmed`, một voucher. Quyết định lần 2 → `not_payable`, DB không đổi. `admin_logs` có `payment_reject` và `payment_confirm`. |

## 4. Nhánh chạy trên sandbox và nhánh dùng fixture

| Nhánh | Live (sandbox / site thật) | Cục bộ (merchant giả lập) |
| --- | --- | --- |
| VNPAY thành công, đơn xác nhận, voucher một lần | Có (L1, L9, qua Return URL) | Có (qua IPN và qua Return URL) |
| Hủy tại cổng VNPAY (mã 24) | Có (L3) | Có |
| IPN do VNPAY gửi tới | Có (L9): VNPAY gọi IPN một giây sau Return URL, site trả HTTP 200, DB không ghi thêm | Không áp dụng |
| IPN tới trước Return URL (khách đóng trình duyệt) | Không chạy trên site thật | Có |
| Callback lặp / idempotent | Có (L2, L3: gửi lại trường do VNPAY ký) | Có |
| Sai chữ ký | Có (L2, đổi số tiền không ký lại) | Có (IPN, Return, terminal khác) |
| Sai số tiền có chữ ký hợp lệ, mã thanh toán lạ | Không chạy trên site thật | Có |
| Quyền sở hữu đơn | Không chạy (cần hai tài khoản khách thử) | Có |
| Quản trị viên xác nhận đơn chưa trả | Có (L4) | Có ở K1 |
| VietQR không khớp / đã nhận tiền / quyết định lần 2 | Có (L5, L6) | Có |
| VNPAY chưa rõ kết quả | Có (L7) | Có |
| Tiền tới sau khi đơn đã hủy | Không chạy trên site thật | Có |

VietQR không có bước nhập số tiền: quản trị viên so sao kê với số tiền và nội dung hiển thị rồi chọn "Đã nhận tiền" hoặc "Không khớp" kèm lý do. Trường hợp thiếu tiền và sai nội dung đều đi qua "Không khớp". Lượt này đã chạy trường hợp thiếu tiền.

## 5. Kết luận theo catalog

| Ca | Trạng thái | Căn cứ | Giới hạn |
| --- | --- | --- | --- |
| TC-09 | **Pass** | Đơn chưa trả không xác nhận được (L4, K1). VNPAY hợp lệ chuyển `Đã xác nhận` và cấp đúng một voucher (L1, L9 trên sandbox; IPN cục bộ). VNPAY gửi IPN tới site và site trả HTTP 200 (L9). VietQR chưa đối chiếu không tự xác nhận, đối chiếu đủ thì xác nhận (L5, L6). | Trên site, IPN của VNPAY tới sau Return URL nên chỉ gặp đơn đã xác nhận. Nhánh IPN tới trước (khách đóng trình duyệt) chạy trên fixture cục bộ. |
| TC-10 | **Pass** | Checkout sandbox thành công và hủy tại cổng trên site thật (L1, L3). Sai chữ ký trên site thật (L2). Sai chữ ký, sai terminal, sai số tiền, mã lạ và quyền sở hữu đơn trên bản QA cục bộ, theo yêu cầu "trên môi trường QA" của v1.4. Trạng thái trước/sau ghi ở cả hai lượt. | Quyền sở hữu đơn chỉ chạy cục bộ. |
| TC-12 | **Pass** | VietQR thiếu tiền rồi đủ tiền, quyết định lần 2 bị từ chối, lịch sử xử lý (L5, L6). VNPAY chưa rõ kết quả (L7, cục bộ). Callback lặp trên site thật và cục bộ. Mỗi đơn chỉ có một kết quả cuối. | Tiền tới sau khi đơn đã hủy chỉ chạy cục bộ. |
