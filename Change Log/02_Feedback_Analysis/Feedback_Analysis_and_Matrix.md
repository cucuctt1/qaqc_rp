# Phân tích Ý kiến Phản biện & Ma trận Truy vết (`FB-001` – `FB-007`)

- **Nguồn phản biện:** `D:\dan\qaqc\rp\feedback qaqc.docx` (SHA-256: `2bc6383d2c50fe2c06e99b12608b69052e367c1ae7ac7427a4c1577b87b7b9d8`)
- **Báo cáo gốc được rà soát:** `D:\dan\qaqc\rp\Nhóm03.docx` (84 trang PDF, SHA-256: `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967`)
- **Kết luận phản biện vòng 1:** `CHƯA PASS – MAJOR REVISION` (07 nhóm nội dung bắt buộc chỉnh sửa + 03 nhóm hồ sơ nộp vòng 2).
- **Tổng số nhóm phản biện chính:** `07` (`FB-001` đến `FB-007`), phân rã thành `36` yêu cầu chi tiết (`FB-001.1` đến `FB-007.5`).

---

## 1. Bảng Tổng hợp Phân rã Yêu cầu Phản biện

| Mã nhóm | Nội dung phản biện chính (Trích `feedback qaqc.docx`) | Phạm vi ảnh hưởng (Báo cáo gốc) | Các mã yêu cầu con | Mức độ ưu tiên |
|---|---|---|---|---|
| **FB-001** | Làm rõ bản chất và hiệu quả của hoạt động Software Quality Assurance (SQA) xuyên suốt vòng đời | Ch. 2 (2.3, tr. 21), Ch. 3 (3.1 tr. 24, 3.3.2 tr. 34, 3.3.3 tr. 35) | `FB-001.1` – `FB-001.6` | Bắt buộc (Cao) |
| **FB-002** | Rà soát và đồng bộ kết quả kiểm thử nội bộ với nghiệm thu độc lập (UAT) | Ch. 2 (2.1 tr. 17), Ch. 3 (3.2.5 tr. 30), Ch. 4 (4.2–4.4 tr. 38–49), Ch. 5 (5.1 tr. 55), Phụ lục A–B (tr. 68–69) | `FB-002.1` – `FB-002.6` | Bắt buộc (Cao) |
| **FB-003** | Xác lập đối tượng và phiên bản phần mềm được đánh giá (Release Candidate duy nhất) | Ch. 1 (1.4 tr. 15), Ch. 3 (3.2.5 Bảng 3.7 tr. 31), Ch. 4 (4.1–4.5 tr. 36–52), Ch. 5 (5.1 tr. 53), Phụ lục A | `FB-003.1` – `FB-003.5` | Bắt buộc (Cao) |
| **FB-004** | Hoàn thiện nội dung Software Configuration Management (SCM) thành tiểu mục riêng (7 thành phần) | Ch. 3 (mở rộng từ 3.2.5 tr. 31 thành tiểu mục mới `3.2.6` Quản lý cấu hình phần mềm) | `FB-004.1` – `FB-004.7` | Bắt buộc (Cao) |
| **FB-005** | Rà soát tính chính xác, nhất quán và khả năng kiểm chứng của kết quả thực nghiệm (SonarQube, JMeter, Selenium/Postman, `DEV-EV-R1-008`, tách 12 lỗi huấn luyện) | Ch. 3 (3.2.3 tr. 27–28, 3.3.2–3.3.3 tr. 33–35), Ch. 4 (4.2–4.5 tr. 38–51), Ch. 5 (5.1–5.3), Phụ lục C–D (tr. 70–77) | `FB-005.1` – `FB-005.5` | Bắt buộc (Cao) |
| **FB-006** | Bổ sung nội dung đo lường chất lượng (Process & Product Metrics) và Chi phí chất lượng (Cost of Quality — CoQ 4 nhóm) | Ch. 2 (2.5 tr. 23), Ch. 5 (5.1–5.2 tr. 53–57) | `FB-006.1` – `FB-006.2` | Bắt buộc (Cao) |
| **FB-007** | Vận dụng tiêu chuẩn quản lý chất lượng (CMMI & ISO 9000-3), làm rõ tính độc lập vai trò, hoàn thiện RCA & CAPA kèm 1 tình huống cải tiến khép kín | Ch. 2 (2.3 tr. 21), Ch. 5 (5.2–5.3 tr. 57–63) | `FB-007.1` – `FB-007.5` | Bắt buộc (Cao) |

---

## 2. Chi tiết 36 Yêu cầu Con

### FB-001 — Bản chất và hiệu quả của SQA xuyên suốt vòng đời
- **FB-001.1:** Chỉnh sửa Chương 2 và Chương 3 làm rõ quy trình SQA/QC xuyên suốt vòng đời phát triển LocalTour (Sprint 1–7).
- **FB-001.2:** Bổ sung sơ đồ ánh xạ các hoạt động SQA/QC vào từng giai đoạn phát triển và từng Sprint.
- **FB-001.3:** Xác định cụ thể hoạt động, trách nhiệm, thời điểm thực hiện, tiêu chí đánh giá và minh chứng tương ứng.
- **FB-001.4:** Làm rõ các Quality Gate (`G1`–`G5`) và điều kiện chuyển tiếp (`Entry/Exit Criteria`) giữa các giai đoạn.
- **FB-001.5:** Phân biệt rõ 3 tầng: hoạt động đã thực hiện trong Sprint 1–7 vs hoạt động kiểm toán/bổ sung sau phát triển (02–03/12 & vòng phản biện) vs hoạt động đề xuất cho tương lai.
- **FB-001.6:** Không hồi tố minh chứng và không trình bày đề xuất như hoạt động đã triển khai.

### FB-002 — Đồng bộ kiểm thử nội bộ với nghiệm thu độc lập (UAT)
- **FB-002.1:** Bổ sung bảng đối chiếu giữa các ca kiểm thử baseline (`TC-01`–`TC-49`), UAT (`UAT-01`–`UAT-64`) và yêu cầu nghiệp vụ (`FR`/`US`) tương ứng.
- **FB-002.2:** Làm rõ nguyên nhân và trạng thái hiện tại của `36` ca UAT chưa được PCG xác nhận đạt, đặc biệt là `33` ca thuộc nhóm `Must` (`29` Một phần, `2` Không đạt `UAT-63/64`, `2` Bị chặn `UAT-21/22`) và `3` ca `Should` (`UAT-27/28/29`).
- **FB-002.3:** Thực hiện kiểm thử lại các chức năng trọng yếu trên phiên bản chốt (`RC-1: c54de06`) và bổ sung minh chứng tương ứng.
- **FB-002.4:** Phân biệt rõ `Retesting` (Confirmation Testing), `Regression Testing` và `User Acceptance Testing` (UAT).
- **FB-002.5:** Rà soát lại kết luận đối với mục tiêu chất lượng `QO-02` (`28/61 Must = 45,90%` đạt trọn vẹn ở phiên PCG 19/11; `Chưa đạt`).
- **FB-002.6:** Ghi nhận rõ giới hạn khi chưa tổ chức được lượt chạy lại UAT độc lập của PCG; không sử dụng kiểm thử nội bộ thay thế kết quả UAT.

### FB-003 — Xác lập đối tượng và phiên bản phần mềm được đánh giá (Release Candidate)
- **FB-003.1:** Xác lập một phiên bản ứng viên phát hành duy nhất (`RC-1`, Git Commit SHA `c54de06`, nhánh `main`).
- **FB-003.2:** Mô tả rõ cấu hình môi trường, cơ sở dữ liệu (`42` script SQL, `40` bảng, `184` SP) và dữ liệu kiểm thử (`29` tour công khai / `32` tour tổng, `242` lịch khởi hành).
- **FB-003.3:** Thực hiện lại các ca kiểm thử trọng yếu trực tiếp trên `RC-1 (c54de06)`.
- **FB-003.4:** Đồng bộ kết quả kiểm thử, báo cáo lỗi, ma trận RTM và chỉ số chất lượng với `RC-1 (c54de06)`.
- **FB-003.5:** Điều chỉnh kết luận chưa được hỗ trợ đầy đủ; không tổng hợp kết quả đạt từ nhiều phiên bản khác nhau (`c3859d5`, `cd46c1f`, `bc503d7`, `b6e648c`, `5fb5ba6`) để khẳng định cho một phiên bản duy nhất.

### FB-004 — Tiểu mục riêng về Software Configuration Management (SCM)
- **FB-004.1:** Configuration Management Plan (Kế hoạch quản lý cấu hình).
- **FB-004.2:** Configuration Identification (Định danh các hạng mục cấu hình — SCIs).
- **FB-004.3:** Change Control (Kiểm soát thay đổi — CR1, CR2, sự vắng mặt CCB, `NC-01`).
- **FB-004.4:** Version Control (Quản lý phiên bản, mô hình nhánh, quy ước commit).
- **FB-004.5:** Release Management (Quản lý phát hành, `RC-1 c54de06`, `S6-05`, `NC-03`).
- **FB-004.6:** Configuration Audit (Kiểm toán cấu hình FCA/PCA, `CON-01`..`CON-20`, `NC-01`..`NC-04`).
- **FB-004.7:** Document Control (Kiểm soát tài liệu `SRS v1.2`, `README.md`, `RTM`, `Test Documentation`, `NC-02`).

### FB-005 — Tính chính xác, nhất quán và khả năng kiểm chứng của kết quả thực nghiệm
- **FB-005.1:** SonarQube — Thiết lập Quality Gate có điều kiện và ngưỡng đánh giá có ý nghĩa (`LocalTour_SQA_Gate`), phân tích lại trực tiếp trên `RC-1 (c54de06)` và điều chỉnh kết luận.
- **FB-005.2:** JMeter — Làm rõ phạm vi thực nghiệm, cấu hình môi trường, workload, Response Time (`Avg`, `p50`, `p95`, `p99`, `Max`), Throughput, Error Rate; không suy rộng kết quả cục bộ ra môi trường hosting/production.
- **FB-005.3:** Selenium và Postman — Đồng bộ kết quả thực nghiệm với yêu cầu nghiệp vụ (`FR`/`US`), phiên bản mã nguồn (`RC-1 c54de06`) và môi trường kiểm thử.
- **FB-005.4:** Minh chứng `DEV-EV-R1-008` (`before_jmeter_console.log`, `569` bytes) — Xác minh nguyên nhân lệch SHA-256 (`95345c...` vs `632468...`), ghi nhận ngoại lệ `EXC-HASH-001` và loại bỏ khỏi mọi căn cứ kết luận.
- **FB-005.5:** Tách biệt hoàn toàn `12` lỗi huấn luyện cố ý cài đặt (`TRN-DEF-001`–`012`) với `21` khiếm khuyết thực tế của dự án (`DEF-01`–`21`), loại bỏ mọi phép cộng gộp `33/33`.

### FB-006 — Software Quality Metrics & Cost of Quality (CoQ)
- **FB-006.1:** Bổ sung hệ thống Software Quality Metrics tách rõ **Process Metrics** và **Product Metrics**, mỗi chỉ số có đủ 6 cột: Công thức, Nguồn dữ liệu, Kết quả, Ngưỡng đánh giá, Giới hạn và Ý nghĩa SQA/QC.
- **FB-006.2:** Bổ sung phân tích **Cost of Quality (CoQ)** theo 4 nhóm (**Prevention, Appraisal, Internal Failure, External Failure**) gắn với các tình huống thực tế của LocalTour (giữ chỗ `DEF-16`, thanh toán `DEF-17`/VNPay, phân quyền, phạm vi CR2/UAT), công bố rõ giả định và tách biệt số liệu Effort Log thực tế (`202,2` giờ) với số liệu ước lượng (`51` giờ WBS QA/QC và ước lượng rủi ro thất bại bên ngoài).

### FB-007 — Tiêu chuẩn quản lý chất lượng (CMMI, ISO 9000-3), tính độc lập vai trò và RCA/CAPA khép kín
- **FB-007.1:** Bổ sung bảng ánh xạ thực hành **CMMI** (`REQM, PPQA, CM, VER, VAL, MA, CAR`) và **ISO 9000-3 / ISO 9001** vào LocalTour (Thực hành, Triển khai, Mức độ đáp ứng, Minh chứng, Khoảng trống, Hành động cải tiến).
- **FB-007.2:** Làm rõ vai trò, trách nhiệm và tính độc lập tương đối giữa `PM`, `Developer`, `QA`, `QC` và bên nghiệm thu `PCG` trong đội ngũ 5 thành viên kiêm nhiệm.
- **FB-007.3:** Hoàn thiện RCA theo phương pháp 5-Whys có cấu trúc và hoàn thiện bảng CAPA.
- **FB-007.4:** Trình bày 01 tình huống cải tiến tiêu biểu khép kín (`DEF-16 / RCA-02 / CAPA-02` — Sai lệch múi giờ giữ chỗ 30 phút giữa PHP và MariaDB) xuyên suốt 5 bước: Phát hiện → Phân tích nguyên nhân gốc → Khắc phục → Kiểm chứng → Phòng ngừa tái diễn.
- **FB-007.5:** Phân biệt rõ các giải pháp đã được kiểm chứng hiệu quả (`CAPA-02`, một phần `CAPA-04`) với các giải pháp đang triển khai hoặc mới dừng ở mức đề xuất (`CAPA-01`, `NC-01`, staging/DAST).
