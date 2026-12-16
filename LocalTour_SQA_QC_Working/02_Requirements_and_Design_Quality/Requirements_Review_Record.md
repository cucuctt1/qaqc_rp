# BIÊN BẢN RÀ SOÁT YÊU CẦU (REQUIREMENTS REVIEW RECORD — BỔ SUNG 2026-12-02)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Truy vết.** Đã liên kết 36/36 FR, 39/39 US và 10/10 NFR ở mức thiết kế. Tách 49 ca nền và 20 ca bổ sung. API-10 đối chiếu FR-14 và TC-08, giữ nhãn FR-05 trong collection gốc.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 61 và Bảng 4.16, tr. 59.

**Quản lý cấu hình.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. Chưa đủ hồ sơ phê duyệt yêu cầu thay đổi CR2. NC-01 chưa thể đóng.  
Nguồn trong gói LocalTour V7, Bảng 3.8, tr. 35 và README.md.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

---


- **Tài liệu rà soát:** `docs/docs/SRS v1.2`, `docs/sprint6/04-uat-checklist.md`, `Drive/Tuần 7/Sprint 7_Report.docx`
- **Kết quả:**
  - **Điểm đạt:** 36 FR (`FR-01`–`FR-36`), 10 NFR (`NFR-01`–`NFR-10`) và 39 User Story (`US-01`–`US-39`) được định danh rõ ràng, không trùng mã, có tiêu chí nghiệm thu và phân loại ưu tiên (61 Must, 3 Should trong UAT). Không tồn tại CR3 (`CON-11` đã xác nhận).
  - **Điểm không phù hợp (`NC-01`):** Chính SRS v1.2 (dòng 7, 19, 20, 60, 72) ghi rõ *repository chưa lưu minh chứng phê duyệt chính thức cho CR2*, dù Change Request Log trong Sprint 7 ghi CR2 đã Closed. Cần bổ sung biên bản/xác nhận phê duyệt CR2 vào hồ sơ minh chứng.
