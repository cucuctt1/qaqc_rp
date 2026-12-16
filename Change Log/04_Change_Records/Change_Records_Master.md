# Hồ sơ Chi tiết các Thay đổi (`Change Records Master`)

- **Ngày chốt:** 16/12/2026 22:53
- **Báo cáo gốc (không chỉnh sửa):** `Nhóm03.docx` (84 trang, SHA-256: `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967`)
- **Báo cáo đã chỉnh sửa:** `nhóm 3 - Revised.docx` (109 trang, SHA-256: `8fec3fe6ab4ecabe60ee4edce5b00c8bac765c792b278164f238545c5236418f`)

## 1. Nhật ký Nội dung Đã Xóa / Thay thế (Deleted & Replaced Content Log)

| Mã CHG | Nội dung gốc bị xóa / thay thế | Vị trí gốc | Lý do xóa / thay thế |
|---|---|---|---|
| `CHG-007` | Tham chiếu rời rạc `c3859d5` kèm trộn lẫn các bản build khác nhau | Ch. 1, Mục 1.4, tr. 15 | Thay bằng xác lập phiên bản ứng viên phát hành duy nhất `RC-1 (c54de06)` theo `FB-003.1`. |
| `CHG-010` | Nhận định `Quality Gate hiển thị OK/Passed` dù chưa có điều kiện đánh giá | Ch. 3, Mục 3.2.3, tr. 28 & Bảng 4.4, tr. 41 | Thay bằng kết quả quét lại trực tiếp trên `RC-1` với cổng tùy chỉnh `LocalTour_SQA_Gate` (trạng thái thô `FAILED`, 2/6 OK, 4/6 ERROR, 0 lỗi PHP) theo `FB-005.1`. |
| `CHG-013` | Ghi nhận `70/71` tệp khớp hash mà chưa xử lý dứt điểm tệp lệch `DEV-EV-R1-008` | Ch. 3, Mục 3.3.3, tr. 35 | Lập ngoại lệ chính thức `EXC-HASH-001` và loại bỏ hoàn toàn `DEV-EV-R1-008` khỏi mọi căn cứ kết luận theo `FB-005.4`. |
| `CHG-014` | Phép cộng gộp `cả 33/33 lỗi đã được sửa và kiểm tra lại đạt` | Ch. 4, Mục 4.5.2, tr. 51 | Xóa bỏ hoàn toàn con số gộp `33/33`; tách triệt để `21` lỗi thực tế (`DEF-01`–`21`) khỏi `12` lỗi diễn tập huấn luyện (`TRN-DEF-001`–`012`) theo `FB-005.5`. |

## 2. Chi tiết 15 Nhóm Thay đổi Trọng yếu (`CHG-001` – `CHG-019`)

### CHG-007 — Liên kết: FB-003.1, FB-003.5
- **Vị trí gốc:** Ch. 1, Mục 1.4, tr. 15
- **Vị trí sau chỉnh sửa:** Ch. 1, Mục 1.4, tr. 18
- **Tóm tắt thay đổi:** Xác lập phiên bản ứng viên phát hành duy nhất RC-1 (commit c54de06) thay vì tham chiếu rời rạc nhiều commit.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu phản biện II.3 về việc xác định một đối tượng đánh giá thống nhất bằng Commit SHA và không gộp kết quả từ nhiều build.
- **Nội dung trước khi sửa (Before):** 	Nhóm đối chiếu SRS v1.2, danh mục kiểm thử, mã nguồn và dữ liệu. Baseline mã nguồn phục vụ rà soát là c3859d5. Các lượt trên bản huấn luyện (bản legacy b6e648c được cố ý cài lỗi để thực hành kiểm thử, bản đã sửa 5fb5ba6) và site demo được ghi riêng theo build, môi trường và thời điểm (Nhóm LocalTour, 2026m, 2026n, 2026s).
- **Nội dung sau khi sửa (After):** 	Nhóm đối chiếu SRS v1.2, danh mục kiểm thử, mã nguồn và dữ liệu trên một phiên bản ứng viên phát hành duy nhất được xác lập là RC-1 (nhánh main, Git Commit SHA c54de06, ngày 02/12/2026). Đối chiếu git diff xác nhận RC-1 (c54de06) trùng khớp 100% mã nguồn PHP với bản triển khai demo Alwaysdata (bc503d7) và chỉ khác bản tham chiếu cũ c3859d5 ở 02 dòng HTML tĩnh hiển thị email liên hệ tại register.php và host/login.php. Các lượt thực nghiệm lịch sử
- **Minh chứng hỗ trợ:** git diff c3859d5..c54de06 & bc503d7..c54de06 tại D:\dan\LocalTour_Project
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-004 — Liên kết: FB-002.5, FB-003.4, FB-005.1, FB-005.2
- **Vị trí gốc:** Ch. 2, Mục 2.1 (Bảng 2.1), tr. 17–18
- **Vị trí sau chỉnh sửa:** Ch. 2, Mục 2.1 (Bảng 2.1), tr. 20–22
- **Tóm tắt thay đổi:** Siết chặt kết luận QO-02 (45,90% Must Đạt, Chưa đạt) và đồng bộ QO-04, QO-07 với kết quả đo trực tiếp trên RC-1 (c54de06).
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.2.5, II.3.4, II.5.1 và II.5.2 về tính trung thực và đồng bộ phiên bản.
- **Nội dung trước khi sửa (Before):** QO-02: PCG 19/11: 28/64 Đạt, 32 Một phần, 2 Không đạt, 2 Bị chặn. Nhóm sửa lỗi 20-21/11, PCG chưa chạy lại. | QO-04: Local 28/10: median 334 ms, demo 24/11: /tours median 1.374 ms, chi tiết 238-801 ms. Bổ sung 03/12: TC-42 đạt 20/20 mẫu, JMeter cục bộ 500 mẫu, 0% lỗi, p95 486 ms. Chưa đo tải trên hosting. | QO-07: 02/12: 0/182 lỗi cú pháp, 19/19 unit/static Pass, 1 DB integration Skip. Chưa có line coverage.
- **Nội dung sau khi sửa (After):** QO-02: Chưa đạt: PCG 19/11 ghi nhận 28/61 ca Must đạt trọn vẹn (45,90%), còn 36 ca chưa xác nhận (29 Must Một phần, 2 Must Không đạt, 2 Must Bị chặn và 3 Should Một phần). Nhóm đã sửa lỗi và kiểm tra lại nội bộ trên RC-1 (c54de06), nhưng PCG chưa chạy lại UAT độc lập nên chưa thể thay thế bằng kết quả nội bộ. | QO-04: Đạt trong phạm vi cục bộ: TC-42 tắt cache đạt 20/20 mẫu (< 3.000 ms, cực đại 1.757,1 ms). JMeter tải hỗn hợp 500 mẫu (20 VU) chạy 
- **Minh chứng hỗ trợ:** UAT_Reconciliation.xlsx; RC1_Verification_Summary.json; sonarqube_rc1_quality_gate.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-001 — Liên kết: FB-001.1, FB-001.2, FB-001.3, FB-001.4, FB-001.5, FB-001.6, FB-007.2
- **Vị trí gốc:** Ch. 2, Mục 2.3 (Bảng 2.3), tr. 21
- **Vị trí sau chỉnh sửa:** Ch. 2, Mục 2.3 (Hình 2.1, Bảng 2.4, Bảng 2.5), tr. 25–29
- **Tóm tắt thay đổi:** Làm rõ bản chất SQA/QC xuyên suốt vòng đời Sprint 1–7, định nghĩa cổng G1–G5, phân tách 3 tầng và cơ chế độc lập vai trò.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.1.1–II.1.6 và II.7.2, khắc phục việc Mục 2.3 quá ngắn và thiếu minh họa quy trình vòng đời.
- **Nội dung trước khi sửa (Before):** 	Phân công người thực hiện, người rà soát và hồ sơ đầu ra cho từng hoạt động. Kiểm tra checklist theo phạm vi, ghi sai lệch vào sổ quản lý điểm không phù hợp và lưu quyết định cùng phiên bản tài liệu. Kế hoạch SQA được lập bổ sung sau giai đoạn phát triển, nên các hoạt động đã thực hiện phải đối chiếu với dấu vết trong hồ sơ (Nhóm LocalTour, 2026e, 2026q, 2026v).
- **Nội dung sau khi sửa (After):** Mở rộng Mục 2.3 với Hình 2.1 (Sơ đồ SQA/QC & Quality Gates G1–G5), Bảng 2.4 (Ánh xạ Sprint 1–7 theo 3 tầng) và Bảng 2.5 (Tính độc lập tương đối của 5 vai trò).
- **Minh chứng hỗ trợ:** Nhóm01.docx (Sprint 1–7); SQA_Roles_and_Responsibilities.xlsx; fig_sqa_lifecycle_gates.png
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-015 — Liên kết: FB-006.1
- **Vị trí gốc:** Ch. 2, Mục 2.5, tr. 23
- **Vị trí sau chỉnh sửa:** Ch. 2, Mục 2.5 (Bảng 2.7, Bảng 2.8), tr. 31–34
- **Tóm tắt thay đổi:** Bổ sung hệ thống Software Quality Metrics tách biệt Process Metrics và Product Metrics.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.6.1 và Mục tiêu F (Chương 6 đề cương học phần).
- **Nội dung trước khi sửa (Before):** 	Theo dõi độ bao phủ thiết kế từ RTM, kết quả thực thi từ sổ ca và tình trạng lỗi từ sổ quản lý. Mỗi báo cáo ghi mẫu số, phiên bản, môi trường và trạng thái Pass, Fail, Blocked hoặc Skipped. Khi dữ liệu chưa đủ điều kiện, giữ nguyên trạng thái và nêu bằng chứng còn thiếu (Nhóm LocalTour, 2026x, 2026ac, 2026ah).
- **Nội dung sau khi sửa (After):** Mở rộng Mục 2.5 với Bảng 2.7 (05 Process Metrics) và Bảng 2.8 (06 Product Metrics) có đầy đủ 6 thuộc tính đo lường.
- **Minh chứng hỗ trợ:** RTM_Master.xlsx; Defect_Register.xlsx; UAT_Reconciliation.xlsx; RC1_Verification_Summary.json; sonarqube_rc1_measures.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-002 — Liên kết: FB-001.1, FB-001.5, FB-001.6
- **Vị trí gốc:** Ch. 3, Mục 3.1, tr. 24
- **Vị trí sau chỉnh sửa:** Ch. 3, Mục 3.1, tr. 35
- **Tóm tắt thay đổi:** Làm rõ vai trò kiểm toán hồi tố của SQA Plan v1.0 và phân tách rạch ròi với các kiểm soát đã chạy trong Sprint 1–7.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.1.5 và II.1.6, không hồi tố minh chứng.
- **Nội dung trước khi sửa (Before):** 	Nhóm đối chiếu SRS v1.2, bản tham chiếu c3859d5 và hồ sơ SQA hồi tố. Kế hoạch SQA (phiên bản 1.0, ngày 02/12/2026) đặt ba mục tiêu: truy vết hai chiều từ SRS đến UAT, ngăn lỗi lặp lại ở phân quyền, bảo mật, múi giờ và tài liệu, và tách riêng kết quả xác minh, xác nhận và nghiệm thu. Hoạt động gồm rà soát yêu cầu, thiết kế, mã, dữ liệu và các hồ sơ kiểm thử. Chỉ ghi nhận hoạt động có căn cứ từ biên bản, sổ theo dõi hoặc kết quả thực thi (Nhóm Loc
- **Nội dung sau khi sửa (After):** 	Nhóm đối chiếu SRS v1.2, phiên bản ứng viên phát hành RC-1 (c54de06) và toàn bộ hồ sơ lịch sử từ Sprint 1–7. Kế hoạch SQA v1.0 (lập hồi tố ngày 02/12/2026) không được xem là công cụ kiểm soát chủ động trong Sprint 1–6, mà đóng vai trò khung kiểm toán cấu trúc nhằm truy vết hai chiều từ SRS đến UAT, rà soát nguyên nhân lỗi lặp lại và chuẩn hóa hồ sơ bàn giao. Các hoạt động thực sự đã vận hành trong Sprint 1–7 (như checklist QC Sprint 3, biên bản 
- **Minh chứng hỗ trợ:** SQA_Plan.md; BaoCao_Sprint3_LocalTour.docx; Biên bản M3 29/10/2026
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-010 — Liên kết: FB-005.1
- **Vị trí gốc:** Ch. 3, Mục 3.2.3, tr. 28
- **Vị trí sau chỉnh sửa:** Ch. 3, Mục 3.2.3 (Hình 3.2), tr. 38–40
- **Tóm tắt thay đổi:** Thiết lập Quality Gate tùy chỉnh LocalTour_SQA_Gate có 6 điều kiện ngưỡng, quét lại trực tiếp trên RC-1 (c54de06) và báo cáo trung thực trạng thái thô FAILED (ERROR) kèm Hình 3.2.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.5.1 loại bỏ kết luận dựa trên Quality Gate trống điều kiện.
- **Nội dung trước khi sửa (Before):** 	SonarQube ghi khác biệt trước và sau sửa với lỗi php:S1764. Quality Gate hiển thị OK nhưng chưa cấu hình điều kiện đánh giá. Hồ sơ triage phân loại 8 cảnh báo còn lại. Đồ thị apiAvailability ở Hình 3.1 có 19 nút và 25 cung, nên độ phức tạp chu trình V(G) = 25 − 19 + 2 = 8. Đồ thị minh họa cách nhóm rà nhánh xử lý khi kiểm tra sức chứa (McCabe, 1976; Nguyễn, n.d.). Xem thêm hồ sơ rà soát (Nhóm LocalTour, 2026t, 2026aa).
- **Nội dung sau khi sửa (After):** 	Ở lượt quét vòng 1 trên nhánh huấn luyện, SonarQube ghi nhận việc khắc phục lỗi php:S1764 nhưng Quality Gate mặc định không cấu hình điều kiện đánh giá nên trạng thái Passed khi đó không đủ giá trị chứng minh chất lượng mã nguồn. Khắc phục điểm yếu này, ngày 16/12/2026 nhóm đã thiết lập Quality Gate tùy chỉnh mang tên LocalTour_SQA_Gate gồm 06 điều kiện ngưỡng rõ ràng trên toàn bộ mã nguồn (Overall Code) và thực hiện phân tích trực tiếp trên phi
- **Minh chứng hỗ trợ:** sonarqube_rc1_quality_gate.json; sonarqube_rc1_measures.json; sonarqube_rc1_issues.json; fig_sonarqube_rc1_gate.png
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-008 — Liên kết: FB-003.1, FB-003.2, FB-003.3, FB-003.4, FB-003.5
- **Vị trí gốc:** Ch. 3, Mục 3.2.5 (Bảng 3.7), tr. 31
- **Vị trí sau chỉnh sửa:** Ch. 3, Mục 3.2.5 (Bảng 3.7), tr. 43
- **Tóm tắt thay đổi:** Chốt RC-1 (c54de06) làm phiên bản duy nhất trong Bảng 3.7, đồng bộ toàn bộ kết quả chạy lại ngày 16/12/2026 và cô lập nhánh huấn luyện.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.3.1–II.3.5 không gộp kết quả từ nhiều build khác nhau.
- **Nội dung trước khi sửa (Before):** 	Về kiểm soát thay đổi, hồ sơ có phê duyệt CR1 ngày 25/10, nhật ký thay đổi CHG-01 đến CHG-04 và nhật ký quyết định DEC-01 đến DEC-04, nhưng nhật ký không có cột người duyệt và dự án không có hội đồng kiểm soát thay đổi (CCB). Về quản lý cấu hình, kiểm kê baseline ngày 02/12 xác định kho mã c3859d5 (399 tệp), còn bản nghiệm thu chưa được chốt bằng SHA hoặc tag (Nhóm LocalTour, 2026y). Nhật ký thay đổi chưa ghi đủ một số điều chỉnh sau ngày 02/12.
- **Nội dung sau khi sửa (After):** 	Để tránh tổng hợp kết quả đạt từ nhiều phiên bản khác nhau cho một kết luận duy nhất, báo cáo chốt RC-1 (commit c54de06) làm đối tượng đánh giá trung tâm. Các bằng chứng chạy trên site demo Alwaysdata (bc503d7, như lượt IPN thật PAY-L9 ngày 03/12) chỉ được dùng bổ sung vì đã chứng minh bằng git diff rằng cây mã nguồn PHP của bc503d7 trùng khớp tuyệt đối với c54de06, trong khi các lượt trên nhánh huấn luyện (b6e648c và 5fb5ba6) được cô lập hoàn t
- **Minh chứng hỗ trợ:** git diff bc503d7..c54de06; RC1_Verification_Summary.json; 04_postman_rc1.log; 05_vnpay_callbacks_rc1.log; 07_jmeter_rc1_500.jtl
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-009 — Liên kết: FB-004.1, FB-004.2, FB-004.3, FB-004.4, FB-004.5, FB-004.6, FB-004.7
- **Vị trí gốc:** Ch. 3, cuối Mục 3.2.5 (3 câu), tr. 31
- **Vị trí sau chỉnh sửa:** Ch. 3, Mục 3.2.6 mới (Bảng 3.8), tr. 44–45
- **Tóm tắt thay đổi:** Hoàn thiện đầy đủ nội dung Quản lý cấu hình phần mềm (SCM) theo Mục tiêu E và Chương 5 đề cương.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.4.1–II.4.7.
- **Nội dung trước khi sửa (Before):** Trong bản gốc, SCM chỉ gồm 3 câu ngắn ở cuối Mục 3.2.5.
- **Nội dung sau khi sửa (After):** Bổ sung tiểu mục riêng 3.2.6 và Bảng 3.8 trình bày đủ 07 thành phần SCM ánh xạ vào CR1/CR2, README, RTM, S6-05 và NC-01–NC-04.
- **Minh chứng hỗ trợ:** 00_Baseline_Inventory.xlsx; 02_Cross_Document_Consistency.xlsx; 03_Change_Log.xlsx; Nonconformance_Register.xlsx
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-013 — Liên kết: FB-005.4
- **Vị trí gốc:** Ch. 3, Mục 3.3.3, tr. 35
- **Vị trí sau chỉnh sửa:** Ch. 3, Mục 3.3.3, tr. 49–50
- **Tóm tắt thay đổi:** Giám định tệp DEV-EV-R1-008, lập ngoại lệ EXC-HASH-001 và loại bỏ hoàn toàn khỏi mọi căn cứ kết luận.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.5.4 xử lý minh chứng lệch SHA-256 một cách minh bạch và nghiêm ngặt.
- **Nội dung trước khi sửa (Before):** 	Nhìn chung, hoạt động SQA trên LocalTour hiệu quả ở phần truy vết và kiểm chứng kỹ thuật: 46/46 mã yêu cầu có ca kiểm thử thiết kế sau khi sửa công thức RTM, 7/10 mục rà soát phù hợp, mỗi nhóm lượt chạy gắn với một bản build cụ thể và 70/71 tệp bằng chứng có chỉ mục khớp hash SHA-256 (46/46 tệp của QA, 24/25 tệp của developer) (Nhóm LocalTour, 2026s). Hồ sơ chưa ghi nhận phiên rà soát có danh sách người tham dự và phê duyệt. Kế hoạch SQA được lậ
- **Nội dung sau khi sửa (After):** 	Nhìn chung, hoạt động SQA trên LocalTour đạt hiệu quả rõ ở phần truy vết thiết kế và kiểm chứng kỹ thuật trên RC-1 (c54de06): 46/46 mã yêu cầu có ca kiểm thử thiết kế sau khi sửa công thức RTM, 7/10 mục rà soát phù hợp và 70/70 tệp bằng chứng hợp lệ khớp mã băm SHA-256 (46/46 tệp của QA và 24/24 tệp hợp lệ của developer). Riêng tệp DEV-EV-R1-008 (before_jmeter_console.log, 569 byte) bị lệch mã băm (SHA-256 thực tế 95345c91... so với chỉ mục 6324
- **Minh chứng hỗ trợ:** before_jmeter_console.log (569 bytes, SHA-256 95345c9102ceba8093917ae78a9bebbf07a92b0c621803ca47548f6a19552170)
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-011 — Liên kết: FB-005.2, FB-005.3, FB-003.2, FB-003.3
- **Vị trí gốc:** Ch. 4, Mục 4.1–4.2 (Bảng 4.1, 4.4), tr. 36–42
- **Vị trí sau chỉnh sửa:** Ch. 4, Mục 4.1–4.2 (Bảng 4.1, 4.3, 4.5), tr. 51–59
- **Tóm tắt thay đổi:** Đồng bộ kết quả JMeter, Postman, Selenium và SonarQube trực tiếp lên RC-1 (c54de06) với phạm vi và giới hạn chặt chẽ.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.5.1, II.5.2, II.5.3 và II.3.2–3.3.
- **Nội dung trước khi sửa (Before):** 	Nhóm chức năng khách hàng và danh mục tour gồm 16 ca chuẩn (TC-01 đến TC-04, TC-15, TC-16 và TC-30 đến TC-39), cả 16/16 ca đều đạt tại kỳ đối soát ngày 03/12/2026. Postman CLI ghi 20/29 điểm kiểm tra đạt ở bản ban đầu và 29/29 ở lượt sau sửa. Mẫu số này là số điểm kiểm tra, được ghi riêng với số ca baseline (Nhóm LocalTour, 2026s, 2026ah). Xem minh chứng công cụ tại Phụ lục D. || 	Cả 10 ca phi chức năng (TC-40 đến TC-49) đều đạt tại kỳ đối soát 
- **Nội dung sau khi sửa (After):** Bổ sung ENV-RC1-VERIFY vào Bảng 4.1, Bảng 4.3 đồng bộ Postman/Selenium/VNPay trên RC-1, cập nhật JMeter 500 mẫu trên RC-1 kèm giới hạn không suy rộng ra hosting, và cập nhật SonarQube FAILED thô.
- **Minh chứng hỗ trợ:** 04_postman_rc1.log; 05_vnpay_callbacks_rc1.log; 06_selenium_smoke_rc1.log; 07_jmeter_rc1_500.jtl; sonarqube_rc1_quality_gate.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-014 — Liên kết: FB-005.5, FB-002.4
- **Vị trí gốc:** Ch. 4, Mục 4.3.1, 4.3.2, 4.5.2 (gộp 33/33), tr. 43–45, 51
- **Vị trí sau chỉnh sửa:** Ch. 4, Mục 4.3.1, 4.3.2, 4.5.2 (Bảng 4.6, 4.7), tr. 60–63, 71
- **Tóm tắt thay đổi:** Đáp ứng yêu cầu II.5.5 và II.2.4.
- **Lý do chỉnh sửa:** Bảo đảm số liệu khiếm khuyết phản ánh đúng thực trạng sản phẩm, không bị pha trộn bởi lỗi cố ý cài đặt.
- **Nội dung trước khi sửa (Before):** 	Mức độ nghiêm trọng phản ánh tác động, còn độ ưu tiên phản ánh thứ tự xử lý. Theo dõi riêng lỗi lịch sử và lỗi huấn luyện để mỗi bộ giữ đúng mẫu số và phạm vi xác nhận. || 	Theo sổ Defect_Register.xlsx và hồ sơ chu kỳ kiểm thử hai vòng, tổng số lỗi ghi nhận là 21 lỗi lịch sử dự án (DEF-01 đến DEF-21) và 12 lỗi huấn luyện trên bản legacy cài lỗi (TRN-DEF-001 đến TRN-DEF-012). Ở phạm vi nội bộ, cả 33/33 lỗi đã được sửa và kiểm tra lại đạt, không c
- **Nội dung sau khi sửa (After):** Xóa bỏ hoàn toàn phép cộng gộp 33/33, tách triệt để 21 lỗi thực tế (DEF-01–21) khỏi 12 lỗi diễn tập (TRN-DEF-001–012) và bổ sung Bảng 4.7 phân biệt Retesting, Regression và UAT.
- **Minh chứng hỗ trợ:** Defect_Register.xlsx; TRN-DEF-001..012; RC1_Verification_Summary.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-006 — Liên kết: FB-002.1, FB-002.2, FB-002.3, FB-002.6
- **Vị trí gốc:** Ch. 4, Mục 4.4 & 4.5.1, tr. 49–50
- **Vị trí sau chỉnh sửa:** Ch. 4, Mục 4.4 & 4.5.1 (Bảng 4.10, 4.11), tr. 67–71
- **Tóm tắt thay đổi:** Đồng bộ kiểm thử nội bộ với nghiệm thu độc lập UAT và làm rõ trạng thái 36 ca UAT chưa đạt trọn vẹn.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.2.1, II.2.2, II.2.3 và II.2.6.
- **Nội dung trước khi sửa (Before):** 	Phiên UAT của PCG ngày 19/11/2026 ghi 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn trên 64 kịch bản. Nhận xét của PCG về luồng thao tác là cơ sở đóng TC-40 ở mức Đạt, với giới hạn là chưa có phiên quan sát riêng có người điều phối và bấm giờ. Ba lỗi DEF-17, DEF-18 và DEF-19 đã được sửa và kiểm tra lại nội bộ ngày 21/11. Kết quả kiểm tra lại nội bộ và xác nhận của PCG được theo dõi riêng. Bảng B.1 lưu các mã ca theo trạng thái (Nhóm LocalTour, 2
- **Nội dung sau khi sửa (After):** Mở rộng Mục 4.4 với Bảng 4.10 đối chiếu trọn vẹn 11 nhóm (FR/US ↔ TC-01–49 ↔ UAT-01–64), giải trình chi tiết 36 ca chưa xác nhận (33 Must, 3 Should), bổ sung kết quả chạy lại trên RC-1 và giữ nguyên giới hạn QO-02.
- **Minh chứng hỗ trợ:** UAT_Reconciliation.xlsx; RTM_Master.xlsx; RC1_Verification_Summary.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-016 — Liên kết: FB-006.2, FB-007.1
- **Vị trí gốc:** Ch. 5, Mục 5.1, tr. 53–56
- **Vị trí sau chỉnh sửa:** Ch. 5, Mục 5.1, 5.1.1 & 5.1.2 (Bảng 5.3–5.5), tr. 73–80
- **Tóm tắt thay đổi:** Hoàn thiện yêu cầu về Chi phí chất lượng (CoQ) và Tiêu chuẩn quản lý chất lượng quy trình (CMMI, ISO 9000-3).
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.6.2 và II.7.1 (Mục tiêu F, G, H, I của đề cương học phần).
- **Nội dung trước khi sửa (Before):** Bản gốc Chương 5 chưa có phân tích Cost of Quality (CoQ) và chưa có bảng ánh xạ CMMI / ISO 9000-3.
- **Nội dung sau khi sửa (After):** Bổ sung Mục 5.1.1 (Bảng 5.3, Bảng 5.4 phân tích CoQ 4 thành phần & 4 tình huống LocalTour) và Mục 5.1.2 (Bảng 5.5 ánh xạ 7 vùng quy trình CMMI & ISO 9000-3).
- **Minh chứng hỗ trợ:** Nhóm01.docx (Effort Log 190h/202,2h); LocalTour_WBS_QAQC.xlsx (51h); Galin (2004); CMMI v2.0; ISO/IEC 90003:2018
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-019 — Liên kết: FB-007.3, FB-007.4, FB-007.5
- **Vị trí gốc:** Ch. 5, Mục 5.2 & 5.3, tr. 57–60
- **Vị trí sau chỉnh sửa:** Ch. 5, Mục 5.2.1 & 5.3 (Bảng 5.6, 5.7), tr. 81–85
- **Tóm tắt thay đổi:** Hoàn thiện RCA/CAPA với tình huống cải tiến khép kín và phân biệt rõ hiệu lực thực tế của từng giải pháp.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu II.7.3, II.7.4 và II.7.5.
- **Nội dung trước khi sửa (Before):** Bản gốc chỉ mô tả ngắn gọn RCA theo đoạn văn và chưa tách rõ giải pháp đã kiểm chứng hiệu quả với giải pháp đề xuất.
- **Nội dung sau khi sửa (After):** Bổ sung Mục 5.2.1 và Bảng 5.6 (Chu trình cải tiến khép kín 5 bước DEF-16/RCA-02/CAPA-02 với 5-Whys) và gắn nhãn phân tầng [Đã kiểm chứng hiệu quả] / [Đang triển khai] / [Đề xuất chưa triển khai] trong Bảng 5.7.
- **Minh chứng hỗ trợ:** Root_Cause_Analysis.xlsx; CAPA_Register.xlsx; git commit b2547cd; RC1_Verification_Summary.json
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

### CHG-017 — Liên kết: FB-002.5, FB-003.5, FB-005.1, FB-005.4, FB-007.1
- **Vị trí gốc:** Kết luận, Tài liệu tham khảo, Phụ lục D, tr. 65–67, 72
- **Vị trí sau chỉnh sửa:** Kết luận, Tài liệu tham khảo, Phụ lục D, tr. 90–92, 97
- **Tóm tắt thay đổi:** Bảo đảm tính nhất quán xuyên suốt từ Chương 1 đến Kết luận, Tài liệu tham khảo và Phụ lục.
- **Lý do chỉnh sửa:** Đáp ứng yêu cầu kiểm soát tính nhất quán tổng thể và trích dẫn học thuật chuẩn mực.
- **Nội dung trước khi sửa (Before):** 	Đồ án đã thực hiện việc đánh giá và kiểm soát chất lượng phần mềm LocalTour trên cơ sở yêu cầu SRS v1.2, các mục tiêu chất lượng QO-01 đến QO-07, bộ ca kiểm thử, sổ quản lý lỗi, kết quả kiểm thử bổ sung và hồ sơ kiểm toán tài liệu. Qua quá trình đối chiếu, hệ thống đã thể hiện mức độ hoàn thiện đáng kể ở các khía cạnh chức năng, bảo mật cơ bản, toàn vẹn dữ liệu, hiệu năng cục bộ, khả năng cài đặt và khả năng bảo trì. Cụ thể, 36/36 yêu cầu chức n
- **Nội dung sau khi sửa (After):** Đồng bộ Kết luận với RC-1 (c54de06), QO-02 Chưa đạt, SonarQube LocalTour_SQA_Gate, EXC-HASH-001; bổ sung 06 tài liệu tham khảo chuẩn APA 7 (CMMI, Galin 2004, IEEE 730/828, ISO/IEC 25010, ISO/IEC 90003) và ghi chú tách biệt minh chứng tại Phụ lục D.
- **Minh chứng hỗ trợ:** RC1_Verification_Summary.json; sonarqube_rc1_quality_gate.json; IEEE/ISO/CMMI standards
- **Phương pháp xác minh:** Đối chiếu văn bản tô vàng `#FFFF00`, cập nhật mục lục qua Word COM, kiểm tra thị giác trên PDF/PNG.
- **Trạng thái:** Đã hoàn tất & Xác minh

