# HANDOFF v2.1 — LocalTour SQA/QC · Chốt phương án B cho UAT và giờ công

**Ngày bàn giao 17/12/2026 · Mốc tiếp tục là V5 · Chưa bắt đầu V6**

Người dùng đã chốt phương án B cho cả hai vấn đề. Hồ sơ phản biện có thể tiếp tục với bằng chứng hiện có. **Không chờ PCG chạy lại, không chờ thành viên xác nhận giờ và không hỏi lại hai lựa chọn này.** Chỉ cập nhật kết luận nếu có bằng chứng mới. Quyết định này thay thế phần việc tương ứng trong [handoff v2.0](HANDOFF_LocalTour_SQA_QC_v2.0.md) và các lời nhắc xin xác nhận trong V5.

## 1. Hai quyết định áp dụng cho vòng chỉnh sửa tiếp theo

### B1. Bảo lưu kết quả PCG và công bố giới hạn nghiệm thu

Không thể tổ chức thêm phiên nghiệm thu độc lập trong phạm vi đồ án. Dùng [sổ UAT](../V5/Evidence/Registers/UAT_Reconciliation.xlsx) ngày 19/11/2026 làm mốc duy nhất cho kết quả PCG.

| Phạm vi | Đạt | Một phần | Không đạt | Bị chặn | Chưa được xác nhận đạt |
|---|---:|---:|---:|---:|---:|
| Must | 28 | 29 | 2 | 2 | 33 |
| Should | 0 | 3 | 0 | 0 | 3 |
| Tổng | 28 | 32 | 2 | 2 | 36 |

- **QO-02 chưa đạt** với 28/61 Must (45,90%) và 28/64 toàn bộ (43,75%). UAT-21/22 bị chặn, UAT-63/64 không đạt. Giữ NC-04 và cổng nghiệm thu mở. Không kết luận đủ điều kiện phát hành.
- [Phiếu 36 ca](../V5/UAT-Retest.html) là mẫu chưa có xác nhận. Với 25 ca thiếu ghi chú, nội dung đề nghị thử lại được rút từ kịch bản C.1. Không quy đó là nguyên nhân hoặc bước PCG đã bỏ sót.
- Nếu tiếp tục kiểm thử, lập sổ nội bộ riêng theo mã UAT, phiên bản, dữ liệu, bước thực hiện, kết quả và log. Phân biệt kiểm tra lại lỗi với hồi quy. Không điền thay PCG hoặc chuyển kết quả nội bộ sang cột nghiệm thu. Chưa có bằng chứng chạy đủ 36 ca trên RC-2.

**Câu đề xuất cho báo cáo và giải trình mục 2**

> Trong phạm vi đồ án, nhóm không thể tổ chức thêm phiên nghiệm thu độc lập với PCG nên bảo lưu kết quả ngày 19/11/2026. PCG xác nhận đạt 28/61 ca Must. Còn 33 ca Must và 3 ca Should chưa được xác nhận đạt. Các phép thử nội bộ chỉ cung cấp bằng chứng kỹ thuật trong phạm vi đã chạy. QO-02 vẫn chưa đạt.

### B2. Giữ số liệu theo nguồn và công bố giả định 11 giờ

| Số liệu | Nguồn và cách sử dụng |
|---|---|
| 190 giờ | Tổng kế hoạch WBS, G5:G121 |
| 179 giờ | Kế hoạch trong Effort Log, E5:E116 |
| 191,2 giờ | Cột thực hiện trong Effort Log, F5:F116. Sổ có giá trị ước tính, chưa xác nhận độc lập từng dòng |
| 11 giờ | Tám việc WBS dòng 68–75 cộng lại đúng bằng 190 − 179. Đây là giờ kế hoạch |
| 202,2 giờ | Số báo cáo QLDA ghi nhận. Chỉ tái lập được từ sổ theo giả định 191,2 + 11. Không dùng như tổng giờ thực tế đã xác minh |

[Đối soát Sprint 4](../V5/Effort.md) ghi kế hoạch nhóm 4.6, báo cáo tổng kết nhóm 4.7 hoàn thành 8/8 việc và 42/42 ca đạt ngày 04/11. Chưa có bảng chuyển mã được duyệt hoặc số giờ từng việc. Không suy ra thời lượng từ trạng thái hoàn thành, ngày commit hoặc số ca đạt.

**Câu đề xuất cho báo cáo và giải trình mục 6**

> Tám công việc thiếu trong Effort Log có tổng dự toán 11 giờ. Nếu giả định thời lượng thực hiện đúng bằng dự toán, tổng ước tính là 202,2 giờ. Vì chưa đủ bằng chứng về thời lượng thực tế của tám việc, nhóm giữ số liệu theo từng nguồn và loại 11 giờ dự toán khỏi chi phí chất lượng thực tế.

Không điền hồi tố giờ hoặc chữ ký. Khi tính CoQ, chỉ lấy các dòng có căn cứ phân loại, tách phần ước tính và ghi rõ mẫu số. Không gán toàn bộ 191,2 giờ cho QA/QC.

## 2. Hồ sơ cần mang theo

- Kho hồ sơ `qaqc_rp`, nhánh `qaqc-revision-v2-2026-12-17`, HEAD khi bàn giao `fb477c6`. V3–V5 và handoff này đang ở máy cục bộ, chưa đưa vào commit của nhánh. Chỉ clone nhánh sẽ thiếu các tệp này.
- [Gói V5](../LocalTour-V5.zip) gồm 71 tệp. SHA-256 của ZIP là `A9E1BA3C9BBCFA06EF65E09CA0E196ADEAA8294B8381D6B828703AEF7CF61BBE`. Đã đối chiếu đủ 70 tệp trong [danh mục SHA-256](../V5/SHA256SUMS.txt), không tính chính danh mục.
- [Báo cáo Word](../V5/Report.docx) và [PDF 92 trang](../V5/Report.pdf), [giải trình Word](../V5/Response.docx) và [PDF 4 trang](../V5/Response.pdf), [bảng tra cứu](../V5/Dashboard.html). Bảng 4.14 trang 58 ghi RC-1, Bảng 4.15 trang 59 ghi RC-2. Excel trong Evidence/Registers lưu lịch sử, dashboard bổ sung kết quả theo phiên bản.
- [Hướng dẫn tái lập](../V5/README.md) và [Git bundle](../V5/Evidence/RC2.bundle). RC-2 được tạo trong bản sao riêng, chưa push. Bundle chứa ba commit và cần có sẵn commit cha RC-1. Đã thử khôi phục đúng SHA. Không phụ thuộc thư mục tạm của phiên trước.

## 3. Phân biệt hai mốc kỹ thuật

| Mốc | Phạm vi đã kiểm chứng |
|---|---|
| RC-1 · `c54de0676dc8337fdce42628f0df734f793ef953` | Ngày 16/12, Postman 15 yêu cầu và 29 xác nhận, Selenium 4 bước, JMeter 500 mẫu cục bộ với p95 712 ms. Cổng SonarQube không đạt, 5 lỗi và 1 cảnh báo bảo mật. [Lượt bổ sung 17/12](../V5/Evidence/RC1.txt) tách riêng |
| RC-2 · `ddfab9febb55ca86e69b226f6c878b84aad8ea83` | Ngày 17/12, sửa bốn tệp. [Log kiểm thử](../V5/Evidence/RC2.txt) ghi 182/182 tệp PHP hợp lệ, 19/19 phép kiểm viết lại, bộ chạy ngoài 10/10, kiểm tra TC-11, TC-13 và TC-28. Các nhóm có thể trùng phạm vi. Không cộng thành số ca độc lập |

[Cổng RC-2](../V5/Evidence/RC2/gate.json) đạt với 9 điều kiện trả về đều OK, `ignoredConditions=false`, giữ nguyên 11 ngưỡng cấu hình. SonarQube báo 0 lỗi, 0 lỗ hổng, còn Web:S6845 ở compare.php dòng 72. [Độ phủ dòng](../V5/Evidence/RC2/new_lines.json) là 413/5.433 toàn dự án (7,6%) và 2/2 dòng mới. Cookie phiên luôn bật Secure. [Edge](../V5/Evidence/Edge.txt) chỉ xác nhận duy trì phiên trên localhost và 127.0.0.1. Cần HTTPS khi triển khai.

## 4. Điểm dừng và việc đề xuất khi được yêu cầu tiếp tục

**Dừng sau khi viết handoff.** V5 vẫn còn câu hướng tới việc chờ PCG hoặc ký xác nhận. Chưa sửa lại V5, chưa tạo V6, chưa gửi hồ sơ hoặc thay đổi quyền Drive.

1. Audit V5 theo [feedback gốc](../feedback%20qaqc.docx) và [ma trận 7 nhóm](../Change%20Log/02_Feedback_Analysis/Feedback_Analysis_and_Matrix.md). Ghi vị trí, bằng chứng và khoảng trống từng yêu cầu. Dùng [review V2](../review_nhom3.md) làm tài liệu lịch sử.
2. Nếu làm V6, đồng bộ B1 và B2 ở báo cáo, kết luận, giải trình mục 2 và 6, dashboard, README và ghi chú CoQ. Tách điều kiện nghiệm thu sản phẩm khỏi điều kiện hoàn thiện hồ sơ phản biện.
3. Phần kỹ thuật còn thiếu gồm Postman, Selenium và JMeter trên RC-2 cùng hồi quy nội bộ theo 36 kịch bản khả thi. Giữ kết quả RC-1 đúng phiên bản. Dùng CSDL tạm, tránh cổng 3308. Không sử dụng tệp đã loại theo EXC-HASH-001. Chưa xác nhận phê duyệt CR2 thuộc NC-01, khác với phiên bản phần mềm RC-2.
4. Bảo toàn bản gốc và V3–V5. Khi xuất phiên bản tiếp theo, tô vàng thay đổi so với vòng 1, cập nhật mục lục và số trang giải trình theo PDF, giữ báo cáo tối đa 99 trang và tạo lại danh mục SHA-256.
