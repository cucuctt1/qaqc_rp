# HANDOFF v2.5 — LocalTour SQA/QC — Chốt hồ sơ V8 (Hoàn thiện Vòng 2)

**Ngày 17/12/2026 — Nhánh `qaqc-revision-v2-2026-12-17` — Mốc nền `98a0f4b` (từ V7)**

**Đã chốt [LocalTour-V8.zip](../LocalTour-V8.zip) làm phiên bản mới nhất để nộp phản biện vòng 2.** Thư mục [V7/](../V7/) và [LocalTour-V7.zip](../LocalTour-V7.zip) được khôi phục và giữ nguyên ở trạng thái đóng băng của mốc `98a0f4b`. Chưa có xác nhận nộp bài hoặc kết quả phản biện vòng 2; chưa commit/push các tệp V8 lên remote (chờ xác nhận từ người dùng).

## 1. Bản dùng để nộp (V8)

| Tài liệu | Trạng thái |
|---|---|
| [Báo cáo PDF](../V8/Report.pdf) và [Word nguồn](../V8/Report.docx) | 100 trang, 157 dấu trang trong PDF. Giữ nguyên toàn bộ nội dung và chỉ số đã xác minh từ V7 (gồm ảnh Turnitin 3% tại Phụ lục H, tr. 100), bổ sung 03 chỉnh sửa vòng 2 được tô vàng `#FFFF00` (tr. 10, tr. 27, tr. 61). Mục lục/Danh mục bảng/Danh mục hình đã cập nhật lại bằng Microsoft Word, không lem màu tô vàng. |
| [Giải trình phản biện (PDF)](../V8/Response_to_Reviewer.pdf) và [Word nguồn](../V8/Response_to_Reviewer.docx) | 12 trang, trả lời lần lượt đầy đủ 07 nội dung phản biện bắt buộc theo đúng cấu trúc 05 tiểu mục tại Mục III của `feedback qaqc.docx` (Ý kiến của phản biện, Nội dung giải trình, Công việc chỉnh sửa/bổ sung, Vị trí trong báo cáo, Minh chứng và kết quả). Đã kiểm tra tự động khớp 49/49 tham chiếu trang/bảng/hình/mục với `V8/Report.pdf`. |
| [Sổ tra cứu minh chứng](../V8/LocalTour-MinhChung.xlsx) | Giải nén toàn bộ ZIP trước khi mở. Giữ nguyên đầy đủ các sheet `Tổng quan`, `Hồi quy`, `Phiếu UAT`, `Giờ công`, `UAT`, `Yêu cầu`, `Thực thi`, `Lượt chạy`, `Lỗi`, `Hồ sơ`. |
| [Ma trận đối chiếu](../V8/Audit.md) và [Danh mục SHA-256](../V8/SHA256SUMS.txt) | 137 tệp trong thư mục làm việc `V8/` (ngoài `SHA256SUMS.txt`). |

**SHA-256 của gói nộp và các tệp chính tại mốc bàn giao V8**

```text
LocalTour-V8.zip              dee8e99e92f0e68ad345561bbf737d5795bff69c797ce2e13f3e463a5a00bb82
V8/Report.pdf                 729f5ab4c378cdc8783c35229247379df812b898ba38b31d2585b15fc930d3f5
V8/Response_to_Reviewer.pdf   5ad591197babc6daee61a1db6d19a9517b54ff5473e0590290bfdf6476f135b8
```

Đã kiểm tra toàn vẹn `LocalTour-V8.zip`: 132 mục trong ZIP (`testzip = None`, không lỗi giải nén), khớp 131/131 mục trong `V8/Evidence/TraCuu/SHA256SUMS.txt` và 137/137 mục trong [V8/SHA256SUMS.txt](../V8/SHA256SUMS.txt).

## 2. Các chỉnh sửa bổ sung từ V7 sang V8

1. **Patch 1 — Bổ sung “Ý nghĩa đối với hoạt động SQA/QC” (Mục 2.5, ngay sau Bảng 2.8, tr. 27):** Chèn đoạn giải thích hàm ý kiểm soát quy trình (Bảng 2.7: sai lệch công sức, tỷ lệ thay đổi yêu cầu 41,3%, tuân thủ SQA 70%, đóng NC 0/4, thời gian sửa lỗi 0,14 ngày kèm chưa đo tỷ lệ mở lại) và chất lượng sản phẩm (Bảng 2.8: bao phủ 46/46, 0,94 lỗi/KLOC tham chiếu, kết quả tự động/SonarQube/tải cục bộ từng RC kèm độ phủ dòng 7,6%, UAT độc lập 28/61 Must quyết định QO-02 chưa đạt). Toàn bộ đoạn tô vàng `#FFFF00`.
2. **Patch 2a — Bảng phân công các thành viên (tr. 10):** Thay câu `"Vòng 2 cùng Thức và Khôi rà và sửa hồ sơ với Codex và Claude."` thành `"Vòng 2 cùng Thức và Khôi rà soát, chỉnh sửa và hoàn thiện hồ sơ phản biện."` (tô vàng `#FFFF00`, đã kiểm tra không còn tên công cụ AI trong bảng).
3. **Patch 2b — Bảng 5.1, dòng “Tính phù hợp chức năng” (tr. 61):** Bổ sung ngoặc đơn tô vàng `"(tổng hợp qua nhiều bản build, xem Bảng 3.6–3.7)"` ngay sau `"Bảng đối soát baseline ghi nhận 49/49 ca ở trạng thái Pass"`.
4. **Patch 3 — Hoàn thiện gói giải trình `Response_to_Reviewer.docx/.pdf`:** Soạn bản giải trình đầy đủ 07 mục × 05 tiểu mục, trình bày thẳng thắn mọi giới hạn bắt buộc (không tổ chức lại UAT, RC-2 phủ 39/46 mã RTM, 03 commit RC-2 trong `RC2.bundle` không có CR, loại `DEV-EV-R1-008` qua `EXC-HASH-001` dòng 8 sổ CAPA, CM Plan ở mức `[Đề xuất]`, thiếu `RC1_Verification_Summary.json`).

## 3. Kiểm toán gói `Supporting_Evidence` (Điểm cần lưu ý trước khi nộp)

Các minh chứng cốt lõi đều đã có mặt trong `V8/Evidence/` (`RC2.bundle`, `RC1.txt`, `RC2.txt`, `Run6/*`, SonarQube `LocalTour_SQA_Gate` 11 điều kiện + JSON quét RC-1/RC-2, toàn bộ sổ `RTM_Master.xlsx`, `UAT_Reconciliation.xlsx`, `Defect_Register.xlsx`, `Root_Cause_Analysis.xlsx`, `Nonconformance_Register.xlsx`, `Corrective_and_Preventive_Action_Register.xlsx` dòng 8 `EXC-HASH-001`). Bốn hạng mục dưới đây **không có tệp rời độc lập** trong `V8/Evidence/` và đã được công bố rõ:

| Hạng mục | Tình trạng trong `V8/Evidence/` | Nguồn thay thế / Ghi nhận hiện có |
|---|---|---|
| `RC1_Verification_Summary.json` | Chưa có tệp trong gói | Dùng `Evidence/RC1.txt`, `Evidence/2026-12-16/*`, `Evidence/RC1-replay/*`; đã công bố thiếu trong `Response_to_Reviewer`. |
| Ảnh chụp màn hình SonarQube RC-1 / RC-2 dạng tệp rời | 0 tệp ảnh rời trong `V8/Evidence/` | Có đủ tệp JSON API trong `Evidence/2026-12-16/`, `Evidence/RC1-replay/`, `Evidence/RC2/`; hình minh họa nhúng trong `Report.pdf` (Hình 3.2, Phụ lục D). |
| Log cài đặt thô S6-05 (Máy 1 / Máy 2 / Máy 3) | Không có log thô rời | Có báo cáo tổng hợp `Evidence/QAQC/03_QC_Test_Management/Installation_and_Compatibility_Report.md` và `Bảng C.2`; Máy 1 vẫn thiếu B01–B19 (`NC-03` Mở). |
| Phiếu phê duyệt rời `CR1` & `CR2` | Không có tệp `.docx`/`.pdf` rời | Theo dõi tại `Requirements_Baseline_and_Change_History.xlsx` (sheet `CR_History`) và `03_Change_Log.xlsx`; `NC-01` giữ Mở do thiếu biên bản lưu tại thời điểm duyệt. |

## 4. Giới hạn bắt buộc giữ nguyên (Không thay đổi so với V7)

- **UAT và phát hành:** Không tổ chức lại UAT trong phạm vi đồ án; bảo lưu kết quả PCG ngày 19/11 (`28/61 Must` đạt, `36` ca chưa xác nhận gồm `33 Must` và `3 Should`); hồi quy nội bộ RC-2 không thay UAT; `QO-02` = Chưa đạt; `G5` và `NC-04` Mở; chưa đề nghị phát hành.
- **SCM và NC:** `NC-01..04` đều Mở (`0/4`); `03` commit RC-2 trong `RC2.bundle` không có CR (`CHG-05`); CM Plan tại Mục 3.2.6 là `[Đề xuất]`.
- **Chi phí và chỉ số:** Giữ `11 giờ` dự toán Sprint 4 và kịch bản `202,2 giờ` ở mức giả định; giữ tách biệt `21 DEF` thực tế và `12 TRN-DEF` diễn tập; giữ ngoại lệ `EXC-HASH-001`.

## 5. Bước tiếp theo

1. Dùng [LocalTour-V8.zip](../LocalTour-V8.zip) làm bản nộp chính thức cho Vòng 2 (giữ nguyên [V7/](../V7/) và [LocalTour-V7.zip](../LocalTour-V7.zip) làm mốc lưu trữ).
2. Nếu nhóm muốn bổ sung các tệp rời còn thiếu ở Mục 3 (ảnh chụp SonarQube, log S6-05 thô, phiếu CR1/CR2) trước khi nộp, thêm vào `V8/Evidence/` rồi chạy lại bước cập nhật `SHA256SUMS.txt` và đóng gói `LocalTour-V8.zip`.
3. Khi người dùng xác nhận sẵn sàng lưu lên GitHub, commit `V8/`, `LocalTour-V8.zip` và [HANDOFF_LocalTour_SQA_QC_v2.5.md](HANDOFF_LocalTour_SQA_QC_v2.5.md) lên nhánh `qaqc-revision-v2-2026-12-17`.
