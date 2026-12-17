# Kế hoạch tổng thể hoàn thiện QA/QC LocalTour

> Bộ hồ sơ dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

Mốc chốt hồ sơ 17/12/2026. Bản thử RC-2 ddfab9f, bản đối chứng RC-1 c54de06. Các công việc dưới đây dùng mã và phạm vi của bộ hồ sơ QA/QC.

## 1. Phạm vi và mốc hiện tại

| Thành quả cần chốt | Hiện trạng | Điều kiện hoàn thành |
| --- | --- | --- |
| Hồ sơ QA/QC | Số liệu theo RC và thời điểm kiểm tra, đối chiếu tại Evidence-Index.md | Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc. |
| Gói nộp | [Report.pdf](../Final/Report.pdf) 100 trang, [Response_to_Reviewer.pdf](../Final/Response_to_Reviewer.pdf) 11 trang, [Audit.md](../Final/Evidence/TraCuu/Audit.md) đối chiếu 36 mã | Kiểm tra [danh mục mã băm](../Final/Evidence/TraCuu/SHA256SUMS.txt) trước khi nộp. |
| Nghiệm thu | Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11 (64 ca: 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn). QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. | Không có xác nhận mới, chưa đề nghị phát hành. |

Mục tiêu hiện hành là bản demo LocalTour theo SRS v1.2 và CR1/CR2. Giao dịch tiền thật, hoàn tiền hoặc chi trả tự động và triển khai vận hành chỉ được đưa vào nếu phạm vi được phê duyệt. Khi đến hạn nộp mà nghiệm thu còn thiếu, báo cáo chốt kết quả thực tế với kết luận **Chưa đủ điều kiện nghiệm thu**. [Đối soát hiện hành](../Final/Evidence/QAQC/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) · [Điều kiện chốt](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/qa-qc-test-completion.md)

## 2. Đối chiếu 22 đầu ra của master plan

Số thứ tự theo mục 18 của master plan gốc. Cột thứ ba ghi công việc cần hoàn thành trên hồ sơ hiện có. Việc có tệp mới xác nhận hồ sơ đã hình thành. Trạng thái chốt của từng mục dùng bằng chứng theo cột thứ ba và quyết định của người rà soát.

| Số | Đầu ra và nơi làm việc | Việc còn lại hoặc điều kiện khóa |
| --- | --- | --- |
| 01 | [Kiểm kê baseline](../Final/Evidence/QAQC/00_Project_Control/00_Baseline_Inventory_and_Access_Report.xlsx) | Ghi bản ứng viên, mốc gói tài liệu và tệp mới đưa vào gói nộp. |
| 02 | [Phân tích khoảng trống](../Final/Evidence/QAQC/00_Project_Control/01_Document_Evidence_Gap_Analysis.xlsx) · [Khoảng trống đang mở](../Final/Evidence/QAQC/06_Final_Audit/Open_Gaps_and_Limitations.xlsx) | Cập nhật phần đã xác minh và phần đang chặn. Ghi tác động, đầu mối và điều kiện đóng. |
| 03 | [Đối chiếu nhất quán liên tài liệu](../Final/Evidence/QAQC/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) | Chốt NC-02 trên bản sẽ nộp, gồm README, hướng dẫn và nguồn chuẩn. |
| 04 | [SQA Plan](../Final/Evidence/QAQC/01_SQA_Planning/SQA_Plan.md) | So lại phạm vi, trách nhiệm, hoạt động lịch sử và hoạt động đề xuất. Chốt tên người phê duyệt theo phân công thật. |
| 05 | [Mục tiêu chất lượng](../Final/Evidence/QAQC/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx) · [Từ điển chỉ số](../Final/Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dictionary.xlsx) | Đối chiếu công thức, mẫu số, ngưỡng, môi trường và quy ước đo. TC-42 đã bổ sung 5 mẫu tắt cache mỗi trang theo QO-04 ngày 03/12. |
| 06 | [Kế hoạch review và audit](../Final/Evidence/QAQC/01_SQA_Planning/SQA_Review_and_Audit_Plan.md) · [Sổ NC](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/01_SQA_Planning/Nonconformance_Register.xlsx) | Gắn biên bản hoặc bằng chứng review thực tế, hành động sau review và trạng thái NC. |
| 07 | [RTM Master](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/RTM_Master.xlsx) | Liên kết yêu cầu → ca → lượt chạy → bằng chứng hoặc lỗi theo build. Giữ coverage thiết kế 36/36 FR và 10/10 NFR ở mẫu số riêng. |
| 08 | [Master Test Plan](../Final/Evidence/QAQC/03_QC_Test_Management/Master_Test_Plan.md) | Đối chiếu các ghi chú môi trường và skip lịch sử với quy trình DB cô lập 3309, sandbox và tiêu chí vào/ra hiện hành. |
| 09 | [Test Case Catalog](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx) | Giữ trạng thái đối soát hiện hành. TC-09/10/12 đã cập nhật ngày 03/12. TC-40 cập nhật ngày 03/12 theo [phiếu quan sát](../Final/Evidence/QAQC/06_Final_Audit/TC40_Observation_Sheet.md). |
| 10 | [Execution Register](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx) | Ghi lần chạy mới theo build và môi trường, liên kết log và giữ lịch sử của các lượt cũ. |
| 11 | [Defect Register](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/Defect_Register.xlsx) | Đối chiếu mức độ, ưu tiên, kết quả retest và xác nhận PCG. Ghi lỗi mới hoặc phát hiện còn mở đúng phạm vi. |
| 12 | [Retest và Regression Matrix](../Final/Evidence/QAQC/03_QC_Test_Management/Retest_and_Regression_Matrix.xlsx) | Ghi phạm vi thay đổi, ca cần chạy lại và kết quả trên bản bàn giao. Xử lý phần chạy tự động dừng giữa UAT-57 theo ghi nhận lịch sử. |
| 13 | [UAT Reconciliation](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx) | Giữ lượt PCG gốc, cập nhật lượt sau sửa, S6-04 mục 8–9 và quyết định nghiệm thu khi có. |
| 14 | [Test Data Catalog](../Final/Evidence/QAQC/03_QC_Test_Management/Test_Data_Catalog.xlsx) · [Environment Register](../Final/Evidence/QAQC/03_QC_Test_Management/Environment_and_Configuration_Register.xlsx) | Khóa build, phiên bản PHP/DB, bộ dữ liệu thử, tài khoản theo vai trò và cấu hình tích hợp của lượt bàn giao. |
| 15 | [Runner kiểm thử](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) · [Runner PHP](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_Project/tests/automated/run.php) | Kiểm tra khả năng chạy lại các lệnh sẽ công bố và lưu mã thoát, bản chạy, đầu vào, log tương ứng. |
| 16 | [Bảo mật](../Final/Evidence/QAQC/03_QC_Test_Management/Security_Test_Report.md) · [Hiệu năng](../Final/Evidence/QAQC/03_QC_Test_Management/Performance_Test_Report.md) · [Cài đặt và tương thích](../Final/Evidence/QAQC/03_QC_Test_Management/Installation_and_Compatibility_Report.md) | Đồng bộ bằng chứng bổ sung. Chốt giới hạn tải đại diện, kiểm tra trên build ứng viên và biên bản S6-05 (hai máy độc lập Máy 2, Máy 3 đủ B01–B19 ngày 03/12; Máy 1 là lần kiểm tra trên máy QA, cùng hồ sơ người dùng với Máy 2, chưa có bảng B01–B19). |
| 17 | [Quality Evaluation](../Final/Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md) · [Dashboard](../Final/Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx) | Kiểm lại tử số, mẫu số, ngày, build và cách diễn giải. Báo cáo theo từng đặc tính với giới hạn bằng chứng. |
| 18 | [Root Cause Analysis](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Root_Cause_Analysis.xlsx) · [CAPA](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Corrective_and_Preventive_Action_Register.xlsx) | Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02: Đã sửa; phòng ngừa chưa thực hiện. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI. |
| 19 | [Final Documentation Audit](../Final/Evidence/QAQC/06_Final_Audit/Final_Documentation_Audit.md) | S6-05: hai máy độc lập (Máy 2, Máy 3) đủ B01–B19, mỗi máy 18 bước đạt và 1 bước tùy chọn bỏ qua; QO-06 đạt nhờ hai máy này. Máy 1 là lần kiểm tra trên máy QA, cùng hồ sơ người dùng với Máy 2; theo dõi ở CAPA-03. Lê Minh Anh (PCG) là người duyệt CR2; quyết định được ghi vào [phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ngày 17/12/2026. NC-01 còn mở. |
| 20 | [Readiness Checklist](../Final/Evidence/QAQC/06_Final_Audit/Report_Readiness_Checklist.xlsx) | 24/32 mục đạt hoặc đạt có giới hạn. Chưa thể đóng 8 mục. |
| 21 | [Change Log](../Final/Evidence/QAQC/00_Project_Control/03_Change_Log.xlsx) | Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế. |
| 22 | [Tóm tắt nhánh và bản chạy](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/HANDOFF_LocalTour_SQA_QC_v1.10.md) | Khôi phục RC-2 từ Evidence/RC2.bundle theo README.md trong gói. |

Người rà soát đầu ra ghi **Đủ bằng chứng / Một phần / Bị chặn / Chưa thực hiện**, ngày rà, nguồn và việc còn thiếu. Khi ghi ngoại lệ, nêu tác động và người có thẩm quyền xác nhận. Giữ số liệu lịch sử và số liệu mới theo từng build, từng suite và từng đơn vị đếm. [Quy tắc hoàn thành đầu ra](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/LocalTour_SQA_QC_Claude_Master_Execution_Plan.md)

## 3. Ba luồng thực hiện

| Luồng | Việc ưu tiên | Khi nào chuyển bước | Vai trò phối hợp |
| --- | --- | --- | --- |
| **A. Khóa hồ sơ và bằng chứng kỹ thuật** | Chốt bản ứng viên và kiểm kê 22 đầu ra. Hoàn tất liên kết RTM, bộ bằng chứng, Dashboard, RCA/CAPA, đánh giá SonarQube, ngoại lệ hash và kiểm toán. Chuẩn hóa cấu hình, dữ liệu thử và quy ước đo hiệu năng. | Có bảng đầu ra đã rà, số liệu truy được về nguồn và phần còn mở có trạng thái rõ. | QA, Dev, PM và người rà hồ sơ. |
| **B. Kiểm thử và nghiệm thu** | Regression.html đối chiếu 36 mã chưa đạt trọn vẹn. Có 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị và log nội bộ không thay thế xác nhận của PCG. | Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. | QA/QC rà bằng chứng, PCG quyết định nghiệm thu. |
| **C. Báo cáo, phản biện và gói nộp** | Thu thập bìa, đóng góp thực tế, yêu cầu nộp và chuẩn bị phần trình bày song song. Khi QA khóa số liệu, đồng bộ Word, phụ lục, trang, mục lục và kết luận. Kiểm tra gói nộp ở thư mục sạch. | Một người rà lại số liệu, nguồn, liên kết và bố cục. Gói có danh mục tệp, bản chạy, ngày và người duyệt. | Người biên soạn, thành viên xác nhận đóng góp, người rà soát, người nộp. |

**Mốc hồ sơ.** Đối chiếu bản ddfab9f ngày 17/12/2026. Kiểm tra kỹ thuật và xác nhận nghiệm thu được ghi riêng.

## 4. Nội dung năm chương và phần cần khóa

| Chương theo mẫu UEH | Đầu ra nội dung cần khóa |
| --- | --- |
| **1. Tổng quan về hệ thống và chất lượng phần mềm** | Phạm vi LocalTour, người dùng, luồng chính, kiến trúc và vấn đề chất lượng. Minh họa QA, QC, lỗi và thất bại bằng việc đã có bằng chứng. Giải thích bối cảnh huấn luyện và phạm vi bản tham chiếu. |
| **2. Yêu cầu chất lượng và kế hoạch QA/QC** | Baseline, tiêu chí đo, trách nhiệm, rủi ro, kiểm soát cấu hình, dữ liệu thử, quy trình và điều kiện dừng. Phân biệt dự kiến, hoạt động thực tế và phạm vi ngoài dự án. |
| **3. Phân tích và đánh giá chất lượng phần mềm** | Đánh giá yêu cầu, thiết kế, mã và DB theo đặc tính có nguồn. Trình bày RTM, phép đo API và UI, phân tích tĩnh, quy ước p95, giới hạn và ví dụ phân tích luồng điều khiển. |
| **4. Kiểm soát chất lượng và quản lý lỗi** | Trình bày ca đại diện, dữ liệu và kết quả mong đợi. Ghi vòng thực thi, kết quả theo build, lỗi, sửa, retest và hồi quy. Nêu 12 lỗi huấn luyện theo phạm vi đã xác minh, kết quả PCG theo biên bản riêng và căn cứ quyết định dừng. |
| **5. Giải pháp cải tiến và kế hoạch triển khai** | Ưu tiên cải tiến theo RCA/CAPA. Mỗi việc có phụ trách, phụ thuộc, ước lượng, tiêu chí đo và điều kiện xác nhận. Đặt công sức và chi phí chất lượng theo dữ liệu hoặc ước lượng có nhãn. |

Báo cáo nộp là Report.pdf trong thư mục Final. Bản Word cùng tên là tài liệu nguồn. Sổ phân vai ghi trách nhiệm QA/QC của từng thành viên. [Mẫu UEH](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx) · [Báo cáo cuối kỳ](../Final/Report.pdf) · [Sổ phân vai SQA/QC](../Final/Evidence/QAQC/01_SQA_Planning/SQA_Roles_and_Responsibilities.xlsx)

## 5. Quyết định khóa và bàn giao

1. **Khóa hồ sơ nguồn.** Người rà đối chiếu con số giữa Catalog, Register, RTM, Dashboard, audit và tài liệu báo cáo. Ghi thời điểm khóa, bản ứng viên và việc chưa có bằng chứng. Tập kết quả phải phân biệt rõ 49 ca baseline, 20 ca bổ sung, 64 ca UAT và các suite huấn luyện.
2. **Khóa báo cáo và gói nộp.** Nhóm duyệt nội dung, thành viên, nguồn, phụ lục và kết luận. Người nộp kiểm tra khả năng mở và quyền truy cập. Lưu danh mục tệp với phiên bản, ngày và người rà. Gói riêng của giảng viên, dữ liệu nhạy cảm và cấu hình chứa bí mật nằm ngoài gói nộp nhóm.
3. **Ghi quyết định nghiệm thu theo chứng cứ.** Nếu tiêu chí Must, xác nhận PCG, biên bản hoặc bước bắt buộc còn thiếu, ghi rõ trở ngại, tác động, người xử lý và mốc đánh giá lại. Báo cáo học phần vẫn có thể chốt theo hiện trạng với kết luận phù hợp checklist.

**Các giới hạn còn mở.** S6-05 có hai máy độc lập (Máy 2, Máy 3) và một lần kiểm tra trên máy QA (Máy 1, cùng hồ sơ người dùng với Máy 2). Máy 1: check_install 0 lỗi; bước create_admin lỗi; theo dõi ở CAPA-03. QO-06 đạt nhờ Máy 2 và Máy 3. Lê Minh Anh (PCG) là người duyệt CR2; quyết định được ghi vào [phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ngày 17/12/2026. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01. Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.

### Kiểm tra trước khi nộp học phần

- [ ] Đối chiếu danh mục nguồn và các Phụ lục A–F trong Report.pdf. Dùng một hệ mã nguồn nhất quán trong bản giao.
- [ ] Xác nhận số nhóm, thông tin năm thành viên, trách nhiệm, đóng góp thực tế và người duyệt gói nộp.
- [ ] Kiểm tra từng dẫn chiếu có đích ngay trong báo cáo hoặc có tệp đính kèm truy cập được. Làm mới mục lục, số trang và danh mục hình, bảng. Rà viền, hàng tiêu đề lặp và bảng bị cắt trên bản xuất.
- [ ] Xác nhận với yêu cầu học phần về hạn nộp, nơi nộp, định dạng báo cáo, WBS, slide và minh chứng. Mở thử từng tệp và liên kết bằng quyền tương đương người chấm.
- [x] Ghi nhận trạng thái G5 mở và chưa đề nghị phát hành.
