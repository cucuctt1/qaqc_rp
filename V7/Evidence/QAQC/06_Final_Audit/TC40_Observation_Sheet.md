# Phiếu quan sát kiểm thử khả dụng TC-40

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**TC-40 • NFR-01.** Nguồn quan sát là phiên UAT 19/11. Việc dùng lại ghi chép ngày 03/12 không tạo thêm người tham gia hay một phiên thử mới. Không suy ra kết quả khả dụng từ các bước Selenium.  
Nguồn trong gói LocalTour V7, TC40_Observation_Sheet.md và Phụ lục B.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

---


Ca đánh giá NFR-01 của LocalTour. Người dùng mục tiêu thực hiện các tác vụ trên bản chạy do QA chuẩn bị. Dùng tài khoản và dữ liệu tổng hợp. Ghi nhận nơi người dùng tìm thấy thông tin, điểm vướng và mức hỗ trợ cần thiết.

**Lượt ghi nhận: phiên UAT độc lập của nhóm PCG ngày 19/11/2026.** Từ ngày 03/12/2026, phiên này được dùng làm lượt quan sát người dùng mục tiêu cho TC-40, thay cho một phiên quan sát riêng (cập nhật của Khôi, [Handoff v1.9](../../HANDOFF_LocalTour_SQA_QC_v1.9.md)). Dữ liệu dưới đây lấy từ báo cáo UAT do PCG viết (gửi ngày 20/11) và [đối soát UAT](../03_QC_Test_Management/UAT_Reconciliation.xlsx).

| Trường | Giá trị ghi tại lượt kiểm thử |
| --- | --- |
| Build / commit | Bản trên trang demo `https://localtour.alwaysdata.net` ngày 19/11/2026, trước các bản sửa ngày 20–21/11. Kiểm tra lại sau sửa trên bản `7f68906` ngày 21/11 |
| Ngày và môi trường chạy | 19/11/2026, trang demo công khai, trình duyệt của người thử PCG |
| Mã người tham gia | Nhóm PCG: người thử ngoài nhóm phát triển, tự chạy theo Hướng dẫn sử dụng và checklist UAT |
| Thiết bị, trình duyệt, kích thước | Báo cáo PCG không ghi |
| Tour, lịch và tài khoản mẫu | Dữ liệu mẫu trên trang demo. Vai trò: khách vãng lai, hai khách hàng, quản trị viên, hai đơn vị tổ chức (tài khoản thử do nhóm cấp) |
| Người quan sát | Không có người quan sát của nhóm phát triển trong phiên; kết quả lấy từ báo cáo viết của PCG |

Chỉ đọc cột “Đề bài” cho người tham gia. Quan sát thao tác và ghi lại hỗ trợ đã cung cấp nếu họ không thể tiếp tục.

| Tác vụ | Đề bài | Kỳ vọng để chấm | Quan sát và kết quả |
| --- | --- | --- | --- |
| Xem tour | Tìm một tour tại điểm đến cho trước và cho biết lịch trình, giá và dịch vụ gồm trong giá. | Tìm đúng tour và đọc được các mục chính theo tiêu đề trên trang. | **Hoàn thành.** UAT-01 (danh sách), UAT-03 (tìm và lọc), UAT-04 (sắp xếp giá), UAT-05 (so sánh), UAT-06 (đánh giá): Đạt. UAT-02 (chi tiết tour): Một phần, vì thiếu bằng chứng theo checklist. PCG nhận xét: “Luồng bảng tin → lọc hoặc so sánh → chi tiết → chọn lịch, gói và số khách hợp lý. Thông tin lịch, giá và đánh giá hỗ trợ ra quyết định.” |
| Tìm chính sách | Tìm điều kiện đổi/hủy và nói lại thời hạn hoặc mức phí được hiển thị. | Xác định được chính sách của đúng tour, dễ phân biệt với điều khoản chung. | **Hoàn thành.** PCG gửi yêu cầu đổi lịch và hủy theo chính sách của đơn (UAT-27 đổi ngày, UAT-28 hủy tour, UAT-29 từ chối yêu cầu: Một phần vì thiếu nhánh hoặc bằng chứng) và nhận xét: “Việc tách gửi yêu cầu khỏi quyết định của LocalTour hợp lý.” UAT-09 (giá minh bạch, tách phụ thu): Một phần. Báo cáo không ghi riêng thao tác đọc thời hạn hủy. |
| Bắt đầu đặt | Chọn ngày khởi hành phù hợp và bắt đầu đặt bằng tài khoản thử. | Tìm được bước tiếp theo. Nếu dữ liệu chưa hợp lệ, thông báo giúp người dùng sửa đúng trường. | **Hoàn thành.** UAT-07 (đăng ký), UAT-10 (đặt tour, giữ chỗ ngay): Đạt. UAT-08 (đăng nhập, quay lại tour), UAT-11 (đặt tour có gói): Một phần. PCG nhận xét: “Bước xem lại có ích, nhất là khi có nhiều loại vé và phụ thu.” |

**Điểm vướng PCG ghi và xử lý.** Ba điểm liên quan khả dụng đã được sửa và kiểm tra lại ngày 21/11 trên trang demo:

- Phản hồi nút “Tôi đã chuyển khoản” chưa rõ: DEF-17.
- Ô địa chỉ nhận quá 255 ký tự khi dán: DEF-18.
- Menu không đóng khi bấm ra ngoài: DEF-19.

PCG cũng góp ý đặt ngày giờ, điểm hẹn, chỗ còn và tổng tạm tính gần nút đặt. Đây là đề xuất cải thiện, không phải lỗi.

**Kết luận lượt chạy:** Pass (cập nhật ngày 03/12/2026).

**Giới hạn.** Đây không phải phiên quan sát có người điều phối, nên:

- Không có số liệu thời gian và tỷ lệ hoàn thành của từng người.
- Bốn ca liên quan PCG ghi Một phần (UAT-02, UAT-08, UAT-09, UAT-11) vì thiếu bằng chứng theo checklist, không phải vì người thử không hoàn thành tác vụ.

Phiên quan sát riêng theo mẫu này vẫn có thể bổ sung sau.

Đánh giá Pass khi người dùng mục tiêu hoàn thành các tác vụ theo kịch bản mà không cần hướng dẫn miệng, nội dung chính dễ tìm và lỗi có cách xử lý. Ghi riêng tác vụ chưa hoàn thành, hỗ trợ phải cung cấp, thiết bị và bước bị vướng. [Tiêu chí TC-40](../../LocalTour_Project/tests/test_cases.md) · [NFR-01](<../../LocalTour_Project/docs/docs/SRS v1.2>)
