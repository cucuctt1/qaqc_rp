# Đối chiếu phản biện vòng 2 · LocalTour V6

Ngày 17/12/2026. Đối chiếu 7 nhóm trong feedback qaqc.docx theo 36 mã của ma trận dự án. Đây là đánh giá nội bộ về hồ sơ. Kết luận của giảng viên và nghiệm thu sản phẩm là hai quyết định riêng.

**Kết luận.** Cả 7 nhóm có vị trí giải trình. V6 bổ sung bằng chứng kỹ thuật còn thiếu ở V5 và chốt hai giới hạn. Chưa thể xác định nguyên nhân chi tiết cho 25 ca UAT một phần, chưa có phê duyệt CR2 đầy đủ, chưa có số giờ thực tế của tám việc. Không quy đổi tỷ lệ có tài liệu thành xác suất PASS.

[Báo cáo](Report.pdf) · [Giải trình](Response.pdf) · [Hồi quy 36 mã](Regression.html) · [Đối soát giờ](Effort.md)

| Yêu cầu | Trang V5 | Vị trí V6 | Kết quả đối chiếu và giới hạn |
|---|---|---|---|
| FB-001.1 | 22, 27 | [Bảng 2.4 tr. 22](Report.pdf#page=22), [Bảng 3.1 tr. 27](Report.pdf#page=27) | Hoạt động theo bảy Sprint và hồ sơ rà soát. |
| FB-001.2 | 22, 22 | [Hình 2.1 tr. 22](Report.pdf#page=22), [Bảng 2.4 tr. 22](Report.pdf#page=22) | Sơ đồ các cổng đi kèm bảng từng Sprint. |
| FB-001.3 | 21, 23 | [Bảng 2.3 tr. 21](Report.pdf#page=21), [Bảng 2.5 tr. 23](Report.pdf#page=23) | Phân công và trách nhiệm kiểm tra chéo. |
| FB-001.4 | 22, 39 | [Hình 2.1 tr. 22](Report.pdf#page=22), [Bảng 3.11 tr. 39](Report.pdf#page=39) | Điều kiện chuyển giai đoạn và cổng nghiệm thu còn mở. |
| FB-001.5 | 22, 34 | [Bảng 2.4 tr. 22](Report.pdf#page=22), [Bảng 3.7 tr. 34](Report.pdf#page=34) | Tách hồ sơ trong Sprint, kiểm tra tháng 12 và kế hoạch về sau. |
| FB-001.6 | 36, 39 | [Bảng 3.9 tr. 36](Report.pdf#page=36), [Bảng 3.11 tr. 39](Report.pdf#page=39) | Không quy kế hoạch SQA ngày 02/12 thành kiểm soát đã vận hành ở Sprint 1–6. |
| FB-002.1 | 54, 75, 77, 81 | [Bảng 4.10 tr. 54](Report.pdf#page=54), [Bảng A.1 tr. 76](Report.pdf#page=76), [Bảng B.2 tr. 78](Report.pdf#page=78), [Bảng B.3 tr. 82](Report.pdf#page=82) | Truy từ 49 TC sang yêu cầu và 64 UAT. Quan hệ nhiều chiều, không cộng hai mẫu. |
| FB-002.2 | 76, 77 | [Bảng B.1 tr. 77](Report.pdf#page=77), [Bảng B.2 tr. 78](Report.pdf#page=78) | 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị không chứng minh nguyên nhân PCG. |
| FB-002.3 | 58, 59 | [Bảng 4.14 tr. 58](Report.pdf#page=58), [Bảng 4.15 tr. 59](Report.pdf#page=59), [Bảng 4.16 tr. 60](Report.pdf#page=60) | RC-2 có kiểm chứng hành vi liên quan 36 mã. Một số chỉ ở mức giao diện, CSDL hoặc mô phỏng. |
| FB-002.4 | 49, 57 | [Bảng 4.7 tr. 49](Report.pdf#page=49), [Bảng 4.13 tr. 57](Report.pdf#page=57) | Phân biệt kiểm tra lỗi đã sửa, hồi quy và xác nhận của người dùng. |
| FB-002.5 | 61, 76 | [Bảng 5.2 tr. 62](Report.pdf#page=62), [Bảng B.1 tr. 77](Report.pdf#page=77) | QO-02 chưa đạt, 28/61 Must. Ba Should đều một phần. |
| FB-002.6 | 77, 61 | [Bảng B.2 tr. 78](Report.pdf#page=78), [Bảng 5.2 tr. 62](Report.pdf#page=62) | Bảo lưu 19/11, ghi rõ không thể tổ chức thêm UAT độc lập. NC-04 vẫn mở. |
| FB-003.1 | 34, 59 | [Bảng 3.7 tr. 34](Report.pdf#page=34), [Bảng 4.15 tr. 59](Report.pdf#page=59) | V5 còn dùng RC-1 làm mốc chính ở chương mở đầu. V6 chốt RC-2 ddfab9f và giữ RC-1 để đối chứng. |
| FB-003.2 | 41, 59 | [Bảng 4.1 tr. 41](Report.pdf#page=41), [Bảng 4.15 tr. 59](Report.pdf#page=59), [Bảng 4.16 tr. 60](Report.pdf#page=60) | Phân biệt PHP 8.4.0 trên RC-1 ngày 16/12 với PHP 8.2.12 trên RC-2 và CSDL tạm. |
| FB-003.3 | 59 | [Bảng 4.15 tr. 59](Report.pdf#page=59), [Bảng 4.16 tr. 60](Report.pdf#page=60) | V5 thiếu lượt chạy ba công cụ trên RC-2. V6 bổ sung Newman, Selenium và JMeter. |
| FB-003.4 | 33 | [Bảng 3.5 tr. 33](Report.pdf#page=33), [Bảng 4.16 tr. 60](Report.pdf#page=60) | Dashboard V6 nối mã ca, yêu cầu và log. Excel lưu lịch sử, không ghi đè ngày chạy ban đầu. |
| FB-003.5 | 55 | [Bảng 4.11 tr. 55](Report.pdf#page=55), [Bảng 4.16 tr. 60](Report.pdf#page=60) | Không suy rộng 49/49 lịch sử hoặc tải máy cục bộ cho bản triển khai. |
| FB-004.1 | 35 | [Bảng 3.8 tr. 35](Report.pdf#page=35) | Kế hoạch kiểm soát cấu hình, phê duyệt và khôi phục được đánh dấu là đề xuất. |
| FB-004.2 | 35, 59 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng 4.15 tr. 59](Report.pdf#page=59) | Định danh mã, SQL, tài liệu và bản thử bằng SHA. Có bundle và bản vá. |
| FB-004.3 | 32, 35 | [Bảng 3.4 tr. 32](Report.pdf#page=32), [Bảng 3.8 tr. 35](Report.pdf#page=35) | CR2 chưa đủ bằng chứng phê duyệt chính thức, NC-01 chưa thể xác nhận đóng. CR2 khác RC-2. |
| FB-004.4 | 35, 59 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng 4.15 tr. 59](Report.pdf#page=59) | Lưu mốc phiên bản cha và ba commit con. RC-2 chưa push lên kho mã nguồn. |
| FB-004.5 | 35, 83 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng C.2 tr. 84](Report.pdf#page=84) | S6-05 có biên bản đầy đủ trên hai máy. Máy 1 còn thiếu bảng từng bước. Chưa phát hành. |
| FB-004.6 | 32, 35 | [Bảng 3.4 tr. 32](Report.pdf#page=32), [Bảng 3.8 tr. 35](Report.pdf#page=35) | Theo dõi NC-01–04 và kiểm tra tính toàn vẹn gói. Chưa đủ căn cứ đóng mọi NC. |
| FB-004.7 | 35, 89 | [Bảng 3.8 tr. 35](Report.pdf#page=35), [Bảng G.2 tr. 90](Report.pdf#page=90) | Đối chiếu README, SRS, RTM và chỉ mục phiên bản. Quyền xem từ tài khoản phản biện chưa được thử. |
| FB-005.1 | 32, 59 | [Hình 3.2 tr. 32](Report.pdf#page=32), [Bảng 4.15 tr. 59](Report.pdf#page=59) | RC-1 lỗi, RC-2 đạt 9 điều kiện trả về, giữ 11 ngưỡng. Độ phủ toàn dự án 7,6%. |
| FB-005.2 | 46 | [Bảng 4.5 tr. 46](Report.pdf#page=46), [Bảng 4.16 tr. 60](Report.pdf#page=60) | Bổ sung 500 mẫu RC-2, thời gian, thông lượng và tỷ lệ lỗi. Không so như hai máy đồng nhất. |
| FB-005.3 | 43 | [Bảng 4.3 tr. 43](Report.pdf#page=43), [Bảng 4.16 tr. 60](Report.pdf#page=60) | Bổ sung log Postman và Selenium đúng RC-2. API-10 kiểm tra sức chứa thuộc FR-14. |
| FB-005.4 | 46, 89 | [Bảng 4.5 tr. 46](Report.pdf#page=46), [Bảng G.1 tr. 90](Report.pdf#page=90) | Giữ ngoại lệ EXC-HASH-001 và loại DEV-EV-R1-008 khỏi số liệu. |
| FB-005.5 | 48, 82 | [Bảng 4.6 tr. 48](Report.pdf#page=48), [Bảng C.1 tr. 83](Report.pdf#page=83) | Phân biệt 21 lỗi dự án với 12 lỗi chủ động đưa vào bài tập. |
| FB-006.1 | 25, 26 | [Bảng 2.7 tr. 25](Report.pdf#page=25), [Bảng 2.8 tr. 26](Report.pdf#page=26) | Tách chỉ số quy trình và sản phẩm. Mật độ lịch sử dùng KLOC RC-1 làm tham chiếu. |
| FB-006.2 | 63, 63 | [Bảng 5.3 tr. 64](Report.pdf#page=64), [Bảng 5.4 tr. 64](Report.pdf#page=64) | Bốn nhóm CoQ. 202,2 giờ chỉ là kịch bản ước tính. Không cộng 11 giờ dự toán vào thực tế. |
| FB-007.1 | 64 | [Bảng 5.5 tr. 65](Report.pdf#page=65) | Ánh xạ thực hành CMMI và ISO, đánh giá mức thực hiện và khoảng trống, không tuyên bố chứng nhận. |
| FB-007.2 | 21, 23 | [Bảng 2.3 tr. 21](Report.pdf#page=21), [Bảng 2.5 tr. 23](Report.pdf#page=23) | Vai trò PM, Dev, QA, QC, PCG và giới hạn độc lập của nhóm nhỏ. |
| FB-007.3 | 65, 66 | [Bảng 5.6 tr. 66](Report.pdf#page=66), [Bảng 5.7 tr. 67](Report.pdf#page=67) | RCA-02 và CAPA-02 liên kết DEF-16. Phân tích 5 Why ở sổ Root_Cause_Analysis. |
| FB-007.4 | 58, 65 | [Bảng 4.14 tr. 58](Report.pdf#page=58), [Bảng 5.6 tr. 66](Report.pdf#page=66) | Giữ chỗ trả đúng hai chỗ một lần, giữ nguyên đơn chờ đối soát. Chưa kiểm chứng dài hạn trên hosting. |
| FB-007.5 | 66, 69 | [Bảng 5.7 tr. 67](Report.pdf#page=67), [Bảng 5.9 tr. 70](Report.pdf#page=70) | Phân biệt kết quả đã thử với biện pháp phòng ngừa và chỉ số theo dõi về sau. |