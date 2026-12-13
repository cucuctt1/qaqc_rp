# Handoff LocalTour QA/QC v1.4

Ngày 03/12/2026, giờ Việt Nam. Workspace `C:/Users/phong/OneDrive/lập trình/Project/qaqc_rp`, nhánh `test_1`, HEAD `e13a206`. Các cập nhật hồ sơ mới nằm trong working tree. Bản này cập nhật trạng thái thực thi và công việc còn lại của [Handoff v1.3](HANDOFF_LocalTour_SQA_QC_v1.3.md).

[Kế hoạch tổng thể hoàn thiện QA/QC](LocalTour_QA_QC_Completion_Master_Plan.md) đối chiếu 22 đầu ra của master plan gốc và các mốc khóa hồ sơ, nghiệm thu, báo cáo, gói nộp. Handoff v1.4 theo dõi việc đang mở và các bước cần bàn giao.

**Trạng thái hiện tại.** Baseline có **45 Pass, 3 Một phần và 1 Chưa xác lập** trên 49 ca. Cả 20 ca bổ sung đã có bằng chứng Pass khi đối chiếu hai lượt chạy. Suite lịch sử ghi 19 Pass và 1 Skip. Lượt mới xác minh riêng TC-069. VNPAY đã cấp thông tin merchant test. **Việc cấu hình chờ người quản lý site Alwaysdata hiện có.** Người bàn giao xác nhận họ không quản lý hosting. Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu**. [Đối soát từng ca](LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) · [Danh mục ca](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Case_Catalog.xlsx) · [Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx)

## 1. Ca chưa chạy hoặc còn bước chưa chạy

Đối chiếu baseline ở cột M của Catalog, sheet `Baseline_Reconciliation` của Register và phụ lục ngày 03/12. Cột L `Trạng thái Baseline (Repo)` lưu giá trị lịch sử của thiết kế ca. Bộ bổ sung TC-050–TC-069 và lượt PCG UAT có mẫu số riêng.

| Ca | Trạng thái và bằng chứng hiện có | Phần cần chạy tiếp và điều kiện chốt |
| --- | --- | --- |
| **TC-09** · FR-11, FR-17, FR-25 | **Một phần**. K1 kiểm tra từ chối xác nhận khi đơn chưa trả và đối chiếu khoản thử cục bộ. | Tạo đơn còn hạn trên build ứng viên. Chạy giao dịch hợp lệ từ cổng VNPAY Sandbox, kiểm tra IPN, đơn chuyển Đã xác nhận và voucher được cấp đúng một lần. Giữ kết quả các nhánh chưa trả và VietQR theo chứng cứ riêng. |
| **TC-10** · FR-11, FR-17, FR-18 | **Một phần**. QA-12 kiểm tra tra cứu đơn chờ thanh toán. Kiểm tra đơn vị của gateway đã có. | Mở đơn của khách, đi qua checkout VNPAY Sandbox, ghi kết quả thành công và hủy ở cổng. Kiểm tra các trường hợp chữ ký hoặc số tiền sai trên môi trường QA, cùng quyền sở hữu đơn và trạng thái trước/sau. |
| **TC-12** · FR-17, FR-25 | **Một phần**. K1 và kiểm chứng cục bộ đã có kết quả cho một số nhánh đối chiếu. | Dùng giao dịch mẫu để đối chiếu VietQR và trường hợp VNPAY chưa rõ kết quả. Kiểm tra đủ/thiếu/sai tiền, callback lặp, lịch sử xử lý và kết quả cuối duy nhất. Ghi nhánh nào dùng fixture và nhánh nào chạy trên sandbox. |
| **TC-40** · NFR-01 | **Chưa xác lập**. Phiếu quan sát đã soạn, chưa có lượt với người dùng mục tiêu. | Mời người dùng mục tiêu thực hiện ba tác vụ xem tour, tìm chính sách, bắt đầu đặt. Dùng đề bài có sẵn, ghi thiết bị, thời điểm, điểm vướng và hỗ trợ đã cung cấp. Kết quả cần chứng minh nội dung tìm được và lỗi có cách xử lý, trong điều kiện không hướng dẫn miệng. |

[Kịch bản baseline](LocalTour_Project/tests/test_cases.md) · [Phiếu quan sát TC-40](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md)

**TC-069 đã đóng trên bản tham chiếu `e13a206`.** Runner PHP `--db` đạt 10/10, gồm hai kiểm tra DB. Schema thử có 40 bảng và danh mục trả đúng 29 tour công khai với 29 ID duy nhất. Catalog ghi Pass và Register có lượt `P0-DB69` trong sheet `Supplementary_DB_2026-12-03`. Dòng Skip của build `cd46c1f` vẫn ghi theo lượt lịch sử. [Log TC-069](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/tc069-database.log) · [JUnit lịch sử](LocalTour_SQA_QC_Working/05_Evidence/automated-test-results/junit.xml)

### Ca PCG chưa chạy lại sau sửa

UAT ngày 19/11/2026 có **28 Đạt, 32 Một phần, 2 Không đạt và 2 Bị chặn** trên 64 ca. Cột `PCG Rerun` ghi 36 ca đang chờ:

| Kết quả gốc | Ca đang chờ PCG chạy lại |
| --- | --- |
| 32 Một phần | UAT-02, UAT-08–09, UAT-11–12, UAT-15–20, UAT-23–24, UAT-26–29, UAT-31, UAT-34–39, UAT-49–50, UAT-56–57, UAT-59–62 |
| 2 Bị chặn | UAT-21 thanh toán VNPAY Sandbox, UAT-22 hủy giao dịch tại cổng |
| 2 Không đạt | UAT-63 hồ sơ khách và DEF-18, UAT-64 Trợ giúp/Điều khoản/Menu và DEF-19 |

Ưu tiên UAT-18 và DEF-17 cho CHK-15, UAT-21–24 cho thanh toán và voucher, UAT-63–64 cho hai ca Không đạt. PCG xác nhận trên build ứng viên, ghi kết quả thực tế và hoàn tất mục 8–9 của S6-04 cùng quyết định nghiệm thu. [Bảng đối soát UAT](LocalTour_SQA_QC_Working/03_QC_Test_Management/UAT_Reconciliation.xlsx) · [Kịch bản UAT](LocalTour_Project/docs/sprint6/04-uat-checklist.md)

**Phạm vi VNPAY của hai lượt.** S6-04 đặt IPN ngoài phạm vi UAT Sprint 6 và dùng Return URL cho luồng khách quay về. QA ghi bằng chứng IPN và callback lặp vào lượt tích hợp TC-09/10/12. PCG chấm UAT-21–24 theo S6-04. Nếu Return URL đã kiểm chứng được trong khi IPN còn kẹt, QA vẫn ghi kết quả nhánh Return URL và giữ các bước IPN tương ứng ở trạng thái chưa xác minh. [Phạm vi S6-04](LocalTour_Project/docs/sprint6/04-uat-checklist.md) · [Luồng xử lý VNPAY](LocalTour_Project/src/app/controllers/VnpayController.php)

## 2. VNPAY Sandbox và Alwaysdata

- **Đã có merchant test.** Gmail kết nối có thư xác nhận đăng ký và thư cấp thông tin tích hợp. Lấy `TmnCode`, `HashSecret` và URL cổng test từ thư cấp mã hoặc tài liệu VNPAY dành cho merchant. Lưu bí mật trong cấu hình máy chủ ngoài thư mục web công khai, giữ ngoài Git và log.
- **Đã kiểm tra URL.** Host `https://localtour.alwaysdata.net` đã trả HTTP 200 ở `/tours`. GET tới `/payments/vnpay/ipn` với yêu cầu không có chữ ký trả HTTP 200 và JSON `RspCode=97` / `Invalid signature`. Đây là đáp ứng kỳ vọng cho yêu cầu kiểm tra route. Lượt giao dịch có chữ ký và IPN từ VNPAY vẫn chờ chạy.
- **Điểm dừng gần nhất.** Phiên Alwaysdata của người bàn giao chỉ hiện trang Home sau khi đóng hộp thoại tạo hosting mới. Site `localtour.alwaysdata.net` chưa hiện trong phiên đó. Cấu hình VNPAY trên host chưa được xác nhận. Bản cục bộ cũng chưa có giá trị cho hai khóa ở lần kiểm tra gần nhất. Chưa có bước tái hiện hoặc thông báo cụ thể của lỗi thanh toán được nhắc tới. Tiếp tục trên hosting của nhóm đang vận hành site.

[Cấu hình mẫu](LocalTour_Project/src/.env.example) · [Routes](LocalTour_Project/src/routes/web.php) · [Tài liệu tích hợp VNPAY](https://sandbox.vnpayment.vn/apis/docs/thanh-toan-pay/pay.html)

### Bàn giao cho người quản lý hosting

1. **PM hoặc đầu mối dự án xác định người nhận.** Chuyển mục này cho người đang quản lý `localtour.alwaysdata.net`. Người nhận kiểm tra quyền sửa cấu hình site qua tài khoản hosting của nhóm. Nếu cần giao thao tác cho thành viên kỹ thuật khác, chủ site cấp quyền phù hợp trên tài khoản hiện có. [Phân quyền Alwaysdata](https://help.alwaysdata.com/en/docs/admin-billing/permissions/)
2. **Người quản lý hosting xác nhận môi trường và bật sandbox.** Ghi build hoặc SHA đang deploy, xác nhận đây là môi trường demo được phép thử đặt đơn. Nhận thông tin merchant test qua kênh riêng đã được nhóm duyệt, rồi đặt `VNPAY_TMN_CODE`, `VNPAY_HASH_SECRET` và `VNPAY_PAY_URL` trong cấu hình máy chủ. Đặt `VNPAY_RETURN_URL` là `https://localtour.alwaysdata.net/payments/vnpay/return` và đối chiếu IPN của merchant với `https://localtour.alwaysdata.net/payments/vnpay/ipn`. Kiểm tra VNPAY hiển thị ở checkout của một đơn thử còn hạn. Nếu cấu hình không lưu được hoặc cổng báo lỗi, ghi bước, thời điểm và thông báo đã lược bỏ dữ liệu bí mật.
3. **Người quản lý hosting trả kết quả cho QA.** Gửi URL môi trường, build/SHA, ngày giờ cập nhật, trạng thái VNPAY ở checkout và mã đơn thử nếu đã tạo. Xác nhận QA có tài khoản thử và quyền cần thiết để quan sát trạng thái đơn, đối chiếu và voucher. Nếu một bước bị kẹt, ghi người có thể xử lý và điều kiện cần có để thử lại.
4. **QA tiếp tục TC-09 → TC-10 → TC-12.** Dùng dữ liệu thanh toán thử. Ghi kết quả từng nhánh, mã đơn, phản hồi IPN đã lọc bí mật, trạng thái đơn và số voucher. Chỉ cập nhật trạng thái khi đủ bằng chứng theo mục 1. Trong lúc chờ hosting, QA có thể tổ chức TC-40 theo phiếu quan sát.

**Chuẩn bị lượt thanh toán.** Tách đơn thử cho giao dịch thành công, hủy tại cổng và giao dịch chưa rõ kết quả để trạng thái của ca trước không ảnh hưởng ca sau. Trước khi chạy, ghi thời hạn giữ chỗ thực tế trên build. S6-04 dùng mốc 30 phút cho các đơn chờ thanh toán và chờ 15 phút trước khi đối chiếu tình huống UAT-23. Nếu đơn hết hạn ngoài kịch bản, tạo đơn khác và ghi lại mã thay thế. Trong lúc chờ UAT-23, có thể thực hiện UAT-24 bằng các đơn dành riêng cho ca voucher. [Kịch bản và dữ liệu UAT](LocalTour_Project/docs/sprint6/04-uat-checklist.md)

## 3. Việc tồn đọng ngoài các ca baseline

| Việc | Hiện trạng | Điều kiện hoàn tất |
| --- | --- | --- |
| Nghiệm thu PCG | 36 ca chờ chạy lại, mục 8–9 S6-04 và quyết định nghiệm thu còn mở. | PCG chạy lại trên build có nhận diện, cập nhật kết quả và ký hoặc ghi quyết định. |
| Thử cài đặt S6-05 | Một môi trường kỹ thuật đã qua `check_install.php`. Biên bản ba máy độc lập còn trống. | Chạy cài đặt sạch trên ba máy, ghi phiên bản, B01–B19, vấn đề và kết quả từng máy. |
| Phạm vi NFR và hồi quy bản bàn giao | Các lượt 03/12 đã bổ sung trình duyệt, quyền, dữ liệu cá nhân và phục hồi bằng dữ liệu thử. Script lịch sử 20/11 dừng ở UAT-57 do OOM. UAT-57–64 có kiểm tra tay ngày 21/11. | Đối chiếu lại CHK-05 và CHK-09 với build ứng viên, môi trường bàn giao và bằng chứng mới. Ghi phạm vi chưa phủ, gồm TC-40 và tải đại diện nếu nằm trong tiêu chí bàn giao. |
| Finding SonarQube | Gate Recovery báo `OK` với `conditions: []`. Còn 5 BUG về nhãn trường nhập, 2 CODE_SMELL về focus/trợ năng và 1 VULNERABILITY về cờ Secure của cookie phiên. | Gán người phụ trách, ghi quyết định từng finding, kiểm tra lại tại build bàn giao nếu sửa. Xác định điều kiện kiểm chứng được nếu dùng gate làm tiêu chí phát hành. |
| Hash `DEV-EV-R1-008` | QA khớp 46/46, developer khớp 24/25 khi đối chiếu checkout hoặc Git blob. `before_jmeter_console.log` không khớp chỉ mục ở cả hai bản. | Lấy bản log trước khi nhập Git hoặc bản gốc xác thực. Nếu không còn bản gốc, người quản lý bằng chứng ghi ngoại lệ và giới hạn. |
| Quyết định CR2 và tích hợp ngoài | Chưa có minh chứng phê duyệt CR2 trong repo. Tích hợp ngoài có mức kiểm chứng khác nhau. | Đính kèm quyết định CR2 nếu có. Chốt tích hợp nào thuộc nghiệm thu. Ghi phạm vi chạy thật, fixture, lịch sử hoặc chưa kiểm chứng cho từng tích hợp. |
| Tải đại diện | JMeter Recovery ghi 150 mẫu API GET, không lỗi trong workload đã chạy. TC-42 có sáu mẫu hiển thị nội dung trên Chrome cục bộ, 89–925 ms. | Nếu cần kết luận tải cho staging, chuẩn bị workload đại diện và ghi cấu hình, dung lượng dữ liệu, số phiên và số liệu theo từng phép đo. |
| Báo cáo và gói nộp | Word và hai nhóm chương Markdown đang ở dạng nháp. Còn hồ sơ nguồn và bước hoàn thiện bản nộp. | Sau khi chốt hồ sơ nguồn, cập nhật Word theo mẫu UEH, hoàn thiện trang bìa, đóng góp thực tế, công bố sử dụng AI, mục lục, số trang, trích dẫn và chỉ mục phụ lục. Chốt phiên bản gói nộp và lưu nguồn đúng phạm vi. |

Checklist ghi **23/32 đáp ứng theo phạm vi đã ghi**, gồm 20 Đạt và 3 đạt nội bộ hoặc với gói bổ sung. Chín mục còn mở hoặc chưa đạt là **CHK-05, CHK-09, CHK-14, CHK-15, CHK-17, CHK-18, CHK-19, CHK-21, CHK-24**. [Checklist 32 mục](LocalTour_SQA_QC_Working/06_Final_Audit/Report_Readiness_Checklist.xlsx) · [Khoảng trống và giới hạn](LocalTour_SQA_QC_Working/06_Final_Audit/Open_Gaps_and_Limitations.xlsx) · [Phân loại finding và đối soát hash](LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md)

## 4. Kết quả có thể dùng để viết báo cáo

- RTM đếm theo mã yêu cầu duy nhất, **36/36 FR và 10/10 NFR** có liên kết thiết kế. Maintainability là `NFR-08`, phục hồi và nhật ký là `NFR-09`. Hai bảng training đã rà 12/12 mapping. [RTM Master](LocalTour_SQA_QC_Working/02_Requirements_and_Design_Quality/RTM_Master.xlsx) · [Đối soát P0](LocalTour_SQA_QC_Working/06_Final_Audit/P0_Followup_2026-12-03.md)
- Chrome và Edge hoàn thành 12/12 luồng smoke trong hai viewport và ba khu vực. TC-41 đạt 68/68 ở mốc vẽ nội dung và sau ổn định. QA-BROWSER-01 đã có log đo lại cho thấy các mẫu vượt chiều rộng xuất hiện trước mốc vẽ. TC-43 và TC-44 có chứng cứ theo vai trò, CSRF và dữ liệu cá nhân. TC-45 và TC-48 có kiểm tra lỗi ghi và gửi lại trên ba giao dịch cục bộ. [Kết quả bổ sung và lệnh chạy lại](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-p0-followup/RESULTS.md)
- Round 2 HTTP/DB ghi **50/51** theo đơn vị runner. Gate 4 có lượt riêng cho TC-38 và sáu tuyến Edge. Final Postman có **29 assertions qua 15 requests**. Final PHP có **8 Pass và 1 skip**. Suite bổ sung tại `cd46c1f` ghi **19 Pass và 1 skip**. JMeter Recovery trung bình **19,97 ms**, p95 **48 ms** theo nearest-rank. Khi trích số, ghi rõ bản chạy, suite, đơn vị đếm và nguồn. [Đối soát số liệu](LocalTour_SQA_QC_Working/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md#số-liệu-dùng-khi-viết-báo-cáo)
- Dùng năm chương theo mẫu UEH. Bổ sung phân tích chi phí chất lượng, review và quản lý cấu hình, ví dụ kiểm thử có thể truy vết, cùng kế hoạch cải tiến đo được. Ghi riêng UAT lịch sử, kiểm chứng bổ sung và chu kỳ huấn luyện/sửa lỗi. [Mẫu UEH](MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx) · [Bản đồ nguồn và chương](LocalTour_QA_QC_Report_Assets_and_Gaps.md) · [Nháp chương 1–2](https://github.com/cucuctt1/qaqc_rp/blob/68bb9dff6464d655086c70d057d5f7361aa0e052/LocalTour_SQA_QC_Working/06_Final_Audit/QA_QC_Report_Draft_Chapters_01_02.md) · [Nháp chương 3–5](https://github.com/cucuctt1/qaqc_rp/blob/68bb9dff6464d655086c70d057d5f7361aa0e052/LocalTour_SQA_QC_Working/06_Final_Audit/QA_QC_Report_Draft_Chapters_03_05.md)

## 5. Kế hoạch từ hiện tại đến khi chốt

Chốt hai mốc riêng trong lịch nhóm. **Mốc nộp đồ án** khóa số liệu, tài liệu và gói nộp. **Mốc nghiệm thu sản phẩm** cần bằng chứng trên bản bàn giao và quyết định của người có thẩm quyền. Tại buổi chốt lịch, PM xác nhận hạn nộp và người phụ trách từng dòng. QA, Dev và PCG dưới đây là vai trò thực hiện, theo phân công thực tế của nhóm. [Điều kiện kết thúc QA/QC](qa-qc-test-completion.md)

| Thứ tự | Việc và phụ trách dự kiến | Phụ thuộc | Bằng chứng để chốt |
| --- | --- | --- | --- |
| **1. Chốt phạm vi và bản ứng viên** | PM và Dev ghi SHA/tag, bản thực tế trên Alwaysdata, phiên bản PHP/DB, schema, seed, các vai trò thử và phạm vi CR1/CR2. QA ghi ca Must, tiêu chí NFR, tích hợp trong/ngoài phạm vi. | Có quyền đọc thông tin deploy và xác nhận phạm vi với PM. | Một mục môi trường dùng chung cho test, UAT, cài đặt và báo cáo. Mọi lần đổi build sau đó có ghi thay đổi, vùng ảnh hưởng và ca cần chạy lại. |
| **2. Gỡ nút VNPAY và chứng minh kết quả** | Người quản lý hosting thực hiện phần bàn giao ở mục 2. QA tiếp nhận môi trường thử và chạy TC-09/10/12 theo mục 1. | Merchant test đã có. Cần người quản lý đúng site, build xác định và đơn thử còn hạn. | Xác nhận cấu hình từ người quản lý site, bằng chứng checkout, giao dịch thử, IPN, đối chiếu, trạng thái đơn và voucher theo từng ca. |
| **3. Chạy các việc song song** | QA chuẩn bị người dùng mục tiêu cho TC-40. PM đặt lịch PCG sớm, nhờ Dev xếp ba máy S6-05 và tìm hồ sơ CR2 cùng log gốc. Dev/QA triage 8 finding SonarQube. | TC-40 cần người tham gia và build ổn định. Chuẩn bị lịch PCG, máy và truy tìm hồ sơ có thể bắt đầu ngay. TC-069 đã có bằng chứng cục bộ và được chạy lại nếu bản ứng viên thay đổi phần liên quan. | Phiếu TC-40 có quan sát thực tế. Có người nhận, thời hạn hoặc lịch xác nhận cho từng việc còn lại. |
| **4. Hồi quy và thử cài bản bàn giao** | QA chạy smoke và hồi quy theo vùng thay đổi. Vì lần chạy lịch sử dừng ở UAT-57, ghi riêng phần UAT-57–64 khi dùng làm kịch bản hồi quy nội bộ. Dev chạy S6-05 trên các máy đã bố trí và rà tài liệu cài đặt, dữ liệu mẫu, hướng dẫn sử dụng. | Bản ứng viên đã sẵn sàng. Nếu có bản sửa mới, lặp lại retest và hồi quy vùng ảnh hưởng trên SHA mới. | Register có kết quả từng ca, log theo build, lỗi mới được phân loại. S6-05 có dữ liệu từng máy và B01–B19. Checklist CHK-05/09/21 cập nhật theo bằng chứng. |
| **5. PCG chạy lại và ra quyết định** | QA bàn giao môi trường, tài khoản thử và danh sách 36 ca chờ. PCG chạy các bước còn thiếu, xác nhận DEF-17/18/19, ghi mục 8–9 S6-04. PM theo dõi điều kiện ra và xin quyết định từ người có thẩm quyền. | Bản ứng viên dùng được, sandbox sẵn sàng cho nhánh thanh toán và lịch PCG đã xác nhận. | Đối chiếu đủ 64 ca và riêng mẫu số 61 Must. Trong 36 ca chờ có 33 Must và 3 Should. Tiêu chí nghiệm thu thông thường là 61/61 Must đạt, 0 Critical/High mở và quyết định nghiệm thu bằng văn bản. |
| **6. Khóa bằng chứng và viết Word** | QA khóa số liệu trong Catalog, Register, RTM, Dashboard, checklist, UAT và chỉ mục bằng chứng. Người biên soạn tích hợp kết quả vào năm chương Word, sau khi nhóm chốt dữ liệu nguồn và các ngoại lệ. | Có kết quả của các lượt chạy hoàn tất và trạng thái cụ thể của các việc còn chờ tại mốc khóa số liệu. | Một người trong nhóm đối chiếu số liệu và nguồn độc lập. Word có thông tin thành viên, phân công thực tế, công bố AI, kết luận, nguồn và phụ lục. Mục lục, số trang và danh mục bảng/hình cập nhật sau khi khóa bố cục. |
| **7. Kiểm tra gói nộp và chuẩn bị phản biện** | Người nộp xác nhận yêu cầu về file và cách nộp. Kiểm tra Word, PDF nếu được yêu cầu, bản ứng viên, hướng dẫn, biên bản và bộ bằng chứng từ một thư mục sạch. Nhóm chuẩn bị phần trình bày, kịch bản demo và trả lời phản biện theo yêu cầu học phần. | Word đã qua rà soát. Build và manifest của gói đã chốt. | Mở thử file, kiểm tra liên kết, quyền truy cập và từng trang sau khi render. Gói có danh sách tệp, phiên bản, ngày chốt và người kiểm tra. Tài liệu nháp, bí mật, dữ liệu người dùng và gói riêng của giảng viên nằm ngoài gói nộp của nhóm. |

Song song với bảng trên, nhóm cần xử lý các điểm đã thấy trong hồ sơ:

- **Chuẩn hóa hồ sơ môi trường và tài liệu, NC-02.** Consistency Register ghi README đã xử lý trên nhánh QA và chọn bản Test Documentation ngày 01/12 làm nguồn tham chiếu. Nonconformance Register vẫn ghi NC-02 đang xử lý. Kiểm tra lại README gốc trong gói sẽ nộp, đồng bộ hướng dẫn cài đặt và chạy trên bản ứng viên, ghi người xác nhận đóng NC-02. Cập nhật Environment Register với môi trường 03/12 và phiên bản deploy thực tế. [Sổ đối chiếu](LocalTour_SQA_QC_Working/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) · [Sổ điểm không phù hợp](LocalTour_SQA_QC_Working/01_SQA_Planning/Nonconformance_Register.xlsx) · [Sổ môi trường](LocalTour_SQA_QC_Working/03_QC_Test_Management/Environment_and_Configuration_Register.xlsx)
- **Rà ngưỡng và cách đo NFR trước khi ghi Đạt.** QO-04 quy định đo năm lần khi tắt cache. TC-42 hiện có ba mẫu mỗi trang trên máy cục bộ. QA đối chiếu quy ước đo đã duyệt và thực hiện lượt đủ số mẫu trên bản ứng viên hoặc ghi sai lệch được chấp thuận. Giữ ngưỡng 3.000 ms và ghi riêng thời gian API JMeter, UI, workload và môi trường. Với cài đặt, QO-06 ghi tối thiểu một máy độc lập có biên bản đầy đủ, còn hồ sơ bàn giao đang theo dõi ba máy S6-05. Báo cáo riêng mức đạt tiêu chí và số máy có bằng chứng. [Mục tiêu chất lượng](LocalTour_SQA_QC_Working/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx) · [S6-05](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md)
- **Đồng bộ mục có trạng thái cũ.** Dashboard hiện lưu các lát cắt cũ, vì vậy cần bổ sung số liệu cuối theo phiên bản và giữ ngày của từng mốc. Rà cả Quality Evaluation, Open Gaps, Environment Register, CAPA và kết luận trong Word. Đối chiếu lỗi đã đóng nội bộ với xác nhận PCG và xử lý riêng việc cần cải tiến. [Dashboard](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx) · [CAPA](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Corrective_and_Preventive_Action_Register.xlsx) · [Đánh giá chất lượng](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md)
- **Lấy dữ liệu thực tế cho phần đầu Word.** Bản nháp đã có năm chương, bảng phân công, trường mục lục và trường số trang. Trang bìa và bảng phân công vẫn còn ô chờ số nhóm, họ tên, MSSV, việc thực tế và xác nhận. Có thể thu thập thông tin này song song. Nhóm chốt bản thuyết minh đóng góp và rà phần nguồn trước khi cập nhật trang. [Bản nháp Word](Bao_cao_QA_QC_LocalTour_UEH.docx) · [Mẫu UEH](MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx)

### Quyết định tại mốc chốt

| Tình huống | Cách ghi kết luận và xử lý |
| --- | --- |
| Đủ tiêu chí bắt buộc và có quyết định được phê duyệt | Ghi bản bàn giao, quyết định, ngày, người xác nhận và điều kiện kèm theo nếu có. |
| Tiêu chí bắt buộc đã đạt, còn mục Medium/Low được phép hoãn | Ghi tác động, biện pháp, người xử lý, hạn và quyết định chấp thuận của người có thẩm quyền. Dùng kết luận Đạt có điều kiện theo đúng checklist. |
| Hết hạn nộp khi còn ca Must, thiếu PCG hoặc thiếu bằng chứng bắt buộc | Khóa số liệu theo hiện trạng và ghi **Chưa đủ điều kiện nghiệm thu**. Nêu mục chưa đạt, nguyên nhân, tác động và việc cần chạy lại. Nếu trình ngoại lệ, lưu quyết định bằng văn bản và giữ trạng thái thực tế của từng tiêu chí. |

### Việc cần xác nhận khi nhận bàn giao

| Điều cần chốt | Người xác nhận | Trạng thái hiện tại |
| --- | --- | --- |
| Ai quản lý site Alwaysdata và khi nào trả kết quả checkout | PM hoặc đầu mối dự án và người quản lý hosting | Chờ xác định đích danh và mốc phản hồi. |
| Build/SHA ứng viên, dữ liệu thử và tài khoản theo vai trò | Dev, người quản lý hosting và QA | Có bản tham chiếu cục bộ. Build đang deploy và build nghiệm thu chưa được xác nhận. |
| Lịch TC-40, lịch PCG và ba máy thử S6-05 | QA và PM | Chờ người tham gia và ngày giờ cụ thể. |
| Hạn khóa bằng chứng, hạn nộp, người duyệt và người nộp gói cuối | PM và nhóm | Chờ nhóm xác nhận. Đến mốc khóa số liệu, dùng bảng quyết định ở trên cho các việc chưa có chứng cứ. |

Nếu chưa tiếp cận được người quản lý hosting, PM giữ đầu việc ở trạng thái chờ quyền và chốt mốc kiểm tra lại. QA tiếp tục TC-40 hoặc các ca PCG độc lập với thanh toán khi có bản chạy và người tham gia. Lưu từng kết quả theo phạm vi thực tế để dùng được khi chốt gói nộp.

## 6. Bảo toàn hồ sơ

Giữ nguyên lịch sử các bộ cài và chứng cứ. Nhận diện sản phẩm tham chiếu là upstream `c3859d5` với source nhập ở `f323b62`, hồ sơ hiện tại `e13a206`, bản huấn luyện có lỗi `b6e648c` và Recovery `5fb5ba6` theo báo cáo Gate 4. Ghi SHA của build thực tế ở mỗi lượt mới. Lượt tiếp theo dùng DB dùng một lần trên loopback `3309`, tránh cổng `3308` và dọn dữ liệu thử sau khi xong. Chụp màn hình trình duyệt, commit và push theo ủy quyền của chủ dự án.

Phiên bản handoff này chỉ cập nhật tài liệu. Bản Word được kiểm tra theo SHA-256 hiện có `1fde532eb1e9e6b1f9428ea02c591c26288f1c4dfec23b4e95c3f1bf76ae914d`.
