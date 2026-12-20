# HANDOFF v2.2 — LocalTour SQA/QC — Các việc còn lại sau rà soát V7

**17/12/2026 — Nhánh `qaqc-revision-v2-2026-12-17` — Mốc kiểm tra `693b76d`**

Tiếp tục trên **V7**. Giữ một gói [LocalTour-V7.zip](../Change%20Log/Archive%20V7/LocalTour-V7.zip). Bản bàn giao này thay mốc V5 trong [v2.1](HANDOFF_LocalTour_SQA_QC_v2.1.md) và giữ nguyên hai quyết định phương án B. Sáu việc dưới đây còn mở. Bản bàn giao chỉ ghi nhận kết quả rà soát.

**Giữ nguyên quyền công khai trên Drive theo quy định của nhóm.** Phạm vi đồng bộ chỉ gồm nội dung và liên kết. Không thay quyền ở tệp hay thư mục cha.

| Ưu tiên | Việc còn mở | Điều kiện hoàn tất |
|---|---|---|
| Cao | 01. Đồng bộ 15 tệp Drive | So khớp từng tệp với V7 sau sửa, giữ ID và ghi lại kết quả kiểm tra. |
| Cao | 02. Phân biệt nguồn GitHub lịch sử với hồ sơ hiện hành | Mỗi liên kết dùng để chứng minh trạng thái hiện tại mở đúng nội dung đã chốt. |
| Vừa | 03. Sửa kết luận lỗi/KLOC | Bảng 2.8, trang 55 và giải trình trang 3 thống nhất về phạm vi đo. |
| Vừa | 04. Làm rõ phạm vi CR2 | Nêu rõ căn cứ cho hai đợt 13/11 và 15/11, tách kết quả duyệt khỏi trạng thái NC-01. |
| Vừa | 05. Xử lý 85 đường dẫn ở 7 tài liệu | Thử trên ZIP giải nén riêng. Từng đích mở được tại chỗ hoặc được ghi rõ là nguồn ngoài hay tài liệu chưa có. |
| Thấp | 06. Kiểm tra 179 ô công thức | Có kết quả tính đúng khi mở và khi đọc giá trị lưu sẵn. Giữ công thức gốc. |

## 1. Chỉnh nội dung trước khi đồng bộ

### 03. Chỉ số lỗi/KLOC — phản biện 3 và 6

[Báo cáo, Bảng 2.8 trang 26](../Change%20Log/Archive%20V7/V7/Report.pdf#page=26) ghi “Lỗi/KLOC RC-1”, ngưỡng ≤ 2,0 và kết luận “Đạt”. [Trang 55](../Change%20Log/Archive%20V7/V7/Report.pdf#page=55) và [giải trình trang 3](../Change%20Log/Archive%20V7/V7/Response.pdf#page=3) nêu 21 lỗi tích lũy qua nhiều phiên bản, loại 12 lỗi diễn tập. Mẫu số 22,331 KLOC chỉ thuộc RC-1. Phép chia đúng nhưng chưa đủ căn cứ để chấm riêng RC-1.

Đề xuất ghi **0,94 lỗi tích lũy/KLOC tham chiếu RC-1** và **Chưa đánh giá riêng RC-1**. Chỉ áp ngưỡng cho RC-1 khi có danh sách lỗi cùng phiên bản và cách đếm kiểm chứng được. Rà cả sổ chỉ số và các kết luận có sử dụng tỷ số này.

### 04. CR2 — phản biện 4

[Phiếu CR2, tab ChangeRequest_2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) đánh dấu **Đã phê duyệt**, quyết định **Duyệt**, người duyệt **Lê Minh Anh**. Ngày đề xuất và ngày cập nhật đều là **13/11/2026**. Sau khi nộp, nhóm thông báo để PCG đọc. Đây không phải một vòng xin PCG duyệt lại.

- Phiếu nêu FR-26–30 và một số yêu cầu được điều chỉnh. Sổ `CR_History` dòng 5–6 ghi thêm FR-31–36 ngày 15/11. Tìm tài liệu liên kết đợt bổ sung với quyết định đã có. Nếu chưa tìm được, ghi rõ phạm vi chưa đối chiếu. Tránh kết luận phần bổ sung đã được duyệt hoặc bị từ chối.
- [Sổ khoảng trống](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Open_Gaps_and_Limitations.xlsx), trang tính `Open_Gaps_Limitations`, D7 đã ghi duyệt nhưng E7–F7 còn yêu cầu đính kèm xác nhận. Chỉnh phần hành động hiện tại. Giữ phát hiện gốc ngày 02/12 và ghi riêng diễn biến sau đó.
- Đối chiếu [sổ NC](../Change%20Log/Archive%20V7/V7/Evidence/Registers/Nonconformance_Register.xlsx) dòng 4, checklist, bảng 3.4, 3.8, 5.5, các bảng CAPA, mục 4 giải trình và FB-004.3. NC-01 vẫn mở theo sổ. Chỉ cập nhật trạng thái đóng khi có căn cứ và ghi nhận đóng. Phân biệt CR2 với bản phần mềm RC-2.

### 06. Giá trị tính sẵn trong Excel

| Sổ | Trang tính và số ô chưa có giá trị lưu sẵn |
|---|---|
| [RTM_Master](../Change%20Log/Archive%20V7/V7/Evidence/Registers/RTM_Master.xlsx) | RTM_Master 130, Coverage_Summary 9 |
| [Quality_Metrics_Dashboard](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx) | Quality_Dashboard 22 |
| [UAT_Reconciliation](../Change%20Log/Archive%20V7/V7/Evidence/Registers/UAT_Reconciliation.xlsx) | UAT_Summary_Formulas 18 |

Cả ba sổ bật tính lại khi mở. Rủi ro là trình xem trước có thể hiển thị ô trống. Tính lại trên bản sao, lưu, mở lại cả ở chế độ xem công thức và chế độ chỉ đọc giá trị. Kiểm tra 36 FR, 10 NFR, 64 UAT và 28/61 Must đạt. Nếu tệp thay đổi, đưa vào đợt so khớp Drive cuối cùng ngoài danh sách 15 tệp đã phát hiện.

## 2. Đồng bộ nguồn và đường dẫn

### 01. Danh sách Drive cần đối chiếu

Tại lúc rà soát, MD5 trên Drive của 15 tệp dưới đây khớp bản Git `2c6262d` và khác ZIP hiện tại. Có 9 tệp Excel và 6 Markdown. Trong số này, 13 tệp có liên kết từ hai PDF và 2 tệp được tìm thêm. Mã băm khác cho biết hai tệp khác nhau về dữ liệu nhị phân. Đọc nội dung thay đổi trước khi hợp nhất.

Dùng đúng ID bên dưới. Sao lưu bản trực tuyến, kiểm tra mã băm ngay trước và sau khi ghi theo phương án đã được chấp thuận. Nếu có chỉnh sửa mới trên Drive, đối chiếu và giữ phần hợp lệ. Cập nhật tại chỗ, không tạo bản sao V7 hoặc trang tính V7 mới. Kiểm tra lại tuyên bố “đã đồng bộ với Drive” trong README của cả thư mục làm việc và gói nộp.

| Bản trong V7 | Tệp Drive |
|---|---|
| [01_Document_Evidence_Gap_Analysis.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/00_Project_Control/01_Document_Evidence_Gap_Analysis.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1XbCbyXzfcLWfF-K9I0U2xWwzS7FGi4-a) |
| [02_Cross_Document_Consistency_Register.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1SSNTRUDjQU9F9mrxTerzRfIDRiS8Ums3) |
| [04_Decision_and_Assumption_Log.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/00_Project_Control/04_Decision_and_Assumption_Log.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1a6ohMx3QeGG_V6DhZkRWWN6QMjmFndxv) |
| [Final_Documentation_Audit.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Final_Documentation_Audit.md) | [Mở trên Drive](https://drive.google.com/open?id=1qF3hZy2Sl14euhlifHoLdQ8Y0K5eIaO9) |
| [LocalTour_QA_QC_Completion_Master_Plan.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/LocalTour_QA_QC_Completion_Master_Plan.md) | [Mở trên Drive](https://drive.google.com/open?id=1EAZaBsu8fH5NK3aAWubyrl52uie7Mimv) |
| [Nonconformance_Register.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/Registers/Nonconformance_Register.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1YoKRp7uY198CisbzNPsS5sozMfurw4HL) |
| [Open_Gaps_and_Limitations.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Open_Gaps_and_Limitations.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=18XwytEKNm3lwq5e8nWJhp92mIuVY-iP6) |
| [Report_Readiness_Checklist.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Report_Readiness_Checklist.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1hm5cTQ_QvcaHEE1rXfGziwngQmaZFwYg) |
| [Requirements_Baseline_and_Change_History.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/02_Requirements_and_Design_Quality/Requirements_Baseline_and_Change_History.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=1s5qFgbmvxrSpGUT4uc2w6oF06T5wSyjG) |
| [Requirements_Review_Record.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/02_Requirements_and_Design_Quality/Requirements_Review_Record.md) | [Mở trên Drive](https://drive.google.com/open?id=1S9_cvXMNgSJrFxfEDg9t4DX9oiOVJOG_) |
| [SQA_Plan.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/01_SQA_Planning/SQA_Plan.md) | [Mở trên Drive](https://drive.google.com/open?id=1CT7KvArfo2m9VGpBy1ZPyywZIBxalimH) |
| [SQA_Review_Checklists.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/01_SQA_Planning/SQA_Checklists/SQA_Review_Checklists.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=18LxQFx3x69s8WuCB9l4l__hHXJMuhC1t) |
| [SQA_Review_and_Audit_Plan.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/01_SQA_Planning/SQA_Review_and_Audit_Plan.md) | [Mở trên Drive](https://drive.google.com/open?id=1A4d2ea74ge5TiGB-aFBZ53dNcNNaeBgI) |
| [SQA_Roles_and_Responsibilities.xlsx](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/01_SQA_Planning/SQA_Roles_and_Responsibilities.xlsx) | [Mở trên Drive](https://drive.google.com/open?id=14pQGTdivFzk4H8HIt6a9DDboNiE7daL0) |
| [V14_Closure_Triage_and_NFR_2026-12-03.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) | [Mở trên Drive](https://drive.google.com/open?id=1QPh7Py234Hy-YAtLtNOM4ABuH8oPz3bS) |

### 02. Nguồn GitHub và hồ sơ hiện hành

Ví dụ ở [trang 35](../Change%20Log/Archive%20V7/V7/Report.pdf#page=35), liên kết tới CR_History F5 tại commit `fb477c6` vẫn dẫn đến ghi chú thiếu minh chứng phê duyệt. Trong V7, F5 đã ghi ngày duyệt và F6 tách phần bổ sung. Sổ NC ở nguồn cũ cũng còn yêu cầu thu thập xác nhận từ PM/PCG.

Kiểm tra đích theo nội dung trích dẫn trong Word, PDF, Excel và tài liệu tra cứu. Giữ liên kết cố định cho hồ sơ lịch sử, ghi rõ mốc. Với kết luận hiện hành, dẫn đúng phiếu hoặc phiên bản đã đồng bộ. Mở thử liên kết sau khi xuất PDF, kiểm tra đúng trang tính và dòng. Không thay hàng loạt mọi liên kết lịch sử bằng phiên bản mới nhất.

### 05. Liên kết ngoại tuyến

Có 85 cặp tài liệu nguồn và đường dẫn khác nhau không trỏ tới tệp trong ZIP tại vị trí đã dẫn. Một tệp đích có thể xuất hiện trong nhiều tài liệu. Danh sách chi tiết ở phụ lục cuối. Ưu tiên sửa đường dẫn tương đối khi đích đã có trong gói. Nếu chỉ có trên kho QA, xác minh đúng nội dung và phiên bản trước khi dẫn URL cố định. Ghi rõ nguồn cần mạng hoặc còn thiếu. Không thêm toàn bộ kho vào gói nộp.

## 3. Quyết định và giới hạn giữ nguyên

- **B1 — PCG.** Bảo lưu UAT ngày 19/11. Trong 64 ca có 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn. Còn 33 Must và 3 Should chưa xác nhận đạt. Có 25 ca một phần thiếu ghi chú chi tiết. 36 mã hồi quy chỉ phản ánh kiểm tra nội bộ. QO-02 chưa đạt, G5 và NC-04 mở. Không chờ phiên PCG mới.
- **B2 — Giờ công.** Tám việc WBS G68:G75 có 11 giờ dự toán. Giữ 191,2 giờ theo sổ, có cả ước tính. 202,2 giờ là giả định. Loại 11 giờ khỏi CoQ thực tế. Không chờ ký xác nhận để hoàn thiện báo cáo.
- **Kỹ thuật.** RC-1 `c54de06` là đối chứng, RC-2 `ddfab9f` là bản đánh giá. 49/49 ca chuẩn là số lịch sử. SonarQube trả 9/9 điều kiện đạt trong 11 ngưỡng cấu hình. Độ phủ dòng 413/5.433 (7,6%), CAPA-04 mở. JMeter chỉ đo cục bộ. DEV-EV-R1-008 vẫn bị loại khỏi căn cứ kết luận.
- **Hồ sơ.** Máy 1 thiếu bảng B01–B19, Máy 2 và 3 đủ hồ sơ theo ngưỡng QO-06. Sổ NC có 2 mở, 2 đang xử lý. Không tự chuyển trạng thái chỉ vì cập nhật tài liệu.

## 4. Kiểm tra trước khi bàn giao lại

1. Giữ tên V7. So [Word](../Change%20Log/Archive%20V7/V7/Report.docx) với [bản vòng 1](../Đồ%20án%20QAQC.docx). Tô vàng nội dung thêm hoặc sửa, toàn bộ chữ của bảng mới kể cả tiêu đề và phụ lục. Mục lục bỏ in đậm các dòng. Mục lục, danh mục hình và bảng chỉ tô cả tên và trang với dòng mới hoặc đổi tên. Dòng chỉ lệch số trang giữ nguyên. Ảnh xếp dọc, trích dẫn phân cách bằng dấu gạch ngang.
2. Xuất lại [báo cáo](../Change%20Log/Archive%20V7/V7/Report.pdf) và [giải trình](../Change%20Log/Archive%20V7/V7/Response.pdf) khi thay đổi nguồn. Kiểm tra bố cục và cập nhật trang thực tế trong [ma trận](../Change%20Log/Archive%20V7/V7/Audit.md), [Excel](../Change%20Log/Archive%20V7/V7/LocalTour-MinhChung.xlsx) và bản tra cứu trong ZIP. Mốc trước sửa là 99 và 4 trang, 79 tham chiếu V7 trong ma trận, 37 trong giải trình, 7 nhóm phản biện và 36 mã truy vết.
3. Đối chiếu lại 64 ca, 36 mã với log, 37 JSON và các đường dẫn. Kiểm tra phiên bản Drive sau mọi lần sửa. Ghi lại các ngoại lệ còn mở.
4. Đóng gói theo danh sách tệp của ZIP hiện có. Giữ riêng `V7/SHA256SUMS.txt` trong thư mục làm việc và `V7/Evidence/TraCuu/SHA256SUMS.txt` trong ZIP. Cập nhật cả hai theo đúng phạm vi. Giải nén thử và kiểm tra từng mã băm. Mốc ban đầu có 125 tệp, 124 mục băm hợp lệ. Không đưa handoff vào ZIP.

SHA-256 của ZIP tại thời điểm nhận bàn giao là `1a5a1b003cd9184fe6ba6a13e10287f5b73609519f9552bc31e69c969e9cf805`. Lượt kiểm tra dùng hồ sơ và log đã lưu, chưa chạy lại hệ thống hoặc đăng nhập bằng tài khoản giảng viên.

## Phụ lục — 85 đường dẫn cần đối chiếu

Các nhóm dưới đây liệt kê nguyên đường dẫn trong từng tài liệu nguồn ở mốc audit. Dùng chúng để kiểm tra lại sau khi sửa.

<details>
<summary>Evidence_Reconciliation_2026-12-03.md — 25 đường dẫn</summary>

Nguồn [Evidence_Reconciliation_2026-12-03.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md)

- `../../HANDOFF_LocalTour_SQA_QC_v1.3.md`
- `../02_Requirements_and_Design_Quality/RTM_Master.xlsx`
- `../03_QC_Test_Management/Test_Case_Catalog.xlsx`
- `../03_QC_Test_Management/Test_Execution_Register.xlsx`
- `../05_Evidence/supplementary/2026-12-02-consolidated/booking-supported.tap`
- `../05_Evidence/supplementary/2026-12-02-consolidated/browser-accepted.tap`
- `../05_Evidence/supplementary/2026-12-02-consolidated/http-combined-final.tap`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md#lượt-chrome-cho-tc-03-tc-33-và-tc-39`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md#lượt-danh-mục-chi-tiết-và-đặt-tour-cho-tc-01-tc-02-tc-05-tc-06`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md#lượt-http-cho-tc-04-và-tc-22`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/tc069-database.log`
- `../05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md`
- `../05_Evidence/training/final_verification/logs/php_automated_final.log`
- `../05_Evidence/training/final_verification/postman/final_regression_recovery.junit.xml`
- `../05_Evidence/training/round_01/dev_run_01/jmeter/before_jmeter_console.log`
- `../05_Evidence/training/round_02/jmeter/recovery_10vu.jtl`
- `../05_Evidence/training/round_02/logs/round2_http_db_qa.log`
- `../05_Evidence/training/round_02_gate4_fix/gate4_tc38_and_edge_results.json`
- `../05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_issues.json`
- `../05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_quality_gate.json`
- `../07_Training_Repair_Cycle/ROUND_01/DEV_Fix_Notes/EVIDENCE_INDEX.csv`
- `../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md`
- `../07_Training_Repair_Cycle/ROUND_02/QA_Feedback/SELENIUM_TEST_REPORT.md`
- `<../../LocalTour_Project/docs/docs/SRS v1.2>`

</details>

<details>
<summary>Installation_and_Compatibility_Report.md — 1 đường dẫn</summary>

Nguồn [Installation_and_Compatibility_Report.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/03_QC_Test_Management/Installation_and_Compatibility_Report.md)

- `../05_Evidence/supplementary/2026-12-02-test_1/README.md`

</details>

<details>
<summary>LocalTour_QA_QC_Completion_Master_Plan.md — 38 đường dẫn</summary>

Nguồn [LocalTour_QA_QC_Completion_Master_Plan.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/LocalTour_QA_QC_Completion_Master_Plan.md)

- `Bao_cao_QAQC_LocalTour_UEH.docx`
- `HANDOFF_LocalTour_SQA_QC_v1.10.md`
- `LocalTour_Project/tests/automated/run.php`
- `LocalTour_SQA_QC_Claude_Master_Execution_Plan.md#16-definition-of-done-for-each-artifact`
- `LocalTour_SQA_QC_Working/00_Project_Control/00_Baseline_Inventory_and_Access_Report.xlsx`
- `LocalTour_SQA_QC_Working/00_Project_Control/01_Document_Evidence_Gap_Analysis.xlsx`
- `LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx`
- `LocalTour_SQA_QC_Working/00_Project_Control/03_Change_Log.xlsx`
- `LocalTour_SQA_QC_Working/01_SQA_Planning/Nonconformance_Register.xlsx`
- `LocalTour_SQA_QC_Working/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx`
- `LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Plan.md`
- `LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Review_and_Audit_Plan.md`
- `LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Roles_and_Responsibilities.xlsx`
- `LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/RTM_Master.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Defect_Register.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Environment_and_Configuration_Register.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Installation_and_Compatibility_Report.md`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Master_Test_Plan.md`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Performance_Test_Report.md`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Retest_and_Regression_Matrix.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Security_Test_Report.md`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Data_Catalog.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx`
- `LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx`
- `LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Corrective_and_Preventive_Action_Register.xlsx`
- `LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md`
- `LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx`
- `LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dictionary.xlsx`
- `LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Root_Cause_Analysis.xlsx`
- `LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md`
- `LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md`
- `LocalTour_SQA_QC_Working/06_Final_Audit/Final_Documentation_Audit.md`
- `LocalTour_SQA_QC_Working/06_Final_Audit/Open_Gaps_and_Limitations.xlsx`
- `LocalTour_SQA_QC_Working/06_Final_Audit/Report_Readiness_Checklist.xlsx`
- `LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md`
- `MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx`
- `qa-qc-test-completion.md`

</details>

<details>
<summary>P0_Followup_2026-12-03.md — 6 đường dẫn</summary>

Nguồn [P0_Followup_2026-12-03.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/P0_Followup_2026-12-03.md)

- `../../LocalTour_Project/tests/test_cases.md`
- `../05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md`
- `../05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md`
- `../05_Evidence/training/round_02/logs/round2_boundary_retests.log`
- `../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/BUG_REPORTS/`
- `<../../LocalTour_Project/docs/docs/SRS v1.2>`

</details>

<details>
<summary>Performance_Test_Report.md — 2 đường dẫn</summary>

Nguồn [Performance_Test_Report.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/03_QC_Test_Management/Performance_Test_Report.md)

- `../05_Evidence/supplementary/2026-12-02-test_1/jmeter-html-report.zip`
- `../05_Evidence/supplementary/2026-12-02-test_1/qa-results.jtl`

</details>

<details>
<summary>TC40_Observation_Sheet.md — 2 đường dẫn</summary>

Nguồn [TC40_Observation_Sheet.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/TC40_Observation_Sheet.md)

- `../../HANDOFF_LocalTour_SQA_QC_v1.9.md`
- `../03_QC_Test_Management/UAT_Reconciliation.xlsx`

</details>

<details>
<summary>V14_Closure_Triage_and_NFR_2026-12-03.md — 11 đường dẫn</summary>

Nguồn [V14_Closure_Triage_and_NFR_2026-12-03.md](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md)

- `../../HANDOFF_LocalTour_SQA_QC_v1.4.md`
- `../../HANDOFF_LocalTour_SQA_QC_v1.5.md`
- `../05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md`
- `../05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md`
- `../05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md`
- `../05_Evidence/supplementary/2026-12-03-v14-closure/representative_jmeter_summary.json`
- `../05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jmx`
- `../05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jtl`
- `../05_Evidence/supplementary/2026-12-03-v14-closure/s605_machine1_check_install.log`
- `../05_Evidence/supplementary/2026-12-03-v14-closure/tc42_5sample_cold_cache.json`
- `../05_Evidence/training/round_02_gate4_fix/sonarqube/localtour-recovery-r2_issues.json`

</details>
