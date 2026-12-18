# Đối chiếu phản biện vòng 2 · LocalTour

Ngày 17/12/2026. Đối chiếu 7 nhóm trong feedback qaqc.docx theo 36 mã của ma trận dự án. Đây là đánh giá nội bộ về hồ sơ. Kết luận của giảng viên và nghiệm thu sản phẩm là hai quyết định riêng.

**Kết luận.** Có vị trí giải trình cho cả bảy nhóm. Còn 25 ca một phần thiếu mô tả chi tiết, NC-01 cần đối chiếu hồ sơ gốc và tám việc chưa xác nhận giờ thực tế. QO-02 chưa đạt. Không suy ra quyết định của giảng viên từ số mục có giải trình.

[Báo cáo](../../Nhóm03_RevisedReport.pdf) · [Giải trình](../../Nhóm03_ResponseToReviewer.pdf) · [Hồi quy 36 mã](Regression.html) · [Đối soát giờ](Effort.md)

## Kết quả rà soát theo phản biện vòng 1

Mốc so sánh là `Đồ án QAQC.docx`. Phản biện nêu 7 nhóm. Nhóm triển khai tách thành 36 mã để truy vết. Cả 36 mã có vị trí giải trình. Số mã này không thể quy đổi thành tỷ lệ nghiệm thu. Cột Vị trí vòng 1 ghi số bảng và trang trong báo cáo vòng 1 (84 trang); “mới” là bảng, hình hoặc đoạn thêm ở vòng 2.

| Nhóm | Đã đối chiếu trong báo cáo | Giới hạn còn lại |
|---|---|---|
| 1. SQA qua các Sprint | Hình 2.1 và Bảng 2.4–2.5 nối cổng kiểm soát với hoạt động, người phụ trách và hồ sơ từng Sprint. | Kế hoạch lập ngày 02/12 là tài liệu hồi tố. G1–G5 được hệ thống hóa khi lập báo cáo (12/2026), không vận hành như thủ tục trong Sprint. Một số mốc thiếu biên bản chi tiết. |
| 2. Kiểm thử và UAT | Bảng B.2 đối chiếu 64 ca. Sheet Hồi quy chỉ rõ phạm vi kiểm tra nội bộ của 36 mã. | Giữ 28/61 Must đạt. Có 25 ca một phần thiếu ghi chú chi tiết. Không tổ chức lại UAT trong khuôn khổ đồ án nên QO-02 chưa đạt. |
| 3. Phiên bản đánh giá | Bảng 3.7, 4.1 và 4.15–4.16 tách RC-2 ddfab9f khỏi RC-1 c54de06. | 49/49 là số liệu lịch sử. [TC-40](../QAQC/06_Final_Audit/TC40_Observation_Sheet.md) thiếu bằng chứng đọc hạn hủy. RC1-08 thiếu tệp JSON gốc. Một số phép kiểm RC-2 chỉ bao phủ từng hành vi. |
| 4. Quản lý cấu hình | Mục 3.2.6 và Bảng 3.8 trình bày bảy hoạt động SCM. | Lê Minh Anh (PCG) duyệt CR2 ngày 13/11/2026. Nhóm chuẩn hóa phiếu ngày 17/12/2026. NC-01 còn mở. Máy 1 thiếu B01–B19. G5 và NC-04 còn mở. |
| 5. Minh chứng thực nghiệm | Bảng 4.15–4.16 tách số đo công cụ. Bảng 4.6 và C.1 tách 21 lỗi dự án khỏi 12 lỗi huấn luyện. | DEV-EV-R1-008 đã bị loại khỏi số liệu. Chưa xác định được nguyên nhân lệch mã băm. Tải chỉ đo cục bộ. |
| 6. Đo lường và chi phí | Bảng 2.7–2.8 tách chỉ số quy trình và sản phẩm. Bảng 5.3–5.4 nêu bốn nhóm chi phí cùng giả định. | 11 giờ của tám việc là dự toán. Không ghi nhận là chi phí thực tế. |
| 7. Tiêu chuẩn và cải tiến | Bảng 5.5–5.9 nối CMMI và hướng dẫn ISO với RCA, CAPA và tình huống DEF-16. | Chưa xác nhận hiệu lực phòng ngừa dài hạn. CAPA-04 còn mở, độ phủ dòng toàn dự án là 7,6%. |

### Đánh dấu thay đổi trong báo cáo

Báo cáo vòng 1 có 38 bảng, bản sửa có 57 bảng. Các bảng bổ sung và Bảng 4.11 viết lại từ Bảng 4.8 cũ được tô vàng. Bảng G.2 dùng lại danh mục cuối bản gốc nên chỉ tô tiêu đề mới và các ô thay đổi. Hình 2.1 và 3.2 có viền vàng để giữ rõ chi tiết hình.

Các liên kết trong ma trận dưới đây dẫn đến trang tương ứng của Nhóm03_RevisedReport.pdf (100 trang). Bản giải trình trình bày 7 nhóm phản biện, mỗi nhóm có 5 phần. Xem Mục 2.2 về cách đếm mã RTM và Mục 3.2 về phạm vi kiểm tra NFR-09.

## Chi tiết 36 mã

| Yêu cầu | Vị trí vòng 1 | Vị trí trong báo cáo | Kết quả đối chiếu và giới hạn |
|---|---|---|---|
| FB-001.1 | mới; Bảng 3.1 tr. 24 | [Bảng 2.4 tr. 22](../../Nhóm03_RevisedReport.pdf#page=22), [Bảng 3.1 tr. 28](../../Nhóm03_RevisedReport.pdf#page=28) | Hoạt động theo bảy Sprint và hồ sơ rà soát. |
| FB-001.2 | mới; mới | [Hình 2.1 tr. 22](../../Nhóm03_RevisedReport.pdf#page=22), [Bảng 2.4 tr. 22](../../Nhóm03_RevisedReport.pdf#page=22) | Sơ đồ các cổng đi kèm bảng từng Sprint. |
| FB-001.3 | Bảng 2.3 tr. 21; mới | [Bảng 2.3 tr. 21](../../Nhóm03_RevisedReport.pdf#page=21), [Bảng 2.5 tr. 23](../../Nhóm03_RevisedReport.pdf#page=23) | Phân công và trách nhiệm kiểm tra chéo. |
| FB-001.4 | mới; Bảng 3.10 tr. 35 | [Hình 2.1 tr. 22](../../Nhóm03_RevisedReport.pdf#page=22), [Bảng 3.11 tr. 40](../../Nhóm03_RevisedReport.pdf#page=40) | Điều kiện chuyển giai đoạn và cổng nghiệm thu còn mở. |
| FB-001.5 | mới; Bảng 3.7 tr. 31 | [Bảng 2.4 tr. 22](../../Nhóm03_RevisedReport.pdf#page=22), [Bảng 3.7 tr. 35](../../Nhóm03_RevisedReport.pdf#page=35) | Tách hồ sơ trong Sprint, kiểm tra tháng 12 và kế hoạch về sau. |
| FB-001.6 | Bảng 3.8 tr. 32; Bảng 3.10 tr. 35 | [Bảng 3.9 tr. 37](../../Nhóm03_RevisedReport.pdf#page=37), [Bảng 3.11 tr. 40](../../Nhóm03_RevisedReport.pdf#page=40) | Không quy kế hoạch SQA ngày 02/12 thành kiểm soát đã vận hành ở Sprint 1–6. |
| FB-002.1 | mới; Bảng A.1 tr. 68; mới; mới | [Bảng 4.10 tr. 54](../../Nhóm03_RevisedReport.pdf#page=54), [Bảng A.1 tr. 76](../../Nhóm03_RevisedReport.pdf#page=76), [Bảng B.2 tr. 78](../../Nhóm03_RevisedReport.pdf#page=78), [Bảng B.3 tr. 82](../../Nhóm03_RevisedReport.pdf#page=82) | TC-01 đến TC-49 khớp danh mục và sổ đối soát đến 03/12. Chưa thấy bản chốt trước khi chạy. Giữ riêng 64 ca UAT. |
| FB-002.2 | Bảng B.1 tr. 69; mới | [Bảng B.1 tr. 77](../../Nhóm03_RevisedReport.pdf#page=77), [Bảng B.2 tr. 78](../../Nhóm03_RevisedReport.pdf#page=78) | 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị không chứng minh nguyên nhân PCG. |
| FB-002.3 | mới; mới; mới | [Bảng 4.14 tr. 58](../../Nhóm03_RevisedReport.pdf#page=58), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60) | RC-2 có kiểm chứng hành vi liên quan 36 mã. Một số chỉ ở mức giao diện, CSDL hoặc mô phỏng. |
| FB-002.4 | mới; mới | [Bảng 4.7 tr. 49](../../Nhóm03_RevisedReport.pdf#page=49), [Bảng 4.13 tr. 57](../../Nhóm03_RevisedReport.pdf#page=57) | Phân biệt kiểm tra lỗi đã sửa, hồi quy và xác nhận của người dùng. |
| FB-002.5 | Bảng 5.2 tr. 55; Bảng B.1 tr. 69 | [Bảng 5.2 tr. 62](../../Nhóm03_RevisedReport.pdf#page=62), [Bảng B.1 tr. 77](../../Nhóm03_RevisedReport.pdf#page=77) | QO-02 chưa đạt, 28/61 Must. Ba Should đều một phần. |
| FB-002.6 | mới; Bảng 5.2 tr. 55 | [Bảng B.2 tr. 78](../../Nhóm03_RevisedReport.pdf#page=78), [Bảng 5.2 tr. 62](../../Nhóm03_RevisedReport.pdf#page=62) | Bảo lưu kết quả PCG 19/11; không tổ chức lại UAT trong khuôn khổ đồ án. NC-04 vẫn mở. |
| FB-003.1 | Bảng 3.7 tr. 31; mới | [Bảng 3.7 tr. 35](../../Nhóm03_RevisedReport.pdf#page=35), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59) | Bảng 3.7 ghi RC-2 ddfab9f là bản đánh giá cuối. RC-1 c54de06 là mốc đối chứng. |
| FB-003.2 | Bảng 4.1 tr. 36; mới; mới | [Bảng 4.1 tr. 41](../../Nhóm03_RevisedReport.pdf#page=41), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60) | Phân biệt PHP 8.4.0 trên RC-1 ngày 16/12 với PHP 8.2.12 trên RC-2 và CSDL tạm. |
| FB-003.3 | mới; mới | [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60) | Có log Newman, Selenium và JMeter trên RC-2. Không thay số liệu lịch sử RC-1. |
| FB-003.4 | Bảng 3.5 tr. 30; mới; mới; Bảng 5.1 tr. 53 | [Bảng 3.5 tr. 34](../../Nhóm03_RevisedReport.pdf#page=34), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60), [Bảng 2.8 tr. 26](../../Nhóm03_RevisedReport.pdf#page=26), [Bảng 5.1 tr. 61](../../Nhóm03_RevisedReport.pdf#page=61) | RTM đếm 46 mã duy nhất trên 65 dòng. 19 mã lặp có cùng liên kết TC và UAT, trong đó 13 cặp khác nhãn baseline. 39/46 mã có liên kết tới phép kiểm RC-2. NFR-09 chỉ có [nhật ký đối soát TC-12](../Run6/modules/payment.log) ở dòng 48 và 58. TC-48 chưa chạy lại. Trang Thực thi tách log CSDL và HTTP của TC-11, TC-28. |
| FB-003.5 | Bảng 4.8 tr. 50; mới; Bảng 5.2 tr. 55 | [Bảng 4.11 tr. 55](../../Nhóm03_RevisedReport.pdf#page=55), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60), [Bảng 5.2 tr. 62](../../Nhóm03_RevisedReport.pdf#page=62) | Không suy rộng 49/49 lịch sử hoặc tải máy cục bộ cho bản triển khai. |
| FB-004.1 | mới | [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36) | Kế hoạch kiểm soát cấu hình, phê duyệt và khôi phục được đánh dấu là đề xuất. |
| FB-004.2 | mới; mới | [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59) | Định danh mã, SQL, tài liệu và bản thử bằng SHA. Gói nộp lưu ba commit trong Evidence/RC2.bundle. |
| FB-004.3 | Bảng 3.4 tr. 29; mới | [Bảng 3.4 tr. 33](../../Nhóm03_RevisedReport.pdf#page=33), [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36) | [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh (PCG) là người duyệt. Ngày duyệt là 13/11/2026. Nhóm chuẩn hóa phiếu vào ngày 17/12/2026. Hồ sơ ngày 14/11 (SRS v1.1, rủi ro R36, vấn đề I16) vẫn ghi CR2 chờ duyệt. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01. |
| FB-004.4 | mới; mới | [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59) | Lưu mốc phiên bản cha và ba commit con. RC-2 chưa push lên kho mã nguồn. |
| FB-004.5 | mới; Bảng C.2 tr. 71 | [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36), [Bảng C.2 tr. 84](../../Nhóm03_RevisedReport.pdf#page=84) | G5 và NC-04 còn mở. Chưa đề nghị phát hành. Máy 1 còn thiếu biên bản từng bước S6-05. |
| FB-004.6 | Bảng 3.4 tr. 29; mới | [Bảng 3.4 tr. 33](../../Nhóm03_RevisedReport.pdf#page=33), [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36) | Theo dõi NC-01–04 và kiểm tra tính toàn vẹn gói. Chưa đủ căn cứ đóng mọi NC. |
| FB-004.7 | mới; Phụ lục G tr. 81 (danh mục chưa đánh số) | [Bảng 3.8 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36), [Bảng G.2 tr. 98](../../Nhóm03_RevisedReport.pdf#page=98) | Đối chiếu README, SRS, RTM và chỉ mục phiên bản. Quyền xem từ tài khoản phản biện chưa được thử. |
| FB-005.1 | mới; mới; mới | [Hình 3.2 tr. 32](../../Nhóm03_RevisedReport.pdf#page=32), [Bảng 4.15 tr. 59](../../Nhóm03_RevisedReport.pdf#page=59), [Bảng 2.8 tr. 26](../../Nhóm03_RevisedReport.pdf#page=26) | Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Hai mẫu số thuộc hai lần quét. RC-2 xóa 7/8 cảnh báo RC-1, Web:S6845 còn mở. |
| FB-005.2 | Bảng 4.4 tr. 41; mới | [Bảng 4.5 tr. 46](../../Nhóm03_RevisedReport.pdf#page=46), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60) | Bổ sung 500 mẫu RC-2, thời gian, thông lượng và tỷ lệ lỗi. Không so như hai máy đồng nhất. |
| FB-005.3 | mới; mới | [Bảng 4.3 tr. 43](../../Nhóm03_RevisedReport.pdf#page=43), [Bảng 4.16 tr. 60](../../Nhóm03_RevisedReport.pdf#page=60) | Bổ sung log Postman và Selenium đúng RC-2. API-10 kiểm tra sức chứa thuộc FR-14. |
| FB-005.4 | mới; Bảng 5.3 tr. 58 | [Mục 3.2.5 tr. 36](../../Nhóm03_RevisedReport.pdf#page=36), [Bảng 5.7 tr. 67](../../Nhóm03_RevisedReport.pdf#page=67) | Giữ ngoại lệ EXC-HASH-001 và loại DEV-EV-R1-008 khỏi số liệu. |
| FB-005.5 | Bảng 4.5 tr. 43; Bảng C.1 tr. 70 | [Bảng 4.6 tr. 48](../../Nhóm03_RevisedReport.pdf#page=48), [Bảng C.1 tr. 82](../../Nhóm03_RevisedReport.pdf#page=82) | Phân biệt 21 lỗi dự án với 12 lỗi chủ động đưa vào bài tập. |
| FB-006.1 | mới; mới | [Bảng 2.7 tr. 26](../../Nhóm03_RevisedReport.pdf#page=26), [Bảng 2.8 tr. 26](../../Nhóm03_RevisedReport.pdf#page=26) | Bảng 2.8 tách kết quả cổng và tải theo bản. Tỷ số 0,94 dùng 21 lỗi qua nhiều phiên bản và 22,331 KLOC của RC-1. Chỉ dùng để tham chiếu. |
| FB-006.2 | mới; mới | [Bảng 5.3 tr. 64](../../Nhóm03_RevisedReport.pdf#page=64), [Bảng 5.4 tr. 64](../../Nhóm03_RevisedReport.pdf#page=64) | Bốn nhóm CoQ. 202,2 giờ chỉ là kịch bản ước tính. Không cộng 11 giờ dự toán vào thực tế. |
| FB-007.1 | mới | [Bảng 5.5 tr. 65](../../Nhóm03_RevisedReport.pdf#page=65) | Ánh xạ thực hành CMMI và ISO, đánh giá mức thực hiện và khoảng trống, không tuyên bố chứng nhận. |
| FB-007.2 | Bảng 2.3 tr. 21; mới | [Bảng 2.3 tr. 21](../../Nhóm03_RevisedReport.pdf#page=21), [Bảng 2.5 tr. 23](../../Nhóm03_RevisedReport.pdf#page=23) | Vai trò PM, Dev, QA, QC, PCG và giới hạn độc lập của nhóm nhỏ. |
| FB-007.3 | mới; Bảng 5.3 tr. 58 | [Bảng 5.6 tr. 66](../../Nhóm03_RevisedReport.pdf#page=66), [Bảng 5.7 tr. 67](../../Nhóm03_RevisedReport.pdf#page=67) | RCA-02 và CAPA-02 liên kết DEF-16. Phân tích 5 Why ở sổ Root_Cause_Analysis. |
| FB-007.4 | mới; mới | [Bảng 4.14 tr. 58](../../Nhóm03_RevisedReport.pdf#page=58), [Bảng 5.6 tr. 66](../../Nhóm03_RevisedReport.pdf#page=66) | Giữ chỗ trả đúng hai chỗ một lần, giữ nguyên đơn chờ đối soát. Chưa kiểm chứng dài hạn trên hosting. |
| FB-007.5 | Bảng 5.3 tr. 58; Bảng 5.5 tr. 62; Bảng 5.4 tr. 60 | [Bảng 5.7 tr. 67](../../Nhóm03_RevisedReport.pdf#page=67), [Bảng 5.9 tr. 70](../../Nhóm03_RevisedReport.pdf#page=70), [Bảng 5.8 tr. 69](../../Nhóm03_RevisedReport.pdf#page=69) | CAPA-04 đã đo độ phủ dòng trên RC-2, còn mở cho việc mở rộng kiểm thử và tích hợp CI. |

## Giới hạn xác minh ngày 17/12/2026

- **NC-01 và CAPA-05.** Phiếu ghi Lê Minh Anh duyệt CR2 ngày 13/11. Nhóm chuẩn hóa phiếu ngày 17/12 và xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. Hồ sơ ngày 14/11 vẫn ghi chờ duyệt. Chưa tìm thấy căn cứ lưu tại thời điểm duyệt để đối chiếu toàn bộ phần bổ sung. Giữ NC-01 mở, CAPA-05 ở mức đề xuất. Việc đối chiếu hồ sơ không yêu cầu PCG duyệt lại.
- **CAPA-03.** Máy 2 và Máy 3 có đủ bảng kết quả. Máy 1 còn thiếu B01–B19. Việc cập nhật chỉ mục minh chứng chưa chứng minh bản README trong mã nguồn tại các commit đã kiểm tra đã được sửa.
- **RCA-04 và CAPA-04.** Ngày 20/11, hồi quy tự động dừng ở UAT-57 do hết bộ nhớ. Nhóm kiểm tra thủ công UAT-57–64 ngày 21/11. Phiên chạy quá dài là giả thuyết. Kết quả PHP CLI và độ phủ 7,6% không xác minh được sự cố đã hết. Muốn xác nhận hiệu quả phòng ngừa cần chạy lại cùng kịch bản, lưu mức dùng bộ nhớ và kết quả đủ tám ca cuối. Giữ hành động ở trạng thái mở.
