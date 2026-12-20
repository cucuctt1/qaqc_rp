# HANDOFF v2.4 — LocalTour SQA/QC — Chốt hồ sơ V7

**Ngày 17/12/2026 — Nhánh `qaqc-revision-v2-2026-12-17` — Mốc gói nộp `40b8ebf`**

**Đã chốt [LocalTour-V7.zip](../Change%20Log/Archive%20V7/LocalTour-V7.zip) để nộp phản biện vòng 2.** Tại thời điểm kiểm tra trước khi viết handoff, nhánh trên GitHub và máy local cùng trỏ đến `40b8ebf`, đã bao gồm hai commit cập nhật Turnitin. Chưa có xác nhận nộp bài hoặc kết quả phản biện vòng 2.

## 1. Bản dùng để nộp

| Tài liệu | Trạng thái |
|---|---|
| [Báo cáo PDF](../Change%20Log/Archive%20V7/V7/Report.pdf) và [Word nguồn](../Change%20Log/Archive%20V7/V7/Report.docx) | 100 trang, 157 dấu trang trong PDF. Phần chỉnh sửa được tô vàng. Các dòng mục lục và danh mục chỉ lệch số trang được giữ nguyên màu. |
| Phụ lục H, trang 100 | Ảnh Turnitin do nhóm cung cấp cho Report_qaqc hiển thị chỉ số tương đồng 3%. Giữ ảnh dưới tiêu đề, đã bỏ hai đoạn chú thích. Nội dung 99 trang trước giữ nguyên. |
| [Giải trình](../Change%20Log/Archive%20V7/V7/Response.pdf) | 5 trang, trả lời 47 ý thuộc 7 nhóm phản biện, có 53 tham chiếu trang. [Ma trận](../Change%20Log/Archive%20V7/V7/Audit.md) tổng hợp theo 36 mã truy vết của nhóm. |
| [Sổ tra cứu minh chứng](../Change%20Log/Archive%20V7/V7/LocalTour-MinhChung.xlsx) | Giải nén toàn bộ ZIP trước khi mở. Các liên kết Drive và GitHub cần mạng. Giữ nguyên quyền công khai theo quy định của nhóm. |

**SHA-256 của gói tại mốc bàn giao**

```text
245aa7ec68cce701444aa3930d5953e5c56f66f174b13226ef3dd27c670bf476
```

Đã kiểm tra lại 130 tệp trong ZIP, không có lỗi giải nén. Khớp 129/129 mục trong `V7/Evidence/TraCuu/SHA256SUMS.txt` của ZIP và 135/135 mục trong [danh sách của thư mục làm việc](../Change%20Log/Archive%20V7/V7/SHA256SUMS.txt). Hai danh sách có phạm vi khác nhau. Các tệp cùng đường dẫn giữa ZIP và thư mục làm việc đều khớp.

## 2. Các việc đã xử lý

- **Đồng bộ.** Lượt trước đã cập nhật tại chỗ 32 tệp Drive, đối chiếu 44/44 tệp có bản tương ứng và sau đó cập nhật, kiểm tra lại 4 tài liệu Markdown. Đã xử lý 85 đường dẫn trong 7 tài liệu và tính lại 179 ô công thức trong 3 sổ Excel.
- **Truy vết.** [Bảng đối chiếu](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) ghi 65 dòng RTM ứng với 46 mã duy nhất. Cả 19 cặp lặp có cùng liên kết TC và UAT, 13 cặp khác nhãn baseline. TC-01 đến TC-49 khớp danh mục và sổ đối soát đến 03/12. Chưa tìm thấy danh sách chốt trước khi chạy.
- **Phạm vi đo.** 49/49 tổng hợp nhiều phiên bản. Tỷ số 0,94 lỗi/KLOC chỉ dùng tham chiếu. Mẫu CSRF gồm 78 POST từ trình duyệt, loại một webhook dùng HMAC. RC-2 `ddfab9f` đạt 9/9 điều kiện SonarQube trả về, độ phủ dòng 7,6%. Hai lượt đo tải cục bộ khác cấu hình.
- **Phân công.** Trang 10–11 ghi công việc chung của Phong, Thức và Khôi trong vòng 2. Bảng 3.1 ghi nguồn xác nhận bổ sung ngày 17/12 cho hai lượt rà soát ngày 02–03/12.

## 3. Giới hạn cần giữ khi giải trình

| Chủ đề | Kết luận hiện tại |
|---|---|
| CR2 và NC-01 | Lê Minh Anh duyệt ngày 13/11. Ngày 17/12 nhóm chuẩn hóa phiếu và xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. NC-01 còn mở do thiếu căn cứ lưu tại thời điểm duyệt để đối chiếu đầy đủ. CAPA-05 là đề xuất. |
| UAT và phát hành | Bảo lưu kết quả PCG ngày 19/11. Có 28/61 Must đạt. Còn 33 Must và 3 Should chưa xác nhận đạt. Hồi quy nội bộ không thay thế UAT. QO-02 chưa đạt, G5 và NC-04 còn mở. Nhóm chưa đề nghị phát hành. |
| Giờ công | Giữ 11 giờ của tám việc ở mức dự toán. 202,2 giờ là kịch bản ước tính. Không cộng 11 giờ vào chi phí thực tế. |
| CAPA-03 và CAPA-04 | Máy 1 còn thiếu B01–B19. Tám ca thử tay UAT-57–64 chưa chứng minh sự cố bộ nhớ đã được khắc phục. Giữ nguyên hồ sơ lịch sử và theo dõi hiệu quả khi có phép kiểm mới. |

## 4. Bước tiếp theo

Dùng đúng ZIP ở mục 1 khi nộp. Giữ một bản V7. Nếu có phản hồi mới, đối chiếu [handoff v2.3](HANDOFF_LocalTour_SQA_QC_v2.3.md) và [biên bản kiểm toán](../Change%20Log/Archive%20V7/V7/Evidence/QAQC/06_Final_Audit/Final_Documentation_Audit.md) trước khi sửa. Chỉ cập nhật các kết luận còn mở khi có thêm minh chứng. Lượt bàn giao này không chạy lại hệ thống, thay đổi Drive hoặc đóng gói lại ZIP.
