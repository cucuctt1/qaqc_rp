# Bàn giao hồ sơ SQA/QC LocalTour

Nhóm 03 · UEH · 17/12/2026

Giải nén [LocalTour-Final.zip](../LocalTour-Final.zip) rồi mở [báo cáo](../Final/Report.pdf) hoặc [giải trình](../Final/Response_to_Reviewer.pdf). Giữ nguyên cấu trúc thư mục để tra cứu từ [sổ minh chứng](../Final/LocalTour-MinhChung.xlsx) và [bảng tổng hợp](../Final/Evidence/TraCuu/Dashboard.html).

## Kiểm tra hồ sơ

- Báo cáo có 100 trang. Giải trình có 11 trang với 35 tiểu mục. [Ma trận đối chiếu](../Final/Evidence/TraCuu/Audit.md) liệt kê 36 mã phản hồi.
- Gói ZIP có 133 tệp, gồm 132 tệp nội dung và [danh mục SHA-256](../Final/Evidence/TraCuu/SHA256SUMS.txt). Tất cả đường dẫn trong danh mục tính từ thư mục `Final` sau khi giải nén.
- Thư mục [Final](../Final/) có thêm [báo cáo Word](../Final/Report.docx), [giải trình Word](../Final/Response_to_Reviewer.docx) và [danh mục SHA-256](../Final/SHA256SUMS.txt) cho 135 tệp còn lại.

Mã SHA-256 của `LocalTour-Final.zip` là `81e5ef199221ba58de2d6dc3762bc5a86e013b7d75d357fa5130bace841d7c7b`.

## Phạm vi kết quả

Nhóm đánh giá RC-2 (`ddfab9f`) và đối chiếu với RC-1 (`c54de06`). RTM có 65 dòng cho 46 mã yêu cầu. Trong đó 39 mã có log liên quan. TC-12 chỉ xác minh một phần NFR-09.

PCG đã xác nhận 28/61 ca Must. [Kết quả hồi quy nội bộ](../Final/Evidence/TraCuu/Regression.html) được ghi riêng cho 36 ca chưa xác nhận. QO-02 chưa đạt, G5 còn mở và chưa có NC nào trong 4 NC được đóng. Nhóm chưa đề nghị phát hành.
