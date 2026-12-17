# BÁO CÁO ĐÁNH GIÁ CHẤT LƯỢNG SẢN PHẨM (QUALITY EVALUATION REPORT)

| Thuộc tính | Giá trị |
| --- | --- |
| Sản phẩm | LocalTour, RC-2 ddfab9f đối chiếu RC-1 c54de06 |
| Ngày cập nhật | 17/12/2026 |
| Mô hình chất lượng | ISO/IEC 25010 (chỉ đánh giá các đặc tính có dữ liệu kiểm chứng; không chấm điểm tổng hợp tùy ý) |

## Đánh giá theo từng đặc tính chất lượng

| Đặc tính | Bằng chứng hiện có (cập nhật 17/12/2026) | Kết luận | Mức độ tin cậy | Giới hạn chính |
| --- | --- | --- | --- | --- |
| Chức năng | 36/36 FR, 10/10 NFR, 39/39 US có truy vết. 49/49 ca nền đạt tại 03/12. | QO-01 đạt về thiết kế. QO-02 chưa đạt. | Theo phạm vi đo | Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. |
| Bảo mật | Rà soát tĩnh ghi nhận 78/78 POST từ trình duyệt có CSRF, không phát hiện SQL trực tiếp hoặc bí mật hardcode trong phạm vi rà soát. Chưa có kiểm thử xâm nhập động toàn diện. | Đạt QO-03 trong phạm vi tĩnh. | Theo phạm vi đo | Chưa kết luận cho môi trường triển khai. |
| Độ tin cậy | Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai. | QO-05 đạt trong phạm vi thử. | Theo phạm vi đo | Chưa kiểm tra mọi tình huống mất kết nối. |
| Hiệu năng | TC-42 đạt 20/20 mẫu hiển thị dưới 3.000 ms. JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting. | QO-04 đạt trong lượt đo. | Theo phạm vi đo | Phân biệt HTTP với hiển thị. |
| Cài đặt | Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03. | Đạt tiêu chí tối thiểu. | Theo phạm vi đo | CAPA-03 còn mở. |
| Bảo trì và kiểm thử | 182/182 tệp PHP đúng cú pháp, 19/19 phép thử viết lại đạt. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI. | QO-07 đạt trong phạm vi thử. | Theo phạm vi đo | Chưa xác minh tương đương bộ gốc. |

## Kết luận tổng thể
- **Nghiệm thu.** Chưa đủ điều kiện nghiệm thu hoặc phát hành. Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
- **Chi phí chất lượng.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.

## Phạm vi rà soát tĩnh ngày 02/12/2026

Theo hồ sơ rà soát mã và cơ sở dữ liệu, 152 tuyến gồm 73 GET và 79 POST. Trong 79 POST, 78 tuyến nhận yêu cầu từ trình duyệt được kiểm tra CSRF. Webhook còn lại dùng HMAC và nằm ngoài mẫu CSRF. Kết quả 78/78 chỉ áp dụng cho mẫu rà soát tĩnh này.
