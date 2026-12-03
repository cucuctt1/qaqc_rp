# Báo cáo QA/QC LocalTour — Bản nháp Chương 1–2

## Chương 1 — TỔNG QUAN VỀ HỆ THỐNG VÀ CHẤT LƯỢNG PHẦN MỀM

### 1.1. Hệ thống LocalTour

LocalTour là ứng dụng web hỗ trợ tìm kiếm, so sánh và đặt tour. Khách có thể xem lịch khởi hành, kiểm tra thông tin giá và chính sách, đặt chỗ và theo dõi đơn. Đơn vị tổ chức quản lý nội dung tour thuộc phạm vi của mình và theo dõi đơn liên quan. Quản trị viên điều hành vòng duyệt tour, thông số vận hành, trạng thái đơn và đối chiếu thanh toán. Nội dung công khai, giao dịch và quyền truy cập theo vai trò tạo thành ba nhóm cần kiểm chứng trong các luồng chính. [SRS v1.2](<../../LocalTour_Project/docs/docs/SRS v1.2>)

Ứng dụng tổ chức mã PHP theo mô hình MVC. Controller tiếp nhận yêu cầu và điều phối nghiệp vụ. Model và lớp truy cập dữ liệu kết nối với MySQL/MariaDB qua stored procedure. View và JavaScript trình bày dữ liệu cho người dùng. Một kết quả kiểm thử đặt tour vì vậy có thể cần đối chiếu đồng thời giá hiển thị, kết quả phản hồi và bản ghi giữ chỗ. [Rà soát kiến trúc và dữ liệu](../02_Requirements_and_Design_Quality/Architecture_and_Data_Consistency_Audit.md)

### 1.2. Vấn đề chất lượng

Giá hiển thị và số chỗ phải nhất quán trong suốt quá trình đặt. Một sai lệch khi tính phụ thu theo số khách làm thay đổi tổng tiền, còn điều kiện biên sai tại mức sức chứa có thể từ chối một nhóm khách hợp lệ. Các kiểm tra thanh toán và chuyển trạng thái phải giữ đúng quan hệ giữa đơn, khoản thanh toán và lịch sử xử lý. Tài khoản của đơn vị tổ chức chỉ được truy cập dữ liệu thuộc phạm vi được giao. [Test Case Catalog](../03_QC_Test_Management/Test_Case_Catalog.xlsx) · [Đối soát theo ca](Evidence_Reconciliation_2026-12-03.md#trạng-thái-theo-ca-baseline)

### 1.3. Đảm bảo và kiểm soát chất lượng

QA tập trung vào cách nhóm lập và rà soát tiêu chí, kiểm soát phiên bản, truy vết yêu cầu và lưu kết quả. Chẳng hạn, dùng cùng mã SRS trong RTM và catalog giúp người kiểm tra nhận ra yêu cầu chưa có bước xác minh phù hợp. QC tập trung phát hiện và xác nhận vấn đề trên sản phẩm bằng kiểm thử, phân tích tĩnh và đối chiếu dữ liệu. Khi bản sửa được bàn giao, QA đặt điều kiện cho lượt chạy lại, còn kết quả kiểm thử xác nhận hành vi và phạm vi hồi quy đã quan sát. [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Bài giảng tổng quan SQA/QC](<../../1.2. Tongquan-SQA_QC (1).pdf>)

Ví dụ huấn luyện về sức chứa cho thấy ba khái niệm khác nhau. Sai sót khi chọn điều kiện biên dẫn đến khiếm khuyết trong phép so sánh, làm loại trường hợp bằng sức chứa. Biểu hiện quan sát được là hệ thống từ chối trường hợp đặt vừa đúng số chỗ. Bằng chứng sau sửa bao gồm trường hợp đúng giới hạn, vượt giới hạn và hai yêu cầu tranh chỗ cuối. [Hồ sơ TRN-DEF-002](../07_Training_Repair_Cycle/FINAL_VERIFICATION/QA_Feedback/BUG_REPORTS/TRN-DEF-002.md)

### 1.4. Mô hình và phạm vi đánh giá

Báo cáo sử dụng các đặc tính chất lượng sản phẩm theo cách vận dụng ISO/IEC 25010 đã nêu trong SQA Plan, tập trung vào tính phù hợp chức năng, hiệu năng, độ tin cậy, bảo mật, tương thích và khả năng bảo trì. Tiêu chí đánh giá cụ thể lấy từ SRS v1.2. Các mô hình McCall và ISO 9126 trong bài giảng cung cấp bối cảnh về cách phân rã chất lượng thành thuộc tính có thể đánh giá. [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Báo cáo đánh giá chất lượng](../04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md)

Hồ sơ dự án gồm phát triển và UAT lịch sử, kiểm chứng bổ sung trên ứng dụng tham chiếu và chu kỳ huấn luyện trên bản có lỗi rồi đến bản đã sửa. Kết quả gắn với bản chạy, môi trường và phạm vi quan sát trong phụ lục đối soát. Quyết định nghiệm thu còn phụ thuộc xác nhận của PCG và bằng chứng cài đặt theo tiêu chí bàn giao. [Phạm vi và nhận diện bản chạy](Evidence_Reconciliation_2026-12-03.md#phạm-vi-và-nhận-diện-bản-chạy)

## Chương 2 — YÊU CẦU CHẤT LƯỢNG VÀ KẾ HOẠCH QA/QC

### 2.1. Baseline và tính khả thi của phạm vi

Baseline đánh giá bao gồm SRS v1.2, Product Backlog, CR1/CR2 và danh mục ca baseline TC-01–TC-49. RTM ghi nhận liên kết thiết kế cho 36 FR và 10 NFR. Hồ sơ phê duyệt CR2 còn thiếu chữ ký, vì vậy những thay đổi theo CR2 cần được ghi rõ khi diễn giải phạm vi và quyết định nghiệm thu. Giao dịch tiền thật, hoàn tiền tự động và ứng dụng di động riêng nằm ngoài phạm vi được đánh giá. Các bước xác minh nhà cung cấp ngoài phụ thuộc cấu hình thử và tài khoản phù hợp. [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Điều kiện hoàn thành](../../qa-qc-test-completion.md) · [Đối soát coverage](Evidence_Reconciliation_2026-12-03.md#sáu-mục-đối-soát-ưu-tiên)

### 2.2. Mục tiêu và tiêu chí đo

| Rủi ro | Điều kiện đánh giá | Phương pháp và nguồn |
| --- | --- | --- |
| Sai sức chứa hoặc giữ chỗ trùng | Chấp nhận đặt đúng sức chứa, từ chối vượt chỗ và giữ đúng lượng chỗ đối với các yêu cầu cạnh tranh | Kiểm thử HTTP/DB TC-08 và đối chiếu số đơn, số chỗ giữ. |
| Sai giá và trạng thái thanh toán | Tổng giá theo cấu hình thử, chỉ ghi nhận chuyển trạng thái theo điều kiện thanh toán hợp lệ | TC-05, TC-09–TC-12. Dữ liệu nội bộ và tích hợp ngoài có điều kiện chạy riêng. |
| Truy cập sai phạm vi | Tài khoản đơn vị chỉ thấy đơn của tour thuộc quyền quản lý | Kiểm thử TC-27 với cặp đơn vị và đơn mẫu độc lập. |
| Chậm hiển thị nội dung | Đối chiếu mốc hiển thị nội dung chính với ngưỡng 3 giây theo NFR-03 | Đo trình duyệt TC-42. JMeter bổ sung phép đo độ trễ API GET. |
| Nội dung khó cập nhật, thiếu lịch sử | Có thể sửa thông tin tour qua quản trị/dữ liệu và lưu lịch sử đối với thao tác quan trọng | TC-47 cho NFR-08 và TC-48 cho NFR-09. Mức kết luận phụ thuộc các bước có bằng chứng. |

Nguồn tiêu chí và phương pháp. [SRS v1.2](<../../LocalTour_Project/docs/docs/SRS v1.2>) · [Master Test Plan](../03_QC_Test_Management/Master_Test_Plan.md) · [Bảng kết quả theo ca](Evidence_Reconciliation_2026-12-03.md#trạng-thái-theo-ca-baseline)

### 2.3. Trách nhiệm, trình tự và công cụ

Lịch sử dự án ghi nhận kiểm thử nội bộ qua các sprint, chạy thử trước UAT ngày 13–15/11, PCG thực hiện UAT ngày 19/11 và nhóm thực hiện kiểm tra sau sửa ngày 20–21/11. Các lượt kiểm chứng ngày 02–03/12 bổ sung bằng chứng cục bộ. Kế hoạch cho đợt tiếp theo phân công QA rà yêu cầu, chuẩn bị ca và xác nhận bản sửa, developer xử lý lỗi và cung cấp phiên bản cùng nhật ký thay đổi, nhóm dự án theo dõi rủi ro và điều kiện ra, PCG xác nhận UAT và quyết định nghiệm thu theo thẩm quyền. [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Kiểm toán tài liệu](Final_Documentation_Audit.md)

Các luồng giá, sức chứa, trạng thái đơn và quyền theo vai trò được ưu tiên vì ảnh hưởng trực tiếp đến tính đúng đắn của giao dịch. Kiểm thử PHP kiểm tra quy tắc ở phạm vi đơn vị. HTTP/DB và Postman kiểm tra phản hồi và dữ liệu theo kịch bản. Selenium kiểm tra hành vi nhìn thấy trên trình duyệt. JMeter đo tải theo workload xác định. SonarQube bổ sung phát hiện tĩnh và cần đọc cùng cấu hình gate và danh sách finding. [Hướng dẫn chạy công cụ](../03_QC_Test_Management/Tools/README_Tool_Execution.md) · [Đối soát bằng chứng](Evidence_Reconciliation_2026-12-03.md)

### 2.4. Điều kiện chạy và kiểm soát cấu hình

Trước lượt chạy, xác nhận commit, schema/seed, môi trường, tài khoản theo vai trò, dữ liệu đầu vào và kết quả mong đợi. Khi môi trường hoặc fixture làm mất khả năng kiểm tra một ca, ghi ảnh hưởng, lưu kết quả gốc và ghi nhận riêng lượt xác minh sau khi khôi phục điều kiện. Khi kết thúc, đối chiếu kết quả từng ca Must, lỗi chặn, quyết định xử lý rủi ro và bằng chứng hồi quy. UAT dùng hồ sơ kết quả và xác nhận theo checklist Sprint 6. [Master Test Plan](../03_QC_Test_Management/Master_Test_Plan.md) · [Điều kiện hoàn thành](../../qa-qc-test-completion.md)

Hạng mục cấu hình cần quản lý gồm SRS, catalog, mã nguồn, schema/seed, bộ test và bằng chứng thô. Mỗi thay đổi nên gắn với mã yêu cầu hoặc lỗi, commit và lượt xác minh. Nhóm lưu các bản baseline và bản bổ sung theo mốc, ghi quyết định phạm vi trong hồ sơ thay đổi và lưu hash của bằng chứng có chỉ mục. Trước khi bàn giao, người phụ trách hồ sơ cần kiểm tra khả năng đọc lại bản lưu và tính truy vết từ kết luận đến kết quả gốc. [SQA Plan](../01_SQA_Planning/SQA_Plan.md) · [Hồ sơ đối soát](Evidence_Reconciliation_2026-12-03.md)
