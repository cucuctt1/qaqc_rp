# Phản biện độc lập LocalTour V6

**17/12/2026 · Kết luận giả lập MINOR REVISION · Nên sửa trước khi nộp**

Bằng chứng đủ để đánh giá lại chất lượng RC-2. Điểm có thể khiến giảng viên trả bài là báo cáo chưa đưa ra cùng một câu trả lời cho ba câu hỏi cơ bản. Bản nào được đánh giá? Cổng kỹ thuật có đạt không? Độ phủ đã đo chưa? Cả ba đều có thể giải quyết bằng bằng chứng hiện có. Tôi không đề nghị mở lại UAT hoặc xác nhận giờ công.

Đây là thang đánh giá nội bộ theo yêu cầu người dùng. Phản biện chính thức vòng 2 quyết định PASS hoặc NOT PASS. Không quy đổi số dòng có bằng chứng thành xác suất qua môn.

## 1. Những điểm cần sửa theo thứ tự ưu tiên

| Ưu tiên | Phát hiện và căn cứ | Điều kiện để chấp nhận |
|---|---|---|
| 1 | Trang [17](V6/Report.pdf#page=17) chọn RC-2. Bảng 3.7 trang [34](V6/Report.pdf#page=34) gọi RC-1 là ứng viên duy nhất và không có dòng RC-2. Đây là vấn đề trực tiếp của phản biện số 3. | Ghi RC-1 c54de06 là mốc đối chứng ngày 16/12 và RC-2 ddfab9f là bản đánh giá cuối ngày 17/12. Thêm dòng liên kết Bảng 4.15–4.16, đánh dấu thử nghiệm nào chỉ có ở RC-1. |
| 1 | Bảng 2.8 trang [26](V6/Report.pdf#page=26) ghi RC-2 đạt nhưng ô cuối là “Chưa đạt”, mục tiêu 6/6. p95 712 ms không ghi rõ bản ngay tại dòng. | Tách hai mốc. RC-1 đạt 2/6, trạng thái ERROR, p95 712 ms. RC-2 đạt 9/9 điều kiện được trả về, trạng thái OK, p95 357 ms. Giữ 11 là số ngưỡng cấu hình. |
| 1 | Trang [39](V6/Report.pdf#page=39) và Bảng 5.7 trang [67](V6/Report.pdf#page=67)–[68](V6/Report.pdf#page=68) nói chưa có độ phủ. Trang [59](V6/Report.pdf#page=59), [69](V6/Report.pdf#page=69) và [73](V6/Report.pdf#page=73) đã có số đo. Trang [62](V6/Report.pdf#page=62) còn đề xuất đo trên RC-1. | Gắn câu cũ với thời điểm trước khi đo hoặc cập nhật. Ghi 413/5.433 dòng toàn dự án và 2/2 dòng mới. CAPA-04 còn mở cho việc mở rộng phạm vi và tự động hóa. |
| 2 | Bảng 3.8 trang [36](V6/Report.pdf#page=36) ghi “PM giữ đề xuất phát hành”, dễ hiểu là vẫn đề nghị phát hành. Kết luận trang [73](V6/Report.pdf#page=73) nêu chưa đề nghị. | Ghi rõ “Chưa đề nghị phát hành. G5 và NC-04 còn mở”. Giữ CR2 là yêu cầu thay đổi, khác tên bản RC-2. |
| 2 | Bảng 5.1 trang [61](V6/Report.pdf#page=61) và tiêu chí trang [71](V6/Report.pdf#page=71) dễ khiến người đọc hiểu có mười phép thử CSDL độc lập. Trang [58](V6/Report.pdf#page=58) phân rã đúng. | Ghi bộ chạy ngoài đạt 10/10, gồm 8 đơn vị và 2 CSDL. Nêu riêng kiểm tra truy vấn danh mục. Không cộng vào 19 phép kiểm viết lại. |
| 2 | Dashboard mục Thực thi dẫn TC-11 và TC-28 vào account-profile.log vì tệp có các phép kiểm phụ dùng chung. Liên kết có dữ liệu nhưng khó lần ra kiểm tra HTTP chính. | Ưu tiên [payout.log](V6/Evidence/Run6/modules/payout.log). Ghi rõ nguồn kiểm tra CSDL và HTTP, tránh đếm trùng khi nhiều module gọi cùng bộ hỗ trợ. |

Khi sửa, cập nhật đồng thời [bản giải trình](V6/Response.pdf) mục 3, 5, 6 và 7, sau đó xuất lại PDF và đối chiếu số trang. Không thay số đo cũ trong các bảng đã ghi rõ mốc RC-1.

## 2. Kiểm chứng độc lập trên tệp hiện có

- [Feedback gốc](feedback%20qaqc.docx), [ma trận phân rã](Change%20Log/02_Feedback_Analysis/Feedback_Analysis_and_Matrix.md), [báo cáo](V6/Report.pdf) 93 trang và [giải trình](V6/Response.pdf) 4 trang. Đối chiếu 33 tham chiếu dạng bảng/hình kèm trang trong giải trình với bookmark PDF, không thấy lệch.
- [Gói ZIP](LocalTour-V6.zip) có 94 tệp, byte của từng tệp khớp thư mục V6. Kiểm lại đủ 93 dòng trong [danh mục SHA-256](V6/SHA256SUMS.txt). Tính toàn vẹn không chứng minh nội dung đúng.
- [Cổng RC-2](V6/Evidence/RC2/gate.json) trả OK, không bỏ qua điều kiện. [Độ phủ](V6/Evidence/RC2/new_lines.json) bằng (5.433 − 5.020)/5.433 ≈ 7,6%. Chỉ có hai dòng mới thuộc mẫu cần đo. Còn một cảnh báo Web:S6845. Không suy ra phần mềm không còn lỗi.
- [JTL](V6/Evidence/Run6/load.jtl) có 100 mẫu mỗi tuyến trên năm tuyến, 500 HTTP 200. Trung bình 218,194 ms, mẫu thứ 475 là 357 ms, tối đa 424 ms. Khoảng đo 9,796 giây cho 51,04 yêu cầu/giây. [Log tổng hợp](V6/Evidence/Run6/log6.txt) ghi 50,5 theo bộ đếm JMeter. README giải thích khác khoảng đo. Không kết luận tăng tốc triển khai thật.
- [Postman](V6/Evidence/Run6/postman.json) có 15 yêu cầu, 29 xác nhận đạt. [Selenium](V6/Evidence/Run6/selenium.json) có 21 bước đạt. [Mã thử](V6/Evidence/Run6/web6.py) cho thấy một số bước chỉ kiểm đường dẫn, tiêu đề hoặc chữ trên trang. Ví dụ UAT-12 chưa so chi tiết đơn và UAT-64 chưa thử Menu.
- [Đối chiếu 36 mã](V6/Regression.html) có 36 mã khác nhau, tìm thấy đủ 36 chuỗi tra cứu trong log đích. [Sổ PCG](V6/Evidence/Registers/UAT_Reconciliation.xlsx) cho 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn. Ba Should là 27–29. Không có căn cứ đổi QO-02. Phản biện mục 2 cho phép nêu giới hạn này.
- Quy trình ngày 02/12 có 7/10 phù hợp. Sổ NC có hai mở và hai đang xử lý. Đây là cơ sở để nói dự án nhận diện được khoảng trống, chưa đủ để tuyên bố SQA vận hành hiệu quả suốt bảy Sprint.
- [Giờ công](V6/Effort.md) được tính lại từ WBS và Effort Log. 190 − 179 = 11 giờ dự toán. Sổ ghi 191,2 giờ. 202,2 chỉ là kịch bản khi cộng dự toán. Các ô Bảng 5.3 cộng theo bốn nhóm là 4, 10,5, 3 và 2 giờ. Tổng 19,5 giờ chỉ đại diện phần đã phân loại, có dòng hỗn hợp. Không dùng làm tổng CoQ thực tế.
- Hai kho [QA](https://github.com/cucuctt1/qaqc_rp) và [mã nguồn](https://github.com/kannar04/LocalTour_Project) có metadata công khai. Các liên kết GitHub dạng blob trong hai PDF khớp đối tượng Git cục bộ. RC-2 có bundle gia tăng, cần RC-1. Chưa xác minh quyền đọc 34 URL docs.google.com trong báo cáo bằng tài khoản giảng viên. Chưa thử tái lập toàn bộ ở máy sạch. Vòng này đọc và tính lại bằng chứng, không chạy lại ứng dụng.

## 3. Đối chiếu 7 nhóm với 36 yêu cầu

**26/36 đủ bằng chứng trả lời, 10/36 cần làm rõ hoặc còn giới hạn.** “Đủ” đánh giá mức đáp ứng yêu cầu giải trình. Một hoạt động có thể chưa hoàn thành mà hồ sơ vẫn mô tả trung thực. Mã theo ma trận dự án, nhận xét được đánh giá lại độc lập. Nhiều dòng có chung nguyên nhân, không cộng số dòng thành số lỗi khác nhau.

| Mã | Nội dung | Mức | Trang | Nhận xét |
|---|---|---|---|---|
| FB-001.1 | Quy trình vòng đời | Đủ | [22](V6/Report.pdf#page=22), [27](V6/Report.pdf#page=27) | Bảng 2.4 nối bảy Sprint với hoạt động và kết quả. Bảng 3.1 bổ sung hồ sơ rà soát. |
| FB-001.2 | Sơ đồ | Đủ | [22](V6/Report.pdf#page=22) | Hình 2.1 mô tả cổng, đọc cùng Bảng 2.4 để thấy từng Sprint. |
| FB-001.3 | Ai làm, khi nào, bằng chứng gì | Đủ | [21](V6/Report.pdf#page=21), [23](V6/Report.pdf#page=23) | Bảng 2.3 và 2.5 phân công, kiểm tra chéo và đầu mối. |
| FB-001.4 | Điều kiện chuyển giai đoạn | Đủ | [22](V6/Report.pdf#page=22), [39](V6/Report.pdf#page=39) | Phân biệt kiểm tra trước UAT với quyết định nghiệm thu. Không tự đóng G5. |
| FB-001.5 | Mốc thời gian | Đủ | [22](V6/Report.pdf#page=22), [39](V6/Report.pdf#page=39) | Thừa nhận kế hoạch lập sau Sprint 1–6 và hạn chế khi đánh giá hiệu lực. |
| FB-001.6 | Không hồi tố | Đủ | [27](V6/Report.pdf#page=27), [36](V6/Report.pdf#page=36) | Tách dữ liệu Sprint khỏi kiểm toán ngày 02/12 và biện pháp đề xuất. Chưa có căn cứ coi đề xuất đã vận hành. |
| FB-002.1 | Đối chiếu TC, UAT, yêu cầu | Đủ | [54](V6/Report.pdf#page=54), [77](V6/Report.pdf#page=77), [78](V6/Report.pdf#page=78), [82](V6/Report.pdf#page=82) | Có chỉ mục ca và liên kết theo yêu cầu. 49 ca chuẩn không phải mẫu số UAT. |
| FB-002.2 | Nguyên nhân 36 ca | Một phần | [78](V6/Report.pdf#page=78), [60](V6/Report.pdf#page=60) | Có trạng thái và phạm vi nội bộ cho 36 mã. Với 25 ca một phần, bằng chứng gốc không chỉ ra bước thiếu. Giữ giới hạn này. |
| FB-002.3 | Kiểm lại nghiệp vụ trọng yếu | Đủ | [58](V6/Report.pdf#page=58), [59](V6/Report.pdf#page=59), [60](V6/Report.pdf#page=60) | Có log giữ chỗ, hai phiên, hủy, đối soát, tài khoản. Phiên gửi nối tiếp và phản hồi cổng mô phỏng được tách rõ. |
| FB-002.4 | Phân biệt loại thử | Đủ | [49](V6/Report.pdf#page=49), [57](V6/Report.pdf#page=57) | Tách kiểm tra sau sửa, hồi quy và quyết định PCG. |
| FB-002.5 | Kết luận QO-02 | Đủ | [63](V6/Report.pdf#page=63), [73](V6/Report.pdf#page=73) | 28/61 Must, chưa đạt. Không dùng 28/64 để thay tiêu chí Must. |
| FB-002.6 | Không thể nghiệm thu lại | Đủ | [73](V6/Report.pdf#page=73), [78](V6/Report.pdf#page=78) | Có tuyên bố rõ giới hạn. Cách xử lý phù hợp điều kiện cho phép trong mục 2 của feedback. |
| FB-003.1 | Phiên bản chốt | Một phần | [17](V6/Report.pdf#page=17), [34](V6/Report.pdf#page=34), [59](V6/Report.pdf#page=59) | Hai tuyên bố loại trừ nhau về RC-1 và RC-2. Cần một kết luận thống nhất. |
| FB-003.2 | Môi trường và dữ liệu | Đủ | [41](V6/Report.pdf#page=41), [59](V6/Report.pdf#page=59), [60](V6/Report.pdf#page=60) | Có phiên bản phần mềm, PHP, CSDL, cấu hình và dữ liệu thử. Hướng dẫn tái lập còn phụ thuộc môi trường máy. |
| FB-003.3 | Chạy trên ứng viên | Đủ | [59](V6/Report.pdf#page=59), [60](V6/Report.pdf#page=60) | Có kết quả RC-2 riêng cho API, trình duyệt, tải, phân tích tĩnh và giao dịch mẫu. |
| FB-003.4 | Đồng bộ sổ và chỉ số | Một phần | [26](V6/Report.pdf#page=26), [34](V6/Report.pdf#page=34), [62](V6/Report.pdf#page=62) | Dashboard có kết quả bổ sung, nhưng Bảng 2.8, 3.7 và nhận xét ở 5.1 chưa nhất quán với RC-2. |
| FB-003.5 | Giới hạn kết luận | Một phần | [39](V6/Report.pdf#page=39), [61](V6/Report.pdf#page=61), [73](V6/Report.pdf#page=73) | Kết luận cuối có giới hạn hợp lý. Bảng 5.1 gọi cả 10 phép kiểm là tích hợp CSDL, trái với phân rã 8 và 2 ở trang 58. |
| FB-004.1 | Kế hoạch cấu hình | Đủ | [35](V6/Report.pdf#page=35), [36](V6/Report.pdf#page=36) | Có đầu mối, kiểm soát và phương án khôi phục. Phân biệt kế hoạch với hành động đã có chứng từ. |
| FB-004.2 | Nhận diện cấu hình | Một phần | [34](V6/Report.pdf#page=34), [35](V6/Report.pdf#page=35), [59](V6/Report.pdf#page=59) | Có đủ mã SHA để nhận diện, nhưng danh mục build tại Bảng 3.7 thiếu RC-2. |
| FB-004.3 | Kiểm soát thay đổi | Đủ | [32](V6/Report.pdf#page=32), [35](V6/Report.pdf#page=35) | Đã nêu thiếu phê duyệt CR2 qua NC-01. Đánh giá tính minh bạch của hồ sơ, không xác nhận CR2 đã được duyệt. |
| FB-004.4 | Kiểm soát phiên bản | Đủ | [35](V6/Report.pdf#page=35), [59](V6/Report.pdf#page=59) | Có mốc cha, bản vá và bundle. Cần bản cha để dùng bundle gia tăng. |
| FB-004.5 | Quản lý phát hành | Một phần | [36](V6/Report.pdf#page=36), [73](V6/Report.pdf#page=73), [84](V6/Report.pdf#page=84) | Có hồ sơ S6-05 nhưng câu về quyết định của PM mơ hồ. Phải khớp kết luận chưa đề nghị phát hành. |
| FB-004.6 | Kiểm toán cấu hình | Đủ | [32](V6/Report.pdf#page=32), [36](V6/Report.pdf#page=36) | Có NC, trạng thái xử lý và hồ sơ đối chiếu. Không phát hiện việc tự đóng NC chưa đủ căn cứ. |
| FB-004.7 | Kiểm soát tài liệu | Một phần | [36](V6/Report.pdf#page=36), [39](V6/Report.pdf#page=39), [67](V6/Report.pdf#page=67), [69](V6/Report.pdf#page=69) | Quy định đã có, nhưng trạng thái độ phủ chưa được đồng bộ qua các chương và CAPA. |
| FB-005.1 | Cổng phân tích tĩnh | Đủ | [32](V6/Report.pdf#page=32), [59](V6/Report.pdf#page=59) | Có cấu hình, chạy lại, số đo và trạng thái gốc. Kết quả RC-2 kiểm được từ JSON. Lỗi tổng hợp tính ở FB-003.4 và FB-006.1. |
| FB-005.2 | Đo tải | Đủ | [46](V6/Report.pdf#page=46), [60](V6/Report.pdf#page=60) | Tái tính đúng từ JTL. Kết luận chỉ áp dụng tải cục bộ. |
| FB-005.3 | Tự động hóa API và trình duyệt | Đủ | [43](V6/Report.pdf#page=43), [60](V6/Report.pdf#page=60) | Có SHA, kịch bản, log và đối chiếu nhãn API-10. Phép kiểm nội dung đơn giản chỉ xác nhận bước tương ứng. |
| FB-005.4 | Ngoại lệ minh chứng | Đủ | [35](V6/Report.pdf#page=35) | Đã nêu EXC-HASH-001. Tính lại kết quả bằng load.jtl, không cần tệp lỗi. |
| FB-005.5 | Phân loại lỗi | Đủ | [48](V6/Report.pdf#page=48), [83](V6/Report.pdf#page=83) | Tách 21 lỗi sản phẩm với 12 lỗi huấn luyện. Chỉ dùng KLOC của RC-1 để tham chiếu lịch sử. |
| FB-006.1 | Chỉ số quy trình và sản phẩm | Một phần | [25](V6/Report.pdf#page=25), [26](V6/Report.pdf#page=26), [60](V6/Report.pdf#page=60) | Có công thức và nguồn. Bảng 2.8 trộn mẫu số cổng, trạng thái và số đo tải giữa hai phiên bản. |
| FB-006.2 | Chi phí chất lượng | Đủ | [63](V6/Report.pdf#page=63), [64](V6/Report.pdf#page=64) | Có bốn nhóm, số ô và giả định ước tính. Chưa xác nhận thời lượng không làm mất giá trị đối chiếu nếu giữ nhãn ước tính. |
| FB-007.1 | CMMI và ISO | Đủ | [64](V6/Report.pdf#page=64), [65](V6/Report.pdf#page=65) | Có ánh xạ thực hành, mức tự đánh giá và việc tiếp theo. Bài nêu rõ lựa chọn ISO/IEC/IEEE 90003:2018. |
| FB-007.2 | Vai trò và độc lập | Đủ | [21](V6/Report.pdf#page=21), [23](V6/Report.pdf#page=23) | Phân việc và rà chéo phù hợp nhóm nhỏ, không đồng nhất kiểm tra chéo với PCG. |
| FB-007.3 | RCA và CAPA | Một phần | [66](V6/Report.pdf#page=66), [67](V6/Report.pdf#page=67), [69](V6/Report.pdf#page=69) | RCA-02 truy được. CAPA-04 trong Bảng 5.7 và 5.8 chưa thống nhất về độ phủ. |
| FB-007.4 | Ca cải tiến | Đủ | [58](V6/Report.pdf#page=58), [66](V6/Report.pdf#page=66) | DEF-16 có mốc phát hiện, sửa, thử đúng hạn, thử lặp và biện pháp phòng ngừa. Chưa suy rộng thành hiệu lực lâu dài. |
| FB-007.5 | Đã kiểm chứng và đề xuất | Một phần | [67](V6/Report.pdf#page=67), [68](V6/Report.pdf#page=68), [69](V6/Report.pdf#page=69), [72](V6/Report.pdf#page=72) | Phần độ phủ đã thực hiện trên RC-2 vẫn nằm trong mô tả chưa có. Tách lần đo đầu với kế hoạch mở rộng CI. |

## 4. Mục tiêu học phần A–I

**Giới hạn nguồn.** [Slide giới thiệu](QAQC_Document/1.1%20Gioi%20thieu%20mon%20hoc.pdf#page=2) trang 2 nêu năm mục tiêu, trang 3 nêu bảy chương, trang 4 là lịch học. Chưa tìm thấy bản ghi nguyên văn chín mục A–I trong kho hay Drive đã tra. Feedback xác định E và F, gộp G–I. A–D và cách chia riêng G–I dưới đây là khung đối chiếu tạm theo nội dung môn học, không phải tên mục tiêu chính thức. Không chấm điểm chính thức theo chữ cái.

| Mã | Nội dung dùng để rà | Nhận định |
|---|---|---|
| A | Vai trò QA và QC | Có dẫn chứng phân tách hoạt động kiểm soát quy trình, sản phẩm và bên xác nhận. Trang 21–23, 49. |
| B | Kế hoạch chất lượng | Có mục tiêu, phân công, cổng. Hiệu lực phòng ngừa trước Sprint 7 chỉ chứng minh một phần. Trang 18–24, 39. |
| C | Rà soát, thiết kế và thực thi | Có kiểm tra biên, giữ chỗ và kiểm tra lặp. Tranh chỗ nối tiếp chưa chứng minh đồng thời. Trang 42, 58–60. |
| D | Công cụ và bằng chứng | Có log và kịch bản đối chiếu. Phải đồng bộ trạng thái SonarQube và độ phủ. Trang 26, 59–60. |
| E | SCM | Đã trình bày bảy nội dung. Mâu thuẫn bản chốt, thiếu phê duyệt CR2 và hồ sơ Máy 1 làm giảm sức thuyết phục. Trang 34–36, 84. |
| F | Chỉ số và CoQ | Có công thức, ô nguồn, bốn nhóm và giới hạn ước lượng. Số liệu sản phẩm cần ghi mốc riêng. Trang 25–26, 63–64. |
| G | Tiêu chuẩn quy trình | Có áp dụng theo chủ đề CMMI và ISO, giải thích lựa chọn 90003:2018. Nên chỉ rõ đầu ra nào làm căn cứ đánh giá. Trang 64–65. |
| H | Trách nhiệm và độc lập | Có kiểm tra chéo. Người thực hiện nội bộ không thể xác nhận thay PCG. Trang 21–23, 73. |
| I | Cải tiến và phòng ngừa | DEF-16 có kiểm chứng tốt trên dữ liệu thử. CAPA-04 cần thống nhất trạng thái. Chưa chứng minh phòng ngừa qua nhiều lần triển khai. Trang 66–72. |

## 5. Câu hỏi dễ gặp khi bảo vệ

1. **Đang đánh giá bản nào, và bằng cách nào lấy được bản đó?** RC-2 ddfab9f là bản cuối. Từ RC-1 c54de06 áp dụng Git bundle theo README, kiểm SHA trước khi chạy. Bảng 3.7 hiện cần sửa.
2. **Vì sao 49/49 ca đạt mà PCG chỉ đạt 28/64?** Khác bộ ca, phiên bản, thời điểm và người xác nhận. Dùng UAT-21 để minh họa sự khác nhau giữa phản hồi mô phỏng và giao dịch tại cổng của PCG.
3. **19/19, 10/10, 29/29 và 21/21 có cộng được không?** Không. Đó là các phép kiểm, một bộ chạy ngoài, xác nhận API và bước trình duyệt. Có hành vi trùng và có kiểm tra phụ dùng chung.
4. **Độ phủ 7,6% sao vẫn đạt cổng?** Điều kiện phủ mã mới và tổng độ phủ có mẫu số khác nhau. Cho xem new_lines.json và gate.json.
5. **Hai phiên có chứng minh không bán vượt chỗ khi cùng lúc không?** Chưa. Phép thử xác nhận phiên sau bị từ chối sau khi phiên đầu giữ chỗ. Chưa có phép thử hai giao dịch đồng thời.
6. **11 giờ có phải chi phí sửa lỗi không?** Không. Tám việc ở WBS gồm nhiều loại hoạt động. Chỉ dùng chênh lệch để giải thích kế hoạch và giả định, không cộng vào chi phí thực tế.
7. **SQA đã ngăn được lỗi nào trước khi phát sinh?** Chỉ viện dẫn hoạt động có bằng chứng đúng thời điểm. Với DEF-16, nêu phát hiện và khắc phục đã kiểm chứng, còn hiệu lực phòng ngừa lâu dài là việc cần theo dõi.
8. **Đạt cổng kỹ thuật có đủ phát hành không?** Chưa. QO-02, NC-04 và quyết định nghiệm thu là các điều kiện riêng.

## 6. Kết luận nộp bài

Nếu giữ nguyên V6, rủi ro lớn nhất là bị hỏi tại sao phản biện số 3 yêu cầu một phiên bản nhưng bảng quản lý cấu hình lại phủ nhận bản chốt. Sửa ba dòng ưu tiên 1, đồng bộ cách diễn đạt ở ba dòng ưu tiên 2 và thử quyền đọc các bằng chứng chính trước khi nộp. Giữ nguyên hai quyết định B. Không cần tạo thêm lượt PCG hoặc tự bổ sung giờ công để xử lý các mâu thuẫn này.
