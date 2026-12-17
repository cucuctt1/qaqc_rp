# BIÊN BẢN RÀ SOÁT YÊU CẦU (REQUIREMENTS REVIEW RECORD — BỔ SUNG 2026-12-02)

- **Tài liệu rà soát:** `docs/docs/SRS v1.2`, `docs/sprint6/04-uat-checklist.md`, `Drive/Tuần 7/Sprint 7_Report.docx`
- **Kết quả:**
  - **Điểm đạt:** 36 FR (`FR-01`–`FR-36`), 10 NFR (`NFR-01`–`NFR-10`) và 39 User Story (`US-01`–`US-39`) được định danh rõ ràng, không trùng mã, có tiêu chí nghiệm thu và phân loại ưu tiên (61 Must, 3 Should trong UAT). Không tồn tại CR3 (`CON-11` đã xác nhận). Đã liên kết 36/36 FR, 39/39 US và 10/10 NFR ở mức thiết kế. Tách 49 ca nền và 20 ca bổ sung. API-10 đối chiếu FR-14 và TC-08, giữ nhãn FR-05 trong collection gốc.
  - **Điểm không phù hợp (`NC-01`):** Chính SRS v1.2 (dòng 7, 19, 20, 60, 72) ghi rõ *repository chưa lưu minh chứng phê duyệt chính thức cho CR2*, dù Change Request Log trong Sprint 7 ghi CR2 đã Closed. V7 đã bổ sung liên kết đến phiếu duyệt. RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Minh Anh duyệt ngày 13/11/2026. Cần đối chiếu thêm FR-31–36 của đợt 15/11. Sổ NC-01 chưa ghi nhận đóng. Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.


### Đối chiếu phiếu CR2 khi lập V7

Lê Minh Anh đã duyệt CR2 ngày 13/11/2026. Sau khi nộp, nhóm thông báo cho PCG đọc. [Phiếu CR2](https://docs.google.com/document/d/1BaEAPOBBYPKMj1WuvmLrMsXymTrxh38V2tRfvbOdsdA/edit?tab=t.6iwlee8zmsg7) ghi Lê Trung Phong đề xuất ngày 13/11/2026 và Lê Minh Anh là người phê duyệt. Mục “Đã phê duyệt” được tô vàng. Quyết định ghi “Duyệt”. Ngày cập nhật và ngày đề xuất đều là 13/11/2026. Phiếu nêu FR-26–30. Cần đối chiếu FR-31–36 bổ sung ngày 15/11 trước khi xác nhận đóng NC-01.
