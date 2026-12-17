# KIỂM TOÁN TÀI LIỆU CUỐI CÙNG & CỔNG SẴN SÀNG BÁO CÁO (FINAL DOCUMENTATION AUDIT)

- **Ngày kiểm toán.** Kiểm tra ban đầu 02/12, đối chiếu gói nộp 17/12/2026.
- **Kết luận.** Có hồ sơ giải trình cho 36 mã phản biện. Chưa có quyết định nghiệm thu sản phẩm.
- **Trạng thái nghiệm thu sản phẩm (theo 32 mục `qa-qc-test-completion.md`):** **CHƯA ĐỦ ĐIỀU KIỆN NGHIỆM THU**

## Kết quả kiểm tra hồ sơ

- Checklist có 20 mục đạt, 4 mục đạt có giới hạn, 2 mục một phần hoặc thiếu xác nhận và 6 mục chưa đạt.
- Newman đạt 15/15 yêu cầu và 29/29 xác nhận. Selenium trên Edge 159 đạt 21 bước. Các phép thử dùng PHP 8.2.12 và MariaDB 10.4.32 tạm trên máy cục bộ. Không cộng số bước vào số ca UAT. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.
- Coverage thiết kế đã được tính lại theo mã duy nhất trong RTM. Catalog và register đã cập nhật bảng đối soát 49 ca. [Kết quả và phạm vi đối soát](Evidence_Reconciliation_2026-12-03.md)

## Tóm tắt kết quả đối chiếu 32 tiêu chí hoàn thành (`Report_Readiness_Checklist.xlsx`)
- **Đạt / Đạt có giới hạn phạm vi:** 24/32 mục.
- **Còn mở hoặc chưa đạt:** 8/32 mục gồm `CHK-09`, `CHK-14`, `CHK-15`, `CHK-17`, `CHK-18`, `CHK-19`, `CHK-21` và `CHK-24`.
  1. **BLK-01.** Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11 (64 ca: 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn). QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
  2. `BLK-02` (High): S6-05 có hai máy độc lập (Máy 2, Máy 3) đủ B01–B19 và một lần kiểm tra trên máy QA (Máy 1, cùng hồ sơ người dùng với Máy 2). Máy 1: check_install 0 lỗi; bước create_admin lỗi; chưa có bảng B01–B19. QO-06 đạt nhờ Máy 2 và Máy 3.
  3. **BLK-03.** Regression.html đối chiếu 36 mã chưa đạt trọn vẹn. Có 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị và log nội bộ không thay thế xác nhận của PCG.
  4. **BLK-04.** Lê Minh Anh (PCG) là người duyệt CR2; quyết định được ghi vào [phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ngày 17/12/2026. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01.
  5. **BLK-05.** JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting.
  6. **BLK-07.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.

## Cam kết liêm chính bằng chứng
- Giữ kết quả thử gốc, tách các phép thử theo commit và ghi giới hạn ngay tại dòng dữ liệu. Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.
- **0** số liệu lịch sử bị bịa đặt, hồi tố hoặc gộp kết quả nội bộ vào UAT của PCG.
  - Cập nhật 17/12/2026: kết luận trên là của lượt 02/12. Quyết định “Duyệt” và ngày 13/11/2026 được ghi vào phiếu CR2 ngày 17/12/2026, không có hồ sơ tháng 11 (NC-01 còn mở).
- Mọi kiểm chứng thực hiện ngày 2026-12-02 đều gắn nhãn **Supplementary verification** kèm commit `cd46c1f` và tệp kết quả thô (`results.json`, `junit.xml`, `console.log`).

## Giới hạn xác minh ngày 17/12/2026

- **NC-01 và CAPA-05.** Phiếu ghi Lê Minh Anh duyệt CR2 ngày 13/11. Nhóm chuẩn hóa phiếu ngày 17/12 và xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. Hồ sơ ngày 14/11 vẫn ghi chờ duyệt. Chưa tìm thấy căn cứ lưu tại thời điểm duyệt để đối chiếu toàn bộ phần bổ sung. Giữ NC-01 mở, CAPA-05 ở mức đề xuất. Việc đối chiếu hồ sơ không yêu cầu PCG duyệt lại.
- **CAPA-03.** Máy 2 và Máy 3 có đủ bảng kết quả. Máy 1 còn thiếu B01–B19. Việc cập nhật chỉ mục minh chứng chưa chứng minh bản README trong mã nguồn tại các commit đã kiểm tra đã được sửa.
- **RCA-04 và CAPA-04.** Ngày 20/11, hồi quy tự động dừng ở UAT-57 do hết bộ nhớ. Nhóm kiểm tra thủ công UAT-57–64 ngày 21/11. Phiên chạy quá dài là giả thuyết. Kết quả PHP CLI và độ phủ 7,6% không xác minh được sự cố đã hết. Muốn xác nhận hiệu quả phòng ngừa cần chạy lại cùng kịch bản, lưu mức dùng bộ nhớ và kết quả đủ tám ca cuối. Giữ hành động ở trạng thái mở.
