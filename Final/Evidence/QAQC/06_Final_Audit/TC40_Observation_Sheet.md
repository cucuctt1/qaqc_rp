# TC-40 · Đối chiếu bằng chứng về khả năng sử dụng

> Bộ hồ sơ dùng đường dẫn tương đối cho tệp trong gói. Các liên kết GitHub dẫn tới tài liệu lịch sử và cần kết nối mạng.

TC-40 đánh giá khả năng tìm thông tin và bắt đầu đặt tour theo NFR-01. Nhóm đối chiếu ba tác vụ với báo cáo của PCG. Tiêu chí là người dùng tự hoàn thành tác vụ mà không cần hướng dẫn miệng.

**Lượt ghi nhận: phiên UAT độc lập của nhóm PCG ngày 19/11/2026.** Ngày 03/12/2026, nhóm dùng ghi chép của phiên này để đánh giá TC-40 (cập nhật của Khôi, [Handoff v1.9](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/handoff/HANDOFF_LocalTour_SQA_QC_v1.9.md)). Dữ liệu dưới đây lấy từ báo cáo UAT do PCG viết (gửi ngày 20/11) và [đối soát UAT](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx).

| Trường | Giá trị ghi tại lượt kiểm thử |
| --- | --- |
| Build / commit | Bản trên trang demo `https://localtour.alwaysdata.net` ngày 19/11/2026, trước các bản sửa ngày 20–21/11. Kiểm tra lại sau sửa trên bản `7f68906` ngày 21/11 |
| Ngày và môi trường chạy | 19/11/2026, trang demo công khai, trình duyệt của người thử PCG |
| Mã người tham gia | Nhóm PCG: người thử ngoài nhóm phát triển, tự chạy theo Hướng dẫn sử dụng và checklist UAT |
| Thiết bị, trình duyệt, kích thước | Báo cáo PCG không ghi |
| Tour, lịch và tài khoản mẫu | Dữ liệu mẫu trên trang demo. Vai trò: khách vãng lai, hai khách hàng, quản trị viên, hai đơn vị tổ chức (tài khoản thử do nhóm cấp) |
| Người quan sát | Không có người quan sát của nhóm phát triển trong phiên; kết quả lấy từ báo cáo viết của PCG |

Cột “Đề bài” mô tả yêu cầu của TC-40. Báo cáo PCG chỉ ghi một phần các thao tác cần đối chiếu.

| Tác vụ | Đề bài | Kỳ vọng để chấm | Bằng chứng và giới hạn |
| --- | --- | --- | --- |
| Xem tour | Tìm một tour tại điểm đến cho trước và cho biết lịch trình, giá và dịch vụ gồm trong giá. | Tìm đúng tour và đọc được các mục chính theo tiêu đề trên trang. | **Có bằng chứng xem và tìm tour.** UAT-01 (danh sách), UAT-03 (tìm và lọc), UAT-04 (sắp xếp giá), UAT-05 (so sánh), UAT-06 (đánh giá): Đạt. UAT-02 (chi tiết tour) được đánh giá một phần. PCG chưa ghi rõ bước còn thiếu. PCG nhận xét: “Luồng bảng tin → lọc hoặc so sánh → chi tiết → chọn lịch, gói và số khách hợp lý. Thông tin lịch, giá và đánh giá hỗ trợ ra quyết định.” |
| Tìm chính sách | Tìm điều kiện đổi hoặc hủy và nói lại thời hạn hoặc mức phí hiển thị. | Xác định được chính sách của đúng tour và phân biệt với điều khoản chung. | **Chưa đủ bằng chứng.** UAT-27, UAT-28 và UAT-29 đều đạt một phần. PCG đã thử luồng đổi, hủy và xử lý yêu cầu. Báo cáo không ghi người thử đã tìm đúng chính sách và đọc lại thời hạn hoặc mức phí. Muốn xác nhận tác vụ này cần ghi nhận trực tiếp hai bước đó. |
| Bắt đầu đặt | Chọn ngày khởi hành phù hợp và bắt đầu đặt bằng tài khoản thử. | Tìm được bước tiếp theo. Nếu dữ liệu chưa hợp lệ, thông báo giúp người dùng sửa đúng trường. | **Có bằng chứng bắt đầu đặt tour.** UAT-07 (đăng ký), UAT-10 (đặt tour, giữ chỗ ngay): Đạt. UAT-08 (đăng nhập, quay lại tour), UAT-11 (đặt tour có gói): Một phần. PCG nhận xét: “Bước xem lại có ích, nhất là khi có nhiều loại vé và phụ thu.” |

**Điểm vướng PCG ghi và xử lý.** Ba điểm liên quan khả dụng đã được sửa và kiểm tra lại ngày 21/11 trên trang demo:

- Phản hồi nút “Tôi đã chuyển khoản” chưa rõ: DEF-17.
- Ô địa chỉ nhận quá 255 ký tự khi dán: DEF-18.
- Menu không đóng khi bấm ra ngoài: DEF-19.

PCG cũng góp ý đặt ngày giờ, điểm hẹn, chỗ còn và tổng tạm tính gần nút đặt. Đây là đề xuất cải thiện, không phải lỗi.

## Kết luận

Sổ thực thi ghi **Pass ngày 03/12/2026** cho TC-40 dựa trên phiên PCG ngày 19/11. Khi đối chiếu từng tác vụ, nhóm **chỉ xác minh được một phần**. Chưa đủ căn cứ kết luận người thử tự hoàn thành cả ba tác vụ hoặc NFR-01 đã đạt đầy đủ.

- PCG ghi UAT-02, UAT-08, UAT-09 và UAT-11 đạt một phần. Ghi chép chưa cho biết chính xác bước nào còn thiếu ở từng ca.
- Nhóm không trực tiếp quan sát phiên thử. Không có số đo thời gian, mức hỗ trợ hoặc tỷ lệ hoàn thành của từng người.
- Kết quả đối chiếu giữ nguyên trạng thái PCG ngày 19/11 và số liệu lịch sử trong sổ ngày 03/12. Không phát sinh phiên UAT hoặc quan sát mới.
