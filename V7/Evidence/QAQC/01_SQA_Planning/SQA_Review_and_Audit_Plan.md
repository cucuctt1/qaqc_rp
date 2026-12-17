# KẾ HOẠCH RÀ SOÁT VÀ KIỂM TOÁN SQA (REVIEW & AUDIT PLAN)

| Thuộc tính | Giá trị |
| --- | --- |
| Ngày lập và rà soát | Lập bổ sung 02/12, rà soát 17/12/2026 |
| Loại tài liệu | Supplementary verification + Proposed reusable process |
| Checklist đính kèm | `01_SQA_Planning/SQA_Checklists/SQA_Review_Checklists.xlsx` |

## 1. Tám loại hình rà soát & kiểm toán áp dụng
1. **Requirements Review:** đối chiếu tính đầy đủ, không mâu thuẫn và dấu vết phê duyệt của SRS v1.2, FR-01–36, NFR-01–10, CR1–CR2.
2. **Architecture & Design Review:** kiểm tra cấu trúc MVC, phân tách quyền `/admin` vs `/host` vs khách, chặn truy cập `.env`/ngoài `public/`.
3. **Database & Stored Procedure Review:** đối chiếu 42 script SQL (`01`–`42`), 40 bảng, 184 stored procedure, khóa ngoại/duy nhất, transaction và múi giờ.
4. **Code Review & Static Analysis:** kiểm tra cú pháp PHP (`php -l`), 0 SQL trực tiếp trong `app/`, bảo vệ CSRF trên toàn bộ web POST, 0 bí mật hardcode.
5. **Interface / API Contract Review:** chuẩn phản hồi JSON `{success, message, data}`, mã lỗi HTTP (400/401/403/404/409/422/429).
6. **Test Plan & Test Case Review:** tính khả thi, độ bao phủ US/FR/NFR, tách biệt System Test và UAT. Kiểm tra riêng liên kết thiết kế và kết quả thực thi. Đối chiếu 36 mã hồi quy theo Regression.html.
7. **Configuration & Documentation Audit:** kiểm tra độ lệch giữa `README.md`, `src/README.md`, Drive và repository. RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh duyệt ngày 13/11/2026. Cần đối chiếu thêm FR-31–36 của đợt 15/11. Sổ NC-01 chưa ghi nhận đóng.
8. **Release & Deployment Readiness Review:** đối chiếu biên bản thử cài đặt S6-05, kết quả UAT PCG và 32 tiêu chí hoàn thành. Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03.

## 2. Kết quả kiểm toán bổ sung ngày 2026-12-02
- Tổng số mục kiểm tra: **10 mục** (8 nhóm).
- **Conformant:** `7/10` (70%).
- 3/10 mục không phù hợp tại ngày 02/12, phát sinh NC-01 đến NC-04. NC-01 theo dõi hồ sơ CR2, NC-02 và NC-03 theo dõi cấu hình và cài đặt. Máy 2 và Máy 3 đã đủ B01–B19, mỗi máy có 18 bước đạt và 1 bước tùy chọn bỏ qua. QO-06 đạt tối thiểu. Máy 1 còn thiếu biên bản từng bước, tiếp tục theo dõi CAPA-03. NC-04 liên quan nghiệm thu.
- **Quyết định tại 17/12.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở. Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.
