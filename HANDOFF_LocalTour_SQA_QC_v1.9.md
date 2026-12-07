# Handoff LocalTour QA/QC v1.9

Ngày 03/12/2026, giờ Việt Nam. Nhánh `test_1`, nối tiếp `9368d3e` ([Handoff v1.8](HANDOFF_LocalTour_SQA_QC_v1.8.md)). Người cập nhật: Nguyễn Tuấn Khôi. Bản này:

- đối chiếu hồ sơ QA/QC với báo cáo cuối kỳ và Drive của học phần Quản lý dự án;
- đóng `TC-40`;
- thêm kết quả S6-05 của Máy 3.

**Trạng thái hiện tại.**

- Baseline: **49 Pass, 0 Một phần, 0 Chưa xác lập**.
- `TC-40`: Pass theo phiên UAT độc lập của PCG ngày 19/11.
- S6-05: Máy 3 chạy đủ B01–B19 ngày 03/12, gồm 18 Đạt, 0 Không đạt và 1 Bỏ qua (bước tùy chọn).
- Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu**. Còn hai việc: PCG chạy lại 36 ca và ký S6-04, và S6-05 Máy 2.

## 1. Nguyên tắc đối chiếu với học phần Quản lý dự án

- **Báo cáo cuối kỳ là hồ sơ chính thức của học phần Quản lý dự án.** Học phần đã đóng và không thêm tiến độ mới. Drive của học phần không được ghi nhiều hơn báo cáo: chỗ nào Drive đi trước thì sửa cho khớp.
- **Hồ sơ QA/QC là bản cải tiến sau học phần Quản lý dự án.** Hồ sơ này được ghi kết quả mới hơn (đi trước) nhưng không được thấp hơn kết quả đã ghi ở Quản lý dự án (đi sau). Mọi thay đổi mới, như IPN, kiểm thử tự động hay S6-05, chỉ ghi ở hồ sơ QA/QC.
- Khi trích tài liệu của học phần Quản lý dự án, ghi rõ đó là trạng thái lúc học phần kết thúc.

## 2. Kết quả đối chiếu

Chi tiết ở các dòng `CON-12` đến `CON-20` của [Sổ nhất quán](LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx).

| Chủ đề | Báo cáo Quản lý dự án | Drive Quản lý dự án | Hồ sơ QA/QC | Xử lý |
| --- | --- | --- | --- | --- |
| TC-01–TC-49 (`CON-12`) | Not Run | 49/49 Pass (cập nhật 02/12) | 49/49 Pass | Drive đi trước báo cáo. Khôi sửa 8 câu trong báo cáo; Drive giữ nguyên. |
| UAT sau bản sửa (`CON-13`) | PCG 28/64 Đạt; PCG chưa chạy lại | T-6 64/64 Pass (nội bộ 20–21/11) | 28/64 PCG; 36 ca chờ PCG | Khôi thêm vào Bảng 6.6 của báo cáo dòng "Sau bản sửa, 20–21/11". Kết quả nội bộ không thay kết quả PCG. |
| TC-40 (`CON-14`) | Not Run | Pass | Trước bản này: Chưa xác lập | QA/QC đi sau. Đã sửa: Pass theo phiên PCG 19/11. |
| IPN VNPAY (`CON-15`) | Chưa xác minh | Chưa xác minh | Đã xác minh 03/12 (`BLK-06` đóng) | QA/QC đi trước, hợp lệ. Không sửa báo cáo Quản lý dự án. |
| Kiểm thử tự động, tải (`CON-16`) | Chưa có | Chưa có | Có script, JMeter 500 mẫu, SonarQube | QA/QC đi trước, hợp lệ. |
| UAT của PCG (`CON-17`) | 28/64 Đạt | 28/64 Đạt; S6-04 mục 8–9 trống | 28/64 Đạt | Khớp. |
| S6-05 (`CON-18`) | Có ghi nhận hoàn thành, không lưu thông số máy | Để trống | Máy 3 đủ B01–B19; Máy 1 có log cài sạch | QA/QC đi trước, hợp lệ. Drive giữ trống. |
| Phê duyệt CR2 (`CON-19`) | Thiếu minh chứng | — | Thiếu minh chứng (`NC-01`) | Khớp; vẫn mở. |
| Danh sách thành viên (`CON-20`) | 5 thành viên | — | 5 họ tên, MSSV | Khớp. |

## 3. Đã làm trong lượt này

| Việc | Kết quả |
| --- | --- |
| `TC-40` | [Phiếu quan sát](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md) điền theo phiên UAT độc lập của PCG ngày 19/11, kèm các nội dung sau. **Hoàn thành ba tác vụ.** Xem, tìm và đặt tour. **Nhận xét của PCG.** Luồng hợp lý. **Ba điểm vướng đã sửa.** DEF-17, DEF-18 và DEF-19 được sửa và kiểm tra lại ngày 21/11. **Giới hạn.** Ghi rõ trong phiếu: phiên này không có người điều phối và không có số liệu thời gian. **Đã cập nhật.** Catalog (`M43`, `N43`), register `Baseline_Reconciliation` (dòng 41), RTM (`L59`), Evidence Reconciliation, P0 Follow-up, V14, Master Plan, Quality Evaluation Report và Draft Chapters 03–05. |
| S6-05 Máy 3 | **Máy và bản thử.** Clone `main` `c54de06` lúc 19:51 ngày 03/12 trên PC Windows 10 Pro 22H2, XAMPP 8.2.12, database thử `db_localtour_s605`. **Kết quả.** B01–B19: 18 Đạt, 0 Không đạt, 1 Bỏ qua (B18, khóa thanh toán tùy chọn). `check_install.php`: 18 OK, 2 cảnh báo, 0 lỗi. Thời gian cài khoảng 1 phút. B10–B16 chạy bằng script điều khiển Chrome 157, mỗi bước có ảnh chụp. **Hồ sơ.** [Kết quả, log và ảnh](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may3/RESULTS.md). Cột Máy 3 trong [biên bản S6-05](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md) đã sửa theo máy thử thật; bản 02/12 ghi Laptop, Windows 11, Documents. **Đã cập nhật.** Open Gaps (`D5`), Report Readiness (`CHK-21` thành Một phần), Quality Objectives (`QO-06`), Nonconformance (`NC-03` thành In Progress), Installation Report và V14. |
| Đối chiếu Quản lý dự án | Thêm `CON-12` đến `CON-20` vào Sổ nhất quán (mục 2). |

Ảnh và log chỉ có dữ liệu thử: khách thử "Khách Thử Máy Ba", số điện thoại giả và khách mẫu của bộ seed. Mật khẩu admin của máy thử không ghi vào log.

## 4. Cần sửa trong báo cáo Word

**Đã sửa ngày 03/12.** Khôi sửa [báo cáo Word v1.6](Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx) theo bảng dưới (gộp cả mục 2 của v1.8). Ngoài bảng còn có các sửa sau. **4.3.** Thêm "đợt v1.9 bổ sung TC-40 và S6-05 Máy #3". **5.1.** Cột phụ trách của dòng UAT thành "QA và PCG". **5.3.** Cuối kết luận trích thêm [31] [32]. **Tài liệu tham khảo.** Thêm [32] (RESULTS Máy 3) và [33] (Sổ nhất quán). File vẫn 30 trang và các đề mục không đổi trang, nên mục lục còn đúng.

- Năm chỗ về `BLK-06` ở [mục 2 của v1.8](HANDOFF_LocalTour_SQA_QC_v1.8.md#2-cần-sửa-trong-báo-cáo-word) đã được sửa cùng lượt này.
- Dòng 3.2 Tính phù hợp chức năng, dòng 5.1 và kết luận 5.3 dùng câu ở bảng dưới, vì câu ở đây đã gộp cả phần sửa của v1.8.

| Mục | Câu hiện tại | Sửa thành |
| --- | --- | --- |
| Tóm tắt (đoạn "Đối soát baseline ngày 03/12/2026…") | "…48/49 ca Đạt, 0 Một phần và 1 Chưa xác lập (TC-40). …các điều kiện còn chờ PCG, người dùng mục tiêu và cấu hình merchant sandbox…" | "…49/49 ca Đạt, 0 Một phần và 0 Chưa xác lập. …các điều kiện còn chờ PCG…" |
| 3.2, dòng Tính phù hợp chức năng | "Đối soát baseline đạt 48/49 Pass (…), 0 Một phần, 1 Chưa xác lập (TC-40)." / "Còn TC-40, 36 ca PCG chờ chạy lại và BLK-06 cho VNPAY IPN." | "Đối soát baseline đạt 49/49 Pass (gồm TC-09, TC-10 và TC-12 trên VNPAY Sandbox/VietQR và TC-40 theo phiên UAT của PCG 19/11), 0 Một phần, 0 Chưa xác lập." / "Còn 36 ca PCG chờ chạy lại." |
| 3.2, dòng Tương thích, khả dụng và cài đặt | "…cài đặt sạch S6-05 Máy #1 đạt 14 OK, 4 cảnh báo tùy chọn, 0 lỗi." / "Thiếu TC-40 người dùng mục tiêu và hồ sơ cài đặt của máy #2 và #3 theo biên bản S6-05." | Thêm vào cột kết quả: "Máy #3 chạy đủ B01–B19 ngày 03/12 (18 Đạt, 1 Bỏ qua tùy chọn, 0 lỗi); TC-40 đạt theo phiên UAT của PCG 19/11." Cột hạn chế: "Còn hồ sơ cài đặt Máy #2 theo biên bản S6-05; TC-40 chưa có phiên quan sát riêng có người điều phối." |
| 3.2, đoạn sau bảng | "…ghi 48 Pass, 0 Một phần, 0 Blocked và 1 Chưa xác lập (TC-40) trên 49 ca baseline." | "…ghi 49 Pass, 0 Một phần, 0 Blocked và 0 Chưa xác lập trên 49 ca baseline." |
| 4.2, bảng kết quả theo vòng | (dòng cuối "V1.4 Closure, 03/12/2026") | Thêm dòng "V1.9, 03/12/2026 · TC-40 Pass theo phiên UAT của PCG 19/11; S6-05 Máy #3 đủ B01–B19: 18 Đạt, 0 Không đạt, 1 Bỏ qua." |
| 5.1, dòng Khóa RTM, register… | "48 Pass, 0 Một phần, 1 Chưa xác lập; …" | "49 Pass, 0 Một phần, 0 Chưa xác lập; …" |
| 5.1, dòng Bổ sung cài đặt độc lập… | "Máy #1 có log đạt QO-06. Đối chiếu và điền biên bản S6-05 cho cả ba máy." | "Máy #1 có log đạt QO-06; Máy #3 đủ B01–B19 ngày 03/12. Còn điền biên bản S6-05 cho Máy #2 và bảng B01–B19 của Máy #1." |
| 5.1, dòng Hoàn tất tích hợp ngoài, TC-40 và UAT | Tên dòng; "Cấu hình VNPAY IPN, tổ chức TC-40, PCG chạy lại 36 ca và ký S6-04."; "49/49 baseline khi TC-40 đạt; log IPN; checklist UAT và quyết định nghiệm thu có chữ ký." | Tên dòng "Hoàn tất UAT"; "PCG chạy lại 36 ca và ký S6-04."; "Checklist UAT và quyết định nghiệm thu có chữ ký." |
| 5.3, kết luận | "Đối soát hiện hành đạt 48/49 ca baseline (0 Một phần; TC-40 chưa xác lập); … cài đặt sạch S6-05 Máy #1 … Nhóm dự kiến hoãn thu minh chứng TC-40, lượt PCG chạy lại 36 ca và ký S6-04, cùng xác minh IPN VNPAY (BLK-06)." | "Đối soát hiện hành đạt 49/49 ca baseline (0 Một phần; TC-40 đạt theo phiên UAT của PCG 19/11); … cài đặt sạch S6-05 Máy #1 và Máy #3 … Nhóm dự kiến hoãn lượt PCG chạy lại 36 ca và ký S6-04." |
| Tùy chọn, 2.4 hoặc 4.3 | — | Thêm một câu: "Hồ sơ QA/QC được đối chiếu với báo cáo cuối kỳ học phần Quản lý dự án (CON-12–CON-20): QA/QC ghi kết quả mới hơn nhưng không thấp hơn kết quả đã ghi ở học phần đó." |

Bản Word [S6-05 trong thư mục Nhóm01](<Nhóm01_Quản Lí Dự Án CNTT/LocalTour - Tài liệu dự án và minh chứng kiểm thử/S6-05 Kết quả thử cài đặt trên máy khác.docx>) (sửa ở v1.7) có cột Máy 3 ghi theo thông tin 02/12, gồm Windows 11 và Documents. Ngày 03/12 Khôi đã điền cột Máy 3 cho khớp biên bản md và RESULTS Máy 3, gồm thông tin máy, B01–B19, kết luận và đề xuất.

## 5. Việc còn lại

| Mục | Việc | Hồ sơ |
| --- | --- | --- |
| UAT của PCG (`NC-04`) | PCG chạy lại 36 ca và ký S6-04 mục 8–9. Kết quả PCG gốc là 28/64 Đạt. UAT-21 và UAT-22 cũng cần PCG chạy lại; kết quả PAY-L của nhóm không thay được. | [Đối soát UAT](LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx) |
| S6-05 (`NC-03`, `CHK-21`) | Máy 2 thử cài và điền B01–B19. Máy 1 điền bảng B01–B19 từ lượt cài sạch 03/12. | [Biên bản S6-05](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md) |
| CR2 (`NC-01`) | Bổ sung xác nhận phê duyệt nếu có; nếu không có, giữ ghi chú thiếu minh chứng. | `CON-19` |
| Nhất quán tài liệu (`NC-02`, `CHK-09`) | Như v1.7. | [Sổ nhất quán](LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) |
| Báo cáo Quản lý dự án (`CON-12`, `CON-13`) | Khôi sửa 8 câu và thêm dòng Bảng 6.6 trong báo cáo cuối kỳ, sau đó soát lại số trang và mục lục. | — |
| Bản sao mã nguồn trong repo này | Thư mục `LocalTour_Project` cũ hơn `c54de06`: `tests/test_cases.md` còn ghi Not Run. Thư mục này không được đồng bộ. Trạng thái ca lấy từ catalog và register QA/QC. | [Catalog](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx) |
| Gói nộp | Word đã sửa theo mục 4. Còn đối soát checklist và phụ lục, rồi khóa gói. | [Master plan](LocalTour_QA_QC_Completion_Master_Plan.md) |
