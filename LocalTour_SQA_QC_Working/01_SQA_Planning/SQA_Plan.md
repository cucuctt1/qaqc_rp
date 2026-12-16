# KẾ HOẠCH ĐẢM BẢO CHẤT LƯỢNG PHẦN MỀM (SQA PLAN) — LOCALTOUR

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Trách nhiệm.** PM theo dõi phê duyệt và cấu hình. Dev xử lý lỗi. QA/QC đối chiếu bằng chứng và phạm vi kiểm thử. PCG là bên nghiệm thu độc lập. Kế hoạch lập hồi tố không chứng minh đã vận hành từ đầu Sprint.  
Nguồn trong gói LocalTour V7, Audit.md, FB-001 và FB-007.2.

**Quản lý cấu hình.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. Chưa đủ hồ sơ phê duyệt yêu cầu thay đổi CR2. NC-01 chưa thể đóng.  
Nguồn trong gói LocalTour V7, Bảng 3.8, tr. 35 và README.md.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

**Sprint 4.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.  
Nguồn trong gói LocalTour V7, Bảng 5.3–5.4, tr. 63 và Effort.md.

---


| Thuộc tính | Giá trị |
| --- | --- |
| Mã tài liệu | SUPPLEMENT_SQA_Plan_v1.0 |
| Phiên bản / Ngày | 1.0 — 2026-12-02 |
| Trạng thái | Khung SQA hồi tố & bổ sung (Retrospective + Proposed SQA Framework) |
| Phụ trách | Hồ Duy Hải (kế hoạch và truy vết), Đỗ Sơn Thành (checklist và minh chứng), Lê Trung Phong (điều phối) |
| Baseline tham chiếu | SRS v1.2 (US-01–US-39, FR-01–FR-36, NFR-01–NFR-10), Repo `LocalTour_Project` @ `c3859d5` (nhánh QA `cd46c1f`), Drive 64 tệp |

> **Lưu ý liêm chính (Evidence Integrity):** Hồ sơ lịch sử của dự án không có tài liệu SQA Plan chính thức trong quá trình phát triển Sprint 1–6. Tài liệu này phân tách rõ hoạt động **đã diễn ra trong lịch sử**, hoạt động **kiểm chứng bổ sung ngày 2026-12-02**, và quy trình **đề xuất** cho các đợt tiếp theo.

## 1. Mục đích và chính sách chất lượng
Thiết lập khung đảm bảo chất lượng (QA — định hướng quy trình) và kiểm soát chất lượng (QC — định hướng sản phẩm) thống nhất cho LocalTour nhằm:
- Đảm bảo mọi yêu cầu trong SRS v1.2 được truy vết hai chiều đến thiết kế, mã nguồn, cơ sở dữ liệu, Test Case và UAT.
- Ngăn ngừa lỗi lặp lại về phân quyền, bảo mật, lệch múi giờ, và không nhất quán tài liệu.
- Tách biệt rạch ròi: **Verification** (kiểm thử nội bộ/tự động), **Validation** (UAT độc lập của PCG) và **Nghiệm thu chính thức**.

## 2. Tổng quan sản phẩm và kiến trúc đã kiểm chứng
- **Ứng dụng:** PHP 8.2+ thuần, MVC tự xây, không dùng Composer/framework (`44` controller, `36` model, `12` service, `67` view, `152` route: `73 GET`, `79 POST`).
- **Cơ sở dữ liệu:** MariaDB/MySQL (`utf8mb4`), `42` script đánh số (`01`–`42`) + `db_localtour.sql`, gồm **40 bảng** và **184 stored procedure**. 100% truy cập dữ liệu qua `Core\Database::call()` có tham số và whitelist tên procedure.
- **Tích hợp:** VNPay sandbox (HMAC-SHA512), VietQR (đối chiếu thủ công), Leaflet/Overpass API, Google OAuth 2.0 (tùy chọn).

## 3. Phân định QA vs QC và bản đồ hoạt động theo giai đoạn

| Hoạt động | Phân loại | Tình trạng thực tế | Vai trò phụ trách | Đầu vào / Đầu ra | Minh chứng hiện có |
| --- | --- | --- | --- | --- | --- |
| Rà soát SRS, Backlog, CR1/CR2 | QA (Review) | Thực hiện lịch sử + Rà soát bổ sung 02/12 | BA/QA (Hải, Thành) | SRS v1.2 / `Requirements_Review_Record.md` | SRS v1.2 (lưu ý thiếu chữ ký CR2: NC-01) |
| Kiểm tra tĩnh cú pháp PHP, SQL trực tiếp, CSRF, bí mật | QA/QC (Static) | Có kết quả bổ sung 2026-12-02 | Nguyễn Tuấn Khôi phụ trách xác nhận | 182 tệp PHP / `results.json` | 182/182 `php -l` OK, 0 SQL trực tiếp, 78/78 web POST có CSRF |
| Kiểm thử đơn vị (VNPay, VietQR, Helpers, Router, Guard) | QC (Unit Auto) | Có kết quả bổ sung 2026-12-02 | Nguyễn Minh Thức phụ trách xác nhận | `tests/automated/run.php` / `junit.xml` | 19/19 Pass (70 assertions), 1 DB integration SKIP |
| Kiểm thử hệ thống & tích hợp Sprint 3–5 | QC (System/Int) | Đã thực hiện lịch sử (26/10–11/11) | Nhóm LocalTour | `TC-LT-01`–`TC-LT-118` / `Test Documentation.xlsx` | Sprint 3 (43/43), Sprint 4 (42/42), Sprint 5 (45/45) |
| Chạy thử nội bộ trước UAT (13–15/11) | QC (Pre-UAT) | Đã thực hiện lịch sử | Nhóm LocalTour | `UAT-01`–`UAT-64` / Bảng C.2 | 64/64 (53 Đạt + 11 Đạt*); repo thiếu bảng từng ca |
| UAT độc lập (19/11) | Validation (UAT) | Đã thực hiện lịch sử (chưa chạy lại) | Nhóm PCG | Trang demo / Báo cáo UAT PCG | 28 Đạt, 32 Một phần, 2 Fail, 2 Blocked |
| Kiểm toán cấu hình & nhất quán tài liệu | QA (Audit) | Có kết quả bổ sung 2026-12-02 | Đỗ Sơn Thành phụ trách xác nhận | 64 tệp Drive + 399 tệp Repo / `Consistency_Register.xlsx` | Phát hiện 11 chênh lệch (CON-01–CON-11) và 4 NC |
| Kiểm thử tải JMeter, Selenium UI và SonarQube | QC (Tool-based) | Có lượt kiểm chứng bổ sung 02–03/12 | Nguyễn Tuấn Khôi xác nhận phần giao diện, Nguyễn Minh Thức đối chiếu kết quả công cụ | [Hồ sơ đối soát](../06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) | Đã có số liệu JMeter cục bộ, kết quả Selenium và hai lượt quét SonarQube. Phạm vi ngoài các lượt này vẫn theo sổ khoảng trống. |

Người phụ trách xác nhận kiểm tra kết quả và nguồn minh chứng của lượt đã lưu. Nhóm ghi riêng tên người trực tiếp thực hiện khi biên bản hoặc nhật ký xác nhận được.

## 4. Tiêu chuẩn, Quản lý cấu hình và Quản lý lỗi
- **Chuẩn tham chiếu:** ISO/IEC/IEEE 29119-2/3, ISO/IEC 25010 (chỉ áp dụng đặc tính đo được), ISTQB CTFL v4.0.1.
- **Quản lý cấu hình:** Không sửa trực tiếp nhánh `main` hay tệp baseline Drive; mọi bổ sung đi qua nhánh riêng (`qa/sqa-qc-completion`) và `03_Change_Log.xlsx`.
- **Quản lý lỗi & Nonconformance:** Phân biệt lỗi sản phẩm (`DEF-01`–`DEF-21` trong `Defect_Register.xlsx`) với điểm không phù hợp quy trình/hồ sơ (`NC-01`–`NC-04` trong `Nonconformance_Register.xlsx`).

## 5. Điều kiện vào / ra và giới hạn
Chi tiết 32 tiêu chí vào/ra áp dụng theo `qa-qc-test-completion.md` và được đánh giá tại `06_Final_Audit/Report_Readiness_Checklist.xlsx`.
