# LocalTour — Đối chiếu V3 ngày 17/12/2026

Bản báo cáo và giải trình dùng dữ liệu đến ngày 16/12/2026. Không chạy lại ứng dụng hoặc thay đổi sổ gốc. Các đường dẫn GitHub mới trỏ tới phiên bản đã lưu trước V3.

## Kiểm tra đầu ra

- Microsoft Word xuất báo cáo 88 trang, giải trình 4 trang. Báo cáo có 132 dấu trang PDF, 33 chú thích hình, 52 chú thích bảng và 35 đối tượng hình như V2. Không có trang trắng. Đã kiểm tra bố cục qua ảnh thu nhỏ toàn bộ báo cáo và phóng to các trang chọn lọc.
- Từ Chương 1, so khớp văn bản từng đoạn, kể cả trong ô bảng, với tập đoạn của Nhóm03.docx sau chuẩn hóa khoảng trắng. 922 đoạn khác nguyên văn đều tô vàng, không có đoạn tô một phần. Có 1.023 đoạn tô vàng kể cả nhãn và giá trị lặp lại trong bảng mới. Phép kiểm này không đo nội dung đã xóa, dịch chuyển hay thay đổi trong ảnh.
- Đã đối chiếu mã UAT, số dòng, mức ưu tiên, trạng thái, tập US, TC và FR ở từng dòng B.2. Đủ 64 ca, 39 US, 39 TC chức năng, 36 FR. B.3 đối chiếu 10 NFR và TC-40–49. Bảng 4.10 theo 11 nhóm thực trong sổ.
- Bảng 4.13 trang 56 và giải trình trang 4 đối chiếu UAT-21, DEF-16 và NC-03. Sổ NC chưa cập nhật Máy 2. Biên bản Máy 2 và 3 ngày 03/12 bổ sung cho sổ. Máy 1 chưa có B01–B19.
- Sổ lỗi có 21 dòng đóng nội bộ. Tổng số ngày từ phát hiện đến sửa là 3, đến kiểm lại là 9. Sổ NC chưa đóng dòng nào, checklist phù hợp 7/10.
- JMeter dùng mẫu thứ 475 trong 500 mẫu theo thứ tự độ trễ tăng. Thời lượng tính bằng thời điểm hoàn tất muộn nhất trừ thời điểm bắt đầu sớm nhất. Lượt 03/12 có 11.891 ms, 42,05 yêu cầu/giây, p95 486 ms. Lượt 16/12 có 14.692 ms, 34,03 yêu cầu/giây, p95 712 ms. Sổ RC1-07 ghi 34,10. Log Postman API-10 ghi FR-05, đối chiếu danh mục TC-08 cho FR-14.
- Effort Log E5:F116 cộng theo dòng cho 179 và 191,2 giờ. Báo cáo QLDA ghi 190 và 202,2 giờ. Chưa có xác nhận nguyên nhân lệch 11 giờ. Điểm chung là chênh 12,2 giờ. Không cộng chênh lệch này vào giờ khắc phục.

## Việc cần xác nhận

- PCG chạy lại 36 ca, lập biên bản S6-04. QO-02 chưa đạt. PM và PCG xác nhận CR2. QA hoàn thiện kiểm soát tài liệu, biên bản Máy 1 và căn cứ đóng NC.
- SonarQube còn FAILED. Chưa có tệp RC1_Verification_Summary.json để xác thực độc lập phép kiểm PDO ở RC1-08. Cần bản gốc hoặc một lần kiểm tra mới có ghi ngày và môi trường. Chưa đủ log để kết luận toàn bộ QO-07 trên RC-1.
- Các tệp Phase 03 là bản lưu lịch sử. Dùng V3 thay cho kết luận của V2. Chưa tải lên Drive, chưa đổi quyền hoặc xác minh quyền của người chấm.

## Danh mục nguồn dùng trực tiếp

Đã kiểm tra 45 đường dẫn tệp mới trong cây Git fb477c6bc99b01771bd0ae94a1f3ff4086ff777f và đích liên kết trong PDF. Hai commit ứng dụng [RC-1](https://github.com/kannar04/LocalTour_Project/commit/c54de0676dc8337fdce42628f0df734f793ef953) và [sửa DEF-16](https://github.com/kannar04/LocalTour_Project/commit/b2547cdf39cb7045280198e8196e43f86ed50df3) đã được kiểm tra trên GitHub.

- [01_install_database.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/01_install_database.log)
- [02_php_lint.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/02_php_lint.log)
- [03_check_install.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/03_check_install.log)
- [04_postman_rc1.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/04_postman_rc1.log)
- [05_vnpay_callbacks_rc1.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/05_vnpay_callbacks_rc1.log)
- [06_selenium_smoke_rc1.log](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/06_selenium_smoke_rc1.log)
- [07_jmeter_rc1_500.jtl](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/07_jmeter_rc1_500.jtl)
- [sonarqube_rc1_gate_definition.json](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/sonarqube_rc1/sonarqube_rc1_gate_definition.json)
- [sonarqube_rc1_issues.json](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/sonarqube_rc1/sonarqube_rc1_issues.json)
- [sonarqube_rc1_measures.json](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/sonarqube_rc1/sonarqube_rc1_measures.json)
- [sonarqube_rc1_quality_gate.json](../../Change%20Log/05_Before_After_Evidence/rc1_c54de06_verification/sonarqube_rc1/sonarqube_rc1_quality_gate.json)
- [Defect_Register.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/QC%20-%20Ki%E1%BB%83m%20th%E1%BB%AD%2C%20l%E1%BB%97i%20v%C3%A0%20UAT/Defect_Register.xlsx)
- [Environment_and_Configuration_Register.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/QC%20-%20Ki%E1%BB%83m%20th%E1%BB%AD%2C%20l%E1%BB%97i%20v%C3%A0%20UAT/Environment_and_Configuration_Register.xlsx)
- [Test_Case_Catalog.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/QC%20-%20Ki%E1%BB%83m%20th%E1%BB%AD%2C%20l%E1%BB%97i%20v%C3%A0%20UAT/Test_Case_Catalog.xlsx)
- [Test_Execution_Register.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/QC%20-%20Ki%E1%BB%83m%20th%E1%BB%AD%2C%20l%E1%BB%97i%20v%C3%A0%20UAT/Test_Execution_Register.xlsx)
- [UAT_Reconciliation.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/QC%20-%20Ki%E1%BB%83m%20th%E1%BB%AD%2C%20l%E1%BB%97i%20v%C3%A0%20UAT/UAT_Reconciliation.xlsx)
- [RTM_Master.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/SQA%20-%20R%C3%A0%20so%C3%A1t%20v%C3%A0%20truy%20v%E1%BA%BFt/RTM_Master.xlsx)
- [Requirements_Baseline_and_Change_History.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/SQA%20-%20R%C3%A0%20so%C3%A1t%20v%C3%A0%20truy%20v%E1%BA%BFt/Requirements_Baseline_and_Change_History.xlsx)
- [Nonconformance_Register.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/%C4%90i%E1%BB%81u%20ph%E1%BB%91i%20v%C3%A0%20k%E1%BA%BF%20ho%E1%BA%A1ch/Nonconformance_Register.xlsx)
- [SQA_Review_Checklists.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/%C4%90i%E1%BB%81u%20ph%E1%BB%91i%20v%C3%A0%20k%E1%BA%BF%20ho%E1%BA%A1ch/SQA_Review_Checklists.xlsx)
- [SQA_Roles_and_Responsibilities.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/%C4%90i%E1%BB%81u%20ph%E1%BB%91i%20v%C3%A0%20k%E1%BA%BF%20ho%E1%BA%A1ch/SQA_Roles_and_Responsibilities.xlsx)
- [Corrective_and_Preventive_Action_Register.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/%C4%90%C3%A1nh%20gi%C3%A1%20v%C3%A0%20c%E1%BA%A3i%20ti%E1%BA%BFn/Corrective_and_Preventive_Action_Register.xlsx)
- [Root_Cause_Analysis.xlsx](../../Change%20Log/Phase%2003%20-%20Synced%20External%20Evidence%20Package/Drive_QAQC_Synced/Nh%C3%B3m03_QAQC/%C4%90%C3%A1nh%20gi%C3%A1%20v%C3%A0%20c%E1%BA%A3i%20ti%E1%BA%BFn/Root_Cause_Analysis.xlsx)
- [README.md](../../LocalTour_Project/README.md)
- [SRS v1.2](../../LocalTour_Project/docs/docs/SRS%20v1.2)
- [SQA_Plan.md](../../LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Plan.md)
- [SQA_Review_and_Audit_Plan.md](../../LocalTour_SQA_QC_Working/01_SQA_Planning/SQA_Review_and_Audit_Plan.md)
- [console.log](../../LocalTour_SQA_QC_Working/05_Evidence/automated-test-results/console.log)
- [tc069-database.log](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/tc069-database.log)
- [RESULTS.md](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/RESULTS.md)
- [L05_LT812948_after_vnpay.txt](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/logs/L05_LT812948_after_vnpay.txt)
- [L08_LT150806_cancel.txt](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/logs/L08_LT150806_cancel.txt)
- [L22_LT150806_hold_expired.txt](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-payment-sandbox/logs/L22_LT150806_hold_expired.txt)
- [RESULTS.md](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md)
- [RESULTS.md](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md)
- [representative_jmeter_summary.json](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_jmeter_summary.json)
- [representative_mixed_workload.jtl](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_mixed_workload.jtl)
- [s605_machine1_check_install.log](../../LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/s605_machine1_check_install.log)
- [Evidence_Reconciliation_2026-12-03.md](../../LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md)
- [V14_Closure_Triage_and_NFR_2026-12-03.md](../../LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md)
- [Nhóm01.docx](../../Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/B%C3%A1o%20c%C3%A1o%20cu%E1%BB%91i%20k%C3%AC/Nh%C3%B3m01.docx)
- [WPS + WPS TRACKER + EFFORT LOG (LOCAL_TOUR).xlsx](../../Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Excel_qu%E1%BA%A3n%20l%C3%AD/WPS%20%2B%20WPS%20TRACKER%20%2B%20EFFORT%20LOG%20%28LOCAL_TOUR%29.xlsx)
- [S6-04 Kế hoạch, checklist và kết quả UAT.xlsx](../../Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/LocalTour%20-%20T%C3%A0i%20li%E1%BB%87u%20d%E1%BB%B1%20%C3%A1n%20v%C3%A0%20minh%20ch%E1%BB%A9ng%20ki%E1%BB%83m%20th%E1%BB%AD/S6-04%20K%E1%BA%BF%20ho%E1%BA%A1ch%2C%20checklist%20v%C3%A0%20k%E1%BA%BFt%20qu%E1%BA%A3%20UAT.xlsx)
- [Sprint 7_Report.docx](../../Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Tu%E1%BA%A7n%207/Sprint%207_Report.docx)
- [LocalTour_WBS_QAQC.xlsx](../../outputs/localtour-wbs-20261209/LocalTour_WBS_QAQC.xlsx)

## SHA-256 của đầu ra

- [nhóm 3 - Revised V3.pdf](../../nh%C3%B3m%203%20-%20Revised%20V3.pdf) 0a3b19bef7c8e3115a1451c690784683118ba7d1c222ff7a2239ac828d946288
- [nhóm 3 - Revised V3.docx](../../nh%C3%B3m%203%20-%20Revised%20V3.docx) 24331cf0317c0a202a38d75fed510a3ddf4f9ae974ad3598c8a69aea3c700a8f
- [Response to Reviewer V3.pdf](../../Response%20to%20Reviewer%20V3.pdf) bfbcb459b102f88092be72cf1f125a6c6f6b31d63cb6f97e78a788df1394c601
- [Response to Reviewer V3.docx](../../Response%20to%20Reviewer%20V3.docx) d6ead83f687828de93a60e0fc483171dc5981f9e1a896cf4175a6341b87bddfd
