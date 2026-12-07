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
| Tên chương | `Title` | Times New Roman 16 pt, đậm, in hoa, căn giữa, giãn dòng 1,0, thụt đầu dòng 0, cách sau 6 pt |
| Mục cấp 1, ví dụ `1.1` | `Heading 1` | Times New Roman 15 pt, đậm, căn giữa, bật `Page break before` để luôn nằm ở đầu trang mới, cách sau 6 pt, giữ cùng đoạn kế tiếp |
| Mục cấp 2, ví dụ `1.1.1` | `Heading 2` | Times New Roman 14 pt, đậm, căn trái, cách trước 10 pt, sau 6 pt, giữ cùng đoạn kế tiếp |
| Mục cấp 3 khi cần | `Heading 3` | Times New Roman 13 pt, đậm, căn trái, cách trước 8 pt, sau 6 pt, giữ cùng đoạn kế tiếp |
| Mục cấp 4 khi cần | `Heading 4` | Times New Roman 13 pt, đậm, căn trái, cách trước 8 pt, sau 6 pt, giữ cùng đoạn kế tiếp |
| Mục cấp 5 khi cần | `Heading 5` | Times New Roman 13 pt, đậm, căn trái, cách trước 8 pt, sau 6 pt, giữ cùng đoạn kế tiếp |
| Nội dung | `Normal` | Times New Roman 13 pt, căn đều hai lề, giãn dòng 1,35, mỗi đoạn bắt đầu bằng đúng một lần nhấn `Tab`, cách sau 6 pt |
| Chú thích hình | `Heading 4` | Times New Roman 13 pt, nghiêng, căn giữa, không đậm, giãn dòng 1,0, không thụt đầu dòng, cách trước 3 pt, sau 8 pt |
| Chú thích bảng | `Heading 5` | Times New Roman 13 pt, đậm, căn giữa, giãn dòng 1,0, không thụt đầu dòng, cách trước 3 pt, sau 0 pt, bật `Keep with next` |
| Tài liệu tham khảo | Style riêng hoặc `Normal` đã chỉnh | Times New Roman 13 pt, căn trái, giãn dòng 2,0, thụt treo 1,27 cm, trước và sau 0 pt |

Yêu cầu kỹ thuật:

- Font phải được đặt cho cả ký tự Latin và East Asian để chữ tiếng Việt không tự đổi font.
- Tiêu đề phải dùng đúng cấp Heading, không giả tiêu đề bằng cách bôi đậm đoạn `Normal`.
- Với đoạn `Normal`, dùng đúng một lần nhấn `Tab` ở đầu đoạn. Không chèn Tab vào các dòng tự xuống hàng và không dùng thêm Tab hoặc dấu cách để căn lề.
- `Heading 1` phải căn giữa và bắt đầu ở đầu trang mới bằng thuộc tính `Page break before`. Không dùng nhiều dòng trống hoặc nhấn `Enter` liên tiếp để đẩy tiêu đề sang trang.
- Không để tiêu đề đứng một mình ở cuối trang.
- Không dùng dấu chấm ở cuối tiêu đề.

## 5. Đánh số và cấu trúc nội dung

- Tên chương: `CHƯƠNG N. TÊN CHƯƠNG`.
- Cấp 1: `N.1. Tên mục`.
- Cấp 2: `N.1.1. Tên tiểu mục`.
- Chỉ mở thêm cấp Heading khi mục đó thật sự có từ hai nhánh nội dung trở lên.
- Dùng danh sách đánh số cho quy trình tuần tự, dùng bullet cho các ý độc lập.
- Bullet phải dùng danh sách `Bullets` mặc định, đơn giản của Microsoft Word. Không dùng biểu tượng trang trí, emoji, icon hoặc ký tự tự tạo làm bullet.
- Mỗi đoạn văn trình bày một ý chính. Không dùng danh sách chỉ để thay cho các đoạn giải thích có quan hệ nhân quả.
- Không dùng cú pháp hoặc ký hiệu LaTeX trong nội dung. Công thức đơn giản phải viết bằng ký tự thông thường hoặc công cụ Equation tích hợp của Word khi thật sự cần.
- Không dùng dấu chấm phẩy. Dùng dấu phẩy nếu các ý ngắn và liên quan trực tiếp, nếu câu có nhiều vế thì tách thành câu riêng hoặc danh sách bullet.
- Diễn đạt tự nhiên, cụ thể và phù hợp với ngữ cảnh của báo cáo. Hạn chế các câu chung chung như “đảm bảo chất lượng”, “nâng cao hiệu quả” hoặc “tối ưu hệ thống” khi chưa nêu rõ đối tượng, cách thực hiện và kết quả quan sát được.

Nội dung chương nên đi theo trật tự: mục tiêu/phạm vi → dữ liệu hoặc bằng chứng → phân tích → kết luận hoặc liên hệ với phần tiếp theo.

## 6. Hình, sơ đồ và bảng

### Hình và sơ đồ

- Căn giữa, đặt `In line with text`.
- Chiều rộng tối đa trong trang dọc là 15,8 cm, giữ nguyên tỷ lệ ảnh.
- Ảnh phải đủ rõ khi xem ở mức zoom 100%.
- Đặt chú thích Heading 4 ngay dưới hình theo mẫu `Hình X.n. Tên hình`. X là số chương, n bắt đầu từ 1 trong mỗi chương. Thêm nguồn khi cần.
- Giữ hình và caption trên cùng một trang khi có thể.
- Sơ đồ cần chỉnh sửa lại phải lưu thêm file nguồn, ví dụ `.drawio`, ảnh chèn vào Word chỉ là bản xuất.

### Bảng

- Đặt chú thích Heading 5 ngay trên bảng theo mẫu `Bảng X.n. Tên bảng`. X là số chương, n bắt đầu từ 1 trong mỗi chương và đếm riêng với hình.
- Chèn bảng ngay sau dòng caption, không có đoạn trống và không có khoảng cách giữa caption với bảng.
- Font của toàn bộ nội dung bảng là Times New Roman 13 pt, áp dụng thống nhất cho hàng tiêu đề và các hàng dữ liệu.
- Trình bày bảng đơn giản, không tô màu nền, không dùng hiệu ứng hoặc kiểu bảng trang trí. Dùng viền đen mảnh, kiểm tra cả viền ngoài và đường phân cách ô hiển thị.
- Hàng đầu tiên thường là hàng tiêu đề, chữ đậm và căn giữa.
- Nội dung dạng văn bản căn trái và căn trên, số liệu có cùng đơn vị căn phải.
- Không thụt dòng đầu trong ô, giãn dòng khoảng 1,0–1,05, cách trước và sau 0 pt.
- Ghim hàng tiêu đề bằng tùy chọn `Repeat Header Rows` để tự động lặp lại khi bảng chạy qua nhiều trang.
- Không để hàng tiêu đề ở cuối trang mà không có ít nhất một hàng dữ liệu đi kèm.
- Không dùng ảnh chụp bảng khi dữ liệu có thể tạo thành bảng Word thật.

## 7. Trích dẫn và tài liệu tham khảo

- Dùng APA 7 và trích dẫn tác giả–năm trong thân bài, ví dụ `(Nguyễn, n.d.)` hoặc `(Nhóm LocalTour, 2026a)`.
- Các tài liệu cùng tác giả và cùng năm dùng hậu tố `a`, `b`, `c` theo thứ tự xuất hiện trong danh mục tham khảo.
- Trích dẫn phải nằm ngay sau mệnh đề hoặc đoạn mà nguồn hỗ trợ, trước dấu câu kết thúc khi quy tắc APA yêu cầu.
- Tên tài liệu trong danh mục tham khảo in nghiêng, URL phải là hyperlink hoạt động.
- Danh mục tham khảo sắp theo tác giả, sau đó theo năm và tiêu đề, dùng thụt treo 1,27 cm.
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
2. Kiểm tra toàn bộ style, font và cỡ chữ, không còn định dạng thủ công bất thường.
3. Cập nhật mục lục, số hình, số bảng, liên kết chéo và số trang.
4. Kiểm tra số thứ tự mục, hình và bảng không bị trùng hoặc nhảy số.
5. Kiểm tra mọi hình, bảng và caption không bị cắt, tràn lề hoặc tách sai trang.
6. Kiểm tra trích dẫn trong thân bài có mục tương ứng trong danh mục tham khảo và ngược lại.
7. Mở thử toàn bộ hyperlink.
8. Render toàn bộ tài liệu sang PDF và xem từng trang ở mức 100%.
9. Xóa bản render, bản nháp và file tạm sau khi xác nhận bản giao cuối.

Không được xem tài liệu là hoàn tất nếu chỉ mở được trong Word nhưng chưa kiểm tra bản render từng trang.

## 10. Chỉ dẫn có thể copy cho người hoặc agent khác

> Hãy tạo hoặc chỉnh tài liệu Word theo `QUY_CHUAN_FORMAT_BAO_CAO_DOCX.md`. Giữ nguyên mẫu chính thức nếu mẫu có quy định khác. Dùng Word Styles cho tiêu đề, nội dung và chú thích. Căn giữa `Heading 1` và bật `Page break before`. Mỗi đoạn `Normal` bắt đầu bằng đúng một lần nhấn `Tab`. Dùng 13 pt cho `Heading 4`, `Heading 5` và toàn bộ nội dung bảng. Chú thích hình dùng `Heading 4`, căn giữa, in nghiêng, không đậm. Chú thích bảng dùng `Heading 5` và đặt sát ngay trên bảng. Đánh số hình và bảng riêng theo từng chương. Bảng dùng viền đen mảnh, không tô nền và bật `Repeat Header Rows`. Dùng bullet mặc định của Word, không dùng LaTeX, không dùng dấu chấm phẩy và diễn đạt tự nhiên, cụ thể. Sau khi hoàn tất, cập nhật các trường tự động, render và kiểm tra từng trang ở 100%. Giữ bản giao cuối cùng và dọn tệp tạm do quá trình biên tập tạo ra. WBS là tệp `.xlsx` độc lập.
