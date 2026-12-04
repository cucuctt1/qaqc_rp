# Quy chuẩn format báo cáo Word dùng chung

## 1. Mục đích và phạm vi

Quy chuẩn này dùng để tạo mới, bổ sung hoặc đồng bộ các chương của báo cáo QA/QC LocalTour trên Microsoft Word. Người thực hiện phải áp dụng bằng **Word Styles** thay vì chỉnh thủ công từng đoạn, để các chương có thể ghép lại mà không lệch định dạng.

Quy chuẩn chỉ điều khiển tài liệu báo cáo `.docx`. File WBS là một sản phẩm quản lý dự án độc lập (`.xlsx`), không phải một chương của báo cáo và không áp dụng bộ style Word này.

## 2. Nguồn chuẩn và thứ tự ưu tiên

Khi có xung đột, áp dụng theo thứ tự:

1. Mẫu chính thức của giảng viên hoặc khoa.
2. Quy định cụ thể trong đề bài.
3. Quy chuẩn trong tài liệu này.
4. Mặc định của Microsoft Word.

Không tự thay đổi font, lề, cỡ chữ hoặc cách đánh số chỉ vì nội dung mới dài hơn. Trước tiên phải rút gọn câu, điều chỉnh độ rộng cột, kích thước hình hoặc ngắt trang hợp lý.

## 3. Thiết lập trang

| Thuộc tính | Giá trị chuẩn |
| --- | --- |
| Khổ giấy | A4, dọc, 21 × 29,7 cm |
| Lề trái | 3 cm |
| Lề phải | 2 cm |
| Lề trên | 2 cm |
| Lề dưới | 2 cm |
| Font mặc định | Times New Roman |
| Màu chữ | Đen |
| Header và footer | Chỉ dùng khi mẫu chính thức yêu cầu |
| Số trang | Dùng trường số trang tự động, không gõ tay |

Mỗi chương chỉ tạo section mới khi thật sự cần đổi hướng giấy, header/footer hoặc cách đánh số trang. Không dùng nhiều dòng trống để đẩy nội dung sang trang khác.

## 4. Hệ thống style bắt buộc

| Vai trò | Word Style | Định dạng |
| --- | --- | --- |
| Tên chương | `Title` | Times New Roman 16 pt, đậm, in hoa, căn giữa; giãn dòng 1,0; thụt đầu dòng 0; cách sau 6 pt |
| Mục cấp 1, ví dụ `1.1` | `Heading 1` | Times New Roman 15 pt, đậm, căn trái; cách trước 12 pt, sau 6 pt; giữ cùng đoạn kế tiếp |
| Mục cấp 2, ví dụ `1.1.1` | `Heading 2` | Times New Roman 14 pt, đậm, căn trái; cách trước 10 pt, sau 6 pt; giữ cùng đoạn kế tiếp |
| Mục cấp 3 khi cần | `Heading 3` | Times New Roman 13 pt, đậm, căn trái; cách trước 8 pt, sau 6 pt; giữ cùng đoạn kế tiếp |
| Nội dung | `Normal` | Times New Roman 13 pt, căn đều hai lề; giãn dòng 1,35; thụt dòng đầu 1 cm; cách sau 6 pt |
| Chú thích hình/bảng | `Caption` | Times New Roman 11 pt, nghiêng, căn giữa; giãn dòng 1,0; không thụt đầu dòng; cách trước 3 pt, sau 8 pt |
| Tài liệu tham khảo | Style riêng hoặc `Normal` đã chỉnh | Times New Roman 13 pt; căn trái; giãn dòng 2,0; thụt treo 1,27 cm; trước/sau 0 pt |

Yêu cầu kỹ thuật:

- Font phải được đặt cho cả ký tự Latin và East Asian để chữ tiếng Việt không tự đổi font.
- Tiêu đề phải dùng đúng cấp Heading; không giả tiêu đề bằng cách bôi đậm đoạn `Normal`.
- Không dùng tab hoặc dấu cách để căn lề.
- Không để tiêu đề đứng một mình ở cuối trang.
- Không dùng dấu chấm ở cuối tiêu đề.

## 5. Đánh số và cấu trúc nội dung

- Tên chương: `CHƯƠNG N. TÊN CHƯƠNG`.
- Cấp 1: `N.1. Tên mục`.
- Cấp 2: `N.1.1. Tên tiểu mục`.
- Chỉ mở cấp 3 khi một mục thật sự có từ hai nhánh nội dung trở lên.
- Dùng danh sách đánh số cho quy trình tuần tự; dùng bullet cho các ý độc lập.
- Mỗi đoạn văn trình bày một ý chính. Không dùng danh sách chỉ để thay cho các đoạn giải thích có quan hệ nhân quả.

Nội dung chương nên đi theo trật tự: mục tiêu/phạm vi → dữ liệu hoặc bằng chứng → phân tích → kết luận hoặc liên hệ với phần tiếp theo.

## 6. Hình, sơ đồ và bảng

### Hình và sơ đồ

- Căn giữa, đặt `In line with text`.
- Chiều rộng tối đa trong trang dọc là 15,8 cm; giữ nguyên tỷ lệ ảnh.
- Ảnh phải đủ rõ khi xem ở mức zoom 100%.
- Caption đặt ngay dưới hình theo mẫu: `Hình N.x. Tên hình. Nguồn: ...`.
- Giữ hình và caption trên cùng một trang khi có thể.
- Sơ đồ cần chỉnh sửa lại phải lưu thêm file nguồn, ví dụ `.drawio`; ảnh chèn vào Word chỉ là bản xuất.

### Bảng

- Caption đặt ngay trên bảng theo mẫu: `Bảng N.x. Tên bảng`.
- Font nội dung bảng: Times New Roman 10,5 pt; có thể dùng 10 pt nếu bảng rất rộng nhưng phải áp dụng nhất quán cho toàn bảng.
- Header đậm, căn giữa, nền xám nhạt `#E7E6E6`.
- Nội dung dạng văn bản căn trái và trên; số liệu có cùng đơn vị căn phải.
- Không thụt dòng đầu trong ô; giãn dòng khoảng 1,0–1,05; cách sau 0–2 pt.
- Lặp lại hàng tiêu đề khi bảng chạy qua nhiều trang.
- Không để hàng tiêu đề ở cuối trang mà không có ít nhất một hàng dữ liệu đi kèm.
- Không dùng ảnh chụp bảng khi dữ liệu có thể tạo thành bảng Word thật.

## 7. Trích dẫn và tài liệu tham khảo

- Dùng APA 7 và trích dẫn tác giả–năm trong thân bài, ví dụ `(Nguyễn, n.d.)` hoặc `(Nhóm LocalTour, 2026a)`.
- Các tài liệu cùng tác giả và cùng năm dùng hậu tố `a`, `b`, `c` theo thứ tự xuất hiện trong danh mục tham khảo.
- Trích dẫn phải nằm ngay sau mệnh đề hoặc đoạn mà nguồn hỗ trợ, trước dấu câu kết thúc khi quy tắc APA yêu cầu.
- Tên tài liệu trong danh mục tham khảo in nghiêng; URL phải là hyperlink hoạt động.
- Danh mục tham khảo sắp theo tác giả, sau đó theo năm và tiêu đề; dùng thụt treo 1,27 cm.
- Không để lại ký hiệu tạm kiểu `[1]`, đường dẫn nội bộ hoặc chú thích của công cụ trong bản giao cuối.
- Caption phải ghi nguồn nếu hình/bảng không hoàn toàn do nhóm tự tạo.

## 8. Quy tắc đặt tên và quản lý file

Chỉ giữ các loại file sau:

- Bản Word giao cuối: `Bao_cao_QAQC_LocalTour_<phien-ban>.docx`.
- File nguồn hình cần chỉnh sửa: `Hinh_N.x_<ten-ngan>.drawio` hoặc định dạng nguồn tương ứng.
- Ảnh dùng trong bản giao nếu không được nhúng hoặc cần tái sử dụng.
- Tài liệu quy chuẩn, checklist và nguồn gốc nội dung.
- WBS trong thư mục đầu ra riêng vì đây là deliverable độc lập.

Không đưa vào kho lưu trữ chính:

- Bản nháp có tên như `fix`, `final-v2`, `review` hoặc `copy`.
- PDF/PNG render dùng để kiểm tra bố cục.
- Script dùng một lần, thư mục dependency cục bộ, cache trình duyệt hoặc file trích xuất tạm.
- Nhiều bản Word có cùng nội dung nhưng khác tên.

Mọi file tạm phải nằm dưới `temp/` và được xóa sau khi bản giao đã qua kiểm tra. Nếu cần lưu lịch sử, dùng Git hoặc hệ thống versioning thay vì nhân bản file với tên không có quy ước.

## 9. Kiểm tra bắt buộc trước khi giao

1. Xác nhận đúng khổ A4 và lề 3–2–2–2 cm.
2. Kiểm tra toàn bộ style, font và cỡ chữ; không còn định dạng thủ công bất thường.
3. Cập nhật mục lục, số hình, số bảng, liên kết chéo và số trang.
4. Kiểm tra số thứ tự mục, hình và bảng không bị trùng hoặc nhảy số.
5. Kiểm tra mọi hình, bảng và caption không bị cắt, tràn lề hoặc tách sai trang.
6. Kiểm tra trích dẫn trong thân bài có mục tương ứng trong danh mục tham khảo và ngược lại.
7. Mở thử toàn bộ hyperlink.
8. Render toàn bộ tài liệu sang PDF và xem từng trang ở mức 100%.
9. Xóa bản render, bản nháp và file tạm sau khi xác nhận bản giao cuối.

Không được xem tài liệu là hoàn tất nếu chỉ mở được trong Word nhưng chưa kiểm tra bản render từng trang.

## 10. Chỉ dẫn có thể copy cho người hoặc agent khác

> Hãy tạo/chỉnh tài liệu Word theo `QUY_CHUAN_FORMAT_BAO_CAO_DOCX.md`. Giữ nguyên mẫu chính thức nếu mẫu có quy định khác. Dùng Word Styles cho toàn bộ tiêu đề, nội dung và caption; không định dạng thủ công từng đoạn. Sau khi hoàn tất, cập nhật tất cả field, render toàn bộ tài liệu, kiểm tra từng trang ở 100%, chỉ giữ một bản giao cuối cùng và xóa mọi bản nháp, render, cache và script dùng một lần. WBS là deliverable `.xlsx` độc lập, không ghép vào quy trình format báo cáo Word.
