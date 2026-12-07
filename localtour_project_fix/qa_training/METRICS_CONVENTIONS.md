# QUY ƯỚC CHỈ SỐ & TIÊU CHÍ ĐÁNH GIÁ (METRICS CONVENTIONS)

Quy ước tuân thủ đồng bộ `qa-qc-agent-prompt.md`, `qa-qc-test-completion.md` và `LocalTour_SQA_QC_Claude_Master_Execution_Plan.md`.

## 1. Trạng thái ca kiểm thử hợp lệ
- `Pass` / `Fail` / `Blocked` / `Not Run` (chỉ dùng `Not Applicable` khi có lý giải phạm vi riêng).
- Giữ nguyên nhãn `Partial` trong lịch sử UAT của PCG; **không** chuyển đổi `Partial` thành `Pass`.
- Không trộn lẫn kết quả giữa các vòng (Round 1 / Round 2 / Round 3) hoặc các bản dựng (Build SHA khác nhau); chỉ tính kết quả mới nhất của từng ca trên cùng một Build SHA.

## 2. Công thức chuẩn
- `Total = Pass + Fail + Blocked + Not Run`
- **Tỷ lệ thực thi (Execution Rate):** `((Pass + Fail) / Total) * 100` (`N/A` nếu `Total = 0`)
- **Tỷ lệ đạt toàn phạm vi (Full-Scope Pass Rate):** `(Pass / Total) * 100` (`N/A` nếu `Total = 0`)
- **Tỷ lệ đạt trên ca đã chạy (Executed-Case Pass Rate — nhãn riêng theo Master Plan):** `(Pass / (Pass + Fail)) * 100` (`N/A` nếu `Pass + Fail = 0`)
- **Tỷ lệ đạt nhóm Must (Must Pass Rate):** `(Must_Pass / Must_Total) * 100`
- **Độ phủ yêu cầu (Requirement Coverage):** `(Linked_Requirements / InScope_Requirements) * 100`, tính tách biệt cho từng nhóm `US`, `FR`, `NFR`. Không đồng nhất độ phủ truy vết với tỷ lệ thực thi hay tỷ lệ đạt.

## 3. Cổng chất lượng & nghiệm thu
- Áp dụng đầy đủ 32 mục kiểm tra hoàn thiện (`qa-qc-test-completion.md`) bằng bằng chứng thực.
- Đối chiếu 64 ca UAT, 61 ca Must và cổng **0 lỗi Critical/High đang mở**.
- Báo cáo `Chưa đủ điều kiện nghiệm thu` nếu bất kỳ cổng bắt buộc nào chưa đạt hoặc chưa có xác nhận UAT thực từ PCG.
- Mọi kết quả thực hành phải ghi trong không gian tên `TRAINING` và tách biệt hoàn toàn với hồ sơ lịch sử dự án.
