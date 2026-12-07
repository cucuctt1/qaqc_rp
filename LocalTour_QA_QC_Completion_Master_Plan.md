# Kế hoạch tổng thể hoàn thiện QA/QC LocalTour

Ngày đối chiếu 03/12/2026, giờ Việt Nam. Mốc hồ sơ kiểm tra là `test_1` / `e13a206` và các cập nhật trong working tree. Kế hoạch này nối **22 đầu ra của master plan gốc**, hồ sơ thực tế, yêu cầu báo cáo theo mẫu UEH và quy trình nghiệm thu. [Master plan gốc, mục 16–18](LocalTour_SQA_QC_Claude_Master_Execution_Plan.md#16-definition-of-done-for-each-artifact) · [Bản đồ nguồn báo cáo](LocalTour_QA_QC_Report_Assets_and_Gaps.md)

## 1. Phạm vi và mốc hiện tại

| Thành quả cần chốt | Hiện trạng | Điều kiện hoàn thành |
| --- | --- | --- |
| **Hồ sơ QA/QC có thể kiểm chứng** | Đã có hệ thống hồ sơ từ lập kế hoạch, RTM, kiểm thử, lỗi, UAT đến chỉ số và audit. Đối soát tham chiếu có **49 Pass, 0 Một phần, 0 Chưa xác lập** (TC-09/10/12 đạt ngày 03/12, xem [Handoff v1.5](HANDOFF_LocalTour_SQA_QC_v1.5.md); TC-40 đạt theo phiên UAT của PCG 19/11, xem [Handoff v1.9](HANDOFF_LocalTour_SQA_QC_v1.9.md)) trên 49 ca. Cả 20 ca bổ sung có bằng chứng đạt từ các lượt ghi nhận, gồm TC-069 đã đạt ở lượt riêng. | Mỗi đầu ra có nguồn, phạm vi, phiên bản, bằng chứng, giới hạn và người rà soát. Kết quả cuối khớp giữa các hồ sơ. |
| **Báo cáo học phần và gói nộp** | Có bản nháp Word và nội dung cho năm chương. Còn việc cập nhật kết quả mới, các trường chờ xác nhận và kiểm tra bản nộp. | Hoàn thiện năm chương, kết luận theo bằng chứng, phụ lục truy được về nguồn, trang bìa và đóng góp thực tế. Kiểm tra tài liệu và gói nộp ở mốc khóa số liệu. |
| **Nghiệm thu sản phẩm demo** | PCG đã ghi **28/64 Đạt** ở lượt gốc. **36 ca** chờ chạy lại, gồm 33 Must và 3 Should. Còn thiếu xác nhận PCG, biên bản cài đặt và quyết định nghiệm thu. | Đối chiếu đủ 64 ca UAT, đạt tiêu chí 61/61 Must và 0 lỗi Critical/High mở theo checklist, có bằng chứng trên bản bàn giao và quyết định của người có thẩm quyền. |

Mục tiêu hiện hành là bản demo LocalTour theo SRS v1.2 và CR1/CR2. Giao dịch tiền thật, hoàn tiền hoặc chi trả tự động và triển khai vận hành chỉ được đưa vào nếu phạm vi được phê duyệt. Khi đến hạn nộp mà nghiệm thu còn thiếu, báo cáo chốt kết quả thực tế với kết luận **Chưa đủ điều kiện nghiệm thu**. [Đối soát hiện hành](LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) · [Điều kiện chốt](qa-qc-test-completion.md)

## 2. Đối chiếu 22 đầu ra của master plan

Số thứ tự theo mục 18 của master plan gốc. Cột thứ ba ghi công việc cần hoàn thành trên hồ sơ hiện có. Việc có tệp mới xác nhận hồ sơ đã hình thành. Trạng thái chốt của từng mục dùng bằng chứng theo cột thứ ba và quyết định của người rà soát.

| Số | Đầu ra và nơi làm việc | Việc còn lại hoặc điều kiện khóa |
| --- | --- | --- |
| 01 | [Kiểm kê baseline](LocalTour_SQA_QC_Working/00_Project_Control/00_Baseline_Inventory_and_Access_Report.xlsx) | Ghi bản ứng viên, mốc gói tài liệu và tệp mới đưa vào gói nộp. |
| 02 | [Phân tích khoảng trống](LocalTour_SQA_QC_Working/00_Project_Control/01_Document_Evidence_Gap_Analysis.xlsx) · [Khoảng trống đang mở](LocalTour_SQA_QC_Working/06_Final_Audit/Open_Gaps_and_Limitations.xlsx) | Cập nhật phần đã xác minh và phần đang chặn. Ghi tác động, đầu mối và điều kiện đóng. |
| 03 | [Đối chiếu nhất quán liên tài liệu](LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) | Chốt NC-02 trên bản sẽ nộp, gồm README, hướng dẫn và nguồn chuẩn. |
| 04 | [SQA Plan](LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Plan.md) | So lại phạm vi, trách nhiệm, hoạt động lịch sử và hoạt động đề xuất. Chốt tên người phê duyệt theo phân công thật. |
| 05 | [Mục tiêu chất lượng](LocalTour_SQA_QC_Working/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx) · [Từ điển chỉ số](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dictionary.xlsx) | Đối chiếu công thức, mẫu số, ngưỡng, môi trường và quy ước đo. Xử lý chênh lệch số mẫu TC-42 so với QO-04. |
| 06 | [Kế hoạch review và audit](LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Review_and_Audit_Plan.md) · [Sổ NC](LocalTour_SQA_QC_Working/01_SQA_Planning/Nonconformance_Register.xlsx) | Gắn biên bản hoặc bằng chứng review thực tế, hành động sau review và trạng thái NC. |
| 07 | [RTM Master](LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/RTM_Master.xlsx) | Liên kết yêu cầu → ca → lượt chạy → bằng chứng hoặc lỗi theo build. Giữ coverage thiết kế 36/36 FR và 10/10 NFR ở mẫu số riêng. |
| 08 | [Master Test Plan](LocalTour_SQA_QC_Working/03_QC_Test_Management/Master_Test_Plan.md) | Đối chiếu các ghi chú môi trường và skip lịch sử với quy trình DB cô lập 3309, sandbox và tiêu chí vào/ra hiện hành. |
| 09 | [Test Case Catalog](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx) | Giữ trạng thái đối soát hiện hành. TC-09/10/12 đã cập nhật ngày 03/12. TC-40 cập nhật ngày 03/12 theo [phiếu quan sát](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md). |
| 10 | [Execution Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx) | Ghi lần chạy mới theo build và môi trường, liên kết log và giữ lịch sử của các lượt cũ. |
| 11 | [Defect Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Defect_Register.xlsx) | Đối chiếu mức độ, ưu tiên, kết quả retest và xác nhận PCG. Ghi lỗi mới hoặc phát hiện còn mở đúng phạm vi. |
| 12 | [Retest và Regression Matrix](LocalTour_SQA_QC_Working/03_QC_Test_Management/Retest_and_Regression_Matrix.xlsx) | Ghi phạm vi thay đổi, ca cần chạy lại và kết quả trên bản bàn giao. Xử lý phần chạy tự động dừng giữa UAT-57 theo ghi nhận lịch sử. |
| 13 | [UAT Reconciliation](LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx) | Giữ lượt PCG gốc, cập nhật lượt sau sửa, S6-04 mục 8–9 và quyết định nghiệm thu khi có. |
| 14 | [Test Data Catalog](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Data_Catalog.xlsx) · [Environment Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Environment_and_Configuration_Register.xlsx) | Khóa build, phiên bản PHP/DB, bộ dữ liệu thử, tài khoản theo vai trò và cấu hình tích hợp của lượt bàn giao. |
| 15 | [Runner kiểm thử](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md) · [Runner PHP](LocalTour_Project/tests/automated/run.php) | Kiểm tra khả năng chạy lại các lệnh sẽ công bố và lưu mã thoát, bản chạy, đầu vào, log tương ứng. |
| 16 | [Bảo mật](LocalTour_SQA_QC_Working/03_QC_Test_Management/Security_Test_Report.md) · [Hiệu năng](LocalTour_SQA_QC_Working/03_QC_Test_Management/Performance_Test_Report.md) · [Cài đặt và tương thích](LocalTour_SQA_QC_Working/03_QC_Test_Management/Installation_and_Compatibility_Report.md) | Đồng bộ bằng chứng bổ sung. Chốt giới hạn tải đại diện, kiểm tra trên build ứng viên và biên bản S6-05 (Máy 3 đủ B01–B19 ngày 03/12, còn Máy 1 và Máy 2). |
| 17 | [Quality Evaluation](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md) · [Dashboard](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx) | Kiểm lại tử số, mẫu số, ngày, build và cách diễn giải. Báo cáo theo từng đặc tính với giới hạn bằng chứng. |
| 18 | [Root Cause Analysis](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Root_Cause_Analysis.xlsx) · [CAPA](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Corrective_and_Preventive_Action_Register.xlsx) | Mỗi hành động có chủ trì, hạn, điều kiện xác minh và kết quả. Liên hệ trực tiếp với phát hiện đã quan sát. |
| 19 | [Final Documentation Audit](LocalTour_SQA_QC_Working/06_Final_Audit/Final_Documentation_Audit.md) | Rà độc lập mâu thuẫn tài liệu, chỉ số, liên kết ca–bằng chứng, tám finding SonarQube và ngoại lệ hash developer. |
| 20 | [Readiness Checklist](LocalTour_SQA_QC_Working/06_Final_Audit/Report_Readiness_Checklist.xlsx) | Cập nhật từng tiêu chí từ chứng cứ. Mốc hiện hành là 23/32 đáp ứng theo phạm vi đã ghi và chín mục còn mở hoặc chưa đạt. |
| 21 | [Change Log](LocalTour_SQA_QC_Working/00_Project_Control/03_Change_Log.xlsx) | Bổ sung mốc chốt, phạm vi thay đổi, người phê duyệt nếu có và liên kết bản cũ. |
| 22 | [Tóm tắt nhánh và bản chạy](HANDOFF_LocalTour_SQA_QC_v1.4.md) | Chốt SHA/tag, trạng thái working tree và phạm vi code/tài liệu trong gói. Ghi PR nếu quy trình nhóm có dùng. |

Người rà soát đầu ra ghi **Đủ bằng chứng / Một phần / Bị chặn / Chưa thực hiện**, ngày rà, nguồn và việc còn thiếu. Khi ghi ngoại lệ, nêu tác động và người có thẩm quyền xác nhận. Giữ số liệu lịch sử và số liệu mới theo từng build, từng suite và từng đơn vị đếm. [Quy tắc hoàn thành đầu ra](LocalTour_SQA_QC_Claude_Master_Execution_Plan.md#16-definition-of-done-for-each-artifact)

## 3. Ba luồng thực hiện

| Luồng | Việc ưu tiên | Khi nào chuyển bước | Vai trò phối hợp |
| --- | --- | --- | --- |
| **A. Khóa hồ sơ và bằng chứng kỹ thuật** | Chốt bản ứng viên và kiểm kê 22 đầu ra. Hoàn tất liên kết RTM, bộ bằng chứng, Dashboard, RCA/CAPA, đánh giá SonarQube, ngoại lệ hash và kiểm toán. Chuẩn hóa cấu hình, dữ liệu thử và quy ước đo hiệu năng. | Có bảng đầu ra đã rà, số liệu truy được về nguồn và phần còn mở có trạng thái rõ. | QA, Dev, PM và người rà hồ sơ. |
| **B. Kiểm thử bản bàn giao và nghiệm thu** | Site và sandbox đã được người quản lý hosting xác minh, TC-09/10/12 đã chạy ngày 03/12 (BLK-06 đã đóng: VNPAY gửi IPN tới site, PAY-L8). TC-40 đã đóng ngày 03/12 theo phiên UAT của PCG 19/11. QA hồi quy bản ứng viên và hoàn tất thử cài đặt. PCG chạy lại 36 ca chờ sau khi đủ điều kiện của từng ca. | Ghi kết quả TC, S6-05 và UAT đúng build. Lập riêng quyết định nghiệm thu. | Người quản lý hosting, QA, Dev, người dùng mục tiêu, PCG và PM. |
| **C. Báo cáo, phản biện và gói nộp** | Thu thập bìa, đóng góp thực tế, yêu cầu nộp và chuẩn bị phần trình bày song song. Khi QA khóa số liệu, đồng bộ Word, phụ lục, trang, mục lục và kết luận. Kiểm tra gói nộp ở thư mục sạch. | Một người rà lại số liệu, nguồn, liên kết và bố cục. Gói có danh mục tệp, bản chạy, ngày và người duyệt. | Người biên soạn, thành viên xác nhận đóng góp, người rà soát, người nộp. |

**Phụ thuộc trước mắt.** Việc cần nhóm xác nhận đầu tiên là ai đang quản lý site, bản nào sẽ bàn giao và hạn khóa số liệu. Luồng A và phần chuẩn bị C có thể tiến hành trong lúc chờ. Ca UAT độc lập với thanh toán có thể xếp riêng khi có môi trường và người tham gia. Handoff v1.4 theo dõi các bước xử lý, người nhận và ca còn mở. [Handoff v1.4](HANDOFF_LocalTour_SQA_QC_v1.4.md)

## 4. Nội dung năm chương và phần cần khóa

| Chương theo mẫu UEH | Đầu ra nội dung cần khóa |
| --- | --- |
| **1. Tổng quan về hệ thống và chất lượng phần mềm** | Phạm vi LocalTour, người dùng, luồng chính, kiến trúc và vấn đề chất lượng. Minh họa QA, QC, lỗi và thất bại bằng việc đã có bằng chứng. Giải thích bối cảnh huấn luyện và phạm vi bản tham chiếu. |
| **2. Yêu cầu chất lượng và kế hoạch QA/QC** | Baseline, tiêu chí đo, trách nhiệm, rủi ro, kiểm soát cấu hình, dữ liệu thử, quy trình và điều kiện dừng. Phân biệt dự kiến, hoạt động thực tế và phạm vi ngoài dự án. |
| **3. Phân tích và đánh giá chất lượng phần mềm** | Đánh giá yêu cầu, thiết kế, mã và DB theo đặc tính có nguồn. Trình bày RTM, phép đo API và UI, phân tích tĩnh, quy ước p95, giới hạn và ví dụ phân tích luồng điều khiển. |
| **4. Kiểm soát chất lượng và quản lý lỗi** | Trình bày ca đại diện, dữ liệu và kết quả mong đợi. Ghi vòng thực thi, kết quả theo build, lỗi, sửa, retest và hồi quy. Nêu 12 lỗi huấn luyện theo phạm vi đã xác minh, kết quả PCG theo biên bản riêng và căn cứ quyết định dừng. |
| **5. Giải pháp cải tiến và kế hoạch triển khai** | Ưu tiên cải tiến theo RCA/CAPA. Mỗi việc có phụ trách, phụ thuộc, ước lượng, tiêu chí đo và điều kiện xác nhận. Đặt công sức và chi phí chất lượng theo dữ liệu hoặc ước lượng có nhãn. |

Bản Word cần cập nhật trang bìa, số nhóm, họ tên, MSSV và phân công thực tế, nội dung công bố AI theo yêu cầu áp dụng, trích dẫn, kết luận và phụ lục bằng chứng. Sau khi khóa nội dung, cập nhật trường mục lục và số trang, kiểm tra bảng, hình, đường dẫn và từng trang bản render. Xác nhận với nhóm loại tệp cần nộp và phạm vi chuẩn bị thuyết trình, phản biện theo yêu cầu học phần. [Mẫu UEH](MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx) · [Bản Word nháp](Bao_cao_QA_QC_LocalTour_UEH.docx)

## 5. Quyết định khóa và bàn giao

1. **Khóa hồ sơ nguồn.** Người rà đối chiếu con số giữa Catalog, Register, RTM, Dashboard, audit và tài liệu báo cáo. Ghi thời điểm khóa, bản ứng viên và việc chưa có bằng chứng. Tập kết quả phải phân biệt rõ 49 ca baseline, 20 ca bổ sung, 64 ca UAT và các suite huấn luyện.
2. **Khóa báo cáo và gói nộp.** Nhóm duyệt nội dung, thành viên, nguồn, phụ lục và kết luận. Người nộp kiểm tra khả năng mở và quyền truy cập. Lưu danh mục tệp với phiên bản, ngày và người rà. Gói riêng của giảng viên, dữ liệu nhạy cảm và cấu hình chứa bí mật nằm ngoài gói nộp nhóm.
3. **Ghi quyết định nghiệm thu theo chứng cứ.** Nếu tiêu chí Must, xác nhận PCG, biên bản hoặc bước bắt buộc còn thiếu, ghi rõ trở ngại, tác động, người xử lý và mốc đánh giá lại. Báo cáo học phần vẫn có thể chốt theo hiện trạng với kết luận phù hợp checklist.

**Thông tin nhóm còn phải xác nhận.** Người nhận phần hosting, build ứng viên, lịch PCG, máy thử S6-05 còn lại, hạn khóa số liệu, yêu cầu nộp và người duyệt cuối. [Danh sách xác nhận trong Handoff v1.4](HANDOFF_LocalTour_SQA_QC_v1.4.md#việc-cần-xác-nhận-khi-nhận-bàn-giao)
