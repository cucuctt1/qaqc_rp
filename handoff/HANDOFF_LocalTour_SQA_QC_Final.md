# Bàn giao hồ sơ SQA/QC LocalTour

Nhóm 03 · UEH · 17/12/2026

Giải nén [Nhóm03.zip](../Nhóm03.zip) rồi mở [báo cáo](../Final/Nhóm03_RevisedReport.pdf) hoặc [giải trình](../Final/Nhóm03_ResponseToReviewer.pdf). Giữ nguyên cấu trúc thư mục để tra cứu từ [sổ minh chứng](../Final/Nhóm03_SupportingEvidence.xlsx) và [bảng tổng hợp](../Final/Evidence/TraCuu/Dashboard.html).

## Kiểm tra hồ sơ

- Báo cáo có 100 trang. Giải trình có 7 trang, mỗi trang trả lời một nội dung phản biện. [Ma trận đối chiếu](../Final/Evidence/TraCuu/Audit.md) liệt kê 36 mã phản hồi.
- Gói ZIP có 133 tệp, gồm 132 tệp nội dung và [danh mục SHA-256](../Final/Evidence/TraCuu/SHA256SUMS.txt). Tất cả đường dẫn trong danh mục tính từ thư mục `Final` sau khi giải nén.
- Thư mục [Final](../Final/) có thêm [báo cáo Word](../Final/Nhóm03_RevisedReport.docx), [giải trình Word](../Final/Nhóm03_ResponseToReviewer.docx) và [danh mục SHA-256](../Final/SHA256SUMS.txt) cho 135 tệp còn lại.

Mã SHA-256 của `Nhóm03.zip` là `87af056dffbdc837bb4be31e7f50a45d3ddd632d7879f7a1ad039c630a3a1b9b`.

## Phạm vi kết quả

Nhóm đánh giá RC-2 (`ddfab9f`) và đối chiếu với RC-1 (`c54de06`). RTM có 65 dòng cho 46 mã yêu cầu. Trong đó 39 mã có log liên quan. TC-12 chỉ xác minh một phần NFR-09.

Cột M của RTM tổng hợp các ca ở cột J theo kết quả PCG ngày 19/11. Chỉ đếm mỗi mã UAT một lần khi tính QO-02.

Sổ ngày 03/12 ghi TC-40 đạt. [Phiếu TC-40](../Final/Evidence/QAQC/06_Final_Audit/TC40_Observation_Sheet.md) cho biết chưa xác minh bước đọc thời hạn hoặc phí hủy. RC1-08 thiếu tệp JSON gốc nên chưa thể kiểm chứng độc lập kết quả ngày 16/12.

PCG đã xác nhận 28/61 ca Must. [Kết quả hồi quy nội bộ](../Final/Evidence/TraCuu/Regression.html) được ghi riêng cho 36 ca chưa xác nhận. QO-02 chưa đạt, G5 còn mở và chưa có NC nào trong 4 NC được đóng. Nhóm chưa đề nghị phát hành.
