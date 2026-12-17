# Đối chiếu phản biện vòng 2 · LocalTour V7

Ngày 17/12/2026. Đối chiếu 7 nhóm trong feedback qaqc.docx theo 36 mã của ma trận dự án. Đây là đánh giá nội bộ về hồ sơ. Kết luận của giảng viên và nghiệm thu sản phẩm là hai quyết định riêng.

**Kết luận.** Có vị trí giải trình cho cả bảy nhóm. Còn 25 ca một phần thiếu mô tả chi tiết, phạm vi CR2 ngày 15/11 cần đối chiếu và tám việc chưa xác nhận giờ thực tế. QO-02 chưa đạt. Không suy ra quyết định của giảng viên từ số mục có giải trình.

[Báo cáo](Report.pdf) · [Giải trình](Response.pdf) · [Hồi quy 36 mã](Regression.html) · [Đối soát giờ](Effort.md)

## Kết quả rà soát theo phản biện vòng 1

Mốc so sánh là `Đồ án QAQC.docx`. Phản biện nêu 7 nhóm. Nhóm triển khai tách thành 36 mã để truy vết. Cả 36 mã có vị trí giải trình. Số mã này không thể quy đổi thành tỷ lệ nghiệm thu.

| Nhóm | Đã đối chiếu trong báo cáo | Giới hạn còn lại |
|---|---|---|
| 1. SQA qua các Sprint | Hình 2.1 và Bảng 2.4–2.5 nối cổng kiểm soát với hoạt động, người phụ trách và hồ sơ từng Sprint. | Kế hoạch lập ngày 02/12 là tài liệu hồi tố. Một số mốc thiếu biên bản chi tiết. |
| 2. Kiểm thử và UAT | Bảng B.2 đối chiếu 64 ca. Sheet Hồi quy chỉ rõ phạm vi kiểm tra nội bộ của 36 mã. | Giữ 28/61 Must đạt. Có 25 ca một phần thiếu ghi chú chi tiết. PCG không thể tổ chức phiên mới nên QO-02 chưa đạt. |
| 3. Phiên bản đánh giá | Bảng 3.7, 4.1 và 4.15–4.16 tách RC-2 ddfab9f khỏi RC-1 c54de06. | 49/49 là tổng hợp lịch sử. Một số phép kiểm RC-2 chỉ bao phủ từng hành vi. |
| 4. Quản lý cấu hình | Mục 3.2.6 và Bảng 3.8 trình bày bảy hoạt động SCM. | Lê Minh Anh đã duyệt CR2 ngày 13/11/2026. Cần đối chiếu phần bổ sung ngày 15/11. Máy 1 thiếu B01–B19. G5 và NC-04 còn mở. |
| 5. Minh chứng thực nghiệm | Bảng 4.15–4.16 tách số đo công cụ. Bảng 4.6 và C.1 tách 21 lỗi dự án khỏi 12 lỗi huấn luyện. | DEV-EV-R1-008 đã bị loại khỏi số liệu. Chưa xác định được nguyên nhân lệch mã băm. Tải chỉ đo cục bộ. |
| 6. Đo lường và chi phí | Bảng 2.7–2.8 tách chỉ số quy trình và sản phẩm. Bảng 5.3–5.4 nêu bốn nhóm chi phí cùng giả định. | 11 giờ của tám việc là dự toán. Không ghi nhận là chi phí thực tế. |
| 7. Tiêu chuẩn và cải tiến | Bảng 5.5–5.9 nối CMMI và hướng dẫn ISO với RCA, CAPA và tình huống DEF-16. | Chưa xác nhận hiệu lực phòng ngừa dài hạn. CAPA-04 còn mở, độ phủ dòng toàn dự án là 7,6%. |

### Đánh dấu thay đổi trong báo cáo

Báo cáo vòng 1 có 38 bảng, bản sửa có 57 bảng. Đã kiểm tra toàn bộ chữ trong 19 bảng bổ sung và Bảng 4.11 viết lại từ Bảng 4.8 cũ, gồm cả hàng tiêu đề và nội dung 954 ô có chữ. Bảng G.2 dùng lại danh mục cuối bản gốc nên chỉ tô tiêu đề mới và các ô thay đổi. Hình 2.1 và 3.2 có viền vàng để giữ rõ chi tiết hình.

Mục lục, danh mục hình và danh mục bảng có 43 dòng mới hoặc đổi tên và 109 dòng chỉ đổi số trang. Trong mục lục, danh mục hình và danh mục bảng, chỉ tô vàng cả tên lẫn số trang khi mục được thêm mới hoặc đổi tên. Các dòng chỉ đổi số trang không tô vàng. Đã đối chiếu 79 tham chiếu trong bảng dưới và 37 tham chiếu trong bản giải trình với PDF 99 trang.

## Chi tiết 36 mã

| Yêu cầu | Trang V6 | Vị trí V7 | Kết quả đối chiếu và giới hạn |
|---|---|---|---|
| FB-001.1 | 22, 27 | [Bảng 2.4 tr. 22](Report.pdf#page=22), [Bảng 3.1 tr. 27](Report.pdf#page=27) | Hoạt động theo bảy Sprint và hồ sơ rà soát. |
| FB-001.2 | 22, 22 | [Hình 2.1 tr. 22](Report.pdf#page=22), [Bảng 2.4 tr. 22](Report.pdf#page=22) | Sơ đồ các cổng đi kèm bảng từng Sprint. |
| FB-001.3 | 21, 23 | [Bảng 2.3 tr. 21](Report.pdf#page=21), [Bảng 2.5 tr. 23](Report.pdf#page=23) | Phân công và trách nhiệm kiểm tra chéo. |
| FB-001.4 | 22, 39 | [Hình 2.1 tr. 22](Report.pdf#page=22), [Bảng 3.11 tr. 39](Report.pdf#page=39) | Điều kiện chuyển giai đoạn và cổng nghiệm thu còn mở. |
| FB-001.5 | 22, 34 | [Bảng 2.4 tr. 22](Report.pdf#page=22), [Bảng 3.7 tr. 34](Report.pdf#page=34) | Tách hồ sơ trong Sprint, kiểm tra tháng 12 và kế hoạch về sau. |
| FB-001.6 | 36, 39 | [Bảng 3.9 tr. 36](Report.pdf#page=36), [Bảng 3.11 tr. 39](Report.pdf#page=39) | Không quy kế hoạch SQA ngày 02/12 thành kiểm soát đã vận hành ở Sprint 1–6. |
| FB-002.1 | 54, 76, 78, 82 | [Bảng 4.10 tr. 53](Report.pdf#page=53), [Bảng A.1 tr. 75](Report.pdf#page=75), [Bảng B.2 tr. 77](Report.pdf#page=77), [Bảng B.3 tr. 81](Report.pdf#page=81) | Truy từ 49 TC sang yêu cầu và 64 UAT. Quan hệ nhiều chiều, không cộng hai mẫu. |
| FB-002.2 | 77, 78 | [Bảng B.1 tr. 76](Report.pdf#page=76), [Bảng B.2 tr. 77](Report.pdf#page=77) | 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị không chứng minh nguyên nhân PCG. |
| FB-002.3 | 58, 59, 60 | [Bảng 4.14 tr. 57](Report.pdf#page=57), [Bảng 4.15 tr. 58](Report.pdf#page=58), [Bảng 4.16 tr. 59](Report.pdf#page=59) | RC-2 có kiểm chứng hành vi liên quan 36 mã. Một số chỉ ở mức giao diện, CSDL hoặc mô phỏng. |
| FB-002.4 | 49, 57 | [Bảng 4.7 tr. 48](Report.pdf#page=48), [Bảng 4.13 tr. 56](Report.pdf#page=56) | Phân biệt kiểm tra lỗi đã sửa, hồi quy và xác nhận của người dùng. |
| FB-002.5 | 62, 77 | [Bảng 5.2 tr. 61](Report.pdf#page=61), [Bảng B.1 tr. 76](Report.pdf#page=76) | QO-02 chưa đạt, 28/61 Must. Ba Should đều một phần. |
| FB-002.6 | 78, 62 | [Bảng B.2 tr. 77](Report.pdf#page=77), [Bảng 5.2 tr. 61](Report.pdf#page=61) | Bảo lưu 19/11, ghi rõ không thể tổ chức thêm UAT độc lập. NC-04 vẫn mở. |
| FB-003.1 | 34, 59 | [Bảng 3.7 tr. 34](Report.pdf#page=34), [Bảng 4.15 tr. 58](Report.pdf#page=58) | Bảng 3.7 ghi RC-2 ddfab9f là bản đánh giá cuối. RC-1 c54de06 là mốc đối chứng. |
| FB-003.2 | 41, 59, 60 | [Bảng 4.1 tr. 40](Report.pdf#page=40), [Bảng 4.15 tr. 58](Report.pdf#page=58), [Bảng 4.16 tr. 59](Report.pdf#page=59) | Phân biệt PHP 8.4.0 trên RC-1 ngày 16/12 với PHP 8.2.12 trên RC-2 và CSDL tạm. |
| FB-003.3 | 59, 60 | [Bảng 4.15 tr. 58](Report.pdf#page=58), [Bảng 4.16 tr. 59](Report.pdf#page=59) | Có log Newman, Selenium và JMeter trên RC-2. Không thay số liệu lịch sử RC-1. |
| FB-003.4 | 33, 60 | [Bảng 3.5 tr. 33](Report.pdf#page=33), [Bảng 4.16 tr. 59](Report.pdf#page=59), [Bảng 2.8 tr. 26](Report.pdf#page=26), [Bảng 5.1 tr. 60](Report.pdf#page=60) | Sheet Thực thi trong LocalTour-MinhChung.xlsx tách log CSDL và HTTP của TC-11, TC-28 theo từng lượt. |
| FB-003.5 | 55, 60 | [Bảng 4.11 tr. 54](Report.pdf#page=54), [Bảng 4.16 tr. 59](Report.pdf#page=59), [Bảng 5.2 tr. 61](Report.pdf#page=61) | Không suy rộng 49/49 lịch sử hoặc tải máy cục bộ cho bản triển khai. |
| FB-004.1 | 35 | [Bảng 3.8 tr. 35](Report.pdf#page=35) | Kế hoạch kiểm soát cấu hình, phê duyệt và khôi phục được đánh dấu là đề xuất. |
| FB-004.2 | 35, 59 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng 4.15 tr. 58](Report.pdf#page=58) | Định danh mã, SQL, tài liệu và bản thử bằng SHA. Gói nộp lưu ba commit trong Evidence/RC2.bundle. |
| FB-004.3 | 32, 35 | [Bảng 3.4 tr. 32](Report.pdf#page=32), [Bảng 3.8 tr. 35](Report.pdf#page=35) | Lê Minh Anh đã duyệt CR2 ngày 13/11/2026. Sau khi nộp, nhóm báo PCG đọc. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi “Đã phê duyệt” và quyết định “Duyệt”. Cần đối chiếu FR-31–36 bổ sung ngày 15/11. NC-01 còn mở. |
| FB-004.4 | 35, 59 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng 4.15 tr. 58](Report.pdf#page=58) | Lưu mốc phiên bản cha và ba commit con. RC-2 chưa push lên kho mã nguồn. |
| FB-004.5 | 35, 84 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng C.2 tr. 83](Report.pdf#page=83) | G5 và NC-04 còn mở. Chưa đề nghị phát hành. Máy 1 còn thiếu biên bản từng bước S6-05. |
| FB-004.6 | 32, 35 | [Bảng 3.4 tr. 32](Report.pdf#page=32), [Bảng 3.8 tr. 35](Report.pdf#page=35) | Theo dõi NC-01–04 và kiểm tra tính toàn vẹn gói. Chưa đủ căn cứ đóng mọi NC. |
| FB-004.7 | 35, 90 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng G.2 tr. 97](Report.pdf#page=97) | Đối chiếu README, SRS, RTM và chỉ mục phiên bản. Quyền xem từ tài khoản phản biện chưa được thử. |
| FB-005.1 | 32, 59 | [Hình 3.2 tr. 32](Report.pdf#page=32), [Bảng 4.15 tr. 58](Report.pdf#page=58), [Bảng 2.8 tr. 26](Report.pdf#page=26) | Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Hai mẫu số thuộc hai lần quét. |
| FB-005.2 | 46, 60 | [Bảng 4.5 tr. 45](Report.pdf#page=45), [Bảng 4.16 tr. 59](Report.pdf#page=59) | Bổ sung 500 mẫu RC-2, thời gian, thông lượng và tỷ lệ lỗi. Không so như hai máy đồng nhất. |
| FB-005.3 | 43, 60 | [Bảng 4.3 tr. 42](Report.pdf#page=42), [Bảng 4.16 tr. 59](Report.pdf#page=59) | Bổ sung log Postman và Selenium đúng RC-2. API-10 kiểm tra sức chứa thuộc FR-14. |
| FB-005.4 | 46, 90 | [Bảng 4.5 tr. 45](Report.pdf#page=45), [Bảng G.1 tr. 96](Report.pdf#page=96) | Giữ ngoại lệ EXC-HASH-001 và loại DEV-EV-R1-008 khỏi số liệu. |
| FB-005.5 | 48, 83 | [Bảng 4.6 tr. 47](Report.pdf#page=47), [Bảng C.1 tr. 82](Report.pdf#page=82) | Phân biệt 21 lỗi dự án với 12 lỗi chủ động đưa vào bài tập. |
| FB-006.1 | 25, 26 | [Bảng 2.7 tr. 25](Report.pdf#page=25), [Bảng 2.8 tr. 26](Report.pdf#page=26) | Bảng 2.8 tách kết quả cổng và tải theo bản. Mật độ lỗi tích lũy giữ KLOC tham chiếu RC-1. |
| FB-006.2 | 64, 64 | [Bảng 5.3 tr. 63](Report.pdf#page=63), [Bảng 5.4 tr. 63](Report.pdf#page=63) | Bốn nhóm CoQ. 202,2 giờ chỉ là kịch bản ước tính. Không cộng 11 giờ dự toán vào thực tế. |
| FB-007.1 | 65 | [Bảng 5.5 tr. 64](Report.pdf#page=64) | Ánh xạ thực hành CMMI và ISO, đánh giá mức thực hiện và khoảng trống, không tuyên bố chứng nhận. |
| FB-007.2 | 21, 23 | [Bảng 2.3 tr. 21](Report.pdf#page=21), [Bảng 2.5 tr. 23](Report.pdf#page=23) | Vai trò PM, Dev, QA, QC, PCG và giới hạn độc lập của nhóm nhỏ. |
| FB-007.3 | 66, 67 | [Bảng 5.6 tr. 65](Report.pdf#page=65), [Bảng 5.7 tr. 66](Report.pdf#page=66) | RCA-02 và CAPA-02 liên kết DEF-16. Phân tích 5 Why ở sổ Root_Cause_Analysis. |
| FB-007.4 | 58, 66 | [Bảng 4.14 tr. 57](Report.pdf#page=57), [Bảng 5.6 tr. 65](Report.pdf#page=65) | Giữ chỗ trả đúng hai chỗ một lần, giữ nguyên đơn chờ đối soát. Chưa kiểm chứng dài hạn trên hosting. |
| FB-007.5 | 67, 70 | [Bảng 5.7 tr. 66](Report.pdf#page=66), [Bảng 5.9 tr. 69](Report.pdf#page=69), [Bảng 5.8 tr. 67](Report.pdf#page=67) | CAPA-04 đã đo độ phủ dòng trên RC-2, còn mở cho việc mở rộng kiểm thử và tích hợp CI. |
