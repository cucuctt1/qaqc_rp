# KIỂM TOÁN TÀI LIỆU CUỐI CÙNG & CỔNG SẴN SÀNG BÁO CÁO (FINAL DOCUMENTATION AUDIT)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Quản lý cấu hình.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. Chưa đủ hồ sơ phê duyệt yêu cầu thay đổi CR2. NC-01 chưa thể đóng.  
Nguồn trong gói LocalTour V7, Bảng 3.8, tr. 35 và README.md.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

**Hồi quy nội bộ.** Regression.html đối chiếu 36 mã chưa đạt trọn vẹn. Có 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị và log nội bộ không thay thế xác nhận của PCG.  
Nguồn trong gói LocalTour V7, Regression.html và Audit.md, FB-002.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**Sprint 4.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.  
Nguồn trong gói LocalTour V7, Bảng 5.3–5.4, tr. 63 và Effort.md.

**EXC-HASH-001.** Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.  
Nguồn trong gói LocalTour V7, Mục 3.2.5 và tr. 67.

**Cài đặt.** Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và tr. 68.

---


- **Ngày kiểm toán:** 2026-12-02
- **Trạng thái cổng sẵn sàng viết báo cáo:** **CONDITIONALLY READY (Sẵn sàng có điều kiện)**
- **Trạng thái nghiệm thu sản phẩm (theo 32 mục `qa-qc-test-completion.md`):** **CHƯA ĐỦ ĐIỀU KIỆN NGHIỆM THU**

## Cập nhật đối soát ngày 03/12/2026

- Checklist ghi 20 mục Đạt, 4 mục đạt có giới hạn phạm vi, 1 mục chờ PCG xác nhận, 1 mục Một phần và 6 mục Chưa đạt hoặc Chưa đạt hoàn toàn. Tổng hợp theo 32 dòng là **24/32 đáp ứng trong phạm vi đã ghi, 8/32 còn mở hoặc chưa đạt**. Giữ `CHK-21` ở mức Một phần.
- `BLK-03` bên dưới là trạng thái ngày 02/12. Hồ sơ bổ sung đã có Selenium, Postman CLI, kiểm tra HTTP/DB trên MariaDB cô lập, JMeter API cục bộ và SonarQube. Phạm vi chưa xác minh được ghi trong workbook khoảng trống và phụ lục. PCG UAT và thử cài đặt ba máy vẫn còn mở.
- Coverage thiết kế đã được tính lại theo mã duy nhất trong RTM. Catalog và register đã cập nhật bảng đối soát 49 ca. [Kết quả và phạm vi đối soát](Evidence_Reconciliation_2026-12-03.md)

## Tóm tắt kết quả đối chiếu 32 tiêu chí hoàn thành (`Report_Readiness_Checklist.xlsx`)
- **Đạt / Đạt có giới hạn phạm vi:** 24/32 mục.
- **Còn mở hoặc chưa đạt:** 8/32 mục gồm `CHK-09`, `CHK-14`, `CHK-15`, `CHK-17`, `CHK-18`, `CHK-19`, `CHK-21` và `CHK-24`.
  1. `BLK-01` (Critical): PCG chưa chạy lại UAT sau các bản sửa 20–21/11 (`UAT-01`–`UAT-64` gốc: 28 Đạt / 32 Một phần / 2 Fail / 2 Blocked; S6-04 mục 8–9 trống).
  2. `BLK-02` (High): Máy 2 và Máy 3 có đủ B01–B19. Máy 1 có log nhưng thiếu bảng kết quả từng bước.
  3. `BLK-03` (Medium): Đã có các lượt công cụ bổ sung và kiểm tra DB cô lập. Phạm vi hồi quy trên bản bàn giao và các môi trường chưa kiểm vẫn còn mở.

## Cam kết liêm chính bằng chứng
- **0** tệp gốc trên Drive (`64` tệp) hoặc nhánh `main` (`c3859d5`) bị sửa đổi hay ghi đè.
- **0** số liệu lịch sử bị bịa đặt, hồi tố hoặc gộp kết quả nội bộ vào UAT của PCG.
- Mọi kiểm chứng thực hiện ngày 2026-12-02 đều gắn nhãn **Supplementary verification** kèm commit `cd46c1f` và tệp kết quả thô (`results.json`, `junit.xml`, `console.log`).
