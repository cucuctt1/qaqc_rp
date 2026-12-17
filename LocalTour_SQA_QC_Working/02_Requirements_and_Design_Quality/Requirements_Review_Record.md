# BIÊN BẢN RÀ SOÁT YÊU CẦU (REQUIREMENTS REVIEW RECORD — BỔ SUNG 2026-12-02)

- **Tài liệu rà soát:** `docs/docs/SRS v1.2`, `docs/sprint6/04-uat-checklist.md`, `Drive/Tuần 7/Sprint 7_Report.docx`
- **Kết quả:**
  - **Điểm đạt:** 36 FR (`FR-01`–`FR-36`), 10 NFR (`NFR-01`–`NFR-10`) và 39 User Story (`US-01`–`US-39`) được định danh rõ ràng, không trùng mã, có tiêu chí nghiệm thu và phân loại ưu tiên (61 Must, 3 Should trong UAT). Chỉ có CR1 và CR2 (`CON-11` đã xác nhận).
  - **Điểm không phù hợp (`NC-01`):** Chính SRS v1.2 (dòng 7, 19, 20, 60, 72) ghi rõ *repository chưa lưu minh chứng phê duyệt chính thức cho CR2*, dù Change Request Log trong Sprint 7 ghi CR2 đã Closed. Cần bổ sung biên bản/xác nhận phê duyệt CR2 vào hồ sơ minh chứng.

### Cập nhật 17/12/2026

- **Liên kết thiết kế:** Đã liên kết 36/36 FR, 39/39 US và 10/10 NFR ở mức thiết kế. Tách 49 ca nền và 20 ca bổ sung. API-10 đối chiếu FR-14 và TC-08, giữ nhãn FR-05 trong collection gốc.
- **Phiếu CR2:** [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Trung Phong đề xuất ngày 13/11/2026 và Lê Minh Anh (PCG) là người duyệt. Ngày duyệt là 13/11/2026. Nhóm chuẩn hóa phiếu vào ngày 17/12/2026. Hồ sơ ngày 14/11 (SRS v1.1, rủi ro R36, vấn đề I16) vẫn ghi CR2 chờ duyệt. NC-01 còn mở. Phiếu nêu FR-26–30, chưa liệt kê FR-31–36 của đợt 15/11. Ngày 17/12, nhóm xác nhận FR-31–36 bổ sung ngày 15/11 thuộc CR2. CAPA-05 đề xuất đối chiếu phạm vi với hồ sơ lưu tại thời điểm duyệt trước khi đóng NC-01.
- **UAT:** Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11 (64 ca: 28 đạt, 32 một phần, 2 không đạt, 2 bị chặn); QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
