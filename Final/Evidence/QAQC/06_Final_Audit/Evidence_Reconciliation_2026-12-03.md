# Đối soát bằng chứng LocalTour ngày 03/12/2026

> Bộ hồ sơ dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

Đối soát 49 ca nền trên các bản ghi đến 03/12. Giữ kết quả theo lượt chạy. Để tra bằng chứng ngày 17/12, xem hai cột RC-2 trong Baseline_Reconciliation của Test_Execution_Register.xlsx.

## Phạm vi và nhận diện bản chạy

| Phạm vi | Bản hoặc mốc hồ sơ | Cách sử dụng |
| --- | --- | --- |
| Sản phẩm tham chiếu | `LocalTour_Project`, baseline upstream `c3859d5`; source nhập vào repo cha tại `f323b62` | Mô tả hệ thống và đối chiếu với SRS v1.2, CR1/CR2. |
| Kiểm chứng bổ sung | Suite PHP tại `cd46c1f` theo register; suite `test_1` dùng các commit ghi trên từng dòng QA | Dùng commit của từng lượt khi có. Log TAP tổng hợp không tự ghi SHA nên ghi nhận theo tên suite và tệp log. |
| Bản huấn luyện có lỗi | `localtour_project_legacy` / `b6e648c` | Round 1 và đối chiếu trước sửa. |
| Bản đã sửa | `localtour_project_recovery` / `5fb5ba6` theo báo cáo Gate 4 | Round 2, Final Verification và retest Gate 4. JSON runtime Gate 4 ghi đích/môi trường, SHA lấy từ báo cáo đi kèm. |
| Hồ sơ báo cáo | Repo cha `e13a206` tại thời điểm rà soát | Mốc lưu tài liệu và bằng chứng. |

Nguồn phiên bản và giới hạn tích hợp: [Handoff v1.3](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/HANDOFF_LocalTour_SQA_QC_v1.3.md) · [Execution Register](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx) · [Gate 4](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md).

## Sáu mục đối soát ưu tiên

| Mục | Kết quả dùng trong báo cáo | Nguồn |
| --- | --- | --- |
| AUD-01 – Coverage | Đếm theo **mã yêu cầu duy nhất** trong RTM, dòng 4–68. Một mã có truy vết thiết kế khi ít nhất một dòng chứa ID ca ở cột I. Kết quả **36/36 FR, 10/10 NFR, tổng 46/46**. Công thức cũ dùng dòng 4–49 cho cả hai nhóm, tạo mẫu số FR theo dòng trùng và bỏ sót NFR. Coverage thực thi và tỷ lệ đạt yêu cầu cần được tính từ kết quả trên từng build sau khi đối chiếu các bước. | [RTM Master](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/RTM_Master.xlsx), `RTM_Master!A4:I68` và `Coverage_Summary!B4:D6`. |
| AUD-02 – Mã NFR | SRS v1.2 quy định **NFR-08 là khả năng bảo trì**, **NFR-09 là khả năng phục hồi và nhật ký**. Sửa tham chiếu maintainability trong phần diễn giải training thành NFR-08. Với yêu cầu SRS, minh chứng cần thể hiện khả năng đổi nội dung tour qua quản trị/dữ liệu. Phân tích tĩnh hỗ trợ đánh giá kỹ thuật về bảo trì. | [SRS v1.2](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_Project/docs/docs/SRS%20v1.2) mục 5; RTM dòng 66–67. |
| AUD-03 – Trạng thái ca | Bảng bên dưới ghi đủ TC-01–TC-49. Trạng thái được chốt theo mức minh chứng của từng ca. | [Test Case Catalog](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx) và các log được dẫn bên dưới. |
| AUD-04 – Checklist | 20 đạt, 4 đạt có giới hạn, 2 một phần hoặc thiếu xác nhận (CHK-15, CHK-21), 6 chưa đạt. Tổng 24/32, còn 8. | [Checklist](Report_Readiness_Checklist.xlsx), Bảng 4.12 tr. 56 |
| AUD-08 – SonarQube | Bản Recovery có gate `OK` theo cấu hình lúc chạy, mảng `conditions` rỗng. Có **8 finding OPEN (5 bug, 2 code smell, 1 vulnerability)**. Mỗi finding cần được triage, gán trách nhiệm và lưu quyết định xử lý trước khi dùng gate làm tiêu chí phát hành. Kết quả xác minh 12 lỗi huấn luyện được báo cáo theo phạm vi retest của từng lỗi. | [Gate JSON](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_quality_gate.json) · [Issues JSON](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_issues.json). |
| AUD-10 – Hash | **46/46 mục QA** và **24/25 mục developer** khớp khi chấp nhận đối chiếu byte trong checkout hoặc Git blob. QA có 35 khớp checkout, 11 khớp blob; developer có 20 khớp checkout và 4 khớp blob. Riêng `DEV-EV-R1-008` có 569 byte trong checkout như index nhưng hash khác; Git blob và bản chuẩn hóa LF cũng khác hash đã ghi. Lịch sử repo cha chỉ có bản nhập tại `e13a206`. Trạng thái **chưa xác minh nguồn gốc**, cần bản lưu trước khi nhập Git để đối chiếu tiếp. | [Developer index](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/07_Training_Repair_Cycle/ROUND_01/DEV_Fix_Notes/EVIDENCE_INDEX.csv) · [Log trước sửa](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_01/dev_run_01/jmeter/before_jmeter_console.log). |

## Trạng thái theo ca baseline

Bảng này đã được đồng bộ vào `Baseline_Reconciliation` của [Execution Register](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx) và cột M của [Test Case Catalog](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx). Các dòng chạy lịch sử vẫn nằm trong các sheet gốc. Coverage Summary đã dùng công thức theo mã duy nhất, checklist có bảng đếm bốn trạng thái ở hàng 37–40. Hai RTM của Round 2 và Final Verification đã được rà lại đủ 12 dòng theo SRS. [Các đầu việc còn mở và kết quả rà mapping](P0_Followup_2026-12-03.md)

Trên phạm vi tham chiếu, bảng ghi **49 Pass, 0 Một phần, 0 Blocked và 0 Chưa xác lập**. TC-09, TC-10 và TC-12 chuyển từ Một phần sang Pass sau lượt thanh toán ngày 03/12 trên site và bản QA cục bộ. Sổ ghi TC-40 Pass ngày 03/12 dựa trên phiên PCG ngày 19/11. Chỉ xác minh được một phần vì thiếu ghi nhận bước đọc hạn hủy ([phiếu TC-40](TC40_Observation_Sheet.md)). Tổng hợp sử dụng bằng chứng từ nhiều lượt chạy, gồm ma trận Chrome và Edge, kiểm tra phân quyền và dữ liệu cá nhân, cùng các phép thử lỗi ghi bằng dữ liệu tổng hợp.

Cột tham chiếu ưu tiên kết quả có mã QA và trạng thái rõ trong register. **Một phần** nghĩa là có bước hoặc kịch bản đã quan sát, cần tiếp tục đối chiếu toàn bộ điều kiện của catalog. **Blocked** có điều kiện môi trường đã được ghi. **Chưa xác lập** nghĩa là tập nguồn đợt này chưa có kết quả trực tiếp đủ để gán trạng thái. Dấu — ở cột Recovery nghĩa là chưa gán kết quả Recovery từ các nguồn đã chọn. Các dòng ghi mã batch chỉ xác nhận phạm vi batch hoặc bước con có liên quan.

| Ca | Trạng thái tham chiếu | Nguồn tham chiếu | Phạm vi xác minh | Bằng chứng Recovery |
| --- | --- | --- | --- | --- |
| TC-01 | Pass | P0-CATALOG01 | 27 tour công khai khớp DB. Tour chờ duyệt/từ chối không hiển thị. | — |
| TC-02 | Pass | P0-CATALOG02 | Chi tiết đúng tour và thứ tự lịch trình. Chỉ hiện đánh giá duyệt, thiếu dữ liệu có nhãn. | — |
| TC-03 | Pass | P0-BROWSER03 | Tìm đúng/rỗng, lọc điểm đến, hai chiều giá và xóa lọc trên Chrome. | — |
| TC-04 | Pass | B1 + P0-CMP | So đúng 2–3 tour, đúng dữ liệu theo cột. Tách giá theo người và phụ thu theo nhóm (VND). | S2 |
| TC-05 | Pass | P0-BOOK05 | Chrome tính đúng tổng. API từ chối giá cũ; DB lưu vé và phụ thu đúng. | K1 + S1 |
| TC-06 | Pass | P0-BOOK06 | Đơn có/không gói giữ chỗ 30 phút. Gửi lại dùng đúng đơn cũ. | K1 |
| TC-07 | Pass | P0-TOUR07 | Tạo và sửa qua Admin, kiểm tra dữ liệu đầu vào, mở lại đúng nội dung. | H5 |
| TC-08 | Pass | QA-16 | Đặt bằng/vượt sức chứa và tranh chỗ cuối | R1 |
| TC-09 | Pass | PAY-L1/L4/L5/L6/L9 + PAY-LOCAL | Chưa trả bị chặn. VNPAY sandbox và VietQR đã đối chiếu xác nhận đơn, một voucher. VNPAY gửi IPN tới site, HTTP 200 (PAY-L9, BLK-06 đã đóng). | K1 |
| TC-10 | Pass | PAY-L1/L2/L3 + PAY-LOCAL | Checkout sandbox thành công và hủy tại cổng trên site. Sai chữ ký, số tiền và quyền sở hữu trên bản QA cục bộ. | — |
| TC-11 | Pass | P0-DB + P0-HTTP | Đúng hạn VietQR. Báo chuyển khoản vào chờ đối chiếu. Dữ liệu giả lập. | — |
| TC-12 | Pass | PAY-L2/L5/L6/L7 + PAY-LOCAL | VietQR thiếu/đủ tiền, VNPAY chưa rõ kết quả, callback lặp, lịch sử xử lý. | K1 |
| TC-13 | Pass | QA-23 | Hết hạn và trả chỗ một lần | R4 |
| TC-14 | Pass | P0-CHANGE14 | Đổi lịch chuyển 2 chỗ. Hủy đơn đã trả 1 triệu đồng tạo yêu cầu hoàn 400.000 đồng theo chính sách. | K1 |
| TC-15 | Pass | QA-26 | Hiển thị và tổng hợp đánh giá đã duyệt | R5 |
| TC-16 | Pass | QA-27 | Đăng ký, biên mật khẩu và phiên đăng nhập/đăng xuất | R6 |
| TC-17 | Pass | P0-STATS | Đếm khách đang hoạt động và bị khóa, loại tài khoản vai trò khác. | H4 |
| TC-18 | Pass | P0-STATS | Tổng tour và từng trạng thái khớp dữ liệu kiểm soát. | H4 |
| TC-19 | Pass | P0-STATS | Sáu trạng thái đơn và số lượng theo ngày tạo, xem theo ngày/tháng/năm. | H4 + S3 |
| TC-20 | Pass | P0-STATS | Doanh thu theo ngày thanh toán, trừ khoản hoàn tất và loại thanh toán lỗi. | H4 |
| TC-21 | Pass | P0-TOUR21 | Duyệt và từ chối tour hoặc bản sửa theo quyền, chỉ công khai nội dung đã duyệt. | H5 + R2 |
| TC-22 | Pass | P0-ADMIN22 | Tìm mã/tên, lọc trạng thái, chi tiết khớp fixture. Không hiện CCCD. | — |
| TC-23 | Pass | QA-24 | Chuyển trạng thái đơn theo luồng mới/legacy | R4 |
| TC-24 | Pass | QA-25 | Hủy đơn, trả chỗ và ghi log | R4 |
| TC-25 | Pass | QA-20 | Trạng thái tài khoản đơn vị và tách khu vực đăng nhập | R2–R3 |
| TC-26 | Pass | QA-21 | Tạo, duyệt bản sửa và ngừng hiển thị tour | R2–R3 |
| TC-27 | Pass | QA-22 | Danh sách và chi tiết đơn đúng phạm vi đơn vị | R3 |
| TC-28 | Pass | P0-DB + P0-HTTP | Số tiền, chống lập trùng, xác minh và ghi chi trả với dữ liệu giả lập. | — |
| TC-29 | Pass | QA-28 | Giá trị biên, áp dụng cấu hình và audit | R7 |
| TC-30 | Pass | P0-FILTER30 | Biên ngày/giá, lọc kết hợp, URL, tải lại, quay lại và xóa lọc đạt. | H3 + S4 |
| TC-31 | Pass | P0-SOCIAL | Thích/bỏ thích đúng quyền, thao tác lặp không tăng đếm. | H1 + H5 + S5 |
| TC-32 | Pass | P0-SOCIAL | Danh sách riêng theo chủ sở hữu, xóa được tour đã ẩn. | H1 + H5 |
| TC-33 | Pass | P0-BROWSER33 | Thẻ và chi tiết gửi đúng URL tới Web Share/clipboard mô phỏng. | — |
| TC-34 | Pass | P0-SOCIAL | Bình luận 1–1000 ký tự, tối đa 5 trong 10 phút, đúng quyền chủ sở hữu. | H1 |
| TC-35 | Pass | P0-SOCIAL | Admin ẩn/hiện bình luận có lý do và nhật ký. | H1 |
| TC-36 | Pass | P0-SOCIAL | Tạo đánh giá đúng điều kiện đơn, điểm, nội dung và chủ đơn. | H2 |
| TC-37 | Pass | P0-SOCIAL | Duyệt/từ chối đánh giá và cập nhật số đếm công khai. | H2 |
| TC-38 | Pass | P0-ACCOUNT38 | Hồ sơ lưu toàn bộ hoặc giữ nguyên, CCCD chỉ chủ tài khoản thấy. Tải/xóa ảnh và đổi mật khẩu đạt. | R13 Fail → G Pass trong phạm vi retest |
| TC-39 | Pass | P0-BROWSER39 | Hai trang công khai dùng cấu hình thử; Menu desktop/mobile đạt. | H3 |
| TC-40 | Pass | PCG-UAT-19/11 | Phiên UAT độc lập của PCG 19/11: luồng xem, tìm, đặt hợp lý (báo cáo PCG mục 3); DEF-17/18/19 sửa và kiểm tra lại 21/11. Chưa xác minh bước đọc hạn hủy ([phiếu](TC40_Observation_Sheet.md)) | — |
| TC-41 | Pass | P0-BROWSER-PAINT | 68/68 đạt tại mốc vẽ nội dung và sau ổn định. Các lần tràn xuất hiện trước First Contentful Paint. | — |
| TC-42 | Pass | P0-TIME42 | Sáu mẫu Chrome có nội dung chính hiển thị trong 89–925 ms với 29 tour. | — |
| TC-43 | Pass | P0-ROLE43 | Quyền theo vai trò và sở hữu đúng. CSRF sai, thiếu hoặc khác phiên bị từ chối. Mật khẩu dùng bcrypt. | — |
| TC-44 | Pass | P0-PRIVACY44 + P0-ACCOUNT38 | CCCD chỉ chủ hồ sơ thấy. Bình luận và đánh giá không lộ liên hệ. Ảnh được kiểm tra. | — |
| TC-45 | Pass | P0-BOOKROLLBACK + P0-ADMINROLLBACK | Rollback đặt tour, đối chiếu và hủy đơn giữ nhất quán số chỗ, số tiền, voucher và yêu cầu hoàn. | R1 + R4 |
| TC-46 | Pass | P0-TOURMETA | Tour thiếu nguồn không sinh ngày giả. Metadata thử được lưu qua bản sửa. | H5 |
| TC-47 | Pass | P0-TOURMETA | Admin sửa tiêu đề, lịch trình và điều khoản hủy đúng tour. | H5 |
| TC-48 | Pass | P0-BOOKROLLBACK + P0-ADMINROLLBACK | Ba luồng báo lỗi trước commit. Thử lại ghi kết quả và nhật ký đúng một lần. | — |
| TC-49 | Pass | P0-BROWSER-MATRIX | Smoke đạt 12/12 trên Chrome/Edge ở desktop và 360 px theo ba khu vực. | G smoke 6 tuyến |

**Mã nguồn trong bảng**

- QA-07 đến QA-28 nằm ở sheet `QA_test_1_2026-12-02` của [Execution Register](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx). A là sheet `Supplementary_Auto_2026-12-02` trong cùng workbook.
- H1–H6 là các nhóm cấp cao 1–6 trong [HTTP tham chiếu](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/http-combined-final.tap). B1–B4 là các nhóm cấp cao 1–4 trong [Chrome/Edge tham chiếu](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/browser-accepted.tap).
- Đối chiếu [nhật ký thanh toán trên site](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md) cho các lượt PAY-L1 đến PAY-L9 trên bản `bc503d7`. PAY-L8 là dọn dữ liệu. PAY-L9 là IPN do VNPAY gửi sau Return URL. PAY-LOCAL ghi các trường hợp kiểm tại môi trường cục bộ, gồm IPN đến trước Return URL.
- K1 là batch đặt tour và thanh toán cục bộ. [Log tham chiếu](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/booking-supported.tap) · [Log Recovery, nhóm 14](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/logs/round2_http_db_qa.log).
- R1–R13 là số nhóm cấp cao trong [HTTP/DB Round 2 Recovery](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/logs/round2_http_db_qa.log). Các nhãn H dùng trong cột Recovery chỉ batch tương ứng trong cùng log: H1→8, H2→9, H3→10, H4→11, H5→12.
- S1–S5 theo thứ tự năm kịch bản trong [Selenium Round 2](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/07_Training_Repair_Cycle/ROUND_02/QA_Feedback/SELENIUM_TEST_REPORT.md). S3 kiểm tra hiển thị nhãn tháng trong nhóm thống kê admin. G là [Gate 4](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02_gate4_fix/gate4_tc38_and_edge_results.json).
- P0-DB và P0-HTTP là [hai lượt bổ sung TC-11 và TC-28](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) trên schema/seed tham chiếu, MariaDB 10.4.32, PHP 8.2.12 và dữ liệu tổng hợp.
- P0-BROWSER03, P0-BROWSER33 và P0-BROWSER39 là [lượt Chrome bổ sung](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) trên ứng dụng tham chiếu cục bộ.
- P0-CMP và P0-ADMIN22 là [lượt HTTP bổ sung TC-04 và TC-22](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) trên ứng dụng tham chiếu cục bộ.
- P0-CATALOG01, P0-CATALOG02, P0-BOOK05 và P0-BOOK06 là [lượt danh mục, chi tiết và đặt tour](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) trên ứng dụng tham chiếu cục bộ.

- P0-TOUR07, P0-TOUR21, P0-FILTER30 và P0-TOURMETA dùng lượt quản trị tour, phê duyệt và lọc nâng cao. P0-STATS dùng lượt thống kê quản trị. P0-SOCIAL dùng lượt tương tác và kiểm duyệt. P0-TIME42 dùng sáu mẫu thời gian hiển thị trên Chrome. P0-CHANGE14 dùng lượt đổi lịch và hủy đơn đã thanh toán. P0-ACCOUNT38 dùng lượt hồ sơ, ảnh đại diện và đổi mật khẩu. [Bằng chứng và lệnh chạy lại](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md)

- P0-BROWSER-MATRIX dùng ma trận Chrome/Edge theo hai viewport và ba khu vực. P0-BROWSER-PAINT đo ở First Contentful Paint và sau ổn định. P0-BOOKROLLBACK dùng phép thử lỗi ghi cuối giao dịch đặt tour và gửi lại cùng biểu mẫu. [Bằng chứng và lệnh chạy lại](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md)

- P0-ROLE43 và P0-PRIVACY44 dùng lượt phân quyền, CSRF và dữ liệu cá nhân. P0-ADMINROLLBACK dùng phép thử lỗi ghi xác nhận thanh toán và hủy đơn đã trả tiền. [Bằng chứng và lệnh chạy lại](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md)

## Số liệu dùng khi viết báo cáo

- **TC-069** đạt ở lượt `P0-DB69` trên `e13a206`. Runner hiện tại ghi 10 Pass, 0 Fail, gồm hai kiểm tra DB. Danh mục trả 29 tour công khai với 29 ID duy nhất. Suite bổ sung lịch sử `cd46c1f` ghi 19 Pass và 1 Skip. Hai lượt cùng cung cấp bằng chứng cho 20 ca bổ sung. [Log TC-069](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/tc069-database.log) Ngày 17/12, TC-069 kiểm tra kết nối, lược đồ và danh mục trên MariaDB tạm. Xem Evidence/RC2.txt.
- **Round 2 HTTP/DB** ghi 50/51 kết quả theo đơn vị đếm của runner. Gate 4 xác nhận TC-38 bằng một lượt chạy lại có chủ đích, dùng fixture ảnh hợp lệ. Gate 4 cũng ghi 6/6 tuyến Edge smoke. [HTTP/DB Round 2](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/logs/round2_http_db_qa.log) · [Gate 4](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02_gate4_fix/gate4_tc38_and_edge_results.json).
- **Final Verification** có 29 assertion đạt trên 15 request Postman và 8 kiểm thử PHP đạt, 1 bỏ qua tích hợp DB trong suite đó. Suite PHP 19 pass thuộc lượt bổ sung khác. Các lần chạy HTTP/DB trên MariaDB cô lập có phạm vi riêng. [Postman XML](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/final_verification/postman/final_regression_recovery.junit.xml) · [PHP log](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/final_verification/logs/php_automated_final.log).
- **JMeter Recovery** có 150 mẫu, 0 lỗi request, trung bình 19,97 ms và p95 48 ms theo nearest-rank (mẫu thứ 143 sau sắp tăng dần). Báo cáo cũ ghi 46 ms. Dùng 48 ms kèm phương pháp khi trích số đối soát. Đây là độ trễ workload API GET, còn phép đo hiển thị nội dung trên trình duyệt nằm ở B4. [JTL](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/jmeter/recovery_10vu.jtl) · [Browser TAP](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/browser-accepted.tap). Lượt RC-2 độc lập ngày 17/12 có 500 mẫu, p95 357 ms. Không gộp với 150 mẫu Recovery.

## Phân loại finding SonarQube còn mở

| Số lượng và vị trí | Hướng xử lý đề xuất | Điều kiện đóng |
| --- | --- | --- |
| 5 BUG về nhãn trường nhập, một tệp trong `account/partials/` (chức năng ngoài phạm vi chính thức) và `account/settings.php` | Frontend bổ sung liên kết nhãn cho năm trường. | Kiểm tra tên truy cập của từng trường và quét lại đúng commit. |
| 2 CODE_SMELL về focus và thuộc tính hỗ trợ tiếp cận, `tours/compare.php` | Frontend rà thứ tự focus và trạng thái ẩn của phần tử ở trang so sánh. | Kiểm thử bàn phím và quét lại đúng commit. |
| 1 VULNERABILITY cảnh báo cờ Secure của cookie phiên, `core/Auth.php` | Nhóm phụ trách xác thực rà chính sách cookie theo cấu hình HTTPS và xác nhận rủi ro còn lại. | Ghi quyết định xử lý và xác nhận thuộc tính cookie trong môi trường bàn giao. |

Tám phát hiện trên thuộc lượt quét cũ. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI. Tra Evidence/RC2/gate.json. Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.

## Đối chiếu bổ sung ngày 17/12/2026

### Phạm vi của 49 ca chuẩn

Danh mục Test_Case_Catalog dòng 4–52 và trang Baseline_Reconciliation của Test_Execution_Register dòng 2–50 cùng liệt kê TC-01 đến TC-49. Mã, trạng thái và nguồn ở cột A–C của sổ thực thi khớp cả 49 dòng trong bảng đối soát ngày 03/12. Nhiều ca có thể dùng cùng một lượt chạy. Kết quả Pass tổng hợp từ nhiều phiên bản. Chưa tìm thấy bản danh sách riêng được chốt trước khi chạy. Không dùng kết quả này để kết luận RC-2 đạt 49/49 hoặc PCG đã nghiệm thu.

### Cách đếm yêu cầu trong RTM_Master

65 dòng dữ liệu có 46 mã duy nhất, gồm 36 FR và 10 NFR. Mỗi mã chỉ được tính một lần khi đo bao phủ thiết kế. Các cặp dưới đây cùng mã và trùng liên kết tới ca kiểm thử, UAT và minh chứng RC-2 ở cột I, J và Q. Cả 19 cặp có mô tả khác nhau ở cột B. Trong đó 13 cặp còn khác nhãn phiên bản ở cột E. Giữ cả hai dòng để tra cứu. Khi cần xác định thời điểm thay đổi, đối chiếu SRS và CR_History vì nhãn ở cột E chưa đủ căn cứ.

| Mã | Dòng thứ nhất | Dòng thứ hai | Cột E ở dòng thứ nhất | Cột E ở dòng thứ hai |
|---|---:|---:|---|---|
| FR-01 | 4 | 40 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-03 | 6 | 41 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-05 | 8 | 42 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-07 | 10 | 43 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-09 | 12 | 44 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-11 | 14 | 45 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-13 | 16 | 46 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-15 | 18 | 47 | MVP Ban đầu (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-17 | 20 | 48 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-18 | 21 | 58 | CR1 (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-19 | 22 | 49 | CR1 (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-21 | 24 | 50 | CR1 (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-23 | 26 | 51 | CR1 (SRS v1.0) | MVP Ban đầu (SRS v1.0) |
| FR-25 | 28 | 52 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-27 | 30 | 53 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-29 | 32 | 54 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-31 | 34 | 55 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-33 | 36 | 56 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
| FR-35 | 38 | 57 | CR2 (SRS v1.2) | MVP Ban đầu (SRS v1.0) |
