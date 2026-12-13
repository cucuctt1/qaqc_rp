# THANG ĐIỂM ĐÁNH GIÁ THỰC HÀNH QA/QC (PROPOSED INSTRUCTOR SCORING RUBRIC)

> **Lưu ý:** Thang điểm này chỉ phục vụ đánh giá bài thực hành kiểm thử mù trên `LocalTour Legacy V1.0`, **tách biệt hoàn toàn** với chấm điểm học phần chính thức và quyết định nghiệm thu UAT của PCG.

| Tiêu chí | Trọng số | Mô tả đạt chuẩn |
|---|---:|---|
| 1. Phát hiện lỗi có trọng số theo độ khó (Round 1) | 40% | Easy: 1đ, Medium: 2đ, Hard: 3đ, Expert: 4đ (tổng tối đa 88đ trọng số trên 40 nguyên nhân gốc). Không tính trùng lỗi phát hiện bởi nhiều công cụ. |
| 2. Chất lượng báo cáo lỗi & bằng chứng thực | 20% | Đủ bước tái hiện, kết quả kỳ vọng đối chiếu đúng SRS v1.2 / CR2, log thô (`.tap`, `.jtl`, `.json`, SonarQube rule key), không bịa dữ liệu/ảnh chụp. |
| 3. Kỷ luật 3 vòng kiểm thử (Round 1 → 2 → 3) | 20% | Không sửa kết quả Round 1; retest đúng commit sửa lỗi ở Round 2; chạy hồi quy vùng ảnh hưởng; không tự tuyên bố nghiệm thu khi chưa có PCG. |
| 4. Độ chính xác chỉ số & truy vết (RTM / 32 checklist) | 20% | Tính đúng Execution Rate, Full-Scope Pass Rate, Executed-Case Pass Rate (tách nhãn), Must Pass Rate, Requirement Coverage theo từng nhóm US/FR/NFR. |
