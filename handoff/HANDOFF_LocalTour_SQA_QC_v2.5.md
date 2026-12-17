# Handoff 2.5 — Chỉnh slide thi cuối kỳ SQA/QC LocalTour

**Nhóm 03 · UEH · 17/12/2026 · Trạng thái: đã audit, chưa sửa Canva.**

## 1. Việc cần làm

Chỉnh cả nội dung trên màn hình và ghi chú người thuyết trình của [LocalTour • Báo cáo QA/QC | Nhóm 3](https://www.canva.com/d/aOV39W7jNa2B9BU) trên Canva, mã thiết kế `DAHdkyML4jc`. Mục tiêu là giúp nhóm giải thích đã dùng kiến thức môn học như thế nào để đi đến quyết định chất lượng.

**Câu hỏi xuyên suốt bài thi**

> Vì sao RC-2 đạt cả 9 điều kiện SonarQube trả về mà nhóm vẫn chưa đề nghị phát hành LocalTour?

Mở bài bằng hai kết quả có phạm vi khác nhau. SonarQube đánh giá mã nguồn RC-2 ngày 17/12. PCG xác nhận 28/61 ca Must trên bản demo ngày 19/11. Chưa có UAT độc lập mới cho RC-2. Cuối bài quay lại ngưỡng 61/61 Must, giải thích vì sao QO-02 chưa đạt và G5 còn mở.

**Phạm vi bàn giao.** Đã đọc nội dung, ảnh xem trước và ghi chú của 25/25 trang. Đề xuất giữ 25 trang chính và phong cách hiện tại. Giảng viên chưa quy định số trang hay thời lượng trong hướng dẫn đã gửi. Dùng “2.5” làm số hiệu tài liệu bàn giao nội bộ. Trên slide chỉ ghi tên đề tài, nhóm, ngày và mã bản phần mềm khi cần.

## 2. Nguồn đối chiếu

| Nguồn | Dùng để làm gì |
|---|---|
| [Audit Canva từng trang](../outputs/Audit-Canva-LocalTour.html) | Tệp cục bộ, có ảnh và lời khuyên cho từng trang **theo số cũ**. Có thể lọc theo Thay, Sửa, Giữ và Phụ lục. Nếu chỉ có bản Git, dùng bảng ở mục 4 dưới đây. |
| [Báo cáo Final](../Final/Report.pdf) và [Giải trình](../Final/Response_to_Reviewer.pdf) | 100 trang báo cáo và 11 trang giải trình. Các số trang trong handoff trỏ tới báo cáo. |
| [Sổ minh chứng](../Final/LocalTour-MinhChung.xlsx) và [hướng dẫn](../Final/Evidence/TraCuu/README.md) | Tra các sheet Yêu cầu, Thực thi, Hồi quy, Phiếu UAT, Lượt chạy và Giờ công. |
| [Bàn giao Final](HANDOFF_LocalTour_SQA_QC_Final.md) và [mốc Git đã kiểm tra](https://github.com/cucuctt1/qaqc_rp/tree/672d5926355cd29d8d21a54711ccf754a95f7c55/Final) | Bản chuẩn để sửa slide. `672d592` là commit hồ sơ. `ddfab9f` là commit sản phẩm RC-2. |

Lượt sửa này chỉ liên quan bài trình chiếu. Giữ nguyên bộ Final, ZIP, log kiểm thử, liên kết và quyền chia sẻ Drive. Không chạy thêm UAT hoặc ghi nhận kết quả mới từ việc biên tập slide.

## 3. Tám trọng tâm thầy yêu cầu

Các số dưới đây theo **thứ tự mới đề xuất**. Mỗi phần cần có một ví dụ LocalTour, kết quả đối chiếu và quyết định của nhóm.

| Trọng tâm | Trang mới | Điều người trình bày cần chứng minh |
|---|---|---|
| Software Quality Assurance | 05–07 | Ai rà soát, vào thời điểm nào, dựa trên tiêu chí gì và ai theo dõi NC. Phân biệt việc làm trong Sprint với đợt rà soát hồi tố. |
| Software Quality Control | 09–16 | Từ rủi ro sức chứa hoặc thanh toán, chọn kỹ thuật thiết kế ca, nêu kỳ vọng, kết quả và giới hạn. |
| Verification, Validation và Software Testing | 09, 11, 16–17, 21 | Theo một ca từ yêu cầu đến kiểm tra bản sửa, hồi quy và quyết định của PCG. |
| Software Configuration Management | 03, 08 | Nhận diện bản chạy, duyệt thay đổi, quản lý tài liệu, kiểm toán bằng chứng và điều kiện phát hành. |
| Software Quality Metrics | 06, 15, 18 | Dùng đúng tử số, mẫu số, nguồn, ngưỡng và phạm vi. Giải thích chỉ số dẫn đến hành động nào. |
| Cost of Quality | 19 | Phân loại giờ công theo bốn nhóm, giải thích giả định và chi phí phòng ngừa một lỗi cụ thể. |
| Software Quality Standards và Process Improvement | 20, 22–23 | Liên hệ thực hành CMMI và ISO với hồ sơ, khoảng trống, RCA, CAPA và cách xác minh hiệu quả. |
| Minh chứng thực hiện và chất lượng sản phẩm | 10–17, 22 | Chỉ được bản chạy, phép thử, dòng log và kết luận có thể rút ra. Chuẩn bị mở bằng chứng khi hỏi đáp. |

## 4. Kế hoạch sửa đủ 25 trang

**Cách dùng bảng.** Cột “Gốc” là số trên Canva tại lúc audit. Cột “Mới” là vị trí sau sắp xếp. Trước khi chuyển trang, lưu lại ảnh giao dịch trang 15 và ảnh diễn tập trang 18 để dùng khi hỏi đáp. Gộp phần giới thiệu sản phẩm của trang 4 vào trang 3. Tận dụng ba trang 4, 15, 18 cho SCM, CoQ và tiêu chuẩn. Cập nhật mục lục và số chân trang sau cùng.

| Mới | Gốc | Nội dung trên màn hình | Ghi chú người nói và trang đối chiếu |
|---|---|---|---|
| 01 | 01 | Giữ bìa LocalTour, Nhóm 03, giảng viên và thành viên. | Chào ngắn rồi chuyển ngay vào câu hỏi mở bài. Tr. 1. |
| 02 | 02 | **Đạt cổng kỹ thuật, vì sao chưa phát hành?** Đặt 9/9 điều kiện có dữ liệu cạnh 28/61 Must. | Hai phép đánh giá khác đối tượng và thời điểm. Không hứa tổ chức UAT lại trong đồ án. Tr. 37, 59, 63. |
| 03 | 03 | Một hình luồng tìm tour → đặt chỗ → thanh toán. Ghi 36 FR, 10 NFR, 39 user story. Dùng một ảnh nhỏ từ trang 04 cũ. | Nêu rủi ro giữ chỗ và thanh toán. Nếu giữ số 399 tệp, ghi rõ baseline `c3859d5`. Tr. 35–36. |
| 04 | 05 | Giữ 7 mục tiêu. Làm nổi QO-02 với 61/61 Must và 0 lỗi Critical/High mở. QO-03 giới hạn ở POST từ trình duyệt. | Phân biệt ngưỡng đã có trong tài liệu với ngưỡng đề xuất khi đánh giá. Tr. 18, 26–27, 62–63. |
| 05 | 06 | **Nhóm kiểm soát chất lượng ở từng Sprint ra sao?** Dùng trục Sprint 3, 6, 7 và đợt rà 02–03/12. | G3 có 43/43 ca M3. Trước UAT có 53 Đạt và 11 Đạt* dùng dữ liệu mô phỏng hoặc dời mốc. G5 còn mở. Kế hoạch SQA lập hồi tố. Tr. 21–24. |
| 06 | 07 | 7/10 mục phù hợp, 5/8 loại rà soát đủ phạm vi, 0/4 NC đóng. Ghi ai xử lý NC-01 và NC-03. | Có bằng chứng ở 8/8 loại không đồng nghĩa rà đủ cả 8. Máy 2 và 3 có hồ sơ, Máy 1 thiếu B01–B19. Tr. 26, 33, 37. |
| 07 | 08 | Giữ ma trận rủi ro. R-01 và R-05 cùng 9/9. R-05 là chưa đo tải trên hosting và chưa pentest động toàn diện. | Đã đo tải cục bộ. R-02 liên quan hồ sơ duyệt CR2. Nêu QA, Dev hay PCG phải làm gì tiếp theo. Tr. 24–25. |
| 08 | 04 | **SCM**. Dùng hai dòng thời gian riêng cho CR2 và RC-2. Thêm ngoại lệ mã băm và quyết định phát hành. | Dùng lời thoại A ở mục 5. Tr. 35–37, 85. |
| 09 | 09 | **Từ rủi ro đến ca kiểm thử.** TC-08 kiểm biên sức chứa, TC-13 kiểm chuyển trạng thái hết hạn. | Khi còn ba chỗ, phiên đầu giữ hai, phiên sau yêu cầu hai và nhận HTTP 409. Gửi nối tiếp, chưa thử đồng thời. Nếu giữ sáu nhóm hoạt động, ghi đó là cách tổ chức của dự án. Tr. 42–43, 60. |
| 10 | 10 | Bảng công cụ RC-2 ngày 17/12. Newman có 15 yêu cầu, 29 xác nhận. Selenium trên Edge 159 có 21 bước. JMeter có 500 mẫu. | Phân biệt yêu cầu, xác nhận, bước UI và mẫu tải. API-10 kiểm sức chứa FR-14, TC-08 dù nhãn gốc ghi FR-05. Tr. 43, 59–60. |
| 11 | 11 | **46/46 mã có ca thiết kế. 39/46 mã có log liên quan trên RC-2.** Dùng hai thanh cùng mẫu số 46. | RTM có 65 dòng, 46 mã duy nhất. Sổ 03/12 tổng hợp 49 ca nền và 20 ca bổ sung qua nhiều bản. TC-40 thiếu bằng chứng đọc hạn hủy. Tr. 33–35, 47, 77. |
| 12 | 12 | So sánh RC-1 đạt 2/6 với RC-2 đạt 6/6 trên cùng sáu điều kiện SonarQube. | Hai lượt `b6e648c` và `5fb5ba6` thuộc nhánh diễn tập. Loại tuyên bố RC-2 nhanh hơn 13,8 lần. Tr. 46, 49–51, 59. |
| 13 | 13 | **RC-2 đạt 9/9 điều kiện có dữ liệu.** Phóng lớn kết quả từ gate của RC-2. Độ phủ dòng toàn dự án 413/5.433 = 7,6%. | Có 11 ngưỡng cấu hình. Hai điều kiện về hotspot không trả kết quả. Chỉ nhận diện ba dòng mới và hai dòng cần phủ. Bỏ ghi chú “cổng hiện chưa cấu hình”. Tr. 51, 59. |
| 14 | 14 | Giữ tình huống thanh toán. Nêu kỳ vọng khi sai chữ ký, nhận phản hồi lặp và cấp voucher. | Tách sandbox `bc503d7` ngày 03/12, phép thử cục bộ RC-2 và UAT-21/22 bị chặn. Ảnh đơn LT812948 dùng khi hỏi đáp. Tr. 54, 60, 94–96. |
| 15 | 16 | **RC-2 trên máy cục bộ.** 20 người dùng ảo × 5 vòng × 5 tuyến đọc. p95 357 ms, 51,04 yêu cầu/giây, 0% lỗi. | p95 là mẫu thứ 475 sau khi xếp 500 mẫu tăng dần. 486 ms thuộc 03/12. 20 mẫu TC-42 đo hiển thị trình duyệt, khác độ trễ HTTP. Tr. 46–47, 60. |
| 16 | 17 | **21 lỗi dự án**, gồm 1 cao, 4 trung bình, 16 thấp. Tách riêng 12 lỗi cài chủ động để diễn tập. | 21 lỗi đã đóng nội bộ. DEF-17–19 còn chờ PCG. Dùng DEF-18 để chuyển sang slide 17. Tr. 48–49, 52, 56. |
| 17 | 19 | Giữ biểu đồ 64 ô. PCG có 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn. 36 ca chưa xác nhận gồm 33 Must và 3 Should. | Dùng lời thoại B. Không quy nguyên nhân cụ thể cho 25 ca một phần thiếu ghi chú chi tiết. Tr. 54–55, 78–82. |
| 18 | 20 | **Đo quy trình và đo sản phẩm.** 7/10 = 70% so với mục tiêu 90%, 0/4 NC đóng so với 100%. Đặt cạnh độ phủ dòng 7,6% và p95 357 ms. | Từ kết quả, QA theo dõi đóng NC và Dev mở rộng kiểm thử. Xóa “chưa có line coverage”. 10/10 là bộ ngoài gồm 8 phép kiểm đơn vị và 2 CSDL, không phải riêng TC-069. Tr. 26–27, 58–60. |
| 19 | 15 | **CoQ**. Dùng bốn thanh giờ công trên cùng trục. Ghi rõ 11 dòng ví dụ, tổng 19,5 giờ. | Dùng lời thoại C. Tr. 63–64, bảng 5.3–5.4. |
| 20 | 18 | **Tiêu chuẩn áp dụng vào LocalTour**. Ba hàng PPQA, VER, VAL kèm bằng chứng, khoảng trống và hành động. | Dùng lời thoại D. Tr. 65, bảng 5.5. |
| 21 | 21 | **G5 còn mở.** QO-02 đạt 28/61 Must = 45,90%, dưới ngưỡng 61/61. Để 6/7 mục tiêu đạt trong phạm vi đo và 24/32 mục checklist ở vị trí phụ. | 28/64 mô tả toàn bộ UAT. 24/32 gồm 20 đạt và 4 đạt trong phạm vi giới hạn. Không lấy một tỷ lệ thay cho tỷ lệ kia. Tr. 37, 56, 62–63. |
| 22 | 22 | **DEF-16**. Lệch múi giờ → sai hạn giữ chỗ → sửa kết nối tại `b2547cd` → kiểm TC-13 → đề xuất phòng ngừa. | Kể một chu trình RCA-02 và CAPA-02. Nêu căn cứ trả chỗ đúng một lần. Tr. 66–67. |
| 23 | 23 | **Theo dõi CAPA-01 đến CAPA-05.** Tách đã khắc phục, đang làm và đề xuất. Mỗi việc có người theo dõi và điều kiện đóng. | CAPA-01 mở. CAPA-02 đã sửa, kiểm tra tự động lúc cài đặt còn là đề xuất. CAPA-03/04 còn việc. CAPA-05 đề xuất PM và QA lưu hồ sơ thay đổi. Tr. 67–70. |
| 24 | 24 | **Chưa đề nghị phát hành RC-2.** Nhắc kết quả kỹ thuật, điều kiện nghiệm thu còn thiếu và bước tiếp theo. | Chốt bằng 9/9 điều kiện trả về, 28/61 Must, G5 mở. Không dùng 69/69 hoặc 33/33 để kết luận chất lượng bản cuối. Tr. 37, 59, 63, 73. |
| 25 | 25 | Giữ trang hỏi đáp. | Mở sẵn các bằng chứng ở mục 6. Dùng ảnh gốc trang 15 và 18 nếu được hỏi về sandbox hoặc lỗi diễn tập. |

## 5. Lời thoại gợi ý cho bốn điểm dễ bị hỏi

### A. SCM — phân biệt CR2 với RC-2

> CR2 là yêu cầu thay đổi được duyệt ngày 13/11. Nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. NC-01 vẫn mở vì còn thiếu hồ sơ gốc tại thời điểm duyệt để đối chiếu phạm vi này. RC-2 là bản phần mềm đánh giá ngày 17/12, có thể khôi phục từ RC-1 bằng Git bundle. Ba commit thay đổi bốn tệp PHP chưa có phiếu CR riêng. Khi kiểm toán bằng chứng, nhóm phát hiện một log lệch mã băm và loại log đó theo EXC-HASH-001.

Trên hình dùng hai nhánh riêng. Ghi commit, ngày và môi trường ở nhánh phần mềm. Đặt quyết định duyệt, phạm vi và hồ sơ ở nhánh thay đổi. Tệp bị loại là `DEV-EV-R1-008` của nhánh diễn tập. Chưa xác định được nguyên nhân lệch hash.

### B. Verification, Validation và Testing — từ UAT-63 đến DEF-18

> PCG ghi UAT-63 không đạt vì ô địa chỉ nhận tới 300 ký tự. Sau khi sửa DEF-18, nhóm kiểm lại lỗi ngày 21/11. Trên RC-2, nhóm kiểm tra thêm giới hạn 255 ký tự và các chức năng liên quan của trang tài khoản. Những phép thử này cho biết bản sửa hoạt động trong phạm vi đã kiểm. PCG chưa đánh giá lại toàn bộ kịch bản nên chúng em giữ nguyên kết quả UAT ngày 19/11.

Nếu được hỏi, phân biệt kiểm tra lại đúng lỗi đã sửa, hồi quy các hành vi có thể bị ảnh hưởng và xác nhận nhu cầu của người dùng. Chỉ vào người thực hiện, ngày và tiêu chí của từng bước.

### C. CoQ — từ sổ công đến quyết định phòng ngừa

| Nhóm chi phí | Dòng trong Effort Log | Giờ ghi trong sổ |
|---|---|---:|
| Phòng ngừa | F22 + F76 | 4 |
| Thẩm định | F37 + F38 + F78 + F79 + F82 + F87 | 10,5 |
| Lỗi nội bộ | F39 + F80 | 3 |
| Lỗi bên ngoài | F102 | 2 |
| **Cộng 11 dòng ví dụ** | | **19,5** |

> Nhóm dùng ngày UAT 19/11 làm mốc phân loại lỗi bên ngoài. 11 dòng này chiếm khoảng 10,2% của 191,2 giờ ghi trong sổ. Một số con số có thể là ước tính, nên chưa thể suy ra tổng chi phí chất lượng thực tế của dự án. Với DEF-16, nhóm ước tính rà cấu hình mất khoảng nửa giờ, còn điều tra, sửa và kiểm lại mất 3–4 giờ. Vì vậy, nhóm đề xuất kiểm tra múi giờ ngay khi cài đặt.

**Dễ nhầm:** 11 dòng ví dụ khác với 11 giờ dự toán của tám việc Sprint 4. Không cộng phần dự toán chưa xác nhận vào giờ thực tế. Không ghi 3–4 giờ là chi phí đã phát sinh.

### D. Standards và cải tiến — cách dùng bảng 5.5

> Nhóm đối chiếu bảy thực hành của CMMI-DEV v1.3 với hướng dẫn ISO/IEC/IEEE 90003:2018. Với PPQA, đợt rà soát có 7/10 mục phù hợp nhưng bốn NC chưa đóng. Với VER, nhóm có log cho hai bản RC. Với VAL, PCG mới xác nhận 28/61 Must. Qua đối chiếu, hai thực hành có hồ sơ và năm thực hành mới đáp ứng một phần. Đây là tự đánh giá trong phạm vi đồ án.

Khi dẫn điều khoản, dùng đúng cột ISO 9001:2015 của bảng 5.5. PPQA liên hệ 9.2 và 10.2. VER và VAL cùng liên hệ 8.3.4 nhưng trả lời hai câu hỏi khác nhau. Không tuyên bố nhóm đạt chứng nhận.

## 6. Bằng chứng mở khi thầy hỏi

| Câu hỏi | Mở đúng nguồn |
|---|---|
| Vì sao 65 dòng chỉ có 46 mã? | [RTM_Master](../Final/Evidence/Registers/RTM_Master.xlsx), cột A, I, J và Q. Có 19 mã lặp cùng liên kết TC và UAT. Cột M tổng hợp theo J nên một ca có thể xuất hiện ở nhiều dòng. Đếm theo mã duy nhất trong [sổ UAT](../Final/Evidence/Registers/UAT_Reconciliation.xlsx). |
| Vì sao 9/9 chưa đủ? | [Định nghĩa 11 ngưỡng](../Final/Evidence/RC2/definition.json), [kết quả RC-1](../Final/Evidence/RC1-replay/gate.json), [kết quả RC-2](../Final/Evidence/RC2/gate.json) và [số đo](../Final/Evidence/RC2/measures.json). |
| 357 ms và 29/29 từ đâu? | [Tóm tắt tải](../Final/Evidence/Run6/load.json), [500 mẫu gốc](../Final/Evidence/Run6/load.jtl), [Newman](../Final/Evidence/Run6/postman.json) và [Selenium](../Final/Evidence/Run6/selenium.json). |
| Đã kiểm chứng lỗi tài khoản đến đâu? | Sheet Hồi quy, dòng UAT-63 trong sổ minh chứng. Tìm `TC38_PROFILE` trong [log tài khoản](../Final/Evidence/Run6/modules/account-profile.log). |
| TC-40 đã đạt đầy đủ chưa? | [Phiếu đối chiếu TC-40](../Final/Evidence/QAQC/06_Final_Audit/TC40_Observation_Sheet.md). Sổ 03/12 ghi Pass, chưa xác minh riêng bước đọc thời hạn hoặc phí hủy. |
| DEF-16 đã ngăn tái diễn chưa? | [RC1.txt](../Final/Evidence/RC1.txt) và [RC2.txt](../Final/Evidence/RC2.txt) ngày 17/12. TC-13 kiểm tra việc trả chỗ đúng một lần. RC1-08 ngày 16/12 thiếu JSON gốc. Kiểm tra tự động trong `check_install.php` vẫn là đề xuất. |
| Ai chịu trách nhiệm và khi nào đóng? | [Sổ NC](../Final/Evidence/Registers/Nonconformance_Register.xlsx), [RCA](../Final/Evidence/Registers/Root_Cause_Analysis.xlsx), [CAPA](../Final/Evidence/Registers/Corrective_and_Preventive_Action_Register.xlsx) và [đối chiếu giờ công](../Final/Evidence/TraCuu/Effort.md). |

## 7. Kiểm tra trước khi bàn giao Canva

- [ ] Đọc lại thiết kế đang lưu trước khi sửa. Nếu nhóm đã đổi thứ tự, đối chiếu theo tiêu đề và ảnh trong bản audit. Giữ các thay đổi mới của nhóm.
- [ ] Giữ tông xanh đậm, kem và vàng, họa tiết du lịch, cách đánh số và phong cách biểu đồ. Phóng lớn vùng chứa số liệu cần đọc. Hạn chế ảnh chụp toàn màn hình và chữ nhỏ ở chân trang.
- [ ] Cập nhật mục lục trang 02, số thứ tự, tham chiếu chéo và **ghi chú người nói của cả 25 trang**. Không để lại lời thoại cũ ở các trang đã đổi mục đích.
- [ ] Tìm lại các cụm “33/33”, “69/69”, “chưa có line coverage”, “thiếu phê duyệt CR2”, “Quality Gate chưa cấu hình”, “chưa kiểm thử tải” và “CAPA-02 đã đóng”. Mọi số lịch sử giữ lại phải có mốc và phạm vi.
- [ ] Kiểm tra phân biệt 28/64 với 28/61, CR2 với RC-2, 21 DEF với 12 TRN-DEF, 11 dòng công việc với 11 giờ dự toán. Không suy rộng kết quả cục bộ ra hosting.
- [ ] Xem toàn bộ ở chế độ trình chiếu. Kiểm tra dấu tiếng Việt, chữ bị cắt, biểu đồ, nguồn và độ đọc của ảnh. Thử mở các log dự kiến dùng trong hỏi đáp.
- [ ] Đọc lại bản Canva đã lưu, đối chiếu tám trọng tâm ở mục 3. Bàn giao link, danh sách trang đã đổi và giới hạn còn lại. Không tuyên bố đã sửa khi mới dừng ở bản đề xuất.
