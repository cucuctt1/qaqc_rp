# DANH SÁCH LỖI CHƯA GIẢI QUYẾT HOẶC CÒN GIỚI HẠN (UNRESOLVED & BLOCKED ITEMS) — DEVELOPER REPAIR RUN 1

| Thuộc tính | Giá trị |
|---|---|
| **Lượt sửa lỗi** | `Developer Repair Run 1` (`recovery-run-01` @ `5fb5ba6`) |
| **Tổng lỗi QA Vòng 1 tiếp nhận** | `12` (`TRN-DEF-001`..`TRN-DEF-012`) |
| **Lỗi chưa sửa (Unresolved / Deferred)** | `0` |
| **Lỗi đã sửa mã nguồn nhưng còn giới hạn công cụ xác minh** | `1` (`TRN-DEF-012` — SonarQube Quality Gate chưa chạy do server dừng ở cổng 9000) |

---

## 1. Chi tiết hạng mục còn giới hạn xác minh

| Defect ID | Trạng thái hiện tại | Lý do / Rào cản | Hành động đã thực hiện ở Dev Run 1 | Hành động đề xuất tiếp theo |
|---|---|---|---|---|
| `TRN-DEF-012` | **Implemented — SonarQube Verification Blocked** (`Fixed — Retest Pending` đối với rà soát tĩnh thủ công & `php -l`) | Máy chủ SonarQube (`D:\sonarqube-26.11.0.134175`) đang tắt trên cổng `9000` và `sonar-scanner` chưa có trong `PATH`. | Đã dọn sạch toàn bộ 10 nhóm mã chết/code smell trên 9 controller PHP và `app.js` (commit `5fb5ba6`), xác minh `php -l` 182/182 tệp `0` lỗi cú pháp. | Khi người dùng cấp quyền khởi động SonarQube Server và chạy `sonar-scanner`, QA thực hiện quét Quality Gate chính thức ở Vòng 2. |

## 2. Lưu ý sai khác nhỏ về giá trị hằng số trong mô tả `TRN-DEF-009`

- Báo cáo QA `TRN-DEF-009` nêu kiểm thử biên "500 ký tự (`TourCommentModel::CONTENT_MAX_LENGTH`)".
- Kiểm tra mã nguồn thực tế trong cả bản tham chiếu `LocalTour_Project` lẫn `localtour_project_legacy` cho thấy hằng số `TourCommentModel::CONTENT_MAX_LENGTH` được định nghĩa là **`1000`** (`src/app/models/TourCommentModel.php:16`).
- Lỗi gốc tại `TourCommentController.php:78` là toán tử `>=` thay vì `>` (làm từ chối bình luận đúng bằng `CONTENT_MAX_LENGTH`). Sau khi sửa thành `>`, bình luận **500 ký tự** và **1000 ký tự** đều trả HTTP `201 Created`, còn **1001 ký tự** trả HTTP `422 Unprocessable Entity`. Bộ phận Phát triển giữ nguyên hằng số `1000` theo đúng bản tham chiếu `LocalTour_Project` và báo cáo minh bạch để QA đối chiếu lại đặc tả CR2 nếu cần.

## 3. Rào cản môi trường ngoài phạm vi mã nguồn (kế thừa từ Vòng 1)

- Microsoft Edge Headless WebDriver lỗi môi trường (`SessionNotCreatedError`).
- VNPay sandbox, VietQR ngân hàng thật, SMTP, Google OAuth và reCAPTCHA tắt có chủ đích trong môi trường cách ly.
- Nghiệm thu UAT chính thức của PCG (`UAT-01`..`UAT-64`) chỉ thực hiện sau khi QA xác nhận bản dựng đạt tiêu chuẩn nội bộ.
