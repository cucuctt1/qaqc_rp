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
  1. **BLK-01.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
  2. `BLK-02` (High): Máy 2 và Máy 3 có đủ B01–B19. Máy 1 có log nhưng thiếu bảng kết quả từng bước.
  3. **BLK-03.** Regression.html đối chiếu 36 mã chưa đạt trọn vẹn. Có 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị và log nội bộ không thay thế xác nhận của PCG.
  4. **BLK-04.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh duyệt ngày 13/11/2026. Cần đối chiếu thêm FR-31–36 của đợt 15/11. Sổ NC-01 chưa ghi nhận đóng.
  5. **BLK-05.** JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting.
  6. **BLK-07.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.

## Cam kết liêm chính bằng chứng
- Giữ kết quả thử gốc, tách các phép thử theo commit và ghi giới hạn ngay tại dòng dữ liệu. Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.
- **0** số liệu lịch sử bị bịa đặt, hồi tố hoặc gộp kết quả nội bộ vào UAT của PCG.
- Mọi kiểm chứng thực hiện ngày 2026-12-02 đều gắn nhãn **Supplementary verification** kèm commit `cd46c1f` và tệp kết quả thô (`results.json`, `junit.xml`, `console.log`).
