# Handoff LocalTour QA/QC v1.7

Ngày 03/12/2026. Nối tiếp [handoff v1.6](HANDOFF_LocalTour_SQA_QC_v1.6.md) trên nhánh `test_1`. Bản này ghi nhận thông tin ba máy cho lượt thử 02/12 và các mục cần xác nhận trước khi khóa hồ sơ.

## 1. Tài liệu đang bàn giao

- [Báo cáo Word v1.6](Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx) đã có họ tên và MSSV của năm thành viên. Số nhóm, phân công và mức độ hoàn thành vẫn chờ xác nhận. File Word hiện ở workspace và cần được đưa vào gói bàn giao cùng handoff.
- [S6-05 trong repo](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md) và [biên bản Word S6-05](<Nhóm01_Quản Lí Dự Án CNTT/LocalTour - Tài liệu dự án và minh chứng kiểm thử/S6-05 Kết quả thử cài đặt trên máy khác.docx>) đã có thông tin môi trường do nhóm cung cấp.
- [Master plan](LocalTour_QA_QC_Completion_Master_Plan.md) và [hồ sơ QA/QC](LocalTour_SQA_QC_Working/) là điểm đối chiếu cho 22 nhóm đầu ra.

## 2. S6-05 — lượt 02/12/2026

| Máy | Người thử | Thiết bị và hệ điều hành | XAMPP, mã nguồn và trình duyệt |
| --- | --- | --- | --- |
| 1 | Lê Trung Phong | PC, Windows 11 | `C:\xampp`, Downloads ổ C, Brave |
| 2 | Nguyễn Minh Thức | Laptop, Windows 10 | `D:\xampp`, mã nguồn trên ổ D, Chrome |
| 3 | Nguyễn Tuấn Khôi | Laptop, Windows 11 | `C:\xampp`, Documents ổ C, Chrome |

Phiên bản điền theo bộ cài hiện tại của Phong: XAMPP **8.2.12**, PHP **8.2.12**, MariaDB **10.4.32**. Xác minh trên máy Phong bằng tiêu đề `C:\xampp\readme_en.txt`, `php.exe -v` và `mysqld.exe --version`. Cả ba đã có LocalTour hoặc `db_localtour` từ trước. Nhóm ghi cách lấy mã là Git clone và điểm truy cập là site demo. Phong và Khôi cần đối chiếu lại việc gán Downloads/Brave và Documents/Chrome.

Để chốt 3/3, mỗi người xác nhận SHA bản thử, DB thử mới nếu dùng máy đã có LocalTour, cách chạy web cục bộ, kết quả B01–B19, log B09 và kết luận của máy mình. Ghi lý do cho các bước bỏ qua. [Log kiểm tra ngày 03/12](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/s605_machine1_check_install.log) là lượt cài sạch riêng với PHP 8.4.0, đạt QO-06 và có 0 lỗi. Lượt 02/12 đang chờ chứng cứ kết quả từng máy.

## 3. Danh sách xác nhận trước khi khóa

| Mục | Trạng thái cần xác nhận | Hồ sơ đối chiếu |
| --- | --- | --- |
| IPN VNPAY `BLK-06` | Đề xuất hoãn xác minh IPN do VNPAY gửi. Giữ kết quả TC-09/10/12 theo phạm vi đã thử. | [Handoff v1.5](HANDOFF_LocalTour_SQA_QC_v1.5.md) |
| UAT của PCG | Đề xuất hoãn 36 ca chạy lại và ký S6-04 mục 8–9. Kết quả PCG gốc là 28/64 Đạt. Kết luận hiện tại là chưa đủ điều kiện nghiệm thu. | [Đối soát UAT](LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx) |
| Người dùng thực tế `TC-40` | Đề xuất hoãn quan sát người dùng mục tiêu. Ca vẫn Chưa xác lập, baseline 48/49 Pass. | [Phiếu TC-40](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md) |
| S6-05 / `CHK-21` | Ba người xác nhận thông tin và điền kết quả từng máy. Cập nhật checklist sau khi đủ biên bản. | [Biên bản S6-05](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md) |
| CR2 / `NC-01` | Bổ sung xác nhận phê duyệt nếu có. Nếu chưa có, giữ ghi chú thiếu minh chứng phê duyệt. | [Hồ sơ CR2](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) |
| Nhất quán tài liệu / `NC-02` và hồi quy / `CHK-09` | Đối chiếu README, hướng dẫn và bản bàn giao. Xác nhận cách ghi nhận phạm vi hồi quy UAT-57–64 theo bằng chứng đã có. | [Sổ nhất quán](LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx), [checklist](LocalTour_SQA_QC_Working/06_Final_Audit/Report_Readiness_Checklist.xlsx) |
| Gói nộp | Xác nhận số nhóm, phân công, mức độ hoàn thành, SHA bàn giao, hạn khóa, định dạng nộp và người duyệt cuối. Sau đó đối soát Word, checklist và phụ lục rồi khóa gói. | [Master plan](LocalTour_QA_QC_Completion_Master_Plan.md) |
