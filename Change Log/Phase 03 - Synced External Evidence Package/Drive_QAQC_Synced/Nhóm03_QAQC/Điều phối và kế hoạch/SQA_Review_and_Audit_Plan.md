# KẾ HOẠCH RÀ SOÁT VÀ KIỂM TOÁN SQA (REVIEW & AUDIT PLAN)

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
