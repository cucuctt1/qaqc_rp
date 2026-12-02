# Điều kiện hoàn thành QA/QC và nghiệm thu dự án LocalTour

Tài liệu dùng cho bài QA/QC với giả định LocalTour đã chạy và có nhiều lỗi cần xử lý. Nhóm áp dụng các tiêu chí dự án trong [Test Plan](../tests/test_plan.md), [Checklist UAT Sprint 6](sprint6/04-uat-checklist.md) và [Project Charter](docs/project_charter.md). Các ô dưới đây được đánh dấu theo bằng chứng thực tế của bản bàn giao.

## 1. Sau bao nhiêu vòng thì dừng?

Nhóm lập kế hoạch **3 vòng ban đầu**. Sau mỗi vòng, QA và Project Manager đối chiếu kết quả với tiêu chí kết thúc. Khi còn tiêu chí bắt buộc chưa đạt, tiếp tục sửa và kiểm thử trên bản mới. Nếu phải chốt do hết thời gian, xử lý theo mục 6.

| Vòng | Nội dung | Kết quả cần ghi |
| --- | --- | --- |
| 1. Kiểm thử ban đầu | Kiểm tra bản cài và môi trường. Rà soát yêu cầu, chạy System/Integration Testing theo rủi ro, ưu tiên luồng Must. | Bản chạy, kết quả từng ca, lỗi và mức độ, các ca bị chặn. |
| 2. Kiểm thử sau sửa lỗi | Kiểm thử xác nhận từng bản sửa và chạy hồi quy theo phạm vi ảnh hưởng. Lặp lại khi ca lỗi vẫn thất bại hoặc bản sửa phát sinh lỗi mới. | Kết quả retest, bộ ca hồi quy đã chạy và lỗi còn mở. |
| 3. Kiểm tra bản bàn giao | Chạy smoke test và bộ hồi quy bắt buộc trên bản dự kiến bàn giao. PCG thực hiện UAT chính thức theo checklist. | Kết quả bản bàn giao, biên bản UAT, đánh giá tiêu chí và đề xuất nghiệm thu. |
| 4 trở đi, nếu cần | Sửa lỗi còn chặn, xử lý môi trường hoặc dữ liệu, rồi chạy lại ca liên quan trên bản sửa. | Kết quả mới, liên kết đến kết quả cũ và quyết định chốt hoặc tiếp tục. |

Trước mỗi vòng, xác nhận phiên bản/commit, môi trường, dữ liệu mẫu, tài khoản theo vai trò, cấu hình tích hợp cần thiết và điều kiện bắt đầu tương ứng trong Test Plan hoặc checklist UAT. Nếu bản chạy thay đổi sau UAT, ghi rõ thay đổi và chạy lại các ca chịu ảnh hưởng trước khi chốt bản bàn giao.

## 2. Checklist kết thúc kiểm thử nội bộ

- [ ] **Phạm vi đã chốt.** Dùng SRS v1.2, Product Backlog và CR1/CR2 theo Test Plan. Ghi rõ hạng mục hoãn, ngoài phạm vi và thay đổi đã duyệt. Giao dịch tiền thật, hoàn tiền/chuyển khoản tự động và ứng dụng di động riêng nằm ngoài phạm vi hiện hành.
- [ ] **Có truy vết yêu cầu và rủi ro.** Thống kê bao phủ 39 User Story, FR-01–FR-36 và NFR-01–NFR-10. Liên kết yêu cầu với test case, kết quả, bằng chứng và lỗi nếu có. Ghi rõ các phần chưa bao phủ hoặc hoãn theo phạm vi đã duyệt.
- [ ] **Có trạng thái cho từng ca.** Mỗi ca có trạng thái cuối `Pass`, `Fail`, `Blocked` hoặc `Not Run`. Ghi lý do các ca `Blocked`/`Not Run`, bước xử lý và ảnh hưởng đến nghiệm thu. Mỗi ca bắt buộc phải có kết quả Pass để đề xuất nghiệm thu theo quy trình thông thường.
- [ ] **Các luồng Must được kiểm tra đầu-cuối.** Bao gồm tìm/lọc/so sánh tour, đăng nhập và phân quyền, đặt tour và giữ chỗ, tính giá và sức chứa, thanh toán VNPay sandbox và đối chiếu VietQR, quản trị và nghiệp vụ đơn vị tổ chức theo baseline. Kiểm tra cả trường hợp thành công, dữ liệu không hợp lệ, giá trị biên và các chuyển trạng thái quan trọng.
- [ ] **Các yêu cầu phi chức năng bắt buộc có kết quả.** Đối chiếu tiêu chí trong SRS/Test Plan về phân quyền, bảo vệ dữ liệu, tính toàn vẹn, nhật ký và truy vết, bảo trì/phục hồi, khả dụng, tương thích trình duyệt/thiết bị và hiệu năng theo phạm vi dự án. Lưu kết quả đo hoặc bằng chứng đối chiếu với ngưỡng đã duyệt.
- [ ] **Mọi lỗi phát hiện đã được ghi nhận và phân loại.** Mỗi lỗi có mã thực tế, mức độ, phiên bản, môi trường, bước tái hiện, kết quả mong đợi/thực tế, ca liên quan, bằng chứng, người xử lý và trạng thái.
- [ ] **Lỗi chặn luồng Must đã được xử lý.** Lỗi Critical/High đã đóng sau khi kiểm thử xác nhận và hồi quy đạt. Nếu áp dụng ngoại lệ trong Test Plan nội bộ, lưu quyết định chấp nhận rủi ro bằng văn bản. Điều kiện UAT Sprint 6 vẫn áp dụng theo mục 3.
- [ ] **Các bản sửa đã được xác nhận.** Chạy lại ca từng lỗi trên bản chứa bản sửa, lưu kết quả và mở lại lỗi nếu ca vẫn thất bại.
- [ ] **Kiểm thử hồi quy đạt.** Chạy bộ ca bắt buộc và các ca thuộc vùng bị ảnh hưởng. Ghi nhận lỗi mới và xử lý mọi lỗi chặn trước khi đề xuất nghiệm thu.
- [ ] **Lỗi Medium/Low còn mở đã có phương án.** Ghi tác động, cách xử lý tạm nếu có, người phụ trách, thời hạn hoặc sprint dự kiến và người phê duyệt nếu đề xuất chấp nhận.
- [ ] **Có thể đối chiếu kết quả với bản chạy.** Lưu kết quả System Testing, Integration Testing và UAT chính thức theo từng hoạt động, kèm bản chạy, môi trường và bằng chứng tương ứng.

Tính chỉ số trên tập ca đã chốt của **cùng một bản đánh giá**, dùng trạng thái cuối của từng ca và ghi số liệu riêng cho kiểm thử nội bộ và UAT:

- **Tổng ca trong phạm vi** = Pass + Fail + Blocked + Not Run.
- **Tỷ lệ thực thi có kết quả** = (Pass + Fail) / tổng ca trong phạm vi × 100%.
- **Tỷ lệ Pass toàn phạm vi** = Pass / tổng ca trong phạm vi × 100%.
- **Tỷ lệ Pass của ca Must** = số ca Must Pass / tổng số ca Must × 100%.
- **Độ bao phủ yêu cầu** = số yêu cầu có ca kiểm thử liên kết / tổng yêu cầu của nhóm tương ứng × 100%. Báo cáo riêng kết quả đạt của các yêu cầu bắt buộc.

Ngưỡng chung như 95% chỉ áp dụng khi dự án đã thống nhất trong Test Plan. LocalTour dùng điều kiện riêng của checklist UAT ở mục 3. [ISTQB CTFL v4.0.1, mục 5.1.3 và 5.3.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=49)

## 3. Checklist nghiệm thu UAT Sprint 6

- [ ] PCG thực hiện UAT chính thức trên trang demo và có thông tin nhận diện bản bàn giao.
- [ ] Đối chiếu đủ **64 ca UAT (UAT-01–UAT-64)**. Mục tiêu là chạy hết 64 ca. Ca chưa chạy được ghi rõ lý do, ảnh hưởng và kế hoạch chạy lại trong phần ghi chú.
- [ ] **61/61 ca Must đạt** theo tiêu chí ra của checklist. Nếu ca Must còn Fail, Blocked hoặc Not Run thì tiêu chí này chưa đạt.
- [ ] **0 lỗi Critical hoặc High đang mở**. Ca không đạt hoặc chưa chạy do môi trường được xử lý và chạy lại theo kế hoạch trong checklist.
- [ ] Lỗi Medium/Low còn mở có người phụ trách và hướng xử lý, gồm chuyển sprint hoặc chấp nhận có ghi nhận.
- [ ] **Biên bản ở mục 8 và bảng tổng hợp ở mục 9** của checklist đã điền theo kết quả thực tế. Ghi phiên bản/commit, số User Story đạt, lỗi còn mở, điểm còn thiếu và nội dung chuyển sprint.
- [ ] PCG xác nhận kết quả UAT. Người có thẩm quyền ghi quyết định nghiệm thu bản demo.

Dùng kết quả chạy thử nội bộ để chuẩn bị và sửa lỗi trước UAT. Trạng thái UAT chính thức được xác định từ kết quả và biên bản của PCG. [Checklist UAT Sprint 6, mục 4, 8 và 9](sprint6/04-uat-checklist.md)

## 4. Checklist nghiệm thu và đóng dự án

- [ ] **Sản phẩm đáp ứng tiêu chí của Project Charter.** Hoàn thành MVP trong thời gian đã giao, các chức năng chính hoạt động đúng và qua kiểm thử. Người dùng tìm, lọc, so sánh tour theo thông tin trình bày thống nhất và hoàn thành quy trình đặt tour cơ bản.
- [ ] **Có phản hồi người dùng mục tiêu.** Lưu kết quả thử nghiệm sản phẩm, các vấn đề được phản ánh và hướng xử lý.
- [ ] **Bản bàn giao cài được và chạy được.** Có mã phiên bản/commit, cấu hình, hướng dẫn cài đặt, dữ liệu mẫu và kết quả thử cài đặt. Tài liệu sử dụng phù hợp với bản demo.
- [ ] **Đủ sản phẩm bàn giao.** Gồm website MVP, thiết kế giao diện/prototype, thiết kế hệ thống và cơ sở dữ liệu, báo cáo kiểm thử và đánh giá người dùng, tài liệu và báo cáo dự án.
- [ ] **Hồ sơ chất lượng đã bàn giao.** Lưu Test Plan, test case, ma trận truy vết, kết quả, bằng chứng, danh sách lỗi, biên bản UAT và báo cáo hoàn thành. Bàn giao các mục còn mở cùng người phụ trách và thời hạn.
- [ ] **Quyết định nghiệm thu đã được ghi nhận.** Giảng viên hoặc người nghiệm thu xác nhận sản phẩm và tài liệu dự án. Biên bản ghi phiên bản, ngày, người phê duyệt, kết luận và điều kiện kèm theo nếu có.

Nếu phạm vi còn bao gồm **triển khai lên môi trường vận hành**, kiểm tra thêm các điều kiện triển khai đã duyệt cho bản đó, gồm cấu hình môi trường, sao lưu/khôi phục, phương án quay lui, kiểm tra nhanh sau triển khai, giám sát và người phụ trách vận hành. Với phạm vi bàn giao demo, ghi rõ môi trường được nghiệm thu.

## 5. Checklist hoàn thành báo cáo QA/QC

- [ ] **Thông tin nhận diện.** Có tên sản phẩm, phiên bản/commit, kỳ kiểm thử, nhóm thực hiện, người lập và người rà soát.
- [ ] **Mục tiêu và phạm vi.** Ghi baseline, tài liệu tham chiếu, môi trường, dữ liệu, các hoạt động đã thực hiện và phần ngoài phạm vi.
- [ ] **Kết quả và số liệu.** Có tổng hợp từng vòng và kết quả cuối của bản đề nghị bàn giao. Số liệu Pass/Fail/Blocked/Not Run, kết quả Must, độ bao phủ, lỗi theo mức độ, retest, hồi quy và UAT có thể đối chiếu với hồ sơ gốc.
- [ ] **Bảng đối chiếu tiêu chí.** Mỗi tiêu chí ghi ngưỡng hoặc điều kiện, kết quả thực tế, trạng thái `Đạt`/`Chưa đạt`/`Không áp dụng` và liên kết bằng chứng. Mục `Không áp dụng` có lý do theo phạm vi đã chốt.
- [ ] **Sai lệch và hạn chế.** Ghi các nội dung chưa kiểm thử, nguyên nhân, cản trở, cách xử lý tạm, sai lệch so với Test Plan và ảnh hưởng đến độ tin cậy của kết quả.
- [ ] **Lỗi và rủi ro còn lại.** Ghi tác động, người chịu trách nhiệm, hạn xử lý, kế hoạch kiểm thử lại và quyết định chấp nhận nếu có.
- [ ] **Kết luận và hành động tiếp theo.** Ghi đề xuất nghiệm thu của QA, quyết định của người có thẩm quyền nếu đã có, điều kiện kèm theo và bài học cho đợt sau.
- [ ] **Rà soát và lưu hồ sơ.** Đối chiếu số liệu với kết quả thực tế, kiểm tra liên kết bằng chứng, lưu trong [thư mục kết quả](../tests/results/README.md) và gửi cho người cần xem xét theo quy trình của nhóm.

Báo cáo có thể hoàn thành với kết luận **Chưa đủ điều kiện nghiệm thu** nếu đã ghi đầy đủ kết quả, tiêu chí chưa đạt, lý do dừng và việc còn phải làm. [ISTQB CTFL v4.0.1, mục 5.3.2](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=55)

## 6. Quyết định khi chốt

| Kết luận | Điều kiện |
| --- | --- |
| **Đạt** | Các tiêu chí bắt buộc đạt, bằng chứng đầy đủ và người có thẩm quyền phê duyệt. |
| **Đạt có điều kiện** | Các tiêu chí bắt buộc của quy trình nghiệm thu đạt. Lỗi Medium/Low hoặc hạng mục được phép hoãn có đánh giá tác động, phương án xử lý, thời hạn và phê duyệt. |
| **Chưa đủ điều kiện nghiệm thu** | Còn lỗi chặn, ca Must chưa đạt, bằng chứng chưa đủ hoặc UAT chưa được xác nhận. Ghi việc cần hoàn thành trước khi đánh giá lại. |

Nếu hết thời gian, QA chốt số liệu và ghi **dừng kiểm thử khi còn tiêu chí chưa đạt**. Nếu có đề nghị nghiệm thu ngoại lệ, người có thẩm quyền xem xét và ghi bằng văn bản tiêu chí chưa đạt, tác động, biện pháp giảm rủi ro, người chịu trách nhiệm và quyết định. Giữ nguyên kết quả thực tế của từng tiêu chí, bao gồm kết quả Must và lỗi Critical/High trong UAT. [ISTQB CTFL v4.0.1, mục 5.1.3](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=49)

**Ví dụ giả định.** Sau 3 vòng, còn một lỗi High khiến khách hàng không thể đặt tour. QA chốt báo cáo với kết luận *Chưa đủ điều kiện nghiệm thu*, ghi lỗi và bằng chứng, sau đó xác định ca đặt tour cần chạy lại và các ca hồi quy liên quan đến giữ chỗ, sức chứa và thanh toán.

## Tài liệu tham chiếu

- [ISO/IEC/IEEE 29119-2:2021 về quy trình kiểm thử](https://www.iso.org/standard/79428.html)
- [ISO/IEC/IEEE 29119-3:2021 về tài liệu kiểm thử](https://www.iso.org/standard/79429.html)
- [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)
- [Test Plan LocalTour](../tests/test_plan.md)
- [Checklist UAT Sprint 6](sprint6/04-uat-checklist.md)
- [Biên bản thử cài đặt Sprint 6](sprint6/05-bien-ban-thu-cai-dat.md)
- [Project Charter LocalTour](docs/project_charter.md)

