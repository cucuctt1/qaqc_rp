# Báo cáo QA/QC LocalTour — Bản nháp Chương 3–5

## Chương 3 — PHÂN TÍCH VÀ ĐÁNH GIÁ CHẤT LƯỢNG PHẦN MỀM

### 3.1. Rà soát yêu cầu, thiết kế và triển khai

Đợt rà soát bổ sung ngày 02/12/2026 đối chiếu SRS v1.2 với checklist UAT và hồ sơ thay đổi. SRS và catalog có mã để nối yêu cầu với ca kiểm thử. Điểm không phù hợp NC-01 nằm ở hồ sơ CR2: báo cáo sprint ghi CR2 đã đóng, trong khi SRS ghi repository chưa lưu minh chứng phê duyệt chính thức. Khi dùng CR2 làm baseline đánh giá, báo cáo cần giữ trạng thái phê duyệt và kết quả vận hành dưới hai trường riêng. [Biên bản rà soát yêu cầu](../02_Requirements_and_Design_Quality/Requirements_Review_Record.md)

Rà soát thiết kế qua sơ đồ, route và mã triển khai nhận diện cơ chế kiểm tra quyền sở hữu ở hai tầng và ràng buộc giới hạn bản sửa tour đang mở. Trình tự nạp 42 script cơ sở dữ liệu là một điều kiện cần kiểm soát khi thử cài đặt. Biên bản mã nguồn và cơ sở dữ liệu ghi người thực hiện là QA/QC Agent, có kết quả PHP lint, kiểm tra tĩnh và đối chiếu cấu trúc. Hoạt động này được ghi nhận là rà soát tài liệu và xác minh kỹ thuật bổ sung. Các biên bản hiện có chưa xác lập một phiên inspection hoặc walkthrough có danh sách tham dự và phê duyệt. [Rà soát thiết kế](../02_Requirements_and_Design_Quality/Design_Review_Record.md) · [Rà soát mã và CSDL](../01_SQA_Planning/Review_Records/SUPPLEMENT_Code_and_DB_Review_2026-12-02.md)

### 3.2. Đánh giá theo đặc tính

| Đặc tính và căn cứ | Kết quả quan sát | Giới hạn đánh giá |
| --- | --- | --- |
| Tính phù hợp chức năng, FR-01–FR-36 | Đối soát baseline đạt **49/49 Pass** (gồm `TC-09`, `TC-10`, `TC-12` trên VNPAY Sandbox & VietQR và `TC-40` theo phiên UAT của PCG 19/11), **0 Một phần**, **0 Chưa xác lập**. | Còn 36 ca PCG chờ chạy lại (`BLK-06` IPN VNPAY đã đóng 03/12). |
| Hiệu năng, NFR-03 (`QO-04`) | Đo đủ 5 mẫu tắt cache/trang trên Edge `158.0.4370.45` (20/20 mẫu `< 3,000 ms`, max `1,757.1 ms`). JMeter tải hỗn hợp 20 VU (500 mẫu): `0%` lỗi, avg `280.15 ms`, p95 `486 ms`. | Phép đo thực hiện trên môi trường cục bộ cô lập; tải sản xuất phụ thuộc hạ tầng Alwaysdata. |
| Bảo mật và riêng tư, NFR-04/05 | 78/78 route POST có CSRF; callback VNPAY đạt 55/55 cục bộ + sandbox; đã triage 8/8 finding SonarQube (`php:S2092` xác nhận `secure => self::isHttps()`). | Chưa pentest động toàn diện (`BLK-06` VNPAY IPN đã đóng 03/12). |
| Toàn vẹn, phục hồi và nhật ký, NFR-06/09 | `TC-069` DB Pass (`40` bảng, `29` tour công khai); tranh chỗ cuối (`TC-08`) và hết hạn (`TC-13`) giữ bất biến sức chứa; `TC-45`/`TC-48` xác minh lỗi ghi và nhật ký. | Chưa kiểm thử ngắt kết nối đột ngột ở mọi giao dịch trên production. |
| Khả năng bảo trì, NFR-08 | Kiểm chứng sửa nội dung qua quản trị (`TC-47`); SonarQube Recovery đạt `QG = OK` (`0` PHP Bugs/Code Smells, trùng lặp `0.7%`, đã triage 8/8 finding). | Điểm phân tích tĩnh và khả năng sửa nội dung qua dữ liệu là hai phép đánh giá riêng. |
| Tương thích, khả dụng và cài đặt | Chrome và Edge hoàn thành smoke đa viewport; cài đặt sạch S6-05 Máy #1 đạt `14 OK, 0 lỗi` (đáp ứng `QO-06`); Máy #3 chạy đủ B01–B19 ngày 03/12 (`18 OK, 2 cảnh báo, 0 lỗi`); `TC-40` đạt theo phiên UAT của PCG 19/11. | Còn Máy #2 của `S6-05`; `TC-40` chưa có phiên quan sát riêng có người điều phối. |

Nguồn: [SRS v1.2](<../../LocalTour_Project/docs/docs/SRS v1.2>) · [Kết quả thanh toán 03/12](../05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md) · [Gói đóng kỹ thuật v1.4](V14_Closure_Triage_and_NFR_2026-12-03.md) · [Bảng theo ca và nguồn](Evidence_Reconciliation_2026-12-03.md#trạng-thái-theo-ca-baseline).

RTM tính độ bao phủ thiết kế theo mã duy nhất, với **36/36 FR và 10/10 NFR** có ca liên kết. Register và catalog ngày 03/12 (Handoff v1.5) ghi **49 Pass, 0 Một phần, 0 Blocked và 0 Chưa xác lập** trên 49 ca baseline (`TC-40` cập nhật ngày 03/12, Handoff v1.9). Các trạng thái tổng hợp lấy từ nhiều lượt tham chiếu và kiểm chứng bổ sung; việc tính tỷ lệ đạt trên một build cụ thể luôn truy vết theo đúng bản chạy. [Đối soát coverage và trạng thái ca](Evidence_Reconciliation_2026-12-03.md)

### 3.3. Hiệu năng và phân tích tĩnh

Ngoài lượt JMeter Round 2 trên bản Recovery (10 VU, 150 mẫu API đọc, `0%` lỗi, avg `19,97 ms`, p95 `48 ms`), đợt đóng kỹ thuật ngày 03/12 bổ sung: (1) **JMeter tải đại diện hỗn hợp** 20 VU × 5 vòng × 5 tuyến (HTML + API JSON) = **500 mẫu**, `0%` lỗi, thông lượng `42,09 req/s`, avg `280,15 ms`, p95 `486 ms`, p99 `700 ms`, max `808 ms`; và (2) **`TC-42` / `QO-04` đo 5 mẫu tắt cache/trang** trên 4 trang chính (20/20 mẫu `< 3,000 ms`, max `1,757,1 ms`). [Gói đóng kỹ thuật v1.4](V14_Closure_Triage_and_NFR_2026-12-03.md) · [JTL hỗn hợp 500 mẫu](../05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jtl)

SonarQube ghi nhận 9 finding mở trên Legacy và 8 trên Recovery (`QG = OK`, đã xử lý triệt để `php:S1764`). Đợt triage ngày 03/12 đã phân tích mã nguồn toàn bộ 8 finding còn lại: **4 False Positive** (3 trường xuất `id` động qua PHP `$attributes` và `php:S2092` đã bật `secure => self::isHttps()`), **3 Intentional A11y/UX** (`sr-only` password manager và vùng cuộn `tabindex="0"`), và **1 Minor Defer** (`compare.php:127`). Với ngoại lệ hash `DEV-EV-R1-008` (`before_jmeter_console.log`), kiểm tra pháp y xác nhận tệp chỉ là 6 dòng lỗi CLI do sai tham số (`Unknown arg: .0.0.1`), không chứa số liệu tải và đã lập ngoại lệ `EXC-HASH-001`. [Báo cáo Gate 4](../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md) · [Triage & Ngoại lệ Hash](V14_Closure_Triage_and_NFR_2026-12-03.md)

### 3.4. Ví dụ phân tích luồng điều khiển

Biểu thức quyết định `enough` trong ScheduleController kiểm tra lần lượt lịch có thể đặt, số khách không vượt giới hạn nhóm và số khách không vượt chỗ còn lại. Khi xét riêng biểu thức với đánh giá ngắn mạch, ba phép kiểm tra nhị phân cho bốn đường đi: lịch đóng, vượt giới hạn nhóm, vượt chỗ còn lại và đạt cả ba điều kiện. Độ phức tạp cyclomatic của đoạn quyết định này là 4 theo cách đếm đó. Ca giá trị biên cần giữ hai điều kiện đầu đúng và thử số khách bằng lượng còn lại. Cách xác định phạm vi như vậy giúp kết nối trực tiếp bước kiểm thử với điều kiện cần quan sát. [ScheduleController](../../LocalTour_Project/src/app/controllers/ScheduleController.php#L69) · [Bài giảng SQA và công cụ](../../Chuong_4_SQA_Congcu.pdf)

## Chương 4 — KIỂM SOÁT CHẤT LƯỢNG VÀ QUẢN LÝ LỖI

### 4.1. Thiết kế ca và tiêu chí kỳ vọng

| Kỹ thuật | Ca minh họa | Dữ liệu, điều kiện và kết quả kỳ vọng |
| --- | --- | --- |
| Giá trị biên | TC-08, sức chứa | Với lịch có thể đặt, còn 2 chỗ và giới hạn nhóm ít nhất 3, thử 1, 2 và 3 khách. Hai giá trị đầu nằm trong sức chứa và giá trị thứ ba bị từ chối. |
| Phân lớp tương đương | TC-05, phụ thu | Với phụ thu áp theo khách, tổng phụ thu bằng đơn giá nhân số khách. Với phụ thu áp theo đơn, tổng phụ thu bằng mức áp cho một đơn. Giá niêm yết và quy tắc SRS là căn cứ kỳ vọng. |
| Chuyển trạng thái | TC-13, hết hạn | Sau hạn giữ chỗ, đơn đủ điều kiện chuyển trạng thái và trả sức chứa. Chạy tác vụ lần hai và xác nhận lượng chỗ không tăng thêm. |
| Bảng quyết định quyền | TC-27, phạm vi đơn vị | Chuẩn bị hai đơn vị đã được duyệt, mỗi bên có tour và đơn riêng. Chủ thể hợp lệ thấy đơn thuộc phạm vi của mình. Các truy cập ngoài phạm vi phải bị từ chối và kết quả không tiết lộ thông tin đơn bên kia. |

Các giá trị trong bảng minh họa cách thiết kế ca. Kết quả thực thi và mức hoàn tất của từng ca được ghi tại phụ lục. [Catalog và bảng theo ca](Evidence_Reconciliation_2026-12-03.md#trạng-thái-theo-ca-baseline) · [SRS v1.2](<../../LocalTour_Project/docs/docs/SRS v1.2>)

### 4.2. Kết quả theo vòng và công cụ

| Lượt và bản | Phạm vi và kết quả |
| --- | --- |
| Round 1, Legacy `b6e648c` | Báo cáo so sánh ghi 20/29 assertion Postman đạt, 37 đạt và 12 không đạt theo đơn vị kết quả của runner HTTP/DB, 0/5 kịch bản Selenium mục tiêu đạt. Đây là đầu vào cho lượt sửa. |
| Round 2, Recovery `5fb5ba6` | Có 29/29 assertion Postman, 50/51 kết quả HTTP/DB và 5/5 kịch bản Selenium Chrome đạt. HTTP/DB còn TC-38 lỗi tại bước ảnh đại diện. |
| Final Verification, Recovery `5fb5ba6` | 182/182 tệp PHP qua lint, 8 phép kiểm PHP đạt và 1 bỏ qua tích hợp DB trong suite đó. Postman ghi 29 assertion đạt trên 15 request. |
| Gate 4, Recovery theo báo cáo kèm | Lượt retest TC-38 với PNG hợp lệ ghi 6/6 kiểm tra đạt. Edge headless smoke ghi 6/6 tuyến đạt. Kết quả HTTP/DB dùng số gốc Round 2 kèm kết quả retest TC-38. |

Nguồn: [Kết quả Round 2](../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/TEST_EXECUTION_REPORT.md) · [Final Verification](../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/QA_FEEDBACK.md) · [Gate 4](../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md).

### 4.3. Phân loại, xử lý và quyết định dừng

Trong 12 hồ sơ lỗi huấn luyện, 5 lỗi High/P1, 5 Medium/P2 và 2 Low/P3. Severity thể hiện tác động của khiếm khuyết. Priority quyết định thứ tự xử lý theo tác động, khả năng chặn luồng và nhu cầu của đợt sửa. Ví dụ TRN-DEF-002 ảnh hưởng quyết định đặt chỗ tại giới hạn nên được xử lý ở P1. Hồ sơ từng lỗi nối hiện tượng quan sát, commit sửa và kết quả retest. Số 40 được dùng cho các thay đổi có chủ đích ở mức seed trong thiết kế bài tập, còn số 12 là các hồ sơ lỗi đã nhóm theo hành vi và phạm vi sửa. Một tỷ lệ phát hiện ở cấp seed cần ma trận ánh xạ đầy đủ. [Handoff kiểm toán](../../HANDOFF_LocalTour_SQA_QC_v1.3.md) · [Danh sách đóng lỗi](../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/QA_FEEDBACK.md)

Nhóm dừng chu kỳ huấn luyện sau một lượt sửa trong giới hạn ba lượt dự kiến. Báo cáo ghi 12 hồ sơ lỗi được xác minh theo phạm vi của từng lỗi và không ghi nhận hồi quy mới trong bộ chạy. Gate 4 bổ sung xác minh cho fixture ảnh, Edge và lượt quét tĩnh. Phần nghiệm thu sản phẩm giữ kết quả UAT PCG ngày 19/11 với 28 Đạt, 32 Một phần, 2 Fail và 2 Blocked. Xác nhận lại sau sửa và biên bản bàn giao vẫn đang chờ. [Final Verification](../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/QA_FEEDBACK.md) · [Kiểm toán nghiệm thu](Final_Documentation_Audit.md)

## Chương 5 — GIẢI PHÁP CẢI TIẾN VÀ KẾ HOẠCH TRIỂN KHAI

### 5.1. Kế hoạch cải tiến đề xuất

Mốc và công sức dưới đây là ước lượng lập kế hoạch. T0 là thời điểm nhóm thống nhất phạm vi đợt cải tiến. Vai trò trong bảng là phân công đề xuất, cần được nhóm xác nhận theo nguồn lực thực tế.

| Việc ưu tiên | Vai trò và công sức dự kiến | Mốc và điều kiện | Chỉ số và bằng chứng đóng |
| --- | --- | --- | --- |
| Duy trì RTM, register và đối chiếu evidence | QA phụ trách hồ sơ, 4–6 giờ công | T0 + 2 ngày làm việc. Cần bản sao lưu log JMeter trước nhập Git để xác minh hash còn lệch. | Coverage khớp baseline. Các ca cập nhật có nguồn và bản chạy khi nguồn ghi nhận. Hash sai khác có hồ sơ đối chiếu. |
| Chuẩn hóa fixture và kiểm tra môi trường trước test | Developer và QA, 4–8 giờ công | T0 + 1 tuần. Cần môi trường thử cô lập và dữ liệu mẫu. | Fixture ảnh được bộ giải mã kiểm tra trước chạy. Log lưu phiên bản runner, ứng dụng, DB và trình duyệt. |
| Triage SonarQube và cấu hình gate | Developer phụ trách chất lượng mã, 4–6 giờ công cho triage ban đầu | T0 + 1 tuần. Cần quyền chỉnh dự án SonarQube. | 8/8 finding có quyết định và người phụ trách. Lưu cấu hình điều kiện gate và kết quả scan đi kèm build. |
| Kiểm chứng cài đặt, sao lưu và phục hồi | Phụ trách môi trường và QA, 6–10 giờ công | T0 + 2 tuần khi có ba máy và bản cài đã chốt. | Ba biên bản cài đặt có môi trường và kết quả. Có một lần phục hồi trên môi trường thử và đối chiếu dữ liệu mẫu. |
| Xác minh tích hợp ngoài và chạy lại UAT | QA, nhóm triển khai và PCG, 8–16 giờ công nội bộ sơ bộ | Sau khi có tài khoản thử, bản staging ổn định và lịch PCG. | Kết quả theo ca tích hợp. Checklist UAT của build bàn giao có kết quả, ghi nhận ngoại lệ và quyết định của đại diện có thẩm quyền. |

Căn cứ lập kế hoạch: [Đối soát bằng chứng](Evidence_Reconciliation_2026-12-03.md) · [Kiểm toán tài liệu](Final_Documentation_Audit.md).

### 5.2. Chi phí chất lượng

Chi phí phòng ngừa gồm chuẩn hóa fixture, rà soát tiêu chí, quản lý baseline và hướng dẫn cài đặt. Chi phí thẩm định gồm công sức chạy và đọc kết quả kiểm thử, rà bằng chứng, quét tĩnh và tổ chức UAT. Chi phí sai hỏng nội bộ gồm phân tích nguyên nhân, sửa lỗi và chạy lại do lỗi code hoặc lỗi dữ liệu thử. Chi phí sai hỏng bên ngoài sẽ phát sinh nếu vấn đề lọt đến người dùng, gồm thời gian hỗ trợ, xử lý đơn và khôi phục dịch vụ.

Trường hợp TC-38 cho thấy cơ hội giảm công sức chạy lại bằng bước kiểm tra fixture trước suite. Nhóm có thể ghi giờ theo loại hoạt động và người phụ trách, sau đó tính chi phí bằng giờ công nhân đơn giá nội bộ cộng chi phí môi trường phát sinh. Các khoảng giờ ở bảng là ước lượng cho công việc cải tiến. Hồ sơ hiện chưa có bảng chấm công, đơn giá và số liệu chi phí sai hỏng bên ngoài để tính tổng thực tế. [Bài giảng lập kế hoạch](../../Chuong2_LenKeHoach.pdf) · [Phân tích nguyên nhân TC-38](../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md)

### 5.3. Duy trì hoạt động QA/QC

Nhóm có thể áp dụng cấu trúc quản lý kiểm thử và hồ sơ theo ISO/IEC/IEEE 29119 đã được chọn làm tham chiếu trong SQA Plan, giữ các trường thiết yếu như mã ca, build, điều kiện, kết quả, bằng chứng và người theo dõi. Dùng SRS để chuyển đặc tính chất lượng thành tiêu chí đo cụ thể. Trước mỗi bản bàn giao, chốt commit và schema, chạy bộ hồi quy theo vùng thay đổi, lưu kết quả và kiểm tra biên bản cài đặt. Định kỳ rà phiên bản công cụ và phụ thuộc, thử khôi phục dữ liệu trong môi trường tách biệt và cập nhật hướng dẫn khi phát hiện khác biệt. [SQA Plan](../01_SQA_Planning/SQA_Plan.md)

## KẾT LUẬN

Hồ sơ LocalTour có baseline, kết quả kiểm thử và bằng chứng sửa lỗi để đánh giá trong phạm vi học phần. Bản Recovery hoàn tất chu kỳ huấn luyện sau một lượt sửa và xác minh 12 hồ sơ lỗi theo phạm vi đã ghi. Checklist có 23/32 mục đáp ứng trong phạm vi đã ghi và 9 mục còn mở hoặc chưa đạt. Sản phẩm **chưa đủ điều kiện nghiệm thu**. Các điều kiện tiếp theo gồm kiểm chứng tích hợp ngoài, thử cài đặt và UAT có xác nhận của PCG. [Đối soát bằng chứng](Evidence_Reconciliation_2026-12-03.md)

## Nguồn và chỉ mục phụ lục

- Nguồn môn học: [Tổng quan SQA/QC](<../../1.2. Tongquan-SQA_QC (1).pdf>) · [Lập kế hoạch](../../Chuong2_LenKeHoach.pdf) · [Thành phần chất lượng phần mềm](../../03-CacThanhphan-Chatluong-Phanmem.pdf) · [SQA và công cụ](../../Chuong_4_SQA_Congcu.pdf).
- Nguồn dự án: [SRS v1.2](<../../LocalTour_Project/docs/docs/SRS v1.2>) · [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Master Test Plan](../03_QC_Test_Management/Master_Test_Plan.md).
- Phụ lục A: [Đối soát build, RTM, checklist và 49 ca baseline](Evidence_Reconciliation_2026-12-03.md).
- Phụ lục B: [Kết quả UAT lịch sử](../03_QC_Test_Management/UAT_Reconciliation.xlsx) và [kết luận kiểm toán](Final_Documentation_Audit.md).
- Phụ lục C: [Báo cáo kiểm định Recovery](../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/QA_FEEDBACK.md) và [kết quả bổ sung Gate 4](../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md).
