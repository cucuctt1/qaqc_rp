# KẾ HOẠCH RÀ SOÁT VÀ KIỂM TOÁN SQA (REVIEW & AUDIT PLAN)

| Thuộc tính | Giá trị |
| --- | --- |
| Phiên bản / Ngày | 1.0 — 2026-12-02 |
| Cập nhật | 17/12/2026 (chỉ ở các dòng ghi “Cập nhật 17/12/2026”; phần còn lại giữ nội dung ngày 02/12) |
| Loại tài liệu | Supplementary verification + Proposed reusable process |
| Checklist đính kèm | `01_SQA_Planning/SQA_Checklists/SQA_Review_Checklists.xlsx` |

## 1. Tám loại hình rà soát & kiểm toán áp dụng
1. **Requirements Review:** đối chiếu tính đầy đủ, không mâu thuẫn và dấu vết phê duyệt của SRS v1.2, FR-01–36, NFR-01–10, CR1–CR2.
2. **Architecture & Design Review:** kiểm tra cấu trúc MVC, phân tách quyền `/admin` vs `/host` vs khách, chặn truy cập `.env`/ngoài `public/`.
3. **Database & Stored Procedure Review:** đối chiếu 42 script SQL (`01`–`42`), 40 bảng, 184 stored procedure, khóa ngoại/duy nhất, transaction và múi giờ.
4. **Code Review & Static Analysis:** kiểm tra cú pháp PHP (`php -l`), 0 SQL trực tiếp trong `app/`, bảo vệ CSRF trên toàn bộ web POST, 0 bí mật hardcode.
5. **Interface / API Contract Review:** chuẩn phản hồi JSON `{success, message, data}`, mã lỗi HTTP (400/401/403/404/409/422/429).
6. **Test Plan & Test Case Review:** tính khả thi, độ bao phủ US/FR/NFR, tách biệt System Test và UAT.
   - *Cập nhật 17/12/2026:* kiểm tra riêng liên kết thiết kế và kết quả thực thi; đối chiếu 36 mã hồi quy theo Regression.html.
7. **Configuration & Documentation Audit:** kiểm tra độ lệch giữa `README.md`, `src/README.md`, Drive và repository.
   - *Cập nhật 17/12/2026:* mốc so sánh cấu hình là RC-1 c54de06; RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh (PCG) là người duyệt. Ngày duyệt là 13/11/2026. Nhóm chuẩn hóa phiếu vào ngày 17/12/2026. Hồ sơ ngày 14/11 (SRS v1.1, rủi ro R36, vấn đề I16) vẫn ghi CR2 chờ duyệt. NC-01 còn mở. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01.
8. **Release & Deployment Readiness Review:** đối chiếu biên bản thử cài đặt S6-05, kết quả UAT PCG và 32 tiêu chí hoàn thành.
   - *Cập nhật 17/12/2026:* S6-05 có hai máy độc lập (Máy 2, Máy 3) và một lần kiểm tra trên máy QA (Máy 1, cùng hồ sơ người dùng với Máy 2). Máy 2 và Máy 3 đủ B01–B19, mỗi máy 18 bước đạt và 1 bước tùy chọn bỏ qua; QO-06 đạt nhờ hai máy này. Máy 1: check_install 0 lỗi; bước create_admin lỗi; chưa có bảng B01–B19. Tiếp tục theo dõi ở CAPA-03.

## 2. Kết quả kiểm toán bổ sung ngày 2026-12-02
- Tổng số mục kiểm tra: **10 mục** (8 nhóm).
- **Conformant:** `7/10` (70%).
- **Nonconformant:** `3/10` (30%), sinh 4 phiếu không phù hợp: `NC-01` (thiếu minh chứng phê duyệt CR2), `NC-02` (`README.md` gốc lỗi thời & bản sao Drive lệch ngày), `NC-03` (`S6-05` trống 0/3 máy), `NC-04` (PCG chưa chạy lại UAT).

## 3. Cập nhật 17/12/2026
- **Trạng thái NC:** NC-01 (hồ sơ CR2) còn mở; NC-02 và NC-03 (cấu hình, cài đặt) đang xử lý; NC-04 (nghiệm thu) còn mở. Riêng NC-03: Máy 2 và Máy 3 đủ B01–B19 ngày 03/12; Máy 1 chưa có bảng B01–B19.
- **Quyết định.** Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11 (64 ca: 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn). QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
- **Kiểm tra mã tĩnh và độ phủ.** Quality Gate của SonarQube có 11 điều kiện cấu hình. RC-1 (16/12) trả về 6 điều kiện, đạt 2; RC-2 trả về 9, đạt 9 (Evidence/RC2/gate.json). Độ phủ toàn dự án trên RC-2 là 413/5.433 dòng (7,6%); dòng mới cần đo 2/2 (Evidence/RC2/new_lines.json). CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.
