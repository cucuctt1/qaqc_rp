# KẾ HOẠCH RÀ SOÁT VÀ KIỂM TOÁN SQA (REVIEW & AUDIT PLAN)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Trách nhiệm.** PM theo dõi phê duyệt và cấu hình. Dev xử lý lỗi. QA/QC đối chiếu bằng chứng và phạm vi kiểm thử. PCG là bên nghiệm thu độc lập. Kế hoạch lập hồi tố không chứng minh đã vận hành từ đầu Sprint.  
Nguồn trong gói LocalTour V7, Audit.md, FB-001 và FB-007.2.

**Quản lý cấu hình.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. Chưa đủ hồ sơ phê duyệt yêu cầu thay đổi CR2. NC-01 chưa thể đóng.  
Nguồn trong gói LocalTour V7, Bảng 3.8, tr. 35 và README.md.

**EXC-HASH-001.** Tiếp tục loại DEV-EV-R1-008 khỏi số liệu do lệch mã băm. Chưa rõ nguyên nhân. Dùng log đo lại theo đúng phiên bản và giữ riêng hồ sơ gốc.  
Nguồn trong gói LocalTour V7, Mục 3.2.5 và tr. 67.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

---


| Thuộc tính | Giá trị |
| --- | --- |
| Phiên bản / Ngày | 1.0 — 2026-12-02 |
| Loại tài liệu | Supplementary verification + Proposed reusable process |
| Checklist đính kèm | `01_SQA_Planning/SQA_Checklists/SQA_Review_Checklists.xlsx` |

## 1. Tám loại hình rà soát & kiểm toán áp dụng
1. **Requirements Review:** đối chiếu tính đầy đủ, không mâu thuẫn và dấu vết phê duyệt của SRS v1.2, FR-01–36, NFR-01–10, CR1–CR2.
2. **Architecture & Design Review:** kiểm tra cấu trúc MVC, phân tách quyền `/admin` vs `/host` vs khách, chặn truy cập `.env`/ngoài `public/`.
3. **Database & Stored Procedure Review:** đối chiếu 42 script SQL (`01`–`42`), 40 bảng, 184 stored procedure, khóa ngoại/duy nhất, transaction và múi giờ.
4. **Code Review & Static Analysis:** kiểm tra cú pháp PHP (`php -l`), 0 SQL trực tiếp trong `app/`, bảo vệ CSRF trên toàn bộ web POST, 0 bí mật hardcode.
5. **Interface / API Contract Review:** chuẩn phản hồi JSON `{success, message, data}`, mã lỗi HTTP (400/401/403/404/409/422/429).
6. **Test Plan & Test Case Review:** tính khả thi, độ bao phủ US/FR/NFR, tách biệt System Test và UAT.
7. **Configuration & Documentation Audit:** kiểm tra độ lệch giữa `README.md`, `src/README.md`, Drive và repository.
8. **Release & Deployment Readiness Review:** đối chiếu biên bản thử cài đặt S6-05, kết quả UAT PCG và 32 tiêu chí hoàn thành.

## 2. Kết quả kiểm toán bổ sung ngày 2026-12-02
- Tổng số mục kiểm tra: **10 mục** (8 nhóm).
- **Conformant:** `7/10` (70%).
- **Nonconformant:** `3/10` (30%), sinh 4 phiếu không phù hợp: `NC-01` (thiếu minh chứng phê duyệt CR2), `NC-02` (`README.md` gốc lỗi thời & bản sao Drive lệch ngày), `NC-03` (`S6-05` trống 0/3 máy), `NC-04` (PCG chưa chạy lại UAT).
