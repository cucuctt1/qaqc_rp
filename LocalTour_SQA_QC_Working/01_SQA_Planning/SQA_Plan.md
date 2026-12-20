# KẾ HOẠCH ĐẢM BẢO CHẤT LƯỢNG PHẦN MỀM (SQA PLAN) — LOCALTOUR

| Thuộc tính | Giá trị |
| --- | --- |
| Mã tài liệu | SUPPLEMENT_SQA_Plan_v1.0 |
| Ngày lập và rà soát | Lập hồi tố 02/12, cập nhật 17/12/2026 |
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
- **Tích hợp:** VNPay sandbox (HMAC-SHA512), VietQR (đối chiếu thủ công).

## 3. Phân định QA vs QC và bản đồ hoạt động theo giai đoạn

| Hoạt động | Phân loại | Tình trạng thực tế | Vai trò phụ trách | Đầu vào / Đầu ra | Minh chứng hiện có |
| --- | --- | --- | --- | --- | --- |
| Rà soát SRS, Backlog, CR1/CR2 | QA (Review) | Thực hiện lịch sử + Rà soát bổ sung 02/12 | BA/QA (Hải, Thành) | SRS v1.2 / `Requirements_Review_Record.md` | SRS v1.2 (lưu ý thiếu chữ ký CR2: NC-01) |
| Kiểm tra tĩnh cú pháp PHP, SQL trực tiếp, CSRF, bí mật | QA/QC (Static) | Có kết quả bổ sung 2026-12-02 | Nguyễn Tuấn Khôi phụ trách xác nhận | 182 tệp PHP / `results.json` | 182/182 `php -l` OK, 0 SQL trực tiếp, 78/78 web POST có CSRF |
| Kiểm thử đơn vị (VNPay, VietQR, Helpers, Router, Guard) | QC (Unit Auto) | Có kết quả bổ sung 2026-12-02 | Nguyễn Minh Thức phụ trách xác nhận | `tests/automated/run.php` / `junit.xml` | 19/19 Pass (70 assertions), 1 DB integration SKIP |
| Kiểm thử hệ thống & tích hợp Sprint 3–5 | QC (System/Int) | Đã thực hiện lịch sử (26/10–11/11) | Nhóm LocalTour | `TC-LT-01`–`TC-LT-118` / `Test Documentation.xlsx` | Sprint 3 (43/43), Sprint 4 (42/42), Sprint 5 (45/45) |
| Chạy thử nội bộ trước UAT (13–15/11) | QC (Pre-UAT) | Đã thực hiện lịch sử | Nhóm LocalTour | `UAT-01`–`UAT-64` / Bảng C.2 | 64/64 (53 Đạt + 11 Đạt*); repo thiếu bảng từng ca |
| UAT độc lập | Nghiệm thu | Giữ kết quả 19/11 | PCG | S6-04 và UAT_Reconciliation.xlsx | 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn. Không thể tổ chức phiên mới. |
| Kiểm toán cấu hình & nhất quán tài liệu | QA (Audit) | Có kết quả bổ sung 2026-12-02 | Đỗ Sơn Thành phụ trách xác nhận | 64 tệp Drive + 399 tệp Repo / `Consistency_Register.xlsx` | 21 dòng đối chiếu trong 02_Cross_Document_Consistency_Register.xlsx, 4 NC. |
| Kiểm tra công cụ | QC | RC-2, 17/12 | Khôi và Thức phụ trách đối chiếu | Bảng 4.15–4.16, tr. 59–60 | Newman đạt 15/15 yêu cầu và 29/29 xác nhận. Selenium trên Edge 159 đạt 21 bước. Các phép thử dùng PHP 8.2.12 và MariaDB 10.4.32 tạm trên máy cục bộ. Không cộng số bước vào số ca UAT. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI. |

Người phụ trách xác nhận kiểm tra kết quả và nguồn minh chứng của lượt đã lưu. Nhóm ghi riêng tên người trực tiếp thực hiện khi biên bản hoặc nhật ký xác nhận được.

## 4. Tiêu chuẩn, Quản lý cấu hình và Quản lý lỗi
- **Chuẩn tham chiếu:** ISO/IEC/IEEE 29119-2/3, ISO/IEC 25010 (chỉ áp dụng đặc tính đo được), ISTQB CTFL v4.0.1.
- **Quản lý cấu hình:** Không sửa trực tiếp nhánh `main` hay tệp baseline Drive; mọi bổ sung đi qua nhánh riêng (`qa/sqa-qc-completion`) và `03_Change_Log.xlsx`.
  - *Cập nhật 17/12/2026:* dùng RC-1 c54de06 để đối chứng và RC-2 ddfab9f để kiểm tra cuối; ba commit sau RC-1 lưu trong Evidence/RC2.bundle. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7): Lê Minh Anh (PCG) duyệt CR2 ngày 13/11/2026. Nhóm chuẩn hóa phiếu ngày 17/12/2026. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01.
- **Quản lý lỗi & Nonconformance:** Phân biệt lỗi sản phẩm (`DEF-01`–`DEF-21` trong `Defect_Register.xlsx`) với điểm không phù hợp quy trình/hồ sơ (`NC-01`–`NC-04` trong `Nonconformance_Register.xlsx`).

## 5. Điều kiện vào / ra và giới hạn
Chi tiết 32 tiêu chí vào/ra áp dụng theo `qa-qc-test-completion.md` và được đánh giá tại `06_Final_Audit/Report_Readiness_Checklist.xlsx`. Chưa đủ điều kiện nghiệm thu hoặc phát hành. Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.
