# Kiểm chứng DB bổ sung cho TC-11 và TC-28

- Ngày chạy: 03/12/2026 (UTC+7).
- Đối tượng: schema/seed của `LocalTour_Project` trong checkout `test_1` tại `e13a206`; cây `LocalTour_Project/src` không có sửa đổi lúc chạy.
- SHA-256 của tệp SQL đã nạp: `25ba20c84caabb0002386b4a125fd7e5a53c2b0aec7ce09dcae4877059858e18`.
- Môi trường: MariaDB 10.4.32 trên loopback cổng 3309, dữ liệu tạm cô lập, đồng hồ SQL đặt tại mốc kịch bản 03/12/2026 12:00 UTC+7. Dừng máy chủ và dọn dữ liệu tạm sau khi chạy.
- Runner: [verify_local_payout_and_vietqr.py](verify_local_payout_and_vietqr.py). Chạy từ thư mục gốc repo với Python trên Windows và bản MariaDB tại `C:\xampp\mysql\bin`.

| Ca và phạm vi | Kết quả quan sát | Phần còn cần xác minh |
| --- | --- | --- |
| TC-28, DB/stored procedure | **8/8 kiểm tra đạt.** Khoản hoàn chờ xử lý chặn lập chi trả. Sau khi hoàn xong, hai lần sweep chỉ tạo một khoản. Thu 1.000.000, hoàn 200.000, phí 10% trên phần giữ lại là 80.000, chi trả 720.000 VND. Mã giao dịch trống và tài khoản chưa xác minh bị từ chối. Xác minh tài khoản giả lập và ghi chi trả thành công, có một dòng audit. | Kiểm tra luồng giao diện, việc chụp tỷ lệ ngay khi đặt qua ứng dụng và đối chiếu thao tác bàn giao nếu yêu cầu. Tài khoản và mã giao dịch dùng dữ liệu tổng hợp. |
| TC-11, DB/stored procedure | **4/4 kiểm tra đạt.** Đúng 24 giờ cho mở thanh toán. Thiếu một giây bị từ chối. Gửi thông tin hợp lệ chuyển payment sang chờ đối chiếu trong khi đơn vẫn chờ thanh toán. | Kiểm tra hiển thị ở trang thanh toán và luồng đối chiếu trên môi trường thử được cấp quyền nếu cần xác minh đầu-cuối. |

Sau riêng lượt DB, cả hai ca được đánh giá **Một phần**. Lượt HTTP bổ sung bên dưới cập nhật trạng thái của hai ca.

```text
PASS TC28_PENDING_REFUND: 0
PASS TC28_ONE_PAYOUT: 1
PASS TC28_AMOUNTS: 800000    80000    720000
PASS TC28_BLANK_REFERENCE: reference_required
PASS TC28_UNVERIFIED_BANK: bank_unverified
PASS TC28_VERIFY: ok
PASS TC28_RECORD: ok
PASS TC28_RECORD_AUDIT: paid    QA-TRANSFER    1
PASS TC11_EXACT: ok
PASS TC11_SUBMIT: ok
PASS TC11_RECONCILIATION: awaiting_reconciliation    awaiting_payment
PASS TC11_LATE: vietqr_closed
```

## Lượt HTTP bổ sung qua ứng dụng

Chạy [verify_http_payout_and_vietqr.py](verify_http_payout_and_vietqr.py) trên bản sao sạch PHP 8.2.12, localhost, MariaDB 10.4.32 cô lập cổng 3309 và các tài khoản tổng hợp. Runner dùng HTTP và phân tích HTML biểu mẫu. Các giá trị ngân hàng và mã giao dịch là dữ liệu thử. Không mở ảnh QR trên dịch vụ bên ngoài và không thực hiện chuyển khoản.

| Ca | Kết quả HTTP | Kết luận theo catalog |
| --- | --- | --- |
| TC-11 | 3/3 kiểm tra đạt. Ẩn lựa chọn VietQR khi còn 23 giờ, mở được khi còn 25 giờ. Điền biểu mẫu báo chuyển khoản, nhận xác nhận và đối chiếu DB cho thấy payment chờ đối chiếu, đơn vẫn chờ thanh toán. Lượt DB trước đã kiểm tra đúng 24 giờ và thiếu 1 giây. | **Pass cục bộ.** Đáp ứng tiêu chí cho phép VietQR theo hạn và không tự xác nhận đơn. Việc đối chiếu giao dịch bên ngoài được theo dõi riêng. |
| TC-28 | 3/3 kiểm tra đạt. Trang chi tiết hiển thị 800.000 VND thực thu, 80.000 VND phí, 720.000 VND thực nhận. Form chi trả xuất hiện sau xác minh tài khoản. Mã trống bị từ chối, mã hợp lệ ghi trạng thái đã chi trả. Lượt DB xác nhận chống tạo trùng. | **Pass cục bộ.** Đáp ứng ca tạo, xác minh và ghi nhận chi trả với fixture đã có tỷ lệ phí. Kiểm chứng chụp tỷ lệ tại lúc đặt mới và đối chiếu giao dịch ngoài ứng dụng vẫn là phạm vi bổ sung cho FR-29. |

Kết quả lưu theo lượt cuối: 6 kiểm tra HTTP và 12 kiểm tra DB đạt. Các lượt chạy dừng PHP/MariaDB và dọn dữ liệu tạm.

```text
PASS TC11_HTTP_HIDE_VIETQR_WITHIN_CUTOFF
PASS TC11_HTTP_OPEN_VIETQR_OUTSIDE_CUTOFF
PASS TC11_HTTP_SUBMIT_WAITS_FOR_RECONCILIATION
PASS TC28_HTTP_SHOW_NET_AND_HIDE_PAY_FOR_UNVERIFIED_BANK
PASS TC28_HTTP_REQUIRES_TRANSFER_REFERENCE
PASS TC28_HTTP_VERIFY_AND_RECORD_PAYOUT
```

## Thử cài đặt cục bộ trên một máy

`check_install.php` trả mã thoát 0 trên bản sao sạch. Kết quả có 15 OK, 3 cảnh báo, 0 lỗi. Kiểm tra thấy đủ 40 bảng, 184 procedure, 32 ảnh mẫu và các thư mục phiên/log/tải ảnh ghi được. Cảnh báo thuộc cấu hình APP_URL và hai cổng thanh toán chưa cấu hình trong bước kiểm tra cài đặt. Đây là bằng chứng một lượt trên một máy. Biên bản S6-05 trên ba máy độc lập còn chờ.

## Lượt Chrome cho TC-03, TC-33 và TC-39

Chạy ngày 03/12/2026 bằng Chrome headless 158.0.8127.37 và Playwright, trên bản sao tham chiếu `e13a206`, PHP 8.2.12 và MariaDB 10.4.32 cô lập. SHA-256 của schema/seed giống lượt DB ở trên. Kịch bản chỉ dùng guest, trang cục bộ và tài nguyên CDN của ứng dụng. Không thu ảnh màn hình. Web Share và clipboard được mô phỏng để kiểm tra dữ liệu gửi đến API trình duyệt. Kết luận TC-33 áp dụng cho hai nhánh xử lý trên Chrome trong môi trường kiểm thử này.

Lệnh chạy từ thư mục gốc repo, với Chrome và Node/Playwright đã có:

```powershell
python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py --public-browser
```

Lượt cuối thoát mã 0, có 11/11 kiểm tra trình duyệt đạt. 12 kiểm tra DB và kiểm tra cài đặt trong cùng runner lặp lại phạm vi các lượt trước.

| Ca | Bằng chứng và tiêu chí đã đạt | Kết luận |
| --- | --- | --- |
| TC-03 | Giá hiển thị tăng và giảm đúng thứ tự. Lọc điểm đến cho danh sách đúng và cập nhật URL. Từ khóa không khớp cho thấy trạng thái không có kết quả. Xóa bộ lọc khôi phục danh mục. Tìm tên tour có sẵn cho kết quả phù hợp. | Pass trong phạm vi catalog. |
| TC-33 | Thẻ tour và trang chi tiết gửi URL đúng cho từng nhánh Web Share và clipboard với người dùng chưa đăng nhập. | Pass với API trình duyệt mô phỏng. |
| TC-39 | Trợ giúp và Điều khoản mở công khai, hiển thị thông số thử 47 phút, 83 phút và 29 giờ, không hiện nhãn “Sắp có”. Menu desktop giữ trạng thái giữa các trang, drawer đóng khi bấm ngoài. Menu mobile mở, chuyển trang và đóng được ở chiều rộng 360 px. | Pass trong phạm vi catalog. |

```text
PASS TC39_PUBLIC_PAGES_RENDER_CURRENT_OPERATING_RULES
PASS TC39_DESKTOP_PERSISTS_ACROSS_PAGES_AND_DRAWER_CLOSES
PASS TC39_MOBILE_MENU_NAVIGATES_AND_OPENS_CLOSES
PASS TC03_CATALOG_SORTS_BOTH_DIRECTIONS
PASS TC03_CATALOG_FILTERS_BY_DESTINATION_AND_UPDATES_URL
PASS TC03_CATALOG_EMPTY_STATE_AND_CLEAR_FILTERS
PASS TC03_CATALOG_SEARCHES_FOR_KNOWN_TITLE
PASS TC33_GUEST_CARD_WEB-SHARE
PASS TC33_GUEST_DETAIL_WEB-SHARE
PASS TC33_GUEST_CARD_CLIPBOARD
PASS TC33_GUEST_DETAIL_CLIPBOARD
```

[Script kiểm thử Chrome](verify_public_browser.mjs).

## Lượt HTTP cho TC-04 và TC-22

Chạy ngày 03/12/2026 trên bản sao ứng dụng tham chiếu `e13a206`, PHP 8.2.12 và MariaDB 10.4.32 cô lập. Dùng tài khoản, số định danh và đơn đặt tổng hợp. Mọi yêu cầu gửi đến ứng dụng localhost. Lượt này bổ sung bằng chứng HTTP/API và HTML cho kết quả thao tác so sánh đã có trong Browser TAP.

| Ca | Kết quả và phạm vi | Kết luận |
| --- | --- | --- |
| TC-04 | 5/5. API và trang hiển thị đúng 2–3 tour và đúng thứ tự; API từ chối 1 hoặc 4 tour, trang giới hạn còn 3. Giá vé theo người giữ nguyên khi thêm phụ thu theo nhóm. Thời lượng, lịch trình, mục bao gồm/không bao gồm và chính sách đổi lịch của fixture xuất hiện đúng cột. | **Pass cục bộ trong phạm vi giá VND của build.** Dữ liệu thử xác minh đơn vị theo người và theo nhóm. Lượt này chưa kiểm chứng xử lý giá đa tiền tệ. |
| TC-22 | 5/5. Tìm đúng mã/tên liên hệ, lọc trạng thái, mở chi tiết và đối chiếu mã đơn, thông tin liên hệ, hành khách, số tiền và trạng thái. Khách vãng lai và tài khoản khách không vào được trang quản trị. CCCD giả lập không xuất hiện trong danh sách hay chi tiết Admin đã kiểm tra. | **Pass cục bộ với fixture.** Phạm vi quyền truy cập và dữ liệu nhạy cảm giới hạn ở trang và vai trò đã thử. |

Lượt cuối thoát mã 0. Có 10 kiểm tra HTTP mới đạt. Cùng runner cũng chạy lại 12 kiểm tra DB cũ và kiểm tra cài đặt trên một máy. PHP, MariaDB và dữ liệu tạm được dọn sau khi chạy.

```powershell
python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py --admin-compare
```

```text
PASS TC04_2_TOURS_HEADERS_AND_CRITERIA
PASS TC04_3_TOURS_HEADERS_AND_CRITERIA
PASS TC04_LIMIT_2_TO_3
PASS TC04_GROUP_ADDON_SEPARATE_FROM_PER_PERSON_TICKET
PASS TC04_FIXTURE_VALUES_IN_CORRECT_TOUR_COLUMN
PASS TC22_GUEST_REQUIRES_ADMIN_LOGIN
PASS TC22_CUSTOMER_CANNOT_OPEN_ADMIN_DETAIL
PASS TC22_FILTER_BY_CODE_AND_STATUS
PASS TC22_SEARCH_BY_CONTACT_NAME
PASS TC22_DETAIL_MATCHES_FIXTURE_AND_DOES_NOT_DISPLAY_CITIZEN_ID
```

[Script đối chiếu TC-04 và TC-22](verify_compare_and_admin_orders.py).

## Lượt danh mục, chi tiết và đặt tour cho TC-01, TC-02, TC-05, TC-06

Chạy ngày 03/12/2026 trên bản sao tham chiếu `e13a206` với PHP 8.2.12, MariaDB 10.4.32 cục bộ và Chrome headless. Sau khi chuẩn bị fixture, có 27 tour đủ điều kiện công khai. Runner kiểm tra HTML, API, dữ liệu DB và phép tính tổng tiền trên trình duyệt. Dữ liệu khách, đánh giá, điều chỉnh trạng thái tour và đơn giữ chỗ đều thuộc DB tạm. Không thanh toán, không chụp màn hình.

| Ca | Bằng chứng | Kết luận |
| --- | --- | --- |
| TC-01 | Danh mục API khớp cả 27 ID và các trường tên, điểm đến, điểm gặp, thời lượng, đơn vị tổ chức từ DB. Tour chờ duyệt và bị từ chối vắng khỏi danh sách, trang chi tiết trả 404. | Pass cục bộ. |
| TC-02 | Chi tiết đúng tour, thứ tự lịch trình và mục dịch vụ khớp fixture. Chỉ đánh giá đã duyệt được tính và hiển thị. Tour thiếu hướng dẫn viên/điểm trả giữ giá trị thiếu và trang cho biết chưa cập nhật. | Pass cục bộ. |
| TC-05 | Với 1 vé người lớn và 1 vé trẻ em, tổng Chrome thay đổi đúng khi bật/tắt phụ thu theo nhóm và tùy chọn theo người. Điều kiện phụ thu và chính sách xuất hiện theo nguồn. API từ chối tổng lỗi thời, giữ nguyên sức chứa. Đơn hợp lệ lưu đúng tiền, lượng vé và lượng phụ thu 1/2. | Pass cục bộ. |
| TC-06 | Đơn không gói giữ 2 chỗ, đơn có gói giữ 1 chỗ và lưu giá theo gói. Cả hai nhận mã khác nhau, trực tiếp vào Chờ thanh toán và có hạn giữ chỗ 1.800 giây. Gửi lại nguyên biểu mẫu trả đúng mã cũ và không giữ thêm chỗ. | Pass cục bộ. |

Lượt cuối thoát mã 0 với 11 kiểm tra mới đạt. Kiểm tra cài đặt và 12 kiểm tra DB cũ cũng được chạy lại trong cùng runner. MariaDB, PHP và dữ liệu tạm được dọn sau khi chạy.

```powershell
python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py --catalog-booking
```

```text
PASS TC01_CATALOG_MATCHES_27_PUBLIC_RECORDS_AND_SUMMARIES
PASS TC01_PENDING_AND_REJECTED_TOURS_ARE_NOT_PUBLIC
PASS TC02_DETAIL_USES_CORRECT_TOUR_AND_ORDERED_CONTENT
PASS TC02_ONLY_APPROVED_REVIEWS_COUNT_AND_RENDER
PASS TC02_UNAVAILABLE_OPTIONAL_VALUES_ARE_NOT_INFERRED
PASS TC05_CHROME_TOTAL_RECALCULATES_PER_GROUP_AND_PER_PERSON
PASS TC05_STALE_TOTAL_REJECTED_WITHOUT_RESERVING_SEATS
PASS TC05_ADULT_CHILD_AND_EXTRAS_MATCH_SAVED_TOTAL
PASS TC06_NONPACKAGED_ORDER_HOLDS_TWO_SEATS_FOR_30_MINUTES
PASS TC06_PACKAGED_ORDER_USES_PACKAGE_PRICE_AND_HOLDS_ONE_SEAT
PASS TC06_REPEAT_SUBMISSION_REUSES_ORDER_AND_HOLD
```

[Kiểm tra danh mục và đặt tour](verify_catalog_and_booking.py) · [Kiểm tra tính tổng trên Chrome](verify_booking_totals.mjs).

## Lượt quản trị tour, phê duyệt và bộ lọc nâng cao

Lượt tham chiếu cục bộ ngày 03/12/2026 trên `e13a206` dùng PHP 8.2.12, MariaDB 10.4.32 và Chrome headless. Cả 18 kiểm tra mới đạt.

| Ca | Kết quả quan sát |
| --- | --- |
| TC-07 | Máy chủ từ chối dữ liệu tạo tour sai. Dữ liệu hợp lệ được tạo, sửa và mở lại đúng, dữ liệu tour đối chứng giữ nguyên. |
| TC-21 | Quyền Admin, vòng duyệt hoặc từ chối, lý do bắt buộc khi từ chối và bản đang công khai đều khớp kỳ vọng. Bản sửa chỉ xuất hiện công khai sau khi duyệt. |
| TC-30 | Đạt các biên 365/366 ngày, 0/100 triệu đồng và dữ liệu giá lỗi. Bộ lọc thời lượng, ngôn ngữ và đón khách kết hợp đúng. Chrome giữ trạng thái qua URL, tải lại và quay lại, đồng thời xóa lọc đúng. |
| TC-46 | Tour thiếu nguồn không sinh ngày giả. URL và ngày của nguồn tổng hợp đi qua vòng duyệt bản sửa. URL `example.invalid` chỉ dùng làm dữ liệu thử. |
| TC-47 | Admin sửa tiêu đề, lịch trình và điều khoản hủy. Truy vấn kiểm tra thay đổi trên đúng tour. |

[Runner HTTP và DB](verify_tour_workflow_and_filters.py) · [Runner Chrome](verify_advanced_filters_browser.mjs)

## Lượt thống kê quản trị

Sáu kiểm tra mới đạt cho TC-17–20. Dữ liệu thử tách ngày tạo đơn và ngày thanh toán qua hai năm. Chỉ số khách gồm tài khoản hoạt động và bị khóa. Tổng tour gồm bản nháp. Đơn được phân theo sáu trạng thái và ngày tạo ở chế độ ngày, tháng và năm. Doanh thu theo ngày thanh toán ghi nhận 3.300.000 đồng thanh toán thành công, 200.000 đồng hoàn tất hoàn tiền và 3.100.000 đồng ròng. Thanh toán lỗi và yêu cầu hoàn chưa hoàn tất nằm ngoài phép tính.

[Runner thống kê](verify_dashboard_totals.py)

## Lượt tương tác và kiểm duyệt

Mười ba kiểm tra mới đạt cho TC-31, TC-32 và TC-34–37. Luồng thích và lưu đúng phạm vi chủ sở hữu, thao tác lặp không nhân đôi. Tour đã ẩn có thể được gỡ khỏi danh sách cá nhân. Bình luận có biên 1–1.000 ký tự và tối đa 5 bình luận trong 10 phút. Quyền sửa/xóa của chủ bình luận và thao tác ẩn/hiện có nhật ký của Admin đạt. Luồng đánh giá kiểm tra điều kiện đơn đã hoàn thành, điểm, nội dung và quyền chủ đơn. Chỉ đánh giá đã duyệt được tính công khai.

[Runner tương tác và kiểm duyệt](verify_social_and_moderation.py)

## Lượt thời gian hiển thị nội dung chính

TC-42 đạt ngưỡng 3.000 ms ở cả sáu mẫu. Mỗi mẫu dùng ngữ cảnh mới với cache tắt, Chrome 158.0.8127.37 ở 1366 × 768, cùng tập 29 tour công khai. Mốc kết thúc là thẻ tour đầu tiên hoặc tiêu đề tour hiển thị. Phép đo thuộc máy thử cục bộ.

| Trang | Mẫu 1 | Mẫu 2 | Mẫu 3 |
| --- | ---: | ---: | ---: |
| Danh mục | 925 ms | 355 ms | 382 ms |
| Chi tiết | 222 ms | 89 ms | 112 ms |

[Runner đo trên Chrome](verify_content_render_time.mjs)

## Lượt đổi lịch và hủy đơn đã thanh toán

TC-14 đạt ba kiểm tra. Hệ thống từ chối lý do rỗng và giữ nguyên DB. Sau khi Admin duyệt đổi lịch, hệ thống chuyển đúng hai chỗ và lưu lý do của khách, ghi chú cùng người xử lý. Hủy sau đổi lịch giải phóng hai chỗ. Khoản thanh toán thử 1.000.000 đồng áp dụng bản chính sách lúc đặt với 72 giờ và 40% ngoài thời hạn hủy miễn phí, tạo yêu cầu hoàn 400.000 đồng. Khách thấy ghi chú xử lý trên trang đơn. Khoản hoàn ở trạng thái `requested` trên DB tạm.

[Runner đổi lịch và hủy đơn](verify_booking_change.py)

## Lượt hồ sơ, ảnh đại diện và đổi mật khẩu

TC-38 đạt ba kiểm tra. Form sai bị từ chối và mọi trường hồ sơ trong DB giữ nguyên. Form hợp lệ lưu đủ trường, CCCD tổng hợp hiển thị cho chủ tài khoản. Khách chưa đăng nhập được chuyển tới đăng nhập, Admin và đơn vị không mở được khu vực khách. Ảnh giả và ảnh vượt 2 MB bị từ chối. PNG 64 × 64 được lưu, rồi xóa khỏi DB và đĩa khi chủ tài khoản yêu cầu. Mật khẩu hiện tại sai bị từ chối, mật khẩu cũ không còn đăng nhập được và mật khẩu mới mở lại đúng hồ sơ.

[Runner hồ sơ khách](verify_account_profile.py)

## Chạy lại sáu lượt trên

Mỗi lượt thoát mã 0, chạy kèm kiểm tra cài đặt và 12 kiểm tra DB có sẵn. Runner dọn PHP, MariaDB và dữ liệu sau mỗi lượt.

```powershell
$runner = 'LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py'
python $runner --tour-workflow
python $runner --dashboard-totals
python $runner --social-moderation
python $runner --content-render-time
python $runner --booking-change
python $runner --account-profile
```

## Ma trận Chrome và Edge cho TC-41 và TC-49

Chrome 158.0.8127.37 và Edge 158.0.4370.45 chạy headless với viewport 1366 × 768 và 360 × 800. Mỗi tổ hợp dùng ngữ cảnh riêng và tài khoản thử. Luồng khách mở danh mục, chi tiết tour, form đặt và chi tiết đơn. Admin đăng nhập, tìm đơn và mở chi tiết. Đơn vị đăng nhập, mở tour và thao tác trên form tạo. TC-49 đạt 12/12 luồng smoke. TC-41 có 68/68 phép đo hợp lệ sau khi phông chữ tải xong và qua hai khung hình, đồng thời còn sai lệch lúc trang vừa mở.

### QA-BROWSER-01 · Tràn ngang lúc vừa mở ở 360 px

Trên bản tham chiếu `e13a206`, lượt đầu đo chiều rộng tài liệu khi phần tử nội dung đã xác định được trong DOM. Cửa sổ 360 px có 9 lần vượt chiều rộng. Cả 9 lần trở về 360 px khi bố cục ổn định và các luồng thao tác đều kết thúc được. Lượt khảo sát trước ghi nhận 8 lần tràn với cùng nhóm trang. TC-41 được ghi Một phần lúc đối soát ban đầu.

| Trang | Trình duyệt ghi nhận | Chiều rộng lúc vừa mở |
| --- | --- | ---: |
| Chi tiết đơn của khách | Chrome, Edge | 594 px |
| Chi tiết đơn Admin | Chrome, Edge | 467 px |
| Chi tiết tour của đơn vị | Chrome, Edge | 453 px |
| Form tạo tour của đơn vị | Chrome, Edge | 453 px |
| Chi tiết tour công khai | Edge | 412 px |

[Log 68 phép đo](browser-matrix.log) · [Runner ma trận](verify_browser_matrix.mjs)

Lượt đo lại dùng `PerformanceObserver` ghi chiều rộng khi trình duyệt báo First Contentful Paint và đo lại sau khi phông chữ và bố cục ổn định. Có 8 mẫu vượt chiều rộng ở phép đo DOM, sớm hơn First Contentful Paint từ 12 đến 28 ms. Cả 68 phép đo tại mốc vẽ nội dung và 68 phép đo sau ổn định đạt. Bootstrap đã nạp ở cả 68 lần kiểm tra. Ghi TC-41 Pass cục bộ, đóng QA-BROWSER-01 sau khi xác định sai lệch thuộc phép đo trước khi trình duyệt báo đã vẽ nội dung.

[Log đo lại có mốc vẽ và thời điểm lấy mẫu](browser-first-paint.log)

## Lỗi ghi cuối giao dịch đặt tour cho TC-45 và TC-48

Runner gắn trigger thử vào DB tạm để báo lỗi tại thao tác ghi `booking_events`, sau khi thủ tục đã ghi đơn, dữ liệu con và trừ chỗ nhưng trước commit. HTTP trả lỗi, nội dung phản hồi không có mã đơn, và số chỗ cùng số dòng trong năm bảng được kiểm tra đều khớp trước khi gửi. Sau khi bỏ trigger, gửi lại cùng biểu mẫu tạo đúng một đơn, giữ hai chỗ, lưu đúng tổng và ghi một sự kiện có người và thời điểm. Gửi lại lần nữa trả cùng mã. Hai kiểm tra mới đạt trong phạm vi đặt tour. TC-45 và TC-48 vẫn Một phần theo phạm vi giao dịch còn lại.

[Runner thử rollback và gửi lại](verify_catalog_and_booking.py)

```powershell
$runner = 'LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py'
python $runner --browser-matrix
python $runner --booking-rollback
```

## Phân quyền và bảo vệ dữ liệu cá nhân cho TC-43 và TC-44

Sáu nhóm kiểm tra đạt trên bản tham chiếu cô lập. Các phiên khách chưa đăng nhập, khách, Admin và đơn vị có quyền phù hợp với vai trò và quyền sở hữu đơn, tour, khoản chi trả. Thử trên hai khách và hai đơn vị tổng hợp. Máy chủ từ chối thao tác cập nhật đơn với token thiếu, sai hoặc lấy từ phiên khác. Đơn và nhật ký giữ nguyên qua các lần bị từ chối. Biểu mẫu đăng nhập, đăng ký và đăng xuất kiểm tra token. Mật khẩu tổng hợp được lưu dưới dạng bcrypt.

Chủ hồ sơ xem được CCCD của mình. Chủ đơn, Admin và đơn vị sở hữu tour xem được thông tin liên hệ cần cho đơn trong màn hình tương ứng. CCCD không xuất hiện ở chi tiết đơn và thông báo từ chối truy cập đã kiểm tra. Các trang và API công khai có bản ghi đánh giá hoặc bình luận mẫu mà không trả email, số điện thoại hay CCCD. Form checkout cục bộ và schema tạm không có các trường dữ liệu thẻ thô được kiểm tra. Phần ảnh đại diện kế thừa kiểm tra file giả, ảnh quá lớn, PNG tên ngẫu nhiên và thao tác xóa file từ TC-38.

[Runner phân quyền và dữ liệu cá nhân](verify_role_and_privacy.py) · [Runner kiểm tra ảnh hồ sơ](verify_account_profile.py)

## Lỗi ghi khi đối chiếu thanh toán và hủy đơn cho TC-45 và TC-48

Bốn kiểm tra mới đạt bằng khoản VietQR tổng hợp 1.000.000 đồng. Khi ép lỗi ghi lịch sử voucher, toàn bộ cập nhật khoản trả, trạng thái đơn, voucher và nhật ký được hoàn tác. Sau khi bỏ lỗi, gửi lại ghi nhận đúng một khoản trả và một voucher. Khi ép lỗi ghi nhật ký hủy, đơn giữ trạng thái đã xác nhận, chỗ giữ và số hoàn giữ nguyên. Gửi lại sau khi bỏ lỗi hủy đúng đơn, trả một chỗ, tạo một yêu cầu hoàn 1.000.000 đồng và ghi đúng người xử lý, thời điểm. Gửi lặp sau khi đã xử lý giữ nguyên dữ liệu. Kết hợp với phép thử lỗi tạo đơn, ba giao dịch cục bộ đáp ứng tiêu chí toàn vẹn và phục hồi được kiểm tra.

[Runner lỗi ghi đối chiếu và hủy đơn](verify_admin_rollback.py)

```powershell
$runner = 'LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_http_payout_and_vietqr.py'
python $runner --role-privacy
python $runner --admin-rollback
```

## TC-069 · Kết nối DB và danh mục

Lượt `P0-DB69` chạy trên bản tham chiếu `e13a206`, PHP 8.2.12 và MariaDB 10.4.32. Dùng `db_localtour_qa` ở loopback `3309` trong instance tạm. Hai kiểm tra DB của runner `--db` đạt, gồm kết nối và 40 bảng, cùng kết quả procedure điểm đến và nhóm tour theo seed. Kiểm tra riêng `TourListModel::search` trả 29 dòng với 29 ID duy nhất, bằng số tour đủ điều kiện công khai trong DB thử.

Runner PHP có 10 Pass, 0 Fail và thoát mã 0. Harness chạy lại 12 kiểm tra cũ về TC-11/28 và dọn instance sau khi xong. Catalog và sheet `Supplementary_DB_2026-12-03` ghi TC-069 Pass theo lượt mới. Kết quả Skip của suite `cd46c1f` là chứng cứ lịch sử.

```powershell
python LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/verify_tc069_database.py
```

[Runner TC-069](verify_tc069_database.py) · [Log thực thi](tc069-database.log)
